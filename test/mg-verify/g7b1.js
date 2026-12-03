// g7b1 二元一次方程式與解 的驗算（另一種算法：在整數格子上暴力搜尋、兩點浮點相減；不用出題的移項公式）
const { R } = require('../../math/grade.js').H;
const s = n => (n < 0 ? '−' : '') + Math.abs(n);
const pt = (x, y) => '(' + s(x) + ', ' + s(y) + ')';
const frac = f => { for (let d = 1; d <= 500; d++) { const n = Math.round(f * d); if (Math.abs(n / d - f) < 1e-9) return R(n, d); } return null; };
const grid = ok => { const out = []; for (let x = -60; x <= 60; x++) for (let y = -60; y <= 60; y++) if (ok(x, y)) out.push([x, y]); return out; };
const scan = ok => { for (let t = -100; t <= 100; t++) if (ok(t)) return R(t); return null; };
const condOk = (v, x, y) => [y === x + v.d, y === v.k * x, y === -x, x === y + v.d][v.kind];
module.exports = {
  issol: v => v.pts.filter(p => v.a * p[0] + v.b * p[1] === v.c).map(p => pt(p[0], p[1])),
  findy: v => scan(y => v.a * v.p + v.b * y === v.c),
  posint: v => R(grid((x, y) => x > 0 && y > 0 && v.a * x + v.b * y === v.c).length),
  // 直線上取 x＝0、x＝6 兩點（浮點），斜率＝y 的變化÷6、截距＝x＝0 時的 y
  expr: v => { const y0 = v.c / v.b, y6 = (v.c - 6 * v.a) / v.b; return [frac((y6 - y0) / 6), frac(y0)]; },
  common: v => { const p = grid((x, y) => v.a1 * x + v.b1 * y === v.c1 && v.a2 * x + v.b2 * y === v.c2); return p.length === 1 ? pt(p[0][0], p[0][1]) : null; },
  param: v => (v.kind === 'a' ? scan(a => a * v.p + v.b * v.q === v.c) : scan(k => v.a * k + v.b * (k + v.d) === v.c)),
  cond: v => { const p = grid((x, y) => v.a * x + v.b * y === v.c && condOk(v, x, y)); return p.length === 1 ? pt(p[0][0], p[0][1]) : null; }
};
