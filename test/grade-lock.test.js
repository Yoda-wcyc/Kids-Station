// 🔒 帳號鎖定年級：grades.js 的判斷、kids-auth.js 換帳號／升級的處理。node test/grade-lock.test.js（畫面在 test/grade-lock-browser.js）
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };
const store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
global.addEventListener = () => { }; global.dispatchEvent = () => { }; global.Event = function (t) { this.type = t; };
const G = require(path.join(root, 'grades.js')); global.KidsGrades = G;
fs.readdirSync(path.join(root, 'grades')).filter(f => /\.js$/.test(f)).forEach(f => vm.runInThisContext(fs.readFileSync(path.join(root, 'grades', f), 'utf8').replace(/\bwindow\b/g, 'globalThis')));
const EXP = Math.floor(Date.now() / 1000) + 9e6;
const as = m => { Object.keys(store).forEach(k => delete store[k]); if (m) { store.kids_jwt = 'x.' + Buffer.from(JSON.stringify({ sub: 'K1', exp: EXP })).toString('base64') + '.x'; store.kids_member = JSON.stringify(Object.assign({ pub_id: 'K1', exp: EXP }, m)); } };
const lk = (now, extra, grade) => as({ grade: grade || now, tracks: [{ G5: 'G5', G6: 'G5', J1: 'J1', J2: 'J2', J3: 'J2' }[now]], grade_lock: true, grade_now: now, grades_open: [now].concat(extra || []) });
const BOOKS = ['g5a1', 'g5b2', 'g6a3', 'g6b1', 'g7a1', 'g7b2', 'g8a1', 'g9a1'], see = xs => xs.filter(x => G.allowed('math', x)).join();

// 沒登入、沒有 grade_lock、grade_lock 不是 true：什麼都不擋、名稱照舊
[null, { grade: 'G5', tracks: ['G5'] }, { grade: 'G5', tracks: ['G5'], grade_lock: false, grade_now: 'G5', grades_open: ['G5'] }].forEach((m, i) => {
  as(m); ok(G.lock() === null && see(BOOKS) === BOOKS.join() && G.g5Name() === '五六年級' && G.NAMES.G5 === '五年級' && G.ISLANDS[0].name === '五六年級島' && G.TRACKS.length === 4 && G.urlOk('/math/grade.html', '?u=g9a1'), '沒鎖定照舊 ' + i);
});
as({ grade: 'J1', tracks: ['J1'], grade_lock: true, grade_now: 'J1', grades_open: ['J1'], exp: 5 }); ok(G.lock() === null, '票過期＝沒登入');

// 每個年級只看得到自己的冊
[['G5', 'g5a1,g5b2', '五年級島', 'G5'], ['G6', 'g6a3,g6b1', '六年級島', 'G5'], ['J1', 'g7a1,g7b2', '', 'J1'], ['J2', 'g8a1', '', 'J2'], ['J3', 'g8a1,g9a1', '', 'J2,J3']].forEach(([g, w, n, t]) => {
  lk(g); ok(see(BOOKS) === w, g + ' 看得到 ' + see(BOOKS)); ok(G.TRACKS.join() === t, g + ' 的島 ' + G.TRACKS); if (n) ok(G.ISLANDS[0].name === n, g + ' 島名 ' + G.ISLANDS[0].name);
  ok(G.only([{ key: 'g5a1' }, { key: 'g6a1' }], x => x.key, { subject: 'math', island: 'g5' }).length === (n ? 1 : G.only([{ key: 'g5a1' }], x => x.key, { subject: 'math', island: 'g5' }).length), g + ' only() 沿用同一套');
  ok((G.barHtml() === '') === (t.indexOf(',') < 0), g + ' 只有一座島＝沒有頂列');
});
// 各科怎麼標年級（範圍表.md）
lk('G5'); const T = [['english', 'tb:hanlin-5-u1', 1], ['english', 'hanlin-6-u2', 1], ['english', 'tb:hanlin-7-u1', 0], ['social', 'u9', 1], ['social', 'mm:social:u10', 0], ['science', 'n8', 1], ['science', 'mm:science:n9', 0], ['math', 'balance', 1], ['math', 'multiply', 1], ['math', 'ops-daily', 1], ['math', 'mg:g5a8-samep3', 1], ['english', 'word:apple', 1], ['chinese', 'zh1-01', 1], ['geo', 'm1', 1], ['history', 'v1e1', 1], ['gept', 'er:e001:q1', 1], ['chinese', 'c5zy1', 1], ['gept', 'er:j001:q1', 0], ['english', 'j061', 0]];
ok(T.every(([s, k, w]) => G.allowed(s, k) === !!w), '五年級各科：' + T.filter(([s, k, w]) => G.allowed(s, k) !== !!w));
lk('G6'); ok(T.every(([s, k, w]) => G.allowed(s, k) === (['balance', 'multiply'].includes(k) ? false : /hanlin|u9$|u10$|n8$|n9$/.test(k) ? !w : !!w)), '六年級各科：冊別相反、不分年級的都在');
// 多開
lk('G5', ['J1']); ok(see(BOOKS) === 'g5a1,g5b2,g7a1,g7b2' && G.TRACKS.join() === 'G5,J1' && G.barHtml() !== '' && G.main() === 'G5' && G.isPrep('J1'), '五年級＋國一：兩座島、國一算先修');
lk('G5', ['G6']); ok(see(BOOKS) === 'g5a1,g5b2,g6a3,g6b1' && G.g5Name() === '五六年級' && G.barHtml() === '', '五年級＋六年級：同一座五六年級島');
// 四年級以下、其他：看五年級課程，但不說是五年級
['G4', 'K', 'other'].forEach(g => { lk('G5', [], g); ok(G.ownText() === '看五年級課程' && /看的是五年級課程/.test(G.blockHtml()), g + ' 的說法'); });
lk('G6', [], 'G5'); ok(G.ownText() === '六年級' && /是六年級/.test(G.blockHtml()), '顯示用 grade_now，不用 grade');
// 網址
lk('G5'); const U = [['/math/grade.html', '?u=g5a1', 1], ['/math/grade.html', '?u=g6a1', 0], ['/math/grade.html', '?daily=ops', 1], ['/math/multiples.html', '', 1], ['/mindmap/social.html', '?u=u10', 0], ['/mindmap/science.html', '?u=n8', 1], ['/mindmap/science7.html', '', 0], ['/exam.html', '?u=mg:g6a1', 0], ['/mistakes.html', '?t=J1', 0], ['/geo/index.html', '', 1], ['/index.html', '', 1]];
ok(U.every(([p, q, w]) => G.urlOk(p, q) === !!w), '五年級網址：' + U.filter(([p, q, w]) => G.urlOk(p, q) !== !!w));
lk('G6'); ok(G.urlOk('/math/grade.html', '?daily=ops') && !G.urlOk('/math/multiples.html', ''), '六年級：每日四則運算可以、五上舊頁不行');
// 家長區：沒有換年級的鈕
lk('G5', ['J1']); ok(/五年級（要更改請聯絡我們）/.test(G.parentHtml().replace(/<[^>]+>/g, '')) && !/data-gmain/.test(G.parentHtml()) && /國一/.test(G.parentHtml()) && /support\.html/.test(G.parentHtml()), '家長區年級卡');
as({ grade: 'G5', tracks: ['G5'] }); ok(/data-gmain/.test(G.parentHtml()), '沒鎖定：家長區照舊可以換');
// 不改紀錄、設定
lk('J1'); store.ke_settings = JSON.stringify({ gview: 'G5', gtrack: 'G5' }); const s0 = JSON.stringify(store); G.view(); G.main(); G.tracks(); G.only([], null, {}); G.setMain('G5'); ok(G.view() === 'J1' && G.main() === 'J1' && JSON.stringify(store) === s0, '上一個年級的設定不算數，也不改存檔');
// 首頁遊樂園（app.js pHome 那兩行直接拿來跑）：鎖定的國中＝三個遊戲、沒有 Scratch；其他科都不在裡面；沒鎖定的國中照舊沒有
{
  const app = require('fs').readFileSync(require('path').join(__dirname, '../app.js'), 'utf8'), pick = re => (re.exec(app) || [''])[0];
  const f = new Function('window', pick(/const KG = window\.KidsGrades, isl5 = .*;/) + pick(/const park = isl5.*?;/) + `return !park ? '' : window.KidsActs.game${pick(/\.filter\(g => isl5 .*?'scratch-td'\)/)}.map(g => g.id).join()`);
  const home = () => f({ KidsGrades: G, KidsActs: { game: ['scratch-td', 'hero-island', 'hero-world', 'kids-town'].map(id => ({ id })) } }), three = 'hero-island,hero-world,kids-town';
  ['J1', 'J2', 'J3'].forEach(g => { lk(g); ok(home() === three, g + ' 首頁遊樂園：' + home()); }); ['G5', 'G6'].forEach(g => { lk(g); ok(home() === 'scratch-td,' + three, g + ' 首頁遊樂園照舊：' + home()); });
  as(null); store.ke_settings = JSON.stringify({ gtrack: 'J1' }); ok(G.main() === 'J1' && home() === '', '沒鎖定的國一照舊沒有遊樂園'); as({ grade: 'G5', tracks: ['G5'] }); ok(home() === 'scratch-td,' + three, '沒鎖定的五年級照舊');
}
console.log(`grade-lock：${pass} 過、${fail} 錯`); process.exit(fail ? 1 : 0);
