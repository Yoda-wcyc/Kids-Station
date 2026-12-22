/* anim/CK.js — 🎬 CK 配方法：補上缺的那一角（八上 4-2）：x^{2}＋6x＝7，6 條平分兩邊、角落補 9、右邊也補 9 → (x＋3)^{2}＝16 → 1 或 −7；錯法只補左邊，天平歪掉。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, X0 = 40, Y0 = 20, XR = 446;       // 磁磚照 CA.js：1 的邊長、x 的長（不是整數倍）；左圖、右圖從哪裡開始
  const B = 6, K = 7, HF = B / 2, AD = HF * HF;            // x^{2}＋6x＝7；一邊 3 條；補 9
  const B2 = 10, U2 = 24, XL2 = 62;                        // 第 9 步 x^{2}＋10x，要放得下 10×10，磁磚縮小、比例一樣
  const S = {
    id: 'CK', title: '配方法：補上缺的那一角', icon: '🔲', H: 400,
    key: { b: B, k: K, half: HF, add: AD, sum: 16, sol: [1, -7], b2: B2, add2: 25, bad2: 100, m: [-4, 1, 4, 5], u: U, xl: XL, u2: U2, xl2: XL2 },
    v0: { p: 0 },                                           // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: 'x^{2}＋6x＝7：左邊 1 塊大正方形加 6 條長條，跟右邊 7 小塊一樣大。x 還不知道，圖先隨便畫。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '把 6 條平分到兩邊，一邊 3 條。看起來快變成正方形了。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '可是缺一個角！這個角的兩邊都是 3，要 3×3＝9 小塊才補得滿。', v: { p: 3 }, ms: 2800, lin: ['p'] },
      { t: '左邊補 9，右邊也要補 9，兩邊才會一樣大：7＋9＝16，所以 (x＋3)^{2}＝16。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: '錯法：只補左邊，寫成 (x＋3)^{2}＝7。左邊多了 9，天平歪了，不能這樣。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: 'x＋3 是 4 或 −4，因為平方都是 16。從 −3 出發，往右 4 到 1，往左 4 到 −7。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '兩個都代回去檢查：1＋6＝7，49−42＝7，都對。', v: { p: 7 }, ms: 3200, lin: ['p'] },
      { t: '圖上把 x 縮成 1，兩個正方形就一樣大。邊長不會是負的，所以 −7 要靠算式找，別漏掉！', v: { p: 8 }, ms: 3800, lin: ['p'] },
      { t: '要補多少：x 前面的數先÷2，再平方。x^{2}＋10x 要補 5^{2}＝25，不是 10^{2}。', v: { p: 9 }, ms: 4800, lin: ['p'] },
      { t: '減的也一樣：x^{2}−4x＝1，兩邊加 4，變成 (x−2)^{2}＝5，所以 x＝2±√{5}。', v: { p: 10 }, ms: 4400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, n = h.n, M = (x, y, s, size, fill, o) => h.math(x, y, s, Object.assign({ size, fill }, o));
      const u = k => c1(v.p - k + 1), hold = (a, b) => Math.min(c1((v.p - a + 0.88) * 8), c1(1 - (v.p - b) * 10));   // 第 a～b 步看得到；舊的先消失、新的再出現
      const part = (k, a, b) => { const x = c1((u(k) - a) / (b - a)); return x * x * (3 - 2 * x); };                  // 第 k 步裡 a～b 這一段的進度
      const R = (i, m) => [...Array(m).keys()].map(i).join('');
      // 大正方形＋b 條：後一半的長條從右邊轉 90 度放到下面（mv(i)＝第 i 條走到哪 0～1、on(i)＝第 i 片出現）
      const square = (x0, y0, U1, X1, b, mv, on, lab) => {
        const o = Object.assign({ u: U1, xl: X1 }, lab), hf = b / 2;
        return h.g(on(0), h.tile(x0, y0, 'xx', Object.assign({ u: U1, xl: X1 }, X1 < 60 && { lab: '' }))) + R(i => {
          if (i < hf) return h.g(on(i + 1), h.tile(x0 + X1 + i * U1, y0, 'xv', o));
          const t = mv(i - hf), a = [x0 + X1 + (i + 0.5) * U1, y0 + X1 / 2], z = [x0 + X1 / 2, y0 + X1 + (i - hf + 0.5) * U1];
          if (t < 0.001) return h.g(on(i + 1), h.tile(a[0] - U1 / 2, a[1] - X1 / 2, 'xv', o));
          if (t > 0.999) return h.tile(z[0] - X1 / 2, z[1] - U1 / 2, 'x', o);
          const m = h.mix(a, z, t); return h.g(1, h.tile(m[0] - X1 / 2, m[1] - U1 / 2, 'x', Object.assign({}, o, { lab: '' })), `rotate(${Math.round(90 * (1 - t))} ${Math.round(m[0])} ${Math.round(m[1])})`);
        }, b);
      };
      let s = '';

      if (hold(1, 4)) {
        const on = i => part(1, 0.14 + i * 0.04, 0.2 + i * 0.04), mv = i => part(2, 0.15 + i * 0.12, 0.6 + i * 0.12), cx = X0 + XL, cy = Y0 + XL, one = (i, a) => h.tile(XR + i % 4 * U, Y0 + Math.floor(i / 4) * U, '1', { u: U, op: a });
        const add = i => part(4, 0.15 + i * 0.05, 0.2 + i * 0.05), eq = (k, a, t, f) => M(320, 344, t, 34, f, { op: hold(k, k) * part(k, a, a + 0.1) });
        s += h.g(hold(1, 4), square(X0, Y0, U, XL, B, mv, on) + M(402, 112, '＝', 36) + R(i => one(i, on(B + 1 + i)), K) +
          R(i => h.rect(cx + i % HF * U + 3, cy + Math.floor(i / HF) * U + 3, U - 6, U - 6, { c: C.no, w: 2.5, dash: '6 5', op: part(3, 0.2 + i * 0.05, 0.25 + i * 0.05) * (1 - add(i)) }), AD) +
          R(i => h.tile(cx + i % HF * U, cy + Math.floor(i / HF) * U, '1', { u: U, op: add(i) }) + one(K + i, add(i)), AD) +
          eq(1, 0.8, 'x^{2}＋6x＝7') + h.text(320, 384, 'x 還不知道多長，先隨便畫', { size: 26, fill: C.pur, op: hold(1, 1) * part(1, 0.88, 0.98) }) + eq(2, 0.86, '一邊 3 條', C.blue) + eq(3, 0.75, '缺的角：3×3＝9 小塊', C.no) +
          h.g(part(4, 0.7, 0.8), h.span(X0, X0 + XL + HF * U, Y0 + XL + HF * U + 10, 'x＋3', { down: 1, size: 26 }) + h.span(XR, XR + 4 * U, Y0 + 4 * U + 10, '4', { down: 1, size: 26 }) + M(320, 332, 'x^{2}＋6x＋9＝7＋9', 32)) + M(320, 384, '(x＋3)^{2}＝16', 34, C.ok, { op: part(4, 0.86, 0.96) }));
      }

      if (hold(5, 5)) {   // 天平：9 只掉在左邊
        const fall = part(5, 0.25, 0.5), th = -11 * part(5, 0.48, 0.7), O = [320, 232], a = h.rot([140, 232], O, th), b = h.rot([500, 232], O, th);
        const pan = p => h.seg(p, [p[0], p[1] - 14], { w: 4 }) + h.line(p[0] - 85, p[1] - 14, p[0] + 85, p[1] - 14, { w: 5 }), box = (x, y, w, ht, t, c, z) => h.rect(x - w / 2, y - ht, w, ht, { fill: C[c + 'L'], c: C[c], w: 3, rx: 8 }) + M(x, y - ht / 2 + 11, t, z || 30, C[c]);
        s += h.g(hold(5, 5), h.poly([O, [290, 292], [350, 292]], { fill: C.paper, c: C.ink, w: 4 }) + h.seg(a, b, { w: 6 }) + pan(a) + pan(b) + box(a[0], a[1] - 17, 150, 58, 'x^{2}＋6x', 'blue') + box(a[0], h.lerp(64, a[1] - 77, fall), 90, 46, '＋9', 'pri') + box(b[0], b[1] - 17, 90, 58, '7', 'blue') +
          M(320, 340, '(x＋3)^{2}＝7 ✗', 34, C.no, { op: part(5, 0.75, 0.83) }) + M(320, 384, '右邊也要補 9，才會平', 28, C.ok, { op: part(5, 0.88, 0.97) }));
      }

      if (hold(6, 7)) {
        const L = h.axis(50, 590, 200, -8, 2), a = 4 * part(6, 0.3, 0.5), b = 4 * part(6, 0.6, 0.8), k1 = part(7, 0.15, 0.4), k2 = part(7, 0.5, 0.75);
        const chk = (cx, x, c, k, l1, l2) => k > 0.01 ? h.arrow([L.x(x), 246], h.mix([L.x(x), 246], [cx + (x > 0 ? 60 : -60), 276], k), { c: C.ok, w: 3 }) + h.g(k, h.rect(cx - 145, 280, 290, 104, { fill: C.okL, c: C.ok, rx: 12 }) + M(cx, 322, l1, 28) + M(cx, 366, l2, 28, C.ok)) : '';
        s += h.g(hold(6, 7), M(320, 42, '(x＋3)^{2}＝16', 32) + M(320, 90, 'x＋3＝4 或 x＋3＝−4', 30, C.pur, { op: part(6, 0.18, 0.28) }) + L.draw() + L.dot(-3, '', { open: 1, c: C.pur, r: 7 }) + (a > 0.3 ? L.hop(-3, -3 + a, a > 3.9 ? '＋4' : '', { ht: 36 }) : '') + (b > 0.3 ? L.hop(-3, -3 - b, b > 3.9 ? '−4' : '', { ht: 36, c: C.pri }) : '') +
          L.dot(1, '', { c: C.ok, op: part(6, 0.5, 0.55) }) + L.dot(-7, '', { c: C.ok, op: part(6, 0.8, 0.85) }) +
          h.g(hold(6, 6) * part(6, 0.86, 0.96), M(320, 304, '4^{2}＝16，(−4)^{2}＝16', 30, C.pur) + M(320, 358, 'x＝1 或 x＝−7', 34, C.ok)) +
          chk(475, 1, 'ok', k1, '1^{2}＋6×1', '＝1＋6＝7 ✓') + chk(165, -7, 'ok', k2, '(−7)^{2}＋6×(−7)', '＝49−42＝7 ✓'));
      }

      if (hold(8, 8)) {   // 把 x 縮到真的長度 1：兩邊都是 4×4
        const x = h.lerp(XL, U, part(8, 0.25, 0.65)), done = part(8, 0.66, 0.74);
        s += h.g(hold(8, 8), square(70, Y0, U, x, B, () => 1, () => 1) + R(i => h.tile(70 + x + i % HF * U, Y0 + x + Math.floor(i / HF) * U, '1', { u: U }), AD) + M(355, 112, '＝', 36) + R(i => h.tile(410 + i % 4 * U, Y0 + Math.floor(i / 4) * U, '1', { u: U }), 16) +
          h.g(done, h.span(70, 70 + 4 * U, Y0 + 4 * U + 10, 'x＋3＝4', { down: 1, size: 26 }) + h.span(410, 410 + 4 * U, Y0 + 4 * U + 10, '4', { down: 1, size: 26 })) + M(320, 304, '圖上看得到：x＝1', 30, C.ok, { op: part(8, 0.74, 0.82) }) +
          h.g(part(8, 0.86, 0.96), h.rect(70, 328, 500, 56, { fill: C.noL, c: C.no, rx: 12 }) + M(320, 366, 'x＝−7 畫不出來，靠算式找', 28, C.no)));
      }

      if (hold(9, 9)) {
        const hf = B2 / 2, cx = X0 + XL2, cy = Y0 + XL2, mv = i => part(9, 0.16 + i * 0.03, 0.36 + i * 0.03), bad = part(9, 0.78, 0.88);
        s += h.g(hold(9, 9), square(X0, Y0, U2, XL2, B2, mv, () => 1, { lab: '' }) + R(i => h.tile(cx + i % hf * U2, cy + Math.floor(i / hf) * U2, '1', { u: U2, lab: '', op: part(9, 0.54 + i * 0.006, 0.58 + i * 0.006) }), hf * hf) +
          h.rect(cx, cy, B2 * U2 * bad, B2 * U2 * bad, { c: C.no, w: 4, dash: '9 7' }) + M(495, 54, 'x^{2}＋10x', 34) + M(495, 118, '10÷2＝5', 32, C.blue, { op: part(9, 0.44, 0.52) }) + M(495, 172, '5^{2}＝25 ✓', 32, C.ok, { op: part(9, 0.7, 0.76) }) +
          h.g(bad, M(495, 246, '10^{2}＝100 ✗', 32, C.no) + h.text(495, 288, '補成這麼大了', { size: 26, fill: C.no })) + M(320, 378, '先÷2，再平方', 32, C.ok, { op: part(9, 0.9, 0.98) }));
      }

      if (hold(10, 10)) {
        const L = h.axis(50, 590, 264, -2, 6), r = Math.sqrt(5) * part(10, 0.6, 0.82), end = r > 2.2, at = (a, y, t, f) => { const q = part(10, a, a + 0.08); return M(180, y - 12 * (1 - q), t, 30, f, { op: q }); };
        s += h.g(hold(10, 10), at(0.12, 44, 'x^{2}−4x＝1') + at(0.24, 92, 'x^{2}−4x＋4＝1＋4') + M(470, 92, '−4÷2＝−2，(−2)^{2}＝4', 24, C.pur, { op: part(10, 0.28, 0.36) }) + at(0.42, 140, '(x−2)^{2}＝5', C.blue) +
          h.g(part(10, 0.52, 0.58), L.draw() + L.dot(2, '', { open: 1, c: C.pur, r: 7 })) + (r > 0.3 ? L.hop(2, 2 + r, end ? '＋√{5}' : '', { ht: 26 }) + L.hop(2, 2 - r, end ? '−√{5}' : '', { ht: 26, c: C.pri }) : '') + (r > 0.01 ? L.dot(2 + r, '', { c: C.ok }) + L.dot(2 - r, '', { c: C.ok }) : '') +
          h.g(part(10, 0.86, 0.96), h.rect(100, 322, 440, 58, { fill: C.okL, c: C.ok, rx: 12 }) + M(320, 361, 'x＝2＋√{5} 或 2−√{5}', 30, C.ok)));
      }
      return s;
    },
    prac: [
      { q: 'x^{2}＋14x＋□ 要變成完全平方，□ 是？', calc: { f: 'add', b: 14 }, opts: ['196', '7', '28', '49'], ans: 3,
        why: '14÷2＝7，7^{2}＝49。196 是沒有先÷2，直接算 14^{2}；7 是÷2 之後忘了平方；28 是沒有先÷2，又把平方當成×2，算成 14×2。' },
      { q: 'x^{2}＋8x＝9 的解是？', calc: { f: 'solve', b: 8, k: 9 }, opts: ['只有 1', '1 或 −9', '−1 或 −7', '9 或 −1'], ans: 1,
        why: '兩邊都加 16：(x＋4)^{2}＝25，x＋4＝5 或 −5，所以是 1 或 −9。只有 1 是只取正的，漏了 −9；−1 或 −7 是只補左邊，變成 (x＋4)^{2}＝9；9 或 −1 是 4 沒有變號，算成 4＋5 和 4−5。' },
      { q: 'x^{2}−6x＝2 配方成 (x−3)^{2}＝□，□ 是多少？', calc: { f: 'rhs', b: -6, k: 2 }, fields: [{ t: 'num' }], ans: [11],
        why: '6÷2＝3，3^{2}＝9，兩邊都加 9：2＋9＝11。寫 2 是只補左邊，右邊忘了補；寫 38 是 6 沒有先÷2 就平方，加了 36。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CK = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
