/* anim/DA.js — 🎬 DA 連比（九上 1-1）：紅：白＝2：3、白：藍＝4：5，中間的白珠先變一樣多（12 顆）才能接 → 8：12：15；700 顆照比分；甲×2＝乙×3 → 甲：乙＝3：2。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：兩串珠子整串往下複製成 4 串、3 串，白珠轉個方向疊起來；最後甲乙切格子比。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const TOP = [2, 3], BOT = [4, 5], MID = 12, NT = MID / TOP[1], NB = MID / BOT[0];   // 上排複製幾組、下排複製幾組
  const ALL = [TOP[0] * NT, MID, BOT[1] * NB], SUM = ALL[0] + ALL[1] + ALL[2], TOTAL = 700, ONE = TOTAL / SUM;
  const BAD = [2, 3, 5], B1 = TOTAL / 10;           // 錯的 2：3：5，一份 70
  const S = {
    id: 'DA', title: '連比：中間那個先變一樣', icon: '📿', H: 384, look: 2,
    key: { top: TOP, bot: BOT, mid: MID, all: ALL, total: TOTAL, one: ONE, bad: BAD, badOne: B1, p2: 17 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '紅珠：白珠＝2：3，白珠：藍珠＝4：5。那紅：白：藍是多少？', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '直接接成 2：3：5 可以嗎？把白珠對齊看看，上面 3 顆、下面 4 顆，對不上。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '問題在中間的白珠：上面算 3 份，下面算 4 份。要先變成一樣多，3 和 4 都能變成 12。', v: { p: 3 }, ms: 3000, lin: ['p'] },
      { t: '上排整組複製成 4 組，變成 8：12。每一組都是 2：3，所以比沒有變。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: '下排整組複製成 3 組，變成 12：15，比也沒有變。現在兩排都有 12 顆白珠。', v: { p: 5 }, ms: 4200, lin: ['p'] },
      { t: '同色的排在一起，再把兩排的 12 顆白珠疊起來。接好了，紅：白：藍＝8：12：15。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '一共 700 顆：8＋12＋15＝35 份，一份是 700÷35＝20 顆。紅 160、白 240、藍 300 顆。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '用錯的 2：3：5 去分，會變成白 210、藍 350。210：350＝3：5，不是題目說的 4：5。', v: { p: 8 }, ms: 4600, lin: ['p'] },
      { t: '換一種：甲的 2 倍＝乙的 3 倍。兩條一樣長，都分成 6 格，甲占 3 格、乙占 2 格，所以甲：乙＝3：2。', v: { p: 9 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); }, L = h.lerp;
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (x, y, a, s, z, c) => pop(x, y, at(t, a, a + 0.1), s, z, c);
      const COL = [C.no, C.paper, C.blue], bead = (x, y, r, k, p = 1) => { const b = (a, q) => h.circ(a, q, r, { fill: COL[k], c: C.ink, w: 3 }); return p >= 1 ? b(x, y) : h.pop(x, y, p, b(0, 0)); };   // k：0 紅、1 白、2 藍
      const range = n => Array.from({ length: n }, (_, i) => i), many = (n, f) => range(n).map(f).join('');
      let s = h.band(0, C.okL);
      if (N < 4) {   // 兩串珠子：上面紅白、下面白藍；第 2 步推到白珠對齊
        const P = 56, X = n => 320 + (n - 5) * P, Y1 = 112, Y2 = 236, off = N === 1 ? 1 : N === 2 ? 1 - E(t, 0, 0.4) : 0, dim = N === 3 ? L(1, 0.55, at(t, 0, 0.1)) : 1;
        const string = (n0, n, w, k, dx, y, d) => h.line(X(n0) + dx - 30, y, X(n0 + n - 1) + dx + 30, y, { w: 4 }) + many(n, i => (dim < 1 ? h.circ(X(n0 + i) + dx, y, 24, { fill: C.okL }) : '') + h.g((i < w ? k : k + 1) === 1 ? 1 : dim, bead(X(n0 + i) + dx, y, 24, i < w ? k : k + 1, N === 1 ? at(t, d + i * 0.045, d + i * 0.045 + 0.1) : 1)));
        if (N === 2) s += [2, 3, 4].map(n => h.line(X(n), Y1, X(n), L(Y1, Y2, E(t, 0.42 + (n - 2) * 0.06, 0.5 + (n - 2) * 0.06)), { c: C.pur, w: 5, dash: '9 8', op: at(t, 0.42 + (n - 2) * 0.06, 0.44 + (n - 2) * 0.06) })).join('');
        s += string(0, 5, TOP[0], 0, 3 * P * off, Y1, -0.06) + string(2, 9, BOT[0], 1, -P * off, Y2, 0.1);
        if (N < 3) s += pop(320, 44, 1, '紅：白＝2：3', 40) + pop(320, 304, N === 1 ? at(t, 0.2, 0.3) : 1, '白：藍＝4：5', 40);
        if (N === 1) s += say(320, 356, 0.8, '紅：白：藍＝？', 44);
        if (N === 2) s += h.g(at(t, 0.64, 0.7), h.circ(X(5), Y1, 24, { fill: 'none', c: C.no, w: 5 }) + h.circ(X(5), Y2, 29, { fill: 'none', c: C.no, w: 5 })) + say(X(5), Y1, 0.66, '？', 36, C.no) + say(320, 356, 0.8, '不能接成 2：3：5', 42, C.no);
        if (N === 3) s += h.span(X(2) - 24, X(4) + 24, 72, '3 份', { size: 40, c: C.pur, op: at(t, 0, 0.08) }) + h.span(X(2) - 24, X(5) + 24, 276, '4 份', { down: 1, size: 40, c: C.pur, op: at(t, 0.1, 0.2) }) + say(170, 354, 0.45, '3×4＝12', 44, C.pur) + say(470, 354, 0.7, '4×3＝12', 44, C.pur);
      } else if (N < 6) {   // 整串往下複製：上面 4 串、下面 3 串；鏡頭拉遠一點才放得下
        const z = N === 4 ? E(t, 0, 0.16) : 1, P = L(56, 40, z), X = n => L(320 + (n - 5) * 56, 44 + 40 * n, z), r = L(24, 17, z), X9 = 550;
        // 第 g 串從上一串滑下來；done＝已經落定幾串
        const when = g => 0.2 + (g - 1) * 0.18, rows = (n, on, n0, w, len, k, y0, yy) => range(n).reverse().map(g => {
          if (g && on < when(g)) return ''; const y = L(y0, yy, z) + 40 * (g ? g - 1 + E(on, when(g), when(g) + 0.13) : 0);
          return h.line(X(n0) - P * 0.55, y, X(n0 + len - 1) + P * 0.55, y, { w: 3 }) + many(len, i => bead(X(n0 + i), y, r, i < w ? k : k + 1));
        }).join(''), done = (n, on) => range(n).filter(g => !g || on >= when(g) + 0.13).length;
        const a = N === 4 ? t : 9, b = N === 5 ? t : 0;
        s += rows(NT, a, 0, TOP[0], 5, 0, 112, 40) + rows(NB, b, 2, BOT[0], 9, 1, 236, 230);
        s += (N === 4 ? say(400, 40, 0.1, done(NT, t) + ' 組', 40, C.pur) + say(400, 154, 0.88, '都是 2：3', 34, C.pur) : '') + pop(400, 98, N === 4 ? at(t, 0.76, 0.86) : 1, '8：12', 46);
        if (N === 5) s += say(X9, 214, 0, done(NB, t) + ' 組', 40, C.pur) + say(X9, 266, 0.58, '12：15', 42) + say(X9, 316, 0.68, '都是 4：5', 32, C.pur) + h.g(at(t, 0.8, 0.86), h.rect(104, 20, 120, 160, { c: C.ok, w: 6, rx: 14 }) + h.rect(104, 210, 160, 120, { c: C.ok, w: 6, rx: 14 })) + say(260, 357, 0.84, '都有 12 顆白珠', 40, C.ok);
      } else if (N < 8) {   // 接起來：下面第 4 欄的白珠先繞下去排成第 4 列，整塊再直直往上，蓋住上面的 12 顆
        const turn = N === 6 ? E(t, 0, 0.2) * 4 : 4, up = N === 6 ? E(t, 0.24, 0.44) : 1, m = N === 6 ? E(t, 0.46, 0.62) : 1, cx = [120, 254, 454], k7 = [0.42, 0.6, 0.78];
        const R = k => L(17, 19, m) * (N === 7 ? 1 + 0.16 * Math.sin(Math.PI * at(t, k7[k], k7[k] + 0.12)) : 1), fx = i => i < 2 ? 98 + 44 * i : 122 + 44 * i;
        const top = (i, g, y0 = 40) => [L(44 + 40 * i, fx(i), m), L(y0 + 40 * g, 86 + 44 * g, m)], low = L(230, 40, up);
        s += many(NT, g => many(5, i => bead(...top(i, g), R(i < 2 ? 0 : 1), i < 2 ? 0 : 1))) + many(NB, g => many(5, i => bead(L(284 + 40 * i, 366 + 44 * i, m), L(230 + 40 * g, 108 + 44 * g, m), R(2), 2)));
        s += many(NB, g => many(4, j => { const dn = j < 3 ? 0 : Math.min(turn, 3 - g), lf = j < 3 ? 0 : Math.max(0, turn - (3 - g)); return bead(...top(2 + j - lf, g + dn, low), R(1), 1); }));
        const nm = ['紅', '白', '藍'], cl = [C.no, C.ink, C.blue];
        if (N === 6) s += nm.map((x, i) => say(cx[i], 36, 0.56, x, 42, cl[i])).join('') + ALL.map((n, i) => say(cx[i], 270, 0.64 + i * 0.06, n, 48, cl[i])).join('') + say(320, 338, 0.84, '紅：白：藍＝8：12：15', 44);
        else s += say(320, 34, 0, '8＋12＋15＝35 份', 42) + say(320, 358, 0.2, '1 份：700÷35＝20 顆', 38, C.pur) + ALL.map((n, i) => say(cx[i], 262, k7[i], n + '×20', 34, cl[i]) + say(cx[i], 309, k7[i] + 0.08, n * ONE, 48, cl[i])).join('');
      } else if (N === 8) {   // 錯的 2：3：5：一顆珠子當 70 顆
        const X = i => 122 + 62 * i, Y = [94, 158, 222], a = [0, 0.14, 0.34];
        s += pop(320, 34, 1, '2：3：5', 44, C.no) + ['紅', '白', '藍'].map((x, i) => pop(48, Y[i], 1, x, 42, [C.no, C.ink, C.blue][i])).join('');
        s += BAD.map((n, k) => many(n, i => { const p = at(t, a[k] + i * 0.04 - 0.03, a[k] + i * 0.04 + 0.05); return bead(X(i), Y[k], 28, k, p) + pop(X(i), Y[k], p, '70', 32, [h.T.on, C.ink, C.paper][k]); }) + say(520, Y[k], a[k] + n * 0.04, n * B1, 46, [C.no, C.ink, C.blue][k])).join('');
        s += say(320, 292, 0.62, '210：350＝3：5', 44) + h.g(at(t, 0.78, 0.84), h.circ(X(3), Y[1], 27, { fill: 'none', c: C.no, w: 5 })) + say(X(3), Y[1], 0.8, '？', 34, C.no) + say(320, 350, 0.84, '題目是 4：5，不合', 42, C.no);
      } else {   // 甲 2 條＝乙 3 條，切成 6 格，各拿一條下來比
        const x0 = 80, u = 80, H = 58, cut = E(t, 0.22, 0.4), a = E(t, 0.44, 0.6), b = E(t, 0.62, 0.78);
        const blk = (x, y, n, f) => h.rect(x, y, n * u, H, { fill: f, c: C.ink, w: 4, rx: 8 }) + many(n - 1, i => h.line(x + (i + 1) * u, y, x + (i + 1) * u, y + H * cut, { w: 3, dash: '7 7', op: cut }));
        const two = many(2, i => blk(x0 + i * 3 * u, 14, 3, C.priL)), three = many(3, i => blk(x0 + i * 2 * u, 80, 2, C.blueL));
        s += two + three + pop(42, 43, 1, '甲', 40, C.pri) + pop(42, 109, 1, '乙', 40, C.blue) + say(450, 170, 0.04, '甲×2＝乙×3', 42);
        s += h.g(at(t, 0.44, 0.45), blk(x0, L(14, 204, a), 3, C.priL)) + h.g(at(t, 0.62, 0.63), blk(x0, L(80, 270, b), 2, C.blueL)) + say(420, 233, 0.6, '甲 3 格', 42, C.pri) + say(420, 299, 0.78, '乙 2 格', 42, C.blue) + say(320, 355, 0.88, '甲：乙＝3：2', 46, C.ok);
      }
      return s;
    },
    prac: [
      { q: 'a：b＝3：4，b：c＝6：5，a：b：c 是多少？', calc: { f: 'chain', ab: [3, 4], bc: [6, 5] }, opts: ['3：4：5', '9：12：10', '3：6：5', '9：12：5'], ans: 1,
        why: 'b 有 4 份也有 6 份，都變成 12：3：4＝9：12，6：5＝12：10，接成 9：12：10。3：4：5 沒有先換 b；3：6：5 兩個 b 只留一個；9：12：5 忘了 c 也要一起乘 2。' },
      { q: 'x：y：z＝4：5：7，x＝24，z 是多少？', calc: { f: 'scale', r: [4, 5, 7], x: 24 }, fields: [{ lab: 'z＝', t: 'num' }], ans: [42],
        why: 'x 是 4 份，24÷4＝6，一份是 6，所以 z＝7×6＝42。寫 27 是用加的：7 比 4 多 3，就算 24＋3；比要一起乘，不是一起加。' },
      { q: '3x＝5y（x、y 都不是 0），x：y 是多少？', calc: { f: 'swap', a: 3, b: 5 }, opts: ['3：5', '1：1', '5：3'], ans: 2,
        why: '讓兩邊都是 15：x＝5、y＝3，所以 x：y＝5：3。3：5 是照抄前面的數字，代進去 3×3＝9、5×5＝25，不相等；1：1 是看到等號就以為 x、y 一樣大。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
