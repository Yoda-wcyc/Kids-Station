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
ok(G.trackOf('english', 'word:apple') === '' && G.trackOf('english', 'phrase:look-up') === '' && G.trackOf('geo', 'm1') === 'G5' && G.trackOf('finance', 'f1u1') === 'G5' && G.trackOf('history', 'v1e1') === 'G5' && G.trackOf('ai', 'x') === 'G5' && G.trackOf('game', 'x') === 'G5' && G.trackOf('scratch', 'x') === 'G5' && G.SHARED.length === 0, 'trackOf 不分年級＝題庫字詞；地理、歷史漫畫、財商、AI、遊樂園、Scratch＝G5（12-04 再追加：只在五六年級島，沒有共用港口）');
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
ok(G.tileText() === '數學・英文' && /國一數學內容製作中/.test(G.wipText('數學')), '國一首頁小字（12-04 再追加：只列國一 ready 的科，國一數學、英文登記檔 ready；沒有探索）、製作中字樣');
ok(G.barHtml().includes('國一島<small>先修</small>') && /aria-pressed="true">國一島/.test(G.barHtml()),'主年級 G5 看 J1：切換鈕顯示「國一島」＋小字「先修」');
ok(/data-gmain="G5"/.test(G.parentHtml()) && /data-gmain="J1"/.test(G.parentHtml()) && /不用家長密碼/.test(G.parentHtml()), '家長卡兩顆按鈕');

// 宿主頁 script 標籤（WP0）：grades.js＋登記檔在 subjects.js 前；國一英文 10 支依序在 data/textbook.js 之後、data/oral.js 之前
const G7 = ['textbook-g7', 'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen'].map(f => `data/${f}.js`);
const G8 = G7.map(f => f.replace('-g7', '-g8'));
['index.html', 'mistakes.html', 'map.html'].forEach(f => {
  const h = fs.readFileSync(path.join(root, f), 'utf8'), at = s => { const m = new RegExp(`src="${s.replace(/[.\/]/g, '\\$&')}(\\?v=[0-9a-f]+)?"`).exec(h); return m ? m.index : -1; };   // 部署版有 ?v=
  const seq = ['data/textbook.js'].concat(G7, G8).map(at);   // 國二英文 10 支接在國一之後（E8-P）
  ok(seq.every((x, i) => x > 0 && (!i || x > seq[i - 1])) && (at('data/oral.js') < 0 || at('data/oral.js') > seq[seq.length - 1]), f + ': 國一、國二英文 20 支依序載入');
  ok(at('grades.js') > 0 && at('grades/j1-math.js') > at('grades.js') && at('grades/j1-english.js') > at('grades.js') && (at('subjects.js') < 0 || at('subjects.js') > at('grades/j1-english.js')), f + ': grades.js＋登記檔');
  G7.concat(G8).forEach(s => ok(fs.existsSync(path.join(root, s)), s + ' 存在（空殼也要有，免得 404）'));
  ok(at('grades/j2-english.js') > at('grades.js') && (at('subjects.js') < 0 || at('subjects.js') > at('grades/j2-english.js')), f + ': 國二英文登記檔（grades.js 後、subjects.js 前）');
});

// 國文登記檔（JC-W）＋J2 線：要放最後——上面的斷言假設沒有 J2
const zh1 = require(path.join(root, 'grades', 'j1-chinese.js')), zh2 = (() => { const K = global.KidsGrades; delete global.KidsGrades; try { return require(path.join(root, 'grades', 'j2-chinese.js')); } finally { global.KidsGrades = K; } })();   // 國二國文已 ready：require 時別讓它自己 add（會直接開 J2 線），下面先模擬沒開再 add
ok(zh1.track === 'J1' && zh1.subj === 'chinese' && zh2.track === 'J2' && zh2.subj === 'chinese' && zh1.ready === false && zh2.ready === false && zh1.books.concat(zh2.books).filter(b => G.bookReady(/^g7/.test(b.id) ? zh1 : zh2, b)).map(b => b.id).join() === 'g7a,g7b,g8a,g8b', '國文登記檔：J1／J2 各一支、12-04 四冊全開');
const zr0 = zh1.books.concat(zh2.books).map(b => b.ready);   // 測完照這份還原
zh2.books.forEach(b => { b.ready = false; });   // 先模擬國二國文還沒開，測「沒 ready 冊不開 J2 線」；真實狀態在還原後另驗
G.add(zh1); G.add(zh2);
reset(); G.setView('J1');
ok(G.TRACKS.join() === 'G5,J1' && G.ready('chinese', 'J1') && !G.ready('chinese', 'J2') && G.tileText() === '國文・數學・英文', '模擬國二國文沒開：國一有國文（首頁小字加國文）、國二沒有、不開 J2 線');
ok(G.bookReady({ ready: false }, { ready: true }) && !G.bookReady({ ready: true }, { ready: false }) && G.bookReady({ ready: true }, {}) && !G.bookReady({}, {}), 'bookReady：冊有寫照冊、沒寫跟登記檔');
// 模擬國文上線（測完還原）：J1 只開七上、J2 只開八上。線是 add 時決定的 → 改完 ready 再 add 一支探針登記
ok(G.entries('chinese').length === 2, '國文兩支登記');
zh1.books.forEach(b => { b.ready = b.id === 'g7a'; });
zh2.books.forEach(b => { b.ready = b.id === 'g8a'; });
G.add({ track: 'J2', subj: 'probe-none', ready: false, books: [{ id: 'g8a' }] });
ok(G.TRACKS.indexOf('J2') < 0, '沒有 ready 冊的登記不開 J2 線');
G.add({ track: 'J2', subj: 'probe', ready: false, books: [{ id: 'g8a', ready: true }] });
ok(G.TRACKS.join() === 'G5,J1,J2', '任一科國二有 ready 的冊 → 開 J2 線（排在 J1 後）');
ok(G.ready('chinese', 'J1') && G.ready('chinese', 'J2') && G.tileText() === '國文・數學・英文', '國文一冊 ready 就算這年級有國文；首頁小字加「國文」');
ok(G.viewFor('math', 'J2') === 'J2' && G.viewFor('english', 'J2') === 'J1' && G.viewFor('chinese', 'J2') === 'J2' && G.viewFor('math', 'J1') === 'J1' && G.viewFor('math', 'G5') === 'G5', 'viewFor：國二英文退回國一、國文用國二；數學不借用（12-04 再追加，國二數學＝J2 製作中）');
reset();
store.kids_member = JSON.stringify({ exp: 9, grade: 'J2' });
global.KidsAuth = { configured: () => true, isLoggedIn: () => true, member: () => JSON.parse(store.kids_member), token: () => 't', api: () => ({ then: (f, r) => r(new Error('network')) }) };
ok(G.main() === 'J2' && G.view() === 'J2' && G.madeNote() === '', '註冊國二（舊後端沒 tracks）＋J2 線開了 → 主年級 J2、不再顯示製作中');
store.kids_member = JSON.stringify({ exp: 9, grade: 'J3' });
ok(G.main() === 'J2' && /國三內容製作中，先給你國二/.test(G.madeNote()), '註冊國三 → J2＋「國三內容製作中」');
ok(G.setView('J2') && /data-grade="J2" aria-pressed="true">國二島</.test(G.barHtml()), '頂列出現國二島');
reset(); G.setMain('J1');
ok(G.isPrep('J2') && ['國二島<small>先修</small>', '國一島</button>', '五六年級島<small>複習</small>'].every(x => G.barHtml().includes(x)),'主年級 J1：國二島標先修、五六年級島標複習、國一島不標');
zh1.books.concat(zh2.books).forEach((b, i) => { if (zr0[i] == null) delete b.ready; else b.ready = zr0[i]; });   // 還原成登記檔原樣
ok(G.ready('chinese', 'J1') && G.ready('chinese', 'J2'), '測完還原：國一、國二國文都 ready');
{ // 真實登記檔（四冊全開）：新的 grades.js 只 add 國文兩支 → 開 J2 線
  const p = require.resolve(path.join(root, 'grades.js')); delete require.cache[p]; const G2 = require(p); delete require.cache[p];
  G2.add(zh1); G2.add(zh2);
  ok(G2.TRACKS.join() === 'G5,J1,J2' && G2.viewFor('chinese', 'J2') === 'J2', '真實登記檔：國二國文 ready → 開 J2 線、J2 國文用國二');
}
// 國二英文登記檔（E8-P）：ready 跟著登記檔；ready 後 J2 檢視英文用國二、數學照樣退回國一
const en2 = require(path.join(root, 'grades', 'j2-english.js'));
G.add(en2);
ok(en2.track === 'J2' && en2.subj === 'english' && en2.books.map(b => b.id).join() === 'g8a,g8b' && G.ready('english', 'J2') === !!en2.ready && G.viewFor('english', 'J2') === (en2.ready ? 'J2' : 'J1') && G.viewFor('math', 'J2') === 'J2' && G.trackOf('english', 'tb:en-g8b-u6:x') === 'J2' && G.bookTrack('八上') === 'J2', '國二英文登記檔：ready:' + en2.ready + '、J2 英文 → ' + G.viewFor('english', 'J2') + '、數學 → J1');
// 宿主頁：index.html 載入兩支國文登記檔（grades.js 之後、subjects.js 之前）
{
  const h = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), at = s => h.indexOf(`src="${s}`);
  ok(at('grades/j1-chinese.js') > at('grades.js') && at('grades/j2-chinese.js') > at('grades.js') && at('subjects.js') > at('grades/j2-chinese.js') && at('completion.js') > at('grades/j2-chinese.js'), 'index.html 載入國文登記檔（grades.js 後、subjects.js／completion.js 前）');
}

console.log(`grade-switch: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
