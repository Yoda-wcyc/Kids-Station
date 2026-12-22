/* anim/CN.js — 🎬 CN 累積折線圖（八上 5）：20 人的成績一格一人，一組一組疊上去 2、5、10、16、20；這一組到右端才算完，所以點畫在右端；某一組占多少要用兩點的高度差。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const CNT = [2, 3, 5, 6, 4], W = 20;                                  // 每組幾人、一組幾分
  const CUM = CNT.map((_, i) => CNT.slice(0, i + 1).reduce((a, b) => a + b, 0)), N = CUM[4];
  const PCT = CNT.map(n => n * 100 / N), CPCT = CUM.map(n => n * 100 / N);
  const OX = 100, OY = 292, CW = 102, PH = 11;                          // 原點、一組多寬、1 個人多高（20 人＝100%）
  const S = {
    id: 'CN', title: '累積折線圖：點畫在右端', icon: '📈', H: 408,
    key: { cnt: CNT, w: W, cum: CUM, pct: PCT, cpct: CPCT, n: N, ox: OX, oy: OY, cw: CW, ph: PH },
    v0: { in: 0, rel: 0, cum: 0, cp: 0, foc: 0, scan: 0, wr: 0, line: 0, rd: 0, all: 0, df: 0 },
    steps: [
      { t: '20 個人的數學成績，每 20 分一組，一格是 1 個人。每組不包含右邊的分數，最後一組包含 100 分。', v: { in: 5 }, ms: 2000, lin: ['in'] },
      { t: '每組的人數÷20，就是相對次數：10%、15%、25%、30%、20%。加起來是 100%。', v: { rel: 1 } },
      { t: '累積，就是把前面幾組都疊上來。人數變成 2、5、10、16、20 人。', v: { rel: 0, cum: 1 }, ms: 2600 },
      { t: '累積的人數也÷20，叫累積相對次數：10%、25%、50%、80%、100%。', v: { cp: 1 }, ms: 1200 },
      { t: '開始畫點：40～60 這一組，要到 60 分才全部算完。所以點畫在 60 的上面，高度是 50%。', v: { cp: 0, foc: 1, scan: 1 }, ms: 3400, lin: ['scan'] },
      { t: '錯法：畫在中間 50 的上面，變成「未滿 50 分就有 10 人」。有人可能考 50 幾分，算太早了。', v: { wr: 1 }, ms: 1600 },
      { t: '每一組的點都畫在右端，從 (0, 0%) 開始連起來。線只會往上或走平，不會往下。', v: { wr: 0, foc: 0, line: 5 }, ms: 3200, lin: ['line'] },
      { t: '讀圖：未滿 60 分占 50%，所以 60 分以上是 100%−50%＝50%。未滿 80 分占 80%。', v: { rd: 1 }, ms: 1600 },
      { t: '60～80 這一組占多少？直接讀 80% 就錯了，那是未滿 80 分的全部，有 16 人。', v: { rd: 0, all: 1 }, ms: 2000, lin: ['all'] },
      { t: '要用兩點的高度差：80%−50%＝30%。20 人的 30% 是 6 人，跟一開始數的一樣！', v: { df: 1 }, ms: 1800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), M = (x, y, s, size, fill, op, anchor) => h.math(x, y, s, { size, fill, op, anchor, halo: 1 });
      const P = h.plane(OX, OY, CW, [0, 5], [0, 4], 5 * PH), at = (score, pct) => P.at(score / W, pct / 25), L = h.axis(OX, OX + 5 * CW, OY, 0, 100);
      const mid = i => OX + (i + 0.5) * CW, box = (x, n, k, op) => h.rect(x, OY - (n + 1) * PH, CW, PH, { fill: C[k + 'L'], c: C[k], w: 1.5, op });   // 第 n 個人（從 0 起算）的格子
      const cp = v.scan > 0 ? 1 : half(v.cp), bars = c1(1 - v.line * 2);
      let s = P.draw({ lab: 0, name: 0, op: cp });
      // 一格一人；累積＝前面每組的格子滑過來墊在底下。第 5 步起只留 40～60 這一欄
      if (bars > 0.01) CNT.forEach((n, i) => {
        const sc = i === 2 ? v.scan : 0, base = h.lerp(0, CUM[i] - n, v.cum), y = OY - (base + n) * PH - 9; let g = '';
        for (let j = 0; j < i; j++) for (let q = 0; q < CNT[j]; q++) g += box(h.lerp(OX + j * CW, OX + i * CW, v.cum), h.lerp(0, CUM[j] - CNT[j], v.cum) + q, 'pri', c1(v.cum * 4));
        for (let q = 0; q < n; q++) { const seen = sc > 0 && sc < 1 ? Math.max(c1(1 - sc * 6), c1((sc - 0.25) / 0.7 * n - q)) : 1; g += box(OX + i * CW, base + q, 'blue', c1(v.in * 1.4 - i) * seen); }
        g += M(mid(i), y, `${n} 人`, 25, null, c1((v.in * 1.4 - i - 0.5) * 2) * off(v.cum)) + M(mid(i), y, `${CUM[i]} 人`, 25, null, c1(v.cum * 5 - 4) * (v.scan > 0 ? c1(1 - v.scan * 6) : 1));
        s += h.g(bars * (i === 2 ? 1 : v.scan > 0 ? c1(1 - v.scan * 6) : 1), g);
      });
      s += h.g(c1(v.in), h.arrow([OX - 6, OY], [OX + 5 * CW + 18, OY], { w: 3 }) + [0, 20, 40, 60, 80, 100].map(x => h.line(L.x(x), OY - 6, L.x(x), OY + 8, { w: 2 }) + h.text(L.x(x), OY + 36, String(x), { size: 22 })).join('') + h.text(44, OY + 36, '分數', { size: 24 }));
      // 縱軸只標 0、50、100%
      s += h.g(cp, [0, 50, 100].map(p => h.text(OX - 10, at(0, p)[1] + 8, p + '%', { size: 22, anchor: 'end' })).join('') + M(OX + 16, 40, '累積相對次數', 25, null, 1, 'start'));
      s += M(OX + 16, 40, '一格＝1 個人', 26, null, c1(v.in - 0.5) * off(v.rel) * off(v.cum), 'start') + M(OX + 16, 40, '人數÷20＝相對次數', 26, null, half(v.rel), 'start') + M(OX + 16, 40, '把前面的都疊上來', 26, C.pri, v.scan > 0 ? 0 : half(v.cum) * off(v.cp), 'start');
      const row = (a, ps, op, c) => h.g(op, h.text(OX - 4, 382, a, { size: 22, anchor: 'end' }) + ps.map((p, i) => M(mid(i), 382, p + '%', 28, c)).join(''));
      s += row('相對次數', PCT, half(v.rel), C.blue) + row('累積', CPCT, half(v.cp), C.pri);
      const cap = (t, c, op) => M(320, 386, t, 28, c, op), p60 = at(60, 50), p80 = at(80, 80);
      // 第 5 步：掃到 60 分才算完，點才出現
      if (v.foc > 0.01) {
        const x = L.x(40 + W * c1((v.scan - 0.25) / 0.7)), on = v.scan >= 1 ? 1 : c1((v.scan - 0.94) * 20);
        s += h.g(half(v.foc), h.line(x, OY, x, 72, { c: C.pur, w: 4, dash: '9 7', op: 1 - v.wr }) + h.seg(at(0, 50), p60, { c: C.ok, w: 3, dash: '7 6', op: on * off(v.wr) }) + h.circ(p60[0], p60[1], 9, { fill: C.ok, op: on }) + M(p60[0] - 14, p60[1] - 16, '60 分，50%', 26, C.ok, on * off(v.wr), 'end') + cap('到 60 分，10 個人才全部算完', C.ok, on * off(v.wr)));
      }
      // 第 6 步：點滑到 50 上面
      if (v.wr > 0.01) { const q = at(60 - 10 * v.wr, 50), o = v.line > 0 ? c1(1 - v.line * 2) : half(v.wr);
        s += h.line(q[0], q[1], q[0], OY, { c: C.no, w: 4, op: o }) + h.seg(at(0, 50), q, { c: C.no, w: 3, dash: '7 6', op: o }) + h.circ(q[0], q[1], 9, { fill: C.paper, c: C.no, w: 5, op: v.wr })
          + h.g(o, M(q[0] - 6, q[1] - 18, '✗ 50 分，50%', 26, C.no) + h.text(q[0], OY + 36, '50', { size: 22, fill: C.no }) + ['藍色這 5 人，', '可能有人考', '50 幾分'].map((t, i) => M(424, [204, 232, 266][i], t, 25, null, 1, 'start')).join('') + cap('✗ 未滿 50 分就有 10 人？算太早了', C.no)); }
      if (v.all > 0.01) {   // 第 9、10 步：60～80 這一欄疊了 16 人，扣掉前面 10 人剩 6 人
        for (let q = 0; q < CUM[3]; q++) s += box(OX + 3 * CW, q, 'no', c1(v.all * 20 - q) * (1 - v.df)) + (q < CUM[2] ? '' : box(OX + 3 * CW, q, 'ok', v.df));
        s += h.line(L.x(60), OY, L.x(80), OY, { c: C.blue, w: 8, op: v.all });
      }
      // 第 7 步以後：折線
      if (v.line > 0.01) {
        const V = [[0, 0]].concat(CPCT.map((p, i) => [(i + 1) * W, p])).map(p => at(p[0], p[1]));
        for (let i = 0; i < 5; i++) { const k = c1(v.line - i); if (k > 0) s += h.seg(V[i], h.mix(V[i], V[i + 1], k), { c: C.pur, w: 5 }); }
        V.forEach((p, i) => { s += h.circ(p[0], p[1], 7, { fill: C.pur, op: c1((v.line - i) * 8 + 1) }); });
        s += cap('點都在每一組的右端', C.pur, v.all > 0 ? 0 : c1(v.line - 4) * off(v.rd));
      }
      // 第 8 步：讀 60 分、80 分
      if (v.rd > 0.01) s += h.g(half(v.rd), h.arrow([p60[0], p60[1] - 8], [p60[0], at(0, 100)[1]], { c: C.ok, w: 5 }) + h.arrow([p60[0], OY], [p60[0], p60[1] + 8], { c: C.blue, w: 5 }) + h.seg(p80, [p80[0], OY], { c: C.mute, w: 3, dash: '7 6' })
        + M(p60[0] - 14, 150, '60 分以上 50%', 26, C.ok, 1, 'end') + M(p60[0] + 12, 206, '未滿', 24, C.blue, 1, 'start') + M(p60[0] + 12, 231, '60 分', 24, C.blue, 1, 'start') + M(p60[0] + 12, 264, '50%', 24, C.blue, 1, 'start') + M(p80[0] - 12, p80[1] - 6, '80%', 26, C.pur, 1, 'end') + cap('100%−50%＝50%', C.ok));
      // 第 9、10 步的括線和算式
      if (v.all > 0.01) {
        const X = p80[0], o = half(v.all) * off(v.df), d = half(v.df), br = (y1, y2, a, b, c, op) => h.g(op, h.path(`M${X + 8} ${y1}H${X + 18}V${y2}H${X + 8}`, { c, w: 3 }) + M(X + 26, (y1 + y2) / 2 - 5, a, 26, c, 1, 'start') + M(X + 26, (y1 + y2) / 2 + 25, b, 26, c, 1, 'start'));
        s += br(p80[1], OY, '80%', '16 人', C.no, o) + cap('✗ 80% 是未滿 80 分的全部', C.no, o);
        s += h.g(d, h.seg(at(0, 80), p80, { c: C.ok, w: 3, dash: '7 6' }) + h.seg(at(0, 50), [X, p60[1]], { c: C.ok, w: 3, dash: '7 6' }) + h.text(OX - 10, p80[1] + 8, '80%', { size: 22, anchor: 'end' }) + cap('80%−50%＝30%，20 人的 30% 是 6 人 ✓', C.ok)) + br(p80[1], p60[1], '30%', '6 人', C.ok, d);
      }
      return s;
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
