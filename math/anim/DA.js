/* anim/DA.js — 🎬 DA 連比（九上 1-1）：紅：白＝2：3、白：藍＝4：5，中間的白珠先變一樣多（12 顆）才能接 → 8：12：15；700 顆照比分；甲×2＝乙×3 → 甲：乙＝3：2。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TOP = [2, 3], BOT = [4, 5], MID = 12, NT = MID / TOP[1], NB = MID / BOT[0];   // 上排複製幾組、下排複製幾組
  const ALL = [TOP[0] * NT, MID, BOT[1] * NB], SUM = ALL[0] + ALL[1] + ALL[2], TOTAL = 700, ONE = TOTAL / SUM;
  const BAD = [2, 3, 5], B1 = TOTAL / 10;           // 錯的 2：3：5，一份 70
  const S = {
    id: 'DA', title: '連比：中間那個先變一樣', icon: '📿', H: 400,
    key: { top: TOP, bot: BOT, mid: MID, all: ALL, total: TOTAL, one: ONE, bad: BAD, badOne: B1, p2: 17 },
    // p＝第幾步；al＝兩排白珠對齊；a、b＝上排、下排複製；m：0→1 同色排在一起、1→2 兩排疊成一排；q＝一份從 1 變 20；k＝錯的那份長出來；d＝拿一塊下來比
    v0: { p: 1, al: 0, a: 0, b: 0, m: 0, q: 0, k: 0, d: 0 },
    steps: [
      { t: '紅珠：白珠＝2：3，白珠：藍珠＝4：5。那紅：白：藍是多少？', v: {} },
      { t: '直接接成 2：3：5 可以嗎？把白珠對齊看看，上面 3 顆、下面 4 顆，對不上。', v: { p: 2, al: 1 }, ms: 1400 },
      { t: '問題在中間的白珠：上面算 3 份，下面算 4 份。要先變成一樣多，3 和 4 都能變成 12。', v: { p: 3 } },
      { t: '上排整組複製成 4 組，變成 8：12。每一組都是 2：3，所以比沒有變。', v: { p: 4, a: 1 }, ms: 1800 },
      { t: '下排整組複製成 3 組，變成 12：15，比也沒有變。現在兩排都有 12 顆白珠。', v: { p: 5, b: 1 }, ms: 1800 },
      { t: '同色的排在一起，再把兩排的 12 顆白珠疊起來。接好了，紅：白：藍＝8：12：15。', v: { p: 6, m: 2 }, ms: 3400, lin: ['m'] },
      { t: '一共 700 顆：8＋12＋15＝35 份，一份是 700÷35＝20 顆。紅 160、白 240、藍 300 顆。', v: { p: 7, q: 1 }, ms: 1800 },
      { t: '用錯的 2：3：5 去分，會變成白 210、藍 350。210：350＝3：5，不是題目說的 4：5。', v: { p: 8, k: 1 }, ms: 1800 },
      { t: '換一種：甲的 2 倍＝乙的 3 倍。兩條一樣長，都分成 6 格，甲占 3 格、乙占 2 格，所以甲：乙＝3：2。', v: { p: 9, d: 1 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, L = h.lerp, ease = x => x * x * (3 - 2 * x);
      const on = (a, b) => c1(Math.min((v.p - a) * 2.2, ((b || a) - v.p) * 2.2) + 1);   // 第 a～b 步出現；舊的先消失、新的再出現
      const M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      let s = '';
      if (on(1, 7)) {
        const g1 = ease(c1(v.m)), g2 = ease(c1(v.m - 1)), Y1 = 112, Y2 = 222, YM = 150, P1 = 48, P2 = 17;
        const bead = (x, y, r, k) => h.circ(x, y, r, k === 1 ? { fill: C.paper, c: C.ink, w: 2.5 } : { fill: k ? C.blue : C.no, c: k ? C.blue : C.no, w: 1 });
        const x1 = n => 320 + (n - 5) * P1, x3 = n => 320 + (n - (SUM - 1) / 2) * P2;   // n＝對齊以後的第幾格
        // 一排：g 組，每組 [左色 l 顆、右色 r 顆]。t＝複製了多少，pitch＝複製後的間隔，sh＝還沒對齊時往旁邊多少
        const line = (N, l, r, t, pitch, sh, col, slot0, big, y) => {
          const W = N * (l + r) * pitch + (N - 1) * 20, e = ease(t); let o = '';
          for (let g = N - 1; g >= 0; g--) for (let i = 0; i < l + r; i++) {
            const left = i < l, at = left ? slot0 + g * l + i : slot0 + N * l + g * r + i - l;
            const xb = 320 - W / 2 + (g * (l + r) + i + 0.5) * pitch + g * 20;
            o += bead(L(L(x1(big + i) + sh, xb, e), x3(at), g1), L(y, YM, g2), L(L(18, pitch * 0.42, e), 7.4, g1), left ? col : col + 1);
          }
          return o;
        };
        const off = 1 - ease(v.al);
        let g = line(NB, BOT[0], BOT[1], v.b, 20, -P1 * off, 1, ALL[0], TOP[0], Y2) + line(NT, TOP[0], TOP[1], v.a, 26, 3 * P1 * off, 0, 0, 0, Y1);
        // 上排、下排的字
        g += M(320, 38, '紅：白＝2：3', 28, { op: on(1, 3) }) + M(320, 326, '白：藍＝4：5', 28, { op: on(1, 4) });
        // 2：對不上的那一顆
        const w = on(2);
        if (w) g += h.g(w, h.circ(x1(5), Y1, 18, { fill: 'none', c: C.no, w: 3 }) + h.circ(x1(5), Y2, 25, { fill: 'none', c: C.no, w: 4 }) + M(x1(5), Y1 + 9, '？', 24, { fill: C.no }) + M(320, 380, '✗ 2：3：5 不能直接接', 28, { fill: C.no }));
        // 3：白珠的份數不一樣
        g += h.g(on(3), h.span(x1(2) - 20, x1(4) + 20, 82, '3 份', { size: 26, c: C.pur }) + h.span(x1(2) - 20, x1(5) + 20, 252, '4 份', { down: 1, size: 26, c: C.pur }) + M(320, 380, '3×4＝12　4×3＝12', 28, { fill: C.pur }));
        // 4、5：每一組
        const mid = (N, n, pitch, i) => 320 - (N * n * pitch + (N - 1) * 20) / 2 + i * (n * pitch + 20) + n * pitch / 2;
        g += h.g(on(4, 5), M(320, 38, '紅 2×4＝8　白 3×4＝12', 28) + [0, 1, 2, 3].map(i => M(mid(NT, 5, 26, i), 160, '2：3', 24, { fill: C.pur })).join(''));
        g += h.g(on(5), M(320, 326, '白 4×3＝12　藍 5×3＝15', 28) + [0, 1, 2].map(i => M(mid(NB, 9, 20, i), 268, '4：5', 24, { fill: C.pur })).join('') + M(320, 380, '兩排都是 12 顆白珠', 28, { fill: C.ok }));
        // 6、7：接成一排
        const ed = [0, ALL[0], ALL[0] + MID, SUM], nm = ['紅', '白', '藍'], cl = [C.no, C.ink, C.blue], f = Math.round(L(1, ONE, v.q));
        g += h.g(on(6), M(320, 80, '紅：白：藍＝8：12：15', 34) + [0, 1, 2].map(i => h.span(x3(ed[i]) - 6, x3(ed[i + 1] - 1) + 6, 178, `${nm[i]} ${ALL[i]} 顆`, { down: 1, size: 26, c: cl[i] })).join('') + M(320, 300, '白珠只算一次，兩排共用', 26, { fill: C.ok }));
        g += h.g(on(7), M(320, 44, '8＋12＋15＝35 份', 28) + M(320, 92, `一份 ${f} 顆`, 30, { fill: C.pri }) + [0, 1, 2].map(i => { const x = (x3(ed[i]) + x3(ed[i + 1] - 1)) / 2; return h.span(x3(ed[i]) - 6, x3(ed[i + 1] - 1) + 6, 178, `${nm[i]} ${ALL[i]} 份`, { down: 1, size: 26, c: cl[i] }) + M(x, 262, `${ALL[i]}×${f}`, 26) + M(x, 310, `＝${ALL[i] * f}`, 32, { fill: cl[i] }); }).join('') + M(320, 374, `合起來 ${SUM * f} 顆`, 28, { op: c1(v.q * 5 - 4) }));
        s += g;
      }
      if (on(8)) {
        const x0 = 100, w = 76, row = (y, n, name, fill, c) => M(60, y + 37, name, 30) + Array.from({ length: n }, (_, i) => h.g(c1(v.k * 6 - i), h.rect(x0 + i * w, y, w, 54, { fill, c, w: 3 }) + M(x0 + (i + 0.5) * w, y + 36, '70', 26))).join('') + M(560, y + 37, String(n * B1), 32, { op: c1(v.k * 6 - n + 0.5) });
        s += h.g(on(8), row(24, BAD[0], '紅', C.noL, C.no) + row(100, BAD[1], '白', C.paper, C.ink) + row(176, BAD[2], '藍', C.blueL, C.blue)
          + h.rect(x0 + 3 * w + 2, 102, w - 4, 50, { c: C.no, w: 3, dash: '7 6', op: c1(v.k * 6 - 5) }) + M(x0 + 3.5 * w, 136, '缺', 26, { fill: C.no, op: c1(v.k * 6 - 5) })
          + M(320, 296, '白：藍＝210：350＝3：5', 30) + M(320, 352, '✗ 題目是 4：5，少了一塊', 28, { fill: C.no }));
      }
      if (on(9)) {
        const x0 = 110, u = 70, t = ease(c1(v.d * 1.6 - 0.6)), H = 52;
        const blk = (x, y, n, name, f, c, cut) => h.rect(x, y, n * u, H, { fill: f, c, w: 3, rx: 4 }) + Array.from({ length: n - 1 }, (_, i) => h.line(x + (i + 1) * u, y + H, x + (i + 1) * u, y + H - L(12, H, cut), { c, w: 2 })).join('') + (name ? M(x + n * u / 2, y + 35, name, 28) : '');
        const cp = (y0, y1, n, f, c, name) => h.g(c1(t * 5), blk(x0, L(y0, y1, t), n, '', f, c, t)) + M(x0 + n * u + 26, y1 + 36, name, 28, { anchor: 'start', fill: c, op: c1(t * 4 - 3) });
        s += h.g(on(9), cp(24, 184, 3, C.priL, C.pri, '1 個甲是 3 格') + cp(94, 254, 2, C.blueL, C.blue, '1 個乙是 2 格')
          + [0, 1].map(i => blk(x0 + i * 3 * u, 24, 3, '甲', C.priL, C.pri, 0)).join('') + [0, 1, 2].map(i => blk(x0 + i * 2 * u, 94, 2, '乙', C.blueL, C.blue, 0)).join('')
          + M(320, 368, '甲：乙＝3：2，數字對調', 32, { fill: C.ok, op: c1(t * 4 - 3) }));
      }
      return s;
    },
    prac: [
      { q: 'a：b＝3：4，b：c＝6：5，a：b：c 是多少？', calc: { f: 'chain', ab: [3, 4], bc: [6, 5] }, opts: ['3：4：5', '9：12：10', '3：6：5', '9：12：5'], ans: 1,
        why: 'b 有 4 份也有 6 份，都變成 12：3：4＝9：12，6：5＝12：10，接成 9：12：10。3：4：5 沒有先換 b；3：6：5 兩個 b 只留一個；9：12：5 忘了 c 也要一起乘 2。' },
      { q: 'x：y：z＝4：5：7，x＝24，z 是多少？', calc: { f: 'scale', r: [4, 5, 7], x: 24 }, fields: [{ lab: 'z＝', t: 'num' }], ans: [42],
        why: 'x 是 4 份，24÷4＝6，一份是 6，所以 z＝7×6＝42。寫 27 是用加的：7 比 4 多 3，就算 24＋3；比要一起乘，不是一起加。' },
      { q: '3x＝5y（x、y 都不是 0），x：y 是多少？', calc: { f: 'swap', a: 3, b: 5 }, opts: ['3：5', '1：1', '5：3'], ans: 2,
        why: '讓兩邊都是 15：x＝5、y＝3，所以 x：y＝5：3。3：5 是照抄前面的數字，代進去 3×3＝9、5×5＝25，不相等；1：1 是看到等號就以為 x、y 一樣大。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
