/* anim/AW.js — 🎬 AW 負分數（七上 2-3）：−2 又 1/3 從 0 往左走 2、再往左走 1/3，是 −7/3 不是 −5/3；−3/4＋1/2 切成一樣大的格子再走；(−2/3)÷(−4/9) 先看符號、再看裡面有幾份。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：從頭到尾同一片藍底；橘球就是答案的位置，紅色＝走錯。 */
(function (G) {
  'use strict';
  const D = 3, PT = -7, WR = -5;                 // −7/3 是對的、−5/3 是錯法（分母都是 3）
  const A4 = -3, B4 = 2, R4 = -1;                // −3/4＋2/4＝−1/4
  const X0 = 172, U = 48, Y = 190;               // 1＝9 格、一格 48，左邊留給名字；數線的高度
  const S = {
    id: 'AW', title: '負分數：−2 又 1/3 在哪裡', icon: '📍', H: 340, look: 2,
    key: { d: D, pt: PT, wr: WR, add: [A4, B4, R4], x0: X0, u: U, y: Y, ax: [60, 580, -3, 1], ax4: [60, 580, -1, 1] },
    // sc＝第幾個場景：1 數線切 3 格、2 數線切 4 格、3 符號、4 長條
    v0: { sc: 0, cut: 0, w: 0, wr: 0, c7: 0, h1: 0, sg: 0, n9: 0, me: 0, sw: 0 },
    steps: [
      { t: '−2[[1/3]] 在數線的哪裡？先把每個 1 切成 3 格，一小格就是 [[1/3]]。', v: { sc: 1, cut: 1 }, ms: 2400, lin: ['cut'] },
      { t: '從 0 往左走 2，再繼續往左走 [[1/3]]，就到了 −2[[1/3]]。', v: { w: 1 }, ms: 3000, lin: ['w'] },
      { t: '常見的錯：走到 −2，又轉頭往右走 [[1/3]]。這樣停在 −[[5/3]]，比 −2 還大，不對。', v: { wr: 1 }, ms: 2400, lin: ['wr'] },
      { t: '負號管整個 2[[1/3]]，整數和分數都是負的。往左一共走了 7 小格，就是 −[[7/3]]。', v: { c7: 7 }, ms: 3400, lin: ['c7'] },
      { t: '−[[3/4]]＋[[1/2]]：每 1 切成 4 格，[[1/2]] 就是 2 格。從 −[[3/4]] 往右走 2 格，到 −[[1/4]]。', v: { sc: 2, h1: 2 }, ms: 3600, lin: ['h1'] },
      { t: '再看除法 (−[[2/3]])÷(−[[4/9]])。先看符號：兩個負號，除出來是正的。', v: { sc: 3, sg: 1 }, ms: 2800, lin: ['sg'] },
      { t: '符號定了，再算大小。通分，切成一樣大的格子：[[2/3]] 是 6 格，[[4/9]] 是 4 格。', v: { sc: 4, n9: 1 }, ms: 2800, lin: ['n9'] },
      { t: '6 格裡面有幾個 4 格？放得下 1 份，再半份，所以 6÷4＝[[3/2]]。', v: { me: 1 }, ms: 2800, lin: ['me'] },
      { t: '[[2/3]]×9 算出 6 格，再÷4 看有幾份，合起來就是×[[9/4]]。所以除以 [[4/9]]＝乘倒數 [[9/4]]。', v: { sw: 1 }, ms: 4500, lin: ['sw'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), ez = (p, a, b) => { const t = at(p, a, b); return t * t * (3 - 2 * t); }, out = p => 1 - at(p, 0, 0.06);
      const sc = Math.ceil(v.sc - 1e-4);   // 一按就換場，不讓兩幕疊在一起
      const say = (x, y, p, s, z, fill) => h.pop(x, y, p, h.math(0, 0, s, { size: z, fill }));
      const mark = (x, s, c, p) => h.line(x, Y + 16, x, Y + 54, { c, w: 3.5, dash: '6 6', op: p }) + say(x, 298, p, s, 34, c);   // 點的名字寫在正下方
      // 球沿著弧線從 a 跳到 b；落定才換成數線上的點
      const ball = (x, y, c) => h.circ(x, y, 13, { fill: c === C.no ? c : C.pri, c: C.ink, w: 3 });
      const jump = (L, a, b, t, ht, c) => { if (t <= 0) return ''; if (t >= 1) return L.hop(a, b, '', { ht, c });
        const p = [L.x(a), Y - 12], m = [L.x((a + b) / 2), Y - 12 - 2 * ht], k = h.mix(p, m, t), e = h.mix(k, h.mix(m, [L.x(b), Y - 12], t), t); return h.path(`M${p}Q${k} ${e}`, { c, w: 4 }) + ball(e[0], e[1], c); };
      const dot = (L, a, c, op) => L.dot(a, '', { c, r: 12, op });
      let s = h.band(-60, C.blueL);

      if (sc === 1) {
        const L = h.axis(60, 580, Y, -3, 1), q = v.c7 / 7, w1 = ez(v.w, 0.06, 0.45), w2 = ez(v.w, 0.58, 0.84), hop = out(q), r = ez(v.wr, 0.08, 0.5);
        let bar = '';   // 每個 1 是一條，切成 3 格
        for (let k = -3; k < 1; k++) { bar += h.rect(L.x(k), 104, 130, 72, { fill: C.paper, c: C.ink, w: 4, rx: 4 }); for (let i = 1; i < D; i++) { const t = ez(v.cut, 0.2 + (k + 3) * 0.12, 0.34 + (k + 3) * 0.12); if (t > 0) bar += h.line(L.x(k + i / D), 104, L.x(k + i / D), 104 + 72 * t, { w: 4 }); } }
        bar += h.rect(L.x(0), 104, 130 / D, 72, { fill: C.pri, c: C.ink, w: 4, rx: 4, op: at(v.cut, 0.76, 0.84) }) + h.g(at(v.cut, 0.8, 0.86), h.math(L.x(1 / 6), 151, '[[1/3]]', { size: 32, fill: h.T.on }));
        s += h.g(out(v.w), bar + say(320, 64, at(v.cut, 0, 0.14), '−2[[1/3]] 在哪裡？', 40, C.pri)) + L.draw({ size: 34 });
        for (let i = -9; i <= 3; i++) if (i % D) { const t = at(v.cut, 0.3 + Math.floor(i / D + 3) * 0.12, 0.38 + Math.floor(i / D + 3) * 0.12); s += h.line(L.x(i / D), Y - 13 * t, L.x(i / D), Y + 13 * t, { c: C.blue, w: 4, op: t }); }
        // 往左 2、再往左 1/3；錯的那一次是轉頭往右
        s += h.g(hop, jump(L, 0, -2, w1, 56, C.blue) + say(L.x(-1), 106, at(v.w, 0.45, 0.55), '2', 44, C.blue) + (w1 >= 1 && w2 <= 0 ? ball(L.x(-2), Y, C.pri) : '') + jump(L, -2, PT / D, w2, 34, C.blue) + say(L.x(-13 / 6) - 6, 104, at(v.w, 0.84, 0.92), '[[1/3]]', 34, C.blue));
        s += h.g(out(v.wr), h.g(at(v.w, 0.04, 0.1), h.arrow([610, 62], [480, 62], { c: C.blue, w: 8, s: 22 })) + say(545, 116, at(v.w, 0.04, 0.14), '都往左', 42, C.blue));
        s += h.g(hop, jump(L, -2, WR / D, r, 34, C.no) + say(L.x(-11 / 6) + 6, 104, at(v.wr, 0.5, 0.6), '[[1/3]]', 34, C.no) + dot(L, WR / D, C.no, r >= 1 ? 1 : 0) + mark(L.x(WR / D) + 4, '−[[5/3]]', C.no, at(v.wr, 0.6, 0.72)) + say(508, 66, at(v.wr, 0.04, 0.16), '✗ 轉頭往右', 40, C.no) + say(508, 122, at(v.wr, 0.8, 0.96), '比 −2 還大', 40, C.no));
        for (let j = 0; j < 7; j++) { const p = at(q, 0.08 + j * 0.095, 0.16 + j * 0.095); if (p > 0) s += h.rect(L.x(-(j + 1) / D) + 1, 116, 130 / D - 2, 46, { fill: C.pri, c: C.ink, w: 3, rx: 4, op: p }) + h.text(L.x(-(j + 0.5) / D), 151, j + 1, { size: 34, fill: h.T.on, op: p }); }
        s += (v.w < 0.06 ? dot(L, 0, C.pri, at(v.w, 0, 0.02)) : L.dot(0, '', { c: C.ink, r: 7 })) + dot(L, PT / D, C.pri, w2 >= 1 ? 1 : 0) + mark(L.x(PT / D) - 4, '−2[[1/3]]', C.pri, at(v.w, 0.88, 1)) + say(320, 60, at(q, 0.82, 0.96), '−2[[1/3]]＝−[[7/3]]', 40, C.pri);
      }

      if (sc === 2) {
        const L = h.axis(60, 580, Y, -1, 1), t = v.h1 / 2, a = A4 / 4, k1 = ez(t, 0.36, 0.54), k2 = ez(t, 0.6, 0.78);
        s += L.draw({ step: 0.25, lab: 4, size: 34 });
        for (let i = -3; i < 4; i++) if (i) { const p = at(t, 0.06 + (i + 3) * 0.015, 0.12 + (i + 3) * 0.015); s += h.line(L.x(i / 4), Y - 13 * p, L.x(i / 4), Y + 13 * p, { c: C.blue, w: 4, op: p }); }
        s += jump(L, a, a + 0.25, k1, 32, C.ok) + (k1 >= 1 && k2 <= 0 ? ball(L.x(a + 0.25), Y, C.pri) : '') + jump(L, a + 0.25, a + 0.5, k2, 32, C.ok) + say(L.x(a + 0.25), 92, at(t, 0.22, 0.32), '[[1/2]]＝[[2/4]]', 36, C.ok);
        s += dot(L, a, C.blue, 1) + mark(L.x(a), '−[[3/4]]', C.blue, at(t, 0, 0.06)) + dot(L, R4 / 4, C.pri, k2 >= 1 ? 1 : 0) + mark(L.x(R4 / 4), '−[[1/4]]', C.pri, at(t, 0.8, 0.88));
        s += say(371, 100, at(t, 0, 0.06), '−[[3/4]]', 44, C.blue) + say(450, 100, at(t, 0.02, 0.08), '＋[[1/2]]', 44, C.ok) + say(552, 100, at(t, 0.88, 1), '＝−[[1/4]]', 44, C.pri);
      }

      const E1 = '(−[[2/3]])', EX = E1 + '÷(−[[4/9]])';
      if (sc === 3) {   // 兩個負號掉下來碰在一起，變成正的
        const z = 50, x0 = 320 - h.mathW(EX, z) / 2, mx = p => x0 + h.mathW(p + '(', z) + h.mathW('−', z) / 2, t = ez(v.sg, 0.3, 0.6), done = t >= 1, big = h.back(at(v.sg, 0.6, 0.72));
        const sign = (x, y, r, c, plus) => h.circ(x, y, r, { fill: C[c], c: C.ink, w: 4 }) + h.line(x - r / 2, y, x + r / 2, y, { c: h.T.on, w: 7 }) + (plus ? h.line(x, y - r / 2, x, y + r / 2, { c: h.T.on, w: 7 }) : '');
        s += h.math(320, 84, EX, { size: z });
        s += done ? sign(180, 196, 22 + 8 * big, 'ok', 1) : v.sg > 0.08 ? [mx(''), mx(E1 + '÷')].map(x => sign(h.lerp(x, 180, t), h.lerp(68, 196, t), h.lerp(18, 24, t), 'no')).join('') : '';
        s += say(390, 212, at(v.sg, 0.66, 0.8), '負÷負＝正', 46, C.ok) + say(390, 296, at(v.sg, 0.84, 1), '＝[[2/3]]÷[[4/9]]', 42);
      }

      if (sc === 4) {
        const px = n => X0 + n * U, ya = 100, yb = 188, H = 70, me = ez(v.me, 0.1, 0.5), cut = i => H * ez(v.n9, 0.12 + i * 0.05, 0.24 + i * 0.05), z = 38, yc = 60;
        // 一整條 9 格是 1；[[2/3]] 藍、[[4/9]] 橘
        const strip = (x, y, n, c, first) => { let g = h.rect(x, y, n * U, H, { fill: C[c], c: C.ink, w: 4 }); for (let i = 1; i < n; i++) g += h.line(x + i * U, y, x + i * U, y + (first === i ? H : cut(i)), { w: first === i ? 4 : 2.5 }); return g; };
        const rest = (y, op) => h.rect(X0, y, 9 * U, H, { fill: C.paper, c: C.mute, w: 3, dash: '9 7', op });
        s += rest(ya, 1) + rest(yb, 1 - at(v.me, 0, 0.08)) + strip(px(0), ya, 6, 'blue', 3);
        if (v.me > 0.08) s += h.rect(h.lerp(px(2), px(6), me), yb, 2 * U, H, { fill: C.paper, c: C.mute, w: 3, dash: '9 7' }) + strip(h.lerp(px(0), px(4), me), yb, 2, 'pur');   // 第 2 份只有一半放得下
        s += strip(px(0), yb, 4, 'pri');
        // 名字、幾格；最後換成 [[2/3]]×9＝6 格、6÷4
        s += h.math(40, ya + 47, '[[2/3]]', { size: 34, fill: C.blue }) + h.math(40, yb + 47, '[[4/9]]', { size: 34, fill: C.pri, op: 1 - at(v.sw, 0.3, 0.34) });
        s += h.g(out(v.sw), say(112, ya + 47, at(v.n9, 0.5, 0.62), '6 格', 36, C.blue) + say(112, yb + 47, at(v.n9, 0.68, 0.8), '4 格', 36, C.pri)) + say(112, ya + 48, at(v.sw, 0.06, 0.12), '×9', 42, C.pri) + say(532, ya + 48, at(v.sw, 0.14, 0.22), '＝6 格', 40, C.blue) + say(58, yb + 49, at(v.sw, 0.34, 0.42), '6', 42, C.blue) + say(108, yb + 49, at(v.sw, 0.34, 0.42), '÷4', 42, C.pri);
        s += h.line(px(6), ya + H, px(6), yb + H + 6, { w: 4, dash: '7 6', op: at(v.me, 0.5, 0.56) }) + h.span(px(0), px(4), yb + H + 14, '', { down: 1, c: C.pri, op: at(v.me, 0.52, 0.58) }) + h.span(px(4), px(6), yb + H + 14, '', { down: 1, c: C.pur, op: at(v.me, 0.62, 0.68) }) + say(px(2), yb + H + 54, at(v.me, 0.54, 0.66), '1 份', 38, C.pri) + say(px(5), yb + H + 54, at(v.me, 0.64, 0.76), '半份', 38, C.pur);
        const frame = (y, w, p) => h.rect(px(0), y, w * U, H, { c: C.no, w: 9, rx: 4, op: p });   // 現在算到哪一條
        s += frame(ya, 6, at(v.sw, 0.05, 0.1) * (1 - at(v.sw, 0.28, 0.32))) + frame(yb, 4, at(v.sw, 0.34, 0.39) * (1 - at(v.sw, 0.54, 0.58)));
        // 上面的算式；最後 4 和 9 上下對調
        s += h.g(out(v.me), h.math(320, yc, '[[2/3]]÷[[4/9]]', { size: z })) + h.g(out(v.sw), say(320, yc, at(v.me, 0.82, 0.96), '6÷4＝[[3/2]]', 42));
        const w = ez(v.sw, 0.58, 0.76), dg = (a, n) => { const r = (a + 180 * w) * Math.PI / 180; return h.text(320 + 14 * Math.sin(r), yc - 0.32 * z - 25 * Math.cos(r) + z * 0.36, n, { size: z, fill: C.pri }); };
        s += h.g(at(v.sw, 0.06, 0.1), h.math(240, yc, '[[2/3]]', { size: z, fill: C.blue }) + (w < 0.5 ? h.text(280, yc, '÷', { size: z }) : h.text(280, yc, '×', { size: z })) + dg(0, '4') + dg(180, '9') + h.line(304, yc - 0.32 * z, 336, yc - 0.32 * z, { c: h.T.pri, w: 3 })) + say(384, yc, at(v.sw, 0.84, 0.94), '＝[[3/2]]', z);
      }
      return s;
    },
    prac: [
      { q: '−1[[2/5]] 寫成假分數是多少？', calc: { f: 'mix', w: 1, n: 2, d: 5 }, fields: [{ t: 'frac', neg: 1 }], ans: ['−7/5'],
        why: '−1[[2/5]]＝−(1＋[[2/5]])＝−[[7/5]]。寫 −[[3/5]] 是算成 −1＋[[2/5]]，走到 −1 又往右走，方向錯了。' },
      { q: '−[[5/6]]＋[[1/3]] 等於多少？', calc: { f: 'add', a: [-5, 6], b: [1, 3] }, opts: ['−[[4/9]]', '−[[7/6]]', '[[1/2]]', '−[[1/2]]'], ans: 3,
        why: '[[1/3]]＝[[2/6]]，從 −[[5/6]] 往右走 2 格，到 −[[3/6]]＝−[[1/2]]。−[[4/9]] 是分子加分子、分母加分母；−[[7/6]] 是往左走了；[[1/2]] 是忘了負號。' },
      { q: '(−[[3/4]])÷[[9/8]] 等於多少？', calc: { f: 'div', a: [-3, 4], b: [9, 8] }, opts: ['[[2/3]]', '−[[2/3]]', '−[[27/32]]', '−[[3/2]]'], ans: 1,
        why: '只有一個負號，答案是負的。[[3/4]]×[[8/9]]＝[[2/3]]，所以是 −[[2/3]]。[[2/3]] 漏了負號；−[[27/32]] 沒有乘倒數；−[[3/2]] 倒錯了，把前面的數倒過來。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AW = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
