/* social7/s7.js — 🌏 國一社會頁面（social7/unit.html；G7_SOCIAL_SPEC §1、§5、§6；S0）。規則 s7-core.js（window.S7）、畫面元件 s7-ui.js（window.S7UI）、目錄 catalog.js。
   網址：unit.html（冊列表：catalog READY 或 ?preview=1 才列）／?u=<單元>[&tab=learn|prac|test]（📖 學・✏️ 練・📝 考・📕 錯題）／?mock=g7a1（段考模擬）／?mistakes=1[&t=J1]（錯題重練）。
   📖 學：重點卡 4～6 張＋「這章怎麼考」示範題（不計分）。✏️ 練：3 組各 10 題，一題一題、答完馬上看解說。📝 考：單元測驗 15 題，交卷才看分數和解說；本冊這一段的段考模擬入口。
   段考模擬：可以取消勾選沒考的章、可以限時 45 分鐘；範圍全勾才出專屬題組、才記最高分（done.g7aM1）。
   每題：KidsCoins.answer(ok,'social')＋KidsDaily.rec('social', ok, null, 之前答對幾次, 'J1')＋KidsMistakes.record('social', 's7:'+id, ok, {ty,b,k})＋答對次數 q。
     練習一組／單元測驗／段考模擬 practice_round 'social:quiz'；錯題一輪 'social:mistakes'。不呼叫 KidsDaily.finish（§12 第 2 題：不進每日清單）。
   進度 kids_jh_so（格式見 s7-core.js 檔頭）：寫入一律先走 KidsJH.put('so', 節, id, 值)；平台（sync.js）還不收 'so' 時退回自己寫本機（同 key、同格式、取大），分區上線後第一次同步自動補傳。 */
(function () {
  'use strict';
  var S7 = window.S7, UI = window.S7UI, QK = window.QuizKit, CAT = window.S7_CATALOG, esc = QK.esc;
  var box = document.getElementById('s7'), Q_ = new URLSearchParams(location.search);
  var UID = Q_.get('u') || '', MID = Q_.get('mock') || '', MK = Q_.get('mistakes') === '1', TF = Q_.get('t') || '', PREVIEW = Q_.get('preview') === '1';
  var TAB = { learn: 'learn', prac: 'prac', practice: 'prac', test: 'test', exam: 'test' }[Q_.get('tab') || ''] || 'learn';
  if (Q_.get('tab') === 'mistakes') MK = true;
  var IN_FRAME = (function () { try { return window.top !== window; } catch (e) { return true; } })();
  var keep = PREVIEW ? '&preview=1' : '', home = 'unit.html' + (PREVIEW ? '?preview=1' : '');
  var U = null, R = null, cur = null, tick = null;
  if (IN_FRAME) document.documentElement.classList.add('in-frame');
  QK.css();
  var $ = function (id) { return document.getElementById(id); };

  // ---------- 進度 kids_jh_so ----------
  function load() { try { return S7.norm(JSON.parse(localStorage.getItem(S7.KEY))); } catch (e) { return S7.norm(null); } }
  function put(sec, id, v) {
    try { if (window.KidsJH && KidsJH.put && KidsJH.put('so', sec, id, v)) return; } catch (e) { /* 平台還不收：退回本機 */ }
    var add = { done: {}, q: {} }; add[sec][id] = v;
    try { localStorage.setItem(S7.KEY, JSON.stringify(S7.merge(load(), add))); } catch (e) { /* 私密模式／空間不足：記不住而已 */ }
    try { if (window.KESync && KESync.touch) KESync.touch(); } catch (e) { }
  }
  function synced() { try { var P = window.KESyncMerge && KESyncMerge.JH_PARTS; return !!(P && P.jso && P.jso.on); } catch (e) { return false; } }
  function localNote() { return S7.OPT.localNote && !synced() ? '<p class="s7-local" id="s7-local">📱 進度只在這台（國中分區同步上線後，會自動補傳到別台）</p>' : ''; }

  // ---------- 全站機制（沒載入就跳過，絕不讓這頁壞掉） ----------
  function TOP(k) { try { return window[k] || (IN_FRAME && window.top[k]) || null; } catch (e) { return null; } }
  function ver() { var V = TOP('KidsVersions'); try { return V ? V.chosen('social') : ''; } catch (e) { return ''; } }
  function gate(retry) {
    var A = window.KidsAuth; if (!A) return true;
    try { if (!A.requireLogin('social')) return false; if (A.startActivity && !A.startActivity('social', retry)) return false; } catch (e) { }
    return true;
  }
  function coinRound(item, c, n) { try { if (window.KidsCoins && n > 0) KidsCoins.report({ type: 'practice_round', item: item, correct: c, total: n }); } catch (e) { } }
  function record(q, ok) {
    var prev = S7.okN(load(), q.id), old = false, g = null;
    try { if (window.KidsCoins) KidsCoins.answer(!!ok, 'social'); } catch (e) { }
    try { var qm = S7.QID_RE.exec(String(q.id)), cu = qm && S7.unit(CAT, qm[1]); if (window.KidsDaily) old = KidsDaily.rec('social', !!ok, null, prev, 'J1', qm ? { id: 's7:' + qm[1], name: cu ? S7.name(cu, ver()).title : qm[1] } : null) === false; } catch (e) { }
    try { if (window.KidsMistakes) g = KidsMistakes.record('social', 's7:' + q.id, !!ok, S7.mkP(q.id)); } catch (e) { }
    if (ok) put('q', q.id, Math.min(2, prev + 1));
    return { old: old, g: g };
  }

  // ---------- 載資料 ----------
  var jsP = {};
  function loadJs(src) { return jsP[src] || (jsP[src] = new Promise(function (done) { var el = document.createElement('script'); el.src = src; el.onload = el.onerror = function () { done(); }; document.body.appendChild(el); })); }
  function loadUnit(id) { return S7.UNIT_RE.test(id) ? loadJs('data/' + id + '.js').then(function () { return S7.U[id] || null; }) : Promise.resolve(null); }

  // ---------- 小元件 ----------
  function top(title, back) { return '<header class="zr-top">' + (back || '') + '<h1>' + title + '</h1></header>'; }
  var backHome = function () { return IN_FRAME ? '' : '<a class="btn" href="../index.html#s/social">← 回社會</a>'; };
  var backList = function () { return '<a class="btn" href="' + home + '">← 國一社會</a>'; };
  function statusOf(id) {
    var d = load().done, v = function (k) { return d[id + k]; };
    if (S7.unitDone(d, id)) return { c: 'done', t: '✅ 完成' };
    if (['p1', 'p2', 'p3', 't'].some(function (k) { return v(k) != null; })) return { c: 'tried', t: '🟡 練習 ' + [1, 2, 3].map(function (g) { return v('p' + g) == null ? '－' : v('p' + g) + '%'; }).join('・') + '　測驗 ' + (v('t') == null ? '－' : v('t')) };
    return { c: '', t: '⚪ 還沒開始' };
  }
  function mockLinks(b, seg) {
    var d = load().done;
    return '<p class="row wrap s7-mocks">' + S7.mocks(CAT).filter(function (m) { return m.book === b && (!seg || m.n === seg); }).map(function (m) {
      return '<a class="btn" href="unit.html?mock=' + m.id + keep + '">📝 ' + b.name + '第 ' + m.n + ' 次段考模擬' + (d[m.key] != null ? '（最高 ' + d[m.key] + '）' : '') + '</a>';
    }).join('') + '</p>';
  }

  // ---------- 冊列表 ----------
  function listView() {
    document.title = '國一社會｜小朋友學習站';
    var v = ver(), h = top('🌏 國一社會', backHome()) + localNote();
    if (!CAT.READY && !PREVIEW) h += '<p class="zr-lock" id="s7-wip">國一社會內容製作中，做好就會出現在這裡。</p>';
    else CAT.books.forEach(function (b) {
      ['g', 'h', 'c'].forEach(function (s) {
        var us = S7.units(CAT).filter(function (x) { return x.book === b && x.s === s; }), nd = us.filter(function (x) { return statusOf(x.id).c === 'done'; }).length;
        h += '<details class="s7-sec" open data-sec="' + b.id + s + '"><summary><b>📗 ' + b.name + ' ' + CAT.SUBJ[s] + '</b><small>' + esc(b.parts[s]) + '・' + nd + ' / ' + us.length + ' 完成</small></summary><div class="zr-grid">' +
          us.map(function (x) { var st = statusOf(x.id), alt = S7.altNote(x, v); return '<a class="zr-card ' + st.c + '" href="unit.html?u=' + x.id + keep + '"><b>' + esc(S7.label(x, v)) + '</b>' + (alt ? '<small class="muted">' + esc(alt) + '</small>' : '') + '<span class="zr-st">' + st.t + '</span></a>'; }).join('') + '</div></details>';
      });
      h += mockLinks(b);
    });
    box.innerHTML = '<div class="zr-wrap">' + h + '</div>';
  }

  // ---------- 單元頁 ----------
  function unitOpen() {
    var cu = S7.unit(CAT, UID);
    if (!cu) { box.innerHTML = '<div class="zr-wrap">' + top('找不到這一章', backList()) + '</div>'; return; }
    loadUnit(UID).then(function (u) { U = u; unitView(cu); });
  }
  function unitView(cu) {
    var v = ver(), alt = S7.altNote(cu, v);
    document.title = S7.name(cu, v).title + '｜國一社會｜小朋友學習站';
    var head = top('〈' + esc(S7.label(cu, v)) + '〉', backList()) + '<p class="s7-sub">' + esc(cu.book.name + ' ' + CAT.SUBJ[cu.s] + '・' + cu.book.parts[cu.s] + (alt ? '・' + alt : '')) + '</p>' + localNote();
    if (!U) { box.innerHTML = '<div class="zr-wrap">' + head + '<p class="zr-lock" id="s7-wip">✍️ 這一章內容製作中，做好就會出現在這裡。</p></div>'; return; }
    var tabs = [['learn', '📖 學'], ['prac', '✏️ 練'], ['test', '📝 考']];
    box.innerHTML = '<div class="zr-wrap">' + head + '<div class="s7-tabs" role="tablist">' + tabs.map(function (x) { return '<button type="button" class="btn" role="tab" id="tab-' + x[0] + '" aria-selected="' + (x[0] === TAB) + '" data-s="tab" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') +
      '<a class="btn" href="unit.html?mistakes=1' + keep + '">📕 錯題</a></div><div id="s7-body"></div></div>';
    paintTab(cu);
  }
  function paintTab(cu) {
    R = null; cur = null; var el = $('s7-body'); if (!el) return;
    cu = cu || S7.unit(CAT, U.id);
    if (TAB === 'learn') { el.innerHTML = learnHTML(); mountDemo(); }
    else if (TAB === 'prac') el.innerHTML = pracHTML();
    else el.innerHTML = testHTML(cu);
  }
  function setTab(v) { TAB = v; try { history.replaceState(null, '', 'unit.html?u=' + U.id + '&tab=' + v + keep); } catch (e) { } document.querySelectorAll('[data-s="tab"]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-v') === v)); }); paintTab(); window.scrollTo(0, 0); }

  // 📖 學
  function cardHTML(c, i, pre) { return '<section class="card s7-lc"><h2>' + (pre || (i + 1) + '. ') + esc(c.t) + '</h2>' + UI.figHTML(c.fig) + '<p>' + esc(c.p) + '</p>' + (c.demo || c.ex ? '<div id="s7-demo" class="s7-demo"></div><div id="s7-demofb"></div>' : '') + '</section>'; }
  function learnHTML() {
    return U.learn.map(function (c, i) { return cardHTML(c, i); }).join('') + ((U.extra && U.extra.learn) || []).map(function (c) { return cardHTML(c, 0, '📎 補充（版本差異）：'); }).join('') +
      '<p class="center"><button type="button" class="btn primary big" data-s="tab" data-v="prac">✏️ 去練習 ▶</button></p>';
  }
  function mountDemo() {
    var c = U.learn.filter(function (x) { return x.demo || x.ex; })[0], el = $('s7-demo'); if (!c || !el) return;
    var q = Object.assign({ id: U.id + '-demo' }, c.demo || c.ex);   // ex＝demo 的別名（內容檔兩種寫法都收）
    UI.mountQ(el, q, { feedback: true, onAnswer: function (ok) { $('s7-demofb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? '🎉 答對了！' : '✘ 再看一次') + '<br>💡 ' + esc(q.why) + '<br><small class="muted">示範題不計分。</small></div>'; } });
  }
  // ✏️ 練：三組（＋版本補充包）
  function pracHTML() {
    var d = load().done;
    return '<div class="card"><h2>✏️ 練習</h2><p>30 題分成 3 組，每組 10 題，由簡單到難。答完馬上看解說；每一組答對 ' + S7.PASS + '% 以上就過關。</p><div class="s7-groups">' + [1, 2, 3].map(function (g) {
      var b = d[U.id + 'p' + g], ty = {}; S7.groupLeaves(U, g).forEach(function (x) { ty[S7.LAB[S7.kind(x.q)]] = 1; });
      return '<div class="s7-grp' + (b >= S7.PASS ? ' ok' : '') + '"><b>第 ' + g + ' 組</b><small>' + Object.keys(ty).join('、') + '</small><span>' + (b == null ? '還沒做過' : '最佳 ' + b + '%' + (b >= S7.PASS ? ' ✅' : '')) + '</span><button type="button" class="btn primary" data-s="go" data-v="' + g + '">開始 ▶</button></div>';
    }).join('') + (U.extra && (U.extra.qs || []).length ? '<div class="s7-grp"><b>📎 補充包</b><small>版本差異的補充，不算完成</small><span>' + S7.leaves(U.extra.qs).length + ' 題</span><button type="button" class="btn" data-s="extra">開始 ▶</button></div>' : '') + '</div></div>';
  }
  // 📝 考
  function testHTML(cu) {
    var b = load().done[U.id + 't'];
    return '<div class="card center"><h2>📝 單元測驗</h2>' + (b != null ? '<p><b>最高 ' + b + ' 分</b>' + (b >= S7.PASS ? ' ✅' : '') + '</p>' : '') + '<p>' + S7.N_TEST + ' 題，一題一題作答，全部答完交卷才看分數和解說。<b>' + S7.PASS + ' 分以上就過關。</b></p><button type="button" class="btn primary big" data-s="exam">開始 ▶</button></div>' +
      '<section class="card"><h2>📝 段考模擬</h2><p class="muted">這一章在' + cu.book.name + '第 ' + cu.seg + ' 次段考範圍（三科一起考）。</p>' + mockLinks(cu.book, cu.seg) + '</section>';
  }

  // ---------- 一輪（練習、測驗、段考模擬、錯題、補充包）：R＝{mode, g, items:[{q, set, uid}], i, ok, res, round} ----------
  var EXAM = function () { return R && (R.mode === 'test' || R.mode === 'mock'); };
  function hostEl() { return $('s7-body') || $('qs'); }
  function begin(mode, items, extra) { R = Object.assign({ mode: mode, items: items, i: 0, ok: 0, res: [], grad: 0, round: Date.now() }, extra || {}); one(); }
  // 章節鎖（../kids-lock.js）：這一輪練滿 2 組就鎖，同冊每章都滿 2 才一起解鎖；只擋 ✏️ 練習（📖 學、📝 考、錯題、段考模擬、補充包不擋）
  function lockPath(cu) { return { id: 'social:' + cu.book.name, name: '社會 ' + cu.book.name, back: { href: 'social7/unit.html' + (PREVIEW ? '?preview=1' : ''), label: '← 國一社會' }, items: S7.units(CAT).filter(function (x) { return x.book === cu.book; }).map(function (x) { return { key: 's7:' + x.id, title: S7.label(x, ver()), href: 'social7/unit.html?u=' + x.id + '&tab=prac' }; }) }; }
  function locked(g) {
    try { return !!window.KidsLock && KidsLock.gate('s7:' + U.id, { path: lockPath(S7.unit(CAT, U.id)), alt: [{ label: '📝 去做單元測驗', fn: function () { setTab('test'); } }], go: function (u) { location.href = 'unit.html?u=' + u.key.slice(3) + '&tab=prac' + keep; }, retry: function () { start('prac', g); } }); } catch (e) { return false; }
  }
  function start(mode, g) {
    if (mode === 'prac' && locked(g)) return;
    if (!gate(function () { start(mode, g); })) return;
    var L = mode === 'test' ? S7.leaves(U.test) : mode === 'extra' ? S7.leaves(U.extra.qs) : S7.groupLeaves(U, g);
    begin(mode, L.map(function (x) { return { q: x.q, set: x.set, uid: U.id }; }), { g: g });
  }
  function ansText(q) { return S7.isMap(q) || (q.type === 'mc' && S7.isGeoFig(q.fig)) ? window.Geo.ansText(q) : q.type === 'order' || q.type === 'match' ? '' : S7.answerText(q); }
  function where(it) { if (!it.uid) return '專屬題組'; var cu = S7.unit(CAT, it.uid); return cu ? '〈' + S7.name(cu, ver()).title + '〉' : ''; }
  function one() {
    var it = R.items[R.i], n = R.items.length, host = hostEl(), fb = !EXAM();
    var title = { prac: '✏️ 第 ' + R.g + ' 組', test: '📝 單元測驗', mock: '📝 段考模擬', mk: '📕 錯題', extra: '📎 補充包' }[R.mode];
    var k = it.set ? it.set.qs.indexOf(it.q) + 1 : 0;
    host.innerHTML = '<div class="s7-prog"><span>' + title + '　第 ' + (R.i + 1) + ' / ' + n + ' 題</span>' + (fb ? '<span class="muted">答對 ' + R.ok + ' 題</span>' : '') + (R.mode === 'mock' || R.mode === 'mk' ? '<span class="muted">' + esc(where(it)) + '</span>' : '') +
      (R.deadline ? '<span class="s7-clock" id="s7-clock"></span>' : '') + '<span class="s7-kind">' + S7.LAB[S7.kind(it.q)] + '</span></div>' +
      (it.set ? '<div class="s7-set"><div class="s7-setmat">' + UI.matHTML(it.set) + '</div><div class="s7-setq">' : '') +
      '<div class="card" id="s7-card" data-q="' + esc(it.q.id) + '"><p class="q-text">' + (k ? '<span class="s7-setno">題組 ' + k + '/3</span>' : '') + esc(it.q.q) + '</p><div id="s7-q"></div><p class="s7-msg" id="s7-msg" role="status" aria-live="polite"></p><div id="s7-fb"></div></div>' + (it.set ? '</div></div>' : '');
    cur = UI.mountQ($('s7-q'), it.q, { feedback: fb, seed: it.q.id + ':' + R.round, toast: function (t) { var m = $('s7-msg'); if (m) m.textContent = t; }, onAnswer: answered });
    clock();
    var y = host.getBoundingClientRect().top + window.pageYOffset - 6; if (window.pageYOffset > y) window.scrollTo(0, Math.max(0, y));
  }
  function answered(ok) {
    var it = R.items[R.i]; if (it.done) return; it.done = true;
    var r = record(it.q, ok); if (ok) R.ok++; if (R.mode === 'mk' && r.g === 'graduated') R.grad++;
    R.res.push({ it: it, ok: !!ok });
    var more = R.i + 1 < R.items.length, a = ansText(it.q), m = $('s7-msg'); if (m) m.textContent = '';
    $('s7-fb').innerHTML = (EXAM() ? '' : '<div class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? '🎉 答對了！' + (R.mode === 'mk' && r.g === 'graduated' ? '這題畢業了 🎓' : '') : '✘ 再看一次' + (a ? '：正確答案是 <b>' + esc(a) + '</b>' : '')) + '<br>💡 ' + esc(it.q.why) +
      (r.old ? '<br><small class="muted">這題你已經答對 2 次了，不算今天的題數。</small>' : '') + '</div>') +
      '<div class="row"><button type="button" class="btn primary big" id="s7-next" data-s="next">' + (more ? '下一題 ▶' : EXAM() ? '📮 交卷' : '看結果 🏁') + '</button></div>';
    try { $('s7-next').focus({ preventScroll: true }); } catch (e) { }
  }
  function next() { if (!R || !R.items[R.i].done) return; R.i++; if (R.i < R.items.length) one(); else end(); }
  function clock() {
    clearInterval(tick); if (!R || !R.deadline) return;
    var paint = function () { var s = Math.max(0, Math.round((R.deadline - Date.now()) / 1000)), el = $('s7-clock'); if (el) el.textContent = '⏱️ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (!s) timeUp(); };
    paint(); tick = setInterval(paint, 1000);
  }
  function timeUp() { clearInterval(tick); if (!R || R.ended) return; R.items.slice(R.i).forEach(function (it) { if (!it.done) { it.done = true; R.res.push({ it: it, ok: false, skip: true }); } }); end(); }
  function end() {
    clearInterval(tick); if (R.ended) return; R.ended = true;
    var g = S7.grade(R.res), host = hostEl(), exam = EXAM(), skip = R.res.filter(function (x) { return x.skip; }).length;
    if (R.mode === 'prac') { put('done', U.id + 'p' + R.g, g.pct); put('done', U.id + 'n', Math.min(99, (+load().done[U.id + 'n'] || 0) + 1)); }   // n＝練習一組做完幾輪（不看分數；kids-lock 第 3 輪起鎖）
    if (R.mode === 'test') put('done', U.id + 't', g.pct);
    if (R.mode === 'mock' && R.full) put('done', R.key, g.pct);
    coinRound(R.mode === 'mk' ? 'social:mistakes' : 'social:quiz', g.ok, g.n);
    var msg = R.mode === 'mk' ? (R.grad ? '🎓 有 ' + R.grad + ' 題錯題畢業了！' : '答對的題過幾天再考一次；隔 1 天、3 天、7 天都答對就畢業。') : R.mode === 'extra' ? '補充包不算單元完成。'
      : R.mode === 'mock' && !R.full ? '自選範圍的成績不記最高分（全勾才記）。' : g.pass ? '🎉 ' + S7.PASS + (exam ? ' 分' : '%') + '以上，過關！' : '💪 ' + S7.PASS + (exam ? ' 分' : '%') + '就過關，再試一次';
    var again = R.mode === 'mk' ? '<a class="btn primary big" href="unit.html?mistakes=1' + keep + '">🔁 再練一輪</a>' : R.mode === 'mock' ? '<a class="btn primary big" href="unit.html?mock=' + MID + keep + '">🔁 再考一次</a><a class="btn" href="' + home + '">回國一社會</a>'
      : '<button type="button" class="btn primary big" data-s="redo">再做一次 ▶</button>' + (R.mode === 'prac' && R.g < 3 ? '<button type="button" class="btn" data-s="go" data-v="' + (R.g + 1) + '">第 ' + (R.g + 1) + ' 組 ▶</button>' : R.mode === 'prac' ? '<button type="button" class="btn" data-s="tab" data-v="test">📝 去單元測驗</button>' : '');
    var list = exam ? '<div class="card">' + R.res.map(function (x, i) {
      var q = x.it.q, a = ansText(q) || S7.answerText(q);
      return '<div class="ri ' + (x.ok ? 'ok' : 'no') + '" data-ok="' + x.ok + '"><span class="mk">' + (x.ok ? '✔' : '✘') + '</span><b>(' + (i + 1) + ')</b> ' + esc(q.q) + (x.ok ? '' : '<br><span class="right">正解：' + esc(a || '（看解說）') + '</span><br>💡 ' + esc(q.why)) + '</div>';
    }).join('') + '</div>' : '';
    host.innerHTML = '<div class="card center" id="s7-result" data-pct="' + g.pct + '"><p style="font-size:3rem;margin:0">' + (g.pass ? '🏆' : '💪') + '</p><p class="res-tot" id="s7-score">' + (exam ? g.pct + ' 分' : g.ok + ' / ' + g.n) + '</p><p>' + (exam ? '答對 ' + g.ok + ' / ' + g.n + ' 題' : '答對 ' + g.pct + '%') + (skip ? '（時間到，' + skip + ' 題沒作答）' : '') + '・' + msg + '</p><div class="row">' + again + '</div></div>' + list;
    cur = null; window.scrollTo(0, 0);
  }

  // ---------- 段考模擬 ----------
  var MO = null;
  function mockOpen() {
    var m = S7.mock(CAT, MID);
    if (!m) { box.innerHTML = '<div class="zr-wrap">' + top('找不到這份段考模擬', backList()) + '</div>'; return; }
    MO = m; var v = ver(), best = load().done[m.key];
    document.title = '段考模擬｜國一社會｜小朋友學習站';
    box.innerHTML = '<div class="zr-wrap">' + top('📝 ' + m.book.name + '第 ' + m.n + ' 次段考模擬', backList()) + localNote() +
      '<section class="card" id="s7-mockset"><h2>範圍</h2><p class="muted">三科一起考，' + S7.MOCK_N + ' 題由易到難，全部寫完交卷才看分數。各校範圍不一樣，可以取消勾選沒考的章（範圍全勾才會出跨章題組、才記最高分）。</p><div class="s7-chk">' +
      m.units.map(function (id) { var cu = S7.unit(CAT, id); return '<label><input type="checkbox" name="s7u" value="' + id + '" checked> ' + esc(CAT.SUBJ[cu.s] + '・' + S7.label(cu, v)) + '</label>'; }).join('') +
      '</div><label class="s7-timer"><input type="checkbox" id="s7-timer"> ⏱️ 限時 45 分鐘（時間到自動交卷）</label>' + (best != null ? '<p><b>最高 ' + best + ' 分</b></p>' : '') +
      '<p class="zr-msg" id="s7-mockmsg" aria-live="polite"></p><p class="center"><button type="button" class="btn primary big" data-s="mockgo" id="s7-mockgo">📝 開始</button></p></section><section id="qs"></section></div>';
  }
  function mockStart() {
    if (!gate(mockStart)) return;
    var m = MO, ids = Array.from(document.querySelectorAll('input[name="s7u"]:checked')).map(function (x) { return x.value; }), timed = $('s7-timer').checked;
    if (!ids.length) { $('s7-mockmsg').textContent = '至少勾一章。'; return; }
    Promise.all(ids.map(loadUnit).concat([loadJs('data/mock-' + m.book.id + '.js')])).then(function () {
      var pairs = ids.map(function (id) { return S7.U[id]; }).filter(Boolean).map(function (u) { return { u: u }; }), full = ids.length === m.units.length;
      var pk = S7.pickMock(pairs, full && S7.M[m.mid] ? S7.M[m.mid].sets : null, m.id + ':' + Date.now());
      if (!pk.length) { $('s7-mockmsg').textContent = '勾的章內容還在製作中，先練別的章吧。'; return; }
      $('s7-mockset').hidden = true;
      begin('mock', pk.map(function (x) { return { q: x.q, set: x.set, uid: x.uid }; }), { full: full && pairs.length === m.units.length, key: m.key, deadline: timed ? Date.now() + 45 * 60000 : 0 });
    });
  }

  // ---------- 錯題重練 ----------
  function mkOpen() {
    document.title = '國一社會錯題｜小朋友學習站';
    var L = [], KG = TOP('KidsGrades'), tOf = function (e) { try { return KG ? KG.trackOf('social', e.id) : 'J1'; } catch (x) { return 'J1'; } };
    try { L = KidsMistakes.list('social').filter(function (e) { return /^s7:/.test(e.id); }); } catch (e) { }
    if (/^J[1-3]$/.test(TF)) L = L.filter(function (e) { return tOf(e) === TF; });
    else if (KG && KG.only && KG.entries('social', KG.view()).length) L = KG.only(L, tOf, { subject: 'social' });   // 🏝️ 沒帶 &t=、目前的島有國中社會：只出這座島的；停在沒有這頁內容的島（五六年級島直接開）就照舊全出、目前檢視排前面
    else { var v = KG ? KG.view() : ''; if (v) L = L.filter(function (e) { return tOf(e) === v; }).concat(L.filter(function (e) { return tOf(e) !== v; })); }   // 目前檢視排前面（穩定）
    L = L.slice(0, (window.KidsMistakes && KidsMistakes.ROUND) || 30);
    var ids = L.map(function (e) { return e.id.slice(3); }), need = [];
    ids.forEach(function (id) { var m = S7.QID_RE.exec(id), mm = S7.MQID_RE.exec(id), f = m ? 'data/' + m[1] + '.js' : mm ? 'data/mock-' + mm[1] + '.js' : ''; if (f && need.indexOf(f) < 0) need.push(f); });
    Promise.all(need.map(loadJs)).then(function () {
      var items = ids.map(function (id) { var x = S7.byId(id), m = S7.QID_RE.exec(id); return x ? { q: x.q, set: x.set, uid: m ? m[1] : '' } : null; }).filter(Boolean);
      box.innerHTML = '<div class="zr-wrap">' + top('📕 國一社會錯題', backList()) + '<p class="muted">答錯的題目照原來的樣子再做一次；隔 1 天、3 天、7 天各答對一次就畢業 🎓</p><section id="qs"></section></div>';
      if (!items.length) { $('qs').innerHTML = '<div class="card center"><p id="s7-mkempty">目前沒有國一社會錯題 🎉</p></div>'; return; }
      begin('mk', items);
    });
  }

  // ---------- 事件 ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-s]'); if (!t || t.disabled) return;
    var a = t.getAttribute('data-s'), v = t.getAttribute('data-v');
    if (a === 'tab') setTab(v);
    else if (a === 'go') start('prac', +v);
    else if (a === 'exam') start('test');
    else if (a === 'extra') start('extra');
    else if (a === 'redo') start(R.mode, R.g);
    else if (a === 'next') next();
    else if (a === 'mockgo') mockStart();
  });
  window.addEventListener('kids-grade-changed', function () { if (!UID && !MID && !MK) listView(); });
  window.addEventListener('kids-versions-changed', function () { if (!UID && !MID && !MK) listView(); });

  // 測試用（test/j1-social-browser.js）：solve(對錯)＝當成這題答完（走同一條記錄路徑）
  window.S7Page = { run: function () { return R; }, unit: function () { return U; }, solve: function (ok) { if (R && cur && !R.items[R.i].done) cur.answer(ok); }, next: next };
  if (MK) mkOpen(); else if (MID) mockOpen(); else if (UID) unitOpen(); else listView();
})();
