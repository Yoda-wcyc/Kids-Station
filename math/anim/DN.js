/* anim/DN.js — 🎬 DN 重心：為什麼是 2：1（九上 3-2）：紙板用筆頂平 → 兩條中線交在 G，連 DE 得到 2：1 的沙漏 → 18 切成 12 和 6 → 6 小塊一樣大。DL、DM、DN 用同一個三角形 13、14、15；中垂線藍、角平分線紫、中線橘。面積用「整個 60 份」講，跟長度 18 分開算。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = [0, 0], B = [14, 0], K = [5, 12], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];   // K＝頂點 C（y 往上）
  const D = mid(B, K), E = mid(A, K), F = mid(A, B), Z = [(A[0] + B[0] + K[0]) / 3, (A[1] + B[1] + K[1]) / 3];   // 三邊中點、重心
  const OFF = [10, 3];                                      // 一開始頂歪的地方
  const S = {
    id: 'DN', title: '重心：為什麼是 2：1', icon: '⚖️', H: 400,
    key: { tri: [A, B, K], len: 18, all: 60 },              // len：中線 AD 的長；all：整個面積當成幾份
    // b：筆從旁邊移到重心；flat：從側面看變成正面看；m1～m3：三條中線；de：連 DE；cp：DE 搬到 AB 上量；hg：沙漏；ro：小三角形轉過去放大；bar：18 怎麼分；h2：第二個沙漏；ar、six、tri：面積
    v0: { in: 0, b: 0, flat: 0, m1: 0, m2: 0, m3: 0, de: 0, cp: 0, hg: 0, ro: 0, bar: 0, h2: 0, ar: 0, six: 0, tri: 0 },
    steps: [
      { t: '拿一枝筆頂紙板三角形，頂在旁邊會歪掉。慢慢移，看起來只有一個點能頂平，這個點叫重心。', v: { in: 1, b: 1 }, ms: 4200 },
      { t: '頂點連到對邊的中點，這條線叫中線。畫 ~{AD} 和 ~{BE}，交點 G 看起來就是剛才頂平的地方。', v: { flat: 1, m1: 1, m2: 1 }, ms: 2800 },
      { t: '找理由：D、E 是兩邊的中點，所以 ~{DE} 平行 ~{AB}，而且兩段 ~{DE} 剛好蓋滿 ~{AB}。', v: { de: 1, cp: 2 }, ms: 3400, lin: ['cp'] },
      { t: '平行，所以內錯角相等，△GDE 和 △GAB 相似，像一個沙漏。邊長是 1：2，所以 AG：GD＝2：1。', v: { cp: 0, hg: 1, ro: 1 }, ms: 3600, lin: ['ro'] },
      { t: '錯法：以為 G 在正中間，把 18 切成 9 和 9。其實是 3 份：AG 占 2 份是 12，GD 占 1 份是 6。', v: { ro: 0, hg: 0, de: 0, bar: 4 }, ms: 4400, lin: ['bar'] },
      { t: '第三條中線 ~{CF} 也有沙漏，也把 ~{AD} 切成 2：1。這種點只有 G 一個，所以三條交在同一點。', v: { bar: 0, m3: 1, h2: 1 }, ms: 2600 },
      { t: '把整個面積當成 60 份，△ABD 是一半，30 份。△ABG 和 △GBD 高一樣、底 2：1，是 20 份和 10 份。', v: { h2: 0, m3: 0, ar: 4 }, ms: 4400, lin: ['ar'] },
      { t: '每一邊都這樣算，20 份再從中點切一半。所以 6 小塊形狀不同，卻一樣大，都是 10 份。', v: { ar: 0, m3: 1, six: 6 }, ms: 3600, lin: ['six'] },
      { t: '只把 G 連到三個頂點，就分成 3 塊。每塊 10＋10＝20 份，剛好各占三分之一。', v: { six: 0, tri: 1 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26, anchor: 'start' }, o));
      const U = 24, X = 412, pen = [320, 190], b0 = c1(v.b * 2 - 1), k0 = h.mix(OFF, Z, b0), deg = -4.6 * (k0[0] - Z[0]);
      // 從側面看：紙板壓扁，繞著筆尖歪（先停在歪的地方再移，才看得到）；flat→1 變成正面看
      const side = p => h.rot([pen[0] + (p[0] - k0[0]) * 27, pen[1] - (p[1] - k0[1]) * 10], pen, deg), at = p => h.mix(side(p), [44 + p[0] * U, 340 - p[1] * U], v.flat);
      const [a, b, c, d, e, f, g0] = [A, B, K, D, E, F, Z].map(at), con = (x, y, z) => [(x[0] + y[0] + z[0]) / 3, (x[1] + y[1] + z[1]) / 3];
      const sd = c1(1 - v.flat * 2);
      let g = h.g(sd, h.rect(pen[0] - 11, pen[1] + 34, 22, 150, { fill: C.blueL, c: C.blue, w: 3, rx: 3 }) + h.poly([[pen[0] - 11, pen[1] + 34], [pen[0] + 11, pen[1] + 34], pen], { fill: C.paper, c: C.blue, w: 3 }) + h.poly([a, b, c].map(p => [p[0], p[1] + 10]), { fill: C.mute, c: C.ink, w: 3 }));
      g += h.poly([a, b, c], { fill: C.paper, c: C.ink, w: 4 });
      g += h.g(sd, h.circ(pen[0], pen[1], 8, { fill: v.b > 0.99 ? C.ok : C.no }) + h.text(320, 60, '頂在旁邊：歪掉了', { size: 28, fill: C.no, op: c1(1 - b0 * 2.5) }) + h.text(320, 60, '頂在重心：平了', { size: 28, fill: C.ok, op: c1(b0 * 5 - 4) }));
      const tri = (x, y, z, fl, op, st) => h.poly([x, y, z], { fill: fl, c: st || 'none', w: 3, op });
      // 沙漏：小的 △GDE 轉半圈再放大 2 倍，剛好蓋住 △GAB
      if (v.hg > 0.01) {
        const z = 1 + half(v.ro), cp = [g0, d, e].map(p => h.rot(h.mix(g0, p, z), g0, c1(v.ro * 2) * 180)), o = half(v.hg);
        g += tri(g0, a, b, C.priL, o) + tri(g0, d, e, C.blueL, o) + h.poly(cp, { fill: C.blueL, c: C.blue, w: 5, op: o });
        g += h.g(o, h.ang(a, b, g0, '', { r: 40, c: C.pur }) + h.ang(d, e, g0, '', { r: 34, c: C.pur }) + h.ang(b, a, g0, '', { r: 44, n: 2, c: C.pur }) + h.ang(e, d, g0, '', { r: 38, n: 2, c: C.pur }));
        g += h.g(c1(v.hg * 4 - 3), T(X, 130, 'DE：AB＝1：2', { fill: C.blue }) + T(X, 178, '所以') + T(X, 226, 'AG：GD＝2：1', { size: 30, fill: C.pri }));
      }
      const h2 = half(v.h2); g += tri(g0, a, c, C.priL, h2) + tri(g0, d, f, C.blueL, h2) + h.seg(d, f, { c: C.blue, w: 4, op: h2 });
      // 面積：先 △ABD 30 份，再切成 20 和 10；B 到 AD 的高兩塊共用
      const n = (p, s, op) => h.text(p[0], p[1] + 10, s, { size: 28, op }), go = c1(1 - v.six * 2), a1 = c1(v.ar * 2 - 3) * go, a2 = c1(v.ar * 2 - 5) * go, a3 = c1(v.ar - 3) * go;
      if (v.ar > 0.01) {
        const x = d[0] - a[0], y = d[1] - a[1], q = ((b[0] - a[0]) * x + (b[1] - a[1]) * y) / (x * x + y * y), hh = [a[0] + q * x, a[1] + q * y];
        g += tri(a, b, d, C.priL, a1) + tri(g0, b, d, C.blueL, a2) + n(con(a, b, d), '30', half(a1) * c1(1 - a2 * 3)) + n(con(a, b, g0), '20', half(a2)) + n(con(g0, b, d), '10', half(a2));
        g += h.g(a2, h.seg(d, hh, { c: C.pri, w: 3, dash: '6 5' }) + h.seg(b, hh, { c: C.ok, w: 5, dash: '10 7' }) + h.right(hh, a, b, { s: 12, c: C.ok }));
        g += T(X, 110, '整個 60 份', { op: a1 }) + T(X, 154, '△ABD＝30 份', { op: a1 }) + T(X, 226, '高一樣（綠線）', { fill: C.ok, op: a2 }) + T(X, 270, '底 AG：GD＝2：1', { size: 24, fill: C.pri, op: a2 }) + T(X, 314, '20 份和 10 份', { op: a3 });
      }
      // 6 小塊一塊一塊亮起來 → 併成 3 大塊
      const big = half(v.tri);
      [[a, f], [f, b], [b, d], [d, c], [c, e], [e, a]].forEach(([p, q], i) => { const o = c1(v.six - i) * c1(1 - v.tri * 2); g += tri(g0, p, q, i % 2 ? C.priL : C.blueL, o) + n(con(g0, p, q), '10', half(o)); });
      [[a, b], [b, c], [c, a]].forEach(([p, q], i) => { g += tri(g0, p, q, [C.priL, C.blueL, C.okL][i], big) + n(con(g0, p, q), '20', big); });
      g += T(X, 170, '20÷2＝10', { size: 30, op: half(v.six) * c1(1 - v.tri * 2) }) + T(X, 216, '6 塊都一樣大', { fill: C.ok, op: c1(v.six - 5) * c1(1 - v.tri * 2) });
      g += T(X, 170, '60÷3＝20', { size: 30, op: big }) + T(X, 216, '3 塊一樣大', { fill: C.ok, op: big });
      // 中線（橘）和中點記號；最後只留 G 到頂點那一段
      const cut = c1(1 - v.tri * 2), med = (p, m, k, x, y, w) => k < 0.01 ? '' : h.seg(p, h.mix(p, m, Math.min(k, h.lerp(2 / 3, 1, cut))), { c: C.pri, w: 5 }) + h.g(half(k) * cut, h.tick(x, m, w, { s: 8 }) + h.tick(m, y, w, { s: 8 }));
      g += med(a, d, v.m1, b, c, 1) + med(b, e, v.m2, c, a, 2) + med(c, f, v.m3, a, b, 3);
      // DE 搬到 AB 上：兩段剛好蓋滿
      const de = half(v.de), cp = de * c1(1 - v.hg * 4), move = (to, t) => [e, d].map(p => [p[0] + (to[0] - e[0]) * t, p[1] + (to[1] - e[1]) * t]);
      g += h.seg(e, h.mix(e, d, c1(v.de * 1.5)), { c: C.blue, w: 6, op: c1(v.de * 4) });
      if (v.cp > 0.01) g += h.seg(...move(a, c1(v.cp)), { c: C.blue, w: 9, op: cp }) + h.seg(...move(f, c1(v.cp - 1)), { c: C.ok, w: 9, op: cp * c1(v.cp * 4 - 4) });
      g += h.g(de, h.tick(e, d, 1, { arrow: 1, at: 0.3 }) + h.tick(a, b, 1, { arrow: 1, at: 0.66 })) + h.g(de * c1(1 - v.hg * 2), T(X, 150, 'DE 平行 AB', { fill: C.blue }) + T(X, 204, 'AB＝2×DE', { fill: C.blue }));
      // 18 怎麼分：上面錯的切一半，下面 3 份占 2 份
      if (v.bar > 0.01) {
        const w = 204, go = c1(1 - v.h2 * 2), t = c1(v.bar * 2 - 5) * go, o1 = c1(v.bar * 2 - 3) * go, o3 = c1(v.bar - 3) * go, y = 128, y2 = 262, x2 = X + w * h.lerp(1 / 2, 2 / 3, t), m = h.mix(a, d, 0.5), N = (x, yy, z) => h.text(x, yy, z, { size: 28 });
        g += h.g(o1, h.circ(m[0], m[1], 8, { fill: C.no }) + h.text(m[0] - 8, m[1] - 20, '✗', { size: 26, fill: C.no }) + T(X, 50, '中線 AD 長 18') + T(X, y - 14, '✗ 切在正中間', { fill: C.no }) + h.rect(X, y, w, 40, { fill: C.noL, c: C.no, w: 3 }) + h.line(X + w / 2, y, X + w / 2, y + 40, { c: C.no, w: 3 }) + N(X + w / 4, y + 30, '9') + N(X + w * 3 / 4, y + 30, '9'));
        g += h.g(t, T(X, y2 - 14, '✓ 2 份和 1 份', { fill: C.ok }) + h.rect(X, y2, x2 - X, 40, { fill: C.priL, c: C.pri, w: 3 }) + h.rect(x2, y2, X + w - x2, 40, { fill: C.blueL, c: C.blue, w: 3 }));
        g += h.g(o3, h.line(X + w / 3, y2, X + w / 3, y2 + 40, { c: C.pri, w: 2.5, dash: '5 5' }) + N(X + w / 3, y2 + 72, '12') + N(X + w * 5 / 6, y2 + 72, '6') + h.circ(...h.mix(a, d, 1 / 3), 5));
      }
      g += T(X, 150, 'CF 也切在 2：1', { op: c1(v.h2 * 4 - 3) }) + T(X, 198, '就是 G 這一點', { fill: C.ok, op: c1(v.h2 * 4 - 3) });
      // 點的名字
      const fr = half(v.flat), pn = (p, s, dx, dy, op) => h.pt(p, s, { size: 26, r: 6, dx, dy, op });
      g += pn(a, 'A', -22, 14, fr) + pn(b, 'B', 22, 14, fr) + pn(c, 'C', 0, -26, fr) + pn(d, 'D', 30, -20, fr * half(v.m1) * cut) + pn(e, 'E', -24, -12, fr * half(v.m2) * cut) + pn(f, 'F', 0, 30, half(v.m3) * cut);
      g += h.circ(g0[0], g0[1], 9, { fill: C.ok, c: C.paper, w: 2, op: fr }) + h.text(g0[0] + 13, g0[1] - 20, 'G', { size: 26, fill: C.ok, halo: 1, op: fr });
      return h.g(c1(v.in * 6), g);
    },
    prac: [
      { q: '~{AD} 是中線，長 15，G 是重心。AG 是多少？', calc: { f: 'long', ad: 15 }, opts: ['7.5', '10', '5'], ans: 1,
        why: 'AG 占 3 份裡的 2 份：15×[[2/3]]＝10。7.5 是以為 G 在正中間；5 是 GD，短的那一段。' },
      { q: 'G 是三角形 ABC 的重心，~{AD} 是中線，GD＝4。整條 ~{AD} 是多少？', calc: { f: 'whole', gd: 4 }, opts: ['8', '6', '12'], ans: 2,
        why: 'GD 是 1 份，~{AD} 是 3 份：4×3＝12。8 是 AG，忘了加回 GD 的 4；6 是以為 AG 只有 GD 的一半，其實靠頂點的那段才長。' },
      { q: '△ABC 的面積是 48，G 是重心。△GBC 的面積是多少？', calc: { f: 'third', s: 48 }, opts: ['16', '24', '8'], ans: 0,
        why: 'G 連到三個頂點，分成 3 塊一樣大：48÷3＝16。24 是以為占一半；8 是 6 小塊裡的 1 塊，△GBC 有 2 小塊。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DN = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
