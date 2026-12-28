/* kids-auth.js — 小朋友學習站 會員登入（全站共用）
   規則（Yoda）：免登入就可以瀏覽整個網站，但是要登入才可以開始練習和玩遊戲。
   - 只存 localStorage 的 kids_jwt（票）、kids_member（會員資料 JSON，附 exp）與 kids_quota（今天練習次數是否用完的快取）；絕不存密碼，不碰 yoda_* 任何 key。
   - 後端網址只在下面 KIDS_GAS_URL 一處設定。還是佔位字時＝後端沒上線：一律放行、不顯示登入元件（誤推上線也不會把小朋友擋住）。
   - 前端只看票的到期時間（exp），不驗簽；真正的權限判斷在後端。
   - 票失效（2026-10-09）：任何帶 token 的呼叫回 revoked／expired／bad_credentials／not_found／no_member（會員被刪時後端 verifyJwt_ 回 revoked）
     → 自動登出＋清掉該帳號的學習幣佇列＋跳「登入已失效，請重新登入」。頁面載入時背景 memberProfile 驗票（每 10 分鐘最多一次）。
   - 登出一律清掉這台的同步碼設定（ke_sync；學習紀錄留在本機），兄弟姊妹換帳號登入時才不會合併到別人的帳號。 */
(function () {
  'use strict';
  var KIDS_GAS_URL = 'https://script.google.com/macros/s/AKfycbz9XcZk7kcihMTXTgbfRSP0FGdPHv8DcBRyG0xbLmNSGdIkaGWcNaZMtJmwPtrDCwIv/exec'; // ← 唯一設定處：kids GAS 網頁應用程式網址
  var KIDS_PAY_URL = 'https://kids-member.vercel.app'; // ← 唯一設定處：kids 綠界建單（Vercel）網域，結尾不加 /
  var PLACEHOLDER = 'REPLACE_WITH_KIDS_GAS_URL';
  var K_JWT = 'kids_jwt', K_MEMBER = 'kids_member', K_QUOTA = 'kids_quota', K_VCHK = 'kids_vchk';
  var DAY = 86400, RENEW_BEFORE = 30 * DAY;

  // 這支檔案所在的資料夾＝網站根目錄（子頁用 ../kids-auth.js 載入也算得對）
  var BASE = (function () {
    try { var s = document.currentScript && document.currentScript.src; if (s) return new URL('.', s).href; } catch (e) { }
    return new URL('.', location.href).href;
  })();

  // 測試專用：只有在本機（localhost／127.0.0.1）開網頁時，才接受測試程式注入的 window.__KIDS_TEST_GAS_URL；正式站一律忽略
  function gasUrl() {
    var h = location.hostname;
    if (h === 'localhost' || h === '127.0.0.1') {
      var t = window.__KIDS_TEST_GAS_URL;
      if (typeof t === 'string' && /^http:\/\/(127\.0\.0\.1|localhost):\d+\//.test(t)) return t;
    }
    return KIDS_GAS_URL === PLACEHOLDER ? '' : KIDS_GAS_URL;
  }
  function configured() { return !!gasUrl(); }

  // ---------- 儲存（每次讀寫都包 try/catch：私密模式或被封鎖時當作沒登入） ----------
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  function readMember() { try { var m = JSON.parse(get(K_MEMBER) || 'null'); return m && typeof m === 'object' ? m : null; } catch (e) { return null; } }
  function token() { return get(K_JWT) || ''; }
  function jwtExp(t) { // 票若是標準 JWT，從 payload 讀 exp（只讀不驗簽）
    try { var p = t.split('.')[1]; p = p.replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; var o = JSON.parse(atob(p)); return typeof o.exp === 'number' ? o.exp : 0; } catch (e) { return 0; }
  }
  function exp() { var m = readMember(), e = m && +m.exp; return e > 0 ? e : jwtExp(token()); }
  var nowSec = function () { return Math.floor(Date.now() / 1000); };
  function isLoggedIn() { var t = token(); if (!t) return false; var e = exp(); return !e || e > nowSec(); }
  function member() { if (!isLoggedIn()) return null; var m = readMember(); if (!m) return null; var o = {}; Object.keys(m).forEach(function (k) { if (k !== 'exp') o[k] = m[k]; }); return o; }
  // ---------- 帳號鎖定年級（12-27；規則在 grades.js lock()）：grade_lock、grade_now、grades_open 跟著會員資料存 ----------
  var GRADE_F = ['grade_lock', 'grade_now', 'grades_open'], NOW = ['G5', 'G6', 'J1', 'J2', 'J3'];
  // 年級變高（8/1 升級）→ 記 grade_up，下次進站提示一次（四年級以下、「其他」註冊的不提示）；年級改了 → 畫面重畫
  function gradeMark(old, m) { if (old && old.grade_lock === true && m.grade_lock === true && NOW.indexOf(m.grade) >= 0 && (old.grade_up || NOW.indexOf(m.grade_now) > NOW.indexOf(old.grade_now))) m.grade_up = 1; }
  function gradeEv(old, m) { var f = function (x) { return JSON.stringify(GRADE_F.map(function (k) { return x && x[k]; })); }; if (f(old) !== f(m)) try { window.dispatchEvent(new Event('kids-grade-changed')); } catch (e) { } }
  // 換帳號：上一個帳號選的年級（ke_settings.gview／gtrack）不留給下一個人
  function gradeClear() { try { var s = JSON.parse(get('ke_settings') || 'null'); if (s && (s.gview || s.gtrack)) { delete s.gview; delete s.gtrack; set('ke_settings', JSON.stringify(s)); } } catch (e) { } }
  function saveSession(res) {
    if (!res || !res.token) return false;
    var m = Object.assign({}, res.member || {}), old = readMember(), same = !!token() && tokenSub(token()) === tokenSub(res.token); m.exp = +res.exp || jwtExp(res.token) || 0;
    if (same) gradeMark(old, m); else if (m.grade_lock === true) gradeClear();
    var ok = set(K_JWT, String(res.token)) && set(K_MEMBER, JSON.stringify(m));
    refreshWidget(); gradeEv(old, m);
    return ok;
  }
  function logout() {
    var old = readMember(); if (old && old.grade_lock === true) gradeClear();
    del(K_JWT); del(K_MEMBER); del(K_QUOTA); del(K_VCHK);
    // 帳號自動同步：登出就清掉這台的同步碼（學習紀錄 ke_log 等留在本機）；sync.js 在記憶體裡的狀態也一起清
    del('ke_sync');
    [window, topWin()].forEach(function (w) { try { if (w && w.KESync && typeof w.KESync.unpair === 'function') w.KESync.unpair(); } catch (e) { } });
    refreshWidget(); gradeEv(old, null);
  }
  function topWin() { try { if (window.top !== window && window.top.location.origin === location.origin) return window.top; } catch (e) { } return null; }
  function tokenSub(t) { try { var p = String(t || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return String(JSON.parse(atob(p)).sub || ''); } catch (e) { return ''; } }

  // ---------- 呼叫後端（介面合約：POST text/plain JSON → JSON） ----------
  function err(code, body) { var e = new Error(code); e.code = code; e.body = body; return e; }
  // 帶 token 的呼叫回這些錯誤＝這張票不能再用（會員被刪時後端回 revoked）→ 自動登出
  // changePassword 的 bad_credentials 是「舊密碼打錯」，不算
  var DEAD = { revoked: 1, expired: 1, bad_credentials: 1, not_found: 1, no_member: 1 };
  function api(action, data) {
    var url = gasUrl();
    if (!url) return Promise.reject(err('not_configured'));
    var body = Object.assign({}, data || {}); body.action = action;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), cache: 'no-store' })
      .then(function (r) { return r.json(); }, function () { throw err('network'); })
      .then(function (j) {
        if (!j || j.ok !== true) {
          var code = (j && j.error) || 'server_error';
          if (body.token && DEAD[code] === 1 && !(action === 'changePassword' && code === 'bad_credentials')) sessionDead(code, body.token);
          throw err(code, j);
        }
        return j;
      }, function (e) { throw e && e.code ? e : err('server_error'); });
  }
  // 票失效：登出、清掉這個帳號還沒送出的學習幣事件、跳提示（只處理「現在這張票」；已換帳號就不管）
  function sessionDead(code, tok) {
    try {
      if (!tok || tok !== token()) return;
      var mid = tokenSub(tok);
      logout();
      try {
        var q = JSON.parse(get('kids_coin_queue') || '[]');
        if (Array.isArray(q) && mid) set('kids_coin_queue', JSON.stringify(q.filter(function (e) { return !(e && String(e.mid) === mid); })));
      } catch (e) { }
      showExpired();
    } catch (e) { }
  }
  var MSG = {
    bad_request: '資料好像有地方沒填好，請再檢查一次。',
    consent_required: '請先勾選「爸爸或媽媽已經同意我註冊小朋友學習站」。',
    email_exists: '這個信箱已經註冊過了，請直接登入；忘記密碼可以按「忘記密碼」。',
    weak_password: '密碼要 6 個字以上，而且要有英文字母和數字喔！',
    common_password: '這個密碼太常見了，別人很容易猜到，換一個只有你知道的吧！',
    bad_credentials: '信箱或密碼不對，請再試一次。',
    expired: '登入已經過期了，請重新登入。',
    revoked: '這次登入已經失效（可能在別台改過密碼），請重新登入。',
    rate_limited: '試太多次了，請休息幾分鐘再試。',
    server_error: '學習站的系統忙線中，請稍後再試。',
    network: '連不上網路，請確認 Wi-Fi 之後再試一次。',
    not_configured: '會員系統還在準備中，現在不用登入也可以玩喔！'
  };
  function errorText(code) { return MSG[code] || '發生了一點小問題，請稍後再試。'; }
  // 密碼規則（與後端 Code.gs 的 validPassword／isCommonPassword 完全相同；後端兩者都回 weak_password）
  var COMMON_PW = ['password', 'password1', '123456', '1234567', '12345678', '123456789', '1234567890', '111111', '000000',
    'abc123', 'abc12345', 'a123456', 'qwerty', 'qwerty123', 'iloveyou', 'admin', 'admin123', 'letmein', 'welcome', 'welcome1',
    'monkey', 'dragon', 'football', 'kids123', 'kids1234', 'test123', 'test1234'];
  function isCommonPassword(pw) {
    var p = String(pw).toLowerCase();
    if (COMMON_PW.indexOf(p) >= 0) return true;
    if (/^(.)\1{5,}$/.test(p)) return true;
    if (/^(?:0123456789|123456789|12345678|1234567|123456|abcdef|abcdefg)/.test(p)) return true;
    return false;
  }
  // 回傳 ''＝可以用；否則回 errorText 的代碼（weak_password／common_password）
  function checkPassword(pw) {
    pw = String(pw == null ? '' : pw);
    if (!(pw.length >= 6 && /[A-Za-z]/.test(pw) && /[0-9]/.test(pw))) return 'weak_password';
    if (isCommonPassword(pw)) return 'common_password';
    return '';
  }
  // 年級代碼（介面合約）：K＝幼兒園、G1–G6＝一～六年級、J1–J3＝國一～國三、other＝其他
  var GRADES = [['K', '幼兒園'], ['G1', '一年級'], ['G2', '二年級'], ['G3', '三年級'], ['G4', '四年級'], ['G5', '五年級'], ['G6', '六年級'], ['J1', '國一'], ['J2', '國二'], ['J3', '國三'], ['other', '其他']];
  function gradeText(code) { for (var i = 0; i < GRADES.length; i++) if (GRADES[i][0] === code) return GRADES[i][1]; return code ? String(code) : ''; }

  // ---------- 網址 ----------
  function topHref() { try { if (window.top !== window && window.top.location.origin === location.origin) return window.top.location.href; } catch (e) { } return location.href; }
  function loginUrl(next) { return BASE + 'login.html?next=' + encodeURIComponent(next || topHref()); }
  function safeNext(raw) { // 只回到學習站自己的頁面，避免被當成跳轉到別站的跳板
    try {
      var u = new URL(raw, location.href), b = new URL(BASE);
      if (u.origin === b.origin && u.pathname.indexOf(b.pathname) === 0 && !/\/login\.html$/.test(u.pathname)) return u.href;
    } catch (e) { }
    return BASE + 'index.html';
  }
  function goTop(url) { try { if (window.top !== window && window.top.location.origin === location.origin) { window.top.location.href = url; return; } } catch (e) { } location.href = url; }

  // ---------- 樣式（自帶，iframe 子頁的 CSS 各不相同） ----------
  var cssDone = false;
  function css() {
    if (cssDone) return; cssDone = true;
    var s = document.createElement('style');
    s.textContent = '.ka-modal{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(38,52,69,.45);font:20px/1.55 var(--font,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif);color:var(--ink,#263445)}'
      + '.ka-card{width:min(440px,100%);background:var(--card,#fff);border-radius:24px;border:3px solid var(--line,#f0e2c8);box-shadow:0 10px 30px rgba(38,52,69,.25);padding:24px 20px 20px;text-align:center}'
      + '.ka-i{font-size:3.2rem;line-height:1.2}.ka-t{font-size:1.25rem;font-weight:800;margin:8px 0 6px}.ka-s{font-size:.95rem;color:var(--muted,#6b7785);margin:0 0 16px}'
      + '.ka-row{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}'
      + '.ka-b{flex:1 1 150px;display:inline-flex;align-items:center;justify-content:center;min-height:60px;padding:10px 18px;border-radius:18px;border:2px solid var(--line,#f0e2c8);background:var(--card,#fff);color:var(--ink,#263445);font:inherit;font-size:1.1rem;font-weight:700;cursor:pointer;text-decoration:none;box-shadow:0 3px 0 var(--line,#f0e2c8);touch-action:manipulation}'
      + '.ka-b:active{transform:translateY(2px);box-shadow:none}.ka-b.ka-p{background:var(--pri,#ff8a3d);border-color:var(--pri,#ff8a3d);color:var(--pri-ink,#fff);box-shadow:0 3px 0 var(--pri-edge,#d96a22)}'
      + '.ka-chip{display:inline-flex;align-items:center;gap:4px;min-height:44px;max-width:14em;padding:6px 14px;border-radius:999px;border:2px solid var(--line,#f0e2c8);background:var(--card,#fff);color:var(--ink,#263445);font:600 1rem/1.2 var(--font,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif);text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 2px 0 var(--line,#f0e2c8);touch-action:manipulation}'
      + '.ka-chip.ka-in{background:var(--card-2,#fff8ec)}.ka-chip.ka-out{background:var(--pri,#ff8a3d);border-color:var(--pri,#ff8a3d);color:var(--pri-ink,#fff);box-shadow:0 2px 0 var(--pri-edge,#d96a22)}'
      + '.ka-float{position:fixed;top:calc(8px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));z-index:2147482000}'
      + '#subjects .ka-chip{order:1;flex:0 0 auto}#subjects .stabs{order:2}'
      + '@media (max-width:700px){#subjects .brand{width:auto;flex:1 1 auto}}';
    (document.head || document.documentElement).appendChild(s);
  }

  // ---------- 「要登入喔」提示框 ----------
  var VERB = { practice: '開始練習', learn: '標記「學會了」', unlearn: '取消「已學會」', quiz: '開始挑戰', game: '開始玩遊戲', math: '開始練習', download: '下載遊戲檔' };
  var modal = null, lastFocus = null;
  function closePrompt() { if (modal) { modal.remove(); modal = null; document.removeEventListener('keydown', onEsc, true); try { if (lastFocus) lastFocus.focus(); } catch (e) { } } }
  function onEsc(e) { if (e.key === 'Escape') closePrompt(); }
  function showPrompt(why) {
    css(); closePrompt();
    lastFocus = document.activeElement;
    var verb = VERB[why] || (typeof why === 'string' && why.length > 1 && !/^[a-z]+$/.test(why) ? why : '開始練習');
    modal = document.createElement('div');
    modal.className = 'ka-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'ka-t');
    modal.innerHTML = '<div class="ka-card"><div class="ka-i">🙋</div><div class="ka-t" id="ka-t"></div><p class="ka-s">看介紹、讀講義、查單字都不用登入。按「開始」之前，先登入一次就好！第一次來可以按「去登入」再選「註冊」。</p><div class="ka-row"><a class="ka-b ka-p" data-ka="go">🔑 去登入</a><button type="button" class="ka-b" data-ka="later">先逛逛</button></div></div>';
    modal.querySelector('.ka-t').textContent = '要先登入，才可以' + verb + '喔！';
    var go = modal.querySelector('[data-ka="go"]'); go.href = loginUrl();
    go.addEventListener('click', function (e) { e.preventDefault(); goTop(loginUrl()); });
    modal.querySelector('[data-ka="later"]').addEventListener('click', closePrompt);
    modal.addEventListener('click', function (e) { if (e.target === modal) closePrompt(); });
    document.addEventListener('keydown', onEsc, true);
    document.body.appendChild(modal);
    try { go.focus(); } catch (e) { }
  }
  var warned = false;
  function requireLogin(why) {
    if (!configured()) { if (!warned) { warned = true; try { console.warn('[kids-auth] KIDS_GAS_URL 還是佔位字（會員後端未上線）：練習與遊戲一律放行。'); } catch (e) { } } return true; }
    if (isLoggedIn()) return true;
    showPrompt(why);
    return false;
  }
  // 子頁用：點到 selector 裡的東西（或按 keys 裡的鍵）時先檢查登入；沒登入就攔下這次點擊，跳提示
  function guard(selector, why, opt) {
    opt = opt || {};
    window.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest || t.closest('.ka-modal') || !t.closest(selector)) return;
      if (requireLogin(why)) return;
      e.preventDefault(); e.stopImmediatePropagation();
    }, true);
    if (opt.keys && opt.keys.length) window.addEventListener('keydown', function (e) {
      if (opt.keys.indexOf(e.key) < 0 || e.altKey || e.ctrlKey || e.metaKey || modal) return;
      var t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (requireLogin(why)) return;
      e.preventDefault(); e.stopImmediatePropagation();
    }, true);
  }

  // 「登入已失效」提示框：iframe 子頁交給同源頂層畫（只畫一個）
  var expiredShown = false;
  function showExpired() {
    var tw = topWin();
    if (tw && tw.KidsAuth && tw.KidsAuth._showExpired && tw.KidsAuth !== window.KidsAuth) { try { tw.KidsAuth._showExpired(); return; } catch (e) { } }
    if (expiredShown || !document.body) return;
    expiredShown = true;
    css(); closePrompt();
    lastFocus = document.activeElement;
    modal = document.createElement('div');
    modal.className = 'ka-modal ka-expired'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'ka-t');
    modal.innerHTML = '<div class="ka-card"><div class="ka-i">🔑</div><div class="ka-t" id="ka-t">登入已失效，請重新登入</div><p class="ka-s">這台裝置已經自動登出了。學習紀錄還留在這台，重新登入就會繼續同步。</p><div class="ka-row"><a class="ka-b ka-p" data-ka="go">🔑 去登入</a><button type="button" class="ka-b" data-ka="later">好</button></div></div>';
    var go = modal.querySelector('[data-ka="go"]'); go.href = loginUrl();
    go.addEventListener('click', function (e) { e.preventDefault(); goTop(loginUrl()); });
    modal.querySelector('[data-ka="later"]').addEventListener('click', closePrompt);
    modal.addEventListener('click', function (e) { if (e.target === modal) closePrompt(); });
    document.addEventListener('keydown', onEsc, true);
    document.body.appendChild(modal);
    try { go.focus(); } catch (e) { }
  }

  // ---------- 頁角小元件：已登入「👋 暱稱」→ account.html；未登入「登入」 ----------
  var chip = null;
  function inFrame() { try { return window.top !== window; } catch (e) { return true; } }
  function refreshWidget() {
    if (!document.body || !configured() || inFrame()) return;
    if (document.body.getAttribute('data-kids-widget') === 'off') return;
    css();
    if (!chip) { chip = document.createElement('a'); chip.className = 'ka-chip'; }
    if (!chip.parentNode || chip.classList.contains('ka-float')) { // 浮著的膠囊：頁面後來才畫出 slot（心智圖）時，再呼叫一次就搬進去
      var slot = document.querySelector('[data-kids-auth-slot]'), bar = document.querySelector('#subjects .subj-in');
      if (slot) { chip.classList.remove('ka-float'); slot.appendChild(chip); }
      else if (bar) { chip.classList.remove('ka-float'); bar.appendChild(chip); }
      else if (!chip.parentNode) { chip.classList.add('ka-float'); document.body.appendChild(chip); }
    }
    var m = member();
    if (m) {
      chip.className = chip.className.replace(/\bka-(in|out)\b/g, '').trim() + ' ka-in';
      chip.textContent = '👋 ' + (m.child_nickname || '小朋友');
      chip.href = BASE + 'account.html';
      chip.setAttribute('aria-label', '我的帳號');
    } else {
      chip.className = chip.className.replace(/\bka-(in|out)\b/g, '').trim() + ' ka-out';
      var en = /\/ailab\//.test(location.pathname) && get('kids_bot_lang') === 'en'; // 只有 AI 實驗室有英文模式
      chip.textContent = en ? '🔑 Log in' : '🔑 登入'; chip.href = loginUrl(); chip.setAttribute('aria-label', en ? 'Log in' : '登入');
    }
    try { window.dispatchEvent(new Event('resize')); } catch (e) { } // 科目列高度可能變了
  }
  // 連結是當下網址：點下去時才算 next（hash 換頁後也正確）
  document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('.ka-chip.ka-out'); if (a) a.href = loginUrl(); }, true);
  window.addEventListener('hashchange', function () { if (chip && chip.classList.contains('ka-out')) chip.href = loginUrl(); });
  document.addEventListener('ailab-lang', function () { if (chip) refreshWidget(); }); // AI 實驗室中英切換
  window.addEventListener('storage', function (e) { if (e.key === K_JWT || e.key === K_MEMBER || e.key === null) refreshWidget(); });

  // ---------- 自動續期：剩不到 30 天，背景換一張新票；票被撤銷或過期就登出 ----------
  var renewing = null;
  function autoRenew() {
    if (!configured() || inFrame()) return Promise.resolve('skip');
    var t = token(); if (!t) return Promise.resolve('none');
    var e = exp(), n = nowSec();
    if (e && e <= n) { sessionDead('expired', t); return Promise.resolve('expired'); }
    if (e && e - n > RENEW_BEFORE) return Promise.resolve('fresh');
    if (renewing) return renewing;
    renewing = api('memberRefresh', { token: t }).then(function (r) { saveSession(r); return 'renewed'; }, function (x) {
      if (x && DEAD[x.code] === 1) { logout(); return 'logged_out'; } // api() 已經登出並提示過；這裡保險再登出一次
      return 'kept'; // 斷網或伺服器忙：票還沒過期就先照用
    }).then(function (s) { renewing = null; return s; });
    return renewing;
  }

  // ---------- 練習額度（後端 startActivity；介面見 kids-member/docs/ECPAY_CONTRACT.md §3、§4） ----------
  // 用法：requireLogin 通過後 if (!KidsAuth.startActivity(kind, 重來一次的函式)) return;
  // - 平常：立刻放行（回 true），背景通知後端；回應記在 kids_quota（帳號＋台北日期），不拖慢開始練習。
  // - 本機已知「今天的次數用完了」：這次先問後端（最多等 3 秒）→ allowed 才呼叫 retry() 重新開始；不行就跳提示框。
  // - 後端說不行之外的任何狀況（斷線、逾時、後端還沒有這個 action、伺服器忙）一律放行，絕不擋小孩。
  var GATE_MS = 3000, gatePass = false, gateBusy = false;
  function tpeDay() { var d = new Date(Date.now() + 8 * 3600 * 1000); return d.toISOString().slice(0, 10); }
  function quotaMid() { var t = token(), s = ''; try { var p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; s = String(JSON.parse(atob(p)).sub || ''); } catch (e) { } if (s) return s; var m = readMember(); return m ? String(m.pub_id || m.email || '') : ''; }
  function quotaRead() {
    var c = null; try { c = JSON.parse(get(K_QUOTA) || 'null'); } catch (e) { }
    return c && c.mid === quotaMid() && c.date === tpeDay() ? c : { mid: quotaMid(), date: tpeDay() };
  }
  function quotaWrite(c) { if (c.out || c.free) set(K_QUOTA, JSON.stringify(c)); else del(K_QUOTA); }
  // checked＝這次是「已知用完、先問後端」的回應
  function quotaRemember(r, checked) {
    if (!r || typeof r !== 'object') return;
    var c = quotaRead();
    if (r.paid === true || (checked && r.allowed === true)) { c.out = false; c.free = true; } // 付費、或後端今天其實沒在擋 → 今天不再預先攔
    else if (r.allowed === false) c.out = true;
    else c.out = !c.free && typeof r.limit === 'number' && r.limit > 0 && typeof r.remaining === 'number' && r.remaining <= 0;
    quotaWrite(c);
  }
  function timed(p, ms) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () { rej(err('timeout')); }, ms);
      p.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); });
    });
  }
  function showLimit(open) {
    css(); closePrompt();
    lastFocus = document.activeElement;
    modal = document.createElement('div');
    modal.className = 'ka-modal ka-limit'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'ka-t');
    modal.innerHTML = '<div class="ka-card"><div class="ka-i">🌙</div><div class="ka-t" id="ka-t">今天的免費練習用完了，明天再來！</div>'
      + (open ? '<p class="ka-s">請爸爸媽媽到帳號頁看看會員方案</p>' : '')
      + '<div class="ka-row">' + (open ? '<a class="ka-b" data-ka="acct">👨‍👩‍👧 帳號頁</a>' : '') + '<button type="button" class="ka-b ka-p" data-ka="later">好</button></div></div>';
    var acct = modal.querySelector('[data-ka="acct"]');
    if (acct) { acct.href = BASE + 'account.html'; acct.addEventListener('click', function (e) { e.preventDefault(); goTop(BASE + 'account.html'); }); }
    var ok = modal.querySelector('[data-ka="later"]');
    ok.addEventListener('click', closePrompt);
    modal.addEventListener('click', function (e) { if (e.target === modal) closePrompt(); });
    document.addEventListener('keydown', onEsc, true);
    document.body.appendChild(modal);
    try { ok.focus(); } catch (e) { }
  }
  // 擋下時要不要多一句「看看會員方案」：只有後端說 open=true 才說（startActivity 沒帶 open 就問 memberSubscription；問不到＝不說）
  function limitOpen(r) {
    if (r && typeof r.open === 'boolean') return Promise.resolve(r.open);
    return timed(api('memberSubscription', { token: token() }), GATE_MS).then(function (s) { return s.open === true; }, function () { return false; });
  }
  function startActivity(kind, retry) {
    if (!configured() || !isLoggedIn()) return true; // 登入與否交給 requireLogin
    if (gatePass) { gatePass = false; return true; }  // 剛問過後端、說可以 → 這一次直接開始
    var c = quotaRead(), body = { token: token(), kind: String(kind || '') };
    if (!c.out) { // 平常：先放行，背景回報
      api('startActivity', body).then(function (r) { quotaRemember(r, false); }, function () { });
      return true;
    }
    if (gateBusy) return false;
    gateBusy = true;
    var go = function () { gateBusy = false; if (typeof retry === 'function') { gatePass = true; try { retry(); } finally { gatePass = false; } } };
    timed(api('startActivity', body), GATE_MS).then(function (r) {
      quotaRemember(r, true);
      if (r.allowed !== false) return go();
      return limitOpen(r).then(function (open) { gateBusy = false; showLimit(open); });
    }, function () { go(); }); // 斷線、逾時、後端還沒這個 action：放行
    return false;
  }

  window.KidsAuth = {
    isLoggedIn: function () { return configured() ? isLoggedIn() : false; },
    member: member, logout: logout, requireLogin: requireLogin, guard: guard, startActivity: startActivity,
    configured: configured, token: token, exp: exp, api: api, saveSession: saveSession, errorText: errorText, checkPassword: checkPassword, grades: GRADES, gradeText: gradeText,
    loginUrl: loginUrl, safeNext: safeNext, base: BASE, autoRenew: autoRenew, refreshWidget: refreshWidget, payUrl: KIDS_PAY_URL,
    verifySession: verifySession, _showExpired: showExpired
  };

  // ---------- 頁面載入時驗票：本機有票就背景問一次 memberProfile（每 10 分鐘最多一次），會員被刪會立刻被發現 ----------
  var VCHK_MS = 10 * 60 * 1000;
  function verifySession(force) {
    if (!configured() || inFrame()) return Promise.resolve('skip');
    var t = token(); if (!t || !isLoggedIn()) return Promise.resolve('none');
    var sub = tokenSub(t), now = Date.now(), last = null;
    try { last = JSON.parse(get(K_VCHK) || 'null'); } catch (e) { }
    if (!force && last && last.sub === sub && now >= (+last.at || 0) && now - (+last.at || 0) < VCHK_MS) return Promise.resolve('recent');
    set(K_VCHK, JSON.stringify({ sub: sub, at: now }));
    return api('memberProfile', { token: t }).then(function (r) {
      if (token() !== t) return 'changed';
      var old = readMember(), m = Object.assign({}, old, r.member || {});   // 順便更新本機會員資料（exp 不動）
      if (r.member) GRADE_F.forEach(function (k) { if (!(k in r.member)) delete m[k]; });   // 後端退回舊版（沒有這幾欄）＝不鎖
      gradeMark(old, m);
      set(K_MEMBER, JSON.stringify(m)); refreshWidget(); gradeEv(old, m);
      return 'ok';
    }, function (x) {
      if (x && DEAD[x.code] === 1) return 'logged_out';   // api() 已經登出並提示
      del(K_VCHK);   // 斷網或伺服器忙：下次載入再驗
      return 'kept';
    });
  }

  // ---------- 流量（後端 hit；介面見 kids-member/docs/CONSOLE.md §3） ----------
  // 每頁載入送一次 {page, path, host, ref, vid}：vid＝kids_vid 隨機 id（不含個資）、ref 只送網域。
  // 同一頁 30 秒內不重送；本機（localhost／127.0.0.1）、file://、iframe 子頁不送；送失敗安靜放棄，絕不影響小朋友使用。
  var K_VID = 'kids_vid', K_HIT = 'kids_hit', HIT_GAP = 30000;
  function visitorId() {
    var v = get(K_VID);
    if (!v || !/^[A-Za-z0-9_\-]{6,40}$/.test(v)) { v = 'v' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); set(K_VID, v); }
    return v;
  }
  function pageName() {
    try { var bp = new URL(BASE).pathname, p = location.pathname; var rel = p.indexOf(bp) === 0 ? p.slice(bp.length) : p; return rel || 'index.html'; }
    catch (e) { return location.pathname || ''; }
  }
  function sendHit() {
    var h = location.hostname;
    var local = h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '' || location.protocol === 'file:';
    if (local && window.__KIDS_TEST_HIT !== true) return;   // 測試程式在本機可用 window.__KIDS_TEST_HIT=true 打開
    if (!configured() || inFrame()) return;
    var page = pageName(), now = Date.now(), last = {};
    try { last = JSON.parse(get(K_HIT) || '{}') || {}; } catch (e) { last = {}; }
    if (last[page] && now - last[page] < HIT_GAP && now >= last[page]) return;
    var keep = {}; Object.keys(last).forEach(function (k) { if (now - last[k] < HIT_GAP) keep[k] = last[k]; });
    keep[page] = now; set(K_HIT, JSON.stringify(keep));
    var ref = ''; try { ref = document.referrer ? new URL(document.referrer).host : ''; } catch (e) { }
    var body = JSON.stringify({ action: 'hit', page: page, path: location.pathname, host: location.host, ref: ref, vid: visitorId() });
    try { fetch(gasUrl(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, cache: 'no-store', credentials: 'omit', keepalive: true }).catch(function () { }); } catch (e) { }
  }

  function boot() { refreshWidget(); autoRenew().then(function (s) { if (s === 'fresh' || s === 'kept') verifySession(); }); try { sendHit(); } catch (e) { } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
