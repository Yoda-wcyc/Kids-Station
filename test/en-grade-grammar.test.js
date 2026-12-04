// node test/en-grade-grammar.test.js — 英文文法、字根依年級島分級（2026-12-04 三座年級島 F 包；表在 data/en-grade-map-gr.js）
// ①三座島的文法、字根數量　②新內容載入後 id、題號不重複，新字根題號帶冊別前綴（同步進 jen）、itemOfQ 反查得到　③國一、國二單元的 grammar 連結都指到存在的主題、跟主題的 tb 對得上
// ④新內容檔（grammar-g7、grammar-g8-1～4、roots-jh）缺少時不會出錯（舊 19／34 照常分島）　⑤複習、加深清單指到存在的主題　⑥「意思」題干擾不含近義字根　⑦頁面接線
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const KE = require(path.join(root, 'engine.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const NEW_G = ['grammar-g7', 'grammar-g8-1', 'grammar-g8-2', 'grammar-g8-3', 'grammar-g8-4'], NEW_R = ['roots-jh'];
const BASE = ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen',
  'textbook-g8', 'textbook-g8-words-a', 'textbook-g8-words-b', 'textbook-g8-a1', 'textbook-g8-a2', 'textbook-g8-a3', 'textbook-g8-b1', 'textbook-g8-b2', 'textbook-g8-b3', 'textbook-g8-listen'];
const exists = n => fs.existsSync(path.join(root, 'data', n + '.js'));
function load(withNew) {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  const files = BASE.slice(); files.splice(files.indexOf('grammar') + 1, 0, ...(withNew ? NEW_G.filter(exists) : []));
  files.splice(files.indexOf('roots') + 1, 0, ...(withNew ? NEW_R.filter(exists) : []));
  files.concat('en-grade-map-gr').forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n + '.js' }));
  const D = ctx.window, E = new KE.Engine({ words: D.DATA_WORDS, phrases: D.DATA_PHRASES, roots: D.DATA_ROOTS, grammar: D.DATA_GRAMMAR, patterns: D.DATA_PATTERNS, textbook: D.DATA_TEXTBOOK });
  globalThis.EN_GRADE_MAP = D.EN_GRADE_MAP;   // engine 的 KE.grIsland 讀全域
  return { D, E };
}
const count = (list, kind, keyOf) => ['g5', 'g7', 'g8'].map(z => list.filter(x => KE.grIsland(kind, keyOf(x)) === z).length);
const gKey = g => g.id, rKey = r => KE.rootKey(r);

// ④ 新內容缺少：舊的 19／34 照表分島，引擎、單元頁照常
{
  const { D, E } = load(false);
  ok(D.DATA_GRAMMAR.length === 19 && D.DATA_ROOTS.length === 34, '④ 只有舊檔：19 文法、34 字根');
  ok(count(D.DATA_GRAMMAR, 'grammar', gKey).join() === '12,5,2', '④① 舊文法 12／5／2：' + count(D.DATA_GRAMMAR, 'grammar', gKey));
  ok(count(D.DATA_ROOTS, 'roots', rKey).join() === '12,15,7', '④① 舊字根 12／15／7：' + count(D.DATA_ROOTS, 'roots', rKey));
  ok(E.tbItems('en-g8b-u6').grammar.length === 0 && E.tbItems('en-g8a-u2').grammar.map(g => g.id).join() === 'past', '④ 國二單元連到還沒到的主題：略過、不出錯');
  ok(D.DATA_ROOTS.every(r => !r.id) && E.byId['r:un:meaning'] && E.byId['r:unhappy:word'] && E.itemOfQ('r:unhappy:type') === 'root:un', '④ 舊字根題號不變');
}

// 全部載入
const { D, E } = load(true), G = D.DATA_GRAMMAR, R = D.DATA_ROOTS, M = D.EN_GRADE_MAP;
const haveG = NEW_G.filter(exists), haveR = NEW_R.filter(exists);
console.log('新內容檔：' + haveG.concat(haveR).join('、') + (haveG.length + haveR.length < 6 ? '（缺 ' + NEW_G.concat(NEW_R).filter(n => !exists(n)).join('、') + '）' : ''));
// ① 數量（檔案都到齊時＝定案數字）
const gc = count(G, 'grammar', gKey), rc = count(R, 'roots', rKey);
if (haveG.length === NEW_G.length) ok(G.length === 38 && gc.join() === '12,8,18', '① 文法 五六 12／國一 8／國二 18：' + gc);
if (haveR.length === NEW_R.length) ok(R.length === 46 && rc.join() === '12,19,15', '① 字根 五六 12／國一 19／國二 15：' + rc);
// ② id 不重複、新內容帶冊別前綴、題號唯一
ok(new Set(G.map(g => g.id)).size === G.length && new Set(R.map(rKey)).size === R.length, '② 文法 id、字根 key 不重複');
ok(G.slice(19).every(g => /^g[78][ab]-/.test(g.id)) && R.slice(34).every(r => /^g[78][ab]-/.test(r.id || '')), '② 新內容 id 帶冊別前綴');
ok(new Set(E.meta.map(m => m.id)).size === E.meta.length, '② 題號唯一（' + E.meta.length + ' 題）');
const JEN = /^(g|grammar|r|root):g[78][ab]-/;   // grammar-roots.md §3-2：國中新內容的題號、學會項目進 jen
R.slice(34).forEach(r => {
  const set = E.sets[KE.rootItemId(r)] || [];
  ok(set.length >= 6 && set.every(id => JEN.test(id) && E.byId[id]) && JEN.test(KE.rootItemId(r)), '② 新字根題號都帶前綴（進 jen）：' + r.id + ' ' + set.slice(0, 3));
  ok(set.every(id => E.itemOfQ(id) === KE.rootItemId(r)), '② itemOfQ 反查新字根：' + r.id);
  ok(E.typedPool(KE.rootItemId(r)).typed.length >= 2, '② 打字保底找得到新字根的打字題：' + r.id);
});
G.slice(19).forEach(g => ok((E.sets[KE.grammarItemId(g)] || []).length === 15 && E.sets[KE.grammarItemId(g)].every(id => JEN.test(id)), '② 新文法題組 15 題、題號進 jen：' + g.id));
// ③ 單元連結
const units = D.DATA_TEXTBOOK.filter(u => /^en-g[78][ab]-u\d$/.test(u.id)), gIds = new Set(G.map(g => g.id));
const expected = new Set(G.slice(0, 19).map(g => g.id).concat(['g7b-possessive', 'g7a-this-that', 'g7a-imperative', 'g8a-give', 'g8a-past-prog', 'g8a-time-clause', 'g8a-to-ving', 'g8a-spend', 'g8b-linking', 'g8b-as-as', 'g8b-reflexive', 'g8b-adverb', 'g8b-causative', 'g8b-should-must', 'g8b-if', 'g8b-indef', 'g8b-although', 'g8b-tag', 'g8b-that']));
const g8u = units.filter(u => /^en-g8/.test(u.id));
ok(g8u.length === 12 && g8u.every(u => (u.grammar || []).length >= 1), '③ 國二 12 個單元都有 grammar 連結');
units.forEach(u => {
  ok((u.grammar || []).every(id => expected.has(id)) && (haveG.length < NEW_G.length || u.grammar.every(id => gIds.has(id))), '③ 連結都指到存在（或定案）的主題：' + u.id + ' ' + u.grammar);
  const yr = u.id.slice(3, 5);   // g7／g8
  G.filter(g => (g.tb || []).includes(u.id)).forEach(g => ok(u.grammar.includes(g.id), '③ 主題 tb 有這個單元 → 單元 grammar 也要有：' + u.id + ' ' + g.id));
  u.grammar.filter(id => id.slice(0, 2) === yr && gIds.has(id)).forEach(id => ok((G.find(g => g.id === id).tb || []).includes(u.id), '③ 同年級新主題要有這個單元的 tb：' + u.id + ' ' + id));
  ok(E.tbItems(u.id).grammar.map(g => g.id).sort().join() === u.grammar.filter(id => gIds.has(id)).sort().join(), '③ 單元頁 tbItems 顯示的文法＝連結：' + u.id);
});
// ⑤ 複習、加深
ok(['g7', 'g8'].every(z => (M.grammar.review[z] || []).every(id => expected.has(id) && KE.grIsland('grammar', id) < z)), '⑤ 複習清單＝前面年級的主題');
ok(Object.keys(M.grammar.deeper).sort().join() === 'g7b-possessive,g8a-past-prog,g8b-as-as,g8b-should-must' && Object.values(M.grammar.deeper).sort().join() === 'compare,modal,past,pronoun', '⑤ 加深 4 個：代名詞、助動詞、比較級、過去式');
Object.keys(M.grammar.deeper).forEach(d => ok(KE.grIsland('grammar', d) >= KE.grIsland('grammar', M.grammar.deeper[d]), '⑤ 加深版在同一島或後面的島：' + d));
// ⑥ 近義字根不互當干擾
const people = ['-er', '-or', '-ist', '-ian'].map(p => R.find(r => r.p === p)).filter(Boolean);
people.forEach(r => { const ms = people.filter(x => x !== r).map(x => x.m); for (let k = 0; k < 30; k++) ok(!E.get(`r:${KE.rootKey(r)}:meaning`).options.some(o => ms.includes(o)), '⑥ 意思題干擾不含同組：' + r.p); });
// ⑥b（12-04 正式站實測）干擾選項彼此也不能同組近義（-al 題同時出 -or／-er）：46 個字根各抽 200 次，四個選項裡任兩個都不同組
{
  const SYN = [['-er', '-or', '-ist', '-ian'], ['un-', 'dis-', 'im-/in-'], ['sub-', 'under-'], ['-ion', '-ation', '-ness', '-ment', '-ity', '-ence', '-ship'], ['-ful', '-ous', '-al', '-ive', '-y']];
  const grp = p => SYN.findIndex(g => g.includes(p)), byM = m => R.filter(x => x.m === m);
  let bad = 0, short = 0, ex = '';
  R.forEach(r => { for (let k = 0; k < 200; k++) {
    const o = E.get(`r:${KE.rootKey(r)}:meaning`).options;
    if (o.length !== 4 || new Set(o).size !== 4 || !o.includes(r.m)) short++;
    const gs = o.map(m => (m === r.m ? [r] : byM(m)).map(x => grp(x.p)).filter(g => g >= 0));
    const clash = gs.some((a, i) => gs.some((b, j) => j > i && a.some(g => b.includes(g))));
    if (clash) { bad++; if (!ex) ex = r.p + '：' + o.join('／'); }
  } });
  ok(R.length === 46, '⑥b 字根 46 個（舊 34＋新 12）：' + R.length);
  ok(SYN.flat().every(p => R.some(r => r.p === p)), '⑥b 近義組裡的字根都在題庫');
  ok(!short, '⑥b 每題 4 個不重複選項、含正解：壞 ' + short);
  ok(!bad, '⑥b 46 個 × 200 次：選項裡沒有兩個同組近義字根，違規 ' + bad + (ex ? '（例 ' + ex + '）' : ''));
}
// ⑦ 頁面接線：新內容檔放在原檔後面、分島表在文法字根之後；app.js 用 KE.grIsland 篩
['index.html', 'map.html', 'mistakes.html', 'assistant.html'].forEach(f => {
  const h = fs.readFileSync(path.join(root, f), 'utf8'), at = n => h.indexOf('<script src="data/' + n + '.js');
  ok(NEW_R.every(n => at(n) > at('roots')) && NEW_G.every(n => at(n) > at('grammar')) && at('en-grade-map-gr') > Math.max(...NEW_G.map(at)), '⑦ ' + f + ' 載入新內容檔（原檔之後）＋en-grade-map-gr.js');
});
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
ok(/KE\.grIsland\('roots'/.test(app) && /KE\.grIsland\('grammar'/.test(app) && /🔁 複習/.test(app), '⑦ app.js 字根、文法畫面照島篩、有複習區');

console.log(`${fail ? 'FAIL' : 'OK'}  ${pass} passed, ${fail} failed | 文法 ${gc.join('/')}（共 ${G.length}）| 字根 ${rc.join('/')}（共 ${R.length}）`);
process.exit(fail ? 1 : 0);
