// g7b2 解二元一次聯立方程式 的驗算（另一種算法：照「原來的式子」在整數格子上暴力搜尋；哪一步錯＝逐步重算比對；不用出題的消去公式）
const { R } = require('../../math/grade.js').H;
const grid = ok => { const out = []; for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) if (ok(x, y)) out.push([R(x), R(y)]); return out; };
const one = ok => { const p = grid(ok); return p.length === 1 ? p[0] : null; };
const sat = (e, x, y) => e[0] * x + e[1] * y === e[2];
const near = (a, b) => Math.abs(a - b) < 1e-9;
// 哪一步錯：照前一步「寫出來的數」重算這一步
const firstBad = v => {
  const s = v.s;
  const ok = v.kind === 'e'
    ? [s[0] === v.c1 - v.c2, s[1] * (v.a1 - v.a2) === s[0], s[2] === v.c1 - v.a1 * s[1], s[3] * v.b === s[2]]
    : [v.paren, s[0] === v.a + v.b * v.p && s[1] === v.c - (v.paren ? v.b * v.q : v.q), s[2] * s[0] === s[1], s[3] === v.p * s[2] + v.q];
  return '第 ' + (ok.indexOf(false) + 1) + ' 步';
};
const PV = [(a, b, p, q) => [a * p + b * q, b * p - a * q], (a, b, p, q) => [a * p - b * q, a * p + b * q], (a, b, p, q) => [a * p + b * q, b * p + a * q]];
module.exports = {
  sub: v => one((x, y) => (v.form === 'y' ? y === v.p * x + v.q : x === v.p * y + v.q) && v.a * x + v.b * y === v.c),
  add: v => one((x, y) => sat(v.e1, x, y) && sat(v.e2, x, y)),
  how: v => v.ops.find(o => o[1] * v.t1 + o[2] * v.t2 === 0)[0],
  mul: v => one((x, y) => sat(v.e1, x, y) && sat(v.e2, x, y)),
  mulb: v => one((x, y) => sat(v.e1, x, y) && sat(v.e2, x, y)),
  step: firstBad,
  par: v => (v.kind === 'p'
    ? one((x, y) => v.a1 * (x + v.p) + v.b1 * y === v.c1 && v.a2 * x + v.b2 * (y + v.q) === v.c2)
    : one((x, y) => near(v.sx * x / v.m + v.sy * y / v.n, v.k1) && sat(v.e2, x, y))),
  param: v => { const out = []; for (let a = -30; a <= 30; a++) for (let b = -30; b <= 30; b++) { const c = PV[v.kind](a, b, v.p, v.q); if (c[0] === v.c1 && c[1] === v.c2) out.push([R(a), R(b)]); } return out.length === 1 ? out[0] : null; },
  pick: v => { const hit = v.cands.filter(c => c[1] * v.x0 + c[2] * v.y0 === c[3] && c[4] * v.x0 + c[5] * v.y0 === c[6]); return hit.length === 1 ? hit[0][0] : null; }
};
