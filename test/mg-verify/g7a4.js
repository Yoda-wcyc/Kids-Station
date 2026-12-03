// g7a4 驗算（另一種算法）：次方用 Math.pow 浮點數；比大小解析題目上的上標字串；科學記號用「數字字串搬小數點」重算
const H = require('../../math/grade.js').H, { R } = H;
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const unsup = s => +s.split('').map(c => (c === '⁻' ? '-' : SUP.indexOf(c))).join('');
const RI = x => { const k = Math.round(x); if (Math.abs(x - k) > 1e-9) throw new Error('not integer ' + x); return R(k); };
// '−2⁴'、'(−3)²'、'5³' → 值
const powStr = s => { const m = /^(−?)(?:\(−(\d+)\)|(\d+))([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/.exec(s); const b = m[2] ? -m[2] : +m[3], v = Math.pow(b, unsup(m[4])); return m[1] ? -v : v; };
// 數字字串 → 科學記號 [a, n]：digits＝去掉小數點和前後的 0，n＝第一個非 0 數字的位置
const toSci = str => {
  const [ip, fp = ''] = str.split('.'), all = ip + fp, first = all.search(/[1-9]/), digits = all.slice(first).replace(/0+$/, '');
  return [H.fromDec(digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '')), ip.length - 1 - first];
};
// 科學記號 'c×10ⁿ' → 浮點數
const sciVal = s => { const [c, e] = s.split('×10'); return parseFloat(c) * Math.pow(10, unsup(e)); };
// 有理數 a 的小數字串，小數點往右搬 e 位（e 負＝往左）
const shift = (a, e) => {
  let [ip, fp = ''] = H.toDec(a).split('.');
  if (e >= 0) { fp = fp.padEnd(e, '0'); ip += fp.slice(0, e); fp = fp.slice(e); } else { ip = ip.padStart(-e + 1, '0'); fp = ip.slice(ip.length + e) + fp; ip = ip.slice(0, ip.length + e); }
  return H.fromDec(ip + (fp ? '.' + fp : ''));
};
module.exports = {
  pow: v => RI(Math.pow(v.a, v.n)),
  powng: v => RI([Math.pow(-v.a, v.n), -Math.pow(v.a, v.n), Math.pow(-1, v.n), -Math.pow(-v.a, v.n)][v.t]),
  mix: v => RI([
    () => Math.pow(-v.a, 2) * v.b - Math.pow(v.c, 2),
    () => -Math.pow(v.a, 2) + Math.pow(-v.b, 3) / v.c,
    () => (Math.pow(-2, 3) + v.a) * v.b,
    () => v.a * Math.pow(-1, v.n) - Math.pow(v.b, v.m),
    () => Math.pow(v.a - v.b, 2) / v.c - Math.pow(v.d, 0)][v.t]()),
  cmp: v => { const l = powStr(v.L), r = powStr(v.R); return l > r ? '＞' : l < r ? '＜' : '＝'; },
  big: v => toSci(String(v.N)),
  small: v => toSci(v.str),
  back: v => shift(v.a, v.e),
  scicmp: (v, q) => q.ov.slice().sort((x, y) => (v.big ? sciVal(y) - sciVal(x) : sciVal(x) - sciVal(y)))[0],
  unit: v => { const [a, n] = toSci(String(v.X)); return [a, R(n + v.k)]; }
};
