/* anim/Y.js — 🎬 Y 小數除法：小數點一起移（六上單元四）：一小格＝0.1 公升。1.2÷0.4 看成 12 格每 4 格一杯 → 3 杯；2.5÷0.6 看成 25 格每 6 格一杯 → 4 杯剩 1 格，那 1 格是 0.1 公升。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = { all: 12, cup: 4 }, B = { all: 25, cup: 6 };   // 都用「幾個 0.1 公升」記，整數才不會有小數誤差
  [A, B].forEach(q => { q.n = Math.floor(q.all / q.cup); q.r = q.all % q.cup; });
  const d = n => `${Math.floor(n / 10)}.${n % 10}`;
  const X0 = 20, U = 24, SY = 62, SH = 28;                   // 果汁條：一格 24×28
  const S = {
    id: 'Y', title: '小數除法：小數點一起移', icon: '🧃', H: 404,
    key: { a: A, b: B },
    v0: { p1: 0, cut: 0, po: 0, eq: 0, mv: 0, bad: 0, p2: 0, po2: 0, zm: 0, no: 0, ck: 0 },
    steps: [
      { t: '果汁有 1.2 公升，每杯倒 0.4 公升。可以倒幾杯？', v: { p1: 1 } },
      { t: '1 公升切成 10 格，1 格是 0.1 公升。1.2 公升是 12 格，一杯 0.4 公升是 4 格。', v: { cut: 1 }, ms: 1600 },
      { t: '12 格，每 4 格倒 1 杯，剛好 3 杯。12÷4＝3，所以 1.2÷0.4 也是 3。', v: { po: 1 }, ms: 2800, lin: ['po'] },
      { t: '用算的：兩個數都×10，小數點一起往右移 1 位，變成 12÷4。一起移，商不變。', v: { eq: 1, mv: 1 }, ms: 2200 },
      { t: '小心！只移除數，變成 1.2÷4＝0.3，連 1 杯都不到，可是明明倒了 3 杯。', v: { bad: 1 }, ms: 1400 },
      { t: '換一題：果汁有 2.5 公升，每杯倒 0.6 公升。可以倒滿幾杯，還剩多少公升？', v: { p1: 0, cut: 0, po: 0, eq: 0, mv: 0, bad: 0, p2: 1 }, ms: 1400 },
      { t: '2.5 公升是 25 格，每 6 格倒 1 杯。25÷6＝4 餘 1，倒滿 4 杯，還剩 1 格。', v: { po2: 1 }, ms: 3200, lin: ['po2'] },
      { t: '餘 1 是剩 1 公升嗎？看圖：剩的是 1 格，1 格是 0.1 公升，所以剩 0.1 公升。', v: { zm: 1 }, ms: 1600 },
      { t: '如果真的剩 1 公升，就有 10 格，還可以再倒 1 杯。所以餘數不會是 1 公升！', v: { zm: 0, no: 1 }, ms: 1600 },
      { t: '驗算：0.6×4＋0.1＝2.5，剛好。記住：餘數的小數點，要對齊原來的被除數。', v: { no: 0, po2: 0, ck: 1 }, ms: 1800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (x, y, w, ht, t, z, k) => h.rect(x, y, w, ht, { fill: C[k + 'L'], c: C[k], rx: 12 }) + T(x + w / 2, y + ht / 2 + z * 0.35, t, z);
      const cell = (x, y, k) => h.rect(x, y, U, SH, { fill: C[k || 'pri'], c: C.ink, w: 1.5 });
      const FLOOR = 292, CUPX = i => 34 + i * 108;             // 杯子：裡面 2 格寬
      const spot = (k, q) => { const c = Math.floor(k / q.cup), j = k % q.cup; return [CUPX(c), FLOOR - 4 - SH * (Math.floor(j / 2) + 1) , j % 2]; };
      const cup = (i, q, dash, op) => { const x = CUPX(i) - 5, y = FLOOR - q.cup / 2 * SH - 16; return h.path(`M${x} ${y}V${FLOOR}H${x + 2 * U + 10}V${y}`, { c: dash ? C.mute : C.blue, w: 4, dash: dash ? '7 6' : '', op }); };
      const seen = (i, q, t) => i ? c1((t * Math.ceil(q.all / q.cup) - i) * 5) : 1;   // 一開始只放 1 個杯子，倒到才出現，不先洩漏答案
      // 果汁條 → 一格一格搬進杯子（一杯一杯來）
      const juice = (q, t, cut, strip) => {
        const cups = Math.ceil(q.all / q.cup); let g = h.rect(X0, SY, q.all * U, SH, { c: C.mute, dash: '5 5', op: strip });
        if (cut < 0.01) return g + h.rect(X0, SY, q.all * U, SH, { fill: C.pri, c: C.ink });
        for (let k = q.all - 1; k >= 0; k--) { const p = spot(k, q), m = c1(t * cups - Math.floor(k / q.cup)), e = m * m * (3 - 2 * m); g += h.rect(h.lerp(X0 + k * U, p[0] + p[2] * U, e), h.lerp(SY, p[1], e), U, SH, { fill: C.pri, c: C.ink, w: 1.5 }); }
        return g;
      };
      let s = '', g = '';

      // ① 1.2÷0.4
      if (v.p1 > 0.01) {
        const X = 498, ex = off(v.po);
        g = h.span(X0, X0 + A.all * U, 50, `${d(A.all)} 公升`, { size: 26 }) + juice(A, v.po, v.cut) + h.rect(X0, SY, A.all * U, SH, { fill: C.pri, c: C.ink, op: v.cut < 0.99 ? 1 - v.cut : 0 });
        g += h.g(half(v.cut) * ex, h.span(X0, X0 + 10 * U, 102, '1 公升＝10 格', { down: 1, size: 24 }));
        for (let i = 0; i < A.n; i++) g += cup(i, A, 0, seen(i, A, v.po)) + T(CUPX(i) + U, 322, `第 ${i + 1} 杯`, 24, { op: seen(i, A, v.po) });
        g += h.g(off(v.cut), T(X, 90, '每杯 0.4 公升', 30) + T(X, 150, '可以倒幾杯？', 30));
        g += h.g(half(v.cut) * ex, cell(X - 84, 58) + T(X - 50, 82, '＝0.1 公升', 26, { anchor: 'start' }) + [0, 1, 2, 3].map(i => cell(X - 48 + i * U, 116)).join('') + T(X, 180, '一杯 0.4 公升', 26) + T(X, 214, '＝4 格', 26));
        g += h.g(half(v.po) * off(v.eq), T(X, 90, '12 格，每 4 格 1 杯', 26) + box(X - 124, 112, 248, 60, '12÷4＝3', 34, 'pri') + T(X, 216, '剛好 3 杯', 30));
        // 小數點往右移：上面是原來的，下面是移過以後的
        const dig = (x, y, t) => T(x, y, t, 38), dot = (x, y, c) => h.circ(x, y - 3, 5, { fill: c });
        const num = (y, m1, m2) => dig(h.lerp(X - 96, X - 90, m1), y, '1') + dig(X - 62, y, '2') + dot(h.lerp(X - 79, X - 45, m1), y, m1 > 0.01 ? C.no : C.ink) + dig(X - 8, y, '÷') + T(X + 46, y, '0', 38, { op: off(m2) }) + dig(X + 80, y, '4') + dot(h.lerp(X + 63, X + 97, m2), y, m2 > 0.01 ? C.no : C.ink);
        const m = c1(v.mv * 2 - 0.9), hop = x => h.path(`M${x} 150q17 -22 32 -2M${x + 22} 145L${x + 32} 148L${x + 34} 137`, { c: C.no, w: 3 });
        g += h.g(half(v.eq), num(74, 0, 0) + T(X - 62, 116, '×10', 24, { fill: C.pri, op: off(v.bad) }) + T(X - 62, 116, '沒×10', 24, { fill: C.no, op: half(v.bad) }) + T(X + 80, 116, '×10', 24, { fill: C.pri }));
        g += h.g(half(v.eq) * off(v.bad), hop(X - 79) + hop(X + 63) + num(196, m, m) + box(X - 124, 222, 248, 54, '12÷4＝3', 32, 'pri') + T(X, 316, '一起移，商不變', 28));
        g += h.g(half(v.bad), hop(X + 63) + num(196, 0, 1) + box(X - 124, 222, 248, 54, '✗ 1.2÷4＝0.3', 28, 'no') + T(X, 316, '1.2 沒有跟著移', 26, { fill: C.no }));
        g += h.g(half(v.po), box(20, 344, 312, 50, `${d(A.all)}÷${d(A.cup)}＝${A.n}（杯）`, 28, 'pri'));
        s += h.g(half(v.p1), g);
      }

      // ② 2.5÷0.6
      if (v.p2 > 0.01) {
        const total = B.all * U, X = 548;
        g = h.span(X0, X0 + total, 50, `${d(B.all)} 公升`, { size: 26, op: off(v.no) }) + juice(B, v.ck > 0 ? c1(v.po2 * 2 - 1) : v.po2, 1, off(v.no));
        g += h.g(off(v.po2) * off(v.ck), h.span(X0 + 2, X0 + 10 * U - 2, 102, '1 公升', { down: 1, size: 24 }) + h.span(X0 + 10 * U + 2, X0 + 20 * U - 2, 102, '1 公升', { down: 1, size: 24 }) + h.span(X0 + 20 * U + 2, X0 + total, 102, '0.5 公升', { down: 1, size: 24 }));
        const cu = off(v.ck);
        for (let i = 0; i < B.n; i++) g += cup(i, B, 0, cu * seen(i, B, v.po2)) + T(CUPX(i) + U, 322, `第 ${i + 1} 杯`, 24, { op: cu * seen(i, B, v.po2) });
        // 剩的那 1 格：第 5 個杯子裝不滿
        const lf = half(c1((v.po2 - 0.6) * 2.5));
        g += h.g(cu * lf, cup(B.n, B, 1) + T(CUPX(B.n) + U, 322, '剩 1 格', 24, { fill: C.no }));
        g += h.g(off(v.po2) * cu, T(546, 212, '每杯', 26) + T(546, 246, '0.6 公升', 26) + T(546, 280, '＝6 格', 26));
        g += h.g(half(v.po2) * off(v.zm) * off(v.no) * cu, box(40, 340, 560, 56, '25÷6＝4 餘 1', 32, 'pri'));
        const lx = CUPX(B.n) + U / 2, ly = FLOOR - 4 - SH / 2;
        g += h.g(half(v.zm), h.circ(lx, ly, 22, { fill: 'none', c: C.no, w: 4 }) + h.line(lx + 9, ly - 20, 534, 182, { c: C.no, w: 3 }) + h.rect(520, 118, 108, 64, { fill: C.priL, c: C.pri, w: 3 }) + T(574, 147, '1 格', 24) + T(574, 174, '0.1 公升', 24) + box(40, 340, 560, 56, '餘 1 ＝ 1 個 0.1 公升 ＝ 0.1 公升', 30, 'pri'));
        // 錯法：如果剩 1 公升（10 格）
        g += h.g(half(v.no), h.span(X0, X0 + 10 * U, 50, '如果剩 1 公升', { size: 26, c: C.no }) + Array.from({ length: 10 }, (_, i) => h.rect(X0 + i * U, SY, U, SH, { fill: i < B.cup ? C.no : C.noL, c: C.ink, w: 1.5 })).join('') + h.span(X0 + 2, X0 + B.cup * U - 2, 102, '再倒 1 杯', { down: 1, size: 24, c: C.no }) + T(456, 84, '還有 10 格', 30) + box(40, 340, 560, 56, '✗ 餘 1 不是 1 公升', 30, 'no'));
        // 驗算：25 格放回去，每 6 格一段
        g += h.g(half(v.ck), [0, 1, 2, 3].map(i => h.span(X0 + i * 6 * U + 4, X0 + (i + 1) * 6 * U - 4, 102, '0.6', { down: 1, size: 26, c: C.blue })).join('') + h.span(X0 + 24 * U, X0 + 25 * U, 102, '0.1', { down: 1, size: 26, c: C.no }) + box(40, 162, 560, 64, `0.6×4＋0.1＝${d(B.all)} ✓`, 34, 'ok') + T(320, 278, '除的時候：小數點一起移', 28) + T(320, 322, '餘數：對齊原來的小數點', 28) + box(40, 344, 560, 52, `4 杯，剩 ${d(B.r)} 公升`, 32, 'pri'));
        s += h.g(half(v.p2), g);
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
