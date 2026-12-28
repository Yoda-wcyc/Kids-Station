/* anim/AO.js — 🎬 AO 小數配分數：先換成同一種（六下單元一）：0.6＋3/4 都換成小數或都換成分數；1/3 換成小數寫不完，就把小數換成分數；「一壺的 1/3」不是 1/3 公升。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：紅茶、牛奶真的倒進杯子，高度就是多少；倒在一起、切開、放大，最後從水壺倒出 1 份。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const X0 = 60;
  const U = 390, TEA = 6 / 10 * U, MILK = 3 / 4 * U;          // 第一題：1 公升畫 390
  const W = 520, H1 = 34, YZ = [79, 168, 257], DX = W / 10;   // 第二題：放大三次，每次切 10 份
  const PW = 420;                                             // 第二題：1 切 6 份
  const L = 420, POT = 1.2 * L;                               // 第三題：1 公升畫 420
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a)), off = (p, a = 0, b = 0.06) => 1 - seg(p, a, b);
  const S = {
    id: 'AO', title: '小數配分數：先換成同一種', icon: '🧃', H: 384, look: 2,
    key: { u: U, x0: X0, w: W, l: L },
    v0: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, i: 0, j: 0, k: 0 },   // 一步一個變數，0→1 演完那一步
    steps: [
      { t: '紅茶 0.6 公升，牛奶 [[3/4]] 公升，一共幾公升？一條切 10 份、一條切 4 份，每份不一樣大，不能直接數。', v: { a: 1 }, ms: 4400, lin: ['a'] },
      { t: '先換成同一種。[[3/4]] 是 3÷4＝0.75，不是把 3 和 4 接成 0.34。', v: { b: 1 }, ms: 3400, lin: ['b'] },
      { t: '兩個都是小數，就能加了：0.6＋0.75＝1.35。', v: { c: 1 }, ms: 4600, lin: ['c'] },
      { t: '都換成分數也可以。切成每份 [[1/20]]，12 份加 15 份是 27 份，[[27/20]] 也是 1.35。', v: { d: 1 }, ms: 4000, lin: ['d'] },
      { t: '換一題：0.5＋[[1/3]]，[[1/3]] 是零點幾？切成 10 份來看，0.3 太少，0.4 太多。', v: { e: 1 }, ms: 3400, lin: ['e'] },
      { t: '把中間那一格放大，再切 10 份，還是一樣：3 格太少，4 格太多。0.333… 永遠寫不完！', v: { f: 1 }, ms: 5000, lin: ['f'] },
      { t: '所以改把 0.5 換成 [[1/2]]。都切成 6 份，3 份加 2 份是 5 份，剛好是 [[5/6]]。', v: { g: 1 }, ms: 5000, lin: ['g'] },
      { t: '再看一種：一壺 1.2 公升，喝掉這壺的 [[1/3]]。這壺的 [[1/3]] 比 [[1/3]] 公升多，不能用 1.2 直接減 [[1/3]]！', v: { i: 1 }, ms: 4200, lin: ['i'] },
      { t: '把整壺切成 3 份，每份 0.4 公升。喝掉 1 份，剩下 2 份是 0.8 公升。', v: { j: 1 }, ms: 5000, lin: ['j'] },
      { t: '剩下的是這壺的 [[2/3]]，所以用乘的：1.2×[[2/3]]＝0.8。先看清楚分數是「誰的」幾分之幾！', v: { k: 1 }, ms: 3400, lin: ['k'] }
    ],
    draw(v, h) {
      const C = h.C, mix = h.lerp;
      // 一行彩色算式：[字, 色]…；y＝字的底線，p 0→1 彈出來
      const eq = (x, y, z, ps, p) => { let a = -ps.reduce((n, q) => n + h.mathW(q[0], z) + 4, -4) / 2; return h.pop(x, y - z * 0.36, p, ps.map(([s, fill]) => { const o = h.math(a, z * 0.36, s, { size: z, fill, anchor: 'start' }); a += h.mathW(s, z) + 4; return o; }).join('')); };
      const low = (ps, p, z = 46) => eq(320, 359, z, ps, p), lowF = (ps, p) => eq(320, 356, 36, ps, p);   // lowF＝有分數的
      const F = (n, d) => `[[${n}/${d}]]`;
      let s = h.band(0, C.okL) + h.band(300, C.paper) + h.line(-900, 300, 1540, 300, { w: 4 });

      // 直立的杯子：液體照原來的長度（1 公升＝390 或 420）橫著算，轉 90 度立起來，高度就是多少。raw＝轉直，at＝擺到哪、歪幾度
      const B = 288, raw = (inner, k, ht) => h.g(1, inner, `matrix(0 ${-k} ${k} 0 ${(-(10 + ht / 2) * k).toFixed(1)} ${(X0 * k).toFixed(1)})`), at = (x, y, deg, op, inner) => h.g(op, inner, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      const glass = (w, H, liq) => { const d = `L${-w / 2} ${-H}V0H${w / 2}V${-H}L${w / 2 + 7} ${-H - 12}`, m = `M${-w / 2 - 7} ${-H - 12}`; return h.path(m + d + 'Z', { fill: C.paper }) + liq + h.path(m + d, { c: C.ink, w: 5 }); };
      const stream = (x1, y1, x2, y2, c, op) => h.path(`M${x1} ${y1}Q${x2} ${y1} ${x2} ${y2}`, { c, w: 9, op });

      // ---- 第一題：紅茶 0.6、牛奶 3/4，各倒進 1 公升的杯子 ----
      if (v.e < 0.06) {
        const k = 0.4, HT = 180, CW = HT * k, H = U * k, two = off(v.c, 0, 0.05), TX = 165, MX = 455, w = 5 / k;
        const t = seg(v.a, 0.04, 0.26), m = seg(v.a, 0.36, 0.56), slide = seg(v.c, 0.02, 0.18), tilt = seg(v.c, 0.18, 0.34), f = seg(v.c, 0.36, 0.6);
        const same = seg(v.a, 0.74, 0.8) * off(v.b);   // 各拿 1 份來比：不一樣大
        const cuts = (n, a) => Array.from({ length: n - 1 }, (_, i) => h.line(X0 + U * (i + 1) / n, 10, X0 + U * (i + 1) / n, 10 + HT, { w: 2.5 / k, op: seg(v.a, a + i * 0.01, a + 0.05 + i * 0.01) * two })).join('');
        // 紅茶杯：第 3 步滑到中間，變成裝得下兩種的大壺
        let tea = h.rect(X0, 10, TEA * t, HT, { fill: C.priL }) + h.rect(X0, 10, U / 10, HT, { fill: C.pri, op: same }) + cuts(10, 0.28) + h.rect(X0, 10, TEA * t, HT, { c: C.pri, w });
        tea += h.rect(X0 + TEA, 10, MILK * f, HT, { fill: C.blueL }) + h.rect(X0 + TEA, 10, MILK * f, HT, { c: C.blue, w });
        if (v.d > 0) for (let i = 1; i < 27; i++) { const x = X0 + U * i / 20, op = seg(v.d, 0.08 + i * 0.014, 0.11 + i * 0.014); tea += h.line(x, 10, x, 10 + HT, { w: 3.5, op }); }
        let g = at(mix(TX, 320, slide), B, 0, 1, glass(CW, mix(H, 1.35 * H, slide), raw(tea, k, HT)));
        // 牛奶杯：第 3 步拿起來倒進去
        const left = MILK * m * (1 - f), milk = h.rect(X0 + (U - left) * tilt, 10, left, HT, { fill: C.blueL }) + h.rect(X0, 10, U / 4, HT, { fill: C.blue, op: same }) + cuts(4, 0.58) + h.rect(X0 + (U - left) * tilt, 10, left, HT, { c: C.blue, w });
        g += v.c < 0.7 ? stream(362, 72, 334, B - 10 - (0.6 + 0.75 * f) * H, C.blue, seg(v.c, 0.34, 0.36) * off(v.c, 0.58, 0.6)) + at(mix(MX, 520, tilt), mix(B, 38, tilt), -92 * tilt, off(v.c, 0.62, 0.69), glass(CW, H, raw(milk, k, HT))) : '';
        // 茶壺、牛奶盒：先倒，倒完站在杯子旁邊
        const p1 = seg(v.a, 0.26, 0.34), p2 = seg(v.a, 0.56, 0.64), out1 = off(v.a, 0.24, 0.26), out2 = seg(v.a, 0.34, 0.36) * off(v.a, 0.54, 0.56);
        g += h.g(two, h.path(`M${TX} 106V${(B - TEA * k * t).toFixed(1)}`, { c: C.pri, w: 9, op: out1 }) + h.path(`M${MX} 106V${(B - MILK * k * m).toFixed(1)}`, { c: C.blue, w: 9, op: out2 }));
        g += at(mix(102, 72, p1), mix(110, B, p1), 35 * (1 - p1), two, h.path('M-32 -36C-60 -44 -58 -4 -30 -10', { c: C.ink, w: 7 }) + h.path('M26 -14L50 -44L38 -48L24 -36Z', { fill: C.priL, c: C.ink, w: 4 }) + h.circ(0, -62, 6, { fill: C.pri, c: C.ink, w: 3 }) + h.path('M-18 -48Q0 -64 18 -48Z', { fill: C.pri, c: C.ink, w: 4 }) + h.path('M-24 0H24Q46 -24 24 -48H-24Q-46 -24 -24 0Z', { fill: C.priL, c: C.ink, w: 4 }) + h.text(0, -12, '茶', { size: 34, fill: C.pri }));
        g += at(mix(376, 364, p2), mix(104, B, p2), 60 * (1 - p2), two * seg(v.a, 0.28, 0.34), h.path('M-36 -66L-18 -90H18L36 -66Z', { fill: C.blueL, c: C.ink, w: 4 }) + h.rect(-18, -100, 36, 11, { fill: C.blue, c: C.ink, w: 4 }) + h.rect(-36, -66, 72, 66, { fill: C.paper, c: C.ink, w: 4 }) + h.text(0, -21, '牛奶', { size: 32, fill: C.blue }));
        g += h.g(two, h.g(p1, h.math(TX - 20, 46, '紅茶 0.6 公升', { size: 36, fill: C.pri })) + h.g(p2, h.math(MX - 20, 50, `牛奶${F(3, 4)}公升`, { size: 34, fill: C.blue })) + [TX, MX].map(x => h.line(x + CW / 2, B - H, x + CW / 2 + 14, B - H, { w: 5 }) + h.text(x + 56, B - H + 12, '1 公升', { size: 34, anchor: 'start' })).join(''));
        // 0.34 和 0.75 差多少
        const mark = (n, txt, c, p) => h.g(p, h.line(MX - CW / 2 - 6, B - n * H, MX + CW / 2 + 14, B - n * H, { c, w: 6, dash: '9 8' }) + h.text(MX + 56, B - n * H + 13, txt, { size: 36, fill: c, anchor: 'start' }));
        g += h.g(two, mark(0.75, '0.75 ✓', C.ok, seg(v.b, 0.4, 0.52)) + mark(0.34, '0.34 ✗', C.no, seg(v.b, 0.68, 0.8)));
        // 右邊標兩層各多少，左邊標一共多少
        const ly = [B - 0.3 * H, B - 0.975 * H], side = (i, s, c, p) => eq(478, ly[i] + 14, 40, [[s, c]], p);
        g += h.g(off(v.d, 0.46, 0.5), side(0, '紅茶 0.6', C.pri, seg(v.c, 0.28, 0.36)) + side(1, '牛奶 0.75', C.blue, seg(v.c, 0.6, 0.68))) + side(0, '紅茶 12 份', C.pri, seg(v.d, 0.5, 0.58)) + side(1, '牛奶 15 份', C.blue, seg(v.d, 0.6, 0.68));
        const sum = seg(v.c, 0.68, 0.76);
        g += h.path(`M272 ${B}H258V${B - 1.35 * H}H272`, { c: C.ink, w: 5, op: sum }) + h.g(off(v.d, 0.66, 0.7), eq(146, 196, 42, [['1.35 公升', C.ink]], sum)) + eq(146, 196, 44, [['27 份', C.ink]], seg(v.d, 0.7, 0.78));
        s += h.g(off(v.e), g);
        s += h.g(off(v.b), low([['每份不一樣大', C.ink]], seg(v.a, 0.82, 0.96), 42)) + h.g(off(v.c, 0, 0.05), lowF([[F(3, 4), C.blue], ['＝3÷4＝0.75', C.ink]], seg(v.b, 0.1, 0.25)));
        s += h.g(off(v.d), low([['0.6', C.pri], ['＋', C.ink], ['0.75', C.blue], ['＝1.35', C.ink]], seg(v.c, 0.82, 0.95))) + h.g(off(v.e), lowF([[F(12, 20), C.pri], ['＋', C.ink], [F(15, 20), C.blue], [`＝${F(27, 20)}＝1.35`, C.ink]], seg(v.d, 0.82, 0.95)));
      }

      // ---- 第二題（前半）：1/3 寫成小數寫不完，一直放大中間那一格 ----
      if (v.e > 0.05 && v.g < 0.06) {
        const tick = [['0.3', '0.4'], ['0.33', '0.34'], ['0.333', '0.334']], a = X0 + 3 * DX, b = a + DX, x3 = X0 + W / 3;
        let g = '';
        YZ.forEach((y1, i) => {
          const z = [1, seg(v.f, 0.08, 0.3), seg(v.f, 0.42, 0.64)][i], c = [seg(v.e, 0.05, 0.1), z > 0 ? 1 : 0, z > 0 ? 1 : 0][i];
          if (!c) return;
          const x = mix(a, X0, z), w = mix(DX, W, z), y = i ? mix(YZ[i - 1], y1, z) : y1, d = w / 10, on = i ? seg(z, 0.7, 1) : seg(v.e, 0.2, 0.4), red = i ? seg(z, 0.8, 1) : seg(v.e, 0.46, 0.56), nums = [seg(v.e, 0.62, 0.72), seg(v.f, 0.3, 0.37), seg(v.f, 0.64, 0.71)][i];
          let r = i ? h.poly([[a, YZ[i - 1] + H1], [b, YZ[i - 1] + H1], [x + w, y], [x, y]], { fill: C.purL }) : '';
          r += h.rect(x, y, w, H1, { fill: C.purL }) + h.rect(x, y, w, H1, { fill: C.paper, op: i ? on : 1 }) + h.rect(x, y, 3 * d, H1, { fill: C.priL, op: on }) + h.rect(x + 3 * d, y, d, H1, { fill: C.purL, op: on });
          for (let k = 1; k < 10; k++) r += h.line(x + k * d, y, x + k * d, y + H1, { w: 2.5, op: on });
          r += h.rect(x, y, w, H1, { c: C.ink, w: 4 }) + h.g(red, h.line(x3, y - (i ? 14 : 6), x3, y + H1 + 3, { c: C.no, w: 6 }));
          r += h.g(nums, h.text(a - 4, y1 - 7, tick[i][0], { size: 34, anchor: 'end' }) + h.text(b - 2, y1 - 7, tick[i][1], { size: 34, anchor: 'start' }));
          if (!i) r += h.frac(x3, 35, 1, 3, { size: 32, fill: C.no, op: red });
          g += h.g(c, r);
        });
        g += h.g(off(v.f), eq(320, 224, 52, [['0.5', C.pri], [`＋${F(1, 3)}`, C.ink]], seg(v.e, 0.08, 0.2)));
        g += h.g(off(v.f), low([['0.3 太少，0.4 太多', C.ink]], seg(v.e, 0.76, 0.92), 42)) + low([['0.333… 寫不完！', C.no]], seg(v.f, 0.78, 0.9), 44);
        s += h.g(off(v.g), g);
      }

      // ---- 第二題（後半）：都切成 6 份，再搬到一起 ----
      if (v.g > 0.05 && v.i < 0.06) {
        const cut = seg(v.g, 0.32, 0.42), Y = [23, 111, 219], HT = 54, P = PW / 6, go = [seg(v.g, 0.7, 0.82), seg(v.g, 0.56, 0.68)];   // 下面的藍色先搬，橘色才不用穿過它
        const side = (i, t, c, p) => eq(540, Y[i] + HT / 2 + 12, 36, [[t, c]], p);
        let g = '', mv = '';
        [[3, 2, 0, C.priL, C.pri], [2, 3, 3, C.blueL, C.blue]].forEach(([n, big, at, fill, c], i) => {
          const x = X0 + at * P * go[i], y = mix(Y[i], Y[2], go[i]); let q = h.rect(x, y, n * P, HT, { fill, c, w: 5 });
          g += h.rect(X0, Y[i], PW, HT, { fill: C.paper }) + h.rect(X0, Y[i], n * P, HT, { fill, op: go[i] ? 1 : 0 });   // 搬走後原位留淡色，旁邊的 3/6、2/6 才對得上
          for (let k = 1; k < 6; k++) { const o = k % (6 / big) ? cut : 1; g += h.line(X0 + k * P, Y[i], X0 + k * P, Y[i] + HT, { w: 2.5, op: o }); if (k < n) q += h.line(x + k * P, y, x + k * P, y + HT, { w: 2.5, op: cut }); }
          g += h.rect(X0, Y[i], PW, HT, { c: C.ink, w: 4 }); mv += q;
        });
        const C6 = seg(v.g, 0.5, 0.56);
        g += h.rect(X0, Y[2], PW, HT, { fill: C.paper, c: C.ink, w: 4, op: C6 });
        for (let k = 1; k < 6; k++) g += h.line(X0 + k * P, Y[2], X0 + k * P, Y[2] + HT, { w: 2.5, op: C6 });
        g += h.g(off(v.g, 0.15, 0.18), side(0, '0.5', C.pri, seg(v.g, 0.05, 0.1))) + h.g(off(v.g, 0.38, 0.41), side(0, F(1, 2), C.pri, seg(v.g, 0.18, 0.25)) + side(1, F(1, 3), C.blue, seg(v.g, 0.07, 0.12)));
        g += side(0, F(3, 6), C.pri, seg(v.g, 0.41, 0.47)) + side(1, F(2, 6), C.blue, seg(v.g, 0.45, 0.51)) + side(2, F(5, 6), C.ink, seg(v.g, 0.83, 0.9));
        s += h.g(off(v.i), g + mv + lowF([[F(3, 6), C.pri], ['＋', C.ink], [F(2, 6), C.blue], [`＝${F(5, 6)}`, C.ink]], seg(v.g, 0.88, 0.98)));
      }

      // ---- 第三題：這壺的 1/3，不是 1/3 公升 ----
      if (v.i > 0.05) {
        const k = 0.42, HT = 286, CW = HT * k, t = POT / 3, th = L / 3, PX = 160, GX = 490, w = 5 / k, Y = n => B - n * t * k;   // Y(n)＝第 n 份的高度
        const f = seg(v.j, 0.48, 0.64), tip = seg(v.j, 0.42, 0.48) * off(v.j, 0.64, 0.7), drink = seg(v.k, 0.06, 0.26);
        // 水壺：把手在左、壺嘴在右；倒的時候歪一點，最上面那份流出去
        let q = h.rect(X0, 10, POT - t * f, HT, { fill: C.priL }) + [1, 2].map(i => h.line(X0 + i * t, 10, X0 + i * t, 10 + HT, { w: 4 / k, op: seg(v.i, 0.14, 0.24) })).join('');
        q += h.rect(X0, 10, t, HT, { c: C.pri, w: 6 / k, op: seg(v.i, 0.24, 0.32) * off(v.j) }) + h.rect(X0, 10, 2 * t, HT, { c: C.ok, w: 7 / k, op: seg(v.k, 0.28, 0.38) });
        let pot = h.path(`M${-CW / 2} -176C${-CW / 2 - 54} -186 ${-CW / 2 - 54} -58 ${-CW / 2} -68`, { c: C.ink, w: 9 }) + h.path(`M${CW / 2} -188L${CW / 2 + 26} -216L${CW / 2} -216Z`, { fill: C.paper, c: C.ink, w: 5 }) + glass(CW, POT * k, raw(q, k, HT));
        pot += h.g(off(v.j), eq(0, -t * k / 2 + 11, 32, [[F(1, 3), C.pri]], seg(v.i, 0.28, 0.38)));
        pot += [0, 1, 2].map(i => h.g(i < 2 ? 1 : off(v.j, 0.44, 0.48), eq(0, -(i + 0.5) * t * k + 14, 40, [['0.4', C.pri]], seg(v.j, 0.06 + i * 0.09, 0.14 + i * 0.09)))).join('');
        let g = at(PX + CW / 2 * (1 - Math.cos(tip * 0.2)), B, 11 * tip, 1, pot) + h.g(1 - tip, h.text(PX, 42, '一壺 1.2 公升', { size: 36 }));
        // 1 公升的杯子，它的 1/3 比較矮
        const CX = 430, cup = h.rect(X0, 10, th, HT, { fill: C.noL, c: C.no, w: 6 / k, op: seg(v.i, 0.54, 0.62) }) + h.rect(X0 + th, 10, t - th, HT, { fill: C.pri, op: seg(v.i, 0.7, 0.78) }) + [1, 2].map(i => h.line(X0 + i * th, 10, X0 + i * th, 10 + HT, { w: 4 / k })).join('');
        g += h.g(seg(v.i, 0.42, 0.5) * off(v.j), at(CX, B, 0, 1, glass(CW, L * k, raw(cup, k, HT))) + h.text(CX, 88, '1 公升', { size: 36 }) + eq(CX + 90, B - th * k / 2 + 11, 32, [[F(1, 3), C.no]], seg(v.i, 0.56, 0.66)) + h.line(PX + CW / 2 + 6, Y(1), CX + CW / 2 + 8, Y(1), { c: C.pri, w: 6, dash: '9 8', op: seg(v.i, 0.7, 0.78) }));
        // 倒出 1 份，喝掉
        const own = h.rect(X0, 10, t * f * (1 - drink), HT, { fill: C.priL }) + h.rect(X0, 10, t * f * (1 - drink), HT, { c: C.pri, w });
        g += h.path(`M282 92Q${GX} 84 ${GX} ${(B - t * k * f).toFixed(1)}`, { c: C.pri, w: 10, op: seg(v.j, 0.47, 0.49) * off(v.j, 0.63, 0.65) });
        g += h.g(seg(v.j, 0.3, 0.4) * off(v.k, 0.27, 0.33), at(GX, B, 0, 1, glass(CW, 86, raw(own, k, HT))) + h.man(596, 262, 1.8, C.blue)) + h.g(off(v.k, 0.02, 0.08), eq(GX, B - t * k / 2 + 14, 40, [['0.4', C.pri]], seg(v.j, 0.66, 0.72))) + h.g(off(v.k, 0.2, 0.28), eq(GX, 160, 38, [['喝掉 1 份', C.ink]], seg(v.j, 0.68, 0.76)));
        const rest = seg(v.j, 0.76, 0.84);
        g += h.path(`M230 ${B}H242V${Y(2)}H230`, { c: C.ok, w: 5, op: rest }) + h.g(off(v.k), eq(328, 232, 38, [['0.8 公升', C.ok]], rest)) + eq(365, 232, 46, [[`這壺的${F(2, 3)}`, C.ok]], seg(v.k, 0.34, 0.5));
        g += h.g(off(v.j, 0, 0.05), lowF([['1.2－', C.ink], [`${F(1, 3)}✗`, C.no]], seg(v.i, 0.82, 0.95)));
        g += h.g(off(v.j, 0.74, 0.77), low([['1.2÷3＝', C.ink], ['0.4', C.pri]], seg(v.j, 0.32, 0.4))) + h.g(off(v.k), low([['0.4×2＝', C.ink], ['0.8', C.ok]], seg(v.j, 0.82, 0.92))) + lowF([[`1.2×${F(2, 3)}＝`, C.ink], ['0.8', C.ok]], seg(v.k, 0.62, 0.8));
        s += h.g(seg(v.i, 0.05, 0.1), g);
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
