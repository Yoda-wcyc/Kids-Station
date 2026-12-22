/* anim/AR.js — 🎬 AR 乘負數（七上 1-3）：乘 3＝箭頭拉長成 3 倍，乘 −1＝箭頭繞著 0 轉半圈；(−2)×(−3) 拉長再轉半圈，回到 6；負號有偶數個是正的、奇數個是負的；(−6)÷(−3)＝2。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = 2, K = 3;                               // 主角：2 和 3
  const OX = 320, OY = 278, U = 40, W = 9;          // 0 的位置、1 格多長、主角箭頭的粗細
  const S = {
    id: 'AR', title: '乘負數：在數線上轉半圈', icon: '🔄', H: 420,
    key: { a: A, k: K, o: [OX, OY], u: U, w: W, turns: [1, 2, 3, 4] },
    v0: { p: 0 },                                   // p＝演到第幾步；一步裡面的先後在 draw 裡用 t(從, 到) 排
    steps: [
      { t: '箭頭從 0 指到 2。乘 3，就是拉長成 3 倍，指到 6。', v: { p: 1 }, ms: 2000, lin: ['p'] },
      { t: '箭頭先回到 2。乘 −1，就是繞著 0 轉半圈，從 2 轉到 −2。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: '再乘一次 −1，又轉半圈，從 −2 回到 2。所以負的乘負的，會變成正的。', v: { p: 3 }, ms: 2400, lin: ['p'] },
      { t: '(−2)×3：2 先轉半圈變成 −2，再拉長成 3 倍，指到 −6。', v: { p: 4 }, ms: 3000, lin: ['p'] },
      { t: '乘 −3 就是先乘 3、再乘 −1。從 −2 拉長到 −6，再轉半圈，(−2)×(−3)＝6。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '錯法：看到負號就寫 −6。這樣只有拉長，少轉了一次半圈。', v: { p: 6 }, ms: 2600, lin: ['p'] },
      { t: '一個負號轉一次半圈，數一數有幾個負號。偶數個，轉回正的；奇數個，停在負的。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '除法也一樣，(−6)÷(−3)：先縮成 [[1/3]]，從 −6 到 −2，再轉半圈到 2。', v: { p: 8 }, ms: 3400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, t = (a, b) => { const x = h.clamp01((p - a) / (b - a)); return x * x * (3 - 2 * x); };
      const at = (r, a, d) => { const f = a * Math.PI / 180; return [OX + r * U * Math.cos(f) + (d || 0) * Math.sin(f), OY - r * U * Math.sin(f) + (d || 0) * Math.cos(f)]; };   // 離 0 有 r 格、從右邊往上轉 a 度
      const col = a => Math.cos(a * Math.PI / 180) >= -1e-9 ? C.blue : C.no;      // 指右＝正（藍）、指左＝負（紅）
      const ar = (r, a, o) => h.arrow([OX, OY], at(r, a), Object.assign({ c: col(a), w: W, s: 26 }, o));
      const ghost = (r, a, op) => ar(r, a, { c: C.mute, w: 6, s: 20, op });
      const cut = (r, a) => { let g = ''; for (let i = A; i < r - 0.75; i += A) g += h.seg(at(i, a, -10), at(i, a, 10), { c: C.paper, w: 4 }); return g; };   // 每 2 格切一刀，看得出是 3 段
      const arc = (r, a0, a1, c) => { if (Math.abs(a1 - a0) < 1) return ''; const x = at(r, a0), y = at(r, a1), n = z => Math.round(z * 10) / 10; return h.path(`M${n(x[0])} ${n(x[1])}A${r * U} ${r * U} 0 0 ${a1 > a0 ? 0 : 1} ${n(y[0])} ${n(y[1])}`, { c: c || C.pur, w: 4, dash: '9 9' }); };
      const say = (x, y, s, op, c) => h.math(x, y, s, { size: 26, fill: c || C.pur, op });
      const card = (k, s) => h.rect(80, 334, 480, 74, { fill: C[k + 'L'], c: C[k], rx: 14 }) + s;
      const eq = (n, s, k) => h.g(t(n - 0.2, n - 0.06) * (1 - t(n, n + 0.12)), card(k || 'ok', h.math(320, 384, s, { size: 40 })));
      const st = n => 1 - t(n, n + 0.12);          // 第 n 步的註解，下一步一開始就收掉
      const L = h.axis(OX - 7 * U, OX + 7 * U, OY, -7, 7), lx = n => OX + n * U;
      let s = '', m = '';

      if (p <= 6.2 || p >= 7) {
        m += L.draw();
        // 箭頭：長度 r、角度 a，同一時間只變一個
        let r = A, a = 0;
        if (p <= 1) r = h.lerp(A, A * K, t(0.2, 0.75));
        else if (p <= 2) { r = h.lerp(A * K, A, t(1, 1.2)); a = 180 * t(1.3, 1.85); }
        else if (p <= 3) a = 180 - 180 * t(2.1, 2.8);
        else if (p <= 4) { a = 180 * t(3.1, 3.5); r = h.lerp(A, A * K, t(3.58, 3.82)); }
        else if (p <= 5) { r = p < 4.15 ? h.lerp(A * K, A, t(4, 4.12)) : h.lerp(A, A * K, t(4.2, 4.42)); a = 180 - 180 * t(4.48, 4.85); }
        else if (p >= 7) { r = h.lerp(A * K, A, t(7.3, 7.5)); a = 180 - 180 * t(7.56, 7.86); }
        const far = (x, w, op) => say(lx(x), 250, w, op, C.ink);
        if (p <= 1.2) m += far(4, '拉長成 3 倍', t(0.7, 0.82) * st(1));
        if (p > 1.25 && p < 2.2) m += h.g(st(2), ghost(A, 0, 1) + arc(A, 0, a) + say(OX, 184, '轉半圈', t(1.8, 1.9)));
        if (p > 2.05 && p < 3.2) m += h.g(st(3), ghost(A, 180, 1) + arc(A, 180, a) + say(OX, 184, '又轉半圈', t(2.75, 2.85)));
        if (p > 3.05 && p < 4.2) m += h.g(st(4), ghost(A, 0, 1) + arc(A, 0, a) + say(OX, 184, '① 轉半圈', t(3.45, 3.55)) + far(-4.5, '② 拉長成 3 倍', t(3.78, 3.88)));
        if (p > 4.44 && p < 5.2) m += h.g(st(5), ghost(A * K, 180, 1) + arc(A * K, 180, a) + far(-3.5, '① 拉長成 3 倍', 1) + say(OX, 90, '② 轉半圈', t(4.8, 4.9)));
        if (p > 7.25) m += ghost(A * K, 180, t(7.3, 7.5)) + arc(A, 180, a) + h.math(lx(-4.2), 236, '① 縮成 [[1/3]]', { size: 26, op: t(7.48, 7.56) }) + say(OX, 184, '② 轉半圈', t(7.82, 7.92));
        if (p > 5 && p < 6.2) {                    // 錯法：停在 −6；綠箭頭是對的
          m += ar(A * K, 0, { c: C.ok }) + h.g(t(5.15, 5.25), ar(h.lerp(A, A * K, t(5.3, 5.6)), 180));
          m += h.g(t(5.65, 5.8), arc(A * K, 180, 0, C.no) + say(OX, 90, '少轉這半圈！', 1, C.no) + far(-4, '只有拉長', 1) + h.text(lx(4), 250, '✓ 指到 6', { size: 26, fill: C.ok }));
        } else m += ar(r, a) + cut(r, a);
        // 停下來時，把指到的數圈起來
        [[1, 6], [2, -2], [3, 2], [4, -6], [5, 6], [6, -6], [8, 2]].forEach(([n, x]) => { m += h.circ(lx(x), 306, 20, { fill: 'none', c: n === 6 ? C.no : C.ok, w: 4, op: t(n - 0.14, n - 0.05) * st(n) }); });
        m += eq(1, '2×3＝6') + eq(2, '2×(−1)＝−2') + eq(3, '(−2)×(−1)＝2') + eq(4, '(−2)×3＝−6') + eq(5, '(−2)×(−3)＝6') + eq(6, '✗ (−2)×(−3)＝−6', 'no') + eq(8, '(−6)÷(−3)＝2');
        s += h.g(p < 6.5 ? 1 - t(6, 6.12) : t(7.1, 7.25), m);
      }
      // ⑦ 四個轉盤一起轉，第 n 個轉 n 次半圈就停
      if (p > 6.1 && p < 7.12) {
        const go = 720 * h.clamp01((p - 6.32) / 0.5); let g = h.text(320, 46, '1 個負號，轉半圈', { size: 30, fill: C.pur });
        S.key.turns.forEach((n, i) => {
          const cx = 95 + i * 150, cy = 148, a = Math.min(go, n * 180), done = go >= n * 180 ? 1 : 0, neg = n % 2, f = a * Math.PI / 180;
          g += h.wedge(cx, cy, 64, -90, 180, { fill: C.blueL }) + h.wedge(cx, cy, 64, 90, 180, { fill: C.noL }) + h.circ(cx, cy, 64, { fill: 'none', c: C.mute, w: 3 }) + h.arrow([cx, cy], [cx + 56 * Math.cos(f), cy - 56 * Math.sin(f)], { c: col(a), w: 8, s: 22 }) + h.circ(cx, cy, 6);
          g += h.text(cx, 248, n + ' 個負號', { size: 26 }) + h.text(cx, 294, neg ? '負的' : '正的', { size: 34, fill: neg ? C.no : C.blue, op: done });
        });
        s += h.g(t(6.12, 6.28) * (1 - t(7, 7.1)), g + h.g(t(6.85, 6.97), card('pri', h.text(320, 382, '偶數個 → 正　奇數個 → 負', { size: 32 }))));
      }
      return s;
    },
    prac: [
      { q: '(−2)×(−3)×(−4)＝？', calc: { f: 'mul', n: [-2, -3, -4] }, opts: ['24', '−9', '−24'], ans: 2,
        why: '3 個負號是奇數個，要轉 3 次半圈，停在負的；2×3×4＝24，所以是 −24。24 是只數到 2 個負號；−9 是用加的，算成 −2−3−4。' },
      { q: '(−12)÷(−4)＝？', calc: { f: 'div', a: -12, b: -4 }, opts: ['3', '−3', '−8'], ans: 0,
        why: '12÷4＝3，2 個負號是偶數個，轉回正的，所以是 3。−3 是看到負號就寫負的，少轉一次；−8 是把除看成減，算成 −12−(−4)。' },
      { q: '(−1)×2×(−3)×(−5)＝？', calc: { f: 'mul', n: [-1, 2, -3, -5] }, opts: ['30', '−30', '−7'], ans: 1,
        why: '負號有 3 個，是奇數個，答案是負的；1×2×3×5＝30，所以是 −30。30 是看到有 4 個數，就以為有 4 個負號；−7 是把 4 個數加起來。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AR = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
