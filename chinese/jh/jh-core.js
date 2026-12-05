/* chinese/jh/jh-core.js — 國中國文引擎的規則（純函式：不碰 DOM、不碰 localStorage、不連網；瀏覽器 window.JC 與 Node 共用）。
   規格正本：G:\Yoda x Claude\_deploy\kids-member\docs\JH_CHINESE_SPEC.md（§2 題型與 id、§2-4 四分頁、§3-4 對照課文題、§4-5 kids_jh_zh 格式）。
   內容包作者照 data/JH_CHINESE_FORMAT.md（站台根目錄 data/）寫 chinese/jh/data/t/<篇碼>.js，檔案裡呼叫 JC.text({...}) 登記。
   - 題目 id＝jc:<單元 id>:<題型碼><n>（日後不准改號）；RANGE＝每個題型碼的 n 上限與同步格子起點（§2-1，JH-S 的 codec 用 slot()）。
   - CFG＝每種配置（A／B／C／S／Z1／Z2）每個題型幾題（§1-1，check.js 照這張表驗題數）。
   - toMc(q, t)：資料裡的一題 → QuizKit 的 mc 題（洗牌在頁面用 rng(題目 id＋第幾輪) 做，同一輪重新整理順序不變）。
   - genPaste(貼上文字, vocab)：對照課文三種題（克漏字 p、字形找錯 t、段落排序 o），同一份輸入一定產生同一份題目；只回傳題目，不存檔。
   - 進度（本機 kids_jh_zh，§4-5）：bumpOk／roundDone／testDone／mockDone 都是「給舊物件 → 回新物件」，存檔由 jh.js 的 saveZh 一處做。
   - unitDone(rec, kind)：完成判定（練習一輪 ≥ 80%＋單元測驗 ≥ 80；自學只看練習），completion.js（JC-W）接線時直接呼叫這支。
   著作權固定文字在 TXT（§3-3，不准改字；test/jh-chinese.test.js 逐字比對頁面）。 */
(function (root) {
  'use strict';
  var QK = root.QuizKit || (typeof require === 'function' ? require('../../quizkit.js') : null);

  // 題型碼：[n 上限, 同步格子起點]（§2-1；s 是語文常識單元專用，格子從 0 起）
  var RANGE = { y: [8, 0], x: [8, 8], c: [12, 16], r: [6, 28], m: [10, 34], k: [8, 44], d: [8, 52], p: [10, 60], t: [6, 70], o: [2, 76], s: [30, 0] };
  var NAME = { y: '字音', x: '字形', c: '詞義', r: '修辭', m: '文意', k: '國學常識', d: '閱讀測驗', s: '語文常識', p: '對照課文・克漏字', t: '對照課文・找錯字', o: '對照課文・段落排序' };
  // 每種配置的題數（§1-1；不含對照課文 p／t／o，那是家長貼上後本機產生）
  var CFG = {
    A: { y: 4, x: 4, c: 12, r: 4, m: 8, k: 6, d: 8 },
    B: { y: 6, x: 6, c: 8, r: 6, m: 8, k: 6, d: 4 },
    C: { y: 6, x: 6, c: 8, r: 5, m: 4, k: 6, d: 8 },
    S: { s: 30 },
    Z1: { c: 6, m: 6, k: 4, d: 4 },
    Z2: { k: 4, d: 8 }
  };
  var PD_CFG = { A: 1, B: 1, Z1: 1 };   // 站上放全文的配置（S＝本站原創說明，沒有課文）
  var PUB = { hl: '翰林', kh: '康軒', ny: '南一' }, PUBV = { hl: 'h', kh: 'k', ny: 'n' }, VPUB = { h: 'hl', k: 'kh', n: 'ny' };
  var GRADE = { J1: '國一', J2: '國二', J3: '國三' };
  var RHET = ['擬人', '譬喻', '誇飾', '排比', '映襯', '倒反', '類疊', '設問', '轉化', '對偶', '摹寫', '引用', '借代', '層遞', '頂真', '呼告', '感嘆', '象徵'];
  var PASS = 80, ROUND = 15, ROUND_Z = 10, TEST_N = 20, MOCK_N = 30;
  var PASTE_ONE = 12000, PASTE_ALL = 200000;
  var UNIT_RE = /^(hl|kh|ny)-g([7-9])([ab])-([uyz])(\d{1,2})$/;
  var QID_RE = /^jc:((?:hl|kh|ny)-g[7-9][ab]-[uyz]\d{1,2}):([yxcrmkdptos])(\d{1,2})$/;
  var MOCK_RE = /^(hl|kh|ny)-g[7-9][ab]-m[1-3]$/;
  // §3-3 固定文字（不准改字）
  var TXT = {
    copy: '著作權屬原作者與出版社，本站不提供全文。',
    paste: '請從孩子的課本自己輸入或貼上。只存在這台裝置：不會上傳、不會同步到別台、不會公開；換 iPad 或清除瀏覽器資料就要重貼。',
    gen: '以下題目由這台裝置上家長貼上的課文產生，著作權屬原作者與出版社。',
    pd: function (author, when) { return '本文作者 ' + author + '（' + when + '）著作財產權已屆滿，屬公共領域；注釋與白話翻譯為本站自寫。'; }   // when＝'1948 年卒'；古籍沒有卒年＝朝代（'先秦'）
  };
  function pdWhen(t) { var d = death(t && t.life); return d ? d + ' 年卒' : String((t && t.era) || ''); }

  // ---------- 小工具 ----------
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = hash(seed) || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function plain(s, n) { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return n && s.length > n ? s.slice(0, n - 1) + '…' : s; }
  var cjk = function (s) { var m = String(s == null ? '' : s).match(/[\u3400-\u9fff\uf900-\ufaff]/g); return m ? m.length : 0; };
  function death(life) { var m = /(\d{3,4})\D*$/.exec(String(life || '')); return m && /[–-]\s*\d/.test(String(life)) ? +m[1] : null; }   // '1898–1948' → 1948；'1949–'（在世）→ null

  // ---------- 資料登記（data/t/<篇碼>.js 呼叫 JC.text） ----------
  var T = {};
  function text(o) { if (o && o.id) T[o.id] = o; return o; }

  // ---------- 單元、題目 id ----------
  function track(uid) { var m = UNIT_RE.exec(String(uid || '')) || /-g([7-9])[ab]-/.exec(String(uid || '')); if (!m) return ''; var g = +(m[2] || m[1]); return g === 7 ? 'J1' : g === 8 ? 'J2' : 'J3'; }
  function kindOf(uid) { var m = UNIT_RE.exec(String(uid || '')); return m ? m[4] : ''; }
  function qid(uid, code) { return 'jc:' + uid + ':' + code; }
  function parseQid(id) { var m = QID_RE.exec(String(id || '')); return m ? { u: m[1], code: m[2] + m[3], t: m[2], n: +m[3] } : null; }
  // 題型碼＋n → 同步格子（超出範圍＝-1；s 只准用在語文常識單元）
  function slot(code) { var m = /^([yxcrmkdptos])(\d{1,2})$/.exec(String(code || '')), r = m && RANGE[m[1]]; if (!r) return -1; var n = +m[2]; return n >= 1 && n <= r[0] ? r[1] + n - 1 : -1; }
  var isPd = function (cfg) { return !!PD_CFG[cfg]; };

  // 目錄：catalog.js 的 window.JC_CATALOG＝{books:[{key, pub, book, name, ready, units:[[單元id, 'u'|'y'|'z', 篇碼, 配置, 課名, 待核對?]], mocks:[[id, [單元id…]]]}]}
  function units(cat) {
    var out = [];
    ((cat && cat.books) || []).forEach(function (b) {
      (b.units || []).forEach(function (u, i) { out.push({ id: u[0], kind: u[1], tid: u[2], cfg: u[3], title: u[4], chk: !!u[5], book: b, idx: i }); });
    });
    return out;
  }
  function unit(cat, uid) { return units(cat).filter(function (u) { return u.id === uid; })[0] || null; }
  function mock(cat, mid) {
    var r = null;
    ((cat && cat.books) || []).forEach(function (b) { (b.mocks || []).forEach(function (m) { if (m[0] === mid) r = { id: m[0], units: m[1], book: b, n: +mid.slice(-1) }; }); });
    return r;
  }
  function bookLabel(b) { return '📙 國文 ' + b.name + '（' + (PUB[b.pub] || b.pub) + '）'; }
  function unitNo(u) { var m = UNIT_RE.exec(u.id); if (!m) return ''; return m[4] === 'u' ? '第 ' + m[5] + ' 課' : m[4] === 'y' ? '語文常識' + '一二三'.charAt(m[5] - 1) : '自學' + '一二三'.charAt(m[5] - 1); }

  // 冊的排序與字樣（§5-3，平台 subjects.js 由 JC-P 照這個規則接；這頁的冊列表先用）
  // view＝目前檢視年級；v＝KidsVersions.chosen('chinese')（''｜'h'｜'k'｜'n'）。回傳 {books:[{b, open}], note}
  function orderBooks(books, view, v) {
    var tk = function (b) { return track('x-' + b.book + '-'); }, pub = VPUB[v] || '';
    var score = function (b) { var t = tk(b) === view, p = pub && b.pub === pub; return p && t ? 0 : t ? 1 : p ? 2 : 3; };
    var list = (books || []).map(function (b, i) { return { b: b, s: score(b), i: i }; }).sort(function (x, y) { return x.s - y.s || x.i - y.i; });
    var top = list.length ? list[0].s : 3, note = '';
    if (v === 'n') note = '南一版國文還沒做，先列出已做好的版本；跟南一同一課的單元有標記。';
    else if (pub && top === 1) {
      var others = list.filter(function (x) { return x.s === 1; }).map(function (x) { return PUB[x.b.pub]; }).filter(function (p, i, a) { return a.indexOf(p) === i; });
      note = PUB[pub] + '版' + (GRADE[view] || '') + '國文還沒做，先給你' + others.join('、') + '版。';
    }
    return { books: list.map(function (x) { return { b: x.b, open: x.s === top && top <= 1 }; }), note: note };
  }

  // ---------- 題目 ----------
  function bank(t) { var ret = (t && t.retired) || []; return ((t && t.q) || []).filter(function (q) { return ret.indexOf(q.id) < 0; }); }
  function qOf(t, code) { return bank(t).filter(function (q) { return q.id === code; })[0] || null; }
  function psgOf(t, id) { return ((t && t.psg) || []).filter(function (p) { return p.id === id; })[0] || null; }
  // 題幹（給畫面與錯題本）
  function prompt(q) {
    var c = String(q.id || '').charAt(0);
    if (q.k === 'ord') return '把這幾段的開頭，排回課文原本的順序：';
    if (c === 'y') return '「' + q.w + '」的「' + String(q.w).charAt((q.at || 1) - 1) + '」怎麼念？';
    if (c === 'x') return '選出「＿」裡正確的字：';
    if (c === 'c') return '句子裡「' + q.w + '」的意思是？';
    if (c === 'r') return q.q || '下面這一句用了哪一種修辭？';
    if (c === 'p') return '選出最適合填進「＿＿」的詞：';
    if (c === 't') return '這一句有一個錯字，是哪一個？';
    return q.q || '';
  }
  // 題目附帶的文字（例句、段落、短文），畫面另外框起來
  function ctx(q, t) {
    var c = String(q.id || '').charAt(0);
    if (c === 'm' && q.ref && t && t.body) return { kind: 'par', title: '第 ' + q.ref + ' 段', text: t.body[q.ref - 1] || '' };
    if (c === 'd') { var p = psgOf(t, q.psg); return p ? { kind: 'psg', title: p.title || '短文', text: p.text, src: p.src || '' } : null; }
    return q.s ? { kind: 's', text: q.s } : null;
  }
  // 資料的一題 → QuizKit（mc：{q, opts, a, why}；段落排序：order）
  function toMc(q, t) {
    if (q.k === 'ord') return { type: 'order', q: prompt(q), items: q.items.slice(), why: q.ex || '照課文原本的段落順序。' };
    return { type: 'mc', q: prompt(q), opts: q.o.slice(), a: q.a, why: q.ex || '', ctx: ctx(q, t) };
  }
  function answerText(q) { return q.k === 'ord' ? '' : q.o[q.a]; }
  // 錯題本的 p（§2-3）：題幹 ≤ 30 字、正解 ≤ 10 字；對照課文題只放固定字樣、沒有 ans（貼上的課文絕不進錯題）
  function mkP(u, t, q) {
    var c = String(q.id).charAt(0), title = (t && t.title) || u.title;
    if (c === 'p' || c === 't' || c === 'o') return { a: u.id, q: q.id, t: title, s: '〈' + title + '〉對照課文第 ' + (slot(q.id) - 59) + ' 題' };
    var s = c === 'x' || c === 'r' ? q.s : c === 'c' ? '「' + q.w + '」' + (q.s ? '：' + q.s : '') : prompt(q);
    return { a: u.id, q: q.id, t: title, s: plain(s, 30), ans: plain(answerText(q), 10) };
  }

  // ---------- 組卷 ----------
  // 練習一輪：rng(單元＋第幾輪) 洗牌，答對過 2 次的題往後放（穩定），取前 n 題
  function pickRound(qs, okN, n, seed) {
    var a = shuffle(qs, rng(seed));
    return a.filter(function (q) { return okN(q.id) < 2; }).concat(a.filter(function (q) { return okN(q.id) >= 2; })).slice(0, n);
  }
  // 段考模擬：範圍單元輪流各抽一題，抽滿 n 題（沒有資料檔的單元跳過）；回傳 [{u, q}]
  function pickMock(pairs, n, seed) {
    var r = rng(seed), pools = pairs.map(function (x) { return shuffle(bank(x.t), r).map(function (q) { return { u: x.u, t: x.t, q: q }; }); }), out = [];
    for (var k = 0; out.length < n && pools.some(function (p) { return p.length; }); k++) { var p = pools[k % pools.length]; if (p.length) out.push(p.shift()); }
    return out;
  }
  function roundSize(u) { return u.kind === 'z' ? ROUND_Z : ROUND; }
  function hasTest(u) { return u.kind !== 'z'; }
  // states：[{done, right}] → 分數
  function grade(states) {
    var n = states.length, ok = states.filter(function (s) { return s.done && s.right; }).length, pct = n ? Math.round(ok / n * 100) : 0;
    return { ok: ok, n: n, pct: pct, pass: pct >= PASS, all: states.every(function (s) { return s.done; }) };
  }

  // ---------- 進度 kids_jh_zh（§4-5）：{u:{單元:{ok:{碼:次數≤2}, best, test, n, at}}, m:{段考模擬:分數}} ----------
  function norm(s) { s = s && typeof s === 'object' ? s : {}; return { u: s.u && typeof s.u === 'object' ? s.u : {}, m: s.m && typeof s.m === 'object' ? s.m : {} }; }
  function rec(s, uid) { return norm(s).u[uid] || {}; }
  function okN(s, id) { var p = parseQid(id); return p ? Math.min(2, +((rec(s, p.u).ok || {})[p.code]) || 0) : 0; }
  function clone(s) { return JSON.parse(JSON.stringify(norm(s))); }
  function bumpOk(s, id) { var p = parseQid(id); s = clone(s); if (!p) return s; var r = s.u[p.u] = s.u[p.u] || {}, o = r.ok = r.ok || {}; o[p.code] = Math.min(2, (+o[p.code] || 0) + 1); return s; }
  // 完成判定（completion.js 由 JC-W 接；kind＝'u'|'y'|'z'）：自學只看練習 ≥ 80%；其他練習 ≥ 80% 且單元測驗 ≥ 80
  function unitDone(r, kind) { r = r || {}; return (+r.best || 0) >= PASS && (kind === 'z' || (+r.test || 0) >= PASS); }
  function stamp(r, kind, now) { if (!r.at && unitDone(r, kind)) r.at = now; }
  function roundDone(s, uid, pct, now) { s = clone(s); var r = s.u[uid] = s.u[uid] || {}; r.best = Math.max(+r.best || 0, pct); r.n = Math.min(99, (+r.n || 0) + 1); stamp(r, kindOf(uid), now); return s; }
  function testDone(s, uid, score, now) { s = clone(s); var r = s.u[uid] = s.u[uid] || {}; r.test = Math.max(+r.test || 0, score); stamp(r, kindOf(uid), now); return s; }
  function mockDone(s, mid, score) { s = clone(s); s.m[mid] = Math.max(+s.m[mid] || 0, score); return s; }

  // ---------- 對照課文題（§3-4；本機現場產生，題目內容不存檔） ----------
  function paras(raw) { return String(raw == null ? '' : raw).split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function sentences(raw) { var out = []; paras(raw).forEach(function (p) { (p.match(/[^。！？；]+[。！？；」』]*/g) || []).forEach(function (s) { s = s.trim(); if (s) out.push(s); }); }); return out; }
  function findSent(sents, w) { for (var i = 0; i < sents.length; i++) if (sents[i].indexOf(w) >= 0) return sents[i]; return null; }
  // 同一句裡挑 n 個不同的中文字（平均間隔，可重現），一定含 must
  function charsOf(s, must, n) {
    var cs = (s.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).filter(function (c, i, a) { return c !== must && a.indexOf(c) === i; });
    if (cs.length < n - 1) return null;
    var pick = []; for (var k = 0; k < n - 1; k++) pick.push(cs[Math.floor(k * cs.length / (n - 1))]);
    return [must].concat(pick);
  }
  // raw＝貼上的全文；vocab＝本篇字詞表。回傳題目陣列（id：p<k>／t<k>／o1／o2，k＝vocab 序號 → 跟貼了哪個版本無關，id 穩定）
  function genPaste(raw, vocab) {
    var out = [], sents = sentences(raw), V = (vocab || []).filter(function (v) { return v && v.w; }), ws = V.map(function (v) { return v.w; });
    if (V.length >= 4) V.slice(0, RANGE.p[0]).forEach(function (v, i) {
      var s = findSent(sents, v.w); if (!s) return;   // 詞沒找到（版本差異、家長漏打）＝這題不出
      var others = []; for (var j = 1; others.length < 3 && j < ws.length; j++) { var w = ws[(i + j) % ws.length]; if (w !== v.w && others.indexOf(w) < 0) others.push(w); }
      if (others.length < 3) return;
      out.push({ id: 'p' + (i + 1), s: s.replace(v.w, '＿＿'), o: [v.w].concat(others), a: 0, ex: '課文這一句用的是「' + v.w + '」：' + (v.d || '') });
    });
    V.slice(0, RANGE.t[0]).forEach(function (v, i) {
      var at = (+v.badAt || 1) - 1, good = String(v.w).charAt(at);
      if (!v.bad || !good || v.bad === good) return;
      var s = findSent(sents, v.w); if (!s || s.indexOf(v.bad) >= 0) return;   // 原句已經有那個字 → 會有兩個答案，不出
      var wrong = String(v.w).slice(0, at) + v.bad + String(v.w).slice(at + 1), bad = s.replace(v.w, wrong), o = charsOf(bad, v.bad, 4);
      if (!o) return;
      out.push({ id: 't' + (i + 1), s: bad, o: o, a: 0, ex: '「' + wrong + '」要寫成「' + v.w + '」。' });
    });
    var P = paras(raw);
    [[0, 3, 'o1'], [4, 6, 'o2']].forEach(function (g) {
      if (P.length < g[1]) return;
      var items = P.slice(g[0], g[0] + 4).map(function (p) { return p.slice(0, 12); });
      if (items.length < 3 || items.filter(function (x, i, a) { return a.indexOf(x) === i; }).length !== items.length) return;   // 開頭一樣的段落排不出唯一答案，不出
      out.push({ id: g[2], k: 'ord', items: items, ex: '照課文原本的段落順序。' });
    });
    return out;
  }

  // 國二行內注釋（12-04g，jh.js 用）：公版課文第 i 段（0 起）要標的字詞 → [{s, e, n}]（照位置排；s／e 是原文字串位置，HTML 由 jh.js 逐段 esc 後組）。
  // 候選＝該段的段落注釋（n.p＝i+1）＋全篇 vocab；同一個詞同段只標一次（注釋優先）；長詞優先、各取第一個不跟已標重疊的位置（不重疊、不巢狀）。
  // 12-04j：因為不巢狀而沒標的（整個被較長的標註包住），併進包住它那張卡：n 換成 {w, zy, d, sub:[被包住的注釋…]}（照文中位置），小卡列在原注釋下面。
  function marks(t, i) {
    var p = String(((t && t.body) || [])[i] || ''), seen = {}, out = [];
    ((t && t.notes) || []).filter(function (n) { return n && n.p === i + 1; }).concat((t && t.vocab) || [])
      .filter(function (n) { var w = n && n.w; if (!w || seen[w]) return false; seen[w] = 1; return true; })
      .map(function (n, k) { return { n: n, k: k }; })
      .sort(function (a, b) { return b.n.w.length - a.n.w.length || a.k - b.k; })
      .forEach(function (c) {
        // 「無懷氏、葛天氏」這種並列注釋：整串找不到就各標各的（同一條注釋）
        (p.indexOf(c.n.w) < 0 && c.n.w.indexOf('、') > 0 ? c.n.w.split('、') : [c.n.w]).forEach(function (w) {
          var s = w ? p.indexOf(w) : -1, s0 = s;
          while (s >= 0 && out.some(function (m) { return s < m.e && s + w.length > m.s; })) s = p.indexOf(w, s + 1);
          if (s >= 0) return out.push({ s: s, e: s + w.length, n: c.n });
          for (s = s0; s >= 0; s = p.indexOf(w, s + 1)) {
            var box = out.filter(function (m) { return m.s <= s && s + w.length <= m.e; })[0];
            if (!box) continue;
            box.sub = box.sub || [];
            if (box.n !== c.n && !box.sub.some(function (x) { return x.n === c.n; })) box.sub.push({ s: s, n: c.n });
            break;
          }
        });
      });
    return out.map(function (m) {
      return m.sub && m.sub.length ? { s: m.s, e: m.e, n: { w: m.n.w, zy: m.n.zy, d: m.n.d, sub: m.sub.sort(function (a, b) { return a.s - b.s; }).map(function (x) { return x.n; }) } } : { s: m.s, e: m.e, n: m.n };
    }).sort(function (a, b) { return a.s - b.s; });
  }

  var JC = { RANGE: RANGE, NAME: NAME, CFG: CFG, PUB: PUB, PUBV: PUBV, RHET: RHET, PASS: PASS, ROUND: ROUND, ROUND_Z: ROUND_Z, TEST_N: TEST_N, MOCK_N: MOCK_N,
    PASTE_ONE: PASTE_ONE, PASTE_ALL: PASTE_ALL, UNIT_RE: UNIT_RE, QID_RE: QID_RE, MOCK_RE: MOCK_RE, TXT: TXT, T: T, QK: QK,
    pdWhen: pdWhen, hash: hash, rng: rng, shuffle: shuffle, plain: plain, cjk: cjk, death: death, text: text,
    track: track, kindOf: kindOf, qid: qid, parseQid: parseQid, slot: slot, isPd: isPd, units: units, unit: unit, mock: mock, bookLabel: bookLabel, unitNo: unitNo, orderBooks: orderBooks,
    bank: bank, qOf: qOf, psgOf: psgOf, prompt: prompt, ctx: ctx, toMc: toMc, answerText: answerText, mkP: mkP,
    pickRound: pickRound, pickMock: pickMock, roundSize: roundSize, hasTest: hasTest, grade: grade,
    norm: norm, rec: rec, okN: okN, bumpOk: bumpOk, unitDone: unitDone, roundDone: roundDone, testDone: testDone, mockDone: mockDone,
    paras: paras, sentences: sentences, genPaste: genPaste, marks: marks };
  if (typeof module !== 'undefined' && module.exports) module.exports = JC;
  root.JC = JC;
})(typeof window !== 'undefined' ? window : globalThis);
