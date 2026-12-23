/* 國二 八上 1-3 多項式的乘除：驗算。乘法把 x 代成數字直接乘；除法代幾個 x 進去，看「除式×商式＋餘式」等不等於被除式，商式、餘式用解方程式反推（不做長除法） */
const P = (p, x) => p.reduce((s, c) => s * x + c, 0);   // [a, b, c] 代 x
// 除以一次式 px＋q：x＝−q/p 時除式是 0，被除式的值就是餘式；其他的 x 用 (被除式−餘式)÷除式 算商式的值
const lin = (N, p) => { const t = P(N, -p[1] / p[0]); return [e => (P(N, e.x) - t) / P(p, e.x), t]; };
const num = (s, x) => require('../mg-check.js').num(s, { x }), near = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a));
const frac = a => Array.isArray(a) ? a[0] / a[1] : a;
module.exports = {
  mono: v => e => frac(v.a) * v.b * Math.pow(e.x, v.p),
  mp: v => e => v.k * e.x * P(v.q, e.x),
  dm: v => e => v.n * Math.pow(e.x, v.pn) / (v.m * Math.pow(e.x, v.pd)),
  dp: v => e => P(v.N, e.x) / (v.k * e.x),
  cnt: (v, q) => q.ov.filter(o => { const need = []; for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) if (a + b === v.t) need.push(a + ',' + b); return o.p.map(String).sort().join() === need.sort().join(); }),   // 列出 6 個乘積，挑次方對的
  bi: v => e => P(v.p, e.x) * P(v.q, e.x),
  tri: v => e => P(v.p, e.x) * P(v.q, e.x),
  div: v => lin(v.N, v.p),
  dq: v => { const k = P(v.N, 1e8) / P(v.d, 1e8), m = Math.round(k); return [m, e => P(v.N, e.x) - m * P(v.d, e.x)]; },   // x 很大時，兩個二次式的比就是商
  chk: (v, q) => q.ov.filter(o => [1.7, -2.3, 4.1].every(x => v.w === 2 ? near(P(v.p, x) * P(o.q, x) + o.t, P(v.N, x)) : v.w === 1 ? near(num(o, x) / P(v.p, x), v.m * x) : near(num(o, x) + v.m * x * P(v.p, x), P(v.N, x)))),
  inv: v => v.p ? e => P(v.p, e.x) * P(v.q, e.x) + v.t : e => (P(v.N, e.x) - v.t) / P(v.q, e.x),
  rem: v => { for (let k = -300; k <= 300; k++) if (near(lin(v.N.map(c => c === null ? k : c), v.p)[1], v.t)) return k; return NaN; },   // k 一個一個試
  area: v => e => { const x = e.x, w = P(v.p, x), h = P(v.q, x), a = v.i === 2 ? v.c : x, b = v.i ? v.c : x; return (w - a) * h + a * (h - b); },   // 切成兩個長方形再加
  wSide: v => v.N ? e => P(v.N, e.x) / (v.k * e.x) : e => v.k * e.x * P(v.q, e.x),
  wShare: v => lin(v.N, v.p),
  wFloor: v => e => P(v.p, e.x) * P(v.q, e.x) + (v.b ? e.x * (e.x + v.b) : 0),
  wBase: v => e => { const x = e.x, all = v.L * v.W, base = all - 2 * x * v.L - 2 * x * v.W + 4 * x * x; return v.i ? base * x : base; },   // 整張扣掉四條邊，角落扣了兩次再補回來
  'g8a3-L1q1': () => e => 2 * e.x * e.x,
  'g8a3-L1q2': () => e => (32 * e.x * e.x + 60 * e.x + 18) / (4 * e.x + 6),
  'g8a3-L1q3': v => (4 * v.x + 6) * (8 * v.x + 3) - v.n * (2 * v.x) * v.x
};
