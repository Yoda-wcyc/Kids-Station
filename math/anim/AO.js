/* anim/AO.js — 🎬 AO 小數配分數：先換成同一種（六下單元一）：0.6＋3/4 都換成小數或都換成分數；1/3 換成小數寫不完，就把小數換成分數；「一壺的 1/3」不是 1/3 公升。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const X0 = 60;
  const U = 390, TEA = 6 / 10 * U, MILK = 3 / 4 * U;          // 第一題：1 公升畫 390
  const W = 520, H1 = 44, YZ = [84, 192, 300], DX = W / 10;   // 第二題：放大三次，每次切 10 份
  const PW = 420;                                             // 第二題：1 切 6 份
  const L = 420, POT = 1.2 * L;                               // 第三題：1 公升畫 420
  const S = {
    id: 'AO', title: '小數配分數：先換成同一種', icon: '🧃', H: 400,
    key: { u: U, x0: X0, w: W, l: L },
    v0: { a: 0, as: 0, bad: 0, jn: 0, cut: 0, b: 0, z1: 0, z2: 0, c: 0, six: 0, put: 0, d: 0, wrong: 0, three: 0, eq: 0 },
    steps: [
      { t: '紅茶 0.6 公升，牛奶 [[3/4]] 公升，一共幾公升？一條切 10 份、一條切 4 份，每份不一樣大，不能直接數。', v: { a: 1 } },
      { t: '先換成同一種。[[3/4]] 是 3÷4＝0.75，不是把 3 和 4 接成 0.34。', v: { bad: 1 }, ms: 1200 },
      { t: '兩個都是小數，就能加了：0.6＋0.75＝1.35。', v: { bad: 0, jn: 1 }, ms: 2000 },
      { t: '都換成分數也可以。切成每份 [[1/20]]，12 份加 15 份是 27 份，[[27/20]] 也是 1.35。', v: { cut: 1 }, ms: 1600 },
      { t: '換一題：0.5＋[[1/3]]，[[1/3]] 是零點幾？切成 10 份來看，0.3 太少，0.4 太多。', v: { a: 0, jn: 0, cut: 0, b: 1 }, ms: 1400 },
      { t: '把中間那一格放大，再切 10 份，還是一樣：3 格太少，4 格太多。0.333… 永遠寫不完！', v: { z1: 1, z2: 1 }, ms: 3000 },
      { t: '所以改把 0.5 換成 [[1/2]]。都切成 6 份，3 份加 2 份是 5 份，剛好是 [[5/6]]。', v: { b: 0, z1: 0, z2: 0, c: 1, six: 1, put: 1 }, ms: 3400 },
      { t: '再看一種：一壺 1.2 公升，喝掉這壺的 [[1/3]]。這壺的 [[1/3]] 比 [[1/3]] 公升多，不能用 1.2 直接減 [[1/3]]！', v: { c: 0, six: 0, put: 0, d: 1, wrong: 1 }, ms: 1400 },
      { t: '把整壺切成 3 份，每份 0.4 公升。喝掉 1 份，剩下 2 份是 0.8 公升。', v: { wrong: 0, three: 1 }, ms: 1800 },
      { t: '剩下的是這壺的 [[2/3]]，所以用乘的：1.2×[[2/3]]＝0.8。先看清楚分數是「誰的」幾分之幾！', v: { eq: 1 }, ms: 1200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), gone = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      // 一排字和分數混在一起：[n, d]＝分數；x 是左邊，回傳 [內容, 寬]
      const wide = (s, z) => [...String(s)].reduce((n, c) => n + (/[\d. ]/.test(c) ? 0.6 : 1), 0) * z;
      const row = (x, y, z, items, o) => { let s = '', p = x; items.forEach(t => { if (Array.isArray(t)) { const w = Math.max(String(t[0]).length, String(t[1]).length) * z * 0.6 + 12; s += h.frac(p + w / 2, y - z * 0.36, t[0], t[1], Object.assign({ size: z }, o)); p += w; } else { const w = wide(t, z); s += T(p + w / 2, y, t, z, o); p += w; } }); return [s, p - x]; };
      const left = (x, y, z, items, o) => row(x, y, z, items, o)[0], mid = (x, y, z, items, o) => row(x - row(0, y, z, items, o)[1] / 2, y, z, items, o)[0];
      const box = (items, op) => h.g(op, h.rect(60, 324, 520, 66, { fill: C.priL, c: C.pri, rx: 12 }) + mid(320, 366, 27, items));
      let s = '';

      // ---- 第一題：0.6＋3/4 ----
      if (v.a > 0.01) {
        const one = gone(v.jn), j = c1(v.jn * 1.6 - 0.6), Y1 = 72, Y2 = 194, HT = 56;
        let g = h.g(one, left(X0, 54, 24, ['紅茶 0.6 公升']) + left(X0, 172, 24, ['牛奶 ', [3, 4], ' 公升'])
          + h.rect(X0, Y1, U, HT, { fill: C.paper }) + h.rect(X0, Y2, U, HT, { fill: C.paper }) + T(462, Y1 + 36, '1 公升', 24, { anchor: 'start' }) + T(462, Y2 + 36, '1 公升', 24, { anchor: 'start' }));
        const ty = h.lerp(Y1, 150, j), mx = h.lerp(X0, X0 + TEA, j), my = h.lerp(Y2, 150, j);
        g += h.rect(X0, ty, TEA, HT, { fill: C.priL }) + h.rect(mx, my, MILK, HT, { fill: C.blueL });
        for (let i = 1; i < 10; i++) g += h.line(X0 + U * i / 10, Y1, X0 + U * i / 10, Y1 + HT, { w: 1.5, op: one });
        for (let i = 1; i < 4; i++) g += h.line(X0 + U * i / 4, Y2, X0 + U * i / 4, Y2 + HT, { w: 1.5, op: one });
        if (v.cut > 0.01) for (let i = 1; i < 27; i++) g += h.line(X0 + U * i / 20, 150, X0 + U * i / 20, 150 + HT, { w: 1.5, op: c1(v.cut * 28 - i) });
        g += h.g(one, h.rect(X0, Y1, U, HT, { c: C.ink, w: 2.5 }) + h.rect(X0, Y2, U, HT, { c: C.ink, w: 2.5 }));
        g += h.rect(X0, ty, TEA, HT, { c: C.pri, w: 4 }) + h.rect(mx, my, MILK, HT, { c: C.blue, w: 4 });
        // 0.34 和 0.75 差多少
        const p34 = X0 + U * 0.34, p75 = X0 + U * 0.75;
        g += h.g(half(v.bad), h.line(p34, Y2 - 6, p34, Y2 + HT + 10, { c: C.no, w: 4, dash: '8 6' }) + T(p34, Y2 + HT + 34, '0.34 ✗', 24, { fill: C.no }) + h.line(p75, Y2 + HT + 2, p75, Y2 + HT + 10, { c: C.ok, w: 4 }) + T(p75, Y2 + HT + 34, '0.75 ✓', 24, { fill: C.ok })) + box([[3, 4], '＝3÷4＝0.75'], half(v.bad));
        // 接在一起
        const up = half(v.jn), dec = up * gone(v.cut), fr = up * half(v.cut), tx = X0 + TEA / 2, mx2 = X0 + TEA + 62;
        g += h.g(up, h.line(X0 + U, 94, X0 + U, 214, { c: C.no, w: 3, dash: '7 6' }) + T(X0 + U, 86, '1 公升', 24, { fill: C.no }) + T(tx, 100, '紅茶', 24) + T(mx2, 100, '牛奶', 24));
        g += h.g(dec, T(tx, 134, '0.6', 26) + T(mx2, 134, '0.75', 26) + h.span(X0, X0 + U * 1.35, 226, '1.35 公升', { down: 1, size: 26 })) + box(['0.6＋0.75＝1.35'], dec);
        g += h.g(fr, T(tx, 134, '12 份', 26) + T(mx2, 134, '15 份', 26) + h.span(X0, X0 + U * 1.35, 226, '27 份，每份 1/20 公升', { down: 1, size: 26 })) + box([[12, 20], '＋', [15, 20], '＝', [27, 20], '＝1.35'], fr);
        s += h.g(half(v.a), g);
      }

      // ---- 第二題（前半）：1/3 寫成小數寫不完 ----
      if (v.b > 0.01) {
        let g = left(16, 45, 24, ['找 ', [1, 3]]);
        const ends = [['0', '1'], ['0.3', '0.4'], ['0.33', '0.34']], tick = [['0.3', '0.4'], ['0.33', '0.34'], ['0.333', '0.334']];
        YZ.forEach((y, i) => {
          const op = [1, c1(v.z1 * 2.4 - 0.4), c1(v.z2 * 2.4 - 1.4)][i], x3 = X0 + W / 3, a = X0 + 3 * DX, b = a + DX;
          let r = i ? h.poly([[a, y - 108 + H1], [b, y - 108 + H1], [X0 + W, y], [X0, y]], { fill: C.purL, op: 0.7 }) : '';
          r += h.rect(X0, y, W, H1, { fill: C.paper }) + h.rect(X0, y, 3 * DX, H1, { fill: C.priL }) + h.rect(a, y, DX, H1, { fill: C.purL });
          for (let k = 1; k < 10; k++) r += h.line(X0 + k * DX, y, X0 + k * DX, y + H1, { w: 1.5 });
          r += h.rect(X0, y, W, H1, { c: C.ink, w: 2.5 }) + h.line(x3, y - 18, x3, y + H1, { c: C.no, w: 4 });
          r += T(X0 - 7, y + 30, ends[i][0], 22, { anchor: 'end' }) + T(X0 + W + 7, y + 30, ends[i][1], 22, { anchor: 'start' });
          r += T(a + 9, y - 7, tick[i][0], 22, { anchor: 'end' }) + T(b - 8, y - 7, tick[i][1], 22, { anchor: 'start' });
          if (!i) r += h.frac(x3, 36, 1, 3, { size: 24, fill: C.no });
          g += h.g(op, r);
        });
        g += h.g(gone(v.z1), T(320, 200, '0.3 太少，0.4 太多', 28)) + h.g(half(v.z2), T(320, 382, '每次放大都一樣，寫不完！', 26, { fill: C.no }));
        s += h.g(half(v.b), g);
      }

      // ---- 第二題（後半）：都切成 6 份 ----
      if (v.c > 0.01) {
        const on = c1(v.six * 3 - 1), go = c1(v.put * 3 - 2), Y = [72, 180, 300], HT = 44, P = PW / 6;
        let g = left(X0, 44, 24, ['0.5 換成 ', [1, 2]]) + left(X0, 154, 24, [[1, 3]]);
        [[0, 3, 2, C.priL, C.pri], [1, 2, 3, C.blueL, C.blue]].forEach(([i, n, big, fill, c]) => {
          g += h.rect(X0, Y[i], PW, HT, { fill: C.paper }) + h.rect(X0, Y[i], n * P, HT, { fill });
          for (let k = 1; k < 6; k++) g += h.line(X0 + k * P, Y[i], X0 + k * P, Y[i] + HT, k % (6 / big) ? { w: 1.5, dash: '6 5', op: on } : { w: 2.5 });
          g += h.rect(X0, Y[i], PW, HT, { c: C.ink, w: 2.5 }) + h.rect(X0, Y[i], n * P, HT, { c, w: 4 });
          g += h.g(on, left(504, Y[i] + 31, 26, [[n, 6]]));
        });
        // 搬到下面：3 份接 2 份
        let d = h.rect(X0, Y[2], PW, HT, { fill: C.paper });
        for (let k = 1; k < 6; k++) d += h.line(X0 + k * P, Y[2], X0 + k * P, Y[2] + HT, { w: 1.5 });
        g += h.g(on, T(X0, 280, '合起來', 24, { anchor: 'start' }) + d + h.rect(X0, Y[2], PW, HT, { c: C.ink, w: 2.5 }));
        [[0, 3, 0, C.priL, C.pri], [1, 2, 3, C.blueL, C.blue]].forEach(([i, n, at, fill, c]) => {
          const x = X0 + at * P * go, y = h.lerp(Y[i], Y[2], go); let q = h.rect(x, y, n * P, HT, { fill, c, w: 4 });
          for (let k = 1; k < n; k++) q += h.line(x + k * P, y, x + k * P, y + HT, { w: 1.5 });
          g += h.g(c1(go * 8), q);
        });
        g += h.g(half(go), left(504, Y[2] + 33, 34, [[5, 6]]) + T(X0 + PW / 2, 378, '3 份＋2 份＝5 份', 26));
        s += h.g(half(v.c), g);
      }

      // ---- 第三題：這壺的 1/3，不是 1/3 公升 ----
      if (v.d > 0.01) {
        const t = POT / 3, Y = 84, HT = 60, w = half(v.wrong), k = half(v.three);
        let g = T(X0, 40, '一壺 1.2 公升', 26, { anchor: 'start' }) + h.rect(X0, Y, POT, HT, { fill: C.okL }) + h.rect(X0, Y, t, HT, { fill: C.priL });
        [1, 2].forEach(i => { g += h.line(X0 + i * t, Y, X0 + i * t, Y + HT, { w: 2.5 }); });
        g += h.rect(X0, Y, POT, HT, { c: C.ink, w: 3 }) + h.rect(X0, Y, t, HT, { c: C.pri, w: 4 });
        const y2 = 236, th = L / 3;
        g += h.g(w, left(X0, 184, 24, ['這壺的 ', [1, 3]], { fill: C.pri }) + h.rect(X0, y2, L, HT, { fill: C.paper }) + h.rect(X0, y2, th, HT, { fill: C.noL }) + h.line(X0 + th, y2, X0 + th, y2 + HT) + h.line(X0 + 2 * th, y2, X0 + 2 * th, y2 + HT) + h.rect(X0, y2, L, HT, { c: C.ink, w: 2.5 }) + h.rect(X0, y2, th, HT, { c: C.no, w: 4 })
          + T(X0 + L + 12, y2 + 38, '1 公升', 24, { anchor: 'start' }) + left(X0, 340, 24, [[1, 3], ' 公升'], { fill: C.no })
          + h.line(X0 + t, Y + HT + 4, X0 + t, y2 + HT + 10, { c: C.pri, w: 3, dash: '7 6' }) + T(320, 384, '兩段不一樣長，不能直接減', 26));
        g += h.g(k, [0, 1, 2].map(i => T(X0 + (i + 0.5) * t, Y + 40, '0.4', 28)).join('') + h.span(X0 + 4, X0 + t - 4, 160, '喝掉 1 份', { down: 1, size: 24, c: C.pri }) + h.span(X0 + t + 4, X0 + POT - 4, 160, '剩 2 份，0.8 公升', { down: 1, size: 26, c: C.ok }));
        g += h.g(k * gone(v.eq), T(320, 270, '1.2÷3＝0.4', 28) + T(320, 314, '0.4×2＝0.8', 28));
        g += h.g(half(v.eq), mid(320, 264, 26, ['剩下這壺的 1－', [1, 3], '＝', [2, 3]])) + box(['1.2×', [2, 3], '＝0.8'], half(v.eq));
        s += h.g(half(v.d), g);
      }
      return s;
    },
    prac: [
      { q: '0.7＋[[4/5]]＝？', calc: { f: 'add', x: '0.7', y: [4, 5] }, opts: ['1.15', '1.5', '5.2', '[[11/15]]'], ans: 1,
        why: '[[4/5]]＝4÷5＝0.8，0.7＋0.8＝1.5。1.15 是把 [[4/5]] 接成 0.45；5.2 是接成 4.5；[[11/15]] 是把 [[7/10]] 和 [[4/5]] 的分子、分母各自相加。' },
      { q: '0.25＋[[2/3]] 剛好是多少？', calc: { f: 'add', x: '0.25', y: [2, 3] }, opts: ['0.91', '[[3/7]]', '[[11/12]]', '0.48'], ans: 2,
        why: '[[2/3]] 寫成小數寫不完，所以把 0.25 換成 [[1/4]]：[[3/12]]＋[[8/12]]＝[[11/12]]。0.91 把 [[2/3]] 當成 0.66，少了一點；[[3/7]] 是分子、分母各自相加；0.48 是把 [[2/3]] 接成 0.23。' },
      { q: '一瓶果汁 1.5 公升，喝掉這瓶的 [[2/5]]。剩下幾公升？', calc: { f: 'left', x: '1.5', y: [2, 5] }, opts: ['0.9 公升', '1.1 公升', '0.6 公升', '2.5 公升'], ans: 0,
        why: '剩下這瓶的 [[3/5]]：1.5×[[3/5]]＝0.9。1.1 是直接減 [[2/5]] 公升，可是 [[2/5]] 是「這瓶的」；0.6 是喝掉的；2.5 是用除的，剩下的不會比原來多。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AO = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
