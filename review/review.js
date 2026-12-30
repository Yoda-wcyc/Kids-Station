/* review/review.js — 🔁 複習區（2026-12-31）：全站唯一的複習入口（合併以前的段考複習、我要出考卷、數學總複習、各科段考模擬）。
   選科目 → 勾單元 →〔線上複習〕（paper/take.html，&m=p 一題一解說、&m=t 像考試一樣）或〔下載 PDF 考卷〕（PDF_URL 做好直接下載；做不出來＝開 paper/print.html 自己存成 PDF）。
   出卷、配分、存檔都在 paper-core.js（KidsPaper），題庫、判分在 exam.js（KidsExam）；這支只管畫面。不用密碼；只有答案卷要家長密碼（paper/print.js）。
   網址：?i=<島>&s=<科目>&b=<冊>（舊入口轉過來，review/old.js）、?u=<單元>（只勾那個單元）、?again=1（照上次的設定直接再出一份線上題）。
   每一份都會放進這個範圍裡以前答錯、還沒學會的題（最多一半，其他出新題；Yoda 2026-12-31：「複習卷一定要包含之前的錯題」）。
   範圍：KidsGrades.only 篩過（帳號鎖年級照舊）；家長鎖住的單元照列，全選不會勾到，自己點才勾。
   本機（只在這台、不同步）：kids_review {last:{isl,subj}, pick:{<島>:{<科>:[單元key]}}, n, exam}；最近的考卷 kids_papers；線上成績 kids_review_log（paper/take.js 寫）。 */
(function () {
  'use strict';
  var PDF_URL = '';   // 做 PDF 的小服務（kids-paper-pdf）；空的＝還沒開，直接用列印頁
  var W = window, d = document, KP = W.KidsPaper, EX = W.KidsExam, KG = W.KidsGrades, KM = W.KidsMistakes, app = d.getElementById('rv-app');
  if (!app || !KP || !EX) return;
  var KEY = 'kids_review', LOG = 'kids_review_log', ONLINE_N = 20;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s) { return app.querySelector(s); };
  var ld = function (k, x) { try { var v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : x; } catch (e) { return x; } };
  var SUBJ = [['chinese', '國語', '📖'], ['math', '數學', '🔢'], ['english', '英文', '🔤'], ['social', '社會', '🌏'], ['science', '自然', '🔬']];
  var Q = new URLSearchParams(location.search);
  var ISL = ((KG && KG.ISLANDS) || [{ id: 'g5', name: '五六年級島' }]).filter(function (x) { return !KG || KG.TRACKS.indexOf(x.track) >= 0; });
  var S = { isl: '', subj: null, R: null, sc: [], on: {}, n: 0, exam: false, busy: '', msg: '', paper: null, pdfFail: false, more: false, open: {} };
  var saved = ld(KEY, {}), NAMES = null;
  var hasIsl = function (i) { return ISL.some(function (x) { return x.id === i; }); };
  var gradeName = function (x) { return String(x.name || x.id).replace(/島$/, ''); };
  var subjName = function (k) { return k === 'chinese' && S.isl !== 'g5' ? '國文' : (SUBJ.filter(function (s) { return s[0] === k; })[0] || [k, k])[1]; };
  var stripG = function (t) { return String(t || '').replace(/\s+/g, ' ').trim(); };

  // ---------- 範圍 ----------
  function ranges(isl) {
    var KC = W.KidsCompletion, KL = W.KidsLock, KD = W.KidsDone;
    return EX.ranges(KC ? KC.catalog(KD ? KD.data() : { textbook: W.DATA_TEXTBOOK || [] }) : [], KG && KG.only ? KG.only : null, isl, KL && KL.isLocked ? function (k) { return KL.isLocked(k); } : null);
  }
  function subjs() { return SUBJ.filter(function (s) { return KP.scope(S.R, s[0]).length; }); }
  function units() { return [].concat.apply([], S.sc.map(function (b) { return b.units; })); }
  function picked() { return units().filter(function (u) { return S.on[u.key]; }); }
  function setIsl(i) { S.isl = i; S.R = ranges(i); var ss = subjs(), last = saved.last || {}, want = S.subj || (last.isl === i && last.subj); setSubj(ss.some(function (s) { return s[0] === want; }) ? want : ss.length ? ss[0][0] : null); }
  function setSubj(k) {
    S.subj = k; S.sc = k ? KP.scope(S.R, k) : []; S.on = {}; S.paper = null; S.msg = ''; S.open = {};
    var p = ((saved.pick || {})[S.isl] || {})[k] || [], us = units();
    us.forEach(function (u) { if (!u.locked && p.indexOf(u.key) >= 0) S.on[u.key] = 1; });
    var first = S.sc.findIndex(function (b) { return b.units.some(function (u) { return S.on[u.key]; }); });
    S.sc.forEach(function (b, i) { if (i === (first < 0 ? 0 : first) || b.units.some(function (u) { return S.on[u.key]; })) S.open[i] = 1; });
  }
  function save() {
    saved = ld(KEY, {}); var p = saved.pick || (saved.pick = {}); (p[S.isl] || (p[S.isl] = {}))[S.subj] = picked().map(function (u) { return u.key; });
    saved.last = { isl: S.isl, subj: S.subj }; saved.n = S.n; saved.exam = S.exam;
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { }
  }
  // 卷頭、檔名用的範圍：同一冊的單元寫成「五上 單元五～七」；認不出編號的寫單元名（最多 3 個）
  function rangeText(keys) {
    return S.sc.map(function (b) {
      var on = b.units.map(function (u, i) { return keys.indexOf(u.key) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; }); if (!on.length) return '';
      var bn = b.name.replace(/（.*?）/g, '').trim(); if (on.length === b.units.length) return bn + ' 全部';
      var no = b.units.map(function (u) { var m = /^(?:單元)?([一二三四五六七八九十]+)[\s、.．]|^單元([一二三四五六七八九十]+)|^(Unit\s*\d+|第\s*\d+\s*課|\d+-\d+|\d+(?=\.))/i.exec(stripG(u.title)); return m ? m[1] || m[2] || m[3] : ''; });
      if (on.some(function (i) { return !no[i]; })) return bn + ' ' + (on.length <= 3 ? on.map(function (i) { return stripG(b.units[i].title); }).join('、') : stripG(b.units[on[0]].title) + '等 ' + on.length + ' 個單元');
      var runs = []; on.forEach(function (i) { var r = runs[runs.length - 1]; if (r && r[1] === i - 1) r[1] = i; else runs.push([i, i]); });
      return bn + ' ' + (/^[一二三四五六七八九十]/.test(no[on[0]]) ? '單元' : '') + runs.map(function (r) { return no[r[0]] + (r[1] > r[0] ? (r[1] > r[0] + 1 ? '～' : '、') + no[r[1]] : ''); }).join('、');
    }).filter(Boolean).join('；');
  }

  // ---------- 畫面 ----------
  function mkCard() {
    if (!KM) return '';
    var due = [], n = 0;
    try { ['social', 'science'].forEach(function (k) { var c = KM.due(k, '', true).length; if (c) due.push([k, c]); }); KM.SUBJ.forEach(function (k) { n += KM.count(k, '', true); }); } catch (e) { }
    return '<section class="card rv-mk" id="rvMk"><b>📕 錯題</b>' + due.map(function (x) { return '<a class="btn primary" href="../index.html#s/' + x[0] + '/review">今天該複習：' + subjName(x[0]) + ' ' + x[1] + ' 題</a>'; }).join('')
      + '<a class="btn" id="rvMkAll" href="../mistakes.html">我的錯題本' + (n ? '（' + n + ' 題）' : '') + '</a></section>';
  }
  function bookHtml(b, bi) {
    var open = b.units.filter(function (u) { return !u.locked; }), n = b.units.filter(function (u) { return S.on[u.key]; }).length, full = open.length > 0 && open.every(function (u) { return S.on[u.key]; });
    return '<details class="rv-book" data-bk="' + bi + '"' + (S.open[bi] ? ' open' : '') + '><summary><b>' + esc((b.units[0].kind === 'geo' ? '地理・' : '') + b.name) + '</b>' + (n ? '<small>已選 ' + n + '</small>' : '') + '</summary>'
      + '<label class="rv-u rv-all"><input type="checkbox" data-book="' + bi + '"' + (full ? ' checked' : '') + (open.length ? '' : ' disabled') + '><span>全選</span></label><div class="rv-units">'
      + b.units.map(function (u) { return '<label class="rv-u' + (u.locked ? ' rv-lk' : '') + '"><input type="checkbox" data-k="' + esc(u.key) + '"' + (S.on[u.key] ? ' checked' : '') + '><span>' + esc(u.title) + (u.locked ? ' <small>🔒 家長鎖住</small>' : '') + '</span></label>'; }).join('') + '</div></details>';
  }
  function barHtml() {
    var n = picked().length, off = S.busy || !n ? ' disabled' : '';
    return '<p class="rv-need" id="rvMsg" role="status" aria-live="polite">' + (S.msg ? esc(S.msg) : n ? '已選 ' + n + ' 個單元' : '先勾要複習的單元') + '</p><div class="rv-go"><button type="button" class="btn primary big" id="rvGo"' + off + '>' + (S.busy === 'go' ? '準備題目中…' : '✏️ 線上複習') + '</button>'
      + '<button type="button" class="btn big" id="rvPdf"' + off + '>' + (S.busy === 'pdf' ? '製作考卷中…' : '📄 ' + (PDF_URL ? '下載 PDF 考卷' : '做 PDF 考卷')) + '</button></div>';
  }
  function moreHtml() {
    var r = function (v, t) { return '<label class="rv-pill"><input type="radio" name="rvN" value="' + v + '"' + (S.n === v ? ' checked' : '') + '><span>' + t + '</span></label>'; };
    return '<details class="card rv-more" id="rvMore"' + (S.more ? ' open' : '') + '><summary>更多設定</summary><div class="rv-row"><b>題數</b>' + r(0, '自動') + r(10, '10 題') + r(20, '20 題') + '</div>'
      + '<p class="muted">自動＝線上 ' + ONLINE_N + ' 題，考卷 ' + (KP.N_DEF[S.subj] || 30) + ' 題。</p><label class="rv-u"><input type="checkbox" id="rvExam"' + (S.exam ? ' checked' : '') + '><span>線上複習像考試一樣：限時，交卷才看答案</span></label></details>';
  }
  var links = function (p) { var e = KP.encode(p); return { print: '../paper/print.html#p=' + e, answer: '../paper/print.html#p=' + e + '&answer=1', listen: '../paper/listen.html#p=' + e, take: '../paper/take.html#p=' + e }; };
  function paperHtml() {
    var p = S.paper; if (!p) return '';
    var L = links(p), nl = ' target="_blank" rel="noopener"', w = (p.warn || []).filter(function (x) { return /題庫不夠/.test(x); });
    return '<section class="card rv-paper" id="rvPaper"><h2>📄 ' + esc(p.title) + '</h2><p>' + (S.pdfFail ? (PDF_URL ? '這次沒辦法直接下載。' : '考卷做好了。') + '打開考卷以後按「列印」，再選「存成 PDF」。' : '考卷下載好了，在這台裝置的「下載」裡。') + (p.weakInfo && p.weakInfo.fromMistakes ? '裡面有 ' + p.weakInfo.fromMistakes + ' 題以前答錯的。' : '') + (w.length ? esc(w[0]) : '') + '</p><div class="rv-acts">'
      + '<a class="btn' + (S.pdfFail ? ' primary' : '') + '" id="rvPrint" href="' + esc(L.print) + '"' + nl + '>' + (S.pdfFail ? '打開考卷' : '🖨 看考卷') + '</a><a class="btn" id="rvAns" href="' + esc(L.answer) + '"' + nl + '>🔒 答案卷（家長）</a>'
      + (p.listen ? '<a class="btn" id="rvListen" href="' + esc(L.listen) + '"' + nl + '>🔊 播放聽力</a>' : '') + '</div></section>';
  }
  function recentHtml() {
    var L = KP.store.list().filter(KP.mine), G = ld(LOG, []), day = function (t) { var x = new Date(t); return (x.getMonth() + 1) + '/' + x.getDate(); };
    G = Array.isArray(G) ? G.filter(function (g) { return g && g.who === who() && typeof g.pct === 'number'; }) : [];
    if (!L.length && !G.length) return '';
    return '<details class="card rv-more" id="rvRecent"><summary>最近的複習和考卷</summary>'
      + (G.length ? '<ul class="rv-list">' + G.slice(0, 10).map(function (g) { return '<li><span>' + day(g.t) + '　' + esc(g.title) + '</span><b>' + g.pct + ' 分</b></li>'; }).join('') + '</ul>' : '')
      + (L.length ? '<ul class="rv-list">' + L.map(function (p) { var k = links(p); return '<li><span>' + day(p.created) + '　' + esc(p.title) + '</span><span class="rv-lb"><a href="' + esc(k.print) + '" target="_blank" rel="noopener">考卷</a><a href="' + esc(k.answer) + '" target="_blank" rel="noopener">🔒 答案</a><a href="' + esc(k.take) + '">線上寫</a></span></li>'; }).join('') + '</ul>' : '')
      + '<p class="muted">只存在這台裝置，考卷留最近 ' + KP.store.MAX + ' 份。</p></details>';
  }
  function render() {
    var ss = subjs(), y = W.scrollY, els = function () { return [].slice.call(app.querySelectorAll('input,button,summary,select')); }, i = els().indexOf(d.activeElement);
    var h = '<header class="rv-head"><h1>🔁 複習區</h1>' + (ISL.length > 1 ? '<select id="rvIsl" aria-label="年級">' + ISL.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === S.isl ? ' selected' : '') + '>' + esc(gradeName(x)) + '</option>'; }).join('') + '</select>' : '') + '</header>' + mkCard()
      + (ss.length ? '<div class="rv-seg" role="radiogroup" aria-label="科目">' + ss.map(function (s) { return '<label class="rv-pill"><input type="radio" name="rvSubj" value="' + s[0] + '"' + (s[0] === S.subj ? ' checked' : '') + '><span>' + s[2] + ' ' + esc(subjName(s[0])) + '</span></label>'; }).join('') + '</div>' : '<section class="card"><p>這個年級還沒有可以複習的題目。</p></section>');
    if (S.subj) h += '<div class="rv-main"><div class="rv-books">' + S.sc.map(bookHtml).join('') + '</div><aside class="rv-side">' + paperHtml() + '<div class="rv-bar" id="rvBar">' + barHtml() + '</div>' + moreHtml() + recentHtml() + '</aside></div>';
    app.innerHTML = h; if (i >= 0 && els()[i]) els()[i].focus({ preventScroll: true }); W.scrollTo(0, y);
  }

  // ---------- 出題 ----------
  function who() { var A = W.KidsAuth; if (!A || !A.configured()) return 'local'; if (!A.isLoggedIn()) return ''; try { return String(JSON.parse(atob(A.token().split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub || 'me'); } catch (e) { return 'me'; } }
  function login() { var A = W.KidsAuth; try { return !A || !A.requireLogin || A.requireLogin('複習'); } catch (e) { return true; } }
  function build(kind) {
    var us = picked(); if (!us.length || S.busy) return Promise.resolve(null);
    if (!login()) return Promise.resolve(null);
    save(); S.busy = kind; S.msg = ''; S.pdfFail = false; render();
    var keys = us.map(function (u) { return u.key; }), online = kind === 'go';
    return EX.loadFor(keys.map(KP.unitOf).filter(Boolean), '../').then(function () {
      if (EX.loadBad()) throw 'bad';
      var a = KP.avail(W, keys, { mk: true }), cats = KP.CATS.filter(function (c) { return a[c] > 0 && !(online && KP.OFFLINE[c]); }), r = rangeText(keys);
      var seed = Date.now().toString(36) + Math.floor(Math.random() * 1679616).toString(36);
      var p = KP.make(W, { isl: S.isl, subj: S.subj, units: keys, cats: cats, weak: { on: true }, seed: seed, n: S.n || (online ? ONLINE_N : 0), online: online, range: r, title: subjName(S.subj) + '　' + (r.length > 34 ? r.slice(0, 33) + '…' : r) });
      if (!p.sections.length) throw 'none';
      return p;
    }).catch(function (e) { S.busy = ''; S.msg = e === 'none' ? '這幾個單元沒有線上題目，多勾幾個單元再試。' : '題目載不進來，可能是網路斷了，請重新整理再試。'; if (e !== 'none' && e !== 'bad' && W.console) W.console.error(e); render(); return null; });
  }
  function online() { return build('go').then(function (p) { if (p) location.href = links(p).take + (S.exam ? '&m=t' : '&m=p'); }); }
  function pdf() {
    return build('pdf').then(function (p) {
      if (!p) return;
      KP.store.save(p);
      var name = p.title.replace(/[\\/:*?"<>|\s　]+/g, '_') + '_考卷.pdf';
      return (PDF_URL ? fetchPdf(p, name) : Promise.reject('off')).then(function () { S.pdfFail = false; }, function () { S.pdfFail = true; }).then(function () { S.busy = ''; S.paper = p; render(); var c = $('#rvPaper'); if (c) c.scrollIntoView({ block: 'nearest' }); });
    });
  }
  function fetchPdf(p, name) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 30000);
    return fetch(PDF_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: KP.encode(p), signal: c.signal }).then(function (r) { if (!r.ok || !/pdf/.test(r.headers.get('Content-Type') || '')) throw r.status; return r.blob(); }).then(function (b) {
      clearTimeout(t); var u = URL.createObjectURL(b), a = d.createElement('a'); a.href = u; a.download = name; d.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
    });
  }

  app.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (!b || b.disabled) return; if (b.id === 'rvGo') online(); else if (b.id === 'rvPdf') pdf(); });
  app.addEventListener('toggle', function (e) { var t = e.target; if (t.id === 'rvMore') S.more = t.open; else if (t.hasAttribute('data-bk')) { if (t.open) S.open[t.getAttribute('data-bk')] = 1; else delete S.open[t.getAttribute('data-bk')]; } }, true);
  app.addEventListener('change', function (e) {
    var t = e.target; if (S.busy) return render();
    if (t.id === 'rvIsl') { S.subj = null; setIsl(t.value); return render(); }
    if (t.name === 'rvSubj') { setSubj(t.value); return render(); }
    if (t.name === 'rvN') S.n = +t.value;
    else if (t.id === 'rvExam') S.exam = t.checked;
    else if (t.hasAttribute('data-k')) { if (t.checked) S.on[t.getAttribute('data-k')] = 1; else delete S.on[t.getAttribute('data-k')]; S.paper = null; }
    else if (t.hasAttribute('data-book')) { S.sc[+t.getAttribute('data-book')].units.forEach(function (u) { if (!t.checked) delete S.on[u.key]; else if (!u.locked) S.on[u.key] = 1; }); S.paper = null; }
    else return;
    S.msg = ''; render();
  });
  W.addEventListener('pageshow', function (e) { if (e.persisted) { S.busy = ''; render(); } });   // 從作答頁按上一頁回來

  // ---------- 開頁 ----------
  S.n = saved.n === 10 || saved.n === 20 ? saved.n : 0; S.exam = !!saved.exam;
  var u0 = Q.get('u') || '', i0 = Q.get('i') || (u0 && KG && KG.islandOfKey ? KG.islandOfKey(u0) : '') || (KG && KG.island ? KG.island() : 'g5'), x0 = u0 && KP.unitOf(u0);
  if (Q.get('again') && saved.last && hasIsl(saved.last.isl)) i0 = saved.last.isl;
  S.subj = (x0 && x0.subj) || Q.get('s') || null;
  setIsl(hasIsl(i0) ? i0 : ISL.length ? ISL[0].id : 'g5');
  if (x0 && units().some(function (u) { return u.key === u0; })) { S.on = {}; S.on[u0] = 1; S.sc.forEach(function (b, i) { if (b.units.some(function (u) { return u.key === u0; })) S.open[i] = 1; }); }
  var b0 = Q.get('b');
  if (b0) { var NM = { g5a: '五上', g5b: '五下', g6a: '六上', g6b: '六下', g7a: '七上', g7b: '七下', g8a: '八上', g8b: '八下', g9a: '九上', g9b: '九下' }[b0]; S.on = {}; S.open = {}; S.sc.forEach(function (b, i) { if (NM && b.name.indexOf(NM) >= 0) { S.open[i] = 1; b.units.forEach(function (u) { if (!u.locked) S.on[u.key] = 1; }); } }); }
  W.KidsReview = { get state() { return S; }, rangeText: rangeText, online: online, pdf: pdf, setPdf: function (u) { PDF_URL = u; } };   // 測試用
  render();
  if (Q.get('again') && picked().length) { history.replaceState(null, '', 'index.html'); online(); }
})();
