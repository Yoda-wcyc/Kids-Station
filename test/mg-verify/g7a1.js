// g7a1 驗算（另一種算法：浮點數＋暴力走數線；跟出題用的有理數算法不同）
const { R } = require('../../math/grade.js').H;
const num = x => (Array.isArray(x) ? x[0] / x[1] : x);
const walk = (from, to) => { let n = 0, s = from < to ? 1 : -1; for (let p = from; p !== to; p += s) n++; return n; };   // 數線上一步一步走
const fmtD = x => { const v = num(x); return (v < 0 ? '−' : '') + String(Math.abs(Math.round(v * 1000) / 1000)); };
module.exports = {
  rel: v => R(-v.n),
  read: v => R(Math.round((v.min + v.k * v.step) * 2), 2),
  opp: v => { const a = R(v.a); return R(-a[0], a[1]); },
  abs: v => { const a = R(v.a); return R(Math.abs(a[0]), a[1]); },
  cmp: v => (num(v.x) > num(v.y) ? '＞' : '＜'),
  absk: v => v.cand.filter(x => Math.abs(num(x)) === v.k),
  sort: v => v.xs.slice().sort((a, b) => num(a) - num(b)).map(fmtD).join(' ＜ '),
  range: v => v.cand.filter(x => (v.kind === 'gt' ? x > v.a && x < 0 : Math.abs(x) <= v.k)),
  dist: v => R(walk(v.a, v.b)),
  from: v => { const out = []; for (let x = -40; x <= 40; x++) if (walk(v.a, x) === v.k) out.push(R(x)); return out; },
  mid: v => { for (let x = v.a; x <= v.b; x++) if (walk(v.a, x) === walk(x, v.b)) return R(x); },
};
