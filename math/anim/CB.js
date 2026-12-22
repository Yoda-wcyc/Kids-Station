/* anim/CB.js — 🎬 CB 差的平方不是平方差（八上 1-1）：10×10 扣兩條 30，角落 9 扣了兩次要補回來 → 49；只挖角落是 L 形 91，剪開轉過去變成 13×7。介面見 math/anim.js 檔頭；顏色照 CA.js。 */
(function (G) {
  'use strict';
  const A = 10, B = 3, K = 26, X0 = 180, Y0 = 42;     // 邊長 10、縮短 3、一格 26 點
  const P2 = 50, Q2 = 2, K2 = 4.6;                    // 第 10 步 52×48
  const S = {
    id: 'CB', title: '差的平方不是平方差', icon: '✂️', H: 420,
    key: { a: A, b: B, k: K, x0: X0, y0: Y0, p: P2, q: Q2, k2: K2, strip: 30, over: 40, sq: 49, diff: 91, fast: 2496 },
    // s1、s2：右邊、下面蓋上去的紅紙；fx：補回來的角落；re：第 5 步再演一次；wr：只挖角落；cut、mv：剪開、轉過去
    v0: { p: 0, sh: 0, s1: 0, s2: 0, fx: 0, re: 0, wr: 0, cut: 0, mv: 0, two: 0, q: 0 },
    steps: [
      { t: '邊長 10 的正方形，兩邊都縮短 3，變成邊長 7。面積剩多少？', v: { p: 1, sh: 1 }, ms: 1500 },
      { t: '先扣掉右邊一整條，用紅紙蓋住：10×3＝30。', v: { p: 2, s1: 1 }, ms: 1300 },
      { t: '下面那條也要扣 10×3＝30。右下角的 3×3 被蓋了兩層，扣了兩次！', v: { p: 3, s2: 1 }, ms: 1500 },
      { t: '100−30−30＝40，多扣了一次 9。補回來 40＋9＝49，就是 7×7。', v: { p: 4, fx: 1 }, ms: 1500 },
      { t: '換成 a 和 b（a 比 b 大）：(a−b)^{2}＝a^{2}−2ab＋b^{2}。最後的「加」，是把多扣的補回來。', v: { p: 5, re: 4 }, ms: 3600, lin: ['re'] },
      { t: '常見的錯：(10−3)^{2} 寫成 10^{2}−3^{2}＝91。這樣只挖掉角落的 9，剩下 L 形，不是 7×7。', v: { p: 6, wr: 1 }, ms: 1800 },
      { t: '這個 L 形的面積就是 10^{2}−3^{2}。沿虛線剪開，變成 10×7 和 3×7 兩塊。', v: { p: 7, cut: 1 }, ms: 1200 },
      { t: '把 3×7 那塊轉過去接在右邊，變成 13×7＝91。所以 a^{2}−b^{2}＝(a＋b)(a−b)。', v: { p: 8, mv: 1 }, ms: 2000 },
      { t: '放在一起比：(x−3)^{2}＝x^{2}−6x＋9，有中間項；x^{2}−9＝(x＋3)(x−3)，沒有中間項。', v: { p: 9, two: 1 }, ms: 3400 },
      { t: '平方差拿來算得快：52×48＝(50＋2)(50−2)＝2500−4＝2496。', v: { p: 10, q: 1 }, ms: 3400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (a, b) => c1(Math.min((v.p - a) * 8 + 4.4, 1 - (v.p - (b || a)) * 2.2));   // 舊的淡完，新的很快出來，搬動才看得清楚
      const T = (x, y, s, fill, op, size, anchor) => h.math(x, y, s, { size: size || 26, fill, op, anchor });
      const row = (y, ps, op, z = 28) => { let x = 320 - ps.reduce((n, q) => n + h.mathW(q[0], z), 0) / 2; return h.g(op, ps.map(q => { const s = h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start', op: q[2] }); x += h.mathW(q[0], z) + 4; return s; }).join('')); };
      const D = A - B;
      // 紅紙、補角；i、j、f 0～1，k＝一格幾點
      const sheets = (x, y, k, i, j, f) => h.rect(x + D * k + 60 * (1 - i), y, B * k, A * k, { fill: C.no, op: 0.3 * i }) + h.rect(x + D * k + 60 * (1 - i), y, B * k, A * k, { c: C.no, w: 2.5, op: i })
        + h.rect(x, y + D * k + 40 * (1 - j), A * k, B * k, { fill: C.no, op: 0.3 * j }) + h.rect(x, y + D * k + 40 * (1 - j), A * k, B * k, { c: C.no, w: 2.5, op: j })
        + h.rect(x + D * k + 70 * (1 - f), y + D * k + 20 * (1 - f), B * k, B * k, { fill: C.priL, c: C.pri, w: 4, op: f });
      // L 形剪成兩塊，下面那塊繞著右下角轉 90 度：剛好接在右邊
      const ell = (x, y, k, gap, t) => h.poly([[0, 0], [A, 0], [A, D], [0, D]].map(q => [x + q[0] * k, y + q[1] * k]), { fill: C.purL, c: C.pur, w: 3 })
        + h.poly([[0, D], [D, D], [D, A], [0, A]].map(q => h.rot([x + q[0] * k, y + q[1] * k], [x + A * k, y + A * k], 90 * t)).map(q => [q[0], q[1] + gap * (1 - t)]), { fill: C.blueL, c: C.blue, w: 3 });
      let s = '', g = '';
      const R = X0 + A * K, Bt = Y0 + A * K, e = X0 + D * K, f = Y0 + D * K, m1 = X0 + D * K / 2, m2 = e + B * K / 2, n1 = Y0 + D * K / 2, n2 = f + B * K / 2;
      if (v.p < 8.6) {
        if (v.wr < 0.01) g += h.rect(X0, Y0, A * K, A * K, { fill: C.purL, c: C.pur, w: 3 });
        else {
          if (v.cut < 0.01) g += h.poly([[X0, Y0], [R, Y0], [R, f], [e, f], [e, Bt], [X0, Bt]], { fill: C.purL, c: C.pur, w: 3 }); else g += ell(X0, Y0, K, 14 * v.cut, v.mv);
          const o = c1(v.wr * 2 - 1); g += h.rect(e + 40 * o, f + 14 * o, B * K, B * K, { fill: C.priL, c: C.pri, w: 3, op: c1(1 - v.cut * 2) });
        }
        // 7×7 的範圍
        const l = A - B * v.sh, green = Math.max(on(4), on(5) * c1(v.re - 3));
        g += h.rect(X0, Y0, D * K, D * K, { fill: C.okL, c: C.ok, w: 4, op: green });
        g += h.g(on(1, 6), h.line(X0 + l * K, Y0, X0 + l * K, Bt, { c: C.ink, dash: '8 6' }) + h.line(X0, Y0 + l * K, R, Y0 + l * K, { c: C.ink, dash: '8 6' }));
        const again = v.re >= 1, old = 1 - c1(v.re), keep = 1 - c1(v.wr * 2.5);
        g += h.g(keep * (again ? 1 : old), again ? sheets(X0, Y0, K, c1(v.re - 1), c1(v.re - 2), c1(v.re - 3)) : sheets(X0, Y0, K, v.s1, v.s2, v.fx));
        if (v.p > 2 && v.p < 3.01) g += h.rect(e, f, B * K, B * K, { c: C.no, w: 7, op: v.s2 * (0.6 + 0.4 * Math.cos(6 * Math.PI * v.s2)) });   // 蓋了兩層：閃一下
        // 邊長和塊裡的字
        g += h.g(c1(v.sh * 2 - 1) * on(1, 4), T(m1, Y0 - 11, '7', C.ok) + T(m2, Y0 - 11, '3', C.no) + T(X0 - 24, n1 + 9, '7', C.ok) + T(X0 - 24, n2 + 9, '3', C.no));
        g += h.g(on(1), T(R + 16, Y0 + A * K / 2 + 9, '10', C.pur, 1, 26, 'start') + T(X0 + A * K / 2, Bt + 32, '10', C.pur));
        g += T(R + 14, n1 + 9, '10×3＝30', C.no, on(2, 4), 26, 'start') + T(X0 + A * K / 2 - 20, Bt + 30, '10×3＝30', C.no, on(3, 4));
        g += T(m1, n1 + 12, '49', C.ok, on(4), 34) + T(m2, n2 + 10, '9', C.pri, on(4) * c1(v.fx * 2 - 1), 30);
        g += h.g(on(5), T(m1, Y0 - 11, 'a−b', C.ok) + T(m2, Y0 - 11, 'b', C.no) + T(X0 - 14, n1 + 9, 'a−b', C.ok, 1, 26, 'end') + T(X0 - 24, n2 + 9, 'b', C.no) + T(m1, n1 + 12, '(a−b)^{2}', C.ok, c1(v.re - 3), 30) + T(R + 14, n1 + 9, 'ab', C.no, c1(v.re - 1), 28, 'start') + T(X0 + A * K / 2 - 20, Bt + 25, 'ab', C.no, c1(v.re - 2), 28) + T(m2, n2 + 10, 'b^{2}', C.pri, c1(v.re * 2 - 7), 28));
        g += h.g(on(6), T(X0 + A * K / 2, Y0 - 11, '10', C.pur) + T(X0 - 26, Y0 + A * K / 2 + 9, '10', C.pur) + T(m1, n1 + 10, '7×7', C.ok, 1, 28) + T(m2 + 40, n2 + 24, '9', C.pri, 1, 30));
        g += h.g(on(7), T(X0 - 24, n1 + 9, '7', C.pur) + T(X0 - 24, n2 + 23, '3', C.blue) + T(m1, n2 + 24, '3×7', C.blue, 1, 28));
        g += h.g(on(7, 8), T(X0 + A * K / 2, Y0 - 11, '10', C.pur) + T(X0 + A * K / 2, n1 + 10, '10×7', C.pur, 1, 28));
        g += h.g(on(8), T(R + B * K / 2, Y0 - 11, '3', C.blue) + T(X0 - 24, n1 + 9, '7', C.pur) + T(R + B * K / 2, n1 + 9, '3×7', C.blue, 1, 24));
        s += h.g(c1(v.p * 2) * c1(1 - (v.p - 8) * 2.2), g);
      }
      if (v.two > 0.4) {   // 兩張小圖並排，各自再動一次
        const t = c1((v.two - 0.65) / 0.35), k = 15, x1 = 100, x2 = 396, y = 56, c = i => c1(t * 3 - i), n = y + D * k / 2 + 8;
        s += h.g(on(9), h.rect(x1, y, A * k, A * k, { fill: C.purL, c: C.pur, w: 3 }) + h.rect(x1, y, D * k, D * k, { fill: C.okL, c: C.ok, w: 3 }) + sheets(x1, y, k, c(0), c(1), c(2)) + ell(x2, y, k, 0, t)
          + T(x1 + D * k / 2, y - 14, 'x−3', C.ok, 1, 24) + T(x1 + (D + B / 2) * k, y - 14, '3', C.no, 1, 24) + T(x1 - 12, n, 'x−3', C.ok, 1, 24, 'end')
          + T(x2 + A * k / 2, y - 14, 'x', C.pur, 1, 24) + T(x2 + (A + B / 2) * k, y - 14, '3', C.blue, 1, 24) + T(x2 - 12, n, 'x−3', C.pur, 1, 24, 'end')
          + h.line(320, 246, 320, 402, { c: C.mute, dash: '7 7' })
          + T(160, 268, '(x−3)^{2}', C.ok, 1, 28) + T(160, 308, '＝x^{2}−3x−3x＋9', C.ink, 1, 24) + T(160, 348, '＝x^{2}−6x＋9', C.ink, 1, 28) + T(160, 392, '有中間項 −6x', C.no, 1, 26)
          + T(482, 268, '(x＋3)(x−3)', C.pur, 1, 28) + T(482, 308, '＝x^{2}−3x＋3x−9', C.ink, 1, 24) + T(482, 348, '＝x^{2}−9', C.ink, 1, 28) + T(482, 392, '中間抵消了', C.blue, 1, 26));
      }
      if (v.q > 0.4) {   // 52×48：右邊 2×48 那條轉到下面，變成 50×50 缺一個 2×2
        const t = c1((v.q - 0.8) / 0.2), k = K2, x = 200, y = 60, c = [x + P2 * k, y + P2 * k], w = P2 - Q2;
        s += h.g(on(10), h.rect(x, y, P2 * k, w * k, { fill: C.purL, c: C.pur, w: 2 }) + h.poly([[P2, 0], [P2 + Q2, 0], [P2 + Q2, w], [P2, w]].map(q => h.rot([x + q[0] * k, y + q[1] * k], c, -90 * t)), { fill: C.blue, c: C.blue, w: 1 })
          + h.rect(x + w * k, y + w * k, Q2 * k, Q2 * k, { fill: C.noL, c: C.no, w: 3, op: c1(t * 3 - 2) })
          + h.g(c1(1 - t * 2.5), T(x + 26 * k, y - 16, '50＋2', C.pur) + T(x - 14, y + 24 * k + 9, '50−2', C.pur, 1, 26, 'end'))
          + h.g(c1(t * 2.5 - 1.5), T(x + 25 * k, y - 16, '50', C.pur) + T(x - 14, y + 25 * k + 9, '50', C.pur, 1, 26, 'end') + h.arrow([x + 54 * k + 34, y + 49 * k], [x + 51 * k, y + 49 * k], { c: C.no }) + T(x + 54 * k + 42, y + 49 * k + 9, '缺 2×2＝4', C.no, 1, 26, 'start'))
          + T(320, 344, '52×48＝(50＋2)(50−2)', C.ink, 1, 28) + T(320, 392, '＝2500−4＝2496', C.ink, 1, 28));
      }
      // 圖下面的算式
      const y = 396;
      s += T(320, y, '10×10＝100', C.pur, on(1), 28) + T(320, y, '100−30', C.ink, on(2), 28) + T(320, y, '100−30−30＝40', C.ink, on(3), 28) + row(y, [['40', C.ink], ['＋9', C.pri], ['＝49＝7×7', C.ok]], on(4));
      s += h.g(on(5), row(366, [['(a−b)(a−b)＝a^{2}', C.ink], ['−ab', C.no, c1(v.re - 1)], ['−ab', C.no, c1(v.re - 2)], ['＋b^{2}', C.pri, c1(v.re - 3)]], 1, 24)) + row(409, [['(a−b)^{2}＝a^{2}', C.ink], ['−2ab', C.no], ['＋b^{2}', C.pri]], on(5));
      s += T(320, y, '10^{2}−3^{2}＝91，不是 49', C.no, on(6), 28) + T(320, y, '10^{2}−3^{2}＝10×7＋3×7', C.ink, on(7), 28);
      s += h.g(on(8), T(320, 304, '10^{2}−3^{2}＝(10＋3)(10−3)＝13×7＝91', C.ink, 1, 26) + T(320, 360, 'a^{2}−b^{2}＝(a＋b)(a−b)', C.pur, 1, 32));
      return s;
    },
    prac: [
      { q: '(x−5)^{2} 乘開是？', calc: { f: 'sq', b: 5 }, opts: ['x^{2}−25', 'x^{2}−10x−25', 'x^{2}−10x＋25', 'x^{2}−5x＋25'], ans: 2,
        why: '扣兩條 5x，再補回角落 25，是 x^{2}−10x＋25。x^{2}−25 是當成平方差；x^{2}−10x−25 多扣的沒補回來，還再減一次；x^{2}−5x＋25 只扣 1 條。' },
      { q: '用 (100−2)^{2} 算 98^{2}，答案是？', calc: { f: 'num', a: 100, b: 2 }, opts: ['9604', '9996', '9596', '9804'], ans: 0,
        why: '100^{2}−2×100×2＋2^{2}＝10000−400＋4＝9604。9996 是當成平方差；9596 最後該補回 4，卻又減 4；9804 只扣 1 條 200。' },
      { q: '用平方差算 103×97，答案是？', calc: { f: 'diff', a: 100, b: 3 }, opts: ['10009', '9991', '10000', '9409'], ans: 1,
        why: '(100＋3)(100−3)＝10000−9＝9991。10009 是把減寫成加；10000 是以為多 3、少 3 剛好抵消；9409 算成 97×97。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CB = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
