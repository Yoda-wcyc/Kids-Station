// anim-BG.test.js — 🎬 BG 兩條直線的交點：每個點用十分之一的整數代回去、交點用列舉找，圖上的點和線倒推回坐標（node 測試/anim-BG.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BG.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BG:', m); } };
const C = A.h.C, k = S.key, pl = k.pl, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h);
const has = (s, ...x) => x.every(y => s.includes(y)), n = x => (x < 0 ? '−' : '') + Math.abs(x), nm = q => `(${n(q[0])}, ${n(q[1])})`;
const lhs = (e, q) => (e[0] * Math.round(q[0] * 10) + e[1] * Math.round(q[1] * 10)) / 10, on = (e, q) => lhs(e, q) === e[2];   // 用十分之一的整數算
const cross = (a, b) => { const r = []; for (let x = -100; x <= 100; x++) for (let y = -100; y <= 100; y++) if (on(a, [x / 10, y / 10]) && on(b, [x / 10, y / 10])) r.push([x / 10, y / 10]); return r; };   // 一格 0.1，全部試

ok(k.e1.join() === '2,-1,1' && k.e2.join() === '1,1,5' && has(t[0], '2x−y＝1') && has(t[2], 'x＋y＝5'), '兩條式子');
ok(k.p1.concat(k.more).every(q => on(k.e1, q)) && k.p2.every(q => on(k.e2, q)) && k.p2.every(q => t[2].includes(nm(q))) && has(t[1], nm(k.more[0]), nm(k.more[1])), '描的點都是解');
ok(cross(k.e1, k.e2).map(String).join('|') === String(k.x), '交點只有一個 ' + k.x);
ok(lhs(k.e1, k.x) === 1 && lhs(k.e2, k.x) === 5 && has(t[4], '2×2−3＝1', '2＋3＝5') && has(t[3], nm(k.x)) && has(t[5], 'x＝2、y＝3'), '代回去兩條都對');
ok(on(k.e2, k.bad) && lhs(k.e1, k.bad) === -2 && has(t[6], nm(k.bad), '2×1−4＝−2'), '(1, 4) 只對第二條');
ok(on(k.e2, k.near) && lhs(k.e1, k.near) === 1.3 && has(t[7], nm(k.near), '1.3') && />2×2\.1−2\.9<.*>＝1\.3，不是 1</.test(draw(8)) && has(draw(8), '2.1＋2.9＝5 ✓'), '(2.1, 2.9) 代進第一條是 1.3');

const cell = (x, y) => [(x - pl.ox) / pl.u, (pl.oy - y) / pl.u], near = (a, b, e = 0.02) => Math.abs(a[0] - b[0]) < e && Math.abs(a[1] - b[1]) < e;
const dots = (s, c) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]*)"/g)].filter(m => m[4] === c).map(m => cell(+m[1], +m[2]));
const curve = (s, c) => { const m = [...s.matchAll(/<path d="([^"]*)" fill="none" stroke="([^"]*)" stroke-width="7"/g)].find(m => m[2] === c); return m ? [...m[1].matchAll(/[ML]([\d.-]+) ([\d.-]+)/g)].map(q => cell(+q[1], +q[2])) : []; };
{ const d = dots(draw(1), C.pri); ok(d.length === 4 && k.p1.every(q => d.some(x => near(x, q))), '第 1 步 4 個點描在對的位置'); ok(!curve(draw(1), C.pri).length, '第 1 步還沒有線'); }
{ const l = curve(draw(2), C.pri); ok(l.length > 100 && l.every(q => Math.abs(2 * q[0] - q[1] - 1) < 0.02), '橘線上每一點都合 2x−y＝1'); }
{ const s = draw(3), d = dots(s, C.blue), l = curve(s, C.blue); ok(d.length === 4 && k.p2.every(q => d.some(x => near(x, q))) && l.length > 100 && l.every(q => Math.abs(q[0] + q[1] - 5) < 0.02), '藍點、藍線合 x＋y＝5'); }
ok([4, 5, 6, 7].every(i => dots(draw(i), C.ok).some(q => near(q, k.x))) && dots(draw(7), C.no).some(q => near(q, k.bad)), '綠點在 (2, 3)、紅點在 (1, 4)');
// 放大鏡：紅點離綠點往右 0.1、往下 0.1（同一個倍率），而且在圓圈裡
{ const m = [...draw(8).matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]*)"/g)].map(x => [+x[1], +x[2], +x[3], x[4]]), R = m.find(x => x[2] === 96), g = m.filter(x => x[3] === C.ok).pop(), r = m.filter(x => x[3] === C.no).pop();
  ok(R && Math.abs((r[0] - g[0]) - (r[1] - g[1])) < 0.2 && r[0] > g[0] && Math.hypot(r[0] - R[0], r[1] - R[1]) < R[2], '放大鏡裡兩點分開'); }

// 每一步停下來：右邊的字一列一列（同一列由左到右接起來）、圖上標的坐標，要跟這一步該有的一模一樣
{ const want = [
    ['2x−y＝1|(0, −1)|(1, 1)|(2, 3)|(3, 5)', ''],
    ['2x−y＝1|(0.5, 0)|(1.5, 2)|一條直線|方程式的圖形', ''],
    ['x＋y＝5|(0, 5)|(1, 4)|(2, 3)|(5, 0)', ''],
    ['2x−y＝1|x＋y＝5|交點|(2, 3)', '(2, 3)'],
    ['2x−y＝1|2×2−3＝1 ✓|x＋y＝5|2＋3＝5 ✓|兩條都對', '(2, 3)'],
    ['2x−y＝1|x＋y＝5|x＝2|y＝3|交點＝解', '(2, 3)'],
    ['x＋y＝5|1＋4＝5 ✓|2x−y＝1|2×1−4＝−2|不是 1|不是解 ✗', '(2, 3)|(1, 4)'],
    ['(2.1, 2.9)|2.1＋2.9＝5 ✓|2×2.1−2.9|＝1.3，不是 1', '(2, 3)']
  ], see = i => { const T = [...draw(i).matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map(m => [+m[1], +m[2], m[3]]), R = {}; T.filter(m => m[0] > 362).forEach(m => (R[m[1]] = R[m[1]] || []).push(m));
    return [Object.keys(R).sort((a, b) => a - b).map(y => R[y].sort((a, b) => a[0] - b[0]).map(m => m[2]).join('')).join('|'), T.filter(m => m[0] < 362 && /^\(.+\)$/.test(m[2])).map(m => m[2]).join('|')]; };
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => { const g = see(i + 1); ok(g.join('／') === w.join('／'), `第 ${i + 1} 步圖上的字：${g.join('／')}`); }); }

const [P, Q, W] = S.prac, pt = o => o.replace(/−/g, '-').match(/-?\d+/g).map(Number);
{ const c = cross(P.calc.a, P.calc.b); ok(c.length === 1 && P.opts[P.ans] === nm(c[0]) && P.opts.filter(o => on(P.calc.a, pt(o)) && on(P.calc.b, pt(o))).length === 1, '練習 1 ' + c); }
ok(on(P.calc.a, [2, 1]) && !on(P.calc.b, [2, 1]) && on(P.calc.b, [5, 2]) && !on(P.calc.a, [5, 2]) && lhs(P.calc.a, [3, 4]) === -1 && has(P.why, '3−4＝−1', '5−2＝3', '2＋1＝3'), '練習 1 的錯選項');
ok(Q.opts.filter(o => on(Q.calc.a, pt(o))).length === 1 && on(Q.calc.a, pt(Q.opts[Q.ans])) && lhs(Q.calc.a, [4, 2]) === 10 && lhs(Q.calc.a, [2, -4]) === 10 && lhs(Q.calc.a, [0, 2]) === -2, '練習 2');
{ const c = cross(W.calc.a, W.calc.b); ok(c.length === 1 && c[0].join() === W.ans.join() && !on(W.calc.a, [2, 3]) && on(W.calc.a, [2, 4]) && lhs(W.calc.b, [2, 4]) === -2, '練習 3 ' + c); }
console.log(`anim-BG: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
