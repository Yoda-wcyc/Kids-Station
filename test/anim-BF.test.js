// anim-BF.test.js — 🎬 BF 直角坐標：從圖上的箭頭和圓點倒推走了幾格、離兩軸幾格，跟旁白比（node 測試/anim-BF.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BF.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BF:', m); } };
const C = A.h.C, k = S.key, pl = k.pl, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h);
const has = (s, ...x) => x.every(y => s.includes(y)), n = x => (x < 0 ? '−' : '') + Math.abs(x), nm = q => `(${n(q[0])}, ${n(q[1])})`;
const cellOf = (x, y) => [(x - pl.ox) / pl.u, (pl.oy - y) / pl.u];   // 圖上的點 → 坐標
const lines = (s, c, w) => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].filter(m => m[5] === c && +m[6] === w).map(m => [cellOf(+m[1], +m[2]), cellOf(+m[3], +m[4])]);
const dots = (s, c, r) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]*)"/g)].filter(m => m[4] === c && +m[3] === r).map(m => cellOf(+m[1], +m[2]));
const at = (ps, q) => ps.some(p => Math.abs(p[0] - q[0]) < 0.02 && Math.abs(p[1] - q[1]) < 0.02);
// 一格一格走，走到哪
const walk = (dx, dy) => { let x = 0, y = 0; for (let i = 0; i < Math.abs(dx); i++) x += Math.sign(dx); for (let i = 0; i < Math.abs(dy); i++) y += Math.sign(dy); return [x, y]; };

ok(at(dots(draw(1), C.pri, 9), walk(3, 0)) && has(t[0], '(3, 2)', '往右走 3 格'), '第 1 步停在往右 3');
ok(at(dots(draw(2), C.pri, 9), walk(3, 2)) && has(t[1], '往上走 2 格', '(3, 2)') && has(draw(2), '(3, 2)'), '第 2 步到 (3, 2)');
{ const s = draw(2), a = lines(s, C.blue, 7), b = lines(s, C.pur, 7); ok(a.length === 1 && b.length === 1 && at([a[0][0]], [0, 0]) && Math.abs(a[0][1][1]) < 0.01 && Math.abs(b[0][0][0] - 3) < 0.01 && Math.abs(b[0][1][0] - 3) < 0.01, '先橫（藍）再直（紫）'); }
{ const s = draw(3), a = lines(s, C.no, 7); ok(at(dots(s, C.no, 9), k.b) && at(dots(s, C.pri, 9), k.a) && a.length === 2 && Math.abs(a[0][1][0]) < 0.01 && k.b.join() !== k.a.join() && k.b.join() === [k.a[1], k.a[0]].join() && has(t[2], '往上 3', '往右 2', nm(k.b)), '走反到 (2, 3)，是不同的點'); }
ok(at(dots(draw(4), C.pri, 9), walk(-3, 2)) && has(t[3], nm(k.l), '往左走 3 格', '往上走 2 格'), '第 4 步到 (−3, 2)');
// 象限：底色的位置、名字、正負號要對
{ const s = draw(6), rc = [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"/g)].map(m => cellOf(+m[1] + m[3] / 2, +m[2] + m[4] / 2)), sg = rc.map(q => `${Math.sign(q[0])}${Math.sign(q[1])}`).join('|');
  ok(rc.length === 4 && sg === '11|-11|-1-1|1-1', '四塊逆時針：' + sg);
  const nameAt = x => { const m = new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>${x}<`).exec(s); return m && cellOf(+m[1], +m[2]).map(Math.sign).join(); };
  ok(nameAt('第一象限') === '1,1' && nameAt('第二象限') === '-1,1' && nameAt('第三象限') === '-1,-1' && nameAt('第四象限') === '1,-1', '名字寫在對的象限');
  [['(＋, ＋)', '1,1'], ['(−, ＋)', '-1,1'], ['(−, −)', '-1,-1'], ['(＋, −)', '1,-1']].forEach(([x, w]) => ok(nameAt(x.replace(/[()]/g, '\\$&')) === w, '正負號寫在對的象限 ' + x)); }
ok(at(dots(draw(7), C.pri, 7), k.z) && k.z[0] === 0 && has(t[6], nm(k.z), '往下走 4 格', 'y 軸'), '(0, −4) 在 y 軸上');
{ const s = draw(8), a = lines(s, C.pur, 7)[0], b = lines(s, C.blue, 7)[0], len = q => Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]); ok(Math.abs(len(a) - 2) < 0.02 && Math.abs(a[1][1]) < 0.01 && Math.abs(len(b) - 3) < 0.02 && Math.abs(b[1][0]) < 0.01 && has(t[7], 'x 軸是 2 格', 'y 軸是 3 格'), '離 x 軸 2、離 y 軸 3'); }
{ const a = lines(draw(9), C.pur, 7)[0]; ok(Math.abs(a[0][1] - 2) < 0.01 && Math.abs(a[0][0] - k.m[0]) < 0.01 && has(t[8], '一直是 2 格'), '左右移，離 x 軸還是 2'); }

// 練習：把 −6～6 的格子點全部試一次
const all = []; for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) all.push([x, y]);
const quad = q => !q[0] || !q[1] ? 0 : q[0] > 0 ? (q[1] > 0 ? 1 : 4) : (q[1] > 0 ? 2 : 3), [P, Q, R] = S.prac;
{ const g = all.filter(q => quad(q) === P.calc.q && Math.abs(q[1]) === P.calc.toX && Math.abs(q[0]) === P.calc.toY).map(nm); ok(g.length === 1 && P.opts[P.ans] === g[0] && P.opts.filter(o => g.includes(o)).length === 1 && has(P.q, '第二象限', '離 x 軸 4', '離 y 軸 2') && P.opts.every(o => P.why.includes(o)), '練習 1: ' + g); }
{ const q = Q.calc.p, w = quad(q) ? ['', '第一象限', '第二象限', '第三象限', '第四象限'][quad(q)] : q[0] === 0 ? 'y 軸上' : 'x 軸上'; ok(Q.opts[Q.ans] === w && Q.q.includes(nm(q)), '練習 2: ' + w); }
ok(walk(R.calc.dx, R.calc.dy).join() === R.ans.join() && has(R.q, '往左走 5', '往下走 1') && has(R.why, nm(R.ans), nm([-1, -5]), nm([5, 1])), '練習 3');
console.log(`anim-BF: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
