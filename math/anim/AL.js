/* anim/AL.js — 🎬 AL 雞兔問題：先假設全部是雞（六下單元五）：8 隻、22 隻腳。全部當成雞只有 16 隻腳，一隻一隻換成兔，每換 1 隻多 2 隻腳 → 3 兔 5 雞；先假設全是兔，答案一樣。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：農場裡 8 個箱子打開都是雞，一隻一隻換成兔，下面那排腳同時多 2 格。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const N = 8, FEET = 22, HEN = 2, RAB = 4, STEP = RAB - HEN;                    // 幾隻、幾隻腳；每換 1 隻差幾隻腳
  const R = (FEET - N * HEN) / STEP, H = N - R, BAD = FEET - N * HEN;            // 兔、雞；BAD＝忘了 ÷2 時換掉的隻數
  const PX = 18.6, FX = 34;                                                     // 下面那排腳的間隔、第 1 隻腳的位置
  const S = {
    id: 'AL', title: '雞兔問題：先假設全部是雞', icon: '🐰', H: 368, look: 2,
    key: { n: N, feet: FEET, hen: HEN, rab: RAB, r: R, h: H, bad: BAD },          // test 一種一種列舉
    // who＝箱子打開；k＝前面幾隻是兔；st＝報「少幾隻腳」；其他＝每一步的算式
    v0: { in: 0, who: 0, st: 0, k: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, i: 0, j: 0, z: 0 },
    steps: [
      { t: '籠子裡有雞和兔，一共 8 隻，數一數有 22 隻腳。雞和兔各有幾隻？', v: { in: 1 }, ms: 1600, lin: ['in'] },
      { t: '先假設 8 隻全部是雞。1 隻雞有 2 隻腳，8×2＝16 隻腳。', v: { who: 1, b: 1 }, ms: 2800, lin: ['who', 'b'] },
      { t: '應該有 22 隻腳，現在只有 16 隻，少了 22－16＝6 隻腳。', v: { b: 0, c: 1, st: 1 }, ms: 1300 },
      { t: '把 1 隻雞換成 1 隻兔。兔有 4 隻腳，所以多了 4－2＝2 隻腳。', v: { c: 0, d: 1, k: 1 }, ms: 1500 },
      { t: '再換 1 隻，變 20 隻腳。再換 1 隻，變 22 隻腳，剛好！', v: { d: 0, e: 1, k: R }, ms: 3000, lin: ['k'] },
      { t: '一共換了 6÷2＝3 隻，所以兔有 3 隻，雞有 8－3＝5 隻。', v: { e: 0, f: 1 }, ms: 2400, lin: ['f'] },
      { t: '忘了÷2，少 6 隻腳就換 6 隻，腳變成 28 隻，太多了！換 1 隻就多 2 隻腳，所以要÷2。', v: { f: 0, g: 1, k: BAD }, ms: 3000, lin: ['k', 'g'] },
      { t: '也可以倒過來，先假設全部是兔：8×4＝32 隻腳，多了 32－22＝10 隻腳。', v: { g: 0, i: 1, k: N }, ms: 2600, lin: ['k', 'i'] },
      { t: '1 隻兔換回 1 隻雞，少 2 隻腳。10÷2＝5，換回 5 隻雞，兔有 3 隻，答案一樣。', v: { i: 0, j: 1, k: R }, ms: 4200, lin: ['k', 'j'] },
      { t: '別填反！假設全是雞，先算出來的是兔；假設全是兔，先算出來的是雞。', v: { j: 0, z: 1 }, ms: 2600, lin: ['z'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), T = (x, y, s, size, fill, op) => h.text(x, y, s, { size, fill, op });
      const P = (x, y, p, s, size, fill) => h.pop(x, y, p, T(0, 0, s, size, fill)), I = { c: C.ink, w: 3.5 };
      const legs = (xs, y, c) => xs.map(x => h.path(`M${x} ${y - 30}V${y - 4}h6`, { c: C.ink, w: 11 })).join('') + xs.map(x => h.path(`M${x} ${y - 30}V${y - 4}h6`, { c, w: 5 })).join('');   // 一隻腳一條，test 會數
      const hen = (x, y) => legs([x - 14, x + 6], y, C.pri) + h.path(`M${x - 30} ${y - 46}L${x - 46} ${y - 74}L${x - 30} ${y - 68}L${x - 24} ${y - 82}L${x - 10} ${y - 60}Z`, { fill: C.pri, ...I }) +
        h.path(`M${x + 8} ${y - 88}q-2 -14 7 -9q4 -10 9 0q9 -4 6 9Z`, { fill: C.no, ...I }) + h.path(`M${x + 36} ${y - 78}l13 6l-13 6Z`, { fill: C.pri, ...I }) +
        h.path(`M${x - 36} ${y - 54}Q${x - 14} ${y - 54} ${x + 1} ${y - 72}A19 19 0 0 1 ${x + 38} ${y - 70}V${y - 48}Q${x + 34} ${y - 22} ${x - 2} ${y - 22}Q${x - 34} ${y - 22} ${x - 36} ${y - 54}Z`, { fill: C.priL, ...I }) + h.path(`M${x - 18} ${y - 48}Q${x - 14} ${y - 32} ${x + 8} ${y - 40}`, I) + h.circ(x + 24, y - 73, 3.5) + h.circ(x + 38, y - 60, 4, { fill: C.no });
      const ear = (x, y) => h.rect(x, y, 13, 44, { fill: C.purL, rx: 7, ...I }) + h.line(x + 6.5, y + 11, x + 6.5, y + 26, { c: C.pur, w: 4 });
      const rab = (x, y) => legs([x - 32, x - 17, x + 2, x + 17], y, C.pur) + h.circ(x - 40, y - 42, 9, { fill: C.paper, ...I }) + h.rect(x - 40, y - 60, 68, 38, { fill: C.purL, rx: 19, ...I }) +
        ear(x + 6, y - 110) + ear(x + 24, y - 110) + h.circ(x + 24, y - 60, 22, { fill: C.purL, ...I }) + h.circ(x + 18, y - 64, 3.5) + h.circ(x + 34, y - 64, 3.5) + h.path(`M${x + 21} ${y - 54}q5 6 10 0`, I) + h.circ(x + 11, y - 54, 3.5, { fill: C.no }) + h.circ(x + 40, y - 54, 3.5, { fill: C.no });
      const box = (x, y) => h.rect(x - 38, y - 72, 76, 70, { fill: C.priL, rx: 6, ...I }) + h.line(x - 38, y - 58, x + 38, y - 58, { w: 3 }) + h.line(x - 38, y - 16, x + 38, y - 16, { w: 3 }) + T(x, y - 23, '？', 38);
      const ids = Array.from({ length: N }, (_, i) => i), isR = i => v.k - i > 0.5, out = i => on(v.who, 0.05 + i * 0.1, 0.17 + i * 0.1), seen = ids.filter(i => out(i) > 0.5), nR = seen.filter(isR).length, nH = seen.length - nR;
      const open = v.who > 0.05, n = open ? nR * RAB + nH * HEN : FEET, full = seen.length === N, ST = FEET - 1;
      let s = h.band(50, C.okL);
      // 後面的木圍籬
      for (let x = -880; x < 1540; x += 60) s += h.rect(x, 8, 16, 60, { fill: C.paper, c: C.mute, w: 3, rx: 5 });
      s += [20, 42].map(y => h.rect(-900, y, 2440, 11, { fill: C.paper, c: C.mute, w: 3 })).join('');

      // 8 隻：先藏在箱子裡；換的時候雞縮下去、兔彈出來。最後兩步，講到誰誰就跳一下
      ids.forEach(i => {
        const x = 64 + (i % 4) * 104, y = i < 4 ? 118 : 234, t = h.clamp01(v.k - i), o = out(i), at = (p, d, g) => p > 0 ? h.g(1, g, `translate(${x} ${(y - d).toFixed(1)}) scale(${h.back(p).toFixed(3)}) translate(${-x} ${-y})`) : '';
        const up = p => 7 * Math.abs(Math.sin(Math.PI * 2 * p)), jR = up(on(v.f, 0, 0.4)) + up(on(v.z, 0, 0.45)), jH = up(on(v.f, 0.5, 0.9)) + up(on(v.z, 0.5, 0.95));
        s += o < 0.5 ? at(on(v.in, i * 0.08, 0.2 + i * 0.08) * (1 - o * 2), 0, box(x, y)) : t < 0.5 ? at((o * 2 - 1) * (1 - t * 2), jH, hen(x, y)) : at(t * 2 - 1, jR, rab(x, y));
      });
      // 右邊的牌子：現在幾隻、幾隻腳
      s += h.rect(456, 14, 170, 156, { fill: C.paper, c: C.ink, w: 4, rx: 12 });
      s += open ? T(541, 56, `雞 ${nH} 隻`, 36, C.pri) + T(541, 102, `兔 ${nR} 隻`, 36, C.pur) + T(541, 153, `${n} 隻腳`, 40, full && n === FEET ? C.ok : n > FEET ? C.no : C.ink)
        : P(541, 78, on(v.in, 0.1, 0.3), '共 8 隻', 38) + P(541, 134, on(v.in, 0.4, 0.6), '22 隻腳', 38, C.ok);
      s += P(541, 218, on(v.st, 0.5, 1), n === FEET ? '剛好 ✓' : n < FEET ? `少 ${FEET - n} 隻腳` : `多 ${n - FEET} 隻腳`, 36, n === FEET ? C.ok : C.no);
      // 一排腳：框裡 22 個位置是應該有的，跑出框外就是太多
      s += h.g(on(v.in, 0.1, 0.4), T(FX + ST * PX / 2, 268, '應該有 22 隻腳', 34) + h.rect(FX - 13, 276, ST * PX + 26, 28, { fill: C.paper, c: C.ink, w: 3, rx: 14 }));
      for (let i = 0; i < Math.max(FEET, n); i++) s += h.circ(FX + i * PX, 290, 7, i < n ? { fill: i < FEET ? C.ok : C.no, op: i < FEET ? on(v.in, 0.15 + i * 0.03, 0.2 + i * 0.03) : 1 } : { fill: C.paper, c: C.no, w: 3 }) + (i >= n ? h.circ(FX + i * PX, 290, 7, { fill: C.ok, op: 1 - on(v.who, 0.05, 0.13) }) : '');
      const gap = on(v.c, 0.15, 0.6);   // 圈出少的 6 隻
      s += h.rect(FX + (FEET - BAD) * PX - 11, 273, (BAD * PX + 4) * gap, 34, { c: C.no, w: 6, rx: 14, op: gap });

      // 最下面一行算式，一次只留這一步的
      const Y = 352, off = x => 1 - on(x, 0, 0.1), two = (p, nx, a, ca, b, cb, t = 0.35) => h.g(off(nx), P(166, Y, on(p, t, t + 0.12), a, 42, ca) + P(474, Y, on(p, t > 0.5 ? 0.88 : 0.75, 1), b, 42, cb));   // off＝下一步一開始就退場
      s += h.g(off(v.who), P(320, Y, on(v.in, 0.7, 1), '雞和兔各幾隻？', 42)) + h.g(off(v.c), P(320, Y, on(v.b, 0.85, 1), '8×2＝16', 46, C.pri)) + h.g(off(v.d), P(320, Y, on(v.c, 0.55, 1), '22－16＝6', 46, C.no)) + h.g(off(v.e), P(320, Y, on(v.d, 0.6, 1), '4－2＝2，多 2 隻腳', 42, C.pur));
      if (v.e > 0.12 && v.f < 0.1) [16, 18, 20, 22].forEach((q, i) => { s += P(110 + i * 140, Y, i < 2 ? 1 : on(v.k, i - 0.5, i - 0.2), q, 46, q === FEET ? C.ok : C.ink) + (i ? P(40 + i * 140, Y - 2, i < 2 ? 1 : on(v.k, i - 0.5, i - 0.2), '→', 38, C.pur) : ''); });
      s += two(v.f, v.g, '兔 6÷2＝3', C.pur, '雞 8－3＝5', C.pri) + h.g(off(v.i), P(320, Y, on(v.g, 0.84, 1), '忘了÷2，換了 6 隻 ✗', 42, C.no)) + two(v.i, v.j, '8×4＝32', C.pur, '32－22＝10', C.no, 0.76) + two(v.j, v.z, '雞 10÷2＝5', C.pri, '兔有 3 隻', C.pur, 0.76);
      const sign = (x, p, a, b, cb) => h.pop(x, 337, p, h.rect(-151, -25, 302, 50, { fill: C.paper, c: C.ink, w: 4, rx: 14 }) + T(0, 12, `${a}→先算出${b}`, 34, cb));
      return s + sign(162, on(v.z, 0.12, 0.35), '全是雞', '兔', C.pur) + sign(478, on(v.z, 0.5, 0.8), '全是兔', '雞', C.pri);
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
