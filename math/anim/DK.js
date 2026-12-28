/* anim/DK.js — 🎬 DK 推理證明（九上 3-1）：n^2＋n＋11 試 0～9 都是質數，n＝10 是 121＝11×11；四邊形四邊中點連起來，先看、再用對角線說理由。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const f = n => n * n + n + 11, V = [[2, 7], [0, 1], [9, -1], [7.5, 6.2]], U = 37;   // 四邊形 A、B、C、D（y 往上），一格 37 點
  const at = p => [36 + p[0] * U * 1.14, 34 + (7 - p[1]) * U * 1.14];
  const S = {
    id: 'DK', title: '證明：試很多次還不夠', icon: '🕵️', H: 392, look: 2,
    key: { f, V, U },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間在 draw 裡自己分
    steps: [
      { t: '有人說：把 0、1、2…代入 n^{2}＋n＋11，算出來都是質數。先試 3 個：11、13、17，都對。', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: '一路試到 9：23、31、41、53、67、83、101，全部是質數。可以說「一定」了嗎？', v: { p: 2 }, ms: 4800, lin: ['p'] },
      { t: 'n＝10 算出 121＝11×11，不是質數！找到一個反例就推翻了，試 10 次都對，不算證明。', v: { p: 3 }, ms: 4200, lin: ['p'] },
      { t: '再看圖形：隨便畫一個四邊形，找出四邊的中點，再一個一個連起來。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '拉動頂點，裡面看起來都是平行四邊形。可是看起來像、量起來像，都還不是證明。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '要找理由：連一條對角線 ~{AC}，把四邊形分成上、下兩個三角形。', v: { p: 6 }, ms: 2800, lin: ['p'] },
      { t: '上面的三角形：以前學過，兩邊中點的連線會平行第三邊，長度是一半。所以 ~{HG} 平行 ~{AC}，是它的一半。', v: { p: 7 }, ms: 3800, lin: ['p'] },
      { t: '下面的三角形，理由一樣：~{EF} 也平行 ~{AC}，也是它的一半。', v: { p: 8 }, ms: 3800, lin: ['p'] },
      { t: '~{HG} 和 ~{EF} 平行又等長，所以一定是平行四邊形。每一步都有理由，就不用一個一個試。', v: { p: 9 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      // 彈出來的字，(x, y)＝正中央；s 可以給陣列，線段名旁邊才留一點空
      const pop = (x, y, k, s, z, c) => { const a = [].concat(s), w = a.map(q => h.mathW(q, z) + (a.length > 1 ? 7 : 0)), all = w.reduce((m, q) => m + q, 0); let l = -all / 2; const put = (X, Y) => a.map((q, i) => { const g = h.math(X + l + (a.length > 1 ? 3.5 : 0), Y + z * 0.36, q, { size: z, fill: c, anchor: 'start' }); l += w[i]; return g; }).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, k > 0 ? put(0, 0) : ''); };
      const say = (y, a, s, z, c, x) => pop(x || 536, y, on(t, a, a + 0.1), s, z || 38, c);

      // ── 燈泡：亮綠燈＝質數，紅燈＝不是 ──
      const bulb = (x, y, r, n, c, k, z) => h.rect(x - r * 0.36, y + r - 3, r * 0.72, r * 0.42, { fill: C.mute, c: C.ink, w: 3, rx: 4 }) + h.circ(x, y, r, { fill: k > 0 ? C[c + 'L'] : C.paper, c: k > 0 ? C[c] : C.mute, w: 5 }) + (z ? pop(x, y, k, String(f(n)), z) : '');
      const spot = n => n < 6 ? [55 + n * 106, 106] : [108 + (n - 6) * 106, 238];
      const lamps = () => {
        let g = '';
        if (N < 3) {
          const m = N === 1 ? 3 : 10, from = N === 1 ? 0 : 3, d = N === 1 ? 0.24 : 0.105, st = n => (N === 1 ? 0.02 : 0.03) + (n - from) * d, done = [...Array(m).keys()].filter(n => n < from || t >= st(n) + 0.02).length;   // 亮了幾顆
          g += pop(320, 34, 1, 'n^{2}＋n＋11', 44, C.blue);
          for (let n = 0; n < 10; n++) { const [x, y] = spot(n); g += bulb(x, y, 38, n, 'ok', n < from ? 1 : n < m ? on(t, st(n), st(n) + 0.08) : 0, 38) + h.text(x, y + 82, 'n＝' + n, { size: 32 }); }
          if (N === 1 && done) g += pop(200, 364, on(t, st(done - 1) + 0.02, st(done - 1) + 0.1), `${done - 1}^{2}＋${done - 1}＋11＝${f(done - 1)}`, 44) + pop(500, 364, on(t, 0.78, 0.9), '3 個都對', 42, C.ok);
          if (N === 2) { const [x, y] = spot(10), k = on(t, 0.82, 0.9); g += h.pop(x, y, k, bulb(0, 0, 38, 10, 'ok', 0) + pop(0, 0, 1, '?', 44)) + h.text(x, y + 82, 'n＝10', { size: 32, op: k }) + pop(220, 364, 1, `試了 ${done} 個，都是質數`, 38, C.ok) + pop(530, 364, on(t, 0.88, 0.97), '一定嗎？', 42); }
          return g;
        }
        // 反例：10 顆綠燈縮到上面，第 11 顆搬到左邊；121 顆點排成 11 排、每排 11 顆
        const z = E(t, 0.14, 0.34), hot = on(t, 0.01, 0.08), q = h.mix(spot(10), [80, 190], z);
        for (let n = 0; n < 10; n++) { const a = h.mix(spot(n), [40 + n * 37, 32], z); g += bulb(a[0], a[1], h.lerp(38, 13, z), n, 'ok', 1, z > 0 ? 0 : 38); }
        g += bulb(q[0], q[1], h.lerp(38, 62, z), 10, 'no', hot, h.lerp(38, 54, z)) + h.text(q[0], q[1] + h.lerp(82, 126, z), 'n＝10', { size: h.lerp(32, 38, z) });
        for (let i = 0; i < 121; i++) { const r = Math.floor(i / 11), k = on(t, 0.36 + r * 0.025, 0.385 + r * 0.025); if (k) g += h.circ(172 + (i % 11) * 22, 100 + r * 22.5, 8.5 * k, { fill: C.no }); }
        return g + say(32, 0.34, '10 次都對', 36, C.ok, 520) + say(112, 0.64, '121＝11×11', 34, C.no, 524) + say(178, 0.72, '不是質數', 44, C.no, 524) + say(272, 0.82, '1 個反例', 40, C.ink, 524) + say(322, 0.86, '就推翻了', 40, C.ink, 524);
      };

      // ── 四邊形：上面橘、下面藍、對角線紫；中點連成的四邊形綠 ──
      const quad = () => {
        const w1 = N === 5 ? Math.sin(Math.PI * on(t, 0.02, 0.38)) : 0, w2 = N === 5 ? Math.sin(Math.PI * on(t, 0.4, 0.76)) : 0, mv = [[0, 0], [2.4 * w2, 1.6 * w2], [0, 0], [1.6 * w1, 0.4 * w1]];   // 先拉 D、再拉 B，都放回原位
        const [A, B, K, D] = V.map((p, i) => at([p[0] + mv[i][0], p[1] + mv[i][1]])), mid = (p, q) => h.mix(p, q, 0.5), P = mid(A, B), F = mid(B, K), Q = mid(K, D), H = mid(D, A), M = mid(A, K), face = (ps, c, op) => h.poly(ps, { fill: c, op });
        const up = N === 6 ? on(t, 0.3, 0.42) : N === 7 ? 1 : N === 8 ? 0.35 : N === 9 ? 0.35 * (1 - on(t, 0.4, 0.5)) : 0, dn = N === 6 ? on(t, 0.52, 0.64) : N === 7 ? 0.35 : N === 8 ? 1 : N === 9 ? 0.35 * (1 - on(t, 0.4, 0.5)) : 0, all = N === 9 ? on(t, 0.42, 0.52) : 0;
        let g = N === 4 && t < 0.24 ? '' : h.poly([A, B, K, D], { fill: C.paper });
        g += face([A, K, D], C.pri, 0.42 * up) + face([A, B, K], C.blue, 0.36 * dn) + h.poly([P, F, Q, H], { fill: C.okL, op: all });
        [[A, B], [B, K], [K, D], [D, A]].forEach(([p, q], i) => { const k = N > 4 ? 1 : on(t, -0.05 + i * 0.07, 0.03 + i * 0.07); if (k > 0) g += h.seg(p, h.mix(p, q, k), { w: 6 }); });
        // 裡面四條邊，一條一條連
        const lit = i => N < 6 ? 1 : N === 6 ? 0.6 : N === 7 ? (i ? 0.55 : 1) : N === 8 ? (i === 2 || !i ? 1 : 0.55) : 1;
        [[H, Q, C.pri], [Q, F, C.ok], [F, P, C.blue], [P, H, C.ok]].forEach(([p, q, c], i) => { const k = N > 4 ? 1 : on(t, 0.52 + i * 0.09, 0.61 + i * 0.09); if (k > 0) g += h.seg(p, h.mix(p, q, k), { c, w: N > 6 && ((N === 7 && !i) || (N === 8 && i === 2)) ? 11 : 8, op: lit(i) }); });
        if (N > 5) g += h.seg(A, h.mix(A, K, N === 6 ? E(t, 0.02, 0.26) : 1), { c: C.pur, w: 7, op: N === 9 ? 0.55 : 1 });
        // 中點連線複製 2 段，一段一段搬到 AC 旁邊，剛好接滿
        const L = h.dist(A, K), nx = (K[1] - A[1]) / L * 13, ny = -(K[0] - A[0]) / L * 13, ex = (K[0] - A[0]) / L * 7, ey = (K[1] - A[1]) / L * 7;   // 兩頭各留 7，看得出是 2 段
        if (N === 7 || N === 8) { const s = N === 7 ? 1 : -1, [p, q, c] = N === 7 ? [H, Q, C.pri] : [P, F, C.blue]; [A, M].forEach((a, i) => { const k = E(t, 0.26 + i * 0.22, 0.44 + i * 0.22), e = h.mix(p, [a[0] + nx * s, a[1] + ny * s], k); if (k > 0) g += h.seg([e[0] + ex, e[1] + ey], [e[0] + q[0] - p[0] - ex, e[1] + q[1] - p[1] - ey], { c, w: 8 }); }); }
        // 最後：藍色那條平移過去，跟橘色那條疊在一起
        if (N === 9) { const k = E(t, 0.04, 0.3), d = [(H[0] - P[0]) * k, (H[1] - P[1]) * k]; if (k > 0 && t < 0.42) g += h.seg([P[0] + d[0], P[1] + d[1]], [F[0] + d[0], F[1] + d[1]], { c: C.blue, w: 11, dash: k > 0.98 ? '14 16' : '' }); }
        const par = N === 7 ? on(t, 0.06, 0.14) : 1, mark = (p, q, op, k) => h.tick(p, q, 1, { arrow: 1, s: 13, op, at: k });
        if (N > 6) g += mark(H, Q, par, 0.62) + (N < 9 ? mark(A, K, par, 0.4) : '') + (N > 7 ? mark(P, F, N === 8 ? on(t, 0.06, 0.14) : 1, 0.62) : '');
        // 點和名字
        const dot = (p, c, k) => k > 0 ? h.circ(p[0], p[1], 8 * h.back(k), { fill: c, c: C.ink, w: 3 }) : '', nm = (p, s, dx, dy, k, c) => pop(p[0] + dx, p[1] + dy, k, s, 36, c);
        [P, F, Q, H].forEach((p, i) => { const k = N > 4 ? 1 : on(t, 0.3 + i * 0.05, 0.36 + i * 0.05); g += dot(p, C.ok, k); });
        [[A, 'A', -32, 0], [B, 'B', 0, 36], [K, 'C', 32, -8], [D, 'D', 32, -12]].forEach(([p, s, dx, dy], i) => { const k = N > 4 ? 1 : on(t, -0.05 + i * 0.07, 0.01 + i * 0.07); g += dot(p, C.ink, k) + nm(p, s, dx, dy, k); });
        [[D, w1], [B, w2]].forEach(([p, w]) => { g += h.circ(p[0], p[1], 19, { fill: 'none', c: C.ink, w: 5, op: w > 0.02 ? 1 : 0 }); });
        const hg = N > 7 ? 1 : N === 7 ? on(t, 0.02, 0.1) : 0, ef = N > 8 ? 1 : N === 8 ? on(t, 0.02, 0.1) : 0; g += nm(H, 'H', 0, -29, hg, C.pri) + nm(Q, 'G', 30, 0, hg, C.pri) + nm(P, 'E', -30, 0, ef, C.blue) + nm(F, 'F', -4, 34, ef, C.blue);
        if (N === 4) g += say(60, 0.02, '隨便畫') + say(130, 0.34, '四邊的中點', 36, C.ok) + say(200, 0.84, '是什麼形？', 38);
        if (N === 5) { const bar = (y, p, q, c, a) => h.rect(446, y, h.dist(p, q) * 0.68 * on(t, a, a + 0.08), 30, { fill: C[c], c: C.ink, w: 3, rx: 5 }); g += bar(60, H, Q, 'pri', 0.01) + bar(98, P, F, 'blue', 0.01) + say(166, 0.12, '量起來像', 38) + say(300, 0.84, '不是證明', 44, C.no, 530); }
        if (N === 6) g += say(60, 0.04, '對角線', 38, C.pur) + say(112, 0.1, '~{AC}', 42, C.pur) + say(200, 0.34, '上面三角形', 36, C.pri) + say(262, 0.56, '下面三角形', 36, C.blue);
        if (N === 7 || N === 8) { const [a, c] = N === 7 ? ['~{HG}', C.pri] : ['~{EF}', C.blue]; g += say(60, 0.08, [a, '平行', '~{AC}'], 36, c) + say(134, 0.66, '2 段接滿', 38) + say(262, 0.78, [a, '是'], 38, c, 540) + say(312, 0.82, ['~{AC}', '的一半'], 36, c, 540); }
        if (N === 9) g += say(60, 0.28, '平行又等長', 36) + say(150, 0.5, '所以一定是', 36) + say(256, 0.62, '平行', 48, C.ok, 540) + say(312, 0.68, '四邊形', 48, C.ok, 540);
        return g;
      };
      return h.band(0, C.blueL) + (N < 4 ? lamps() : quad());
    },
    prac: [
      { q: '哪一個才算證明了「奇數＋奇數＝偶數」？（m、n 是整數）', calc: { f: 'odd' }, opts: ['3＋5＝8、7＋9＝16，都對', '電腦試了一萬組，都對', '(2m＋1)＋(2n＋1)＝2(m＋n＋1)，是 2 的倍數'], ans: 2,
        why: '2m＋1 和 2n＋1 可以代表每一個奇數，加起來是 2 的倍數，全部都說到了。「3＋5＝8、7＋9＝16」只是舉例；「試了一萬組」還是有沒試到的，都不算證明。' },
      { q: '哪一個數可以推翻「3 的倍數都是 6 的倍數」？', calc: { f: 'counter', a: 3, b: 6 }, opts: ['15', '12', '10'], ans: 0,
        why: '15 是 3 的倍數，可是不是 6 的倍數，這就是反例。12 是 3 的倍數，也是 6 的倍數，沒有推翻；10 不是 3 的倍數，跟這句話沒關係。' },
      { q: '一個四邊形的兩條對角線長 10 和 14。把四邊的中點連成一個四邊形，它的周長是多少？', calc: { f: 'mid', d: [10, 14] }, fields: [{ t: 'num' }], ans: [24],
        why: '每條中點連線是對角線的一半，有兩條 5、兩條 7，5＋7＋5＋7＝24。寫 12 是只加了 5＋7，少算兩條邊；寫 48 是忘了中點連線只有對角線的一半。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DK = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
