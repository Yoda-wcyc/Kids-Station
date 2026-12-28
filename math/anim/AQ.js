/* anim/AQ.js — 🎬 AQ 減負數（七上 1-2）：正片＝有 1 元、負片＝欠 1 元；2−(−3) 沒有負片可以拿，先放進 3 對一正一負，再拿走 3 張負片，剩 5；不是 2−3＝−1；−2−4＝−6。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：上面是正負片，下面的白板數線用紫點報這堆現在值多少：放進一對不動，拿走負片往右跳。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const ADD = [5, 3], SUB = [2, 3], NEG = [2, 4];   // 5＋(−3)、2−(−3)、−2−4
  const R = 32, X = i => 136 + i * 92, Y1 = 46, Y2 = 118, LY = 242;   // 片子的半徑、第 i 欄、正片那排、負片那排、數線
  const S = {
    id: 'AQ', title: '減負數：拿走欠債反而變多', icon: '🔴', H: 370, look: 2,
    key: { add: ADD, sub: SUB, neg: NEG, r: R },
    v0: { p: 0 },                                   // p＝演到第幾步；一步裡面的先後在 draw 裡用 t(從, 到) 排
    steps: [
      { t: '藍色正片是有 1 元，紅色負片是欠 1 元。一正一負碰在一起，剛好抵消成 0。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '5＋(−3)：5 張正片、3 張負片。抵消 3 對，剩下 2 張正片，所以是 2。', v: { p: 2 }, ms: 4600, lin: ['p'] },
      { t: '換成 2−(−3)，要拿走 3 張負片。可是現在只有 2 張正片，沒有負片可以拿！', v: { p: 3 }, ms: 2200, lin: ['p'] },
      { t: '那就放進 3 對「一正一負」。每一對都是 0，所以整堆還是 2。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '現在有負片了。拿走 3 張負片，剩下 5 張正片。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '拿走欠的 3 元，跟多了 3 元一樣。減 −3 就是加 3，所以 2−(−3)＝2＋3＝5。', v: { p: 6 }, ms: 3200, lin: ['p'] },
      { t: '錯法：把 2−(−3) 看成 2−3，算出 −1。那是拿走 3 元，不是拿走欠的 3 元。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '−2−4：原本欠 2 元，再花掉 4 元，一共欠 6 元。所以是 −6，不是 2，也不是 −2。', v: { p: 8 }, ms: 4000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, on = (a, b) => h.clamp01((p - a) / (b - a)), t = (a, b) => { const x = on(a, b); return x * x * (3 - 2 * x); };
      const step = (n, g) => p <= n - 1 || p >= n + 0.025 ? '' : h.g(1 - on(n, n + 0.025), g);   // 只有第 n 步看得到的東西
      const say = (x, y, k, s, z, fill) => h.pop(x, y, k, h.text(0, 0, s, { size: z, fill }));
      const row = (cx, y, z, ps) => { let x = cx - ps.reduce((n, q) => n + h.mathW(q[0], z) + 8, -8) / 2; return ps.map(([q, c, k = 1]) => { const w = h.mathW(q, z), g = h.pop(x + w / 2, y, k, h.math(0, 0, q, { size: z, fill: c })); x += w + 8; return g; }).join(''); };   // 一行算式，每一塊自己的顏色、自己彈出來
      const chip = (x, y, neg, k, r = R, op) => k > 0 ? h.g(op, h.circ(x, y, r * h.back(k), { fill: neg ? C.noL : C.blueL, c: neg ? C.no : C.blue, w: 5 }) + h.text(x, y + 12 * k, neg ? '−1' : '1', { size: (r < R ? 32 : 36) * k, fill: neg ? C.no : C.blue })) : '';
      const hole = (x, y, neg, op, r = R) => h.path(`M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`, { c: neg ? C.no : C.blue, w: 4, dash: '8 8', op });   // 空位：片子被拿走，或根本沒有
      const pair = (x, op) => h.rect(x - 41, Y1 - 39, 82, Y2 - Y1 + 78, { c: C.ink, w: 4, dash: '9 8', rx: 41, op });
      const eq = (n, ps) => step(n, row(320, 356, 54, ps.map(([q, a, c]) => [q, c, on(n - 1 + a, n - 1 + a + 0.1)])));

      // 數線（跟 AP、AR 同一塊白板）：紫點＝這一堆現在值多少
      const LX = i => 320 + 40 * i, hops = (a, w, c) => { const d = Math.sign(w - a), n = Math.abs(w - a); let g = ''; for (let i = 0; i < n - 1e-6; i++) { const k = Math.min(1, n - i), x0 = LX(a + d * i), x1 = LX(a + d * (i + k)); g += h.path(`M${x0.toFixed(1)} ${LY - 14}Q${((x0 + x1) / 2).toFixed(1)} ${(LY - 14 - 34 * k).toFixed(1)} ${x1.toFixed(1)} ${LY - 14}`, { c, w: 5 }); } return g; };
      const dot = (w, c) => { const e = Math.abs(w) % 1; return h.circ(LX(w), LY - 68 * e * (1 - e), 13, { fill: c || C.pur, c: C.ink, w: 3 }); };
      const now = {}, mark = (n, i, c, k) => { if (k > 0 && p > n - 1 && p <= n) now[i] = [c, k]; return ''; };   // 第 n 步框住數線上的這個數；最後和刻度一起畫
      
      let s = h.band(-60, C.okL) + h.rect(10, LY - 26, 620, 84, { fill: C.paper, c: C.ink, w: 4, rx: 14 }) + h.arrow([LX(-7) - 16, LY], [LX(7) + 24, LY], { w: 5, s: 18 });
      for (let i = -7; i <= 7; i++) s += h.line(LX(i), LY - (i ? 10 : 16), LX(i), LY + (i ? 10 : 16), { w: i ? 3 : 6 });

      // ① 一正一負＝0
      if (p < 1.08) {
        const k = t(0.3, 0.62), w = p < 0.45 ? on(0.12, 0.26) : 1 - on(0.62, 0.74);
        s += step(1, h.rect(236, 34, 168, 84, { c: C.ink, w: 4, dash: '9 8', rx: 42, op: on(0.6, 0.68) }) + chip(h.lerp(130, 283, k), 76, 0, on(0, 0.06) || 0.01) + chip(h.lerp(510, 357, k), 76, 1, on(0.08, 0.16))
          + h.text(130, 172, '有 1 元', { size: 40, fill: C.blue }) + say(510, 172, on(0.1, 0.18), '欠 1 元', 40, C.no) + say(320, 172, on(0.7, 0.82), '抵消成 0', 40) + hops(0, w, w < 1 && p > 0.6 ? C.no : C.blue) + dot(w) + mark(1, 0, C.pur, on(0.76, 0.86)));
      }
      s += eq(1, [['1', 0.03, C.blue], ['＋(−1)', 0.12, C.no], ['＝0', 0.82, C.pur]]);

      // ② 5＋(−3)：每來一張負片，值就往左 1 格；最後 3 對抵消，值沒有變
      const D = ADD[0] - ADD[1];
      if (p > 1) {
        let g = '';
        for (let i = 0; i < ADD[0]; i++) {
          const j = i - D, a = on(1.03 + 0.02 * i, 1.07 + 0.02 * i), gone = j < 0 ? 0 : t(1.6 + 0.09 * j, 1.68 + 0.09 * j), z = h.g(1 - gone, chip(X(i), Y1, 0, a) + (j < 0 ? '' : chip(X(i), Y2, 1, on(1.17 + 0.05 * j, 1.22 + 0.05 * j)) + pair(X(i), on(1.4 + 0.05 * j, 1.44 + 0.05 * j))));
          if (j >= 0) g += p < 2 ? z : ''; else if (p < 6.08) g += h.g(1 - on(6, 6.025), chip(X(i), Y1 - 16 * Math.sin(Math.PI * on(5.08, 5.24)), 0, a));   // 原本的 2 張一直都在
        }
        s += g;
        const w = p < 1.17 ? 5 * on(1.03, 1.15) : 5 - 3 * on(1.18, 1.32);
        s += step(2, (p < 1.17 ? hops(0, w, C.blue) : hops(5, w, C.no)) + dot(w) + mark(2, D, C.pur, on(1.86, 1.96)));
      }
      s += eq(2, [['5', 0.03, C.blue], ['＋(−3)', 0.16, C.no], ['＝2', 0.86, C.pur]]);

      // ③ 沒有負片可以拿
      const need = [0, 1, 2].map(j => h.pop(X(D + j), Y2, on(2.1 + 0.08 * j, 2.2 + 0.08 * j), hole(0, 0, 1, 1) + h.text(0, 13, '？', { size: 36, fill: C.no }))).join('');
      s += step(3, need + say(X(3), 62, on(2.5, 2.66), '沒有負片', 48, C.no) + dot(D) + mark(3, D, C.pur, 1)) + eq(3, [['2', 0.03, C.blue], ['−(−3)', 0.06, C.no], ['＝？', 0.6, C.ink]]);

      // ④ 放進 3 對 → ⑤ 一張一張拿走負片，值一格一格往右 → ⑥ 等於多了 3 張
      if (p > 3 && p < 6.08) {
        let g = '';
        for (let j = 0; j < SUB[1]; j++) {
          const i = D + j, a = on(3.1 + 0.2 * j, 3.2 + 0.2 * j), out = t(4.1 + 0.24 * j, 4.26 + 0.24 * j), lift = 16 * Math.sin(Math.PI * on(5.3 + 0.08 * j, 5.46 + 0.08 * j));
          g += chip(X(i), Y1 - lift, 0, a) + hole(X(i), Y2, 1, out * (1 - on(5, 5.06))) + (out < 1 ? chip(X(i), Y2 + 46 * out, 1, a, R, 1 - t(4.18 + 0.24 * j, 4.26 + 0.24 * j)) : '');
          g += h.g(1 - on(4, 4.06), pair(X(i), on(3.18 + 0.2 * j, 3.24 + 0.2 * j)) + say(X(i), 192, on(3.22 + 0.2 * j, 3.3 + 0.2 * j), '0', 40));
        }
        const w = p < 4 ? D : D + [0, 1, 2].reduce((n, j) => n + on(4.12 + 0.24 * j, 4.26 + 0.24 * j), 0);
        g += hops(D, w, C.ok) + dot(w) + mark(4, D, C.pur, 1) + mark(5, p < 4.12 ? D : D + SUB[1], p < 4.12 ? C.pur : C.ok, p < 4.12 ? 1 : on(4.8, 4.88)) + mark(6, D + SUB[1], C.ok, 1);
        g += h.g(on(5.08, 5.16), h.span(X(0) - R, X(D - 1) + R, 88, '原本 2', { down: 1, size: 40, c: C.blue })) + h.g(on(5.3, 5.38), h.span(X(D) - R, X(4) + R, 88, '多了 3', { down: 1, size: 40, c: C.ok })) + say(320, 184, on(5.58, 5.7), '少欠 3 元，就是多 3 元', 38, C.ok);
        s += h.g(1 - on(6, 6.025), g);
      }
      s += eq(4, [['2', 0.03, C.blue], ['＋0', 0.24, C.ink], ['＋0', 0.44, C.ink], ['＋0', 0.64, C.ink], ['＝2', 0.82, C.pur]]) + eq(5, [['2', 0.03, C.blue], ['−(−3)', 0.03, C.no], ['＝5', 0.86, C.ok]]) + eq(6, [['2', 0.03, C.blue], ['−(−3)', 0.03, C.no], ['＝', 0.38, C.ink], ['2', 0.38, C.blue], ['＋3', 0.38, C.ok], ['＝5', 0.76, C.ok]]);

      // ⑦ 同一條數線比一比：左邊拿走錢往左，右邊拿走欠的錢往右
      if (p > 6 && p < 7.08) {
        const xs = (c, i) => c - 108 + i * 54, L = 164, Q = 476, two = h.clamp01(on(6.03, 6.1)), half = (c, k, a, b, x) => h.pop(c, 98, k, h.rect(-148, -90, 296, 192, { fill: C[x + 'L'], c: C[x], w: 4, rx: 14 }) + h.math(0, -46, a, { size: 42, fill: C[x] }) + h.text(0, 82, b, { size: 38, fill: C[x] }));
        const a = 2 - 3 * on(6.24, 6.48), b = 2 + 3 * on(6.62, 6.84); let g = half(L, on(6.03, 6.12), '✗ 2−3', '拿走 3 元', 'no') + half(Q, on(6.5, 6.6), '✓ 2−(−3)', '拿走欠的 3 元', 'blue');
        for (let i = 0; i < SUB[0]; i++) { const k = on(6.24 + 0.08 * i, 6.31 + 0.08 * i); g += hole(xs(L, i + 1), 110, 0, k, 23) + chip(xs(L, i + 1), 110, 0, two, 23, 1 - k) + chip(xs(Q, i), 110, 0, on(6.56, 6.62), 23); }
        g += chip(xs(L, 3), 110, 1, on(6.4, 6.48), 23);
        for (let i = SUB[0]; i < SUB[0] + SUB[1]; i++) g += chip(xs(Q, i), 110, 0, on(6.63 + 0.07 * (i - 2), 6.69 + 0.07 * (i - 2)), 23);
        g += hops(2, a, C.no) + (b > 2 ? hops(2, b, C.ok) : '') + (a < 2 ? dot(a, C.no) : '') + (b > 2 ? dot(b, C.ok) : '') + dot(2) + mark(7, -1, C.no, on(6.5, 6.58)) + mark(7, 5, C.ok, on(6.84, 6.92));
        s += step(7, g + say(L, 358, on(6.48, 6.58), '−1', 56, C.no) + say(Q, 358, on(6.86, 6.96), '5', 56, C.ok));
      }
      // ⑧ −2−4：全部都是負片，每欠 1 元就再往左 1 格
      if (p > 7) {
        const xx = i => 100 + i * 88, w = p < 7.3 ? -2 * on(7.08, 7.24) : -2 - 4 * on(7.36, 7.76); let g = '';
        for (let i = 0; i < NEG[0] + NEG[1]; i++) { const b = i < NEG[0] ? 7.03 + 0.08 * i : 7.36 + 0.1 * (i - NEG[0]); g += chip(xx(i), 56, 1, on(b, b + 0.08)); }
        s += g + h.g(on(7.24, 7.32), h.span(xx(0) - R, xx(1) + R, 104, '原本欠 2', { down: 1, size: 38, c: C.no })) + h.g(on(7.76, 7.82), h.span(xx(2) - R, xx(5) + R, 104, '再欠 4', { down: 1, size: 38, c: C.no })) + hops(0, w, C.no) + dot(w) + mark(8, -6, C.no, on(7.8, 7.9));
      }
      for (let i = -7; i <= 7; i++) {
        const [c, k] = now[i] || [C.ink, 0];
        if (k) s += h.pop(LX(i), LY + 35, k, h.rect(i < 0 ? -24 : -18, -19, i < 0 ? 48 : 36, 38, { c, w: 4, rx: 9 }));
        if (k || (i % 2 === 0 && !(i === -2 && now[-1]))) s += h.text(LX(i), LY + 46, h.n(i), { size: 32, fill: c });   // 框 −1 的時候，旁邊的 −2 先讓位
      }
      return s + eq(8, [['−2', 0.22, C.no], ['−4', 0.34, C.no], ['＝−6', 0.86, C.no]]);
    },
    prac: [
      { q: '(−4)−(−7)＝？', calc: { f: 'sub', a: -4, b: -7 }, opts: ['−11', '3', '−3'], ans: 1,
        why: '減 −7 就是加 7：−4＋7＝3。−11 是把它看成 −4−7，沒有變成加；−3 是知道要抵消，但正負號寫反了，7 張正片比較多，剩下的是正的。' },
      { q: '(−6)−3＝？', calc: { f: 'sub', a: -6, b: 3 }, opts: ['−3', '3', '−9', '9'], ans: 2,
        why: '原本欠 6 元，再花掉 3 元，變成欠 9 元，所以是 −9。−3 是算成 −6＋3；3 是沒看負號，算成 6−3；9 是欠的錢加對了，但忘了寫負號。' },
      { q: '晚上 −5 度，中午 4 度。中午比晚上高幾度？', calc: { f: 'sub', a: 4, b: -5 }, fields: [{ suf: '度', t: 'num', neg: 1 }], ans: [9],
        why: '中午減晚上：4−(−5)＝4＋5＝9 度。寫 −1 是看成 4−5；寫 1 是看成 5−4。從 −5 升到 0 就有 5 度，再升 4 度，一共 9 度。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AQ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
