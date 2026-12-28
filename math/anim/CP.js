/* anim/CP.js — 🎬 CP 等比數列（八下 1-3）：紙對折 1、2、4、8、16 層 → 公比；每次加 4 和每次乘 3 比高；公比＝後面÷前面；第 5 項 2×3^4＝162（只乘 4 次）；負的、比 1 小的公比；4、8、12 不是等比。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：紙一次一次對折疊高；柱子從上一根的高度變到下一根；數字卡先放大看公比，再拉遠走 4 步。紫＝公比。 */
(function (G) {
  'use strict';
  const FOLD = [1, 2, 4, 8, 16], ADD = [2, 6, 10, 14], MUL = [2, 6, 18, 54, 162, 486], NEG = [3, -6, 12, -24], HALF = [80, 40, 20, 10, 5], NOT = [4, 8, 12];
  const U = { bar: 5, neg: 7, half: 3.5, not: 14 };                        // 每張柱子圖裡，1 有多高
  const S = {
    id: 'CP', title: '等比數列：每次乘一樣的', icon: '🦠', H: 400, look: 2,
    key: { FOLD, ADD, MUL, NEG, HALF, NOT, U },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '紙對折 1 次變 2 層，再折變 4 層、8 層、16 層，每次都乘 2。圖只比層數，沒畫紙變小。', v: { p: 1 }, ms: 5000, lin: ['p'] },
      { t: '像這樣，每次都乘一樣的數，叫等比數列。乘的那個數叫公比，這裡的公比是 2。', v: { p: 2 }, ms: 2600, lin: ['p'] },
      { t: '同樣從 2、6 開始：每次加 4，接 10、14；每次乘 3，接 18、54。柱子差很多！', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '公比＝後面÷前面：6÷2＝3，18÷6＝3。錯法：前面÷後面得到 [[1/3]]，方向反了。', v: { p: 4 }, ms: 5000, lin: ['p'] },
      { t: '2、6、18……第 5 項是多少？從第 1 項走 4 步，乘 4 次 3，所以是 2×3^{4}＝162。', v: { p: 5 }, ms: 4200, lin: ['p'] },
      { t: '錯法：乘 5 次變 486，多乘一次。還有，3^{4} 是 3×3×3×3＝81，不是 3×4。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '公比可以是負的：3、−6、12、−24，每次乘 (−2)，正負輪流跳。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '公比也可以比 1 小：80、40、20、10、5，每次剩一半，公比是 [[1/2]]。', v: { p: 8 }, ms: 4600, lin: ['p'] },
      { t: '4、8、12 是等比嗎？8÷4＝2，12÷8＝1.5，不一樣，所以不是。', v: { p: 9 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, on = (a, b) => c1((p - a) / (b - a)), ease = x => x * x * (3 - 2 * x), EZ = (a, b) => ease(on(a, b)), during = (a, b) => Math.min(on(a, a + 0.05), 1 - on(b, b + 0.02));
      const pop = (x, y, k, s, size, fill) => h.pop(x, y - size * 0.36, k, (/[\^\[]/.test(s) ? h.math : h.text)(0, size * 0.36, s, { size, fill }));   // y＝字的底線
      const pow = (y, k, a, b, c) => { const w = h.mathW(a, 44), w2 = h.mathW(b, 44), x = -(w + w2 + 6) / 2; return h.pop(320, y - 16, k, h.math(x, 16, a, { size: 44, fill: c, anchor: 'start' }) + h.math(x + w + 6, 16, b, { size: 44, fill: c, anchor: 'start' })); };   // 有次方的一行，次方後面留一點空
      const scene = (a, b, f) => p > b || (a && p <= a) ? '' : f();   // 第 a＋1～b 步看得到的東西；換場直接切，不留空白、不疊兩張
      const GY = [290, 330, 206, 150, 344, 300], at = [2, 3, 6, 7, 8], gi = at.filter(a => p > a).length;   // 每一場的地面多高
      let s = h.band(gi ? h.lerp(GY[gi - 1], GY[gi], EZ(at[gi - 1], at[gi - 1] + 0.04)) : GY[0], C.okL);

      // ①② 紙的側面：一條＝一層。上一疊搬過來攤開（左右各一半），右半邊繞著摺線翻到左半邊上面
      s += scene(0, 2, () => {
        const W = 58, P = 14, B = GY[0], X = i => 8 + 112 * i, f = 4 * on(0.02, 0.98), sheet = (n, x, pv, deg, op) => h.g(op, Array.from({ length: n }, (_, j) => { const y = B - P * (j + 1); return h.poly([[x, y + 1], [x + W, y + 1], [x + W, y + P - 1], [x, y + P - 1]].map(q => pv ? h.rot(q, pv, deg) : q), { fill: C.priL, c: C.pri, w: 2.5 }); }).join(''));
        const L = h.axis(X(0) + W / 2, X(4) + W / 2, 330, 0, 4);
        let g = sheet(1, X(0), null, 0, 1);
        FOLD.forEach((n, i) => {
          const q = i ? c1(f - i + 1) : 1, sq = (a, b) => c1((q - a) / (b - a)), k = on(1.06 + 0.15 * (i - 1), 1.18 + 0.15 * (i - 1));
          if (i && q > 0) { const m = n / 2, x = h.lerp(X(i - 1), X(i), ease(sq(0, 0.3))), pv = [x + W, B - P * m]; g += sheet(m, x, null, 0, 1) + sheet(m, x + W, pv, -180 * ease(sq(0.36, 0.8)), sq(0.12, 0.28)); }
          g += pop(X(i) + W / 2, 326, i ? sq(0.82, 0.95) : 1, n + ' 層', 34);
          if (i) g += pop(190, 100, p > 1 ? 0 : Math.min(sq(0.02, 0.12), i < 4 ? 1 - c1((f - i) / 0.02) : 1), `折 ${i} 次`, 52, C.pri) + L.hop(i - 1, i - 1 + k, k >= 1 ? '×2' : '', { ht: -16, c: C.pur, size: 34 });
        });
        return g + pop(190, 86, during(1.02, 2), '每次 ×2', 48, C.pur) + pop(190, 156, during(1.74, 2), '公比 2', 60, C.pur);
      });

      // ③ 每次加 4、每次乘 3：前兩根一樣高
      s += scene(2, 3, () => {
        const B = GY[1], set = (a, x0, c, f, sg, hc) => { const L = h.axis(x0, x0 + 72 * 3, B, 0, 3); return a.map((n, i) => { const k = i ? on(2.08 + 0.2 * i, 2.24 + 0.2 * i) : on(2.03, 2.12), y = h.lerp(i ? a[i - 1] : 0, n, ease(k)) * U.bar; return k <= 0 ? '' : h.rect(L.x(i) - 22, B - y, 44, y, { fill: f, c, w: 4 }) + pop(L.x(i), B - n * U.bar - 10, c1(k * 6 - 5), String(n), 36, c) + (i ? L.hop(i - 1, i - 1 + k, k >= 1 ? sg : '', { ht: -12, c: hc, size: 32 }) : ''); }).join(''); };
        return h.line(20, B, 306, B, { w: 4 }) + h.line(334, B, 624, B, { w: 4 }) + pop(162, 190, on(1.97, 2.04), '每次加 4', 44, C.blue) + pop(424, 150, on(1.97, 2.04), '每次乘 3', 44, C.pri)
          + set(ADD, 54, C.blue, C.blueL, '＋4', C.blue) + set(MUL.slice(0, 4), 370, C.pri, C.priL, '×3', C.pur);
      });

      // ④⑤⑥ 數字卡：先放大看前 3 張，再拉遠走到第 5 項、第 6 項
      s += scene(3, 6, () => {
        const a = EZ(4.02, 4.1), b = EZ(5.02, 5.1), mv = (x, y, z) => h.lerp(h.lerp(x, y, a), z, b), Z = mv(1.5, 1.12, 1), Y0 = mv(138, 122, 118), X = i => 55 + 106 * i, L = h.axis(X(0), X(5), -26, 0, 5), PX = i => 320 + (i - 1) * 106 * 1.5;
        const chip = (i, k, bad) => h.pop(X(i), 0, k, h.rect(-40, -28, 80, 56, { fill: bad ? C.noL : i === 4 && p > 4.56 ? C.okL : C.paper, c: bad ? C.no : i === 4 && p > 4.56 ? C.ok : C.ink, w: 4, rx: 10, dash: bad && '8 6' }) + h.text(0, 13, String(MUL[i]), { size: 36, fill: bad ? C.no : i === 4 ? C.ok : C.ink }));
        const hop = (i, k, c) => L.hop(i, i + k, k >= 1 ? '×3' : '', { ht: 16, c, size: 32 }), nth = (i, k, c) => pop(X(i) - (i === 4 ? 10 : 0), 66, k, `第 ${i + 1} 項`, 32, c), h3 = on(3.62, 3.7);
        let g = [0, 1, 2].map(i => chip(i, 1)).join('') + hop(0, h3, C.pur) + hop(1, h3, C.pur) + hop(2, on(4.14, 4.28), C.pur) + chip(3, on(4.28, 4.34)) + hop(3, on(4.38, 4.52), C.pur) + chip(4, on(4.52, 4.58)) + nth(0, on(4.1, 4.16)) + nth(4, on(4.58, 4.64), C.ok) + hop(4, on(5.12, 5.28), C.no) + chip(5, on(5.28, 5.34), 1) + nth(5, on(5.32, 5.38), C.no);
        // 相鄰兩張一組，後面÷前面
        g += h.rect(X(EZ(3.32, 3.4)) - 47, -36, 200, 72, { c: C.pur, w: 5, rx: 14, dash: '10 7', op: during(3.06, 3.6) });
        g = h.g(1, g, `translate(${(320 - Z * X(mv(1, 2, 2.5))).toFixed(1)} ${Y0.toFixed(1)}) scale(${Z.toFixed(3)})`);
        g += pop(PX(0.5), 246, during(3.14, 4), '6÷2＝3', 36, C.pur) + pop(PX(1.5), 246, during(3.42, 4), '18÷6＝3', 36, C.pur) + pop(320, 306, during(3.72, 4), '公比＝後面÷前面', 42, C.ok) + pop(320, 365, during(3.86, 4), '✗ 公比＝2÷6＝[[1/3]]', 36, C.no);
        g += pop(320, 282, during(4.68, 5), '走 4 步，乘 4 次 3', 42, C.pur) + pop(320, 358, during(4.84, 5), '2×3^{4}＝162', 60, C.ok);
        return g + pop(320, 268, during(5.38, 6), '✗ 第 5 項＝2×3^{5}', 44, C.no) + pow(328, during(5.6, 6), '3^{4}', '＝3×3×3×3＝81', C.ok) + pow(387, during(5.82, 6), '✗ 3^{4}', '＝3×4', C.no);
      });

      // ⑦ 每一根從上一根的樣子開始，拉過 0 的另一邊
      s += scene(6, 7, () => {
        const B = GY[3], X = i => 110 + 145 * i;
        return h.line(56, B, 620, B, { w: 4 }) + h.text(34, B + 12, '0', { size: 34 }) + NEG.map((n, i) => { const k = i ? on(6.06 + 0.2 * i, 6.2 + 0.2 * i) : on(5.97, 6.08), y = h.lerp(i ? NEG[i - 1] : 0, n, ease(k)) * U.neg; return k <= 0 ? '' : h.rect(X(i) - 30, Math.min(B, B - y), 60, Math.abs(y), { fill: y < 0 ? C.blueL : C.priL, c: y < 0 ? C.blue : C.pri, w: 4 }) + pop(X(i), B - n * U.neg + (n < 0 ? 40 : -12), c1(k * 6 - 5), h.n(n), 40, n < 0 ? C.blue : C.pri); }).join('')
          + pop(220, 312, on(6.14, 6.2), '每次 ×(−2)', 46, C.pur) + pop(220, 374, on(6.84, 6.92), '正、負輪流', 46);
      });

      // ⑧ 虛線＝上一根的高度，每次砍掉一半；數字放柱子下面，才不會看成虛線那麼高
      s += scene(7, 8, () => {
        const B = GY[4], X = i => 80 + 120 * i, u = U.half;
        return h.line(24, B, 616, B, { w: 4 }) + HALF.map((n, i) => { const a = i ? 7.08 + 0.17 * i : 6.97, k = on(a, a + 0.12), b = i ? HALF[i - 1] : 0, now = h.lerp(b, n, ease(k)); return k <= 0 ? '' : (i ? h.rect(X(i) - 32, B - b * u, 64, (b - now) * u, { c: C.mute, dash: '7 6', w: 3 }) : '') + h.rect(X(i) - 32, B - now * u, 64, now * u, { fill: C.priL, c: C.pri, w: 4 }) + pop(X(i), B + 42, c1(k * 6 - 5), String(n), 40, C.pri); }).join('')
          + pop(440, 66, on(7.1, 7.16), '每次剩一半', 44) + pop(440, 142, on(7.88, 7.95), '公比 [[1/2]]', 46, C.pur);
      });

      // ⑨ 4、8、12：乘的數不一樣
      s += scene(8, 9, () => {
        const B = GY[5], X = i => 130 + 190 * i, u = U.not, L = h.axis(X(0), X(2), B, 0, 2);
        return h.line(50, B, 590, B, { w: 4 }) + h.rect(X(2) - 40, B - 16 * u, 80, 16 * u, { c: C.mute, dash: '8 7', w: 4, op: on(8.5, 8.56) }) + pop(X(2), B - 16 * u - 14, on(8.54, 8.6), '×2 是 16', 34, C.mute) + NOT.map((n, i) => { const k = on(7.97 + 0.08 * i, 8.06 + 0.08 * i); return h.rect(X(i) - 40, B - n * u * k, 80, n * u * k, { fill: C.priL, c: C.pri, w: 4 }) + pop(X(i), B - n * u - 11, c1(k * 4 - 3), String(n), 40, C.pri); }).join('')
          + [['8÷4＝2', '×2', C.pur, 8.32], ['12÷8＝1.5', '×1.5', C.no, 8.68]].map(([q, r, c, a], i) => h.arrow([X(i) + 48, 270], [X(i) + 48 + 94 * on(a, a + 0.06), 270], { c, w: 6, s: 16 }) + pop(X(i + 0.5), 250, on(a + 0.05, a + 0.1), r, 36, c) + pop(X(i + 0.5), 338, on(a + 0.08, a + 0.14), q, 36, c)).join('')
          + pop(320, 388, on(8.88, 8.95), '不一樣，不是等比', 44, C.no);
      });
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
