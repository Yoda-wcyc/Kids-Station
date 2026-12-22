/* anim/AW.js — 🎬 AW 負分數（七上 2-3）：−2 又 1/3 從 0 往左走 2、再往左走 1/3，是 −7/3 不是 −5/3；−3/4＋1/2 切成一樣大的格子再走；(−2/3)÷(−4/9) 先看符號、再看裡面有幾份。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const D = 3, PT = -7, WR = -5;                 // −7/3 是對的、−5/3 是錯法（分母都是 3）
  const A4 = -3, B4 = 2, R4 = -1;                // −3/4＋2/4＝−1/4
  const X0 = 172, U = 48, Y = 190;               // 1＝9 格、一格 48，左邊留給名字；數線的高度
  const S = {
    id: 'AW', title: '負分數：−2 又 1/3 在哪裡', icon: '📍', H: 400,
    key: { d: D, pt: PT, wr: WR, add: [A4, B4, R4], x0: X0, u: U, y: Y, ax: [60, 580, -3, 1], ax4: [60, 580, -1, 1] },
    // sc＝第幾個場景：1 數線切 3 格、2 數線切 4 格、3 符號、4 長條
    v0: { sc: 0, cut: 0, w1: 0, w2: 0, wr: 0, c7: 0, h1: 0, sg: 0, n9: 0, me: 0, sw: 0 },
    steps: [
      { t: '−2[[1/3]] 在數線的哪裡？先把每個 1 切成 3 格，一小格就是 [[1/3]]。', v: { sc: 1, cut: 1 }, ms: 1800 },
      { t: '從 0 往左走 2，再繼續往左走 [[1/3]]，就到了 −2[[1/3]]。', v: { w1: 1, w2: 1 }, ms: 2800, lin: ['w1', 'w2'] },
      { t: '常見的錯：走到 −2，又轉頭往右走 [[1/3]]。這樣停在 −[[5/3]]，比 −2 還大，不對。', v: { wr: 1 }, ms: 1600 },
      { t: '負號管整個 2[[1/3]]，整數和分數都是負的。往左一共走了 7 小格，就是 −[[7/3]]。', v: { wr: 0, c7: 7 }, ms: 3000, lin: ['c7'] },
      { t: '−[[3/4]]＋[[1/2]]：每 1 切成 4 格，[[1/2]] 就是 2 格。從 −[[3/4]] 往右走 2 格，到 −[[1/4]]。', v: { sc: 2, h1: 2 }, ms: 3200, lin: ['h1'] },
      { t: '再看除法 (−[[2/3]])÷(−[[4/9]])。先看符號：兩個負號，除出來是正的。', v: { sc: 3, sg: 1 }, ms: 2200 },
      { t: '符號定了，再算大小。通分，切成一樣大的格子：[[2/3]] 是 6 格，[[4/9]] 是 4 格。', v: { sc: 4, n9: 1 }, ms: 2200 },
      { t: '6 格裡面有幾個 4 格？放得下 1 份，再半份，所以 6÷4＝[[3/2]]。', v: { me: 1 }, ms: 2200 },
      { t: '[[2/3]]×9 算出 6 格，再÷4 看有幾份，合起來就是×[[9/4]]。所以除以 [[4/9]]＝乘倒數 [[9/4]]。', v: { sw: 1 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, sm = x => { x = c1(x); return x * x * (3 - 2 * x); }, late = x => c1(x * 6 - 5), off = x => c1(1 - x * 5), go = x => c1((x - 0.3) / 0.7);
      const on = n => c1((v.sc - n + 1) * 6 - 1) * c1(1 - (v.sc - n) * 6), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 28 }, o));
      const mark = (x, s, c, op) => h.g(op, h.line(x, Y + 12, x, Y + 40, { c, w: 2.5, dash: '5 5' }) + M(x, Y + 86, s, 28, { fill: c }));   // 點的名字寫在數線下面
      let s = '';

      if (on(1)) {
        const L = h.axis(60, 580, Y, -3, 1), q = Math.max(v.c7 / 7, 0), w1 = c1(v.w1 * 1.8), w2 = c1((v.w2 - 0.62) / 0.33), hop = off(q), cu = sm(go(v.cut)); let g = L.draw({ size: 26 });
        for (let i = -9; i <= 3; i++) if (i % D) g += h.line(L.x(i / D), Y - 13 * cu, L.x(i / D), Y + 13 * cu, { c: C.blue, w: 3, op: cu });
        g += h.g(late(v.cut) * off(v.w1), h.span(L.x(0), L.x(1 / D), Y - 24, '', { c: C.blue }) + M(L.x(1 / 6), Y - 62, '[[1/3]]', 28, { fill: C.blue }));
        g += h.g(hop, L.hop(0, -2 * w1, '', { ht: 58 }) + M(L.x(-1), 104, '2', 30, { fill: C.blue, op: late(w1) }) + L.hop(-2, h.lerp(-2, PT / D, w2), '', { ht: 40 }) + M(L.x(-13 / 6), 104, '[[1/3]]', 26, { fill: C.blue, op: late(w2) }));
        g += h.g(hop, L.hop(-2, h.lerp(-2, WR / D, sm(v.wr)), '', { ht: 40, c: C.no, op: c1(v.wr * 5) }) + M(L.x(-11 / 6), 104, '[[1/3]]', 26, { fill: C.no, op: late(v.wr) }));
        for (let j = 0; j < 7; j++) { const o = c1((v.c7 - 1 - j * 0.85) * 3); g += h.rect(L.x(-(j + 1) / D) + 1, 116, L.x(1 / D) - L.x(0) - 2, 46, { fill: C.priL, c: C.pri, rx: 4, op: o }) + h.text(L.x(-(j + 0.5) / D), 148, j + 1, { size: 26, op: o }); }
        g += L.dot(0, '', { c: C.ink, r: 7, op: v.w1 > 0.01 ? 1 : 0 }) + L.dot(PT / D, '', { op: late(w2) }) + mark(L.x(PT / D), '−2[[1/3]]', C.pri, late(w2)) + L.dot(WR / D, '', { c: C.no, op: late(v.wr) }) + mark(L.x(WR / D), '−[[5/3]]', C.no, late(v.wr));
        g += M(320, 368, '1 切成 3 格，一格是 [[1/3]]', 28, { op: late(v.cut) * off(v.w1) }) + M(320, 368, '往左 2，再往左 [[1/3]]', 28, { op: late(w2) * off(v.wr) * hop }) + M(320, 368, '✗ −2＋[[1/3]]＝−[[5/3]]，走錯方向', 28, { fill: C.no, op: late(v.wr) }) + M(320, 368, '−2[[1/3]]＝−(2＋[[1/3]])＝−[[7/3]]', 30, { op: late(q) });
        s += h.g(on(1), g);
      }

      if (on(2)) {
        const L = h.axis(60, 580, Y, -1, 1), t = v.h1, a = A4 / 4, k1 = sm((t - 0.7) / 0.5), k2 = sm((t - 1.35) / 0.5); let g = L.draw({ step: 0.25, lab: 4, size: 26 });
        g += L.hop(a, h.lerp(a, a + 0.25, k1), '', { ht: 36, c: C.ok }) + L.hop(a + 0.25, h.lerp(a + 0.25, a + 0.5, k2), '', { ht: 36, c: C.ok }) + M(L.x(a + 0.25), 106, '[[1/2]]＝[[2/4]]', 28, { fill: C.ok, op: k2 });
        g += L.dot(a, '', { c: C.blue }) + mark(L.x(a), '−[[3/4]]', C.blue, 1) + L.dot(R4 / 4, '', { op: late(k2) }) + mark(L.x(R4 / 4), '−[[1/4]]', C.pri, late(k2));
        s += h.g(on(2), g + M(320, 368, '−[[3/4]]＋[[1/2]]', 30, { op: off(k2) }) + M(320, 368, '−[[3/4]]＋[[2/4]]＝−[[1/4]]', 30, { op: late(k2) }));
      }

      const E1 = '(−[[2/3]])', E = E1 + '÷(−[[4/9]])';
      if (on(3)) {   // 兩個負號碰在一起，變成正的
        const z = 36, x0 = 320 - h.mathW(E, z) / 2, mx = p => x0 + h.mathW(p + '(', z) + h.mathW('−', z) / 2, t = sm((v.sg - 0.35) / 0.4), done = t > 0.995; let g = M(320, 66, E, z);
        const sign = (x, y, c, plus) => h.circ(x, y, 22, { fill: C[c + 'L'], c: C[c], w: 3 }) + h.line(x - 10, y, x + 10, y, { c: C[c], w: 5 }) + (plus ? h.line(x, y - 10, x, y + 10, { c: C[c], w: 5 }) : '');
        g += done ? sign(320, 200, 'ok', 1) : [mx(''), mx(E1 + '÷')].map(x => sign(h.lerp(x, 320, t), h.lerp(128, 200, t), 'no')).join('');
        s += h.g(on(3), g + h.g(late(v.sg), h.text(320, 266, '負的÷負的＝正的', { size: 30, fill: C.ok }) + M(320, 338, '＝[[2/3]]÷[[4/9]]', 34)));
      }

      if (on(4)) {
        const px = n => X0 + n * U, ya = 90, yb = 176, H = 70, n9 = sm(go(v.n9)), me = sm(go(v.me)); let g = M(320, 56, E + '＝[[2/3]]÷[[4/9]]', 28);
        g += h.rect(X0, ya, 9 * U, H, { c: C.mute, dash: '7 6' }) + h.rect(X0, ya, 6 * U, H, { fill: C.blueL, c: C.blue, w: 3 });
        g += h.rect(X0, yb, 9 * U, H, { c: C.mute, dash: '7 6', op: 1 - me });
        [0, yb - ya].forEach((dy, r) => { for (let i = 1; i < (r ? 4 : 6); i++) g += h.line(px(i), ya + dy, px(i), ya + dy + H * (!r && i === 3 ? 1 : n9), { c: r ? C.pri : C.blue, w: !r && i === 3 ? 3 : 2, op: !r && i === 3 ? 1 : n9 }); });
        const cell = (x, k, half) => { let q = ''; if (half) q += h.rect(x + 2 * U, yb, 2 * U, H, { fill: C.paper, c: C.mute, dash: '7 6' }); q += h.rect(x, yb, (half ? 2 : 4) * U, H, { fill: half ? C.purL : C.priL, c: half ? C.pur : C.pri, w: 3 }); for (let i = 1; i < (half ? 2 : 4); i++) q += h.line(x + i * U, yb, x + i * U, yb + H, { c: half ? C.pur : C.pri, w: 2, op: k }); return q; };
        if (me > 0.01) g += cell(h.lerp(px(0), px(4), me), 1, 1);
        g += cell(px(0), n9);
        g += M(90, ya + 46, '[[2/3]]', 28, { fill: C.blue, op: off(v.n9) }) + M(90, ya + 46, '[[2/3]]＝[[6/9]]', 28, { fill: C.blue, op: late(v.n9) }) + M(90, yb + 46, '[[4/9]]', 28, { fill: C.pri });
        g += h.g(late(v.me), h.line(px(6), ya + H, px(6), yb + H + 12, { c: C.blue, w: 3, dash: '6 5' }) + h.span(px(0), px(4), yb + H + 8, '', { down: 1, c: C.pri }) + h.span(px(4), px(6), yb + H + 8, '', { down: 1, c: C.pur }) + h.text(px(2), yb + H + 38, '1 份', { size: 26, fill: C.pri }) + h.text(px(5), yb + H + 38, '半份', { size: 26, fill: C.pur }));
        // 下面的算式；最後 4 和 9 上下對調
        const yc = 358, z = 32, sw = sm(go(v.sw)), gap = 14 * Math.sin(Math.PI * sw), dg = (a, t) => h.text(292 + 27 * Math.sin((a + 180 * sw) * Math.PI / 180), yc - 11 - 21 * Math.cos((a + 180 * sw) * Math.PI / 180) + z * 0.36, t, { size: z });
        g += M(320, yc, '[[6/9]]÷[[4/9]]', z, { op: late(v.n9) * off(v.me) }) + M(320, yc, '6÷4＝[[6/4]]＝[[3/2]]', z, { op: late(v.me) * off(v.sw) });
        g += h.g(c1(v.sw * 5 - 1), M(222 - gap, yc, '[[2/3]]', z) + h.text(256 - gap, yc, '÷', { size: z, op: c1(1 - sw * 2) }) + h.text(256 - gap, yc, '×', { size: z, op: c1(sw * 2 - 1) }) + dg(0, '4') + dg(180, '9') + h.line(279, yc - 11, 305, yc - 11, { w: 2.5 }) + M(312, yc, '＝[[18/12]]＝[[3/2]]', z, { anchor: 'start', op: late(v.sw) }));
        s += h.g(on(4), g);
      }
      return s;
    },
    prac: [
      { q: '−1[[2/5]] 寫成假分數是多少？', calc: { f: 'mix', w: 1, n: 2, d: 5 }, fields: [{ t: 'frac', neg: 1 }], ans: ['−7/5'],
        why: '−1[[2/5]]＝−(1＋[[2/5]])＝−[[7/5]]。寫 −[[3/5]] 是算成 −1＋[[2/5]]，走到 −1 又往右走，方向錯了。' },
      { q: '−[[5/6]]＋[[1/3]] 等於多少？', calc: { f: 'add', a: [-5, 6], b: [1, 3] }, opts: ['−[[4/9]]', '−[[7/6]]', '[[1/2]]', '−[[1/2]]'], ans: 3,
        why: '[[1/3]]＝[[2/6]]，從 −[[5/6]] 往右走 2 格，到 −[[3/6]]＝−[[1/2]]。−[[4/9]] 是分子加分子、分母加分母；−[[7/6]] 是往左走了；[[1/2]] 是忘了負號。' },
      { q: '(−[[3/4]])÷[[9/8]] 等於多少？', calc: { f: 'div', a: [-3, 4], b: [9, 8] }, opts: ['[[2/3]]', '−[[2/3]]', '−[[27/32]]', '−[[3/2]]'], ans: 1,
        why: '只有一個負號，答案是負的。[[3/4]]×[[8/9]]＝[[2/3]]，所以是 −[[2/3]]。[[2/3]] 漏了負號；−[[27/32]] 沒有乘倒數；−[[3/2]] 倒錯了，把前面的數倒過來。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AW = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
