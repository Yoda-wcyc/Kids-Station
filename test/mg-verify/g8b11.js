/* 國二 八下 4-2 平行四邊形：驗算。只用「兩組對邊平行」把四個頂點放進坐標，再量長度、角度、面積（不用對邊相等、互相平分這些性質） */
const R = Math.PI / 180, D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), on = (o, r, a) => [o[0] + r * Math.cos(a * R), o[1] + r * Math.sin(a * R)], eq = (a, b) => Math.abs(a - b) < 1e-6;
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)))) / R; };
const meet = (a, b, c, d) => { const x = b[0] - a[0], y = b[1] - a[1], u = d[0] - c[0], v = d[1] - c[1], t = ((c[0] - a[0]) * v - (c[1] - a[1]) * u) / (x * v - y * u); return [a[0] + t * x, a[1] + t * y]; };
const area = (...p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const line = (p, d) => [p, [p[0] + d[0], p[1] + d[1]]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
// D＝過 A 平行 BC、過 C 平行 AB 的兩條線的交點
const para = (a, b, B) => { const P = { B: [0, 0], C: [b, 0], A: on([0, 0], a, B) }; P.D = meet(...line(P.A, sub(P.C, P.B)), ...line(P.C, sub(P.A, P.B))); P.O = meet(P.A, P.C, P.B, P.D); return P; };
const quad = P => (P.O = meet(P.A, P.C, P.B, P.D), P), find = (f, lo = 0, hi = 400, st = 1) => { const o = []; for (let x = lo; x <= hi + 1e-9; x += st) if (eq(f(x), 0)) o.push(Math.round(x * 100) / 100); if (o.length !== 1) throw new Error('解不是剛好一個：' + o); return o[0]; };
// 一句話對不對：在一個真的四邊形上量
const say = (s, P) => { let m; const A3 = { A: 'DAB', B: 'ABC', C: 'BCD', D: 'CDA' }, a = k => ang(...A3[k].split('').map(x => P[x])), L = k => D(P[k[0]], P[k[1]]), th = k => { const d = sub(P[k[1]], P[k[0]]); return Math.atan2(d[1], d[0]) / R; }, mod = (x, n) => { const y = ((x % n) + n) % n; return Math.min(y, n - y); };
  if (s.includes('，')) return s.split('，').every(x => say(x, P));
  if ((m = /^∠(.)＝∠(.)$/.exec(s))) return eq(a(m[1]), a(m[2])); if ((m = /^∠(.)＋∠(.)＝180 度$/.exec(s))) return eq(a(m[1]) + a(m[2]), 180);
  if ((m = /^(..)＝(..)$/.exec(s)) || (m = /^(..) 和 (..) 一樣長$/.exec(s))) return eq(L(m[1]), L(m[2])); if ((m = /^(..) 平行 (..)$/.exec(s))) return eq(mod(th(m[1]) - th(m[2]), 180), 0); if ((m = /^(..) 垂直 (..)$/.exec(s))) return eq(mod(th(m[1]) - th(m[2]), 180), 90);
  throw new Error('看不懂 ' + s); };
const turn = P => ({ A: P.B, B: P.C, C: P.D, D: P.A });   // 換頂點的名字，方向也考慮到
const isP = P => say('AB 平行 CD，AD 平行 BC', P);
const ZOO = [{ A: [2, 3], B: [0, 0], C: [9, 0], D: [7, 3] }, { A: [0, 3], B: [0, 0], C: [7, 0], D: [4, 3] }, { A: [0, 3], B: [-4, 0], C: [0, -8], D: [4, 0] }, { A: [1, 5], B: [0, 0], C: [7, 1], D: [5, 4] }, { A: [2, 5], B: [0, 0], C: [8, 0], D: [4, 5] }, { A: [-4, 0], B: [1, -3], C: [4, 0], D: [-2, 6] }].flatMap(P => [P, turn(P), turn(turn(P)), turn(turn(turn(P)))]).map(quad);
if (ZOO.some(isP)) throw new Error('反例裡混進平行四邊形');
const sure = s => !ZOO.some(P => say(s, P)) && [58, 71, 124].some(t => say(s, para(5, 8, t)));   // 沒有反例，而且平行四邊形做得到
const near = (q, x) => q.ov.filter(y => eq(Array.isArray(y) ? y[0] / y[1] : y, x));
module.exports = {
  side: v => { if (v.t === 1) return find(b => { const P = para(v.a, b, 67); return D(P.A, P.B) + D(P.B, P.C) + D(P.C, P.D) + D(P.D, P.A) - v.P; }, 1, 60); const P = para(v.a, v.b, 67); return v.t ? D(P.A, P.B) + D(P.B, P.C) + D(P.C, P.D) + D(P.D, P.A) : D(P[v.n[0]], P[v.n[1]]); },
  ang: v => { const B = find(t => ang(para(5, 8, t).D, para(5, 8, t).A, [0, 0]) - v.x, 20, 160), P = para(5, 8, B); return v.t ? ang(P.A, P.B, P.C) : ang(P.B, P.C, P.D); },
  dia: v => { const q = v.t === 2 ? find(q => 2 * v.p + 2 * q - v.S, 1, 60) : v.q, A = [-v.p, 0], C = [v.p, 0], B = on([0, 0], q, 240), DD = meet(...line(A, sub(C, B)), ...line(C, sub(A, B))), O = meet(A, C, B, DD); return [D(A, O), D(B, DD), D(B, O)][v.t]; },
  tf: (v, q) => q.ov.filter(s => [52, 67, 118].every(t => say(s, para(5, 8, t)))),
  xx: v => { const x = find(x => v.c * x + v.e - v.L), P = v.t === 2 ? para(5, 8, 180 - v.L) : null; return P ? [x, ang(P.A, P.B, P.C)] : [x, find(y => v.f * y + v.g - v.M)]; },
  per: v => { const p = (...k) => D(k[0], k[1]) + D(k[1], k[2]) + D(k[2], k[0]); if (!v.t) { const P = para(v.a, v.b, v.O); return p(P.O, P.B, P.C) - p(P.O, P.A, P.B); }
    if (v.t === 1) { const t = Math.acos((v.a * v.a + v.b * v.b - v.m * v.m) / 2 / v.a / v.b) / R, A = [v.a, 0], B = on([0, 0], v.b, t); if (!eq(D(A, B), v.m)) throw 1; return p([0, 0], A, B); }
    return find(m => (v.Q - m) * 2 - v.P); },
  ar: v => { const h = v.t === 2 ? find(h => { const P = { B: [0, 0], C: [v.b, 0], A: [1, h], D: [1 + v.b, h] }; return area(P.A, P.B, P.C, P.D) - v.S; }, 1, 40) : v.h; if (v.t === 2) return h; const P = para(v.c, v.b, Math.asin(h / v.c) / R), S = area(P.A, P.B, P.C, P.D); if (!v.t) return S;
    const u = sub(P.D, P.C); return Math.abs(u[0] * (P.A[1] - P.C[1]) - u[1] * (P.A[0] - P.C[0])) / Math.hypot(...u); },   // 點到直線的距離
  jud: (v, q) => {
    if (v.m === 'ratio') return q.ov.filter(s => { const n = s.split('：').map(Number), t = n[0] + n[1] + n[2] + n[3], a = n.map(x => x / t * 360); return eq(a[0] + a[1], 180) && eq(a[1] + a[2], 180); });   // 同側內角相加 180 度 → 兩組對邊平行
    if (v.m === 'half') return q.ov.filter(s => { const n = s.match(/\d+/g).map(Number); return [55, 80, 115].every(t => isP({ A: [-n[0], 0], B: on([0, 0], n[1], 180 + t), C: [n[2], 0], D: on([0, 0], n[3], t) })); });
    return q.ov.filter(s => sure((v.plus ? v.plus + '，' : '') + s) === (v.m === 'yes')); },
  bis: v => { if (v.t === 3) { const P = para(5, 8, 180 - v.x), E = meet([0, 0], on([0, 0], 1, 90 - v.x / 2), P.A, P.D); return ang(P.B, E, P.D); }
    if (v.t === 1) return find(p => { const b = p / 2 - v.a; if (b <= v.a) return 1; const P = para(v.a, b, 64), E = meet([0, 0], on([0, 0], 1, 32), P.A, P.D); return D(E, P.D) - v.e; }, 4, 200);
    const P = para(v.a, v.b, v.B), E = meet([0, 0], on([0, 0], 1, v.B / 2), P.A, P.D), F = meet(P.C, on(P.C, 1, 180 - (180 - v.B) / 2), P.A, P.D); return v.t ? D(E, F) : D(E, P.D); },
  coor: v => { for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) { if (v.M) { if (eq(D([x, y], v.M), D(v.A, v.M)) && eq((v.A[0] - v.M[0]) * (y - v.M[1]), (v.A[1] - v.M[1]) * (x - v.M[0])) && (x !== v.A[0] || y !== v.A[1])) return [x, y]; } else if (isPt(v.A, v.B, v.C, [x, y])) return [x, y]; } },
  cut: (v, q) => { const P = para(6, 8, 66), S0 = area(P.A, P.B, P.C, P.D);
    if (v.c) { const k = 2 * (v.a + v.c), z = Math.sqrt(k / S0), Q = para(6 * z, 8 * z, 66), X = [8 * z * 2 * v.a / k + Q.A[0] * 2 * v.b / k, Q.A[1] * 2 * v.b / k]; if (!eq(area(X, Q.A, Q.B), v.a) || !eq(area(X, Q.B, Q.C), v.b) || !eq(area(X, Q.C, Q.D), v.c)) throw new Error('三塊的面積做不出來'); return near(q, area(X, Q.D, Q.A)); }
    const u = v.S / S0; if (!v.a) return near(q, area(P.O, P.B, [4, 0]) * u); let lo = 0, hi = 8; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; area(P.A, P.B, [P.A[0] + m, P.A[1]]) * u < v.a ? lo = m : hi = m; } return near(q, area(P.C, P.D, [P.A[0] + lo, P.A[1]]) * u); },
  wGate: v => { const P = para(v.i ? v.a : 5, v.i ? v.b : 8, v.i ? 70 : v.y); return v.i ? D(P.A, P.B) + D(P.B, P.C) + D(P.C, P.D) + D(P.D, P.A) : ang(P.B, P.C, P.D); },
  wTable: v => { const x = v.i ? 50 : v.x, y = v.i ? 57 : v.y, w = v.i ? v.w : 60, B = [0, 0], C = [w, 0], O = meet(B, on(B, 1, x), C, on(C, 1, 180 - y)), A = [2 * O[0] - C[0], 2 * O[1]], E = [2 * O[0], 2 * O[1]]; return v.i ? D([A[0] - v.e, A[1]], [E[0] + v.e, E[1]]) : ang(O, A, E); },
  wRug: v => { const h = v.i ? find(h => area([1, h], [0, 0], [v.b, 0], [1 + v.b, h]) - v.S, 0.1, 5, 0.1) : v.h; return v.i ? h : area([1, h], [0, 0], [v.b, 0], [1 + v.b, h]) * v.k; },
  wPark: v => { if (v.i) { let n = 0; while ((n + 1) * v.w + v.e <= v.X + 1e-9) n++; return n; } let s = v.L; for (let j = 0; j < v.n; j++) s += v.L + v.w; return s; },
  'g8b11-L1q1': v => { const P = para(40, 60, v.B); return ang(P.B, P.A, P.D); },
  'g8b11-L1q2': v => { const T = [90, 75, 53].map(t => para(v.a, v.b, t)), all = f => T.every(f); return [['平行', all(P => say('AD 平行 BC', P))], ['等長', all(P => say('AC＝BD', P))], ['距離', all(P => eq(P.A[1], T[0].A[1]))], ['垂直', all(P => say('AB 垂直 BC', P))]].filter(x => x[1]).map(x => x[0]); },
  'g8b11-L1q3': v => { const f = h => area([Math.sqrt(v.a * v.a - h * h), h], [0, 0], [v.b, 0], [v.b + Math.sqrt(v.a * v.a - h * h), h]); return f(v.a) - f(v.h); }
};
function isPt(A, B, C, P) { const c = (p, q, r, s) => (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]); return c(A, B, P, C) === 0 && c(B, C, A, P) === 0; }
