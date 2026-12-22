/* anim/T.js — 🎬 T 百分率：一百格裡占幾格（五下單元八）：25 人裡 15 人 → 每人切 4 小格變 100 格，占 60 格＝60%；500 元打八折是付 80%（400 元），不是減 80%。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const ALL = 25, PART = 15, PRICE = 500, PAY = 80;   // PAY：打八折付 80%
  const X0 = 36, Y0 = 34, CELL = 60;                  // 5×5 大格，一大格切成 2×2 小格
  const S = {
    id: 'T', title: '百分率：一百格裡占幾格', icon: '💯', H: 404,
    key: { all: ALL, part: PART, split: 100 / ALL, pct: PART / ALL * 100, price: PRICE, pay: PAY, sale: PRICE * PAY / 100 },   // test 重算
    v0: { in: 0, pp: 1, sp: 0, on: PART * 4, shop: 0, ask: 0, rt: 0, rv: 0, hd: 0, pc: 0, cal: 0, s1: 0, s2: 0, s3: 0, end: 0 },
    steps: [
      { t: '全班 25 人投票，有 15 人選動物園。選動物園的人占全班多少？', v: { in: 1, ask: 1 } },
      { t: '比率＝部分量÷全部量。部分量是 15 人，全部量是 25 人，15÷25＝0.6。', v: { ask: 0, rt: 1 } },
      { t: '小心別除反！部分不會比全部多，比率不會超過 1；25÷15 比 1 大，一看就知道反了。', v: { rv: 1 } },
      { t: '百分率是把全部當作 100 格。把每 1 人切成 4 小格，25×4＝100 格。', v: { rt: 0, rv: 0, pp: 0, sp: 1, hd: 1 }, ms: 2000 },
      { t: '選動物園的有 15×4＝60 格。100 格裡占 60 格，就是 60%。', v: { pc: 1 } },
      { t: '用算的更快：15÷25＝0.6，0.6×100＝60，所以是 60%。', v: { hd: 0, pc: 0, cal: 1 } },
      { t: '換一題：500 元的玩具打八折。打八折是付原價的 80%，不是減 80%！', v: { cal: 0, shop: 1, on: PAY, s1: 1 }, ms: 1600 },
      { t: '500 元分成 100 格，1 格是 5 元。付 80 格，500×0.8＝400 元。', v: { s1: 0, s2: 1 } },
      { t: '沒付的 20 格是便宜的 100 元。如果減 80%，只要付 100 元，那是打二折！', v: { s2: 0, s3: 1 } },
      { t: '記住：部分量÷全部量是比率，換成 100 格裡占幾格，就是百分率。', v: { s3: 0, shop: 0, on: PART * 4, end: 1 }, ms: 1600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const shop = v.shop > 0.5, ON = shop ? C.ok : C.pri, n = Math.round(v.on), R = 500;   // R：右邊文字的中心
      const box = (y, s, fill, c, size) => h.rect(R - 128, y, 256, 48, { fill, c, rx: 10 }) + T(R, y + 34, s, size || 26);
      let s = '', g = '';

      // 左邊的格子：sp＝0 時是 25 大格（一人一格），sp＝1 時每大格分開成 2×2
      if (v.sp < 0.01) for (let i = 0; i < ALL; i++) g += h.rect(X0 + (i % 5) * CELL + 2, Y0 + Math.floor(i / 5) * CELL + 2, CELL - 4, CELL - 4, { fill: i < PART ? ON : C.blueL });
      else {
        const p = h.lerp(28, 30, v.sp), w = h.lerp(28, 26, v.sp);
        for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) g += h.rect(X0 + Math.floor(c / 2) * CELL + 2 + (c % 2) * p, Y0 + Math.floor(r / 2) * CELL + 2 + (r % 2) * p, w, w, { fill: r * 10 + c < n ? ON : C.blueL });
      }
      let men = '';
      if (v.pp > 0.01) for (let i = 0; i < ALL; i++) { const x = X0 + (i % 5 + 0.5) * CELL, y = Y0 + (Math.floor(i / 5) + 0.5) * CELL, f = i < PART ? C.paper : C.blue; men += h.circ(x, y - 9, 8, { fill: f }) + h.path(`M${x - 14} ${y + 18}a14 14 0 0 1 28 0Z`, { fill: f }); }
      s += h.g(v.in, g + h.g(v.pp, men) + h.rect(X0 - 4, Y0 - 4, CELL * 5 + 8, CELL * 5 + 8, { c: C.ink, w: 3, rx: 6 }));
      // 格子下面的圖例
      const key = (x, c, t, o) => h.g(o, h.rect(x, 354, 24, 24, { fill: c, c: C.ink, w: 1.5 }) + T(x + 32, 375, t, 23, { anchor: 'start' }));
      const kA = v.in * c1(1 - v.shop * 2), kB = half(v.shop);
      s += key(40, C.pri, '選動物園', kA) + key(208, C.blueL, '選別的', kA) + key(40, C.ok, '要付的錢', kB) + key(208, C.blueL, '便宜的', kB);

      // 右邊
      s += h.g(half(v.ask), T(R, 130, '全班 25 人', 28) + T(R, 176, '選動物園 15 人', 28) + T(R, 248, '占多少？', 34));
      s += h.g(half(v.rt), T(R, 64, '部分量÷全部量', 26) + box(84, '15÷25＝0.6', C.priL, C.pri, 30) + T(R, 164, '比率是 0.6'));
      s += h.g(half(v.rv), h.rect(R - 128, 208, 256, 100, { fill: C.noL, c: C.no, rx: 10 }) + T(R, 247, '✗ 25÷15', 28, { fill: C.no }) + T(R, 288, '比 1 大，除反了'));
      s += h.g(half(v.hd), T(R, 74, '1 人切成 4 小格') + box(94, '25×4＝100 格', C.blueL, C.blue, 28));
      s += h.g(half(v.pc), T(R, 200, '選動物園的') + box(218, '15×4＝60 格', C.priL, C.pri, 28) + T(R, 330, '60%', 48));
      s += h.g(half(v.cal), box(60, '15÷25＝0.6', C.priL, C.pri, 28) + T(R, 146, '乘 100 換成百分率') + box(166, '0.6×100＝60', C.priL, C.pri, 28) + T(R, 284, '60%', 48));
      s += h.g(half(v.s1), T(R, 84, '原價 500 元', 28) + T(R, 142, '打八折', 34) + box(166, '付原價的 80%', C.okL, C.ok, 28) + T(R, 258, '不是減 80%！', 26, { fill: C.no }));
      s += h.g(half(v.s2), T(R, 74, '500÷100＝5') + T(R, 108, '1 格是 5 元') + T(R, 178, '付 80 格') + box(196, '500×0.8＝400', C.okL, C.ok, 28) + T(R, 292, '要付 400 元', 32));
      const strip = (y, k, t, a, b, c) => T(R - 128, y, t, 25, { anchor: 'start' }) + h.rect(R - 128, y + 14, 256, 34, { fill: C.blueL }) + h.rect(R - 128, y + 14, 256 * k / 100, 34, { fill: c }) + h.rect(R - 128, y + 14, 256, 34, { c: C.ink }) + T(R - 128, y + 78, a, 24, { anchor: 'start' }) + T(R + 128, y + 78, b, 24, { anchor: 'end' });
      s += h.g(half(v.s3), strip(62, 80, '打八折：付 80%', '付 400', '便宜 100', C.ok) + strip(206, 20, '減 80%：付 20%', '付 100', '便宜 400', C.no) + T(R, 330, '減 80%＝打二折', 26, { fill: C.no }));
      s += h.g(half(v.end), T(R, 66, '比率') + box(80, '部分量÷全部量', C.priL, C.pri) + T(R, 168, '百分率') + box(182, '100 格裡占幾格', C.priL, C.pri) + T(R, 270, '打八折') + box(284, '付原價的 80%', C.okL, C.ok));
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
