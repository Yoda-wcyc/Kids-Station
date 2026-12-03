// node test/j2-english-gen.test.js [--print-keys] — 國二英文模板（data/textbook-g8.js，E8-1）驗收（G8_ENGLISH_SPEC §5-2）
// ①登記：每個模板有 GATE、2 字母代號（不 r／q／k 開頭、不跟國一代號或國一單元用過的 pre 撞、彼此不撞）、whose／possPron 沒有另做（用國一 gen.whose）
// ②GATE：GATE 前一個單元呼叫會丟錯、GATE 單元起可用　③每一句（全部候選，不只抽出來的）：格式、key、句長 ≤ 18、用字 ⊂ 2000 字＋names.js、
//   文法進度（照 test/j2-english.test.js 同一套規則：u6 前無未來式…、全冊不准完成式／被動／關係子句）、空格答案在句子裡、選項不重複、同句 fam 不重複
// ④獨立檢查器（下面 CHK，自己的字表、自己的規則，不用產生器的詞庫）：正解過、每個干擾放回句子都被判錯　⑤rep：3 個錯的互不相同、不等於正解
// ⑥同參數兩次結果一樣；key 快照（候選清單長度＋雜湊，只准接尾端）——新增模板後 --print-keys 印出來貼進 SNAP
// ⑦國一不受影響：載入國二核心後國一 key 快照（test/fixtures/j1-english-keys.json）一筆不差
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const C = require(path.join(root, 'gept', 'gept-core.js')), MOE = require(path.join(root, 'gept', 'vocab', 'moe2000.js')).moe, NAMES = new Set(require(path.join(root, 'gept', 'vocab', 'names.js')).names.map(s => s.toLowerCase()));
let pass = 0, fail = 0; const shown = {};
const ok = (c, m, grp) => { if (c) { pass++; return true; } fail++; const g = grp || m; shown[g] = (shown[g] || 0) + 1; if (shown[g] <= 4) console.log('FAIL', m); return false; };

const G7_FILES = ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen'];
const run = (ctx, n) => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n + '.js' });
const ctx = {}; ctx.window = ctx; vm.createContext(ctx); G7_FILES.concat('textbook-g8').forEach(n => run(ctx, n));
const G7 = ctx.window.G7, Wd = ctx.window.DATA_WORDS;
const c0 = {}; c0.window = c0; vm.createContext(c0); run(c0, 'textbook-g7');
const GC7 = Object.assign({}, c0.window.G7._gc), GATE7 = Object.assign({}, c0.window.G7.GATE);
const GC8 = {}; Object.keys(G7._gc).filter(t => !(t in GC7)).forEach(t => { GC8[t] = G7._gc[t]; });
const TPL = Object.keys(GC8), UID = i => G7.UNITS[i].id, LAST = 'en-g8b-u6';

// ================= ① 登記 =================
const SPEC = 'rainSnow dative timeClause pastProg whenWhile toVing gerundSubj itToV direction future spend compare asAs linking superlative reflexive units adverb advCompare causative perception modal ifClause indefPron though tagQ thatClause'.split(' ');
ok(SPEC.every(t => t in GC8) && TPL.length === SPEC.length, `① 27 個國二模板都登記了（spec §5-2 的 29 個去掉 whose、possPron）：缺 ${SPEC.filter(t => !(t in GC8))}、多 ${TPL.filter(t => !SPEC.includes(t))}`);
ok(!('possPron' in G7.GATE) && G7.GATE.whose === GATE7.whose && G7._gc.whose === GC7.whose, '① whose／possPron 沿用國一 gen.whose（GATE 11、代號 ws），國二沒有另做');
const PRES = new Set(); fs.readdirSync(path.join(root, 'data')).filter(f => /^textbook-g7.*\.js$/.test(f)).forEach(f => { for (const m of fs.readFileSync(path.join(root, 'data', f), 'utf8').matchAll(/pre: '([a-z0-9]+)'/g)) PRES.add(m[1]); });
TPL.forEach(t => {
  const c = GC8[t];
  ok(/^[a-z]{2}$/.test(c) && !/^[rqk]/.test(c), `① ${t} 代號 ${c}：2 個小寫字母、不 r／q／k 開頭`);
  ok(!Object.values(GC7).includes(c) && ![...PRES].some(p => p.startsWith(c)) && TPL.filter(s => GC8[s] === c).length === 1, `① ${t} 代號 ${c} 不跟國一代號、國一單元的 pre、其他國二代號撞`);
  ok(Number.isInteger(G7.GATE[t]) && G7.GATE[t] >= 15 && G7.GATE[t] <= 26 && !(t in GATE7), `① ${t} GATE ${G7.GATE[t]} 在國二單元（15～26）`);
  ok(typeof G7.gen[t] === 'function', `① G7.gen.${t} 有掛上`);
});

// ================= 共用：用字、文法進度、句長（照 test/j2-english.test.js）=================
const LEX = C.lexOf('e', { moe: MOE }), inLex = k => NAMES.has(k) || C.stems(k, 'e').some(s => LEX[s]);
const wc = t => (String(t).match(/[A-Za-z0-9$]+(?:['’.,:-][A-Za-z0-9]+)*/g) || []).length;
const IRR = G7.morph.IRR, WORD = new Set(Wd.map(w => String(w.w).toLowerCase())), WORD_AS = new Set(Wd.filter(w => !/v/.test(w.pos || '')).map(w => String(w.w).toLowerCase()));
const PPI = 'been gone done seen eaten taken given written spoken broken chosen driven ridden known grown thrown flown drawn forgotten gotten fallen hidden bitten worn torn begun swum sung rung drunk shown'.split(' ');
const PART = new Set(Wd.filter(w => /v/.test(w.pos || '') && /^[a-z]+$/.test(w.w) && !IRR[w.w]).map(w => G7.morph.past(w.w)).concat(Object.values(IRR), PPI).filter(p => !WORD_AS.has(p) && !['read', 'put', 'cut', 'hit', 'hurt', 'let', 'set', 'cost'].includes(p)));
const toks = t => String(t).toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || [];
const after = (t, heads, test) => { const k = toks(t); return k.some((w, i) => heads.includes(w) && i + 1 < k.length && test(k[i + 1], k[i + 2])); };
const IDX = G7.IDX;
const RULES = [
  ['未來式', IDX['en-g8a-u6'], t => /\b(will|won't|shall)\b|'ll\b|(?<!see you )\btomorrow\b|\bgoing to (?!the\b|a\b|an\b|my\b|your\b|his\b|her\b|our\b|their\b|school\b|bed\b|work\b|class\b|[A-Z])[a-z]+/i.test(t)],
  ['過去進行式', IDX['en-g8a-u3'], t => after(t, ['was', 'were', "wasn't", "weren't"], w => /ing$/.test(w) && !WORD.has(w))],
  ['比較級', IDX['en-g8b-u1'], t => /\bthan\b|\bas \w+ as\b/i.test(t)],
  ['最高級', IDX['en-g8b-u2'], t => /\bthe (most|least|best|worst)\b/i.test(t) || toks(t).some((w, i, k) => k[i - 1] === 'the' && /[a-z]est$/.test(w) && !WORD.has(w))],
  ['附加問句', IDX['en-g8b-u6'], t => /,\s*(is|are|was|were|do|does|did|can|could|will|would|should|have|has)(n't)?\s+(I|you|he|she|it|we|they|there)\s*\?/i.test(t)],
  ['完成式', null, t => after(t, ['have', 'has', "haven't", "hasn't", "i've", "you've", "we've", "they've"], w => PART.has(w))],
  ['被動', null, t => after(t, ['am', 'is', 'are', 'was', 'were', 'be', 'been', "isn't", "aren't", "wasn't", "weren't"], (w, w2) => PART.has(w) && !(w2 === 'up' || w2 === 'out')) && !/\bborn\b/.test(t)],
  ['關係子句', null, t => /[A-Za-z,]\s+(who|which|whom)\b/i.test(t.replace(/^[^A-Za-z]*(who|which|whom)\b/i, ''))],
  // 測試抓不到的那幾條（brief §2）：should／must／if 在 g8b-u4 前、I think (that) 在 g8b-u6 前、u4 前的不定詞（to＋原形）
  ['should／must／if', IDX['en-g8b-u4'], t => /\b(should|must|mustn't|shouldn't)\b|^if\b|,? if\b/i.test(t)],
  ['I think (that)', IDX['en-g8b-u6'], t => /\b(think|hope|believe|know)s? (that )?(it|he|she|the|amy|ben|our|my|you|we|they|i)\b/i.test(t) && !/\bknow (him|her|me|us|them)\b/i.test(t)]
];
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// 空格代換：照 engine.js 的找法（整字；找不到才放寬成後面可以接 '）
const fillRe = (en, w) => { const r0 = new RegExp("(^|[^A-Za-z'])" + escRe(w) + "(?![A-Za-z'])"); return r0.test(en) ? r0 : new RegExp("(^|[^A-Za-z'])" + escRe(w) + "(?![A-Za-z])"); };
const swap = (en, w, x) => en.replace(fillRe(en, w), (m, pre) => pre + x);
function textOk(t, ui, where, tpl) {
  const oov = C.tokens(t).map(x => x.k).filter(k => !inLex(k));
  ok(!oov.length, `③ ${tpl} 表外字 ${oov.join('、')}：${where} ${t}`, tpl + ':oov');
  ok(wc(t) <= 18, `③ ${tpl} 句長 ${wc(t)} > 18：${t}`, tpl + ':len');
  RULES.forEach(([name, from, f]) => ok(!((from == null || ui < from) && f(t)), `③ ${tpl} ${from == null ? '國二不准' : '還沒教'}${name}：${t}`, tpl + ':' + name));
}

// ================= ④ 獨立檢查器（每個模板一個：回傳錯誤清單；正解要空、干擾要不空）=================
const PAST_T = /\b(yesterday|last (night|week|sunday|winter|monday)|two days ago)\b/i;
const PRON_S = { i: 's1', he: 's', she: 's', it: 's', you: 'p', we: 'p', they: 'p' }, PRON_O = new Set(['me', 'him', 'her', 'us', 'them']);
const NM = new Set('amy ben tom lucy kevin mia jack lily emma eric grandma'.split(' '));
const TW_CITY = /\bin (Taipei|Tainan|Taichung|Kaohsiung|Hualien|Yilan)\b/;
// 主詞單複數（自己判）：I／he／she／人名／my＋單數家人／the boy… → 單數；you／we／they／A and B／複數名詞 → 複數
const ING = w => /ing$/.test(w) && !['sing', 'bring', 'ring', 'thing'].includes(w);   // V-ing（sing 本身是原形）
const BASES = new Set('play swim read draw sing ride write learn take dance watch clean cook'.split(' '));
// 國一 29 個動詞的四種形式（另寫，同 j1-english-gen.test.js 的 VT）：b 原形、s 三單、i V-ing、p 過去式
const VFORM = {}; 'play plays playing played|eat eats eating ate|have has having had|drink drinks drinking drank|read reads reading read|write writes writing wrote|watch watches watching watched|cook cooks cooking cooked|clean cleans cleaning cleaned|wash washes washing washed|study studies studying studied|ride rides riding rode|sing sings singing sang|draw draws drawing drew|fly flies flying flew|make makes making made|buy buys buying bought|take takes taking took|see sees seeing saw|visit visits visiting visited|go goes going went|come comes coming came|listen listens listening listened|do does doing did|swim swims swimming swam|run runs running ran|dance dances dancing danced|sleep sleeps sleeping slept|jog jogs jogging jogged'
  .split('|').forEach(r => { const [b, s, i, p] = r.split(' '); VFORM[p] = 'p'; VFORM[i] = 'i'; VFORM[s] = 's'; VFORM[b] = 'b'; });
const numOf = s => { const w = s.toLowerCase(); if (w === 'i') return 's1'; if (w in PRON_S) return PRON_S[w]; if (/ and /.test(w) || /s$/.test(w.split(' ').pop())) return 'p'; return 's'; };
const CHK = {
  rainSnow: en => {
    const E = [], past = PAST_T.test(en); let m;
    if (/\bsnow/.test(en) && TW_CITY.test(en)) E.push('台灣平地城市不下雪');
    if ((m = /^It (\w+) /.exec(en))) {
      const w = m[1];
      if (w === 'was') { if (!/^It was (rainy|snowy) /.test(en)) E.push('It was＋形容詞 rainy／snowy'); if (!past) E.push('was 配過去時間'); }
      else if (/^(rained|snowed)$/.test(w)) { if (!past) E.push('過去式配過去時間'); }
      else if (/^(rains|snows)$/.test(w)) { if (past || !/ a lot /.test(en)) E.push('現在式只說習慣（a lot、in May）'); }
      else E.push('It 後面的動詞形式錯：' + w);
    } else if ((m = /^There (was|is) a lot of (\w+) /.exec(en))) { if (!['rain', 'snow'].includes(m[2])) E.push('a lot of 後面接不可數名詞 rain／snow'); if ((m[1] === 'was') !== past) E.push('was／is 要配時間'); }
    else if ((m = /^Did it (\w+) .*\?$/.exec(en))) { if (!['rain', 'snow'].includes(m[1])) E.push('Did it＋原形'); if (!past) E.push('Did 配過去'); }
    else if (/^How was the weather .*\?$/.test(en)) { if (!past) E.push('How was 配過去'); }
    else E.push('句型不認得');
    return E;
  },
  dative: en => {
    const E = [], TO = 'gave sent showed told taught lent'.split(' '), FOR = 'bought made cooked got'.split(' '), k = en.replace(PAST_T, '').replace(/\s*\.$/, '').trim().split(/\s+/);
    const vi = k.findIndex(w => TO.includes(w) || FOR.includes(w) || /^(give|gives|giving|send|sends|sending|show|shows|showing|tell|tells|telling|teach|teaches|teaching|lend|lends|lending|buy|buys|buying|make|makes|making|cook|cooks|cooking|get|gets|getting)$/.test(w));
    if (vi < 1) return ['找不到動詞'];
    const v = k[vi], cls = TO.includes(v) ? 'to' : FOR.includes(v) ? 'for' : null;
    if (!cls) return ['過去時間要用過去式：' + v];
    if (!PAST_T.test(en)) E.push('要有過去時間');
    const rest = k.slice(vi + 1), r0 = rest[0].toLowerCase(), person = w => PRON_O.has(w.toLowerCase()) || NM.has(w.toLowerCase());
    if (r0 === 'it' || r0 === 'them' && rest.length === 3 && person(rest[2]) && !/^(a|an|the|some)$/.test(rest[1])) { if (!(rest.length === 3 && rest[1] === cls && person(rest[2]))) E.push(`${r0}＋${cls}＋人`); }
    else if (person(r0)) { if (rest.slice(1).some(w => /^(it|them|to|for)$/.test(w))) E.push('人＋物 後面不再接 it／to／for'); if (rest.length < 2) E.push('少了東西'); }
    else if (/^(i|he|she|we|they|my|his|our|their|mine|hers|ours|theirs|he's|she's)$/.test(r0)) E.push('人要用受格：' + r0);
    else { const p = rest[rest.length - 2]; if (!person(rest[rest.length - 1]) || p !== cls) E.push(`${v} 是 ${cls} 類：物＋${cls}＋人（看到 ${p}）`); }
    return E;
  },
  timeClause: en => {
    const E = [], PAIR = [['got home', 'homework'], ['ate breakfast', 'to school'], ['finished dinner', 'dishes'], ['news', 'called'], ['clouds', 'umbrella'], ['got up', 'made breakfast'], ['tickets', 'MRT'], ['room', 'went out'], ['story', 'to bed'], ['teeth', 'to bed']];
    const PASTV = new Set('got did ate went finished washed heard called saw took made bought cleaned read brushed'.split(' '));
    let m = /^(After|Before|When) (.+?), (.+)\.$/.exec(en), sub, main, cj;
    if (m) { cj = m[1].toLowerCase(); sub = m[2]; main = m[3]; } else if ((m = /^(.+?) (after|before) (.+)\.$/.exec(en))) { cj = m[2]; main = m[1]; sub = m[3]; } else return ['連接詞／逗號不對'];
    const pr = PAIR.find(([a, b]) => (sub + ' ' + main).includes(a) && (sub + ' ' + main).includes(b));
    if (!pr) return ['事件不認得'];
    const first = sub.includes(pr[0]) ? 'sub' : 'main';
    if (cj === 'after' && first !== 'sub') E.push('after 後面要接先發生的事');
    if (cj === 'before' && first !== 'main') E.push('before 後面要接後發生的事');
    if (cj === 'when' && first !== 'sub') E.push('when 後面接先發生的事');
    [sub, main].forEach(c => { const v = c.split(' ')[1]; if (!PASTV.has(v)) E.push('兩個子句都要過去式：' + c); });
    return E;
  },
  pastProg: en => {
    const E = [], TP = /^at (nine|eight) last night|^at seven this morning|^at ten yesterday morning|^at three yesterday afternoon|^at that time|^at this time yesterday/;
    let m;
    if ((m = /^What (was|were) (.+?) doing (at .+)\?$/.exec(en))) { const n = numOf(m[2]); if ((m[1] === 'was') !== (n !== 'p')) E.push('was／were 配主詞'); if (!TP.test(m[3])) E.push('過去時間點'); return E; }
    if ((m = /^(Was|Were) (.+?) (\w+ing)\b(.*?) (at .+)\?$/.exec(en))) { const n = numOf(m[2]); if ((m[1] === 'Was') !== (n !== 'p')) E.push('Was／Were 配主詞'); if (!ING(m[3])) E.push('V-ing'); if (!TP.test(m[5])) E.push('過去時間點'); return E; }
    if ((m = /^(.+?) (was|were)( not)? (\w+)(.*?) (at .+)\.$/.exec(en))) {
      const n = numOf(m[1]); if ((m[2] === 'was') !== (n !== 'p')) E.push('was／were 配主詞');
      if (!ING(m[4])) E.push('was／were＋V-ing：' + m[4]); if (!TP.test(m[6])) E.push('過去時間點'); return E;
    }
    return ['句型不認得（要 was／were＋V-ing＋過去時間點）'];
  },
  whenWhile: en => {
    const SV = new Set('rang went came knocked ran'.split(' ')), SF = /^(ring|rang|rings|ringing|go|went|goes|going|come|came|comes|coming|knock|knocked|knocks|knocking|run|ran|runs|running)$/;
    const shortOk = c => { if (/\b(was|were)\b/.test(c)) return '短動作不用進行式：' + c; const v = c.split(' ').find(w => SF.test(w)); return v && SV.has(v) ? null : '短動作用過去式：' + c; };
    const longOk = c => { const m = /^(.+?) (was|were) (\w+)/.exec(c); if (!m) return '長動作要 was／were＋V-ing：' + c; if ((m[2] === 'was') !== (numOf(m[1]) !== 'p')) return 'was／were 配主詞'; return ING(m[3]) ? null : '長動作要 V-ing：' + m[3]; };
    let m; const E = [];
    if ((m = /^(When|While) (.+?), (.+)\.$/.exec(en))) E.push(m[1] === 'When' ? shortOk(m[2]) : longOk(m[2]), m[1] === 'When' ? longOk(m[3]) : shortOk(m[3]));
    else if ((m = /^(.+?) (when|while|during|what) (.+)\.$/.exec(en))) { if (m[2] !== 'when') E.push('長動作在前 → when＋短動作'); E.push(longOk(m[1]), shortOk(m[3])); }
    else E.push('句型不認得');
    return E.filter(Boolean);
  },
  toVing: en => {
    const R = {}, CMPL = {}; 'want wants wanted to|hope hopes hoped to|plan plans planned to|decide decides decided to|need needs needed to|enjoy enjoys enjoyed ing|finish finishes finished ing|keep keeps kept ing|practice practices practiced ing|like likes liked both|love loves loved both|start starts started both|begin begins began both'
      .split('|').forEach(r => { const [b, s, p, c] = r.split(' '); CMPL[b] = c; R[b] = [b, 'b']; R[s] = [b, 's']; R[p] = [b, 'p']; });
    const k = en.slice(0, -1).split(' '), i = k.findIndex((w, j) => j > 0 && R[w]); if (i < 1) return ['找不到動詞'];
    const [lem, kind] = R[k[i]], sn = numOf(k.slice(0, i).join(' ')), E = [], c = CMPL[lem];
    if (kind === 'b' && sn === 's' || kind === 's' && sn !== 's') E.push('主詞動詞一致');
    if (k[i + 1] === 'to') { if (c === 'ing') E.push(lem + ' 只接 V-ing'); if (!BASES.has(k[i + 2])) E.push('to＋原形：' + k[i + 2]); }
    else if (ING(k[i + 1] || '')) { if (c === 'to') E.push(lem + ' 只接 to V'); }
    else E.push('補語要 to V 或 V-ing：' + k[i + 1]);
    return E;
  },
  gerundSubj: en => {
    const E = [], BE = { am: 's1', is: 's', are: 'p' }; let m;
    if ((m = /^([A-Z][a-z]+)(.*) (is|are|am|be) (fun|exciting|easy|hard|interesting|important)\.$/.exec(en))) { if (!ING(m[1].toLowerCase())) E.push('主詞要 V-ing'); if (m[3] !== 'is') E.push('V-ing 當主詞配 is'); return E; }
    if ((m = /\b(good at|interested in|How about|for) (\w+)/.exec(en))) { if (!ING(m[2])) E.push('介系詞後面 V-ing：' + m[2]); const s = /^(.+?) (am|is|are) (good|interested)/.exec(en); if (s && BE[s[2]] !== numOf(s[1])) E.push('be 配主詞'); return E; }
    return ['句型不認得'];
  },
  itToV: en => {
    const m = /^It is (\w+)( for (\w+))? to (\w+)(.*)\.$/.exec(en), E = []; if (!m) return ['It is＋形容詞＋(for 人)＋to＋原形'];
    if (!['fun', 'exciting', 'easy', 'hard', 'interesting', 'important'].includes(m[1])) E.push('形容詞限 itAdj'); if (m[3] && !PRON_O.has(m[3]) && m[3] !== 'children') E.push('for＋受格'); if (!BASES.has(m[4])) E.push('to＋原形：' + m[4]);
    return E;
  },
  direction: (en, x) => {
    const E = [], z = x.zh, LRz = { left: '左', right: '右' }, N = { one: 1, two: 2, three: 3 }, NZ = { 1: '一', 2: '兩', 3: '三' }, ORD = { first: 1, second: 2, third: 3 };
    const PZ = { 'next to': '旁邊', 'across from': '對面', near: '附近', behind: '後面', 'in front of': '前面' }; let m;
    if ((m = /^Go straight (\w+) (\w+) and turn (\w+)\.$/.exec(en))) { const n = N[m[1]]; if (!n || m[2] !== (n === 1 ? 'block' : 'blocks') || !z.includes(NZ[n] + '條街')) E.push('幾條街／block 單複數'); if (!LRz[m[3]] || !z.includes(LRz[m[3]] + '轉')) E.push('左右跟中文不合'); }
    else if ((m = /^Turn (\w+) at the (\w+) corner\.$/.exec(en))) { if (!ORD[m[2]] || !z.includes('第' + NZ[ORD[m[2]]] + '個路口')) E.push('第幾個路口'); if (!LRz[m[1]] || !z.includes(LRz[m[1]] + '轉')) E.push('左右'); }
    else if ((m = /^The ([a-z ]+) is on your (\w+)\.$/.exec(en))) { if (!LRz[m[2]] || !z.includes('你的' + LRz[m[2]])) E.push('左右邊'); }
    else if ((m = /^The ([a-z ]+?) is (next to|across from|in front of|[a-z]+) the ([a-z ]+)\.$/.exec(en))) { if (!PZ[m[2]] || !z.endsWith(PZ[m[2]] + '。')) E.push('地點介系詞跟中文不合'); if (m[1] === m[3]) E.push('同一個地方'); }
    else if ((m = /^How (can|do) I get (\w+) the [a-z ]+\?$/.exec(en))) { if (m[2] !== 'to') E.push('get to＋地方'); }
    else if ((m = /^(.+?) (takes|take) (\w+) (bus|MRT|taxi|train) to the [a-z ]+\.$/.exec(en))) { if (!/^(a|the)$/.test(m[3])) E.push('take a／the＋交通工具'); if ((m[2] === 'takes') !== (numOf(m[1]) === 's')) E.push('主詞動詞一致'); }
    else if ((m = /^(.+?) (goes|go) to the [a-z ]+ (\w+) (bus|MRT|taxi|train)\.$/.exec(en))) { if (m[3] !== 'by') E.push('by＋交通工具'); if ((m[2] === 'goes') !== (numOf(m[1]) === 's')) E.push('主詞動詞一致'); }
    else E.push('句型不認得');
    return E;
  },
  future: en => {
    const E = [], FT = /\b(tomorrow|next week|next sunday|this weekend|in two days|tonight)\b/i, BE = { am: 's1', is: 's', are: 'p' }; let m;
    if (PAST_T.test(en)) E.push('不能配過去時間');
    if ((m = /^What (am|is|are) (.+?) going to do /.exec(en))) { if (BE[m[1]] !== numOf(m[2])) E.push('be 配主詞'); return E; }
    if (!FT.test(en)) E.push('要有未來時間');
    const k = en.slice(0, -1).split(' '), vAfter = i => { for (let j = i + 1; j < k.length; j++) if (VFORM[k[j]]) return k[j]; return null; };
    if ((m = /\b(will|won't|Will)\b/.exec(en))) { const i = k.findIndex(w => /^(will|won't|Will)$/.test(w)), v = vAfter(i); if (!v || VFORM[v] !== 'b') E.push('will＋原形：' + v); return E; }
    if ((m = /^(?:(.+?) (am|is|are)( not)?|(Am|Is|Are) (.+?)) going to (\w+)/.exec(en))) { const be = (m[2] || m[4]).toLowerCase(), sj = m[1] || m[5]; if (BE[be] !== numOf(sj)) E.push('be 配主詞'); if (VFORM[m[6]] !== 'b') E.push('going to＋原形：' + m[6]); return E; }
    return ['要 will 或 be going to'];
  },
  spend: en => {
    const E = []; let m;
    if ((m = /^(.+?) (\w+) NT\$\d+ (\w+) the \w+\.$/.exec(en))) { if (m[2] === 'spent') { if (m[3] !== 'on') E.push('spend 錢 on'); } else if (m[2] === 'paid') { if (m[3] !== 'for') E.push('pay 錢 for'); } else E.push('人 spend／pay 錢'); }
    else if ((m = /^The \w+ (\w+) \w+ NT\$\d+\.$/.exec(en))) { if (m[1] !== 'cost') E.push('東西 cost 人 錢'); }
    else if ((m = /^(.+?) spent (an|two|three|thirty|twenty) (hour|hours|minutes) (\w+)/.exec(en))) { if (!ING(m[4])) E.push('spend 時間＋V-ing'); }
    else if ((m = /^It (\w+) (\w+) (an|two|three|thirty|twenty) (hour|hours|minutes) to (\w+)/.exec(en))) { if (m[1] !== 'took') E.push('It took 人 時間 to V'); if (!BASES.has(m[5])) E.push('to＋原形'); }
    else if ((m = /^How (\w+) did (.+)\?$/.exec(en))) { if (m[1] !== (/ cost\?$/.test(en) ? 'much' : / take /.test(en) ? 'long' : '')) E.push('How much 問錢、How long 問時間'); }
    else E.push('句型不認得');
    return E;
  },
  // 八下 u1～u3：比較級／最高級／副詞自己另列一份（不讀 CMP8）；意思對中文（比 A 高、最貴…）
  compare: (en, x) => {
    const CM = { taller: '高', shorter: '矮', older: '大', younger: '小', bigger: '大', smaller: '小', cheaper: '便宜', 'more expensive': '貴' };
    let m = /^Who is (.+), [A-Z]\w+ or [A-Z]\w+\?$/.exec(en);
    if (m) return m[1] in CM && x.zh.includes('比較' + CM[m[1]]) ? [] : ['Who is 比較級, A or B?'];
    if (/^Who /.test(en)) return ['二選一用 or'];
    if ((m = /^[A-Z]\w+ has (\w+) \w+ than [A-Z]\w+\.$/.exec(en))) return m[1] === 'more' ? [] : ['many 的比較級 more'];
    if (!(m = /^(.+) (is|are) (more \w+|\w+) than (.+)\.$/.exec(en))) return ['句型（比較級＋than）'];
    const E = []; if (!(m[3] in CM)) E.push('比較級：' + m[3]); else if (!x.zh.includes(CM[m[3]] + '。')) E.push('意思跟中文不合');
    if ((m[2] === 'are') !== (numOf(m[1]) === 'p')) E.push('be 配主詞');
    return E;
  },
  asAs: (en, x) => {
    const AJ = { tall: '高', old: '大', expensive: '貴', big: '大' }, m = /^(.+) (is|are)( not)? as (\w+) as (.+)\.$/.exec(en);
    if (!m) return ['as＋原級＋as'];
    const E = []; if (!(m[4] in AJ)) E.push('as 中間用原級：' + m[4]); else if (!x.zh.includes(AJ[m[4]] + '。')) E.push('意思');
    if (!!m[3] !== x.zh.includes('沒有')) E.push('一樣／沒有那麼');
    if ((m[2] === 'are') !== (numOf(m[1]) === 'p')) E.push('be 配主詞');
    return E;
  },
  linking: en => {
    const ADJ = new Set('good delicious sweet nice tired happy sad angry great interesting beautiful'.split(' '));
    const m = /^(.+?) (look|looks|feel|feels|smell|smells|taste|tastes|sound|sounds|looking|feeling|smelling|tasting|sounding) (.+)\.$/.exec(en);
    if (!m) return ['句型'];
    const E = [], th = numOf(m[1]) === 's';
    if (ING(m[2])) E.push('動詞形式'); else if (/s$/.test(m[2]) !== th) E.push('主詞動詞一致');
    if (/^like a \w+$/.test(m[3])) { if (!/^look/.test(m[2])) E.push('look like'); } else if (!ADJ.has(m[3])) E.push('連綴動詞後面接形容詞：' + m[3]);
    return E;
  },
  superlative: (en, x) => {
    const SU = { tallest: '最高', shortest: '最矮', oldest: '最大', youngest: '最小', biggest: '最大', smallest: '最小', cheapest: '最便宜', 'most expensive': '最貴' };
    const m = /^(.+?) (is|are) the (most \w+|\w+) (of the three|in our class|in my family)\.$/.exec(en);
    if (!m) return ['the＋最高級＋of the three／in 範圍'];
    const E = []; if (!(m[3] in SU)) E.push('最高級：' + m[3]); else if (!x.zh.includes(SU[m[3]])) E.push('意思');
    if ((m[2] === 'are') !== (numOf(m[1]) === 'p')) E.push('be 配主詞');
    if (m[4] === 'of the three' ? !x.zh.includes('三') : !/我們班|我們家/.test(x.zh)) E.push('範圍');
    return E;
  },
  reflexive: en => {
    const F = new Set('amy lucy mia lily emma grandma'.split(' ')), RF = { i: 'myself', he: 'himself', she: 'herself', we: 'ourselves', they: 'themselves' };
    if (/^Help (\w+)\.$/.test(en)) return en === 'Help yourself.' ? [] : ['Help yourself'];
    const m = /^(\w+) (hurt|enjoyed|taught|looked at|made|did it by) (\w+)/.exec(en); if (!m) return ['句型'];
    const s = m[1].toLowerCase(), want = RF[s] || (F.has(s) ? 'herself' : 'himself');
    return m[3] === want ? [] : [`${m[1]} → ${want}（看到 ${m[3]}）`];
  },
  units: en => {
    const DIM = { pencil: 'long cm', ruler: 'long cm', desk: 'long m', river: 'long km', bridge: 'long m', tree: 'tall m', building: 'tall m', baby: 'heavy kg', dog: 'heavy kg', watermelon: 'heavy kg', egg: 'heavy g', letter: 'heavy g' };
    const UW = { cm: 'centimeter', m: 'meter', km: 'kilometer', g: 'gram', kg: 'kilogram' };
    let m = /^How (\w+) is the (\w+)\?$/.exec(en);
    if (m) return DIM[m[2]] && DIM[m[2]].split(' ')[0] === m[1] ? [] : ['How long／tall／heavy'];
    if (!(m = /^(?:The (\w+)|It) is (\d+) (\w+)(?: (\w+))?\.$/.exec(en))) return ['句型'];
    if (!m[1]) return [];   // rep 的回答由 rep 檢查
    const [d, u] = (DIM[m[1]] || '').split(' '), E = [];
    if (!d) return ['東西不認得'];
    if (m[3] !== UW[u] + (+m[2] === 1 ? '' : 's')) E.push('單位／單複數：' + m[3]);
    if ((d === 'heavy' ? undefined : d) !== m[4]) E.push('long／tall：' + m[4]);
    return E;
  },
  adverb: en => {
    const ADV = new Set('fast quickly slowly quietly well beautifully loudly carefully hard early late'.split(' ')), ADJ = new Set('fast slow good careful hard'.split(' '));
    let m = /^(.+?) (is|am|are) a (\w+) (runner|swimmer|singer|dancer|driver|worker|writer)\.$/.exec(en);
    if (m) return ADJ.has(m[3]) ? [] : ['名詞前面用形容詞：' + m[3]];
    m = /^(.+?) (runs?|walks?|sings?|dances?|swims?|drives?|works?|study|studies|gets? up|talks?|writes?) (\w+)\.$/.exec(en);
    if (!m) return ['句型'];
    const E = []; if (!ADV.has(m[3])) E.push('動詞後面用副詞：' + m[3]);
    if (/s$/.test(m[2].replace(' up', '')) !== (numOf(m[1]) === 's')) E.push('主詞動詞一致');
    return E;
  },
  advCompare: (en, x) => {
    const AC = { faster: '快', better: '好', earlier: '早', later: '晚', 'more carefully': '小心' }, AS = { fastest: '快', best: '好', earliest: '早', latest: '晚', 'most carefully': '小心' };
    let m = /^[A-Z]\w+ (\w+(?: up)?) (more \w+|\w+) than [A-Z]\w+\.$/.exec(en);
    if (m) return m[2] in AC && x.zh.includes('比') && x.zh.endsWith(AC[m[2]] + '。') ? [] : ['副詞比較級：' + m[2]];
    if ((m = /^[A-Z]\w+ (\w+(?: up)?) the (most \w+|\w+) of the three\.$/.exec(en))) return m[2] in AS && x.zh.endsWith('最' + AS[m[2]] + '。') ? [] : ['副詞最高級：' + m[2]];
    return ['句型'];
  },
  causative: (en, x) => {
    const CB = new Set('watch play go use eat wash clean practice'.split(' '));
    const m = /^(.+?) (lets|let|makes|make|made|has|have|had) (me|us|him|her|my brother|Amy) (\S+) (.+)\.$/.exec(en);
    if (!m) return ['句型'];
    const E = [], past = PAST_T.test(en), pl = numOf(m[1]) === 'p', k = /^le/.test(m[2]) ? 'let' : /^ma/.test(m[2]) ? 'make' : 'have';
    const want = { let: past || pl ? 'let' : 'lets', make: past ? 'made' : pl ? 'make' : 'makes', have: past ? 'had' : pl ? 'have' : 'has' }[k];
    if (m[2] !== want) E.push('時態／一致：' + m[2]);
    if (!x.zh.includes({ let: '讓', make: '要', have: '叫' }[k])) E.push('意思（讓／要／叫）');
    if (!CB.has(m[4])) E.push('使役＋人＋原形：' + m[4]);
    return E;
  },
  // 八下 u4～u6
  perception: en => {
    const AB = new Set('sing play cross dance cry talk come'.split(' ')), m = /^(\w+) (saw|heard|watched|noticed) (the children|\w+) (\S+) /.exec(en);
    if (!m) return ['句型'];
    const E = []; if (!(AB.has(m[4]) || ING(m[4]) && AB.has(m[4].replace(/ing$/, '').replace(/^(danc|com)$/, '$1e').replace(/^runn$/, 'run')))) E.push('感官動詞＋受詞＋原形／V-ing：' + m[4]);
    if (!(PRON_O.has(m[3]) || NM.has(m[3].toLowerCase()) || m[3] === 'the children')) E.push('受詞要受格：' + m[3]);
    return E;
  },
  modal: (en, x) => {
    const MZ = { must: '必須', "mustn't": '不可以', should: '應該', "shouldn't": '不應該' }, VB = new Set('be wear stop finish run eat play talk go drink see take watch stay'.split(' '));
    const k = en.slice(0, -1).split(' ');
    if (k[0] === 'Should') { const i = k.findIndex((w, j) => j > 1 && VB.has(w)); return i === 2 || i === 3 && /^(brother|sister|father|mother)$/.test(k[2]) ? [] : ['Should＋主詞＋原形']; }
    const i = k.findIndex(w => w in MZ); if (i < 1) return ['找不到助動詞'];
    const E = [], md = k[i]; if (!VB.has(k[i + 1])) E.push(md + '＋原形：' + k[i + 1]);
    if (!x.zh.includes(MZ[md]) || md === 'should' && x.zh.includes('不應該')) E.push('意思跟中文不合');
    return E;
  },
  ifClause: en => {
    const IFV = { rains: 's', is: 's', are: 'p', study: 'p', comes: 's', have: 'p', gets: 's', win: 'p' };
    let m = /^If (.+?), (.+)\.$/.exec(en), cond, main;
    if (m) { cond = m[1]; main = m[2]; } else if ((m = /^(.+) if (.+)\.$/.exec(en))) { main = m[1]; cond = m[2]; } else return ['句型'];
    const E = [], [s, v] = cond.split(' '), n = numOf(s) === 's' ? 's' : 'p';
    if (v === 'will') E.push('if 子句不用 will'); else if (IFV[v] !== n) E.push('if 子句用現在式、主詞動詞一致：' + v);
    const w = /\b(will|can)\b (\w+)/.exec(main);
    if (w) { if (!/^(stay|take|stop|go|play|eat|cook|pass|be|sing|miss|get|have)$/.test(w[2])) E.push('will／can＋原形'); } else if (!/^Please /i.test(main)) E.push('主要子句說未來要 will');
    return E;
  },
  indefPron: en => {
    const VS = { likes: 's', like: 'p', plays: 's', play: 'p', has: 's', have: 'p', lives: 's', live: 'p', goes: 's', go: 'p', is: 's', are: 'p' };
    const k = en.slice(0, -1).split(' '), q = k[0], E = []; let verb, want;
    if (/^(Everyone|Someone|Nobody)$/.test(q)) { verb = k[1]; want = 's'; }
    else if (k[1] === 'of') {
      const noun = k[3]; verb = k[4]; want = /^(Each|One)$/.test(q) ? 's' : 'p';
      if (!/^(Each|One|All|Both|Some|Many|Most)$/.test(q)) E.push(q + ' 不接 of');
      if (!/s$/.test(noun)) E.push('of 後面接複數名詞');
      if ((q === 'Both') !== (noun === 'parents')) E.push('both 只用在兩個（爸媽）');
    } else { verb = k[2]; want = 's'; if (!/^(Each|Every)$/.test(q)) E.push(q + '＋單數名詞不對'); if (/s$/.test(k[1])) E.push('each／every＋單數名詞'); }
    if (VS[verb] !== want) E.push('動詞單複數：' + verb);
    return E;
  },
  though: en => {
    let m = /^(\w+) .+?, .+\.$/.exec(en);
    if (m && /^(Although|Though|But|So|Because)$/.test(m[1])) return /^(Although|Though)$/.test(m[1]) ? [] : ['雖然＝Although（不再加 but）'];
    if ((m = /, (\w+) /.exec(en))) return m[1] === 'but' ? [] : ['逗號後面接 but'];
    if ((m = / (although|but|so|because) /.exec(en))) return m[1] === 'although' ? [] : ['接「雖然」用 although'];
    return ['句型'];
  },
  tagQ: en => {
    const m = /^(.+), (\S+) (\w+)\?$/.exec(en); if (!m) return ['句型'];
    const F = new Set('amy lucy mia lily emma'.split(' ')), k = m[1].split(' '), s = k[0].toLowerCase(), a = k[1];
    const P = s === 'there' ? 'there' : s in PRON_S ? s : F.has(s) ? 'she' : 'he', sg = ['he', 'she', 'there'].includes(P) && !(s === 'there' && a === 'are');
    let base;
    if (/^(is|isn't|are|aren't)$/.test(a)) base = a.replace("n't", '');
    else if (/^(can|can't)$/.test(a)) base = 'can'; else if (/^(will|won't)$/.test(a)) base = 'will';
    else if (/^(doesn't|don't|didn't)$/.test(a)) base = a.replace("n't", '');
    else base = VFORM[a] === 'p' ? 'did' : VFORM[a] === 's' || /s$/.test(a) && a !== 'is' ? 'does' : 'do';
    const neg = /n't$/.test(a), NEG = { will: "won't", can: "can't" }, want = neg ? base : NEG[base] || base + "n't", E = [];
    if (m[2] !== want) E.push(`附加問句助動詞要 ${want}（看到 ${m[2]}）`);
    if (m[3] !== P) E.push(`附加問句主詞要 ${P}`);
    if (!sg && /^(is|isn't|does|doesn't)$/.test(base)) E.push('一致');
    return E;
  },
  thatClause: en => {
    const VS = { think: 'p', thinks: 's', know: 'p', knows: 's', believe: 'p', believes: 's', hope: 'p', hopes: 's' }, k = en.slice(0, -1).split(' '), n = numOf(k[0]) === 's' ? 's' : 'p', E = [];
    if (/\b(what|which|who)\b/.test(en)) E.push('接一整句話用 that');
    if (/^(don't|doesn't|isn't|not)$/.test(k[1])) { if (k[1] !== (n === 's' ? "doesn't" : "don't") || k[2] !== 'think') E.push("don't／doesn't think"); }
    else if (VS[k[1]] !== n) E.push('主詞動詞一致：' + k[1]);
    if (/^hope/.test(k[1]) && !/ will /.test(en)) E.push('hope 配未來');
    return E;
  }
};

// ================= ②③④⑤⑥ 每個模板 =================
const FX = {}; let nS = 0, nB = 0, nR = 0;
TPL.filter(t => typeof G7.gen[t] === 'function').forEach(t => {
  const gi = G7.GATE[t], U = UID(gi), code = GC8[t];
  ok((() => { try { G7.gen[t]({ unit: UID(gi - 1) }); return false; } catch (e) { return true; } })(), `② ${t}：${UID(gi - 1)}（GATE 前）呼叫要丟錯`);
  const all = G7.gen[t]({ unit: U, n: 1e6 }), keys = new Set();
  ok(all.length >= 20, `③ ${t} 候選句 ${all.length}（≥ 20）`);
  all.forEach(x => {
    nS++;
    ok(new RegExp('^' + code + '[0-9a-z]+$').test(x.key) && x.key.length <= 10 && !keys.has(x.key), `③ ${t} key ${x.key} 格式／唯一`, t + ':key'); keys.add(x.key);
    ok(/^[A-Z"']/.test(x.en) && /[.?!]$/.test(x.en) && !/\s{2}|\s[,.?!]/.test(x.en) && /[一-鿿]/.test(x.zh) && /[。？！]$/.test(x.zh) && x.why, `③ ${t} 格式（大寫開頭、標點、中文、why）：${x.en}｜${x.zh}`, t + ':fmt');
    textOk(x.en, gi, x.key, t);
    const fams = (x.blanks || []).map(b => b.fam);
    ok(new Set(fams).size === fams.length, `③ ${t} 同一句 fam 重複：${x.en}`, t + ':fam');
    const errs = CHK[t] ? CHK[t](x.en, x) : null;
    if (CHK[t]) ok(!errs.length, `④ ${t} 正解被檢查器判錯：${x.en}（${errs}）`, t + ':right');
    (x.blanks || []).forEach(b => {
      nB++;
      ok(fillRe(x.en, b.w).test(x.en) && b.opts[0] === b.w && new Set(b.opts).size === b.opts.length && b.opts.length >= 3 && b.opts.length <= 4, `③ ${t} 空格 ${b.w}：在句子裡、opts[0]＝答案、3～4 個不重複：${x.en} ${JSON.stringify(b.opts)}`, t + ':blank');
      if (CHK[t]) b.opts.slice(1).forEach(w => { const y = swap(x.en, b.w, w); ok(CHK[t](y, x).length > 0, `④ ${t} 干擾放進去沒被判錯：${y}`, t + ':wrong'); });
    });
  });
  if (!CHK[t]) ok(false, `④ ${t} 還沒有獨立檢查器`);
  ok(JSON.stringify(G7.gen[t]({ unit: U, n: 20 })) === JSON.stringify(G7.gen[t]({ unit: U, n: 20 })) && G7.gen[t]({ unit: LAST, n: 30 }).length > 0, `⑥ ${t} 同參數兩次一樣、${LAST} 也能用`);
  const pk = G7.gen[t]({ unit: U, n: 3, pre: 'zq' }); ok(pk.every(x => /^zq/.test(x.key)), `⑥ ${t} pre 換代號`);
  FX[code] = G7._candL[U][code];
  if (typeof G7.rep[t] === 'function') {
    const rs = G7.rep[t]({ unit: U, n: 1e6 }), rk = new Set();
    ok(rs.length >= 6, `⑤ rep.${t} ${rs.length} 個（≥ 6）`);
    rs.forEach(r => {
      nR++;
      ok(r.key.startsWith('r' + code) && !rk.has(r.key) && r.card.startsWith('kr' + code) && ['y', 'n', 'w'].includes(r.kind) && r.cue && r.why, `⑤ rep.${t} key／card／kind／cue／why：${r.key}`, t + ':rkey'); rk.add(r.key);
      ok(r.wrong.length === 3 && new Set(r.wrong).size === 3 && !r.wrong.includes(r.en), `⑤ rep.${t} 錯的 3 個互不相同、不等於正解：${r.q} → ${r.en} ${JSON.stringify(r.wrong)}`, t + ':rwrong');
      textOk(r.q, gi, r.key, 'rep.' + t); textOk(r.en, gi, r.key, 'rep.' + t);
    });
    FX['r' + code] = G7._candL[U]['r' + code];
  }
});

// ================= ⑥ key 快照（候選清單 [長度, 雜湊]，在 GATE 單元算）：只准接尾端 =================
const SNAP = {"aa":[76,"6d1qc0"],"ac":[55,"9cosa9"],"av":[70,"dfatvq"],"cm":[242,"s2i6pk"],"cs":[120,"oae4qi"],"dr":[240,"9ggay2"],"dt":[534,"lb6sw6"],"fu":[18715,"5mid7p"],"fx":[91,"jyp3cu"],"gs":[77,"wfny4d"],"if":[36,"ny5ywj"],"ip":[152,"a1deex"],"it":[64,"c6sszz"],"lk":[214,"nwxqbv"],"md":[38,"oeiw5h"],"pe":[42,"8wqsqu"],"pp":[9372,"se89ml"],"rdt":[306,"oikr97"],"rfu":[14885,"r69sbj"],"rmd":[18,"vuafl2"],"rpp":[8931,"60uf9d"],"rsd":[255,"wnsk0u"],"rsn":[265,"u59dai"],"rtq":[660,"cz2kg3"],"run":[35,"jndyag"],"sd":[907,"sgae31"],"sn":[252,"4nsdv5"],"su":[35,"fnkeir"],"tc":[750,"ak6bi0"],"tg":[30,"7kevpn"],"tq":[332,"97kvfj"],"tt":[31,"cbtc51"],"tv":[182,"yjt279"],"un":[47,"3kf5ti"],"wl":[162,"mvp10u"]};
const hh = a => G7._hash(a.join('\n'));
if (process.argv.includes('--print-keys')) console.log('const SNAP = ' + JSON.stringify(Object.fromEntries(Object.keys(FX).sort().map(c => [c, [FX[c].length, hh(FX[c])]]))) + ';');
Object.keys(FX).forEach(c => { const s = SNAP[c], L = FX[c]; ok(!!s && L.length >= s[0] && hh(L.slice(0, s[0])) === s[1], `⑥ key 快照 ${c}：${s ? `前 ${s[0]} 個候選變了（只准接尾端）` : '還沒進 SNAP（--print-keys 印出來貼上）'}`); });

// ================= ⑦ 國一不受影響 =================
const J1 = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'j1-english-keys.json'), 'utf8')), bad = [];
Object.keys(J1.keys).forEach(id => Object.keys(J1.keys[id]).forEach(k => { if ((G7._cand[id] || {})[k] !== J1.keys[id][k]) bad.push(`${id} ${k}`); }));
Object.keys(J1.lists).forEach(id => Object.keys(J1.lists[id]).forEach(c => { const [n, h] = J1.lists[id][c], Ls = G7._candL[id] && G7._candL[id][c]; if (!Ls || Ls.length < n || hh(Ls.slice(0, n)) !== h) bad.push(`${id} ${c}`); }));
ok(!bad.length, `⑦ 載入國二核心後國一 key 快照對不上 ${bad.length} 筆：${bad.slice(0, 5).join('／')}`);

console.log(`國二英文模板：${TPL.filter(t => G7.gen[t]).length}／${TPL.length} 個 gen、${TPL.filter(t => G7.rep[t]).length} 個 rep；檢查 ${nS} 句、${nB} 個空格、${nR} 個回答`);
console.log(`${fail ? '✗' : '✓'} j2-english-gen：${pass} 通過、${fail} 失敗`);
process.exit(fail ? 1 : 0);
