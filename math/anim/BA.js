/* anim/BA.js — 🎬 BA 分糖果（七上 3-3）：每人 5 顆多 8、每人 7 顆少 4，糖果是同一堆 → 5x＋8＝7x−4 → x＝6 人、糖果 38 顆；用 8−4 會算成 2 人，兩種算法的糖果對不起來。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一堆糖排成兩條，多的 8 顆、少的 4 顆一顆一顆畫；拿走 5x 就放大來數。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A = 5, MORE = 8, B = 7, LESS = 4, X = 6, ALL = 38, BADX = 2;
  const X0 = 40, U = 560 / (B * X), V = 28, Z = 560 / 12;          // 1 顆糖幾格寬：主圖、最後一步、放大看 2x
  const Y1 = 106, Y2 = 230, HT = 70;
  const S = {
    id: 'BA', title: '分糖果：同一堆糖列兩種算法', icon: '🍬', H: 372, look: 2,
    key: { a: A, more: MORE, b: B, less: LESS, x: X, all: ALL, badx: BADX, bad: [18, 10], x0: X0, u: U, v: V, y1: Y1, y2: Y2 },
    // 一步一個變數（0→1）：k1、k2 兩種分法；eq 一樣長；nx 設 x；sub 拿走 5x；cut 平分 2 份；p5、p7 分給 6 個人；bad 錯法
    v0: { k1: 0, k2: 0, eq: 0, nx: 0, sub: 0, cut: 0, p5: 0, p7: 0, bad: 0 },
    steps: [
      { t: '一堆糖果分給小朋友。每人 5 顆，發完還多 8 顆。', v: { k1: 1 }, ms: 3200, lin: ['k1'] },
      { t: '同一堆糖，改成每人 7 顆，就少 4 顆。最後那一段是空的，沒有糖。', v: { k2: 1 }, ms: 3000, lin: ['k2'] },
      { t: '糖果是同一堆，一顆也沒變。所以兩條有糖的部分一樣長，這就是等號的兩邊。', v: { eq: 1 }, ms: 2200, lin: ['eq'] },
      { t: '不知道有幾人，就設 x 人。第一種是 5x＋8 顆，第二種是 7x−4 顆。', v: { nx: 1 }, ms: 2400, lin: ['nx'] },
      { t: '5x＋8＝7x−4，兩邊都拿走 5x。上面剩 8，下面的 2x 是 8 再加上缺的 4，就是 12。', v: { sub: 1 }, ms: 4800, lin: ['sub'] },
      { t: '2x＝12，平分成 2 份，x＝6。', v: { cut: 1 }, ms: 3000, lin: ['cut'] },
      { t: '等一下，x 是人數！題目問糖果的話，還要再算 5×6＋8＝38 顆。', v: { p5: 1 }, ms: 4400, lin: ['p5'] },
      { t: '用第二種再檢查：7×6−4＝38 顆。兩種算法一樣，對了。', v: { p7: 1 }, ms: 4200, lin: ['p7'] },
      { t: '常見的錯：8−4＝4，4÷2＝2 人。代回去，一種是 18 顆、一種是 10 顆，不是同一堆糖。', v: { bad: 1 }, ms: 4400, lin: ['bad'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const t = on(x, a, b); return t * t * (3 - 2 * t); }, out = (x, e = 0.06) => 1 - on(x, 0, e), L = h.lerp;
      // 一行算式分塊彈出來：[字, 顏色, 進度]；不彈過頭，才不會碰到隔壁的字
      const eq = (x, y, z, ps, op) => { const w = ps.map(p => h.mathW(p[0], z) + 8); let a = x - w.reduce((m, n) => m + n, 0) / 2; return h.g(op, ps.map((p, i) => { a += w[i]; return p[2] > 0 ? h.g(1, h.math(0, z * 0.36, p[0], { size: z, fill: p[1] }), `translate(${a - w[i] / 2} ${y - z * 0.36}) scale(${Math.min(1, h.back(p[2]))})`) : ''; }).join('')); };
      const box = (x, y, w, k, op) => h.g(op, h.rect(x, y, w, HT, k === 'gone' ? { fill: C.paper, c: C.no, w: 4, dash: '9 7' } : { fill: k === 'x' ? C.blueL : C.priL, c: C.ink, w: 3.5 }));
      // n 顆糖排兩排，一格 u 寬；pr(i)＝第 i 顆彈出來的進度；empty＝沒有糖的空位
      const candy = (x, y, u, n, pr, empty) => { let g = ''; for (let i = 0; i < n; i++) g += h.pop(x + ((i >> 1) * 2 + 1) * u, y + HT * (i % 2 ? 0.74 : 0.26), pr(i), h.circ(0, 0, Math.min(13, u * 0.78), { fill: empty ? C.paper : C.pri, c: empty ? C.no : C.ink, w: 3 })); return g; };
      const end = (x, y0, y1, op) => h.line(x, y0, x, y1, { c: C.pur, w: 5, dash: '10 8', op });
      const wrap = (x, y, p) => h.pop(x, y, p, h.path('M-16 0L-38 -15V15ZM16 0L38 -15V15Z', { fill: C.purL, c: C.ink, w: 3.5 }) + h.circ(0, 0, 19, { fill: C.pur, c: C.ink, w: 3.5 }) + h.path('M-8 -9Q0 -14 8 -9', { c: C.paper, w: 4 }));
      let s = h.band(0, C.okL);

      if (v.bad < 0.03) {
        // 拿走 5x（左邊 30 顆）以後，把剩下的 12 顆放大；第 7 步再縮回來
        const near = E(v.sub, 0.26, 0.44) * (1 - E(v.p5, 0.03, 0.15)), u = L(U, Z, near), at = n => X0 + L(n * U, (n - 30) * Z, near), a5 = v.p5 > 0 ? on(v.p5, 0.13, 0.2) : 1 - on(v.sub, 0.16, 0.26);
        const k1 = E(v.k1, 0.1, 0.46), k2 = E(v.k2, 0.04, 0.42), split = v.sub > 0.02 && v.p5 < 0.2, o3 = out(v.nx), o4 = out(v.sub), o7 = out(v.p5), low = 1 - 0.45 * on(v.p5, 0.16, 0.24) * (1 - on(v.p7, 0, 0.06));
        let g = '';
        // 第一種：5x 那一塊＋多的 8 顆
        g += box(at(0), Y1, 30 * k1 * u, 'x', a5) + (v.k1 > 0.46 ? box(at(30), Y1, 8 * E(v.k1, 0.46, 0.54) * u, '1') : '') + candy(at(30), Y1, u, MORE, i => on(v.k1, 0.54 + i * 0.04, 0.62 + i * 0.04));
        g += eq(at(34), Y1 - 12, 34, [['多 8 顆', C.pri, on(v.k1, 0.88, 1)]]);
        // 第二種：7x，最後 4 顆是空的；拿走 5x 時才拆成 5x、2x
        let q = split ? box(at(0), Y2, 30 * u, 'x', a5) + box(at(30), Y2, 8 * u, 'x') : box(at(0), Y2, ALL * k2 * u, 'x');
        q += v.k2 > 0.46 ? box(at(ALL), Y2, 4 * E(v.k2, 0.46, 0.56) * u, 'gone') + candy(at(ALL), Y2, u, LESS, i => on(v.k2, 0.56 + i * 0.06, 0.66 + i * 0.06), 1) : '';
        if (v.p5 < 0.03) q += candy(at(30), Y2, u, MORE, i => on(v.sub, 0.46 + i * 0.02, 0.54 + i * 0.02) * o7);
        g += h.g(low, q) + eq(578, Y2 + HT + 38, 34, [['少 4 顆', C.no, on(v.k2, 0.84, 1)]], o4);
        g += eq(at(40), 218, 34, [['少 4 顆', C.no, on(v.sub, 0.46, 0.54)]], o7);
        const hi = on(v.sub, 0.04, 0.1) * (v.p5 > 0 ? 0 : a5);
        for (const y of [Y1, Y2]) g += h.rect(at(0), y, 30 * u, HT, { c: C.pur, w: 8, rx: 4, op: hi });
        // 對齊線；第 8 步中間要站小人、下面要寫 7，線只留在條子上
        g += v.p7 > 0 ? end(at(ALL), Y1 - 4, Y1 + HT) + end(at(ALL), Y2 + 4, Y2 + HT - 4) : end(at(ALL), Y1 - 4, Y1 - 4 + (Y2 + HT + 10 - Y1) * E(v.eq, 0.02, 0.3), on(v.eq, 0.02, 0.06));
        // 塊裡的字
        g += eq(at(15), Y1 + 49, 38, [['每人 5 顆', C.blue, on(v.k1, 0.4, 0.52)]], 1 - on(v.nx, 0.26, 0.32)) + eq(at(19), Y2 + 49, 38, [['每人 7 顆', C.blue, on(v.k2, 0.36, 0.48)]], 1 - on(v.nx, 0.54, 0.6));
        g += eq(at(15), Y1 + 51, 46, [['5x', C.blue, on(v.nx, 0.34, 0.46)]], v.p5 > 0 ? 0 : a5) + eq(at(19), Y2 + 51, 46, [['7x', C.blue, on(v.nx, 0.62, 0.74)]], o4) + eq(at(15), Y2 + 51, 46, [['5x', C.blue, on(v.sub, 0.05, 0.12)]], v.p5 > 0 ? 0 : a5);
        // 一樣長：兩條中間的箭頭
        const e = E(v.eq, 0.3, 0.6), m = at(19);
        g += h.g(o3, h.arrow([m - 76, 203], [m - 76 - 168 * e, 203], { c: C.pur, w: 7, s: 20 }) + h.arrow([m + 76, 203], [m + 76 + 168 * e, 203], { c: C.pur, w: 7, s: 20 }) + eq(m, 217, 40, [['一樣長', C.pur, on(v.eq, 0.26, 0.4)]]));
        // 2x 平分成 2 份：一份 6 顆
        const c = E(v.cut, 0.12, 0.4), ox = out(v.cut);
        g += h.span(at(30), at(42), Y2 + HT + 14, '2x', { down: 1, size: 42, c: C.blue, op: on(v.sub, 0.46, 0.52) * ox });
        if (v.cut > 0.12 && v.p5 < 0.06) g += h.line(at(36), Y2, at(36), Y2 + HT * c, { c: C.ok, w: 9, op: o7 }) + [30, 36].map(n => h.span(at(n) + 5, at(n + 6) - 5, Y2 + HT + 14, 'x', { down: 1, size: 42, c: C.blue, op: on(v.cut, 0.42, 0.5) * o7 })).join('');
        // 分給 6 個人：一個小人一份
        for (let i = 0; i < X; i++) {
          const o5 = on(v.p5, 0.22 + i * 0.065, 0.29 + i * 0.065), o7 = on(v.p7, 0.08 + i * 0.07, 0.15 + i * 0.07);
          g += h.line(at(A * (i + 1)), Y1, at(A * (i + 1)), Y1 + HT, { c: C.ink, w: 3.5, op: o5 }) + eq(at(A * (i + 0.5)), Y1 + 50, 40, [['5', C.blue, o5]]) + (o5 > 0 ? h.man(at(A * (i + 0.5)), 84, 1.25 * h.back(o5), C.blue) : '');
          g += (i < X - 1 ? h.line(at(B * (i + 1)), Y2, at(B * (i + 1)), Y2 + HT, { c: C.ink, w: 3.5, op: o7 }) : '') + eq(at(B * (i + 0.5)), Y2 + HT + 38, 40, [['7', C.blue, o7]]) + (o7 > 0 ? h.man(at(B * (i + 0.5)), 206, 1.25 * h.back(o7), C.blue) : '');
        }
        // 最上面一行：一次只留一句
        const top = (ps, op, z) => eq(320, 50, z || 46, ps, op), T = (t, k, p) => [t, k, p];
        g += h.g(o3, wrap(148, 38, on(v.k1, 0, 0.1)) + wrap(492, 38, on(v.k1, 0.03, 0.13)) + top([T('一堆糖果', C.ink, on(v.k1, 0.02, 0.14))], out(v.k2), 42) + top([T('同一堆糖果', C.ink, on(v.k2, 0.04, 0.16))], 1, 42));
        g += top([T('5x', C.blue, on(v.nx, 0.38, 0.5)), T('＋8', C.pri, on(v.nx, 0.46, 0.58)), T('＝', C.ink, on(v.nx, 0.72, 0.84)), T('7x', C.blue, on(v.nx, 0.72, 0.84)), T('−4', C.no, on(v.nx, 0.72, 0.84))], 1 - on(v.sub, 0.44, 0.5)) + eq(270, 346, 42, [['設有 x 人', C.blue, on(v.nx, 0.05, 0.18)]], o4);
        g += top([T('2x', C.blue, on(v.sub, 0.52, 0.6)), T('＝', C.ink, on(v.sub, 0.68, 0.76)), T('8', C.pri, on(v.sub, 0.68, 0.76)), T('＋4', C.no, on(v.sub, 0.68, 0.76)), T('＝12', C.ink, on(v.sub, 0.86, 0.94))], ox) + top([T('2x', C.blue, on(v.cut, 0.05, 0.12)), T('＝12', C.ink, on(v.cut, 0.05, 0.12))], 1 - on(v.cut, 0.54, 0.6)) + top([T('x', C.blue, on(v.cut, 0.62, 0.76)), T('＝6', C.ok, on(v.cut, 0.66, 0.8))], o7, 54);
        g += top([T('x＝6 是人數', C.blue, on(v.p5, 0.06, 0.12))], 1 - on(v.p5, 0.64, 0.69), 42) + top([T('5×6', C.blue, on(v.p5, 0.7, 0.78)), T('＋8', C.pri, on(v.p5, 0.77, 0.85)), T('＝38 顆', C.ok, on(v.p5, 0.87, 0.97))], out(v.p7), 42);
        g += top([T('7×6', C.blue, on(v.p7, 0.54, 0.62)), T('−4', C.no, on(v.p7, 0.63, 0.71)), T('＝38 顆 ✓', C.ok, on(v.p7, 0.76, 0.88))], 1, 42) + top([T('用第二種檢查', C.ink, on(v.p7, 0.05, 0.13))], 1 - on(v.p7, 0.48, 0.53), 42);
        s += h.g(out(v.bad, 0.03), g);
      } else {
        // 錯法：當成 2 人，兩條就不一樣長
        const b = v.bad, at = n => X0 + n * V, seg = (y, a, z, k, t, c, t0) => { const p = E(b, t0, t0 + 0.08); return p > 0 ? box(at(a), y, (z - a) * V * p, k) + eq(at((a + z) / 2), y + 49, 38, [[t, c, on(b, t0 + 0.05, t0 + 0.12)]]) : ''; };
        const man = (x, y, t0) => b > t0 ? h.man(x, y, 1.25 * h.back(on(b, t0, t0 + 0.08)), C.blue) : '', p = A * BADX, e1 = p + MORE, e2 = B * BADX - LESS;
        s += eq(320, 46, 40, [['8−4＝4，', C.ink, on(b, 0.02, 0.05)], ['4÷2＝2 人', C.ink, on(b, 0.09, 0.15)]]);
        s += seg(Y1, 0, A, 'x', '5', C.blue, 0.02) + seg(Y1, A, p, 'x', '5', C.blue, 0.13) + seg(Y1, p, e1, '1', '多 8', C.pri, 0.24) + man(at(2.5), 84, 0.02) + man(at(7.5), 84, 0.13) + end(at(e1), Y1 - 6, Y1 + HT + 44, on(b, 0.36, 0.4)) + eq(at(e1) - 62, Y1 + HT + 38, 38, [['18 顆', C.ink, on(b, 0.38, 0.48)]]);
        s += seg(Y2, 0, B, 'x', '7', C.blue, 0.56) + seg(Y2, B, e2, 'x', '3', C.blue, 0.62) + seg(Y2, e2, e2 + LESS, 'gone', '少 4', C.no, 0.68) + man(at(3.5), 206, 0.56) + man(at(8.5), 206, 0.62) + end(at(e2), Y2 - 6, Y2 + HT + 44, on(b, 0.76, 0.8)) + eq(at(e2) - 62, Y2 + HT + 38, 38, [['10 顆', C.ink, on(b, 0.78, 0.88)]]);
        s += eq(488, Y2 + HT + 38, 36, [['不是同一堆糖 ✗', C.no, on(b, 0.9, 1)]]);
      }
      return s;
    },
    prac: [
      { q: '每人分 4 顆會多 9 顆，每人分 6 顆會少 5 顆。糖果有幾顆？', calc: { f: 'candy', a: 4, p: 9, b: 6, q: -5 }, opts: ['7 顆', '2 顆', '37 顆', '17 顆'], ans: 2,
        why: '設有 x 人，4x＋9＝6x−5，14＝2x，x＝7。糖果是 4×7＋9＝37 顆。7 是人數，不是糖果；2 是用 (9−5)÷2 算的，多和少要相加；17 是拿錯的 2 人去算 4×2＋9。' },
      { q: '把鉛筆分給小朋友，每人 3 枝多 10 枝，每人 5 枝少 6 枝。設有 x 人，哪個方程式對？', calc: { f: 'setup', a: 3, p: 10, b: 5, q: -6 }, opts: ['3x＋10＝5x−6', '3x−10＝5x＋6', '3x＋10＝5x＋6', '3(x＋10)＝5(x−6)'], ans: 0,
        why: '兩邊都是鉛筆的總數：3x＋10＝5x−6。3x−10＝5x＋6 是多和少寫反了；3x＋10＝5x＋6 是把少 6 枝當成多 6 枝；3(x＋10)＝5(x−6) 是把 10 枝和 6 枝加到人數上了。' },
      { q: '每人分 6 顆會多 20 顆，每人分 8 顆還是多 2 顆。有幾個人？', calc: { f: 'people', a: 6, p: 20, b: 8, q: 2 }, fields: [{ suf: '人', t: 'num' }], ans: [9],
        why: '設有 x 人，6x＋20＝8x＋2，18＝2x，x＝9。寫 11 是用 (20＋2)÷2，可是兩次都是多，差的是 20−2；寫 74 是糖果的顆數，題目問的是人數。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
