/* anim/BN.js — 🎬 BN 垂直和中垂線（七下 6-1）：P 到直線的 3 條線段，圓規畫弧看出垂直的那條最短；再把 DE 沿中垂線對摺，QD 疊到 QE。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PA = 13, PB = 12, PC = 15, AB = 5, BC = 9;     // 5-12-13、9-12-15：圖上的長度照比例
  const DE = 10, QM = 12, QM2 = 6, U = 22;             // U：1 格畫幾點
  const P = [290, 56], Y = P[1] + PB * U, A = [P[0] - AB * U, Y], B = [P[0], Y], C = [P[0] + BC * U, Y];
  const M = [240, 316], D = [M[0] - DE / 2 * U, M[1]], E = [M[0] + DE / 2 * U, M[1]];
  const S = {
    id: 'BN', title: '最短的那一條：垂直和中垂線', icon: '📐', H: 404,
    key: { PA, PB, PC, DE, U, P, A, B, C, D, E, M },
    // p＝第幾步（換字用）；k：三條線畫到哪；arc：弧；s：PA 往 B 靠；ax：中垂線；f：對摺（1 摺好、2 打開再摺一次、3 打開）；q：Q 出現；qm：Q 離 M 幾格
    v0: { p: 1, k: 0, arc: 0, s: 0, ax: 0, f: 0, q: 0, qm: QM },
    steps: [
      { t: 'P 在直線外。從 P 畫 3 條線段到直線：PA＝13、PB＝12、PC＝15。', v: { k: 3 }, ms: 2000, lin: ['k'] },
      { t: '圓規的針放在 P，張開 12 畫弧。看起來只碰到直線 1 點，就是 B。', v: { p: 2, arc: 1 }, ms: 2200 },
      { t: 'PB 和直線垂直，這條最短。它的長度叫「點到直線的距離」，是 12。', v: { p: 3 } },
      { t: '錯法：拿斜斜的 PA＝13 當距離。往 B 靠過去還會變短，所以 13 不是最短。', v: { p: 4, s: 1 }, ms: 2000 },
      { t: '換一條線段 DE，長 10，中點是 M。過 M 又垂直 DE 的直線，叫 DE 的中垂線。', v: { p: 5, ax: 1 }, ms: 1800 },
      { t: '沿中垂線對摺。兩邊都是 90°，DM 和 ME 都是 5，所以 D 剛好疊到 E。', v: { p: 6, f: 1 }, ms: 2000 },
      { t: '打開，在中垂線上隨便取一點 Q，再摺一次。Q 沒有動，D 疊到 E，QD 就疊到 QE。', v: { p: 7, q: 1, f: 2 }, ms: 3200, lin: ['f'] },
      { t: '打開來，QD 和 QE 都是 13。看起來一樣長還不夠，理由是對摺會完全重合。', v: { p: 8, f: 3 }, ms: 1500 },
      { t: 'Q 換個位置，QD 和 QE 一起變短，還是一樣長。中垂線上的每一點都這樣。', v: { p: 9, qm: QM2 }, ms: 1800 }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), on = n => c1(1 - Math.abs(v.p - n) * 2.2);
      const T = (x, y, s, o) => h.text(x, y, s, Object.assign({ size: 26 }, o)), cap = (n, s, c) => T(320, 394, s, { op: on(n), fill: c });
      let s = '';
      const a = c1(1 - (v.p - 4) * 2.2), b = c1(1 - (5 - v.p) * 2.2);
      if (a > 0) {
        const far = c1(v.p - 2), bad = on(4), R = PB * U, at = d => [P[0] + R * Math.cos(d * Math.PI / 180), P[1] + R * Math.sin(d * Math.PI / 180)];
        let g = h.line(40, Y, 600, Y, { w: 4 }) + T(584, Y - 14, '直線', { size: 24 });
        [[A, PA, -30, 4], [B, PB, 24, 52], [C, PC, 32, 4]].forEach(([X, n, dx, dy], i) => {
          const m = h.mix(P, X, 0.5), k = c1(v.k - i), hot = i === 1 ? far : 0;
          g += h.seg(P, h.mix(P, X, k), { c: i === 1 && far > 0.5 ? K.ok : i === 0 && bad > 0.5 ? K.no : K.blue, w: 4 + 3 * hot + (i === 0 ? 3 * bad : 0) });
          g += h.g(half(k), T(m[0] + dx, m[1] + dy, n, { size: 28, halo: 1, fill: i === 1 && far > 0.5 ? K.ok : i === 0 && bad > 0.5 ? K.no : K.blue }) + h.pt(X, 'ABC'[i], { dy: 26, r: 6 }));
        });
        if (v.arc > 0.01) {
          const e = 145 - 110 * v.arc, p0 = at(145), p1 = at(e);
          g += h.path(`M${p0.map(x => h.n(x, 1)).join(' ')}A${R} ${R} 0 0 0 ${p1.map(x => h.n(x, 1)).join(' ')}`, { c: K.pri, w: 4 });
          g += h.seg(P, p1, { c: K.pri, w: 3, dash: '8 6', op: c1(v.arc * 8) * c1((1 - v.arc) * 8) });
          g += h.g(half(v.arc) * c1(1 - Math.max(0, v.p - 2) * 2), h.seg(h.mix(P, A, PB / PA), A, { c: K.no, w: 9 }) + h.seg(h.mix(P, C, PB / PC), C, { c: K.no, w: 9 }));   // 比 12 長出來的部分
          g += h.circ(B[0], B[1], 9, { fill: K.ok, op: half(v.arc) });
        }
        g += h.right(B, P, C, { s: 20, c: K.ok, w: 4, op: half(far) });
        g += h.seg(P, h.mix(A, B, v.s), { c: K.no, w: 4, dash: '8 6', op: c1(v.s * 8) * c1((1 - v.s) * 8) }) + h.arrow([A[0] + 26, Y - 18], [A[0] + 26 + 62 * v.s, Y - 18], { c: K.no, w: 4, op: half(v.s) });
        g += h.pt(P, 'P', { dx: -26, dy: 0, r: 6 });
        g += cap(1, '哪一條最短？') + cap(2, '紅色＝比 12 還長出來的部分') + cap(3, '點到直線的距離＝PB＝12', K.ok) + cap(4, '✗ 距離 13　　✓ 距離 12');
        s += h.g(a, g);
      }
      if (b > 0) {
        const f = v.f, t = f <= 1 ? f : f <= 1.5 ? 3 - 2 * f : f <= 2 ? 2 * f - 3 : 3 - f, top = [M[0], 20], Q = [M[0], M[1] - v.qm * U], F = p => h.refl(p, M, top, t), d = F(D);
        const L = 86, W = M[0] - L, x2 = M[0] + W, lab = on(7) + on(8);
        let g = h.rect(M[0], 24, W, 338, { fill: K.blueL }) + h.poly([[M[0], 24], [L, 24], [L, 362], [M[0], 362]].map(F), { fill: K.priL, c: K.pri, w: 2, op: 0.9 }) + h.rect(L, 24, x2 - L, 338, { c: K.mute, dash: '6 6' });
        g += h.seg(M, E, { c: K.blue, w: 6 }) + h.seg(M, d, { c: K.pri, w: 6 });
        g += h.line(M[0], 372, M[0], 372 - 360 * v.ax, { c: K.pur, w: 4, dash: '10 7' }) + T(M[0], 396, '中垂線', { size: 24, fill: K.pur, op: half(v.ax) });
        g += h.g(half(v.ax), h.right(M, E, top, { s: 18, c: K.pur, w: 3 }) + h.tick(M, E, 1, { c: K.blue }) + h.tick(M, d, 1, { c: K.pri, op: c1(Math.abs(h.dist(M, d)) / 40 - 0.5) }));
        const q = c1(v.q * 3 - 1);
        g += h.g(q, h.seg(Q, E, { c: K.blue, w: 5 }) + h.seg(Q, d, { c: K.pri, w: 5, dash: t > 0.97 ? '10 8' : '' }) + h.pt(Q, 'Q', { dx: 24, dy: -8, r: 7, c: K.pur }));
        const m = h.mix(Q, E, 0.5), n = h.mix(Q, D, 0.5);
        g += h.g(q, T(m[0] + 28, m[1], '13', { size: 28, fill: K.blue, op: lab, halo: 1 }) + T(n[0] - 28, n[1], '13', { size: 28, fill: K.pri, op: lab * c1(1 - 4 * t), halo: 1 }) + h.g(on(9), h.tick(Q, E, 2, { c: K.blue }) + h.tick(Q, D, 2, { c: K.pri })));
        const z = t < 0.45 ? 0 : 1;   // D 的名字：經過摺線時先消失，疊到 E 後換到右上角
        g += h.pt(E, 'E', { dy: 25, r: 6 }) + h.pt(d, '', { r: 6, c: K.pri }) + T(d[0] + 24 * z, d[1] + 34 - 50 * z, 'D', { size: 24, fill: K.pri, op: z ? c1((t - 0.9) * 12) : c1((0.25 - t) * 8) }) + h.pt(M, 'M', { dx: 20, dy: 25, r: 6 });
        const X = 514, say = (n, rows) => h.g(on(n), rows.map((r, i) => T(X, 130 + i * 50, r[0], { size: 24, fill: r[1] })).join(''));
        g += say(5, [['DE＝10'], ['DM＝ME＝5'], ['直線⊥DE', K.pur]]) + say(6, [['DM＝ME'], ['兩邊都是 90°'], ['D 疊到 E', K.ok]]) + say(7, [['Q 在摺線上'], ['D 疊到 E'], ['QD 疊到 QE', K.ok]]) + say(8, [['對摺會重合'], ['↓'], ['QD＝QE＝13', K.ok]]) + say(9, [['Q 換位置'], ['↓'], ['還是 QD＝QE', K.ok]]);
        s += h.g(b, g);
      }
      return s;
    },
    prac: [
      { q: 'Q 在 DE 的中垂線上，QD＝2x＋3、QE＝11。x 是多少？', calc: { f: 'bisect', a: 2, b: 3, c: 11 }, fields: [{ lab: 'x＝', t: 'num', neg: 1 }], ans: [4],
        why: 'Q 在中垂線上，所以 QD＝QE：2x＋3＝11，2x＝8，x＝4。寫 7 是把 3 加過去，(11＋3)÷2；寫 8 是算到 2x＝8，忘了再除以 2。' },
      { q: 'P 在直線 L 外，A、B、C 都在 L 上。PA＝17、PB＝15、PC＝25，而且 PB⊥L。P 到 L 的距離是多少？', calc: { f: 'dist', all: [17, 15, 25], ab: 8, bc: 20 }, opts: ['17', '25', '15'], ans: 2,
        why: '垂直的那條才是距離，PB⊥L，所以是 15，也是三條裡最短的。17 是拿斜的 PA 來當；25 也是斜的，還是最長的那條。' },
      { q: 'Q 在 DE 的中垂線上，中垂線和 DE 交在 M。DM＝6、QD＝10，三角形 QDE 的周長是多少？', calc: { f: 'peri', dm: 6, qd: 10 }, opts: ['26', '32', '22', '16'], ans: 1,
        why: 'QE＝QD＝10，DE 是 DM 的 2 倍，也就是 12。周長是 10＋10＋12＝32。26 是把 DE 只算一半 6；22 是漏了 QE；16 只加了 10 和 6。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BN = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
