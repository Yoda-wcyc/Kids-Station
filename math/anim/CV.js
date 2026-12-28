/* anim/CV.js — 🎬 CV 大邊對大角（八下 3-5）：AB＝5、BC＝7、AC＝8，把 AB 摺到 AC 上 → D 那裡的角就是 ∠B，又是外角，比 ∠C 大。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const AB = 5, BC = 7, AC = 8, DEG = 180 / Math.PI;
  const ang = (p, q, r) => Math.acos((p * p + q * q - r * r) / (2 * p * q)) * DEG;                   // 夾在 p、q 中間，對面是 r
  const aA = ang(AB, AC, BC), aB = ang(AB, BC, AC), aC = ang(BC, AC, AB);
  const U = 60, A = [70, 326], C = [A[0] + AC * U, 326], B = [A[0] + AB * U * Math.cos(aA / DEG), 326 - AB * U * Math.sin(aA / DEG)], D = [A[0] + AB * U, 326];
  const E = [0, 1].map(i => B[i] + (C[i] - B[i]) * AB / (AB + AC));                                   // 摺線（∠A 的平分線）碰到 BC 的地方
  const TOP = 50, LEG = 6;                                                                          // 等腰那一步：頂角 50 度、兩腰 6
  const S = {
    id: 'CV', title: '三角形：大邊對大角', icon: '📐', H: 394, look: 2,
    key: { ab: AB, bc: BC, ac: AC, deg: [aA, aB, aC], u: U, A, B, C, D, E, top: TOP, leg: LEG },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '三角形 ABC，AB＝5、BC＝7、AC＝8。不用量角器，∠B 和 ∠C 誰比較大？', v: { p: 1 }, ms: 3400, lin: ['p'] },
      { t: '先找對面：角張開，正對著的那一邊。∠B 對面是 AC＝8，∠C 對面是 AB＝5。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: '把短邊 AB 摺到長邊 AC 上，B 落在 D。AD＝5，還多出 DC＝3。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '摺過去的兩塊全等，角也一樣大。所以 D 那裡的 ∠ADE 就是 ∠B。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '∠ADE 是小三角形 DEC 的外角，等於 ∠C 再加 ∠DEC。所以 ∠B 比 ∠C 大！', v: { p: 5 }, ms: 4400, lin: ['p'] },
      { t: '這就是理由：對面的邊比較長，角就比較大。倒過來也對：角比較大，對面的邊就比較長。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '全部排一排：8、7、5 對到約 82、60、38 度，順序一樣。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '錯法：∠B 最大，就說旁邊的 AB 最長。畫箭頭穿過三角形，射到的 AC 才是對面。', v: { p: 8 }, ms: 3600, lin: ['p'] },
      { t: '兩邊一樣長呢？摺過去剛好疊滿，沒有多出來，所以等腰三角形的兩個底角一樣大。', v: { p: 9 }, ms: 3400, lin: ['p'] },
      { t: '直角三角形裡，90 度的角最大，對面是斜邊。所以斜邊一定最長。', v: { p: 10 }, ms: 4800, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), Z = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, X = 520;   // 第 N 步演到 t（0～1）；X＝右上角那欄字的中央
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c, x) => pop(x || X, y, at(t, a, a + 0.1), s, z, c);
      const side = (p, q, s, d, c, k) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return pop(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d, k == null ? 1 : k, s, 42, c); };   // 線段旁邊的字；d 正的在 p→q 的左手邊
      const pt = (p, s, dx, dy) => h.circ(p[0], p[1], 8) + pop(p[0] + dx, p[1] + dy, 1, s, 36);
      const shoot = (p, q, k, c) => k > 0.05 ? h.arrow(p, h.mix(p, q, k), { c, w: 9, s: 24 }) : '', away = (p, q, d) => h.mix(p, q, d / h.dist(p, q));   // 從 p 往 q 走 d
      const mAC = h.mix(A, C, 0.5), mAB = h.mix(A, B, 0.5), fat = (p, q, c) => h.seg(p, q, { w: 16 }) + h.seg(p, q, { c, w: 10 });
      const abc = pt(A, 'A', -30, 10) + pt(B, 'B', 0, -32) + pt(C, 'C', 32, 10), body = h.poly([A, B, C], { fill: K.paper, c: K.ink, w: 6 });
      const angB = o => h.ang(B, A, C, '', Object.assign({ r: 50, fill: K.priL, c: K.pri, w: 6 }, o)), angC = o => h.ang(C, A, B, '', Object.assign({ r: 62, fill: K.blueL, c: K.blue, w: 6 }, o));   // ∠B 和它對面的 AC 都是橘；∠C 和 AB 都是藍
      const nums = k => side(A, B, '5', 32, K.blue, k[0]) + side(B, C, '7', 32, K.ink, k[1]) + side(A, C, '8', -36, K.pri, k[2]);
      let s = h.band(0, K.okL);
      if (N === 1) {
        const k = [0.02, 0.2, 0.38].map(a => at(t, a, a + 0.16));
        s += body + angB({ op: at(t, 0.62, 0.7) }) + angC({ op: at(t, 0.62, 0.7) }) + [[A, B, K.blue], [B, C, K.mute], [A, C, K.pri]].map(([p, q, c], i) => k[i] > 0 ? fat(p, h.mix(p, q, k[i]), c) : '').join('') + nums(k.map(x => at(x, 0.5, 1))) + abc;
        s += say(50, 0.62, '∠B 和 ∠C', 40) + say(104, 0.74, '誰比較大？', 38);
      }
      if (N === 2) {   // 角張開，射到對面那一邊；先 ∠B、再 ∠C
        const k1 = Z(t, 0.02, 0.26), k2 = Z(t, 0.48, 0.72), d1 = t > 0.46 ? 0.6 : 1;
        s += body + angB() + angC() + h.g(at(t, 0.24, 0.3), fat(A, C, K.pri)) + h.g(at(t, 0.7, 0.76), fat(A, B, K.blue)) + h.g(d1, shoot(away(B, mAC, 60), away(mAC, B, 10), k1, K.pri)) + shoot(away(C, mAB, 72), away(mAB, C, 10), k2, K.blue) + nums([1, 1, 1]) + abc;
        s += say(50, 0.28, '∠B 對 AC', 40, K.pri) + say(104, 0.74, '∠C 對 AB', 40, K.blue);
      }
      if (N > 2 && N < 7) {   // 把 AB 那塊紙沿 AE 摺到 AC 上
        const f = N === 3 ? Z(t, 0.06, 0.6) : N === 6 ? 1 - Z(t, 0, 0.26) : 1, B2 = h.refl(B, A, E, f), open = N === 6 && f < 0.005, land = N === 3 ? at(t, 0.6, 0.68) : N < 6 ? 1 : 0, far = N === 5 ? 1 : 0;
        if (open) s += body + angB() + angC();
        else s += h.poly([A, B, E], { c: K.mute, w: 4, dash: '9 9' }) + h.poly([A, E, C], { fill: K.paper, c: K.ink, w: 6 }) + (far ? h.poly([D, E, C], { fill: K.blueL, c: K.ink, w: 6 }) : '') + h.poly([A, B2, E], { fill: K.priL, c: K.ink, w: 6, op: N === 3 ? 0.92 : 1 }) + h.seg(A, B2, { c: K.blue, w: 10 });
        if (N === 3) s += side(A, B, '5', 32, K.blue, 1 - at(t, 0.02, 0.06)) + h.g(land, fat(D, C, K.no)) + side(A, D, '5', -36, K.blue, at(t, 0.64, 0.74)) + side(D, C, '3', -36, K.no, at(t, 0.76, 0.86)) + say(50, 0.84, '多出 DC＝3', 40, K.no);
        if (N === 4) {   // ∠B 沿著摺線翻到 D
          const k = Z(t, 0.12, 0.6), q = h.refl(B, A, E, k), o = { r: 50, fill: K.pri, c: K.ink, w: 4 };
          s += h.g(0.6, h.ang(B, A, E, '', o)) + (k > 0 && Math.abs(k - 0.5) > 0.04 ? h.ang(q, A, E, '', o) : '') + say(50, 0.03, '兩塊全等', 40) + say(108, 0.66, '∠ADE＝∠B', 40, K.pri);
        }
        if (N === 5) {   // ∠C 平移到 D；∠DEC 繞 DE 中點轉半圈到 D；剛好拼滿 ∠ADE
          const m1 = Z(t, 0.12, 0.4), m2 = Z(t, 0.46, 0.76), sh = p => [p[0] - (C[0] - D[0]) * m1, p[1]], mid = h.mix(D, E, 0.5), ro = p => h.rot(p, mid, -180 * m2), b = { r: 52, fill: K.blue, c: K.ink, w: 4 }, p = { r: 52, fill: K.pur, c: K.ink, w: 4 };
          s += h.g(0.6, h.ang(C, D, E, '', b) + h.ang(E, D, C, '', p)) + h.ang(sh(C), sh(D), sh(E), '', b) + h.ang(ro(E), ro(D), ro(C), '', p) + h.ang(D, A, E, '', { r: 64, c: K.pri, w: 7 });
          const z = 32, a = [['∠B', K.pri], ['＝', K.ink], ['∠C', K.blue], ['＋', K.ink], ['∠DEC', K.pur]]; let x = 0; const row = a.map(([w, c]) => { const g = h.math(x, z * 0.36, w, { size: z, fill: c, anchor: 'start' }); x += h.mathW(w, z) + 5; return g; }).join('');
          s += h.pop(490, 42, at(t, 0.76, 0.84), h.g(1, row, `translate(${(-x / 2).toFixed(1)} 0)`)) + say(100, 0.86, '∠B＞∠C', 46, K.pri);
        }
        if (N === 6) s += (open ? h.g(at(t, 0.28, 0.34), fat(A, C, K.pri) + fat(A, B, K.blue)) + nums([at(t, 0.28, 0.38), 0, at(t, 0.28, 0.38)]) : '') + say(36, 0.34, 'AC＞AB', 44) + shoot([490, 66], [490, 118], Z(t, 0.46, 0.6), K.ok) + say(146, 0.58, '∠B＞∠C', 44) + shoot([550, 118], [550, 66], Z(t, 0.78, 0.92), K.ok);
        s += h.circ(A[0], A[1], 8) + pop(A[0] - 30, A[1] + 10, 1, 'A', 36) + pop(C[0] + 32, C[1] + 10, 1, 'C', 36) + h.circ(C[0], C[1], 8) + pop(B[0], B[1] - 32, 1, 'B', 36);
        s += (land ? h.circ(D[0], D[1], 9, { op: land }) + pop(D[0], D[1] + 36, land, 'D', 36) : '') + (N === 4 || N === 5 ? h.circ(E[0], E[1], 9) + pop(E[0] + 22, E[1] - 26, 1, 'E', 36) : '');
      }
      if (N === 7) {   // 邊長排一排、對面的角也排一排
        [['AC', AC, '∠B', aB, 'pri'], ['BC', BC, '∠A', aA, 'mute'], ['AB', AB, '∠C', aC, 'blue']].forEach(([e, n, g, d, c], i) => {
          const y = 122 + i * 124, a = i * 0.26, z = Z(t, a + 0.02, a + 0.16), w = Z(t, a + 0.14, a + 0.28), o = [392, y], r = d * w, end = [o[0] + 90 * Math.cos(r / DEG), y - 90 * Math.sin(r / DEG)];
          s += pop(62, y - 28, 1, `${e}＝${n}`, 36, K[c]) + h.rect(122, y - 56, n * 28, 56, { c: K.mute, w: 3, dash: '8 8', rx: 8 }) + h.rect(122, y - 56, n * 28 * z, 56, { fill: K[c], c: K.ink, w: 5, rx: 8 }) + h.g(w > 0 ? 1 : 0.6, (w > 0 ? h.ang(o, [o[0] + 80, y], end, '', { r: 54, fill: K[c + 'L'] || K.paper, c: K[c], w: 6 }) : '') + h.seg(o, [o[0] + 90, y], { w: 7 }) + h.seg(o, end, { w: 7 }));
          s += pop(562, y - 74, at(t, a + 0.16, a + 0.24), g, 38, K[c]) + pop(562, y - 28, at(t, a + 0.24, a + 0.32), `約 ${Math.round(d)}°`, 38, K[c]);
        });
      }
      if (N === 8) {
        const w = at(t, 0.02, 0.1), r = Z(t, 0.42, 0.68), hit = at(t, 0.66, 0.74);
        s += body + angB() + h.g(w, fat(A, B, K.no)) + h.g(hit, fat(A, C, K.ok)) + shoot(away(B, mAC, 60), away(mAC, B, 10), r, K.ok) + nums([1, 1, 1]) + abc;
        s += say(46, 0.06, 'AB 最長 ✗', 42, K.no) + say(100, 0.2, '只是旁邊', 38, K.no) + pop(400, 288, at(t, 0.72, 0.82), '對面 ✓', 40, K.ok);
      }
      if (N === 9) {
        const L = LEG * U, o = [150, 330], b = [o[0] + L * Math.cos(TOP / DEG), 330 - L * Math.sin(TOP / DEG)], c = [o[0] + L, 330], e = h.mix(b, c, 0.5), f = Z(t, 0.12, 0.62), q = h.refl(b, o, e, f), done = at(t, 0.64, 0.72), m = { r: 48, n: 2, c: K.pri, w: 5 };
        s += h.poly([o, b, e], { c: K.mute, w: 4, dash: '9 9' }) + h.poly([o, e, c], { fill: K.paper, c: K.ink, w: 6 }) + h.poly([o, q, e], { fill: K.priL, c: K.ink, w: 6 }) + h.seg(o, q, { c: K.blue, w: 10 }) + (f < 1 && Math.abs(f - 0.5) > 0.04 ? h.ang(q, o, e, '', m) : '') + h.ang(c, o, e, '', done ? m : { r: 48, c: K.blue, w: 5 }) + h.g(1 - at(t, 0.02, 0.1), h.tick(o, b, 1, { s: 14 }));
        s += h.tick(o, c, 1, { s: 14 }) + pt(o, 'A', -30, 10) + pop(b[0] + 6, b[1] - 32, 1, 'B', 36) + h.circ(b[0], b[1], 8) + pt(c, 'C', 32, 10);
        s += say(60, 0.02, 'AB＝AC', 42, K.blue, 130) + say(116, 0.66, '剛好疊滿', 38, K.ink, 130) + say(176, 0.8, '∠B＝∠C', 44, K.pri, 130);
      }
      if (N === 10) {   // 兩條短邊輪流轉到斜邊上比，都比不到底
        const p = [180, 74], q = [180, 314], r = [500, 314], m = h.mix(p, r, 0.5), a1 = Math.atan2(320, 240) * DEG, a2 = Math.atan2(240, 320) * DEG, k1 = Z(t, 0.36, 0.52), k2 = Z(t, 0.64, 0.82);
        s += h.poly([p, q, r], { fill: K.paper, c: K.ink, w: 6 }) + h.right(q, p, r, { s: 34, c: K.pri, w: 7 }) + shoot(h.mix(q, m, 0.3), away(m, q, 12), Z(t, 0.02, 0.2), K.pri) + h.g(at(t, 0.18, 0.24), fat(p, r, K.pri));
        if (t > 0.34 && t < 0.62) s += fat(p, h.rot(q, p, -a1 * k1), K.blue);
        if (t >= 0.62) s += fat(r, h.rot(q, r, a2 * k2), K.blue);
        const left = [at(t, 0.52, 0.56) * (t < 0.62 ? 1 : 0), at(t, 0.82, 0.88)]; s += h.g(left[0], h.seg(h.mix(p, r, 0.6), r, { c: K.no, w: 10 })) + h.g(left[1], h.seg(p, h.mix(p, r, 0.2), { c: K.no, w: 10 })) + (t < 0.62 ? pop(520, 236, left[0], '多出來', 38, K.no) : pop(290, 74, left[1], '多出來', 38, K.no));
        s += pt(p, 'A', -30, -14) + pt(q, 'B', -30, 22) + pt(r, 'C', 32, 14) + pop(120, 262, 1, '90°', 40, K.pri) + pop(400, 166, at(t, 0.22, 0.3), '斜邊', 44, K.pri) + say(50, 0.03, '90° 最大', 40) + say(106, 0.88, '斜邊最長', 40, K.pri);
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
