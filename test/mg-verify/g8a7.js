/* 國二 八上 3-1 提公因式與乘法公式：驗算。不分解：把 x 代成數字，跟題目的原式比；因式用「代入讓它變 0 的數」判斷；整除、倍數一個一個試 */
const { num } = require('../mg-check.js');
const at = (s, x) => num(s, { x, a: x }), zero = (A, L) => { const b = at(L, 0), k = at(L, 1) - b; return Math.abs(at(L, 2) - 2 * k - b) < 1e-9 && Math.abs(at(A, -b / k)) < 1e-6; };   // L 是一次式、A 在 L＝0 時也是 0 → L 是 A 的因式
const same = s => { const [l, r] = s.split('＝'); return [1.37, -2.6, 4.1].every(x => Math.abs(at(l, x) - at(r, x)) < 1e-6); };
const val = v => e => num(v.A, e), P = 41.3;
module.exports = {
  isf: (v, q) => q.ov.filter(o => { if (v.L) return zero(o, 'x＋' + v.L); const m = /^(.+) 是 (.+) 的(因式|倍式)$/.exec(o); return m ? m[3] === '因式' ? zero(m[2], m[1]) : zero(m[1], m[2]) : zero(v.A, o); }),
  gcf: val, gcfb: val, two: val, big: val,
  difs: v => e => { const x = e[v.x]; return v.rev ? v.b * v.b - x * x : x * x - v.b * v.b; },
  sqr: v => e => e.x * e.x + 2 * v.b * e.x + v.b * v.b,
  difc: v => e => (v.rev ? -1 : 1) * (v.a * v.a * e.x * e.x - v.b * v.b),
  sqc: v => e => v.a * v.a * e.x * e.x + 2 * v.a * v.b * e.x + v.b * v.b,
  calc: v => eval(v.e),
  mis: (v, q) => q.ov.filter(same),
  para: v => { for (let k = 1; k < 5000; k++) { const D = v.b ? k * k - 4 * v.a * v.a * v.b * v.b : v.m * v.m - 4 * v.a * v.a * k; if (D === 0) return k; } },   // 只碰到 0 一次＝b²−4ac 是 0
  div: (v, q) => q.ov.filter(x => (v.p * v.p - v.q * v.q) % x === 0),
  wRect: v => e => num(v.A, e) / num(v.w, e),
  wSquare: v => e => v.n * (v.a * e.x + v.b),
  wDiff: v => { let n = 0; for (let i = 0; i < v.p; i++) for (let j = 0; j < v.p; j++) if (i >= v.q || j >= v.q) n++; return n; },   // 一格一格數
  wInt: v => (v.p * v.p - v.q * v.q) / v.n,
  wOdd: (v, q) => q.ov.filter(x => { for (let n = 1; n < 60; n++) { const s = v.step * n - v.off, b = s + v.step; if ((b * b - s * s) % x) return false; } return true; }),
  'g8a7-L1q1': () => e => (e.x * e.x + 16 * e.x) / e.x,
  'g8a7-L1q2': () => { for (let c = 1; c < 100; c++) if (Math.abs(Math.sqrt(P * P + 16 * P + c) - (P + 8)) < 1e-9) return c; },
  'g8a7-L1q3': () => e => e.x * e.x + 16 * e.x + 64 - 9
};
