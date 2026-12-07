// 五上 單元五 多邊形與扇形：驗算（跟出題用不同算法：邊數改數頂點清單、周長逐邊累加、三角形三組兩邊和都檢查、角度用 1～179 暴力試、內角和用「從一個頂點切三角形」逐個累加 180、平行四邊形用四邊／四角清單找對面那個、圓心角用交叉相乘或逐份累加、時鐘一格一格走）
const { R } = require('../../math/grade.js').H;
const NAME = n => (n === 3 ? '三角形' : ['四', '五', '六', '七', '八', '九', '十'][n - 4] + '邊形');
// 從一個頂點把 n 邊形切成三角形：頂點 0 連到 2、3、…、n－1，每個三角形加 180
const fan = n => { let s = 0; for (let j = 1; j + 1 < n; j++) s += 180; return s; };
const sum = xs => xs.reduce((p, q) => p + q, 0);
// 暴力試：1～359 哪個角度讓總和剛好是 T
const solve = (known, T) => { for (let x = 1; x < 360; x++) if (sum(known) + x === T) return x; return null; };
// 三組兩邊和都要大於第三邊
const canTri = t => t[0] + t[1] > t[2] && t[1] + t[2] > t[0] && t[0] + t[2] > t[1];
// 一份是幾度：試 1～360，乘份數剛好 360 的那個
const piece = m => { for (let p = 1; p <= 360; p++) if (p * m === 360) return p; return null; };
// 幾度 → 幾分之幾圓：找最小的 m 讓 g×m 是 360 的倍數
const degFrac = g => { for (let m = 1; m <= 360; m++) if ((g * m) % 360 === 0) return R(g * m / 360, m); };
// 扇形大小比：k/m 圓 跟 T 度 → 交叉相乘 k×360 比 T×m
const vsT = (c, T) => (c.g != null ? Math.sign(c.g - T) : Math.sign(c.k * 360 - T * c.m));
module.exports = {
  name: v => NAME(v.pts ? v.pts.length : v.n),
  regular: v => {
    if (v.ask === 'P') { let p = 0; for (let j = 0; j < v.n; j++) p += v.s; return p; }
    for (let s = 1; s <= v.P; s++) { let p = 0; for (let j = 0; j < v.n; j++) p += s; if (p === v.P) return s; }
  },
  tri: v => v.cands.filter(canTri)[0],
  trirange: v => v.cands.filter(x => canTri([v.a, v.b, x])),
  ang3: v => solve(v.known, 180),
  ang4: v => solve(v.known, fan(4)),
  which: v => v.cands.filter(t => sum(t) === fan(v.n))[0],
  // 等腰：兩個底角一樣，暴力試
  iso: v => { for (let x = 1; x < 180; x++) { if (v.top != null && v.top + x + x === 180) return x; if (v.base != null && v.base + v.base + x === 180) return x; } },
  // 四邊 [AB, BC, CD, DA]、四角 [A, B, C, D]：對面＝索引 +2；∠B 用「四角合起來 360、對角相等」暴力試
  para: v => {
    const sides = [v.a, v.b, v.a, v.b];
    let y = null; for (let t = 1; t < 180; t++) if (v.x + t + v.x + t === 360) y = t;
    const angs = [v.x, y, v.x, y];
    return v.ask === 'C' ? [sides[2], angs[2]] : [sides[3], angs[1]];
  },
  polyang: v => {
    const T = fan(v.n);
    if (v.kind === 'sum') { let k = 0; for (let j = 1; j + 1 < v.n; j++) k++; return [k, T]; }
    if (v.kind === 'each') { for (let x = 1; x < 180; x++) if (x * v.n === T) return x; return null; }
    return solve(v.known, T);
  },
  sec2f: v => degFrac(v.g),
  f2deg: v => { let g = 0; for (let j = 0; j < v.k; j++) g += piece(v.m); return g; },
  pizza: v => { const n = v.ask === 'eat' ? v.k : v.m - v.k; let g = 0; for (let j = 0; j < n; j++) g += piece(v.m); return g; },
  secset: v => v.cands.filter(c => vsT(c, v.T) === v.dir),
  // 時鐘：一小格一小格走（分針 60 小格、時針 12 大格各一圈 360°）
  clock: v => {
    if (v.kind === 'hour') { let g = 0, h = v.a; while (h !== v.b) { h = h % 12 + 1; g += piece(12); } return g; }
    if (v.kind === 'min') { let g = 0; for (let j = 0; j < v.t; j++) g += piece(60); return g; }
    return degFrac(v.t * piece(60));
  }
};
