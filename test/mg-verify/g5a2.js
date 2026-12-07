// 五上 單元二 因數與公因數：驗算（跟出題用不同算法：餘數用連減、因數用 1～N 全部試一遍（不配對）、最大公因數用兩張因數表取交集（不用短除法）、剪正方形用一格一格鋪來數）
const { R } = require('../../math/grade.js').H;
// 連減求餘數：一直減到不夠減
const rem = (a, b) => { while (a >= b) a -= b; return a; };
// 連減求商
const quo = (a, b) => { let q = 0; while (a >= b) { a -= b; q++; } return q; };
// 1～n 全部試一遍的因數表
const divs = n => { const out = []; for (let d = 1; d <= n; d++) if (rem(n, d) === 0) out.push(d); return out; };
// 乘乘看：有沒有 k 使 x×k＝n
const isFac = (x, n) => { for (let k = 1; k * x <= n; k++) if (k * x === n) return true; return false; };
// 幾張因數表取交集
const common = (...ns) => divs(ns[0]).filter(d => ns.every(n => divs(n).includes(d)));
const big = xs => xs[xs.length - 1];
// 性質句子：用因數表直接檢查真假
const truth = s => {
  switch (s.k) {
    case 'one': return isFac(1, s.n);
    case 'self': return big(divs(s.n)) === s.n;
    case 'pair': return isFac(s.a, s.n) && isFac(s.x, s.n);
    case 'cf1': return common(s.n, s.m).includes(1);
    case 'cfg': return common(s.n, s.m).every(d => isFac(d, s.x));
    case 'dbl': return isFac(s.x, s.n);
    case 'cnt': return divs(s.n).length === s.x;
    case 'gl': return big(common(s.n, s.m)) === s.x;
    case 'only': return common(s.n, s.m).length === 1;
    case 'small': return divs(s.n)[0] === s.x;
  }
  throw new Error('unknown statement ' + s.k);
};
// 正方形邊長 s 鋪滿 L×W：一格一格往右、往下鋪，數用了幾塊（鋪不剛好回 -1）
const tile = (L, W, s) => { let n = 0, x = 0, y = 0; for (y = 0; y + s <= W; y += s) for (x = 0; x + s <= L; x += s) n++; return rem(L, s) || rem(W, s) ? -1 : n; };
module.exports = {
  divis: v => { const p = v.ps.find(p => (rem(p[0], p[1]) === 0) === v.yes); return p[0] + '÷' + p[1]; },
  isfac: v => v.cand.find(x => isFac(x, v.N) === v.yes),
  count: v => R(divs(v.N).length),
  pair: v => { for (let k = 1; k <= v.N; k++) if (v.a * k === v.N) return R(k); },
  gcd: v => R(big(common(v.a, v.b))),
  facs: v => v.cand.filter(x => isFac(x, v.N)),
  cf: v => v.cand.filter(x => divs(v.a).includes(x) && divs(v.b).includes(x)),
  cfn: v => R(common(v.a, v.b).length),
  // 由大往小試：最多幾份
  share: v => { let k = Math.min(v.A, v.B); while (rem(v.A, k) || rem(v.B, k)) k--; return v.two ? [R(k), R(quo(v.A, k)), R(quo(v.B, k))] : R(k); },
  gcd3: v => R(big(common(v.a, v.b, v.c))),
  sq: v => { let s = v.W; while (tile(v.L, v.W, s) < 0) s--; return R(v.ask === 's' ? s : tile(v.L, v.W, s)); },
  prop: v => { const hit = v.st.filter(s => truth(s) === v.right); if (hit.length !== 1) throw new Error('prop: ' + hit.length + ' hits'); return hit[0]; }
};
