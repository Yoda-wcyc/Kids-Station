/* anim/BG.js — 🎬 BG 兩條直線的交點就是解（七下 2-2）：2x−y＝1 和 x＋y＝5 的解描成點、排成兩條直線，交點 (2, 3) 兩條都對；(1, 4) 只對一條；看圖會看不準，要代回去。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const E1 = [2, -1, 1], E2 = [1, 1, 5];                    // [a, b, c]：ax＋by＝c
  const P1 = [[0, -1], [1, 1], [2, 3], [3, 5]], MORE = [[0.5, 0], [1.5, 2], [2.5, 4]], P2 = [[0, 5], [1, 4], [2, 3], [5, 0]];
  const X0 = [2, 3], BAD = [1, 4], NEAR = [2.1, 2.9];       // 交點；只對第二條；看起來很像交點
  const PL = { ox: 70, oy: 290, u: 40 };
  const S = {
    id: 'BG', title: '兩條直線的交點就是解', icon: '✖️', H: 400,
    key: { e1: E1, e2: E2, p1: P1, more: MORE, p2: P2, x: X0, bad: BAD, near: NEAR, pl: PL },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '2x−y＝1 有很多組解。先找 4 組，寫成坐標，一個一個描在圖上。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '再描 (0.5, 0)、(1.5, 2)，也排在一起。把所有的解都描出來，就是一條直線，叫這個方程式的圖形。', v: { p: 2 }, ms: 2400, lin: ['p'] },
      { t: 'x＋y＝5 也找 4 組解：(0, 5)、(1, 4)、(2, 3)、(5, 0)。描出來，是另一條直線。', v: { p: 3 }, ms: 4000, lin: ['p'] },
      { t: '兩條線在 (2, 3) 相交。這個點同時在兩條線上。', v: { p: 4 }, ms: 1400 },
      { t: '點在線上，就是代進去會對。x＝2、y＝3 代進去：2×2−3＝1、2＋3＝5，兩條都對。', v: { p: 5 }, ms: 1400 },
      { t: '兩條式子都對的，就是聯立方程式的解。所以交點 (2, 3) 就是解：x＝2、y＝3。', v: { p: 6 }, ms: 1400 },
      { t: '小心，(1, 4) 只在第二條線上。代進第一條：2×1−4＝−2，不是 1，所以不是解。', v: { p: 7 }, ms: 1800 },
      { t: '看圖會看不準：(2.1, 2.9) 幾乎黏在交點上，代進第一條卻是 1.3。看完圖要代回去檢查。', v: { p: 8 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(c1((p - a + 0.5) * 2), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0))), ease = x => x * x * (3 - 2 * x);       // 第 n 步裡 a～b 這段時間的進度
      const X = 500, T = (y, s, size, o) => h.text(X, y, s, Object.assign({ size: size || 26 }, o)), Mt = (y, s, o) => h.math(X, y, s, Object.assign({ size: 28 }, o));
      const P = h.plane(PL.ox, PL.oy, PL.u, [-1, 6], [-2, 6]), nm = q => `(${h.n(q[0])}, ${h.n(q[1])})`;
      const f1 = x => (E1[2] - E1[0] * x) / E1[1], f2 = x => (E2[2] - E2[0] * x) / E2[1];
      let s = P.fn(f1, { from: -0.5, to: 3.5, k: pr(2, 0.6, 1), c: C.pri }) + P.fn(f2, { k: pr(3, 0.85, 1), c: C.blue }) + P.draw();   // 線先畫，刻度的數字才不會被蓋住
      // 解從右邊的清單飛到圖上
      const ry = i => 122 + i * 48, fly = (q, i, t, c) => { const m = h.mix([430, ry(i) - 10], P.at(q[0], q[1]), ease(t)); return h.circ(m[0], m[1], 8, { fill: c }); };
      const list = (eq, ps, c, op) => h.g(op, Mt(62, eq, { size: 32, fill: c }) + ps.map((q, i) => h.math(520, ry(i), nm(q), { size: 28 })).join(''));
      s += list('2x−y＝1', P1, C.pri, Math.min(sh(1, 2), c1(p * 5))) + h.g(Math.min(sh(1, 3), c1(p * 5)), P1.map((q, i) => fly(q, i, pr(1, 0.2 + i * 0.18, 0.4 + i * 0.18), C.pri)).join(''));
      s += h.g(sh(1, 3), MORE.map((q, i) => P.dot(q[0], q[1], '', { r: 6, op: pr(2, 0.05 + i * 0.15, 0.2 + i * 0.15) })).join(''));
      s += T(330, '中間的點也在線上', 26, { fill: C.pri, op: sh(2, 2) });
      s += list('x＋y＝5', P2, C.blue, sh(3, 3)) + h.g(sh(3, 3), P2.map((q, i) => fly(q, i, pr(3, 0.5 + i * 0.08, 0.66 + i * 0.08), C.blue)).join(''));
      // 交點
      const x = P.at(X0[0], X0[1]);
      s += h.g(sh(4, 8), h.circ(x[0], x[1], h.lerp(60, 16, pr(4, 0.4, 1)) + 8 * Math.sin(Math.PI * pr(6)), { fill: 'none', c: C.ok, w: 4, op: sh(4, 6) }) + P.dot(X0[0], X0[1], '', { c: C.ok, r: 9 }) + P.dot(X0[0], X0[1], nm(X0), { c: C.ok, r: 1, dx: 58, dy: -20, op: sh(4, 7) }));
      { const k = pr(5, 0.3, 1); s += h.g(sh(5, 6), h.seg(x, h.mix(x, P.at(X0[0], 0), k), { c: C.ok, w: 4, dash: '8 6' }) + h.seg(x, h.mix(x, P.at(0, X0[1]), k), { c: C.ok, w: 4, dash: '8 6' })); }
      s += h.g(sh(4, 4), Mt(80, '2x−y＝1', { size: 32, fill: C.pri }) + Mt(130, 'x＋y＝5', { size: 32, fill: C.blue }) + T(214, '交點', 28) + Mt(258, nm(X0), { size: 36, fill: C.ok }));
      s += h.g(sh(5, 5), Mt(80, '2x−y＝1', { size: 32, fill: C.pri }) + Mt(126, '2×2−3＝1 ✓') + Mt(206, 'x＋y＝5', { size: 32, fill: C.blue }) + Mt(252, '2＋3＝5 ✓') + T(320, '兩條都對', 28, { fill: C.ok }));
      s += h.g(sh(6, 6), Mt(110, '{{2x−y＝1;x＋y＝5}}', { size: 32 }) + h.arrow([X, 150], [X, 186], { w: 5, s: 16 }) + h.rect(X - 80, 200, 160, 92, { fill: C.okL, c: C.ok, rx: 12, w: 3 }) + Mt(256, '{{x＝2;y＝3}}', { size: 30 }) + T(336, '交點＝聯立的解', 28, { fill: C.ok }));
      // 錯法：沿著第二條線滑到 (1, 4)
      if (p > 6) { const k = pr(7, 0.3, 1), q = h.mix(X0, BAD, k); s += h.g(c1((7.5 - p) * 2), P.dot(q[0], q[1], '', { c: C.no, r: 9, op: pr(7, 0.2, 0.3) }) + P.dot(BAD[0], BAD[1], nm(BAD), { c: C.no, r: 1, dx: 24, dy: -28, op: k >= 1 ? 1 : 0 })); }
      s += h.g(sh(7, 7), Mt(66, nm(BAD), { size: 34, fill: C.no }) + Mt(130, 'x＋y＝5', { fill: C.blue }) + Mt(172, '1＋4＝5 ✓') + Mt(238, '2x−y＝1', { fill: C.pri }) + Mt(280, '2×1−4＝−2 ✗', { fill: C.no }) + T(340, '只對一條，不是解', 26));
      // 放大鏡：交點旁邊的 (2.1, 2.9)
      { const k = pr(8, 0.4, 1), c = h.mix(x, [X, 112], k), R = h.lerp(8, 96, k), Z = h.lerp(PL.u, 440, k), n = [c[0] + (NEAR[0] - X0[0]) * Z, c[1] - (NEAR[1] - X0[1]) * Z];
        const ch = (dx, dy, col) => { const L = Math.hypot(dx, dy), a = dx / L * R, b = dy / L * R; return h.line(c[0] - a, c[1] + b, c[0] + a, c[1] - b, { c: col, w: 5 }); };
        s += h.g(sh(8, 8), h.seg(x, c, { c: C.mute, w: 3 }) + h.circ(c[0], c[1], R, { fill: C.paper, c: C.ink, w: 4 }) + ch(1, 2, C.pri) + ch(1, -1, C.blue) + h.circ(c[0], c[1], 9, { fill: C.ok }) + h.circ(n[0], n[1], 9, { fill: C.no })
          + h.math(c[0] - 52, c[1] + 9, nm(X0), { size: 24, fill: C.ok, op: k >= 1 ? 1 : 0 }) + Mt(256, nm(NEAR), { size: 30, fill: C.no }) + Mt(302, '2.1＋2.9＝5 ✓', { size: 26 }) + Mt(346, '2×2.1−2.9＝1.3 ✗', { size: 26, fill: C.no })); }
      return s;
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
