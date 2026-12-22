/* anim/CM.js — 🎬 CM 應用題（八上 4-3）：菜圃 x(x＋3)＝40 解出 5 和 −8；10×8 的地留步道，解出 1 和 8，8 是正的也放不下；步道只扣一邊會算錯。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const AREA = 40, MORE = 3, ANS1 = [5, -8];               // 菜圃：x(x＋3)＝40
  const LAND = [10, 8], MID = 48, ANS2 = [1, 8], BAD = 2;   // 步道：(10−2x)(8−2x)＝48；只扣一邊會得到 2
  const U1 = 32, U2 = 30, U3 = 16;                          // 三張圖，1 公尺各畫幾點
  const S = {
    id: 'CM', title: '應用題：兩個答案要檢查', icon: '🌱', H: 404,
    key: { area: AREA, more: MORE, ans1: ANS1, land: LAND, mid: MID, ans2: ANS2, bad: BAD, u1: U1, u2: U2, u3: U3 },
    v0: { a: 0, sp: 0, eq: 0, ck: 0, b: 0, pw: 0, lab: 0, eq2: 0, big: 0, gro: 0, wr: 0, sum: 0 },
    steps: [
      { t: '長方形菜圃，長比寬多 3 公尺，面積是 40 平方公尺。寬是幾公尺？', v: { a: 1 } },
      { t: '寬設成 x，長就是 x＋3。長×寬＝面積，列出 x(x＋3)＝40。', v: { sp: 1 }, ms: 1400 },
      { t: '移項、分解：x^{2}＋3x−40＝0，變成 (x−5)(x＋8)＝0。所以 x＝5 或 x＝−8。', v: { eq: 3 }, ms: 2400, lin: ['eq'] },
      { t: '放回題目檢查：寬不可能是 −8 公尺，不合。寬 5 公尺、長 8 公尺，5×8＝40，剛好！', v: { ck: 1 }, ms: 2400, lin: ['ck'] },
      { t: '換一題：10×8 公尺的地，四邊留一樣寬的步道，中間剩 48 平方公尺。步道有多寬？', v: { a: 0, b: 1, pw: 0.5 }, ms: 1400 },
      { t: '步道寬 x，左右都有、上下也都有，中間是 (10−2x) 和 (8−2x)。x 變大，中間就縮小。', v: { lab: 1, pw: 1.5 }, ms: 3000, lin: ['pw'] },
      { t: '列出 (10−2x)(8−2x)＝48，整理成 x^{2}−9x＋8＝0。解出 x＝1 或 x＝8。', v: { eq2: 6 }, ms: 3600, lin: ['eq2'] },
      { t: '8 是正的，可以嗎？地只有 8 公尺寬，兩邊各留 8 公尺放不下，也不合，所以是 1 公尺。', v: { b: 0, big: 1, gro: 16 }, ms: 2800 },
      { t: '錯法：只扣一邊，(10−x)(8−x)＝48，得到 x＝2。畫上去中間只剩 6×4＝24，不是 48！', v: { big: 0, b: 1, lab: 0, eq2: 0, pw: 2, wr: 1 }, ms: 2400 },
      { t: '四步走：設、列、解，最後放回題目檢查。不是只有負的才不合，正的也可能放不下。', v: { b: 0, wr: 0, sum: 6 }, ms: 3000, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), M = (x, y, s, size, fill, op) => h.math(x, y, s, { size, fill, op });
      const cells = (x, y, n, m, u, k, fill, c) => { let g = ''; for (let i = 0; i < n * m; i++) g += h.rect(x + (i % n) * u, y + Math.floor(i / n) * u, u, u, { fill, c, w: 1.5, op: c1(k * n * m - i) }); return g; };
      const card = (x, y, w, ht, k, op) => h.rect(x, y, w, ht, { fill: C[k + 'L'], c: C[k], w: 3, rx: 12, op });
      let s = '';
      // 第 1～4 步：菜圃
      if (v.a > 0.01) {
        const X = 72, Y = 78, u = U1, w = (ANS1[0] + MORE) * u, ht = ANS1[0] * u, xw = ANS1[0] * u, sp = half(v.sp), end = half(v.ck);
        let g = h.rect(X, Y, w, ht, { fill: C.okL, c: C.ok, w: 3 });
        g += h.g(v.sp, h.rect(X + xw, Y, MORE * u, ht, { fill: C.priL, c: C.pri, w: 3 }) + h.rect(X, Y, xw, ht, { fill: C.blueL, c: C.blue, w: 3 }));
        g += cells(X, Y, 8, 5, u, v.ck, C.okL, C.ok) + h.rect(X, Y, w, ht, { c: C.ink, w: 3 });
        g += M(X + w / 2, Y + ht / 2 + 10, '面積 ' + AREA, 30, null, off(v.sp)) + M(482, 158, `整塊的面積是 ${AREA}`, 26, null, sp * c1(1 - v.eq * 4));
        g += h.g(off(v.sp), M(38, Y + ht / 2 + 9, '寬？', 26) + M(X + w / 2, Y - 18, '長比寬多 ' + MORE, 26));
        g += h.g(sp * off(v.ck), M(46, Y + ht / 2 + 9, 'x', 32, C.blue) + h.span(X, X + w, Y - 14, 'x＋' + MORE, { size: 28 }) + h.span(X, X + xw, Y + ht + 14, 'x', { down: 1, size: 26, c: C.blue }) + h.span(X + xw, X + w, Y + ht + 14, String(MORE), { down: 1, size: 26, c: C.pri }));
        g += h.g(end, M(46, Y + ht / 2 + 9, '5', 32) + h.span(X, X + w, Y - 14, '8', { size: 28 }));
        [['x(x＋3)＝40', sp], ['x^{2}＋3x−40＝0', c1(v.eq * 1.4 - 0.4)], ['(x−5)(x＋8)＝0', c1(v.eq - 1)]].forEach(([t, o], i) => { g += M(482, 100 + i * 58, t, 30, null, o); });
        const o3 = c1(v.eq - 2), y1 = h.lerp(352, 332, v.ck);
        g += h.g(o3, card(20, 292, 290, 100, 'blue', off(v.ck)) + card(330, 292, 290, 100, 'blue', off(v.ck)) + card(20, 292, 290, 100, 'ok', end) + card(330, 292, 290, 100, 'no', end)
          + M(165, y1, 'x＝5', 32) + M(475, y1, 'x＝−8', 32) + M(165, 374, '寬 5、長 8，合 ✓', 26, C.ok, end) + M(475, 374, '寬是負的？不合 ✗', 26, C.no, end));
        s += h.g(half(v.a), g);
      }
      // 第 5～7、9 步：10×8 的地
      if (v.b > 0.01) {
        const X = 62, Y = 60, u = U2, W = LAND[0] * u, H = LAND[1] * u, p = v.pw * u, lab = half(v.lab), wr = half(v.wr), R = 500;
        let g = h.rect(X, Y, W, H, { fill: C.priL, c: C.pri, w: 3 }) + h.rect(X + p, Y + p, W - 2 * p, H - 2 * p, { fill: C.okL, c: C.ok, w: 3 });
        if (v.wr > 0.5) g += cells(X + p, Y + p, 6, 4, (W - 2 * p) / 6, wr, C.okL, C.ok);
        g += h.span(X, X + W, 46, '10', { size: 26 }) + h.path(`M${X - 6} ${Y}H${X - 14}V${Y + H}H${X - 6}`, { c: C.ink, w: 2.5 }) + M(28, Y + H / 2 + 9, '8', 26);
        const side = (t, op) => h.g(op, [[X + p / 2, Y + H / 2], [X + W - p / 2, Y + H / 2], [X + W / 2, Y + p / 2], [X + W / 2, Y + H - p / 2]].map(q => M(q[0], q[1] + 8, t, 26, C.pri)).join(''));
        g += side('x', lab * off(v.wr)) + side('2', wr);
        g += h.g(off(v.lab) * off(v.wr), M(X + W / 2, Y + H / 2 + 10, '中間 ' + MID, 30) + M(R, 150, '步道寬', 30) + M(R, 196, '？公尺', 34, C.pri) + M(320, 362, '步道多寬還不知道，先畫個樣子', 28));
        g += h.g(lab, M(X + W / 2, Y + p + 34, '10−2x', 26, C.ok) + M(X + p + 10 + h.mathW('8−2x', 26) / 2, Y + H / 2 + 20, '8−2x', 26, C.ok));
        const x = Math.round(v.pw * 10) / 10, a = LAND[0] - 2 * x, b = LAND[1] - 2 * x;   // 跟著圖變的數字
        g += h.g(lab * c1(1 - v.eq2 * 2), M(R, 100, 'x＝' + h.n(x), 34, C.pri) + M(R, 156, '10−2x＝' + h.n(a), 28) + M(R, 204, '8−2x＝' + h.n(b), 28) + M(R, 266, `${h.n(a)}×${h.n(b)}＝${h.n(a * b)}`, 28, C.ok) + M(320, 362, '左右扣 2 個 x，上下也扣 2 個 x', 28));
        ['(10−2x)(8−2x)＝48', '4x^{2}−36x＋80＝48', '4x^{2}−36x＋32＝0', 'x^{2}−9x＋8＝0', '(x−1)(x−8)＝0'].forEach((t, i) => { g += M(R, 88 + i * 50, t, 26, null, c1(v.eq2 - 0.5 - i)); });
        g += h.g(c1((v.eq2 - 5.4) * 2), card(170, 322, 300, 66, 'blue') + M(320, 365, 'x＝1 或 x＝8', 32));
        g += h.g(wr, M(R, 88, '✗ 只扣一邊', 28, C.no) + M(R, 136, '(10−x)(8−x)＝48', 26) + M(R, 182, 'x＝' + BAD, 30, C.no) + M(R, 240, '10−2−2＝6', 28) + M(R, 286, '8−2−2＝4', 28) + card(120, 322, 400, 66, 'no') + M(320, 365, '中間 6×4＝24，不是 48', 30, C.no));
        s += h.g(half(v.b), g);
      }
      // 第 8 步：上下各 8 公尺，要 16 公尺
      if (v.big > 0.01) {
        const X = 100, Y = 30, u = U3, w = LAND[0] * u, one = LAND[1] * u, g1 = Math.min(8, v.gro) * u, g2 = Math.max(0, v.gro - 8) * u, o2 = c1(v.gro - 15);
        let g = h.rect(X, Y, w, one, { fill: C.okL }) + h.rect(X, Y, w, g1, { fill: C.priL, c: C.pri }) + h.rect(X, Y + one, w, g2, { fill: C.noL, c: C.no, w: 3, dash: '8 6' }) + h.rect(X, Y, w, one, { c: C.ink, w: 5 });
        g += h.path(`M${X - 8} ${Y}H${X - 18}V${Y + one}H${X - 8}`, { c: C.ink, w: 2.5 }) + M(50, Y + one / 2 - 8, '地', 26) + M(50, Y + one / 2 + 24, '8', 26);
        g += M(X + w / 2, Y + one / 2 + 9, '上面 8 公尺', 24, null, c1(v.gro - 7)) + M(X + w / 2, Y + one * 1.5 + 9, '下面 8 公尺', 24, C.no, o2);
        g += M(452, 76, 'x＝8 放得下嗎？', 28) + h.g(o2, M(452, 134, '8＋8＝16 公尺', 28) + M(452, 180, '地只有 8 公尺', 28) + M(452, 238, '✗ 放不下，不合', 30, C.no) + card(60, 316, 520, 74, 'ok') + M(320, 363, 'x＝1：中間 8×6＝48 ✓', 32, C.ok));
        s += h.g(half(v.big), g);
      }
      // 第 10 步：四步走
      if (v.sum > 0.01) {
        [['設', '寬是 x'], ['列', 'x(x＋3)＝40'], ['解', 'x＝5 或 x＝−8'], ['檢查', '放回題目，看合不合']].forEach(([a, b], i) => {
          const o = c1(v.sum - 0.5 - i) * off(v.b), y = 14 + i * 62, k = i === 3 ? 'ok' : 'blue', d = (1 - o) * 30;
          s += h.g(o, card(60 - d, y, 110, 52, k) + M(115 - d, y + 36, a, 28, C[k]) + h.math(196 - d, y + 36, b, { size: 28, anchor: 'start' }));
        });
        s += h.g(c1(v.sum - 4.8), card(24, 282, 286, 108, 'no') + M(167, 324, '菜圃寬 −8', 28) + M(167, 368, '負的，沒有這種寬', 26, C.no) + card(330, 282, 286, 108, 'no') + M(473, 324, '步道寬 8', 28) + M(473, 368, '是正的，也放不下', 26, C.no));
      }
      return s;
    },
    prac: [
      { q: '長方形的長比寬多 4 公分，面積是 60 平方公分，寬是幾公分？', calc: { f: 'rect', more: 4, area: 60 }, opts: ['10 公分', '6 公分', '−10 公分', '15 公分'], ans: 1,
        why: '寬設成 x，x(x＋4)＝60，得到 (x−6)(x＋10)＝0，x＝6 或 −10。長度不會是負的，所以寬 6 公分、長 10 公分。10 是長，不是寬；−10 是解出來沒檢查；15 是直接 60÷4，沒有列式。' },
      { q: '15×9 公尺的地，四邊留一樣寬的步道，中間剩 55 平方公尺。步道寬幾公尺？', calc: { f: 'path', land: [15, 9], mid: 55 }, opts: ['10 公尺', '4 公尺', '2 公尺'], ans: 2,
        why: '(15−2x)(9−2x)＝55，得到 x＝2 或 10。寬 2 公尺時，中間是 11×5＝55，對了。10 是正的，可是兩邊各 10 公尺放不下；4 是只扣一邊，忘了兩邊都有步道。' },
      { q: '兩個連續的正整數相乘是 132，比較小的是多少？', calc: { f: 'next', prod: 132 }, fields: [{ t: 'num', neg: 1 }], ans: [11],
        why: '比較小的設成 x，x(x＋1)＝132，得到 (x−11)(x＋12)＝0，x＝11 或 −12。題目說正整數，所以是 11，11×12＝132。12 是比較大的那個；−12 不是正整數，不合。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CM = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
