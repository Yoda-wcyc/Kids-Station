/* anim/BB.js — 🎬 BB 二元一次方程式（七下 1-1）：紅球 2 分、藍球 1 分，一共 8 分；2 藍換 1 紅，一組一組找出 5 組解，再加「一共 6 顆」只剩 (2, 4)。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：紅球直徑 2 格、藍球 1 格，8 分的架子永遠排滿；換一次就多一張解。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const PT = [2, 1], TOTAL = 8, COUNT = 6;         // 紅、藍一顆幾分；總分；總顆數
  const SOL = [0, 1, 2, 3, 4].map(x => [x, (TOTAL - PT[0] * x) / PT[1]]), HIT = 2;   // 5 組解；第 HIT 組的顆數剛好 6
  const BAD = [4, 2];   // 順序寫反的那組
  const ROW = { x0: 56, u: 66, fl: 222 }, TWO = { x0: 40, u: 52, f1: 164, fl: 354 }, MORE = [[0.5, 7], [1.5, 5], [-1, 10]];   // 架子：左邊、1 分多寬、地板高度；最後一步上下兩排（f1、fl）用小一點的
  const S = {
    id: 'BB', title: '二元一次方程式：很多組解', icon: '🪙', H: 384, look: 2,
    key: { pt: PT, total: TOTAL, count: COUNT, sol: SOL, hit: HIT, bad: BAD, u: 40, x0: 30, more: MORE },
    geo: { row: ROW, two: TWO },   // 圖的位置（test 用）
    v0: { s: 0 },   // s＝演到第幾步
    steps: [
      { t: '紅球一顆 2 分、藍球一顆 1 分，一共 8 分。紅球 x 顆、藍球 y 顆，就是 2x＋y＝8。', v: { s: 1 }, ms: 2600, lin: ['s'] },
      { t: '先試 0 顆紅球：x＝0，8 分全靠藍球，所以 y＝8。寫成 (0, 8)，前面是 x、後面是 y。', v: { s: 2 }, ms: 2800, lin: ['s'] },
      { t: '2 顆藍球換成 1 顆紅球，分數不變。所以 x 多 1，y 就少 2，得到 (1, 6)。', v: { s: 3 }, ms: 3000, lin: ['s'] },
      { t: '一直換下去：(2, 4)、(3, 2)、(4, 0)。藍球用完，就不能再換了。', v: { s: 4 }, ms: 5000, lin: ['s'] },
      { t: '顆數只能是 0 以上的整數，所以有 5 組解。沒有這個限制，x 還可以是 0.5、−1，解有無限多組。', v: { s: 5 }, ms: 4600, lin: ['s'] },
      { t: '再加一個條件：一共 6 顆，x＋y＝6。兩條要同時成立，叫做聯立方程式。', v: { s: 6 }, ms: 2800, lin: ['s'] },
      { t: '5 組一個一個數顆數，只有 (2, 4) 剛好 6 顆。它兩條都對，就是聯立方程式的解。', v: { s: 7 }, ms: 5000, lin: ['s'] },
      { t: '順序不能寫反！(4, 2) 是 4 紅 2 藍，2×4＋2＝10 分，不是 8 分。', v: { s: 8 }, ms: 3800, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, on = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1), out = i => 1 - on(P(i), 0, 0.035);   // P(i)＝第 i 步演到哪裡；out(i)＝第 i 步一開始就收掉
      const pop = (x, y, p, s, z, fill) => h.pop(x, y, p, h.math(0, 0, s, { size: z, fill })), X = C.no, Y = C.blue;   // x 紅、y 藍，從頭到尾同色
      // 一串不同顏色的字，整串以 x 為中心
      const run = (x, y, z, ts) => { let c = x - ts.reduce((n, t) => n + h.mathW(t[0], z) + 3, -3) / 2; return ts.map(t => { const g = h.math(c, y, t[0], { size: z, fill: t[1], anchor: 'start' }); c += h.mathW(t[0], z) + 3; return g; }).join(''); };
      const pair = (x, y, z, q) => run(x, y, z, [['('], [h.n(q[0]), X], [','], [h.n(q[1]), Y], [')']]);
      const EQ1 = [['2x', X], ['＋'], ['y', Y], ['＝'], [TOTAL + '']], EQ2 = [['x', X], ['＋'], ['y', Y], ['＝'], [COUNT + '']];
      // 紅球直徑佔 2 格、藍球 1 格，都站在地板上；c＝從第幾格開始
      const ball = (T, k, c, p, op, up) => {
        const w = PT[k] * T.u / 2, x = T.x0 + c * T.u + w, y = T.fl - w - (up || 0), z = k ? 34 : 48, a = (cx, cy) => h.circ(cx, cy, w - 2, { fill: k ? C.blueL : C.noL, c: C.ink, w: 3.5 }) + h.text(cx, cy + z * 0.36, PT[k], { size: z, fill: k ? Y : X });
        return p >= 1 ? h.g(op, a(x, y)) : h.g(op, h.pop(x, y, p, a(0, 0)));
      };
      const shelf = (T, op) => { let g = h.line(T.x0, T.fl - 34, T.x0, T.fl + 2, { w: 6 }) + h.line(T.x0 + TOTAL * T.u, T.fl - 34, T.x0 + TOTAL * T.u, T.fl + 2, { w: 6 }); for (let i = 1; i < TOTAL; i++) g += h.line(T.x0 + i * T.u, T.fl - 8, T.x0 + i * T.u, T.fl, { w: 3 }); return h.g(op, g + h.line(T.x0, T.fl + 2, T.x0 + TOTAL * T.u, T.fl + 2, { w: 6 })); };
      // k 組換法：整數＝排好；中間＝2 顆藍球拿起來，1 顆紅球補進去
      const swap = k => {
        const i = Math.min(4, Math.floor(k + 1e-6)), t = k - i; let g = '';
        for (let j = 0; j < i; j++) g += ball(ROW, 0, 2 * j, 1);
        for (let c = 2 * i; c < TOTAL; c++) g += c < 2 * i + 2 && t > 0.001 ? ball(ROW, 1, c, 1, 1 - on(t, 0.3, 0.5), 60 * E(on(t, 0, 0.5))) : ball(ROW, 1, c, 1);
        return t > 0.5 ? g + ball(ROW, 0, 2 * i, on(t, 0.5, 1)) : g;
      };
      const p1 = P(1), p2 = P(2), p3 = P(3), p4 = P(4), p5 = P(5), p6 = P(6), p7 = P(7), p8 = P(8), fl = h.lerp(ROW.fl, TWO.fl, E(on(p8, 0, 0.12)));
      let s = h.band(fl + 4, C.priL);

      // 第 1 步：兩種球、幾顆，合成一條式子；第 2 步起式子搬到最上面
      s += h.g(out(2), ball({ x0: 90, u: 66, fl: ROW.fl }, 0, 0, on(p1, 0, 0.2)) + pop(282, 172, on(p1, 0.12, 0.28), '2 分', 44, X) + ball({ x0: 390, u: 66, fl: ROW.fl }, 1, 0, on(p1, 0.25, 0.42)) + pop(512, 202, on(p1, 0.35, 0.5), '1 分', 44, Y) + pop(156, 276, on(p1, 0.45, 0.6), 'x 顆', 40, X) + pop(423, 276, on(p1, 0.52, 0.67), 'y 顆', 40, Y));
      const up = E(on(p2, 0, 0.16)), side = E(on(p6, 0, 0.2)), ez = h.lerp(h.lerp(1.4, 1, up), 0.95, side);
      s += h.g(out(8), h.g(1, h.rect(-122, -40, 244, 58, { fill: C.paper, c: C.ink, w: 3, rx: 16, op: side }) + run(0, 3, 42, EQ1), `translate(${h.lerp(320, 170, side).toFixed(1)} ${h.lerp(350, 52, up).toFixed(1)}) scale(${(ez * h.back(on(p1, 0.68, 0.9))).toFixed(3)})`)
        + h.pop(470, 52, on(p6, 0.4, 0.6), h.g(1, h.rect(-122, -40, 244, 58, { fill: C.paper, c: C.ink, w: 3, rx: 16 }) + run(0, 3, 42, EQ2), 'scale(0.95)')));

      // 中間：8 分的架子，永遠剛好排滿
      if (p2 > 0 && p8 < 0.06) {
        s += h.g(on(p2, 0.02, 0.1) * out(8), shelf(ROW));
        const hop = (p, a, d) => [0, 1, 2].reduce((n, j) => n + on(p, a + j * d, a + j * d + 0.14), 0);
        const k = p7 > 0 ? [0, 1, 2, 3].reduce((n, j) => n + on(p7, 0.09 + j * 0.15, 0.18 + j * 0.15), 0) - 2 * on(p7, 0.74, 0.84) : on(p3, 0.05, 0.55) + hop(p4, 0.03, 0.32);
        if (p6 > 0) { if (p7 > 0) s += h.g(out(8), swap(k)); else for (let c = 0; c < TOTAL; c++) s += ball(ROW, 1, c, on(p6, 0.04 + c * 0.03, 0.12 + c * 0.03)); }
        else if (p3 > 0) s += h.g(1 - on(p5, 0.36, 0.4), swap(k));
        else for (let c = 0; c < TOTAL; c++) s += ball(ROW, 1, c, on(p2, 0.08 + c * 0.055, 0.2 + c * 0.055));
        s += h.g(out(4), pop(320, 132, on(p3, 0.55, 0.7), 'x 多 1', 42, X) + pop(490, 132, on(p3, 0.68, 0.83), 'y 少 2', 42, Y));
        // 沒有整數限制：半顆紅球也排得滿
        const r = ROW.u - 2, hx = ROW.x0 + ROW.u, hy = ROW.fl - ROW.u;
        let half = h.pop(hx - r / 2, hy, on(p5, 0.4, 0.5), h.path(`M${r / 2} ${-r}A${r} ${r} 0 0 0 ${r / 2} ${r}Z`, { fill: C.noL, c: C.ink, w: 3.5 }) + h.text(4, 12, PT[0] * MORE[0][0], { size: 34, fill: X }));
        for (let c = 1; c < TOTAL; c++) half += ball(ROW, 1, c, on(p5, 0.4 + c * 0.015, 0.5 + c * 0.015));
        s += h.g(out(6), half + h.pop(240, 132, on(p5, 0.6, 0.7), pair(0, 0, 38, MORE[0])) + h.pop(405, 132, on(p5, 0.72, 0.82), pair(0, 0, 38, MORE[2])) + pop(530, 132, on(p5, 0.85, 0.95), '……', 38));

        // 下面：找到的解一張一張排好
        const born = [on(p2, 0.75, 0.9), on(p3, 0.83, 0.96), ...[0, 1, 2].map(j => on(p4, 0.17 + j * 0.32, 0.23 + j * 0.32))], cur = p6 > 0 ? Math.round(k) : -1;
        SOL.forEach((q, i) => {
          const hit = i === HIT, x = 72 + i * 124, t = 0.03 + i * 0.15, say = on(p7, t, t + 0.06), win = on(p7, t + 0.07, t + 0.12);   // 數完就知道：剛好 6 顆的變綠，其他變淡
          s += h.g(out(8) * (hit ? 1 : 1 - 0.45 * win), h.pop(x, 273, born[i], h.rect(-57, -29, 114, 58, { fill: hit && win ? C.okL : C.paper, c: hit && win ? C.ok : C.ink, w: hit && win || p7 > 0 && p7 < 0.74 && cur === i ? 6 : 3, rx: 12 }) + pair(0, 13, 37, q)) + pop(x, 350, say, `${q[0] + q[1]} 顆`, 38, hit && win ? C.ok : C.ink));
        });
        s += h.g(out(6), h.g(on(p5, 0.02, 0.1), h.path('M20 316V326H620V316', { c: C.ink, w: 4 })) + pop(320, 366, on(p5, 0.06, 0.2), '5 組', 42)) + h.g(out(7), pop(320, 352, on(p6, 0.7, 0.85), '哪一組兩條都對？', 38));
      }

      // 第 8 步：順序寫反，同一種架子上下比
      if (p8 > 0.03) [SOL[HIT], BAD].forEach(([x, y], i) => {
        const T = Object.assign({}, TWO, { fl: i ? TWO.fl : TWO.f1 }), a = 0.03 + i * 0.38, t = c => on(p8, a + c * 0.03, a + 0.08 + c * 0.03), n = x * PT[0] + y * PT[1]; let g = shelf(T, on(p8, 0.03, 0.08));
        for (let j = 0; j < x; j++) g += ball(T, 0, 2 * j, t(2 * j));
        for (let j = 0; j < y; j++) g += ball(T, 1, 2 * x + j, t(2 * x + j));
        const good = n === TOTAL, tag = on(p8, a, a + 0.05), sum = on(p8, a + 0.36, a + 0.46), y0 = T.fl - 124;
        s += g + h.pop(100, y0, tag, pair(0, 0, 42, [x, y])) + pop(184, y0, sum, good ? '✓' : '✗', 42, good ? C.ok : C.ink) + h.pop(400, y0, sum, run(0, 0, 42, good ? [[`${n} 分`]] : [[`2×${x}`, X], ['＋'], [y + '', Y], ['＝'], [`${n} 分`]]));
      });
      return s;
    },
    prac: [
      { q: '哪一個是 3x＋y＝11 的解？', calc: { f: 'eq', eqs: [[3, 1, 11]] }, opts: ['(5, 2)', '(3, 3)', '(2, 5)', '(3, 8)'], ans: 2,
        why: '把 x＝2、y＝5 放進去：3×2＋5＝11，剛好。(5, 2) 是順序寫反，3×5＋2＝17；(3, 3) 是沒有代回去算，3×3＋3＝12；(3, 8) 是忘了 x 要乘 3，3×3＋8＝17。' },
      { q: '哪一組同時是 x＋y＝7 和 2x＋y＝10 的解？', calc: { f: 'eq', eqs: [[1, 1, 7], [2, 1, 10]] }, opts: ['(3, 4)', '(4, 3)', '(2, 5)', '(1, 8)'], ans: 0,
        why: '3＋4＝7，2×3＋4＝10，兩條都對。(4, 3) 是順序寫反，2×4＋3＝11；(2, 5) 只有第一條對，2×2＋5＝9；(1, 8) 只有第二條對，1＋8＝9。' },
      { q: '3x＋y＝9，x、y 都是 0 以上的整數。一共有幾組解？', calc: { f: 'count', eq: [3, 1, 9] }, fields: [{ suf: '組', t: 'num' }], ans: [4],
        why: '從 x＝0 開始一個一個試：(0, 9)、(1, 6)、(2, 3)、(3, 0)，一共 4 組。寫 1 是找到一組就停了；寫 2 是漏掉有 0 的那兩組。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BB = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
