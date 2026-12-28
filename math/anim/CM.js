/* anim/CM.js — 🎬 CM 應用題（八上 4-3）：菜圃 x(x＋3)＝40 解出 5 和 −8；10×8 的地留步道，解出 1 和 8，8 是正的也放不下；步道只扣一邊會算錯。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const AREA = 40, MORE = 3, ANS1 = [5, -8];               // 菜圃：x(x＋3)＝40
  const LAND = [10, 8], MID = 48, ANS2 = [1, 8], BAD = 2;   // 步道：(10−2x)(8−2x)＝48；只扣一邊會得到 2
  const U1 = 32, U2 = 30, U3 = 16;                          // 三張圖，1 公尺各畫幾點（畫的時候再放大 1.5、1.1、1.25 倍）
  const S = {
    id: 'CM', title: '應用題：兩個答案要檢查', icon: '🌱', H: 400, look: 2,
    key: { area: AREA, more: MORE, ans1: ANS1, land: LAND, mid: MID, ans2: ANS2, bad: BAD, u1: U1, u2: U2, u3: U3 },
    v0: { p: 0 },                                           // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: '長方形菜圃，長比寬多 3 公尺，面積是 40 平方公尺。寬是幾公尺？', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '寬設成 x，長就是 x＋3。長×寬＝面積，列出 x(x＋3)＝40。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '移項、分解：x^{2}＋3x−40＝0，變成 (x−5)(x＋8)＝0。所以 x＝5 或 x＝−8。', v: { p: 3 }, ms: 4000, lin: ['p'] },
      { t: '放回題目檢查：寬不可能是 −8 公尺，不合。寬 5 公尺、長 8 公尺，5×8＝40，剛好！', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: '換一題：10×8 公尺的地，四邊留一樣寬的步道，中間剩 48 平方公尺。步道有多寬？', v: { p: 5 }, ms: 3200, lin: ['p'] },
      { t: '步道寬 x，左右都有、上下也都有，中間是 (10−2x) 和 (8−2x)。x 變大，中間就縮小。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '列出 (10−2x)(8−2x)＝48，整理成 x^{2}−9x＋8＝0。解出 x＝1 或 x＝8。', v: { p: 7 }, ms: 4200, lin: ['p'] },
      { t: '8 是正的，可以嗎？地只有 8 公尺寬，兩邊各留 8 公尺放不下，也不合，所以是 1 公尺。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '錯法：只扣一邊，(10−x)(8−x)＝48，得到 x＝2。畫上去中間只剩 6×4＝24，不是 48！', v: { p: 9 }, ms: 4200, lin: ['p'] },
      { t: '四步走：設、列、解，最後放回題目檢查。不是只有負的才不合，正的也可能放不下。', v: { p: 10 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      // p＝演到第幾步：seg＝第 n 步裡的一小段；on(a, b)＝第 a～b 步的場景。顏色：x 藍、多的 3 和步道橘、菜圃綠
      const C = h.C, c1 = h.clamp01, seg = (k, a, b) => c1((c1(v.p - k + 1) - a) / (b - a)), ez = t => t * t * (3 - 2 * t), on = (a, b) => (v.p > a - 1 || a === 1) && v.p <= b;
      const say = (x, y, p, s, size, fill) => { const m = size * 0.35, o = { size, fill }; return p <= 0 ? '' : p >= 1 ? h.math(x, y, s, o) : h.pop(x, y - m, p, h.math(0, m, s, o)); };
      const line = (x, y, size, ps) => { const W = ps.map(([s]) => h.mathW(s, size) + 4); x += 2 - W.reduce((a, b) => a + b, 0) / 2; return ps.map(([s, fill], i) => { const g = h.math(x, y, s, { size, fill, anchor: 'start' }); x += W[i]; return g; }).join(''); };
      const show = (...L) => { const q = L.filter(a => a[0] > 0).pop(); return q ? q[1](q[0]) : ''; };   // 同一個位置只留最新的那一句
      const pill = (x, y, w, p, s, k, size = 44) => p <= 0 ? '' : h.pop(x, y, p, h.rect(-w / 2, -34, w, 68, { fill: C.paper, c: C.ink, w: 3.5, rx: 14 }) + h.math(0, size * 0.36, s, { size, fill: C[k] }));
      const plant = (x, y) => h.path(`M${x} ${y + 13}V${y - 2}`, { c: C.ok, w: 5 }) + h.path(`M${x} ${y}Q${x - 19} ${y + 1} ${x - 17} ${y - 16}Q${x} ${y - 17} ${x} ${y}Q${x} ${y - 17} ${x + 17} ${y - 16}Q${x + 19} ${y + 1} ${x} ${y}Z`, { fill: C.ok, c: C.ink, w: 2.5 });
      const cells = (x, y, n, m, u, k) => { let g = ''; for (let i = 0; i < n * m; i++) g += h.rect(x + (i % n) * u, y + Math.floor(i / n) * u, u, u, { fill: C.okL, c: C.ok, w: 2.5, op: c1(k * n * m - i) }); return g; };
      let s = h.band(-60, C.purL);

      if (on(1, 4)) {   // 菜圃
        const X = 128, Y = 78, u = U1 * 1.5, xw = ANS1[0] * u, w = xw + MORE * u, ht = xw, cut = ez(seg(2, 0.02, 0.3)), k = ez(seg(4, 0.5, 0.8)), end = seg(4, 0.42, 0.5), my = Y + ht / 2;
        s += h.rect(X, Y, w, ht, { fill: C.okL }) + h.rect(X, Y, xw, ht * cut, { fill: C.blueL }) + h.rect(X + xw, Y, MORE * u, ht * cut, { fill: C.priL }) + (k > 0 ? cells(X, Y, 8, 5, u, k) : '') + h.line(X + xw, Y, X + xw, Y + ht * cut, { w: 4, op: cut * (1 - end) }) + h.rect(X, Y, w, ht, { c: C.ink, w: 5 });
        if (!k) s += [[36, 36], [120, 60], [276, 36], [348, 60], [60, 206], [156, 190], [272, 206], [340, 190]].map(([a, b]) => plant(X + a, Y + b)).join('');
        s += v.p <= 2 ? pill(X + w / 2, my, 190, 1, '面積 ' + AREA, 'ok') : '';
        s += v.p <= 1 ? say(68, my + 14, seg(1, 0.1, 0.3), '寬？', 42) + say(X + w / 2, Y + ht + 50, seg(1, 0.4, 0.6), '長比寬多 ' + MORE, 42) : '';
        s += v.p > 1 && !end ? (v.p > 3 ? say(76, my + 14, 1, '−8？', 38, C.no) : say(84, my + 14, seg(2, 0.04, 0.16), 'x', 50, C.blue)) + h.g(seg(2, 0.32, 0.4), h.span(X + 3, X + xw - 3, Y + ht + 12, 'x', { down: 1, size: 40, c: C.blue })) + h.g(seg(2, 0.5, 0.58), h.span(X + xw + 3, X + w - 3, Y + ht + 12, String(MORE), { down: 1, size: 40, c: C.pri })) : '';
        s += h.g(end, h.text(84, my + 16, '5', { size: 48, fill: C.blue }) + h.span(X, X + w, Y + ht + 12, '8', { down: 1, size: 44 }));
        s += v.p <= 3 ? show([1, () => say(320, 54, 1, '菜圃', 46)], [seg(2, 0.66, 0.78), p => p < 1 ? say(320, 54, p, 'x(x＋3)＝40', 48) : line(320, 54, 48, [['x', C.blue], ['(x＋3)'], ['＝'], ['40', C.ok]])], [seg(3, 0.04, 0.12), p => say(320, 54, p, 'x^{2}＋3x−40＝0', 48)], [seg(3, 0.4, 0.48), p => say(320, 54, p, '(x−5)(x＋8)＝0', 48)], [seg(3, 0.72, 0.8), () => ''])
          : show([seg(4, 0.42, 0.5), p => say(178, 54, p, '寬 −8 不合', 42, C.no)]) + say(478, 54, seg(4, 0.84, 0.94), '5×8＝40 ✓', 44, C.ok);
        if (v.p > 2 && !end) s += say(202, 54, seg(3, 0.72, 0.8), 'x＝5', 48, C.ok) + say(304, 54, seg(3, 0.8, 0.84), '或', 48) + say(422, 54, seg(3, 0.84, 0.92), 'x＝−8', 48, C[v.p > 3 ? 'no' : 'ok']) + h.path('M352 18L492 56', { c: C.no, w: 7, op: seg(4, 0.14, 0.2) });   // 兩個答案放圖外面，才不會被看成某一塊的長
      }

      if (on(5, 7) || on(9, 9)) {   // 10×8 的地，四邊留步道
        const nine = v.p > 8, x = nine ? BAD * ez(seg(9, 0, 0.32)) : 0.5 * ez(seg(5, 0, 0.28)) + ez(seg(6, 0.03, 0.5)), X = 72, Y = 76, u = U2 * 1.1, W = LAND[0] * u, H = LAND[1] * u, p = x * u, R = 520, my = Y + H / 2, k = nine ? seg(9, 0.38, 0.6) : 0;
        s += h.rect(X, Y, W, H, { fill: C.priL, c: C.ink, w: 5 }) + h.rect(X + p, Y + p, W - 2 * p, H - 2 * p, { fill: C.okL, c: C.ink, w: 3.5 }) + (k > 0 ? cells(X + p, Y + p, 6, 4, (W - 2 * p) / 6, k) : '');
        if (v.p <= 5) s += [[60, 50], [165, 46], [270, 50], [60, 214], [165, 220], [270, 214]].map(([a, b]) => plant(X + a, Y + b)).join('');
        s += h.text(36, my + 15, '8', { size: 42 }) + h.text(X + W / 2, Y + H + 42, '10', { size: 42 });
        const side = (t, q) => [[X + p / 2, my], [X + W - p / 2, my], [X + W / 2, Y + p / 2], [X + W / 2, Y + H - p / 2]].map(([a, b]) => say(a, b + 13, q, t, 38, C.pri)).join('');
        if (v.p <= 5) s += h.math(320, 52, '步道有多寬？', { size: 44, fill: C.pri }) + pill(X + W / 2, my, 180, seg(5, 0.42, 0.54), '中間 ' + MID, 'ok', 42) + say(R, my + 12, seg(5, 0.7, 0.82), '先畫個樣子', 38);
        else if (!nine) s += side('x', seg(6, 0.5, 0.58)) + say(X + W / 2, Y + p + 44, seg(6, 0.6, 0.68), '10−2x', 38, C.ok) + say(X + p + 62, my + 28, seg(6, 0.72, 0.8), '8−2x', 38, C.ok);
        if (v.p > 5 && v.p <= 6) s += h.math(320, 52, 'x 變大，中間就縮小', { size: 44, fill: C.pri }) + say(R, 176, seg(6, 0.62, 0.7), '左右 2 個 x', 36, C.pri) + say(R, 262, seg(6, 0.74, 0.82), '上下 2 個 x', 36, C.pri);
        if (v.p > 6 && !nine) s += show([seg(7, 0, 0.07), q => say(320, 52, q, '(10−2x)(8−2x)＝48', 46)], [seg(7, 0.36, 0.43), q => say(320, 52, q, 'x^{2}−9x＋8＝0', 48)]) + pill(R, 156, 160, seg(7, 0.66, 0.75), 'x＝1', 'blue', 48) + say(R, 226, seg(7, 0.77, 0.83), '或', 38) + pill(R, 280, 160, seg(7, 0.83, 0.92), 'x＝8', 'blue', 48);
        if (nine) s += h.math(320, 52, '(10−x)(8−x)＝48 ✗', { size: 46, fill: C.no }) + side('2', seg(9, 0.34, 0.4)) + pill(R, 130, 160, seg(9, 0.06, 0.14), 'x＝' + BAD, 'no', 48) + say(R, 234, seg(9, 0.66, 0.75), '6×4＝24', 46, C.ok) + say(R, 298, seg(9, 0.84, 0.94), '不是 48', 46, C.no);
      }

      if (on(8, 8)) {   // 步道 8 公尺：上面一條就鋪滿，下面那條跑到地外面；最後換成 1 公尺
        const X = 88, Y = 58, u = U3 * 1.25, w = LAND[0] * u, one = LAND[1] * u, g1 = ez(seg(8, 0, 0.17)) * 8 * u, g2 = ez(seg(8, 0.26, 0.44)) * 8 * u, R = 460, q = seg(8, 0.76, 0.84), u1 = 20;
        s += h.rect(X, Y, w, one, { fill: C.okL }) + h.rect(X, Y, w, g1, { fill: C.priL, c: C.pri, w: 3 }) + h.rect(X, Y + one, w, g2, { fill: C.noL, c: C.no, w: 4, dash: '10 7' }) + h.rect(X, Y, w, one, { c: C.ink, w: 6 }) + h.text(48, Y + one / 2 + 15, '8', { size: 42 }) + say(X + w / 2, Y + one / 2 + 14, seg(8, 0.18, 0.25), '一邊 8', 40, C.pri) + say(X + w / 2, Y + one * 1.5 + 14, seg(8, 0.42, 0.5), '又一邊 8', 40, C.no);
        s += h.math(R, 62, 'x＝8 可以嗎？', { size: 44, fill: C.blue }) + say(R, 134, seg(8, 0.54, 0.63), '放不下 ✗', 50, C.no);
        s += q > 0 ? h.pop(R, 250, q, h.rect(-5 * u1, -4 * u1, 10 * u1, 8 * u1, { fill: C.priL, c: C.ink, w: 4 }) + h.rect(-4 * u1, -3 * u1, 8 * u1, 6 * u1, { fill: C.okL, c: C.ink, w: 3 }) + h.math(0, 15, 'x＝1', { size: 42, fill: C.pri })) + say(R, 386, seg(8, 0.86, 0.95), '8×6＝48 ✓', 44, C.ok) : '';
      }

      if (on(10, 10)) {   // 四步走：左邊一步一步往下接，右邊把兩個不合的畫出來
        s += [['設', [['寬是 x']]], ['列', [['x', C.blue], ['(x＋3)＝'], ['40', C.ok]]], ['解', [['x＝5 或 x＝−8']]], ['檢查', [['放回題目', C.ok]]]].map(([a, b], i) => {
          const y = 52 + i * 98, t = i ? seg(10, i * 0.15 - 0.1, i * 0.15 - 0.02) : 1, k = i === 3 ? 'ok' : 'blue';
          return t <= 0 ? '' : (i ? h.line(72, y - 66, 72, y - 32, { w: 5 }) : '') + h.pop(72, y, t, h.rect(-56, -30, 112, 60, { fill: C[k + 'L'], c: C.ink, w: 3.5, rx: 12 }) + h.text(0, 15, a, { size: 42, fill: C[k] })) + (t >= 1 ? line(144 + b.reduce((n, [q]) => n + h.mathW(q, 42) + 4, 0) / 2, y + 15, 42, b) : '');
        }).join('');
        const a = seg(10, 0.5, 0.6), b = seg(10, 0.74, 0.84), X = 540;
        s += a > 0 ? h.pop(X, 60, a, h.rect(-72, -45, 144, 90, { fill: C.okL, c: C.ink, w: 4 }) + plant(-45, 2) + plant(0, 2) + plant(45, 2)) + say(X, 154, seg(10, 0.58, 0.66), '寬 −8 ✗', 42, C.no) : '';
        s += b > 0 ? h.pop(X, 264, b, h.rect(-45, 0, 90, 72, { fill: C.noL, c: C.no, w: 4, dash: '9 7' }) + h.rect(-45, -72, 90, 72, { fill: C.priL, c: C.ink, w: 4 })) + say(X, 384, seg(10, 0.84, 0.93), '步道 8 ✗', 42, C.no) : '';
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
