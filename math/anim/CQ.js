/* anim/CQ.js — 🎬 CQ 一次函數（八下 2）：水箱 y＝2x＋1，往右 1 格升 2 格；放反變成 y＝x＋2；改後面的數上下移、改前面的數變陡變平；給 (1, 1)、(3, 7) 倒著找 y＝3x−2。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一張坐標平面從頭用到尾；x 前面的數一律橘、後面的數一律藍、正確的直線一律紫。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A0 = 2, B0 = 1, XS = [0, 1, 2, 3], WR = [1, 2], B1 = -1, AS = [2, 1, -1, 0];   // 主角 y＝2x＋1；放反的 y＝x＋2；第 7 步的 b；第 8 步的 a
  const P1 = [1, 1], P2 = [3, 7], A3 = (P2[1] - P1[1]) / (P2[0] - P1[0]), B3 = P1[1] - A3 * P1[0];   // 3、−2
  const OX = 140, OY = 291, U = 44, UY = 32, XR = [-2, 4], YR = [-3, 8], L1 = 42;       // 坐標一格 44×32；水箱 1 公升高 42
  const S = {
    id: 'CQ', title: '一次函數：走 1 格升多少', icon: '🪜', H: 400, look: 2,
    key: { a: A0, b: B0, xs: XS, wr: WR, b1: B1, as: AS, p1: P1, p2: P2, a3: A3, b3: B3, ox: OX, oy: OY, u: U, uy: UY, l1: L1 },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '水箱本來有 1 公升水，每分鐘加 2 公升。x 分鐘後有 y 公升，就是 y＝2x＋1。', v: { p: 1 }, ms: 4800, lin: ['p'] },
      { t: '每一個 x 只對到一個 y，就說 y 是 x 的函數。如果一個 x 對到兩個 y，就不是函數。', v: { p: 2 }, ms: 3800, lin: ['p'] },
      { t: 'x＝0、1、2、3，y＝1、3、5、7，描出 4 個點。看起來排得很直，連成一條直線。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '每往右 1 格，就往上 2 格，每次都一樣。這就是 x 前面的 2。', v: { p: 4 }, ms: 3200, lin: ['p'] },
      { t: '後面的 1，是 x＝0 時的高度。也就是直線和 y 軸碰到的地方 (0, 1)。', v: { p: 5 }, ms: 2400, lin: ['p'] },
      { t: '錯法：把 2 和 1 放反，畫成 y＝x＋2。從 2 出發，每格只升 1，兩條線不一樣。', v: { p: 6 }, ms: 3800, lin: ['p'] },
      { t: '改後面的數：1 變成 −1，整條線往下移 2 格。斜的樣子沒有變。', v: { p: 7 }, ms: 3000, lin: ['p'] },
      { t: '改前面的數：變 1，線比較平；變 −1，往右下走。變 0 就是水平線，每個 x 的 y 都一樣。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '倒著找：直線通過 (1, 1) 和 (3, 7)，往右 2 格，升 6 格。每格升 6÷2＝3，不是 6！', v: { p: 9 }, ms: 4400, lin: ['p'] },
      { t: 'y＝3x＋b，放進 (1, 1)，得到 b＝−2，y＝3x−2。用 (3, 7) 檢查：3×3−2＝7，對了。', v: { p: 10 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = [2, 3].includes(N) ? 0 : 1 - on(now, 0, 0.04);   // 第 N 步演到 now（0～1）；上一步的東西先退場，換場的那幾步直接切過去
      // 彈出來的字，(x, y)＝正中央；s 可以是 [[字, 顏色], …]，一個字一個顏色
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.1 * z : 0)), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      const X = 503, P = h.plane(OX, OY, U, XR, YR, UY), nm = q => `(${h.n(q[0])}, ${h.n(q[1])})`;
      const form = (a, b) => (a ? [['y＝'], [a === 1 ? '' : a === -1 ? '−' : String(a), C.pri], [b < 0 ? 'x' : 'x＋']] : [['y＝']]).concat([[h.n(b), C.blue]]);   // y＝ax＋b：a 橘、b 藍
      const line = (a, b, k, o) => P.fn(x => a * x + b, Object.assign({ c: C.pur, w: 7, k }, o)), old = (a, b) => line(a, b, 1, { w: 5, dash: '10 9', op: 0.55 });
      const dot = (q, k, c, r) => { const a = P.at(...q); return h.pop(a[0], a[1], k, h.circ(0, 0, r || 9, { fill: c || C.pur, c: C.ink, w: 4 })); };

      // 第 1 步：水箱，一分鐘加一層
      const tank = t => {
        const L = 78, W = 200, B = 372, f = [0, 1, 2].map(i => on(t, 0.16 + i * 0.2, 0.3 + i * 0.2)), all = f[0] + f[1] + f[2], top = B - (B0 + A0 * all) * L1, busy = all % 1 > 0;
        let g = h.rect(-900, B, 1266, 90, { fill: C.purL, c: C.ink, w: 4 }) + (busy ? h.rect(170, 50, 16, top - 50, { fill: C.blue }) : '');
        g += h.rect(L, B - L1, W, L1, { fill: C.blueL, c: C.ink, w: 3 }) + pop(L + W / 2, B - L1 / 2, 1, '本來 1', 34, C.blue);
        f.forEach((k, i) => { const y = B - (B0 + A0 * (i + k)) * L1; g += h.rect(L, y, W, A0 * k * L1, { fill: C.blueL, c: C.ink, w: 3 }) + pop(L + W / 2, B - (B0 + A0 * (i + 0.5)) * L1, on(t, 0.29 + i * 0.2, 0.33 + i * 0.2), '＋2', 44, C.pri); });
        g += h.path(`M${L} 66V${B}H${L + W}V66`, { c: C.ink, w: 8 }) + h.rect(-900, 12, 1096, 24, { fill: C.mute, c: C.ink, w: 4 }) + h.rect(160, 12, 36, 40, { fill: C.mute, c: C.ink, w: 4, rx: 4 });
        g += pop(X, 44, on(t, 0.02, 0.08), [['本來有 '], ['1', C.blue]], 40) + pop(X, 98, on(t, 0.08, 0.14), [['每分鐘加 '], ['2', C.pri]], 40);
        const done = Math.floor(all + 1e-9), k = busy ? 0 : done ? on(t, 0.29 + (done - 1) * 0.2, 0.33 + (done - 1) * 0.2) : on(t, 0.08, 0.14);   // 水停了才報數字
        [[176, 'x＝', done, '分鐘'], [234, 'y＝', walk(done), '公升']].forEach(([y, a, n, u]) => { g += h.math(486, y + 42 * 0.36, a, { size: 42, anchor: 'end' }) + pop(504, y, k, String(n), 42) + h.math(524, y + 42 * 0.36, u, { size: 42, anchor: 'start' }); });
        return g + pop(X, 324, on(t, 0.8, 0.92), form(A0, B0), 50);
      };
      const one = k => (k >= 1 ? h.seg([135, OY - P1[1] * UY], [172, OY - P1[1] * UY], { c: C.pur, w: 4, dash: '7 8' }) : '') + pop(86, OY - P1[1] * UY, k, nm(P1), 32, C.pur);   // (1, 1) 標在 y 軸左邊，虛線牽過去；第 9、10 步同一個位置
      const walk = n => B0 + A0 * n;
      // 第 2 步：左邊每個 x 一條箭頭；右邊 1 有兩條
      const map = (cx, d, xs, ys, ar, t, a0, col, t1, t2) => {
        const y = (i, n) => 180 + (i - (n - 1) / 2) * 56, k = i => on(t, a0 + 0.06 + i * 0.07, a0 + 0.12 + i * 0.07);
        return [[-d, 'x', xs, C.paper], [d, 'y', ys, C.purL]].map(([e, s, ns, fill]) => h.rect(cx + e - 38, 58, 76, 244, { fill, c: C.ink, w: 4, rx: 38 }) + pop(cx + e, 30, 1, s, 40) + ns.map((n, i) => pop(cx + e, y(i, ns.length), 1, String(n), 40)).join('')).join('')
          + ar.map(([i, j, bad], m) => { const p = [cx - d + 28, y(i, xs.length)], q = [cx + d - 26, y(j, ys.length)]; return k(m) > 0 ? h.arrow(p, h.mix(p, q, k(m)), { c: bad ? C.no : C.blue, w: 6, s: 17 }) : ''; }).join('')
          + pop(cx, 332, on(t, a0 + 0.35, a0 + 0.41), t1, 38, col) + pop(cx, 376, on(t, a0 + 0.38, a0 + 0.44), t2, 34, col);
      };

      const stage = (n, t) => {
        let g = '';
        if (n === 1) return tank(t);
        if (n === 2) return map(183, 92, XS, XS.map(walk), [[0, 0], [1, 1], [2, 2], [3, 3]], t, 0.04, C.ok, '✓ 是函數', '每個 x 一個 y') + map(X, 78, [0, 1, 2], [1, 3, 5, 7], [[0, 0], [1, 1, 1], [1, 2, 1], [2, 3]], t, 0.52, C.no, '✗ 不是函數', '1 對到兩個 y');
        const row = (y, a, s, z, c) => pop(X, y, on(t, a, a + 0.1), s, z, c), title = pop(X, 56, n === 3 || n === 7 ? on(t, 0.04, 0.1) : 1, form(A0, B0), 50);
        if (n === 3) {
          g += title + h.g(on(t, 0.06, 0.1), h.math(448, 122, 'x', { size: 38 }) + h.math(556, 122, 'y', { size: 38, fill: C.pur })) + line(A0, B0, E(t, 0.72, 0.92));
          XS.forEach((x, i) => { const a = 0.1 + i * 0.15, k = on(t, a + 0.05, a + 0.1), y = 158 + i * 50; g += pop(448, y, on(t, a, a + 0.05), String(x), 40) + h.arrow([478, y], [478 + 46 * on(t, a + 0.02, a + 0.06), y], { w: 5, s: 14 }) + pop(556, y, on(t, a + 0.04, a + 0.09), String(walk(x)), 40, C.pur) + (k > 0 && t < a + 0.17 ? P.dot(x, walk(x), '', { guide: 1, c: C.pur }) : '') + dot([x, walk(x)], k); });
          g += row(366, 0.88, '連成直線', 40, C.pur);
        }
        if (n === 4) {   // 樓梯：往右 1 格、往上 2 格
          g += title + line(A0, B0, 1);
          XS.slice(0, 3).forEach(x => { const a = 0.06 + x * 0.27, y = walk(x), p = P.at(x, y), m = P.at(x + 1, y), q = P.at(x + 1, y + A0), k1 = on(t, a, a + 0.09), k2 = on(t, a + 0.1, a + 0.2);
            g += (k1 > 0 ? h.arrow(p, h.mix(p, m, k1), { w: 6, s: 15 }) : '') + (k2 > 0 ? h.arrow(m, h.mix(m, q, k2), { c: C.pri, w: 7, s: 17 }) : '') + pop(p[0] + 30, p[1] + 19, on(t, a + 0.06, a + 0.1), '1', 32) + pop(m[0] + 15, m[1] - 17, on(t, a + 0.18, a + 0.22), '2', 34, C.pri); });
          g += XS.map(x => dot([x, walk(x)], 1, 0, 7)).join('') + row(150, 0.1, '往右 1 格', 44) + row(212, 0.2, '往上 2 格', 44, C.pri) + row(306, 0.86, '每次都一樣', 42);
        }
        if (n === 5) {   // x＝0 時的高度
          const k = E(t, 0.1, 0.4), a = P.at(0, B0);
          g += title + line(A0, B0, 1) + h.line(OX, OY, OX, OY - B0 * UY * k, { c: C.blue, w: 11 }) + (t > 0.36 ? h.circ(a[0], a[1], h.lerp(46, 17, E(t, 0.36, 0.56)), { fill: 'none', c: C.blue, w: 5 }) : '') + dot([0, B0], on(t, 0.36, 0.46), C.blue) + pop(212, 268, on(t, 0.54, 0.68), nm([0, B0]), 34, C.blue);
          g += row(160, 0.1, 'x＝0 的時候', 42) + row(222, 0.38, '高度是 1', 46, C.blue) + row(312, 0.7, '碰到 y 軸', 42);
        }
        if (n === 6) {   // 放反：從 2 出發、每格升 1
          const k = E(t, 0.3, 0.86), f = x => WR[0] * x + WR[1], w = k * 3;
          g += line(A0, B0, 1, { op: 0.6 }) + line(...WR, on(t, 0.14, 0.32), { c: C.no });
          [0, 1, 2].forEach(x => { const p = P.at(x, f(x)), m = P.at(x + 1, f(x)), q = P.at(x + 1, f(x + 1)), a = on(w, x, x + 0.5), b = on(w, x + 0.5, x + 1); g += (a > 0 ? h.seg(p, h.mix(p, m, a), { w: 5 }) : '') + (b > 0 ? h.arrow(m, h.mix(m, q, b), { c: C.no, w: 6, s: 14 }) : ''); });
          g += dot([0, B0], 1) + dot([0, WR[1]], on(t, 0.1, 0.18), C.no) + pop(X, 52, on(t, 0.04, 0.09), 'y＝2x＋1', 48, C.pur) + row(136, 0.06, 'y＝x＋2', 54, C.no) + row(212, 0.14, '從 2 出發', 42, C.no) + row(270, 0.4, '每格升 1', 42, C.no) + row(348, 0.86, '2 和 1 放反 ✗', 36, C.no);
        }
        if (n === 7) {   // 整條往下移
          const b = h.lerp(B0, B1, E(t, 0.14, 0.62));
          g += old(A0, B0) + [0, 1, 2, 3].map(x => h.arrow(P.at(x, walk(x)), P.at(x, A0 * x + b), { w: 5, s: 14 })).join('') + line(A0, b, 1) + dot([0, b], 1, C.blue) + pop(174, 334, on(t, 0.64, 0.74), h.n(B1), 34, C.blue);
          g += title + h.arrow([X, 96], [X, 96 + 40 * on(t, 0.04, 0.1)], { w: 6, s: 16 }) + row(178, 0.64, form(A0, B1), 50) + row(262, 0.12, '往下移 2 格', 42, C.blue) + row(326, 0.78, '一樣斜', 44, C.pri);
        }
        if (n === 8) {   // 前面的數 2 → 1 → −1 → 0，每到一個停一下；走過的留虛線
          const mv = [0, 1, 2].map(i => E(t, 0.06 + i * 0.31, 0.2 + i * 0.31)), a = mv.reduce((m, k, i) => m + (AS[i + 1] - AS[i]) * k, AS[0]), at = [[322, 54], [343, 131], [334, 352], [343, 252]];
          AS.forEach((q, i) => { const got = i && mv[i - 1] >= 1, gone = i < 3 && mv[i] > 0; g += (gone ? old(q, B0) : '') + pop(at[i][0], at[i][1], i ? on(t, 0.2 + (i - 1) * 0.31, 0.26 + (i - 1) * 0.31) : 1, h.n(q), 34, C.pri) + (got && !gone ? pop(X, 104, on(t, 0.2 + (i - 1) * 0.31, 0.26 + (i - 1) * 0.31), form(q, B0), 50) : ''); });
          g += line(a, B0, 1) + dot([0, B0], 1, C.blue);
          ['比較平', '往右下走', '水平線'].forEach((s, i) => { g += pop(X, 178 + i * 56, on(t, 0.22 + i * 0.31, 0.29 + i * 0.31), [[h.n(AS[i + 1]), C.pri], ['→' + s]], 38); });
          g += row(42, 0.04, '改前面的數', 38, C.pri) + pop(X, 354, on(t, 0.9, 0.97), 'y 都一樣', 40, C.pur);
        }
        if (n === 9) {   // 走 2 格升 6 → 拆成兩階，每階升 3
          const A = P.at(...P1), D = P.at(...P2), F = P.at(P2[0], P1[1]), m1 = P.at(2, 1), m2 = P.at(2, 1 + A3), m3 = P.at(3, 1 + A3), k1 = on(t, 0.14, 0.26), k2 = on(t, 0.32, 0.48), k3 = on(t, 0.6, 0.68), k4 = on(t, 0.68, 0.74);
          g += (k1 > 0 ? h.arrow(A, h.mix(A, F, k1), { w: 6, s: 15 }) : '') + (k2 > 0 ? h.arrow(F, h.mix(F, D, k2), { c: C.pri, w: 8, s: 18 }) : '') + (k3 > 0 ? h.seg(m1, h.mix(m1, m2, k3), { c: C.ok, w: 6, dash: '10 9' }) : '') + (k4 > 0 ? h.seg(m2, h.mix(m2, m3, k4), { c: C.ok, w: 6, dash: '10 9' }) : '');
          g += dot(P1, on(t, 0.03, 0.09)) + dot(P2, on(t, 0.06, 0.12)) + one(on(t, 0.04, 0.1)) + pop(212, 62, on(t, 0.07, 0.13), nm(P2), 32, C.pur) + pop(250, 238, on(t, 0.24, 0.3), '2', 34) + pop(294, 163, on(t, 0.46, 0.52), '6', 40, C.pri) + pop(208, 200, on(t, 0.68, 0.74), '3', 36, C.ok) + pop(252, 115, on(t, 0.74, 0.8), '3', 36, C.ok);
          g += row(52, 0.14, '往右 2 格', 42) + row(108, 0.34, '升 6 格', 42, C.pri) + row(190, 0.56, '6÷2＝3', 56, C.ok) + row(258, 0.76, '每格升 3', 44, C.ok) + row(340, 0.88, '每格升 6 ✗', 42, C.no);
        }
        if (n === 10) {   // 先找 b，直線才畫得出來；再用另一點檢查
          const z = on(t, 0.42, 0.5), c = P.at(...P2);
          g += line(A3, B3, E(t, 0.5, 0.72)) + dot(P1, 1) + dot(P2, 1) + dot([0, B3], on(t, 0.4, 0.46), C.blue) + pop(212, 62, 1, nm(P2), 32, C.pur) + one(1) + pop(206, 360, on(t, 0.42, 0.5), nm([0, B3]), 32, C.blue) + (t > 0.76 ? h.circ(c[0], c[1], h.lerp(44, 18, E(t, 0.76, 0.86)), { fill: 'none', c: C.ok, w: 5 }) : '');
          g += (z > 0 ? pop(X, 56, z, form(A3, B3), 50) : pop(X, 56, on(t, 0.04, 0.1), [['y＝'], ['3', C.pri], ['x＋'], ['b', C.blue]], 50)) + row(130, 0.16, [['1＝'], ['3', C.pri], ['×1＋'], ['b', C.blue]], 40) + row(192, 0.32, 'b＝−2', 46, C.blue) + row(286, 0.76, '用 (3, 7) 檢查', 36, C.ok) + row(342, 0.86, '3×3−2＝7 ✓', 38, C.ok);
        }
        return g;
      };
      let s = h.band(0, C.blueL) + h.rect(-900, -20, 1266, 440, { fill: C.paper, c: C.ink, w: 4 });
      const m = N > 1 && out > 0 ? N - 1 : N, num = (x, y, n, anchor) => h.text(x, y, h.n(n), { size: 32, halo: 1, anchor });   // 刻度等上一步退完才換；畫在直線上面才不會被蓋住
      if (m > 2) s += P.draw({ lab: 0, name: 0 }) + h.text(351, 303, 'x', { size: 34 }) + h.text(164, 28, 'y', { size: 34 });
      s += (out > 0 && N > 1 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
      if (m > 2) s += h.text(121, 320, 'O', { size: 32, halo: 1 }) + (m === 8 ? [4] : m === 7 || m > 8 ? [2, 4] : [-2, 2, 4]).map(x => num(OX + x * U, OY + 33, x)).join('') + (m > 8 ? [4, 8] : [2, 4, 6, 8]).map(y => num(OX - 9, OY - y * UY + 11, y, 'end')).join('');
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
