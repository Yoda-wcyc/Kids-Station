// 五上 單元一 多位小數與加減：驗算（跟出題用不同算法：位值用字串取第幾位數字、化聚用字串移小數點、定位板與加減用直式逐位進位／借位、比大小補成三位當整數比、四捨五入用字串逐位進位、最大最小用 0.001 一格一格暴力列舉）
const { R, eq, fromDec } = require('../../math/grade.js').H;
const parts = s => { s = String(s); const i = s.indexOf('.'); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };
// 小數字串 → 補成三位小數、拿掉小數點的整數字串（"2.4" → "2400"）
const k3 = s => { const [a, b] = parts(s); return String(parseInt(a || '0', 10)) + (b + '000').slice(0, 3); };
const t3 = s => parseInt(k3(s), 10);   // 幾個 0.001
const pt3 = d => { const s = d.padStart(4, '0'); return s.slice(0, -3) + '.' + s.slice(-3); };   // 整數字串 → 點回三位小數
const back3 = n => fromDec(pt3(String(n)));
// 直式加法：字串逐位相加、進位 → 小數字串
function colAddS(a, b) {
  let x = k3(a), y = k3(b); const L = Math.max(x.length, y.length) + 1; x = x.padStart(L, '0'); y = y.padStart(L, '0');
  let c = 0, out = '';
  for (let i = L - 1; i >= 0; i--) { const s = +x[i] + +y[i] + c; out = (s % 10) + out; c = s >= 10 ? 1 : 0; }
  return pt3(out);
}
// 直式減法：字串逐位相減、借位（a ≥ b）
function colSub(a, b) {
  let x = k3(a), y = k3(b); const L = Math.max(x.length, y.length); x = x.padStart(L, '0'); y = y.padStart(L, '0');
  let bw = 0, out = '';
  for (let i = L - 1; i >= 0; i--) { let d = +x[i] - bw - +y[i]; if (d < 0) { d += 10; bw = 1; } else bw = 0; out = d + out; }
  if (bw) throw new Error('negative');
  return fromDec(pt3(out));
}
// 字串四捨五入到小數第 p 位：留下前面的數字，看下一位，要進位就從最後一位往前加 1
function roundS(s, p) {
  const [a, b] = parts(s), f = (b + '000').slice(0, 3), keep = (a + f.slice(0, p)).split('').map(Number);
  if (+f[p] >= 5) { let i = keep.length - 1; while (i >= 0) { keep[i]++; if (keep[i] < 10) break; keep[i] = 0; i--; } if (i < 0) keep.unshift(1); }
  const str = keep.join('');
  return fromDec(p ? str.slice(0, str.length - p) + '.' + str.slice(str.length - p) : str);
}
// 去掉小數末尾的 0、整數前面的 0（"0.600" → "0.6"）
const norm = s => { const [a, b0] = parts(s), b = b0.replace(/0+$/, ''); return String(parseInt(a, 10)) + (b ? '.' + b : ''); };
module.exports = {
  place: v => fromDec('0.' + '0'.repeat(v.pos - 1) + parts(v.s)[1][v.pos - 1]),
  units: v => {
    if (v.m === 0) { const [a, b] = parts(v.s); return R(parseInt(a + b.padEnd(v.u, '0'), 10)); }
    const s = String(v.N).padStart(v.u + 1, '0'); return fromDec(s.slice(0, -v.u) + '.' + s.slice(-v.u));
  },
  // 每一位的個數各自點好小數點，再用直式一個一個加起來
  board: v => fromDec(v.c.reduce((acc, c, j) => { const s = String(c).padStart(j + 1, '0'); return colAddS(acc, j ? s.slice(0, -j) + '.' + s.slice(-j) : s); }, '0')),
  cmp: v => { const t = v.xs.map(t3), best = v.big ? Math.max(...t) : Math.min(...t); return fromDec(v.xs[t.indexOf(best)]); },
  add: v => fromDec(colAddS(v.a, v.b)),
  sub: v => colSub(v.a, v.b),
  nline: v => back3(t3(v.st) + v.j * (v.k === 2 ? 10 : 1)),
  order: v => v.xs.filter(s => (v.big ? t3(s) > t3(v.T) : t3(s) < t3(v.T))).map(fromDec),
  zero: (v, q) => q.ov.filter(s => norm(s) === norm(v.x))[0],
  round: v => roundS(v.x, v.p),
  // 故事裡每個數是加還是減（重新讀題列的表）：水桶 −倒掉 ＋裝進；繩子 −剪 −剪；書包 ＋水壺 −拿出；買肉 ＋雞肉 −用掉
  life: v => { const S = [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, -1]][v.tp]; return back3(S[0] * t3(v.a) + S[1] * t3(v.b) + S[2] * t3(v.c)); },
  rrange: v => v.xs.filter(s => eq(roundS(s, v.p), fromDec(v.T))).map(fromDec),
  // 跳遠：哥哥＋弟弟（哥哥－少的）；身高：姊姊－高的＋媽媽多的；健走：目標－上午－下午；果汁：倒出兩次＋剩下
  gap: v => {
    const a = t3(v.a), b = t3(v.b), c = v.c == null ? 0 : t3(v.c);
    return back3([a + (a - b), a - b + c, c - a - b, a + b + c][v.tp]);
  },
  maxmin: v => {
    const T = fromDec(v.T), base = t3(v.T); let best = null;
    for (let n = Math.max(0, base - 200); n <= base + 200; n++) if (eq(roundS(pt3(String(n)), v.p), T) && (best === null || (v.mx ? n > best : n < best))) best = n;
    return back3(best);
  }
};
