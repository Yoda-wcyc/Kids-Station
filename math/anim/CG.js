/* anim/CG.js — 🎬 CG 兩點距離（八上 2-3）：水平、鉛垂的距離用減的；斜的先補成直角三角形，再用畢氏定理。A(1,1) B(5,4) 距離 5；P(−3,5) Q(3,−3) 距離 10；梯子 2.5、0.7 → 2.4 公尺。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = [1, 1], B = [5, 4], C0 = [B[0], A[1]];         // C0＝直角的那個點 C
  const P = [-3, 5], Q = [3, -3], R = [P[0], Q[1]];        // R＝直角的那個點
  const LAD = { len: 2.5, from: 1.5, foot: 0.7, high: 2.4 };   // 梯子：腳從 1.5 推到 0.7 公尺
  const S = {
    id: 'CG', title: '兩點距離：補成直角三角形', icon: '🗺️', H: 410,
    key: { a: A, b: B, c: C0, p: P, q: Q, r: R, ab: 5, pq: 10, lad: LAD },
    // p＝場景（1 AB、2 PQ、3 梯子）
    v0: { p: 1, ac: 0, cb: 0, tri: 0, five: 0, walk: 0, r: 0, h: 0, v: 0, ten: 0, flip: 0, foot: LAD.from, lad: 0 },
    steps: [
      { t: 'A(1, 1) 和 C(5, 1) 在同一條水平線上，距離是 5−1＝4。', v: { ac: 1 }, ms: 1600 },
      { t: 'C(5, 1) 和 B(5, 4) 在同一條鉛垂線上，也就是直的線，距離是 4−1＝3。', v: { cb: 1 }, ms: 1600 },
      { t: 'A 到 B 是斜的，不能直接數格子。C 剛好是直角，連起來就是一個直角三角形。', v: { tri: 1 }, ms: 1600 },
      { t: '有直角就能用畢氏定理：4^{2}＋3^{2}＝16＋9＝25，所以 AB＝5。', v: { five: 1 }, ms: 1200 },
      { t: '別算成 4＋3＝7！那是先往右、再往上走的路，直直走過去只有 5。', v: { walk: 1 }, ms: 2800 },
      { t: '有負數也一樣。P(−3, 5) 和 Q(3, −3)，先從兩點畫鉛垂線和水平線，補出直角的點 R。', v: { p: 2, r: 1 }, ms: 2000 },
      { t: '水平從 −3 走到 3，是 3−(−3)＝6，不是 0。鉛垂從 −3 走到 5，是 5−(−3)＝8。', v: { h: 1, v: 1 }, ms: 2600 },
      { t: '再用畢氏定理：6^{2}＋8^{2}＝36＋64＝100，所以 PQ＝10。', v: { ten: 1 }, ms: 1200 },
      { t: '記成公式：水平差^{2}＋鉛垂差^{2}，再開根號。誰減誰都可以，平方後一樣。', v: { flip: 1 }, ms: 2000 },
      { t: '生活裡也用：梯子長 2.5 公尺，腳離牆 0.7 公尺。6.25−0.49＝5.76，靠到牆上 2.4 公尺高。', v: { p: 3, foot: LAD.foot, lad: 1 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2);
      const T = (x, y, s, z, o) => h.math(x, y, s, Object.assign({ size: z || 26 }, o)), L_ = { anchor: 'start' }, H = { halo: 1 };
      let s = '';

      if (on(1)) {
        const F = h.plane(50, 350, 60, [0, 6], [0, 5]), a = F.at(...A), b = F.at(...B), c = F.at(...C0), X = 452;
        let g = h.poly([a, c, b], { fill: C.priL, op: v.tri }) + F.draw({ lab: 1 });
        g += h.seg(a, h.mix(a, c, v.ac), { c: C.blue, w: 7 }) + (v.cb > 0.01 ? h.seg(c, h.mix(c, b, v.cb), { c: C.ok, w: 7 }) : '') + (v.tri > 0.01 ? h.seg(a, h.mix(a, b, v.tri), { c: C.pri, w: 7 }) : '');
        g += h.right(c, a, b, { op: half(v.tri) });
        // 錯的路：先往右再往上
        const w = v.walk * 7, far = w <= 4 ? h.mix(a, c, w / 4) : h.mix(c, b, (w - 4) / 3);
        if (v.walk > 0.01) g += h.seg(a, w <= 4 ? far : c, { c: C.no, w: 10 }) + (w > 4 ? h.seg(c, far, { c: C.no, w: 10 }) : '');
        g += h.circ(a[0], a[1], 8) + h.circ(h.mix(a, c, v.ac)[0], c[1], 8, { op: v.ac }) + h.circ(b[0], b[1], 8, { op: half(v.cb) }) + h.circ(far[0], far[1], 11, { fill: C.paper, c: C.no, w: 4, op: v.walk * (1 - v.walk) * 8 > 1 ? 1 : 0 });
        g += T(a[0] + 2, a[1] + 34, 'A(1, 1)', 24, H) + T(c[0] - 4, c[1] + 34, 'C(5, 1)', 24, { ...H, op: half(v.ac) }) + T(b[0], b[1] - 18, 'B(5, 4)', 24, { ...H, op: half(v.cb) });
        g += T(260, a[1] + 38, '4', 28, { ...H, fill: C.blue, op: half(v.ac) }) + T(c[0] + 20, (b[1] + c[1]) / 2 + 10, '3', 28, { ...H, fill: C.ok, op: half(v.cb) });
        g += T(202, 158, '？', 30, { ...H, fill: C.pri, op: half(v.tri) * off(v.five) }) + T(202, 158, '5', 32, { ...H, fill: C.pri, op: half(v.five) });
        g += h.g(off(v.walk), T(X, 74, '水平：', 26, { ...L_, op: half(v.ac) }) + T(X, 112, '5−1＝4', 28, { ...L_, fill: C.blue, op: half(v.ac) }) + T(X, 166, '鉛垂：', 26, { ...L_, op: half(v.cb) }) + T(X, 204, '4−1＝3', 28, { ...L_, fill: C.ok, op: half(v.cb) }) + h.g(half(v.five), T(X, 266, '4^{2}＋3^{2}＝25', 28, L_) + T(X, 316, 'AB＝5', 32, { ...L_, fill: C.pri })));
        // 把兩條路拉直來比，1 格＝22 點
        const e = half(v.walk);
        g += h.g(e, T(X, 90, '✗ 轉彎走', 28, { ...L_, fill: C.no }) + T(X, 130, '4＋3＝7', 30, { ...L_, fill: C.no }) + h.line(X, 154, X + 7 * 22 * e, 154, { c: C.no, w: 9 }) + T(X, 220, '✓ 直直走', 28, { ...L_, fill: C.pri }) + T(X, 260, 'AB＝5', 30, { ...L_, fill: C.pri }) + h.line(X, 284, X + 5 * 22 * e, 284, { c: C.pri, w: 9 }));
        s += h.g(on(1), g);
      }

      if (on(2)) {
        const F = h.plane(186, 250, 35, [-4, 4], [-3, 6]), p = F.at(...P), q = F.at(...Q), r = F.at(...R), X = 382, rr = half(v.r), g1 = c1(v.r * 1.3);
        let g = F.draw({ lab: 2 }) + h.seg(p, q, { c: C.pri, w: 6 });
        g += h.seg(q, h.mix(q, r, g1), { c: C.blue, w: 5 }) + h.seg(p, h.mix(p, r, g1), { c: C.ok, w: 5 });
        // 從 R 走過去：先到軸上（0），再到另一邊
        if (v.h > 0.01) g += h.seg(r, h.mix(r, q, c1(v.h * 1.4)), { c: C.blue, w: 11 }) + h.seg(r, h.mix(r, p, c1(v.v * 1.4)), { c: C.ok, w: 11 });
        g += h.right(r, p, q, { op: rr }) + [p, q].map(z => h.circ(z[0], z[1], 8)).join('') + h.circ(r[0], r[1], 8, { op: rr });
        g += T(p[0], p[1] - 16, 'P(−3, 5)', 24, H) + T(q[0], q[1] + 36, 'Q(3, −3)', 24, H) + T(r[0] - 4, r[1] + 36, 'R(−3, −3)', 24, { ...H, op: rr });
        g += T(238, r[1] - 12, '6', 28, { ...H, fill: C.blue, op: half(v.h) }) + T(p[0] - 20, 208, '8', 28, { ...H, fill: C.ok, op: half(v.v) }) + T(238, 207, '10', 26, { ...H, fill: C.pri, op: half(v.ten) });
        // 誰減誰：箭頭掉頭
        const e1 = [r[0] + 16, r[1]], e2 = [q[0] - 16, q[1]];
        if (v.flip > 0.01) g += h.arrow(h.mix(e1, e2, v.flip), h.mix(e2, e1, v.flip), { c: C.ink, w: 4, s: 18 });
        g += h.g(rr * off(v.h), T(X, 110, 'R 和 P 上下對齊', 26, { ...L_, fill: C.ok }) + T(X, 156, 'R 和 Q 一樣高', 26, { ...L_, fill: C.blue }) + T(X, 216, '所以 R 是直角', 28, L_));
        g += h.g(half(v.h) * off(v.flip), T(X, 74, '水平', 26, L_) + T(X, 114, '3−(−3)＝6', 30, { ...L_, fill: C.blue }) + T(X, 176, '鉛垂', 26, L_) + T(X, 216, '5−(−3)＝8', 30, { ...L_, fill: C.ok })) + h.g(half(v.ten) * off(v.flip), T(X, 284, '6^{2}＋8^{2}＝100', 30, L_) + T(X, 336, 'PQ＝10', 34, { ...L_, fill: C.pri }));
        g += h.g(half(v.flip), T(X, 74, '3−(−3)＝6', 28, { ...L_, fill: C.blue }) + T(X, 118, '(−3)−3＝−6', 28, { ...L_, fill: C.blue }) + T(X, 162, '平方都是 36', 28, L_) + h.rect(X - 10, 196, 252, 172, { fill: C.priL, c: C.pri, w: 3, rx: 14 }) + T(X + 116, 236, '距離的平方', 26) + T(X + 116, 284, '＝水平差^{2}', 28) + T(X + 116, 334, '＋鉛垂差^{2}', 28));
        s += h.g(on(2), g);
      }

      if (on(3)) {
        const u = 130, W = [130, 356], f = v.foot, y = Math.sqrt(LAD.len * LAD.len - f * f), F = [W[0] + f * u, W[1]], K = [W[0], W[1] - y * u], ux = (K[0] - F[0]) / (LAD.len * u), uy = (K[1] - F[1]) / (LAD.len * u), e = c1(v.lad * 4 - 3), X = 330;
        let g = h.rect(W[0] - 26, 22, 26, W[1] - 22, { fill: C.blueL }) + h.line(W[0], 22, W[0], W[1], { w: 4 }) + h.line(W[0] - 26, W[1], 600, W[1], { w: 4 }) + h.right(W, K, F, { s: 14 });
        for (let i = 1; i < 10; i++) { const x = F[0] + ux * i * 32, z = F[1] + uy * i * 32; g += h.line(x - uy * 9, z + ux * 9, x + uy * 9, z - ux * 9, { c: C.pri, w: 4 }); }
        g += h.line(W[0], W[1], W[0], K[1], { c: C.ok, w: 7, op: e }) + h.seg(F, K, { c: C.pri, w: 9 });
        g += T((F[0] + K[0]) / 2 + 48, (F[1] + K[1]) / 2 - 4, '2.5', 28, { fill: C.pri }) + T(W[0] + f * u / 2, W[1] + 36, '0.7', 28, { op: e }) + T(66, 214, '？', 30, { op: c1(3 - v.lad * 4) }) + T(66, 214, '2.4', 30, { fill: C.ok, op: e });
        g += T(X, 90, '梯子就是斜邊', 28, L_) + h.g(e, T(X, 156, '2.5^{2}−0.7^{2}', 30, L_) + T(X, 204, '＝6.25−0.49', 30, L_) + T(X, 252, '＝5.76', 30, L_) + T(X, 312, '√{5.76}＝2.4（公尺）', 28, { ...L_, fill: C.ok }));
        s += h.g(on(3), g);
      }
      return s;
    },
    prac: [
      { q: '(1, 3) 和 (6, 15) 的距離是多少？', calc: { f: 'dist', p: [1, 3], q: [6, 15] }, opts: ['17', '13', '169', '7'], ans: 1,
        why: '水平差 5、鉛垂差 12，5^{2}＋12^{2}＝169，√{169}＝13。17 是把 5 和 12 直接相加；169 是忘了開根號；7 是把 12 和 5 相減。' },
      { q: '(−4, 3) 和 (4, −12) 的距離是多少？', calc: { f: 'dist', p: [-4, 3], q: [4, -12] }, opts: ['9', '23', '289', '17'], ans: 3,
        why: '水平差 4−(−4)＝8，鉛垂差 3−(−12)＝15，64＋225＝289，√{289}＝17。9 是沒看負號，水平算成 0、鉛垂算成 9；23 是把 8 和 15 直接相加；289 是忘了開根號。' },
      { q: '從 12 公尺高的柱子頂端拉一條直的繩子，到離柱子底部 9 公尺的地上。繩子長幾公尺？', calc: { f: 'rope', a: 12, b: 9 }, fields: [{ suf: '公尺', t: 'num' }], ans: [15],
        why: '柱子和地面是直角，繩子就是斜邊：12^{2}＋9^{2}＝144＋81＝225，√{225}＝15。寫 21 是把兩段直接相加；寫 3 是把兩段直接相減。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CG = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
