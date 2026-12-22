/* anim/BD.js — 🎬 BD 代入消去（七下 1-2）：y 是一個盒子，裡面裝 2x−1；整盒換進 3x＋y＝14，再換進 4x−y＝7（要加括號）。下面的長條照 x＝3 的比例畫。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const X = 3, Y = 5, PACK = [2, -1], PLUS = [3, 14], MINUS = [4, 7], BAD = [4, 7];   // y＝2x−1；3x＋y＝14；4x−y＝7；沒加括號算出的 (x, y)
  const U = 30, X0 = 60, BY = 264, BY2 = 314;      // 1 畫幾點寬、上下兩排長條的位置
  const K = [120, 172, 236, 283, 314, 390, 444], LY = [42, 90, 138, 186], BX = [194, 150], KM = BX[0] + BX[1] / 2;   // 式子的直行：前項、運算、2x、運算、1、＝、右邊；盒子的左邊和寬、正中間
  const S = {
    id: 'BD', title: '代入消去：整包換進去', icon: '🔁', H: 400,
    key: { x: X, y: Y, pack: PACK, plus: PLUS, minus: MINUS, bad: BAD, u: U, x0: X0, by: BY, by2: BY2 },
    // p＝第幾步；lid：大盒子打開；o、f：第一題換進去、補上 1；o2：第二題換進去；tk：拿走 2x；gv：還 1；ov：又多拿 1
    v0: { p: 0, lid: 0, o: 0, f: 0, o2: 0, tk: 0, gv: 0, ov: 0 },
    steps: [
      { t: 'y＝2x−1 的意思：y 這個盒子裡，裝的就是 2x−1。看到 y，就可以換成 2x−1。', v: { p: 1, lid: 1 }, ms: 2200 },
      { t: '3x＋y＝14 裡面也有 y。打開盒子換成 2x−1，就只剩 x 了，這叫做代入消去法。', v: { p: 2, o: 1 }, ms: 2800 },
      { t: '合起來是 5x−1＝14。兩邊同加 1，5x＝15，x＝3；再算 y＝2×3−1＝5。', v: { p: 3, f: 1 }, ms: 1800 },
      { t: '換成減的：4x−y＝7。從 4x 裡拿走一整盒 y，剩下 7。', v: { p: 4 }, ms: 1400 },
      { t: '盒子裡是 2x−1。要減掉整盒，所以換進去要加括號：4x−(2x−1)＝7。', v: { p: 5, o2: 1 }, ms: 2800 },
      { t: '盒子比 2x 少 1。拿走 2x 就多拿了 1，要還 1，所以是 4x−2x＋1＝7，x＝3。', v: { p: 6, tk: 1, gv: 1 }, ms: 3000 },
      { t: '沒加括號，變成 4x−2x−1＝7，算出 x＝4、y＝7。代回去 16−7＝9，不是 7，錯了！', v: { p: 7, gv: 0, ov: 1 }, ms: 2000 },
      { t: '有加括號的是 x＝3，y＝2×3−1＝5。代回去 4×3−5＝12−5＝7，對了！', v: { p: 8, tk: 0, ov: 0 }, ms: 1600 }
    ],
    draw(v, h) {
      // hold(a, b)＝第 a～b 步出現：換步時舊的先淡出，新的再淡入
      const C = h.C, c1 = h.clamp01, hold = (a, b) => Math.min(c1((v.p - a + 0.8) * 6), c1(1 - (v.p - b) * 6)), late = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o));
      const eq = (i, ts, o) => ts.map((t, j) => t === '' ? '' : h.math(K[j], LY[i], t, Object.assign({ size: 30 }, o))).join('');
      const X1 = n => X0 + n * U, box = (y, op) => h.rect(BX[0], y - 31, BX[1], 40, { fill: C.purL, c: C.pur, w: 3, rx: 8, op });
      const mid = (i, s, c) => h.math(KM, LY[i], s, { size: 30, fill: c });
      // x 的長條（3 格長）；cut＝切掉幾格（正的切右邊、負的切左邊）
      const bar = (n, y, s, o = {}) => { const w = X - Math.abs(o.cut || 0), a = n + (o.cut < 0 ? -o.cut : 0); return h.g(o.op, h.rect(X1(a) + 1, y, w * U - 2, 36, { fill: C.blueL, c: C.blue, w: 3, rx: 4 }) + h.text(X1(a + w / 2), y + 26, s, { size: 24, fill: C.blue })); };
      const hole = (n, len, y, c, op) => h.rect(X1(n) + 1, y, len * U - 2, 36, { c, w: 3, dash: '5 5', rx: 4, op });
      const one = (n, op) => h.rect(X1(n) + 1, BY, U - 2, 36, { fill: C.priL, c: C.pri, w: 4, rx: 4, op });
      const pack = (n, y, s, op) => h.g(op, h.rect(X1(n) + 1, y, Y * U - 2, 36, { fill: C.purL, c: C.pur, w: 3, rx: 4 }) + h.text(X1(n + Y / 2), y + 26, s, { size: 24, fill: C.pur }));
      const ansBox = (k, x, y, op) => h.g(op, h.rect(500, 30, 124, 104, { fill: C[k + 'L'], c: C[k], rx: 12, w: 3 }) + h.math(562, 73, 'x＝' + x, { size: 32 }) + h.math(562, 117, 'y＝' + y, { size: 32 }));
      const say = (s, op, c) => T(320, 380, s, 28, { op, fill: c });
      let s = '';

      // ---- 盒子 ----
      s += h.g(hold(1, 1), h.rect(230, 170, 180, 120, { fill: C.purL, c: C.pur, w: 5, rx: 8 }) + h.math(320, 246, 'y', { size: 52, fill: C.pur }) + h.g(1, h.rect(222, 148, 196, 22, { fill: C.purL, c: C.pur, w: 5, rx: 6 }), `rotate(${Math.round(-140 * c1(v.lid * 1.6))} 222 170)`)
        + h.g(c1(v.lid * 2.4 - 1.4), h.math(330, 120 - 24 * v.lid, '2x−1', { size: 44, fill: C.pri }) + h.arrow([330, 158], [330, 116], { c: C.pri })) + h.math(320, 356, 'y＝2x−1', { size: 38 }));

      // ---- 第一題 3x＋y＝14 ----
      const A = hold(2, 3), o = v.o;
      if (A) {
        let g = eq(0, ['3x', '＋', '', '', '', '＝', PLUS[1]]) + box(LY[0]) + mid(0, 'y', C.pur);
        g += box(h.lerp(LY[0], LY[1], c1(o * 2 - 0.8)), c1(o * 5 - 2)) + h.g(c1(o * 3 - 2), eq(1, ['3x', '＋', '2x', '−', '1', '＝', PLUS[1]]));
        g += h.g(hold(3, 3), eq(2, ['', '', '5x', '−', '1', '＝', PLUS[1]]) + eq(3, ['', '', '5x', '', '', '＝', PLUS[1] + 1])) + ansBox('ok', X, Y, hold(3, 3));
        g += [0, 3, 6, 9].map(n => bar(n, BY, 'x', { op: n < 9 ? 1 : late(o) })).join('') + bar(12, BY, 'x', { cut: 1, op: late(o) }) + pack(9, BY, 'y', c1(3 - o * 6));
        g += h.g(late(o), hole(14, 1, BY, C.no, 1 - v.f) + one(14, v.f));
        g += h.span(X1(0), X1(14), 246, '14', { size: 26, op: hold(2, 2) }) + T(X1(15.2), BY + 64, '少 1', 24, { fill: C.no, op: hold(2, 2) * late(o) }) + T(X1(15.2), BY + 64, '補 1', 24, { fill: C.pri, op: hold(3, 3) });
        g += h.span(X1(9), X1(14), BY + 48, '盒子 y', { down: 1, size: 26, c: C.pur, op: hold(2, 2) }) + h.span(X1(0), X1(15), 246, '5x＝15', { size: 26, op: hold(3, 3) }) + say('5 個 x 是 15，一個 x 是 3', hold(3, 3));
        s += h.g(A, g);
      }

      // ---- 第二題 4x−y＝7 ----
      const B = hold(4, 8), q = v.o2;
      if (B) {
        let g = eq(0, ['4x', '−', '', '', '', '＝', MINUS[1]]) + box(LY[0]) + mid(0, 'y', C.pur);
        g += h.g(hold(5, 7), box(h.lerp(LY[0], LY[1], c1(q * 2 - 0.8)), c1(q * 5 - 2)) + h.g(c1(q * 3 - 2), eq(1, ['4x', '−', '2x', '−', '1', '＝', MINUS[1]]) + h.math(206, LY[1], '(', { size: 34, fill: C.pri }) + h.math(335, LY[1], ')', { size: 34, fill: C.pri })));
        g += h.g(hold(6, 6), eq(2, ['4x', '−', '2x', '', '1', '＝', MINUS[1]]) + h.math(K[3], LY[2], '＋', { size: 30, fill: C.pri }) + eq(3, ['', '', '2x', '', '', '＝', MINUS[1] - 1]) + h.rect(500, 30, 124, 60, { fill: C.okL, c: C.ok, rx: 12, w: 3 }) + h.math(562, 72, 'x＝' + X, { size: 32 }));
        g += h.g(hold(7, 7), eq(2, ['4x', '−', '2x', '−', '1', '＝', MINUS[1]], { fill: C.no }) + eq(3, ['', '', '2x', '', '', '＝', MINUS[1] + 1], { fill: C.no }) + h.math(556, 176, '16−7＝9', { size: 28, fill: C.no }) + T(556, 212, '不是 7 ✗', 26, { fill: C.no })) + ansBox('no', BAD[0], BAD[1], hold(7, 7));
        g += h.g(hold(8, 8), eq(1, ['4×3', '−', '', '', '', '＝', MINUS[1]]) + mid(1, Y, C.pur) + eq(2, ['12', '−', '', '', '', '＝', MINUS[1]], { fill: C.ok }) + mid(2, Y, C.ok) + T(476, LY[2], '✓', 28, { fill: C.ok })) + ansBox('ok', X, Y, hold(8, 8));
        // 上排：4x，從右邊拿走；下排：盒子，右邊對齊
        const lab = v.p > 7.5 ? X : 'x', go = c1(1 - v.tk * 3);
        g += bar(0, BY, lab) + bar(3, BY, lab, { op: c1(1 - v.ov * 2) }) + bar(3, BY, lab, { cut: 1, op: late(v.ov) }) + bar(6, BY, lab, { op: go }) + bar(9, BY, lab, { op: go });
        g += hole(6, 6, BY, C.mute, c1(v.tk * 3 - 1)) + h.g(late(v.gv), one(6) + T(X1(6.5), BY + 26, '1', 24, { fill: C.pri })) + hole(5, 1, BY, C.no, late(v.ov));
        g += T(450, BY + 27, '4x', 28, { anchor: 'start', op: hold(4, 5) }) + T(450, BY + 27, '4x＝12', 28, { anchor: 'start', op: hold(8, 8) });
        const y0 = c1(3 - q * 6);
        g += h.g(hold(4, 5), pack(7, BY2, 'y', y0) + h.g(late(q), bar(9, BY2, 'x') + bar(6, BY2, 'x', { cut: -1 }) + hole(6, 1, BY2, C.no) + T(X1(6.5), BY2 + 64, '少 1', 24, { fill: C.no })) + T(450, BY2 + 27, '拿走 y', 28, { anchor: 'start', fill: C.pur, op: y0 }) + T(450, BY2 + 27, '拿走 2x−1', 28, { anchor: 'start', fill: C.pur, op: late(q) }));
        g += pack(7, BY2, Y, hold(8, 8)) + T(450, BY2 + 27, '拿走 y＝5', 28, { anchor: 'start', fill: C.pur, op: hold(8, 8) });
        g += h.span(X1(0), X1(7), 246, '剩 7', { size: 26, op: Math.max(hold(4, 5), hold(8, 8)) }) + h.span(X1(0), X1(7), 246, '2x＋1＝7', { size: 26, op: hold(6, 6) * late(v.gv) });
        g += T(X1(9.2), BY + 27, '拿走 2x', 24, { op: hold(6, 7) * c1(v.tk * 3 - 1) }) + T(320, 350, '多拿了 1，所以還 1', 30, { op: hold(6, 6), fill: C.pri }) + T(320, 350, '應該還 1，卻又多拿走 1', 30, { op: hold(7, 7), fill: C.no });
        s += h.g(B, g);
      }
      return s;
    },
    prac: [
      { q: '{{y＝x＋4;3x−y＝8}} 的解是 (x, y)＝？', calc: { f: 'sub', pack: [1, 4], eq: [3, -1, 8] }, row: 1, fields: [{ lab: '(', suf: '，', t: 'num', neg: 1 }, { suf: ')', t: 'num', neg: 1 }], ans: [6, 10],
        why: '整包換進去：3x−(x＋4)＝8，3x−x−4＝8，2x＝12，x＝6，y＝6＋4＝10。沒加括號會寫成 3x−x＋4＝8，得到 x＝2、y＝6，代回去 6−6＝0，不是 8。' },
      { q: 'y＝3x−2 代入 5x−y＝8，去括號以後是哪一個？', calc: { f: 'expand', pack: [3, -2], eq: [5, -1, 8] }, opts: ['5x−3x−2＝8', '5x−3x＋2＝8', '5x＋3x−2＝8'], ans: 1,
        why: '5x−(3x−2)＝8，減掉整包，−2 要變成 ＋2，所以是 5x−3x＋2＝8。5x−3x−2＝8 是沒加括號，只減到 3x；5x＋3x−2＝8 是把減號看成加號。' },
      { q: '{{x＝y−3;2x＋y＝9}} 的解 (x, y) 是哪一個？', calc: { f: 'subx', pack: [1, -3], eq: [2, 1, 9] }, opts: ['(1, 4)', '(5, 2)', '(2, 5)'], ans: 2,
        why: '整包乘 2：2(y−3)＋y＝9，2y−6＋y＝9，3y＝15，y＝5，x＝5−3＝2。(1, 4) 是沒加括號，寫成 2y−3＋y＝9；(5, 2) 是順序寫反了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BD = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
