/* 國三 九下 1-1 基本二次函數的圖形：驗算。式子用 mg-check 的另一個計算機代數字；圖從 SVG 的像素反推；x、a 用慢慢試（二分逼近） */
const { num } = require('../mg-check.js');
const at = (f, x) => num(f, { x }), near = (a, b) => Math.abs(a - b) < 1e-6, N = s => +String(s).replace(/−/g, '-');
const bis = (g, lo, hi) => { let a = g(lo) > 0; if (a === g(hi) > 0) throw new Error('二分找不到'); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) > 0 === a) lo = m; else hi = m; } const m = (lo + hi) / 2; return near(m, Math.round(m)) ? Math.round(m) : m; };
const pos = (f, y) => bis(x => at(f, x) - y, 0, 1000), a1 = f => at(f, 1);                             // 右邊那個 x；a1＝x＝1 時的高度
const pts = s => { const m = /\(([−\d]+), ([−\d]+)\)/.exec(s); return [N(m[1]), N(m[2])]; };
const curve = svg => { const o = +/data-o="(\d+)"/.exec(svg)[1], c = +/data-cs="(\d+)"/.exec(svg)[1]; return /class="pa" d="([^"]+)"/.exec(svg)[1].slice(1).split('L').map(p => { const [x, y] = p.replace('M', '').split(' ').map(Number); return [(x - o) / c, (o - y) / c]; }); };
const fits = (svg, f) => curve(svg).every(([x, y]) => Math.abs(at(f, x) - y) < 0.12);
const shoe = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const wide = a => bis(x => Math.abs(a) * x * x - 1, 0, 100);                                            // 離頂點 1 那麼高的地方有多寬（半邊）
const through = (x, y) => bis(a => a * x * x - y, -1000, 1000.5);                                       // 哪一個 a 會通過 (x, y)
const SAY = [   // 每一句話用圖形上的數字判斷
  [/越/, (s, a) => { const X = /x＞0/.test(s) ? [0.5, 1, 2, 3] : [-3, -2, -1, 1, 2, 3], up = /大$/.test(s); return X.slice(1).every((x, i) => up ? a * x * x > a * X[i] ** 2 : a * x * x < a * X[i] ** 2); }],
  [/開口比/, (s, a) => wide(a) > wide(at(s.replace(/.*y＝|還要大/g, '').replace(/ /g, '').replace(/x²/, 'x²') || 'x²', 1)) + 1e-9],
  [/最低/, (s, a) => [-2, -1, 1, 2].every(x => a * x * x > 0)],
  [/通過/, (s, a) => { const [x, y] = pts(s); return near(a * x * x, y); }],
  [/對摺的線是 x 軸/, () => false],
  [/翻過去/, (s, a) => near(at(s.split('y＝')[1], 3), -a * 9)],
  [/方向/, (s, a) => at(s.replace(/.*y＝| 一樣/g, ''), 1) * a > 0]
];
module.exports = {
  val: v => at(v.f, v.x),
  pt: (v, q) => q.ov.filter(s => { const [x, y] = pts(s); return near(at(v.f, x), y); }),
  dir: (v, q) => /對稱軸/.test(q.q) ? ['y 軸（x＝0）'] : v.a ? q.ov.filter(s => { const a = num(v.a), up = [-1, 1].every(x => a * x * x > 0); return /向上/.test(s) === up && /最低/.test(s) === up && /\(0, 0\)/.test(s); }) : q.ov.filter(s => at(s, 2) < 0),
  sym: v => { const a = through(v.m, v.n), x = -v.m; if (Math.abs(a * x * x - v.n) > 1e-6) throw 1; return [x, v.n]; },
  fa: v => through(v.x, v.y),
  open: (v, q) => { const w = q.ov.map(s => wide(a1(s))); if (v.a) return q.ov.filter((s, i) => near(w[i], wide(v.a))); const m = v.big ? Math.max(...w) : Math.min(...w); return q.ov.filter((s, i) => w[i] === m); },
  inv: v => [pos(v.f, v.y), bis(x => at(v.f, x) - v.y, -1000, 0)],
  gr: (v, q) => v.pic ? q.ov.filter(s => fits(q.svg, s)) : q.ov.filter((s, i) => fits(q.opts[i], v.f)),
  seg: v => v.f ? pos(v.f, v.h) - bis(x => at(v.f, x) - v.h, -1000, 0) : through(v.w / 2, v.h),
  tri: v => v.f ? shoe(v.x.map(x => [x, at(v.f, x)])) : bis(a => shoe([[0, 0], [v.w / 2, a * v.w * v.w / 4], [-v.w / 2, a * v.w * v.w / 4]]) - v.s, 0, 1000),
  tf: (v, q) => q.ov.filter(s => SAY.find(x => x[0].test(s))[1](s, num(v.a))),
  wArch: v => { let s = 0; for (let i = 0; i < v.x; i++) s += v.x; return s / v.n; },
  wBowl: v => 2 * bis(x => x * x / v.n - v.h, 0, 1000),
  wLamp: v => through(v.w / 2, v.h),
  wFount: v => v.x ? v.h - v.x * v.x / v.n : bis(x => v.h - x * x / v.n, 0, 1000),
  'g9b1-L1q1': v => v.x * v.x / v.n,
  'g9b1-L1q2': v => 2 * bis(x => x * x / v.n - v.h, 0, 100),
  'g9b1-L1q3': v => { let t = 0; while (2 * bis(x => v.h - x * x / v.n - (t + 1) / 10, 0, 100) >= v.w - 1e-6) t++; return t / 10; }   // 船頂每次加高 0.1 公尺，橋拱在那個高度還夠寬就能過
};
