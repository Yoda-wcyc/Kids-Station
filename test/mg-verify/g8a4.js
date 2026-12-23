/* 國二 八上 2-1 二次方根的意義：驗算（浮點數或一個一個試，不用題目檔的平方數） */
const s = Math.sqrt;
const val = x => { const m = /^(−?)(√?)([\d.]+)$/.exec(x); return (m[1] ? -1 : 1) * (m[2] ? s(+m[3]) : +m[3]); };   // '−√40' → 數字
const find = (ok, a = -500, b = 500) => { const r = []; for (let x = a; x <= b; x++) if (ok(x)) r.push(x); if (r.length !== 1) throw new Error('整數解有 ' + r.length + ' 個'); return r[0]; };
const near = (a, b) => Math.abs(a - b) < 1e-9;
const count = ok => { let n = 0; for (let i = 1; i <= 1000; i++) if (ok(i)) n++; return n; };
module.exports = {
  root: v => { const x = s(v.n[0] / v.n[1]); return [-x, x]; },
  sym: v => v.s * s(v.n),
  sq: v => { const x = s(v.a); return [x * x, (-x) * (-x), -(x * x), s(v.a * v.a)][v.i]; },
  has: (v, q) => q.ov.filter(x => { const m = /^(\(?)(−?)([\d./]+)\)?(²?)$/.exec(x); let n = m[3].split('/').reduce((a, b) => a / b); if (m[1]) n = -n; if (m[4]) n = n * n; if (m[2] && !m[1]) n = -n; return !Number.isNaN(s(n)); }),   // 先算出值，再看 Math.sqrt 算不算得出來
  frac: v => s(v.n / v.d),
  betw: v => { const x = v.s * s(v.n) + v.c, a = Math.floor(x); return [a, a + 1]; },
  cmp: (v, q) => { const m = Math[v.big ? 'max' : 'min'](...q.ov.map(val)); return q.ov.filter(x => val(x) === m); },
  inv: v => find(a => a + v.b >= 0 && near(s(a + v.b) + v.c, v.k)),
  neg: v => v.s * s((-v.a) ** 2) - v.b,
  appr: v => Number(s(v.n).toFixed(1)),
  eq: v => find(x => { const n = v.a * x + v.b; return n > 0 && near(s(n), v.k); }),
  cnt: v => v.i === 0 ? count(n => Math.floor(s(n)) === v.k) : v.i === 1 ? count(n => s(n) > v.k && s(n) < v.k + 1) : count(n => s(n) < v.k + 1),
  two: v => { const f = a => [a + v.q, v.p * a + v.s], a = find(x => { const [m, n] = f(x); return m !== n && m * m === n * n; }); return v.i ? f(a)[0] ** 2 : a; },   // 平方一樣、本身不一樣
  tf: (v, q) => q.ov.filter(x => {
    const m = /^([−√]?)(\d+) (的平方根是|的平方根只有|等於) ([±−]?)(\d+)$/.exec(x), n = m[1] === '√' ? s(+m[2]) : m[1] ? -m[2] : +m[2], say = m[4] === '±' ? [-m[5], +m[5]] : [m[4] ? -m[5] : +m[5]];
    const real = m[3] === '等於' ? [n] : n < 0 ? [] : [-s(n), s(n)]; return real.length === say.length && real.every((y, i) => near(y, say[i])); }),
  wSide: v => s(v.n),
  wEdge: (v, q) => { const g = q.ov.map(x => Math.abs((x[0] / x[1] || x) - s(v.n))), m = Math.min(...g); return q.ov.filter((x, i) => g[i] === m); },
  wTile: (v, q) => { const all = v.n * v.s * v.s; return s(all); },   // 用總面積開根號
  wFence: v => { let k = 0; while (k * k < v.n) k++; return k + k + k + k; },
  wGrow: v => s(v.B) - s(v.A),
  wPile: v => { let n = v.n, odd = 1; while (n >= odd) { n -= odd; odd += 2; } return n; },   // 一圈一圈排：1＋3＋5＋…
  'g8a4-L1q1': v => s(v.S),
  'g8a4-L1q2': v => s(v.s),
  'g8a4-L1q3': v => { let k = 0; while ((k + 1) ** 2 <= v.n) k++; return s(k * k * v.s); }
};
