// anim-BI.test.js — 🎬 BI 正比和反比：從圖上數幾本、量長方形的寬高和面積、年齡長條；練習用列舉重算（node 測試/anim-BI.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BI.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BI:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.02) => Math.abs(a - b) < e;
const rects = (s, f) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].filter(m => m[5] === f && +m[1] >= 0).map(m => m.slice(1, 5).map(Number));
const pairs = []; for (let w = 1; w <= 24; w++) for (let ht = 1; ht <= 24; ht++) { let n = 0; for (let i = 0; i < ht; i++) n += w; if (n === k.area) pairs.push(w + ',' + ht); }   // 面積 24 的所有整數長方形

// 筆記本：1、2、3 本各疊幾本
{ const by = {}; rects(draw(1), C.blueL).forEach(q => { by[q[0]] = (by[q[0]] || 0) + 1; }); const n = Object.keys(by).sort((a, b) => a - b).map(x => by[x]); ok(n.join() === '1,2,3', '疊 1、2、3 本：' + n);
  n.forEach(m => { let y = 0; for (let j = 0; j < m; j++) y += k.price; ok(has(draw(1), `>${y} 元<`) && t[0].includes(`${m} 本`) && t[0].includes(`${y} 元`) && y / m === 30 && has(draw(2), `${y}÷${m}＝30`) && t[1].includes(`${y}÷${m}`), `${m} 本 ${y} 元`); }); }
// 長方形：圖比 key 的格子大，整組等比放大（第 3～5 步一格 26、第 6 步 13.5、第 7 步拼好 40）
const u = 26, u6 = 13.5, u7 = 40;
{ const r = i => rects(draw(i), C.priL).map(q => [q[2] / u, q[3] / u]), a = r(4); ok(r(3).length === 1 && r(3)[0].join() === '2,12', '第 3 步 2×12'); ok(a.length === 3 && a.every((q, i) => q.join() === k.wh[i].join() && pairs.includes(q.join()) && t[4].includes(q.join('×'))), '第 4 步三個都是 24：' + a.join('|')); }
// 變形的途中寬×高也一直是 24
{ let bad = 0, n = 0; for (let p = 3.02; p < 4; p += 0.04) rects(S.draw({ p }, A.h), C.priL).forEach(q => { n++; if (!near(q[2] * q[3] / u / u, 24, 0.1)) bad++; }); ok(!bad && n > 40, '途中面積不變'); }
{ const a = rects(draw(6), C.priL)[0], b = rects(draw(6), C.noL)[0]; ok(near(b[2] / a[2], 2) && near(b[3] / a[3], 2) && near(b[2] * b[3] / (a[2] * a[3]), 4) && near(a[2] / u6, 2) && near(a[3] / u6, 12) && near(b[2] / u6, 4) && near(b[3] / u6, 24) && !pairs.includes(k.bad.join()) && has(t[5], '4×24＝96', '4 倍') && b[1] > 20, '錯法：面積 96，4 倍'); }
{ const a = rects(draw(7), C.priL)[0], b = rects(draw(7), C.blueL)[0]; ok(near(a[1], b[1]) && near(a[0] + a[2], b[0]) && near((a[2] + b[2]) / u7, 4) && near(a[3] / u7, 6) && near((a[2] * a[3] + b[2] * b[3]) / u7 / u7, 24) && has(t[6], '4×6＝24'), '切一半搬過去：4×6'); }
{ const [o, ...m] = rects(draw(6), C.priL), r = rects(draw(6), C.noL)[0], at = [[0, 0], [1, 0], [0, 1], [1, 1]]; ok(m.length === 4 && m.every((q, i) => near(q[2], o[2]) && near(q[3], o[3]) && near(q[0], r[0] + at[i][0] * o[2], 0.2) && near(q[1], r[1] + (1 - at[i][1]) * o[3], 0.2)), '第 6 步：原來那塊剛好 4 塊鋪滿紅框，不重疊'); }
// 年齡
{ const [[a, b], [c, d]] = k.age, s = draw(8), pu = rects(s, C.purL).map(q => q[3] / k.au), gr = rects(s, C.okL).map(q => q[3] / k.au); ok(c - a === 4 && d - b === 4 && b / a === 2 && d / c === 1.5 && a * b === 32 && c * d === 96 && has(s, '8÷4＝2', '12÷8＝1.5', '4×8＝32', '8×12＝96') && has(t[7], '弟弟 4 歲', '哥哥 8 歲', '8 歲和 12 歲'), '年齡相除、相乘都變');
  ok(pu.join() === [a, b, a, b].join() && gr.join() === '4,4', '長條的高 ' + pu + '｜' + gr); }

// 每一步停下來時，圖上的算式、結論和標籤要一字不差（跟旁白對過）
[
  '30|1 本|30 元|30|30|2 本|60 元|30|30|30|3 本|90 元|每本|30 元',
  '30|1 本|30 元|30|30|2 本|60 元|30|30|30|3 本|90 元|錢÷本數|30÷1＝30|60÷2＝30|90÷3＝30|正比',
  '2|12|面積|24',
  '2|12|3|8|4|6|面積|24|越寬|越矮',
  '2|12|3|8|4|6|寬×高|2×12＝24|3×8＝24|4×6＝24|反比',
  '2|12|4|24|寬 2 倍|高 2 倍|✗|4×24＝96|4 倍大',
  '4|6|寬 2 倍|高一半|4×6＝24',
  '4|弟弟|8|哥哥|4|弟弟|＋4|8|8|哥哥|＋4|12|現在|4 年後|8÷4＝2|12÷8＝1.5|4×8＝32|8×12＝96|都變了',
  '相除沒變|正比|相乘沒變|反比|都變了|都不是'
].forEach((want, i) => { const got = [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('|'); ok(got === want, `第 ${i + 1} 步圖上的字：${got}`); });

const [P, Q, R] = S.prac, find = f => { const o = []; for (let y = 1; y <= 500; y++) if (f(y)) o.push(y); return o.join(); };
{ const { x, y, to } = P.calc; ok(find(z => z * to === x * y) === P.opts[P.ans] && y / x * to === 45 && y + (to - x) === 23 && P.opts.join() === '45,5,23' && has(P.why, '12y＝60，y＝5', '45 是', '23 是') && has(P.q, `x＝${x} 時 y＝${y}`, `x＝${to} 時`), '練習 1'); }
{ const { x, y, to } = Q.calc; ok(find(z => z * x === y * to) === String(Q.ans[0]) && y + (to - x) === 77 && x * y / to === 45 && has(Q.why, '77', '45', '125') && has(Q.q, '3 本要 75 元', '買 5 本'), '練習 2'); }
{ // 每個情境列幾組數，看相除、相乘有沒有變
  const sit = [[1, 2, 5].map(n => [n, 20 * n]), [10, 20, 50].map(n => [n, 100 - n]), [1, 2, 5].map(n => [5 + n, 8 + n]), [10, 20, 30].map(n => [n, 60 / n])], one = a => new Set(a).size === 1, mul = a => one(a.map(q => q[0] * q[1])), div = a => one(a.map(q => q[1] / q[0]));
  ok(sit.map(mul).join() === 'false,false,false,true' && R.ans === 3 && sit.map(div).join() === 'true,false,false,false' && one(sit[1].map(q => q[0] + q[1])) && one(sit[2].map(q => q[1] - q[0])), '練習 3 只有時速和時間是反比'); }
{ const v = [P.calc.x, P.calc.y, P.calc.to], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(+P.opts[P.ans]), '練習 1：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BI: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
