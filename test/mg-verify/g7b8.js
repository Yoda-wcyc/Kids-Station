// 國一 七下 4-1 一元一次不等式與解的圖示：驗算（跟出題不同的算法：直接代數字進原式、整數一個一個數、照情境文字自己寫判斷式再拿每個選項逐點比對）
const H = require('../../math/grade.js').H, { R } = H;
const OPF = { '＞': (x, a) => x > a, '≥': (x, a) => x >= a, '＜': (x, a) => x < a, '≤': (x, a) => x <= a };
const opR = (l, op, r) => { const c = H.cmp(l, r); return op === '＞' ? c > 0 : op === '≥' ? c >= 0 : op === '＜' ? c < 0 : c <= 0; };
// 文字的意思（自己寫一份）
const WORDF = [[/至少|不少於|不小於|以上/, (x, a) => x >= a], [/至多|不超過|不多於|不大於|以下/, (x, a) => x <= a], [/未滿|小於/, (x, a) => x < a], [/超過|大於/, (x, a) => x > a]];
const ints = (lo, hi) => { const o = []; for (let z = lo; z <= hi; z++) o.push(z); return o; };
// 情境：照文字寫判斷式（n＝文字裡的數字，依出現順序；有理數比較）
const CTXF = [
  (x, n) => opR(H.sub(H.mul(n[0], x), n[1]), '≥', n[2]),
  (x, n) => opR(H.add(x, n[0]), '＜', n[1]),
  (x, n) => opR(H.add(n[0], H.mul(n[1], x)), '＞', n[2]),
  (x, n) => opR(H.add(n[0], H.mul(n[1], x)), '≤', n[2]),
  (x, n) => opR(H.add(H.div(x, 2), n[0]), '＞', n[1]),
  (x, n) => opR(H.add(H.mul(n[0], x), n[1]), '≤', n[2]),
  (x, n) => opR(H.add(n[0], H.mul(n[1], x)), '≥', n[2])
];
module.exports = {
  phr: (v, q) => { const f = WORDF.find(w => w[0].test(v.w))[1]; return q.ov.find(op => [v.a - 1, v.a, v.a + 1].every(x => OPF[op](x, v.a) === f(x, v.a))); },
  issol: v => v.cand.filter(x => OPF[v.op](v.a * x + v.b, v.c)),
  line: v => (OPF[v.op](v.a + 1, v.a) ? 'r' : 'l') + ',' + (OPF[v.op](v.a, v.a) ? 'f' : 'o'),
  edge: v => { const s = ints(-60, 60).filter(x => OPF[v.op](x, v.a)); return R(v.big ? Math.min(...s) : Math.max(...s)); },
  form: (v, q) => {
    const n = (v.s.match(/\d+/g) || []).map(Number), f = CTXF[v.c];
    const opt = o => x => opR(H.add(H.mul(o[0], x), o[1]), o[2], o[3]);
    const pts = ints(-100, 400).map(x => R(x)).concat(q.ov.map(o => H.div(H.sub(o[3], o[1]), o[0])));
    return q.ov.find(o => pts.every(x => opt(o)(x) === f(x, n)));
  },
  pos: v => v.cand.filter(x => (v.sg === '正' ? x > 0 : x < 0) && OPF[v.op](x, v.a)),
  cnt: v => { let c = 0; for (let x = -100; x <= 100; x++) if ((v.sg === '正' ? x > 0 : x < 0) && OPF[v.op](x, v.a)) c++; return R(c); },
  stmt: (v, q) => {
    const s = ints(-100, 100).filter(x => OPF[v.op](x, v.a)), lo = Math.min(...s), hi = Math.max(...s);
    return q.ov.find(o => (o[0] === 'only' ? s.length === 1 && s[0] === o[1] : o[0] === 'min' ? lo > -100 && lo === o[1] : hi < 100 && hi === o[1]));
  },
  cntk: v => {
    const hit = ints(-40, 40).filter(a => ints(-60, 60).filter(x => (v.sg === '正' ? x > 0 : x < 0) && OPF[v.op](x, a)).length === v.k);
    return hit.length === 1 ? R(hit[0]) : null;
  }
};
