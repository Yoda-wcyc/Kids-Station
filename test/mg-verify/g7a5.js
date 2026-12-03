// g7a5 驗算（另一種算法）：篩法找質數、長除法看餘數、0～9 一個一個試、試除法分解、暴力數因數、暴力找 k。
const { R } = require('../../math/grade.js').H;
const sieve = (() => { const s = Array(1001).fill(true); s[0] = s[1] = false; for (let i = 2; i * i <= 1000; i++) if (s[i]) for (let j = i * i; j <= 1000; j += i) s[j] = false; return s; })();
const modStr = (N, m) => String(N).split('').reduce((rem, c) => (rem * 10 + +c) % m, 0);   // 一位一位長除法
const countDiv = N => { let c = 0; for (let d = 1; d <= N; d++) if (N % d === 0) c++; return c; };
const expOf = (N, p) => { let e = 0; while (N % p === 0) { N /= p; e++; } return e; };
const sup = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
// 從 N 試除重組標準分解式字串（跟出題的 pfs 不同寫法）
const pfStr = N => { const parts = []; for (let p = 2; p <= N; p++) { if (!sieve[p] && p <= 1000) continue; let e = 0; while (N % p === 0) { N /= p; e++; } if (e) parts.push(p + (e > 1 ? String(e).split('').map(d => Object.keys(sup)[d]).join('') : '')); } return parts.join('×'); };
module.exports = {
  prime: v => v.cand.filter(x => sieve[x]),
  div: v => [2, 3, 4, 5, 9, 11].filter(m => modStr(v.N, m) === 0),
  pf: v => v.ps.map(p => R(expOf(v.N, p))),
  pfmc: v => pfStr(v.N),
  fill: v => { const ok = []; for (let d = 0; d <= 9; d++) { const ds = v.ds.map(x => (x < 0 ? d : x)); if (ds[0] === 0) continue; if (modStr(+ds.join(''), v.m) === 0) ok.push(d); } return ok.length === 1 ? R(ok[0]) : null; },
  pfval: v => { let n = 1; v.fs.forEach(([p, e]) => { for (let i = 0; i < e; i++) n *= p; }); return R(n); },
  isfac: v => v.cand.filter(x => v.N % x === 0),
  nfac: v => R(countDiv(v.N)),
  sq: v => { for (let k = 1; k < 100000; k++) { const s = Math.round(Math.sqrt(v.N * k)); if (s * s === v.N * k) return R(k); } return null; }
};
