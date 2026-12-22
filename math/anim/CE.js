/* anim/CE.js — 🎬 CE 根式的運算（八上 2-2）：面積 12 的正方形切成 4 塊面積 3 → √12＝2√3；邊接起來是加法、鋪長方形是乘法、倒過來是除法；√12＋√3 不是 √15。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = 12, B = 3, M = 2;                      // √12＝2√3：面積 12 的正方形，一邊排 2 塊面積 3 的
  const K = 120, X0 = 60, BY = 316, K2 = 140;      // √3 畫幾點、第 1～4 步正方形的左下角、第 7～8 步的 √3
  const S = {
    id: 'CE', title: '根式：√12 就是 2√3', icon: '🧮', H: 400,
    key: { a: A, b: B, m: M, wrong: 4, wrongArea: 48, sum: 3, bad: A + B, area: 6, k: K, k2: K2 },
    // p＝場景（1 切正方形、2 加法、3 乘除、4 算式）
    v0: { p: 1, in: 0, cut: 0, two: 0, big: 0, add: 0, bad: 0, mul: 0, div: 0, frac: 0 },
    steps: [
      { t: '這個正方形的面積是 12，所以邊長是 √{12}。', v: { in: 1 } },
      { t: '橫的、直的各切一半，變成 4 塊。每塊面積是 12÷4＝3，邊長是 √{3}。', v: { cut: 1 }, ms: 1600 },
      { t: '看下面這條邊：剛好排 2 段 √{3}，所以 √{12}＝2√{3}。', v: { two: 1 }, ms: 1600 },
      { t: '別寫成 4√{3}！4 是全部的塊數，一邊只有 2 塊；邊長 4√{3} 的正方形，面積有 48。', v: { big: 1 }, ms: 1800 },
      { t: '加法：√{12} 是 2 段 √{3}，再接 1 段 √{3}，一共 3 段，就是 3√{3}。', v: { p: 2, add: 1 }, ms: 2000 },
      { t: '√{12}＋√{3} 會是 √{15} 嗎？接起來約 5.2，√{15} 只有約 3.9，根號裡的數不能直接加。', v: { bad: 1 }, ms: 1800 },
      { t: '乘法可以合起來：寬 √{12}、高 √{3}，剛好是 2 塊面積 3，√{12}×√{3}＝√{36}＝6。', v: { p: 3, mul: 1 }, ms: 2200 },
      { t: '除法倒過來：面積 6、高 √{3}，寬是多少？切成 2 塊面積 3 的正方形，寬就是 2√{3}。', v: { div: 1 }, ms: 3000 },
      { t: '[[6/√{3}]] 上下都乘 √{3}，變成 [[6√{3}/3]]＝2√{3}。分母的根號不見了，大小沒變。', v: { p: 4, frac: 1 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2);
      const T = (x, y, s, z, o) => h.math(x, y, s, Object.assign({ size: z || 26 }, o)), L_ = { anchor: 'start' };
      // 括線＋數學式；down＝放在下面
      const br = (x1, x2, y, s, o = {}) => { const d = o.down ? -8 : 8; return h.g(o.op, h.path(`M${x1.toFixed(1)} ${y + d}V${y}H${x2.toFixed(1)}V${y + d}`, { c: o.c || C.ink, w: 2.5 }) + T((x1 + x2) / 2, o.down ? y + 36 : y - 9, s, 28, { fill: o.c })); };
      let s = '';

      if (on(1)) {
        const k = h.lerp(K, K / 2, v.big), gap = 8 * v.cut * (1 - v.big), side = M * k + gap, b = c1(v.big * 3 - 2), o4 = c1(1 - v.big * 3);
        let g = '';
        // 錯法：4×4 塊
        for (let i = 0; i < 16; i++) { const c = i % 4, r = i >> 2; if (c > 1 || r > 1) g += h.rect(X0 + c * k, BY - (r + 1) * k, k, k, { fill: C.noL, c: C.no, w: 2, op: b }) + T(X0 + (c + 0.5) * k, BY - (r + 0.5) * k + 9, '3', 24, { op: half(b) }); }
        for (let i = 0; i < 4; i++) { const c = i % 2, r = i >> 1, x = X0 + c * (k + gap), y = BY - (r + 1) * k - r * gap; g += h.rect(x, y, k, k, { fill: C.purL, c: v.cut > 0.01 ? C.pur : 'none', w: 3 }) + T(x + k / 2, y + k / 2 + 10, '面積 3', 26, { op: half(v.cut) * o4 }) + T(x + k / 2, y + k / 2 + 9, '3', 24, { op: half(b) }); }
        g += h.rect(X0, BY - side, side, side, { c: C.pur, w: 4, op: 1 - v.cut }) + T(X0 + side / 2, BY - side / 2 + 10, '面積 12', 32, { op: off(v.cut) });
        g += br(X0, X0 + side * v.in, BY - side - 14, '√{12}', { c: C.pur, op: o4 * half(v.in) });
        g += h.g(half(v.cut) * o4, [0, 1].map(i => br(X0 + i * (k + gap), X0 + i * (k + gap) + k, BY + 14, '√{3}', { down: 1, c: C.pri })).join(''));
        // 兩段 √3 一段一段量過去
        g += h.g(o4, [0, 1].map(i => { const t = c1(v.two * 2 - i), x = X0 + i * (k + gap); return t > 0.01 ? h.line(x, BY, x + k * t, BY, { c: C.pri, w: 9 }) : ''; }).join(''));
        g += T(340, 190, '邊長＝√{12}', 32, { ...L_, op: off(v.cut) * half(v.in) });
        g += h.g(half(v.cut) * off(v.two), T(340, 130, '切成 4 塊', 30, L_) + T(340, 190, '12÷4＝3', 32, L_) + T(340, 250, '每塊邊長 √{3}', 30, L_));
        g += h.g(half(v.two) * o4, T(340, 150, '一邊排 2 段 √{3}', 28, L_) + h.rect(336, 186, 262, 80, { fill: C.priL, c: C.pri, w: 3, rx: 14 }) + T(467, 239, '√{12}＝2√{3}', 36));
        g += h.g(half(v.big), T(340, 110, '✗ 4√{3}', 36, { ...L_, fill: C.no }) + T(340, 170, '邊長 4√{3} 有 16 塊', 26, L_) + T(340, 220, '16×3＝48', 30, L_) + T(340, 280, '面積不是 12', 28, { ...L_, fill: C.no }) + br(X0, X0 + 4 * k, BY + 14, '4√{3}', { down: 1, c: C.no }));
        s += h.g(on(1), g);
      }

      if (on(2)) {
        const x0 = 60, u = K / Math.sqrt(B), t = c1(v.add * 1.6), bx = h.lerp(500, x0 + 2 * K, t), by = h.lerp(290, 104, v.bad), sqOp = off(v.bad), o6 = half(v.bad);
        const blk = (x, y, f, c) => h.rect(x, y, K, K, { fill: f, c, w: 3 }) + T(x + K / 2, y + K / 2 + 10, '3', 28);
        let g = h.g(sqOp, [0, 1, 2, 3].map(i => blk(x0 + (i % 2) * K, 290 - (1 + (i >> 1)) * K, C.purL, C.pur)).join('') + blk(bx, 290 - K, C.priL, C.pri));
        g += h.line(x0, by, x0 + 2 * K, by, { c: C.pur, w: 9 }) + h.line(bx + 5, by, bx + K, by, { c: C.pri, w: 9 }) + h.line(x0 + K, by - 9, x0 + K, by + 9, { w: 3 }) + h.line(x0 + 2 * K, by - 9, x0 + 2 * K, by + 9, { w: 3 });
        g += h.g(sqOp, T(x0 + K, 328, '√{12}', 28, { fill: C.pur }) + T(bx + K / 2, 328, '√{3}', 28, { fill: C.pri }));
        g += br(x0, x0 + 3 * K, 344, '3√{3}', { down: 1, op: half(v.add) * sqOp });
        g += h.g(half(v.add) * sqOp, T(350, 64, '√{12}＋√{3}', 28, L_) + T(350, 106, '＝2√{3}＋√{3}', 28, L_) + T(350, 148, '＝3√{3}', 32, { ...L_, fill: C.pri }));
        // 錯法：跟 √15 比長短
        const L = h.axis(x0, x0 + 6 * u, 268, 0, 6), r15 = Math.sqrt(A + B), k15 = c1(v.bad * 2.5 - 1.5);
        g += h.g(o6, L.draw({ size: 24 }) + T(x0 + 1.5 * K, 78, '√{12}＋√{3} 約 5.2', 28) + (k15 > 0 ? h.line(x0, 200, x0 + r15 * u * k15, 200, { c: C.no, w: 9 }) : '') + T(x0 + r15 * u / 2, 174, '√{15} 約 3.9', 28, { fill: C.no }) + h.line(L.x(3 * Math.sqrt(B)), 120, L.x(3 * Math.sqrt(B)), 256, { c: C.pri, dash: '6 6', w: 2.5 }) + h.line(L.x(r15), 214, L.x(r15), 256, { c: C.no, dash: '6 6', w: 2.5, op: half(k15) })
          + h.rect(90, 322, 460, 62, { fill: C.noL, c: C.no, w: 3, rx: 12 }) + T(320, 365, '✗ √{12}＋√{3}＝√{15}', 32));
        s += h.g(on(2), g);
      }

      if (on(3)) {
        // 乘：先拉出寬，再切成兩塊；除：先合回一塊面積 6，再切開
        const w = 2 * K2 * c1(v.mul * 2), d = v.div, cut = d < 0.4 ? half(v.mul) * c1(1 - d * 4) : c1((d - 0.6) * 4), gap = d > 0.4 ? 10 * cut : 0, x = 180 - gap / 2, y = 84, old = c1(1 - d * 4), nw = c1((d - 0.3) * 6), end = c1((d - 0.75) * 4);
        let g = w > 1 ? h.rect(x, y, w, K2, { fill: C.purL, c: C.pur, w: 4, op: 1 - cut }) : '';
        g += h.g(cut, [0, 1].map(i => h.rect(x + i * (K2 + gap), y, K2, K2, { fill: i ? C.priL : C.purL, c: i ? C.pri : C.pur, w: 4 }) + T(x + i * (K2 + gap) + K2 / 2, y + K2 / 2 + 10, '面積 3', 28, { op: half(cut) })).join(''));
        g += T(150, y + K2 / 2 + 10, '√{3}', 30, { op: c1(v.mul * 2) });
        g += br(180, 460, y - 14, '√{12}', { c: C.pur, op: half(v.mul) * old });
        g += h.g(half(v.mul) * old, h.rect(100, 274, 440, 66, { fill: C.okL, c: C.ok, w: 3, rx: 12 }) + T(320, 319, '√{12}×√{3}＝√{36}＝6', 34) + T(320, 380, '2 塊面積 3，一共是 6', 26));
        g += T(320, y + K2 / 2 + 10, '面積 6', 32, { op: nw * c1(1 - cut * 2) }) + br(x, x + 2 * K2 + gap, y - 14, '寬 ？', { op: nw * c1(1 - (d - 0.65) * 10) });
        g += h.g(end, br(x, x + 2 * K2 + gap, y - 14, '2√{3}', { c: C.pri }) + [0, 1].map(i => br(x + i * (K2 + gap), x + i * (K2 + gap) + K2, y + K2 + 14, '√{3}', { down: 1 })).join('') + h.rect(160, 302, 320, 70, { fill: C.okL, c: C.ok, w: 3, rx: 12 }) + T(320, 349, '6÷√{3}＝2√{3}', 36));
        s += h.g(on(3), g);
      }

      if (on(4)) {
        const e = v.frac, a = c1(e * 2.2), b = c1(e * 4 - 2), c = c1(e * 4 - 3), cx = h.lerp(360, 178, a), y = 106;
        let g = T(116, y - 14, '6', 38) + T(116, y + 44, '√{3}', 38) + h.line(84, y, h.lerp(150, 228, a), y, { w: 3.5 });
        g += h.g(c1(a * 3), T(cx, y - 14, '×√{3}', 34, { fill: C.pri }) + T(cx, y + 44, '×√{3}', 34, { fill: C.pri }));
        g += T(238, y + 12, '＝[[6√{3}/3]]', 38, { ...L_, op: b }) + T(372, y + 12, '＝2√{3}', 38, { ...L_, fill: C.ok, op: c });
        // 還是同一個長方形
        const k = 110, x = 210, ry = 210;
        g += [0, 1].map(i => h.rect(x + i * k, ry, k, k, { fill: i ? C.priL : C.purL, c: i ? C.pri : C.pur, w: 3 }) + T(x + (i + 0.5) * k, ry + k / 2 + 10, '3', 28)).join('') + T(180, ry + k / 2 + 10, '√{3}', 28) + br(x, x + 2 * k, ry + k + 14, '2√{3}', { down: 1, c: C.ok, op: c }) + T(540, ry + 48, '寬一樣', 28, { op: c }) + T(540, ry + 88, '大小沒變', 28, { op: c });
        s += h.g(on(4), g);
      }
      return s;
    },
    prac: [
      { q: '√{18} 化簡是？', calc: { f: 'simp', n: 18 }, opts: ['9√{2}', '2√{3}', '3√{2}', '9'], ans: 2,
        why: '18＝9×2，9 開根號是 3，搬到外面，所以是 3√{2}。9√{2} 是 9 沒開根號就搬出來；2√{3} 是裡面、外面的數放反了；9 是算成 18÷2。' },
      { q: '√{27}＋√{12}＝？', calc: { f: 'add', a: 27, b: 12 }, opts: ['5√{3}', '√{39}', '5√{6}', '6√{3}'], ans: 0,
        why: '√{27}＝3√{3}、√{12}＝2√{3}，3 段加 2 段，是 5√{3}。√{39} 是把裡面的數直接相加；5√{6} 是外面加了，裡面也加；6√{3} 是把外面的 3 和 2 用乘的。' },
      { q: '[[10/√{5}]] 化簡是？', calc: { f: 'rat', a: 10, b: 5 }, opts: ['2', '10√{5}', '√{2}', '2√{5}'], ans: 3,
        why: '上下都乘 √{5}：[[10√{5}/5]]＝2√{5}。2 是沒看到根號，直接 10÷5；10√{5} 是上下都乘了，卻忘了再除以分母的 5；√{2} 是 10 沒有根號，卻放進根號裡一起除。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CE = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
