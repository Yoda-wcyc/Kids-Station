/* 國三 九上 1-2 比例線段：驗算。把點放進坐標，用「兩條線的方向一樣」去試出未知的長度（不用比例式）；面積用鞋帶公式 */
const A = [0, 0], U = [Math.cos(0.3), Math.sin(0.3)], W = [Math.cos(1.4), Math.sin(1.4)];
const go = (p, u, k) => [p[0] + u[0] * k, p[1] + u[1] * k], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], X = (p, q) => p[0] * q[1] - p[1] * q[0], dist = (p, q) => Math.hypot(...sub(p, q));
const at = (p, q, t) => go(p, sub(q, p), t), area = (...P) => Math.abs(P.reduce((n, p, i) => n + X(p, P[(i + 1) % P.length]), 0)) / 2;
// 直線 a（方向 u）和直線 b（方向 w）的交點
const cross = (a, u, b, w) => go(a, u, X(sub(b, a), w) / X(u, w));
// 二分法：f 在 lo、hi 之間變號的地方
const root = (f, lo = 1e-6, hi = 5000) => { const s = f(lo) < 0; if (s === f(hi) < 0) throw Error('沒有變號'); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < 0 === s) lo = m; else hi = m; } return (lo + hi) / 2; };
// 左邊兩段 a、b，右邊兩段 c、d：DE 和 BC 的方向差
const skew = (a, b, c, d) => X(sub(go(A, W, c), go(A, U, a)), sub(go(A, W, c + d), go(A, U, a + b))) / (a + b) / (c + d);
// 三邊長放進坐標：A 原點、B 在 x 軸
const sss = (ab, ac, bc) => { const x = (ab * ab + ac * ac - bc * bc) / 2 / ab; return { A, B: [ab, 0], C: [x, Math.sqrt(ac * ac - x * x)] }; };
const deOf = (ab, bc, ad) => { const T = sss(ab, (ab + bc) * 0.7, bc), D = go(A, [1, 0], ad); return dist(D, cross(D, sub(T.C, T.B), A, T.C)); };   // 過 D 畫 BC 的平行線，量 DE
const val = s => Object.fromEntries(s.split('，').map(x => x.split('＝')).map(([k, v]) => [k, +v]));
const calc = s => Function('return ' + s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/＋/g, '+'))();
module.exports = {
  up: v => root(x => skew(...v.g.map(y => y == null ? x : y))),
  prop: (v, q) => { const B = [7, 1], C = [2, 9], D = at(A, B, v.t), E = cross(D, sub(C, B), A, C), P = {}; [A, B, C, D, E].forEach((p, i) => P[v.n[i]] = p); const l = s => dist(P[s[0]], P[s[1]]); return q.ov.filter(o => { const [a, b, c, d] = o.split(/[：＝]/).map(l); return Math.abs(a / b - c / d) < 1e-9; }); },
  mid: v => { if (v.A) { const t = Math.PI / 180, C = [10, 0], B = A, dirA = [Math.cos((180 - v.A - v.C) * t), Math.sin((180 - v.A - v.C) * t)], P = cross(B, dirA, C, [-Math.cos(v.C * t), Math.sin(v.C * t)]), D = at(P, B, 0.5), E = at(P, C, 0.5), u = sub(P, D), w = sub(E, D); return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / t; } const f = bc => { const T = [3, 11]; return dist(at(T, A, 0.5), at(T, [bc, 0], 0.5)); }; return v.bc ? f(v.bc) : root(x => f(x) - v.de); },
  area: v => { const T = [3, 8], D = [v.a, 0], C = [v.a + v.b, 0], l = area(T, A, D), m = area(T, D, C), all = area(T, A, C); return [[l, m], [l, all], [m, l], [m, all]][v.i]; },
  tot: v => v.k === 2 ? root(x => skew(v.ad, v.ab - v.ad, x, v.ec)) : v.k ? root(x => deOf(v.ad + v.db, x, v.ad) - v.de, (v.ad + v.db) / 5, (v.ad + v.db) * 5) : deOf(v.ad + v.db, v.bc, v.ad),
  xx: v => { const f = x => skew(v.k1 * x + v.s, v.k2 * x + v.t, v.c, v.d), h = []; for (let x = 1; x < 60; x++) if (v.k1 * x + v.s > 0 && v.k2 * x + v.t > 0 && Math.abs(f(x)) < 1e-9) h.push(x); return h.length === 1 ? h[0] : NaN; },
  jud: (v, q) => { const par = o => { const g = val(o), a = g.AD != null ? g.AD : g.AB - g.DB, b = g.DB != null ? g.DB : g.AB - g.AD, c = g.AE != null ? g.AE : g.AC - g.EC, d = g.EC != null ? g.EC : g.AC - g.AE; if (!(a > 0 && b > 0 && c > 0 && d > 0)) throw Error('長度不合理 ' + o); return Math.abs(skew(a, b, c, d)) < 1e-9; }; return q.ov.filter(o => par(o) !== /不能說/.test(q.q)); },
  three: v => root(x => { const g = Object.assign({ [v.ask]: x }, v.g), a = g.AB, b = g.BC != null ? g.BC : g.AC - a, c = g.DE != null ? g.DE : g.DF - g.EF, d = g.EF != null ? g.EF : g.DF - c; return skew(a, b, c, d); }, 1e-6, v.ask !== 'DF' && v.g.DF ? v.g.DF - 1e-6 : 5000),   // 把一條直線平移，讓 A、D 重合
  two: v => { if (v.f) { const D = go(A, U, v.f + v.g), F = go(A, U, v.f), C = go(A, W, 20), E = cross(F, sub(C, D), A, W), B = cross(C, sub(D, E), A, U); return v.ask === 'AB' ? dist(A, B) : dist(D, B); } const ab = v.a + v.b, f = bc => { const T = sss(ab, (ab + bc) * 0.7, bc), D = [v.a, 0], E = cross(D, sub(T.C, T.B), A, T.C), F = cross(E, [1, 0], T.B, sub(T.C, T.B)); return [dist(F, T.C), dist(D, E)]; }; return v.bc ? f(v.bc)[0] : f(root(x => f(x)[1] - v.de, ab / 5, ab * 5))[0]; },
  areab: v => { const [a, b, c, d] = v.r, T = [4, 9], B = A, C = [13, 0], k = area(T, B, C); if (v.i === 2) return area(T, at(T, B, a / (a + b)), at(T, C, c / (c + d))) / k * v.all; const D = at(B, C, a / (a + b)), E = at(T, D, c / (c + d)); return v.i ? k / area(T, B, E) * v.abe : area(B, D, E) / k * v.all; },
  midq: v => { const per = (e, f) => { const P = [[-e * 0.3, 0], go(A, U, -f * 0.45), [e * 0.7, 0], go(A, U, f * 0.55)], M = P.map((p, i) => at(p, P[(i + 1) % 4], 0.5)); return M.reduce((n, p, i) => n + dist(p, M[(i + 1) % 4]), 0); }; return v.bd ? per(v.ac, v.bd) : root(x => per(v.ac, x) - v.per); },
  cmp: (v, q) => { const T = sss(v.ab, v.ac, v.bc), D = [v.ad, 0], E = cross(D, sub(T.C, T.B), A, T.C), l = { AE: dist(A, E), EC: dist(E, T.C), DB: dist(D, T.B), DE: dist(D, E) }, m = Math.max(...q.ov.map(k => l[k])); return q.ov.filter(k => l[k] === m); },
  wLadder: v => root(x => v.i ? skew(v.a, v.b, x, v.k) : skew(v.a, v.b, v.k, x)),
  wStair: v => v.de ? root(x => deOf(v.ab, v.bc, x) - v.de, 1e-6, v.ab) : deOf(v.ad + v.db, v.bc, v.ad),
  wTripod: v => v.de ? root(x => deOf(v.ad + v.db, x, v.ad) - v.de, (v.ad + v.db) / 5, (v.ad + v.db) * 5) : deOf(v.ab, v.bc, v.ab - v.db),
  wRiver: v => { const C = [0, 0], B = [0, v.b], D = [v.bd, v.b], E = [v.ce, 0]; return dist(B, cross(E, sub(D, E), C, [0, 1])); },   // 直線 ED 和 CB 的交點就是樹
  'g9a2-L1q1': v => root(x => skew(v.ad, v.ab - v.ad, x, v.ac - x), 1e-6, v.ac - 1e-6),
  'g9a2-L1q2': (v, q) => { const T = sss(v.ab, v.ac, v.bc), D = [v.ad, 0], de = dist(D, cross(D, sub(T.C, T.B), A, T.C)); return q.ov.filter(o => Math.abs(calc(o) - de) < 1e-9); },
  'g9a2-L1q3': v => v.ab - root(x => deOf(v.ab, v.bc, x) - v.de, 1e-6, v.ab)
};
