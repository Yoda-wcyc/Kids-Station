/* anim/S.js — 🎬 S 分數乘分數：切兩次（五下單元二）：直的切 4 份取 3 份，再橫的切 3 份取 2 份 → 12 格裡占 6 格＝一半；乘數比 1 小，積變小。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = 3, B = 4, P = 2, Q = 3;   // 先取 A/B（直的切），再取它的 P/Q（橫的切）
  const W = 84, HT = 70, X0 = 62, Y0 = 76;
  const S = {
    id: 'S', title: '分數乘分數：切兩次', icon: '🌹', H: 404,
    key: { a: A, b: B, p: P, q: Q, all: B * Q, first: A * Q, got: A * P },   // test 一格一格數
    v0: { in: 0, c1: 0, t1: 0, c2: 0, t2: 0, num: 0, cnt: 0, mv: 0, hf: 0, eq: 0, sm: 0, cmp: 0 },
    steps: [
      { t: '整塊花圃當作 1。其中 [[3/4]] 種花，種花的地方有 [[2/3]] 是玫瑰，玫瑰占整塊的多少？', v: { in: 1 } },
      { t: '第一次，直的切成 4 等份，取 3 份種花，就是 [[3/4]]。', v: { c1: 1, t1: 1 }, ms: 2000 },
      { t: '第二次，橫的切成 3 等份。要切過整塊花圃，每一格才會一樣大。', v: { c2: 1 }, ms: 1600 },
      { t: '種花的地方取 2 排種玫瑰。這就是 [[3/4]] 的 [[2/3]]。', v: { t2: 1 }, ms: 1400 },
      { t: '數格子：整塊有 4×3＝12 格，玫瑰有 3×2＝6 格。玫瑰占整塊的 [[6/12]]。', v: { num: 6, cnt: 1 }, ms: 2400, lin: ['num'] },
      { t: '把右邊 2 格搬到下面，剛好排成整塊的一半。[[6/12]] 約分就是 [[1/2]]。', v: { num: 0, cnt: 0, mv: 1, hf: 1 }, ms: 2200 },
      { t: '寫成算式就是 [[3/4]]×[[2/3]]。分母相乘是全部的格數，分子相乘是玫瑰的格數。', v: { mv: 0, hf: 0, eq: 1 }, ms: 1400 },
      { t: '乘完反而變小了！種花的地方有 9 格，只取其中一部分，玫瑰剩 6 格。', v: { sm: 1 }, ms: 1400 },
      { t: '乘以 1 不變，還是 9 格；乘以 [[2/3]] 剩 6 格，乘以 [[1/3]] 剩 3 格。乘數比 1 小，積就變小！', v: { in: 0, eq: 0, sm: 0, cmp: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      // 分數（分子、分母可以是「3×2」這種算式，線跟著變寬）
      const F = (x, y, n, d, size) => { const w = Math.max(String(n).length, String(d).length) * size * 0.34 + 5; return T(x, y - size * 0.28, n, size) + h.line(x - w, y, x + w, y, { w: 2.5 }) + T(x, y + size * 0.98, d, size); };
      const flower = (x, y, c, r) => { let g = ''; for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; g += h.circ(x + Math.sin(a) * r, y - Math.cos(a) * r, r * 0.72, { fill: c }); } return g + h.circ(x, y, r * 0.55, { fill: C.paper }); };
      const isF = (c, r) => c < A, isR = (c, r) => c < A && r < P;
      const E = X0 + B * W, M = Y0 + Q * HT;
      let s = '', g = '';

      // 花圃：底＋種花的格子＋玫瑰格子＋兩次切的線
      g += h.rect(X0, Y0, B * W, Q * HT, { fill: C.paper });
      for (let c = 0; c < B; c++) for (let r = 0; r < Q; r++) if (isF(c, r)) {
        const t = c1(v.t1 * (A + 1) - 1 - c);
        g += h.rect(X0 + c * W, Y0 + r * HT, W, HT, { fill: C.blueL, op: t }) + h.g(t, flower(X0 + (c + 0.5) * W, Y0 + (r + 0.5) * HT, C.blue, 11));
      }
      let rose = '', k = 0;
      for (let r = 0; r < P; r++) for (let c = 0; c < A; c++) {   // 第 3 欄的 2 格搬到第 3 排 → 左邊 2 欄剛好填滿
        const far = c === A - 1, m = far ? v.mv : 0, x = h.lerp(X0 + c * W, X0 + r * W, m), y = h.lerp(Y0 + r * HT, Y0 + P * HT, m); k++;
        const cell = h.rect(x + 1.5, y + 1.5, W - 3, HT - 3, { fill: C.priL, c: C.pri, w: 3 }) + (v.num >= k - 0.5 ? T(x + W / 2, y + HT / 2 + 11, k, 32) : flower(x + W / 2, y + HT / 2, C.no, 13));
        rose = far ? rose + cell : cell + rose;   // 會動的畫在上面
      }
      for (let i = 1; i < B; i++) g += h.line(X0 + i * W, Y0, X0 + i * W, Y0 + Q * HT * c1(v.c1 * 3 - (i - 1) * 0.6), { w: 2.5, op: v.c1 });
      for (let i = 1; i < Q; i++) g += h.line(X0, Y0 + i * HT, X0 + B * W * c1(v.c2 * 2 - (i - 1) * 0.8), Y0 + i * HT, { w: 2.5, dash: '9 6', op: v.c2 });
      g += h.g(half(v.t2), rose) + h.rect(X0, Y0, B * W, Q * HT, { c: C.ink, w: 3 });
      if (v.hf > 0.01) g += h.line(X0 + B / 2 * W, Y0 - 12, X0 + B / 2 * W, M + 12, { c: C.pur, w: 5, op: half(v.hf) });
      // 上面 3/4、左邊 2/3 的範圍
      const u1 = half(v.t1) * c1(1 - v.hf * 2), u2 = half(v.t2) * c1(1 - v.hf * 2);
      g += h.g(u1, h.path(`M${X0 + 3} 71V63H${X0 + A * W - 3}V71`, { c: C.blue, w: 3 }) + F(X0 + A * W / 2, 34, A, B, 22));
      g += h.g(u2, h.path(`M55 ${Y0 + 3}H48V${Y0 + P * HT - 3}H55`, { c: C.pri, w: 3 }) + F(26, Y0 + P * HT / 2, P, Q, 22));
      s += h.g(half(v.in), g);

      // 右邊
      const q1 = half(v.in) * c1(1 - v.t1 * 2), n1 = half(v.t1) * c1(1 - v.cnt * 2) * c1(1 - v.hf * 2) * c1(1 - v.eq * 2) * c1(1 - v.sm * 2) * half(v.in);
      s += h.g(q1, T(516, 150, '整塊花圃', 28) + T(516, 196, '＝1', 36));
      s += h.g(n1 * c1(1 - v.mv * 2), T(516, 104, '直的切 4 份', 24) + T(516, 138, '取 3 份', 24, { fill: C.blue }) + h.g(half(v.c2), T(516, 204, '橫的切 3 份', 24)) + h.g(half(v.t2), T(516, 238, '取 2 份', 24, { fill: C.no })));
      s += h.g(half(v.cnt), T(516, 104, '全部 4×3＝12 格', 24) + T(516, 144, '玫瑰 3×2＝6 格', 24) + F(516, 214, A * P, B * Q, 34));
      s += h.g(half(v.hf), F(462, 180, A * P, B * Q, 34) + T(516, 191, '＝', 32) + F(566, 180, 1, 2, 34));
      s += h.g(half(v.eq) * c1(1 - v.sm * 2), T(516, 130, '3×2＝6', 26) + T(516, 164, '玫瑰的格數', 24) + T(516, 226, '4×3＝12', 26) + T(516, 260, '全部的格數', 24));
      s += h.g(half(v.sm), h.rect(422, 84, 188, 48, { fill: C.blueL, c: C.blue, rx: 10 }) + T(516, 117, '種花 9 格', 26) + h.path('M516 144V172M506 163L516 174L526 163', { c: C.ink, w: 3 }) + h.rect(422, 186, 188, 48, { fill: C.priL, c: C.pri, rx: 10 }) + T(516, 219, '玫瑰 6 格', 26) + T(516, 274, '變小了！', 26, { fill: C.no }));
      // 算式
      s += h.g(half(v.eq), h.rect(40, 312, 560, 84, { fill: C.priL, c: C.pri, rx: 12 }) + F(100, 353, A, B, 28) + T(146, 363, '×', 28) + F(192, 353, P, Q, 28) + T(240, 363, '＝', 28) + F(312, 353, `${A}×${P}`, `${B}×${Q}`, 28) + T(384, 363, '＝', 28) + F(434, 353, A * P, B * Q, 28) + T(486, 363, '＝', 28) + F(534, 353, 1, 2, 28));

      // 最後：同一個 3/4 乘以 1、2/3、1/3
      if (v.cmp > 0.01) {
        let m = '';
        [Q, P, 1].forEach((t, i) => {
          const x = 34 + i * 204, y = 128, w = 41, z = 38;
          m += F(x + 46, 72, A, B, 28) + T(x + 82, 82, '×', 28) + (t === Q ? T(x + 118, 82, '1', 32) : F(x + 118, 72, t, Q, 28));
          for (let c = 0; c < B; c++) for (let r = 0; r < Q; r++) m += h.rect(x + c * w, y + r * z, w, z, { fill: c < A && r < t ? C.pri : c < A ? C.blueL : C.paper, c: C.ink, w: 1.5 });
          m += T(x + 82, 280, `${A * t} 格`, 30) + T(x + 82, 316, t === Q ? '不變' : '變小', 24, { fill: t === Q ? C.ink : C.no });
        });
        s += h.g(half(v.cmp), m + h.rect(40, 344, 560, 48, { fill: C.priL, c: C.pri, rx: 12 }) + T(320, 377, '乘數比 1 小，積就比原來小', 27));
      }
      return s;
    },
    prac: [
      { q: '[[2/5]]×[[3/4]]＝？（用最簡分數表示）', calc: { f: 'mul', x: [2, 5], y: [3, 4] }, opts: ['[[5/9]]', '[[3/10]]', '[[23/20]]', '[[2/3]]'], ans: 1,
        why: '全部有 5×4＝20 格，取 2×3＝6 格：[[6/20]]＝[[3/10]]。[[5/9]] 是分子、分母各自相加；[[23/20]] 是把兩個分數加起來；[[2/3]] 是分母忘了相乘，用加的（[[6/9]]）。' },
      { q: '菜園的 [[5/6]] 種菜，種菜的地方有 [[2/5]] 種高麗菜。高麗菜占整塊菜園的幾分之幾？（用最簡分數表示）', calc: { f: 'mul', x: [5, 6], y: [2, 5] }, opts: ['[[2/5]]', '[[7/11]]', '[[13/30]]', '[[1/3]]'], ans: 3,
        why: '[[5/6]] 的 [[2/5]] 要用乘的：[[5/6]]×[[2/5]]＝[[10/30]]＝[[1/3]]。[[2/5]] 只占種菜的地方，不是整塊；[[7/11]] 是分子、分母各自相加；[[13/30]] 是用減的。' },
      { q: '下面哪一個算式的積比 [[4/5]] 小？（不用算出來）', calc: { f: 'less', x: [4, 5], ys: [[3, 2], [1, 1], [5, 8], [9, 7]] }, opts: ['[[4/5]]×[[3/2]]', '[[4/5]]×1', '[[4/5]]×[[5/8]]', '[[4/5]]×[[9/7]]'], ans: 2,
        why: '看乘數就好：[[5/8]] 比 1 小，只取 [[4/5]] 的一部分，積會變小。乘以 1 不變；[[3/2]] 和 [[9/7]] 都比 1 大，積會變大。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.S = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
