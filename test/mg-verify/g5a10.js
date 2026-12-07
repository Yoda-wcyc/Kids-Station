// 五上 單元十 柱體、錐體和球：驗算（跟出題用不同算法：用整數座標真的蓋出 n 角柱／角錐的頂點、面清單再數面邊頂點、用法向量判平行垂直；正方體展開圖一格一格「滾」成正方體；看圖題從 SVG 數線段端點、多邊形；球用逐步相加、一顆一顆排）
const { R, add, sub, mul, div, cmp, eq, fromDec } = require('../../math/grade.js').H;
const ZH = '零一二三四五六七八九十';
// 蓋立體：底面頂點放在拋物線 (3i, 3i²) 上（一定是凸多邊形）；角柱頂面抬高 7，角錐尖頂在前三點重心正上方
function build(f, n) {
  const V = [], Fs = [];
  for (let i = 0; i < n; i++) V.push([3 * i, 3 * i * i, 0]);
  const base = [...Array(n).keys()];
  if (f === 'p') {
    for (let i = 0; i < n; i++) V.push([3 * i, 3 * i * i, 7]);
    Fs.push({ k: 'base', v: base }, { k: 'base', v: base.map(i => i + n).reverse() });
    for (let i = 0; i < n; i++) Fs.push({ k: 'side', v: [i, (i + 1) % n, n + (i + 1) % n, n + i] });
  } else {
    V.push([3, 5, 9]);
    Fs.push({ k: 'base', v: base });
    for (let i = 0; i < n; i++) Fs.push({ k: 'side', v: [i, (i + 1) % n, n] });
  }
  return { V, Fs };
}
const vsub = (a, b) => a.map((x, i) => x - b[i]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const normal = (S, fc) => { const [a, b, c] = fc.v.map(i => S.V[i]); return cross(vsub(b, a), vsub(c, a)); };
function edges(S) { const e = new Set(); S.Fs.forEach(fc => fc.v.forEach((x, i) => { const y = fc.v[(i + 1) % fc.v.length]; e.add(Math.min(x, y) + '-' + Math.max(x, y)); })); return e.size; }
const count = (f, n) => { const S = build(f, n); return { F: S.Fs.length, E: edges(S), V: S.V.length }; };
// 一個面的形狀：數頂點；四邊形再檢查四個角都是直角
function shape(S, fc) {
  const k = fc.v.length;
  if (k === 4 && fc.v.every((x, i) => dot(vsub(S.V[fc.v[(i + 1) % 4]], S.V[x]), vsub(S.V[fc.v[(i + 3) % 4]], S.V[x])) === 0)) return '長方形';
  return k === 3 ? '三角形' : ZH[k] + '邊形';
}
const sname = (f, n) => (f === 'p' ? ZH[n] + '角柱' : ZH[n] + '角錐');
// 展開圖滾成正方體：每格記 (法向量, 往右方向, 往下方向)；回每格的法向量字串，摺不成（兩格同一面）回 null
function fold(cells) {
  const at = new Map(cells.map((c, i) => [c[0] + ',' + c[1], i])), st = new Array(cells.length);
  st[0] = { n: [0, 0, -1], u: [1, 0, 0], v: [0, 1, 0] };
  const neg = a => a.map(x => -x), todo = [0];
  while (todo.length) {
    const i = todo.shift(), [r, c] = cells[i], s = st[i];
    [[0, 1, t => ({ n: t.u, u: neg(t.n), v: t.v })], [0, -1, t => ({ n: neg(t.u), u: t.n, v: t.v })], [1, 0, t => ({ n: t.v, u: t.u, v: neg(t.n) })], [-1, 0, t => ({ n: neg(t.v), u: t.u, v: t.n })]].forEach(([dr, dc, roll]) => {
      const j = at.get((r + dr) + ',' + (c + dc));
      if (j != null && !st[j]) { st[j] = roll(s); todo.push(j); }
    });
  }
  const ns = st.map(s => s.n.join(','));
  return new Set(ns).size === 6 ? ns : null;
}
const unkey = s => s.split(';').map(x => x.split(',').map(Number));
// SVG 裡的線段端點、多邊形頂點數
const lines = svg => [...svg.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)].map(m => [m[1] + ',' + m[2], m[3] + ',' + m[4]]);
const polys = svg => [...svg.matchAll(/<polygon points="([^"]+)" fill="[^"]*" stroke="#/g)].map(m => m[1].trim().split(/\s+/).length);
module.exports = {
  // 從立體圖數：有圓＝球、有完整橢圓＝圓柱、只有半橢圓＝圓錐；其他數線段（邊）和端點（頂點），邊×2＝頂點×3 而且頂點 ≥ 6 是角柱
  name: (v, q) => {
    const s = q.svg;
    if (/<circle/.test(s)) return '球';
    if (/<ellipse/.test(s)) return '圓柱';
    if (/<path/.test(s)) return '圓錐';
    const L = lines(s), E = L.length, V = new Set(L.flat()).size;
    return E * 2 === V * 3 && V >= 6 ? sname('p', V / 2) : sname('y', E / 2);
  },
  elem: v => {
    if (v.f === 'c' || v.f === 'k') return '圓形';
    const S = build(v.f, v.n), fc = S.Fs.find(x => x.k === v.part);
    return shape(S, fc);
  },
  faces: v => count(v.f, v.n).F,
  // 名字最後一個字是「柱」或長方體、正方體 → 柱體；最後是「錐」→ 錐體
  kind: v => v.cand.filter(x => (/柱$/.test(x) || x === '長方體' || x === '正方體' ? '柱' : /錐$/.test(x) ? '錐' : '') === v.want),
  ball: v => {
    if (v.m === 0) return add(v.x, v.x);
    for (let t = 1; t < 1000; t++) { const h = R(t, 2); if (eq(add(h, h), v.x)) return h; }
  },
  edges: v => count(v.f, v.n).E,
  verts: v => count(v.f, v.n).V,
  para: v => { const ns = fold(v.cells), i = v.cells.findIndex(c => c[2] === v.ask), o = ns[i].split(',').map(x => -x).join(','); return v.cells[ns.findIndex(x => x.split(',').map(Number).join(',') === o.split(',').map(Number).join(','))][2]; },
  perp: v => { const ns = fold(v.cells).map(x => x.split(',').map(Number)), i = v.cells.findIndex(c => c[2] === v.ask); return v.cells.filter((c, j) => dot(ns[i], ns[j]) === 0).map(c => c[2]); },
  // 從展開圖數：有圓＋長方形＝圓柱、有扇形＝圓錐；多邊形裡四邊形 ≥ 3 個＝角柱（面數−2）、不然＝角錐（面數−1）
  netname: (v, q) => {
    const s = q.svg, P = polys(s), C = (s.match(/<circle/g) || []).length;
    if (/<path/.test(s)) return '圓錐';
    if (C === 2) return '圓柱';
    return P.filter(k => k === 4).length >= 3 ? sname('p', P.length - 2) : sname('y', P.length - 1);
  },
  ballw: v => {
    if (v.m === 0) { for (let t = 1; t < 1000; t++) { const r = R(t, 2); let len = R(0); for (let i = 0; i < v.k; i++) len = add(len, add(r, r)); if (eq(len, v.L)) return r; } }
    if (v.m === 1) { let h = 0; for (let i = 0; i < v.k; i++) h += v.r + v.r; return h; }
    const fit = len => { let used = 0, c = 0; while (used + v.r + v.r <= len) { used += v.r + v.r; c++; } return c; };
    let tot = 0; for (let i = 0; i < fit(v.B); i++) tot += fit(v.A); return tot;
  },
  // 從 3 往上一個一個蓋，看哪一個的數量剛好對上
  back: v => { for (let n = 3; n < 50; n++) if (count(v.f, n)[v.p] === v.tot) return n; },
  net: v => v.cands.find(s => (fold(unkey(s)) !== null) === v.good),
  prop: v => v.st.filter(s => {
    const S = build(s.f, s.n);
    if (s.t === 'num') return count(s.f, s.n)[s.p] === s.val;
    if (s.t === 'shape') return S.Fs.filter(x => x.k === 'side').every(x => shape(S, x) === s.sh);
    const b0 = normal(S, S.Fs[0]), others = s.a === 'base' ? S.Fs.filter((x, i) => x.k === 'base' && i > 0) : S.Fs.filter(x => x.k === 'side');
    return others.every(x => { const m = normal(S, x); return s.rel === 'par' ? cross(b0, m).every(z => z === 0) : dot(b0, m) === 0; });
  }).map(s => s.s),
  // 6 個面各用法向量＋兩邊長記下來，跟參考面的法向量內積＝0 的才算，面積用一格一格數
  area: v => {
    const { l, w, h } = v, fs = [[[0, 0, 1], l, w], [[0, 0, -1], l, w], [[0, -1, 0], l, h], [[0, 1, 0], l, h], [[1, 0, 0], w, h], [[-1, 0, 0], w, h]];
    const ref = { bottom: [0, 0, -1], front: [0, -1, 0], right: [1, 0, 0] }[v.ref];
    let t = 0; fs.filter(x => dot(x[0], ref) === 0).forEach(x => { for (let i = 0; i < x[1]; i++) for (let j = 0; j < x[2]; j++) t++; }); return t;
  }
};
