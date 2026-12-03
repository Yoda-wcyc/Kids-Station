// g7b3 聯立方程式的應用（數字問題）的驗算（另一種算法：照題目文字在正整數裡暴力找甲、乙；分數條件用浮點）
const { R } = require('../../math/grade.js').H;
const find = ok => { const out = []; for (let x = 1; x <= 300; x++) for (let y = 1; y <= 300; y++) if (ok(x, y)) out.push([x, y]); return out.length === 1 ? out[0] : null; };
const near = (a, b) => Math.abs(a - b) < 1e-9;
const sat = (e, x, y) => e[0] * x + e[1] * y === e[2];
const J = p => '甲＝' + p[0] + '、乙＝' + p[1];
module.exports = {
  sd: v => {
    if (v.kind === 'sd') { const p = find((x, y) => x + y === v.S && x - y === v.D); return p && p.map(n => R(n)); }
    const p = find((x, y) => x === v.k * y && x + y === v.S), hit = v.cands.filter(c => sat(c[1], p[0], p[1]) && sat(c[2], p[0], p[1]));
    return hit.length === 1 ? hit[0][0] : null;
  },
  mul: v => (v.kind === 'kp'
    ? (p => p && p.map(n => R(n)))(find((x, y) => x === v.k * y + v.p && x + y === v.S))
    : (p => p && J(p))(find((x, y) => v.al * x - y === v.p && x + v.be * y === v.S))),
  frac: v => (v.kind === 0
    ? (p => p && p.map(n => R(n)))(find((x, y) => near(x / v.m + y / v.n, v.c) && x - y === v.d))
    : (p => p && J(p))(find((x, y) => near(x / v.m - y / v.n, v.c) && x + y === v.S)))
};
