/* anim/CD.js — 🎬 CD 平方根（八上 2-1）：知道面積倒回去找邊長 → 面積 3 的邊長記成 √3，不是 3÷2 → 數線放大兩次夾出 1.73 → 平方根有兩個，√ 只取不是負的那個。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const N = 3, HALF = 1.5, R = Math.sqrt(N);                 // 主角：面積 3 的正方形；HALF＝錯法 3÷2
  const Z1 = [1.7, 1.8], Z2 = [1.73, 1.74];                  // 兩次放大夾住的數
  const RG = [[0, 2], [1.65, 1.85], [1.725, 1.745]];         // 數線三次的範圍
  const U = 120, X0 = 60, BY = 290;                          // 第 2～4 步：1 畫幾點、正方形左下角
  const S = {
    id: 'CD', title: '平方根：√ 是正方形的邊', icon: '🟪', H: 400,
    key: { n: N, half: HALF, z1: Z1, z2: Z2, u: U, x0: X0, by: BY, sq: [4, 9], root: [3, -3], neg: -5 },
    // p＝場景（1 面積找邊、2 面積 3、3 放大、4 平方根、5 √9、6 負數）
    v0: { p: 1, a: 0, s: 1, g: 1, e: 0, ax: 0, z: 0, q: 0, r: 0, w: 0, f: 0 },
    steps: [
      { t: '面積 4 的正方形，邊長是 2；面積 9 的，邊長是 3。現在都是知道面積，倒回去找邊長。', v: { a: 1 }, ms: 1800 },
      { t: '面積 3 呢？它比 1 大、比 4 小，所以邊長在 1 和 2 之間，這個長度記成 √{3}。', v: { p: 2, s: R }, ms: 1800 },
      { t: '√{3} 是 3÷2＝1.5 嗎？畫出來看，1.5×1.5＝2.25，不夠 3，所以錯了。', v: { g: 0, e: 1 }, ms: 1500 },
      { t: '把 √{3} 這條邊放到數線上。1.5 太短、2 太長，所以它落在 1.5 和 2 之間。', v: { e: 0, ax: 1 }, ms: 1500 },
      { t: '放大來看：1.7^{2}＝2.89，太小；1.8^{2}＝3.24，太大。所以 √{3} 在 1.7 和 1.8 之間。', v: { p: 3, z: 1 }, ms: 2000 },
      { t: '再放大一次：1.73^{2}＝2.9929，1.74^{2}＝3.0276。夾得更緊了，√{3} 大約是 1.73。', v: { z: 2 }, ms: 2000 },
      { t: '換一種問法：哪些數平方後是 9？3 可以，−3 也可以，因為 (−3)×(−3) 也是 9。', v: { p: 4, q: 1 }, ms: 1800 },
      { t: '平方後會變成 9 的數，叫做 9 的平方根。它有兩個：3 和 −3，合起來寫成 ±3。', v: { r: 1 }, ms: 1500 },
      { t: '√{9} 問的是正方形的邊長，只有 3。寫成 √{9}＝±3 就錯了。', v: { p: 5, w: 1 }, ms: 1800 },
      { t: '平方以後不會是負的，所以 −9 沒有平方根。√{(−5)^{2}}＝√{25}＝5，不是 −5。', v: { p: 6, f: 1 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2);
      const T = (x, y, s, z, o) => h.math(x, y, s, Object.assign({ size: z || 26 }, o)), L_ = { anchor: 'start' };
      // 一格一格鋪出來的正方形：左下角 (x, y)、n×n 格、鋪到第 k 格（0～1）
      const cells = (x, y, n, u, k, f, c) => { let g = ''; for (let i = 0; i < n * n; i++) g += h.rect(x + (i % n) * u, y - (1 + (i / n | 0)) * u, u, u, { fill: f, c, w: 2, op: c1(k * n * n - i) }); return g; };
      const sq = (side, o) => h.rect(X0, BY - side * U, side * U, side * U, o);
      let s = '';

      if (on(1)) s += h.g(on(1), S.key.sq.map((n, i) => { const m = Math.sqrt(n), x = [80, 350][i], y = 310, u = 65; return cells(x, y, m, u, v.a, i ? C.okL : C.blueL, i ? C.ok : C.blue) + T(x + m * u / 2, y - m * u - 16, '面積 ' + n, 28) + h.span(x, x + m * u, y + 12, '邊長 ' + m, { down: 1, size: 28, op: half(v.a) }); }).join(''));

      if (on(2)) {
        let g = h.g(v.g, sq(2, { fill: C.blueL, c: C.blue, w: 3 })) + sq(v.s, { fill: C.purL, c: C.pur, w: 4 }) + h.g(v.g, sq(1, { fill: C.paper, c: C.mute, w: 3 }));
        g += h.g(half(v.g), T(335, 92, '面積 4，邊長 2', 26, { ...L_, fill: C.blue }) + T(335, 180, '面積 3，邊長 √{3}', 26, { ...L_, fill: C.pur }) + T(335, 268, '面積 1，邊長 1', 26, { ...L_, fill: C.mute }));
        g += T(X0 + R * U / 2, BY + 36, '√{3}', 28, { fill: C.pur, op: half(v.g) });
        g += sq(HALF * v.e, { fill: C.noL, c: C.no, w: 4, op: v.e });
        g += h.g(half(v.e), T(X0 + HALF * U / 2, BY - HALF * U / 2 + 10, '2.25', 34) + T(X0 + HALF * U / 2, BY + 36, '1.5', 28, { fill: C.no }) + T(335, 100, '紫色：面積 3', 26, { ...L_, fill: C.pur }) + T(335, 180, '紅色：', 26, { ...L_, fill: C.no }) + T(335, 222, '1.5×1.5＝2.25', 28, { ...L_, fill: C.no }) + T(335, 290, '✗ 不夠 3', 30, { ...L_, fill: C.no }));
        g += h.g(half(v.ax), T(345, 100, '1.5^{2}＝2.25，太小', 26, L_) + T(345, 160, '2^{2}＝4，太大', 26, L_) + T(345, 240, '1.5＜√{3}＜2', 32, { ...L_, fill: C.pur }));
        s += h.g(on(2), g);
      }

      // 數線：第 4 步在正方形下面，第 5、6 步變寬、範圍縮小＝放大來看
      const axOp = c1(v.ax * 1.5) * (v.p > 3 ? on(3) : 1);
      if (axOp > 0.01) {
        const z = Math.max(0, Math.min(2, v.z)), i = z <= 1 ? 0 : 1, t = z - i, lo = h.lerp(RG[i][0], RG[i + 1][0], t), hi = h.lerp(RG[i][1], RG[i + 1][1], t), k = c1(z);
        const y = h.lerp(345, 235, k), L = h.axis(60, h.lerp(300, 580, k), y, lo, hi), into = n => n >= lo - 1e-9 && n <= hi + 1e-9;
        const z1 = z <= 1 ? half(z) : off(z - 1), z2 = half(z - 1);
        const ticks = (A, op) => A.filter(into).map(n => h.g(op, h.line(L.x(n), y - 9, L.x(n), y + 9, { w: 3 }) + h.text(L.x(n), y + 38, h.n(n), { size: 24 }))).join('');
        const band = (A, op) => { const a = L.x(Math.max(lo, A[0])), b = L.x(Math.min(hi, A[1])); return h.rect(a, y - 13, b - a, 26, { fill: C.priL, op }); };
        let g = band(Z1, z1) + band(Z2, z2) + h.arrow([42, y], [L.x(hi) + 24, y], { w: 3 }) + ticks([0, 1, 1.5, 2], off(z)) + ticks(Z1, z1) + ticks(Z2, z2);
        // 紫色的邊從正方形底下放到數線上
        const ey = h.lerp(BY, y, c1(v.ax));
        g += h.line(Math.max(60, L.x(0)), ey, L.x(R), ey, { c: C.pur, w: 7, op: off(z) }) + h.circ(L.x(R), ey, 8, { fill: C.pur }) + T(L.x(R) + 4, y - 20, '√{3}', 26, { fill: C.pur, op: half(v.ax) });
        const cmp = (A, op) => h.g(op, A.map((n, j) => { const x = [190, 450][j], c = j ? 'no' : 'blue', q = Math.round(n * 1000) ** 2 / 1e6; return h.line(x, 138, Math.max(60, Math.min(580, L.x(n))), y - 14, { c: C[c], dash: '6 6', w: 2.5 }) + h.rect(x - 112, 34, 224, 102, { fill: C[c + 'L'], c: C[c], rx: 12 }) + T(x, 76, h.n(n) + '^{2}＝' + h.n(q, 4), 28) + T(x, 118, j ? '太大' : '太小', 28, { fill: C[c] }); }).join('') + T(320, 332, `${h.n(A[0])}＜√{3}＜${h.n(A[1])}`, 34, { fill: C.pur }));
        g += cmp(Z1, z <= 1 ? c1(z * 5 - 4) : c1(1 - (z - 1) * 6)) + cmp(Z2, c1((z - 1) * 5 - 4)) + T(320, 382, '√{3} 大約是 1.73', 28, { op: z2 });
        s += h.g(axOp, g);
      }

      if (on(4)) {
        const L = h.axis(70, 570, 236, -4, 4), q = v.q;
        let g = L.draw({ size: 24 }) + L.hop(0, 3 * q, '', { ht: 40, c: C.ok }) + L.hop(0, -3 * q, '', { ht: 40, c: C.blue }) + L.dot(3 * q, '', { c: C.ok }) + L.dot(-3 * q, '', { c: C.blue });
        g += T(320, 46, '平方後是 9', 30) + h.g(half(q), T(L.x(2.2), 128, '3×3＝9', 28, { fill: C.ok }) + T(L.x(-2.2), 128, '(−3)×(−3)＝9', 28, { fill: C.blue }) + h.arrow([L.x(2), 98], [404, 56], { c: C.ok, w: 3 }) + h.arrow([L.x(-2), 98], [236, 56], { c: C.blue, w: 3 }));
        // 兩個答案從數線走進框裡
        const A = h.mix([L.x(-3), 274], [302, 356], v.r), B = h.mix([L.x(3), 274], [396, 356], v.r), o = half(v.r);
        g += h.rect(60, 310, 520, 72, { fill: C.purL, c: C.pur, rx: 14, op: c1(v.r * 2) }) + h.g(o, T(80, 356, '9 的平方根：', 28, L_) + T(A[0], A[1], '−3', 32, { fill: C.blue }) + T(350, 356, '和', 28) + T(B[0], B[1], '3', 32, { fill: C.ok }) + T(500, 358, '→ ±3', 34, { fill: C.pur }));
        s += h.g(on(4), g);
      }

      if (on(5)) {
        const w = v.w, dx = (1 - half(w)) * 30;
        s += h.g(on(5), cells(60, 276, 3, 60, c1(w * 1.6), C.purL, C.pur) + T(150, 80, '面積 9', 28) + h.span(60, 240, 288, '邊長 3', { down: 1, size: 28, op: half(w) })
          + h.g(half(w), h.rect(300, 56, 300, 104, { fill: C.okL, c: C.ok, w: 3, rx: 14 }) + T(450, 100, '✓ √{9}＝3', 34) + T(450, 142, '邊長只有一個', 26, { fill: C.ok }))
          + h.g(half(w), h.rect(300, 186, 300, 104, { fill: C.noL, c: C.no, w: 3, rx: 14 }) + T(450, 230, '✗ √{9}＝±3', 34) + T(450, 272, '邊長不會是 −3', 26, { fill: C.no }), `translate(${Math.round(dx)} 0)`)
          + T(320, 372, '規定：√{9} 只取不是負的那個', 28, { op: half(w) }));
      }

      if (on(6)) {
        const f = v.f, at = k => c1(f * 5 - k), X = [100, 320, 540], box = (x, t, c, op) => h.g(op, h.rect(x - 60, 228, 120, 70, { fill: C[c + 'L'], c: C[c], w: 3, rx: 12 }) + T(x, 274, t, 34));
        const tok = f <= 0.5 ? h.lerp(X[0] + 70, X[1] - 70, c1(f * 5 - 1.2)) : h.lerp(X[1] + 70, X[2] - 70, c1(f * 5 - 3));
        let g = h.rect(24, 26, 240, 62, { fill: C.okL, c: C.ok, rx: 12 }) + T(144, 67, '3×3＝9', 28) + h.rect(24, 104, 240, 62, { fill: C.okL, c: C.ok, rx: 12 }) + T(144, 145, '(−3)×(−3)＝9', 28);
        g += h.g(at(0.2), h.arrow([278, 96], [278 + 44 * at(0.2), 96], { w: 4 }) + h.rect(338, 52, 278, 88, { fill: C.noL, c: C.no, w: 3, rx: 12 }) + T(477, 106, '−9 沒有平方根', 30));
        g += box(X[0], '−5', 'blue', 1) + h.arrow([X[0] + 66, 263], [X[1] - 66, 263], { op: at(1) }) + T(210, 245, '平方', 26, { op: at(1) }) + box(X[1], '25', 'pur', at(2)) + h.arrow([X[1] + 66, 263], [X[2] - 66, 263], { op: at(3) }) + T(430, 245, '開根號', 24, { op: at(3) }) + box(X[2], '5', 'ok', at(4)) + (f < 0.98 ? h.circ(tok, 263, 9, { fill: C.pri, op: at(1) }) : '');
        s += h.g(on(6), g + T(320, 358, '√{(−5)^{2}}＝√{25}＝5，不是 −5', 30, { op: at(4) }));
      }
      return s;
    },
    prac: [
      { q: '16 的平方根是？', calc: { f: 'roots', n: 16 }, opts: ['4', '±4', '8', '256'], ans: 1,
        why: '4×4＝16，(−4)×(−4) 也是 16，所以平方根是 ±4。只寫 4，漏了負的那個；8 是算成 16÷2；256 是算成 16 的平方。' },
      { q: '√{50} 在哪兩個整數中間？', calc: { f: 'between', n: 50 }, opts: ['24 和 26', '6 和 7', '7 和 8', '49 和 64'], ans: 2,
        why: '7^{2}＝49 太小、8^{2}＝64 太大，所以在 7 和 8 中間。24 和 26 是算成 50÷2；6 和 7 不對，因為 7^{2}＝49 還比 50 小，要再往上找；49 和 64 是平方後的數，題目要的是邊長。' },
      { q: '√{(−7)^{2}} 等於多少？', calc: { f: 'sqrt-sq', n: -7 }, fields: [{ t: 'num', neg: 1 }], ans: [7],
        why: '先算裡面：(−7)^{2}＝49，再開根號，√{49}＝7。寫 −7 是以為根號和平方直接抵消，可是 √ 只取不是負的那個；寫 49 是忘了開根號。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CD = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
