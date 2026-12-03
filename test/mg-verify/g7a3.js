// g7a3 驗算（另一種算法）：乘法用連加、除法用暴力找商；算式題把「題目上的算式字串」換成 JS 浮點數直接算；選擇題逐一算選項
const { R } = require('../../math/grade.js').H;
const ev = s => Function('return (' + s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/\[/g, '(').replace(/\]/g, ')') + ')')();
const RI = x => { const k = Math.round(x); if (Math.abs(x - k) > 1e-9) throw new Error('not integer ' + x); return R(k); };
const sides = s => s.split('＝').map(ev);
module.exports = {
  mul: v => { let s = 0; for (let i = 0; i < Math.abs(v.b); i++) s += v.a; return R(v.b < 0 ? -s : s); },   // b 個 a 連加
  div: v => { for (let q = -40; q <= 40; q++) if (q * v.d === v.dd) return R(q); return null; },
  sign: v => { let x = v.xs[0]; v.ops.forEach((op, i) => { x = op === '×' ? x * v.xs[i + 1] : x / v.xs[i + 1]; }); return x > 0 ? '正數' : x < 0 ? '負數' : '0'; },
  zero: (v, q) => v.kind === 'val' ? RI(ev(v.ex)) : q.ov.find(s => (v.kind === 'undef' ? !isFinite(ev(s)) : ev(s) === 0)),
  mix: v => RI(ev(v.ex)),
  distr: v => RI(ev(v.ex)),
  long: v => RI(ev(v.ex)),
  law: (v, q) => { const bad = q.ov.filter(s => { const [l, r] = sides(s); return Math.abs(l - r) > 1e-9; }); return bad.length === 1 ? bad[0] : null; }
};
