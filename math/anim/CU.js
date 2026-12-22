/* anim/CU.js — 🎬 CU 中垂線和角平分線（八下 3-4）：AB＝8、P 離 AB 有 3 → PA＝PB＝5（SAS）；OQ＝10 → 到兩邊的垂直距離都是 6（AAS）；斜著量 10 不是距離。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const AB = 8, HP = 3, OFF = 1, OQ = 10, DQ = 6, FOOT = Math.sqrt(OQ * OQ - DQ * DQ);    // P 離 AB 多遠、往右偏多少；OQ、Q 到兩邊的距離、O 到垂足
  const U = 44, A = [144, 300], B = [A[0] + AB * U, 300], M = [(A[0] + B[0]) / 2, 300], HA = Math.asin(DQ / OQ);   // HA＝角的一半
  const S = {
    id: 'CU', title: '中垂線和角平分線', icon: '🎯', H: 400,
    key: { ab: AB, hp: HP, off: OFF, oq: OQ, dq: DQ, foot: FOOT, u: U, A, B, M },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: 'AB 長 8，中垂線從中點 M 垂直穿過去。P 在中垂線上走，PA 和 PB 會怎樣？', v: { p: 1 }, ms: 2800 },
      { t: '沿著中垂線對折，A 剛好疊到 B，PA 和 PB 看起來一樣長。但看起來還不夠，要說出理由。', v: { p: 2 }, ms: 2400 },
      { t: '左右兩個三角形：底都是 4、中間都是直角、共用 PM，所以 SAS 全等。對應邊一樣長，所以 PA＝PB。', v: { p: 3 }, ms: 3200 },
      { t: 'P 離 AB 有 3 的時候，PA＝PB＝5。P 走到中垂線的哪裡，兩邊都一樣長。', v: { p: 4 }, ms: 3000 },
      { t: '倒過來也對：到 A、B 一樣遠的點，都在中垂線上。往右偏一點，PA 約 5.8、PB 約 4.2，離 B 比較近。', v: { p: 5 }, ms: 1800 },
      { t: '換成角：Q 在角平分線上，到兩邊的距離一樣嗎？先記住，距離要垂直量！', v: { p: 6 }, ms: 2800 },
      { t: '兩個三角形：角各一半、都有直角、共用 OQ，所以 AAS 全等。OQ＝10 時，兩段垂直距離都是 6。', v: { p: 7 }, ms: 3200 },
      { t: '錯法：上面斜著量到 10，下面垂直量是 6，就說不一樣遠。斜的那段不是距離！', v: { p: 8 }, ms: 2800 },
      { t: '等腰三角形沿頂角平分線對折，左右也是 SAS 全等。所以這條線也是底邊的中垂線，兩個底角一樣大。', v: { p: 9 }, ms: 3200 },
      { t: '分清楚：中垂線是到兩個「點」一樣遠，角平分線是到兩條「邊」一樣遠。', v: { p: 10 }, ms: 2800 }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, sub = (t, x, y) => c1((t - x) / (y - x));
      const a = n => sub(v.p, n - 0.7, n), see = (i, j) => Math.min(sub(v.p, i - 0.85, i - 0.7), 1 - sub(v.p, j, j + 0.15));   // a(n)＝第 n 步演到哪；see(i, j)＝第 i～j 步看得到
      const T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26 }, o));
      const side = (p, q, s, d, o) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return T(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d + 9, s, o); };   // 線段旁邊的字；d 正的在 p→q 的左手邊
      const tri = (ps, col, op) => h.poly(ps, { fill: K[col + 'L'], c: K[col], w: 4, op }), ghost = (ps, op) => h.poly(ps, { c: K.mute, w: 3, dash: '7 6', op });
      const halfs = (o, dir, g) => [1, -1].map(z => h.circ(o[0] + 36 * Math.cos(dir + z * g / 2), o[1] + 36 * Math.sin(dir + z * g / 2), 4)).join('');   // 平分的兩個半角各點一點＝一樣大；dir＝平分線的方向、g＝半角
      let s = '';
      if (see(1, 5) > 0) {
        // P 的高度和偏右：第 1 步 1→5，第 4 步 5→2→3，第 5 步往右偏 1
        const k4 = a(4), hi = v.p <= 3 ? h.lerp(1, 5, a(1)) : k4 < 0.5 ? h.lerp(5, 2, k4 / 0.5) : h.lerp(2, HP, (k4 - 0.5) / 0.5), x = OFF * a(5), P = [M[0] + x * U, 300 - hi * U];
        const pa = Math.sqrt((AB / 2 + x) ** 2 + hi * hi), pb = Math.sqrt((AB / 2 - x) ** 2 + hi * hi), num = sub(v.p, 3.15, 3.3), f = v.p <= 2 ? a(2) : 1 - sub(v.p, 2, 2.3), k3 = sub(v.p, 2.3, 3), out = 1 - sub(v.p, 3, 3.15), off = sub(v.p, 4.05, 4.3), step2 = v.p > 1 && v.p < 2.4;
        s += h.g(see(1, 5), h.g(k3 * out, tri([A, M, P], 'blue') + tri([B, M, P], 'pri')) +
          (step2 && f > 0.01 ? tri([B, M, P], 'pri') + ghost([A, M, P], 1) + tri([h.refl(A, M, [M[0], 0], f), M, P], 'blue', 0.85) : '') +
          h.line(M[0], 24, M[0], 336, { c: K.ok, w: 4 }) + h.seg(A, B, { w: 5 }) + h.right(M, B, [M[0], 0]) +
          (f > 0.01 ? '' : h.seg(P, A, { c: K.blue, w: 5 })) + h.seg(P, B, { c: K.pri, w: 5 }) + h.pt(A, 'A', { dy: 28 }) + h.pt(B, 'B', { dy: 28 }) + h.pt(M, 'M', { dx: -20, dy: 24 }) + h.pt(P, 'P', { dx: 24, dy: -14, r: 7 }) +
          T(560, 60, '中垂線', { size: 24, fill: K.ok, op: see(1, 2) }) + T(320, 384, 'AB＝8', { op: see(1, 2) }) +
          h.g(k3 * out, h.g(sub(k3, 0.1, 0.25), T(232, 338, '4') + T(408, 338, '4') + h.tick(A, M, 1) + h.tick(M, B, 1)) + h.g(sub(k3, 0.3, 0.45), h.right(M, A, [M[0], 0])) + h.g(sub(k3, 0.5, 0.65), h.seg(P, M, { c: K.pur, w: 7 }) + T(352, 240, '共用', { size: 24, fill: K.pur })) + h.g(sub(k3, 0.75, 0.95), h.tick(P, A, 2) + h.tick(P, B, 2) + T(320, 384, '△PAM ≅ △PBM（SAS）', { size: 26 }))) +
          h.g(num, side(A, P, h.n(pa, 1), 30, { fill: K.blue }) + side(P, B, h.n(pb, 1), 30, { fill: K.pri })) + h.g(see(4, 4), h.seg(P, M, { c: K.pur, w: 5 }) + T(344, (P[1] + 300) / 2 + 9, h.n(hi, 1), { fill: K.pur })) +
          T(320, 384, 'PA＝PB', { op: see(4, 4), fill: K.ok }) + T(320, 384, 'PA＞PB，離 B 比較近', { op: off, fill: K.no }));
      }
      if (see(6, 7) > 0) {
        const u = 30, O = [90, 200], on = (r, g) => [O[0] + r * u * Math.cos(HA), O[1] - g * r * u * Math.sin(HA)], Q = [O[0] + OQ * u, 200], k6 = a(6), at = h.lerp(3, FOOT, sub(k6, 0.2, 0.9)), F = [on(at, 1), on(at, -1)], sq = sub(k6, 0.9, 1), k7 = a(7);
        const fold = [O, h.mix(F[0], F[1], sub(k7, 0.15, 0.6)), Q], fo = sub(k7, 0.05, 0.12) * (1 - sub(k7, 0.62, 0.72));
        s += h.g(see(6, 7), h.g(sub(k7, 0, 0.1), tri([O, F[0], Q], 'blue') + tri([O, F[1], Q], 'pri')) + (fo > 0.01 ? tri(fold, 'blue', fo) : '') + h.seg(O, on(10.6, 1), { w: 5 }) + h.seg(O, on(10.6, -1), { w: 5 }) + h.seg(O, [450, 200], { c: K.ok, w: 4 }) +
          h.seg(Q, F[0], { c: K.blue, w: 5 }) + h.seg(Q, F[1], { c: K.pri, w: 5 }) + h.g(sq, h.right(F[0], O, Q) + h.right(F[1], O, Q)) + h.ang(O, F[0], Q, '', { r: 50 }) + h.ang(O, F[1], Q, '', { r: 50 }) + halfs(O, 0, HA) +
          h.pt(O, 'O', { dx: -24, dy: 0 }) + h.pt(Q, 'Q', { dx: 14, dy: -24, r: 7 }) + h.pt(F[0], 'C', { dx: -18, dy: -20, op: sq }) + h.pt(F[1], 'D', { dx: -18, dy: 22, op: sq }) + T(368, 28, 'A', { size: 24 }) + T(368, 388, 'B', { size: 24 }) +
          T(530, 150, '到兩邊的距離', { size: 24, op: see(6, 6) }) + T(530, 188, '要垂直量', { size: 24, op: see(6, 6), fill: K.ok }) +
          h.g(sub(k7, 0.72, 0.85), T(235, 190, '10') + side(F[0], Q, '6', 32, { fill: K.blue }) + side(Q, F[1], '6', 32, { fill: K.pri }) + h.tick(Q, F[0], 1) + h.tick(Q, F[1], 1)) + h.g(sub(k7, 0.85, 1), T(540, 176, '△OQC') + T(540, 212, '≅ △OQD') + T(540, 252, 'AAS', { fill: K.ok, size: 28 })));
      }
      if (see(8, 8) > 0) {
        const u = 19, O = [90, 200], on = (r, g) => [O[0] + r * u * Math.cos(HA), O[1] - g * r * u * Math.sin(HA)], Q = [O[0] + OQ * u, 200], k = a(8), at = FOOT + Math.sqrt(OQ * OQ - DQ * DQ) * sub(k, 0.15, 0.8), F = on(at, 1), D = on(FOOT, -1), bad = sub(k, 0.8, 1);
        s += h.g(see(8, 8), h.seg(O, on(16.8, 1), { w: 5 }) + h.seg(O, on(16.8, -1), { w: 5 }) + h.seg(O, [420, 200], { c: K.ok, w: 4 }) + h.g(bad, h.seg(Q, on(FOOT, 1), { c: K.ok, w: 4, dash: '7 6' }) + h.right(on(FOOT, 1), O, Q)) + h.seg(Q, D, { c: K.ok, w: 6 }) + h.right(D, O, Q) + h.seg(Q, F, { c: K.no, w: 6 }) +
          h.pt(O, 'O', { dx: -24, dy: 0 }) + h.pt(Q, 'Q', { dx: 24, dy: 24, r: 7 }) + side(Q, D, '6', 22, { fill: K.ok }) + side(Q, F, h.n(Math.hypot(DQ, at - FOOT), 1), -26, { fill: K.no }) + T(510, 110, '斜著量 ✗', { fill: K.no, op: bad }) + T(510, 300, '垂直量 ✓', { fill: K.ok }));
      }
      if (see(9, 9) > 0) {
        const k = a(9), t = 1 - Math.abs(2 * sub(k, 0, 0.75) - 1), A1 = [320, 56], B1 = [160, 330], C1 = [480, 330], D1 = [320, 330], done = sub(k, 0.75, 1), low = [320, 370];
        s += h.g(see(9, 9), tri([A1, D1, C1], 'pri') + ghost([A1, B1, D1], t > 0.01 ? 1 : 0) + tri([A1, h.refl(B1, A1, D1, t), D1], 'blue', 0.85) + h.seg([320, 40], low, { c: K.ok, w: 4 }) + h.pt(A1, 'A', { dx: 26, dy: -10 }) + h.pt(B1, 'B', { dx: -18, dy: 24 }) + h.pt(C1, 'C', { dx: 18, dy: 24 }) + h.pt(D1, 'D', { dx: 18, dy: 24 }) +
          h.g(done, h.ang(A1, B1, D1, '', { r: 46 }) + h.ang(A1, C1, D1, '', { r: 46 }) + h.tick(A1, B1, 1) + h.tick(A1, C1, 1) + h.tick(B1, D1, 2) + h.tick(D1, C1, 2) + h.right(D1, A1, C1) + h.ang(B1, A1, D1, '', { r: 40, n: 2, c: K.pri }) + h.ang(C1, A1, D1, '', { r: 40, n: 2, c: K.pri }) + halfs(A1, Math.PI / 2, Math.atan2(C1[0] - D1[0], D1[1] - A1[1])) + T(545, 120, '底角一樣大', { size: 24, fill: K.pri })));
      }
      if (see(10, 10) > 0) {
        const k = a(10), y = h.lerp(200, 90, Math.sin(k * Math.PI * 0.75) / 1), A1 = [50, 240], B1 = [270, 240], P = [160, y], O = [360, 165], r = h.lerp(90, 200, Math.sin(k * Math.PI * 0.75)), Q = [O[0] + r, 165], on = (d, g) => [O[0] + d * Math.cos(HA), O[1] - g * d * Math.sin(HA)], F = r * Math.cos(HA);
        s += h.g(see(10, 10), h.line(160, 40, 160, 270, { c: K.ok, w: 4 }) + h.seg(A1, B1, { w: 4 }) + h.seg(P, A1, { c: K.blue, w: 5 }) + h.seg(P, B1, { c: K.pri, w: 5 }) + h.tick(P, A1, 1) + h.tick(P, B1, 1) + h.right([160, 240], B1, P) + h.circ(50, 240, 9, { fill: K.blue }) + h.circ(270, 240, 9, { fill: K.pri }) + T(50, 276, 'A', { size: 24 }) + T(270, 276, 'B', { size: 24 }) + h.pt(P, 'P', { dx: 24, dy: -14, r: 7 }) +
          h.line(318, 40, 318, 380, { c: K.mute, dash: '8 8' }) + h.seg(O, on(225, 1), { c: K.blue, w: 7 }) + h.seg(O, on(225, -1), { c: K.pri, w: 7 }) + h.seg(O, [600, 165], { c: K.ok, w: 4 }) + h.seg(Q, on(F, 1), { c: K.blue, w: 5 }) + h.seg(Q, on(F, -1), { c: K.pri, w: 5 }) + h.tick(Q, on(F, 1), 1) + h.tick(Q, on(F, -1), 1) + h.right(on(F, 1), O, Q) + h.right(on(F, -1), O, Q) + h.pt(O, 'O', { dx: -20, dy: 0 }) + h.pt(Q, 'Q', { dx: 16, dy: -24, r: 7 }) +
          T(160, 336, '中垂線', { fill: K.ok }) + T(160, 376, '到兩個「點」一樣遠', { size: 24 }) + T(480, 336, '角平分線', { fill: K.ok }) + T(480, 376, '到兩條「邊」一樣遠', { size: 24 }));
      }
      return s;
    },
    prac: [
      { q: 'P 在 AB 的中垂線上，PA＝3x−2，PB＝19。x 是多少？', calc: { f: 'eq', a: 3, b: 2, pb: 19 }, fields: [{ lab: 'x＝', t: 'num' }], ans: [7],
        why: 'P 在中垂線上，所以 PA＝PB。3x−2＝19，3x＝21，x＝7。寫 19 是把 PA 的長當成 x，還沒把 x 解出來。' },
      { q: 'Q 在 ∠AOB 的平分線上，OQ＝10，Q 到 OA 的垂直距離是 6。Q 到 OB 的垂直距離是多少？', calc: { f: 'dist', oq: 10, d: 6 }, opts: ['10', '8', '6'], ans: 2,
        why: '角平分線上的點，到兩邊的垂直距離一樣，所以也是 6。10 是斜的 OQ，不是距離；8 是頂點 O 到垂足的長，因為 6^{2}＋8^{2}＝10^{2}。' },
      { q: '△ABC 中，AC＝12、BC＝7。AB 的中垂線交 AC 於 D，△BCD 的周長是多少？', calc: { f: 'peri', ac: 12, bc: 7 }, opts: ['12', '19', '26', '24'], ans: 1,
        why: 'D 在 AB 的中垂線上，所以 BD＝AD。BD＋DC＝AD＋DC＝AC＝12，再加 BC，12＋7＝19。12 是漏了 BC；26 是 BC 多加一次；24 是把 BC 也當成 12。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CU = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
