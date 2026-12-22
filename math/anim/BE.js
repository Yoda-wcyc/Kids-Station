/* anim/BE.js — 🎬 BE 聯立應用（七下 1-3）：全票 50 元 x 張、學生票 30 元 y 張，寬＝張數、高＝單價、面積＝錢；一條管張數、一條管錢，切在高 30 的地方算出 7 張和 3 張。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const P = [50, 30], N = 10, SUM = 440, A = 7, B = 3;     // 單價、總張數、總錢數、答案
  const U = 34, V = 3.8, X0 = 80, Y0 = 318;                // 1 張畫幾點寬、1 元畫幾點高、左下角
  const COL = [170, 240, 305, 372, 430];                   // 式子的直行
  const S = {
    id: 'BE', title: '聯立應用：一條管張數、一條管錢', icon: '🎟️', H: 404,
    key: { price: P, n: N, sum: SUM, x: A, y: B, u: U, v: V, x0: X0, y0: Y0 },
    // p＝第幾步；d：排出幾張票；w：長方形畫多寬；a：塗到多高；c：切一刀畫多長；n：上面分出幾張
    v0: { p: 0, d: 0, w: 0, a: 0, c: 0, n: 0 },
    steps: [
      { t: '全票一張 50 元、學生票一張 30 元。一共買 10 張，付了 440 元，各買幾張？', v: { p: 1, d: 10 }, ms: 2000, lin: ['d'] },
      { t: '不知道的先用代號：全票 x 張、學生票 y 張。', v: { p: 2 }, ms: 1200 },
      { t: '把票並排站好，變成兩個長方形。寬是張數、高是一張的錢，面積就是總共的錢。', v: { p: 3, w: 1 }, ms: 2200 },
      { t: '還不知道各幾張，但下面的寬合起來是 10 張：x＋y＝10。第一條只管張數。', v: { p: 4 }, ms: 1200 },
      { t: '第二條只管錢。看全部的面積：50x＋30y＝440。', v: { p: 5, a: 1 }, ms: 1800 },
      { t: '小心別混在一起！50x＋30y＝10 的左邊是錢，右邊卻是張數，不能相等。', v: { p: 6 }, ms: 1200 },
      { t: '在高 30 的地方切一刀。下面是 30×10＝300 元，上面就多出 440−300＝140 元。', v: { p: 7, c: 1 }, ms: 2000 },
      { t: '全票每張多 20 元，多出 140 元就是 140÷20＝7 張。所以 x＝7，y＝10−7＝3。', v: { p: 8, n: 7 }, ms: 2800, lin: ['n'] },
      { t: '回頭檢查：7＋3＝10 張，50×7＋30×3＝350＋90＝440 元。兩條都對！', v: { p: 9 }, ms: 1200 }
    ],
    draw(v, h) {
      // hold(a, b)＝第 a～b 步出現：換步時舊的先淡出，新的再淡入
      const C = h.C, c1 = h.clamp01, hold = (a, b) => Math.min(c1((v.p - a + 0.8) * 6), c1(1 - (v.p - b) * 6));
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size }, o)), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size }, o));
      const eq = (y, ts, o) => ts.map((t, i) => M(COL[i], y, t, 30, o)).join('');
      const W = A * U, H1 = P[0] * V, H2 = P[1] * V, XM = X0 + W, XE = X0 + N * U, YC = Y0 - H2, YT = Y0 - H1;
      let s = '';

      // ---- 票 ----
      const card = (x, k, a, b) => h.rect(x, 30, 230, 100, { fill: C[k + 'L'], c: C[k], w: 4, rx: 14 }) + T(x + 115, 70, a, 30, { fill: C[k] }) + T(x + 115, 112, b, 30, { fill: C[k] });
      s += h.g(hold(1, 2), card(60, 'pri', '全票', '50 元') + card(350, 'blue', '學生票', '30 元'));
      s += h.g(hold(1, 1), Array.from({ length: N }, (_, i) => h.g(c1(v.d - i), h.rect(52 + i * 54, 180, 46, 70, { fill: C.paper, c: C.ink, w: 3, rx: 8 }) + T(75 + i * 54, 225, '？', 28))).join('') + T(320, 310, '一共 10 張', 30) + T(320, 356, '一共 440 元', 30));
      const dk = hold(2, 2), deck = (x, k, t, n) => [2, 1, 0].map(i => h.rect(x + i * 10 * dk, 200 - i * 10 * dk, 130, 100, { fill: C[k + 'L'], c: C[k], w: 3, rx: 10 })).join('') + M(x + 65, 262, t, 36, { fill: C[k] }) + T(x + 75, 350, n, 28);
      s += h.g(dk, deck(100, 'pri', 'x 張', '全票有幾張') + deck(390, 'blue', 'y 張', '學生票有幾張'));

      // ---- 長方形 ----
      const F = hold(3, 9);
      if (F) {
        const w = c1(v.w * 1.4 - 0.4), up = v.a, cut = hold(7, 8), L9 = hold(9, 9);
        const R = (x, wd, ht, k) => h.rect(x, Y0 - ht, wd * w, ht, { fill: C.paper }) + h.rect(x, Y0 - ht * up, wd * w, ht * up, { fill: C[k + 'L'] }) + h.rect(x, Y0 - ht, wd * w, ht, { c: C[k], w: 4 });
        let g = R(X0, W, H1, 'pri') + R(XM, B * U, H2, 'blue');
        // 切開：下面一整塊高 30，上面是多出來的
        g += h.g(cut, h.rect(X0, YC, N * U, H2, { fill: C.blueL, c: C.blue, w: 4 }) + h.rect(X0, YT, W, H1 - H2, { fill: C.priL, c: C.pri, w: 4 }));
        g += h.line(X0 - 14, YC, X0 - 14 + (N * U + 28) * v.c, YC, { c: C.no, w: 5, dash: '10 7', op: hold(7, 7) });
        // 高
        g += h.g(Math.max(hold(3, 6), L9) * w, T(40, (YT + Y0) / 2 + 9, '50 元', 24, { fill: C.pri }) + T(XE + 38, (YC + Y0) / 2 + 9, '30 元', 24, { fill: C.blue }));
        g += h.g(cut, T(40, (YT + YC) / 2 + 9, '20 元', 24, { fill: C.pri }) + T(40, (YC + Y0) / 2 + 9, '30 元', 24, { fill: C.blue }));
        // 寬
        const sp = (a, b, y, t, op, c) => h.span(a + 3, b - 3, y, t, { down: 1, size: 25, op, c }), wx = hold(3, 7) * w, got = hold(8, 9) * c1(v.n - A + 1);
        g += sp(X0, XM, 326, 'x 張', wx, C.pri) + sp(XM, XE, 326, 'y 張', wx, C.blue) + sp(X0, XM, 326, 'x＝7', got, C.pri) + sp(XM, XE, 326, 'y＝3', got, C.blue) + sp(X0, XE, 364, '10 張', hold(4, 9), hold(6, 6) > 0.5 ? C.no : C.ink);
        // 裡面的字
        const cx = X0 + W / 2, cy = XM + B * U / 2;
        g += h.g(hold(5, 6), M(cx, 236, '50x', 34, { fill: C.pri }) + M(cy, 272, '30y', 34, { fill: C.blue }));
        g += h.g(cut, M(X0 + N * U / 2, 270, '30×10＝300', 30, { fill: C.blue })) + M(cx, 176, '440−300＝140', 26, { fill: C.pri, op: hold(7, 7) });
        g += h.g(hold(8, 8), Array.from({ length: A }, (_, i) => h.g(c1(v.n - i), h.rect(X0 + i * U, YT, U, H1 - H2, { c: C.pri, w: 3 }) + T(X0 + (i + 0.5) * U, 174, '20', 22, { fill: C.pri }))).join('') + M(414, 176, '140÷20＝7', 30, { fill: C.pri, op: c1(v.n - A + 1) }));
        g += h.g(L9, M(cx, 214, '50×7', 30, { fill: C.pri }) + M(cx, 254, '＝350', 30, { fill: C.pri }) + M(cy, 254, '30×3', 28, { fill: C.blue }) + M(cy, 290, '＝90', 28, { fill: C.blue }));
        // 右邊的說明
        g += h.g(hold(3, 3) * w, T(562, 150, '寬＝張數', 26) + T(562, 192, '高＝單價', 26) + T(562, 234, '面積＝錢', 26, { fill: C.ok }));
        g += h.g(hold(6, 6), h.rect(490, 158, 140, 52, { fill: C.noL, c: C.no, rx: 10 }) + T(560, 193, '錢≠張數', 26, { fill: C.no }));
        // 兩條式子，上下對齊
        const tag = (y, t, op, c) => T(484, y, t, 26, { anchor: 'start', op, fill: c }), money = Math.max(hold(5, 5), hold(7, 8));
        g += h.g(hold(4, 8), eq(38, ['x', '＋', 'y', '＝', N])) + tag(37, '管張數', hold(4, 9)) + h.g(money, eq(80, ['50x', '＋', '30y', '＝', SUM], { fill: C.ok })) + tag(79, '管錢', Math.max(money, L9), C.ok);
        g += h.g(hold(6, 6), eq(80, ['50x', '＋', '30y', '＝', N], { fill: C.no }) + T(COL[0], 112, '元', 24, { fill: C.no }) + T(COL[2], 112, '元', 24, { fill: C.no }) + T(COL[4], 112, '張', 24, { fill: C.no }) + T(498, 80, '✗', 30, { fill: C.no }));
        g += h.g(L9, eq(38, [A, '＋', B, '＝', N]) + eq(80, [P[0] * A, '＋', P[1] * B, '＝', SUM], { fill: C.ok }) + T(596, 37, '✓', 28, { fill: C.ok }) + T(596, 79, '✓', 28, { fill: C.ok }));
        s += h.g(F, g);
      }
      return s;
    },
    prac: [
      { q: '筆一枝 15 元、橡皮擦一個 10 元。一共買 12 個，付 140 元，各買幾個？', calc: { f: 'mix', price: [15, 10], n: 12, sum: 140 }, fields: [{ lab: '筆', suf: '枝', t: 'num' }, { lab: '橡皮擦', suf: '個', t: 'num' }], ans: [4, 8],
        why: '筆 x 枝、橡皮擦 y 個：x＋y＝12，15x＋10y＝140。全部當橡皮擦是 10×12＝120 元，多 20 元，20÷5＝4 枝筆，橡皮擦 8 個。寫反成筆 8、橡皮擦 4，要 120＋40＝160 元。' },
      { q: '10 元硬幣 x 個、5 元硬幣 y 個，一共 14 個、110 元。哪一組式子對？', calc: { f: 'model', price: [10, 5], n: 14, sum: 110 }, opts: ['{{x＋y＝110;10x＋5y＝14}}', '{{x＋y＝14;10x＋5y＝14}}', '{{x＋y＝14;5x＋10y＝110}}', '{{x＋y＝14;10x＋5y＝110}}'], ans: 3,
        why: '一條管個數：x＋y＝14；一條管錢：10x＋5y＝110。第一個把 14 和 110 放反了；第二個左邊是錢、右邊卻是個數；第三個把 10 元和 5 元的單價對調了。' },
      { q: '雞和兔一共 13 隻，有 38 隻腳。全部當成雞，會少算 12 隻腳。兔有幾隻？', calc: { f: 'legs', n: 13, legs: 38 }, opts: ['6 隻', '3 隻', '12 隻', '7 隻'], ans: 0,
        why: '一隻兔比一隻雞多 2 隻腳，12÷2＝6 隻。檢查：4×6＋2×7＝38。3 隻是用 12÷4，忘了已經先算 2 隻腳；12 隻是把腳的數目當成兔的數目；7 隻是雞的數目。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BE = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
