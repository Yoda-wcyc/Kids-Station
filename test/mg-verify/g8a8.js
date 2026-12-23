/* 國二 八上 3-2 十字交乘：驗算。多項式把 x 代成數字跟題目原式比；找數字、找十字都從小到大全部試一遍；知道因式就代「讓它變 0 的數」 */
const { num } = require('../mg-check.js');
const val = v => e => num(v.A, e), quad = v => e => (v.a || 1) * e.x * e.x + v.b * e.x + v.c, int = s => s.split(' 和 ').map(x => +x.replace('−', '-'));
const pairs = v => { const o = []; for (let a = -200; a <= 200; a++) for (let b = a; b <= 200; b++) if (a * b === v.c && a + b === v.b) o.push([a, b]); return o; };
const co = A => { const f = x => num(A, { x }), c = f(0), a = (f(1) + f(-1)) / 2 - c; return [a, (f(1) - f(-1)) / 2, c].map(Math.round); };   // 從三個點的值反推三個係數
const g = (a, b) => b ? g(b, a % b) : Math.abs(a);
module.exports = {
  pq: v => { const o = pairs(v); if (o.length !== 1) throw new Error('不是只有一組'); return o[0]; },
  pos: val, negb: val, negc: val, lead: val, gcfc: val,
  chk: (v, q) => q.ov.filter(s => { const [a, b] = int(s); return [2, -3, 5].every(x => (x + a) * (x + b) === Math.round(num(v.A, { x }))); }),
  sgn: (v, q) => q.ov.filter(s => [2, -3, 5].every(x => Math.abs(num(s, { x }) - num(v.A, { x })) < 1e-9)),
  par: v => { const x = -v.p; return v.b != null ? -(x * x + v.b * x) : -(v.a * x * x + v.c) / x; },
  how: v => { const [a, b, c] = co(v.A), k = g(g(a, b), c); return k === 1 ? '沒有公因數，而且不能直接用公式' : '有公因數，提出後' + (b === 0 ? '是平方差' : b * b === 4 * a * c ? '是完全平方' : '不能直接用公式'); },
  wRect: v => e => num(v.A, e) / num(v.w, e),
  wTile: quad,
  wNext: v => { for (let p = 0; p < 50; p++) if ([1, 2, 7].every(x => (x + p) * (x + p + 1) === x * x + v.b * x + v.c)) return ['x＋' + p, 'x＋' + (p + 1)]; },
  wVal: v => v.x * v.x + v.b * v.x + v.c,
  wBed: v => { const o = []; for (let p = 1; p <= v.c; p++) for (let q = 1; q <= v.c; q++) if (p * q === v.c && v.a * q + p === v.b) o.push(e => (v.a * e.x + p) - (e.x + q)); if (o.length !== 1) throw new Error('不是只有一組'); return o[0]; },
  'g8a8-L1q1': val,
  'g8a8-L1q2': (v, q) => q.ov.filter(n => { for (let k = 1; k < v.n; k++) if (k * (v.n - k) === n) return false; return true; }),
  'g8a8-L1q3': val
};
