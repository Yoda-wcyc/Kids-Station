/* migrate/api.js — 搬家包的後端暫存（介面層）。頁面只呼叫 MigrateAPI.put／get，不直接碰後端。
   正式：kids GAS（KidsAuth.api，POST text/plain JSON），action 名稱照 kids-member docs/PHOTO_GRADING_SPEC.md §12-4：
     migratePut {token, parts:[字串…]} → {ok:true, expiresAt:毫秒}    只收登入的本人；每段 ≤ 90,000 字、總量 ≤ 1,000,000 字；同帳號再放一次＝覆蓋；30 分鐘過期
     migrateGet {token}               → {ok:true, parts:[…], at:毫秒}   取完即刪
     沒有資料或過期：error 'migrate_none'（不能回 not_found／expired：KidsAuth 會把那兩個當成「票失效」自動登出）；太大：'too_large'
   模擬後端（GAS 還沒做好、或網址帶 ?mock=1、或會員後端沒設定）：存在 sessionStorage（同分頁換頁還在），規則跟上面一樣，可以整個流程跑通。 */
(function (root) {
  'use strict';
  const NEW_ORIGIN = 'https://kids.yodaresearch.com';   // 12-02 定案的新網址（§12-2）
  const TTL_MS = 30 * 60 * 1000, PART_MAX = 90000, TOTAL_MAX = 1000000, PARTS_MAX = 20;
  const err = code => { const e = new Error(code); e.code = code; return e; };

  // 模擬後端：store＝有 getItem/setItem 的東西（瀏覽器 sessionStorage；測試傳假的），now＝時鐘
  function mockBackend(store, now) {
    now = now || Date.now; const K = 'kids_migrate_mock';
    const rd = () => { try { return JSON.parse(store.getItem(K) || '{}') || {}; } catch (e) { return {}; } };
    const wr = o => { try { store.setItem(K, JSON.stringify(o)); } catch (e) { throw err('server_error'); } };
    return {
      put(sub, parts) {
        if (!sub) return Promise.reject(err('expired'));
        if (!Array.isArray(parts) || !parts.length || parts.length > PARTS_MAX || parts.some(p => typeof p !== 'string' || p.length > PART_MAX)) return Promise.reject(err('bad_request'));
        if (parts.reduce((s, p) => s + p.length, 0) > TOTAL_MAX) return Promise.reject(err('too_large'));
        const o = rd(), exp = now() + TTL_MS; o[sub] = { parts, exp, at: now() }; wr(o);
        return Promise.resolve({ ok: true, expiresAt: exp });
      },
      get(sub) {
        const o = rd(), r = o[sub]; delete o[sub]; wr(o);   // 取完即刪（過期的也順便刪）
        if (!r || r.exp <= now()) return Promise.reject(err('migrate_none'));
        return Promise.resolve({ ok: true, parts: r.parts, at: r.at });
      }
    };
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
  function put(parts) {
    if (isMock()) return mock().put(sub(), parts);
    return KA().api('migratePut', { token: KA().token(), parts });
  }
  function get() {
    if (isMock()) return mock().get(sub());
    return KA().api('migrateGet', { token: KA().token() });
  }
  // 舊網址搬家頁 → 新網址取回頁（模擬時留在同一個網址，sessionStorage 才拿得到）
  function inUrl() { return isMock() ? 'in.html?mock=1' : NEW_ORIGIN + '/migrate/in.html'; }
  const MSG = { migrate_none: '沒有找到搬家包（超過 30 分鐘、或已經取過了）。請回舊網址的搬家頁再按一次「打包上傳」。', too_large: '資料太大，後端放不下。', bad_request: '搬家包格式不對，請回舊網址重新打包。' };
  function errorText(code) { return MSG[code] || (KA() && KA().errorText ? KA().errorText(code) : '發生了一點小問題，請稍後再試。'); }

  const API = { NEW_ORIGIN, TTL_MS, PART_MAX, TOTAL_MAX, PARTS_MAX, mockBackend, isMock, sub, loggedIn, put, get, inUrl, errorText };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.MigrateAPI = API;
})(typeof window !== 'undefined' ? window : globalThis);
