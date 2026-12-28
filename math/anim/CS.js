/* anim/CS.js — 🎬 CS 尺規作圖（八下 3-2）：圓規張開不變就能搬長度 → AB 長 8、張開 5 畫中垂線（4 和 4）→ 張開 3、4 畫不出來 → 平分 60 度角。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：圓規是主角（紫腳是針、橘腳是筆），張開多少從圖上量得到。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const AB = 8, OPEN = 5, SHORT = [3, 4], ANG = 60, OP = 200, RP = 170, RBAD = [170, 230];   // 後四個：角的度數、O 畫弧的半徑、P 和 Q 的半徑、錯法兩個不一樣的半徑（圖上的點數）
  const rad = d => d * Math.PI / 180, on = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))];
  // 兩個圓的交點（離 far 比較遠的那一個）
  const cross = (p, r, q, s, far) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = (r * r - s * s + L * L) / (2 * L), k = Math.sqrt(r * r - d * d), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L; return [1, -1].map(g => [p[0] + ux * d - uy * k * g, p[1] + uy * d + ux * k * g]).sort((a, b) => Math.hypot(b[0] - far[0], b[1] - far[1]) - Math.hypot(a[0] - far[0], a[1] - far[1]))[0]; };
  const U = 50, A = [120, 200], B = [A[0] + AB * U, 200], M = [(A[0] + B[0]) / 2, 200], HI = Math.sqrt(OPEN * OPEN - AB * AB / 4), C = [M[0], 200 - HI * U], D = [M[0], 200 + HI * U];
  const O = [90, 330], P = on(O, OP, 0), Q = on(O, OP, -ANG), R = cross(P, RP, Q, RP, O), X = cross(P, RBAD[0], Q, RBAD[1], O);
  const S = {
    id: 'CS', title: '尺規作圖：圓規搬長度', icon: '🧭', H: 392, look: 2,
    key: { ab: AB, open: OPEN, short: SHORT, u: U, A, B, C, D, O, P, Q, R, X, ang: ANG, rp: RP, rbad: RBAD },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '直尺只用來畫直線，不拿來量。圓規張開後寬度不變，可以把一段長度搬走。', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: '搬線段：圓規兩腳對準 A、B，再整支搬到另一條線上畫弧。張開的寬度沒變，所以新線段一樣長。', v: { p: 2 }, ms: 4200, lin: ['p'] },
      { t: '中垂線就是從中點垂直切過去的線。AB 長 8，圓規張開 5，用 A 當圓心，上下各畫弧。', v: { p: 3 }, ms: 3800, lin: ['p'] },
      { t: '圓規的寬度不要動，換 B 當圓心，再上下畫弧。兩邊的弧交在 C、D 兩點。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: 'C 到 A、B 都是 5，D 也是。連接 CD 就是中垂線，把 AB 分成 4 和 4（學了全等就能說明理由）。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '錯法：張開 3，比 AB 的一半短，兩條弧碰不到。張開 4，只碰到中點一點，畫不出線。', v: { p: 6 }, ms: 4200, lin: ['p'] },
      { t: '平分一個角：用頂點 O 當圓心畫弧，跟兩邊交在 P、Q。所以 OP 和 OQ 一樣長。', v: { p: 7 }, ms: 3000, lin: ['p'] },
      { t: 'P、Q 各當圓心，用一樣的半徑畫弧，交在 R。連 O 和 R，角就分成兩半（理由也要靠全等）。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '錯法：從 P 和從 Q 用的半徑不一樣。R 就歪一邊，兩半不一樣大。', v: { p: 9 }, ms: 4400, lin: ['p'] },
      { t: '每一步都在找「一樣遠」的點。這就是尺規作圖的祕密。', v: { p: 10 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, on01 = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on01(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = [2, 3, 6, 7, 10].includes(N) ? 0 : 1 - on01(now, 0, 0.04);   // 第 N 步演到 now（0～1）；上一步的東西先退場，換場的那幾步直接切過去
      const pop = (x, y, k, s, z, c) => h.pop(x, y, k, h.text(0, z * 0.36, s, { size: z, fill: c }));   // (x, y)＝字的正中央
      const f1 = x => Math.round(x * 10) / 10, dg = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
      const arc = (c, r, d0, d1, col, op) => { if (d1 - d0 < 0.5) return ''; const s = on(c, r, d0), e = on(c, r, d1); return h.path(`M${f1(s[0])} ${f1(s[1])}A${r} ${r} 0 0 1 ${f1(e[0])} ${f1(e[1])}`, { c: col, w: 6, op }); };
      // 圓規：紫腳是針、橘腳是筆，兩腳一樣長
      const tool = (p, q, op, ht) => { const m = h.mix(p, q, 0.5), g = (q[0] < p[0] ? -1 : 1) * (ht || 96) / h.dist(p, q), z = [m[0] + (q[1] - p[1]) * g, m[1] + (p[0] - q[0]) * g]; return h.g(op, [p, q].map((e, i) => h.seg(z, e, { w: 15 }) + h.seg(z, h.mix(z, e, 0.86), { c: i ? K.pri : K.pur, w: 8 })).join('') + h.circ(z[0], z[1], 14, { fill: K.paper, c: K.ink, w: 4 })); };
      const pt = (p, s, dx, dy, k, c) => h.pop(p[0], p[1], k == null ? 1 : k, h.circ(0, 0, 8, { fill: c || K.ink, c: K.ink, w: 3 }) + h.text(dx, dy + 13, s, { size: 36, fill: c }));
      const grow = (p, q, k, c, w, o) => k > 0 ? h.seg(p, h.mix(p, q, k), Object.assign({ c, w }, o)) : '';

      // 第 1 步：直尺畫直線；圓規帶著一樣的寬度走
      const tools = t => {
        const x = 60 + 250 * E(t, 0.5, 0.86), k = E(t, 0.06, 0.36), pen = 50 + 370 * k;
        return h.line(50, 78, pen, 78, { w: 7 }) + h.rect(40, 86, 392, 58, { fill: K.okL, c: K.ink, w: 4, rx: 6 }) + (k < 1 ? h.poly([[pen, 78], [pen + 6, 58], [pen + 34, 20], [pen + 50, 32], [pen + 22, 68]], { fill: K.pri, c: K.ink, w: 4 }) : '')
          + pop(540, 98, on01(t, 0.3, 0.4), '只畫直線', 42, K.ok) + h.line(-900, 356, 1540, 356, { c: K.mute, w: 5 }) + h.line(60, 356, 210, 356, { c: K.blue, w: 11 }) + h.line(x, 356, x + 150, 356, { c: K.pri, w: 11 }) + tool([x, 356], [x + 150, 356], 1, 130) + pop(550, 268, on01(t, 0.8, 0.92), '寬度不變', 40, K.pri);
      };
      // 第 2 步：對準 A、B → 整支搬走 → 畫弧 → 新線段
      const carry = t => {
        const L = 240, n = h.mix([70, 130], [250, 330], E(t, 0.12, 0.42)), sw = on01(t, 0.44, 0.5), up = on01(t, 0.52, 0.68), th = 14 * sw - 28 * up, end = E(t, 0.74, 0.88);
        return h.line(70, 130, 310, 130, { c: K.blue, w: 9 }) + pt([70, 130], 'A', 0, 32) + pt([310, 130], 'B', 0, 32) + h.line(210, 330, 1540, 330, { c: K.mute, w: 5 }) + arc([250, 330], L, th, up > 0 ? 14 : th, K.pri) + grow([250, 330], [490, 330], end, K.blue, 9)
          + h.g(on01(t, 0.86, 0.9), h.tick([70, 130], [310, 130], 1, { s: 14 }) + h.tick([250, 330], [490, 330], 1, { s: 14 })) + tool(n, on(n, L, th), 1 - on01(t, 0.7, 0.75)) + pop(500, 100, on01(t, 0.14, 0.22), '寬度不變', 42, K.pri) + pop(370, 371, on01(t, 0.88, 0.97), '一樣長', 42, K.blue);
      };
      // 第 3～5 步：AB 的中垂線。圓規從下面掃到上面，只在 C、D 附近下筆
      const bisect = (n, t) => {
        const a = m => n > m ? 1 : n < m ? 0 : E(t, 0.1, 0.82), th = m => 48 - 96 * a(m), low = m => [Math.max(th(m), 26), 48], up = m => [Math.max(th(m), -48), -26], R0 = OPEN * U, hit = y => on01(a(4), y - 0.01, y + 0.06);
        const half = (m, c, flip, col) => [low(m), up(m)].map(([x, y]) => x < y ? (flip ? arc(c, R0, 180 - y, 180 - x, col, n > 4 ? 0.6 : 1) : arc(c, R0, x, y, col, n > 4 ? 0.6 : 1)) : '').join('');
        let g = h.seg(A, B, { w: 7 }) + half(3, A, 0, K.blue) + half(4, B, 1, K.pri);
        if (n > 4) {
          const k = i => E(t, 0.06 + i * 0.05, 0.2 + i * 0.05), five = (x, y, i, c) => pop(x, y, on01(t, 0.2 + i * 0.05, 0.27 + i * 0.05), '5', 40, c);
          g += grow(C, A, k(0), K.blue, 7) + grow(C, B, k(1), K.pri, 7) + grow(D, A, k(2), K.blue, 7) + grow(D, B, k(3), K.pri, 7) + five(200, 104, 0, K.blue) + five(440, 104, 1, K.pri) + five(200, 298, 2, K.blue) + five(440, 298, 3, K.pri);
          g += grow(C, D, E(t, 0.48, 0.68), K.ok, 9) + (t > 0.7 ? h.right(M, C, B, { s: 24, c: K.ok, w: 5 }) : '') + pop(550, 60, on01(t, 0.66, 0.76), '中垂線', 42, K.ok) + pop(236, 176, on01(t, 0.78, 0.86), '4', 40, K.ok) + pop(404, 176, on01(t, 0.82, 0.9), '4', 40, K.ok);
        }
        g += pt(A, 'A', -30, 0) + pt(B, 'B', 30, 0) + pt(D, 'D', 38, 12, n > 4 ? 1 : hit(0.115), K.ok) + pt(C, 'C', 38, -10, n > 4 ? 1 : n === 4 ? on01(t, 0.89, 0.96) : 0, K.ok);
        g += pop(90, 342, n > 3 ? 1 : on01(t, 0.02, 0.08), 'AB＝8', 42);
        if (n < 5) g += (n === 3 ? pop(560, 342, on01(t, 0.05, 0.12), '張開 5', 42, K.pri) : pop(560, 342, on01(t, 0.05, 0.12), '還是 5', 42, K.pri)) + (() => {   // 兩腳尖之間拉虛線標 5，跟著轉
          const c = n === 3 ? A : B, q = n === 3 ? on(A, R0, th(3)) : on(B, R0, 180 - th(4)), m = h.mix(c, q, 0.5), z = (n === 3 ? 28 : -28) / R0;
          return h.g(on01(t, 0.01, 0.05) * (n > 3 ? 1 - on01(t, 0.84, 0.88) : 1), h.seg(c, q, { c: K.pri, w: 5, dash: '11 10' }) + pop(m[0] - (q[1] - c[1]) * z, m[1] + (q[0] - c[0]) * z, 1, '5', 38, K.pri) + tool(c, q, 1));
        })();
        return g;
      };
      // 第 6 步：張開 3 碰不到、張開 4 只碰到中點
      const short = t => {
        const u = 40, x0 = 150, mid = x0 + AB * u / 2;
        return h.line(mid, 8, mid, 384, { c: K.pur, w: 4, dash: '10 9' }) + SHORT.map((r, i) => {
          const y = i ? 292 : 102, p = [x0, y], q = [x0 + AB * u, y], a0 = 0.06 + i * 0.45, w = i ? 32 : 40, k = E(t, a0 + 0.06, a0 + 0.28), th = w - 2 * w * k, see = on01(t, a0, a0 + 0.04), gap = AB - 2 * r, end = on01(t, a0 + 0.3, a0 + 0.38);
          return h.seg(p, q, { w: 5 }) + h.g(see, h.seg(p, [p[0] + r * u, y], { c: K.blue, w: 9 }) + h.seg(q, [q[0] - r * u, y], { c: K.pri, w: 9 })) + arc(p, r * u, th, w, K.blue) + arc(q, r * u, 180 - w, 180 - th, K.pri) + pt(p, 'A', 0, 32) + pt(q, 'B', 0, 32) + (gap ? '' : h.circ(mid, y, 11, { fill: K.no, c: K.ink, w: 4, op: end }))
            + pop(p[0] + r * u / 2, y - 24, on01(t, a0 + 0.3, a0 + 0.36), h.n(r), 36, K.blue) + pop(q[0] - r * u / 2, y - 24, on01(t, a0 + 0.3, a0 + 0.36), h.n(r), 36, K.pri) + pop(70, y, see, '張開 ' + r, 36) + pop(566, y, end, gap ? '碰不到' : '只碰一點', 34, K.no)
            + tool(p, on(p, r * u, th), see * (1 - on01(t, a0 + 0.28, a0 + 0.31)), 64) + tool(q, on(q, r * u, 180 - th), see * (1 - on01(t, a0 + 0.28, a0 + 0.31)), 64);
        }).join('');
      };
      // 第 7～9 步：平分一個角
      const angle = (n, t) => {
        const k7 = n > 7 ? 1 : E(t, 0.1, 0.6), th = 5 - 70 * k7;
        let g = h.line(O[0], O[1], 1540, O[1], { w: 7 }) + h.seg(O, on(O, 372, -ANG), { w: 7 }) + arc(O, OP, th, 5, K.pur, n > 7 ? 0.6 : 1);
        if (n === 7) g += h.ang(O, P, Q, '', { r: 50, w: 5 }) + pop(172, 288, on01(t, 0.34, 0.42), ANG + '°', 38) + h.g(on01(t, 0.74, 0.8), h.seg(O, P, { c: K.pur, w: 10 }) + h.seg(O, Q, { c: K.pur, w: 10 })) + tool(O, on(O, OP, th), 1 - on01(t, 0.62, 0.68), 80) + pop(500, 70, on01(t, 0.04, 0.12), '用 O 畫弧', 42) + pop(500, 140, on01(t, 0.78, 0.88), 'OP＝OQ', 50, K.pur);
        if (n > 7) {   // 兩支弧、交點、連線：正確（一樣的半徑）和錯法（不一樣的半徑）同一套畫法
          const good = n === 8, Z = good ? R : X, r1 = good ? RP : RBAD[0], r2 = good ? RP : RBAD[1], col = good ? K.ok : K.no, far = h.mix(O, Z, good ? 1.2 : 1.15), d = Math.round(-dg(O, Z)), k1 = E(t, 0.1, 0.28), k2 = E(t, 0.36, 0.54), ln = E(t, 0.6, 0.74), last = on01(t, 0.76, 0.84);
          const at = (c, r, k) => dg(c, Z) - 12 + 24 * k, one = (c, r, k, cl) => arc(c, r, at(c, r, 0), at(c, r, k), cl), leg = (a, b) => on01(t, a, a + 0.04) * (1 - on01(t, b, b + 0.04));
          if (!good) g += h.seg(O, on(O, 420, -ANG / 2), { c: K.ok, w: 5, dash: '12 10', op: 0.7 });
          g += one(P, r1, k1, K.blue) + one(Q, r2, k2, K.pri) + (t > 0.28 ? grow(P, Z, E(t, 0.54, 0.6), K.blue, 5) + grow(Q, Z, E(t, 0.54, 0.6), K.pri, 5) : '') + grow(O, far, ln, col, 9);
          g += h.g(last, h.ang(O, P, Z, '', { r: 60, w: 7, c: col }) + h.ang(O, Z, Q, '', { r: good ? 60 : 74, w: 7, c: col })) + [-d / 2, -(ANG + d) / 2].map((a, i) => { const q = on(O, good ? 118 : 140, a); return pop(q[0], q[1], on01(t, 0.78 + i * 0.05, 0.86 + i * 0.05), (i ? ANG - d : d) + '°', 34, col); }).join('');
          g += pt(Z, 'R', good ? -18 : 40, good ? -40 : 8, on01(t, 0.54, 0.62), col) + tool(P, on(P, r1, at(P, r1, k1)), leg(0.04, 0.3), 76) + tool(Q, on(Q, r2, at(Q, r2, k2)), leg(0.32, 0.56), 76);
          g += good ? pop(530, 42, on01(t, 0.04, 0.12), '半徑一樣', 42) + pop(530, 102, on01(t, 0.84, 0.94), '分成兩半', 42, K.ok) : pop(510, 40, on01(t, 0.04, 0.12), '半徑不一樣 ✗', 38, K.no) + pop(544, 100, on01(t, 0.86, 0.96), 'R 歪一邊', 40, K.no);
        }
        return g + pt(O, 'O', -30, 14) + pt(P, 'P', 0, 32, n > 7 ? 1 : on01(k7, 0.06, 0.16), K.pur) + pt(Q, 'Q', -34, -10, n > 7 ? 1 : on01(k7, 0.9, 1), K.pur);
      };
      // 第 10 步：兩張圖並排，從「一樣遠」的點把線拉出去
      const both = t => {
        const u = 30, p = [40, 168], q = [40 + AB * u, 168], m = 40 + AB * u / 2, c = [m, 168 - HI * u], d = [m, 168 + HI * u], z = 0.72, mv = w => [372 + (w[0] - O[0]) * z, 252 + (w[1] - O[1]) * z], [o, P2, Q2, R2] = [O, P, Q, R].map(mv);
        const go = (a, b, i, x) => { const k = E(t, x + i * 0.07, x + 0.12 + i * 0.07), cl = i % 2 ? K.pri : K.blue; return k > 0 ? h.arrow(a, h.mix(a, h.mix(a, b, 1 - 10 / h.dist(a, b)), k), { c: cl, w: 7, s: 18 }) : ''; };
        return h.seg(p, q, { w: 6 }) + h.seg(c, d, { c: K.ok, w: 6, op: 0.6 }) + [[c, p], [c, q], [d, p], [d, q]].map(([a, b], i) => go(a, b, i, 0.06)).join('') + pt(p, 'A', -6, 34) + pt(q, 'B', 6, 34) + pt(c, 'C', 0, -36, null, K.ok) + pt(d, 'D', 32, 14, null, K.ok) + pop(160, 326, on01(t, 0.36, 0.44), 'C、D 到 A、B', 36) + pop(160, 367, on01(t, 0.4, 0.5), '一樣遠', 42, K.ok)
          + h.line(320, 20, 320, 372, { c: K.mute, w: 4, dash: '10 10' }) + h.seg(o, [620, o[1]], { w: 6 }) + h.seg(o, on(o, 262, -ANG), { w: 6 }) + h.seg(o, h.mix(o, R2, 1.25), { c: K.ok, w: 6, op: 0.6 }) + go(R2, P2, 0, 0.54) + go(R2, Q2, 1, 0.54) + pt(o, 'O', -6, 34) + pt(P2, 'P', 0, 34, null, K.pur) + pt(Q2, 'Q', -32, -8, null, K.pur) + pt(R2, 'R', 34, 14, null, K.ok) + pop(486, 326, on01(t, 0.72, 0.8), 'R 到 P、Q', 36) + pop(486, 367, on01(t, 0.76, 0.86), '一樣遠', 42, K.ok);
      };
      const stage = (n, t) => n === 1 ? tools(t) : n === 2 ? carry(t) : n < 6 ? bisect(n, t) : n === 6 ? short(t) : n < 10 ? angle(n, t) : both(t);
      return h.band(0, K.blueL) + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: 'AB 長 10 公分，要用圓規畫 AB 的中垂線。圓規張開幾公分可以？', calc: { f: 'open', ab: 10 }, opts: ['3 公分', '5 公分', '7 公分', '4 公分'], ans: 2,
        why: '要比 AB 的一半長，兩條弧才會交在兩點。一半是 10÷2＝5，所以選 7 公分。3 公分和 4 公分都比一半短，兩條弧碰不到；5 公分剛好一半，只碰到中點一點，畫不出線。' },
      { q: 'AB 長 10 公分，用 A、B 當圓心，半徑都是 13 公分畫弧，交在 C、D 兩點。CD 長幾公分？', calc: { f: 'cd', ab: 10, r: 13 }, fields: [{ suf: '公分', t: 'num' }], ans: [24],
        why: 'AB 的一半是 5，13^{2}−5^{2}＝144，所以 C 離 AB 是 12。D 在另一邊也是 12，CD＝12＋12＝24。寫 12 是只算到一邊；寫 26 是以為 C、D 離 AB 就是半徑 13。' },
      { q: '平分角的時候，從 P、Q 畫弧，為什麼要用一樣的半徑？', calc: { f: 'why' }, opts: ['讓交點 R 到頂點和 P 一樣遠', '讓交點 R 到 P、Q 一樣遠', '讓弧跟角的兩邊垂直'], ans: 1,
        why: '半徑一樣，R 到 P、Q 就一樣遠，R 才不會歪一邊。R 到頂點的距離不用跟 R 到 P 一樣；弧跟角的兩邊垂不垂直，也沒有關係。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CS = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
