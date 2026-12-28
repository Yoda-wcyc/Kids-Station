// anim-DN.test.js — 🎬 DN 重心：從圖上的點和色塊重新量長度、面積（node 測試/anim-DN.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DN.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DN:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = (i, t) => S.draw({ p: i - 1 + (t == null ? 1 : t) }, A.h), has = (s, ...x) => x.every(y => s.includes(y));   // draw(1)＝第 1 步停下來；draw(4, 0.5)＝第 4 步演到一半
const near = (a, b, e = 0.4) => Math.abs(a - b) <= e, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const esc = s => s.replace(/[()]/g, '\\$&');
const polys = (s, f, c, w) => [...s.matchAll(new RegExp(`<path d="M([\\d. L-]+)Z" fill="${f ? esc(f) : '[^"]*'}" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const lines = (s, c, w) => [...s.matchAll(new RegExp(`<line x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
const dots = (s, r, f) => [...s.matchAll(new RegExp(`<circle cx="([\\d.-]+)" cy="([\\d.-]+)" r="${r}" fill="${esc(f)}"`, 'g'))].map(m => [+m[1], +m[2]]);
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const on = (p, [a, b]) => 2 * area([p, a, b]) / dist(a, b);
const T = polys(draw(2), C.priL, C.ink, 6)[0], [a, b, c] = T, G = dots(draw(2), 11, C.ok)[0], all = area(T), u = dist(a, b) / 14, k = S.key;
const TONE = [C.pri, C.paper, C.ok, C.pur], fills = s => TONE.flatMap(f => polys(s, f, 'none', 2));   // 色塊

ok(near(dist(b, c) / u, 15, 0.02) && near(dist(c, a) / u, 13, 0.02), '三邊 13、14、15');
// 第 1 步：一開始歪的，最後三個頂點的高度跟筆尖平（壓扁以後 AB 還是水平）
{ const pl = s => polys(s, C.priL, C.ink, 6)[0], p0 = pl(draw(1, 0.15)), p1 = pl(draw(1)); ok(Math.abs(p0[0][1] - p0[1][1]) > 40 && near(p1[0][1], p1[1][1]), '頂在旁邊會歪、頂在重心是平的'); ok(near((p1[0][0] + p1[1][0] + p1[2][0]) / 3, 320) && near((p1[0][1] + p1[1][1] + p1[2][1]) / 3, 186), '筆尖在三個頂點的平均位置'); ok(draw(1, 0.15).includes('歪掉了') && !draw(1, 0.7).includes('頂平了') && draw(1).includes('頂平了'), '移到重心才說頂平'); }
// 第 2 步：中線連到中點，交在 G；G 把每條中線切成 2：1
const M = [mid(b, c), mid(c, a), mid(a, b)];
[[2, 2], [6, 3], [8, 3]].forEach(([i, n]) => { const L = lines(draw(i), C.blue, 7); ok(L.length === n && L.every((l, j) => dist(l[0], T[j]) < 0.2 && dist(l[1], M[j]) < 0.2 && on(G, l) < 0.2 && near(dist(l[0], G) / dist(G, l[1]), 2, 0.01)), `第 ${i} 步：${n} 條中線都通過 G，2：1`); });
// 第 3 步：兩段 DE 接起來剛好是 AB
{ const s = draw(3), de = lines(s, C.ok, 9)[0], q = lines(s, C.ok, 13), u7 = 7; ok(near(de[0][1], de[1][1]) && near(dist(...de) * 2, dist(a, b)) && q.length === 2 && near(q[0][0][0], a[0] + u7) && near(q[1][0][0] - q[0][1][0], 2 * u7) && near(q[1][1][0], b[0] - u7) && q.every(l => near(l[0][1], a[1]) && near(dist(...l), dist(...de) - 2 * u7)), 'DE 平行 AB，兩段蓋滿（兩頭各留 7 點看得出是 2 段）'); }
// 第 4 步：△GDE 轉半圈放大 2 倍，跟 △GAB 完全重疊
{ const p = polys(draw(4), C.okL, C.ok, 7)[0]; ok(dist(p[0], G) < 0.2 && dist(p[1], a) < 0.3 && dist(p[2], b) < 0.3, '沙漏重疊'); ok(has(t[3], '1：2', 'AG：GD＝2：1'), '第 4 步的字'); }
// 第 5 步：18 照圖上的比例分
{ const g = Math.round(dist(a, G) / dist(a, M[0]) * k.len), s = draw(5), r = [C.priL, C.purL].map(f => +new RegExp(`<rect x="[\\d.]+" y="206" width="([\\d.]+)" height="50" rx="4" fill="${esc(f)}"`).exec(s)[1]), red = dots(draw(5, 0.4), 11, C.no)[0]; ok(g === 12 && k.len - g === 6 && k.len / 2 === 9 && has(t[4], '9 和 9', '是 12', '是 6') && s.includes('>12<') && s.includes('>6<'), '12 和 6，不是 9 和 9'); ok(r.length === 2 && near(r[0] / r[1], 2, 0.01), '長條 2：1'); ok(near(dist(a, red), dist(red, M[0])) && dist(red, G) > 30, '紅點在正中間，不是 G'); ok(!dots(s, 11, C.no).length, '講完錯法紅點收掉'); ok(near(dist(...lines(s, C.pri, 12)[0]) / dist(...lines(s, C.pur, 12)[0]), 2, 0.01), '圖上 AG、GD 也是 2：1'); }
// 第 6 步：CF 的小沙漏 △GDF 轉過去，剛好蓋住 △GAC
{ const p = polys(draw(6), C.okL, C.ok, 7)[0]; ok(dist(p[0], G) < 0.2 && dist(p[1], a) < 0.3 && dist(p[2], c) < 0.3, '第二個沙漏重疊'); const s = draw(6), p1 = lines(s, C.pri, 12)[0], p2 = lines(s, C.pur, 12)[0]; ok(dist(p1[0], a) < 0.2 && dist(p1[1], G) < 0.2 && dist(p2[1], M[0]) < 0.2 && s.includes('AD 也是 2：1'), 'AG 橘、GD 紫'); }
// 第 4 步：四個角弧同時完整看得到至少 1.5 秒，「內錯角相等」留到停格
{ let n = 0; for (let k = 0; k < 1; k += 0.005) { const s = draw(4, k); if ((s.match(/<path d="M[^"]*A/g) || []).length >= 6 && !/<g opacity="0\.\d+"><path d="M[^"]*A/.test(s)) n++; } ok(n * 0.005 * S.steps[3].ms >= 1500 && draw(4).includes('內錯角相等'), '角弧停 ' + n * 0.005 * S.steps[3].ms); }
// 第 7～9 步：色塊的面積，整個當 60 份
const part = p => Math.round(area(p) / all * k.all * 10) / 10;
{ const h30 = draw(7, 0.45), s = draw(7), near2 = (p, q) => Math.abs(p - q) < 0.01, all4 = fills(s), left = p => p.every(x => x[0] < 400), f = all4.filter(left), R = [C.pri, C.pur].flatMap(c => polys(s, c, 'none', 2)).filter(p => !left(p)); ok(draw(7, 0.24) && fills(draw(7, 0.24)).map(part).join() === '30' && h30.includes('>30<') && !h30.includes('>20<'), '先塗 △ABD 30 份'); ok(f.map(part).join() === '20,10', '再切成 △ABG 20、△GBD 10: ' + f.map(part)); const hh = lines(s, C.ok, 9)[0], ag = lines(s, C.pri, 11)[0], gd = lines(s, C.pur, 11)[0], ad = [ag[0], gd[1]], z = dist(...ad) / dist(a, M[0]); ok(near(ad[0][1], ad[1][1]) && near(hh[0][0], hh[1][0]) && near(hh[1][1], ad[0][1]) && near(dist(...hh), on(b, [a, M[0]]) * z, 0.3), '右邊：AD 水平，綠線從 B 垂直到 AD'); ok(near2(dist(...ag) / dist(...gd) / 2, 1) && R.length === 2 && near(area(R[0]) / z / z / all * 60, 20, 0.2) && near(area(R[1]) / z / z / all * 60, 10, 0.2), '右邊是同一個 △ABD 等比縮小，底 2：1'); ok(near(dist(hh[0], ad[0]) / z, dist(a, b), 0.5) && near(dist(hh[0], ad[1]) / z, dist(b, M[0]), 0.5), '右邊的頂點對得上'); ok(near(area([a, b, G]) / all * 60, 20, 0.1) && has(t[6], '60 份', '30 份', '20 份和 10 份'), '20 份'); }
{ const s = draw(8), f = fills(s); ok(f.length === 6 && f.every(p => part(p) === 10) && (s.match(/>10</g) || []).length === 6, '6 小塊都是 10 份'); ok(new Set(f.map(p => p.map((x, i) => Math.round(dist(x, p[(i + 1) % 3]))).sort().join())).size === 6, '6 塊形狀真的都不同'); }
{ const s = draw(9), f = polys(s, '', C.ink, 5); ok(f.length === 3 && f.every(p => part(p) === 20) && (s.match(/>20</g) || []).length === 3 && !lines(s, C.blue, 7).length, '3 塊都是 20 份'); }

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    '頂平了 這點叫重心',
    '中線 交在 G 頂平的地方 A B C D E G',
    'DE 平行 AB AB＝2×DE A B C D E G',
    '內錯角相等 DE：AB＝1：2 AG：GD ＝2：1 A B C D E G',
    'AD 長 18 9 9 G 在正中間 ✗ 2 份 1 份 12 6 A B C D E G',
    '第三條 CF AD 也是 2：1 交在同一點 A B C D E F G',
    'A D B G 底 2 底 1 20 10 整個 60 份 △ABD＝30 份 綠線＝高 高一樣 A B C D G',
    '10 10 10 10 10 10 20÷2＝10 6 塊一樣大 A B C D E F G',
    '20 20 20 10＋10＝20 3 塊一樣大 各占  1 3 A B C G'
  ], words = s => [...s.matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); [[4, 0.3, '內錯角相等 A B C D E G'], [7, 0.5, 'A D B 30 整個 60 份 △ABD＝30 份 綠線＝高 A B C D G']].forEach(([n, k, w]) => ok(words(draw(n, k)) === w, `第 ${n} 步演到 ${k} 的字：${words(draw(n, k))}`)); want.forEach((w, i) => ok(words(draw(i + 1)) === w, `第 ${i + 1} 步圖上的字：${words(draw(i + 1))}`)); }


// 練習：用坐標重算（G＝三個頂點的平均）
const [P, Q, W] = S.prac;
{ const x = P.calc.ad, d = 0, at = [3 * x, d, d], g = (at[0] + at[1] + at[2]) / 3; ok(+P.opts[P.ans] === (at[0] - g) / 3 && P.opts.map(Number).includes(x / 2) && P.opts.map(Number).includes(x - (at[0] - g) / 3), '練習 1：10，錯 7.5、5'); }
{ const g = Q.calc.gd; let r = 0; for (let ad = 1; ad < 40; ad++) if (ad - g === 2 * g) r = ad; ok(+Q.opts[Q.ans] === r && Q.opts.map(Number).includes(2 * g) && Q.opts.map(Number).includes(g + g / 2), '練習 2：12，錯 8、6'); }
{ const s = W.calc.s, r = Math.round(area([G, b, c]) / all * s * 10) / 10; ok(+W.opts[W.ans] === r && W.opts.map(Number).includes(s / 2) && W.opts.map(Number).includes(s / 6), '練習 3：16，錯 24、8'); }
ok(new Set(S.prac.map(p => p.ans)).size === 3 && S.prac.every(p => p.opts.every((o, i) => i === p.ans || p.why.includes(o + ' 是'))), '正解位置不一樣、每個錯選項都有說明');
console.log(`anim-DN: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
