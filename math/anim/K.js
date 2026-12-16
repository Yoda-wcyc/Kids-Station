/* anim/K.js — 🎬 K 平均（五上單元八 8-4）：6、9、3、10 個瓶蓋用移多補少變成一樣高 7；總量 28÷4 份＝7，反過來 7×4＝28。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const H0 = [6, 9, 3, 10], MOVES = [[3, 0, 1], [3, 2, 2], [1, 2, 2]];   // [從第幾條, 給第幾條, 幾個]
  const NAMES = ['小明', '小美', '小華', '小安'], BX = [140, 260, 380, 500], BW = 70, BASE = 270, BH = 21;
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const S = {
    id: 'K', title: '平均', icon: '📊', H: 385,
    key: { xs: H0, moves: MOVES, avg: 7, total: 28 },   // test 一格一格搬、暴力法對
    v0: { in: 0, hi: 0, m: 0, ln: 0, tot: 0, dv: 0, rv: 0 },
    steps: [
      { t: '4 個小朋友收集瓶蓋：6、9、3、10 個。平均每人幾個？', v: { in: 1 } },
      { t: '平均就是「變成一樣多」。多的分給少的，這叫移多補少。', v: { hi: 1 } },
      { t: '小安 10 個最多，拿 1 個給小明，小明變 7 個。', v: { m: 1 }, ms: 1200 },
      { t: '小安再拿 2 個給小華，小華從 3 個變 5 個。', v: { m: 2 }, ms: 1200 },
      { t: '小美拿 2 個給小華。大家都是 7 個，平均 7 個！', v: { m: 3, ln: 1 }, ms: 1400 },
      { t: '用算的更快。先算總量：6＋9＋3＋10＝28 個。', v: { tot: 1 } },
      { t: '再平分成 4 份：28÷4＝7。平均＝總量÷份數。', v: { dv: 1 } },
      { t: '反過來，平均 7 個、有 4 個人，總量＝7×4＝28 個。', v: { rv: 1 } }
    ],
    draw(v, h) {
      const C = h.C, COL = [C.blue, C.ok, C.pur, C.pri];
      // 一格一格搬：做完的搬動直接算進去；正在搬的那幾格另外畫（沿弧線飛過去）
      const st = H0.map((n, i) => Array(n).fill(COL[i])), done = Math.floor(v.m + 1e-6), t = v.m - done;
      for (let j = 0; j < done && j < MOVES.length; j++) { const [f, to, n] = MOVES[j]; st[to].push(...st[f].splice(st[f].length - n, n)); }
      let fly = '', cnt = st.map(x => x.length);
      if (t > 0.001 && done < MOVES.length) {
        const [f, to, n] = MOVES[done], src = st[f].splice(st[f].length - n, n), hd = st[to].length, e = E(t);
        src.forEach((col, q) => {
          const y0 = BASE - (st[f].length + q + 1) * BH, y1 = BASE - (hd + q + 1) * BH, x = h.lerp(BX[f], BX[to], e) - BW / 2, y = h.lerp(y0, y1, e) - Math.sin(Math.PI * e) * 40;
          fly += h.rect(x, y + 1, BW, BH - 2, { fill: col, rx: 4 });
        });
        cnt = st.map(x => x.length); if (t > 0.5) cnt[to] += n;
      }
      let s = h.line(60, BASE, 580, BASE, { w: 3, op: v.in });
      st.forEach((bars, i) => {
        bars.forEach((col, k) => { s += h.rect(BX[i] - BW / 2, BASE - (k + 1) * BH + 1, BW, BH - 2, { fill: col, rx: 4, op: v.in }); });
        s += h.text(BX[i], BASE - cnt[i] * BH - 10, cnt[i], { size: 24, op: v.in });
        s += h.text(BX[i], BASE + 30, NAMES[i], { size: 22, fill: COL[i], op: v.in });
      });
      s += fly;
      s += h.text(300, 34, '移多補少', { size: 24, fill: C.pri, op: v.hi * (1 - v.ln) });
      s += h.g(v.ln, h.line(80, BASE - 7 * BH, 548, BASE - 7 * BH, { c: C.no, w: 3, dash: '9 6' }) + h.text(598, BASE - 7 * BH + 8, '平均 7', { size: 22, fill: C.no }));
      s += h.text(320, 338, '總量：6＋9＋3＋10＝28', { size: 26, op: v.tot });
      s += h.text(200, 376, '28÷4＝7', { size: 26, fill: C.pri, op: v.dv }) + h.text(440, 376, '7×4＝28', { size: 26, fill: C.blue, op: v.rv });
      return s;
    },
    prac: [
      { q: '5 次數學小考分別是 80、92、76、88、94 分。平均幾分？', calc: { f: 'avg', xs: [80, 92, 76, 88, 94] }, fields: [{ suf: '分' }], ans: [86],
        why: '總分 80＋92＋76＋88＋94＝430，平均＝430÷5＝86 分。' },
      { q: '小美 4 天平均每天跳繩 125 下。4 天一共跳了幾下？', calc: { f: 'total', avg: 125, n: 4 }, fields: [{ suf: '下' }], ans: [500],
        why: '總量＝平均×份數：125×4＝500 下。' },
      { q: '3 箱蘋果分別有 28、35、30 顆。平均每箱幾顆？', calc: { f: 'avg', xs: [28, 35, 30] }, fields: [{ suf: '顆' }], ans: [31],
        why: '總數 28＋35＋30＝93，平均＝93÷3＝31 顆。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.K = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
