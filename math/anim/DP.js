/* anim/DP.js — 🎬 DP 拋物線平移（九下 1-2）：y＝(x−3)² 頂點在右邊 (3, 0)，不是左邊；再往上 2；換一條 y＝−2(x＋1)²＋5 找頂點和最大值。不做配方。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const HH = 3, KK = 2, B = { a: -2, h: -1, k: 5 }, XS = [1, 2, 3, 4, 5];   // y＝(x−3)²＋2；第二條 y＝−2(x＋1)²＋5；列表的 x
  const S = {
    id: 'DP', title: '拋物線平移：頂點搬到哪', icon: '🏀', H: 410,
    key: { h: HH, k: KK, b: B, xs: XS, p1: { ox: 160, oy: 362, u: 34 }, p2: { ox: 166, oy: 262, u: 32 } },
    // p＝第幾步；c＝畫出 x²；l＝錯的往左滑；x＝沿著 x 軸找括號變 0；r＝往右；u＝往上；t＝列表；g＝拿原本那條來疊；m＝第二條搬家；q＝沿著第二條走到最高點
    v0: { p: 1, c: 0, l: 0, x: -3, r: 0, u: 0, t: 0, g: 0, m: 0, q: 1 },
    steps: [
      { t: 'y＝x^{2} 的頂點在 (0, 0)。那 y＝(x−3)^{2} 的頂點會在左邊還是右邊？', v: { c: 1 }, ms: 1500 },
      { t: '看到減 3 就往左移，錯了！代 x＝−3，(−3−3)^{2}＝(−6)^{2}＝36，不是 0，頂點不在那裡。', v: { p: 2, l: 1 }, ms: 1600 },
      { t: '平方最小是 0，所以頂點在括號變成 0 的地方。x−3＝0，x 是 3，頂點是右邊的 (3, 0)。', v: { p: 3, x: 3 }, ms: 2000 },
      { t: '每個點都一樣：y 要是 4，本來 x＝2，現在要 x＝5。x 都要多 3，所以整條往右 3。', v: { p: 4, r: 1 }, ms: 1800 },
      { t: '後面再加 2：y＝(x−3)^{2}＋2。每個 y 都多 2，整條往上 2，頂點變成 (3, 2)。', v: { p: 5, u: 1 }, ms: 1500 },
      { t: '列表檢查：x 是 1 到 5，y 是 6、3、2、3、6。左右對稱，對稱軸是 x＝3，最小值是 2。', v: { p: 6, t: 1 }, ms: 1800, lin: ['t'] },
      { t: '把原來的 y＝x^{2} 搬過來，剛好疊在一起。前面的 a 都是 1，只是搬家，胖瘦不變。', v: { p: 7, g: 1 }, ms: 1800 },
      { t: '換一條 y＝−2(x＋1)^{2}＋5。括號要變成 0，x 是 −1，所以頂點是 (−1, 5)，不是 (1, 5)。', v: { p: 8, m: 1 }, ms: 2000 },
      { t: '−2 是負的，開口向下，頂點就是最高的地方。x＝−1 的時候，y 有最大值 5。', v: { p: 9, q: -1 }, ms: 2000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, L = h.lerp, K = S.key, sq = x => x * x;
      const on = (a, b) => c1(Math.min((v.p - a) * 2.2, ((b || a) - v.p) * 2.2) + 1);
      const M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      const T = (y, s, o) => M(518, y, s, 26, o);                      // 右邊的字
      let s = '';
      if (on(1, 7)) {
        const P = h.plane(K.p1.ox, K.p1.oy, K.p1.u, [-4, 6], [0, 8]), par = (a, b, o) => P.fn(x => sq(x - a) + b, o);
        let g = P.draw({ lab: 2 }) + (v.p < 1.5 ? par(0, 0, { from: -2.9, to: 2.9, k: v.c, w: 4, c: C.mute }) : par(0, 0, { w: 4, c: C.mute, dash: '9 8' })) + P.dot(0, 0, '', { c: C.mute, r: 8 });
        g += M(P.at(-2.2, 0)[0], 60, 'y＝x^{2}', 24, { fill: C.mute, op: on(1, 7), halo: 1 });
        if (on(1)) g += h.g(on(1), h.g(c1(v.c * 4 - 3), P.dot(-HH, 0, '？', { c: C.pur, open: 1, size: 32, dy: -30 }) + P.dot(HH, 0, '？', { c: C.pur, open: 1, size: 32, dy: -30 })) + T(150, 'y＝(x−3)^{2}', { fill: C.pur, size: 28 }) + T(200, '頂點在哪？', { fill: C.pur }));
        if (on(2)) g += h.g(on(2), par(-HH * v.l, 0, { c: C.no, to: 2.2 - HH * v.l }) + P.dot(-HH * v.l, 0, '', { c: C.no, r: 10 })
          + T(100, '✗ 往左 3', { fill: C.no, size: 30 }) + h.g(c1(v.l * 4 - 3), T(170, '代 x＝−3') + T(220, '(−3−3)^{2}') + T(270, '＝(−6)^{2}＝36') + T(326, '不是 0', { fill: C.no, size: 30 })));
        if (on(3)) { const x = v.x, X = Math.round(x), hit = c1(1 - (HH - x) * 4);
          g += h.g(on(3), h.arrow(P.at(-HH, 0.9), P.at(Math.max(x, -HH + 0.1), 0.9), { c: C.ok, w: 4 }) + P.dot(x, 0, '', { c: C.ok, r: 10 }) + P.dot(HH, 0, '(3, 0)', { c: C.ok, r: 10, dx: 40, dy: -26, op: hit })
            + T(110, 'y＝(x−3)^{2}', { size: 28 }) + T(180, `x＝${h.n(X)}`) + T(230, `x−3＝${h.n(X - HH)}`, { fill: X === HH ? C.ok : C.no, size: 30 }) + T(296, '頂點 (3, 0)', { fill: C.ok, op: hit })); }
        if (on(4, 7)) {
          const dx = HH * v.r, dy = KK * v.u, two = on(4), up = on(5);
          g += h.g(on(4, 7), par(dx, dy) + P.dot(dx, dy, '', { r: 10 }));
          // 4：同一個高度往右 3；5：每個點往上 2
          if (two) g += h.g(two, [[2, 4], [0, 0], [-1, 1]].map(([x, y]) => (v.r > 0.05 ? h.arrow(P.at(x, y), P.at(x + dx, y), { c: C.ok, w: 4 }) : '') + P.dot(x, y, '', { c: C.mute }) + P.dot(x + dx, y, '')).join('')
            + T(100, 'y＝(x−3)^{2}', { fill: C.pri, size: 28 }) + T(170, 'y＝4 的時候') + T(220, 'x：2 → 5', { fill: C.ok }) + T(290, '往右 3', { fill: C.ok, size: 32, op: c1(v.r * 4 - 3) }));
          if (up) g += h.g(up, [1, 2, 3, 4, 5].map(x => (v.u > 0.05 ? h.arrow(P.at(x, sq(x - HH)), P.at(x, sq(x - HH) + dy), { c: C.ok, w: 4 }) : '') + P.dot(x, sq(x - HH) + dy, '')).join('')
            + T(100, 'y＝(x−3)^{2}＋2', { fill: C.pri }) + T(170, '往上 2', { fill: C.ok, size: 32 }) + T(240, '頂點 (3, 2)', { op: c1(v.u * 4 - 3) }));
          if (on(6)) g += h.g(on(6), P.seg(HH, 0, HH, 8, { c: C.pur, w: 3, dash: '8 7', op: c1(v.t * 6 - 5) }) + P.seg(1, 6, 5, 6, { c: C.pur, w: 2.5, dash: '5 6', op: c1(v.t * 6 - 5) }) + P.seg(2, 3, 4, 3, { c: C.pur, w: 2.5, dash: '5 6', op: c1(v.t * 6 - 5) })
            + XS.map((x, i) => P.dot(x, sq(x - HH) + KK, '', { op: c1(v.t * 6 - i), r: x === HH ? 10 : 8 }) + T(100 + i * 46, `x＝${x}，y＝${sq(x - HH) + KK}`, { op: c1(v.t * 6 - i), fill: x === HH ? C.ok : C.ink })).join('') + T(52, 'y＝(x−3)^{2}＋2', { fill: C.pri }) + T(344, '對稱軸 x＝3', { fill: C.pur, op: c1(v.t * 6 - 5) }));
          if (on(7)) g += h.g(on(7), par(HH * v.g, KK * v.g, { c: C.blue, w: 5, dash: '10 9' }) + P.dot(HH * v.g, KK * v.g, '', { c: C.blue, r: 7 }) + (v.g > 0.05 ? h.arrow(P.at(0, 0), P.at(HH * v.g, KK * v.g), { c: C.blue, w: 3 }) : '')
            + T(120, 'y＝x^{2}', { fill: C.blue }) + T(170, 'y＝(x−3)^{2}＋2', { fill: C.pri }) + T(240, 'a 都是 1') + T(290, '一樣胖', { fill: C.ok, size: 32, op: c1(v.g * 4 - 3) }));
        }
        s += h.g(on(1, 7), g);
      }
      if (on(8, 9)) {
        const P = h.plane(K.p2.ox, K.p2.oy, K.p2.u, [-4, 4], [-3, 6]), num = (x, y, t, a) => M(x, y + 8, t, 22, { anchor: a, halo: 1 }), ax = P.at(4, 0), ay = P.at(0, 6);
        const mx = B.h * c1(v.m * 2), my = B.k * c1(v.m * 2 - 1), f = x => B.a * sq(x - B.h) + B.k;
        let g = P.draw({ lab: 0, name: 0 }) + M(ax[0] + 30, ax[1] + 8, 'x', 24) + M(ay[0] + 18, ay[1] - 8, 'y', 24)
          + [-4, -2, 2, 4].map(x => num(P.at(x, 0)[0], ax[1] + 16, h.n(x))).join('') + [2, 4].map(y => num(P.at(0, y)[0] + 14, P.at(0, y)[1], h.n(y), 'start')).join('')
          + P.fn(x => B.a * sq(x - mx) + my, { c: C.pur }) + T(76, 'y＝−2(x＋1)^{2}＋5', { fill: C.pur });
        if (on(8)) g += h.g(on(8), P.dot(mx, my, '', { c: C.pur, r: 10 }) + h.g(c1(v.m * 6 - 5), P.dot(1, 5, '', { c: C.no, open: 1 }) + M(P.at(1, 5)[0] + 13, P.at(1, 5)[1] - 7, '✗ (1, 5)', 24, { anchor: 'start', fill: C.no, halo: 1 }) + T(150, 'x＋1＝0') + T(196, 'x＝−1') + T(264, '頂點 (−1, 5)', { fill: C.pur })));
        if (on(9)) { const x = v.q, y = f(x), top = c1((1 - (x + 1) * 3)); g += h.g(on(9), P.seg(-4, y, 4, y, { c: C.ok, w: 3, dash: '8 7' }) + P.dot(x, y, '', { c: C.ok, r: 10 }) + T(150, `x＝${h.n(x, 1)}`) + T(196, `y＝${h.n(y, 1)}`, { fill: C.ok }) + h.g(top, T(264, '最高點 (−1, 5)', { fill: C.pur }) + T(316, '最大值 5', { fill: C.ok, size: 32 }))); }
        s += h.g(on(8, 9), g);
      }
      return s;
    },
    prac: [
      { q: 'y＝2(x−4)^{2}−1 的頂點在哪裡？', calc: { f: 'vertex', a: 2, h: 4, k: -1 }, opts: ['(−4, −1)', '(4, 1)', '(4, −1)'], ans: 2,
        why: '括號要是 0，x 是 4；這時候 y＝−1，頂點是 (4, −1)。(−4, −1) 是照抄括號裡的負號，x＝−4 時括號是 −8；(4, 1) 是把後面的減 1 看成加 1。' },
      { q: 'y＝x^{2} 往左移 2、往下移 3，會變成哪一條？', calc: { f: 'shift', dx: -2, dy: -3 }, opts: ['y＝(x＋2)^{2}−3', 'y＝(x−2)^{2}−3', 'y＝(x＋2)^{2}＋3'], ans: 0,
        why: '頂點搬到 (−2, −3)。x＝−2 時括號要是 0，所以是 y＝(x＋2)^{2}−3。y＝(x−2)^{2}−3 的頂點在右邊，左右弄反；y＝(x＋2)^{2}＋3 是往上 3，上下弄反。' },
      { q: 'y＝−(x−2)^{2}＋7 的最大值是多少？', calc: { f: 'max', a: -1, h: 2, k: 7 }, fields: [{ lab: '最大值＝', t: 'num', neg: 1 }], ans: [7],
        why: '開口向下，頂點 (2, 7) 最高，所以最大值是 7。寫 2 是把 x 當成最大值了：2 是「什麼時候」最大，7 才是「最大是多少」。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DP = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
