/* 國二 八下 4-1 平行線與截角性質：驗算。把線畫進坐標、量出角度（不用同位角、內錯角、同側內角的性質）；摺紙真的翻過去，折線真的走一遍 */
const RAD = Math.PI / 180, O = [0, 0], on = (p, r, d) => [p[0] + r * Math.cos(d * RAD), p[1] + r * Math.sin(d * RAD)];
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / RAD; };
const dirs = (x, y) => ang(on(O, 1, x), O, on(O, 1, y));                                                                  // 兩個方向夾幾度
const meet = (a, b, c, d) => { const k = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / k; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
const ray = (p, d, y) => meet(p, on(p, 1, d), [0, y], [1, y]);                                                            // 從 p 往 d 度走，走到高度 y
const mirror = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], k = ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y), f = [a[0] + k * x, a[1] + k * y]; return [2 * f[0] - p[0], 2 * f[1] - p[1]]; };
const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
const near = (a, b) => Math.abs(a - b) < 1e-6, pick = (q, f) => q.ov.filter(f), val = y => Array.isArray(y) ? y[0] / y[1] : y, num = (q, x) => q.t === 'mc' ? pick(q, y => near(val(y), x)) : x;
const scan = f => { for (let x = 1; x < 180; x++) if (near(f(x), 0)) return x; };
// 位置 k 的兩條邊往哪裡（右上、左上、左下、右下；0～3 在 L、4～7 在 M，M 歪 w 度）
const sides = (k, t, w = 0) => { const s = k < 4 ? 0 : w; return [[s, t], [t, 180 + s], [180 + s, 180 + t], [180 + t, 360 + s]][k % 4]; };
const at = (k, t, w) => dirs(...sides(k, t, w));
// 從圖判斷名字：角平分線往哪裡走
const name = (a, b) => {
  const t = 65, P = [3 / Math.tan(t * RAD), 3], Q = [-P[0], -3], see = k => { const [x, y] = sides(k, t), v = k < 4 ? P : Q, m = on(v, 0.5, (x + y) / 2); return { cross: k < 4, up: m[1] > v[1], left: Math.sign((P[0] - Q[0]) * (m[1] - Q[1]) - (P[1] - Q[1]) * (m[0] - Q[0])), inside: Math.abs(m[1]) < 3 }; }, A = see(a), B = see(b);
  if (A.cross === B.cross) return a === b ? '' : A.up !== B.up && A.left !== B.left ? '對頂角' : '';
  if (A.up === B.up && A.left === B.left) return '同位角'; if (A.inside && B.inside) return A.left === B.left ? '同側內角' : '內錯角'; return '';
};
const plain = v => at(v.to, v.t);
const strip = x => { const E = [0, 3], F = ray(E, -x, 0), D = [40, 3], d = mirror(D, E, F), G = meet(E, d, O, [1, 0]); return { AEG: ang([-9, 3], E, G), EGB: ang(E, G, [G[0] - 5, 0]), EFB: ang(E, F, [F[0] - 5, 0]), DEF: ang(D, E, F) }; };
const zig = (a, b) => dirs(a, -b);                                     // E 看 B 的方向、E 看 D 的方向
module.exports = {
  nm: (v, q) => { const k = v.n.indexOf(v.k); return v.i === 3 ? pick(q, s => s === name(k, v.n.indexOf(v.to))) : pick(q, x => name(k, v.n.indexOf(val(x))) === ['同位角', '內錯角', '同側內角', '', '同位角'][v.i]); },
  cor: plain, alt: plain,
  co: v => { if (v.i !== 3) return plain(v); const A = [0, 4], B = ray(A, -v.t, 0); return ang(A, B, [B[0] + 5, 0]); },
  xx: (v, q) => { let got; for (let t = 1; t < 180; t++) { const x = (at(v.k, t) - v.m) / v.a; if (x > 0 && near(v.c * x + v.n, at(v.to, t))) got = v.i === 3 ? v.a * x + v.m : x; } return num(q, got); },
  par: (v, q) => {
    if (v.i < 3) {   // 條件要「平行時一定成立、歪掉就不成立」
      const hold = (s, t, w) => { const [a, b] = s.match(/\d+/g).slice(0, 2).map(x => at(v.n.indexOf(+x), t, w)); return near(/＋/.test(s) ? a + b - 180 : a - b, 0); };
      return pick(q, s => [50, 65, 83, 101, 127].every(t => hold(s, t, 0) && [-17, -9, -4, 5, 12, 21].every(w => !hold(s, t, w))));
    }
    const d = {}; ['K', 'L', 'M'].forEach((c, j) => { d[c] = v.side[j] ? 90 + v.sh[j] - 180 : 90 - v.sh[j]; });   // N 直直往上；線往右的那一頭朝哪裡
    const pa = (a, b) => near(d[a], d[b]); return pick(q, s => s === '都不平行' ? !pa('K', 'L') && !pa('L', 'M') && !pa('K', 'M') : pa(s[0], s[2]));
  },
  tri: (v, q) => {
    if (v.i === 0) { const A = on(O, 6, v.b), C = ray(A, 180 + v.b + v.a, 0); return ang(A, C, O); }
    if (v.i === 1) { const B = ray(O, 180 + v.b, -4), C = ray(O, 180 + v.b + v.a, -4); return ang(O, C, B); }
    if (v.i === 2) { const B = [5, 0], D = ray(O, -v.a, -40), C = ray(B, v.b + 180, -40); return ang(O, meet(O, D, B, C), C); }
    if (v.i === 3) { const E = on(O, 5, v.t); return ang(E, ray(E, (180 + v.t + 360) / 2, 0), O); }
    return num(q, ang(O, meet(O, on(O, 1, v.b), [6, 0], on([6, 0], 1, 180 - v.c)), [6, 0]));
  },
  fold: v => { if (v.i < 2) return strip(scan(x => near(x, 90) || near(x, 45) ? 1 : strip(x).EFB - v.x))[v.i ? 'AEG' : 'EGB']; const x = scan(z => z >= 90 ? 1 : strip(z)[v.i === 2 ? 'AEG' : 'EGB'] - v.y); return strip(x)[v.i === 2 ? 'EFB' : 'DEF']; },
  zig: v => v.i === 1 ? scan(b => zig(v.a, b) - v.e) : v.i === 3 ? (() => { const B = [0, 3], E = on(B, 5, 180 - v.a), D = ray(E, -v.b, 0); return ang(B, E, D); })() : zig(v.a, v.b),
  zigg: v => {
    if (v.i === 1) { const f = v.a + v.e + 180 + v.f; return dirs(f + 180, 180); }                                        // 一個轉角一個轉角走：E 看 B 是 a 度，轉 e 度看到 F…最後在 D 量
    const last = f => dirs(v.a - v.e + 180 + f + 180, 0); return v.i ? scan(f => f <= v.e - v.a ? 1 : last(f) - v.d) : last(v.f);
  },
  area: (v, q) => {
    if (v.i === 0) { const s = { 'ABC': area(v.A, v.B, v.C), 'DBC': area(v.D, v.B, v.C), 'EBC': area(v.E, v.B, v.C) }, m = Math.max(...Object.values(s)), top = Object.keys(s).filter(k => near(s[k], m)); return pick(q, x => top.length === 3 ? x === '三個一樣大' : x === '三角形 ' + top[0]); }
    if (v.i === 1) { const B = O, C = [2, 0], A = [0.6, v.S], P = meet(A, C, [0, v.s], [1, v.s]), D = ray(B, Math.atan2(P[1], P[0]) / RAD, v.S); return num(q, area(P, C, D)); }
    let h = 1; while (!near(area([1, h], O, [v.b, 0]), v.S)) h++; return num(q, area([3, h], [20, 0], [20 + v.c, 0]));
  },
  wPark: v => dirs(v.i ? 0 : 180, v.x),
  wRail: v => v.i ? scan(t => t >= 90 ? 1 : dirs(270, t + 180) - v.y) : dirs(270, v.t),
  wBox: v => { const C = [7, 0], D = [7, 7 * Math.tan(v.x * RAD)], A = [0, D[1]], P = mirror(C, O, D), E = meet(O, P, A, D); return v.i ? ang(O, E, D) : ang(A, E, O); },
  wRoad: v => v.i ? dirs(v.x, 180) : dirs(v.x + v.y, 0),
  'g8b10-L1q1': v => { const s = 90 - v.x; return dirs(270, s); },
  'g8b10-L1q2': (v, q) => pick(q, x => near(val(x), dirs(180 + v.x, 0))),
  'g8b10-L1q3': v => { const E = on(O, 7, v.a), C = on(E, 5, 180 - v.b); return ang(O, E, C); }
};
