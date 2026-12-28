// anim-DC.test.js — 🎬 DC 平行線段：DE 的長度從圖上量、小磚一塊一塊數；每塊小磚一樣大；錯法 10 公分真的比 DE 長
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DC.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DC:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.1) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const polys = (s, fill, w) => [...s.matchAll(/<path d="M([^"A-Z]+(?:L[^"A-Z]+)+)Z" fill="([^"]*)" stroke="[^"]*" stroke-width="([\d.]+)"/g)].filter(m => m[2] === fill && +m[3] === w).map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const lines = (s, c, w) => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].filter(m => m[5] === c && +m[6] === w).map(m => m.slice(1, 5).map(Number));
const area = P => Math.abs(P.reduce((n, p, i) => { const q = P[(i + 1) % P.length]; return n + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const [a, b, c] = k.tri, cm = dist(b, c) / k.bc, small = i => polys(draw(i), C.priL, 5)[0];

// 長度：用圖上的座標量
{ const [p, d, e] = small(0); ok(dist(p, a) < 0.1 && near(d[1], e[1]) && near(dist(a, d) / dist(d, b), 2 / 3, 0.01) && near(dist(a, e) / dist(e, c), 2 / 3, 0.01), 'AD:DB = AE:EC = 2:3, parallel'); ok(near(dist(d, e) / cm, k.de) && k.de === 6, 'DE measures 6 cm'); }
{ const [, d, e] = small(6); ok(near(dist(a, d), dist(d, b), 0.2) && near(dist(a, e), dist(e, c), 0.2) && near(dist(d, e) / cm, 7.5) && k.half === 7.5, 'midpoints: 7.5 cm'); }
{ const r = lines(draw(1), C.no, 14), q = lines(draw(5), C.no, 14); ok(r.length === 1 && near((r[0][2] - r[0][0]) / cm, 10) && q.length === 1 && near((q[0][2] - q[0][0]) / cm, 10) && q[0][2] > small(5)[2][0] + 50 && near(q[0][0], small(5)[1][0]), 'the wrong 10 cm bar starts at D and sticks out past E'); }
{ const u = lines(draw(4), C.pri, 11); ok(u.length === 2 && u.every(x => near((x[2] - x[0]) / cm, 6)), 'step 5: 2 of the 5 parts of BC = DE'); }
{ const u = lines(draw(6), C.pri, 11); ok(u.length === 2 && u.every(x => near((x[2] - x[0]) / cm, 7.5)) && near(u[1][1], small(6)[1][1]), 'step 7: half of BC = DE'); }
// 拿到右邊的小三角形沒有變大變小；綠色對的是整條 AB
[3, 9].forEach(i => { const p = small(i), q = small(0); ok(p.every((x, j) => near(x[0] - q[j][0], k.off) && near(x[1], q[j][1])), `step ${i + 1}: moved, same size`); });
{ const g = lines(draw(3), C.ok, 11).map(x => dist([x[0], x[1]], [x[2], x[3]])); ok(g.length === 2 && near(g[0] / g[1], 2 / 5, 0.005), 'step 4: green AD : green AB = 2:5'); }
// 小磚一塊一塊數
[5, 7, 8, 9].forEach(i => { const up = polys(draw(i), C.priL, 3), lo = polys(draw(i), C.blueL, 3), all = up.concat(lo); ok(up.length === 4 && lo.length === 21 && all.every(p => near(area(p), area(k.tri) / 25, 12)), `step ${i + 1}: 4 + 21 equal bricks`); });
{ const all = [C.priL, C.blueL].flatMap(f => polys(draw(7), f, 3)), n = [0, 0, 0, 0, 0]; all.forEach(p => { n[Math.floor((p.reduce((m, q) => m + q[1], 0) / 3 - a[1]) / ((b[1] - a[1]) / 5))]++; }); ok(n.join() === '1,3,5,7,9', 'rows of bricks ' + n); }
ok(k.top === 4 && k.all === 25 && k.rest === 21 && k.top * k.all === 100 && near(area(small(0)) / area(k.tri), k.top / k.all, 0.001), 'area 4:25');
ok(has(t[1], '＝10') && has(t[4], '2：5', '＝6') && has(t[5], '每塊 3', '10') && has(t[6], '7.5') && has(t[7], '1＋3＝4', '1＋3＋5＋7＋9＝25') && has(t[8], '4：25') && has(t[9], '25−4＝21', '4：21'), 'step text');

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
['2 3 15 公分 ？ A B C D E AD：DB＝2：3 DE 多長？',
    '10？ 2 3 15 公分 ？ A B C D E 15× 2 3 ＝10 對嗎？',
    '2 3 15 公分 ？ A B C D E 角都一樣 小、大相似',
    '2 3 15 公分 A A B C D E 只對 DB ✗ AD 對整條 AB',
    '2 3 15 公分 6 公分 A B C D E AD：AB＝2：5 DE：BC＝2：5 15× 2 5 ＝6',
    '15 公分 3 3 10 A B C D E 一塊寬 3 3×2＝6 ✓ 太長 ✗',
    '15 公分 7.5 公分 A B C D E AD：AB＝1：2 15÷2＝7.5',
    '1 3 5 7 9 A B C 1＋3＝4 1＋3＋5＋7＋9＝25',
    '2 2 5 5 A B C 邊長 2：5 2×2：5×5 面積 4：25',
    '4 21 B C 25−4＝21 面積 4：21'
].forEach((w, i, all) => { const g = [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '); ok(g === w && all.length === S.steps.length, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半（第 n 步演到 t）：答案不可以先跑出來，數字要跟畫面同時到
const mid = (n, t) => S.draw({ p: n - 1 + t }, A.h), word = (n, t) => [...mid(n, t).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
{ const n = [C.priL, C.blueL].reduce((k, f) => k + polys(mid(8, 0.45), f, 3).length, 0); ok(n === 1 + 3 + 5 && word(8, 0.45) === '1 3 5 A B C 1＋3＝4', 'step 8 midway: 3 rows of bricks, 3 numbers, no total yet: ' + n + ' ' + word(8, 0.45)); }
ok(!word(5, 0.55).includes('6') && !/10|太長/.test(word(6, 0.6)) && !word(10, 0.3).includes('21'), 'midway: 6, 10 and 21 wait for the picture');

// 練習
const [P, Q, W] = S.prac, x = P.calc, w = W.calc;
{ let bc = 0; for (let n = 1; n < 100; n++) if (x.ad * n === x.de * (x.ad + x.db)) bc = n; ok(bc === 15 && P.opts[P.ans] === '15' && P.opts.filter(o => +o === bc).length === 1 && [x.de * x.db / x.ad, x.de + x.db - x.ad].every(v => v !== bc && P.opts.includes(String(v)) && P.why.includes(String(v))) && x.ad * x.de !== bc && x.db * x.de !== bc, 'prac 1: 15; wrong 10, 7; multiplying two given numbers must not give 15'); }
{ // 真的畫一個 12、16、18 的三角形，量中點連線
  const [s1, s2, s3] = Q.calc.s, X = (s1 * s1 + s3 * s3 - s2 * s2) / (2 * s3), T = [[0, 0], [s3, 0], [X, Math.sqrt(s1 * s1 - X * X)]], M = T.map((p, i) => A.h.mix(p, T[(i + 1) % 3], 0.5)), per = M.reduce((n, p, i) => n + dist(p, M[(i + 1) % 3]), 0); ok(near(per, Q.ans[0], 1e-9) && Q.ans[0] === 23 && Q.why.includes('46'), 'prac 2: 23'); }
{ const n = w.a + w.b; let bricks = 0; for (let r = 0; r < n; r++) bricks += 2 * r + 1; const v = w.all / bricks; ok(v === 5 && W.opts[W.ans] === '5' && [w.all / n, w.all / (w.b * w.b)].every(y => y !== v && W.opts.includes(String(y)) && W.why.includes(String(y))), 'prac 3: 5; wrong 15, 11.25'); }
console.log(`anim-DC: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
