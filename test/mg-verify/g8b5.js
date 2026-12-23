/* 國二 八下 3-1 內角與外角：驗算。把點放進坐標、量出角度；多邊形真的畫出來，把每個角量完加起來（不用 (n−2)×180、外角定理） */
const RAD = Math.PI / 180, O = [0, 0], on = (p, r, d) => [p[0] + r * Math.cos(d * RAD), p[1] + r * Math.sin(d * RAD)];
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / RAD; };
const meet = (a, b, c, d) => { const k = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / k; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
const tri = (B, C) => { const b = O, c = [7, 0]; return [meet(b, on(b, 1, B), c, on(c, 1, 180 - C)), b, c]; };              // 知道下面兩個角，兩條邊延長去找頂點
const D = [12, 0], E = [-5, 0];
const ring = n => Array.from({ length: n }, (_, i) => on(O, 5, 360 / n * i));                                         // 正 n 邊形：圓上平均放 n 個點
const inner = n => { const p = ring(n); return ang(p[n - 1], p[0], p[1]); };
const total = n => { const p = Array.from({ length: n }, (_, i) => [5 * Math.cos(2 * Math.PI * i / n), 3 * Math.sin(2 * Math.PI * i / n)]); return p.reduce((s, x, i) => s + ang(p[(i + n - 1) % n], x, p[(i + 1) % n]), 0); };   // 橢圓上的 n 邊形，角不一樣大，量完加起來
const findN = f => { for (let n = 3; n < 60; n++) if (Math.abs(f(n)) < 1e-6) return n; };
const walk = (t, s) => { let p = O, d = 0, len = 0; do { p = on(p, s, d); d += t; len += s; } while (Math.hypot(...p) > 1e-6 && len < 9999); return len; };
const pick = (q, f) => q.ov.filter(f), num = (v, q, x) => q.t === 'mc' ? q.ov.filter(y => Math.abs((Array.isArray(y) ? y[0] / y[1] : y) - x) < 1e-6) : x;
const kindOf = m => Math.abs(m - 90) < 1e-6 ? '直角' : m > 90 ? '鈍角' : '銳角';
module.exports = {
  rel: v => [() => ang([0, 1], O, on(O, 1, v.x)), () => ang([1, 0], O, on(O, 1, 180 - v.x)), () => ang([-1, 0], O, on(O, 1, v.x + 180)), () => ang([1, 0], O, on(O, 1, v.x + 180)),
    () => { let a = 1; while (ang(on(O, 1, a), O, [0, 1]) - v.x > 1e-6) a++; return ang(on(O, 1, a), O, [-1, 0]); }][v.i](),
  tri: v => { const t = tri(v.x, v.y); return ang(t[1], t[0], t[2]); },
  ext: v => { const t = tri(v.y, 180 - v.x - v.y); return ang(t[0], t[2], D); },
  nm: (v, q) => {
    const t = tri(v.y, 180 - v.x - v.y), P = { [v.L[0]]: t[0], [v.L[1]]: t[1], [v.L[2]]: t[2], [v.L[3]]: D, [v.L[4]]: [2 * t[2][0] - t[0][0], 2 * t[2][1] - t[0][1]] };
    const m = s => s.split('＋').reduce((x, y) => x + ang(P[y[1]], P[y[2]], P[y[3]]), 0), acd = ang(t[0], t[2], D), want = [acd, acd, 180 - acd, 180 - acd][v.i]; return pick(q, s => Math.abs(m(s) - want) < 1e-6);
  },
  two: v => v.i % 2 ? (t => ang(t[1], t[0], t[2]))(tri(v.y, v.c)) : (() => { let b = 1; for (; b < 180; b++) { const t = tri(b, 180 - v.e); if (Math.abs(ang(t[1], t[0], t[2]) - v.x) < 1e-6) return b; } })(),
  quad: (v, q) => {
    if (v.k) { const s = v.k.reduce((a, b) => a + b), T = total(4); return Math.max(...v.k.map(k => k * T / s)); }
    const [a, b, c] = v.a, A = O, B = [6, 0], P = on(B, 4, 180 - b), S = meet(A, on(A, 1, a), P, on(P, 1, 360 - b - c)), x = ang(P, S, A); return num(v, q, v.i === 1 ? ang(A, S, [2 * S[0] - P[0], 2 * S[1] - P[1]]) : x);   // 從 B 走到 C 再轉 c 度，跟 AD 的線相交
  },
  sum: v => v.a ? total(5) - v.a.reduce((a, b) => a + b) : total(v.n),
  reg: (v, q) => { const p = ring(v.n); return num(v, q, v.i === 1 ? ang(p[v.n - 1], p[0], [2 * p[0][0] - p[1][0], 2 * p[0][1] - p[1][1]]) : v.i === 3 ? inner(v.n) - inner(v.m) : inner(v.n)); },
  kind: (v, q) => { const y = v.i === 1 ? 180 - v.z : v.y, t = tri(v.x, y), m = Math.max(v.x, y, ang(t[1], t[0], t[2])); return pick(q, s => s === kindOf(m) + '三角形'); },
  idx: v => findN(n => v.s ? total(n) - v.s : v.t ? inner(n) - v.t : total(n) - v.k * total(v.m)),
  bis: v => {
    const I = (B, C) => { const b = O, c = [7, 0]; return ang(b, meet(b, on(b, 1, B / 2), c, on(c, 1, 180 - C / 2)), c); };
    if (v.i < 2) return I(v.B, v.C); if (v.i === 2) { for (let a = 1; a < 180; a++) if (Math.abs(I((180 - a) * 0.4, (180 - a) * 0.6) - v.t) < 1e-6) return a; }
    const [A, B, C] = tri(v.B, v.C), b = Math.hypot(C[0] - A[0], C[1] - A[1]), c = Math.hypot(A[0], A[1]), d = [7 * c / (b + c), 0]; return ang(A, d, C);   // 角平分線把對邊分成兩邊的比（只在驗算用）
  },
  mix: (v, q) => {
    if (v.i === 2) { const a = inner(v.n), b = inner(2 * v.n), S = total(v.n), T = total(2 * v.n), ok = (x, y) => Math.abs(x - y) < 1e-6, m = { 每個外角變成一半: ok(180 - b, (180 - a) / 2), '每個內角變成 2 倍': ok(b, 2 * a), '內角和剛好變成 2 倍': ok(T, 2 * S), '內角和只多 360 度': ok(T, S + 360) }; return pick(q, s => m[s]); }
    // 這個外角在 C：∠A 從很小試到很大，每一個三角形都成立才算「一定對」
    const all = []; for (let a = 3; a < v.e - 2; a += 4) { const t = tri(v.e - a, 180 - v.e); all.push({ A: ang(t[1], t[0], t[2]), B: v.e - a, C: 180 - v.e }); }
    const hold = (s, t) => { const k = kindOf(Math.max(t.A, t.B, t.C)); if (/^一定是/.test(s)) return s.indexOf(k) > 0; if (/都有可能/.test(s)) return new Set(all.map(u => kindOf(Math.max(u.A, u.B, u.C)))).size === 3; const r = +/(\d+) 度/.exec(s)[1]; return /＋/.test(s) ? Math.abs(t[s[1]] + t[s[4]] - r) < 1e-6 : Math.abs(t.A - r) < 1e-6 && Math.abs(t.B - r) < 1e-6; };
    return pick(q, s => all.every(t => hold(s, t)));
  },
  wRoof: v => { const t = tri(v.x, v.i ? 180 - v.x - v.z : v.y); return v.i ? ang(t[0], t[2], t[1]) : ang(t[1], t[0], t[2]); },
  wFold: v => {
    const ref = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], k = ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y), f = [a[0] + k * x, a[1] + k * y]; return [2 * f[0] - p[0], 2 * f[1] - p[1]]; };
    if (!v.i) return ang([0, 1], O, ref([5, 0], O, on(O, 9, v.x)));
    const [A, B, C] = tri(v.b, 180 - v.b - v.x), d = on(A, 1, v.b + 180), e = meet(d, on(d, 1, v.b - v.u), A, C), P = ref(A, d, e); return ang(B, d, P) + ang(C, e, P);   // 摺痕：在 D 跟 DA 夾 u 度
  },
  wTile: v => { let left = 360; [v.n, v.m].forEach(n => { left -= inner(n); }); return left; },
  wTurn: v => v.s ? walk(v.t, v.s) : (p => ang([2 * p[1][0] - p[0][0], 2 * p[1][1] - p[0][1]], p[1], p[2]))(ring(v.n)),
  'g8b5-L1q1': v => inner(v.n),
  'g8b5-L1q2': (v, q) => pick(q, s => { const n = { 正五邊形: 5, 正六邊形: 6, 正九邊形: 9, 正十邊形: 10 }[s], k = 360 / inner(n); return Math.abs(k - Math.round(k)) < 1e-6; }),
  'g8b5-L1q3': v => findN(n => inner(v.a) + inner(v.b) + inner(n) - 360)
};
