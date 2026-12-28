/* anim/CF.js — 🎬 CF 畢氏定理（八上 2-3）：4 塊一樣的直角三角形放進邊長 7 的框，空的是斜邊的正方形；只用平移搬一搬，空的變成 3×3 和 4×4 → 斜邊^2＝9＋16。三角形從頭到尾只平移和轉，不變形。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：空的地方塗同一色，搬完變成兩個正方形；股 3 紫、股 4 藍、斜邊橘；旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const LEG = [3, 4], HYP = 5, SIDE = 7, ALT = 2;      // 兩股、斜邊、大框邊長；ALT＝第 6 步換成股長 2 和 5
  const SUB = [5, 12, 13], CK = [8, 15, 17], OPEN = 120;  // 第 8 步、第 9 步的三邊；夾角張大到幾度
  const c1 = t => Math.max(0, Math.min(1, t));
  const S = {
    id: 'CF', title: '畢氏定理：四塊搬一搬', icon: '🧩', H: 400, look: 2,
    key: { leg: LEG, hyp: HYP, side: SIDE, alt: ALT, sub: SUB, ck: CK, open: OPEN },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '直角三角形夾著直角的兩邊叫股，直角對面的邊叫斜邊。兩股是 3 和 4，斜邊多長？', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '拿 4 塊一樣的，排進邊長 7 的大框。兩個銳角合起來 90 度，所以中間是正方形，邊長就是斜邊。', v: { p: 2 }, ms: 4800, lin: ['p'] },
      { t: '開始搬！三角形只平移，兩塊兩塊拼成 3×4 的長方形。', v: { p: 3 }, ms: 4800, lin: ['p'] },
      { t: '現在空出來的地方，變成兩個正方形：3×3＝9 和 4×4＝16。', v: { p: 4 }, ms: 2800, lin: ['p'] },
      { t: '大框沒變，4 塊三角形也沒變，所以空的一樣大。斜邊^{2}＝9＋16＝25，斜邊是 5。', v: { p: 5 }, ms: 4800, lin: ['p'] },
      { t: '換成別的直角三角形，也能這樣搬。所以兩股各自平方再相加，等於斜邊的平方。', v: { p: 6 }, ms: 3400, lin: ['p'] },
      { t: '斜邊是 3＋4＝7 嗎？把兩股拉直，擺在斜邊旁邊，太長了，所以不能直接相加。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '知道斜邊 13、一股 5，求另一股要用減的：169−25＝144，另一股是 12。', v: { p: 8 }, ms: 4400, lin: ['p'] },
      { t: '要有直角才行：3 和 4 的夾角張大，第三邊就比 5 長。倒過來，三邊符合的一定是直角，像 8^{2}＋15^{2}＝17^{2}。', v: { p: 9 }, ms: 4800, lin: ['p'] }
    ],
    // 第 k 塊（0～3）在大框裡的三個頂點（單位：格）：直角、股 b 的頂端、股 a 的頂端。t 0→1 排進四個角，m 0→1 搬開
    tri(k, a, t, m, h) {
      const b = SIDE - a, T0 = [[0, SIDE], [0, a], [a, SIDE]], c0 = [a / 3, SIDE - b / 3], ck = h.rot(c0, [SIDE / 2, SIDE / 2], 90 * k);
      const ph = c1((k === 3 ? m : k === 2 ? m - 1 / 3 : m - 2 / 3) * 3), mv = [[b, 0], [0, 0], [0, a], [-a, -b]][k];   // 一塊一塊搬：右下 → 右上 → 左下，途中不會疊到別塊
      const go = c1(t * 2 - 1), dx = (ck[0] - c0[0]) * go + 2 * (1 - go) + mv[0] * ph, dy = (ck[1] - c0[1]) * go - 1.4 * (1 - go) + mv[1] * ph;   // 先在中間轉好，再平移到角落，才不會跑出框
      return T0.map(p => h.rot(p, c0, 90 * k * c1(t * 2))).map(p => [p[0] + dx, p[1] + dy]);
    },
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, cut = [7, 8, 9].includes(N), out = 1 - on(now, 0, cut ? 0.035 : 0.05);   // 第 N 步演到 now（0～1）；上一步的東西先退場，cut＝換一張圖：退完新的才進
      // 彈出來的字，(x, y)＝正中央；s 也可以是 [[字, 顏色], …]，一段一個顏色
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 * z : 0)), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      // 股 3 紫、股 4 藍、斜邊橘；三角形一律白；空的地方淡橘
      const X = 512, G3 = C.pur, B4 = C.blue, HY = C.pri, ALL = [1, 1, 1, 1], sum = [['9', G3], ['＋', C.ink], ['16', B4]], HY2 = [['斜邊', HY], ['^{2}', HY]];
      const bold = (p, q, c, op) => h.seg(p, q, { c, w: 10, op }), tri3 = p => h.poly(p, { fill: C.paper, c: C.ink, w: 5 });
      // 大框：左上角 (x, y)、一格 u；ts＝四塊各排到哪、m＝搬到哪；hole＝中間的正方形框起來、sq＝塗成兩個正方形
      const frame = (x, y, u, a, ts, m, o = {}) => {
        const at = p => [x + p[0] * u, y + p[1] * u], b = SIDE - a; let g = h.rect(x, y, SIDE * u, SIDE * u, { fill: C.priL });
        if (o.hole) g += h.g(o.hole, h.poly([[0, a], [b, 0], [SIDE, b], [a, SIDE]].map(at), { fill: C.priL, c: HY, w: 6 }));
        if (o.sq) g += h.g(o.sq, h.rect(x + b * u, y, a * u, a * u, { fill: C.purL, c: G3, w: 6 }) + h.rect(x, y + a * u, b * u, b * u, { fill: C.blueL, c: B4, w: 6 }));
        for (let k = 3; k >= 0; k--) if (ts[k] >= 0) g += h.poly(S.tri(k, a, ts[k], m, h).map(at), { fill: C.paper, c: C.ink, w: 4 });
        return g + h.rect(x, y, SIDE * u, SIDE * u, { c: C.ink, w: 5 });
      };
      const mid = (x, y, u, a) => [[x + (SIDE - a / 2) * u, y + a * u / 2], [x + (SIDE - a) * u / 2, y + (a + (SIDE - a) / 2) * u]];   // 兩個正方形的正中央

      const stage = (n, t) => {
        let g = '';
        if (n === 1) {
          const V = [230, 336], P = [230, 56], Q = [440, 336], k = on(t, 0.5, 0.75);
          g += h.pop(300, 243, on(t, 0.01, 0.2), h.poly([V, P, Q].map(p => [p[0] - 300, p[1] - 243]), { fill: C.paper, c: C.ink, w: 5 })) + h.right(V, P, Q, { s: 28, w: 4, op: on(t, 0.2, 0.26) });
          g += bold(V, Q, G3, on(t, 0.24, 0.3)) + pop(335, 370, on(t, 0.26, 0.36), '股 3', 42, G3) + bold(V, P, B4, on(t, 0.36, 0.42)) + pop(168, 196, on(t, 0.38, 0.48), '股 4', 42, B4) + (k > 0 ? bold(P, h.mix(P, Q, k), HY) : '') + pop(430, 168, on(t, 0.74, 0.92), '斜邊？', 50, HY);
        }
        if (n === 2) {   // 4 塊疊在一起，一塊一塊轉好、推到角落
          const k = E(t, 0, 0.12), z = t < 0.12, u = h.lerp(70, 50, k), x = h.lerp(90, 30, k), y = h.lerp(-56, 25, k), ts = [0, 1, 2, 3].map(i => E(t, 0.16 + i * 0.14, 0.29 + i * 0.14)), P = p => [30 + p[0] * 50, 25 + p[1] * 50], V = P([3, 7]), a = on(t, 0.76, 0.82);
          g += z ? tri3(S.tri(0, 3, 0, 0, h).map(p => [x + p[0] * u, y + p[1] * u])) : frame(30, 25, 50, 3, ts, 0, { hole: on(t, 0.72, 0.78) });
          g += pop(X, 60, on(t, 0.04, 0.14), '大框邊長 7', 40);
          if (a) g += h.g(a, h.ang(V, P([0, 3]), P([0, 7]), '', { r: 44, c: C.ok, w: 7 }) + h.ang(V, P([7, 7]), P([7, 4]), '', { r: 44, c: C.ok, w: 7 }) + h.right(V, P([0, 3]), P([7, 4]), { s: 28, c: HY, w: 5 }));
          g += pop(X, 160, on(t, 0.78, 0.84), '兩個銳角', 40, C.ok) + pop(X, 216, on(t, 0.8, 0.87), '合起來 90°', 40, C.ok) + pop(205, 176, on(t, 0.87, 0.94), '正方形', 44) + pop(205, 230, on(t, 0.92, 1), '邊長＝斜邊', 36, HY);
        }
        if (n === 3) {
          const m = on(t, 0.05, 0.88), box = (x, y, w, ht, k) => h.rect(30 + x * 50, 25 + y * 50, w * 50, ht * 50, { c: C.ok, w: 9, op: k });
          g += frame(30, 25, 50, 3, ALL, m) + pop(X, 110, on(t, 0.02, 0.1), '只平移', 50) + box(0, 0, 4, 3, on(t, 0.88, 0.92)) + box(4, 3, 3, 4, on(t, 0.88, 0.92)) + pop(X, 220, on(t, 0.9, 0.97), '拼成', 42, C.ok) + pop(X, 276, on(t, 0.92, 1), '3×4 長方形', 38, C.ok);
        }
        if (n === 4) {
          const c = mid(30, 25, 50, 3), a = on(t, 0.12, 0.24), b = on(t, 0.5, 0.62), q = (i, s, k, f, col) => { const z = s * h.back(k); return h.rect(c[i][0] - z / 2, c[i][1] - z / 2, z, z, { fill: f, c: col, w: 6 }); };
          g += frame(30, 25, 50, 3, ALL, 1) + q(0, 150, a, C.purL, G3) + q(1, 200, b, C.blueL, B4) + pop(c[0][0], c[0][1], on(t, 0.28, 0.4), '3×3＝9', 34, G3) + pop(c[1][0], c[1][1], on(t, 0.66, 0.78), '4×4＝16', 40, B4);
          g += pop(X, 100, on(t, 0.03, 0.12), '空的地方', 44) + pop(X, 210, on(t, 0.84, 0.96), '兩個', 46) + pop(X, 266, on(t, 0.86, 0.98), '正方形', 46);
        }
        if (n === 5 || n === 6) {   // 原來的框縮到左邊、搬回原來的樣子；右邊再出現一個搬完的
          const k = n === 5 ? E(t, 0.035, 0.12) : 1, r = n === 5 ? on(t, 0.11, 0.16) : 1, a = n === 5 ? 3 : h.lerp(3, ALT, E(t, 0.08, 0.36)), u = h.lerp(50, 36, k), y = h.lerp(25, 14, k), xr = 358, m = n === 5 ? 1 - on(t, 0.3, 0.6) : 0, back = n === 5 ? on(t, 0.24, 0.29) : 1, hole = n === 5 ? on(t, 0.61, 0.66) : 1, c = mid(xr, y, u, a), old = n === 5 ? 1 : 1 - on(t, 0, 0.06), nw = n === 5 ? 0 : 1;
          g += frame(30, y, u, a, ALL, m, { sq: 1 - back, hole }) + h.g(r, frame(xr, y, u, a, ALL, 1, { sq: 1 }));
          g += h.g(old, pop(c[0][0], c[0][1], n === 5 ? on(t, 0.15, 0.21) : 1, '9', 48, G3) + pop(c[1][0], c[1][1], n === 5 ? on(t, 0.15, 0.21) : 1, '16', 56, B4)) + pop(156, 140, n === 5 ? on(t, 0.655, 0.73) : 1, HY2, 42) + pop(320, 140, n === 5 ? on(t, 0.7, 0.76) : 1, '＝', 48);
          if (n === 5) g += pop(320, 308, on(t, 0.78, 0.87), [...HY2, ['＝', C.ink], ...sum, ['＝25', C.ink]], 46) + pop(320, 368, on(t, 0.91, 1), '斜邊＝5', 50, HY);
          if (nw) g += pop(320, 306, on(t, 0.08, 0.18), '兩股換成 2 和 5', 40) + pop(c[0][0], c[0][1], on(t, 0.42, 0.52), [['股', G3], ['^{2}', G3]], 41) + pop(c[1][0], c[1][1], on(t, 0.52, 0.62), [['股', B4], ['^{2}', B4]], 50) + pop(320, 366, on(t, 0.74, 0.92), [['股', G3], ['^{2}', G3], ['＋', C.ink], ['股', B4], ['^{2}', B4], ['＝', C.ink], ...HY2], 50);
        }
        if (n === 7) {   // 3 那段繞著直角轉直，再整條放平，擺到斜邊下面
          const u = 70, P = [75, 296], Q = [P[0] + HYP * u, P[1]], R = [P[0] + 3.2 * u, P[1] - 2.4 * u], t1 = E(t, 0.12, 0.38), t2 = E(t, 0.44, 0.7), al = Math.atan2(2.4, 3.2) * 180 / Math.PI;
          const mv = p => { const q = h.rot(p, P, al * t2); return [q[0], q[1] + 50 * t2]; }, A = mv(P), B = mv(R), D = mv(h.rot(Q, R, -90 * t1)), sd = 1 - 2 * t2;
          const lb = (p, q, s, c) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return h.g(on(Math.abs(sd), 0.55, 1), pop(m[0] + (q[1] - p[1]) / L * 34 * sd, m[1] - (q[0] - p[0]) / L * 34 * sd, 1, s, 44, c)); };
          g += h.poly([P, R, Q], { fill: C.paper, c: C.ink, w: 3 }) + h.right(R, P, Q, { s: 24, w: 4 }) + h.seg(P, Q, { c: HY, w: 12 }) + pop(250, 262, t < 0.6 ? on(t, 0.02, 0.1) * (1 - on(t, 0.4, 0.45)) : on(t, 0.7, 0.77), '斜邊 5', 42, HY);   // 長桿掃過去的時候先讓開
          g += h.seg(A, B, { c: B4, w: 10 }) + h.seg(B, D, { c: G3, w: 10 }) + h.circ(B[0], B[1], 7) + lb(A, B, '4', B4) + lb(B, D, '3', G3);
          const e = on(t, 0.72, 0.8);
          g += h.line(Q[0], Q[1] - 26, Q[0], Q[1] + 72, { c: C.no, dash: '9 8', w: 4, op: e }) + h.arrow([Q[0] + 8, Q[1]], [Q[0] + 8 + 130 * e, Q[1]], { c: C.no, w: 6, s: 16, op: e }) + pop(500, 256, e, '太長了', 42, C.no) + pop(506, 58, on(t, 0.8, 0.88), [['3', G3], ['＋', C.ink], ['4', B4], ['＝7', C.ink]], 50) + pop(506, 130, on(t, 0.89, 1), '斜邊＝7 ✗', 48, C.no);
        }
        if (n === 8) {   // 條子：全長 169，拿走 25，剩下 144
          const [p, q, r] = SUB, u = 26, V = [180, 164], P = [V[0], V[1] - p * u], Q = [V[0] + q * u, V[1]], x = 66, w1 = p * p * 3, w2 = (r * r - p * p) * 3, y = 246, d = E(t, 0.42, 0.56), cut = on(t, 0.34, 0.4), sb = (X0, Y, w, f, c, op) => h.rect(X0, Y, w, 56, { fill: f, c, w: 5, op });
          g += h.g(on(t, 0.02, 0.07), tri3([V, P, Q]) + h.right(V, P, Q, { s: 22, w: 4 }) + bold(V, Q, B4) + bold(V, P, G3) + h.seg(P, Q, { c: HY, w: 10 })) + pop(150, 99, on(t, 0.05, 0.14), '5', 46, G3) + pop(364, 68, on(t, 0.05, 0.14), '13', 46, HY) + (t < 0.92 ? pop(336, 194, on(t, 0.1, 0.18), '？', 40, B4) : pop(336, 194, on(t, 0.92, 1), '12', 44, B4));
          g += cut ? sb(x + w1, y, w2, C.blueL, B4) + sb(x, y + 70 * d, w1, C.purL, G3) + sb(x, y, w1 + w2, C.priL, HY, 1 - cut) : sb(x, y, (w1 + w2) * E(t, 0.16, 0.28), C.priL, HY);
          g += pop(x + (w1 + w2) / 2, y + 28, on(t, 0.26, 0.33) * (1 - on(t, 0.34, 0.38)), '13^{2}＝169', 42, HY) + pop(x + w1 / 2, y + 28 + 70 * d, on(t, 0.38, 0.43), '25', 42, G3) + pop(x + w1 + w2 / 2, y + 28, on(t, 0.58, 0.66), '144', 46, B4);
          g += pop(284, 344, on(t, 0.66, 0.76), [['169', HY], ['−', C.ink], ['25', G3], ['＝', C.ink], ['144', B4]], 36) + pop(528, 344, on(t, 0.8, 0.9), '√{144}＝12', 36, B4);
        }
        if (n === 9) {
          const u = 36, V = [92, 182], [a, b] = LEG, th = h.lerp(90, OPEN, E(t, 0.14, 0.38)), r = th * Math.PI / 180, top = [V[0] + a * u * Math.cos(r), V[1] - a * u * Math.sin(r)], Q = [V[0] + b * u, V[1]], G0 = [V[0], V[1] - a * u], len = h.dist(top, Q), m = h.mix(V, top, 0.5), k = on(t, 0.38, 0.44);
          g += h.g(0.6, h.seg(G0, Q, { c: C.mute, dash: '9 8', w: 4 }) + h.seg(V, G0, { c: C.mute, dash: '9 8', w: 4 })) + h.poly([V, top, Q], { fill: C.paper }) + bold(V, Q, B4) + bold(V, top, G3) + h.seg(top, Q, { c: th > 90 ? C.no : HY, w: 10 }) + (th < 90.5 ? h.right(V, G0, Q, { s: 22, w: 4 }) : h.ang(V, Q, top, '', { r: 32, c: C.no, w: 5 }));
          g += pop(m[0] - 28, m[1] + 6, 1, '3', 42, G3) + pop(V[0] + 72, V[1] + 32, 1, '4', 42, B4) + pop(196, 40, on(t, 0.03, 0.12), h.n(th, 0) + '°', 44, th > 90 ? C.no : C.ink);
          g += h.line(24, 254, 24 + HYP * u, 254, { c: HY, w: 12 }) + pop(234, 254, on(t, 0.04, 0.12), '5', 42, HY) + h.line(24, 292, 24 + len, 292, { c: th > 90 ? C.no : HY, w: 12 }) + pop(136, 348, k, '比 5 長', 46, C.no) + h.line(284, 24, 284, 376, { c: C.ink, dash: '9 9', w: 3 });
          const [p, q] = CK, w = 13, V2 = [376, 150], A2 = [376, V2[1] - p * w], B2 = [376 + q * w, 150];
          g += h.pop(V2[0], V2[1], on(t, 0.52, 0.62), h.poly([[0, 0], [0, -p * w], [q * w, 0]], { fill: C.paper, c: C.ink, w: 5 })) + h.g(on(t, 0.62, 0.66), bold(V2, B2, B4) + bold(V2, A2, G3) + h.seg(A2, B2, { c: HY, w: 10 }));
          g += pop(344, 98, on(t, 0.62, 0.68), '8', 42, G3) + pop(474, 184, on(t, 0.64, 0.7), '15', 42, B4) + pop(500, 66, on(t, 0.66, 0.72), '17', 42, HY) + pop(464, 244, on(t, 0.7, 0.77), [['8^{2}', G3], ['＋', C.ink], ['15^{2}', B4], ['＝289', C.ink]], 44) + pop(464, 302, on(t, 0.79, 0.86), [['17^{2}', HY], ['＝289', C.ink]], 44) + h.right(V2, A2, B2, { s: 26, w: 5, op: on(t, 0.88, 0.92) }) + pop(464, 360, on(t, 0.89, 1), '直角 ✓', 48, C.ok);
        }
        return g;
      };
      return h.band(0, C.okL) + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + h.g(cut ? on(now, 0.03, 0.055) : 1, stage(N, now));
    },
    prac: [
      { q: '直角三角形的兩股是 9 和 12，斜邊是多少？', calc: { f: 'hyp', a: 9, b: 12 }, opts: ['21', '√{63}', '15', '225'], ans: 2,
        why: '9^{2}＋12^{2}＝81＋144＝225，√{225}＝15。21 是兩股直接相加；√{63} 是該加卻減，144−81＝63；225 是忘了開根號。' },
      { q: '直角三角形的斜邊是 17，一股是 8，另一股是多少？', calc: { f: 'leg', c: 17, a: 8 }, fields: [{ t: 'num' }], ans: [15],
        why: '求股要用減的：17^{2}−8^{2}＝289−64＝225，√{225}＝15。寫 9 是把邊長直接相減；寫 225 是忘了開根號。' },
      { q: '哪一組三邊會圍成直角三角形？', calc: { f: 'which', sets: [[5, 12, 13], [4, 5, 6], [3, 5, 8], [7, 8, 12]] }, opts: ['5、12、13', '4、5、6', '3、5、8', '7、8、12'], ans: 0,
        why: '25＋144＝169，剛好是 13^{2}，所以是 5、12、13。4、5、6 只是連續的數，16＋25＝41，不是 36；3、5、8 是 3＋5＝8，連三角形都圍不成；7、8、12 是 49＋64＝113，不是 144。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
