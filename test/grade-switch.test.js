// 🎓 年級切換平台核心 grades.js（GRADE_SWITCH_SPEC WP0）單元測試：node test/grade-switch.test.js
'use strict';
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };

const store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
const events = [];
global.addEventListener = () => { };
global.dispatchEvent = e => { events.push(e.type); };
global.Event = function (t) { this.type = t; };
const G = require(path.join(root, 'grades.js'));
const reset = () => { Object.keys(store).forEach(k => delete store[k]); delete global.KidsAuth; events.length = 0; };

// trackOf／bookTrack（合約 §1-1）
ok(G.bookTrack('g7a') === 'J1' && G.bookTrack('g7b') === 'J1' && G.bookTrack('g8a') === 'J2' && G.bookTrack('g9b') === 'J3' && G.bookTrack('g5b') === 'G5' && G.bookTrack('g6a') === 'G5', 'bookTrack 冊別碼');
ok(G.bookTrack('七上') === 'J1' && G.bookTrack('七下') === 'J1' && G.bookTrack('五上') === 'G5' && G.bookTrack('六下') === 'G5' && G.bookTrack('習作') === 'G5' && G.bookTrack('') === 'G5', 'bookTrack 冊別名（認不得＝G5）');
ok(G.trackOf('math', 'g7a3-eq05') === 'J1' && G.trackOf('math', 'mg:g7a3') === 'J1' && G.trackOf('math', 'mg:g7aR') === 'J1' && G.trackOf('math', 'g5b2-x1') === 'G5' && G.trackOf('math', 'gcd:12,18') === 'G5' && G.trackOf('math', 'multiples:3') === 'G5', 'trackOf 數學');
ok(G.trackOf('english', 'tb:en-g7a-u2:fill:3') === 'J1' && G.trackOf('english', 'tb:hl-g7b-u1:ro:s1') === 'J1' && G.trackOf('english', 'en-g7a-u1') === 'J1' && G.trackOf('english', 'tb:hanlin-5-u1:fill:2') === 'G5' && G.trackOf('english', 'hanlin-6-u3') === 'G5', 'trackOf 英文課本');
ok(G.trackOf('english', 'word:apple') === '' && G.trackOf('english', 'phrase:look-up') === '' && G.trackOf('geo', 'm1') === '' && G.trackOf('finance', 'f1u1') === '' && G.trackOf('history', 'v1e1') === '' && G.trackOf('ai', 'x') === '', 'trackOf 不分年級（題庫字詞、地理、財商、歷史、AI）');
ok(G.trackOf('chinese', 'zh1-01') === 'G5' && G.trackOf('social', 'u3') === 'G5', 'trackOf 國語社會＝G5');

// 登記檔
const before = G.entries().length;
const em = require(path.join(root, 'grades', 'j1-math.js')), ee = require(path.join(root, 'grades', 'j1-english.js'));
ok(em.track === 'J1' && em.subj === 'math' && em.books.map(b => b.id).join() === 'g7a,g7b' && ee.subj === 'english' && ee.books.map(b => b.name).join() === '七上,七下', '登記檔空殼格式（§1-3）');
G.add(em); G.add(ee); G.add(em);
ok(G.entries().length === before + 2 && G.entries('math', 'J1').length === 1, 'add 去重');
ok(G.ready('math', 'J1') === em.ready && G.ready('english', 'G5') === false, 'ready 照登記檔');

// 沒登入：沒選過 → 不算選過、預設 G5
reset();
ok(!G.chosen() && G.main() === 'G5' && G.view() === 'G5' && G.tracks().join() === 'G5', '沒登入沒選過：G5、chosen=false（首頁會跳選擇卡）');
ok(G.setMain('J1') && G.chosen() && G.main() === 'J1' && G.view() === 'J1', 'setMain J1（首次選年級／家長卡）');
const s1 = JSON.parse(store.ke_settings);
ok(s1.gtrack === 'J1' && s1.gview === 'J1' && Object.keys(store).join() === 'ke_settings', '只寫 ke_settings（gtrack＋gview），不新增 key');
ok(events.includes('kids-grade-changed'), '改了發 kids-grade-changed');
ok(G.setView('G5') && G.view() === 'G5' && G.main() === 'J1', 'setView 只換檢視、主年級不變');
ok(!G.setView('J2') && !G.setMain('X') && G.view() === 'G5', '不認得的年級不收');
store.ke_settings = JSON.stringify({ rate: 1, subject: 'math', gview: 'zz' });
ok(G.view() === 'G5' && G.setView('J1') && JSON.parse(store.ke_settings).subject === 'math' && JSON.parse(store.ke_settings).rate === 1, '壞掉的 gview 回主年級；寫入保留其他設定');
store.ke_settings = 'not json';
ok(G.main() === 'G5' && G.view() === 'G5', 'ke_settings 壞掉不報錯');

// isPrep：比主年級高＝先修
reset(); G.setMain('G5');
ok(G.isPrep('J1') && !G.isPrep('G5'), '主年級 G5：J1 是先修');
G.setMain('J1');
ok(!G.isPrep('J1') && !G.isPrep('G5'), '主年級 J1：沒有先修');

// 登入：後端 tracks 為準，切換呼叫 setTracks
reset();
const calls = [];
let member = { name: 'x', grade: 'G5', tracks: ['G5'], grades_ok: ['G5', 'J1'] };
const mkAuth = (reply) => ({ configured: () => true, isLoggedIn: () => true, member: () => JSON.parse(store.kids_member), token: () => 'tok', api: (a, d) => { calls.push([a, d]); return { then: (f) => f(reply(d)) }; } });
store.kids_member = JSON.stringify(Object.assign({ exp: 9 }, member));
global.KidsAuth = mkAuth(d => ({ ok: true, tracks: d.tracks.split(','), grades_ok: ['G5', 'J1'] }));
ok(G.chosen() && G.main() === 'G5' && G.view() === 'G5', '登入＝已選（不跳選擇卡），用後端 tracks');
store.ke_settings = JSON.stringify({ gtrack: 'J1' });
ok(G.main() === 'G5', '登入時後端 tracks 蓋過本機 gtrack');
G.setView('J1');
ok(calls.length === 1 && calls[0][0] === 'setTracks' && calls[0][1].token === 'tok' && calls[0][1].tracks === 'G5,J1', '孩子切到 J1：setTracks G5,J1（主年級不變）');
ok(JSON.parse(store.kids_member).tracks.join() === 'G5,J1' && JSON.parse(store.kids_member).exp === 9 && G.main() === 'G5' && G.view() === 'J1', '會員快取更新、exp 保留');
G.setView('G5');
ok(calls.length === 1, '切回已在 tracks 的年級：不再呼叫後端');
G.setMain('J1');
ok(calls.length === 2 && calls[1][1].tracks === 'J1,G5' && G.main() === 'J1', '家長改主年級：setTracks J1,G5');
// 離線：本機快取先用著
reset();
store.kids_member = JSON.stringify({ exp: 9, grade: 'J2' });
global.KidsAuth = { configured: () => true, isLoggedIn: () => true, member: () => JSON.parse(store.kids_member), token: () => 't', api: () => ({ then: (f, r) => r(new Error('network')) }) };
ok(G.main() === 'J1' && /國二內容製作中/.test(G.madeNote()), '舊後端沒 tracks：註冊國二 → J1＋「國二內容製作中」');
G.setMain('G5');
ok(G.main() === 'G5', '離線改主年級：本機快取先生效');
// 收費開關（§7）
reset();
store.kids_member = JSON.stringify({ exp: 9, tracks: ['G5'], grades_ok: ['G5'] });
global.KidsAuth = mkAuth(() => null);
ok(!G.can('J1') && G.can('G5'), 'grades_ok 沒有 J1 → can(J1)=false');
ok(/data-lock="1"/.test(G.barHtml()) && /🔒/.test(G.barHtml()), '切換鈕上沒權限的年級顯示 🔒');
reset();
ok(G.can('J1') && G.can('G5'), '沒登入／舊後端 → 全開');

// order：目前年級＋不分年級在前、其他年級排後面（不隱藏）
const L = [{ t: 'a', tr: 'G5' }, { t: 'b' }, { t: 'c', tr: 'J1' }, { t: 'd', tr: 'G5' }];
ok(G.order(L, x => x.tr, 'G5').map(x => x.t).join('') === 'abdc' && G.order(L, x => x.tr, 'J1').map(x => x.t).join('') === 'bcad' && G.order(L, x => x.tr, 'J1').length === 4, 'order 穩定、不丟東西');
reset();
ok(G.tileText() === '國語・數學・英文<br>社會・自然・探索', '五年級首頁小字不變');
G.setView('J1');
ok(G.tileText() === '數學・英文・探索' && /國一數學內容製作中/.test(G.wipText('數學')), '國一首頁小字、製作中字樣');
ok(/🚀 國一先修/.test(G.barHtml()) && /aria-pressed="true">🚀/.test(G.barHtml()), '主年級 G5 看 J1：切換鈕顯示「🚀 國一先修」');
ok(/data-gmain="G5"/.test(G.parentHtml()) && /data-gmain="J1"/.test(G.parentHtml()) && /不用家長密碼/.test(G.parentHtml()), '家長卡兩顆按鈕');

// 宿主頁 script 標籤（WP0）：grades.js＋登記檔在 subjects.js 前；國一英文 10 支依序在 data/textbook.js 之後、data/oral.js 之前
const G7 = ['textbook-g7', 'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen'].map(f => `data/${f}.js`);
['index.html', 'mistakes.html', 'map.html'].forEach(f => {
  const h = fs.readFileSync(path.join(root, f), 'utf8'), at = s => { const m = new RegExp(`src="${s.replace(/[.\/]/g, '\\$&')}(\\?v=[0-9a-f]+)?"`).exec(h); return m ? m.index : -1; };   // 部署版有 ?v=
  const seq = ['data/textbook.js'].concat(G7).map(at);
  ok(seq.every((x, i) => x > 0 && (!i || x > seq[i - 1])) && (at('data/oral.js') < 0 || at('data/oral.js') > seq[seq.length - 1]), f + ': 國一英文 10 支依序載入');
  ok(at('grades.js') > 0 && at('grades/j1-math.js') > at('grades.js') && at('grades/j1-english.js') > at('grades.js') && (at('subjects.js') < 0 || at('subjects.js') > at('grades/j1-english.js')), f + ': grades.js＋登記檔');
  G7.forEach(s => ok(fs.existsSync(path.join(root, s)), s + ' 存在（空殼也要有，免得 404）'));
});

console.log(`grade-switch: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
