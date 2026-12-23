/* 國二 八下 4-3 特殊四邊形：驗算。只用定義把四個頂點放進坐標（或一格一格試），再量長度、角度、面積；說法題拿一整批圖形找反例 */
const R = Math.PI / 180, D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), on = (o, r, a) => [o[0] + r * Math.cos(a * R), o[1] + r * Math.sin(a * R)], eq = (a, b) => Math.abs(a - b) < 1e-6;
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)))) / R; };
const meet = (a, b, c, d) => { const x = b[0] - a[0], y = b[1] - a[1], u = d[0] - c[0], v = d[1] - c[1], t = ((c[0] - a[0]) * v - (c[1] - a[1]) * u) / (x * v - y * u); return [a[0] + t * x, a[1] + t * y]; };
const area = (...p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], per = (...p) => p.reduce((s, a, i) => s + D(a, p[(i + 1) % p.length]), 0);
const bs = (f, lo, hi) => { const s = f(lo) < 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (f(m) < 0) === s ? lo = m : hi = m; } if (Math.abs(f(lo)) > 1e-5) throw new Error('二分法找不到'); return lo; };   // 慢慢夾出來
const Q = (A, B, C, E) => ({ A, B, C, D: E, O: meet(A, C, B, E) });
const rect = (a, b) => Q([0, b], [0, 0], [a, 0], [a, b]);
const rhom = (s, B) => { const A = on([0, 0], s, B); return Q(A, [0, 0], [s, 0], [A[0] + s, A[1]]); };          // 邊長 s、∠B
const kite = (s, t, m) => { const y = m / 2; return Q([-Math.sqrt(s * s - y * y), 0], [0, -y], [Math.sqrt(t * t - y * y), 0], [0, y]); };   // AB＝s、BC＝t、BD＝m
const trap = (a, b, h, x) => Q([x, h], [0, 0], [b, 0], [x + a, h]);
const isoT = (a, b, c) => { const x = (b - a) / 2; let h = bs(h => D([x, h], [0, 0]) - c, 0, c); return trap(a, b, h, x); };
const MN = P => D(mid(P.A, P.B), mid(P.C, P.D)), rot = (P, k) => { const n = [P.A, P.B, P.C, P.D]; return Q(...n.map((_, i) => n[(i + k) % 4])); };
// 一批圖形，每一種都放好幾個，頂點名字也轉一轉
const ZOO = [rect(8, 5), rect(3, 7), rect(5, 5), rhom(6, 60), rhom(6, 105), rhom(6, 90), Q([2, 4], [0, 0], [9, 0], [11, 4]), Q([-1, 4], [0, 0], [5, 0], [4, 4]), kite(5, 8, 7), kite(9, 5, 6), isoT(4, 9, 5), isoT(3, 11, 6), trap(4, 9, 4, 0), trap(3, 8, 5, 1), Q([1, 5], [0, 0], [7, 1], [5, 4])].flatMap(P => [0, 1, 2, 3].map(k => rot(P, k)));
const L = P => [D(P.A, P.B), D(P.B, P.C), D(P.C, P.D), D(P.D, P.A)], T = P => [ang(P.D, P.A, P.B), ang(P.A, P.B, P.C), ang(P.B, P.C, P.D), ang(P.C, P.D, P.A)];
const IS = { 四邊形: () => true, 平行四邊形: P => eq(T(P)[0] + T(P)[1], 180) && eq(T(P)[1] + T(P)[2], 180), 長方形: P => T(P).every(x => eq(x, 90)), 菱形: P => L(P).every(x => eq(x, L(P)[0])), 正方形: P => IS.長方形(P) && IS.菱形(P), 箏形: P => { const l = L(P); return eq(l[0], l[1]) && eq(l[2], l[3]) || eq(l[1], l[2]) && eq(l[3], l[0]); }, 等腰梯形: P => { const t = T(P), l = L(P); return !IS.平行四邊形(P) && (eq(t[0] + t[1], 180) && eq(l[0], l[2]) || eq(t[1] + t[2], 180) && eq(l[1], l[3])); } };
const HAS = [[/對角線一樣長/, P => eq(D(P.A, P.C), D(P.B, P.D))], [/對角線(互相)?垂直/, P => eq(ang(P.A, P.O, P.B), 90)], [/對角線互相平分/, P => eq(D(P.A, P.O), D(P.O, P.C)) && eq(D(P.B, P.O), D(P.O, P.D))], [/四個邊一樣長/, P => L(P).every(x => eq(x, L(P)[0]))], [/四個角都是直角/, P => T(P).every(x => eq(x, 90))], [/有一個角是直角/, P => T(P).some(x => eq(x, 90))], [/有一組鄰邊一樣長/, P => L(P).some((x, i) => eq(x, L(P)[(i + 1) % 4]))]];
const has = s => { const h = HAS.filter(x => x[0].test(s)); if (h.length !== 1) throw new Error('看不懂 ' + s); return h[0][1]; };
const true1 = s => { const m = /^(.+)的(四邊形|平行四邊形|長方形|菱形)是(.+)$/.exec(s), x = ZOO.filter(P => IS[m[2]](P) && has(m[1])(P)); if (!x.length) throw new Error('沒有例子 ' + s); return x.every(IS[m[3]]); };
const PROP = ['兩條對角線一樣長', '兩條對角線互相垂直', '四個邊一樣長', '兩條對角線互相平分', '四個角都是直角'];
const kiteOf = w => { const P = kite(D([0, 0], [w[1], w[0]]), D([0, 0], [w[3], w[0]]), 2 * w[0]); if (!eq(D(P.A, P.O), w[1]) || !eq(D(P.C, P.O), w[3])) throw 1; return P; };
module.exports = {
  kind: (v, q) => q.ov.filter(n => ZOO.filter(IS[n]).every(has(PROP[v.p]))),
  rect: v => { if (v.t === 1) { const P = rect(v.b, v.a); return D(P.B, P.D); } if (v.t === 2) { const P = rect(10, 10 * Math.tan(v.x * R)); if (!eq(ang(P.A, P.C, P.B), v.x)) throw 1; return ang(P.A, P.O, P.B); }
    const d = v.t ? 2 * v.p : v.m, a = v.t ? v.b : d * 0.8, P = rect(a, bs(b => D([0, 0], [a, b]) - d, 0, d)); return v.t ? per(P.O, P.B, P.C) : D(P.B, P.O); },
  rh: v => { if (v.t === 3) { const P = rhom(v.P / 4, bs(B => D(rhom(v.P / 4, B).D, [0, 0]) - v.m, 1, 179)); return per(P.A, P.B, P.D); } const P = rhom(7, v.t === 2 ? bs(B => ang(rhom(7, B).A, [0, 0], rhom(7, B).D) - v.y, 1, 179) : v.x); return [ang(P.A, P.B, P.D), ang(P.B, P.A, P.C), ang(P.B, P.A, P.D)][v.t]; },
  mid: v => { if (v.m) { const P = trap(5, bs(b => MN(trap(5, b, 6, 2)) - v.m, 0, 200), 6, 2); return D(P.A, P.D) + D(P.B, P.C); } return MN(trap(v.a, v.b, 6, 1)); },
  rhs: v => { if (!v.t) return D([v.m / 2, 0], [0, v.n / 2]); const P = rhom(v.c, bs(B => D(rhom(v.c, B).A, rhom(v.c, B).C) - v.m, 1, 179)); return v.t === 1 ? area(P.A, P.B, P.C, P.D) : D(P.B, P.D); },
  kite: v => { if (v.t === 2) { const s = 5, y = s * Math.sin(v.x / 2 * R), P = kite(s, y / Math.sin(v.y / 2 * R), 2 * y); if (!eq(ang(P.B, P.C, P.D), v.y)) throw 1; if (v.x > 90 && !eq(ang(P.D, P.A, P.B), v.x)) throw 1; return ang(P.A, P.B, P.C); }
    if (v.t === 3) return bs(n => area([-v.m * 0.3, 0], [0, -n / 2], [v.m * 0.7, 0], [0, n / 2]) - v.S, 0, 500); const P = kiteOf(v.w); return v.t ? per(P.A, P.B, P.C, P.D) : area(P.A, P.B, P.C, P.D); },
  tar: v => { const S = (a, b, h) => { const P = trap(a, b, h, 0); return area(P.A, P.B, P.C, P.D); }; if (!v.t) return S(v.a, v.b, v.h); if (v.t === 1) return S(5, bs(b => MN(trap(5, b, v.h, 1)) - v.m, 0, 200), v.h); if (v.t === 2) return S(v.a, v.b, bs(h => D([v.a, h], [v.b, 0]) - v.c, 0, v.c)); return bs(h => S(v.a, v.b, h) - v.S, 0, 200); },
  iso: v => { const B = x => { const e = 5 / Math.tan(x * R); return trap(6, 6 + 2 * e, 5, e); }; if (!v.t) return ang(B(v.x).C, B(v.x).D, B(v.x).A); if (v.t === 2) { const P = B(bs(x => T(B(x))[0] - T(B(x))[1] - v.k, 20, 89.9)); return T(P)[2]; } if (v.t === 1) return isoT(v.a, v.b, v.c).A[1]; return bs(b => isoH(v.a, b, v.c) - v.h, v.a, v.a + 2 * v.c); },
  tf: (v, q) => q.ov.filter(s => true1(s) === v.ok),
  midd: v => { if (v.t === 0) return bs(a => MN(trap(a, v.b, 6, 1)) - v.m, 0, v.b); if (v.t === 1) return bs(b => { const P = trap(v.a, b, v.h, 1); return area(P.A, P.B, P.C, P.D) - v.S; }, 0, 300); if (v.t === 2) { const P = trap(v.a, v.b, v.h, 1); return area(mid(P.A, P.B), P.B, P.C, mid(P.C, P.D)); } return bs(a => MN(trap(a, a + v.k, 6, 1)) - v.m, 0, 100); },
  sq: v => { if (!v.t) return D([0, 0], [v.a, v.a]); const a = bs(x => D([0, 0], [x, x]) - v.d, 0, v.d); return v.t === 1 ? Math.round(a * a) ** 0.5 : 4 * Math.round(a * a) ** 0.5; },
  cls: (v, q) => { const x = ZOO.filter(P => IS[v.b](P) && has(v.c)(P)), ok = q.ov.filter(n => x.every(IS[n])); return ok.filter(n => !ok.some(m => m !== n && ZOO.filter(IS[m]).every(IS[n]) && !ZOO.filter(IS[n]).every(IS[m]))); },   // 都對的名稱裡，挑最準確的
  wDesk: v => { const P = trap(v.a, v.b, 50, (v.b - v.a) / 2), c = mid(P.C, P.D), t = p => [2 * c[0] - p[0], 2 * c[1] - p[1]]; return v.i ? MN(P) : D(P.B, t(P.A)); },   // 繞 CD 的中點轉半圈
  wKite: v => { const P = kiteOf(v.w); return v.i ? per(P.A, P.B, P.C, P.D) : area(P.A, P.B, P.C, P.D); },
  wLadder: v => { const w = y => { const e = (v.b - v.a) / 2 * y; return D([e, y], [v.b - e, y]); }; return w(v.i ? 0.25 : 0.5); },
  wFrame: v => { if (!v.i) return D([0, v.p], [v.q, 0]); const s = v.P / 4, P = rhom(s, bs(B => D(rhom(s, B).A, rhom(s, B).C) - v.m, 1, 179)); return D(P.B, P.D); },
  'g8b12-L1q1': v => MN(isoT(v.a, v.b, v.c)),
  'g8b12-L1q2': v => isoH(v.a, v.b, v.c),
  'g8b12-L1q3': v => { const P = isoT(v.a, v.b, v.c), S = Math.round(area(P.A, P.B, P.C, P.D) * 1e6) / 1e6; let n = 0; while (n * v.u < S) n++; return n; }
};
function isoH(a, b, c) { return isoT(a, b, c).A[1]; }
