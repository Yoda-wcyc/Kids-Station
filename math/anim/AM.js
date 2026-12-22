/* anim/AM.js — 🎬 AM 和差問題和年齡問題（六下單元五）：兩條線段和 20、差 4，短的補 4 變一樣長 → (20＋4)÷2＝12，另一個 8；爸爸 38、兒子 10，差永遠 28，3 倍時差 2 份 → 兒子 14 歲，4 年後。線段都照比例。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const SUM = 20, DIF = 4, BIG = (SUM + DIF) / 2, SML = BIG - DIF;                  // 兩人的彈珠：和、差、多的、少的
  const DAD = 38, SON = 10, AGE = DAD - SON, X3 = 3, SON2 = AGE / (X3 - 1), YR = SON2 - SON;   // 爸爸、兒子、差、幾倍、那時兒子幾歲、幾年後
  const X0 = 112, U = 20, Y = 10;                                                  // 1 顆幾點、1 歲幾點
  const S = {
    id: 'AM', title: '和差問題和年齡問題', icon: '👨‍👦', H: 404,
    key: { sum: SUM, dif: DIF, big: BIG, sml: SML, dad: DAD, son: SON, age: AGE, x: X3, son2: SON2, yr: YR, X0, U, Y },   // test 重算、量線段
    v0: { in: 0, ask: 1, ex: 0, fill: 0, bad: 0, got: 0, ag: 0, y: 0, g0: 0, g1: 0, pt: 0, end: 0 },
    steps: [
      { t: '哥哥和弟弟共有 20 顆彈珠，哥哥比弟弟多 4 顆。兩人各有幾顆？', v: { in: 1 } },
      { t: '畫成線段圖，左邊對齊。哥哥比較長，多出來的這一小段就是 4 顆。', v: { ask: 0, ex: 1 } },
      { t: '幫弟弟補 4 顆，兩條就一樣長了。這時候一共是 20＋4＝24 顆。', v: { fill: 1 }, ms: 1600 },
      { t: '說哥哥有 24 顆就錯了，全部才 20 顆！24 是兩條一樣長的線段合起來，還要÷2。', v: { bad: 1 }, ms: 1400 },
      { t: '24÷2＝12，哥哥有 12 顆。弟弟少 4 顆，12－4＝8，有 8 顆。', v: { bad: 0, fill: 0, got: 1 }, ms: 1400 },
      { t: '年齡也能畫線段圖。爸爸 38 歲，兒子 10 歲，相差 38－10＝28 歲。', v: { ag: 1, g0: 1 }, ms: 1400 },
      { t: '過 1 年，爸爸 39 歲，兒子 11 歲。兩個人都多 1 歲，還是差 28 歲，永遠不變！', v: { y: 1, g0: 0, g1: 1 }, ms: 1800, lin: ['y'] },
      { t: '爸爸是兒子的 3 倍時，兒子是 1 份，爸爸是 3 份。差的是 2 份，就是 28 歲。', v: { y: YR, g1: 0, pt: 1 }, ms: 2600, lin: ['y'] },
      { t: '28÷2＝14，那時兒子 14 歲，爸爸 42 歲。14－10＝4，所以是 4 年後。', v: { pt: 2, end: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (op, a, b, fill, c) => h.g(op, h.rect(40, 296, 560, 94, { fill, c, rx: 12 }) + (b ? T(320, 334, a, 28) + T(320, 374, b, 28) : T(320, 354, a, 32)));
      let s = '';

      // 和差：哥哥、弟弟兩條線段，1 格 1 顆
      const A = half(v.in) * c1(1 - v.ag * 2);
      if (A > 0) {
        const X = n => X0 + n * U, y1 = 72, y2 = 162, ht = 44, no = c1(1 - v.bad * 2);
        let g = '';
        for (let i = 0; i < SUM; i++) g += h.circ(95 + (i % 10) * 50, 100 + Math.floor(i / 10) * 56, 17, { fill: C.purL, c: C.pur, w: 3, op: half(v.ask) });   // 一開始只有 20 顆彈珠
        let b = T(62, y1 + 31, '哥哥', 28, { fill: C.blue }) + T(62, y2 + 31, '弟弟', 28, { fill: C.ok });
        const cut = n => v.got > 0.5 ? n : 1;   // 算出來以前不畫格子，免得一數就知道答案
        b += h.bar(X(0), y1, BIG * U, ht, cut(BIG), cut(BIG), { fill: C.blueL, c: C.blue }) + h.bar(X(0), y2, SML * U, ht, cut(SML), cut(SML), { fill: C.okL, c: C.ok });
        b += h.g(half(v.ex), h.bar(X(SML), y1, DIF * U, ht, DIF, DIF, { fill: C.priL, c: C.pri }) + h.span(X(SML), X(BIG), y1 - 12, '多 4 顆', { c: C.pri, size: 24, op: c1(1 - v.got * 2) }));
        g += h.g(half(v.fill), h.rect(X(SML), y2 - 24 * (1 - half(v.fill)), DIF * U, ht, { fill: C.paper, c: C.pri, w: 3, dash: '6 5' }) + h.span(X(SML), X(BIG), y2 + ht + 10, '補 4 顆', { c: C.pri, size: 24, down: 1, op: no }));
        g += h.g(half(v.got), h.span(X(0), X(BIG), y1 - 12, '12 顆', { c: C.blue, size: 26 }) + h.span(X(0), X(SML), y2 + ht + 10, '8 顆', { c: C.ok, size: 26, down: 1 }));
        // 右邊的大括線：兩條合起來
        b += h.path(`M${X(BIG) + 14} ${y1 + 4}h12V${y2 + ht - 4}h-12`, { w: 3 }) + T(X(BIG) + 40, 146, `共 ${SUM} 顆`, 30, { anchor: 'start', op: c1(1 - v.fill * 2) }) + h.g(half(v.fill), T(X(BIG) + 40, 126, '20＋4', 28, { anchor: 'start' }) + T(X(BIG) + 40, 164, '＝24 顆', 30, { anchor: 'start' }));
        g += h.g(half(v.ex), b);
        // 忘了 ÷2：真的把 24 顆畫出來
        g += h.g(half(v.bad), T(62, 256, '哥哥？', 26, { fill: C.no }) + h.bar(X(0), 228, (SUM + DIF) * U * half(v.bad), 40, SUM + DIF, SUM + DIF, { fill: C.noL, c: C.no }));
        g += h.g(c1(v.ask * 2 - 1), T(320, 52, '一共 20 顆', 30) + T(320, 252, '哥哥比弟弟多 4 顆', 30) + T(320, 340, '哥哥幾顆？弟弟幾顆？', 32));
        g += box(half(v.ex) * c1(1 - v.fill * 2) * c1(1 - v.got * 2), '哥哥＝弟弟＋4 顆', '', C.priL, C.pri) + box(half(v.fill) * no * c1(1 - v.got * 2), '補成一樣長：20＋4＝24 顆', '24 顆是一樣長的 2 條', C.priL, C.pri);
        g += box(half(v.bad), '✗ 哥哥有 24 顆', '比全部的 20 顆還多，忘了÷2', C.noL, C.no) + box(half(v.got), '哥哥 (20＋4)÷2＝12 顆', '弟弟 12－4＝8 顆', C.okL, C.ok);
        s += h.g(A, g);
      }

      // 年齡：一年一年變長，中間差的那一段不變
      const B = half(v.ag);
      if (B > 0) {
        const X = n => X0 + n * Y, d = DAD + v.y, k = SON + v.y, y1 = 76, y2 = 168, ht = 46, kn = c1(1 - v.pt * 2), p1 = c1(v.pt * 3 - 2), done = half(v.end);
        const yr = Math.floor(v.y + 1e-6);
        let g = T(320, 38, yr ? `${yr} 年後` : '現在', 30, { op: kn }) + T(320, 38, '幾年後？', 30, { op: p1 * c1(1 - v.end * 2) }) + T(320, 38, '4 年後', 30, { op: done });
        g += T(62, y1 + 32, '爸爸', 28, { fill: C.blue }) + T(62, y2 + 32, '兒子', 28, { fill: C.ok });
        g += h.rect(X(0), y1, d * Y, ht, { fill: C.blueL, c: C.blue, w: 3 }) + h.rect(X(0), y2, k * Y, ht, { fill: C.okL, c: C.ok, w: 3 });
        g += h.rect(X(k), y2, AGE * Y, ht, { c: C.pri, w: 3, dash: '6 5' }) + T(X(k + AGE / 2), y2 + 32, '差 28 歲', 26, { fill: C.pri });
        const lab = (o, a, b) => h.g(o, T(X(d) + 10, y1 + 32, a, 27, { anchor: 'start' }) + T(X(k / 2), y2 + 32, b, 26));
        g += lab(kn, `${DAD + yr} 歲`, `${SON + yr} 歲`) + lab(p1 * c1(1 - v.end * 2), '？歲', '？歲') + lab(done, '42 歲', '14 歲');
        // 3 倍：爸爸切成 3 份，每份跟兒子一樣長
        let q = h.span(X(0), X(k), y2 + ht + 16, '1 份', { c: C.ok, size: 25, down: 1 }) + h.span(X(k), X(d), y2 + ht + 16, '2 份', { c: C.pri, size: 25, down: 1 });
        for (let i = 0; i < X3; i++) q += T(X(k * (i + 0.5)), y1 + 32, '1 份', 25) + (i ? h.line(X(k * i), y1, X(k * i), y1 + ht, { c: C.blue, w: 3 }) + h.line(X(k * i), y1 + ht + 6, X(k * i), y2 - 6, { c: C.mute, w: 2, dash: '5 5' }) : '');
        g += h.g(p1, q);
        g += box(half(v.g0), '38－10＝28，差 28 歲', '', C.priL, C.pri) + box(half(v.g1), '39－11＝28', '每年都差 28 歲', C.priL, C.pri);
        g += box(p1 * c1(1 - v.end * 2), '差 3－1＝2 份', '2 份是 28 歲', C.priL, C.pri) + box(done, '1 份：28÷2＝14 歲', '14－10＝4，4 年後', C.okL, C.ok);
        s += h.g(B, g);
      }
      return s;
    },
    prac: [
      { q: '阿姨今年 39 歲，表妹今年 5 歲。幾年後，阿姨的年齡是表妹的 3 倍？', calc: { f: 'age', a: 39, b: 5, x: 3 }, fields: [{ suf: '年後' }], ans: [12],
        why: '年齡差不會變，永遠差 39－5＝34 歲。3 倍時差 3－1＝2 份，34÷2＝17，那時表妹 17 歲，17－5＝12，是 12 年後。寫 17 是表妹那時的年齡，忘了減現在的 5 歲。' },
      { q: '姊姊和妹妹共有 36 張貼紙，姊姊比妹妹多 8 張。姊姊有幾張？', calc: { f: 'sumdif', sum: 36, dif: 8 }, opts: ['44 張', '14 張', '26 張', '22 張'], ans: 3,
        why: '幫妹妹補 8 張，兩人就一樣多：(36＋8)÷2＝22（張）。44 張是忘了÷2；14 張是妹妹的張數；26 張是先把 36 分一半再加 8，多加了。' },
      { q: '媽媽今年 41 歲，女兒今年 9 歲。5 年後，媽媽比女兒大幾歲？', calc: { f: 'gap', a: 41, b: 9, y: 5 }, opts: ['32 歲', '37 歲', '27 歲'], ans: 0,
        why: '5 年後媽媽 46 歲，女兒 14 歲，46－14＝32（歲），和現在 41－9＝32 一樣。37 歲是只有媽媽多 5 歲；27 歲是只有女兒多 5 歲。兩個人都會長大，差不會變。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AM = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
