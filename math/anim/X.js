/* anim/X.js — 🎬 X 數量關係：每多 1 個多幾根（六上單元三）：火柴棒排正方形 4、7、10 根 → 4＋3×(個數－1)；10 個 31 根；倒著算 40 根排 13 個；換成併桌子 6 桌 14 人。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const F = 4, INC = 3, N1 = 10, ST = 40, PF = 4, PI = 2, TB = 6;   // 第 1 個 4 根、每多 1 個多 3 根；桌子：1 桌 4 人、每多 1 桌多 2 人
  const at = n => F + INC * (n - 1), N2 = (ST - F) / INC + 1, ppl = n => PF + PI * (n - 1);
  const S = {
    id: 'X', title: '數量關係：每多 1 個多幾根', icon: '🔥', H: 400,
    key: { first: F, inc: INC, n1: N1, sum1: at(N1), sticks: ST, n2: N2, pf: PF, pi: PI, tb: TB, people: ppl(TB) },   // test 一根一根數
    // n 個正方形、一格邊長 sz；W＝錯的排法（gap 分開多遠）；D＝桌子 m 張
    v0: { in: 0, A: 1, n: 1, sz: 96, tab: 0, W: 0, gap: 1, f0: 0, f1: 0, b0: 0, b1: 0, D: 0, m: 1, d0: 0, d1: 0, end: 0 },
    steps: [
      { t: '用火柴棒排正方形。第 1 個正方形要 4 根。', v: { in: 1, tab: 1 } },
      { t: '再接 1 個，中間那根可以共用，只要多 3 根。接下去每多 1 個，都是多 3 根。', v: { n: 3, tab: 3 }, ms: 2600, lin: ['n', 'tab'] },
      { t: '小心，不是每個都要 4 根！寫成 4×3＝12 根，中間紅色的 2 根就多算了。', v: { A: 0, W: 1, gap: 0 }, ms: 2600 },
      { t: '所以要這樣想：第 1 個 4 根，後面每多 1 個就多 3 根。', v: { A: 1, W: 0, f0: 1 } },
      { t: '排 10 個呢？第 1 個 4 根，後面多了 9 個，4＋3×9＝31 根。', v: { n: N1, sz: 56, tab: 0, f0: 0, f1: 1 }, ms: 3000 },
      { t: '倒過來想：有 40 根，可以排幾個？先拿 4 根排第 1 個，還剩 36 根。', v: { n: 1, sz: 43, f1: 0, b0: 1 }, ms: 1800 },
      { t: '每 3 根可以再接 1 個，36÷3＝12 個。別忘了第 1 個，12＋1＝13 個！', v: { n: N2, b1: 1 }, ms: 3200, lin: ['n'] },
      { t: '換成併桌子。1 張坐 4 人，每多併 1 張，靠在一起的兩邊不能坐，只多 2 人。', v: { A: 0, b0: 0, b1: 0, D: 1, m: 3, d0: 1 }, ms: 3200 },
      { t: '併 6 張桌子：第 1 張 4 人，後面多了 5 張，4＋2×5＝14 人。', v: { m: TB, d0: 0, d1: 1 }, ms: 2400, lin: ['m'] },
      { t: '記住：先看第 1 個要多少，再看每多 1 個多多少。後面的個數要減 1！', v: { D: 0, d1: 0, end: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, c, size) => h.rect(60, y, 520, 56, { fill: c[0], c: c[1], rx: 12 }) + T(320, y + 39, s, size || 30);
      const OR = [C.priL, C.pri], BL = [C.blueL, C.blue], RD = [C.noL, C.no], GR = [C.okL, C.ok];
      // 一根火柴棒：兩端各留一點空，才數得出來；尾端紅色是火柴頭
      const stick = (x1, y1, x2, y2, c, sz) => {
        const L = Math.hypot(x2 - x1, y2 - y1), g = sz * 0.1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, w = Math.max(4, sz * 0.075), X = x2 - ux * g, Y = y2 - uy * g;
        return h.line(x1 + ux * g, y1 + uy * g, X, Y, { c, w }) + h.circ(X, Y, w * 0.85, { fill: C.no });
      };
      const four = (x, y, z, c, c4) => stick(x, y + z, x, y, c4 || c, z) + stick(x, y, x + z, y, c, z) + stick(x + z, y, x + z, y + z, c, z) + stick(x, y + z, x + z, y + z, c, z);
      const three = (x, y, z, c) => stick(x, y, x + z, y, c, z) + stick(x + z, y, x + z, y + z, c, z) + stick(x, y + z, x + z, y + z, c, z);
      let s = '';

      // ── 火柴棒排成一排：第 1 個橘色 4 根，後面每個 3 根（藍、紫輪流）──
      const a = late(v.A) * v.in;
      if (a > 0.01) {
        const z = v.sz, full = Math.max(v.n, v.b0 > 0.01 ? h.lerp(v.n, N2, v.b0) : v.n), x0 = 320 - full * z / 2, y0 = 100 - z / 2;
        let g = four(x0, y0, z, C.pri) + T(x0 + z / 2, y0 + z + 34, F, 26, { fill: C.pri });
        for (let i = 1; i < v.n - 0.01; i++) {
          const t = c1((v.n - i) * 1.4), dx = (1 - t) * 40;
          g += h.g(t, three(x0 + i * z + dx, y0, z, i % 2 ? C.blue : C.pur) + T(x0 + (i + 0.5) * z + dx, y0 + z + 34, '＋' + INC, Math.min(26, z * 0.55), { fill: i % 2 ? C.blue : C.pur }));
        }
        s += h.g(a, g);
      }
      // 個數和根數的表
      const tb = c1(v.tab) * late(v.A) * c1(1 - v.f1 * 2);
      if (tb > 0.01) {
        let g = h.rect(110, 206, 420, 104, { c: C.ink, rx: 8, fill: C.paper }) + h.line(110, 258, 530, 258) + h.line(230, 206, 230, 310) + T(170, 241, '個數', 26) + T(170, 294, '根數', 26);
        for (let i = 1; i <= 3; i++) g += h.g(c1(v.tab - i + 1), T(180 + i * 100, 241, i, 28) + T(180 + i * 100, 294, at(i), 28));
        for (let i = 1; i < 3; i++) g += h.g(c1(v.tab - i), T(230 + i * 100, 291, '＋3', 22, { fill: C.blue }));
        s += h.g(tb, g);
      }
      s += h.g(late(v.f0), box(328, '4＋3×(個數－1)', OR));
      s += h.g(late(v.f1), T(320, 226, '第 1 個 4 根，後面 9 個都是 3 根', 26) + box(250, `4＋3×9＝${at(N1)} 根`, OR, 34));
      s += h.g(late(v.b0), box(196, '40－4＝36（根）', BL)) + h.g(late(v.b1), box(262, '36÷3＝12（個）', BL) + box(328, '12＋1＝13（個）', OR));

      // ── 錯的想法：每個都 4 根，靠在一起時中間多一根 ──
      const w = late(v.W);
      if (w > 0.01) {
        const z = 96, d = 11 + 33 * v.gap, x0 = 320 - (3 * z + 2 * d) / 2, y0 = 52; let g = '';
        for (let i = 0; i < 3; i++) g += four(x0 + i * (z + d), y0, z, C.pri, i ? C.no : C.pri) + T(x0 + i * (z + d) + z / 2, y0 + z + 36, F, 26, { fill: C.pri });
        s += h.g(w, g + box(206, '✗ 4×3＝12（根）', RD) + T(320, 296, '共用的那根，不能數 2 次', 26) + box(318, '3 個是 12－2＝10（根）', GR));
      }

      // ── 併桌子：上下每張各坐 1 人，左右兩端各 1 人 ──
      const d = late(v.D);
      if (d > 0.01) {
        const z = 62, m = v.m, x0 = 320 - m * z / 2, y0 = 76; let g = '';
        const man = (x, y, c) => h.circ(x, y, 13, { fill: c[0], c: c[1], w: 3 });
        g += man(x0 - 22, y0 + z / 2, OR) + man(x0 + m * z + 22, y0 + z / 2, OR);   // 右端那個人：併桌時往外移，不是新來的
        for (let i = 0; i < m - 0.01; i++) {
          const t = i ? c1((m - i) * 1.4) : 1, x = x0 + i * z, c = i ? BL : OR, wd = Math.min(z, m * z - i * z);
          g += h.g(t, h.rect(x, y0, wd, z, { fill: C.paper, c: C.ink, w: 3 }) + (wd > z * 0.6 ? man(x + z / 2, y0 - 22, c) + man(x + z / 2, y0 + z + 22, c) : ''));
        }
        s += h.g(d, g);
        if (v.d0 > 0.01) {
          let q = h.rect(110, 206, 420, 104, { c: C.ink, rx: 8, fill: C.paper }) + h.line(110, 258, 530, 258) + h.line(230, 206, 230, 310) + T(170, 241, '桌數', 26) + T(170, 294, '人數', 26);
          for (let i = 1; i <= 3; i++) q += T(180 + i * 100, 241, i, 28) + T(180 + i * 100, 294, ppl(i), 28);
          for (let i = 1; i < 3; i++) q += T(230 + i * 100, 291, '＋2', 22, { fill: C.blue });
          s += h.g(late(v.d0) * d, q + box(328, '4＋2×(桌數－1)', BL));
        }
        s += h.g(late(v.d1), T(320, 232, '第 1 張 4 人，後面 5 張都是多 2 人', 26) + box(256, `4＋2×5＝${ppl(TB)} 人`, BL, 34));
      }

      // ── 整理 ──
      s += h.g(late(v.end), four(74, 62, 76, C.pri) + three(182, 62, 76, C.blue) + three(290, 62, 76, C.pur) + three(398, 62, 76, C.blue) + T(536, 110, '……', 30) +
        T(112, 176, '第 1 個', 25, { fill: C.pri }) + T(328, 176, '每多 1 個', 25, { fill: C.blue }) + box(210, '第 1 個＋每次多的×(個數－1)', OR, 28) + T(320, 312, '火柴棒：4＋3×(個數－1)', 26) + T(320, 356, '併桌子：4＋2×(桌數－1)', 26));
      return s;
    },
    prac: [
      { q: '用火柴棒排三角形，一個接一個排成一排，相鄰的三角形共用 1 根。排 12 個三角形要幾根？', calc: { f: 'tri', n: 12 }, fields: [{ suf: '根' }], ans: [25],
        why: '第 1 個三角形 3 根，後面每多 1 個只多 2 根：3＋2×11＝25（根）。寫 36 是每個都算 3 根，共用的多算了；寫 27 是忘了減 1，後面只多了 11 個，不是 12 個。' },
      { q: '用火柴棒排正方形，一個接一個排成一排，相鄰的正方形共用 1 根。25 根剛好可以排幾個正方形？', calc: { f: 'sq', sticks: 25 }, opts: ['6 個', '7 個', '8 個'], ans: 2,
        why: '先拿 4 根排第 1 個，25－4＝21，21÷3＝7，再加上第 1 個，一共 8 個。選 7 個是忘了加第 1 個；選 6 個是用 25÷4，以為每個都要 4 根。' },
      { q: '一個紙杯高 8 公分。紙杯一個一個疊起來，每多疊 1 個，高度多 2 公分。疊 6 個紙杯，高幾公分？', calc: { f: 'cup', n: 6, first: 8, inc: 2 }, opts: ['18 公分', '20 公分', '48 公分'], ans: 0,
        why: '第 1 個高 8 公分，後面多疊 5 個，8＋2×5＝18（公分）。選 20 公分是用 2×6，忘了第 1 個已經算過；選 48 公分是用 8×6，可是杯子會套進去，不是每個都多 8 公分。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.X = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
