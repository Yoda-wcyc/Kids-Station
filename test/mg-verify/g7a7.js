// g7a7 驗算（另一種算法）：全部用浮點數算，再找分母最小的分數還原（出題用的是有理數）；選擇題把選項字串解析成數值比對。
const { R } = require('../../math/grade.js').H;
const f = x => (Array.isArray(x) ? x[0] / x[1] : x);
const rat = x => { for (let d = 1; d <= 5000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return R(n, d); } return null; };
const near = (a, b) => Math.abs(a - b) < 1e-9;
// '[[−3/4]]'、'−[[3/−4]]' → 數值
const evalS = s => { const m = /^(−?)\[\[(−?)(\d+)\/(−?)(\d+)\]\]$/.exec(s); return m ? (m[1] ? -1 : 1) * (m[2] ? -1 : 1) * (m[4] ? -1 : 1) * (+m[3] / +m[5]) : NaN; };
module.exports = {
  cmp: v => (f(v.x) > f(v.y) ? '＞' : '＜'),
  add: v => rat(v.sub ? f(v.x) - f(v.y) : f(v.x) + f(v.y)),
  mul: v => rat(f(v.x) * f(v.y)),
  div: v => rat(f(v.x) / f(v.y)),
  recip: v => rat(1 / f(v.x)),
  mix: v => { const [a, b, c] = [f(v.a), f(v.b), f(v.c)]; return rat([a + b * c, a - b / c, (a - b) * c, a / (b + c)][v.form]); },
  dec: v => rat(v.o === '−' ? f(v.x) - f(v.y) : v.o === '×' ? f(v.x) * f(v.y) : f(v.x) / f(v.y)),
  mixed: v => rat(v.sub ? f(v.x) - f(v.y) : f(v.x) + f(v.y)),
  sgn: (v, q) => { const ok = q.ov.filter(s => near(evalS(s), -v.a / v.b)); return ok.length === 1 ? ok[0] : null; },
  distr: v => rat(v.form === 0 ? f(v.X) * f(v.c) + f(v.Y) * f(v.c) : (f(v.x) - f(v.y)) * v.n),
  cplx: v => rat((f(v.a) + f(v.b)) / (f(v.c) - f(v.d))),
  mixmc: v => { const [a, b, c] = [f(v.a), f(v.b), f(v.c)]; return rat([a - b * c, a / b * c, a + b / c][v.form]); }
};
