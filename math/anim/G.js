/* anim/G.js — 🎬 G 小數位值和排大小（1.3、0.0876、1.2045、0.4 由小到大；位值合成 36.54128；2.9968 取到第二位＝3.00）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：位值格＋積木捆十換一、數線插牌子、數字牌一路進位。 */
(function (G) {
  'use strict';
  const SUM = '36.54128', XS = ['1.3', '0.0876', '1.2045', '0.4'], SORTED = XS.slice().sort((a, b) => a - b);   // 畫面排序用（四個數都夠短，浮點比大小沒問題；test 用整數驗）
  const DIG = SUM.replace('.', '').split(''), CX = i => 64 + i * 82 + (i < 2 ? 0 : 24);   // 七格位值，小數點在第 2、3 格中間
  const CARDS = [['36 個 1', 'blue', 176, 162], ['5 個 0.1', 'pri', 464, 162], ['41 個 0.001', 'pur', 176, 252], ['28 個 0.00001', 'ok', 464, 252]], OWN = [0, 0, 1, 2, 2, 3, 3];   // 四袋；每一位的數字是哪一袋來的（同一個顏色）
  const NX = x => 40 + x * 370, LBL = [84, 206, 483, 592];   // 數線 0～1.5；四張牌子依大小排的位置
  const RX = [98, 222, 330, 438, 546];   // 2 . 9 9 6 8 五張數字牌
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.91, k - 0.81) : 1 - seg(sc, k + 0.03, k + 0.13));   // 場景 k 的不透明度：sc 線性走 1→2→3，舊場景快退完時新場景就進來（只重疊一點點，不會閃空白）
  const S = {
    id: 'G', title: '小數位值和排大小', icon: '🔢', H: 336, look: 2,
    key: { items: [[36, 0], [5, 1], [41, 3], [28, 5]], sum: SUM, xs: XS, sorted: SORTED, round: { x: '2.9968', dp: 2, r: '3.00' } },   // test 用整數暴力法對
    v0: { sc: 1, d1: 0, p2: 0, p3: 0, m: 0, o: 0, r1: 0, cr: 0 },
    steps: [
      { t: '36 個 1、5 個 0.1、41 個 0.001、28 個 0.00001 合起來是多少？先放 36 和 0.5。', v: { d1: 1 }, ms: 2000, lin: ['d1'] },
      { t: '41 個 0.001：每 10 個換 1 個 0.01，變成 0.041。', v: { p2: 1 }, ms: 3000, lin: ['p2'] },
      { t: '28 個 0.00001 也一樣換，變成 0.00028。合起來是 36.54128！', v: { p3: 1 }, ms: 3000, lin: ['p3'] },
      { t: '把 1.3、0.0876、1.2045、0.4 放上數線。由小到大＝從左到右！', v: { sc: 2, m: 1 }, ms: 3000, lin: ['sc', 'm'] },
      { t: '先比整數，再比十分位。0.0876＜0.4＜1.2045＜1.3。', v: { o: 1 }, ms: 1800, lin: ['o'] },
      { t: '2.9968 取到小數第二位：看第三位是 6，五以上要進位。', v: { sc: 3, r1: 1 }, ms: 2200, lin: ['sc', 'r1'] },
      { t: '第二位 9 加 1 變 10，一路進位到個位。答案是 3.00，兩個 0 要寫！', v: { cr: 3 }, ms: 3000, lin: ['cr'] }
    ],
    draw(v, h) {
      const C = h.C;
      const tile = (x, y, w, ht, t, z, o = {}) => h.rect(x - w / 2, y - ht / 2, w, ht, { fill: o.bg || C.paper, c: o.c || C.ink, w: o.w || 3, rx: 14 }) + h.text(x, y + z * 0.36, t, { size: z, fill: o.fill });
      let s = '';
      // ── 場景 1：四袋數，一袋一袋放進位值格
      const mg = seg(v.p3, 0.8, 0.95), done = v.p3 > 0.97, g3 = seg(v.p2, 0, 0.18);
      let a = '';
      DIG.forEach((d, i) => { a += h.rect(CX(i) - 37, 10, 74, 86, { fill: C.paper, c: C.mute, w: 3, rx: 12, dash: '8 7', op: 1 - mg }); });
      a += h.rect(24, 8, 592, 92, { fill: C.paper, c: C.ink, w: 4, rx: 16, op: mg });
      if (!done) a += h.circ(h.lerp(187, 254, mg), h.lerp(84, 76, mg), 7);
      const card = (k, x, y, op, p) => h.g(op, h.pop(x, y, p, tile(0, 0, 264, 72, CARDS[k][0], 36, { bg: C[CARDS[k][1] + 'L'], c: C[CARDS[k][1]], w: 4, fill: C[CARDS[k][1]] })));
      CARDS.forEach(([, , x, y], k) => {
        const p = seg(v.d1, k * 0.1, k * 0.1 + 0.25), used = k < 2 ? 1 - 0.45 * seg(v.d1, 0.6, 0.9) : 1;   // 放完的那一袋變淡
        if (k !== 2) a += card(k, x, y, used * (1 - g3), p);
        else a += card(k, h.lerp(x, 148, g3), h.lerp(y, 160, g3), 1 - seg(v.p3, 0, 0.1), p);
      });
      a += card(3, 148, 160, 1, seg(v.p3, 0.08, 0.2));
      // 數字：36、5 從袋子飛上去；其他等積木到位才彈出來
      const at = [0.6, 0.6, 0.72], ready = i => i < 5 ? seg(v.p2, 0.72, 0.84) : seg(v.p3, 0.66, 0.78);
      DIG.forEach((d, i) => {
        const col = C[CARDS[OWN[i]][1]], t = i < 3 ? seg(v.d1, at[i], at[i] + 0.26) : 1, near = 178 + i * 44 + (i < 2 ? 0 : 20), p = i < 3 ? (t > 0 ? 1 : 0) : ready(i);
        const inner = h.rect(-37, -43, 74, 86, { fill: C[CARDS[OWN[i]][1] + 'L'], c: col, w: 4, rx: 12, op: 1 - 2.5 * mg }) + h.text(0, 21 + 6 * mg, d, { size: 58 + 18 * mg, fill: col });
        if (!done) a += h.pop(h.lerp(CX(i), near, mg), h.lerp(116, 53, t), p, inner);   // 最後往中間靠攏，合成一個數
      });
      // n 個小積木：每 10 個捆成一條，搬到左邊一格
      const blk = (col, n, p, cN, op, ans, uL, uR, dx = 0) => {   // dx：捆好的往左多挪一點，下面兩個單位字才放得下
        const R = Math.floor(n / 10), left = n % 10, z = 15, cube = (x, y) => h.rect(x - z / 2, y - z, z, z, { fill: C[cN], c: C.paper, w: 1.5, rx: 3 });
        let o = '';
        for (let r = 0; r <= R; r++) {
          const tie = r < R ? seg(p, 0.28 + r * 0.03, 0.4 + r * 0.03) : 0, mv = r < R ? seg(p, 0.42 + r * 0.05, 0.56 + r * 0.05) : seg(p, 0.5, 0.65);
          const x = h.lerp(CX(col) - 20 + r * 24, r < R ? CX(col - 1) + dx + (r - (R - 1) / 2) * 21 : CX(col), mv), gap = 17.5 - 2.5 * tie;
          let q = '';
          for (let c = 0; c < (r < R ? 10 : left); c++) q += cube(x, 288 - c * gap);
          if (tie > 0) q += h.rect(x - z / 2 - 1, 137, z + 2, 152, { c: C.ink, w: 3, rx: 4, op: tie });
          o += h.g(seg(p, 0.12 + r * 0.02, 0.2 + r * 0.02), q);
        }
        o += h.g(seg(p, 0.15, 0.25), h.text(uR[0], 326, uR[1], { size: 32, fill: C[cN], anchor: uR[2] })) + h.g(seg(p, 0.5, 0.6), h.text(uL[0], 326, uL[1], { size: 32, fill: C[cN], anchor: uL[2] }));
        o += h.pop(148, 238, seg(p, 0.26, 0.4), h.text(0, 0, '10 個換 1 個', { size: 36 })) + h.pop(148, 300, seg(p, 0.76, 0.86), h.text(0, 0, '＝' + ans, { size: 44, fill: C[cN] }));
        return h.g(op, o);
      };
      a += blk(4, 41, v.p2, 'pur', 1 - seg(v.p3, 0, 0.1), '0.041', [CX(3), '0.01'], [CX(4) + 16, '0.001']);
      a += blk(6, 28, v.p3, 'ok', 1, '0.00028', [CX(5) - 72, '0.0001'], [CX(6) - 20, '0.00001'], -72);
      if (done) a += h.text(320, 80, SUM, { size: 76 });
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：四個數插在尺上
      const o1 = seg(v.o, 0, 0.3), o2 = seg(v.o, 0.35, 0.6), YL = 186;
      let b = h.rect(6, 6, 400, 214, { fill: C.blueL, rx: 16, op: o1 }) + h.rect(414, 6, 220, 214, { fill: C.purL, rx: 16, op: o1 });
      b += h.text(206, 44, '整數是 0', { size: 34, fill: C.blue, op: o1 }) + h.text(525, 44, '整數是 1', { size: 34, fill: C.pur, op: o1 });
      b += h.rect(10, YL, 620, 66, { fill: C.okL, c: C.ink, w: 4, rx: 10 });
      for (let i = 0; i <= 15; i++) b += h.line(NX(i / 10), YL + 3, NX(i / 10), YL + (i % 10 ? 16 : 26), { w: i % 10 ? 2.5 : 5 });
      b += h.text(NX(0), 244, 0, { size: 34 }) + h.text(NX(1), 244, 1, { size: 34 });
      XS.forEach((x, i) => {
        const t = seg(v.m, 0.24 + i * 0.15, 0.4 + i * 0.15), rk = SORTED.indexOf(x), w = x.length > 3 ? 134 : 72, cx = LBL[rk], y = 96 - 70 * (1 - t);
        let q = h.line(cx, y + 24, NX(+x), YL - 70 * (1 - t), { c: C.pri, w: 4 }) + h.circ(NX(+x), YL - 70 * (1 - t), 9, { fill: C.pri, c: C.paper, w: 3 });
        q += h.rect(cx - w / 2, y - 25, w, 50, { fill: C.paper, c: C.ink, w: 3, rx: 10 }) + h.rect(cx - w / 2 + 40, y - 20, 24, 40, { fill: C.priL, c: C.pri, w: 2.5, rx: 6, op: o2 });
        // 拆成「0.」「8」「76」三塊，才框得準十分位
        q += h.text(cx - w / 2 + 39, y + 12, x.slice(0, 2), { size: 32, anchor: 'end' }) + h.text(cx - w / 2 + 52, y + 12, x[2], { size: 32, fill: o2 > 0.5 ? C.pri : C.ink }) + h.text(cx - w / 2 + 65, y + 12, x.slice(3), { size: 32, anchor: 'start' });
        b += h.g(t, q);
      });
      b += h.g(seg(v.m, 0.88, 1) * (1 - o1), h.text(110, 306, '小', { size: 42, fill: C.pri }) + h.arrow([150, 291], [490, 291], { c: C.pri, w: 7, s: 24 }) + h.text(530, 306, '大', { size: 42, fill: C.pri }));
      b += h.pop(320, 306, seg(v.o, 0.65, 0.95), h.text(0, 0, SORTED.join(' ＜ '), { size: 38 }));
      s += h.g(scOp(v.sc, 2), b);

      // ── 場景 3：2.9968 裝在計數器裡，進位時轉輪往上翻，＋1 一路往左跳
      const r1 = seg(v.r1, 0.35, 0.6), cr = v.cr, cut = seg(cr, 0.5, 0.9), end = seg(cr, 2.6, 3), Y = 150, dx = 106 * end;
      let d = h.rect(30 + dx, 74, h.lerp(584, 368, seg(cr, 0.7, 0.98)), 152, { fill: C.blueL, c: C.ink, w: 4, rx: 26 }) + h.circ(160 + dx, 194, 8);   // 後兩位捨掉，機身跟著縮短
      // 每個轉輪依序露出哪些數字：[數字, 什麼時候翻到它]
      [[['2'], ['3', 2.45]], [['9'], ['10', 1.45], ['0', 2]], [['9'], ['10', 0.45], ['0', 1]], [['6']], [['8']]].forEach((W, i) => {
        const hot = i === 3 && r1 > 0.5, turn = W.slice(1).reduce((n, w) => n + seg(cr, w[1], w[1] + 0.25), 0), on = turn > 0.5;
        let q = h.rect(-48, -58, 96, 116, { fill: hot ? C.noL : on ? C.priL : C.paper, c: hot ? C.no : on ? C.pri : C.ink, w: 4, rx: 16 });
        W.forEach(([t], n) => { const off = n - turn; q += h.text(0, 25 + 62 * off, t, { size: 70, fill: hot ? C.no : on ? C.pri : C.ink, op: 1 - 1.7 * Math.abs(off) }); });
        d += h.g(i > 2 ? 1 - 2 * cut : 1, q, `translate(${RX[i] + dx} ${Y})`);
      });
      d += h.line(384, 62, 384, 238, { c: C.no, w: 4, dash: '10 9', op: r1 * (1 - cut) });
      d += h.g(1 - end, h.text(RX[2], 262, '第二位', { size: 32, op: r1 }) + h.text(RX[3], 262, '第三位', { size: 32, fill: C.no, op: r1 * (1 - cut) }));
      d += h.g(1 - seg(cr, 0, 0.3), h.pop(320, 318, seg(v.r1, 0.7, 0.95), h.text(0, 0, '6 → 五以上，要進位', { size: 40, fill: C.no })));
      [[3, 2], [2, 1], [1, 0]].forEach(([f, t], k) => {
        const p = (cr - k) / 0.45; if (p <= 0 || p >= 1) return;
        const e = E(p); d += h.g(Math.min(1, p * 6), h.circ(0, 0, 28, { fill: C.pri, c: C.ink, w: 3 }) + h.text(0, 12, '+1', { size: 34, fill: h.T.on }), `translate(${h.lerp(RX[f], RX[t], e).toFixed(1)} ${(46 - 14 * Math.sin(Math.PI * e)).toFixed(1)})`);
      });
      d += h.pop(320, 296, seg(cr, 2.75, 3), h.text(0, 0, '2.9968 → 約 3.00', { size: 46 }));
      return s + h.g(scOp(v.sc, 3), d);
    },
    prac: [
      { q: '15 個 1、6 個 0.1、24 個 0.001 和 37 個 0.00001 合起來是多少？', calc: { f: 'place', items: [[15, 0], [6, 1], [24, 3], [37, 5]] }, fields: [{ t: 'dec' }], ans: ['15.62437'],
        why: '15＋0.6＋0.024＋0.00037：24 個 0.001＝0.024，37 個 0.00001＝0.00037。每一位放好，合起來是 15.62437。' },
      { q: '把 2.4、0.38、2.067、0.0912 由小到大排，哪一個對？', calc: { f: 'dorder', xs: ['2.4', '0.38', '2.067', '0.0912'] },
        opts: ['0.38＜0.0912＜2.4＜2.067', '0.0912＜0.38＜2.067＜2.4', '2.4＜2.067＜0.38＜0.0912'], ans: 1,
        why: '先比整數：0.38、0.0912 是 0，比較小。再比十分位：0.0912 的十分位是 0，0.38 是 3；2.067 的十分位是 0，2.4 是 4。' },
      { q: '4.7953 用四捨五入法取到小數第二位是多少？', calc: { f: 'round', x: '4.7953', dp: 2 }, fields: [{ t: 'dec' }], ans: ['4.80'],
        why: '看第三位是 5，五以上要進位：第二位 9 加 1 變 10，再進給第一位，7 變 8。答案是 4.80，第二位的 0 要寫。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.G = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
