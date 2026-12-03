// 七下應用題作者 A3（math/grade/g7w-b1.js）的驗算：一律暴力列舉／逐步模擬，跟出題的「先選答案再倒推」不同算法。
// 鍵＝'<節>-<k>'（模板）、小題 id（素養題組，選用）。回傳：num＝值、nums＝值陣列、mc＝正確選項的值、set＝全部正解的值。
const { R } = require('../../math/grade.js').H;

// 在範圍內暴力找 (x, y)：要剛好一組，不然丟錯（正解唯一）
function only(xr, yr, ok) {
  const out = [];
  for (let x = xr[0]; x <= xr[1]; x++) for (let y = yr[0]; y <= yr[1]; y++) if (ok(x, y)) out.push([x, y]);
  if (out.length !== 1) throw new Error('解不唯一：' + out.length + ' 組');
  return out[0];
}
// 聯立題（g7b3）：暴力解出的答案要讓正確列式兩式都成立，錯的列式代回不能兩式都成立；setupOpts 要跟列式一樣多
function pair(v, q, p) {
  const x = p[0], y = p[1], h = e => e[0] * x + e[1] * y === e[2];
  if (!(h(v.sys[0][0]) && h(v.sys[0][1]))) throw new Error('正確列式代回不成立');
  v.sys.slice(1).forEach(w => { if (h(w[0]) && h(w[1])) throw new Error('錯的列式代回也成立'); });
  if (!q.setupOpts || q.setupOpts.length !== v.sys.length) throw new Error('setupOpts 數量不對');
  return q.t === 'mc' ? x + '|' + y : [R(x), R(y)];
}
const sum = (v, q) => pair(v, q, only([0, v.n], [0, v.n], (x, y) => x + y === v.n && v.a * x + v.b * y === v.T));
const step = (from, n, d) => { let p = from; for (let i = 0; i < n; i++) p += d; return p; };   // 一格一格走
const shoelace = ps => Math.abs(ps.reduce((s, p, i) => { const q = ps[(i + 1) % ps.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0));   // 2 倍面積
const posSols = (a, b, T) => { const out = []; for (let x = 1; a * x < T; x++) for (let y = 1; a * x + b * y <= T; y++) if (a * x + b * y === T) out.push([x, y]); return out; };

module.exports = {
  // ---------- g7b1 ----------
  'g7b1-wPen': v => v.a + 'x＋' + v.b + 'y＝' + v.T,
  'g7b1-wLegs': v => { for (let y = 0; y <= v.ft; y++) if (2 * v.c + 4 * y === v.ft) return R(y); },
  'g7b1-wTicket': v => { for (let y = 0; y <= 100; y++) if (v.a * v.c + v.b * y === v.T) return R(y); },
  'g7b1-wCoin': v => R(posSols(10, 50, v.T).length),
  'g7b1-wPack': v => posSols(v.a, v.b, v.N).map(p => p[0] + ',' + p[1]),
  'g7b1-wBall': v => R(Math.max(...posSols(2, 3, v.S).map(p => p[1]))),
  'g7b1-wTea': v => { if (v.a * v.p + v.b * v.q !== v.T) throw new Error('不是解'); return v.p + ',' + v.q; },
  'g7b1-wStamp': v => R(Math.min(...posSols(5, 12, v.T).map(p => p[0]))),
  'g7b1-L1q1': v => v.p[0] + 'x＋' + v.p[1] + 'y＝' + v.T,
  'g7b1-L1q2': v => R(posSols(v.p[0], v.p[1], v.T).length),
  'g7b1-L1q3': v => R(Math.max(...posSols(v.p[0], v.p[1], v.T).map(p => p[0]))),
  // ---------- g7b2 ----------
  'g7b2-L1q1': () => (3 * 2 - (-1) !== 5 ? '②' : '?'),   // 正確是 6y−(−y)＝7y，小婷寫 5y
  'g7b2-L1q2': v => only([-20, 20], [-20, 20], (x, y) => x * v.s[0][0] + y * v.s[0][1] === v.s[0][2] && x * v.s[1][0] + y * v.s[1][1] === v.s[1][2]).map(n => R(n)),
  'g7b2-L1q3': v => {   // 哪一種做法加減完有一個係數變 0
    const e1 = v.s[0], e2 = v.s[1], mul = (e, k) => e.map(c => c * k), add = (a, b, s) => a.map((c, i) => c + s * b[i]);
    const ways = { '2x3+': add(e1, mul(e2, 3), 1), '1x2+': add(mul(e1, 2), e2, 1), '2x3-': add(mul(e2, 3), e1, -1), '1x3+': add(mul(e1, 3), e2, 1) };
    const ok = Object.keys(ways).filter(k => ways[k][0] === 0 || ways[k][1] === 0);
    if (ok.length !== 1) throw new Error('做法不唯一'); return ok[0];
  },
  // ---------- g7b3 ----------
  'g7b3-wChick': (v, q) => pair(v, q, only([0, v.h], [0, v.h], (x, y) => x + y === v.h && 2 * x + 4 * y === v.ft)),
  'g7b3-wGoods': sum, 'g7b3-wTicket': sum, 'g7b3-wPack': sum, 'g7b3-wBus': sum, 'g7b3-wSeat': sum, 'g7b3-wQuiz': sum,
  'g7b3-wCoin': (v, q) => pair(v, q, only([0, v.n], [0, v.n], (x, y) => x + y === v.n && 10 * x + 50 * y === v.T)),
  'g7b3-wSumDiff': (v, q) => pair(v, q, only([0, v.T], [0, v.T], (x, y) => x + y === v.T && x - y === v.D)),
  'g7b3-wGame': (v, q) => pair(v, q, only([0, v.N], [0, v.N], (x, y) => x + y === v.N && 2 * x + y === v.S)),
  'g7b3-wDigit': (v, q) => { const out = []; for (let n = 10; n <= 99; n++) { const t = Math.floor(n / 10), o = n % 10; if (t + o === v.s && (10 * o + t) - n === v.D) out.push([t, o]); } if (out.length !== 1) throw new Error('解不唯一'); return pair(v, q, out[0]); },
  'g7b3-wAge': (v, q) => pair(v, q, only([1, 100], [1, 100], (x, y) => x + y === v.S && x + v.m === v.k * (y + v.m))),
  'g7b3-wShare': (v, q) => pair(v, q, only([1, 100], [1, 1000], (x, y) => y === v.a * x + v.m && y === v.b * x - v.k)),
  'g7b3-wRect': (v, q) => pair(v, q, only([1, v.P], [1, v.P], (x, y) => 2 * (x + y) === v.P && x === 2 * y - v.c)),
  'g7b3-wSave': (v, q) => { let hit = null, c = 0; for (let x = 0; x <= v.T; x++) { const y = v.T - x; if (2 * x - y === v.D) { hit = [x, y]; c++; } } if (c !== 1) throw new Error('解不唯一'); return pair(v, q, hit); },
  'g7b3-wShip': (v, q) => pair(v, q, only([0, 500], [0, 200], (x, y) => x + v.w1 * y === v.c1 && x + v.w2 * y === v.c2)),
  'g7b3-wBoat': (v, q) => pair(v, q, only([1, 60], [1, 60], (x, y) => (x + y) * v.t1 === v.d1 && (x - y) * v.t2 === v.d2)),
  'g7b3-wJuice': (v, q) => pair(v, q, only([0, 60], [0, 60], (x, y) => v.p1 * x + v.p2 * y === v.A && v.q1 * x + v.q2 * y === v.O)),
  'g7b3-wWalk': (v, q) => pair(v, q, only([0, v.T], [0, v.T], (x, y) => x + y === v.T && v.v1 * x + v.v2 * y === v.D)),
  'g7b3-wMove': (v, q) => pair(v, q, only([1, 80], [1, 80], (x, y) => x - v.m === y + v.m && x + v.k === 2 * (y - v.k))),
  'g7b3-L1q1': () => { const [x, y] = only([0, 60], [0, 60], (x, y) => x + y === 60 && 35 * x + 25 * y === 1760); const S = { ok: [[1, 1, 60], [35, 25, 1760]], swap: [[1, 1, 60], [25, 35, 1760]], tot: [[1, 1, 1760], [35, 25, 60]], diff: [[1, -1, 60], [35, 25, 1760]] }; return Object.keys(S).filter(k => S[k].every(e => e[0] * x + e[1] * y === e[2]))[0]; },
  'g7b3-L1q2': v => only([0, v.n], [0, v.n], (x, y) => x + y === v.n && 35 * x + 25 * y === v.T).map(n => R(n)),
  'g7b3-L1q3': v => { for (let z = 0; z <= 100; z++) if (35 * z + 25 * 2 * z === v.T2) return R(z + only([0, 60], [0, 60], (x, y) => x + y === 60 && 35 * x + 25 * y === 1760)[0]); },
  'g7b3-L2q1': () => { const [x, y] = only([0, 7], [0, 7], (x, y) => x + y === 7 && 40 * x + 25 * y === 235); const S = { ok: [[1, 1, 7], [40, 25, 235]], swap: [[1, 1, 7], [25, 40, 235]], tot: [[1, 1, 235], [40, 25, 7]], fee: [[1, 1, 7], [11000, 7500, 235]] }; return Object.keys(S).filter(k => S[k].every(e => e[0] * x + e[1] * y === e[2]))[0]; },
  'g7b3-L2q2': v => only([0, v.n], [0, v.n], (x, y) => x + y === v.n && 40 * x + 25 * y === v.T).map(n => R(n)),
  'g7b3-L2q3': () => { const [x, y] = only([0, 7], [0, 7], (x, y) => x + y === 7 && 40 * x + 25 * y === 235); let big = 0; while (big * 40 < 235) big++; return R(x * 11000 + y * 7500 - big * 11000); },
  // ---------- g7b4 ----------
  'g7b4-wSeat': v => [R(step(v.a, v.m, v.back ? 1 : -1)), R(step(v.b, v.n, v.back ? 1 : -1))],
  'g7b4-wMap': v => [R((v.p * 100 - v.w * 100) / 100), R((v.q * 100 - v.s * 100) / 100)],
  'g7b4-wTreasure': v => R(shoelace([[v.x1, v.y0], [v.x2, v.y0], [v.xc, v.yc]]), 2),
  'g7b4-L1q1': v => (v.p[0] > 0 ? (v.p[1] > 0 ? 1 : 4) : (v.p[1] > 0 ? 2 : 3)),
  'g7b4-L1q2': v => R(Math.abs(v.b[0] - v.a[0]) * 100),
  'g7b4-L1q3': v => R(shoelace(v.pts), 2),
  // ---------- g7b5 ----------
  'g7b5-wPlan': v => { for (let x = 1; x <= 100; x++) if (v.A + v.a * x === v.b * x) return [R(x), R(v.b * x)]; },
  'g7b5-wSave': v => { let p = v.A, q = v.B, w = 0; while (p !== q && w < 200) { p += v.a; q += v.b; w++; } return R(w); },
  'g7b5-wCandle': v => { let p = v.L1, q = v.L2; while (p !== q) { p -= v.s1; q -= v.s2; if (p <= 0) throw new Error('燒完了'); } return R(p); },
  'g7b5-wMeet': v => { for (let t = 1; t <= 200; t++) if (v.v1 * t + v.v2 * t === v.D) return [R(t), R(v.v1 * t)]; },
  'g7b5-L1q1': v => { for (let h = 1; h <= 24; h++) if (v.A[0] * h + v.A[1] === v.B[0] * h + v.B[1]) return h; },
  'g7b5-L1q2': v => { for (let h = 1; h <= 24; h++) if (v.A[0] * h + v.A[1] === v.B[0] * h + v.B[1]) return [R(h), R(v.B[0] * h)]; },
  'g7b5-L1q3': v => { const a = v.A[0] * v.h + v.A[1], b = v.B[0] * v.h + v.B[1]; return a === b ? 'eq' : (a < b ? 'A' : 'B') + Math.abs(a - b); }
};
