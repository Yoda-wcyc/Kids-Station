/* anim/H.js — 🎬 H 兩步驟連除（五上單元八 8-1）：24 塊餅乾分 3 盤、每盤再分 2 人 ＝ 一次分給 3×2＝6 人；700÷25÷4、630÷9÷7 換順序。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：餅乾真的一塊塊分到盤子、分給小朋友；算式用數字牌合起來、換位置。 */
(function (G) {
  'use strict';
  const N = 24, P = 3, Q = 2, PX = [112, 320, 528], KX = i => PX[i >> 1] + (i % 2 ? 48 : -48);   // 三個盤子、六個小朋友的中心
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.91, k - 0.81) : 1 - seg(sc, k + 0.03, k + 0.13));   // 同 G.js：舊場景先淡出、新場景再淡入
  const S = {
    id: 'H', title: '兩步驟連除', icon: '🍪', H: 366, look: 2,
    key: { n: N, ds: [P, Q], each: 4, ex1: { a: 700, ds: [25, 4], r: 7 }, ex2: { a: 630, ds: [9, 7], mid: 90, r: 10 } },   // test 用暴力法對
    v0: { sc: 1, in: 0, sp: 0, hf: 0, six: 0, all: 0, eq: 0, a: 0, b: 0, sum: 0 },
    steps: [
      { t: '有 24 塊餅乾，先平分成 3 盤。每盤有幾塊？', v: { in: 1 }, ms: 1500, lin: ['in'] },
      { t: '24÷3＝8，每盤 8 塊。', v: { sp: 1 }, ms: 2400, lin: ['sp'] },
      { t: '每盤再平分給 2 個人：8÷2＝4。所以 24÷3÷2＝4。', v: { hf: 1 }, ms: 1800, lin: ['hf'] },
      { t: '換個想法：3 盤、每盤 2 人，一共 3×2＝6 人。', v: { six: 1 }, ms: 1800, lin: ['six'] },
      { t: '24 塊直接平分給 6 人，24÷6＝4。答案一樣！', v: { all: 1 }, ms: 4000, lin: ['all'] },
      { t: '連除兩個數，等於除以這兩個數的積：24÷3÷2＝24÷(3×2)。', v: { eq: 1 }, ms: 1500, lin: ['eq'] },
      { t: '700÷25÷4 怎麼算比較快？先算 25×4＝100，700÷100＝7。', v: { sc: 2, a: 1 }, ms: 3000, lin: ['sc', 'a'] },
      { t: '順序也能換：630÷9÷7，先除以 7 比較好算。630÷7＝90，90÷9＝10。', v: { sc: 3, b: 1 }, ms: 3000, lin: ['sc', 'b'] },
      { t: '連除可以先把除數乘起來，也可以換順序。挑好算的先算！', v: { sum: 1 }, ms: 1000 }
    ],
    draw(v, h) {
      const C = h.C;
      const tile = (x, y, w, t, bg, c, op) => h.g(op, h.rect(x - w / 2, y - 38, w, 76, { fill: bg, c, w: 4, rx: 16 }) + h.text(x, y + 18, t, { size: 50, fill: c }));
      const cookie = (x, y) => h.circ(x, y, 16, { fill: C.pri, c: C.ink, w: 3 }) + h.circ(x - 6, y - 4, 2.6) + h.circ(x + 5, y - 6, 2.6) + h.circ(x + 1, y + 6, 2.6);
      // 桌子和小盤餅乾從頭留到尾；換成算牌子時桌面往下讓位
      const two = seg(v.sc, 1.03, 1.25), dish = (x, op) => h.g(op, h.path('M-60 0A60 38 0 1 0 60 0A60 38 0 1 0 -60 0Z', { fill: C.paper, c: C.ink, w: 4 }) + [-18, 18].map(a => cookie(a, -15) + cookie(a, 17)).join(''), `translate(${x} 306)`);
      let s = h.band(h.lerp(168, 246, two), C.blueL) + dish(64, two * (1 - 3 * v.sum)) + dish(576, two * (1 - 3 * v.sum));
      // ── 場景 1：24 塊餅乾 → 3 盤 → 每盤 2 人；再收回來直接發給 6 人
      const head = (t, op, fill) => h.text(320, 46, t, { size: 42, fill, op });
      let a = '';
      a += head('24 塊餅乾', seg(v.in, 0, 0.2) * (1 - seg(v.sp, 0, 0.2))) + head('24÷3＝8', seg(v.sp, 0.8, 1) * (1 - seg(v.hf, 0, 0.2))) + head('24÷3÷2＝4', seg(v.hf, 0.75, 1) * (1 - seg(v.six, 0, 0.2)));
      a += head('3×2＝6 人', seg(v.six, 0.75, 1) * (1 - seg(v.all, 0, 0.12)), C.blue) + head('24÷(3×2)＝24÷6＝4', seg(v.all, 0.85, 1) * (1 - seg(v.eq, 0, 0.3)), C.blue) + head('24÷3÷2＝24÷(3×2)', seg(v.eq, 0.4, 0.8));
      const plate = 1 - seg(v.all, 0, 0.15) + seg(v.eq, 0.2, 0.7);
      PX.forEach((x, p) => {
        const e = h.back(seg(v.in, 0.55 + p * 0.1, 0.8 + p * 0.1));
        a += h.g(plate * Math.min(1, e), h.path('M-98 0A98 60 0 1 0 98 0A98 60 0 1 0 -98 0Z', { fill: C.paper, c: C.ink, w: 4 }) + h.path('M-84 0A84 49 0 1 0 84 0A84 49 0 1 0 -84 0Z', { c: C.mute, w: 2 }), `translate(${x} 204) scale(${e.toFixed(3)})`);
        a += h.line(x, 150, x, 258, { c: C.blue, w: 4, dash: '9 8', op: seg(v.hf, 0, 0.3) * plate });
        a += h.g(1 - seg(v.hf, 0, 0.2), h.pop(x, 318, seg(v.sp, 0.7 + p * 0.08, 0.84 + p * 0.08), h.text(0, 0, '8 塊', { size: 40 })));
      });
      for (let i = 0; i < 6; i++) {
        a += h.g(1, h.man(0, 0, 1.55, C.blue), `translate(${KX(i)} ${292 + 60 * (1 - seg(v.hf, 0.2, 0.5))})`).replace('<g', `<g opacity="${seg(v.hf, 0.2, 0.5).toFixed(2)}"`);
        const four = h.text(0, 0, '4 塊', { size: 32 });
        a += h.g(1 - seg(v.six, 0, 0.2), h.pop(KX(i), 352, seg(v.hf, 0.6 + i * 0.05, 0.75 + i * 0.05), four));
        a += h.g(1 - seg(v.all, 0, 0.15), h.pop(KX(i), 352, seg(v.six, 0.2 + i * 0.09, 0.35 + i * 0.09), h.text(0, 0, i + 1, { size: 36, fill: C.blue })));
        a += h.pop(KX(i), 352, seg(v.all, 0.72 + i * 0.03, 0.85 + i * 0.03), four);
      }
      for (let k = 0; k < N; k++) {
        const row = [78 + (k % 12) * 44, 80 + Math.floor(k / 12) * 38];   // 還沒分：排成兩排
        const p = k % 3, j = Math.floor(k / 3), q = j % 2, m = j >> 1, on = [PX[p] + (q ? 48 : -48) * (0.79 + 0.21 * seg(v.hf, 0, 0.35)) + (m % 2 ? 18 : -18), 186 + (m >> 1) * 37];   // 輪流放：第 k 塊到第 p 盤
        const i = k % 6, n = Math.floor(k / 6), to = [KX(i) + (n % 2 ? 18 : -18), 186 + (n >> 1) * 37];   // 直接輪流發給 6 人
        const t = seg(v.sp, k * 0.028, k * 0.028 + 0.12), back = seg(v.all, 0.06, 0.3), t2 = seg(v.all, 0.36 + k * 0.012, 0.46 + k * 0.012);
        const c = h.mix(h.mix(h.mix(row, on, t), row, back), to, t2);
        a += h.pop(c[0], c[1], seg(v.in, k * 0.018, k * 0.018 + 0.12), cookie(0, 0));
      }
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：25 和 4 先乘成 100
      const dn = seg(v.a, 0.48, 0.64), sign = (x, y, t, op) => h.text(x, y + 17, t, { size: 48, op });
      let b = tile(150, 60, 140, '700', C.paper, C.ink) + sign(250, 60, '÷') + sign(410, 60, '÷');
      b += tile(330, 60, 100, '25', C.blueL, C.blue, 1 - 0.4 * dn) + tile(480, 60, 80, '4', C.blueL, C.blue, 1 - 0.4 * dn);   // 原位留影子
      b += h.g(dn > 0 ? 1 : 0, tile(h.lerp(330, 160, dn), h.lerp(60, 178, dn), 100, '25', C.blueL, C.blue) + tile(h.lerp(480, 310, dn), h.lerp(60, 178, dn), 80, '4', C.blueL, C.blue));
      b += sign(240, 178, '×', seg(v.a, 0.62, 0.68)) + sign(388, 178, '＝', seg(v.a, 0.66, 0.72)) + h.pop(498, 178, seg(v.a, 0.7, 0.82), tile(0, 0, 140, '100', C.okL, C.ok));
      b += h.pop(320, 320, seg(v.a, 0.86, 1), h.text(0, 0, '＝700÷100＝7', { size: 46 }));
      s += h.g(scOp(v.sc, 2), b);

      // ── 場景 3：÷9 和 ÷7 換位置
      const w = seg(v.b, 0.46, 0.64), arc = 40 * Math.sin(Math.PI * w);
      let c = h.text(320, 42, '630÷9÷7', { size: 40 }) + sign(52, 132, '＝', seg(v.b, 0.62, 0.7)) + tile(150, 132, 140, '630', C.paper, C.ink) + tile(h.lerp(310, 480, w), 132 + arc, 130, '÷9', C.purL, C.pur) + tile(h.lerp(480, 310, w), 132 - arc, 130, '÷7', C.blueL, C.blue);
      c += h.pop(170, 226, seg(v.b, 0.68, 0.8), h.text(0, 0, '630÷7＝90', { size: 42, fill: C.blue })) + h.pop(478, 226, seg(v.b, 0.86, 1), h.text(0, 0, '90÷9＝10', { size: 42, fill: C.pur }));
      c += h.pop(320, 306, v.sum, h.rect(-290, -42, 580, 84, { fill: C.priL, c: C.pri, w: 4, rx: 18 }) + h.text(0, 14, 'a÷b÷c＝a÷(b×c)＝a÷c÷b', { size: 36 }) + cookie(-262, -40) + cookie(262, -40));
      return s + h.g(scOp(v.sc, 3), c);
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
