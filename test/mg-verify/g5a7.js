// 五上 單元七 線對稱圖形：驗算（跟出題用不同算法：八邊形照座標沿著對稱軸對摺，找出每個點、每條邊疊到哪裡，再一條一條加；箏形用三角形內角和）
// 題目文字裡的字母要跟圖一致：對不上就回 null（math-grade.test.js 會判失敗）
const { R, sub, div, mul } = require('../../math/grade.js').H;
const PV = [[-40, -90], [-100, -40], [-100, 35], [-50, 90], [50, 90], [100, 35], [100, -40], [40, -90]];
const ABC = 'ABCDEFGH';
// 一張圖：點的座標（含 M、N）、字母 → 點、對摺（直放鏡射 x、橫放鏡射 y）
function fig(v) {
  const P = PV.map(p => (v.h ? [p[1], p[0]] : p.slice()));
  const pts = {};
  P.forEach((p, i) => { pts[ABC[(i + v.s) % 8]] = p; });
  pts.M = [(P[7][0] + P[0][0]) / 2, (P[7][1] + P[0][1]) / 2]; pts.N = [(P[3][0] + P[4][0]) / 2, (P[3][1] + P[4][1]) / 2];
  const flip = p => (v.h ? [p[0], -p[1]] : [-p[0], p[1]]);
  const at = p => Object.keys(pts).find(k => Math.abs(pts[k][0] - p[0]) < 1e-9 && Math.abs(pts[k][1] - p[1]) < 1e-9);
  // 外框一圈 10 段（M、N 把上下兩條邊切成兩半）
  const ring = []; for (let i = 0; i < 8; i++) ring.push(ABC[(i + v.s) % 8]);
  ring.splice(8, 0, 'M'); ring.splice(4, 0, 'N');   // A? … D N E … H M
  const segs = ring.map((a, i) => [a, ring[(i + 1) % ring.length]]);
  const key = (a, b) => [a, b].sort().join('');
  return { pts, mirror: k => at(flip(pts[k])), segs, key };
}
const segOf = (F, name) => F.segs.find(s => F.key(s[0], s[1]) === F.key(name[0], name[1]));
// 七邊形（2026-11-30）：頂點 0 在甲線上、M＝邊 3（頂點 3、4）的中點；同樣照座標對摺找疊到哪裡
const PH = [[0, -100], [72, -48], [96, 22], [46, 92], [-46, 92], [-96, 22], [-72, -48]], ABC7 = 'ABCDEFG';
function fig7(v) {
  const P = PH.map(p => (v.h ? [p[1], p[0]] : p.slice())), pts = {};
  P.forEach((p, i) => { pts[ABC7[(i + v.s) % 7]] = p; });
  pts.M = [(P[3][0] + P[4][0]) / 2, (P[3][1] + P[4][1]) / 2];
  const flip = p => (v.h ? [p[0], -p[1]] : [-p[0], p[1]]);
  const at = p => Object.keys(pts).find(k => Math.abs(pts[k][0] - p[0]) < 1e-9 && Math.abs(pts[k][1] - p[1]) < 1e-9);
  const ring = []; for (let i = 0; i < 7; i++) ring.push(ABC7[(i + v.s) % 7]);
  ring.splice(4, 0, 'M');   // 外框一圈 8 段（M 把邊 3 切成兩半）
  return { pts, mirror: k => at(flip(pts[k])), segs: ring.map((a, i) => [a, ring[(i + 1) % ring.length]]), key: (a, b) => [a, b].sort().join('') };
}
// 周長：每一段和它對摺後的那一段一樣長；兩端互為對稱點的（被甲線切開的邊）兩半各一半
function peri7(v) {
  const F = fig7(v), len = {};
  v.giv.forEach(([n, x]) => {
    const a = n[0], b = n[1];
    if (b !== 'M' && F.mirror(a) === b) { len[F.key(a, 'M')] = x / 2; len[F.key(b, 'M')] = x / 2; return; }
    if (!segOf(F, n)) { len.bad = 1; return; }
    len[F.key(a, b)] = x; len[F.key(F.mirror(a), F.mirror(b))] = x;
  });
  if (len.bad) return null;
  const left = F.segs.filter(s => len[F.key(s[0], s[1])] == null).map(s => F.key(s[0], s[1])).sort();
  let k = 0; Object.keys(len).forEach(s => { k += len[s]; });
  if (!v.ask) return left.length ? null : R(k * 2, 2);
  const want = [F.key(v.ask[0], v.ask[1]), F.key(F.mirror(v.ask[0]), F.mirror(v.ask[1]))].sort();
  return left.join() === want.join() ? div(sub(v.P, R(k * 2, 2)), 2) : null;
}
// 2026-12-10 三種專練：多邊形照座標（跟出題檔同一張圖，但不用出題檔手寫的對稱點表 m）沿著甲線對摺
const SHV = [[[0, -100], [85, -25], [85, 85], [-85, 85], [-85, -25]], [[0, -105], [75, -40], [75, 50], [0, 100], [-75, 50], [-75, -40]],
  [[-50, -90], [50, -90], [100, 0], [50, 90], [-50, 90], [-100, 0]], PH, [[0, -105], [85, -25], [32, -25], [32, 95], [-32, 95], [-32, -25], [-85, -25]], PV];
function figN(v) {
  const n = SHV[v.sh].length, P = SHV[v.sh].map(p => (v.h ? [p[1], p[0]] : p.slice())), pts = {};
  P.forEach((p, i) => { pts[ABC[(i + v.s) % n]] = p; });
  const flip = p => (v.h ? [p[0], -p[1]] : [-p[0], p[1]]);
  const at = p => Object.keys(pts).find(k => Math.abs(pts[k][0] - p[0]) < 1e-9 && Math.abs(pts[k][1] - p[1]) < 1e-9);
  const ring = []; for (let i = 0; i < n; i++) ring.push(ABC[(i + v.s) % n]);
  return { mirror: k => at(flip(pts[k])), segs: ring.map((a, i) => [a, ring[(i + 1) % n]]), key: (a, b) => [a, b].sort().join('') };
}
// 周長：給的邊和它對摺後的邊一樣長（對摺後是自己的＝被甲線穿過，只有一條），每一條邊都要有長度，再一條一條加
function perN(v, q) {
  const F = figN(v), len = {};
  for (const [nm, x] of v.giv) {
    if (!q.q.includes(nm + '＝' + x + ' 公分') || !segOf(F, nm)) return null;
    len[F.key(nm[0], nm[1])] = x; len[F.key(F.mirror(nm[0]), F.mirror(nm[1]))] = x;
  }
  if (F.segs.some(s => len[F.key(s[0], s[1])] == null)) return null;
  let t = 0; F.segs.forEach(s => { t += len[F.key(s[0], s[1])]; }); return R(t);
}
// 這是不是對稱軸：把每條線段對著虛線翻過去，全部都落在原來的線段上才是對稱軸
function refl(p, l) {
  const dx = l[2] - l[0], dy = l[3] - l[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, k = (p[0] - l[0]) * ux + (p[1] - l[1]) * uy;
  return [2 * (l[0] + ux * k) - p[0], 2 * (l[1] + uy * k) - p[1]];
}
const near = (p, q) => Math.abs(p[0] - q[0]) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6;
const isAxis = (segs, l) => segs.every(s => { const a = refl([s[0], s[1]], l), b = refl([s[2], s[3]], l); return segs.some(t => (near(a, [t[0], t[1]]) && near(b, [t[2], t[3]])) || (near(b, [t[0], t[1]]) && near(a, [t[2], t[3]]))); });
function saySet(ls, ok) {
  const y = ls.filter((x, k) => ok[k]), and = a => (a.length === 1 ? a[0] : a.slice(0, -1).join('、') + '和' + a[a.length - 1]);
  const all = ['', '', '兩條', '三條'][ls.length];
  return !y.length ? all + '都不是' : y.length === ls.length ? all + '都是' : '只有' + and(y);
}
// 2026-12-28 四種題型：對稱軸一律通過重心，把每個頂點、每條邊的中點當方向試，照座標翻過去數有幾條；方格紙照格子座標翻過去
const segsOf = p => p.map((a, i) => [...a, ...p[(i + 1) % p.length]]);
function axesOf(p) {
  const c = [0, 1].map(k => p.reduce((s, q) => s + q[k], 0) / p.length), S = segsOf(p), dirs = [];
  p.forEach((a, i) => { const b = p[(i + 1) % p.length]; [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]].forEach(q => {
    if (Math.hypot(q[0] - c[0], q[1] - c[1]) < 1e-6 || !isAxis(S, [...c, ...q])) return;
    const t = (Math.atan2(q[1] - c[1], q[0] - c[0]) + 2 * Math.PI) % Math.PI; if (!dirs.some(x => { const d = Math.abs(x - t); return Math.min(d, Math.PI - d) < 1e-6; })) dirs.push(t); }); });
  return dirs.length;
}
const NUMS = '①②③④⑤⑥', cellXY = (v, s, q) => (v.h ? [q[1], s * q[0]] : [s * q[0], q[1]]);   // 甲線＝直放 x＝0、橫放 y＝0
const mirrorHits = (v, j) => { const p = cellXY(v, v.sd, v.half[j]), m = v.h ? [p[0], -p[1]] : [-p[0], p[1]]; return v.cand.map((c, i) => (near(cellXY(v, -v.sd, c), m) ? i : -1)).filter(i => i >= 0); };
module.exports = {
  isym: v => v.ps.map((p, i) => (axesOf(p) ? i : -1)).filter(i => i >= 0),
  nax: v => R(axesOf(v.p)),
  dax: (v, q) => { const hit = q.opts.filter(o => { const [a, b] = o.split('和').map(k => v.pts[k]); return isAxis(segsOf(v.p), [...a, ...b]); }); return hit.length === 1 ? hit[0] : null; },
  hpt: v => { const h = mirrorHits(v, v.ask); return h.length === 1 ? NUMS[h[0]] : null; },
  hset: v => v.half.flatMap((_, j) => mirrorHits(v, j)),
  perp: v => (v.whole ? div(v.whole, 2) : v.half ? mul(v.half, 2) : R(90)),
  perp2: v => (v.st ? 'AF 和 BG 互相平行' : R(v.u + v.u + v.w + v.w)),
  sper: perN,
  scor: (v, q) => {
    const F = figN(v);
    if (v.p != null) return q.q.includes('∠' + v.p + ' 會和') ? '∠' + F.mirror(v.p) : null;
    return segOf(F, v.a + v.b) && q.q.includes('邊 ' + F.key(v.a, v.b) + ' 會和') ? F.key(F.mirror(v.a), F.mirror(v.b)) : null;
  },
  saxq: (v, q) => (v.ls.every(x => q.q.includes(x)) ? saySet(v.ls, v.lines.map(l => isAxis(v.segs, l))) : null),
  mid: v => (v.whole ? div(v.whole, 2) : mul(v.half, 2)),
  pair: (v, q) => {
    const F = fig(v);
    if (v.p != null) { const k = ABC[(v.p + v.s) % 8]; return q.q.includes('點 ' + k + ' ') ? F.mirror(k) : null; }
    const a = ABC[(v.e + v.s) % 8], b = ABC[(v.e + 1 + v.s) % 8];
    return q.q.includes('邊 ' + F.key(a, b) + ' ') ? F.key(F.mirror(a), F.mirror(b)) : null;
  },
  ang: (v, q) => { const F = fig(v), k = ABC[(v.i + v.s) % 8]; return q.q.includes('∠' + k + '＝' + v.x) && q.q.includes('∠' + F.mirror(k) + ' 是幾度') ? R(v.x) : null; },
  angmc: (v, q) => { const F = fig(v), k = ABC[(v.i + v.s) % 8]; return q.q.includes('∠' + k + '＝' + v.x) ? '∠' + F.mirror(k) + '＝' + v.x + '°' : null; },
  // 一半的邊：每一段和它對摺後的那一段都一樣長，10 段全部有長度才加
  half: v => {
    const F = fig(v), len = {};
    v.segs.forEach(([n, x]) => { const s = segOf(F, n); if (!s) return; len[F.key(s[0], s[1])] = x; len[F.key(F.mirror(s[0]), F.mirror(s[1]))] = x; });
    if (F.segs.some(s => len[F.key(s[0], s[1])] == null)) return null;
    let t = 0; F.segs.forEach(s => { t += len[F.key(s[0], s[1])]; }); return R(t);
  },
  // 周長回推：知道的邊和它的對稱邊填上去（上下兩條整條＝M、N 兩半），剩下的兩段要剛好是問的邊和它的對稱邊
  peri: v => {
    const F = fig(v), len = {}, put = (k, x) => { len[k] = x; };
    v.giv.forEach(([n, x]) => {
      const a = n[0], b = n[1];
      if (F.mirror(a) === b) { const c = ['M', 'N'].find(z => segOf(F, a + z)); put(F.key(a, c), x / 2); put(F.key(b, c), x / 2); return; }   // 被甲線平分的邊：兩半各一半
      put(F.key(a, b), x); put(F.key(F.mirror(a), F.mirror(b)), x);
    });
    const left = F.segs.filter(s => len[F.key(s[0], s[1])] == null).map(s => F.key(s[0], s[1])).sort();
    const want = [F.key(v.ask[0], v.ask[1]), F.key(F.mirror(v.ask[0]), F.mirror(v.ask[1]))].sort();
    if (left.join() !== want.join()) return null;
    let k = 0; Object.keys(len).forEach(s => { k += len[s]; });
    return div(sub(v.P, R(k * 2, 2)), 2);
  },
  // 箏形：沿對稱軸切成兩個三角形，一個三角形 180°：旁邊的角＝180－a/2－c/2
  kite: v => sub(sub(180, R(v.a, 2)), R(v.c, 2)),
  kite2: v => mul(2, sub(sub(180, v.x), R(v.a, 2))),
  // 七邊形：軸上的點（頂點 0、M）對摺後還是自己
  axp: (v, q) => { const F = fig7(v), k = v.p === 7 ? 'M' : ABC7[(v.p + v.s) % 7]; return q.q.includes('點 ' + k + ' ') ? F.mirror(k) : null; },
  axe: (v, q) => { const F = fig7(v); return segOf(F, v.a + v.b) && q.q.includes(F.key(v.a, v.b) + ' 的對稱邊') ? F.key(F.mirror(v.a), F.mirror(v.b)) : null; },
  axh: v => (v.whole ? div(v.whole, 2) : mul(v.half, 2)),
  axr: peri7
};
