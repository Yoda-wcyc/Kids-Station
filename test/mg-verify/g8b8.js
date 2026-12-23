/* 國二 八下 3-4 中垂線與角平分線：驗算。把圖放進坐標，用試的（二分逼近）找到符合條件的點，再量長度、角度、面積；不用「一樣遠」「底角相等」這些性質 */
const O = [0, 0], D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), on = (c, r, d) => [c[0] + r * Math.cos(d * Math.PI / 180), c[1] + r * Math.sin(d * Math.PI / 180)];
const at = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], eq = (a, b, e) => Math.abs(a - b) < (e || 1e-6);
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)))) * 180 / Math.PI; };
const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2, far = (p, a, b) => 2 * area(p, a, b) / D(a, b);   // 點到直線的距離
const zero = (f, lo, hi) => { const s = f(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0 === s) lo = m; else hi = m; } return (lo + hi) / 2; };   // f 變號的地方
const sss = (a, b, c) => { const x = (a * a + c * c - b * b) / 2 / a; return { B: O, C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] }; };
const onSeg = (a, b, f) => at(a, b, zero(t => f(at(a, b, t)), 0, 1));   // 線段 ab 上讓 f＝0 的點
const same = (p, q) => x => D(x, p) - D(x, q), bisD = (A, B, C) => onSeg(B, C, x => ang(B, A, x) - ang(x, A, C));   // 照角度找角平分線的交點
const foot = (p, a, b) => at(a, b, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / D(a, b) ** 2), per = (...p) => p.reduce((s, x, i) => s + D(x, p[(i + 1) % p.length]), 0);
const seg = (p, s) => D(p[s[0]], p[s[1]]);
// 兩條線的交點；bX＝∠X 平分線、mXY＝中垂線、sXY＝邊、hA＝從 A 垂直 BC
function line(p, l) {
  const k = l.slice(1); if (l[0] === 'm') { const a = p[k[0]], b = p[k[1]], m = at(a, b, 0.5); return [m, [m[0] - (b[1] - a[1]), m[1] + b[0] - a[0]]]; } if (l[0] === 's') return [p[k[0]], p[k[1]]]; if (l[0] === 'h') return [p.A, foot(p.A, p.B, p.C)];
  const [u, w] = Object.keys(p).filter(n => n !== k).map(n => p[n]), v = p[k], a = at(v, u, 1 / D(v, u)), b = at(v, w, 1 / D(v, w)); return [v, at(a, b, 0.5)];
}
const meet = ([a, b], [c, d]) => { const k = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / k; return at(a, b, t); };
const LOC = [(p, x) => eq(far(x, O, p.A), far(x, O, p.B)) && eq(D(x, p.A), D(x, p.B)), (p, x) => eq(D(x, p.A), D(x, p.B)) && eq(D(x, p.B), D(x, p.C)), (p, x) => eq(far(x, p.A, p.B), far(x, p.A, p.C)) && eq(far(x, p.B, p.C), 0)];
// 條件夠不夠：亂數擺點、用牛頓法修到符合條件，看結論是不是每次都成立
const CONV = [
  { n: 2, p: x => ({ A: [-1, 0], B: [1, 0], P: [x[0], x[1]] }), ok: p => eq(p.P[0], 0, 1e-5), bad: p => Math.abs(p.P[1]) < 0.05 },
  { n: 3, p: x => { const A = on(O, 3, x[0] * 30), B = on(O, 3, -x[1] * 30), Q = [1.5 + x[2] / 3, 0]; return { O, A, B, Q, C: foot(Q, O, A), D: foot(Q, O, B) }; }, ok: p => eq(ang(p.A, O, p.Q), ang(p.Q, O, p.B), 1e-3), bad: p => p.A[1] < 0.2 || p.B[1] > -0.2 || ang(p.A, O, p.Q) > 85 || ang(p.B, O, p.Q) > 85 },
  { n: 3, p: x => ({ A: [x[0], x[1]], B: [-1, 0], C: [1, 0], D: [x[2], 0] }), ok: p => eq(p.A[0], 0, 1e-5) && eq(p.D[0], 0, 1e-5), bad: p => Math.abs(p.A[1]) < 0.05 || Math.abs(p.D[0]) > 0.98 },
  { n: 4, p: x => ({ A: [-1, 0], B: [1, 0], P: [x[0], x[1]], Q: [x[2], x[3]] }), ok: p => eq(p.P[0], 0, 1e-5) && eq(p.Q[0], 0, 1e-5), bad: p => D(p.P, p.Q) < 0.05 || Math.abs(p.P[1]) < 0.05 || Math.abs(p.Q[1]) < 0.05 }
];
function enough(M, e) {
  let sd = 7, hit = 0; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, res = x => { const p = M.p(x); return e.map(c => c[0] === '⊥' ? (([a, b], [c2, d]) => (p[b][0] - p[a][0]) * (p[d][0] - p[c2][0]) + (p[b][1] - p[a][1]) * (p[d][1] - p[c2][1]))(c[1], c[2]) : seg(p, c[0]) ** 2 - seg(p, c[1]) ** 2); };
  for (let k = 0; k < 300; k++) {
    let x = Array.from({ length: M.n }, () => (rnd() * 3 - 1) || 0.3), r = res(x);
    for (let it = 0; it < 60 && Math.hypot(...r) > 1e-12; it++) { const J = x.map((_, j) => { const y = x.slice(); y[j] += 1e-7; return res(y).map((v, i) => (v - r[i]) / 1e-7); }), dot = (a, b) => J.reduce((s, c) => s + c[a] * c[b], 0); let w; if (r.length === 1) w = [r[0] / (dot(0, 0) + 1e-12)]; else { const a = dot(0, 0) + 1e-12, b = dot(0, 1), d = dot(1, 1) + 1e-12, q = a * d - b * b; w = [(r[0] * d - r[1] * b) / q, (r[1] * a - r[0] * b) / q]; } x = x.map((v, j) => v - J[j].reduce((s, c, i) => s + c * w[i], 0)); r = res(x); }
    if (!(Math.hypot(...r) < 1e-10)) continue; const p = M.p(x); if (M.bad(p)) continue; hit++; if (!M.ok(p)) return false;
  }
  if (hit < 20) throw new Error('找不到夠多符合條件的圖：' + JSON.stringify(e) + ' ' + hit); return true;
}
const up = (h, R) => [0, zero(y => Math.hypot(h, y) - R, 0, 99)];   // 從 M 往上走，走到離 A 剛好 R
const quadCD = (R, q) => { const x = zero(a => R * Math.sin(a * Math.PI / 180) - q, 0, 90), A = on(O, 99, x), B = on(O, 99, -x), Q = [R, 0]; return { Q, C: foot(Q, O, A), D: foot(Q, O, B) }; };
const cutAC = v => { const p = sss(v.a, v.b, v.c); p.D = onSeg(p.A, p.C, same(p.A, p.B)); return p; };
const wedge = (c, b, h) => { const mk = x => { const A = O, B = on(O, c, x), C = on(O, b, 0); return { A, B, C, D: bisD(A, B, C) }; }, x = zero(t => { const p = mk(t); return far(p.D, p.A, p.B) - h; }, 1, 80); return mk(x); };   // 把 ∠A 慢慢打開，打開到 D 離 AB 剛好 h
const right = (a, b) => { const C = O, B = [a, 0], A = [0, b]; return { A, B, C }; };
module.exports = {
  pb: v => {
    const A = [-v.h, 0], B = [v.h, 0]; if (v.i === 0) return D(up(v.h, v.n), B); if (v.i === 1) return zero(x => v.a * x + v.b - v.n, 0, 99);
    if (v.i === 2) return D([0, v.k], B); if (v.i === 3) return up(v.h, v.R)[1]; if (v.i === 4) { const P = up(v.h, v.n), Q = up(v.h, v.m); return per(P, A, [0, -Q[1]], B); }
    if (v.i === 5) { let x = 0; while (v.a * x - v.b !== v.c * x + v.d) x++; return v.c * x + v.d; } return per(up(v.h, v.n), A, B);
  },
  ab: v => {
    if (v.i === 0) { const p = quadCD(v.R, v.q); return D(p.Q, p.D); } if (v.i === 1) return zero(q => Math.hypot(v.p, q) - v.R, 0, 99); if (v.i === 2) { let x = 0; while (v.a * x - v.b !== v.n) x++; return x; }
    if (v.i === 3) { const A = on(O, 9, v.x), Q = on(O, 5, v.x / 2); return ang(O, Q, foot(Q, O, A)); } if (v.i === 4) { const p = quadCD(Math.hypot(v.p, v.q), v.q); return per(O, p.C, p.Q, p.D); }
    return zero(a => Math.sin(a * Math.PI / 180) - Math.sin((v.x - a) * Math.PI / 180), 0, v.x);   // 兩邊的距離變成一樣的那個方向
  },
  same: (v, q) => q.ov.filter(o => eq(seg(v.pt, o.e[0]), seg(v.pt, o.e[1]))),
  per: v => {
    if (v.i === 2) { const p = right(v.a, v.b), d = bisD(p.B, p.C, p.A); return per(p.A, d, foot(d, p.A, p.B)); }
    if (v.i === 0) { const p = cutAC(v); return per(p.B, p.C, p.D); }
    if (v.i === 1) { const f = b => { const p = cutAC({ a: v.a, b, c: v.c }); return per(p.B, p.C, p.D); }; return f(v.s - v.a) - v.s < 1e-6 && eq(f(v.s - v.a), v.s) ? D(cutAC({ a: v.a, b: v.s - v.a, c: v.c }).A, [v.a, 0]) : NaN; }
    if (v.i === 3) { let b = 1; const ok = x => { try { const p = cutAC({ a: v.a, b: x, c: v.c }); return eq(per(p.B, p.C, p.D), v.s); } catch (e) { return false; } }; while (!ok(b) && b < 60) b++; return v.a + b + v.c; }
    let a = 1; while (!eq((p => per(p.B, p.C, p.D))(cutAC({ a, b: v.b, c: v.b })), v.s) && a < 60) a++; return a;
  },
  ar: v => {
    if (v.i === 3) { let k = 1; const f = a => { const p = right(a, v.b), d = bisD(p.A, p.B, p.C); return [p, d]; }, a = zero(x => D(f(x)[1], O) - v.h, 0.1, 99), [p, d] = f(a); return eq(D(p.A, p.B), v.c) ? area(p.A, p.B, d) : NaN; }
    if (v.i < 2) { const p = wedge(v.c, v.b, v.h); return v.i ? area(p.A, p.B, p.C) : area(p.A, p.D, p.C); }
    const mk = x => { const p = { A: O, B: on(O, v.c, x), C: [v.b, 0] }; p.D = bisD(p.A, p.B, p.C); return p; };
    if (v.i === 2) { const p = mk(zero(x => (p => area(p.A, p.D, p.C))(mk(x)) - v.s, 1, 80)); return far(p.D, p.A, p.B); }
    const p = mk(zero(x => (p => area(p.A, p.D, p.B))(mk(x)) - v.s, 1, 80)); return area(p.A, p.D, p.C);
  },
  iso: v => {
    const T = x => ({ A: O, B: on(O, 8, x), C: [8, 0] }); if (v.i === 0) { const p = T(v.x); return ang(p.A, p.B, p.C); } if (v.i === 1) return zero(x => { const p = T(x); return ang(p.A, p.C, p.B) - v.y; }, 1, 179); if (v.i === 2) { const p = T(2 * v.x); return ang(p.A, p.C, p.B); }
    if (v.i === 3) { const B = on(O, 8, v.x), C = [8 * Math.sin(v.y * Math.PI / 180) / Math.sin((v.x + v.y) * Math.PI / 180), 0], d = onSeg(O, C, same(O, B)); return ang(B, d, C); }
    const p = T(v.x), d = onSeg(p.A, p.C, same(p.A, p.B)); return ang(d, p.B, p.C);
  },
  conv: (v, q) => q.ov.filter(o => enough(CONV[v.i], o.e)),
  two: v => {
    if (v.i === 2) return up(v.h, v.R)[1]; const n = v.a + v.m + v.b;
    if (v.i === 3) { const B = O, C = [10, 0], A = meet([B, on(B, 1, v.a)], [C, on(C, 1, 180 - v.b)]), d = onSeg(B, C, same(A, B)), e = onSeg(B, C, same(A, C)); return ang(d, A, e); }
    const d = [v.a, 0], e = [v.a + v.m, 0], A = (p => [p.A[0] + v.a, p.A[1]])(sss(v.m, v.b, v.a)), d2 = onSeg(O, [n, 0], same(A, O)), e2 = onSeg(O, [n, 0], same(A, [n, 0])); if (!eq(D(d, d2), 0) || !eq(D(e, e2), 0)) return NaN; return v.i ? D(A, d2) + D(A, e2) : D(A, e2) + D(d2, e2);
  },
  rat: v => { const p = v.i === 2 ? right(v.a, v.b) : { A: O, B: on(O, v.i ? v.s1 : v.c, 75), C: [v.i ? v.s2 : v.b, 0] }, d = bisD(p.A, p.B, p.C), s = [area(p.A, p.B, d), area(p.A, p.C, d)]; if (v.i === 1 && !eq(s[0] * v.s2, s[1] * v.s1, 1e-3)) return [NaN, 1]; return v.i === 1 ? [D(p.A, p.B), D(p.A, p.C)] : s; },   // i＝1：邊長照面積的比放，量回來的面積比真的一樣
  loc: (v, q) => q.ov.filter(o => LOC[v.i](v.pt, meet(line(v.pt, o.l[0]), line(v.pt, o.l[1])))),
  wBus: v => { if (v.i === 0) { const y = zero(t => 2 * Math.hypot(v.h, t) - v.n, 0, 9999); return D([0, y], [v.h, 0]); } const P = [0, zero(t => Math.hypot(v.h, t) - v.n, 0, 9999)]; return D(P, [v.h, 0]) / v.v; },
  wLamp: v => { const p = quadCD(v.R, v.q); return D(p.Q, p.D) + D(p.D, p.Q); },
  wPole: v => up(v.h, v.R)[1],
  wPipe: v => { const p = wedge(v.c, v.b, v.h); return v.i ? area(p.A, p.D, p.C) * v.m : area(p.A, p.B, p.C); },
  wStop: v => { const A = [v.b, 0], B = [0, v.a]; return D(onSeg(A, O, same(A, B)), A); },
  'g8b8-L1q1': (v, q) => { let n = 0; for (let y = -500; y <= 500; y += 100) { const x = zero(t => D([t, y], [0, 0]) - D([t, y], [v.d, 0]), 0, v.d); if (eq(x, v.d / 2)) n++; } return n === 11 ? q.ov.filter(s => /直線/.test(s)) : null; },   // 每一個高度都找得到一點，而且左右的位置都一樣
  'g8b8-L1q2': v => D([v.d / 2, v.h], O),
  'g8b8-L1q3': (v, q) => { const p = v.pt; return q.ov.filter(s => { const x = meet(...s.split(',').map(l => line(p, l))); return eq(D(x, p.A), D(x, p.B)) && eq(far(x, p.A, p.B), far(x, p.A, p.C)); }); }
};
