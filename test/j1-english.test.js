// node test/j1-english.test.js [--unit <單元id> | --words | --listen] [-v] — 國一英文驗收（G7_ENGLISH_SPEC §11-2）
// 不帶參數＝全部：EN0 ①～⑧（下面）＋15 個單元的 --unit 檢查＋--words＋--listen。全部用真資料（data/textbook-g7*.js），不再塞 FORMAT.md 範例。
//   EN0：①國一題 id 以 tb:en-g7[ab]-u 開頭、唯一　②15 單元、book、登記檔 books 跟資料一致、ready:false　③每單元 G7.count＝engine、在 §10-2 ±15%、總數 ≤ 13,000
//        ④預算：照 smoke「英文全部學會的最壞情況」同一套算法（有國一 vs 沒國一），增量 ≤ 45,000 B、做完餘裕 ≥ 19,000 B；done.tb（15 單元＋6 份段考模擬）≤ 1,500 B、存進 jen 分區（KidsJH.put('en','tb',…)）不佔主文件
//        ⑤pic／talk／rd／ed 的 id、card、dailyKind=''　⑥練習一輪、單元測驗 20、會考小考 25（聽力 9＋閱讀 16）、段考模擬 30（只抽範圍內單元）
//        ⑦單字複習到期日（1／3／7／14／30 天、台北日期、假時間）　⑧app.js：rec 第 5 參數帶年級、組卷接線、國一 done.tb 走 j1DoneRecord
//   --unit（EN2～EN7）：①題數＝engine、在表內、id 唯一　②用字 ⊂ 2000 字＋names.js＋該句 gloss；句長七上 ≤ 14、七下 ≤ 16　③時態（七上無過去式、g7b-u6 前無過去式、全冊無未來式）
//        ④人工句跟其他單元、gept/data、english-reading/data 沒有 ≥ 7 字相同片段　⑤gram ≥ 1、errs ≥ 3、versions 三家　⑥replies 3 個錯的互不相同、不等於正解　⑦read 3 篇、ev 對得到、why 中文
//   --words（EN-W）、--listen（EN-L）：規則照兩包交件時的自檢（§11-2 EN-W／EN-L）。-v 印出提醒（warn，不算失敗）。
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const argv = process.argv.slice(2), has = f => argv.includes(f), ui = argv.indexOf('--unit'), ONLY = ui >= 0 ? argv[ui + 1] : null;
const MODE = ONLY ? 'unit' : has('--words') ? 'words' : has('--listen') ? 'listen' : 'all', VERBOSE = has('-v');
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen', 'oral']
  .forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n + '.js' }));
const G7 = ctx.window.G7, KE = require(path.join(root, 'engine.js')), KG = require(path.join(root, 'grades.js')), REG = require(path.join(root, 'grades', 'j1-english.js'));
const C = require(path.join(root, 'gept', 'gept-core.js')), MOE = require(path.join(root, 'gept', 'vocab', 'moe2000.js')).moe, NAMES = new Set(require(path.join(root, 'gept', 'vocab', 'names.js')).names.map(s => s.toLowerCase()));
let pass = 0, fail = 0, warn = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const W = m => { warn++; if (VERBOSE) console.log('warn', m); };
const mkE = () => new KE.Engine({ words: ctx.window.DATA_WORDS, phrases: ctx.window.DATA_PHRASES, roots: ctx.window.DATA_ROOTS, grammar: ctx.window.DATA_GRAMMAR, patterns: ctx.window.DATA_PATTERNS, textbook: ctx.window.DATA_TEXTBOOK });
const E = mkE(), UN = id => G7.units().find(u => u.id === id), IDX = G7.IDX;
const TARGET = id => (id === 'en-g7a-u0' ? 420 : /en-g7b-u[257]$/.test(id) ? 672 : 599);
const idsOf = id => E.meta.filter(m => m.id.startsWith(`tb:${id}:`)).map(m => m.id);
const CJK = /[\u4e00-\u9fff]/, wc = t => (String(t).match(/[A-Za-z0-9$]+(?:['’.,:-][A-Za-z0-9]+)*/g) || []).length;

// ================= 單元檢查（--unit；全部模式每個單元都跑）=================
const LEX = C.lexOf('e', { moe: MOE }), inLex = (k, gl) => NAMES.has(k) || C.stems(k, 'e').some(s => LEX[s]) || !!(gl && gl.has(k));
const IRR = G7.morph.IRR, PAST_IRR = new Set(Object.keys(IRR).map(b => IRR[b]).filter(p => !IRR[p] && !['left', 'bit', 'cut', 'hit', 'hurt', 'put', 'read', 'was'].includes(p)));
const WORD_AS = new Set(ctx.window.DATA_WORDS.filter(w => !/v/.test(w.pos || '')).map(w => String(w.w).toLowerCase()));   // tired、bored…本身是形容詞的字不當過去式
const PAST_REG = new Set(ctx.window.DATA_WORDS.filter(w => /v/.test(w.pos || '') && /^[a-z]+$/.test(w.w) && !IRR[w.w]).map(w => G7.morph.past(w.w)).filter(p => !WORD_AS.has(p)));
const PAST_RE = /\b(was|were|wasn't|weren't|did|didn't|yesterday|ago|last (night|week|weekend|year|month|summer|winter|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday))\b/i;
const FUT_RE = /\b(will|won't|shall)\b|(?<!see you )\btomorrow\b|'ll\b|\bgoing to (?!the\b|a\b|an\b|my\b|your\b|his\b|her\b|our\b|their\b|school\b|bed\b|work\b|class\b|[A-Z])[a-z]+/i;
const pastIn = t => PAST_RE.test(t) || C.tokens(t).some(x => PAST_IRR.has(x.k) || PAST_REG.has(x.k));
const isTplS = s => G7.isTpl(s), isTplR = r => G7.isTpl(r);
// 撞文語料：gept/data、english-reading/data 每個字串常數（不跨字串，免得程式碼裡相鄰的字串黏成假片段）＋各單元人工句
const toks = s => String(s).toLowerCase().replace(/(\d+):(\d+)/g, '$1$2').replace(/\b([ap])\.m\./g, '$1m').match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
const grams7 = s => { const t = toks(s), o = []; for (let i = 0; i + 7 <= t.length; i++) o.push(t.slice(i, i + 7).join(' ')); return o; };
let CORPUS = null;
function corpus() {
  if (CORPUS) return CORPUS;
  CORPUS = new Map();
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.js$/.test(e.name)) { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(/(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g)) grams7(m[2].replace(/\\'/g, "'")).forEach(g => { if (!CORPUS.has(g)) CORPUS.set(g, path.relative(root, f)); }); } });
  walk(path.join(root, 'gept', 'data')); walk(path.join(root, 'english-reading', 'data'));
  G7.units().forEach(u => manual(u).forEach(([k, t]) => grams7(t).forEach(g => { const v = CORPUS.get(g); if (!v) CORPUS.set(g, u.id); else if (v !== u.id && !v.startsWith(u.id + '|') && v.startsWith('en-g7')) CORPUS.set(g, v + '|' + u.id); })));
  return CORPUS;
}
// 人工內容（不是模板產生的）：句子、回答、對話、短文（整篇接起來比，跨句的抄寫也抓得到）
const manual = u => [].concat((u.sents || []).filter(s => !isTplS(s)).map(s => ['s:' + s.key, s.en]), (u.replies || []).filter(r => !isTplR(r)).map(r => ['r:' + r.key, r.q + ' ' + r.en]),
  ((u.dialog && u.dialog.lines) || []).map((l, i) => ['dl' + i, l.en]), (u.read || []).map(r => ['rd' + r.n, r.body.join(' ')]));
// 單元裡要檢查用字／時態的英文：[位置, 文字, 句長要檢查嗎, 時態要檢查嗎, gloss]
function texts(u) {
  const out = [], gl = o => new Set(Object.keys((o && (o.gloss || o.gl)) || {}).map(s => s.toLowerCase()));
  (u.sents || []).forEach(s => out.push(['s:' + s.key, s.en, 1, 1, gl(s)]));
  (u.replies || []).forEach(r => { out.push(['r:' + r.key, r.q, 1, 1], ['r:' + r.key, r.en, 1, 1]); r.wrong.forEach(t => out.push(['r:' + r.key + ':wrong', t, 0, 0])); });
  const D = u.dialog || {}; (D.lines || []).forEach((l, i) => out.push(['dl' + i, l.en, 1, 1])); (D.choose || []).forEach(c => { if (/[a-z]/i.test(c.prompt)) out.push([c.id, c.prompt, 0, 1]); c.options.forEach(o => out.push([c.id, o, 0, o === c.answer])); });
  (u.read || []).forEach(r => { r.body.forEach((t, i) => out.push([`rd${r.n}.${i}`, t, 1, 1, gl(r)])); r.qs.forEach((q, k) => { out.push([`rd${r.n}q${k + 1}`, q.q, 0, 1, gl(r)]); q.opts.forEach((o, j) => out.push([`rd${r.n}q${k + 1}`, o, 0, j === q.a, gl(r)])); }); });
  (u.gram || []).forEach((g, i) => (g.ex || []).forEach(e => out.push(['gram' + i, e.en, 0, 1])));
  const L = u.listen || {}; (L.pic || []).forEach(p => out.push(['pic' + p.n, p.say, 0, 1])); (L.talk || []).forEach(t => { (t.lines || [[0, t.say]]).forEach(l => out.push(['talk' + t.n, l[1], 0, 1])); (t.qs || []).forEach(q => out.push(['talk' + t.n, q.q, 0, 1], ['talk' + t.n, q.opts[q.a], 0, 1])); });
  return out;
}
function checkUnit(id) {
  const u = UN(id), M = G7.UNITS[IDX[id]];
  if (!M) return ok(false, `--unit ${id}：不是國一單元（要是 ${G7.UNITS.map(x => x.id).join('／')}）`);
  if (!u) return ok(false, `${id} 還沒登記（G7.unit 沒呼叫）`);
  // ① 題數
  const ids = idsOf(id), c = G7.count(u);
  ok(ids.length && ids.every(x => /^tb:en-g7[ab]-u\d:/.test(x)) && new Set(ids).size === ids.length, `① ${id} 題目 id 開頭、唯一`);
  ok(c.total === ids.length, `① ${id} G7.count ${c.total} ≠ engine 實際 ${ids.length}`);
  ok(c.total >= TARGET(id) * 0.85 && c.total <= TARGET(id) * 1.15, `① ${id} 題數 ${c.total} 不在 ${TARGET(id)} ±15%`);
  // ② 用字、句長　③ 時態
  const A = M.book === '七上', maxLen = A ? 14 : 16, pastOK = IDX[id] >= IDX['en-g7b-u6'], oov = {}, longs = [], past = [], fut = [];
  texts(u).forEach(([w, t, len, tense, gl]) => {
    // 錯的選項（tense＝0 的選項）可以是故意拼錯的形（Zoes、Erics、rideed）：去掉 s／es／ed／ing 後在表內就算過
    C.tokens(t).forEach(x => { if (!inLex(x.k, gl) && !(!tense && [/s$/, /es$/, /ed$/, /ing$/].some(r => r.test(x.k) && inLex(x.k.replace(r, ''), gl))))(oov[x.w] = oov[x.w] || []).push(w); });
    if (len && wc(t) > maxLen) longs.push(`${w}（${wc(t)} 字）${t}`);
    if (tense && !pastOK && pastIn(t)) past.push(`${w} ${t}`);
    if (tense && FUT_RE.test(t)) fut.push(`${w} ${t}`);
  });
  ok(!Object.keys(oov).length, `② ${id} 表外字（不在 2000 字＋names.js＋gloss）：${Object.keys(oov).map(k => k + '@' + oov[k][0]).join('、')}`);
  ok(!longs.length, `② ${id} 句長超過 ${maxLen} 字：${longs.slice(0, 5).join('／')}`);
  ok(!past.length, `③ ${id} 還沒教過去式（g7b-u6 起）卻出現：${past.slice(0, 5).join('／')}`);
  ok(!fut.length, `③ ${id} 全冊不出未來式：${fut.slice(0, 5).join('／')}`);
  if (!pastOK) (u.sents || []).forEach(s => (s.blanks || []).forEach(b => b.opts.filter(o => o !== b.w && (PAST_IRR.has(o.toLowerCase()) || PAST_REG.has(o.toLowerCase()))).forEach(o => W(`③ ${id} s:${s.key} 空格干擾用了還沒教的過去式 ${o}（${isTplS(s) ? '模板，給 EN1' : '人工句'}）`))));
  // ④ 撞文
  const CP = corpus(), dup = [];
  manual(u).forEach(([k, t]) => grams7(t).forEach(g => { const src = (CP.get(g) || '').split('|').filter(s => s !== id); if (src.length) dup.push(`${k}「${g}」↔ ${src.join('、')}`); }));
  ok(!dup.length, `④ ${id} 人工句有 ≥ 7 字相同片段：${[...new Set(dup)].slice(0, 5).join('／')}`);
  // ⑤ 觀念卡、常見錯誤、版本　⑥ replies　⑦ read
  ok((u.gram || []).length >= 1 && (u.errs || []).length >= 3 && ['kh', 'hl', 'ny'].every(k => u.versions && u.versions[k]), `⑤ ${id} gram ${(u.gram || []).length}（≥ 1）、errs ${(u.errs || []).length}（≥ 3）、versions 三家`);
  const badR = (u.replies || []).filter(r => !(r.wrong && r.wrong.length === 3 && new Set(r.wrong).size === 3 && !r.wrong.includes(r.en)));
  ok(!badR.length, `⑥ ${id} replies 錯的選項要 3 個、互不相同、不等於正解：${badR.map(r => r.key).join('、')}`);
  const rd = u.read || [], badQ = [];
  rd.forEach(r => r.qs.forEach((q, k) => { if (!(q.opts.length === 4 && new Set(q.opts).size === 4 && q.a >= 0 && q.a < 4 && Number.isInteger(q.ev) && r.body[q.ev] && CJK.test(q.why || ''))) badQ.push(`rd${r.n}q${k + 1}`); }));
  ok(rd.length === 3 && !badQ.length, `⑦ ${id} read ${rd.length} 篇（要 3）、每題 4 個不同選項、ev 對得到一句、why 中文：${badQ.join('、')}`);
  return c;
}

// ================= --words（EN-W）=================
function checkWords() {
  const Wd = ctx.window.DATA_WORDS, isG7 = t => /^en-g7[ab]-u\d$/.test(t);
  ok(G7.errors.length === 0, 'words：G7.words 找不到的字：' + G7.errors.join('、'));
  const nw = Wd.filter(w => (w.tb || []).some(isG7)), rv = Wd.filter(w => (w.tb7r || []).some(isG7)), a = nw.filter(w => w.tb.some(t => /g7a/.test(t))).length;
  ok(Math.abs(nw.length - 1000) <= 10, `words：新字合計 ${nw.length}（1,000 ±10）`);
  ok(Math.abs(a - 485) <= 10, `words：七上新字 ${a}（485 ±10）`);
  ok(nw.every(w => w.tb.filter(isG7).length === 1), 'words：每個新字只屬一個單元：' + nw.filter(w => w.tb.filter(isG7).length > 1).map(w => w.w));
  ok(rv.every(w => w.tb7r.filter(isG7).length === 1) && !rv.some(w => (w.tb || []).some(isG7)), 'words：國小複習字只屬一個單元、不跟新字重疊');
  ok(nw.every(w => /^moe(1200|800)$/.test(w.src)), 'words：新字全在 2000 字內：' + nw.filter(w => !/^moe(1200|800)$/.test(w.src)).map(w => w.w));
  ok(rv.every(w => w.src === 'moe1200' && w.lv === 1), 'words：國小複習全是表一 lv1：' + rv.filter(w => !(w.src === 'moe1200' && w.lv === 1)).map(w => w.w));
  const lv23 = Wd.filter(w => w.src === 'moe1200' && (w.lv === 2 || w.lv === 3)), miss = lv23.filter(w => !(w.tb || []).some(isG7));
  ok(lv23.length === 827 && !miss.length, `words：表一 lv2＋lv3 ${lv23.length} 字全部分到（漏 ${miss.map(w => w.w)}）`);
  G7.UNITS.forEach(M => {
    const U = UN(M.id); if (!U) return ok(false, `words：${M.id} 還沒登記`);
    const g = (U.groups || []).flatMap(x => x.words || []).sort(), t = E.tbItems(M.id).words.map(KE.wordKey).sort();
    ok(JSON.stringify(g) === JSON.stringify(t), `words：${M.id} engine.tbItems().words ＝ 本單元 groups 新字`);
    ok((U.groups || []).every(x => x.key && x.title && x.icon && (x.words || []).length), `words：${M.id} 每組有 key／title／icon／words`);
    ok(Object.keys(U.tz || {}).every(k => g.includes(k)), `words：${M.id} tz 只寫本單元新字`);
  });
  console.log(`--words：新字 ${nw.length}（七上 ${a}、七下 ${nw.length - a}）＝已會字診斷清單長度；國小複習 ${rv.length}`);
}

// ================= --listen（EN-L）=================
function checkListen() {
  const EMO = /^(?:\p{Extended_Pictographic}|\u200d|\ufe0f|[\u{1F3FB}-\u{1F3FF}]|[\u{1F1E6}-\u{1F1FF}]|\u20e3|[0-9#*])+$/u;
  const sentsOf = s => String(s).replace(/\b(Mr|Mrs|Ms|Dr)\./g, '$1').replace(/\b([ap])\.m\./g, '$1m').split(/(?<=[.?!])\s+/).filter(x => /[A-Za-z]/.test(x));
  const lv1 = new Set(ctx.window.DATA_WORDS.filter(w => w.lv === 1).map(w => w.w.toLowerCase())), FUNC = new Set('a an the and or but to of in on at for with from up down out not no yes is am are be it this that these those what who where when how which why i you he she we they me him her us them my your his its our their do does don doesn can there here very too please oh ok okay hi hello mr mrs ms miss s'.split(' '));
  const raw = fs.readFileSync(path.join(root, 'data', 'textbook-g7-listen.js'));
  ok(raw[0] !== 0xEF, 'listen：檔案無 BOM');
  const known = new Set(), allSay = new Map(); let P = 0, T = 0;
  G7.UNITS.forEach(M => {
    const u = UN(M.id), i = M.i, A = M.book === '七上', L = (u && u.listen) || {}, pic = L.pic || [], talk = L.talk || [];
    // 用字進度（提醒）：本單元以前的新字＋國小 lv1＋各單元課文出現過的字
    ctx.window.DATA_WORDS.forEach(w => { if ((w.tb || []).includes(M.id) || (w.tb7r || []).includes(M.id)) known.add(w.w.toLowerCase()); });
    if (u) texts(Object.assign({}, u, { listen: null })).forEach(x => C.tokens(x[1]).forEach(t => C.stems(t.k, 'e').forEach(s => known.add(s))));
    const tq = talk.reduce((a, t) => a + (t.qs || []).length, 0); P += pic.length; T += tq;
    ok(pic.length >= 6 && tq >= 6, `listen：${M.id} pic ${pic.length}、talk 小題 ${tq}（各 ≥ 6）`);
    const say = [];
    pic.forEach(p => {
      const id = `${M.id} pic ${p.n}`, keys = (p.pics || []).map(x => x.e + (x.t ? ' ' + x.t : ''));
      ok(['M', 'F'].includes(p.spk) && keys.length === 3 && new Set(keys).size === 3 && p.pics.every(x => EMO.test(x.e)) && Number.isInteger(p.a) && p.a >= 0 && p.a < 3, `listen：${id} spk M／F、3 張不同的圖、e 只有表情符號、a 在範圍`);
      sentsOf(p.say).forEach(s => ok(wc(s) <= (A ? 12 : 15), `listen：${id} 句長 ${wc(s)}：${s}`));
      const k = p.say.toLowerCase(); ok(!allSay.has(k), `listen：${id} 跟 ${allSay.get(k)} 同一句`); allSay.set(k, id); say.push([id, p.say]);
    });
    talk.forEach(t => {
      const id = `${M.id} talk ${t.n}`, lines = t.lines || [[t.spk, t.say]], ss = lines.flatMap(l => sentsOf(l[1])), [lo, hi] = A ? [3, 5] : [4, 7];
      ok(lines.every(l => ['M', 'F'].includes(l[0])), `listen：${id} 說話者只有 M／F`);
      ok(ss.length >= lo && ss.length <= hi && ss.every(s => wc(s) <= (A ? 12 : 15)), `listen：${id} 句數 ${ss.length}（${lo}～${hi}）、句長 ≤ ${A ? 12 : 15}`);
      ok((t.qs || []).length >= 1 && t.qs.length <= 2 && t.qs.every(q => q.opts.length === 3 && new Set(q.opts).size === 3 && Number.isInteger(q.a) && q.a >= 0 && q.a < 3 && CJK.test(q.why || '')), `listen：${id} 1～2 小題、3 個不同選項、a 在範圍、why 中文`);
      lines.forEach(l => say.push([id, l[1]]));
    });
    say.forEach(([id, s]) => C.tokens(s).forEach(t => { if (!NAMES.has(t.k) && !FUNC.has(t.k) && !C.stems(t.k, 'e').some(x => known.has(x) || lv1.has(x))) W(`listen：${id} 用字在單元進度外：${t.w}`); }));
  });
  console.log(`--listen：pic ${P}、talk 小題 ${T}`);
}

// ================= EN0 全部 =================
function checkAll() {
  // ① id
  const g7ids = E.meta.filter(m => /-g7[ab]-/.test(m.id)).map(m => m.id);
  ok(g7ids.length && g7ids.every(id => /^tb:en-g7[ab]-u\d:/.test(id)), '① 國一題 id 都以 tb:en-g7[ab]-u<n>: 開頭');
  ok(new Set(g7ids).size === g7ids.length, '① 國一題 id 唯一（' + g7ids.length + ' 題）');
  // ② 單元、登記檔
  const books = [...new Set(G7.UNITS.map(u => u.book))];
  ok(G7.UNITS.length === 15 && books.join() === '七上,七下', '② G7.UNITS 15 單元、七上／七下');
  ok(G7.units().length === 15 && G7.units().every(u => u.book === G7.UNITS[IDX[u.id]].book), `② 15 個單元都登記了、book 對（${G7.units().length}）`);
  ok(REG.track === 'J1' && REG.subj === 'english' && REG.books.map(b => b.id + b.name).join() === 'g7a七上,g7b七下' && books.every(b => KG.bookTrack(b) === 'J1'), '② 登記檔 books 跟 G7.UNITS 一致');
  ok(REG.ready === true, '② 登記檔 ready:true（國一英文 12-03 上線）');
  ok(KG.trackOf('english', 'tb:en-g7a-u1:pic:1') === 'J1' && KG.trackOf('english', 'tb:hanlin-5-u1:ro:s1') === 'G5' && KG.trackOf('english', 'w:apple:listen') === '', '② trackOf：國一題 J1、五年級課本 G5、單字不分');
  // ③ 總數（每單元的在 checkUnit）
  ok(G7.total().total <= 13000, `③ 國一總題數 ${G7.total().total} ≤ 13,000`);
  ok(G7.total().total === g7ids.length, `③ G7.total ${G7.total().total} ＝ engine 國一題數 ${g7ids.length}`);

  // ④ 預算（照 test/smoke.js「英文全部學會的最壞情況」同一套算法；沒國一＝把國一題拿掉，跟 smoke 現在的題庫一樣）
  const SM = require(path.join(root, 'syncmerge.js'));
  const enWorst = all => {
    let seed = 20261123; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const ids = all.slice(), items = new Set(ids.map(q => E.itemOfQ(q))), T0 = Date.UTC(2026, 0, 1), agg = {}, learned = {}, mistakes = {};
    ids.forEach(q => { const c = Math.floor(rnd() * 3); agg[q] = c === 2 ? { n: 99, k: 99, fc: T0 } : c === 1 ? { n: 9, k: 1, fc: T0 } : { n: 5, k: 0 }; });
    [...items].forEach(k => { learned[k] = { at: new Date(T0 + Math.floor(rnd() * 6e10)).toISOString(), score: (1 + Math.floor(rnd() * 15)) + '/15' }; });
    const longQ = ids.slice().sort((a, b) => b.length - a.length);
    longQ.slice(0, 300).forEach((q, i) => { mistakes[q] = { c: 2, w: 99, t: 1.8e12 + i, u: 1.8e12 + i }; });
    longQ.slice(300, 600).forEach((q, i) => { mistakes[q] = { d: 1, w: 99, t: 1.8e12 + i, u: 1.8e12 + i }; });
    const log = Array.from({ length: 50 }, (_, i) => ({ t: T0 + 7e10 + i, id: longQ[i], m: 'textbook', k: 'textbook:x', y: 'reorder', ok: 1, a: 'x'.repeat(120) }));
    const en = SM.normalize({ cut: T0 + 6.9e10, log, agg, learned, mistakes });
    return { B: SM.bytes(SM.packDoc(en, null, 0)), ke: SM.packDoc(en, null, 0).ke };
  };
  const allIds = E.meta.map(m => m.id), w0 = enWorst(allIds.filter(q => !/-g7[ab]-/.test(q))), w1 = enWorst(allIds), LIM = SM.MAX_BYTES * 0.8, room = LIM - SM.MAX_BYTES / 4 - w1.B, dB = w1.B - w0.B;
  ok(dB <= 45000 && room >= 19000, `④ 英文最壞情況：沒國一 ${w0.B} B → 有國一 ${w1.B} B（+${dB} B ≤ 45,000）、做完餘裕 ${room} B（≥ 19,000）`);
  // done.tb：15 單元＋6 份段考模擬全部 100 分；app.js j1DoneRecord 用 KidsJH.put('en','tb',…) 存進 jen 分區（同步時搬到分區、不佔主文件），主文件增量 0 B；量的是 jen 分區裡這一節的大小
  const KC = require(path.join(root, 'completion.js'));
  let J = {}; G7.UNITS.map(u => u.id).concat(G7.MOCKS.map(m => m.id)).forEach((k, i) => { J = { tb: KC.record(J, 'tb', k, 100, 1.8e12 + i).tb }; });
  const jB = SM.bytes(SM.normDone(J)) - SM.bytes(SM.normDone({}));
  ok(Object.keys(SM.normDone(J).tb).length === 21 && jB <= 1500, `④ 國一 done.tb（15 單元＋6 份段考模擬）${jB} B ≤ 1,500、21 筆 normDone 都留著`);
  ok(G7.UNITS.concat(G7.MOCKS).every(x => KG.trackOf('english', 'tb:' + x.id) === 'J1'), '④ 國一單元、段考模擬的 key 都判成 J1（走 j1DoneRecord、存進 jen 分區、不佔主文件）');
  console.log(`④ 預算：英文最壞 ${w0.B} → ${w1.B} B（+${dB}；ke ${SM.bytes(w0.ke)} → ${SM.bytes(w1.ke)}）、做完餘裕 ${room} B；國一 done.tb 存進 jen 分區 ${jB} B（主文件 +0 B）`);

  // ⑤ 新家族（用真資料；某家族還沒有資料就跳過、記一筆）
  const units = G7.units(), find = f => { for (const u of units) { const x = f(u); if (x) return [u, x]; } return [null, null]; };
  const [UP, P0] = find(u => (u.listen && u.listen.pic || [])[0]), [UT, T0] = find(u => (u.listen && u.listen.talk || []).find(t => (t.qs || []).length >= 2));
  const [UR, R0] = find(u => (u.read || [])[0]), [UPT, PT] = find(u => (u.listen && u.listen.pic || []).find(p => p.pics.some(x => x.t)));
  const picS = x => x.e + (x.t ? ' ' + x.t : '');
  if (P0) {
    const q = E.get(`tb:${UP.id}:pic:${P0.n}`);
    ok(q && q.type === 'tb-pic' && q.options.length === 3 && q.answer === picS(P0.pics[P0.a]) && q.options.includes(q.answer) && q.parts[0].spk === P0.spk && q.speakText === P0.say && q.big, `⑤ pic（${UP.id} pic ${P0.n}）：type、3 張圖、答案、parts 帶聲音`);
  } else console.log('⑤ 跳過 pic：資料裡還沒有 pic');
  if (PT) { const q = E.get(`tb:${UPT.id}:pic:${PT.n}`); ok(q && PT.pics.every(x => q.options.includes(picS(x))), `⑤ pic 圖上的字 t 接在表情符號後面（${UPT.id} pic ${PT.n}）`); }
  if (T0) {
    const b = `tb:${UT.id}:talk:${T0.n}`, q1 = E.get(b + 'q1'), q2 = E.get(b + 'q2'), lines = T0.lines || [[T0.spk, T0.say]], other = (UT.listen.talk.find(t => t !== T0) || {}).n;
    ok(q1 && q1.type === 'tb-talk' && q1.answer === T0.qs[0].opts[T0.qs[0].a] && q1.parts.map(x => x.spk).join() === lines.map(l => l[0]).join() && q1.script.length === lines.length, `⑤ talk（${UT.id} talk ${T0.n}）：答案、M／F 聲音、文字稿`);
    ok(q2 && E.byId[b + 'q1'].card === E.byId[b + 'q2'].card && (other == null || E.byId[`tb:${UT.id}:talk:${other}q1`].card !== E.byId[b + 'q1'].card), '⑤ 同一組 talk card 相同、不同組不同');
  } else console.log('⑤ 跳過 talk：資料裡還沒有 2 小題的 talk');
  if (R0) {
    const q = E.get(`tb:${UR.id}:rd:${R0.n}q1`);
    ok(q && q.type === 'tb-read' && q.options.length === 4 && q.answer === R0.qs[0].opts[R0.qs[0].a] && q.passage.body.length === R0.body.length && q.passage.ev === R0.qs[0].ev && E.byId[`tb:${UR.id}:rd:${R0.n}q1`].card === 'rd:' + R0.n, `⑤ rd（${UR.id} rd ${R0.n}）：短文、4 選項、ev、card`);
  } else console.log('⑤ 跳過 rd：資料裡還沒有短文');
  units.forEach(u => { const F = E.tbq[u.id] || {}, c = G7.count(u); ok((F.pic || []).length === c.pic && (F.talk || []).length === c.talk && (F.rd || []).length === c.rd && (F.ed || []).length === c.ed, `⑤ ${u.id} engine pic／talk／rd／ed 題數＝G7.count`); });
  const sample = ['tb-pic', 'tb-talk', 'tb-read', 'tb-ed'].map(t => { const m = E.meta.find(x => x.type === t); return m ? E.get(m.id) : null; }).filter(Boolean);
  ok(sample.length && sample.every(x => KE.dailyKind(x) === '' && KE.TYPES[x.type]), `⑤ ${sample.map(x => x.type)}：dailyKind＝""（只算英文總數）、TYPES 有中文名`);
  ok(sample.every(x => E.check(x, x.answer).ok && !E.check(x, x.options.find(o => o !== x.answer)).ok), '⑤ 判分');
  const Ed = new KE.Engine({ words: [], textbook: [{ id: 'en-g7b-u6', ed: [{ key: 'e1', w: 'played', a: '/d/', why: '有聲 → /d/' }, { key: 'e2', w: 'wanted', a: '/ɪd/' }], sents: [] }] }), e1 = Ed.get('tb:en-g7b-u6:ed:e1');
  ok(e1 && e1.type === 'tb-ed' && e1.options.join() === '/t/,/d/,/ɪd/' && e1.answer === '/d/' && Ed.tbq['en-g7b-u6'].ed.length === 2, '⑤ -ed 念法家族 tb:<單元>:ed:<key>');
  // 引擎選配：x.v 關 🎤／ask、空格碰到縮寫（What's）
  const Ev = new KE.Engine({ words: [], textbook: [{ id: 'en-g7a-u0', sents: [{ key: 'p1', en: 'My number is two-five.', zh: '我的號碼是 25。', v: [], ask: { prompt: 'x' } }, { key: 'p2', en: "What's this?", zh: '這是什麼？', blanks: [{ fam: 'wh', w: 'What', opts: ['What', 'Who', 'Where'] }] }] }] });
  ok(!Ev.byId['tb:en-g7a-u0:sp:p1'] && !Ev.byId['tb:en-g7a-u0:ask:p1'] && Ev.byId['tb:en-g7a-u0:ro:p1'] && Ev.byId['tb:en-g7a-u0:sp:p2'], '⑤ x.v：v:[] 不出 🎤、ask，其他照出；沒寫 v 照舊');
  ok(Ev.get('tb:en-g7a-u0:wh:p2').prompt === "___'s this?", "⑤ 空格碰到縮寫：What's 挖得出 ___'s");

  // ⑥ 組卷（每個單元都組；不夠的家族往後補，不該湊不滿）
  units.forEach(u => {
    const F = E.tbq[u.id] || {}, lis = !!(F.pic || F.talk);
    const P1 = E.tbPractice(u.id);
    ok(!lis || (P1.some(x => x.type === 'tb-pic' || x.type === 'tb-talk') && !P1.some(x => x.type === 'tb-listen')), `⑥ ${u.id} 練習一輪：聽力 1 換成 pic 或 talk`);
    for (let r = 0; r < 2; r++) {
      const X = E.tbExam(u.id), L1 = X.filter(x => x.sec === '一、聽力');
      ok(X.length === 20 && L1.length === 4 && L1.filter(x => x.type === 'tb-pic' || x.type === 'tb-talk').length === (lis ? 2 : 0) && L1.every(x => x.hear) && X.filter(x => x.sec !== '一、聽力').every(x => !x.hear && !x.play), `⑥ ${u.id} 單元測驗 ${X.length} 題（20）、聽力 4 裡 2 題 pic／talk（${L1.map(x => x.type)}）`);
      const K = E.tbKaokao(u.id), KL = K.filter(x => x.sec === '一、聽力'), KR = K.filter(x => x.sec === '二、閱讀');
      ok(K.length === 25 && KL.length === 9 && KR.length === 16 && K.every(x => x.pts === 4 && x.options && !x.input) && new Set(K.map(x => x.id)).size === 25, `⑥ ${u.id} 會考小考 ${K.length} 題（聽力 ${KL.length}＋閱讀 ${KR.length}）、全選擇、每題 4 分、不重複`);
      ok(KL.filter(x => x.type === 'tb-pic').length === 2 && KL.filter(x => x.type === 'tb-talk').length === 3 && KL.filter(x => /:ans:/.test(x.id)).length === 4, `⑥ ${u.id} 會考小考聽力 pic 2、ans 4、talk 3`);
      ok(KL.filter(x => /:ans:/.test(x.id)).every(x => x.hear && !/[A-Za-z]{3}/.test(x.prompt) && x.speakText), `⑥ ${u.id} 基本問答藏題目文字、只播音`);
      ok(KR.filter(x => x.type === 'tb-read').length === 5 && KR.filter(x => /^w:/.test(x.id)).length === 3 && KR.filter(x => x.type === 'tb-fill').length === 8, `⑥ ${u.id} 會考小考閱讀：空格 8、單字 3、rd 5（${KR.map(x => x.type).join()}）`);
    }
  });
  ok(!mkE().tbExam(ctx.window.DATA_TEXTBOOK[0].id).some(x => x.hear), '⑥ 五年級單元測驗不受影響（沒有 hear）');
  const inR = (M, x) => { const u = (/^tb:([^:]+):/.exec(x.id) || [])[1], bk = G7.units().filter(y => y.book === M.book).map(y => y.id); return u ? (M.units.includes('*') ? bk : M.units).includes(u) : /^w:/.test(x.id); };
  G7.MOCKS.forEach(M => {
    for (let r = 0; r < 2; r++) {
      const Mk = E.tbMock(M), by = {};
      Mk.forEach(x => { const u = (/^tb:([^:]+):/.exec(x.id) || [])[1] || 'w'; by[u] = (by[u] || 0) + 1; });
      ok(Mk.length === 30 && new Set(Mk.map(x => x.id)).size === 30 && Mk.every(x => inR(M, x)), `⑥ ${M.id} 段考模擬 ${Mk.length} 題（30）、不重複、只抽範圍內單元`);
      const star = M.units.includes('*'), L = M.units.filter(u => u !== '*'), exp = 30 * (star ? 2 : 1) / (L.length + (star ? G7.units().filter(y => y.book === M.book).length : 0));   // '*'：列出的單元比重加倍
      ok(L.every(u => (by[u] || 0) >= Math.floor(exp / 2)), `⑥ ${M.id} 範圍單元平均分配（列出的單元各 ≥ ${Math.floor(exp / 2)}：${JSON.stringify(by)}）`);
      ok(Mk.filter(x => x.sec === '三、中翻英').length === 2 && Mk.filter(x => x.sec === '三、中翻英').every(x => x.input === 'type'), `⑥ ${M.id} 含 2 題打字中翻英`);
    }
  });
  ok(E.tbMock({ id: 'x', book: '七下', units: ['en-g7b-u9'] }).length === 0, '⑥ 範圍沒有單元 → 空卷');

  // ⑦ 單字複習到期日（台北日期、假時間）
  const T = s => Date.parse(s), Lr = at => ({ 'word:apple': { at } });
  const due = (at, now, log) => KE.reviewDue(['apple'], Lr(at), log || [], T(now)).length === 1;
  ok(!due('2026-12-01T10:00:00+08:00', '2026-12-01T22:00:00+08:00'), '⑦ 學會當天不到期');
  ok(due('2026-12-01T23:30:00+08:00', '2026-12-02T00:10:00+08:00'), '⑦ 照台北日期算：隔天 00:10 就到期（第 1 天）');
  ok(due('2026-12-01T10:00:00+08:00', '2026-12-02T09:00:00+08:00'), '⑦ 第 1 天到期');
  ok(!due('2026-12-01T10:00:00+08:00', '2026-12-03T09:00:00+08:00', [{ id: 'w:apple:listen', t: T('2026-12-02T20:00:00+08:00') }]), '⑦ 第 1 天複習過 → 第 2 天不到期');
  ok(due('2026-12-01T10:00:00+08:00', '2026-12-03T09:00:00+08:00', [{ id: 'w:apple:listen', t: T('2026-12-01T20:00:00+08:00') }]), '⑦ 到期前練的不算複習 → 第 2 天還是到期');
  ok(due('2026-12-01T10:00:00+08:00', '2026-12-04T09:00:00+08:00', [{ id: 'w:apple:type', t: T('2026-12-02T20:00:00+08:00') }]), '⑦ 第 3 天再到期');
  [7, 14, 30].forEach(d => ok(due('2026-12-01T10:00:00+08:00', new Date(T('2026-12-01T10:00:00+08:00') + d * 864e5).toISOString(), [{ id: 'w:apple:type', t: T('2026-12-01T10:00:00+08:00') + (d - 1) * 864e5 }]), `⑦ 第 ${d} 天到期`));
  ok(!due('2026-12-01T10:00:00+08:00', '2027-03-01T09:00:00+08:00', [{ id: 'w:apple:type', t: T('2026-12-31T10:00:00+08:00') }]), '⑦ 第 30 天複習過就畢業');
  ok(KE.reviewDue(['apple', 'cat'], { 'word:apple': { at: '2026-11-20T10:00:00+08:00' }, 'word:cat': { at: '2026-12-01T10:00:00+08:00' }, 'word:dog': { removedAt: 'x' } }, [], T('2026-12-02T09:00:00+08:00')).join() === 'apple,cat', '⑦ 越早到期越前面、沒學會的不出');

  // ⑧ app.js／subjects.js 接線
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');
  ok(/KidsDaily\.rec\('english', res\.ok, KE\.dailyKind\(q\), prev, trk && trk !== 'G5' \? trk : undefined, enUnit\(q\), E\.byId\[q\.id\] \|\| q\)/.test(app) && /KidsGrades\.trackOf\('english', q\.id\)/.test(app), '⑧ KidsDaily.rec 第 5 參數＝年級（國一題 J1）；第 7 參數＝題目 meta（12-04 國二島四區）');
  ok(/G7\.MOCKS/.test(app) && /tbKaokao\(/.test(app) && /tbMock\(/.test(app) && /kind !== 'kaokao'/.test(app), '⑧ app.js 接 tbKaokao／tbMock（G7.MOCKS）、會考小考不記完成');
  ok(/tbTrack\(Q\.cfg\.tb\) === 'G5' \? \(window\.KidsDone && KidsDone\.record\('tb'/.test(app) && /function j1DoneRecord\(key, pct\)[\s\S]{0,300}cur\.j1done = [\s\S]{0,120}save\('ke_settings', cur\)/.test(app) && /'tbv'\]\.concat\('j1done'\)/.test(app) && /function j1DoneRecord\(key, pct\) \{\s*try \{ const JH = window\.KidsJH; if \(JH && JH\.put && JH\.put\('en', 'tb', key, pct\)\) return;/.test(app) && !/kids_done_j1/.test(app),
    '⑧ 國一 done.tb 走 j1DoneRecord（有 KidsJH → kids_done.tb、同步進國中分區；舊版 sync.js 才退回本機 ke_settings.j1done、saveSettings 不蓋掉），五年級照舊 KidsDone.record');
  const syn = fs.readFileSync(path.join(root, 'sync.js'), 'utf8') + fs.readFileSync(path.join(root, 'syncmerge.js'), 'utf8');
  ok(/不同步：[^\n]*ke_settings/.test(syn) && !/getItem\(\s*['"]ke_settings|=\s*'ke_settings'/.test(syn), '⑧ ke_settings 不進同步（sync.js 列在「不同步」、不讀它）→ 國一 done.tb 同步增量 0 B');
  ok(/if \(M\) return tbMockPage\(M\)/.test(app) && /G7\.MOCKS[\s\S]{0,300}#tb\/\$\{M\.id\}\/test/.test(sj), '⑧ 英文科目頁「考」分頁有國一段考模擬入口（#tb/<模擬 id>/test → tbMockPage）');
  ok(/<script src="gept\/gept-tts\.js"><\/script>/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8')), '⑧ index.html 載入 gept/gept-tts.js（聽力男女聲）');
}

// ================= 跑 =================
const sum = {};
if (MODE === 'all') { checkAll(); G7.UNITS.forEach(M => { const c = checkUnit(M.id); if (c) sum[M.id.replace('en-', '')] = c.total; }); checkWords(); checkListen(); }
else if (MODE === 'unit') { const c = checkUnit(ONLY); if (c) console.log(`${ONLY}：${c.total} 題（目標 ${TARGET(ONLY)} ±15%）${JSON.stringify(c)}`); }
else if (MODE === 'words') checkWords();
else checkListen();
if (MODE === 'all') console.log(`國一英文：15 單元 ${G7.total().total} 題 ${JSON.stringify(sum)}`);
console.log(`${fail ? '✗' : '✓'} j1-english${MODE === 'all' ? '' : ' ' + argv.join(' ')}：${pass} 通過、${fail} 失敗${warn ? `、提醒 ${warn}（-v 看）` : ''}`);
process.exit(fail ? 1 : 0);
