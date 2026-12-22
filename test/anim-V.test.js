// anim-V.test.js — 🎬 V 分數除法：把「1」切成很細的小格，一份一份拿走來數；圖上「1」都一樣長、格子數對；練習和錯的選項重算（node test/anim-V.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'V.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js')), W = require(path.join(__dirname, '..', 'math', 'anim', 'W.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-V:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const gcd = (a, b) => b ? gcd(b, a % b) : a, red = ([n, d]) => { const g = gcd(n, d); return [n / g, d / g]; }, f = x => `[[${x[0]}/${x[1]}]]`;
// 切成 a 分母×b 分母 的小格，每次拿走一份 → {滿的份數, 剩下的小格, 一份幾小格}
const take = (a, b) => { const one = a[1] * b[1], part = one / b[1] * b[0]; let left = one / a[1] * a[0], n = 0; while (left >= part) { left -= part; n++; } return { n, left, part, one }; };
const quo = (a, b) => { const r = take(a, b); return red([r.n * r.part + r.left, r.part]); };
const [p1, p2, p3] = k.p, r1 = take(p1.a, p1.b), r2 = take(p2.a, p2.b), r3 = take(p3.a, p3.b);
ok(r1.n === 3 && !r1.left && r2.n === 6 && !r2.left, '6/7÷2/7 = 3, 3/4÷1/8 = 6');
ok(r3.n === 1 && red([r3.left, r3.one]).join() === '1,6' && red([r3.left, r3.part]).join() === '1,2' && quo(p3.a, p3.b).join() === '3,2', '1/2÷1/3: 1 份，剩 1/6，是半份');
ok(k.one === W.key.one && k.x0 === W.key.x0, 'V and W draw 1 with the same length');

// 圖
const rects = i => [...draw(i).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="\d+" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], f: m[5] }));
const near = (a, b) => Math.abs(a - b) < 0.2, on = q => q.f === C.priL || q.f === C.blueL, sum = a => a.reduce((x, q) => x + q.w, 0);
[0, 1].forEach(i => { const c = rects(i).filter(q => near(q.w, 72) && q.y === 142 && on(q)); ok(c.length === 6 && near(sum(c), 504 * 6 / 7), `step ${i + 1}: 6 cells of 1/7`); });
[2, 3].forEach(i => ok(near(sum(rects(i).filter(q => q.y === 142 && q.f === C.priL)), 504 * 3 / 4), `step ${i + 1}: 3/4 of the bar`));
ok(rects(2).some(q => q.f === C.blueL && near(q.w, 504 / 8)), 'step 3: one 1/8 piece');
ok((draw(3).match(/>8<\/text>/g) || []).length === 6 + 5 && [1, 2, 3, 4, 5, 6].every(n => draw(3).includes(`>${n}</text>`)), 'step 4: six 1/8 labels (＋5 in the two formulas), counted 1-6');
[[84, 3], [222, 6]].forEach(([y, n]) => { const c = rects(4).filter(q => q.y === y && on(q)); ok(c.length === n && near(sum(c), 378) && draw(4).includes(`>${n} 份<`), `step 5: ${n} parts in the same 3/4`); });
[5, 6, 7, 8].forEach(i => ok(near(sum(rects(i).filter(q => q.y === 118 && q.f === C.priL)), 504 / 2), `step ${i + 1}: 1/2 of the bar`));
const low = i => rects(i).filter(q => q.y === 208 && on(q)); ok(low(5).length === 2 && near(sum(low(5)), 504 / 3) && [6, 7, 8].every(i => low(i).length === 3), 'steps 6-9: one part = 2 cells, then 2 + 1 cells');

// 說明文字
ok(t[0].includes('有 3 份') && t[1].includes(f(p1.a)) && t[1].includes(f(p1.b)) && t[1].includes('有 3 份') && t[2].includes(f(p2.a)) && t[2].includes(f(p2.b)) && t[3].includes('[[6/8]]') && t[3].includes('有 6 份') && 6 * 4 === 3 * 8 && t[4].includes('商是 6') && t[5].includes('[[3/6]]') && t[5].includes('[[2/6]]') && t[7].includes('3÷2＝[[3/2]]') && t[7].includes('1 又 [[1/2]] 份') && t[8].includes('[[1/6]]'), 'step text');

// 練習
const val = o => { const m = /^(?:(\d+)(?: 又 )?)?(?:\[\[(\d+)\/(\d+)\]\])?(?: 瓶)?$/.exec(o); return red([(+m[1] || 0) * (+m[3] || 1) + (+m[2] || 0), +m[3] || 1]); };
const [a, b, c] = S.prac, one = (P, v) => P.opts.filter(o => val(o).join() === v.join()).length === 1 && val(P.opts[P.ans]).join() === v.join();
const has = (P, v) => P.opts.some(o => val(o).join() === red(v).join());
ok(a.q.includes(f(a.calc.a)) && a.q.includes(f(a.calc.b)) && quo(a.calc.a, a.calc.b).join() === '8,3' && one(a, [8, 3]) && has(a, [2 * 1, 3 * 4]) && has(a, [3, 8]) && has(a, [2, 1]), 'prac 1: 8/3 + multiply, reversed, numerators only');
ok(b.q.includes(f(b.calc.a)) && b.q.includes(f(b.calc.b)) && b.ans[0] === take(b.calc.a, b.calc.b).n && take(b.calc.a, b.calc.b).left === 0 && b.ans[0] === 6, 'prac 2: 6');
const m = take(c.calc.a, c.calc.b);
ok(c.q.includes(f(c.calc.a)) && c.q.includes(f(c.calc.b)) && one(c, [3, 2]) && m.n === 1 && red([m.left, m.one]).join() === '1,4' && has(c, [5, 4]) && has(c, [3, 1]) && has(c, [2, 3]), 'prac 3: 1 又 1/2, leftover 1/4 of a litre');
ok(a.opts.every(o => a.why.includes(o)) && ['1 又 [[1/2]] 瓶', '不是 [[1/4]] 瓶', '3 瓶', '[[2/3]] 瓶'].every(o => c.why.includes(o)), 'why explains every option');
console.log(`anim-V: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
