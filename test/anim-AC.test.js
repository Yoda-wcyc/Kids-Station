// anim-AC.test.js — 🎬 AC 扇形面積和挖掉的圖形：用細格子點數驗算比例、百分之一的整數重算；圖上的扇形角度、挖掉的大小、圓環半徑照比例（node test/anim-AC.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AC.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AC:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const area = r => { let n = 0; for (let i = 0; i < r * r; i++) n += 314; return n; };   // 百分之一平方公分
// 另一種算法：把圖形切成很細的格子一格一格數（每公分 60 格），跟 3.14 算的差不到 0.3%
const count = (w, f) => { let n = 0; const u = 60; for (let i = 0; i < 2 * w * u; i++) for (let j = 0; j < 2 * w * u; j++) if (f((i + 0.5) / u - w, (j + 0.5) / u - w)) n++; return n / u / u; }, close = (a, b) => Math.abs(a - b) / b < 0.004;
const deg = (x, y) => (Math.atan2(y, x) * 180 / Math.PI + 450) % 360;   // 從正上方順時針
ok(area(k.r) / 100 === k.full && area(k.r) / 3 === 3768 && k.sector === 37.68 && 360 / k.ang === 3 && close(count(6, (x, y) => x * x + y * y < 36 && deg(x, y) < 120), k.sector), 'sector 37.68');
ok(area(k.sq) / 4 === 7850 && k.quarter === 78.5 && k.sq * k.sq * 100 - 7850 === 2150 && k.left === 21.5 && Math.abs(count(5, (x, y) => (x + 5) ** 2 + (5 - y) ** 2 > 100) - k.left) < 0.3, 'square minus quarter circle 21.5');
ok(area(k.big) / 100 === k.bigA && area(k.sm) / 100 === k.smA && (area(k.big) - area(k.sm)) / 100 === k.ring && k.ring === 50.24 && area(k.big - k.sm) / 100 === k.wrong && k.wrong === 12.56 && close(count(5, (x, y) => x * x + y * y < 25 && x * x + y * y > 9), k.ring), 'ring 50.24, not 12.56');
ok(has(t[1], '3 個 120 度', '[[1/3]]') && has(t[2], '6×6×3.14＝113.04') && has(t[3], '113.04÷3＝37.68') && has(t[4], '邊長 10', '半徑 10') && has(t[5], '10×10×3.14÷4＝78.5', '100－78.5＝21.5') && has(t[6], '半徑 5', '半徑 3') && has(t[7], '5－3＝2', '2×2×3.14＝12.56') && has(t[8], '78.5－28.26＝50.24'), 'step text');

// 圖
const wed = s => [...s.matchAll(/<path d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)A([\d.]+) [\d.]+ 0 0 1 ([\d.]+) ([\d.]+)Z" fill="([^"]*)"/g)].map(m => { const [ox, oy, ax, ay, r, bx, by] = m.slice(1, 8).map(Number); return { r, f: m[8], a: deg(ax - ox, ay - oy), sw: (deg(bx - ox, by - oy) - deg(ax - ox, ay - oy) + 360) % 360 }; });
const w1 = wed(draw(0)), w2 = wed(draw(1)); ok(w1.length === 1 && near(w1[0].sw, k.ang) && near(w1[0].a % 360, 0) && w1[0].f === C.priL, 'step 1: one 120° sector from the top');
ok(w2.length === 3 && w2.every(w => near(w.sw, 120)) && near(w2.reduce((s, w) => s + w.sw, 0), 360, 1) && w2.filter(w => w.f === C.priL).length === 1, 'step 2: 3 equal sectors, 1 taken');
{ const s = draw(5), sq = /<rect x="36" y="50" width="(\d+)" height="(\d+)"/.exec(s), q = /<path d="M36 350V50A(\d+) \d+ 0 0 1 336 350Z"/.exec(s); ok(sq && q && +sq[1] === k.ss && +sq[2] === k.ss && +q[1] === k.ss && has(s, '>21.5<', '>78.5<'), 'step 6: quarter circle radius = square side'); }
const cir = (s, cx) => [...s.matchAll(/<circle cx="([\d.]+)" cy="[\d.]+" r="([\d.]+)"/g)].filter(m => +m[1] === cx && +m[2] > 20).map(m => +m[2]);
[6, 7, 8].forEach(i => ok(cir(draw(i), 185).join() === [k.big * k.ur, k.sm * k.ur].join(), `step ${i + 1}: ring 5 : 3`));
ok(cir(draw(7), 492).join() === String((k.big - k.sm) * k.ur), 'step 8: the wrong circle has radius 2 on the same scale');

// 練習
const v = o => +/^[\d.]+/.exec(o)[0], [P, Q, W] = S.prac, one = (p, x) => v(p.opts[p.ans]) === x && p.opts.filter(o => v(o) === x).length === 1, wrong = (p, xs) => xs.length === p.opts.length - 1 && xs.every(x => p.opts.some((o, i) => i !== p.ans && v(o) === x) && p.why.includes(String(x)));
const { R, r } = P.calc; ok(has(P.q, `大圓半徑 ${R} 公分`, `小圓半徑 ${r} 公分`) && one(P, (area(R) - area(r)) / 100) && P.opts[P.ans] === '62.8 平方公分' && wrong(P, [area(R - r) / 100, area(R) / 100, (area(R) + area(r)) / 100]), 'prac 1: 62.8');
const a = Q.calc, arc = 2 * a.r * 314 * a.a / 360; ok(has(Q.q, `半徑 ${a.r} 公分`, `圓心角 ${a.a} 度`) && one(Q, area(a.r) * a.a / 360 / 100) && wrong(Q, [area(a.r) / 100, arc / 100, (arc + 200 * a.r) / 100]), 'prac 2: 12.56');
ok(W.q.includes(`邊長 ${W.calc.s} 公分`) && W.q.includes(`直徑 ${W.calc.s} 公分`) && W.ans[0] === String((W.calc.s ** 2 * 100 - area(W.calc.s / 2)) / 100) && W.why.includes(String(area(W.calc.s) / 100)) && area(W.calc.s) > W.calc.s ** 2 * 100, 'prac 3: ' + W.ans[0]);
console.log(`anim-AC: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
