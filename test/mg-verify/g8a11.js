/* 國二 八上 4-3 應用問題：驗算。不解方程式：照題目的情境一個一個試（數格子、數配對、真的分一分），找出符合的那個數。 */
// 從 lo 試到 hi，回第一個符合的整數；沒有或不只一個（one）就丟錯，代表題目條件不夠
const find = (ok, lo = 1, hi = 400) => { const a = []; for (let x = lo; x <= hi; x++) if (ok(x)) a.push(x); if (a.length !== 1) throw new Error('符合的數有 ' + a.length + ' 個：' + a); return a[0]; };
const all = (ok, lo = 1, hi = 400) => { const a = []; for (let x = lo; x <= hi; x++) if (ok(x)) a.push(x); return a; };
// 數格子：L×W 的地，inside(i, j) 是真的格子有幾個
const cells = (L, W, inside) => { let n = 0; for (let i = 0; i < L; i++) for (let j = 0; j < W; j++) if (inside(i, j)) n++; return n; };
const inner = (L, W, x) => cells(L, W, (i, j) => i >= x && i < L - x && j >= x && j < W - x);      // 四邊各留 x 格
const planted = (L, W, x, n) => cells(L, W, (i, j) => i >= n * x && j >= x);                       // n 條直路、1 條橫路（移到邊邊）
const pairs = n => { let k = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) k++; return k; };
const divs = P => all(x => P % x === 0, 1, P).map(x => [x, P / x]);                                 // 所有「兩數相乘是 P」
const one = a => { if (a.length !== 1) throw new Error('符合的有 ' + a.length + ' 組：' + JSON.stringify(a)); return a[0]; };
// 選項的方程式代 x 進去成不成立
const val = (s, x) => Function('x', 'return ' + s.replace(/\[\[/g, '((').replace(/\]\]/g, '))').replace(/＋/g, '+').replace(/−/g, '-').replace(/²/g, '**2').replace(/(\d|x|\))(?=[x(])/g, '$1*'))(x);
const holds = (e, x) => { const p = e.split('＝'); return Math.abs(val(p[0], x) - val(p[1], x)) < 1e-9; };
const rect = v => one(divs(v.P).filter(p => p[1] - p[0] === v.a));                                  // [短, 長]

module.exports = {
  setx: (v, q) => {
    const x = v.i === 0 ? one(divs(v.P).filter(p => p[0] - p[1] === v.a))[0] : v.i === 1 ? find(s => s * s + (s + v.a) ** 2 === v.P) : v.i === 2 ? find(h => (h + v.a) * h === 2 * v.P) : one(divs(v.P).filter(p => p[0] - p[1] === 2))[0];
    return q.ov.filter(e => holds(e, x));
  },
  rej: (v, q) => { const ok = all(x => x * (x + v.a) === v.P, -99, 99), bad = ok.filter(x => v.i ? x >= 0 : x <= 0); if (ok.length !== 2 || bad.length !== 1) throw new Error('解不對 ' + ok); return q.ov.filter(o => o.indexOf('x＝' + String(bad[0]).replace('-', '−') + '，') === 0); },
  solve: v => v.i === 0 ? find(n => pairs(n) - n === v.N, 4, 60) : v.i === 1 ? find(n => { let s = 0; for (let k = 1; k <= n; k++) s += k; return s === v.N; }) : find(x => { let s = 1; for (let a = 0; a < x; a++) s += 1 + x; return s === v.N; }),
  mis: v => { const [p, big] = rect(v); return '第 ' + (!holds(v.eqn, p) ? 2 : !v.rt.every(x => x * (x + v.a) === v.P) ? 3 : v.say !== big ? 4 : 0) + ' 步'; },
  keep: (v, q) => { const x = v.i === 0 ? find(t => 2 * t < v.W && inner(v.L, v.W, t) === v.A) : find(t => { const w = v.L - 2 * t; return w > 0 && w <= v.W && w * t === v.A; }); return q.ov.filter(o => o.indexOf('x＝' + x + '，') === 0); },

  wNum: v => v.i === 0 ? find(d => d * (d + 7) === v.P, 1, 24) : v.i === 1 ? find(x => x * x - v.k * x === v.c) : one(divs(v.P).filter(p => p[0] < p[1] && p[0] + p[1] === v.S))[0],
  wCons: v => v.i === 0 ? one(divs(v.P).filter(p => p[1] - p[0] === 1))[0] : v.i === 1 ? one(divs(v.P).filter(p => p[1] - p[0] === 2 && p[0] % 2 === 0))[1] : find(x => x ** 2 + (x + 1) ** 2 === v.P),
  wRect: v => v.i === 1 ? one(divs(v.P).filter(p => p[0] < p[1] && 2 * p[0] + 2 * p[1] === v.L))[0] : rect(v)[v.i ? 1 : 0],
  wSqr: v => v.i === 0 ? find(x => x > v.b && cells(x + v.a, x - v.b, () => true) === v.A, 1, 40) : v.i === 1 ? Math.sqrt(v.A) - v.a : find(x => cells(x, x, i => i >= v.a) === v.A, v.a + 1, 40),
  wShare: v => v.i === 1 ? one(divs(v.P).filter(p => p[0] - p[1] === v.a))[0] : rect(v)[v.i ? 1 : 0],
  wAge: v => v.i === 1 ? find(x => x * x + v.e - x === v.a, 1, 60) : v.i === 0 ? rect(v)[0] - v.y : rect(v)[0] + v.y,
  wPath: v => v.i === 0 ? find(x => 2 * x < v.W && inner(v.L, v.W, x) === v.A, 1, 60) : find(x => { const L = v.L + 2 * x, W = v.W + 2 * x, all = cells(L, W, () => true); return (v.i === 1 ? all : all - inner(L, W, x)) === v.A; }, 1, 40),
  wCross: v => find(x => (v.i === 2 ? v.L * v.W - planted(v.L, v.W, x, 1) : planted(v.L, v.W, x, v.i === 1 ? 2 : 1)) === v.A, 1, Math.floor(v.W - 1)),
  wPyth: v => v.i === 2 ? find(x => Math.hypot(x, x + v.a) === x + v.b, 1, 200) + v.b : find(x => Math.abs(Math.hypot(x, x + v.a) - v.c) < 1e-9) + (v.i ? v.a : 0),
  wPair: v => find(n => (v.i === 2 ? 2 : 1) * pairs(n) === v.N, 2, 60),
  wBox: v => v.i === 2 ? find(x => 2 * x < v.W && inner(v.L, v.W, x) === v.A, 1, 60) : find(x => x > 2 * v.h && v.h * inner(x + (v.i ? v.a : 0), x, v.h) === v.V, 1, 80),
  // 高度公式：每 0.5 秒看一次
  wDrop: v => { const t = Array.from({ length: 41 }, (_, i) => i / 2), y = x => (v.i === 0 ? 0 : v.i === 1 ? v.h : v.b) + v.v * x - 5 * x * x; if (v.i === 1) return one(t.filter(x => x > 0 && y(x) === 0)); const at = t.filter(x => y(x) === v.h); if (at.length !== 2) throw new Error('經過 ' + at.length + ' 次'); return v.i === 0 ? at.find(x => y(x + 0.5) < y(x)) : t.filter(x => y(x) > v.h).length / 2 + 0.5; },
  // 一元一元調，看收入
  wPrice: v => { const s = v.i ? -1 : 1, a = all(x => (v.P0 + s * x) * (v.n - s * v.m * x) === v.R && v.P0 + s * x > 0 && v.n - s * v.m * x > 0, 1, 200); if (a.length !== 2) throw new Error('要有兩個解：' + a); return v.i ? v.P0 - Math.max(...a) : one(a.filter(x => x <= 5)); },
  // 每次剪 4 公分，試每一種剪法
  wCut: v => { const a = all(k => (k / 4) ** 2 + ((v.L - k) / 4) ** 2 === v.S, 1, v.L - 1); return v.i ? Math.max(...a) : Math.min(...a) / 4; },

  'g8a11-L1q1': (v, q) => { const x = find(t => planted(v.L, v.W, t, 1) === v.A, 1, 11); return q.ov.filter(e => holds(e, x)); },
  'g8a11-L1q2': v => find(t => planted(v.L, v.W, t, 1) === v.A, 1, 11),
  'g8a11-L1q3': v => one(divs(v.A).filter(p => p[1] - p[0] === v.a))[1],
  'g8a11-L2q1': v => pairs(v.x),
  'g8a11-L2q2': v => find(n => pairs(n) === v.N, 2, 60),
  'g8a11-L2q3': (v, q) => { const a = all(n => pairs(n) === v.N, 2, 60); return q.ov.filter(o => a.length ? o === '對，' + a[0] + ' 隊' : o === '不對，不是整數'); }
};
