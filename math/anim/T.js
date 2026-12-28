/* anim/T.js — 🎬 T 百分率：一百格裡占幾格（五下單元八）：25 人裡 15 人 → 每人切 4 小格變 100 格，占 60 格＝60%；500 元打八折是付 80%（400 元），不是減 80%。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：左邊永遠是同一面格子牆（25 人 → 切成 100 格 → 換成 500 元的 100 格），右邊是獅子（動物園）和玩具車。 */
(function (G) {
  'use strict';
  const ALL = 25, PART = 15, PRICE = 500, PAY = 80;   // PAY：打八折付 80%
  const X0 = 24, Y0 = 20, CELL = 60, R = 492;         // 5×5 大格，一大格切成 2×2 小格；R＝右邊大字的中心
  const S = {
    id: 'T', title: '百分率：一百格裡占幾格', icon: '💯', H: 340, look: 2,
    key: { all: ALL, part: PART, split: 100 / ALL, pct: PART / ALL * 100, price: PRICE, pay: PAY, sale: PRICE * PAY / 100 },   // test 重算
    v0: { in: 0, rt: 0, rv: 0, sp: 0, pc: 0, cal: 0, shop: 0, s2: 0, s3: 0, end: 0 },
    steps: [
      { t: '全班 25 人投票，有 15 人選動物園。選動物園的人占全班多少？', v: { in: 1 }, ms: 2600, lin: ['in'] },
      { t: '比率＝部分量÷全部量。部分量是 15 人，全部量是 25 人，15÷25＝0.6。', v: { rt: 1 }, ms: 2800, lin: ['rt'] },
      { t: '小心別除反！部分不會比全部多，比率不會超過 1；25÷15 比 1 大，一看就知道反了。', v: { rv: 1 }, ms: 2200, lin: ['rv'] },
      { t: '百分率是把全部當作 100 格。把每 1 人切成 4 小格，25×4＝100 格。', v: { sp: 1 }, ms: 3000, lin: ['sp'] },
      { t: '選動物園的有 15×4＝60 格。100 格裡占 60 格，就是 60%。', v: { pc: 1 }, ms: 2600, lin: ['pc'] },
      { t: '用算的更快：15÷25＝0.6，0.6×100＝60，所以是 60%。', v: { cal: 1 }, ms: 2400, lin: ['cal'] },
      { t: '換一題：500 元的玩具打八折。打八折是付原價的 80%，不是減 80%！', v: { shop: 1 }, ms: 3000, lin: ['shop'] },
      { t: '500 元分成 100 格，1 格是 5 元。付 80 格，500×0.8＝400 元。', v: { s2: 1 }, ms: 3000, lin: ['s2'] },
      { t: '沒付的 20 格是便宜的 100 元。如果減 80%，只要付 100 元，那是打二折！', v: { s3: 1 }, ms: 3400, lin: ['s3'] },
      { t: '記住：部分量÷全部量是比率，換成 100 格裡占幾格，就是百分率。', v: { end: 1 }, ms: 3000, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), ez = (p, a, b) => { const t = at(p, a, b); return t * t * (3 - 2 * t); }, out = p => 1 - at(p, 0, 0.05);
      const say = (y, p, s, z, fill, x) => h.pop(x || R, y, p, h.text(0, 0, s, { size: z, fill }));
      const chip = (x, y, p, s, fill, c, w) => h.pop(x, y, p, h.rect(-w / 2, -28, w, 56, { fill, c, w: 4, rx: 12 }) + h.text(0, 13, s, { size: 36 }));
      const ring = (r, n, c, op) => h.rect(X0, Y0 + r * CELL / 2, 5 * CELL, n * CELL / 2, { c, w: 9, rx: 6, op });   // 框住第 r 小排起的 n 小排
      let s = h.band(-60, C.purL), g = h.rect(X0 - 6, Y0 - 6, 5 * CELL + 12, 5 * CELL + 12, { fill: C.paper, c: C.ink, w: 5, rx: 10 });

      // 格子牆：先是一人一格，再一格一格切成 2×2；換題時由上往下一小格一小格換色
      const sh = v.shop * (1 - ez(v.end, 0.05, 0.5)), swap = sh >= 1 ? 100 : at(sh, 0.1, 0.55) * 100;
      const col = q => q < swap ? (q < PAY ? C.ok : C.blueL) : q < PART * 4 ? C.pri : C.blueL;
      if (v.sp <= 0) for (let i = 0; i < ALL; i++) {
        const x = X0 + (i % 5) * CELL, y = Y0 + Math.floor(i / 5) * CELL, yes = i < PART && v.in > 0.5 + i * 0.015, p = at(v.in * 40, i, i + 3);
        g += h.rect(x + 2, y + 2, 56, 56, { fill: yes ? C.pri : C.blueL }) + h.pop(x + 30, y + 30, p, h.man(0, 0, 1.4, yes ? C.paper : C.blue));
      }
      else for (let i = 0; i < ALL; i++) {
        const t = ez(v.sp, i * 0.02, i * 0.02 + 0.2), p = h.lerp(28, 30, t), w = h.lerp(28, 26, t), x = X0 + (i % 5) * CELL + 2, y = Y0 + Math.floor(i / 5) * CELL + 2;
        for (let k = 0; k < 4; k++) { const c = k % 2, r = k >> 1; g += h.rect(x + c * p, y + r * p, w, w, { fill: col((Math.floor(i / 5) * 2 + r) * 10 + (i % 5) * 2 + c) }); }
        g += h.man(x + 28, y + 28, 1.4 * (1 - t), i < PART ? C.paper : C.blue, 1 - t);
      }
      s += g;
      // 框：部分 → 全部；60 格由上往下圈；要付的 80 格；便宜的 20 格
      s += ring(0, 6, C.ink, at(v.rt, 0.07, 0.13) * (1 - at(v.rt, 0.3, 0.36))) + ring(0, 10, C.ink, at(v.rt, 0.36, 0.42) * (1 - at(v.rt, 0.66, 0.74)));
      s += ring(0, 10, C.ink, at(v.sp, 0.74, 0.8) * out(v.pc)) + (v.pc > 0 ? ring(0, 6 * ez(v.pc, 0, 0.35), C.ink, out(v.shop)) : '');
      s += (v.s2 > 0 ? ring(0, 8 * ez(v.s2, 0.36, 0.6), C.ink, at(v.s2, 0.36, 0.4) * out(v.s3)) : '') + ring(8, 2, C.ink, at(v.s3, 0.06, 0.12) * out(v.end)) + (v.end > 0.5 ? ring(0, 6 * ez(v.end, 0.5, 0.72), C.ink, 1) : '');

      // 獅子＝動物園
      let mane = ''; for (let i = 0; i < 10; i++) mane += h.circ(34 * Math.cos(i * Math.PI / 5), 34 * Math.sin(i * Math.PI / 5), 13, { fill: C.pri, c: C.ink, w: 3 });
      const lion = mane + h.circ(0, 0, 35, { fill: C.pri }) + h.circ(0, 2, 28, { fill: C.priL, c: C.ink, w: 3 }) + h.circ(-10, -4, 3.5) + h.circ(10, -4, 3.5) + h.path('M-5 6H5L0 12Z', { fill: C.ink, c: C.ink }) + h.path('M0 12Q-4 20 -11 16M0 12Q4 20 11 16', { c: C.ink, w: 3 });
      s += h.g(out(v.rt), h.pop(R, 74, at(v.in, 0.42, 0.6), lion) + say(176, at(v.in, 0.02, 0.15), '全班 25 人', 38) + say(228, at(v.in, 0.66, 0.78), '動物園 15 人', 38, C.pri) + say(292, at(v.in, 0.84, 1), '占多少？', 44));

      // 部分÷全部；除反＝上下兩塊真的對調
      const f = ez(v.rv, 0.02, 0.35), mid = Math.sin(Math.PI * f), side = (y, d, g) => h.g(1, g, `translate(${(R + 72 * d * mid).toFixed(1)} ${y.toFixed(1)}) scale(${(1 - 0.24 * Math.min(1, mid * 1.3)).toFixed(3)})`), bad = at(v.rv, 0.4, 0.55);
      s += h.g(out(v.sp), side(66 + 116 * f, -1, chip(0, 0, at(v.rt, 0.07, 0.2), '部分 15', C.priL, C.pri, 180)) + side(182 - 116 * f, 1, chip(0, 0, at(v.rt, 0.34, 0.48), '全部 25', C.blueL, C.blue, 180)) + h.g(Math.abs(2 * f - 1), say(139, at(v.rt, 0.2, 0.32), '÷', 44)) +
        h.g(out(v.rv), say(262, at(v.rt, 0.62, 0.8), '＝0.6', 52)) + say(262, bad, '25÷15 ✗', 44, C.no) + say(312, at(v.rv, 0.65, 0.85), '比 1 大，反了', 38, C.no));

      // 1 人切 4 小格 → 100 格；60 格＝60%
      const one = t => { let q = ''; for (let k = 0; k < 4; k++) q += h.rect((k % 2 ? 1 : -1) * (19 + 3 * t) - 19, (k > 1 ? 1 : -1) * (19 + 3 * t) - 19, 38, 38, { fill: C.pri, c: C.ink, w: 3 }); return q + h.man(0, 2, 1.8 * (1 - t), C.paper, 1 - t); };
      s += h.g(out(v.pc), h.pop(R, 76, at(v.sp, 0.06, 0.15), one(ez(v.sp, 0.17, 0.34))) + say(176, at(v.sp, 0.3, 0.45), '1 人切 4 格', 38) + say(248, at(v.sp, 0.74, 0.92), '25×4＝100', 46));
      s += h.g(out(v.cal), say(120, at(v.pc, 0.3, 0.45), '15×4＝60', 46, C.pri) + say(170, at(v.pc, 0.5, 0.62), '100 格占 60 格', 36) + say(258, at(v.pc, 0.72, 0.95), '60%', 76, C.pri));
      // 用算的
      s += h.g(out(v.shop), say(78, at(v.cal, 0.07, 0.2), '15÷25＝0.6', 44) + h.arrow([R, 96], [R, 96 + 40 * at(v.cal, 0.24, 0.36)], { w: 6, s: 16, op: at(v.cal, 0.24, 0.28) }) + say(180, at(v.cal, 0.36, 0.54), '0.6×100＝60', 40) + say(272, at(v.cal, 0.72, 0.95), '60%', 76, C.pri));

      // 玩具車和價錢牌
      const car = h.path('M-52 10V-8Q-52 -14 -44 -14H-32L-20 -36H18L32 -14H44Q54 -14 54 -4V10Z', { fill: C.pur, c: C.ink, w: 4 }) + h.path('M-22 -14L-14 -28H-3V-14ZM5 -14V-28H13L21 -14Z', { fill: C.paper, c: C.ink, w: 2.5 }) + [-28, 30].map(x => h.circ(x, 11, 12, { fill: C.ink }) + h.circ(x, 11, 5, { fill: C.paper })).join('');
      s += h.g(out(v.s3), h.pop(R - 74, 62, at(v.shop, 0.06, 0.18), car) + chip(R + 66, 50, at(v.shop, 0.16, 0.28), '500 元', C.paper, C.ink, 130));
      s += h.g(out(v.s2), say(144, at(v.shop, 0.34, 0.46), '打八折', 48) + say(214, at(v.shop, 0.56, 0.7), '付 80% ✓', 46, C.ok) + say(278, at(v.shop, 0.8, 0.96), '減 80% ✗', 42, C.no));
      // 拿一格出來看：5 元
      const t = ez(v.s2, 0.04, 0.2), cz = h.lerp(28, 48, t);
      if (v.s2 > 0) s += h.g(at(v.s2, 0, 0.04) * out(v.s3), h.rect(h.lerp(X0 + 271, R - 102, t), h.lerp(Y0 + 91, 112, t), cz, cz, { fill: C.ok, c: C.ink, w: 4, rx: 4 }) + say(150, at(v.s2, 0.2, 0.32), '＝5 元', 44, C.ink, R + 24));
      s += h.g(out(v.s3), say(222, at(v.s2, 0.42, 0.58), '付 80 格', 44, C.ok) + say(294, at(v.s2, 0.72, 0.92), '500×0.8＝400', 37, C.ok));

      // 付 80% 和 減 80% 兩條一樣長的 500 元
      const bar = (y, k, c, p, q, title, a, b) => h.pop(R, y, at(p, q, q + 0.1), h.text(0, 0, title, { size: 38 })) + h.g(at(p, q + 0.05, q + 0.12), h.rect(R - 134, y + 14, 268, 40, { fill: C.blueL }) + h.rect(R - 134, y + 14, 268 * k * ez(p, q + 0.08, q + 0.24), 40, { fill: c }) + h.rect(R - 134, y + 14, 268, 40, { c: C.ink, w: 4, rx: 4 })) +
        h.pop(R - 84, y + 90, at(p, q + 0.22, q + 0.3), h.text(0, 0, a, { size: 33, fill: c })) + h.pop(R + 64, y + 90, at(p, q + 0.28, q + 0.36), h.text(0, 0, b, { size: 33 }));
      s += h.g(out(v.end), bar(44, 0.8, C.ok, v.s3, 0.07, '打八折', '付 400', '便宜 100') + bar(190, 0.2, C.no, v.s3, 0.46, '減 80%', '付 100', '便宜 400') + say(326, at(v.s3, 0.86, 1), '那是打二折！', 38, C.no));

      // 最後：格子牆變回全班，比率 → 百分率
      s += say(52, at(v.end, 0.08, 0.22), '部分÷全部', 42) + chip(R, 104, at(v.end, 0.24, 0.38), '比率 0.6', C.paper, C.ink, 210) + h.arrow([R - 86, 142], [R - 86, 142 + 72 * at(v.end, 0.44, 0.56)], { w: 7, s: 18, op: at(v.end, 0.44, 0.48) }) + say(190, at(v.end, 0.5, 0.64), '看 100 格', 38, C.ink, R + 22) + chip(R, 250, at(v.end, 0.74, 0.92), '百分率 60%', C.priL, C.pri, 240);
      return s;
    },
    prac: [
      { q: '數學小考有 40 題，小安答對 34 題。答對率是幾 %？', calc: { f: 'pct', part: 34, all: 40 }, fields: [{ suf: '%' }], ans: [85],
        why: '部分量÷全部量＝34÷40＝0.85，就是 85%。寫 34 是忘了全部只有 40 題，不是 100 題；用 40÷34 是除反了，會比 1 大；寫 15 是答錯的百分率。' },
      { q: '一件外套原價 800 元，打七折出售。要付幾元？', calc: { f: 'sale', price: 800, pay: 70 }, opts: ['240 元', '730 元', '560 元', '793 元'], ans: 2,
        why: '打七折是付原價的 70%：800×0.7＝560（元）。240 元是便宜的錢；730 元是減 70 元，793 元是減 7 元，都不是打七折。' },
      { q: '花圃裡有 20 朵花，其中 8 朵是黃色的。黃色的花占全部的百分之幾？', calc: { f: 'pct', part: 8, all: 20 }, opts: ['40%', '8%', '60%', '250%'], ans: 0,
        why: '部分量÷全部量＝8÷20＝0.4，就是 40%。8% 是忘了全部只有 20 朵，不是 100 朵；60% 是算成「不是黃色」的花；250% 是除反了，部分不會比全部多。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.T = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
