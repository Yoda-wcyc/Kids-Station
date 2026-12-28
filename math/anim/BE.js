/* anim/BE.js — 🎬 BE 聯立應用（七下 1-3）：全票 50 元 x 張、學生票 30 元 y 張，寬＝張數、高＝單價、面積＝錢；一條管張數、一條管錢，切在高 30 的地方算出 7 張和 3 張。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：10 張票收成兩疊 → 兩疊攤成兩個長方形 → 刀子橫切、上面那塊抬起來一張一張數。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const P = [50, 30], N = 10, SUM = 440, A = 7, B = 3;     // 單價、總張數、總錢數、答案
  const U = 34, V = 3.8, X0 = 80, Y0 = 318, DY = 22;               // 1 張畫幾點寬、1 元畫幾點高、左下角；DY＝整張圖往下移，讓出上面兩列式子
  const COL = [84, 160, 236, 312, 374];                    // 式子的直行
  const S = {
    id: 'BE', title: '聯立應用：一條管張數、一條管錢', icon: '🎟️', H: 400, look: 2,
    key: { price: P, n: N, sum: SUM, x: A, y: B, u: U, v: V, x0: X0, y0: Y0 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '全票一張 50 元、學生票一張 30 元。一共買 10 張，付了 440 元，各買幾張？', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '不知道的先用代號：全票 x 張、學生票 y 張。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: '把票並排站好，變成兩個長方形。寬是張數、高是一張的錢，面積就是總共的錢。', v: { p: 3 }, ms: 3000, lin: ['p'] },
      { t: '還不知道各幾張，但下面的寬合起來是 10 張：x＋y＝10。第一條只管張數。', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '第二條只管錢。看全部的面積：50x＋30y＝440。', v: { p: 5 }, ms: 2800, lin: ['p'] },
      { t: '小心別混在一起！50x＋30y＝10 的左邊是錢，右邊卻是張數，不能相等。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '在高 30 的地方切一刀。下面是 30×10＝300 元，上面就多出 440−300＝140 元。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '全票每張多 20 元，多出 140 元就是 140÷20＝7 張。所以 x＝7，y＝10−7＝3。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '回頭檢查：7＋3＝10 張，50×7＋30×3＝350＋90＝440 元。兩條都對！', v: { p: 9 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, c1 = h.clamp01, L = h.lerp, on = (n, a, b) => c1((p - n + 1 - a) / (b - a)), E = t => t * t * (3 - 2 * t);   // on(第 n 步, a, b)＝那一步 a～b 這段的進度
      const keep = (a, b) => (p > a - 1 ? 1 : 0) * (1 - on(b + 1, 0, 0.035));   // 第 a～b 步看得到
      const M = (x, y, q, s, size, fill) => q > 0 ? h.g(1, h.math(x, y, s, { size, fill }), `translate(${x} ${y}) scale(${h.back(q).toFixed(3)}) translate(${-x} ${-y})`) : '';
      const ticket = (x, y, w, ht, fill) => h.g(1, h.path(`M${-w / 2} ${-ht / 2}H${w / 2}V-9A9 9 0 0 0 ${w / 2} 9V${ht / 2}H${-w / 2}V9A9 9 0 0 0 ${-w / 2} -9Z`, { fill, c: C.ink, w: 3.5 }), `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const YB = Y0 + DY, W = A * U, H1 = P[0] * V, H2 = P[1] * V, XM = X0 + W, XE = X0 + N * U, YC = YB - H2, YT = YB - H1, CA = X0 + W / 2, CB = XM + B * U / 2, PX = 536;
      let s = h.band(0, C.purL);

      // ---- 票：先不知道是哪一種，收成一疊再分成兩疊 ----
      const o2 = keep(1, 2), t1 = E(on(2, 0, 0.3)), t2 = E(on(2, 0.32, 0.6)), LX = L(320, 160, t2), RX = L(320, 480, t2);
      if (o2 > 0) {
        s += h.g(o2, [[160, '全票 50 元', 'pri', 0], [480, '學生票 30 元', 'blue', 0.12]].map(([x, t, k, a]) => h.pop(x, 62, on(1, a / 3, a / 3 + 0.12), ticket(0, 0, 272, 86, C[k + 'L']) + h.math(0, 14, t, { size: 40, fill: C[k] }))).join('')
          + M(210, 346, on(1, 0.72, 0.85), '10 張', 46) + M(430, 346, on(1, 0.85, 1), '440 元', 46));
        if (t2 <= 0) for (let i = 0; i < N; i++) { const q = on(1, 0.12 + i * 0.045, 0.2 + i * 0.045); if (q > 0) s += h.g(1, ticket(L(50 + i * 60, 320, t1), L(210, 210 + (i - 5) * 2, t1), 52, 90, C.paper) + h.math(L(50 + i * 60, 320, t1), L(224, 224 + (i - 5) * 2, t1), '？', { size: 38, op: i === N - 1 ? 1 : 1 - on(2, 0, 0.04) })); }
      }
      if (t2 > 0 && p <= 2) s += [2, 1, 0].map(i => ticket(RX + i * 9, 212 - i * 9, 150, 100, C.blueL)).join('') + [2, 1, 0].map(i => ticket(LX + i * 9, 212 - i * 9, 150, 100, C.priL)).join('') + M(LX, 228, on(2, 0.6, 0.78), 'x 張', 46, C.pri) + M(RX, 228, on(2, 0.75, 0.93), 'y 張', 46, C.blue);
      if (p <= 2) return s;

      // ---- 長方形：兩疊票攤開 ----
      const t = E(on(3, 0, 0.22)), up = p <= 4 ? 1 - on(4, 0, 0.2) : E(on(5, 0, 0.45)), cut = p >= 6.45 && p < 8.15, lift = 16 * E(on(7, 0.45, 0.58)) * (1 - E(on(9, 0, 0.15)));
      const R = (x0, x, w, ht, k) => { const X = L(x0 - 75, x, t), Y = L(162, YB - ht, t), w1 = L(150, w, t), h1 = L(100, ht, t); return h.rect(X, Y, w1, h1, { fill: C.paper }) + h.rect(X, Y + h1 * (1 - up), w1, h1 * up, { fill: C[k + 'L'] }) + h.rect(X, Y, w1, h1, { c: C[k], w: 6 }); };
      if (!cut) s += R(480, XM, B * U, H2, 'blue') + R(160, X0, W, H1, 'pri');
      else {   // 切開：下面每一張都算 30 元（整條變藍），上面抬起來
        s += h.rect(X0, YC, N * U, H2, { fill: C.blueL, c: C.blue, w: 6 }) + h.rect(X0 + 3, YC + 3, W, H2 - 6, { fill: C.priL, op: Math.max(1 - on(7, 0.45, 0.58), on(9, 0, 0.15)) });
        s += h.rect(X0, YT - lift, W, H1 - H2, { fill: C.priL, c: C.pri, w: 6 });
        for (let i = 0; i < A; i++) { const q = on(8, 0.14 + i * 0.07, 0.2 + i * 0.07) * keep(8, 8), x = X0 + i * U; if (q > 0) s += h.g(q, h.rect(x, YT - lift, U, H1 - H2, { c: C.pri, w: 3 })) + M(x + U / 2, YT - lift + 50, q, String(i + 1), 34, C.pri); }
      }
      // 刀子沿著高 30 的地方走到底
      { const q = on(7, 0.05, 0.42), x = L(X0 - 14, XE + 14, E(q)); if (q > 0 && p < 6.5) s += h.line(X0 - 14, YC, x, YC, { c: C.no, w: 6 }) + (q < 1 ? h.g(1, h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: C.paper, c: C.ink, w: 3 }) + h.rect(-13, -94, 20, 42, { fill: C.pur, c: C.ink, w: 3, rx: 6 }), `translate(${x.toFixed(1)} ${YC}) rotate(18)`) : ''); }

      // 高：左邊、右邊；字上下兩行
      const tall = (y, q, n, c) => M(40, y, q, n, 38, c) + M(40, y + 38, q, '元', 34, c);
      s += h.g(keep(3, 6), tall(240, on(3, 0.4, 0.5), '50', C.pri)) + tall(166, on(8, 0, 0.1) * keep(8, 8), '20', C.pri) + tall(240, on(9, 0.15, 0.25), '50', C.pri) + M(470, 295, on(3, 0.46, 0.56), '30 元', 34, C.blue);
      // 寬：x 張、y 張接起來是 10 張
      const brace = (a, b, c, op) => h.path(`M${a + 4} 348V356H${b - 4}V348`, { c, w: 4, op }), m = E(on(4, 0.05, 0.3)), b3 = on(3, 0.2, 0.28), bad = keep(6, 6) * on(6, 0.3, 0.4);
      s += h.g(b3 * (1 - m), brace(X0, XM, C.pri) + brace(XM, XE, C.blue)) + h.g(keep(3, 4), M(L(L(160, CA, t), CA, t), L(228, 326, t), 1, 'x 張', 36, C.pri) + M(L(480, CB, t), L(228, 326, t), 1, 'y 張', 36, C.blue));
      const got = on(8, 0.7, 0.82), ten = on(4, 0.28, 0.42) * (1 - on(8, 0.6, 0.68)), tc = bad > 0.5 ? C.no : C.ink;
      s += brace(X0, XE, tc, ten) + (ten > 0 ? h.g(ten, M(X0 + N * U / 2, 390, on(4, 0.28, 0.42), '10 張', 36, tc)) : '');
      s += brace(X0, XM, C.pri, got) + brace(XM, XE, C.blue, on(8, 0.86, 0.96)) + M(CA, 390, got, 'x＝7', 36, C.pri) + M(CB, 390, on(8, 0.86, 1), 'y＝3', 36, C.blue);
      // 面積
      s += h.g(keep(5, 6), M(CA, 252, on(5, 0.3, 0.45), '50x', 48, C.pri) + M(CB, 284, on(5, 0.42, 0.57), '30y', 44, C.blue) + M(CA, 302, on(6, 0.4, 0.5), '元', 40, C.ok) + M(CB, 326, on(6, 0.48, 0.58), '元', 38, C.ok));
      s += h.g(keep(7, 8), M(X0 + N * U / 2, 298, on(7, 0.6, 0.72), '30×10＝300', 42, C.blue)) + h.g(keep(7, 7), M(CA, YT - lift + 52, on(7, 0.88, 1), '140 元', 42, C.pri));
      s += M(CA, 262, on(9, 0.55, 0.67), '350', 48, C.pri) + M(CB, 298, on(9, 0.65, 0.77), '90', 44, C.blue);

      // ---- 兩條式子，上下對齊；正在講的那條亮 ----
      const eq = (y, ts, q, c) => ts.map((x, i) => M(COL[i], y, c1(q * 5 - i), x, 36, c || [C.pri, 0, C.blue, 0, 0][i] || C.ink)).join('');
      const row = (y, op, k, tag, q, body) => h.g(op, h.rect(14, y - 32, 612, 44, { fill: C[k], c: C.ink, w: 3, rx: 10, op: c1(q * 4) }) + body + M(502, y, c1(q * 5 - 4), tag, 36));
      const q1 = on(4, 0.45, 0.95), q2 = on(5, 0.4, 0.95), n9 = on(9, 0, 0.05);
      if (q1 > 0) s += row(42, L(1, 0.6, Math.max(on(5, 0, 0.1), 0) * (1 - n9)), 'paper', '管張數', q1, n9 < 1 ? h.g(1 - n9, eq(42, ['x', '＋', 'y', '＝', '10'], q1)) : eq(42, [A, '＋', B, '＝', N], on(9, 0, 0.22)));
      if (q2 > 0) {
        const w = p > 5 && p < 6.07 ? 1 - on(7, 0, 0.07) : 0, mv = E(on(6, 0.12, 0.34));   // 第 6 步：把上面的 10 錯拿下來
        s += row(94, 1, w > 0 ? 'noL' : 'okL', '管錢', q2, n9 > 0 ? eq(94, ['50×7', '＋', '30×3', '＝', SUM], on(9, 0.04, 0.34)) : eq(94, ['50x', '＋', '30y', '＝'], q2) + (w > 0 ? h.g(c1(mv * 5 - 3), M(COL[4], L(42, 94, mv), 1, '10', 36, C.no)) : M(COL[4], 94, p > 6 ? on(7, 0, 0.08) : c1(q2 * 5 - 4), '440', 36, C.ok)));
        if (w > 0) s += h.g(w, M(598, 94, on(6, 0.7, 0.8), '✗', 40, C.no));
      }
      s += M(598, 42, on(9, 0.36, 0.46), '✓', 36, C.ok) + M(598, 94, on(9, 0.88, 1), '✓', 36, C.ok);

      // ---- 右邊：這一步的重點 ----
      s += h.g(keep(3, 5), h.g(1 - on(5, 0, 0.05), M(PX, 144, on(3, 0.1, 0.2), '寬＝張數', 40)) + h.g(L(1, 0.55, on(4, 0, 0.1)) * (1 - on(5, 0, 0.05)), M(PX, 192, on(3, 0.44, 0.56), '高＝單價', 40)) + h.g(L(1, 0.55, on(4, 0, 0.1) * (1 - on(5, 0, 0.1))), M(PX, 240, on(3, 0.74, 0.88), '面積＝錢', 40, C.ok)));
      s += h.g(keep(6, 6), h.pop(PX, 188, on(6, 0.66, 0.84), h.rect(-98, -34, 196, 68, { fill: C.noL, c: C.no, w: 5, rx: 14 }) + h.math(0, 15, '錢≠張數', { size: 42, fill: C.no })));
      s += h.g(keep(7, 7), M(PX, 166, on(7, 0.74, 0.86), '440−300', 40) + M(PX, 218, on(7, 0.86, 0.98), '＝140', 44, C.pri));
      s += h.g(keep(8, 8), M(PX, 166, on(8, 0.64, 0.76), '140÷20＝7', 34, C.pri) + M(PX, 220, on(8, 0.82, 0.94), '10−7＝3', 38, C.blue));
      s += M(PX, 166, on(9, 0.72, 0.84), '350＋90', 40) + M(PX, 218, on(9, 0.82, 0.94), '＝440', 46, C.ok);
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
