/* 國二 八下 2 線型函數與其圖形：驗算。式子用 mg-check 的另一個計算機代數字；圖從 SVG 的像素反推直線；x 用一個一個試 */
const { num } = require('../mg-check.js');
const at = (f, x) => num(f, { x }), near = (a, b) => Math.abs(a - b) < 1e-6, N = s => +String(s).replace('−', '-');
const root = (f, y) => { const r = []; for (let x = -300; x <= 300; x++) if (near(at(f, x), y)) r.push(x); if (r.length !== 1) throw new Error('找不到唯一的 x：' + f); return r[0]; };
const thru = (X, V) => e => { let s = 0; const n = X.length - 1, x = [X[0], X[n]], y = [V[0], V[n]]; s = y[0] * (e.x - x[1]) / (x[0] - x[1]) + y[1] * (e.x - x[0]) / (x[1] - x[0]); return s; };   // 頭尾兩點內插
const line = svg => { const o = +/data-o="(\d+)"/.exec(svg)[1], c = +/data-cs="(\d+)"/.exec(svg)[1], m = /class="ln" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/.exec(svg).slice(1).map(Number), p = [(m[0] - o) / c, (o - m[1]) / c, (m[2] - o) / c, (o - m[3]) / c]; return x => p[1] + (p[3] - p[1]) * (x - p[0]) / (p[2] - p[0]); };
const pts = s => { const m = /\((−?\d+), (−?\d+)\)/.exec(s); return [N(m[1]), N(m[2])]; }, S = (f, g) => [-1.5, 0, 2].every(x => Math.abs(f(x) - g(x)) < 0.03);   // 像素四捨五入，容許 0.03 格
const shoe = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const REAL = [[/年齡/, x => [150, 165]], [/平方以後等於/, x => [-20, -3, 0, 3, 20].filter(y => y * y === 9)], [/./, x => [1]]];   // 同一個 x 可以對到哪些 y
module.exports = {
  isf: (v, q) => q.ov.filter(s => { let ok; if (/→/.test(s)) { const m = {}; ok = s.split('、').every(p => { const [x, y] = p.split('→'); if (x in m && m[x] !== y) return false; m[x] = y; return true; }); } else ok = REAL.find(x => x[0].test(s))[1](9).length === 1; return /不是<\/b>/.test(q.q) ? !ok : ok; }),
  val: v => at(v.f, v.x),
  pt: (v, q) => q.ov.filter(s => { const [x, y] = pts(s); return Math.abs((v.pic ? line(q.svg)(x) : at(v.f, x)) - y) < 0.05; }),
  kind: v => [at(v.f, 1) - at(v.f, 0), at(v.f, 0)],
  inv: v => root(v.f, v.y),
  gr: (v, q) => v.pic ? q.ov.filter(s => S(line(q.svg), x => at(s, x))) : q.ov.filter((s, i) => S(line(q.opts[i]), x => at(v.f, x))),
  ax: v => v.y ? [0, at(v.f, 0)] : [root(v.f, 0), 0],
  tab: v => { const g = thru(v.X, v.V); if (!v.X.every((x, i) => near(g({ x }), v.V[i]))) throw new Error('表格不在一條直線上'); return g; },
  twop: v => thru(v.X, v.V),
  area: v => { if (v.f) { const y = [0, at(v.f[0], 0)], p = v.f.map(f => [root(f, 0), 0]); return shoe(p.length > 1 ? [p[0], p[1], y] : [[0, 0], p[0], y]); } for (let a = -1; a > -99; a--) if (near(shoe([[0, 0], [0, v.b], [v.b / -a, 0]]), v.s)) return a; },
  cmp: (v, q) => q.ov.filter(s => { const k = N(s.slice(2)), g = s[1] === '＞'; for (let x = -20; x <= 20; x += 0.25) if (at(v.f[0], x) > at(v.f[1], x) + 1e-9 !== (g ? x > k : x < k)) return false; return true; }),
  wTaxi: (v, q) => { const pay = n => { let s = v.b; for (let i = 0; i < n; i++) s += v.a; return s; }; return q.t === 'mc' ? q.ov.filter(f => [0, 1, 7].every(x => at(f, x) === pay(x))) : pay(v.x); },
  wCandle: (v, q) => { if (q.t === 'ex') return thru([0, 2], [v.l, v.l - v.c - v.c]); let l = v.l, h = 0; while (l > v.e) { l -= v.c; h++; } return l === v.e ? h : NaN; },
  wWater: v => { for (let a = 1; a < 60; a++) for (let b = 0; b < 200; b++) if (a * v.m + b === v.y && a * v.n + b === v.z) return v.i ? b : a; },
  wPhone: (v, q) => { const a = t => v.A + v.p * t, b = t => v.B + v.q * t; if (q.t === 'num') { let t = 0; while (a(t) !== b(t)) t++; return t; } return [(a(v.t) < b(v.t) ? '甲' : '乙') + '方案便宜 ' + Math.abs(a(v.t) - b(v.t)) + ' 元']; },
  'g8b4-L1q1': v => thru([0, 1], [v.b, v.b + v.a]),
  'g8b4-L1q2': v => { let k = 0, s = v.b; while (s < v.y) { s += v.a; k++; } return k; },
  'g8b4-L1q3': v => { let k = 0; while (v.A[0] + v.A[1] * k > v.B[0] + v.B[1] * k) k++; return k; }
};
