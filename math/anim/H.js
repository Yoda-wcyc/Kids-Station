/* anim/H.js — 🎬 H 兩步驟連除（五上單元八 8-1）：24 塊餅乾分 3 盤、每盤再分 2 人 ＝ 一次分給 3×2＝6 人；700÷25÷4、630÷9÷7 換順序。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const N = 24, P = 3, Q = 2, PX = [40, 235, 430];   // 三個盤子的左緣（寬 170、中間一條虛線分兩半）
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.75, k - 0.55) : 1 - seg(sc, k + 0.1, k + 0.25));   // 同 G.js：舊場景先淡出、新場景再淡入
  const S = {
    id: 'H', title: '兩步驟連除', icon: '🍪', H: 325,
    key: { n: N, ds: [P, Q], each: 4, ex1: { a: 700, ds: [25, 4], r: 7 }, ex2: { a: 630, ds: [9, 7], mid: 90, r: 10 } },   // test 用暴力法對
    v0: { sc: 1, in: 0, sp: 0, hf: 0, six: 0, all: 0, eq: 0, a: 0, b: 0, sum: 0 },
    steps: [
      { t: '有 24 塊餅乾，先平分成 3 盤。每盤有幾塊？', v: { in: 1 }, ms: 700 },
      { t: '24÷3＝8，每盤 8 塊。', v: { sp: 1 }, ms: 1400 },
      { t: '每盤再平分給 2 個人：8÷2＝4。所以 24÷3÷2＝4。', v: { hf: 1 } },
      { t: '換個想法：3 盤、每盤 2 人，一共 3×2＝6 人。', v: { six: 1 } },
      { t: '24 塊直接平分給 6 人，24÷6＝4。答案一樣！', v: { all: 1 } },
      { t: '連除兩個數，等於除以這兩個數的積：24÷3÷2＝24÷(3×2)。', v: { eq: 1 } },
      { t: '700÷25÷4 怎麼算比較快？先算 25×4＝100，700÷100＝7。', v: { sc: 2, a: 1 }, ms: 3000, lin: ['sc', 'a'] },
      { t: '順序也能換：630÷9÷7，先除以 7 比較好算。630÷7＝90，90÷9＝10。', v: { sc: 3, b: 1 }, ms: 3000, lin: ['sc', 'b'] },
      { t: '連除可以先把除數乘起來，也可以換順序。挑好算的先算！', v: { sum: 1 } }
    ],
    draw(v, h) {
      const C = h.C, half = x => h.clamp01(x * 2 - 1);   // 換場、換字：舊的在前半段淡掉，新的後半段才出現（字不會疊在一起）
      let s = '';
      // ── 場景 1：24 塊餅乾 → 3 盤 → 每盤分 2 人（6 人）
      let a = h.text(320, 45, '24 塊餅乾', { size: 26, op: v.in * half(1 - v.eq) }) + h.text(320, 45, '連除兩個數＝除以兩數的積', { size: 26, fill: C.pri, op: half(v.eq) });
      PX.forEach((x0, p) => {
        a += h.rect(x0, 78, 170, 124, { fill: C.priL, c: C.pri, rx: 14, op: v.sp });
        a += h.line(x0 + 85, 88, x0 + 85, 192, { c: C.pri, w: 2.5, dash: '6 5', op: v.hf });
        a += h.text(x0 + 85, 234, '8 塊', { size: 22, fill: C.pri, op: v.sp * (1 - v.six) });
        [0, 1].forEach(q => { const cx = x0 + 42 + q * 85; a += h.g(v.six, h.circ(cx, 227, 16, { fill: C.paper, c: C.blue, w: 2.5 }) + h.text(cx, 235, p * Q + q + 1, { size: 22, fill: C.blue })); });
      });
      const sp = E(v.sp);
      for (let k = 0; k < N; k++) {
        const p = Math.floor(k / 8), j = k % 8, q = Math.floor(j / 4), m = j % 4;
        const x = h.lerp(245 + (k % 6) * 30, PX[p] + q * 85 + 27 + (m % 2) * 30, sp), y = h.lerp(95 + Math.floor(k / 6) * 30, 120 + Math.floor(m / 2) * 40, sp);
        a += h.circ(x, y, 11, { fill: '#c98a4b', op: v.in }) + h.circ(x, y, 11, { fill: q ? C.pur : C.blue, op: v.in * v.hf });
      }
      a += h.text(320, 278, '24÷3÷2＝8÷2＝4', { size: 28, op: v.hf });
      a += h.text(320, 314, '24÷(3×2)＝24÷6＝4', { size: 28, fill: C.blue, op: v.all });
      a += h.rect(150, 250, 340, 74, { c: C.pri, w: 3, rx: 12, dash: '8 5', op: v.eq });
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：700÷25÷4＝700÷(25×4)
      const b = h.text(320, 70, '700÷25÷4', { size: 36, op: seg(v.a, 0.1, 0.25) }) +
        h.text(320, 140, '＝700÷(25×4)', { size: 36, fill: C.pri, op: seg(v.a, 0.3, 0.5) }) +
        h.text(320, 205, '25×4＝100，整百好除！', { size: 22, fill: C.blue, op: seg(v.a, 0.5, 0.65) }) +
        h.text(320, 272, '＝700÷100＝7', { size: 36, op: seg(v.a, 0.7, 0.9) });
      s += h.g(scOp(v.sc, 2), b);

      // ── 場景 3：630÷9÷7＝630÷7÷9（換順序）
      const c = h.text(320, 62, '630÷9÷7', { size: 36, op: seg(v.b, 0.1, 0.25) }) +
        h.text(320, 125, '＝630÷7÷9', { size: 36, fill: C.pri, op: seg(v.b, 0.3, 0.5) }) +
        h.text(320, 180, '÷9 和 ÷7 換位置，先算 630÷7＝90', { size: 22, fill: C.blue, op: seg(v.b, 0.5, 0.65) }) +
        h.text(320, 238, '＝90÷9＝10', { size: 36, op: seg(v.b, 0.7, 0.9) }) +
        h.g(v.sum, h.rect(80, 268, 480, 48, { fill: C.priL, c: C.pri, rx: 12 }) + h.text(320, 301, 'a÷b÷c＝a÷(b×c)＝a÷c÷b', { size: 26, fill: C.pri }));
      s += h.g(scOp(v.sc, 3), c);
      return s;
    },
    prac: [
      { q: '600÷25÷4＝？想一想，先算哪一步比較快？', calc: { f: 'divs', a: 600, ds: [25, 4] }, fields: [{}], ans: [6],
        why: '連除兩個數＝除以兩數的積：25×4＝100，600÷100＝6。' },
      { q: '有 96 顆彈珠，平分成 4 袋，每袋再平分給 3 個人。每人分到幾顆？', calc: { f: 'divs', a: 96, ds: [4, 3] }, fields: [{ suf: '顆' }], ans: [8],
        why: '96÷4÷3：先 96÷4＝24，再 24÷3＝8。也可以一次分給 4×3＝12 人，96÷12＝8。' },
      { q: '下面哪一個算式，答案和 720÷8÷9 一樣？', calc: { f: 'same', e: '720÷8÷9' }, opts: ['720÷(8×9)', '720÷(8÷9)', '720÷8×9'], ans: 0,
        why: '連除兩個數＝除以兩數的積：720÷8÷9＝720÷(8×9)＝720÷72＝10。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.H = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
