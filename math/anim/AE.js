/* anim/AE.js — 🎬 AE 放大圖：邊長 2 倍，面積 4 倍（六上單元九）：方格紙上 3×2 的長方形放大 2 倍變 6×4（6 格 → 24 格，放得下 4 個原圖）；每邊加 2 變 5×4 形狀就跑掉；放大 3 倍是 9 倍。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = 3, B = 2, U = 38, COLS = 15, ROWS = 8, X0 = 35, Y0 = 14, BOT = 7, OC = 1, BC = 5;   // 一格 38；原圖在第 1 欄起、新圖在第 5 欄起，底都在第 7 排
  const S = {
    id: 'AE', title: '放大圖：邊長 2 倍，面積 4 倍', icon: '🔍', H: 404,
    key: { a: A, b: B, u: U, area: A * B, x0: X0, y0: Y0, bc: BC, bot: BOT },   // test 一格一格數
    // k＝放大幾倍；add＝錯的「每邊加 2」；til、t3＝把原圖一個一個排進 2 倍、3 倍的圖；hf＝只塗 2 個（以為面積 2 倍）
    v0: { in: 0, big: 0, k: 1, len: 0, ang: 0, add: 0, pic: 1, til: 0, t3: 0, hf: 0, f1: 0, f2: 0, f3: 0, f4: 0, f5: 0, f6: 0, f7: 0, end: 0 },
    steps: [
      { t: '方格紙上的原圖長 3 格、寬 2 格。把它畫成 2 倍放大圖，會變成多大？', v: { in: 1 } },
      { t: '放大 2 倍，就是每條邊都乘 2：長 3×2＝6 格，寬 2×2＝4 格。', v: { big: 1, k: 2, len: 1, f1: 1 }, ms: 2000 },
      { t: '邊變長了，角沒有變，四個角都還是 90 度。所以形狀和原圖一樣。', v: { ang: 1, f1: 0, f2: 1 } },
      { t: '小心，不是每邊加 2 格！長 3＋2＝5、寬 2＋2＝4，寬是 2 倍，長不到 2 倍，臉就變瘦了。', v: { ang: 0, add: 1, f2: 0, f3: 1 }, ms: 1800 },
      { t: '邊長 2 倍，面積也是 2 倍嗎？拿原圖一個一個排進放大圖，放得下 4 個！', v: { add: 0, pic: 0, til: 4, f3: 0, f4: 1 }, ms: 3600 },
      { t: '數格子：原圖 3×2＝6 格，放大圖 6×4＝24 格。24÷6＝4，面積是 4 倍。', v: { f4: 0, f5: 1 } },
      { t: '以為面積是 2 倍，就只有 12 格，才蓋住一半。長變 2 倍、寬也變 2 倍，面積是 2×2＝4 倍。', v: { hf: 1, f5: 0, f6: 1 }, ms: 1400 },
      { t: '換成 3 倍放大圖：長 9 格、寬 6 格，一共 54 格。放得下 9 個原圖，面積是 3×3＝9 倍。', v: { hf: 0, k: 3, t3: 1, f6: 0, f7: 1 }, ms: 4400, lin: ['t3'] },
      { t: '記住：邊長變幾倍，面積就是幾倍×幾倍。角的度數不變。', v: { in: 0, big: 0, len: 0, f7: 0, end: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const OR = [C.priL, C.pri], BL = [C.blueL, C.blue], RD = [C.noL, C.no], GR = [C.okL, C.ok];
      const X = c => X0 + c * U, Y = r => Y0 + r * U;
      const box = (s, c, size) => h.rect(40, 344, 560, 52, { fill: c[0], c: c[1], rx: 12 }) + T(320, 380, s, size || 28);
      // 格子上的字：後面墊一塊白底，格線才不會穿過去
      const tag = (x, y, s, w) => h.rect(x - w / 2, y - 24, w, 32, { fill: C.paper, rx: 6 }) + T(x, y, s, 24);
      // 畫一張臉（圓跟著長、寬一起伸縮，看得出形狀有沒有跑掉）
      const face = (x, y, sx, sy, c) => { const e = (cx, cy, rx, ry, o) => h.path(`M${x + (cx - rx) * sx} ${y + cy * sy}a${rx * sx} ${ry * sy} 0 1 0 ${2 * rx * sx} 0a${rx * sx} ${ry * sy} 0 1 0 ${-2 * rx * sx} 0Z`, o);
        return e(1.5, 1, 0.8, 0.8, { fill: C.paper, c, w: 4 }) + e(1.2, 0.8, 0.09, 0.12, { fill: c }) + e(1.8, 0.8, 0.09, 0.12, { fill: c }) + h.path(`M${x + 1.1 * sx} ${y + 1.25 * sy}Q${x + 1.5 * sx} ${y + 1.65 * sy} ${x + 1.9 * sx} ${y + 1.25 * sy}`, { c, w: 4 }); };
      const cells = (c, r, w, ht) => { let g = ''; for (let i = 1; i < Math.ceil(w - 0.01); i++) g += h.line(X(c + i), Y(r), X(c + i), Y(r + ht), { c: C.mute, w: 1.5 }); for (let j = 1; j < Math.ceil(ht - 0.01); j++) g += h.line(X(c), Y(r + ht - j), X(c + w), Y(r + ht - j), { c: C.mute, w: 1.5 }); return g; };
      let s = '', g = '';

      if (v.in > 0.01) {
        g += h.rect(X0, Y0, COLS * U, ROWS * U, { fill: C.paper });
        for (let i = 0; i <= COLS; i++) g += h.line(X(i), Y(0), X(i), Y(ROWS), { c: C.mute, w: 1, op: 0.6 });
        for (let j = 0; j <= ROWS; j++) g += h.line(X(0), Y(j), X(COLS), Y(j), { c: C.mute, w: 1, op: 0.6 });
        const corner = (c, r, w, ht) => [[c, r, 1, 1], [c + w, r, -1, 1], [c, r + ht, 1, -1], [c + w, r + ht, -1, -1]].map(([x, y, dx, dy]) => h.path(`M${X(x) + dx * 15} ${Y(y)}V${Y(y) + dy * 15}H${X(x)}`, { c: C.no, w: 3.5 })).join('');
        // 原圖
        g += h.rect(X(OC), Y(BOT - B), A * U, B * U, { fill: C.blueL }) + h.g(v.pic, face(X(OC), Y(BOT - B), U, U, C.blue)) + cells(OC, BOT - B, A, B) + h.g(v.ang, corner(OC, BOT - B, A, B)) + h.rect(X(OC), Y(BOT - B), A * U, B * U, { c: C.blue, w: 4 });
        const side = (x, y, n) => tag(x, y - 6, '寬', 40) + tag(x, y + 24, n + ' 格', 56);
        g += tag(X(OC + A / 2), Y(BOT) + 30, '原圖', 60) + tag(X(OC + A / 2), Y(BOT - B) - 8, `長 ${A} 格`, 86) + side(36, Y(BOT - B / 2), B);
        // 放大圖（或錯的 5×4）
        const k = v.k > 2 ? 2 + c1((v.k - 2) * 3) : v.k, w = h.lerp(A * k, A + 2, v.add), ht = h.lerp(B * k, B + 2, v.add), top = BOT - ht, bad = v.add > 0.5, c = bad ? RD : OR;
        let b = h.rect(X(BC), Y(top), w * U, ht * U, { fill: c[0] }), num = '';
        // 原圖一個一個排進去：由下往上、由左往右，排好就編號
        const tiles = (n, op, at) => { for (let i = 0; i < n * n; i++) { const t = c1(at(i)), o = op * t * (i > 1 ? 1 - v.hf : 1); if (o < 0.01) continue;
          const x = X(h.lerp(OC, BC + (i % n) * A, t)), y = Y(h.lerp(BOT - B, BOT - B * (Math.floor(i / n) + 1), t)), z = h.rect(x, y, A * U, B * U, { fill: C.blueL });
          b += h.g(o, z); num += h.g(o, h.rect(x, y, A * U, B * U, { c: C.blue, w: 3.5 }) + h.g(1 - v.f5, h.circ(x + 57, y + 38, 18, { fill: C.paper, c: C.blue, w: 2.5 }) + T(x + 57, y + 47, i + 1, 26))); } };
        tiles(2, c1(1 - (k - 2) * 6), i => v.til - i); tiles(3, 1, i => (v.t3 - 0.4) * 15 - i);
        b += h.g(v.pic, face(X(BC), Y(top), w * U / A, ht * U / B, bad ? C.no : C.pri)) + cells(BC, top, w, ht) + h.g(v.ang, corner(BC, top, w, ht)) + num;
        b += h.rect(X(BC), Y(top), w * U, ht * U, { c: c[1], w: 4 });
        const still = c1(1 - Math.abs(k - Math.round(k)) * 6) * c1(1 - Math.min(v.add, 1 - v.add) * 6), W = Math.round(w), H = Math.round(ht);
        b += h.g(v.len * still, tag(X(BC + w / 2), Y(top) - 8, `長 ${W} 格`, 86) + side(X(BC + w) + 37, Y(BOT - ht / 2), H));
        s += h.g(v.in, g + h.g(v.big, b));
      }

      s += h.g(late(v.in) * c1(1 - v.big * 2), box('2 倍放大圖：每條邊都變成 2 倍', BL));
      s += h.g(late(v.f1), box('長 3×2＝6，寬 2×2＝4', OR)) + h.g(late(v.f2), box('角的度數不變，都是 90 度', OR)) + h.g(late(v.f3), box('✗ 3＋2＝5，2＋2＝4，不是放大圖', RD));
      s += h.g(late(v.f4), box('放得下 4 個原圖', BL)) + h.g(late(v.f5), box('24÷6＝4，面積是 4 倍', OR, 30)) + h.g(late(v.f6), h.rect(30, 344, 284, 52, { fill: RD[0], c: RD[1], rx: 12 }) + T(172, 380, '✗ 2 倍只有 12 格', 28) + h.rect(326, 344, 284, 52, { fill: OR[0], c: OR[1], rx: 12 }) + T(468, 380, '✓ 2×2＝4 倍', 28)) + h.g(late(v.f7), box('54÷6＝9，3×3＝9 倍', OR, 30));

      // 最後：1、2、3 倍排在一起（同一個比例）
      const e = late(v.end);
      if (e > 0.01) {
        const q = 26; let m = '';
        [1, 2, 3].forEach(n => {
          const x = [54, 164, 352][n - 1], y = 228 - n * B * q;
          m += h.rect(x, y, n * A * q, n * B * q, { fill: n > 1 ? C.priL : C.blueL });
          for (let i = 1; i < n * A; i++) m += h.line(x + i * q, y, x + i * q, 228, { c: C.mute, w: 1 });
          for (let j = 1; j < n * B; j++) m += h.line(x, y + j * q, x + n * A * q, y + j * q, { c: C.mute, w: 1 });
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) m += h.rect(x + i * A * q, y + j * B * q, A * q, B * q, { c: C.blue, w: 2.5 });
          m += T(x + n * A * q / 2, 260, n > 1 ? `邊長 ${n} 倍` : '原圖', 25) + T(x + n * A * q / 2, 294, `${n * n * A * B} 格`, 25) + (n > 1 ? T(x + n * A * q / 2, 328, `面積 ${n * n} 倍`, 25, { fill: C.pri }) : '');
        });
        s += h.g(e, m + box('面積的倍數＝邊長的倍數×邊長的倍數', OR, 27));
      }
      return s;
    },
    prac: [
      { q: '一個圖形的面積是 7 平方公分。畫成 3 倍放大圖，面積是幾平方公分？', calc: { f: 'area', s: 7, k: 3 }, fields: [{ suf: '平方公分' }], ans: [63],
        why: '邊長變 3 倍，面積變 3×3＝9 倍，7×9＝63（平方公分）。寫 21 是只乘了 3，忘了長和寬兩個方向都變 3 倍；寫 10 是用加的。' },
      { q: '一個長方形長 4 公分、寬 3 公分。畫成 2 倍放大圖，長和寬各是多少？', calc: { f: 'side', a: 4, b: 3, k: 2 }, opts: ['長 6 公分、寬 5 公分', '長 8 公分、寬 6 公分', '長 8 公分、寬 3 公分'], ans: 1,
        why: '每條邊都乘 2：長 4×2＝8，寬 3×2＝6。選「長 6 公分、寬 5 公分」是每邊加 2，形狀會跑掉；選「長 8 公分、寬 3 公分」是只放大長，寬也要一起變 2 倍。' },
      { q: '三角形的一個角是 50 度。畫成 2 倍放大圖，這個角變成幾度？', calc: { f: 'ang', a: 50, k: 2 }, opts: ['100 度', '25 度', '50 度', '52 度'], ans: 2,
        why: '放大圖只有邊變長，角的度數不變，還是 50 度。選 100 度是把角也乘 2；選 25 度是把角除以 2；選 52 度是把角加 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AE = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
