/* anim/AB.js — 🎬 AB 圓面積：切開拼成長方形（六上單元七）：半徑 10 的圓切 8、16、32 塊，上半圈、下半圈打開後交錯拼 → 長是圓周的一半 31.4、寬是半徑 10 → 314；不是圓周長的公式，直徑要先÷2。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：桌上一張圓紙，刀子切開、上下打開再咬合拼起來；最後一步用紫色小方格比「4 倍大」。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const PI = 3.14, R = 10, D = 10;                 // R：主角的圓；D：最後一步「直徑 10」的圓
  const CX = 320, CY = 210, U = 16, RR = R * U;    // 圓心、1 公分畫幾格
  const CUT = [8, 16, 32], SAY = ['有點像長方形', '邊比較平了', '越多塊，越像長方形'];
  const S = {
    id: 'AB', title: '圓面積：切開拼成長方形', icon: '🍕', H: 384, look: 2,
    key: { pi: PI, r: R, cut: CUT, len: 31.4, wid: 10, area: 314, circ: 62.8, d: D, small: 78.5, times: 4, u: U, cx: CX, cy: CY },
    // k：0 是圓、1／2／3 是切 8／16／32 塊拼好；中間會先合回圓、補切幾刀，再打開
    v0: { in: 0, cut: 0, k: 0, wid: 0, len: 0, area: 0, wr: 0, dia: 0 },
    steps: [
      { t: '圓的半徑是 10 公分，面積是多少？圓的邊彎彎的，不能直接用長×寬。', v: { in: 1 }, ms: 1600, lin: ['in'] },
      { t: '沿著半徑切成 8 塊一樣大的扇形。上半圈塗藍色，下半圈塗橘色。', v: { cut: 1 }, ms: 3400, lin: ['cut'] },
      { t: '把兩半打開，上下交錯拼起來。面積沒有變，看起來有點像長方形。', v: { k: 1 }, ms: 3600, lin: ['k'] },
      { t: '合回去，改切成 16 塊再拼一次。上下的邊比較平了。', v: { k: 2 }, ms: 5000, lin: ['k'] },
      { t: '再切成 32 塊。切得越多塊，拼起來就越像長方形！', v: { k: 3 }, ms: 5000, lin: ['k'] },
      { t: '把它看成長方形。從圓心切到圓邊的這一刀就是寬，所以寬是半徑，10 公分。', v: { wid: 1 }, ms: 2400, lin: ['wid'] },
      { t: '上面的藍邊，原本是圓的上半圈。所以長是圓周長的一半，62.8÷2＝31.4 公分。', v: { len: 1 }, ms: 3000, lin: ['len'] },
      { t: '長方形的面積是 31.4×10＝314。31.4 就是 10×3.14，所以圓面積＝半徑×半徑×3.14。', v: { area: 1 }, ms: 3000, lin: ['area'] },
      { t: '別用錯公式！10×2×3.14＝62.8 是圓周長，只是一圈的長度，不是裡面有多大。', v: { wr: 1 }, ms: 2800, lin: ['wr'] },
      { t: '直徑 10 公分時，直接算 10×10×3.14 會變成 4 倍大！先÷2 變成半徑，5×5×3.14＝78.5。', v: { dia: 1 }, ms: 5000, lin: ['dia'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), ease = t => t * t * (3 - 2 * t), E = (x, a, b) => ease(on(x, a, b)), RAD = Math.PI / 180;
      const pop = (x, y, p, s, size, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y, p, h.text(0, size * 0.36, s, { size, fill })));
      const pt = (x, y, r, a) => [x + r * Math.cos(a * RAD), y + r * Math.sin(a * RAD)];
      const arc = (x, y, r, a0, a1, o) => { const p = pt(x, y, r, a0), q = pt(x, y, r, a1); return a1 - a0 < 1 ? '' : h.path(`M${p[0].toFixed(2)} ${p[1].toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}`, o); };
      let s = h.band(0, C.okL);

      if (v.wr < 0.1) {
        // f＝這一次做到哪裡：先合回圓（0～0.28）、補切幾刀（0.3～0.46）、打開（0.5～0.8）、咬合（0.8～0.96）
        const j = Math.min(2, Math.max(0, Math.ceil(v.k) - 1)), f = v.k - j, first = j === 0, shut = !first && f < 0.5, i = shut && f < 0.47 ? j - 1 : j, n = CUT[i];
        const m = first ? on(f, 0, 0.94) : shut ? 1 - on(f, 0, 0.28) : on(f, 0.5, 0.96), a = ease(c1(m / 0.6)), b = ease(c1((m - 0.6) / 0.4));
        const al = 360 / n, d = RR * Math.sin(al / 2 * RAD), H = RR * Math.cos(al / 2 * RAD), x = q => CX - (n - 1) * d / 2 + q * d, paint = on(v.cut, 0.72, 0.92);
        let g = paint < 1 ? h.circ(CX, CY, RR * h.back(on(v.in, 0, 0.3)), { fill: C.paper, c: C.ink, w: 4 }) : '', up = '', dn = '';
        if (paint > 0) for (let q = 0; q < n / 2; q++) {
          // a：打開排成一排；b：上下兩排靠攏、交錯
          const ax = h.lerp(CX, x(2 * q), a), ay = CY + h.lerp(-6 * a, H / 2, b), ad = h.lerp(-180 + al * (q + 0.5), -90, a);
          const bx = h.lerp(CX, x(2 * q + 1), a), by = CY - h.lerp(-6 * a, H / 2, b), bd = h.lerp(180 - al * (q + 0.5), 90, a), w = n > 16 ? 1.5 : 3;
          up += h.wedge(ax, ay, RR, ad - al / 2, al, { fill: C.blueL, c: C.blue, w });
          dn += h.wedge(bx, by, RR, bd - al / 2, al, { fill: C.priL, c: C.pri, w });
          if (v.len > 0) up += arc(ax, ay, RR, ad - al / 2, ad + al / 2, { c: C.blue, w: 7, op: on(v.len, 0.3 + q * 0.018, 0.36 + q * 0.018) });   // 藍邊由左往右亮起來
        }
        g += h.g(paint, dn + up);
        // 第一次：刀子切 4 刀，剛好 8 塊；後面每一塊中間再補一刀
        if (v.cut > 0 && paint < 1) for (let q = 0; q < 4; q++) {
          const t = on(v.cut, 0.05 + q * 0.16, 0.2 + q * 0.16), A = pt(CX, CY, RR, 180 + q * 45), B = pt(CX, CY, RR, q * 45), P = h.mix(A, B, ease(t));
          if (t > 0) g += h.seg(A, P, { w: 4, op: 1 - paint });
          if (t > 0 && t < 1) g += h.g(1, h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: C.paper, c: C.ink, w: 3 }) + h.rect(-13, -94, 20, 42, { fill: C.pur, c: C.ink, w: 3, rx: 6 }), `translate(${P[0].toFixed(1)} ${P[1].toFixed(1)}) rotate(18)`);
        }
        if (shut && f > 0.3) for (let q = 0; q < n; q++) g += h.seg([CX, CY], pt(CX, CY, RR * E(f, 0.3, 0.44), al * (q + 0.5)), { w: 3, c: C.pur, op: 1 - on(f, 0.46, 0.5) });
        const o0 = 1 - on(v.cut, 0, 0.06);
        g += h.g(o0, h.line(CX, CY, CX + RR * E(v.in, 0.25, 0.5), CY, { c: C.ok, w: 7 }) + h.circ(CX, CY, 7) + pop(CX + 80, CY - 28, on(v.in, 0.45, 0.6), '10 公分', 36, C.ok) + pop(CX, 292, on(v.in, 0.6, 0.75), '面積？', 48) + pop(552, 58, on(v.in, 0.8, 1), '長×寬 ✗', 38, C.no));
        g += h.g(1 - on(v.k, 0, 0.05), pop(76, 130, paint, '上半圈', 36, C.blue) + pop(76, 290, paint, '下半圈', 36, C.pri));
        // 幾塊：圓的時候寫在左上角，拼好寫在正上方
        g += pop(84, 48, on(v.cut, 0.66, 0.78) * (1 - on(v.k, 0, 0.05)), '8 塊', 46) + (first ? '' : pop(84, 48, on(f, 0.38, 0.45) * (1 - on(f, 0.5, 0.53)), CUT[j] + ' 塊', 46));
        const say = first ? on(f, 0.95, 1) : shut ? 1 - on(f, 0, 0.05) : on(f, 0.95, 1), I = shut ? j - 1 : j;
        g += h.g(1 - on(v.wid, 0, 0.08), pop(CX, 82, say, CUT[I] + ' 塊', 50) + pop(CX, 340, say, SAY[I], 42));

        // 寬＝半徑：最左邊那一刀，從圓心切到圓邊；長＝藍邊＝圓周的一半
        const lx = x(0), L0 = lx - d / 2, L1 = x(n - 1) + d / 2, top = CY - H / 2, bot = CY + H / 2, w = v.wid, ow = 1 - on(v.len, 0, 0.08), ol = 1 - on(v.area, 0, 0.08);
        g += h.rect(L0, top, L1 - L0, bot - top, { c: C.ink, w: 5, dash: '14 10', op: on(w, 0.05, 0.2) * (1 - on(v.len, 0.2, 0.3)) });
        const tip = h.mix([lx, bot], [lx - d, top], E(w, 0.3, 0.6));
        if (w > 0.3) g += h.line(lx, bot, tip[0], tip[1], { c: C.ok, w: 9 });
        g += h.g(ow, pop(lx, bot + 30, on(w, 0.2, 0.32), '圓心', 34) + pop(lx - 4, top - 26, on(w, 0.56, 0.68), '圓邊', 34) + pop(360, 340, on(w, 0.76, 0.95), '寬＝半徑 10 公分', 42, C.ok)) + pop(30, CY, on(w, 0.66, 0.8), '10', 40, C.ok);
        g += h.g(on(v.len, 0.06, 0.14) * ol, h.circ(104, 341, 34, { fill: C.paper }) + arc(104, 341, 34, 0, 180, { c: C.pri, w: 6 }) + arc(104, 341, 34, 180, 360, { c: C.blue, w: 10 })) + pop(370, 340, on(v.len, 0.68, 0.8), '62.8÷2＝31.4', 48, C.blue, ol);
        g += h.g(on(v.len, 0.84, 0.94), h.span(L0, L1, 116, '', { c: C.blue })) + pop(CX, 82, on(v.len, 0.86, 1), '長 31.4 公分', 42, C.blue, 1 - on(v.area, 0.36, 0.42));
        g += h.pop(CX, CY, on(v.area, 0.08, 0.28), h.rect(-176, -36, 352, 72, { fill: C.paper, c: C.ink, w: 4, rx: 14 }) + h.text(0, 17, '31.4×10＝314', { size: 46 }));
        g += pop(CX, 82, on(v.area, 0.42, 0.56), '10×3.14', 46, C.blue) + pop(CX, 340, on(v.area, 0.76, 0.95), '半徑×半徑×3.14', 48);
        s += h.g(1 - on(v.wr, 0, 0.1), g);
      } else {
        // 兩個圓同一個比例（1 公分 11 格）：先比「一圈的長度」和「裡面」；再把左邊縮成直徑 10 的圓，用小方格比大小
        const u = 11, r0 = D / 2 * u, z = v.dia, t = E(z, 0, 0.14), a = 165, b = 475, y = 128, r = h.lerp(2 * r0, r0, t), in1 = h.back(on(v.wr, 0.08, 0.24)), old = 1 - on(z, 0, 0.08);
        s += h.circ(a, y, r * in1, { fill: t > 0 ? C.priL : C.paper, c: C.ink, w: 4 }) + h.circ(b, y, 2 * r0 * in1, { fill: C.priL, c: C.ink, w: 4 });
        s += h.g(old, arc(a, y, 2 * r0, -90, -90 + 359.9 * E(v.wr, 0.26, 0.6), { c: C.no, w: 13 }) + pop(a, y, on(v.wr, 0.3, 0.42), '一圈', 44, C.no) + pop(b, y, on(v.wr, 0.72, 0.84), '裡面', 44));
        s += h.g(old, pop(a, 282, on(v.wr, 0.56, 0.68), '10×2×3.14＝62.8', 34) + pop(a, 338, on(v.wr, 0.62, 0.74), '圓周長 ✗', 42, C.no) + pop(b, 338, on(v.wr, 0.8, 0.94), '面積 ✓', 42, C.ok));
        if (z > 0) {
          s += h.line(a - r0 * on(z, 0.1, 0.16), y, a + r0 * on(z, 0.1, 0.16), y, { c: C.blue, w: 6 }) + pop(a, 212, on(z, 0.12, 0.2), '直徑 10', 36, C.blue);
          s += pop(b, 282, on(z, 0.2, 0.28), '10×10×3.14', 42) + pop(b, 338, on(z, 0.28, 0.36), '＝314 ✗', 46, C.no);
          s += pop(a, 40, on(z, 0.42, 0.5), '10÷2＝5', 42, C.ok) + h.line(a, y, a + r0 * on(z, 0.46, 0.54), y, { c: C.ok, w: 9 }) + pop(a, 282, on(z, 0.54, 0.62), '5×5×3.14', 42) + pop(a, 338, on(z, 0.62, 0.7), '＝78.5 ✓', 46, C.ok);
          s += h.line(b, y, b + 2 * r0 * on(z, 0.16, 0.24), y, { c: C.blue, w: 7, op: on(z, 0.16, 0.18) }) + pop(b + 58, y + 27, on(z, 0.2, 0.28), '10', 38, C.blue);
          // 小圓的一格（半徑×半徑）搬到大圓，要 4 格
          const sq = (X, Y, op) => h.rect(X, Y, r0, r0, { c: C.pur, w: 5, dash: '9 7', op });
          s += sq(a, y - r0, on(z, 0.7, 0.74)) + pop(a + r0 + 42, y - r0 / 2, on(z, 0.7, 0.76), '5×5', 34, C.pur);
          for (let q = 0; q < 4; q++) { const p = E(z, 0.74 + q * 0.045, 0.785 + q * 0.045); if (p > 0) s += sq(h.lerp(a, b + (q % 2) * r0, p), h.lerp(y - r0, y - 2 * r0 + (q >> 1) * r0, p), 1); }
          s += pop(b, y + 68, on(z, 0.93, 1), '4 倍大', 36, C.no);
        }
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
