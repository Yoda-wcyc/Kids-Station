/* chinese/jh/jh.js — 國中國文頁面（chinese/jh/jh.html；JH_CHINESE_SPEC §2-4、§3、§6；JC-0）。規則在 jh-core.js（window.JC），家長貼上在 paste.js（window.JCPaste）。
   畫面：
   - 冊列表（沒有參數）：只列 ready 的冊（?preview=1 全列，只在本機有效）；沒 ready 的冊直接開 ?u=／?mock= → 「這冊還沒開放」頁，錯題也不出；冊名一律標版本名；排序照 JC.orderBooks（目前檢視年級＋家長選的版本在前）。
   - 單元 ?u=<單元id>&tab=learn|prac|test：📖 學（公版：全文＋看注釋（國二改成注釋直接標在課文裡、移上去／點一下看，12-04g）／看白話＋公版註明；有版權：著作權固定文字＋家長貼上）、
     ✏️ 練（一輪 15 題，自學 10 題；貼了課文另有「對照課文練習」）、📝 考（單元測驗 20 題，交卷才看對錯；本冊段考模擬入口）、📕 這科錯題（連到 ?mistakes=1）。
   - 段考模擬 ?mock=<出版社>-<冊>-m1～m3：範圍單元輪流抽 30 題，只記最高分。
   - 錯題重練 ?mistakes=1：國文（jc:）錯題，只出目前這座島的（12-04 KidsGrades.only）；&t=J1 只出該年級；對照課文題在沒貼課文的裝置上只顯示提示、不出題也不畢業。
   全站機制（沒載入就跳過）：每題 KidsCoins.answer(ok,'chinese')＋KidsDaily.rec('chinese', ok, 'jc', 這題之前答對幾次, 單元年級)＋KidsMistakes.record('chinese', 'jc:<單元>:<碼>', ok, p)；
     練習一輪 practice_round 'chinese:jc'、單元測驗／段考模擬 'chinese:jc-test'、錯題一輪 'chinese:mistakes'。
   進度 kids_jh_zh：saveZh 走 KidsJH.put('zh', 'u'|'m', id, 那一筆)（國中分區 jzh），沒有 KidsJH 或不收就只存本機（test/jh-sync.test.js）；錯題照舊 KidsMistakes（jc: 開頭，同步時照 id 切進 jzh）；完成判定 JC.unitDone（completion.js 由 JC-W 接）。 */
(function () {
  'use strict';
  var JC = window.JC, QK = window.QuizKit, PT = window.JCPaste, CAT = window.JC_CATALOG || { books: [] };
  var box = document.getElementById('jh'), Q_ = new URLSearchParams(location.search);
  var UID = Q_.get('u') || '', MID = Q_.get('mock') || '', MK = Q_.get('mistakes') === '1', TF = Q_.get('t') || '';
  // ?preview=1＝四冊全開（測試、校對），只在本機有效（比照 kids-lock.js）；正式站只認目錄 ready 的冊
  var PREVIEW = Q_.get('preview') === '1' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var open_ = function (b) { return !!(b && (b.ready || PREVIEW)); };
  var TAB = /^(learn|prac|test)$/.test(Q_.get('tab') || '') ? Q_.get('tab') : 'learn';
  var IN_FRAME = (function () { try { return window.top !== window; } catch (e) { return true; } })();
  var esc = QK.esc, K = 'kids_jh_zh', R = null, NOTES = false, BH = false, pinAt = 0;
  QK.css();

  // ---------- 進度（kids_jh_zh，國中分區 jzh，§4-2、§4-5）：讀寫只在這幾個函式 ----------
  function loadZh() { try { return JC.norm(JSON.parse(localStorage.getItem(K))); } catch (e) { return JC.norm(null); } }
  function JH() { try { return window.KidsJH || (window.top !== window && window.top.KidsJH) || null; } catch (e) { return null; } }
  // s＝改過的整份進度；sec 'u'（單元：答對次數、best、test、n、at）｜'m'（段考模擬最高分）；id＝單元或段考模擬 id。
  // 有 KidsJH（sync.js）→ put('zh', sec, id, 那一筆)：由它寫 kids_jh_zh、排 jzh 分區同步（只交 id 與數字，貼上的課文不經過這裡）。
  // 沒有 KidsJH、或它不收（回 false／丟錯；例：sync.js 還沒開 jzh）→ 只存本機 kids_jh_zh（同一個 key，分區上線後第一次同步會補傳）。
  function saveZh(s, sec, id) {
    try { var J = JH(); if (J && J.put && J.put('zh', sec, id, s[sec][id])) return; } catch (e) { }
    try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) { /* 私密模式／空間不足：記不住而已 */ }
  }

  // ---------- 全站機制（沒載入就跳過，絕不讓這頁壞掉） ----------
  function KG() { try { return window.KidsGrades || (window.top !== window && window.top.KidsGrades) || null; } catch (e) { return null; } }
  function KV() { try { return window.KidsVersions || (window.top !== window && window.top.KidsVersions) || null; } catch (e) { return null; } }
  function gate(retry) {
    var A = window.KidsAuth; if (!A) return true;
    try { if (!A.requireLogin('做國文題')) return false; if (A.startActivity && !A.startActivity('chinese', retry)) return false; } catch (e) { }
    return true;
  }
  function coinRound(item, c, n) { try { if (window.KidsCoins && n > 0) KidsCoins.report({ type: 'practice_round', item: item, correct: c, total: n }); } catch (e) { } }
  // 一題有結果：學習幣 tick → 每日（'jc' 子代碼由 JC-W 在 kids-daily.js 接；沒接之前照記國語 c）→ 錯題 → 答對次數
  function record(it, ok) {
    var id = it.id, prev = JC.okN(loadZh(), id), g = null;
    try { if (window.KidsCoins) KidsCoins.answer(!!ok, 'chinese'); } catch (e) { }
    try { if (window.KidsDaily) it.old = KidsDaily.rec('chinese', !!ok, 'jc', prev, JC.track(it.u.id), { id: 'jc:' + it.u.id, name: JC.unitNo(it.u) + ' ' + it.u.title }) === false; } catch (e) { }
    try { if (window.KidsMistakes) g = KidsMistakes.record('chinese', id, !!ok, ok ? null : JC.mkP(it.u, it.t, it.q)); } catch (e) { }
    if (ok) saveZh(JC.bumpOk(loadZh(), id), 'u', it.u.id);
    return g;
  }

  // ---------- 載資料 ----------
  var jsP = {};
  function loadJs(src) { return jsP[src] || (jsP[src] = new Promise(function (done) { var el = document.createElement('script'); el.src = src; el.onload = el.onerror = function () { done(); }; document.body.appendChild(el); })); }
  function loadText(tid) { return JC.T[tid] ? Promise.resolve(JC.T[tid]) : loadJs('data/t/' + tid + '.js').then(function () { return JC.T[tid] || null; }); }
  var copyrighted = function (u, t) { return u.cfg !== 'S' && !(t && t.pd === true); };
  var pasted = function (t) { return t && PT ? PT.get(t.id) : null; };

  // ---------- 小元件 ----------
  function top(title, back) {
    var b = back || (IN_FRAME ? '' : '<a class="btn" href="../../index.html#s/chinese">← 回國語</a>');
    return '<header class="zr-top">' + b + '<h1>' + title + '</h1></header>';
  }
  var keep = PREVIEW ? '&preview=1' : '';
  function statusOf(u) {
    var r = JC.rec(loadZh(), u.id);
    if (JC.unitDone(r, u.kind)) return { c: 'done', t: '✅ 完成' };
    if (r.n || r.test) return { c: 'tried', t: '🟡 練習最佳 ' + (r.best || 0) + '%' + (JC.hasTest(u) ? '・測驗 ' + (r.test || 0) : '') };
    return { c: '', t: '⚪ 還沒開始' };
  }
  function srcTag(u) { return u.cfg === 'S' ? '本站原創' : JC.isPd(u.cfg) && !u.chk ? '公版全文' : '家長貼上'; }

  // ---------- 冊列表 ----------
  function listView() {
    document.title = '國文｜小朋友學習站';
    var kg = KG(), kv = KV(), view = kg ? kg.view() : 'J1', v = kv ? kv.chosen('chinese') : '';
    var books = CAT.books.filter(open_), o = JC.orderBooks(books, view, v);
    var h = top('📙 國文') + '<p class="zr-intro">每一課有 📖 學、✏️ 練、📝 考。有版權的現代文，本站不放全文，請家長從課本貼上（只存在這台）。</p>';
    if (o.note) h += '<p class="zr-lock" id="jh-note">' + esc(o.note) + '</p>';
    if (!books.length) h += '<p class="zr-lock" id="jh-wip">國中國文內容製作中，做好就會出現在這裡。</p>';
    o.books.forEach(function (x) {
      var b = x.b, us = JC.units({ books: [b] });
      h += '<details class="jc-book" data-key="' + b.key + '"' + (x.open ? ' open' : '') + '><summary><b>' + esc(JC.bookLabel(b)) + '</b><small>' + us.filter(function (u) { return statusOf(u).c === 'done'; }).length + ' / ' + us.length + ' 完成</small></summary><div class="zr-grid">' +
        us.map(function (u) { var s = statusOf(u); return '<a class="zr-card ' + s.c + '" href="jh.html?u=' + u.id + keep + '"><b>' + esc(JC.unitNo(u) + '　' + u.title) + '</b><span class="zr-tags"><span class="zr-tag">' + srcTag(u) + '</span></span><span class="zr-st">' + s.t + '</span></a>'; }).join('') +
        '</div>' + mockLinks(b) + '</details>';
    });
    box.innerHTML = '<div class="zr-wrap">' + h + '</div>';
  }
  function mockLinks(b) {
    var m = loadZh().m;
    return (b.mocks || []).length ? '<p class="row wrap">' + b.mocks.map(function (x) { return '<a class="btn" href="jh.html?mock=' + x[0] + keep + '">📝 段考模擬 ' + x[0].slice(-1) + (m[x[0]] != null ? '（最高 ' + m[x[0]] + '）' : '') + '</a>'; }).join('') + '</p>' : '';
  }

  // 還沒開放的冊（直接打網址進來）：友善說明頁，不載課文、不出題
  function notOpen(b) {
    document.title = '這冊還沒開放｜國文｜小朋友學習站';
    box.innerHTML = '<div class="zr-wrap">' + top('🔒 這冊還沒開放') + '<p class="zr-lock" id="jh-notopen">' + esc(JC.bookLabel(b)) + '還在準備中，開放了就會出現在國文裡。先去做已經開放的課吧！</p><p><a class="btn primary" href="jh.html">📙 回國文</a></p></div>';
  }

  // ---------- 單元頁 ----------
  var U = null, T = null;
  function unitOpen() {
    U = JC.unit(CAT, UID);
    if (U && !open_(U.book)) { notOpen(U.book); U = null; return; }
    if (!U) { box.innerHTML = '<div class="zr-wrap">' + top('找不到這一課') + '<p><a class="btn primary" href="jh.html' + (PREVIEW ? '?preview=1' : '') + '">📙 回國文</a></p></div>'; return; }
    loadText(U.tid).then(function (t) { T = t; unitView(); });
  }
  function unitView() {
    var u = U, t = T;
    document.title = u.title + '｜國文｜小朋友學習站';
    var back = '<a class="btn" href="jh.html' + (PREVIEW ? '?preview=1' : '') + '">← 國文</a>';
    var head = top('〈' + esc(u.title) + '〉', back) + '<p class="jc-sub">' + esc(JC.bookLabel(u.book) + '・' + JC.unitNo(u) + (t && t.author ? '・' + t.author : '')) + '</p>';
    if (!t) { box.innerHTML = '<div class="zr-wrap">' + head + '<p class="zr-lock" id="jh-wip">✍️ 這一課內容製作中，做好就會出現在這裡。</p></div>'; return; }
    var tabs = [['learn', '📖 學'], ['prac', '✏️ 練']].concat(JC.hasTest(u) ? [['test', '📝 考']] : []);
    if (TAB === 'test' && !JC.hasTest(u)) TAB = 'prac';
    box.innerHTML = '<div class="zr-wrap">' + head + '<div class="jc-tabs" role="tablist">' + tabs.map(function (x) { return '<button type="button" class="btn' + (x[0] === TAB ? ' primary' : '') + '" role="tab" aria-selected="' + (x[0] === TAB) + '" data-j="tab" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') +
      '<a class="btn" href="jh.html?mistakes=1">📕 這科錯題</a></div><div id="jc-body"></div></div>';
    paintTab();
  }
  function paintTab() {
    var el = document.getElementById('jc-body'); if (!el) return;
    R = null; tipHide();
    el.innerHTML = TAB === 'learn' ? learnHTML() : TAB === 'prac' ? pracHTML() : testHTML();
  }
  function setTab(v) { TAB = v; try { history.replaceState(null, '', 'jh.html?u=' + U.id + '&tab=' + v + keep); } catch (e) { } unitView(); }

  // 國二行內注釋（12-04g）：有注釋的字詞直接標在課文裡（.jc-nt，data-nt 指到 NT），滑鼠移上去／點一下／Tab 聚焦顯示小卡 #jc-tip
  var NT = [], tipEl = null, tipFor = null, tipPin = false;
  function inl(t, i) {
    var p = t.body[i], h = '', at = 0;
    JC.marks(t, i).forEach(function (m) {
      h += esc(p.slice(at, m.s)) + '<span class="jc-nt" tabindex="0" role="button" aria-expanded="false" data-nt="' + NT.length + '">' + esc(p.slice(m.s, m.e)) + '</span>';
      NT.push(m.n); at = m.e;
    });
    return h + esc(p.slice(at));
  }
  function tipShow(el, pin) {
    var n = NT[+el.getAttribute('data-nt')]; if (!n) return;
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.id = 'jc-tip'; tipEl.className = 'jc-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
    if (tipFor && tipFor !== el) { tipFor.setAttribute('aria-expanded', 'false'); tipFor.removeAttribute('aria-describedby'); }
    tipEl.innerHTML = '<b>' + esc(n.w) + '</b>' + (n.zy ? '<small>' + esc(n.zy) + '</small>' : '') + '：' + esc(n.d);
    tipEl.hidden = false; tipFor = el; tipPin = !!pin; el.setAttribute('aria-expanded', 'true'); el.setAttribute('aria-describedby', 'jc-tip');
    tipPlace();
  }
  // 放在字詞下方（下面放不下改上方），左右夾在畫面內 8px（375 寬也看得到全文）
  function tipPlace() {
    if (!tipFor || !tipEl || tipEl.hidden) return;
    tipEl.style.left = '0px'; tipEl.style.top = '0px';
    var r = tipFor.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight, w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    tipEl.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, W - w - 8)) + 'px';
    tipEl.style.top = (r.bottom + 6 + h > H - 8 && r.top - 6 - h >= 8 ? r.top - 6 - h : r.bottom + 6) + 'px';
  }
  function tipHide() { if (tipEl) tipEl.hidden = true; if (tipFor) { tipFor.setAttribute('aria-expanded', 'false'); tipFor.removeAttribute('aria-describedby'); } tipFor = null; tipPin = false; }
  var ntOf = function (e) { return e.target && e.target.closest ? e.target.closest('.jc-nt') : null; };
  document.addEventListener('pointerover', function (e) { var m = ntOf(e); if (m && e.pointerType === 'mouse' && tipFor !== m) tipShow(m, false); });
  document.addEventListener('pointerout', function (e) { var m = ntOf(e); if (m && e.pointerType === 'mouse' && tipFor === m && !tipPin && !m.contains(e.relatedTarget)) tipHide(); });
  document.addEventListener('focusin', function (e) { var m = ntOf(e); if (m && tipFor !== m) tipShow(m, false); });
  document.addEventListener('focusout', function (e) { var m = ntOf(e); if (m && tipFor === m) tipHide(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && tipFor) { tipHide(); return; }
    var m = ntOf(e); if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (tipFor === m && tipPin) tipHide(); else tipShow(m, true); }
  });
  window.addEventListener('scroll', tipPlace, true); window.addEventListener('resize', tipPlace);

  // 📖 學
  function learnHTML() {
    var u = U, t = T, h = '', INL = JC.track(u.id) === 'J2';   // 國二：注釋標在課文裡、沒有「看注釋」；國一照舊
    NT = [];
    if (copyrighted(u, t)) h += copyCard();
    if (t.pd === true && t.body) {
      var V = t.vocab || [];
      if (!INL || t.bh) h += '<div class="row wrap jc-tog">' + (INL ? '' : '<button type="button" class="btn' + (NOTES ? ' primary' : '') + '" data-j="notes" aria-pressed="' + NOTES + '">📝 看注釋</button>') + (t.bh ? '<button type="button" class="btn' + (BH ? ' primary' : '') + '" data-j="bh" aria-pressed="' + BH + '">💬 看白話</button>' : '') + '</div>';
      h += '<article class="zr-art jc-art" id="art"><h2>' + esc(t.title) + '</h2>' + t.body.map(function (p, i) {
        var ns = NOTES && !INL ? (t.notes || []).filter(function (n) { return n.p === i + 1; }).concat(V.filter(function (v) { return p.indexOf(v.w) >= 0 && !(t.notes || []).some(function (n) { return n.p === i + 1 && n.w === v.w; }); })) : [];
        return '<div class="jc-par" id="par' + (i + 1) + '"><span class="jc-no">' + (i + 1) + '</span><p>' + (INL ? inl(t, i) : esc(p)) + '</p>' +
          (BH && t.bh ? '<p class="jc-bh">' + esc(t.bh[i]) + '</p>' : '') +
          (ns.length ? '<ul class="jc-notes">' + ns.map(function (n) { return '<li><b>' + esc(n.w) + '</b>' + (n.zy ? '<small>' + esc(n.zy) + '</small>' : '') + '：' + esc(n.d) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('') + '<p class="jc-pd" id="jc-pd">' + esc(JC.TXT.pd(t.author, JC.pdWhen(t))) + '</p></article>';
    }
    if (t.about && t.about.length) h += '<section class="card"><h2>👤 ' + esc(t.author || '作者') + (t.life ? '<small class="muted">（' + esc(t.life) + '）</small>' : '') + '</h2><ul>' + t.about.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
    if (t.points && t.points.length) h += '<section class="card"><h2>⭐ 重點</h2><ul>' + t.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
    if ((t.vocab || []).length) h += '<section class="card"><h2>🔤 字詞表</h2><div class="zr-tw"><table class="jc-voc"><thead><tr><th scope="col">字詞</th><th scope="col">注音</th><th scope="col">意思</th></tr></thead><tbody>' +
      t.vocab.map(function (v) { return '<tr><td><b>' + esc(v.w) + '</b></td><td>' + esc(v.zy || '') + '</td><td>' + esc(v.d) + (v.ex ? '<br><small class="muted">例：' + esc(v.ex) + '</small>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    var G = t.guide;
    if (G) h += '<section class="card" id="jc-guide"><h2>✍️ 寫作引導</h2><h3>結構分析</h3><ol>' + (G.structure || []).map(li).join('') + '</ol><h3>寫作小提示</h3><ul>' + (G.tips || []).map(li).join('') + '</ul><h3>練習題目</h3><ul>' + (G.prompts || []).map(li).join('') +
      '</ul><h3>寫完自己檢查</h3><ul class="jc-check">' + (G.check || []).map(function (x) { return '<li><label><input type="checkbox"><span>' + esc(x) + '</span></label></li>'; }).join('') + '</ul><p class="muted">寫作不評分、不批改；勾選只在這個畫面，幫你自己檢查用。</p></section>';
    return h;
  }
  function li(x) { return '<li>' + esc(x) + '</li>'; }
  // 有版權單元：著作權固定文字＋家長貼上卡（§3-1）
  function copyCard() {
    var t = T, p = pasted(t);
    var h = '<section class="card jc-copy" id="jc-copy"><p class="jc-copyline" id="jc-copyline">©️ ' + esc(JC.TXT.copy) + '</p><h2>📄 對照課文（家長貼上）</h2>';
    if (!p) h += '<p><button type="button" class="btn primary" data-j="paste" id="jc-paste-btn">👪 家長貼上課文</button></p><p class="muted">貼上之後才會打開「對照課文練習」（克漏字・找錯字・段落排序）。</p>';
    else h += '<p id="jc-pasted">已貼上：〈' + esc(t.title) + '〉' + p.n.toLocaleString() + ' 字・只存在這台　<button type="button" class="btn" data-j="paste">✏️ 修改</button> <button type="button" class="btn danger" data-j="pdel" id="jc-pdel">🗑️ 刪除</button></p>' +
      '<p>解鎖：<a href="jh.html?u=' + U.id + '&tab=prac' + keep + '">✏️ 對照課文練習</a></p><details class="jc-pt"><summary>📖 看貼上的課文</summary><div class="zr-art">' + JC.paras(p.s).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div></details>';
    return h + '</section>';
  }

  // ✏️ 練
  function pracHTML() {
    var u = U, t = T, n = Math.min(JC.roundSize(u), JC.bank(t).length), r = JC.rec(loadZh(), u.id);
    var h = '<section id="qs" class="zr-qs"><div class="card center" id="jc-start"><p>一輪 <b>' + n + '</b> 題，答對 ' + JC.PASS + '% 以上算過關。' + (r.best != null ? '<br>目前最佳：' + r.best + '%（做過 ' + (r.n || 0) + ' 輪）' : '') + '</p><button type="button" class="btn primary big" data-j="start">✏️ 開始練習</button></div></section>';
    if (copyrighted(u, t)) {
      var p = pasted(t);
      h += '<section class="card" id="jc-gen"><h2>✏️ 對照課文練習</h2>' + (p ? '<p class="jc-copyline" id="jc-genline">' + esc(JC.TXT.gen) + '</p><p>題數：' + JC.genPaste(p.s, t.vocab).length + ' 題（不影響完成度）</p><button type="button" class="btn" data-j="gen">開始對照課文練習</button>'
        : '<p class="muted">家長在「📖 學」貼上課文後才會打開。</p>') + '</section>';
    }
    return h;
  }
  // 📝 考
  function testHTML() {
    var u = U, r = JC.rec(loadZh(), u.id);
    return '<section id="qs" class="zr-qs"><div class="card center" id="jc-start"><p>單元測驗 <b>' + Math.min(JC.TEST_N, JC.bank(T).length) + '</b> 題，全部寫完按「交卷」才看分數和解說。' + (r.test != null ? '<br>目前最高：' + r.test + ' 分' : '') + '</p><button type="button" class="btn primary big" data-j="exam">📝 開始測驗</button></div></section>' +
      '<section class="card"><h2>📝 段考模擬（' + esc(u.book.name) + '）</h2>' + mockLinks(u.book) + '</section>';
  }

  // ---------- 一輪題目（練習、測驗、段考模擬、對照課文、錯題）----------
  // R＝{mode:'prac'|'test'|'mock'|'gen'|'mk', items:[{u, t, q, id, mc, ord|st, done, right, pick}], round, sub(交卷了沒)}
  function item(u, t, q, round) {
    var it = { u: u, t: t, q: q, id: JC.qid(u.id, q.id), mc: JC.toMc(q, t), done: false, right: false };
    if (it.mc.type === 'order') it.st = QK.prep(it.mc, JC.rng(it.id + ':' + round));
    else it.ord = JC.shuffle([0, 1, 2, 3], JC.rng(it.id + ':' + round));   // 洗牌種子＝題目 id＋第幾輪（同一輪重新整理順序不變）
    return it;
  }
  var EXAM = function () { return R && (R.mode === 'test' || R.mode === 'mock'); };
  var reveal = function (it) { return it.done && (!EXAM() || R.sub); };
  function ctxHTML(c) {
    if (!c) return '';
    if (c.kind === 'psg') return '<details class="jc-ctx" open><summary>📄 ' + esc(c.title) + '</summary>' + String(c.text).split('\n').map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + (c.src ? '<small class="muted">' + esc(c.src) + '</small>' : '') + '</details>';
    return '<div class="jc-ctx">' + (c.title ? '<b>' + esc(c.title) + '</b>　' : '') + esc(c.text) + '</div>';
  }
  function cardHTML(it, i) {
    var mc = it.mc, rv = reveal(it), cls = rv ? (it.right ? ' ok' : ' no') : '', c = it.q.id.charAt(0), body;
    if (it.gone) return '<div class="zr-q" id="jq' + i + '"><div class="zr-qh"><span>第 ' + (i + 1) + ' 題</span><span>' + esc(JC.NAME[c]) + '</span></div><p class="muted">這題要在貼了課文的那台裝置重做（這台沒有貼〈' + esc(it.u.title) + '〉）。</p></div>';
    if (mc.type === 'order') body = QK.body(it.st);
    else body = '<div class="opts one">' + it.ord.map(function (oi) {
      var k = rv ? (oi === mc.a ? ' right' : oi === it.pick ? ' wrong' : '') : it.done && oi === it.pick ? ' picked' : '';
      return '<button type="button" class="opt' + k + '" data-pick="' + oi + '"' + (it.done ? ' disabled' : '') + '>' + (rv && oi === mc.a ? '✓ ' : rv && oi === it.pick ? '✗ ' : '') + esc(mc.opts[oi]) + '</button>';
    }).join('') + '</div>';
    var fb = rv ? '<div class="fb ' + (it.right ? 'ok' : 'no') + '"><div class="fbh">' + (it.right ? '答對了！🎉' : '再看一次 👀') + '</div><div>' + esc(mc.why) + QK.extra(it.st || {}) + '</div></div>' : '';
    var where = R.mode === 'mk' || R.mode === 'mock' ? '<span>〈' + esc(it.u.title) + '〉</span>' : '';
    return '<div class="zr-q' + cls + '" id="jq' + i + '" data-i="' + i + '"><div class="zr-qh"><span>第 ' + (i + 1) + ' 題</span><span>' + esc(JC.NAME[c]) + '</span>' + where + '</div>' +
      ctxHTML(mc.ctx) + '<p class="zr-qt">' + esc(mc.q) + '</p>' + body + fb + (it.old && rv ? '<p class="muted">這題你已經答對 2 次了，不算今天的題數。</p>' : '') + '</div>';
  }
  function paintRound() {
    var Q = document.getElementById('qs'); if (!Q || !R) return;
    var n = R.items.length, d = R.items.filter(function (x) { return x.done || x.gone; }).length;
    var title = { prac: '✏️ 練習', test: '📝 單元測驗', mock: '📝 段考模擬', gen: '✏️ 對照課文練習', mk: '📕 國文錯題' }[R.mode];
    Q.innerHTML = '<h2>' + title + '（' + d + ' / ' + n + '）</h2>' + (R.mode === 'gen' ? '<p class="jc-copyline" id="jc-genline">' + esc(JC.TXT.gen) + '</p>' : '') +
      (n ? R.items.map(cardHTML).join('') : '<p class="center muted" id="jc-empty">' + (R.mode === 'mk' ? '目前沒有國文錯題 🎉' : '這裡還沒有題目。') + '</p>') + '<div id="jc-res">' + resultHTML() + '</div>';
  }
  function repaint(i) { var el = document.getElementById('jq' + i); if (el) el.outerHTML = cardHTML(R.items[i], i); var h = document.querySelector('#qs h2'); if (h) h.textContent = h.textContent.replace(/（\d+ \/ /, '（' + R.items.filter(function (x) { return x.done || x.gone; }).length + ' / '); var r = document.getElementById('jc-res'); if (r) r.innerHTML = resultHTML(); }
  function allDone() { return R.items.length && R.items.every(function (x) { return x.done || x.gone; }); }
  function resultHTML() {
    if (!R || !allDone()) return '';
    var live = R.items.filter(function (x) { return !x.gone; }), g = JC.grade(live);
    if (EXAM() && !R.sub) return '<div class="card center"><p>全部寫完了，檢查好就交卷。</p><button type="button" class="btn primary big" data-j="submit" id="jc-submit">📮 交卷</button></div>';
    var again = R.mode === 'mk' ? '<a class="btn primary" href="jh.html?mistakes=1">🔁 再練一輪</a>' : R.mode === 'mock' ? '<a class="btn" href="jh.html' + (PREVIEW ? '?preview=1' : '') + '">📙 回國文</a>' : '<button type="button" class="btn" data-j="again">🔁 再做一次</button>';
    var msg = R.mode === 'mk' ? (R.grad ? '🎓 有 ' + R.grad + ' 題錯題畢業了！' : '同一題連續答對 3 次就會畢業喔！') : R.mode === 'gen' ? '對照課文練習不影響完成度。' : g.pass ? '過關了！🎉' : '答對 ' + JC.PASS + '% 以上才算過關，再試一次！';
    return '<div class="card zr-res result" id="jc-result" data-pct="' + g.pct + '"><div class="score">' + g.ok + ' / ' + g.n + '</div><p>' + (R.mode === 'test' || R.mode === 'mock' ? g.pct + ' 分' : '答對 ' + g.pct + '%') + '・' + msg + '</p><div class="btns">' + again + '</div></div>';
  }
  function finish() {
    if (R.reported || !allDone()) return;
    if (EXAM() && !R.sub) return;
    R.reported = true;
    var live = R.items.filter(function (x) { return !x.gone; }), g = JC.grade(live), now = Date.now();
    if (R.mode === 'prac') { saveZh(JC.roundDone(loadZh(), U.id, g.pct, now), 'u', U.id); coinRound('chinese:jc', g.ok, g.n); }
    if (R.mode === 'gen') coinRound('chinese:jc', g.ok, g.n);
    if (R.mode === 'test') { saveZh(JC.testDone(loadZh(), U.id, g.pct, now), 'u', U.id); coinRound('chinese:jc-test', g.ok, g.n); }
    if (R.mode === 'mock') { saveZh(JC.mockDone(loadZh(), MID, g.pct), 'm', MID); coinRound('chinese:jc-test', g.ok, g.n); }
    if (R.mode === 'mk') coinRound('chinese:mistakes', g.ok, g.n);
  }
  function answered(i, ok) {
    var it = R.items[i]; it.done = true; it.right = !!ok;
    var g = record(it, ok); if (R.mode === 'mk' && g === 'graduated') R.grad = (R.grad || 0) + 1;
    repaint(i); finish();
  }
  // 這一輪練滿 2 次就鎖（../../kids-lock.js，12-03）：練習、對照課文練習開始前問；📝 單元測驗、段考模擬、錯題不擋。路徑＝這一冊（不用載課程地圖）
  function lockPath(u) { return { id: 'jc:' + u.book.key, name: JC.bookLabel(u.book), back: { href: 'jh.html', label: '← 回國文' }, items: JC.units(CAT).filter(function (x) { return x.book === u.book; }).map(function (x) { return { key: 'jc:' + x.id, title: JC.unitNo(x) + '　' + x.title, href: 'chinese/jh/jh.html?u=' + x.id + '&tab=prac' }; }) }; }
  function locked(mode) { try { return (mode === 'prac' || mode === 'gen') && window.KidsLock && KidsLock.gate('jc:' + U.id, { path: lockPath(U), alt: [{ label: '📝 去做單元測驗', fn: function () { location.href = 'jh.html?u=' + U.id + '&tab=test' + keep; } }], retry: function () { start(mode); } }); } catch (e) { return false; } }
  function start(mode) {
    if (locked(mode)) return;
    if (!gate(function () { start(mode); })) return;
    var u = U, t = T, round = (JC.rec(loadZh(), u.id).n || 0) + 1, qs;
    if (mode === 'prac') qs = JC.pickRound(JC.bank(t), function (c) { return JC.okN(loadZh(), JC.qid(u.id, c)); }, JC.roundSize(u), u.id + ':' + round);
    else if (mode === 'test') qs = JC.shuffle(JC.bank(t), JC.rng(u.id + ':T:' + Date.now())).slice(0, JC.TEST_N);
    else { var p = pasted(t); qs = p ? JC.genPaste(p.s, t.vocab) : []; }
    R = { mode: mode, items: qs.map(function (q) { return item(u, t, q, round); }), round: round };
    paintRound(); var Q = document.getElementById('qs'); if (Q && Q.scrollIntoView) Q.scrollIntoView({ block: 'start' });
  }
  function genStart() { var g = document.getElementById('jc-gen'); if (g) g.remove(); var s = document.getElementById('qs'); if (!s) return; start('gen'); }

  // ---------- 段考模擬 ----------
  function mockOpen() {
    var m = JC.mock(CAT, MID), back = '<a class="btn" href="jh.html' + (PREVIEW ? '?preview=1' : '') + '">← 國文</a>';
    if (!m) { box.innerHTML = '<div class="zr-wrap">' + top('找不到這份段考模擬', back) + '</div>'; return; }
    if (!open_(m.book)) { notOpen(m.book); return; }
    var us = m.units.map(function (id) { return JC.unit(CAT, id); }).filter(Boolean);
    document.title = '段考模擬｜國文｜小朋友學習站';
    Promise.all(us.map(function (u) { return loadText(u.tid); })).then(function (ts) {
      var pairs = us.map(function (u, i) { return { u: u, t: ts[i] }; }).filter(function (x) { return x.t; }), best = loadZh().m[MID];
      box.innerHTML = '<div class="zr-wrap">' + top('📝 段考模擬 ' + MID.slice(-1) + '（' + esc(m.book.name) + '）', back) + '<p class="jc-sub">範圍：' + us.map(function (u) { return '〈' + esc(u.title) + '〉'; }).join('') + (pairs.length < us.length ? '（還沒做好的課先跳過）' : '') + '</p>' +
        '<section id="qs" class="zr-qs"><div class="card center" id="jc-start"><p>從範圍各課輪流抽 <b>' + JC.MOCK_N + '</b> 題（不出對照課文題），寫完交卷才看分數。' + (best != null ? '<br>目前最高：' + best + ' 分' : '') + '</p><button type="button" class="btn primary big" data-j="mock">📝 開始</button></div></section></div>';
      R = null; mockOpen.pairs = pairs;
    });
  }
  function mockStart() {
    if (!gate(mockStart)) return;
    var pk = JC.pickMock(mockOpen.pairs || [], JC.MOCK_N, MID + ':' + Date.now());
    R = { mode: 'mock', items: pk.map(function (x) { return item(x.u, x.t, x.q, 1); }), round: 1 };
    paintRound();
  }

  // ---------- 錯題重練 ----------
  function mkOpen() {
    document.title = '國文錯題｜小朋友學習站';
    var back = '<a class="btn" href="jh.html' + (PREVIEW ? '?preview=1' : '') + '">← 國文</a>', L = [];
    try { L = KidsMistakes.list('chinese').filter(function (e) { var q = e.p && JC.parseQid(e.id), u = q && JC.unit(CAT, q.u); return u && open_(u.book); }); } catch (e) { }   // 還沒開放的冊不出題
    var kg = KG(), v = kg ? kg.view() : '', tOf = function (e) { return JC.track(JC.parseQid(e.id).u); };
    if (/^J[1-3]$/.test(TF)) L = L.filter(function (e) { return tOf(e) === TF; });
    else if (kg && kg.only && kg.entries('chinese', kg.view()).length) L = kg.only(L, tOf, { subject: 'chinese' });   // 🏝️ 沒帶 &t=、目前的島有國文：只出這座島的（同錯題本的國文組）；停在五六年級島直接開＝照舊全出、目前檢視排前面
    else if (v) L = L.filter(function (e) { return tOf(e) === v; }).concat(L.filter(function (e) { return tOf(e) !== v; }));   // 舊宿主（沒有 only）：目前檢視排前面（穩定）
    L = L.slice(0, 30);
    var us = L.map(function (e) { return JC.unit(CAT, JC.parseQid(e.id).u); }), tids = us.filter(Boolean).map(function (u) { return u.tid; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    Promise.all(tids.map(loadText)).then(function () {
      var items = [];
      L.forEach(function (e, k) {
        var u = us[k], t = u && JC.T[u.tid], p = JC.parseQid(e.id); if (!t) return;
        var q;
        if (/[pto]/.test(p.t)) { var s = pasted(t); q = s ? JC.genPaste(s.s, t.vocab).filter(function (x) { return x.id === p.code; })[0] : null; if (!q) { items.push({ u: u, t: t, q: { id: p.code }, id: e.id, gone: true }); return; } }
        else q = JC.qOf(t, p.code);
        if (q) { var it = item(u, t, q, 'mk' + Date.now()); items.push(it); }
      });
      R = { mode: 'mk', items: items, round: 1, grad: 0 };
      box.innerHTML = '<div class="zr-wrap">' + top('📕 國文錯題', back) + '<p class="muted">答錯的題目會來這裡；同一題連續答對 3 次就畢業。</p><section id="qs" class="zr-qs"></section></div>';
      paintRound();
    });
  }

  // ---------- 家長密碼＋貼上視窗（§3-1：貼上、修改、刪除都要家長密碼） ----------
  function modal(html, bind) {
    var old = document.getElementById('jc-modal'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'jc-modal'; d.id = 'jc-modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="card">' + html + '</div>'; document.body.appendChild(d); if (bind) bind(d);
    return d;
  }
  function close() { var d = document.getElementById('jc-modal'); if (d) d.remove(); }
  function pinThen(fn) {
    var PIN = window.KSParentPin;
    if (pinAt && Date.now() - pinAt < 10 * 60000) { fn(); return; }   // 這一頁 10 分鐘內驗過就不再問（只在記憶體）
    if (!PIN) { modal('<p>家長密碼功能沒有載入，請重新整理再試。</p><div class="row"><button type="button" class="btn" data-j="close">關閉</button></div>'); return; }
    if (!PIN.isSet()) {
      modal('<h2>🔒 先設定家長密碼</h2><p>貼上課文要家長密碼。先設定一組（4–6 位數字），全站共用。</p><div id="jc-pinset">' + PIN.cardHtml() + '</div><div class="row"><button type="button" class="btn" data-j="close">取消</button></div>', function () { PIN.bindCard(function () { close(); pinThen(fn); }); });
      return;
    }
    modal('<h2>🔒 家長密碼</h2><p>這一步要請爸爸媽媽輸入家長密碼。</p><div class="row"><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" class="code-in" id="jc-pin" aria-label="家長密碼"><button type="button" class="btn primary" data-j="pinok" id="jc-pinok">確定</button><button type="button" class="btn" data-j="close">取消</button></div><p class="zr-msg" id="jc-pinmsg" aria-live="polite"></p>',
      function (d) { var go = function () { if (PIN.verify(d.querySelector('#jc-pin').value.trim())) { pinAt = Date.now(); close(); fn(); } else { d.querySelector('#jc-pin').value = ''; d.querySelector('#jc-pinmsg').textContent = '家長密碼不對（錯 5 次會鎖 15 分鐘）。'; } }; d.querySelector('#jc-pinok').onclick = go; d.querySelector('#jc-pin').onkeydown = function (e) { if (e.key === 'Enter') go(); }; setTimeout(function () { d.querySelector('#jc-pin').focus(); }, 0); });
  }
  function pasteBox() {
    var t = T, p = pasted(t);
    modal('<h2>📄 貼上〈' + esc(t.title) + '〉課文</h2><p class="jc-copyline" id="jc-pastehint">' + esc(JC.TXT.paste) + '</p>' +
      '<div data-paste-ok><textarea id="jc-ta" class="jc-ta" aria-label="課文（一段一行）" placeholder="一段一行；上限 12,000 字">' + esc(p ? p.s : '') + '</textarea></div>' +
      '<p class="row"><span id="jc-cnt">字數 0／12,000</span></p><p class="zr-msg" id="jc-pmsg" aria-live="polite"></p><div class="row"><button type="button" class="btn" data-j="close">取消</button><button type="button" class="btn primary" data-j="psave" id="jc-psave">存在這台</button></div>',
      function (d) { var ta = d.querySelector('#jc-ta'), cnt = function () { d.querySelector('#jc-cnt').textContent = '字數 ' + PT.count(PT.clean(ta.value)).toLocaleString() + '／12,000'; }; ta.oninput = cnt; cnt(); });
  }
  function pasteSave() {
    var ta = document.getElementById('jc-ta'), r = PT.save(T.id, ta ? ta.value : '');
    if (!r.ok) { document.getElementById('jc-pmsg').textContent = r.reason; return; }
    close(); unitView();
  }
  function delBox() {
    modal('<h2>🗑️ 刪除貼上的課文</h2><p>要刪除這台上的〈' + esc(T.title) + '〉課文嗎？刪除後要重新貼上，對照課文練習會再鎖起來（已經答對的紀錄不受影響）。</p><div class="row"><button type="button" class="btn" data-j="close">取消</button><button type="button" class="btn danger" data-j="pdelok" id="jc-pdelok">確定刪除</button></div>');
  }

  // ---------- 事件 ----------
  document.addEventListener('click', function (e) {
    var t = e.target, pk = t.closest && t.closest('[data-pick]'), qk = t.closest && t.closest('[data-qk]'), j = t.closest && t.closest('[data-j]'), nt = ntOf(e);
    if (nt) { if (tipFor === nt && tipPin) tipHide(); else tipShow(nt, true); return; }   // 點一下顯示（iPad／手機沒有 hover）、再點一下關
    if (tipFor) tipHide();   // 點別處關
    if ((pk || qk) && R) {
      var card = (pk || qk).closest('.zr-q'), i = +card.getAttribute('data-i'), it = R.items[i]; if (!it || it.done) return;
      if (pk) { it.pick = +pk.getAttribute('data-pick'); answered(i, it.pick === it.mc.a); return; }
      var r = QK.act(it.st, qk.getAttribute('data-qk'), qk.getAttribute('data-v'));
      if (r.result != null) answered(i, r.result); else if (r.render) repaint(i);
      return;
    }
    if (!j || j.disabled) return;
    var a = j.getAttribute('data-j');
    if (a === 'tab') setTab(j.getAttribute('data-v'));
    else if (a === 'notes') { NOTES = !NOTES; paintTab(); }
    else if (a === 'bh') { BH = !BH; paintTab(); }
    else if (a === 'start' || a === 'again') start(R && R.mode === 'test' ? 'test' : R && R.mode === 'gen' ? 'gen' : TAB === 'test' ? 'test' : 'prac');
    else if (a === 'exam') start('test');
    else if (a === 'gen') genStart();
    else if (a === 'mock') mockStart();
    else if (a === 'submit') { R.sub = true; paintRound(); finish(); }
    else if (a === 'paste') pinThen(pasteBox);
    else if (a === 'psave') pasteSave();
    else if (a === 'pdel') pinThen(delBox);
    else if (a === 'pdelok') { PT.del(T.id); close(); unitView(); }
    else if (a === 'close') close();
  });
  window.addEventListener('kids-grade-changed', function () { if (!UID && !MID && !MK) listView(); });

  window.JCPage = { state: function () { return R; }, unit: function () { return U; }, text: function () { return T; } };   // 測試用
  if (MK) mkOpen(); else if (MID) mockOpen(); else if (UID) unitOpen(); else listView();
})();
