/* anim/AC.js — 🎬 AC 扇形面積和挖掉的圖形（六上單元七）：半徑 6、120 度是圓的 1/3 → 37.68；邊長 10 的正方形挖掉 1/4 圓剩 21.5；圓環 5 和 3 要用面積減 → 50.24，不能先把半徑相減。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PI = 3.14, R = 6, ANG = 120, SQ = 10, BIG = 5, SM = 3;   // 扇形、正方形、圓環
  const CX = 185, CY = 202, RR = 156, SX = 36, SY = 50, SS = 300, UR = 30;   // 扇形的圓；正方形左上角和邊長；圓環 1 公分畫幾格
  const S = {
    id: 'AC', title: '扇形面積和挖掉的圖形', icon: '🍩', H: 404,
    key: { pi: PI, r: R, ang: ANG, full: 113.04, sector: 37.68, sq: SQ, quarter: 78.5, left: 21.5, big: BIG, sm: SM, bigA: 78.5, smA: 28.26, ring: 50.24, wrong: 12.56, ur: UR, rr: RR, ss: SS },
    v0: { a: 0, th: 0, all: 0, one: 0, b: 0, dig: 0, sub: 0, c: 0, bad: 0, good: 0, end: 0 },
    steps: [
      { t: '半徑 6 公分的圓，只取圓心角 120 度的扇形。它的面積是多少？', v: { a: 1 } },
      { t: '整圈是 360 度，剛好分成 3 個 120 度。這個扇形是整個圓的 [[1/3]]。', v: { th: 1 }, ms: 1600 },
      { t: '算出 6×6×3.14＝113.04 就停下來嗎？不對，這是整個圓，扇形只有其中一部分！', v: { all: 1 } },
      { t: '只取 3 份裡的 1 份，113.04÷3＝37.68 平方公分。', v: { all: 0, one: 1 } },
      { t: '換一題：邊長 10 公分的正方形，挖掉一個半徑 10 公分的 [[1/4]] 圓，剩下多少？', v: { a: 0, b: 1, dig: 1 }, ms: 2000 },
      { t: '正方形是 100，挖掉的是 10×10×3.14÷4＝78.5。100－78.5＝21.5 平方公分。', v: { sub: 1 } },
      { t: '再看圓環：大圓半徑 5 公分，中間挖掉半徑 3 公分的小圓。', v: { b: 0, c: 1 } },
      { t: '先把半徑相減，5－3＝2，再算 2×2×3.14＝12.56？不對，那只是一個半徑 2 公分的小圓！', v: { bad: 1 }, ms: 1600 },
      { t: '要用面積相減：大圓 78.5，小圓 28.26。78.5－28.26＝50.24 平方公分。', v: { bad: 0, good: 1 } },
      { t: '記住：扇形先看占整個圓的幾分之幾。挖掉的圖形，用大面積減小面積！', v: { c: 0, end: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const X = 492, box = (y, s, fill, c, size, w) => h.rect(X - (w || 260) / 2, y, w || 260, 50, { fill, c, rx: 12 }) + T(X, y + 35, s, size || 28);
      const quarter = (x, y, r, o) => h.path(`M${x} ${y}V${y - r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`, o);
      const donut = (x, y, R1, R2) => h.circ(x, y, R1, { fill: C.priL, c: C.ink, w: 3 }) + h.circ(x, y, R2, { fill: C.paper, c: C.ink, w: 3 });
      let s = '', g;

      // 扇形
      if (v.a > 0.01) {
        const all = half(v.all);
        g = h.circ(CX, CY, RR, { fill: C.paper, c: C.mute, w: 3 });
        for (let i = 1; i < 3; i++) g += h.wedge(CX, CY, RR, -90 + ANG * i, ANG, { fill: C.blueL, c: C.ink, w: 3, op: c1(v.th * 2 - (i - 1)) });
        g += h.wedge(CX, CY, RR, -90, ANG, { fill: C.priL, c: C.ink, w: 3 }) + h.circ(CX, CY, RR, { fill: C.noL, c: C.no, w: 7, op: all }) + h.wedge(CX, CY, RR, -90, ANG, { c: C.ink, w: 3, dash: '9 8', op: all });
        g += T(CX - 14, CY - 74, '6 公分', 26, { anchor: 'end' }) + h.line(CX, CY, CX, CY - RR, { w: 4 }) + T(CX + 66, CY - 26, '120°', 28);
        g += h.g(half(v.th) * (1 - all), T(CX, CY + 104, '120°', 28) + T(CX - 78, CY - 26, '120°', 28));
        const r2 = half(v.a) * off(v.th), r3 = half(v.th) * off(v.all) * off(v.one);
        g += h.g(r2, T(X, 180, '圓心角 120 度', 28) + T(X, 228, '面積是多少？', 30));
        g += h.g(r3, T(X, 116, '整圈 360 度', 28) + T(X, 160, '120 度占', 28) + h.frac(X - 48, 234, 120, 360, { size: 32 }) + T(X + 8, 245, '＝', 32) + h.frac(X + 56, 234, 1, 3, { size: 32 }));
        g += h.g(all, h.rect(X - 132, 120, 264, 134, { fill: C.noL, c: C.no, rx: 12 }) + T(X, 162, '✗ 6×6×3.14', 28, { fill: C.no }) + T(X, 200, '＝113.04', 28) + T(X, 240, '這是整個圓', 26));
        g += h.g(half(v.one) * off(v.all), T(X, 110, '整個圓 113.04', 28) + T(X, 156, '3 份裡取 1 份', 28) + box(180, '113.04÷3＝37.68', C.priL, C.pri, 28, 270) + T(X, 270, '平方公分', 26));
        s += h.g(half(v.a), g);
      }
      // 正方形挖掉 1/4 圓
      if (v.b > 0.01) {
        g = h.rect(SX, SY, SS, SS, { fill: C.priL }) + quarter(SX, SY + SS, SS, { fill: C.blueL, op: c1(1 - v.dig) }) + quarter(SX, SY + SS, SS, { fill: C.paper, op: v.dig }) + quarter(SX, SY + SS, SS, { c: C.ink, w: 3, dash: '10 7' }) + h.rect(SX, SY, SS, SS, { c: C.ink, w: 3 });
        g += T(SX + SS / 2, SY - 14, '10 公分', 26) + T(SX + 116, SY + 176, '挖掉', 28);
        g += h.g(half(v.sub), T(SX + 116, SY + 214, '78.5', 28) + T(SX + SS - 36, SY + 38, '21.5', 26));
        g += h.g(off(v.sub), T(X, 150, '正方形', 28) + T(X, 190, '挖掉', 28) + h.frac(X + 58, 180, 1, 4, { size: 26 }) + T(X + 92, 190, '圓', 28) + T(X, 252, '剩下多少？', 30));
        g += h.g(half(v.sub), T(X, 80, '正方形', 26) + T(X, 114, '10×10＝100', 28) + T(X, 166, '挖掉的', 26) + T(X, 200, '10×10×3.14÷4＝78.5', 25) + box(232, '100－78.5＝21.5', C.priL, C.pri, 28) + T(X, 316, '平方公分', 26));
        s += h.g(half(v.b), g);
      }
      // 圓環
      if (v.c > 0.01) {
        const bad = half(v.bad);
        g = donut(CX, CY, BIG * UR, SM * UR);
        g += h.line(CX, CY, CX + BIG * UR, CY, { c: C.blue, w: 5, op: 1 - bad }) + h.line(CX, CY, CX, CY - SM * UR, { c: C.pur, w: 5, op: 1 - bad }) + T(CX + 46, CY + 34, '5', 30, { fill: C.blue, op: 1 - bad }) + T(CX - 20, CY - 34, '3', 30, { fill: C.pur, op: 1 - bad });
        g += h.line(CX + SM * UR, CY, CX + BIG * UR, CY, { c: C.no, w: 7, op: bad }) + T(CX + 4 * UR, CY - 14, '2', 30, { fill: C.no, op: bad }) + h.circ(CX, CY, 5);
        g += h.g(off(v.bad) * off(v.good), T(X, 170, '大圓半徑 5 公分', 28, { fill: C.blue }) + T(X, 214, '小圓半徑 3 公分', 28, { fill: C.pur }));
        g += h.g(bad, h.circ(X, 86, 2 * UR, { fill: C.noL, c: C.no, w: 3 }) + h.line(X, 86, X + 2 * UR, 86, { c: C.no, w: 5 }) + T(X + 30, 76, '2', 28, { fill: C.no }) + T(X, 190, '✗ 5－3＝2', 28, { fill: C.no }) + T(X, 230, '2×2×3.14＝12.56', 28) + T(X, 280, '只是這個小圓，', 26) + T(X, 314, '不是圓環', 26));
        g += h.g(half(v.good), T(X, 78, '大圓 5×5×3.14', 26, { fill: C.blue }) + T(X, 112, '＝78.5', 28) + T(X, 166, '小圓 3×3×3.14', 26, { fill: C.pur }) + T(X, 200, '＝28.26', 28) + box(232, '78.5－28.26＝50.24', C.priL, C.pri, 26, 276) + T(X, 316, '平方公分', 26));
        s += h.g(half(v.c), g);
      }
      // 記住
      if (v.end > 0.01) s += h.g(half(v.end),
        h.circ(110, 106, 78, { fill: C.paper, c: C.mute, w: 3 }) + h.wedge(110, 106, 78, -90, ANG, { fill: C.priL, c: C.ink, w: 3 }) + h.frac(142, 92, 1, 3, { size: 26 }) + T(410, 94, '扇形：先看占整個圓的', 28) + T(410, 134, '幾分之幾', 28) +
        h.line(30, 204, 610, 204, { c: C.mute, dash: '8 8' }) +
        h.rect(28, 238, 124, 124, { fill: C.priL, c: C.ink, w: 3 }) + quarter(28, 362, 124, { fill: C.paper, c: C.ink, w: 3 }) + donut(240, 300, 64, 38) + T(462, 286, '挖掉的圖形：', 28) + T(462, 328, '大面積－小面積', 28));
      return s;
    },
    prac: [
      { q: '圓環的大圓半徑 6 公分，中間挖掉的小圓半徑 4 公分。圓環的面積是多少？（圓周率用 3.14）', calc: { f: 'ring', R: 6, r: 4 }, opts: ['12.56 平方公分', '62.8 平方公分', '113.04 平方公分', '163.28 平方公分'], ans: 1,
        why: '大圓 6×6×3.14＝113.04，小圓 4×4×3.14＝50.24，相減是 62.8（平方公分）。12.56 是先把半徑相減，只算到半徑 2 公分的圓；113.04 是大圓，忘了挖掉小圓；163.28 是把兩個圓加起來。' },
      { q: '半徑 4 公分、圓心角 90 度的扇形，面積是多少？（圓周率用 3.14）', calc: { f: 'sector-area', r: 4, a: 90 }, opts: ['50.24 平方公分', '6.28 平方公分', '12.56 平方公分', '14.28 平方公分'], ans: 2,
        why: '90 度是整個圓的 [[1/4]]：4×4×3.14÷4＝12.56（平方公分）。50.24 是整個圓，忘了只取一部分；6.28 是弧長；14.28 是扇形的周長。' },
      { q: '邊長 8 公分的正方形色紙，剪掉一個直徑 8 公分的圓，剩下幾平方公分？（圓周率用 3.14，寫到小數第二位）', calc: { f: 'sq-circle', s: 8 }, fields: [{ suf: '平方公分', t: 'dec' }], ans: ['13.76'],
        why: '正方形 8×8＝64，圓的半徑是 8÷2＝4，4×4×3.14＝50.24，64－50.24＝13.76。直徑沒先÷2 會算成 200.96，比色紙還大，一看就知道不對。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AC = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
