// anim-AM.test.js — 🎬 AM 和差問題和年齡問題：把所有分法列一遍（12 和 8）、一年一年長大找 3 倍（4 年後 42 和 14）、圖上每條線段的長度都照比例（途中也是）、練習列舉（node test/anim-AM.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AM.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AM:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), near = (a, b) => Math.abs(a - b) <= 0.11;
const split = (sum, dif) => { const o = []; for (let b = 0; b <= sum; b++) if (b - (sum - b) === dif) o.push(b); return o; };
const years = (a, b, x) => { const o = []; for (let y = 0; y <= 100; y++) if (a + y === x * (b + y)) o.push(y); return o; };
ok(split(20, 4).join() === '12' && k.big === 12 && k.sml === 8 && k.sum === 20 && k.dif === 4, '12 and 8');
ok(years(38, 10, 3).join() === '4' && k.yr === 4 && k.son2 === 14 && 38 + 4 === 42 && 10 + 4 === 14, '3 times after 4 years');
for (let y = 0; y <= 60; y++) if ((38 + y) - (10 + y) !== 28) ok(false, 'gap changes'); ok(k.age === 28, 'gap 28');

// 線段長度
const mid = (i, p) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), lin = S.steps[i].lin || [], v = {}; Object.keys(b).forEach(x => { v[x] = lin.includes(x) ? a[x] + (b[x] - a[x]) * p : b[x]; }); return v; };
const draw = v => S.draw(typeof v === 'number' ? A.stateAt(S, v) : v, A.h);
const rects = (s, y, fill) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].filter(m => +m[2] === y && m[5] === fill).map(m => ({ x: +m[1], w: +m[3] }));
ok((draw(0).match(/r="17"/g) || []).length === 20 && rects(draw(0), 72, C.blueL).length === 0, 'step 1: 20 marbles, no bars yet');
[1, 2, 3, 4].forEach(i => { const s = draw(i); ok(near(rects(s, 72, C.blueL)[0].w, 12 * k.U) && near(rects(s, 162, C.okL)[0].w, 8 * k.U), `step ${i + 1}: 12 and 8 long`); });
ok(near(rects(draw(1), 72, C.priL)[0].w, 4 * k.U) && near(rects(draw(1), 72, C.priL)[0].x, k.X0 + 8 * k.U), 'the extra 4');
{ const s = draw(1), fills = [...s.matchAll(/<rect x="([\d.]+)" y="72" width="([\d.]+)"[^>]* fill="([^"]*)"/g)].filter(m => m[3] !== 'none' && +m[1] + +m[2] > k.X0 + 11 * k.U); ok(fills.length > 2 && fills[fills.length - 1][3] === C.priL, 'the extra 4 is drawn on top, not hidden'); }
ok(near(rects(draw(2), 162, C.paper).filter(r => near(r.w, 4 * k.U))[0].x, k.X0 + 8 * k.U) && 8 + 4 === 12, 'filled 4: same length');
ok(near(rects(draw(3), 228, C.noL)[0].w, 24 * k.U) && 24 > 20 && rects(draw(4), 228, C.noL).length === 0, 'step 4: the wrong 24 is really drawn');
const line = (s, y) => [...s.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].filter(m => +m[2] === y).map(m => +m[1]);
ok(new Set(line(draw(4), 162)).size === 7 && new Set(line(draw(4), 72)).size === 11, 'one box is one marble: 8 and 12 boxes');
[1, 2, 3].forEach(i => ok(line(draw(i), 162).length === 0, `step ${i + 1}: no boxes on the bar before the answer`));
[[5, 0, 0], [6, 0, 1], [7, 1, 4], [8, 4, 4]].forEach(([i, a, b]) => { for (let p = 0; p <= 1.0001; p += 0.1) { const y = a + (b - a) * p, s = draw(mid(i, p)), d = rects(s, 76, C.blueL)[0], n = rects(s, 168, C.okL)[0], g = rects(s, 168, 'none')[0]; ok(near(d.w, (38 + y) * k.Y) && near(n.w, (10 + y) * k.Y) && near(g.w, 28 * k.Y) && Math.abs(g.x + g.w - d.x - d.w) < 0.3, `step ${i + 1}, year ${y.toFixed(1)}`); } });
{ const c = line(draw(8), 76).map(x => (x - k.X0) / k.Y); ok(c.length === 2 && near(c[0], 14) && near(c[1], 28), 'father cut into 3 equal parts of 14: ' + c); }

ok(t[2].includes('20＋4＝24') && t[4].includes('24÷2＝12') && t[4].includes('12－4＝8') && t[5].includes('38－10＝28') && t[6].includes('39 歲') && t[6].includes('11 歲') && t[8].includes('28÷2＝14') && t[8].includes('42 歲') && t[8].includes('14－10＝4'), 'step text');

const [P1, P2, P3] = S.prac, num = o => parseInt(o, 10);
ok(years(P1.calc.a, P1.calc.b, P1.calc.x).join() === '12' && P1.ans[0] === 12 && 39 + 12 === 3 * (5 + 12) && P1.q.includes('39 歲') && P1.q.includes('表妹今年 5 歲') && P1.why.includes('34÷2＝17') && P1.why.includes('17－5＝12'), 'prac 1: 12');
{ const w = (P1.calc.a - P1.calc.b) / P1.calc.x; ok(!Number.isInteger(w) && ![w, w - P1.calc.b].some(x => [Math.floor(x), Math.round(x)].includes(P1.ans[0])), 'prac 1: gap÷3 never gives the answer: ' + w); }
ok(split(36, 8).join() === '22' && P2.opts[P2.ans] === '22 張' && P2.opts.filter(o => split(36, 8).includes(num(o))).length === 1 && [36 + 8, 36 - 22, 36 / 2 + 8].every(x => P2.opts.includes(x + ' 張') && P2.why.includes(x + ' 張')), 'prac 2: 22');
let a = P3.calc.a, b = P3.calc.b; for (let i = 0; i < P3.calc.y; i++) { a++; b++; } ok(a - b === 32 && P3.opts[P3.ans] === '32 歲' && P3.opts.filter(o => num(o) === a - b).length === 1 && P3.opts.includes(46 - 9 + ' 歲') && P3.opts.includes(41 - 14 + ' 歲') && P3.why.includes('46－14＝32'), 'prac 3: 32');
console.log(`anim-AM: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
