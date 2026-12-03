/* social7/s7-core.js — 🌏 國一社會引擎的規則（純函式：不碰 DOM、不碰 localStorage；瀏覽器 window.S7 與 Node 共用）。
   規格正本：G:\Yoda x Claude\_deploy\kids-member\docs\G7_SOCIAL_SPEC.md（§4 題型、§5 配置、§6 段考模擬、§8 進度；s7→jso 改名見 §8 開頭）。
   頁面在 s7.js（window.S7Page）、圖表／時間軸／題組框在 s7-ui.js、內容檢查在 check.js（node test/j1-social.test.js [單元…]）。

   ============ 內容作者看這裡：資料檔 social7/data/<單元>.js（照抄 data/g7ag1.js） ============
   S7.add({ id:'g7ag1', title:'認識位置與地圖'（＝catalog 翰林課名）,
            learn:[ 4～6 張 {t ≤16 字, p ≤160 字, fig?}，最後一張 {t:'這章怎麼考', p, demo:<一題，不用 id、不計分>} ],
            practice:[ 剛好 30 個題目 id：p01～p10 第 1 組（基本）、p11～p20 第 2 組（判讀）、p21～p30 第 3 組（綜合，含 1 組題組） ],
            test:[ 剛好 15 個題目 id：t01～t15，含 1 組題組 ],
            facts:[ '事實｜出處（機關或典籍＋網址）｜資料年份', …（虛構的寫 '…｜虛構情境｜—'） ],
            extra?: { learn:[卡], qs:[ id <單元>-x01～ ] }（版本補充包，§12 第 3 題；不算完成），
            checked?: { by:'校對人代號', at:'YYYY-MM-DD' } })
   題目（共同 id, type, q, why, fig?）：
     mc     {opts:[3～4], a:正解索引}          tf {a:true|false}
     order  {items:[字串 或 {t, y}], tl?:true}  tl＝時間軸（作答前不顯示年份 y，答完才顯示；items 照正確先後寫）
     match  {pairs:[[左, 右] 3～5 組]}
     tap／drag／puzzle  格式照 geo/CONTRACT.md §3.3～3.5（地點用 geo/places.js，缺的加在檔尾「國一社會」分區）
     chart  ＝mc＋fig.chart（寫 type:'mc' 加 fig.chart 也算 chart）
   題組 {set:'s1', mat:[材料區塊…], qs:[剛好 3 題，id 連號]}，放在 practice／test 陣列裡（占 3 個 id）。
   fig：地圖／示意圖照 geo/CONTRACT.md §3.4；圖表 {chart:{type, y:資料年份, from:出處, …}}：
     climate {st:測站, t:[12 個月 °C], r:[12 個月 mm]}　pyramid {lv:[級距…], m:[男…], f:[女…], unit}
     bar／line {x:[標籤…], s:[{n:系列名, v:[數值…]}], unit}
   材料區塊：國語閱讀的 body 區塊（字串段落、{h}、{doc,from}、{box,title}、{table:{cap,head,rows}}、{timeline:{cap,items}}、{svg,cap,alt}）
     ＋史料框 {src:'史料文字', from:'依《…》改寫｜出處', orig:false}（orig:true＝原典直接引用，≤ 50 字）＋{chart:{…}}＋{map:<地圖 fig>}。
   ============================================================================================

   進度（本機 kids_jh_so，A 類，經國中分區 jso 同步；寫入一律先走 KidsJH.put('so', …)，見 s7.js）：
     { done: { 'g7ag1p1'|'g7ag1p2'|'g7ag1p3'|'g7ag1t': 最佳 %, 'g7aM1': 段考模擬最高分 }, q: { '<題目 id>': 答對次數（封頂 2） } }
   完成 dk 's7:<單元>'：unitDone(done, 單元)＝練習 3 組各 ≥ 80%＋單元測驗 ≥ 80（completion.js 由平台接）。
   錯題 id 's7:<題目 id>'，p＝{ty:'s7', b:冊名, k:科字母}（不放題目文字，靠 id 找回原題）。 */
(function (root) {
  'use strict';
  var PASS = 80, GROUP = 10, N_PRAC = 30, N_TEST = 15, MOCK_N = 45, MOCK_SET = 3;
  var UNIT_RE = /^g7[ab][ghc]\d$/;
  var QID_RE = /^(g7[ab][ghc]\d)-([ptx])(\d\d)$/;               // x＝補充包（extra）
  var MQID_RE = /^(g7[ab])m([1-3])-s([1-3])([abc])$/;           // 段考模擬專屬題組
  var MOCK_RE = /^(g7[ab])([1-3])$/;                            // 網址 ?mock=g7a1
  var LAB = { mc: '選擇題', tf: '是非題', order: '排順序', match: '配對題', tap: '📍 點地圖', drag: '🏷️ 拖地名', puzzle: '🧩 地圖拼圖', chart: '📊 圖表判讀', tl: '⏳ 時間軸' };
  var MAP_T = { tap: 1, drag: 1, puzzle: 1 };
  // §12 待決三題的開關（建議值）：①先上線、進度只存本機（KidsJH 收不下 'so' 時卡片標「📱 進度只在這台」）②不進每日清單（給平台讀；引擎照樣每題 KidsDaily.rec）③只換課名
  var OPT = { localNote: true, dailyList: false, ver: 'name' };

  // ---------- 小工具（同 jh-core） ----------
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = hash(seed) || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // ---------- 資料登記 ----------
  var U = {}, M = {};
  function add(u) { if (u && u.id) U[u.id] = u; return u; }
  function addMock(m) { if (m && m.id) M[m.id] = m; return m; }   // data/mock-g7a.js：S7.addMock({ id:'g7am1', sets:[3 組題組] })

  // ---------- 目錄 ----------
  function subjOf(uid) { return String(uid || '').charAt(3); }   // 'g'|'h'|'c'
  function bookOf(uid) { return String(uid || '').slice(0, 3); }  // 'g7a'|'g7b'
  function units(cat) { var o = []; ((cat && cat.books) || []).forEach(function (b) { b.units.forEach(function (x) { o.push(Object.assign({ book: b, s: subjOf(x.id) }, x)); }); }); return o; }
  function unit(cat, uid) { return units(cat).filter(function (x) { return x.id === uid; })[0] || null; }
  // 顯示哪一版的課名（§3-3；v＝KidsVersions.chosen('social')：'k'|'h'|'n'|''）；該版待核對（null）就用翰林
  function name(cu, v) { var x = (OPT.ver === 'name' && v === 'k' && cu.kx) || (OPT.ver === 'name' && v === 'n' && cu.ny) || [cu.hl[1], cu.hl[2]]; return { code: x[0], title: x[x.length - 1] }; }
  function label(cu, v) { var n = name(cu, v); return (n.code ? n.code + '　' : '') + n.title; }
  // 還沒選版本（''）時卡片小字附康軒課名（§3-3 最後一點）
  function altNote(cu, v) { return !v && cu.kx ? '康軒：' + cu.kx.join(' ') : ''; }
  function mocks(cat) {
    var o = [];
    ((cat && cat.books) || []).forEach(function (b) { [1, 2, 3].forEach(function (n) { o.push({ id: b.id + n, mid: b.id + 'm' + n, key: b.id + 'M' + n, book: b, n: n, units: b.units.filter(function (x) { return x.seg === n; }).map(function (x) { return x.id; }) }); }); });
    return o;
  }
  function mock(cat, id) { return mocks(cat).filter(function (m) { return m.id === id; })[0] || null; }

  // ---------- 題目 ----------
  function isMap(q) { return !!(q && MAP_T[q.type]); }
  function isChart(q) { return !!(q && q.fig && q.fig.chart); }
  function isGeoFig(f) { return !!(f && !f.chart && (f.map || f.svg != null)); }
  function kind(q) { return q.type === 'order' && q.tl ? 'tl' : (q.type === 'mc' || q.type === 'chart') && isChart(q) ? 'chart' : q.type; }
  // practice／test 陣列 → 一題一個 {q, set}（題組展開成 3 題，set＝那一組）
  function leaves(list) { var o = []; (list || []).forEach(function (x) { if (x && x.set) (x.qs || []).forEach(function (q) { o.push({ q: q, set: x }); }); else if (x) o.push({ q: x, set: null }); }); return o; }
  function numOf(id) { var m = QID_RE.exec(String(id || '')); return m ? +m[3] : 0; }
  function groupLeaves(u, g) { return leaves(u.practice).filter(function (x) { return Math.ceil(numOf(x.q.id) / GROUP) === g; }); }
  function allLeaves(u) { return leaves(u.practice).concat(leaves(u.test)); }
  function byId(id) {
    var m = QID_RE.exec(String(id || '')), mm = MQID_RE.exec(String(id || '')), src = null;
    if (m && U[m[1]]) src = m[2] === 'x' ? leaves((U[m[1]].extra || {}).qs) : allLeaves(U[m[1]]);
    if (mm && M[mm[1] + 'm' + mm[2]]) src = leaves(M[mm[1] + 'm' + mm[2]].sets);
    return (src || []).filter(function (x) { return x.q.id === id; })[0] || null;
  }
  // QuizKit 用的樣子（order 的 items 只留文字）
  function toQK(q) { return q.type === 'order' ? { type: 'order', q: q.q, items: q.items.map(itemText), why: q.why } : q.type === 'chart' ? Object.assign({}, q, { type: 'mc' }) : q; }
  function itemText(x) { return typeof x === 'string' ? x : x.t; }
  function answerText(q) {
    if (q.type === 'mc' || q.type === 'chart') return q.opts[q.a];
    if (q.type === 'tf') return q.a ? '對' : '錯';
    if (q.type === 'order') return q.items.map(function (x) { return itemText(x) + (x.y ? '（' + x.y + '）' : ''); }).join(' → ');
    if (q.type === 'match') return q.pairs.map(function (p) { return p[0] + '↔' + p[1]; }).join('、');
    return '';
  }
  // 錯題的 p（§1 圖：只放這三欄）：k＝科字母 g／h／c，段考模擬專屬題組＝m
  function mkP(qid) { var m = QID_RE.exec(String(qid || '')), mm = MQID_RE.exec(String(qid || '')), b = m ? bookOf(m[1]) : mm ? mm[1] : ''; return { ty: 's7', b: b === 'g7a' ? '七上' : b === 'g7b' ? '七下' : '', k: m ? subjOf(m[1]) : 'm' }; }

  // ---------- 進度 kids_jh_so ----------
  function norm(s) { s = s && typeof s === 'object' ? s : {}; return { done: s.done && typeof s.done === 'object' ? s.done : {}, q: s.q && typeof s.q === 'object' ? s.q : {} }; }
  function okN(s, id) { return Math.min(2, +norm(s).q[id] || 0); }
  // 聯集型合併（同步分區合約 §4-3）：done 取大、q 取大（封頂 2）
  function merge(a, b) {
    a = norm(a); b = norm(b); var o = { done: {}, q: {} };
    [a, b].forEach(function (s) { Object.keys(s.done).forEach(function (k) { var v = +s.done[k]; if (v >= 0) o.done[k] = Math.max(o.done[k] || 0, Math.min(100, v)); }); Object.keys(s.q).forEach(function (k) { var v = +s.q[k]; if (v > 0) o.q[k] = Math.max(o.q[k] || 0, Math.min(2, v)); }); });
    return o;
  }
  function unitDone(done, uid) { done = done || {}; return ['p1', 'p2', 'p3', 't'].every(function (k) { return (+done[uid + k] || 0) >= PASS; }); }
  // 題目在 catalog 的序號（給分區 codec 的 q1／q2 旗標字串，§8-2）：單元依 catalog 順序每個 45 格（p01～p30、t01～t15），再接 6 份段考模擬各 9 格；不是正式題目＝-1
  function slot(cat, id) {
    var m = QID_RE.exec(String(id || '')), us = units(cat), i;
    if (m && m[2] !== 'x') { i = us.map(function (x) { return x.id; }).indexOf(m[1]); var n = +m[3]; if (i < 0 || n < 1 || n > (m[2] === 'p' ? N_PRAC : N_TEST)) return -1; return i * 45 + (m[2] === 'p' ? n - 1 : N_PRAC + n - 1); }
    var mm = MQID_RE.exec(String(id || '')); if (!mm) return -1;
    var bi = ((cat && cat.books) || []).map(function (b) { return b.id; }).indexOf(mm[1]); if (bi < 0) return -1;
    return us.length * 45 + (bi * 3 + +mm[2] - 1) * 9 + (+mm[3] - 1) * 3 + 'abc'.indexOf(mm[4]);
  }

  // ---------- 一輪 ----------
  function grade(res) { var n = res.length, ok = res.filter(function (r) { return r.ok; }).length, pct = n ? Math.round(ok / n * 100) : 0; return { ok: ok, n: n, pct: pct, pass: pct >= PASS }; }
  // 段考模擬（§6）：pairs＝[{u:單元資料}]（勾的章、有資料檔的）、sets＝專屬題組（範圍全勾才給）→ [{q, set, uid}]
  // 三科平分（扣掉專屬題組的小題），每科在自己的單元輪流抽，不抽題組小題（沒有材料）；由易到難：第 1 組 → 第 2 組／測驗 → 第 3 組 → 專屬題組
  function pickMock(pairs, sets, seed) {
    var r = rng(seed), ex = leaves(sets || []).map(function (x) { x.uid = ''; return x; }), subs = {}, out = [];
    pairs.forEach(function (p) { var s = subjOf(p.u.id); (subs[s] = subs[s] || []).push(shuffle(allLeaves(p.u).filter(function (x) { return !x.set; }), r).map(function (x) { x.uid = p.u.id; return x; })); });
    var ks = Object.keys(subs).sort(), left = MOCK_N - ex.length;
    ks.forEach(function (k, i) {
      var want = Math.floor(left / ks.length) + (i < left % ks.length ? 1 : 0), pools = subs[k];
      for (var j = 0, got = 0; got < want && pools.some(function (p) { return p.length; }); j++) { var p = pools[j % pools.length]; if (p.length) { out.push(p.shift()); got++; } }
    });
    var rank = function (x) { var m = QID_RE.exec(x.q.id); return !m ? 3 : m[2] === 't' ? 1 : Math.ceil(+m[3] / GROUP) - 1; };
    return out.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return rank(a.x) - rank(b.x) || a.i - b.i; }).map(function (o) { return o.x; }).concat(ex);
  }

  var S7 = { PASS: PASS, GROUP: GROUP, N_PRAC: N_PRAC, N_TEST: N_TEST, MOCK_N: MOCK_N, MOCK_SET: MOCK_SET, UNIT_RE: UNIT_RE, QID_RE: QID_RE, MQID_RE: MQID_RE, MOCK_RE: MOCK_RE, LAB: LAB, OPT: OPT,
    KEY: 'kids_jh_so', U: U, M: M, add: add, addMock: addMock, hash: hash, rng: rng, shuffle: shuffle,
    subjOf: subjOf, bookOf: bookOf, units: units, unit: unit, name: name, label: label, altNote: altNote, mocks: mocks, mock: mock,
    isMap: isMap, isChart: isChart, isGeoFig: isGeoFig, kind: kind, leaves: leaves, numOf: numOf, groupLeaves: groupLeaves, allLeaves: allLeaves, byId: byId, toQK: toQK, itemText: itemText, answerText: answerText, mkP: mkP,
    norm: norm, okN: okN, merge: merge, unitDone: unitDone, slot: slot, grade: grade, pickMock: pickMock };
  if (typeof module !== 'undefined' && module.exports) module.exports = S7;
  root.S7 = S7;
})(typeof window !== 'undefined' ? window : globalThis);
