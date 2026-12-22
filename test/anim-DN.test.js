// anim-DN.test.js — 🎬 DN 重心：從圖上的點和色塊重新量長度、面積（node 測試/anim-DN.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DN.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DN:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y));   // draw(1)＝第 1 步
const near = (a, b, e = 0.4) => Math.abs(a - b) <= e, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const esc = s => s.replace(/[()]/g, '\\$&');
const polys = (s, f, c, w) => [...s.matchAll(new RegExp(`<path d="M([\\d. L-]+)Z" fill="${f ? esc(f) : '[^"]*'}" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const lines = (s, c, w) => [...s.matchAll(new RegExp(`<line x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
const dots = (s, r, f) => [...s.matchAll(new RegExp(`<circle cx="([\\d.-]+)" cy="([\\d.-]+)" r="${r}" fill="${esc(f)}"`, 'g'))].map(m => [+m[1], +m[2]]);
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const on = (p, [a, b]) => 2 * area([p, a, b]) / dist(a, b);
const T = polys(draw(2), '', C.ink, 4)[0], [a, b, c] = T, G = dots(draw(2), 9, C.ok)[0], all = area(T), u = dist(a, b) / 14, k = S.key;
const fills = s => [C.priL, C.blueL, C.okL].flatMap(f => polys(s, f, 'none', 3));   // 色塊

ok(near(dist(b, c) / u, 15, 0.02) && near(dist(c, a) / u, 13, 0.02), '三邊 13、14、15');
// 第 1 步：一開始歪的，最後三個頂點的高度跟筆尖平（壓扁以後 AB 還是水平）
{ const v = Object.assign(A.stateAt(S, 0), { b: 0 }), p0 = polys(S.draw(v, A.h), C.paper, C.ink, 4)[0], p1 = polys(draw(1), C.paper, C.ink, 4)[0]; ok(Math.abs(p0[0][1] - p0[1][1]) > 40 && near(p1[0][1], p1[1][1]), '頂在旁邊會歪、頂在重心是平的'); ok(near((p1[0][0] + p1[1][0] + p1[2][0]) / 3, 320) && near((p1[0][1] + p1[1][1] + p1[2][1]) / 3, 190), '筆尖在三個頂點的平均位置'); }
{ const s = S.draw(Object.assign(A.stateAt(S, 0), { in: 0.3, b: 0.3 }), A.h), p = polys(s, C.paper, C.ink, 4)[0]; ok(s.includes('歪掉了') && !s.includes('opacity') && Math.abs(p[0][1] - p[1][1]) > 40, '歪掉的樣子真的看得到（不是還在淡入）'); }
// 第 2 步：中線連到中點，交在 G；G 把每條中線切成 2：1
const M = [mid(b, c), mid(c, a), mid(a, b)];
[[2, 2], [6, 3], [8, 3]].forEach(([i, n]) => { const L = lines(draw(i), C.pri, 5); ok(L.length === n && L.every((l, j) => dist(l[0], T[j]) < 0.2 && dist(l[1], M[j]) < 0.2 && on(G, l) < 0.2 && near(dist(l[0], G) / dist(G, l[1]), 2, 0.01)), `第 ${i} 步：${n} 條中線都通過 G，2：1`); });
// 第 3 步：兩段 DE 接起來剛好是 AB
{ const s = draw(3), de = lines(s, C.blue, 6)[0], p = lines(s, C.blue, 9)[0], q = lines(s, C.ok, 9)[0]; ok(near(de[0][1], de[1][1]) && near(dist(...de) * 2, dist(a, b)) && dist(p[0], a) < 0.2 && dist(p[1], q[0]) < 0.2 && dist(q[1], b) < 0.2, 'DE 平行 AB，兩段蓋滿'); }
// 第 4 步：△GDE 轉半圈放大 2 倍，跟 △GAB 完全重疊
{ const p = polys(draw(4), C.blueL, C.blue, 5)[0]; ok(dist(p[0], G) < 0.2 && dist(p[1], a) < 0.3 && dist(p[2], b) < 0.3, '沙漏重疊'); ok(has(t[3], '1：2', 'AG：GD＝2：1'), '第 4 步的字'); }
// 第 5 步：18 照圖上的比例分
{ const g = Math.round(dist(a, G) / dist(a, M[0]) * k.len), s = draw(5), r = [...s.matchAll(/<rect x="([\d.]+)" y="262" width="([\d.]+)"/g)].map(m => +m[2]), red = dots(s, 8, C.no)[0]; ok(g === 12 && k.len - g === 6 && k.len / 2 === 9 && has(t[4], '9 和 9', '是 12', '是 6') && s.includes('>12<') && s.includes('>6<'), '12 和 6，不是 9 和 9'); ok(r.length === 2 && near(r[0] / r[1], 2, 0.01), '長條 2：1'); ok(near(dist(a, red), dist(red, M[0])) && dist(red, G) > 30, '紅點在正中間，不是 G'); }
// 第 7～9 步：色塊的面積，整個當 60 份
const part = p => Math.round(area(p) / all * k.all * 10) / 10;
{ const s = draw(7), f = fills(s); ok(f.map(part).join() === '30,10', '△ABD 30、△GBD 10 → △ABG 20: ' + f.map(part)); const hh = lines(s, C.ok, 5)[0], ad = [a, M[0]]; ok(on(hh[1], ad) < 0.3 && near(dist(...hh), on(b, ad), 0.3), '高是從 B 垂直到 AD'); ok(near(area([a, b, G]) / all * 60, 20, 0.1) && has(t[6], '60 份', '30 份', '20 份和 10 份'), '20 份'); }
{ const s = draw(8), f = fills(s); ok(f.length === 6 && f.every(p => part(p) === 10) && (s.match(/>10</g) || []).length === 6, '6 小塊都是 10 份'); ok(new Set(f.map(p => p.map((x, i) => Math.round(dist(x, p[(i + 1) % 3]))).sort().join())).size === 6, '6 塊形狀真的都不同'); }
{ const s = draw(9), f = fills(s); ok(f.length === 3 && f.every(p => part(p) === 20) && (s.match(/>20</g) || []).length === 3 && lines(s, C.pri, 5).every(l => dist(l[1], G) < 0.2), '3 塊都是 20 份'); }

// 練習：用坐標重算（G＝三個頂點的平均）
const [P, Q, W] = S.prac;
{ const x = P.calc.ad, d = 0, at = [3 * x, d, d], g = (at[0] + at[1] + at[2]) / 3; ok(+P.opts[P.ans] === (at[0] - g) / 3 && P.opts.map(Number).includes(x / 2) && P.opts.map(Number).includes(x - (at[0] - g) / 3), '練習 1：10，錯 7.5、5'); }
{ const g = Q.calc.gd; let r = 0; for (let ad = 1; ad < 40; ad++) if (ad - g === 2 * g) r = ad; ok(+Q.opts[Q.ans] === r && Q.opts.map(Number).includes(2 * g) && Q.opts.map(Number).includes(g + g / 2), '練習 2：12，錯 8、6'); }
{ const s = W.calc.s, r = Math.round(area([G, b, c]) / all * s * 10) / 10; ok(+W.opts[W.ans] === r && W.opts.map(Number).includes(s / 2) && W.opts.map(Number).includes(s / 6), '練習 3：16，錯 24、8'); }
ok(new Set(S.prac.map(p => p.ans)).size === 3 && S.prac.every(p => p.opts.every((o, i) => i === p.ans || p.why.includes(o + ' 是'))), '正解位置不一樣、每個錯選項都有說明');
console.log(`anim-DN: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
