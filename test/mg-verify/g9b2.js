/* 國三 九下 1-2 二次函數圖形與最大值、最小值：驗算。把式子當黑盒子代三個數，還原成 Ax²＋Bx＋C 再算頂點、交點（不讀 h、k）；圖從 SVG 的像素反推 */
const { num } = require('../mg-check.js');
const at = (f, x) => num(f, { x }), near = (a, b, e) => Math.abs(a - b) < (e || 1e-6), N = s => +String(s).replace(/−/g, '-');
const abc = (p, q, r) => { const d = (p[0] - q[0]) * (p[0] - r[0]) * (q[0] - r[0]), A = (r[0] * (q[1] - p[1]) + q[0] * (p[1] - r[1]) + p[0] * (r[1] - q[1])) / d, B = (r[0] ** 2 * (p[1] - q[1]) + q[0] ** 2 * (r[1] - p[1]) + p[0] ** 2 * (q[1] - r[1])) / d; return [A, B, p[1] - A * p[0] ** 2 - B * p[0]]; };   // 通過三點的 A、B、C
const of = f => abc(...[-2, 1, 3].map(x => [x, typeof f === 'function' ? f(x) : at(f, x)])), top = ([A, B, C]) => [-B / 2 / A, C - B * B / 4 / A];
const roots = ([A, B, C]) => { const D = B * B - 4 * A * C; return near(D, 0) ? [-B / 2 / A] : D < 0 ? [] : [(-B - Math.sqrt(D)) / 2 / A, (-B + Math.sqrt(D)) / 2 / A].sort((a, b) => a - b); };
const curve = svg => { const o = +/data-o="(\d+)"/.exec(svg)[1], c = +/data-cs="(\d+)"/.exec(svg)[1], p = /class="pa" d="([^"]+)"/.exec(svg)[1].slice(1).split('L').map(s => { const [x, y] = s.split(' ').map(Number); return [(x - o) / c, (o - y) / c]; }); return abc(p[0], p[p.length >> 1], p[p.length - 1]); };
const ptop = svg => top(curve(svg)).map(x => { const y = Math.round(x); if (!near(x, y, 0.06)) throw new Error('圖的頂點不在格子上 ' + x); return y; });
const V = (v, q) => v.pic ? ptop(q.svg) : top(of(v.f)), fits = (svg, f) => { const a = curve(svg), b = of(f), u = top(a), w = top(b); return near(a[0], b[0], 0.06) && near(u[0], w[0], 0.06) && near(u[1], w[1], 0.06); };
const W = v => of(x => v.k - (x - v.h) ** 2 / v.n);                                                 // 應用題的拋物線
module.exports = {
  ver: V,
  ax: (v, q) => 'm' in v ? top(abc([v.m, 5], [v.n, 5], [v.m + 0.5, 1]))[0] : V(v, q)[0],
  mm: (v, q) => V(v, q)[v.x ? 0 : 1],
  dir: (v, q) => { const A = v.pic ? curve(q.svg)[0] : of(v.f)[0]; return q.ov.filter(s => /小/.test(s) === A > 0 && near(N(s.split(' ')[1]), V(v, q)[1])); },
  mov: (v, q) => { const t = V(v, q); return [t[0] + v.dx, t[1] + v.dy]; },
  eqn: (v, q) => q.ov.filter(s => [-3, 0, 1, 4].every(x => near(at(s, x + v.dx), at(v.f, x) + v.dy))),       // 每個點都搬過去，都要在新的圖形上
  yi: v => of(v.f)[2],
  gr: (v, q) => v.pic ? q.ov.filter(s => fits(q.svg, s)) : q.ov.filter((s, i) => fits(q.opts[i], v.f)),
  fa: v => abc([v.h, v.k], [v.x, v.y], [2 * v.h - v.x, v.y])[0],                                           // 頂點、那一點、它的對稱點，三點求 A
  xi: v => roots(of(v.f)),
  cnt: v => roots(of(v.f)).length,
  wHoop: v => { let b = 0; for (let x = 0; x <= 20; x += 0.5) if (v.k - (x - v.h) ** 2 / v.n > v.k - (b - v.h) ** 2 / v.n) b = x; return v.i ? b : v.k - (b - v.h) ** 2 / v.n; },   // 每 0.5 公尺看一次，找最高
  wNoz: v => v.i ? roots(W(v))[1] : W(v)[2],
  wBall: v => { const w = W(v), t = top(w); return v.i ? roots([w[0], w[1], 0])[1] : t[1] - w[2]; },
  wGate: v => { const w = W(v); if (v.w) { const c = (roots(w)[0] + roots(w)[1]) / 2, x = c + v.w / 2; return w[0] * x * x + w[1] * x + w[2]; } const r = roots([w[0], w[1], w[2] - v.y]); return r[1] - r[0]; },
  'g9b2-L1q1': v => top(W(v))[1],
  'g9b2-L1q2': v => W(v)[2],
  'g9b2-L1q3': v => 2 * roots(W(v))[1]
};
