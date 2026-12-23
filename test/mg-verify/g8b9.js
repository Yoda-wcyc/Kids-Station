/* 國二 八下 3-5 三角形的邊角關係：驗算。圍不圍得成＝兩個圓有沒有交在直線外面；長度一個一個試；邊角大小直接在坐標上量（不用「兩邊相加」「大邊對大角」「外角」這些性質） */
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const A = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / D(a, v) / D(b, v)) * 180 / Math.PI; };
const near = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a));
// 底邊 a 放平，兩端畫半徑 b、c 的圓，交點離底邊多高；高度 > 0 才是三角形
const tri = (a, b, c) => { if (a <= 0 || b <= 0 || c <= 0) return false; const x = (a * a + b * b - c * c) / (2 * a); return b * b - x * x > 1e-9; };
const cnt = (n, f) => { let k = 0; for (let x = 1; x <= n; x++) if (f(x)) k++; return k; };
const all = f => { const o = []; for (let x = 1; x < 400; x++) if (f(x)) o.push(x); return o; };
const plain = s => s.replace(/<[^>]+>/g, '');
const meas = (P, t, T) => { let k = t.replace('∠', ''); if (t[0] !== '∠') return D(P[k[0]], P[k[1]]); if (k.length === 1) { const o = [...(T || 'ABC')].filter(c => c !== k); k = o[0] + k + o[1]; } return A(P[k[0]], P[k[1]], P[k[2]]); };
// 題目寫的「AB＝7」「∠B＝50 度」都要跟圖上的坐標合
const given = (v, q) => { const T = (/△([A-Z]{3})/.exec(plain(q.q)) || [])[1]; let k = 0; for (const m of plain(q.q).matchAll(/(∠?[A-Z]{1,3})＝(\d+)/g)) { const x = meas(v.p, m[1], T); if (m[1][0] === '∠' ? !near(x, +m[2]) : k && !near(k, m[2] / x)) throw new Error('題目的 ' + m[0] + ' 和圖不合'); if (m[1][0] !== '∠') k = m[2] / x; } return T; };
const order = (v, q) => { const T = given(v, q); return q.ov.filter(s => { const x = s.split('＞').map(t => meas(v.p, t, T)); return x.every((y, i) => !i || x[i - 1] > y + 1e-6); }); };
const third = v => all(x => tri(x, v.a, v.b));
const range = v => { const ok = x => tri(v.a, v.b, x + v.k), st = 0.25, L = []; for (let x = -v.k + st; x < 60; x += st) if (ok(x)) L.push(x); return [L[0] - st, L[L.length - 1] + st]; };
const isos = P => cnt(P, g => tri(P - 2 * g, g, g));
module.exports = {
  can: (v, q) => q.ov.filter(s => { const t = s.split('、').map(Number); return tri(t[0], t[1], t[2]) !== !!v.no; }),
  big: (v, q) => { const T = given(v, q), a = q.ov.filter(s => s[0] === '∠'), m = a.map(s => meas(v.p, s, T)); return a[m.indexOf((v.small ? Math.min : Math.max)(...m))]; },
  long: (v, q) => { const T = given(v, q), a = q.ov.filter(s => /^[A-Z]{2}$/.test(s)), m = a.map(s => meas(v.p, s, T)); return a[m.indexOf((v.short ? Math.min : Math.max)(...m))]; },
  mx: v => { const t = third(v); return v.lo ? t[0] : t[t.length - 1]; }, wTripod: v => { const t = third(v); return v.lo ? t[0] : t[t.length - 1]; },
  rng: range,
  cnt: v => third(v).filter(x => v.m === 0 || (v.m === 1 ? x > v.a && x > v.b : x % 2 === 0)).length,
  ord: order,
  ext: (v, q) => {
    if (/∠BEC/.test(q.q)) return order(v, q);
    if (v.x) { given(v, q); return q.ov.filter(w => { for (let b = 0.5; b < 180; b += 0.5) { const T = [[0, 0], [10, 0], null], c = 180 - w - b; if (c <= 0) break; const r = Math.PI / 180, l = 10 * Math.sin(c * r) / Math.sin(w * r); T[2] = [l * Math.cos(b * r), l * Math.sin(b * r)]; if (Math.abs(A(T[2], T[1], [20, 0]) - v.x) < 0.3) return true; } return false; }); }   // 換 ∠B 試，看外角能不能剛好是 x
    let R = 7; const rnd = () => (R = R * 16807 % 2147483647) / 2147483647, ok = q.ov.map(() => true); for (let i = 0; i < 400; i++) { const P = { A: [rnd() * 24 - 8, rnd() * 9 + 0.3], B: [0, 0], C: [8, 0], D: [13, 0] }; q.ov.forEach((s, j) => { const [x, y] = s.split('＞'); if (!(meas(P, x) > meas(P, y))) ok[j] = false; }); } return q.ov.filter((s, j) => ok[j]);   // 400 個亂數三角形都對，才是「一定」
  },
  isor: v => { if (v.P) { const L = all(g => 2 * g < v.P && (g === v.a || v.P - 2 * g === v.a) && tri(v.P - 2 * g, g, g)); if (L.length !== 1) throw new Error('腰有 ' + L.length + ' 種'); return L[0]; } const c = [[v.a, v.a, v.b], [v.b, v.b, v.a]].filter(t => tri(...t)).map(t => t[0] + t[1] + t[2]); return Math.max(...c); },
  per: (v, q) => { const L = []; for (let x = 1; x < v.P; x++) for (let y = x; x + y < v.P; y++) { const z = v.s || v.P - x - y; if (x + y + z !== v.P || !v.s && z < y || !tri(x, y, z)) continue; L.push([x, y, z]); } return /幾種/.test(q.q) ? L.length : Math.max(...L.map(t => v.s ? t[1] : t[2])); },
  mix: (v, q) => { given(v, q); const L = ['AB', 'BC', 'CD', 'DA', 'BD'], m = L.map(s => meas(v.p, s)), k = L[m.indexOf((v.sh ? Math.min : Math.max)(...m))]; return k; },
  wHome: (v, q) => { const d = []; for (let t = 0; t <= 180; t++) d.push(D([v.a, 0], [v.b * Math.cos(t * Math.PI / 180), v.b * Math.sin(t * Math.PI / 180)])); const lo = Math.min(...d), hi = Math.max(...d); return q.t === 'num' ? hi : q.ov.filter(x => x < lo - 1e-9 || x > hi + 1e-9); },   // 小宇家繞著學校轉一圈
  wStick: v => { let n = 0; const s = v.s; for (let i = 0; i < 4; i++) { const t = s.filter((x, j) => j !== i); if (tri(...t)) n++; } return n; },
  wShort: v => v.a + v.b - Math.hypot(v.a, v.b),
  wWire: v => isos(v.P),
  'g8b9-L1q1': v => [30, 40, 60, 90, 110].filter(x => tri(v.a, v.b, x)).join('、') + ' 公分',
  'g8b9-L1q2': v => { const [a, b, c] = v.s, g = (x, y, z) => { const t = (x * x + y * y - z * z) / (2 * x); return Math.acos(t / y); }, o = [[a, b, c], [b, c, a], [a, c, b]].sort((p, q) => g(...q) - g(...p))[0]; return o[0] + ' 和 ' + o[1] + ' 公分的中間'; },
  'g8b9-L1q3': v => Math.min(...[30, 40, 60, 90, 110].filter(x => tri(v.base, x, x)).map(x => 2 * x + v.base))
};
