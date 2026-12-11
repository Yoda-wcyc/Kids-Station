// 12-09a：node test/today-line.test.js
//   ① 每日地理的連結帶 &set=（p1～p3＝練習第幾組、t＝單元測驗），單元頁直接開那一組（舊版只到 &tab=，孩子要自己找第幾組）
//   ② 家長頁「今天」那一行：有 need() 的列寫「（還要：…）」，跟首頁清單同一句（舊版只寫「財商 0/1」）；過去的日子照舊
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const KD = require(path.join(root, 'kids-daily.js'))._core, SM = require(path.join(root, 'syncmerge.js')), KC = require(path.join(root, 'completion.js'));
global.window = global.window || {}; window.KESyncMerge = SM;   // finTimes／finNeed 讀 KESyncMerge
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL today-line:', m); } };
const GU = KC.GEO_UNITS, now = Date.now(), day = SM.ddDay(now), dayOf = SM.ddDay;
const next = (geo, mk) => KD.nextGeo(geo, GU, mk || {}, day, dayOf);

// ① 地理連結帶組別
ok(next({}) === 'geo/unit.html?u=m1&tab=prac&set=p1', '沒做過 → m1 練習第 1 組：' + next({}));
ok(next({ m1p1: 90 }) === 'geo/unit.html?u=m1&tab=prac&set=p2', 'm1 第 1 組過關 → 第 2 組：' + next({ m1p1: 90 }));
ok(next({ m1p1: 90, m1p2: 85 }) === 'geo/unit.html?u=m1&tab=prac&set=p3', '→ 第 3 組：' + next({ m1p1: 90, m1p2: 85 }));
ok(next({ m1p1: 90, m1p2: 85, m1p3: 80 }) === 'geo/unit.html?u=m1&tab=exam&set=t', '練習都過關 → 單元測驗：' + next({ m1p1: 90, m1p2: 85, m1p3: 80 }));
ok(next({ m1p1: 70 }, { 'm1-p03': { c: 0, w: 1, t: now, u: now } }) === 'geo/unit.html?u=m1&tab=prac&set=p2', '今天做過沒過關的第 1 組 → 今天先開第 2 組（舊版連結看不出來）');
const all = {}; GU.forEach(([u]) => ['p1', 'p2', 'p3', 't'].forEach(s => { all[u + s] = 90; }));
ok(next(all) === 'index.html#s/geo', '全部做完 → 地理首頁（不帶 set）');
ok(GU.every(([u]) => ['p1', 'p2', 'p3', 't'].every(s => { const g = Object.assign({}, all); delete g[u + s]; return next(g) === `geo/unit.html?u=${u}&tab=${s === 't' ? 'exam' : 'prac'}&set=${s}`; })), '72 組每一組都連得到自己（set 跟 tab 一致）');

// ② 家長頁「今天」那一行
const G = KD.goalOn({}, '261209');   // 預設：英文 30（單字 20、句型 5、片語 5）、數學、閱讀 2、歷史、地理、財商…
const D = { e: [30, 30], d: [8, 8], j: [11, 11], p: [11, 11], k: [0, 0] };
const C = () => KD.checkDay(D, 0, G, null, '261209', 'G5');
const past = KD.checkText(C()), half = { f1u1: 'p' };
const todayT = KD.checkText(C(), KD.finNeed({}, half));
ok(/英文 30\/30（還要：單字 12 題）/.test(todayT), '今天：英文 30/30（還要：單字 12 題）＝ ' + todayT);
ok(/財商 0\/1（還要：看完漫畫（最後一格按「看完了 ✓」））/.test(todayT), '今天：財商 0/1（還要：看完漫畫…）');
ok(/財商 0\/1（還要：看完漫畫＋測驗 5 題對 4 題，才算 1 單元）/.test(KD.checkText(C(), KD.finNeed({}, {}))), '今天、還沒開始的財商：整個要做什麼');
ok(/財商 0\/1（還要：測驗 5 題對 4 題才算）/.test(KD.checkText(C(), KD.finNeed({}, { f1u1: 'c' }))), '今天、只差測驗');
ok(/地理 0\/1（還要：做完 1 組地理練習或單元測驗（10 題，分數不限；挑還沒考到 80 分、也還沒做過 2 次的組））/.test(todayT), '12-11b 地理也有 need()（這裡沒給入口＝通用句子；寫哪一組見 need-more.test）');
ok(past === KD.checkText(C(), null) && /英文 30\/30（單字 8\/20、句型 11\/5 ✓、片語 11\/5 ✓）/.test(past) && /財商 0\/1$/.test(past) && !/還要/.test(past), '過去的日子（不給 fin）照舊：' + past);
// 每一列的「還要」＝ need(r)（跟首頁清單、學習島說明卡同一個函式）
const c2 = C(); c2.rows.forEach(r => { if (r.key === 'k') r.fin = KD.finNeed({}, half); });
ok(c2.rows.filter(r => KD.need(r)).every(r => todayT.includes(r.name + ' ' + (r.key === 'r' && !r.n ? '未完成' : r.n + '/' + r.goal) + '（還要：' + KD.need(r) + '）')), '「還要」的字＝need(r)');   // 閱讀 0 篇寫「未完成」（12-11b 起閱讀也有 need）
// 數學「其中」（12-08 前的乘法＋異分母）也一樣
const GM = KD.goalOn({}, '261130'), DM = { m: [30, 30], u: [25, 25], f: [5, 5] }, tm = KD.checkText(KD.checkDay(DM, 0, GM, null, '261130', 'G5'), '');
ok(/數學 30\/30（還要：異分母加減 5 題）/.test(tm), '數學有「其中」：數學 30/30（還要：異分母加減 5 題）＝ ' + tm);
// view()：只有今天那一行寫「還要」，昨天同樣的資料照舊
let dd = {}; const T0 = Date.UTC(2026, 11, 9, 4), T1 = T0 - 864e5;
[[T0], [T1]].forEach(([t]) => { for (let i = 0; i < 30; i++) dd = SM.ddAdd(dd, 'x', t, 'e', true); for (let i = 0; i < 8; i++) dd = SM.ddAdd(dd, 'x', t, 'd', true); });
const V = KD.view({ dd, ev: {}, today: '261209', dg: {}, done: {}, step: half, main: 'G5', dayOf });
const vt = V.rows.find(r => r.day === '261209'), vy = V.rows.find(r => r.day === '261208');
ok(vt && /英文 30\/30（還要：單字 12 題/.test(vt.check) && /財商 0\/1（還要：看完漫畫/.test(vt.check), 'view 今天：' + (vt && vt.check));
ok(vy && !/還要/.test(vy.check) && /英文 30\/30（單字 8\/20/.test(vy.check), 'view 昨天照舊：' + (vy && vy.check));
console.log(`today-line: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
