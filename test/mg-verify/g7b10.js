// 七下 5-1 統計圖表 的驗算（另一種算法）：圖的題目一律「從 SVG 量回來」——直方圖量長條高度÷縱軸刻度、折線圖量點的高低、圓形圖用扇形兩端點算圓心角；
// 其他題用暴力計數、浮點、反方向加總，不用出題端的算式。
const { R } = require('../../math/grade.js').H;
const attrs = s => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
// 直方圖：第 j 條的人數＝長條高÷（每人幾 px，由縱軸標的數字換算）
function histCount(svg, j) {
  const labs = [...svg.matchAll(/<text class="yl"[^>]*y="([\d.]+)"[^>]*>(\d+)<\/text>/g)].map(m => [+m[1], +m[2]]);
  const pxPer = (labs[0][0] - labs[1][0]) / (labs[1][1] - labs[0][1]);
  const bars = [...svg.matchAll(/<rect class="hb"[^>]*\/>/g)].map(m => attrs(m[0]));
  return Math.round(+bars[j].height / pxPer);
}
// 圓形圖：第 j 塊的圓心角（度），從 12 點鐘方向順時針
function sliceDeg(svg, j) {
  const ps = [...svg.matchAll(/<path class="sl" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A[\d.]+,[\d.]+ 0 (\d) 1 ([\d.]+),([\d.]+) Z"/g)].map(m => m.slice(1).map(Number));
  const [cx, cy, x1, y1, , x2, y2] = ps[j], ang = (x, y) => Math.atan2(x - cx, cy - y);
  let s = ang(x2, y2) - ang(x1, y1); while (s <= 0) s += 2 * Math.PI;
  return Math.round(s * 180 / Math.PI);
}
module.exports = {
  freq: v => { let n = 0; for (const x of v.xs) if (x >= v.lo && !(x >= v.hi)) n++; return R(n); },
  hist: (v, q) => R(histCount(q.svg, v.j)),
  // 折線圖：點的 y 越小越高；往上爬最多＝y 減少最多
  line: (v, q) => {
    const pts = /<polyline class="ln" points="([^"]+)"/.exec(q.svg)[1].split(' ').map(p => +p.split(',')[1]);
    let best = 0; for (let s = 1; s < pts.length - 1; s++) if (pts[s] - pts[s + 1] > pts[best] - pts[best + 1]) best = s;
    return best;
  },
  rel: v => { const N = v.cs.reduce((a, b) => a + b, 0); return R(Math.round(v.cs[v.j] / N * 10000), 100); },
  pie: (v, q) => { const d = sliceDeg(q.svg, v.j); return v.to === 'deg' ? R(d) : R(d * 100, 360); },
  // 列聯表：用直的合計減另一列（出題用橫的）
  cross: v => { const col = v.a[0][v.cc] + v.a[1][v.cc]; return R(col - v.a[1 - v.rr][v.cc]); },
  group: v => { for (let a = v.lo; a <= v.X; a += v.w) if (v.X >= a && v.X < a + v.w) return a + '～' + (a + v.w); },
  // 圓心角＋已知人數：暴力找全班人數 N（a 人的角度＝a×360÷N）
  pieq: v => {
    let N = 1; while (v.a * 360 !== v.dA * N) N++;
    const cnt = d => d * N / 360;
    return R(v.kind === 0 ? cnt(v.dB) : v.kind === 1 ? N : cnt(v.dB) - cnt(v.dC));
  },
  cmp: v => (v.k1 / v.n1 > v.k2 / v.n2 ? '甲班' : '乙班')
};
