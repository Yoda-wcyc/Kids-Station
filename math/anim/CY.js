/* anim/CY.js — 🎬 CY 特殊四邊形（八下 4-3）：菱形 6、8 切 4 塊搬成 3×8＝24（不是 48）；箏形 16 被平分、21 切成 6 和 15；長方形、菱形、正方形的對角線；梯形 4、10 倒過來拼，中線 7；等腰梯形對折。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：切塊拼長方形、對折、轉半圈接上去；圖一張變成下一張。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const RH = { p: 3, q: 4, side: 5, u: 34, o: [320, 170] };                    // 菱形：對角線的一半 3 和 4
  const KI = { half: 8, a: 6, b: 15, s1: 10, s2: 17, u: 15, m: [250, 180] };   // 箏形：短的那條一半 8，長的切成 6 和 15
  const TZ = { up: 4, dn: 10, mid: 7, u: 30, A: [130, 100], B: [70, 260], C: [370, 260], D: [250, 100] };
  const ISO = { A: [260, 90], B: [170, 250], C: [470, 250], D: [380, 90] };
  const RECT = [[40, 110], [40, 210], [190, 210], [190, 110]];                 // 第 6 步的長方形，第 7 步直接變成梯形
  const S = {
    id: 'CY', title: '菱形、箏形和梯形中線', icon: '🪁', H: 380, look: 2,
    key: { RH, KI, TZ, ISO, RECT },
    v0: { rh: 0, ex: 0, mv: 0, ki: 0, hf: 0, sq: 0, tz: 0, cp: 0, md: 0, iso: 0 },
    steps: [
      { t: '四邊都是 5 的菱形，兩條對角線 6 和 8。它們互相垂直，也互相平分。', v: { rh: 1 }, ms: 2800, lin: ['rh'] },
      { t: '光看像垂直還不夠：4 塊的邊長都是 3、4、5，全等（SSS）。中間 4 個角一樣大，合起來 360 度，所以都是 90 度。', v: { ex: 1 }, ms: 2800, lin: ['ex'] },
      { t: '搬一搬，拼成 3×8 的長方形，面積 24，就是 6×8÷2。錯法是寫 48，那是外面整個長方形，剛好多一倍。', v: { mv: 1 }, ms: 4200, lin: ['mv'] },
      { t: '箏形：兩組鄰邊一樣長，10、10 和 17、17。對角線也垂直，可是只有一條一定被平分。', v: { ki: 1 }, ms: 3800, lin: ['ki'] },
      { t: '長 16 的那條被切成 8 和 8，一樣長。另一條切成 6 和 15，不一樣長。', v: { hf: 1 }, ms: 3400, lin: ['hf'] },
      { t: '長方形的對角線一樣長，菱形的對角線垂直。正方形兩個都有。', v: { sq: 1 }, ms: 4600, lin: ['sq'] },
      { t: '換成梯形：上底 4、下底 10。連接兩腰的中點，這條中線多長？', v: { tz: 1 }, ms: 2800, lin: ['tz'] },
      { t: '再拿一個一樣的，轉半圈接上去。變成平行四邊形，長是 4＋10＝14。', v: { cp: 1 }, ms: 3200, lin: ['cp'] },
      { t: '兩條中線接起來也是 14，所以一條是 7，就是上下底的平均。錯法：10−4＝6，那是差。', v: { md: 1 }, ms: 3200, lin: ['md'] },
      { t: '兩腰一樣長的叫等腰梯形。對折，左右剛好疊合，兩個底角一樣大。', v: { iso: 1 }, ms: 3200, lin: ['iso'] }
    ],
    draw(v, h) {
      // 顏色跟 CW、CX 一致：對角線橫的紫、直的綠；角橘
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), ez = t => t * t * (3 - 2 * t), E = (x, a, b) => ez(on(x, a, b)), off = x => 1 - on(x, 0, 0.05), swap = x => 1 - on(x, 0, 0.06);   // swap：換場，舊的退到一半就直接換新的，中間不會空白
      const say = (x, y, p, s, size = 40, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y - size * 0.35, p, h.text(0, size * 0.35, s, { size, fill })));
      const grow = (p, q, k, o) => k > 0 ? h.seg(p, h.mix(p, q, k), o) : '', INK = { c: C.ink, w: 5 }, S1 = { s: 13 };
      const t = (a, b, x, size, c, X = 320) => say(X, 358, a, x, size, c, off(b));   // 圖下面的一行字
      let s = h.band(-60, C.okL);

      // 長方形、菱形、正方形：p＝做到哪裡；first: 0＝不畫長方形那張（下一步它要變成梯形）
      const three = (p, first) => {
        const rho = [[235, 160], [320, 215], [405, 160], [320, 105]], squ = [[465, 100], [465, 220], [585, 220], [585, 100]];
        return [[RECT, 115, '長方形', 1, 0], [rho, 320, '菱形', 0, 1], [squ, 525, '正方形', 1, 1]].map(([q, cx, n, same, right], i) => {
          const a = 0.08 + i * 0.3, k = (x, y) => E(p, a + x, a + y), d1 = h.dist(q[0], q[2]), d2 = h.dist(q[1], q[3]), l = k(0.08, 0.16), O = h.mix(q[0], q[2], 0.5);
          const down = (e, r, y, d, c) => k(0.1, 0.2) > 0 ? h.seg(h.mix(e, [cx - d / 2, y], k(0.1, 0.2)), h.mix(r, [cx + d / 2, y], k(0.1, 0.2)), { c, w: 13 }) : '';
          return (i || first ? h.poly(q, Object.assign({ fill: C.paper }, INK)) : '') + h.text(cx, 72, n, { size: 40 }) + (l > 0 ? h.seg(q[0], h.mix(q[0], q[2], l), { c: C.pur, w: 7 }) + h.seg(q[1], h.mix(q[1], q[3], l), { c: C.ok, w: 7 }) : '')
            + (right ? h.right(O, q[0], q[1], { s: 20, w: 5, c: C.pri, op: k(0.2, 0.23) }) : '')
            + down(q[0], q[2], 250, d1, C.pur) + down(q[1], q[3], 274, d2, C.ok) + (same ? say(cx, 324, on(p, a + 0.2, a + 0.26), '一樣長', 40, C.blue) : '') + (right ? say(cx, 368, on(p, a + 0.22, a + 0.28), '垂直', 40, C.pri) : '');
        }).join('');
      };
      // ---- 菱形 ----
      if (v.ki < 0.03) {
        const [ox, oy] = RH.o, a = RH.q * RH.u, b = RH.p * RH.u, O = RH.o, L = [ox - a, oy], R = [ox + a, oy], U = [ox, oy - b], D = [ox, oy + b], k = v.rh, x = v.ex, m = v.mv;
        const e = 24 * E(x, 0.05, 0.3) * (1 - E(m, 0.05, 0.2)), m1 = E(m, 0.22, 0.4), m2 = E(m, 0.42, 0.6);
        let g = '';
        if (x < 0.05) {
          const z = h.back(on(k, 0, 0.2));
          g += h.poly([L, U, R, D].map(p => h.mix(O, p, z)), Object.assign({ fill: C.paper }, INK)) + grow(L, R, E(k, 0.42, 0.56), { c: C.pur, w: 8 }) + grow(U, D, E(k, 0.58, 0.72), { c: C.ok, w: 8 });
          g += h.g(on(k, 0.82, 0.9), h.right(O, U, R, { s: 22, w: 4 }) + h.tick(L, O, 1, S1) + h.tick(O, R, 1, S1) + h.tick(U, O, 2, S1) + h.tick(O, D, 2, S1));
          g += h.g(off(x), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q], i) => say(ox + p * 90, oy + q * 76 + 14, on(k, 0.16 + i * 0.05, 0.26 + i * 0.05), '5')).join('') + say(ox + 46, oy - 14, on(k, 0.54, 0.64), '8', 40, C.pur) + say(ox - 34, oy + 42, on(k, 0.7, 0.8), '6', 40, C.ok));
        } else {
          // 4 塊：上面兩塊不動；右下平移到左上角，左下平移到右上角
          [[L, U, -1, -1, 0, 0, 0], [R, U, 1, -1, 0, 0, 0], [R, D, 1, 1, -a, -b, m1], [L, D, -1, 1, a, -b, m2]].forEach(([p, q, sx, sy, dx, dy, n], i) => {
            const pts = [O, p, q].map(z => [z[0] + sx * e + dx * n, z[1] + sy * e + dy * n]);
            g += h.poly(pts, Object.assign({ fill: i < 2 ? C.blueL : C.priL }, INK)) + h.right(pts[0], pts[1], pts[2], { s: 24, w: 5, c: C.pri, op: on(x, 0.62 + i * 0.05, 0.66 + i * 0.05) * off(m) });
          });
          g += h.g(off(m), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q], i) => say(ox + p * 118, oy + q * 92 + 14, on(x, 0.46, 0.56), '5')).join('') + say(ox - 84, oy + 14, on(x, 0.3, 0.4), '4', 40, C.pur) + say(ox + 84, oy + 14, on(x, 0.3, 0.4), '4', 40, C.pur) + say(ox, oy - 62, on(x, 0.38, 0.48), '3', 40, C.ok) + say(ox, oy + 90, on(x, 0.38, 0.48), '3', 40, C.ok));
        }
        // 拼成 3×8；外框 6×8 剛好多一倍
        g += h.g(on(m, 0.6, 0.66), h.span(ox - a, ox + a, oy - b - 12, '8', { size: 38, c: C.pur }) + h.path(`M${ox - a - 10} ${oy - b}h-8V${oy}h8`, { c: C.ok, w: 3 }) + h.text(ox - a - 38, oy - b / 2 + 14, '3', { size: 40, fill: C.ok }));
        g += h.g(on(m, 0.76, 0.8), h.rect(ox - a, oy + 3, 2 * a, b - 3, { fill: C.noL }) + h.rect(ox - a, oy - b, 2 * a, 2 * b, { c: C.no, w: 5, dash: '12 9' }) + h.path(`M${ox + a + 10} ${oy - b}h8V${oy + b}h-8`, { c: C.ok, w: 3 }) + h.text(ox + a + 38, oy + 14, '6', { size: 40, fill: C.ok })) + say(ox, oy + b / 2 + 14, on(m, 0.8, 0.86), '多一倍', 40, C.no);
        g += t(on(k, 0.88, 1), x, '互相垂直，也互相平分', 42) + t(on(x, 0.84, 0.96), m, '360°÷4＝90°', 48, C.pri) + t(on(m, 0.66, 0.74), 0, '3×8＝24，就是 6×8÷2', 44, C.ok) + say(570, 172, on(m, 0.88, 0.97), '面積', 42, C.no) + say(570, 222, on(m, 0.88, 0.97), '48 ✗', 42, C.no);
        s += h.g(swap(v.ki), g);
      } else if (v.sq < 0.03) {
        // ---- 箏形：上半片折下來疊一次，再翻回去 ----
        const u = KI.u, M = KI.m, L = [M[0] - KI.a * u, M[1]], R = [M[0] + KI.b * u, M[1]], U = [M[0], M[1] - KI.half * u], D = [M[0], M[1] + KI.half * u], k = v.ki, m = v.hf;
        const f = Math.sin(Math.PI * on(k, 0.55, 0.97)), U2 = h.refl(U, L, R, f), folding = k > 0.55 && k < 0.97;
        let g = h.poly([L, U, R, D], { c: C.mute, w: 4, dash: '10 8' }) + h.poly([L, D, R], Object.assign({ fill: C.blueL }, INK)) + h.poly([L, U2, R], Object.assign({ fill: C.priL }, INK));
        g += grow(L, R, E(k, 0.16, 0.26), { c: C.pur, w: 8 }) + grow(M, D, E(k, 0.26, 0.34), { c: C.ok, w: 8 }) + grow(M, U2, E(k, 0.26, 0.34), { c: C.ok, w: 8 }) + h.right(M, R, D, { s: 22, w: 4, op: on(k, 0.36, 0.42) });
        // 兩組鄰邊；折的時候上面的字先收
        const top = folding ? 0 : 1, lab = off(m);
        g += h.g(lab, say(172, 116, on(k, 0.08, 0.16) * top, '10') + say(172, 272, on(k, 0.08, 0.16), '10') + say(394, 112, on(k, 0.12, 0.2) * top, '17') + say(394, 276, on(k, 0.12, 0.2), '17'));
        // 8 那半翻過去剛好蓋滿 8；6 那段翻過去蓋不滿 15
        if (m > 0) g += h.seg(M, h.mix(U, D, E(m, 0.04, 0.34)), { c: C.ok, w: 14 }) + (m > 0.5 ? h.seg(M, h.mix(L, [2 * M[0] - L[0], M[1]], E(m, 0.5, 0.74)), { c: C.pur, w: 14 }) : '');
        g += say(276, 136, on(m, 0.34, 0.42), '8', 40, C.ok) + say(276, 252, on(m, 0.34, 0.42), '8', 40, C.ok) + say(210, 166, on(m, 0.74, 0.82), '6', 40, C.pur) + say(364, 166, on(m, 0.74, 0.82), '15', 40, C.pur);
        g += say(320, 362, on(k, 0.18, 0.26) * (k < 0.52 ? 1 : 0), '兩組鄰邊一樣長', 44) + t(on(k, 0.52, 0.62), m, '對角線也垂直', 44) + t(on(m, 0.42, 0.5), 0, '8＝8 平分', 42, C.ok, 160) + t(on(m, 0.84, 0.94), 0, '6≠15 沒有平分', 42, C.pur, 446);
        s += h.g(swap(v.sq), g);
      } else if (v.tz <= 0) {
        // ---- 長方形、菱形、正方形：對角線畫好，搬下來放平比長短 ----
        s += three(v.sq, 1);
      } else {
        // ---- 梯形：上一步的長方形慢慢變過來；最後再變成等腰梯形對折 ----
        const z = v.tz, k = v.cp, d = v.md, i = v.iso, sh = 100 * (1 - E(k, 0.04, 0.2)), T = [TZ.A, TZ.B, TZ.C, TZ.D].map(p => [p[0] + sh, p[1]]), [A, B, Cc, D] = T, M1 = h.mix(A, B, 0.5), K = h.mix(Cc, D, 0.5), O = { c: C.pri, w: 9 };
        if (i < 0.27) {
          const w = E(i, 0.06, 0.27), pts = T.map((p, j) => h.mix(h.mix(RECT[j], p, E(z, 0.06, 0.32)), [ISO.A, ISO.B, ISO.C, ISO.D][j], w));
          let g = '';
          // 複製一個，往右搬、轉半圈，貼上去
          const r = [220, 180], tf = p => { const q = h.rot(p, r, 180 * E(k, 0.46, 0.7)); return [q[0] + 180 * E(k, 0.18, 0.46), q[1]]; };
          if (z < 0.12) s += h.g(1 - on(z, 0, 0.12), three(1, 0));   // 上一步的三個圖淡掉，只留長方形
          s += h.poly(pts, Object.assign({ fill: C.blueL }, INK));
          if (k > 0.18) s += h.g(1 - on(i, 0, 0.16), h.poly(T.map(tf), Object.assign({ fill: C.priL }, INK)) + h.seg(tf(M1), tf(K), O));   // 換到等腰梯形時慢慢淡掉
          g += grow(M1, K, E(z, 0.6, 0.78), O) + h.g(on(z, 0.48, 0.56) * off(k), h.tick(A, M1, 1, S1) + h.tick(M1, B, 1, S1) + h.tick(D, K, 2, S1) + h.tick(K, Cc, 2, S1));
          const mid = (p, q) => (p[0] + q[0]) / 2;
          g += say(mid(A, D), A[1] - 16, on(z, 0.32, 0.42), '4') + say(mid(B, Cc), B[1] + 44, on(z, 0.38, 0.48), '10') + say(mid(M1, K), 166, on(z, 0.8, 0.9), '？', 42, C.pri, off(d)) + say(400, 84, on(k, 0.7, 0.78), '10') + say(430, 304, on(k, 0.7, 0.78), '4');
          // 14 長的線從底邊推上來，剛好蓋住兩條中線，再從中間分成兩條
          if (d > 0) { const p = h.mix(B, M1, E(d, 0.04, 0.34)); g += h.seg(p, [p[0] + (TZ.up + TZ.dn) * TZ.u, p[1]], { c: C.pri, w: 10 }) + say(280, p[1] + 58, on(d, 0.34, 0.41), '14', 42, C.pri, 1 - on(d, 0.58, 0.61)) + h.g(on(d, 0.6, 0.65), h.line(K[0], K[1] - 20, K[0], K[1] + 20, { w: 6 })) + say(205, 166, on(d, 0.64, 0.72), '7', 42, C.pri) + say(415, 166, on(d, 0.64, 0.72), '7', 42, C.pri); }
          g += t(on(z, 0.88, 1), k, '中線多長？', 46, C.pri) + t(on(k, 0.8, 0.92), d, '4＋10＝14', 50) + t(on(d, 0.74, 0.82), 0, '(4＋10)÷2＝7', 42, C.pri, 172) + t(on(d, 0.89, 0.98), 0, '10−4＝6 是差', 40, C.no, 482);
          s += h.g(off(i), g);
        } else {
          const m = E(i, 0.36, 0.72), p0 = [320, 50], p1 = [320, 290], lf = [[320, ISO.A[1]], ISO.A, ISO.B, [320, ISO.B[1]]].map(p => h.refl(p, p0, p1, m)), at = 1 - m, a = { c: C.ink, fill: C.pri, r: 50, w: 4 }, L = on(i, 0.27, 0.32);
          s += h.poly([[320, ISO.A[1]], ISO.D, ISO.C, [320, ISO.C[1]]], Object.assign({ fill: C.blueL }, INK)) + h.ang(ISO.C, ISO.B, ISO.D, '', Object.assign({ op: L }, a)) + h.poly([[320, ISO.A[1]], ISO.A, ISO.B, [320, ISO.B[1]]], { c: C.mute, w: 4, dash: '10 8' }) + h.ang(ISO.B, ISO.C, ISO.A, '', { r: 50, c: C.mute, w: 4, op: L });
          s += h.poly(lf, Object.assign({ fill: C.priL, op: 1 - 0.2 * on(i, 0.72, 0.8) }, INK)) + (Math.abs(at - 0.5) > 0.03 ? h.ang(lf[2], lf[3], lf[1], '', Object.assign({ op: L }, a)) : '') + h.g(L, h.tick(ISO.A, ISO.B, 1, S1) + h.tick(ISO.D, ISO.C, 1, S1));
          s += h.seg(p0, p1, { w: 6, dash: '14 11', op: L }) + say(320, 350, on(i, 0.76, 0.9), '剛好疊合，底角一樣大', 44, C.pri);
        }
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
