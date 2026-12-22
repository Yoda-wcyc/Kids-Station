/* anim/CY.js — 🎬 CY 特殊四邊形（八下 4-3）：菱形 6、8 切 4 塊搬成 3×8＝24（不是 48）；箏形 16 被平分、21 切成 6 和 15；長方形、菱形、正方形的對角線；梯形 4、10 倒過來拼，中線 7；等腰梯形對折。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const RH = { p: 3, q: 4, side: 5, u: 34, o: [320, 170] };                    // 菱形：對角線的一半 3 和 4
  const KI = { half: 8, a: 6, b: 15, s1: 10, s2: 17, u: 15, m: [250, 180] };   // 箏形：短的那條一半 8，長的切成 6 和 15
  const TZ = { up: 4, dn: 10, mid: 7, u: 30, A: [130, 100], B: [70, 260], C: [370, 260], D: [250, 100] };
  const ISO = { A: [260, 90], B: [170, 250], C: [470, 250], D: [380, 90] };
  const RECT = [[40, 110], [40, 210], [190, 210], [190, 110]];                 // 第 6 步的長方形，第 7 步直接變成梯形
  const S = {
    id: 'CY', title: '菱形、箏形和梯形中線', icon: '🪁', H: 404,
    key: { RH, KI, TZ, ISO, RECT },
    v0: { rh: 0, ex: 0, mv: 0, ki: 0, hf: 0, sq: 0, tz: 0, cp: 0, md: 0, iso: 0 },
    steps: [
      { t: '四邊都是 5 的菱形，兩條對角線 6 和 8。它們互相垂直，也互相平分。', v: { rh: 1 }, ms: 1800 },
      { t: '光看像垂直還不夠：4 塊的邊長都是 3、4、5，全等（SSS）。中間 4 個角一樣大，合起來 360 度，所以都是 90 度。', v: { ex: 1 }, ms: 1400 },
      { t: '搬一搬，拼成 3×8 的長方形，面積 24，就是 6×8÷2。錯法是寫 48，那是外面整個長方形，剛好多一倍。', v: { mv: 1 }, ms: 3200 },
      { t: '箏形：兩組鄰邊一樣長，10、10 和 17、17。對角線也垂直，可是只有一條一定被平分。', v: { ki: 1 }, ms: 3000 },
      { t: '長 16 的那條被切成 8 和 8，一樣長。另一條切成 6 和 15，不一樣長。', v: { hf: 1 }, ms: 1800 },
      { t: '長方形的對角線一樣長，菱形的對角線垂直。正方形兩個都有。', v: { sq: 1 }, ms: 2200 },
      { t: '換成梯形：上底 4、下底 10。連接兩腰的中點，這條中線多長？', v: { tz: 1 }, ms: 2000 },
      { t: '再拿一個一樣的，轉半圈接上去。變成平行四邊形，長是 4＋10＝14。', v: { cp: 1 }, ms: 3000 },
      { t: '兩條中線接起來也是 14，所以一條是 7，就是上下底的平均。錯法：10−4＝6，那是差。', v: { md: 1 }, ms: 2400 },
      { t: '兩腰一樣長的叫等腰梯形。對折，左右剛好疊合，兩個底角一樣大。', v: { iso: 1 }, ms: 2800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), late = x => c1(x * 8 - 7), sq = (x, a, b) => c1((x - a) / (b - a));
      const T = (x, y, t, o) => h.math(x, y, t, Object.assign({ size: 28 }, o));
      let s = '';
      // ---- 菱形 ----
      if (v.ki < 0.5) {
        const [ox, oy] = RH.o, a = RH.q * RH.u, b = RH.p * RH.u, O = RH.o, L = [ox - a, oy], R = [ox + a, oy], U = [ox, oy - b], D = [ox, oy + b];
        const e = 20 * v.ex * (1 - sq(v.mv, 0, 0.2)), m1 = sq(v.mv, 0.25, 0.55), m2 = sq(v.mv, 0.6, 0.9);
        let g = '';
        // 4 塊：左上、右上不動；右下平移到左上角，左下平移到右上角
        [[L, U, -1, -1, 0, 0, 0], [R, U, 1, -1, 0, 0, 0], [R, D, 1, 1, -a, -b, m1], [L, D, -1, 1, a, -b, m2]].forEach(([p, q, sx, sy, dx, dy, m], i) => {
          const pts = [O, p, q].map(z => [z[0] + sx * e + dx * m, z[1] + sy * e + dy * m]);
          g += h.poly(pts, { fill: i < 2 ? C.blueL : C.priL, c: i < 2 ? C.blue : C.pri, w: 3, op: c1(v.ex * 4) }) + h.right(pts[0], pts[1], pts[2], { op: half(v.ex) * off(v.mv) });
        });
        const k = sq(v.rh, 0, 0.45), k2 = sq(v.rh, 0.45, 0.9);
        g += h.g(c1(1 - v.ex * 4), h.poly([L, U, R, D], { fill: C.blueL, op: k2 }) + h.seg(h.mix(O, L, k), h.mix(O, R, k), { c: C.pri, w: 4 }) + h.seg(h.mix(O, U, k), h.mix(O, D, k), { c: C.pur, w: 4 }) + [[L, U], [U, R], [R, D], [D, L]].map(([p, q]) => h.seg(p, h.mix(p, q, k2), { w: 4, op: k2 > 0 ? 1 : 0 })).join(''));
        g += h.g(late(v.rh) * off(v.ex), h.right(O, U, R) + h.tick(L, O, 1) + h.tick(O, R, 1) + h.tick(U, O, 2) + h.tick(O, D, 2) + T(232, 112, '5') + T(286, 160, '8', { fill: C.pri }) + T(344, 242, '6', { fill: C.pur }) + T(320, 346, '四邊都是 5，對角線互相垂直、平分', { size: 27 }));
        g += h.g(late(v.ex) * off(v.mv), T(400, 180, '4', { fill: C.pri }) + T(320, 112, '3', { fill: C.pur }) + T(434, 94, '5') + T(320, 346, '直角三角形：兩股 3 和 4，斜邊 5') + T(320, 386, '3^{2}＋4^{2}＝5^{2}', { size: 30 }));
        // 外框 6×8，拼好的 3×8 剛好占一半
        g += h.rect(ox - a, oy - b, 2 * a, 2 * b, { c: C.no, w: 3, dash: '9 7', op: half(v.mv) });
        g += h.g(late(v.mv), h.span(ox - a, ox + a, oy - b - 14, '8', { size: 28, c: C.pri }) + h.path(`M${ox - a - 8} ${oy - b}h-8V${oy}h8`, { c: C.ok, w: 3 }) + T(ox - a - 34, oy - b / 2 + 10, '3', { fill: C.ok }) + h.path(`M${ox + a + 8} ${oy - b}h8V${oy + b}h-8`, { c: C.no, w: 3 }) + T(ox + a + 36, oy + 10, '6', { fill: C.no })
          + T(ox, oy + b / 2 + 10, '空的一半', { size: 26, fill: C.no }) + T(320, 330, '✓ 3×8＝24，就是 6×8÷2', { fill: C.ok }) + T(320, 376, '✗ 6×8＝48，是整個外框', { fill: C.no }));
        s += h.g(off(v.ki), g);
      }
      // ---- 箏形 ----
      if (v.ki > 0.5 && v.sq < 0.5) {
        const u = KI.u, M = KI.m, L = [M[0] - KI.a * u, M[1]], R = [M[0] + KI.b * u, M[1]], U = [M[0], M[1] - KI.half * u], D = [M[0], M[1] + KI.half * u];
        const f = Math.sin(Math.PI * sq(v.ki, 0.55, 0.97)), U2 = h.refl(U, L, R, f), m = sq(v.hf, 0.2, 0.9), x6 = h.lerp(L[0], M[0], m);   // 上半片折下來疊一次，再翻回去
        let g = h.poly([L, U, R, D], { c: C.mute, w: 3, dash: '7 7' }) + h.poly([L, D, R], { fill: C.blueL, c: C.ink, w: 4 }) + h.poly([L, U2, R], { fill: C.priL, c: C.ink, w: 4 });
        g += h.seg(L, R, { c: C.pri, w: 4 }) + h.seg(M, D, { c: C.pur, w: 4 }) + h.seg(M, U2, { c: C.pur, w: 4 }) + h.right(M, R, D);
        g += h.g(late(v.ki) * off(v.hf), T(180, 118, '10') + T(180, 262, '10') + T(384, 112, '17') + T(384, 268, '17') + T(320, 350, '兩組鄰邊一樣長') + T(320, 390, '對角線互相垂直', { fill: C.pur }));
        if (v.hf > 0) g += h.seg(h.mix(U, M, m), h.mix(M, D, m), { c: C.pur, w: 10 }) + h.line(x6, M[1], x6 + KI.a * u, M[1], { c: C.pri, w: 10 });
        g += h.g(late(v.hf), T(272, 134, '8', { fill: C.pur }) + T(272, 250, '8', { fill: C.pur }) + T(208, 166, '6', { fill: C.pri }) + T(362, 166, '15', { fill: C.pri }) + T(320, 350, '16 切成 8 和 8：平分', { fill: C.pur }) + T(320, 390, '21 切成 6 和 15：沒有平分', { fill: C.pri }));
        s += h.g(half(v.ki) * off(v.sq), g);
      }
      // ---- 長方形、菱形、正方形的對角線 ----
      if (v.sq > 0.5 && v.tz < 0.5) {
        const k = sq(v.sq, 0.5, 0.95), rho = [[235, 160], [320, 215], [405, 160], [320, 105]], squ = [[465, 100], [465, 220], [585, 220], [585, 100]];
        const one = (q, cx, n, t, right) => { const d1 = h.dist(q[0], q[2]), d2 = h.dist(q[1], q[3]), x = cx - d1 / 2; return h.seg(q[0], h.mix(q[0], q[2], k), { c: C.pri, w: 5 }) + h.seg(q[1], h.mix(q[1], q[3], k), { c: C.blue, w: 5 }) + (right ? h.right(h.mix(q[0], q[2], 0.5), q[0], q[1], { s: 18, op: late(v.sq) }) : '') + T(cx, 72, n) + h.line(x, 262, x + d1 * k, 262, { c: C.pri, w: 12 }) + h.line(x, 288, x + d2 * k, 288, { c: C.blue, w: 12 }) + t.map((y, i) => T(cx, 336 + i * 36, y, { size: 26, op: late(v.sq) })).join(''); };
        s += h.g(half(v.sq) * off(v.tz), [rho, squ].map(q => h.poly(q, { fill: C.blueL, c: C.ink, w: 4 })).join('') + h.poly(RECT, { fill: C.blueL, c: C.ink, w: 4, op: v.tz > 0 ? 0 : 1 }) + one(RECT, 115, '長方形', ['一樣長'], 0) + one(rho, 320, '菱形', ['垂直'], 1) + one(squ, 525, '正方形', ['一樣長', '又垂直'], 1));
      }
      // ---- 梯形中線：長方形慢慢變成梯形，不用整張換掉 ----
      if (v.tz > 0 && v.iso < 0.5) {
        const sh = 100 * (1 - sq(v.cp, 0.1, 0.35)), [A, B, Cc, D] = [TZ.A, TZ.B, TZ.C, TZ.D].map(p => [p[0] + sh, p[1]]), M1 = h.mix(A, B, 0.5), K = h.mix(Cc, D, 0.5);
        let g = h.poly([A, B, Cc, D].map((p, i) => h.mix(RECT[i], p, sq(v.tz, 0, 0.8))), { fill: C.blueL, c: C.ink, w: 4 }) + h.seg(M1, h.mix(M1, K, sq(v.tz, 0.8, 1)), { c: C.pur, w: 5, op: v.tz > 0.8 ? 1 : 0 });
        // 複製一個：先移到右邊，再繞自己的中心轉半圈
        if (v.cp > 0.35) { const m = sq(v.cp, 0.35, 0.65), t = p => { const r = h.rot(p, [220, 180], 180 * sq(v.cp, 0.55, 0.95)); return [r[0] + 180 * m, r[1]]; }; g += h.poly([A, B, Cc, D].map(t), { fill: C.priL, c: C.ink, w: 4 }) + h.seg(t(M1), t(K), { c: C.pur, w: 5 }); }
        const n = late(v.tz);
        g += h.g(n, T((A[0] + D[0]) / 2, A[1] - 16, '4') + T((B[0] + Cc[0]) / 2, B[1] + 34, '10') + T((M1[0] + K[0]) / 2, 168, '？', { fill: C.pur, op: off(v.md) }));
        g += h.g(n * off(v.cp), h.tick(A, M1, 1) + h.tick(M1, B, 1) + h.tick(D, K, 2) + h.tick(K, Cc, 2) + T(320, 350, '中線：連接兩腰的中點', { fill: C.pur }));
        g += h.g(late(v.cp) * off(v.md), T(400, 84, '10') + T(430, 294, '4') + T(320, 360, '4＋10＝14', { size: 32 }));
        // 14 長的線從底邊推上來，剛好蓋住兩條中線
        if (v.md > 0) { const p = h.mix(B, M1, sq(v.md, 0.1, 0.8)); g += h.seg(p, [p[0] + (TZ.up + TZ.dn) * TZ.u, p[1]], { c: C.pur, w: 10 }) + h.g(late(v.md), h.circ(K[0], K[1], 8, { fill: C.paper, c: C.pur, w: 4 }) + T(205, 166, '7', { fill: C.pur }) + T(415, 166, '7', { fill: C.pur }) + T(320, 344, '✓ (4＋10)÷2＝7', { fill: C.ok }) + T(320, 388, '✗ 10−4＝6，那是差', { fill: C.no })); }
        s += h.g(off(v.iso), g);
      }
      // ---- 等腰梯形對折 ----
      if (v.iso > 0.5) {
        const m = sq(v.iso, 0.55, 0.95), x = 320, p0 = [x, 60], p1 = [x, 280], lf = [[x, ISO.A[1]], ISO.A, ISO.B, [x, ISO.B[1]]], a = { c: C.ok, fill: C.okL, r: 42 };
        const g = h.poly([[x, ISO.A[1]], ISO.D, ISO.C, [x, ISO.C[1]]], { fill: C.blueL, c: C.ink, w: 4 }) + h.poly(lf, { c: C.mute, w: 3, dash: '8 7' }) + h.ang(ISO.B, ISO.C, ISO.A, '', a) + h.poly(lf.map(p => h.refl(p, p0, p1, m)), { fill: C.priL, c: C.pri, w: 4, op: 0.8 })
          + h.ang(ISO.C, ISO.B, ISO.D, '', a) + h.tick(ISO.A, ISO.B, 1) + h.tick(ISO.D, ISO.C, 1) + h.seg(p0, p1, { c: C.pur, w: 4, dash: '10 8' });
        s += h.g(half(v.iso), g + h.g(late(v.iso), T(320, 336, '對折，左右剛好疊合') + T(320, 380, '兩個底角一樣大', { fill: C.ok })));
      }
      return s;
    },
    prac: [
      { q: '菱形的兩條對角線是 10 和 24，面積是多少？', calc: { f: 'rhomb', a: 10, b: 24 }, opts: ['240', '52', '34', '120'], ans: 3,
        why: '10×24÷2＝120。240 是忘了÷2，算成外面整個長方形；52 是算成周長，邊長 13 乘 4；34 是兩條對角線直接相加。' },
      { q: '菱形的兩條對角線是 12 和 16，邊長是多少？', calc: { f: 'side', a: 12, b: 16 }, fields: [{ lab: '邊長＝', t: 'num' }], ans: [10],
        why: '對角線互相垂直又平分，兩股是 6 和 8：6^{2}＋8^{2}＝100，邊長是 10。寫 20 是對角線沒有先折半；寫 14 是把兩股 6 和 8 直接相加。' },
      { q: '梯形的上底是 5、下底是 13，兩腰中點的連線長是多少？', calc: { f: 'mid', a: 5, b: 13 }, opts: ['18', '9', '8', '4'], ans: 1,
        why: '中線是上下底的平均：(5＋13)÷2＝9。18 是忘了÷2；8 是 13−5，用減的，那是差；4 是差的一半。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CY = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
