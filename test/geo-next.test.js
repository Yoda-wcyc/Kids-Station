// 每日清單地理「永遠在練比例尺」（12-08a）：node test/geo-next.test.js
//   舊版：下一組＝照單元順序第一個還有新題（學過不到 2 次）的組 → 比例尺 m2 有一題一直答錯，每天都被送回 m2，後面的單元輪不到；
//   而且那一組其他題都學會了，做完也不算今天的地理 1 組（geoSetNew 只看答對新題）。
//   新版：一組過關（最佳 ≥ 80）或做過 2 次就換下一組；做過幾次沒有紀錄 → 錯題本累計答錯 ≥ 2 次＝做過 2 次、今天有答錯＝今天先換；
//   開始時還沒做完的組，做完一定算（geo.js run.open）。比例尺 m2 移到地圖技能最後一個（id 不變）。
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const KD = require(path.join(root, 'kids-daily.js'))._core, SM = require(path.join(root, 'syncmerge.js')), KC = require(path.join(root, 'completion.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL geo-next:', m); } };
const U3 = [['m1', '方位', '地圖技能'], ['m2', '比例尺', '地圖技能'], ['m3', '經緯度', '地圖技能']];   // 固定三個單元：只測規則、不受順序調整影響
const now = Date.now(), day = SM.ddDay(now), dayOf = SM.ddDay, Y = now - 864e5 * 2;
const next = (geo, mk, units) => KD.nextGeo(geo, units || U3, mk, day, dayOf), call = (n, ...a) => typeof KD[n] === 'function' ? KD[n](...a) : 'no ' + n;   // call：舊版沒有 geoDone／geoToday → 回字串＝不成立
// ① m1 全部過關；m2 三組練習＋測驗都 ≥ 80，但 m2-p05 一直答錯（沒學會、錯題本 w 5）→ 新版連到 m3（舊版連 m2）
const geo1 = {}, gq1 = {};
['m1', 'm2'].forEach(u => ['p1', 'p2', 'p3', 't'].forEach(s => { geo1[u + s] = 90; KD.geoIds(u, s).forEach(id => { gq1[id] = 2; }); }));
gq1['m2-p05'] = 0;
const mk1 = { 'm2-p05': { c: 0, w: 5, t: Y, u: Y, p: { ty: 'mc', s: '比例尺' } } };
ok(next(geo1, mk1) === 'geo/unit.html?u=m3&tab=prac&set=p1', 'm2 有一題一直答錯、但 4 組都 ≥ 80 → 連到下一個單元 m3：' + next(geo1, mk1));
ok(next(Object.assign({}, geo1, { m2t: undefined }), mk1) === 'geo/unit.html?u=m2&tab=exam&set=t', 'm2 三組練習 ≥ 80、測驗還沒考 → 下一組是 m2 測驗（不是又回 m2 練習）');
// ② 沒過關的組：第一次做完 70 → 明天照樣是它；今天做過（今天答錯）→ 今天先換下一組；累計答錯 ≥ 2 次＝做過 2 次 → 換
const geo2 = { m1p1: 70 }, wrong = (w, t) => ({ 'm1-p03': { c: 0, w, t, u: t } });
ok(next(geo2, wrong(1, Y)) === 'geo/unit.html?u=m1&tab=prac&set=p1', '70 分、昨天做的 → 今天還是 m1 第 1 組（第 2 次）');
ok(next(geo2, wrong(1, now)) === 'geo/unit.html?u=m1&tab=prac&set=p2' && call('geoToday', geo2, wrong(1, now), 'm1', 'p1', day, dayOf) === true, '70 分、今天做的 → 今天換下一組（m1 第 2 組，一樣在練習分頁）');
ok(next({ m1p1: 70, m1p2: 90, m1p3: 90 }, wrong(1, now)) === 'geo/unit.html?u=m1&tab=exam&set=t', '今天做過的沒過關組跳過 → m1 測驗');
ok(next({ m1p1: 70, m1p2: 90, m1p3: 90, m1t: 90 }, wrong(1, now), [U3[0]]) === 'geo/unit.html?u=m1&tab=prac&set=p1', '（只有 m1 一個單元）其他組都做完、只剩今天做過的那組 → 回它再做一次（不是首頁）');
ok(call('geoDone', geo2, wrong(2, Y), 'm1', 'p1') === true && next({ m1p1: 70, m1p2: 90, m1p3: 90, m1t: 90 }, wrong(2, Y)) === 'geo/unit.html?u=m2&tab=prac&set=p1', '同一題累計答錯 2 次＝做過 2 次 → 換下一個單元');
ok(call('geoDone', {}, wrong(2, Y), 'm1', 'p1') === false && call('geoToday', {}, wrong(1, now), 'm1', 'p1', day, dayOf) === false, '沒有分數（沒做完過一輪、只在錯題本答錯）→ 不算做過');
// ③ 全部做完 → 地理首頁、那一列算全部學會（清單不會要你做一組卻連到首頁）
const all = {}; KC.GEO_UNITS.forEach(([u]) => ['p1', 'p2', 'p3', 't'].forEach(s => { all[u + s] = 85; }));
ok(/^index\.html#s\/geo$/.test(KD.nextGeo(all, KC.GEO_UNITS, {}, day, dayOf)), '72 組都 ≥ 80 → 連到地理首頁');
ok(KD.geoFull({}, KC.GEO_UNITS, all, {}) && KD.fullOf({ done: { geo: all }, units: KC.GEO_UNITS }).g, '72 組都做完 → 地理那一列算全部學會');
const all2 = Object.assign({}, all, { w7t: 60 });
ok(/u=w7&tab=exam/.test(KD.nextGeo(all2, KC.GEO_UNITS, {}, day, dayOf)) && !KD.geoFull({}, KC.GEO_UNITS, all2, {}), '還有一組沒做完 → 連那一組、那一列照舊要做');
ok(KD.geoFull({}, KC.GEO_UNITS, all2, { 'w7-t04': { c: 0, w: 2, t: Y, u: Y } }) && /#s\/geo$/.test(KD.nextGeo(all2, KC.GEO_UNITS, { 'w7-t04': { c: 0, w: 2, t: Y, u: Y } }, day, dayOf)), '沒過關但做過 2 次也算做完 → 首頁');
// ④ 比例尺 m2 移到地圖技能最後：方位 → 經緯度 → 等高線與地形圖 → 圖例與地圖種類 → 比例尺；id 不變
ok(KC.GEO_UNITS.filter(x => x[2] === '地圖技能').map(x => x[0] + x[1]).join(' ') === 'm1方位 m3經緯度 m4等高線與地形圖 m5圖例與地圖種類 m2比例尺', '地圖技能順序：' + KC.GEO_UNITS.slice(0, 5).map(x => x[1]).join('→'));
const ev = KC.evaluate('geo:m2', {}, { done: { geo: { m2p1: 80, m2p2: 80, m2p3: 80, m2t: 80 } } });
ok(ev && ev.status === 'done', '舊的完成紀錄（key m2p1…）照樣對到比例尺：' + (ev && ev.status));
// ⑥ 12-11e kids-lock 鎖住的練習不連：m1 三組練習 70 分（沒過關、錯題本推不出做過 2 次 → geoDone 說還沒做完），但第 3 組這一輪做滿 2 次（kids_done.n.gm＝'2'）→ kids-lock 鎖住 m1 練習
const KL = require(path.join(root, 'kids-lock.js'));
const done6 = { geo: { m1p1: 70, m1p2: 70, m1p3: 70 }, n: { gm: '2' } }, L6 = KL.lookup({}, { done: done6 }), lk6 = u => L6.state('geo:' + u).locked;
ok(lk6('m1') && !lk6('m3'), '⑥ kids-lock：m1 練習鎖住、m3 沒鎖');
ok(KD.nextGeo(done6.geo, U3, {}, day, dayOf, lk6) === 'geo/unit.html?u=m1&tab=exam&set=t', '⑥ m1 練習鎖住 → 連 m1 單元測驗（測驗不鎖），不連鎖住的練習第 1 組：' + KD.nextGeo(done6.geo, U3, {}, day, dayOf, lk6));
ok(KD.nextGeo(Object.assign({ m1t: 90 }, done6.geo), U3, {}, day, dayOf, lk6) === 'geo/unit.html?u=m2&tab=prac&set=p1', '⑥ m1 測驗也過了 → 下一個單元 m2');
ok(KD.nextGeo(done6.geo, U3, {}, day, dayOf) === 'geo/unit.html?u=m1&tab=prac&set=p1', '⑥ 不給 locked＝照舊（不看鎖）');
ok(KD.geoDone(done6.geo, {}, 'm1', 'p1') === false && !KD.geoFull({}, U3, done6.geo, {}), '⑥ 完成標準不變：鎖住的組照樣算還沒做完');
console.log(`geo-next: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
