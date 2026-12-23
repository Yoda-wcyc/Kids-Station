/* 國二 八下 3-2 尺規作圖：驗算。真的照步驟畫一次：算兩個圓的交點，再用坐標量長度和角度（不用「一半」「90 度」這些結論） */
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), O = [0, 0], on = (c, r, d) => [c[0] + r * Math.cos(d * Math.PI / 180), c[1] + r * Math.sin(d * Math.PI / 180)];
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)))) * 180 / Math.PI; };
const eq = (a, b) => Math.abs(a - b) < 1e-6;
// 兩個圓的交點（0、1、2 個）
const cc = (p, r, q, s) => { const L = D(p, q); if (L < 1e-9) return []; const d = (r * r - s * s + L * L) / 2 / L, k2 = r * r - d * d; if (k2 < -1e-9) return []; const k = Math.sqrt(Math.max(0, k2)), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, a = [p[0] + ux * d - uy * k, p[1] + uy * d + ux * k], b = [p[0] + ux * d + uy * k, p[1] + uy * d - ux * k]; return k < 1e-6 ? [a] : [a, b]; };
const meet = (a, b, c, d) => { const k = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / k; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
// 作圖：中點、平分線上的一點、過 p 的垂線上的一點
const midp = (a, b) => { const x = cc(a, D(a, b) * 0.83, b, D(a, b) * 0.83); return meet(a, b, x[0], x[1]); };
const bisp = (a, v, b) => { const m = t => [v[0] + (t[0] - v[0]) * 3 / D(t, v), v[1] + (t[1] - v[1]) * 3 / D(t, v)], X = cc(m(a), 7, m(b), 7); return X.sort((x, y) => D(y, v) - D(x, v))[0]; };
const copyAt = (a, v, b, side, sgn) => { const X = cc(O, 2, on(O, 2, side), D([v[0] + (a[0] - v[0]) * 2 / D(a, v), v[1] + (a[1] - v[1]) * 2 / D(a, v)], [v[0] + (b[0] - v[0]) * 2 / D(b, v), v[1] + (b[1] - v[1]) * 2 / D(b, v)])); return X.find(p => eq(ang(p, O, on(O, 1, side + sgn * 90)), 90 - ang(p, O, on(O, 1, side))) || ang(p, O, on(O, 1, side + sgn * 90)) < 90); };
const STEP = [
  (p, o) => { const r = o.r * D(p.A, p.B), c = p[o.c], k = r * r - c[1] * c[1]; return k >= 0 && [1, -1].some(s => eq(D([c[0] + s * Math.sqrt(k), 0], p.P), D(p.A, p.B))); },
  (p, o) => { const w = o.w === 'PQ' ? D(p.P, p.Q) : D(p.O, p.P); return cc(p.D, 3, p[o.c], w).some(x => eq(ang(x, p.D, p.E), ang(p.A, p.O, p.B))); },
  (p, o) => { const R = D(p.A, p.C), x = cc(p.A, R, p[o.c], R * o.r); return x.length === 2 && x.every(y => eq(D(y, p.A), D(y, p.B))); },
  (p, o) => { const R = D(p.P, p.R), x = cc(p.P, R, p[o.c], R * o.r).sort((a, b) => D(b, p.O) - D(a, p.O))[0]; return !!x && eq(ang(p.A, p.O, x), ang(x, p.O, p.B)); },
  (p, o) => o.c === 'AB' && cc(p.A, 3 * o.r, p.B, 3 * (o.r2 || o.r)).some(x => D(x, p.P) > 1e-3 && eq(ang(x, p.P, p.B), 90)),
  (p, o) => { const R = D(p.P, p.A), m = o.c === 'AB' && cc(p.A, R * o.r, p.B, R * (o.r2 || o.r)).filter(x => D(x, p.P) > 1e-3); return !!m && m.some(x => eq(ang(x, meet(p.P, x, p.A, p.B), p.B), 90)); }
];
const CAN = { ruler: ['line'], compass: ['arc', 'copy'] }, tri = (R, h) => { const x = cc([-h, 0], R, [h, 0], R); return { A: [-h, 0], B: [h, 0], C: x[0], D: x[1], M: meet([-h, 0], [h, 0], x[0], x[1]) }; };
const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
const cross2 = (n, r) => cc(O, r, [n, 0], r).length === 2;
const IS = {   // 圖裡的線真的有這個性質嗎
  on: v => !!v.L && eq(v.P[1], v.L[0][1]) && eq(v.L[0][1], v.L[1][1]) && D(v.P, v.R) > 0 && eq(v.R[0], v.P[0]), off: v => !!v.L && !eq(v.P[1], 0) && eq(v.R[0], v.P[0]), par: v => !!v.L && !eq(v.P[1], 0) && eq(v.R[1], v.P[1]),
  cp: v => !!v.ang && eq(ang(...v.ang[0]), ang(...v.ang[1])), bi: v => !!v.ray && eq(ang(v.ray[1], v.ray[0], v.ray[3]), ang(v.ray[3], v.ray[0], v.ray[2])), mid: () => false   // 這幾張圖都沒有單獨的一條線段
};
module.exports = {
  step: (v, q) => q.ov.filter(o => o.c && STEP[v.i](v.pt, o)),
  tool: (v, q) => q.ov.filter(o => { const ok = CAN[o.t].includes(o.d); return v.ask === 'no' ? !ok : ok && o.t === v.ask; }),
  len: v => { if (v.i === 0) return D(O, midp(O, [v.n, 0])); if (v.i === 1) { let n = 1; while (!eq(D(O, midp(O, [n, 0])), v.n)) n++; return n; } if (v.i === 4) { let x = 0; for (let j = 0; j < v.k; j++) x += v.a; return x; } return Math.abs(cc([v.a, 0], v.b, O, v.i === 2 ? v.a + v.b : v.a - v.b)[0][0]); },
  half: v => { if (v.i === 0) return ang(on(O, 1, 0), O, bisp(on(O, 1, 0), O, on(O, 1, v.x))); if (v.i === 1) { let x = 2; while (!eq(ang(on(O, 1, 0), O, bisp(on(O, 1, 0), O, on(O, 1, x))), v.x)) x++; return x; } if (v.i === 2) { const w = D(on(O, 2, 0), on(O, 2, v.x)); return ang(cc(O, 2, [2, 0], w)[0], O, [2, 0]); } const c = cc([-1, 0], 2, [1, 0], 2).find(p => p[1] > 0); const a = ang(c, O, [1, 0]); return ang(on(O, 1, a - v.x), O, [1, 0]); },
  ord: (v, q) => q.ov.filter(s => { let got = ''; return [...s].every(c => { const [need, make] = v.st[c]; if (![...need].every(x => got.includes(x))) return false; got += make; return true; }); }),
  rad: (v, q) => { if (v.i === 2) return q.ov.filter(r => r > v.n && Math.sqrt(r * r - v.n * v.n) > 0); if (v.i === 3) { let r = 1; while (!cross2(v.n, r)) r++; return r; } return q.ov.filter(r => cross2(v.n, r) === (v.i === 0)); },
  angc: v => {
    const a = on(O, 1, 0), b = on(O, 1, v.x); if (v.i === 0) { const c = bisp(a, O, b), d = bisp(a, O, c); return ang(d, O, b); }
    if (v.i === 1) { const c = on(O, 1, 180 - v.x); return ang(c, O, bisp(c, O, a)); }
    if (v.i === 2) return ang(on(O, 1, v.x + v.y), O, a);
    if (v.i === 3) return ang(bisp(a, O, b), O, on(O, 1, v.x - v.y));
    const A = meet(O, on(O, 1, v.b), [10, 0], on([10, 0], 1, 180 - v.c)), d = meet(A, bisp(O, A, [10, 0]), O, [10, 0]); return ang(A, d, O);
  },
  perp: v => { const t = tri(v.R, v.h); return v.i === 0 || v.i === 3 ? D(t.C, t.M) : v.i === 4 ? D(t.A, t.C) + D(t.C, t.B) + D(t.B, t.D) + D(t.D, t.A) : D(t.C, t.D); },
  fig: (v, q) => q.ov.filter(o => IS[o.k](v)),
  comb: v => {
    const a = [1, 0]; if (v.i === 0) { const B = [v.x, 0], m = midp(O, B); return D(midp(O, m), B); }
    if (v.i === 1) return D(midp(O, [v.a, 0]), midp([v.a, 0], [v.a + v.b, 0]));
    if (v.i === 2) { const c = cc([-1, 0], 2, a, 2).find(p => p[1] > 0), d = bisp(c, O, a); return ang(on(O, 1, ang(d, O, a) + v.x), O, [-1, 0]); }
    if (v.i === 3) { const c = bisp(a, O, on(O, 1, v.x)); return ang(O, c, [c[0], 0]); }
    if (v.i === 4) { const t = tri(v.R, v.h); return area(t.A, t.B, t.C); }
    const c = on(O, 1, 180 - v.x); return ang(bisp([-1, 0], O, c), O, bisp(c, O, a));
  },
  wMid: v => D(O, midp(O, [v.n, 0])) + v.y,
  wFan: v => { const a = on(O, 1, 0); return ang(a, O, bisp(a, O, bisp(a, O, on(O, 1, v.x)))); },
  wBridge: (v, q) => { const k = tri(v.R, v.h).C, P = [0, Math.abs(k[1])]; let best = Infinity; for (let x = -v.h; x <= v.h; x += 0.5) best = Math.min(best, D(P, [x, 0])); if (v.i === 0) return best; const L = { perp: P[1], par: Infinity, PA: D(P, [-v.h, 0]), mid: Infinity }; return q.ov.filter(o => eq(L[o.w], best)); },   // 中垂線不會經過 P、平行線碰不到河岸
  wFold: v => { const a = on(O, 1, 0), b = on(O, 1, v.x); return ang(bisp(a, O, bisp(a, O, b)), O, b); },
  wRope: v => { const f = r => tri(r, v.h).C.map(Math.abs); return D(f(v.a), f(v.b)); },
  'g8b6-L1q1': v => D(O, midp(O, [v.n, 0])),
  'g8b6-L1q2': (v, q) => q.ov.filter(r => !cross2(v.n, r)),
  'g8b6-L1q3': v => { const t = tri(v.r, v.n / 2); return D(t.C, t.D); }
};
