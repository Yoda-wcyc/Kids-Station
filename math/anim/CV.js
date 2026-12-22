/* anim/CV.js — 🎬 CV 大邊對大角（八下 3-5）：AB＝5、BC＝7、AC＝8，把 AB 摺到 AC 上 → D 那裡的角就是 ∠B，又是外角，比 ∠C 大。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const AB = 5, BC = 7, AC = 8, DEG = 180 / Math.PI;
  const ang = (p, q, r) => Math.acos((p * p + q * q - r * r) / (2 * p * q)) * DEG;                   // 夾在 p、q 中間，對面是 r
  const aA = ang(AB, AC, BC), aB = ang(AB, BC, AC), aC = ang(BC, AC, AB);
  const U = 60, A = [70, 326], C = [A[0] + AC * U, 326], B = [A[0] + AB * U * Math.cos(aA / DEG), 326 - AB * U * Math.sin(aA / DEG)], D = [A[0] + AB * U, 326];
  const E = [0, 1].map(i => B[i] + (C[i] - B[i]) * AB / (AB + AC));                                   // 摺線（∠A 的平分線）碰到 BC 的地方
  const TOP = 50, LEG = 6;                                                                          // 等腰那一步：頂角 50 度、兩腰 6
  const S = {
    id: 'CV', title: '三角形：大邊對大角', icon: '📐', H: 400,
    key: { ab: AB, bc: BC, ac: AC, deg: [aA, aB, aC], u: U, A, B, C, D, E, top: TOP, leg: LEG },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '三角形 ABC，AB＝5、BC＝7、AC＝8。不用量角器，∠B 和 ∠C 誰比較大？', v: { p: 1 }, ms: 1800 },
      { t: '先找對面：角張開，正對著的那一邊。∠B 對面是 AC＝8，∠C 對面是 AB＝5。', v: { p: 2 }, ms: 2600 },
      { t: '把短邊 AB 摺到長邊 AC 上，B 落在 D。AD＝5，還多出 DC＝3。', v: { p: 3 }, ms: 2600 },
      { t: '摺過去的兩塊全等，角也一樣大。所以 D 那裡的 ∠ADE 就是 ∠B。', v: { p: 4 }, ms: 2200 },
      { t: '∠ADE 是小三角形 DEC 的外角，等於 ∠C 再加 ∠DEC。所以 ∠B 比 ∠C 大！', v: { p: 5 }, ms: 3400 },
      { t: '這就是理由：對面的邊比較長，角就比較大。倒過來也對：角比較大，對面的邊就比較長。', v: { p: 6 }, ms: 2600 },
      { t: '全部排一排：8、7、5 對到約 82、60、38 度，順序一樣。', v: { p: 7 }, ms: 2600 },
      { t: '錯法：∠B 最大，就說旁邊的 AB 最長。畫箭頭穿過三角形，射到的 AC 才是對面。', v: { p: 8 }, ms: 3000 },
      { t: '兩邊一樣長呢？摺過去剛好疊滿，沒有多出來，所以等腰三角形的兩個底角一樣大。', v: { p: 9 }, ms: 2800 },
      { t: '直角三角形裡，90 度的角最大，對面是斜邊。所以斜邊一定最長。', v: { p: 10 }, ms: 2800 }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, sub = (t, x, y) => c1((t - x) / (y - x));
      const a = n => sub(v.p, n - 0.7, n), see = (i, j) => Math.min(sub(v.p, i - 0.85, i - 0.7), 1 - sub(v.p, j, j + 0.15));   // a(n)＝第 n 步演到哪；see(i, j)＝第 i～j 步看得到
      const T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26 }, o));
      const side = (p, q, s, d, o) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return T(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d + 9, s, o); };   // 線段旁邊的字；d 正的在 p→q 的左手邊
      const ghost = (ps, op) => h.poly(ps, { c: K.mute, w: 3, dash: '7 6', op }), shoot = (p, q, k, c) => k > 0.02 ? h.arrow(p, h.mix(p, q, k), { c, w: 6, s: 18 }) : '';
      const mAC = h.mix(A, C, 0.5), mAB = h.mix(A, B, 0.5), away = (p, q, d) => h.mix(p, q, d / h.dist(p, q));   // 從 p 往 q 走 d
      let s = '';
      if (see(1, 6) > 0) {
        const k1 = a(1), k2 = a(2), k4 = a(4), k5 = a(5), k6 = a(6), f = v.p < 5 ? a(3) : 1 - sub(v.p, 5, 5.45), flap = f > 0.005, B2 = h.refl(B, A, E, f), early = 1 - sub(v.p, 2, 2.2), last = sub(v.p, 5.45, 5.6), base = Math.max(early, last);
        const draw3 = Math.min(1, k1 * 1.6), L = [[A, C], [C, B], [B, A]].map(([p, q], i) => { const z = c1(draw3 * 3 - i); return z > 0.01 ? h.seg(p, h.mix(p, q, z), { w: 5 }) : ''; }).join('');
        const both = Math.max(sub(k2, 0, 0.2) * early, last), low = 1 - sub(v.p, 5, 5.15);
        s += h.g(see(1, 6), h.poly([A, B, C], { fill: K.priL, op: flap ? 0 : sub(k1, 0.6, 0.8) }) +
          (flap ? ghost([A, B, E], 1) + h.poly([A, E, C], { fill: K.priL, c: K.ink, w: 5 }) + h.g(sub(v.p, 4.1, 4.3) * low, h.poly([D, E, C], { fill: K.blueL, c: K.blue, w: 5 })) + h.poly([A, B2, E], { fill: K.okL, c: K.ok, w: 5, op: 0.9 }) + h.seg(A, E, { c: K.mute, w: 3, dash: '7 6' }) : L) +
          h.g(both, h.seg(A, C, { c: K.pri, w: 8 }) + h.seg(A, B, { c: K.blue, w: 8 })) +
          // 角：∠B 兩條弧、∠C 一條弧
          (flap ? '' : h.ang(B, A, C, '', { r: 54, n: 2, c: K.pri, op: sub(k1, 0.7, 0.9) }) + h.ang(C, A, B, '', { r: 56, c: K.blue, op: sub(k1, 0.7, 0.9) })) + h.g(sub(k1, 0.8, 1) * early, T(B[0] + 16, B[1] + 88, '？', { op: 1 - sub(v.p, 1, 1.15) }) + T(C[0] - 84, 314, '？', { op: 1 - sub(v.p, 1, 1.15) })) +
          h.g(early, shoot(away(B, mAC, 64), mAC, sub(k2, 0.15, 0.5), K.pri) + shoot(away(C, mAB, 66), mAB, sub(k2, 0.6, 1), K.blue)) +
          h.g(base * sub(k1, 0.55, 0.7), side(A, C, '8', -26, { fill: K.pri }) + side(A, B, '5', 24, { fill: K.blue }) + side(B, C, '7', 24)) +
          h.g(sub(a(3), 0.85, 1) * low, side(A, D, '5', -26, { fill: K.ok }) + side(D, C, '3', -26, { fill: K.no }) + h.seg(D, C, { c: K.no, w: 8 }) + h.pt(D, 'D', { dy: 26 })) + h.g(sub(v.p, 2, 2.2) * low, h.pt(E, 'E', { dx: 18, dy: -18 })) +
          // 第 4 步：∠B 這個角沿著摺線翻到 D
          h.g(sub(v.p, 3, 3.2) * low, h.ang(B, A, E, '', { r: 54, n: 2, c: K.pri }) + (() => { const q = h.refl(B, A, E, k4); return k4 > 0.02 && Math.abs(k4 - 0.5) > 0.03 ? h.ang(q, A, E, '', { r: 54, n: 2, c: K.pri }) : ''; })() + T(500, 60, '∠B＝∠ADE', { fill: K.pri, op: sub(k4, 0.8, 1) * (1 - sub(v.p, 4, 4.15)) })) +
          // 第 5 步：∠C 平移到 D、∠DEC 繞 DE 中點轉半圈到 D，剛好拼滿 ∠ADE
          h.g(sub(v.p, 4.15, 4.3) * low, (() => { const m1 = sub(k5, 0.15, 0.5), m2 = sub(k5, 0.5, 0.85), sh = p => [p[0] - (C[0] - D[0]) * m1, p[1]], mid = h.mix(D, E, 0.5), ro = p => h.rot(p, mid, -180 * m2);
            return h.ang(C, D, E, '', { r: 42, fill: K.blueL, c: K.blue }) + h.ang(E, D, C, '', { r: 42, fill: K.purL, c: K.pur }) + h.ang(sh(C), sh(D), sh(E), '', { r: 42, fill: K.blueL, c: K.blue }) + h.ang(ro(E), ro(D), ro(C), '', { r: 42, fill: K.purL, c: K.pur }) + T(500, 60, '∠B＝∠C＋∠DEC', { op: sub(k5, 0.85, 1) }) + T(500, 104, '∠B＞∠C', { fill: K.pri, size: 30, op: sub(k5, 0.85, 1) }); })()) +
          h.g(last, T(500, 50, 'AC＞AB', { size: 28 }) + T(500, 158, '∠B＞∠C', { size: 28 }) + shoot([482, 66], [482, 126], sub(k6, 0.45, 0.7), K.ok) + shoot([518, 126], [518, 66], sub(k6, 0.7, 1), K.ok)) +
          h.pt(A, 'A', { dx: -22, dy: 16 }) + h.pt(B, 'B', { dy: -24, op: flap ? 0.999 : 1 }) + h.pt(C, 'C', { dx: 24, dy: 12 }));
      }
      if (see(7, 7) > 0) {
        const k = a(7), rows = [['AC', AC, '∠B', aB, 'pri'], ['BC', BC, '∠A', aA, 'ok'], ['AB', AB, '∠C', aC, 'blue']];
        s += h.g(see(7, 7), T(200, 32, '邊', { size: 24 }) + T(500, 32, '對面的角（約）', { size: 24 }) + rows.map(([e, n, g, d, c], i) => { const y = 136 + i * 112, z = sub(k, i * 0.2, i * 0.2 + 0.5), o = [430, y], t = d * z; return T(62, y - 14, `${e}＝${n}`) + h.rect(116, y - 40, n * 28 * z, 34, { fill: K[c + 'L'], c: K[c], w: 3 }) + h.arrow([356, y - 22], [400, y - 22], { w: 4, op: z }) + h.ang(o, [o[0] + 80, y], [o[0] + 80 * Math.cos(t / DEG), y - 80 * Math.sin(t / DEG)], '', { r: 46, fill: K[c + 'L'], c: K[c] }) + h.line(o[0], y, o[0] + 80, y, { w: 4 }) + h.line(o[0], y, o[0] + 80 * Math.cos(t / DEG), y - 80 * Math.sin(t / DEG), { w: 4 }) + T(576, y - 14, `${g} ${Math.round(d)}°`, { op: z }); }).join(''));
      }
      if (see(8, 8) > 0) {
        const k = a(8), w = sub(k, 0.1, 0.35), r = sub(k, 0.5, 0.85);
        s += h.g(see(8, 8), h.poly([A, B, C], { fill: K.priL, c: K.ink, w: 5 }) + h.g(w, h.seg(A, B, { c: K.no, w: 8 }) + T(76, 136, '旁邊 ✗', { size: 24, fill: K.no })) + h.g(r, h.seg(A, C, { c: K.ok, w: 8 })) + h.ang(B, A, C, '', { r: 40, n: 2, c: K.pri }) + shoot(away(B, mAC, 52), mAC, r, K.ok) + T(400, 304, '對面 ✓', { size: 24, fill: K.ok, op: sub(k, 0.85, 1) }) +
          side(A, B, '5', 24, { fill: K.no }) + side(B, C, '7', 24) + side(A, C, '8', -26, { fill: K.ok }) + h.pt(A, 'A', { dx: -22, dy: 16 }) + h.pt(B, 'B', { dy: -24 }) + h.pt(C, 'C', { dx: 24, dy: 12 }));
      }
      if (see(9, 9) > 0) {
        const k = a(9), o = [150, 330], L = LEG * U, b = [o[0] + L * Math.cos(TOP / DEG), 330 - L * Math.sin(TOP / DEG)], c = [o[0] + L, 330], e = h.mix(b, c, 0.5), f = sub(k, 0.1, 0.75), q = h.refl(b, o, e, f), done = sub(k, 0.8, 1);
        s += h.g(see(9, 9), h.poly([o, e, c], { fill: K.priL, c: K.ink, w: 5 }) + ghost([o, b, e], 1) + h.poly([o, q, e], { fill: K.okL, c: K.ok, w: 5, op: 0.85 }) + h.seg(o, e, { c: K.mute, w: 3, dash: '7 6' }) + h.ang(b, o, e, '', { r: 40, n: 2, c: K.pri }) + h.ang(c, o, e, '', { r: 40, n: 2, c: K.pri, op: done }) + h.tick(o, b, 1) + h.tick(o, c, 1) + h.pt(o, 'A', { dx: -22, dy: 14 }) + h.pt(b, 'B', { dy: -24 }) + h.pt(c, 'C', { dx: 20, dy: 18 }) + T(130, 100, 'AB＝AC') + T(130, 142, '∠B＝∠C', { fill: K.pri, op: done }));
      }
      if (see(10, 10) > 0) {
        const k = a(10), p = [180, 74], q = [180, 314], r = [500, 314], m = h.mix(p, r, 0.5), to = Math.atan2(q[1] - p[1], r[0] - p[0]) * DEG, w = h.rot(q, r, to * sub(k, 0.45, 0.85)), done = sub(k, 0.85, 1);
        s += h.g(see(10, 10), h.poly([p, q, r], { fill: K.priL, c: K.ink, w: 5 }) + h.seg(p, r, { c: K.pri, w: 9 }) + h.right(q, p, r, { s: 22 }) + shoot(h.mix(q, m, 0.22), m, sub(k, 0, 0.35), K.pri) + (k > 0.45 ? h.seg(r, w, { c: K.blue, w: 7 }) : '') + h.seg(p, h.mix(p, r, 1 - h.dist(q, r) / h.dist(p, r)), { c: K.no, w: 9, op: done }) +
          h.pt(p, 'A', { dx: -20, dy: -14 }) + h.pt(q, 'B', { dx: -20, dy: 18 }) + h.pt(r, 'C', { dx: 22, dy: 14 }) + T(140, 290, '90°') + T(400, 150, '斜邊', { fill: K.pri }) + T(300, 80, '多出來', { size: 24, fill: K.no, op: done }) + T(340, 356, '轉上去比', { size: 24, fill: K.blue, op: sub(k, 0.4, 0.5) }));
      }
      return s;
    },
    prac: [
      { q: '△ABC 中，∠A＝50 度、∠B＝75 度、∠C＝55 度。哪一邊最長？', calc: { f: 'side', deg: [50, 75, 55] }, opts: ['AB', 'AC', 'BC'], ans: 1,
        why: '∠B 最大，它的對面是 AC，所以 AC 最長。AB 在 ∠B 旁邊，它對的是 ∠C；BC 也在 ∠B 旁邊，它對的是 ∠A。' },
      { q: '△ABC 中，AB＝6、BC＝9、CA＝7。哪一個角最大？', calc: { f: 'angle', AB: 6, BC: 9, CA: 7 }, opts: ['∠B', '∠C', '∠A'], ans: 2,
        why: 'BC 最長，它的對面是 ∠A，所以 ∠A 最大。∠B 在 BC 旁邊，對面是 CA；∠C 也在 BC 旁邊，對面是 AB。' },
      { q: '△ABC 中，AB＝AC，∠A＝80 度。∠B 是幾度？', calc: { f: 'iso', top: 80 }, fields: [{ suf: '度', t: 'num' }], ans: [50],
        why: 'AB＝AC，所以 ∠B 和 ∠C 一樣大。180−80＝100，100÷2＝50。寫 100 是忘了平分給兩個底角；寫 80 是以為 ∠A 也是底角。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CV = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
