/* anim/BG.js — 🎬 BG 兩條直線的交點就是解（七下 2-2）：2x−y＝1 和 x＋y＝5 的解描成點、排成兩條直線，交點 (2, 3) 兩條都對；(1, 4) 只對一條；看圖會看不準，要代回去。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const E1 = [2, -1, 1], E2 = [1, 1, 5];                    // [a, b, c]：ax＋by＝c
  const P1 = [[0, -1], [1, 1], [2, 3], [3, 5]], MORE = [[0.5, 0], [1.5, 2], [2.5, 4]], P2 = [[0, 5], [1, 4], [2, 3], [5, 0]];
  const X0 = [2, 3], BAD = [1, 4], NEAR = [2.1, 2.9];       // 交點；只對第二條；看起來很像交點
  const PL = { ox: 70, oy: 290, u: 40 };
  const S = {
    id: 'BG', title: '兩條直線的交點就是解', icon: '✖️', H: 400, look: 2,
    key: { e1: E1, e2: E2, p1: P1, more: MORE, p2: P2, x: X0, bad: BAD, near: NEAR, pl: PL },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '2x−y＝1 有很多組解。先找 4 組，寫成坐標，一個一個描在圖上。', v: { p: 1 }, ms: 4800, lin: ['p'] },
      { t: '再描 (0.5, 0)、(1.5, 2)，也排在一起。把所有的解都描出來，就是一條直線，叫這個方程式的圖形。', v: { p: 2 }, ms: 3400, lin: ['p'] },
      { t: 'x＋y＝5 也找 4 組解：(0, 5)、(1, 4)、(2, 3)、(5, 0)。描出來，是另一條直線。', v: { p: 3 }, ms: 5000, lin: ['p'] },
      { t: '兩條線在 (2, 3) 相交。這個點同時在兩條線上。', v: { p: 4 }, ms: 2400, lin: ['p'] },
      { t: '點在線上，就是代進去會對。x＝2、y＝3 代進去：2×2−3＝1、2＋3＝5，兩條都對。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '兩條式子都對的，就是聯立方程式的解。所以交點 (2, 3) 就是解：x＝2、y＝3。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '小心，(1, 4) 只在第二條線上。代進第一條：2×1−4＝−2，不是 1，所以不是解。', v: { p: 7 }, ms: 3600, lin: ['p'] },
      { t: '看圖會看不準：(2.1, 2.9) 幾乎黏在交點上，代進第一條卻是 1.3。看完圖要代回去檢查。', v: { p: 8 }, ms: 3800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - on(now, 0, 0.06);   // 第 N 步演到 now（0～1）；上一步的東西先退場
      // 彈出來的字，(x, y)＝正中央；parts＝[[字, 顏色], …] 一個字一個顏色，後面可以再空一點
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 + (q[2] || 0) : 0) * z), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      const X = 499, P = h.plane(PL.ox, PL.oy, PL.u, [-1, 6], [-2, 6]), nm = q => `(${h.n(q[0])}, ${h.n(q[1])})`, S1 = '2x−y＝1', S2 = 'x＋y＝5';
      const f1 = x => (E1[2] - E1[0] * x) / E1[1], f2 = x => (E2[2] - E2[0] * x) / E2[1], x0 = P.at(...X0);
      // 第一條一律橘、第二條一律藍、交點綠、錯的紅
      const dot = (q, c, r, op) => { const a = P.at(...q); return h.circ(a[0], a[1], r || 9, { fill: c, c: C.ink, w: 4, op }); };
      // 清單彈出一組，點就從它旁邊飛到圖上；飛到了用虛線對一下兩個軸
      const plot = (ps, t, end, c) => ps.map((q, i) => { const d = end / ps.length, a = 0.1 + i * d, y = 134 + i * 62, k = E(t, a + d * 0.3, a + d * 0.75), m = h.mix([404, y], P.at(...q), k); return pop(X + 12, y, on(t, a, a + d * 0.3), nm(q), 42) + (k >= 1 && t < a + d * 1.2 && t < 0.99 ? P.dot(q[0], q[1], '', { guide: 1, c }) : '') + h.circ(m[0], m[1], 9, { fill: c, c: C.ink, w: 4, op: k > 0 ? 1 : 0 }); }).join('');

      const stage = (n, t) => {
        let g = '';
        if (n < 3) g += pop(X, 58, on(t, 0.01, 0.08) + (n > 1), S1, 52, C.pri);
        if (n === 1) g += plot(P1, t, 0.86, C.pri);
        if (n === 2) {
          g += P1.map(q => dot(q, C.pri)).join('') + MORE.map((q, i) => { const a = P.at(...q); return h.pop(a[0], a[1], on(t, 0.1 + i * 0.14, 0.2 + i * 0.14), h.circ(0, 0, 7, { fill: C.pri, c: C.ink, w: 4 })); }).join('');
          g += pop(X, 134, on(t, 0.07, 0.17), nm(MORE[0]), 42) + pop(X, 196, on(t, 0.21, 0.31), nm(MORE[1]), 42) + pop(X, 280, on(t, 0.78, 0.88), '一條直線', 48, C.pri) + pop(X, 340, on(t, 0.88, 0.98), '方程式的圖形', 38, C.pri);
        }
        if (n === 3) g += h.g(0.55, P1.concat(MORE).map((q, i) => dot(q, C.pri, i < 4 ? 9 : 7)).join('')) + pop(X, 58, on(t, 0.06, 0.1), S2, 52, C.blue) + plot(P2, t, 0.7, C.blue);
        if (n > 3) {   // 交點：圈圈縮到兩條線相交的地方
          const k = n > 4 ? 1 : on(t, 0.06, 0.4), xy = n === 5 ? on(t, 0.04, 0.16) : 1;
          if (n === 5 || n === 6) g += h.g(xy, h.seg(x0, h.mix(x0, P.at(X0[0], 0), xy), { c: C.ok, w: 5, dash: '9 8' }) + h.seg(x0, h.mix(x0, P.at(0, X0[1]), xy), { c: C.ok, w: 5, dash: '9 8' })) + pop(48, x0[1], xy, String(X0[1]), 36, C.ok);
          if (n < 7) g += h.circ(x0[0], x0[1], h.lerp(120, 20, k * (2 - k)) + (n === 6 ? 12 * Math.sin(Math.PI * on(t, 0, 0.2)) : 0), { fill: 'none', c: C.ok, w: 6 });
          g += dot(X0, C.ok, 9, n > 4 ? 1 : on(t, 0.3, 0.4)) + (n < 8 ? pop(x0[0] + 72, x0[1] - 6, n > 4 ? 1 : on(t, 0.4, 0.52), nm(X0), 34, C.ok) : '');
        }
        if (n === 4) g += pop(X, 70, on(t, 0.06, 0.16), S1, 46, C.pri) + pop(X, 136, on(t, 0.14, 0.24), S2, 46, C.blue) + pop(X, 226, on(t, 0.5, 0.64), '交點', 48) + pop(X, 304, on(t, 0.66, 0.84), nm(X0), 66, C.ok);
        if (n === 5) g += pop(X, 56, on(t, 0.06, 0.16), S1, 46, C.pri) + pop(X, 118, on(t, 0.24, 0.38), '2×2−3＝1 ✓', 40) + pop(X, 208, on(t, 0.46, 0.56), S2, 46, C.blue) + pop(X, 270, on(t, 0.62, 0.76), '2＋3＝5 ✓', 40) + pop(X, 346, on(t, 0.84, 0.98), '兩條都對', 48, C.ok);
        if (n === 6) {   // 交點飛過來，變成聯立方程式的解
          const m = h.mix(x0, [X, 252], E(t, 0.26, 0.5));
          g += h.pop(X, 82, on(t, 0.06, 0.18), h.rect(-116, -62, 232, 124, { fill: C.paper, c: C.ink, w: 4, rx: 14 })) + pop(X, 82, on(t, 0.06, 0.18), `{{${S1};${S2}}}`, 42) + h.arrow([X, 152], [X, 152 + 34 * on(t, 0.18, 0.26)], { w: 6, s: 16 });
          g += (t > 0.26 && t < 0.52 ? h.circ(m[0], m[1], 12, { fill: C.ok, c: C.ink, w: 4 }) : '') + h.pop(X, 252, on(t, 0.5, 0.66), h.rect(-90, -58, 180, 116, { fill: C.okL, c: C.ok, w: 5, rx: 14 })) + pop(X, 252, on(t, 0.5, 0.66), '{{x＝2;y＝3}}', 42) + pop(X, 354, on(t, 0.8, 0.95), '交點＝解', 48, C.ok);
        }
        if (n === 7) {   // 沿著藍線滑到 (1, 4)：還在藍線上，離開橘線了
          const k = E(t, 0.1, 0.4), a = P.at(...BAD);
          g += dot(h.mix(X0, BAD, k), C.no, 9, on(t, 0.06, 0.1)) + pop(a[0] + 24, a[1] - 38, on(t, 0.4, 0.48), nm(BAD), 34, C.no);
          g += pop(X, 56, on(t, 0.06, 0.16) * (1 - on(t, 0.42, 0.46)), nm(BAD), 54, C.no) + pop(X, 56, on(t, 0.47, 0.54), S2, 46, C.blue) + pop(X, 112, on(t, 0.54, 0.62), '1＋4＝5 ✓', 40) + pop(X, 196, on(t, 0.66, 0.74), S1, 46, C.pri) + pop(X, 252, on(t, 0.74, 0.82), '2×1−4＝−2', 40) + pop(X, 300, on(t, 0.82, 0.9), '不是 1', 40, C.no) + pop(X, 354, on(t, 0.9, 1), '不是解 ✗', 46, C.no);
        }
        if (n === 8) {   // 放大鏡：交點旁邊的 (2.1, 2.9)，放大才看得出沒在橘線上
          const k = E(t, 0.06, 0.34), c = h.mix(x0, [X, 110], k), R = h.lerp(14, 96, k), Z = h.lerp(PL.u, 440, k), ch = (dx, dy, col) => { const L = Math.hypot(dx, dy), a = dx / L * R, b = dy / L * R; return h.line(c[0] - a, c[1] + b, c[0] + a, c[1] - b, { c: col, w: 7 }); };
          g += dot(NEAR, C.no, 6) + h.seg(x0, c, { w: 4 }) + h.circ(c[0], c[1], R, { fill: C.paper }) + ch(1, 2, C.pri) + ch(1, -1, C.blue) + h.circ(c[0], c[1], R, { fill: 'none', c: C.ink, w: 6 }) + h.circ(c[0], c[1], 11, { fill: C.ok, c: C.ink, w: 4 }) + h.circ(c[0] + (NEAR[0] - X0[0]) * Z, c[1] - (NEAR[1] - X0[1]) * Z, 11, { fill: C.no, c: C.ink, w: 4 });
          g += pop(168, 246, on(t, 0.06, 0.12), nm(X0), 32, C.ok) + pop(X, 238, on(t, 0.06, 0.14), nm(NEAR), 42, C.no) + pop(X, 286, on(t, 0.54, 0.64), '2.1＋2.9＝5 ✓', 34) + pop(X, 330, on(t, 0.72, 0.82), '2×2.1−2.9', 36) + pop(X, 370, on(t, 0.82, 0.94), '＝1.3，不是 1', 36, C.no);
        }
        return g;
      };
      let s = h.band(0, C.blueL) + h.rect(-900, -20, 1262, 440, { fill: C.paper, c: C.ink, w: 4 });
      s += P.fn(f1, { from: -0.25, to: 3.5, k: N < 2 ? 0 : N === 2 ? on(now, 0.52, 0.78) : 1, c: C.pri, w: 7, op: N === 3 ? h.lerp(1, 0.55, on(now, 0, 0.06)) : 1 });
      s += P.fn(f2, { from: -0.4, to: 5.5, k: N < 3 ? 0 : N === 3 ? on(now, 0.82, 0.98) : 1, c: C.blue, w: 7 });   // 線先畫，刻度的數字才不會被蓋住
      s += P.draw({ lab: 2, size: 32, name: 0 }) + h.text(344, 300, 'x', { size: 34 }) + h.text(94, 36, 'y', { size: 34 }) + h.text(50, 322, 'O', { size: 32 });
      return s + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: '直線 x−y＝1 和 x＋y＝7 的交點坐標是？', calc: { f: 'cross', a: [1, -1, 1], b: [1, 1, 7] }, opts: ['(3, 4)', '(5, 2)', '(2, 1)', '(4, 3)'], ans: 3,
        why: '交點要兩條都對：4−3＝1、4＋3＝7，所以是 (4, 3)。(3, 4) 順序反了，3−4＝−1；(5, 2) 只對第二條，5−2＝3；(2, 1) 只對第一條，2＋1＝3。' },
      { q: '哪一個點在直線 3x−y＝2 上？', calc: { f: 'on', a: [3, -1, 2] }, opts: ['(2, 4)', '(4, 2)', '(2, −4)', '(0, 2)'], ans: 0,
        why: '代進去：3×2−4＝2，對了，(2, 4) 在線上。(4, 2) 把 x、y 放反，3×4−2＝10；(2, −4) 是減負數算錯，6−(−4)＝10；(0, 2) 漏看減號，0−2＝−2。' },
      { q: '{{2x＋y＝8;x−y＝1}} 的圖形是兩條直線，交點的坐標是？', calc: { f: 'cross', a: [2, 1, 8], b: [1, -1, 1] }, row: 1, fields: [{ lab: '(', suf: '，', t: 'num', neg: 1 }, { suf: ')', t: 'num', neg: 1 }], ans: [3, 2],
        why: '交點就是聯立的解。兩條相加：3x＝9，x＝3，y＝2。代回去：6＋2＝8、3−2＝1，都對。寫 (2, 3) 是順序反了；寫 (2, 4) 只對第一條，2−4＝−2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BG = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
