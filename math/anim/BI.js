/* anim/BI.js — 🎬 BI 正比和反比（七下 3-2）：筆記本每本 30 元，錢÷本數沒變＝正比；面積 24 的長方形，寬×高沒變＝反比；寬 2 倍時高要一半；年齡兩個都不是。長方形照真正比例畫。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PRICE = 30, BOOK = [1, 2, 3], AREA = 24, WH = [[2, 12], [3, 8], [4, 6]], BAD = [4, 24];   // BAD＝高也跟著變 2 倍
  const AGE = [[4, 8], [8, 12]], AU = 20;                                                         // [弟弟, 哥哥]：現在、4 年後；1 歲畫幾點高
  const BY = 350, U = 22, U6 = 13, RX = [80, 190, 320];                                           // 長方形的底、一格幾點（第 6 步要縮小才放得下 24）、三個長方形的左邊
  const S = {
    id: 'BI', title: '正比和反比：誰沒有變', icon: '⚖️', H: 400,
    key: { price: PRICE, book: BOOK, area: AREA, wh: WH, bad: BAD, age: AGE, by: BY, u: U, u6: U6, rx: RX, au: AU },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '筆記本每本 30 元。買 1 本 30 元、2 本 60 元、3 本 90 元，本數變多，錢也變多。', v: { p: 1 }, ms: 2400 },
      { t: '拿錢除以本數：30÷1、60÷2、90÷3，都是 30，一直沒變。這樣的兩個數成正比。', v: { p: 2 }, ms: 1600 },
      { t: '換一個：長方形的面積固定是 24。寬是 2，高就是 12。', v: { p: 3 }, ms: 1600 },
      { t: '面積不變，寬改成 3，高就變 8；寬改成 4，高就變 6。越寬就越矮。', v: { p: 4 }, ms: 2800 },
      { t: '寬乘高：2×12、3×8、4×6，都是 24，一直沒變。這樣的兩個數成反比。', v: { p: 5 }, ms: 1400 },
      { t: '寬從 2 變 4，高也跟著變 2 倍成 24，就錯了。面積會變成 4×24＝96，是原來的 4 倍。', v: { p: 6 }, ms: 2000 },
      { t: '面積要一樣，就把上面一半切下來，搬到旁邊。寬變 2 倍，高就變成一半：4×6＝24。', v: { p: 7 }, ms: 2800 },
      { t: '也有兩個都不是的。弟弟 4 歲時哥哥 8 歲；4 年後是 8 歲和 12 歲，相除、相乘都變了。', v: { p: 8 }, ms: 2200 },
      { t: '所以要問誰沒有變：相除沒變是正比，相乘沒變是反比。只看一起變大還不夠。', v: { p: 9 }, ms: 1600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(c1((p - a + 0.5) * 2), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));                                       // 第 n 步裡 a～b 這段時間的進度
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), X = 535, Mt = (y, s, o) => h.math(X, y, s, Object.assign({ size: 28 }, o));
      const same = (a, b) => h.rect(X - 95, 250, 190, 100, { fill: C.okL, c: C.ok, rx: 12, w: 3 }) + T(X, 292, a, 28) + T(X, 332, b, 30, { fill: C.ok });
      let s = '';

      // ---- 筆記本 ----
      if (p < 2.5) {
        let g = h.line(40, 320, 420, 320, { w: 3 });
        BOOK.forEach((n, i) => { const x = 60 + i * 124, k = pr(1, i * 0.28, i * 0.28 + 0.4), up = (1 - k) * 40;
          for (let j = 0; j < n; j++) { const y = 320 - (j + 1) * 62 - up; g += h.g(k, h.rect(x, y, 92, 58, { fill: C.blueL, c: C.blue, w: 3, rx: 5 }) + h.line(x + 14, y, x + 14, y + 58, { c: C.blue, w: 3 }) + h.math(x + 53, y + 39, String(PRICE), { size: 26, fill: C.blue })); }
          g += h.g(k, T(x + 46, 354, n + ' 本')) + T(x + 46, 320 - n * 62 - 14, n * PRICE + ' 元', 28, { op: k >= 1 ? 1 : 0 }); });
        s += h.g(sh(1, 2), g) + T(X, 170, '每本 30 元', 30, { op: Math.min(sh(1, 1), c1(p * 4)) });
        s += h.g(sh(2, 2), T(X, 70, '錢÷本數', 28) + BOOK.map((n, i) => Mt(124 + i * 46, `${n * PRICE}÷${n}＝${PRICE}`)).join('') + same('一直是 30', '正比'));
      }

      // ---- 長方形：一格是 1 ----
      const cell = (x, yb, w, ht, u, f, c) => { let g = h.rect(x, yb - ht * u, w * u, ht * u, { fill: f, c, w: 3 }); for (let i = 1; i < w; i++) g += h.line(x + i * u, yb, x + i * u, yb - ht * u, { c, w: 1 }); for (let i = 1; i < ht; i++) g += h.line(x, yb - i * u, x + w * u, yb - i * u, { c, w: 1 }); return g; };
      const num = (x, w, ht, u, c, gap) => h.math(x + w * u / 2, BY + 32, String(w), { size: 28, fill: c }) + h.math(x - (gap || 24), BY - ht * u / 2 + 10, String(ht), { size: 28, fill: c });
      if (p > 2 && p < 5.5) {
        let g = T(244, 44, p < 3.5 ? '面積是 24' : '面積都是 24', 28) + cell(RX[0], BY, WH[0][0], WH[0][1], U, C.priL, C.pri) + num(RX[0], WH[0][0], WH[0][1], U, C.pri);
        [1, 2].forEach(i => { const t = pr(4, (i - 1) / 2, i / 2), a = WH[i - 1], b = WH[i], w = h.lerp(a[0], b[0], t); if (t > 0) g += t < 1 ? h.rect(h.lerp(RX[i - 1], RX[i], t), BY - AREA / w * U, w * U, AREA / w * U, { fill: C.priL, c: C.pri, w: 3 }) : cell(RX[i], BY, b[0], b[1], U, C.priL, C.pri) + num(RX[i], b[0], b[1], U, C.pri); });   // 搬過去的途中，寬×高一直是 24
        s += h.g(sh(3, 5), g + T(X, 70, '寬×高', 28) + WH.map((q, i) => Mt(124 + i * 46, `${q[0]}×${q[1]}＝${AREA}`, { op: p >= 3 + i / 2 || !i ? 1 : 0 })).join('') + h.g(sh(5, 5), same('一直是 24', '反比')));
      }
      // 錯法：寬、高都變 2 倍，裡面裝得下 4 個原來的
      if (p > 5 && p < 6.5) {
        const a = WH[0], t = pr(6, 0.5, 1), w = h.lerp(a[0], BAD[0], t), ht = h.lerp(a[1], BAD[1], t), x = 270, u = U6;
        let g = cell(110, BY, a[0], a[1], u, C.priL, C.pri) + num(110, a[0], a[1], u, C.pri) + h.rect(x, BY - ht * u, w * u, ht * u, { fill: C.noL, c: C.no, w: 3 });
        if (t >= 1) g += h.seg([x + a[0] * u, BY], [x + a[0] * u, BY - ht * u], { c: C.no, w: 3, dash: '7 6' }) + h.seg([x, BY - a[1] * u], [x + w * u, BY - a[1] * u], { c: C.no, w: 3, dash: '7 6' }) + num(x, BAD[0], BAD[1], u, C.no, 26);
        s += h.g(sh(6, 6), g + T(X, 90, '寬變 2 倍') + T(X, 134, '高也變 2 倍？') + Mt(210, '4×24＝96', { size: 30, fill: C.no }) + T(X, 262, '✗ 變成 4 倍大', 26, { fill: C.no }));
      }
      // 上半切下來、往右搬、再放下
      if (p > 6 && p < 7.5) {
        const [w, ht] = WH[0], hf = ht / 2, a = pr(7, 0.5, 0.75), b = pr(7, 0.75, 1), x = 150;
        const g = h.rect(x, BY - ht * U, w * U, hf * U, { c: C.mute, w: 2.5, dash: '7 6' }) + cell(x, BY, w, hf, U, C.priL, C.pri) + cell(x + w * U * a, BY - hf * (1 - b) * U, w, hf, U, C.blueL, C.blue) + (b >= 1 ? num(x, WH[2][0], WH[2][1], U, C.ok) : '');
        s += h.g(sh(7, 7), g + T(X, 100, '寬變 2 倍') + T(X, 144, '高變一半') + Mt(214, '4×6＝24', { size: 30, fill: C.ok }) + T(X, 262, '面積沒有變', 26, { fill: C.ok }));
      }
      // ---- 年齡：4 年後每個人都加 4 ----
      if (p > 7 && p < 8.5) {
        const y = 316, k = pr(8, 0.5, 1), d = AGE[1][0] - AGE[0][0];
        const bar = (x, n, nm) => h.rect(x, y - n * AU, 66, n * AU, { fill: C.purL, c: C.pur, w: 3 }) + T(x + 33, y - n * AU / 2 + 10, String(n), 28) + T(x + 33, y + 30, nm, 24);
        const more = (x, n) => h.rect(x, y - (n + d * k) * AU, 66, d * k * AU, { fill: C.okL, c: C.ok, w: 3 }) + (k >= 1 ? T(x + 33, y - (n + d / 2) * AU + 10, '＋' + d, 26, { fill: C.ok }) + T(x + 33, y - (n + d) * AU - 12, String(n + d), 28) : '');
        s += h.g(sh(8, 8), h.line(30, y, 420, y, { w: 3 }) + [[46, 126], [254, 334]].map((q, j) => q.map((x, i) => bar(x, AGE[0][i], ['弟弟', '哥哥'][i]) + (j ? more(x, AGE[0][i]) : '')).join('')).join('') + T(119, 384, '現在', 26, { fill: C.pur }) + T(327, 384, '4 年後', 26, { fill: C.ok })
          + T(X, 66, '相除', 26) + Mt(106, '8÷4＝2') + Mt(146, '12÷8＝1.5') + T(X, 204, '相乘', 26) + Mt(244, '4×8＝32') + Mt(284, '8×12＝96') + T(X, 340, '都變了', 28, { fill: C.no }));
      }
      // ---- 整理 ----
      s += h.g(sh(9, 9), [['錢÷本數', '一直是 30', '正比', 'blue'], ['寬×高', '一直是 24', '反比', 'pri'], ['兩人的年齡', '相除、相乘都會變', '都不是', 'pur']].map((r, i) => { const y = 24 + i * 122, x = 30 * pr(9, 0.5 + i * 0.12, 0.76 + i * 0.12); return h.rect(10 + x, y, 560, 106, { fill: C[r[3] + 'L'], c: C[r[3]], rx: 14, w: 3 }) + T(200 + x, y + 44, r[0], 30) + T(200 + x, y + 84, r[1], 26) + h.arrow([366 + x, y + 53], [410 + x, y + 53], { w: 5, s: 16 }) + T(490 + x, y + 65, r[2], 34, { fill: C[r[3]] }); }).join(''));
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
