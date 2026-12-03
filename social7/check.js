/* social7/check.js — 🌏 國一社會內容驗證器（G7_SOCIAL_SPEC §10-1；S0）。Node 模組，命令列入口是 test/j1-social.test.js：
     node test/j1-social.test.js            全部（登記檔／catalog／資料檔一致＋每個資料檔＋引擎）
     node test/j1-social.test.js g7ag3      只驗這個單元（內容包交件：0 failed）；可以一次給多個、也可以給 mock-g7a
   驗什麼（照 §10-1 編號）：
     1 id、title 跟 catalog／登記檔一致　2 p01～p30、t01～t15 剛好、照順序、全站唯一；題組 3 小題、在同一組裡
     3 題型與欄位（QuizKit.validate；order 3～6、match 3～5）＋§5-2 各科下限　4 正解是「唯一最長選項」≤ 25%、不准「以上皆是」類選項
     5 地圖題直接丟 Geo.validate（圓圈不重疊、places id 存在、字數）　6 chart 資料合法、y／from 必填
     7 facts 三段；重點卡、題目、正解、解說、材料裡的 4 位數年份與「數字＋單位」都要在 facts 出現（誘答選項不算；網址不算）
     8 用語（§11-2；史料框 src 例外，「番」在「」引號裡也算史料用語；「開山撫番」另要同題註明「清廷當時官方用語」；「蕃」同「番」，加「」時同題（重點卡＝同單元整組）要註明「當時官方用語」）　9 SVG 安全　10 checked 沒填＝準備中（只列出，不算錯）
   另外：learn 4～6 張（t ≤ 16、p ≤ 160）、最後一張是「這章怎麼考」帶 demo；extra（版本補充包）id <單元>-x01 起連號。 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = __dirname, ROOT = path.resolve(DIR, '..'), DDIR = path.join(DIR, 'data');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const S7 = require('./s7-core.js'), CAT = require('./catalog.js'), REG = require('../grades/j1-social.js');
const QK = require('../quizkit.js'), ZR = require('../chinese/reading-core.js');
// 地圖：跟 test/geo.test.js 一樣掛在 globalThis（places.js 每次重新讀，內容包剛加的地點才看得到）
globalThis.window = globalThis;
globalThis.GeoPlaces = require('../geo/places.js');
const Geo = globalThis.Geo = require('../geo/geo.js');
for (const f of ['geo/maps/tw.js', 'geo/maps/world.js']) new Function(read(f))();

const str = x => typeof x === 'string' && x.trim().length > 0;
const len = s => Array.from(String(s || '')).length;
const LIM = { learnT: 16, learnP: 160 };
const QTYPES = ['mc', 'tf', 'order', 'match', 'tap', 'drag', 'puzzle', 'chart'];
const SVG_BAD = /<script|\son\w+\s*=|href\s*=\s*"(?!#)|<foreignObject|<image/i;
const URL_RE = /https?:\/\/\S+/g;

// ---------- 讀資料檔（vm：S7.add／addMock 收進來；Geo、GeoPlaces 可以用） ----------
function loadFile(file) {
  const got = [], mocks = [], src = fs.readFileSync(file, 'utf8');
  const ctx = { S7: { add: u => (got.push(u), u), addMock: m => (mocks.push(m), m) }, Geo, GeoPlaces: globalThis.GeoPlaces, GeoMaps: globalThis.GeoMaps, console };
  ctx.window = ctx;
  vm.runInNewContext(src, ctx, { filename: file });
  return { units: got, mocks, head: src.slice(0, 2) === '/*', bom: src.charCodeAt(0) === 0xFEFF };
}
const dataFiles = () => fs.existsSync(DDIR) ? fs.readdirSync(DDIR).filter(f => /\.js$/.test(f)).sort() : [];

// ---------- 圖表 ----------
const nums = (a, n) => Array.isArray(a) && (n == null || a.length === n) && a.every(v => typeof v === 'number' && isFinite(v));
function chartErr(c) {
  if (!c || typeof c !== 'object') return ['chart 不是物件'];
  const e = [];
  if (!str(c.y)) e.push('chart.y（資料年份）必填'); if (!str(c.from)) e.push('chart.from（出處）必填');
  if (c.type === 'climate') { if (!str(c.st)) e.push('climate 要有 st（測站）'); if (!nums(c.t, 12) || !nums(c.r, 12)) e.push('climate 的 t（氣溫）、r（雨量）都要 12 個數字'); else if (c.r.some(v => v < 0)) e.push('climate 雨量不能是負的'); }
  else if (c.type === 'pyramid') { if (!Array.isArray(c.lv) || c.lv.length < 2 || !c.lv.every(str)) e.push('pyramid 要有 lv（級距）'); else if (!nums(c.m, c.lv.length) || !nums(c.f, c.lv.length)) e.push('pyramid 的 m、f 要跟 lv 一樣多（男女級距一樣）'); else if (c.m.concat(c.f).some(v => v < 0)) e.push('pyramid 數值不能是負的'); if (!str(c.unit)) e.push('pyramid 要有 unit'); }
  else if (c.type === 'bar' || c.type === 'line') { if (!Array.isArray(c.x) || c.x.length < 2 || !c.x.every(str)) e.push(c.type + ' 要有 x（至少 2 個標籤）'); else if (!Array.isArray(c.s) || !c.s.length || c.s.length > 4 || !c.s.every(s => s && str(s.n) && nums(s.v, c.x.length))) e.push(c.type + ' 的 s 要 1～4 個 {n, v}，v 跟 x 一樣多'); if (!str(c.unit)) e.push(c.type + ' 要有 unit'); }
  else e.push('chart.type 只能是 climate／pyramid／bar／line：' + c.type);
  return e;
}

// ---------- 材料區塊（國語閱讀 body 區塊＋src 史料框＋chart＋map） ----------
function blockErr(b) {
  if (b && typeof b === 'object' && b.src != null) {
    if (!str(b.src) || !str(b.from)) return ['src 史料框要有 src、from'];
    if (b.orig === true) return len(b.src) > 50 ? ['原典直接引用 ≤ 50 字（現在 ' + len(b.src) + '）'] : [];
    return /^依.+改寫/.test(b.from) ? [] : ['改寫的史料 from 要寫「依《…》改寫｜出處」（原典直接引用要寫 orig:true）'];
  }
  if (b && typeof b === 'object' && b.chart) return chartErr(b.chart);
  if (b && typeof b === 'object' && b.map) return S7.isGeoFig(b.map) ? [] : ['map 要是地圖或示意圖 fig'];
  const m = ZR.blockErr(b); return m ? [m] : [];
}
function blockText(b) {
  if (typeof b === 'string') return b;
  if (!b || typeof b !== 'object') return '';
  if (b.src != null) return '';   // 史料原文：年份另外照 facts 對（from 也要掃）
  if (b.chart) return b.chart.y || '';
  if (b.map) return '';
  return [b.h, b.doc, b.from, b.title, (b.box || []).join(' '), b.table && [b.table.cap].concat(b.table.head || [], [].concat.apply([], b.table.rows || [])).join(' '),
    b.timeline && [b.timeline.cap].concat([].concat.apply([], b.timeline.items || [])).join(' '), b.svg != null ? b.cap + ' ' + b.alt : ''].filter(Boolean).join(' ');
}

// ---------- 一題 ----------
function qErr(q) {
  if (!q || typeof q !== 'object') return ['不是題目物件'];
  if (QTYPES.indexOf(q.type) < 0) return ['type 只能是 ' + QTYPES.join('／') + '：' + q.type];
  const e = [];
  if (q.type === 'chart' && !S7.isChart(q)) e.push('chart 題要有 fig.chart');
  if (q.fig && q.fig.chart) chartErr(q.fig.chart).forEach(m => e.push(m));
  if (S7.isMap(q)) { if (!str(q.q)) e.push('沒有題目 q'); if (!str(q.why)) e.push('沒有解析 why'); return e; }   // 其他交給 Geo.validate
  if (q.type === 'order') {
    if (!Array.isArray(q.items) || !q.items.every(x => str(x) || (x && str(x.t)))) e.push('order 的 items 要是字串或 {t, y}');
    else if (q.tl && !q.items.every(x => x && str(x.t) && str(x.y))) e.push('時間軸（tl）每張卡都要有 t、y（年份）');
    else if (!q.tl && q.items.some(x => typeof x === 'object' && x.y)) e.push('有年份 y 的排序題請加 tl:true（時間軸）');
  }
  if (q.fig && !q.fig.chart && !S7.isGeoFig(q.fig)) e.push('fig 只能是地圖／示意圖（geo）或 {chart}');
  QK.validate(S7.toQK(q)).forEach(m => e.push(m));
  return e;
}
// 地圖題（tap/drag/puzzle、配地圖的 mc）＋重點卡地圖：全部丟給 Geo.validate 一次（假單元 m1），只留各題自己的錯
function geoErrs(items, cards) {
  if (!items.length && !cards.length) return [];
  const fake = { id: 'm1', learn: cards.map(c => ({ t: 'x', p: 'x', fig: c.fig })), practice: items.map(x => x.q), test: [] };
  const out = [], all = Geo.validate(fake);
  items.forEach(x => all.forEach(m => { if (m.indexOf('m1 ' + x.q.id + ' ') === 0 && !/ id (要是|重複)/.test(m)) out.push(x.tag + ' ' + m.slice(4 + x.q.id.length)); }));
  cards.forEach((c, i) => all.forEach(m => { if (m.indexOf('m1 learn[' + i + '] ') === 0) out.push(c.tag + ' ' + m.slice(('m1 learn[' + i + '] ').length)); }));
  return out;
}

// ---------- 用語（§11-2） ----------
const BAN = [
  [/滿清/, '用「清帝國」，不寫「滿清」'],
  [/日據/, '用「日治」，不寫「日據」'],
  [/光復(?!節)/, '「光復」只能出現在史料原文或節日正式名稱（光復節）'],
  [/(^|[^國新])大陸(?![棚坡架型性塊漂])/, '寫「中國大陸」，不單獨寫「大陸」'],
  [/山地人/, '用「原住民族」或正式族名'],
  [/番(?![茄薯石號])/, '「番」只能在史料框或「」引號裡（歷史名詞要加註）', s => s.replace(/「[^「」]*」/g, '')],
  [/蕃(?![茄薯石])/, '「蕃」只能在史料框或「」引號裡（同一題要註明「當時官方用語」）', s => s.replace(/「[^「」]*」/g, '')]
];
// ctx＝同一題（題幹、解說、附註）全部文字；「開山撫番」只准加「」且同題寫明「清廷當時官方用語」；「蕃」（例「理蕃」）加「」時同題要寫「當時官方用語」
function banErr(tag, s, ctx) {
  const o = []; BAN.forEach(([re, why, pre]) => { if (re.test(pre ? pre(s) : s)) o.push(tag + ' 用語：' + why); });
  if (s.includes('「開山撫番」') && !String(ctx == null ? s : ctx).includes('清廷當時官方用語')) o.push(tag + ' 用語：「開山撫番」要在同一題註明（清廷當時官方用語）');
  if (/「[^「」]*蕃(?![茄薯石])[^「」]*」/.test(s) && !String(ctx == null ? s : ctx).includes('當時官方用語')) o.push(tag + ' 用語：「蕃」加「」時要在同一題註明（當時官方用語）');
  return o;
}
// 「當時官方用語」註明範圍：題目＝同一題；重點卡＝同一單元整組 learn（卡片是連著讀的）
const ctxKey = tag => tag.replace(/ (extra\.)?learn(\[\d+\])?$/, ' learn');
const banAll = (texts, err) => { const ctx = {}; texts.forEach(([tag, t]) => { const k = ctxKey(tag); ctx[k] = (ctx[k] || '') + '\n' + t; }); texts.forEach(([tag, t]) => banErr(tag, String(t), ctx[ctxKey(tag)]).forEach(err)); };

// ---------- 數字與 facts（§10-1 #7） ----------
const strip = s => String(s == null ? '' : s).replace(URL_RE, ' ');
const normN = n => n.replace(/,/g, '');
function numsIn(s) {
  s = strip(s); const o = [];
  (s.match(/(?<![\d.,×÷*\/])\d{4}(?![\d.,]?\d)(?!\s*‰)/g) || []).forEach(n => o.push(n));
  let m; const re = /(\d[\d,]*(?:\.\d+)?)\s*(?:平方公里|公里|公尺|萬人|%|％|度|毫米)/g;
  while ((m = re.exec(s))) o.push(normN(m[1]));
  return o;
}
function factErr(id, facts) {
  const e = [], pool = new Set();
  if (!Array.isArray(facts) || !facts.length) return { e: [id + ' facts 至少 1 條（事實｜出處｜資料年份）'], pool };
  facts.forEach((f, i) => {
    const seg = String(f).split('｜'), fake = /虛構情境/.test(f);
    if (seg.length !== 3 || !seg.every(str)) e.push(id + ' facts[' + i + '] 要剛好三段「事實｜出處｜資料年份」：' + f);
    else if (!fake && !/https?:\/\//.test(seg[1])) e.push(id + ' facts[' + i + '] 出處要有機關或典籍＋網址（虛構的寫「虛構情境」）');
    else if (!fake && !/\d{4}/.test(seg[2])) e.push(id + ' facts[' + i + '] 第三段要寫資料年份');
    (strip(f).match(/\d[\d,]*(?:\.\d+)?/g) || []).forEach(n => pool.add(normN(n)));
  });
  return { e, pool };
}

// ---------- 文字（給數字、用語、SVG 檢查） ----------
function qTexts(q) {   // [文字, 是否史料原文]
  const o = [q.q, q.why];
  if ((q.type === 'mc' || q.type === 'chart') && Array.isArray(q.opts)) o.push(q.opts[q.a]);   // 誘答選項不算
  if (q.type === 'order') (q.items || []).forEach(x => o.push(typeof x === 'string' ? x : (x.t + ' ' + (x.y || ''))));
  if (q.type === 'match') (q.pairs || []).forEach(p => o.push(p.join(' ')));
  if (q.type === 'drag') (q.items || []).forEach(x => o.push(x.t));
  if (q.type === 'puzzle') (q.pieces || []).forEach(x => o.push(x.t));
  if (q.fig && q.fig.chart) o.push(q.fig.chart.y);
  return o.filter(str);
}
function svgsOf(x, out) {   // 物件裡所有 svg 字串（地圖 fig.svg 片段、材料 svg）
  if (!x || typeof x !== 'object') return out;
  Object.keys(x).forEach(k => { const v = x[k]; if (k === 'svg' && typeof v === 'string') out.push(v); else if (v && typeof v === 'object') svgsOf(v, out); });
  return out;
}

// ---------- 一個單元 ----------
// 回 { errors:[…], pending:bool（checked 沒填）, counts }
function checkUnit(u, file) {
  const E = [], id = u && u.id, err = m => E.push(m);
  if (!u || !S7.UNIT_RE.test(id || '')) return { errors: [(file || '?') + ' 單元 id 要像 g7ag1（/^g7[ab][ghc]\\d$/）：' + id], pending: false };
  if (file && path.basename(file, '.js') !== id) err(id + ' 檔名要跟單元 id 一樣：' + path.basename(file));
  const cu = S7.unit(CAT, id), ru = [].concat(...REG.books.map(b => b.units)).filter(x => x[0] === id)[0];
  if (!cu) err(id + ' catalog 沒有這個單元'); else if (u.title !== cu.hl[2]) err(id + ' title 要跟 catalog 一樣：「' + cu.hl[2] + '」（現在「' + u.title + '」）');
  if (!ru || ru[1] !== u.title) err(id + ' title 要跟 grades/j1-social.js 一樣');
  // 作者附註欄（頁面不讀）：code 課綱條目、chk 待校對清單；book/subj/seg 可寫可不寫，寫了要跟 catalog 一樣
  const KNOWN = ['id', 'title', 'learn', 'practice', 'test', 'facts', 'checked', 'extra', 'code', 'chk', 'book', 'subj', 'seg'];
  Object.keys(u).forEach(k => { if (KNOWN.indexOf(k) < 0) err(id + ' 不認得的欄位：' + k); });
  if (cu) [['book', cu.book.id], ['subj', cu.s], ['seg', cu.seg]].forEach(([k, v]) => { if (u[k] != null && u[k] !== v) err(id + ' ' + k + ' 要跟 catalog 一樣：' + v + '（現在 ' + u[k] + '）'); });
  if (u.chk != null && !(Array.isArray(u.chk) && u.chk.every(str))) err(id + ' chk 要是字串陣列（待校對事項）');
  if (u.checked && u.chk && u.chk.length) err(id + ' 已填 checked，但 chk 還有 ' + u.chk.length + ' 條待校對');
  // learn
  const L = u.learn || [], geoCards = [], texts = [];
  if (!Array.isArray(u.learn) || L.length < 4 || L.length > 6) err(id + ' learn 要 4～6 張（現在 ' + L.length + '）');
  const demoQs = [];
  L.forEach((c, i) => {
    const tag = id + ' learn[' + i + ']';
    if (!str(c.t) || len(c.t) > LIM.learnT) err(tag + '.t 要有、≤ ' + LIM.learnT + ' 字（現在 ' + len(c.t) + '）');
    if (!str(c.p) || len(c.p) > LIM.learnP) err(tag + '.p 要有、≤ ' + LIM.learnP + ' 字（現在 ' + len(c.p) + '）');
    if (c.fig && c.fig.chart) chartErr(c.fig.chart).forEach(m => err(tag + ' ' + m)); else if (c.fig && S7.isGeoFig(c.fig)) geoCards.push({ fig: c.fig, tag }); else if (c.fig) err(tag + ' fig 只能是地圖／示意圖或 {chart}');
    texts.push([tag, c.t], [tag, c.p]); if (c.fig && c.fig.chart) texts.push([tag, c.fig.chart.y]);
    if (c.demo || c.ex) demoQs.push({ q: Object.assign({ id: id + '-demo' }, c.demo || c.ex), set: null, tag: tag + '.demo' });
  });
  if (L.length && !(L[L.length - 1].t === '這章怎麼考' && (L[L.length - 1].demo || L[L.length - 1].ex))) err(id + ' 最後一張重點卡要是「這章怎麼考」，帶一題 demo（不計分）');
  // 題目
  const P = S7.leaves(u.practice), T = S7.leaves(u.test), X = u.extra ? S7.leaves(u.extra.qs) : [];
  const seq = (arr, k, n) => { if (arr.length !== n) err(id + ' ' + (k === 'p' ? 'practice' : k === 't' ? 'test' : 'extra.qs') + ' 要剛好 ' + n + ' 個題目 id（題組算 3 個；現在 ' + arr.length + '）'); arr.forEach((x, i) => { const want = id + '-' + k + String(i + 1).padStart(2, '0'); if (x.q && x.q.id !== want) err(id + ' 第 ' + (i + 1) + ' 個' + (k === 'p' ? '練習' : k === 't' ? '測驗' : '補充') + '題 id 要是 ' + want + '（現在 ' + (x.q && x.q.id) + '）'); }); };
  seq(P, 'p', S7.N_PRAC); seq(T, 't', S7.N_TEST); if (u.extra) { seq(X, 'x', X.length); if (!X.length || X.length > 10) err(id + ' extra.qs 要 1～10 題'); (u.extra.learn || []).forEach((c, i) => { if (!str(c.t) || !str(c.p) || len(c.t) > LIM.learnT || len(c.p) > LIM.learnP) err(id + ' extra.learn[' + i + '] t ≤ 16、p ≤ 160'); texts.push([id + ' extra.learn', c.t], [id + ' extra.learn', c.p]); }); }
  const sets = [].concat(u.practice || [], u.test || [], (u.extra || {}).qs || []).filter(x => x && x.set != null);
  sets.forEach(s => {
    const tag = id + ' 題組 ' + ((s.qs || [])[0] || {}).id;
    if (!str(s.set)) err(tag + ' 要有 set 名稱（例 s1）');
    if (!Array.isArray(s.qs) || s.qs.length !== 3) err(tag + ' 要剛好 3 小題');
    if (!Array.isArray(s.mat) || !s.mat.length) err(tag + ' 要有材料 mat');
    (s.mat || []).forEach((b, i) => { blockErr(b).forEach(m => err(tag + ' mat[' + i + '] ' + m)); if (b && b.src != null) texts.push([tag + ' 史料', b.from]); else texts.push([tag, blockText(b)]); });
    const g = (s.qs || []).map(q => { const m = /-p(\d\d)$/.exec((q && q.id) || ''); return m ? Math.ceil(+m[1] / S7.GROUP) : 0; });
    if (g[0] && g.some(x => x !== g[0])) err(tag + ' 題組的 3 小題要在同一組練習裡（不能跨 p10／p11、p20／p21）');
  });
  if (!(u.practice || []).some(x => x && x.set && /-p(2\d|30)$/.test(((x.qs || [])[0] || {}).id || ''))) err(id + ' 練習第 3 組（p21～p30）要有 1 組題組');
  if (!(u.test || []).some(x => x && x.set)) err(id + ' 單元測驗要有 1 組題組');
  const all = P.concat(T, X, demoQs), geoQs = [];
  all.forEach(x => {
    const q = x.q, tag = x.tag || (q && q.id) || id;
    qErr(q).forEach(m => err(tag + ' ' + m));
    if (q && (S7.isMap(q) || (q.type === 'mc' && S7.isGeoFig(q.fig)))) geoQs.push({ q, tag });
    if (q) qTexts(q).forEach(t => texts.push([tag, t]));
  });
  geoErrs(geoQs, geoCards).forEach(err);
  // §10-1 #4：正解是唯一最長選項 ≤ 25%
  const mcs = P.concat(T).map(x => x.q).filter(q => q && (q.type === 'mc' || q.type === 'chart') && Array.isArray(q.opts) && q.opts.length);
  const longN = mcs.filter(q => { const l = q.opts.map(len), mx = Math.max.apply(null, l); return l[q.a] === mx && l.filter(v => v === mx).length === 1; }).length;
  if (mcs.length && longN / mcs.length > 0.25) err(id + ' 選擇題正解是「唯一最長選項」太多：' + longN + '/' + mcs.length + '（要 ≤ 25%）');
  // §5-2 各科下限（練習 30 題裡）
  const pq = P.map(x => x.q).filter(Boolean), cnt = f => pq.filter(f).length, s = S7.subjOf(id), n = +id.charAt(4), pset = (u.practice || []).filter(x => x && x.set);
  const need = (c, k, what) => { if (c < k) err(id + ' 練習的' + what + '至少 ' + k + ' 題（現在 ' + c + '）'); };
  if (s === 'g') {
    need(cnt(S7.isMap), 6, '地圖題（tap／drag／puzzle）'); need(cnt(S7.isChart), 2, '圖表題（fig.chart）');
    if (id === 'g7ag5') need(cnt(q => S7.isChart(q) && q.fig.chart.type === 'climate'), 4, '氣候圖題');
    if (id === 'g7bg2') need(cnt(q => S7.isChart(q) && q.fig.chart.type === 'pyramid'), 3, '人口金字塔題');
  } else if (s === 'h') {
    need(cnt(q => q.type === 'order'), 4, '排序題（order）'); need(cnt(q => q.type === 'match'), 3, '配對題（match）');
    if (!pset.some(x => (x.mat || []).some(b => b && b.src != null))) err(id + ' 練習要有 1 組史料題組（材料裡有 src 史料框）');
    if (/^g7ah[2-5]$/.test(id)) need(cnt(S7.isMap), 2, '地圖題（tap／drag／puzzle）');
  } else if (s === 'c') {
    need(cnt(q => q.type === 'mc' || q.type === 'chart'), 12, '情境選擇題（mc）'); need(cnt(q => q.type === 'match'), 3, '配對題（match）'); need(cnt(q => q.type === 'tf'), 3, '是非題（tf）');
  }
  // facts、數字、用語、SVG
  const F = factErr(id, u.facts); F.e.forEach(err);
  texts.forEach(([tag, t]) => { numsIn(t).forEach(nv => { if (!F.pool.has(nv)) err(tag + ' 數字「' + nv + '」在 facts 裡找不到（年份、數字＋單位都要有出處；虛構的寫「虛構情境」）'); }); }); banAll(texts, err);
  svgsOf(u, []).forEach(sv => { if (SVG_BAD.test(sv)) err(id + ' SVG 不能有 script、事件（on…）、外部連結、foreignObject、image'); });
  // checked
  const ck = u.checked, pending = !(ck && str(ck.by) && /^\d{4}-\d{2}-\d{2}$/.test(ck.at || ''));
  if (ck != null && pending) err(id + ' checked 要寫成 { by: "校對人代號", at: "YYYY-MM-DD" }（還沒校對就不要寫這欄）');
  return { errors: E, pending, n: { p: P.length, t: T.length } };
}

// ---------- 段考模擬專屬題組 data/mock-g7a.js：S7.addMock({ id:'g7am1', sets:[3 組], facts, checked? }) ----------
function checkMock(m, file) {
  const E = [], err = x => E.push(x), mm = /^(g7[ab])m([1-3])$/.exec((m && m.id) || '');
  if (!mm) return { errors: [(file || '?') + ' addMock 的 id 要是 g7am1～g7bm3：' + (m && m.id)], pending: false };
  if (file && path.basename(file, '.js') !== 'mock-' + mm[1]) err(m.id + ' 要寫在 data/mock-' + mm[1] + '.js');
  const L = S7.leaves(m.sets), want = [];
  [1, 2, 3].forEach(s => 'abc'.split('').forEach(c => want.push(m.id + '-s' + s + c)));
  if (!Array.isArray(m.sets) || m.sets.length !== S7.MOCK_SET || !m.sets.every(s => s && s.set && Array.isArray(s.qs) && s.qs.length === 3)) err(m.id + ' sets 要剛好 3 組、每組 3 小題');
  L.forEach((x, i) => { if (x.q.id !== want[i]) err(m.id + ' 第 ' + (i + 1) + ' 小題 id 要是 ' + want[i] + '（現在 ' + x.q.id + '）'); });
  const texts = [], geoQs = [];
  (m.sets || []).forEach(s => (s.mat || []).forEach((b, i) => { blockErr(b).forEach(x => err(m.id + ' ' + s.set + ' mat[' + i + '] ' + x)); texts.push([m.id + ' ' + s.set, b && b.src != null ? b.from : blockText(b)]); }));
  L.forEach(x => { qErr(x.q).forEach(e => err(x.q.id + ' ' + e)); if (S7.isMap(x.q) || (x.q.type === 'mc' && S7.isGeoFig(x.q.fig))) geoQs.push({ q: x.q, tag: x.q.id }); qTexts(x.q).forEach(t => texts.push([x.q.id, t])); });
  geoErrs(geoQs, []).forEach(err);
  const F = factErr(m.id, m.facts); F.e.forEach(err);
  texts.forEach(([tag, t]) => { numsIn(t).forEach(nv => { if (!F.pool.has(nv)) err(tag + ' 數字「' + nv + '」在 facts 裡找不到'); }); }); banAll(texts, err);
  svgsOf(m, []).forEach(sv => { if (SVG_BAD.test(sv)) err(m.id + ' SVG 不安全'); });
  const ck = m.checked, pending = !(ck && str(ck.by) && /^\d{4}-\d{2}-\d{2}$/.test(ck.at || ''));
  return { errors: E, pending };
}

module.exports = { ROOT, DDIR, S7, CAT, REG, Geo, QK, ZR, loadFile, dataFiles, checkUnit, checkMock, chartErr, blockErr, qErr, numsIn, factErr, banErr, BAN };
