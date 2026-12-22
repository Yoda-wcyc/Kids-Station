/* anim/CL.js — 🎬 CL 公式解：根號裡看幾個解（八上 4-2）：x^{2}＋6x＋c＝0，c 從 5 變到 10，兩個解靠近、碰在一起（重根）、消失；再用公式算 2x^{2}−5x＋1＝0；錯法 x^{2}＋3x−2＝0 的根號裡寫成 9−8。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const MID = -3, SQ = 9, CS = [5, 8, 9, 10];      // (x＋3)^{2}＝9−c，中間在 −3
  const EQ = [2, -5, 1], WR = [1, 3, -2];          // 公式的例子；錯法的例子（a, b, c）
  const S = {
    id: 'CL', title: '公式解：根號裡看幾個解', icon: '🔑', H: 400,
    key: { mid: MID, sq: SQ, cs: CS, eq: EQ, wr: WR, dEq: 17, dWr: 17, bad: 1 },
    v0: { p: 0 },                                   // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: 'x^{2}＋6x＋5＝0 配方變成 (x＋3)^{2}＝4。從 −3 左右各走 2，得到 −1 和 −5。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '最後的數改成 8：(x＋3)^{2}＝1，左右只走 1，變成 −2 和 −4。兩點靠近了。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '改成 9：(x＋3)^{2}＝0，左右都不用走。兩點碰在一起，只剩 −3，叫做重根。', v: { p: 3 }, ms: 3000, lin: ['p'] },
      { t: '改成 10：(x＋3)^{2}＝−1。任何數的平方都不會是負的，所以兩點消失，沒有解。', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '所以有幾個解，看配方後右邊是正的、是 0、還是負的。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '每一條 ax^{2}＋bx＋c＝0 照樣配方，就會得到這個公式。根號裡的 b^{2}−4ac 用來看有幾個解。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '2x^{2}−5x＋1＝0：b 是 −5，所以 −b 是 5；根號裡是 25−8＝17。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '看數線：中間是 [[5/4]]，左右走一樣遠。整個上面都要÷4，不是只有根號÷4。', v: { p: 8 }, ms: 4200, lin: ['p'] },
      { t: '錯法：x^{2}＋3x−2＝0，根號裡寫成 9−8＝1。c 是 −2，減負的要變加：9＋8＝17。', v: { p: 9 }, ms: 4400, lin: ['p'] },
      { t: '整理一下：根號裡大於 0 有兩個解，等於 0 是重根，小於 0 沒有解。', v: { p: 10 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, n = h.n, M = (x, y, s, size, fill, o) => h.math(x, y, s, Object.assign({ size, fill }, o));
      const u = k => c1(v.p - k + 1), hold = (a, b) => Math.min(c1((v.p - a + 0.88) * 8), c1(1 - (v.p - b) * 10));   // 第 a～b 步看得到；舊的先消失、新的再出現
      const part = (k, a, b) => { const x = c1((u(k) - a) / (b - a)); return x * x * (3 - 2 * x); };                  // 第 k 步裡 a～b 這一段的進度
      let s = '';

      if (hold(1, 4)) {   // c 慢慢變大，兩個解從中間 −3 往左右走 √(9−c)
        const c = [2, 3, 4].reduce((a, k) => h.lerp(a, CS[k - 1], part(k, 0.15, 0.85)), CS[0]), d = SQ - c, r = Math.sqrt(Math.max(0, d)) * part(1, 0.4, 0.85), L = h.axis(50, 590, 250, -6, 0), op = d < 0 ? c1(1 + d * 5) : 1, neg = d < -0.04;
        const line = (k, t, f) => h.g(hold(k, k) * part(k, 0.85, 0.95), h.rect(80, 326, 480, 54, { fill: C[f + 'L'], c: C[f], rx: 12 }) + M(320, 363, t, 28, C[f]));
        s += h.g(hold(1, 4), M(320, 44, `x^{2}＋6x＋${n(c, 1)}＝0`, 34) + M(320, 98, `(x＋3)^{2}＝${SQ}−${n(c, 1)}＝${n(d, 1)}`, 34, neg ? C.no : C.blue) + L.draw() + L.dot(MID, '', { open: 1, c: C.pur, r: 7 }) +
          (r > 0.25 ? L.hop(MID, MID + r, r > 0.9 ? '＋' + n(r, 1) : '', { ht: 16 + 14 * r }) + L.hop(MID, MID - r, r > 0.9 ? '−' + n(r, 1) : '', { ht: 16 + 14 * r }) : '') +
          h.g(op * part(1, 0.35, 0.42), L.dot(MID - r, '') + L.dot(MID + r, '')) +
          M(320, 210, '重根', 28, C.pri, { op: hold(3, 3) * part(3, 0.85, 0.95) }) + M(320, 210, '平方不會是 −1', 28, C.no, { op: part(4, 0.85, 0.95) }) +
          line(1, 'x＝−1 或 x＝−5，兩個解', 'ok') + line(2, 'x＝−2 或 x＝−4，兩個解', 'ok') + line(3, 'x＝−3，兩個解一樣', 'pri') + line(4, '沒有解', 'no'));
      }

      // 三列對照：右邊（或根號裡）是正、0、負
      const rows = (k, lab, sub) => hold(k, k) ? h.g(hold(k, k), [CS[0], CS[2], CS[3]].map((c, i) => {
        const d = SQ - c, a = 0.15 + i * 0.27, y = 72 + i * 128, f = ['ok', 'pri', 'no'][i], L = h.axis(268, 440, y - 6, -6, 0), r = Math.sqrt(Math.max(0, d)) * part(k, a + 0.08, a + 0.25);
        return h.g(part(k, a, a + 0.1), h.rect(12, y - 54, 616, 112, { fill: C[f + 'L'], c: C[f], rx: 14 }) + M(134, y - 4, lab(c), 28) + h.text(134, y + 34, sub[i], { size: 24, fill: C[f] }) + L.draw({ lab: 0 }) + h.text(L.x(MID), y + 32, '−3', { size: 22 }) + (d < 0 ? '' : L.dot(MID - r, '', { c: C[f], r: 8 }) + L.dot(MID + r, '', { c: C[f], r: 8 })) + h.text(552, y + 6, ['兩個解', '重根', '沒有解'][i], { size: 30, fill: C[f] }));
      }).join('')) : '';
      s += rows(5, c => `(x＋3)^{2}＝${n(SQ - c)}`, ['右邊是正的', '右邊是 0', '右邊是負的']);
      s += rows(10, c => `b^{2}−4ac＝${n(36 - 4 * c)}`, ['大於 0', '等於 0', '小於 0']);

      if (hold(6, 6)) {
        const z = 46, y = 232, f = 'x＝[[−b±√{b^{2}−4ac}/2a]]', x0 = 320 - h.mathW(f, z) / 2 + h.mathW('x＝', z) + 7 + h.mathW('−b±', z) + z * 0.55, w = h.mathW('b^{2}−4ac', z), k = part(6, 0.65, 0.8), y0 = y - z * 0.52 - 5;
        s += h.g(hold(6, 6), M(320, 48, 'ax^{2}＋bx＋c＝0', 36) + h.arrow([320, 66], [320, h.lerp(68, 122, part(6, 0.25, 0.4))], { c: C.pur }) + h.text(345, 102, '一樣的方法配方', { size: 24, fill: C.pur, anchor: 'start', op: part(6, 0.3, 0.4) }) +
          h.rect(x0, y0 - 46, w * k, 60, { fill: C.purL, rx: 8 }) + M(320, y, f, z, C.ink, { op: part(6, 0.42, 0.55) }) +
          h.g(part(6, 0.78, 0.9), h.arrow([x0 + w / 2, 318], [x0 + w / 2, y0 + 20], { c: C.pur }) + h.rect(150, 320, 440, 54, { fill: C.purL, c: C.pur, rx: 12 }) + M(370, 357, '根號裡：用來看幾個解', 28, C.pur)));
      }

      if (hold(7, 7)) {   // a、b、c 掉進公式；a 走下面繞過去，才不會撞到 b
        const f = part(7, 0.2, 0.38), gone = c1((0.42 - u(7)) * 25), ch = [['a', EQ[0], 'pri', 130, 440], ['b', EQ[1], 'blue', 320, 270], ['c', EQ[2], 'ok', 510, 510]];
        s += h.g(hold(7, 7), M(320, 40, '2x^{2}−5x＋1＝0', 32) + ch.map(([a, x, c, cx, to]) => h.rect(cx - 72, 60, 144, 44, { fill: C[c + 'L'], c: C[c], rx: 10 }) + M(cx, 92, `${a}＝${n(x)}`, 28, C[c]) + (f > 0.01 ? M(h.lerp(cx + 20, to, f), h.lerp(128, 182, f) + (a === 'a' ? 50 * Math.sin(Math.PI * f) : 0), n(x), 30, C[c], { op: gone }) : '')).join('') +
          M(320, 192, 'x＝[[−(−5)±√{(−5)^{2}−4×2×1}/2×2]]', 30, C.ink, { op: part(7, 0.43, 0.53) }) +
          M(130, 274, '−b＝5', 28, C.blue, { op: part(7, 0.58, 0.68) }) + M(430, 274, '根號裡：25−8＝17', 28, C.pur, { op: part(7, 0.7, 0.8) }) + M(320, 352, 'x＝[[5±√{17}/4]]', 36, C.ok, { op: part(7, 0.86, 0.96) }));
      }

      if (hold(8, 8)) {
        const L = h.axis(50, 590, 250, -1, 7), r = Math.sqrt(17) / 4, m = 5 / 4, a = r * part(8, 0.25, 0.45), b = r * part(8, 0.65, 0.85);
        const two = (mid, k, c, lab) => L.dot(mid, '', { open: 1, c, r: 7 }) + M(L.x(mid), 178, lab, 26, c) + (k > 0.3 ? L.hop(mid, mid + k, '', { c, ht: 20 }) + L.hop(mid, mid - k, '', { c, ht: 20 }) : '') + (k > 0.01 ? L.dot(mid + k, '', { c }) + L.dot(mid - k, '', { c }) : '');
        s += h.g(hold(8, 8), L.draw() + M(160, 66, '✓ x＝[[5±√{17}/4]]', 32, C.ok) + h.g(part(8, 0.15, 0.22), two(m, a, C.ok, '[[5/4]]') + M(170, 334, '中間 [[5/4]]，左右一樣遠', 26, C.ok)) +
          h.g(part(8, 0.52, 0.6), M(480, 66, '✗ x＝5±[[√{17}/4]]', 32, C.no) + two(5, b, C.no, '5') + M(480, 334, '中間跑到 5 去了', 26, C.no)) + M(320, 387, '整個上面都要÷4', 28, C.ink, { op: part(8, 0.88, 0.96) }));
      }

      if (hold(9, 9)) {   // 拿掉 8 還是加上 8
        const U = 28, x0 = 60, a = part(9, 0.2, 0.42), b = part(9, 0.55, 0.78);
        s += h.g(hold(9, 9), M(320, 40, 'x^{2}＋3x−2＝0，c＝−2', 32) +
          M(x0, 92, '✗ 9−8＝1', 30, C.no, { anchor: 'start' }) + h.rect(x0, 106, (9 - 8 * a) * U, 44, { fill: C.blueL, c: C.blue, w: 3 }) + h.rect(x0 + (9 - 8 * a) * U, 106, 8 * a * U, 44, { fill: C.noL, c: C.no, dash: '7 6' }) + h.text(x0 + 0.5 * U, 137, '1', { size: 24, fill: C.blue, op: part(9, 0.42, 0.48) }) + h.text(x0 + 5 * U, 137, '拿掉 8', { size: 26, fill: C.no, op: part(9, 0.42, 0.48) }) +
          h.g(part(9, 0.5, 0.56), M(x0, 212, '✓ 9−4×1×(−2)＝9＋8＝17', 30, C.ok, { anchor: 'start' }) + h.rect(x0, 226, 9 * U, 44, { fill: C.blueL, c: C.blue, w: 3 }) + h.text(x0 + 4.5 * U, 257, '9', { size: 26, fill: C.blue }) + h.rect(x0 + 9 * U, 226, 8 * b * U, 44, { fill: C.okL, c: C.ok, w: 3 }) + h.text(x0 + 13 * U, 257, '加上 8', { size: 26, fill: C.ok, op: part(9, 0.78, 0.84) })) +
          h.g(part(9, 0.86, 0.96), h.rect(40, 300, 560, 86, { fill: C.noL, c: C.no, rx: 12 }) + M(320, 334, '用 1 去算會得到 x＝−1', 26, C.no) + M(320, 370, '代回去：1−3−2＝−4，不是 0', 26, C.no)));
      }
      return s;
    },
    prac: [
      { q: '哪一個方程式沒有解？', calc: { f: 'none', a: 1, b: 4, cs: [4, -5, 5, 3] }, opts: ['x^{2}＋4x＋4＝0', 'x^{2}＋4x−5＝0', 'x^{2}＋4x＋5＝0', 'x^{2}＋4x＋3＝0'], ans: 2,
        why: 'x^{2}＋4x＋5＝0 的根號裡是 16−20＝−4，小於 0，沒有解。x^{2}＋4x＋4＝0 是 16−16＝0，有重根，不是沒有解；x^{2}＋4x−5＝0 是 16＋20＝36，算成 16−20 才會以為沒有解；x^{2}＋4x＋3＝0 是 16−12＝4，有兩個解。' },
      { q: 'x^{2}−3x−5＝0 的解是？', calc: { f: 'formula', a: 1, b: -3, c: -5 }, opts: ['[[−3±√{29}/2]]', '[[3±√{29}/2]]', '[[3±√{14}/2]]', '3±[[√{29}/2]]'], ans: 1,
        why: 'b 是 −3，所以 −b 是 3；根號裡是 9＋20＝29，解是 [[3±√{29}/2]]。上面寫成 −3 的，是 −b 忘了變成 3；根號裡是 14 的，是 4ac 忘了乘 4，算成 9＋5；3 寫在分數外面的，只有根號÷2，3 也要÷2。' },
      { q: '3x^{2}＋2x−1＝0，公式的根號裡 b^{2}−4ac 是多少？', calc: { f: 'disc', a: 3, b: 2, c: -1 }, fields: [{ t: 'num', neg: 1 }], ans: [16],
        why: '2^{2}−4×3×(−1)＝4＋12＝16。寫 −8 是因為 c 是 −1，減負的沒有變加，算成 4−12；寫 8 是 4ac 忘了乘 a，算成 4＋4。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CL = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
