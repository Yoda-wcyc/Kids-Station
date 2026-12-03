// 應用題作者 A1（math/grade/g7w-a1.js）的驗算：鍵＝'<節>-<k>'，題組小題鍵＝小題 id。
// 一律用跟出題不同的算法：浮點數、一步一步模擬（走數線、電梯、分裂）、暴力找（因數、公倍數、密碼），出題用的是有理數公式。
const { R } = require('../../math/grade.js').H;
const val = x => (Array.isArray(x) ? x[0] / x[1] : x);
const toR = x => { for (let d = 1; d <= 2000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return R(n, d); } return null; };
const walk = (from, to) => { let n = 0; const s = from < to ? 1 : -1; for (let p = from; p !== to; p += s) n++; return n; };
const argmin = xs => xs.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0])[0][1];
const argmax = xs => xs.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0])[0][1];
const sum = xs => xs.reduce((s, x) => s + x, 0);
// 浮點 → 科學記號 [a, n]（1≤a＜10），a 取到 2 位小數
const sci = x => { let n = 0; while (x >= 10 - 1e-9) { x /= 10; n++; } while (x < 1 - 1e-9) { x *= 10; n--; } return [R(Math.round(x * 100), 100), R(n)]; };
const isPrime = n => { if (n < 2) return false; for (let d = 2; d < n; d++) if (n % d === 0) return false; return true; };
const firstCommonMultiple = xs => { for (let t = 1; ; t++) if (xs.every(x => t % x === 0)) return t; };
const largestCommonDivisor = xs => { for (let d = Math.min(...xs); d >= 1; d--) if (xs.every(x => x % d === 0)) return d; };
const day5 = '一二三四五';

module.exports = {
  // ---------- g7a1 ----------
  'g7a1-wMoney': v => (Math.sign(v.s) === -1 ? '領出' : '存入') + ' ' + v.m + ' 元',
  'g7a1-wScore': v => v.names[argmin(v.sc)],
  'g7a1-wCold': v => R(walk(v.a, v.b)),
  'g7a1-wDive': v => { let p = -v.a; for (let i = 0; i < v.k; i++) p++; return R(p); },
  'g7a1-wFloor': v => { const fl = []; for (let f = -v.a; f <= v.b; f++) if (f) fl.push(f); return R(fl.length - 1); },
  'g7a1-wWater': v => ['週一', '週二', '週三', '週四'][argmin(v.v.map(Math.abs))],
  'g7a1-L1q1': v => day5.charAt(argmin(v.top)),
  'g7a1-L1q2': v => R(walk(v.top, v.mid)),
  'g7a1-L1q3': v => day5.charAt(argmax(v.top.map((t, i) => walk(t, v.mid[i])))),
  // ---------- g7a2 ----------
  'g7a2-wElev': v => { let f = v.s; for (let i = 0; i < v.a; i++) f++; for (let i = 0; i < v.b; i++) f--; for (let i = 0; i < v.c; i++) f++; return R(f); },
  'g7a2-wBank': v => R(sum([v.a, -v.b, -v.c])),
  'g7a2-wAlt': v => R(walk(-v.d, v.h)),
  'g7a2-wFreeze': v => { let t = v.b; for (let i = 0; i < v.k; i++) t--; return R(t); },
  'g7a2-wPoints': v => R(sum([v.a, -v.b, v.c, -v.d]) - v.T),
  'g7a2-wMRT': v => { let p = v.m; [-v.a, v.b, -v.c, v.d].forEach(x => { p += x; }); return R(p); },
  'g7a2-L1q1': v => { let f = v.s; v.m.forEach(x => { f += x; }); return R(f); },
  'g7a2-L1q2': v => { let f = v.s, top = f; v.m.forEach(x => { f += x; top = Math.max(top, f); }); return top; },
  'g7a2-L1q3': v => toR(sum(v.m.map(Math.abs)) * v.kwh),
  // ---------- g7a3 ----------
  'g7a3-wSnack': v => { let m = 0; for (let d = 0; d < v.n; d++) { m += v.a; m -= v.b; } return R(m); },
  'g7a3-wQuiz': v => { let s = 0; for (let i = 0; i < v.N; i++) s += i < v.x ? v.p : i < v.x + v.y ? -v.q : 0; return R(s); },
  'g7a3-wRewind': v => { let t = v.t; for (let i = 0; i < v.h; i++) t += v.k; return R(t); },
  'g7a3-wAvg': v => toR(sum(v.t) / v.t.length),
  'g7a3-wBalls': v => { let s = v.S; for (let g = 0; g < v.g; g++) { s -= v.a; s += v.b; } return R(s); },
  'g7a3-wDam': v => toR(-v.T / v.n),
  'g7a3-L1q1': v => R(3 * v.c - 2 * v.w),
  'g7a3-L1q2': v => v.names[argmin(v.c.map((c, i) => 3 * c - 2 * v.w[i]))],
  'g7a3-L1q3': v => R(3 * v.c - 3 * v.w - v.z),
  // ---------- g7a4 ----------
  'g7a4-wGerm': v => { let c = 1; for (let t = v.m; t <= 60 * v.h; t += v.m) c *= 2; return R(c); },
  'g7a4-wVirus': v => sci(v.s * Math.pow(10, v.u)),
  'g7a4-wHair': v => sci(v.c / 1e6),
  'g7a4-wStar': v => v.names[argmax(v.c.map((c, i) => c / 10 * Math.pow(10, v.ex[i])))],
  'g7a4-wPop': v => sci(v.p * Math.pow(10, v.e - 2)),
  'g7a4-wData': v => v.names[argmax([v.a10 / 10 * 1e8, v.m * 1000 * 1000, v.g10 / 10 * 1000 * 1000 * 1000, v.k * 1000])],
  'g7a4-L1q1': v => v.names[argmin(v.c.map((c, i) => c * Math.pow(10, v.e[i])))],
  'g7a4-L1q2': v => R(v.c, Math.round(Math.pow(10, -v.e))),
  'g7a4-L1q3': v => v.names.map((n, i) => [v.c[i] * Math.pow(10, v.e[i]), n]).sort((a, b) => b[0] - a[0]).map(x => x[1]).join('＞'),
  // ---------- g7a5 ----------
  'g7a5-wPrime': v => v.cand.filter(isPrime)[0],
  'g7a5-wArray': v => { let k = 0; for (let rows = 2; rows < v.N; rows++) if (v.N % rows === 0) k++; return R(k); },
  'g7a5-wLock': v => { for (let d = 0; d <= 9; d++) if (Number('' + v.a + v.b + v.c + d) % 36 === 0) return R(d); },
  'g7a5-wBox': v => { for (let k = 1; ; k++) { const s = Math.round(Math.sqrt(k * v.N)); if (s * s === k * v.N) return R(k); } },
  'g7a5-L1q1': v => { let k = 0; for (let x = v.lo; x <= v.hi; x++) if (isPrime(x)) k++; return R(k); },
  'g7a5-L1q2': v => v.cand.filter(isPrime)[0],
  'g7a5-L1q3': v => { let k = 0; for (let d = 1; d <= v.n; d++) if (v.n % d === 0) k++; return R(k); },
  // ---------- g7a6 ----------
  'g7a6-wLight': v => R(firstCommonMultiple([v.a, v.b, v.c])),
  'g7a6-wGear': v => { const t = firstCommonMultiple([v.A, v.B]); return R(t / (v.big ? v.A : v.B)); },
  'g7a6-wTile': v => { const g = largestCommonDivisor([v.L, v.W]); return R(v.ask === 'side' ? g : (v.L / g) * (v.W / g)); },
  'g7a6-wRibbon': v => { const g = largestCommonDivisor([v.a, v.b, v.c]); return R(v.ask === 'len' ? g : v.a / g + v.b / g + v.c / g); },
  'g7a6-L1q1': v => R(largestCommonDivisor([v.a, v.b])),
  'g7a6-L1q2': v => (v.a + v.b) / largestCommonDivisor([v.a, v.b]),
  'g7a6-L1q3': v => R(firstCommonMultiple([v.c, v.j]) / v.c),
  // ---------- g7a7 ----------
  'g7a7-wCake': v => toR(1 - val(v.x) - val(v.y)),
  'g7a7-wRecipe': v => toR(val(v.f) / 4 * v.m),
  'g7a7-wTide': v => toR(-val(v.f) * val(v.h)),
  'g7a7-wAvgF': v => toR(sum(v.t.map(val)) / 3),
  'g7a7-wLap': v => R(Math.round((val(v.h) - val(v.e)) * v.c)),
  'g7a7-wAllow': v => R(Math.round(v.M * (1 - val(v.sv)) * val(v.bk))),
  'g7a7-L1q1': v => toR(v.f[0] / v.f[1] * v.m / 4),
  'g7a7-L1q2': v => toR(v.f[0] / v.f[1] * v.m / 4),
  'g7a7-L1q3': v => { let n = 0, used = 0; const per = v.sugar[0] * 12 / v.sugar[1] / 4; while (used + per <= v.cup * 12 + 1e-9) { used += per; n++; } return n; },   // 以 1/12 杯為單位
  // ---------- g7a8 ----------
  'g7a8-wFold': v => { let layers = 1; for (let i = 0; i < v.a + v.b; i++) layers *= 2; return '2^' + Math.round(Math.log2(layers)); },
  'g7a8-wCell': v => R(Math.round(Math.log2(Math.pow(2, v.m) * Math.pow(2, v.n)))),
  'g7a8-wMsg': v => { const got = [1]; for (let k = 1; k <= v.a; k++) got.push(got[k - 1] * 3); return R(got[v.a] / got[v.b]); },
  'g7a8-L1q1': v => R(Math.pow(2, v.e1) / Math.pow(2, v.e0)),
  'g7a8-L1q2': v => R(Math.round(Math.log2(Math.pow(2, v.e0) * Math.pow(2, v.h)))),
  'g7a8-L1q3': v => { let a = Math.pow(2, v.e0), b = a; for (let i = 0; i < v.h1; i++) a *= 2; for (let i = 0; i < v.h2; i++) b *= 2; return a / b; }
};
