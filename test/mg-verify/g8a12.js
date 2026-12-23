/* 國二 八上 5 統計資料處理：驗算。把每一組變回一個一個的人，直接數符合條件的有幾個（不用累積、相減的公式）；折線圖從 SVG 量回每一點的高度 */
const people = v => v.c.flatMap((n, g) => Array.from({ length: n }, (_, k) => v.T[0] + v.T[1] * (g + k / n)));   // 每組含左端，不含右端
const cnt = v => people(v).filter(x => x >= v.a && x < v.b).length;
// 圖上的折線：縱軸的字（靠右對齊）給刻度，點的高度換回數量，要和 v.c 的人一樣
function chart(v, q) {
  if (!/<polyline/.test(q.svg || '')) return;
  const pts = /polyline points="([^"]+)"/.exec(q.svg)[1].split(' ').map(p => p.split(',').map(Number)), ax = [...q.svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>(\d+)</g)].map(m => [+m[1], +m[2], m[3], +m[4]]);
  const ys = ax.filter(a => a[2] === 'end'), y0 = ys[0], y1 = ys[ys.length - 1], xs = ax.filter(a => a[2] === 'middle'), P = people(v), step = ys[1][3];
  // 相對次數折線圖（v.mid）：每一點在組中點，高度是那一組自己的
  if (v.mid) { if (pts.length !== v.c.length) throw new Error('點數不對'); return pts.forEach(([x, y], i) => { const n = y0[3] + (y0[1] - 5 - y) / (y0[1] - y1[1]) * (y1[3] - y0[3]), m = (xs[i][0] + xs[i + 1][0]) / 2, real = P.filter(p => p >= xs[i][3] && p < xs[i + 1][3]).length; if (Math.abs(x - m) > 0.5 || Math.abs(n - real) > 0.2) throw new Error('第 ' + (i + 1) + ' 點不在組中點或高度不對'); }); }
  pts.forEach(([x, y]) => { const n = y0[3] + (y0[1] - 5 - y) / (y0[1] - y1[1]) * (y1[3] - y0[3]), e = xs.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a), real = P.filter(p => p < e[3]).length;
    if (Math.abs(n - real) > 0.2 || Math.abs(e[0] - x) > 1) throw new Error('圖上 ' + e[3] + ' 的點是 ' + n.toFixed(1) + '，資料是 ' + real); if (real % step) throw new Error('點不在格線上：' + real); });
}
const seen = f => (v, q) => { chart(v, q); return f(v, q); };
const tryN = ok => { for (let n = 1; n <= 1000; n++) if (ok(n)) return n; };
const grp = (v, x) => Math.floor((x - v.T[0]) / v.T[1] + 1e-9);
module.exports = {
  rel: seen(v => { const n = people(v).length; let p = 0; while (p * n < 100 * cnt(v)) p++; return p; }),
  cum: cnt, rd: seen(cnt), back: seen(cnt),
  hi: seen((v, q) => { const by = i => people(v).filter(x => grp(v, x) === i).length; return q.ov.filter(i => [0, 1, 2, 3, 4].every(k => k === i || by(k) < by(i))); }),
  tab: v => { const P = people(v), n = P.length, a = P.filter(x => grp(v, x) === v.a).length; return [v.t ? a : a / n * 100, P.filter(x => grp(v, x) <= v.b).length / n * 100]; },
  crd: seen(v => v.inv ? tryN(x => people(v).filter(y => y < x).length === v.inv && (x - v.T[0]) % v.T[1] === 0) : cnt(v)),
  cmpr: (v, q) => { const f = v.c.map(c => { const P = people({ T: v.T, c }); return P.filter(x => x >= v.a).length / P.length; }), d = f[0] - f[1]; return q.ov.filter(x => x === (Math.abs(d) < 1e-9 ? 2 : d > 0 ? 0 : 1)); },
  total: seen(v => tryN(n => n * cnt(v) === 100 * v.n)),
  med: seen(v => { const P = people(v).sort((a, b) => a - b); while (P.length > 1) { P.pop(); P.shift(); } return grp(v, P[0]); }),   // 兩邊各拿掉一個，剩下正中間那一位
  inv: seen(v => v.N * cnt(v) / 100),
  wJump: v => [130, 150, 170, 190].reduce((s, x, i) => s + ((v.up ? x >= v.x : x < v.x) ? v.n[i] : 0), 0),
  wRead: v => 100 - v.n.reduce((s, x) => s + x / v.N * 100, 0),
  wTrip: v => { let n = 0; for (let k = 1; k <= v.N; k++) if (k > v.S[v.j - 1] && k <= v.S[v.j]) n++; return [n, n / v.N * 100]; },
  wShirt: v => v.N - v.N * v.a / 100 - v.N * (100 - v.b) / 100,   // 全部扣掉 S 號、L 號
  wSleep: v => tryN(n => Math.abs(n * v.a / 100 - (n - n * v.b / 100) - v.n) < 1e-9),
  wRank: v => { const g = people(v).sort((a, b) => b - a).map(x => grp(v, x)); return [g.indexOf(v.j) + 1, g.lastIndexOf(v.j) + 1]; },   // 從遠到近排，找這一組的第一個和最後一個
  'g8a12-L1q1': v => people({ T: [60, 20], c: v.c }).filter(x => x < 120).length,
  'g8a12-L1q2': v => { const f = v.c.map(c => { const P = people({ T: [60, 20], c }); return P.filter(x => x >= 120).length / P.length; }); return f[0] > f[1] ? '甲' : f[0] < f[1] ? '乙' : '一樣'; },
  'g8a12-L1q3': v => { const P = v.c.flatMap(c => people({ T: [60, 20], c })), ok = P.filter(x => x >= 120).length; let k = 0; while ((ok + k) / P.length < v.p / 100 - 1e-9) k++; return k; }
};
