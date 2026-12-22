/* anim/AY.js — 🎬 AY 去括號（七上 3-1）：3x−2 拿走一整包 (x−5)，−1 不夠拿就補 1 和 −1 → 2x＋3；只把 x 變號會變成 2x−7；3(2x＋1) 每一包的 1 都要算。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const HAVE = [3, -2], BAG = [1, -5], OUT = [2, 3], BAD = [2, -7], X1 = 1;   // [幾條 x, 幾塊 1]，負的＝幾塊 −1
  const N = 3, IN = [2, 1];                                                   // 第 9、10 步：3(2x＋1)
  const U = 42, XL = 104, P = 45, Y = r => 112 + 48 * r, M0 = 134, B0 = 384, S0 = B0 + 10;   // 第 1～5 步的磚
  const u2 = 40, xl2 = 96, p2 = 43;                                           // 第 6、7 步的磚
  const S = {
    id: 'AY', title: '去括號：減掉一整包', icon: '🎒', H: 388,
    key: { have: HAVE, bag: BAG, out: OUT, bad: BAD, x: X1, n: N, in: IN, bagX: B0 },
    // st＝第幾步（換畫面、換字）；tx、t1：x 和 −1 搬進包裡；z：補 3 對；ex：錯法多放的 5 塊；one：x 縮成 1；fl：翻面；n：幾包；gp：倒出來排好
    v0: { st: 0, bag: 0, tx: 0, z: 0, t1: 0, ex: 0, one: 0, fl: 0, n: 0, gp: 0 },
    steps: [
      { t: '藍色長條是 x，紅色小方塊是 −1。3x−2 就是 3 條 x 和 2 塊 −1。', v: { st: 1 } },
      { t: '現在要減掉一整包 (x−5)。包裡有 1 條 x，還有 5 塊 −1，兩種都要拿走。', v: { st: 2, bag: 1 }, ms: 1200 },
      { t: '先拿走 1 條 x，手上剩 2 條。', v: { st: 3, tx: 1 }, ms: 1600 },
      { t: '要拿 5 塊 −1，可是手上只有 2 塊。補 3 對 1 和 −1，每一對合起來是 0，大小不變。', v: { st: 4, z: 1 }, ms: 1600 },
      { t: '拿走 5 塊 −1，留下 3 塊 1。所以 3x−2−(x−5)＝2x＋3。', v: { st: 5, t1: 1 }, ms: 2000 },
      { t: '常見的錯：只把 x 變號，5 還是減的。這樣不是拿走 5 塊 −1，是又多放 5 塊，變成 2x−7。', v: { st: 6, ex: 1 }, ms: 2200 },
      { t: '用 x＝1 檢查，原式是 1−(−4)＝5。2x＋3 也是 5，2x−7 卻是 −5，不對。', v: { st: 7, one: 1 }, ms: 2000 },
      { t: '括號前面是減號，整包都要減掉。所以去括號時，每一項都要變號：x 變 −x，−5 變 ＋5。', v: { st: 8, fl: 1 }, ms: 3000 },
      { t: '換成乘的：3(2x＋1) 就是 3 包，每一包都有 2 條 x 和 1 塊 1。', v: { st: 9, n: 3 }, ms: 2400 },
      { t: '全部倒出來，x 有 6 條，1 也有 3 塊，是 6x＋3。寫成 6x＋1，就漏掉另外兩包的 1 了。', v: { st: 10, gp: 1 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), L = h.lerp;
      const hold = (a, b) => Math.min(c1(1 - (a - v.st) * 2.2), c1(1 - (v.st - b) * 2.2)), on = n => hold(n, n);
      const T = (x, y, s, o) => h.text(x, y, s, Object.assign({ size: 24 }, o)), F = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 30 }, o));
      let s = '';
      if (hold(1, 5)) {
        let g = F(320, 46, '3x−2−(x−5)', { size: 34 }) + T(14, 92, '手上的磚', { anchor: 'start' });
        g += h.g(late(v.bag), T(505, 92, '要拿走的一包', { fill: C.pur }) + h.rect(B0, 104, 242, 110, { fill: C.purL, c: C.pur, w: 3, rx: 12 }));
        // 包裡的虛線格：等著裝 1 條 x、5 塊 −1
        const slot = (x, y, w, t, op) => h.rect(x + 1, y + 1, w - 2, U - 2, { c: C.mute, dash: '6 5', rx: 4, op: late(v.bag) * c1(1 - op) }) + F(x + w / 2, y + 30, t, { size: 26, fill: C.pur, op: late(v.bag) * c1(1 - op * 4) });
        g += slot(453, Y(0), XL, 'x', v.tx) + [0, 1, 2, 3, 4].map(i => slot(S0 + i * P, Y(1), U, '−1', v.t1)).join('');
        for (let i = 0; i < 3; i++) g += h.tile(i ? 14 : L(14, 453, v.tx), Y(i), 'x', { u: U, xl: XL });
        const zz = late(v.z), sp = 22 * (1 - zz);
        for (let i = 0; i < 5; i++) {
          const x = M0 + i * P;
          if (i > 1) g += h.rect(x - 1, Y(0) - 5, U + 2, 100, { c: C.pur, w: 2.5, dash: '6 5', rx: 8, op: zz * c1(1 - v.t1 * 3) }) + h.tile(x, Y(0) + sp, '1', { u: U, op: zz });
          g += h.tile(L(x, S0 + i * P, v.t1), Y(1) - (i > 1 ? sp : 0), '1', { u: U, neg: 1, op: i > 1 ? zz : 1 });
        }
        g += F(320, 316, '3 條 x，2 塊 −1 → 3x−2', { op: on(1) }) + F(320, 316, '一包＝1 條 x，5 塊 −1', { op: on(2) }) + F(320, 316, '3x 拿走 x，剩 2x', { op: on(3) }) + F(320, 316, '1 和 −1 合起來是 0', { op: on(4), fill: C.pur });
        g += h.g(on(5), h.rect(90, 274, 460, 66, { fill: C.okL, c: C.ok, rx: 12, w: 3 }) + F(320, 318, '3x−2−(x−5)＝2x＋3', { size: 32 }));
        s += h.g(hold(1, 5), g);
      }
      if (hold(6, 7)) {
        const w = L(xl2, u2, late(v.one)), lab = w < 60 ? '1' : 'x', ex = late(v.ex);
        const xs = y => [0, 1].map(i => h.tile(30 + i * (w + 3), y, 'x', { u: u2, xl: w, lab })).join(''), q0 = 30 + 2 * (w + 3) + 6;
        let g = F(320, 46, '3x−2−(x−5)', { size: 34, op: on(6) }) + F(320, 46, 'x＝1：3−2−(1−5)＝1−(−4)＝5', { op: on(7) });
        g += h.rect(14, 66, 612, 142, { fill: C.paper, c: C.no, w: 3, rx: 12 }) + T(44, 102, '✗', { fill: C.no, size: 28 }) + F(66, 102, '3x−2−x−5＝2x−7', { anchor: 'start', fill: C.no, size: 28 }) + xs(116);
        for (let i = 0; i < 7; i++) g += h.tile(q0 + i * p2 + (i > 1 ? 60 * (1 - ex) : 0), 116, '1', { u: u2, neg: 1, op: i > 1 ? ex : 1 });
        g += h.span(q0 + 2 * p2, q0 + 7 * p2 - 3, 168, '又多放了 5 塊 −1', { down: 1, c: C.no, op: ex * on(6) }) + F(560, 148, '＝−5', { size: 34, fill: C.no, op: late(v.one) });
        g += h.g(late(v.one), h.rect(14, 226, 612, 124, { fill: C.paper, c: C.ok, w: 3, rx: 12 }) + T(44, 262, '✓', { fill: C.ok, size: 28 }) + F(66, 262, '3x−2−x＋5＝2x＋3', { anchor: 'start', fill: C.ok, size: 28 }) + xs(280) + [0, 1, 2].map(i => h.tile(q0 + i * p2, 280, '1', { u: u2 })).join('') + F(560, 312, '＝5', { size: 34, fill: C.ok }));
        s += h.g(hold(6, 7), g);
      }
      if (on(8)) {
        // 上排：包裡的磚；下排：每一塊掉下來時翻面
        const u = 48, xl = 116, xs = i => i ? 306 + (i - 1) * 52 : 176, w = i => i ? u : xl, f = late(v.fl);
        let g = T(320, 44, '減掉一包：每一塊都翻面', { size: 28 }) + F(90, 122, 'x−5', { size: 32 }) + F(90, 262, '−x＋5', { size: 32, fill: C.ok, op: late(f) });
        for (let i = 0; i < 6; i++) {
          const k = c1(f * 2.5 - i * 0.3), q = Math.cos(k * Math.PI), cx = xs(i) + w(i) / 2, turned = q < 0;
          g += h.tile(xs(i), 88, i ? '1' : 'x', { u, xl, neg: i > 0 }) + h.arrow([cx, 144], [cx, 144 + 74 * k], { c: C.mute, w: 3 });
          if (k > 0.02) g += h.g(1, h.tile(-w(i) / 2, 0, i ? '1' : 'x', { u, xl, neg: turned ? !i : i > 0, lab: Math.abs(q) < 0.9 ? '' : null }), `translate(${cx} ${L(88, 228, k)}) scale(${Math.max(0.06, Math.abs(q)).toFixed(3)} 1)`);
        }
        g += h.g(late(f), h.rect(150, 304, 340, 62, { fill: C.okL, c: C.ok, rx: 12, w: 3 }) + F(320, 346, '−(x−5)＝−x＋5', { size: 32 }));
        s += h.g(on(8), g);
      }
      if (hold(9, 10)) {
        const a = c1(v.gp * 2), b = late(v.gp);
        let g = F(320, 48, '3(2x＋1)', { size: 34, op: on(9) }) + F(320, 48, '3(2x＋1)＝6x＋3', { size: 34, op: on(10) }), t = '';
        for (let c = 0; c < N; c++) {
          const op = late(c1(v.n - c)), x = 18 + 206 * c;
          g += h.rect(x, 76, 192, 116, { fill: C.purL, c: C.pur, w: 3, rx: 12, op });
          for (let r = 0; r < IN[0]; r++) t += h.tile(L(x + 20, 30 + 103 * c, a), L(88 + 48 * r, 222 + 46 * r, a), 'x', { u: U, xl: 100, op });
          t += h.tile(L(x + 128, 400 + 46 * c, b), L(88, 222, b), '1', { u: U, op });
        }
        g += t + F(320, 260, '3 包都一樣', { op: on(9) });
        g += h.g(late(b), h.span(30, 336, 326, '6x', { down: 1, size: 28, c: C.blue }) + h.span(400, 534, 280, '3', { down: 1, size: 28, c: C.pri }) + F(470, 366, '✗ 6x＋1', { fill: C.no, size: 28 }));
        s += h.g(hold(9, 10), g);
      }
      return s;
    },
    prac: [
      { q: '化簡 5x−(2x−4)，答案是？', calc: { f: 'minus', a: [5, 0], b: [2, -4] }, opts: ['3x−4', '3x＋4', '7x−4'], ans: 1,
        why: '整包都減掉，每一項都變號：5x−2x＋4＝3x＋4。3x−4 是只把 2x 變號，−4 沒變成 ＋4；7x−4 是沒看到減號，把兩包加起來。' },
      { q: '化簡 4(3x＋2)，答案是？', calc: { f: 'times', n: 4, b: [3, 2] }, opts: ['12x＋2', '7x＋6', '20x', '12x＋8'], ans: 3,
        why: '4 包都有 3x 和 2，所以 4×3x＋4×2＝12x＋8。12x＋2 是忘了 2 也要乘 4；7x＋6 是把乘算成加；20x 是把 12x 和 8 硬合在一起，它們不是同一種磚。' },
      { q: '化簡 7x＋1−(4x＋3)，答案是？', calc: { f: 'minus', a: [7, 1], b: [4, 3] }, opts: ['3x−2', '3x＋4', '11x＋4', '11x−2'], ans: 0,
        why: '每一項都變號：7x＋1−4x−3＝3x−2。3x＋4 是 3 沒變號；11x＋4 是把減一包當成加一包；11x−2 是只把 3 變號，4x 沒變。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AY = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
