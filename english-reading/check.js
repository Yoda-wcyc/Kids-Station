#!/usr/bin/env node
/* english-reading/check.js — 英文閱讀測驗的題目檢查工具（CONTRACT.md §7）。
   用法（在網站根目錄或任何地方）：
     node english-reading/check.js            檢查 english-reading/data/ 全部檔案；有錯列出來、exit 1
     node english-reading/check.js a3         只看作者 3 的檔（data/a3.js）；撞文仍然跟全部的篇比（別的檔還沒改寫、字數不對也不影響這個結果；j1～j6 一樣）
     node english-reading/check.js --final    交稿檢查：另外要求每位作者 38 篇都到齊、每種文體至少 3 篇、全部 200 篇
     node english-reading/check.js --words    另外列出每篇的表外字（含已註解的），給作者自己看
     node english-reading/check.js j1 j2 j3   國一 j 級（2026-12-03）：j1～j3 還沒交的檔只列「即將推出」，不算錯
     node english-reading/check.js j4 j5 j6   國二 j 級（2026-12-03，G8_ENGLISH_SPEC §8）：同上
   檢查：格式、id 唯一、id 在作者自己的篇號範圍、主題在作者自己的主題範圍、字數、句長、一個字串一句、表外字 ≤ 3 而且都有中文註解、
         專有名詞要在名單裡、每題四個不重複的選項、正解索引、解說（中文）、答案依據 ev 找得到而且只對到一句、題型規則與配比、篇與篇撞文／過度相似。
   字表：易＝站上 lv1～lv2 單字＋基本功能詞；中＝再加 lv3；難＝再加教育部 2000 字＋CEFR-J A1～A2（最高 A2，不收 B1 以上）。變化形（複數、時態、比較級、-ly）自動認。
   國一 j 級（SPEC §8）：字表以教育部 2000 字為準（＋CEFR-J A1～A2＋基本功能詞，不看站上 lv）、表外字 ≤ 4、字數依學期（七上 200～320、七下 280～440；2026-12-22 加長一倍）、每句 ≤ 22 字、4～5 題、
         j001～j045 不能用過去式、題型配比 JMIX、圖表類文體（notice／schedule／table／letter／ad）≥ 1/4。
   國二 j 級（G8_ENGLISH_SPEC §8，j061～j120）：字表同國一、表外字 ≤ 5、字數八上 320～480／八下 360～560、每句 ≤ 25 字、每篇 5 題、題型配比 JMIX8、
         圖表類（notice／schedule／table／ad）≥ 1/3；不准完成式、被動（不規則過去分詞擋、-ed 只提醒）；八上 j061～j090 另外不准附加問句、比較級、最高級。 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const HERE = __dirname, SITE = path.resolve(HERE, '..'), DATA = path.join(HERE, 'data');
const ER = require(path.join(HERE, 'reading-core.js'));
const GC = require(path.join(SITE, 'gept', 'gept-core.js'));   // 斷字 tokens()、變化形 stems() 跟英檢同一套
const VOC = Object.assign({}, require(path.join(SITE, 'gept', 'vocab', 'moe2000.js')), require(path.join(SITE, 'gept', 'vocab', 'cefrj.js')), require(path.join(SITE, 'gept', 'vocab', 'names.js')));

// ---------- 分工：每位作者的檔案、篇號、主題（CONTRACT.md §8；改這裡要同步改 CONTRACT） ----------
const OWN = {
  s0: { who: '樣本', e: [1, 4], m: [1, 3], h: [1, 3], topics: null },
  a1: { who: '作者 1', e: [5, 20], m: [4, 16], h: [4, 12], topics: ['school', 'friend', 'library', 'club'] },
  a2: { who: '作者 2', e: [21, 35], m: [17, 30], h: [13, 21], topics: ['animal', 'plant', 'weather', 'ocean'] },
  a3: { who: '作者 3', e: [36, 50], m: [31, 44], h: [22, 30], topics: ['festival', 'food', 'family', 'home'] },
  a4: { who: '作者 4', e: [51, 65], m: [45, 57], h: [31, 40], topics: ['sport', 'hobby', 'health', 'art'] },
  a5: { who: '作者 5', e: [66, 80], m: [58, 70], h: [41, 50], topics: ['science', 'taiwan', 'travel', 'shopping'] },
  // 國一 j 級（2026-12-03，G7_ENGLISH_SPEC §11）：j0 樣本；j1～j3 三位作者，還沒交（opt）＝頁面顯示即將推出、檢查不算錯
  j0: { who: '國一樣本', j: [0, 0], topics: null },
  j1: { who: '國一作者 1', j: [1, 20], topics: null, opt: true },
  j2: { who: '國一作者 2', j: [21, 40], topics: null, opt: true },
  j3: { who: '國一作者 3', j: [41, 60], topics: null, opt: true },
  // 國二 j 級（2026-12-03，G8_ENGLISH_SPEC §8）：八上 j061～j090、八下 j091～j120；三位作者各 20 篇
  j4: { who: '國二作者 1', j: [61, 80], topics: null, opt: true },
  j5: { who: '國二作者 2', j: [81, 100], topics: null, opt: true },
  j6: { who: '國二作者 3', j: [101, 120], topics: null, opt: true }
};
const RANGE_KEYS = { e: '易', m: '中', h: '難', j: '國中' };
const rangeText = o => Object.keys(RANGE_KEYS).filter(k => o[k]).map(k => RANGE_KEYS[k] + ' ' + k + o[k].join('～')).join('、');
const quotaOf = o => Object.keys(RANGE_KEYS).reduce((n, k) => n + (o[k] ? o[k][1] - o[k][0] + 1 : 0), 0);
const TOPICS = { school: '學校', friend: '朋友', library: '圖書館', club: '社團才藝', animal: '動物', plant: '植物', weather: '天氣季節', ocean: '海洋環境', festival: '節日', food: '食物', family: '家人', home: '家裡生活',
  sport: '運動', hobby: '嗜好', health: '健康身體', art: '音樂美術', science: '科學小知識', taiwan: '台灣在地', travel: '交通旅行', shopping: '購物金錢',
  exam: '段考讀書', routine: '作息補習', phone: '手機網路', trip: '校外教學', chores: '家庭責任', env: '環保',
  career: '職涯體驗', safety: '防災安全', gender: '性別平等' };   // 最後兩列給 j 級（國中生活；career 起是國二加的），j 級上面的也都能用
// e／m／h 只用原本 8 種文體（--final 每種 ≥ 3 篇）；j 級另外可以用 table、ad
const BASE_GENRES = ['story', 'diary', 'letter', 'notice', 'dialogue', 'schedule', 'info', 'howto'];
const J_GENRES = ['notice', 'schedule', 'table', 'letter', 'ad', 'story', 'info', 'dialogue', 'diary'];   // --final：j 檔每種 ≥ 1 篇
const CHART = ['notice', 'schedule', 'table', 'letter', 'ad'];   // 會考常見的圖表題，國一 j 級 ≥ 1/4
const CHART8 = ['notice', 'schedule', 'table', 'ad'];   // 國二 ≥ 1/3（G8 SPEC §8 不算 letter）
// j 級題型配比（SPEC §8-2，比國小版推論多）；JMIX8＝國二（G8 SPEC §8）
const JMIX = { main: [15, 25], detail: [30, 40], infer: [20, 30], vocab: [10, 15], ref: [5, 15] };
const JMIX8 = { main: [15, 20], detail: [30, 35], infer: [25, 30], vocab: [10, 15], ref: [5, 15] };
const jNum = id => { const m = ER.ID_RE.exec(id || ''); return m && m[1] === 'j' ? +m[2] : -1; };
const isG8 = a => jNum(a && a.id) > 60;
// 過去式（j001～j045 不准）：一定是過去式的字；規則動詞 -ed 判不準（closed、tired 是形容詞）→ 只提醒
const PAST_RE = /\b(?:(?:was|were|did)(?:n't)?|had|went|came|saw|ate|got|took|bought|gave|told|said|thought|knew|met|ran|sat|wrote|drove|rode|swam|sang|drank|spoke|began|brought|caught|taught|flew|forgot|heard|kept|paid|sent|slept|spent|wore|woke|became|chose|fell|held|drew|threw|felt|found|grew|understood|stood)\b(?!')/i;
const BE_LIKE = ['am', 'is', 'are', 'be', 'get', 'gets', 'feel', 'feels', 'look', 'looks', 'seem', 'seems', 'very', 'so', 'not'];
// 題型配比（全部題目的百分比範圍；一個檔 ≥ 30 題才檢查）
const MIX = { main: [15, 25], detail: [30, 45], infer: [10, 25], vocab: [10, 20], ref: [10, 20] };
const PRON = ['it', 'its', 'they', 'them', 'their', 'he', 'him', 'his', 'she', 'her', 'we', 'us', 'our', 'this', 'that', 'these', 'those', 'there', 'one'];
// 每一級都可以用的基本功能詞（代名詞、冠詞、介系詞、連接詞、助動詞、數字）
const FUNC = ('a an the this that these those i you he she it we they me him her us them my your his its our their mine yours ours theirs myself yourself himself herself itself ourselves themselves ' +
  'and or but so because if when than then as at by for from in into of off on onto out over to up down with without about after before under above near between behind around through during until since ' +
  'be am is are was were been being do does did done have has had will would can could may might must shall should not no yes there here who what where why how which whose ' +
  'all any some every each other another much many more most very too also just only both either neither nor own same such ' +
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand ' +
  'first second third last next ok okay mr mrs ms dr am pm dad').split(' ');   // dad：教育部表只收 father／daddy，孩子文章一定會用
// 題目、選項另外可以用的字（題目說法，不算文章用字）
const QWORDS = 'paragraph mainly main idea probably true false according sentence line word mean means story article passage notice letter email title best describe writer text information refer refers diary schedule dialogue table step steps reason most ad'.split(' ');

function addWords(S, s) { String(s).replace(/\(([^)]*)\)/g, ',$1').split(/[,\/]/).forEach(w => w.split(/[\s-]+/).map(t => t.replace(/[^A-Za-z']/g, '').toLowerCase()).filter(Boolean).forEach(t => { S[t] = 1; if (/[^s]s$/.test(t) && t.length > 3) S[t.slice(0, -1)] = 1; })); }
function siteWords() { const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx.window); ['', '-2', '-3', '-4', '-5', '-6', '-7', '-8'].forEach(f => { const p = path.join(SITE, 'data', 'words' + f + '.js'); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx.window); }); return ctx.window.DATA_WORDS || []; }
let LEX = null;
function lexicons() {
  if (LEX) return LEX;
  const W = siteWords(), base = {}; FUNC.forEach(w => { base[w] = 1; }); GC.lexOf('e', {}) && Object.keys(GC.lexOf('e', {})).forEach(w => { base[w] = 1; });   // gept-core 的 ALWAYS（oh、wow、序數…）
  const L1 = Object.assign({}, base); W.filter(w => w.lv <= 2).forEach(w => addWords(L1, w.w));
  const L2 = Object.assign({}, L1); W.filter(w => w.lv === 3).forEach(w => addWords(L2, w.w));
  const L3 = Object.assign({}, L2); (VOC.moe.t1 || []).concat(VOC.moe.t2 || [], VOC.cefrj.A1 || [], VOC.cefrj.A2 || []).forEach(s => addWords(L3, s));   // 國中＝教育部 2000＋CEFR-J A2 以下
  const L4 = Object.assign({}, base); (VOC.moe.t1 || []).concat(VOC.moe.t2 || [], VOC.cefrj.A1 || [], VOC.cefrj.A2 || []).forEach(s => addWords(L4, s));   // 國一 j：以教育部 2000 字為準（不看站上 lv）
  const names = {}; (VOC.names || []).forEach(n => GC.tokens(n).forEach(t => { names[t.w] = 1; }));
  const q = {}; QWORDS.forEach(w => { q[w] = 1; });
  LEX = { 1: L1, 2: L2, 3: L3, 4: L4, names, q };
  return LEX;
}
const inLex = (S, k) => GC.stems(k, 'e').some(s => S[s]);
const CJK = /[㐀-鿿]/, cjkN = s => (String(s).match(/[㐀-鿿]/g) || []).length;
const str = x => typeof x === 'string' && x.trim().length > 0;
const normOpt = s => String(s).toLowerCase().replace(/[^a-z0-9㐀-鿿]+/g, ' ').trim();
const ownerOf = id => { const m = ER.ID_RE.exec(id || ''); if (!m) return null; const n = +m[2]; return Object.keys(OWN).find(k => OWN[k][m[1]] && n >= OWN[k][m[1]][0] && n <= OWN[k][m[1]][1]) || null; };
const hasWord = (text, w) => new RegExp('(^|[^A-Za-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^A-Za-z]|$)', 'i').test(text);

// 表外字：回傳 {off:{小寫:[原字]}, unglossed:[…], names:[…], unknownNames:[…]}
function vocabOf(art, extraText) {
  const X = lexicons(), S = X[art.lv] || X[1], gl = Object.keys(art.gloss || {}).map(k => k.toLowerCase()), nm = {}, out = { off: {}, unglossed: {}, usedNames: {}, unknownNames: {}, qOff: {} };
  (art.names || []).forEach(n => GC.tokens(n).forEach(t => { nm[t.w] = 1; }));
  (art.body || []).forEach(b => { if (b && b.who) GC.tokens(b.who).forEach(t => { if (!X.names[t.w] && !nm[t.w] && !inLex(S, t.k)) out.unknownNames[t.w] = 1; else out.usedNames[t.w] = 1; }); });
  const look = (text, isQ) => GC.tokens(text).forEach(t => {
    if (inLex(S, t.k) || (isQ && X.q[t.k])) return;
    if (/^[A-Z]/.test(t.w) && (X.names[t.w] || nm[t.w])) { out.usedNames[t.w] = 1; return; }
    const g = gl.find(k => k === t.k || GC.stems(t.k, 'e').indexOf(k) >= 0);
    if (g) { out.off[g] = 1; return; }
    (isQ ? out.qOff : out.unglossed)[t.k] = 1;   // 大寫開頭（句首、標題）也一樣：不是名單裡的專有名詞就算表外字
  });
  look(art.title || '', false); ER.units(art).forEach(u => look(u.t, false));
  (art.qs || []).forEach(q => { look(q.q || '', true); (q.opts || []).forEach(o => look(o, true)); });
  if (extraText) look(extraText, false);
  return out;
}

function checkArt(art, own) {
  const E = [], W = [], id = art && art.id || '?', add = m => E.push(id + '：' + m);
  if (!art || typeof art !== 'object') return { E: ['不是物件'], W };
  const m = ER.ID_RE.exec(art.id || '');
  if (!m) add('id 要像 e001（易）、m001（中）、h001（難）、j001（國一）');
  const L = ER.LV[art.lv]; if (!L) { add('lv 要是 1（易）、2（中）、3（難）、4（國一）'); return { E, W }; }
  if (m && ER.lvOf(art.id) !== art.lv) add('id 開頭字母跟 lv 不一樣（e＝1、m＝2、h＝3、j＝4）');
  if (own && ownerOf(art.id) !== own) add('這個篇號不是這個檔的（' + OWN[own].who + '的範圍：' + rangeText(OWN[own]) + '）');
  const J = art.lv === 4, T = J ? ER.jTerm(art.id) : null, glMax = (T && T.gl) || L.gl || 3, sl = (T && T.sl) || L.sl, nq = (T && T.q) || L.q;
  const nm = T ? (T.g === 'J2' ? '國二' : '國一') + T.name : L.name;
  const genres = J ? J_GENRES.concat('howto') : BASE_GENRES;
  if (genres.indexOf(art.genre) < 0) add('genre 只能用：' + genres.join(', '));
  if (!TOPICS[art.topic]) add('topic 只能用：' + Object.keys(TOPICS).join(', '));
  else if (own && OWN[own].topics && OWN[own].topics.indexOf(art.topic) < 0) add('topic「' + art.topic + '」不是' + OWN[own].who + '的主題（' + OWN[own].topics.join(', ') + '）');
  if (!str(art.title) || ER.wordsOf(art.title) > 8 || CJK.test(art.title)) add('title 要是英文、1～8 個字');
  if (!str(art.zh) || !CJK.test(art.zh)) add('zh（中文標題）要寫');
  if (art.names != null && (!Array.isArray(art.names) || art.names.length > 6 || !art.names.every(str))) add('names 要是字串陣列、最多 6 個');
  const gl = art.gloss || {};
  if (typeof gl !== 'object' || Array.isArray(gl)) add('gloss 要是 {英文字: 中文}');
  else {
    if (Object.keys(gl).length > glMax) add('gloss 最多 ' + glMax + ' 個字');
    Object.keys(gl).forEach(k => {
      if (!/^[a-z][a-z'-]*$/i.test(k)) add('gloss 的 key 要是一個英文字：' + k);
      if (!str(gl[k]) || !CJK.test(gl[k]) || gl[k].length > 12) add('gloss「' + k + '」的中文要寫、最多 12 個字');
      if (!ER.units(art).some(u => hasWord(u.t, k))) add('gloss「' + k + '」要照文章裡出現的樣子寫（文章裡找不到這個字）');
    });
  }
  // body
  if (!Array.isArray(art.body) || !art.body.length) { add('body 是空的'); return { E, W }; }
  art.body.forEach((b, i) => {
    const w = 'body[' + i + '] ';
    if (Array.isArray(b)) { if (!b.length || !b.every(str)) add(w + '一段要是句子字串陣列'); }
    else if (b && b.who != null) { if (!str(b.who) || !Array.isArray(b.s) || !b.s.length || !b.s.every(str)) add(w + '對話要寫成 {who:"Amy", s:["句子", …]}'); }
    else if (b && b.h != null) { if (!str(b.h)) add(w + '標題 h 空白'); }
    else if (b && b.table != null) { const t = b.table; if (!Array.isArray(t) || t.length < 3 || !t.every(r => Array.isArray(r) && r.length === t[0].length && r.length >= 2 && r.every(c => str(String(c))))) add(w + 'table 要是 [[表頭…], [列…], …]，至少 2 列資料、每列格數一樣'); }
    else add(w + '不認得的區塊（只能用：句子陣列、{who,s}、{h}、{table}）');
  });
  const us = ER.units(art), wc = ER.wordCount(art);
  const lim = T || L;
  if (wc < lim.min || wc > lim.max) add('字數 ' + wc + '，' + nm + '要 ' + lim.min + '～' + lim.max + ' 字');
  us.forEach(u => {
    if (u.k !== 's') return;
    if (CJK.test(u.t)) add('文章裡不能有中文：' + u.t);
    const n = ER.wordsOf(u.t); if (n > sl) add('句子太長（' + n + ' 字，' + nm + '最多 ' + sl + ' 字）：' + u.t);
    if (!/[.!?]["')’”]?$/.test(u.t.trim())) add('句子要用 . ! ? 結尾（一個字串一句）：' + u.t);
    if (/[a-z0-9][.!?]["')’”]?\s+["“‘(]?[A-Z]/.test(u.t.replace(/\b(Mr|Mrs|Ms|Dr|St)\.\s/g, '$1 ').replace(/\b([ap])\.m\.\s/gi, '$1m '))) add('一個字串只能放一句（拆成兩個字串，答案依據才標得準）：' + u.t);
  });
  // 用字
  const V = vocabOf(art), offN = Object.keys(V.off).length + Object.keys(V.unglossed).length;
  if (Object.keys(V.unglossed).length) add('字表外的字要加中文註解 gloss（或換成字表裡的字；人名、地名寫進 names）：' + Object.keys(V.unglossed).join(', '));
  if (offN > glMax) add('字表外的字 ' + offN + ' 個，最多 ' + glMax + ' 個：' + Object.keys(V.off).concat(Object.keys(V.unglossed)).join(', '));
  if (Object.keys(V.qOff).length) add('題目或選項用了字表外的字（題目不能有新字）：' + Object.keys(V.qOff).join(', '));
  if (Object.keys(V.unknownNames).length) add('專有名詞不在名單裡，要寫進 names：' + Object.keys(V.unknownNames).join(', '));
  Object.keys(gl).forEach(k => { if (!V.off[k.toLowerCase()]) W.push(id + '：gloss「' + k + '」本來就在字表裡，可以不用註解'); });
  // 題目
  const qs = art.qs; if (!Array.isArray(qs)) { add('沒有 qs'); return { E, W, V }; }
  if (qs.length < nq[0] || qs.length > nq[1]) add('題數 ' + qs.length + '，' + nm + '要 ' + (nq[0] === nq[1] ? nq[0] : nq.join('～')) + ' 題');
  const cnt = {}, whys = {};
  qs.forEach((q, i) => {
    const w = 'qs[' + i + '] ';
    if (q.id !== 'q' + (i + 1)) add(w + 'id 要照順序 q1、q2…');
    if (!ER.KINDS[q.k]) { add(w + 'k（題型）只能用：' + Object.keys(ER.KINDS).join(', ')); return; }
    cnt[q.k] = (cnt[q.k] || 0) + 1;
    if (!str(q.q) || CJK.test(q.q) || !/[?:.]$/.test(q.q.trim())) add(w + '題目 q 要是英文，用 ? 或 : 結尾');
    if (!Array.isArray(q.opts) || q.opts.length !== 4 || !q.opts.every(o => str(String(o)))) add(w + '要剛好 4 個選項');
    else {
      if (new Set(q.opts.map(normOpt)).size !== 4) add(w + '選項不能重複');
      const zh = q.opts.filter(o => CJK.test(o)).length; if (zh && zh !== 4) add(w + '選項要全部英文或全部中文');
    }
    if (!(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3)) add(w + 'a（正解）要是 0～3');
    if (!str(q.why) || cjkN(q.why) < 6 || q.why.length > 150) add(w + 'why（中文解說）要寫，6～150 字');
    else if (whys[q.why]) add(w + '解說跟別題一樣'); else whys[q.why] = 1;
    if (!Array.isArray(q.ev) || q.ev.length < 1 || q.ev.length > 2 || !q.ev.every(str)) { add(w + 'ev（答案依據）要 1～2 段原文'); return; }
    const hit = ER.evUnits(art, q);
    hit.forEach((h, j) => { if (h < 0) add(w + 'ev「' + q.ev[j] + '」在文章裡要剛好對到一句（照原文抄一段，大小寫、標點都一樣）'); });
    const evText = hit.filter(h => h >= 0).map(h => us[h].t).join(' ');
    if (q.k === 'ref') {
      const m2 = /["“']([A-Za-z]+)["”']/.exec(q.q || ''), p = m2 && m2[1].toLowerCase();
      if (!p || PRON.indexOf(p) < 0) add(w + '指代題的題目要用引號標出代名詞，例如 What does "it" mean?（可用：' + PRON.join(', ') + '）');
      else if (!hasWord(evText, p)) add(w + '指代題的 ev 要是有「' + p + '」的那一句');
    }
    if (q.k === 'vocab') {
      const m3 = /["“']([A-Za-z][A-Za-z' -]*)["”']/.exec(q.q || ''), v = m3 && m3[1];
      if (!v) add(w + '字義題的題目要用引號標出那個字，例如 What does "busy" mean here?');
      else if (!hasWord(evText, v)) add(w + '字義題的 ev 要是有「' + v + '」的那一句');
    }
  });
  if (!cnt.detail) add('每篇至少 1 題細節題（detail）');
  Object.keys(cnt).forEach(k => { if (cnt[k] > 2) add('同一種題型最多 2 題（' + k + ' 有 ' + cnt[k] + ' 題）'); });
  if (art.lv === 1 && (cnt.infer || 0) > 1) add('易的推論題最多 1 題');
  if (art.lv >= 3 && !(cnt.main || cnt.infer)) add(L.name + '要有主旨或推論題');
  if (J && m && +m[2] <= 45) pastErr(art, add, W);
  if (J && m && +m[2] > 60) g8Err(art, +m[2], add, W);
  return { E, W, V };
}
const textsOf = art => [art.title || ''].concat(ER.units(art).map(u => u.t), ...(art.qs || []).map(q => [q.q || ''].concat(q.opts || []))).map(t => String(t).replace(/’/g, "'"));

// j001～j045 還沒教過去式（七下 u6 才教）：文章、標題、題目、選項都不能有；規則動詞 -ed 只提醒
function pastErr(art, add, W) {
  const texts = textsOf(art);
  const hit = texts.map(t => (PAST_RE.exec(t) || [])[0]).filter(Boolean);
  if (hit.length) add('j001～j045 還不能用過去式（七下 u6 才教，j046 起才可以）：' + [...new Set(hit.map(h => h.toLowerCase()))].join(', '));
  const L4 = lexicons()[4], ed = new Set();
  texts.forEach(t => { const ws = GC.tokens(t); ws.forEach((x, i) => { if (/..ed$/.test(x.k) && !L4[x.k] && !(i && BE_LIKE.indexOf(ws[i - 1].k) >= 0) && GC.stems(x.k, 'e').some(s => s !== x.k && L4[s])) ed.add(x.k); }); });
  if (ed.size) W.push(art.id + '：可能用了過去式（j001～j045 不行；是形容詞就不用改）：' + [...ed].join(', '));
}
// 國二 j061～j120（G8 SPEC §8、brief §2）：國三才教的完成式、被動全部不准；八上 j061～j090 還沒教附加問句（八下 u6）、比較級（八下 u1）、最高級（八下 u2）
// 不規則過去分詞判得準 → 錯；規則動詞 -ed 會撞形容詞（closed、fried rice）→ 只提醒；關係子句 who／which 會撞「題目, which…」→ 只提醒（只看文章）
const PP = 'been gone done seen eaten taken given written spoken broken chosen driven ridden known grown thrown flown drawn forgotten gotten fallen hidden bitten worn torn begun swum sung rung drunk shown made built sold told found kept sent paid taught caught bought brought held met heard felt slept spent won sat stood understood had'.split(' ');
const PASS_NO = ['done', 'gone', 'had', 'met', 'felt', 'slept', 'sat', 'stood', 'won', 'spent', 'drunk', 'grown', 'heard', 'understood'];   // be＋這些多半是形容詞或不會當被動
const HAVE = ['have', 'has', "haven't", "hasn't", "i've", "you've", "we've", "they've"], BE = ['am', 'is', 'are', 'was', 'were', 'be', 'been', "isn't", "aren't", "wasn't", "weren't"];
const TAG_RE = /,\s*(is|are|am|was|were|do|does|did|can|could|will|would|should|have|has|shall|must)(n't)?\s+(I|you|he|she|it|we|they|there)\s*\?/i;
function g8Err(art, n, add, W) {
  const texts = textsOf(art), L4 = lexicons()[4], toks = t => t.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
  const ed = w => /..ed$/.test(w) && !L4[w] && GC.stems(w, 'e').some(s => s !== w && L4[s]);
  const found = (heads, test) => { const o = new Set(); texts.forEach(t => { const k = toks(t); k.forEach((w, i) => { if (heads.indexOf(w) >= 0 && i + 1 < k.length && test(k[i + 1], k[i + 2])) o.add(w + ' ' + k[i + 1]); }); }); return [...o]; };
  const perf = found(HAVE, w => PP.indexOf(w) >= 0), pass = found(BE, (w, w2) => PP.indexOf(w) >= 0 && PASS_NO.indexOf(w) < 0 && w2 !== 'up' && w2 !== 'out').filter(x => !/\bborn\b/.test(x));
  if (perf.length) add('國二還不能用完成式（國三才教）：' + perf.join(', '));
  if (pass.length) add('國二還不能用被動（國三才教；born 可以）：' + pass.join(', '));
  const maybe = found(HAVE.concat(BE), w => ed(w));
  if (maybe.length) W.push(art.id + '：可能是完成式／被動（國二不行；是形容詞就不用改）：' + maybe.join(', '));
  const rel = ER.units(art).map(u => u.t).filter(t => /[A-Za-z,]\s+(who|which|whom)\b/i.test(t.replace(/^[^A-Za-z]*(who|which|whom)\b/i, '')));
  if (rel.length) W.push(art.id + '：可能是關係子句或間接問句（國二還沒教，是疑問句就不用改）：' + rel.join(' / '));
  if (n > 90) return;
  const bad = [];
  texts.forEach(t => {
    const k = toks(t), m1 = TAG_RE.exec(t), m2 = /\bthan\b|\bas \w+ as\b|\bthe (most|least|best|worst)\b/i.exec(t);
    if (m1) bad.push('附加問句「' + m1[0].replace(/^,\s*/, '') + '」');
    if (m2) bad.push('比較級／最高級「' + m2[0] + '」');
    k.forEach((w, i) => { if (k[i - 1] === 'the' && /[a-z]est$/.test(w) && !L4[w] && GC.stems(w, 'e').some(s => s !== w && L4[s])) bad.push('最高級「the ' + w + '」'); });
  });
  if (bad.length) add('八上 j061～j090 還不能用（附加問句八下 u6、比較級八下 u1、最高級八下 u2 才教）：' + [...new Set(bad)].join(', '));
}
// 圖表類文體占比（國一 j 級 ≥ 1/4、國二 ≥ 1/3；一個檔 ≥ 8 篇才算）
function chartErr(label, arts, chart, den) {
  chart = chart || CHART; den = den || 4;
  const n = arts.length, c = arts.filter(a => chart.indexOf(a.genre) >= 0).length;
  return n >= 8 && c * den < n ? [label + '：圖表類文體（' + chart.join('／') + '）' + c + ' / ' + n + ' 篇，要 ≥ 1/' + den] : [];
}

// 撞文：同一句（≥ 7 字）一樣，或 5 字連續片段重疊 ≥ 30%（且至少 3 段）；標題一樣
function similar(arts) {
  const out = [], W = t => GC.norm(t).split(' ').filter(Boolean);
  const U = arts.map(a => { const ws = W(ER.units(a).map(u => u.t).join(' ')), g = new Set(); for (let i = 0; i + 5 <= ws.length; i++) g.add(ws.slice(i, i + 5).join(' ')); return { id: a.id, t: GC.norm(a.title || ''), g, sen: new Set(ER.units(a).map(u => W(u.t).join(' ')).filter(x => x.split(' ').length >= 7)) }; });
  for (let i = 0; i < U.length; i++) for (let j = i + 1; j < U.length; j++) {
    const a = U[i], b = U[j];
    if (a.t && a.t === b.t) out.push('標題一樣：' + a.id + ' ↔ ' + b.id);
    const same = [...a.sen].filter(x => b.sen.has(x))[0];
    const [sm, lg] = a.g.size < b.g.size ? [a.g, b.g] : [b.g, a.g]; let k = 0; sm.forEach(x => { if (lg.has(x)) k++; });
    if (same || (sm.size && k >= 3 && k / sm.size >= 0.3)) out.push('撞文／過度相似：' + a.id + ' ↔ ' + b.id + '（' + (same ? '同一句「' + same + '」' : '5 字片段重疊 ' + Math.round(k / sm.size * 100) + '%') + '）');
  }
  return out;
}
function mixErr(label, arts, mix) {
  mix = mix || MIX;
  const qs = [].concat(...arts.map(a => a.qs || [])), n = qs.length, E = [];
  if (n < 30) return E;
  Object.keys(mix).forEach(k => { const p = Math.round(qs.filter(q => q.k === k).length / n * 100); if (p < mix[k][0] || p > mix[k][1]) E.push(label + '：題型配比 ' + ER.KINDS[k] + ' ' + p + '%，要 ' + mix[k].join('～') + '%（共 ' + n + ' 題）'); });
  // 正解常常是最長的選項＝孩子會學到「挑最長的」：最多一半
  const longest = qs.filter(q => Array.isArray(q.opts) && q.opts.length === 4 && q.opts.every((o, i) => i === q.a || String(o).length < String(q.opts[q.a]).length)).length;
  if (longest / n > 0.5) E.push(label + '：正解是最長選項的題占 ' + Math.round(longest / n * 100) + '%，最多 50%（把錯的選項寫長一點）');
  return E;
}

function loadFile(f) { const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx.window); vm.runInContext(fs.readFileSync(f, 'utf8'), ctx.window, { filename: f }); return ctx.window.DATA_ER || []; }
function run(argv) {
  argv = argv || [];
  const only = argv.filter(a => !a.startsWith('--')).map(a => a.replace(/\.js$/, '')), final = argv.includes('--final'), showWords = argv.includes('--words');
  const errors = [], warns = [], info = [], all = [], ids = {}, byFile = {};
  Object.keys(OWN).forEach(k => {
    const f = path.join(DATA, k + '.js'); if (!fs.existsSync(f)) { if (OWN[k].opt) info.push('data/' + k + '.js 還沒有（' + OWN[k].who + '，頁面顯示即將推出）'); else errors.push('少了 data/' + k + '.js'); return; }
    const txt = fs.readFileSync(f, 'utf8'); if (txt.charCodeAt(0) === 0xfeff) errors.push('data/' + k + '.js 不能有 BOM（存成 UTF-8 無 BOM）');
    let arts; try { arts = loadFile(f); } catch (e) { errors.push('data/' + k + '.js 載入失敗：' + e.message); return; }
    byFile[k] = arts;
    arts.forEach(a => { if (ids[a && a.id]) errors.push('篇 id 重複：' + a.id + '（' + ids[a.id] + '、' + k + '）'); ids[a && a.id] = k; all.push(a); });
  });
  const files = only.length ? only : Object.keys(byFile);
  files.forEach(k => {
    if (!OWN[k]) { errors.push('不認得的檔：' + k + '（只有 ' + Object.keys(OWN).join(', ') + '）'); return; }
    const arts = byFile[k] || [];
    arts.forEach(a => { const r = checkArt(a, k); errors.push(...r.E.map(e => k + '.js ' + e)); warns.push(...r.W.map(w => k + '.js ' + w)); if (showWords && r.V) info.push(a.id + ' 表外字：' + (Object.keys(r.V.off).join(', ') || '（無）')); });
    const o = OWN[k], isJ = !!o.j, g8 = isJ && o.j[0] > 60, quota = quotaOf(o);
    errors.push(...mixErr(k + '.js', arts, g8 ? JMIX8 : isJ ? JMIX : MIX));
    if (isJ) errors.push(...(g8 ? chartErr(k + '.js', arts, CHART8, 3) : chartErr(k + '.js', arts)));
    if (o.opt && !byFile[k]) return;   // 還沒交的 j 檔：載入時已列「即將推出」
    info.push(k + '.js（' + o.who + '）：' + arts.length + ' / ' + quota + ' 篇');
    if (final && arts.length !== quota) errors.push(k + '.js：交稿要 ' + quota + ' 篇，現在 ' + arts.length + ' 篇');
    if (final && k !== 's0' && k !== 'j0') (isJ ? J_GENRES : BASE_GENRES).forEach(g => { const n = arts.filter(a => a.genre === g).length, need = isJ ? 1 : 3; if (n < need) errors.push(k + '.js：文體 ' + g + '（' + ER.GENRES[g] + '）只有 ' + n + ' 篇，每種至少 ' + need + ' 篇'); });
  });
  const ok = all.filter(a => a && ER.ID_RE.test(a.id || ''));
  errors.push(...similar(ok).filter(d => !only.length || only.some(k => (byFile[k] || []).some(a => d.indexOf(a.id) >= 0))));
  if (!only.length) {
    const j7 = ER.jArts(ok).filter(a => !isG8(a)), j8 = ER.jArts(ok).filter(isG8);
    errors.push(...mixErr('全部', ER.seq(ok))); errors.push(...mixErr('國一全部', j7, JMIX), ...chartErr('國一全部', j7));
    errors.push(...mixErr('國二全部', j8, JMIX8), ...chartErr('國二全部', j8, CHART8, 3));
  }
  if (final) [1, 2, 3].forEach(lv => { const n = ok.filter(a => a.lv === lv).length; if (n !== ER.LV[lv].n) errors.push('交稿：' + ER.LV[lv].name + '要 ' + ER.LV[lv].n + ' 篇，現在 ' + n + ' 篇'); });
  return { errors, warns, info, arts: all };
}
if (require.main === module) {
  const r = run(process.argv.slice(2));
  r.info.forEach(x => console.log('· ' + x));
  r.warns.forEach(w => console.log('⚠ ' + w));
  r.errors.forEach(e => console.log('✗ ' + e));
  const nq = r.arts.reduce((n, a) => n + ((a && a.qs) || []).length, 0);
  console.log(`english-reading check: ${r.arts.length} 篇、${nq} 題`);
  console.log(r.errors.length ? `✗ ${r.errors.length} 個錯誤` : '✓ 全部通過');
  process.exit(r.errors.length ? 1 : 0);
}
module.exports = { run, checkArt, vocabOf, similar, mixErr, chartErr, lexicons, loadFile, OWN, TOPICS, MIX, JMIX, JMIX8, CHART8, PRON };
