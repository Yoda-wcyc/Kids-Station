/* 國二 八上 2-2 根式的運算：驗算（浮點數，不用引擎的根式運算）。回數字＝答案的大小；比大小題回正解選項的值 */
const s = Math.sqrt;
module.exports = {
  simp: v => s(v.n),
  issimp: (v, q) => q.ov.filter(x => { const m = /^(\d*)√(\d+)$/.exec(x); if (!m) return false; for (let k = 2; k * k <= +m[2]; k++) if (m[2] % (k * k) === 0) return false; return true; }),   // 根號裡逐一試平方數，都除不盡、沒有分數才是最簡
  mul: v => s(v.a) * s(v.b),
  like: v => v.a * s(v.m) + v.s * v.b * s(v.m),
  samekind: (v, q) => q.ov.filter(x => { const r = s(+x.slice(1)) / s(v.m); return Math.abs(r - Math.round(r)) < 1e-9; }),   // 跟 √m 的比是整數＝同類方根
  addsim: v => s(v.A) + v.s * s(v.B),
  muls: v => v.a * s(v.b) * v.c * s(v.d),
  div: v => s(v.a) / s(v.b),
  rat: v => v.a / s(v.b),
  dist: v => s(v.a) * (s(v.b) + v.s * s(v.q)),
  sq: v => (s(v.a) + v.s * s(v.b)) ** 2,
  conj: v => (v.k * s(v.m) + v.c) * (v.k * s(v.m) - v.c),
  ratb: v => v.n / (s(v.a) + v.c),
  order: v => { const m = Math.max(...v.L.map(x => x[0] * s(x[1]))); return v.L.filter(x => x[0] * s(x[1]) === m).map(x => x[0] + '√' + x[1]); },
  wSide: v => s(v.n),
  wArea: v => s(v.a) * s(v.b),
  wPeri: v => 2 * s(v.A) + 2 * s(v.B),
  wOther: v => v.S / s(v.b),
  'g8a5-L1q1': v => v.w * s(2),
  'g8a5-L1q2': v => Math.min(v.w, v.w * s(2) / 2),
  'g8a5-L1q3': v => { let p = [v.w, v.w * s(2)]; for (let i = 0; i < 2; i++) { p.sort((x, y) => x - y); p[1] /= 2; } return 2 * (p[0] + p[1]); }   // 真的摺兩次
};
