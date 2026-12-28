/* anim/BK.js — 🎬 BK 除以負數為什麼要轉向（七下 4-2）：−3x＋2＜11 不除負數，用代數磚兩邊同減、同加、平分 → −3＜x，也就是 x＞−3；跟「÷(−3) 要轉向」一樣；沒轉向的 x＜−3 代 −4 就露餡；買書袋子應用。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：整組不等式在數線上走；代數磚放大、兩盤同時做一樣的事；算式和磚同色。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A0 = [2, 5], ADD = 3, SUB = 4;                          // 第 1 步：2＜5，兩邊＋3、−4
  const Q = { a: -3, b: 2, c: 11 }, BADX = -4, OKX = 0;          // −3x＋2＜11；代進去試的兩個數
  const BUY = { each: 35, bag: 20, max: 200, n: 5 }, X0 = 40, PX = 2.4;   // 買書：1 元畫幾點
  const U = 40, XL = 84;   // 代數磚：1 的邊長、x 的長
  const AX1 = [50, 590, 290, -1, 9], AX7 = [50, 590, 300, -8, 2];
  const S = {
    id: 'BK', title: '不等式：除以負數為什麼要轉向', icon: '↔️', H: 384, look: 2,
    key: { a0: A0, add: ADD, sub: SUB, q: Q, badx: BADX, okx: OKX, buy: BUY, x0: X0, px: PX, u: U, xl: XL, ax1: AX1, ax7: AX7 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '2＜5，兩邊都加 3，變 5＜8；兩邊再都減 4，變 1＜4。一起走，誰在右邊都不會變。', v: { p: 1 }, ms: 5000, lin: ['p'] },
      { t: '解 −3x＋2＜11，就是找出哪些 x 會對。兩邊都減 2，變成 −3x＜9。', v: { p: 2 }, ms: 4400, lin: ['p'] },
      { t: '先不要除以負數。兩邊都加 3x，左邊抵銷剩 0，變成 0＜9＋3x。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '兩邊都減 9。左邊 0−9＝−9，右邊剩下 3x，變成 −9＜3x。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '兩邊都除以 3，就是平分成 3 份，每份是 −3＜x。x 比較大，也就是 x＞−3。', v: { p: 5 }, ms: 4200, lin: ['p'] },
      { t: '回頭看 −3x＜9。如果直接除以 −3，＜ 要轉成 ＞，才會跟剛剛算的 x＞−3 一樣。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '沒轉向，寫成 x＜−3 呢？拿 −4 代進去：−3×(−4)＋2＝12＋2＝14，沒有小於 11，錯了。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '每本 35 元，袋子 20 元，不超過 200 元：35x＋20≤200，x≤5.14…，所以最多買 5 本。', v: { p: 8 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, n = Math.max(1, Math.ceil(p - 1e-9)), q = p - n + 1;   // 第 n 步，做到 q（0～1）
      const on = (a, b) => c1((q - a) / (b - a)), E = (a, b) => { const t = on(a, b); return t * t * (3 - 2 * t); };
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.math(0, size * 0.36, s, { size, fill }));
      // 算式跟磚同色：x 藍、常數橘、負的紅
      const eq = (x, y, s, size) => { const T = s.match(/−?\d*x|−?\d+|[^\dx−]+/g); let a = x - (h.mathW(s, size) + 3 * (T.length - 1)) / 2; return T.map(t => { const g = h.math(a, y, t, { size, anchor: 'start', fill: t[0] === '−' ? C.no : /x/.test(t) ? C.blue : /\d/.test(t) ? C.pri : C.ink }); a += h.mathW(t, size) + 3; return g; }).join(''); };
      const pill = (k, s, w, c) => h.pop(320, 345, k, h.rect(-w / 2, -31, w, 62, { fill: C[c + 'L'], c: C.ink, w: 4, rx: 16 }) + h.math(0, 14, s, { size: 40 }));
      const trays = () => h.rect(6, 80, 288, 226, { fill: C.paper, c: C.ink, w: 4, rx: 16 }) + h.rect(346, 80, 288, 226, { fill: C.paper, c: C.ink, w: 4, rx: 16 });
      let s = h.band(0, C.purL);

      // ---- 1：2＜5 整組在數線上走 ----
      if (n === 1) {
        const L = h.axis(...AX1), m1 = E(0.12, 0.28), m2 = E(0.62, 0.8), d = ADD * m1 - SUB * m2, two = q >= 0.56, base = two ? ADD : 0, k = q < 0.12 ? on(-0.03, 0.05) : q < 0.62 ? on(0.28, 0.33) : on(0.8, 0.86);
        s += L.draw({ size: 32 }) + pop(320, 32, two ? on(0.56, 0.62) : on(0.05, 0.12), two ? '兩邊都減 4' : '兩邊都加 3', 46);
        A0.forEach((a, i) => {
          const x = L.x(a + d), c = i ? 'pri' : 'blue', y = i ? 118 : 146;
          s += h.arrow([L.x(a + base), y], [x, y], { c: C[c], w: 8, s: 22 }) + h.line(x, 236, x, 290, { c: C[c], w: 6 }) + h.circ(x, 290, 11, { fill: C[c] }) + h.rect(x - 36, 170, 72, 68, { fill: C[c + 'L'], c: C.ink, w: 4, rx: 14 }) + pop(x, 204, k, String(a + Math.round(d)), 50, C[c]);
        });
        s += h.math(L.x((A0[0] + A0[1]) / 2 + d), 226, '＜', { size: 62 });
        // 走過的兩組淡淡留在上面
        s += h.math(L.x(3.5), 98, '2＜5', { size: 38, op: 0.65 * on(0.14, 0.2) }) + h.math(L.x(6.5), 98, '5＜8', { size: 38, op: 0.65 * on(0.6, 0.66) });
      }

      // ---- 2～5：代數磚。先放大 1.2 倍再擺，左盤 x＜320、右盤 x＞320 ----
      if (n > 1 && n < 6) {
        const T = (x, y, k, neg, op) => h.tile(x, y, k, { u: U, xl: XL, neg, op }), Y = r => 2 + 44 * r, R3 = [0, 1, 2], dy = n < 3 ? 88 : n > 3 ? 114 : h.lerp(88, 114, E(0, 0.09)), less = r => dy + 1.2 * (Y(r) + 20) + 18;   // 剩三排就移到盤子正中間
        const come = i => n === 2 ? on(0.01 + i * 0.016, 0.06 + i * 0.016) : 1, take = n === 2 ? E(0.7, 0.84) : 1;
        let g = '';
        // 2：最下面一排，兩邊各拿走兩個 1
        if (n === 2) [0, 1].forEach(i => { g += T(66 + 44 * i, Y(3) + 26 * take, '1', 0, Math.min(come(i + 3), 1 - take)) + T(350 + 44 * i, Y(3) + 26 * take, '1', 0, Math.min(come(i + 9), 1 - take)); });
        R3.forEach(r => {
          // 3：兩邊各放一個 x；左邊的 x 和 −x 靠在一起抵銷
          const add = n === 3 ? E(0.1 + r * 0.07, 0.18 + r * 0.07) : n > 3 ? 1 : 0, gone = n === 3 ? E(0.5 + r * 0.11, 0.62 + r * 0.11) : n > 3 ? 1 : 0;
          // 4：右邊拿走一排 1，左邊同時多一排 −1。5：分成 3 份，只留中間那份
          const sub = n === 4 ? E(0.16 + r * 0.13, 0.27 + r * 0.13) : n > 4 ? 1 : 0, off = n === 4 ? E(0.42 - r * 0.13, 0.53 - r * 0.13) : sub, keep = n === 5 && r !== 1 ? 1 - on(0.52, 0.62) : 1, sl = n === 4 ? E(0.6, 0.76) : n > 4 ? 1 : 0;
          g += T(66 + 44 * gone, Y(r), 'x', 1, Math.min(come(r), 1 - gone)) + T(154 - 44 * gone, Y(r) - 24 * (1 - add), 'x', 0, Math.min(add, 1 - gone)) + T(h.lerp(490, 420, sl), Y(r) - 24 * (1 - add), 'x', 0, Math.min(add, keep));
          R3.forEach(c => { g += T(350 + 44 * c, Y(r) + 24 * off, '1', 0, Math.min(come(r * 3 + c), 1 - off)) + T(112 + 44 * c, Y(r) - 24 * (1 - sub), '1', 1, Math.min(sub, keep)); });
          if (n === 5) g += h.rect(64, Y(r) - 1, 512, 42, { c: C.pur, w: 4, dash: '10 7', rx: 8, op: Math.min(on(0.02 + r * 0.15, 0.1 + r * 0.15), keep) });
        });
        s += trays() + h.g(1, g, `translate(-64 ${dy.toFixed(1)}) scale(1.2)`);
        R3.forEach(r => { s += h.math(320, less(r), '＜', { size: 48, op: r === 1 ? 1 : n === 5 ? Math.min(on(0.02 + r * 0.15, 0.1 + r * 0.15), 1 - on(0.52, 0.62)) : 0 }); });
        s += pop(150, less(1) - 18, n === 3 ? on(0.86, 0.92) : n === 4 ? 1 - on(0.1, 0.16) : 0, '0', 70);
        s += pill(n === 2 ? on(0.46, 0.54) : on(-0.04, 0.06), ['兩邊都減 2', '兩邊都加 3x', '兩邊都減 9', '平分成 3 份'][n - 2], 300, 'pri');
        // 算式：做之前 → 正在做 → 做完
        const E3 = [['−3x＋2＜11', 0.58, '−3x＋2−2＜11−2', 0.84, '−3x＜9'], ['−3x＜9', 0.24, '−3x＋3x＜9＋3x', 0.88, '0＜9＋3x'], ['0＜9＋3x', 0.12, '0−9＜9＋3x−9', 0.78, '−9＜3x'], ['−9＜3x', 0.62, '', 0.62, '−3＜x，也就是 x＞−3']][n - 2];
        s += eq(320, 56, q < E3[1] ? E3[0] : q < E3[3] ? E3[2] : E3[4], 46);
      }

      // ---- 6：直接 ÷(−3)，＜ 轉半圈 ----
      if (n === 6) {
        const r = E(0.66, 0.8), dn = on(0.24, 0.42), k = on(0.46, 0.54), k2 = on(0.8, 0.87), cy = 268;
        s += trays() + eq(320, 56, '剛剛算的 x＞−3', 42) + h.math(150, 142, '−3x', { size: 58, fill: C.no }) + h.math(320, 140, '＜', { size: 50 }) + h.math(490, 142, '9', { size: 58, fill: C.pri });
        [150, 490].forEach(x => { s += h.arrow([x, 158], [x, 158 + 70 * dn], { c: C.pur, w: 8, s: 22 }) + pop(x + 78, 190, on(0.08, 0.18), '÷(−3)', 38, C.pur); });
        s += pop(150, 266, k2, 'x', 58, C.blue) + pop(490, 266, k2, '−3', 58, C.no) + h.g(k, h.path(`M337 ${cy - 22}L303 ${cy}L337 ${cy + 22}`, { c: r < 1 ? C.no : C.ok, w: 10 }), `rotate(${Math.round(180 * r)} 320 ${cy})`);
        s += pill(on(0.9, 1), '兩種算法都是 x＞−3', 440, 'ok');
      }

      // ---- 7：代進去試。左半是 x＜−3，右半是 x＞−3 ----
      if (n === 7) {
        const L = h.axis(...AX7), X = L.x(-3), z = on(0.02, 0.16), z2 = on(0.7, 0.78);
        const ray = (e, k, c) => h.arrow([X, L.y], [h.lerp(X, e, k), L.y], { c, w: 12, s: 26 }) + h.circ(X, L.y, 14, { fill: C.paper, c, w: 6 });
        s += h.rect(X - 306 * z, 10, 306 * z, 290, { fill: C.noL }) + h.rect(X, 10, 306 * z2, 290, { fill: C.okL }) + L.draw({ size: 32 }) + (z2 > 0 ? ray(612, z2, C.ok) : '') + ray(28, z, C.no);
        s += pop(180, 46, on(-0.06, 0.08), 'x＜−3', 50) + pop(70, 46, on(0.62, 0.7), '✗', 54, C.no) + L.dot(BADX, '', { c: C.no, r: 11, op: on(0.18, 0.22) }) + pop(166, 112, on(0.18, 0.28), '代 x＝−4', 40, C.blue);
        s += q < 0.46 ? pop(166, 172, on(0.3, 0.38), '−3×(−4)＝12', 38) : pop(166, 172, on(0.44, 0.52), '−3×(−4)＋2＝14', 34);
        s += pop(166, 232, on(0.55, 0.64), '14 沒有小於 11', 38, C.no);
        s += pop(500, 46, on(0.7, 0.78), 'x＞−3', 50) + L.dot(OKX, '', { c: C.ok, r: 11, op: on(0.76, 0.8) }) + pop(474, 112, on(0.76, 0.82), '代 x＝0', 40, C.blue) + pop(474, 172, on(0.82, 0.88), '−3×0＋2＝2', 38) + pop(474, 232, on(0.88, 0.94), '2 小於 11', 38, C.ok) + pop(390, 46, on(0.92, 1), '✓', 54, C.ok);
      }

      // ---- 8：買書。袋子先放，一本一本排，第 6 本超過 200 元 ----
      if (n === 8) {
        const X = m => X0 + m * PX, y = 130, H = 64, lim = X(BUY.max), W = BUY.each * PX;
        s += eq(250, 54, '35x＋20≤200', 48) + h.rect(X0, y, BUY.bag * PX, H, { fill: C.priL, c: C.ink, w: 4, rx: 4 }) + h.path(`M${X0 + 12} ${y}Q${X0 + 24} ${y - 30} ${X0 + 36} ${y}`, { c: C.ink, w: 4 }) + h.text(X0 + 24, y + 44, '20', { size: 34, fill: C.pri }) + h.text(X0 + 14, 240, '袋子', { size: 34, fill: C.pri }) + h.line(20, y + H + 4, 620, y + H + 4, { w: 5 });
        for (let i = 0; i <= BUY.n; i++) { const a = i < BUY.n ? 0.14 + i * 0.075 : 0.56, k = E(a, a + 0.07), x = X(BUY.bag + i * BUY.each), c = i < BUY.n ? 'blue' : 'no'; s += h.g(on(a, a + 0.03), h.rect(x, y - 40 * (1 - k), W, H, { fill: C[c + 'L'], c: C.ink, w: 4, rx: 4 }) + h.line(x + 12, y - 40 * (1 - k) + 4, x + 12, y - 40 * (1 - k) + H - 4, { c: C[c], w: 6 }) + h.text(x + W / 2 + 5, y - 40 * (1 - k) + 44, '35', { size: 36, fill: C[c] })); }
        s += h.line(lim, 88, lim, 212, { c: C.no, w: 7 }) + h.text(lim + 14, 78, '200 元', { size: 36, fill: C.no });
        s += h.span(X(BUY.bag), X(BUY.bag + BUY.n * BUY.each), 212, '5 本', { down: 1, size: 38, c: C.blue, op: on(0.5, 0.55) });
        s += h.g(on(0.7, 0.76), eq(320, 306, '35x≤180，x≤5.14…', 42)) + pop(158, 352, on(0.8, 0.88), '5 本：195 元 ✓', 36, C.ok) + pop(474, 352, on(0.9, 0.98), '6 本：230 元，超過', 34, C.no);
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
