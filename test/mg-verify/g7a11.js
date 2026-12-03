// 七上 3-3 一元一次方程式的應用：驗算（另一種算法：從 −100 到 200 一個一個試哪個數讓文字敘述成立；選列式題把每個選項的方程式代好幾個 x，
// 跟「題意的左邊−右邊」比，必須剛好一個一樣；連續數用迴圈列出來加）。
const { R } = require('../../math/grade.js').H;
const { _ev: ev } = require('./g7a9.js');
const close = (a, b) => Math.abs(a - b) < 1e-9;
const diff = (s, x) => { const [l, r] = s.split('＝'); return ev(l, { x }) - ev(r, { x }); };
const only = (opts, g) => { const hit = opts.filter(o => { try { return [0, 1, 3, 7, -5].every(x => close(diff(o, x), g(x))); } catch (e) { return false; } }); return hit.length === 1 ? hit[0] : null; };
const tryN = ok => { for (let n = -100; n <= 200; n++) if (ok(n)) return R(n); return null; };
module.exports = {
  times: v => tryN(n => v.a * n - v.b === v.c * n + v.d),
  both: v => tryN(n => v.a * n - v.b === v.c * n + v.d),
  pick: (v, q) => only(q.ov, x => (v.a * x - v.b) - (v.c * x + v.d)),
  mid: (v, q) => only(q.ov, x => { let s = 0; for (let j = 0; j < v.n; j++) s += x - (v.n - 1) / 2 + j; return s - v.S; }),
  cons: v => { for (let lo = -99; lo < 200; lo++) if (Math.abs(lo % 2) === (v.odd ? 1 : 0) && lo + lo + 2 + lo + 4 === v.S) return R(lo + 4); return null; },
  ask: v => { const y = tryN(n => n + (v.k * n + v.p) === v.S); return y && R(v.k * y[0] + v.p); },
  'g7a11-x1': (v, q) => only(q.ov, x => (x + (v.k * x + v.p)) - v.S),
  'g7a11-x2': v => R(v.k * v.x + v.p)
};
