// g7a8 驗算（另一種算法）：用 BigInt 把次方真的乘出來，再數「能被底數整除幾次」得到指數；選擇題把選項字串解析回數值比對；科學記號用浮點數重新正規化。
const { R } = require('../../math/grade.js').H;
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const big = (a, e) => BigInt(a) ** BigInt(e);
const logB = (P, a) => { let n = 0; P = P < 0n ? -P : P; const b = BigInt(Math.abs(a)); while (P > 1n && P % b === 0n) { P /= b; n++; } return P === 1n ? n : NaN; };
// '2⁸'、'(−2)⁵'、'10⁴'、'7' → BigInt
const parse = s => { const m = /^(\(−?\d+\)|\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)$/.exec(s); if (!m) return null; const a = +m[1].replace(/[()]/g, '').replace('−', '-'), e = m[2] ? +m[2].split('').map(c => SUP.indexOf(c)).join('') : 1; return big(a, e); };
const pick = (q, val) => { const ok = q.ov.filter(s => parse(s) === val); return ok.length === 1 ? ok[0] : null; };
// 指數律式子的值（有理數，BigInt 分子分母）
const ratB = (n, d) => { const g = (x, y) => (y ? g(y, x % y) : x); let k = g(n < 0n ? -n : n, d); return R(Number(n / k), Number(d / k)); };
module.exports = {
  mul: v => R(logB(big(v.a, v.m) * big(v.a, v.n), v.a)),
  pw: v => { let P = 1n; for (let i = 0; i < v.n; i++) P *= big(v.a, v.m); return R(logB(P, v.a)); },
  prd: v => { const P = (big(v.p[0], v.e) * BigInt(v.p[1])) ** BigInt(v.n), rest = P / big(v.p[1], v.n); return R(logB(rest, v.p[0])); },
  dv: v => R(logB(big(v.a, v.m) / big(v.a, v.n), v.a)),
  law: (v, q) => pick(q, big(v.a, v.m) * big(v.a, v.n)),
  form: v => { let P = big(v.A, v.m) * big(v.B, v.n); return v.ps.map(p => { let e = 0; const b = BigInt(p); while (P % b === 0n) { P /= b; e++; } return R(e); }); },
  val: v => { const { a, m, n, k } = v; let num, den;
    if (v.form === 0) { num = big(a, m) * big(a, n); den = big(a, k); }
    else if (v.form === 1) { num = big(a, m) ** BigInt(n); den = big(a, k); }
    else if (/×/.test(v.q)) { num = big(a, m) * big(a, k); den = big(a, n); }
    else { num = big(a, m); den = big(a, n) * big(a, k); }
    if (den < 0n) { num = -num; den = -den; } return ratB(num, den); },
  lawmc: (v, q) => { const { a, b, m, n, k } = v; let val;
    if (v.form === 0) val = big(a, m) ** BigInt(n) * big(a, k);
    else if (v.form === 1) val = big(a, m) * big(b, m);
    else val = big(a, m) * big(a, k) / big(a, n);
    return pick(q, val); },
  cmp: v => (big(v.a, v.M) > big(v.b, v.N) ? '＞' : '＜'),
  sciop: v => { const x = v.mul ? parseFloat(v.a) * parseFloat(v.b) * 10 ** (v.m + v.n) : parseFloat(v.a) / parseFloat(v.b) * 10 ** (v.m - v.n);
    let k = Math.floor(Math.log10(x)), c = x / 10 ** k; if (c >= 9.9999995) { c /= 10; k++; } if (c < 0.9999995) { c *= 10; k--; }
    return [R(Math.round(c * 1e6), 1e6), R(k)]; },
  solve: v => { for (let x = 0; x <= 40; x++) { const L = v.form === 0 ? big(v.a, x) : v.form === 1 ? big(v.a, x) : big(v.a, x) ** BigInt(v.m);
    const Rt = v.form === 0 ? big(v.a, v.m) * big(v.a, v.n) : v.form === 1 ? big(v.a, v.t) * big(v.a, v.m) : big(v.a, v.n); if (L === Rt) return R(x); } return null; }
};
