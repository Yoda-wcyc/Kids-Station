/* parent-pin.js — 全站共用的家長密碼（家長頁 #parent 與 game/hero-island 都讀寫同一個鍵）。
   localStorage 'ks_parent_pin' = {v:1, salt, hash, at, mid?, up?}；hash = SHA-256(salt + '|' + PIN)，不存明碼。
   2026-12-02 搬到會員後端（kids GAS parentPinGet／Set／Reset；後端只存同一份加鹽雜湊、綁帳號）：
   - 介面不變、全部同步回傳：isSet／verify／set／change 照舊讀寫本機快取，跟後端的來回在背景做。
   - 登入時以後端為準：背景 parentPinGet（每 10 分鐘最多一次）→ 後端有就蓋掉本機快取；沒網路就用本機快取的雜湊驗。
   - 遷移：舊的本機密碼（後端還沒有）第一次驗證成功 → 自動上傳，已經設好的家長不用重設。
   - 帳號在後端已經有密碼：新裝置不能搶先設（後端回 pin_exists，本機改用後端的）；改密碼要先驗過舊密碼（10 分鐘內，只放記憶體），
     重設走「忘記家長密碼」：app.js 用帳號 email＋密碼 memberLogin 確認後清本機、再 set() → 後端 parentPinReset（10 分鐘內剛登入過才收）。
   - 錯 5 次鎖 15 分鐘（本機 ks_parent_pin_fail；後端 parentPinVerify 另有同樣的鎖）。
   Node 也能 require（測試用）；store 參數可傳入 {getItem,setItem} 取代 localStorage（傳 store 時不連後端）。 */
(function (root) {
  'use strict';
  const KEY = 'ks_parent_pin', SRV = 'ks_parent_pin_srv', FAIL = 'ks_parent_pin_fail';
  const LOCK_N = 5, LOCK_MS = 15 * 60000, SYNC_MS = 10 * 60000, OK_MS = 10 * 60000;
  let lastOk = null, syncing = null;   // lastOk＝這一頁剛驗過的密碼（只在記憶體、10 分鐘）：改密碼時給後端當舊密碼

  // 純 JS SHA-256（file:// 或非安全環境沒有 crypto.subtle 也能用）
  function sha256(msg) {
    const rr = (v, n) => (v >>> n) | (v << (32 - n));
    const H = [], K = []; let p = 2, n = 0;
    const isP = c => { for (let d = 2; d * d <= c; d++) if (c % d === 0) return false; return true; };
    while (n < 64) { if (isP(p)) { if (n < 8) H[n] = (Math.pow(p, 1 / 2) * 4294967296) | 0; K[n] = (Math.pow(p, 1 / 3) * 4294967296) | 0; n++; } p++; }
    const bytes = Array.from(new TextEncoder().encode(String(msg))), bits = bytes.length * 8;
    bytes.push(0x80); while (bytes.length % 64 !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (bits >>> (i * 8)) & 255);
    let h = H.slice(); const w = new Array(64);
    for (let j = 0; j < bytes.length; j += 64) {
      for (let i = 0; i < 16; i++) w[i] = (bytes[j + 4 * i] << 24) | (bytes[j + 4 * i + 1] << 16) | (bytes[j + 4 * i + 2] << 8) | bytes[j + 4 * i + 3];
      for (let i = 16; i < 64; i++) { const s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
      let [a, b, c, d, e, f, g, hh] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (hh + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h = [a, b, c, d, e, f, g, hh].map((v, i) => (v + h[i]) | 0);
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const valid = pin => /^\d{4,6}$/.test(String(pin == null ? '' : pin));
  function makeSalt() {
    const a = new Uint8Array(8);
    try { (root.crypto || globalThis.crypto).getRandomValues(a); } catch (e) { for (let i = 0; i < 8; i++) a[i] = Math.floor(Math.random() * 256); }
    return Array.from(a, x => x.toString(16).padStart(2, '0')).join('');
  }
  const hashWith = (salt, pin) => sha256(salt + '|' + pin);
  const st = store => store || root.localStorage;
  function read(store) { try { const v = st(store).getItem(KEY); const r = v ? JSON.parse(v) : null; return r && r.hash ? r : null; } catch (e) { return null; } }
  const getJ = (k, store) => { try { return JSON.parse(st(store).getItem(k) || 'null'); } catch (e) { return null; } };
  const putJ = (k, v, store) => { try { st(store).setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const delK = (k, store) => { try { st(store).removeItem(k); } catch (e) { } };

  // ---- 後端（只在真的 localStorage＋已登入時；KidsAuth 沒載入的頁面＝純本機，跟以前一樣） ----
  function auth() { const A = root.KidsAuth; try { return A && A.configured() && A.isLoggedIn() && A.token() ? A : null; } catch (e) { return null; } }
  function midOf(t) { try { let p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return String(JSON.parse(atob(p)).sub || ''); } catch (e) { return ''; } }
  function mark(A) { const m = getJ(SRV); return m && m.mid === midOf(A.token()) ? m : null; }   // 這個帳號在後端有沒有家長密碼（上次問到的）
  function adopt(A, r) {   // 後端有 → 以後端為準蓋掉本機快取；後端沒有 → 只記「沒有」，本機舊密碼留著等遷移
    const mid = midOf(A.token()), on = !!(r && r.set && /^[0-9a-f]{64}$/.test(r.hash) && r.salt);
    if (on) putJ(KEY, { v: 1, salt: r.salt, hash: r.hash, at: r.at || '', mid });
    putJ(SRV, { mid, set: on ? 1 : 0, t: Date.now() });
  }
  function upload(A, rec, how, oldPin) {
    const mid = midOf(A.token()), body = { token: A.token(), salt: rec.salt, hash: rec.hash };
    if (oldPin) body.old_pin = oldPin;
    return A.api(how === 'reset' ? 'parentPinReset' : 'parentPinSet', body).then(() => {
      const cur = read(); if (cur && cur.hash === rec.hash) putJ(KEY, { v: 1, salt: rec.salt, hash: rec.hash, at: rec.at || '', mid });
      putJ(SRV, { mid, set: 1, t: Date.now() }); return 'uploaded';
    }, e => {
      const b = e && e.body;
      if (b && b.set && b.hash) { adopt(A, b); return 'server_wins'; }   // 帳號已經有別的家長密碼：用後端的（擋新裝置搶先設）
      if (e && /^(reauth_required|wrong_password|pin_wrong|pin_locked)$/.test(e.code)) return A.api('parentPinGet', { token: A.token() }).then(r => { adopt(A, r); return 'server_wins'; }, () => 'pending');
      return 'pending';   // 沒網路／後端忙：本機留著 up，下次同步再傳
    });
  }
  function sync(force) {
    const A = auth(); if (!A) return Promise.resolve('offline');
    const mid = midOf(A.token()), m = getJ(SRV), loc = read();
    if (!force && m && m.mid === mid && Date.now() - (m.t || 0) < SYNC_MS && !(loc && loc.up)) return Promise.resolve('fresh');
    if (syncing) return syncing;
    syncing = A.api('parentPinGet', { token: A.token() }).then(r => {
      const l = read();
      if (l && l.up && (!l.mid || l.mid === mid) && (!r.set || l.up === 'reset')) return upload(A, l, r.set ? 'reset' : 'set');   // 上次沒傳成功的
      adopt(A, r); return r.set ? 'adopted' : 'none';
    }, () => 'offline').then(x => { syncing = null; return x; }, () => { syncing = null; return 'error'; });
    return syncing;
  }
  function lockLeft(store) { const f = getJ(FAIL, store); return f && f.until > Date.now() ? f.until - Date.now() : 0; }

  const API = {
    KEY, sha256, valid, read, sync, lockLeft,
    isSet(store) { if (!store) sync(); return !!read(store); },
    verify(pin, store) {
      const r = read(store), f = getJ(FAIL, store) || {}, now = Date.now();
      if (f.until > now) return false;   // 錯 5 次鎖 15 分鐘
      const ok = !!(r && valid(pin) && hashWith(r.salt || '', String(pin)) === r.hash);
      if (ok) {
        if (f.n || f.until) delK(FAIL, store);
        const A = !store && auth();
        if (!store) lastOk = { pin: String(pin), at: now };
        if (A && !r.up) { const m = mark(A); if (!m || !m.set) upload(A, r, 'set'); }   // 遷移：後端還沒有 → 這組本機密碼第一次驗證成功就上傳
      } else if (r && valid(pin)) {
        const n = (f.n || 0) + 1; putJ(FAIL, n >= LOCK_N ? { n: 0, until: now + LOCK_MS } : { n }, store);
      }
      return ok;
    },
    set(pin1, pin2, store) {
      if (!valid(pin1)) return { ok: false, reason: '密碼要 4–6 位數字' };
      if (String(pin1) !== String(pin2)) return { ok: false, reason: '兩次輸入不一樣' };
      const A = !store && auth(), prev = read(store);
      let how = '';
      if (A) {
        const m = mark(A), fresh = lastOk && Date.now() - lastOk.at < OK_MS && prev && hashWith(prev.salt || '', lastOk.pin) === prev.hash;
        if (!m && syncing) return { ok: false, reason: '正在跟帳號確認家長密碼，請過幾秒再按一次' };
        if (m && m.set && !fresh && prev) return { ok: false, reason: '這個帳號已經設過家長密碼，請重新整理後輸入家長密碼；忘記了可以用帳號密碼重設' };
        how = m && m.set ? (fresh ? 'change' : 'reset') : 'set';   // reset＝本機被「忘記家長密碼」清掉了，後端要 10 分鐘內剛用帳號密碼登入過才收
      }
      const salt = makeSalt(), rec = { v: 1, salt, hash: hashWith(salt, String(pin1)), at: new Date().toISOString() };
      if (A) Object.assign(rec, { mid: midOf(A.token()), up: how === 'reset' ? 'reset' : 'set' });
      if (!putJ(KEY, rec, store)) return { ok: false, reason: '這台裝置不能儲存（私密瀏覽？）' };
      delK(FAIL, store);
      if (A) upload(A, rec, how === 'reset' ? 'reset' : 'set', how === 'change' ? lastOk.pin : '');
      lastOk = null;
      return { ok: true };
    },
    change(oldPin, pin1, pin2, store) { return API.verify(oldPin, store) ? API.set(pin1, pin2, store) : { ok: false, reason: '舊密碼不對' }; },

    // ---- 家長頁卡片（app.js 只要放 cardHtml() 與 bindCard(render)） ----
    cardHtml() {
      const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const on = API.isSet(), get = k => { try { return JSON.parse(root.localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
      const T = get('hi_timer'), log = ((get('hi_parent') || {}).log || []).slice(-10).reverse(), timeOn = !!(get('hi_cfg') || {}).timeLimits;
      const mm = s => `${Math.floor(s / 60)} 分 ${Math.floor(s % 60)} 秒`;
      const pin = n => `<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" class="code-in" id="${n[0]}" placeholder="${n[1]}" aria-label="${n[1]}">`;
      const at = iso => { try { return new Date(iso).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false }); } catch (e) { return iso; } };
      return `<section class="card pin-card"><h2>🔒 家長密碼</h2>
        <p>狀態：<b>${on ? '已設定' : '未設定'}</b>（4–6 位數字${timeOn ? "；勇者島遊戲時間到了，要輸入這組密碼才能延長" : ""}）</p>
        <div class="row wrap">${(on ? [['pinold', '舊密碼']] : []).concat([['pin1', '新密碼'], ['pin2', '再輸入一次']]).map(pin).join('')}<button class="btn primary" id="pinsave">${on ? '修改密碼' : '設定密碼'}</button></div>
        <p class="muted">只存加密後的雜湊，不存密碼本身；${auth() ? '登入後存在帳號裡，換裝置登入同一個帳號也是這組（沒網路時用這台記住的）。' : '還沒登入：只存在這台裝置。'}</p>
        ${timeOn ? `<h3>勇者島 遊戲時間</h3>
        ${T ? `<p>${esc(T.day)}：${T.plan === 'paid' ? '付費會員（每天 60 分）' : '未付費（每天 10 分）'}，今天已玩 ${mm(T.used || 0)}${T.inf ? '，今日無限' : T.ext ? `，已延長 ${Math.round(T.ext / 60)} 分` : ''}</p>` : '<p class="muted">還沒玩過勇者島。</p>'}
        ${log.length ? `<ul>${log.map(x => `<li>${esc(x.date)}：${x.minutes === 'inf' ? '今日無限' : '+' + esc(x.minutes) + ' 分'}（${esc(at(x.at))}）</li>`).join('')}</ul>` : '<p class="muted">沒有延長紀錄。</p>'}` : ''}</section>`;
    },
    bindCard(rerender) {
      const b = document.getElementById('pinsave'); if (!b) return;
      b.onclick = () => {
        const v = id => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
        const r = API.isSet() ? API.change(v('pinold'), v('pin1'), v('pin2')) : API.set(v('pin1'), v('pin2'));
        alert(r.ok ? '家長密碼已儲存' : r.reason);
        if (r.ok && rerender) rerender();
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.KSParentPin = API;
  if (typeof window !== 'undefined') setTimeout(() => { sync(); }, 0);   // 頁面載入就跟帳號對一次（kids-auth.js 可能比這支晚載入）
})(typeof window !== 'undefined' ? window : globalThis);
