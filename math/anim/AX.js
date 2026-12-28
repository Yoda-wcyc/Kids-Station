/* anim/AX.js — 🎬 AX 指數律（七上 2-4）：在 2 的樓梯上走。乘＝往上走、除＝往下走，所以次方是加、減；同一段走好幾次才用乘。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const B = 2, M = 3, N = 2, IDX = [0, 1, 2, 3, 4, 5, 6], NUM = IDX.map(i => Math.pow(B, i)), WR = IDX.map(i => Math.pow(B * B, i)), X0 = 26, FL = 404, F = [2, 5];
  // 樓梯（AS、AT、AX 三段同一份）：越右越高越大，一階寬 W、高 RISE；球停在哪一階就是哪個數
  const W = 84, RISE = 30, BASE = 80;
  const stair = (h, x0, floor) => {
    const top = i => floor - BASE - RISE * i, cx = i => x0 + (i + 0.5) * W, q = (a, c, b, t) => h.mix(h.mix(a, c, t), h.mix(c, b, t), t);
    const leg = (i, j) => { const u = Math.max(i, j); return [[cx(i), top(i) - 18], [(cx(i) + cx(j)) / 2, top(u) - 80], [cx(j), top(j) - 18]]; };
    const P = a => a.map(n => Math.round(n * 10) / 10).join(' ');
    // 字彈出來；彈完就是普通的字。flat＝放大就好、不彈過頭（旁邊還有字的時候）
    const say = (x, y, p, s, size, fill, flat) => { const o = { size, fill }, f = /\^/.test(s) || flat ? h.math : h.text, m = size * 0.35; return p <= 0 ? '' : p >= 1 ? f(x, y, s, o) : flat ? h.g(h.clamp01(p * 3), f(0, m, s, o), `translate(${x.toFixed(1)} ${(y - m).toFixed(1)}) scale(${(0.6 + 0.4 * p).toFixed(3)})`) : h.pop(x, y - m, p, f(0, m, s, o)); };
    return { top, cx, say,
      // 一條算式：[式子, 顏色, 彈出來多少] 一塊一塊接下去
      line: (x, y, size, ps) => ps.map(([s, fill, p = 1]) => { const w = h.mathW(s, size); x += w + 2; return say(x - w / 2 - 2, y, p, s, size, fill, 1); }).join(''),
      // 一階：up 0→1＝從地底升上來；數字太寬就壓窄一點。pow＝'2^{3}'，太寬的寫成 ['10', '−3']（底數、次方分開排）；wide＝往左多寬
      col: (i, num, pow, o = {}) => { const up = o.up == null ? 1 : o.up, e = o.wide || 0, x = cx(i) - e / 2, y = top(i) + (1 - up) * (floor - top(i)), k = Math.min(1, (80 + e) / h.mathW(num, 34)), p = o.pop == null ? 1 : o.pop, c = o.c || h.C.blue, w = Array.isArray(pow) && [h.mathW(pow[0], 32), h.mathW(pow[1], 30)]; return up <= 0 ? '' : h.rect(cx(i) - W / 2 - e, y, W + e, floor - top(i), { fill: o.fill || h.C.paper, c: h.C.ink, w: 3.5 }) + h.g(y < 370 ? 1 : 0, h.math(x, y + 30, num, { size: 34 }), k < 1 && `translate(${(x * (1 - k)).toFixed(2)} 0) scale(${k.toFixed(4)} 1)`) + (y > 326 ? '' : w ? say(x - w[1] / 2 - 1, y + 70, p, pow[0], 32, c, 1) + say(x + w[0] / 2 + 1, y + 57, p, pow[1], 30, c, 1) : say(x, y + 72, p, pow, 42, c, 1)); },
      // t 0→1 跳 n 階，每一階停一下
      hops: (n, t) => { const i = Math.floor(n * t + 1e-9); return Math.min(n, i + Math.min(1, (n * t - i) * 1.35)); },
      // 從第 a 階一階一階跳到 b（可以停在半路），lab(第幾跳)＝弧上的字，或 [字, 彈出來多少]
      walk: (a, b, lab, c, op) => { const d = b > a ? 1 : -1; let g = ''; for (let k = 0; k < Math.abs(b - a) - 0.001; k++) { const i = a + d * k, t = Math.min(1, Math.abs(b - a) - k), [s, m, e] = leg(i, i + d), n = q(s, m, e, t), L = h.dist(m, e), ux = (e[0] - m[0]) / L, uy = (e[1] - m[1]) / L, [w, p] = [].concat(lab(k), 1);
        g += h.path(`M${P(s)}Q${P(h.mix(s, m, t))} ${P(n)}`, { c, w: 5 }) + h.poly([e, [e[0] - ux * 17 - uy * 10, e[1] - uy * 17 + ux * 10], [e[0] - ux * 17 + uy * 10, e[1] - uy * 17 - ux * 10]], { fill: c, op: t > 0.99 ? 1 : 0 }) + say(m[0], m[1] + 27, Math.min(p, h.clamp01(t * 3 - 1.4) * 1.0001), w, 34, c); } return h.g(op, g); },
      ball: (p, c, up = 1) => { const i = Math.floor(p), [a, m, b] = leg(i, i + 1), z = p === i ? a : q(a, m, b, p - i); return up <= 0 ? '' : h.circ(z[0], z[1] + (1 - up) * (floor - top(i)), 15, { fill: c, c: h.C.ink, w: 3.5 }); }
    };
  };
  const S = {
    id: 'AX', title: '指數律：在 2 的樓梯上走幾步', icon: '🪜', H: 400, look: 2,
    key: { b: B, m: M, n: N, num: NUM, wr: WR, f: F, x0: X0, fl: FL, w: W, rise: RISE, base: BASE },
    v0: { p: 0 },
    steps: [
      { t: '樓梯每上一階就乘 2：1、2、4、8、16、32、64。從 1 上幾階，就是 2 的幾次方。', v: { p: 1 }, ms: 4200, lin: ['p'] },
      { t: '2^{3}×2^{2} 怎麼走？乘 2^{3} 是上 3 階，再乘 2^{2} 是再上 2 階。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: '數一數，一共上了 3＋2＝5 階，停在 32。所以 2^{3}×2^{2}＝2^{5}，次方相加。', v: { p: 3 }, ms: 3000, lin: ['p'] },
      { t: '次方相乘就錯了！3×2＝6 階會走到 64，可是 8×4＝32，多走了一階。', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '底數也不能相乘。4^{5} 是每階乘 4 的另一座樓梯，會走到 1024，不是 32。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '(2^{3})^{2} 是「上 3 階」做 2 次，一共 3×2＝6 階，走到 64。這裡次方才相乘。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '除以 2^{2} 就是下 2 階。從 32 走到 8，所以 2^{5}÷2^{2}＝2^{3}，次方相減。', v: { p: 7 }, ms: 3000, lin: ['p'] },
      { t: '(2×5)^{3} 有 3 組 2×5。把 2 排一起、5 排一起，就是 2^{3}×5^{3}＝8×125＝1000。', v: { p: 8 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      // 只有一個變數 p＝演到第幾步：T(n)＝第 n 步演了多少；seg＝那一步裡的一小段；out(n)＝第 n 步一開始就退場
      const C = h.C, c1 = h.clamp01, T = n => c1(v.p - n + 1), seg = (n, a, b) => c1((T(n) - a) / (b - a)), out = n => 1 - seg(n, 0, 0.05), ez = t => t * t * (3 - 2 * t);
      const st = stair(h, X0, FL), { say, line, hops } = st, n = Math.min(8, Math.max(1, Math.ceil(v.p))), x2 = () => '×2';
      let s = h.band(-60, C.purL);

      // ①～⑦ 同一座樓梯：2^{3} 那 3 階永遠是藍的，2^{2} 那 2 階永遠是橘的
      const b1 = hops(6, seg(1, 0.05, 0.95)), b2 = hops(M, seg(2, 0.2, 0.52)) + hops(N, seg(2, 0.6, 0.86)), b4 = 5 + seg(4, 0.25, 0.45), b5 = hops(5, seg(5, 0.24, 0.82)), b6 = hops(M, seg(6, 0.18, 0.44)) + hops(M, seg(6, 0.54, 0.8)), b7 = 5 - hops(N, seg(7, 0.25, 0.62));
      const up2 = Math.max(1 - ez(seg(5, 0, 0.09)), ez(seg(6, 0.05, 0.16))) * (1 - ez(seg(8, 0, 0.09))), up4 = ez(seg(5, 0.05, 0.18)) * (1 - ez(seg(6, 0, 0.08)));
      const cur = [0, b1, b2, 5, b4, b5, b6, b7, 3][n], got = i => cur >= i - 0.01, two = i => got(i) && (i <= M ? C.blueL : C.priL);
      const fill = i => n === 1 ? Math.round(cur) === i && C.priL : n < 4 ? i > 0 && two(i) : n === 4 ? (i > 5 ? got(i) && C.noL : i > 0 && two(i)) : n === 6 ? i > 0 && got(i) && (i > M ? C.purL : C.blueL) : n === 7 && T(7) > 0.1 && (i === 3 ? cur < 3.01 && C.blueL : i > 3 && i < 6 && cur < i + 0.01 && C.priL);
      s += IDX.map(i => st.col(i, String(NUM[i]), `2^{${i}}`, { up: up2 * c1((b1 - i + 1) * 3), pop: n > 1 || !i ? 1 : c1((b1 - i + 0.3) * 3.4), fill: fill(i) })).join('');
      s += IDX.slice(0, 6).map(i => st.col(i, String(WR[i]), `4^{${i}}`, { up: up4, c: C.no, fill: got(i) && T(5) > 0.2 && C.noL })).join('');
      // 弧線：③ 把 ×2 換成數第幾階
      const cnt = k => T(3) > 0.08 + 0.1 * k ? [String(k + 1), seg(3, 0.08 + 0.1 * k, 0.16 + 0.1 * k)] : '×2';
      s += st.walk(0, b1, x2, C.pri, out(2)) + (n < 2 ? '' : h.g(out(5), st.walk(0, Math.min(M, b2), cnt, C.blue) + (b2 > M ? st.walk(M, b2, k => cnt(M + k), C.pri) : '') + (T(4) > 0 ? st.walk(5, b4, () => '6', C.no) : '')));
      s += st.walk(0, b5, () => '×4', C.no, out(6)) + h.g(out(7), st.walk(0, Math.min(M, b6), x2, C.blue) + (b6 > M ? st.walk(M, b6, x2, C.pur) : '')) + st.walk(5, b7, () => '÷2', C.pri, out(8));
      // 球：新的一步先滾回起點
      const B0 = n === 1 ? [b1, C.pri] : n === 2 ? [T(2) < 0.13 ? 6 - 6 * seg(2, 0, 0.13) : b2, T(2) > 0.13 && b2 <= M ? C.blue : C.pri] : n === 3 ? [5, C.pri] : n === 4 ? [b4, b4 > 5 ? C.no : C.pri] : n === 5 ? (up4 > 0 ? [b5, C.no, up4] : [6, C.no, up2]) : n === 6 ? (up4 > 0 && T(6) < 0.05 ? [5, C.no, up4] : [b6, b6 > M ? C.pur : C.blue, up2]) : n === 7 ? [T(7) < 0.1 ? 6 - seg(7, 0, 0.1) : b7, C.pri] : [3, C.pri, up2];
      s += st.ball(...B0);

      // 左上角的算式：一次只留這一步的
      const Z = 50, Y1 = 62, Y2 = 116;
      s += h.g(out(2), say(118, Y1, 1, '每上一階', 42) + say(118, 126, seg(1, 0.03, 0.12), '×2', 60, C.pri));
      s += h.g(out(4), line(36, Y1, Z, [['2^{3}', C.blue, seg(2, 0.045, 0.11)], ['×', 0, seg(2, 0.05, 0.12)], ['2^{2}', C.pri, seg(2, 0.07, 0.15)], ['＝2^{3＋2}', 0, seg(3, 0.7, 0.79)], ['＝2^{5}', 0, seg(3, 0.85, 0.94)]]));
      s += h.g(out(3), say(94, Y2, seg(2, 0.18, 0.26), '上 3 階', 38, C.blue) + say(268, Y2, seg(2, 0.58, 0.66), '再上 2 階', 38, C.pri));
      s += h.g(out(4), line(40, 120, 44, [['3', C.blue], ['＋'], ['2', C.pri], ['＝5 階']].map(([a, c], k) => [a, c, seg(3, 0.57 + k * 0.015, 0.64 + k * 0.015)])));
      s += h.g(out(5), line(36, Y1, Z, [['✗', C.no, seg(4, 0.05, 0.14)], [' '], ['2^{3}', C.blue, seg(4, 0.05, 0.14)], ['×', 0, seg(4, 0.05, 0.14)], ['2^{2}', C.pri, seg(4, 0.05, 0.14)], ['＝2^{3×2}', C.no, seg(4, 0.05, 0.14)]]) + line(40, Y2, 36, [['8×4＝32', 0, seg(4, 0.66, 0.76)], ['，不是 64', C.no, seg(4, 0.76, 0.86)]]) + say(530, 50, seg(4, 0.88, 1), '多一階', 38, C.no));
      s += h.g(out(6), line(36, Y1, Z, [['✗', C.no], [' '], ['2^{3}', C.blue], ['×'], ['2^{2}', C.pri], ['＝4^{5}', C.no]].map(([a, c]) => [a, c, seg(5, 0.05, 0.13)])) + h.g(1 - seg(5, 0.82, 0.86), say(110, Y2, seg(5, 0.16, 0.24), '每階 ×4', 38, C.no)) + line(40, Y2, 36, [['1024', C.no, seg(5, 0.86, 0.93)], ['，不是 32', 0, seg(5, 0.91, 0.99)]]));
      s += h.g(out(7), line(36, Y1, Z, [['(', 0], ['2^{3}', C.blue], [')^{2}', 0]].map(([a, c]) => [a, c, seg(6, 0.045, 0.11)]).concat([['＝2^{3×2}', 0, seg(6, 0.81, 0.88)], ['＝2^{6}', 0, seg(6, 0.9, 0.97)]])) + say(94, Y2, seg(6, 0.17, 0.24), '上 3 階', 38, C.blue) + say(268, Y2, seg(6, 0.52, 0.59), '再上 3 階', 38, C.pur));
      s += h.g(out(8), line(36, Y1, Z, [['2^{5}', 0, seg(7, 0.02, 0.1)], ['÷', 0, seg(7, 0.05, 0.13)], ['2^{2}', C.pri, seg(7, 0.08, 0.16)], ['＝2^{5−2}', 0, seg(7, 0.74, 0.82)], ['＝2^{3}', C.blue, seg(7, 0.86, 0.95)]]) + h.g(1 - seg(7, 0.6, 0.64), say(94, Y2, seg(7, 0.2, 0.28), '下 2 階', 38, C.pri)) + say(126, 120, seg(7, 0.64, 0.72), '32÷4＝8', 44));

      // ⑧ 2×5×2×5×2×5：把 2 一塊一塊換到前面，2 排一起、5 排一起
      if (n === 8) {
        const A = seg(8, 0.24, 0.38), D = seg(8, 0.42, 0.58), m = ez(seg(8, 0.6, 0.68)), y = 152, a = ez(A), d = ez(D);
        const X1 = i => h.lerp(104 + 216 * (i >> 1) + (i % 2 ? 44 : -44), (i < 3 ? 160 : 480) + 88 * (i % 3 - 1), m), at = k => { const i = Math.min(4, Math.floor(k)); return h.lerp(X1(i), X1(i + 1), k - i); };
        const slot = [[0, 1 + a + d], [2 - a, 3 + d], [4 - 2 * d, 5]], dip = [0, 90 * Math.sin(Math.PI * A), 90 * Math.sin(Math.PI * D)], inn = i => seg(8, 0.02 + 0.022 * i, 0.08 + 0.022 * i);
        const box = (x, w, p, f, c, op) => h.g(op, h.pop(x, y, p, h.rect(-w / 2, -50, w, 100, { fill: f, c, w: 4, rx: 16 })));
        s += [0, 1, 2].map(i => box(104 + 216 * i, 172, inn(i * 2), C.paper, C.ink, 1 - seg(8, 0.2, 0.25))).join('') + box(160, 264, seg(8, 0.66, 0.74), C.blueL, C.blue) + box(480, 264, seg(8, 0.66, 0.74), C.priL, C.pri);
        s += h.g(1 - c1(3 * Math.max(Math.sin(Math.PI * A), Math.sin(Math.PI * D))), [0, 1, 2, 3, 4].map(i => say((X1(i) + X1(i + 1)) / 2, y + 12, inn(i + 1), '×', 32)).join(''));   // 換位子的時候 × 先收起來
        slot.forEach((q, i) => [1, 0].forEach(j => { const x = at(q[j]), yy = y + (j ? 0 : dip[i]), p = inn(2 * i + j); if (p > 0) s += h.rect(x - 30, yy - 30, 60, 60, { fill: j ? C.priL : C.blueL, c: j ? C.pri : C.blue, w: 5, rx: 12, op: p }) + say(x, yy + 17, p, String(F[j]), 46, j ? C.pri : C.blue); }));
        s += line(117, 64, 54, [['(', 0], ['2', C.blue], ['×', 0], ['5', C.pri], [')^{3}', 0]].map(([g, c]) => [g, c, seg(8, 0.045, 0.1)]).concat([['＝', 0], ['2^{3}', C.blue], ['×', 0], ['5^{3}', C.pri]].map(([g, c]) => [g, c, seg(8, 0.7, 0.77)])));
        s += say(160, 266, seg(8, 0.78, 0.84), '2^{3}＝8', 50, C.blue) + say(480, 266, seg(8, 0.82, 0.88), '5^{3}＝125', 50, C.pri) + say(320, 356, seg(8, 0.9, 0.98), '8×125＝1000', 60);
      }
      return s;
    },
    prac: [
      { q: '3^{4}×3^{2}＝？', calc: { f: 'mul', a: 3, m: 4, n: 2 }, opts: ['3^{8}', '9^{6}', '3^{6}', '9^{8}'], ans: 2,
        why: '乘 4 次 3，再乘 2 次 3，一共 4＋2＝6 次，是 3^{6}。3^{8} 是把次方相乘；9^{6} 是把底數也相乘；9^{8} 是底數和次方都相乘。' },
      { q: '(5^{2})^{4}＝？', calc: { f: 'pow', a: 5, m: 2, n: 4 }, opts: ['5^{8}', '5^{6}', '5^{16}', '20^{2}'], ans: 0,
        why: '「上 2 階」做 4 次，一共 2×4＝8 階，是 5^{8}。5^{6} 是把 2 和 4 加起來；5^{16} 是算成 2^{4}＝16；20^{2} 是把外面的 4 拿去乘底數。' },
      { q: '7^{8}÷7^{2}＝？', calc: { f: 'div', a: 7, m: 8, n: 2 }, opts: ['7^{4}', '7^{6}', '1^{6}', '7^{10}'], ans: 1,
        why: '上了 8 階再下 2 階，剩 8−2＝6 階，是 7^{6}。7^{4} 是把次方相除；1^{6} 是把底數也相除；7^{10} 是把次方加起來，那是乘法。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AX = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
