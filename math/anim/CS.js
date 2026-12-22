/* anim/CS.js — 🎬 CS 尺規作圖（八下 3-2）：圓規張開不變就能搬長度 → AB 長 8、張開 5 畫中垂線（4 和 4）→ 張開 3、4 畫不出來 → 平分 60 度角。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const AB = 8, OPEN = 5, SHORT = [3, 4], ANG = 60, OP = 200, RP = 170, RBAD = [170, 230];   // 後四個：角的度數、O 畫弧的半徑、P 和 Q 的半徑、錯法兩個不一樣的半徑（圖上的點數）
  const rad = d => d * Math.PI / 180, on = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))];
  // 兩個圓的交點（離 far 比較遠的那一個）
  const cross = (p, r, q, s, far) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = (r * r - s * s + L * L) / (2 * L), k = Math.sqrt(r * r - d * d), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L; return [1, -1].map(g => [p[0] + ux * d - uy * k * g, p[1] + uy * d + ux * k * g]).sort((a, b) => Math.hypot(b[0] - far[0], b[1] - far[1]) - Math.hypot(a[0] - far[0], a[1] - far[1]))[0]; };
  const U = 50, A = [120, 200], B = [A[0] + AB * U, 200], M = [(A[0] + B[0]) / 2, 200], HI = Math.sqrt(OPEN * OPEN - AB * AB / 4), C = [M[0], 200 - HI * U], D = [M[0], 200 + HI * U];
  const O = [90, 330], P = on(O, OP, 0), Q = on(O, OP, -ANG), R = cross(P, RP, Q, RP, O), X = cross(P, RBAD[0], Q, RBAD[1], O);
  const S = {
    id: 'CS', title: '尺規作圖：圓規搬長度', icon: '🧭', H: 400,
    key: { ab: AB, open: OPEN, short: SHORT, u: U, A, B, C, D, O, P, Q, R, X, ang: ANG, rp: RP, rbad: RBAD },
    v0: { p: 0 },   // p＝演到第幾步，整段的畫面都從 p 算
    steps: [
      { t: '直尺只用來畫直線，不拿來量。圓規張開後寬度不變，可以把一段長度搬走。', v: { p: 1 }, ms: 2200 },
      { t: '搬線段：圓規兩腳對準 A、B，再整支搬到另一條線上畫弧。張開的寬度沒變，所以新線段一樣長。', v: { p: 2 }, ms: 3400 },
      { t: '中垂線就是從中點垂直切過去的線。AB 長 8，圓規張開 5，用 A 當圓心，上下各畫弧。', v: { p: 3 }, ms: 2800 },
      { t: '圓規的寬度不要動，換 B 當圓心，再上下畫弧。兩邊的弧交在 C、D 兩點。', v: { p: 4 }, ms: 2800 },
      { t: 'C 到 A、B 都是 5，D 也是。連接 CD 就是中垂線，把 AB 分成 4 和 4（學了全等就能說明理由）。', v: { p: 5 }, ms: 2400 },
      { t: '錯法：張開 3，比 AB 的一半短，兩條弧碰不到。張開 4，只碰到中點一點，畫不出線。', v: { p: 6 }, ms: 2400 },
      { t: '平分一個角：用頂點 O 當圓心畫弧，跟兩邊交在 P、Q。所以 OP 和 OQ 一樣長。', v: { p: 7 }, ms: 2400 },
      { t: 'P、Q 各當圓心，用一樣的半徑畫弧，交在 R。連 O 和 R，角就分成兩半（理由也要靠全等）。', v: { p: 8 }, ms: 3600 },
      { t: '錯法：從 P 和從 Q 用的半徑不一樣。R 就歪一邊，兩半不一樣大。', v: { p: 9 }, ms: 2800 },
      { t: '每一步都在找「一樣遠」的點。這就是尺規作圖的祕密。', v: { p: 10 }, ms: 1800 }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, sub = (t, x, y) => c1((t - x) / (y - x));
      const a = n => sub(v.p, n - 0.7, n), see = (i, j) => Math.min(sub(v.p, i - 0.85, i - 0.7), 1 - sub(v.p, j, j + 0.15));   // a(n)＝第 n 步演到哪；see(i, j)＝第 i～j 步看得到，先收舊的再出新的
      const T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26 }, o));
      const arc = (c, r, d0, d1, o) => { if (d1 - d0 < 0.5) return ''; const s = on(c, r, d0), e = on(c, r, d1), n = x => Math.round(x * 10) / 10; return h.path(`M${n(s[0])} ${n(s[1])}A${r} ${r} 0 0 1 ${n(e[0])} ${n(e[1])}`, Object.assign({ w: 4, dash: '9 7' }, o)); };
      const tool = (p, q, op, ht) => { const m = h.mix(p, q, 0.5), g = (q[0] < p[0] ? -1 : 1) * (ht || 80) / h.dist(p, q), dx = (q[1] - p[1]) * g, dy = (p[0] - q[0]) * g, t = [m[0] + dx, m[1] + dy]; return h.g(op, h.seg(t, p, { w: 6 }) + h.seg(t, q, { w: 6, c: K.pri }) + h.seg(t, h.mix(m, t, 1.2), { w: 8 }) + h.circ(t[0], t[1], 9, { fill: K.paper, c: K.ink, w: 4 }) + h.circ(q[0], q[1], 5, { fill: K.pri })); };   // 圓規：黑腳是針，橘腳是筆，兩腳一樣長
      const side = (p, q, s, d, o) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return T(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d + 9, s, o); };
      let s = '';
      if (see(1, 1) > 0) {
        const k = a(1), x = h.lerp(80, 310, sub(k, 0.4, 1));
        s += h.g(see(1, 1), h.rect(80, 92, 380, 40, { fill: K.okL, c: K.ok, w: 3, rx: 4 }) + h.line(80, 86, 80 + 380 * sub(k, 0, 0.5), 86, { w: 5 }) + T(550, 108, '只畫直線') +
          h.line(50, 350, 480, 350, { c: K.mute, w: 3 }) + h.line(80, 350, 230, 350, { c: K.blue, w: 7 }) + h.line(x, 350, x + 150, 350, { c: K.pri, w: 7 }) + tool([x, 350], [x + 150, 350], 1, 110) + T(550, 320, '寬度不變'));
      }
      if (see(2, 2) > 0) {
        const k = a(2), go = sub(k, 0.05, 0.5), sw = sub(k, 0.5, 0.8), end = sub(k, 0.8, 1), L = 240, n = h.mix([70, 130], [250, 330], go), th = sw < 0.25 ? -80 * sw : h.lerp(-20, 20, (sw - 0.25) / 0.75) * (1 - end), pen = on(n, L, th);
        s += h.g(see(2, 2), h.line(70, 130, 310, 130, { c: K.blue, w: 6 }) + h.pt([70, 130], 'A', { dy: 28 }) + h.pt([310, 130], 'B', { dy: 28 }) + h.line(250, 330, 600, 330, { c: K.mute, w: 3 }) +
          arc([250, 330], L, -20, sw < 0.25 ? -20 : end > 0 ? 20 : th, { c: K.pri }) + h.line(250, 330, 250 + L * end, 330, { c: K.blue, w: 6 }) + h.g(end, h.tick([70, 130], [310, 130], 1) + h.tick([250, 330], [490, 330], 1) + T(370, 376, '一樣長', { fill: K.blue })) + tool(n, pen, 1));
      }
      if (see(3, 5) > 0) {
        // 圓規從下面掃到上面：角度 48 → −48，只在 C、D 附近下筆
        const th = n => 48 - 96 * a(n), faint = 1 - 0.6 * a(5), low = n => [Math.max(th(n), 26), 48], up = n => [Math.max(th(n), -48), -26];
        const half = (n, c, m, col) => [low(n), up(n)].map(([x, y]) => x < y ? (m ? arc(c, OPEN * U, 180 - y, 180 - x, { c: col, op: faint }) : arc(c, OPEN * U, x, y, { c: col, op: faint })) : '').join('');
        const k = a(5), g = sub(k, 0, 0.45), cd = sub(k, 0.45, 0.8), fin = sub(k, 0.8, 1), hit = n => sub(v.p, n - 0.05, n);
        s += h.g(see(3, 5), h.seg(A, B, { w: 5 }) + half(3, A, 0, K.blue) + half(4, B, 1, K.pri) +
          [[C, A], [C, B], [D, A], [D, B]].map(([p, q]) => g > 0.02 ? h.seg(p, h.mix(p, q, g), { c: q === A ? K.blue : K.pri, w: 3 }) : '').join('') +
          (cd > 0.02 ? h.seg(C, h.mix(C, D, cd), { c: K.ok, w: 6 }) : '') +
          h.pt(A, 'A', { dx: -26, dy: 0 }) + h.pt(B, 'B', { dx: 26, dy: 0 }) + h.pt(D, 'D', { dy: 28, op: sub(v.p, 3.5, 3.6) }) + h.pt(C, 'C', { dy: -28, op: hit(4) }) +
          T(105, 314, 'AB＝8', { size: 24, op: see(3, 5) }) + T(105, 350, '圓規張開 5', { size: 24, op: see(3, 5) }) +
          h.g(g, side(A, C, '5', 22, { fill: K.blue }) + side(C, B, '5', 22, { fill: K.pri }) + side(D, A, '5', 22, { fill: K.blue }) + side(B, D, '5', 22, { fill: K.pri })) +
          h.g(fin, h.right(M, C, B) + T(220, 192, '4', { fill: K.ok }) + T(420, 192, '4', { fill: K.ok })) +
          tool(A, on(A, OPEN * U, th(3)), see(3, 3)) + tool(B, on(B, OPEN * U, 180 - th(4)), see(4, 4)));
      }
      if (see(6, 6) > 0) {
        const u = 40, k = a(6);
        s += h.g(see(6, 6), SHORT.map((r, i) => {
          const y = i ? 298 : 102, p = [160, y], q = [160 + AB * u, y], w = (i ? 34 : 44) * k, gap = AB - 2 * r;
          return h.seg(p, q, { c: K.mute, w: 4 }) + h.seg(p, [p[0] + r * u, y], { c: K.blue, w: 6 }) + h.seg(q, [q[0] - r * u, y], { c: K.pri, w: 6 }) + arc(p, r * u, -w, w, { c: K.blue }) + arc(q, r * u, 180 - w, 180 + w, { c: K.pri }) +
            h.pt(p, 'A', { dy: 28 }) + h.pt(q, 'B', { dy: 28 }) + T(p[0] + r * u / 2, y - 14, h.n(r), { fill: K.blue }) + T(q[0] - r * u / 2, y - 14, h.n(r), { fill: K.pri }) + (gap ? T(320, y - 14, h.n(gap), { fill: K.no, op: sub(k, 0.6, 1) }) : h.circ(320, y, 8, { fill: K.no, op: sub(k, 0.6, 1) })) +
            T(78, y - 4, '張開 ' + r, { size: 24 }) + T(566, y - 4, gap ? '碰不到' : '只有一點', { size: 24, fill: K.no, op: sub(k, 0.6, 1) });
        }).join(''));
      }
      if (see(7, 9) > 0) {
        const k7 = a(7), k8 = a(8), good = 1 - sub(v.p, 8, 8.15), bad = sub(v.p, 8.15, 8.3), k9 = a(9), dg = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
        const sw = (c, z, r, k, col, op) => arc(c, r, dg(c, z) - 11, dg(c, z) - 11 + 22 * k, { c: col, op }), pen = (c, z, r, k) => on(c, r, dg(c, z) - 11 + 22 * k);
        // 兩支弧、交點、連線：正確（一樣的半徑）和錯法（不一樣的半徑）同一套畫法
        const pair = (z, r1, r2, k, col, op, deg) => { const kp = sub(k, 0, 0.4), kq = sub(k, 0.4, 0.75), ln = sub(k, 0.75, 1); return h.g(op, sw(P, z, r1, kp, K.blue) + sw(Q, z, r2, kq, K.pri) + (ln > 0.02 ? h.seg(O, h.mix(O, [O[0] + (z[0] - O[0]) * 1.2, O[1] + (z[1] - O[1]) * 1.2], ln), { c: col, w: 6 }) + h.seg(P, h.mix(P, z, ln), { c: K.blue, w: 3 }) + h.seg(Q, h.mix(Q, z, ln), { c: K.pri, w: 3 }) : '') + h.pt(z, '', { op: ln }) + (tip => T(tip[0] + 4, tip[1] - 10, 'R', { size: 24, op: ln }))(on(Q, r2, dg(Q, z) - 11)) + h.g(sub(ln, 0.5, 1), deg) + tool(P, pen(P, z, r1, kp), k < 0.4 ? 1 : 1 - sub(k, 0.4, 0.45), 60) + tool(Q, pen(Q, z, r2, kq), Math.min(sub(k, 0.4, 0.45), 1 - ln), 60)); };
        const half = z => { const d = Math.round(-dg(O, z)), same = d * 2 === ANG; return h.ang(O, P, z, d + '°', { r: 52, lr: 118, size: 24, c: K.ok }) + h.ang(O, z, Q, '', { r: same ? 52 : 62, c: same ? K.ok : K.no }) + T(on(O, 118, -45)[0], on(O, 118, -45)[1] + 9, (ANG - d) + '°', { size: 24, fill: same ? K.ok : K.no }); };
        s += h.g(see(7, 9), h.seg(O, [560, O[1]], { w: 5 }) + h.seg(O, on(O, 350, -ANG), { w: 5 }) + arc(O, OP, 3 - (ANG + 6) * k7, 3, { op: 1 - 0.65 * k8, c: K.pur }) + h.pt(O, 'O', { dx: -24, dy: 10 }) + h.pt(P, 'P', { dy: 28, op: sub(k7, 0.1, 0.25) }) + h.pt(Q, 'Q', { dx: -26, dy: -8, op: sub(k7, 0.85, 1) }) +
          h.ang(O, P, Q, ANG + '°', { r: 52, lr: 90, op: see(7, 7) * sub(k7, 0.5, 0.65) }) + tool(O, on(O, OP, 3 - (ANG + 6) * k7), see(7, 7) * (1 - sub(k7, 0.92, 1)), 60) +
          (k8 > 0 && good > 0.01 ? pair(R, RP, RP, k8, K.ok, good, half(R)) : '') +
          (bad > 0.01 ? pair(X, RBAD[0], RBAD[1], k9, K.no, bad, half(X)) + h.seg(O, on(O, 340, -ANG / 2), { c: K.ok, w: 3, dash: '7 7', op: bad * 0.8 }) + T(520, 70, '半徑不一樣', { fill: K.no, op: bad }) + T(520, 108, 'R 歪掉了', { fill: K.no, op: sub(k9, 0.75, 1) }) : ''));
      }
      if (see(10, 10) > 0) {
        const k = a(10), u = 26, y = 180, p = [56, y], q = [56 + AB * u, y], m = 56 + AB * u / 2, c = [m, y - HI * u], d = [m, y + HI * u], z = 0.6, mv = w => [365 + (w[0] - O[0]) * z, 275 + (w[1] - O[1]) * z], [o, P2, Q2, R2] = [O, P, Q, R].map(mv);
        const ray = (e, f, col) => h.seg(e, h.mix(e, f, Math.max(0.03, k)), { c: col, w: 4 }) + h.tick(e, f, 1, { op: sub(k, 0.8, 1) });
        s += h.g(see(10, 10), h.seg(p, q, { w: 4 }) + h.seg(c, d, { c: K.ok, w: 5 }) + ray(c, p, K.blue) + ray(c, q, K.pri) + ray(d, p, K.blue) + ray(d, q, K.pri) + h.pt(p, 'A', { dx: -22, dy: 0 }) + h.pt(q, 'B', { dx: 22, dy: 0 }) + h.pt(c, 'C') + h.pt(d, 'D', { dy: 26 }) + T(160, 340, 'C、D 到 A、B', { size: 24 }) + T(160, 376, '一樣遠', { size: 24, fill: K.ok }) +
          h.line(318, 40, 318, 370, { c: K.mute, dash: '8 8' }) +
          h.seg(o, [625, o[1]], { w: 4 }) + h.seg(o, on(o, 235, -ANG), { w: 4 }) + h.seg(o, mv([O[0] + (R[0] - O[0]) * 1.2, O[1] + (R[1] - O[1]) * 1.2]), { c: K.ok, w: 5 }) + ray(R2, P2, K.blue) + ray(R2, Q2, K.pri) + h.pt(o, 'O', { dx: -20, dy: 10 }) + h.pt(P2, 'P', { dy: 26 }) + h.pt(Q2, 'Q', { dx: -24, dy: -6 }) + h.pt(R2, 'R', { dx: 6, dy: -28 }) + T(485, 340, 'R 到 P、Q', { size: 24 }) + T(485, 376, '一樣遠', { size: 24, fill: K.ok }));
      }
      return s;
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
