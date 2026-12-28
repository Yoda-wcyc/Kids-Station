/* anim/J.js — 🎬 J 分配律（五上單元八 8-3）：8×13 的花圃拆成 8×10＋8×3；8×9＝8×10－8×1 拿掉一排；37×6＋37×4 兩塊拼成 37×10。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：花圃一格一朵花，長寬照數字的比例畫（37 那兩塊只照 6：4 的寬，不然會細成兩根線）；旁白、數字、步驟、練習都跟原版一樣。 */
(function (G) {
  'use strict';
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.75, k - 0.55) : 1 - seg(sc, k + 0.1, k + 0.25));
  const U = 28, Y0 = 54, W = 40;   // 花圃一格 28、上緣；37 那兩塊寬 1＝40
  const PETAL = 'm0 -10a5 5 0 0 1 5 5a5 5 0 0 1 0 10a5 5 0 0 1 -10 0a5 5 0 0 1 0 -10a5 5 0 0 1 5 -5Z';   // 四片花瓣
  // 一塊花圃（cols 欄 × 8 列，一格一朵花）；k 0→1＝由左往右一欄一欄種
  const bed = (h, x, cols, fill, c, k = 1) => {
    const n = k >= 1 ? cols : Math.ceil(cols * k);
    let s = h.rect(x, Y0, cols * U, 8 * U, { fill, c: h.C.ink, w: 4, rx: 4 });
    for (let i = 1; i < cols; i++) s += h.line(x + i * U, Y0 + 2, x + i * U, Y0 + 8 * U - 2, { c, w: 1.5, op: 0.45 });
    for (let j = 1; j < 8; j++) s += h.line(x + 2, Y0 + j * U, x + cols * U - 2, Y0 + j * U, { c, w: 1.5, op: 0.45 });
    for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) s += h.path(`M${x + (i + 0.5) * U} ${Y0 + (j + 0.5) * U}` + PETAL, { fill: c }) + h.circ(x + (i + 0.5) * U, Y0 + (j + 0.5) * U, 2.8, { fill: h.C.paper });
    return s;
  };
  // 大花圃（寬 6 或 4、高 37，只畫花不畫格線）：花錯開種，看得出是花圃、不會拿來數
  const field = (h, x, wide, fill, c) => {
    let s = h.rect(x, Y0, wide * W, 8 * U, { fill, c: h.C.ink, w: 4, rx: 4 });
    for (let j = 0; j < 5; j++) for (let i = 0; i < wide - j % 2; i++) s += h.g(1, h.path('M0 0' + PETAL, { fill: c }) + h.circ(0, 0, 2.8, { fill: h.C.paper }), `translate(${(x + (i + 0.5 + j % 2 / 2) * W).toFixed(1)} ${Y0 + 24 + j * 44}) scale(1.4)`);
    return s;
  };
  const S = {
    id: 'J', title: '分配律', icon: '🟦', H: 362, look: 2,
    key: { add: { a: 8, b: 10, c: 3 }, sub: { a: 8, b: 10, c: 1 }, merge: { a: 37, b: 6, c: 4 } },   // test 用數方格／暴力法對
    v0: { sc: 1, in: 0, sp: 0, ar: 0, fm: 0, cut: 0, fm2: 0, mg: 0, sum: 0 },
    steps: [
      { t: '花圃寬 8 公尺、長 13 公尺。面積是多少平方公尺？', v: { in: 1 }, ms: 1500, lin: ['in'] },
      { t: '把 13 拆成 10 和 3，長方形就切成兩塊。', v: { sp: 1 }, ms: 1300, lin: ['sp'] },
      { t: '左邊 8×10＝80，右邊 8×3＝24。合起來 80＋24＝104。', v: { ar: 1 }, ms: 2000, lin: ['ar'] },
      { t: '所以 8×(10＋3)＝8×10＋8×3。這叫乘法對加法的分配律。', v: { fm: 1 }, ms: 1500, lin: ['fm'] },
      { t: '減法也可以！8×9 可以看成 8×10，少了一排。', v: { sc: 2 }, ms: 1600, lin: ['sc'] },
      { t: '先算 8×10＝80，再拿掉一排 8×1＝8，剩下 72。', v: { cut: 1 }, ms: 2800, lin: ['cut'] },
      { t: '所以 8×(10－1)＝8×10－8×1。這是乘法對減法的分配律。', v: { fm2: 1 }, ms: 1200, lin: ['fm2'] },
      { t: '反過來也行：37×6＋37×4，兩塊一樣高，都是 37。', v: { sc: 3 }, ms: 1600, lin: ['sc'] },
      { t: '拼起來寬 6＋4＝10。37×(6＋4)＝37×10＝370！', v: { mg: 1 }, ms: 2400, lin: ['mg'] },
      { t: '拆開來算、合起來算都可以。湊成整十、整百最好算！', v: { sum: 1 }, ms: 3000, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, num = (t, z, fill) => h.text(0, z * 0.36, t, { size: z, fill });
      // 花圃上的牌子：白底才看得清楚字
      const tag = (x, y, p, t, w, c, z = 38) => h.pop(x, y, p, h.rect(-w / 2, -27, w, 54, { fill: C.paper, c: C.ink, w: 3, rx: 10 }) + num(t, z, c));
      const MID = Y0 + 4 * U, LINE = 341;   // LINE＝下面那一行算式
      let s = h.band(0, C.okL) + h.band(294, C.paper);

      // ── 場景 1：8×13 拆成 8×10＋8×3
      const dx = 26 * seg(v.sp, 0.1, 0.7), X1 = 146, XR = X1 + 10 * U + dx, c10 = X1 + 5 * U, c3 = XR + 1.5 * U, old = 1 - seg(v.fm, 0, 0.25);
      let a = v.sp > 0 ? (v.sc > 1 ? '' : bed(h, X1, 10, C.priL, C.pri)) + bed(h, XR, 3, C.priL, C.pri) + h.g(seg(v.sp, 0.2, 0.7), bed(h, XR, 3, C.purL, C.pur)) : bed(h, X1, 13, C.priL, C.pri, v.in);
      a += h.text(76, MID + 12, '8 公尺', { size: 36, op: seg(v.in, 0.2, 0.5) }) + h.text(X1 + 6.5 * U, 41, '13 公尺', { size: 36, op: seg(v.in, 0.4, 0.7) * (1 - seg(v.sp, 0, 0.25)) });
      a += h.pop(c10, 28, seg(v.sp, 0.5, 0.75), num('10', 38, C.pri)) + h.pop(c3, 28, seg(v.sp, 0.7, 0.95), num('3', 38, C.pur));
      a += h.pop(320, LINE - 14, seg(v.in, 0.7, 1) * (1 - seg(v.sp, 0, 0.25)), num('面積是多少？', 40)) + h.pop(320, LINE - 14, seg(v.sp, 0.7, 1) * (1 - seg(v.ar, 0, 0.2)), num('13＝10＋3', 44));
      a += tag(c10, MID, seg(v.ar, 0, 0.3) * old, '80', 84, C.pri, 44) + tag(c3, MID, seg(v.ar, 0.25, 0.55) * old, '24', 72, C.pur, 44);
      a += h.pop(320, LINE - 14, seg(v.ar, 0.6, 0.95) * old, num('80＋24＝104', 44));
      a += tag(c10, MID, seg(v.fm, 0.3, 0.55), '8×10', 124, C.pri) + tag(c3, MID, seg(v.fm, 0.45, 0.7), '8×3', 80, C.pur, 34);
      a += h.pop(320, LINE - 14, seg(v.fm, 0.6, 1), num('8×(10＋3)＝8×10＋8×3', 42));
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：8×10 拿掉一排 8×1 → 8×9
      // 換場不清空：8×10 那塊留著往左移、最後一排變紅；場景 3 再由它換成 37×6 那塊
      const t2 = seg(v.sc, 1.1, 1.45), t3 = seg(v.sc, 2.1, 2.45), X2 = h.lerp(X1, 110, t2), out = seg(v.cut, 0.35, 0.65), old2 = 1 - seg(v.fm2, 0, 0.25);
      const keep = v.sc <= 1 ? '' : bed(h, X2, t2 < 1 ? 10 : 9, C.priL, C.pri);
      let b = h.g(v.sc > 2 ? 1 : t2, bed(h, X2 + 9 * U, 1, C.noL, C.no), `translate(${(46 * out).toFixed(1)} 0)`);
      b += h.text(X2 - 34, MID + 13, '8', { size: 38 }) + h.pop(X2 + 5 * U, 28, 1 - seg(v.cut, 0.3, 0.42), num('10', 38, C.ink)) + h.pop(X2 + 4.5 * U, 28, seg(v.cut, 0.5, 0.7), num('9', 38, C.pri));
      b += tag(X2 + 4.5 * U, MID, seg(v.cut, 0, 0.2) * (1 - seg(v.cut, 0.6, 0.7)), '80', 84, C.ink, 44) + tag(X2 + 4.5 * U, MID, seg(v.cut, 0.7, 0.9), '72', 84, C.pri, 44);
      b += h.pop(320, LINE - 14, seg(v.sc, 1.5, 1.8) * (1 - seg(v.cut, 0, 0.2)), num('8×9 是 8×10 少一排', 42));
      b += h.pop(X2 + 10 * U + 142, MID, seg(v.cut, 0.45, 0.65), num('8×1＝8', 40, C.no));
      b += h.pop(320, LINE - 14, seg(v.cut, 0.75, 1) * old2, num('80－8＝72', 44)) + h.pop(320, LINE - 14, seg(v.fm2, 0.3, 0.8), num('8×(10－1)＝8×10－8×1', 42));
      s += (t3 < 1 ? keep : '') + h.g(scOp(v.sc, 2), b);

      // ── 場景 3：37×6＋37×4 兩塊一樣高 → 拼成 37×10
      // 最後一步：拆開（37×6、37×4）再推回去（37×10），兩種都行
      const open = seg(v.sum, 0, 0.25) * (1 - seg(v.sum, 0.45, 0.65)), mg = seg(v.mg, 0.1, 0.45) * (1 - open), x6 = h.lerp(90, 120, mg), x4 = h.lerp(390, 360, mg);
      const apart = Math.max(1 - seg(v.mg, 0, 0.15), seg(v.sum, 0.2, 0.3) * (1 - seg(v.sum, 0.4, 0.48))), ten = seg(v.mg, 0.5, 0.7) * (1 - seg(v.sum, 0, 0.12)) + seg(v.sum, 0.65, 0.8), fin = seg(v.sum, 0.7, 0.95);
      const side = Math.max(1 - seg(v.mg, 0.42, 0.5), seg(v.sum, 0.15, 0.28) * (1 - seg(v.sum, 0.58, 0.65)));   // 6 和 4 跟著兩塊走，拼好才換成 10
      const shape = h.g(t3, field(h, x6, 6, C.priL, C.pri) + field(h, x4, 4, C.purL, C.pur));
      let c = h.rect(276, 1, 88, 46, { fill: C.paper, c: C.ok, w: 5, rx: 23, op: fin }) + h.pop(320, 24, ten, num('10', 40, C.ink));
      c += h.path(`M120 38V24H${270 - 4 * fin}M520 38V24H${370 + 4 * fin}`, { c: C.ink, w: 4, op: ten });
      c += h.pop(x6 + 3 * W, 26, side, num('6', 40, C.pri)) + h.pop(x4 + 2 * W, 26, side, num('4', 40, C.pur)) + h.text(360, MID + 16, '＋', { size: 44, op: apart * (1 - mg) });
      c += h.text(x6 - 40, MID + 14, '37', { size: 40 }) + h.text(x4 + 4 * W + 40, MID + 14, '37', { size: 40, op: apart });
      c += tag(x6 + 3 * W, MID, apart, '37×6', 130, C.pri, 42) + tag(x4 + 2 * W, MID, apart, '37×4', 130, C.pur, 42);
      c += tag(320, MID, seg(v.mg, 0.55, 0.75) * (1 - seg(v.sum, 0, 0.12)), '37×10', 176, C.ink, 44) + tag(320, MID, fin, '湊成整十最好算', 320, C.ok, 40);
      c += h.pop(320, LINE - 14, 1 - seg(v.mg, 0, 0.15), num('37×6＋37×4', 44)) + h.pop(320, LINE - 14, seg(v.mg, 0.65, 1), num('＝37×(6＋4)＝37×10＝370', 40));
      s += shape;
      s += h.g(scOp(v.sc, 3), c);
      return s;
    },
    prac: [
      { q: '用分配律算：25×(40＋4)＝25×40＋25×4＝？', calc: { f: 'dist', a: 25, b: 40, c: 4, op: '+' }, fields: [{}], ans: [1100],
        why: '25×40＝1000，25×4＝100，合起來 1000＋100＝1100。' },
      { q: '99×7 可以看成 (100－1)×7。算算看是多少？', calc: { f: 'dist', a: 7, b: 100, c: 1, op: '-' }, fields: [{}], ans: [693],
        why: '(100－1)×7＝100×7－1×7＝700－7＝693。' },
      { q: '45×8＋45×2 合起來寫，是哪一個？', calc: { f: 'same', e: '45×8＋45×2' }, opts: ['45×(8＋2)', '45×8×2', '(45＋8)×2'], ans: 0,
        why: '兩塊都是 45 倍，合起來是 45×(8＋2)＝45×10＝450。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.J = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
