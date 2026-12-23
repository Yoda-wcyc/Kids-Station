/* 國三 九下 2-1 四分位數與盒狀圖：驗算。不排序、不算位置：每次拿掉一個最小和一個最大，剩兩個就是中間；盒狀圖從 SVG 量回五個數 */
const peel = a => { a = a.slice(); while (a.length > 2) { a.splice(a.indexOf(Math.min(...a)), 1); a.splice(a.indexOf(Math.max(...a)), 1); } return (a[0] + a[1]) / 2; };
const five = a => { const m = peel(a), lo = a.filter(x => x < m), hi = a.filter(x => x > m); if (lo.length !== hi.length || lo.length % 2) throw new Error('兩半的個數不對'); return [Math.min(...a), peel(lo), m, peel(hi), Math.max(...a)]; };
// 從圖量回每一列的五個數，跟 v.b 對（刻度的字給座標）
function read(svg, b) {
  const ax = [...svg.matchAll(/<text x="([\d.]+)" y="[\d.]+" font-size="13"[^>]*>(\d+)</g)].map(m => [+m[1], +m[2]]), a0 = ax[0], a1 = ax[ax.length - 1], val = x => a0[1] + (x - a0[0]) / (a1[0] - a0[0]) * (a1[1] - a0[1]);
  const ln = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="[^"]+" stroke-width="(\d)"/g)].map(m => m.slice(1).map(Number)), step = ax[1][1] - ax[0][1];
  const rows = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"/g)].map(m => { const [x, y, w] = m.slice(1).map(Number), h = ln.filter(l => l[1] === y + 14 && l[3] === y + 14), med = ln.find(l => l[4] === 3 && l[1] === y); return [Math.min(...h.map(l => l[0])), x, med[0], x + w, Math.max(...h.map(l => l[2]))].map(val); });
  const want = Array.isArray(b[0]) ? b : [b]; if (rows.length !== want.length) throw new Error('圖的列數不對');
  return rows.map((r, i) => r.map((x, j) => { const t = Math.round(x / step) * step; if (Math.abs(x - t) > step * 0.06 || t !== want[i][j]) throw new Error('圖上第 ' + (j + 1) + ' 個數是 ' + x.toFixed(2) + '，題目是 ' + want[i][j]); return t; }));
}
// 照五個數造出幾組不一樣的 40 筆資料：人擠在每一段的左邊或右邊、切點上有沒有人
function worlds(b) {
  const out = []; for (const side of [0.1, 0.9]) for (const e of [0, 0.02]) { const a = [b[0]], w = b[4] - b[0]; for (let j = 0; j < 4; j++) { if (j) a.push(b[j] - e * w, b[j] + e * w); for (let k = 0; k < (j === 0 || j === 3 ? 8 : 8); k++) a.push(b[j] + (b[j + 1] - b[j]) * (side + (k - 4) * 0.01)); } a.push(b[4]); out.push(a); } return out;
}
const frac = (a, f) => a.filter(f).length / a.length, quarter = x => Math.round(x * 4) / 4;
const part = (b, lo, hi) => { const s = new Set(worlds(b).map(a => quarter(frac(a, x => x >= b[lo] && (hi === 4 || x < b[hi]))))); if (s.size !== 1) throw new Error('不同的資料算出不同的比例'); return [...s][0]; };
const W = { 一半: 0.5, 四分之三: 0.75, 四分之一: 0.25 };
// 再加一組：很多人剛好等於切點（中位數以上的人變成 25/40，「大約一半」就不成立，「至少一半」還是對）
const tie = b => [b[0], ...Array(14).fill(b[1]), ...Array(10).fill(b[2]), ...Array(14).fill(b[3]), b[4]];
const sure = b => s => worlds(b).concat([tie(b)]).every(a => ({ up: () => frac(a, x => x >= s.x) >= W[s.w], mid: () => frac(a, x => x >= s.x && x <= s.y) >= 0.5, dif: () => Math.abs(Math.max(...a) - Math.min(...a) - s.x) < 1e-9, mean: () => Math.abs(a.reduce((p, q) => p + q) / a.length - s.x) < 1e-6, has: () => a.includes(s.x), top: () => a.every(x => x <= s.x), more: () => frac(a, x => x >= s.a[0] && x <= s.a[1]) - frac(a, x => x >= s.b[0] && x <= s.b[1]) > 0.1 })[s.k]());
const box = f => (v, q) => f(v, read(q.svg, v.b), q), len = b => b[3] - b[1], span = a => { let m = 0; for (const x of a) for (const y of a) m = Math.max(m, x - y); return m; };
module.exports = {
  qq: v => five(v.a)[v.q],
  rng: (v, q) => v.a ? span(v.a) : span(read(q.svg, v.b)[0]),
  rd: box((v, [b]) => b[v.k]),
  dens: box((v, [b], q) => q.ov.filter(i => q.ov.every(j => i === j || (v.t ? b[i + 1] - b[i] > b[j + 1] - b[j] : b[i + 1] - b[i] < b[j + 1] - b[j])))),
  iqr: (v, q) => len(v.a ? five(v.a) : read(q.svg, v.b)[0]),
  five: v => five(v.a),
  cmp: box((v, [A, B], q) => { const g = { med: b => b[2], iqr: b => -len(b), same: len, rng: span }[v.ask], d = g(A) - g(B); return q.ov.filter(x => x === (d > 0 ? 0 : d < 0 ? 1 : 2)); }),
  pct: box((v, [b]) => part(b, v.lo, v.hi)),
  add: v => { const c = five(v.a.concat(v.x)); return v.ask ? c[v.ask] : len(c); },
  inf: box((v, [b], q) => q.ov.filter(sure(b))),
  inv: v => { const i = v.t.indexOf('x'), ok = []; for (let x = v.t[i - 1] + 1; x < v.t[i + 1]; x++) if (Math.abs(len(five(v.t.map(y => y === 'x' ? x : y))) - v.q) < 1e-9) ok.push(x); if (ok.length !== 1) throw new Error('x 有 ' + ok.length + ' 個答案'); return ok[0]; },   // 一個一個試
  wBus: box((v, [b]) => { const ok = b.filter((x, j) => j && j < 4 && part(b, 0, j) === v.k / 4); if (ok.length !== 1) throw 1; return ok[0]; }),
  wTemp: v => span(v.a),
  wShot: box((v, [b]) => v.N * part(b, v.k, 4)),
  wTeam: box((v, R, q) => { const d = len(R[0]) - len(R[1]); return q.ov.filter(x => x === (d < 0 ? 0 : d > 0 ? 1 : -1)); }),
  wPass: box((v, [b]) => v.N * (part(b, 3, 4) * v.p + part(b, 2, 3) * v.q)),
  wSwap: v => { const m = Math.min(...v.s); return len(five(v.s.map(x => x === m ? v.x : x))); },
  'g9b3-L1q1': v => span(v.b),
  'g9b3-L1q2': v => len(v.b[0]) < len(v.b[1]) ? '甲路盒子長' : '乙路',
  'g9b3-L1q3': v => { const w = v.b.find((x, j) => j && part(v.b, 0, j) === 0.75); let t = 0; while (t + w + v.ride < 60) t++; return t; }
};
