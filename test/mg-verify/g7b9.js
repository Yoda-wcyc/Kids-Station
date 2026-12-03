// 國一 七下 4-2 解一元一次不等式與應用：驗算（跟出題不同的算法：把兩邊當函數代 x＝0、1 求斜率與零點，再代點決定方向與等號；整數逐一試；情境自己寫判斷式）
const H = require('../../math/grade.js').H, { R } = H;
const val = (t, x) => H.div(H.mul(t[0], H.add(H.mul(t[1], x), t[2])), t[3]);
const holds = (v, x) => { const c = H.cmp(val(v.L, x), val(v.R, x)); return v.op === '＞' ? c > 0 : v.op === '≥' ? c >= 0 : v.op === '＜' ? c < 0 : c <= 0; };
// 解集合：g(x)＝L−R 是一次函數，零點＝−g(0)÷(g(1)−g(0))；再代零點、零點＋1 看成不成立
const solveSet = v => {
  const g = x => H.sub(val(v.L, x), val(v.R, x)), g0 = g(0), root = H.div(H.mul(g0, -1), H.sub(g(1), g0));
  const right = holds(v, H.add(root, 1)), at = holds(v, root);
  return { root, op: right ? (at ? '≥' : '＞') : (at ? '≤' : '＜') };
};
const ints = (lo, hi) => { const o = []; for (let z = lo; z <= hi; z++) o.push(z); return o; };
const OPF = { '＞': (x, y) => x > y, '≥': (x, y) => x >= y, '＜': (x, y) => x < y, '≤': (x, y) => x <= y };
const pick = v => { const s = solveSet(v); return [s.op, s.root]; };
// 應用：照文字寫判斷式與要最多還是最少（n＝出題時的數字）
const APP = [
  [(x, n) => n[1] * x <= n[0], 'max'], [(x, n) => n[1] + n[2] * x <= n[0], 'max'], [(x, n) => n[0] * x >= n[1], 'min'], [(x, n) => n[0] * x - n[1] > n[2], 'min']
];
module.exports = {
  solve: pick, neg: pick, both: pick, par: pick,
  bd: v => solveSet(v).root,
  prop: v => {
    const f = { add: (x, k) => x + k, sub: (x, k) => x - k, mul: (x, k) => k * x, muln: (x, k) => -k * x, div: (x, k) => x / k, divn: (x, k) => x / -k }[v.kind];
    const [a, b] = v.rel === '＜' ? [2, 5] : [5, 2], A = f(a, v.k), B = f(b, v.k);
    return A > B ? '＞' : '＜';
  },
  maxint: v => { const s = ints(-300, 300).filter(x => holds(v, R(x))); return R(v.ask === 'max' ? Math.max(...s) : Math.min(...s)); },
  graph: v => { const s = solveSet(v); return (s.op === '＞' || s.op === '≥' ? 'r' : 'l') + ',' + (s.op === '≥' || s.op === '≤' ? 'f' : 'o'); },
  app: v => { const [f, goal] = APP[v.kind], s = ints(0, 2000).filter(x => f(x, v.n)); return R(goal === 'max' ? Math.max(...s) : Math.min(...s)); }
};
