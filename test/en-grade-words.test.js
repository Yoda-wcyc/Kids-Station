// node test/en-grade-words.test.js — 年級島的英文單字、片語分區（2026-12-04 DECISIONS「英文四區」；engine.js wordZones／phraseIn＋data/en-grade-map.js）
// 數字對 grade-islands 草案 words-phrases.md：五六年級主區 499＋延伸 41；國一 1,000＋複習 388；國二 331＋複習 440＋延伸 600；國三 392 不放；片語 252／231／168，課本複習 147／206
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'textbook', 'textbook-g7', 'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g8', 'textbook-g8-words-a', 'textbook-g8-words-b']
  .forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n + '.js' }));
require(path.join(root, 'data', 'en-grade-map.js'));   // node：寫到 globalThis.EN_GRADE_MAP（engine 也讀這裡）
const KE = require(path.join(root, 'engine.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const W = ctx.DATA_WORDS, P = ctx.DATA_PHRASES, key = KE.wordKey;
const inZ = z => W.filter(w => KE.wordInPath(w, z));
const keys = z => new Set(inZ(z).map(key));
const both = (a, b) => [...keys(a)].filter(k => keys(b).has(k));

// ---- 單字：各區字數 ----
const N = { g5: 499, g5x: 41, g7: 1000, g7r: 388, g8: 331, g8r: 440, g8x: 600 };
Object.entries(N).forEach(([z, n]) => ok(inZ(z).length === n, `單字 ${z} = ${n}: ${inZ(z).length}`));
ok(new Set(W.map(key)).size === W.length, '單字鍵不重複');
const none = W.filter(w => !KE.wordZones(w).length);
ok(none.length === 392, '國三 392 字不在任何島: ' + none.length);
ok(none.every(w => w.src === 'gept1' ? w.lv === 4 : w.src === 'moe800'), '不放的 392 字＝進階 800 剩下＋英檢初級 lv4');
ok(EN_GRADE_MAP.words.g5txt.length === 25 && EN_GRADE_MAP.words.g5txt.every(k => keys('g5').has(k)), '課文 lv2 25 字常數都在五六年級主區');
ok(inZ('g5').filter(w => w.lv === 1).length === 401, '五六年級主區放回等級 1（401 字）');
ok(!inZ('g7').some(w => w.lv === 1) && !inZ('g8').some(w => w.lv === 1), '國一、國二主區不含等級 1');

// ---- 單字：主區之間的重疊 ----
ok(JSON.stringify(both('g5', 'g8').sort()) === JSON.stringify(['backpack', 'mall', 'stomachache', 'toothache']), '五六年級主區 ∩ 國二主區＝那 4 字: ' + both('g5', 'g8'));
ok(both('g7', 'g8').length === 0, '國一主區 ∩ 國二主區＝0');
ok(both('g5', 'g7').length === 76, '五六年級主區 ∩ 國一主區＝76（翰林課本字＋課文 lv2，草案 §1-4 設計上重疊）: ' + both('g5', 'g7').length);

// ---- 單字：複習、延伸不混進同一座島的主區，也不進自動出題 ----
[['g5', 'g5x'], ['g7', 'g7r'], ['g8', 'g8r'], ['g8', 'g8x']].forEach(([m, s]) => ok(both(m, s).length === 0, `${s} 不在 ${m} 主區`));
const E = new KE.Engine({ words: W, phrases: P });
const pathKeys = (z, sc) => new Set(E.list({ modules: ['words'] }).filter(m => KE.wordScopeOk(sc || '', m, z)).map(m => m.id.split(':')[1]));
['g5', 'g7', 'g8'].forEach(z => { const s = pathKeys(z); ok(s.size === N[z] && [...s].every(k => keys(z).has(k)), `自動出題 ${z} 只出主區 ${N[z]} 字（題目 meta 也判得出來）: ${s.size}`); });
ok(pathKeys('g7r').size === 388 && pathKeys('g8r').size === 440, '題目 meta 帶 tb7r，判得出複習區');
let leak = 0;
for (let i = 0; i < 20; i++) E.buildQuiz({ modules: ['words'], count: 30, zone: 'g7' }).forEach(q => { if (!keys('g7').has(q.id.split(':')[1])) leak++; });
ok(leak === 0, 'buildQuiz zone g7 不出主區以外的字: ' + leak);
leak = 0;
for (let i = 0; i < 20; i++) E.buildQuiz({ modules: ['words'], count: 30, zone: 'g5' }).forEach(q => { if (!keys('g5').has(q.id.split(':')[1])) leak++; });
ok(leak === 0, 'buildQuiz zone g5 不出主區以外的字: ' + leak);
const wv = KE.lvWeave(inZ('g5'), 0, KE.zoneCycle('g5'));
ok(wv.slice(0, 6).map(w => w.lv).join() === '1,1,2,1,1,2' && wv.length === 499, '五六年級島 lv1:lv2＝2:1 交錯: ' + wv.slice(0, 6).map(w => w.lv));
ok(KE.zoneCycle('g7').join() === '2,3,2,4,2,3', '國一、國二沿用 3:2:1');

// ---- wordScope：島 ∩ 家長範圍；'*'＝不分年級；沒給島＝照舊 ----
const scopeOk = (sc, w) => !sc ? true : sc === 'tb' ? !!(w.tb && w.tb.length) : /^lv:/.test(sc) ? String(w.lv) === sc.slice(3) : (w.src || 'moe') === sc.slice(4);
['', 'tb', 'lv:2', 'lv:3', 'lv:4', 'src:moe1200', 'src:moe800', 'src:gept1', 'src:cefrj-a2'].forEach(sc => ['g5', 'g5x', 'g7', 'g7r', 'g8', 'g8r', 'g8x'].forEach(z => {
  const a = W.filter(w => KE.wordScopeOk(sc, w, z)).length, b = inZ(z).filter(w => scopeOk(sc, w)).length;
  ok(a === b, `wordScope ${sc || '(自動)'} ∩ ${z}: ${a} vs ${b}`);
}));
ok(W.filter(w => KE.wordScopeOk('lv:2', w, 'g5')).length === 77, '五六年級島＋只背等級 2＝77');
ok(W.filter(w => KE.wordScopeOk('src:cefrj-a2', w, 'g8')).length === 0 && W.filter(w => KE.wordScopeOk('src:cefrj-a2', w, 'g8x')).length === 519, '國中補充 A2 只在國二延伸（519）');
ok(['', 'g5', 'g7', 'g8'].every(z => W.filter(w => KE.wordScopeOk('*', w, z)).length === W.length), '不分年級（*）＝全部的字、不看島: ' + W.length);
ok(W.filter(w => KE.wordScopeOk('', w)).length === W.filter(w => w.lv !== 1).length, '沒給島＝照舊（不含等級 1）');
// 只背等級 1（'lv:1'，沿用 SCOPE_LV 單一等級）：五六年級島 401 字；國一、國二島 0 字 → scopeCard 藏起來；存著這個值時先照島出（islandScope）
ok(/SCOPE_LV = \{ 'lv:1': '只背等級 1'/.test(fs.readFileSync(path.join(root, 'app.js'), 'utf8')), 'app.js SCOPE_LV 有 lv:1');
const lv1 = z => W.filter(w => KE.wordScopeOk('lv:1', w, z));
ok(lv1('g5').length === 401 && lv1('g5').every(w => w.lv === 1), '五六年級島＋只背等級 1＝401 字、全是等級 1: ' + lv1('g5').length);
leak = 0;
for (let i = 0; i < 20; i++) E.buildQuiz({ modules: ['words'], count: 30, scope: 'lv:1', zone: 'g5' }).forEach(q => { if (E.byId[q.id].lv !== 1) leak++; });
ok(leak === 0, '五六年級島＋只背等級 1：buildQuiz 只出等級 1: ' + leak);
ok(lv1('g7').length === 0 && lv1('g8').length === 0, '國一、國二島只背等級 1＝0 字（選單不顯示）');
const islScope = (sc, z) => W.some(w => KE.wordScopeOk(sc, w, z)) ? sc : '';   // 同 app.js islandScope
ok(['g7', 'g8'].every(z => { const qs = E.buildQuiz({ modules: ['words'], count: 30, scope: islScope('lv:1', z), zone: z }); return qs.length === 30 && qs.every(q => keys(z).has(q.id.split(':')[1])); }), '國一、國二島存著 lv:1：照島正常出題（30 題、都在主區）');

// ---- 片語 ----
const PG = { g5: 252, g7: 231, g8: 168 };
Object.entries(PG).forEach(([z, n]) => ok(P.filter(p => KE.phraseIn(p, z)).length === n, `片語 ${z} = ${n}: ${P.filter(p => KE.phraseIn(p, z)).length}`));
ok(P.every(p => ['g5', 'g7', 'g8'].includes(KE.phraseGrade(p))), '每個片語都分到一座島');
ok(Object.keys(EN_GRADE_MAP.phrases.up).length === 23 && P.filter(p => KE.phraseGrade(p) !== ['', 'g5', 'g7', 'g8'][p.lv]).length === 23, '跟 lv 不一樣的只有 23 個例外');
ok(Object.entries(EN_GRADE_MAP.phrases.up).every(([id, g]) => { const p = P.find(x => x.id === id); return p && ['', 'g5', 'g7', 'g8'].indexOf(g) < p.lv; }), '例外只會往前拉');
ok(P.filter(p => KE.phraseIn(p, 'g7r')).length === 147 && P.filter(p => KE.phraseIn(p, 'g8r')).length === 206, '課本複習 國一 147、國二 206');
ok(['g7', 'g8'].every(z => !P.some(p => KE.phraseIn(p, z) && KE.phraseIn(p, z + 'r'))), '課本複習不混進同島主區');
ok(P.filter(p => KE.phraseIn(p, 'g5r')).length === 0, '五六年級島沒有課本複習');
const phIds = phz => new Set(E.list({ modules: ['phrases'], phz }).map(m => m.id.split(':')[1]));
ok(phIds('g7').size === 231 && phIds('g8r').size === 206 && phIds('').size === P.length, 'list({phz}) 照島篩片語題');
leak = 0;
for (let i = 0; i < 10; i++) E.buildQuiz({ modules: ['phrases'], count: 30, phz: 'g8' }).forEach(q => { if (!KE.phraseIn({ id: q.id.split(':')[1], lv: E.byId[q.id].lv }, 'g8')) leak++; });
ok(leak === 0, 'buildQuiz phz g8 只出國二片語: ' + leak);

// ---- KE.island()：介面合約；沒有 island() 時當成主年級 ----
ok(KE.island() === '', '沒有 KidsGrades（node）＝不分島');
require(path.join(root, 'grades.js'));   // 寫到 globalThis.KidsGrades；node 沒有 localStorage＝主年級五年級
ok(KE.island() === 'g5' && KE.island() === KidsGrades.island(), 'KE.island() 走 KidsGrades.island(): ' + KE.island());
delete global.KidsGrades;

console.log(`en-grade-words: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
