/* anim/CP.js — 🎬 CP 等比數列（八下 1-3）：紙對折 1、2、4、8、16 層 → 公比；每次加 4 和每次乘 3 比高；公比＝後面÷前面；第 5 項 2×3^4＝162（只乘 4 次）；負的、比 1 小的公比；4、8、12 不是等比。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const FOLD = [1, 2, 4, 8, 16], ADD = [2, 6, 10, 14], MUL = [2, 6, 18, 54, 162, 486], NEG = [3, -6, 12, -24], HALF = [80, 40, 20, 10, 5], NOT = [4, 8, 12];
  const U = { bar: 5, neg: 7, half: 3.5, not: 14 };                        // 每張柱子圖裡，1 有多高
  const S = {
    id: 'CP', title: '等比數列：每次乘一樣的', icon: '🦠', H: 404,
    key: { FOLD, ADD, MUL, NEG, HALF, NOT, U },
    v0: { sc: 1, f: 0, ar: 0, b: 0, p4: 0, p5: 0, p6: 0, s7: 0, s8: 0, s9: 0 },
    steps: [
      { t: '紙對折 1 次變 2 層，再折變 4 層、8 層、16 層，每次都乘 2。圖只比層數，沒畫紙變小。', v: { f: 4 }, ms: 5600, lin: ['f'] },
      { t: '像這樣，每次都乘一樣的數，叫等比數列。乘的那個數叫公比，這裡的公比是 2。', v: { ar: 1 }, ms: 2000 },
      { t: '同樣從 2、6 開始：每次加 4，接 10、14；每次乘 3，接 18、54。柱子差很多！', v: { sc: 2, b: 1 }, ms: 4600, lin: ['sc', 'b'] },
      { t: '公比＝後面÷前面：6÷2＝3，18÷6＝3。錯法：前面÷後面得到 [[1/3]]，方向反了。', v: { sc: 3, p4: 1 }, ms: 4600, lin: ['sc', 'p4'] },
      { t: '2、6、18……第 5 項是多少？從第 1 項走 4 步，乘 4 次 3，所以是 2×3^{4}＝162。', v: { p5: 1 }, ms: 2800 },
      { t: '錯法：乘 5 次變 486，多乘一次。還有，3^{4} 是 3×3×3×3＝81，不是 3×4。', v: { p6: 1 }, ms: 2800 },
      { t: '公比可以是負的：3、−6、12、−24，每次乘 (−2)，正負輪流跳。', v: { sc: 4, s7: 1 }, ms: 4600, lin: ['sc', 's7'] },
      { t: '公比也可以比 1 小：80、40、20、10、5，每次剩一半，公比是 [[1/2]]。', v: { sc: 5, s8: 1 }, ms: 4600, lin: ['sc', 's8'] },
      { t: '4、8、12 是等比嗎？8÷4＝2，12÷8＝1.5，不一樣，所以不是。', v: { sc: 6, s9: 1 }, ms: 4200, lin: ['sc', 's9'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, sq = (x, a, b) => c1((x - a) / (b - a)), off = x => c1(1 - x * 3), late = x => c1(x * 6 - 5), ease = x => x * x * (3 - 2 * x);
      const T = (x, y, s, op, o) => h.math(x, y, s, Object.assign({ size: 28, op: op == null ? 1 : op }, o));
      const sc = Math.floor(v.sc) + c1(v.sc % 1 * 4), on = n => c1(1 - Math.abs(sc - n) * 2.2);   // 換場只用這一步的前四分之一
      let s = '';
      if (on(1) > 0) {
        // 紙的側面：一條＝一層。先把上一疊搬過來（攤開＝左右各一半），右半邊繞著摺線翻到左半邊上面
        const W = 64, P = 10, B = 240, X = i => 20 + 111 * i, sheet = (n, x, pv, deg, op) => h.g(op, Array.from({ length: n }, (_, j) => { const y = B - P * (j + 1); return h.poly([[x, y + 1], [x + W, y + 1], [x + W, y + P - 1], [x, y + P - 1]].map(p => pv ? h.rot(p, pv, deg) : p), { fill: C.priL, c: C.pri, w: 2 }); }).join(''));
        let g = sheet(1, X(0), null, 0, 1);
        FOLD.forEach((n, i) => {
          const p = i ? c1(v.f - i + 1) : 1, cx = X(i) + W / 2;
          if (i && p > 0) { const m = n / 2, x = h.lerp(X(i - 1), X(i), ease(sq(p, 0, 0.35))), pv = [x + W, B - P * m]; g += sheet(m, x, null, 0, 1) + sheet(m, x + W, pv, -180 * ease(sq(p, 0.4, 0.9)), sq(p, 0.12, 0.3)); }
          g += h.g(sq(p, 0.9, 1), T(cx, 290, n + ' 層', 1, { size: 26 }) + h.text(cx, 326, i ? `折 ${i} 次` : '沒折', { size: 22, fill: C.mute }));
          if (i) { const k = sq(v.ar, 0.15 * i, 0.15 * i + 0.15), a = X(i - 1) + W / 2 + 38, b = cx - 38; if (k > 0) g += h.arrow([a, 282], [a + (b - a) * k, 282], { c: C.pur, w: 4, s: 11 }) + T((a + b) / 2, 266, '×2', sq(k, 0.6, 1), { size: 24, fill: C.pur }); }
        });
        s += h.g(on(1), g + T(320, 380, '每次乘 2 → 公比是 2', late(v.ar), { size: 30, fill: C.pur }));
      }
      if (on(2) > 0) {
        const B = 316, set = (a, x0, c, f, sg) => { const L = h.axis(x0, x0 + 65 * 3, B, 0, 3); return a.map((n, i) => { const k = sq(v.b, 0.3 + 0.15 * i, 0.44 + 0.15 * i), y = h.lerp(i ? a[i - 1] : 0, n, ease(k)) * U.bar; return k <= 0 ? '' : h.rect(L.x(i) - 22, B - y, 44, y, { fill: f, c, w: 3 }) + T(L.x(i), B - n * U.bar - 10, n, sq(k, 0.9, 1), { size: 26, fill: c }) + (i ? L.hop(i - 1, i - 1 + k, k >= 1 ? sg : '', { ht: -18, c }) : ''); }).join(''); };
        s += h.g(on(2), h.line(24, B, 292, B, { w: 3 }) + h.line(346, B, 616, B, { w: 3 }) + T(158, 150, '每次加 4', 1, { fill: C.blue }) + T(430, 150, '每次乘 3', 1, { fill: C.pri })
          + set(ADD, 60, C.blue, C.blueL, '＋4') + set(MUL.slice(0, 4), 384, C.pri, C.priL, '×3'));
      }
      if (on(3) > 0) {
        const q = ease(sq(v.p6, 0.05, 0.4)), x0 = h.lerp(68, 54, q), pw = h.lerp(126, 106, q), L = h.axis(x0, x0 + pw * 5, 124, 0, 5), X = L.x;
        const chip = (i, op, bad) => h.g(op, h.rect(X(i) - 38, 126, 76, 52, { fill: bad ? C.noL : C.paper, c: bad ? C.no : C.blue, w: 3, rx: 10, dash: bad && '7 5' }) + T(X(i), 163, MUL[i], 1, { size: 30, fill: bad ? C.no : C.blue }));
        const hop = (i, k, c) => L.hop(i, i + k, k >= 1 ? '×3' : '', { ht: 28, c }), txt = (i, s1, c, op) => h.text(X(i), 214, s1, { size: 24, fill: c, op });
        const d1 = sq(v.p4, 0.42, 0.52), d2 = sq(v.p4, 0.6, 0.7), fr = ease(sq(v.p4, 0.53, 0.6)), h2 = sq(v.p4, 0.76, 0.86);
        let g = [0, 1, 2].map(i => chip(i, 1)).join('') + T(X(3), 160, '……', off(v.p5), { size: 30 });
        // 相鄰兩個一組，後面÷前面
        g += h.rect(X(fr) - 48, 116, pw + 96, 72, { c: C.pri, w: 4, dash: '9 6', rx: 14, op: sq(v.p4, 0.34, 0.4) * (1 - sq(v.p4, 0.72, 0.76)) }) + h.g(off(v.p5), T(X(0.5), 228, '6÷2＝3', d1, { size: 25, fill: C.pri }) + T(X(1.5), 228, '18÷6＝3', d2, { size: 25, fill: C.pri }) + T(320, 292, '公比＝後面÷前面＝3', sq(v.p4, 0.72, 0.8), { size: 30, fill: C.ok }) + T(320, 356, '✗ 2÷6＝[[1/3]]，方向反了', sq(v.p4, 0.88, 0.96), { fill: C.no }));
        g += hop(0, h2, C.pri) + hop(1, h2, C.pri) + hop(2, sq(v.p5, 0.1, 0.35), C.pri) + chip(3, sq(v.p5, 0.33, 0.4)) + hop(3, sq(v.p5, 0.4, 0.65), C.pri) + chip(4, sq(v.p5, 0.63, 0.7));
        g += txt(0, '第 1 項', C.ink, sq(v.p5, 0.34, 0.45)) + txt(4, '第 5 項', C.ink, sq(v.p5, 0.7, 0.8));
        g += h.g(off(v.p6), T(320, 290, '走 4 步 → 乘 4 次 3', sq(v.p5, 0.7, 0.8), { size: 30 }) + T(320, 348, '2×3^{4}＝2×81＝162', sq(v.p5, 0.88, 1), { size: 32, fill: C.ok }));
        // 多乘一次＝跑到第 6 項
        g += hop(4, sq(v.p6, 0.4, 0.65), C.no) + chip(5, sq(v.p6, 0.62, 0.7), 1) + txt(5, '第 6 項', C.no, sq(v.p6, 0.65, 0.75));
        g += T(320, 278, '✗ 2×3^{5}＝486，多乘一次', sq(v.p6, 0.7, 0.8), { fill: C.no }) + T(320, 332, '✓ 3^{4}＝3×3×3×3＝81', sq(v.p6, 0.82, 0.9), { size: 30, fill: C.ok }) + T(320, 382, '✗ 3×4＝12，把次方當成乘', late(v.p6), { fill: C.no });
        s += h.g(on(3), g);
      }
      if (on(4) > 0) {
        const Z = 150, X = i => 110 + 140 * i;   // 每一根從上一根的樣子開始，拉過 0 的另一邊
        s += h.g(on(4), h.line(50, Z, 590, Z, { w: 3, c: C.mute }) + h.text(30, Z + 8, '0', { size: 24 }) + NEG.map((n, i) => { const k = sq(v.s7, 0.3 + 0.15 * i, 0.44 + 0.15 * i), y = h.lerp(i ? NEG[i - 1] : 0, n, ease(k)) * U.neg; return k <= 0 ? '' : h.rect(X(i) - 30, Math.min(Z, Z - y), 60, Math.abs(y), { fill: y < 0 ? C.noL : C.blueL, c: y < 0 ? C.no : C.blue, w: 3 }) + T(X(i), Z - n * U.neg + (n < 0 ? 32 : -10), h.n(n), sq(k, 0.9, 1), { size: 30, fill: n < 0 ? C.no : C.blue }) + (i ? T(X(i) - 70, Z - 12, '×(−2)', sq(k, 0, 0.3), { size: 22, fill: C.pur }) : ''); }).join('')
          + T(320, 390, '公比 −2：正、負輪流', sq(v.s7, 0.92, 1), { size: 30, fill: C.pur }));
      }
      if (on(5) > 0) {
        const B = 352, X = i => 80 + 118 * i, u = U.half;   // 虛線＝上一根的高度，每次縮掉一半；數字放柱子下面，才不會看成虛線那麼高
        s += h.g(on(5), h.line(30, B, 610, B, { w: 3 }) + HALF.map((n, i) => { const k = sq(v.s8, 0.3 + 0.13 * i, 0.4 + 0.13 * i), p = i ? HALF[i - 1] : 0, now = h.lerp(p, n, ease(k)); return k <= 0 ? '' : (i ? h.rect(X(i) - 32, B - p * u, 64, (p - now) * u, { c: C.mute, dash: '6 5', w: 2.5 }) : '') + h.rect(X(i) - 32, B - now * u, 64, now * u, { fill: C.okL, c: C.ok, w: 3 }) + T(X(i), B + 36, n, sq(k, 0.9, 1), { size: 28, fill: C.ok }); }).join('')
          + T(440, 80, '每次 ×[[1/2]]', sq(v.s8, 0.45, 0.5), { size: 32, fill: C.pur }) + T(440, 150, '每次都剩一半', sq(v.s8, 0.92, 1), { size: 30 }));
      }
      if (on(6) > 0) {
        const B = 290, X = i => 130 + 190 * i, u = U.not, x = v.s9, step = (i, a, r, q, c) => { const o = sq(x, a, a + 0.06); return h.arrow([X(i) + 50, 270], [X(i) + 50 + 90 * o, 270], { c, op: o }) + T(X(i + 0.5), 254, r, o, { fill: c }) + T(X(i + 0.5), 330, q, o, { fill: c }); };
        s += h.g(on(6), h.line(60, B, 580, B, { w: 3 }) + h.rect(X(2) - 40, B - 16 * u, 80, 16 * u, { c: C.mute, dash: '7 5', w: 3, op: sq(x, 0.8, 0.86) }) + T(X(2), B - 16 * u - 12, '×2 要到 16', sq(x, 0.8, 0.86), { size: 24, fill: C.mute })
          + NOT.map((n, i) => { const k = sq(x, 0.3 + 0.08 * i, 0.38 + 0.08 * i); return h.rect(X(i) - 40, B - n * u * k, 80, n * u * k, { fill: C.blueL, c: C.blue, w: 3 }) + T(X(i), B - n * u - 10, n, sq(k, 0.9, 1), { fill: C.blue }); }).join('')
          + step(0, 0.56, '×2', '8÷4＝2', C.ok) + step(1, 0.68, '×1.5', '12÷8＝1.5', C.no) + T(320, 384, '乘的數不一樣 → 不是等比', sq(x, 0.92, 1), { size: 30, fill: C.no }));
      }
      return s;
    },
    prac: [
      { q: '等比數列首項 3、公比 2，第 6 項是多少？', calc: { f: 'geo', a: 3, r: [2, 1], n: 6 }, opts: ['192', '30', '13', '96'], ans: 3,
        why: '第 1 項到第 6 項走 5 步，乘 5 次 2：3×2^{5}＝3×32＝96。192 是乘了 6 次，多乘一次；30 是把 2^{5} 算成 2×5；13 是當成等差，每次加 2。' },
      { q: '12、−6、3……是等比數列，公比是多少？', calc: { f: 'ratio', s: [12, -6, 3] }, opts: ['−2', '−[[1/2]]', '[[1/2]]', '−18'], ans: 1,
        why: '後面÷前面：(−6)÷12 和 3÷(−6)，兩個都是 −[[1/2]]，這就是公比。−2 是前面÷後面，除反了；[[1/2]] 是漏了負號；−18 是 −6−12，用減的，那是找公差的算法。' },
      { q: '等比數列首項 320、公比 [[1/2]]，第 5 項是多少？', calc: { f: 'geo', a: 320, r: [1, 2], n: 5 }, fields: [{ t: 'num' }], ans: [20],
        why: '走 4 步，剩一半剩 4 次：320、160、80、40、20，第 5 項是 20。寫 10 是多乘一次，那是第 6 項；寫 40 是少乘一次，那是第 4 項。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CP = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
