/* anim/AS.js — 🎬 AS 次方和負號（七上 1-4）：細胞每次變 2 倍＝在樓梯上一階乘 2，倒著走到 1 就是 0 次方；再看括號有沒有把負號包進去。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const B = 2, E = 3, NUM = [0, 1, 2, 3].map(i => Math.pow(B, i)), M = 3, X0 = 278, FL = 404;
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
    id: 'AS', title: '次方和負號：括號有沒有包進去', icon: '🧊', H: 412,
    key: { b: B, e: E, num: NUM, m: M, x0: X0, fl: FL, w: W, rise: RISE, base: BASE },
    v0: { p: 0 },
    steps: [
      { t: '1 個細胞，每分裂一次就變 2 倍：1、2、4、8。右邊的樓梯，每上一階也是乘 2。', v: { p: 1 }, ms: 3600, lin: ['p'] },
      { t: '從 1 開始，乘了 3 次 2，得到 8。寫成 2^{3}＝8，右上角的 3 叫次方，就是乘了幾次。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '別算成 2×3！2×3＝6 是 3 個 2 加起來，2^{3} 是 3 個 2 乘起來，等於 8。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '倒著走，每下一階就除以 2：8、4、2、1。走回 1，一次都沒乘，所以 2^{0}＝1，不是 0。', v: { p: 4 }, ms: 3800, lin: ['p'] },
      { t: '再看負號。(−3)^{2} 的括號把負號一起包住，整包乘 2 次：(−3)×(−3)＝9。', v: { p: 5 }, ms: 2800, lin: ['p'] },
      { t: '−3^{2} 沒有括號，只有 3 乘 2 次。先算 3×3＝9，最後才加負號，是 −9。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '框起來的才是被乘的數。負號在框裡是 9，在框外是 −9，差很多！', v: { p: 7 }, ms: 2600, lin: ['p'] },
      { t: '(−2)^{3} 包了 3 個負號。前兩個相乘變成 4，再乘一個 −2，答案是 −8。', v: { p: 8 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      // 只有一個變數 p＝演到第幾步：T(n)＝第 n 步演了多少；seg＝那一步裡的一小段；on(a, b)＝第 a～b 步才出現
      const C = h.C, c1 = h.clamp01, T = n => c1(v.p - n + 1), seg = (n, a, b) => c1((T(n) - a) / (b - a)), on = (a, b) => c1(T(a) * 6 - (a > 1 ? 1 : 0)) * c1(1 - T(b + 1) * 6);
      const X = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), Q = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 30 }, o));
      const st = stair(h, X0, FL);
      // 細胞：n＝分裂了幾次（可以停在半路），每一顆從上一代的位置分開
      const spot = (L, j) => { const b = i => (j >> (L - i)) & 1 ? 1 : -1; return [L > 0 ? b(1) * 50 + (L > 2 ? b(3) * 25 : 0) : 0, L > 1 ? b(2) * 26 : 0]; };
      const cells = (x, y, n) => { const L = Math.ceil(n - 1e-9), f = 1 - (L - n); let g = ''; for (let j = 0; j < Math.pow(2, L); j++) { const a = L ? h.mix(spot(L - 1, j >> 1), spot(L, j), f) : [0, 0]; g += h.circ(x + a[0], y + a[1], 21, { fill: C.okL, c: C.ok, w: 3 }) + h.circ(x + a[0], y + a[1], 6, { fill: C.ok }); } return g; };
      // 一包：框起來的數
      const blk = (x, y, s, k, op, w) => h.g(op, h.rect(x - (w || 100) / 2, y - 30, w || 100, 60, { fill: C[k + 'L'], c: C[k], w: 3, rx: 10 }) + Q(x, y + 12, s, 34));
      let s = '', g, o;

      // ①②④ 樓梯和細胞
      o = Math.max(on(1, 2), on(4, 4));
      if (o > 0) {
        const back = T(4) > 0, c = back ? E - E * seg(4, 0.3, 0.88) : E * seg(1, 0.1, 0.92);
        g = NUM.map((n, i) => st.col(i, String(n), `${B}^{${i}}`, { op: back ? 1 : c1((c - i + 1) * 3), fill: Math.round(c) === i ? C.priL : 0, pop: i ? (back ? 1 : seg(2, 0.7, 0.8)) : seg(4, 0.9, 0.97) })).join('');
        g += st.walk(back ? E : 0, c, () => back ? '÷2' : '×2', back ? C.blue : C.pri) + st.ball(c, back ? C.blue : C.pri);
        g += h.rect(24, 188, 226, 216, { fill: C.paper, c: C.mute, w: 3, rx: 60 }) + cells(137, 296, c) + X(137, 174, `${Math.pow(2, Math.floor(c + 1e-6))} 個細胞`);
        g += X(320, 70, '每分裂一次，變 2 倍', 32, { op: on(1, 1) });
        // ×2 從樓梯飛上去排成一條算式
        const sl = [118, 184, 250];
        g += h.g(on(2, 2), Q(60, 60, '1', 36) + sl.map((x, k) => { const t = seg(2, 0.12 + 0.16 * k, 0.32 + 0.16 * k), a = h.mix([st.cx(k) + W / 2, st.top(k + 1) - 50], [x, 60], t); return Q(a[0], a[1], '×2', 36, { fill: C.pri, op: c1(t * 4 - 1) }); }).join('') + Q(322, 60, '＝8', 36, { op: seg(2, 0.68, 0.76) }) + h.g(seg(2, 0.82, 0.95), h.rect(40, 84, 330, 62, { fill: C.priL, c: C.pri, w: 3, rx: 12 }) + Q(205, 129, '2^{3}＝8　乘了 3 次', 32)));
        g += h.g(back ? 1 : 0, NUM.map((n, i) => h.g(c1((i - c) * 6 + 1), Q(60 + 90 * (E - i), 60, String(n), 36) + (i < E ? h.arrow([60 + 90 * (E - i) - 60, 48], [60 + 90 * (E - i) - 26, 48], { c: C.blue }) : ''))).join('') + h.g(seg(4, 0.9, 1), h.rect(40, 84, 330, 62, { fill: C.blueL, c: C.blue, w: 3, rx: 12 }) + Q(205, 129, '2^{0}＝1　不是 0', 32)));
        s += h.g(o, g);
      }

      // ③ 加 3 次和乘 3 次
      o = on(3, 3);
      if (o > 0) {
        const n = 3 * seg(3, 0.3, 0.9), tx = seg(3, 0.88, 0.98);
        g = h.rect(24, 16, 284, 380, { fill: C.noL, c: C.no, w: 3, rx: 14 }) + h.rect(332, 16, 284, 380, { fill: C.paper, c: C.ok, w: 3, rx: 14 });
        g += Q(166, 66, '✗ 2×3', 36, { fill: C.no }) + Q(474, 66, '✓ 2^{3}', 36, { fill: C.ok });
        [0, 1, 2].forEach(i => { const t = c1(n - i), y = 122 + 62 * i; g += h.g(c1(t * 2), [0, 1].map(j => h.circ(96 + 50 * j - 40 * (1 - t), y, 21, { fill: C.paper, c: C.no, w: 3 }) + h.circ(96 + 50 * j - 40 * (1 - t), y, 6, { fill: C.no })).join('')) + X(236, y + 10, (i ? '再加 2' : '先放 2'), 26, { op: c1(t * 3 - 2) }); });
        g += cells(474, 184, n);
        g += h.g(tx, X(166, 318, '3 個 2 加起來') + Q(166, 366, '2＋2＋2＝6', 32) + X(474, 318, '3 個 2 乘起來') + Q(474, 366, '2×2×2＝8', 32));
        s += h.g(o, g);
      }

      // ⑤⑥ 一包一包拿下來乘
      const row = (n, y, k, pre, inn, xs, w, eq, note) => {   // pre＝留在框外的負號
        const z = 46, x = 56 + (pre ? h.mathW(pre, z) + 10 : 0), bw = h.mathW(inn, z), t = i => seg(n, 0.3 + 0.16 * i, 0.5 + 0.16 * i), fr = [x + bw / 2, y + 44], m = seg(n, 0.72, 0.84);
        return h.rect(24, y, 592, 188, { fill: C.paper, c: C[k], w: 3, rx: 14 }) + (pre ? Q(56, y + 60, pre, z, { anchor: 'start', fill: C.no }) : '') + h.rect(x - 6, y + 14, bw + 12, 60, { fill: C[k + 'L'], c: C[k], w: 3, rx: 10, op: seg(n, 0.16, 0.28) }) + Q(x, y + 60, inn, z, { anchor: 'start' }) + Q(x + bw + 6, y + 60, `^{${B}}`, z, { anchor: 'start' }) + X(410, y + 54, note, 27, { fill: C[k] })
          + xs.map((q, i) => { const a = h.mix(fr, [q, y + 134], t(i)); return blk(a[0], a[1], inn, k, c1(t(i) * 3 - 1), w); }).join('') + Q((xs[0] + xs[1]) / 2, y + 146, '×', 34, { op: seg(n, 0.66, 0.72) })
          + (pre ? Q(xs[0] - w / 2 - 26, h.lerp(y + 60, y + 148, m), pre, 40, { fill: C.no, op: c1(m * 3 - 1) }) : '') + Q(xs[1] + w / 2 + 24, y + 148, eq, 40, { anchor: 'start', op: seg(n, 0.86, 0.96) });
      };
      s += h.g(on(5, 6), row(5, 14 + 98 * c1(1 - T(6) * 6), 'pri', '', '(−3)', [130, 290], 112, '＝9', '負號在括號裡，一起乘'));
      s += h.g(on(6, 6), row(6, 212, 'blue', '−', '3', [146, 290], 76, '＝−9', '只有 3 被乘，負號最後加'));

      // ⑦ 並排，再放到數線上
      o = on(7, 7);
      if (o > 0) {
        const L = h.axis(50, 590, 324, -10, 10), t = seg(7, 0.45, 0.9), f = seg(7, 0.2, 0.4), z = 50;
        const card = (x, k, pre, inn, r) => { const w1 = pre ? h.mathW(pre, z) + 8 : 0, w2 = h.mathW(inn, z), x0 = x - (w1 + w2 + 30) / 2; return h.rect(x - 142, 14, 284, 190, { fill: C.paper, c: C.mute, w: 2.5, rx: 14 }) + (pre ? Q(x0, 84, pre, z, { anchor: 'start', fill: C.no }) : '') + h.rect(x0 + w1 - 7, 34, w2 + 14, 66, { fill: C[k + 'L'], c: C[k], w: 4, rx: 10, op: f }) + Q(x0 + w1, 84, inn, z, { anchor: 'start' }) + Q(x0 + w1 + w2 + 7, 84, `^{${B}}`, z, { anchor: 'start' }) + X(x, 138, pre ? '負號在框外' : '負號在框裡', 26) + Q(x, 184, r, 36, { fill: C[k] }); };
        g = card(166, 'blue', '−', '3', '＝−9') + card(474, 'pri', '', '(−3)', '＝9') + L.draw({ lab: 3 });
        g += h.seg([L.x(0), 324], [L.x(-9 * t), 324], { c: C.blue, w: 8, op: t }) + h.seg([L.x(0), 324], [L.x(9 * t), 324], { c: C.pri, w: 8, op: t }) + L.dot(-9 * t, t > 0.6 ? '−3^{2}' : '', { c: C.blue, op: c1(t * 5) }) + L.dot(9 * t, t > 0.6 ? '(−3)^{2}' : '', { op: c1(t * 5) });
        s += h.g(o, g);
      }

      // ⑧ 三個負號
      o = on(8, 8);
      if (o > 0) {
        const xs = [180, 320, 460], a = seg(8, 0.5, 0.62), b = seg(8, 0.74, 0.86), n = xs.map((_, i) => seg(8, 0.18 + 0.1 * i, 0.32 + 0.1 * i));
        g = Q(320, 52, '(−2)^{3}', 42) + xs.map((x, i) => blk(h.lerp(320, x, n[i]), h.lerp(44, 110, n[i]), '(−2)', 'pri', c1(n[i] * 4 - 2))).join('') + [250, 390].map(x => Q(x, 122, '×', 32, { op: seg(8, 0.46, 0.5) })).join('');
        g += h.g(a, h.path('M180 150V164H320V150M250 164V178', { c: C.ink, w: 3 }) + blk(250, 212, '4', 'ok', 1, 80) + X(106, 222, '負負得正', 26, { fill: C.ok }));
        g += h.g(seg(8, 0.62, 0.72), h.seg([460, 144], [460, 178], { c: C.ink, w: 3 }) + blk(460, 212, '(−2)', 'pri') + Q(355, 224, '×', 32));
        g += h.g(b, h.path('M250 246V262H460V246M355 262V278', { c: C.ink, w: 3 }) + blk(355, 312, '−8', 'no', 1, 100) + X(320, 384, '3 個負號：兩個變正，還剩 1 個', 28));
        s += h.g(o, g);
      }
      return s;
    },
    prac: [
      { q: '−2^{4}＝？', calc: { f: 'negpow', a: 2, n: 4 }, opts: ['16', '−8', '−16', '8'], ans: 2,
        why: '沒有括號，只有 2 乘 4 次：2×2×2×2＝16，最後加負號，是 −16。16 是把負號也包進去乘；−8 是把 2^{4} 算成 2×4；8 是算成 2×4，又漏了負號。' },
      { q: '5^{0}＋3^{2}＝？', calc: { f: 'zero', a: 5, b: 3, n: 2 }, opts: ['9', '10', '7', '14'], ans: 1,
        why: '5^{0}＝1，3^{2}＝3×3＝9，合起來是 10。9 是把 5^{0} 當成 0；7 是把 3^{2} 算成 3×2＝6；14 是把 5^{0} 當成 5。' },
      { q: '(−7)^{2}−4^{2}＝？', calc: { f: 'mix', a: 7, m: 2, b: 4, n: 2 }, fields: [{ t: 'num', neg: 1 }], ans: [33],
        why: '(−7)^{2} 有 2 個負號，相乘變正，是 49。4^{2}＝16，前面是減，所以 49−16＝33。寫 −65 是漏看括號，把 (−7)^{2} 當成 −7^{2}；寫 65 是把 −4^{2} 當成 (−4)^{2}，變成加 16；寫 −22 是把次方當乘法，算成 −14−8。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AS = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
