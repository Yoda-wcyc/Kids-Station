/* anim/CN.js — 🎬 CN 累積折線圖（八上 5）：20 人的成績一格一人，一組一組疊上去 2、5、10、16、20；這一組到右端才算完，所以點畫在右端；某一組占多少要用兩點的高度差。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：20 格先排在上面，一格一格掉進組裡；前一欄整疊複製、滑到下一欄底下＝累積；最後把 16 人裡前面的 10 人搬回左邊，剩 6 人。橘＝累積、藍＝這一組自己。 */
(function (G) {
  'use strict';
  const CNT = [2, 3, 5, 6, 4], W = 20;                                  // 每組幾人、一組幾分
  const CUM = CNT.map((_, i) => CNT.slice(0, i + 1).reduce((a, b) => a + b, 0)), N = CUM[4];
  const PCT = CNT.map(n => n * 100 / N), CPCT = CUM.map(n => n * 100 / N);
  const OX = 100, OY = 292, CW = 102, PH = 11;                          // 原點、一組多寬、1 個人多高（20 人＝100%）
  const S = {
    id: 'CN', title: '累積折線圖：點畫在右端', icon: '📈', H: 356, look: 2,
    key: { cnt: CNT, w: W, cum: CUM, pct: PCT, cpct: CPCT, n: N, ox: OX, oy: OY, cw: CW, ph: PH },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '20 個人的數學成績，每 20 分一組，一格是 1 個人。每組不包含右邊的分數，最後一組包含 100 分。', v: { p: 1 }, ms: 3800, lin: ['p'] },
      { t: '每組的人數÷20，就是相對次數：10%、15%、25%、30%、20%。加起來是 100%。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: '累積，就是把前面幾組都疊上來。人數變成 2、5、10、16、20 人。', v: { p: 3 }, ms: 4200, lin: ['p'] },
      { t: '累積的人數也÷20，叫累積相對次數：10%、25%、50%、80%、100%。', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '開始畫點：40～60 這一組，要到 60 分才全部算完。所以點畫在 60 的上面，高度是 50%。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '錯法：畫在中間 50 的上面，變成「未滿 50 分就有 10 人」。有人可能考 50 幾分，算太早了。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '每一組的點都畫在右端，從 (0, 0%) 開始連起來。線只會往上或走平，不會往下。', v: { p: 7 }, ms: 3800, lin: ['p'] },
      { t: '讀圖：未滿 60 分占 50%，所以 60 分以上是 100%−50%＝50%。未滿 80 分占 80%。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '60～80 這一組占多少？直接讀 80% 就錯了，那是未滿 80 分的全部，有 16 人。', v: { p: 9 }, ms: 3000, lin: ['p'] },
      { t: '要用兩點的高度差：80%−50%＝30%。20 人的 30% 是 6 人，跟一開始數的一樣！', v: { p: 10 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, on = (a, b) => c1((p - a) / (b - a)), E = (a, b) => { const t = on(a, b); return t * t * (3 - 2 * t); };
      const X = score => OX + score / W * CW, ph = h.lerp(24, PH, E(2, 2.08)), Y = n => OY - n * ph, mid = i => OX + (i + 0.5) * CW, during = (a, b) => Math.min(on(a, a + 0.05), 1 - on(b, b + 0.02));
      const pop = (x, y, k, s, size, fill) => h.pop(x, y - size * 0.36, k, h.text(0, size * 0.36, s, { size, fill }));   // y＝字的底線
      const head = (a, b, s, size, fill) => pop(292, 50, during(a, b), s, size, fill), dash = (a, b, c, op) => h.seg(a, b, { c, w: 4, dash: '9 8', op });
      const cell = (x, n, k, op) => h.rect(x, Y(n + 1), CW, ph, { fill: k ? C[k + 'L'] : C.paper, c: C[k || 'blue'], w: 2, op });   // 第 n 個人（從 0 起算）的格子
      let s = h.band(OY, C.blueL);

      // 縱軸（第 5 步才要讀高度）、格線
      const ax = on(4.02, 4.06), lab = (n, y, k, c) => pop(48, y + 12, k, n + '%', 32, c);
      s += h.g(ax, [50, 100].map(n => h.line(OX, Y(n / 5), X(100), Y(n / 5), { c: C.mute, w: 2, op: 0.6 })).join('') + h.line(OX, Y(20) - 8, OX, OY, { w: 4 })) + [0, 50, 100].map(n => lab(n, Y(n / 5), ax)).join('') + lab(80, Y(16), on(7.88, 7.94), C.pri);

      // 每一欄的格子。第 1 步：排在上面的 20 格一次掉一格；第 3 步：自己先抬高，前一欄整疊滑到底下
      const lift = i => 2.08 + 0.22 * (i - 1), ghost = p < 5.5 ? 1 - on(4, 4.03) : 0.6 * on(6.05, 6.1) * (1 - on(7, 7.03)), foc = p < 6 ? 1 : p < 6.05 ? 1 - 0.4 * on(6, 6.05) : ghost, scan = 20 * on(4.2, 4.72);
      CNT.forEach((n, i) => {
        const up = i ? E(lift(i), lift(i) + 0.07) : 0, sl = i ? E(lift(i) + 0.07, lift(i) + 0.15) : 0, b = CUM[i] - n, op = i === 2 ? foc : ghost;
        let g = '';
        const edge = (x, a, m, op) => h.rect(x, Y(a + m), CW, m * ph, { c: C.ink, w: 3, op });
        if (sl > 0) { for (let q = 0; q < b; q++) g += cell(OX + (i - 1 + sl) * CW, q, 'pri'); g += edge(OX + (i - 1 + sl) * CW, 0, b); }
        for (let q = 0; q < n; q++) {
          const j = b + q, t = on(0.06 + j * 0.039, 0.06 + (j + 1) * 0.039), y0 = 6 + (3 - Math.floor(j / 5)) * 26, y1 = Y(q + 1), k = i === 2 && p > 4.03 && scan < (q + 1) * W / n ? null : 'blue';
          g += t < 1 ? h.rect(h.lerp(OX + j % 5 * CW, OX + i * CW, c1((t - 0.15) / 0.5)), t < 0.6 ? h.lerp(y0, 116, c1(t / 0.3)) : h.lerp(116, y1, (t - 0.6) / 0.4), CW, ph, { fill: C.blueL, c: C.blue, w: 2 }) : cell(OX + i * CW, b * up + q, k);
        }
        s += h.g(op, g + edge(OX + i * CW, b * up, n, on(0.07 + CUM[i] * 0.039, 0.09 + CUM[i] * 0.039)));
        // 欄上面的字：人數 → 相對次數 → 人數 → 累積人數 → 累積相對次數
        const f1 = 1.1 + 0.14 * i, f2 = i ? lift(i) : 2.06, f3 = 3.1 + 0.14 * i, L = (a, b0, n0, tx, c) => pop(mid(i), Y(n0) - 9, during(a, b0), tx, 34, c);
        s += h.rect(OX + i * CW, Y(n), CW, n * ph, { c: C.blue, w: 6, op: on(f1, f1 + 0.03) * (1 - on(2, 2.03)) });
        s += L(0.08 + CUM[i] * 0.039, f1, n, n + ' 人', C.blue) + L(f1 + 0.02, 2, n, PCT[i] + '%', C.blue) + L(2.02, f2, n, n + ' 人', C.blue) + L(i ? f2 + 0.15 : f2 + 0.02, f3, CUM[i], CUM[i] + ' 人', C.pri) + L(f3 + 0.02, 4, CUM[i], CPCT[i] + '%', C.pri);
      });
      s += head(0.88, 1, '一格＝1 人', 40) + head(1.02, 2, '人數÷20＝相對次數', 38) + pop(292, 106, during(1.84, 2), '加起來 100%', 40, C.blue) + head(2.02, 3, '把前面的疊上來', 42, C.pri) + head(3.02, 4, '累積人數÷20', 42, C.pri);

      // 橫軸
      const hot = (x, a, b) => p > a && p < b, tick = x => h.line(X(x), OY, X(x), OY + 8, { w: 4 }) + h.text(X(x) - (x === 100 ? 6 : 0), OY + 40, String(x), { size: 32, fill: x === 60 && (hot(x, 4.72, 5) || hot(x, 7.05, 8)) || x === 80 && hot(x, 7.72, 8) ? C.pri : C.ink });
      s += h.line(OX - 14, OY, X(100) + 14, OY, { w: 4 }) + [0, 20, 40, 60, 80, 100].map(tick).join('');

      // ⑤ 掃到 60 分，5 格藍的才全部塗滿，點才出現
      const P60 = [X(60), Y(10)], P80 = [X(80), Y(16)], wr = E(5.05, 5.35) * (1 - E(6.01, 6.09)), dx = X(60 - 10 * wr), bad = p > 5.03 && p < 6.03, dc = bad ? C.no : C.pri;
      if (p > 4 && p < 6.06) {
        const x = p <= 5 ? X(40 + scan) : dx, o = 1 - on(6, 6.05);
        s += h.g(o, h.line(x, p <= 5 ? 100 : Y(10), x, OY, { c: p <= 5 ? C.pur : C.no, w: 5, op: on(4.04, 4.1) }) + dash([p <= 5 ? h.lerp(X(60), OX, on(4.8, 4.9)) : OX, Y(10)], [dx, Y(10)], dc, on(4.79, 4.8)));
        s += pop(mid(2), Y(10) - 14, during(4.74, 5), '10 人', 36, C.pri) + head(4.72, 5, '到 60 分才算完', 42) + pop(478, 180, during(4.86, 5), '60 分', 40, C.pri) + pop(478, 224, during(4.9, 5), '50%', 40, C.pri);
      }
      // ⑥ 畫在 50：50～60 那半邊的人還沒算到
      s += h.rect(X(50), Y(10), CW / 2, 5 * PH, { fill: C.blue, op: during(5.6, 6) }) + pop(X(50), OY + 40, during(5.35, 6), '50', 32, C.no) + head(5.4, 6, '✗ 未滿 50 分有 10 人', 40, C.no) + pop(520, 206, during(5.62, 6), '可能有人', 38, C.blue) + pop(520, 252, during(5.66, 6), '考 50 幾分', 38, C.blue);

      // ⑨⑩ 60～80 這一欄：16 人疊滿；前面 10 人搬回左邊，剩 6 人
      if (p > 8.04) {
        const go = E(9.06, 9.32), own = p > 9.34;
        for (let q = 0; q < 16; q++) s += on(8.06 + q * 0.034, 8.09 + q * 0.034) > 0 ? cell(OX + (q < 10 ? 3 - go : 3) * CW, q, q >= 10 && own ? 'blue' : 'pri', q < 10 && own ? 0.6 : 1) : '';
        if (p > 8.62) s += h.rect(OX + (3 - go) * CW, Y(10), CW, 10 * PH, { c: C.ink, w: 3, op: own ? 0.6 : 1 }) + h.rect(X(60), Y(16), CW, 6 * PH, { c: C.ink, w: 3 });
        s += h.line(X(60), OY, X(80), OY, { c: C.blue, w: 10 });
        const br = (y1, y2, k, c) => h.path(`M${X(80) + 8} ${y1}H${X(80) + 18}V${y2}H${X(80) + 8}`, { c, w: 4, op: k });
        s += br(Y(16), OY, during(8.62, 9), C.pri) + pop(584, 208, during(8.64, 9), '80%', 38, C.pri) + pop(584, 254, during(8.68, 9), '16 人', 38, C.pri) + head(8.76, 9, '✗ 這一組占 80%', 42, C.no);
        s += dash(P60, [X(80), Y(10)], C.pri, on(9.34, 9.38)) + br(Y(16) + 3, Y(10) - 3, on(9.4, 9.45), C.blue) + head(9.44, 11, '80%−50%＝30%', 42, C.blue) + pop(584, 162, on(9.6, 9.66), '30%', 38, C.blue) + pop(584, 208, on(9.78, 9.84), '6 人', 38, C.blue);
      }
      // ⑧ 60 分的地方：下面橘的＝未滿 60 分，上面綠的＝60 分以上；再讀 80 分
      const bar = (y1, y2, c) => y1 - y2 > 1 ? h.rect(P60[0] - 11, y2, 22, y1 - y2, { fill: c, c: C.ink, w: 3 }) : '', o8 = 1 - on(8, 8.03);
      if (p > 7) s += h.g(o8, bar(OY, h.lerp(OY, Y(10), E(7.04, 7.18)), C.pri) + bar(Y(10), h.lerp(Y(10), Y(20), E(7.34, 7.46)), C.ok)) + pop(520, 232, during(7.18, 8), '未滿 60 分', 38, C.pri) + pop(520, 274, during(7.22, 8), '50%', 36, C.pri) + pop(260, 162, during(7.46, 8), '60 分以上 50%', 34, C.ok) + head(7.54, 8, '100%−50%＝50%', 42, C.ok)
        + dash([X(80), OY], P80, C.pri, on(8.01, 8.04)) + dash(P80, [h.lerp(X(80), OX, E(7.76, 7.87)), Y(16)], C.pri, on(7.76, 7.77));
      // ⑦ 折線：點都在每一組的右端
      const V = [[0, 0]].concat(CPCT.map((n, i) => [(i + 1) * W, n])).map(q => [X(q[0]), Y(q[1] / 5)]), seg = i => on(6.14 + i * 0.14, 6.26 + i * 0.14);
      for (let i = 0; i < 5; i++) if (seg(i) > 0) s += h.seg(V[i], h.mix(V[i], V[i + 1], seg(i)), { c: C.pri, w: 7 });
      V.forEach((q, i) => { const k = i === 3 ? on(4.75, 4.82) : i ? on(6.24 + i * 0.14 - 0.14, 6.3 + i * 0.14 - 0.14) : on(6.08, 6.14); if (k > 0) s += h.circ(i === 3 ? dx : q[0], q[1], 11 * h.back(k), { fill: i === 3 ? dc : C.pri, c: C.ink, w: 3 }); });
      return s + head(6.86, 7, '點都在右端', 42, C.pri);
    },
    prac: [
      { q: '40 人的身高，累積相對次數是：未滿 150 公分 15%、未滿 160 公分 45%、未滿 170 公分 85%、未滿 180 公分 100%。160 以上、未滿 170 公分的占多少？', calc: { f: 'diff', ends: [150, 160, 170, 180], cum: [15, 45, 85, 100], from: 160, to: 170 }, opts: ['85%', '40%', '45%', '15%'], ans: 1,
        why: '用兩點的高度差：85%−45%＝40%。85% 是未滿 170 公分的全部，忘了減前一點；45% 是未滿 160 公分的，讀到前一點；15% 是 100%−85%，那是 170 公分以上的。' },
      { q: '40 人的身高，未滿 170 公分的占 85%。170 公分以上的有幾人？', calc: { f: 'above', n: 40, cum: 85 }, fields: [{ suf: '人', t: 'num' }], ans: [6],
        why: '170 公分以上占 100%−85%＝15%，40 人的 15% 是 6 人。寫 34 的，算成未滿 170 公分的人數；寫 15 的，15 是百分比，還沒換成人數。' },
      { q: '畫累積相對次數折線圖時，150～160 公分這一組的點，要畫在橫軸的哪裡？', calc: { f: 'end', a: 150, b: 160 }, opts: ['155 公分', '150 公分', '160 公分'], ans: 2,
        why: '到 160 公分，這一組的人才全部算完，所以畫在右端 160 公分。155 公分是畫在中間，那是一般次數折線圖的畫法；150 公分是左端，這時這一組都還沒開始算。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CN = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
