// 🏝️ 三座年級島（12-04 GRADE_ISLANDS_SPEC 介面合約）grades.js 單元測試：node test/grade-islands.test.js
'use strict';
const path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };

const store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
const events = [];
global.addEventListener = () => { };
global.dispatchEvent = e => { events.push(e); };
global.Event = function (t) { this.type = t; };
global.CustomEvent = function (t, o) { this.type = t; this.detail = o && o.detail; };
const G = require(path.join(root, 'grades.js'));
['j1-math', 'j1-english', 'j1-chinese', 'j2-chinese', 'j2-english', 'j1-social', 'j1-science'].forEach(f => require(path.join(root, 'grades', f + '.js')));   // 登記檔自己 add（國二國文有 ready 的冊 → 開 J2 線）
const reset = () => { Object.keys(store).forEach(k => delete store[k]); events.length = 0; };
const ids = a => a.map(x => x.id).join();

// ISLANDS：合約欄位＋track 對照
ok(JSON.stringify(G.ISLANDS.map(({ id, name, color }) => ({ id, name, color }))) === JSON.stringify([{ id: 'g5', name: '五六年級島', color: 'green' }, { id: 'g7', name: '國一島', color: 'blue' }, { id: 'g8', name: '國二島', color: 'purple' }, { id: 'g9', name: '國三島', color: 'orange' }]), 'ISLANDS 照合約');
ok(G.ISLANDS.map(x => x.track).join() === 'G5,J1,J2,J3' && G.TRACKS.join() === 'G5,J1,J2', '島 ↔ track：g5=G5、g7=J1、g8=J2、g9=J3；J2 線已開（J3 要載 grades/j3-math.js 才開）');

// island()：先 gview、沒有＝主年級
reset();
ok(G.island() === 'g5' && G.mainIsland() === 'g5', '沒選過：g5');
store.ke_settings = JSON.stringify({ gtrack: 'J1' });
ok(G.island() === 'g7' && G.mainIsland() === 'g7', '主年級國一、沒 gview：g7');
store.ke_settings = JSON.stringify({ gtrack: 'J1', gview: 'J2' });
ok(G.island() === 'g8' && G.mainIsland() === 'g7', 'gview 國二：g8（主年級仍 g7）');

// setIsland：寫 gview、發 kids:island（detail.island）＋kids-grade-changed；不認得的島不收
reset(); store.ke_settings = JSON.stringify({ gtrack: 'J1', rate: 1 });
ok(G.setIsland('g5') === true && G.island() === 'g5' && JSON.parse(store.ke_settings).gview === 'G5' && JSON.parse(store.ke_settings).rate === 1, 'setIsland(g5)：gview=G5、保留其他設定');
const isl = events.filter(e => e.type === 'kids:island');
ok(isl.length === 1 && isl[0].detail.island === 'g5' && events.some(e => e.type === 'kids-grade-changed'), 'setIsland 觸發 kids:island（detail.island=g5）與 kids-grade-changed');
events.length = 0;
ok(G.setIsland('g9') === false && G.setIsland('J1') === false && G.island() === 'g5' && !events.length, '不認得、還沒開的島：回 false、不發事件');

// islandOfKey
ok(G.islandOfKey('mg:g7a3') === 'g7' && G.islandOfKey('tb:en-g8b-u6:x') === 'g8' && G.islandOfKey('g8b-tag') === 'g8' && G.islandOfKey('tb:hanlin-5-u1:fill:2') === 'g5', 'islandOfKey：冊別碼、五年級課本');
ok(G.islandOfKey('word:apple') === 'any' && G.islandOfKey('') === 'any' && G.islandOfKey(null) === 'any', 'islandOfKey：題庫字詞＝any');
ok(G.islandOfKey('gcd:12,18', 'math') === 'g5' && G.islandOfKey('m1-p01', 'geo') === 'g5' && G.islandOfKey('v1e1', 'history') === 'g5' && G.islandOfKey('x', 'scratch') === 'g5' && G.islandOfKey('f1u1', 'finance') === 'g5', 'islandOfKey 帶科：數學沒冊別碼＝g5；地理、歷史漫畫、Scratch、財商＝g5（12-04 再追加：只在五六年級島）');

// only()：三座島各自的篩選
const L = [{ id: 'a', tr: 'G5' }, { id: 'b', tr: 'J1' }, { id: 'c', tr: 'J2' }, { id: 'd', tr: '' }, { id: 'e', tr: 'J3' }];
reset();
ok(ids(G.only(L, x => x.tr)) === 'a,d', 'g5 島：G5＋共用');
ok(ids(G.only(L, x => x.tr, { island: 'g7' })) === 'b,d', 'g7 島（opts.island）：J1＋共用');
ok(ids(G.only(L, x => x.tr, { island: 'g8' })) === 'c,d', 'g8 島：J2＋共用（J3 在國三島）');
G.setIsland('g7');
ok(ids(G.only(L, x => x.tr)) === 'b,d' && ids(G.only(L, x => x.tr, { island: 'J2' })) === 'c,d', '不給 opts＝目前的島；opts.island 也收 track 碼');
const K = ['mg:g7a3', 'tb:hanlin-5-u1:fill:2', 'word:apple', 'g8b-tag', 'tb:en-g8a-u1:x'];
ok(G.only(K).join() === 'mg:g7a3,word:apple' && G.only(K, null, { island: 'g8' }).join() === 'word:apple,g8b-tag,tb:en-g8a-u1:x', 'keyFn 省略＝陣列本身就是 key（交給 islandOfKey）');
ok(G.only(null).length === 0, 'null 不報錯');

// 國二島數學不借用國一（12-04 再追加）：國二數學做好前，國二島沒有數學
const M = [{ id: 'g5b2-x1' }, { id: 'g7a3-eq05' }, { id: 'mg:g7b1' }];
ok(!G.ready('math', 'J2') && ids(G.only(M, x => x.id, { subject: 'math', island: 'g8' })) === '', 'g8 島數學：不借用國一＝空的');
ok(ids(G.only(M, x => x.id, { subject: 'math', island: 'g5' })) === 'g5b2-x1' && ids(G.only(M, x => x.id, { subject: 'math', island: 'g7' })) === 'g7a3-eq05,mg:g7b1', 'g5／g7 島數學照常');
const E = [{ id: 'tb:en-g7a-u1:x' }, { id: 'tb:en-g8a-u1:x' }, { id: 'word:apple' }];
ok(ids(G.only(E, x => x.id, { subject: 'english', island: 'g8' })) === 'tb:en-g8a-u1:x,word:apple', 'g8 島英文：國二課本＋不分年級的單字');

// 12-04 再追加：沒有共用港口 → 地理、歷史漫畫、小銀行、AI、遊樂園、Scratch 只在五六年級島
const S = [{ k: 'geo', id: 'm1-p01' }, { k: 'history', id: 'v1e1' }, { k: 'finance', id: 'f1u1' }, { k: 'ai', id: 'x' }, { k: 'game', id: 'y' }, { k: 'scratch', id: 'td' }];
const inI = (s, g) => G.only([s], x => x.id, { subject: s.k, island: g }).length === 1;
ok(S.every(s => inI(s, 'g5')), 'g5 島：歷史、地理、小銀行、AI、遊樂園、Scratch 都在');
['g7', 'g8'].forEach(g => ok(!S.some(s => inI(s, g)), g + ' 島：歷史漫畫、世界地理、小銀行、AI、遊樂園、Scratch 都不在'));

// order() 先保留（deprecated），行為不變
ok(G.order(L, x => x.tr, 'G5').length === L.length, 'order 仍在、不丟東西');

console.log(`grade-islands: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
