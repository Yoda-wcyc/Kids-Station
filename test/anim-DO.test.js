// anim-DO.test.js — 🎬 DO 二次函數：從圖上的點、曲線量回坐標再代進式子、數格子算面積、練習用分數代（node 測試/anim-DO.test.js）
'use strict';
const path = require('path');
const A = require(path.join(__dirname, '..', 'math', 'anim.js')), S = require(path.join(__dirname, '..', 'math', 'anim', 'DO.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DO:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h);
const near = (a, b, e) => Math.abs(a - b) <= (e || 0.02), at = (s, a) => (new RegExp(` ${a}="([^"]*)"`).exec(s) || [])[1];
const back = (P, x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u];      // 圖上的點 → 坐標
const dots = (i, P, f) => (draw(i).match(/<circle [^>]*>/g) || []).filter(c => at(c, 'fill') === f && +at(c, 'cx') < 340).map(c => back(P, +at(c, 'cx'), +at(c, 'cy')));
const curves = i => (draw(i).match(/<path [^>]*>/g) || []).filter(p => (at(p, 'd').match(/L/g) || []).length > 100).map(p => ({ c: at(p, 'stroke'), dash: !!at(p, 'stroke-dasharray'), pt: at(p, 'd').slice(1).split(/[ML]/).map(q => q.split(' ').map(Number)) }));
const sumSq = n => { let s = 0; for (let i = 0; i < Math.abs(n); i++) s += Math.abs(n); return s; };   // n² 用加的
const is = (cv, P, a) => cv.pt.every(q => { const [x, y] = back(P, ...q); return near(y, a * x * x, 0.05); }), wide = (cv, P) => { const x = cv.pt.map(q => back(P, ...q)[0]); return [Math.min(...x), Math.max(...x)]; };

// 1：邊長 3 的正方形，圖上的點
ok(dots(1, k.up, C.pri).some(([x, y]) => near(x, 3) && near(y, sumSq(3))), '第 1 步的點 (3, 9)');
{ const r = (draw(1).match(/<rect [^>]*>/g) || []).filter(x => at(x, 'fill') === C.priL)[0]; ok(at(r, 'width') === at(r, 'height'), '真的是正方形'); }
// 2：五個點
{ const d = dots(2, k.up, C.pri), ys = k.xs.map(sumSq); ok(d.length === 5 && k.xs.every((x, i) => d.some(p => near(p[0], x) && near(p[1], ys[i]))) && ys.join('、') === '4、1、0、1、4' && t[1].includes(`y 是 ${ys.join('、')}`), '第 2 步五個點 ' + ys); }
// 3：放大圖裡，直線在 1/2、真的在 1/4（用四分之幾算）
{ const Z = { ox: 400, oy: 324, u: 200 }, g = (draw(3).match(/<circle [^>]*>/g) || []).filter(c => +at(c, 'cx') === 500).map(c => [at(c, 'stroke'), back(Z, +at(c, 'cx'), +at(c, 'cy'))]);
  const line = g.find(x => x[0] === C.no)[1], real = g.find(x => x[0] === C.ok)[1]; ok(near(line[1] * 4, 2) && near(real[1] * 4, 4 * real[0] * real[0]) && near(real[1] * 4, 1) && real[1] < line[1], '真的點在直線下面 ' + real); }
// 4：密的點都在曲線上、左右對稱、最低在 (0, 0)
{ const d = dots(4, k.up, C.pri); ok(d.length >= 20 && d.every(([x, y]) => near(y, x * x) && d.concat(dots(4, k.up, C.pur)).some(q => near(q[0], -x) && near(q[1], y))) , '第 4 步對稱 ' + d.length); const c = curves(4)[0]; ok(is(c, k.up, 1) && near(Math.min(...c.pt.map(q => back(k.up, ...q)[1])), 0, 0.03), '曲線 y＝x²，最低 0'); }
// 5：x＝2 的三個高度
{ const want = { [C.pri]: 4, [C.blue]: 8, [C.ok]: 2 }; Object.keys(want).forEach(c => ok(dots(5, k.up, c).length === 1 && near(dots(5, k.up, c)[0][0], 2) && near(dots(5, k.up, c)[0][1], want[c]), '第 5 步高度 ' + want[c])); ok(sumSq(2) === 4 && 2 * sumSq(2) === 8 && sumSq(2) / 2 === 2 && t[4].includes('x^{2} 是 4，2x^{2} 是 8，[[1/2]]x^{2} 是 2'), '旁白 4、8、2'); }
// 6：都到 8，寬度 2x² ＜ x² ＜ ½x²
{ const cv = curves(6), w = k.as.map(a => { const c = cv.find(x => is(x, k.up, a)), [l, r] = wide(c, k.up); ok(near(l, -r, 0.05) && near(a * r * r, k.ym, 0.1), `a＝${a} 畫到 8`); return r; }); ok(cv.length === 3 && w[0] < w[1] && w[1] < w[2] && near(w[0], 2, 0.03) && near(w[2], 4, 0.03), '胖瘦順序 ' + w); }
// 7、8：翻下去、翻上來
{ const cv = curves(7); ok(cv.some(c => is(c, k.mid, 1)) && cv.some(c => is(c, k.mid, -1)) && dots(7, k.mid, C.pur).length === 5 && dots(7, k.mid, C.pur).every(([x, y]) => near(y, -x * x)), '第 7 步 y＝−x²'); }
{ const cv = curves(8), a = cv.find(c => is(c, k.mid, 1)), b = cv.find(c => is(c, k.mid, -3)), c = cv.find(x => is(x, k.mid, 3)); ok(a && b && c && c.dash && !b.dash && wide(c, k.mid)[1] < wide(a, k.mid)[1], '第 8 步 3x² 翻上來比 x² 瘦'); ok(-3 < 1 && Math.abs(-3) > 1, '錯法：直接比大小會相反'); }
// 9：四條，兩條向上、兩條向下
{ const cv = curves(9), P = [{ ox: 165, oy: 278, u: 24 }, { ox: 475, oy: 86, u: 24 }]; ok(cv.length === 4 && [[0, 3], [0, 0.5], [1, -3], [1, -0.5]].every(([p, a]) => cv.some(c => is(c, P[p], a))), '第 9 步四條'); }

// 練習
const [P1, P2, P3] = S.prac;
{ const w = P1.calc.as.map(a => { let x = 0; while (Math.abs(a) * x * x < 12) x += 0.001; return x; }), m = Math.max(...w); ok(w.filter(x => m - x < 0.01).length === 1 && w.indexOf(m) === P1.ans && P1.opts.every((o, i) => o === `y＝${[ '', '−3', '2', '−[[1/3]]'][i]}x^{2}` && P1.why.includes(o)), '練習 1：同樣高度最寬的 ' + w.map(x => x.toFixed(2)));
  const as = P1.calc.as, pos = as.filter(a => a > 0), bad = [Math.max(...as), Math.min(...as), Math.min(...pos)].map(a => as.indexOf(a)); ok(new Set(bad).size === 3 && !bad.includes(P1.ans), '練習 1：以為越大越胖、連負號一起比、漏看負的，三種錯法都選不到正解 ' + bad); }
{ const { x, y } = P2.calc, hit = []; for (let a = -20; a <= 20; a++) if (a * x * x === y) hit.push(a); ok(hit.length === 1 && hit[0] === P2.ans[0] && y / x !== hit[0] && P2.why.includes(`寫 ${y / x} 是`), '練習 2 a＝' + hit); }
{ const { a, x } = P3.calc, y = a * sumSq(x), n = o => +o.replace('−', '-'); ok(n(P3.opts[P3.ans]) === y && P3.opts.filter(o => n(o) === y).length === 1 && P3.opts.some(o => n(o) === -y) && P3.opts.some(o => n(o) === sumSq(a * x)) && P3.opts.every(o => P3.why.includes(o)), '練習 3 y＝' + y); }
console.log(`anim-DO: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
