/* 國三 九上 1-3 相似多邊形：驗算。把圖形真的放大（坐標乘倍數）再量，或用二分法試出未知的長度；不用題目檔的比例式 */
const D = Math.PI / 180, on = (p, r, t) => [p[0] + r * Math.cos(t * D), p[1] + r * Math.sin(t * D)], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], X = (p, q) => p[0] * q[1] - p[1] * q[0], dist = (p, q) => Math.hypot(...sub(p, q));
const area = P => Math.abs(P.reduce((n, p, i) => n + X(p, P[(i + 1) % P.length]), 0)) / 2, per = P => P.reduce((n, p, i) => n + dist(p, P[(i + 1) % P.length]), 0), big = (P, k) => P.map(p => p.map(z => z * k));
const ang = (a, v, b) => { const u = sub(a, v), w = sub(b, v); return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / D; };
const cross = (a, u, b, w) => { const t = X(sub(b, a), w) / X(u, w); return [a[0] + u[0] * t, a[1] + u[1] * t]; };
const root = (f, lo = 1e-6, hi = 5000) => { const s = f(lo) < 0; if (s === f(hi) < 0) throw Error('沒有變號'); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < 0 === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const sss = (ab, bc, ca) => { const x = (ab * ab + ca * ca - bc * bc) / 2 / ab; return [[0, 0], [ab, 0], [x, Math.sqrt(ca * ca - x * x)]]; };
const T0 = [[0, 0], [1, 0], [0.4, 0.9]];   // 隨便一個三角形，AB＝1
// 找出縮放倍數：把長 a 的線段慢慢放大到 b
const grow = (a, b) => root(k => dist(big([[0, 0], [a, 0]], k)[1], [0, 0]) - b, 1e-6, 1000);
const eq = (a, b) => Math.abs(a - b) < 1e-7;
// 一個三角形的條件 → 所有可能的形狀（三個角，由小到大排）
const shapes = g => {
  const out = [], put = (a, b, c) => out.push([[b, c, a], [a, c, b], [a, b, c]].map(([p, q, o]) => Math.acos((p * p + q * q - o * o) / 2 / p / q) / D).sort((x, y) => x - y));
  if (g.a && g.b && g.c) put(g.a, g.b, g.c);
  else if (g.b && g.c) put(Math.sqrt(g.b ** 2 + g.c ** 2 - 2 * g.b * g.c * Math.cos(g.A * D)), g.b, g.c);
  else if (g.a && g.c) { const p = g.c * Math.cos(g.A * D), d = p * p - g.c * g.c + g.a * g.a; [p + Math.sqrt(d), p - Math.sqrt(d)].filter(x => x > 0).forEach(b => put(g.a, b, g.c)); }   // b² − 2bc·cosA ＋ c² − a² ＝ 0 可能有兩個解
  else { const k = ['A', 'B', 'C'].filter(x => g[x]).map(x => g[x]); out.push([...k, 180 - k[0] - k[1]].sort((x, y) => x - y)); }
  return out;
};
// 圖形的名字 → 隨機畫一個（四邊形、三角形都回 [點…]）
const rnd = (() => { let s = 7; return (a, b) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647; }; })();
const isoT = t => [[0, 0], on([0, 0], 1, 0), on([0, 0], 1, t)], reg = n => Array.from({ length: n }, (_, i) => on([0, 0], 1, 360 / n * i)), par = (a, b, t) => [[0, 0], [a, 0], [a + b * Math.cos(t * D), b * Math.sin(t * D)], [b * Math.cos(t * D), b * Math.sin(t * D)]];
const DRAW = { 正方形: () => reg(4), 正三角形: () => reg(3), 正六邊形: () => reg(6), 圓: () => reg(60), 等腰直角三角形: () => isoT(90), 菱形: () => par(1, 1, rnd(30, 88)), 長方形: () => par(1, rnd(0.2, 0.9), 90), 平行四邊形: () => par(1, rnd(0.2, 0.9), rnd(30, 80)), 等腰三角形: () => isoT(rnd(20, 150)), 直角三角形: () => [[0, 0], [1, 0], [0, rnd(0.2, 0.9)]], 等腰梯形: () => { const s = rnd(0.1, 0.4), h = rnd(0.3, 1); return [[0, 0], [1, 0], [1 - s, h], [s, h]]; } };
const pick = o => {
  let m = /^有一個角是 (\d+) 度的兩個等腰三角形$/.exec(o); if (m) return () => { const t = [+m[1], 180 - 2 * m[1]].filter(x => x > 0); return isoT(t[Math.floor(rnd(0, t.length))]); };
  m = /^有一個角是 (\d+) 度的兩個直角三角形$/.exec(o); if (m) return () => rnd(0, 1) < 0.5 ? [[0, 0], [1, 0], [0, Math.tan(m[1] * D)]] : [[0, 0], [Math.tan(m[1] * D), 0], [0, 1]];
  m = /^頂角都是 (\d+) 度的兩個等腰三角形$/.exec(o); if (m) return () => isoT(+m[1]);
  return DRAW[o.replace(/^兩個/, '')];
};
const key = P => { const p = per(P), n = P.length, L = P.map((a, i) => dist(a, P[(i + 1) % n]) / p).sort((a, b) => a - b), A = P.map((a, i) => ang(P[(i + n - 1) % n], a, P[(i + 1) % n])).sort((a, b) => a - b); return L.concat(A).map(x => x.toFixed(5)).join(); };   // 一樣的形狀 → 一樣的字
const always = o => { const f = pick(o); if (!f) throw Error('不認得 ' + o); const s = new Set(); for (let i = 0; i < 60; i++) s.add(key(f())); return s.size === 1; };
// 三角形 ABC，AB 上的點 D、AC 上的點 E
const pts = (ab, bc, ca, ad, ae) => { const [A, B, C] = sss(ab, bc, ca); return { A, B, C, D: [ad, 0], E: [C[0] / ca * ae, C[1] / ca * ae] }; };
module.exports = {
  map: (v, q) => { const s = (n, a) => { const P = [[0, 0], [10, 0], cross([0, 0], on([0, 0], 1, a[0]), [10, 0], on([0, 0], 1, 180 - a[1]))], o = {}; [0, 1, 2].forEach(i => o[[n[i], n[(i + 1) % 3]].sort().join('')] = dist(P[i], P[(i + 1) % 3])); return Object.keys(o).sort((x, y) => o[x] - o[y]); }, a = v.a || [47, 62, 71], r = s('ABC', a).indexOf(v.ask.split('').sort().join('')); return q.ov.filter(x => x === s(v.n, a)[r]); },   // 邊長排第幾名，對應邊就排第幾名
  len: v => dist([0, 0], big([[v.z, 0]], grow(v.y, v.x))[0]),
  ang: v => { if (v.q) { const [a, b, c] = v.q, A = [0, 0], B = [10, 0], C = on(B, 7, 180 - b), Dd = cross(A, on([0, 0], 1, a), C, on([0, 0], 1, 360 - b - c)), P = big([A, B, C, Dd], 3); return ang(P[2], P[3], P[0]); } const C = cross([0, 0], on([0, 0], 1, v.a), [10, 0], on([0, 0], 1, 180 - v.b)), P = big([[0, 0], [10, 0], C], 3); return ang(P[0], P[2], P[1]); },
  sc: v => grow(v.p, v.q),
  jud: (v, q) => { const [a, b] = v.t.map(shapes), all = a.concat(b), sure = all.every(s => s.every((x, i) => Math.abs(x - all[0][i]) < 1e-6)), n = ['a', 'b', 'c'].filter(k => v.t[0][k]).length, name = sure ? ['AA 相似', '', 'SAS 相似', 'SSS 相似'][n] : '不一定相似'; return q.ov.filter(x => x === name); },
  xx: v => {
    if (v.k === 4) return root(x => { const A = on([0, 0], v.ba, v.t); return ang([0, 0], A, [v.bd, 0]) - ang(A, [x, 0], [0, 0]); }, v.bd + 1e-6, 1000);
    if (v.k === 1) { const A = [v.oa, 0], B = [v.oa - v.ab * 0.6, v.ab * 0.8], P = [-v.od, 0]; return dist(P, cross(P, sub(B, A), [0, 0], B)); }
    if (v.k === 3) return root(x => { const A = [x, 0], B = [x - v.ab * 0.6, v.ab * 0.8], P = [x - v.ad, 0]; return dist(P, cross(P, sub(B, A), [0, 0], B)) - v.cd; }, v.ad * 1e-3, v.ad * 0.999);
    const bc = v.bc || Math.hypot(v.ab, v.ac) * 0.9, f = x => { const p = pts(v.ab, bc, v.ac, v.ad, x); return ang(p.A, p.D, p.E) - ang(p.A, p.C, p.B); }, ae = root(f, 1e-6, v.ac * 3), p = pts(v.ab, bc, v.ac, v.ad, ae); return v.k ? ae : dist(p.D, p.E);   // 移動 E，直到 ∠ADE＝∠C
  },
  arr: v => v.k ? area(big(T0, v.k[0] / v.k[1])) / area(T0) : v.s * area(big(T0, v.de)) / area(big(T0, v.ab)),
  peri: v => v.P ? per(big(sss(...v.P), grow(v.P[v.j], v.q))) : v.back ? v.x * root(k => per(big(T0, k)) - v.q) / root(k => per(big(T0, k)) - v.p) : v.p * per(big(T0, v.q)) / per(big(T0, v.x)),
  back: v => { const a = root(k => area(big(T0, k)) - v.s), b = root(k => area(big(T0, k)) - v.t); return v.ask === 'DB' ? [a, b - a] : [a, b]; },
  ovl: v => {
    if (v.i === 2) { const A = [v.x * v.b, v.h], w = y => A[0] * y / v.h, z = y => v.b + (A[0] - v.b) * y / v.h; return root(y => z(y) - w(y) - y, 1e-6, v.h); }   // 高度 y 的地方有多寬，寬剛好等於 y
    if (v.i === 1) { const A = [0, 5], B = [v.a, 5], C = [v.b + 1, 0], P = [1, 0], O = cross(A, sub(C, A), B, sub(P, B)); return area([A, B, C, P]) / area([O, A, B]) * v.s; }
    const A = [2, 9], B = [0, 0], C = [7, 1], t = v.a / (v.a + v.b), Dd = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], Ee = cross(Dd, sub(C, B), A, sub(C, A)); return area([Dd, B, C, Ee]) / area([A, Dd, Ee]) * v.s;
  },
  no: (v, q) => q.ov.filter(o => always(o) === /一定」相似/.test(q.q) && !/不一定/.test(q.q) || !always(o) && /不一定/.test(q.q)),
  wPhoto: v => root(x => X([v.g[1], v.g[2]], [v.g[0], x])),   // 兩張照片的對角線同方向
  wMap: v => area(big([[0, 0], [v.s, 0], [v.s, 1], [0, 1]], grow(v.a, v.b))),
  wModel: v => v.d ? v.d * grow(v.l, v.L) : v.m * area(big(T0, v.H)) / area(big(T0, v.h)),
  wCopy: v => { if (!v.s) { let k = 1; while (!eq(area(big(T0, k / 100)) / area(T0), v.b / v.a)) if (++k > 400) return NaN; return k; } const P = [[0, 0], [v.s, 0], [v.s, 1], [0, 1]]; return area(big(big(P, v.a / 100), v.b / 100)); },
  'g9a3-L1q1': v => root(x => X([v.l, v.w], [v.L, x])),
  'g9a3-L1q2': v => v.s * area(big(T0, v.L)) / area(big(T0, v.l)),
  'g9a3-L1q3': v => { let L = 1; const a = v.l * v.w; while (L * (L * v.w / v.l) / a * v.m < v.M - 1e-9) L++; return L; }
};
