/* anim/Z.js — 🎬 Z 比：一起乘，比值不變（六上單元五）：果汁 2 杯配水 3 杯 → 4：6 味道一樣；各加 1 杯變 3：4 就變濃；12：18 同除以 6 → 2：3；500 毫升照 2：3 分成 200 和 300。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：杯子一杯一杯擺、倒進瓶子比味道、裝箱、瓶子切 5 份；果汁永遠橘色、水永遠藍色。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const J = 2, W = 3, K = 2, ADD = 1, BIG = [12, 18], DIV = 6, ML = 500;
  const SUM = J + W, ONE = ML / SUM;
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a)), off = (p, a = 0, b = 0.06) => 1 - seg(p, a, b);
  const S = {
    id: 'Z', title: '比：一起乘，比值不變', icon: '🍹', H: 380, look: 2,
    key: { j: J, w: W, k: K, add: ADD, big: BIG, div: DIV, ml: ML, sum: SUM, one: ONE },
    v0: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, i: 0, j: 0, k: 0 },   // 一步一個變數，0→1 演完那一步
    steps: [
      { t: '果汁 2 杯配水 3 杯，果汁和水的比是 2：3。2 是前項，3 是後項。', v: { a: 1 }, ms: 2400, lin: ['a'] },
      { t: '比值＝前項÷後項＝2÷3＝[[2/3]]，意思是果汁是水的 [[2/3]] 倍。', v: { b: 1 }, ms: 2600, lin: ['b'] },
      { t: '照樣再做一份，變成果汁 4 杯、水 6 杯。前項、後項都×2，味道一樣。', v: { c: 1 }, ms: 4200, lin: ['c'] },
      { t: '比值也沒變：4÷6＝[[4/6]]＝[[2/3]]。比值一樣，這兩個比就相等，2：3＝4：6。', v: { d: 1 }, ms: 3000, lin: ['d'] },
      { t: '小心！各加 1 杯變成 3：4，比值是 [[3/4]]，比 [[2/3]] 大，果汁味變濃了，不相等！', v: { e: 1 }, ms: 4800, lin: ['e'] },
      { t: '也可以一起除：12：18，每 6 杯裝成 1 箱，就是 2 箱比 3 箱。都÷6，變成 2：3。', v: { f: 1 }, ms: 4800, lin: ['f'] },
      { t: '換一題：照果汁：水＝2：3，調出 500 毫升的果汁水。果汁要幾毫升？', v: { g: 1 }, ms: 2800, lin: ['g'] },
      { t: '小心！500÷2 是切成 2 份，可是果汁 2 份、水 3 份，全部是 2＋3＝5 份。', v: { i: 1 }, ms: 4800, lin: ['i'] },
      { t: '500÷5＝100，1 份是 100 毫升。果汁 2 份是 200 毫升，水 3 份是 300 毫升。', v: { j: 1 }, ms: 4400, lin: ['j'] },
      { t: '檢查：200：300 都÷100，就是 2：3。加起來 200＋300＝500，答對了！', v: { k: 1 }, ms: 4600, lin: ['k'] }
    ],
    draw(v, h) {
      const C = h.C, L = h.lerp, R = 500;   // R＝右邊算式的中心
      // 一行彩色算式：[字, 色]…；y＝字的底線，p 0→1 彈出來
      const eq = (x, y, z, ps, p) => { let a = -ps.reduce((n, q) => n + h.mathW(q[0], z) + 4, -4) / 2; return h.pop(x, y - z * 0.36, p, ps.map(([s, fill]) => { const o = h.math(a, z * 0.36, s, { size: z, fill, anchor: 'start' }); a += h.mathW(s, z) + 4; return o; }).join('')); };
      const low = (ps, p, z = 44, y = 358) => eq(320, y, z, ps, p);
      const ratio = (x, y, a, b, p, z = 48) => h.pop(x, y - z * 0.36, p, h.text(-1.1 * z, z * 0.36, a, { size: z, fill: C.pri }) + h.text(0, z * 0.36, '：', { size: z }) + h.text(1.1 * z, z * 0.36, b, { size: z, fill: C.blue }));
      // 一杯（寬 44、高 56）：原點在左上角
      const cup = (x, y, k, z = 1, op = 1) => h.g(op, h.path('M2 2H42L36 54H8Z', { fill: C.paper, c: C.ink, w: 4 }) + h.path('M6 17H38L34 51H10Z', { fill: C[k] }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)})`);
      let s = h.band(0, C.okL) + h.band(304, C.paper) + h.line(-900, 304, 1540, 304, { w: 4 });

      // ① 上排果汁、下排水，兩排對齊著看
      if (v.f < 0.03) {
        const c = seg(v.c, 0, 0.14), z = L(1.5, 1, c), cols = L(L(3, 6, c), 4, seg(v.e, 0.05, 0.2)), JY = 12, WY = 98, X = i => 8 + i * 56;
        const drop = (i, y, k, p) => p > 0 ? cup(X(i), y - 36 * (1 - p), k, 1, p) : '';
        let g = [JY, WY].map(y => h.rect(2, y + 56, cols * 56 + 4, 9, { fill: C.purL, c: C.ink, w: 3, rx: 3 })).join('');
        const copy = seg(v.c, 0.16, 0.4), gone = seg(v.e, 0.03, 0.16);   // 照樣再做一份：從原來那份推出來；第 5 步再收走
        for (let i = 0; i < J; i++) g += copy > 0 && gone < 1 ? cup(X(i + 3 * copy) + gone * 500, JY, 'pri', 1, 1 - gone) : '';
        for (let i = 0; i < W; i++) g += copy > 0 && gone < 1 ? cup(X(i + 3 * copy) + gone * 500, WY, 'blue', 1, 1 - gone) : '';
        for (let i = 0; i < J; i++) g += drop(i, JY, 'pri', seg(v.a, 0.02 + i * 0.1, 0.14 + i * 0.1));
        for (let i = 0; i < W; i++) g += drop(i, WY, 'blue', seg(v.a, 0.28 + i * 0.1, 0.4 + i * 0.1));
        // 水 3 杯、果汁只有 2 杯：上排空一格
        g += h.g(seg(v.b, 0.1, 0.25) * off(v.c, 0, 0.05), h.path(`M${X(2) + 2} ${JY + 2}h40l-6 52h-28Z`, { c: C.pri, w: 4, dash: '7 7' }));
        const ad = [seg(v.e, 0.2, 0.32), seg(v.e, 0.3, 0.42)];
        g += drop(J, JY, 'pri', ad[0]) + drop(W, WY, 'blue', ad[1]) + h.pop(X(3) + 22, JY + 30, ad[0], h.text(0, 13, '＋1', { size: 38, fill: C.no })) + h.pop(X(4) + 24, WY + 30, ad[1], h.text(0, 13, '＋1', { size: 38, fill: C.no }));
        s += h.g(off(v.f, 0, 0.03), h.g(1, g, `translate(${L(26, 6, c).toFixed(1)} ${L(18, 8, c).toFixed(1)}) scale(${z.toFixed(3)})`));

        // 右邊的比
        let r = h.g(off(v.b), ratio(R - 30, 146, J, W, seg(v.a, 0.58, 0.72), 68) + h.pop(R - 88, 184, seg(v.a, 0.72, 0.84), h.text(0, 13, '前項', { size: 36, fill: C.pri })) + h.pop(R + 26, 184, seg(v.a, 0.84, 0.96), h.text(0, 13, '後項', { size: 36, fill: C.blue })));
        r += h.g(off(v.c), h.pop(R - 30, 70, seg(v.b, 0.25, 0.4), h.text(0, 14, '比值', { size: 40 })) + eq(R - 30, 170, 48, [[`${J}`, C.pri], ['÷', C.ink], [`${W}`, C.blue], [`＝[[${J}/${W}]]`, C.ink]], seg(v.b, 0.4, 0.6)));
        const both = (a, b, t, c0, p, a0) => ratio(R, 56, J, W, seg(p, a0, a0 + 0.08), 44) + h.g(seg(p, a0 + 0.08, a0 + 0.16), [-52, 52].map(q => h.arrow([R + q, 68], [R + q, 118], { c: c0, w: 5 }) + h.text(R + q * 1.95, 106, t, { size: 36, fill: c0 })).join('')) + ratio(R, 160, a, b, seg(p, a0 + 0.16, a0 + 0.24), 44);
        r += h.g(off(v.d), both(J * K, W * K, `×${K}`, C.ok, v.c, 0.3)) + h.g(off(v.e, 0.66, 0.7), both(J + ADD, W + ADD, `＋${ADD}`, C.no, v.e, 0.24));
        r += h.g(off(v.e), eq(R, 116, 40, [[`${J * K}÷${W * K}＝[[${J * K}/${W * K}]]`, C.ink], [`＝[[${J}/${W}]]`, C.ok]], seg(v.d, 0.06, 0.24)));
        r += eq(R, 116, 46, [[`[[${J + ADD}/${W + ADD}]]`, C.no], ['比', C.ink], [`[[${J}/${W}]]`, C.ink], ['大', C.ink]], seg(v.e, 0.7, 0.82));

        // 倒進一樣大的瓶子：果汁占多少，就是味道
        const BX = 116, BW = 488, cut = BX + BW * J / SUM;
        const jug = (y, a, b, k, op) => h.g(op, h.rect(BX + BW, y + 9, 20, 20, { fill: C.purL, c: C.ink, w: 4, rx: 3 }) + h.rect(BX, y, BW, 38, { fill: C.paper, rx: 5 }) + h.rect(BX, y, BW * k, 38, { fill: C.blueL, rx: 5 }) + h.rect(BX, y, Math.min(BW * k, BW * a / (a + b)), 38, { fill: C.priL, rx: 5 })
          + Array.from({ length: a + b - 1 }, (_, i) => h.line(BX + BW * (i + 1) / (a + b), y + 2, BX + BW * (i + 1) / (a + b), y + 36, { w: 2, op: seg(k, 0.9, 1) })).join('') + h.rect(BX, y, BW, 38, { c: C.ink, w: 4, rx: 5 }) + h.text(58, y + 32, `${a}：${b}`, { size: 36 }));
        const up = seg(v.c, 0.44, 0.5);
        let q = jug(224, J, W, seg(v.c, 0.48, 0.62), up) + jug(278, J * K, W * K, seg(v.c, 0.62, 0.78), up * off(v.e)) + jug(278, J + ADD, W + ADD, seg(v.e, 0.46, 0.62), seg(v.e, 0.42, 0.46));
        q += h.rect(cut, 280, BW * ((J + ADD) / (SUM + 2) - J / SUM), 34, { fill: C.no, op: seg(v.e, 0.62, 0.7) }) + h.line(cut, 218, cut, 322, { c: C.no, w: 5, dash: '9 8', op: seg(v.c, 0.78, 0.86) });
        const sl = seg(v.d, 0.3, 0.55); q += h.rect(BX, L(224, 278, sl), cut - BX, 38, { c: C.ok, w: 7, rx: 5, op: seg(v.d, 0.2, 0.28) * off(v.e) });   // 上面那段果汁的長度，搬下來一樣長
        s += h.g(off(v.f, 0, 0.03), r + h.g(1, q, 'translate(0 -24)'));
        s += h.g(off(v.b), low([['果汁：水', C.ink]], seg(v.a, 0.6, 0.75))) + h.g(off(v.c), low([['果汁是水的', C.ink], [`[[${J}/${W}]]`, C.pri], ['倍', C.ink]], seg(v.b, 0.65, 0.85), 34, 357));
        s += h.g(off(v.d), low([['味道一樣', C.ok]], seg(v.c, 0.84, 0.96))) + h.g(off(v.e), low([[`${J}：${W}＝${J * K}：${W * K}`, C.ok]], seg(v.d, 0.6, 0.8), 50)) + h.g(off(v.f, 0, 0.03), low([['變濃了，不相等 ✗', C.no]], seg(v.e, 0.84, 0.96)));
      }

      // ② 12：18，每 6 杯裝一箱
      if (v.f > 0.01 && v.g < 0.06) {
        const c = 32, gp = 24 * seg(v.f, 0.3, 0.42), n = J + W, tot = n * 3 * c + 40 + 3 * gp, x0 = i => 320 - tot / 2 + i * 3 * c + (i < J ? i * gp : 40 + (i - 1) * gp), mid = (a, b) => (x0(a) + x0(b) + 3 * c) / 2, mj = mid(0, J - 1), mw = mid(J, n - 1);
        let g = eq(mj, 50, 38, [[`果汁 ${BIG[0]} 杯`, C.pri]], seg(v.f, 0.01, 0.06)) + eq(mw, 50, 38, [[`水 ${BIG[1]} 杯`, C.blue]], seg(v.f, 0.03, 0.08));
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < DIV; k++) {
            const x = x0(i) + (k % 3) * c, y = 78 + Math.floor(k / 3) * 48, p = seg(v.f, 0.015 + (i * 3 + k % 3) * 0.01, 0.04 + (i * 3 + k % 3) * 0.01);
            g += h.g(p, h.path(`M${x + 1} ${y}V${y + 42}H${x + 31}V${y}`, { fill: C.paper, c: C.ink, w: 3 }) + h.rect(x + 2, y + 14, 28, 26, { fill: C[i < J ? 'pri' : 'blue'] }));
          }
          const b = seg(v.f, 0.42 + i * 0.06, 0.5 + i * 0.06);
          g += h.g(b, h.rect(x0(i) - 6, 180, 3 * c + 12, 12, { fill: C.purL, c: C.ink, w: 4 }) + h.rect(x0(i) - 6, 70, 3 * c + 12, 122, { c: C.ink, w: 5, rx: 6 }), `translate(0 ${(-40 * (1 - b)).toFixed(1)})`);
        }
        const dv = seg(v.f, 0.74, 0.8);
        g += h.g(dv, [mj, mw].map(x => h.arrow([x, 202], [x, 250], { c: C.ok, w: 6 }) + h.text(x + 46, 240, `÷${DIV}`, { size: 38, fill: C.ok })).join(''));
        g += eq(mj, 291, 40, [[`${J} 箱`, C.pri]], seg(v.f, 0.8, 0.87)) + eq(mw, 291, 40, [[`${W} 箱`, C.blue]], seg(v.f, 0.84, 0.91)) + low([[`${BIG[0]}：${BIG[1]}＝${J}：${W}`, C.ok]], seg(v.f, 0.9, 1), 50);
        s += h.g(off(v.g), g);
      }

      // ③ 500 毫升照 2：3 分（1 毫升畫 1 單位寬）：下面 5 個杯子對著上面 5 份
      if (v.g > 0.05) {
        const X = 70, Y = 78, H = 84, sp = 22 * seg(v.k, 0.04, 0.14) * off(v.k, 0.52, 0.66), px = i => X + i * ONE + (i < J ? -sp : sp), all = seg(v.g, 0.05, 0.14);
        let g = h.rect(X + ML + sp, Y + 24, 26, 36, { fill: C.purL, c: C.ink, w: 4, rx: 4 }) + (v.j < 1 ? h.rect(X, Y, ML, H, { fill: C.paper, rx: 6 }) + h.rect(X, Y, ML * seg(v.g, 0.1, 0.35), H, { fill: C.purL, rx: 6 }) : '');
        for (let i = 0; i < SUM; i++) {
          const f = seg(v.j, 0.16 + i * 0.08, 0.22 + i * 0.08);
          g += h.rect(px(i), Y, ONE, H, { fill: i < J ? C.priL : C.blueL, c: C.ink, w: 4, op: f }) + (i ? h.line(X + i * ONE, Y, X + i * ONE, Y + H, { w: 4, op: seg(v.i, 0.5 + i * 0.05, 0.55 + i * 0.05) * (1 - seg(v.j, 0.5, 0.6)) }) : '');
          g += h.pop(px(i) + ONE / 2, Y + H / 2, f, h.text(0, 14, ONE, { size: 40 }));
        }
        if (v.k === 0 || sp === 0) g += h.rect(X, Y, ML, H, { c: C.ink, w: 5, rx: 6 });
        const jump = i => 26 * Math.sin(Math.PI * seg(v.i, 0.46 + i * 0.05, 0.56 + i * 0.05));
        for (let i = 0; i < SUM; i++) { const p = seg(v.g, 0.35 + i * 0.07, 0.45 + i * 0.07); g += p > 0 ? cup(px(i) + 21, 182 - jump(i) + 20 * (1 - p), i < J ? 'pri' : 'blue', 1.3, p) : ''; }
        g += h.g(off(v.k, 0, 0.05), h.span(X, X + ML, 64, `${ML} 毫升`, { size: 38 })) + eq(320, 58, 40, [[`都÷${ONE}`, C.ok]], seg(v.k, 0.12, 0.2) * off(v.k, 0.5, 0.54)) + h.g(seg(v.k, 0.66, 0.74), h.span(X, X + ML, 64, `${ML} 毫升`, { size: 38, c: C.ok }));
        // 小心：從正中間切成 2 份，會切到水
        g += h.line(320, Y - 8, 320, L(Y - 8, Y + H + 10, seg(v.i, 0.04, 0.12)), { c: C.no, w: 8, op: v.i > 0.04 ? off(v.i, 0.4, 0.45) : 0 });
        const mj = X + J * ONE / 2 - sp, mw = X + ML - W * ONE / 2 + sp, two = (a, b, p1, p2) => eq(mj, 294, 36, [[a, C.pri]], p1) + eq(mw, 294, 36, [[b, C.blue]], p2);
        g += h.g(off(v.i, 0.5, 0.55), two(`果汁 ${J}`, `水 ${W}`, seg(v.g, 0.5, 0.6), seg(v.g, 0.72, 0.82))) + h.g(off(v.j, 0.52, 0.57), two(`果汁 ${J} 份`, `水 ${W} 份`, seg(v.i, 0.6, 0.68), seg(v.i, 0.72, 0.8))) + two(`果汁 ${J * ONE} 毫升`, `水 ${W * ONE} 毫升`, seg(v.j, 0.6, 0.7), seg(v.j, 0.76, 0.86));
        g += h.g(off(v.i, 0, 0.04), low([['果汁要幾毫升？', C.ink]], seg(v.g, 0.84, 0.98))) + h.g(off(v.i, 0.4, 0.45), low([[`${ML}÷${J} ✗`, C.no]], seg(v.i, 0.1, 0.2)));
        g += h.g(off(v.j, 0, 0.04), low([[`${J}`, C.pri], ['＋', C.ink], [`${W}`, C.blue], [`＝${SUM} 份`, C.ink]], seg(v.i, 0.82, 0.94), 48)) + h.g(off(v.k, 0, 0.05), low([[`${ML}÷${SUM}＝${ONE}`, C.ink]], seg(v.j, 0.04, 0.14), 48));
        g += h.g(off(v.k, 0.52, 0.56), low([[`${J * ONE}`, C.pri], ['：', C.ink], [`${W * ONE}`, C.blue], [`＝${J}：${W} ✓`, C.ok]], seg(v.k, 0.18, 0.28), 48)) + low([[`${J * ONE}`, C.pri], ['＋', C.ink], [`${W * ONE}`, C.blue], [`＝${ML} ✓`, C.ok]], seg(v.k, 0.7, 0.82), 48);
        s += h.g(all, g);
      }
      return s;
    },
    prac: [
      { q: '果汁和水的比是 3：5，一共調了 640 毫升。果汁有幾毫升？', calc: { f: 'share', a: 3, b: 5, all: 640 }, fields: [{ suf: '毫升' }], ans: [240],
        why: '全部是 3＋5＝8 份，1 份是 640÷8＝80 毫升，果汁 3 份是 80×3＝240 毫升。寫 400 是水的份量；寫 80 只算了 1 份；用 640÷3 是忘了先算總份數。' },
      { q: '下面哪一個比和 3：4 相等？', calc: { f: 'same', a: 3, b: 4 }, opts: ['5：6', '8：6', '15：20', '6：4'], ans: 2,
        why: '3：4 的前項、後項都×5，就是 15：20。5：6 是各加 2，比值會變；8：6 是前項、後項對調了；6：4 只有前項×2，後項沒有跟著乘。' },
      { q: '姊姊和弟弟的貼紙張數比是 5：3，弟弟有 24 張。姊姊有幾張？', calc: { f: 'other', a: 5, b: 3, bv: 24 }, fields: [{ suf: '張' }], ans: [40],
        why: '弟弟 3 份是 24 張，1 份是 24÷3＝8 張，姊姊 5 份是 8×5＝40 張。寫 15 是把 24 張當成全部來分；寫 26 是用加的，前後項差 2 就加 2，這樣比值會變。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.Z = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
