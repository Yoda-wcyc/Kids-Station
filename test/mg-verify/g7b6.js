// 國一 七下 3-1 比例式：驗算（跟出題不同的算法：浮點＋從 1 開始試、交叉相乘逐一試 x、一份一份試、代數字檢查等式）
const { R } = require('../../math/grade.js').H;
const num = x => (Array.isArray(x) ? x[0] / x[1] : x);
const toR = x => { for (let d = 1; d <= 600; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return R(n, d); } return null; };
const val = (s, x) => (s === 'x' ? x : +s);
module.exports = {
  // 最小整數比：比值用浮點，後項從 1 開始試，第一個讓前項也是整數的就是最簡
  simp: v => { const k = num(v.a) / num(v.b); for (let q = 1; q <= 500; q++) { const p = k * q; if (Math.abs(p - Math.round(p)) < 1e-9) return [R(Math.round(p)), R(q)]; } },
  solve: v => { for (let x = 1; x <= 5000; x++) { const t = v.s.map(s => val(s, x)); if (t[0] * t[3] === t[1] * t[2]) return R(x); } },
  same: (v, q) => q.ov.find(s => { const [a, b] = s.split('：').map(Number); return a * v.b === b * v.a; }),
  solvex: v => { for (let x = -200; x <= 200; x++) if ((x + v.s1) * v.b === (x + v.s2) * v.a) return R(x); },
  // 連比：乙從 1 開始試，第一個讓甲、丙都是整數的就是最簡
  cont: v => { for (let b = 1; b <= 5000; b++) if ((b * v.p) % v.q === 0 && (b * v.s) % v.u === 0) return [R(b * v.p / v.q), R(b), R(b * v.s / v.u)]; },
  // 按比分配：甲一個一個試，剩下的照比例分
  share: v => {
    const w = v.w, tot = w.reduce((s, x) => s + x, 0);
    for (let one = 1; one <= v.N; one++) if (one * tot === v.N) return w.map(x => R(x * one));
  },
  // 等式：代真正的 x 進去，左右相等的那一個
  cross: (v, q) => q.ov.find(o => { const t = v.t; return o[0] === 'pp' ? t[o[1]] * t[o[2]] === t[o[3]] * t[o[4]] : t[o[1]] + t[o[2]] === t[o[3]] + t[o[4]]; }),
  k: v => { const x = v.a * 7, y = v.b * 7; return toR((v.p * x + v.q * y) / (v.u * x + v.w * y)); },
  // 一定正確：x、y 取 (a,b)、(2a,2b)、(3a,3b) 都要成立
  rel: (v, q) => q.ov.find(o => [1, 2, 3].every(k => {
    const x = v.a * k, y = v.b * k;
    if (o[0] === 'lin') return o[1] * x === o[2] * y;
    if (o[0] === 'fr') return Math.abs(x / y - o[1] / o[2]) < 1e-9;
    if (o[0] === 'yx') return Math.abs(y - o[1] / o[2] * x) < 1e-9;
    return x === o[1] && y === o[2];
  }))
};
