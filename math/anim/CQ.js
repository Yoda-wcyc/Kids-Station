/* anim/CQ.js — 🎬 CQ 一次函數（八下 2）：水箱 y＝2x＋1，往右 1 格升 2 格；放反變成 y＝x＋2；改後面的數上下移、改前面的數變陡變平；給 (1, 1)、(3, 7) 倒著找 y＝3x−2。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A0 = 2, B0 = 1, XS = [0, 1, 2, 3], WR = [1, 2], B1 = -1, AS = [2, 1, -1, 0];   // 主角 y＝2x＋1；放反的 y＝x＋2；第 7 步的 b；第 8 步的 a
  const P1 = [1, 1], P2 = [3, 7], A3 = (P2[1] - P1[1]) / (P2[0] - P1[0]), B3 = P1[1] - A3 * P1[0];   // 3、−2
  const OX = 140, OY = 291, U = 44, UY = 32, XR = [-2, 4], YR = [-3, 8], L1 = 42;       // 坐標一格 44×32；水箱 1 公升高 42
  const S = {
    id: 'CQ', title: '一次函數：走 1 格升多少', icon: '🪜', H: 408,
    key: { a: A0, b: B0, xs: XS, wr: WR, b1: B1, as: AS, p1: P1, p2: P2, a3: A3, b3: B3, ox: OX, oy: OY, u: U, uy: UY, l1: L1 },
    v0: { tk: 0, tm: 0, mp: 0, pl: 0, dn: 0, ln: 0, st: 0, hi: 0, wr: 0, mv: 0, q: 0, two: 0, l3: 0 },
    steps: [
      { t: '水箱本來有 1 公升水，每分鐘加 2 公升。x 分鐘後有 y 公升，就是 y＝2x＋1。', v: { tk: 1, tm: 3 }, ms: 3600, lin: ['tm'] },
      { t: '每一個 x 只對到一個 y，就說 y 是 x 的函數。如果一個 x 對到兩個 y，就不是函數。', v: { tk: 0, mp: 1 }, ms: 1800 },
      { t: 'x＝0、1、2、3，y＝1、3、5、7，描出 4 個點。看起來排得很直，連成一條直線。', v: { mp: 0, pl: 1, dn: 4, ln: 1 }, ms: 3200, lin: ['dn', 'ln'] },
      { t: '每往右 1 格，就往上 2 格，每次都一樣。這就是 x 前面的 2。', v: { st: 3 }, ms: 2600, lin: ['st'] },
      { t: '後面的 1，是 x＝0 時的高度。也就是直線和 y 軸碰到的地方 (0, 1)。', v: { st: 0, hi: 1 }, ms: 1200 },
      { t: '錯法：把 2 和 1 放反，畫成 y＝x＋2。從 2 出發，每格只升 1，兩條線不一樣。', v: { hi: 0, wr: 1 }, ms: 2000 },
      { t: '改後面的數：1 變成 −1，整條線往下移 2 格。斜的樣子沒有變。', v: { wr: 0, mv: 1 }, ms: 2000 },
      { t: '改前面的數：變 1，線比較平；變 −1，往右下走。變 0 就是水平線，每個 x 的 y 都一樣。', v: { q: 3 }, ms: 6000, lin: ['q'] },
      { t: '倒著找：直線通過 (1, 1) 和 (3, 7)，往右 2 格，升 6 格。每格升 6÷2＝3，不是 6！', v: { two: 1 }, ms: 2800, lin: ['two'] },
      { t: 'y＝3x＋b，放進 (1, 1)，得到 b＝−2，y＝3x−2。用 (3, 7) 檢查：3×3−2＝7，對了。', v: { l3: 1 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), M = (x, y, s, size, fill, op, anchor) => h.math(x, y, s, { size, fill, op, anchor });
      const eq = (x, y, ps, z, op) => { let a = x - ps.reduce((n, p) => n + h.mathW(p[0], z), 0) / 2, g = ''; ps.forEach(p => { g += M(a, y, p[0], z, p[1], 1, 'start'); a += h.mathW(p[0], z); }); return h.g(op, g); };   // 一行式子，每一塊自己的顏色
      const card = (y, ht, k, op) => h.rect(370, y, 258, ht, { fill: C[k + 'L'], c: C[k], w: 3, rx: 12, op }), R = 499;
      const Y21 = [['y＝'], ['2', C.pri], ['x＋'], ['1', C.blue]];
      let s = '';
      // 第 1 步：水箱，一分鐘加一層
      if (v.tk > 0.01) {
        const X = 90, W = 190, B = 372, t = Math.max(0, v.tm), x = Math.round(t * 10) / 10;
        let g = h.rect(X, B - L1, W, L1, { fill: C.blueL, c: C.blue }) + M(X + W / 2, B - L1 / 2 + 9, '本來 1 公升', 25);
        for (let i = 0; i < 3; i++) { const k = c1(t - i), y = B - (B0 + A0 * (i + k)) * L1; g += h.rect(X, y, W, A0 * k * L1, { fill: C.priL, c: C.pri }) + M(X + W / 2, B - (B0 + A0 * (i + 0.5)) * L1 + 10, '＋2', 28, C.pri, c1(k * 5 - 4)); }
        g += h.path(`M${X} 52V${B}H${X + W}V52`, { c: C.ink, w: 5 }) + h.arrow([X + W + 20, B], [X + W + 20, B - (B0 + A0 * t) * L1], { c: C.ink, w: 3 });
        g += M(466, 110, `過了 x＝${h.n(x)} 分鐘`, 28) + M(466, 166, `水有 y＝${h.n(A0 * x + B0)} 公升`, 28) + eq(466, 256, Y21, 40) + M(466, 308, '每分鐘加 2', 26, C.pri) + M(466, 346, '本來有 1', 26, C.blue);
        s += h.g(half(v.tk), g);
      }
      // 第 2 步：一個 x 只對到一個 y
      if (v.mp > 0.01) {
        const map = (x0, k, xs, ys, ar, t1, t2) => h.rect(x0, 14, 290, 380, { fill: C.paper, c: C[k], w: 3, rx: 14 }) + M(x0 + 145, 54, t1, 28, C[k]) + M(x0 + 60, 96, 'x', 28) + M(x0 + 230, 96, 'y', 28)
          + ar.map(([i, j, bad]) => { const p = [x0 + 90, 132 + i * 58], q = [x0 + 200, 132 + j * 58]; return h.arrow(p, h.mix(p, q, half(v.mp)), { c: bad ? C.no : C.blue, w: 4 }); }).join('') + xs.map((n, i) => M(x0 + 60, 142 + i * 58, String(n), 30)).join('') + ys.map((n, i) => M(x0 + 230, 142 + i * 58, String(n), 30)).join('') + M(x0 + 145, 376, t2, 25, C[k]);
        s += h.g(half(v.mp), map(20, 'ok', XS, XS.map(x => A0 * x + B0), [[0, 0], [1, 1], [2, 2], [3, 3]], '✓ 是函數', '一個 x，一個 y') + map(330, 'no', [0, 1, 2], [1, 3, 5, 7], [[0, 0], [1, 1, 1], [1, 2, 1], [2, 3]], '✗ 不是函數', '1 對到 3 和 5'));
      }
      if (v.pl > 0.01) {
        const P = h.plane(OX, OY, U, XR, YR, UY), wr = half(v.wr), mv = half(v.mv), q = c1(v.q * 5 - 1);
        // 第 8 步：a 走 2 → 1 → −1 → 0，每到一個停一下；b 先回到 1
        const i = Math.min(2, Math.floor(v.q)), a = v.q >= 3 ? AS[3] : h.lerp(AS[i], AS[i + 1], c1((v.q - i - 0.3) / 0.5)), b = v.q > 0 ? h.lerp(B1, B0, c1(v.q * 5)) : h.lerp(B0, B1, v.mv);
        const gone = c1(1 - v.two * 5), two = c1(v.two * 5 - 1), busy = Math.max(v.wr, c1(v.mv * 3));
        let g = P.draw({ lab: 0 });
        // y＝2x＋1，別條線出來時變淡
        g += h.g(gone, P.fn(x => A0 * x + B0, { c: C.pur, k: half(v.ln), op: 1 - 0.6 * busy }));
        g += h.g(gone * (1 - busy), XS.map((x, j) => P.dot(x, A0 * x + B0, '', { c: C.pur, op: c1(v.dn * 2 - j), r: 7 })).join(''));
        const num = (x, y, n, anchor, op) => h.text(x, y, h.n(n), { size: 22, halo: 1, anchor, op });   // 軸上的數字畫在直線上面，才不會被線蓋住
        const nums = [-2, 2, 4].map(x => num(OX + x * U, OY + 24, x)).join('') + [2, 4, 6, 8].map(y => num(OX - 9, OY - y * UY + 8, y, 'end')).join('')
          + num(OX - 9, OY + 2 * UY + 8, -2, 'end', Math.max(off(v.mv), half(1 - gone))) + num(OX + 10, OY + 2 * UY + 8, -2, 'start', Math.min(half(v.mv), off(1 - gone)));   // y＝2x−1 會經過左邊的 −2，那兩步換到右邊
        // 樓梯：往右 1 格、往上 2 格（中間那一階不寫字，才不會擠）
        XS.slice(0, 3).forEach(x => { const k = c1(v.st - x), y = A0 * x + B0, p = P.at(x, y), m = P.at(x + 1, y), t = P.at(x + 1, y + A0); if (k > 0) g += h.g(off(v.hi), h.arrow(p, h.mix(p, m, c1(k * 2)), { c: C.ink, w: 4, s: 11 }) + h.arrow(m, h.mix(m, t, half(k)), { c: C.pri, w: 5, s: 13 }) + (x === 1 ? '' : M((p[0] + m[0]) / 2, p[1] + 23, '1', 24, null, half(k)) + M(m[0] + 14, (m[1] + t[1]) / 2 + 26, '2', 26, C.pri, half(k)))); });
        // 和 y 軸碰在 (0, 1)
        g += h.g(v.hi, h.circ(OX, OY - B0 * UY, 10 + 6 * (1 - v.hi), { fill: C.blueL, c: C.blue, w: 5 }) + M(OX + 20, OY - B0 * UY + 24, '(0, 1)', 26, C.blue, half(v.hi), 'start'));
        // 放反
        if (v.wr > 0.01) g += h.g(v.mv > 0 ? off(v.mv) : 1, P.fn(x => WR[0] * x + WR[1], { c: C.no, k: v.mv > 0 ? 1 : v.wr }) + h.g(wr, P.dot(0, WR[1], '', { c: C.no, r: 5 }) + [0, 1, 2].map(x => h.path(`M${P.at(x, x + 2).join(' ')}L${P.at(x + 1, x + 2).join(' ')}L${P.at(x + 1, x + 3).join(' ')}`, { c: C.no, w: 3, dash: '6 5' })).join('') + P.dot(3, A0 * 3 + B0, '7', { c: C.pur, dx: 22, dy: 16 }) + P.dot(3, WR[0] * 3 + WR[1], '5', { c: C.no, dx: 22, dy: 16 })));
        // 上下移、改斜的樣子
        if (v.mv > 0.01) g += h.g(gone, P.fn(x => a * x + b, { c: v.q > 0 ? C.ok : C.blue, n: 320 }) + h.circ(OX, OY - b * UY, 7, { fill: v.q > 0 ? C.ok : C.blue }) + (v.q > 0 ? '' : [0, 1, 2].map(x => h.arrow(P.at(x, A0 * x + B0), P.at(x, A0 * x + b), { c: C.ink, w: 3, s: 11 })).join('')));
        // 兩個點倒著找
        if (two > 0) {
          const A = P.at(...P1), D = P.at(...P2), F = P.at(P2[0], P1[1]), k1 = c1(v.two * 5 - 2), k2 = c1(v.two * 5 - 3), k3 = c1(v.two * 5 - 4), m1 = P.at(2, 1), m2 = P.at(2, 4), m3 = P.at(3, 4);
          g += h.g(two * off(v.l3), h.arrow(A, h.mix(A, F, k1), { c: C.ink, w: 4 }) + h.arrow(F, h.mix(F, D, k2), { c: C.pri, w: 5 }) + h.line(m1[0], m1[1], m2[0], m2[1], { c: C.ok, w: 4, dash: '7 6', op: k3 }) + h.line(m2[0], m2[1], m3[0], m3[1], { c: C.ok, w: 4, dash: '7 6', op: k3 })
            + M(A[0] + 23, A[1] + 26, '2 格', 22, null, k1) + M(F[0] + 20, (F[1] + D[1]) / 2 + 26, '6', 28, C.pri, k2) + M(m1[0] - 15, A[1] - 71, '3', 28, C.ok, k3) + M(A[0] - 6, A[1] - 16, '(1, 1)', 24));
          g += P.fn(x => A3 * x + B3, { c: C.pur, k: v.l3 });
          g += h.g(two, P.dot(P1[0], P1[1], '', { c: C.ink }) + P.dot(P2[0], P2[1], '(3, 7)', { c: C.ink, dx: -44, dy: -16 }) + h.g(half(v.l3), M(A[0] + 14, A[1] + 25, '(1, 1)', 24, null, 1, 'start') + P.dot(0, B3, '(0, −2)', { c: C.blue, dx: 54, dy: 16, r: 5 })));
        }
        s += h.g(half(v.pl), g + nums);
        // ---- 右邊的字 ----
        const base = half(v.pl) * off(v.wr) * (v.mv > 0 ? 0 : 1);
        s += eq(R, 74, Y21, 38, base);
        s += h.g(base * off(v.st) * off(v.hi), XS.map((x, j) => M(R, 144 + j * 50, `x＝${x} → y＝${A0 * x + B0}`, 28, null, c1(v.dn * 2 - j))).join(''));
        s += h.g(base * half(v.st), M(R, 160, '每往右 1 格', 28) + M(R, 206, '就往上 2 格', 28, C.pri) + M(R, 290, '每次都一樣', 28));
        s += h.g(base * half(v.hi), M(R, 160, 'x＝0 的時候', 28) + M(R, 206, 'y＝2×0＋1＝1', 28, C.blue) + M(R, 290, '從高度 1 出發', 28));
        s += h.g(wr, card(24, 112, 'pur') + M(R, 68, 'y＝2x＋1', 32) + M(R, 114, '從 1 出發，每格升 2', 25, C.pur) + card(156, 112, 'no') + M(R, 200, '✗ y＝x＋2', 32) + M(R, 246, '從 2 出發，每格升 1', 25, C.no) + M(R, 324, 'x＝3 的時候', 28) + M(R, 368, '一個 7，一個 5', 28));
        s += h.g(mv * c1(1 - v.q * 5), eq(R, 80, Y21, 36) + h.arrow([R, 100], [R, 146], { c: C.ink }) + eq(R, 190, [['y＝'], ['2', C.pri], ['x'], ['−1', C.blue]], 36) + M(R, 270, '每一點都往下 2 格', 27) + M(R, 314, '一樣每格升 2', 27, C.pri));
        if (q > 0 && gone > 0) ['y＝2x＋1', 'y＝x＋1', 'y＝−x＋1', 'y＝1'].forEach((t, j) => { const y = 14 + j * 97, m = AS[j], dx = 26 / Math.max(1, Math.abs(m)), k = j ? 'ok' : 'pur';
          s += h.g(gone * (j ? c1((v.q - j + 0.2) * 5) : q), h.rect(366, y, 266, 88, { fill: C.paper, c: C[k], w: 2.5, rx: 12 }) + h.line(404 - dx, y + 44 + m * dx, 404 + dx, y + 44 - m * dx, { c: C[k], w: 5 }) + M(536, y + 38, t, 28) + M(536, y + 72, ['原來的', '比較平', '往右下走', '水平線，升 0'][j], 24, C[k])); });
        if (two > 0) {
          s += h.g(c1(v.two * 5 - 3) * off(v.l3), M(R, 80, '往右 2 格，升 6', 28)) + h.g(c1(v.two * 5 - 4) * off(v.l3), M(R, 144, '6÷2＝3', 36, C.ok) + M(R, 194, '每格升 3', 28, C.ok) + card(240, 112, 'no') + M(R, 284, '✗ 每格升 6？', 28, C.no) + M(R, 328, '那是走 2 格的', 26));
          s += h.g(half(v.l3), M(R, 60, 'y＝3x＋b', 32) + M(R, 112, '放進 (1, 1)', 26) + M(R, 156, '1＝3×1＋b', 28) + M(R, 200, 'b＝−2', 30, C.blue) + M(R, 262, 'y＝3x−2', 36, C.pur) + card(296, 96, 'ok') + M(R, 334, '用 (3, 7) 檢查', 25) + M(R, 376, '3×3−2＝7 ✓', 28, C.ok));
        }
      }
      return s;
    },
    prac: [
      { q: 'y＝−2x＋5，x 每增加 1，y 會怎樣？', calc: { f: 'step', a: -2, b: 5 }, opts: ['增加 5', '增加 2', '增加 3', '減少 2'], ans: 3,
        why: 'x 前面的數是 −2，所以每往右 1 格就減少 2。增加 5 是看成後面的數，那是 x＝0 的高度；增加 2 是漏看負號；增加 3 是把 −2 和 5 加起來，那是 x＝1 時的 y。' },
      { q: 'y＝4x−3 的圖形和 y 軸交在哪一點？', calc: { f: 'cross', a: 4, b: -3 }, opts: ['(0, −3)', '(0, 4)', '(−3, 0)', '(0, 3)'], ans: 0,
        why: 'y 軸上的點 x＝0，y＝4×0−3＝−3，所以是 (0, −3)。(0, 4) 是看成 x 前面的數；(−3, 0) 是 x、y 放反；(0, 3) 是漏看負號。' },
      { q: '直線通過 (0, 4) 和 (2, 10)，寫成 y＝ax＋b，a 是多少？', calc: { f: 'slope', p: [0, 4], q: [2, 10] }, fields: [{ lab: 'a＝', t: 'num', neg: 1 }], ans: [3],
        why: '往右 2 格，從 4 升到 10，升了 6，每格升 6÷2＝3。寫 6 是忘了走 2 格要÷2；寫 5 是直接算 10÷2，沒有扣掉出發的 4。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CQ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
