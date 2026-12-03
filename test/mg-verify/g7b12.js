// 七下 6-1 幾何符號與垂直：驗算（跟出題不同的算法）
// 名稱：看圖上兩端停不停判斷種類；距離：照坐標找最短的線段；角度：用向量夾角（反餘弦）；線段數：暴力配對；
// 同一個圖形：把直線上的點換成位置，射線＝(端點, 方向)、線段＝{兩端}、直線＝整條，逐一比對；周長、長度：照坐標用浮點數算；方程式：x 從 −50 試到 50。
const { R } = require('../../math/grade.js').H;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ang = (o, a, b) => { const u = [a[0] - o[0], a[1] - o[1]], v = [b[0] - o[0], b[1] - o[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
// 直線上的圖形 → 可以比較的字串
function obj(s, pts) {
  const kind = s.slice(0, 2), a = pts.indexOf(s[3]), b = pts.indexOf(s[4]);
  if (kind === '直線') return 'line';
  if (kind === '線段') return 'seg' + Math.min(a, b) + '-' + Math.max(a, b);
  return 'ray' + a + (b > a ? '+' : '-');
}
module.exports = {
  name: v => {
    if (v.stopL && v.stopR) return '線段 ' + v.a + v.c;
    if (!v.stopL && !v.stopR) return '直線 ' + v.a + v.c;
    return '射線 ' + (v.stopL ? v.L + v.R : v.R + v.L);
  },
  dist: v => { let best = null, bd = Infinity; Object.keys(v.on).forEach(l => { const d = dist([v.px, v.py], [v.on[l], v.y]); if (d < bd) { bd = d; best = l; } }); return '線段 ' + v.P + best; },
  ang: v => {
    const O = [0, 0], P = { A: [-1, 0], B: [1, 0], C: [0, 1], D: [0, -1], E: [Math.cos(v.t * Math.PI / 180), Math.sin(v.t * Math.PI / 180)] };
    return R(Math.round(ang(O, P[v.ask[1]], P[v.ask[3]])));
  },
  count: v => {
    const pts = Array.from({ length: v.n }, (_, i) => [i * 3, 0]), seen = new Set();
    for (let i = 0; i < v.n; i++) for (let j = 0; j < v.n; j++) if (i !== j) {
      // 線段：兩端點（無序）；直線：用「斜率、截距」當名字
      if (v.kind === 'seg') seen.add([i, j].sort().join());
      else { const [a, b] = [pts[i], pts[j]], m = (b[1] - a[1]) / (b[0] - a[0]); seen.add(m + '|' + (a[1] - m * a[0])); }
    }
    return R(seen.size);
  },
  mid: v => {
    const A = [-v.m, 0], B = [v.m, 0], P = [0, Math.sqrt(v.a * v.a - v.m * v.m)];
    if (v.kind === 0) return R(Math.round(dist(P, B)));
    if (v.kind === 1) return R(Math.round(dist(A, [0, 0])));
    return R(Math.round(dist(P, A) + dist(P, B) + dist(A, B)));
  },
  same: (v, q) => { const want = obj(v.ask, v.pts), hit = q.ov.filter(s => obj(s, v.pts) === want); return hit.length === 1 ? hit[0] : null; },
  tri: v => {
    const per = (p, q, s) => {
      const ax = (p * p - q * q + s * s) / (2 * s), A = [ax, Math.sqrt(p * p - ax * ax)], B = [0, 0], C = [s, 0];
      const t = (s / 2 - A[0]) / (C[0] - A[0]), D = [s / 2, A[1] + t * (C[1] - A[1])];
      return dist(A, B) + dist(B, D) + dist(D, A);
    };
    if (v.kind === 0) return R(Math.round(per(v.p, v.q, v.s)));
    for (let q = 1; q <= 100; q++) if (q > v.p && q < v.p + v.s && Math.abs(per(v.p, q, v.s) - v.per) < 1e-6) return R(q);
    return null;
  },
  eq: v => { for (let x = -50; x <= 50; x++) if (v.a1 * x + v.b1 === v.a2 * x + v.b2) return R(v.a1 * x + v.b1); return null; },
  far: (v, q) => {
    // L 上的點 Q＝(t, 0)、P＝(0, d)：PQ 最短是多少（掃 t）
    let min = Infinity; for (let t = -100; t <= 100; t += 0.5) min = Math.min(min, Math.hypot(t, v.d));
    const hit = q.ov.filter(x => x < min - 1e-9); return hit.length === 1 ? hit[0] : null;
  }
};
