/* anim/Z.js — 🎬 Z 比：一起乘，比值不變（六上單元五）：果汁 2 杯配水 3 杯 → 4：6 味道一樣；各加 1 杯變 3：4 就變濃；12：18 同除以 6 → 2：3；500 毫升照 2：3 分成 200 和 300。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const J = 2, W = 3, K = 2, ADD = 1, BIG = [12, 18], DIV = 6, ML = 500;
  const SUM = J + W, ONE = ML / SUM;
  const S = {
    id: 'Z', title: '比：一起乘，比值不變', icon: '🍹', H: 404,
    key: { j: J, w: W, k: K, add: ADD, big: BIG, div: DIV, ml: ML, sum: SUM, one: ONE },
    v0: { in: 0, vl: 0, x2: 0, val: 0, add: 0, bx: 0, grp: 0, ml: 0, half: 0, five: 0, ck: 0 },
    steps: [
      { t: '果汁 2 杯配水 3 杯，果汁和水的比是 2：3。2 是前項，3 是後項。', v: { in: 1 } },
      { t: '比值＝前項÷後項＝2÷3＝[[2/3]]，意思是果汁是水的 [[2/3]] 倍。', v: { vl: 1 } },
      { t: '照樣再做一份，變成果汁 4 杯、水 6 杯。前項、後項都×2，味道一樣。', v: { vl: 0, x2: 1 }, ms: 1600 },
      { t: '比值也沒變：4÷6＝[[4/6]]＝[[2/3]]。比值一樣，這兩個比就相等，2：3＝4：6。', v: { val: 1 } },
      { t: '小心！各加 1 杯變成 3：4，比值是 [[3/4]]，比 [[2/3]] 大，果汁味變濃了，不相等！', v: { x2: 0, val: 0, add: 1 }, ms: 1600 },
      { t: '也可以一起除：12：18，每 6 杯裝成 1 箱，就是 2 箱比 3 箱。都÷6，變成 2：3。', v: { in: 0, add: 0, bx: 1, grp: 1 }, ms: 2400 },
      { t: '換一題：照果汁：水＝2：3，調出 500 毫升的果汁水。果汁要幾毫升？', v: { bx: 0, grp: 0, ml: 1 }, ms: 1400 },
      { t: '小心！500÷2 是切成 2 份，可是果汁 2 份、水 3 份，全部是 2＋3＝5 份。', v: { half: 1 }, ms: 1400 },
      { t: '500÷5＝100，1 份是 100 毫升。果汁 2 份是 200 毫升，水 3 份是 300 毫升。', v: { half: 0, five: 1 }, ms: 1600 },
      { t: '檢查：200：300 都÷100，就是 2：3。加起來 200＋300＝500，答對了！', v: { ck: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      // 一行算式：字串照寫，[分子, 分母] 畫成上下排的分數；y＝分數線的高度（同 V 段）
      const wd = (s, z) => [...String(s)].reduce((a, c) => a + (c === ' ' ? 0.35 : /[×÷]/.test(c) ? 0.9 : c < '\x7f' ? 0.58 : 1) * z, 0);
      const row = (x, y, ps, z) => {
        const w = ps.map(p => Array.isArray(p) ? Math.max(wd(p[0], z), wd(p[1], z)) + z * 0.4 : wd(p, z));
        let a = x - w.reduce((m, n) => m + n, 0) / 2;
        return ps.map((p, i) => { const c = a + w[i] / 2, r = w[i] / 2 - z * 0.08; a += w[i]; return Array.isArray(p) ? T(c, y - z * 0.25, p[0], z) + h.line(c - r, y, c + r, y, { w: 2.5 }) + T(c, y + z * 0.95, p[1], z) : T(c, y + z * 0.35, p, z); }).join('');
      };
      const box = (x, y, w, ht, ps, z, k) => h.rect(x, y, w, ht, { fill: C[k + 'L'], c: C[k], rx: 12 }) + row(x + w / 2, y + ht / 2, ps, z);
      const glass = (x, y, k, op) => h.g(op, h.path(`M${x + 3} ${y + 12}H${x + 37}L${x + 32} ${y + 50}H${x + 8}Z`, { fill: C[k] }) + h.path(`M${x} ${y}L${x + 7} ${y + 51}H${x + 33}L${x + 40} ${y}`, { c: C.ink, w: 2.5 }));
      let s = '', g = '';

      // ① 杯子＋「果汁占多少」的長條（一樣長，才能比味道）
      if (v.in > 0.01) {
        const GX = i => 14 + i * 50, WX = i => 146 + i * 50, R = 482, x2 = c1(v.x2), ad = v.add;
        g = T(59, 36, '果汁', 26, { fill: C.pri }) + T(216, 36, '水', 26, { fill: C.blue });
        for (let i = 0; i < J; i++) g += glass(GX(i), 52, 'pri');
        for (let i = 0; i < W; i++) g += glass(WX(i), 52, 'blue');
        const y2 = h.lerp(80, 122, x2), ya = h.lerp(80, 122, ad);   // 第二份從第一份那裡滑下來
        for (let i = 0; i < J; i++) g += glass(GX(i), y2, 'pri', half(v.x2));
        for (let i = 0; i < W; i++) g += glass(WX(i), y2, 'blue', half(v.x2));
        g += glass(GX(0), ya, 'pri', half(ad)) + glass(WX(0), ya, 'blue', half(ad)) + T(GX(1) + 22, 158, '＋1', 28, { fill: C.no, op: half(ad) }) + T(WX(1) + 22, 158, '＋1', 28, { fill: C.no, op: half(ad) });
        // 右邊
        g += h.g(off(v.vl) * off(v.x2) * off(ad), T(R, 104, `${J}：${W}`, 52) + T(R - 48, 146, '前項', 24, { fill: C.pri }) + T(R + 48, 146, '後項', 24, { fill: C.blue }));
        g += h.g(half(v.vl), T(R, 52, '比值＝前項÷後項', 27) + box(R - 130, 78, 260, 88, [`${J}÷${W} ＝ `, [J, W]], 32, 'pri'));
        const step = (a, b, t, k) => T(R - 52, 54, J, 36) + T(R, 54, '：', 36) + T(R + 52, 54, W, 36) + [-52, 52].map(q => h.path(`M${R + q} 68V108M${R + q - 9} 98L${R + q} 109L${R + q + 9} 98`, { c: C[k], w: 3 })).join('') + T(R - 86, 97, t, 26, { fill: C[k] }) + T(R + 88, 97, t, 26, { fill: C[k] }) + T(R - 52, 146, a, 36) + T(R, 146, '：', 36) + T(R + 52, 146, b, 36);
        g += h.g(half(v.x2), step(J * K, W * K, `×${K}`, 'ok')) + h.g(half(ad), step(J + ADD, W + ADD, `＋${ADD}`, 'no'));
        // 味道的長條
        const BX = 116, BW = 488, jug = (y, a, b, op) => h.g(op, T(56, y + 28, `${a}：${b}`, 28) + h.bar(BX, y, BW, 38, a + b, a, { fill: C.priL, bg: C.blueL }));
        const two = Math.max(half(v.x2), half(ad));
        g += h.g(1, T(BX, 214, '一壺裡，果汁占多少？', 24, { anchor: 'start' })) + jug(224, J, W);
        g += jug(278, J * K, W * K, half(v.x2)) + jug(278, J + ADD, W + ADD, half(ad)) + h.line(BX + BW * J / SUM, 226, BX + BW * J / SUM, 324, { c: C.no, w: 4, dash: '8 6', op: two });
        g += h.g(half(v.x2) * off(v.val), box(116, 336, 488, 56, ['果汁占的一樣多，味道一樣'], 27, 'ok'));
        g += h.g(half(v.val), box(40, 328, 564, 70, [`${J * K}÷${W * K} ＝ `, [J * K, W * K], ' ＝ ', [J, W], `　${J}：${W}＝${J * K}：${W * K}`], 27, 'ok'));
        g += h.g(half(ad), box(40, 328, 564, 70, ['✗ ', [J + ADD, W + ADD], ' 比 ', [J, W], ' 大　3：4 比較濃'], 27, 'no'));
        s += h.g(half(v.in), g);
      }

      // ② 12：18，每 6 杯裝一箱
      if (v.bx > 0.01) {
        const c = 28, gp = v.grp * 20, X = 48, x0 = i => X + (i < J ? 0 : 38) + i * (3 * c + gp), n = J + W;
        const mid = (a, b) => (x0(a) + x0(b) + 3 * c) / 2;
        g = T(mid(0, J - 1), 60, `果汁 ${BIG[0]} 杯`, 28, { fill: C.pri }) + T(mid(J, n - 1), 60, `水 ${BIG[1]} 杯`, 28, { fill: C.blue });
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < DIV; k++) g += h.rect(x0(i) + (k % 3) * c, 84 + Math.floor(k / 3) * c * 1.3, c, c * 1.3, { fill: C[i < J ? 'pri' : 'blue'], c: C.ink, w: 1.5 });
          g += h.rect(x0(i) - 5, 79, 3 * c + 10, c * 2.6 + 10, { c: C.ink, w: 4, rx: 6, op: half(v.grp) }) + T(x0(i) + 1.5 * c, 196, '1 箱', 24, { op: half(v.grp) });
        }
        const eq = (y, a, b) => T(248, y, a, 40) + T(320, y, '：', 40) + T(392, y, b, 40);
        g += eq(256, BIG[0], BIG[1]) + h.g(half(v.grp), [248, 392].map(q => h.path(`M${q} 270V312M${q - 9} 302L${q} 313L${q + 9} 302`, { c: C.ok, w: 3 })).join('') + T(200, 301, `÷${DIV}`, 28, { fill: C.ok }) + T(440, 301, `÷${DIV}`, 28, { fill: C.ok }) + h.rect(210, 322, 220, 60, { fill: C.okL, c: C.ok, rx: 12 }) + eq(366, J, W));
        s += h.g(half(v.bx), g);
      }

      // ③ 500 毫升照 2：3 分（1 毫升畫 1 單位寬）
      if (v.ml > 0.01) {
        const X = 70, Y = 78, H = 62, fv = half(v.five), hf = half(v.half);
        g = h.span(X, X + ML, 62, `${ML} 毫升`, { size: 28 }) + h.rect(X, Y, ML, H, { fill: C.purL, c: C.ink, w: 3 });
        g += h.g(off(v.half) * off(v.five), T(320, 214, `果汁：水＝${J}：${W}`, 38) + T(320, 280, '果汁要幾毫升？', 32));
        g += h.g(hf, h.line(X + ML / 2, Y, X + ML / 2, Y + H, { c: C.no, w: 5 }) + T(X + ML / 4, Y + 42, ML / 2, 30) + T(X + ML * 3 / 4, Y + 42, ML / 2, 30) + T(320, 184, `✗ ${ML}÷${J}＝${ML / J}`, 32, { fill: C.no }));
        const parts = (y, op, t) => { let m = ''; for (let i = 0; i < SUM; i++) m += h.rect(X + i * ONE, y, ONE, H, { fill: i < J ? C.priL : C.blueL, c: C.ink, w: 2.5 }) + T(X + (i + 0.5) * ONE, y + 42, t, 28); return h.g(op, m); };
        g += h.g(hf, parts(222, 1, '1 份') + h.span(X + 4, X + J * ONE - 4, 294, `果汁 ${J} 份`, { down: 1, size: 26, c: C.pri }) + h.span(X + J * ONE + 4, X + ML - 4, 294, `水 ${W} 份`, { down: 1, size: 26, c: C.blue }) + T(320, 378, `全部 ${J}＋${W}＝${SUM} 份`, 32));
        g += parts(Y, fv, ONE) + h.g(fv, h.span(X + 4, X + J * ONE - 4, 152, `果汁 ${J * ONE} 毫升`, { down: 1, size: 27, c: C.pri }) + h.span(X + J * ONE + 4, X + ML - 4, 152, `水 ${W * ONE} 毫升`, { down: 1, size: 27, c: C.blue }));
        g += h.g(fv * off(v.ck), T(320, 238, `1 份：${ML}÷${SUM}＝${ONE}（毫升）`, 29) + box(60, 262, 520, 54, [`果汁：${ONE}×${J}＝${J * ONE}（毫升）`], 28, 'pri') + box(60, 330, 520, 54, [`水：${ONE}×${W}＝${W * ONE}（毫升）`], 28, 'blue'));
        g += h.g(half(v.ck), box(60, 226, 520, 70, [`${J * ONE}：${W * ONE} ＝ ${J}：${W} ✓`], 32, 'ok') + box(60, 314, 520, 70, [`${J * ONE}＋${W * ONE} ＝ ${ML} ✓`], 32, 'ok'));
        s += h.g(half(v.ml), g);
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
