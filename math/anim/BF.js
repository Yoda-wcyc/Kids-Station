/* anim/BF.js — 🎬 BF 直角坐標（七下 2-1）：(3, 2) 先往右 3、再往上 2；順序反了走到 (2, 3)；四個象限逆時針數；(0, −4) 站在 y 軸上；(−3, 2) 離 x 軸看上下。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const A = [3, 2], B = [2, 3], L = [-3, 2], Z = [0, -4], M = [-1, 2];   // B＝順序走反；Z＝軸上的點；M＝最後一步把 L 左右移到這裡
  const PL = { ox: 190, oy: 214, u: 40, n: 4 };
  const S = {
    id: 'BF', title: '直角坐標：先左右、再上下', icon: '🗺️', H: 400, look: 2,
    key: { a: A, b: B, l: L, z: Z, m: M, pl: PL },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '從原點 O 出發，要走到 (3, 2)。第一個數 3 叫 x 坐標，管左右：往右走 3 格。', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: '第二個數 2 叫 y 坐標，管上下：再往上走 2 格。到了，這裡就是 (3, 2)。', v: { p: 2 }, ms: 2200, lin: ['p'] },
      { t: '小心走反！先往上 3、再往右 2，會走到 (2, 3)，是不同的點。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '換走 (−3, 2)。−3 是負的，所以往左走 3 格，再往上走 2 格。', v: { p: 4 }, ms: 3000, lin: ['p'] },
      { t: '兩條軸把平面分成四塊，每一塊叫一個象限。從右上開始，逆時針數：一、二、三、四。', v: { p: 5 }, ms: 4000, lin: ['p'] },
      { t: '右邊的 x 是正的，左邊是負的；上面的 y 是正的，下面是負的。四塊的正負號都不一樣。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '(0, −4)：左右不走，往下走 4 格。它站在 y 軸上，不屬於任何一個象限。', v: { p: 7 }, ms: 3200, lin: ['p'] },
      { t: '(−3, 2) 往下量到 x 軸是 2 格，往右量到 y 軸是 3 格。離 x 軸多遠，看的是上下。', v: { p: 8 }, ms: 3000, lin: ['p'] },
      { t: '把點左右移動，離 x 軸一直是 2 格。所以離 x 軸多遠要看 y 坐標，不是看 x 坐標的 −3。', v: { p: 9 }, ms: 3200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - on(now, 0, 0.06);   // 第 N 步演到 now（0～1）；上一步的東西先退場
      // 彈出來的字，(x, y)＝正中央；parts＝[[字, 顏色], …] 一個字一個顏色，後面可以再空一點
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 + (q[2] || 0) : 0) * z), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      const X = 519, P = h.plane(PL.ox, PL.oy, PL.u, [-PL.n, PL.n], [-PL.n, PL.n]), side = PL.n * PL.u, nm = q => `(${h.n(q[0])}, ${h.n(q[1])})`;
      // 左右一律藍、上下一律紫：坐標、箭頭、數格子的數字都同色
      const pair = (y, q, k, z, c) => pop(X, y, k, [['(', C.ink], [h.n(q[0]), C.blue], [',', C.ink, 0.2], [h.n(q[1]), c || C.pur], [')', C.ink]], z || 60);
      const me = (x, y, c) => { const a = P.at(x, y); return h.circ(a[0], a[1], 9, { fill: c || C.pri, c: C.ink, w: 4 }); };
      const name = (q, dx, k, c, dy) => { const a = P.at(q[0], q[1]); return pop(a[0] + dx, a[1] + (dy || -34), k, nm(q), 32, c || C.pri); };
      // 從 a 走到 b：走過一格就數一格；num＝數字寫在旁邊多遠（不給就不數）
      const leg = (a, b, k, c, num) => { const d = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); let g = h.arrow(P.at(a[0], a[1]), P.at(...h.mix(a, b, k)), { c, w: 7, s: 18 }); for (let i = 0; num && i < d; i++) { const m = P.at(...h.mix(a, b, (i + 0.5) / d)); g += pop(m[0] + num[0], m[1] + num[1], on(k * d, i + 0.4, i + 1), String(i + 1), 32, c); } return g; };
      const go = (q, k1, k2, n1, n2) => leg([0, 0], [q[0], 0], k1, C.blue, n1) + leg([q[0], 0], q, k2, C.pur, n2) + me(q[0] * k1, q[1] * k2);
      const Q = [[1, 1, C.priL, '第一象限', '一'], [-1, 1, C.okL, '第二象限', '二'], [-1, -1, C.purL, '第三象限', '三'], [1, -1, C.blueL, '第四象限', '四']];
      const lit = i => N === 5 ? on(now, 0.08 + i * 0.21, 0.18 + i * 0.21) : N === 6 ? 1 : N === 7 ? h.lerp(1, 0.6, on(now, 0, 0.06)) : N === 8 ? 0.6 * out : 0;

      const stage = (n, t) => {
        let g = '';
        if (n < 3) g += pair(110, A, on(t, 0.02, 0.12) + (n > 1)) + pop(X - 38, 48, on(t, 0.14, 0.24) + (n > 1), 'x', 44, C.blue) + pop(X, 200, on(t, 0.2, 0.32) + (n > 1), '往右 3 格', 44, C.blue) + go(A, n > 1 ? 1 : on(t, 0.36, 0.9), n > 1 ? on(t, 0.25, 0.7) : 0, [0, -24], [22, 0]);
        if (n === 2) g += pop(X + 38, 48, on(t, 0.04, 0.14), 'y', 44, C.pur) + pop(X, 270, on(t, 0.08, 0.2), '往上 2 格', 44, C.pur) + name(A, 26, on(t, 0.75, 0.9));
        if (n === 3) {   // 走反：紅色先上、再右
          const a = on(t, 0.12, 0.45), b = on(t, 0.5, 0.75), k = [0, B[1]];
          g += h.g(0.6, go(A, 1, 1)) + me(A[0], A[1]) + name(A, -54, on(t, 0.06, 0.12), C.pri, 38) + leg([0, 0], k, a, C.no, [-22, 0]) + leg(k, B, b, C.no, [0, 26]) + me(B[0] * b, B[1] * a, C.no) + name(B, -8, on(t, 0.78, 0.88), C.no);
          g += pair(80, A, on(t, 0.06, 0.16)) + pop(X, 150, on(t, 0.86, 0.94), '≠', 56) + pair(220, B, on(t, 0.8, 0.9)) + pop(X, 312, on(t, 0.9, 1), '順序反了 ✗', 40, C.no);
        }
        if (n === 4) g += go(L, on(t, 0.26, 0.55), on(t, 0.62, 0.85), [0, -24], [-22, 0]) + name(L, 8, on(t, 0.87, 0.97)) + pair(110, L, on(t, 0.05, 0.15)) + pop(X, 200, on(t, 0.14, 0.25), '往左 3 格', 44, C.blue) + pop(X, 270, on(t, 0.52, 0.62), '往上 2 格', 44, C.pur);
        if (n === 5 || n === 6) Q.forEach((q, i) => { const a = n > 5 ? 1 : on(t, 0.12 + i * 0.21, 0.22 + i * 0.21); g += pop(PL.ox + q[0] * 82, q[1] > 0 ? 98 : 298, a, q[3], 34); if (n === 5) g += h.pop(X - 81 + i * 54, 270, a, h.rect(-24, -28, 48, 56, { fill: q[2], c: C.ink, w: 3, rx: 10 })) + pop(X - 81 + i * 54, 270, a, q[4], 36); });
        if (n === 5) {   // 從右上開始，逆時針轉一圈
          const e = a => [PL.ox + 38 * Math.cos(a * Math.PI / 180), PL.oy - 38 * Math.sin(a * Math.PI / 180)], z = 40 + 275 * on(t, 0.1, 0.85), a = e(40), b = e(z), f = e(z + 24);
          g += h.path(`M${a.map(x => x.toFixed(1)).join(' ')}A38 38 0 ${z > 220 ? 1 : 0} 0 ${b.map(x => x.toFixed(1)).join(' ')}`, { c: C.pri, w: 7 }) + h.arrow(b, f, { c: C.pri, w: 7, s: 18 });
          g += pop(X, 100, on(t, 0.05, 0.13), '四個象限', 48) + pop(X, 180, on(t, 0.12, 0.22), '逆時針數', 44, C.pri);
        }
        if (n === 6) {   // 先看左右（x 的正負），再看上下（y 的正負）
          Q.forEach(q => { const x = PL.ox + q[0] * 82, y = q[1] > 0 ? 148 : 348, a = on(t, q[0] > 0 ? 0.12 : 0.3, q[0] > 0 ? 0.22 : 0.4), b = on(t, q[1] > 0 ? 0.55 : 0.75, q[1] > 0 ? 0.65 : 0.85); g += h.g(on(t, 0.06, 0.12), h.math(x - 60, y + 14, '(', { size: 40 }) + h.math(x, y + 14, ',', { size: 40 }) + h.math(x + 60, y + 14, ')', { size: 40 })) + pop(x - 32, y, a, q[0] > 0 ? '＋' : '−', 36, C.blue) + pop(x + 32, y, b, q[1] > 0 ? '＋' : '−', 36, C.pur); });
          g += pop(X, 70, on(t, 0.06, 0.14), 'x 看左右', 42, C.blue) + pop(X, 126, on(t, 0.14, 0.24), '右邊 ＋', 40, C.blue) + pop(X, 176, on(t, 0.32, 0.42), '左邊 −', 40, C.blue) + pop(X, 250, on(t, 0.48, 0.56), 'y 看上下', 42, C.pur) + pop(X, 306, on(t, 0.57, 0.67), '上面 ＋', 40, C.pur) + pop(X, 356, on(t, 0.77, 0.87), '下面 −', 40, C.pur);
        }
        if (n === 7) {
          const k = on(t, 0.2, 0.62);
          g += h.g(on(t, 0.72, 0.8), h.line(PL.ox, PL.oy - side, PL.ox, PL.oy + side, { c: C.pur, w: 10 })) + leg([0, 0], Z, k, C.pur, [24, 0]) + me(0, Z[1] * k) + pop(PL.ox + 96, 364, on(t, 0.62, 0.72), nm(Z), 32, C.pri);
          g += pair(80, Z, on(t, 0.05, 0.14)) + pop(X, 156, on(t, 0.1, 0.18), '左右不走', 40, C.blue) + pop(X, 212, on(t, 0.18, 0.28), '往下 4 格', 40, C.pur) + pop(X, 290, on(t, 0.76, 0.86), '在 y 軸上', 44) + pop(X, 346, on(t, 0.86, 0.96), '不屬於任何象限', 32);
        }
        if (n > 7) {   // 離 x 軸多遠＝紫色這一段；左右移，它不會變
          const mx = n === 9 ? h.lerp(L[0], M[0], E(t, 0.12, 0.6)) : L[0], a = P.at(mx, L[1]), f = P.at(mx, 0), k = n > 8 ? 1 : on(t, 0.14, 0.4);
          if (n === 9) g += h.g(0.6, h.seg(P.at(...L), P.at(L[0], 0), { c: C.pur, w: 5, dash: '9 8' })) + h.seg(P.at(...L), a, { c: C.blue, w: 5, dash: '9 8' }) + h.circ(...P.at(...L), 9, { fill: C.paper, c: C.pri, w: 4 });
          g += h.seg(a, h.mix(a, f, k), { c: C.pur, w: 7 }) + pop(a[0] + (n > 8 ? 24 : -26), 176, n > 8 ? 1 : on(t, 0.38, 0.48), String(L[1]), 40, C.pur);
          if (n === 8) g += h.seg(a, h.mix(a, P.at(0, L[1]), on(t, 0.54, 0.8)), { c: C.blue, w: 7 }) + pop(130, 164, on(t, 0.78, 0.88), String(-L[0]), 40, C.blue) + name(L, 8, 1) + pair(80, L, on(t, 0.05, 0.14)) + pop(X, 164, on(t, 0.38, 0.5), '離 x 軸 2 格', 38, C.pur) + pop(X, 214, on(t, 0.44, 0.54), '看上下', 38, C.pur) + pop(X, 292, on(t, 0.8, 0.9), '離 y 軸 3 格', 38, C.blue) + pop(X, 342, on(t, 0.86, 0.96), '看左右', 38, C.blue);
          else g += name(M, -18, on(t, 0.6, 0.7)) + pair(76, L, on(t, 0.05, 0.14), 52) + h.arrow([X, 116], [X, 116 + 34 * on(t, 0.55, 0.62)], { w: 6, s: 16 }) + pair(186, M, on(t, 0.62, 0.72), 52) + pop(X, 276, on(t, 0.74, 0.84), '還是 2 格', 44, C.pur) + pop(X, 340, on(t, 0.86, 0.96), '看 y 坐標', 44, C.pur);
          g += me(mx, L[1]);
        }
        return g;
      };
      let s = h.band(0, C.blueL) + h.rect(-900, -20, 1298, 440, { fill: C.paper, c: C.ink, w: 4 });
      s += Q.map((q, i) => h.rect(q[0] > 0 ? PL.ox : PL.ox - side, q[1] > 0 ? PL.oy - side : PL.oy, side, side, { fill: q[2], op: lit(i) })).join('');
      const m = N > 1 && out > 0 ? N - 1 : N;   // 刻度等上一步的字退完才換；看象限的時候先收掉
      s += P.draw({ lab: m === 5 || m === 6 ? 0 : m === 3 || m > 7 ? 4 : 2, size: 32, name: 0 }) + h.text(382, 224, 'x', { size: 34 }) + h.text(214, 36, 'y', { size: 34 }) + (m === 5 ? '' : h.text(172, 246, 'O', { size: 32 }));
      return s + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: '第二象限的點，離 x 軸 4、離 y 軸 2，坐標是？', calc: { f: 'dist', q: 2, toX: 4, toY: 2 }, opts: ['(−4, 2)', '(2, 4)', '(−2, 4)', '(2, −4)'], ans: 2,
        why: '離 y 軸 2 看左右，第二象限在左邊，x＝−2；離 x 軸 4 看上下，y＝4，所以是 (−2, 4)。(−4, 2) 把兩個距離對調；(2, 4) 忘了負號；(2, −4) 在第四象限，是順時針數了。' },
      { q: '點 (0, −5) 在哪裡？', calc: { f: 'where', p: [0, -5] }, opts: ['第三象限', '第四象限', 'x 軸上', 'y 軸上'], ans: 3,
        why: '左右不走，往下走 5 格，站在 y 軸上。選第三、第四象限，是只看到往下的 −5，忘了左右沒走；選 x 軸上，是看到 x 坐標是 0 就以為在 x 軸。' },
      { q: '從原點往左走 5 格，再往下走 1 格，會到哪個點？', calc: { f: 'walk', dx: -5, dy: -1 }, row: 1, fields: [{ lab: '(', suf: '，', t: 'num', neg: 1 }, { suf: ')', t: 'num', neg: 1 }], ans: [-5, -1],
        why: '往左是負的，x＝−5；往下也是負的，y＝−1，所以是 (−5, −1)。寫 (−1, −5) 是順序反了；寫 (5, 1) 是忘了負號。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
