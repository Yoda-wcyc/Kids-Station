/* exam.js — 題庫、抽題、判分、記錯題（KidsExam；純函式，複習區 review/ 和考卷 paper/ 共用；2026-12-10 段考複習做的，2026-12-31 併進複習區後，自己的畫面拿掉了）。
   題目一律用各科現有的題庫與出題引擎（不另寫題）：數學 math/grade.js（MG.bank）、英文 engine.js（課本題 tb:）、社會自然五六年級 mindmap/exam.js（MMExam.unitPaper）、
     國一自然 同上＋sgen.js、國一社會 social7（S7 單元測驗＋練習）、地理 geo/geo.js（Geo.unit）、國文 chinese/jh/jh-core.js（JC.bank＋toMc）、五六年級國語 chinese/g5/data（語文能力 7 單元，不分版本，不在課程地圖、不算完成率）。
   範圍＝課程地圖（KidsCompletion.catalog）的單元，經 KidsGrades.only 只留這座島；被章節鎖鎖住的（KidsLock.isLocked）照列、標「🔒 家長鎖住」、預設不勾。
   紀錄：只記錯題（各科現有格式：KidsMistakes.record／英文 ke_mistakes）；不算每日清單、不給學習幣、不記單元完成。
   Node：node test/exam.test.js。 */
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
  // 做錯題用的（mkPool）：五年級數學練習頁的純函式
  var MK_LIB = { g5a2: ['math/short-division.js', 'math/gcd-word.js', 'math/paper.js'], g5a3: ['math/short-division.js', 'math/gcd-word.js', 'math/multiples.js', 'math/paper.js'], g5a4: ['math/fraction.js', 'math/paper.js'], g5a5: ['math/paper.js'], g5a6: ['math/fracadd.js', 'math/paper.js'], g5a1: ['math/paper.js'], g5a7: ['math/paper.js'], g5a8: ['math/paper.js'], g5a9: ['math/paper.js'], g5a10: ['math/paper.js'] };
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
    return { k: 'chinese', name: '國語', icon: '📝', books: [{ name: '語文能力（' + (root.KidsGrades && root.KidsGrades.g5Name && root.KidsGrades.g5Name() === '六年級' ? '' : '五年級，') + '不分版本）', units: us.map(function (x) { return { key: x[0], kind: 'c5', uid: x[0], subj: 'chinese', title: x[1], href: 'review/index.html?u=' + x[0], locked: false }; }) }] };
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

  // ---------- 錯題本裡、題庫以外的錯題（2026-12-31：複習卷一定要包含以前的錯題）----------
  /* 練習頁自己出的題（短除法、倍數、分數比大小、異分母加減、紙本錯題、社會自然的填空／背架構／閃卡）不在上面的題庫裡，用錯題本那一筆做成一題。
     題目整份帶在卷子裡（x＝純文字，畫面一律跳脫；分數寫 [[1/2]]），別台打開也看得到：
     x＝{t:'mc'|'num'|'frac'|'text'|'list', s:題目, a:正解（mc＝第幾個、frac＝[整數,分子,分母]、list＝數字陣列）, o?:選項, f?:單位, w?:解說, v?:list 的正解寫法, g?:哪一科的錯題本}
     要看圖、拖拉、一題好幾格不同格式的做不成（留在錯題本原來的頁面練）→ 回 null。 */
  var fx = function (t) { return String(t == null ? '' : t).replace(/(\d+)\/(\d+)/g, '[[$1/$2]]').replace(/ ?又 ?(?=\[\[)/g, ' '); };
  function mkMath(W, id, p) {
    var q, m;
    switch (p.type) {
      case 'fracadd': q = W.FA && W.FA.fromId(id); return q && { t: 'frac', s: fx(W.FA.qtxt(q)) + ' ＝ ？', a: [q.ans.w, q.ans.n, q.ans.d], w: fx(W.FA.steps(q).join('。')) };
      case 'fraction': q = W.FRC && W.FRC.fromMistake(p); return q && { t: 'mc', s: (q.c != null ? fx(q.text) + ' ' : '○ 裡要填什麼？ ') + fx(W.FRC.txt(q.A)) + ' ○ ' + fx(W.FRC.txt(q.B)), o: ['＞', '＜', '＝'], a: ['>', '<', '='].indexOf(q.ans) };
      case 'multiples': q = W.MUL && W.MUL.fromMistake(p); if (!q || q.kind === 'last') return null;
        m = q.kind === 'circle' || q.kind === 'both' ? q.nums.join('、') + '：' + q.text.replace('點出來', '全部寫出來') : q.kind === 'board' ? '■、★ 各代表一個數字。' + q.sym.join('') + ' 是 ' + q.m + ' 的倍數，這個數最大和最小分別是多少？' : q.text;
        return { t: 'list', s: m, a: q.kind === 'circle' || q.kind === 'both' ? q.ans.map(function (i) { return q.nums[i]; }) : q.ans, v: W.MUL.answerText(q) };
      case 'gcd': if (!Array.isArray(p.nums) || !W.SD) return null; m = p.nums.join('、'); var g = W.SD.gcdAll(p.nums), l = W.SD.lcmAll(p.nums);
        return p.nums.length === 2 ? { t: 'list', s: m + ' 的最大公因數和最小公倍數各是多少？（先寫最大公因數，再寫最小公倍數）', a: [g, l], v: '最大公因數 ' + g + '，最小公倍數 ' + l } : { t: 'num', s: m + ' 的' + (p.mode === 'lcm' ? '最小公倍數' : '最大公因數') + '是多少？', a: p.mode === 'lcm' ? l : g };
      case 'gcdword': q = W.GW && W.GW.build(p.t, p.v); if (!q || typeof q.ask.ans !== 'number') return null;
        return { t: 'num', s: q.text.replace(/\{(\d+)\}/g, function (_, i) { return q.toks[i].n; }) + q.ask.q, a: q.ask.ans, f: q.ask.unit, w: q.ask.hint };
      case 'paper': q = W.PAPER && W.PAPER.fromMistake(p); if (!q || q.fig || q.parts.length !== 1) return null; m = q.parts[0];
        if (m.t === 'choice') return { t: 'mc', s: q.text, o: m.opts, a: m.ans, w: q.why };
        if (m.t === 'num' && typeof m.ans === 'number') return { t: 'num', s: q.text, a: m.ans, f: m.suf || (m.units || [])[0] || '', w: q.why };
        if (m.t === 'multi') return { t: 'list', s: q.text, a: m.ans, v: m.ans.join('、') + (m.suf ? ' ' + m.suf : ''), w: q.why };
        if (m.t === 'frac') return { t: 'frac', s: q.text, a: [0, m.n, m.d], f: m.suf || '', w: q.why };
    }
    return null;
  }
  function mkMind(W, u, id, p) {
    var D = u.subj === 'science' ? W.DATA_SCIENCE : W.DATA_SOCIAL, U = ((D && D.units) || []).filter(function (x) { return x.id === u.uid; })[0], s = String(p.s || ''), a = String(p.a || '');
    if (!s || !a) return null;
    if (p.k === 'w') return s.indexOf(a) < 0 ? null : { t: 'text', s: '填空：' + s.split(a).join('＿＿＿'), a: a, w: s, al: ((D && D.alts) || {})[a] };
    if (p.k === 'F') return s.indexOf(a) >= 0 ? { t: 'text', s: '填空：' + s.split(a).join('＿＿＿'), a: a, w: s } : { t: 'text', s: '這是在說哪一個名詞？ ' + s, a: a, w: s };
    if (p.k !== 'a' || !U) return null;
    var nid = id.split('|a|')[1], all = [], walk = function (n, par) { [].concat(n.lessons || [], n.topics || [], n.subs || [], n.children || []).forEach(function (c) { all.push({ id: c.id, t: c.title, par: par }); walk(c, c.id); }); }; walk(U, '');
    var me = all.filter(function (x) { return x.id === nid; })[0], sib = {}; if (!me) return null; all.forEach(function (x) { if (x.par === me.par) sib[x.t] = 1; });
    var op = shuffle(all.map(function (x) { return x.t; }).filter(function (t, i, L) { return t && !sib[t] && L.indexOf(t) === i; }), seeded(id)).slice(0, 3);
    return op.length < 2 ? null : { t: 'mc', s: '架構圖的空格要填哪一個？ ' + s, o: [a].concat(op), a: 0 };
  }
  // 錯題本裡這個單元、題庫沒有（have）的錯題 → 題目
  function mkPool(W, u, have, rand) {
    var K = W.KidsMistakes, out = []; if (!K || !K.loadAll || !K._core || ['math', 'social', 'science', 'science7'].indexOf(u.kind) < 0) return out;
    var b = {}; try { b = K.loadAll()[u.subj] || {}; } catch (e) { }
    Object.keys(b).sort().forEach(function (id) {
      var e = b[id], p = e && e.p, x = null; if (!e || e.d || !p || have[id] || K._core.unitOf(u.subj, id, p) !== u.uid) return;
      try { x = u.kind === 'math' ? mkMath(W, id, p) : mkMind(W, u, id, p); } catch (er) { x = null; }
      if (x) { x.g = u.subj; Object.keys(x).forEach(function (k) { if (x[k] == null || x[k] === '') delete x[k]; }); out.push(mkItem(u.key, id, x, rand)); }
    });
    return out;
  }
  function mkOk(x) {   // 卷子字串帶進來的題目：格式不對就不收
    var s = function (v, n) { return typeof v === 'string' && v.length <= n; }, N = function (v) { return typeof v === 'number' && isFinite(v); };
    return !!x && typeof x === 'object' && s(x.s, 600) && x.s && (x.w == null || s(x.w, 900)) && (x.f == null || s(x.f, 20)) && (x.v == null || s(x.v, 200)) && (x.al == null || (Array.isArray(x.al) && x.al.every(function (v) { return s(v, 60); })))
      && ['math', 'social', 'science'].indexOf(x.g) >= 0 && (x.t === 'mc' ? Array.isArray(x.o) && x.o.length > 1 && x.o.length < 10 && x.o.every(function (v) { return s(v, 200); }) && x.a >= 0 && x.a < x.o.length && x.a === Math.floor(x.a)
        : x.t === 'num' ? N(x.a) : x.t === 'text' ? s(x.a, 60) && !!x.a : x.t === 'frac' ? Array.isArray(x.a) && x.a.length === 3 && x.a.every(N) && x.a[2] > 0 : x.t === 'list' ? Array.isArray(x.a) && x.a.length > 0 && x.a.length < 30 && x.a.every(N) : false);
  }
  var fhtml = function (t) { return esc(t).replace(/\[\[(\d+)\/(\d+)\]\]/g, '<span class="fr"><span class="fr-n">$1</span><span class="fr-d">$2</span></span>'); };
  function mkItem(key, id, x, rand) {
    var q = { key: key, kind: 'mk', id: id, type: x.t === 'list' ? 'text' : x.t, cat: x.t === 'mc' ? 'mc' : 'fill', stem: fhtml(x.s), ctx: '', suf: esc(x.f || ''), raw: {}, x: x };
    if (x.t === 'mc') { q.a = x.a; q.ord = x.o.join('') === '＞＜＝' ? [0, 1, 2] : shuffle(x.o.map(function (_, i) { return i; }), rand || Math.random); q.opts = q.ord.map(function (i) { return fhtml(x.o[i]); }); }
    return q;
  }
  function mkJudge(q, v, blank) {
    var x = q.x, r = { ok: false, ans: '', why: fhtml(x.w || '') }, half = function (s) { return String(s).replace(/[\uff01-\uff5e]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }).replace(/[\s　。.]+$/g, '').replace(/^\s+/, ''); };
    if (x.t === 'mc') { r.ok = !blank && q.ord[v] === x.a; r.ans = fhtml(x.o[x.a]); }
    else if (x.t === 'num') { r.ans = esc(x.a + (x.f ? ' ' + x.f : '')); var n = blank ? '' : numIn(v, x.f).replace(/,/g, ''); r.ok = n !== '' && Math.abs(+n - x.a) < 1e-9; }
    else if (x.t === 'text') { r.ans = esc(x.a); r.ok = !blank && [x.a].concat(x.al || []).some(function (a) { return half(a) === half(v); }); }
    else if (x.t === 'list') {
      r.ans = esc(x.v || x.a.join('、')); var L = blank ? [] : (half(v).match(/\d+(\.\d+)?/g) || []).map(Number), so = function (a) { return a.slice().sort(function (c, d) { return c - d; }).join(); }; r.ok = so(L) === so(x.a);
    } else {
      var a = x.a; r.ans = fhtml((a[0] ? a[0] + ' ' : '') + (a[1] ? '[[' + a[1] + '/' + a[2] + ']]' : a[0] ? '' : '0')) + (x.f ? ' ' + esc(x.f) : '');
      if (!blank) { var w = +(v.w || 0), t = +(v.n || 0), d = v.d === '' || v.d == null ? 1 : +v.d; if (d > 0 && [w, t, d].every(function (k) { return k >= 0 && k === Math.floor(k); }) && (w * d + t) * a[2] === (a[0] * a[2] + a[1]) * d) { var g = function (m, k) { return k ? g(k, m % k) : m; }; if (t && g(t, d) !== 1) r.msg = '一樣大，但還可以再約分，約到最簡。'; else if (t >= d) r.msg = '一樣大，但要寫成帶分數。'; else r.ok = true; } }
    }
    return r;
  }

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
    if (q.kind === 'mk') return mkJudge(q, v, blank);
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
        case 'mk': { var bk = K && (K.loadAll()[q.x.g] || {})[q.id]; return bk && !bk.d ? K.record(q.x.g, q.id, !!ok, null) : null; }   // 只動已經在錯題本的那一筆（資料照舊）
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
    var mk = []; (by.math || []).forEach(function (u) { (MK_LIB[u] || []).forEach(function (f) { if (mk.indexOf(f) < 0) mk.push(f); }); });
    return Object.keys(by).reduce(function (p, k) { return p.then(function () { return hostList(k, by[k], base); }); }, Promise.resolve()).then(function () { return seq(mk, base); });
  }

  var EX = { SS_KEY: SS_KEY, numIn: numIn, uniqFirst: uniqFirst, pack: pack, unpack: unpack, NS: NS, SEC: SEC, PICK_KEY: PICK_KEY, SRC: SRC, MK_LIB: MK_LIB, ORDER: ORDER, hostScripts: hostScripts, unitOf: unitOf, ranges: ranges, allUnits: allUnits, defaults: defaults,
    plan: plan, arrange: arrange, build: build, shuffle: shuffle, seeded: seeded, pool: pool, judge: judge, mkPool: mkPool, mkItem: mkItem, mkOk: mkOk, mistake: mistake, enMistake: enMistake, summary: summary, enEngine: enEngine,
    loadFor: loadFor, loadBad: function () { return bad; }, EN_CAT: EN_CAT };
  root.KidsExam = EX;
  if (typeof module !== 'undefined' && module.exports) module.exports = EX;
})(typeof window !== 'undefined' ? window : globalThis);
