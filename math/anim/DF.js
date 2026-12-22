/* anim/DF.js — 🎬 DF 特殊角（九上 1-4）：正方形剪一半 → 1：1：√2；正三角形剪一半 → 1：√3：2。斜邊最長，所以放 2，不是 √3。
   顏色跟 DE、DG、DH 同一套：直角記號＝黑色，斜邊＝橘色，兩股＝藍、綠。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const L = 10, L2 = 5, HALF = L / 2, R3 = Math.sqrt(3);   // 正方形、正三角形的邊長；第 3 步換成的邊長
  const US = 24, Q = [56, 330], UT = 26, B = [50, 310];    // 1 公分畫幾點；兩個圖的左下角
  const S = {
    id: 'DF', title: '特殊角：邊長比怎麼來', icon: '🔺', H: 404,
    key: { l: L, l2: L2, half: HALF, us: US, q: Q, ut: UT, b: B },
    // p＝第幾張圖：1 正方形、2 正三角形、3 三角比；c 剪開、f 算斜邊、z 換邊長；d 剪開、e 一半、g 高、m 比、w 錯法；k 三角比
    v0: { p: 1, c: 0, f: 0, z: 0, d: 0, e: 0, g: 0, m: 0, w: 0, k: 0 },
    steps: [
      { t: '邊長 10 的正方形，沿對角線剪開。一半是直角三角形，三個角是 45°、45°、90°。', v: { c: 1 }, ms: 2400 },
      { t: '斜邊多長？用畢氏定理：10^{2}＋10^{2}＝200，斜邊是 √{200}＝10√{2}。', v: { f: 1 }, ms: 1600 },
      { t: '換成邊長 5，斜邊就是 5√{2}。角都一樣就會相似，所以邊長比都是 1：1：√{2}。', v: { z: 1 }, ms: 2000 },
      { t: '再拿邊長 10 的正三角形，從頂點垂直剪下去。一半的三個角是 30°、60°、90°。', v: { p: 2, d: 1 }, ms: 3000 },
      { t: '兩半的斜邊都是 10，高共用，又有直角，所以全等，底各是 5。30° 對面的邊就是斜邊的一半。', v: { e: 1 }, ms: 1500 },
      { t: '高也用畢氏定理：10^{2}−5^{2}＝75，高是 √{75}＝5√{3}。', v: { g: 1 }, ms: 1600 },
      { t: '對著 30°、60°、90° 的邊是 5：5√{3}：10。每個都除以 5，就是 1：√{3}：2。', v: { m: 1 }, ms: 2400, lin: ['m'] },
      { t: '別照順序排成 1：2：√{3}，斜邊會變成 √{3}。√{3} 約 1.73，比 2 小，最長的斜邊要放 2。', v: { w: 1 }, ms: 2000 },
      { t: '所以 sin 30°＝[[1/2]]、sin 60°＝[[√{3}/2]]、tan 45°＝1。忘了就再剪一次！', v: { p: 3, k: 1 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2), X = 514;
      const T = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      const box = (y, s, k, size, op) => h.g(op == null ? 1 : op, h.rect(X - 112, y, 224, 58, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + 29 + (size || 28) * 0.36, s, size || 28));
      let s = '';

      // ── 1 正方形剪一半（直角在左下角）──
      if (on(1) > 0.01) {
        const a = h.lerp(L, L2, v.z) * US, R = [Q[0] + a, Q[1]], P = [Q[0], Q[1] - a], big = L * US, t = c1(v.c * 1.7 - 0.7), mv = [t * 52, -t * 44];
        const o2 = off(v.f), c = v.f > 0.01 ? c1(v.f * 2) : 0; let g = '';
        g += h.poly([[Q[0] + big, Q[1] - big], [Q[0] + big, Q[1]], [Q[0], Q[1] - big]].map(p => [p[0] + mv[0], p[1] + mv[1]]), { fill: C.purL, c: C.mute, w: 3, op: o2 });
        g += h.poly([Q, [Q[0] + big, Q[1]], [Q[0], Q[1] - big]], { c: C.mute, w: 2.5, dash: '8 7', op: late(v.z) });
        g += h.poly([Q, R, P], { fill: C.paper }) + h.seg(Q, P, { c: C.blue, w: 5 }) + h.seg(Q, R, { c: C.ok, w: 5 }) + h.seg(P, R, { c: C.pri, w: 5 + 4 * c * off(v.z), dash: v.c < 0.35 ? '10 8' : '' }) + h.right(Q, P, R);
        const an = late(v.c) * off(v.z);
        g += h.g(an, h.ang(R, Q, P, '45°', { r: 42, lr: 82, c: C.pur }) + h.ang(P, Q, R, '45°', { r: 42, lr: 82, c: C.pur })) + h.g(late(v.z), h.ang(R, Q, P, '', { r: 30, c: C.pur }) + h.ang(P, Q, R, '', { r: 30, c: C.pur }));
        const lab = (n, op) => h.g(op, T(Q[0] - 24, Q[1] - a / 2 + 9, String(n), 26, { fill: C.blue }) + T(Q[0] + a / 2, Q[1] + 34, String(n), 26, { fill: C.ok }));
        g += lab(L, off(v.z)) + lab(L2, late(v.z));
        const m = [Q[0] + a / 2 + 32, Q[1] - a / 2 - 30 + 9]; g += T(m[0], m[1], v.f < 0.5 ? '？' : L + '√{2}', 28, { fill: C.pri, op: (v.f < 0.5 ? late(v.c) * off(v.f) * o2 : late(v.f)) * off(v.z) }) + T(m[0], m[1], L2 + '√{2}', 28, { fill: C.pri, op: late(v.z) });
        g += h.g(off(v.f), T(X, 160, '正方形剪一半', 28) + T(X, 210, '兩股都是 10', 26, { op: late(v.c) }));
        g += h.g(late(v.f) * off(v.z), T(X, 100, '畢氏定理', 26) + T(X, 156, `${L}^{2}＋${L}^{2}＝${2 * L * L}`, 28) + box(196, `√{${2 * L * L}}＝${L}√{2}`, 'pri'));
        g += h.g(late(v.z), T(X, 96, `${L}：${L}：${L}√{2}`, 28) + T(X, 156, `${L2}：${L2}：${L2}√{2}`, 28) + T(X, 214, '都是', 26) + box(236, '1：1：√{2}', 'pri', 32));
        s += h.g(on(1), g);
      }

      // ── 2 正三角形剪一半（直角在底邊中點）──
      if (on(2) > 0.01) {
        const M = [B[0] + HALF * UT, B[1]], A = [M[0], B[1] - HALF * R3 * UT], D = [B[0] + L * UT, B[1]], t = v.p > 1.99 ? late(v.d) : 0, mv = t * 50 + v.g * 30, w = v.w, sh = p => [p[0] + mv, p[1]];
        const o2 = off(v.g); let g = '';
        g += h.g(o2, h.poly([A, M, D].map(sh), { fill: C.purL }) + h.seg(sh(A), sh(D), { c: C.pri, w: 5 }) + h.seg(sh(M), sh(D), { c: C.blue, w: 5 }) + h.seg(sh(A), sh(M), { c: C.ok, w: 4, op: t }) + h.right(sh(M), sh(A), sh(D), { op: t }));
        g += h.poly([A, B, M], { fill: C.paper }) + h.seg(A, M, { c: C.ok, w: 5, dash: t < 0.05 ? '10 8' : '' }) + h.seg(B, M, { c: C.blue, w: 5 + 4 * late(v.e) * off(v.g) }) + h.seg(A, B, { c: C.pri, w: 5 + 4 * v.w }) + h.right(M, A, B);
        const an = late(t); g += h.g(an, h.ang(B, M, A, '60°', { r: 36, lr: 72, c: C.pur }) + h.ang(A, B, M, '30°', { r: 62, lr: 122, c: C.pur }));
        const hy = [h.mix(A, B, 0.5)[0] - 28, h.mix(A, B, 0.5)[1] - 6], bs = [(B[0] + M[0]) / 2, B[1] + 34], ht = [M[0] + 12, (A[1] + M[1]) / 2 + 9], hd = sh([h.mix(A, D, 0.5)[0] + 28, hy[1]]);
        g += T(M[0], bs[1], String(L), 26, { fill: C.blue, op: off(t) }) + h.g(off(w), T(hy[0], hy[1], String(L), 26, { fill: C.pri }) + T(bs[0], bs[1], String(HALF), 28, { fill: C.blue, op: late(v.e) }) + T(ht[0], ht[1], HALF + '√{3}', 28, { fill: C.ok, anchor: 'start', op: late(v.g) }));
        g += h.g(o2, T(hd[0], hd[1], String(L), 26, { fill: C.pri }) + T(sh([(M[0] + D[0]) / 2, 0])[0], bs[1], String(HALF), 28, { fill: C.blue, op: late(v.e) }));
        g += h.g(late(w), T(hy[0] - 10, hy[1], '√{3}？', 28, { fill: C.no }) + T(bs[0], bs[1], '1', 28, { fill: C.blue }) + T(ht[0], ht[1], '2？', 28, { fill: C.no, anchor: 'start' }));
        g += h.g(late(v.d) * off(v.e), T(X, 150, '三個角共 180°', 28) + T(X, 204, '180−90−60＝30', 28, { fill: C.pur }));
        g += h.g(late(v.e) * off(v.g), T(X, 74, '斜邊都是 10', 26, { fill: C.pri }) + T(X, 114, '高共用', 26, { fill: C.ok }) + T(X, 154, '都有直角', 26) + T(X, 202, '→ 兩半全等', 26) + box(232, `${L}÷2＝${HALF}`, 'blue', 30));
        g += h.g(late(v.g) * off(v.m * 5), T(X, 100, '畢氏定理', 26) + T(X, 156, `${L}^{2}−${HALF}^{2}＝${L * L - HALF * HALF}`, 28) + box(196, `√{${L * L - HALF * HALF}}＝${HALF}√{3}`, 'ok'));
        // 角 → 對邊 → 比
        const col = [[X - 76, 'blue', '30°', HALF, '1'], [X, 'ok', '60°', HALF + '√{3}', '√{3}'], [X + 76, 'pri', '90°', L, '2']];
        g += h.g(late(c1(v.m * 5)) * off(w), T(X, 64, '角', 26) + T(X, 160, '對面的邊', 26) + h.rect(X - 116, 276, 232, 60, { fill: C.priL, c: C.pri, rx: 10, op: c1(v.m * 5 - 3.6) }) + T(X, 252, '都÷5', 26, { op: c1(v.m * 5 - 3) }) + col.map((c, i) => T(c[0], 104, c[2], 26, { fill: C[c[1]] }) + T(c[0], 200, String(c[3]), 28, { fill: C[c[1]], op: c1(v.m * 5 - 1 - i * 0.6) }) + T(c[0], 316, c[4], 30, { fill: C[c[1]], op: c1(v.m * 5 - 3.6) }) + (i ? T(c[0] - 38, 316, '：', 30, { op: c1(v.m * 5 - 3.6) }) : '')).join(''));
        // 錯法：比長短，1 畫 86 點
        const k = 86, x0 = X - k, gr = late(w); g += h.g(gr, box(36, '✗ 1：2：√{3}', 'no', 30) + T(X, 140, '√{3} 約 1.73', 26, { fill: C.no }) + h.rect(x0, 154, k * R3 * gr, 24, { fill: C.noL, c: C.no }) + T(X, 216, '2 比較長', 26, { fill: C.pri }) + h.rect(x0, 230, k * 2 * gr, 24, { fill: C.priL, c: C.pri }) + box(286, '✓ 1：√{3}：2', 'ok', 30));
        s += h.g(on(2), g);
      }

      // ── 3 三角比 ──
      if (on(3) > 0.01) {
        const u = 110, b = [54, 268], m = [b[0] + u, b[1]], a = [m[0], b[1] - u * R3], n = 150, q = [404, 268], r = [q[0] + n, q[1]], t = [q[0], q[1] - n], K = i => c1(v.k * 6 - 3 - i);
        let g = h.seg(a, m, { c: C.ok, w: 5 }) + h.seg(b, m, { c: C.blue, w: 5 }) + h.seg(a, b, { c: C.pri, w: 5 }) + h.right(m, a, b) + h.ang(b, m, a, '60°', { r: 32, lr: 66, c: C.pur }) + h.ang(a, b, m, '30°', { r: 52, lr: 122, c: C.pur });
        g += T((b[0] + m[0]) / 2, b[1] + 32, '1', 28, { fill: C.blue }) + T(m[0] + 12, 186, '√{3}', 28, { fill: C.ok, anchor: 'start' }) + T(h.mix(a, b, 0.5)[0] - 24, h.mix(a, b, 0.5)[1] - 4, '2', 28, { fill: C.pri });
        g += h.seg(q, t, { c: C.blue, w: 5 }) + h.seg(q, r, { c: C.ok, w: 5 }) + h.seg(t, r, { c: C.pri, w: 5 }) + h.right(q, r, t) + h.ang(r, q, t, '45°', { r: 34, lr: 72, c: C.pur }) + T(q[0] - 20, 204, '1', 28, { fill: C.blue }) + T(q[0] + n / 2, q[1] + 32, '1', 28, { fill: C.ok }) + T(q[0] + n / 2 + 34, q[1] - n / 2 - 22, '√{2}', 28, { fill: C.pri });
        g += T(98, 364, 'sin 30°＝[[1/2]]', 27, { op: K(0) }) + T(306, 364, 'sin 60°＝[[√{3}/2]]', 27, { op: K(1) }) + T(526, 364, 'tan 45°＝1', 27, { op: K(2) });
        s += h.g(on(3), g);
      }
      return s;
    },
    prac: [
      { q: '直角三角形的三個角是 30°、60°、90°，斜邊長 12。60° 對面的邊有多長？', calc: { f: 'opp60', hyp: 12 }, opts: ['6', '6√{3}', '12√{3}', '6√{2}'], ans: 1,
        why: '比是 1：√{3}：2，斜邊 12 是 2 份，1 份是 6，60° 對面是 √{3} 份，也就是 6√{3}。6 是 30° 對面的邊；12√{3} 是忘了先除以 2；6√{2} 是用成 45° 那種三角形的比。' },
      { q: '等腰直角三角形的斜邊長 8，一股有多長？', calc: { f: 'leg45', hyp: 8 }, opts: ['4', '8√{2}', '4√{2}'], ans: 2,
        why: '比是 1：1：√{2}，一股＝8÷√{2}＝4√{2}。檢查：(4√{2})^{2}＋(4√{2})^{2}＝32＋32＝64＝8^{2}。4 是斜邊直接除以 2；8√{2} 是該除卻用乘的，股不會比斜邊長。' },
      { q: '斜坡和地面的夾角是 30°。沿著斜坡走 40 公尺，會升高幾公尺？', calc: { f: 'opp30', hyp: 40 }, fields: [{ suf: '公尺', t: 'num' }], ans: [20],
        why: '走的 40 公尺是斜邊，升高的是 30° 對面的邊，是斜邊的一半：40÷2＝20（公尺）。如果算成 20√{3}，那是水平前進的距離，不是升高。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
