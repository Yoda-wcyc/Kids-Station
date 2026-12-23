/* 國二 八上 1-2 多項式的加減：驗算。把題目的字串代數字算出值，再從值反推次數和係數；未知數一個一個試（不用引擎的合併同類項） */
const num = (s, x, a) => require('../mg-check.js').num(s, { x, a });
const P = (p, x) => p[0] * x * x + p[1] * x + p[2];
const co = (s, a) => { const f = x => num(s, x, a), c = f(0); return [c, (f(1) - f(-1)) / 2, (f(1) + f(-1)) / 2 - c]; };   // 二次以內：[常數, x 項, x² 項]
const near = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a));
module.exports = {
  // 多項式在等距的點上，差分做 6 次一定是 0（這裡最高 3 次）；點跨過正負，|x| 也躲不掉
  ispoly: (v, q) => q.ov.filter(s => { let y = Array.from({ length: 10 }, (_, i) => num(s, i - 4.5)); for (let k = 0; k < 6; k++) y = y.slice(1).map((b, i) => b - y[i]); return y.every(z => Math.abs(z) < 1e-6); }),
  deg: v => Math.round(Math.log10(Math.abs(num(v.s, 1e6))) / 6),   // x 很大時，值大約是 x 的「次數」次方
  coef: v => co(v.s)[v.w],
  ord: (v, q) => q.ov.filter(x => x.o.every((t, i) => !i || (t[1] - x.o[i - 1][1]) * v.d > 0) && [1.7, -2.3].every(e => near(...[x.o, v.t].map(o => o.reduce((s, t) => s + t[0] * e ** t[1], 0))))),
  add: v => e => P(v.p, e.x) + P(v.q, e.x),
  sub: v => e => P(v.p, e.x) - P(v.q, e.x),
  val: v => (v.p[0] * v.x + v.p[1]) * v.x + v.p[2],
  mix: v => e => P(v.p, e.x) + v.a * P(v.q, e.x) + v.b * P(v.t, e.x),
  miss: v => e => P(v.p, e.x) + v.k * P(v.q, e.x),
  mis: v => v.l.findIndex(s => [1.7, -2.3].some(x => !near(num(s, x), num(v.E, x)))) + 1,   // 第一個值不一樣的步驟；都一樣就是 0
  inv: v => e => { const a = P(v.a, e.x), b = P(v.b, e.x); return v.i === 1 ? a - b : v.i === 2 ? a + b : b - a; },
  par: v => { for (let a = -40; a <= 40; a++) if (Math.abs(co(v.E, a)[v.w]) < 1e-9) return a; return NaN; },
  twice: v => e => P(v.a, e.x) + v.k * P(v.b, e.x),
  cmpd: v => {   // 係數只用 −1、0、1，把所有的 n 次多項式配對加加看
    const all = [[]]; for (let k = 0; k < v.n; k++) all.push(...all.splice(0).flatMap(p => [-1, 0, 1].map(c => [...p, c]))); const F = all.flatMap(p => [[...p, 1], [...p, -1]]), D = new Set();
    F.forEach(p => F.forEach(q => { let d = v.n; while (d >= 0 && p[d] + q[d] === 0) d--; if (d >= 0) D.add(d); })); const lo = [...D].some(d => d < v.n);
    return D.has(2 * v.n) ? 'sum' : lo && D.has(v.n) ? 'some' : lo ? 'none' : 'all'; },
  wPeri: v => e => { const l = v.a * e.x + v.p, w = v.b * e.x + v.q; return v.i ? l + l + w : l + w + l + w; },
  wMoney: v => e => { const s = v.a * e.x + v.p; return v.i ? s - (v.b * e.x + v.q) - (v.c * e.x + v.t) : s + (s - (v.b * e.x + v.q)); },
  wTicket: v => { const f = x => { let s = 0; for (let i = 0; i < v.a; i++) s += x; for (let i = 0; i < v.b; i++) s += x - v.c; return s; }; return v.x ? f(v.x) : e => f(e.x); },   // 一張一張加
  wBox: v => { const f = x => { const h = v.a * x + v.p, l = v.b * x + v.q; return h * 3 + l - (h + l * v.n); }; if (!v.i) return e => f(e.x); for (let x = 1; x < 100; x++) if (f(x) === 0) return x; return NaN; },
  'g8a2-L1q1': v => e => v.a[0] * e.x + v.a[1] * (e.x + 15),
  'g8a2-L1q2': v => e => v.a[0] * e.x + v.a[1] * (e.x + 15) - v.b[0] * e.x - v.b[1] * (e.x + 15),
  'g8a2-L1q3': v => { for (let x = 1; x < 100; x++) if (v.p * x + v.n * (x + 15) === v.S) return x + 15; return NaN; }
};
