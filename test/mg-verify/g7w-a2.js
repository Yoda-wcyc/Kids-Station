// 驗算：math/grade/g7w-a2.js（A2 應用題作者：g7a9、g7a11 模板＋g7a9／g7a10／g7a11 素養題組）
// 作法跟出題不同：應用題一律照「故事條件」從小到大暴力找答案（不解方程式）；一次式用代 x＝0、1 求係數；選式子用代幾個數比值。
// 每個 g7a11 模板另外檢查 setupOpts：正確列式代入 x 會成立，錯的列式代入都不成立（規格 §9 A2 驗收）；不符就 throw（測試記 FAIL）。
'use strict';
const { R } = require('../../math/grade.js').H;

// 把列式字串（3(x＋2)、0.8x、x/6、÷、×、−）換成 JS 算值
function ev(s, x) {
  const js = String(s).replace(/＋/g, '+').replace(/[−－]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s/g, '')
    .replace(/(\d|\)|x)(?=[x(])/g, '$1*').replace(/(\)|x)(?=\d)/g, '$1*');
  if (/[^\d.x+\-*/()]/.test(js)) throw new Error('列式有看不懂的字：' + s);
  return Function('x', '"use strict";return (' + js + ');')(x);
}
function holds(s, x) {
  const p = String(s).split('＝'); if (p.length !== 2) throw new Error('列式要剛好一個等號：' + s);
  const a = ev(p[0], x), b = ev(p[1], x);
  return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
}
function so(q, X) {
  const o = q.setupOpts; if (!o) throw new Error('沒有 setupOpts');
  if (!holds(o[0], X)) throw new Error('正確列式代 x＝' + X + ' 不成立：' + o[0]);
  o.slice(1).forEach(w => { if (holds(w[0], X)) throw new Error('錯的列式代 x＝' + X + ' 也成立：' + w[0]); });
}
function find(lo, hi, ok) { for (let x = lo; x <= hi; x++) if (ok(x)) return x; throw new Error('暴力找不到解'); }
// 一次式 f(x) → [係數, 常數]
const lin = f => [R(f(1) - f(0)), R(f(0))];
// 選式子：哪一個選項代 x＝1、2、3、7 都等於 f(x)（要剛好一個）
function pick(q, f, name) {
  const hit = q.ov.filter(s => [1, 2, 3, 7].every(x => ev(String(s).replace(new RegExp(name || 'x', 'g'), 'x'), x) === f(x)));
  if (hit.length !== 1) throw new Error('選項裡符合的式子有 ' + hit.length + ' 個');
  return hit[0];
}
// g7a11 模板：X＝暴力找到的 x，ans＝題目問的量（預設就是 x）
const w = (q, X, ans) => { so(q, X); return R(ans === undefined ? X : ans); };
const sticks = n => (n + 1) + 2 * n + 2 * n;   // 直的牆 n＋1、上下橫的 2n、屋頂 2n

module.exports = {
  // ---------- g7a9 ----------
  'g7a9-wPrice': (v, q) => q.t === 'mc' ? pick(q, x => v.a * x + v.b) : R(Array.from({ length: v.a }, () => v.x).reduce((s, y) => s + y, v.b)),
  'g7a9-wRect': v => lin(x => 2 * ((x + v.a) + x)),
  'g7a9-wAge': v => lin(x => (x + v.y) + (x + v.a + v.y)),
  'g7a9-wSave': (v, q) => q.t === 'mc' ? pick(q, x => v.b * x + v.a) : R(Array.from({ length: v.p }, () => v.b).reduce((s, y) => s + y, v.a)),
  'g7a9-wGroup': v => lin(x => v.m * x + v.s * (x - v.a)),
  'g7a9-wChange': v => lin(x => v.T - (v.a * x + v.b * v.c)),
  'g7a9-L1q1': v => R(sticks(v.n)),
  'g7a9-L1q2': (v, q) => pick(q, n => sticks(n), 'n'),
  'g7a9-L1q3': v => R(sticks(v.a) - sticks(v.b)),
  // ---------- g7a10 ----------
  'g7a10-L1q1': () => { const ans = { 品妤: 7, 阿哲: 5, 小薇: 1 }, ok = Object.keys(ans).filter(k => 3 * (ans[k] - 2) === ans[k] + 8); return ok.length === 1 ? ok[0] : '都錯'; },
  // 小薇哪一步錯：暴力找原式的解，代進每一步，第一個不成立的就是錯的那步；第 2 步再看是 −6 還是 x 沒變號（把它變號後成立的那個）
  'g7a10-L1q2': v => {
    const X = find(-50, 50, x => holds(v.eq, x)), k = v.steps.findIndex(s => !holds(s, X)) + 1;
    if (k !== 2) return 's' + k;
    return holds(v.steps[1].replace(/−\s*6/, '＋6'), X) ? 's2-6' : 's2x';
  },
  'g7a10-L1q3': v => R(3 * (v.x - 2) - (v.x + 8)),
  // ---------- g7a11 ----------
  'g7a11-wSum': (v, q) => w(q, v.i ? find(1, 500, y => y + v.k * y + v.b === v.N) : find(1, 500, x => x + (x + v.a) === v.N)),
  'g7a11-wBuy': (v, q) => w(q, find(1, 1000, p => v.M - v.n * p - (v.i ? v.b : 0) === v.c)),
  'g7a11-wConsec': (v, q) => { const X = v.i ? find(0, 300, x => x % 2 === 0 && x + (x + 2) + (x + 4) === v.S) : find(0, 300, x => x + (x + 1) + (x + 2) === v.S); return w(q, X, v.i ? X + 4 : X); },
  'g7a11-wPerim': (v, q) => { const X = find(1, 300, y => 2 * (y + y + v.a) === v.P); return w(q, X, v.i ? X + v.a : X); },
  'g7a11-wWeek': (v, q) => w(q, v.i ? find(0, 500, t => v.A1 + v.b1 * t === v.A2 + v.b2 * t) : find(0, 500, t => v.A + v.b * t === v.T)),
  'g7a11-wSeat': (v, q) => w(q, v.i ? find(1, 200, x => v.c * x + v.s === v.S) : find(1, 200, x => v.c * (x - v.m) === v.S)),
  'g7a11-wDisc': (v, q) => w(q, find(1, 10000, y => y * v.pr === (v.P + (v.i ? v.cp : 0)) * 100)),
  'g7a11-wTank': (v, q) => w(q, v.i ? find(0, 500, t => v.A1 - v.p * t === v.A2 + v.q * t) : find(0, 500, t => v.A + v.p * t - v.q * t === v.T)),
  'g7a11-wAge': (v, q) => w(q, v.i ? find(0, v.S, t => v.D - t === v.k * (v.S - t)) : find(0, 80, t => v.D + t === v.k * (v.S + t))),
  'g7a11-wLegs': (v, q) => w(q, find(0, v.N, x => (v.i ? 3 : 4) * x + 2 * (v.N - x) === v.L)),
  'g7a11-wTree': (v, q) => w(q, v.i ? find(1, 500, x => v.g * x === v.L) : find(2, 500, x => v.g * (x - 1) === v.L)),
  'g7a11-wTicket': (v, q) => { const X = find(0, v.n, x => v.S * x + v.F * (v.n - x) === v.T); return w(q, X, v.i ? v.n - X : X); },
  'g7a11-wAvg': (v, q) => w(q, find(0, 100, x => v.n * v.a + x === (v.n + 1) * v.b)),
  'g7a11-wBox': (v, q) => { const X = find(1, 1000, x => v.cb * (x + v.d) + v.cp * x === v.T); return w(q, X, v.i ? X + v.d : X); },
  'g7a11-wStep': (v, q) => { const X = find(1, 2000, x => v.s * x === v.t * (x + v.d)); return w(q, X, v.i ? X + v.d : X); },
  'g7a11-wCoin': (v, q) => { const hi = v.i ? 10 : 50, lo = v.i ? 5 : 10; return w(q, find(0, v.N, x => hi * x + lo * (v.N - x) === v.T)); },
  'g7a11-wShare': (v, q) => { const X = find(1, 200, y => v.a * y + v.b === v.c * y - v.d); return w(q, X, v.i ? v.a * X + v.b : X); },
  'g7a11-wTrip': (v, q) => w(q, v.i ? find(1, 500, t => v.p * t === v.q * (t + v.m)) : find(1, 500, t => v.p * t + v.q * t === v.D)),
  'g7a11-wWork': (v, q) => w(q, v.i ? find(0, 100, y => v.m * v.b + y * v.a === v.a * v.b) : find(1, 100, x => x * v.q + x * v.p === v.p * v.q)),
  'g7a11-wDigit': (v, q) => { const X = find(1, 9, t => { const u = v.s - t; return u >= 1 && u <= 9 && (v.i ? (10 * t + u) - (10 * u + t) : (10 * u + t) - (10 * t + u)) === v.D; }); return w(q, X, 10 * X + (v.s - X)); },
  'g7a11-L1q1': v => R(80 * v.n),
  'g7a11-L1q2': () => R(find(0, 100, n => 80 * n === 300 + 30 * n)),
  'g7a11-L1q3': v => { const A = 80 * v.n, B = 300 + 30 * v.n; return A === B ? '一樣' : (B < A ? '乙' : '甲') + Math.abs(A - B); },
  'g7a11-L2q1': v => R(v.p * v.n),
  'g7a11-L2q2': v => R(find(0, 500, x => 40 * 85 + 30 * x + 25 * 60 === v.T)),
  'g7a11-L2q3': v => R(find(0, 1000, x => v.p * x - v.c * x === v.g))
};
