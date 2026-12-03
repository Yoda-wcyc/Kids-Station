// g7a6 驗算（另一種算法）：把指數表乘回原數，再用迴圈暴力找最大公因數／最小公倍數、數公因數；gcd-word 題用模板的 v 暴力重算，再跟 GW 的答案比對。
const { R } = require('../../math/grade.js').H;
const GW = require('../../math/gcd-word.js');
const num = (ps, es) => ps.reduce((s, p, j) => s * p ** es[j], 1);
const bGcd = (...xs) => { for (let d = Math.min(...xs); d >= 1; d--) if (xs.every(x => x % d === 0)) return d; };
const bLcm = (...xs) => { for (let m = Math.max(...xs); ; m += Math.max(...xs)) if (xs.every(x => m % x === 0)) return m; };
const expOf = (N, p) => { let e = 0; while (N % p === 0) { N /= p; e++; } return e; };
const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const pfStr = N => { const out = []; for (let p = 2; N > 1; p++) { const e = expOf(N, p); if (e) { N /= p ** e; out.push(p + (e > 1 ? String(e).split('').map(d => sup[d]).join('') : '')); } } return out.join('×'); };
const parsePair = s => s.split(' 和 ').map(Number);
// gcd-word：每個模板的 key 數字在 v 的哪幾格（自己列，不用 GW 的 keys）
const KEYS = { flag: [0, 1], fruit3: [0, 1, 2], class3: [0, 1, 2], meet3: [0, 1, 2], pack3: [0, 1, 2], rem: [0, 1] };
const KIND = { flag: 'gcd', fruit3: 'gcd', class3: 'gcd', meet3: 'lcm', pack3: 'lcm', rem: 'lcm' };
const gw = v => { const ks = KEYS[v.tid].map(i => v.v[i]), core = KIND[v.tid] === 'gcd' ? bGcd(...ks) : bLcm(...ks), want = v.tid === 'rem' ? core + v.v[2] : core, p = GW.build(v.tid, v.v); return p && p.ask.ans === want ? R(want) : null; };
module.exports = {
  gcdpf: v => { const A = num(v.ps, v.A), B = num(v.ps, v.B), g = bGcd(A, B); return v.ps.map(p => R(expOf(g, p))); },
  lcmpf: v => { const A = num(v.ps, v.A), B = num(v.ps, v.B), l = bLcm(A, B); return v.ps.map(p => R(expOf(l, p))); },
  copr: v => v.ps.filter(([x, y]) => bGcd(x, y) === 1).map(([x, y]) => x + ' 和 ' + y),
  pfmc: v => { const A = num(v.ps, v.A), B = num(v.ps, v.B); return pfStr(v.kind === 'gcd' ? bGcd(A, B) : bLcm(A, B)); },
  gcdt: v => R(bGcd(v.a, v.b, v.c)),
  lcmt: v => R(bLcm(v.a, v.b, v.c)),
  prod: v => { for (let b = 1; b <= v.L; b++) if (bGcd(v.a, b) === v.g && bLcm(v.a, b) === v.L && b !== v.a) return R(b); return null; },
  glmc: v => R(v.kind === 'gcd' ? bGcd(v.a, v.b, v.c) : bLcm(v.a, v.b, v.c)),
  twin: (v, q) => { const ok = q.ov.filter(s => { const [x, y] = parsePair(s); return bGcd(x, y) === v.g && bLcm(x, y) === v.L; }); return ok.length === 1 ? ok[0] : null; },
  cfac: v => { const A = num(v.ps, v.A), B = num(v.ps, v.B); let c = 0; for (let d = 1; d <= Math.min(A, B); d++) if (A % d === 0 && B % d === 0) c++; return R(c); },
  flag: gw, fruit: gw, team: gw, meet: gw, pack: gw, rem: gw
};
