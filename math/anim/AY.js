/* anim/AY.js — 🎬 AY 去括號（七上 3-1）：3x−2 拿走一整包 (x−5)，−1 不夠拿就補 1 和 −1 → 2x＋3；只把 x 變號會變成 2x−7；3(2x＋1) 每一包的 1 都要算。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：左邊是手上的磚、右邊是袋子，一塊一塊搬進去；去括號＝整包每一塊翻面。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const HAVE = [3, -2], BAG = [1, -5], OUT = [2, 3], BAD = [2, -7], X1 = 1;   // [幾條 x, 幾塊 1]，負的＝幾塊 −1
  const N = 3, IN = [2, 1];                                                   // 第 9、10 步：3(2x＋1)
  const U = 50, P = 54, XL = 112, B0 = 384, Y = r => 92 + 56 * r;             // 磚的邊長、間隔、x 的長、袋子左邊、第 1～5 步的三排
  const S = {
    id: 'AY', title: '去括號：減掉一整包', icon: '🎒', H: 368, look: 2,
    key: { have: HAVE, bag: BAG, out: OUT, bad: BAD, x: X1, n: N, in: IN, bagX: B0 },
    // 一步一個變數（0→1）：in 擺磚、bag 袋子、tx 拿走 x、z 補 3 對、t1 拿走 5 塊 −1、ex 錯法、one 代 x＝1、fl 翻面、n 三包、gp 倒出來排好
    v0: { in: 0, bag: 0, tx: 0, z: 0, t1: 0, ex: 0, one: 0, fl: 0, n: 0, gp: 0 },
    steps: [
      { t: '藍色長條是 x，紅色小方塊是 −1。3x−2 就是 3 條 x 和 2 塊 −1。', v: { in: 1 }, ms: 2200, lin: ['in'] },
      { t: '現在要減掉一整包 (x−5)。包裡有 1 條 x，還有 5 塊 −1，兩種都要拿走。', v: { bag: 1 }, ms: 2600, lin: ['bag'] },
      { t: '先拿走 1 條 x，手上剩 2 條。', v: { tx: 1 }, ms: 2000, lin: ['tx'] },
      { t: '要拿 5 塊 −1，可是手上只有 2 塊。補 3 對 1 和 −1，每一對合起來是 0，大小不變。', v: { z: 1 }, ms: 3000, lin: ['z'] },
      { t: '拿走 5 塊 −1，留下 3 塊 1。所以 3x−2−(x−5)＝2x＋3。', v: { t1: 1 }, ms: 4600, lin: ['t1'] },
      { t: '常見的錯：只把 x 變號，5 還是減的。這樣不是拿走 5 塊 −1，是又多放 5 塊，變成 2x−7。', v: { ex: 1 }, ms: 5000, lin: ['ex'] },
      { t: '用 x＝1 檢查，原式是 1−(−4)＝5。2x＋3 也是 5，2x−7 卻是 −5，不對。', v: { one: 1 }, ms: 4600, lin: ['one'] },
      { t: '括號前面是減號，整包都要減掉。所以去括號時，每一項都要變號：x 變 −x，−5 變 ＋5。', v: { fl: 1 }, ms: 4800, lin: ['fl'] },
      { t: '換成乘的：3(2x＋1) 就是 3 包，每一包都有 2 條 x 和 1 塊 1。', v: { n: 1 }, ms: 2600, lin: ['n'] },
      { t: '全部倒出來，x 有 6 條，1 也有 3 塊，是 6x＋3。寫成 6x＋1，就漏掉另外兩包的 1 了。', v: { gp: 1 }, ms: 4800, lin: ['gp'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const t = on(x, a, b); return t * t * (3 - 2 * t); }, out = (x, e = 0.06) => 1 - on(x, 0, e), L = h.lerp;
      // 一行算式分塊彈出來：[字, 顏色, 進度]；不彈過頭，才不會碰到隔壁的字
      const eq = (x, y, z, ps, op) => { const w = ps.map(p => h.mathW(p[0], z) + 8); let a = x - w.reduce((m, n) => m + n, 0) / 2; return h.g(op, ps.map((p, i) => { a += w[i]; return p[2] > 0 ? h.g(1, h.math(0, z * 0.36, p[0], { size: z, fill: p[1] }), `translate(${a - w[i] / 2} ${y - z * 0.36}) scale(${Math.min(1, h.back(p[2]))})`) : ''; }).join('')); };
      // 一塊磚：x 藍、1 橘、負的紅；p＝彈出來的進度
      const tile = (x, y, k, p = 1, o = {}) => {
        if (p < 1) return h.pop(x + (o.w || (k.endsWith('x') ? XL : U)) / 2, y + U / 2, p, tile(-(o.w || (k.endsWith('x') ? XL : U)) / 2, -U / 2, k, 1, o));
        const big = k.endsWith('x'), neg = k[0] === '−', w = o.w || (big ? XL : U);
        return h.g(o.op, h.rect(x, y, w, U, { fill: neg ? C.noL : big ? C.blueL : C.priL, c: C.ink, w: 3.5, rx: 8 }) + (o.lab === '' ? '' : h.math(x + w / 2, y + 36.5, o.lab || k, { size: 32, fill: neg ? C.no : big ? C.blue : C.pri })));
      };
      const sack = (x, y, w, ht, op) => h.g(op, h.rect(x + 8, y + 8, w - 16, ht - 8, { fill: C.paper, c: C.ink, w: 4, rx: 22 }) + h.rect(x, y, w, 16, { fill: C.pur, c: C.ink, w: 3.5, rx: 8 }));
      let s = h.band(0, C.purL);

      if (v.ex < 0.03) {
        const xs = i => 14 + 118 * i, one = i => 14 + P * i + (i > 1 ? 8 * (i - 1) : 0), SL = [[510, 2], [456, 2], [537, 1], [483, 1], [429, 1]];   // 袋子裡 5 格：先放下面那排
        const m = E(v.bag, 0, 0.14), z = L(1.6, 1, m);   // 第 1 步手上的磚放大看，袋子來了才讓到左邊
        let g = '', hand = '';
        const head = eq(L(320, 188, m), 50, 44, [['3x', C.blue, on(v.in, 0.3, 0.45)], ['−2', C.no, on(v.in, 0.72, 0.85)]]) + eq(368, 50, 44, [['−', C.pur, on(v.bag, 0.1, 0.25)]]) + eq(508, 50, 44, [['(x−5)', C.pur, on(v.bag, 0.1, 0.25)]]);
        const slot = (x, y, w, t, c, p, go) => h.g(on(p, 0, 0.5), h.rect(x, y, w, U, { c, w: 3, dash: '7 6', rx: 8, op: out(go * 0.1) }) + h.math(x + w / 2, y + 36.5, t, { size: 32, fill: c, op: out(go) }));
        g += head + h.pop(508, 170, on(v.bag, 0, 0.2), sack(-128, -106, 256, 208)) + slot(452, Y(0), XL, 'x', C.blue, on(v.bag, 0.3, 0.45), v.tx) + SL.map((q, i) => slot(q[0], Y(q[1]), U, '−1', C.no, on(v.bag, 0.45 + (4 - i) * 0.07, 0.55 + (4 - i) * 0.07), v.t1)).join('');
        for (let i = 2; i < 5; i++) g += h.rect(one(i) - 4, Y(1) - 5, U + 8, 116, { c: C.pur, w: 4, dash: '8 6', rx: 12, op: on(v.z, 0.1 + (i - 2) * 0.22, 0.2 + (i - 2) * 0.22) * out(v.t1) });
        for (let i = 0; i < 3; i++) hand += tile(i < 2 ? xs(i) : L(xs(2), 452, E(v.tx, 0.08, 0.6)), Y(0), 'x', on(v.in, i * 0.11, 0.14 + i * 0.11));
        const pair = i => on(v.z, 0.03 + (i - 2) * 0.22, 0.17 + (i - 2) * 0.22);
        for (let i = 2; i < 5; i++) g += tile(one(i), Y(2) - 56 * E(v.t1, 0.7, 0.8), '1', pair(i));
        for (let i = 0; i < 5; i++) {   // 先平平滑過去，進了袋子才往下放
          const q = 4 - i, t = E(v.t1, 0.05 + q * 0.125, 0.17 + q * 0.125), [sx, r] = SL[q];
          hand += tile(L(one(i), sx, on(t, 0, 0.85)), L(Y(1), Y(r), on(t, 0.8, 1)), '−1', i < 2 ? on(v.in, 0.48 + i * 0.12, 0.62 + i * 0.12) : pair(i));
        }
        g += m < 1 ? h.g(1, hand, `translate(${(L(40, 14, m) - 14 * z).toFixed(1)} ${(L(84, 92, m) - 92 * z).toFixed(1)}) scale(${z.toFixed(3)})`) : hand;
        g += eq(320, 328, 40, [['3 條 x', C.blue, on(v.in, 0.34, 0.48)], ['，', C.ink, on(v.in, 0.75, 0.9)], ['2 塊 −1', C.no, on(v.in, 0.75, 0.9)]], out(v.bag)) + eq(320, 328, 40, [['兩種都要拿走', C.pur, on(v.bag, 0.86, 1)]], out(v.tx)) + eq(320, 328, 40, [['手上剩 2 條 x', C.blue, on(v.tx, 0.68, 0.85)]], out(v.z));
        g += eq(320, 328, 40, [['1 和 −1 合起來是 0', C.pur, on(v.z, 0.76, 0.9)]], out(v.t1)) + eq(320, 328, 42, [['3x−2−(x−5)', C.ink, on(v.t1, 0.82, 0.92)], ['＝', C.ink, on(v.t1, 0.82, 0.92)], ['2x', C.blue, on(v.t1, 0.82, 0.92)], ['＋3', C.pri, on(v.t1, 0.82, 0.92)]]);
        s += h.g(out(v.ex, 0.03), g);
      } else if (v.fl < 0.03) {
        // 上排＝錯的 2x−7：3 條 x 拿走 1 條，再多掉進 5 塊 −1；代 x＝1 以後，每條 x 縮成跟 1 一樣長，下排拿對的 2x＋3 來比
        const w = L(96, U, E(v.one, 0.2, 0.34)), lab = w < 73 ? '1' : 'x', go = E(v.ex, 0.22, 0.36), q0 = 22 + (3 - E(v.ex, 0.36, 0.42)) * (w + 4), gone = 1 - 0.45 * on(v.one, 0.38, 0.46), o6 = out(v.one);
        let g = '';
        for (let i = 0; i < 2; i++) g += tile(20 + i * (w + 4), 112, 'x', on(v.ex, 0.02 + i * 0.01, 0.07 + i * 0.01), { w, lab, op: gone });
        g += tile(220, 112 + 110 * go, 'x', on(v.ex, 0.04, 0.09), { w, op: 1 - on(go, 0.5, 1) });
        for (let i = 0; i < 7; i++) { const t = i < 2 ? 1 : E(v.ex, 0.38 + i * 0.05, 0.48 + i * 0.05); if (t > 0) g += tile(q0 + i * P, 112 - 50 * (1 - t), '−1', i < 2 ? on(v.ex, 0.04 + i * 0.01, 0.09 + i * 0.01) : 1, { op: i < 2 ? gone : t }); }
        g += h.g(o6, eq(320, 52, 44, [['3x', C.blue, on(v.ex, 0.06, 0.14)], ['−2', C.no, on(v.ex, 0.06, 0.14)], ['−x', C.blue, on(v.ex, 0.2, 0.27)], ['−5', C.no, on(v.ex, 0.44, 0.52)]]) + h.span(q0 + 2 * P, q0 + 7 * P - 4, 180, '又多放 5 塊 −1', { down: 1, size: 36, c: C.no, op: on(v.ex, 0.78, 0.84) }) + eq(320, 316, 44, [['3x−2−(x−5)＝2x−7 ✗', C.no, on(v.ex, 0.86, 1)]]));
        g += eq(320, 52, 42, [['x＝1，', C.blue, on(v.one, 0.05, 0.13)], ['原式 1−(−4)＝5', C.ink, on(v.one, 0.09, 0.18)]]) + eq(262, 206, 38, [['2x−7', C.no, on(v.one, 0.1, 0.2)]]) + eq(574, 152, 46, [['＝−5', C.no, on(v.one, 0.48, 0.56)]]) + eq(562, 206, 38, [['不是 5', C.no, on(v.one, 0.54, 0.62)]]);
        for (let i = 0; i < 5; i++) g += tile(20 + i * P, 236, i < 2 ? 'x' : '1', on(v.one, 0.62 + i * 0.04, 0.7 + i * 0.04), { w: U, lab: '1' });
        g += eq(153, 332, 38, [['2x＋3', C.ok, on(v.one, 0.64, 0.74)]]) + eq(574, 276, 46, [['＝5', C.ok, on(v.one, 0.84, 0.92)]]) + eq(574, 332, 42, [['✓', C.ok, on(v.one, 0.9, 1)]]);
        s += h.g(out(v.fl, 0.03), g);
      } else if (v.n < 0.05) {
        // 袋子裡的磚一塊一塊掉下來，半路翻面，正負就換了
        let g = h.pop(317, 120, on(v.fl, 0.02, 0.07), sack(-226, -50, 452, 102)), low = '';
        for (let i = 0; i < 6; i++) {
          const w = i ? U : XL, x = i ? 243 + (i - 1) * P : 125, k = i ? on(v.fl, 0.34 + i * 0.08, 0.46 + i * 0.08) : on(v.fl, 0.16, 0.36), q = Math.cos(k * Math.PI);
          g += tile(x, 104, i ? '−1' : 'x', on(v.fl, 0.02, 0.07), { op: 1 - 0.45 * on(k, 0, 0.3) });
          if (k > 0) low += h.g(1, tile(-w / 2, 0, q < 0 ? (i ? '1' : '−x') : i ? '−1' : 'x', 1, { lab: q > -0.9 ? '' : null }), `translate(${x + w / 2} ${L(104, 226, E(k, 0, 1)).toFixed(1)}) scale(${Math.max(0.06, Math.abs(q)).toFixed(3)} 1)`);
        }
        g += low + eq(320, 48, 44, [['−(x−5)', C.pur, on(v.fl, 0.02, 0.07)], ['＝', C.ink, on(v.fl, 0.86, 0.94)], ['−x', C.no, on(v.fl, 0.86, 0.94)], ['＋5', C.pri, on(v.fl, 0.86, 0.94)]]) + eq(320, 332, 40, [['每一塊都翻面，正負交換', C.pur, on(v.fl, 0.12, 0.22)]]);
        s += h.g(out(v.n, 0.05), g);
      } else {
        // 三包一樣的；倒出來：先把 1 往右排，x 再靠左
        const w = 130, a = E(v.gp, 0.46, 0.64), up = E(v.gp, 0.66, 0.74); let g = '', t = '';
        for (let c = 0; c < N; c++) {
          const x = 17 + 206 * c, p = on(v.n, 0.04 + c * 0.25, 0.12 + c * 0.25), b = E(v.gp, 0.08 + (2 - c) * 0.12, 0.2 + (2 - c) * 0.12);
          g += h.g(1 - on(v.gp, 0, 0.08), h.pop(x + 97, 170, p, sack(-97, -100, 194, 200)));
          for (let r = 0; r < IN[0]; r++) t += tile(L(x + 32, 14 + 134 * c, a), 98 + P * r, 'x', on(v.n, 0.06 + c * 0.25 + r * 0.04, 0.16 + c * 0.25 + r * 0.04), { w });
          t += tile(L(x + 72, 448 + 56 * c, b), 98 + P * 2 - 81 * up, '1', on(v.n, 0.2 + c * 0.24, 0.32 + c * 0.24));
          if (c) t += h.rect(443 + 56 * c, 120, 60, 60, { c: C.no, w: 5, dash: '8 6', rx: 12, op: on(v.gp, 0.88, 0.94) });
        }
        g += t + eq(320, 48, 44, [['3(2x＋1)', C.pur, on(v.n, 0.04, 0.1)]], v.gp > 0.02 ? 0 : 1) + eq(320, 48, 44, [['3(2x＋1)', C.pur, v.gp > 0.02 ? 1 : 0], ['＝', C.ink, on(v.gp, 0.76, 0.84)], ['6x', C.blue, on(v.gp, 0.76, 0.84)], ['＋3', C.pri, on(v.gp, 0.76, 0.84)]]);
        g += eq(320, 330, 40, [['每一包都有 2 條 x 和 1 塊 1', C.pur, on(v.n, 0.84, 1)]], out(v.gp)) + h.span(14, 412, 216, '6 條 x', { down: 1, size: 38, c: C.blue, op: on(v.gp, 0.66, 0.74) }) + h.span(448, 610, 216, '3 塊 1', { down: 1, size: 38, c: C.pri, op: on(v.gp, 0.74, 0.82) });
        g += eq(320, 332, 40, [['3(2x＋1)＝6x＋1 ✗', C.no, on(v.gp, 0.88, 1)]]);
        s += g;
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
