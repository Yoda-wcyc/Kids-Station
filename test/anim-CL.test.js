// anim-CL.test.js — 🎬 CL 公式解：把 [[p±√{q}/r]] 用整數代回方程式檢查（不套公式）；數線上的點從圖上讀出來代回去（node 測試/anim-CL.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CL.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CL:', m); } };
const k = S.key, h = A.h, C = h.C, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), has = (s, ...x) => x.every(y => s.includes(y)), num = s => +s.replace('−', '-');
const txt = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]).join('');
const dots = (s, y, r = 9) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]*)"/g)].filter(m => Math.abs(+m[2] - y) < 0.6 && +m[3] === r && m[4] !== C.paper).map(m => +m[1]);
const uniq = a => [...new Set(a)].sort((x, y) => x - y);
// 整數解：代進去找。(p±√q)/r 是不是解：a(p²＋q)＋b·p·r＋c·r²＝0 而且 2ap＋br＝0
const find = (a, b, c) => { const o = []; for (let x = -30; x <= 30; x++) if (a * x * x + b * x + c === 0) o.push(x); return o; };
const isRoot = ([a, b, c], p, q, r) => a * (p * p + q) + b * p * r + c * r * r === 0 && 2 * a * p + b * r === 0;
// 沒有解：a(x²)＋bx＋c 的最低點在 0 上面。最低點用細格子找（x＝i/4）
const low = (a, b, c) => { let m = Infinity; for (let i = -200; i <= 200; i++) m = Math.min(m, (a * i * i + 4 * b * i + 16 * c) / 16); return m; };

const want = k.cs.map(c => find(1, 6, c));
ok(JSON.stringify(want) === '[[-5,-1],[-4,-2],[-3],[]]' && low(1, 6, 10) === 1, 'x²＋6x＋5／8／9／10');
k.cs.forEach((c, i) => { for (let x = -9; x <= 9; x++) if ((x - k.mid) ** 2 - (k.sq - c) !== x * x + 6 * x + c) ok(false, 'completing the square'); ok(has(t[i], `(x＋3)^{2}＝${h.n(k.sq - c)}`), 'step text right side ' + c);
  const X = uniq(dots(at(i + 1), 250).map(z => Math.round((-6 + (z - 50) / 540 * 6) * 100) / 100)); ok(JSON.stringify(X) === JSON.stringify(want[i]), `step ${i + 1} dots ${X} = ${want[i]}`); });
ok(has(t[0], '−1 和 −5') && has(t[1], '−2 和 −4') && has(t[2], '只剩 −3', '重根') && has(t[3], '沒有解'), 'step text 1～4');
// 途中：點真的是那個 c 的解
[1.4, 1.5, 1.6, 2.4].forEach(p => { const s = at(p), c = num(/6x＋([\d.]+)＝0/.exec(txt(s).replace(/x2/, ''))[1]), X = uniq(dots(s, 250).map(z => -6 + (z - 50) / 90)); ok(X.length === 2 && X.every(x => Math.abs(x * x + 6 * x + c) < 0.25), `between: c＝${c}, ${X}`); });
// 三列對照：兩個、一個、沒有
[5, 10].forEach(p => ok(JSON.stringify([66, 194, 322].map(y => uniq(dots(at(p), y, 8)).length)) === '[2,1,0]', 'rows 2／1／0 dots, step ' + p));
ok(has(txt(at(10)), '＝16', '＝0', '＝−4') && k.cs.map(c => 6 * 6 - 4 * c).join() === '16,4,0,-4', 'b²−4ac: 16, 0, −4');

// 公式的例子
ok(isRoot(k.eq, 5, 17, 4) && k.dEq === 17 && has(t[6], '25−8＝17') && !isRoot(k.eq, -5, 17, 4) && !isRoot(k.eq, 5, 1, 4), '2x²−5x＋1＝0: (5±√17)/4');
{ const X = dots(at(8), 250).map(z => -1 + (z - 50) / 67.5), f = x => 2 * x * x - 5 * x + 1; ok(X.length === 4 && X.filter(x => Math.abs(f(x)) < 0.02).length === 2 && X.filter(x => Math.abs(f(x)) > 5).length === 2, 'step 8: two right dots solve it, two wrong ones do not ' + X.map(x => f(x).toFixed(2))); ok(Math.abs(X.filter(x => x < 3).reduce((a, x) => a + x, 0) / 2 - 1.25) < 0.01 && has(t[7], '[[5/4]]'), 'middle 5/4'); }
// 第 7 步：掉下去的 2 和 −5 途中不相撞
for (let p = 6.23; p < 6.4; p += 0.01) { const Z = [...at(p).matchAll(/<text x="([\d.-]+)" y="([\d.-]+)" font-size="30"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], s: m[3] })), a = Z.find(z => z.s === '2'), b = Z.find(z => z.s.endsWith('5')); if (!a || !b || (Math.abs(a.x - b.x) < 45 && Math.abs(a.y - b.y) < 28)) ok(false, `step 7 numbers collide at ${p.toFixed(2)}: ${JSON.stringify([a, b])}`); }
// 錯法：9−8＝1 算出來的 −1、−2 代回去都不對
ok(isRoot(k.wr, -3, 17, 2) && k.dWr === 17 && !isRoot(k.wr, -3, k.bad, 2) && [-1, -2].every(x => x * x + 3 * x - 2 !== 0) && 1 - 3 - 2 === -4 && has(txt(at(9)), '1−3−2＝−4') && has(t[8], '9−8＝1', '9＋8＝17'), 'x²＋3x−2: 17, not 1');
{ const r = [...at(9).matchAll(/<rect x="([\d.]+)" y="(106|226)" width="([\d.]+)" height="44"/g)].map(m => [m[2], m[3] / 28]); ok(JSON.stringify(r) === '[["106",1],["106",8],["226",9],["226",8]]', 'bars 9−8 and 9＋8: ' + JSON.stringify(r)); }

// 練習
const [P, Q, W] = S.prac;
P.opts.forEach((o, i) => { const c = P.calc.cs[i]; ok(o === `x^{2}＋4x${c < 0 ? '−' : '＋'}${Math.abs(c)}＝0` && (low(1, 4, c) > 0) === (i === P.ans), `prac 1 ${o}: lowest ${low(1, 4, c)}`); });
ok(has(P.why, '16−20＝−4', '16＋20＝36', '16−12＝4', '16−16＝0'), 'prac 1 why');
Q.opts.forEach((o, i) => { const m = /^\[\[(−?\d+)±√\{(\d+)\}\/(\d+)\]\]$/.exec(o); ok((!!m && isRoot([1, -3, -5], num(m[1]), +m[2], +m[3])) === (i === Q.ans), 'prac 2 ' + o); });
ok(!isRoot([1, -3, -5], 6, 29, 2) && Q.opts[3] === '3±[[√{29}/2]]' && 9 + 5 === 14, 'prac 2: 3±√29/2 is (6±√29)/2, wrong');
{ const d = W.ans[0], [a, b, c] = [W.calc.a, W.calc.b, W.calc.c], q = Math.round(Math.sqrt(d)); ok(find(a, b, c)[0] === -1 && q * q === d && -b - q === -1 * 2 * a && isRoot([a, b, c], -b, d, 2 * a), 'prac 3: 16'); ok([4 - 12, 4 + 4].every(x => x !== d && W.why.includes(`寫 ${h.n(x)} `)), 'prac 3 wrong −8, 8'); }
P.opts.forEach(o => ok(P.why.includes(o), 'why explains ' + o));
ok(has(Q.why, '9＋20＝29', Q.opts[1], '寫成 −3', '根號裡是 14', '9＋5', '3 寫在分數外面') && Q.opts[0].startsWith('[[−3') && Q.opts[2].includes('√{14}'), 'prac 2 why covers the 3 wrong options');
console.log(`anim-CL: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
