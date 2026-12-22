// anim-AE.test.js — 🎬 AE 放大圖：一格一格數（6、24、54、錯的 20），圖上長方形的長寬照格子量，排進去的原圖不重疊、剛好鋪滿（node test/anim-AE.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AE.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AE:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const count = (w, h) => { let n = 0; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) n++; return n; };
const sum = (x, n) => { let r = 0; for (let i = 0; i < n; i++) r += x; return r; };   // 幾倍＝連加幾次
ok(k.a === 3 && k.b === 2 && k.area === count(3, 2), 'original 3×2 = 6');
// 圖上的長方形：[欄, 列, 寬, 高]（格）
const rects = i => (draw(i).match(/<rect [^>]*>/g) || []).map(r => { const g = a => +(new RegExp(` ${a}="([\\d.-]+)"`).exec(r) || [])[1], q = a => new RegExp(` ${a}="([^"]*)"`).exec(r)[1]; return { c: (g('x') - k.x0) / k.u, r: (g('y') - k.y0) / k.u, w: g('width') / k.u, h: g('height') / k.u, stroke: q('stroke'), sw: g('stroke-width'), fill: q('fill') }; });
const near = (a, b) => Math.abs(a - b) < 0.01, rim = (i, c) => rects(i).filter(r => r.stroke === c && r.sw === 4 && r.fill === 'none');
[0, 1, 2, 3, 4, 5, 6, 7].forEach(i => { const r = rim(i, C.blue); ok(r.length === 1 && near(r[0].w, 3) && near(r[0].h, 2) && near(r[0].c, 1), `step ${i + 1}: original stays 3×2`); });
[[1, 2], [2, 2], [4, 2], [5, 2], [6, 2], [7, 3]].forEach(([i, n]) => { const r = rim(i, C.pri); ok(r.length === 1 && near(r[0].w, sum(3, n)) && near(r[0].h, sum(2, n)) && Number.isInteger(+r[0].c.toFixed(3)) && Number.isInteger(+r[0].r.toFixed(3)), `step ${i + 1}: ${n}× = ${sum(3, n)}×${sum(2, n)} cells, on the grid`); });
{ const r = rim(3, C.no); ok(r.length === 1 && near(r[0].w, 5) && near(r[0].h, 4) && 5 * 2 !== 4 * 3, 'step 4: wrong one is 5×4 and not the same shape'); }
// 排進去的原圖：把每一塊蓋到的格子記下來，剛好鋪滿、不重疊
const tiled = i => { const b = rim(i, C.pri)[0], seen = {}; let n = 0; rects(i).filter(r => r.stroke === C.blue && r.sw === 3.5).forEach(r => { n++; for (let x = 0; x < 3; x++) for (let y = 0; y < 2; y++) { const key = Math.round(r.c + x) + ',' + Math.round(r.r + y); seen[key] = (seen[key] || 0) + 1; } }); return { n, cells: Object.keys(seen).length, over: Object.values(seen).some(x => x > 1), out: Object.keys(seen).some(q => { const [x, y] = q.split(',').map(Number); return x < Math.round(b.c) || x >= Math.round(b.c + b.w) || y < Math.round(b.r) || y >= Math.round(b.r + b.h); }) }; };
[[4, 4, count(6, 4)], [5, 4, 24], [6, 2, 12], [7, 9, count(9, 6)]].forEach(([i, n, c]) => { const q = tiled(i); ok(q.n === n && q.cells === c && !q.over && !q.out, `step ${i + 1}: ${n} copies cover ${c} cells ` + JSON.stringify(q)); });
ok([1, 2, 3, 4].every(n => draw(4).includes(`>${n}</text>`)) && [5, 6, 7, 8, 9].every(n => draw(7).includes(`>${n}</text>`)), 'copies are numbered');

// 說明文字
ok(t[1].includes('3×2＝6 格') && t[1].includes('2×2＝4 格') && t[3].includes('3＋2＝5') && t[4].includes('放得下 4 個') && t[5].includes(`6×4＝${count(6, 4)} 格`) && t[5].includes('24÷6＝4') && t[6].includes('12 格') && t[7].includes(`${count(9, 6)} 格`) && count(9, 6) === 54 && t[7].includes('3×3＝9 倍') && 54 / 6 === 9, 'step text');
{ const d = draw(8); [[1, 6], [2, 24], [3, 54]].forEach(([, c]) => ok(d.includes(`>${c} 格<`), 'summary ' + c)); ok(rects(8).filter(r => r.stroke === C.blue).length === 1 + 4 + 9, 'summary 1 / 4 / 9 copies'); }

// 練習
const [a, b, c] = S.prac; let area = 0; for (let i = 0; i < a.calc.k; i++) for (let j = 0; j < a.calc.k; j++) area += a.calc.s;
ok(a.ans[0] === area && area === 63 && a.q.includes('7 平方公分') && a.q.includes('3 倍') && a.why.includes(`寫 ${7 * 3} `) && a.why.includes(`寫 ${7 + 3} `), 'prac 1: ' + area);
const lw = (x, y) => `長 ${x} 公分、寬 ${y} 公分`;
ok(b.q.includes(lw(4, 3)) && b.opts[b.ans] === lw(4 + 4, 3 + 3) && b.opts.filter(o => { const [x, y] = o.match(/\d+/g).map(Number); return x === 8 && y === 6; }).length === 1 && b.opts.includes(lw(4 + 2, 3 + 2)) && b.opts.includes(lw(8, 3)) && b.opts.filter((_, i) => i !== b.ans).every(o => b.why.includes(`選「${o}」`)), 'prac 2: ' + b.opts[b.ans]);
// 角度：用座標量放大前後的角
const deg = m => { const p = [m * 5, 0], q = [m * 4 * Math.cos(50 * Math.PI / 180), m * 4 * Math.sin(50 * Math.PI / 180)]; return Math.round(Math.acos((p[0] * q[0] + p[1] * q[1]) / Math.hypot(...p) / Math.hypot(...q)) * 180 / Math.PI); };
ok(deg(1) === c.calc.a && c.opts[c.ans] === `${deg(c.calc.k)} 度` && c.opts.filter(o => o === '50 度').length === 1 && [100, 25, 52].every(x => c.opts.includes(`${x} 度`) && c.why.includes(`選 ${x} 度`)), 'prac 3: ' + deg(2));
console.log(`anim-AE: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
