/* exam.js — 📝 段考複習（12-10b，Yoda：「我點選段考複習模式的時候，你再列出所有範圍讓我點選，然後再出題」）。
   流程：選範圍（目前這座島的 科 → 冊 → 單元，勾選；全選本冊／全選本科）→ 題數 20／30／40、限時（每題 1 分鐘，可關）→ 作答 → 交卷（總分、各單元答對率、最弱 3 個單元＋去練連結）。
   題目一律用各科現有的題庫與出題引擎（不另寫題）：數學 math/grade.js（MG.bank）、英文 engine.js（課本題 tb:）、社會自然五六年級 mindmap/exam.js（MMExam.unitPaper）、
     國一自然 同上＋sgen.js、國一社會 social7（S7 單元測驗＋練習）、地理 geo/geo.js（Geo.unit）、國文 chinese/jh/jh-core.js（JC.bank＋toMc）、五六年級國語 chinese/g5/data（語文能力 7 單元，不分版本；2026-12-13，專門給段考複習用的題庫，不在課程地圖、不算完成率）。
   延伸題（數學 q.ext；社會自然在 mindmap/exam.js 已排掉）不出。只出畫面上一格就能答的題：選擇、是非、數字填答（數學分數格）、英文打字；聽力、重組、配對、地圖、圖表、題組、列舉、點格子不出（那些在各科單元頁練）。五年級國語有短文的題例外：短文放在題目旁邊，同一篇的題一起抽、排在一起。
   範圍＝課程地圖（KidsCompletion.catalog）的單元，經 KidsGrades.only 只留這座島；被章節鎖鎖住的（KidsLock.isLocked）照列、標「🔒 家長鎖住」、預設不勾。exam.html?u=<單元key>＝只勾那個單元（五年級國語「去練這個單元」用；這樣進來的不存成上次選的範圍）。
   抽題：題數平均分給勾選的單元（各單元差最多 1 題；題庫不夠的單元少出、差額分給別的單元）→ 排順序時不連續出同一個單元（plan、arrange，純函式）。
   紀錄：不算每日清單、不給學習幣、不記單元完成／做過幾次、成績不存；只記錯題（各科現有格式：KidsMistakes.record／英文 ke_mistakes，同 app.js），島＝題目 id 本來就帶（KidsGrades.trackOf），沒有新同步欄位。
   本機：上次選的範圍 kids_exam_pick（只在這台、不同步；不在同步範圍裡）；第一次打開＝都不勾（12-13）。
   作答中、交卷後的成績存 sessionStorage kids_exam_paper（這個分頁、不同步，12-13）：只存題目 id、選項順序、作答、結束時間；重新整理、返回時從題庫重組（pack／unpack），找不到的題丟掉。
   卷子記著是哪個帳號的（who）：換帳號＝丟掉，登出＝先收著、同一個帳號登入才接得上。交過的卷子 id 記在 localStorage kids_exam_sent（最多 50 份、不同步），複製的分頁再交一次不重複記錯題。
   純函式在上半部（Node：node test/exam.test.js）；下半部是瀏覽器畫面（exam.html）。 */
(function (root) {
  'use strict';
  var NS = [20, 30, 40], SEC = 60, PICK_KEY = 'kids_exam_pick', SS_KEY = 'kids_exam_paper', SENT_KEY = 'kids_exam_sent', WEAK_N = 3, MIN_POOL = 1;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var TF = ['⭕ 對', '❌ 錯'];

  // ---------- 各科：從哪一頁借題庫的 script（host 頁的 <script src>，照順序、帶 ?v=）＋每單元另外要載的檔 ----------
  // re＝要哪些 script（相對網站根目錄）；unitFile(uid, W)＝那個單元另外的資料檔
  var MATH_UNIT = /^math\/grade\/(g\d[ab]\d+)\.js$/;
  var SRC = {
    math: { host: 'math/grade.html', re: /^math\/(grade\.js|grade\/g8-ui\.js|grade\/g\d[ab]\d+\.js|grade\/g7w-[\w-]+\.js|short-division\.js|gcd-word\.js)$/,
      keep: function (p, uids) { var m = MATH_UNIT.exec(p); if (m) return uids.indexOf(m[1]) >= 0; return p === 'math/grade.js' || uids.some(function (u) { return p === 'math/grade/g8-ui.js' ? /^g[89]/.test(u) : /^g7/.test(u); }); } },   // 國一的作者題、g7a6 用的短除法／應用題只在選了國一數學才載；算式格（g8-ui.js）只在選了國二、國三才載
    english: null,   // exam.html 自己載（同 mistakes.html）
    social: { host: 'mindmap/social.html', re: /^mindmap\/(data\/social\/(unit|exam)[\w-]*\.js|exam\.js)$/ },
    science: { host: 'mindmap/science.html', re: /^mindmap\/(data\/science\/(unit|exam)[\w-]*\.js|exam\.js)$/ },
    science7: { host: 'mindmap/science7.html', re: /^mindmap\/(data\/science\/g7\/g7[ab]\d+\.js|sgen\.js|exam\.js)$/ },
    s7: { host: 'social7/unit.html', re: /^social7\/(s7-core|catalog)\.js$/, unitFile: function (u) { return 'social7/data/' + u + '.js'; } },
    geo: { host: 'geo/unit.html', re: /^geo\/(places|geo)\.js$/, unitFile: function (u) { return 'geo/data/' + u + '.js'; } },
    c5: { unitFile: function (u) { return 'chinese/g5/data/' + u + '.js'; } },   // 五年級國語：只有資料檔，沒有要借的頁
    jc: { host: 'chinese/jh/jh.html', re: /^(quizkit\.js|chinese\/jh\/(jh-core|data\/catalog)\.js)$/, unitFile: function (u, W) { var x = W.JC && W.JC_CATALOG ? W.JC.unit(W.JC_CATALOG, u) : null; return x ? 'chinese/jh/data/t/' + x.tid + '.js' : ''; } }
  };
  // host 頁的 HTML → 要載的 script（相對網站根目錄，保留 ?v=）
  function hostScripts(html, host, re) {
    var dir = host.replace(/[^\/]*$/, ''), out = [], m, R = /<script\b[^>]*\bsrc="([^"]+)"/g;
    while ((m = R.exec(String(html || '')))) {
      var parts = m[1].split('?'), segs = (dir + parts[0]).split('/'), st = [];
      segs.forEach(function (s) { if (s === '..') st.pop(); else if (s && s !== '.') st.push(s); });
      var p = st.join('/'); if (re.test(p)) out.push(p + (parts[1] ? '?' + parts[1] : ''));
    }
    return out;
  }

  // ---------- 範圍：課程地圖的單元 → 這座島、出得了題的科 ----------
  // 單元 key → 哪一套題庫（kind）＋單元 id；認不得＝null（課程地圖上的舊頁面、總複習、AI…不列）
  function unitOf(key) {
    var s = String(key || ''), m;
    if ((m = /^mg:(g\d[ab]\d+)$/.exec(s))) return { kind: 'math', subj: 'math', uid: m[1] };
    if ((m = /^tb:(.+)$/.exec(s))) return { kind: 'english', subj: 'english', uid: m[1] };
    if ((m = /^mm:social:(u\d+)$/.exec(s))) return { kind: 'social', subj: 'social', uid: m[1] };
    if ((m = /^mm:science:(n\d+)$/.exec(s))) return { kind: 'science', subj: 'science', uid: m[1] };
    if ((m = /^mm:science:(g7[ab]\d+)$/.exec(s))) return { kind: 'science7', subj: 'science', uid: m[1] };
    if ((m = /^s7:(g7[ab][ghc]\d)$/.exec(s))) return { kind: 's7', subj: 'social', uid: m[1] };
    if ((m = /^geo:([mtw]\d)$/.exec(s))) return { kind: 'geo', subj: 'geo', uid: m[1] };
    if ((m = /^jc:(.+)$/.exec(s))) return { kind: 'jc', subj: 'chinese', uid: m[1] };
    return null;
  }
  var ORDER = ['chinese', 'jc', 'math', 'english', 'social', 'science', 'geo'];   // 科的順序（國文、數學、英文、社會、自然、地理）
  // 五六年級島的國語：語文能力 7 單元（單元清單在 kids-mistakes.js）；課程地圖的國語閱讀、成語是分級不是課本單元，unitOf 認不得、不會列
  function c5Subj() {
    var K = root.KidsMistakes, us = (K && K._core.C5) || [];
    return { k: 'chinese', name: '國語', icon: '📝', books: [{ name: '語文能力（' + (root.KidsGrades && root.KidsGrades.g5Name && root.KidsGrades.g5Name() === '六年級' ? '' : '五年級，') + '不分版本）', units: us.map(function (x) { return { key: x[0], kind: 'c5', uid: x[0], subj: 'chinese', title: x[1], href: 'exam.html?u=' + x[0], locked: false }; }) }] };
  }
  /* catalog＝KidsCompletion.catalog(data)；only(units, keyFn, opts)＝KidsGrades.only；isl＝島 id；locked(key)＝KidsLock.isLocked
     回 { subjects:[{k, name, icon, books:[{name, units:[{key, kind, uid, title, href, locked}]}]}] } */
  function ranges(catalog, only, isl, locked) {
    var subs = isl === 'g5' && c5Subj().books[0].units.length ? [c5Subj()] : [];
    (catalog || []).forEach(function (s) {
      var us = only ? only(s.units || [], function (u) { return u.key; }, { subject: s.k, island: isl }) : (s.units || []);
      if (!us.length) return;
      var books = [], by = {};
      us.forEach(function (u) {
        var x = unitOf(u.key); if (!x) return;
        var g = u.group || '', b = by[g] || (by[g] = { name: g, units: [] });
        if (b.units.length === 0) books.push(b);
        b.units.push({ key: u.key, kind: x.kind, uid: x.uid, subj: x.subj, title: u.title, href: u.href, locked: !!(locked && locked(u.key)) });
      });
      if (books.length) subs.push({ k: s.k, name: s.name, icon: s.icon, books: books });
    });
    subs.sort(function (a, b) { return idx(a.k) - idx(b.k); });
    return { subjects: subs };
  }
  function idx(k) { var i = ORDER.indexOf(k); return i < 0 ? 99 : i; }
  function allUnits(R) { var o = []; R.subjects.forEach(function (s) { s.books.forEach(function (b) { b.units.forEach(function (u) { o.push(u); }); }); }); return o; }
  // 預設勾選：上次選的（還在範圍裡、沒鎖的）；沒有＝都不勾（12-13；以前是全勾，五年級會考到六下）
  function defaults(R, last) {
    var all = allUnits(R), ok = all.filter(function (u) { return !u.locked; }).map(function (u) { return u.key; });
    return (last || []).filter(function (k) { return ok.indexOf(k) >= 0; });
  }

  // ---------- 抽題 ----------
  // sizes＝{單元key: 題庫題數}（照勾選順序）；n＝題數 → {單元key: 抽幾題}：平均分（差最多 1），題庫不夠的少出、差額給別的單元；單元比題數多＝隨機挑 n 個單元各 1 題
  function plan(sizes, n, rand) {
    rand = rand || Math.random;
    var keys = Object.keys(sizes).filter(function (k) { return sizes[k] >= MIN_POOL; }), out = {}, left = n;
    keys.forEach(function (k) { out[k] = 0; });
    var open = keys.slice();
    while (left > 0 && open.length) {
      open = open.filter(function (k) { return out[k] < sizes[k]; }); if (!open.length) break;
      var share = Math.floor(left / open.length);
      if (share > 0) open.forEach(function (k) { var a = Math.min(share, sizes[k] - out[k]); out[k] += a; left -= a; });
      else { shuffle(open, rand).slice(0, left).forEach(function (k) { out[k]++; left--; }); }
    }
    Object.keys(out).forEach(function (k) { if (!out[k]) delete out[k]; });
    return out;
  }
  // 有短文的題（grp＝同一篇）綁成一塊，其他題一題一塊；照第一次出現的順序
  function blocks(list) {
    var by = {}, out = [];
    list.forEach(function (q) { if (q.grp && by[q.grp]) return by[q.grp].push(q); var b = [q]; if (q.grp) by[q.grp] = b; out.push(b); });
    return out;
  }
  // 排順序：每一步從「剩最多題、而且不是上一題那個單元」的挑（同數隨機）→ 做得到就不會連續出同一個單元（同一篇短文的題例外：整塊一起出）
  function arrange(groups, rand) {
    rand = rand || Math.random;
    var g = {}, out = [], last = null, total = 0;
    Object.keys(groups).forEach(function (k) { g[k] = blocks(shuffle(groups[k], rand)); total += groups[k].length; });
    var left = function (k) { return g[k].reduce(function (n, b) { return n + b.length; }, 0); };
    while (out.length < total) {
      var ks = shuffle(Object.keys(g).filter(function (k) { return g[k].length; }), rand), c = ks.filter(function (k) { return k !== last; });
      if (!c.length) c = ks;
      c.sort(function (a, b) { return left(b) - left(a); });
      last = c[0]; out = out.concat(g[last].shift());
    }
    return out;
  }
  // 同一句（same，英文整句）先各取一題：第 2 次以後出現的排到後面，題數不夠才用到別的題型
  function uniqFirst(list) {
    var seen = {}, rank = list.map(function (q) { if (!q.same) return 0; seen[q.same] = (seen[q.same] || 0) + 1; return seen[q.same] - 1; });
    return list.map(function (q, i) { return i; }).sort(function (a, b) { return rank[a] - rank[b] || a - b; }).map(function (i) { return list[i]; });
  }
  // pools＝{單元key: [題]}；回一份卷子（陣列）
  function build(pools, n, rand) {
    rand = rand || Math.random;
    var sizes = {}; Object.keys(pools).forEach(function (k) { sizes[k] = (pools[k] || []).length; });
    var p = plan(sizes, n, rand), groups = {};
    Object.keys(p).forEach(function (k) { groups[k] = [].concat.apply([], blocks(uniqFirst(shuffle(pools[k], rand)))).slice(0, p[k]); });   // 短文題整篇整篇抽，最後一篇可能抽不滿
    return arrange(groups, rand);
  }
  function shuffle(a, rand) { a = (a || []).slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function seeded(seed) { var a = 0; for (var i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) | 0; a = a || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // ---------- 各科題庫 → 統一的題目 ----------
  // 題目：{key 單元, kind 題庫, id 錯題 id, type 'mc'|'num'|'frac'|'ex'（算式格，EXUI）|'text', stem(HTML), ctx(HTML), opts[HTML], ord[原始索引], suf, raw, grp 同一篇短文（五年級國語）}
  var EN_MC = { 'tb-fill': 1, 'tb-answer': 1 }, EN_TYPE = { 'tb-fill-type': 1, 'zh2en-type': 1, 'tb-answer-type': 1 };
  function mmHash(W) { var K = W.KidsMistakes; return K && K.hash ? K.hash : K && K._core ? K._core.hash : String; }
  var isSvg = function (o) { return typeof o === 'string' && /^\s*<svg[\s>]/i.test(o); };
  // 選項洗牌（同 quizkit.js prep／geo.js perm：題庫的正解多半放第 0 個）；ord[畫面第幾個]＝原始索引，判分照 ord 換回去；是非題 ⭕ 對／❌ 錯 不洗
  function mcOf(key, kind, id, stem, opts, a, ex, rand) {
    var ord = opts.map(function (_, i) { return i; }); if (opts !== TF) ord = shuffle(ord, rand || Math.random);
    return Object.assign({ key: key, kind: kind, id: id, type: 'mc', stem: stem, ctx: '', opts: ord.map(function (i) { return esc(opts[i]); }), ord: ord, a: a }, ex || {});
  }
  /* 出卷模式（12-16「我要出考卷」，paper-core.js）：pool(W, u, {forPaper:true, rand}) 另外收段考不出的題型，每題加 cat（大題）；段考模式（不傳）輸出跟以前一模一樣。
     cat：listen 聽力（say＋parts＝[{t, spk}] 同 gept-tts）、mc、tf、fill（數學 num／frac／ex、英文 tb-fill-type／zh2en-type）、calc（國一數學作者應用題 k＝w…）、
     multi（數學 nums／set，只能印）、write（tb-answer-type、tb-ask-type、reorder；tb-write 只能印＝off:true）、group（題組：grp＋ctx 材料）、match（match／order，只能印：left＋opts＋ord）。
     ext:true＝延伸題（只有數學有；社會自然的延伸題 MMExam 本來就排掉）。英文：題目照 id 固定種子產生（tb-listen 的干擾選項是亂數挑的），三邊才會一樣。 */
  function perm(n, rand) { var o = shuffle(Array.from({ length: n }, function (_, i) { return i; }), rand || Math.random); return n > 1 && o.every(function (x, i) { return x === i; }) ? o.slice(1).concat(o[0]) : o; }   // 不能剛好是原順序（答案就露出來了）
  function blockHtml(b) {   // 題組材料一塊（同 reading-core blockHTML／s7-ui 史料框的資料格式；地圖、統計圖不出）
    if (typeof b === 'string') return '<p>' + esc(b) + '</p>';
    if (!b || typeof b !== 'object') return '';
    var t = b.table || b.timeline;
    if (b.h) return '<h4>' + esc(b.h) + '</h4>';
    if (b.table) return '<table class="ex-tb">' + (t.cap ? '<caption>' + esc(t.cap) + '</caption>' : '') + '<thead><tr>' + (t.head || []).map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + (t.rows || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    if (b.timeline) return '<div class="ex-tl">' + (t.cap ? '<b>' + esc(t.cap) + '</b>' : '') + '<ol>' + t.items.map(function (r) { return '<li><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</li>'; }).join('') + '</ol></div>';
    if (b.svg) return '<figure class="ex-fig">' + b.svg + (b.cap ? '<figcaption>' + esc(b.cap) + '</figcaption>' : '') + '</figure>';
    if (b.src != null) return '<blockquote class="ex-src">' + esc(b.src) + (b.from ? '<small>' + esc(b.from) + '</small>' : '') + '</blockquote>';
    if (b.box) return '<div class="ex-box">' + (b.title ? '<b>' + esc(b.title) + '</b>' : '') + b.box.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>';
    if (b.poem) return '<p>' + b.poem.map(esc).join('<br>') + '</p>';
    if (b.doc) return '<p><b>' + esc(b.doc) + '</b>' + (b.from ? ' <small>' + esc(b.from) + '</small>' : '') + '</p>';
    return '';
  }
  // match／order（社會、自然，只能印）：右欄／項目照 ord 打亂顯示；raw 留原題
  function matchOf(key, kind, id, q, ex, rand, itemText) {
    var m = q.type === 'match', src = m ? q.pairs.map(function (p) { return p[1]; }) : q.items.map(itemText || String), ord = perm(src.length, rand);
    return Object.assign({ key: key, kind: kind, id: id, type: q.type, stem: esc(q.q), ctx: '', left: m ? q.pairs.map(function (p) { return esc(p[0]); }) : undefined, opts: ord.map(function (i) { return esc(src[i]); }), ord: ord, raw: q, cat: 'match' }, ex || {});
  }
  var EN_CAT = { 'tb-listen': 'listen', 'tb-pic': 'listen', 'tb-talk': 'listen', 'tb-fill': 'mc', 'tb-answer': 'mc', 'tb-ed': 'mc', 'tb-read': 'group', 'tb-fill-type': 'fill', 'zh2en-type': 'fill', 'tb-answer-type': 'write', 'tb-ask-type': 'write', reorder: 'write', 'tb-write': 'write' };
  function enPaper(W, E, u, pre, o) {
    return E.meta.filter(function (m) { return m.id.indexOf(pre) === 0 && EN_CAT[m.type]; }).map(function (m) {
      var R0 = Math.random; Math.random = seeded('en|' + m.id); try { return E.get(m.id); } finally { Math.random = R0; }
    }).filter(function (q) { return q && (!q.options || q.type === 'reorder' || q.options.indexOf(q.answer) >= 0); }).map(function (q) {
      var cat = EN_CAT[q.type], stem = esc(q.prompt) + (q.sub ? '<div class="ex-sub">' + esc(q.sub) + '</div>' : ''), ex = { raw: q, same: q.speakText, cat: cat }, g;
      if (cat === 'listen') { ex.parts = q.parts || [{ t: q.speakText, spk: 'N' }]; ex.say = ex.parts.map(function (p) { return p.t; }).join(' '); }
      if ((g = /:(talk|rd):(\w+)q\d+$/.exec(q.id))) ex.grp = u.key + '|' + g[1] + ':' + g[2];   // 同一段對話／短文的題
      if (q.type === 'tb-read') ex.ctx = jcCtx({ kind: 'psg', title: q.passage.title, text: q.passage.body.join('\n') });
      if (q.options && q.type !== 'reorder') { ex.raw = q = Object.assign({}, q, { options: q.options.slice().sort() }); return mcOf(u.key, 'english', q.id, stem, q.options, q.options.indexOf(q.answer), ex, o.rand); }
      var it = Object.assign({ key: u.key, kind: 'english', id: q.id, type: 'text', stem: stem, ctx: '' }, ex);
      if (q.type === 'tb-write') it.off = true;   // 半自動批改，線上不出
      if (q.type === 'reorder') { var chips = q.options.slice().sort(); it.raw = Object.assign({}, q, { options: chips }); it.ord = perm(chips.length, o.rand); it.opts = it.ord.map(function (i) { return esc(chips[i]); }); }
      return it;
    });
  }
  var POOL = {
    math: function (W, u, o) {
      var MG = W.MG, P = o.forPaper; if (!MG || !MG.UNITS[u.uid]) return [];
      return MG.bank(u.uid).filter(function (q) { return P ? !q.lit && !q.ctx && (q.t === 'mc' || q.t === 'num' || q.t === 'set' || (q.t === 'nums' && !q.form) || q.t === 'ex') : !q.ext && !q.lit && !q.ctx && (q.t === 'mc' || q.t === 'num' || q.t === 'ex'); }).map(function (q) {
        var o = { key: u.key, kind: 'math', id: 'mg:' + q.id, type: q.t === 'mc' ? 'mc' : q.t === 'set' || q.t === 'nums' || q.t === 'ex' ? q.t : q.form === 'f' ? 'frac' : 'num', stem: MG.html(q.q) + (q.svg ? '<div class="ex-fig">' + q.svg + '</div>' : ''), ctx: '', suf: q.suf ? MG.html(q.suf) : '', raw: q };
        if (q.t === 'mc' || q.t === 'set') { o.ord = MG.optOrder(q); o.opts = o.ord.map(function (i) { return MG.html(q.opts[i]); }); }
        if (P) { o.cat = q.t === 'mc' ? 'mc' : q.t === 'set' || q.t === 'nums' ? 'multi' : /^g[7-9]/.test(q.u) && /^w/.test(q.k) ? 'calc' : 'fill'; if (q.ext) o.ext = true; }   // 國中作者應用題 k 一律 w 開頭（MG.more）；五年級沒有標記＝併入 fill
        return o;
      });
    },
    english: function (W, u, o) {
      var E = enEngine(W); if (!E) return [];
      var pre = 'tb:' + u.uid + ':';
      if (o.forPaper) return enPaper(W, E, u, pre, o);
      return E.meta.filter(function (m) { return m.id.indexOf(pre) === 0 && (EN_MC[m.type] || EN_TYPE[m.type]); }).map(function (m) { return E.get(m.id); })
        .filter(function (q) { return q && !q.hear && !q.play && !q.parts && (EN_TYPE[q.type] || (q.options && q.options.indexOf(q.answer) >= 0)); }).map(function (q) {
          if (EN_MC[q.type]) q = Object.assign({}, q, { options: q.options.slice().sort() });   // 引擎每次載入都重洗選項 → 排成固定順序，重新整理後才接得回原本的選項
          var stem = esc(q.prompt) + (q.sub ? '<div class="ex-sub">' + esc(q.sub) + '</div>' : '');
          return EN_MC[q.type] ? mcOf(u.key, 'english', q.id, stem, q.options, q.options.indexOf(q.answer), { raw: q, same: q.speakText }) : { key: u.key, kind: 'english', id: q.id, type: 'text', stem: stem, ctx: '', raw: q, same: q.speakText };
        });
    },
    social: function (W, u, o) { return mmPool(W, u, W.DATA_SOCIAL, o); },
    science: function (W, u, o) { return mmPool(W, u, W.DATA_SCIENCE, o); },
    science7: function (W, u, o) { return mmPool(W, u, W.DATA_SCIENCE, o); },
    s7: function (W, u, o) {
      var S = W.S7, U = S && S.U && S.U[u.uid]; if (!U) return [];
      var L = S.leaves(U.test).concat(S.leaves(U.practice));
      if (o.forPaper) return L.map(function (x) {   // 題組（材料有地圖、統計圖的不出）、配合排序也收
        var q = x.q, ex = { raw: q }; if (!q || q.fig || S.isMap(q) || S.isChart(q)) return null;
        if (q.type === 'match' || q.type === 'order') return x.set ? null : matchOf(u.key, 's7', 's7:' + q.id, q, null, o.rand, S.itemText);
        if (!(q.type === 'mc' || q.type === 'tf')) return null;
        if (x.set) { if ((x.set.mat || []).some(function (b) { return b && typeof b === 'object' && (b.chart || b.map); })) return null; ex.grp = u.key + '|' + x.set.set; ex.ctx = '<div class="ex-ctx">' + (x.set.mat || []).map(blockHtml).join('') + '</div>'; }
        ex.cat = x.set ? 'group' : q.type;
        if (q.type === 'tf') ex.raw0 = TF;
        return q.type === 'tf' ? mcOf(u.key, 's7', 's7:' + q.id, esc(q.q), TF, q.a ? 0 : 1, ex, o.rand) : mcOf(u.key, 's7', 's7:' + q.id, esc(q.q), q.opts, q.a, ex, o.rand);
      }).filter(Boolean);
      return L.filter(function (x) { var q = x.q; return !x.set && q && (q.type === 'mc' || q.type === 'tf') && !q.fig && !S.isMap(q) && !S.isChart(q); })
        .map(function (x) { var q = x.q; return q.type === 'tf' ? mcOf(u.key, 's7', 's7:' + q.id, esc(q.q), TF, q.a ? 0 : 1, { raw: q, raw0: TF }) : mcOf(u.key, 's7', 's7:' + q.id, esc(q.q), q.opts, q.a, { raw: q }); });
    },
    geo: function (W, u, o) {
      var U = W.Geo && W.Geo.unit(u.uid); if (!U) return [];
      return (U.practice || []).concat(U.test || []).filter(function (q) { return q.type === 'mc' && !q.fig && Array.isArray(q.opts); })
        .map(function (q) { return mcOf(u.key, 'geo', q.id, esc(q.q), q.opts, q.a, o.forPaper ? { raw: q, cat: 'mc' } : { raw: q }, o.rand); });
    },
    c5: function (W, u, o) {
      var D = W.DATA_C5 && W.DATA_C5[u.uid]; if (!D) return [];
      return D.questions.map(function (q) {
        var x = q.pid && D.passages.filter(function (p) { return p.pid === q.pid; })[0], ex = { raw: q };
        if (x) { ex.grp = u.key + '|' + q.pid; ex.ctx = jcCtx({ kind: 'psg', title: x.title, text: x.text }); }
        if (o.forPaper) ex.cat = x ? 'group' : q.type === 'tf' ? 'tf' : 'mc';
        return q.type === 'tf' ? mcOf(u.key, 'c5', q.id, esc(q.q), TF, q.a ? 0 : 1, ex, o.rand) : mcOf(u.key, 'c5', q.id, esc(q.q), q.opts, q.a, ex, o.rand);
      });
    },
    jc: function (W, u, o) {
      var JC = W.JC, U = JC && W.JC_CATALOG ? JC.unit(W.JC_CATALOG, u.uid) : null, t = U && JC.T[U.tid]; if (!t) return [];
      return JC.bank(t).map(function (q) { var mc = JC.toMc(q, t); return mc && mc.type === 'mc' ? { q: q, mc: mc } : null; }).filter(Boolean).map(function (x) {
        var id = JC.qid(u.uid, x.q.id), ord = JC.shuffle(x.mc.opts.map(function (_, i) { return i; }), JC.rng(id + ':exam'));
        var it = { key: u.key, kind: 'jc', id: id, type: 'mc', stem: esc(x.mc.q), ctx: jcCtx(x.mc.ctx), opts: ord.map(function (i) { return esc(x.mc.opts[i]); }), ord: ord, a: x.mc.a, raw: x.q, unit: U, text: t };
        if (o.forPaper) { it.cat = x.q.psg && x.mc.ctx && x.mc.ctx.kind === 'psg' ? 'group' : 'mc'; if (it.cat === 'group') it.grp = u.key + '|' + x.q.psg; }   // 同一篇課文短文的題＝題組
        return it;
      });
    }
  };
  function jcCtx(c) {
    if (!c) return '';
    if (c.kind === 'psg') return '<details class="ex-ctx" open><summary>📄 ' + esc(c.title) + '</summary>' + String(c.text).split('\n').map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</details>';
    return '<div class="ex-ctx">' + (c.title ? '<b>' + esc(c.title) + '</b>　' : '') + esc(c.text) + '</div>';
  }
  // 社會自然（五六年級、國一自然）：單元測驗組卷（MMExam.unitPaper）多組幾次湊出整個題庫（同一個 mk 只留一份），只留選擇／是非、不要題組與圖
  function mmPool(W, u, D, o) {
    var X = W.MMExam, P = o.forPaper; if (!X || !D) return [];
    if (W.SGen && D.gens && !D.__exGen) { D.__exGen = 1; (D.units || []).forEach(function (x) { var g = D.gens[x.id]; if (g) try { x.quiz = (x.quiz || []).concat(W.SGen.build(x.id, g)); } catch (e) { } }); }   // 同 mindmap.js：國一自然程式題接在練習題後面
    var seen = {}, out = [], rand = seeded('ex|' + u.uid), h0 = mmHash(W), hash = function (s) { return (D.qid || {})[s] || h0(s); };   // 同 mindmap.js qHash：題目改過字照舊用原本的 id，錯題本才接得上
    for (var i = 0; i < 8; i++) {
      var Pp = X.unitPaper({ units: D.units, exam: D.exam }, u.uid, { hash: hash, rand: rand }); if (!Pp) break;
      Pp.items.forEach(function (it) {
        var q = it.q;
        if (P) {   // 出卷：題組（mc／tf 小題）、配合排序也收；有圖的照舊不出
          if (seen[it.mk] || q.fig || (q.opts || []).some(isSvg)) return;
          var ex = { raw: q, it: it, subj: u.subj, cat: it.grp ? 'group' : q.type };
          if (q.type === 'match' || q.type === 'order') { if (it.grp) return; seen[it.mk] = 1; return out.push(matchOf(u.key, u.kind, it.mk, q, { it: it, subj: u.subj }, o.rand)); }
          if (!(q.type === 'mc' || q.type === 'tf')) return;
          if (it.grp) { ex.grp = u.key + '|' + it.grp.id; ex.ctx = '<details class="ex-ctx" open><summary>📄 ' + esc(it.grp.title) + '</summary>' + (it.grp.body || []).map(blockHtml).join('') + '</details>'; }
          seen[it.mk] = 1;
          return out.push(q.type === 'tf' ? mcOf(u.key, u.kind, it.mk, esc(q.q), TF, q.a ? 0 : 1, ex, o.rand) : mcOf(u.key, u.kind, it.mk, esc(q.q), q.opts, q.a, ex, o.rand));
        }
        if (seen[it.mk] || it.grp || q.fig || !(q.type === 'mc' || q.type === 'tf') || (q.opts || []).some(isSvg)) return;
        seen[it.mk] = 1;
        out.push(q.type === 'tf' ? mcOf(u.key, u.kind, it.mk, esc(q.q), TF, q.a ? 0 : 1, { raw: q, it: it, subj: u.subj }) : mcOf(u.key, u.kind, it.mk, esc(q.q), q.opts, q.a, { raw: q, it: it, subj: u.subj }));
      });
    }
    return out;
  }
  function enEngine(W) {
    if (W.__exEn) return W.__exEn;
    if (!W.KE || !W.DATA_TEXTBOOK) return null;
    return (W.__exEn = new W.KE.Engine({ words: W.DATA_WORDS, phrases: W.DATA_PHRASES, roots: W.DATA_ROOTS, grammar: W.DATA_GRAMMAR, patterns: W.DATA_PATTERNS, textbook: W.DATA_TEXTBOOK }));
  }
  // o＝{forPaper, rand}：出卷模式（見 enPaper 上面）；rand＝選項洗牌用（不傳＝Math.random，同段考）
  function pool(W, u, o) { try { return (POOL[u.kind] || function () { return []; })(W, u, o || {}) || []; } catch (e) { if (W.console) W.console.error(e); return []; } }

  // ---------- 判分 ----------
  // v：mc＝畫面上第幾個選項；num／text＝字串；frac＝{w,n,d}；ex＝字串陣列；沒作答＝null → {ok, ans(HTML 正解), why(HTML), e?, msg?(數學的提醒，例：還可以再約分)}
  // 數字題：孩子把「=」、句尾「。」「.」、單位一起打進去（全形也收）→ 去掉再判；單位要跟這題的一樣才去，不一樣照舊判錯
  function numIn(v, suf) {
    var half = function (x) { return String(x).replace(/[\uff01-\uff5e]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }).trim(); };
    var s = half(v).replace(/^=\s*/, '').replace(/\s*[。.]$/, ''), u = half(suf || '');
    return u && s.slice(-u.length) === u ? s.slice(0, -u.length).trim() : s;
  }
  function judge(W, q, v) {
    var r = { ok: false, ans: '', why: '' }, raw = q.raw, blank = v == null || v === '' || (Array.isArray(v) ? !v.join('') : typeof v === 'object' && !v.w && !v.n && !v.d);
    if (q.kind === 'math') {
      var MG = W.MG, g = { ok: false, e: 'blank' };
      if (!blank) try { g = MG.grade(raw, q.type === 'mc' ? q.ord[v] : q.type === 'num' ? numIn(v, raw.suf) : q.type === 'ex' ? [].concat(v).map(function (x) { return numIn(x, raw.suf); }) : v); } catch (x) { g = { ok: false }; if (W.console) W.console.error(x); }   // 題庫某一題的提醒寫壞（答對不會走到）→ 算答錯，不要整份卷子交不出去
      r.ok = !!g.ok; r.e = g.e; if (g.msg && !/^(答案不對|選錯了)/.test(g.msg)) r.msg = esc(g.msg); r.ans = MG.html(MG.ansText(raw)); r.why = MG.html(raw.why || ''); return r;
    }
    if (q.kind === 'english') {
      var E = enEngine(W);
      r.ok = !blank && !!E.check(raw, q.type === 'mc' ? raw.options[q.ord[v]] : String(v)).ok;
      r.ans = esc(raw.answer); r.why = esc(raw.why || ''); return r;
    }
    r.ok = !blank && q.ord[v] === q.a;
    r.ans = q.opts[q.ord.indexOf(q.a)];
    r.why = esc((raw && (raw.why || raw.ex)) || '');
    if (!r.ok && q.it && /^g[7-9][ab]\d/.test(q.it.u || '')) r.e = mmErr(W, q, blank ? -1 : q.ord[v], blank);
    return r;
  }
  // 國一自然答錯的錯誤類型 e（同 mindmap.js errOf：oe[選的那格]（是非 0＝對、1＝錯）→ 題目 e → 單元 e0 → 'read'；沒作答＝'blank'）
  function mmErr(W, q, i, blank) {
    if (blank) return 'blank';
    var raw = q.raw, D = W.DATA_SCIENCE, U = ((D && D.units) || []).filter(function (x) { return x.id === q.it.u; })[0] || {};
    return (raw.oe && i >= 0 && raw.oe[i]) || raw.e || U.e0 || 'read';
  }

  // ---------- 錯題本（各科現有格式；答對也照各頁的寫法送，已經在錯題本的才會往畢業走）----------
  function mistake(W, q, ok, res) {
    var K = W.KidsMistakes, raw = q.raw;
    try {
      switch (q.kind) {
        case 'math': {   // 同 MG.answer 的錯題那段（不記每日、學習幣、kids_mg）
          if (!K) return null; var m = W.MG.mkEntry(raw, ok ? null : res && res.e);
          if (ok) { var cur = (K.list('math') || []).filter(function (x) { return x.id === m.id; })[0]; if (cur && cur.p && cur.p.e) m.p.e = cur.p.e; }
          return K.record('math', m.id, !!ok, m.p);
        }
        case 'english': return enMistake(W, q.id, ok);
        case 'social': case 'science': case 'science7': {   // 同 mindmap.js 交卷：p＝{u, k, s, a}；國一 p.b＝七上／七下
          if (!K) return null; var it = q.it, p = { u: it.u, k: it.pk || (it.src === 'x' ? 'X' : 'q'), s: String(raw.q).slice(0, 120), a: String(raw.type === 'tf' ? (raw.a ? '對' : '錯') : raw.opts[raw.a]).slice(0, 120) };
          if (/^g7[ab]/.test(it.u)) p.b = /^g7a/.test(it.u) ? '七上' : '七下';
          if (!ok && res && res.e) p.e = res.e;
          return K.record(q.subj || 'social', it.mk, !!ok, ok ? null : p);
        }
        case 's7': return K ? K.record('social', q.id, !!ok, W.S7.mkP(raw.id)) : null;
        case 'geo': return K ? K.record('geo', q.id, !!ok, { ty: raw.type, s: raw.q }) : null;
        case 'c5': return K ? K.record('chinese', q.id, !!ok, null) : null;   // 只存 id，題目字由題庫補（kids-mistakes.js c5P）
        case 'jc': return K ? K.record('chinese', q.id, !!ok, ok ? null : W.JC.mkP(q.unit, q.text, raw)) : null;
      }
    } catch (e) { if (W.console) W.console.error(e); }
    return null;
  }
  // 英文錯題（同 app.js record 的錯題那段：答錯 {c:0, w+1, t, u}；在錯題本裡答對 c+1、3 次畢業留墓碑）；u 用 SM.stamp
  function enMistake(W, id, ok) {
    var LS = W.localStorage, SM = W.KESyncMerge, m; try { m = JSON.parse(LS.getItem('ke_mistakes') || '{}') || {}; } catch (e) { m = {}; }
    var t0 = Date.now(), cur = m[id], now = SM && SM.stamp ? SM.stamp(cur && (cur.u || cur.t), t0) : t0, prev = cur && !cur.d ? cur : null, r = null;
    if (!ok) { var b = +(cur ? (cur.d ? cur.w : cur.b) : 0) || 0; m[id] = { c: 0, w: ((cur || {}).w || 0) + 1, t: t0, u: now }; if (b > 0) m[id].b = b; r = 'added'; }   // 12-11a b：同 app.js record
    else if (prev) { prev.c++; prev.u = now; r = 'counted'; if (prev.c >= 3) { m[id] = { d: 1, w: prev.w, t: prev.t, u: now }; r = 'graduated'; } }
    if (r) { try { LS.setItem('ke_mistakes', JSON.stringify(m)); } catch (e) { } try { if (W.KESync && W.KESync.touch) W.KESync.touch(); } catch (e) { } }
    return r;
  }

  // ---------- 交卷 ----------
  // res＝[{q, ok}] → {right, total, score(0～100), units:[{key, right, total, pct}]（照答對率由低到高）, weak:[最弱 3 個，答對率 < 100%]}
  function summary(res) {
    var by = {}, order = [];
    res.forEach(function (r) { var k = r.q.key; if (!by[k]) { by[k] = { key: k, right: 0, total: 0 }; order.push(k); } by[k].total++; if (r.ok) by[k].right++; });
    var units = order.map(function (k) { var u = by[k]; u.pct = Math.round(u.right / u.total * 100); return u; });
    var sorted = units.slice().sort(function (a, b) { return a.pct - b.pct || (b.total - b.right) - (a.total - a.right) || order.indexOf(a.key) - order.indexOf(b.key); });
    var right = res.filter(function (r) { return r.ok; }).length;
    return { right: right, total: res.length, score: res.length ? Math.round(right / res.length * 100) : 0, units: sorted, weak: sorted.filter(function (u) { return u.pct < 100; }).slice(0, WEAK_N) };
  }

  // ---------- 作答存在這個分頁（sessionStorage）：只存 id 和作答，題目從題庫重組 ----------
  function pack(isl, P) {
    return { who: P.who, pid: P.pid, isl: isl, n: P.n, i: P.i, end: P.end, done: !!P.done, timeout: !!P.timeout, keys: Object.keys(P.names), qs: P.qs.map(function (q) { return [q.key, q.id, q.ord || 0]; }), ans: P.ans };
  }
  // s＝存檔（壞掉、別座島＝null）；pools＝{單元key: [題]} → {qs, ans, i, n, end, done, timeout}；題庫裡找不到的題丟掉，一題都不剩＝null
  function unpack(s, isl, pools) {
    if (!s || typeof s !== 'object' || s.isl !== isl || !Array.isArray(s.qs) || !Array.isArray(s.ans)) return null;
    var o = { who: s.who, pid: s.pid, qs: [], ans: [], i: 0, n: +s.n || 0, end: +s.end || 0, done: !!s.done, timeout: !!s.timeout };
    s.qs.forEach(function (x, j) {
      var q = Array.isArray(x) && (pools[x[0]] || []).filter(function (y) { return y.id === x[1]; })[0], v = s.ans[j]; if (!q) return;
      if (q.type === 'mc') {   // 選項照原本的順序排回去；題庫改過（順序對不上）＝用新順序、這題當沒寫
        var same = Array.isArray(x[2]) && x[2].slice().sort().join() === q.ord.slice().sort().join();
        if (same) q = Object.assign({}, q, { ord: x[2], opts: x[2].map(function (k) { return q.opts[q.ord.indexOf(k)]; }) });
        if (!same || !(v === Math.floor(v) && v >= 0 && v < q.opts.length)) v = null;
      } else if (q.type === 'frac' ? !v || typeof v !== 'object' : q.type === 'ex' ? !Array.isArray(v) : typeof v !== 'string') v = null;
      if (j === s.i) o.i = o.qs.length;
      o.qs.push(q); o.ans.push(v);
    });
    if (o.qs.length < s.qs.length) o.n = 0;   // 丟過題就不再說「這個範圍只有 N 題」
    return o.qs.length ? o : null;
  }

  // ---------- 載題庫 script（瀏覽器；exam.html 和 paper/ 各頁共用）：同一支只載一次、照順序 ----------
  // base＝頁面到網站根目錄的路徑（exam.html＝''、paper/*.html＝'../'）；loadBad()＝有檔案載不到（網路斷了），重新整理才會再載一次
  var loaded = {}, bad = false;
  function loadJs(src, base) {
    var k = src.split('?')[0];
    if (loaded[k]) return loaded[k];
    if ([].some.call(document.scripts, function (s) { return s.src && s.src.split('?')[0].slice(-k.length - 1) === '/' + k; })) return (loaded[k] = Promise.resolve());
    return (loaded[k] = new Promise(function (ok) { var s = document.createElement('script'); s.src = (base || '') + src; s.onload = function () { ok(); }; s.onerror = function () { bad = true; ok(); }; document.body.appendChild(s); }));
  }
  function seq(list, base) { return list.reduce(function (p, s) { return p.then(function () { return s ? loadJs(s, base) : null; }); }, Promise.resolve()); }
  var hostHtml = {};
  function hostList(name, uids, base) {
    var S = SRC[name]; if (!S) return Promise.resolve();
    if (!S.host) return seq(uids.map(function (u) { return S.unitFile(u, root); }), base);
    var h = hostHtml[S.host] || (hostHtml[S.host] = fetch((base || '') + S.host, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }).catch(function () { bad = true; return ''; }));
    return h.then(function (html) {
      var list = hostScripts(html, S.host, S.re).filter(function (p) { return !S.keep || S.keep(p.split('?')[0], uids); });
      return seq(list, base).then(function () { return S.unitFile ? seq(uids.map(function (u) { return S.unitFile(u, root); }), base) : null; });
    });
  }
  // 勾了哪些單元（[{kind, uid}]）→ 依題庫分批載
  function loadFor(units, base) {
    var by = {}; units.forEach(function (u) { (by[u.kind] = by[u.kind] || []).push(u.uid); });
    return Object.keys(by).reduce(function (p, k) { return p.then(function () { return hostList(k, by[k], base); }); }, Promise.resolve());
  }

  var EX = { SS_KEY: SS_KEY, numIn: numIn, uniqFirst: uniqFirst, pack: pack, unpack: unpack, NS: NS, SEC: SEC, PICK_KEY: PICK_KEY, SRC: SRC, ORDER: ORDER, hostScripts: hostScripts, unitOf: unitOf, ranges: ranges, allUnits: allUnits, defaults: defaults,
    plan: plan, arrange: arrange, build: build, shuffle: shuffle, seeded: seeded, pool: pool, judge: judge, mistake: mistake, enMistake: enMistake, summary: summary, enEngine: enEngine,
    loadFor: loadFor, loadBad: function () { return bad; }, EN_CAT: EN_CAT };
  root.KidsExam = EX;
  if (typeof module !== 'undefined' && module.exports) module.exports = EX;
  if (typeof document === 'undefined' || !document.getElementById('ex-app')) return;

  // =====================================================================
  // 瀏覽器（exam.html）
  // =====================================================================
  var W = window, $ = function (s) { return document.querySelector(s); }, app = $('#ex-app');
  var KG = W.KidsGrades, ISL = KG && KG.island ? KG.island() : 'g5', ISLX = (KG && KG.ISLANDS || []).filter(function (x) { return x.id === ISL; })[0] || { name: '學習島', icon: '🏝️' };
  var ld = function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  var sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  var ONE = new URLSearchParams(location.search).get('u');   // ?u=<單元key>：只勾這個單元
  var R = null, PICK = null, CFG = { n: 20, timer: false }, PAPER = null;

  function data() { var KD = W.KidsDone; return KD ? KD.data() : { textbook: W.DATA_TEXTBOOK || [] }; }
  // kids_exam_pick 壞掉（null、字串、數字、陣列）＝當成 {}
  function picks() { var v = ld(PICK_KEY, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function initRanges() {
    var KC = W.KidsCompletion, KL = W.KidsLock;
    R = ranges(KC ? KC.catalog(data()) : [], KG && KG.only ? KG.only : null, ISL, KL && KL.isLocked ? function (k) { return KL.isLocked(k); } : null);
    var last = picks()[ISL]; if (!last || typeof last !== 'object') last = {};
    ONE = allUnits(R).some(function (u) { return u.key === ONE && !u.locked; }) ? ONE : '';
    PICK = {}; defaults(R, ONE ? [ONE] : Array.isArray(last.keys) ? last.keys : []).forEach(function (k) { PICK[k] = 1; });
    CFG.n = NS.indexOf(+last.n) >= 0 ? +last.n : 20; CFG.timer = !!last.timer;
  }

  // ---------- 1. 選範圍 ----------
  function cnt(units) { return units.filter(function (u) { return PICK[u.key]; }).length; }
  var open = function (units) { return units.filter(function (u) { return !u.locked; }); };   // 全選只選沒鎖的；家長鎖住的要自己點
  function boxAll(units, attr, val, label) { var us = open(units), full = us.length > 0 && cnt(us) === us.length; return '<label class="ex-all"><input type="checkbox" ' + attr + '="' + esc(val) + '"' + (full ? ' checked' : '') + (!full && cnt(units) ? ' data-mixed="1"' : '') + (us.length ? '' : ' disabled') + '> ' + label + '</label>'; }
  var FIRST = { g5: KG && KG.g5Name && KG.g5Name() === '六年級' ? '六上' : '五上', g7: '七上', g8: '八上', g9: '九上' }[ISL];   // 「只選五上」：冊名開頭是這個的＋五年級國語（語文能力不分上下冊，k 只有五六年級島是 'chinese'）
  function renderPick() {
    var n = cnt(allUnits(R));
    app.innerHTML = '<header class="ex-head"><h1>📝 段考複習</h1><p class="muted">' + esc(ISLX.icon + ' ' + ISLX.name) + '：勾選要考的範圍，再按「開始出題」。</p>'
      + '<div class="ex-row">' + (FIRST ? '<button type="button" class="btn" id="ex-first">只選' + FIRST + '</button>' + (ISL === 'g5' ? '<small class="ex-fnote">國語不分版本，也會一起選</small>' : '') : '') + '<button type="button" class="btn" id="ex-clear">全部清除</button></div></header>'
      + R.subjects.map(function (s, si) {
        var su = [].concat.apply([], s.books.map(function (b) { return b.units; }));
        return '<details class="card ex-subj" open data-s="' + si + '"><summary><span class="ex-sn">' + esc(s.icon + ' ' + s.name) + '</span><span class="ex-sc">' + cnt(su) + ' / ' + su.length + '</span></summary>'
          + boxAll(su, 'data-allsubj', si, '全選本科')
          + s.books.map(function (b, bi) {
            return '<fieldset class="ex-book"><legend>' + esc(b.name || s.name) + '</legend>' + boxAll(b.units, 'data-allbook', si + ':' + bi, '全選本冊')
              + '<div class="ex-units">' + b.units.map(function (u) { return '<label class="ex-u' + (u.locked ? ' ex-lk' : '') + '"><input type="checkbox" data-k="' + esc(u.key) + '"' + (PICK[u.key] ? ' checked' : '') + '> <span>' + esc(u.title) + '</span>' + (u.locked ? ' <small class="ex-lkb">🔒 家長鎖住</small>' : '') + '</label>'; }).join('') + '</div></fieldset>';
          }).join('') + '</details>';
      }).join('')
      + '<div class="card ex-cfg"><div class="ex-row"><b>題數</b>' + NS.map(function (k) { return '<label class="ex-n"><input type="radio" name="exn" value="' + k + '"' + (CFG.n === k ? ' checked' : '') + '> ' + k + ' 題</label>'; }).join('') + '</div>'
      + '<div class="ex-row"><label class="ex-n"><input type="checkbox" id="ex-timer"' + (CFG.timer ? ' checked' : '') + '> ⏱️ 限時（每題 1 分鐘，共 <span id="ex-min">' + CFG.n + '</span> 分鐘）</label></div>'
      + '<p class="muted ex-note">段考複習不算進今天的每日清單，答錯的題會放進錯題本。</p></div>'
      + '<div class="ex-gobar"><p class="ex-need" id="ex-need" role="status"></p><button type="button" class="btn primary big" id="ex-go">開始出題（已選 ' + n + ' 個單元）</button></div>';
    [].forEach.call(document.querySelectorAll('[data-mixed]'), function (x) { x.indeterminate = true; });
  }
  function units0() { return allUnits(R); }
  function onPick(e) {
    var t = e.target; if (!t || t.tagName !== 'INPUT') return;
    var set = function (us, v) { (v ? open(us) : us).forEach(function (u) { if (v) PICK[u.key] = 1; else delete PICK[u.key]; }); };
    if (t.hasAttribute('data-k')) { if (t.checked) PICK[t.getAttribute('data-k')] = 1; else delete PICK[t.getAttribute('data-k')]; }
    else if (t.hasAttribute('data-allsubj')) { var s = R.subjects[+t.getAttribute('data-allsubj')]; set([].concat.apply([], s.books.map(function (b) { return b.units; })), t.checked); }
    else if (t.hasAttribute('data-allbook')) { var p = t.getAttribute('data-allbook').split(':'); set(R.subjects[+p[0]].books[+p[1]].units, t.checked); }
    else if (t.name === 'exn') CFG.n = +t.value;
    else if (t.id === 'ex-timer') CFG.timer = t.checked;
    else return;
    repick();
  }
  // 重畫後焦點回到同一格（鍵盤勾選）；每次畫出來的格子順序都一樣，照第幾個找
  function repick() {
    var y = W.scrollY, els = function () { return [].slice.call(app.querySelectorAll('input,button,summary')); }, i = els().indexOf(document.activeElement);
    renderPick(); if (i >= 0) els()[i].focus({ preventScroll: true }); W.scrollTo(0, y);
  }
  function onlyFirst() { PICK = {}; R.subjects.forEach(function (s) { s.books.forEach(function (b) { if (b.name.indexOf(FIRST) === 0 || s.k === 'chinese') open(b.units).forEach(function (u) { PICK[u.key] = 1; }); }); }); repick(); }

  // ---------- 2. 出題 ----------
  function start() {
    var A = W.KidsAuth, sel = units0().filter(function (u) { return PICK[u.key]; });
    if (PAPER && !PAPER.done) return;   // 作答中不重出題（額度的 retry 晚到也一樣）
    if (!sel.length) { $('#ex-need').textContent = '先勾選要考的單元，再開始出題。'; return; }
    try { if (A && A.requireLogin && !A.requireLogin('做段考複習')) return; if (A && A.startActivity && !A.startActivity(sel[0].subj === 'geo' ? 'social' : sel[0].subj, start)) return; } catch (e) { }   // 額度：同 mistakes.html，先判斷、過了才出題；擋下＝後端說可以時自己再呼叫 start（地理同 geo.js 算 social）
    if (!ONE) { var all = picks(); all[ISL] = { keys: sel.map(function (u) { return u.key; }), n: CFG.n, timer: CFG.timer }; sv(PICK_KEY, all); }
    var me = who();
    poolsOf(sel).then(function (pools) {
      if (who() !== me) { PAPER = null; return resume(); }   // 載入途中換了帳號：不出這份
      if (bad) return noLoad('← 回去選範圍');
      var qs = build(pools, CFG.n);
      if (!qs.length) { app.innerHTML = '<div class="card"><p>這個範圍的題目載不出來，請換個範圍再試。</p><button class="btn" id="ex-back">← 回去選範圍</button></div>'; return; }
      PAPER = { who: who(), pid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), qs: qs, ans: qs.map(function () { return null; }), i: 0, n: CFG.n, names: namesOf(sel), end: CFG.timer ? Date.now() + qs.length * SEC * 1000 : 0, done: false };
      keep(); renderQ(); tick();
    });
  }
  function namesOf(sel) { var o = {}; sel.forEach(function (u) { o[u.key] = u; }); return o; }
  function poolsOf(sel) {
    app.innerHTML = '<div class="card ex-wait"><p>📚 準備題目中…</p></div>';
    return loadFor(sel).then(function () { var o = {}; sel.forEach(function (u) { var p = pool(W, u); if (p.length) o[u.key] = p; }); return o; });
  }
  function noLoad(back) { app.innerHTML = '<div class="card"><p role="alert">題目載不出來，可能是網路斷了。等一下再試一次。</p><div class="ex-row"><button type="button" class="btn primary" id="ex-retry">再試一次</button><button type="button" class="btn" id="ex-back">' + back + '</button></div></div>'; }
  // 現在是哪個帳號（票的 sub，同 sync.js acctId）；沒登入＝''
  function who() {
    var A = W.KidsAuth; if (!A || !A.configured()) return 'local'; if (!A.isLoggedIn()) return '';
    try { return String(JSON.parse(atob(A.token().split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub || 'me'); } catch (e) { return 'me'; }
  }
  // 頁面開著時換了帳號、登出（別的分頁、返回鍵叫回來的舊畫面、票過期）→ 收起這份卷子，照 resume 的規則重來
  function recheck() {
    if (!PAPER || PAPER.who === who()) return false;
    clearInterval(timer); PAPER = null; resume();
    if (!who()) $('#ex-need').textContent = '考卷先幫你收著。登入原本的帳號，再打開這一頁就能接著寫。';
    return true;
  }
  // 存／清／接回這個分頁的卷子
  function keep() { try { sessionStorage.setItem(SS_KEY, JSON.stringify(pack(ISL, PAPER))); } catch (e) { } }
  function drop() { PAPER = null; try { sessionStorage.removeItem(SS_KEY); } catch (e) { } }
  // 作答中＝一律接著寫；交卷後的成績＝只有重新整理、返回才顯示（從島上再進來＝重新選範圍）
  function resume() {
    var s = null, nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    try { s = JSON.parse(sessionStorage.getItem(SS_KEY)); } catch (e) { }
    if (!s || s.isl !== ISL || !Array.isArray(s.keys)) return renderPick();
    var me = who(); if (s.who !== me) { if (me) drop(); return renderPick(); }   // 別的帳號的＝丟掉；登出了＝收著，不顯示
    if (s.done && !/^(reload|back_forward)$/.test(nav.type)) return renderPick();
    var sel = units0().filter(function (u) { return s.keys.indexOf(u.key) >= 0; });
    poolsOf(sel).then(function (pools) {
      if (who() !== me) return resume();   // 載入途中換了帳號、登出 → 照現在的帳號重來
      var P = null; try { P = unpack(s, ISL, pools); } catch (e) { }
      if ((!P || P.qs.length < s.qs.length) && (bad || Array.isArray(s.qs) && s.qs.some(function (x) { return x && !pools[x[0]]; }))) return noLoad('這份不寫了，重新選範圍');   // 檔案沒載到：存檔原封不動
      if (!P) { drop(); return renderPick(); }
      P.names = namesOf(sel); PAPER = P;
      if (P.done) { score(); renderResult(); } else { renderQ(); tick(); }
    });
  }
  function unitName(k) { var u = PAPER.names[k]; return u ? u.title : k; }
  function subjIcon(k) { var s = R.subjects.filter(function (s) { return s.books.some(function (b) { return b.units.some(function (u) { return u.key === k; }); }); })[0]; return s ? s.icon : ''; }
  function inputHtml(q, v) {
    if (q.type === 'mc') return '<div class="ex-opts">' + q.opts.map(function (o, i) { return '<button type="button" class="ex-opt' + (v === i ? ' on' : '') + '" data-o="' + i + '">' + o + '</button>'; }).join('') + '</div>';
    if (q.type === 'frac') { v = v || {}; return '<div class="ex-frac"><input inputmode="numeric" data-f="w" aria-label="整數" value="' + esc(v.w || '') + '"><span class="ex-fnd"><input inputmode="numeric" data-f="n" aria-label="分子" value="' + esc(v.n || '') + '"><i></i><input inputmode="numeric" data-f="d" aria-label="分母" value="' + esc(v.d || '') + '"></span>' + (q.suf ? '<span>' + q.suf + '</span>' : '') + '</div><p class="muted ex-tip"><small>左邊是整數（沒有就空著），右邊上面分子、下面分母。</small></p>'; }
    if (q.type === 'ex') return W.EXUI.html(q.raw, 'v', v);
    return '<div class="ex-in"><input type="text" id="ex-v" autocomplete="off" autocapitalize="off" spellcheck="false"' + (q.type === 'num' ? ' inputmode="decimal"' : '') + ' value="' + esc(v || '') + '" aria-label="作答">' + (q.type === 'num' && q.raw.neg ? '<button type="button" class="btn ex-pm" data-pm="1" aria-label="正負號">±</button>' : '') + (q.type === 'num' && W.EXUI ? W.EXUI.slash(q.raw, 'ex-pm') : '') + (q.suf ? '<span>' + q.suf + '</span>' : '') + '</div>';
  }
  function renderQ() {
    var P = PAPER, q = P.qs[P.i], n = P.qs.length, left = P.ans.filter(function (a) { return a == null; }).length;
    app.innerHTML = (P.i === 0 && n < P.n ? '<p class="card ex-short">這個範圍只有 ' + n + ' 題，這次出 ' + n + ' 題。</p>' : '')
      + '<div class="ex-bar"><span>第 <b>' + (P.i + 1) + '</b> / ' + n + ' 題</span><span class="ex-tag">' + esc(subjIcon(q.key) + ' ' + unitName(q.key)) + '</span>' + (P.end ? '<span id="ex-clock" class="ex-clock"></span>' : '') + '</div>'
      + '<div class="ex-prog"><i style="width:' + Math.round((n - left) / n * 100) + '%"></i></div>'
      + '<div class="card ex-q' + (q.grp ? ' ex-psg' : '') + '">' + (q.ctx || '') + '<div><div class="ex-stem">' + q.stem + '</div>' + inputHtml(q, P.ans[P.i]) + '</div></div>'
      + '<div class="ex-nav"><button type="button" class="btn" id="ex-prev"' + (P.i ? '' : ' disabled') + '>← 上一題</button>'
      + (P.i < n - 1 ? '<button type="button" class="btn primary" id="ex-next">下一題 →</button>' : '') + '<button type="button" class="btn' + (P.i === n - 1 ? ' primary' : '') + '" id="ex-sub">交卷</button></div>'
      + '<div id="ex-msg" role="status"></div><div class="ex-nums" id="ex-nums" role="group" aria-label="題號"></div>';
    nums(); showClock(); turnT = Date.now();
  }
  // 題號列：寫過＝實框＋✓，沒寫＝虛框，現在這題＝粗框。重畫＝作答有變，「還有 N 題沒寫」的舊提醒一起收掉
  function nums() { var P = PAPER; $('#ex-msg').innerHTML = ''; $('#ex-nums').innerHTML = P.ans.map(function (a, i) { var d = a != null; return '<button type="button" data-n="' + i + '" class="ex-no' + (d ? ' ok' : '') + '"' + (i === P.i ? ' aria-current="true"' : '') + ' aria-label="第 ' + (i + 1) + ' 題，' + (d ? '寫過了' : '還沒寫') + '">' + (i + 1) + (d ? '<small>✓</small>' : '') + '</button>'; }).join(''); }
  // 有空白題：每次按「交卷」都列出沒寫的題號、換成兩顆鈕；askT、turnT＝連按兩下的第二下不算數（最後一題「交卷」會跑到「下一題」的位置）
  var askT = 0, turnT = 0;
  function ask(blank) {
    askT = Date.now();
    $('#ex-msg').innerHTML = '<div class="card ex-ask"><p>還有 <b>' + blank.length + '</b> 題沒寫：第 ' + blank.map(function (i) { return i + 1; }).join('、') + ' 題。</p><div class="ex-row"><button type="button" class="btn primary" id="ex-stay">繼續寫</button><button type="button" class="btn" id="ex-sure">確定交卷</button></div></div>';
    $('#ex-msg').scrollIntoView({ block: 'nearest' });
  }
  function readIn() {
    var P = PAPER, q = P.qs[P.i];
    if (q.type === 'frac') { var o = {}; [].forEach.call(document.querySelectorAll('[data-f]'), function (x) { o[x.getAttribute('data-f')] = x.value.trim(); }); P.ans[P.i] = o.w || o.n || o.d ? o : null; }
    else if (q.type === 'ex') { var a = W.EXUI.read(document, q.raw, 'v'); P.ans[P.i] = a.join('') ? a : null; }
    else if (q.type !== 'mc') { var x = $('#ex-v'); if (x) P.ans[P.i] = x.value.trim() || null; }
  }
  function go(i) { readIn(); PAPER.i = Math.max(0, Math.min(PAPER.qs.length - 1, i)); keep(); renderQ(); W.scrollTo(0, 0); }
  function onQ(e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || !PAPER || PAPER.done) return;
    if (b.hasAttribute('data-pm')) { var f = $('#ex-v'), s = f.value.trim(); f.value = /^[-−－]/.test(s) ? s.replace(/^[-−－]\s*/, '') : '−' + s; onInput(); return; }   // 同 grade.html pm()：iPad 數字鍵盤沒有負號
    if (b.hasAttribute('data-o')) { PAPER.ans[PAPER.i] = +b.getAttribute('data-o'); [].forEach.call(document.querySelectorAll('.ex-opt'), function (x) { x.classList.toggle('on', x === b); }); keep(); nums(); return; }
    if (b.hasAttribute('data-n')) return go(+b.getAttribute('data-n'));
    if (b.id === 'ex-prev') go(PAPER.i - 1);
    else if (b.id === 'ex-next') go(PAPER.i + 1);
    else if (b.id === 'ex-sub' && Date.now() - turnT > 600) { readIn(); var blank = PAPER.ans.map(function (a, i) { return a == null ? i : -1; }).filter(function (i) { return i >= 0; }); if (blank.length) ask(blank); else submit(); }
    else if (b.id === 'ex-stay') $('#ex-msg').innerHTML = '';
    else if (b.id === 'ex-sure' && Date.now() - askT > 600) { readIn(); submit(); }
  }
  function onInput() { readIn(); keep(); nums(); }
  var timer = null;
  function showClock() { var c = $('#ex-clock'); if (!c || !PAPER || !PAPER.end) return; var s = Math.max(0, Math.ceil((PAPER.end - Date.now()) / 1000)); c.textContent = '⏱️ ' + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); c.classList.toggle('ex-hurry', s <= 60); }
  function tick() { clearInterval(timer); if (!PAPER.end) return; timer = setInterval(function () { if (!PAPER || PAPER.done) { clearInterval(timer); return; } showClock(); if (Date.now() >= PAPER.end) { readIn(); submit(true); } }, 500); }

  // ---------- 3. 交卷 ----------
  function submit(timeout) {
    if (recheck()) return;
    var P = PAPER; if (P.done) return; P.done = true; P.timeout = !!timeout; clearInterval(timer); keep();
    score(); if (!sent(P.pid)) P.res.forEach(function (r) { mistake(W, r.q, r.ok, r); });
    renderResult(); W.scrollTo(0, 0);
  }
  // 這份交過了嗎（複製的分頁也算同一份）；沒有＝記下來
  function sent(id) { var L = ld(SENT_KEY, []); if (!Array.isArray(L)) L = []; if (L.indexOf(id) >= 0) return true; sv(SENT_KEY, L.concat(id).slice(-50)); return false; }
  function score() {
    var P = PAPER; P.res = P.qs.map(function (q, i) { var r = judge(W, q, P.ans[i]); r.q = q; r.v = P.ans[i]; return r; });
    P.S = summary(P.res);
  }
  // 「你的答案」
  function mine(q, v) {
    if (v == null) return '沒作答';
    if (q.type === 'mc') return q.opts[v];
    if (q.type === 'frac') return esc(v.w || '') + (v.n || v.d ? '<span class="fr"><span class="fr-n">' + esc(v.n || '　') + '</span><span class="fr-d">' + esc(v.d || '　') + '</span></span>' : '');
    if (q.type === 'ex') return W.EXUI.text(q.raw, v);
    return esc(v);
  }
  function renderResult() {
    var P = PAPER, S = P.S, wrong = P.res.filter(function (r) { return !r.ok; }), blank = wrong.filter(function (r) { return r.v == null; }).length;
    app.innerHTML = '<div class="card ex-score"><h1>' + (P.timeout ? '⏱️ 時間到，自動交卷' : '📝 交卷了') + '</h1><p class="ex-big"><b>' + S.score + '</b> 分</p><p>答對 ' + S.right + ' / ' + S.total + ' 題</p>'
      + '<p class="ex-daily">📋 這次段考複習<b>沒有</b>算進今天的每日清單（清單照舊看各科練習）。' + (wrong.length ? '答錯 ' + (wrong.length - blank) + ' 題' + (blank ? '、沒寫 ' + blank + ' 題' : '') + '，已經放進錯題本。' : '全部答對，錯題本沒有新增。') + '</p></div>'
      + (S.weak.length ? '<div class="card ex-weak"><h2>最需要再練的單元</h2>' + S.weak.map(function (u, i) { var x = P.names[u.key] || {}; return '<div class="ex-wr"><span>' + (i + 1) + '. ' + esc(subjIcon(u.key) + ' ' + (x.title || u.key)) + '　<b>' + u.pct + '%</b>（' + u.right + '/' + u.total + '）</span>' + (x.href ? '<a class="btn small" href="' + esc(x.href) + '">去練這個單元 →</a>' : '') + '</div>'; }).join('') + '</div>' : '<div class="card"><p>🎉 每個單元都全對！</p></div>')
      + '<div class="card ex-units-r"><h2>各單元答對率</h2><table class="ex-t"><thead><tr><th>單元</th><th>答對</th><th>答對率</th></tr></thead><tbody>' + S.units.map(function (u) { return '<tr><td>' + esc(subjIcon(u.key) + ' ' + unitName(u.key)) + '</td><td>' + u.right + '/' + u.total + '</td><td>' + u.pct + '%</td></tr>'; }).join('') + '</tbody></table></div>'
      + (wrong.length ? '<details class="card ex-wl"><summary>看答錯' + (blank ? '、沒寫' : '') + '的題（' + wrong.length + '）</summary>' + wrong.map(function (r) { return '<div class="ex-w">' + (r.q.grp ? r.q.ctx.replace(' open>', '>') : '') + '<div class="ex-stem">' + r.q.stem + '</div><p>你的答案：<b>' + mine(r.q, r.v) + '</b></p>' + (r.msg && r.v != null ? '<p>💡 ' + r.msg + '</p>' : '') + '<p>正確答案：<b>' + r.ans + '</b></p>' + (r.why ? '<p class="muted">' + r.why + '</p>' : '') + '</div>'; }).join('') + '</details>' : '')
      + '<div class="ex-nav"><button type="button" class="btn primary" id="ex-again">同一個範圍再考一次</button><button type="button" class="btn" id="ex-back">改範圍</button><a class="btn" href="index.html#island/' + esc(ISL) + '">回島上</a></div>';
  }

  app.addEventListener('change', function (e) { if (!PAPER) onPick(e); });
  app.addEventListener('input', function () { if (PAPER && !PAPER.done) onInput(); });
  app.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b) return;
    if (b.id === 'ex-go') return start();
    if (b.id === 'ex-first') return onlyFirst();
    if (b.id === 'ex-clear') { PICK = {}; return repick(); }
    if (b.id === 'ex-again') { PICK = {}; Object.keys(PAPER.names).forEach(function (k) { PICK[k] = 1; }); return start(); }   // 額度沒過＝成績留在原地；出得了題，start 才換掉舊卷
    if (b.id === 'ex-retry') return location.reload();
    if (b.id === 'ex-back') { drop(); clearInterval(timer); renderPick(); W.scrollTo(0, 0); return; }
    if (PAPER) onQ(e);
  });
  app.addEventListener('keydown', function (e) { if (e.key === 'Enter' && PAPER && !PAPER.done && e.target.tagName === 'INPUT') { e.preventDefault(); var n = $('#ex-next'); if (n) { n.click(); var x = document.querySelector('.ex-q input'); if (x) x.focus(); } } });
  W.addEventListener('storage', function (e) { if (e.key === 'kids_jwt' || e.key === null) recheck(); });
  W.addEventListener('pageshow', function (e) { if (e.persisted) recheck(); });
  var leaving = false;
  W.addEventListener('beforeunload', function (e) { if (PAPER && !PAPER.done && !leaving) { e.preventDefault(); e.returnValue = ''; } });
  // 作答中按頂列「← 回學習站」：先問（iPad Safari 不跳 beforeunload）
  var bar = document.querySelector('.mbar');
  if (bar) bar.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || !PAPER || PAPER.done) return;
    if (W.confirm('考卷還沒交，離開的話這次寫的會不見。確定要離開嗎？')) { leaving = true; drop(); } else e.preventDefault();
  });
  initRanges(); resume();
  EX._ui = { get paper() { return PAPER; }, get ranges() { return R; }, get pick() { return PICK; }, cfg: CFG, island: ISL };
})(typeof window !== 'undefined' ? window : globalThis);
