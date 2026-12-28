/* anim/CL.js — 🎬 CL 公式解：根號裡看幾個解（八上 4-2）：x^{2}＋6x＋c＝0，c 從 5 變到 10，兩個解靠近、碰在一起（重根）、消失；再用公式算 2x^{2}−5x＋1＝0；錯法 x^{2}＋3x−2＝0 的根號裡寫成 9−8。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const MID = -3, SQ = 9, CS = [5, 8, 9, 10];      // (x＋3)^{2}＝9−c，中間在 −3
  const EQ = [2, -5, 1], WR = [1, 3, -2];          // 公式的例子；錯法的例子（a, b, c）
  const S = {
    id: 'CL', title: '公式解：根號裡看幾個解', icon: '🔑', H: 400, look: 2,
    key: { mid: MID, sq: SQ, cs: CS, eq: EQ, wr: WR, dEq: 17, dWr: 17, bad: 1 },
    v0: { p: 0 },                                   // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: 'x^{2}＋6x＋5＝0 配方變成 (x＋3)^{2}＝4。從 −3 左右各走 2，得到 −1 和 −5。', v: { p: 1 }, ms: 3400, lin: ['p'] },
      { t: '最後的數改成 8：(x＋3)^{2}＝1，左右只走 1，變成 −2 和 −4。兩點靠近了。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: '改成 9：(x＋3)^{2}＝0，左右都不用走。兩點碰在一起，只剩 −3，叫做重根。', v: { p: 3 }, ms: 2800, lin: ['p'] },
      { t: '改成 10：(x＋3)^{2}＝−1。任何數的平方都不會是負的，所以兩點消失，沒有解。', v: { p: 4 }, ms: 2800, lin: ['p'] },
      { t: '所以有幾個解，看配方後右邊是正的、是 0、還是負的。', v: { p: 5 }, ms: 4200, lin: ['p'] },
      { t: '每一條 ax^{2}＋bx＋c＝0 照樣配方，就會得到這個公式。根號裡的 b^{2}−4ac 用來看有幾個解。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '2x^{2}−5x＋1＝0：b 是 −5，所以 −b 是 5；根號裡是 25−8＝17。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '看數線：中間是 [[5/4]]，左右走一樣遠。整個上面都要÷4，不是只有根號÷4。', v: { p: 8 }, ms: 4200, lin: ['p'] },
      { t: '錯法：x^{2}＋3x−2＝0，根號裡寫成 9−8＝1。c 是 −2，減負的要變加：9＋8＝17。', v: { p: 9 }, ms: 4600, lin: ['p'] },
      { t: '整理一下：根號裡大於 0 有兩個解，等於 0 是重根，小於 0 沒有解。', v: { p: 10 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      // p＝演到第幾步：seg＝第 n 步裡的一小段；on(a, b)＝第 a～b 步的場景。顏色：兩個解綠、重根橘、沒有解紅；公式裡 b 藍、a 橘、根號裡紫
      const C = h.C, c1 = h.clamp01, n = h.n, seg = (k, a, b) => c1((c1(v.p - k + 1) - a) / (b - a)), ez = t => t * t * (3 - 2 * t), on = (a, b) => (v.p > a - 1 || a === 1) && v.p <= b;
      const say = (x, y, p, s, size, fill) => { const m = size * 0.35, o = { size, fill }; return p <= 0 ? '' : p >= 1 ? h.math(x, y, s, o) : h.pop(x, y - m, p, h.math(0, m, s, o)); };
      const line = (y, size, ps) => { const W = ps.map(([s]) => h.mathW(s, size) + 4); let x = 322 - W.reduce((a, b) => a + b, 0) / 2; return ps.map(([s, fill], i) => { const g = h.math(x, y, s, { size, fill, anchor: 'start' }); x += W[i]; return g; }).join(''); };
      let s = h.band(-60, C.blueL);

      if (on(1, 4)) {   // c 慢慢變大，兩個解從中間 −3 往左右走 √(9−c)
        const c = [2, 3, 4].reduce((a, k) => h.lerp(a, CS[k - 1], 1 - (1 - seg(k, 0.02, 0.62)) ** 2), CS[0]), d = SQ - c, r = Math.sqrt(Math.max(0, d)) * ez(seg(1, 0.36, 0.68)), L = h.axis(50, 590, 244, -6, 0), cc = Math.floor(c * 10 + 1e-6) / 10, dd = SQ - cc, k = Math.max(1, Math.ceil(v.p)), f = dd < 0 ? 'no' : dd > 0 ? 'ok' : 'pri', still = k === 1 ? seg(1, 0.68, 0.7) : seg(k, 0.62, 0.64);
        const hop = z => r > 0.3 ? L.hop(MID, MID + z * r, r > 0.9 && still >= 1 ? n(r, 1) : '', { ht: 18 + 14 * r, size: 40 }) : '';
        s += h.math(320, 54, `x^{2}＋6x＋${n(cc, 1)}＝0`, { size: 48 }) + say(320, 118, seg(1, 0.08, 0.18), `(x＋3)^{2}＝${n(dd, 1)}`, 48, C[f]) + L.draw({ size: 34 }) + L.dot(MID, '', { open: 1, c: C.pur, r: 10, op: seg(1, 0.24, 0.3) }) + hop(1) + hop(-1);
        s += h.g((d < 0 ? c1(1 + d * 4) : 1) * seg(1, 0.36, 0.38), L.dot(MID - r, '', { c: C[f], r: 14 }) + L.dot(MID + r, '', { c: C[f], r: 14 }));
        if (k === 4) s += say(320, 200, seg(4, 0.5, 0.62), '平方不會是負的', 42, C.no);
        s += say(320, 368, k === 1 ? seg(1, 0.76, 0.88) : seg(k, 0.68, 0.8), ['x＝−1 或 x＝−5', 'x＝−2 或 x＝−4', 'x＝−3，重根', '沒有解'][k - 1], 50, C[f]);
      }

      // 三列對照：右邊（或根號裡）是正、0、負；點從中間往左右走
      const rows = left => [CS[0], CS[2], CS[3]].map((c, i) => {
        const d = SQ - c, a = i * 0.3, y = 66 + i * 130, f = ['ok', 'pri', 'no'][i], L = h.axis(292, 440, y, -5.4, -0.6), r = Math.sqrt(Math.max(0, d)) * ez(seg(5, a + (i && 0.1), a + (i ? 0.2 : 0.14))), p = i ? seg(5, a, a + 0.08) : 1;
        const dots = d < 0 ? '' : L.dot(MID - r, '', { c: C[f], r: 12 }) + L.dot(MID + r, '', { c: C[f], r: 12 });
        return p <= 0 ? '' : h.g(1, h.rect(10, y - 56, 620, 120, { fill: C[f + 'L'], c: C.ink, w: 3.5, rx: 14 }) + left(c, i, y, C[f]) + h.arrow([276, y + 2], [456, y + 2], { w: 3.5 }) + h.g(1, dots, 'translate(0 2)') + say(546, y + 18, seg(5, a + 0.18, a + 0.27), ['兩個解', '重根', '沒有解'][i], 46, C[f]), `translate(${((1 - ez(p)) * 660).toFixed(1)} 0)`);
      }).join('');
      const word = (y, p, a, b, col) => say(146, y - 4, p, a, 42) + say(146, y + 44, p, b, 36, col), five = (c, i, y, col) => word(y, 1, `(x＋3)^{2}＝${n(SQ - c)}`, ['右邊是正的', '右邊是 0', '右邊是負的'][i], col);
      if (on(5, 5)) s += rows(five);
      if (on(10, 10)) s += rows((c, i, y, col) => { const t = seg(10, 0.05 + i * 0.28, 0.15 + i * 0.28); return t > 0 ? word(y, t, `b^{2}−4ac＝${n(36 - 4 * c)}`, ['大於 0', '等於 0', '小於 0'][i], col) : five(c, i, y, col); });   // 三列都在，左邊一列一列換成根號裡的說法

      if (on(6, 7)) {   // 公式的三格：字母一格一格換成數字（換的時候寬度跟著變）
        const z = 60, y = 244, W = q => h.mathW(q, z), box = L => { let i = 0; L.forEach((q, j) => { if (v.p >= q[1]) i = j; }); const k = i ? seg(7, L[i][1] - 6, L[i][1] - 5.93) : 1; return { t: L[i][0], k, w: h.lerp(W(L[Math.max(0, i - 1)][0]), W(L[i][0]), ez(k)) }; };
        const B = box([['−b'], ['5', 6.06]]), D = box([['2a'], ['4', 6.28]]), Q = box([['b^{2}−4ac'], ['25−8', 6.5], ['17', 6.8]]), rt = z * 0.55, top = B.w + z + rt + Q.w + 22, x0 = 320 - (W('x＝') + top) / 2, x1 = x0 + W('x＝'), xq = x1 + B.w + z + rt + 12, ym = y - z * 0.3, yt = ym - 16, k = seg(6, 0.26, 0.36), hi = ez(seg(6, 0.5, 0.62));
        const put = (b, x, yy, c) => say(x + b.w / 2, yy, b.k, b.t, z, c), yr = yt - z * 1.12;
        s += v.p <= 6 ? line(54, 50, [['ax'], ['^{2}'], ['＋bx＋c＝0']]) : line(54, 50, [['2', C.pri], ['x'], ['^{2}'], ['−5', C.blue], ['x'], ['＋1', C.ok], ['＝0']]);
        s += h.g(v.p <= 6 ? 1 : 0, h.arrow([240, 72], [240, h.lerp(72, 124, seg(6, 0.03, 0.14))], { c: C.pur, w: 5, s: 16 }) + say(346, 112, seg(6, 0.08, 0.18), '照樣配方', 38, C.pur));
        if (k > 0) s += h.pop(320, y, k, h.g(1, h.rect(xq - 2, yr + 4, (Q.w + 6) * hi, yt - yr + 8, { fill: C.purL, c: C.pur, w: 3, rx: 8 }) + h.math(x0, y, 'x＝', { size: z, anchor: 'start' }) + put(B, x1 + 2, yt, C.blue) + h.math(x1 + 6 + B.w + z / 2, yt, '±', { size: z })
          + h.path(`M${(xq - rt).toFixed(1)} ${yt - 18}L${(xq - rt * 0.7).toFixed(1)} ${yt - 22}L${(xq - rt * 0.42).toFixed(1)} ${yt + 6}L${(xq - 4).toFixed(1)} ${yr.toFixed(1)}H${(xq + Q.w + 5).toFixed(1)}`, { c: C.ink, w: 4 }) + put(Q, xq + 1, yt, hi > 0.5 ? C.pur : C.ink) + h.line(x1, ym, x1 + top, ym, { w: 4 }) + put(D, x1 + top / 2 - D.w / 2, ym + z * 0.95, C.pri), `translate(-320 ${-y})`));
        s += v.p <= 6 ? say(320, 372, seg(6, 0.68, 0.8), '紫色這塊：看有幾個解', 42, C.pur) : v.p < 6.28 ? say(320, 372, seg(7, 0.06, 0.13), '−b＝5', 50, C.blue) : v.p < 6.5 ? say(320, 372, seg(7, 0.28, 0.35), '2a＝4', 50, C.pri) : v.p < 6.8 ? say(320, 372, seg(7, 0.5, 0.57), '4×2×1＝8', 50, C.pur) : say(320, 372, seg(7, 0.8, 0.88), '25−8＝17', 50, C.pur);
      }

      if (on(8, 8)) {   // 左：整個÷4；右：只有根號÷4，中間跑掉
        const L = h.axis(50, 590, 262, -1, 7), r = Math.sqrt(17) / 4, M = EQ[1] / -2 / EQ[0], a = r * ez(seg(8, 0.14, 0.34)), b = r * ez(seg(8, 0.6, 0.78));
        const two = (mid, k, c, lab, p) => p <= 0 ? '' : L.dot(mid, '', { open: 1, c, r: 10 }) + say(L.x(mid), 196, p, lab, 38, c) + (k > 0.35 ? L.hop(mid, mid + k, '', { c, ht: 18 }) + L.hop(mid, mid - k, '', { c, ht: 18 }) : '') + (k > 0.01 ? L.dot(mid + k, '', { c, r: 13 }) + L.dot(mid - k, '', { c, r: 13 }) : '');
        s += L.draw({ size: 34 }) + h.math(166, 86, 'x＝[[5±√{17}/4]]', { size: 48, fill: C.ok }) + two(M, a, C.ok, '[[5/4]]', seg(8, 0.03, 0.12)) + say(472, 86, seg(8, 0.42, 0.52), 'x＝5±[[√{17}/4]] ✗', 46, C.no) + two(5, b, C.no, '5', seg(8, 0.5, 0.58)) + say(320, 378, seg(8, 0.84, 0.95), '整個上面都要÷4', 46, C.ok);
      }

      if (on(9, 9)) {   // 根號裡：拿掉 8 還是加上 8
        const U = 34, x0 = 31, ht = 58, a = ez(seg(9, 0.02, 0.28)), b = ez(seg(9, 0.54, 0.74)), bar = (x, y, w, fill, o) => h.rect(x, y, w, ht, Object.assign({ fill, c: C.ink, w: 3.5 }, o));
        s += line(48, 46, [['x'], ['^{2}'], ['＋3x'], ['−2', C.no], ['＝0']]) + h.math(x0, 106, '根號裡寫成 9−8 ✗', { size: 40, fill: C.no, anchor: 'start' }) + bar(x0, 122, (9 - 8 * a) * U, C.purL) + (a > 0 ? bar(x0 + (9 - 8 * a) * U, 122, 8 * a * U, C.noL, { c: C.no, dash: '9 7' }) : say(x0 + 4.5 * U, 166, 1, '9', 42, C.pur)) + say(x0 + 0.5 * U, 166, seg(9, 0.36, 0.42), '1', 40, C.pur) + say(x0 + 5 * U, 166, seg(9, 0.36, 0.44), '拿掉 8', 40, C.no);
        s += b > 0 || seg(9, 0.46, 0.5) > 0 ? h.g(seg(9, 0.46, 0.5), h.math(x0, 236, '減負的，要變加', { size: 40, fill: C.ok, anchor: 'start' }) + bar(x0, 252, 9 * U, C.purL) + h.math(x0 + 4.5 * U, 296, '9', { size: 42, fill: C.pur })) + (b > 0 ? bar(x0 + 9 * U, 252, 8 * b * U, C.okL) : '') + say(x0 + 13 * U, 296, seg(9, 0.74, 0.8), '加上 8', 40, C.ok) + say(320, 374, seg(9, 0.84, 0.94), '9＋8＝17 ✓', 50, C.ok) : '';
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
