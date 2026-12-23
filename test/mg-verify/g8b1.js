/* 國二 八下 1-1 認識數列與等差數列：驗算。一項一項走、一個一個數，不用「首項＋公差×(n−1)」 */
const near = (a, b) => Math.abs(a - b) < 1e-9;
const at = (a, d, n) => { let x = a; for (let i = 1; i < n; i++) x += d; return x; };                       // 從第 1 項走到第 n 項
const find = (a, d, ok) => { let x = a, n = 1; while (!ok(x)) { x += d; if (++n > 5000) throw new Error('找不到'); } return n; };   // 第一個符合的是第幾項
const next = L => { if (L.every(x => near(x, L[0]))) return L[0]; return L[L.length - 1] + next(L.slice(1).map((x, i) => x - L[i])); };   // 差的差的差……一直到固定
// 圖形：真的把火柴棒、圓點、座位、地磚放上去數
const COUNT = {
  hex: n => { const S = new Set(); for (let i = 0; i < n; i++) { const p = [0, 1, 2, 3, 4, 5].map(k => [Math.sqrt(3) * i + Math.cos(Math.PI / 6 + k * Math.PI / 3), Math.sin(Math.PI / 6 + k * Math.PI / 3)]); p.forEach((a, k) => { const b = p[(k + 1) % 6]; S.add([(a[0] + b[0]).toFixed(3), (a[1] + b[1]).toFixed(3)].join().replace(/-0\.000/g, '0.000')); }); } return S.size; },
  cross: n => { let c = 0; for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) if (!x || !y) c++; return c; },
  table: n => { let c = 0; for (let x = 0; x < n; x++) { c += 4; if (x === 0) c++; if (x === n - 1) c++; } return c; },
  tile: n => { let c = 0; for (let x = 0; x < n + 2; x++) for (let y = 0; y < 3; y++) if (!(y === 1 && x > 0 && x <= n)) c++; return c; },
  tri: n => { const S = new Set(); for (let i = 0; i < n; i++) { const a = [i, i % 2], b = [i + 1, (i + 1) % 2], c = [i + 2, i % 2]; [[a, b], [b, c], [a, c]].forEach(e => S.add(e.map(String).sort().join('|'))); } return S.size; }
};
module.exports = {
  nxt: v => next(v.L),
  dd: v => { let d = -100; while (!near(v.L[0] + d, v.L[1])) d += 0.5; if (!v.L.slice(1).every((x, i) => near(v.L[i] + d, x))) throw new Error('不是等差'); return d; },
  isar: (v, q) => q.ov.filter(s => { const L = s.split(',').map(Number), ok = L.every((x, i) => i < 2 || near(2 * L[i - 1], L[i - 2] + x)); return v.not ? !ok : ok; }),
  an: v => at(v.a, v.d, v.n),
  rule: v => e => { const p = at(v.a, v.d, 5), q = at(v.a, v.d, 8); return p + (e.n - 5) * (q - p) / 3; },   // 過第 5 項、第 8 項的直線
  fig: v => COUNT[v.k](v.n),
  idx: v => find(v.a, v.d, x => x === v.X),
  mid: v => { if ('m' in v) { let b = -500; while (b - v.m !== v.m - v.a) b++; return b; } let x = -500; while (x - v.a !== v.b - x) x++; return x; },
  mis: v => { const d = v.L[2] - v.L[1]; if (v.w !== d) return '①'; let k = 0; for (let x = 1; x < v.n; x++) k++; if (v.m !== k) return '②'; return v.y !== at(v.L[0], d, v.n) ? '③' : '都對'; },
  cnt: v => { let n = 0; for (let x = v.lo; x <= v.hi; x++) if (x % v.k === v.c) n++; return n; },
  first: v => find(v.a, v.d, x => v.s > 0 ? x > v.T : x < v.T),
  cmp: v => { let [a, p] = v.A, [b, q] = v.B, n = 1; if (v.k) { a = at(a, p, v.k); b = at(b, q, v.k); return a > b ? '甲大 ' + (a - b) : '乙大 ' + (b - a); } while (b <= a) { a += p; b += q; n++; } return n; },
  wSeat: v => at(v.a, v.d, v.n),
  wSave: v => find(v.a, v.d, x => x === v.X),
  wTree: v => v.ask === 'n' ? find(v.a, v.d, x => x === v.y) : at(v.a, v.d, v.n),
  wMatch: v => { let n = 1; while (COUNT.tri(n) < v.X) n++; if (COUNT.tri(n) !== v.X) throw new Error('沒有剛好用完'); return n; },
  wDown: v => find(v.a, -v.d, x => x < v.T),
  'g8b1-L1q1': v => at(v.a, v.d, v.n),
  'g8b1-L1q2': v => find(v.a, v.d, x => x === v.X),
  'g8b1-L1q3': v => { let n = v.have; while (at(v.a, v.d, n + 1) * v.s + v.c <= v.W) n++; return n - v.have; }
};
