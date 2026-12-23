/* 國二 八下 1-2 等差級數：驗算。真的一項一項加起來，不用「(首項＋末項)×項數÷2」 */
const run = (a, d, ok) => { const L = []; for (let x = a, n = 1; ok(x, n); x += d, n++) { L.push(x); if (n > 5000) throw new Error('停不下來'); } return L; };
const byN = v => run(v.a, v.d, (x, n) => n <= v.n), byL = v => { const L = run(v.a, v.d, x => v.d > 0 ? x <= v.l : x >= v.l); if (L[L.length - 1] !== v.l) throw new Error('走不到末項'); return L; };
const tot = L => L.reduce((s, x) => s + x, 0), list = v => 'n' in v ? byN(v) : byL(v);
const calc = s => Function('return ' + s.replace(/＋/g, '+').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))();
module.exports = {
  pair: v => { const L = byN(v), n = L.length; if (v.ask === 3) return L.find(x => L.filter(y => y < x).length === L.filter(y => y > x).length); L.forEach((x, i) => { if (x + L[n - 1 - i] !== L[0] + L[n - 1]) throw new Error('配對不一樣'); }); return [L[2] + L[n - 3], L[n - 2], tot(L)][v.ask]; },
  sn: v => tot(byN(v)),
  sd: v => tot(byN(v)),
  fml: (v, q) => q.ov.filter(s => calc(s) === tot(byN(v))),
  ln: v => tot(byL(v)),
  odd: v => { let s = 0, c = 0; if (v.by === 'n') { for (let x = 1; c < v.n; x++) if (x % 2) { s += x; c++; } } else for (let x = v.a; x <= v.l; x++) if (x % 2 === v.a % 2) s += x; return s; },
  neg: v => tot(byN(v)),
  mis: v => { const L = byN(v); return v.l !== L[L.length - 1] ? '①' : v.m !== L.length ? '②' : v.y !== tot(L) ? '③' : '都對'; },
  pile: v => { let c = 0; for (let j = 0, w = v.a; j < v.n; j++, w += v.d) for (let i = 0; i < w; i++) c++; return c; },
  part: v => tot(run(v.a, v.d, (x, n) => n <= v.n).slice(v.m - 1)),
  mul: v => { let s = 0; for (let x = v.lo; x <= v.hi; x++) if (x % v.k === 0) s += x; return s; },
  cmp: v => { if (v.ask) { const L = byN({ a: v.a, d: v.d, n: 2 * v.n }); return tot(L.slice(v.n)) - tot(L.slice(0, v.n)); } const [p, q] = [v.A, v.B].map(x => tot(byL({ a: x[0], d: x[1], l: x[2] }))); return p > q ? '甲大 ' + (p - q) : '乙大 ' + (q - p); },
  wPipe: v => { const L = []; for (let x = v.a; x <= v.l; x++) L.push(x); if (L.length !== v.n) throw new Error('層數不合'); return tot(L); },
  wRun: v => tot(list(v)),
  wSeat: v => tot(list(v)),
  wSave: v => tot(byN(v)),
  wGift: v => byN(v).reduce((left, x) => left - x, v.P),
  'g8b2-L1q1': v => byN(v).pop(),
  'g8b2-L1q2': v => tot(byN(v)),
  'g8b2-L1q3': v => { let left = v.all; for (let c = v.a; c * v.w <= v.W && c <= left; c += v.d) left -= c; return left; }
};
