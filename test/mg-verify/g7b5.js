// g7b5 二元一次方程式圖形的驗算（另一種算法）：選圖題從每個選項 SVG 的線段端點反推直線、看哪一張圖的線滿足方程式（圖＝答案）；
// 看圖求交點從題目 SVG 的兩條線段找共同的格子點；其他用暴力搜尋格子點、浮點數鞋帶公式，跟出題的「先選答案再倒推」不同。
const { R } = require('../../math/grade.js').H;
const num = s => +String(s).replace('−', '-');
const ptIn = s => { const m = /\((−?\d+), (−?\d+)\)/.exec(s); return [num(m[1]), num(m[2])]; };
// SVG 裡的線段（data-o 原點像素、data-cs 一格像素）→ 坐標端點
function lines(s) {
  const o = +/data-o="([\d.]+)"/.exec(s)[1], cs = +/data-cs="([\d.]+)"/.exec(s)[1], X = px => (px - o) / cs, Y = py => (o - py) / cs;
  return [...s.matchAll(/<line class="ln" x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)].map(m => [[X(+m[1]), Y(+m[2])], [X(+m[3]), Y(+m[4])]]);
}
// 點 (x, y) 離線段所在直線的距離
const off = (seg, x, y) => { const [[x1, y1], [x2, y2]] = seg; return Math.abs((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)) / Math.hypot(x2 - x1, y2 - y1); };
// 選圖題：恰好一個選項的線兩端都滿足 sat → 回那個選項的值；不是恰好一個就回 null（驗算失敗）
function lineOpt(q, sat) {
  const hit = q.opts.map((s, i) => { const L = lines(s); return L.length === 1 && L[0].every(p => sat(p[0], p[1])) ? i : -1; }).filter(i => i >= 0);
  return hit.length === 1 ? q.ov[hit[0]] : null;
}
function where(x, y) {
  if (y === 0) return 'x 軸上';
  if (x === 0) return 'y 軸上';
  const t = Math.atan2(y, x) * 180 / Math.PI;
  return t > 0 && t < 90 ? '第一象限' : t > 90 ? '第二象限' : t < -90 ? '第三象限' : '第四象限';
}
const on = (L, x, y) => Math.abs(L[0] * x + L[1] * y - L[2]) < 1e-9;
module.exports = {
  ongr: v => v.cand.filter(s => on(v.L, ...ptIn(s))),
  table: v => v.xs.map(x => { for (let y = -60; y <= 60; y++) if (on(v.L, x, y)) return R(y); }),
  hv: (v, q) => lineOpt(q, (x, y) => Math.abs((v.vt ? x : y) - v.c) < 0.02),
  pick: (v, q) => lineOpt(q, (x, y) => Math.abs(v.L[0] * x + v.L[1] * y - v.L[2]) / Math.hypot(v.L[0], v.L[1]) < 0.02),
  axis: v => { for (let t = -60; t <= 60; t++) { if (v.onX && on(v.L, t, 0)) return [R(t), R(0)]; if (!v.onX && on(v.L, 0, t)) return [R(0), R(t)]; } },
  inter: (v, q) => {
    const L = q.svg ? lines(q.svg) : null;
    for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++)
      if (L ? L.length === 2 && L.every(s => off(s, x, y) < 0.02) : on(v.L1, x, y) && on(v.L2, x, y)) return [R(x), R(y)];
  },
  area: v => {
    const xi = L => L[2] / L[0], [a1, b1, c1] = v.L1, [a2, b2, c2] = v.L2, d = a1 * b2 - a2 * b1;
    const V = [[xi(v.L1), 0], [xi(v.L2), 0], [(c1 * b2 - c2 * b1) / d, (a1 * c2 - a2 * c1) / d]];
    const A = Math.abs(V.reduce((s, p, i) => { const n = V[(i + 1) % 3]; return s + p[0] * n[1] - n[0] * p[1]; }, 0)) / 2;
    return R(Math.round(A * 2), 2);
  },
  locate: v => { for (let k = -60; k <= 60; k++) if (on(v.L, v.m, k)) return where(v.m, k); }
};
