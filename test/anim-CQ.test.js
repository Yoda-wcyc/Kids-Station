// anim-CQ.test.js — 🎬 CQ 一次函數：一分鐘一分鐘加水重算 y；圖上的線從座標換回 (x, y)，量每格升多少、和 y 軸碰在哪（node 測試/anim-CQ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CQ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CQ:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = (i, o) => S.draw(Object.assign(A.stateAt(S, i), o), A.h), near = (a, b, e = 0.02) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y)), text = s => s.replace(/<[^>]*>/g, ' ');
const walk = (b, up, n) => { let y = b; for (let i = 0; i < n; i++) y += up; return y; };   // 從 b 出發，走 n 格，每格加 up
const XY = (x, y) => [(x - k.ox) / k.u, (k.oy - y) / k.uy];
// 圖上某個顏色的線：頭尾換回坐標 → 每格升多少、x＝0 的高度；中間每一點都要在同一條直線上
const line = (s, c) => [...s.matchAll(/<path d="(M[^"]*)" fill="none" stroke="([^"]*)" stroke-width="5"/g)].filter(m => m[2] === c && m[1].split('L').length > 30).map(m => { const p = m[1].slice(1).split('L').map(q => XY(...q.split(' ').map(Number))), a = p[0], b = p[p.length - 1], up = (b[1] - a[1]) / (b[0] - a[0]); return { up, y0: a[1] - up * a[0], straight: p.every(q => near(q[1], a[1] + up * (q[0] - a[0]), 0.02)) }; });
const isLine = (L, up, y0, m) => ok(L && L.straight && near(L.up, up) && near(L.y0, y0), `${m}: ${JSON.stringify(L)}`);

const ys = k.xs.map(x => walk(k.b, k.a, x));
ok(ys.join() === '1,3,5,7' && has(t[0], '1 公升水', '加 2 公升', 'y＝2x＋1') && has(t[2], ys.join('、'), '看起來') && !t.join('').includes('證明'), 'water: 1, 3, 5, 7');
// 第 1 步：水箱高度
{ const r = [...draw(0).matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)].map(m => +m[2] / k.l1); ok(r.join() === '1,2,2,2' && r.reduce((a, b) => a + b) === ys[3] && has(text(draw(0)), 'x＝3', 'y＝7'), 'tank: 1＋2＋2＋2'); }
ok(has(text(draw(0, { tm: 1.5 })), 'x＝1.5', 'y＝4 '), 'tank half way: 1.5 minutes → 4');
// 第 3 步：4 個點都在線上
{ const s = draw(2), d = [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="7"/g)].map(m => XY(+m[1], +m[2])); ok(d.length === 4 && d.every((p, i) => near(p[0], i) && near(p[1], ys[i])), 'step 3: points ' + JSON.stringify(d)); isLine(line(s, C.pur)[0], 2, 1, 'step 3 line'); ok(k.xs.every((x, i) => text(s).includes(`x＝${x} → y＝${ys[i]}`)), 'step 3 table'); }
// 第 6 步：放反
{ const s = draw(5); isLine(line(s, C.no)[0], 1, 2, 'wrong line'); isLine(line(s, C.pur)[0], 2, 1, 'right line stays'); ok(walk(k.wr[1], k.wr[0], 3) === 5 && ys[3] === 7 && k.xs.filter(x => walk(2, 1, x) === ys[x]).join() === '1' && has(text(s), '一個 7，一個 5'), 'x＝3: 7 vs 5; the two lines only meet at x＝1'); }
// 第 7、8 步
isLine(line(draw(6), C.blue)[0], 2, k.b1, 'step 7: moved down'); ok(k.xs.every(x => walk(k.b, 2, x) - walk(k.b1, 2, x) === 2) && has(t[6], '往下移 2 格'), 'step 7: every point 2 lower');
[[1, 1], [2, -1], [3, 0]].forEach(([q, up]) => isLine(line(draw(7, { q }), C.ok)[0], up, 1, 'step 8 q=' + q));
ok(k.as.join() === '2,1,-1,0' && has(t[7], '變 1', '變 −1', '往右下', '變 0', '水平線'), 'step 8 text');
// 第 9、10 步：每格升多少一個一個試，只有 3 走 2 格會從 1 到 7
{ const up = []; for (let a = -10; a <= 10; a++) if (walk(k.p1[1], a, k.p2[0] - k.p1[0]) === k.p2[1]) up.push(a); const b = walk(k.p1[1], -up[0], k.p1[0]); ok(up.join() === '3' && k.a3 === 3 && b === -2 && k.b3 === b && walk(k.p1[1], 6, 2) !== 7 && walk(b, 3, 3) === 7, 'up 3 each, start at −2; 6 each would miss (3, 7)'); isLine(line(draw(9), C.pur)[0], 3, -2, 'step 10 line'); ok(has(t[8], '往右 2 格', '升 6 格', '6÷2＝3') && has(t[9], 'b＝−2', 'y＝3x−2', '3×3−2＝7'), 'text 9～10'); }

// 練習
const [P, Q, W] = S.prac, one = (p, s) => p.opts[p.ans] === s, wrong = (p, xs) => xs.length === p.opts.length - 1 && xs.every(x => p.opts.indexOf(x) >= 0 && p.opts.indexOf(x) !== p.ans);
const say = d => (d < 0 ? '減少 ' : '增加 ') + Math.abs(d), f = x => P.calc.a * x + P.calc.b, ds = [-3, 0, 4].map(x => f(x + 1) - f(x));
ok(ds.every(d => d === ds[0]) && one(P, say(ds[0])) && wrong(P, [say(P.calc.b), say(-P.calc.a), say(f(1))]) && P.q.includes('−2x＋5'), 'prac 1: ' + say(ds[0]));
const pt = (x, y) => `(${A.h.n(x)}, ${A.h.n(y)})`, y0 = Q.calc.a * 0 + Q.calc.b;
ok(one(Q, pt(0, y0)) && wrong(Q, [pt(0, Q.calc.a), pt(y0, 0), pt(0, -y0)]) && Q.opts.every(o => Q.why.includes(o)), 'prac 2: ' + pt(0, y0));
const c = W.calc, up = []; for (let a = -20; a <= 20; a++) if (walk(c.p[1], a, c.q[0] - c.p[0]) === c.q[1]) up.push(a);
ok(up.length === 1 && W.ans[0] === up[0] && has(W.q, pt(...c.p), pt(...c.q)) && has(W.why, `寫 ${c.q[1] - c.p[1]} `, `寫 ${c.q[1] / c.q[0]} `) && ![6, 5].includes(up[0]), 'prac 3: ' + up);
ok(new Set(S.prac.filter(p => p.opts).map(p => p.ans)).size === 2, 'answers not in the same place');
console.log(`anim-CQ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
