// 國一 七下 3-2 正比與反比：驗算（跟出題不同的算法：交叉相乘檢查每一組、從情境自己寫出 y 的算法再代 x＝1,2,3、整數逐一試、模擬放大）
const { R } = require('../../math/grade.js').H;
const num = x => (Array.isArray(x) ? x[0] / x[1] : x);
const toR = x => { for (let d = 1; d <= 600; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return R(n, d); } return null; };
// 一串 (x, y)：y÷x 都一樣 → 正比；x×y 都一樣 → 反比；其他 → 都不是
const kind = (xs, ys) => {
  const pro = xs.every((x, i) => ys[i] * xs[0] === ys[0] * x), inv = xs.every((x, i) => x * ys[i] === xs[0] * ys[0]);
  return pro && inv ? '既成正比也成反比' : pro ? '成正比' : inv ? '成反比' : '都不是';
};
// 情境：照文字自己寫 y＝f(x)（n＝文字裡的數字，依出現順序）
const CTXF = [
  (x, n) => n[0] * x, (x, n) => n[0] / x, (x, n) => n[0] + n[1] * x, (x, n) => n[0] / x, (x, n) => n[0] * x, (x, n) => n[0] - n[1] * x,
  (x, n) => n[0] / x, x => x * x, (x, n) => n[0] * x, (x, n) => n[0] / x, (x, n) => x + n[1], x => 4 * x
];
const EQF = { kx: (x, k) => k * x, dv: (x, k) => k * x, xy: (x, k) => k / x, kv: (x, k) => k / x, pl: (x, k) => x + k, sm: (x, k) => k - x };
const near = (a, b) => Math.abs(a - b) < 1e-9;
const kindF = f => { const xs = [1, 2, 3, 5], ys = xs.map(f); const pro = xs.every((x, i) => near(ys[i] / x, ys[0])), inv = xs.every((x, i) => near(ys[i] * x, ys[0])); return pro ? '成正比' : inv ? '成反比' : '都不是'; };
module.exports = {
  judge: v => kind(v.xs, v.ys),
  k: v => (v.t === 'pro' ? toR(v.y / v.x) : R([...Array(v.x)].reduce(s => s + v.y, 0))),
  find: v => {
    for (let c = 1; c <= 5000; c++) {
      const x2 = v.x2 == null ? c : v.x2, y2 = v.y2 == null ? c : v.y2;
      if (v.t === 'pro' ? y2 * v.x1 === v.y1 * x2 : x2 * y2 === v.x1 * v.y1) return R(c);
    }
  },
  ctx: v => { const n = (v.s.match(/\d+/g) || []).map(Number); return kindF(x => CTXF[v.c](x, n)); },
  // 模擬：x0＝12，y 照正比（y＝6x）或反比（y＝60÷x）算，放大後的 y 除以原來的 y
  times: v => { const f = v.t === 'pro' ? x => 6 * x : x => 60 / x, x0 = 12; return toR(f(x0 * num(v.m)) / f(x0)); },
  eqn: (v, q) => q.ov.find(c => { const [e, k] = c.split(':'); return kindF(x => EQF[e](x, +k)) === (v.t === 'pro' ? '成正比' : '成反比'); })
};
