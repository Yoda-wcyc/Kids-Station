// node test/j1-english-gen.test.js — 國一英文 EN1 模板引擎（data/textbook-g7.js）驗收（G7_ENGLISH_SPEC §11-2 EN1 ①～⑦）
// 檢查器是另一套獨立寫的（照 test/mg-verify/ 慣例：不用產生器的詞庫、構詞、規則）：自己的動詞表、名詞表、複數規則、受詞框架、
// a／an 看 data/words*.js 的 IPA（不看產生器的 an 標記）、中文對照（數字、時間、日期、介系詞、疑問詞、否定）。
// ①每個 gen.* 產生的每一句（全部組合，不只抽出來的）都過檢查器；②每個空格：答案放回去過、每個干擾放進去都被判錯；rep.* 的正解過、錯的都錯
// ③詞庫每個字都在教育部 2000 字（＋names.js）；④s3／ing／past 跟另寫的對照表一致（不規則 60、雙寫白名單）；⑤同參數兩次結果一樣
// ⑥key ≤ 10 字元、單元內唯一；⑦G7.words 補的 tb 標記讓 engine.tbItems(<單元>).words 剛好是該單元新字（範例單元取自 data/TEXTBOOK_G7_FORMAT.md）
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);   // 跟瀏覽器一樣 window＝全域
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook']
  .forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n + '.js' }));
const TB5 = ctx.window.DATA_TEXTBOOK.length;
vm.runInContext(fs.readFileSync(path.join(root, 'data', 'textbook-g7.js'), 'utf8'), ctx, { filename: 'textbook-g7.js' });
const G7 = ctx.window.G7, W = ctx.window.DATA_WORDS;
const KE = require(path.join(root, 'engine.js'));
const MOE = require(path.join(root, 'gept', 'vocab', 'moe2000.js')).moe, NAMESJS = require(path.join(root, 'gept', 'vocab', 'names.js')).names;
let pass = 0, fail = 0; const shown = {};
const ok = (c, m, grp) => { if (c) { pass++; return true; } fail++; const g = grp || m; shown[g] = (shown[g] || 0) + 1; if (shown[g] <= 6) console.log('FAIL', m); return false; };

// ======================= 獨立檢查器 =======================
// 動詞表（另寫）：原形 三單 -ing 過去式
const VT = {};
`play plays playing played|eat eats eating ate|have has having had|drink drinks drinking drank|read reads reading read|write writes writing wrote|watch watches watching watched|cook cooks cooking cooked|clean cleans cleaning cleaned|wash washes washing washed|study studies studying studied|ride rides riding rode|sing sings singing sang|draw draws drawing drew|fly flies flying flew|make makes making made|buy buys buying bought|take takes taking took|see sees seeing saw|visit visits visiting visited|go goes going went|come comes coming came|listen listens listening listened|do does doing did|swim swims swimming swam|run runs running ran|dance dances dancing danced|sleep sleeps sleeping slept|jog jogs jogging jogged|walk walks walking walked|want wants wanting wanted|need needs needing needed|like likes liking liked|open opens opening opened|close closes closing closed|sit sits sitting sat|stand stands standing stood|look looks looking looked|help helps helping helped|wait waits waiting waited|call calls calling called|use uses using used|touch touches touching touched|talk talks talking talked`
  .split('|').forEach(r => { const [b, s, i, p] = r.split(' '); VT[b] = { b, s, i, p }; });
const VF = {}; Object.values(VT).forEach(v => { [['b', v.b], ['s', v.s], ['i', v.i], ['p', v.p]].forEach(([k, f]) => { (VF[f] = VF[f] || []).push({ v: v.b, f: k }); }); });
// 不規則過去式 60（另寫，規格 §6-3 g7b-u7）、雙寫白名單
const IRR60 = 'be:was begin:began bite:bit blow:blew break:broke bring:brought build:built buy:bought catch:caught choose:chose come:came cut:cut dig:dug do:did draw:drew drink:drank drive:drove eat:ate fall:fell feed:fed feel:felt fight:fought find:found fly:flew forget:forgot get:got give:gave go:went grow:grew have:had hear:heard hide:hid hit:hit hold:held hurt:hurt keep:kept know:knew leave:left lend:lent lose:lost make:made meet:met pay:paid put:put read:read ride:rode ring:rang run:ran say:said see:saw sell:sold send:sent sing:sang sit:sat sleep:slept speak:spoke swim:swam take:took teach:taught write:wrote'
  .split(' ').reduce((o, x) => { const [a, b] = x.split(':'); o[a] = b; return o; }, {});
const DBL = new Set('swim run jog stop plan shop sit get put cut hit begin drop clap hop hug nod rob rub skip win dig chat mop trip'.split(' '));
// 名詞（另寫）：類別 → 字；* 不可數、+ 只有複數
const NSRC = {
  sport: 'basketball* baseball* soccer* tennis* badminton* volleyball* dodgeball*', instr: 'piano guitar violin drum flute',
  animal: 'cat dog bird fish rabbit monkey tiger lion bear elephant mouse sheep fox goose panda horse deer ox animal',
  thing: 'pen pencil eraser ruler book bag box watch key cup umbrella dictionary knife dish toy ball cap shoe sock clock computer lamp kite picture flower',
  furn: 'desk table chair bed sofa drawer door window bench', food: 'apple banana egg bread* rice* noodle sandwich dumpling vegetable fruit* cookie ice_cream* cake tomato potato orange cheese* sugar* pizza* soup*',
  meal: 'breakfast* lunch* dinner*', drink: 'milk* water* juice* tea*', read: 'book comic newspaper story', write: 'letter story e-mail', show: 'tv* movie cartoon',
  room: 'classroom kitchen house bathroom bedroom', wash: 'dish car clothes+ window', body: 'hand foot tooth', subject: 'english* math* science* history*', ride: 'bicycle horse',
  song: 'song', picture: 'picture', kite: 'kite', flower: 'flower', star: 'star', homework: 'homework*', audio: 'music* radio', openable: 'door window box book',
  person: 'man woman boy girl child baby person wife student teacher friend classmate cousin neighbor parent brother sister father mother uncle aunt grandfather grandmother',
  job: 'doctor nurse teacher student farmer driver singer engineer actor artist writer worker dentist reporter clerk soldier',
  family: 'brother sister father mother uncle aunt grandfather grandmother parent',
  place: 'park library zoo museum beach supermarket bookstore hospital restroom street city', school: 'school classroom',
  nature: 'tree leaf star', unit: 'cup glass bottle bowl piece paper*', trans: 'bus car train taxi bicycle mrt*',
  time: 'month year floor day birthday party test game weather* date morning afternoon evening noon* night summer* winter* spring* time week', misc: 'blackboard class'
};
const NOUN = {}; // 原形 → {cls:Set, u, plo}
Object.keys(NSRC).forEach(c => NSRC[c].split(' ').forEach(x => { const u = x.endsWith('*'), plo = x.endsWith('+'), w = x.replace(/[*+]$/, '').replace('_', ' '); const n = NOUN[w] || (NOUN[w] = { cls: new Set(), u: false, plo: false }); n.cls.add(c); n.u = n.u || u; n.plo = n.plo || plo; }));
['job', 'family'].forEach(c => NSRC[c].split(' ').forEach(w => NOUN[w].cls.add('person')));
const PLX = { child: 'children', man: 'men', woman: 'women', tooth: 'teeth', foot: 'feet', mouse: 'mice', sheep: 'sheep', fish: 'fish', goose: 'geese', knife: 'knives', leaf: 'leaves', wife: 'wives', person: 'people', deer: 'deer', ox: 'oxen', potato: 'potatoes', tomato: 'tomatoes' };
const plOf = n => PLX[n] || (/[^aeiou]y$/.test(n) ? n.slice(0, -1) + 'ies' : /(s|x|ch|sh)$/.test(n) ? n + 'es' : n + 's');
const NF = {}; // 形式 → [{lemma, n:'s'|'p'}]
Object.keys(NOUN).forEach(w => { const N = NOUN[w]; if (N.plo) { (NF[w] = NF[w] || []).push({ l: w, n: 'p' }); return; } (NF[w] = NF[w] || []).push({ l: w, n: 's' }); if (!N.u) (NF[plOf(w)] = NF[plOf(w)] || []).push({ l: w, n: 'p' }); });
const GEN = { man: 'm', boy: 'm', brother: 'm', father: 'm', uncle: 'm', grandfather: 'm', woman: 'f', girl: 'f', sister: 'f', mother: 'f', aunt: 'f', grandmother: 'f', wife: 'f' };
const NAMES = { amy: 'f', ben: 'm', tom: 'm', lucy: 'f', kevin: 'm', mia: 'f', jack: 'm', lily: 'f', emma: 'f', eric: 'm' };
const CITIES = ['taipei', 'tainan', 'taichung', 'kaohsiung', 'hualien', 'yilan'];
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], DAYZ = ['日', '一', '二', '三', '四', '五', '六'];
const MON = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'], MDAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const CANON = { i: 'I', mrt: 'MRT', tv: 'TV', english: 'English' };
CANON["i'm"] = "I'm"; [...Object.keys(NAMES), ...CITIES, ...DAYS, ...MON, ...DAYS.map(d => d + 's'), ...Object.keys(NAMES).map(n => n + "'s")].forEach(w => { CANON[w] = w.charAt(0).toUpperCase() + w.slice(1); });
// 所有格代名詞（第 3 輪 Whose）→ 中文；人名's 另判
const POSSP = { mine: '我的', yours: '你的', his: '他的', hers: '她的', ours: '我們的', theirs: '他們的' };
const nameS = w => /^[a-z]+'s$/.test(w) && w.slice(0, -2) in NAMES;
const ADJS = new Set('happy tired hungry busy tall short thin young old handsome pretty cute kind shy friendly funny smart honest quiet brave careful late noisy sunny rainy cloudy windy snowy hot cold warm cool'.split(' '));
const WEATHER = { sunny: '晴', rainy: '雨', cloudy: '陰', windy: '風', snowy: '雪', hot: '熱', cold: '冷', warm: '溫暖', cool: '涼' };
const FREQW = new Set(['always', 'usually', 'often', 'sometimes', 'seldom', 'never']);
const PS = { i: [1, 's'], you: [2, 's'], he: [3, 's', 'm'], she: [3, 's', 'f'], it: [3, 's'], we: [1, 'p'], they: [3, 'p'] };
const PO = { me: 'i', you: 'you', him: 'he', her: 'she', it: 'it', us: 'we', them: 'they' };
const POSS = { my: 'i', your: 'you', his: 'he', her: 'she', its: 'it', our: 'we', their: 'they' };
const ADV = { habit: ['every day', 'every morning', 'after school', 'on sundays', 'on weekends'], now: ['now', 'right now', 'at the moment'], past: ['yesterday', 'last night', 'last week', 'last sunday', 'two days ago'], any: ['today', 'here'] };
const ADVK = {}; Object.keys(ADV).forEach(k => ADV[k].forEach(a => { ADVK[a] = k; }));
const MW = ['in front of', 'next to', 'ice cream', 'years old', 'how many', 'how much', 'how often', 'how old', 'what time', 'what day', 'on foot', 'in class', 'at home', 'at school', 'a day', 'a week', 'a month', 'of the year']
  .concat(Object.keys(ADVK).filter(a => / /.test(a))).sort((a, b) => b.split(' ').length - a.split(' ').length);
// 數字、序數（另一套：拆字查表，不用產生器的 num／ord）
const N1 = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const N10 = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const O1 = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth'.split(' ');
const O10 = { twentieth: 20, thirtieth: 30 };
function parseNum(w) { if (w === 'one hundred') return 100; if (N1.includes(w)) return N1.indexOf(w); if (w in N10) return N10[w]; const m = /^(\w+)-(\w+)$/.exec(w); if (m && m[1] in N10 && N1.indexOf(m[2]) >= 1 && N1.indexOf(m[2]) <= 9) return N10[m[1]] + N1.indexOf(m[2]); return null; }
function parseOrd(w) { if (O1.includes(w)) return O1.indexOf(w) + 1; if (w in O10) return O10[w]; const m = /^(\w+)-(\w+)$/.exec(w); if (m && m[1] in N10 && O1.indexOf(m[2]) >= 0 && O1.indexOf(m[2]) <= 8) return N10[m[1]] + O1.indexOf(m[2]) + 1; return null; }
const ZN = { 一: 1, 兩: 2, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十一: 11, 十二: 12 };
// a／an：看 IPA 第一個音（data/words*.js）
const IPA = {}; W.forEach(w => { if (w.ipa && !IPA[w.w.toLowerCase()]) IPA[w.w.toLowerCase()] = w.ipa; });
const vowelSound = w => { const k = w.split(/[ -]/)[0], ipa = IPA[k] || IPA[w]; if (!ipa) return null; return /^[aeiouæɑɔəɛɪʊʌɝɚ]/.test(ipa.replace(/[\/ˈˌ]/g, '')); };
// 2000 字（展開括號、斜線）＋names.js
const LEX2000 = new Set(); MOE.t1.concat(MOE.t2).forEach(e => e.toLowerCase().split(/[()\/,]/).forEach(x => { x = x.trim(); if (x) { LEX2000.add(x); x.split(/[\s]+/).forEach(y => LEX2000.add(y)); } }));
NAMESJS.forEach(n => LEX2000.add(n.toLowerCase())); W.filter(w => /^moe/.test(w.src)).forEach(w => LEX2000.add(w.w.toLowerCase()));   // 站上調整過的拼法（dodgeball…）

function tokenize(en, E) {
  const s = en.trim(), end = s.slice(-1);
  if (!/[.?!]/.test(end)) { E.push('句尾沒有標點'); return null; }
  const raw = s.slice(0, -1).split(/\s+/), toks = [];
  raw.forEach((r0, i) => {
    let r = r0, comma = false; if (r.endsWith(',')) { comma = true; r = r.slice(0, -1); }
    const lw = r.toLowerCase(), c = CANON[lw];
    if (/^NT\$\d+$/.test(r)) toks.push(r.toLowerCase());
    else {
      if (c && r !== c && !(i === 0 && r === c.charAt(0).toUpperCase() + c.slice(1))) E.push(`大小寫：${r}`);
      if (!c && i > 0 && r !== lw) E.push(`大小寫：${r}`);
      if (!c && i === 0 && r.charAt(0) !== r.charAt(0).toUpperCase()) E.push('句首要大寫');
      const m = /^(\w+)'(s|re|m|t)$/.exec(lw);
      if (lw === "let's") toks.push('let', 'us');
      else if (/^(is|are|was|were|do|does|did)n't$/.test(lw)) toks.push(lw.slice(0, -3), 'not');
      else if (lw === "can't") toks.push('can', 'not');
      else if (lw === "i'm") toks.push('i', 'am');
      else if (m && m[2] === 's' && ['he', 'she', 'it', 'what', 'there', 'that', 'where', 'who'].includes(m[1])) toks.push(m[1], 'is');
      else if (m && m[2] === 're' && ['you', 'we', 'they'].includes(m[1])) toks.push(m[1], 'are');
      else toks.push(lw);
    }
    if (comma) toks.push(',');
  });
  // 多字詞合併
  const out = [];
  for (let i = 0; i < toks.length;) { const hit = MW.find(m => toks.slice(i, i + m.split(' ').length).join(' ') === m); if (hit) { out.push(hit); i += hit.split(' ').length; } else out.push(toks[i++]); }
  return { toks: out, end };
}

// 名詞片語：回傳 {j, p, n, g, l(原形), cls, det, u, pron, name} 或 null
function np(t, i, E, want, noAnd) {
  const w = t[i]; if (w == null) return null;
  let r = null;
  if (w in PS && !(w === 'her' && false)) { if (want === 'obj' && !(w in PO)) E.push(`受詞要用受格：${w}`); r = { j: i + 1, p: PS[w][0], n: PS[w][1], g: PS[w][2] || (w === 'it' ? 'n' : null), pron: w }; }
  else if (w in PO && !(w === 'her' && t[i + 1] && (NF[t[i + 1]] || ADJS.has(t[i + 1])))) { if (want === 'subj') E.push(`主詞要用主格：${w}`); const k = PO[w]; r = { j: i + 1, p: PS[k][0], n: PS[k][1], g: PS[k][2] || (k === 'it' ? 'n' : null), pron: k }; }
  else if (['this', 'that', 'these', 'those'].includes(w) && !(t[i + 1] && (NF[t[i + 1]] || ADJS.has(t[i + 1])))) r = { j: i + 1, p: 3, n: /se$/.test(w) ? 'p' : 's', g: 'n', dem: w };
  else if (w in NAMES) r = { j: i + 1, p: 3, n: 's', g: NAMES[w], name: w, cls: new Set(['person']) };
  else {
    let j = i, det = null, numv = null;
    if (['a', 'an', 'the', 'this', 'that', 'these', 'those', 'some', 'any', 'many', 'much'].includes(t[j]) || t[j] in POSS) det = t[j++];
    else if (parseNum(t[j]) !== null && t[j + 1] !== 'years old' && (NF[t[j + 1]] || ADJS.has(t[j + 1]))) { numv = parseNum(t[j]); det = t[j++]; }
    const adjs = []; while (ADJS.has(t[j]) && t[j + 1] && (NF[t[j + 1]] || ADJS.has(t[j + 1]))) adjs.push(t[j++]);
    const nf = NF[t[j]];
    if (!nf) { if (det) { E.push(`${det} 後面要接名詞`); return { j, p: 3, n: 's', bad: 1 }; } return null; }
    const head = t[j++], forms = nf, N = NOUN[forms[0].l], isP = forms.some(f => f.n === 'p'), isS = forms.some(f => f.n === 's');
    let n = isS ? 's' : 'p';
    if (det === 'a' || det === 'an') {
      if (!isS || N.u) E.push(`${det} 不能接複數或不可數：${head}`);
      const v = vowelSound(adjs[0] || head); if (v !== null && (det === 'an') !== v) E.push(`a／an 錯：${det} ${adjs[0] || head}`);
    }
    if (['this', 'that'].includes(det) && !isS) E.push(`${det} 要接單數：${head}`);
    if (['these', 'those'].includes(det)) { if (!isP) E.push(`${det} 要接複數：${head}`); n = 'p'; }
    if (numv !== null) { if (numv === 1 && !isS) E.push('one 要接單數'); if (numv >= 2) { if (!isP || N.u) E.push(`${numv} 要接複數：${head}`); n = 'p'; } }
    if (det === 'many' && (!isP || N.u)) E.push(`many 要接可數複數：${head}`); if (det === 'many') n = 'p';
    if (det === 'much' && !N.u) E.push(`much 要接不可數：${head}`);
    if ((det === 'some' || det === 'any') && !N.u && !isP) E.push(`${det} 要接複數或不可數：${head}`); if ((det === 'some' || det === 'any') && !N.u) n = 'p';
    if (!det && !N.u && isS && !isP) E.push(`單數可數名詞前面要有冠詞或所有格：${head}`);
    if (!det && isP && isS && !N.u) n = 'p';   // fish／sheep 單複同形：沒冠詞當複數
    if (N.cls.has('sport') && det) E.push('球類不加冠詞');
    if (N.u && isP && !isS) n = 'p';
    r = { j, p: 3, n: N.u && !N.plo ? 's' : n, g: GEN[forms[0].l] || 'n', l: forms[0].l, cls: N.cls, det, u: N.u, numv, adjs, head };
  }
  if (!noAnd && t[r.j] === 'and') { const r2 = np(t, r.j + 1, E, want === 'subj' ? 'subj' : 'obj', true) || (t[r.j + 1] === 'me' ? { j: r.j + 2, pron: 'i' } : null); if (r2) return Object.assign({}, r, { j: r2.j, p: r2.pron === 'i' ? 1 : 3, n: 'p', g: 'n', and: true, pron: r2.pron === 'i' ? 'we' : null }); }
  return r;
}
const isThree = s => s.p === 3 && s.n === 's';
const beOK = (b, s) => ({ am: s.p === 1 && s.n === 's', is: isThree(s), are: !(s.p === 1 && s.n === 's') && !isThree(s), was: s.n === 's' && s.p !== 2, were: !(s.n === 's' && s.p !== 2) })[b];
// 受詞框架（另寫）
const FR = {
  play: ['n:sport,instr', ''], eat: ['n:food,meal', ''], have: ['n:*'], drink: ['n:drink'], read: ['n:read'], write: ['n:write'], watch: ['n:show'], cook: ['n:meal,food'], clean: ['n:room'],
  wash: ['n:wash,body'], study: ['n:subject'], ride: ['n:ride'], sing: ['n:song', ''], draw: ['n:picture', ''], fly: ['n:kite'], make: ['n:food'], buy: ['n:food,read,flower,thing'],
  take: ['n:picture'], see: ['n:show,star'], visit: ['o'], go: ['to n:place', 'to school', 'home'], come: ['home', 'to school'], walk: ['to school', 'to n:place'],
  listen: ['to n:audio', 'to o'], do: ['n:homework'], swim: [''], run: [''], dance: [''], sleep: [''], jog: [''], talk: [''], open: ['n:openable'], close: ['n:openable'],
  sit: ['down', 'here'], stand: ['up'], look: ['at n:*', 'at o'], help: ['o'], wait: ['for o'], call: ['o'], touch: ['n:animal'], use: ['n:thing'], want: ['M', 'n:food,drink'], need: ['n:food,drink'], like: ['o', 'n:*']
};
const UNIT_OK = { cup: ['tea', 'milk', 'water'], glass: ['water', 'milk', 'juice'], bottle: ['water', 'milk', 'juice'], bowl: ['rice', 'noodle', 'soup'], piece: ['cake', 'bread', 'paper', 'pizza'] };
function frame(t, i, v, E, gap) {
  const tryOne = f => {
    const E2 = [], parts = f ? f.split(' ') : []; let j = i;
    for (const p of parts) {
      if (p.startsWith('n:')) {
        const r = np(t, j, E2, 'obj'); if (!r || r.pron || r.dem) return null;
        const cs = p.slice(2).split(','); if (cs[0] !== '*' && !cs.some(c => r.cls && r.cls.has(c))) return null;
        if (r.cls && r.cls.has('instr') && r.det !== 'the') E2.push('樂器要加 the'); if (r.cls && (r.cls.has('meal') || r.cls.has('subject')) && r.det) E2.push('三餐、科目不加冠詞');
        if (v === 'go' && parts[0] === 'to' && r.det !== 'the') E2.push('go to the＋地點');
        j = r.j;
      } else if (p === 'o') { const r = np(t, j, E2, 'obj'); if (!r || !(r.pron || r.name || r.cls && r.cls.has('person') || r.dem)) return null; j = r.j; }
      else if (p === 'M') {
        let k = j, n = t[k] === 'a' ? 1 : parseNum(t[k]); if (n == null) return null; k++;
        const uf = NF[t[k]]; if (!uf || !NOUN[uf[0].l].cls.has('unit')) return null; const ul = uf[0].l, un = uf[0].n === 'p' || (uf[1] && uf[1].n === 'p') ? (uf.find(f => f.n === 'p') && t[k] === plOf(ul) ? 'p' : 's') : 's';
        if ((n === 1) !== (un === 's')) E2.push('量詞單複數錯'); k++;
        if (t[k] !== 'of') return null; k++; const sf = NF[t[k]]; if (!sf) return null; if (!(UNIT_OK[ul] || []).includes(sf[0].l)) E2.push(`${ul} of ${t[k]} 不搭`); j = k + 1;
      } else { if (t[j] !== p) return null; j++; }
    }
    return { j, E2 };
  };
  let best = null;
  for (const f of FR[v] || []) { const r = tryOne(f); if (r && (!best || r.E2.length < best.E2.length || r.E2.length === best.E2.length && r.j > best.j)) best = r; }
  if (!best && gap) return i;
  if (!best) { E.push(`${v} 後面的受詞不對：${t.slice(i).join(' ')}`); return t.length; }
  E.push(...best.E2); return best.j;
}
const LOC_OK = { in: ['box', 'drawer', 'bag', 'classroom', 'kitchen', 'house', 'bathroom', 'bedroom', 'park', 'zoo', 'library', 'city'], on: ['desk', 'table', 'chair', 'bed', 'sofa', 'box', 'street', 'floor'], under: ['desk', 'table', 'chair', 'bed', 'sofa'] };
const LOCP = ['in', 'on', 'under', 'next to', 'behind', 'in front of', 'near', 'at'];
// 地方介系詞片語（含 between A and B、in Taipei、at home）
function locPP(t, i, E, st) {
  const p = t[i];
  if (p === 'at home' || p === 'at school' || p === 'in class') { st.preps.push(p); return i + 1; }
  if (p === 'between') { const a = np(t, i + 1, E, 'obj', true); if (!a || t[a.j] !== 'and') { E.push('between A and B'); return t.length; } const b = np(t, a.j + 1, E, 'obj', true); if (!b) { E.push('between A and B'); return t.length; } st.preps.push('between'); return b.j; }
  if (!LOCP.includes(p)) return -1;
  if (CITIES.includes(t[i + 1]) && (p === 'in')) { st.preps.push('in-city'); return i + 2; }
  const r = np(t, i + 1, E, 'obj', true); if (!r) return -1;
  if (r.l && LOC_OK[p] && !LOC_OK[p].includes(r.l)) E.push(`${p} the ${r.l} 不合理`);
  st.preps.push(p); return r.j;
}
function trailing(t, j, E, st, verb) {
  while (j < t.length) {
    const w = t[j];
    if (w in ADVK) { st.adv.push(w); j++; continue; }
    if (w === 'by' && verb) { if (!['bus', 'car', 'train', 'taxi', 'mrt', 'bicycle'].includes(t[j + 1])) E.push('by＋交通工具'); st.trans = 'by'; j += 2; continue; }
    if (w === 'on foot' && verb) { st.trans = 'foot'; j++; continue; }
    if (w === 'once' || w === 'twice' || t[j + 1] === 'times' && parseNum(w) >= 3 || t[j + 1] === 'time' && parseNum(w) !== null) {
      let k = j + 1; if (t[j + 1] === 'times' || t[j + 1] === 'time') { if (t[j + 1] === 'time' || parseNum(w) < 3) E.push('次數：once／twice／three times'); k++; }
      if (!['a day', 'a week', 'a month'].includes(t[k])) { E.push('次數後面要 a day／a week／a month'); return t.length; }
      st.often = (w === 'once' ? 1 : w === 'twice' ? 2 : parseNum(w)) + t[k]; j = k + 1; continue;
    }
    const k = locPP(t, j, E, st); if (k > j) { j = k; continue; }
    break;
  }
  return j;
}
// 動詞片語（原形起頭）：should＝'b' 要原形
function vpBase(t, i, E, st, gap) {
  const w = t[i];
  if (w === 'to') { E.push('這裡不加 to'); return vpBase(t, i + 1, E, st, gap); }
  if (w === 'be') { st.verb = 'be'; const a = t[i + 1]; if (!ADJS.has(a)) { E.push('be 後面要形容詞'); return t.length; } return trailing(t, i + 2, E, st); }
  const fs = VF[w]; if (!fs) { E.push(`不認得的動詞：${w}`); return t.length; }
  const f = fs.find(x => x.f === 'b') || fs[0]; if (f.f !== 'b') E.push(`要用原形動詞：${w}`);
  st.verb = f.v;
  return trailing(t, frame(t, i + 1, f.v, E, gap), E, st, f.v);
}
// 一般動詞（有人稱、時態）
function vpFin(t, i, S, E, st) {
  let w = t[i];
  if (FREQW.has(w)) { st.freq = 'pre'; w = t[++i]; }
  if (['is', 'am', 'are', 'was', 'were'].includes(w)) { if (st.freq === 'pre') E.push('頻率副詞要放在 be 動詞後面'); return bePred(t, i, S, E, st); }
  if (['do', 'does', 'did'].includes(w) && t[i + 1] === 'not') {
    if (w === 'do' && isThree(S) || w === 'does' && !isThree(S)) E.push(`${w} 跟主詞不一致`);
    st.tense = w === 'did' ? 'past' : 'simple'; st.neg = true; return vpBase(t, i + 2, E, st);
  }
  if (w === 'can') { st.tense = 'can'; if (t[i + 1] === 'not') { st.neg = true; i++; } return vpBase(t, i + 1, E, st); }
  if (w === 'to') { E.push('動詞前面不加 to'); return t.length; }
  const fs = VF[w]; if (!fs) { E.push(`不認得的字：${w}`); return t.length; }
  const pastAdv = () => t.slice(i).some(x => ADVK[x] === 'past');
  let f = fs.find(x => x.f === 'p' && pastAdv()) || fs.find(x => x.f === 's' && isThree(S)) || fs.find(x => x.f === 'b' && !isThree(S)) || fs.find(x => x.f === 'p') || fs[0];
  if (f.f === 'i') E.push(`少了 be 動詞：${w}`);
  else if (f.f === 's') { if (!isThree(S)) E.push(`主詞不是第三人稱單數，不能加 s：${w}`); st.tense = 'simple'; }
  else if (f.f === 'b') { if (isThree(S)) E.push(`第三人稱單數要加 s：${w}`); st.tense = 'simple'; }
  else st.tense = 'past';
  st.verb = f.v;
  return trailing(t, frame(t, i + 1, f.v, E), E, st, f.v);
}
// be 後面
function bePred(t, i, S, E, st) {
  const b = t[i]; st.be = b; st.tense = ['was', 'were'].includes(b) ? 'past' : 'be';
  if (S && !beOK(b, S)) E.push(`be 動詞跟主詞不一致：${b}`);
  let j = i + 1;
  if (t[j] === 'not') { st.neg = true; j++; }
  if (FREQW.has(t[j])) { st.freq = 'post'; j++; }
  return predTail(t, j, S, E, st);
}
function predTail(t, j, S, E, st) {
  const w = t[j];
  if (w == null) { E.push('be 後面少東西'); return j; }
  if ((w in POSSP || nameS(w)) && (t[j + 1] == null || t[j + 1] in ADVK)) { st.posp = w; return trailing(t, j + 1, E, st); }   // This bag is mine／Amy's.
  const vf = VF[w];
  if (vf && vf.some(x => x.f === 'i')) { const f = vf.find(x => x.f === 'i'); if (st.tense === 'past') E.push('過去進行式還沒教'); st.tense = 'prog'; st.verb = f.v; return trailing(t, frame(t, j + 1, f.v, E), E, st, f.v); }
  if (vf && !NF[w] && !ADJS.has(w)) { E.push(`be 後面不能直接接動詞：${w}`); return t.length; }
  if (w === 'to') { E.push('be 後面不能接 to'); return t.length; }
  if (w === 'on' && t[j + 1] === 'the' && parseOrd(t[j + 2]) !== null && t[j + 3] === 'floor') { st.floor = parseOrd(t[j + 2]); return trailing(t, j + 4, E, st); }
  if (['at', 'on', 'in'].includes(w) && S && S.event) return timePP(t, j, E, st);
  // 地方
  const k = locPP(t, j, E, st); if (k > j) return trailing(t, k, E, st);
  // 年齡
  if (parseNum(w) !== null && t[j + 1] === 'years old') { st.nums.push(parseNum(w)); if (parseNum(w) < 2) E.push('years old 要兩歲以上'); return trailing(t, j + 2, E, st); }
  // 時間（It is seven thirty.）
  if (S && S.pron === 'it' && parseNum(w) !== null && parseNum(w) >= 1 && parseNum(w) <= 12) {
    const h = parseNum(w), m = t[j + 1];
    if (m === "o'clock") { st.clock = [h, 0]; return trailing(t, j + 2, E, st); }
    if (m === 'oh' && t[j + 2] === 'five') { st.clock = [h, 5]; return trailing(t, j + 3, E, st); }
    if (parseNum(m) !== null && parseNum(m) >= 10 && parseNum(m) <= 59) { st.clock = [h, parseNum(m)]; return trailing(t, j + 2, E, st); }
    E.push(`時間念法錯：${t.slice(j).join(' ')}`); return t.length;
  }
  if (/^nt\$\d+$/.test(w)) { st.price = +w.slice(3); return trailing(t, j + 1, E, st); }
  // 日期、時間介系詞
  if (MON.includes(w) && parseOrd(t[j + 1]) !== null) { st.date = [MON.indexOf(w), parseOrd(t[j + 1])]; return trailing(t, j + 2, E, st); }
  if (MON.includes(w)) { E.push('日期要用序數'); return t.length; }
  if (DAYS.includes(w)) { st.day = DAYS.indexOf(w); return trailing(t, j + 1, E, st); }
  return predRest(t, j, S, E, st);
}
function timePP(t, j, E, st) {
  const w = t[j];
  {
    const x = t[j + 1], y = t[j + 2]; let kind = null, n = 2;
    if (parseNum(x) !== null && y === "o'clock") { kind = 'at'; n = 3; st.clock = [parseNum(x), 0]; } else if (x === 'noon' || x === 'night') kind = 'at';
    else if (DAYS.includes(x)) { kind = 'on'; st.day = DAYS.indexOf(x); } else if (MON.includes(x) && parseOrd(y) !== null) { kind = 'on'; n = 3; st.date = [MON.indexOf(x), parseOrd(y)]; }
    else if (MON.includes(x)) { kind = 'in'; st.month = MON.indexOf(x); } else if (['summer', 'winter', 'spring'].includes(x)) kind = 'in';
    else if (x === 'the' && ['morning', 'afternoon', 'evening'].includes(y)) { kind = 'in'; n = 3; }
    if (!kind) { E.push(`時間片語錯：${t.slice(j).join(' ')}`); return t.length; }
    if (kind !== w) E.push(`時間介系詞錯：${w} ${x}（要 ${kind}）`);
    st.tprep = w; return trailing(t, j + n, E, st);
  }
}
function predRest(t, j, S, E, st) {
  const w = t[j];
  if (w === 'the' && parseOrd(t[j + 1]) !== null && t[j + 2] === 'month' && t[j + 3] === 'of the year') { st.monthOrd = parseOrd(t[j + 1]); return trailing(t, j + 4, E, st); }
  if (w === 'on' || w === 'at' || w === 'in') { E.push(`介系詞後面不對：${t.slice(j).join(' ')}`); return t.length; }
  // 形容詞（天氣只配 it；handsome 男、pretty 女）
  if (ADJS.has(w) && !(t[j + 1] && NF[t[j + 1]])) {
    if (w in WEATHER) { if (!S || S.pron !== 'it') E.push('天氣形容詞的主詞要 it'); st.weather = w; }
    if (w === 'handsome' && S && S.g === 'f' || w === 'pretty' && S && S.g === 'm') E.push(`${w} 跟性別不搭`);
    st.adj = w; return trailing(t, j + 1, E, st);
  }
  // 名詞（數要跟主詞一樣）
  const r = np(t, j, E, 'pred');
  if (!r) { E.push(`be 後面不認得：${t.slice(j).join(' ')}`); return t.length; }
  if (S && !r.bad && !r.pron && S.n !== r.n && !(S.dem === 'this' || S.dem === 'that' || S.pron === 'it') || S && S.n === 'p' && r.n === 's' && !r.u) E.push('主詞和 be 後面的名詞單複數不一致');
  if (r.pron && !r.dem) E.push('be 後面不接代名詞');
  if (r.adjs && r.adjs.some(a => a === 'handsome' && r.g === 'f' || a === 'pretty' && r.g === 'm')) E.push('形容詞跟性別不搭');
  if (S && S.g && r.g && S.g !== 'n' && r.g !== 'n' && S.g !== r.g) E.push('性別不一致');
  st.pred = r; if (r.numv != null) st.nums.push(r.numv);
  return trailing(t, r.j, E, st);
}
// 主語（含 today、月份、活動名稱）
function subj(t, i, E) {
  const w = t[i];
  if (w === 'today') return { j: i + 1, p: 3, n: 's', g: 'n', time: 1 };
  if (MON.includes(w)) return { j: i + 1, p: 3, n: 's', g: 'n', mon: MON.indexOf(w) };
  const r = np(t, i, E, 'subj');
  if (r && r.l && ['party', 'test', 'game', 'birthday'].includes(r.l)) r.event = true;
  return r;
}
const AUX = ['is', 'am', 'are', 'was', 'were', 'do', 'does', 'did', 'can'];
function parseS(t, E, st) {
  let a = 0, b = t.length;
  // 祈使句的 please
  if (t[0] === 'please') { st.please = 1; a = 1; if (t[1] === ',') a = 2; }
  if (t[b - 1] === 'please' && t[b - 2] === ',') { st.please = 1; st.tail = 2; b -= 2; }
  const u = t.slice(0, b);
  if (t[0] === 'yes' || t[0] === 'no') {   // 簡答
    st.short = t[0]; if (u[1] !== ',') E.push('Yes／No 後面要逗號');
    const P = u[2], A = u[3]; st.sp = P; st.saux = A; if (u[4] === 'not') st.neg = true;
    if (!(P in PS) && P !== 'there') E.push(`簡答要用代名詞：${P}`);
    if (!AUX.includes(A)) { E.push(`簡答少了助動詞／be：${u.slice(2).join(' ')}`); return b; }
    const S = P === 'there' ? null : { p: PS[P][0], n: PS[P][1] };
    if (S && ['is', 'am', 'are', 'was', 'were'].includes(A) && !beOK(A, S)) E.push(`簡答 be 不一致：${P} ${A}`);
    if (S && (A === 'do' && isThree(S) || A === 'does' && !isThree(S))) E.push(`簡答 do／does 不一致：${P} ${A}`);
    return st.neg ? 5 : 4;
  }
  if (u[a] === 'let' && u[a + 1] === 'us') { st.imp = 'lets'; return vpBase(u, a + 2, E, st); }
  if (u[a] === 'do' && u[a + 1] === 'not') { st.imp = 'neg'; st.neg = true; return vpBase(u, a + 2, E, st); }
  const w0 = u[a];
  // Wh 問句
  if (['who', 'whose', 'what', 'where', 'when', 'how', 'how many', 'how much', 'how often', 'how old', 'what time', 'what day'].includes(w0)) return whQ(u, a, E, st);
  // Yes/No 問句
  if (AUX.includes(w0)) {
    st.yn = w0;
    if (['is', 'am', 'are', 'was', 'were'].includes(w0) && u[a + 1] === 'there') return there(u, a + 1, E, st, w0);
    const S = np(u, a + 1, E, 'subj'); if (!S) { E.push('問句少了主詞'); return b; }
    st.subj = S;
    if (['is', 'am', 'are', 'was', 'were'].includes(w0)) { if (!beOK(w0, S)) E.push(`be 動詞跟主詞不一致：${w0}`); st.be = w0; st.tense = ['was', 'were'].includes(w0) ? 'past' : 'be'; return predTail(u, S.j, S, E, st); }
    if (w0 === 'do' && isThree(S) || w0 === 'does' && !isThree(S)) E.push(`${w0} 跟主詞不一致`);
    st.tense = w0 === 'did' ? 'past' : w0 === 'can' ? 'can' : 'simple';
    return vpBase(u, S.j, E, st);
  }
  if (w0 === 'there') return there(u, a + 1, E, st, null);
  // 祈使句：原形動詞開頭、主詞不是名詞片語
  if ((VF[w0] || w0 === 'be' || w0 === 'to') && !(w0 in PS) && !NAMES[w0] && !(NF[w0] && !VF[w0])) {
    const E2 = [], st2 = Object.assign({}, st, { adv: [], preps: [], nums: [] }), end = vpBase(u, a, E2, st2);
    if (!E2.length || !np(u, a, [], 'subj')) { E.push(...E2); Object.assign(st, st2); st.imp = st.imp || 'aff'; return end; }
  }
  const S = subj(u, a, E); if (!S) { E.push(`不認得的主詞：${w0}`); return b; }
  st.subj = S;
  return vpFin(u, S.j, S, E, st);
}
function there(t, i, E, st, qb) {
  const b = qb || t[i];
  if (!['is', 'are', 'was', 'were'].includes(b)) { E.push(`There 後面要 be 動詞：${t[i]}`); return t.length; }
  let j = qb ? i + 1 : i + 1; st.there = b; st.tense = ['was', 'were'].includes(b) ? 'past' : 'be'; st.be = b;
  if (t[j] === 'not') { st.neg = true; j++; }
  if (parseNum(t[j]) !== null && !(NF[t[j + 1]])) { st.nums.push(parseNum(t[j])); if (!beOK(b, { p: 3, n: parseNum(t[j]) === 1 ? 's' : 'p' })) E.push('There be 跟數量不一致'); return trailing(t, j + 1, E, st); }
  const r = np(t, j, E, 'obj'); if (!r) { E.push('There be 後面要名詞'); return t.length; }
  if (r.pron || r.name) E.push('There be 不接代名詞、人名');
  if (!beOK(b, { p: 3, n: r.n })) E.push(`There ${b} 跟後面的名詞不一致`);
  if (r.det === 'some' && (st.neg || qb)) E.push('否定句、問句用 any');
  if (r.det === 'any' && !st.neg && !qb) E.push('肯定句用 some');
  if (r.numv != null) st.nums.push(r.numv); if (r.det === 'a' || r.det === 'an') st.nums.push(1);
  st.pred = r;
  return trailing(t, r.j, E, st);
}
function whQ(t, a, E, st) {
  const w = t[a]; st.wh = w; let j = a + 1;
  const aux = t[j];
  if (w === 'whose') {   // Whose＋名詞＋is／are＋this／that／these／those?
    const nf = NF[t[j]], be = t[j + 1], D = t[j + 2];
    if (!nf || !['is', 'are'].includes(be) || !['this', 'that', 'these', 'those'].includes(D)) { E.push('Whose＋名詞＋is／are＋this／that／these／those？'); return t.length; }
    const n = nf.some(f => f.n === 's') ? 's' : 'p';
    if (!beOK(be, { p: 3, n })) E.push('Whose 問句 be 跟名詞不一致'); if ((/se$/.test(D) ? 'p' : 's') !== n) E.push('this／these 跟名詞單複數不一致');
    st.subj = { j: j + 3, p: 3, n, g: 'n', dem: D }; st.tense = 'be'; st.be = be; return trailing(t, j + 3, E, st);
  }
  if (w === 'how many' || w === 'how much') {
    const nf = NF[t[j]];
    if (nf && !['is', 'are'].includes(t[j])) {
      const N = NOUN[nf[0].l], isP = nf.some(f => f.n === 'p');
      if (w === 'how many' && (N.u || !isP)) E.push('How many 接可數複數'); if (w === 'how much' && !N.u) E.push('How much 接不可數');
      st.whN = nf[0].l; j++;
      if (['are', 'were', 'is', 'was'].includes(t[j]) && t[j + 1] === 'there') { if (!beOK(t[j], { p: 3, n: isP && !N.u ? 'p' : 's' })) E.push('be 跟名詞不一致'); st.tense = 'be'; return trailing(t, j + 2, E, st); }
      if (['do', 'does', 'did'].includes(t[j])) { const S = np(t, j + 1, E, 'subj'); if (!S) { E.push('問句少主詞'); return t.length; } if (t[j] === 'do' && isThree(S) || t[j] === 'does' && !isThree(S)) E.push('do／does 不一致'); st.subj = S; st.tense = 'simple'; return vpBase(t, S.j, E, st, true); }
      E.push('How many／much 後面的句子不對'); return t.length;
    }
    if (w === 'how much' && ['is', 'are'].includes(aux)) { const S = np(t, j + 1, E, 'subj'); if (!S) { E.push('問句少主詞'); return t.length; } if (!beOK(aux, S)) E.push('be 跟主詞不一致'); st.subj = S; st.price = 'q'; st.tense = 'be'; return trailing(t, S.j, E, st); }
    E.push(`${w} 後面要接名詞`); return t.length;
  }
  if (w === 'what time') { if (t[j] !== 'is' || t[j + 1] !== 'it') E.push('What time is it?'); st.tense = 'be'; return j + 2; }
  if (w === 'what day') { if (t[j] !== 'is' || t[j + 1] !== 'today') E.push('What day is today?'); st.tense = 'be'; return j + 2; }
  if (['is', 'am', 'are', 'was', 'were'].includes(aux)) {
    if (w === 'what' && t[j + 1] === 'the' && t[j + 2] === 'weather' && t[j + 3] === 'like') { st.tense = 'be'; return trailing(t, j + 4, E, st); }
    if (['how often', 'how'].includes(w)) { E.push(`${w} 後面不接 be`); return t.length; }
    const S = np(t, j + 1, E, 'subj'); if (!S) { E.push('問句少主詞'); return t.length; }
    if (!beOK(aux, S)) E.push(`be 動詞跟主詞不一致：${aux}`);
    st.subj = S; st.be = aux; st.tense = ['was', 'were'].includes(aux) ? 'past' : 'be';
    if (w === 'who' && !(S.name || S.pron || S.cls && S.cls.has('person'))) E.push('Who 問人');
    return trailing(t, S.j, E, st);
  }
  if (['do', 'does', 'did', 'can'].includes(aux)) {
    const S = np(t, j + 1, E, 'subj'); if (!S) { E.push('問句少主詞'); return t.length; }
    if (aux === 'do' && isThree(S) || aux === 'does' && !isThree(S)) E.push(`${aux} 跟主詞不一致`);
    st.subj = S; st.tense = aux === 'did' ? 'past' : aux === 'can' ? 'can' : 'simple';
    if (['how old'].includes(w)) E.push('How old 後面接 be');
    return vpBase(t, S.j, E, st, ['what', 'where'].includes(w));
  }
  E.push(`${w} 後面的句子不對：${t.slice(j).join(' ')}`); return t.length;
}
// 中文 → 預期的疑問詞
function whFromZh(zh) {
  const R = [[/多久/, 'how often'], [/幾歲/, 'how old'], [/多少錢/, 'how much'], [/幾點/, 'what time'], [/星期幾/, 'what day'], [/什麼時候/, 'when'], [/天氣怎麼樣/, 'what'], [/幾月幾日/, 'what'], [/怎麼/, 'how'], [/誰的/, 'whose'], [/誰/, 'who'], [/哪裡/, 'where'], [/什麼/, 'what'], [/幾|多少/, 'how many|how much']];
  const h = R.find(([re]) => re.test(zh)); return h ? h[1] : null;
}
const PREPZ = [['裡', 'in'], ['上面', 'on'], ['下面', 'under'], ['旁邊', 'next to'], ['後面', 'behind'], ['前面', 'in front of'], ['附近', 'near'], ['中間', 'between']];
function check(en, c) {
  c = c || {}; const zh = c.zh || '', E = [], T = tokenize(en, E); if (!T) return E;
  const t = T.toks, st = { adv: [], preps: [], nums: [] };
  const end = parseS(t, E, st);
  if (end + (st.tail || 0) < t.length) E.push('多餘的字：' + t.slice(end).join(' '));
  if (st.neg && t.includes('some')) E.push('否定句用 any，不用 some');
  // 不認得的字（2000 字＋人名地名）
  t.forEach(w => { if (w === ',' || /^nt\$\d+$/.test(w) || MW.includes(w) || w === 'oh' && st.clock || nameS(w)) return; (LEX2000.has(w) ? [w] : LEX2000.has(w.replace(/s$/, '')) ? [w.replace(/s$/, '')] : w.split(/[ -]/)).forEach(x => { const lem = (VF[x] && VF[x][0].v) || (NF[x] && NF[x][0].l) || x; if (!LEX2000.has(lem) && !LEX2000.has(x) && parseNum(x) === null && parseOrd(x) === null && x !== "o'clock") E.push(`不在 2000 字：${x}`); }); });
  // 問句、句尾
  const isQ = !!(st.yn || st.wh); if (isQ !== (T.end === '?') && !st.short) E.push('問句要問號、直述句要句號');
  // 時態 × 時間副詞（同一句只一個時間副詞；頻率副詞不跟 every… 一起）
  if (st.adv.length > 1) E.push('一句只能一個時間副詞');
  const ak = st.adv.map(a => ADVK[a]);
  if (ak.includes('habit') && !['simple', 'be'].includes(st.tense)) E.push('every day 這類只配現在簡單式');
  if (ak.includes('now') && !['prog', 'be'].includes(st.tense)) E.push('now 只配進行式');
  if (ak.includes('past') && st.tense !== 'past') E.push('yesterday 這類只配過去式');
  if (st.tense === 'past' && st.adv.length && !ak.includes('past') && !st.wh) E.push('過去式配錯時間');
  if (st.freq && ak.includes('habit') && st.adv.some(a => /^every/.test(a))) E.push('頻率副詞不跟 every… 一起');
  if (zh) {
    if (isQ && !/？$/.test(zh)) E.push('中文要問號');
    const zneg = /不|沒/.test(zh), eneg = !!(st.neg || t.includes('never'));
    if (zneg !== eneg && !st.short) E.push(`否定跟中文不一致`);
    const wz = whFromZh(zh); if (st.wh && wz && !wz.split('|').includes(st.wh)) E.push(`疑問詞跟中文不一致：${st.wh}（中文 ${zh}）`);
    const dz = /(\d+)\s*歲/.exec(zh); if (dz && st.nums[0] !== +dz[1]) E.push(`數字跟中文不一致：${st.nums[0]} ≠ ${dz[1]}`);
    const cz = /(?:^|[^\d])([一兩二三四五六七八九十])(?:隻|條|頭|枝|個|把|本|支|顆|輛|座|片|位|棵|朵|家|張|扇|台|杯|碗|瓶)/.exec(zh);
    const nt = t.find(x => parseNum(x) !== null), enN = nt ? parseNum(nt) : t.includes('many') ? 99 : t.some(x => x === 'a' || x === 'an') ? 1 : null;
    if (cz && enN != null && !/次/.test(zh) && ZN[cz[1]] !== enN) E.push(`數量跟中文不一致：${enN} ≠ ${cz[1]}`);
    const tz = /(\d+):(\d\d)/.exec(zh); if (tz && (!st.clock || st.clock[0] !== +tz[1] || st.clock[1] !== +tz[2])) E.push(`時間跟中文不一致：${st.clock} ≠ ${tz[0]}`);
    const dt = /(\d+) 月 (\d+) 日/.exec(zh); if (dt && (!st.date || st.date[0] + 1 !== +dt[1] || st.date[1] !== +dt[2])) E.push(`日期跟中文不一致：${st.date} ≠ ${dt[0]}`);
    if (st.date && st.date[1] > MDAYS[st.date[0]]) E.push('沒有這一天');
    const mz = /(十[一二]|[一二三四五六七八九十])月/.exec(zh), enM = st.date ? st.date[0] : st.month != null ? st.month : st.subj && st.subj.mon != null ? st.subj.mon : null;
    if (mz && !dt && enM != null && ZN[mz[1]] !== enM + 1) E.push('月份跟中文不一致');
    if (st.monthOrd != null && st.subj && st.monthOrd !== st.subj.mon + 1) E.push('月份順序錯');
    const fz = /(\d+) 樓/.exec(zh); if (fz && st.floor !== +fz[1]) E.push('樓層跟中文不一致');
    const oz = /第 (\d+) 個月/.exec(zh); if (oz && st.monthOrd !== +oz[1]) E.push('序數跟中文不一致');
    const pz = /(\d+) 元/.exec(zh); if (pz && st.price !== +pz[1]) E.push('價錢跟中文不一致');
    if (st.weather && !zh.includes(WEATHER[st.weather])) E.push(`天氣跟中文不一致：${st.weather}`);
    const yz = /星期([日一二三四五六])/.exec(zh); if (yz && st.day != null && DAYZ[st.day] !== yz[1]) E.push('星期跟中文不一致');
    const lp = st.preps.find(p => LOCP.includes(p) || p === 'between'), kz = PREPZ.filter(([k]) => zh.includes(k)).map(x => x[1]);
    if (lp && kz.length && !kz.includes(lp)) E.push(`介系詞跟中文不一致：${lp}`);
    if (st.trans === 'foot' && !/走路/.test(zh)) E.push('on foot＝走路');
    const posz = [['他們的', 'their'], ['我們的', 'our'], ['你的', 'your'], ['我的', 'my'], ['她的', 'her'], ['他的', 'his']].find(([k]) => zh.includes(k));
    const posE = t.find(x => x in POSS && x !== 'her' || x === 'her' && NF[t[t.indexOf(x) + 1]]);
    if (posz && posE && posz[1] !== posE && !/^(This|That) is/.test(en) === false) E.push(`所有格跟中文不一致：${posE}`);
    // 「是…的」沒有名詞 → 要用所有格代名詞／人名's，而且要跟中文是同一個人
    if (!st.wh && /的(嗎)?[。？]$/.test(zh) && !st.posp) E.push('中文是「…的」，英文要用 mine／hers／Amy\'s');
    if (st.posp) { const nm = /([A-Za-z]+) 的(嗎)?[。？]$/.exec(zh), want = nm ? nm[1].toLowerCase() + "'s" : Object.keys(POSSP).sort((a, b) => POSSP[b].length - POSSP[a].length).find(k => zh.includes(POSSP[k])); if (st.posp !== want) E.push(`所有格代名詞跟中文不一致：${st.posp}（要 ${want}）`); }
    const rf = /（(.+)）/.exec(zh);
    if (rf) { const R = rf[1], want = /我/.test(R) ? (/和/.test(R) ? 'us' : 'me') : /和|們|那些/.test(R) ? 'them' : /那隻/.test(R) ? 'it' : /哥|Ben|Tom/.test(R) ? 'him' : 'her'; const got = t.find(x => x in PO); if (got !== want) E.push(`代名詞跟指的人不一致：${got}（${R}）`); }
  }
  return E;
}
// 回答：yes/no 問句要簡答（代名詞、助動詞跟問句一致；肯定不縮寫）；wh 問句要完整句子、主詞代名詞跟問句一致
function checkReply(q, en, kind, cue) {
  // Let's…（提議）→ 答應只收 OK, let's do it.；拒絕要 No, let's＋另一件事（原形）
  if (/^Let's /.test(q)) {
    const m = /^(OK|No), let's (.+)\.$/.exec(en);
    if (!m || (kind === 'y') !== (m[1] === 'OK')) return ["Let's 的回答：OK, let's do it.／No, let's＋別的事"];
    if (kind === 'y') return m[2] === 'do it' ? [] : ["答應要說 OK, let's do it."];
    const E = check(`Let's ${m[2]}.`), a = { adv: [], preps: [], nums: [] }, b = { adv: [], preps: [], nums: [] };
    parseS(tokenize(q, []).toks, [], a); parseS(tokenize(`Let's ${m[2]}.`, []).toks, [], b);
    if (a.verb === b.verb) E.push("No, let's 要換一件事");
    return E;
  }
  const Eq = [], stq = { adv: [], preps: [], nums: [] }, Tq = tokenize(q, Eq); parseS(Tq.toks, Eq, stq);
  const E = check(en, { zh: /[\d一二三四五六七八九十]/.test(cue || '') && /📍|💲|🔢/.test(cue) ? cue.replace('🔢 ', '有').replace(/^💲 /, '') : '' });
  const T = tokenize(en, []), t = T.toks, st = { adv: [], preps: [], nums: [] }; parseS(t, [], st);
  const S = stq.subj, expP = stq.there ? 'there' : S ? (S.pron === 'you' ? 'i' : S.pron === 'i' ? 'you' : S.n === 'p' ? 'they' : S.p === 2 ? 'i' : S.g === 'm' ? 'he' : S.g === 'f' ? 'she' : 'it') : null;
  // 直述句 → Let's＋動詞＋受格（Amy is busy. → Let's help her.）：受格要指前一句的人
  if (!stq.yn && !stq.wh && st.imp === 'lets') { const want = { he: 'him', she: 'her', they: 'them', it: 'it' }[expP], got = t.slice(2).find(x => x in PO); if (got !== want) E.push(`受格要指前一句的人：${got}（要 ${want}）`); return E; }
  if (stq.yn) {
    if (!st.short) { E.push('Yes/No 問句要簡答'); return E; }
    if (/'(s|re|m)\.$/.test(en)) E.push('肯定簡答不縮寫');
    if ((kind === 'y') !== (st.short === 'yes') || (kind === 'n') !== !!st.neg || st.short === 'yes' && st.neg) E.push('Yes／No 跟提示不一致');
    if (st.sp !== expP) E.push(`簡答代名詞錯：${st.sp}（要 ${expP}）`);
    const qa = stq.yn, lemma = stq.there ? x => x : x => ['is', 'am', 'are'].includes(x) ? 'be' : ['was', 'were'].includes(x) ? 'was' : ['do', 'does'].includes(x) ? 'do' : x;
    if (lemma(st.saux) !== lemma(qa)) E.push(`簡答助動詞要跟問句一樣：${st.saux}／${qa}`);
    return E;
  }
  if (st.short) { E.push('Wh 問句不能用 Yes／No 回答'); return E; }
  const P = st.subj && (st.subj.pron || (st.subj.dem)) || (st.there ? 'there' : null);
  if (stq.wh === 'how many') { if (!st.there) E.push('How many…are there? → There are…'); }
  else if (S && S.dem) { const want = S.n === 'p' ? 'they' : 'it'; if (P !== want) E.push(`回答主詞要 ${want}`); }
  else if (S && P !== expP) E.push(`回答主詞代名詞錯：${P}（要 ${expP}）`);
  if (stq.tense === 'past' && st.tense !== 'past') E.push('過去的問句要過去式回答');
  if (stq.tense === 'simple' && st.tense !== 'simple') E.push('現在簡單式問句要現在簡單式回答');
  if (stq.verb && stq.verb !== 'do' && stq.wh !== 'how' && st.verb !== stq.verb) E.push('回答的動詞要跟問句一樣');
  if (stq.wh === 'how' && !['go', 'walk'].includes(st.verb)) E.push('How do you go…? 要回答交通方式');
  if (stq.wh === 'who' && !(st.pred && (st.pred.name || st.pred.cls && st.pred.cls.has('family')))) E.push('Who 要回答是誰');
  if (stq.wh === 'what' && stq.tense === 'be' && S && S.cls && S.cls.has('person') && !(st.pred && st.pred.cls && st.pred.cls.has('job'))) E.push('What is your …? 要回答職業');
  if (stq.wh === 'where' && !st.preps.length && !t.includes('to')) E.push('Where 要回答地方');
  if (stq.wh === 'whose') { const nm = /^👤 ([A-Za-z]+) 的$/.exec(cue || ''), want = nm ? nm[1].toLowerCase() + "'s" : Object.keys(POSSP).sort((a, b) => POSSP[b].length - POSSP[a].length).find(k => (cue || '').includes(POSSP[k])); if (st.posp !== want) E.push(`Whose 要用 ${want} 回答（${st.posp}）`); }
  if (cue && /^💲/.test(cue) && st.price !== +/\d+/.exec(cue)[0]) E.push('價錢跟提示不一致');
  if (cue && /^🔢/.test(cue) && st.nums[0] !== +/\d+/.exec(cue)[0]) E.push('數量跟提示不一致');
  return E;
}

// ======================= 檢查器自我測試（已知對錯的句子）=======================
const GOOD = [['My uncle is a doctor.', '我叔叔是醫生。'], ['He is an engineer.', '他是工程師。'], ['They are doctors.', '他們是醫生。'], ['Ben is an honest boy.', 'Ben是一位誠實的男孩。'],
  ['She plays the piano every day.', '她每天彈鋼琴。'], ['I play basketball after school.', '我放學後打籃球。'], ['He is swimming now.', '他現在正在游泳。'], ['We went to the zoo yesterday.', '我們昨天去動物園。'],
  ['Does she like apples?', ''], ['There are three dogs in the park.', '公園裡有三隻狗。'], ['How many dogs are there in the park?', '公園裡有幾隻狗？'], ['The cat is under the table.', '貓在桌子下面。'],
  ['It is seven thirty.', '現在是 7:30。'], ['My birthday is on May fifth.', '我的生日是 5 月 5 日。'], ['She is never late.', '她從不遲到。'], ['I usually go to school by bus.', '我通常搭公車上學。'],
  ["Don't run in the classroom.", '不要在教室裡奔跑。'], ['Please open the door.', '請打開門。'], ["Let's go home.", '我們回家吧。'], ['Help her.', '幫她（Amy）。'],
  ['I want two glasses of milk.', '我想要兩杯牛奶。'], ['How much is the cake?', '蛋糕多少錢？'], ['It is NT$50.', '它是 50 元。'], ['The party is in the morning.', '派對在早上。']];
const BAD = [['He are my brother.', ''], ['These is my book.', ''], ['I have two box.', ''], ['He is a engineer.', ''], ['She play the piano every day.', ''], ['He swims now.', ''],
  ['I go to school yesterday.', ''], ['Did you went to the park?', ''], ['The book is in the desk.', ''], ['I go always to school.', ''], ['There is two dogs.', ''],
  ['How many dog are there?', ''], ['Let\'s to go.', ''], ["Don't runs.", ''], ['He cans swim.', ''], ['She can swims.', ''], ['How many water do you need?', ''],
  ['The party is in Monday.', ''], ['I play the basketball.', ''], ['I play piano.', ''], ['It is seven o\'clock thirty.', ''], ['Help she.', ''], ['He goes to school by foot.', '他走路上學。'],
  ['I eat a bread.', ''], ['There aren\'t some trees in the park.', ''], ['It is fiveth.', ''], ['Today is May five.', ''], ['He is play basketball.', '']];
GOOD.forEach(([s, z]) => { const e = check(s, { zh: z }); ok(!e.length, `檢查器自測（對的句子被判錯）${s} → ${e.join('；')}`, 'selfgood'); });
BAD.forEach(([s, z]) => ok(check(s, { zh: z }).length > 0, `檢查器自測（錯的句子沒抓到）${s}`, 'selfbad'));
[['Is he a doctor?', 'Yes, he is.', 'y'], ['Do you like it?', 'No, I don\'t.', 'n'], ['Can she swim?', 'Yes, she can.', 'y']].forEach(([q, a, k]) => { const e = checkReply(q, a, k); ok(!e.length, `回答自測（對的被判錯）${q} ${a} → ${e.join('；')}`, 'selfrep'); });
[['Is he a doctor?', "Yes, he's.", 'y'], ['Is he a doctor?', 'Yes, he does.', 'y'], ['Is he a doctor?', 'No, he not.', 'n'], ['Did you go?', 'Yes, I do.', 'y']].forEach(([q, a, k]) => ok(checkReply(q, a, k).length > 0, `回答自測（錯的沒抓到）${q} ${a}`, 'selfrep'));

// ======================= ①② 每個模板的全部句子、每個空格 =======================
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const blankRe = w => new RegExp("(^|[^A-Za-z'])" + escRe(w) + "(?![A-Za-z'])", 'g');   // 跟 engine.js 挖空同一個規則
const LAST = 'en-g7b-u7', TENSE_AT = {};
let nS = 0, nB = 0, nR = 0;
Object.keys(G7.gen).forEach(tpl => {
  const gate = G7.UNITS[G7.GATE[tpl]].id;
  [gate, LAST].forEach(u => {
    const all = G7.gen[tpl]({ unit: u, n: 1e6 });
    ok(all.length >= 5, `${tpl}@${u} 至少 5 句（${all.length}）`);
    all.forEach(s => {
      nS++;
      const e = check(s.en, { zh: s.zh });
      ok(!e.length, `① ${tpl}：${s.en}｜${s.zh} → ${e.join('；')}`, '①' + tpl);
      ok(/[一-鿿]/.test(s.zh) && s.why && /[一-鿿]/.test(s.why), `中文、why：${s.en}`, 'zh' + tpl);
      const stt = { adv: [], preps: [], nums: [] }; parseS(tokenize(s.en, []).toks, [], stt);
      if (u === gate) { TENSE_AT[tpl] = TENSE_AT[tpl] || new Set(); TENSE_AT[tpl].add(stt.tense); }
      s.blanks.forEach(b => {
        nB++;
        const hits = (s.en.match(blankRe(b.w)) || []).length;
        ok(hits === 1, `② 空格字要剛好出現一次：${s.en}［${b.w}］`, '②once' + tpl);
        ok(b.opts.length >= 3 && b.opts[0] === b.w && new Set(b.opts).size === b.opts.length, `② 選項 ≥ 3、不重複：${s.en} ${b.opts}`, '②opts' + tpl);
        b.opts.slice(1).forEach(x => {
          const s2 = s.en.replace(new RegExp("(^|[^A-Za-z'])" + escRe(b.w) + "(?![A-Za-z'])"), (m, pre) => pre + x);
          ok(check(s2, { zh: s.zh }).length > 0, `② 干擾沒被判錯：${s2}｜${s.zh}（${tpl}）`, '②' + tpl);
        });
      });
    });
  });
});
Object.keys(G7.rep).forEach(tpl => {
  const gate = G7.UNITS[G7.GATE[tpl]].id;
  G7.rep[tpl]({ unit: LAST, n: 1e6 }).concat(G7.rep[tpl]({ unit: gate, n: 1e6 })).forEach(r => {
    nR++;
    const e = checkReply(r.q, r.en, r.kind, r.cue);
    ok(!e.length, `rep ${tpl} 正解被判錯：${r.q} → ${r.en}（${r.kind}）→ ${e.join('；')}`, 'repok' + tpl);
    ok(!check(r.q, {}).length, `rep ${tpl} 問句本身錯：${r.q} → ${check(r.q, {}).join('；')}`, 'repq' + tpl);
    ok(r.wrong.length === 3 && new Set(r.wrong).size === 3 && !r.wrong.includes(r.en), `rep ${tpl} 錯的 3 個、互不相同、不等於正解：${r.q}`, 'rep3' + tpl);
    r.wrong.forEach(w => ok(checkReply(r.q, w, r.kind, r.cue).length > 0, `rep ${tpl} 錯的沒被判錯：${r.q} → ${w}（${r.kind}，${r.cue}）`, 'repbad' + tpl));
    ok(r.key.length <= 10 && r.card.length <= 10, `rep key ≤ 10：${r.key}`);
  });
});
// 時態白名單（§6-2 第 8 條）：七上不出過去式；g7b-u6 以前不出過去式
Object.keys(TENSE_AT).forEach(tpl => { if (G7.GATE[tpl] < 13) ok(!TENSE_AT[tpl].has('past'), `${tpl}（${G7.UNITS[G7.GATE[tpl]].id}）不能出過去式`); });
// 還沒教到的單元要擋
ok((() => { try { G7.gen.pastIrr({ unit: 'en-g7a-u3' }); return false; } catch (e) { return true; } })(), '過去式模板用在七上要報錯');
ok((() => { try { G7.gen.be({ unit: 'hanlin-5-u1' }); return false; } catch (e) { return true; } })(), '非國一單元 id 要報錯');

// ======================= ③ 詞庫都在 2000 字 =======================
const DW = new Set(W.filter(w => /^moe/.test(w.src)).map(w => w.w.toLowerCase()));
const L = G7.lex, content = [];
L.V.forEach(v => content.push(v.base)); L.ADJ.forEach(a => content.push(a.w)); L.JOB.forEach(j => content.push(j.w)); L.N.forEach(n => content.push(n.w));
L.FURN.forEach(f => content.push(f.w)); L.THING.forEach(x => content.push(x.w)); L.PERSON.forEach(p => content.push(p.w)); L.FAM.forEach(f => content.push(f[0]));
L.LOC.forEach(l => l.items.forEach(it => content.push(it.w))); L.WEATHER.forEach(w => content.push(w[0])); L.TRANS.forEach(t => content.push(t[0]));
Object.values(L.OBJ).forEach(list => list.forEach(o => o.np.split(' ').forEach(x => { if (!['the', 'a', 'to'].includes(x)) content.push(x); })));
const lemma = w => { const x = w.toLowerCase(); return DW.has(x) ? x : DW.has(x.replace(/ies$/, 'y')) ? x.replace(/ies$/, 'y') : DW.has(x.replace(/s$/, '')) ? x.replace(/s$/, '') : DW.has(x.replace(/es$/, '')) ? x.replace(/es$/, '') : x; };
[...new Set(content)].forEach(w => { const x = lemma(w); ok(DW.has(x) || NAMESJS.includes(w), `③ 詞庫的字不在 DATA_WORDS（2000 字）：${w}`, '③'); });
L.NAMES.forEach(([n]) => ok(NAMESJS.includes(n), `③ 人名不在 names.js：${n}`)); L.CITY.forEach(([c]) => ok(NAMESJS.includes(c), `③ 地名不在 names.js：${c}`));
['me', 'my', 'him', 'his', 'her', 'us', 'our', 'them', 'their', 'am', 'is', 'are', 'was', 'were', 'an', 'does', 'did'].forEach(w => ok(LEX2000.has(w), `③ 功能字不在 2000 字：${w}`));

// ======================= ④ 構詞跟另寫的對照表一致 =======================
L.V.forEach(v => { const r = VT[v.base]; ok(r && r.s === v.s3 && r.i === v.ing && r.p === v.past, `④ 動詞形式跟對照表不一致：${v.base} ${v.s3} ${v.ing} ${v.past}`); });
Object.values(VT).forEach(r => ok(G7.morph.s3(r.b) === r.s && G7.morph.ing(r.b) === r.i && G7.morph.past(r.b) === r.p, `④ morph 算錯：${r.b} → ${G7.morph.s3(r.b)} ${G7.morph.ing(r.b)} ${G7.morph.past(r.b)}`));
ok(Object.keys(IRR60).length === 60, '④ 規格的不規則過去式要 60 個');   // 引擎可多收（stand→stood 只在祈使句用到）
Object.keys(IRR60).forEach(b => ok(G7.morph.IRR[b] === IRR60[b], `④ 不規則過去式不一致：${b} ${G7.morph.IRR[b]} ≠ ${IRR60[b]}`));
ok(G7.morph.DOUBLE.length === DBL.size && G7.morph.DOUBLE.every(x => DBL.has(x)), '④ 雙寫白名單不一致');
L.N.forEach(n => ok(plOf(n.w) === n.pl && G7.morph.pl(n.w) === n.pl, `④ 複數不一致：${n.w} ${n.pl}／${plOf(n.w)}／${G7.morph.pl(n.w)}`));
L.JOB.forEach(j => ok(plOf(j.w) === j.pl, `④ 職業複數：${j.w}`));
for (let n = 0; n <= 100; n++) ok(parseNum(G7.num(n)) === n, `④ 數字拼法：${n} ${G7.num(n)}`);
for (let n = 1; n <= 31; n++) ok(parseOrd(G7.ord(n)) === n, `④ 序數拼法：${n} ${G7.ord(n)}`);

// ======================= ①b be 模板語意搭配（文法對但怪的句子：Amy is an old girl.）=======================
{
  const ELDER = /grand(father|mother)/, ADULT = /\b(father|mother|uncle|aunt|parents|man|woman|teacher)\b/;
  const KID = /\b(boy|girl|students?|brother|sister|friends|Amy|Ben|Tom|Lucy|Kevin|Mia|Jack|Lily|Emma|Eric)\b|^(I|You|We|Are you|Am I|Are we)\b/;
  const ageOfS = en => ELDER.test(en) ? 'e' : / (father|mother|uncle|aunt|parents)\b/.test(en) && !ELDER.test(en) ? 'a' : KID.test(en) ? 'k' : null;
  const OK = { old: 'e', young: 'a', cute: 'k' };
  G7.gen.be({ unit: 'en-g7b-u7', n: 1e6 }).forEach(x => {
    const en = x.en, m = /\b(old|young|cute)\b/.exec(en), np = /\b(?:a|an) (\w+) (man|woman|boy|girl|student|teacher)\b/.exec(en);
    // 「a ＿ 人」：看形容詞跟後面的人；不然看主詞
    const who = np ? (np[2] === 'man' || np[2] === 'woman' ? 'ae' : np[2] === 'teacher' ? 'a' : 'k') : ageOfS(en);
    if (m && who) ok([...who].some(c => OK[m[1]].includes(c)), `①b 年紀搭配怪：${en}`, '①b');
    if (np) ok(!['happy', 'tired', 'hungry', 'busy'].includes(np[1]), `①b 一時的狀態不放進 a ＿ 人：${en}`, '①b');
    if (np && ageOfS(en.split(' is ')[0]) && ageOfS(en.split(' is ')[0]) !== 'k') ok(np[2] !== 'boy' && np[2] !== 'girl' && np[2] !== 'student', `①b 大人說成小孩：${en}`, '①b');
  });
  ok(!G7.gen.be({ unit: 'en-g7b-u7', n: 1e6 }).some(x => /^(Amy|Ben|Tom|Lucy|Kevin|Mia|Jack|Lily|Emma|Eric|The boy|The girl) is (an? )?old\b/.test(x.en)), '①b 小孩不說 old');
  G7.gen.be({ unit: 'en-g7b-u7', n: 1e6 }).forEach(x => {
    ok(!/^(?:Is )?the (boy|girl) (?:is )?(?:not )?an? (?:\w+ )?\1\b/i.test(x.en), `①b 主詞名詞又說一次：${x.en}`, '①b');
    const j = /^(?:Is )?the (?:boy|girl) (?:is )?(?:not )?an? (\w+)\W*$/i.exec(x.en);
    ok(!j || j[1] === 'student', `①b 小孩配職業：${x.en}`, '①b');
  });
}

// ======================= ①d 第 3 輪語意限制（各內容包回報的怪句）＋中文格式 =======================
{
  const all = tpl => G7.gen[tpl]({ unit: LAST, n: 1e6 }), reps = tpl => G7.rep[tpl]({ unit: LAST, n: 1e6 });
  const none = (list, re, m) => list.forEach(x => ok(!re.test(x.en || x.q + ' ' + x.en), `①d ${m}：${x.en}`, '①d' + m));
  none(all('plural'), /^These are \w+ (wives|feet|teeth|people|men|women|cities)\./, '不指著說 These are three wives');
  none(all('be'), /^(Is|Are )?(my|your) (grandfather|grandmother|parents|father|mother|uncle|aunt) (is |are )?(not )?(a )?students?\b/, '大人不是學生');
  none(all('be'), /^(Are )?(the students|my friends|your friends) (are )?(not )?(?!students)\w+s\b[.?]$/, '學生們只配 students');
  none(all('weather'), /snowy/, '台灣平地城市不下雪');
  none(all('there'), /n't any (desks|chairs|clocks|windows) in my classroom|n't any trees in the park|n't any tables in the kitchen|n't any books in the library/, '不否定一定在的東西');
  all('thereWas').forEach(x => ok(/(birds?|dogs?|child|children|flowers?) .*in the park|(milk|bread|water|apples?|eggs?) .*in the kitchen|students? .*in (my|your) classroom|students? .*in the library/.test(x.en), `①d There was 只用隔天會變的東西：${x.en}`, '①dthereWas'));
  none(all('freq').concat(all('simple'), all('s3')), /\bsleeps?\b/, 'sleep 只配進行式／last night');
  none(all('prog'), /\bseeing\b/, 'see 不用進行式');
  ['simple', 's3', 'pastIrr', 'pastReg', 'prog'].forEach(t => all(t).forEach(x => { const m = /^(?:Do |Does |Did |Is |Are )?([A-Z]\w+) and ([A-Z]\w+) (.*)$/.exec(x.en); ok(!m || !new RegExp(`\\b(${m[1]}|${m[2]})\\b`).test(m[3]), `①d 受詞不是主詞自己：${x.en}`, '①dself'); }));
  ['simple', 's3', 'freq', 'howGo'].forEach(t => none(all(t), /\b(parents|father|mother|uncle|aunt|grandfather|grandmother)\b.*(after school|to school)/, `${t} 大人不放學後／上學`));
  ['pastReg', 'pastIrr'].forEach(t => none(all(t), /(breakfast|lunch|dinner|home|sleep|slept) last week/, `${t} 每天的事不配 last week`));
  none(reps('freq'), /(three|four) times a day|(breakfast|lunch|dinner|home|school) (twice|three times|four times|once a (week|month))/, 'rep.freq 次數不合理');
  Object.keys(G7.gen).forEach(t => all(t).forEach(x => ok(!/[A-Za-z][一-鿿]|[一-鿿][A-Za-z]/.test(x.zh), `①d 中文裡英文前後要空格（${t}）：${x.zh}`, '①dsp' + t)));
  const ANI = /\b(cats?|dogs?|fish|sheep|rabbits?|birds?|monkeys?|mouse|mice|goose|geese|tigers?|lions?|bears?|elephants?|fox|foxes|deer|ox|oxen)\b/;
  ['whatThis', 'where', 'objPron'].forEach(t => all(t).forEach(x => ok(!(ANI.test(x.en) || /那隻|那些鳥/.test(x.zh)) || !/它/.test(x.zh), `①d 動物用牠：${x.en}｜${x.zh}`, '①danimal')));
  G7.rep.whatThis({ unit: LAST, n: 1e6 }).forEach(r => ok(!/、 /.test(r.cue), `①d rep.whatThis cue 多空格：${r.cue}`, '①dcue'));
  // 七上～g7b-u5 的模板干擾不放過去式（過去式 g7b-u6 才教）
  const PAST = new Set(Object.values(VT).filter(v => v.p !== v.b).map(v => v.p));
  Object.keys(G7.gen).filter(t => G7.GATE[t] < 13).forEach(t => G7.gen[t]({ unit: G7.UNITS[G7.GATE[t]].id, n: 1e6 }).forEach(x => x.blanks.forEach(b => ok(!b.opts.slice(1).some(o => PAST.has(o)), `①d ${t} 干擾不能有過去式：${x.en} ${b.opts}`, '①dpast' + t))));
  // 不規則動詞的錯誤過去式要像小孩會寫錯的（rided，不是 rideed）
  [['ride', 'rided'], ['write', 'writed'], ['make', 'maked'], ['eat', 'eated'], ['swim', 'swimmed'], ['fly', 'flied']].forEach(([b, w]) => ok(G7.morph.badPast(b) === w, `①d badPast(${b})＝${G7.morph.badPast(b)}（要 ${w}）`));
  // howGo：走路兩種說法互收
  all('howGo').filter(x => / on foot\.$| walks? to /.test(x.en)).forEach(x => ok(x.alts && x.alts.length === 1, `①d howGo 走路要有 alts：${x.en}`, '①dalts'));
}

// ======================= ①c -ed 念法（G7.ed）：另寫的對照表（過去式拼法＋念法）=======================
{
  const T = 'watched cooked washed danced walked liked helped touched talked looked stopped shopped hoped laughed kicked jumped missed finished asked wished pushed passed fixed picked packed clapped dropped kissed mopped';
  const D = 'played cleaned studied listened jogged opened closed called planned stayed enjoyed lived loved moved rained smiled turned cried carried tried worried hurried hugged climbed answered borrowed';
  const ID = 'visited wanted needed waited started painted planted ended added decided invited counted rested pointed shouted hated tasted';
  const ANS = {}; [[T, '/t/'], [D, '/d/'], [ID, '/ɪd/']].forEach(([l, a]) => l.split(' ').forEach(w => { ANS[w] = a; }));
  const all = G7.ed({ unit: 'en-g7b-u6', n: 999 });
  ok(all.length === Object.keys(ANS).length, `①c ed 題數要等於對照表（${all.length}）`);
  all.forEach(x => {
    ok(ANS[x.w] === x.a, `①c 念法或拼法錯：${x.w} ${x.a}（表：${ANS[x.w]}）`, '①c');
    ok(/^[a-z0-9]{1,10}$/.test(x.key) && /[\u4e00-\u9fff]/.test(x.why), `①c key／why 格式：${JSON.stringify(x)}`, '①c');
    ok([x.w.replace(/ed$/, ''), x.w.replace(/d$/, ''), x.w.replace(/ied$/, 'y'), x.w.replace(/(.)\1ed$/, '$1')].some(b => LEX2000.has(b)), `①c 原形不在 2000 字：${x.w}`, '①c');
  });
  ok(new Set(all.map(x => x.key)).size === all.length, '①c key 唯一');
  const d12 = G7.ed({ unit: 'en-g7b-u6' }), cnt = a => d12.filter(x => x.a === a).length;
  ok(d12.length === 12 && cnt('/t/') === 4 && cnt('/d/') === 4 && cnt('/ɪd/') === 4, '①c 預設 12 題、三種各 4');
  ok(JSON.stringify(d12) === JSON.stringify(G7.ed({ unit: 'en-g7b-u6' })), '①c 同參數兩次一樣');
  ok((() => { try { G7.ed({ unit: 'en-g7b-u5' }); return false; } catch (e) { return true; } })(), '①c g7b-u6 以前呼叫要報錯');
  ok(G7.count({ ed: d12 }).total === 12 && G7.count({ ed: d12 }).ed === 12, '①c G7.count 把 ed 算進去（每題 1）');
}

// ======================= ⑤ 同參數兩次一樣、⑥ key =======================
Object.keys(G7.gen).forEach(tpl => {
  const u = G7.UNITS[G7.GATE[tpl]].id, a = JSON.stringify(G7.gen[tpl]({ unit: u })), b = JSON.stringify(G7.gen[tpl]({ unit: u }));
  ok(a === b, `⑤ ${tpl} 兩次產生結果不一樣`);
  const s = G7.gen[tpl]({ unit: u, n: 1e6 }), keys = s.map(x => x.key);
  ok(keys.every(k => k.length <= 10), `⑥ ${tpl} key 超過 10 字元`); ok(new Set(keys).size === keys.length, `⑥ ${tpl} key 重複`);
  ok(s.filter(x => x.ask).length / s.length > 0.3 && s.filter(x => x.ask).length / s.length < 0.7, `${tpl} ask 約一半（${s.filter(x => x.ask).length}/${s.length}）`);
});
Object.keys(G7.rep).forEach(tpl => { const u = G7.UNITS[G7.GATE[tpl]].id; ok(JSON.stringify(G7.rep[tpl]({ unit: u })) === JSON.stringify(G7.rep[tpl]({ unit: u })), `⑤ rep.${tpl} 兩次不一樣`); });
ok((() => { try { G7.gen.be({ unit: 'en-g7a-u1', pre: 'toolong' }); return false; } catch (e) { return true; } })(), '⑥ pre 太長要報錯');
// ⑥ 短碼：代號彼此不互為前綴（key＝代號＋base36 索引才不會撞）；pre 跟代號撞要報錯
{
  const GC = Object.values(G7._gc), codes = GC.concat(GC.map(c => 'r' + c), GC.map(c => 'q' + c), GC.map(c => 'kr' + c), GC.map(c => 'kq' + c));
  ok(new Set(GC).size === GC.length && GC.every(c => /^[a-z][a-z]$/.test(c) && !/^[rqk]/.test(c)), '⑥ GC 代號 2 個字母、不重複、不用 r／q／k 開頭');
  ok(codes.every(a => codes.every(b => a === b || !b.startsWith(a))), '⑥ 代號（gen／rep／What 子清單／card）互不為前綴');
  ['si', 'bee', 'rx', 'k1', 'w'].forEach(p => ok((() => { try { G7.gen.be({ unit: 'en-g7a-u1', pre: p }); return false; } catch (e) { return true; } })(), `⑥ pre '${p}' 跟代號撞／格式不對要報錯`));
}

// ======================= ⑧ key 快照（真資料 15 單元）：既有 key→句子永遠不變、候選清單只能接在尾端 =======================
// test/fixtures/j1-english-keys.json：keys＝各單元實際用到的模板 key → 英文句（rep 是「問 → 答」、ed 是過去式）；lists＝每個（單元, 代號）候選清單 [長度, 前 N 句雜湊]
// 只准「加」：node test/j1-english-gen.test.js --update-keys 會補新 key、拉長清單長度；既有對應變了一律拒寫、測試失敗
{
  const FX = path.join(root, 'test', 'fixtures', 'j1-english-keys.json'), UPD = process.argv.includes('--update-keys');
  const c2 = {}; c2.window = c2; vm.createContext(c2);
  ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
    'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen']
    .forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), c2, { filename: n + '.js' }));
  const R = c2.window.G7, CAND = R._cand, CL = R._candL, hh = a => R._hash(a.join('\n'));
  const cur = { keys: {}, lists: {} };
  R.units().forEach(u => {
    const m = cur.keys[u.id] = {};
    (u.sents || []).concat(u.replies || [], u.ed || []).forEach(x => { const t = CAND[u.id] && CAND[u.id][x.key]; if (t != null && (R.isTpl(x) || (u.ed || []).includes(x))) m[x.key] = t; });
    cur.lists[u.id] = {}; Object.keys(CL[u.id] || {}).sort().forEach(c => { cur.lists[u.id][c] = [CL[u.id][c].length, hh(CL[u.id][c])]; });
  });
  const old = fs.existsSync(FX) ? JSON.parse(fs.readFileSync(FX, 'utf8')) : null, bad = [];
  if (old) {
    Object.keys(old.keys).forEach(id => Object.keys(old.keys[id]).forEach(k => {
      const t = CAND[id] && CAND[id][k];   // 不在這次選中也要查：候選清單裡同一個 key 必須還是同一句
      if (t !== old.keys[id][k]) bad.push(`${id} ${k}：快照「${old.keys[id][k]}」→ 現在「${t == null ? '（沒有這個 key）' : t}」`);
    }));
    Object.keys(old.lists).forEach(id => Object.keys(old.lists[id]).forEach(c => {
      const [n, h] = old.lists[id][c], L = CL[id] && CL[id][c];
      if (!L || L.length < n || hh(L.slice(0, n)) !== h) bad.push(`${id} 代號 ${c}：候選清單前 ${n} 句變了（${L ? `現在 ${L.length} 句` : '整串不見'}）→ 新候選只能接在尾端`);
    }));
  }
  ok(!!old || UPD, `⑧ 缺快照 ${path.relative(root, FX)}（第一次用 --update-keys 產生）`);
  ok(!bad.length, `⑧ key 快照對不上 ${bad.length} 筆：${bad.slice(0, 5).join('／')}`);
  const nK = Object.values(cur.keys).reduce((a, m) => a + Object.keys(m).length, 0), nOld = old ? Object.values(old.keys).reduce((a, m) => a + Object.keys(m).length, 0) : 0;
  ok(nK >= 1000, `⑧ 真資料模板 key ${nK} 個（應 ≥ 1,000，太少代表沒載到單元）`);
  if (UPD && !bad.length) {
    const out = { _: '國一英文模板 key 快照（EN1）。只准加不准改：node test/j1-english-gen.test.js --update-keys', keys: {}, lists: {} };
    Object.keys(cur.keys).forEach(id => { out.keys[id] = Object.assign({}, old && old.keys[id], cur.keys[id]); });
    Object.keys(cur.lists).forEach(id => { out.lists[id] = Object.assign({}, old && old.lists[id], cur.lists[id]); });
    fs.mkdirSync(path.dirname(FX), { recursive: true }); fs.writeFileSync(FX, JSON.stringify(out, null, 1) + '\n', 'utf8');
    console.log(`⑧ 已寫入快照：key ${nOld} → ${Object.values(out.keys).reduce((a, m) => a + Object.keys(m).length, 0)}`);
  } else if (old && nK > nOld) console.log(`⑧ 提醒：有 ${nK - nOld} 個新 key 不在快照，確認後跑 --update-keys 補進去`);
}

// ======================= ⑦ 範例單元（data/TEXTBOOK_G7_FORMAT.md）：掛接、tb 標記、題數 =======================
const doc = fs.readFileSync(path.join(root, 'data', 'TEXTBOOK_G7_FORMAT.md'), 'utf8');
const blocks = [...doc.matchAll(/<!-- sample:(\w[\w-]*) -->\s*```js\n([\s\S]*?)```/g)];
ok(blocks.length === 2, `⑦ 格式文件要有 2 段範例程式（words、unit），找到 ${blocks.length}`);
blocks.forEach(m => vm.runInContext(m[2], ctx, { filename: 'TEXTBOOK_G7_FORMAT.md#' + m[1] }));
ok(G7.errors.length === 0, `⑦ G7.words 有找不到的字：${G7.errors.join('、')}`);
const TB = ctx.window.DATA_TEXTBOOK, U1 = TB.find(u => u.id === 'en-g7a-u1');
ok(TB.length === TB5 + 1 && U1 && U1.book === '七上' && U1.versions.ny === 'L2', '⑦ G7.unit 接在 DATA_TEXTBOOK 後面、補 book／versions');
const E5 = new KE.Engine({ words: W, phrases: ctx.window.DATA_PHRASES, roots: ctx.window.DATA_ROOTS, grammar: ctx.window.DATA_GRAMMAR, patterns: ctx.window.DATA_PATTERNS, textbook: TB });
const newWords = U1.groups.flatMap(g => g.words).sort(), got = E5.tbItems('en-g7a-u1').words.map(KE.wordKey).sort();
ok(JSON.stringify(got) === JSON.stringify(newWords), `⑦ tbItems(u1).words 要剛好是新字：多 ${got.filter(x => !newWords.includes(x))}、少 ${newWords.filter(x => !got.includes(x))}`);
ok(W.filter(w => (w.tb7r || []).includes('en-g7a-u1')).length === U1.review.length && !got.some(k => U1.review.includes(k)), '⑦ 國小複習只補 tb7r、不算新字');
const ids = E5.meta.filter(m => m.id.startsWith('tb:en-g7a-u1:')).map(m => m.id);
ok(new Set(ids).size === ids.length && ids.every(id => /^tb:en-g7a-u1:/.test(id)), '⑦ 題目 id 唯一、以 tb:<單元> 開頭');
const C1 = G7.count(U1);
ok(C1.total === ids.length, `⑦ G7.count 跟 engine 實際題數一致（${C1.total} vs ${ids.length}）`);
{ // x.v（只出列在裡面的 sp／ask）：G7.count 跟 engine 一致；v:[] 少 sp＋ask、v:['sp'] 少 ask、v:['ask'] 少 sp
  const A = U1.sents.filter(s => s.ask).slice(0, 3), V = [[], ['sp'], ['ask']];
  const Uv = Object.assign({}, U1, { sents: U1.sents.map(s => A.includes(s) ? Object.assign({}, s, { v: V[A.indexOf(s)] }) : s) });
  const Ev = new KE.Engine({ words: W, phrases: ctx.window.DATA_PHRASES, roots: ctx.window.DATA_ROOTS, grammar: ctx.window.DATA_GRAMMAR, patterns: ctx.window.DATA_PATTERNS, textbook: TB.map(u => u === U1 ? Uv : u) });
  const nv = Ev.meta.filter(m => m.id.startsWith('tb:en-g7a-u1:')).length, Cv = G7.count(Uv);
  ok(A.length === 3 && Cv.total === nv && Cv.total === C1.total - 4 && Cv.sp === C1.sp - 2 && Cv.ask === C1.ask - 2, `⑦ x.v：G7.count ${Cv.total}（sp ${Cv.sp}、ask ${Cv.ask}）＝ engine ${nv}＝原本 ${C1.total} − 4`);
}
ok(C1.total >= 599 * 0.85 && C1.total <= 599 * 1.15, `⑦ 範例單元題數在規格 §10-2 的 599 ±15%（${C1.total}）`);
ok(E5.tbPractice('en-g7a-u1').length >= 12 && E5.tbExam('en-g7a-u1').length >= 1, '⑦ 練習一輪、單元測驗組得起來');
// 範例單元裡人工寫的句子也過檢查器
U1.sents.forEach(s => ok(!check(s.en, { zh: s.zh }).length, `⑦ 範例單元句子：${s.en} → ${check(s.en, { zh: s.zh }).join('；')}`, '⑦sent'));
U1.sents.forEach(s => (s.blanks || []).forEach(b => b.opts.slice(1).forEach(x => ok(check(s.en.replace(new RegExp("(^|[^A-Za-z'])" + escRe(b.w) + "(?![A-Za-z'])"), (m, pre) => pre + x), { zh: s.zh }).length > 0, `⑦ 範例單元干擾沒被判錯：${s.en}［${x}］`, '⑦blank'))));
const T = G7.total(); ok(T.ok && T.limit === 13000 && T.total === C1.total, `題數上限 13,000 統計（${T.total}）`);
ok((() => { try { G7.unit({ id: 'en-g7a-u1' }); return false; } catch (e) { return true; } })(), '同一單元重複登記要報錯');

console.log(`\n國一英文模板：${Object.keys(G7.gen).length} 個 gen、${Object.keys(G7.rep).length} 個 rep；檢查 ${nS} 句、${nB} 個空格、${nR} 個回答；範例單元 ${C1.total} 題（${JSON.stringify(C1)}）`);
console.log(`${fail ? '✗' : '✓'} j1-english-gen：${pass} 通過、${fail} 失敗`);
process.exit(fail ? 1 : 0);
