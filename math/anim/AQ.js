/* anim/AQ.js — 🎬 AQ 減負數（七上 1-2）：正片＝有 1 元、負片＝欠 1 元；2−(−3) 沒有負片可以拿，先放進 3 對一正一負，再拿走 3 張負片，剩 5；不是 2−3＝−1；−2−4＝−6。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const ADD = [5, 3], SUB = [2, 3], NEG = [2, 4];   // 5＋(−3)、2−(−3)、−2−4
  const R = 32, X = i => 136 + i * 92, Y1 = 116, Y2 = 184;   // 片子的半徑、第 i 欄、正片那排、負片那排
  const S = {
    id: 'AQ', title: '減負數：拿走欠債反而變多', icon: '🔴', H: 400,
    key: { add: ADD, sub: SUB, neg: NEG, r: R },
    v0: { p: 0 },                                   // p＝演到第幾步；一步裡面的先後在 draw 裡用 t(從, 到) 排
    steps: [
      { t: '藍色正片是有 1 元，紅色負片是欠 1 元。一正一負碰在一起，剛好抵消成 0。', v: { p: 1 }, ms: 2000, lin: ['p'] },
      { t: '5＋(−3)：5 張正片、3 張負片。抵消 3 對，剩下 2 張正片，所以是 2。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '換成 2−(−3)，要拿走 3 張負片。可是現在只有 2 張正片，沒有負片可以拿！', v: { p: 3 }, ms: 2000, lin: ['p'] },
      { t: '那就放進 3 對「一正一負」。每一對都是 0，所以整堆還是 2。', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '現在有負片了。拿走 3 張負片，剩下 5 張正片。', v: { p: 5 }, ms: 2400, lin: ['p'] },
      { t: '拿走欠的 3 元，跟多了 3 元一樣。減 −3 就是加 3，所以 2−(−3)＝2＋3＝5。', v: { p: 6 }, ms: 1800, lin: ['p'] },
      { t: '錯法：把 2−(−3) 看成 2−3，算出 −1。那是拿走 3 元，不是拿走欠的 3 元。', v: { p: 7 }, ms: 2600, lin: ['p'] },
      { t: '−2−4：原本欠 2 元，再花掉 4 元，一共欠 6 元。所以是 −6，不是 2，也不是 −2。', v: { p: 8 }, ms: 2600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, t = (a, b) => { const x = h.clamp01((p - a) / (b - a)); return x * x * (3 - 2 * x); };
      const chip = (x, y, neg, op, r) => h.g(op, h.circ(x, y, r || R, { fill: neg ? C.noL : C.blueL, c: neg ? C.no : C.blue, w: 4 }) + h.text(x, y + 10, neg ? '−1' : '1', { size: r ? 24 : 30, fill: neg ? C.no : C.blue }));
      const hole = (x, y, neg, op, r = R) => h.path(`M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`, { c: neg ? C.no : C.blue, w: 3, dash: '7 7', op });   // 空位：片子被拿走，或根本沒有
      const pair = (x, op, zero) => h.g(op, h.rect(x - 40, Y1 - 40, 80, 148, { c: C.mute, w: 3, dash: '7 7', rx: 40 }) + (zero ? h.text(x, (Y1 + Y2) / 2 + 13, '0', { size: 36, op: zero }) : ''));
      const eq = (n, s, k) => h.g(t(n - 0.25, n - 0.08) * (1 - t(n, n + 0.12)), h.rect(70, 314, 500, 74, { fill: C[(k || 'ok') + 'L'], c: C[k || 'ok'], rx: 14 }) + h.math(320, 364, s, { size: 38 }));
      let s = h.circ(76, 32, 15, { fill: C.blueL, c: C.blue, w: 3 }) + h.text(102, 41, '正片＝有 1 元', { size: 26, anchor: 'start', fill: C.blue }) + h.circ(366, 32, 15, { fill: C.noL, c: C.no, w: 3 }) + h.text(392, 41, '負片＝欠 1 元', { size: 26, anchor: 'start', fill: C.no });
      // ① 一正一負＝0
      if (p < 1.2) {
        const k = t(0.2, 0.6), z = t(0.6, 0.75);
        s += h.g(1 - t(1, 1.12), h.rect(320 - 80, 122, 160, 96, { c: C.mute, w: 3, dash: '7 7', rx: 48, op: z }) + chip(h.lerp(150, 284, k), 170, 0, 1) + chip(h.lerp(490, 356, k), 170, 1, 1) + h.text(320, 268, '抵消，變成 0', { size: 32, op: z }));
      }
      // ② 5＋(−3)：右邊 3 對抵消，左邊 2 張留給下一步
      const D = ADD[0] - ADD[1], put = i => 3 + 0.18 * (i - D);
      if (p > 1.1 && p < 2.2) {
        const g = t(1.12, 1.25), up = t(1.35, 1.6), gone = t(1.66, 1.8), z = 1 - t(2, 2.12);
        for (let i = D; i < ADD[0]; i++) s += h.g(g * z, chip(X(i), Y1, 0, 1 - gone) + chip(X(i), h.lerp(262, Y2, up), 1, 1 - gone) + pair(X(i), t(1.58, 1.66), t(1.8, 1.9)));
      }
      // ②～⑥ 同一堆片子：原本 2 張正片一直在
      if (p > 1.1 && p < 6.2) {
        let g = '';
        for (let i = 0; i < D; i++) g += chip(X(i), Y1, 0, t(1.12, 1.25));
        const q3 = t(2.3, 2.5) * (1 - t(3, 3.1)), out = t(4.25, 4.75), lift = Math.sin(Math.PI * t(5.2, 5.7));
        for (let i = D; i < D + SUB[1]; i++) {
          const a = t(put(i) + 0.12, put(i) + 0.34), dy = (1 - a) * 70, box = t(put(i) + 0.3, put(i) + 0.4) * (1 - t(4, 4.12));
          g += h.g(q3, hole(X(i), Y2, 1, 1) + h.text(X(i), Y2 + 12, '？', { size: 32, fill: C.no }));
          if (p > 3) g += pair(X(i), box) + h.text(X(i), 262, '0', { size: 32, op: box }) + chip(X(i), Y1 + dy - 14 * lift, 0, a) + hole(X(i), Y2, 1, t(4.3, 4.5) * (1 - t(5, 5.12))) + chip(X(i), Y2 + dy + 76 * out, 1, a * (1 - t(4.55, 4.75)));
        }
        g += h.text(X(3), 262, '沒有負片可以拿', { size: 30, fill: C.no, op: t(2.5, 2.65) * (1 - t(3, 3.1)) });
        g += h.text(X(3), 262, '拿走 3 張負片', { size: 30, fill: C.no, op: t(4.78, 4.9) * (1 - t(5, 5.12)) });
        g += h.g(t(5.2, 5.4), h.span(X(0) - R, X(D - 1) + R, 172, '原本 2', { down: 1, size: 28, c: C.blue }) + h.span(X(D) - R, X(4) + R, 172, '多了 3', { down: 1, size: 28, c: C.ok })) + h.text(320, 266, '少欠 3 元，就是多 3 元', { size: 30, op: t(5.5, 5.65) });
        s += h.g(1 - t(6, 6.12), g);
      }
      s += eq(1, '1＋(−1)＝0') + eq(2, '5＋(−3)＝2') + eq(3, '2−(−3)＝？', 'no') + eq(4, '2＋0＋0＋0＝2', 'blue') + eq(5, '2−(−3)＝5') + eq(6, '2−(−3)＝2＋3＝5') + eq(8, '−2−4＝−6');
      // ⑦ 左邊拿走錢、右邊拿走欠的錢
      if (p > 6.1 && p < 7.2) {
        const xs = (c, i) => c - 104 + i * 52, k = t(6.4, 6.6), n = t(6.6, 6.75);
        const half = (c, col, a, b, d, e) => h.rect(c - 144, 64, 288, 324, { fill: C[col + 'L'], c: C[col], w: 3, rx: 14 }) + h.math(c, 112, a, { size: 34 }) + h.text(c, 238, b, { size: 28 }) + h.text(c, 278, d, { size: 28, op: t(6.65, 6.8) }) + h.math(c, 354, e, { size: 46, fill: C[col], op: t(6.75, 6.9) });
        let g = half(164, 'no', '✗ 2−3', '拿走 3 元', '不夠，變成欠 1 元', '−1') + half(476, 'ok', '✓ 2−(−3)', '拿走欠的 3 元', '變成有 5 元', '5');
        for (let i = 0; i < SUB[0]; i++) g += hole(xs(164, i + 1), 166, 0, k, 23) + chip(xs(164, i + 1), 166, 0, 1 - k, 23) + chip(xs(476, i), 166, 0, 1, 23);
        g += chip(xs(164, 3), 166, 1, n, 23);
        for (let i = SUB[0]; i < SUB[0] + SUB[1]; i++) g += chip(xs(476, i), 166, 0, n, 23);
        s += h.g(t(6.12, 6.28) * (1 - t(7, 7.12)), g);
      }
      // ⑧ −2−4：全部都是負片
      if (p > 7.1) {
        const xx = i => 100 + i * 88; let g = '';
        for (let i = 0; i < NEG[0] + NEG[1]; i++) { const b = 7.3 + 0.07 * (i - NEG[0]), a = i < NEG[0] ? 1 : t(b, b + 0.15); g += chip(xx(i), 130 + 60 * (1 - a), 1, a); }
        g += h.span(xx(0) - R, xx(1) + R, 184, '原本欠 2', { down: 1, size: 28, c: C.no }) + h.span(xx(2) - R, xx(5) + R, 184, '再欠 4', { down: 1, size: 28, c: C.no, op: t(7.65, 7.75) }) + h.text(320, 280, '沒有正片可以抵消，越欠越多', { size: 28, op: t(7.7, 7.85) });
        s += h.g(t(7.12, 7.27), g);
      }
      return s;
    },
    prac: [
      { q: '(−4)−(−7)＝？', calc: { f: 'sub', a: -4, b: -7 }, opts: ['−11', '3', '−3'], ans: 1,
        why: '減 −7 就是加 7：−4＋7＝3。−11 是把它看成 −4−7，沒有變成加；−3 是知道要抵消，但正負號寫反了，7 張正片比較多，剩下的是正的。' },
      { q: '(−6)−3＝？', calc: { f: 'sub', a: -6, b: 3 }, opts: ['−3', '3', '−9', '9'], ans: 2,
        why: '原本欠 6 元，再花掉 3 元，變成欠 9 元，所以是 −9。−3 是算成 −6＋3；3 是沒看負號，算成 6−3；9 是欠的錢加對了，但忘了寫負號。' },
      { q: '晚上 −5 度，中午 4 度。中午比晚上高幾度？', calc: { f: 'sub', a: 4, b: -5 }, fields: [{ suf: '度', t: 'num', neg: 1 }], ans: [9],
        why: '中午減晚上：4−(−5)＝4＋5＝9 度。寫 −1 是看成 4−5；寫 1 是看成 5−4。從 −5 升到 0 就有 5 度，再升 4 度，一共 9 度。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AQ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
