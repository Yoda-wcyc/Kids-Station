/* anim/BK.js — 🎬 BK 除以負數為什麼要轉向（七下 4-2）：−3x＋2＜11 不除負數，用代數磚兩邊同減、同加、平分 → −3＜x，也就是 x＞−3；跟「÷(−3) 要轉向」一樣；沒轉向的 x＜−3 代 −4 就露餡；買書袋子應用。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A0 = [2, 5], ADD = 3, SUB = 4;                          // 第 1 步：2＜5，兩邊＋3、−4
  const Q = { a: -3, b: 2, c: 11 }, BADX = -4, OKX = 0;          // −3x＋2＜11；代進去試的兩個數
  const BUY = { each: 35, bag: 20, max: 200, n: 5 }, X0 = 40, PX = 2.4;   // 買書：1 元畫幾點
  const U = 40, XL = 84, RY = [116, 170, 224];                   // 代數磚：1 的邊長、x 的長、三列的 y
  const AX1 = [50, 590, 290, -1, 9], AX7 = [50, 590, 300, -8, 2];
  const S = {
    id: 'BK', title: '不等式：除以負數為什麼要轉向', icon: '↔️', H: 400,
    key: { a0: A0, add: ADD, sub: SUB, q: Q, badx: BADX, okx: OKX, buy: BUY, x0: X0, px: PX, u: U, xl: XL, ax1: AX1, ax7: AX7 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '2＜5，兩邊都加 3，變 5＜8；兩邊再都減 4，變 1＜4。一起走，誰在右邊都不會變。', v: { p: 1 }, ms: 4200 },
      { t: '解 −3x＋2＜11，就是找出哪些 x 會對。兩邊都減 2，變成 −3x＜9。', v: { p: 2 }, ms: 3400 },
      { t: '先不要除以負數。兩邊都加 3x，左邊抵銷剩 0，變成 0＜9＋3x。', v: { p: 3 }, ms: 3400 },
      { t: '兩邊都減 9。左邊 0−9＝−9，右邊剩下 3x，變成 −9＜3x。', v: { p: 4 }, ms: 3000 },
      { t: '兩邊都除以 3，就是平分成 3 份，每份是 −3＜x。x 比較大，也就是 x＞−3。', v: { p: 5 }, ms: 3200 },
      { t: '回頭看 −3x＜9。如果直接除以 −3，＜ 要轉成 ＞，才會跟剛剛算的 x＞−3 一樣。', v: { p: 6 }, ms: 3200 },
      { t: '沒轉向，寫成 x＜−3 呢？拿 −4 代進去：−3×(−4)＋2＝12＋2＝14，沒有小於 11，錯了。', v: { p: 7 }, ms: 3200 },
      { t: '每本 35 元，袋子 20 元，不超過 200 元：35x＋20≤200，x≤5.14…，所以最多買 5 本。', v: { p: 8 }, ms: 4200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(a === 1 ? c1(p * 8) : c1((p - a + 0.5) * 5), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));                                       // 第 n 步裡 a～b 這段時間的進度
      const win = (a, b) => Math.min(c1((p - a) * 14), c1((b - p) * 14));                                              // p 在 a～b 之間才看得到
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 32 }, o));
      let s = '';

      // ---- 1：兩個點一起走 ----
      if (p < 1.5) {
        const L = h.axis(...AX1), d = ADD * pr(1, 0.25, 0.5) - SUB * pr(1, 0.65, 0.9), a = A0[0] + d, b = A0[1] + d, n = (k, y, t, u) => T(140, y, t, 28, { op: k }) + M(420, y, u, 32, { op: k });
        s += h.g(sh(1, 1), n(c1(p * 6), 56, '一開始', '2＜5') + n(pr(1, 0.5, 0.58), 112, '兩邊都加 3', '2＋3＜5＋3，5＜8') + n(pr(1, 0.9, 0.97), 168, '兩邊都減 4', '5−4＜8−4，1＜4')
          + L.draw() + h.line(L.x(a), L.y, L.x(b), L.y, { c: C.mute, w: 9 }) + L.dot(a, '小', { c: C.blue, r: 11, size: 28 }) + L.dot(b, '大', { r: 11, size: 28 }));
      }

      // ---- 2～5：代數磚 ----
      if (p > 1.5 && p < 5.5) {
        const one = (x, y, neg, op) => h.tile(x, y, '1', { u: U, neg, op }), xx = (x, y, neg, op) => h.tile(x, y, 'x', { u: U, xl: XL, neg, op }), R3 = [0, 1, 2];
        let g = h.rect(16, 100, 272, 180, { c: C.mute, rx: 14, w: 3 }) + h.rect(352, 100, 272, 180, { c: C.mute, rx: 14, w: 3 }) + M(320, 206, '＜', 48);
        // 式子，和「兩邊都做什麼」
        [['−3x＋2＜11', 1.5, 1.84], ['−3x＜9', 1.92, 2.6], ['0＜9＋3x', 2.92, 3.3], ['−9＜3x', 3.86, 4.35], ['−3＜x，也就是 x＞−3', 4.9, 9]].forEach(e => { g += M(320, 58, e[0], 38, { op: win(e[1], e[2]) }); });
        [['兩邊都減 2', 1.66, 2.3], ['兩邊都加 3x', 2.38, 3.2], ['兩邊都減 9', 3.28, 4.2], ['兩邊都平分成 3 份', 4.28, 9]].forEach(e => { const o = win(e[1], e[2]); g += h.rect(170, 306, 300, 56, { fill: C.priL, c: C.pri, rx: 14, w: 3, op: o }) + T(320, 344, e[0], 30, { op: o }); });
        // 2：兩邊各拿走兩個 1
        const t2 = pr(2, 0.72, 0.9);
        [0, 1].forEach(i => { g += one(126, RY[i] + 70 * t2, 0, 1 - t2) + one(500, RY[i] + 70 * t2, 0, 1 - t2); });
        // 3：兩邊各來三個 x，左邊跟 −x 靠在一起抵銷。4：拿走 9 個 1，左邊變成 9 個 −1。5：留一份，移到中間
        const in3 = pr(3, 0.4, 0.58), near = pr(3, 0.6, 0.75), gone = 1 - pr(3, 0.75, 0.88), t4 = pr(4, 0.3, 0.5), in4 = pr(4, 0.4, 0.65), sl = pr(4, 0.6, 0.85), keep = 1 - pr(5, 0.45, 0.65), dn = (RY[1] - RY[0]) * pr(5, 0.65, 0.85), bx = pr(5, 0.2, 0.35);
        R3.forEach(i => {
          const o = i ? keep : 1, y = RY[i] + (i ? 0 : dn);
          g += xx(30, RY[i], 1, gone) + xx(h.lerp(180, 30 + XL + 2, near), RY[i] + 40 * (1 - in3), 0, Math.min(in3, gone)) + xx(h.lerp(512, 446, sl), y + 40 * (1 - in3), 0, Math.min(in3, o));
          R3.forEach(j => { g += one(366 + j * 44, RY[i] + 40 * t4, 0, 1 - t4) + one(82 + j * 50, y + 30 * (1 - in4), 1, Math.min(in4, o)); });
          g += h.rect(24, y - 5, 592, 50, { c: C.pri, w: 3, dash: '8 6', rx: 8, op: Math.min(bx, o) });
        });
        g += M(152, 206, '0', 48, { op: Math.min(pr(3, 0.88, 0.96), 1 - pr(4, 0.15, 0.3)) });
        s += h.g(sh(2, 5), g);
      }

      // ---- 6：直接 ÷(−3)，＜ 轉半圈 ----
      if (p > 5.5 && p < 6.5) {
        const a = pr(6, 0.5, 0.65), r = pr(6, 0.7, 0.9), cy = 237, z = 44;
        s += h.g(sh(6, 6), M(200, 72, '−3x', z) + M(320, 72, '＜', z) + M(440, 72, '9', z) + h.g(a, h.arrow([200, 92], [200, 92 + 104 * a], { c: C.pri, w: 5 }) + h.arrow([440, 92], [440, 92 + 104 * a], { c: C.pri, w: 5 }) + M(120, 156, '÷(−3)', 30, { fill: C.pri }) + M(520, 156, '÷(−3)', 30, { fill: C.pri })
          + M(200, 252, 'x', z) + M(440, 252, '−3', z) + h.g(1, h.path(`M335 ${cy - 17}L305 ${cy}L335 ${cy + 17}`, { c: r < 1 ? C.no : C.ok, w: 6 }), `rotate(${Math.round(180 * r)} 320 ${cy})`)) + h.g(pr(6, 0.92, 1), h.rect(80, 312, 480, 62, { fill: C.okL, c: C.ok, rx: 14, w: 3 }) + M(320, 353, '兩種算法都是 x＞−3', 32)));
      }

      // ---- 7：代進去試 ----
      if (p > 6.5 && p < 7.5) {
        const L = h.axis(...AX7), g2 = pr(7, 0.85, 1);
        s += h.g(sh(7, 7), M(160, 50, '✗ x＜−3', 36, { fill: C.no }) + L.draw() + L.ray(-3, 1, { open: 1, c: C.ok, k: g2, op: g2 > 0 ? 1 : 0 }) + L.ray(-3, -1, { open: 1, c: C.no, k: pr(7, 0.5, 0.7) }) + h.g(pr(7, 0.7, 0.8), L.dot(BADX, '−4', { c: C.no, size: 28 }) + T(160, 106, '代 x＝−4', 28) + M(160, 156, '−3×(−4)＋2＝14', 28) + T(160, 206, '14 沒有小於 11', 28, { fill: C.no }))
          + h.g(g2, M(480, 50, '✓ x＞−3', 36, { fill: C.ok }) + L.dot(OKX, '0', { c: C.ok, size: 28 }) + T(480, 106, '代 x＝0', 28) + M(480, 156, '−3×0＋2＝2', 28) + T(480, 206, '2 小於 11', 28, { fill: C.ok })));
      }

      // ---- 8：買書 ----
      if (p > 7.5) {
        const X = n => X0 + n * PX, y = 130, H = 64, lim = X(BUY.max);
        const books = [0, 1, 2, 3, 4, 5].map(i => { const k = pr(8, 0.38 + i * 0.07, 0.45 + i * 0.07), x = X(BUY.bag + i * BUY.each), c = i < BUY.n ? 'blue' : 'no', y1 = y - 30 * (1 - k); return h.g(k, h.rect(x, y1, BUY.each * PX, H, { fill: C[c + 'L'], c: C[c], w: 3, rx: 4 }) + T(x + BUY.each * PX / 2, y1 + 42, '35', 28)); }).join('');
        s += h.g(sh(8, 8), M(320, 44, '35x＋20≤200', 34) + h.rect(X0, y, BUY.bag * PX, H, { fill: C.priL, c: C.pri, w: 3, rx: 4 }) + T(X0 + BUY.bag * PX / 2, y + 42, '20', 28) + T(X0 + BUY.bag * PX / 2 - 6, 228, '袋子', 24, { fill: C.pri }) + books + h.line(lim, 96, lim, 208, { c: C.no, w: 5 }) + T(lim, 86, '200 元', 26, { fill: C.no })
          + h.span(X(BUY.bag), X(BUY.bag + BUY.n * BUY.each), 206, '5 本', { down: 1, size: 28, c: C.blue, op: pr(8, 0.86, 0.93) })
          + h.g(pr(8, 0.92, 1), M(320, 296, '35x≤180，x≤5.14…', 32) + M(165, 360, '5 本：195 元 ✓', 30, { fill: C.ok }) + M(475, 360, '6 本：230 元 ✗', 30, { fill: C.no })));
      }
      return s;
    },
    prac: [
      { q: '−2x＋5＞−3 的解是哪一個？', calc: { f: 'ineq', a: -2, b: 5, c: -3, s: '＞' }, opts: ['x＞4', 'x＜1', 'x＜4'], ans: 2,
        why: '兩邊減 5：−2x＞−8；兩邊除以 −2，＞ 要轉成 ＜：x＜4。x＞4 是忘了轉向，拿 5 代：−10＋5＝−5，沒有大於 −3；x＜1 是把 −3 當成 3，算成 (5−3)÷2。' },
      { q: '−5x≤20 的解是哪一個？', calc: { f: 'ineq', a: -5, b: 0, c: 20, s: '≤' }, opts: ['x≥−4', 'x≤−4', 'x≥4', 'x≤4'], ans: 0,
        why: '兩邊除以 −5，≤ 要轉成 ≥：x≥−4。x≤−4 是忘了轉向，拿 −5 代得 25，沒有 ≤20；x≥4 是 20÷(−5) 忘了負號；x≤4 是把 −5 看成 5。' },
      { q: '飲料每杯 40 元，外送費 30 元，全部不超過 300 元。最多買幾杯？', calc: { f: 'buy', each: 40, fee: 30, max: 300 }, fields: [{ suf: '杯', t: 'num' }], ans: [6],
        why: '買 x 杯：40x＋30≤300，兩邊減 30 再除以 40，x≤6.75，最多 6 杯。寫 7 杯要 310 元，超過了：可能是把 6.75 四捨五入，或忘了外送費。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BK = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
