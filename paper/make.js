/* paper/make.js — 📝 我要出考卷：出卷設定頁（家長用，12-16）。出卷、配分、存檔都在 paper-core.js（KidsPaper），這支只管畫面。
   門禁：同 app.js pGate 用 KSParentPin.verify；解鎖只在這一頁的記憶體（重新整理、從作答頁按上一頁回來都要重新輸入）。沒設過家長密碼＝請先到家長區設定。
     12-16b：從解鎖中的家長區按「📝 開始出考卷」→ app.js 放一張 sessionStorage kids_parent_pass（時間戳，1 分鐘內有效），這頁載入就刪掉、有效就直接打開；直接開網址、票過期、bfcache 還原（重新整理時票已用掉）照舊要密碼。
   流程：年級（預設主年級）→ 科目（只列這個年級有題庫的；地理在社會底下當一冊）→ 範圍（冊／單元，🔒 家長鎖住的照列、預設不勾）
     → 含延伸題（預設關）、題型（只列這一科有題目的；只能列印的標出來）、弱點卷 → 產生 → 預覽摘要 → 列印／答案卷／聽力／線上作答／換一份／複製連結。
   出過的卷：KidsPaper.store（kids_papers，最近 10 份、只在這台）；這支不新增任何 key。
   連結：列印、答案卷、聽力開新分頁（這頁留著）；線上作答在同一個分頁打開；孩子按上一頁回來時，瀏覽器從 bfcache 還原的已解鎖頁面會重新整理（pageshow persisted），回到家長密碼。 */
(function () {
  'use strict';
  var W = window, d = document, KP = W.KidsPaper, EX = W.KidsExam, KG = W.KidsGrades, app = d.getElementById('pm-app');
  if (!app || !KP || !EX) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s) { return app.querySelector(s); }, $$ = function (s) { return [].slice.call(app.querySelectorAll(s)); };
  var SUBJ = [['chinese', '國語', '📖'], ['math', '數學', '🔢'], ['english', '英文', '🔤'], ['social', '社會', '🌏'], ['science', '自然', '🔬']];
  var ISL = (KG && KG.ISLANDS && KG.ISLANDS.filter(function (x) { return KG.TRACKS.indexOf(x.track) >= 0; })) || [{ id: 'g5', name: '五六年級島', icon: '🌴' }];
  var islName = function (id) { var x = ISL.filter(function (i) { return i.id === id; })[0]; return x ? x.icon + ' ' + x.name : id; };
  var subjName = function (k, isl) { return k === 'chinese' ? (isl === 'g5' ? '國語' : '國文') : (SUBJ.filter(function (s) { return s[0] === k; })[0] || [k, k])[1]; };
  var S = { isl: KG && KG.mainIsland ? KG.mainIsland() : 'g5', subj: null, R: null, sc: [], on: {}, off: {}, ext: false, weak: false, tok: 0, otok: 0, saveFail: false, ready: false, bad: false, paper: null, cfg: null, msg: '' };
  if (!ISL.some(function (i) { return i.id === S.isl; })) S.isl = ISL[0].id;
  var cnt = {};   // 每個單元各題型幾題（avail 一次算一個單元，快取起來；key＋'|'＋ext）

  // ---------- 門禁 ----------
  var PASS = 'kids_parent_pass';
  function gate() {
    var P = W.KSParentPin, tk = 0;
    try { tk = +sessionStorage.getItem(PASS) || 0; sessionStorage.removeItem(PASS); } catch (e) { }   // 家長區的票：載入就用掉，只能用一次
    if (P && P.isSet() && tk <= Date.now() && Date.now() - tk < 60000) { open(); return; }
    if (!P || !P.isSet()) {
      app.innerHTML = '<section class="card pm-gate" id="pmGate"><h2>🔒 先設定家長密碼</h2><p>出考卷是家長功能。請先到家長區設定家長密碼，再從家長區的「📝 我要出考卷」進來。</p><p><a class="btn primary" href="../index.html#parent">到家長區設定 ›</a></p></section>';
      return;
    }
    app.innerHTML = '<section class="card pm-gate" id="pmGate"><h2>🔒 請輸入家長密碼</h2><p class="muted">出考卷是家長功能，先輸入家長密碼。</p>'
      + '<div class="row wrap"><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" class="code-in" id="pmPin" placeholder="家長密碼" aria-label="家長密碼"><button type="button" class="btn primary" id="pmGo">打開</button></div>'
      + '<p class="muted" id="pmMsg" role="status" aria-live="polite"></p><p class="muted">忘記家長密碼？到 <a href="../index.html#parent">家長區</a> 用帳號密碼重設。</p></section>';
    $('#pmGo').onclick = function () {
      var v = $('#pmPin');
      if (P.verify(v.value.trim())) { open(); return; }
      $('#pmMsg').textContent = P.lockLeft() ? '家長密碼錯太多次，15 分鐘後再試' : '密碼不對，再試一次'; v.value = '';
    };
    $('#pmPin').onkeydown = function (e) { if (e.key === 'Enter') $('#pmGo').click(); };
  }
  function open() {
    S.unlocked = true;
    app.addEventListener('click', onClick); app.addEventListener('change', onChange);
    setIsl(S.isl);
  }

  // ---------- 年級、科目、範圍 ----------
  function ranges(isl) {
    var KC = W.KidsCompletion, KL = W.KidsLock, KD = W.KidsDone;
    return EX.ranges(KC ? KC.catalog(KD ? KD.data() : { textbook: W.DATA_TEXTBOOK || [] }) : [], KG && KG.only ? KG.only : null, isl, KL && KL.isLocked ? function (k) { return KL.isLocked(k); } : null);
  }
  function subjs() { return SUBJ.filter(function (s) { return KP.scope(S.R, s[0]).length; }); }
  function setIsl(isl) {
    S.isl = isl; S.R = ranges(isl);
    var ss = subjs();
    setSubj(ss.some(function (s) { return s[0] === S.subj; }) ? S.subj : ss.length ? ss[0][0] : null);
  }
  function allKeys() { return [].concat.apply([], S.sc.map(function (b) { return b.units.map(function (u) { return u.key; }); })); }
  function picked() { return allKeys().filter(function (k) { return S.on[k]; }); }
  // 換科：範圍照 scope 預設（沒鎖的都勾、鎖住的不勾）、題型全勾；這一科的題庫全部載進來（才知道有哪些題型）
  function setSubj(k) {
    S.subj = k; S.sc = k ? KP.scope(S.R, k) : []; S.on = {}; S.off = {}; S.ready = !k; S.bad = false;
    S.sc.forEach(function (b) { b.units.forEach(function (u) { if (u.on) S.on[u.key] = 1; }); });
    var t = ++S.tok;
    render();
    if (!k) return;
    EX.loadFor(allKeys().map(KP.unitOf).filter(Boolean), '../').then(function () {
      if (t !== S.tok) return;
      S.ready = true; S.bad = EX.loadBad(); render();
    });
  }
  function av(keys) {
    var out = {}; KP.CATS.forEach(function (c) { out[c] = 0; });
    keys.forEach(function (k) { var ck = k + '|' + (S.ext ? 1 : 0), a = cnt[ck] || (cnt[ck] = KP.avail(W, [k], { ext: S.ext })); KP.CATS.forEach(function (c) { out[c] += a[c] || 0; }); });
    return out;
  }
  function catsShown() { var a = av(allKeys()); return KP.CATS.filter(function (c) { return a[c] > 0; }); }
  function catsOn() { return catsShown().filter(function (c) { return !S.off[c]; }); }

  // ---------- 畫面：設定 ----------
  var box = function (attr, on, label, cls) { return '<label class="pm-chk' + (cls ? ' ' + cls : '') + '"><input type="checkbox" ' + attr + (on ? ' checked' : '') + '> <span>' + label + '</span></label>'; };
  function render() {
    if (S.paper) return preview();
    var ss = subjs(), keys = allKeys(), n = picked().length, lk = S.sc.some(function (b) { return b.units.some(function (u) { return u.locked; }); });
    var h = '<header class="ex-head"><h1>📝 我要出考卷</h1><p class="muted">選年級、科目、範圍和題型，題數自動配好，總分 100 分。可以印出來寫，也可以讓孩子在網站上寫。</p></header>';
    h += '<section class="card" id="pmGrade"><h2>1. 年級</h2><div class="pm-seg" role="radiogroup" aria-label="年級">' + ISL.map(function (i) { return '<label class="pm-pill"><input type="radio" name="pmIsl" value="' + esc(i.id) + '"' + (i.id === S.isl ? ' checked' : '') + '> <span>' + esc(i.icon + ' ' + i.name) + '</span></label>'; }).join('') + '</div></section>';
    h += '<section class="card" id="pmSubj"><h2>2. 科目</h2>' + (ss.length ? '<div class="pm-seg" role="radiogroup" aria-label="科目">' + ss.map(function (s) { return '<label class="pm-pill"><input type="radio" name="pmSubj" value="' + s[0] + '"' + (s[0] === S.subj ? ' checked' : '') + '> <span>' + s[2] + ' ' + esc(subjName(s[0], S.isl)) + '</span></label>'; }).join('') + '</div>' : '<p class="muted">這個年級還沒有可以出卷的科目。</p>') + '</section>';
    if (S.subj) {
      h += '<section class="card" id="pmScope"><h2>3. 範圍 <small class="pm-cnt" id="pmCnt">已選 ' + n + ' / ' + keys.length + ' 個單元</small></h2>'
        + '<div class="row wrap pm-tools"><button type="button" class="btn sm" id="pmAll">全選</button><button type="button" class="btn sm" id="pmNone">清除</button></div>'
        + (lk ? '<p class="muted">🔒＝家長在「年級與範圍」鎖住的單元，預設不勾；要考也可以勾。「全選」不會勾鎖住的。</p>' : '')
        + S.sc.map(function (b, bi) {   // 地理的冊名是「臺灣篇」這種，legend 前面標「地理・」
          var open = b.units.filter(function (u) { return !u.locked; }), full = open.length > 0 && open.every(function (u) { return S.on[u.key]; });
          return '<fieldset class="pm-book"><legend>' + esc((b.units[0].kind === 'geo' ? '地理・' : '') + b.name) + '</legend>' + box('data-book="' + bi + '"' + (open.length ? '' : ' disabled'), full, '全選本冊', 'pm-all')
            + '<div class="pm-units">' + b.units.map(function (u) { return '<label class="pm-u' + (u.locked ? ' pm-lk' : '') + '"><input type="checkbox" data-k="' + esc(u.key) + '"' + (S.on[u.key] ? ' checked' : '') + '> <span>' + esc(u.title) + '</span>' + (u.locked ? ' <small class="pm-lkb">🔒 家長鎖住</small>' : '') + '</label>'; }).join('') + '</div></fieldset>';
        }).join('') + '</section>';
      h += '<section class="card" id="pmOpt"><h2>4. 題型</h2>' + opts() + '</section>';
      h += '<div class="pm-gobar"><p class="pm-need" id="pmNeed" role="status" aria-live="polite">' + esc(S.msg) + '</p><button type="button" class="btn primary big" id="pmMake"' + (S.ready && !S.bad ? '' : ' disabled') + '>📝 產生考卷</button></div>';
    }
    h += recent();
    var y = W.scrollY, els = function () { return $$('input,button,a'); }, i = els().indexOf(d.activeElement);
    app.innerHTML = h;
    if (i >= 0 && els()[i]) els()[i].focus({ preventScroll: true });
    W.scrollTo(0, y);
  }
  function opts() {
    if (!S.ready) return '<p class="muted" id="pmLoading">載入題庫中…</p>';
    if (S.bad) return '<p class="pm-err" role="alert">題庫載不完整，可能是網路斷了。請重新整理這一頁再試。</p>';
    var shown = catsShown(), a = av(picked());
    return box('id="pmExt"', S.ext, '含延伸題 <small class="muted">（預設不出；只有數學有延伸題）</small>')
      + '<div class="pm-cats">' + shown.map(function (c) {
        var po = KP.OFFLINE[c] ? '<small class="pm-po">只能列印</small>' : c === 'write' && S.subj === 'english' ? '<small class="pm-po">寫作題只能列印</small>' : '';
        return '<label class="pm-cat' + (a[c] ? '' : ' pm-zero') + '"><input type="checkbox" data-cat="' + c + '"' + (S.off[c] ? '' : ' checked') + '> <span><b>' + esc(KP.CAT_NAME[c]) + '</b>' + po + '<small class="pm-n">範圍內 ' + a[c] + ' 題</small></span></label>';
      }).join('') + '</div>'
      + box('id="pmWeak"', S.weak, '🎯 弱點卷（依錯題本出題）') + '<p class="muted pm-note">弱點卷：一半出錯題本裡還沒學會的原題，一半出同單元的新題；錯題不夠就全部用新題補。</p>'
      + '<p class="muted pm-note">題數自動配：約 ' + (KP.N_DEF[S.subj] || 30) + ' 題（約 40 分鐘）' + (S.subj === 'english' ? '，有勾聽力時聽力 ' + KP.LISTEN_N + ' 題' : '') + '；範圍裡題目不夠就少出，預覽會寫實際題數。</p>';
  }

  // ---------- 畫面：最近 10 份 ----------
  var ymdhm = function (t) { var x = new Date(t), p = function (n) { return ('0' + n).slice(-2); }; return x.getFullYear() + '/' + p(x.getMonth() + 1) + '/' + p(x.getDate()) + ' ' + p(x.getHours()) + ':' + p(x.getMinutes()); };
  var nQ = function (p) { return p.sections.reduce(function (n, s) { return n + s.count; }, 0); };
  function recent() {
    var L = KP.store.list().filter(KP.mine);
    return '<section class="card" id="pmRecent"><h2>🗂️ 最近出的考卷 <small class="pm-cnt">只存在這台裝置，最多 ' + KP.store.MAX + ' 份</small></h2>'
      + (L.length ? '<ul class="pm-list">' + L.map(function (p) {
        return '<li class="pm-li"><div class="pm-lt"><b>' + esc(p.title) + '</b><small>' + esc(islName(p.isl) + '・' + subjName(p.subj, p.isl) + '・' + nQ(p) + ' 題・' + ymdhm(p.created)) + '</small></div>'
          + '<div class="pm-lb"><button type="button" class="btn sm" data-open="' + esc(p.id) + '">打開</button><button type="button" class="btn sm danger" data-del="' + esc(p.id) + '">刪除</button></div></li>';
      }).join('') + '</ul>' : '<p class="muted">還沒出過考卷。</p>')
      + '<p class="muted">換一台裝置要用，請用「🔗 複製連結」把卷子傳過去。</p></section>';
  }

  // ---------- 畫面：預覽 ----------
  function links(p) { var e = KP.encode(p); return { print: 'print.html#p=' + e, answer: 'print.html#p=' + e + '&answer=1', listen: 'listen.html#p=' + e, take: 'take.html#p=' + e }; }
  function preview() {
    var p = S.paper, L = links(p), R = KP.resolve(W, p), total = nQ(p), sum = p.sections.reduce(function (n, s) { return n + s.max; }, 0);
    var skip = (p.onlineSkip || []).map(function (c) { return '「' + KP.CAT_NAME[c] + '」'; }), off = 0;
    R.sections.forEach(function (s) { if ((p.onlineSkip || []).indexOf(s.cat) < 0) s.items.forEach(function (q) { if (q.off) off++; }); });
    var warn = (p.warn || []).slice(); if (R.missing) warn.push('有 ' + R.missing + ' 題在題庫裡找不到了（題庫更新過），印出來和線上作答都會少這幾題。');
    var h = '<section class="card pm-prev" id="pmPrev"><h2>' + esc(p.title) + '</h2><p class="muted">' + esc(islName(p.isl) + '・' + subjName(p.subj, p.isl) + '・共 ' + total + ' 題・' + ymdhm(p.created)) + '</p>'
      + '<div class="tblwrap"><table class="pm-t"><thead><tr><th>大題</th><th>題數</th><th>配分</th></tr></thead><tbody>'
      + p.sections.map(function (s) { return '<tr><td>' + esc(s.title) + (KP.OFFLINE[s.cat] ? ' <small class="pm-po">只能列印</small>' : '') + '</td><td>' + s.count + ' 題</td><td>每題 ' + s.pts + ' 分' + (s.extra ? '（最後 ' + s.extra + ' 題 ' + (s.pts + 1) + ' 分）' : '') + '，共 ' + s.max + ' 分</td></tr>'; }).join('')
      + '</tbody><tfoot><tr><th>合計</th><th>' + total + ' 題</th><th id="pmSum">' + sum + ' 分</th></tr></tfoot></table></div>'
      + (p.weakInfo ? '<p class="pm-weak" id="pmWeakInfo">🎯 弱點卷：錯題本的原題 <b>' + p.weakInfo.fromMistakes + '</b> 題、新題 <b>' + p.weakInfo.fresh + '</b> 題。</p>' : '')
      + (S.saveFail ? '<p class="pm-err" id="pmNoSave" role="alert">這台存不下，請用「🔗 複製連結」保存這份卷子。</p>' : '')
      + (warn.length ? '<ul class="pm-warn" id="pmWarn">' + warn.map(function (w) { return '<li>⚠️ ' + esc(w) + '</li>'; }).join('') + '</ul>' : '')
      + (skip.length || off ? '<p class="pm-skip" id="pmSkip">✏️ 線上作答會略過' + (skip.length ? '只能列印的' + skip.join('') : '') + (skip.length && off ? '，還有' : '') + (off ? '寫作題 ' + off + ' 題' : '') + '（印出來的考卷照樣有）。</p>' : '')
      + (total ? '<div class="pm-acts">'
        + '<a class="btn primary" id="pmPrint" href="' + esc(L.print) + '" target="_blank" rel="noopener">🖨 列印考卷</a>'
        + '<a class="btn" id="pmAnswer" href="' + esc(L.answer) + '" target="_blank" rel="noopener">🖨 列印答案卷</a>'
        + (p.listen ? '<a class="btn" id="pmListen" href="' + esc(L.listen) + '" target="_blank" rel="noopener">🔊 聽力播放頁</a>' : '')
        + '<a class="btn" id="pmTake" href="' + esc(L.take) + '">✏️ 讓孩子線上寫</a>'
        + '<button type="button" class="btn" id="pmAgain">🔄 換一份</button>'
        + '<button type="button" class="btn" id="pmCopy" data-copy-ok>🔗 複製連結</button></div>'
        + '<p class="muted pm-cmsg" id="pmCmsg" role="status" aria-live="polite" data-copy-ok></p>' : '')
      + '<p class="muted">「讓孩子線上寫」會在這個分頁打開作答頁；「複製連結」是作答連結，傳到孩子的裝置打開就能寫。</p>'
      + '<div class="row wrap"><button type="button" class="btn" id="pmEdit">← 改設定</button></div></section>';
    app.innerHTML = h + recent();
    W.scrollTo(0, 0);
  }

  // ---------- 動作 ----------
  var newSeed = function () { return Date.now().toString(36) + Math.floor(Math.random() * 1679616).toString(36); };
  function make(cfg) {
    var p = KP.make(W, Object.assign({}, cfg, { seed: newSeed() }));
    if (!nQ(p)) { S.msg = '這個範圍和題型組合抽不到題目，請多選幾個單元或題型。'; return render(); }   // 空卷不存、不給連結（decode 也解不回空卷）
    S.saveFail = !KP.store.save(p); S.cfg = cfg; S.paper = p; S.msg = ''; render();
  }
  function go() {
    var keys = picked(), cats = catsOn();
    S.msg = !keys.length ? '先勾選範圍（至少一個單元）。' : !cats.length ? '先勾題型（至少一種）。' : '';
    if (S.msg) { var m = $('#pmNeed'); if (m) m.textContent = S.msg; return; }
    make({ isl: S.isl, subj: S.subj, units: keys, cats: cats, ext: S.ext, weak: S.weak ? { on: true } : null });
  }
  // 打開存著的卷：要先載那些單元的題庫（預覽要 resolve 算線上略過幾題）；換一份＝同樣的單元、題型重出
  function openSaved(id) {
    var p = KP.store.get(id); if (!p) return render();
    var keys = []; p.sections.forEach(function (s) { s.qs.forEach(function (q) { if (keys.indexOf(q[0]) < 0) keys.push(q[0]); }); });
    var t = ++S.otok;   // 自己的序號：不動 S.tok，換科那次的題庫載入照樣收尾
    app.insertAdjacentHTML('afterbegin', '<p class="center muted" id="pmLoading">載入中…</p>');
    EX.loadFor(keys.map(KP.unitOf).filter(Boolean), '../').then(function () {
      if (t !== S.otok) return;
      S.saveFail = false;
      S.cfg = { isl: p.isl, subj: p.subj, units: keys, cats: p.sections.map(function (s) { return s.cat; }), ext: !!p.ext, weak: p.weakInfo ? { on: true } : null };
      S.paper = p; render();
    });
  }
  function copy() {
    var url = new URL(links(S.paper).take, location.href).href, say = function (t) { var m = $('#pmCmsg'); if (m) m.textContent = t; };
    var legacy = function () {
      var ta = d.createElement('textarea'), ok = false;
      ta.value = url; ta.setAttribute('readonly', ''); ta.setAttribute('data-copy-ok', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      d.body.appendChild(ta); ta.select();
      try { ok = d.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      say(ok ? '已複製作答連結 ✓' : '沒辦法自動複製，請長按複製這個網址：' + url);
    };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(function () { say('已複製作答連結 ✓'); }, legacy); return; } } catch (e) { }
    legacy();
  }
  function onClick(e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || b.disabled) return;
    var id = b.id;
    if (id === 'pmAll') { S.sc.forEach(function (x) { x.units.forEach(function (u) { if (!u.locked) S.on[u.key] = 1; }); }); render(); }
    else if (id === 'pmNone') { S.on = {}; render(); }
    else if (id === 'pmMake') go();
    else if (id === 'pmAgain') make(S.cfg);
    else if (id === 'pmCopy') copy();
    else if (id === 'pmEdit') { S.paper = null; S.otok++; if (S.cfg && (S.cfg.isl !== S.isl || S.cfg.subj !== S.subj)) { S.subj = S.cfg.subj; setIsl(S.cfg.isl); } else render(); }
    else if (b.hasAttribute('data-open')) openSaved(b.getAttribute('data-open'));
    else if (b.hasAttribute('data-del')) {
      var p = KP.store.get(b.getAttribute('data-del'));
      if (p && W.confirm('刪除「' + p.title + '」（' + ymdhm(p.created) + '）？\n刪了就不能從這裡再打開；已經印出來的紙本不受影響。')) { KP.store.remove(p.id); if (S.paper && S.paper.id === p.id) S.paper = null; render(); }
    }
  }
  function onChange(e) {
    var t = e.target; if (!t || t.tagName !== 'INPUT') return;
    if (t.name === 'pmIsl') return setIsl(t.value);
    if (t.name === 'pmSubj') return setSubj(t.value);
    if (t.hasAttribute('data-k')) { if (t.checked) S.on[t.getAttribute('data-k')] = 1; else delete S.on[t.getAttribute('data-k')]; }
    else if (t.hasAttribute('data-book')) S.sc[+t.getAttribute('data-book')].units.forEach(function (u) { if (!t.checked) delete S.on[u.key]; else if (!u.locked) S.on[u.key] = 1; });
    else if (t.hasAttribute('data-cat')) { if (t.checked) delete S.off[t.getAttribute('data-cat')]; else S.off[t.getAttribute('data-cat')] = 1; }
    else if (t.id === 'pmExt') S.ext = t.checked;
    else if (t.id === 'pmWeak') S.weak = t.checked;
    else return;
    S.msg = ''; render();
  }

  W.addEventListener('pageshow', function (e) { if (e.persisted && S.unlocked) location.reload(); });   // 從作答頁按上一頁：bfcache 還原的是解鎖狀態 → 重新整理鎖回去
  W.PaperMake = { get state() { return S; } };   // 測試用（test/paper-make-browser.js）
  gate();
})();
