// 五上 單元九 面積：驗算（跟出題用不同算法：平行四邊形、梯形沿對角線切成兩個三角形，三角形用頂點座標外積（鞋帶公式）算；複合圖形、生活題把整個多邊形的頂點列出來跑鞋帶公式；方格紙用皮克定理一個格點一個格點數；反推題從小到大一個一個試；式子題代兩組大數字進去比；找高題檢查線段是不是垂直、從頂點出發、碰到底）
const { R, add, sub, mul, div, cmp, eq, fromDec } = require('../../math/grade.js').H;
// 多邊形面積×2（鞋帶公式，頂點整數 → 整數）
const shoe2 = ps => Math.abs(ps.reduce((t, p, i) => { const q = ps[(i + 1) % ps.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0));
const tri2 = (a, b, c) => shoe2([a, b, c]);
const half = d => R(d, 2);
// 用頂點畫出三種圖形（錯開量隨便取，面積不受影響）
const poly = {
  tri: (b, h, p = 1) => [[0, 0], [b, 0], [p, h]],
  para: (b, h, s = 2) => [[0, 0], [b, 0], [b + s, h], [s, h]],
  trap: (a, c, h, s = 1) => [[0, 0], [c, 0], [s + a, h], [s, h]]
};
// 梯形、平行四邊形切成兩個三角形加起來
const split2 = ps => tri2(ps[0], ps[1], ps[2]) + tri2(ps[0], ps[2], ps[3]);
// 式子求值（全形符號換成 JS）
const ev = (s, env) => Function(...Object.keys(env), 'return ' + s.replace(/＋/g, '+').replace(/－/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))(...Object.values(env));
const ENVS = [[101, 103, 107], [109, 113, 127]];
// 在 q.ov 裡找「兩組代入都等於 f(env)」的選項，要剛好一個
function pickExpr(q, letters, areaOf) {
  const hit = q.ov.filter(o => ENVS.every(vals => { const env = {}; letters.forEach((L, i) => { env[L] = vals[i]; }); return Math.abs(ev(o, env) - areaOf(env)) < 1e-6; }));
  return hit.length === 1 ? hit[0] : null;
}
// 皮克定理：面積＝內部格點＋邊上格點÷2－1（一個一個格點檢查）
function pick(ps) {
  const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]); let I = 0, B = 0;
  const onSeg = (x, y, a, b) => (b[0] - a[0]) * (y - a[1]) === (b[1] - a[1]) * (x - a[0]) && x >= Math.min(a[0], b[0]) && x <= Math.max(a[0], b[0]) && y >= Math.min(a[1], b[1]) && y <= Math.max(a[1], b[1]);
  for (let x = Math.min(...xs); x <= Math.max(...xs); x++) for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    if (ps.some((a, i) => onSeg(x, y, a, ps[(i + 1) % ps.length]))) { B++; continue; }
    let inside = false;   // 往右射線數交點
    ps.forEach((a, i) => { const b = ps[(i + 1) % ps.length]; if ((a[1] > y) !== (b[1] > y) && x < a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) inside = !inside; });
    if (inside) I++;
  }
  return R(2 * I + B - 2, 2);
}
// 從 1 開始一個一個試（以 0.5 為一步）：f(x) 的面積×2 等於目標
function search(target2, f2) { for (let j = 1; j <= 4000; j++) { const x = R(j, 2); if (eq(f2(x), target2)) return x; } return null; }
const sq = (x, y) => x * x + y * y;

module.exports = {
  para: v => (sq(v.s, v.h) === v.c * v.c ? half(split2(poly.para(v.b, v.h, v.s))) : null),
  tri: v => {
    const side = v.side === 'L' ? sq(v.p, v.h) : sq(v.p - v.b, v.h);
    return side === v.c * v.c ? half(tri2([0, 0], [v.b, 0], [v.p, v.h])) : null;
  },
  trap: v => (v.c == null || sq(v.s || (v.B - v.A), v.h) === v.c * v.c ? half(split2(poly.trap(v.A, v.B, v.h, v.s))) : null),
  formula: (v, q) => {
    const L = [v.A, v.B, v.h];
    const area = (kind, e) => kind === 'trap' ? split2(poly.trap(e[v.A], e[v.B], e[v.h])) / 2 : kind === 'tri' ? tri2(...poly.tri(e[v.A], e[v.h])) / 2 : kind === 'para' ? split2(poly.para(e[v.A], e[v.h])) / 2 : e[v.A] * e[v.A];
    if (v.m !== 'name') return pickExpr(q, L, e => area(v.m, e));
    const K = { '梯形': 'trap', '三角形': 'tri', '平行四邊形': 'para', '正方形': 'sq' };
    const hit = q.ov.filter(name => ENVS.every(vals => { const e = {}; L.forEach((x, i) => { e[x] = vals[i]; }); return Math.abs(ev(v.f, e) - area(K[name], e)) < 1e-6; }));
    return hit.length === 1 ? hit[0] : null;
  },
  pickh: v => {
    const ok = v.segs.filter(g => {
      if (Math.abs(g.x1 - g.x2) > 1e-9) return false;   // 底是水平的 → 高要是鉛直線
      const ys = [g.y1, g.y2].sort((a, b) => a - b);
      if (Math.abs(ys[0]) > 1e-9 || Math.abs(ys[1] - v.h) > 1e-9) return false;   // 從底（或延長線）一直到對面
      return !v.apex || Math.abs(g.x1 - v.apex[0]) < 1e-9;   // 三角形還要通過頂點
    });
    return ok.length === 1 ? ok[0].lab : null;
  },
  back: v => {
    const tri = v.m[0] === 't', t2 = R(2 * v.a);
    // 面積×2：三角形＝底×高、平行四邊形＝2×底×高（底、高誰未知都一樣）
    return search(t2, x => (tri ? mul(x, v.o) : mul(mul(x, v.o), 2)));
  },
  same: v => {
    const area2 = x => x.s === 'trap' ? split2(poly.trap(x.a, x.b, x.h)) : x.s === 'tri' ? tri2(...poly.tri(x.b, x.h)) : split2(poly.para(x.b, x.h));
    const T = area2(v.T); return v.cand.filter(c => area2(c) === T);
  },
  grid: v => pick(v.pts),
  expr: (v, q) => {
    const sub1 = (x, e) => (typeof x === 'number' ? x : e[v.L]);
    return pickExpr(q, [v.L], e => {
      const A = sub1(v.A, e), h = sub1(v.h, e);
      return v.m === 'trap' ? split2(poly.trap(A, sub1(v.B, e), h)) / 2 : v.m === 'tri' ? tri2(...poly.tri(A, h)) / 2 : split2(poly.para(A, h)) / 2;
    });
  },
  field: v => {
    let c = 0; const toCm = m => { c = 0; for (let i = 0; i < m; i++) c += 100; return c; };   // 1 公尺一段一段加 100 公分
    if (v.m === 'tri') return half(tri2(...poly.tri(toCm(v.bm), v.hc, 7)));
    if (v.m === 'para') return half(split2(poly.para(toCm(v.bm), v.hc, 7)));
    return half(split2(poly.trap(v.ac, v.bc, toCm(v.hm), 3)));
  },
  backt: v => {
    const t2 = R(2 * v.S);
    if (v.m === 'b') return search(t2, x => R(split2(poly.trap(v.a * 2, mul(x, 2)[0], v.h * 2)), 4));   // 全部放大 2 倍讓頂點是整數，面積×2 再 ÷4
    if (v.m === 'h') return search(t2, x => R(split2(poly.trap(v.a * 2, v.b * 2, mul(x, 2)[0])), 4));
    return search(t2, x => R(split2(poly.trap(mul(x, 2)[0], v.b * 2, v.h * 2)), 4));
  },
  comp: v => {
    if (v.m === 'notch') return half(shoe2([[0, 0], [v.u, 0], [v.u + v.q, v.g], [v.u + v.t, 0], [v.L, 0], [v.L, v.H], [0, v.H]]));
    if (v.m === 'house') return half(shoe2([[0, 0], [v.L, 0], [v.L, v.H], [v.q, v.H + v.g], [0, v.H]]));
    return half(shoe2([[0, 0], [v.T, 0], [v.T, v.t], [v.L, v.H], [0, v.H]]));
  },
  life: v => {
    if (v.m === 'flower') return mul(half(split2(poly.trap(v.A, v.B, v.h, v.s))), v.k);
    if (v.m === 'path') return half(shoe2([[0, 0], [v.L, 0], [v.L, v.H], [0, v.H]]) - split2([[v.u, 0], [v.u + v.w, 0], [v.u + v.w + v.sl, v.H], [v.u + v.sl, v.H]]));
    if (v.m === 'flag') { let t = R(0); for (let i = 0; i < v.n; i++) t = add(t, half(tri2(...poly.tri(v.b, v.h, 3)))); return t; }
    return sub(half(shoe2([[0, 0], [v.L, 0], [v.L, v.H], [v.q, v.H + v.g], [0, v.H]])), half(shoe2([[v.dx, 0], [v.dx + v.dw, 0], [v.dx + v.dw, 2], [v.dx, 2]])));
  },
  scale: v => {
    if (v.m === 'x') {
      const f = (b, h) => (v.tri ? tri2(...poly.tri(b, h)) : split2(poly.para(b, h)));
      return R(f(v.b * v.mb, v.h * v.mh), f(v.b, v.h));
    }
    if (v.m === 'tri') { const goal = R(split2(poly.para(v.b, v.h))); return search(goal, x => R(tri2([0, 0], [v.b * 2, 0], [1, mul(x, 2)[0]]), 4)); }
    const goal = R(split2(poly.trap(v.a, v.c, v.h)));
    return search(goal, x => R(split2(poly.para(mul(x, 2)[0], v.h * 2)), 4));
  }
};
