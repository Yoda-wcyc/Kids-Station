/* anim/AX.js — 🎬 AX 指數律（七上 2-4）：在 2 的樓梯上走。乘＝往上走、除＝往下走，所以次方是加、減；同一段走好幾次才用乘。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const B = 2, M = 3, N = 2, IDX = [0, 1, 2, 3, 4, 5, 6], NUM = IDX.map(i => Math.pow(B, i)), WR = IDX.map(i => Math.pow(B * B, i)), X0 = 26, FL = 404, F = [2, 5];
  // 樓梯（AS、AT、AX 三段同一份）：越右越高越大，一階寬 W、高 RISE；球停在哪一階就是哪個數
  const W = 84, RISE = 30, BASE = 80;
  const stair = (h, x0, floor) => {
    const top = i => floor - BASE - RISE * i, cx = i => x0 + (i + 0.5) * W, q = (a, c, b, t) => h.mix(h.mix(a, c, t), h.mix(c, b, t), t);
    const leg = (i, j) => { const u = Math.max(i, j); return [[cx(i), top(i) - 16], [(cx(i) + cx(j)) / 2, top(u) - 76], [cx(j), top(j) - 16]]; };
    const pos = p => { const i = Math.floor(p), [a, c, b] = leg(i, i + 1); return p === i ? a : q(a, c, b, p - i); };
    const P = a => a.map(n => Math.round(n * 10) / 10).join(' ');
    return { top, cx,
      col: (i, num, pow, o = {}) => h.g(o.op, h.rect(cx(i) - W / 2, top(i), W, floor - top(i), { fill: o.fill || h.C.paper, c: h.C.ink, w: 2.5 }) + h.math(cx(i), top(i) + 29, num, { size: 25, op: o.nop }) + (pow ? h.math(cx(i), top(i) + 68, pow, { size: 26, fill: o.c || h.C.blue, op: o.pop }) : '')),
      // 從第 a 階一階一階跳到 b（可以停在半路），lab(第幾跳)＝弧上的字
      walk: (a, b, lab, c, op) => { const d = b > a ? 1 : -1; let g = ''; for (let k = 0; k < Math.abs(b - a) - 0.001; k++) { const i = a + d * k, t = Math.min(1, Math.abs(b - a) - k), [s, m, e] = leg(i, i + d), n = q(s, m, e, t), L = h.dist(m, e), ux = (e[0] - m[0]) / L, uy = (e[1] - m[1]) / L;
        g += h.path(`M${P(s)}Q${P(h.mix(s, m, t))} ${P(n)}`, { c, w: 4 }) + h.poly([e, [e[0] - ux * 14 - uy * 8, e[1] - uy * 14 + ux * 8], [e[0] - ux * 14 + uy * 8, e[1] - uy * 14 - ux * 8]], { fill: c, op: t > 0.99 ? 1 : 0 }) + h.math(m[0], m[1] + 25, lab(k), { size: 25, fill: c, op: h.clamp01(t * 4 - 3) }); } return h.g(op, g); },
      ball: (p, c, op) => { const a = pos(p); return h.circ(a[0], a[1], 12, { fill: c, c: h.C.paper, w: 3, op }); }
    };
  };
  const S = {
    id: 'AX', title: '指數律：在 2 的樓梯上走幾步', icon: '🪜', H: 412,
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
      // 只有一個變數 p＝演到第幾步：T(n)＝第 n 步演了多少；seg＝那一步裡的一小段；on(a, b)＝第 a～b 步才出現
      const C = h.C, c1 = h.clamp01, T = n => c1(v.p - n + 1), seg = (n, a, b) => c1((T(n) - a) / (b - a)), on = (a, b) => c1(T(a) * 6 - (a > 1 ? 1 : 0)) * c1(1 - T(b + 1) * 6);
      const X = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), Q = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 30 }, o));
      let s = '', g, o;

      // ①～⑦ 都在同一座樓梯上
      o = on(1, 7);
      if (o > 0) {
        const st = stair(h, X0, FL), four = on(5, 5), two = c1(1 - T(5) * 6) + c1(T(6) * 6 - 1), x2 = () => '×2';
        // 現在這一步球在哪
        const b1 = 6 * seg(1, 0.05, 0.95), b2 = M * seg(2, 0.25, 0.58) + N * seg(2, 0.64, 0.92), b5 = 5 * seg(5, 0.35, 0.9), b6 = M * seg(6, 0.25, 0.55) + M * seg(6, 0.62, 0.92), b7 = 5 - N * seg(7, 0.35, 0.85), b4 = 5 + seg(4, 0.35, 0.7);
        const n = Math.min(7, Math.max(1, Math.ceil(v.p))), cur = [0, b1, b2, 5, b4, b5, b6, b7][n];
        g = IDX.map(i => st.col(i, String(NUM[i]), `2^{${i}}`, { op: c1((b1 - i + 1) * 3) * (i > 5 ? two : 1), c: n === 7 && Math.abs(cur - i) < 0.3 ? C.ok : C.blue, nop: two, pop: two, fill: Math.abs(cur - i) < 0.3 ? (n === 5 || (n === 4 && i === 6) ? C.noL : n === 7 ? C.okL : C.priL) : 0 })).join('');
        g += h.g(four, IDX.map(i => st.col(i, String(WR[i]), `4^{${i}}`, { op: i < 6 ? 1 : 0, c: C.no, fill: Math.abs(cur - i) < 0.3 ? C.noL : 0 })).join(''));
        // ① 一路走上去
        g += h.g(on(1, 1), st.walk(0, b1, x2, C.pri) + st.ball(b1, C.pri) + X(160, 66, '每上一階', 32) + Q(160, 112, '×2', 38, { fill: C.pri }));
        // ②③④ 先上 3 階、再上 2 階；③ 把 ×2 換成數第幾階
        const cnt = k => T(3) > 0.16 + 0.13 * k ? String(k + 1) : '×2', done = seg(3, 0.86, 0.96);
        g += h.g(on(2, 4), st.walk(0, Math.min(M, b2), cnt, C.blue) + (b2 > M ? st.walk(M, b2, k => cnt(M + k), C.pri) : '') + (T(4) > 0 ? st.walk(5, b4, () => '6', C.no) : '') + st.ball(T(4) > 0 ? b4 : b2, T(4) > 0 && b4 > 5 ? C.no : C.pri));
        g += h.g(on(2, 2), Q(100, 56, '2^{3}', 40, { fill: C.blue }) + Q(190, 56, '×', 34) + Q(280, 56, '2^{2}', 40, { fill: C.pri }) + X(100, 100, '上 3 階', 28, { fill: C.blue, op: seg(2, 0.25, 0.35) }) + X(280, 100, '再上 2 階', 28, { fill: C.pri, op: seg(2, 0.64, 0.72) }));
        g += h.g(on(3, 3), Q(40, 56, '2^{3}×2^{2}＝2^{3＋2}＝2^{5}', 36, { anchor: 'start' }) + X(40, 104, '一共上 5 階，到 32', 28, { anchor: 'start', op: done }));
        g += h.g(on(4, 4), Q(40, 56, '✗ 2^{3}×2^{2}＝2^{3×2}＝2^{6}', 36, { anchor: 'start', fill: C.no }) + h.g(seg(4, 0.76, 0.86), X(40, 104, '檢查：8×4＝32，不是 64', 28, { anchor: 'start' })));
        // ⑤ 換成每階 ×4 的樓梯
        g += h.g(four, st.walk(0, b5, () => '×4', C.no) + st.ball(b5, C.no) + Q(40, 56, '✗ 2^{3}×2^{2}＝4^{5}', 36, { anchor: 'start', fill: C.no }) + X(40, 104, '每階 ×4，樓梯換掉了', 28, { anchor: 'start' }));
        // ⑥ 上 3 階，做 2 次
        g += h.g(on(6, 6), st.walk(0, Math.min(M, b6), x2, C.blue) + (b6 > M ? st.walk(M, b6, x2, C.pur) : '') + st.ball(b6, b6 > M ? C.pur : C.blue) + Q(40, 56, '(2^{3})^{2}＝2^{3×2}＝2^{6}', 36, { anchor: 'start' }) + X(40, 104, '上 3 階', 28, { anchor: 'start', fill: C.blue, op: seg(6, 0.25, 0.35) }) + X(150, 104, '再上 3 階', 28, { anchor: 'start', fill: C.pur, op: seg(6, 0.62, 0.7) }));
        // ⑦ 除＝往下
        g += h.g(on(7, 7), st.walk(5, b7, () => '÷2', C.ok) + st.ball(b7, C.ok) + Q(40, 56, '2^{5}÷2^{2}＝2^{5−2}＝2^{3}', 36, { anchor: 'start' }) + Q(40, 104, '下 2 階：32÷4＝8', 28, { anchor: 'start', op: seg(7, 0.86, 0.95) }));
        s += h.g(o, g);
      }

      // ⑧ 3 組 2×5 重新排
      o = on(8, 8);
      if (o > 0) {
        const GX = [130, 320, 510], tile = (x, y, d, k) => h.rect(x - 28, y - 28, 56, 56, { fill: C[k + 'L'], c: C[k], w: 3, rx: 10 }) + Q(x, y + 13, String(d), 36), r1 = seg(8, 0.6, 0.66), r2 = seg(8, 0.7, 0.8), r3 = seg(8, 0.86, 0.95);
        g = Q(320, 48, '(2×5)^{3}', 40) + GX.map(x => h.rect(x - 77, 72, 154, 82, { c: C.mute, w: 2.5, rx: 12, dash: '7 6' })).join('') + [225, 415].map(x => Q(x, 123, '×', 26)).join('');
        F.forEach((d, a) => GX.forEach((x, i) => { const t0 = 0.2 + 0.18 * a + 0.05 * i, t = seg(8, t0, t0 + 0.1), p = h.mix([x + (a ? 44 : -44), 113], [(a ? 410 : 62) + 84 * i, 214], t); g += tile(p[0], p[1], d, a ? 'pri' : 'blue') + (i ? Q((a ? 410 : 62) + 84 * i - 42, 224, '×', 24, { op: r1 }) : ''); }));
        g += GX.map(x => Q(x, 124, '×', 30, { op: c1(3.6 - T(8) * 18) }) + Q(x, 124, F.join('×'), 30, { op: r1, fill: C.mute })).join('');
        g += Q(320, 226, '×', 34, { op: r1 }) + h.g(r2, h.span(34, 258, 254, '', { down: 1, c: C.blue }) + h.span(382, 606, 254, '', { down: 1, c: C.pri }) + Q(146, 300, '2^{3}＝8', 34, { fill: C.blue }) + Q(494, 300, '5^{3}＝125', 34, { fill: C.pri }));
        g += h.g(r3, h.rect(90, 328, 460, 66, { fill: C.okL, c: C.ok, w: 3, rx: 12 }) + Q(320, 373, '8×125＝1000＝10^{3}', 36));
        s += h.g(o, g);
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
