// anim-AW.test.js — 🎬 AW 負分數：把圖上的點換回數線上的值（整數分數，不用小數比）；長條的格子從圖上數；練習用分數重算（node 測試/anim-AW.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AW.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AW:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), txt = i => draw(i).replace(/<[^>]*>/g, ''), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b) => Math.abs(a - b) < 0.2;
const g0 = (a, b) => b ? g0(b, a % b) : Math.abs(a), fr = (n, d) => { const g = g0(n, d) * (d < 0 ? -1 : 1); return [n / g, d / g]; }, add = (a, b) => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), mul = (a, b) => fr(a[0] * b[0], a[1] * b[1]), div = (a, b) => mul(a, [b[1], b[0]]), eq = (a, b) => a[0] * b[1] === b[0] * a[1];
const read = s => { const m = /^(−?)(?:\[\[)?(\d+)(?:\/(\d+))?(?:\]\])?$/.exec(s); return [(m[1] ? -1 : 1) * m[2], +(m[3] || 1)]; };
// 數線上的點：圓心換回「幾分之幾」
const dots = (s, ax, d, c) => [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="12" fill="([^"]*)"/g)].filter(m => m[3] === C[c] && +m[2] === k.y).map(m => { const v = ((+m[1] - ax[0]) / (ax[1] - ax[0]) * (ax[3] - ax[2]) + ax[2]) * d; return near(v, Math.round(v)) ? Math.round(v) : NaN; });
const hopTo = (s, c) => [...s.matchAll(/<path d="M([\d.]+) 178Q[\d.]+ [\d.-]+ ([\d.]+) 178" fill="none" stroke="([^"]*)"/g)].filter(m => m[3] === C[c]).map(m => [+m[1], +m[2]]), X = (ax, v) => ax[0] + (v - ax[2]) / (ax[3] - ax[2]) * (ax[1] - ax[0]);

const mix = add([-2, 1], [-1, 3]), bad = add([-2, 1], [1, 3]);
ok(eq(mix, [k.pt, k.d]) && eq(bad, [k.wr, k.d]) && !eq(mix, bad) && mix.join() === '-7,3' && bad.join() === '-5,3', `−2−1/3 = ${mix}, −2+1/3 = ${bad}`);
// 每 1 切 3 格：藍色短線＋整數刻度間隔一樣
{ const x = [...draw(0).matchAll(new RegExp(`<line x1="([\\d.]+)" y1="177" x2="[\\d.]+" y2="203" stroke="${C.blue.replace(/[()]/g, '\\$&')}"`, 'g'))].map(m => +m[1]), all = [...x, ...[-3, -2, -1, 0, 1].map(v => X(k.ax, v))].sort((a, b) => a - b); ok(x.length === 8 && all.slice(1).every((p, i) => near(p - all[i], 520 / 12)), 'step 1: 12 equal cells'); }
{ const s = draw(1), H = hopTo(s, 'blue'); ok(dots(s, k.ax, 3, 'pri').join() === '-7' && H.length === 2 && near(H[0][0], X(k.ax, 0)) && near(H[0][1], X(k.ax, -2)) && near(H[1][0], X(k.ax, -2)) && near(H[1][1], X(k.ax, -7 / 3)), 'step 2: 0 → −2 → −7/3'); }
{ const s = draw(2), H = hopTo(s, 'no'); ok(dots(s, k.ax, 3, 'no').join() === '-5' && dots(s, k.ax, 3, 'pri').join() === '-7' && H.length === 1 && H[0][1] > H[0][0] && near(H[0][1], X(k.ax, -5 / 3)) && has(txt(2), '✗') && has(t[2], '[[5/3]]', '比 −2 還大'), 'step 3: wrong way ends at −5/3'); }
{ const s = draw(3), c = [...s.matchAll(/<rect x="([\d.]+)" y="116" width="([\d.]+)"/g)].map(m => [+m[1] - 1, +m[1] + +m[2] + 1]).sort((a, b) => b[0] - a[0]); ok(c.length === 7 && near(c[0][1], X(k.ax, 0)) && near(c[6][0], X(k.ax, -7 / 3)) && c.every(q => near(q[1] - q[0], 520 / 12)) && has(t[3], '7 小格', '[[7/3]]') && !dots(s, k.ax, 3, 'no').length, 'step 4: 7 cells of 1/3'); }
// −3/4＋1/2
{ const r = add([-3, 4], [1, 2]), s = draw(4), H = hopTo(s, 'ok'); ok(r.join() === '-1,4' && k.add.join() === '-3,2,-1' && dots(s, k.ax4, 4, 'blue').join() === '-3' && dots(s, k.ax4, 4, 'pri').join() === '-1' && H.length === 2 && H.every(q => near(q[1] - q[0], 520 / 8)) && has(t[4], '−[[1/4]]') && !eq(r, [-2, 6]), 'step 5: two steps of 1/4 → −1/4'); }
// 除法
const q = div([-2, 3], [-4, 9]); ok(q.join() === '3,2' && eq([2, 3], [6, 9]) && eq(mul([2, 3], [9, 4]), [18, 12]) && !eq(mul([2, 3], [4, 9]), q), '(−2/3)÷(−4/9) = ' + q);
{ const v = A.stateAt(S, 5), a = S.draw(Object.assign({}, v, { sg: 0.2 }), A.h), z = S.draw(v, A.h), n = (s, c) => [...s.matchAll(/<circle [^>]*r="(?:18|24|30)" fill="([^"]*)"/g)].filter(m => m[1] === C[c]).length; ok(n(a, 'no') === 2 && !n(a, 'ok') && !n(z, 'no') && n(z, 'ok') === 1, 'step 6: two minus signs → one plus'); }
{ const cells = (s, y, c) => [...s.matchAll(new RegExp(`<rect x="([\\d.]+)" y="${y}" width="([\\d.]+)" height="70" rx="0" fill="([^"]*)"`, 'g'))].filter(m => m[3] === C[c]).map(m => [(+m[1] - k.x0) / k.u, +m[2] / k.u]);
  ok(cells(draw(6), 100, 'blue').join() === '0,6' && cells(draw(6), 188, 'pri').join() === '0,4', 'step 7: 6 and 4 cells');
  ok(['2', '4'].every(n => [...draw(6).matchAll(new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>${n}</text>`, 'g'))].some(m => +m[1] < k.x0 && +m[2] > 100 && +m[2] < 258)), 'step 7: names sit left of the bars, not on the empty part');
  const P = [...cells(draw(7), 188, 'pri'), ...cells(draw(7), 188, 'pur')]; ok(P.join('|') === '0,4|4,2' && P[0][1] + P[1][1] === 6 && eq([P[0][1] + P[1][1], P[0][1]], q), 'step 8: one share + half a share = 3/2'); ok(has(t[7], '6÷4＝[[3/2]]', '半份') && has(txt(7), '6÷4＝'), 'step 8 text'); }
{ const s = draw(8), d = c => { const m = new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)" font-size="38"[^>]*text-anchor="middle"[^>]*>${c}</text>`).exec(s); return m && [+m[1], +m[2]]; }; ok(d(9) && d(4) && near(d(9)[0], d(4)[0]) && d(9)[1] < d(4)[1] && d('×') && !d('÷') && has(t[8], '[[9/4]]'), 'step 9: 9 on top of 4, ×'); }

// 每一步停下來時，圖上的字要一模一樣（分數拆成一格一格，用 | 隔開）；錯一個數字就失敗
['1|3|−2|1|3| 在哪裡？|−3|−2|−1|0|1',
  '−3|−2|−1|0|1|2|1|3|都往左|−2|1|3',
  '−3|−2|−1|0|1|2|1|3|1|3|−|5|3|✗ 轉頭往右|比 −2 還大|−2|1|3',
  '−3|−2|−1|0|1|1|2|3|4|5|6|7|−2|1|3|−2|1|3|＝−|7|3',
  '−1|0|1|1|2|＝|2|4|−|3|4|−|1|4|−|3|4|＋|1|2|＝−|1|4',
  '(−|2|3|)÷(−|4|9|)|負÷負＝正|＝|2|3|÷|4|9',
  '2|3|4|9|6 格|4 格|2|3|÷|4|9',
  '2|3|4|9|6 格|4 格|1 份|半份|6÷4＝|3|2',
  '2|3|×9|＝6 格|6|÷4|1 份|半份|2|3|×|4|9|＝|3|2'].forEach((want, i) => { const got = [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text[^>]*>([^<]+)</g)].map(m => m[1]).join('|'); ok(got === want, `圖上的字 step ${i + 1}: ${got}`); });
ok(S.steps.length === 9, 'steps');

// 練習
const [P, Q, W] = S.prac;
{ const c = P.calc, r = fr(-(c.w * c.d + c.n), c.d), w = add([-c.w, 1], [c.n, c.d]); ok(eq(read(P.ans[0]), r) && r.join() === '-7,5' && w.join() === '-3,5' && has(P.why, '−[[7/5]]', '寫 −[[3/5]]') && A.check(P, ['−7/5']).ok && !A.check(P, ['−3/5']).ok && !A.check(P, ['7/5']).ok, 'prac 1: −7/5'); }
{ const a = Q.calc.a, b = Q.calc.b, r = add(a, b), w = [fr(a[0] + b[0], a[1] + b[1]), add(a, [-b[0], b[1]]), fr(-r[0], r[1])], v = Q.opts.map(read); ok(eq(v[Q.ans], r) && v.filter(x => eq(x, r)).length === 1 && w.every((x, i) => eq(v[i], x)), 'prac 2: ' + r + ' / ' + w.join(' ')); }
{ const a = W.calc.a, b = W.calc.b, r = div(a, b), w = [fr(-r[0], r[1]), null, mul(a, b), mul([-a[1], -a[0]], b)], v = W.opts.map(read); ok(eq(v[W.ans], r) && v.filter(x => eq(x, r)).length === 1 && w.every((x, i) => !x || eq(v[i], x)), 'prac 3: ' + r + ' / ' + w.join(' ')); }
console.log(`anim-AW: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
