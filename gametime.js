/* gametime.js — 🎮 用學習幣買遊戲時間（2026-12-03，Yoda 拍板）。
   - 三個遊戲（勇者島 hero-island、方塊世界 hero-world、小朋友鎮 kids-town）的 index.html 用 <script src="../../gametime.js" data-game="…"> 載＝覆蓋層：
     進遊戲先問 gameTimeStatus → 沒時間全螢幕擋住（買時間／回學習島）、有時間右上角計時膠囊；只在畫面看得到時計時，每 30 秒回報 gameTimeUse。
     時間到：先叫遊戲存檔（HW.save／KT.save；勇者島每一步都同步寫 localStorage，等 2 秒）再擋。不重建遊戲 bundle。
     家長關掉收費（enabled=false）＝mode 'free'：不擋、不顯示膠囊，但照樣每 30 秒回報 gameTimeUse（後端只記今天玩了幾秒，家長區看得到）。
   - 首頁 index.html 不帶 data-game＝只給：家長區「🎮 遊戲時間」卡（parentHtml／bindParent）、學習島入口字（entryText）、每日清單完成送時間（dailyDone，kids-daily.js 呼叫）。
   - 後端 kids GAS：gameTimeStatus／gameTimeBuy／gameTimeUse／gameTimeDailyBonus／gameTimeParentSet。匯率、上限一律從 status 讀，不寫死。
   - 失敗：後端還沒部署（bad_request＝GAS 不認得的 action、not_configured、回應缺欄位）→ fail-open：不擋、不顯示膠囊。
     斷網 → 用最後一次 status（kids_gt_status）在本機倒數，回報排進 kids_gt_queue，連上網再補送。沒登入 → 跟全站一樣「要先登入，才可以開始玩遊戲喔！」。
   - 本機 key（都不同步、伺服器為準，migrate/KEYS.md C 類）：kids_gt_status、kids_gt_queue、kids_gt_bonus。
   上半部 _core（純函式）＋ make()（控制器，不碰 DOM，注入假後端就能測：test/gametime.test.js）。 */
(function (G) {
  'use strict';
  // ================= _core =================
  var REPORT_SEC = 30, USE_MAX = 60, WARN_SEC = 60, PACKS = 4, Q_MAX = 240, Q_DAYS = 7, SAVE_WAIT = 2000, SAVE_MAX = 6000;
  var NOT_DEPLOYED = { bad_request: 1, not_configured: 1, unknown_action: 1, unknown: 1, not_implemented: 1 };   // GAS 不認得的 action 回 bad_request（Code.gs handleAction_ default）
  var DEAD = { revoked: 1, expired: 1, bad_credentials: 1, not_found: 1, no_member: 1 };   // 跟 kids-auth.js 一樣：票不能用了（KidsAuth.api 已經登出）
  var num = function (v) { return typeof v === 'number' && isFinite(v); };
  // 後端規格 kids-member/docs/GAME_TIME_SPEC.md：買失敗（coins_insufficient 等）也帶完整 status，所以不看 ok
  function valid(s) { return !!s && typeof s.enabled === 'boolean' && ['balanceSec', 'todayUsedSec', 'dailyCapSec', 'secPerCoin', 'blockSec', 'blockCoins'].every(function (k) { return num(s[k]); }) && s.blockSec > 0 && s.blockCoins > 0; }
  function tpeDay(ms) { return new Date(+ms + 8 * 3600 * 1000).toISOString().slice(0, 10); }
  // 今天還能玩幾秒：存著的時間、今天上限剩下的，取小的；unsent＝本機已經玩掉、還沒被後端算進去的秒數
  function left(s, unsent) { if (!s) return 0; unsent = unsent || 0; return Math.max(0, Math.min(s.balanceSec - unsent, s.dailyCapSec - s.todayUsedSec - unsent)); }
  // 'none'｜'empty'（沒時間，可以買）｜'cap'（今天上限到了，不能買）
  function lockOf(s, unsent) {
    if (!s || !s.enabled) return 'none';
    unsent = unsent || 0;
    if (s.dailyCapSec - s.todayUsedSec - unsent <= 0) return 'cap';
    return s.balanceSec - unsent <= 0 ? 'empty' : 'none';
  }
  function packs(s) { var a = []; if (!valid(s)) return a; for (var n = 1; n <= PACKS; n++) a.push({ n: n, coins: n * s.blockCoins, sec: n * s.blockSec }); return a; }
  function fmt(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), r = sec % 60; return m ? m + ' 分' + (r ? ' ' + r + ' 秒' : '') : r + ' 秒'; }
  function clock(sec) { sec = Math.max(0, Math.ceil(sec)); var m = Math.floor(sec / 60), r = sec % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  // 快取的 status 是昨天（台北）的：今天已玩歸零、今天的贈送還沒領
  function rollDay(c, now) {
    if (!c || !c.s) return null;
    var s = JSON.parse(JSON.stringify(c.s));
    if (c.day !== tpeDay(now)) { s.todayUsedSec = 0; s.bonusGrantedToday = false; }
    return s;
  }
  // 學習島遊樂園入口那一行：🎮 剩 12 分／用學習幣換／明天再玩；不知道（沒登入、後端沒上線、家長關掉）＝''
  function entryText(s) {
    if (!valid(s) || !s.enabled) return '';
    var l = left(s, 0);
    if (l > 0) return '🎮 剩 ' + Math.ceil(l / 60) + ' 分';
    return lockOf(s, 0) === 'cap' ? '🎮 明天再玩' : '🎮 用學習幣換';
  }
  // 學習島遊樂園說明卡那一句：還剩幾分鐘、怎麼再換（數字都從 status 來）；不知道＝''
  function cardText(s) {
    if (!valid(s) || !s.enabled) return '';
    if (lockOf(s, 0) === 'cap') return '今天已經玩滿 ' + Math.round(s.dailyCapSec / 60) + ' 分鐘，明天再來玩。';
    var l = left(s, 0);
    return (l > 0 ? '還可以玩 ' + Math.ceil(l / 60) + ' 分鐘。用完了' : '遊戲時間用完了，') + '進遊戲裡可以用 ' + s.blockCoins + ' 枚學習幣換 ' + fmt(s.blockSec).replace(/ 分$/, ' 分鐘') + (s.bonusGrantedToday ? '。' : '；做完今天的清單，再送 ' + Math.round(bonusSec(s) / 60) + ' 分鐘。');
  }
  // 每日清單送時間：這個帳號今天問過了沒（kids_gt_bonus＝'帳號|台北日期'；快取說今天領過也算）
  function bonusDue(stored, mid, day, cachedS) { return !!mid && stored !== mid + '|' + day && !(cachedS && cachedS.bonusGrantedToday); }
  // 每日清單送幾秒：後端 status 的 dailyBonusSec（＝GT_DAILY_BONUS_SEC）；舊後端沒給才用預設（只寫這一處）
  var BONUS_SEC_DEFAULT = 600;
  function bonusSec(s) { return s && num(s.dailyBonusSec) && s.dailyBonusSec > 0 ? s.dailyBonusSec : BONUS_SEC_DEFAULT; }
  function grantText(r) { return '🎮 送你 ' + Math.round(bonusSec(r) / 60) + ' 分鐘遊戲時間'; }
  function jwtSub(t) {
    try {
      var p = String(t || '').split('.')[1]; if (!p) return '';
      p = p.replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '=';
      var raw = typeof atob === 'function' ? atob(p) : Buffer.from(p, 'base64').toString('binary');
      var o = JSON.parse(raw); return o && o.sub != null ? String(o.sub) : '';
    } catch (e) { return ''; }
  }
  function newId(pre) {
    try { if (G.crypto && G.crypto.randomUUID) return pre + G.crypto.randomUUID(); } catch (e) { }
    return pre + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
  var MSG = {
    coins_insufficient: '學習幣不夠喔！回學習島做練習，賺更多學習幣吧。',
    gt_balance_full: '你存的遊戲時間已經滿了，先去玩吧！',
    network: '連不上網路，等一下再按一次（不會重複扣幣）。',
    server_error: '學習站忙線中，等一下再按一次（不會重複扣幣）。',
    rate_limited: '按太快了，休息一下再試。'
  };

  // ================= 控制器（不碰 DOM） =================
  // o = { game, api(action, body)→Promise, token()→string, loggedIn()→bool, configured()→bool, now()→ms, visible()→bool,
  //       store:{get(k),set(k,v),del(k)}, save()→Promise（遊戲存檔）, pause()/resume()（選用）, onChange(state)（選用）, id(pre)（選用） }
  function make(o) {
    var st = null, mode = 'loading', pending = 0, warned = false, locking = false, flushing = false, offline = false, playId = '', busy = false, confirm = 0, reqId = '', reqN = 0, msg = '', entry = true;
    var K_ST = 'kids_gt_status', K_Q = 'kids_gt_queue';
    var mkId = o.id || newId, now = function () { return o.now ? o.now() : Date.now(); };
    function mid() { return jwtSub(o.token()); }
    function getJ(k, d) { try { var v = JSON.parse(o.store.get(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
    function readQ() { var q = getJ(K_Q, []); return Array.isArray(q) ? q : []; }
    function writeQ(q) { if (q.length) o.store.set(K_Q, JSON.stringify(q.slice(-Q_MAX))); else o.store.del(K_Q); }
    function myQ() { var m = mid(), t = now(); return readQ().filter(function (e) { return e && e.mid === m && t - (+e.ts || 0) < Q_DAYS * 864e5; }); }
    function unsent() { return pending + myQ().reduce(function (n, e) { return n + (+e.sec || 0); }, 0); }
    function emit() { try { if (o.onChange) o.onChange(state()); } catch (e) { } }
    function setMode(m) {
      var was = mode; mode = m;
      if ((m === 'play' || m === 'free') && was !== 'play' && was !== 'free') { try { if (o.resume) o.resume(); } catch (e) { } }
      emit();
    }
    function cache(s) { o.store.set(K_ST, JSON.stringify({ mid: mid(), at: now(), day: tpeDay(now()), s: s })); }
    function cached() { var c = getJ(K_ST, null); return c && c.mid === mid() && valid(c.s) ? rollDay(c, now()) : null; }
    function open() { st = null; o.store.del(K_ST); setMode('open'); }   // fail-open：不擋、不顯示膠囊
    function call(action, body) { body = body || {}; body.token = o.token(); return o.api(action, body); }
    // 收到一份 status（後端或快取）
    function adopt(s, fromCache) {
      if (!valid(s)) return open();
      st = s; if (!fromCache) { cache(s); offline = false; }
      if (!s.enabled) return setMode('free');   // 家長關掉收費：不擋、不顯示膠囊，但照樣回報秒數（後端只記今天玩了多久）
      var l = lockOf(st, unsent());
      if (l === 'none') { entry = false; setMode('play'); }
      else if ((mode === 'play' || mode === 'free') && !fromCache) lockNow(l);
      else setMode(l);
    }
    function fail(e, fallback) {
      var c = e && e.code;
      if (DEAD[c] === 1) { st = null; return setMode('login'); }
      if (NOT_DEPLOYED[c] === 1) return open();
      offline = true;   // network／server_error／timeout：用最後一次 status 在本機倒數
      if (fallback) fallback();
    }
    function refresh() {
      if (!o.configured()) return Promise.resolve(open());
      if (!o.loggedIn()) { st = null; return Promise.resolve(setMode('login')); }
      return call('gameTimeStatus').then(function (r) { adopt(r); return flush(); }, function (e) {
        fail(e, function () { var c = cached(); if (c && !st) adopt(c, true); else if (st) adopt(st, true); else open(); });
      });
    }
    function start() { playId = mkId('p-'); warned = false; pending = 0; entry = true; mode = 'loading'; emit(); return refresh(); }
    // 把累積的秒數切成 ≤60 秒一筆排進佇列（存在本機，關掉頁面也不會丟），再送
    function queuePending() {
      var q = readQ(), m = mid(), t = now();
      while (pending >= 1) { var s = Math.min(USE_MAX, Math.floor(pending)); q.push({ sec: s, game: o.game, playId: playId, mid: m, ts: t }); pending -= s; }
      writeQ(q);
    }
    function flush() {
      if (flushing || !st || mode === 'open' || mode === 'login') return Promise.resolve(false);
      var q = myQ(); if (!q.length) return Promise.resolve(true);
      flushing = true;
      var e = q[0];
      return call('gameTimeUse', { sec: e.sec, game: e.game, playId: e.playId }).then(function (r) {
        flushing = false; offline = false;
        writeQ(readQ().filter(function (x) { return !(x.ts === e.ts && x.playId === e.playId && x.sec === e.sec && x.mid === e.mid); }));
        if (valid(r)) { st = r; cache(r); }
        if (r && (r.lock === 'empty' || r.lock === 'cap')) { lockNow(r.lock); return true; }
        if (st && !st.enabled && mode === 'play') setMode('free');   // 玩到一半家長關掉收費
        else if (st && st.enabled && mode === 'free') { adopt(st); if (mode !== 'play') return true; }   // 玩到一半家長打開收費：照一般規則（沒時間就先存檔再擋）
        return flush();
      }, function (x) {
        flushing = false;
        var c = x && x.code;
        if (DEAD[c] === 1) { setMode('login'); return false; }
        if (NOT_DEPLOYED[c] === 1) { writeQ(readQ().filter(function (y) { return y.mid !== e.mid; })); open(); return false; }
        if (c === 'network' || c === 'server_error' || c === 'timeout' || c === 'rate_limited') { offline = true; emit(); return false; }   // 留在佇列，連上再送
        writeQ(readQ().filter(function (y) { return !(y.ts === e.ts && y.playId === e.playId); })); return flush();   // 這一筆被拒（格式）：丟掉，免得一直重送
      });
    }
    // 時間到：先存檔再擋（存檔函式找不到的遊戲至少等 2 秒）
    function lockNow(kind) {
      if (locking || mode === kind) return Promise.resolve();
      locking = true; queuePending(); flush();
      var done = function () { locking = false; try { if (o.pause) o.pause(); } catch (e) { } setMode(kind); };
      var p; try { p = Promise.resolve(o.save ? o.save() : null); } catch (e) { p = Promise.resolve(); }
      return Promise.race([p.catch(function () { }), new Promise(function (r) { setTimeout(r, SAVE_MAX); })]).then(done, done);
    }
    // 每秒叫一次（dt 秒）；畫面看不到不算
    function tick(dt) {
      if ((mode !== 'play' && mode !== 'free') || locking || !st || !o.visible()) return;
      pending += Math.max(0, Math.min(dt, 5));
      if (mode === 'free') { if (pending >= REPORT_SEC) { queuePending(); flush(); } return; }   // 不收費：只回報，不倒數、不擋
      var l = left(st, unsent());
      if (!warned && l <= WARN_SEC && l > 0) { warned = true; if (o.onWarn) try { o.onWarn(); } catch (e) { } }
      if (pending >= REPORT_SEC) { queuePending(); flush(); }
      if (l <= 0) lockNow(lockOf(st, unsent()) === 'cap' ? 'cap' : 'empty');
      else emit();
    }
    function hide() { queuePending(); flush(); }   // 藏起來／關頁面：秒數先進佇列
    function online() { offline = false; if (!st && o.loggedIn()) return refresh(); return flush(); }
    // ---- 購買：先選包數 → 確認 → 送（同一包數重試沿用同一個 reqId，後端不會扣兩次）----
    function ask(n) { if (busy || mode !== 'empty') return; n = Math.max(1, Math.min(PACKS, n | 0)); confirm = n; msg = ''; emit(); }
    function no() { if (busy) return; confirm = 0; emit(); }
    function yes() {
      if (busy || !confirm || mode !== 'empty') return Promise.resolve(false);
      var n = confirm;
      if (reqN !== n || !reqId) { reqId = mkId('gt-'); reqN = n; }
      busy = true; msg = ''; emit();
      return call('gameTimeBuy', { blocks: n, reqId: reqId }).then(function (r) {
        busy = false; reqId = ''; reqN = 0; confirm = 0;
        msg = '買好了！多了 ' + fmt(n * st.blockSec) + '遊戲時間 🎉';
        adopt(r); return true;
      }, function (e) {
        busy = false; var c = e && e.code;
        if (c !== 'network' && c !== 'server_error' && c !== 'timeout') { reqId = ''; reqN = 0; confirm = 0; }
        if (e && e.body && valid(e.body)) { st = e.body; cache(st); }
        if (DEAD[c] === 1) { setMode('login'); return false; }
        if (c === 'gt_disabled' && e.body && valid(e.body)) { adopt(e.body); return false; }   // 收費關了：放行，照樣記秒數
        if (NOT_DEPLOYED[c] === 1 || c === 'gt_disabled') { open(); return false; }
        msg = MSG[c] || '沒有買成功，等一下再試。'; emit(); return false;
      });
    }
    function state() {
      var u = unsent();
      return { mode: mode, st: st, left: st ? left(st, u) : 0, unsent: u, pending: pending, queue: myQ().length, offline: offline, busy: busy, confirm: confirm, msg: msg, entry: entry, playId: playId, reqId: reqId, warned: warned, locking: locking, packs: packs(st) };
    }
    return { start: start, refresh: refresh, tick: tick, hide: hide, online: online, flush: flush, ask: ask, no: no, yes: yes, state: state, adopt: adopt, cached: cached, cache: cache };
  }

  var core = { valid: valid, left: left, lockOf: lockOf, packs: packs, fmt: fmt, clock: clock, tpeDay: tpeDay, rollDay: rollDay, entryText: entryText, cardText: cardText, bonusDue: bonusDue, bonusSec: bonusSec, grantText: grantText, jwtSub: jwtSub, NOT_DEPLOYED: NOT_DEPLOYED, REPORT_SEC: REPORT_SEC, USE_MAX: USE_MAX, make: make };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // ================= 瀏覽器 =================
  var W = window, GAME = (function () { try { return (document.currentScript && document.currentScript.getAttribute('data-game')) || ''; } catch (e) { return ''; } })();
  var BASE = (function () { try { return new URL('.', document.currentScript.src).href; } catch (e) { return ''; } })();
  var HOME = BASE + 'index.html#island/g5';   // 學習島：遊樂園只在五六年級島（12-04 再追加：三座島各自獨立）→ 回五六年級島
  var A = function () { return W.KidsAuth; };
  var store = {
    get: function (k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { W.localStorage.setItem(k, v); } catch (e) { } },
    del: function (k) { try { W.localStorage.removeItem(k); } catch (e) { } }
  };
  function configured() { try { return !!(A() && A().configured()); } catch (e) { return false; } }
  function loggedIn() { try { return !!(A() && A().configured() && A().isLoggedIn()); } catch (e) { return false; } }
  function token() { try { return (A() && A().token()) || ''; } catch (e) { return ''; } }
  // 15 秒沒回＝網路錯誤（重送同一個 reqId，後端不會扣兩次）
  function api(action, body) {
    if (!configured()) return Promise.reject({ code: 'not_configured' });
    return Promise.race([A().api(action, body), new Promise(function (_, no) { setTimeout(function () { no({ code: 'network' }); }, 15000); })]);
  }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var FONT = '-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
  var cssDone = false;
  function css() {
    if (cssDone) return; cssDone = true;
    var s = document.createElement('style');
    s.textContent = '.gt-pill{position:fixed;z-index:2147482700;right:calc(12px + env(safe-area-inset-right));top:calc(var(--gt-top,8px) + env(safe-area-inset-top));pointer-events:none;padding:6px 14px;border-radius:999px;background:var(--card-2,rgba(255,248,236,.95));border:2px solid var(--line,#f0e2c8);color:var(--ink,#263445);font:800 20px/1.2 ' + FONT + ';font-variant-numeric:tabular-nums;box-shadow:0 2px 8px rgba(38,52,69,.2);white-space:nowrap}'
      + '@media (max-width:600px){body:has(.scr.on .mats) .gt-pill{--gt-top:92px}}'   // 手機寬的勇者島：這一頁右上角有材料數量就移到頁首下面；戰鬥沒有材料、下面是血條，照舊
      + '.gt-pill.gt-low{background:var(--pri-soft,#ffe1d6);border-color:var(--pri,#ff8a3d)}'
      + '.gt-block{position:fixed;inset:0;z-index:2147482800;display:flex;align-items:center;justify-content:center;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(16px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) calc(16px + env(safe-area-inset-bottom)) calc(16px + env(safe-area-inset-left));background:rgba(38,52,69,.72);font:20px/1.55 ' + FONT + ';color:var(--ink,#263445);box-sizing:border-box}'
      + '.gt-card{width:min(560px,100%);max-height:100%;overflow:auto;margin:auto;background:var(--card,#fff);border-radius:24px;border:3px solid var(--line,#f0e2c8);box-shadow:0 10px 30px rgba(0,0,0,.3);padding:22px 20px;text-align:center;box-sizing:border-box}'
      + '.gt-i{font-size:56px;line-height:1.1}.gt-t{font-size:26px;font-weight:800;margin:8px 0}.gt-s{font-size:19px;color:var(--muted,#4b5563);margin:6px 0 12px}'
      + '.gt-info{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0 14px}.gt-info b{display:inline-block;padding:6px 14px;border-radius:999px;background:var(--card-2,#fff8ec);border:2px solid var(--line,#f0e2c8);font-size:19px}'
      + '.gt-packs{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:6px 0 12px}'
      + '.gt-b{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:8px 16px;border-radius:16px;border:2px solid var(--line,#f0e2c8);background:var(--card,#fff);color:var(--ink,#263445);font:700 20px/1.25 ' + FONT + ';text-decoration:none;cursor:pointer;box-shadow:0 3px 0 var(--line,#f0e2c8);touch-action:manipulation;box-sizing:border-box}'
      + '.gt-b:active{transform:translateY(2px);box-shadow:none}.gt-b[disabled]{opacity:.45;cursor:default}.gt-b.gt-p{background:var(--pri,#ff8a3d);border-color:var(--pri,#ff8a3d);color:var(--pri-ink,#fff);box-shadow:0 3px 0 var(--pri-edge,#d96a22)}'
      + '.gt-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.gt-row .gt-b{flex:1 1 200px}.gt-ask{margin:6px 0 12px;padding:12px;border-radius:16px;background:var(--card-2,#fff8ec);border:2px solid var(--line,#f0e2c8)}.gt-ask p{margin:0 0 10px;font-size:22px;font-weight:800}'
      + '.gt-msg{min-height:1.5em;margin:6px 0;font-weight:700;color:var(--no-ink,#b4471f)}.gt-msg.gt-ok{color:var(--ok-ink,#1f7a45)}'
      + '.gt-toast{position:fixed;z-index:2147482900;left:50%;transform:translateX(-50%);top:calc(70px + env(safe-area-inset-top));max-width:min(92vw,520px);padding:12px 20px;border-radius:18px;background:#263445;color:#fff;font:800 20px/1.4 ' + FONT + ';box-shadow:0 6px 20px rgba(0,0,0,.3);text-align:center;pointer-events:none}';
    (document.head || document.documentElement).appendChild(s);
  }
  function toast(text) {
    try {
      if (W.KidsCoins && W.KidsCoins.toast && !GAME) return W.KidsCoins.toast(text);   // 首頁：跟「+N 🪙」同一種提示
      if (!document.body) return;
      css(); var t = document.createElement('div'); t.className = 'gt-toast'; t.setAttribute('role', 'status'); t.textContent = text;
      document.body.appendChild(t); setTimeout(function () { try { t.remove(); } catch (e) { } }, 4500);
    } catch (e) { }
  }
  function emitChange() { try { W.dispatchEvent(new Event('kids-gametime')); } catch (e) { } }

  // ---------- 各遊戲：存檔、暫停 ----------
  function gameObj() { return GAME === 'hero-world' ? W.HW : GAME === 'kids-town' ? W.KT : null; }
  var paused = false;
  var adapter = {
    // 方塊世界、小朋友鎮：window.HW／KT.save()（saveNow，存 IndexedDB）；勇者島沒有對外的存檔函式（game.js 每一步都同步寫 hi_save），等 2 秒
    save: function () { var g = gameObj(); if (g && typeof g.save === 'function') return Promise.resolve(g.save()).then(function () { }, function () { return wait(SAVE_WAIT); }); return wait(SAVE_WAIT); },
    pause: function () {
      try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) { }
      var g = gameObj(); if (g && g.G && !g.G.overlay) { g.G.overlay = 'gametime'; paused = true; }   // 遊戲迴圈看到 G.overlay 就不跑 step（不會被怪打）
      try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e) { }
    },
    resume: function () { var g = gameObj(); if (paused && g && g.G && g.G.overlay === 'gametime') g.G.overlay = null; paused = false; }
  };

  // ---------- 畫面 ----------
  var pill = null, block = null, ctl = null, lastKey = '';
  function blocking() { var m = ctl && ctl.state().mode; return m === 'login' || m === 'empty' || m === 'cap'; }
  function draw(s) {
    if (!document.body) return;
    css();
    if (!pill) { pill = document.createElement('div'); pill.className = 'gt-pill'; pill.setAttribute('aria-hidden', 'true'); pill.hidden = true; document.body.appendChild(pill); if (GAME !== 'hero-island') pill.style.setProperty('--gt-top', '72px'); }
    pill.hidden = s.mode !== 'play';
    if (s.mode === 'play') { pill.innerHTML = (window.KidsTheme && KidsTheme.icon ? KidsTheme.icon('game', '🎮') : '🎮') + ' ' + clock(s.left); /* 🖼️ 介面小圖示（nocopy.js）；textContent 不變 */ pill.classList.toggle('gt-low', s.left <= WARN_SEC); }
    var on = s.mode === 'login' || s.mode === 'empty' || s.mode === 'cap';
    if (!on) { if (block) { block.remove(); block = null; lastKey = ''; } return; }
    // 只有內容變了才重畫（每秒的 tick 不要把按鈕換掉）
    var key = [s.mode, s.busy, s.confirm, s.msg, s.entry, s.st && s.st.coinBalance, s.st && s.st.balanceSec, s.st && s.st.todayUsedSec, s.st && s.st.dailyCapSec, s.offline].join('|');
    if (block && key === lastKey) return;
    lastKey = key;
    if (!block) {
      block = document.createElement('div'); block.className = 'gt-block'; block.setAttribute('role', 'dialog'); block.setAttribute('aria-modal', 'true'); block.setAttribute('aria-labelledby', 'gt-t');
      block.addEventListener('click', onClick); document.body.appendChild(block);
    }
    block.innerHTML = '<div class="gt-card">' + cardHtml(s) + '</div>';
    var f = block.querySelector('[data-gt="yes"]') || block.querySelector('.gt-b:not([disabled])'); try { if (f) f.focus({ preventScroll: true }); } catch (e) { }
  }
  function cardHtml(s) {
    var back = '<a class="gt-b" href="' + esc(HOME) + '">📚 回學習島賺學習幣</a>';
    if (s.mode === 'login') {
      var lu = ''; try { lu = A().loginUrl(); } catch (e) { lu = BASE + 'login.html'; }
      return '<div class="gt-i">🙋</div><div class="gt-t" id="gt-t">要先登入，才可以開始玩遊戲喔！</div><p class="gt-s">玩遊戲要用學習幣換遊戲時間。先登入一次就好！</p>'
        + '<div class="gt-row"><a class="gt-b gt-p" href="' + esc(lu) + '">🔑 去登入</a><a class="gt-b" href="' + esc(HOME) + '">📚 回學習島</a></div>';
    }
    var t = s.st, cap = t ? Math.round(t.dailyCapSec / 60) : 0, coins = t && num(t.coinBalance) ? t.coinBalance : null;
    if (s.mode === 'cap') {
      return '<div class="gt-i">🌙</div><div class="gt-t" id="gt-t">今天的遊戲時間用完了，明天再來</div>'
        + '<p class="gt-s">每天最多玩 ' + cap + ' 分鐘，明天會重新開始。' + (t && t.balanceSec > 0 ? '還沒玩完的 ' + fmt(t.balanceSec) + '會留到明天。' : '') + '</p>'
        + '<div class="gt-row">' + back + '</div>';
    }
    var todayLeft = t ? Math.max(0, t.dailyCapSec - t.todayUsedSec) : 0;
    var h = '<div class="gt-i">' + (s.entry ? '🎮' : '⏰') + '</div><div class="gt-t" id="gt-t">' + (s.entry ? '用學習幣換遊戲時間' : '遊戲時間用完了') + '</div>'
      + '<div class="gt-info"><b>🪙 學習幣 ' + (coins == null ? '…' : coins) + ' 枚</b><b>🎮 遊戲時間 ' + fmt(t ? t.balanceSec : 0) + '</b></div>'
      + '<p class="gt-s">只用花用罐的學習幣。今天最多還能玩 ' + fmt(todayLeft) + '；買多的會留到明天。</p>';
    if (s.confirm) {
      var p = s.packs[s.confirm - 1];
      h += '<div class="gt-ask"><p>要用 ' + p.coins + ' 幣買 ' + fmt(p.sec) + '嗎？</p><div class="gt-row"><button type="button" class="gt-b gt-p" data-gt="yes"' + (s.busy ? ' disabled' : '') + '>' + (s.busy ? '購買中…' : '✅ 確定買') + '</button><button type="button" class="gt-b" data-gt="no"' + (s.busy ? ' disabled' : '') + '>先不要</button></div></div>';
    } else {
      h += '<div class="gt-packs">' + s.packs.map(function (p) { var poor = coins != null && coins < p.coins; return '<button type="button" class="gt-b' + (p.n === 1 ? ' gt-p' : '') + '" data-gt="ask" data-n="' + p.n + '"' + (poor || s.busy ? ' disabled' : '') + '>用 ' + p.coins + ' 幣買 ' + fmt(p.sec) + '</button>'; }).join('') + '</div>';
    }
    h += '<p class="gt-msg' + (/買好了/.test(s.msg) ? ' gt-ok' : '') + '" role="status" aria-live="polite">' + esc(s.msg || (s.offline ? '連不上網路，連上之後再買。' : '')) + '</p>';
    return h + '<div class="gt-row">' + back + '</div>';
  }
  function onClick(e) {
    var b = e.target.closest && e.target.closest('[data-gt]'); if (!b || b.disabled || !ctl) return;
    var a = b.getAttribute('data-gt');
    if (a === 'ask') ctl.ask(+b.getAttribute('data-n'));
    else if (a === 'no') ctl.no();
    else if (a === 'yes') ctl.yes().then(function (ok) { if (ok) { emitChange(); try { if (W.KidsCoins) W.KidsCoins.refresh(1); } catch (x) { } } });
  }

  // ---------- 遊戲頁：開機 ----------
  function bootGame() {
    ctl = make({ game: GAME, api: api, token: token, loggedIn: loggedIn, configured: configured, visible: function () { return document.visibilityState === 'visible'; }, store: store, save: adapter.save, pause: adapter.pause, resume: adapter.resume, onChange: draw,
      onWarn: function () { toast('⏰ 遊戲時間剩 1 分鐘，記得找地方存好喔！'); } });
    // 擋住的時候，鍵盤不要傳到遊戲（方塊世界 WASD、Enter 開始）
    W.addEventListener('keydown', function (e) { if (blocking() && !(block && block.contains(e.target))) { e.stopImmediatePropagation(); if (e.key !== 'Tab') e.preventDefault(); } }, true);
    var last = Date.now();
    setInterval(function () { var t = Date.now(), dt = (t - last) / 1000; last = t; try { ctl.tick(Math.min(dt, 2)); } catch (e) { } }, 1000);
    document.addEventListener('visibilitychange', function () {
      last = Date.now();
      if (document.visibilityState === 'hidden') ctl.hide();
      else { var m = ctl.state().mode; if (m === 'empty' || m === 'cap' || m === 'login') ctl.refresh(); else ctl.flush(); }   // 回來：可能在別頁賺了學習幣、登入了
    });
    W.addEventListener('pagehide', function () { ctl.hide(); });
    W.addEventListener('online', function () { ctl.online(); });
    W.addEventListener('storage', function (e) { if (e.key === 'kids_jwt' || e.key === null) ctl.start(); });
    setInterval(function () { if (ctl.state().offline) ctl.online(); }, 30000);   // 斷網時每 30 秒試著補送
    ctl.start();
  }

  // ---------- 首頁：學習島入口、每日清單送時間、家長區 ----------
  var peekAt = 0, peekBusy = false;
  function curMid() { return jwtSub(token()); }
  function cachedStatus() { try { var c = JSON.parse(store.get('kids_gt_status') || 'null'); return c && c.mid === curMid() && valid(c.s) ? rollDay(c, Date.now()) : null; } catch (e) { return null; } }
  function putStatus(s) { if (valid(s) && s.enabled) store.set('kids_gt_status', JSON.stringify({ mid: curMid(), at: Date.now(), day: tpeDay(Date.now()), s: s })); else store.del('kids_gt_status'); }
  // 背景問一次 status（60 秒最多一次），回來發 kids-gametime 讓學習島重畫
  function peek(force) {
    if (!loggedIn() || peekBusy || (!force && Date.now() - peekAt < 60000)) return Promise.resolve(cachedStatus());
    peekBusy = true; peekAt = Date.now();
    return api('gameTimeStatus', { token: token() }).then(function (r) { peekBusy = false; putStatus(r); emitChange(); return valid(r) ? r : null; },
      function (e) { peekBusy = false; if (e && NOT_DEPLOYED[e.code] === 1) { store.del('kids_gt_status'); emitChange(); } return null; });
  }
  function entry() { return loggedIn() ? entryText(cachedStatus()) : ''; }
  function card() { return loggedIn() ? cardText(cachedStatus()) : ''; }
  var bonusBusy = false, bonusAt = 0;
  function dailyDone(day) {
    try {
      if (!loggedIn() || bonusBusy || Date.now() - bonusAt < 60000) return;
      var m = curMid(), d = tpeDay(Date.now()), c = cachedStatus();
      if (!bonusDue(store.get('kids_gt_bonus'), m, d, c)) return;
      bonusBusy = true; bonusAt = Date.now();
      api('gameTimeDailyBonus', { token: token() }).then(function (r) {
        bonusBusy = false; store.set('kids_gt_bonus', m + '|' + d);
        if (valid(r)) { putStatus(r); if (ctl) ctl.adopt(r); }
        if (r && r.granted) toast(grantText(r));
        emitChange();
      }, function (e) {
        bonusBusy = false; var code = e && e.code;
        if (code !== 'network' && code !== 'server_error' && code !== 'timeout') store.set('kids_gt_bonus', m + '|' + d);   // 後端沒上線、家長關掉…今天不再問；斷網下次再試
      });
    } catch (e) { bonusBusy = false; }
  }
  // 家長區卡片（app.js #parent 的「🎮 遊戲時間」）
  function parentHtml() {
    return '<section class="card" id="gtParent"><h2>🎮 遊戲時間（勇者島、方塊世界、小朋友鎮）</h2><div id="gtBody"><p class="muted">讀取中…</p></div></section>';
  }
  function bindParent(root) {
    var box = root && root.querySelector('#gtBody'); if (!box) return;
    var say = function (t, ok) { var m = box.querySelector('#gtMsg'); if (m) { m.textContent = t; m.style.color = ok ? 'var(--ok-ink,#1f7a45)' : ok === false ? 'var(--no-ink,#b4232a)' : ''; } };
    var paint = function (s) {
      var wasOpen = (box.querySelector('#gtMore') || {}).open;
      var u = Math.round(s.todayUsedSec / 60), l = Math.floor(left(s, 0) / 60);
      box.innerHTML = (s.enabled ? '<p>今天已玩 <b>' + u + '</b> 分，今天還能玩 <b>' + l + '</b> 分。</p>'
          : '<p>今天已玩 <b>' + u + '</b> 分（現在不收費：只記錄玩了多久，不扣學習幣、不扣存著的時間）。</p>')
        + '<div class="row wrap"><label>每天上限 <input type="number" class="code-in" id="gtCap" min="0" max="240" step="5" inputmode="numeric" value="' + Math.round(s.dailyCapSec / 60) + '" aria-label="每天上限（分鐘）"> 分鐘</label></div>'
        + '<details class="dg-how" id="gtMore"><summary>說明：遊戲時間怎麼來、多送幾分鐘</summary>'
        + '<p>孩子做題賺學習幣，' + s.blockCoins + ' 枚換 ' + fmt(s.blockSec) + '，一次最多換 ' + fmt(PACKS * s.blockSec) + '；做完當天的清單，再送 ' + fmt(bonusSec(s)) + '。沒玩完的會存起來，現在存著 ' + fmt(s.balanceSec) + '。存得再多，一天也只能玩到「每天上限」。</p>'
        + '<div class="row wrap"><label class="ck"><input type="checkbox" id="gtOn"' + (s.enabled ? ' checked' : '') + '> 要用學習幣換遊戲時間（關掉＝三個遊戲都不限時間）</label></div>'
        + '<div class="row wrap"><label>這次多送 <input type="number" class="code-in" id="gtGrant" min="0" max="120" step="5" inputmode="numeric" value="0" aria-label="加送時間（分鐘）"> 分鐘</label></div><p class="muted">按儲存送一次，不是每天都送。沒玩完的會留到明天。</p></details>'
        + '<div class="row wrap"><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" class="code-in" id="gtPin" placeholder="家長密碼" aria-label="家長密碼"><button class="btn primary" id="gtSave">儲存</button></div>'
        + '<p class="muted" id="gtMsg" role="status" aria-live="polite"></p>';
      box.querySelector('#gtMore').open = !!wasOpen;
      box.querySelector('#gtSave').onclick = save;
    };
    var save = function () {
      var b = box.querySelector('#gtSave'), pin = box.querySelector('#gtPin').value.trim(), cap = +box.querySelector('#gtCap').value, grant = +box.querySelector('#gtGrant').value || 0;
      if (!(Math.floor(cap) === cap && cap >= 0 && cap <= 240)) return say('每天上限要 0～240 分鐘。');
      if (!(Math.floor(grant) === grant && grant >= 0 && grant <= 120)) return say('加送一次最多 120 分鐘。');
      if (!pin) { box.querySelector('#gtPin').focus(); return say('還沒儲存。請先輸入家長密碼。', false); }
      var P = W.KSParentPin;
      if (!P || !P.verify(pin)) return say(P && P.lockLeft && P.lockLeft() ? '密碼錯太多次，15 分鐘後再試。' : '家長密碼不對。');
      var body = { token: token(), pin: pin, enabled: box.querySelector('#gtOn').checked, dailyCapMin: cap };
      if (grant > 0) body.grantMin = grant;
      b.disabled = true; say('儲存中…');
      api('gameTimeParentSet', body).then(function (r) {
        b.disabled = false; putStatus(r); emitChange();
        if (valid(r)) paint(r);
        var g = num(r && r.grantedSec) ? Math.round(r.grantedSec / 60) : grant;   // 加送超過上限時後端會截掉，照實際加的說
        say('已儲存。' + (grant > 0 ? (g > 0 ? '加送了 ' + g + ' 分鐘' + (g < grant ? '（存著的時間最多到每天上限＋120 分，多的沒加）' : '') + '。' : '存著的遊戲時間已經到上限，這次沒有加送。') : ''), true);
      }, function (e) {
        b.disabled = false; var c = e && e.code;
        say(c === 'pin_wrong' ? '家長密碼不對' + (e.body && num(e.body.left) ? '（還能試 ' + e.body.left + ' 次）' : '') + '。' : c === 'pin_locked' ? '密碼錯太多次，15 分鐘後再試。' : c === 'pin_not_set' ? '家長密碼還沒存進帳號，過幾秒再按一次。'
          : NOT_DEPLOYED[c] === 1 ? '遊戲時間功能還在準備中，現在三個遊戲都不限時間。' : c === 'network' ? '連不上網路，等一下再試。' : '沒有存成功，等一下再試。');
      });
    };
    if (!loggedIn()) { box.innerHTML = '<p class="muted">要先登入學習站帳號，才能設定遊戲時間。</p>'; return; }
    var c = cachedStatus(); if (c) paint(c);
    api('gameTimeStatus', { token: token() }).then(function (r) {
      putStatus(r);
      if (valid(r)) paint(r); else box.innerHTML = '<p class="muted">遊戲時間功能還在準備中，現在三個遊戲都不限時間。</p>';
    }, function (e) {
      if (e && NOT_DEPLOYED[e.code] === 1) { store.del('kids_gt_status'); box.innerHTML = '<p class="muted">遊戲時間功能還在準備中（後端還沒上線），現在三個遊戲都不限時間。</p>'; }
      else if (!c) box.innerHTML = '<p class="muted">連不上網路，等一下再打開看看。</p>';
    });
  }

  W.KidsGameTime = { game: GAME, entryText: entry, cardText: card, peek: peek, dailyDone: dailyDone, parentHtml: parentHtml, bindParent: bindParent, toast: toast, _core: core, _ctl: function () { return ctl; } };
  if (GAME) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootGame); else bootGame(); }
})(typeof window !== 'undefined' ? window : globalThis);
