// anim-DV.test.js — 🎬 DV 圓錐展開：把曲面切成小條，量每一刻的母線、弧長、面積都沒有變；圖上量扇形角度、4：1 的半徑、滾一圈的弧長、切開後占長方形的一半；練習重算（node 測試/anim-DV.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DV.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DV:', m); } };
const k = S.key, C = A.h.C, PI = Math.PI, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e) => Math.abs(a - b) < e;
const d3 = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])), tri = (a, b, c) => { const [x, y, z] = [d3(a, b), d3(b, c), d3(c, a)], s = (x + y + z) / 2; return Math.sqrt(s * (s - x) * (s - y) * (s - z)); };   // 海龍公式
// 攤開的每一刻：母線 12、弧長 6π、面積 36π 都不變（小條加起來，比真的圓弧短一點點）
const add = q => q.rim.slice(1).reduce((s, p, i) => [s[0] + d3(p, q.rim[i]), s[1] + tri(q.top, p, q.rim[i])], [0, 0]);
[0, 0.2, 0.5, 0.8, 1].forEach(x => { const q = k.sheet(3, 12, x), [arc, ar] = add(q); ok(q.rim.every(p => near(d3(p, q.top), 12, 1e-9)) && near(arc / PI, 6, 0.02) && near(ar / PI, 36, 0.1), `open ${x}: slant 12, arc ${(arc / PI).toFixed(3)}π, area ${(ar / PI).toFixed(2)}π`); });
{ const q = k.sheet(3, 12, 1), a = q.rim[0], b = q.rim[k.N], deg = Math.acos((a[0] * b[0] + a[1] * b[1]) / 144) * 180 / PI; ok(near(deg, 90, 1e-6) && near(q.top[2], 0, 1e-9) && k.deg === 90, 'flat sector is 90 degrees'); }
{ const q = k.sheet(3, 12, 0), a = q.rim[0], b = q.rim[k.N]; ok(near(d3(a, b), 0, 1e-9) && near(Math.hypot(a[0], a[1]), 3, 1e-9) && near(q.top[2] ** 2, 135, 1e-6), 'closed cone: radius 3'); }
{ const [arc, ar] = add(k.sheet(3, 5, 0)); ok(near(ar / PI, 15, 0.06) && near(arc / PI, 6, 0.02) && k.l2 === 5 && k.side2 === 15 && k.bad2 === 12 && near(k.sheet(3, 5, 0).top[2], 4, 1e-9), 'second cone: height 4, slant 5, side 15π'); }
ok(k.arc === 6 && k.full === 24 && k.arc * 4 === k.full && k.side === 36 && k.side * 4 === 144 && k.base === 9 && k.all === 45 && k.bad === 72 && k.bad === k.side * 2 && 72 / 2 === k.side, 'key');

// 圖：扇形（圓心、半徑、角度）
const wedges = s => [...s.matchAll(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)A([\d.]+) [\d.]+ 0 [01] 1 ([\d.-]+) ([\d.-]+)Z" fill="([^"]*)"/g)].map(m => { const o = [+m[1], +m[2]], a = Math.atan2(m[4] - o[1], m[3] - o[0]), b = Math.atan2(m[7] - o[1], m[6] - o[0]); return { o, r: +m[5], deg: ((b - a) * 180 / PI + 360) % 360, fill: m[8] }; });
const discs = s => (s.match(/<path [^>]*>/g) || []).map(r => ({ p: (/ d="([^"]*)"/.exec(r)[1].match(/-?[\d.]+ -?[\d.]+/g) || []).map(x => x.split(' ').map(Number)), fill: / fill="([^"]*)"/.exec(r)[1] })).filter(q => q.p.length === 48 && q.fill === C.okL).map(q => { const x = q.p.map(p => p[0]), y = q.p.map(p => p[1]); return { r: (Math.max(...x) - Math.min(...x)) / 2, y0: Math.min(...y), y1: Math.max(...y), c: [(Math.max(...x) + Math.min(...x)) / 2, (Math.max(...y) + Math.min(...y)) / 2] }; }).concat([...s.matchAll(/(?:translate\(([\d.]+) ([\d.]+)\) scale\(1\.000\)">)?<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="([^"]*)"/g)].filter(m => m[6] === C.okL).map(m => { const c = [+(m[1] || 0) + +m[3], +(m[2] || 0) + +m[4]], r = +m[5]; return { r, y0: c[1] - r, y1: c[1] + r, c }; }));   // 底面：攤開的用 48 點、平的用圓
[1, 2, 7].forEach(i => { const w = wedges(draw(i)), d = discs(draw(i)); ok(w.length === 1 && near(w[0].deg, 90, 0.1) && d.length === (i === 2 ? 2 : 1) && near(w[0].r / d[0].r, 4, 0.02) && near(d[0].y0, w[0].o[1] + w[0].r, 0.3) && d[0].y1 < S.H - 4, `step ${i + 1}: sector 90°, radii 4 : 1, disc touches the arc`); });
{ const s = draw(2), arcs = [...s.matchAll(/<path d="M([\d.]+) ([\d.]+)A([\d.]+) [\d.]+ 0 [01] 1 ([\d.]+) ([\d.]+)" fill="none" stroke="([^"]*)" stroke-width="9"/g)].filter(m => m[6] === C.pur), r = +arcs[0][3], ch = Math.hypot(arcs[0][4] - arcs[0][1], arcs[0][5] - arcs[0][2]), len = 2 * Math.asin(ch / 2 / r) * r, c = [...s.matchAll(/<circle [^>]* r="([\d.]+)" fill="none" stroke="([^"]*)" stroke-width="9"/g)].filter(m => m[2] === C.pur); ok(arcs.length === 1 && c.length === 1 && near(len / (2 * PI * c[0][1]), 1, 0.005), 'step 3: one full roll covers the whole arc'); }
[0.25, 0.5, 0.75].forEach(x => { const s = S.draw({ p: 2 + 0.22 + 0.54 * x }, A.h), L = [...s.matchAll(/<path d="M([\d.]+) ([\d.]+)A([\d.]+) [\d.]+ 0 ([01]) 1 ([\d.]+) ([\d.]+)" fill="none" stroke="([^"]*)" stroke-width="9"/g)].filter(m => m[7] === C.pur).map(m => { const r = +m[3], a = 2 * Math.asin(Math.min(1, Math.hypot(m[5] - m[1], m[6] - m[2]) / 2 / r)); return r * (+m[4] ? 2 * PI - a : a); }); ok(L.length === 2 && near(L[0], L[1], 1.5), `rolled ${x}: arc used = circumference used ${L.map(n => n.toFixed(0))}`); });
[3, 4, 5].forEach(i => { const w = wedges(draw(i)); ok(w.length === 4 && w.every(q => near(q.deg, 90, 0.2) && q.r === w[0].r) && near(w.reduce((s, q) => s + q.deg, 0), 360, 0.5) && w[0].o[0] - w[0].r > 8 && w[0].o[1] - w[0].r > 8, `step ${i + 1}: 4 equal sectors make the whole circle`); });
{ const d = discs(draw(4))[0], w = wedges(draw(4))[0]; ok(near(d.c[0], w.o[0], 0.3) && near(d.c[1], w.o[1], 0.3) && near(d.r * 4, w.r, 0.4), 'step 5: radius 3 is a quarter of 12');
  const g = [...draw(4).matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="([^"]*)"/g)].filter(m => m[5] === C.ok).map(m => Math.hypot(m[3] - m[1], m[4] - m[2])); ok(g.length === 4 && g.every(x => near(x, d.r, 0.2)) && near(g.reduce((a, b) => a + b, 0), w.r, 0.4), 'step 5: 4 green pieces of 3 make 12'); }
{ const s = draw(6), all = wedges(s), w = all.filter(q => q.fill === C.blueL), red = all.filter(q => q.fill === C.noL), r = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map(m => m.slice(1).map(Number)).find(q => q[0] < 100), u = 19, area = w => w.reduce((n, q) => n + q.deg / 360 * PI * q.r * q.r, 0), sum = area(w); ok(red.length === k.TEETH + 1 && near(area(red), sum, sum * 0.01) && red.every(q => near(q.o[1], r[1] + r[3], 0.2)), 'step 7: the red half is as big as the blue half'); ok(w.length === k.TEETH && near(sum / u / u / PI, 36, 0.3) && near(r[2] * r[3] / u / u / PI, 72, 0.3) && w.every(q => q.o[0] > r[0] && q.o[0] < r[0] + r[2] && near(q.o[1], r[1], 0.2)), `step 7: pieces ${(sum / u / u / PI).toFixed(1)}π fill half of ${(r[2] * r[3] / u / u / PI).toFixed(1)}π`); }

// 說明文字
ok(has(t[0], '半徑是 3', '是 12') && has(t[2], `＝${k.arc}π`) && has(t[3], `2×π×12＝${k.full}π`, '360÷4＝90') && has(t[4], '[[3/12]]＝90 度') && 360 * 3 / 12 === 90 && has(t[5], '÷4＝36π', 'π×3×12') && has(t[6], '＝72π', '一半') && has(t[7], '＝9π', '45π') && has(t[8], '＝5', '＝15π', '不是 12π'), 'step text');

const words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|');
['3|12|底面半徑 3|母線 12|沿母線剪開', '12|扇形|3|攤開是扇形|半徑＝12|不是 3', '剛好滾完|弧長|＝2×π×3|＝6π', '90°|6π|整圈 24π|6π 是 |1|4|360÷4|＝90 度', '90°|12|3|3|3|3|360×|底面半徑|母線|＝360×|3|12|＝90 度', '36π|36π|36π|36π|π×12×12÷4|＝36π|π×3×12|＝36π', '12|6π|6π×12＝72π|是長方形|側面 72π ✗|只填滿一半|72π÷2＝36π', '36π|9π|側面 36π|底面 9π|36π＋9π|＝45π', '3|4|5|3|2|＋4|2|＝5|π×3×5|＝15π|不是 12π'].forEach((w, i) => ok(words(i) === w, `step ${i + 1} words: ${words(i)}`));   // 每一步停下來時圖上的字，一個字都不能錯

// 第 9 步：高 4、半徑 3 照真的角度投影（高乘 √(1−0.35²)），母線接起兩端
{ const L = c => [...draw(8).matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="([^"]*)" stroke-width="[89]"/g)].filter(m => m[5] === c).map(m => m.slice(1, 5).map(Number))[0], g = L(C.ok), p = L(C.pur), o = L(C.pri); ok(near((g[2] - g[0]) / 56, 3, 0.01) && near((p[1] - p[3]) / 56 / Math.sqrt(1 - 0.35 ** 2), 4, 0.01) && near(o[0], g[2], 0.2) && near(o[1], g[3], 0.2) && near(o[2], p[2], 0.2) && near(o[3], p[3], 0.2), 'step 9: 3, 4 to scale, slant joins them'); }

// 動到一半的畫面：[p, 該有的字]，還沒講到的不可以先出現
const wordsAt = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|');
[[0.4, '3|底面半徑 3'], [1.5, ''], [2.5, ''], [3.74, '6π|整圈 24π|6π 是 |1|4'], [6.7, '12|6π|6π×12＝72π|是長方形|側面 72π ✗'], [7.55, '36π|側面 36π'], [8.45, '3|4']].forEach(([p, w]) => ok(wordsAt(p) === w, `at ${p}: ${wordsAt(p)}`));
// 直角記號（3 個點的折線）跟 90 度一起出，不可以先露
{ const mark = p => (S.draw({ p }, A.h).match(/<path d="M[\d. ]+L[\d. ]+L[\d. ]+" fill="none"/g) || []).length; ok([3.1, 3.3, 3.5, 3.7, 3.84].every(p => !mark(p) && !/90/.test(wordsAt(p))) && mark(4) === 1, 'step 4: right angle mark waits for 90 degrees'); }

// 練習：角度用「弧長÷大圓周」，面積用小條加起來
const [a, b, c] = S.prac, val = o => +/^\d+/.exec(o)[0], right = (P, x, bad) => val(P.opts[P.ans]) === x && P.opts.length === bad.length + 1 && bad.every(y => y !== x && P.opts.some(o => val(o) === y) && P.why.includes(String(y))), side = (r, l) => Math.round(add(k.sheet(r, l, 0))[1] / PI), deg = (r, l) => { const q = k.sheet(r, l, 1); return Math.round(360 * add(q)[0] / (2 * PI * l)); };
ok(right(a, deg(2, 6), [deg(2, 12), deg(4, 6)]) && deg(2, 6) === 120, 'prac 1: 120');
ok(side(5, 8) === 40 && right(b, side(5, 8) + 25, [40, 10 * 8 + 25]), 'prac 2: 65π');
ok(Math.hypot(6, 8) === 10 && side(6, 10) === c.ans[0] && has(c.why, `寫 ${6 * 8} `, `寫 ${12 * 10} `), 'prac 3: 60');
console.log(`anim-DV: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
