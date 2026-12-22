/* anim/BA.js — 🎬 BA 分糖果（七上 3-3）：每人 5 顆多 8、每人 7 顆少 4，糖果是同一堆 → 5x＋8＝7x−4 → x＝6 人、糖果 38 顆；用 8−4 會算成 2 人，兩種算法的糖果對不起來。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = 5, MORE = 8, B = 7, LESS = 4, X = 6, ALL = 38, BADX = 2;
  const X0 = 40, U = 560 / (B * X), V = 28;          // 1 顆糖幾格寬：主圖、最後一步
  const Y1 = 106, Y2 = 230, HT = 58;
  const S = {
    id: 'BA', title: '分糖果：同一堆糖列兩種算法', icon: '🍬', H: 384,
    key: { a: A, more: MORE, b: B, less: LESS, x: X, all: ALL, badx: BADX, bad: [18, 10], x0: X0, u: U, v: V, y1: Y1, y2: Y2 },
    // st＝第幾步；k1、k2：兩條長條長出來；eq：對齊線；sub：拿走 5x；cut：2x 分 2 份；p5、p7：分給 6 個人；bad：錯法的長條
    v0: { st: 0, k1: 0, k2: 0, eq: 0, sub: 0, cut: 0, p5: 0, p7: 0, bad: 0 },
    steps: [
      { t: '一堆糖果分給小朋友。每人 5 顆，發完還多 8 顆。', v: { st: 1, k1: 1 }, ms: 2000 },
      { t: '同一堆糖，改成每人 7 顆，就少 4 顆。最後那一段是空的，沒有糖。', v: { st: 2, k2: 1 }, ms: 2000 },
      { t: '糖果是同一堆，一顆也沒變。所以兩條有糖的部分一樣長，這就是等號的兩邊。', v: { st: 3, eq: 1 }, ms: 1400 },
      { t: '不知道有幾人，就設 x 人。第一種是 5x＋8 顆，第二種是 7x−4 顆。', v: { st: 4 }, ms: 1400 },
      { t: '5x＋8＝7x−4，兩邊都拿走 5x。上面剩 8，下面的 2x 是 8 再加上缺的 4，就是 12。', v: { st: 5, sub: 1 }, ms: 2400 },
      { t: '2x＝12，平分成 2 份，x＝6。', v: { st: 6, cut: 1 }, ms: 1400 },
      { t: '等一下，x 是人數！題目問糖果的話，還要再算 5×6＋8＝38 顆。', v: { st: 7, sub: 0, p5: 1 }, ms: 2400 },
      { t: '用第二種再檢查：7×6−4＝38 顆。兩種算法一樣，對了。', v: { st: 8, p7: 1 }, ms: 2000 },
      { t: '常見的錯：8−4＝4，4÷2＝2 人。代回去，一種是 18 顆、一種是 10 顆，不是同一堆糖。', v: { st: 9, bad: 1 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1);
      const hold = (a, b) => Math.min(c1(1 - (a - v.st) * 2.2), c1(1 - (v.st - b) * 2.2)), on = n => hold(n, n);
      const F = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 28 }, o)), mid = y => y + HT / 2 + 10;
      const candy = (x, y, u, n, o = {}) => { let g = ''; for (let i = 0; i < n; i++) g += h.circ(x + (i + 0.5) * u, y + HT / 2, 4.6, { fill: o.empty ? C.paper : C.pri, c: o.empty ? C.no : C.pri, w: 2 }); return g; };
      const end = (x, y0, y1, op) => h.line(x, y0, x, y1, { c: C.pur, w: 3, dash: '8 6', op });
      let s = '';
      if (hold(1, 8)) {
        const at = n => X0 + n * U, n1 = v.k1 * ALL, got = Math.min(n1, A * X), rest = Math.max(0, n1 - A * X), k7 = v.k2 * B * X, solid = Math.min(k7, ALL), a5 = c1(1 - v.sub * 2);
        let g = '';
        // 第一種：5x 那一塊＋多的 8 顆
        g += h.rect(at(0), Y1, got * U, HT, { fill: C.blueL, c: C.blue, w: 3, op: a5 }) + h.rect(at(A * X), Y1, rest * U, HT, { fill: C.priL, c: C.pri, w: 3 }) + candy(at(A * X), Y1, U, Math.floor(rest + 1e-6));
        g += F(at(A * X + MORE / 2), Y1 - 12, '多 8 顆', { size: 24, fill: C.pri, op: late(v.k1) });
        // 第二種：7x，最後 4 顆是空的。拿走 5x 以後剩右邊的 2x
        g += h.rect(at(0), Y2, Math.min(solid, A * X) * U, HT, { fill: C.blueL, c: C.blue, w: 3, op: a5 }) + h.rect(at(A * X), Y2, Math.max(0, solid - A * X) * U, HT, { fill: C.blueL, c: C.blue, w: 3 });
        g += h.rect(at(0) + 2, Y2 + 2, solid * U - 4, HT - 4, { fill: C.blueL, op: c1(1 - v.sub * 4) });   // 蓋掉 5x、2x 中間那條線，還沒拆開
        g += h.rect(at(ALL), Y2, Math.max(0, k7 - ALL) * U, HT, { fill: C.paper, c: C.no, w: 2.5, dash: '6 5' }) + h.g(Math.min(late(v.k2), hold(2, 4) + hold(7, 8)), candy(at(ALL), Y2, U, LESS, { empty: 1 }));
        g += F(at(ALL) + 7, Y2 - 12, '少 4 顆', { size: 22, anchor: 'start', fill: C.no, op: late(v.k2) });
        g += end(at(ALL), Y1 - 8, Y1 - 8 + (Y2 + HT + 16 - Y1) * v.eq, v.eq);
        // 塊裡的字
        g += F(at(15), mid(Y1), '每人 5 顆', { fill: C.blue, op: Math.min(late(v.k1), hold(1, 3)) }) + F(at(19), mid(Y2), '每人 7 顆', { fill: C.blue, op: Math.min(late(v.k2), hold(2, 3)) }) + F(at(15), mid(Y1), '5x', { size: 32, fill: C.blue, op: on(4) }) + F(at(19), mid(Y2), '7x', { size: 32, fill: C.blue, op: on(4) });
        g += h.g(Math.min(on(5), late(v.sub)), F(at(34), mid(Y2), '8', { fill: C.blue }) + F(at(40), mid(Y2), '4', { fill: C.no })) + h.span(at(30), at(42), Y2 + HT + 12, '2x', { down: 1, size: 28, c: C.blue, op: Math.min(on(5), late(v.sub)) });
        const c = late(v.cut) * hold(6, 6);
        g += h.line(at(36), Y2, at(36), Y2 + HT, { c: C.ok, w: 5, op: c }) + [30, 36].map(n => h.span(at(n) + 2, at(n + 6) - 2, Y2 + HT + 12, 'x＝6', { down: 1, size: 24, c: C.ok, op: c })).join('');
        // 分給 6 個人
        const q5 = late(v.p5), q7 = late(v.p7);
        for (let i = 0; i < X; i++) {
          const o5 = c1(q5 * X - i), o7 = c1(q7 * X - i);
          g += h.line(at(A * (i + 1)), Y1, at(A * (i + 1)), Y1 + HT, { c: C.blue, w: 3, op: o5 }) + F(at(A * (i + 0.5)), mid(Y1), '5', { fill: C.blue, op: o5 });
          g += (i < X - 1 ? h.line(at(B * (i + 1)), Y2, at(B * (i + 1)), Y2 + HT, { c: C.blue, w: 3, op: o7 }) : '') + F(at(B * (i + 0.5)), Y2 + HT + 30, '7', { fill: C.blue, op: o7 });
        }
        g += h.span(at(0), at(A * X), Y1 - 10, '6 人', { size: 24, op: q5 });
        const msg = (n, t, o) => F(320, 356, t, Object.assign({ size: 30, op: on(n) }, o)), top = (n, t) => F(320, 42, t, { size: 32, op: on(n) });
        g += top(1, '每人 5 顆，多 8 顆') + top(2, '每人 7 顆，少 4 顆') + top(3, '糖果＝糖果') + F(320, 42, '5x＋8＝7x−4', { size: 32, op: hold(4, 5) }) + top(6, '2x＝12') + top(7, 'x＝6 是人數') + top(8, 'x＝6 是人數');
        g += msg(3, '同一堆糖，一樣長', { fill: C.pur }) + msg(4, '設有 x 人') + msg(5, '2x＝8＋4＝12') + msg(6, 'x＝12÷2＝6', { fill: C.ok }) + msg(7, '糖果：5×6＋8＝38（顆）', { fill: C.ok }) + msg(8, '檢查：7×6−4＝38（顆）✓', { fill: C.ok });
        s += h.g(hold(1, 8), g);
      }
      if (on(9)) {
        const k = late(v.bad), at = n => X0 + n * V * k, bx = (a, b, y, f, c, o) => h.rect(at(a), y, (b - a) * V * k, HT, Object.assign({ fill: f, c, w: 3 }, o)), T = (n, y, t, c) => F(at(n), y, t, { fill: c, op: late(k) });
        const p = A * BADX, q = B * BADX, e1 = p + MORE, e2 = q - LESS;
        s += h.g(on(9), F(320, 42, '✗ 8−4＝4，4÷2＝2（人）', { size: 30, fill: C.no })
          + bx(0, A, Y1, C.blueL, C.blue) + bx(A, p, Y1, C.blueL, C.blue) + bx(p, e1, Y1, C.priL, C.pri) + T(A / 2, mid(Y1), '5', C.blue) + T(A * 1.5, mid(Y1), '5', C.blue) + T(p + MORE / 2, mid(Y1), '8', C.pri) + end(at(e1), Y1 - 10, Y1 + HT + 10) + F(at(e1) + 16, mid(Y1), '18 顆', { anchor: 'start', op: late(k) })
          + bx(0, B, Y2, C.blueL, C.blue) + bx(B, e2, Y2, C.blueL, C.blue) + bx(e2, q, Y2, C.paper, C.no, { dash: '6 5' }) + T(B / 2, mid(Y2), '7', C.blue) + T((B + e2) / 2, mid(Y2), '3', C.blue) + T(e2 + LESS / 2, mid(Y2), '少 4', C.no) + end(at(e2), Y2 - 10, Y2 + HT + 10) + F(at(q) + 16, mid(Y2), '10 顆', { anchor: 'start', op: late(k) })
          + F(320, 356, '多 8 到少 4，差的是 8＋4＝12', { size: 28, fill: C.ok, op: late(k) }));
      }
      return s;
    },
    prac: [
      { q: '每人分 4 顆會多 9 顆，每人分 6 顆會少 5 顆。糖果有幾顆？', calc: { f: 'candy', a: 4, p: 9, b: 6, q: -5 }, opts: ['7 顆', '2 顆', '37 顆', '17 顆'], ans: 2,
        why: '設有 x 人，4x＋9＝6x−5，14＝2x，x＝7。糖果是 4×7＋9＝37 顆。7 是人數，不是糖果；2 是用 (9−5)÷2 算的，多和少要相加；17 是拿錯的 2 人去算 4×2＋9。' },
      { q: '把鉛筆分給小朋友，每人 3 枝多 10 枝，每人 5 枝少 6 枝。設有 x 人，哪個方程式對？', calc: { f: 'setup', a: 3, p: 10, b: 5, q: -6 }, opts: ['3x＋10＝5x−6', '3x−10＝5x＋6', '3x＋10＝5x＋6', '3(x＋10)＝5(x−6)'], ans: 0,
        why: '兩邊都是鉛筆的總數：3x＋10＝5x−6。3x−10＝5x＋6 是多和少寫反了；3x＋10＝5x＋6 是把少 6 枝當成多 6 枝；3(x＋10)＝5(x−6) 是把 10 枝和 6 枝加到人數上了。' },
      { q: '每人分 6 顆會多 20 顆，每人分 8 顆還是多 2 顆。有幾個人？', calc: { f: 'people', a: 6, p: 20, b: 8, q: 2 }, fields: [{ suf: '人', t: 'num' }], ans: [9],
        why: '設有 x 人，6x＋20＝8x＋2，18＝2x，x＝9。寫 11 是用 (20＋2)÷2，可是兩次都是多，差的是 20−2；寫 74 是糖果的顆數，題目問的是人數。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
