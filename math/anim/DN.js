/* anim/DN.js — 🎬 DN 重心：為什麼是 2：1（九上 3-2）：紙板用筆頂平 → 兩條中線交在 G，連 DE 得到 2：1 的沙漏 → 18 切成 12 和 6 → 6 小塊一樣大。DL、DM、DN 用同一個三角形 13、14、15；中垂線、角平分線是紫色虛線，中線是藍色實線。面積用「整個 60 份」講，跟長度 18 分開算。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const A = [0, 0], B = [14, 0], K = [5, 12], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];   // K＝頂點 C（y 往上）
  const D = mid(B, K), EM = mid(A, K), F = mid(A, B), Z = [(A[0] + B[0] + K[0]) / 3, (A[1] + B[1] + K[1]) / 3];   // 三邊中點、重心
  const OFF = [10, 3];                                      // 一開始頂歪的地方
  const S = {
    id: 'DN', title: '重心：為什麼是 2：1', icon: '⚖️', H: 388, look: 2,
    key: { tri: [A, B, K], len: 18, all: 60 },              // len：中線 AD 的長；all：整個面積當成幾份
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間在 draw 裡自己分
    steps: [
      { t: '拿一枝筆頂紙板三角形，頂在旁邊會歪掉。慢慢移，看起來只有一個點能頂平，這個點叫重心。', v: { p: 1 }, ms: 4600, lin: ['p'] },
      { t: '頂點連到對邊的中點，這條線叫中線。畫 ~{AD} 和 ~{BE}，交點 G 看起來就是剛才頂平的地方。', v: { p: 2 }, ms: 3800, lin: ['p'] },
      { t: '找理由：D、E 是兩邊的中點，所以 ~{DE} 平行 ~{AB}，而且兩段 ~{DE} 剛好蓋滿 ~{AB}。', v: { p: 3 }, ms: 4200, lin: ['p'] },
      { t: '平行，所以內錯角相等，△GDE 和 △GAB 相似，像一個沙漏。邊長是 1：2，所以 AG：GD＝2：1。', v: { p: 4 }, ms: 5500, lin: ['p'] },
      { t: '錯法：以為 G 在正中間，把 18 切成 9 和 9。其實是 3 份：AG 占 2 份是 12，GD 占 1 份是 6。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '第三條中線 ~{CF} 也有沙漏，也把 ~{AD} 切成 2：1。這種點只有 G 一個，所以三條交在同一點。', v: { p: 6 }, ms: 4400, lin: ['p'] },
      { t: '把整個面積當成 60 份，△ABD 是一半，30 份。△ABG 和 △GBD 高一樣、底 2：1，是 20 份和 10 份。', v: { p: 7 }, ms: 5600, lin: ['p'] },
      { t: '每一邊都這樣算，20 份再從中點切一半。所以 6 小塊形狀不同，卻一樣大，都是 10 份。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '只把 G 連到三個頂點，就分成 3 塊。每塊 10＋10＝20 份，剛好各占三分之一。', v: { p: 9 }, ms: 3400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c, x) => pop(x || 526, y, on(t, a, a + 0.1), s, z || 40, c);
      const dot = (p, r, c) => h.circ(p[0], p[1], r, { fill: c, c: C.ink, w: 3 }), con = (x, y, z) => [(x[0] + y[0] + z[0]) / 3, (x[1] + y[1] + z[1]) / 3];
      const U = 25, pen = [320, 186], move = N === 1 ? E(t, 0.24, 0.74) : 1, k0 = h.mix(OFF, Z, move), deg = -4.6 * (k0[0] - Z[0]), flat = N === 1 ? 0 : N === 2 ? E(t, 0, 0.13) : 1;
      // 從側面看：紙板壓扁，繞著筆尖歪；flat→1 變成正面看
      const side = p => h.rot([pen[0] + (p[0] - k0[0]) * 32, pen[1] - (p[1] - k0[1]) * 12], pen, deg), at = p => h.mix(side(p), [44 + p[0] * U, 336 - p[1] * U], flat);
      const [a, b, c, d, e, f, g0] = [A, B, K, D, EM, F, Z].map(at);
      const face = (ps, col, op) => op > 0 ? h.poly(ps, { fill: col, op }) : '', num = (ps, s, k) => { const m = con(...ps); return pop(m[0], m[1], k, s, 38); };
      let g = '';
      if (flat < 0.5) g += h.g(1 - flat * 2, h.poly([[pen[0] - 15, pen[1] + 42], [pen[0] + 15, pen[1] + 42], pen], { fill: C.paper, c: C.ink, w: 4 }) + h.rect(pen[0] - 15, pen[1] + 42, 30, 200, { fill: C.pur, c: C.ink, w: 4 }) + h.poly([a, b, c].map(p => [p[0], p[1] + 12]), { fill: C.pri, c: C.ink, w: 5 }));   // 筆、紙板的厚度
      g += h.poly([a, b, c], { fill: C.priL, c: C.ink, w: 6 });
      if (N === 1) return h.band(0, C.blueL) + g + dot(pen, 11, move > 0.99 ? C.ok : C.no) + (t < 0.24 ? pop(320, 46, on(t, -0.06, 0.03), '歪掉了', 48, C.no) : t < 0.74 ? pop(320, 46, on(t, 0.24, 0.32), '慢慢移', 44) : pop(320, 46, on(t, 0.76, 0.84), '頂平了', 48, C.ok) + pop(500, 330, on(t, 0.86, 0.96), '這點叫重心', 40, C.ok));

      // 沙漏：小的繞著 G 轉半圈、放大 2 倍，剛好蓋住大的
      const glass = (big, small, k, op, r) => face([g0, ...big], C.pur, 0.3 * op) + face([g0, ...small], C.ok, 0.45 * op) + (k > 0 ? h.poly([g0, ...small].map(p => h.rot(h.mix(g0, p, 1 + E(k, 0.5, 1)), g0, r * 180 * E(k, 0, 0.5))), { fill: C.okL, c: C.ok, w: 7, op: 0.8 }) : '');
      if (N === 4) {
        const k = on(t, 0.45, 0.76), m = (p, q, r, n) => h.ang(p, q, r, '', { r: 44, n, c: C.ink, w: 5, op: on(t, 0.02 + n * 0.04, 0.06 + n * 0.04) });
        g += glass([a, b], [d, e], k, on(t, -0.04, 0.05), 1) + (k > 0 ? '' : m(a, b, g0, 1) + m(d, e, g0, 1) + m(b, a, g0, 2) + m(e, d, g0, 2));
      }
      if (N === 6) g += glass([a, c], [d, f], on(t, 0.3, 0.66), on(t, 0.2, 0.28), 1);

      // 面積：先塗一半，再從 G 切成 20 和 10；6 小塊；3 大塊
      const six = [[a, f], [f, b], [b, d], [d, c], [c, e], [e, a]], tone = [[C.pri, 0.5], [C.paper, 1], [C.ok, 0.4], [C.paper, 1], [C.pur, 0.35], [C.paper, 1]];
      if (N === 7) {
        // 左邊塗色；右邊把 △ABD 複製一份、轉到 AD 變水平的底，從 B 畫高
        const k = on(t, 0.08, 0.18), z = on(t, 0.62, 0.7), fly = E(t, 0.26, 0.44), up = on(t, 0.46, 0.58), th = (-Math.PI - Math.atan2(d[1] - a[1], d[0] - a[0])) * fly, sc = h.lerp(1, 0.7, fly), o = h.mix(a, d, 0.5), o1 = h.mix(o, [524, 280], fly);
        const mv = p => { const x = (p[0] - o[0]) * sc, y = (p[1] - o[1]) * sc; return [o1[0] + x * Math.cos(th) - y * Math.sin(th), o1[1] + x * Math.sin(th) + y * Math.cos(th)]; }, [a2, b2, d2, g2] = [a, b, d, g0].map(mv), foot = [b2[0], d2[1]];
        const paint = (p, q, r, s) => z > 0 ? face([p, q, s], C.pri, 0.5) + face([s, q, r], C.pur, 0.4) : face([p, q, r], C.pri, 0.5 * k);
        g += paint(a, b, d, g0) + (z > 0 ? h.seg(b, g0, { w: 5 }) : '');
        if (fly > 0) g += h.poly([a2, b2, d2], { fill: C.paper }) + paint(a2, b2, d2, g2) + h.poly([a2, b2, d2], { c: C.ink, w: 5 });
        if (fly === 1) g += h.g(z, h.seg(b2, g2, { w: 5 }) + h.seg(a2, g2, { c: C.pri, w: 11 }) + h.seg(g2, d2, { c: C.pur, w: 11 })) + (up > 0 ? h.seg(d2, foot, { w: 4, dash: '5 7' }) + h.seg(b2, h.mix(b2, foot, up), { c: C.ok, w: 9 }) : '') + h.g(on(t, 0.56, 0.62), h.right(foot, [foot[0] - 50, foot[1]], b2, { s: 24, c: C.ok, w: 5 }))
          + [[a2, 'A', -4, 30], [d2, 'D', 0, 30], [b2, 'B', -28, 2]].map(([p, s, dx, dy]) => dot(p, 7, C.ink) + pop(p[0] + dx, p[1] + dy, on(t, 0.44, 0.5), s, 34)).join('') + h.g(z, dot(g2, 9, C.ok) + pop(g2[0] + 2, g2[1] + 30, 1, 'G', 34, C.ok))
          + pop((a2[0] + g2[0]) / 2, 352, on(t, 0.72, 0.78), '底 2', 36, C.pri) + pop((d2[0] + g2[0]) / 2, 352, on(t, 0.76, 0.82), '底 1', 36, C.pur);
        g += z > 0 ? num([a, b, g0], '20', on(t, 0.82, 0.88)) + num([g0, b, d], '10', on(t, 0.88, 0.94)) : num([a, b, d], '30', on(t, 0.16, 0.24));
        g += say(32, 0, '整個 60 份', 34, C.ink, 312) + say(32, 0.14, '△ABD＝30 份', 32, C.pri, 520) + say(92, 0.48, '綠線＝高', 36, C.ok, 392) + say(92, 0.64, '高一樣', 38, C.ok, 556);
      }
      const st = i => 0.28 + i * 0.09;
      if (N === 8) six.forEach((q, i) => { const k = i < 2 ? on(t, 0.22, 0.28) : on(t, st(i) - 0.02, st(i) + 0.06); g += face([g0, ...q], tone[i][0], tone[i][1] * k); });
      if (N === 8 && t < 0.28) g += face([a, b, g0], C.pri, 0.5 * (1 - on(t, 0.22, 0.28))) + (t < 0.18 ? num([a, b, g0], '20', 1) : '');
      const big = N === 9 ? E(t, 0.1, 0.4) : 0;
      if (N === 9) {   // 兩塊合成一塊，三塊再分開一點
        g = '';
        [[a, b, 0], [b, c, 2], [c, a, 4]].forEach(([p, q, i]) => { const m = con(g0, p, q), L = h.dist(m, g0), o = [(m[0] - g0[0]) / L * 11 * big, (m[1] - g0[1]) / L * 11 * big], s = r => [r[0] + o[0], r[1] + o[1]], hv = h.mix(p, q, 0.5); g += h.poly([g0, p, q].map(s), { fill: C.paper }) + h.poly([g0, p, q].map(s), { fill: tone[i][0], op: tone[i][1] }) + h.poly([g0, p, q].map(s), { c: C.ink, w: 5 }) + h.seg(s(g0), h.mix(s(hv), s(g0), E(t, 0, 0.14)), { c: C.blue, w: 7, op: t < 0.14 ? 1 : 0 }) + pop(m[0] + o[0], m[1] + o[1], on(t, 0.24, 0.36), '20', 44); });
        if (t < 0.18) g += six.map(q => num([g0, ...q], '10', 1)).join('');
      }

      if (N === 7 || N === 8) g += h.poly([a, b, c], { c: C.ink, w: 6 });

      // 中線（藍）和中點的等長記號
      const med = (p, m, x, y, k, n, op) => k <= 0 ? '' : h.seg(p, h.mix(p, m, k), { c: C.blue, w: 7, op }) + h.g(on(k, 0.8, 1), h.tick(x, m, n, { s: 11 }) + h.tick(m, y, n, { s: 11 }));
      const m1 = N === 2 ? E(t, 0.13, 0.34) : 1, m2 = N === 2 ? E(t, 0.38, 0.58) : N === 7 ? 0 : 1, m3 = N === 6 ? E(t, 0, 0.18) : N === 8 ? E(t, 0.08, 0.26) : 0, faint = N === 5 || N === 4 || N === 3 ? 0.55 : 1;
      if (N < 9) g += med(a, d, b, c, m1, 1, N === 5 ? 1 : faint) + med(b, e, c, a, m2, 2, faint) + med(c, f, a, b, m3, 3, 1);
      if (N === 8) g += six.map((q, i) => { const k = i < 2 ? on(t, 0.26 + i * 0.06, 0.34 + i * 0.06) : on(t, st(i), st(i) + 0.08); return num([g0, ...q], '10', k); }).join('') + say(60, 0.04, '20÷2＝10', 40) + say(130, 0.84, '6 塊一樣大', 40, C.ok);
      if (N === 2) g += say(60, 0.1, '中線', 48, C.blue) + say(130, 0.62, '交在 G', 42, C.ok) + say(186, 0.78, '頂平的地方', 38, C.ok);

      // DE 複製 2 段搬到 AB 上：一段到左半、一段到右半，剛好蓋滿
      if (N === 3 || N === 4) {
        const k = N === 3 ? E(t, 0, 0.14) : 1; g += h.seg(e, h.mix(e, d, k), { c: C.ok, w: 9 });
        if (N === 3) [[a, 0.36], [f, 0.58]].forEach(([to, s]) => { const z = E(t, s, s + 0.18), w = d[0] - e[0], q = h.mix(e, to, z); if (z > 0) g += h.seg([q[0] + 7, q[1]], [q[0] + w - 7, q[1]], { c: C.ok, w: 13 }); });
        if (N === 3) g += h.g(on(t, 0.16, 0.24), h.tick(e, d, 1, { arrow: 1, at: 0.3, s: 13 }) + h.tick(a, b, 1, { arrow: 1, at: 0.4, s: 13 })) + say(60, 0.16, 'DE 平行 AB', 38, C.ok) + say(130, 0.78, 'AB＝2×DE', 40, C.ok);
        else g += h.g(on(t, 0.76, 0.82), h.seg(a, g0, { c: C.pri, w: 12 }) + h.seg(g0, d, { c: C.pur, w: 12 })) + say(44, 0.04, '內錯角相等', 40) + say(106, 0.47, 'DE：AB＝1：2', 36, C.ok, 506) + say(186, 0.8, 'AG：GD', 44) + say(242, 0.8, '＝2：1', 48);
      }
      if (N === 6) g += h.seg(d, f, { c: C.ok, w: 7, op: on(t, 0.16, 0.24) }) + say(50, 0.02, '第三條 CF', 40, C.blue) + h.g(on(t, 0.66, 0.72), h.seg(a, g0, { c: C.pri, w: 12 }) + h.seg(g0, d, { c: C.pur, w: 12 })) + say(120, 0.68, 'AD 也是 2：1', 34, C.ink, 520) + say(200, 0.82, '交在同一點', 40, C.ok);

      // AD 拆成一條來分：先切一半（錯），再切成 3 份
      if (N === 5) {
        const X = 422, w = 208, o1 = on(t, 0.16, 0.22), z = E(t, 0.56, 0.68), m = h.mix(a, d, 0.5), box = (x, y, l, col, s, k) => h.rect(x, y, l, 50, { fill: C[col + 'L'], c: C[col], w: 5, rx: 4, op: k > 0 ? 1 : 0 }) + pop(x + l / 2, y + 25, k, s, 38);
        g += say(26, 0, 'AD 長 18', 40, C.blue) + box(X, 58, w / 2, 'no', '9', on(t, 0.16, 0.24)) + box(X + w / 2, 58, w / 2, 'no', '9', on(t, 0.22, 0.3)) + say(136, 0.32, 'G 在正中間 ✗', 34, C.no);
        if (t > 0.5) {
          g += h.seg(a, h.mix(a, g0, E(t, 0.56, 0.66)), { c: C.pri, w: 12 }) + (t > 0.66 ? h.seg(g0, h.mix(g0, d, E(t, 0.66, 0.74)), { c: C.pur, w: 12 }) : '') + h.g(on(t, 0.6, 0.66), dot(h.mix(a, d, 1 / 3), 7, C.ink));
          g += h.rect(X, 206, w, 50, { fill: C.paper, c: C.ink, w: 5, rx: 4 }) + h.rect(X, 206, w * 2 / 3 * z, 50, { fill: C.priL, c: C.pri, w: 5, rx: 4 }) + h.rect(X + w * 2 / 3, 206, w / 3 * E(t, 0.68, 0.74), 50, { fill: C.purL, c: C.pur, w: 5, rx: 4 }) + [1, 2].map(i => h.line(X + w * i / 3, 194, X + w * i / 3, 206, { w: 4 })).join('');
          g += pop(X + w / 3, 286, on(t, 0.68, 0.76), '2 份', 36, C.pri) + pop(X + w * 5 / 6, 286, on(t, 0.74, 0.82), '1 份', 34, C.pur) + pop(X + w / 3, 231, on(t, 0.8, 0.88), '12', 42) + pop(X + w * 5 / 6, 231, on(t, 0.86, 0.94), '6', 42);
        }
        g += h.g(o1 * (1 - on(t, 0.5, 0.56)), dot(m, 11, C.no));
      }
      if (N === 9) g += say(60, 0.2, '10＋10＝20', 38, C.ink, 518) + say(150, 0.5, '3 塊一樣大', 40, C.ok) + say(230, 0.66, '各占 [[1/3]]', 46, C.ok);

      // 點的名字
      const nameG = dy => h.text(g0[0] + 42, g0[1] + dy + 11.5, 'G', { size: 32, fill: C.ok, halo: 1 });   // 夾在色塊中間，加白邊才清楚
      const fr = flat > 0.9 ? 1 : 0, pt = (p, s, dx, dy, k, col) => k > 0 ? dot(p, 8, col || C.ink) + pop(p[0] + dx, p[1] + dy, k, s, 36, col) : '';
      g += N === 9 ? [[a, 'A', -10, 29], [b, 'B', 10, 29], [c, 'C', 32, -6]].map(([p, s, dx, dy]) => pop(p[0] + dx, p[1] + dy, 1, s, 36)).join('') + dot(g0, 11, C.ok) + nameG(7) : pt(a, 'A', -10, 29, fr) + pt(b, 'B', N === 7 ? -6 : 10, 29, fr) + pt(c, 'C', 32, -6, fr) + pt(d, 'D', 30, -16, on(m1, 0.9, 1)) + pt(e, 'E', -30, -10, on(m2, 0.9, 1)) + (N === 3 ? '' : pt(f, 'F', 0, 29, on(m3, 0.9, 1)));
      const gk = N === 2 ? on(t, 0.58, 0.66) : 1;
      if (N < 9) g += dot(g0, 11, C.ok) + (N === 8 ? nameG(-2) : (N === 4 && t > 0.44 && t < 0.78) ? '' : pop(g0[0] + (N === 6 ? 24 : N === 7 ? -6 : 0), g0[1] + (N > 5 ? -34 : 36), gk, 'G', 38, C.ok));
      return h.band(0, C.blueL) + g;
    },
    prac: [
      { q: '~{AD} 是中線，長 15，G 是重心。AG 是多少？', calc: { f: 'long', ad: 15 }, opts: ['7.5', '10', '5'], ans: 1,
        why: 'AG 占 3 份裡的 2 份：15×[[2/3]]＝10。7.5 是以為 G 在正中間；5 是 GD，短的那一段。' },
      { q: 'G 是三角形 ABC 的重心，~{AD} 是中線，GD＝4。整條 ~{AD} 是多少？', calc: { f: 'whole', gd: 4 }, opts: ['8', '6', '12'], ans: 2,
        why: 'GD 是 1 份，~{AD} 是 3 份：4×3＝12。8 是 AG，忘了加回 GD 的 4；6 是以為 AG 只有 GD 的一半，其實靠頂點的那段才長。' },
      { q: '△ABC 的面積是 48，G 是重心。△GBC 的面積是多少？', calc: { f: 'third', s: 48 }, opts: ['16', '24', '8'], ans: 0,
        why: 'G 連到三個頂點，分成 3 塊一樣大：48÷3＝16。24 是以為占一半；8 是 6 小塊裡的 1 塊，△GBC 有 2 小塊。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DN = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
