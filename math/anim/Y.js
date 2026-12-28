/* anim/Y.js — 🎬 Y 小數除法：小數點一起移（六上單元四）：一小格＝0.1 公升。1.2÷0.4 看成 12 格每 4 格一杯 → 3 杯；2.5÷0.6 看成 25 格每 6 格一杯 → 4 杯剩 1 格，那 1 格是 0.1 公升。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：果汁瓶一格一格倒進杯子，格數照數字畫。 */
(function (G) {
  'use strict';
  const A = { all: 12, cup: 4 }, B = { all: 25, cup: 6 };   // 都用「幾個 0.1 公升」記，整數才不會有小數誤差
  [A, B].forEach(q => { q.n = Math.floor(q.all / q.cup); q.r = q.all % q.cup; });
  const d = n => `${Math.floor(n / 10)}.${n % 10}`;
  const X0 = 60, U = 24, SY = 62, SH = 28;                   // 果汁條：一格 24×28
  const TABLE = 264;   // 桌面
  const S = {
    id: 'Y', title: '小數除法：小數點一起移', icon: '🧃', H: 336, look: 2,
    key: { a: A, b: B },
    v0: { sc: 1, p1: 0, cut: 0, po: 0, mv: 0, bad: 0, po2: 0, zm: 0, no: 0, ck: 0 },
    steps: [
      { t: '果汁有 1.2 公升，每杯倒 0.4 公升。可以倒幾杯？', v: { p1: 1 }, ms: 1800, lin: ['p1'] },
      { t: '1 公升切成 10 格，1 格是 0.1 公升。1.2 公升是 12 格，一杯 0.4 公升是 4 格。', v: { cut: 1 }, ms: 2800, lin: ['cut'] },
      { t: '12 格，每 4 格倒 1 杯，剛好 3 杯。12÷4＝3，所以 1.2÷0.4 也是 3。', v: { po: 1 }, ms: 4000, lin: ['po'] },
      { t: '用算的：兩個數都×10，小數點一起往右移 1 位，變成 12÷4。一起移，商不變。', v: { mv: 1 }, ms: 3000, lin: ['mv'] },
      { t: '小心！只移除數，變成 1.2÷4＝0.3，連 1 杯都不到，可是明明倒了 3 杯。', v: { bad: 1 }, ms: 2600, lin: ['bad'] },
      { t: '換一題：果汁有 2.5 公升，每杯倒 0.6 公升。可以倒滿幾杯，還剩多少公升？', v: { sc: 2 }, ms: 1800, lin: ['sc'] },
      { t: '2.5 公升是 25 格，每 6 格倒 1 杯。25÷6＝4 餘 1，倒滿 4 杯，還剩 1 格。', v: { po2: 1 }, ms: 4800, lin: ['po2'] },
      { t: '餘 1 是剩 1 公升嗎？看圖：剩的是 1 格，1 格是 0.1 公升，所以剩 0.1 公升。', v: { zm: 1 }, ms: 2400, lin: ['zm'] },
      { t: '如果真的剩 1 公升，就有 10 格，還可以再倒 1 杯。所以餘數不會是 1 公升！', v: { no: 1 }, ms: 3400, lin: ['no'] },
      { t: '驗算：0.6×4＋0.1＝2.5，剛好。記住：餘數的小數點，要對齊原來的被除數。', v: { ck: 1 }, ms: 4000, lin: ['ck'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), seg = (p, a, b) => E(at(p, a, b));
      const tx = (s, fill, z) => h.math(0, 0, s, { size: z || 38, fill }), T = (x, y, s, z, o) => h.text(x, y, s, Object.assign({ size: z }, o));
      const cell = (x, y, c) => h.rect(x, y, U, SH, { fill: c || C.pri, c: C.ink, w: 2 });
      // 躺著的果汁瓶：n 格長，瓶口在左邊；off 0→1＝蓋子拿掉
      const bottle = (x, n, off) => h.rect(x - 9, SY + 3, 6, SH - 6, { fill: C.paper, c: C.ink, w: 3 }) + h.g(1 - off, h.rect(x - 20, SY, 11, SH, { fill: C.ok, c: C.ink, w: 3, rx: 3 }), `translate(0 ${(-34 * off).toFixed(1)})`) + h.rect(x - 3, SY - 3, n * U + 6, SH + 6, { fill: C.paper, c: C.ink, w: 3, rx: 5 });
      const CX = i => 34 + i * 108;   // 杯子裡面 2 格寬
      const cup = (x, fl, rows, dash) => { const y = fl - rows * SH - 14; return h.path(`M${x - 6} ${y}L${x - 4} ${fl}H${x + 2 * U + 4}L${x + 2 * U + 6} ${y}`, { fill: C.paper, c: dash ? C.mute : C.blue, w: 5, dash: dash ? '8 7' : '' }); };
      const spot = (k, q, x, fl) => { const j = k % q.cup; return [x + (j % 2) * U, fl - 4 - SH * (Math.floor(j / 2) + 1)]; };
      // 一格一格從左邊瓶口流出來 → 往下 → 橫移到杯子上面 → 放進杯子；後面的往瓶口遞補。t 0→1，一杯一杯來
      const along = (P, m) => { const L = P.slice(1).map((p, i) => h.dist(P[i], p)); let d = m * L.reduce((a, b) => a + b, 0), i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; return h.mix(P[i], P[i + 1], h.clamp01(d / L[i])); };
      const pour = (q, x0, fl, t) => {
        const T0 = t * Math.ceil(q.all / q.cup), st = k => Math.floor(k / q.cup) + 0.03 + (k % q.cup) * 0.07; let g = '', gone = 0;
        for (let k = 0; k < q.all; k++) {
          const m = at(T0, st(k), st(k) + 0.46), p = spot(k, q, CX(Math.floor(k / q.cup)), fl), a = m > 0 ? along([[x0, SY], [x0 - 32, SY], [x0 - 32, 108], [p[0], 108], p], m) : [x0 + (k - gone) * U, SY];
          g += cell(a[0], a[1]); gone += at(T0, st(k), st(k) + 0.06);
        }
        return g;
      };
      const full = (q, t, i) => at(t * Math.ceil(q.all / q.cup) - i, 0.88, 1), seen = (q, t, i) => i ? at(t * Math.ceil(q.all / q.cup) - i, 0, 0.1) : 1;   // 杯子倒到才出現、倒滿才報數，不先洩漏答案
      const scene = k => (v.sc <= k ? at(v.sc, k - 0.97, k - 0.92) : 1 - at(v.sc, k, k + 0.035));
      let s = h.band(TABLE, C.okL) + h.line(-900, TABLE, 1540, TABLE, { c: C.ok, w: 4 }), g = '';

      // ① 1.2÷0.4：整組放大 1.4 倍
      const o1 = v.sc < 1.1 ? scene(1) : 0;
      if (o1 > 0) {
        const FL = 214, Z = 1.4, big = (x, op) => h.g(op == null ? 1 : op, x, `translate(0 ${TABLE - FL * Z}) scale(${Z})`), sy = y => y * Z + TABLE - FL * Z, in1 = at(v.p1, 0, 0.2), eo = 1 - at(v.mv, 0, 0.08), co = 1 - at(v.po, 0, 0.05);
        const ct = at(v.cut, 0.04, 0.4), po1 = at(v.po, 0.06, 0.88);   // 先開蓋再倒
        g = big(bottle(X0, 12, at(v.po, 0, 0.06)) + (v.cut > 0 ? '' : h.rect(X0, SY, A.all * U * E(at(v.p1, 0, 0.4)), SH, { fill: C.pri, c: C.ink })), in1 * eo);
        for (let i = 0; i < A.n; i++) g += big(cup(CX(i), FL, 2), seen(A, po1, i) * in1) + h.pop((CX(i) + U) * Z, 304, full(A, po1, i), tx(`${i + 1} 杯`, C.blue, 36));
        if (v.cut > 0) g += big(ct < 1 ? h.rect(X0, SY, A.all * U, SH, { fill: C.pri, c: C.ink }) + Array.from({ length: 11 }, (_, i) => h.line(X0 + (i + 1) * U, SY, X0 + (i + 1) * U, SY + SH, { op: ct * 12 > i + 1 ? 1 : 0 })).join('') : pour(A, X0, FL, po1));
        g += h.g(co, h.pop(286, sy(SY) - 16, at(v.p1, 0.25, 0.45) * (1 - at(v.cut, 0.36, 0.42)), tx('1.2 公升', C.ink, 38)) + h.pop(286, sy(SY) - 16, at(v.cut, 0.42, 0.52), tx('1.2 公升＝12 格', C.ink, 38)));
        g += h.g(1 - at(v.cut, 0, 0.08), h.pop(330, 196, at(v.p1, 0.5, 0.7), tx('每杯 0.4 公升', C.blue, 42)) + h.pop(330, 252, at(v.p1, 0.75, 1), tx('可以倒幾杯？', C.ink, 42)));
        g += big(h.g(at(v.cut, 0.54, 0.6), cell(110, 146)) + h.g(at(v.cut, 0.72, 0.78), [0, 1, 2, 3].map(i => cell(110 + i * U, 182)).join('')), co) + h.g(co, h.pop(298, 194, at(v.cut, 0.58, 0.7), tx('＝0.1 公升', C.ink, 38)) + h.pop(436, 244, at(v.cut, 0.78, 0.92), tx('＝0.4 公升＝1 杯', C.blue, 34)));
        g += h.g(eo, h.pop(534, 194, at(v.po, 0.88, 0.93), tx('12÷4＝3', C.ink, 40)) + h.pop(534, 248, at(v.po, 0.94, 1), tx('1.2÷0.4＝3', C.ink, 34)));
        // 小數點往右移：兩個數一起；錯法是 1.2 的小數點跑回去
        if (v.mv > 0) {
          const z = 72, y = 92, m2 = seg(v.mv, 0.3, 0.6), m1 = v.bad > 0 ? 1 - seg(v.bad, 0.1, 0.35) : m2, D = (x, t, op) => T(x, y, t, z, { op }), dot = (a, b, m) => h.circ(h.lerp(a, b, m), y - 5 + 20 * Math.sin(Math.PI * m), 8, { fill: C.no });
          const x1 = h.lerp(110, 124, m1);
          g += h.g(at(v.mv, 0.04, 0.12), D(x1, '1') + D(178, '2') + h.g(m1 >= 1 ? 0 : 1, dot(144, 212, m1)) + D(h.lerp(262, 296, at(v.mv, 0.55, 0.68)), '÷') + D(342, '0', 1 - at(v.mv, 0.55, 0.65)) + D(410, '4') + h.g(m2 >= 1 ? 0 : 1, dot(376, 444, m2)));
          g += h.pop(151, 147, at(v.mv, 0.14, 0.26) * (1 - at(v.bad, 0, 0.1)), tx('×10', C.pri, 36)) + h.pop(151, 147, at(v.bad, 0.3, 0.42), tx('沒×10', C.no, 36)) + h.pop(410, 147, at(v.mv, 0.18, 0.3), tx('×10', C.pri, 36));
          g += h.g(1 - at(v.bad, 0, 0.08), h.pop(510, y, at(v.mv, 0.68, 0.8), tx('＝3', C.ink, 72)) + h.pop(548, 200, at(v.mv, 0.84, 0.94), tx('一起移', C.ok, 42)) + h.pop(548, 252, at(v.mv, 0.88, 1), tx('商不變', C.ok, 42)));
          // 0.3 杯：旁邊擺一杯只有 0.3 滿的
          g += h.pop(540, y, at(v.bad, 0.42, 0.55), tx('＝0.3', C.no, 72)) + h.g(at(v.bad, 0.55, 0.65), big(cup(362, FL, 2) + h.rect(362, FL - 4 - 56 * 0.3 * at(v.bad, 0.62, 0.78), 48, 56 * 0.3 * at(v.bad, 0.62, 0.78), { fill: C.no, c: C.ink }))) + h.pop(538, 304, at(v.bad, 0.82, 1), tx('不到 1 杯 ✗', C.no, 33));
        }
        s += h.g(o1, g);
      }

      // ② 2.5÷0.6
      const o2 = scene(2);
      if (o2 > 0) {
        const XB = 32, FL = TABLE, t = v.sc - 1, ck = v.ck, co = 1 - at(ck, 0, 0.08), zo = 1 - at(v.zm, 0, 0.1), no0 = 1 - at(v.no, 0, 0.08), Lx = CX(4), po = at(v.po2, 0.05, 1), off = at(v.po2, 0, 0.05) * (1 - at(ck, 0.4, 0.46));
        const ret = seg(ck, 0.1, 0.4);
        g = h.g(ck > 0 ? 1 : zo, bottle(XB, 25, off));
        for (let i = 0; i < B.n; i++) g += h.g(seen(B, po, i) * co, cup(CX(i), FL, 3)) + h.g(co, h.pop(CX(i) + U, 304, full(B, po, i), tx(`${i + 1} 杯`, C.blue, 36)));
        g += h.g(seen(B, po, 4) * co, cup(Lx, FL, 3, 1));
        g += pour(B, XB, FL, ck > 0 ? 1 - ret : po);
        g += h.g(1 - at(v.po2, 0, 0.04), h.pop(320, 46, at(t, 0.2, 0.4), tx('2.5 公升', C.ink, 38)) + h.pop(350, 196, at(t, 0.45, 0.65), tx('每杯 0.6 公升', C.blue, 42)) + h.pop(350, 250, at(t, 0.7, 1), tx('倒滿幾杯？剩多少？', C.ink, 42)));
        g += h.g(co, h.pop(320, 46, at(po, 0.02, 0.1) * (1 - at(po, 0.9, 0.94)), tx('25 格，每 6 格 1 杯', C.ink, 38)) + h.pop(h.lerp(320, 210, seg(v.zm, 0.05, 0.2)), 46, at(po, 0.95, 1) * no0, tx('25÷6＝4 餘 1', C.ink, 42)));
        g += h.g(co, h.pop(Lx + U, 304, at(po, 0.93, 0.98) * (1 - at(v.zm, 0.7, 0.78)), tx('剩 1 格', C.no, 36)) + h.pop(Lx + U + 2, 304, at(v.zm, 0.8, 0.92), tx('0.1 公升', C.no, 34)));
        // 放大鏡：剩的那 1 格是 0.1 公升
        const mg = at(v.zm, 0.2, 0.42) * no0;
        g += h.line(Lx + 12, FL - 24, 540, 118, { c: C.no, w: 5, op: mg }) + h.pop(552, 72, mg, h.circ(0, 0, 58, { fill: C.paper, c: C.no, w: 7 }) + h.rect(-26, -30, 52, 60, { fill: C.pri, c: C.ink, w: 4 })) + h.pop(210, 118, at(v.zm, 0.5, 0.68) * no0, tx('1 格＝0.1 公升', C.no, 42));
        // 如果剩 1 公升＝10 格：其中 6 格又能倒滿一杯
        if (v.no > 0 && ck < 0.08) {
          const X = 300, fl = 146; let b = h.g(at(v.no, 0.36, 0.42), cup(X, fl, 3));
          for (let k = 9; k >= 0; k--) { const m = k > 3 ? seg(v.no, 0.44 + (9 - k) * 0.04, 0.56 + (9 - k) * 0.04) : 0, p = spot(9 - k, B, X, fl); b += h.g(at(v.no, 0.06 + k * 0.02, 0.1 + k * 0.02), cell(h.lerp(16 + k * U, p[0], m), h.lerp(SY, p[1], m), C.no)); }
          g += h.g(co, b + h.pop(136, 44, at(v.no, 0.08, 0.2), tx('如果剩 1 公升', C.no, 36)) + h.pop(500, 76, at(v.no, 0.8, 0.9), tx('還能再倒 1 杯', C.no, 38)) + h.pop(500, 132, at(v.no, 0.9, 1), tx('✗', C.no, 48)));
        }
        // 驗算：倒回瓶子，4 段 0.6 和 1 格 0.1；最後把小數點對齊
        if (ck > 0) {
          for (let i = 0; i < 5; i++) { const a = XB + i * 6 * U, b = Math.min(a + 6 * U, XB + 25 * U), p = at(ck, 0.42 + i * 0.05, 0.48 + i * 0.05), c = i < 4 ? C.blue : C.no; g += h.path(`M${a + 3} 98V106H${b - 3}V98`, { c, w: 4, op: p }) + h.pop(i < 4 ? (a + b) / 2 : 605, 140, p, tx(i < 4 ? '0.6' : '0.1', c, 36)); }
          g += h.pop(320, 46, at(ck, 0.68, 0.76), tx('0.6×4＋0.1＝2.5', C.ink, 42));
          const D = (y, a, b, c, dx) => T(340 + dx, y, a, 56, { anchor: 'end', fill: c }) + T(364 + dx, y, b, 56, { anchor: 'start', fill: c }) + h.circ(352 + dx, y - 5, 6, { fill: c });
          g += h.g(at(ck, 0.76, 0.8), T(190, 222, '被除數', 36) + D(228, 2, 5, C.ink, 0)) + h.g(at(ck, 0.82, 0.86), T(190, 306, '餘數', 36, { fill: C.no }) + D(314, 0, 1, C.no, 120 * (1 - seg(ck, 0.84, 0.94)))) + h.line(352, 170, 352, 328, { c: C.pur, w: 4, dash: '7 9', op: at(ck, 0.94, 1) }) + h.pop(500, 236, at(ck, 0.94, 1), tx('對齊', C.pur, 42));
        }
        s += h.g(o2, g);
      }
      return s;
    },
    prac: [
      { q: '緞帶長 3.7 公尺，每 0.5 公尺剪一段。可以剪成幾段？還剩幾公尺？（剩下的寫到小數第一位）', calc: { f: 'rem', all: '3.7', per: '0.5' }, fields: [{ suf: '段' }, { lab: '剩', suf: '公尺', t: 'dec' }], ans: [7, '0.2'],
        why: '看成 37 個 0.1 和 5 個 0.1：37÷5＝7 餘 2，剪成 7 段。餘 2 是 2 個 0.1 公尺，所以剩 0.2 公尺。寫 2 是忘了餘數要移回原來的位置；剩 2 公尺的話，還能再剪好幾段。' },
      { q: '4.8÷0.16 的商和下面哪一個算式一樣？', calc: { f: 'shift', a: '4.8', b: '0.16' }, opts: ['48÷16', '4.8÷16', '480÷1.6', '480÷16'], ans: 3,
        why: '0.16 要乘 100 才會變成 16，所以 4.8 也要乘 100，補 0 變成 480：480÷16。48÷16 只幫 4.8 乘 10；4.8÷16 是只移除數；480÷1.6 是一個乘 100、一個只乘 10。' },
      { q: '米有 5.9 公斤，每 0.7 公斤裝一袋。可以裝滿幾袋？剩幾公斤？', calc: { f: 'rem', all: '5.9', per: '0.7' }, opts: ['8 袋，剩 3 公斤', '8 袋，剩 0.3 公斤', '84 袋，剩 0.2 公斤', '8 袋，剩 0.03 公斤'], ans: 1,
        why: '59÷7＝8 餘 3，餘 3 是 3 個 0.1 公斤，所以剩 0.3 公斤。剩 3 公斤是忘了還原；84 袋、剩 0.2 公斤是只移被除數，算成 59÷0.7；剩 0.03 公斤是小數點多移了 1 位。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.Y = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
