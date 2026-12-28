// anim-AD.test.js — 🎬 AD 速率：一分鐘一分鐘走、一秒一秒走重算（70、80、900、15、20），途中每一刻的人和車都在對的位置，練習每題只有一個對（node test/anim-AD.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AD.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AD:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), near = (a, b) => Math.abs(a - b) <= 0.11;
const mid = (i, p) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), lin = S.steps[i].lin || [], v = {}; Object.keys(b).forEach(x => { v[x] = lin.includes(x) ? a[x] + (b[x] - a[x]) * p : b[x]; }); return v; };
const draw = v => S.draw(typeof v === 'number' ? A.stateAt(S, v) : v, A.h);
const heads = (s, c) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="9" fill="([^"]*)"/g)].filter(m => m[3] === c).map(m => +m[1]);
const rects = (s, fill, ht) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].filter(m => m[5] === fill && +m[4] === ht).map(m => ({ x: +m[1], w: +m[3] }));
// 分一分：每分鐘走 r 公尺，走 n 次剛好 d 公尺，r 只有一個
const per = (d, n) => { const o = []; for (let r = 1; r <= d; r++) { let s = 0; for (let i = 0; i < n; i++) s += r; if (s === d) o.push(r); } return o; };
ok(per(350, 5).join() === '70' && per(320, 4).join() === '80' && k.va === 70 && k.vb === 80 && k.da === 350 && k.ta === 5 && k.db === 320 && k.tb === 4, '70 and 80 metres per minute');
ok(per(54000, 60).join() === '900' && per(900, 60).join() === '15' && k.mm === 900 && k.ms === 15 && 15 * 3600 === k.kmh * 1000, '54 km/h = 900 m/min = 15 m/s');
let km = 0; for (let i = 0; i < 20; i++) km += 60 * 1000 / 60; ok(km === 20000 && k.go === 20, '20 minutes at 60 km/h = 20 km');

// 圖：人在途中的位置符合各自的速率；乙 4 分鐘就停
for (let p = 0; p <= 1.0001; p += 0.05) { const m = p * 5, s = draw(mid(1, p)), a = heads(s, C.blue), b = heads(s, C.pri); ok(a.length === 1 && b.length === 1 && near(a[0], k.X0 + 70 * m * k.SC) && near(b[0], k.X0 + 80 * Math.min(4, m) * k.SC), `walk ${m.toFixed(2)} min: ${a} ${b}`); }
for (let p = 0.6; p <= 1.0001; p += 0.1) { const m = p * 2 - 1, s = draw(mid(4, p)), a = heads(s, C.blue), b = heads(s, C.pri); ok(a.length === 1 && near(a[0], k.X0 + 70 * m * k.SC1) && near(b[0], k.X0 + 80 * m * k.SC1), `zoomed 1st minute ${m.toFixed(2)}: ${a} ${b}`); }
ok(rects(draw(1), C.blueL, 32).length === 5 && rects(draw(1), C.priL, 32).length === 4 && rects(draw(1), C.blueL, 32).every(r => near(r.w, 98)) && rects(draw(1), C.priL, 32).every(r => near(r.w, 112)), '5 cells of 70 m and 4 cells of 80 m');
ok(rects(draw(2), C.noL, 32).length === 1 && near(rects(draw(2), C.noL, 32)[0].x, k.X0 + 280 * k.SC), 'the extra 5th minute is marked');
const ticks = (s, y1, y2) => [...s.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].filter(m => +m[2] === y1 && +m[4] === y2).map(m => +m[1]);
const even = a => a.length === 61 && a.every((x, i) => near(x, k.B0 + i * (k.B1 - k.B0) / 60));
ok(even(ticks(draw(5), 84, 98)) && [218, 352].every(y => ticks(draw(5), y, y + 14).length === 0), 'step 6: only the hour row is cut into 60 equal parts');
ok([84, 218].every(y => even(ticks(draw(6), y, y + 14))) && ticks(draw(6), 352, 366).length === 0, 'step 7: hour and minute rows are cut into 60, the second row is not cut');
{ const r = rects(draw(6), C.purL, 14); ok(r.length === 1 && near(r[0].x, k.B0) && near(r[0].w, k.B1 - k.B0) && draw(6).includes(`>${k.ms} 公尺<`), 'step 7: the second row is one full 15 m strip'); }
ok(ticks(draw(8), 118, 156).map(x => Math.round((x - k.B0) / (k.B1 - k.B0) * 60)).join() === '0,20,40,60' && draw(8).includes('>20 分<') && draw(8).includes('>20 公里<'), 'trip ruler');
for (let p = 0.1; p <= 1.0001; p += 0.1) { const g = rects(draw(mid(8, p)), C.okL, 22); ok(g.length === 1 && near(g[0].w, 20 * p / 60 * (k.B1 - k.B0)), 'car at ' + (20 * p).toFixed(1) + ' km'); }

// 說明文字
ok(t[0].includes('5 分鐘走 350') && t[0].includes('4 分鐘走 320') && t[3].includes('350÷5＝70') && t[3].includes('320÷4＝80') && t[4].includes('乙走 80 公尺，甲走 70 公尺') && t[5].includes('54000÷60＝900') && t[6].includes('900÷60＝15') && t[7].includes(`60×20＝${60 * 20} `) && t[8].includes('[[1/3]]') && 20 * 3 === 60 && t[8].includes('20 公里'), 'step text');

// 練習
const [P1, P2, P3] = S.prac;
ok(P1.calc.x === 36 && P1.q.includes('36 公里') && P1.ans[0] * 3600 === 36000 && per(36000, 60).join() === '600' && P1.why.includes('36000÷60＝600') && P1.why.includes('600÷60＝10'), 'prac 1: 10');
const a = per(...P2.calc.a)[0], b = per(...P2.calc.b)[0];
ok(a === 70 && b === 75 && b > a && P2.ans === 2 && P2.opts.filter(o => o.startsWith('乙')).length === 1 && P2.why.includes('420÷6＝70') && P2.why.includes('375÷5＝75') && P2.calc.a[0] > P2.calc.b[0] && P2.calc.a[1] - P2.calc.b[1] === 1, 'prac 2: B is faster');
let m = 0; for (let i = 0; i < P3.calc.min; i++) m += P3.calc.v * 1000; ok(m / 60 === 20000 && P3.opts[P3.ans] === '20 公里' && P3.opts.filter(o => parseInt(o, 10) === 20).length === 1 && P3.opts.includes(80 * 15 + ' 公里') && P3.opts.includes(80 * 15 / 100 + ' 公里') && P3.opts.includes(80 * 4 + ' 公里') && P3.opts.every(o => P3.why.includes(o) || o === '20 公里'), 'prac 3: 20 km');
console.log(`anim-AD: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
