/* 國三 九上 1-1 連比：驗算。不用最小公倍數、不用份數公式：先給一個量（例如 1），其他的用小數一步一步推，或一個一個試 */
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const chain = ([p, q, r, s]) => { const m = 1, a = m * p / q, c = m * s / r; return [a, m, c]; };   // 中間的量當 1
const scale = (a, T, f) => { let k = T / f(a); return a.map(x => x * k); };                          // 先隨便一組，再整組放大到合條件
const sum = a => a.reduce((x, y) => x + y, 0);
const parse = s => String(s).split('：').map(Number), same = (a, b) => a.every((x, i) => near(x * b[0], b[i] * a[0]));
module.exports = {
  simp: v => v.b,
  join: v => { const [a, b, c, d] = v.q; return v.t === 2 ? [1, b / a, d / c] : v.t === 1 ? [a / b, 1, c / d] : [a / b, 1, d / c]; },
  val: v => { const w = v.a.map(x => x * (v.g / v.a[v.n])); return w.filter((x, i) => i !== v.n); },
  kp: (v, q) => q.ov.filter(s => {
    if (v.g) return same(parse(s), v.g);
    const E = { x: v.a[0] * 1.7, y: v.a[1] * 1.7, z: v.a[2] * 1.7 };   // 隨便一組合條件的 x、y、z 代進去，等號要成立
    const val = t => { let m; if ((m = /^\[\[([xyz])\/(\d+)\]\]$/.exec(t))) return E[m[1]] / m[2]; if ((m = /^(\d+)([xyz])$/.exec(t))) return m[1] * E[m[2]]; m = /^([xyz])＋(\d+)$/.exec(t); return E[m[1]] + +m[2]; };
    const a = s.split('＝').map(val); return near(a[0], a[1]) && near(a[1], a[2]); }),
  joinn: v => { const w = {}, [p, q, r, s] = v.q; w[v.N[1]] = 1; w[v.N[0]] = p / q; w[v.N[2]] = s / r; return ['a', 'b', 'c'].map(k => w[k]); },
  eq: v => { for (let k = 1; k < 200; k++) { const x = v.a.map(t => t * k); if (v.c[0] * x[0] + v.c[1] * x[1] + v.c[2] * x[2] === v.T) return x[v.n]; } },
  sh: v => scale(chain(v.q), v.T, sum)[v.n],
  fr: v => v.q.map(([n, d]) => n / d),
  mis: v => {
    if (v.i === 0) { const [p, q, r, s] = v.o, [A, B, C] = v.s; if (!near(A[0] / A[1], p / q)) return 0; if (!near(B[0] / B[1], r / s)) return 1; return near(C[0] / C[1], p / q) && near(C[1] / C[2], r / s) ? 3 : 2; }
    const x = scale(v.a, v.T, sum); return v.s[0] !== sum(v.a) ? 0 : !near(v.s[1] * v.a[0], x[0]) ? 1 : near(v.s[2], x[2]) ? 3 : 2;
  },
  rec: v => { if (v.two) { const [a, b, c, d] = v.c, y = 1; return [b * y / a, y, c * y / d]; } return v.c.map(c => 1 / c); },
  expr: v => { if (v.i === 0) { const [x, y, z] = v.a; return [x + y, y + z, z + x]; } if (v.i === 1) return v.a.map((x, i) => x * v.m[i]);
    for (let x = 1; x < 20; x++) for (let y = 1; y < 20; y++) for (let z = 1; z < 20; z++) if (x + y === v.A[0] && y + z === v.A[1] && z + x === v.A[2]) return [x, y, z]; },
  tot: v => sum(scale(chain(v.q), v.d, a => a[2] - a[0])),
  tf: (v, q) => q.ov.filter(k => [0.6, 1, 2.3].every(m => { const [x, y, z] = v.a.map(t => t * m); return { sum: near(x + y, z), fix: near(x, v.a[0]) && near(z, v.a[2]), add: same([x + 1, y + 1, z + 1], v.a), mul: near(v.a[0] * x, v.a[1] * y), dbl: same([2 * x, y, z], v.a) }[k]; })),
  wDrink: v => v.a[2] / v.a[1] * v.g,
  wTri: v => Math.max(...scale(v.a, 180, sum)),
  wMoney: v => scale(chain(v.o), v.T, sum)[v.n],
  wMix: v => scale(v.a, v.T, sum)[v.n],
  wPens: v => v.a.map(n => 100 / n),   // 都花 100 元
  wRope: v => sum(scale(chain(v.o), v.d, a => a[2] - a[0])),
  'g9a1-L1q1': v => chain(v.o),
  'g9a1-L1q2': v => scale(chain(v.o), v.T, sum)[1],
  'g9a1-L1q3': v => { const c = chain(v.o), t = sum(c); let best = 0; for (let T = 50; T <= 10000; T += 50) if (c.every((x, i) => x / t * T <= v.h[i] + 1e-6)) best = T; return best; }
};
