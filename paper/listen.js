/* paper/listen.js — 📝 複習區：聽力播放頁（12-16）。listen.html#p=<KidsPaper.encode>。
   流程：decode → KidsExam.loadFor（英文題庫 listen.html 自己載，同 exam.html）→ resolve → listenScript → 每題一列。
   播放一律走 gept/gept-tts.js 的 speak（男女聲、iPad 吞 onend 的逾時保底都在那裡）；iPad 第一句要在點擊裡：按鈕的 click 一路同步呼叫到 GeptTTS.speak，中間不 await。
   每題念兩次（中間停 2 秒）；全部播放＝念「Number n.」→ 停 1 秒 → 兩次 → 題間停 gap×題數 秒（同參考頁）。
   暫停＝GeptTTS.stop() 切掉正在念的那句，繼續＝那句整句重念（比 speechSynthesis.pause 可靠，同參考頁）。
   念稿要家長密碼才打開（孩子拿到連結也看不到答案）；播放不用。
   KidsListen._ui：給測試看狀態（sec＝一秒幾毫秒，測試調小）。 */
(function (W) {
  'use strict';
  var D = W.document, KP = W.KidsPaper, EX = W.KidsExam, T = W.GeptTTS;
  var $ = function (id) { return D.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var RATES = [0.6, 0.8, 1], GAPS = [3, 5, 8], WHO = { M: '男', F: '女' };
  var ui = { sec: 1000, rate: 0.8, gap: 5, show: false, run: 0, paused: false, pz: 0, busy: false, st: '', unlocked: false, items: [], paper: null };
  var app = $('ls-app');

  function fail(h, body, retry) {
    app.innerHTML = '<div class="msg" id="ls-err"><h2>' + h + '</h2><p>' + body + '</p>' + (retry ? '<button id="ls-retry">🔄 再試一次</button>' : '<a href="../review/index.html">← 回複習區</a>') + '</div>';
    if (retry) $('ls-retry').onclick = function () { W.location.reload(); };
  }

  // ---------- 播放 ----------
  function sleep(s, id) {
    return new Promise(function (ok) {
      var left = s * ui.sec, t0 = Date.now();   // 暫停的時間不算
      (function tick() { var t = Date.now(); if (!ui.paused) left -= t - t0; t0 = t; if (id !== ui.run || left <= 0) return ok(); setTimeout(tick, Math.min(50, left)); })();
    });
  }
  function waitResume(id) { return new Promise(function (ok) { (function tick() { if (!ui.paused || id !== ui.run) return ok(); setTimeout(tick, 100); })(); }); }
  // 念一句；途中被暫停（pz 變了）就等繼續、整句重念。沒暫停時同步呼叫到 GeptTTS.speak（iPad 第一句）
  async function say(text, spk, id) {
    while (id === ui.run) {
      if (ui.paused) { await waitResume(id); continue; }
      var pz = ui.pz;
      await T.speak(text, spk);
      if (pz === ui.pz) return;
    }
  }
  async function readItem(it, id) {
    for (var i = 0; i < it.parts.length && id === ui.run; i++) await say(it.parts[i].say, it.parts[i].who || 'N', id);
  }
  async function twice(it, id) {
    await readItem(it, id); if (id !== ui.run) return;
    await sleep(2, id); if (id !== ui.run) return;
    await readItem(it, id);
  }
  function mark(n) {
    [].forEach.call(D.querySelectorAll('.q'), function (e) { e.classList.toggle('now', +e.getAttribute('data-n') === n); });
    var el = D.querySelector('.q.now'); if (el && el.scrollIntoView) try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { }
  }
  function status(t) { ui.st = t; if (!ui.paused) $('ls-status').textContent = t; }
  function setBusy(b) {
    ui.busy = b; ui.paused = false;
    $('ls-pause').disabled = $('ls-stop').disabled = !b; $('ls-pause').textContent = '⏸ 暫停';
    $('ls-all').disabled = b;
    [].forEach.call(D.querySelectorAll('.one'), function (e) { e.disabled = b; });
    if (!b) { mark(0); status(''); }
  }
  function start(fn) {
    var id = ++ui.run; setBusy(true);
    var done = function () { if (id === ui.run) setBusy(false); };
    fn(id).then(done, done);
  }
  function playAll() {
    start(async function (id) {
      var items = ui.items;
      for (var i = 0; i < items.length && id === ui.run; i++) {
        var it = items[i]; mark(it.n); status('播放第 ' + it.label + ' 題');
        await say(it.count > 1 ? 'Numbers ' + it.n + ' to ' + (it.n + it.count - 1) + '.' : 'Number ' + it.n + '.', 'N', id); if (id !== ui.run) return;
        await sleep(1, id); if (id !== ui.run) return;
        await twice(it, id); if (id !== ui.run) return;
        if (i < items.length - 1) { status('第 ' + it.label + ' 題作答中…（停 ' + ui.gap * it.count + ' 秒）'); await sleep(ui.gap * it.count, id); }
      }
    });
  }
  function playOne(it) { start(async function (id) { mark(it.n); status('播放第 ' + it.label + ' 題'); await twice(it, id); }); }
  function stop() { ui.run++; T.stop(); setBusy(false); }
  function togglePause() {
    if (!ui.busy) return;
    ui.paused = !ui.paused;
    if (ui.paused) { ui.pz++; T.stop(); }
    $('ls-pause').textContent = ui.paused ? '▶ 繼續' : '⏸ 暫停';
    $('ls-status').textContent = ui.paused ? '已暫停（按「繼續」從這句重念）' : ui.st;
  }

  // ---------- 畫面 ----------
  function opts(box, list, key, fmt, after) {
    var el = $(box);
    el.innerHTML = list.map(function (v) { return '<button class="opt' + (v === ui[key] ? ' on' : '') + '" data-v="' + v + '" aria-pressed="' + (v === ui[key]) + '">' + fmt(v) + '</button>'; }).join('');
    [].forEach.call(el.querySelectorAll('button'), function (b) { b.onclick = function () { ui[key] = +b.getAttribute('data-v'); if (after) after(); opts(box, list, key, fmt, after); }; });
  }
  function txtHtml(it) {
    if (!ui.show) return '<span class="hid">（念稿已隱藏）</span>';
    return it.parts.map(function (p) { return (WHO[p.who] ? '<span class="who">' + WHO[p.who] + '：</span>' : '') + esc(p.say); }).join('<br>');
  }
  function renderList() {
    var L = $('ls-list'); L.innerHTML = '';
    ui.items.forEach(function (it) {
      var row = D.createElement('div'); row.className = 'q'; row.setAttribute('data-n', it.n);
      row.innerHTML = '<div class="num">' + esc(it.label) + '</div><div class="txt">' + txtHtml(it) + '</div><button class="one">▶ 這題</button>';
      var one = row.querySelector('.one'); one.disabled = ui.busy; one.onclick = function () { playOne(it); };
      L.appendChild(row);
    });
    var sh = $('ls-show'); sh.textContent = ui.show ? '🙈 隱藏念稿' : '👀 顯示念稿'; sh.classList.toggle('on', ui.show); sh.setAttribute('aria-pressed', ui.show);
  }
  // 念稿＝聽力答案原文：第一次打開要家長密碼（同 make.js gate：KSParentPin.verify；解鎖只在這一頁的記憶體）。播放不用密碼
  function gate() {
    var P = W.KSParentPin, g = $('ls-gate');
    g.hidden = false;
    if (!P || !P.isSet()) { g.innerHTML = '<p>🔒 念稿是家長看的（裡面就是聽力題的答案）。請先到家長區設定家長密碼。</p><a href="../index.html#parent">到家長區設定 ›</a>'; return; }
    g.innerHTML = '<p>🔒 念稿是家長看的，請輸入家長密碼。</p><div class="pin"><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" id="ls-pin" placeholder="家長密碼" aria-label="家長密碼"><button id="ls-pin-go">打開念稿</button></div><p id="ls-pin-msg" role="status" aria-live="polite"></p>';
    var v = $('ls-pin');
    $('ls-pin-go').onclick = function () {
      if (P.verify(v.value.trim())) { ui.unlocked = true; ui.show = true; g.hidden = true; g.innerHTML = ''; renderList(); return; }
      $('ls-pin-msg').textContent = P.lockLeft() ? '家長密碼錯太多次，15 分鐘後再試' : '密碼不對，再試一次'; v.value = '';
    };
    v.onkeydown = function (e) { if (e.key === 'Enter') $('ls-pin-go').click(); };
    try { v.focus(); } catch (e) { }
  }
  function render(R) {
    var p = ui.paper, n = ui.items.reduce(function (a, it) { return a + it.count; }, 0);
    D.title = p.title + ' 聽力播放 · 小朋友學習站';
    app.innerHTML = '<h1>' + esc(p.title) + ' 聽力播放</h1><p class="sub">聽力 ' + n + ' 題，每題念兩次。' + (R.miss ? '有 ' + R.miss + ' 題在題庫裡找不到（題庫更新過），沒有列出來。' : '') + '</p>'
      + '<div class="bar"><button class="big" id="ls-all">▶ 全部播放</button><button class="ctl" id="ls-pause" disabled>⏸ 暫停</button><button class="ctl" id="ls-stop" disabled>⏹ 停止</button>'
      + '<span class="grp"><b>語速</b><span id="ls-rates"></span></span><span class="grp"><b>題間停</b><span id="ls-gaps"></span></span>'
      + '<button class="show" id="ls-show"></button><div id="ls-status" role="status"></div></div><div class="msg gate" id="ls-gate" hidden></div>'
      + '<div id="ls-list"></div><footer>給家長：念稿預設隱藏，考完對答案時再打開。語音由瀏覽器內建 TTS 產生，各裝置聲音可能不同。</footer>';
    $('ls-all').onclick = playAll; $('ls-stop').onclick = stop; $('ls-pause').onclick = togglePause;
    $('ls-show').onclick = function () { if (!ui.unlocked) return gate(); ui.show = !ui.show; renderList(); };
    opts('ls-rates', RATES, 'rate', function (v) { return v.toFixed(1); }, function () { T.setRate(ui.rate); });
    opts('ls-gaps', GAPS, 'gap', function (v) { return v + ' 秒'; });
    T.setRate(ui.rate);
    renderList();
    if (!T.ok()) status('這個瀏覽器不支援語音播放，請改用 Safari、Chrome 或 Edge。');
  }

  // ---------- 開頁 ----------
  function init() {
    var p = KP && KP.decode(W.location.hash);
    if (!p) return fail('這個連結打不開', '考卷連結不完整或壞掉了。請回「複習區」重新按「聽力播放頁」，或重新複製連結。');
    if (!KP.mine(p)) { app.innerHTML = W.KidsGrades.blockHtml('../index.html#home'); return; }
    ui.paper = p;
    var ls = p.sections.filter(function (s) { return s.cat === 'listen'; });
    if (!ls.length) return fail('這份卷子沒有聽力題', p.subj === 'english' ? '「' + esc(p.title) + '」沒有勾聽力。要聽力就回「複習區」勾「聽力」再出一份。' : '「' + esc(p.title) + '」不用聽力，直接印考卷就好（只有英文卷有聽力）。');
    var keys = []; p.sections.forEach(function (s) { s.qs.forEach(function (q) { if (keys.indexOf(q[0]) < 0) keys.push(q[0]); }); });
    EX.loadFor(keys.map(KP.unitOf).filter(Boolean), '../').then(function () {
      var R = KP.resolve(W, p), want = 0, got = 0, bad = EX.loadBad() || !EX.enEngine(W);   // 整份 resolve：題號跟考卷、答案卷一樣
      R.sections.forEach(function (s) { if (s.cat === 'listen') { want += s.qs.length; got += s.items.length; } });
      if (!got) return bad ? fail('題庫載不到', '聽力題的題庫沒有載進來，可能是網路斷了。請確認網路後再試一次。', true) : fail('找不到聽力題', '這份卷子的聽力題在題庫裡都找不到（題庫可能更新過）。請回「複習區」重新出一份。');
      ui.items = KP.listenScript(R)[0].items;
      render({ miss: want - got });
    });
  }
  W.KidsListen = { _ui: ui };
  if (!KP || !EX || !T) return fail('網頁沒有載完整', '請確認網路後重新整理。', true);
  W.addEventListener('hashchange', function () { stop0(); init(); });
  function stop0() { ui.run++; T.stop(); }
  init();
})(window);
