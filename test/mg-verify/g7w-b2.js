// 七下應用題作者 A4（math/grade/g7w-b2.js）的驗算：鍵＝'<節>-<k>'；素養題組小題鍵＝小題 id。
// 出題用有理數「先選答案再倒推」；這裡一律用另一種算法：暴力一個一個試、浮點數、照字面意思判斷（不重用出題的式子）。
const { R } = require('../../math/grade.js').H;
const num = x => (Array.isArray(x) ? x[0] / x[1] : x);
const r100 = x => R(Math.round(x * 100), 100);                          // 浮點 → 到小數第 2 位的有理數
const findInt = (ok, lo = 0, hi = 100000) => { for (let x = lo; x <= hi; x++) if (ok(x)) return R(x); return null; };
const firstInt = (ok, lo = 0) => { let x = lo; while (!ok(x)) x++; return R(x); };   // 不等式：最小的整數解
const lastInt = (ok, lo = 0) => { let x = lo; while (ok(x + 1)) x++; return R(x); };  // 不等式：最大的整數解
const sum = a => a.reduce((s, x) => s + x, 0);
const sorted = a => a.slice().sort((x, y) => x - y);
const median = a => { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const modeOf = a => { const c = {}; a.forEach(x => (c[x] = (c[x] || 0) + 1)); let best = null; Object.keys(c).forEach(k => { if (best === null || c[k] > c[best]) best = k; }); return +best; };
// 三點測試推不等號：allowed(界線−1)、allowed(界線)、allowed(界線＋1)
const sym = (al, h) => ({ '011': '≥', '001': '＞', '110': '≤', '100': '＜' })[[al(h - 1), al(h), al(h + 1)].map(b => (b ? 1 : 0)).join('')];
// 正比反比：看比值、乘積是不是都一樣
const relOf = (xs, ys) => { const pr = xs.every((x, i) => ys[i] * xs[0] === ys[0] * x), iv = xs.every((x, i) => x * ys[i] === xs[0] * ys[0]); return pr && iv ? '既成正比也成反比' : pr ? '成正比' : iv ? '成反比' : '都不是'; };
// 圖形的對稱軸條數：頂點對中心，試 0°～179° 每 1° 的直線反射，頂點集合要對到自己
const axes = pts => { let n = 0; for (let d = 0; d < 180; d++) { const t = d * Math.PI / 180, c = Math.cos(2 * t), s = Math.sin(2 * t); if (pts.every(([x, y]) => pts.some(([u, v]) => Math.abs(x * c + y * s - u) < 1e-9 && Math.abs(x * s - y * c - v) < 1e-9))) n++; } return n; };

module.exports = {
  /* g7b6 比例式 */
  'g7b6-wRecipe': v => findInt(x => x > 0 && v.a * x === v.b * v.A),
  'g7b6-wMap': v => (v.i === 0 ? r100(v.c * v.S / 100000) : r100(num(v.km) * 100000 / v.S)),
  'g7b6-wDrink': v => findInt(m => m > 0 && (v.T - m) * v.q === m * v.p, 1, v.T),
  'g7b6-wPrize': v => findInt(z => { const y = z * v.c / v.d, x = y * v.a / v.b; return z > 0 && Math.abs(x + y + z - v.T) < 1e-9; }, 1, v.T),
  'g7b6-wShadow': v => r100(v.S * v.h / v.s),
  'g7b6-wClass': v => findInt(x => x > 0 && (x + v.d) * v.b === x * v.a, 1, 200),
  'g7b6-wGear': v => { for (let n = 1; n < 1000; n++) if ((6 + v.S) * n === v.T) return R(v.S * n); return null; },
  'g7b6-wPhoto': v => r100(v.L * v.w / v.l),
  'g7b6-L1q1': v => R(v.f * v.n / 12),
  'g7b6-L1q2': v => { let m = v.m.slice(); for (let g = Math.min(...m); g > 1; g--) if (m.every(x => x % g === 0)) { m = m.map(x => x / g); break; } return m.join(':'); },
  'g7b6-L1q3': v => R(v.b / v.per * v.n),

  /* g7b7 正比與反比 */
  'g7b7-wFuel': v => r100(v.b / v.a * v.c),
  'g7b7-wWork': v => findInt(x => x > 0 && v.c * x === v.a * v.b),
  'g7b7-wSpeed': v => r100(v.v1 * v.t1 / 60 / v.v2 * 60),
  'g7b7-wShare': v => findInt(y => y > 0 && y * v.m === v.n * v.a),
  'g7b7-wPrint': v => relOf(v.xs, v.ys),
  'g7b7-wTap': v => findInt(x => x > 0 && v.b * x === v.a * v.t),
  'g7b7-wStall': v => relOf(v.xs, v.ys),
  'g7b7-wMapDist': v => (v.i === 0 ? r100(num(v.b) / v.a) : r100(num(v.b) / v.a * v.c)),
  'g7b7-wStep': v => findInt(n => n > 0 && n * v.b === v.a * v.c),
  'g7b7-wSpring': v => (v.i === 0 ? r100(v.b * num(v.c) / v.a) : r100(num(v.e) * v.a / v.b)),
  'g7b7-wPizza': v => findInt(y => y > 0 && y * v.c === v.a * v.ya),
  'g7b7-wWalk': v => { const sp = v.k / v.x1; let t = 0; while (sp * (v.m + t) < v.D) t++; return R(t); },
  'g7b7-L1q1': v => relOf(v.x, v.y),
  'g7b7-L1q2': v => r100(v.y[1] / v.x[1]),
  'g7b7-L1q3': v => R((v.T / v.n) * v.n * v.per),

  /* g7b8 不等式與解的圖示：照規定的字面意思寫 allowed(x)，再用三點測試推不等號 */
  'g7b8-wHeight': v => sym([x => x >= v.h, x => !(x < v.h), x => !(x > v.h), x => x < v.h, x => x > v.h][v.kind], v.h),
  'g7b8-wLift': v => v.cand.filter(n => { let w = 0; for (let i = 0; i < n; i++) w += 60; return w <= v.W; }),
  'g7b8-wTicket': v => sym([x => x < v.n, x => x >= v.n, x => x <= v.n, x => x > v.n][v.kind], v.n),
  'g7b8-wScore': v => { const al = [x => x >= v.s, x => x > v.s, x => x < v.s, x => x <= v.s][v.kind]; return (al(v.s + 1) ? 'r' : 'l') + (al(v.s) ? 'f' : 'o'); },
  'g7b8-wBudget': v => v.p + 'x＋' + v.q + ' ' + sym(cost => cost <= v.M, v.M) + ' ' + v.M,   // 「錢夠」→ 推出符號
  'g7b8-wSpeedLim': v => v.cand.filter(x => x * 3.6 <= v.v + 1e-9),
  'g7b8-L1q1': v => sym(x => x >= v.n, v.n),
  'g7b8-L1q2': v => v.h.filter(x => x < v.lim),
  'g7b8-L1q3': v => { const al = x => x > v.n; return (al(v.n + 1) ? 'r' : 'l') + (al(v.n) ? 'f' : 'o'); },

  /* g7b9 不等式應用：一個一個試整數 */
  'g7b9-wNoLoss': v => firstInt(x => v.p * x >= v.C),
  'g7b9-wMaxBuy': v => lastInt(x => v.q + v.p * x <= v.M),
  'g7b9-wPhone': v => firstInt(x => v.b + v.q * x < v.a + v.p * x),
  'g7b9-wBus': v => firstInt(x => v.c * x >= v.N),
  'g7b9-wExam': v => firstInt(x => v.a * x - v.b * (v.T - x) >= v.S),
  'g7b9-wSave': v => firstInt(x => v.A + v.w * x >= v.P),
  'g7b9-wGroup': v => firstInt(x => v.p * x > v.g * v.n, 1),
  'g7b9-wBox': v => lastInt(x => v.b + v.m * x <= v.L * 1000),
  'g7b9-wFair': v => firstInt(x => (v.p - v.c) * x - v.f >= v.G),
  'g7b9-wPower': v => lastInt(x => v.e * num(v.u) * x <= v.B + 1e-9),
  'g7b9-wAllow': v => firstInt(x => (v.a - v.s) * x > v.P),
  'g7b9-wLap': v => firstInt(x => v.L * (v.k + x) >= v.D),
  'g7b9-L1q1': v => R(100 + v.n),
  'g7b9-L1q2': () => '100＋x ＜ 2x',
  'g7b9-L1q3': v => firstInt(x => v.fee + v.b * x < v.a * x),

  /* g7b10 統計圖表：照資料特徵選（兩種分類 → 列聯表；連續分組 → 直方圖；時間 → 折線圖；占全體且不複選 → 圓形圖；其他 → 長條圖） */
  ...Object.fromEntries(['wTrend', 'wPart', 'wCompare', 'wDist', 'wCross', 'wMulti'].map(k => ['g7b10-' + k, v => (v.two ? '列聯表' : v.cont ? '直方圖' : v.time ? '折線圖' : v.whole && !v.multi ? '圓形圖' : '長條圖')])),
  'g7b10-L1q1': v => ['0-2', '2-4', '4-6', '6-8', '8-10'][v.n.indexOf(Math.max(...v.n))],
  'g7b10-L1q2': v => r100((v.n[0] + v.n[1]) / sum(v.n) * 100),
  'g7b10-L1q3': v => r100(v.n[v.k] / sum(v.n) * 360),
  'g7b10-L2q1': v => r100(v.kg[v.k] / sum(v.kg) * 100),
  'g7b10-L2q2': v => Math.round(v.kg[v.k] / sum(v.kg) * 360) + '°',
  'g7b10-L2q3': v => r100((v.kg[v.k] + v.add) / (sum(v.kg) + v.add) * 100),

  /* g7b11 統計數據 */
  'g7b11-wQuiz': v => r100(sum(v.xs) / v.xs.length),
  'g7b11-wMedian': v => r100(median(v.xs)),
  'g7b11-wMode': v => R(modeOf([].concat(...v.sz.map((s, i) => Array(v.cs[i]).fill(s))))),
  'g7b11-wTable': v => { const all = [].concat(...v.cs.map((c, i) => Array(c).fill(i))); return r100(sum(all) / all.length); },
  'g7b11-wNeed': v => findInt(t => (sum(v.xs) + t) === v.b * 5, 0, 100),
  'g7b11-wBest': v => { const m = sum(v.xs) / v.xs.length, md = median(v.xs); return Math.abs(m - md) > md * 0.2 ? '中位數' : '平均數'; },
  'g7b11-L1q1': v => R(median(v.t)),
  'g7b11-L1q2': v => r100(sum(v.t) / v.t.length),
  'g7b11-L1q3': v => {
    const mA = sum(v.A) / 7, mB = sum(v.B) / 7, s = [mA > mB && Math.max(...v.A) === 20 && median(v.A) < mB, median(v.A) > median(v.B), modeOf(v.A) === 6 && modeOf(v.B) === 6, mB - median(v.B) === 1];
    return s.filter(Boolean).length === 1 ? s.indexOf(true) : null;
  },

  /* g7b12～b14 題組 */
  'g7b12-L1q1': v => ['學校', '公園', '圖書館 T', '市場'].filter((n, i) => v.A[i] === v.B[i]),
  'g7b12-L1q2': v => R(v.PA),
  'g7b12-L1q3': v => (v.on ? 'TM' : null),
  'g7b13-L1q1': v => { const ax = { A: 1, H: 2, N: 0, S: 0, X: 2, Z: 0, E: 1 }; return v.L.filter(c => ax[c] > 0); },
  'g7b13-L1q2': () => R(axes([[-2, -3], [-2, 3], [2, -3], [2, 3], [-2, 0], [2, 0]])),   // H 的端點與橫槓端點
  'g7b13-L1q3': () => axes([[0, 2], [3, 0], [0, -2], [-3, 0]]) + ' 條',                  // 不是正方形的菱形
  'g7b14-L1q1': v => R(sum(v.h.flat())),
  'g7b14-L1q2': v => [0, 1, 2].map(j => Math.max(...v.h.map(row => row[j]))).join(','),
  'g7b14-L1q3': v => R(sum(v.top.map(row => sum(row.map((t, j) => t * v.front[j])))))
};
