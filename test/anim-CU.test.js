// anim-CU.test.js — 🎬 CU 中垂線和角平分線：從圖上的點量 PA、PB、垂直距離；周長題真的畫出三角形來算（node 測試/anim-CU.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CU.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CU:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.4) => Math.abs(a - b) <= e;   // draw(i)＝第 i 步
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => D(p, q) < 0.4, ang = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const lines = i => [...draw(i).matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6] })), seg = (i, p, q) => lines(i).some(l => (same(l.p, p) && same(l.q, q)) || (same(l.p, q) && same(l.q, p)));
const polys = i => [...draw(i).matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].map(m => ({ ps: m[1].split('L').map(x => x.split(' ').map(Number)), c: m[2] })), dots = i => [...draw(i).matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)"/g)].map(m => [+m[1], +m[2]]), dot = (i, p) => dots(i).some(q => same(p, q)), word = (i, s) => (draw(i).match(new RegExp('>' + s + '</text>', 'g')) || []).length;
// 圖上的 P：第 i 步 r＝11 的點
const big = i => { const m = /<circle cx="([\d.-]+)" cy="([\d.-]+)" r="11"/.exec(draw(i)); return [+m[1], +m[2]]; }, u = k.u;
ok(D(k.A, k.B) / u === 8 && near(D(k.A, k.M), D(k.B, k.M), 0), 'AB＝8，M 是中點');
[1, 2, 3, 4].forEach(i => { const p = big(i); ok(p[0] === k.M[0] && near(D(p, k.A), D(p, k.B), 0.001), `第 ${i} 步：P 在中垂線上，PA＝PB`); });
{ const p = big(4); ok((k.M[1] - p[1]) / u === 3 && near(D(p, k.A) / u, 5, 0.001) && 3 * 3 + 4 * 4 === 5 * 5 && word(4, '5') === 2 && word(4, '3') === 1, '第 4 步：高 3，兩邊都是 5'); }
{ const p = big(5), a = D(p, k.A) / u, b = D(p, k.B) / u; ok(a > b && word(5, a.toFixed(1)) === 1 && word(5, b.toFixed(1)) === 1 && k.off === 1, `第 5 步：偏右 ${a.toFixed(1)}、${b.toFixed(1)}`); }
{ const pa = i => lines(i).filter(l => l.w === 8 && l.c === C.pri && same(l.p, big(i))).map(l => l.q); ok(pa(1).length === 1 && same(pa(1)[0], k.A) && pa(2).length === 1 && same(pa(2)[0], k.B), '第 2 步：A 疊到 B，PA 疊在 PB 上'); }
ok([[C.pri, k.A], [C.blue, k.B]].every(([c, z]) => polys(3).filter(q => q.c === c && q.ps.length === 3 && same(q.ps[0], z) && same(q.ps[1], k.M) && same(q.ps[2], big(3))).length === 1) && word(3, '4') === 2, '第 3 步：兩個三角形、兩個 4');
const tri7 = polys(7).filter(q => q.ps.length === 3 && [C.blue, C.pri].includes(q.c)).map(q => q.ps);   // [O, 垂足, Q]
ok(tri7.length === 2 && tri7.every(([o, f, q]) => near(D(o, q) / 30, 10, 0.001) && near(D(f, q) / 30, 6, 0.01) && near(D(o, f) / 30, 8, 0.01) && near(ang(f, o, q), 90, 0.2)) && near(ang(tri7[0][0], tri7[0][1], tri7[0][2]), ang(tri7[1][0], tri7[1][1], tri7[1][2]), 0.05) && word(7, '6') === 2 && word(7, '10') === 1, '第 7 步：垂直、6 和 6、OQ 10');
{ const q = big(8), L = lines(8).filter(l => l.w === 10 && same(l.p, q)), n = c => L.find(l => l.c === c), o = [90, 200]; ok(near(D(q, n(C.no).q) / 19, 10, 0.02) && near(D(q, n(C.ok).q) / 19, 6, 0.02) && near(ang(n(C.ok).q, o, q), 90, 0.3) && ang(n(C.no).q, o, q) < 60 && word(8, '10') === 1 && word(8, '6') === 1, '第 8 步：斜的 10、垂直的 6'); }
{ const g = polys(9).filter(q => q.c === C.paper)[0].ps, l = polys(9).filter(q => q.c === C.priL)[0].ps; ok(near(D(l[0], l[1]), D(g[0], g[2]), 0.1) && near(ang(l[1], l[0], l[2]), ang(g[2], g[0], g[1]), 0.1), '第 9 步：兩腰、兩底角一樣'); }
ok(has(t[4], '5.8', '4.2'), '第 5 步的旁白跟圖一樣');
// 角平分線兩邊各點一點：到平分線的角度剛好是半角的一半
[[7, [90, 200], [120, 200], Math.asin(0.6)], [9, [320, 56], [320, 100], Math.atan2(160, 274)]].forEach(([i, o, z, g]) => { const e = dots(i).filter(p => near(D(p, o), 36, 0.2)); ok(e.length === 2 && e.every(p => near(ang(o, p, z), g * 90 / Math.PI, 0.3)) && D(e[0], e[1]) > 10, `第 ${i} 步：兩個半角的記號`); });
ok(has(t[3], '有 3', 'PA＝PB＝5') && has(t[6], 'OQ＝10', '都是 6') && has(t[7], '量到 10', '是 6'), '旁白');
// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    'B A M P 中垂線 AB＝8 PA、PB 會怎樣？',
    'B A M P A 疊到 B 理由是什麼？',
    'B A M P 4 4 SAS 全等 PA＝PB',
    'B A M P 3 5 5 PA＝PB＝5',
    'B A M P 5.8 4.2 PA＞PB 離 B 比較近',
    'C D A B 一樣遠嗎？ 要垂直量 O Q',
    'C D A B 角各一半 都有直角 共用 OQ AAS 全等 10 6 6 O Q',
    '6 10 距離 10 ✗ 斜的不算 垂直量是 6 O Q',
    'A B C D SAS 全等 也是中垂線 底角一樣大',
    'P Q 中垂線 角平分線 兩個「點」 兩條「邊」'
  ], words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(words(i + 1) === w, `第 ${i + 1} 步圖上的字：${words(i + 1)}`)); }
const [P, Q, W] = S.prac;
{ const x = []; for (let i = 0; i < 100; i++) if (P.calc.a * i - P.calc.b === P.calc.pb) x.push(i); ok(x.length === 1 && x[0] === P.ans[0] && x[0] === 7 && has(P.q, '3x−2', '19') && 3 * 19 - 2 !== 19 && ![3 + 2, 3 - 2, 3 * 2].includes(7), '題 1'); }
ok(Q.opts[Q.ans] === String(Q.calc.d) && Q.opts.join() === '10,8,6' && 6 * 6 + 8 * 8 === 10 * 10, '題 2');
// 題 3：AB 取幾種長度，真的算出 D（AC 上離 A、B 一樣遠的點，一點一點找），周長都一樣
[6, 9, 13, 17].forEach(ab => { const { ac, bc } = W.calc, x = (ab * ab + ac * ac - bc * bc) / (2 * ac), b = [x, Math.sqrt(ab * ab - x * x)]; let d = 0; while (d < ac && d < D([d, 0], b)) d += 0.001; ok(d < ac && near(D([d, 0], b) + (ac - d) + bc, +W.opts[W.ans], 0.01), `題 3：AB＝${ab}`); });
ok(W.opts[W.ans] === '19' && [12, 12 + 7 + 7, 12 + 12].every(x => W.opts.includes(String(x)) && W.why.includes(String(x))) && Q.ans !== W.ans, '題 3 的錯選項');
console.log(`anim-CU: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
