// 五上 單元四 擴分、約分與通分：驗算（跟出題用不同算法：整數相除用「一個一個試分子、乘回去等於被除數」、擴分填空用從 1 起暴力試交叉相乘、約分用從 2 往上反覆試除、最簡分數用逐一試公因數、通分用從大分母往上一個一個找公倍數、比大小全部乘上「所有分母的乘積」比整數）
const { R, add, eq } = require('../../math/grade.js').H;
const rep = (k, f) => { let s = R(0); for (let i = 0; i < k; i++) s = add(s, f); return s; };   // k 個 f 相加
// a÷b：分母 b，分子從 1 一個一個試，b 個加起來等於 a 的就是
const quot = (a, b) => { for (let n = 1; n <= a * b; n++) if (eq(rep(b, R(n, b)), a)) return R(n, b); };
// 平分成 b 份的一份占全部的幾分之幾：試 nn/dd，b 個加起來等於 1
const part = b => { for (let dd = 1; dd <= 60; dd++) for (let nn = 1; nn <= dd; nn++) if (eq(rep(b, R(nn, dd)), 1)) return R(nn, dd); };
// 反覆試除：從 2 開始，分子分母都能整除就除，不能就換下一個
const cut = (n, d) => { for (let p = 2; p <= Math.min(n, d); ) { if (n % p === 0 && d % p === 0) { n /= p; d /= p; } else p++; } return [n, d]; };
// 從 1 開始暴力找 x，讓 test(x) 成立
const find = test => { for (let x = 0; x <= 2000; x++) if (test(x)) return x; };
// 有沒有 1 以外的公因數（逐一試）
const coprime = (n, d) => { for (let p = 2; p <= Math.min(n, d); p++) if (n % p === 0 && d % p === 0) return false; return true; };
// 全部乘上分母乘積 P，變成整數再比
const scaled = (x, P) => x[0] * (P / x[1]);
const prodDen = xs => xs.reduce((p, x) => p * x[1], 1);
module.exports = {
  divf: v => quot(v.a, v.b),
  pic: v => find(x => x * v.d === v.n * v.D),
  expand: v => {
    const N = v.n * v.k, D = v.d * v.k;
    if (v.t === 0) return find(x => x >= 1 && x * v.d === v.n * D);
    if (v.t === 1) return find(x => x >= 1 && v.n * x === v.d * N);
    return find(x => x >= 1 && x * D === N * v.d);
  },
  eqv: (v, q) => q.ov.filter(p => (p[0] * v.bd === v.bn * p[1]) !== v.no)[0],
  reduce: v => cut(v.N, v.D),
  share: v => (v.t < 2 ? quot(v.a, v.b) : part(v.b)),
  simple: (v, q) => q.ov.filter(p => coprime(p[0], p[1])),
  common: v => {
    let L = Math.max(v.b, v.d); while (L % v.b || L % v.d) L++;
    return [L, find(x => x * v.b === v.a * L), find(x => x * v.d === v.c * L)];
  },
  cmp: (v, q) => { const P = prodDen(q.ov), s = q.ov.map(x => scaled(x, P)), best = v.big ? Math.max(...s) : Math.min(...s); return q.ov[s.indexOf(best)]; },
  order: (v, q) => { const P = prodDen(q.ov.concat([v.ref])), t = scaled(v.ref, P); return q.ov.filter(x => (v.big ? scaled(x, P) > t : scaled(x, P) < t)); },
  wcmp: v => { const P = v.x[1] * v.y[1], a = scaled(v.x, P), b = scaled(v.y, P); return a > b ? v.p : a < b ? v.s : '兩人一樣多'; },
  gcdred: v => cut(v.N, v.D)
};
