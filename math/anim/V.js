/* anim/V.js — 🎬 V 分數除法：裡面有幾份（六上單元二）：6/7 裡有 3 個 2/7；3/4 切成 6/8，裡面有 6 個 1/8；1/2÷1/3＝3/6÷2/6＝1 又 1/2 份，剩的 1/6 是「半份」。三題的「1」一樣長（跟 W 段也一樣）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：巧克力切塊、一份裝一個藍托盤，格子照分數等比例畫。 */
(function (G) {
  'use strict';
  const X0 = 68, ONE = 504;   // 「1」的長度，7、8、6 等份都切得整
  const Y = 108, BH = 76, TABLE = 196;   // 巧克力條的上緣、高；桌面
  const P1 = { a: [6, 7], b: [2, 7] }, P2 = { a: [3, 4], b: [1, 8] }, P3 = { a: [1, 2], b: [1, 3] };
  const S = {
    id: 'V', title: '分數除法：裡面有幾份', icon: '🍫', H: 344, look: 2,
    key: { x0: X0, one: ONE, p: [P1, P2, P3] },   // test 用小格子重數
    v0: { sc: 1, a: 0, sv: 0, cut: 0, cmp: 0, one: 0, hf: 0, bad: 0, end: 0 },
    steps: [
      { t: '6÷2 是問：6 個裡面，每 2 個一份，有幾份？數一數，有 3 份。', v: { a: 1 }, ms: 2800, lin: ['a'] },
      { t: '[[6/7]] 是 6 個 [[1/7]]，[[2/7]] 是 2 個 [[1/7]]。一樣是 6÷2，有 3 份！', v: { sv: 1 }, ms: 2400, lin: ['sv'] },
      { t: '[[3/4]] 裡面有幾個 [[1/8]]？格子不一樣大，不能直接拿分子算 3÷1。', v: { sc: 2 }, ms: 2800, lin: ['sc'] },
      { t: '把每一格再切成 2 格，[[3/4]] 變成 [[6/8]]。格子一樣大就能數了：有 6 份。', v: { cut: 1 }, ms: 4600, lin: ['cut'] },
      { t: '商是 6，比 [[3/4]] 還大，不奇怪！6 是「幾份」，每份越小，份數就越多。', v: { cmp: 1 }, ms: 2400, lin: ['cmp'] },
      { t: '再看 [[1/2]]÷[[1/3]]。先通分變成 [[3/6]] 和 [[2/6]]，格子就一樣大了。', v: { sc: 3 }, ms: 3600, lin: ['sc'] },
      { t: '一份要 2 格。3 格裡先拿走 2 格，是 1 份，還剩 1 格。', v: { one: 1 }, ms: 3000, lin: ['one'] },
      { t: '一份有 2 格，剩下 1 格就是半份。所以 3÷2＝[[3/2]]，是 1 又 [[1/2]] 份。', v: { hf: 1 }, ms: 2000, lin: ['hf'] },
      { t: '小心！剩的 1 格是 [[1/6]]，但不能說 1 又 [[1/6]] 份，因為算幾份要跟「一份」比。', v: { bad: 1 }, ms: 2200, lin: ['bad'] },
      { t: '記住：先通分，讓格子一樣大，再用分子÷分子，就知道裡面有幾份。', v: { end: 1 }, ms: 4000, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), seg = (p, a, b) => E(at(p, a, b)), px = n => X0 + ONE * n;
      const tx = (s, fill, z) => h.math(0, 0, s, { size: z || 38, fill });
      const lab = (x, y, s, p) => h.pop(x, y + BH / 2, p, h.math(0, 10.5, s, { size: 32 }));
      // 一塊巧克力（橘）；一份＝藍色托盤
      const choc = (x, y, w, s, p, fill) => h.rect(x, y, w, BH, { fill: fill || C.priL, c: C.ink, w: 3, rx: 6 }) + h.rect(x + 6, y + 6, w - 12, BH - 12, { c: fill ? C.blue : C.pri, w: 2, rx: 4 }) + (s ? lab(x + w / 2, y, s, p) : '');
      const tray = (x, y, w, op, dash) => h.path(`M${(x + 3).toFixed(1)} ${(y + 46).toFixed(1)}V${(y + BH + 9).toFixed(1)}H${(x + w - 3).toFixed(1)}V${(y + 46).toFixed(1)}`, { c: C.blue, w: 7, op, dash });
      const rest = (n, y) => h.rect(px(n), y, ONE * (1 - n), BH, { c: C.mute, w: 3, dash: '8 8', rx: 6 });
      const knife = (x, y) => h.path(`M${x} ${y}V${y - 58}H${x + 17}V${y - 16}Z`, { fill: C.paper, c: C.ink, w: 3 }) + h.rect(x, y - 92, 17, 34, { fill: C.pur, c: C.ink, w: 3, rx: 5 });
      // 一大塊切成 n 小塊：p 0→1 一刀一刀切到底，切完才換小塊的標籤（q 彈出）
      const slab = (x, y, w, n, p, whole, part, q, fill) => {
        if (p >= 1) return Array.from({ length: n }, (_, i) => choc(x + i * w / n, y, w / n, part, q, fill)).join('');
        let g = choc(x, y, w, p > 0 ? '' : whole, 1, fill);
        for (let i = 1; i < n; i++) { const k = at(p * (n - 1), i - 1, i), X = x + i * w / n; if (k > 0) g += h.line(X, y, X, y + BH * k, { w: 4 }) + (k < 1 ? knife(X, y + BH * k) : ''); }
        return g;
      };
      const brace = (n, s, p) => p > 0 ? h.g(at(p, 0, 0.3), h.path(`M${X0 + 2} ${Y - 6}V${Y - 14}H${px(n) - 2}V${Y - 6}`, { c: C.ink, w: 4 })) + h.pop((X0 + px(n)) / 2, Y - 55, p, tx(s, C.ink, 34)) : '';
      const scene = k => (v.sc <= k ? at(v.sc, k - 0.97, k - 0.92) : 1 - at(v.sc, k, k + 0.035));
      let s = h.band(TABLE, C.purL) + h.line(-900, TABLE, 1540, TABLE, { c: C.pur, w: 4 }), g = '';

      // ① 6 塊，每 2 塊裝一盤 → 靠攏接成 6/7，還是 3 份
      const o1 = scene(1);
      if (o1 > 0) {
        const u = ONE / 7, pair = seg(v.a, 0.35, 0.55), join = seg(v.sv, 0.06, 0.32), old = 1 - at(v.sv, 0, 0.1);
        const cx = i => h.lerp(h.lerp(70 + i * 100, 128 + Math.floor(i / 2) * 192 + (i % 2 ? 38 : -38), pair), X0 + (i + 0.5) * u, join);
        g = h.g(at(v.sv, 0.3, 0.4), rest(6 / 7, Y));
        for (let i = 0; i < 6; i++) { const p = at(v.a, i * 0.05, i * 0.05 + 0.1); g += h.g(at(p, 0, 0.5), choc(cx(i) - u / 2, Y - 30 * (1 - E(p)), u, '[[1/7]]', at(v.sv, 0.34 + i * 0.03, 0.44 + i * 0.03))); }
        for (let k = 0; k < 3; k++) { const p = at(v.a, 0.56 + k * 0.1, 0.66 + k * 0.1), x = cx(k * 2) - u / 2; g += h.g(p, tray(x, Y, cx(k * 2 + 1) + u / 2 - x)) + h.pop((cx(k * 2) + cx(k * 2 + 1)) / 2, 236, p, tx(`第 ${k + 1} 份`, C.blue, 34)); }
        g += h.g(old, h.pop(320, 66, at(v.a, 0.2, 0.4), tx('6 個，每 2 個一份', C.ink, 40)) + h.pop(320, 306, at(v.a, 0.88, 1), tx('6÷2＝3', C.ink, 48)));
        g += brace(6 / 7, '[[6/7]]', at(v.sv, 0.5, 0.68)) + h.pop(320, 310, at(v.sv, 0.75, 0.95), tx('[[6/7]]÷[[2/7]]＝6÷2＝3', C.ink, 36));
        s += h.g(o1, g);
      }

      // ② 3/4 裡有幾個 1/8：大小不一樣 → 每格再切一刀 → 一份一份數；最後跟「每份 1/4」比
      const o2 = scene(2);
      if (o2 > 0) {
        const q = ONE / 4, e = ONE / 8, t = v.sc - 1, old = 1 - at(v.cut, 0, 0.05), cm = seg(v.cmp, 0.08, 0.4), out = 1 - at(v.cmp, 0, 0.08), ct = at(v.cut, 0.08, 0.44) * 3, by = h.lerp(Y, 120, cm);
        g = '';
        if (v.cmp > 0) { const y1 = h.lerp(Y, 14, cm); let b = rest(0.75, y1); for (let i = 0; i < 3; i++) b += choc(X0 + i * q, y1, q, '[[1/4]]', at(v.cmp, 0.42, 0.55)) + tray(X0 + i * q, y1, q); g += h.g(at(v.cmp, 0.08, 0.14), b) + h.pop(px(0.875), y1 + 52, at(v.cmp, 0.5, 0.65), h.text(0, 0, '3 份', { size: 40, fill: C.blue })); }
        let b = rest(0.75, by), cnt = '';
        for (let i = 0; i < 3; i++) b += slab(X0 + i * q, by, q, 2, at(ct, i, i + 1), '[[1/4]]', '[[1/8]]', at(v.cut, 0.12 + (i + 1) * 0.12, 0.2 + (i + 1) * 0.12));
        for (let i = 0; i < 6; i++) { const p = at(v.cut, 0.56 + i * 0.05, 0.61 + i * 0.05); b += tray(X0 + i * e, by, e, p); cnt += h.pop(X0 + (i + 0.5) * e, 234, p, tx(String(i + 1), C.blue, 34)); }
        g += b + h.g(out, cnt);
        g += h.g(1 - at(v.cut, 0, 0.05), brace(0.75, '[[3/4]]', at(t, 0.12, 0.28))) + h.g(out, brace(0.75, '[[3/4]]＝[[6/8]]', at(v.cut, 0.5, 0.58)));
        // 一份：1/8 那塊推上去跟 1/4 比
        const py = h.lerp(h.lerp(256, Y + BH + 8, seg(t, 0.36, 0.56)), 256, seg(v.cut, 0.42, 0.52));
        g += h.g(out * at(t, 0.2, 0.26), choc(X0, py, e, '[[1/8]]', 1, C.blueL) + h.text(X0 + e + 46, py + 50, '一份', { size: 34, fill: C.blue }));
        g += h.g(old, h.pop(334, 278, at(t, 0.3, 0.42), tx('[[3/4]]÷[[1/8]]', C.ink, 40)) + h.pop(520, 278, at(t, 0.72, 0.88), tx('3÷1 ✗', C.no, 44)));
        g += h.g(out, h.pop(425, 304, at(v.cut, 0.88, 0.98), tx('[[3/4]]÷[[1/8]]＝[[6/8]]÷[[1/8]]＝6', C.ink, 36)));
        g += h.pop(px(0.875), 172, at(v.cmp, 0.62, 0.78), h.text(0, 0, '6 份', { size: 40, fill: C.blue })) + h.pop(320, 290, at(v.cmp, 0.8, 1), tx('每份越小，份數越多', C.ink, 42));
        s += h.g(o2, g);
      }

      // ③ 1/2 裡有幾個 1/3：切成一樣大的 1/6 → 裝滿 1 盤，剩的 1 格只裝半盤
      const o3 = scene(3);
      if (o3 > 0) {
        const u = ONE / 6, t = v.sc - 2, end = v.end > 0, k1 = end ? at(v.end, 0.24, 0.48) : at(t, 0.36, 0.6), k2 = end ? at(v.end, 0.5, 0.62) : at(t, 0.64, 0.76), F2 = X0 + 222, LY = 216;
        const q1 = end ? at(v.end, 0.48, 0.55) : at(t, 0.6, 0.68), q2 = end ? at(v.end, 0.62, 0.7) : at(t, 0.76, 0.84), fly = i => end ? 0 : seg(v.one, [0.08, 0.32, 0.64][i], [0.3, 0.54, 0.86][i]), got = fly(1) >= 1;
        const old = 1 - at(v.end, 0, 0.06), one0 = 1 - at(v.one, 0, 0.06), hf = at(v.hf, 0, 0.3) * old;
        g = rest(0.5, Y);
        if (!end && v.one > 0) for (let i = 0; i < 3; i++) g += h.g(fly(i) > 0 ? 0.55 : 1, choc(X0 + i * u, Y, u, '[[1/6]]', fly(i) > 0 && fly(i) < 1 ? 0 : 1));
        else g += slab(X0, Y, ONE / 2, 3, k1, '[[1/2]]', '[[1/6]]', q1);
        // 一份的托盤：先放樣子（藍），巧克力（橘）蓋上去
        let low = fly(0) >= 1 ? '' : !end && v.one > 0 ? choc(X0, LY, u, '[[1/6]]', fly(0) > 0 ? 0 : 1, C.blueL) : slab(X0, LY, 2 * u, 2, k2, '[[1/3]]', '[[1/6]]', q2, C.blueL);
        if (!end && v.one > 0 && !got) low += choc(X0 + u, LY, u, '[[1/6]]', fly(1) > 0 ? 0 : 1, C.blueL);
        g += low;
        for (let i = 0; i < 3; i++) { const f = fly(i); if (f > 0) g += choc(h.lerp(X0 + i * u, i < 2 ? X0 + i * u : F2, f), h.lerp(Y, LY, f), u, '[[1/6]]', 1); }
        g += tray(X0, LY, 2 * u) + h.g(hf, tray(F2, LY, 2 * u) + h.rect(F2 + u + 2, LY + 2, u - 8, BH - 4, { c: C.blue, w: 3, dash: '8 7', rx: 6 }));
        g += h.text(X0 + u, 336, got ? '1 份' : '一份', { size: 34, fill: C.blue, op: end ? at(v.end, 0.06, 0.12) : 1 - at(v.bad, 0, 0.06) });
        g += h.g(one0, brace(0.5, '[[1/2]]＝[[3/6]]', at(t, 0.68, 0.78)) + h.pop(334, 268, at(t, 0.84, 0.94), tx('[[1/3]]＝[[2/6]]', C.blue, 40)));
        g += h.g(1 - at(v.hf, 0, 0.12), h.pop(F2 + u / 2, 336, at(v.one, 0.86, 1), tx('剩 1 格', C.pri, 34))) + h.g(1 - at(v.bad, 0, 0.06), h.pop(F2 + u, 336, at(v.hf, 0.25, 0.45), tx('半份', C.blue, 34)));
        g += h.g(1 - at(v.bad, 0, 0.08), h.pop(320, 66, at(v.hf, 0.5, 0.7), tx('3÷2＝[[3/2]]', C.ink, 40))) + h.g(old, h.pop(546, 266, at(v.hf, 0.75, 1), tx('1 又 [[1/2]] 份', C.blue, 34)));
        // 剩的 1 格跟整條比是 1/6，跟一份比才是半份
        g += h.g(old, h.rect(X0 + 2 * u - 2, Y - 2, u + 4, BH + 4, { c: C.no, w: 6, rx: 8, op: at(v.bad, 0.3, 0.45) }) + h.g(at(v.bad, 0.05, 0.2), h.path(`M${X0} ${Y - 6}V${Y - 14}H${px(1)}V${Y - 6}`, { c: C.no, w: 4 })) + h.pop(180, 76, at(v.bad, 0.1, 0.28), tx('整條是 1', C.no, 36)) + h.pop(456, 60, at(v.bad, 0.5, 0.7), tx('1 又 [[1/6]] 份 ✗', C.no, 34)) + h.pop(550, 334, at(v.bad, 0.78, 1), tx('✓', C.ok, 42)));
        // 記住：重切一次，再拿分子來除
        g += h.pop(446, Y + 52, at(v.end, 0.1, 0.2), tx('先通分', C.pri, 44)) + brace(0.5, '[[3/6]]', at(v.end, 0.5, 0.6)) + h.pop(280, 268, at(v.end, 0.68, 0.76), tx('[[2/6]]', C.blue, 34));
        g += h.pop(460, 240, at(v.end, 0.76, 0.86), tx('再 分子÷分子', C.ink, 40)) + h.pop(460, 308, at(v.end, 0.88, 1), tx('3÷2＝[[3/2]] 份', C.ink, 36));
        s += h.g(o3, g);
      }
      return s;
    },
    prac: [
      { q: '[[2/3]]÷[[1/4]]＝？', calc: { f: 'div', a: [2, 3], b: [1, 4] }, opts: ['[[1/6]]', '[[8/3]]', '[[3/8]]', '2'], ans: 1,
        why: '先通分：[[8/12]]÷[[3/12]]＝8÷3＝[[8/3]]。[[1/6]] 是直接相乘，不是相除；[[3/8]] 是被除數和除數放反了；2 是沒通分就拿分子算 2÷1，格子不一樣大不能這樣數。' },
      { q: '果汁有 [[9/10]] 公升，每 [[3/20]] 公升倒一杯。可以倒幾杯？', calc: { f: 'div', a: [9, 10], b: [3, 20] }, fields: [{ suf: '杯' }], ans: [6],
        why: '先通分：[[9/10]]＝[[18/20]]，18 個 [[1/20]] 裡，每 3 個倒一杯：18÷3＝6 杯。寫 3 是沒通分就算 9÷3，格子不一樣大。' },
      { q: '水有 [[3/4]] 公升，每 [[1/2]] 公升裝一瓶。可以裝幾瓶？（不滿一瓶，就看是幾分之幾瓶）', calc: { f: 'mixed', a: [3, 4], b: [1, 2] }, opts: ['1 又 [[1/4]] 瓶', '3 瓶', '[[2/3]] 瓶', '1 又 [[1/2]] 瓶'], ans: 3,
        why: '[[1/2]]＝[[2/4]]，3÷2＝1 又 [[1/2]] 瓶。剩下的水是 [[1/4]] 公升，但一瓶要 [[2/4]] 公升，所以是半瓶，不是 [[1/4]] 瓶。3 瓶是沒通分就算 3÷1；[[2/3]] 瓶是放反了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.V = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
