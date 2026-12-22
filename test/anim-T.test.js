// anim-T.test.js — 🎬 T 百分率：格子一格一格數（25→100、15→60、80／20）、打折重算、圖上真的塗了幾格、練習答案和錯的選項重算（node test/anim-T.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'T.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-T:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
// 每人切成 4 小格，一格一格數
let all = 0, on = 0; for (let p = 0; p < 25; p++) for (let j = 0; j < 4; j++) { all++; if (p < 15) on++; }
ok(all === 100 && on === 60 && k.all === 25 && k.part === 15 && k.split === 4 && k.pct === on && 15 / 25 === 0.6 && 0.6 * 100 === 60 && 25 / 15 > 1, '15/25 = 60/100');
const each = 500 / 100; let pay = 0, off = 0; for (let i = 0; i < 100; i++) i < 80 ? pay += each : off += each;
ok(each === 5 && pay === 400 && off === 100 && k.sale === pay && 500 * 80 / 100 === pay && 500 - 500 * 80 / 100 === 100 && 500 * 20 / 100 === 100, '80% of 500 = 400; minus 80% leaves 100');

// 圖上的格數（大格 56 寬、小格 26 寬）
const cells = (i, w) => (draw(i).match(/<rect [^>]*>/g) || []).filter(r => r.includes(` width="${w}" height="${w}"`)).map(r => / fill="([^"]*)"/.exec(r)[1]);
const n = (i, w, c) => cells(i, w).filter(x => x === c).length;
[0, 1, 2].forEach(i => ok(cells(i, 56).length === 25 && n(i, 56, C.pri) === 15 && n(i, 56, C.blueL) === 10, `step ${i + 1}: 25 cells, 15 on`));
[3, 4, 5, 9].forEach(i => ok(cells(i, 26).length === 100 && n(i, 26, C.pri) === 60, `step ${i + 1}: 100 cells, 60 on`));
[6, 7, 8].forEach(i => ok(cells(i, 26).length === 100 && n(i, 26, C.ok) === 80 && n(i, 26, C.blueL) === 20, `step ${i + 1}: 100 cells, 80 paid`));
// 25 大格切開後，塗色的還是同一塊地方（前 3 排 → 前 6 排）
const v = Object.assign({}, A.stateAt(S, 3), { sp: 0.02 }); ok((S.draw(v, A.h).match(new RegExp(`<rect [^>]*fill="${C.pri.replace(/[()]/g, '\\$&')}"`, 'g')) || []).length >= 60, 'split starts with 60 on');

// 說明文字
ok(t[1].includes('15÷25＝0.6') && t[2].includes('25÷15 比 1 大') && t[3].includes(`25×4＝${all}`) && t[4].includes(`15×4＝${on} 格`) && t[4].includes(`${on}%`) && t[5].includes('0.6×100＝60') && t[6].includes('付原價的 80%') && t[6].includes('不是減 80%') && t[7].includes('1 格是 5 元') && t[7].includes(`500×0.8＝${pay} 元`) && t[8].includes(`便宜的 ${off} 元`) && t[8].includes('只要付 100 元'), 'step text');
const d9 = draw(8); ['付 400', '便宜 100', '付 100', '便宜 400'].forEach(s => ok(d9.includes(`>${s}<`), 'step 9 ' + s));

// 練習
const num = s => +s.replace(/[^\d.]/g, ''), [a, b, c] = S.prac, pct = q => q.part * 100 / q.all;
ok(a.q.includes(` ${a.calc.all} 題`) && a.q.includes(` ${a.calc.part} 題`) && a.ans[0] === pct(a.calc) && a.ans[0] === 85 && a.why.includes('34÷40＝0.85') && 34 / 40 === 0.85 && 40 / 34 > 1 && a.why.includes(`寫 ${100 - a.ans[0]} `), 'prac 1: ' + a.ans[0]);
const sale = b.calc.price * b.calc.pay / 100;
ok(b.q.includes(`${b.calc.price} 元`) && b.q.includes('打七折') && num(b.opts[b.ans]) === sale && b.opts.filter(o => num(o) === sale).length === 1 && [b.calc.price - sale, b.calc.price - 70, b.calc.price - 7].every(x => b.opts.some(o => num(o) === x) && b.why.includes(`${x} 元`)), 'prac 2: ' + sale);
ok(c.q.includes(` ${c.calc.all} 朵`) && c.q.includes(` ${c.calc.part} 朵`) && num(c.opts[c.ans]) === pct(c.calc) && c.opts.filter(o => num(o) === pct(c.calc)).length === 1 && [c.calc.part, 100 - pct(c.calc), c.calc.all * 100 / c.calc.part].every(x => c.opts.some(o => num(o) === x) && c.why.includes(`${x}%`)), 'prac 3: ' + pct(c.calc));
console.log(`anim-T: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
