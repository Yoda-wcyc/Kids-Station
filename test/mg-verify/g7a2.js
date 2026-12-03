// g7a2 驗算（另一種算法）：加減用數線一步一步走；算式題把「題目上的算式字串」換成 JS 浮點數直接算；□ 題暴力找；選寫法題逐一算選項
const { R } = require('../../math/grade.js').H;
const ev = s => Function('return (' + s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/\[/g, '(').replace(/\]/g, ')') + ')')();
const RI = x => { const k = Math.round(x); if (Math.abs(x - k) > 1e-9) throw new Error('not integer ' + x); return R(k); };
const walk = (p, steps) => { const s = steps < 0 ? -1 : 1; for (let i = 0; i !== steps; i += s) p += s; return p; };   // 從 p 走 steps 步
module.exports = {
  add: v => R(walk(v.a, v.b)),
  sub: v => R(walk(v.a, -v.b)),
  chain: v => RI(ev(v.ex)),
  paren: v => RI(ev(v.ex)),
  law: (v, q) => { const want = ev(v.ex), hit = q.ov.filter(s => Math.abs(ev(s) - want) < 1e-9); return hit.length === 1 ? hit[0] : null; },
  big: v => RI(ev(v.ex)),
  box: v => { for (let x = -2000; x <= 2000; x++) if (v.t === 0 ? v.a + x === v.b : v.t === 1 ? x - v.a === v.b : v.a - x === v.b) return R(x); return null; }
};
