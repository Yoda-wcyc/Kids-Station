// anim-AB.test.js — 🎬 AB 圓面積：面積從圖上每一塊扇形加回來、拼好後相鄰兩塊的邊真的貼在一起、切越多塊越像長方形；數字用百分之一的整數重算（node test/anim-AB.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AB.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AB:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.5) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 面積用小格數：半徑×半徑的正方形有 r×r 格，圓是 3.14 個這種正方形（百分之一格的整數，一格一格加）
const area = r => { let n = 0; for (let x = 0; x < r; x++) for (let y = 0; y < r; y++) n += 314; return n; }, circ = r => { let n = 0; for (let i = 0; i < 2 * r; i++) n += 314; return n; };
ok(area(k.r) === 31400 && k.area === 314 && circ(k.r) === 6280 && k.circ === 62.8 && circ(k.r) / 2 === 3140 && k.len === 31.4 && 3140 * k.wid === area(k.r), 'half circumference × radius = area');
ok(area(k.d / 2) === 7850 && k.small === 78.5 && area(k.d) / area(k.d / 2) === k.times && k.times === 4, 'diameter 10: 78.5, not 314 (4 times)');
ok(has(t[0], '半徑是 10') && has(t[1], '8 塊') && has(t[3], '16 塊') && has(t[4], '32 塊') && has(t[5], '寬是半徑') && has(t[6], '62.8÷2＝31.4') && has(t[7], '31.4×10＝314', '10×3.14', '半徑×半徑×3.14') && has(t[8], '10×2×3.14＝62.8', '圓周長') && has(t[9], '10×10×3.14', '4 倍', '5×5×3.14＝78.5'), 'step text');

// 圖上的扇形：圓心、兩個端點、顏色
const wedges = s => [...s.matchAll(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)A([\d.]+) [\d.]+ 0 0 1 ([\d.-]+) ([\d.-]+)Z" fill="([^"]*)"/g)].map(m => ({ o: [+m[1], +m[2]], a: [+m[3], +m[4]], r: +m[5], b: [+m[6], +m[7]], up: m[8] === C.blueL }));
const ang = w => { const x = [w.a[0] - w.o[0], w.a[1] - w.o[1]], y = [w.b[0] - w.o[0], w.b[1] - w.o[1]]; return Math.atan2(x[0] * y[1] - x[1] * y[0], x[0] * y[0] + x[1] * y[1]) * 180 / Math.PI; };
const flat = [];
[[1, 8, 0], [2, 8, 1], [3, 16, 1], [4, 32, 1]].forEach(([i, n, strip]) => {
  const W = wedges(draw(i)), tag = `step ${i + 1}`;
  ok(W.length === n && W.filter(w => w.up).length === n / 2 && W.every(w => near(ang(w), 360 / n, 0.2) && w.r === k.r * k.u && near(Math.hypot(w.a[0] - w.o[0], w.a[1] - w.o[1]), w.r)), `${tag}: ${n} equal sectors, half blue`);
  ok(near(W.reduce((s, w) => s + ang(w), 0), 360, 0.5), tag + ': the pieces are still one whole circle');
  if (!strip) return ok(W.every(w => w.o[0] === k.cx && w.o[1] === k.cy) && W.every(w => w.up === ((w.a[1] + w.b[1]) / 2 < k.cy)), tag + ': blue is the upper half');
  // 由左到右排：藍的弧在上、橘的弧在下，相鄰兩塊共用一條邊（上一塊的圓心＝下一塊弧的一端，反過來也是）
  W.sort((p, q) => p.o[0] - q.o[0]);
  const same = (p, q) => near(p[0], q[0], 0.3) && near(p[1], q[1], 0.3);
  ok(W.every((w, j) => w.up === (j % 2 === 0) && (w.up ? w.a[1] < w.o[1] : w.a[1] > w.o[1])), tag + ': alternate, blue arcs up, orange arcs down');
  ok(W.slice(1).every((w, j) => { const p = W[j]; return [p.a, p.b].some(x => same(x, w.o)) && [w.a, w.b].some(x => same(x, p.o)); }), tag + ': neighbours touch along a whole radius, no gap, no overlap');
  const xs = W.flatMap(w => [w.o[0], w.a[0], w.b[0]]), wide = Math.max(...xs) - Math.min(...xs), tall = Math.abs(W[0].o[1] - W[1].o[1]);
  ok(Math.min(...xs) > 20 && Math.max(...xs) < 620, tag + ': inside the picture');
  flat.push([Math.abs(wide / k.u - k.len), k.wid - tall / k.u]);
});
ok(flat[0][0] > flat[1][0] && flat[1][0] > flat[2][0] && flat[2][0] < 1.1 && flat[0][1] > flat[1][1] && flat[1][1] > flat[2][1] && flat[2][1] < 0.06, 'more pieces → closer to 31.4 × 10: ' + JSON.stringify(flat));
// 藍邊＝上半圈的弧（16 段，加起來 180 度）；最後兩個圓同一個比例
ok((draw(6).match(new RegExp(`stroke="${C.blue.replace(/[()]/g, '\\$&')}" stroke-width="7"`, 'g')) || []).length === 16, 'step 7: 16 blue arcs lit');
{ const r = [...draw(9).matchAll(/<circle [^>]* r="([\d.]+)"/g)].map(m => +m[1]), q = (draw(9).match(/<rect [^>]*stroke-dasharray/g) || []).length; ok(r.length === 2 && r[1] === 2 * r[0] && q === 1 + 4, 'step 10: radius 5 vs 10, 1 vs 4 squares'); }

// 練習
const v = o => +/^[\d.]+/.exec(o)[0], [P, Q, W] = S.prac, d = P.calc.d, one = (p, x) => v(p.opts[p.ans]) === x && p.opts.filter(o => v(o) === x).length === 1;
ok(P.q.includes(`直徑 ${d} 公分`) && one(P, area(d / 2) / 100) && P.opts[P.ans] === '50.24 平方公分', 'prac 1: 50.24');
ok([circ(d / 2), area(d), 314 * d / 2].every(x => P.opts.some(o => v(o) === x / 100) && P.why.includes(String(x / 100))), 'prac 1 wrong: circumference, no ÷2, radius once');
ok(Q.q.includes(`半徑 ${Q.calc.r} 公分`) && one(Q, circ(Q.calc.r) / 200) && [Q.calc.r, circ(Q.calc.r) / 100, 2 * Q.calc.r].every(x => Q.opts.some(o => v(o) === x) && Q.why.includes(`${x} 公分`)), 'prac 2: 62.8');
ok(W.q.includes(`從 ${W.calc.r} 公分變成 ${W.calc.r * W.calc.k} 公分`) && W.ans[0] === area(W.calc.r * W.calc.k) / area(W.calc.r) && has(W.why, String(area(2) / 100), String(area(6) / 100)), 'prac 3: ' + W.ans[0]);
console.log(`anim-AB: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
