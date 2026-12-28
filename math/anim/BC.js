/* anim/BC.js — 🎬 BC 加減消去（七下 1-2）：兩張收據上下對齊，果汁一樣多就相減消掉；不一樣多，先把整張買 2 次再減。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：兩張收據上下對齊，果汁、麵包各佔自己的直行；一樣的一起消掉，剩下的掉到橫線下面。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  // 每張收據 [果汁幾瓶, 麵包幾個, 幾元]。第二題把 10 元那張放上面，乘 2 以後就是「上減下」
  const ONE = [[2, 3, 17], [2, 1, 11]], TWO = [[1, 2, 10], [2, 3, 17]], ANS = [4, 3], WRONG = [-2, 7];
  const JX = [112, 166], BX = [243, 301, 359, 417], BX1 = [330, 272, 388], RY = [6, 126], TOP = [RY[0] + 34, RY[1] + 34, 290], BASE = [RY[0] + 104, RY[1] + 104, 368], COL = [139, 222, 330, 458, 545];   // 果汁、麵包的直行（BX1＝第一題，1 個麵包的放中間），兩張收據、每一排的圖和字的高度；式子的直行跟圖對齊
  const S = {
    id: 'BC', title: '加減消去：先湊成一樣多', icon: '🧃', H: 384, look: 2,
    key: { one: ONE, two: TWO, ans: ANS, wrong: WRONG, col: [92, 170, 289, 440, 536], ry: [12, 92], jx: [44, 98], bx: [184, 238, 292, 346] },
    geo: { jx: JX, bx: BX, bx1: BX1, ry: RY, col: COL, top: TOP, base: BASE },   // 圖的位置（test 用）
    v0: { s: 0 },   // s＝演到第幾步
    steps: [
      { t: '一瓶果汁 x 元、一個麵包 y 元。兩張收據，一張 17 元、一張 11 元。', v: { s: 1 }, ms: 3400, lin: ['s'] },
      { t: '寫成式子，上下對齊：果汁對果汁、麵包對麵包。兩張都有 2 瓶果汁，一樣多。', v: { s: 2 }, ms: 2800, lin: ['s'] },
      { t: '第一張減掉第二張。一樣的果汁不見了，只剩 2 個麵包 6 元，所以 y＝3。', v: { s: 3 }, ms: 5000, lin: ['s'] },
      { t: '把 y＝3 放回第二張：2x＋3＝11，2x＝8，所以 x＝4。這叫做加減消去法。', v: { s: 4 }, ms: 5000, lin: ['s'] },
      { t: '換一題：10 元那張只有 1 瓶果汁，另一張有 2 瓶。果汁不一樣多，直接減不會消失。', v: { s: 5 }, ms: 3200, lin: ['s'] },
      { t: '那就把 10 元那張整張買 2 次。果汁、麵包、錢全部乘 2，變成 2x＋4y＝20。', v: { s: 6 }, ms: 4200, lin: ['s'] },
      { t: '小心，只把果汁乘 2，錢還寫 10，等於多拿一瓶不用錢。算出 y＝7、x＝−2，價錢變負的。', v: { s: 7 }, ms: 4600, lin: ['s'] },
      { t: '整張都乘 2 才對。現在果汁一樣多，相減剩 1 個麵包：20−17＝3，y＝3。', v: { s: 8 }, ms: 5000, lin: ['s'] },
      { t: '把 y＝3 放回去，x＋6＝10，x＝4。再檢查兩張收據，10 元和 17 元都對。', v: { s: 9 }, ms: 5000, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, on = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1), out = i => 1 - on(P(i), 0, 0.035);   // P(i)＝第 i 步演到哪裡；out(i)＝第 i 步一開始就收掉
      const X = C.blue, Y = C.pri, pop = (x, y, p, s, z, fill) => h.pop(x, y, p, h.math(0, 0, s, { size: z || 40, fill }));   // 果汁 x 藍、麵包 y 橘
      const sw = (x, y, p, a, b, fill, f2) => p < 0.5 ? h.g(1 - 2 * p, h.math(x, y, a, { size: 40, fill })) : pop(x, y, on(p, 0.5, 1), b, 40, f2 || fill);   // 字 a 收掉、字 b 彈出來
      const D = { x: ['M-20 27V-6Q-20 -14 -9 -17V-27H9V-17Q20 -14 20 -6V27Z', C.blueL, X, 18], y: ['M-22 22Q-27 22 -27 8Q-27 -20 0 -20Q27 -20 27 8Q27 22 22 22Z', C.priL, Y, 13] };
      // 一瓶果汁或一個麵包；p 大小、lab 上面的字、hot 粗框顏色
      const item = (k, x, y, p = 1, lab = k, hot) => p > 0.01 ? h.g(1, h.path(D[k][0], { fill: D[k][1], c: hot || C.ink, w: hot ? 6 : 3 }) + h.text(0, D[k][3], lab, { size: 34, fill: D[k][2] }), `translate(${x.toFixed(1)} ${y})` + (p < 1 ? ` scale(${h.back(p).toFixed(3)})` : '')) : '';
      const ghost = (k, x, y, op, c) => h.path(D[k][0], { c: c || C.mute, w: 3, dash: '6 6', op }).replace('<path', `<path transform="translate(${x} ${y})"`);
      const paper = i => h.rect(60, RY[i], 568, 114, { fill: C.paper, c: C.ink, w: 3, rx: 12 }), top = i => TOP[i], base = i => BASE[i];
      const sign = (y, p, e = p) => pop(COL[1], y, p, '＋') + pop(COL[3], y, e, '＝'), box = (x, p, s, k) => h.pop(x, 312, p, h.rect(-78, -42, 156, 76, { fill: C[k + 'L'], c: C[k], w: 5, rx: 16 }) + h.math(0, 14, s, { size: 48 }));
      const rule = p => h.g(on(p, 0, 0.5), h.line(60, 250, 60 + 568 * E(p), 250, { w: 5 }) + h.math(30, 192, '−', { size: 48 }));
      const frame = (x, w, p, c) => h.rect(x - w / 2, RY[0] + 3, w, 228, { c: c || C.ok, w: 6, rx: 14, op: p });
      const p1 = P(1), p2 = P(2), p3 = P(3), p4 = P(4), p5 = P(5), p6 = P(6), p7 = P(7), p8 = P(8), p9 = P(9);
      let s = h.band(-20, C.purL);

      if (p5 < 0.06) {   // ---- 第一題：果汁一樣多 ----
        const [a, b] = ONE, back = on(p4, 0, 0.1), cj = on(p3, 0.12, 0.26) * (1 - back), cb = on(p3, 0.3, 0.42) * (1 - back), y3 = on(p4, 0.12, 0.28); let g = '';
        ONE.forEach((r, i) => {
          let q = paper(i); const off = i ? 0.25 : 0;
          for (let j = 0; j < r[0]; j++) q += ghost('x', JX[j], top(i), cj) + item('x', JX[j], top(i), on(p1, off + j * 0.05, off + 0.12 + j * 0.05) * (1 - cj));
          for (let j = 0; j < r[1]; j++) q += (j < b[1] ? ghost('y', BX1[j], top(i), cb) : '') + item('y', BX1[j], top(i), on(p1, off + 0.1 + j * 0.05, off + 0.22 + j * 0.05) * (j < b[1] ? 1 - cb : 1), i && y3 > 0.5 ? ANS[1] : 'y');
          const t = 0.06 + i * 0.26;
          q += h.g(1 - 0.45 * cj, pop(COL[0], base(i), on(p2, t, t + 0.12), '2x', 40, X)) + sign(base(i), on(p2, t + 0.05, t + 0.17), on(p2, t + 0.12, t + 0.24)) + h.g(i ? 1 - 0.45 * cb : 1, i && p4 > 0 ? sw(COL[2], base(i), y3, 'y', ANS[1], Y) : pop(COL[2], base(i), on(p2, t + 0.08, t + 0.2), i ? 'y' : '3y', 40, Y));
          q += pop(COL[4], base(i), on(p1, off + 0.25, off + 0.37), r[2]) + h.g(1 - on(p2, 0, 0.08), pop(COL[4] + 50, base(i), on(p1, off + 0.25, off + 0.37), '元', 34));
          g += h.g(i ? 1 : 1 - 0.45 * back, q);
        });
        g += frame(COL[0], 122, on(p2, 0.68, 0.8) * (1 - on(p3, 0.26, 0.34)));
        g += h.g(out(2), item('x', 150, 306, on(p1, 0.62, 0.74)) + pop(232, 322, on(p1, 0.68, 0.8), 'x 元', 46, X) + item('y', 400, 306, on(p1, 0.76, 0.88)) + pop(484, 322, on(p1, 0.82, 0.94), 'y 元', 46, Y)) + h.g(out(3), pop(320, 322, on(p2, 0.76, 0.9), '果汁一樣多', 46, C.ok));
        g += h.g(out(4), rule(on(p3, 0.02, 0.12)) + item('y', 301, TOP[2], on(p3, 0.46, 0.56)) + item('y', 359, TOP[2], on(p3, 0.5, 0.6)) + pop(COL[2], BASE[2], on(p3, 0.54, 0.62), '2y', 40, Y) + pop(COL[3], BASE[2], on(p3, 0.54, 0.62), '＝') + h.g(1 - on(p3, 0.68, 0.72), pop(COL[4], BASE[2], on(p3, 0.42, 0.52), '17−11', 36)) + pop(COL[4], BASE[2], on(p3, 0.72, 0.8), a[2] - b[2]) + box(COL[0], on(p3, 0.88, 1), 'y＝' + ANS[1], 'pri'));
        g += h.g(out(5), JX.map((x, j) => item('x', x, TOP[2], on(p4, 0.32 + j * 0.04, 0.42 + j * 0.04), p4 > 0.86 ? ANS[0] : 'x')).join('') + h.g(1 - on(p4, 0.8, 0.84), pop(COL[0], BASE[2], on(p4, 0.38, 0.48), '2x', 40, X) + pop(COL[3], BASE[2], on(p4, 0.38, 0.48), '＝') + h.g(1 - on(p4, 0.52, 0.55), pop(COL[4], BASE[2], on(p4, 0.28, 0.38), '11−3', 36)) + pop(COL[4], BASE[2], on(p4, 0.55, 0.62), b[2] - ANS[1]))) + box(300, on(p4, 0.85, 0.97), 'x＝' + ANS[0], 'blue');
        s += h.g(out(5), g);
      }

      if (p5 > 0.03) {   // ---- 第二題：先湊成一樣多 ----
        const [a, b] = TWO, un = 1 - on(p9, 0, 0.08), again = on(p8, 0.02, 0.12) * un;
        const dj = on(p6, 0.06, 0.24) * un, db = on(p6, 0.32, 0.52) * (1 - on(p7, 0, 0.1)) + again, dp = on(p6, 0.6, 0.72) * (1 - on(p7, 0, 0.1)) + again, bad = on(p7, 0.02, 0.12) * out(8);
        const cj = on(p8, 0.22, 0.34) * un, cb = on(p8, 0.38, 0.5) * un, six = on(p9, 0.08, 0.22), eqs = Math.min(1 - on(p6, 0.02, 0.06) + on(p6, 0.74, 0.8), p7 > 0 ? on(p7, 0.12, 0.18) : 1, p8 > 0 ? on(p8, 0.13, 0.19) : 1, p9 > 0 ? on(p9, 0.09, 0.15) : 1), chk = i => on(p9, 0.52 + i * 0.2, 0.64 + i * 0.2), num = i => i ? chk(1) > 0.5 : chk(0) > 0.5, X2 = C.pur; let g = '';
        TWO.forEach((r, i) => {
          let q = h.g(on(p5, 0.03, 0.09), paper(i)); const off = i ? 0.2 : 0.04, lx = num(i) ? ANS[0] : 'x', ly = num(i) || !i && six > 0.5 ? ANS[1] : 'y', inn = t => on(p5, off + t, off + t + 0.1);
          // 再買一次的從原來那份的後面滑出來
          if (!i && dj > 0) q += h.g(on(dj, 0, 0.2), item('x', h.lerp(JX[0], JX[1], E(dj)), top(0), 1 - cj, dj > 0.6 ? 'x' : '', bad > 0.5 ? C.no : X2));
          if (!i && db > 0) for (let j = 0; j < a[1]; j++) q += h.g(on(db, 0, 0.2), item('y', h.lerp(BX[j], BX[j + a[1]], E(db)), top(0), j + a[1] < b[1] ? 1 - cb : 1, db > 0.6 ? 'y' : '', X2));
          for (let j = 0; j < 2; j++) q += ghost('x', JX[j], top(i), cj);
          for (let j = 0; j < b[1]; j++) q += ghost('y', BX[j], top(i), cb);
          for (let j = 0; j < r[0]; j++) q += item('x', JX[j], top(i), inn(j * 0.04) * (1 - cj), lx, i && j && p6 < 0.5 && p5 > 0.62 ? C.no : '');
          for (let j = 0; j < r[1]; j++) q += item('y', BX[j], top(i), inn(0.06 + j * 0.04) * (1 - cb), ly);
          if (!i) q += ghost('x', JX[1], top(0), on(p5, 0.55, 0.65) * (1 - on(p6, 0, 0.06)), C.no) + [2, 3].map(j => ghost('y', BX[j], top(0), bad, C.no)).join('');
          const t = inn(0.12), y = base(i), end = chk(i);
          if (i) q += h.g(1 - 0.45 * cj, end > 0 ? sw(COL[0], y, end, '2x', '2×4', X) : pop(COL[0], y, t, '2x', 40, X)) + h.g(1 - 0.45 * cb, end > 0 ? sw(COL[2], y, end, '3y', '3×3', Y) : pop(COL[2], y, t, '3y', 40, Y));
          else q += h.g(1 - 0.45 * cj, end > 0 ? sw(COL[0], y, end, 'x', ANS[0], X) : dj > 0 ? sw(COL[0], y, on(dj, 0.8, 1), 'x', '2x', X) : pop(COL[0], y, t, 'x', 40, X)) + h.g(1 - 0.45 * cb, six > 0 ? sw(COL[2], y, six, '2y', a[1] * ANS[1], Y) : db > 0 ? sw(COL[2], y, on(db, 0.8, 1), '2y', '4y', Y) : pop(COL[2], y, t, '2y', 40, Y));
          q += sign(y, t, i ? t : Math.min(t, eqs)) + (i || !(dp > 0) ? pop(COL[4], y, t, r[2], 40, !i && bad > 0.5 ? C.no : C.ink) : sw(COL[4], y, dp, a[2], 2 * a[2], C.ink)) + pop(604, y, on(p9, 0.62 + i * 0.2, 0.72 + i * 0.2), '✓', 40, C.ok);
          g += q;
        });
        g += h.pop(31, top(0) + 16, on(p6, 0.02, 0.12) * (1 - bad) * un, h.math(0, 14, '×2', { size: 33, fill: C.pur })) + h.rect(197, RY[0] + 1, 430, 113, { c: C.no, w: 5, dash: '10 7', rx: 10, op: bad }) + pop(COL[4] + 14, top(0) + 10, bad, '沒×2', 38, C.no);
        g += h.g(out(6), item('x', 122, 306, on(p5, 0.66, 0.78), 'x', C.no) + pop(380, 322, on(p5, 0.76, 0.9), '多 1 瓶，消不掉', 42, C.no));
        g += frame(COL[0], 122, on(p6, 0.8, 0.88) * out(7) + on(p8, 0.14, 0.2) * (1 - on(p8, 0.34, 0.4))) + h.g(out(7), pop(320, 322, on(p6, 0.84, 0.96), '果汁一樣多', 46, C.ok));
        // 只乘果汁：算出負的價錢
        g += h.g(out(8), rule(on(p7, 0.2, 0.3)) + h.g(1 - on(p7, 0.56, 0.6), pop(COL[2], 326, on(p7, 0.3, 0.4), '−y', 46, Y) + pop(COL[3], 326, on(p7, 0.38, 0.48), '＝', 46) + pop(COL[4], 326, on(p7, 0.38, 0.48), h.n(a[2] - b[2]), 46)) + box(190, on(p7, 0.6, 0.7), 'y＝' + WRONG[1], 'no') + box(390, on(p7, 0.74, 0.84), 'x＝' + h.n(WRONG[0]), 'no') + pop(530, 332, on(p7, 0.88, 0.98), '✗', 60, C.no));
        g += h.g(out(9), rule(on(p8, 0.12, 0.2)) + h.rect(264, 257, 364, 120, { fill: C.okL, c: C.ok, w: 5, rx: 14, op: on(p8, 0.88, 0.96) }) + item('y', COL[2], TOP[2], on(p8, 0.54, 0.64)) + pop(COL[2], BASE[2], on(p8, 0.58, 0.68), 'y', 44, Y) + pop(COL[3], BASE[2], on(p8, 0.58, 0.68), '＝') + h.g(1 - on(p8, 0.74, 0.78), pop(COL[4], BASE[2], on(p8, 0.5, 0.6), '20−17', 36)) + pop(COL[4], BASE[2], on(p8, 0.78, 0.88), ANS[1], 44));
        g += box(230, on(p9, 0.3, 0.42), 'x＝' + ANS[0], 'blue') + box(440, on(p9, 0.03, 0.13), 'y＝' + ANS[1], 'pri');
        s += g;
      }
      return s;
    },
    prac: [
      { q: '{{x＋2y＝7;3x＋2y＝13}} 的解是 (x, y)＝？', calc: { f: 'sys', eqs: [[1, 2, 7], [3, 2, 13]] }, row: 1, fields: [{ lab: '(', suf: '，', t: 'num', neg: 1 }, { suf: ')', t: 'num', neg: 1 }], ans: [3, 2],
        why: '兩條都有 2y，下面減上面：2x＝6，x＝3。放回第一條：3＋2y＝7，y＝2。寫 (2, 3) 是順序反了，2＋2×3＝8，不是 7。' },
      { q: '{{2x＋y＝7;x＋3y＝11}} 想先消掉 x，第二條整條乘 2 以後是哪一個？', calc: { f: 'times', eq: [1, 3, 11], k: 2 }, opts: ['2x＋3y＝11', '2x＋6y＝11', '2x＋3y＝22', '2x＋6y＝22'], ans: 3,
        why: '每一項都要乘 2：x 變 2x、3y 變 6y、11 變 22。2x＋3y＝11 只乘了 x；2x＋6y＝11 忘了右邊也要乘；2x＋3y＝22 漏掉 3y 沒有乘。' },
      { q: '{{3x＋2y＝18;3x−y＝9}} 第一條減第二條，會得到哪一個？', calc: { f: 'minus', eqs: [[3, 2, 18], [3, -1, 9]] }, opts: ['3y＝9', 'y＝9', '3y＝27', 'y＝27'], ans: 0,
        why: '2y−(−y)＝3y，18−9＝9，所以 3y＝9。y＝9 是把 −y 當成 y 去減；3y＝27 是右邊用加的；y＝27 是兩邊都弄錯了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BC = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
