// 七下 6-2 線對稱：驗算（跟出題不同的算法）
// 對稱軸條數：用這裡自己的一組頂點坐標，暴力試「過重心和頂點／邊中點」的每一條線，把全部頂點對摺，疊回頂點集合才算一條；
// 性質題：把圖形的邊、角照對稱軸配對（B↔D、B↔C）再加總；對稱點：在格子上暴力找「中點在軸上、連線和軸垂直」的點。
const { R } = require('../../math/grade.js').H;
const reg = n => Array.from({ length: n }, (_, k) => [Math.cos(2 * Math.PI * k / n + 0.3), Math.sin(2 * Math.PI * k / n + 0.3)]);
const SHAPES = {
  平行四邊形: [[0, 0], [5, 0], [7, 3], [2, 3]], 長方形: [[0, 0], [6, 0], [6, 3], [0, 3]], 菱形: [[0, 2], [3, 0], [6, 2], [3, 4]], 正方形: [[0, 0], [4, 0], [4, 4], [0, 4]],
  等腰梯形: [[1, 0], [4, 0], [5, 2], [0, 2]], 箏形: [[0, 0], [2, -1], [0, -5], [-2, -1]], 正三角形: reg(3), 正五邊形: reg(5), 正六邊形: reg(6), 正八邊形: reg(8),
  等腰三角形: [[0, 0], [4, 0], [2, 5]], 不等邊三角形: [[0, 0], [6, 0], [1, 3]], 直角梯形: [[0, 0], [3, 0], [5, 3], [0, 3]]
};
function axes(name) {
  const V = SHAPES[name], n = V.length, G = [V.reduce((s, p) => s + p[0], 0) / n, V.reduce((s, p) => s + p[1], 0) / n];
  const cand = V.concat(V.map((p, i) => [(p[0] + V[(i + 1) % n][0]) / 2, (p[1] + V[(i + 1) % n][1]) / 2]));
  const found = [];
  cand.forEach(c => {
    let ux = c[0] - G[0], uy = c[1] - G[1]; const L = Math.hypot(ux, uy); if (L < 1e-9) return; ux /= L; uy /= L;
    if (found.some(f => Math.abs(f[0] * uy - f[1] * ux) < 1e-6)) return;   // 同一條線
    const flip = p => { const dx = p[0] - G[0], dy = p[1] - G[1], t = dx * ux + dy * uy; return [G[0] + 2 * t * ux - dx, G[1] + 2 * t * uy - dy]; };
    if (V.every(p => { const q = flip(p); return V.some(w => Math.hypot(w[0] - q[0], w[1] - q[1]) < 1e-6); })) found.push([ux, uy]);
  });
  return found.length;
}
// 在格子上找對稱點：t 'x'＝鉛垂線 x＝c、'y'＝水平線 y＝c
function mirror(p, t, c, rg) {
  for (let x = -rg; x <= rg; x++) for (let y = -rg; y <= rg; y++) {
    const mid = t === 'x' ? (p[0] + x) / 2 : (p[1] + y) / 2, perp = t === 'x' ? y === p[1] : x === p[0];
    if (mid === c && perp && !(x === p[0] && y === p[1])) return [x, y];
  }
  return null;
}
const parseLine = s => { const m = /^([xy])＝(−?)(\d+)$/.exec(s); return m ? [m[1], (m[2] ? -1 : 1) * +m[3]] : null; };
module.exports = {
  axis: v => R(axes(v.name)),
  kax: (v, q) => {
    const cnt = q.ov.map(axes);
    if (v.kind === 'most') { const mx = Math.max(...cnt); return cnt.filter(c => c === mx).length === 1 ? q.ov[cnt.indexOf(mx)] : null; }
    const k = v.kind === 'not' ? 0 : v.kind, hit = q.ov.filter((s, i) => cnt[i] === k);
    return hit.length === 1 ? hit[0] : null;
  },
  prop: v => {
    if (v.kind === 0) { const side = { AB: v.a, BC: v.b }; side.AD = side.AB; side.CD = side.BC; return R(side.AB + side.BC + side.CD + side.AD); }   // 對摺 B↔D
    if (v.kind === 1) { const ang = { A: v.y, B: v.x }; ang.D = ang.B; let c = 360; ['A', 'B', 'D'].forEach(k => { c -= ang[k]; }); return R(c); }
    if (v.kind === 2) { const tri = [v.t, 90]; return R(180 - tri[0] - tri[1]); }   // △ABD：∠BAD、∠ADB＝90°
    if (v.kind === 3) { const half = v.m / 2; return R(v.mc ? half * 4 : half); }   // mc：已知 AM＝v.m 問 AA′
    const BD = v.d, DC = BD; return R(v.a * 2 + BD + DC);
  },
  draw: v => v.P.map(p => mirror(p, v.t, v.c, 8)),
  coord: v => mirror(v.p, v.t, v.c, 30).map(x => R(x)),
  axq: (v, q) => {
    const hit = q.ov.filter(s => { const L = parseLine(s); if (!L) return false; const [t, c] = L; return mirror(v.A, t, c, 30) && mirror(v.A, t, c, 30).join() === v.B.join(); });
    return hit.length === 1 ? hit[0] : null;
  }
};
