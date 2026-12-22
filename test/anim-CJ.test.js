// anim-CJ.test.js — 🎬 CJ 乘起來是 0：解用「從 −30 到 30 一個一個代進去」找；數線上的點、兩個括號的值從圖上讀出來重算（node 測試/anim-CJ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CJ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CJ:', m); } };
const k = S.key, h = A.h, C = h.C, n = h.n, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), has = (s, ...x) => x.every(y => s.includes(y));
const find = f => { const o = []; for (let x = -30; x <= 30; x++) if (f(x) === 0) o.push(x); return o; }, same = (a, b) => JSON.stringify([...a].sort((x, y) => x - y)) === JSON.stringify([...b].sort((x, y) => x - y));
const txt = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
const dots = (s, y, c) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="9" fill="([^"]*)"/g)].filter(m => Math.abs(+m[2] - y) < 0.6 && m[3] === c).map(m => +m[1]);
const val = (x, lo, hi) => Math.round((lo + (x - 60) / 520 * (hi - lo)) * 100) / 100;

// 解：代進去找
ok(same(find(x => (x - 2) * (x - 5)), k.r) && same(find(x => x * x - 7 * x + 10), k.r) && has(t[4], 'x^{2}−7x＋10＝0', '(x−2)(x−5)＝0'), '(x−2)(x−5)＝0 ⇔ x²−7x＋10＝0: 2, 5');
ok(same(find(x => x * x - 5 * x), [0, k.lose]) && has(t[5], 'x^{2}＝5x', '只剩 x＝5', '0×0＝5×0') && has(t[6], 'x＝0 或 5', 'x(x−5)＝0'), 'x²＝5x: 0 and 5');
ok(same(find(x => (x - 2) * (x - 5) - 10), k.tenSol) && same(find(x => x * x - 7 * x), k.tenSol) && has(t[8], 'x^{2}−7x＝0', 'x＝0 或 7'), '(x−2)(x−5)＝10: 0 and 7');
{ const w = find(x => x - 2 - 10)[0]; ok(w === 12 && (w - 2) * (w - 5) === 70 && !k.tenSol.includes(w) && has(txt(at(8)).join(''), '12', '10×7＝70'), 'splitting 10: x＝12 gives 70, not 10'); }
ok(same(find(x => (x + 4) * (x - 1)), k.sgn) && (4 + 4) * (4 - 1) !== 0 && has(t[9], '(x＋4)(x−1)＝0', '是 −4，不是 4', '另一個解是 1'), '(x＋4)(x−1)＝0: −4, 1; 4 fails');
ok(has(t[3], `${3 - 2}×(−${5 - 3})＝−${(3 - 2) * (5 - 3)}`) && has(t[2], 'x＝2', 'x＝5'), 'x＝3 → −2');

// 第 1 步：長方形真的縮成 0，寫的面積＝寬×高
[0.45, 0.6, 0.8].forEach(p => { const s = at(p), r = [...s.matchAll(/<rect [^>]*width="([\d.]+)" height="([\d.]+)"[^>]*fill="var\(--an-(blueL|priL)/g)].map(m => [m[1] / 45, m[2] / 45]); ok(r.length === 2 && r[0][0] < 4 && Math.abs(r[0][1] - 3) < 0.01 && r[1][1] < 3 && Math.abs(r[1][0] - 4) < 0.01, 'step 1 shrinking at ' + p); });
for (let p = 0.3; p < 1; p += 0.02) txt(at(p)).join(' ').replace(/([\d.]+)×([\d.]+)＝([\d.]+)/g, (z, a, b, c) => { if (Math.abs(a * b - c) > 1e-9) ok(false, 'step 1 halfway: ' + z); });
ok(!/<rect [^>]*fill="var\(--an-(blueL|priL)/.test(at(1)) && has(txt(at(1)).join('|'), '0×3＝0', '4×0＝0'), 'step 1 ends with zero area');

// 第 2～4、10 步：走路途中，點的位置、x、兩個括號、乘積是同一組
const num = s => +s.replace('−', '-');
const walk = (p, P, lo, hi) => { const s = at(p), T = txt(s), x = num(T.find(z => /^x＝[−\d.]+$/.test(z)).slice(2)), i = T.indexOf('×'), a = num(T[i - 1]), b = num(T[T.indexOf('＝', i) - 1]), m = num(T[T.indexOf('乘起來') + 1]);
  const xs = [C.pri, C.ok, C.no].flatMap(c => dots(s, 150, c)).map(z => val(z, lo, hi));
  ok(Math.abs(a - (x - P[0])) < 1e-9 && Math.abs(b - (x - P[1])) < 1e-9 && Math.abs(m - a * b) < 0.006 && xs.some(z => Math.abs(z - x) < 0.06), `walk p=${p}: x=${x}, ${a}×${b}＝${m}, dots ${xs}`); return [x, m]; };
[1.6, 2, 2.2, 2.5, 2.7, 3, 3.4, 4].forEach(p => walk(p, k.r, -1, 7)); [9.5, 9.7, 10].forEach(p => walk(p, k.sgn, -5, 5));
ok(walk(2.45, k.r, -1, 7).join() === '2,0' && walk(3, k.r, -1, 7).join() === '5,0' && walk(4, k.r, -1, 7).join() === '3,-2' && walk(10, k.sgn, -5, 5).join().replace('-0', '0') === '-4,0', 'stops at 2, 5, 3, −4');
// 第 5、7、9 步：數線上的點＝代進去找到的解
[[5, k.r], [7, [0, k.lose]], [9, k.tenSol]].forEach(([p, r]) => ok(same(dots(at(p), 312, C.ok).map(z => Math.round(val(z, -1, 8))), r), `step ${p} dots on the line: ${r}`));
// 第 6 步：x＝5 和 0 時兩塊一樣大，中間不一樣
[[5.4, '＝'], [5.7, '≠'], [6, '＝']].forEach(([p, w]) => { const T = txt(at(p)), g = z => num(T.find(q => q.startsWith(z) && !q.includes('＝5×')).split('＝')[1]), a = g('x×x＝') , b = g('5×x＝'); ok((a === b) === (w === '＝') && T.includes(w), `step 6 p=${p}: ${a} ${w} ${b}`); });
// 第 8 步：換形狀，面積一直是 10
[7.2, 7.4, 7.5, 8].forEach(p => { const m = /<rect [^>]*width="([\d.]+)" height="([\d.]+)"[^>]*fill="var\(--an-priL/.exec(at(p)); ok(m && Math.abs(m[1] * m[2] / 784 - 10) < 0.1, 'step 8 area 10 at ' + p); });

// 練習：每個選項的數都代回去
const nums = o => (o.match(/−?\d+/g) || []).map(num), [P, Q, W] = S.prac, right = (p, f) => { const r = find(f); p.opts.forEach((o, i) => ok(same(nums(o), r) === (i === p.ans), `${p.q} ${o} vs ${r}`)); };
right(P, x => (x - P.calc.r[0]) * (x - P.calc.r[1])); right(Q, x => x * x - Q.calc.k * x); right(W, x => (x - W.calc.r[0]) * (x - W.calc.r[1]) - W.calc.m);
ok(same(nums(P.opts[0]), P.calc.r.map(x => -x)) && same(nums(P.opts[1]), P.calc.r.map(Math.abs)) && nums(P.opts[3])[0] === P.calc.r[0], 'prac 1 wrong options');
ok(8 * 8 === 64 && has(Q.why, '64 不等於 −64') && nums(Q.opts[2])[1] === -8, 'prac 2 wrong options');
ok(same(nums(W.opts[1]), W.calc.r.map(r => find(x => x - r - 10)[0])) && same(nums(W.opts[2]), W.calc.r) && same(nums(W.opts[3]), nums(W.opts[0]).map(x => -x)) && find(x => (x - 6) * (x + 1) - (x * x - 5 * x - 6)).length === 61, 'prac 3 wrong options');
S.prac.forEach(p => p.opts.forEach((o, i) => ok(i === p.ans || p.why.includes(o), 'why explains ' + o)));
console.log(`anim-CJ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
