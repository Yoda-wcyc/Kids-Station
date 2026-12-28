/* anim/BI.js — 🎬 BI 正比和反比（七下 3-2）：筆記本每本 30 元，錢÷本數沒變＝正比；面積 24 的長方形，寬×高沒變＝反比；寬 2 倍時高要一半；年齡兩個都不是。長方形照真正比例畫。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一張桌面從頭到尾；算式的得數排成一直行，用框框出「誰沒有變」；最後三張小圖並排比。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const PRICE = 30, BOOK = [1, 2, 3], AREA = 24, WH = [[2, 12], [3, 8], [4, 6]], BAD = [4, 24];   // BAD＝高也跟著變 2 倍
  const AGE = [[4, 8], [8, 12]], AU = 20;                                                         // [弟弟, 哥哥]：現在、4 年後；1 歲畫幾點高
  const BY = 350, U = 22, U6 = 13, RX = [80, 190, 320], K = 26 / 22, K6 = 13.5 / 13, K7 = 40 / 22;                                         // 長方形的底、一格幾點（第 6 步要縮小才放得下 24）、三個長方形的左邊
  const S = {
    id: 'BI', title: '正比和反比：誰沒有變', icon: '⚖️', H: 394, look: 2,
    key: { price: PRICE, book: BOOK, area: AREA, wh: WH, bad: BAD, age: AGE, by: BY, u: U, u6: U6, rx: RX, au: AU },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '筆記本每本 30 元。買 1 本 30 元、2 本 60 元、3 本 90 元，本數變多，錢也變多。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '拿錢除以本數：30÷1、60÷2、90÷3，都是 30，一直沒變。這樣的兩個數成正比。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '換一個：長方形的面積固定是 24。寬是 2，高就是 12。', v: { p: 3 }, ms: 2400, lin: ['p'] },
      { t: '面積不變，寬改成 3，高就變 8；寬改成 4，高就變 6。越寬就越矮。', v: { p: 4 }, ms: 3800, lin: ['p'] },
      { t: '寬乘高：2×12、3×8、4×6，都是 24，一直沒變。這樣的兩個數成反比。', v: { p: 5 }, ms: 3200, lin: ['p'] },
      { t: '寬從 2 變 4，高也跟著變 2 倍成 24，就錯了。面積會變成 4×24＝96，是原來的 4 倍。', v: { p: 6 }, ms: 5800, lin: ['p'] },
      { t: '面積要一樣，就把上面一半切下來，搬到旁邊。寬變 2 倍，高就變成一半：4×6＝24。', v: { p: 7 }, ms: 5600, lin: ['p'] },
      { t: '也有兩個都不是的。弟弟 4 歲時哥哥 8 歲；4 年後是 8 歲和 12 歲，相除、相乘都變了。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '所以要問誰沒有變：相除沒變是正比，相乘沒變是反比。只看一起變大還不夠。', v: { p: 9 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, c1 = h.clamp01, L = h.lerp, on = (n, a, b) => c1((p - n + 1 - a) / (b - a)), E = t => t * t * (3 - 2 * t);   // on(第 n 步, a, b)＝那一步 a～b 這段的進度
      const keep = (a, b) => (p > a - 1 ? 1 : 0) * (1 - on(b + 1, 0, 0.035)), X = 534;   // 第 a～b 步看得到；右邊那一欄的中心
      const M = (x, y, q, s, size, fill) => h.pop(x, y, q, h.math(0, size * 0.36, s, { size, fill }));   // (x, y)＝字的正中間
      // 右邊：算式一條一條出來，得數對齊；k＝用框框住得數，再彈出結論
      const list = (n, rows, title, name) => { const r = 628, q = on(n, 0.66, 0.78); let g = M(X, 40, on(n, 0, 0.1), title, 42) + h.pop(r - 24, 151, q, h.rect(-28, -82, 56, 164, { fill: C.okL, c: C.ok, w: 5, rx: 14 }));
        rows.forEach((t, i) => { const a = 0.1 + i * 0.18, k = on(n, a, a + 0.1); if (k > 0) g += h.g(k, h.math(r - 4 + (1 - k) * 20, 110 + i * 54, t, { size: 38, anchor: 'end' })); });
        return g + h.pop(X, 290, on(n, 0.82, 1), h.rect(-88, -38, 176, 76, { fill: C.okL, c: C.ok, w: 5, rx: 16 }) + h.math(0, 19, name, { size: 54, fill: C.ok })); };
      const lit = (n, i) => p <= n - 1 || p > n ? 1 : L(1, 0.55, Math.min(on(n, 0, 0.08), 1 - on(n, 0.6, 0.66)) * (Math.floor(c1((p - n + 1 - 0.1) / 0.54) * 2.999) === i ? 0 : 1));   // 算到哪一個，那一個亮
      let s = h.band(BY, C.purL) + h.line(-900, BY, 1540, BY, { w: 4 });

      // ---- 筆記本 ----
      if (p < 2.1) s += h.g(keep(1, 2), BOOK.map((n, i) => { let g = ''; const x = 44 + i * 128;
        for (let j = 0; j < n; j++) { const k = on(1, 0.02 + i * 0.26 + j * 0.06, 0.12 + i * 0.26 + j * 0.06), y = BY - (j + 1) * 66 - (1 - E(k)) * 50; if (k > 0) g += h.g(k, h.rect(x, y, 104, 64, { fill: C.blueL, c: C.ink, w: 3.5, rx: 6 }) + h.line(x + 18, y + 2, x + 18, y + 62, { c: C.blue, w: 5 }) + h.math(x + 60, y + 45, String(PRICE), { size: 38, fill: C.blue })); }
        const k = on(1, 0.16 + i * 0.29, 0.26 + i * 0.29); return h.g(lit(2, i), g + M(x + 52, 373, k, n + ' 本', 36) + M(x + 52, BY - n * 66 - 28, k, n * PRICE + ' 元', 42, C.blue)); }).join(''))
        + h.g(keep(1, 1), M(X, 120, on(1, 0, 0.12), '每本', 46) + M(X, 182, on(1, 0.04, 0.16), '30 元', 56, C.blue)) + h.g(keep(2, 2), list(2, BOOK.map(n => `${n * PRICE}÷${n}＝${PRICE}`), '錢÷本數', '正比'));

      // ---- 長方形：一格是 1 ----
      const Q = U * K, QX = RX.map(x => x * 0.925 - 10), cell = (x, yb, w, ht, u, f, c) => { let g = h.rect(x, yb - ht * u, w * u, ht * u, { fill: f }); for (let i = 1; i < w; i++) g += h.line(x + i * u, yb, x + i * u, yb - ht * u, { c, w: 1.5 }); for (let i = 1; i < ht; i++) g += h.line(x, yb - i * u, x + w * u, yb - i * u, { c, w: 1.5 }); return g + h.rect(x, yb - ht * u, w * u, ht * u, { c: C.ink, w: 4 }); };
      const num = (x, w, ht, u, c, q) => M(x + w * u / 2, 373, q, String(w), 38, c) + M(x - (ht > 9 ? 30 : 20), BY - ht * u / 2, q, String(ht), 38, c);
      if (p > 2 && p <= 5) {
        const mv = E(on(4, 0, 0.14)), x1 = L(176, QX[0], mv), PX = L(430, X, mv), n = Math.ceil(E(on(3, 0, 0.5)) * WH[0][1]);   // 一排一排往上疊
        let g = h.g(lit(5, 0), (p >= 3 || n >= WH[0][1] ? cell(x1, BY, WH[0][0], WH[0][1], Q, C.priL, C.pri) : n ? cell(x1, BY, WH[0][0], n, Q, C.priL, C.pri) : '') + num(x1, WH[0][0], WH[0][1], Q, C.pri, on(3, 0.5, 0.65)));
        [1, 2].forEach(i => { const t = E(on(4, i === 1 ? 0.14 : 0.5, i === 1 ? 0.38 : 0.76)), a = WH[i - 1], b = WH[i], w = L(a[0], b[0], t); if (t > 0) g += h.g(lit(5, i), t < 1 ? h.rect(L(QX[i - 1], QX[i], t), BY - AREA / w * Q, w * Q, AREA / w * Q, { fill: C.priL, c: C.ink, w: 4 }) : cell(QX[i], BY, b[0], b[1], Q, C.priL, C.pri) + num(QX[i], b[0], b[1], Q, C.pri, on(4, i === 1 ? 0.38 : 0.76, i === 1 ? 0.48 : 0.86))); });   // 搬過去的途中，寬×高一直是 24
        s += g + h.g(keep(3, 4), M(PX, 96, on(3, 0.035, 0.14), '面積', L(64, 46, mv)) + M(PX, L(188, 158, mv), on(3, 0.08, 0.2), '24', L(110, 64, mv), C.pri)) + h.g(keep(4, 4), M(X, 244, on(4, 0.46, 0.56), '越寬', 48) + M(X, 306, on(4, 0.86, 1), '越矮', 48));
        if (p > 4) s += list(5, WH.map(q => `${q[0]}×${q[1]}＝${AREA}`), '寬×高', '反比');
      }
      // 錯法：寬、高都變 2 倍，裡面裝得下 4 個原來的
      if (p > 5 && p <= 6.1) {
        const [w0, h0] = WH[0], V = U6 * K6, z = E(on(6, 0, 0.1)), u = L(Q, V, z), x0 = L(QX[0], 120, z), x = 262, X6 = 494, w = L(w0, BAD[0], E(on(6, 0.18, 0.28))), ht = L(h0, BAD[1], E(on(6, 0.32, 0.44)));
        let g = p > 6 ? '' : cell(x0, BY, w0, h0, u, C.priL, C.pri) + num(x0, w0, h0, u, C.pri, 1);   // 第 7 步接手畫
        g += h.rect(x, BY - ht * V, w * V, ht * V, { fill: C.noL, c: C.no, w: 5, op: on(6, 0.08, 0.12) });
        // 原來那塊一次搬一塊進去，深淺交錯，剛好 4 塊
        for (let i = 0; i < 4; i++) { const q = E(on(6, 0.48 + i * 0.1, 0.57 + i * 0.1)), a = L(120, x + (i % 2) * w0 * V, q), b = BY - (i >> 1) * h0 * V * q; if (q > 0) g += cell(a, b, w0, h0, V, C.priL, C.pri) + h.rect(a, b - h0 * V, w0 * V, h0 * V, { fill: C.pri, op: i === 1 || i === 2 ? 0.45 : 0 }); }
        g += h.rect(x, BY - ht * V, w * V, ht * V, { c: C.no, w: 6, op: on(6, 0.08, 0.12) }) + M(x + w0 * V, 373, on(6, 0.24, 0.32), '4', 38, C.no) + M(x + BAD[0] * V + 32, BY - h0 * V, on(6, 0.4, 0.48), '24', 38, C.no);
        s += h.g(1 - on(7, 0, 0.035), g + M(X6, 50, on(6, 0.18, 0.28), '寬 2 倍', 46) + M(X6, 110, on(6, 0.32, 0.42), '高 2 倍', 46) + M(X6 + 106, 110, on(6, 0.9, 1), '✗', 46, C.no) + M(X6, 254, on(6, 0.46, 0.56), '4×24＝96', 46, C.no) + M(X6, 320, on(6, 0.88, 0.98), '4 倍大', 54, C.no));
      }
      // 上半切下來、往右搬、再放下
      if (p > 6 && p <= 7.1) {
        const [w, ht] = WH[0], hf = ht / 2, big = E(on(7, 0.74, 0.84)), u = L(L(U6 * K6, 25, E(on(7, 0, 0.12))), U * K7, big), x = L(L(120, 185, E(on(7, 0, 0.12))), 130, big), X7 = 470, k = on(7, 0.16, 0.34), a = E(on(7, 0.4, 0.57)), b = E(on(7, 0.57, 0.72)), yc = BY - hf * u, kx = L(x - 20, x + w * u + 20, k);   // 拼好以後整組放大
        let g = h.rect(x, BY - ht * u, w * u, hf * u, { fill: C.paper, c: C.mute, w: 4, dash: '9 8', op: 1 - on(7, 0.72, 0.76) }) + cell(x, BY, w, hf, u, C.priL, C.pri) + cell(x + w * u * a, yc + hf * b * u, w, hf, u, k < 1 ? C.priL : C.blueL, k < 1 ? C.pri : C.blue) + M(x - 30, BY - ht * u / 2, 1 - on(7, 0.11, 0.15), '12', 38, C.pri) + M(x + w * u / 2, 373, 1 - on(7, 0.36, 0.4), '2', 38, C.pri);
        if (k > 0 && k < 1) g += h.line(x - 20, yc, kx, yc, { c: C.no, w: 6 }) + h.g(1, h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: C.paper, c: C.ink, w: 3 }) + h.rect(-13, -94, 20, 42, { fill: C.pur, c: C.ink, w: 3, rx: 6 }), `translate(${kx.toFixed(1)} ${yc}) rotate(18)`);
        g += M(x + w * u, 373, on(7, 0.84, 0.91), '4', 40, C.ok) + M(x - 26, yc + hf * u / 2, on(7, 0.86, 0.93), '6', 40, C.ok);
        s += h.g(1 - on(8, 0, 0.035), g + M(X7, 84, on(7, 0.5, 0.58), '寬 2 倍', 50) + M(X7, 152, on(7, 0.68, 0.76), '高一半', 50) + h.pop(X7, 262, on(7, 0.88, 1), h.rect(-122, -46, 244, 92, { fill: C.okL, c: C.ok, w: 5, rx: 16 }) + h.math(0, 18, '4×6＝24', { size: 50, fill: C.ok })));
      }
      // ---- 年齡：4 年後每個人都加 4 ----
      if (p > 7 && p <= 8.1) {
        const d = AGE[1][0] - AGE[0][0], k = E(on(8, 0.36, 0.54)), W = 72;
        const bar = (x, n, nm, q) => h.rect(x, BY - n * AU * q, W, n * AU * q, { fill: C.purL, c: C.ink, w: 4 }) + M(x + W / 2, BY - n * AU / 2, q, String(n), 40, C.pur) + M(x + W / 2, 373, q, nm, 34);
        const more = (x, n) => h.rect(x, BY - (n + d * k) * AU, W, d * k * AU, { fill: C.okL, c: C.ink, w: 4 }) + M(x + W / 2, BY - (n + d / 2) * AU, on(8, 0.5, 0.58), '＋4', 36, C.ok) + M(x + W / 2, BY - (n + d) * AU - 24, on(8, 0.55, 0.63), String(n + d), 42, C.pur);
        s += h.g(1 - on(9, 0, 0.035), [[30, 112], [240, 322]].map((q, j) => q.map((x, i) => bar(x, AGE[0][i], ['弟弟', '哥哥'][i], j ? E(on(8, 0.24, 0.34)) : i ? E(on(8, 0.02, 0.1)) : 1) + (j ? more(x, AGE[0][i]) : '')).join('')).join('') + M(107, 36, on(8, 0, 0.06), '現在', 42) + M(317, 36, on(8, 0.26, 0.36), '4 年後', 42)
          + M(X, 74, on(8, 0.6, 0.67), '8÷4＝2', 36) + M(X, 126, on(8, 0.67, 0.74), '12÷8＝1.5', 36) + M(X, 200, on(8, 0.74, 0.81), '4×8＝32', 36) + M(X, 252, on(8, 0.81, 0.88), '8×12＝96', 36) + M(X, 318, on(8, 0.9, 1), '都變了', 48, C.no));
      }
      // ---- 整理：三張小圖並排，問「誰沒有變」 ----
      if (p > 8) s += [['相除沒變', '正比', C.ok, C.okL], ['相乘沒變', '反比', C.ok, C.okL], ['都變了', '都不是', C.no, C.noL]].map(([a, b, c, cl], i) => { const x = 110 + i * 210, st = i * 0.3, y = 170; let g = '';
        if (i === 0) BOOK.forEach((n, j) => { for (let q = 0; q < n; q++) g += h.rect(-86 + j * 60, y - 150 - q * 32 - 32 + 130, 52, 30, { fill: C.blueL, c: C.ink, w: 3, rx: 4 }); });
        if (i === 1) WH.forEach(([w, ht], j) => { g += h.rect([-80, -36, 24][j], 150 - ht * 10, w * 14, ht * 10, { fill: C.priL, c: C.ink, w: 3 }); });
        if (i === 2) AGE.forEach((q, j) => q.forEach((n, m) => { g += h.rect(-86 + j * 94 + m * 40, 150 - n * 10, 36, n * 10, { fill: C.purL, c: C.ink, w: 3 }); }));
        return h.pop(x, 186, on(9, 0.02 + st * 0.7, 0.14 + st * 0.7), h.rect(-100, -176, 200, 352, { fill: C.paper, c: C.ink, w: 4, rx: 18 }) + h.g(1, g, 'translate(0 -160)')) + M(x, 238, on(9, 0.16 + st * 0.7, 0.28 + st * 0.7), a, 42, c) + h.pop(x, 312, on(9, 0.66 + st * 0.4, 0.78 + st * 0.4), h.rect(-82, -34, 164, 68, { fill: cl, c, w: 5, rx: 14 }) + h.math(0, 17, b, { size: 46, fill: c })); }).join('');
      return s;
    },
    prac: [
      { q: 'y 和 x 成反比。x＝4 時 y＝15，那麼 x＝12 時 y＝？', calc: { f: 'inv', x: 4, y: 15, to: 12 }, opts: ['45', '5', '23'], ans: 1,
        why: '反比是 x 乘 y 沒有變：4×15＝60，所以 12y＝60，y＝5。45 是當成正比，x 變 3 倍 y 也變 3 倍；23 是用加的，x 多 8，y 也加 8。' },
      { q: '同樣的筆記本，買 3 本要 75 元。買 5 本要幾元？', calc: { f: 'dir', x: 3, y: 75, to: 5 }, fields: [{ suf: '元', t: 'num' }], ans: [125],
        why: '錢÷本數沒有變，是正比：75÷3＝25，5×25＝125（元）。寫 77 是用加的，多 2 本就加 2 元；寫 45 是當成反比，算成 3×75÷5。' },
      { q: '哪一組的兩個數成反比？', calc: { f: 'pick' }, opts: ['每本 20 元，買的本數和總價', '100 頁的書，看完的頁數和剩下的頁數', '兄弟兩人的年齡', '固定走 60 公里，時速和要走幾小時'], ans: 3,
        why: '時速×時間一直是 60，相乘沒變，是反比。本數和總價是相除沒變，是正比；看完和剩下是一個變多、一個變少，但沒變的是相加；年齡是相減沒變。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BI = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
