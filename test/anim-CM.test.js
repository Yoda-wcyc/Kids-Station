// anim-CM.test.js — 🎬 CM 應用題：不解方程式，用 0.5 公尺一格一個一個試，找出合的寬；圖上的菜圃、步道、中間從長方形的座標量回來（node 測試/anim-CM.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CM.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CM:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b) => Math.abs(a - b) < 0.2, has = (s, ...x) => x.every(y => s.includes(y));
const u1 = k.u1 * 1.5, u2 = k.u2 * 1.1, u3 = k.u3 * 1.25, txt = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' ');   // 三張圖放大後，1 公尺各是幾點
const rects = (s, fill) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="\d+" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], f: m[5] })).filter(r => !fill || r.f === fill);
// 從 −30 到 30，每次 0.5，一個一個代進去，留下對的
const roots = f => { const o = []; for (let i = -60; i <= 60; i++) if (f(i / 2) === 0) o.push(i / 2); return o; }, set = a => [...a].sort((x, y) => x - y).join();

// 菜圃：兩個解、哪一個放得回去
const g = roots(x => x * (x + k.more) - k.area), fit = g.filter(x => x > 0);
ok(set(g) === set(k.ans1) && fit.length === 1 && fit[0] === 5 && fit[0] + k.more === 8, 'garden: 5 or −8, only 5 fits');
ok(set(roots(x => x * x + 3 * x - 40)) === set(g) && set(roots(x => (x - 5) * (x + 8))) === set(g), 'garden equations are the same');
ok(has(t[0], '多 3 公尺', '40 平方公尺') && has(t[1], 'x(x＋3)＝40') && has(t[2], 'x^{2}＋3x−40＝0', '(x−5)(x＋8)＝0', 'x＝5 或 x＝−8') && has(t[3], '−8 公尺，不合', '5×8＝40'), 'text 1～4');
{ const c = rects(draw(3), C.okL).filter(r => near(r.w, u1) && near(r.h, u1)); ok(c.length === k.area && new Set(c.map(r => r.x)).size === 8 && new Set(c.map(r => r.y)).size === 5, 'step 4: 40 cells, 8 across, 5 down'); }
{ const r = rects(draw(1)), b = r.find(q => q.f === C.blueL), p = r.find(q => q.f === C.priL); ok(b.w === b.h && b.w / u1 === 5 && p.w / u1 === k.more && b.x + b.w === p.x && b.h === p.h, 'step 2: x by x square plus a strip 3 long'); }

// 步道：在紙上一格一格數中間剩幾格（1 公尺一格）
const inside = (L, x) => { let n = 0; for (let i = 0; i < L[0]; i++) for (let j = 0; j < L[1]; j++) if (i >= x && i < L[0] - x && j >= x && j < L[1] - x) n++; return n; };
const count = (L, mid = 48) => { const o = []; for (let x = 0; x <= 12; x++) if (inside(L, x) === mid) o.push(x); return o; };
const both = roots(x => (k.land[0] - 2 * x) * (k.land[1] - 2 * x) - k.mid), one = roots(x => (k.land[0] - x) * (k.land[1] - x) - k.mid);
ok(set(count(k.land)) === '1' && set(both) === set(k.ans2) && set(roots(x => x * x - 9 * x + 8)) === set(both) && set(roots(x => 4 * x * x - 36 * x + 32)) === set(both), 'path: 1 or 8, counting cells only 1 works');
ok(both.every(x => x > 0) && 2 * k.ans2[1] > k.land[1], '8 is positive but 8＋8 is wider than the land');
ok(one[0] === k.bad && inside(k.land, k.bad) === 24 && k.bad !== 1, 'one side only → 2, leaves 24, not 48');
ok(has(t[4], '10×8', '48 平方公尺') && has(t[5], '(10−2x) 和 (8−2x)') && has(t[6], 'x^{2}−9x＋8＝0', 'x＝1 或 x＝8') && has(t[7], '8 公尺寬', '是 1 公尺') && has(t[8], '(10−x)(8−x)＝48', 'x＝2', '6×4＝24', '不是 48') && has(t[9], '設、列、解', '檢查'), 'text 5～10');
[[4, 0.5], [5, 1.5], [6, 1.5], [8, k.bad]].forEach(([i, x]) => { const r = rects(draw(i)), land = r.find(q => q.f === C.priL), mid = r.find(q => q.f === C.okL && q.w > 60 && q.x > land.x);
  ok(near(land.w / u2, k.land[0]) && near(land.h / u2, k.land[1]) && [mid.x - land.x, mid.y - land.y, land.x + land.w - mid.x - mid.w, land.y + land.h - mid.y - mid.h].every(d => near(d / u2, x)), `step ${i + 1}: path ${x} m on all four sides`); });
ok(rects(draw(8), C.okL).filter(r => near(r.w, u2) && near(r.h, u2)).length === inside(k.land, k.bad), 'step 9: 24 cells left');
// 第 6 步：步道一路變寬、中間一路變小；圖上不寫中間剩多少（經過 48 就洩漏答案了），四邊各標一個 x
{ const Q = [5.1, 5.2, 5.3, 5.4, 6].map(p => { const r = rects(S.draw({ p }, A.h)), a = r.find(q => q.f === C.priL), b = r.find(q => q.f === C.okL); return [b.x - a.x, b.w * b.h]; }); ok(Q.every((q, i) => !i || (q[0] > Q[i - 1][0] && q[1] < Q[i - 1][1])), 'step 6 path grows, middle shrinks'); ok([5.2, 5.4, 5.6].every(p => !/[＝×]/.test(txt(S.draw({ p }, A.h)))) && txt(draw(5)).split(' ').filter(x => x === 'x').length === 4 + 3 && has(txt(draw(5)), '10−2x', '8−2x'), 'step 6 labels'); }
ok(has(draw(4), '先畫個樣子') && !has(draw(5), '先畫個樣子') && !has(draw(8), '先畫個樣子'), 'step 5 says the picture is only a sketch (0.5 m drawn, not the answer)');
{ const r = rects(draw(7)), a = r.find(q => q.f === C.priL), b = r.find(q => q.f === C.noL); ok(a.h / u3 === 8 && b.h / u3 === 8 && b.y === a.y + a.h && a.w / u3 === k.land[0] && inside(k.land, 1) === 48 && has(draw(7), '8×6＝48'), 'step 8: two strips of 8 stacked = 16 m'); }

// 每一步停下來時，圖上的字和算式（照畫的順序）要一模一樣
[
  '面積 40 寬？ 長比寬多 3 菜圃',
  '面積 40 x x 3 x (x＋3) ＝ 40',
  'x x 3 x＝5 或 x＝−8',
  '5 8 寬 −8 不合 5×8＝40 ✓',
  '8 10 步道有多寬？ 中間 48 先畫個樣子',
  '8 10 x x x x 10−2x 8−2x x 變大，中間就縮小 左右 2 個 x 上下 2 個 x',
  '8 10 x x x x 10−2x 8−2x x 2 −9x＋8＝0 x＝1 或 x＝8',
  '8 一邊 8 又一邊 8 x＝8 可以嗎？ 放不下 ✗ x＝1 8×6＝48 ✓',
  '8 10 (10−x)(8−x)＝48 ✗ 2 2 2 2 x＝2 6×4＝24 不是 48',
  '設 寬是 x 列 x (x＋3)＝ 40 解 x＝5 或 x＝−8 檢查 放回題目 寬 −8 ✗ 步道 8 ✗'
].forEach((w, i) => { const g = [...S.draw({ p: i + 1 }, A.h).matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半的時候，圖上的字也要一模一樣（每換一句式子就抽一格）
[
  [1.4, '面積 40 x x 菜圃'],
  [2.02, 'x x 3 x (x＋3) ＝ 40'],
  [2.3, 'x x 3 x 2 ＋3x−40＝0'],
  [2.6, 'x x 3 (x−5)(x＋8)＝0'],
  [2.75, 'x x 3 x＝5'],
  [3.3, '−8？ x 3 x＝5 或 x＝−8'],
  [3.45, '5 8 寬 −8 不合'],
  [5.4, '8 10 x 變大，中間就縮小'],
  [6.2, '8 10 x x x x 10−2x 8−2x (10−2x)(8−2x)＝48'],
  [6.6, '8 10 x x x x 10−2x 8−2x x 2 −9x＋8＝0'],
  [7.3, '8 一邊 8 x＝8 可以嗎？'],
  [7.65, '8 一邊 8 又一邊 8 x＝8 可以嗎？ 放不下 ✗'],
  [9.4, '設 寬是 x 列 x (x＋3)＝ 40 解 x＝5 或 x＝−8 檢查']
].forEach(([p, w]) => { const g = [...S.draw({ p }, A.h).matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' '); ok(g === w, `p＝${p} 圖上的字：${g}`); });

// 練習：每個錯選項照那個錯法算一次
const v = o => parseInt(o.replace('−', '-'), 10), only = (P, x) => v(P.opts[P.ans]) === x && P.opts.filter(o => v(o) === x).length === 1, wrong = (P, xs) => xs.every(x => P.opts.some((o, i) => i !== P.ans && v(o) === x) && P.why.includes(A.h.n(x))) && xs.length === P.opts.length - 1;
const [P, Q, W] = S.prac, r1 = roots(x => x * (x + P.calc.more) - P.calc.area), w1 = r1.find(x => x > 0);
ok(has(P.q, `多 ${P.calc.more} 公分`, `${P.calc.area} 平方公分`) && only(P, w1) && wrong(P, [w1 + P.calc.more, r1.find(x => x < 0), P.calc.area / P.calc.more]), 'prac 1: ' + w1);
const L = Q.calc.land, r2 = roots(x => (L[0] - 2 * x) * (L[1] - 2 * x) - Q.calc.mid), fit2 = r2.filter(x => 2 * x < L[1]), o2 = roots(x => (L[0] - x) * (L[1] - x) - Q.calc.mid)[0];
ok(has(Q.q, L.join('×'), String(Q.calc.mid)) && fit2.length === 1 && set(count(L, Q.calc.mid)) === String(fit2[0]) && only(Q, fit2[0]) && wrong(Q, [r2.find(x => 2 * x >= L[1]), o2]), 'prac 2: ' + fit2);
ok(L[0] - L[1] !== fit2[0] && (L[0] - L[1]) / 2 !== fit2[0], 'prac 2：長減寬（或再除以 2）不會剛好對');
const n3 = []; for (let i = 1; i < 60; i++) if (i * (i + 1) === W.calc.prod) n3.push(i);
ok(W.q.includes('正整數') && W.q.includes(W.calc.prod) && n3.length === 1 && W.ans[0] === n3[0] && has(W.why, `12 是比較大`, '−12') && set(roots(x => x * (x + 1) - 132)) === '-12,11', 'prac 3: ' + n3);
console.log(`anim-CM: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
