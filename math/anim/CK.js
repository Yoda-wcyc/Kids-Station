/* anim/CK.js — 🎬 CK 配方法：補上缺的那一角（八上 4-2）：x^{2}＋6x＝7，6 條平分兩邊、角落補 9、右邊也補 9 → (x＋3)^{2}＝16 → 1 或 −7；錯法只補左邊，天平歪掉。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, E = 1.25, Y0 = 76;                // 磁磚照 CA.js：1 的邊長、x 的長（不是整數倍），畫的時候放大 E 倍；圖從哪個高度開始
  const B = 6, K = 7, HF = B / 2, AD = HF * HF;            // x^{2}＋6x＝7；一邊 3 條；補 9
  const B2 = 10, U2 = 24, XL2 = 62;                        // 第 9 步 x^{2}＋10x，要放得下 10×10，磁磚縮小、比例一樣
  const S = {
    id: 'CK', title: '配方法：補上缺的那一角', icon: '🔲', H: 400, look: 2,
    key: { b: B, k: K, half: HF, add: AD, sum: 16, sol: [1, -7], b2: B2, add2: 25, bad2: 100, m: [-4, 1, 4, 5], u: U, xl: XL, u2: U2, xl2: XL2 },
    v0: { p: 0 },                                           // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: 'x^{2}＋6x＝7：左邊 1 塊大正方形加 6 條長條，跟右邊 7 小塊一樣大。x 還不知道，圖先隨便畫。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '把 6 條平分到兩邊，一邊 3 條。看起來快變成正方形了。', v: { p: 2 }, ms: 3400, lin: ['p'] },
      { t: '可是缺一個角！這個角的兩邊都是 3，要 3×3＝9 小塊才補得滿。', v: { p: 3 }, ms: 3000, lin: ['p'] },
      { t: '左邊補 9，右邊也要補 9，兩邊才會一樣大：7＋9＝16，所以 (x＋3)^{2}＝16。', v: { p: 4 }, ms: 5000, lin: ['p'] },
      { t: '錯法：只補左邊，寫成 (x＋3)^{2}＝7。左邊多了 9，天平歪了，不能這樣。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: 'x＋3 是 4 或 −4，因為平方都是 16。從 −3 出發，往右 4 到 1，往左 4 到 −7。', v: { p: 6 }, ms: 3800, lin: ['p'] },
      { t: '兩個都代回去檢查：1＋6＝7，49−42＝7，都對。', v: { p: 7 }, ms: 2800, lin: ['p'] },
      { t: '圖上把 x 縮成 1，兩個正方形就一樣大。邊長不會是負的，所以 −7 要靠算式找，別漏掉！', v: { p: 8 }, ms: 3200, lin: ['p'] },
      { t: '要補多少：x 前面的數先÷2，再平方。x^{2}＋10x 要補 5^{2}＝25，不是 10^{2}。', v: { p: 9 }, ms: 4800, lin: ['p'] },
      { t: '減的也一樣：x^{2}−4x＝1，兩邊加 4，變成 (x−2)^{2}＝5，所以 x＝2±√{5}。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      // p＝演到第幾步：seg＝第 n 步裡的一小段；on(a, b)＝第 a～b 步的場景。顏色：x^{2} 紫、6x 藍、原本的常數橘、補上的綠
      let Y = Y0;
      const C = h.C, c1 = h.clamp01, seg = (n, a, b) => c1((c1(v.p - n + 1) - a) / (b - a)), ez = t => t * t * (3 - 2 * t), on = (a, b) => (v.p > a - 1 || a === 1) && v.p <= b;
      const R = (n, f) => [...Array(n).keys()].map(f).join('');
      const say = (x, y, p, s, size, fill) => { const m = size * 0.35, o = { size, fill }; return p <= 0 ? '' : p >= 1 ? h.math(x, y, s, o) : h.pop(x, y - m, p, h.math(0, m, s, o)); };
      // 一條算式 [字, 顏色, 擠進來多少]：後來才補的那一塊會把兩旁推開
      const line = (y, size, ps, cx = 320) => { const W = ps.map(([s, , p = 1]) => (h.mathW(s, size) + 4) * ez(p)); let x = cx + 2 - W.reduce((a, b) => a + b, 0) / 2; return ps.map(([s, fill, p = 1], i) => { const g = h.math(x, y, s, { size, fill, anchor: 'start', op: c1(p * 10 - 9) }); x += W[i]; return g; }).join(''); };
      const tile = (x, y, w, ht, k, p = 1, lab = '') => { const z = h.back(p), F = { xx: C.purL, x: C.blueL, 1: C.priL, add: C.ok }[k]; return h.rect(x + w / 2 - (w / 2 - 1) * z, y + ht / 2 - (ht / 2 - 1) * z, (w - 2) * z, (ht - 2) * z, { fill: F, c: C.ink, w: 2.5, rx: 4 }) + (!lab || p <= 0.6 ? '' : k === 'xx' ? line(y + ht / 2 + 14, 46, [['x', C.pur], ['^{2}', C.pur]], x + w / 2) : h.math(x + w / 2, y + ht / 2 + 12, lab, { size: 32, fill: { x: C.blue, 1: C.pri, add: h.T.on }[k] })); };
      // x^{2}＋b 條；後一半從最外面那條開始，一條一條繞到下面躺平
      const shape = (x0, X, u, b, pop, mv, lab) => tile(x0, Y, X, X, 'xx', 1, X > 80 ? lab : '') + R(b, i => {
        const f = b / 2, t = i < f ? 0 : mv(i), a = [x0 + X + (i + 0.5) * u, Y + X / 2], z = [x0 + X / 2, Y + X + (i - f + 0.5) * u];
        if (t <= 0) return tile(a[0] - u / 2, Y, u, X, 'x', pop(i), lab);
        if (t >= 1) return tile(x0, z[1] - u / 2, X, u, 'x', 1, lab);
        const c = [a[0] + 10, z[1] + 60], m = h.mix(h.mix(a, c, t), h.mix(c, z, t), t);
        return h.g(1, tile(-u / 2, -X / 2, u, X, 'x'), `translate(${m[0].toFixed(1)} ${m[1].toFixed(1)}) rotate(${(90 * t).toFixed(1)})`);
      });
      const u = U * E, one = (x, i, k, p) => tile(x + i % 4 * u, Y + Math.floor(i / 4) * u, u, u, k, p, '1'), cell = i => [i % HF * u, Math.floor(i / HF) * u], yes = () => 1;
      const eq = k => line(52, 48, [['x', C.pur], ['^{2}', C.pur], ['＋6x', C.blue], ['＋9', C.ok, k], ['＝'], ['7', C.pri], ['＋9', C.ok, k]]);
      let s = h.band(-60, C.okL);

      if (on(1, 4)) {
        Y = Y0 + 56 * (1 - ez(seg(2, 0, 0.12)));   // 第 1 步放中間一點，要往下排才升上去
        const q = ez(seg(2, 0.78, 0.92)), x0 = h.lerp(14, 58, q), XR = h.lerp(450, 400, q), X = XL * E, cx = x0 + X, cy = Y + X, add = i => seg(4, 0.03 + i * 0.055, 0.09 + i * 0.055), end = seg(4, 0.86, 0.92), three = v.p > 3 ? 0 : seg(3, 0.62, 0.72);
        s += (end > 0 ? say(320, 52, end, '(x＋3)^{2}＝16', 50) : eq(seg(4, 0.57, 0.65))) + shape(x0, X, u, B, i => seg(1, 0.05 + i * 0.07, 0.13 + i * 0.07), i => ez(seg(2, 0.02 + (B - 1 - i) * 0.24, 0.26 + (B - 1 - i) * 0.24)), 'x');
        s += say(h.lerp(426, 354, q), Y + 60, seg(1, 0.48, 0.54), '＝', 40) + R(K, i => one(XR, i, '1', seg(1, 0.54 + i * 0.035, 0.6 + i * 0.035)));
        s += R(AD, i => { const [a, b] = cell(i), z = add(i); return (z > 0 ? '' : h.rect(cx + a + 4, cy + b + 4, u - 8, u - 8, { c: C.no, w: 3.5, dash: '6 5', op: seg(3, 0.04 + i * 0.06, 0.08 + i * 0.06) })) + tile(cx + a, cy + b, u, u, 'add', z, '1') + one(XR, K + i, 'add', z); });
        s += v.p > 1 ? '' : say(320, 376, seg(1, 0.86, 0.96), 'x 還不知道，先隨便畫', 38, C.pur);
        s += v.p > 2 ? '' : say(320, 376, seg(2, 0.9, 1), '一邊 3 條', 42, C.blue);
        s += three ? h.span(cx, cx + 3 * u, cy + 3 * u + 10, '3', { down: 1, size: 38, c: C.no, op: three }) + h.path(`M${cx + 3 * u + 2} ${cy}h8v${3 * u}h-8`, { c: C.no, w: 2.5, op: three }) + h.text(cx + 3 * u + 28, cy + 1.5 * u + 13, '3', { size: 38, fill: C.no, op: three }) + say(496, 280, seg(3, 0.78, 0.9), '3×3＝9 小塊', 40, C.no) : '';
        s += h.g(seg(4, 0.93, 0.99), h.span(x0, cx + 3 * u, cy + 3 * u + 10, 'x＋3', { down: 1, size: 38 }) + h.span(XR, XR + 4 * u, Y + 4 * u + 10, '4', { down: 1, size: 38 }));
      }

      if (on(5, 5)) {   // 天平：9 只掉在左邊
        const fall = seg(5, 0.03, 0.3) ** 2, th = -11 * h.back(seg(5, 0.3, 0.54)), O = [320, 262], a = h.rot([130, 262], O, th), b = h.rot([510, 262], O, th), bad = seg(5, 0.72, 0.8);
        const pan = p => h.seg(p, [p[0], p[1] - 16], { w: 5 }) + h.line(p[0] - 105, p[1] - 16, p[0] + 105, p[1] - 16, { w: 7 }), box = (x, y, w, ht, t, fill, c) => h.rect(x - w / 2, y - ht, w, ht, { fill, c: C.ink, w: 3.5, rx: 8 }) + line(y - ht / 2 + 15, 42, t.map(q => [q, c]), x);
        s += h.poly([O, [280, 338], [360, 338]], { fill: C.paper, c: C.ink, w: 4 }) + h.seg(a, b, { w: 8 }) + pan(a) + pan(b) + box(a[0], a[1] - 20, 170, 66, ['x', '^{2}', '＋6x'], C.blueL, C.blue) + box(b[0], b[1] - 20, 100, 66, ['7'], C.priL, C.pri);
        s += box(a[0], h.lerp(130, a[1] - 86, fall), 104, 60, ['＋9'], C.ok, h.T.on);
        s += (bad > 0 ? say(370, 58, bad, '(x＋3)^{2}＝7 ✗', 50, C.no) : fall < 1 ? line(58, 48, [['x'], ['^{2}'], ['＋6x＝7']], 400) : '') + say(320, 386, seg(5, 0.86, 0.96), '左邊多了 9', 42, C.no);
      }

      if (on(6, 7)) {   // 從 −3 往右 4、往左 4；第 7 步代回去
        const L = h.axis(50, 590, 236, -8, 2), a = 4 * ez(seg(6, 0.24, 0.44)), b = 4 * ez(seg(6, 0.5, 0.7)), six = v.p <= 6, card = (x, w, d, p, ps) => p <= 0 ? '' : h.pop(L.x(d), 214, p, h.poly([[-13, -36], [13, -36], [0, -14]], { fill: C.ink }) + h.rect(x - w / 2 - L.x(d), -110, w, 72, { fill: C.paper, c: C.ink, w: 3.5, rx: 12 }) + line(-60, 40, ps, x - L.x(d)));
        s += L.draw({ size: 34 }) + L.dot(-3, '', { open: 1, c: C.pur, r: 10 });
        if (six) s += line(52, 50, [['(x＋3)^{2}＝16']]) + say(320, 112, seg(6, 0.05, 0.14), 'x＋3＝4 或 x＋3＝−4', 40, C.pur) + (a > 0.4 ? L.hop(-3, -3 + a, a >= 4 ? '＋4' : '', { ht: 36, size: 38 }) : '') + (b > 0.4 ? L.hop(-3, -3 - b, b >= 4 ? '−4' : '', { ht: 36, size: 38, c: C.pri }) : '') + say(320, 362, seg(6, 0.82, 0.92), 'x＝1 或 x＝−7', 50, C.ok);
        else s += eq(0) + card(484, 270, 1, seg(7, 0.08, 0.2), [['1', C.pur], ['＋6', C.blue], ['＝'], ['7', C.pri], [''], [''], ['✓', C.ok]]) + card(152, 284, -7, seg(7, 0.42, 0.54), [['49', C.pur], ['−42', C.blue], ['＝'], ['7', C.pri], [''], [''], ['✓', C.ok]]) + say(320, 362, seg(7, 0.78, 0.9), '兩個都對', 48, C.ok);
        s += L.dot(1, '', { c: C.ok, r: 13, op: seg(6, 0.43, 0.46) }) + L.dot(-7, '', { c: C.ok, r: 13, op: seg(6, 0.69, 0.72) });
      }

      if (on(8, 8)) {   // 把 x 縮到真的長度 1：兩邊都是 4×4
        const X = h.lerp(XL * E, u, ez(seg(8, 0.01, 0.46))), done = seg(8, 0.54, 0.64);
        s += (done > 0 ? say(320, 52, done, 'x＝1，一樣大', 48, C.ok) : line(52, 50, [['(x＋3)^{2}＝16']])) + shape(58, X, u, B, yes, yes, 'x') + R(AD, i => { const [a, b] = cell(i); return tile(58 + X + a, Y0 + X + b, u, u, 'add', 1, '1'); }) + say(354, 136, 1, '＝', 40) + R(K + AD, i => one(400, i, i < K ? '1' : 'add', 1));
        s += h.g(done, h.span(58, 58 + 4 * u, Y0 + 4 * u + 10, 'x＋3＝4', { down: 1, size: 38 }) + h.span(400, 400 + 4 * u, Y0 + 4 * u + 10, '4', { down: 1, size: 38 })) + say(320, 374, seg(8, 0.8, 0.92), 'x＝−7 圖上畫不出來', 42, C.no);
      }

      if (on(9, 9)) {   // 一邊 5 條，角落 5×5；沒有先÷2 就會補成 10×10
        const f = B2 / 2, X = XL2 * E, w = U2 * E, x0 = 16, cx = x0 + X, R1 = 516, bad = ez(seg(9, 0.76, 0.88)), five = seg(9, 0.33, 0.38);
        Y = 12; const cy = Y + X;
        s += line(60, 48, [['x', C.pur], ['^{2}', C.pur], ['＋10x', C.blue]], R1) + shape(x0, X, w, B2, yes, i => ez(seg(9, 0.02 + (B2 - 1 - i) * 0.06, 0.12 + (B2 - 1 - i) * 0.06)), '') + R(f * f, i => tile(cx + i % f * w, cy + Math.floor(i / f) * w, w, w, 'add', seg(9, 0.48 + i * 0.006, 0.52 + i * 0.006)));
        s += h.g(five, h.span(cx, cx + f * w, cy + f * w + 10, '5', { down: 1, size: 40, c: C.blue }) + h.path(`M${cx + f * w + 2} ${cy}h8v${f * w}h-8`, { c: C.blue, w: 2.5 }) + h.text(cx + f * w + 28, cy + f * w / 2 + 14, '5', { size: 40, fill: C.blue }));
        s += h.rect(cx, cy, B2 * w * bad, B2 * w * bad, { c: C.no, w: 5, dash: '9 7' }) + say(R1, 142, seg(9, 0.36, 0.44), '10÷2＝5', 46, C.blue) + say(R1, 222, seg(9, 0.65, 0.72), '補 5^{2}＝25', 46, C.ok) + say(R1, 330, seg(9, 0.9, 0.98), '不是補 10^{2}', 42, C.no);
      }

      if (on(10, 10)) {
        const L = h.axis(50, 590, 236, -2, 6), r = Math.sqrt(5) * ez(seg(10, 0.6, 0.8)), end = seg(10, 0.6, 0.8) >= 1, k = seg(10, 0.24, 0.32), sq = seg(10, 0.46, 0.53);
        s += (sq > 0 ? say(320, 60, sq, '(x−2)^{2}＝5', 52) : line(60, 50, [['x', C.pur], ['^{2}', C.pur], ['−4x', C.blue], ['＋4', C.ok, k], ['＝'], ['1', C.pri], ['＋4', C.ok, k]]) + say(320, 128, seg(10, 0.03, 0.11), '−4÷2＝−2，(−2)^{2}＝4', 42, C.ok)) + L.draw({ size: 34 }) + L.dot(2, '', { open: 1, c: C.pur, r: 10, op: seg(10, 0.52, 0.56) });
        s += r > 0.35 ? L.hop(2, 2 + r, end ? '＋√{5}' : '', { ht: 40, size: 38 }) + L.hop(2, 2 - r, end ? '−√{5}' : '', { ht: 40, size: 38, c: C.pri }) : '';
        s += (r > 0.01 ? L.dot(2 + r, '', { c: C.ok, r: 13 }) + L.dot(2 - r, '', { c: C.ok, r: 13 }) : '') + say(320, 366, seg(10, 0.86, 0.96), 'x＝2±√{5}', 54, C.ok);
      }
      return s;
    },
    prac: [
      { q: 'x^{2}＋14x＋□ 要變成完全平方，□ 是？', calc: { f: 'add', b: 14 }, opts: ['196', '7', '28', '49'], ans: 3,
        why: '14÷2＝7，7^{2}＝49。196 是沒有先÷2，直接算 14^{2}；7 是÷2 之後忘了平方；28 是沒有先÷2，又把平方當成×2，算成 14×2。' },
      { q: 'x^{2}＋8x＝9 的解是？', calc: { f: 'solve', b: 8, k: 9 }, opts: ['只有 1', '1 或 −9', '−1 或 −7', '9 或 −1'], ans: 1,
        why: '兩邊都加 16：(x＋4)^{2}＝25，x＋4＝5 或 −5，所以是 1 或 −9。只有 1 是只取正的，漏了 −9；−1 或 −7 是只補左邊，變成 (x＋4)^{2}＝9；9 或 −1 是 4 沒有變號，算成 4＋5 和 4−5。' },
      { q: 'x^{2}−6x＝2 配方成 (x−3)^{2}＝□，□ 是多少？', calc: { f: 'rhs', b: -6, k: 2 }, fields: [{ t: 'num' }], ans: [11],
        why: '6÷2＝3，3^{2}＝9，兩邊都加 9：2＋9＝11。寫 2 是只補左邊，右邊忘了補；寫 38 是 6 沒有先÷2 就平方，加了 36。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CK = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
