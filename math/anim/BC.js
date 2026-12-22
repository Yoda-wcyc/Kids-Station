/* anim/BC.js — 🎬 BC 加減消去（七下 1-2）：兩張收據上下對齊，果汁一樣多就相減消掉；不一樣多，先把整張買 2 次再減。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  // 每張收據 [果汁幾瓶, 麵包幾個, 幾元]。第二題把 10 元那張放上面，乘 2 以後就是「上減下」
  const ONE = [[2, 3, 17], [2, 1, 11]], TWO = [[1, 2, 10], [2, 3, 17]], ANS = [4, 3], WRONG = [-2, 7];
  const JX = [44, 98], BX = [184, 238, 292, 346], RY = [12, 92], COL = [92, 170, 289, 440, 536];   // 果汁格、麵包格、收據的位置；式子的直行跟圖對齊
  const S = {
    id: 'BC', title: '加減消去：先湊成一樣多', icon: '🧃', H: 414,
    key: { one: ONE, two: TWO, ans: ANS, wrong: WRONG, col: COL, ry: RY, jx: JX, bx: BX },
    // p＝第幾步；rm、rn：第一題相減拿掉、標上價錢；m：第二題整張買 2 次；bad：只多 1 瓶果汁；up：原式往上移；r2、n2：第二題相減、標價錢
    v0: { p: 0, rm: 0, rn: 0, m: 0, bad: 0, up: 0, r2: 0, n2: 0 },
    steps: [
      { t: '一瓶果汁 x 元、一個麵包 y 元。兩張收據，一張 17 元、一張 11 元。', v: { p: 1 } },
      { t: '寫成式子，上下對齊：果汁對果汁、麵包對麵包。兩張都有 2 瓶果汁，一樣多。', v: { p: 2 }, ms: 1300 },
      { t: '第一張減掉第二張。一樣的果汁不見了，只剩 2 個麵包 6 元，所以 y＝3。', v: { p: 3, rm: 1 }, ms: 2000 },
      { t: '把 y＝3 放回第二張：2x＋3＝11，2x＝8，所以 x＝4。這叫做加減消去法。', v: { p: 4, rm: 0, rn: 1 }, ms: 2000 },
      { t: '換一題：10 元那張只有 1 瓶果汁，另一張有 2 瓶。果汁不一樣多，直接減不會消失。', v: { p: 5 }, ms: 1300 },
      { t: '那就把 10 元那張整張買 2 次。果汁、麵包、錢全部乘 2，變成 2x＋4y＝20。', v: { p: 6, m: 1, up: 1 }, ms: 2000 },
      { t: '小心，只把果汁乘 2，錢還寫 10，等於多拿一瓶不用錢。算出 y＝7、x＝−2，價錢變負的。', v: { p: 7, m: 0, bad: 1 }, ms: 1800 },
      { t: '整張都乘 2 才對。現在果汁一樣多，相減剩 1 個麵包：20−17＝3，y＝3。', v: { p: 8, m: 1, bad: 0, r2: 1 }, ms: 2400 },
      { t: '把 y＝3 放回去，x＋6＝10，x＝4。再檢查兩張收據，10 元和 17 元都對。', v: { p: 9, m: 0, r2: 0, n2: 1 }, ms: 2000 }
    ],
    draw(v, h) {
      // hold(a, b)＝第 a～b 步出現：換步時舊的先淡出，新的再淡入
      const C = h.C, c1 = h.clamp01, hold = (a, b) => Math.min(c1((v.p - a + 0.8) * 6), c1(1 - (v.p - b) * 6));
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o));
      const eq = (y, ts, o) => ts.map((t, i) => t === '' ? '' : h.math(COL[i], y, t, Object.assign({ size: 30 }, o))).join('');
      // 一瓶果汁（藍、有吸管）或一個麵包（橘、圓）；off 0→1＝被拿掉，只剩虛線框；num 0→1＝字母換成價錢；hot＝外框顏色
      const item = (x, ry, k, { op = 1, off = 0, num = 0, hot } = {}) => {
        const j = k === 'x', y = ry + 14, c = j ? C.blue : C.pri, rx = j ? 6 : 20;
        return h.g(op, h.rect(x, y, 48, 46, { c: C.mute, dash: '5 5', rx, op: c1(off * 2 - 1) }) + h.g(c1(1 - off * 2), (j ? h.line(x + 32, y, x + 38, y - 9, { c, w: 4 }) : '') + h.rect(x, y, 48, 46, { fill: j ? C.blueL : C.priL, c: hot || c, w: hot ? 5 : 3, rx }) + h.text(x + 24, y + 33, k, { size: 28, fill: c, op: c1(1 - num * 2) }) + h.text(x + 24, y + 33, ANS[j ? 0 : 1], { size: 28, fill: c, op: c1(num * 2 - 1) })));
      };
      const paper = i => h.rect(20, RY[i], 600, 70, { fill: C.paper, c: C.mute, w: 2, rx: 8 });
      const price = (i, s, op, c) => T(COL[4], RY[i] + 46, s, 28, { op, fill: c });
      const rule = y => h.line(40, y, 600, y, { w: 3 }) + h.math(40, y - 14, '−', { size: 30 });
      let s = '';

      // ---- 第一題 ----
      const A = hold(1, 4);
      if (A) {
        const [a, b] = ONE, ny = c1(v.rn * 2), nx = c1(v.rn * 2 - 1);
        let g = paper(0) + paper(1);
        for (let i = 0; i < 2; i++) {
          const [nj, nb] = ONE[i];
          for (let j = 0; j < nj; j++) g += item(JX[j], RY[i], 'x', { off: v.rm, num: nx });
          for (let j = 0; j < nb; j++) g += item(BX[j], RY[i], 'y', { off: j < b[1] ? v.rm : 0, num: ny });
        }
        const pO = Math.max(hold(1, 2), hold(4, 4));
        g += price(0, `${a[2]} 元`, pO) + price(1, `${b[2]} 元`, pO) + price(0, `剩 ${a[2] - b[2]} 元`, hold(3, 3), C.ok) + price(1, `拿掉 ${b[2]} 元`, hold(3, 3));
        g += h.g(hold(1, 1), item(150, 206, 'x') + T(220, 254, '果汁一瓶 x 元', 30, { anchor: 'start' }) + item(150, 286, 'y') + T(220, 334, '麵包一個 y 元', 30, { anchor: 'start' }));
        g += h.g(hold(2, 2), h.rect(34, RY[0] - 4, 122, 158, { c: C.ok, w: 5, rx: 12 }) + h.rect(56, 184, 78, 94, { fill: C.okL, c: C.ok, w: 4, rx: 12 }) + T(320, 340, '果汁一樣多，可以一起拿掉', 28, { fill: C.ok }));
        const e = hold(2, 4), y1 = 216 - (1 - e) * 24;
        g += h.g(e, eq(y1, ['2x', '＋', '3y', '＝', a[2]]) + eq(y1 + 46, ['2x', '＋', 'y', '＝', b[2]]));
        g += h.g(hold(3, 3), rule(280) + eq(318, ['', '', '2y', '＝', a[2] - b[2]]) + eq(366, ['', '', 'y', '＝', ANS[1]], { fill: C.pri, size: 34 }));
        g += h.g(hold(4, 4), eq(318, ['2x', '＋', ANS[1], '＝', b[2]]) + eq(366, ['x', '', '', '＝', ANS[0]], { fill: C.blue, size: 34 }));
        s += h.g(A, g);
      }

      // ---- 第二題 ----
      const B = hold(5, 9);
      if (B) {
        const [a, b] = TWO, ny = c1(v.n2 * 2), nx = c1(v.n2 * 2 - 1), off = v.r2, Y = [210, 256, 302, 352];
        let g = paper(0) + paper(1);
        // 上面那張：原本的 1 瓶 2 個；m＝再買一次的（綠框）；bad＝只多 1 瓶（紅框）
        const two = c1(v.m + v.bad);
        g += item(JX[0], RY[0], 'x', { off, num: nx }) + item(JX[1], RY[0] - (1 - two) * 16, 'x', { op: two, off, hot: v.bad > 0.5 ? C.no : C.ok });
        for (let j = 0; j < 2 * a[1]; j++) { const nw = j >= a[1]; g += item(BX[j], RY[0] - (nw ? (1 - v.m) * 16 : 0), 'y', { op: nw ? v.m : 1, off: j < b[1] ? off : 0, num: nw ? 0 : ny, hot: nw ? C.ok : '' }); }
        for (let j = 0; j < b[0]; j++) g += item(JX[j], RY[1], 'x', { off, num: nx });
        for (let j = 0; j < b[1]; j++) g += item(BX[j], RY[1], 'y', { off, num: ny });
        g += price(0, `${a[2]} 元`, Math.max(hold(5, 5), hold(9, 9))) + price(0, `${2 * a[2]} 元`, hold(6, 6), C.ok) + price(0, `還是 ${a[2]} 元？`, hold(7, 7), C.no) + price(0, `剩 ${2 * a[2] - b[2]} 元`, hold(8, 8), C.ok);
        g += price(1, `${b[2]} 元`, Math.max(hold(5, 7), hold(9, 9))) + price(1, `拿掉 ${b[2]} 元`, hold(8, 8));
        // 式子：原式往上移，讓出一行給乘 2 的
        g += h.g(hold(5, 8), eq(h.lerp(Y[1], Y[0], c1(v.up * 1.7)), ['x', '＋', '2y', '＝', a[2]]) + eq(Y[2], ['2x', '＋', '3y', '＝', b[2]]));
        const x2 = (i, op, t, c) => h.math((t ? [0, 350, 592] : [130, 342, 582])[i], Y[0], t || '×2', { size: 24, fill: c || C.pur, op: op * c1(v.up * 3 - 2) }), all = Math.max(hold(6, 6), hold(8, 8));
        g += x2(0, hold(6, 8)) + x2(1, all) + x2(2, all) + x2(1, hold(7, 7), '沒×2', C.no) + x2(2, hold(7, 7), '沒×2', C.no);
        g += h.g(all, eq(Y[1], ['2x', '＋', '4y', '＝', 2 * a[2]], { fill: C.ok, op: c1(v.up * 3 - 1.7) }));
        g += T(320, 356, '果汁 1 瓶和 2 瓶，減完還有果汁', 28, { op: hold(5, 5) }) + T(320, 356, '果汁都是 2 瓶了，可以相減', 28, { op: hold(6, 6), fill: C.ok });
        g += h.g(hold(7, 7), eq(Y[1], ['2x', '＋', '2y', '＝', a[2]], { fill: C.no }) + rule(318) + eq(Y[3], ['', '', '−y', '＝', h.n(a[2] - b[2])], { fill: C.no }) + T(320, 398, 'y＝7，果汁一瓶 −2 元？不可能！', 28, { fill: C.no }));
        g += h.g(hold(8, 8), rule(318) + eq(Y[3] + 6, ['', '', 'y', '＝', ANS[1]], { fill: C.pri, size: 34 }));
        g += h.g(hold(9, 9), h.math(320, Y[0], 'x＋6＝10，所以 x＝4', { size: 28, fill: C.blue }) + eq(Y[1], [ANS[0], '＋', '2×3', '＝', a[2]], { fill: C.ok }) + eq(Y[2], ['2×4', '＋', '3×3', '＝', b[2]], { fill: C.ok }) + T(590, Y[1], '✓', 28, { fill: C.ok }) + T(590, Y[2], '✓', 28, { fill: C.ok }) + h.rect(190, 326, 260, 56, { fill: C.okL, c: C.ok, rx: 12 }) + h.math(320, 365, '(x, y)＝(4, 3)', { size: 32 }));
        s += h.g(B, g);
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
