/* anim/AM.js — 🎬 AM 和差問題和年齡問題（六下單元五）：兩條線段和 20、差 4，短的補 4 變一樣長 → (20＋4)÷2＝12，另一個 8；爸爸 38、兒子 10，差永遠 28，3 倍時差 2 份 → 兒子 14 歲，4 年後。線段都照比例。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：20 顆彈珠變成兩條線段，補 4 顆變一樣長；年齡兩條一起變長，兒子那一份拿去量爸爸。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const SUM = 20, DIF = 4, BIG = (SUM + DIF) / 2, SML = BIG - DIF;                  // 兩人的彈珠：和、差、多的、少的
  const DAD = 38, SON = 10, AGE = DAD - SON, X3 = 3, SON2 = AGE / (X3 - 1), YR = SON2 - SON;   // 爸爸、兒子、差、幾倍、那時兒子幾歲、幾年後
  const X0 = 112, U = 20, Y = 10;                                                  // 1 顆幾點、1 歲幾點
  const S = {
    id: 'AM', title: '和差問題和年齡問題', icon: '👨‍👦', H: 374, look: 2,
    key: { sum: SUM, dif: DIF, big: BIG, sml: SML, dad: DAD, son: SON, age: AGE, x: X3, son2: SON2, yr: YR, X0, U, Y },   // test 重算、量線段
    // ex＝畫線段；fill＝補 4 顆；bad＝忘了 ÷2；ag＝換成年齡；y＝過了幾年；pt＝分成 1 份、3 份
    v0: { in: 0, ex: 0, fill: 0, bad: 0, got: 0, ag: 0, y: 0, g0: 0, g1: 0, pt: 0, end: 0 },
    steps: [
      { t: '哥哥和弟弟共有 20 顆彈珠，哥哥比弟弟多 4 顆。兩人各有幾顆？', v: { in: 1 }, ms: 1800, lin: ['in'] },
      { t: '畫成線段圖，左邊對齊。哥哥比較長，多出來的這一小段就是 4 顆。', v: { ex: 1 }, ms: 2200, lin: ['ex'] },
      { t: '幫弟弟補 4 顆，兩條就一樣長了。這時候一共是 20＋4＝24 顆。', v: { fill: 1 }, ms: 2200, lin: ['fill'] },
      { t: '說哥哥有 24 顆就錯了，全部才 20 顆！24 是兩條一樣長的線段合起來，還要÷2。', v: { bad: 1 }, ms: 2400, lin: ['bad'] },
      { t: '24÷2＝12，哥哥有 12 顆。弟弟少 4 顆，12－4＝8，有 8 顆。', v: { bad: 0, fill: 0, got: 1 }, ms: 2400, lin: ['got'] },
      { t: '年齡也能畫線段圖。爸爸 38 歲，兒子 10 歲，相差 38－10＝28 歲。', v: { ag: 1, g0: 1 }, ms: 1600 },
      { t: '過 1 年，爸爸 39 歲，兒子 11 歲。兩個人都多 1 歲，還是差 28 歲，永遠不變！', v: { y: 1, g0: 0, g1: 1 }, ms: 1800, lin: ['y'] },
      { t: '爸爸是兒子的 3 倍時，兒子是 1 份，爸爸是 3 份。差的是 2 份，就是 28 歲。', v: { y: YR, g1: 0, pt: 1 }, ms: 4500, lin: ['y', 'pt'] },
      { t: '28÷2＝14，那時兒子 14 歲，爸爸 42 歲。14－10＝4，所以是 4 年後。', v: { end: 1 }, ms: 3000, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), T = (x, y, s, size, fill, op, anchor) => h.text(x, y, s, { size, fill, op, anchor });
      const P = (x, y, p, s, size, fill, anchor) => h.pop(x, y, p, T(0, 0, s, size, fill, 1, anchor)), X = (n, u) => X0 + n * u, FL = 312, EY = 356;   // FL＝桌面；EY＝桌上那行算式
      const sp = (p, a, b, y, s, c, down) => h.g(p, h.path(`M${a} ${y + (down ? -8 : 8)}V${y}H${b}V${y + (down ? -8 : 8)}`, { c, w: 4 }) + T((a + b) / 2, down ? y + 35 : y - 9, s, 36, c));
      const ball = (x, y, r, c, p) => h.pop(x, y, p, h.circ(0, 0, r, { fill: c, c: C.ink, w: 3 }) + h.circ(-r * 0.35, -r * 0.35, r * 0.25, { fill: C.paper }));
      const two = (p, a, ca, b, cb) => P(170, EY, on(p, 0.3, 0.55), a, 44, ca) + P(472, EY, on(p, 0.7, 0.95), b, 44, cb);
      let s = h.band(FL, C.priL) + h.line(-900, FL, 1540, FL, { w: 4 });

      // 彈珠：先是一堆，再畫成兩條線段
      if (v.ag < 0.015) {
        const y1 = 72, y2 = 162, ht = 44, x8 = X(SML, U), x12 = X(BIG, U), ex = on(v.ex, 0.08, 0.55), go = 1 - on(v.got, 0, 0.1), fl = v.got > 0 ? 1 : v.fill, bd = v.got > 0 ? 1 : v.bad, cut = v.got > 0.5, o0 = 1 - on(v.ex, 0, 0.08);
        let g = '';
        if (o0 > 0) {
          let a = T(320, 50, '共 20 顆', 42);
          for (let i = 0; i < SUM; i++) a += ball(95 + (i % 10) * 50, 94 + Math.floor(i / 10) * 46, 17, C.pur, on(v.in, i * 0.03, 0.2 + i * 0.03));
          a += T(110, EY, '哥哥？顆', 38, C.blue) + T(530, EY, '弟弟？顆', 38, C.ok) + P(320, 252, on(v.in, 0.7, 1), '哥哥多 4 顆', 40, C.pri);
          g += h.g(o0, a);
        }
        // 兩個小人留在桌上，畫線段時走到右邊
        const mv = on(v.ex, 0, 0.4), z1 = h.lerp(3.4, 2.5, mv), z2 = h.lerp(2.7, 1.9, mv);
        g += h.g(v.got > 0 ? on(v.got, 0.1, 0.25) : 1 - on(v.bad, 0, 0.1), h.man(h.lerp(110, 450, mv), FL - 14 * z1, z1, C.blue) + h.man(h.lerp(530, 565, mv), FL - 14 * z2, z2, C.ok));
        if (v.ex > 0.08) {
          let b = T(56, y1 + 35, '哥哥', 36, C.blue) + T(56, y2 + 35, '弟弟', 36, C.ok);
          b += h.rect(X0, y1, BIG * U * ex, ht, { fill: C.blueL }) + h.rect(X0, y2, SML * U * ex, ht, { fill: C.okL });
          // 多出來的 4 顆
          const e = on(v.ex, 0.6, 0.7);
          b += h.rect(x8, y1, DIF * U, ht, { fill: C.priL, op: e });
          if (cut) { for (let i = 1; i < BIG; i++) b += h.line(X(i, U), y1, X(i, U), y1 + ht, { c: C.blue, w: 2 }); for (let i = 1; i < SML; i++) b += h.line(X(i, U), y2, X(i, U), y2 + ht, { c: C.ok, w: 2 }); }   // 算出來以前不畫格子，免得一數就知道答案
          b += h.rect(X0, y1, BIG * U * ex, ht, { c: C.blue, w: 4 }) + h.rect(X0, y2, SML * U * ex, ht, { c: C.ok, w: 4 }) + h.rect(x8, y1, DIF * U, ht, { c: C.pri, w: 4, op: e });
          for (let i = 0; i < BIG; i++) { const p = i < SML ? on(v.got, 0.5 + i * 0.02, 0.6 + i * 0.02) : on(v.ex, 0.4 + i * 0.03, 0.5 + i * 0.03); b += ball(X(i + 0.5, U), y1 + ht / 2, 8, i < SML ? C.blue : C.pri, p) + (i < SML ? ball(X(i + 0.5, U), y2 + ht / 2, 8, C.ok, on(v.got, 0.7 + i * 0.02, 0.8 + i * 0.02)) : ''); }
          b += h.line(x8, y1 + ht + 6, x8, y2 - 6, { c: C.mute, w: 3, dash: '7 7', op: e }) + sp(e * (1 - on(v.got, 0, 0.12)), x8, x12, 62, '多 4 顆', C.pri);
          // 補 4 顆：一顆一顆從桌上跳進來
          let r = h.rect(x8, y2, DIF * U, ht, { fill: C.paper, c: C.pri, w: 4, dash: '8 7', op: on(fl, 0, 0.12) });
          for (let i = 0; i < DIF; i++) { const p = on(fl, 0.12 + i * 0.13, 0.4 + i * 0.13); if (p > 0) r += ball(X(SML + i + 0.5, U), h.lerp(FL - 12, y2 + ht / 2, p), 8, C.pri, 1); }
          r += sp(on(fl, 0.8, 0.9) * (1 - on(bd, 0, 0.12)), x8, x12, y2 + ht + 10, '補 4 顆', C.pri, 1);
          // 兩條合起來
          b += h.g(on(v.ex, 0.7, 0.85), h.path(`M${x12 + 14} ${y1 + 2}h14V${y2 + ht - 2}h-14`, { c: C.ink, w: 4 })) + P(396, 152, on(v.ex, 0.75, 1) * (v.got > 0 ? on(v.got, 0.12, 0.25) : 1 - on(fl, 0, 0.12)), '共 20 顆', 40, C.ink, 'start') ; r += P(396, 152, on(fl, 0.85, 1), '共 24 顆', 40, C.pri, 'start');
          // 忘了 ÷2：把 24 顆接成一長條，比全部 20 顆還長
          const w = on(bd, 0.12, 0.6), x20 = X(SUM, U);
          r += h.g(on(bd, 0, 0.12), T(56, 260, '哥哥？', 32, C.no) + h.rect(X0, 228, (SUM + DIF) * U * w, 40, { fill: C.noL, c: C.no, w: 4 }) + h.line(x12, 228, x12, 268, { c: C.no, w: 4, op: on(w, 0.5, 0.55) }));
          r += P(X(6, U), 262, on(bd, 0.35, 0.5), '1 條', 34, C.no) + P(X(16.2, U), 262, on(bd, 0.6, 0.75), '1 條', 34, C.no) + h.g(on(bd, 0.75, 0.9), h.line(x20, 218, x20, 276, { w: 5, dash: '8 7' }) + T(x20, 305, '全部 20 顆', 34));
          b += sp(on(v.got, 0.5, 0.65), X0, x12, 62, '12 顆', C.blue) + sp(on(v.got, 0.75, 0.9), X0, x8, y2 + ht + 10, '8 顆', C.ok, 1);
          const only = 1 - on(fl, 0, 0.12);
          b += P(320, EY, on(v.ex, 0.8, 1) * only, '哥哥＝弟弟＋4 顆', 42) + h.g(go, r + P(320, EY, on(fl, 0.7, 0.9) * (1 - on(bd, 0, 0.12)), '20＋4＝24', 46, C.pri) + P(320, EY, on(bd, 0.8, 1), '24 是兩條，要÷2', 42, C.no)) + two(v.got, '24÷2＝12', C.blue, '12－4＝8', C.ok);
          g += h.g(on(v.ex, 0.08, 0.14), b);
        }
        s += h.g(1 - on(v.ag, 0, 0.015), g);
      }

      // 年齡：兩條一起變長，中間差的那一段不變
      if (v.ag > 0.015) {
        const d = DAD + v.y, k = SON + v.y, y1 = 76, y2 = 168, ht = 46, xk = X(k, Y), xd = X(d, Y), yr = Math.floor(v.y + 1e-6), now = 1 - on(v.pt, 0, 0.12), hop = 7 * Math.abs(Math.sin(Math.PI * 2 * on(v.g1, 0, 0.7)));
        let g = T(56, y1 + 36, '爸爸', 36, C.blue) + T(56, y2 + 36, '兒子', 36, C.ok);
        g += T(300, 48, yr ? `${yr} 年後` : '現在', 40, C.ink, now) + P(300, 48, on(v.pt, 0.12, 0.3) * (1 - on(v.end, 0.6, 0.7)), '幾年後？', 40) + P(300, 48, on(v.end, 0.8, 1), '4 年後', 44, C.ok);
        g += h.rect(X0, y1, d * Y, ht, { fill: C.blueL, c: C.blue, w: 4 }) + h.rect(X0, y2, k * Y, ht, { fill: C.okL, c: C.ok, w: 4 });
        g += h.rect(xk, y2, AGE * Y, ht, { c: C.pri, w: 4, dash: '8 7' }) + P(X(k + AGE / 2, Y), y2 + 36, on(v.g0 + v.g1 + v.pt, 0.4, 0.8) * (1 - on(v.end, 0, 0.12)), '差 28 歲', 36, C.pri);
        const ages = (o, a, b) => h.g(o, T(xd + 10, y1 + 36, a, 34, C.blue, 1, 'start') + T((X0 + xk - Y * on(v.g1, 0.5, 0.8) * now) / 2, y2 + 35, b, 34, C.ok));
        g += ages(now, `${DAD + yr} 歲`, `${SON + yr} 歲`) + ages(on(v.pt, 0.12, 0.25) * (1 - on(v.end, 0.35, 0.45)), '？歲', '？歲') + ages(on(v.end, 0.45, 0.6), '42 歲', '14 歲');
        // 過 1 年：兩個人都多一小段
        const pl = on(v.g1, 0.5, 0.8) * now;
        g += h.rect(X(DAD, Y), y1, Y, ht, { fill: C.pri, c: C.ink, op: pl }) + h.rect(X(SON, Y), y2, Y, ht, { fill: C.pri, c: C.ink, op: pl }) + P(X(DAD, Y) + 5, 66, pl, '＋1', 34, C.pri) + P(X(SON, Y) + 5, 158, pl, '＋1', 34, C.pri);
        g += h.g(now, h.man(250, FL - 36 - hop, 2.5, C.blue) + h.man(390, FL - 27 - hop, 1.9, C.ok));
        // 3 倍：兒子那一份拿去量爸爸，量到第幾份就切一刀
        const q = on(v.pt, 0.7, 0.97) * 3;
        for (let i = 0; i < X3; i++) g += (i ? h.line(X(k * i, Y), y1, X(k * i, Y), y1 + ht, { c: C.blue, w: 4, op: on(q, i - 0.3, i) }) : '') + P(X(k * (i + 0.5), Y), y1 + 35, on(q, i + 0.6, i + 1), '1 份', 34, C.blue);
        if (q > 0) g += h.rect(X(k * Math.max(0, q - 1), Y), h.lerp(y2, y1, Math.min(1, q)) + 0.4, k * Y, ht, { c: C.ok, w: 8, rx: 5, op: 1 - on(v.end, 0, 0.12) });
        g += sp(on(v.pt, 0.85, 1), X0, xk, y2 + ht + 14, '1 份', C.ok, 1) + sp(on(v.pt, 0.9, 1) * (1 - on(v.end, 0, 0.12)), xk, xd, y2 + ht + 14, '2 份', C.pri, 1);
        // 28 歲切成 2 份
        const mx = X(k + AGE / 2, Y), e2 = on(v.end, 0.1, 0.35);
        g += h.line(mx, y2 - 10, mx, y2 - 10 + (ht + 20) * e2, { c: C.pri, w: 5, op: e2 }) + [0.25, 0.75].map(r => P(X(k + AGE * r, Y), y2 + 35, on(v.end, 0.35, 0.5), '14 歲', 34, C.pri) + sp(on(v.end, 0.35, 0.5), X(k + AGE * (r - 0.25), Y) + 4, X(k + AGE * (r + 0.25), Y) - 4, y2 + ht + 14, '1 份', C.pri, 1)).join('');
        g += h.g(1 - on(v.g1, 0, 0.12), P(320, EY, v.y > 0 ? (v.g0 > 0 ? 1 : 0) : on(v.g0, 0.5, 0.9), '38－10＝28', 46, C.pri)) + P(320, EY, on(v.g1, 0.92, 1) * now, '39－11＝28', 46, C.pri) + P(320, EY, on(v.pt, 0.92, 1) * (1 - on(v.end, 0, 0.12)), '2 份＝28 歲', 46, C.pri) + two(v.end, '28÷2＝14', C.ok, '14－10＝4', C.ink);
        s += h.g(on(v.ag, 0.015, 0.05), g);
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
