/* anim/CJ.js — 🎬 CJ 乘起來是 0，有幾個解（八上 4-1）：乘起來是 0，至少一個是 0。(x−2)(x−5)＝0 讓 x 在數線上走；錯法 x^{2}＝5x 約掉 x 弄丟 0、右邊是 10 就拆開。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const R = [2, 5], NO = 3, WID = [4, 3];         // 主角 (x−2)(x−5)＝0；NO＝不行的例子；WID＝第 1 步長方形的寬、高
  const LOSE = 5, TEN = 10, SGN = [-4, 1];        // x^{2}＝5x；(x−2)(x−5)＝10；(x＋4)(x−1)＝0
  const S = {
    id: 'CJ', title: '乘起來是 0，有幾個解', icon: '0️⃣', H: 400,
    key: { r: R, no: NO, wid: WID, lose: LOSE, ten: TEN, tenSol: [0, 7], sgn: SGN },
    v0: { p: 0 },                                  // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: '兩個數相乘等於 0。長方形的面積要變成 0，至少一邊要縮成 0。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '(x−2)(x−5)＝0。讓 x 在數線上走，看兩個括號變成多少。', v: { p: 2 }, ms: 2600, lin: ['p'] },
      { t: '走到 x＝2，第一個括號變成 0，整個就是 0。走到 x＝5，換第二個括號變成 0。', v: { p: 3 }, ms: 5200, lin: ['p'] },
      { t: '其他地方兩個括號都不是 0，例如 x＝3：1×(−2)＝−2。所以只有兩個解：x＝2 或 x＝5。', v: { p: 4 }, ms: 3000, lin: ['p'] },
      { t: 'x^{2}−7x＋10＝0 怎麼解？先因式分解成 (x−2)(x−5)＝0，再讓兩個括號各自等於 0。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '錯法：x^{2}＝5x 兩邊約掉 x，只剩 x＝5。可是 x＝0 時 0×0＝5×0 也對，被弄丟了！', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: 'x 可能是 0，不能拿來除。兩邊同減 5x：x^{2}−5x＝0，x(x−5)＝0，所以 x＝0 或 5。', v: { p: 7 }, ms: 3800, lin: ['p'] },
      { t: '錯法：(x−2)(x−5)＝10，寫成 x−2＝10。乘起來是 10 的組合太多了，只有 0 可以拆。', v: { p: 8 }, ms: 4600, lin: ['p'] },
      { t: '右邊不是 0，要先乘開，兩邊同減 10：x^{2}−7x＝0，x(x−7)＝0，所以 x＝0 或 7。', v: { p: 9 }, ms: 4600, lin: ['p'] },
      { t: '注意符號：(x＋4)(x−1)＝0，讓 x＋4 變成 0 的是 −4，不是 4。另一個解是 1。', v: { p: 10 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, n = h.n, M = (x, y, s, size, fill, o) => h.math(x, y, s, Object.assign({ size, fill }, o));
      const u = k => c1(v.p - k + 1), hold = (a, b) => Math.min(c1((v.p - a + 0.88) * 8), c1(1 - (v.p - b) * 10));   // 第 a～b 步看得到；舊的先消失、新的再出現
      const part = (k, a, b) => { const x = c1((u(k) - a) / (b - a)); return x * x * (3 - 2 * x); };                  // 第 k 步裡 a～b 這一段的進度
      const br = r => `x${r < 0 ? '＋' : '−'}${Math.abs(r)}`, par = x => x < 0 ? `(${n(x)})` : n(x);
      let s = '';

      if (hold(1, 1)) {   // 兩個長方形：一個寬縮成 0、一個高縮成 0
        const k = part(1, 0.3, 0.95), U = 45, y1 = 230, a = WID[0] * (1 - k), b = WID[1] * (1 - k), g = { c: C.mute, dash: '7 6' };
        s += h.g(hold(1, 1),
          h.rect(60, y1 - WID[1] * U, WID[0] * U, WID[1] * U, g) + h.rect(60, y1 - WID[1] * U, a * U, WID[1] * U, { fill: C.blueL, c: C.blue, w: 3 }) + h.line(60, y1 - WID[1] * U, 60, y1, { c: C.blue, w: 6 }) +
          h.rect(380, y1 - WID[1] * U, WID[0] * U, WID[1] * U, g) + h.rect(380, y1 - b * U, WID[0] * U, b * U, { fill: C.priL, c: C.pri, w: 3 }) + h.line(380, y1, 380 + WID[0] * U, y1, { c: C.pri, w: 6 }) +
          M(150, 50, '寬縮成 0', 28, C.blue) + M(470, 50, '高縮成 0', 28, C.pri) + M(150, 290, `${n(a, 1)}×${WID[1]}＝${n(Math.round(a * 10) * WID[1] / 10, 1)}`, 34) + M(470, 290, `${WID[0]}×${n(b, 1)}＝${n(Math.round(b * 10) * WID[0] / 10, 1)}`, 34) +
          h.g(part(1, 0.9, 1), h.rect(110, 326, 420, 52, { fill: C.okL, c: C.ok, rx: 12 }) + M(320, 362, '乘起來是 0：至少一個是 0', 28, C.ok)));
      }

      // x 走路：上面數線、下面兩個括號和乘積
      const walk = (P, L, x) => {
        x = Math.round(x * 10) / 10; const a = Math.round((x - P[0]) * 10) / 10, b = Math.round((x - P[1]) * 10) / 10;
        const box = (cx, w, lab, val) => h.rect(cx - w / 2, 212, w, 100, { fill: val === 0 ? C.okL : C.paper, c: val === 0 ? C.ok : C.mute, w: 3, rx: 12 }) + M(cx, 246, lab, 26) + M(cx, 294, n(val), 36, val === 0 ? C.ok : C.ink);
        return M(320, 40, `(${br(P[0])})(${br(P[1])})＝0`, 34) + L.draw() + box(120, 170, br(P[0]), a) + M(225, 276, '×', 32) + box(330, 170, br(P[1]), b) + M(435, 276, '＝', 32) + box(530, 150, '乘起來', a * b);
      };
      if (hold(2, 4)) {
        const x = v.p <= 2 ? part(2, 0.3, 0.95) : v.p <= 3 ? h.lerp(h.lerp(1, R[0], part(3, 0.08, 0.3)), R[1], part(3, 0.55, 0.92)) : h.lerp(R[1], NO, part(4, 0.15, 0.6)), L = h.axis(60, 580, 150, -1, 7), bad = part(4, 0.5, 0.6);
        s += h.g(hold(2, 4), walk(R, L, x) + L.dot(R[0], '', { c: C.ok, op: part(3, 0.28, 0.32) }) + L.dot(R[1], '', { c: C.ok, op: part(3, 0.9, 0.94) }) + L.dot(x, 'x＝' + n(x, 1), { c: bad > 0.5 ? C.no : C.pri }) +
          h.g(hold(3, 3), M(170, 362, '0×(−3)＝0', 28, C.ok, { op: part(3, 0.32, 0.4) }) + M(470, 362, '3×0＝0', 28, C.ok, { op: part(3, 0.92, 1) })) +
          h.g(hold(4, 4), M(320, 350, `${NO - R[0]}×${par(NO - R[1])}＝${n((NO - R[0]) * (NO - R[1]))}，不是 0`, 28, C.no, { op: part(4, 0.6, 0.7) }) + M(320, 388, `解：x＝${R[0]} 或 x＝${R[1]}`, 28, C.ok, { op: part(4, 0.85, 0.95) })));
      }

      // 一行一行推下來，最後分成兩邊，掉到數線上。L＝[式子, 旁註]，B＝[式子, 解]
      const flow = (k, L, B, lo, hi, end) => {
        if (!hold(k, k)) return '';
        const d = 0.45 / L.length, y = i => 168 - 44 * (L.length - 1 - i), A = h.axis(60, 580, 312, lo, hi), b0 = part(k, 0.62, 0.72), dr = part(k, 0.74, 0.88);
        return h.g(hold(k, k), L.map(([m, note], i) => { const q = part(k, 0.15 + i * d, 0.15 + (i + 0.7) * d); return h.g(q, M(270, y(i) - 14 * (1 - q), m, 30) + (note ? h.text(420, y(i) - 14 * (1 - q), note, { size: 22, fill: C.pur, anchor: 'start' }) : '')); }).join('') + A.draw() +
          B.map(([m, r], i) => { const cx = i ? 480 : 160, from = [i ? 310 : 230, 178]; return h.g(b0, h.arrow(from, h.mix(from, [cx, 204], b0), { c: C.mute, w: 3 }) + h.rect(cx - 122, 206, 244, 44, { fill: C.okL, c: C.ok, rx: 10 }) + M(cx, 237, m, 26, C.ok)) + (dr > 0.01 ? h.circ(h.lerp(cx, A.x(r), dr), h.lerp(256, 312, dr), 9, { fill: C.ok }) : ''); }).join('') + M(320, 388, end, 28, C.ok, { op: part(k, 0.88, 0.98) }));
      };
      s += flow(5, [['x^{2}−7x＋10＝0'], ['(x−2)(x−5)＝0', '乘是 10、加是 −7']], [['x−2＝0 → x＝2', 2], ['x−5＝0 → x＝5', 5]], -1, 8, 'x＝2 或 x＝5');
      s += flow(7, [['x^{2}＝5x'], ['x^{2}−5x＝0', '兩邊同減 5x'], ['x(x−5)＝0', '提出 x']], [['x＝0', 0], ['x−5＝0 → x＝5', 5]], -1, 8, 'x＝0 或 x＝5');
      s += flow(9, [['(x−2)(x−5)＝10'], ['x^{2}−7x＋10＝10', '先乘開'], ['x^{2}−7x＝0', '兩邊同減 10'], ['x(x−7)＝0', '提出 x']], [['x＝0', 0], ['x−7＝0 → x＝7', 7]], -1, 8, '代回去：(−2)×(−5)＝10、5×2＝10');

      if (hold(6, 6)) {   // 約掉 x；下面兩個長方形一樣高（x），x＝5 和 x＝0 時面積都一樣
        const z = 36, eq = 'x×x＝5×x', W = h.mathW(eq, z), x0 = 210 - W / 2, wx = h.mathW('x', z), k = part(6, 0.15, 0.3), x = LOSE * (1 - part(6, 0.5, 0.9)), xr = Math.round(x * 10) / 10, U = 20, y1 = 200, L = h.axis(60, 580, 296, -1, 6);
        const cut = x1 => k > 0.01 ? h.line(x1 - 4, 50, h.lerp(x1 - 4, x1 + wx + 4, k), h.lerp(50, 18, k), { c: C.no, w: 5 }) : '', same = xr === LOSE || xr === 0, g = { c: C.mute, dash: '7 6' };
        s += h.g(hold(6, 6), M(210, 46, eq, z) + cut(x0 + h.mathW('x×', z)) + cut(x0 + W - wx) + M(470, 46, '只剩 x＝5 ✗', 28, C.no, { op: part(6, 0.3, 0.4) }) +
          h.rect(110, y1 - LOSE * U, LOSE * U, LOSE * U, g) + h.rect(110, y1 - x * U, x * U, x * U, { fill: C.purL, c: C.pur, w: 3 }) + h.line(110, y1, 110 + x * U, y1, { c: C.pur, w: 5 }) +
          h.rect(430, y1 - LOSE * U, LOSE * U, LOSE * U, g) + h.rect(430, y1 - x * U, LOSE * U, x * U, { fill: C.blueL, c: C.blue, w: 3 }) + h.line(430, y1, 430 + LOSE * U, y1, { c: C.blue, w: 5 }) +
          M(160, 236, `x×x＝${n(xr * xr)}`, 28, C.pur) + M(480, 236, `5×x＝${n(LOSE * xr)}`, 28, C.blue) + M(320, 170, same ? '＝' : '≠', 40, same ? C.ok : C.no) +
          L.draw() + L.dot(LOSE, '', { c: C.ok }) + L.dot(0, '', { c: C.no, open: 1, op: part(6, 0.88, 0.94) }) + (x > 0 && x < LOSE ? L.dot(x, '', { c: C.pri }) : '') + M(320, 384, 'x＝0：0×0＝5×0，也對！', 28, C.no, { op: part(6, 0.9, 1) }));
      }

      if (hold(8, 8)) {   // 面積一直是 10，兩邊可以是很多種
        const U = 28, w = h.lerp(2.5, 10, part(8, 0.2, 0.65)), y1 = 200, x0 = 50, SH = [[2.5, 4], [5, 2], [10, 1]];
        s += h.g(hold(8, 8), M(170, 44, '(x−2)(x−5)＝10', 32) + M(480, 44, 'x−2＝10 ✗', 30, C.no) +
          SH.map(([a, b]) => h.rect(x0, y1 - b * U, a * U, b * U, { c: C.mute, dash: '7 6', op: w >= a - 0.01 ? 1 : 0 })).join('') + h.rect(x0, y1 - 10 / w * U, w * U, 10 / w * U, { fill: C.priL, c: C.pri, w: 3 }) + M(190, 236, '面積一直是 10', 26, C.pri) +
          SH.map(([a, b], i) => M(480, 98 + i * 40, `${n(a)}×${b}＝10`, 28, C.ink, { op: c1((w - a) * 4 + 1) })).join('') + M(480, 226, '還有很多種…', 26, C.ink, { op: part(8, 0.65, 0.72) }) +
          h.g(part(8, 0.75, 0.85), h.rect(40, 262, 560, 116, { fill: C.noL, c: C.no, rx: 12 }) + M(320, 306, 'x−2＝10 會得到 x＝12', 28, C.no) + M(320, 354, '代回去：10×7＝70，不是 10', 28, C.no)));
      }

      if (hold(10, 10)) {
        const x = h.lerp(-SGN[0], SGN[0], part(10, 0.4, 0.85)), L = h.axis(60, 580, 150, -5, 5), t = part(10, 0.85, 0.9);
        s += h.g(hold(10, 10), walk(SGN, L, x) + L.dot(4, '4 不行', { c: C.no, open: 1, op: c1((3 - x) * 2) }) + L.dot(1, '', { c: C.ok, op: t }) + L.dot(x, 'x＝' + n(x, 1), { c: t > 0.5 ? C.ok : C.pri }) +
          M(320, 362, 'x＋4＝0 → x＝−4，x−1＝0 → x＝1', 28, C.ok, { op: part(10, 0.88, 0.98) }));
      }
      return s;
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
