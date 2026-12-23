/* 國三 九上 2-2 圓心角與圓周角：驗算。把點放回圓上，用坐標算夾角（不用「一半」「互補」這些性質） */
const on = d => [5 * Math.cos(d * Math.PI / 180), 5 * Math.sin(d * Math.PI / 180)], O = [0, 0];
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
const meet = (a, b, c, d) => { const k = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / k; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
const deg = f => (v, q) => { const x = f(v); return q.t === 'mc' ? q.ov.filter(y => Math.abs(y - x) < 1e-6) : x; };
module.exports = {
  cen: v => v.big ? 360 - ang(on(0), O, on(v.x)) : ang(on(0), O, on(v.x)),
  ins: v => ang(on(v.a), on(v.c), on(v.a + v.x)),
  back: v => { let x = 0; while (Math.abs(ang(on(0), on(-20), on(x + 0)) - v.y) > 1e-6 && x < 340) x++; return x; },   // 弧從 0 度慢慢拉大，拉到圓周角剛好是 y
  semi: v => ang(on(180), on(0), on(2 * v.x)),
  opp: deg(v => ang(on(v.a + v.w), on(v.a + v.w + v.d1), on(v.a))),
  same: deg(v => { const [A, B, C, D] = v.p.map(on); return v.ask ? ang(A, meet(A, C, B, D), B) : ang(B, A, D); }),
  quad: v => ang(on(v.b), on(v.askC ? v.c : v.A), on(v.d)),
  rad: v => { let w = 1; while (Math.abs(ang(O, on(0), on(w)) - v.x) > 1e-6) w++; return ang(on(0), on(v.c - v.a), on(w)); },
  diam: deg(v => v.ask === 'ADC' ? ang(on(180), on(v.d), on(v.c)) : ang(on(v.c), on(v.d), on(0))),
  arcr: v => { const u = 360 / (v.q[0] + v.q[1] + v.q[2]); return ang(on(0), on((v.q[0] + v.q[1]) * u), on(v.q[0] * u)); },
  major: v => ang(on(v.a), on(v.c), on(v.a + v.x)),
  len: v => { const a = [v.p, 0], b = [0, v.q], o = [v.p / 2, v.q / 2]; const d = p => Math.hypot(p[0] - o[0], p[1] - o[1]); if (Math.abs(d(a) - d([0, 0])) > 1e-9 || Math.abs(d(b) - d(a)) > 1e-9) throw 1; return d(a); },   // 三個頂點到斜邊中點一樣遠＝半徑
  eqs: (v, q) => { const f = x => (v.a * x + v.m) + (v.c * x + v.n); let x = 0; while (f(x) !== 180) x++; return q.t === 'mc' ? [x] : x; },
  iso: v => ang(on(90), on(v.D), on(270 + v.x)),
  wClock: v => { const p = h => on(90 - 30 * h); return ang(p(v.h[1]), p(v.h[0]), p(v.h[2])); },
  wStage: v => { const a = on(270 - v.y), b = on(270 + v.y); return v.i ? ang(a, O, b) : ang(a, on(v.p[1]), b); },
  wTable: v => ang(on(0), on(360 / v.n * (v.k + 1 + Math.floor((v.n - v.k) / 2))), on(360 / v.n * v.k)),
  wPlate: v => Math.hypot(v.p, v.q) / 2,
  'g9a6-L1q1': v => ang(on(v.A), O, on(v.B)),
  'g9a6-L1q2': () => { const w = [30, 90, 150].map(p => { let a = 1; while (ang(on(p + 5), on(p), on(p + 5 + a)) < 44 - 1e-6) a++; return a; }); return [w.every(x => x === w[0]) ? '度數不會變' : '']; },   // 換三個位置，量 44 度的角張開多大的弧
  'g9a6-L1q3': v => { let n = 0, got = 0; while (got < 360) { got += 2 * v.y; n++; } return n; }
};
