// 五上 單元六 異分母分數的加減：驗算（跟出題用不同算法：公分母一律用兩分母相乘（不找最小公分母）再用試除法約分；帶分數拆成整數部分和分數部分分開算、手動進位借位再合併；最小公分母從大的分母往上一個一個試；新分子一個一個試到交叉相乘相等；比大小用交叉相乘）
const { R } = require('../../math/grade.js').H;
// 試除法約分：從 2 開始試，分子分母都能整除就除，不能就試下一個
const red = (n, d) => { for (let k = 2; k <= Math.min(Math.abs(n), d);) { if (n % k === 0 && d % k === 0) { n /= k; d /= k; } else k++; } return [n, d]; };
const F = x => (typeof x === 'number' ? [x, 1] : [x[0], x[1]]);
// 公分母＝兩分母相乘
const plus = (x, y) => { x = F(x); y = F(y); return red(x[0] * y[1] + y[0] * x[1], x[1] * y[1]); };
const minus = (x, y) => { x = F(x); y = F(y); return red(x[0] * y[1] - y[0] * x[1], x[1] * y[1]); };
// 交叉相乘比大小：x 比 y 大回正數
const cmpX = (x, y) => { x = F(x); y = F(y); return x[0] * y[1] - y[0] * x[1]; };
const calc = e => (e.op === '＋' ? plus(e.x, e.y) : minus(e.x, e.y));
// 帶分數拆成 [整數部分, 分數部分]
const split = x => { x = F(x); let w = 0, n = x[0]; while (n >= x[1]) { n -= x[1]; w++; } return [w, [n, x[1]]]; };
const join = (w, f) => R(w * f[1] + f[0], f[1]);
// 帶分數加：整數加整數、分數加分數，分數滿 1 就進 1
const madd = (x, y) => { const [a, p] = split(x), [b, q] = split(y); let w = a + b, f = plus(p, q); while (f[0] >= f[1]) { f = [f[0] - f[1], f[1]]; w++; } return join(w, f); };
// 帶分數減：分數不夠減就借 1
const msub = (x, y) => { const [a, p] = split(x), [b, q] = split(y); let w = a - b, f = minus(p, q); while (f[0] < 0) { f = [f[0] + f[1], f[1]]; w--; } return join(w, f); };
// 最小公分母：從大的分母往上一個一個試
const lcd = (b, d) => { for (let m = Math.max(b, d); ; m++) if (m % b === 0 && m % d === 0) return m; };
// 通分成分母 L 的新分子：一個一個試到 n/L＝x
const numer = (x, L) => { for (let n = 1; n <= L; n++) if (n * x[1] === x[0] * L) return n; };
module.exports = {
  add: v => plus(v.x, v.y),
  sub: v => minus(v.x, v.y),
  pick: v => calc(v.e),
  lcd: v => lcd(v.x[1], v.y[1]),
  conv: v => { const L = lcd(v.x[1], v.y[1]); return [numer(v.x, L), numer(v.y, L)]; },
  madd: v => madd(v.x, v.y),
  msub: v => msub(v.x, v.y),
  life: v => (v.t === 0 ? plus(v.x, v.y) : v.t === 1 ? msub(v.x, v.y) : minus(minus(1, v.x), v.y)),
  miss: v => (v.t === 0 ? minus(v.k, v.x) : v.t === 1 ? plus(v.k, v.x) : minus(v.x, v.k)),
  big: (v, q) => q.ov.reduce((b, e) => ((cmpX(calc(e), calc(b)) > 0) === v.big && cmpX(calc(e), calc(b)) !== 0 ? e : b)),
  three: v => v.ops.reduce((s, op, i) => (op === '＋' ? plus(s, v.xs[i + 1]) : minus(s, v.xs[i + 1])), F(v.xs[0])),
  more: v => (v.t === 0 ? madd(v.x, msub(v.x, v.y)) : v.t === 1 ? madd(madd(v.x, v.y), v.z) : minus(minus(v.T, v.x), v.y)),
  set: (v, q) => q.ov.filter(e => (v.add ? cmpX(calc(e), 1) > 0 : cmpX(calc(e), [1, 2]) < 0)),
  // 2026-12-29 補弱點 20 題
  wsub: v => { if (!v.y) { for (let n = 0; ; n++) if (n + v.w * v.d === v.x[0] * v.d / v.x[1]) return n; } return msub(v.x, v.y); },   // 借 1：一個一個試到 w 又 n/d＝x
  bug: v => {
    if (v.near) { const a = msub(v.x, v.y); let b = 0; for (let n = 1; n < 30; n++) if (Math.abs(a[0] / a[1] - n) < Math.abs(a[0] / a[1] - b)) b = n; return b; }
    if (v.got) return cmpX(minus(v.got, v.w), msub(v.x, v.y)) === 0 ? '② 整數忘了減' : null;   // 再減掉整數就對
    const t = calc(v), j = v.st.findIndex(s => cmpX(s, t) !== 0); return j < 0 ? '全部都對' : '①②③'[j];
  },
  read: v => (typeof v.x === 'string' ? v.x + '＋（' + v.x + '－' + v.y + '）' : v.t === 0 ? minus(plus(v.x, v.x), v.y) : v.t === 1 ? plus(v.a, v.b) : v.t === 2 ? minus(v.a, v.b) : msub(v.x, v.y)),
  line: v => { if (v.i === 3) return minus(minus(v.S, v.x), v.y); const s = plus(plus(v.C, v.B), v.A); return v.i === 0 ? s : minus(s, plus(v.T, v.i === 1 ? v.A : v.C)); }
};
