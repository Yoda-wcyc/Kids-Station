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
  const X = uniq(dots(at(i + 1), 244, 14).map(z => Math.round((-6 + (z - 50) / 540 * 6) * 100) / 100)); ok(JSON.stringify(X) === JSON.stringify(want[i]), `step ${i + 1} dots ${X} = ${want[i]}`); });
ok(has(t[0], '−1 和 −5') && has(t[1], '−2 和 −4') && has(t[2], '只剩 −3', '重根') && has(t[3], '沒有解'), 'step text 1～4');
// 途中：點真的是那個 c 的解
[1.4, 1.5, 1.6, 2.4].forEach(p => { const s = at(p), c = num(/6x＋([\d.]+)＝0/.exec(txt(s).replace(/x2/, ''))[1]), X = uniq(dots(s, 244, 14).map(z => -6 + (z - 50) / 90)); ok(X.length === 2 && X.every(x => Math.abs(x * x + 6 * x + c) < 0.25), `between: c＝${c}, ${X}`); });
// 第 3 步：兩點完全疊在一起的那一刻，才寫「＝0」、才變橘
for (let p = 2.02; p < 3.001; p += 0.01) { const s = at(p), X = uniq(dots(s, 244, 14)), zero = /\(x＋3\)2＝0(?!\.)/.test(txt(s).slice(0, 24)), pri = new RegExp(`r="14" fill="${C.pri.replace(/[()]/g, '\\$&')}"`).test(s); if (zero !== (X.length === 1) || pri !== zero) ok(false, `step 3 at ${p.toFixed(2)}: ${X} ${zero} ${pri}`); }
// 三列對照：兩個、一個、沒有
[5, 10].forEach(p => ok(JSON.stringify([66, 196, 326].map(y => uniq(dots(at(p), y, 12)).length)) === '[2,1,0]', 'rows 2／1／0 dots, step ' + p));
ok(has(txt(at(10)), '＝16', '＝0', '＝−4') && k.cs.map(c => 6 * 6 - 4 * c).join() === '16,4,0,-4', 'b²−4ac: 16, 0, −4');

// 公式的例子
ok(isRoot(k.eq, 5, 17, 4) && k.dEq === 17 && has(t[6], '25−8＝17') && !isRoot(k.eq, -5, 17, 4) && !isRoot(k.eq, 5, 1, 4), '2x²−5x＋1＝0: (5±√17)/4');
{ const X = dots(at(8), 262, 13).map(z => -1 + (z - 50) / 67.5), f = x => 2 * x * x - 5 * x + 1; ok(X.length === 4 && X.filter(x => Math.abs(f(x)) < 0.02).length === 2 && X.filter(x => Math.abs(f(x)) > 5).length === 2, 'step 8: two right dots solve it, two wrong ones do not ' + X.map(x => f(x).toFixed(2))); ok(Math.abs(X.filter(x => x < 3).reduce((a, x) => a + x, 0) / 2 - 1.25) < 0.01 && has(t[7], '[[5/4]]'), 'middle 5/4'); }
// 第 7 步：公式的三格一格一格換，換的順序、每一刻的樣子都要對；5＝−(−5)、4＝2×2、25−8＝(−5)²−4×2×1
{ const f = p => txt(at(p)).split('＝0')[1], [a, b, c] = k.eq; ok(-b === 5 && 2 * a === 4 && b * b === 25 && 4 * a * c === 8, 'step 7 numbers');
  [[6.03, 'x＝−b±b2−4ac2a'], [6.25, 'x＝5±b2−4ac2a−b＝5'], [6.45, 'x＝5±b2−4ac42a＝4'], [6.7, 'x＝5±25−844×2×1＝8'], [7, 'x＝5±17425−8＝17']].forEach(([p, w]) => ok(f(p) === w, `step 7 at ${p}: ${f(p)}`)); }
// 錯法：9−8＝1 算出來的 −1、−2 代回去都不對
ok(isRoot(k.wr, -3, 17, 2) && k.dWr === 17 && !isRoot(k.wr, -3, k.bad, 2) && [-1, -2].every(x => x * x + 3 * x - 2 !== 0) && has(txt(at(9)), '9−8 ✗', '9＋8＝17 ✓') && has(t[8], '9−8＝1', '9＋8＝17'), 'x²＋3x−2: 17, not 1');
{ const r = [...at(9).matchAll(/<rect x="([\d.]+)" y="(122|252)" width="([\d.]+)" height="58"/g)].map(m => [m[2], m[3] / 34]); ok(JSON.stringify(r) === '[["122",1],["122",8],["252",9],["252",8]]', 'bars 9−8 and 9＋8: ' + JSON.stringify(r)); }

// 每一步停下來時，圖上的字和算式（照畫的順序）要一模一樣
[
  'x 2 ＋6x＋5＝0 (x＋3) 2 ＝4 −6 −5 −4 −3 −2 −1 0 2 2 x＝−1 或 x＝−5',
  'x 2 ＋6x＋8＝0 (x＋3) 2 ＝1 −6 −5 −4 −3 −2 −1 0 1 1 x＝−2 或 x＝−4',
  'x 2 ＋6x＋9＝0 (x＋3) 2 ＝0 −6 −5 −4 −3 −2 −1 0 x＝−3，重根',
  'x 2 ＋6x＋10＝0 (x＋3) 2 ＝−1 −6 −5 −4 −3 −2 −1 0 平方不會是負的 沒有解',
  '(x＋3) 2 ＝4 右邊是正的 兩個解 (x＋3) 2 ＝0 右邊是 0 重根 (x＋3) 2 ＝−1 右邊是負的 沒有解',
  'ax 2 ＋bx＋c＝0 照樣配方 x＝ −b ± b 2 −4ac 2a 紫色這塊：看有幾個解',
  '2 x 2 −5 x ＋1 ＝0 x＝ 5 ± 17 4 25−8＝17',
  '−1 0 1 2 3 4 5 6 7 x＝ 5± 17 4 5 4 x＝5± 17 4 ✗ 5 整個上面都要÷4',
  'x 2 ＋3x −2 ＝0 根號裡寫成 9−8 ✗ 1 拿掉 8 減負的，要變加 9 加上 8 9＋8＝17 ✓',
  'b 2 −4ac＝16 大於 0 兩個解 b 2 −4ac＝0 等於 0 重根 b 2 −4ac＝−4 小於 0 沒有解'
].forEach((w, i) => { const g = [...S.draw({ p: i + 1 }, A.h).matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半的時候，圖上的字也要一模一樣（每換一句式子就抽一格）
[
  [1.5, 'x 2 ＋6x＋7.8＝0 (x＋3) 2 ＝1.2 −6 −5 −4 −3 −2 −1 0'],
  [5.75, 'ax 2 ＋bx＋c＝0 照樣配方 x＝ −b ± b 2 −4ac 2a 紫色這塊：看有幾個解'],
  [6.03, '2 x 2 −5 x ＋1 ＝0 x＝ −b ± b 2 −4ac 2a'],
  [6.2, '2 x 2 −5 x ＋1 ＝0 x＝ 5 ± b 2 −4ac 2a −b＝5'],
  [6.45, '2 x 2 −5 x ＋1 ＝0 x＝ 5 ± b 2 −4ac 4 2a＝4'],
  [6.7, '2 x 2 −5 x ＋1 ＝0 x＝ 5 ± 25−8 4 4×2×1＝8'],
  [8.1, 'x 2 ＋3x −2 ＝0 根號裡寫成 9−8 ✗'],
  [8.52, 'x 2 ＋3x −2 ＝0 根號裡寫成 9−8 ✗ 1 拿掉 8 減負的，要變加 9'],
  [9.02, '(x＋3) 2 ＝4 右邊是正的 兩個解 (x＋3) 2 ＝0 右邊是 0 重根 (x＋3) 2 ＝−1 右邊是負的 沒有解'],
  [9.2, 'b 2 −4ac＝16 大於 0 兩個解 (x＋3) 2 ＝0 右邊是 0 重根 (x＋3) 2 ＝−1 右邊是負的 沒有解'],
  [9.45, 'b 2 −4ac＝16 大於 0 兩個解 b 2 −4ac＝0 等於 0 重根 (x＋3) 2 ＝−1 右邊是負的 沒有解']
].forEach(([p, w]) => { const g = [...S.draw({ p }, A.h).matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' '); ok(g === w, `p＝${p} 圖上的字：${g}`); });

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
