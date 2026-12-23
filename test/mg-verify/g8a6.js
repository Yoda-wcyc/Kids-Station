/* 國二 八上 2-3 畢氏定理：驗算。把圖形放進坐標量距離，或把長度慢慢拉長去試，不用題目檔的公式 */
const D = Math.hypot, near = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
const grow = (ok, hi = 1e4) => { let a = 0, b = hi; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (ok(m)) b = m; else a = m; } return (a + b) / 2; };   // 二分法：找剛好到的長度
const leg = (c, p) => grow(x => D(x, p) >= c);          // 一股是 p，另一股拉到斜邊剛好是 c
const area = (...P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;   // 用頂點算面積
const val = x => x[0] === '√' ? Math.sqrt(+x.slice(1)) : +x;
const right = x => { const [a, b, c] = x.split('、').map(val).sort((m, n) => m - n); if (a + b <= c) return false; return Math.abs(Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI - 90) < 1e-6; };   // 最大角是不是 90 度
module.exports = {
  hyp: v => D(v.p, v.q),
  leg: v => leg(v.c, v.p),
  dh: v => D(v.A[0] - v.B[0], v.A[1] - v.B[1]),
  eqn: (v, q) => { const x = v.x[2] ? leg(v.x[0], v.x[1]) : D(v.x[0], v.x[1]); return q.ov.filter(o => { const m = /^x(²?)＝(\d+)(²?)([＋−])(\d+)(²?)$/.exec(o), s = (n, k) => k ? n * n : +n; return near(s(x, m[1]), s(m[2], m[3]) + (m[4] === '＋' ? 1 : -1) * s(m[5], m[6])); }); },
  hypr: v => v.c ? leg(v.c, v.p) : D(v.p, v.q),
  dist: v => D(v.A[0] - v.B[0], v.A[1] - v.B[1]),
  conv: (v, q) => q.ov.filter(right),
  sqs: v => { const s = Math.sqrt; const x = v.c ? leg(s(v.c), s(v.b)) : D(s(v.a), s(v.b)); return x * x; },
  alt: v => { let best = Infinity; const f = t => D(v.p * t, v.q * (1 - t)); let a = 0, b = 1; for (let i = 0; i < 200; i++) { const m = a + (b - a) / 3, n = b - (b - a) / 3; if (f(m) < f(n)) b = n; else a = m; } best = f((a + b) / 2); return Math.round(best * 1e6) / 1e6; },   // C 到 AB 上每一點，最短的那一個
  equi: v => { const A = [v.s * Math.cos(Math.PI / 3), v.s * Math.sin(Math.PI / 3)], S = area([0, 0], [v.s, 0], A); return v.i === 0 ? A[1] : v.i === 1 ? S : v.s; },
  iso: v => { if (v.i === 2) { const h = grow(y => area([0, 0], [v.b, 0], [v.b / 2, y]) >= v.S); return D(v.b / 2, h); } const h = grow(y => D(v.b / 2, y) >= v.c); return area([0, 0], [v.b, 0], [v.b / 2, h]); },
  two: v => { if (v.ab) { const h = leg(v.ab, v.bd); return leg(v.ac, h); } const A = [0, v.p], C = [v.q, 0], c = D(v.p, v.q), X = [C[0] + v.p / c * v.s, C[1] + v.q / c * v.s]; return D(X[0] - A[0], X[1] - A[1]); },
  far: (v, q) => { const f = x => D(...x.match(/[−\d]+/g).map(n => +n.replace('−', '-'))), m = Math.max(...q.ov.map(f)); return q.ov.filter(x => f(x) === m); },
  wLadder: v => leg(v.c, v.w),
  wRope: v => D(v.w, v.h),
  wShort: v => v.a + v.b - D(v.a, v.b),
  wSlope: v => leg(v.c, v.w),
  wBird: v => D(v.d - 0, v.lo - v.hi),
  wTrip: v => { let x = 0, y = 0; x += v.a; y += v.n; x += v.b; return D(x, y); },
  'g8a6-L1q1': v => leg(v.c, v.w),
  'g8a6-L1q2': v => leg(v.c * 0.99, v.w) < leg(v.c, v.w) ? ['真正的比較低'] : [],
  'g8a6-L1q3': v => D(v.x, leg(v.c, v.w)) - v.c
};
