/* anim/DK.js — 🎬 DK 推理證明（九上 3-1）：n^2＋n＋11 試 0～9 都是質數，n＝10 是 121＝11×11；四邊形四邊中點連起來，先看、再用對角線說理由。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const f = n => n * n + n + 11, V = [[2, 7], [0, 1], [9, -1], [7.5, 6.2]], U = 37;   // 四邊形 A、B、C、D（y 往上），一格 37 點
  const at = p => [48 + p[0] * U, 48 + (7 - p[1]) * U];
  const S = {
    id: 'DK', title: '證明：試很多次還不夠', icon: '🕵️', H: 400,
    key: { f, V, U },
    v0: { bulbs: 1, n: 0, bad: 0, quad: 0, mk: 0, drag: 0, ac: 0, up: 0, dn: 0, join: 0, p1: 0, p2: 0, p3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0, q9: 0 },   // n：亮了幾顆
    steps: [
      { t: '有人說：把 0、1、2…代入 n^{2}＋n＋11，算出來都是質數。先試 3 個：11、13、17，都對。', v: { n: 3, p1: 1 }, ms: 1800, lin: ['n'] },
      { t: '一路試到 9：23、31、41、53、67、83、101，全部是質數。可以說「一定」了嗎？', v: { n: 10, p1: 0, p2: 1 }, ms: 4000, lin: ['n'] },
      { t: 'n＝10 算出 121＝11×11，不是質數！找到一個反例就推翻了，試 10 次都對，不算證明。', v: { n: 11, bad: 1, p2: 0, p3: 1 }, ms: 2400, lin: ['n'] },
      { t: '再看圖形：隨便畫一個四邊形，找出四邊的中點，再一個一個連起來。', v: { bulbs: 0, p3: 0, quad: 1, mk: 1, q4: 1 }, ms: 2800 },
      { t: '拉動頂點，裡面看起來都是平行四邊形。可是看起來像、量起來像，都還不是證明。', v: { drag: 1, q4: 0, q5: 1 }, ms: 6000, lin: ['drag'] },
      { t: '要找理由：連一條對角線 ~{AC}，把四邊形分成上、下兩個三角形。', v: { ac: 1, q5: 0, q6: 1 }, ms: 1500 },
      { t: '上面的三角形：以前學過，兩邊中點的連線會平行第三邊，長度是一半。所以 ~{HG} 平行 ~{AC}，是它的一半。', v: { up: 1, q6: 0, q7: 1 }, ms: 2600 },
      { t: '下面的三角形，理由一樣：~{EF} 也平行 ~{AC}，也是它的一半。', v: { dn: 1, q7: 0, q8: 1 }, ms: 2600 },
      { t: '~{HG} 和 ~{EF} 平行又等長，所以一定是平行四邊形。每一步都有理由，就不用一個一個試。', v: { join: 1, q8: 0, q9: 1 }, ms: 2800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = x => c1(x * 2 - 1), X = 526;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, fl, c, size) => h.rect(X - 108, y, 216, 54, { fill: fl, c, rx: 10 }) + h.math(X, y + 38, s, { size: size || 26 });
      const row = (x, y, parts, size, fill) => { const w = parts.map(p => h.mathW(p, size) + 7); let l = x - (w.reduce((a, b) => a + b, 0) - 7) / 2; return parts.map((p, i) => { const g = h.math(l, y, p, { size, fill, anchor: 'start' }); l += w[i]; return g; }).join(''); };   // 線段名旁邊留一點空，字才不會黏住
      let s = '';

      // ── 燈泡：亮＝質數，紅＝不是 ──
      const b = on(v.bulbs);
      if (b > 0.01) {
        let g = h.math(320, 38, 'n^{2}＋n＋11', { size: 32 });
        for (let n = 0; n <= 10; n++) {
          const lit = c1(v.n - n), bad = n === 10, x = 70 + (n % 6) * 100, y = n < 6 ? 98 : 218, c = lit > 0.5 ? (bad ? C.no : C.ok) : C.mute;
          g += h.rect(x - 13, y + 32, 26, 12, { fill: C.paper, c, w: 2.5, rx: 3 }) + h.circ(x, y, 35, { fill: C.paper, c, w: 3 }) + h.circ(x, y, 33.5, { fill: bad ? C.noL : C.okL, op: lit });
          g += T(x, y + 10, f(n), 27, { op: on(lit) }) + T(x, y + 68, 'n＝' + n, 22);
        }
        g += h.g(on(v.p1), h.math(320, 344, '2^{2}＋2＋11＝17', { size: 30 }) + T(320, 384, '試 3 個，都是質數', 26, { fill: C.ok }));
        g += h.g(on(v.p2), T(320, 344, `試了 ${Math.min(10, Math.floor(v.n + 1e-6))} 個，都是質數`, 28, { fill: C.ok }) + T(320, 384, '下一個也一定是嗎？', 26));
        if (v.bad > 0.01) { let d = ''; for (let i = 0; i < 121; i++) d += h.circ(290 + (i % 11) * 9, 301 + Math.floor(i / 11) * 9, 3.2, { fill: C.no, op: c1(v.bad * 16 - 4 - Math.floor(i / 11)) }); g += d; }
        g += h.g(on(v.p3), T(150, 338, '121＝11×11', 30, { fill: C.no }) + T(150, 376, '11 個一排，11 排', 24) + T(515, 338, '不是質數', 30, { fill: C.no }) + T(515, 376, '1 個反例就推翻', 24));
        s += h.g(b, g);
      }

      // ── 四邊形 ──
      const q = on(v.quad);
      if (q > 0.01) {
        // 拉動頂點：先拉 D、再拉 B，最後回到原來的樣子
        const w1 = Math.sin(Math.PI * c1(v.drag * 2)), w2 = Math.sin(Math.PI * c1(v.drag * 2 - 1)), mv = [[0, 0], [2.4 * w2, 1.6 * w2], [0, 0], [1.4 * w1, 1 * w1]];
        const [A, B, D0, D] = V.map((p, i) => at([p[0] + mv[i][0], p[1] + mv[i][1]])), Cc = D0, mid = (p, r) => h.mix(p, r, 0.5), E = mid(A, B), F = mid(B, Cc), Gg = mid(Cc, D), H = mid(D, A), M = mid(A, Cc);
        let g = h.g(v.ac, h.poly([A, Cc, D], { fill: C.priL, op: 0.55 + 0.45 * (v.up - v.dn) * (1 - v.dn) }) + h.poly([A, B, Cc], { fill: C.blueL, op: 0.55 + 0.45 * v.dn * (1 - v.join) }));
        g += h.poly([E, F, Gg, H], { fill: C.okL, op: on(v.join) }) + h.poly([A, B, Cc, D], { c: C.ink, w: 3.5 });
        g += h.seg(A, h.mix(A, Cc, v.ac), { c: C.pur, w: 4, op: v.ac });
        // 裡面四條邊一條一條連
        [[H, Gg, C.pri], [Gg, F, C.ok], [F, E, C.blue], [E, H, C.ok]].forEach(([p, r, c], i) => { const k = c1(v.mk * 6 - 1.5 - i); g += h.seg(p, h.mix(p, r, k), { c, w: 5, op: c1(k * 4) }); });
        // 中點連線搬到 AC 上，兩段剛好接滿（上面的放在 AC 上側，下面的放在下側）
        const L = h.dist(A, Cc), nx = (Cc[1] - A[1]) / L * 7, ny = -(Cc[0] - A[0]) / L * 7;
        const copy = (t, p, r, side, c) => [A, M].map((a, i) => { const z = c1(t * 2.2 - i * 1.1), e = [a[0] + nx * side, a[1] + ny * side], n = [p[0] + (e[0] - p[0]) * z, p[1] + (e[1] - p[1]) * z]; return h.seg(n, [n[0] + r[0] - p[0], n[1] + r[1] - p[1]], { c, w: 5, op: c1(z * 8) * (1 - v.join) }); }).join('');
        g += copy(v.up, H, Gg, 1, C.pri) + copy(v.dn, E, F, -1, C.blue);
        // 最後：藍色那條平移過去，跟橘色疊在一起
        if (v.join > 0.01 && v.join < 0.99) { const z = c1(v.join * 1.4), d = [(H[0] - E[0]) * z, (H[1] - E[1]) * z]; g += h.seg([E[0] + d[0], E[1] + d[1]], [F[0] + d[0], F[1] + d[1]], { c: C.blue, w: 7 }); }
        g += h.tick(H, Gg, 1, { arrow: 1, op: on(v.up) }) + h.tick(E, F, 1, { arrow: 1, op: on(v.dn) }) + h.tick(A, Cc, 1, { arrow: 1, c: C.ink, op: on(v.up) * c1(1 - v.join * 2) });
        // 點和名字
        const nm = (p, t, dx, dy, o) => T(p[0] + dx, p[1] + dy + 9, t, 26, o);
        g += h.g(c1(v.mk * 5), [E, F, Gg, H].map(p => h.circ(p[0], p[1], 6)).join('')) + [A, B, Cc, D].map(p => h.circ(p[0], p[1], 5)).join('') + h.circ(D[0], D[1], 13, { fill: 'none', c: C.no, w: 3.5, op: w1 }) + h.circ(B[0], B[1], 13, { fill: 'none', c: C.no, w: 3.5, op: w2 });
        g += nm(A, 'A', 0, -24) + nm(B, 'B', -22, 14) + nm(Cc, 'C', 18, 18) + nm(D, 'D', 20, -16);
        g += h.g(on(v.up), nm(H, 'H', 0, -22) + nm(Gg, 'G', 22, 0)) + h.g(on(v.dn), nm(E, 'E', -20, -4) + nm(F, 'F', -4, 24));
        s += h.g(q, g);
        // 右邊的說明
        const len = (p, r) => (Math.round(h.dist(p, r) / U * 10) / 10).toFixed(1);
        s += h.g(on(v.q4), T(X, 150, '四邊的中點', 26) + T(X, 190, '一個一個連起來', 26) + T(X, 250, '裡面是什麼形？', 26, { fill: C.ok }));
        s += h.g(on(v.q5), T(X, 90, '量量看', 26) + T(X, 134, '橘邊 ' + len(H, Gg), 28, { fill: C.pri }) + T(X, 174, '藍邊 ' + len(E, F), 28, { fill: C.blue }) + T(X, 226, '看起來一樣長', 26) + box(258, '✗ 還不是證明', C.noL, C.no));
        s += h.g(on(v.q6), row(X, 130, ['對角線', '~{AC}'], 28, C.pur) + T(X, 190, '上面 △ACD', 26, { fill: C.pri }) + T(X, 234, '下面 △ABC', 26, { fill: C.blue }));
        s += h.g(on(v.q7), T(X, 90, '△ACD', 26, { fill: C.pri }) + row(X, 142, ['~{HG}', '平行', '~{AC}'], 27) + box(172, '', C.priL, C.pri) + row(X, 210, ['~{HG}', '＝', '~{AC}', '÷2'], 27) + T(X, 272, '2 段接滿 AC', 26));
        s += h.g(on(v.q8), T(X, 90, '△ABC', 26, { fill: C.blue }) + row(X, 142, ['~{EF}', '平行', '~{AC}'], 27) + box(172, '', C.blueL, C.blue) + row(X, 210, ['~{EF}', '＝', '~{AC}', '÷2'], 27) + T(X, 272, '2 段接滿 AC', 26));
        s += h.g(on(v.q9), row(X, 96, ['~{HG}', '和', '~{EF}'], 27) + T(X, 138, '平行又等長', 27) + T(X, 200, '所以一定是', 26) + box(222, '平行四邊形', C.okL, C.ok, 28));
      }
      return s;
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
