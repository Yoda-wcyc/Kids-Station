/* 國三 九上 1-4 相似三角形的應用與三角比：驗算。用真的角度（atan）和 Math.sin／cos／tan 算，或把點放進坐標量，不用邊長比 */
const D = Math.PI / 180, F = { sin: Math.sin, cos: Math.cos, tan: Math.tan }, A = { sin: Math.asin, cos: Math.acos, tan: Math.atan };
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), near = (a, b) => Math.abs(a - b) < 1e-7, val = x => Array.isArray(x) ? x[0] / x[1] : x;
const seg = (P, s) => dist(P[s[0]], P[s[1]]), rat = (P, s) => s.split('/').map(x => seg(P, x)).reduce((a, b) => a / b);
// 直角三角形：∠A＝t、知道一邊 → 三邊
const tri = (t, from, g) => { const h = from === 'h' ? g : from === 'o' ? g / Math.sin(t) : g / Math.cos(t); return { h, o: h * Math.sin(t), a: h * Math.cos(t) }; }, N = { AB: 'h', BC: 'o', AC: 'a' };
const angles = Array.from({ length: 89 }, (_, i) => i + 1);
// 每一句話用 1～89 度全部試一次
const SAY = {
  tanbig: () => angles.some(d => Math.tan(d * D) > 1 + 1e-9), sinlt: () => angles.every(d => Math.sin(d * D) < 1), swap: () => angles.every(d => near(Math.sin(d * D), Math.cos((90 - d) * D))),
  cosbig: () => angles.some(d => Math.cos(d * D) > 1), dbl: () => near(Math.sin(60 * D), 2 * Math.sin(30 * D)), tanlt: () => angles.every(d => Math.tan(d * D) < 1 - 1e-9), dec: () => angles.slice(1).every(d => Math.sin(d * D) < Math.sin((d - 1) * D)), scale: () => near(Math.tan(Math.atan2(3 * 5, 3 * 7)), 3 * Math.tan(Math.atan2(5, 7)))
};
module.exports = {
  sh: v => { const sun = Math.atan2(v.h, v.s); return (v.T == null ? v.S * Math.tan(sun) : v.T / Math.tan(sun)) / 10; },
  tri: v => F[v.f](v.at === 'A' ? Math.atan2(v.p, v.q) : Math.atan2(v.q, v.p)),
  opp: (v, q) => {   // 量長度：斜邊最長；對邊÷斜邊要等於量出來的角的 sin
    const all = Object.keys(v.P), b = all.find(x => x !== v.a && x !== v.c), u = [v.P[b][0] - v.P[v.a][0], v.P[b][1] - v.P[v.a][1]], w = [v.P[v.c][0] - v.P[v.a][0], v.P[v.c][1] - v.P[v.a][1]], t = Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w));
    const h = Math.max(...['01', '12', '02'].map(s => dist(v.P[all[s[0]]], v.P[all[s[1]]])));
    return q.ov.filter(s => v.i === 3 ? near(rat(v.P, s), Math.sin(t)) : near(seg(v.P, s) / h, [Math.sin(t), Math.cos(t), 1][v.i]));
  },
  sp: v => F[v.f](v.d * D),
  inv: v => tri(A[v.f](v.x[0] / v.x[1]), v.from, v.g)[v.to],
  side: v => tri(v.d * D, N[v.from], v.g)[N[v.to]],
  mir: v => { if (v.pole) return Math.tan(Math.atan2(v.h, v.a)) * (v.a + v.b) / 10; const t = Math.atan2(v.h, v.a); return Math.tan(t) * v.b / 10; },
  cmp: (v, q) => {
    if (v.P) { const b = seg(v.P, 'BC') / seg(v.P, 'AC'); return q.ov.filter(s => near(rat(v.P, s), F[v.f](Math.atan(b)))); }
    if (!v.f) { const c = k => Math.cos(Math.atan2(v.p * k, v.q * k)), x = c(v.k) / c(1); return near(x, 1) ? ['same'] : near(x, v.k) ? ['times'] : x < 1 ? ['part'] : ['sq']; }
    const x = F[v.f](Math.atan2(v.p * v.k, v.q * v.k)); return q.ov.filter(o => near(val(o), x));
  },
  two: v => {   // 高先設 1，量出三邊，再縮放到題目給的長度
    const B = [-1 / Math.tan(v.B * D), 0], C = [1 / Math.tan(v.C * D), 0], T = [0, 1], O = [0, 0], ab = dist(T, B), ac = dist(T, C), bc = dist(B, C);
    if (v.i === 0) return ac * v.m / ab; if (v.i === 1) return ab * 2 * v.m / ac; if (v.i === 2) return bc * 2 * v.m / ab;
    const k = v.m / dist(B, O), s = (ab + ac + bc) / 2; return Math.sqrt(s * (s - ab) * (s - ac) * (s - bc)) * k * k;
  },
  find: v => F[v.f](A[v.g](v.x[0] / v.x[1])),
  tf: (v, q) => q.ov.filter(k => SAY[k]()),
  wFlag: v => { let n = 0; while (n * v.s < v.S * 10) n++; return n / 10; },   // 高度每多 0.1 公尺，影長多 s/100；加到跟影長一樣
  wTree: v => v.d * Math.tan(Math.atan2(v.t[0], v.t[1])) + v.e / 10,
  wSlide: v => v.h / 10 / Math.sin(Math.asin(v.s[0] / v.s[1])),
  wKite: v => 1 + v.L * Math.sin(v.d * D),
  'g9a4-L1q1': v => v.S * Math.tan(Math.atan2(v.h, v.s)),
  'g9a4-L1q2': v => v.S * v.s2 / v.s,
  'g9a4-L1q3': v => (v.S * Math.tan(Math.atan2(v.h, v.s)) - v.e) / Math.tan(45 * D)
};
