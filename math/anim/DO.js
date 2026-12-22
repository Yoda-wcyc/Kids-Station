/* anim/DO.js — 🎬 DO 二次函數 y＝ax²（九下 1-1）：描點、不能用直線連、a 的大小決定胖瘦、正負決定向上向下。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const XS = [-2, -1, 0, 1, 2], X5 = 2, AS = [2, 1, 0.5], YM = 8;   // 描的點；第 5 步比哪個 x；三條的 a；第 6 步都畫到 y＝8
  const S = {
    id: 'DO', title: '二次函數：a 決定開口', icon: '⛲', H: 410,
    key: { xs: XS, x5: X5, as: AS, ym: YM, neg: -3, up: { ox: 166, oy: 362, u: 34 }, mid: { ox: 166, oy: 206, u: 32 } },
    // p＝第幾步；x＝正方形邊長；k＝點一個一個出來；z＝點從直線掉到真的位置；n＝描密、連成曲線；r＝三個高度分開；w＝三條往兩邊長；f、g＝翻下去；e＝最後一張長出來
    v0: { p: 1, x: 1, k: 0, z: 0, n: 0, r: 0, w: 0, f: 0, g: 0, e: 0 },
    steps: [
      { t: '正方形的邊長是 x，面積就是 y＝x^{2}。y 由 x 的平方決定，這種關係叫二次函數。', v: { x: 3 }, ms: 1800 },
      { t: '邊長不能是負的，但 y＝x^{2} 的 x 可以。x 是 −2、−1、0、1、2，y 是 4、1、0、1、4，一個一個點上去。', v: { p: 2, k: 1 }, ms: 1800, lin: ['k'] },
      { t: '用直線連就錯了！放大看 x＝[[1/2]]：直線在 [[1/2]] 的高度，可是 ([[1/2]])^{2}＝[[1/4]]，點在線的下面。', v: { p: 3, z: 1 }, ms: 1800 },
      { t: '點越描越密，看起來是一條曲線，叫拋物線。x 和 −x 的平方一樣，所以左右對稱；平方最小是 0，最低點是 (0, 0)。', v: { p: 4, n: 1 }, ms: 2800, lin: ['n'] },
      { t: '前面多乘一個數 a 呢？一樣是 x＝2：x^{2} 是 4，2x^{2} 是 8，[[1/2]]x^{2} 是 2。', v: { p: 5, r: 1 }, ms: 1500 },
      { t: '都畫到 8 那麼高。2x^{2} 長得快，所以比較瘦；[[1/2]]x^{2} 長得慢，所以開口比較大。', v: { p: 6, w: 1 }, ms: 2000 },
      { t: '換成負的 y＝−x^{2}，每個點都翻到下面。開口變成向下，(0, 0) 變成最高點。', v: { p: 7, f: 1 }, ms: 1800 },
      { t: '別說 −3 比 1 小，−3x^{2} 開口就比較大！把它翻上來比，3 比 1 大，長得更快，所以比較瘦。', v: { p: 8, g: 1 }, ms: 2000 },
      { t: '正負決定開口向上還是向下。不管正負號，數字越大越瘦，數字越小越胖。', v: { p: 9, e: 1 }, ms: 1800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, L = h.lerp, H2 = '[[1/2]]';
      const on = (a, b) => c1(Math.min((v.p - a) * 2.2, ((b || a) - v.p) * 2.2) + 1);
      const M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      const T = (y, s, o) => M(500, y, s, 26, o);                      // 右邊的字
      const K = S.key, sq = x => x * x;
      const cur = (P, a, lim, o) => lim > 0.01 ? P.fn(x => a * x * x, Object.assign({ from: -lim, to: lim }, o)) : '';
      let s = '';
      if (on(1, 6)) {
        const P = h.plane(K.up.ox, K.up.oy, K.up.u, [-4, 4], [0, 9]);
        s += P.draw({ lab: 2, op: on(1, 6) });
        if (on(1)) {   // 邊長 x 的正方形，和它在圖上的點
          const u = 46, sx = v.x * u, x0 = 430, y0 = 250;
          s += h.g(on(1), P.dot(v.x, sq(v.x), '', { guide: 1 }) + h.rect(x0, y0 - sx, sx, sx, { fill: C.priL, c: C.pri, w: 3 }) + [1, 2, 3].map(i => i < v.x - 0.01 ? h.line(x0 + i * u, y0 - sx, x0 + i * u, y0, { c: C.pri, w: 1.5 }) + h.line(x0, y0 - i * u, x0 + sx, y0 - i * u, { c: C.pri, w: 1.5 }) : '').join('')
            + M(x0 + sx / 2, y0 + 30, '邊長 x', 26) + T(326, `x＝${h.n(v.x, 1)}`) + T(368, `y＝x^{2}＝${h.n(sq(v.x), 1)}`, { fill: C.pri }));
        }
        if (on(2, 3)) s += h.g(on(2, 3), XS.map((x, i) => P.dot(x, sq(x), '', { op: c1(v.k * 6 - i) })).join(''));
        if (on(2)) s += h.g(on(2), XS.map((x, i) => T(80 + i * 60, `x＝${h.n(x)}，y＝${h.n(sq(x))}`, { op: c1(v.k * 6 - i) })).join(''));
        if (on(3)) {   // 右邊把 0～1 放大
          const Z = h.plane(400, 324, 200, [0, 1], [0, 1]), a = P.at(0, 1), b = P.at(1, 0), y = L(0.5, 0.25, v.z);
          s += h.g(on(3), XS.slice(1).map((x, i) => P.seg(XS[i], sq(XS[i]), x, sq(x), { c: C.no, w: 4, dash: '9 7' })).join('')
            + h.rect(a[0], a[1], b[0] - a[0], b[1] - a[1], { c: C.pur, w: 3 }) + h.line(b[0], a[1], 400, 124, { c: C.pur, w: 2, dash: '5 6' }) + h.line(b[0], b[1], 400, 324, { c: C.pur, w: 2, dash: '5 6' })
            + h.rect(400, 124, 200, 200, { fill: C.paper, c: C.pur, w: 3 }) + Z.seg(0, 0, 1, 1, { c: C.no, w: 4, dash: '9 7' }) + Z.seg(0.5, 0, 0.5, 0.5, { c: C.mute, w: 2.5, dash: '6 6' })
            + Z.dot(0.5, 0.5, '', { c: C.no, open: 1 }) + Z.dot(0.5, y, '', { c: C.ok, r: 9, op: c1(v.z * 4) }) + Z.dot(0, 0) + Z.dot(1, 1)
            + M(448, 196, `直線 ${H2}`, 24, { fill: C.no }) + M(554, 292, '真的 [[1/4]]', 24, { fill: C.ok, op: c1(v.z * 4 - 3) }) + M(400, 354, '0', 24) + M(600, 354, '1', 24) + M(500, 366, H2, 24) + M(500, 84, '放大 0 到 1 這一格', 26, { fill: C.pur }));
        }
        if (on(4)) {
          const D = Array.from({ length: 25 }, (_, i) => -3 + i / 4);
          s += h.g(on(4), cur(P, 1, 3 * c1(v.n * 2 - 1)) + D.map((x, i) => P.dot(x, sq(x), '', { r: XS.includes(x) ? 7 : 4.5, op: XS.includes(x) ? 1 : c1(v.n * 2 * 26 - i) })).join('')
            + h.g(c1(v.n * 6 - 5), P.seg(-1.75, sq(1.75), 1.75, sq(1.75), { c: C.pur, w: 3, dash: '7 6' }) + [-1.75, 1.75].map(x => P.dot(x, sq(x), '', { c: C.pur })).join('') + P.dot(0, 0, '', { c: C.ok, r: 9 }) + T(120, '拋物線', { size: 32, fill: C.pri }) + T(190, '左右對稱', { fill: C.pur }) + T(260, '最低點 (0, 0)', { fill: C.ok })));
        }
        const col = [C.blue, C.pri, C.ok], nm = ['2x^{2}', 'x^{2}', H2 + 'x^{2}'];
        if (on(5)) s += h.g(on(5), P.seg(X5, 0, X5, 9, { c: C.mute, w: 3, dash: '7 6' }) + cur(P, 1, 3, { op: 0.35 })
          + AS.map((a, i) => { const y = L(1, a, v.r) * sq(X5); return P.dot(X5, y, a === 1 || v.r > 0.9 ? h.n(a * sq(X5)) : '', { c: col[i], r: 9, dx: 20, dy: -17, size: 26 }); }).join('')
          + T(70, 'x＝2 的時候', { fill: C.mute }) + ['2×4＝8', '2×2＝4', H2 + '×4＝2'].map((t, i) => T(144 + i * 84, nm[i] + '：' + t, { fill: col[i], op: i === 1 ? 1 : c1(v.r * 4 - 3) })).join(''));
        if (on(6)) s += h.g(on(6), [[-4, -0.85], [0, 4]].map(([a, b]) => P.seg(a, YM, b, YM, { c: C.mute, w: 3, dash: '7 6' })).join('')
          + AS.map((a, i) => { const l = Math.sqrt(YM / a) * v.w; return cur(P, a, l, { c: col[i] }) + P.dot(-l, a * l * l, '', { c: col[i] }) + P.dot(l, a * l * l, '', { c: col[i] }); }).join('')
          + T(110, 'y＝2x^{2}：瘦', { fill: col[0] }) + T(196, 'y＝x^{2}', { fill: col[1] }) + T(286, `y＝${H2}x^{2}：胖`, { fill: col[2] }));
      }
      if (on(7, 8)) {
        const P = h.plane(K.mid.ox, K.mid.oy, K.mid.u, [-4, 4], [-5, 5]), r5 = Math.sqrt(5), ax = P.at(4, 0), ay = P.at(0, 5);
        s += h.g(on(7, 8), P.draw({ lab: 0, name: 0 }) + [-4, -2, 2, 4].map(n => M(P.at(n, 0)[0], ax[1] + 24, h.n(n), 22, { halo: 1 }) + M(P.at(0, n)[0] - 8, P.at(0, n)[1] + 8, h.n(n), 22, { halo: 1, anchor: 'end', op: n === -2 ? on(7) : 1 })).join('') + M(ax[0] + 30, ax[1] + 8, 'x', 24) + M(ay[0] + 18, ay[1] - 8, 'y', 24));
        if (on(7)) { const t = 1 - 2 * v.f;
          s += h.g(on(7), cur(P, 1, r5, { dash: '9 8', w: 4 }) + XS.map(x => x ? P.seg(x, sq(x), x, t * sq(x), { c: C.mute, w: 2.5, dash: '5 6' }) : '').join('') + (Math.abs(t) > 0.02 ? cur(P, t, r5, { c: C.pur }) : P.seg(-r5, 0, r5, 0, { c: C.pur, w: 5 })) + XS.map(x => P.dot(x, t * sq(x), '', { c: C.pur })).join('')
            + T(80, 'y＝x^{2}', { fill: C.pri }) + T(124, '開口向上', { fill: C.pri }) + T(270, 'y＝−x^{2}', { fill: C.pur, op: c1(v.f * 4 - 3) }) + T(314, '開口向下', { fill: C.pur, op: c1(v.f * 4 - 3) }) + T(358, '最高點 (0, 0)', { fill: C.pur, op: c1(v.f * 4 - 3) })); }
        if (on(8)) { const t = L(-3, 3, v.g), l = Math.sqrt(5 / 3), big = c1(v.g * 4 - 3);
          s += h.g(on(8), cur(P, 1, r5) + cur(P, -3, l, { c: C.no }) + (Math.abs(t) > 0.05 ? cur(P, t, l, { c: C.no, w: 4, dash: '9 8' }) : P.seg(-l, 0, l, 0, { c: C.no, w: 4 })) + h.g(big, P.dot(1, 3, '3', { c: C.no, dx: -17, dy: 16 }) + P.dot(1, 1, '1', { dx: 18, dy: 16 }))
            + T(66, '一樣是 x＝1', { fill: C.mute, op: big }) + T(110, '3 比 1 高', { op: big }) + T(192, 'y＝x^{2}', { fill: C.pri }) + T(262, 'y＝−3x^{2}', { fill: C.no }) + T(306, '✗ 不是比較大', { fill: C.no }) + T(350, '✓ 比較瘦', { fill: C.ok, op: big })); }
      }
      if (on(9)) {
        const u = 24, one = (ox, oy, sg, t1) => { const P = h.plane(ox, oy, u, [-4, 4], sg > 0 ? [0, 8] : [-8, 0]), a = P.at(-4.3, 0), b = P.at(4.6, 0), y0 = P.at(0, sg > 0 ? -0.6 : 0.9), y1 = P.at(0, sg > 0 ? 9 : -8.6);
          return h.arrow(a, b, { w: 3 }) + (sg > 0 ? h.arrow(y0, y1, { w: 3 }) : h.arrow(y1, y0, { w: 3 })) + cur(P, sg * 3, Math.sqrt(8 / 3) * v.e, { c: C.no }) + cur(P, sg / 2, 4 * v.e, { c: C.ok }) + M(ox, 38, t1, 28); };
        s += h.g(on(9), one(165, 278, 1, '正的：開口向上') + one(475, 86, -1, '負的：開口向下')
          + [[165, ''], [475, '−']].map(([x, m]) => M(x, 322, `${m}3x^{2}：瘦`, 26, { fill: C.no }) + M(x, 374, `${m}${H2}x^{2}：胖`, 26, { fill: C.ok })).join(''));
      }
      return s;
    },
    prac: [
      { q: '哪一條拋物線的開口最大，也就是最胖？', calc: { f: 'fat', as: [1, -3, 2, -1 / 3] }, opts: ['y＝x^{2}', 'y＝−3x^{2}', 'y＝2x^{2}', 'y＝−[[1/3]]x^{2}'], ans: 3,
        why: '不管正負號，數字越小越胖：[[1/3]] 最小，所以是 y＝−[[1/3]]x^{2}。選 y＝x^{2} 是漏看了負的那條；選 y＝−3x^{2} 是連負號一起比大小；選 y＝2x^{2} 是以為數字越大開口越大。' },
      { q: 'y＝ax^{2} 的圖形通過 (3, 18)，a 是多少？', calc: { f: 'find-a', x: 3, y: 18 }, fields: [{ lab: 'a＝', t: 'num', neg: 1 }], ans: [2],
        why: '把 x＝3、y＝18 代進去：18＝a×3^{2}＝9a，所以 a＝2。寫 6 是用 18÷3，忘了 x 要先平方。' },
      { q: 'y＝−2x^{2}，x＝−3 的時候，y 是多少？', calc: { f: 'value', a: -2, x: -3 }, opts: ['18', '36', '−18'], ans: 2,
        why: '先平方：(−3)^{2}＝9，再乘 −2，得到 −18。18 是把前面的負號弄丟，或把 (−3)^{2} 算成 −9；36 是先乘再平方：(−2)×(−3)＝6，6^{2}＝36，順序錯了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DO = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
