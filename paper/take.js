/* paper/take.js — 📝 我要出考卷：孩子線上作答頁（take.html#p=<KidsPaper.encode>，12-16）。
   流程：decode 卷子 → KidsExam.loadFor 載題庫 → KidsPaper.resolve → 說明頁（大題、配分、哪些要用紙本寫）→「開始作答」：KidsAuth.requireLogin、startActivity（同段考複習 exam.js start）
     → 一次一個大題、大題內上一題／下一題 → 交卷（還有幾題沒寫先問）→ KidsPaper.score：得分／線上滿分（換成百分制）、各大題得分、逐題對錯＋正解＋說明。
   答錯（答對也送，已在錯題本的才往畢業走）→ KidsExam.mistake，格式同段考複習。不給學習幣、不算每日清單（不載 kids-coins.js／kids-daily.js，也不寫 kids_done）。
   只能印的大題（paper.onlineSkip）和只能印的題（q.off，例：tb-write）線上不出，開頭寫「這幾種題目請用紙本寫」。
   作答存 sessionStorage kids_paper_take（這個分頁、不同步）：{h 卷子編碼, who 作答的帳號, pid 這次作答, ans[大題][qi], s 第幾個線上大題, i 大題內第幾題, plays 聽力播了幾次, done}；重新整理接著寫、交過的顯示成績。
   同一次作答只記一次錯題：pid 記在 localStorage kids_exam_sent（段考複習那份清單，最多 50 份）。 */
(function (W) {
  'use strict';
  var EX = W.KidsExam, KP = W.KidsPaper, A = W.KidsAuth, TTS = W.GeptTTS, app = document.getElementById('tk-app');
  var SS = 'kids_paper_take', SENT = 'kids_exam_sent', MAX_PLAY = 3;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var MODE = (/&m=([pt])(&|$)/.exec(location.hash) || [])[1] || '', PRAC = MODE === 'p', TIMED = MODE === 't', LOG = 'kids_review_log', tick = 0;   // 複習區（review/）進來的：p＝一題一解說、t＝限時（每題 1 分鐘）；沒有＝家長分享的考卷連結，照舊
  var H = String(location.hash || '').replace(/^#?p=/, '').split('&')[0], PAPER = KP.decode(H), R = null, ON = [], OFF = [], S = null, RES = null;

  function box(html, err) { app.innerHTML = '<div class="card' + (err ? ' tk-err' : '') + '"' + (err ? ' role="alert"' : '') + '>' + html + '</div>'; }
  var HOME = MODE ? '<a class="btn" href="../review/index.html">← 回複習區</a>' : '<a class="btn" href="../index.html">← 回學習站</a>';

  // ---------- 載題庫 → 重組卷子 ----------
  function boot() {
    if (!PAPER) return box('<p>這份考卷的連結打不開（可能少複製了一段）。請回複習區再出一份。</p><div class="tk-row">' + HOME + '</div>', true);
    if (!KP.mine(PAPER)) { app.innerHTML = window.KidsGrades.blockHtml('../index.html#home'); return; }
    box('<p>📚 準備題目中…</p>');
    var keys = []; PAPER.sections.forEach(function (s) { s.qs.forEach(function (q) { if (keys.indexOf(q[0]) < 0) keys.push(q[0]); }); });
    EX.loadFor(keys.map(KP.unitOf).filter(Boolean), '../').then(function () {
      R = KP.resolve(W, PAPER);
      var all = 0; R.sections.forEach(function (s) { all += s.items.length; });
      if (EX.loadBad() || !all) return box('<p>題目載不出來，可能是網路斷了。等一下再試一次。</p><div class="tk-row"><button type="button" class="btn primary" id="tk-retry">再試一次</button>' + HOME + '</div>', true);
      ON = []; OFF = [];
      R.sections.forEach(function (sec, si) {
        var skip = (PAPER.onlineSkip || []).indexOf(sec.cat) >= 0, items = skip ? [] : sec.items.filter(function (q) { return !q.off; });
        if (items.length) ON.push({ si: si, sec: sec, items: items });
        if (items.length < sec.items.length) OFF.push({ sec: sec, n: sec.items.length - items.length, all: !items.length });
      });
      if (!ON.length) return box('<h1>' + esc(PAPER.title) + '</h1><p>這份考卷的題目都要用紙本寫，請家長印出來給你寫。</p><div class="tk-row">' + HOME + '</div>', true);
      S = restore();
      if (!S) return MODE ? begin() : intro();
      if (!login()) return;
      if (S.done) { result(); } else renderQ();
    });
  }
  // 接回這個分頁存的作答（同一份卷子才接；壞掉＝當作沒有）
  function restore() {
    var s = null; try { s = JSON.parse(sessionStorage.getItem(SS)); } catch (e) { }
    if (!s || typeof s !== 'object' || s.h !== H || (s.m || '') !== MODE || !Array.isArray(s.ans) || typeof s.pid !== 'string') return null;
    var me = who(); if (me && s.who !== me) { try { sessionStorage.removeItem(SS); } catch (e) { } return null; }   // 別的帳號的作答＝丟掉；沒登入＝先收著（登入後 begin 再比一次）
    var ans = PAPER.sections.map(function (_, si) { return Array.isArray(s.ans[si]) ? s.ans[si] : []; });
    var k = Math.max(0, Math.min(ON.length - 1, +s.s || 0));
    return { h: H, m: MODE, chk: s.chk && typeof s.chk === 'object' ? s.chk : {}, end: +s.end || 0, who: s.who, pid: s.pid, ans: ans, s: k, i: Math.max(0, Math.min(ON[k].items.length - 1, +s.i || 0)), plays: s.plays && typeof s.plays === 'object' ? s.plays : {}, done: !!s.done, old: Array.isArray(s.old) ? s.old : [] };
  }
  // 現在是哪個帳號（同 exam.js who：票的 sub）；後端沒上線＝'local'、沒登入＝''。好幾個孩子共用一台 iPad：換了帳號就不接別人的作答
  function who() {
    if (!A || !A.configured()) return 'local'; if (!A.isLoggedIn()) return '';
    try { return String(JSON.parse(atob(A.token().split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub || 'me'); } catch (e) { return 'me'; }
  }
  function drop() { S = null; RES = null; try { sessionStorage.removeItem(SS); } catch (e) { } }
  function keep() { try { sessionStorage.setItem(SS, JSON.stringify(S)); } catch (e) { } }
  function login() {
    try { if (A && A.requireLogin && !A.requireLogin('寫考卷')) { box('<p>要先登入，才能開始寫考卷。登入以後再按一次「開始作答」。</p><div class="tk-row"><button type="button" class="btn primary" id="tk-go">開始作答</button>' + HOME + '</div>', true); return false; } } catch (e) { }
    return true;
  }

  // ---------- 說明頁 ----------
  function count() { return ON.reduce(function (n, o) { return n + o.items.length; }, 0); }
  function skipNote() {
    if (!OFF.length) return '';
    return '<p class="tk-skip">✏️ 這幾種題目請用紙本寫：' + OFF.map(function (o) { return esc(o.sec.title) + (o.all ? '' : '裡的 ' + o.n + ' 題'); }).join('、') + '（線上不算分）。</p>';
  }
  function intro() {
    app.innerHTML = '<div class="card tk-head"><h1>📝 ' + esc(PAPER.title) + '</h1><p class="muted">線上要寫 ' + count() + ' 題，一次寫一個大題。寫完按「交卷」就會看到分數。</p>'
      + '<ol class="tk-list">' + ON.map(function (o) { return '<li>' + esc(o.sec.title) + '：' + o.items.length + ' 題，每題 ' + o.sec.pts + ' 分' + (o.sec.cat === 'listen' ? '（每題最多播 ' + MAX_PLAY + ' 次）' : '') + '</li>'; }).join('') + '</ol>'
      + skipNote() + (R.missing ? '<p class="tk-skip">有 ' + R.missing + ' 題題庫已經改過、找不到，這次不出。</p>' : '')
      + '<p class="muted">這份考卷不算進今天的每日清單，也不給學習幣；答錯的題會放進錯題本。</p>'
      + '<div class="tk-row"><button type="button" class="btn primary big" id="tk-go">開始作答</button></div></div>';
  }
  // 開始：先登入、再扣額度（同段考複習；擋下＝後端說可以時 KidsAuth 自己再呼叫 begin）
  function begin() {
    if (!login()) return;
    if (S && S.who !== who()) drop();   // 收著的作答是別的帳號的：從頭來
    if (S) return S.done ? result() : renderQ();   // 接著寫（重新整理時沒登入、登入後再按）；作答中額度的 retry 晚到也不重來

    try { if (A && A.startActivity && !A.startActivity(PAPER.subj, begin)) return; } catch (e) { }
    S = { h: H, m: MODE, chk: {}, end: TIMED ? Date.now() + count() * 60000 : 0, who: who(), pid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ans: PAPER.sections.map(function () { return []; }), s: 0, i: 0, plays: {}, done: false, old: MODE ? oldIds() : [] };
    keep(); renderQ(); W.scrollTo(0, 0);
  }

  // 這份裡哪些是以前錯過的（開始時記下來，這次才答錯的不算）
  function oldIds() { var L = KP.liveIds(W), o = []; ON.forEach(function (x) { x.items.forEach(function (q) { if (L[q.id]) o.push(q.id); }); }); return o; }

  // ---------- 作答 ----------
  var val = function (si, qi) { var v = (S.ans[si] || [])[qi]; return v == null ? null : v; };
  var blank = function (o, q) { return val(o.si, q.qi) == null; };
  function inputHtml(q, v) {
    if (q.type === 'mc') return '<div class="tk-opts">' + q.opts.map(function (o, i) { return '<button type="button" class="tk-opt' + (v === i ? ' on' : '') + '" data-o="' + i + '">' + o + '</button>'; }).join('') + '</div>';
    if (q.type === 'frac') { v = v || {}; return '<div class="tk-frac"><input inputmode="numeric" data-f="w" aria-label="整數" value="' + esc(v.w || '') + '"><span class="tk-fnd"><input inputmode="numeric" data-f="n" aria-label="分子" value="' + esc(v.n || '') + '"><i></i><input inputmode="numeric" data-f="d" aria-label="分母" value="' + esc(v.d || '') + '"></span>' + (q.suf ? '<span>' + q.suf + '</span>' : '') + '</div><p class="muted"><small>左邊是整數（沒有就空著），右邊上面分子、下面分母。</small></p>'; }
    if (q.type === 'ex') return W.EXUI.html(q.raw, 'v', v);
    var chips = q.raw && q.raw.type === 'reorder' && q.opts ? '<p class="muted">用下面這些字排成一句話，整句打出來：</p><div class="tk-chips">' + q.opts.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div>' : '';
    return chips + '<div class="tk-in"><input type="text" id="tk-v" autocomplete="off" autocapitalize="off" spellcheck="false"' + (q.type === 'num' ? ' inputmode="decimal"' : '') + ' value="' + esc(v || '') + '" aria-label="作答">' + (q.type === 'num' && q.raw.neg ? '<button type="button" class="btn tk-pm" data-pm="1" aria-label="正負號">±</button>' : '') + (q.type === 'num' && W.EXUI ? W.EXUI.slash(q.raw, 'tk-pm') : '') + (q.suf ? '<span>' + q.suf + '</span>' : '') + '</div>';
  }
  function playBtn(o, q) {
    if (!q.parts) return '';
    var left = MAX_PLAY - (S.plays[o.si + ':' + q.qi] || 0);
    return '<button type="button" class="btn tk-play" id="tk-play"' + (left > 0 ? '' : ' disabled') + '>🔊 ' + (left > 0 ? '播放（還可以播 ' + left + ' 次）' : '已經播 ' + MAX_PLAY + ' 次了') + '</button>';
  }
  // ---------- 一題一解說（m=p） ----------
  var ck = function (o, q) { return o.si + ':' + q.qi; };
  function feedback(o, q) {
    var v = val(o.si, q.qi), j = EX.judge(W, q, v);
    return '<div class="tk-fb ' + (j.ok ? 'tk-fok' : 'tk-fno') + '" id="tk-fb"><p><b>' + (j.ok ? '⭕ 答對了' : '❌ 再記一次') + '</b></p>' + (j.ok ? '' : (j.msg ? '<p>💡 ' + j.msg + '</p>' : '') + '<p>正確答案：<b>' + j.ans + '</b></p>') + (q.type === 'mc' && q.parts ? '<p class="muted">' + esc(q.say || '') + '</p>' : '') + (j.why ? '<p>' + j.why + '</p>' : '') + '</div>';
  }
  function check() {
    readIn(); var o = ON[S.s], q = o.items[S.i], v = val(o.si, q.qi);
    if (v == null) { $('#tk-msg').innerHTML = '<p class="tk-skip">先寫答案，再對答案。</p>'; return; }
    if (S.chk[ck(o, q)]) return;
    if (TTS) TTS.stop();
    var j = EX.judge(W, q, v); S.chk[ck(o, q)] = 1; keep(); EX.mistake(W, q, j.ok, j); renderQ();
    var f = $('#tk-fb'); if (f) f.scrollIntoView({ block: 'nearest' });
  }
  function clock() {
    clearInterval(tick); if (!TIMED || !S || S.done || !S.end) return;
    var f = function () { var l = Math.max(0, Math.ceil((S.end - Date.now()) / 1000)), c = $('#tk-clock'); if (c) c.textContent = '⏱️ ' + Math.floor(l / 60) + ':' + ('0' + l % 60).slice(-2); if (l <= 0) { clearInterval(tick); if (S && !S.done) { readIn(); submit(); } } };
    f(); if (!S.done) tick = setInterval(f, 1000);
  }
  function renderQ() {
    var o = ON[S.s], q = o.items[S.i], n = o.items.length, last = S.s === ON.length - 1 && S.i === n - 1, done = o.items.filter(function (x) { return !blank(o, x); }).length;
    var seen = PRAC && S.chk[ck(o, q)];
    app.innerHTML = '<div class="tk-secs" role="group" aria-label="大題">' + ON.map(function (x, k) { var d = x.items.filter(function (y) { return !blank(x, y); }).length; return '<button type="button" class="tk-sec" data-s="' + k + '"' + (k === S.s ? ' aria-current="true"' : '') + '>' + esc(x.sec.title) + ' ' + d + '/' + x.items.length + '</button>'; }).join('') + '</div>'
      + '<h2 class="tk-sh">' + esc(o.sec.title) + '</h2><p class="tk-sp">每題 ' + o.sec.pts + ' 分，共 ' + o.sec.max + ' 分</p>'
      + (S.s === 0 && S.i === 0 ? skipNote() : '')
      + '<div class="tk-bar"><span>第 <b>' + (S.i + 1) + '</b> / ' + n + ' 題</span><span class="muted">' + (MODE ? (S.old || []).indexOf(q.id) >= 0 ? '📕 以前錯過' : '' : '（考卷第 ' + q.no + ' 題）') + '</span>' + (TIMED ? '<b id="tk-clock"></b>' : '') + '</div>'
      + '<div class="tk-prog"><i style="width:' + Math.round(done / n * 100) + '%"></i></div>'
      + '<div class="card tk-q' + (q.ctx ? ' tk-psg' : '') + '">' + (q.ctx || '') + '<div>' + playBtn(o, q) + '<div class="ex-stem">' + q.stem + '</div>' + inputHtml(q, val(o.si, q.qi)) + (seen ? feedback(o, q) : '') + '</div></div>'
      + '<div class="tk-nav"><button type="button" class="btn" id="tk-prev"' + (S.s || S.i ? '' : ' disabled') + '>← 上一題</button>'
      + (PRAC && !seen ? '<button type="button" class="btn primary" id="tk-chk">對答案</button>' : '<button type="button" class="btn primary" id="tk-next"' + (last ? ' disabled' : '') + '>' + (S.i === n - 1 && !last ? '下一大題 →' : '下一題 →') + '</button>')
      + '<button type="button" class="btn' + (last ? ' primary' : '') + '" id="tk-sub">' + (PRAC ? '看成績' : '交卷') + '</button></div>'
      + '<div id="tk-msg" role="status"></div><div class="tk-nums" role="group" aria-label="題號"></div>';
    if (seen) [].forEach.call(document.querySelectorAll('.tk-q input,.tk-opt,.tk-pm'), function (x) { x.disabled = true; });
    nums(); clock();
  }
  function nums() {
    var o = ON[S.s], tab = $('.tk-sec[aria-current]'); $('#tk-msg').innerHTML = '';
    if (tab) tab.textContent = o.sec.title + ' ' + o.items.filter(function (q) { return !blank(o, q); }).length + '/' + o.items.length;
    $('.tk-nums').innerHTML = o.items.map(function (q, i) { var d = !blank(o, q); return '<button type="button" data-n="' + i + '" class="tk-no' + (d ? ' ok' : '') + '"' + (i === S.i ? ' aria-current="true"' : '') + ' aria-label="第 ' + (i + 1) + ' 題，' + (d ? '寫過了' : '還沒寫') + '">' + (i + 1) + (d ? '<small>✓</small>' : '') + '</button>'; }).join('');
  }
  function put(v) { var o = ON[S.s], q = o.items[S.i]; S.ans[o.si][q.qi] = v; }
  function readIn() {
    var q = ON[S.s].items[S.i]; if (PRAC && S.chk[ck(ON[S.s], q)]) return;
    if (q.type === 'frac') { var f = {}; [].forEach.call(document.querySelectorAll('[data-f]'), function (x) { f[x.getAttribute('data-f')] = x.value.trim(); }); put(f.w || f.n || f.d ? f : null); }
    else if (q.type === 'ex') { var a = W.EXUI.read(document, q.raw, 'v'); put(a.join('') ? a : null); }
    else if (q.type !== 'mc') { var x = $('#tk-v'); if (x) put(x.value.trim() || null); }
  }
  function go(s, i) {
    readIn(); if (TTS) TTS.stop();
    if (i < 0) { s--; i = s >= 0 ? ON[s].items.length - 1 : 0; }
    else if (s < ON.length && i >= ON[s].items.length) { s++; i = 0; }
    S.s = Math.max(0, Math.min(ON.length - 1, s)); S.i = Math.max(0, Math.min(ON[S.s].items.length - 1, i));
    keep(); renderQ(); W.scrollTo(0, 0);
  }
  function blanks() { var n = 0; ON.forEach(function (o) { o.items.forEach(function (q) { if (blank(o, q)) n++; }); }); return n; }
  function onQ(b) {
    var o = ON[S.s], q = o.items[S.i];
    if (b.hasAttribute('data-pm')) { var f = $('#tk-v'), s = f.value.trim(); f.value = /^[-−－]/.test(s) ? s.replace(/^[-−－]\s*/, '') : '−' + s; return onInput(); }   // 同 exam.js：iPad 數字鍵盤沒有負號
    if (b.id === 'tk-chk') return check();
    if (b.hasAttribute('data-o')) { put(+b.getAttribute('data-o')); [].forEach.call(document.querySelectorAll('.tk-opt'), function (x) { x.classList.toggle('on', x === b); }); keep(); return nums(); }
    if (b.hasAttribute('data-n')) return go(S.s, +b.getAttribute('data-n'));
    if (b.hasAttribute('data-s')) return go(+b.getAttribute('data-s'), 0);
    if (b.id === 'tk-play') {   // 每題最多播 3 次；iOS 要在點擊裡出聲
      var k = o.si + ':' + q.qi; if ((S.plays[k] || 0) >= MAX_PLAY || !TTS) return;
      S.plays[k] = (S.plays[k] || 0) + 1; keep(); TTS.stop(); TTS.play(q.parts, 1);
      var left = MAX_PLAY - S.plays[k]; b.textContent = '🔊 ' + (left > 0 ? '播放（還可以播 ' + left + ' 次）' : '已經播 ' + MAX_PLAY + ' 次了'); b.disabled = left <= 0; return;
    }
    if (b.id === 'tk-prev') return go(S.s, S.i - 1);
    if (b.id === 'tk-next') return go(S.s, S.i + 1);
    if (b.id === 'tk-sub' && PRAC) { if (!Object.keys(S.chk).length) { $('#tk-msg').innerHTML = '<p class="tk-skip">至少對一題答案，才有成績。</p>'; return; } return submit(); }
    if (b.id === 'tk-sub') { readIn(); keep(); var n = blanks(); if (!n) return submit(); $('#tk-msg').innerHTML = '<div class="card tk-ask"><p>還有 <b>' + n + '</b> 題沒寫，確定要交卷嗎？</p><div class="tk-row"><button type="button" class="btn primary" id="tk-stay">繼續寫</button><button type="button" class="btn" id="tk-sure">確定交卷</button></div></div>'; return $('#tk-msg').scrollIntoView({ block: 'nearest' }); }
    if (b.id === 'tk-stay') { $('#tk-msg').innerHTML = ''; return; }
    if (b.id === 'tk-sure') return submit();
  }
  function onInput() { readIn(); keep(); nums(); }

  // ---------- 交卷 ----------
  function sent(id) { var L = []; try { L = JSON.parse(localStorage.getItem(SENT) || '[]'); } catch (e) { } if (!Array.isArray(L)) L = []; if (L.indexOf(id) >= 0) return true; try { localStorage.setItem(SENT, JSON.stringify(L.concat(id).slice(-50))); } catch (e) { } return false; }
  function submit() {
    if (TTS) TTS.stop();
    S.done = true; keep();
    clearInterval(tick); RES = tally();
    var again = sent('pp-' + S.pid); if (!again && MODE) log();
    if (!again && !PRAC) RES.res.forEach(function (r) { if (!r.skip) EX.mistake(W, r.q, r.ok, r); });
    result(); W.scrollTo(0, 0);
  }
  // 一題一解說：只算對過答案的題；沒對的當作沒出
  function tally() {
    var r = KP.score(W, PAPER, S.ans); if (!PRAC) return r;
    r.got = r.max = 0; r.bySec = R.sections.map(function () { return { got: 0, max: 0, skip: true }; });
    var si = {}; R.sections.forEach(function (s, i) { si[s.cat] = i; });
    r.res.forEach(function (x) { var i = si[x.q.cat]; if (x.skip || !S.chk[i + ':' + x.q.qi]) { x.skip = true; return; } var b = r.bySec[i]; b.skip = false; b.got += x.got; b.max += x.pts; r.got += x.got; r.max += x.pts; });
    return r;
  }
  var pctOf = function () { return RES.max ? Math.round(RES.got / RES.max * 100) : 0; };
  // 複習區「最近的複習」：只在這台、最多 30 筆
  function log() { try { var L = JSON.parse(localStorage.getItem(LOG) || '[]'); if (!Array.isArray(L)) L = []; localStorage.setItem(LOG, JSON.stringify([{ t: Date.now(), who: S.who, subj: PAPER.subj, isl: PAPER.isl, title: PAPER.title, pct: pctOf() }].concat(L).slice(0, 30))); } catch (e) { } }
  // 各單元答對率，低的在前
  function unitHtml() {
    var N = KP.names(W), u = EX.summary(RES.res.filter(function (r) { return !r.skip; })).units;
    return '<div class="card" id="tk-units"><h2>各單元答對率</h2><table class="tk-t"><tbody>' + u.map(function (x) { var n = N[x.key] || { t: x.key, g: '' }; return '<tr><td>' + esc((n.g ? n.g + '　' : '') + n.t) + '</td><td>' + x.right + ' / ' + x.total + '</td><td><b>' + x.pct + '%</b></td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function mine(q, v) {
    if (v == null) return '沒作答';
    if (q.type === 'mc') return q.opts[v] == null ? '沒作答' : q.opts[v];
    if (q.type === 'frac') return esc(v.w || '') + (v.n || v.d ? '<span class="fr"><span class="fr-n">' + esc(v.n || '　') + '</span><span class="fr-d">' + esc(v.d || '　') + '</span></span>' : '');
    if (q.type === 'ex') return W.EXUI.text(q.raw, v);
    return esc(v);
  }
  function result() {
    if (!RES) RES = tally();
    var on = RES.res.filter(function (r) { return !r.skip; }), wrong = on.filter(function (r) { return !r.ok; }), nb = wrong.filter(function (r) { return r.v == null; }).length;
    var pct = pctOf();
    app.innerHTML = '<div class="card tk-score"><h1>' + (MODE ? '🔁 複習完了' : '📝 交卷了') + '</h1><p class="muted">' + esc(PAPER.title) + '</p><p class="tk-big"><b>' + pct + '</b> 分</p>' + (MODE ? '<p>答對 <b>' + (on.length - wrong.length) + '</b> / ' + on.length + ' 題</p>' : '<p>得分 <b>' + RES.got + '</b> / ' + RES.max + '（線上能批改的滿分 ' + RES.max + ' 分，換算成 100 分）</p>')
      + '<p class="tk-note">' + (MODE ? '' : '📋 這份考卷<b>沒有</b>算進今天的每日清單，也不給學習幣。') + (wrong.length ? '答錯 ' + (wrong.length - nb) + ' 題' + (nb ? '、沒寫 ' + nb + ' 題' : '') + '，已經放進錯題本。' : '全部答對，錯題本沒有新增。') + '</p>' + skipNote() + '</div>'
      + (MODE ? '<div class="tk-row"><a class="btn primary" id="tk-more" href="../review/index.html?again=1">再練一次（換新題）</a>' + HOME + '</div>' + unitHtml() : '<div class="card"><h2>各大題得分</h2><table class="tk-t"><thead><tr><th>大題</th><th>得分</th></tr></thead><tbody>' + R.sections.map(function (sec, si) { var b = RES.bySec[si] || {}; var part = !b.skip && ON.some(function (o) { return o.si === si && o.items.length < sec.items.length; }); return '<tr><td>' + esc(sec.title) + '</td><td>' + (b.skip ? '紙本' : b.got + ' / ' + b.max + (part ? '（另有紙本題）' : '')) + '</td></tr>'; }).join('') + '</tbody></table></div>')
      + ON.map(function (o) {
        return RES.res.some(function (r) { return !r.skip && r.q.cat === o.sec.cat; }) ? '<div class="card tk-rs"><h2>' + esc(o.sec.title) + '</h2>' + RES.res.filter(function (r) { return !r.skip && r.q.cat === o.sec.cat; }).map(function (r) {
          return '<div class="tk-r"><p>第 ' + r.q.no + ' 題　' + (r.ok ? '<span class="tk-ok">⭕ 答對</span>' : '<span class="tk-bad">❌ ' + (r.v == null ? '沒寫' : '答錯') + '</span>') + '　' + r.got + ' / ' + r.pts + ' 分</p><div class="ex-stem">' + r.q.stem + '</div>'
            + '<p>你的答案：<b>' + mine(r.q, r.v) + '</b></p>' + (r.msg && r.v != null ? '<p>💡 ' + r.msg + '</p>' : '') + '<p>正確答案：<b>' + r.ans + '</b></p>' + (r.why ? '<p class="muted">' + r.why + '</p>' : '') + '</div>';
        }).join('') + '</div>' : '';
      }).join('')
      + (MODE ? '' : '<div class="tk-row"><button type="button" class="btn primary" id="tk-again">再寫一次</button>' + HOME + '</div>');
  }

  app.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b) return;
    if (b.id === 'tk-retry') return location.reload();
    if (b.id === 'tk-go') return begin();
    if (b.id === 'tk-again') { drop(); return begin(); }
    if (S && !S.done) onQ(b);
  });
  app.addEventListener('input', function () { if (S && !S.done) onInput(); });
  app.addEventListener('keydown', function (e) { if (e.key === 'Enter' && S && !S.done && e.target.tagName === 'INPUT') { e.preventDefault(); if ($('#tk-chk')) return check(); var n = $('#tk-next'); if (n && !n.disabled) { n.click(); var x = document.querySelector('.tk-q input'); if (x) x.focus(); } } });
  W.addEventListener('hashchange', function () { location.reload(); });   // 同一個分頁換另一份卷子
  boot();
  W.KidsPaperTake = { SS: SS, get paper() { return PAPER; }, get resolved() { return R; }, get online() { return ON; }, get state() { return S; }, get result() { return RES; } };
})(window);
