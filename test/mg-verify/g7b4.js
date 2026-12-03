// g7b4 直角坐標平面的驗算（另一種算法）：點的坐標從 SVG 像素反推（圖上標的點＝答案）、
// 象限用 atan2 角度判斷、對稱點與平移用暴力搜尋／一步一步走、面積用皮克定理（數格子點），都跟出題的算法不同。
const { R } = require('../../math/grade.js').H;
const num = s => +String(s).replace('−', '-');
const fm = x => (x < 0 ? '−' : '') + Math.abs(x);
const PTs = (x, y) => '(' + fm(x) + ', ' + fm(y) + ')';
const ptIn = s => { const m = /\((−?\d+), (−?\d+)\)/.exec(s); return [num(m[1]), num(m[2])]; };
// SVG（data-o 原點像素、data-cs 一格像素）→ 坐標
function plane(s) {
  const o = +/data-o="([\d.]+)"/.exec(s)[1], cs = +/data-cs="([\d.]+)"/.exec(s)[1], X = px => (px - o) / cs, Y = py => (o - py) / cs;
  const pts = [...s.matchAll(/<circle class="pt" cx="([\d.]+)" cy="([\d.]+)"/g)].map(m => [X(+m[1]), Y(+m[2])]);
  const pg = ((/<polygon class="pg" points="([^"]+)"/.exec(s) || [])[1] || '').split(' ').filter(Boolean).map(p => p.split(',').map(Number)).map(p => [Math.round(X(p[0])), Math.round(Y(p[1]))]);
  return { pts, pg };
}
// 象限：用角度
function where(x, y) {
  if (y === 0) return 'x 軸上';
  if (x === 0) return 'y 軸上';
  const t = Math.atan2(y, x) * 180 / Math.PI;
  return t > 0 && t < 90 ? '第一象限' : t > 90 ? '第二象限' : t < -90 ? '第三象限' : '第四象限';
}
const walk = (a, b) => { let n = 0; for (let p = a; p !== b; p += a < b ? 1 : -1) n++; return n; };
// 皮克定理：面積＝內部格子點＋邊上格子點÷2−1（暴力數格子點）
function pickArea(V) {
  const onSeg = (x, y, a, b) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) === 0 && x >= Math.min(a[0], b[0]) && x <= Math.max(a[0], b[0]) && y >= Math.min(a[1], b[1]) && y <= Math.max(a[1], b[1]);
  let I = 0, B = 0;
  for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) {
    if (V.some((a, i) => onSeg(x, y, a, V[(i + 1) % V.length]))) { B++; continue; }
    let inside = false;
    for (let i = 0, j = V.length - 1; i < V.length; j = i++) if ((V[i][1] > y) !== (V[j][1] > y) && x < (V[j][0] - V[i][0]) * (y - V[i][1]) / (V[j][1] - V[i][1]) + V[i][0]) inside = !inside;
    if (inside) I++;
  }
  return R(2 * I + B - 2, 2);
}
module.exports = {
  read: (v, q) => { const p = plane(q.svg).pts[0]; return [R(Math.round(p[0])), R(Math.round(p[1]))]; },
  plot: (v, q) => [ptIn(q.q)],
  quad: (v, q) => where(...ptIn(q.q)),
  sym: (v, q) => {
    for (let X = -20; X <= 20; X++) for (let Y = -20; Y <= 20; Y++) {
      if (X === v.x && Y === v.y) continue;
      const mx = (X + v.x) / 2, my = (Y + v.y) / 2;
      const hit = v.kd === 0 ? my === 0 && X === v.x : v.kd === 1 ? mx === 0 && Y === v.y : mx === 0 && my === 0;
      if (hit) return q.t === 'mc' ? PTs(X, Y) : [R(X), R(Y)];
    }
  },
  move: v => { let x = v.x, y = v.y; for (let i = 0; i < Math.abs(v.dx); i++) x += Math.sign(v.dx); for (let i = 0; i < Math.abs(v.dy); i++) y += Math.sign(v.dy); return [R(x), R(y)]; },
  dist: v => R(walk(v.A[0], v.B[0]) + walk(v.A[1], v.B[1])),
  area: (v, q) => pickArea(plane(q.svg).pg),
  cond: v => {
    if (v.kind === 'y') { for (let a = -30; a <= 30; a++) if (a + v.p === 0) return R(a); }
    if (v.kind === 'x') { for (let a = -30; a <= 30; a++) if (2 * a + v.q === 0) return R(a); }
    const t = (45 + 90 * v.n) * Math.PI / 180, a = Math.cos(t), b = Math.sin(t);   // 第 n＋1 象限裡的一個點
    if (v.kind === 'neg') return where(-a, b);
    if (v.kind === 'rot') return where(b, -a);
    return a > 0 ? 'a＞0' : 'a＜0';
  }
};
