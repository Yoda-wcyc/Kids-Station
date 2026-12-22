// anim-S.test.js — 🎬 S 分數乘分數：格子一格一格數（12 格、9 格、6 格）、圖上真的畫了幾格、練習用分數重算、每題只有一個對（node test/anim-S.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'S.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-S:', m); } };
const gcd = (a, b) => b ? gcd(b, a % b) : a, red = ([n, d]) => { const g = gcd(n, d); return [n / g, d / g]; };
const same = (x, y) => x[0] * y[1] === y[0] * x[1], f = x => `[[${x[0]}/${x[1]}]]`;
// 直的切 b 份取 a、橫的切 q 份取 p：一格一格數
const cut = (a, b, p, q) => { let all = 0, first = 0, got = 0; for (let c = 0; c < b; c++) for (let r = 0; r < q; r++) { all++; if (c < a) first++; if (c < a && r < p) got++; } return { all, first, got }; };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), n = cut(k.a, k.b, k.p, k.q);
ok(n.all === 12 && n.first === 9 && n.got === 6 && n.all === k.all && n.first === k.first && n.got === k.got && same([n.got, n.all], [1, 2]) && n.got < n.first, 'count 12 / 9 / 6 = 1/2 ' + JSON.stringify(n));

// 圖上的格數
const rects = s => (s.match(/<rect [^>]*>/g) || []).map(r => { const g = a => +(new RegExp(` ${a}="([\\d.]+)"`).exec(r) || [])[1]; return { x: g('x'), y: g('y'), w: g('width'), fill: / fill="([^"]*)"/.exec(r)[1] }; });
const cells = (i, fill, w) => rects(draw(i)).filter(r => r.fill === fill && r.w === w);
[1, 2, 3, 4, 5, 6, 7].forEach(i => ok(cells(i, C.blueL, 84).length === n.first, `step ${i + 1}: 9 flower cells`));
ok(cells(0, C.blueL, 84).length === 0 && cells(2, C.priL, 81).length === 0, 'steps 1, 3: nothing taken too early');
[3, 4, 5, 6, 7].forEach(i => ok(cells(i, C.priL, 81).length === n.got, `step ${i + 1}: 6 rose cells`));
ok([1, 2, 3, 4, 5, 6].every(d => draw(4).includes(`>${d}</text>`)), 'step 5 numbers 1-6');
const mid = 62 + 2 * 84, moved = cells(5, C.priL, 81); ok(moved.every(r => r.x + r.w < mid) && new Set(moved.map(r => r.x + ',' + r.y)).size === 6, 'step 6: 6 cells fill the left half, no overlap');
const m = cells(8, C.pri, 41).length, all = rects(draw(8)).filter(r => r.w === 41).length;
ok(m === 9 + 6 + 3 && all === 36 && [3, 2, 1].every(p => draw(8).includes(`>${cut(3, 4, p, 3).got} 格<`)), 'step 9: 9 + 6 + 3 cells: ' + m);

// 說明文字
ok(t[4].includes(`4×3＝${n.all} 格`) && t[4].includes(`3×2＝${n.got} 格`) && t[4].includes(f([n.got, n.all])) && t[5].includes(f(red([n.got, n.all]))) && t[7].includes(`${n.first} 格`) && t[7].includes(`${n.got} 格`) && t[8].includes('還是 9 格') && t[8].includes('剩 6 格') && t[8].includes('剩 3 格'), 'step text');

// 練習：選項全部換成分數，跟正解相等的只能有一個
const fr = o => /^\[\[(\d+)\/(\d+)\]\]$/.exec(o).slice(1).map(Number);
S.prac.slice(0, 2).forEach((P, i) => {
  const { x, y } = P.calc, c = cut(x[0], x[1], y[0], y[1]), v = red([c.got, c.all]), tag = `prac ${i + 1}`;
  ok(P.q.includes(f(x)) && P.q.includes(f(y)) && P.opts[P.ans] === f(v) && P.opts.filter(o => same(fr(o), v)).length === 1, `${tag}: ${f(v)}`);
  ok(P.opts.every(o => { const q = fr(o); return same(red(q), q) && gcd(q[0], q[1]) === 1; }), tag + ' options are all simplest');
  ok(P.why.includes(f([c.got, c.all])) && P.opts.every(o => P.why.includes(o)), tag + ' why explains every option');
});
const P1 = S.prac[0], P2 = S.prac[1], add = (x, y) => red([x[0] * y[1] + y[0] * x[1], x[1] * y[1]]), sub = (x, y) => red([x[0] * y[1] - y[0] * x[1], x[1] * y[1]]);
ok(P1.opts.includes(f([2 + 3, 5 + 4])) && P1.opts.includes(f(add([2, 5], [3, 4]))) && P1.opts.includes(f(red([2 * 3, 5 + 4]))), 'prac 1 wrong options: add parts, add, forgot to multiply denominators');
ok(P2.opts.includes(f([2, 5])) && P2.opts.includes(f([5 + 2, 6 + 5])) && P2.opts.includes(f(sub([5, 6], [2, 5]))), 'prac 2 wrong options: only the part, add parts, subtract');
const P3 = S.prac[2], less = P3.calc.ys.map(y => P3.calc.x[0] * y[0] * P3.calc.x[1] < P3.calc.x[0] * P3.calc.x[1] * y[1]);
ok(less.filter(Boolean).length === 1 && less[P3.ans] && P3.calc.ys.every((y, i) => P3.opts[i] === `${f(P3.calc.x)}×${y[0] === y[1] ? '1' : f(y)}`), 'prac 3: only one product is smaller');
console.log(`anim-S: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
