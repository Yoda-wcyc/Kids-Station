/* anim/AE.js — 🎬 AE 放大圖：邊長 2 倍，面積 4 倍（六上單元九）：方格紙上 3×2 的長方形放大 2 倍變 6×4（6 格 → 24 格，放得下 4 個原圖）；每邊加 2 變 5×4 形狀就跑掉；放大 3 倍是 9 倍。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：小熊照片在方格紙上放大：先拉長、再拉寬；原圖一張一張排進放大圖。v.s＝演到第幾步。 */
(function (G) {
  'use strict';
  const A = 3, B = 2, U = 38, COLS = 15, ROWS = 8, X0 = 35, Y0 = 14, BOT = 7, OC = 1, BC = 5;   // 一格 38；原圖在第 1 欄起、新圖在第 5 欄起，底都在第 7 排
  const S = {
    id: 'AE', title: '放大圖：邊長 2 倍，面積 4 倍', icon: '🔍', H: 376, look: 2,
    key: { a: A, b: B, u: U, area: A * B, x0: X0, y0: Y0, bc: BC, bot: BOT },   // test 一格一格數
    v0: { s: 0 },
    steps: [
      { t: '方格紙上的原圖長 3 格、寬 2 格。把它畫成 2 倍放大圖，會變成多大？', v: { s: 1 }, ms: 1600, lin: ['s'] },
      { t: '放大 2 倍，就是每條邊都乘 2：長 3×2＝6 格，寬 2×2＝4 格。', v: { s: 2 }, ms: 2800, lin: ['s'] },
      { t: '邊變長了，角沒有變，四個角都還是 90 度。所以形狀和原圖一樣。', v: { s: 3 }, ms: 2000, lin: ['s'] },
      { t: '小心，不是每邊加 2 格！長 3＋2＝5、寬 2＋2＝4，寬是 2 倍，長不到 2 倍，臉就變瘦了。', v: { s: 4 }, ms: 3200, lin: ['s'] },
      { t: '邊長 2 倍，面積也是 2 倍嗎？拿原圖一個一個排進放大圖，放得下 4 個！', v: { s: 5 }, ms: 4400, lin: ['s'] },
      { t: '數格子：原圖 3×2＝6 格，放大圖 6×4＝24 格。24÷6＝4，面積是 4 倍。', v: { s: 6 }, ms: 3200, lin: ['s'] },
      { t: '以為面積是 2 倍，就只有 12 格，才蓋住一半。長變 2 倍、寬也變 2 倍，面積是 2×2＝4 倍。', v: { s: 7 }, ms: 3000, lin: ['s'] },
      { t: '換成 3 倍放大圖：長 9 格、寬 6 格，一共 54 格。放得下 9 個原圖，面積是 3×3＝9 倍。', v: { s: 8 }, ms: 5000, lin: ['s'] },
      { t: '記住：邊長變幾倍，面積就是幾倍×幾倍。角的度數不變。', v: { s: 9 }, ms: 3200, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1);   // P(i)＝第 i 步演到哪裡（0～1）
      const out = i => 1 - at(P(i), 0, 0.08), tx = (s, z, fill) => h.text(0, 0, s, { size: z || 38, fill });
      const say = (i, a, j, x, y, s, z, fill) => h.g(j ? out(j) : 1, h.pop(x, y, at(P(i), a, a + 0.12), tx(s, z, fill)));   // 第 i 步演到 a 時彈出來，第 j 步一開始就收掉
      const X = c => X0 + c * U, Y = r => Y0 + r * U, L = h.lerp, p2 = P(2), p4 = P(4), p5 = P(5), p6 = P(6), p7 = P(7), p8 = P(8), p9 = P(9);
      // 小熊照片（3×2 格）：sx、sy＝一格畫多寬、多高，拉歪了臉就跟著歪
      const bear = h.circ(33, 17, 10, { fill: C.pri, c: C.ink, w: 3 }) + h.circ(81, 17, 10, { fill: C.pri, c: C.ink, w: 3 }) + h.circ(57, 40, 29, { fill: C.pri, c: C.ink, w: 3 }) + h.circ(57, 50, 12, { fill: C.paper }) + h.circ(46, 34, 3.5) + h.circ(68, 34, 3.5) + h.circ(57, 45, 3.5) + h.path('M50 52Q57 59 64 52', { c: C.ink, w: 3 });
      const photo = (x, y, sx, sy, bg, op) => h.g(op, h.rect(x, y, 3 * sx, 2 * sy, { fill: bg }) + h.g(1, bear, `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(sx / U).toFixed(3)} ${(sy / U).toFixed(3)})`));
      const cells = (c, r, w, ht) => { let g = ''; for (let i = 1; i < w - 0.01; i++) g += h.line(X(c + i), Y(r), X(c + i), Y(r + ht), { c: C.mute, w: 1.5, op: 0.65 }); for (let j = 1; j < ht - 0.01; j++) g += h.line(X(c), Y(r + ht - j), X(c + w), Y(r + ht - j), { c: C.mute, w: 1.5, op: 0.65 }); return g; };
      const chip = (x, y, p, s, fill) => h.pop(x, y, p, h.rect(-52, -25, 104, 50, { fill: C.paper, c: C.ink, w: 3, rx: 10 }) + h.text(0, 13, s, { size: 36, fill }));
      const lab = (x, y, p, s, fill) => h.pop(x, y, p, h.text(0, 0, s, { size: 34, fill, halo: 1 }));
      let s = '', g = '';
      // 方格紙鋪滿、下面是桌子
      const gl = 0.55 * (1 - at(p9, 0, 0.08));
      for (let i = -24; i <= 41; i++) s += h.line(X(i), -20, X(i), Y(ROWS), { c: C.mute, w: 1, op: gl });
      for (let j = 0; j < ROWS; j++) s += h.line(-900, Y(j), 1540, Y(j), { c: C.mute, w: 1, op: gl });
      s += h.band(Y(ROWS), C.priL) + h.line(-900, Y(ROWS), 1540, Y(ROWS), { w: 4 });

      // 原圖
      const ox = X(OC), oy = Y(BOT - B), cx = ox + A * U / 2, cy = oy + U, k0 = h.back(at(P(1), 0, 0.35));
      g += h.g(1, h.rect(ox, oy, A * U, B * U, { fill: C.blueL }) + photo(ox, oy, U, U, C.blueL, p8 > 0 ? 1 : 1 - at(p6, 0, 0.06)) + cells(OC, BOT - B, A, B) + h.rect(ox, oy, A * U, B * U, { c: C.blue, w: 4 }), `translate(${cx} ${cy}) scale(${k0.toFixed(3)}) translate(${-cx} ${-cy})`);
      g += lab(cx, oy - 10, at(P(1), 0.35, 0.5), A + ' 格') + lab(36, cy + 12, at(P(1), 0.5, 0.65), B + ' 格') + h.pop(cx, Y(BOT) + 32, at(P(1), 0.2, 0.35), h.text(0, 0, '原圖', { size: 32, fill: C.blue, halo: 1 }));

      // 放大圖：先把照片搬過去，長拉成 2 倍，再把寬拉成 2 倍。第 4 步縮回原圖大小，改成每邊加 2
      let w = A, ht = B, col = BC;
      if (p8 > 0) { w = L(6, 9, E(at(p8, 0, 0.1))); ht = L(4, 6, E(at(p8, 0.1, 0.2))); }
      else if (p5 > 0) { w = L(5, 6, E(at(p5, 0, 0.08))); ht = 4; }
      else if (p4 > 0) { const back = E(at(p4, 0, 0.2)); w = L(6, 3, back) + 2 * E(at(p4, 0.3, 0.45)); ht = L(4, 2, back) + 2 * E(at(p4, 0.6, 0.75)); }
      else { col = L(OC, BC, E(at(p2, 0, 0.3))); w = A + 3 * E(at(p2, 0.35, 0.55)); ht = B + 2 * E(at(p2, 0.65, 0.85)); }
      const top = BOT - ht, bad = p4 > 0.25 && p5 === 0, RIM = bad ? C.no : C.pri, rx = X(col + w), mx = X(col + w / 2), my = Y(BOT - ht / 2);
      if (p2 > 0) {
        let b = h.rect(X(col), Y(top), w * U, ht * U, { fill: bad ? C.noL : C.priL }) + photo(X(col), Y(top), w * U / A, ht * U / B, bad ? C.noL : C.blueL, 1 - at(p5, 0, 0.08));
        // 原圖一個一個排進去：沿著還空著的那一排走，再往上放。落定才編號
        const tiles = (n, H, t0, op) => { let q = '', no = ''; for (let i = 0; i < n * n; i++) {
          const t = t0(i), o = op(i); if (t <= 0 || o <= 0) continue;
          const x = X(L(OC, BC + (i % n) * A, E(at(t, 0, 0.7)))), y = Y(L(BOT - B, BOT - H + B * Math.floor(i / n), E(at(t, 0.55, 0.95))));
          q += h.g(o, photo(x, y, U, U, C.blueL, 1 - at(p6, 0, 0.06) * (p8 > 0 ? 0 : 1)) + h.rect(x, y, A * U, B * U, { fill: p6 > 0 && !(p8 > 0) ? C.blueL : 'none', c: C.blue, w: 3.5 }));
          no += h.g(o * (p8 > 0 ? 1 : out(6)), h.pop(x + 93, y + 55, at(t, 0.92, 1), h.circ(0, 0, 19, { fill: C.paper, c: C.blue, w: 3 }) + h.text(0, 11.5, i + 1, { size: 32 })));
        } return [q, no]; };
        const T2 = p8 < 0.1 ? tiles(2, 4, i => at(p5, 0.08 + i * 0.2, 0.28 + i * 0.2), i => (1 - at(p8, 0, 0.08)) * (i > 1 ? out(7) : 1)) : ['', ''], T3 = tiles(3, 6, i => at(p8, 0.24 + i * 0.066, 0.31 + i * 0.066), () => 1);
        b += T2[0] + T3[0] + cells(col, top, w, ht) + h.rect(X(col), Y(top), w * U, ht * U, { c: RIM, w: 4 }) + T2[1] + T3[1];
        g += b;
      }
      // 第 3 步：原圖四個角先亮，放大圖同一個位置的角再一個一個亮
      const p3 = P(3); if (p3 > 0 && p4 === 0) [[OC, A, B, 0], [BC, 6, 4, 0.3]].forEach(([c, W, H, t0]) => [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, b], i) => { const z = 18 * h.back(at(p3, t0 + i * 0.1, t0 + i * 0.1 + 0.12)), x = X(c + a * W), y = Y(BOT - H + b * H), zx = a ? -z : z, zy = b ? -z : z; if (z > 0) g += h.poly([[x, y], [x + zx, y], [x + zx, y + zy], [x, y + zy]], { fill: C.noL, c: C.no, w: 4 }); }));
      // 邊長
      const side = (p, q, a, b, fill) => lab(mx, Y(top) - 10, p, a, fill) + lab(rx + 38, my + 12, q, b, fill);
      if (p8 > 0) g += side(at(p8, 0.12, 0.2), at(p8, 0.2, 0.28), '9 格', '6 格');
      else if (p7 > 0) g += side(at(p7, 0.5, 0.62), at(p7, 0.62, 0.74), '×2', '×2', C.pri);
      else if (p5 > 0) g += side(at(p5, 0.08, 0.16), at(p5, 0.12, 0.2), '6 格', '4 格');
      else if (p4 > 0) g += p4 > 0.3 ? side(at(p4, 0.45, 0.57), at(p4, 0.75, 0.87), '5 格', '4 格') : '';
      else g += side(at(p2, 0.55, 0.67), at(p2, 0.85, 0.97), '6 格', '4 格');
      g += h.pop(558, 170, at(p4, 0.84, 0.95) * (p5 > 0 ? 0 : 1), h.text(0, 0, '臉變瘦', { size: 38, fill: C.no, halo: 1 }) + h.text(0, 46, '✗', { size: 44, fill: C.no, halo: 1 }));
      // 數格子：一格點一點，數完才報
      if (p6 > 0 && p8 === 0) {
        const dot = (c, r, i, n, a, b, o) => h.circ(X(c + 0.5), Y(r + 0.5), 7 * at(at(p6, a, b) * n, i, i + 1), { fill: C.ok, op: o });
        for (let i = 0; i < 6; i++) g += dot(OC + i % 3, 5 + Math.floor(i / 3), i, 6, 0.06, 0.2, 1);
        for (let i = 0; i < 24; i++) g += dot(BC + i % 6, 3 + Math.floor(i / 6), i, 24, 0.24, 0.62, i > 11 ? out(7) : 1);
        g += chip(cx, cy, at(p6, 0.2, 0.3), '6 格') + h.g(out(7), chip(mx, my, at(p6, 0.62, 0.72), '24 格')) + chip(mx, Y(4), at(p7, 0.1, 0.22), '12 格', C.no) + h.pop(mx, Y(6) + 13, at(p7, 0.25, 0.37), h.text(0, 0, '另一半空著', { size: 34, fill: C.no }));
      }
      s += h.g(1 - at(p9, 0, 0.08), g);

      // 桌上的大字
      const Z = 360;
      s += say(1, 0.62, 2, 339, 236, '？', 110, C.pri) + say(1, 0.7, 2, 320, Z, '放大 2 倍，變多大？') + say(2, 0.55, 3, 180, Z, '長 3×2＝6') + say(2, 0.85, 3, 460, Z, '寬 2×2＝4') + say(3, 0.75, 4, 320, Z, '四個角都是 90 度');
      s += say(4, 0.45, 5, 180, Z, '長 3＋2＝5') + say(4, 0.75, 5, 460, Z, '寬 2＋2＝4') + say(5, 0.88, 6, 320, Z, '放得下 4 個') + say(6, 0.78, 7, 320, Z, '24÷6＝4 倍', 42);
      s += h.g(1 - at(p7, 0.5, 0.58), say(7, 0.1, 8, 320, Z, '面積 2 倍？ ✗', 40, C.no)) + say(7, 0.76, 8, 320, Z, '面積 2×2＝4 倍', 42) + say(8, 0.83, 9, 170, Z, '54 格', 42) + say(8, 0.88, 9, 420, Z, '3×3＝9 倍', 42);

      // 最後：1、2、3 倍排在一起（同一個比例），一個一個出來
      if (p9 > 0) {
        const q = 28; [1, 2, 3].forEach(n => {
          const x = [34, 152, 354][n - 1], y = 184 - n * B * q, W = n * A * q, t = n * 0.18 - 0.14, mid = x + W / 2; let m = '';
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) m += photo(x + i * A * q, y + j * B * q, q, q, C.blueL);
          for (let i = 1; i < n * A; i++) m += h.line(x + i * q, y, x + i * q, 184, { c: C.mute, w: 1 });
          for (let j = 1; j < n * B; j++) m += h.line(x, y + j * q, x + W, y + j * q, { c: C.mute, w: 1 });
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) m += h.rect(x + i * A * q, y + j * B * q, A * q, B * q, { c: C.blue, w: 3 });
          if (at(p9, t, t + 0.12) > 0) s += h.g(1, m, `translate(${mid} 184) scale(${h.back(at(p9, t, t + 0.12)).toFixed(3)}) translate(${-mid} -184)`);
          s += say(9, t + 0.06, 0, mid, 222, n > 1 ? `邊長 ${n} 倍` : '原圖', 33) + say(9, t + 0.1, 0, mid, 262, `${n * n * A * B} 格`, 33) + (n > 1 ? say(9, t + 0.16, 0, mid, 304, `面積 ${n * n} 倍`, 35, C.pri) : '');
        });
        s += say(9, 0.8, 0, 320, Z, '面積倍數＝邊長倍數×邊長倍數', 36);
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
