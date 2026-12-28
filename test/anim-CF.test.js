// anim-CF.test.js — 🎬 CF 畢氏定理：從圖上的頂點量邊長和面積（鞋帶公式）、搬的每一刻三角形都沒變形也沒疊到、斜邊用列舉的找、錯法真的算一次（node 測試/anim-CF.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CF.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CF:', m); } };
const k = S.key, h = A.h, C = h.C, t = S.steps.map(s => A.plain(s.t)), near = (a, b, e = 0.01) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const mix = (i, f) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), v = {}; for (const x in b) v[x] = a[x] + (b[x] - a[x]) * f; return v; }, draw = (i, f = 1) => S.draw(mix(i, f), h);
const polys = (s, n) => [...s.matchAll(/<path d="M([^"AVHQ]*)Z" fill="([^"]*)"/g)].map(m => ({ p: m[1].split('L').map(q => q.split(' ').map(Number)), f: m[2] })).filter(q => q.p.length === n);
const rects = s => (s.match(/<rect [^>]*>/g) || []).map(e => { const g = a => (new RegExp(` ${a}="([^"]*)"`).exec(e) || [])[1]; return { x: +g('x'), y: +g('y'), w: +g('width'), h: +g('height'), f: g('fill') }; });
const lines = s => (s.match(/<line [^>]*>/g) || []).map(e => { const g = a => (new RegExp(` ${a}="([^"]*)"`).exec(e) || [])[1]; return { p: [+g('x1'), +g('y1')], q: [+g('x2'), +g('y2')], c: g('stroke'), w: +g('stroke-width'), d: / stroke-dasharray/.test(e) }; });
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2, d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const sides = p => p.map((a, i) => Math.sqrt(d2(a, p[(i + 1) % p.length]))).sort((x, y) => x - y);
const root = n => { for (let x = 0; x <= n; x++) if (x * x === n) return x; return null; };   // 一個一個試

// 旁白的數字
const [a, b] = k.leg;
ok(root(a * a + b * b) === k.hyp && a + b === k.side && k.side !== k.hyp && has(t[3], '3×3＝9', '4×4＝16') && has(t[4], '9＋16＝25', '是 5') && has(t[6], '3＋4＝7'), '3、4、5，錯法 7');
{ const [p, q, r] = k.sub; ok(root(r * r - p * p) === q && has(t[7], `${r * r}−${p * p}＝${r * r - p * p}`, `是 ${q}`) && root(r * r + p * p) === null, '169−25＝144 → 12'); }
{ const [p, q, r] = k.ck; ok(p * p + q * q === r * r && 64 + 225 === 289, '8、15、17 符合'); }

// 兩兩分開：找得到一條邊把兩個三角形隔開（容許一點點貼在一起）
const apart = (P, Q) => [P, Q].some((T, w) => T.some((v, i) => { const u = T[(i + 1) % 3], n = [u[1] - v[1], v[0] - u[0]], L = Math.hypot(...n), f = x => ((x[0] - v[0]) * n[0] + (x[1] - v[1]) * n[1]) / L, o = Math.sign(f(T[(i + 2) % 3])); return (w ? P : Q).every(x => f(x) * o <= 1e-6); }));
const four = (aa, tt, m) => [0, 1, 2, 3].map(i => S.tri(i, aa, tt, m, h));
let same = 1, clear = 1, inside = 1;
for (const aa of [3, 2.5, 2]) for (let i = 0; i <= 60; i++) {
  const T1 = four(aa, i / 60, 0), T2 = four(aa, 1, i / 60), want = [aa, 7 - aa].sort((x, y) => x - y).concat(Math.hypot(aa, 7 - aa));
  [...T1, ...T2].forEach(T => { if (!sides(T).every((x, j) => near(x, want[j], 1e-9))) same = 0; if (aa === 3 && !T.every(p => p.every(z => z > -0.4 && z < 7.4))) inside = 0; if (T2.includes(T) && !T.every(p => p.every(z => z > -1e-9 && z < 7 + 1e-9))) inside = 0; });
  for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) if (!apart(T2[x], T2[y])) clear = 0;
}
ok(same, '排進去、搬的每一刻，三邊長都沒變（只平移和轉）'); ok(clear, '搬的時候三角形不會疊在一起'); ok(inside, '沒有跑出大框');
// 搬的時候方向沒變＝只有平移
ok([0, 1, 2, 3].every(i => { const p = S.tri(i, 3, 1, 0, h), q = S.tri(i, 3, 1, 1, h), v = [q[0][0] - p[0][0], q[0][1] - p[0][1]]; return p.every((z, j) => near(q[j][0] - z[0], v[0], 1e-9) && near(q[j][1] - z[1], v[1], 1e-9)); }), '第 3 步只有平移');

// 圖：第 2 步中間空的＝大框−4 塊＝25，是正方形
{ const s = draw(1), F = rects(s).find(r => r.f === C.priL), u = F.w / k.side, T = polys(s, 3), H = polys(s, 4)[0].p, e = H.map((p, i) => d2(p, H[(i + 1) % 4])), dg = [d2(H[0], H[2]), d2(H[1], H[3])];
  ok(T.length === 4 && T.every(q => near(area(q.p) / u / u, 6, 0.02)) && near(k.side ** 2 - 4 * 6, 25) && near(area(H) / u / u, 25, 0.05) && e.every(x => near(x / u / u, 25, 0.05)) && near(dg[0], dg[1], 40), '中間是邊長 5 的正方形'); }
// 第 4 步：空的兩塊 9 和 16，跟三角形剛好鋪滿大框
{ const s = draw(3), R = rects(s), F = R.find(r => r.f === C.priL), u = F.w / k.side, g = R.find(r => r.f === C.purL), o = R.find(r => r.f === C.blueL), T = polys(s, 3);
  ok(near(g.w * g.h / u / u, 9) && near(o.w * o.h / u / u, 16) && near(g.x + g.w, F.x + F.w) && near(g.y, F.y) && near(o.x, F.x) && near(o.y + o.h, F.y + F.h), '3×3 和 4×4 在兩個角');
  const box = r => [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]], tri2 = r => { const q = box(r); return [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]; };
  ok(near(T.reduce((n, q) => n + area(q.p), 0) / u / u + 25, 49, 0.05) && T.every(q => [g, o].every(r => tri2(r).every(z => apart(q.p, z)))), '4 塊＋9＋16＝49，沒有疊到'); }
// 第 5 步：左邊回到原來的排法、右邊是搬完的
{ const s = draw(4), F = rects(s).filter(r => r.f === C.priL), T = polys(s, 3); ok(F.length === 2 && near(F[0].w, F[1].w) && T.length === 8 && polys(s, 4).length === 1 && near(area(polys(s, 4)[0].p) / (F[0].w / 7) ** 2, 25, 0.05), '第 5 步兩個一樣大的框'); }
{ const s = draw(5), F = rects(s).filter(r => r.f === C.priL), u = F[0].w / 7, g = rects(s).find(r => r.f === C.purL && r.w === r.h), o = rects(s).find(r => r.f === C.blueL && r.w === r.h); ok(near(g.w / u, 2) && near(o.w / u, 5) && near(area(polys(s, 4)[0].p) / u / u, 4 + 25, 0.05) && 49 - 4 * (2 * 5 / 2) === 29, '第 6 步 2 和 5：空的都是 29'); }
// 第 7 步：拉直途中長度不變，最後 7 比 5 長、是水平的
[0.6, 0.7, 0.8, 0.9, 1].forEach(f => { const L = lines(draw(6, f)).filter(l => l.w === 10 && !l.d), n = L.map(l => Math.sqrt(d2(l.p, l.q)) / 70).sort(); ok(L.length === 2 && near(n[0], 3) && near(n[1], 4), '拉直途中 3 和 4 沒變：' + n); });
{ const L = lines(draw(6)), leg = L.filter(l => l.w === 10 && !l.d), hy = L.find(l => l.w === 12), xs = leg.flatMap(l => [l.p[0], l.q[0]]), ys = leg.flatMap(l => [l.p[1], l.q[1]]); ok(near((Math.max(...xs) - Math.min(...xs)) / 70, 7) && Math.max(...ys) - Math.min(...ys) < 0.2 && near(Math.sqrt(d2(hy.p, hy.q)) / 70, 5) && near(Math.min(...xs), hy.p[0], 0.1), '拉直後 7，斜邊 5，左端對齊'); }
// 第 8 步：條子 25：144
{ const s = draw(7), R = rects(s).filter(r => r.h === 56), x = R.find(r => r.f === C.purL), y = R.find(r => r.f === C.blueL), T = polys(s, 3)[0].p, n = sides(T); ok(near(y.w / x.w, 144 / 25, 0.01) && near(n[1] / n[0], 12 / 5, 0.01) && near(n[2] / n[0], 13 / 5, 0.01), '5、12、13 照比例，條子 25：144'); }
// 第 9 步：張大後第三邊^2＝37（3^2＋4^2＋3×4），比 5 長；另一個三角形真的是直角
{ const s = draw(8), T = polys(s, 3), [p, q] = T.filter(z => z.f === C.paper).map(z => z.p), n = sides(p).map(x => x / 36), m = sides(q), dot = (q[1][0] - q[0][0]) * (q[2][0] - q[0][0]) + (q[1][1] - q[0][1]) * (q[2][1] - q[0][1]);
  ok(near(n[0], 3) && near(n[1], 4) && near(n[2] ** 2, a * a + b * b + a * b, 0.05) && n[2] > k.hyp, '夾角 120°，第三邊 ' + n[2].toFixed(2)); ok(near(m[1] / m[0], 15 / 8, 0.01) && near(m[2] / m[0], 17 / 8, 0.01) && near(dot, 0, 1), '8、15、17 畫出來是直角'); }

// 每一步停下來：圖上的字（照畫的順序，√＝根號）要跟這一步該有的一模一樣
{ const want = [
    '股 3 股 4 斜邊？',
    '大框邊長 7 兩個銳角 合起來 90° 正方形 邊長＝斜邊',
    '只平移 拼成 3×4 長方形',
    '3×3＝9 4×4＝16 空的地方 兩個 正方形',
    '9 16 斜邊 2 ＝ 斜邊 2 ＝ 9 ＋ 16 ＝25 斜邊＝5',
    '斜邊 2 ＝ 兩股換成 2 和 5 股 2 股 2 股 2 ＋ 股 2 ＝ 斜邊 2',
    '斜邊 5 4 3 太長了 3 ＋ 4 ＝7 斜邊＝7 ✗',
    '5 13 12 25 144 169 − 25 ＝ 144 √ 144 ＝12',
    '3 4 120° 5 比 5 長 8 15 17 8 2 ＋ 15 2 ＝289 17 2 ＝289 直角 ✓'
  ], see = i => [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text [^>]*>([^<]*)<|<path d="M[^"LH]*L[^"LH]*L[^"LH]*L[^"LH]*H[^"]*"/g)].map(m => m[1] == null ? '√' : m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); want.forEach((w, i) => ok(see(i) === w, `第 ${i + 1} 步圖上的字：${see(i)}`)); }

// 練習
const [P, Q, W] = S.prac;
{ const { a: x, b: y } = P.calc, c = root(x * x + y * y), v = o => /^√/.test(o) ? +/\d+/.exec(o)[0] : (+o) ** 2; ok(P.opts[P.ans] === String(c) && P.opts.filter(o => v(o) === x * x + y * y).length === 1 && [String(x + y), `√{${y * y - x * x}}`, String(c * c)].every(o => P.opts.includes(o)), '第 1 題 15'); }
{ const { c, a: x } = Q.calc, y = root(c * c - x * x); ok(Q.ans[0] === y && has(Q.why, String(c - x), String(y * y)) && c - x !== y && root(c * c + x * x) === null, '第 2 題 15，錯 9、225'); }
{ const R = W.calc.sets.map(z => z[0] ** 2 + z[1] ** 2 === z[2] ** 2); ok(R.filter(Boolean).length === 1 && R[W.ans] && W.calc.sets.every((z, i) => W.opts[i] === z.join('、')) && has(W.why, '25＋144＝169', '16＋25＝41', '49＋64＝113', '3＋5＝8') && 41 !== 36 && 113 !== 144, '第 3 題只有 5、12、13'); }
[P, W].forEach((p, i) => ok(p.opts.every(o => p.why.includes(o)), `選項題 ${i + 1} 每個選項都有說明`));
ok(P.ans !== W.ans, '正解位置不一樣');
console.log(`anim-CF: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
