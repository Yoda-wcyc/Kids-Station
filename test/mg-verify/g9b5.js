/* 國三 九下 3-1、3-2 立體圖形：驗算。把立體真的放進坐標，一面一面算面積（向量外積）、數頂點稜面；圓的部分切成很多小片加起來；展開圖從選項的圖讀多邊形，正方體真的摺一次 */
const P2 = Math.PI;
const sub = (a, b) => a.map((x, i) => x - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), len = a => Math.hypot(...a);
const face = p => { let s = [0, 0, 0]; for (let i = 1; i + 1 < p.length; i++) s = s.map((x, k) => x + cross(sub(p[i], p[0]), sub(p[i + 1], p[0]))[k]); return len(s) / 2; };   // 空間多邊形的面積
const area = fs => fs.reduce((s, f) => s + face(f), 0);
const prism = (b, h) => { const lo = b.map(p => [p[0], p[1], 0]), up = b.map(p => [p[0], p[1], h]), n = b.length; return [lo, up, ...b.map((_, i) => [lo[i], lo[(i + 1) % n], up[(i + 1) % n], up[i]])]; };
const vol = fs => Math.abs(fs.reduce((s, f, k) => { let t = 0; for (let i = 1; i + 1 < f.length; i++) t += dot(f[0], cross(f[i], f[i + 1])); return s + (k === 0 ? -t : t); }, 0) / 6);   // 有向四面體；第 0 面（底）的方向相反
const square = (a, z = 0) => [[0, 0, z], [a, 0, z], [a, a, z], [0, a, z]], pyramid = (a, h, z = 0) => { const b = square(a, z), t = [a / 2, a / 2, z + h]; return [b, ...b.map((p, i) => [p, b[(i + 1) % 4], t])]; };
const N = 20000;   // 圓切成 N 片，誤差再用外插消掉
const lim = f => { const a = f(N), b = f(2 * N); return (4 * b - a) / 3; };
const disk = r => lim(n => n * r * r * Math.sin(2 * P2 / n) / 2), ring = r => lim(n => 2 * n * r * Math.sin(P2 / n));   // 圓面積、圓周長
const coneSide = (r, h) => lim(n => n * r * Math.sin(P2 / n) * Math.hypot(h, r * Math.cos(P2 / n)));                    // n 個等腰三角形
const C = { A: [0, 0, 3], B: [5, 0, 3], C: [5, 4, 3], D: [0, 4, 3], E: [0, 0, 0], F: [5, 0, 0], G: [5, 4, 0], H: [0, 4, 0] }, vec = e => sub(C[e[1]], C[e[0]]);
const zero = a => len(a) < 1e-9, relation = (e, f) => { const u = vec(e), w = vec(f); if (zero(cross(u, w))) return zero(cross(u, sub(C[f[0]], C[e[0]]))) ? 'o' : 'p'; return Math.abs(dot(cross(u, w), sub(C[f[0]], C[e[0]]))) < 1e-9 ? (Math.abs(dot(u, w)) < 1e-9 ? 'x' : '?') : 's'; };
const normal = f => cross(sub(C[f[1]], C[f[0]]), sub(C[f[2]], C[f[0]])), par = (e, f) => Math.abs(dot(vec(e), normal(f))) < 1e-9 && Math.abs(dot(sub(C[e[0]], C[f[0]]), normal(f))) > 1e-9;
const solidOf = (kind, n) => { const E = new Set(), F = [], V = new Set(), add = f => { F.push(f); f.forEach((p, i) => { V.add(p); E.add([p, f[(i + 1) % f.length]].sort().join('-')); }); }, lo = [...Array(n)].map((_, i) => 'a' + i), up = lo.map(s => s.replace('a', 'b')); add(lo); if (kind === 'prism') { add(up); lo.forEach((p, i) => add([p, lo[(i + 1) % n], up[(i + 1) % n], up[i]])); } else lo.forEach((p, i) => add([p, lo[(i + 1) % n], 't'])); return { v: V.size, e: E.size, f: F.length }; };
const polys = svg => [...svg.matchAll(/<polygon points="([^"]+)"/g)].map(m => m[1].split(' ').map(p => p.split(',').map(Number)));
const mid = p => p.reduce((s, x) => s + x[1], 0) / p.length;
// 正方體：從第一格開始滾，每一格記下「底、上、右」是哪一面；六格的底都不同才摺得成
const folds = s => { const g = s.split('／').map(r => [...r].map(c => c === '■')), all = g.flat().filter(Boolean).length, seen = {}, got = new Set(), y0 = 0, x0 = g[0].indexOf(true), go = (y, x, d, u, r) => { if (!(g[y] || [])[x] || seen[y + ',' + x]) return; seen[y + ',' + x] = 1; got.add(d); go(y, x + 1, r, u, 7 - d); go(y, x - 1, 7 - r, u, d); go(y - 1, x, u, 7 - d, r); go(y + 1, x, 7 - u, d, r); }; go(y0, x0, 1, 2, 3); return all === 6 && Object.keys(seen).length === 6 && got.size === 6; };
const find = (f, y, hi = 400) => { for (let x = 1; x <= hi; x++) if (Math.abs(f(x) - y) < 1e-6 * Math.max(1, y)) return x; return NaN; };
module.exports = {
  line: (v, q) => v.i === 0 ? q.ov.filter(x => relation(v.e, x) === 's') : v.i === 1 ? q.ov.filter(x => relation(v.e, x) === 'p') : v.i === 2 ? [relation(v.e, v.b)] : v.i === 3 ? q.ov.filter(x => zero(cross(vec(x), normal(v.f)))) : q.ov.filter(f => par(v.e, f)),
  cnt: v => v.E ? [...Array(40)].map((_, i) => i + 3).find(n => solidOf('prism', n).e === v.E) : solidOf(v.kind, v.n)[v.ask],
  pv: v => { if (v.V) return find(h => vol(prism([[0, 0], [v.p, 0], [0, v.q]], h)), v.V); if (v.B) { let s = 0; for (let i = 0; i < v.h; i++) s += v.B; return s; } return vol(prism(v.p ? [[0, 0], [v.p, 0], [0, v.q]] : v.a ? [[0, 0], [v.b, 0], [v.a + 1, v.g], [1, v.g]] : [[v.m / 2, 0], [0, v.k / 2], [-v.m / 2, 0], [0, -v.k / 2]], v.h)); },
  pa: v => { if (v.b) return area(prism(v.b, v.h)); let s = v.B + v.B; for (let i = 0; i < v.h; i++) s += v.C; return s; },
  cyl: v => { if (v.L) { const r = find(x => ring(x), v.L * P2); return disk(r) * v.h; } return v.ask === 'V' ? disk(v.a) * v.h : 2 * disk(v.a) + ring(v.a) * v.h; },
  cone: v => coneSide(v.a, v.h || Math.sqrt(v.l * v.l - v.a * v.a)) + (v.all ? disk(v.a) : 0),
  pyr: v => area(pyramid(v.a, v.h || (v.s ? Math.sqrt(v.s ** 2 - v.a ** 2 / 4) : Math.sqrt(v.e ** 2 - v.a ** 2 / 2)))),
  net: (v, q) => {
    const cnt = s => { const p = polys(s); return [p.filter(x => x.length === 3).length, p.filter(x => x.length === 4).length]; };
    if (v.i === 0) { const [t, s] = cnt(q.svg); return [{ '2,3': '三角柱', '4,0': '三角錐', '0,6': '四角柱', '4,1': '四角錐' }[t + ',' + s]]; }
    if (v.i === 2) return q.ov.filter(folds);
    return q.ov.filter((x, i) => { const p = polys(q.opts[i]), [t, s] = cnt(q.opts[i]); if (v.i === 3) return t === 4 && s === 1; if (t !== 2 || s !== 3) return false; const m = mid(p.find(y => y.length === 4)), T = p.filter(y => y.length === 3).map(mid); return (T[0] - m) * (T[1] - m) < 0; });
  },
  fan: v => { if (v.A) return find(l => ring(v.a) / ring(l) * 360, v.A); const l = v.l || Math.hypot(v.a, v.h); return ring(v.a) / l * 180 / P2; },   // 弧長÷半徑＝弧度
  comb: v => {
    if (v.d && v.g) return area(prism([[0, 0], [v.a, 0], [v.a, v.g], [v.b, v.g], [v.b, v.h], [0, v.h]], v.d).slice(2)) + 2 * (v.a * v.h - (v.a - v.b) * (v.h - v.g));
    if (v.d) return area(prism(square(v.a), v.d)) - 2 * face(square(v.b)) + area(prism(square(v.b), v.d).slice(2));
    if (v.b) return 2 * disk(v.a) + ring(v.a) * v.h + 2 * disk(v.b) + ring(v.b) * v.g - 2 * disk(v.b);
    const body = prism(square(v.a), v.h); return area([body[0], ...body.slice(2), ...pyramid(v.a, Math.sqrt(v.g ** 2 - v.a ** 2 / 4), v.h).slice(1)]);
  },
  rev: v => v.b ? find(s => area(pyramid(v.b, Math.sqrt(Math.max(0, s * s - v.b * v.b / 4)))), v.S) : find(l => l > v.a ? coneSide(v.a, Math.sqrt(l * l - v.a * v.a)) : 0, v.S * P2),
  tf: (v, q) => {   // 12 條稜全部列出來，每一句逐條、逐對檢查
    const E = Object.keys(C).flatMap((a, i, k) => k.slice(i + 1).map(b => a + b)).filter(e => vec(e).filter(x => x).length === 1), inn = (e, f) => f.includes(e[0]) && f.includes(e[1]);
    const all = S => S.length > 1 && S.every((a, i) => S.slice(i + 1).every(b => relation(a, b) === 'p')), H = {
      pp: () => all(E.filter(e => zero(cross(vec(e), normal('ABCD'))))), ll: () => all(E.filter(e => Math.abs(dot(vec(e), vec('AE'))) < 1e-9)), no: () => E.filter(e => /[ps]/.test(relation(e, 'AE'))).every(e => relation(e, 'AE') === 'p'),
      fp: () => all(E.filter(e => par(e, 'ABCD'))), px: () => E.filter(a => inn(a, 'ABCD')).every(a => E.filter(b => inn(b, 'EFGH')).every(b => relation(a, b) === 'p')) };
    return E.length === 12 ? q.ov.filter(k => H[k]()) : []; },
  wBox: v => vol(prism([[0, 0], [v.p, 0], [0, v.q]], v.h)),
  wTank: v => { if (v.p) return disk(v.p) * v.h / P2 * 3.14 / 1000; let x = 0; while (vol(prism([[0, 0], [v.a, 0], [v.a, v.b], [0, v.b]], x + 1)) <= v.W * 1000 + 1e-6) x++; return x; },
  wCan: v => v.n * (ring(v.a) * v.h + (v.side ? 0 : 2 * disk(v.a))),
  wTent: v => { const f = prism([[0, 0], [v.w, 0], [v.w / 2, v.h]], v.L); return Math.round((area(f) - face(f[2])) * 1e6) / 1e6; },
  wHat: v => coneSide(v.a, v.h),
  wRoof: v => { let left = area(pyramid(v.a, v.h).slice(1)), n = 0; while (left > 1e-6) { left -= v.c; n++; } return n; },
  'g9b5-L1q1': v => ring(v.a),
  'g9b5-L1q2': v => ring(v.a) / v.l * 180 / P2,
  'g9b5-L1q3': v => { const t = ring(v.a) / v.l * 180 / P2; let sheets = 0, left = 0, made = 0; while (made < v.n) { if (left < t - 1e-6) { sheets++; left = 360; } left -= t; made++; } return sheets; }
};
