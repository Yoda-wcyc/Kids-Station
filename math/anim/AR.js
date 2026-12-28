/* anim/AR.js — 🎬 AR 乘負數（七上 1-3）：乘 3＝箭頭拉長成 3 倍，乘 −1＝箭頭繞著 0 轉半圈；(−2)×(−3) 拉長再轉半圈，回到 6；負號有偶數個是正的、奇數個是負的；(−6)÷(−3)＝2。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：白板數線上的箭頭：右＝正（藍）、左＝負（紅）；算式放在弧的裡面，箭頭停好才出答案。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A = 2, K = 3;                               // 主角：2 和 3
  const OX = 320, OY = 278, U = 40, W = 9;          // 0 的位置、1 格多長、主角箭頭的粗細
  const S = {
    id: 'AR', title: '乘負數：在數線上轉半圈', icon: '🔄', H: 350, look: 2,
    key: { a: A, k: K, o: [OX, OY], u: U, w: W, turns: [1, 2, 3, 4] },
    v0: { p: 0 },                                   // p＝演到第幾步；一步裡面的先後在 draw 裡用 t(從, 到) 排
    steps: [
      { t: '箭頭從 0 指到 2。乘 3，就是拉長成 3 倍，指到 6。', v: { p: 1 }, ms: 2400, lin: ['p'] },
      { t: '箭頭先回到 2。乘 −1，就是繞著 0 轉半圈，從 2 轉到 −2。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '再乘一次 −1，又轉半圈，從 −2 回到 2。所以負的乘負的，會變成正的。', v: { p: 3 }, ms: 2800, lin: ['p'] },
      { t: '(−2)×3：2 先轉半圈變成 −2，再拉長成 3 倍，指到 −6。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '乘 −3 就是先乘 3、再乘 −1。從 −2 拉長到 −6，再轉半圈，(−2)×(−3)＝6。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '錯法：看到負號就寫 −6。這樣只有拉長，少轉了一次半圈。', v: { p: 6 }, ms: 3800, lin: ['p'] },
      { t: '一個負號轉一次半圈，數一數有幾個負號。偶數個，轉回正的；奇數個，停在負的。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '除法也一樣，(−6)÷(−3)：先縮成 [[1/3]]，從 −6 到 −2，再轉半圈到 2。', v: { p: 8 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, on = (a, b) => h.clamp01((p - a) / (b - a)), t = (a, b) => { const x = on(a, b); return x * x * (3 - 2 * x); };
      const at = (r, a, d) => { const f = a * Math.PI / 180; return [OX + r * U * Math.cos(f) + (d || 0) * Math.sin(f), OY - r * U * Math.sin(f) + (d || 0) * Math.cos(f)]; };   // 離 0 有 r 格、從右邊往上轉 a 度
      const col = a => Math.cos(a * Math.PI / 180) >= -1e-9 ? C.blue : C.no;      // 指右＝正（藍）、指左＝負（紅）
      const ar = (r, a, o) => h.arrow([OX, OY], at(r, a), Object.assign({ c: col(a), w: W, s: 28 }, o));
      const ghost = (r, a, op) => ar(r, a, { c: C.mute, w: 7, s: 22, op });
      const cut = (r, a) => { let g = ''; for (let i = A; i < r - 0.75; i += A) g += h.seg(at(i, a, -13), at(i, a, 13), { c: C.ink, w: 5 }); return g; };   // 每 2 格切一刀，看得出是 3 段
      const arc = (r, a0, a1, c) => { if (Math.abs(a1 - a0) < 1) return ''; const x = at(r, a0), y = at(r, a1), n = z => Math.round(z * 10) / 10; return h.path(`M${n(x[0])} ${n(x[1])}A${r * U} ${r * U} 0 0 ${a1 > a0 ? 0 : 1} ${n(y[0])} ${n(y[1])}`, { c: c || C.pur, w: 6, dash: '12 10' }); };
      const say = (x, y, k, s, z, fill) => h.pop(x, y, k, h.math(0, 0, s, { size: z, fill }));
      const step = (n, g) => p <= n - 1 || p >= n + 0.025 ? '' : h.g(1 - on(n, n + 0.025), g);   // 只有第 n 步看得到的東西
      // 算式：題目先出來，等箭頭停好才彈出答案
      const eq = (n, q, r, k0, k1, y = 130, z = 56) => { const a = h.mathW(q, z), b = h.mathW(r, z), x = OX - (a + b + 6) / 2, c = r.includes('−') ? C.no : C.blue; return step(n, say(x + a / 2, y, on(n - 1 + k0, n - 0.92 + k0), q, z) + say(x + a + 6 + b / 2, y, on(n - 1 + k1, n - 0.9 + k1), r, z, c)); };
      const lx = n => OX + n * U;
      let s = h.band(-60, C.okL), m = '';

      if (p <= 6.015 || p >= 7.015) {
        // 數線（跟 AP、AQ 同一塊白板）
        m += h.rect(10, OY - 26, 620, 84, { fill: C.paper, c: C.ink, w: 4, rx: 14 }) + h.arrow([lx(-7) - 16, OY], [lx(7) + 24, OY], { w: 5, s: 18 });
        for (let i = -7; i <= 7; i++) m += h.line(lx(i), OY - (i ? 10 : 16), lx(i), OY + (i ? 10 : 16), { w: i ? 3 : 6 });
        // 箭頭：長度 r、角度 a，同一時間只變一個
        let r = A, a = 0;
        if (p <= 1) r = h.lerp(A, A * K, t(0.2, 0.75));
        else if (p <= 2) { r = h.lerp(A * K, A, t(1, 1.2)); a = 180 * t(1.3, 1.85); }
        else if (p <= 3) a = 180 - 180 * t(2.1, 2.8);
        else if (p <= 4) { a = 180 * t(3.1, 3.5); r = h.lerp(A, A * K, t(3.58, 3.82)); }
        else if (p <= 5) { r = p < 4.15 ? h.lerp(A * K, A, t(4, 4.12)) : h.lerp(A, A * K, t(4.2, 4.42)); a = 180 - 180 * t(4.48, 4.85); }
        else if (p >= 7) { r = h.lerp(A * K, A, t(7.3, 7.5)); a = 180 - 180 * t(7.56, 7.86); }
        // ① 每拉長一段，上面多一個弧
        if (p <= 1.06) m += step(1, [0, 1, 2].map(i => { const k = h.clamp01(r / A - i), x = lx(A * i), w = A * U * k; return k > 0.02 ? h.path(`M${x} ${OY - 34}Q${x + w / 2} ${OY - 34 - 60 * k} ${x + w} ${OY - 34}`, { c: C.pur, w: 6 }) : ''; }).join('') + say(lx(3), 198, on(0.76, 0.86), '拉長成 3 倍', 40, C.pur));
        const TOP = 184, SIDE = 226, rest = p < 4.6 ? 1 - on(4.44, 4.48) : on(4.85, 4.9);   // rest：長箭頭掃過去時，字先讓開
        if (p > 1.2) m += step(2, ghost(A, 0, 1) + arc(A, 0, a) + say(OX, TOP, on(1.8, 1.9), '轉半圈', 40, C.pur));
        if (p > 2.02) m += step(3, ghost(A, 180, 1) + arc(A, 180, a) + say(OX, TOP, on(2.74, 2.84), '又轉半圈', 40, C.pur));
        if (p > 3.02) m += step(4, ghost(A, 0, 1) + arc(A, 0, a) + say(OX + 30, TOP, on(3.44, 3.54), '① 轉半圈', 38, C.pur) + say(lx(-4.8), SIDE, on(3.76, 3.86), '② 拉長成 3 倍', 36, C.pur));
        if (p > 4.14) m += step(5, (p > 4.48 ? ghost(A * K, 180, 1) : '') + arc(A * K, 180, a) + h.g(rest, say(lx(-2.3), SIDE, on(4.22, 4.32), '① 拉長成 3 倍', 34, C.pur)) + say(OX, 98, on(4.85, 4.92), '② 轉半圈', 36, C.pur));
        if (p > 7.25) m += ghost(A * K, 180, on(7.3, 7.36)) + arc(A, 180, a) + say(lx(-4.9), 202, on(7.48, 7.56), '① 縮成 [[1/3]]', 38, C.pur) + say(OX + 20, TOP, on(7.82, 7.9), '② 轉半圈', 38, C.pur);
        if (p > 5 && p < 6.06) {                   // 錯法：停在 −6；綠箭頭是對的
          m += step(6, h.g(on(5.72, 5.8), ar(A * K, 0, { c: C.ok })) + ar(h.lerp(A, A * K, t(5.12, 5.36)), 180) + cut(h.lerp(A, A * K, t(5.12, 5.36)), 180) + arc(A * K, 180, 180 - 180 * t(5.56, 5.8), C.no) + say(OX, 102, on(5.8, 5.9), '少轉這半圈！', 36, C.no) + say(lx(-3), SIDE, on(5.36, 5.44), '只有拉長', 36, C.no) + say(lx(3), SIDE, on(5.84, 5.94), '要轉到 6 ✓', 36, C.ok));
        } else m += ar(r, a) + cut(r, a);
        // 停下來時，把指到的數框起來
        const now = [0, 6, -2, 2, -6, 6, -6, 0, 2], n = Math.max(1, Math.ceil(p - 0.025)), q = n === 6 ? 5.36 : n - 0.14, k = on(q, q + 0.08);
        for (let i = -6; i <= 6; i += 2) { const hit = k > 0 && i === now[n], c = !hit ? C.ink : i < 0 ? C.no : C.blue; m += (hit ? h.pop(lx(i), OY + 35, k, h.rect(-28, -19, 56, 38, { c, w: 5, rx: 9 })) : '') + h.text(lx(i), OY + 46, h.n(i), { size: 32, fill: c }); }
        m += eq(1, '2×3', '＝6', 0.03, 0.88) + eq(2, '2×(−1)', '＝−2', 0.08, 0.88) + eq(3, '(−2)×(−1)', '＝2', 0.04, 0.86) + eq(4, '(−2)×3', '＝−6', 0.04, 0.88) + h.g(rest, eq(5, '(−2)×(−3)', '＝6', 0.03, 0.89, 170, 50)) + eq(6, '(−2)×(−3)', '＝−6 ✗', 0.03, 0.42, 172, 44) + eq(8, '(−6)÷(−3)', '＝2', 0.08, 0.88);
        s += h.g(p < 6.5 ? 1 - on(6, 6.015) : on(7.015, 7.03), m);
      }
      // ⑦ 四個轉盤一起轉，第 n 個轉 n 次半圈就停
      if (p > 6.015 && p < 7.015) {
        const go = 720 * on(6.03, 6.7), fin = on(6.84, 6.94), sum = p > 6.84; let g = sum ? say(164, 50, fin, '偶數個負號 → 正', 36, C.blue) + say(476, 50, fin, '奇數個負號 → 負', 36, C.no) : h.text(320, 52, '1 個負號轉一次半圈', { size: 42, fill: C.pur });
        S.key.turns.forEach((n, i) => {
          const cx = 95 + i * 150, cy = 154, a = Math.min(go, n * 180), done = h.clamp01((go - n * 180) / 40 + (go >= 720 ? 1 : 0)), neg = n % 2, f = a * Math.PI / 180, c = neg ? C.no : C.blue;
          g += h.wedge(cx, cy, 68, -90, 180, { fill: C.blueL }) + h.wedge(cx, cy, 68, 90, 180, { fill: C.noL }) + h.circ(cx, cy, 68, { fill: 'none', c: C.ink, w: 4 }) + h.arrow([cx, cy], [cx + 58 * Math.cos(f), cy - 58 * Math.sin(f)], { c: col(a), w: 8, s: 26 }) + h.circ(cx, cy, 8);
          g += h.text(cx, 270, n + ' 個', { size: 40 }) + say(cx, 324, done, neg ? '負的' : '正的', 46, c);
        });
        s += h.g(on(6.015, 6.03) * (1 - on(7, 7.015)), g);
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
