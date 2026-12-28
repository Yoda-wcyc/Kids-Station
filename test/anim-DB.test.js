// anim-DB.test.js — 🎬 DB 平行線：面積從圖上三角形的座標重算（鞋帶公式），再換成 △ABC＝50；AD：DB、AE：EC 用長度量；不平行時兩塊真的不一樣大
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DB.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DB:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.1) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const polys = (s, fill) => [...s.matchAll(/<path d="M([^"A-Z]+(?:L[^"A-Z]+)+)Z" fill="([^"]*)"/g)].filter(m => m[2] === fill).map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const area = P => Math.abs(P.reduce((n, p, i) => { const q = P[(i + 1) % P.length]; return n + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, unit = area(k.tri) / k.all, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const one = (i, c) => { const P = polys(draw(i), C[c + 'L']).filter(p => p.length === 3 && p[0][0] < 400); ok(P.length === 1, `step ${i + 1}: one ${c} triangle, got ${P.length}`); return P[0]; }, size = P => area(P) / unit;
const [a, b, c] = k.tri;

// 平行、3：2
{ const [p, d, e] = one(6, 'pri'), [, , q] = one(6, 'ok');
  ok(dist(p, a) < 0.1 && dist(q, c) < 0.1 && near(d[1], e[1]) && near(b[1], c[1]), 'DE is parallel to BC');
  ok(near(dist(a, d) / dist(d, b), 3 / 2, 0.01) && near(dist(a, e) / dist(e, c), 3 / 2, 0.01), 'AD:DB = AE:EC = 3:2 measured');
  ok(near(size([a, d, e]), k.ade) && near(size(one(2, 'blue')), k.dbe) && near(size(one(6, 'ok')), k.dec), 'areas 18, 12, 12');
  ok(k.ade * 2 === k.dbe * 3 && k.dbe === k.dec, '18:12 = 3:2'); }
// B 沿著 BC 滑到 C：途中每一刻面積都是 12
{ let xs = []; for (let i = 0; i <= 10; i++) { const s = S.draw({ p: 4.001 + i * 0.0999 }, A.h), P = [...polys(s, C.blueL), ...polys(s, C.okL)].filter(p => p.length === 3); ok(P.length && P.every(p => near(size(p), 12)), 'slide ' + i + ' area stays 12'); xs.push(P[0][1][0]); } ok(near(xs[0], b[0]) && xs[10] === c[0], 'slides from B to C'); }
// 錯法：E 在 4/5
{ const B2 = one(7, 'blue'), G2 = one(7, 'ok'), e = B2[2]; ok(near(dist(a, e) / dist(e, c), 4, 0.02) && !near(e[1], B2[0][1], 5), 'step 8: AE:EC = 4:1, DE is slanted'); ok(near(size(B2), k.badDbe) && near(size(G2), k.badDec) && k.badDbe !== k.badDec, 'step 8: 16 and 6'); }
{ const e = one(8, 'pri')[2]; ok(near(dist(a, e) / dist(e, c), 1.5, 0.01), 'step 9: back to 3:2'); }
// 理由說完以前（第 3～6 步）右邊不寫 3、2；說完（第 7 步）才寫
{ const nums = i => (draw(i).match(/>[32]<\/text>/g) || []).length; ok([2, 3].every(i => nums(i) === 2) && nums(6) === 4, 'right side 3 and 2 come back only after the reason: ' + [2, 3, 6].map(nums)); }
// 高真的垂直底、兩塊共用
[[2, 'blue', a, b], [3, 'ok', a, c]].forEach(([i, col, p, q]) => { const m = [...draw(i).matchAll(new RegExp(`<line x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)" stroke="${C.pur.replace(/[()]/g, '\\$&')}"`, 'g'))][0].slice(1).map(Number), u = [m[2] - m[0], m[3] - m[1]], w = [q[0] - p[0], q[1] - p[1]]; ok(Math.abs(u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w)) < 0.01, `step ${i + 1}: height is perpendicular`); });
// 第 6 步：5 條距離都垂直、一樣長（DE 那條線到 BC）
{ const m = [...draw(5).matchAll(new RegExp(`<line x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)" stroke="${C.pur.replace(/[()]/g, '\\$&')}"`, 'g'))].map(x => x.slice(1).map(Number)), d = one(5, 'ok'); ok(m.length === 5 && m.every(l => l[0] === l[2] && near(l[1], d[0][1]) && near(l[3], b[1])), 'step 6: five equal distances'); }
ok(has(t[0], '3：2') && has(t[1], '看起來') && has(t[2], 'E', '3：2') && has(t[5], '12') && has(t[6], '18：12＝3：2') && has(t[7], '4：1', '16', '6') && has(t[8], '倒過來'), 'step text');

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
['3 2 ？ ？ A B C D E AD：DB＝3：2 AE：EC＝？',
    '3 2 3 2 A B C D E 看起來 3：2 為什麼？',
    '3 2 ？ ？ A B C D E 18 12 底 3：2 高一樣 面積比 3：2 假設橘＝18',
    '3 2 ？ ？ A B C D E 18 ？ 高也一樣 18：？＝AE：EC',
    'A B C D E 底一樣，都是 DE B 滑到 C',
    'A B C D E 距離處處一樣 綠色也是 12 12',
    '3 2 3 2 A B C D E 18 12 18：12＝3：2 AE：EC＝3：2',
    '3 2 4 1 A B C D E 16 6 不平行 16 和 6 不一樣大',
    '3 2 3 2 A B C D E 兩邊都是 3：2 → DE 平行 BC'
].forEach((w, i, all) => { const g = [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '); ok(g === w && all.length === S.steps.length, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半（第 n 步演到 t）：答案不可以先跑出來，數字要跟畫面同時到
const mid = (n, t) => S.draw({ p: n - 1 + t }, A.h), word = (n, t) => [...mid(n, t).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
{ const f = c => polys(draw(7), C[c + 'L']).filter(p => p[0][0] > 400)[0]; ok(near(size(f('blue')) / 0.3136, 16, 0.3) && near(size(f('ok')) / 0.3136, 6, 0.3), 'step 8: both copies at the same scale'); }
ok(!word(8, 0.05).includes('不平行') && !/16|6/.test(word(8, 0.4)) && word(8, 0.65).includes('16') && !/不一樣大| 6 /.test(word(8, 0.65)), 'step 8 midway: words wait for the picture');

// 練習
const [P, Q, W] = S.prac, x = P.calc, y = Q.calc, z = W.calc, num = o => +o;
{ let e = 0; for (let n = 1; n < 100; n++) if (x.ad * n === x.db * x.ae) e = n; ok(e === 9 && num(P.opts[P.ans]) === e && P.opts.filter(o => num(o) === e).length === 1, 'prac 1: 9'); ok([x.ae - (x.ad - x.db), x.ae * x.ad / x.db].every(w => w !== e && P.opts.includes(String(w)) && P.why.includes(String(w))), 'prac 1 wrong ones'); }
ok(y.ad * y.ec !== y.ae * y.db && y.db - y.ad === y.ec - y.ae && /^不平行/.test(Q.opts[Q.ans]) && Q.opts.filter(o => /^不平行/.test(o)).length === 1, 'prac 2: not parallel though both differ by 2');
ok(z.a * W.ans[0] === z.b * z.c && W.ans[0] === 6 && z.c - (z.a - z.b) === 8 && has(W.why, '10−2＝8'), 'prac 3: 6, not 8');
console.log(`anim-DB: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
