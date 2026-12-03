// 七上 3-2 解一元一次方程式：驗算（另一種算法：把題目印出來的方程式轉成 JS，用 x＝0、1 算出兩邊的差 f(x) 求根，再「代回原式」確認兩邊相等；
// 找錯步題逐行解出每一行的解，必須剛好有一步讓解改變（＝注入的錯誤恰好一步）；反求 a 用暴力試 −60～60）。
const { R } = require('../../math/grade.js').H;
const { _ev: ev, _toR: toR } = require('./g7a9.js');
const close = (a, b) => Math.abs(a - b) < 1e-9;
const sides = (s) => s.split('＝');
const diff = (s, vars) => { const [l, r] = sides(s); return ev(l, vars) - ev(r, vars); };
// 解方程式：f(x)＝左−右 是一次的，根＝−f(0)/(f(1)−f(0))；代回去不成立就回 null
const solve = s => { const f0 = diff(s, { x: 0 }), f1 = diff(s, { x: 1 }); if (close(f1, f0)) return null; const x = -f0 / (f1 - f0); return close(diff(s, { x }), 0) ? x : null; };
const solveR = s => { const x = solve(s); return x == null ? null : toR(x); };
// 找錯步：eqs[0]＝原題，eqs[1..4]＝四步；回「解第一次改變的那一步」，改變不只一次（或沒改變）→ null
const wrongStep = eqs => { const xs = eqs.map(solve); const ch = []; for (let j = 1; j < xs.length; j++) if (xs[j] == null || !close(xs[j], xs[j - 1])) ch.push(j); return ch.length === 1 ? ch[0] : null; };
const findA = (eq, s) => { for (let a = -60; a <= 60; a++) if (close(diff(eq, { x: s, a }), 0)) return R(a); return null; };
module.exports = {
  issol: v => v.cand.filter(e => close(diff(e, { x: v.s }), 0)),
  one: v => solveR(v.eq), two: v => solveR(v.eq), both: v => solveR(v.eq), par: v => solveR(v.eq), den: v => solveR(v.eq), dec: v => solveR(v.eq),
  step: v => wrongStep(v.eqs), dstep: v => wrongStep(v.eqs),
  rev: v => findA(v.eq, v.s),
  // 理解關卡
  // 每種做法最後得到的 x，代回 ax＋b＝c 成立的才是對的做法（剛好一個）
  'g7a10-x1': v => { const got = { 'sub-div': (v.c - v.b) / v.a, one: v.c / v.a, 'add-div': (v.c + v.b) / v.a, 'sub-mul': (v.c - v.b) * v.a };
    const ok = Object.keys(got).filter(k => close(v.a * got[k] + v.b, v.c)); return ok.length === 1 ? ok[0] : null; },
  // 平衡時 x＝(c−b)/a；左邊拿走 rm 個砝碼後兩邊重量比一比，重的那邊沉
  'g7a10-x2': v => { const x = (v.c - v.b) / v.a, L = v.a * x + v.b - v.rm, Rt = v.c; return L < Rt ? 'right' : L > Rt ? 'left' : 'even'; },
  'g7a10-x3': v => solveR(v.eq),
  'g7a10-x4': v => wrongStep(v.eqs) || 0,
  'g7a10-x5': v => solveR(v.eq)
};
