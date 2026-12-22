/* anim/V.js — 🎬 V 分數除法：裡面有幾份（六上單元二）：6/7 裡有 3 個 2/7；3/4 切成 6/8，裡面有 6 個 1/8；1/2÷1/3＝3/6÷2/6＝1 又 1/2 份，剩的 1/6 是「半份」。三題的「1」一樣長（跟 W 段也一樣）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const X0 = 68, ONE = 504;   // 「1」的長度，7、8、6 等份都切得整
  const P1 = { a: [6, 7], b: [2, 7] }, P2 = { a: [3, 4], b: [1, 8] }, P3 = { a: [1, 2], b: [1, 3] };
  const S = {
    id: 'V', title: '分數除法：裡面有幾份', icon: '🍫', H: 404,
    key: { x0: X0, one: ONE, p: [P1, P2, P3] },   // test 用小格子重數
    v0: { a: 0, sv: 0, b: 0, cut: 0, cmp: 0, c: 0, six: 0, one: 0, hf: 0, bad: 0, end: 0 },
    steps: [
      { t: '6÷2 是問：6 個裡面，每 2 個一份，有幾份？數一數，有 3 份。', v: { a: 1 } },
      { t: '[[6/7]] 是 6 個 [[1/7]]，[[2/7]] 是 2 個 [[1/7]]。一樣是 6÷2，有 3 份！', v: { sv: 1 }, ms: 1600 },
      { t: '[[3/4]] 裡面有幾個 [[1/8]]？格子不一樣大，不能直接拿分子算 3÷1。', v: { a: 0, sv: 0, b: 1 }, ms: 1400 },
      { t: '把每一格再切成 2 格，[[3/4]] 變成 [[6/8]]。格子一樣大就能數了：有 6 份。', v: { cut: 1 }, ms: 1800 },
      { t: '商是 6，比 [[3/4]] 還大，不奇怪！6 是「幾份」，每份越小，份數就越多。', v: { cmp: 1 }, ms: 1400 },
      { t: '再看 [[1/2]]÷[[1/3]]。先通分變成 [[3/6]] 和 [[2/6]]，格子就一樣大了。', v: { b: 0, cut: 0, cmp: 0, c: 1, six: 1 }, ms: 2000 },
      { t: '一份要 2 格。3 格裡先拿走 2 格，是 1 份，還剩 1 格。', v: { one: 1 }, ms: 1600 },
      { t: '一份有 2 格，剩下 1 格就是半份。所以 3÷2＝[[3/2]]，是 1 又 [[1/2]] 份。', v: { hf: 1 }, ms: 1400 },
      { t: '小心！剩的 1 格是 [[1/6]]，但不能說 1 又 [[1/6]] 份，因為算幾份要跟「一份」比。', v: { bad: 1 }, ms: 1400 },
      { t: '記住：先通分，讓格子一樣大，再用分子÷分子，就知道裡面有幾份。', v: { c: 0, six: 0, one: 0, hf: 0, bad: 0, end: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      // 一行算式：字串照寫，[分子, 分母] 畫成上下排的分數；y＝分數線的高度
      const wd = (s, z) => [...String(s)].reduce((a, c) => a + (c === ' ' ? 0.35 : /[×÷]/.test(c) ? 0.9 : c < '\x7f' ? 0.58 : 1) * z, 0);
      const row = (x, y, ps, z, k) => {
        const w = ps.map(p => Array.isArray(p) ? Math.max(wd(p[0], z), wd(p[1], z)) + z * 0.4 : wd(p, z)), o = k ? { fill: C[k] } : {};
        let a = x - w.reduce((m, n) => m + n, 0) / 2;
        return ps.map((p, i) => { const c = a + w[i] / 2, r = w[i] / 2 - z * 0.08; a += w[i]; return Array.isArray(p) ? T(c, y - z * 0.25, p[0], z, o) + h.line(c - r, y, c + r, y, { c: k ? h.T[k] : C.ink, w: 2.5 }) + T(c, y + z * 0.95, p[1], z, o) : T(c, y + z * 0.35, p, z, o); }).join('');
      };
      const box = (y, ht, ps, z, k, x, w) => h.rect(x || 40, y, w || 560, ht, { fill: C[k + 'L'], c: C[k], rx: 12 }) + row((x || 40) + (w || 560) / 2, y + ht / 2, ps, z);
      const px = n => X0 + ONE * n;
      let s = '', g = '';

      // ① 6÷2 → 6/7÷2/7
      if (v.a > 0.01) {
        const Y = 142, u = ONE / 7;
        for (let i = 0; i < 6; i++) { const cx = X0 + (i + 0.5) * u; g += h.rect(X0 + i * u, Y, u, 64, { fill: Math.floor(i / 2) % 2 ? C.blueL : C.priL, c: C.ink }) + h.circ(cx, Y + 32, 15, { fill: Math.floor(i / 2) % 2 ? C.blue : C.pri, op: off(v.sv) }) + h.frac(cx, Y + 31, 1, 7, { size: 24, op: half(v.sv) }); }
        g += h.g(half(v.sv), h.rect(X0 + 6 * u, Y, u, 64, { c: C.mute, dash: '6 5' }) + h.span(X0, X0 + ONE, 130, '1', { size: 26 }));
        for (let k = 0; k < 3; k++) g += h.span(X0 + k * 2 * u + 5, X0 + (k + 1) * 2 * u - 5, 218, `第 ${k + 1} 份`, { down: 1, size: 24, c: k % 2 ? C.blue : C.pri });
        g += h.g(off(v.sv), T(320, 70, '6÷2＝3', 40) + box(300, 64, ['每 2 個一份，有 3 份'], 28, 'pri'));
        g += h.g(half(v.sv), row(320, 52, [P1.a, '÷', P1.b, '＝3'], 32) + box(294, 76, ['6 個 ', [1, 7], '÷ 2 個 ', [1, 7], '＝ 6÷2 ＝ 3'], 27, 'pri'));
        s += h.g(half(v.a), g);
      }

      // ② 3/4÷1/8
      if (v.b > 0.01) {
        const Y = 142, q = ONE / 4, e = ONE / 8, ct = v.cut;
        g = h.span(X0, X0 + ONE, 130, '1', { size: 26 });
        for (let i = 0; i < 4; i++) g += h.rect(X0 + i * q, Y, q, 64, { fill: i < 3 ? C.priL : 'none', c: i < 3 ? C.ink : C.mute, dash: i < 3 ? '' : '6 5' }) + (i < 3 ? h.frac(X0 + (i + 0.5) * q, Y + 31, 1, 4, { size: 24, op: off(ct) }) : '');
        for (let i = 0; i < 4; i++) g += h.line(X0 + (i + 0.5) * q, Y, X0 + (i + 0.5) * q, Y + 64 * c1(ct * 2), { w: 2, op: ct, dash: i < 3 ? '' : '6 5', c: i < 3 ? C.ink : C.mute });
        for (let i = 0; i < 6; i++) g += h.frac(X0 + (i + 0.5) * e, Y + 31, 1, 8, { size: 24, op: half(ct) }) + h.span(X0 + i * e + 4, X0 + (i + 1) * e - 4, 218, i + 1, { down: 1, size: 26, c: C.blue, op: half(ct) });
        g += h.g(off(ct), h.rect(X0, 226, e, 64, { fill: C.blueL, c: C.blue, w: 3 }) + h.frac(X0 + e / 2, 257, 1, 8, { size: 24 }) + T(X0 + e + 16, 267, '一份只有這麼大', 26, { anchor: 'start' }) + row(320, 52, [P2.a, '÷', P2.b, '＝？'], 32) + box(318, 66, ['✗ 3÷1＝3　格子不一樣大'], 28, 'no'));
        g += h.g(half(ct), row(320, 52, [P2.a, '÷', P2.b, '＝', [6, 8], '÷', [1, 8], '＝6'], 32) + box(294, 76, ['6 個 ', [1, 8], '÷ 1 個 ', [1, 8], '＝ 6÷1 ＝ 6'], 27, 'pri'));
        s += h.g(half(v.b) * off(v.cmp), g);
        // 同一條 3/4，每份大一點、小一點
        g = '';
        [[4, 3], [8, 6]].forEach(([d, n], k) => {
          const y = 84 + k * 138, w = ONE / d;
          g += row(X0 + ONE * 0.375, y - 38, [P2.a, ' 裡，每份 ', [1, d]], 26) + h.rect(px(0.75), y, ONE / 4, 50, { c: C.mute, dash: '6 5' });
          for (let i = 0; i < n; i++) g += h.rect(X0 + i * w, y, w, 50, { fill: i % 2 ? C.blueL : C.priL, c: C.ink }) + T(X0 + (i + 0.5) * w, y + 34, i + 1, 26);
          g += T(px(0.875), y + 35, `${n} 份`, 30);
        });
        s += h.g(half(v.b) * half(v.cmp), g + box(316, 60, ['每份越小，份數越多'], 30, 'pri'));
      }

      // ③ 1/2÷1/3
      if (v.c > 0.01) {
        const Y = 118, u = ONE / 6, sx = half(v.six), on = half(v.one), hf = half(v.hf);
        g = row(320, 46, [P3.a, '÷', P3.b, '＝', [3, 6], '÷', [2, 6]], 30) + h.span(X0, X0 + ONE, 110, '1', { size: 24 });
        for (let i = 0; i < 6; i++) g += h.rect(X0 + i * u, Y, u, 60, { fill: i < 3 ? C.priL : 'none' }) + (i ? h.line(X0 + i * u, Y, X0 + i * u, Y + 60, { c: i <= 3 ? C.ink : C.mute, w: 2, op: i === 3 ? 1 : sx, dash: i > 3 ? '6 5' : '' }) : '') + (i < 3 ? h.frac(X0 + (i + 0.5) * u, Y + 29, 1, 6, { size: 24, op: sx }) : '');
        g += h.rect(X0, Y, ONE, 60, { c: C.mute, dash: '6 5' }) + h.rect(X0, Y, 3 * u, 60, { c: C.ink, w: 3 });
        // 下面：一份＝2 格的框；第 1 份裝滿，剩的 1 格放進第 2 個框
        const FY = 208, FX = i => X0 + i * 200, cell = (x, k, op) => h.g(op, h.rect(x, FY, u, 56, { fill: C[k + 'L'], c: C[k], w: 2 }) + h.frac(x + u / 2, FY + 27, 1, 6, { size: 24 }));
        g += cell(FX(0), v.one > 0.5 ? 'pri' : 'blue', sx) + cell(FX(0) + u, v.one > 0.5 ? 'pri' : 'blue', sx) + h.rect(FX(0) - 3, FY - 3, 2 * u + 6, 62, { c: C.blue, w: 4, rx: 5 });
        g += T(FX(0) + u, 296, v.one > 0.5 ? '1 份' : '一份', 26, { fill: C.blue }) + h.g(off(v.one), row(420, FY + 28, ['一份是 ', [1, 3], '＝', [2, 6]], 26));
        g += cell(FX(1), 'pri', on) + h.rect(FX(1) - 3, FY - 3, 2 * u + 6, 62, { c: C.blue, w: 4, rx: 5, dash: '9 6', op: hf }) + T(FX(1) + u / 2, 296, '剩 1 格', 24, { op: on * off(v.hf) }) + T(FX(1) + u, 296, '半份', 26, { fill: C.blue, op: hf });
        g += h.g(sx * off(v.one), box(318, 72, ['3 個 ', [1, 6], '÷ 2 個 ', [1, 6], '＝ 3÷2'], 27, 'pri')) + h.g(on * off(v.hf), box(318, 72, ['3 格裡：1 份，還剩 1 格'], 28, 'pri'));
        g += h.g(hf * off(v.bad), row(528, FY + 28, ['1 又 ', [1, 2], ' 份'], 26) + box(318, 72, ['3÷2 ＝ ', [3, 2], '＝ 1 又 ', [1, 2], '（份）'], 28, 'pri'));
        g += h.g(half(v.bad), box(310, 82, ['✗ 1 又 ', [1, 6], ' 份'], 27, 'no', 24, 230) + box(310, 82, ['2 格裡的 1 格是 ', [1, 2], ' 份'], 26, 'ok', 270, 346));
        s += h.g(half(v.c), g);
      }

      // 最後：三題排在一起
      g = [[P1.a, '÷', P1.b, '＝6÷2＝3'], [P2.a, '÷', P2.b, '＝', [6, 8], '÷', [1, 8], '＝6'], [P3.a, '÷', P3.b, '＝', [3, 6], '÷', [2, 6], '＝', [3, 2]]].map((r, i) => row(320, 52 + i * 88, r, 32)).join('');
      s += h.g(half(v.end), g + box(312, 72, ['先通分，再用 分子÷分子'], 32, 'pri'));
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
