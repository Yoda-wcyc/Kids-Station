// node test/j2-english.test.js [--unit <單元id> | --sample | --words | --listen] [-v] — 國二英文驗收（G8_ENGLISH_SPEC §11、§12、§14）
// 不帶參數＝全部：殼與預算（下面 ①～⑦）＋樣本單元 test/fixtures/g8a1-sample.js 跑一遍 --unit／--listen＋已經登記的國二單元各跑 --unit（＋有資料才跑 --words／--listen）。
//   ①國二題 id 以 tb:en-g8[ab]-u 開頭、唯一、不跟國一撞　②G7.extend 接上 12 單元＋6 份段考模擬、登記檔一致、extend 的防呆（撞名、國一冊別、半套）
//   ③國一不受影響：載入國二核心後國一 key 快照（test/fixtures/j1-english-keys.json）一筆不差、G7.total() 照舊只算國一
//   ④預算：照 smoke／j1 同一套「英文全部學會的最壞情況」；2026-12-03 起國二題目的 ke 進 jen（主對話定）→ 主文件國二 +0 B（國二目標投影、真資料都斷言）、國一做完餘裕 ≥ 19,000
//   ⑤國中分區 jen（國一＋國二 done.tb＋國二題目 ke）≤ 38,000 B、≤ JH_PART_MAX，tb 國二增量 ≤ 1,500 B（上限不放寬）；國二硬上限改用 jen 現算　⑥段考模擬（範圍單元都登記了才考）　⑦app.js 接線
// --unit <id>（E8-2～E8-7 單元包交件用）：①題數＝engine、在 421 ±15%、id 唯一　②用字 ⊂ 2000 字＋names.js＋gloss、句長 ≤ 18　③文法進度（GATE）：u6 前無未來式、
//   八下 u1 前無比較級、u2 前無最高級、u3 前無過去進行式、八下 u6 前無附加問句；全冊不准完成式、被動、who／which 關係子句　④人工句跟國一、其他國二單元、gept、english-reading 沒有 ≥ 7 字相同片段
//   ⑤gram ≥ 1、errs ≥ 3、versions 三家　⑥replies 3 個錯的互不相同　⑦read 3 篇、每篇 100～160 字、gloss ≤ 3、選項 4 個、ev 對得到、why 中文　⑧練習、單元測驗、會考小考組得起來
// --sample：用樣本單元跑 --unit＋--listen（不用真資料）。--words（E8-W）、--listen（E8-L）照 §6、§7。-v 印出提醒（warn，不算失敗）。
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const argv = process.argv.slice(2), has = f => argv.includes(f), ui = argv.indexOf('--unit'), ONLY = ui >= 0 ? argv[ui + 1] : null;
const MODE = ONLY ? 'unit' : has('--sample') ? 'sample' : has('--words') ? 'words' : has('--listen') ? 'listen' : 'all', VERBOSE = has('-v');
const KE = require(path.join(root, 'engine.js')), KG = require(path.join(root, 'grades.js')), REG = require(path.join(root, 'grades', 'j2-english.js'));
const C = require(path.join(root, 'gept', 'gept-core.js')), MOE = require(path.join(root, 'gept', 'vocab', 'moe2000.js')).moe, NAMES = new Set(require(path.join(root, 'gept', 'vocab', 'names.js')).names.map(s => s.toLowerCase()));
let pass = 0, fail = 0, warn = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const W = m => { warn++; if (VERBOSE) console.log('warn', m); };
let BUDGET_NOTE = '';

// ================= 載入（國一全部＋國二核心＋國二資料檔；--sample 換成樣本單元）=================
const G7_FILES = ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen'];
const G8_FILES = ['textbook-g8-words-a', 'textbook-g8-words-b', 'textbook-g8-a1', 'textbook-g8-a2', 'textbook-g8-a3', 'textbook-g8-b1', 'textbook-g8-b2', 'textbook-g8-b3', 'textbook-g8-listen'];
const run = (ctx, f) => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: path.relative(root, f) });
function load(sample) {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  G7_FILES.concat('textbook-g8').forEach(n => run(ctx, path.join(root, 'data', n + '.js')));
  const got = sample ? [] : G8_FILES.filter(n => fs.existsSync(path.join(root, 'data', n + '.js')));
  got.forEach(n => run(ctx, path.join(root, 'data', n + '.js')));
  if (sample) run(ctx, path.join(__dirname, 'fixtures', 'g8a1-sample.js'));
  run(ctx, path.join(root, 'data', 'oral.js'));
  const D = ctx.window, E = new KE.Engine({ words: D.DATA_WORDS, phrases: D.DATA_PHRASES, roots: D.DATA_ROOTS, grammar: D.DATA_GRAMMAR, patterns: D.DATA_PATTERNS, textbook: D.DATA_TEXTBOOK });
  return { D, G7: D.G7, E, files: got };
}
const G8_IDS = ['a', 'b'].flatMap(b => [1, 2, 3, 4, 5, 6].map(n => `en-g8${b}-u${n}`)), isG8 = t => /^en-g8[ab]-u\d$/.test(t), isG7 = t => /^en-g7[ab]-u\d$/.test(t);
const TARGET = 421, MAXLEN = 18;
const CJK = /[\u4e00-\u9fff]/, wc = t => (String(t).match(/[A-Za-z0-9$]+(?:['’.,:-][A-Za-z0-9]+)*/g) || []).length;
const LEX = C.lexOf('e', { moe: MOE }), inLex = (k, gl) => NAMES.has(k) || C.stems(k, 'e').some(s => LEX[s]) || !!(gl && gl.has(k));

// ================= 文法進度（§5-1「只用這單元以前教過的文法」＋§5-2「不收」）=================
function grammarRules(S) {
  const G7 = S.G7, IDX = G7.IDX, Wd = S.D.DATA_WORDS, IRR = G7.morph.IRR;
  const WORD = new Set(Wd.map(w => String(w.w).toLowerCase())), WORD_AS = new Set(Wd.filter(w => !/v/.test(w.pos || '')).map(w => String(w.w).toLowerCase()));
  const PPI = 'been gone done seen eaten taken given written spoken broken chosen driven ridden known grown thrown flown drawn forgotten gotten fallen hidden bitten worn torn begun swum sung rung drunk shown'.split(' ');
  const PART = new Set(Wd.filter(w => /v/.test(w.pos || '') && /^[a-z]+$/.test(w.w) && !IRR[w.w]).map(w => G7.morph.past(w.w)).concat(Object.values(IRR), PPI).filter(p => !WORD_AS.has(p) && !['read', 'put', 'cut', 'hit', 'hurt', 'let', 'set', 'cost'].includes(p)));
  const toks = t => String(t).toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || [];
  const after = (t, heads, test) => { const k = toks(t); return k.some((w, i) => heads.includes(w) && i + 1 < k.length && test(k[i + 1], k[i + 2])); };
  const notAdj = w => !WORD.has(w);   // was＋V-ing：-ing 字本身是表內字（interesting、morning…）就不算進行式
  return [
    // [說明, 從哪個單元起可以用（null＝國二全部不准）, 判斷]
    ['未來式（will／be going to／tomorrow）', IDX['en-g8a-u6'], t => /\b(will|won't|shall)\b|'ll\b|(?<!see you )\btomorrow\b|\bgoing to (?!the\b|a\b|an\b|my\b|your\b|his\b|her\b|our\b|their\b|school\b|bed\b|work\b|class\b|[A-Z])[a-z]+/i.test(t)],
    ['過去進行式（was／were＋V-ing）', IDX['en-g8a-u3'], t => after(t, ['was', 'were', "wasn't", "weren't"], w => /ing$/.test(w) && notAdj(w))],
    ['比較級（than、as…as）', IDX['en-g8b-u1'], t => /\bthan\b|\bas \w+ as\b/i.test(t)],
    ['最高級（the most／the -est）', IDX['en-g8b-u2'], t => /\bthe (most|least|best|worst)\b/i.test(t) || toks(t).some((w, i, k) => k[i - 1] === 'the' && /[a-z]est$/.test(w) && !WORD.has(w))],
    ['附加問句（…, isn\'t it?）', IDX['en-g8b-u6'], t => /,\s*(is|are|was|were|do|does|did|can|could|will|would|should|have|has)(n't)?\s+(I|you|he|she|it|we|they|there)\s*\?/i.test(t)],
    ['完成式（have／has＋過去分詞，國三才教）', null, t => after(t, ['have', 'has', "haven't", "hasn't", "i've", "you've", "we've", "they've"], w => PART.has(w))],
    ['被動語態（be＋過去分詞，國三才教）', null, t => after(t, ['am', 'is', 'are', 'was', 'were', 'be', 'been', "isn't", "aren't", "wasn't", "weren't"], (w, w2) => PART.has(w) && !(w2 === 'up' || w2 === 'out')) && !/\bborn\b/.test(t)],
    ['關係子句（名詞後接 who／which，國三才教）', null, t => /[A-Za-z,]\s+(who|which|whom)\b/i.test(t.replace(/^[^A-Za-z]*(who|which|whom)\b/i, ''))]
  ];
}

// ================= 撞文語料：gept/data、english-reading/data 每個字串常數＋國一、國二各單元人工句 =================
const toks7 = s => String(s).toLowerCase().replace(/(\d+):(\d+)/g, '$1$2').replace(/\b([ap])\.m\./g, '$1m').match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
const grams7 = s => { const t = toks7(s), o = []; for (let i = 0; i + 7 <= t.length; i++) o.push(t.slice(i, i + 7).join(' ')); return o; };
let FILES7 = null;
const fileGrams = () => {
  if (FILES7) return FILES7;
  FILES7 = new Map();
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.js$/.test(e.name)) { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(/(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g)) grams7(m[2].replace(/\\'/g, "'")).forEach(g => { if (!FILES7.has(g)) FILES7.set(g, path.relative(root, f)); }); } });
  walk(path.join(root, 'gept', 'data')); walk(path.join(root, 'english-reading', 'data'));
  return FILES7;
};
const manual = (G7, u) => [].concat((u.sents || []).filter(s => !G7.isTpl(s)).map(s => ['s:' + s.key, s.en]), (u.replies || []).filter(r => !G7.isTpl(r)).map(r => ['r:' + r.key, r.q + ' ' + r.en]),
  ((u.dialog && u.dialog.lines) || []).map((l, i) => ['dl' + i, l.en]), (u.read || []).map(r => ['rd' + r.n, r.body.join(' ')]));
function corpus(S) {
  if (S.CP) return S.CP;
  const CP = S.CP = new Map(fileGrams());
  S.G7.units().forEach(u => manual(S.G7, u).forEach(([, t]) => grams7(t).forEach(g => { const v = CP.get(g); if (!v) CP.set(g, u.id); else if (/^en-g[78]/.test(v) && !v.split('|').includes(u.id)) CP.set(g, v + '|' + u.id); })));
  return CP;
}
// 單元裡要檢查用字／文法的英文：[位置, 文字, 句長要檢查嗎, 文法要檢查嗎, gloss]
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

// ================= --unit（E8-2～E8-7）=================
function checkUnit(S, id, tag) {
  const { G7, E } = S, u = G7.units().find(x => x.id === id), M = G7.UNITS[G7.IDX[id]], L = tag || id;
  if (!M || !isG8(id)) return ok(false, `--unit ${id}：不是國二單元（要是 ${G8_IDS.join('／')}）`);
  if (!u) return ok(false, `${L} 還沒登記（G7.unit 沒呼叫）`);
  // ① 題數
  const ids = E.meta.filter(m => m.id.startsWith(`tb:${id}:`)).map(m => m.id), c = G7.count(u);
  ok(ids.length && ids.every(x => /^tb:en-g8[ab]-u\d:/.test(x)) && new Set(ids).size === ids.length, `① ${L} 題目 id 開頭、唯一`);
  ok(c.total === ids.length, `① ${L} G7.count ${c.total} ≠ engine 實際 ${ids.length}`);
  ok(c.total >= TARGET * 0.85 && c.total <= TARGET * 1.15, `① ${L} 題數 ${c.total} 不在 ${TARGET} ±15%（§11-1）`);
  // ② 用字、句長　③ 文法進度
  const RULES = S.RULES || (S.RULES = grammarRules(S)), ui = G7.IDX[id], oov = {}, longs = [], bad = {};
  texts(u).forEach(([w, t, len, gram, gl]) => {
    C.tokens(t).forEach(x => { if (!inLex(x.k, gl) && !(!gram && [/s$/, /es$/, /ed$/, /ing$/].some(r => r.test(x.k) && inLex(x.k.replace(r, ''), gl)))) (oov[x.w] = oov[x.w] || []).push(w); });
    if (len && wc(t) > MAXLEN) longs.push(`${w}（${wc(t)} 字）${t}`);
    if (gram) RULES.forEach(([name, from, f]) => { if ((from == null || ui < from) && f(t)) (bad[name] = bad[name] || []).push(`${w} ${t}`); });
  });
  ok(!Object.keys(oov).length, `② ${L} 表外字（不在 2000 字＋names.js＋gloss）：${Object.keys(oov).map(k => k + '@' + oov[k][0]).join('、')}`);
  ok(!longs.length, `② ${L} 句長超過 ${MAXLEN} 字：${longs.slice(0, 5).join('／')}`);
  RULES.forEach(([name, from]) => ok(!bad[name], `③ ${L} ${from == null ? '國二不准' : '還沒教'}${name}${from == null ? '' : `（${G7.UNITS[from].id} 起）`}：${(bad[name] || []).slice(0, 4).join('／')}`));
  // ④ 撞文
  const CP = corpus(S), dup = [];
  manual(G7, u).forEach(([k, t]) => grams7(t).forEach(g => { const src = (CP.get(g) || '').split('|').filter(s => s && s !== id); if (src.length) dup.push(`${k}「${g}」↔ ${src.join('、')}`); }));
  ok(!dup.length, `④ ${L} 人工句有 ≥ 7 字相同片段：${[...new Set(dup)].slice(0, 5).join('／')}`);
  // ⑤ 觀念卡、常見錯誤、版本　⑥ replies　⑦ read
  ok((u.gram || []).length >= 1 && (u.errs || []).length >= 3 && ['kh', 'hl', 'ny'].every(k => u.versions && u.versions[k]), `⑤ ${L} gram ${(u.gram || []).length}（≥ 1）、errs ${(u.errs || []).length}（≥ 3）、versions 三家`);
  const badR = (u.replies || []).filter(r => !(r.wrong && r.wrong.length === 3 && new Set(r.wrong).size === 3 && !r.wrong.includes(r.en)));
  ok(!badR.length, `⑥ ${L} replies 錯的選項要 3 個、互不相同、不等於正解：${badR.map(r => r.key).join('、')}`);
  const rd = u.read || [], badQ = [], badLen = [];
  rd.forEach(r => {
    const n = r.body.reduce((a, t) => a + wc(t), 0), g = Object.keys(r.gloss || r.gl || {}).length;
    if (n < 100 || n > 160 || g > 3) badLen.push(`rd${r.n} ${n} 字、gloss ${g}`);
    r.qs.forEach((q, k) => { if (!(q.opts.length === 4 && new Set(q.opts).size === 4 && q.a >= 0 && q.a < 4 && Number.isInteger(q.ev) && r.body[q.ev] && CJK.test(q.why || ''))) badQ.push(`rd${r.n}q${k + 1}`); });
  });
  ok(rd.length === 3 && !badQ.length, `⑦ ${L} read ${rd.length} 篇（要 3）、每題 4 個不同選項、ev 對得到一句、why 中文：${badQ.join('、')}`);
  ok(!badLen.length, `⑦ ${L} 短文每篇 100～160 字、表外字 gloss ≤ 3（§8）：${badLen.join('／')}`);
  // ⑧ 組卷（照國一 §9-3：練習 15、單元測驗 20、會考小考 25）
  const P1 = E.tbPractice(id), X = E.tbExam(id), K = E.tbKaokao(id);
  ok(P1.length >= 12 && X.length === 20 && K.length === 25 && new Set(K.map(x => x.id)).size === 25, `⑧ ${L} 練習 ${P1.length}、單元測驗 ${X.length}（20）、會考小考 ${K.length}（25）組得起來`);
  return c;
}

// ================= --words（E8-W，§6）=================
function checkWords(S) {
  const { G7, E } = S, Wd = S.D.DATA_WORDS;
  ok(G7.errors.length === 0, 'words：G7.words 找不到的字：' + G7.errors.join('、'));
  const nw = Wd.filter(w => (w.tb || []).some(isG8)), rv = Wd.filter(w => (w.tb7r || []).some(isG8)), a = nw.filter(w => w.tb.some(t => /g8a/.test(t))).length;
  ok(Math.abs(nw.length - 330) <= 10, `words：國二新字合計 ${nw.length}（330 ±10）`);
  ok(Math.abs(a - 165) <= 5, `words：八上新字 ${a}（165 ±5）`);
  ok(nw.every(w => w.tb.filter(isG8).length === 1), 'words：每個新字只屬一個國二單元：' + nw.filter(w => w.tb.filter(isG8).length > 1).map(w => w.w));
  ok(nw.every(w => w.src === 'moe800' && !w.tb.some(isG7)), 'words：新字全在表二、而且不是國一的新字：' + nw.filter(w => !(w.src === 'moe800' && !w.tb.some(isG7))).map(w => w.w));
  ok(rv.every(w => (w.tb || []).some(isG7) && !(w.tb || []).some(isG8)), 'words：國一字複習全是國一新字（tb 有 -g7）、不跟國二新字重疊：' + rv.filter(w => !(w.tb || []).some(isG7)).map(w => w.w));
  G7.UNITS.filter(M => isG8(M.id)).forEach(M => {
    const U = G7.units().find(x => x.id === M.id); if (!U) return W(`words：${M.id} 還沒登記單元（G7.unit），groups 比對跳過`);
    const g = (U.groups || []).flatMap(x => x.words || []).sort(), t = E.tbItems(M.id).words.map(KE.wordKey).sort();
    ok(JSON.stringify(g) === JSON.stringify(t), `words：${M.id} engine.tbItems().words ＝ 本單元 groups 新字`);
    ok((U.groups || []).every(x => x.key && x.title && x.icon && (x.words || []).length), `words：${M.id} 每組有 key／title／icon／words`);
    ok(Object.keys(U.tz || {}).every(k => g.includes(k)), `words：${M.id} tz 只寫本單元新字`);
  });
  const left = Wd.filter(w => w.src === 'moe800' && !(w.tb || []).some(t => isG7(t) || isG8(t))).length;
  console.log(`--words：國二新字 ${nw.length}（八上 ${a}、八下 ${nw.length - a}）、國一字複習 ${rv.length}；表二留給國三 ${left} 字`);
}

// ================= --listen（E8-L，§7）=================
const SKILLS = ['order', 'predict', 'detail', 'gist'];
function checkListen(S, ids, fileCheck) {
  const { G7, D } = S, EMO = /^(?:\p{Extended_Pictographic}|\u200d|\ufe0f|[\u{1F3FB}-\u{1F3FF}]|[\u{1F1E6}-\u{1F1FF}]|\u20e3|[0-9#*])+$/u;
  const sentsOf = s => String(s).replace(/\b(Mr|Mrs|Ms|Dr)\./g, '$1').replace(/\b([ap])\.m\./g, '$1m').split(/(?<=[.?!])\s+/).filter(x => /[A-Za-z]/.test(x));
  if (fileCheck) { const f = path.join(root, 'data', 'textbook-g8-listen.js'); ok(fs.existsSync(f) && fs.readFileSync(f)[0] !== 0xEF, 'listen：data/textbook-g8-listen.js 存在、無 BOM'); }
  const allSay = new Map(); let P = 0, T = 0;
  ids.forEach(id => {
    const u = G7.units().find(x => x.id === id) || { listen: (G7.pending[id] || {}).listen }, Lz = u.listen || {}, pic = Lz.pic || [], talk = Lz.talk || [];
    const tq = talk.reduce((a, t) => a + (t.qs || []).length, 0); P += pic.length; T += tq;
    ok(pic.length >= 6 && tq >= 10, `listen：${id} pic ${pic.length}（≥ 6）、talk 小題 ${tq}（≥ 10）`);
    pic.forEach(p => {
      const k = `${id} pic ${p.n}`, keys = (p.pics || []).map(x => x.e + (x.t ? ' ' + x.t : ''));
      ok(['M', 'F'].includes(p.spk) && keys.length === 3 && new Set(keys).size === 3 && p.pics.every(x => EMO.test(x.e)) && Number.isInteger(p.a) && p.a >= 0 && p.a < 3, `listen：${k} spk M／F、3 張不同的圖、e 只有表情符號、a 在範圍`);
      sentsOf(p.say).forEach(s => ok(wc(s) <= 16, `listen：${k} 句長 ${wc(s)}（≤ 16）：${s}`));
      const low = p.say.toLowerCase(); ok(!allSay.has(low), `listen：${k} 跟 ${allSay.get(low)} 同一句`); allSay.set(low, k);
    });
    talk.forEach(t => {
      const k = `${id} talk ${t.n}`, lines = t.lines || [[t.spk, t.say]], ss = lines.flatMap(l => sentsOf(l[1]));
      ok(lines.every(l => ['M', 'F'].includes(l[0])), `listen：${k} 說話者只有 M／F（可以只有一個聲音）`);
      ok(ss.length >= 5 && ss.length <= 8 && ss.every(s => wc(s) <= 16), `listen：${k} 句數 ${ss.length}（5～8）、句長 ≤ 16`);
      ok((t.qs || []).length >= 1 && t.qs.length <= 2 && t.qs.every(q => q.opts.length === 3 && new Set(q.opts).size === 3 && Number.isInteger(q.a) && q.a >= 0 && q.a < 3 && CJK.test(q.why || '') && (q.skill == null || SKILLS.includes(q.skill))),
        `listen：${k} 1～2 小題、3 個不同選項、a 在範圍、why 中文、skill 是 ${SKILLS.join('／')}`);
    });
    ok(talk.some(t => (t.qs || []).some(q => q.skill === 'order')), `listen：${id} 至少 1 題事件排序（skill:'order'）`);
    const as = pic.map(p => p.a).concat(talk.flatMap(t => (t.qs || []).map(q => q.a)));
    if (as.length >= 6 && new Set(as).size === 1) W(`listen：${id} 答案位置全部一樣（${as[0]}）`);
  });
  console.log(`--listen：${ids.length} 單元 pic ${P}、talk 小題 ${T}`);
}

// ================= 全部（殼、預算、接線）=================
const SM = require(path.join(root, 'syncmerge.js')), KC = require(path.join(root, 'completion.js'));
function checkAll(S) {
  const { G7, E } = S, IDX = G7.IDX, g7u = G7.UNITS.filter(u => isG7(u.id)), g8u = G7.UNITS.filter(u => isG8(u.id)), g8m = G7.MOCKS.filter(m => /-g8[ab]-m\d$/.test(m.id));
  // ① id
  const ids8 = E.meta.filter(m => /-g8[ab]-/.test(m.id)).map(m => m.id), ids7 = new Set(E.meta.filter(m => /-g7[ab]-/.test(m.id)).map(m => m.id));
  ok(ids8.every(id => /^tb:en-g8[ab]-u\d:/.test(id)) && new Set(ids8).size === ids8.length && !ids8.some(id => ids7.has(id)), `① 國二題 id 以 tb:en-g8[ab]-u<n>: 開頭、唯一、不跟國一撞（${ids8.length} 題）`);
  // ② extend、登記檔
  ok(G7.UNITS.length === 27 && g7u.length === 15 && g8u.map(u => u.id).join() === G8_IDS.join() && g8u.every((u, j) => u.i === 15 + j && IDX[u.id] === 15 + j), '② G7.extend：國一 15 單元不動，國二 12 單元接在後面（i＝15～26）');
  ok(g8u.every(u => u.book === (/g8a/.test(u.id) ? '八上' : '八下') && u.title && ['hl', 'kh', 'ny'].every(k => u.versions[k])), '② 國二單元 book 八上／八下、標題、三家對照都有');
  const MK = { m1: ['u1', 'u2'], m2: ['u3', 'u4'], m3: ['u5', 'u6', '*'] };
  ok(G7.MOCKS.length === 12 && g8m.length === 6 && g8m.every(m => m.book === (/g8a/.test(m.id) ? '八上' : '八下') && m.units.join() === MK[m.id.slice(-2)].map(x => x === '*' ? x : m.id.slice(0, 6) + '-' + x).join()), '② 段考模擬：國二 6 份、範圍＝翰林 Review 1／2／3（u1～2、u3～4、u5～6＋全冊）');
  ok(REG.track === 'J2' && REG.subj === 'english' && REG.books.map(b => b.id + b.name).join() === 'g8a八上,g8b八下' && ['八上', '八下'].every(b => KG.bookTrack(b) === 'J2'), '② 登記檔 grades/j2-english.js：J2、books 跟 G7.UNITS 一致');
  ok(REG.ready === false || G8_IDS.every(id => G7.units().some(u => u.id === id)), `② 登記檔 ready:${REG.ready}（12 單元全部登記、驗收過才准 true）`);
  ok(KG.trackOf('english', 'tb:en-g8a-u1:ro:s1') === 'J2' && KG.trackOf('english', 'tb:en-g8b-m3') === 'J2' && KG.trackOf('english', 'tb:en-g7a-u1:ro:s1') === 'J1', '② trackOf：國二題、段考模擬 J2，國一照舊 J1');
  extendGuards();
  // ③ 國一不受影響（載入國二核心＋國二資料後）
  const FX = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'j1-english-keys.json'), 'utf8')), CAND = G7._cand, CL = G7._candL, hh = a => G7._hash(a.join('\n')), bad = [];
  Object.keys(FX.keys).forEach(id => Object.keys(FX.keys[id]).forEach(k => { if ((CAND[id] || {})[k] !== FX.keys[id][k]) bad.push(`${id} ${k}`); }));
  Object.keys(FX.lists).forEach(id => Object.keys(FX.lists[id]).forEach(c => { const [n, h] = FX.lists[id][c], Ls = CL[id] && CL[id][c]; if (!Ls || Ls.length < n || hh(Ls.slice(0, n)) !== h) bad.push(`${id} 代號 ${c}`); }));
  ok(!bad.length, `③ 載入國二後國一 key 快照對不上 ${bad.length} 筆：${bad.slice(0, 5).join('／')}`);
  const T7 = G7.total(), T8 = G7.total(['八上', '八下']);
  ok(T7.limit === 13000 && T7.ok && Object.keys(T7.by).every(isG7) && T7.total === ids7.size, `③ G7.total() 只算國一（${T7.total} 題 ＝ engine 國一 ${ids7.size}、上限 13,000）`);
  ok(T8.limit === null && Object.keys(T8.by).every(isG8) && T8.total === ids8.length, `③ G7.total(['八上','八下']) 只算國二（${T8.total} 題 ＝ engine ${ids8.length}；上限現算）`);

  // ④ 預算（照 j1-english.test.js ④／smoke「英文全部學會的最壞情況」同一套算法）
  // 2026-12-03 主對話定（G8 §15 #1 選 1）：國二題目的 ke（agg、learned 開頭 tb:en-g8*）進國中分區 jen（syncmerge.js EN）→ 主文件國二 +0 B；國二上限改看 jen（≤ 38,000 B、≤ JH_PART_MAX，都不放寬）
  const enDoc = all => {
    let seed = 20261123; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const ids = all.slice(), items = new Set(ids.map(q => E.itemOfQ(q))), T0 = Date.UTC(2026, 0, 1), agg = {}, learned = {}, mistakes = {};
    ids.forEach(q => { const c = Math.floor(rnd() * 3); agg[q] = c === 2 ? { n: 99, k: 99, fc: T0 } : c === 1 ? { n: 9, k: 1, fc: T0 } : { n: 5, k: 0 }; });
    [...items].forEach(k => { learned[k] = { at: new Date(T0 + Math.floor(rnd() * 6e10)).toISOString(), score: (1 + Math.floor(rnd() * 15)) + '/15' }; });
    const longQ = ids.slice().sort((a, b) => b.length - a.length);
    longQ.slice(0, 300).forEach((q, i) => { mistakes[q] = { c: 2, w: 99, t: 1.8e12 + i, u: 1.8e12 + i }; });
    longQ.slice(300, 600).forEach((q, i) => { mistakes[q] = { d: 1, w: 99, t: 1.8e12 + i, u: 1.8e12 + i }; });
    const log = Array.from({ length: 50 }, (_, i) => ({ t: T0 + 7e10 + i, id: longQ[i], m: 'textbook', k: 'textbook:x', y: 'reorder', ok: 1, a: 'x'.repeat(120) }));
    return SM.normalize({ cut: T0 + 6.9e10, log, agg, learned, mistakes });
  };
  const enWorst = all => SM.bytes(SM.packDoc(SM.stripJH(enDoc(all), ['jen']), null, 0));   // 主文件上傳的樣子（jen ok 之後：國二 ke 已切走）
  const LIM = SM.MAX_BYTES * 0.8 - SM.MAX_BYTES / 4, base = E.meta.map(m => m.id).filter(q => !/-g[78][ab]-/.test(q)), g7ids = [...ids7];
  const b0 = enWorst(base), b7 = enWorst(base.concat(g7ids)), room7 = LIM - b7, bpq = (b7 - b0) / g7ids.length;
  // 國二照目標（每單元 421 題）的投影：拿國一 g7a-u1～g7b-u5 的真 id 換成國二單元 id、平均抽 421 個（id 長度、家族比例跟國一一樣）
  const proj = g8u.flatMap((u, j) => { const src = g7ids.filter(q => q.startsWith(`tb:${g7u[j + 1].id}:`)), step = src.length / TARGET; return Array.from({ length: TARGET }, (_, i) => src[Math.floor(i * step)].replace(g7u[j + 1].id, u.id)); });
  const bP = enWorst(base.concat(g7ids, proj));
  ok(room7 >= 19000, `④ 國一做完餘裕 ${room7} B（≥ 19,000）`);
  // +0 B：同一份文件（亂數一樣）切走國二 ke 之後 ＝ 手動刪掉國二題的那份；兩年做完的餘裕仍 ≥ 19,000
  const plus0 = q => { const d = enDoc(q), no = Object.assign({}, d, { agg: {}, learned: {} }), g8 = k => /^tb:en-g8/.test(k); Object.keys(d.agg).forEach(k => { if (!g8(k)) no.agg[k] = d.agg[k]; }); Object.keys(d.learned).forEach(k => { if (!g8(k)) no.learned[k] = d.learned[k]; });
    const s = SM.stripJH(d, ['jen']); return !Object.keys(s.agg).concat(Object.keys(s.learned)).some(g8) && SM.bytes(SM.packDoc(s, null, 0)) === SM.bytes(SM.packDoc(no, null, 0)) && Object.keys(d.agg).some(g8); };
  ok(plus0(base.concat(g7ids, proj)) && (!ids8.length || plus0(base.concat(g7ids, ids8))) && LIM - bP >= 19000, `④ 主文件國二 +0 B：國二目標 ${proj.length} 題${ids8.length ? `、實際 ${ids8.length} 題` : ''}的 ke 全部切到 jen（主文件 ${bP} B、餘裕 ${LIM - bP} B ≥ 19,000）`);
  // ⑤ 國中分區 jen（國一、國二英文 done.tb＋國二題目 ke；JH_PART_MAX、每份 ≤ 38,000 B 都不放寬）
  const jen = (keys, q8) => { let J = {}; keys.forEach((k, i) => { J = { tb: KC.record(J, 'tb', k, 100, 1.8e12 + i).tb }; }); const P = SM.normPart(Object.assign({ done: J }, q8 ? enDoc(q8) : {}), 'jen'); return { B: SM.bytes(P), n: Object.keys((P.done || {}).tb || {}).length }; };
  const k7 = g7u.map(u => u.id).concat(G7.MOCKS.filter(m => /-g7/.test(m.id)).map(m => m.id)), k8 = g8u.map(u => u.id).concat(g8m.map(m => m.id));
  const j7 = jen(k7), j78 = jen(k7.concat(k8)), jP = jen(k7.concat(k8), proj), cap8 = Math.floor((38000 - j78.B) / ((jP.B - j78.B) / proj.length));
  ok(j78.n === k7.length + k8.length && j78.B - j7.B <= 1500 && j78.B <= 38000 && j78.B <= SM.JH_PART_MAX, `⑤ jen：國一 ${j7.n} 筆 ${j7.B} B → 加國二 ${k8.length} 筆 ${j78.B} B（國二 +${j78.B - j7.B} ≤ 1,500；≤ 38,000、≤ JH_PART_MAX ${SM.JH_PART_MAX}）`);
  ok(jP.B <= 38000 && jP.B <= SM.JH_PART_MAX, `⑤ jen＋國二目標 ${proj.length} 題 ke：${jP.B} B ≤ 38,000、≤ JH_PART_MAX`);
  let j8 = null; if (ids8.length) { j8 = jen(k7.concat(k8), ids8); ok(j8.B <= 38000 && ids8.length <= cap8, `⑤ jen＋國二實際 ${ids8.length} 題 ke：${j8.B} B ≤ 38,000（國二硬上限 ${cap8} 題）`); }
  console.log(`④ 預算：英文最壞 沒國一國二 ${b0} → 有國一 ${b7} B（每題 ${bpq.toFixed(2)} B）、國一做完餘裕 ${room7} B；國二 ke 進 jen、主文件 +0 B（含國二目標的整份 ${bP} B：亂數序列不同，跟只有國一差 ${bP - b7} B）`);
  console.log(`⑤ jen：國一 tb ${j7.B} B、國一＋國二 tb ${j78.B} B、＋國二目標 ${proj.length} 題 ke ${jP.B} B（規格估 ≈ 19,100）${j8 ? `、＋國二實際 ${ids8.length} 題 ke ${j8.B} B` : ''}；jen 算的國二硬上限 ${cap8} 題（38,000 為界）`);
  // ⑥ 段考模擬（範圍單元都登記了才考；'*'＝全冊）
  const inR = (M, x) => { const u = (/^tb:([^:]+):/.exec(x.id) || [])[1], bk = G7.units().filter(y => y.book === M.book).map(y => y.id); return u ? (M.units.includes('*') ? bk : M.units).includes(u) : /^w:/.test(x.id); };
  g8m.forEach(M => {
    if (!M.units.filter(u => u !== '*').every(id => G7.units().some(u => u.id === id))) return REG.ready ? ok(false, `⑥ ${M.id} 範圍單元沒登記`) : W(`⑥ ${M.id} 範圍單元還沒登記，跳過`);
    const Mk = E.tbMock(M); ok(Mk.length === 30 && new Set(Mk.map(x => x.id)).size === 30 && Mk.every(x => inR(M, x)), `⑥ ${M.id} 段考模擬 ${Mk.length} 題（30）、不重複、只抽範圍內單元`);
  });
  // ⑦ app.js 接線（國二題 trackOf＝J2 → rec 第 5 參數自動帶 'J2'；tbHidden 照登記檔 ready 擋）
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  ok(/KidsDaily\.rec\('english', res\.ok, KE\.dailyKind\(q\), prev, trk && trk !== 'G5' \? trk : undefined, enUnit\(q\), E\.byId\[q\.id\] \|\| q\)/.test(app) && /KidsGrades\.trackOf\('english', q\.id\)/.test(app), '⑦ app.js：rec 第 5 參數＝trackOf（國二題 → J2）；第 7 參數＝題目 meta（12-04 國二島四區算國二英文）');
  ok(/const tbHidden = id => \{ const t = tbTrack\(id\); return !!t && t !== 'G5' && !KidsGrades\.ready\('english', t\); \}/.test(app) && /G7\.MOCKS/.test(app), '⑦ app.js：國二單元照登記檔 ready 擋（ready:false 不顯示）、段考模擬讀 G7.MOCKS（extend 已併進）');
  if (!/-g\[78\]\[ab\]-/.test(app)) (REG.ready ? ok(false, '⑦ app.js 單字複習正規式要放寬成 /-g[78][ab]-/（§3-3 #2）') : W('⑦ 待 E8-0 第 3 輪：app.js 單字複習正規式 /-g7[ab]-/ → /-g[78][ab]-/、標題「國一／國二單字複習」'));
}
// extend 的防呆：撞名、國一冊別、範圍不認得、GATE／代號／詞庫撞到 → 丟錯而且什麼都沒改
function extendGuards() {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx); run(ctx, path.join(root, 'data', 'textbook-g7.js'));
  const G = ctx.window.G7, U = ['en-g8a-u1', '八上', 1, 'T', '測', { hl: 'U1', kh: 'L1', ny: 'L1' }], thr = f => { try { f(); return false; } catch (e) { return true; } };
  const cases = [['國一單元 id', { units: [['en-g7a-u1', '八上', 1, 'T', '測', {}]] }], ['國一冊別', { units: [['en-g8a-u1', '七下', 1, 'T', '測', {}]] }], ['同一批重複', { units: [U, U] }],
    ['段考模擬範圍不認得', { units: [U], mocks: [['en-g8a-m1', '八上', ['en-g8a-u9']]] }], ['模板跟國一撞名 whose', { units: [U], gate: { whose: 15 }, gc: { whose: 'zz' } }],
    ['GATE 在國一單元', { units: [U], gate: { zz: 3 }, gc: { zz: 'zz' } }], ['代號跟國一撞', { units: [U], gate: { zz: 15 }, gc: { zz: 'be' } }], ['代號 r 開頭', { units: [U], gate: { zz: 15 }, gc: { zz: 'rz' } }],
    ['沒給代號', { units: [U], gate: { zz: 15 } }], ['詞庫 key 撞到 V', { units: [U], lex: { V: [] } }]];
  cases.forEach(([n, a]) => ok(thr(() => G.extend(a)) && G.UNITS.length === 15 && G.MOCKS.length === 6 && !('zz' in G.GATE) && !('en-g8a-u1' in G.IDX), `② extend 防呆：${n} → 丟錯、什麼都沒改`));
  G.extend({ units: [U], mocks: [['en-g8a-m1', '八上', ['en-g8a-u1', '*']]], gate: { zz: 15 }, gc: { zz: 'zy' }, lex: { V8: [] } });
  G.gen.zz = o => { o = G._kit.need('zz', o); return G._kit.fin('zz', o, [{ en: 'It rained.', zh: '下雨了。' }, { en: 'It snowed.', zh: '下雪了。' }], 2); };
  const s = G.gen.zz({ unit: 'en-g8a-u1' });
  ok(G.UNITS.length === 16 && G.IDX['en-g8a-u1'] === 15 && G.MOCKS.length === 7 && G.lex.V8 && thr(() => G.gen.zz({ unit: 'en-g7b-u7' })) && s.length === 2 && s.every(x => /^zy[01]$/.test(x.key)) && thr(() => G.gen.be({ unit: 'en-g8a-u1', pre: 'zy' })),
    '② extend 之後：國二單元可呼叫國一模板、新模板走 _kit.need／fin（GATE 擋國一單元、key＝新代號＋索引、pre 不能撞新代號）');
}

// ================= 跑 =================
const sum = {};
if (MODE === 'all') {
  const S = load(false); checkAll(S);
  const reg = G8_IDS.filter(id => S.G7.units().some(u => u.id === id));
  reg.forEach(id => { const c = checkUnit(S, id); if (c) sum[id.replace('en-', '')] = c.total; });
  if (REG.ready) G8_IDS.filter(id => !reg.includes(id)).forEach(id => ok(false, `${id} 還沒登記（ready:true 要 12 單元全到）`));
  if (REG.ready || S.files.some(f => /words/.test(f))) checkWords(S);
  if (REG.ready || S.files.includes('textbook-g8-listen')) checkListen(S, G8_IDS, true);
  console.log(`國二英文：已登記 ${reg.length}／12 單元 ${S.G7.total(['八上', '八下']).total} 題 ${JSON.stringify(sum)}；資料檔 ${S.files.length ? S.files.join('、') : '還沒有（內容包未交）'}`);
  const P = load(true), c = checkUnit(P, 'en-g8a-u1', '樣本 en-g8a-u1'); checkListen(P, ['en-g8a-u1']);
  if (c) console.log(`樣本單元 en-g8a-u1：${c.total} 題 ${JSON.stringify(c)}`);
} else if (MODE === 'sample') { const P = load(true), c = checkUnit(P, 'en-g8a-u1', '樣本 en-g8a-u1'); checkListen(P, ['en-g8a-u1']); if (c) console.log(`樣本 en-g8a-u1：${c.total} 題（目標 ${TARGET} ±15%）${JSON.stringify(c)}`); }
else if (MODE === 'unit') { const S = load(false), c = checkUnit(S, ONLY); if (c) console.log(`${ONLY}：${c.total} 題（目標 ${TARGET} ±15%）${JSON.stringify(c)}`); }
else if (MODE === 'words') checkWords(load(false));
else { const S = load(false); checkListen(S, G8_IDS, true); }
if (BUDGET_NOTE) console.log(BUDGET_NOTE);
console.log(`${fail ? '✗' : '✓'} j2-english${MODE === 'all' ? '' : ' ' + argv.join(' ')}：${pass} 通過、${fail} 失敗${warn ? `、提醒 ${warn}（-v 看）` : ''}`);
process.exit(fail ? 1 : 0);
