/* anim/DQ.js — 🎬 DQ 盒狀圖（九下 2-1）：12 張卡排隊 → 切三刀 → 落到數線上長出盒子；每段都是 3 人，長短只看擠不擠。介面見 math/anim.js 檔頭。
   人數用 4 的倍數，各種四分位數算法答案才會一樣。 */
(function (G) {
  'use strict';
  const RAW = [13, 4, 26, 8, 32, 11, 2, 22, 15, 6, 18, 10], ROW = [...RAW].sort((a, b) => a - b), MID = i => (ROW[i - 1] + ROW[i]) / 2;
  const Q = [MID(3), MID(6), MID(9)], LO = ROW[0], HI = ROW[11], BIG = 60;
  const S = {
    id: 'DQ', title: '盒狀圖：每一段都是四分之一', icon: '📦', H: 418,
    key: { raw: RAW, row: ROW, q: Q, big: BIG },
    // p＝第幾步（換文字）；n＝排好幾張；c2、c1＝切中間、切兩邊；bx＝點落下來、長出盒子；mx＝最多的人做幾次；hi＝數線畫到多少
    v0: { p: 1, in: 0, n: 0, c2: 0, c1: 0, bx: 0, mx: HI, hi: 34 },
    steps: [
      { t: '12 個同學做伏地挺身，每張卡是一個人的次數。想知道大家做得多不多、差得遠不遠。', v: { in: 1 } },
      { t: '直接拿中間兩張 11 和 2，算出 6.5？錯了，還沒排隊，中間沒有意義。', v: { p: 2 } },
      { t: '先從小排到大，每次拿最小的那張。排好以後，位置才有意義。', v: { p: 3, n: 12 }, ms: 7000, lin: ['n'] },
      { t: '中間切一刀，兩邊各 6 人。11 和 13 的中間是 12，這是第 2 四分位數，也就是中位數。', v: { p: 4, c2: 1 }, ms: 1400 },
      { t: '兩半再各切一刀：6 和 8 的中間是 7，18 和 22 的中間是 20。這是第 1、第 3 四分位數。', v: { p: 5, c1: 1 }, ms: 1400 },
      { t: '把每個人點在數線上。7 到 20 畫成盒子，12 畫一條線，兩邊拉到最小 2、最大 32，就是盒狀圖。', v: { p: 6, bx: 1 }, ms: 3600 },
      { t: '20 到 32 最長，所以人最多？數一數，4 段都是 3 個人，長度不是人數。', v: { p: 7 }, ms: 1200 },
      { t: '短，代表大家擠在一起；長，代表分得很開。每一段都大約是 [[1/4]] 的人。', v: { p: 8 }, ms: 1200 },
      { t: '全距是最大減最小：32−2＝30。四分位距是盒子的長：20−7＝13，看中間一半的人散得多開。', v: { p: 9 }, ms: 1200 },
      { t: '把最多的 32 次改成 60 次，全距變成 58。四分位距還是 13，沒有被這個人拉走。', v: { p: 10, mx: BIG, hi: 62 }, ms: 2400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), on = (a, b = a) => c1(1 - Math.max(a - v.p, v.p - b, 0) * 2.2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (x, y, w, s, k, size) => h.rect(x - w / 2, y, w, 56, { fill: C[k + 'L'], c: C[k], w: 3, rx: 12 }) + T(x, y + 39, s, size || 30);
      const COL = ['blue', 'pri', 'ok', 'pur'], mx = Math.round(v.mx), val = i => i === 11 ? mx : ROW[i];
      let s = '';

      // ── 卡片：排隊前在下面，排好在上面。一次只飛一張：先往上、再橫移、再入列 ──
      const PW = 44, YS = 64, YR = 250, YL = 158, gap = [v.c1, v.c2, v.c1].map(k => k * 22), x0 = 320 - (12 * PW + gap[0] + gap[1] + gap[2]) / 2;
      const sx = i => x0 + PW * (i + 0.5) + gap.slice(0, Math.floor(i / 3)).reduce((a, b) => a + b, 0), rx = i => 320 + (i - 5.5) * PW;
      const cutX = k => (sx(k * 3 + 2) + sx(k * 3 + 3)) / 2;
      s += h.g(on(3), RAW.map((_, i) => h.rect(rx(i) - 20, YR - 23, 40, 46, { c: C.mute, dash: '5 5', rx: 6 })).join(''));
      ROW.forEach((w, i) => {
        const j = RAW.indexOf(w), t = c1(v.n - i), x = h.lerp(rx(j), sx(i), c1((t - 0.3) / 0.4)), y = t < 0.3 ? h.lerp(YR, YL, t / 0.3) : h.lerp(YL, YS, c1((t - 0.7) / 0.3));
        const k = COL[Math.floor(i / 3)], hot = (j === 5 || j === 6) ? on(2) : 0, two = (i === 5 || i === 6) ? on(4) : 0;
        const card = (f, c, op, z) => h.rect(x - 20, y - 23, 40, 46, { fill: f, c, w: z || 2.5, rx: 6, op });
        s += h.g(v.in, card(C.paper, C.ink) + card(C.noL, C.no, hot, 4) + card(C.priL, C.pri, two, 4) + card(C[k + 'L'], C[k], late(v.c1)) + (i === 11 ? card(C.noL, C.no, on(10), 4) : '') + T(x, y + 9, val(i), 26));
      });
      s += h.g(on(1, 2) * v.in * c1(1 - v.n * 3), T(320, 180, '12 個人的伏地挺身次數', 28));
      s += h.g(on(1) * v.in, T(320, 344, '中間的人做幾次？', 30));
      s += h.g(on(2), box(320, 298, 330, '✗ (11＋2)÷2＝6.5', 'no') + T(320, 392, '還沒排隊，中間沒有意義', 28));
      s += h.g(on(3), T(28, 73, '小', 26) + T(612, 73, '大', 26) + T(320, 340, '從小排到大', 30));

      // ── 切三刀 ──
      const cut = (k, t, c) => h.line(cutX(k), 34, cutX(k), 34 + 62 * t, { c, w: 4, dash: '7 6', op: t });
      s += cut(1, v.c2, C.no) + cut(0, v.c1, C.no) + cut(2, v.c1, C.no);
      s += h.g(on(4), h.span(sx(0) - 18, sx(5) + 18, 112, '6 人', { down: 1, size: 26 }) + h.span(sx(6) - 18, sx(11) + 18, 112, '6 人', { down: 1, size: 26 }) + box(320, 190, 300, `(11＋13)÷2＝${Q[1]}`, 'pri', 32) + T(320, 296, '第 2 四分位數 Q2', 30) + T(320, 338, '就是中位數', 30));
      s += h.g(on(5, 10), Q.map((q, k) => T(cutX(k), 126, `Q${k + 1}＝${q}`, 25)).join(''));
      s += h.g(on(5), box(162, 196, 270, `(6＋8)÷2＝${Q[0]}`, 'pri', 29) + T(162, 296, '第 1 四分位數', 27) + T(162, 332, 'Q1', 28) + box(478, 196, 270, `(18＋22)÷2＝${Q[2]}`, 'pri', 29) + T(478, 296, '第 3 四分位數', 27) + T(478, 332, 'Q3', 28));

      // ── 盒狀圖：點落到數線 → 盒子從中位數往兩邊長 → 拉到最小、最大 ──
      if (v.bx > 0.01) {
        const YA = 274, YB = 182, HB = 48, L = h.axis(50, 590, YA, 0, v.hi), X = L.x, u = X(1) - X(0), fall = c1(v.bx * 2.6 - 0.6), gr = c1(v.bx * 4 - 2.4), wh = c1(v.bx * 6 - 5), m = YB + HB / 2;
        const a = h.lerp(Q[1], Q[0], gr), b = h.lerp(Q[1], Q[2], gr), lo = h.lerp(Q[0], LO, wh), hi = h.lerp(Q[2], v.mx, wh), wk = (x, y, e, k) => h.line(X(x), m, X(y), m, { c: C[k], w: 5 }) + h.line(X(y), m - 15, X(y), m + 15, { c: C[k], w: 5, op: e });
        s += h.g(c1(v.bx * 3 - 1.1), L.draw({ step: 10 }));
        s += h.g(late(v.bx), Q.map(q => h.line(X(q), YB + HB, X(q), YA, { c: C.mute, w: 2, dash: '4 6' })).join(''));
        if (wh > 0) s += wk(Q[0], lo, wh, 'blue') + wk(Q[2], hi, wh, 'pur');
        if (gr > 0) s += h.rect(X(a), YB, X(Q[1]) - X(a), HB, { fill: C.priL, c: C.pri, w: 4 }) + h.rect(X(Q[1]), YB, X(b) - X(Q[1]), HB, { fill: C.okL, c: C.ok, w: 4 }) + h.line(X(Q[1]), YB, X(Q[1]), YB + HB, { w: 6, op: gr });
        s += h.line(X(Q[2]), m, X(HI), m, { c: C.no, w: 10, op: on(7) });
        ROW.forEach((w, i) => { const t = c1(fall * 1.6 - i * 0.05), k = i === 11 ? v.mx : w; s += h.circ(h.lerp(sx(i), X(k), t), h.lerp(90, YA - 13, t), Math.max(5.5, Math.min(7.5, u * 0.47)), { fill: C[COL[Math.floor(i / 3)]], c: C.paper, w: 1.5, op: c1(v.bx * 8) }); });
        s += h.g(late(v.bx), [LO, ...Q, mx].map((q, i) => T(X(i === 4 ? v.mx : q), 170, q, 25)).join(''));
        const seg = [LO, ...Q, HI], part = f => seg.slice(1).map((e, i) => f(X(seg[i]) + 4, X(e) - 4, COL[i])).join('');
        s += h.g(on(7), part((x, y, k) => h.span(x, y, 324, '3 人', { down: 1, size: 25, c: C[k] })) + T(320, 398, '每段都是 3 人，不是越長越多人', 28));
        s += h.g(on(8), part((x, y, k) => h.math((x + y) / 2, 358, '約[[1/4]]', { size: 24, fill: C[k] })) + T(X(9.5), 408, '短＝擠在一起', 25, { fill: C.pri }) + T(X(26), 408, '長＝分得很開', 25, { fill: C.pur }));
        s += h.g(on(9, 10), h.span(X(Q[0]), X(Q[2]), 324, `四分位距 ${Q[2]}−${Q[0]}＝${Q[2] - Q[0]}`, { down: 1, size: 26, c: C.pri }) + h.span(X(LO), X(v.mx), 372, `全距 ${mx}−${LO}＝${mx - LO}`, { down: 1, size: 26, c: C.blue }));
        s += h.g(on(10), T(372, 352, '沒變！', 26, { fill: C.ok }) + T(530, 400, '變好多', 26, { fill: C.no }));
      }
      return s;
    },
    prac: [
      { q: '8 個人的次數是 5、7、8、10、14、15、19、25。四分位距是多少？', calc: { f: 'iqr', a: [5, 7, 8, 10, 14, 15, 19, 25] }, opts: ['20', '9.5', '12'], ans: 1,
        why: '每 2 個人一段。Q1 是 7 和 8 的中間 7.5，Q3 是 15 和 19 的中間 17，17−7.5＝9.5。20 是 25−5，那是全距；12 是 10 和 14 的中間，那是中位數。' },
      { q: '很多人的成績畫成盒狀圖：Q1＝55、中位數 60、Q3＝80。55～60 和 60～80，哪一段人比較多？', calc: { f: 'seg', q: [55, 60, 80] }, opts: ['差不多，都約四分之一', '60～80 比較多', '看不出來'], ans: 0,
        why: 'Q1 到中位數、中位數到 Q3，都大約是四分之一的人。選 60～80 是把長度當成人數，長只代表分數散得比較開；選看不出來，是忘了每一段都約四分之一。' },
      { q: '盒狀圖上 Q1＝55、中位數 60、Q3＝80。55 分以上的人，大約占全部的多少？', calc: { f: 'above', q: [55, 60, 80], x: 55 }, opts: ['25%', '50%', '75%'], ans: 2,
        why: '55 是 Q1，它上面還有 3 段，每段約 25%，合起來約 75%。25% 是 55 分以下的人；50% 是 60 分以上的人，那是從中位數算起。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DQ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
