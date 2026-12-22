// anim-BI.test.js — 🎬 BI 正比和反比：從圖上數幾本、量長方形的寬高和面積、年齡長條；練習用列舉重算（node 測試/anim-BI.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BI.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BI:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.02) => Math.abs(a - b) < e;
const rects = (s, f) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].filter(m => m[5] === f).map(m => m.slice(1, 5).map(Number));
const pairs = []; for (let w = 1; w <= 24; w++) for (let ht = 1; ht <= 24; ht++) { let n = 0; for (let i = 0; i < ht; i++) n += w; if (n === k.area) pairs.push(w + ',' + ht); }   // 面積 24 的所有整數長方形

// 筆記本：1、2、3 本各疊幾本
{ const by = {}; rects(draw(1), C.blueL).forEach(q => { by[q[0]] = (by[q[0]] || 0) + 1; }); const n = Object.keys(by).sort((a, b) => a - b).map(x => by[x]); ok(n.join() === '1,2,3', '疊 1、2、3 本：' + n);
  n.forEach(m => { let y = 0; for (let j = 0; j < m; j++) y += k.price; ok(has(draw(1), `>${y} 元<`) && t[0].includes(`${m} 本`) && t[0].includes(`${y} 元`) && y / m === 30 && has(draw(2), `${y}÷${m}＝30`) && t[1].includes(`${y}÷${m}`), `${m} 本 ${y} 元`); }); }
// 長方形
{ const r = i => rects(draw(i), C.priL).map(q => [q[2] / k.u, q[3] / k.u]), a = r(4); ok(r(3).length === 1 && r(3)[0].join() === '2,12', '第 3 步 2×12'); ok(a.length === 3 && a.every((q, i) => q.join() === k.wh[i].join() && pairs.includes(q.join()) && t[4].includes(q.join('×'))), '第 4 步三個都是 24：' + a.join('|')); }
// 變形的途中寬×高也一直是 24
{ let bad = 0, n = 0; for (let p = 3.02; p < 4; p += 0.04) rects(S.draw({ p }, A.h), C.priL).forEach(q => { n++; if (!near(q[2] * q[3] / k.u / k.u, 24, 0.1)) bad++; }); ok(!bad && n > 40, '途中面積不變'); }
{ const a = rects(draw(6), C.priL)[0], b = rects(draw(6), C.noL)[0]; ok(near(b[2] / a[2], 2) && near(b[3] / a[3], 2) && near(b[2] * b[3] / (a[2] * a[3]), 4) && near(b[2] * b[3] / k.u6 / k.u6, 96) && !pairs.includes(k.bad.join()) && has(t[5], '4×24＝96', '4 倍') && b[1] > 20, '錯法：面積 96，4 倍'); }
{ const a = rects(draw(7), C.priL)[0], b = rects(draw(7), C.blueL)[0]; ok(near(a[1], b[1]) && near(a[0] + a[2], b[0]) && near((a[2] + b[2]) / k.u, 4) && near(a[3] / k.u, 6) && near((a[2] * a[3] + b[2] * b[3]) / k.u / k.u, 24) && has(t[6], '4×6＝24'), '切一半搬過去：4×6'); }
// 年齡
{ const [[a, b], [c, d]] = k.age, s = draw(8), pu = rects(s, C.purL).map(q => q[3] / k.au), gr = rects(s, C.okL).map(q => q[3] / k.au); ok(c - a === 4 && d - b === 4 && b / a === 2 && d / c === 1.5 && a * b === 32 && c * d === 96 && has(s, '8÷4＝2', '12÷8＝1.5', '4×8＝32', '8×12＝96') && has(t[7], '弟弟 4 歲', '哥哥 8 歲', '8 歲和 12 歲'), '年齡相除、相乘都變');
  ok(pu.join() === [a, b, a, b].join() && gr.join() === '4,4', '長條的高 ' + pu + '｜' + gr); }

const [P, Q, R] = S.prac, find = f => { const o = []; for (let y = 1; y <= 500; y++) if (f(y)) o.push(y); return o.join(); };
{ const { x, y, to } = P.calc; ok(find(z => z * to === x * y) === P.opts[P.ans] && y / x * to === 45 && y + (to - x) === 23 && P.opts.join() === '45,5,23' && has(P.why, '12y＝60，y＝5', '45 是', '23 是') && has(P.q, `x＝${x} 時 y＝${y}`, `x＝${to} 時`), '練習 1'); }
{ const { x, y, to } = Q.calc; ok(find(z => z * x === y * to) === String(Q.ans[0]) && y + (to - x) === 77 && x * y / to === 45 && has(Q.why, '77', '45', '125') && has(Q.q, '3 本要 75 元', '買 5 本'), '練習 2'); }
{ // 每個情境列幾組數，看相除、相乘有沒有變
  const sit = [[1, 2, 5].map(n => [n, 20 * n]), [10, 20, 50].map(n => [n, 100 - n]), [1, 2, 5].map(n => [5 + n, 8 + n]), [10, 20, 30].map(n => [n, 60 / n])], one = a => new Set(a).size === 1, mul = a => one(a.map(q => q[0] * q[1])), div = a => one(a.map(q => q[1] / q[0]));
  ok(sit.map(mul).join() === 'false,false,false,true' && R.ans === 3 && sit.map(div).join() === 'true,false,false,false' && one(sit[1].map(q => q[0] + q[1])) && one(sit[2].map(q => q[1] - q[0])), '練習 3 只有時速和時間是反比'); }
{ const v = [P.calc.x, P.calc.y, P.calc.to], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(+P.opts[P.ans]), '練習 1：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BI: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
