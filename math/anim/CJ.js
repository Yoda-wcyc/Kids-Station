/* anim/CJ.js — 🎬 CJ 乘起來是 0，有幾個解（八上 4-1）：乘起來是 0，至少一個是 0。(x−2)(x−5)＝0 讓 x 在數線上走；錯法 x^{2}＝5x 約掉 x 弄丟 0、右邊是 10 就拆開。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：x 在數線上走，兩個括號一藍一紫；算式一次只留兩行，解掉到數線上。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const R = [2, 5], NO = 3, WID = [4, 3];         // 主角 (x−2)(x−5)＝0；NO＝不行的例子；WID＝第 1 步長方形的寬、高
  const LOSE = 5, TEN = 10, SGN = [-4, 1];        // x^{2}＝5x；(x−2)(x−5)＝10；(x＋4)(x−1)＝0
  const S = {
    id: 'CJ', title: '乘起來是 0，有幾個解', icon: '0️⃣', H: 384, look: 2,
    key: { r: R, no: NO, wid: WID, lose: LOSE, ten: TEN, tenSol: [0, 7], sgn: SGN },
    v0: { p: 0 },   // p＝演到第幾步，每一步裡的先後都從 p 的小數算
    steps: [
      { t: '兩個數相乘等於 0。長方形的面積要變成 0，至少一邊要縮成 0。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '(x−2)(x−5)＝0。讓 x 在數線上走，看兩個括號變成多少。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '走到 x＝2，第一個括號變成 0，整個就是 0。走到 x＝5，換第二個括號變成 0。', v: { p: 3 }, ms: 5000, lin: ['p'] },
      { t: '其他地方兩個括號都不是 0，例如 x＝3：1×(−2)＝−2。所以只有兩個解：x＝2 或 x＝5。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: 'x^{2}−7x＋10＝0 怎麼解？先因式分解成 (x−2)(x−5)＝0，再讓兩個括號各自等於 0。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '錯法：x^{2}＝5x 兩邊約掉 x，只剩 x＝5。可是 x＝0 時 0×0＝5×0 也對，被弄丟了！', v: { p: 6 }, ms: 5000, lin: ['p'] },
      { t: 'x 可能是 0，不能拿來除。兩邊同減 5x：x^{2}−5x＝0，x(x−5)＝0，所以 x＝0 或 5。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '錯法：(x−2)(x−5)＝10，寫成 x−2＝10。乘起來是 10 的組合太多了，只有 0 可以拆。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '右邊不是 0，要先乘開，兩邊同減 10：x^{2}−7x＝0，x(x−7)＝0，所以 x＝0 或 7。', v: { p: 9 }, ms: 5000, lin: ['p'] },
      { t: '注意符號：(x＋4)(x−1)＝0，讓 x＋4 變成 0 的是 −4，不是 4。另一個解是 1。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, n0 = h.n, N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - c1(now / 0.03), into = c1((now - 0.025) / 0.03);   // 第 N 步演到 now（0～1）；上一步的字先退場
      const M = (x, y, s, z, c) => {   // 次方跟底數空一點點，六種風格的字型都不會黏在一起
        const T = s.split(/(?=\^)|(?<=\})/), w = T.map(t => h.mathW(t, z) + z * 0.06), a = x - w.reduce((p, q) => p + q, -z * 0.06) / 2;
        return T.map((t, i) => h.math(a + w.slice(0, i).reduce((p, q) => p + q, 0), y + z * 0.36, t, { size: z, fill: c, anchor: 'start' })).join('');
      };
      const pop = (x, y, k, s, z, c) => k >= 1 ? M(x, y, s, z, c) : h.pop(x, y, k, M(0, 0, s, z, c));
      // 有括號的算式：第一個因式藍、第二個因式紫（只有一個括號時，前面的 x 藍、括號紫）
      const eq = (x, y, k, s, z) => {
        const m = /^(\(x[^)]*\)|x(?=\())(\([^)]*\))(＝.*)$/.exec(s); if (!m) return pop(x, y, k, s, z);
        const w = m.slice(1).map(t => h.mathW(t, z)), g = z * 0.08, a = -(w[0] + w[1] + w[2] + 2 * g) / 2, put = (X, Y) => [C.blue, C.pur, C.ink].map((c, i) => h.math(X + a + w.slice(0, i).reduce((p, q) => p + q + g, 0), Y + z * 0.36, m[i + 1], { size: z, fill: c, anchor: 'start' })).join('');
        return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0));
      };
      const br = r => `x${r < 0 ? '＋' : '−'}${Math.abs(r)}`, one = x => Math.round(x * 10) / 10, dash = { c: C.mute, w: 3, dash: '9 8' };

      // x 走路：上面數線、下面兩個括號和乘起來多少
      const AX = { a: [60, 580, 150, -1, 7], b: [60, 580, 150, -5, 5] };
      const walk = (P, L, x, dot) => {
        const X = one(x), a = one(X - P[0]), b = one(X - P[1]), box = (cx, w, lab, val, c) => h.rect(cx - w / 2, 214, w, 100, { fill: val === 0 ? C.okL : C.paper, c: val === 0 ? C.ok : C.ink, w: val === 0 ? 6 : 4, rx: 16 }) + M(cx, 238, lab, 34, c) + M(cx, 284, n0(val), n0(val).length > 4 ? 40 : 48, val === 0 ? C.ok : C.ink);
        return eq(320, 36, 1, `(${br(P[0])})(${br(P[1])})＝0`, 48) + L.draw({ size: 32 }) + dot + h.circ(L.x(X), 150, 11, { fill: C.pri, c: C.pri, w: 4 }) + M(L.x(X), 106, 'x＝' + n0(X, 1), 38, C.pri) + box(114, 176, br(P[0]), a, C.blue) + M(226, 264, '×', 46) + box(338, 176, br(P[1]), b, C.pur) + M(450, 264, '＝', 46) + box(550, 144, '乘起來', a * b, C.ink);
      };
      const sol = (L, v0, op) => h.circ(L.x(v0), 150, 11, { fill: C.ok, c: C.ok, w: 4, op });

      const stage = (n, t) => {
        const on = (a, b) => c1((t - a) / (b - a)), E = (a, b) => { const k = on(a, b); return k * k * (3 - 2 * k); };
        if (n === 1) {   // 一個寬縮成 0、一個高縮成 0
          const k = E(0.2, 0.76), U = 50, y1 = 234, a = WID[0] * (1 - k), b = WID[1] * (1 - k), [w, ht] = [WID[0] * U, WID[1] * U];
          return h.rect(60, y1 - ht, w, ht, dash) + h.rect(60, y1 - ht, a * U, ht, { fill: C.blueL, c: C.blue, w: 4 }) + h.line(60, y1 - ht, 60, y1, { c: C.blue, w: 9 }) + h.rect(380, y1 - ht, w, ht, dash) + h.rect(380, y1 - b * U, w, b * U, { fill: C.priL, c: C.pri, w: 4 }) + h.line(380, y1, 380 + w, y1, { c: C.pri, w: 9 }) +
            M(160, 44, '寬縮成 0', 42, C.blue) + M(480, 44, '高縮成 0', 42, C.pri) + M(160, 276, `${n0(a, 1)}×${WID[1]}＝${n0(Math.round(a * 10) * WID[1] / 10, 1)}`, 46) + M(480, 276, `${WID[0]}×${n0(b, 1)}＝${n0(Math.round(b * 10) * WID[0] / 10, 1)}`, 46) + pop(320, 346, on(0.82, 0.94), '至少一邊是 0', 48, C.ok);
        }
        if (n < 5) {
          const x = n === 2 ? on(0.03, 0.8) : n === 3 ? h.lerp(h.lerp(1, R[0], E(0.04, 0.24)), R[1], E(0.5, 0.86)) : h.lerp(R[1], NO, E(0.06, 0.4)), L = h.axis(...AX.a), a = n < 3 ? 0 : n > 3 ? 1 : on(0.24, 0.3), b = n < 3 ? 0 : n > 3 ? 1 : on(0.86, 0.92);
          return walk(R, L, x, sol(L, R[0], a) + sol(L, R[1], b)) + (n === 3 ? pop(180, 350, a, 'x＝2 ✓', 44, C.ok) + pop(460, 350, b, 'x＝5 ✓', 44, C.ok) : n === 4 ? (t < 0.76 ? pop(320, 350, on(0.44, 0.52), 'x＝3 不行，不是 0', 44, C.no) : pop(320, 350, on(0.76, 0.86), '只有 x＝2 或 x＝5', 46, C.ok)) : '');
        }
        // 一行一行推下來（最多留兩行），最後一行的兩個因式各自等於 0，解掉到數線上
        const flow = (L, B) => {
          const d = Math.min(0.2, 0.56 / L.length), s0 = i => 0.02 + i * d, sc = L.reduce((k, _, i) => k + (i > 1 ? E(s0(i) - 0.05, s0(i)) : 0), 0), A = h.axis(60, 580, 312, -1, 8), dr = E(0.74, 0.86);
          return L.map(([m, note], i) => { const y = i ? 36 + 66 * (i - sc) : h.lerp(120, 36, E(0.03, 0.15)) - 66 * sc, k = on(s0(i), s0(i) + 0.06), op = c1(1 - (sc - i) * 2.5); return h.g(op, eq(note || i ? 210 : 320, y, k, m, 46) + (note ? pop(508, y, on(s0(i) + 0.02, s0(i) + 0.08), note, 34, C.pri) : '')); }).join('') + A.draw({ size: 32 }) +
            B.map(([m, r], i) => { const x = i ? 470 : 170, c = i ? C.pur : C.blue, X = A.x(r), k = on(0.62 + i * 0.03, 0.69 + i * 0.03); return h.arrow([i ? 260 : 170, 130], h.mix([i ? 260 : 170, 130], [i ? 420 : 170, 162], on(0.58, 0.64)), { c, w: 5, s: 16, op: on(0.58, 0.6) }) + h.pop(x, 194, k, h.rect(-104, -30, 208, 60, { fill: i ? C.purL : C.blueL, c: C.ink, w: 4, rx: 14 }) + M(0, 0, m, 44, c)) + (dr > 0 ? h.circ(h.lerp(x, X, dr), h.lerp(226, 312, dr), 11, { fill: C.ok, c: C.ok, w: 4 }) : '') + pop(X, 272, on(0.87 + i * 0.03, 0.95 + i * 0.03), 'x＝' + r, 42, C.ok); }).join('');
        };
        if (n === 5) return flow([['x^{2}−7x＋10＝0'], ['(x−2)(x−5)＝0', '因式分解']], [['x−2＝0', 2], ['x−5＝0', 5]]);
        if (n === 7) return flow([['x^{2}＝5x'], ['x^{2}−5x＝0', '兩邊同減 5x'], ['x(x−5)＝0', '因式分解']], [['x＝0', 0], ['x−5＝0', 5]]);
        if (n === 9) return flow([['(x−2)(x−5)＝10'], ['x^{2}−7x＋10＝10', '先乘開'], ['x^{2}−7x＝0', '兩邊同減 10'], ['x(x−7)＝0', '因式分解']], [['x＝0', 0], ['x−7＝0', 7]]);
        if (n === 6) {   // 約掉 x；兩個長方形一樣高（x），x＝5 和 x＝0 時面積都一樣
          const s = 'x×x＝5×x', z = 48, w = h.mathW(s, z), wx = h.mathW('x', z), x0 = 170 - w / 2, k = on(0.1, 0.2), x = LOSE * (1 - E(0.42, 0.78)), X = one(x), U = 22, y1 = 188, L = h.axis(60, 580, 312, -1, 6), same = X === LOSE || X === 0;
          const cut = a => k > 0 ? h.line(a - 5, 56, h.lerp(a - 5, a + wx + 5, k), h.lerp(56, 18, k), { c: C.no, w: 7 }) : '', box = (cx, wd, f, c) => h.rect(cx - 55, y1 - 110, 110, 110, dash) + h.rect(cx - 55, y1 - x * U, wd * U, x * U, { fill: f, c, w: 4 }) + h.line(cx - 55, y1, cx - 55 + wd * U, y1, { c, w: 7 });
          return (t < 0.84 ? pop(170, 38, on(0.01, 0.06), s, z) + cut(x0 + h.mathW('x×', z)) + cut(x0 + w - wx) + pop(476, 38, on(0.22, 0.3), '只剩 x＝5 ✗', 44, C.no) : pop(320, 38, on(0.84, 0.92), '0×0＝5×0，也對！', 48, C.ok)) +
            h.g(on(0.02, 0.07), box(170, x, C.blueL, C.blue) + box(470, LOSE, C.priL, C.pri) + M(170, 218, `x×x＝${n0(X * X)}`, 42, C.blue) + M(470, 218, `5×x＝${n0(LOSE * X)}`, 42, C.pri) + M(320, 134, same ? '＝' : '≠', 60, same ? C.ok : C.no) + L.draw({ size: 32 }) + h.circ(L.x(LOSE), 312, 11, { fill: C.ok, c: C.ok, w: 4 })) +
            (X > 0 && X < LOSE ? h.circ(L.x(X), 312, 11, { fill: C.pri, c: C.pri, w: 4 }) : '') + pop(L.x(LOSE), 272, on(0.3, 0.36), 'x＝5', 38, C.ok) + (X === 0 ? h.circ(L.x(0), 312, 11, { fill: C.paper, c: C.no, w: 5 }) : '') + pop(L.x(0) + 62, 272, on(0.9, 0.98), 'x＝0 弄丟了', 38, C.no);
        }
        if (n === 8) {   // 面積一直是 10，兩邊可以是很多種
          const U = 34, w = h.lerp(2.5, 10, E(0.2, 0.5)), y1 = 220, x0 = 36, SH = [[2.5, 4], [5, 2], [10, 1]];
          return pop(184, 38, on(0.01, 0.06), '(x−2)(x−5)＝10', 42) + pop(514, 38, on(0.08, 0.15), 'x−2＝10', 42, C.no) + SH.map(([a, b]) => w >= a - 0.01 ? h.rect(x0, y1 - b * U, a * U, b * U, dash) : '').join('') + h.rect(x0, y1 - 10 / w * U, w * U, 10 / w * U, { fill: C.priL, c: C.pri, w: 5, op: on(0.02, 0.07) }) + M(x0 + w * U / 2, y1 - 5 / w * U, '10', Math.min(44, 10 / w * U - 2), C.pri) +
            SH.map(([a, b], i) => pop(510, 112 + i * 56, i ? c1((w - a) * 3 + 1) : on(0.12, 0.2), `${n0(a)}×${b}＝10`, 42)).join('') + pop(320, 278, on(0.56, 0.63), 'x＝12，代回去 10×7＝70', 44) + pop(150, 342, on(0.74, 0.81), '不是 10 ✗', 48, C.no) + h.pop(456, 342, on(0.9, 0.98), h.rect(-158, -32, 316, 64, { fill: C.okL, c: C.ok, w: 5, rx: 16 }) + M(0, 0, '只有 0 可以拆', 42, C.ok));
        }
        const L = h.axis(...AX.b), x = t < 0.3 ? h.lerp(5, -SGN[0], on(0.02, 0.14)) : h.lerp(-SGN[0], SGN[0], E(0.34, 0.74));   // 10：先走到 4 停一下，再走到 −4
        return walk(SGN, L, x, h.circ(L.x(4), 150, 11, { fill: C.paper, c: C.no, w: 5 }) + sol(L, SGN[1], on(0.86, 0.92))) + pop(L.x(4) - 6, 106, on(0.6, 0.68), '4 不行', 36, C.no) + pop(170, 350, on(0.74, 0.82), 'x＝−4 ✓', 44, C.ok) + pop(470, 350, on(0.88, 0.97), 'x＝1 ✓', 44, C.ok);
      };
      const live = N > 2 && N < 5;   // 3、4 接著上一步走，數線不用重出，只退上一步的字
      return h.band(0, C.purL) + (N > 1 && out > 0 && !live ? h.g(out, stage(N - 1, 1)) + h.g(into, stage(N, now)) : stage(N, now));
    },
    prac: [
      { q: '(x−3)(x＋6)＝0 的解是？', calc: { f: 'roots', r: [3, -6] }, opts: ['−3 或 6', '3 或 6', '3 或 −6', '只有 3'], ans: 2,
        why: 'x−3＝0 得到 3，x＋6＝0 得到 −6，所以是 3 或 −6。−3 或 6 是照抄括號裡的數，沒有變號；3 或 6 只有第一個括號變號；只有 3 是忘了第二個括號也可以是 0。' },
      { q: 'x^{2}＝8x 的解是？', calc: { f: 'lose', k: 8 }, opts: ['只有 8', '0 或 8', '0 或 −8'], ans: 1,
        why: '兩邊同減 8x：x^{2}−8x＝0，x(x−8)＝0，所以是 0 或 8。只有 8 是兩邊約掉 x，把 0 弄丟了；0 或 −8 是 x−8＝0 的 8 沒有變號，代回去 64 不等於 −64。' },
      { q: '(x−1)(x−4)＝10 的解是？', calc: { f: 'prod', r: [1, 4], m: 10 }, opts: ['6 或 −1', '11 或 14', '1 或 4', '−6 或 1'], ans: 0,
        why: '先乘開：x^{2}−5x＋4＝10，兩邊同減 10 得到 x^{2}−5x−6＝0，(x−6)(x＋1)＝0，所以是 6 或 −1。11 或 14 是讓兩個括號都等於 10；1 或 4 是把右邊的 10 當成 0；−6 或 1 是分解對了，解沒有變號。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CJ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
