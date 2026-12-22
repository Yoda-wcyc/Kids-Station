/* anim/BB.js — 🎬 BB 二元一次方程式（七下 1-1）：紅球 2 分、藍球 1 分，一共 8 分；2 藍換 1 紅，一組一組找出 5 組解，再加「一共 6 顆」只剩 (2, 4)。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PT = [2, 1], TOTAL = 8, COUNT = 6;         // 紅、藍一顆幾分；總分；總顆數
  const SOL = [0, 1, 2, 3, 4].map(x => [x, (TOTAL - PT[0] * x) / PT[1]]), HIT = 2;   // 5 組解；第 HIT 組的顆數剛好 6
  const U = 40, X0 = 30, HT = 36, RY = i => 100 + i * 46, BAD = [4, 2];              // 1 分畫幾點寬、每一列的位置；順序寫反的那組
  const S = {
    id: 'BB', title: '二元一次方程式：很多組解', icon: '🪙', H: 400,
    key: { pt: PT, total: TOTAL, count: COUNT, sol: SOL, hit: HIT, bad: BAD, u: U, x0: X0, more: [[0.5, 7], [1.5, 5], [-1, 10]] },
    // p＝第幾步；b：球掉下來；r：排出幾列；k：沒有限制的解出現幾個；q：檢查到第幾列；w：最後兩排畫到幾分
    v0: { p: 0, b: 0, r: 0, k: 0, q: 0, w: 0 },
    steps: [
      { t: '紅球一顆 2 分、藍球一顆 1 分，一共 8 分。紅球 x 顆、藍球 y 顆，就是 2x＋y＝8。', v: { p: 1, b: 1 }, ms: 1300 },
      { t: '先試 0 顆紅球：x＝0，8 分全靠藍球，所以 y＝8。寫成 (0, 8)，前面是 x、後面是 y。', v: { p: 2, r: 1 }, ms: 2200, lin: ['r'] },
      { t: '2 顆藍球換成 1 顆紅球，分數不變。所以 x 多 1，y 就少 2，得到 (1, 6)。', v: { p: 3, r: 2 }, ms: 2400, lin: ['r'] },
      { t: '一直換下去：(2, 4)、(3, 2)、(4, 0)。藍球用完，就不能再換了。', v: { p: 4, r: 5 }, ms: 4500, lin: ['r'] },
      { t: '顆數只能是 0 以上的整數，所以有 5 組解。沒有這個限制，x 還可以是 0.5、−1，解有無限多組。', v: { p: 5, k: 4 }, ms: 2600, lin: ['k'] },
      { t: '再加一個條件：一共 6 顆，x＋y＝6。兩條要同時成立，叫做聯立方程式。', v: { p: 6 }, ms: 1200 },
      { t: '5 組一個一個數顆數，只有 (2, 4) 剛好 6 顆。它兩條都對，就是聯立方程式的解。', v: { p: 7, q: 5 }, ms: 3600, lin: ['q'] },
      { t: '順序不能寫反！(4, 2) 是 4 紅 2 藍，2×4＋2＝10 分，不是 8 分。', v: { p: 8, w: 10 }, ms: 3000, lin: ['w'] }
    ],
    draw(v, h) {
      // hold(a, b)＝第 a～b 步出現：換步時舊的先淡出，新的再淡入
      const C = h.C, c1 = h.clamp01, hold = (a, b) => Math.min(c1((v.p - a + 0.8) * 6), c1(1 - (v.p - b) * 6));
      const row = (y, ts, o) => ts.map((t, i) => h.math([90, 140, 185, 235, 285][i], y, t, Object.assign({ size: 30 }, o))).join('');
      const xs = c => X0 + c * U, pr = s => `(${h.n(s[0])}, ${h.n(s[1])})`;
      // 紅球 2 格寬、藍球 1 格寬；c＝從第幾格開始
      const red = (c, y, op) => h.g(op, h.rect(xs(c) + 2, y, 2 * U - 4, HT, { fill: C.noL, c: C.no, w: 3, rx: 18 }) + h.text(xs(c + 1), y + 26, PT[0], { size: 22, fill: C.no }));
      const blue = (c, y, op) => h.g(op, h.circ(xs(c + 0.5), y + HT / 2, 17, { fill: C.blueL, c: C.blue, w: 3 }) + h.text(xs(c + 0.5), y + 26, PT[1], { size: 22, fill: C.blue }));
      let s = '';
      s += h.g(hold(1, 8), row(36, ['2x', '＋', 'y', '＝', TOTAL]) + h.text(355, 35, '分數', { size: 24 }));
      const e2 = hold(6, 8);
      s += h.g(e2, row(76, ['x', '＋', 'y', '＝', COUNT], { fill: C.pur }) + h.text(355, 75, '顆數', { size: 24, fill: C.pur }), `translate(${Math.round((1 - e2) * 60)} 0)`);

      const dy = (1 - v.b) * -40;
      s += h.g(hold(1, 1), h.rect(110, 130 + dy, 160, 80, { fill: C.noL, c: C.no, w: 4, rx: 40 }) + h.text(190, 181 + dy, '2 分', { size: 32, fill: C.no }) + h.circ(450, 170 + dy, 40, { fill: C.blueL, c: C.blue, w: 4 }) + h.text(450, 181 + dy, '1 分', { size: 30, fill: C.blue })
        + h.text(190, 256, '紅球 x 顆', { size: 28 }) + h.text(450, 256, '藍球 y 顆', { size: 28 }) + h.rect(200, 300, 240, 56, { fill: C.okL, c: C.ok, rx: 12 }) + h.text(320, 338, '一共 8 分', { size: 30 }));

      const list = hold(2, 7);
      if (list) {
        let g = h.text(440, 80, '(x, y)', { size: 26 });
        g += h.rect(20, RY(HIT) - 4, 600, HT + 8, { fill: C.okL, c: C.ok, w: 3, rx: 10, op: c1(v.q - HIT) });
        SOL.forEach((so, i) => {
          const t = c1(v.r - i), m = i ? c1((t - 0.35) / 0.45) : 1, y = RY(i);   // 先排成上一列的樣子，再把 2 顆藍球換成 1 顆紅球
          if (!t) return;
          const inn = c1(t * 4);
          for (let j = 0; j < i - 1; j++) g += red(2 * j, y, inn);
          if (i) g += red(2 * i - 2, y, c1(m * 2 - 1)) + h.g(c1(1 - m * 2), blue(2 * i - 2, y, inn) + blue(2 * i - 1, y, inn));
          for (let j = 2 * i; j < TOTAL; j++) g += blue(j, y, i ? inn : c1(t * 9 - j));
          g += h.math(440, y + 27, pr(so), { size: 28, op: c1((t - 0.8) * 5) });
          const n = so[0] + so[1], hit = n === COUNT;
          g += h.text(562, y + 27, `${n} 顆 ${hit ? '✓' : '✗'}`, { size: 26, fill: hit ? C.ok : C.no, op: c1((v.q - i) * 2) });
        });
        g += h.g(hold(3, 4) * c1((v.r - 1.8) * 5), h.arrow([505, RY(0) + 20], [505, RY(1) + 22], { c: C.pri }) + h.text(566, RY(0) + 24, 'x 多 1', { size: 26, fill: C.pri }) + h.text(566, RY(0) + 62, 'y 少 2', { size: 26, fill: C.pri }));
        g += h.g(hold(5, 5), h.path(`M500 ${RY(0)}H512V${RY(4) + HT}H500`, { c: C.ok, w: 4 }) + h.text(566, RY(2) + 28, '5 組', { size: 32, fill: C.ok })
          + h.text(104, 368, '沒有限制：', { size: 24 }) + S.key.more.map((q, i) => h.math([240, 362, 486][i], 368, pr(q), { size: 26, fill: C.pur, op: c1(v.k - i) })).join('') + h.text(576, 368, '……', { size: 24, op: c1(v.k - 3) }));
        g += h.text(320, 368, '哪一組兩條都對？', { size: 28, op: hold(6, 6) }) + h.text(320, 368, '(2, 4)：8 分、6 顆，兩條都對', { size: 28, fill: C.ok, op: hold(7, 7) * c1(v.q - 4) });
        s += h.g(list, g);
      }
      // 順序寫反：兩排都從 0 分開始排，看有沒有剛好到 8 分
      const bar = (y, [x, n], tag, k) => {
        let g = h.text(xs(0), y - 12, tag, { size: 26, anchor: 'start' }), c = 0;
        for (let j = 0; j < x; j++, c += 2) g += red(c, y, c1(v.w - c));
        for (let j = 0; j < n; j++, c++) g += blue(c, y, c1(v.w - c));
        return g + h.text(545, y + 28, `${c} 分 ${c === TOTAL ? '✓' : '✗'}`, { size: 30, fill: C[k], op: c1(v.w - c + 1) });
      };
      s += h.g(hold(8, 8), bar(142, SOL[HIT], '(2, 4)：2 紅 4 藍', 'ok') + bar(240, BAD, '(4, 2)：4 紅 2 藍', 'no') + h.line(xs(8), 132, xs(8), 290, { c: C.pri, w: 4, dash: '8 6' }) + h.text(xs(8), 316, '8 分', { size: 24, fill: C.pri }) + h.math(320, 368, '2×4＋2＝10，不是 8', { size: 30, fill: C.no }));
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
