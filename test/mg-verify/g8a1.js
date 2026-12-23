/* 國二 八上 1-1 乘法公式：驗算。多項式把 x、y 代成數字直接乘，數字題直接乘出來，面積題一格一格數（都不用乘法公式） */
const cells = (n, ok) => { let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (ok(i, j)) c++; return c; };   // n×n 方格紙，數符合的格子
const tiles = v => cells(v.p + v.q, (i, j) => (i < v.p) !== (j < v.p));   // 邊上先放 p 段 x、再放 q 段 y，一段 x 一段 y 的就是乙
module.exports = {
  dis: v => e => (v.p * e.x + v.a) * (e.y + v.b),
  sqp: (v, q) => e => { const t = /y/.test(q.a[0]) ? e.y : e.x; return (t + v.a) * (t + v.a); },
  sqm: (v, q) => e => { const t = /y/.test(q.a[0]) ? e.y : e.x; return (t - v.a) * (t - v.a); },
  dif: v => e => v.s * (e.x + v.a) * (e.x - v.a),
  fml: v => {   // 先確定寫開的式子算出來真的一樣，再看它的樣子
    if (require('../mg-check.js').num(v.s) !== v.p * v.q) return 'bad';
    const m = /^\d+²([＋−])(2×\d+×\d+＋)?\d+²$/.exec(v.s); return !m ? 'dis' : m[2] ? (m[1] === '＋' ? 'sqp' : 'sqm') : m[1] === '−' ? 'dif' : 'bad'; },
  near: v => v.N * v.N,
  prod: v => v.p * v.q,
  coef: (v, q) => e => { const t = v.p * e.x + v.q * (/y/.test(q.a[0]) ? e.y : 1); return t * t; },
  mid: v => { if (v.m) { for (let k = 1; k < 200; k++) if ((3 + k) * (3 + k) === 9 + 3 * v.m + v.c) return k; return NaN; } return (v.p + v.q) * (v.p + v.q) - v.p * v.p - v.q * v.q; },   // x＝1 代進去，扣掉頭尾
  mis: v => e => (v.L[0] * e.x + v.L[1]) * (v.L[2] * e.x + v.L[3]),
  comb: v => e => { const x = e.x, s = t => t * t; return [s(x + v.a) - (x + v.b) * (x - v.b), s(x + v.a) + s(x - v.b), s(x - v.a) - (x + v.b) * (x - v.b), s(x + v.a) - s(x - v.b)][v.i]; },
  val: v => v.i === 2 ? (v.a - v.b) * (v.a - v.b) : v.a * v.a + v.b * v.b,   // 直接用 a、b 算
  cmp: v => v.i ? e => (e.x + v.a) * (e.x - v.a) - e.x * e.x : e => (e.x + v.a) * (e.x + v.a) - (e.x * e.x + v.a * v.a),
  wBig: v => e => (e.x + v.a) * (e.x + v.a),
  wPath: v => cells(v.N + 2 * v.w, (i, j) => Math.min(i, j) < v.w || Math.max(i, j) >= v.N + v.w),
  wCut: v => cells(v.A, (i, j) => !(i < v.b && j < v.b)),
  wDiff: v => { for (let x = 1; x < 500; x++) if ((x + v.d) * (x + v.d) - x * x === v.S) return v.i ? x + v.d : x; return NaN; },
  'g8a1-L1q1': () => e => (e.x + e.y) * (e.x + e.y),
  'g8a1-L1q2': tiles,
  'g8a1-L1q3': tiles
};
