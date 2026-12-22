/* anim/AL.js — 🎬 AL 雞兔問題：先假設全部是雞（六下單元五）：8 隻、22 隻腳。全部當成雞只有 16 隻腳，一隻一隻換成兔，每換 1 隻多 2 隻腳 → 3 兔 5 雞；先假設全是兔，答案一樣。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const N = 8, FEET = 22, HEN = 2, RAB = 4, STEP = RAB - HEN;                    // 幾隻、幾隻腳；每換 1 隻差幾隻腳
  const R = (FEET - N * HEN) / STEP, H = N - R, BAD = FEET - N * HEN;            // 兔、雞；BAD＝忘了 ÷2 時換掉的隻數
  const PX = 18.6, FX = 34;                                                     // 下面那排腳的間隔、第 1 隻腳的位置
  const S = {
    id: 'AL', title: '雞兔問題：先假設全部是雞', icon: '🐰', H: 404,
    key: { n: N, feet: FEET, hen: HEN, rab: RAB, r: R, h: H, bad: BAD },          // test 一種一種列舉
    v0: { in: 0, who: 0, k: 0, a: 1, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, i: 0, j: 0, z: 0 },   // k＝前面幾隻是兔
    steps: [
      { t: '籠子裡有雞和兔，一共 8 隻，數一數有 22 隻腳。雞和兔各有幾隻？', v: { in: 1 } },
      { t: '先假設 8 隻全部是雞。1 隻雞有 2 隻腳，8×2＝16 隻腳。', v: { who: 1, a: 0, b: 1 }, ms: 1400 },
      { t: '應該有 22 隻腳，現在只有 16 隻，少了 22－16＝6 隻腳。', v: { b: 0, c: 1 } },
      { t: '把 1 隻雞換成 1 隻兔。兔有 4 隻腳，所以多了 4－2＝2 隻腳。', v: { c: 0, d: 1, k: 1 }, ms: 1800 },
      { t: '再換 1 隻，變 20 隻腳。再換 1 隻，變 22 隻腳，剛好！', v: { d: 0, e: 1, k: R }, ms: 3400, lin: ['k'] },
      { t: '一共換了 6÷2＝3 隻，所以兔有 3 隻，雞有 8－3＝5 隻。', v: { e: 0, f: 1 } },
      { t: '忘了÷2，少 6 隻腳就換 6 隻，腳變成 28 隻，太多了！換 1 隻就多 2 隻腳，所以要÷2。', v: { f: 0, g: 1, k: BAD }, ms: 3400, lin: ['k'] },
      { t: '也可以倒過來，先假設全部是兔：8×4＝32 隻腳，多了 32－22＝10 隻腳。', v: { g: 0, i: 1, k: N }, ms: 2400, lin: ['k'] },
      { t: '1 隻兔換回 1 隻雞，少 2 隻腳。10÷2＝5，換回 5 隻雞，兔有 3 隻，答案一樣。', v: { i: 0, j: 1, k: R }, ms: 4200, lin: ['k'] },
      { t: '別填反！假設全是雞，先算出來的是兔；假設全是兔，先算出來的是雞。', v: { j: 0, z: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const legs = (xs, y, c) => xs.map(x => h.path(`M${x} ${y - 24}V${y - 2}h6`, { c, w: 5 })).join('');   // 一隻腳一條，test 會數
      const hen = (x, y) => legs([x - 10, x + 6], y, C.pri) + h.poly([[x - 26, y - 46], [x - 42, y - 62], [x - 40, y - 36]], { fill: C.pri, c: C.pri }) + h.path(`M${x - 32} ${y - 48}a30 24 0 0 0 60 0Z`, { fill: C.priL, c: C.pri, w: 3 }) +
        h.path(`M${x + 10} ${y - 84}q-1 -12 6 -7q4 -9 8 0q7 -3 5 7Z`, { fill: C.no }) + h.path(`M${x + 8} ${y - 46}V${y - 72}a12 12 0 0 1 24 0V${y - 46}Z`, { fill: C.priL, c: C.pri, w: 3 }) + h.poly([[x + 33, y - 74], [x + 44, y - 69], [x + 33, y - 65]], { fill: C.pri, c: C.pri }) + h.circ(x + 23, y - 73, 3);
      const rab = (x, y) => legs([x - 28, x - 14, x + 2, x + 16], y, C.pur) + h.circ(x - 36, y - 40, 7, { fill: C.paper, c: C.pur, w: 3 }) + h.rect(x - 34, y - 54, 60, 32, { fill: C.purL, c: C.pur, w: 3, rx: 15 }) +
        h.rect(x + 13, y - 100, 9, 34, { fill: C.purL, c: C.pur, w: 3, rx: 5 }) + h.rect(x + 25, y - 100, 9, 34, { fill: C.purL, c: C.pur, w: 3, rx: 5 }) + h.circ(x + 24, y - 60, 15, { fill: C.purL, c: C.pur, w: 3 }) + h.circ(x + 28, y - 63, 3) + h.circ(x + 39, y - 58, 3, { fill: C.no });
      const isR = i => v.k - i > 0.5, nR = Array.from({ length: N }, (_, i) => i).filter(isR).length, show = v.who > 0.5, n = show ? nR * RAB + (N - nR) * HEN : FEET;
      let s = '';

      // 8 隻：還不知道是誰時是「?」；換的時候舊的先消失、新的再出現
      for (let i = 0; i < N; i++) {
        const x = 66 + (i % 4) * 100, y = i < 4 ? 116 : 232, t = c1(v.k - i);
        s += h.g(c1(1 - v.who * 2), h.circ(x, y - 48, 34, { fill: C.blueL, c: C.blue, w: 3 }) + T(x, y - 35, '?', 38));
        s += h.g(half(v.who), h.g(c1(1 - t * 2), hen(x, y)) + h.g(half(t), rab(x, y)));
      }
      // 右邊：現在幾隻
      s += h.g(c1(1 - v.who * 2), T(532, 92, '一共 8 隻', 30) + T(532, 146, '22 隻腳', 30));
      s += h.g(half(v.who), h.rect(444, 18, 178, 98, { c: C.mute, rx: 12, w: 2 }) + T(533, 56, `雞 ${N - nR} 隻`, 28, { fill: C.pri }) + T(533, 98, `兔 ${nR} 隻`, 28, { fill: C.pur }) + T(533, 158, `${n} 隻腳`, 34, { fill: n === FEET ? C.ok : n > FEET ? C.no : C.ink }));
      s += h.g(half(v.who) * c1(1 - v.b * 2), T(533, 196, n === FEET ? '✓ 剛好' : n < FEET ? `少 ${FEET - n} 隻腳` : `多 ${n - FEET} 隻腳`, 26, { fill: n === FEET ? C.ok : C.no }));
      // 下面一排腳：前 22 個位置是應該有的，超過的畫紅色
      s += h.span(FX - 7, FX + (FEET - 1) * PX + 7, 272, '應該有 22 隻腳', { size: 23 });
      for (let i = 0; i < Math.max(FEET, n); i++) s += h.circ(FX + i * PX, 290, 7, i < n ? { fill: i < FEET ? C.ok : C.no, c: i < FEET ? C.ok : C.no } : { fill: C.paper, c: C.no, w: 3 });

      // 最下面的算式
      const box = (op, a, b, fill, c) => h.g(half(op), h.rect(30, 310, 580, 86, { fill, c, rx: 12 }) + (b ? T(320, 345, a, 27) + T(320, 383, b, 27) : T(320, 364, a, 32)));
      s += h.g(v.in, box(v.a, '雞？隻，兔？隻', '', C.blueL, C.blue));
      s += box(v.b, '全部是雞：8×2＝16 隻腳', '', C.priL, C.pri);
      s += box(v.c, '22－16＝6', '還少 6 隻腳', C.noL, C.no);
      s += box(v.d, '1 隻雞換成 1 隻兔', '多 4－2＝2 隻腳', C.purL, C.pur);
      s += box(v.e, '16 → 18 → 20 → 22', '每換 1 隻多 2 隻腳', C.purL, C.pur);
      s += box(v.f, '兔：6÷2＝3 隻', '雞：8－3＝5 隻', C.okL, C.ok);
      s += box(v.g, '✗ 少 6 隻腳，換 6 隻兔', '16＋6×2＝28 隻腳，太多了', C.noL, C.no);
      s += box(v.i, '全部是兔：8×4＝32 隻腳', '32－22＝10，多 10 隻腳', C.purL, C.pur);
      s += box(v.j, '雞：10÷2＝5 隻', '兔：8－5＝3 隻', C.okL, C.ok);
      s += box(v.z, '假設全是雞 → 先算出兔 6÷2＝3', '假設全是兔 → 先算出雞 10÷2＝5', C.okL, C.ok);
      return h.g(half(v.in), s);
    },
    prac: [
      { q: '停車場有腳踏車和三輪車共 12 輛，一共有 29 個輪子。三輪車有幾輛？', calc: { f: 'swap', n: 12, sum: 29, lo: 2, hi: 3 }, fields: [{ lab: '三輪車', suf: '輛' }], ans: [5],
        why: '先假設全部是腳踏車：12×2＝24 個輪子，少 29－24＝5 個。每換 1 輛三輪車多 3－2＝1 個輪子，5÷1＝5（輛）。寫 7 是腳踏車的輛數，填反了。' },
      { q: '雞和兔一共 10 隻，有 28 隻腳。雞和兔各有幾隻？', calc: { f: 'swap', n: 10, sum: 28, lo: 2, hi: 4 }, fields: [{ lab: '雞', suf: '隻' }, { lab: '兔', suf: '隻' }], ans: [6, 4],
        why: '先假設全部是雞：10×2＝20 隻腳，少 28－20＝8 隻。每換 1 隻兔多 2 隻腳，8÷2＝4，兔 4 隻，雞 10－4＝6 隻。兔寫 8 是忘了÷2；雞寫 4、兔寫 6 是填反了。' },
      { q: '存錢筒裡有 5 元和 10 元硬幣共 15 枚，一共 110 元。10 元硬幣有幾枚？', calc: { f: 'swap', n: 15, sum: 110, lo: 5, hi: 10 }, opts: ['8 枚', '7 枚', '11 枚'], ans: 1,
        why: '先假設全部是 5 元：15×5＝75 元，少 110－75＝35 元。每換 1 枚 10 元多 5 元，35÷5＝7（枚）。8 枚是 5 元硬幣，填反了；11 枚是 110÷10，忘了裡面還有 5 元硬幣。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AL = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
