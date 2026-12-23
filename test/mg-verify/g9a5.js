/* 國三 九上 2-1 點、線、圓：驗算。弧度、弓形的積分式、把圖放進坐標量，或一個一個試，不用「2πr×幾分之幾」那一套 */
const rad = t => t * Math.PI / 180, half = (R, d) => Math.sqrt(R * R - d * d), near = (a, b) => Math.abs(a - b) < 1e-7, O = [0, 0];
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
// 圓 x²＋y²＝1、P＝(k, 0)：切點 (1/k, ±√(1−1/k²))。二分找出 k，讓 ∠APB＝p
const tangent = p => { let lo = 1, hi = 1e4, k, T; for (let i = 0; i < 200; i++) { k = (lo + hi) / 2; T = [1 / k, Math.sqrt(1 - 1 / k / k)]; if (ang(T, [k, 0], [T[0], -T[1]]) > p) lo = k; else hi = k; } return { P: [k, 0], A: T, B: [T[0], -T[1]] }; };
const SAY = {
  perp: () => { const t = 0.7, T = [Math.cos(t), Math.sin(t)], Q = [1 / Math.cos(t), 0]; return near(ang(O, T, Q), 90); },
  dia: () => [0.1, 1, 3, 4.9].every(d => 2 * half(5, d) < 10),
  far: () => half(5, 4) > half(5, 1), anyp: () => [1, 3, 5, 7].every(d => near(25 - d * d, 0)), same: () => near(3 * rad(40), 8 * rad(40)), two: () => [0, 1, 3, 4.9].some(d => { let n = 0; for (let i = 0; i < 3600; i++) if ((5 * Math.sin(rad(i / 10 + 0.05)) > d) !== (5 * Math.sin(rad(i / 10 + 0.15)) > d)) n++; return n >= 3; })   // 沿著圓走一圈，數穿過直線幾次
};
module.exports = {
  pos: v => { const D = v.R * v.R - v.d * v.d; if (v.pt) { const a = Math.hypot(v.d * Math.cos(1), v.d * Math.sin(1)); return a < v.R - 1e-9 ? '圓內' : a > v.R + 1e-9 ? '圓外' : '圓上'; } return D > 0 ? 2 : D < 0 ? 0 : 1; },   // 直線 y＝d 和 x²＋y²＝R² 聯立，看 x²＝R²−d² 有幾個解
  arc: v => v.R * rad(v.t),
  sec: v => v.R * v.R * rad(v.t) / 2,
  chd: v => half(v.R, v.d) * (v.b ? 2 : 1),
  chdl: v => v.c == null ? 2 * half(v.R, v.d) : v.d == null ? half(v.R, v.c / 2) : Math.hypot(v.c / 2, v.d),
  tan: v => { if (v.q) { const T = Math.tan(rad(v.q)), A = O, c = [0, 1], P = v.o ? [T, 0] : [1 / T, 0]; return v.o ? ang(A, P, c) : ang(A, c, P); } return v.R == null ? half(v.P, v.L) : v.P == null ? Math.hypot(v.R, v.L) : half(v.P, v.R); },
  eqt: v => { if (v.m) { let x = 0; while (v.m * x - v.b !== v.n * x + v.c) x++; return x; } if (v.i === 3) return 2 * v.R + 2 * half(v.P, v.R); const g = tangent(v.p); return v.i === 1 ? ang(g.P, g.A, g.B) : ang(g.A, O, g.B); },
  per: v => v.R + v.R + v.R * rad(v.t),
  cen: v => { const N = ['AB', 'CD', 'EF']; if (v.L) { const d = v.L.map(c => half(50, c / 2)); return N[d.indexOf(Math.min(...d))]; } return half(10, v.d[0]) > half(10, v.d[1]) ? 'AB 比較長' : 'CD 比較長'; },
  seg: v => v.sq ? v.R * v.R - v.R * v.R * rad(90) / 2 : v.R * v.R / 2 * (rad(v.t) - Math.sin(rad(v.t))),
  circ: v => {
    if (v.s) { for (let x = 0; x < v.s[0]; x += 0.5) { const y = v.s[0] - x, z = v.s[1] - y; if (z + x === v.s[2]) return x; } return NaN; }
    if (v.w) { let z = 0; while ((v.a + v.b) + (v.b + z) + (z + v.a) < v.w) z += 0.5; return z; }
    return [1, 2, 2.5].map(a => { const b = v.q[0] - a, c = v.q[1] - b, d = v.q[2] - c; return d + a; }).reduce((x, y) => x === y ? x : NaN);
  },
  rev: v => { let t = 1; while (!near(v.i ? v.R * v.R * rad(t) / 2 : v.R * rad(t), v.c * Math.PI) && t < 361) t++; return t; },
  tf: (v, q) => q.ov.filter(k => SAY[k]()),
  wWheel: v => v.D / 2 * rad(v.t),
  wPizza: v => v.D * v.D / 4 * rad(360 / v.n) / 2,
  wWiper: v => { let s = 0; for (let x = v.e; x < v.L; x++) s += (x + 0.5) * rad(v.t); return s; },   // 切成 1 公分寬的細帶子，每條長＝中間的弧長
  wPipe: v => { const low = -v.R, y = half(v.R, v.c / 2) * (v.up ? 1 : -1); return y - low; },
  'g9a5-L1q1': v => v.r * rad(180),
  'g9a5-L1q2': v => 2 * v.s + v.r * rad(360),
  'g9a5-L1q3': v => (2 * v.s + (v.r + v.w) * rad(360)) - (2 * v.s + v.r * rad(360))
};
