/* migrate/api.js — 搬家包的後端暫存（介面層）。頁面只呼叫 MigrateAPI.put／get／ack，不直接碰後端。
   正式：kids GAS（KidsAuth.api，POST text/plain JSON），合約以 kids-member docs/MIGRATION.md 為準（GAS @34，kids-2026-12-02-l）：
     migratePut {token, parts:[字串…]} → {ok:true, expiresAt:毫秒}            1～20 段、每段 ≤ 90,000 字、總量 ≤ 1,000,000 字；同帳號再放一次＝覆蓋；30 分鐘過期；每帳號每小時最多 20 次
     migrateGet {token}               → {ok:true, parts:[…], at:毫秒, expiresAt:毫秒}   取回「不刪」，可以重取
     migrateAck {token}               → {ok:true}                              新網址確認寫進 localStorage 才呼叫，這時才刪
     錯誤：沒有資料／過期／已 ack → 'migrate_none'（不會回 not_found／expired：KidsAuth 會把那兩個當成「票失效」自動登出）；
           段數 > 20、某段 > 90,000、總量 > 1,000,000 → 'too_large'；不是非空字串陣列 → 'bad_request'；每小時超過 20 次 → 'rate_limited'
   模擬後端（網址帶 ?mock=1、或會員後端沒設定）：存在 sessionStorage（同分頁換頁還在），規則跟上面一樣，可以整個流程跑通。 */
(function (root) {
  'use strict';
  const NEW_ORIGIN = 'https://kids.yodaresearch.com';   // 12-02 定案的新網址（§12-2）
  const TTL_MS = 30 * 60 * 1000, PART_MAX = 90000, TOTAL_MAX = 1000000, PARTS_MAX = 20, PUT_PER_HOUR = 20;
  const err = code => { const e = new Error(code); e.code = code; return e; };

  // 模擬後端：store＝有 getItem/setItem 的東西（瀏覽器 sessionStorage；測試傳假的），now＝時鐘
  function mockBackend(store, now) {
    now = now || Date.now; const K = 'kids_migrate_mock';
    const rd = () => { try { return JSON.parse(store.getItem(K) || '{}') || {}; } catch (e) { return {}; } };
    const wr = o => { try { store.setItem(K, JSON.stringify(o)); } catch (e) { throw err('server_error'); } };
    const live = (o, sub) => { const r = o.box && o.box[sub]; return r && r.exp > now() ? r : null; };
    return {
      put(sub, parts) {
        if (!sub) return Promise.reject(err('expired'));
        if (!Array.isArray(parts) || !parts.length || parts.some(p => typeof p !== 'string')) return Promise.reject(err('bad_request'));
        if (parts.length > PARTS_MAX || parts.some(p => p.length > PART_MAX) || parts.reduce((s, p) => s + p.length, 0) > TOTAL_MAX) return Promise.reject(err('too_large'));
        const o = rd(), t = now(); o.box = o.box || {}; o.puts = o.puts || {};
        const hits = (o.puts[sub] || []).filter(x => x > t - 3600e3);
        if (hits.length >= PUT_PER_HOUR) return Promise.reject(err('rate_limited'));
        o.puts[sub] = hits.concat(t); o.box[sub] = { parts, exp: t + TTL_MS, at: t }; wr(o);
        return Promise.resolve({ ok: true, expiresAt: t + TTL_MS });
      },
      get(sub) {   // 不刪
        const r = live(rd(), sub);
        return r ? Promise.resolve({ ok: true, parts: r.parts, at: r.at, expiresAt: r.exp }) : Promise.reject(err('migrate_none'));
      },
      ack(sub) {
        const o = rd(), r = live(o, sub); if (o.box) delete o.box[sub]; wr(o);
        return r ? Promise.resolve({ ok: true }) : Promise.reject(err('migrate_none'));
      }
    };
  }

  // 離線時賺到、還沒送出的學習幣（kids_coin_queue，KidsCoins 的佇列）：這個帳號還有幾筆
  function coinsPending(store, mid) {
    try { const q = JSON.parse(store.getItem('kids_coin_queue') || '[]'); return Array.isArray(q) ? q.filter(e => e && e.mid === mid).length : 0; } catch (e) { return 0; }
  }
  // 搬家前先送出：KidsCoins.flush 一次送一批（50 筆，佇列上限 500），送不出去（離線、後端錯）就停 → Promise<還剩幾筆>
  async function flushCoins(C, store, mid, tries) {
    for (let i = 0; i < (tries || 12) && coinsPending(store, mid) && C && C.flush; i++) {
      let ok; try { ok = await C.flush(); } catch (e) { ok = false; }
      if (!ok) break;
    }
    return coinsPending(store, mid);
  }

  // ---- 瀏覽器 ----
  const KA = () => root.KidsAuth;
  function isMock() {
    try { return /[?&]mock=1(&|$)/.test(root.location.search) || !(KA() && KA().configured()); } catch (e) { return true; }
  }
  function sub() {
    if (isMock() && !(KA() && KA().configured())) return 'mock';
    try { let p = String(KA().token() || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; const o = JSON.parse(atob(p)); if (o.sub) return String(o.sub); } catch (e) { }
    const m = KA() && KA().member(); return m ? String(m.pub_id || m.email || '') : '';
  }
  function loggedIn() { return isMock() && !(KA() && KA().configured()) ? true : !!(KA() && KA().isLoggedIn()); }
  let mk = null; const mock = () => mk || (mk = mockBackend(root.sessionStorage));
  const call = (action, f) => (isMock() ? mock()[f](sub()) : KA().api(action, { token: KA().token() }));
  function put(parts) { return isMock() ? mock().put(sub(), parts) : KA().api('migratePut', { token: KA().token(), parts }); }
  function get() { return call('migrateGet', 'get'); }
  function ack() { return call('migrateAck', 'ack'); }
  // 舊網址搬家頁 → 新網址取回頁（模擬時留在同一個網址，sessionStorage 才拿得到）
  function inUrl() { return isMock() ? 'in.html?mock=1' : NEW_ORIGIN + '/migrate/in.html'; }
  const MSG = {
    migrate_none: '沒有找到搬家包（超過 30 分鐘、或已經取過了）。請回舊網址的搬家頁再按一次「打包上傳」。', too_large: '資料太大，後端放不下，請改用「下載搬家檔」。',
    bad_request: '搬家包格式不對，請回舊網址重新打包。', rate_limited: '這一個小時打包上傳太多次了，請休息一下再試，或改用「下載搬家檔」。'
  };
  function errorText(code) { return MSG[code] || (KA() && KA().errorText ? KA().errorText(code) : '發生了一點小問題，請稍後再試。'); }

  const API = { NEW_ORIGIN, TTL_MS, PART_MAX, TOTAL_MAX, PARTS_MAX, PUT_PER_HOUR, mockBackend, coinsPending, flushCoins, isMock, sub, loggedIn, put, get, ack, inUrl, errorText };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.MigrateAPI = API;
})(typeof window !== 'undefined' ? window : globalThis);
