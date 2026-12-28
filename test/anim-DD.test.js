// anim-DD.test.js — 🎬 DD 相似：角度和邊長都從圖上的座標量；翻面沒有變形、翻完 D 在 AC 上、E 在 AB 上、平行 BC；按位置硬配的錯法比不一樣
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DD.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DD:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), at = (i, o) => S.draw(Object.assign(A.stateAt(S, i), o), A.h), draw = i => at(i), near = (a, b, e = 0.02) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const polys = (s, fill, w = 5) => [...s.matchAll(/<path d="M([^"A-Z]+(?:L[^"A-Z]+)+)Z" fill="([^"]*)" stroke="[^"]*" stroke-width="([\d.]+)"/g)].filter(m => m[2] === fill && +m[3] === w).map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), ang = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180 / Math.PI; };
const sides = P => P.map((p, i) => dist(p, P[(i + 1) % P.length])), angs = P => P.map((p, i) => ang(p, P[(i + P.length - 1) % P.length], P[(i + 1) % P.length]));

// 1 放大 2 倍完全疊上
{ const big = polys(draw(0), C.blueL)[0], go = polys(draw(0), 'none', 9)[0], old = polys(draw(0), 'none', 4)[0]; ok(big.every((p, i) => dist(p, go[i]) < 0.2) && sides(big).every((x, i) => near(x / sides(old)[i], 2)) && angs(big).every((x, i) => near(x, angs(old)[i], 0.3)), 'step 1: ×2, same angles, on top'); }
// 3 菱形：邊一樣、角不一樣
{ const r = polys(draw(2), C.blueL)[0], q = polys(draw(2), C.priL)[0]; ok(sides(r).every(x => near(x / k.v, 4)) && sides(q).every(x => near(x / k.v, 4)) && angs(q).every(x => near(x, 90, 0.1)) && angs(r).some(x => near(x, 60, 0.2)), 'step 3: sides 4, angle 60 vs 90'); }
// 2 長方形
{ const R = [...draw(1).matchAll(/<rect [^>]*width="([\d.]+)" height="([\d.]+)"[^>]*fill="([^"]*)"/g)], b = R.find(m => m[3] === C.blueL), o = R.find(m => m[3] === C.priL); ok(+b[1] / k.v === 6 && +b[2] / k.v === 4 && +o[1] / k.v === 4 && +o[2] / k.v === 4, 'step 2: 4×4 and 4×6'); }
// 4 塞進去以後平行、比一樣
{ const b = polys(draw(3), C.blueL).find(p => p.length === 3), o = polys(draw(3), C.priL).find(p => p.length === 3), r = sides(o).map((x, i) => x / sides(b)[i]); ok(dist(o[0], b[0]) < 0.1 && near(o[1][1], o[2][1], 0.1) && r.every(x => near(x, k.k, 0.005)), 'step 4: fits in the corner, all ratios equal'); }
// 5～9
const big = polys(draw(4), C.blueL).find(p => p.length === 3), [a, b, c] = big, len = (p, q) => dist(p, q) / k.u, sm = (i, o) => polys(at(i, o), C.priL).find(p => p.length === 3);
ok(near(len(a, b), 6) && near(len(a, c), 8) && near(len(b, c), 10) && near(ang(a, b, c), 90, 0.2), 'AB 6, AC 8, BC 10, right angle');
{ const [, d, e] = sm(4); ok(near(len(a, d), 4) && near(len(a, e), 3) && near(len(d, e), 5) && k.de === 5, 'AD 4, AE 3, DE 5 measured'); ok(near(ang(d, a, e), ang(c, a, b), 0.3) && near(ang(e, a, d), ang(b, a, c), 0.3), '∠ADE = ∠C, ∠AED = ∠B'); ok(near(len(d, b) + len(a, d), 6) && near(len(e, c) + len(a, e), 8), 'D on AB, E on AC'); }
{ const [, d, e] = sm(6); ok(near(len(a, d) + len(d, c), 8) && near(len(a, e) + len(e, b), 6), 'flipped: D on AC, E on AB'); ok(near(d[1], e[1], 0.2) && near(len(a, d) / 8, 0.5) && near(len(a, e) / 6, 0.5) && near(len(d, e) / 10, 0.5), 'flipped: parallel, all 1:2'); }
{ const big2 = polys(draw(7), 'none', 9)[0]; ok(dist(big2[1], c) < 0.3 && dist(big2[2], b) < 0.3, 'step 8: ×2 covers ABC, D on C, E on B'); }
ok(sm(8).every((p, i) => dist(p, sm(4)[i]) < 0.1), 'step 9: flipped back');
ok(k.ad * k.ac !== k.ab * k.ae && k.ad * k.ab === k.ae * k.ac, '4:6 ≠ 3:8, 4:8 = 3:6'); ok(k.bc * k.ad / k.ab !== k.de, 'the wrong pairing gives 20/3, not 5');
ok(has(t[1], '90', '4', '6') && has(t[4], '∠ADE＝∠C') && has(t[5], '4：6', '3：8') && has(t[6], 'D 對 C', 'E 對 B') && has(t[7], '4：8', '3：6', '10÷2＝5') && has(t[8], '3^{2}＋4^{2}＝5^{2}') && 9 + 16 === 25, 'step text');

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
['小的 大的 角都一樣 每邊都 ×2',
    '4 4 6 角都 90 度 4→4，4→6 不相似',
    '90° 60° 4 4 每邊都是 4 角變了，不相似',
    'B C A D E 兩個角一樣 第三邊平行 小、大相似',
    '6 8 10 4 3 ？ A B C D E ∠A 共用 ∠ADE＝∠C 小、大相似',
    '6 8 10 4 3 ？ A B C D E 4：6 3：8 ≠ 配錯了',
    '6 8 10 4 3 ？ A B C D E 翻面 D 對 C E 對 B',
    '6 8 10 4 3 5 A B C D E 4：8＝1：2 3：6＝1：2 10÷2＝5',
    '6 8 10 4 3 5 A B C D E 3 2 ＋4 2 ＝5 2 D 對 C、E 對 B'
].forEach((w, i, all) => { const g = [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '); ok(g === w && all.length === S.steps.length, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半（第 n 步演到 t）：答案不可以先跑出來，數字要跟畫面同時到
const mid = (n, t) => S.draw({ p: n - 1 + t }, A.h), word = (n, t) => [...mid(n, t).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
ok(word(5, 0.45) === '6 8 10 4 3 A B C D E ∠A 共用 ∠ADE＝∠C', 'step 5 midway: the two reasons first: ' + word(5, 0.45));
ok(word(7, 0.3) === '6 8 10 A B C 翻面', 'step 7 midway: no letters while flipping: ' + word(7, 0.3));
{ const o = polys(mid(8, 0.5), 'none', 9)[0], z = dist(o[0], o[1]) / k.u / k.ad; ok(z > 1.1 && z < 1.9 && near(dist(o[0], o[2]) / k.u / k.ae, z) && near(dist(o[1], o[2]) / k.u / k.de, z) && !word(8, 0.5).includes('10÷2'), 'step 8 midway: all sides grow alike, answer not yet shown'); }

// 練習
const [P, Q, W] = S.prac, q = Q.calc;
ok(P.opts[P.ans] === '兩個正三角形' && ['菱形', '長方形', '等腰三角形'].every(x => P.opts.includes('兩個' + x) && P.why.includes('兩個' + x)), 'prac 1');
{ ok(q.ab + q.bc > q.ca && Math.abs(q.ab - q.bc) < q.ca, 'prac 2: a real triangle'); let df = 0; for (let n = 1; n < 100; n++) if (n * q.ab === q.bc * q.ed) df = n; ok(df === 24 && Q.opts[Q.ans] === '24' && ![q.ab, q.bc, q.ca, q.ed].some((x, i, v) => v.some((y, j) => i !== j && [x + y, x - y].includes(df))) && [q.ca * q.ed / q.ab, q.bc + q.ed - q.ab].every(v => v !== df && Q.opts.includes(String(v)) && Q.why.includes('＝' + v)), 'prac 2: 24; wrong 32, 19'); }
{ const s = W.calc.s, like = W.opts.map(o => o.match(/\d+/g).map(Number)).map(o => o[0] * s[1] === o[1] * s[0] && o[1] * s[2] === o[2] * s[1]); ok(like.filter(Boolean).length === 1 && like[W.ans], 'prac 3: only 6、9、12'); }
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers in different places');
console.log(`anim-DD: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
