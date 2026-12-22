/* anim/J.js — 🎬 J 分配律（五上單元八 8-3）：8×13 的長方形拆成 8×10＋8×3；8×9＝8×10－8×1 拿掉一排；37×6＋37×4 兩塊拼成 37×10。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.75, k - 0.55) : 1 - seg(sc, k + 0.1, k + 0.25));
  const U = 24, Y0 = 62;   // 方格一格 24、長方形上緣
  // 一塊方格長方形（cols 欄 × 8 列）
  const grid = (h, x, cols, fill, c, op) => { let s = h.rect(x, Y0, cols * U, 8 * U, { fill, c, w: 2.5, op }); for (let i = 1; i < cols; i++) s += h.line(x + i * U, Y0, x + i * U, Y0 + 8 * U, { c, w: 1, op: op * 0.5 }); for (let j = 1; j < 8; j++) s += h.line(x, Y0 + j * U, x + cols * U, Y0 + j * U, { c, w: 1, op: op * 0.5 }); return s; };
  const S = {
    id: 'J', title: '分配律', icon: '🟦', H: 370,
    key: { add: { a: 8, b: 10, c: 3 }, sub: { a: 8, b: 10, c: 1 }, merge: { a: 37, b: 6, c: 4 } },   // test 用數方格／暴力法對
    v0: { sc: 1, in: 0, sp: 0, ar: 0, fm: 0, cut: 0, fm2: 0, mg: 0, sum: 0 },
    steps: [
      { t: '花圃寬 8 公尺、長 13 公尺。面積是多少平方公尺？', v: { in: 1 } },
      { t: '把 13 拆成 10 和 3，長方形就切成兩塊。', v: { sp: 1 } },
      { t: '左邊 8×10＝80，右邊 8×3＝24。合起來 80＋24＝104。', v: { ar: 1 } },
      { t: '所以 8×(10＋3)＝8×10＋8×3。這叫乘法對加法的分配律。', v: { fm: 1 } },
      { t: '減法也可以！8×9 可以看成 8×10，少了一排。', v: { sc: 2 }, ms: 1600, lin: ['sc'] },
      { t: '先算 8×10＝80，再拿掉一排 8×1＝8，剩下 72。', v: { cut: 1 }, ms: 1300 },
      { t: '所以 8×(10－1)＝8×10－8×1。這是乘法對減法的分配律。', v: { fm2: 1 } },
      { t: '反過來也行：37×6＋37×4，兩塊一樣高，都是 37。', v: { sc: 3 }, ms: 1600, lin: ['sc'] },
      { t: '拼起來寬 6＋4＝10。37×(6＋4)＝37×10＝370！', v: { mg: 1 }, ms: 1300 },
      { t: '拆開來算、合起來算都可以。湊成整十、整百最好算！', v: { sum: 1 } }
    ],
    draw(v, h) {
      const C = h.C, half = x => h.clamp01(x * 2 - 1);   // 換場、換字：舊的在前半段淡掉，新的後半段才出現（字不會疊在一起）
      let s = '';
      // ── 場景 1：8×13 拆成 8×10＋8×3
      const dx = 16 * E(v.sp), X1 = 164;
      let a = grid(h, X1, 10, C.priL, C.pri, v.in) + grid(h, X1 + 10 * U + dx, 3, C.priL, C.pri, v.in) + grid(h, X1, 10, C.blueL, C.blue, v.in * v.sp) + grid(h, X1 + 10 * U + dx, 3, C.purL, C.pur, v.in * v.sp);
      a += h.text(X1 - 22, Y0 + 4 * U + 9, '8', { size: 26, op: v.in }) + h.text(X1 + 13 * U / 2, 48, '13', { size: 24, op: v.in * (1 - v.sp) });
      a += h.text(X1 + 5 * U, 48, '10', { size: 24, fill: C.blue, op: v.sp }) + h.text(X1 + 10 * U + dx + 1.5 * U, 48, '3', { size: 24, fill: C.pur, op: v.sp });
      a += h.text(X1 + 5 * U, 288, '8×10＝80', { size: 24, fill: C.blue, op: v.ar }) + h.text(X1 + 10 * U + dx + 1.5 * U, 288, '8×3＝24', { size: 24, fill: C.pur, op: v.ar });
      a += h.text(320, 324, '80＋24＝104', { size: 26, op: v.ar });
      a += h.text(320, 360, '8×(10＋3)＝8×10＋8×3', { size: 28, fill: C.pri, op: v.fm });
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：8×10 拿掉一排 8×1 → 8×9
      const X2 = 200, cut = E(v.cut);
      let b = grid(h, X2, 9, C.blueL, C.blue, 1) + grid(h, X2 + 9 * U + 60 * cut, 1, C.noL, C.no, 1 - 0.55 * cut);
      b += h.text(X2 - 22, Y0 + 4 * U + 9, '8', { size: 26 }) + h.text(X2 + 5 * U, 48, '10', { size: 24, op: half(1 - v.cut) }) + h.text(X2 + 4.5 * U, 48, '9', { size: 24, fill: C.blue, op: half(v.cut) });
      b += h.text(570, Y0 + 4 * U + 8, '8×1＝8', { size: 22, fill: C.no, op: v.cut });
      b += h.text(320, 296, '8×10－8×1＝80－8＝72', { size: 26, op: v.cut });
      b += h.text(320, 342, '8×(10－1)＝8×10－8×1', { size: 28, fill: C.pri, op: v.fm2 });
      s += h.g(scOp(v.sc, 2), b);

      // ── 場景 3：37×6＋37×4 兩塊一樣高 → 拼成 37×10
      const mg = E(v.mg), xa = h.lerp(100, 170, mg), xb = h.lerp(380, 350, mg), BY = 80, BH = 150;
      let c = h.rect(xa, BY, 180, BH, { fill: C.blueL, c: C.blue, w: 2.5, rx: 4 }) + h.rect(xb, BY, 120, BH, { fill: C.purL, c: C.pur, w: 2.5, rx: 4 });
      c += h.text(xa - 26, BY + BH / 2 + 8, '37', { size: 24 }) + h.text(xa + 90, BY - 12, '6', { size: 24, fill: C.blue }) + h.text(xb + 60, BY - 12, '4', { size: 24, fill: C.pur });
      c += h.text(xa + 90, BY + BH / 2 + 8, '37×6', { size: 24, fill: C.blue }) + h.text(xb + 60, BY + BH / 2 + 8, '37×4', { size: 24, fill: C.pur }) + h.text(330, BY + BH / 2 + 10, '＋', { size: 28, fill: C.pri, op: 1 - v.mg });
      c += h.g(v.mg, h.line(170, 34, 470, 34, { c: C.pri, w: 2.5 }) + h.line(170, 26, 170, 42, { c: C.pri, w: 2.5 }) + h.line(470, 26, 470, 42, { c: C.pri, w: 2.5 }) + h.rect(296, 16, 48, 34, { fill: C.paper }) + h.text(320, 42, '10', { size: 24, fill: C.pri }));
      c += h.text(320, 270, '37×6＋37×4', { size: 28 });
      c += h.text(320, 312, '＝37×(6＋4)＝37×10＝370', { size: 28, fill: C.pri, op: v.mg });
      c += h.text(320, 354, '拆開或合起來，湊整十、整百最好算', { size: 22, fill: C.ok, op: v.sum });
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
