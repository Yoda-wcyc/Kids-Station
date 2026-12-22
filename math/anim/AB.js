/* anim/AB.js — 🎬 AB 圓面積：切開拼成長方形（六上單元七）：半徑 10 的圓切 8、16、32 塊，上半圈、下半圈打開後交錯拼 → 長是圓周的一半 31.4、寬是半徑 10 → 314；不是圓周長的公式，直徑要先÷2。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PI = 3.14, R = 10, D = 10;                 // R：主角的圓；D：最後一步「直徑 10」的圓
  const CX = 320, CY = 210, U = 16, RR = R * U;    // 圓心、1 公分畫幾格
  const CUT = [8, 16, 32];
  const S = {
    id: 'AB', title: '圓面積：切開拼成長方形', icon: '🍕', H: 404,
    key: { pi: PI, r: R, cut: CUT, len: 31.4, wid: 10, area: 314, circ: 62.8, d: D, small: 78.5, times: 4, u: U, cx: CX, cy: CY },
    // k：0 是圓、1／2／3 是切 8／16／32 塊拼好；中間會先合回圓，再換成更多塊打開
    v0: { in: 0, cut: 0, k: 0, wid: 0, len: 0, area: 0, wr: 0, dia: 0 },
    steps: [
      { t: '圓的半徑是 10 公分，面積是多少？圓的邊彎彎的，不能直接用長×寬。', v: { in: 1 } },
      { t: '沿著半徑切成 8 塊一樣大的扇形。上半圈塗藍色，下半圈塗橘色。', v: { cut: 1 }, ms: 1400 },
      { t: '把兩半打開，上下交錯拼起來。面積沒有變，看起來有點像長方形。', v: { k: 1 }, ms: 3200 },
      { t: '合回去，改切成 16 塊再拼一次。上下的邊比較平了。', v: { k: 2 }, ms: 4200, lin: ['k'] },
      { t: '再切成 32 塊。切得越多塊，拼起來就越像長方形！', v: { k: 3 }, ms: 4200, lin: ['k'] },
      { t: '把它看成長方形。從圓心切到圓邊的這一刀就是寬，所以寬是半徑，10 公分。', v: { wid: 1 } },
      { t: '上面的藍邊，原本是圓的上半圈。所以長是圓周長的一半，62.8÷2＝31.4 公分。', v: { len: 1 }, ms: 1400 },
      { t: '長方形的面積是 31.4×10＝314。31.4 就是 10×3.14，所以圓面積＝半徑×半徑×3.14。', v: { len: 0, area: 1 } },
      { t: '別用錯公式！10×2×3.14＝62.8 是圓周長，只是一圈的長度，不是裡面有多大。', v: { in: 0, area: 0, wr: 1 } },
      { t: '直徑 10 公分時，直接算 10×10×3.14 會變成 4 倍大！先÷2 變成半徑，5×5×3.14＝78.5。', v: { wr: 0, dia: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), ease = x => x * x * (3 - 2 * x);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const n1 = n => Math.round(n * 100) / 100;
      const arc = (x, y, r, a0, a1, o) => h.path(`M${n1(x + r * Math.cos(a0))} ${n1(y + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${n1(x + r * Math.cos(a1))} ${n1(y + r * Math.sin(a1))}`, o);
      let s = '';
      if (v.in > 0.01) {
        // 現在是第幾次切、拼到哪裡
        const k = Math.max(0, Math.min(3, v.k)), i = k <= 1 ? 0 : k < 1.5 ? 0 : k <= 2 ? 1 : k < 2.5 ? 1 : 2, n = CUT[i], back = k > 1 && k % 1 > 0 && k % 1 < 0.5;
        const m = k <= 1 ? k : k % 1 === 0 ? 1 : back ? 1 - (k % 1) * 2 : (k % 1) * 2 - 1, a = ease(c1(m / 0.6)), b = ease(c1((m - 0.6) / 0.4));
        const al = 360 / n, d = RR * Math.sin(al / 2 * Math.PI / 180), H = RR * Math.cos(al / 2 * Math.PI / 180), x = j => CX - (n - 1) * d / 2 + j * d;
        let g = h.circ(CX, CY, RR, { fill: C.priL, c: C.ink, w: 3, op: 1 - v.cut }), up = '', dn = '';
        const glow = v.k > 2.99 ? half(v.len) : 0;
        if (v.cut > 0.01) for (let q = 0; q < n / 2; q++) {
          // a：打開排成一排；b：上下兩排靠攏、交錯
          const ax = h.lerp(CX, x(2 * q), a), ay = CY + h.lerp(-6 * a, H / 2, b), ad = h.lerp(-180 + al * (q + 0.5), -90, a);
          const bx = h.lerp(CX, x(2 * q + 1), a), by = CY - h.lerp(-6 * a, H / 2, b), bd = h.lerp(180 - al * (q + 0.5), 90, a);
          up += h.wedge(ax, ay, RR, ad - al / 2, al, { fill: C.blueL, c: C.blue, w: n > 16 ? 1.5 : 2.5 });
          dn += h.wedge(bx, by, RR, bd - al / 2, al, { fill: C.priL, c: C.pri, w: n > 16 ? 1.5 : 2.5 });
          if (glow > 0.01) { const f = Math.PI / 180, e = al / 2; up += arc(ax, ay, RR, (ad - e) * f, (ad + e) * f, { c: C.blue, w: 7, op: glow }); }
        }
        g += h.g(v.cut, dn + up);
        const o0 = c1(1 - v.cut * 2);
        g += h.g(o0, h.line(CX, CY, CX + RR, CY, { c: C.ink, w: 4 }) + h.circ(CX, CY, 5) + T(CX + RR / 2, CY - 14, '半徑 10', 28));
        const o2 = half(v.cut) * c1(1 - v.k * 4);
        g += h.g(o2, T(80, 140, '上半圈', 28, { fill: C.blue }) + T(80, 284, '下半圈', 28, { fill: C.pri }));
        const o3 = half(v.cut) * c1(1 - v.wid * 2);
        g += T(CX, 34, `切成 ${n} 塊`, 26, { op: o3 });
        // 寬＝半徑：最左邊那一刀；長＝圓周的一半
        const lx = x(0), wOp = half(v.wid);
        g += h.g(wOp, h.line(lx, CY + H / 2, lx - d, CY - H / 2, { c: C.ok, w: 7 }) + T(34, CY + 10, '10', 28, { fill: C.ok }) + h.g(c1(1 - v.len * 2) * c1(1 - v.area * 2), T(CX, 60, '寬＝半徑 10 公分', 30)));
        const L0 = lx - d / 2, L1 = x(n - 1) + d / 2, lOp = Math.max(half(v.len), v.area > 0.01 && v.k > 2.99 ? c1(v.area * 2) : 0);
        g += h.span(L0, L1, 300, '長 31.4 公分', { down: 1, size: 28, op: lOp });
        g += h.g(half(v.len), arc(92, 58, 42, Math.PI, 2 * Math.PI, { c: C.blue, w: 8 }) + arc(92, 58, 42, 0, Math.PI, { c: C.pri, w: 3 }) + T(154, 48, '一圈 10×2×3.14＝62.8', 26, { anchor: 'start' }) + T(154, 88, '藍邊是一半：62.8÷2＝31.4', 26, { anchor: 'start', fill: C.blue }));
        g += h.g(half(v.area), T(CX, 44, '圓面積＝半徑×半徑×3.14', 28) + T(CX, 88, '10×10×3.14＝314', 28) + h.rect(110, 346, 420, 50, { fill: C.okL, c: C.ok, rx: 12 }) + T(CX, 381, '31.4×10＝314（平方公分）', 28));
        s += h.g(half(v.in), g);
      }
      if (v.wr > 0.01) s += h.g(half(v.wr),
        h.circ(165, 160, 110, { fill: C.paper, c: C.no, w: 9 }) + T(165, 154, '一圈的', 26) + T(165, 188, '長度', 26) + T(165, 318, '10×2×3.14＝62.8', 26) + T(165, 356, '圓周長，單位是公分', 24, { fill: C.no }) +
        h.circ(475, 160, 110, { fill: C.okL, c: C.ok, w: 3 }) + T(475, 154, '裡面', 26) + T(475, 188, '有多大', 26) + T(475, 318, '10×10×3.14＝314', 26) + T(475, 356, '面積，單位是平方公分', 24, { fill: C.ok }) + h.line(320, 40, 320, 370, { c: C.mute, dash: '8 8' }));
      if (v.dia > 0.01) {   // 兩個圓同一個比例；左邊的 1 個小正方形（5×5），右邊有 4 個
        const u = 11, r = D / 2 * u, a = 150, b = 455, y = 186;
        s += h.g(half(v.dia),
          h.circ(a, y, r, { fill: C.okL, c: C.ok, w: 3 }) + h.rect(a, y - r, r, r, { c: C.pur, w: 2.5, dash: '6 5' }) + h.line(a - r, y, a + r, y, { c: C.ink, w: 3 }) + T(a, y + r + 34, '直徑 10', 24) +
          h.circ(b, y, 2 * r, { fill: C.noL, c: C.no, w: 3 }) + [0, 1, 2, 3].map(i => h.rect(b + (i % 2) * r, y - 2 * r + (i >> 1) * r, r, r, { c: C.pur, w: 2.5, dash: '6 5' })).join('') + h.line(b, y, b + 2 * r, y, { c: C.ink, w: 3 }) + T(b + 50, y + 32, '半徑 10', 24) +
          T(a, 46, '✓ 先÷2，半徑 5', 26, { fill: C.ok }) + T(b, 46, '✗ 沒有先÷2', 26, { fill: C.no }) +
          T(a, 340, '5×5×3.14', 26) + T(a, 376, '＝78.5', 30) + T(b, 340, '10×10×3.14', 26) + T(b, 376, '＝314（4 倍大）', 30));
      }
      return s;
    },
    prac: [
      { q: '直徑 8 公分的圓，面積是多少？（圓周率用 3.14）', calc: { f: 'area-d', d: 8 }, opts: ['25.12 平方公分', '200.96 平方公分', '12.56 平方公分', '50.24 平方公分'], ans: 3,
        why: '先÷2 變成半徑：8÷2＝4，4×4×3.14＝50.24（平方公分）。25.12 是 8×3.14，那是圓周長；200.96 是直徑沒先÷2，大了 4 倍；12.56 是半徑只乘了一次。' },
      { q: '半徑 20 公分的圓切成很多塊，拼成很像長方形的形狀。這個長方形的長大約是幾公分？（圓周率用 3.14）', calc: { f: 'half-circ', r: 20 }, opts: ['20 公分', '62.8 公分', '125.6 公分', '40 公分'], ans: 1,
        why: '長是圓周長的一半：20×2×3.14÷2＝62.8（公分）。20 公分是半徑，那是寬；125.6 公分是整個圓周長，忘了上下兩邊各分一半；40 公分是直徑。' },
      { q: '圓的半徑從 2 公分變成 6 公分，也就是 3 倍。面積會變成幾倍？', calc: { f: 'scale', r: 2, k: 3 }, fields: [{ suf: '倍', t: 'num' }], ans: [9],
        why: '半徑乘了兩次，所以是 3×3＝9 倍。算算看：2×2×3.14＝12.56，6×6×3.14＝113.04，113.04÷12.56＝9。寫 3 是以為面積也只變 3 倍。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AB = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
