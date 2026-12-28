/* anim/DQ.js — 🎬 DQ 盒狀圖（九下 2-1）：12 張卡排隊 → 切三刀 → 落到數線上長出盒子；每段都是 3 人，長短只看擠不擠。介面見 math/anim.js 檔頭。
   人數用 4 的倍數，各種四分位數算法答案才會一樣。 */
(function (G) {
  'use strict';
  const RAW = [13, 4, 26, 8, 32, 11, 2, 22, 15, 6, 18, 10], ROW = [...RAW].sort((a, b) => a - b), MID = i => (ROW[i - 1] + ROW[i]) / 2;
  const Q = [MID(3), MID(6), MID(9)], LO = ROW[0], HI = ROW[11], BIG = 60;
  const S = {
    id: 'DQ', title: '盒狀圖：每一段都是四分之一', icon: '📦', H: 400, look: 2,
    key: { raw: RAW, row: ROW, q: Q, big: BIG },
    v0: { p: 0 },   // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: '12 個同學做伏地挺身，每張卡是一個人的次數。想知道大家做得多不多、差得遠不遠。', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '直接拿中間兩張 11 和 2，算出 6.5？錯了，還沒排隊，中間沒有意義。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: '先從小排到大，每次拿最小的那張。排好以後，位置才有意義。', v: { p: 3 }, ms: 5000, lin: ['p'] },
      { t: '中間切一刀，兩邊各 6 人。11 和 13 的中間是 12，這是第 2 四分位數，也就是中位數。', v: { p: 4 }, ms: 3800, lin: ['p'] },
      { t: '兩半再各切一刀：6 和 8 的中間是 7，18 和 22 的中間是 20。這是第 1、第 3 四分位數。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '把每個人點在數線上。7 到 20 畫成盒子，12 畫一條線，兩邊拉到最小 2、最大 32，就是盒狀圖。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '20 到 32 最長，所以人最多？數一數，4 段都是 3 個人，長度不是人數。', v: { p: 7 }, ms: 3800, lin: ['p'] },
      { t: '短，代表大家擠在一起；長，代表分得很開。每一段都大約是 [[1/4]] 的人。', v: { p: 8 }, ms: 3600, lin: ['p'] },
      { t: '全距是最大減最小：32−2＝30。四分位距是盒子的長：20−7＝13，看中間一半的人散得多開。', v: { p: 9 }, ms: 3000, lin: ['p'] },
      { t: '把最多的 32 次改成 60 次，全距變成 58。四分位距還是 13，沒有被這個人拉走。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      // p＝演到第幾步：seg＝第 k 步裡的一小段；on(a, b)＝第 a～b 步才有。顏色：四段人＝藍、橘、綠、紫，從切開那一刻到最後都一樣
      const C = h.C, c1 = h.clamp01, seg = (k, a, b) => c1((c1(v.p - k + 1) - a) / (b - a)), ez = t => t * t * (3 - 2 * t), on = (a, b) => (v.p > a - 1 || a === 1) && v.p <= b;
      const say = (x, y, t, s, size, fill) => { const m = size * 0.35, o = { size, fill }; return t <= 0 ? '' : t >= 1 ? h.math(x, y, s, o) : h.pop(x, y - m, t, h.math(0, m, s, o)); };
      const pill = (x, y, t, s) => h.pop(x, y, t, h.rect(-42, -33, 84, 66, { fill: C.paper, c: C.ink, w: 4, rx: 14 }) + h.math(0, 18, s, { size: 50 }));
      const COL = ['blue', 'pri', 'ok', 'pur'], SEG = [LO, ...Q, HI];
      let s = h.band(-60, C.noL);

      // ── 卡片：沒排的在下面，排好的在上面 ──
      const PW = 46, YS = h.lerp(70, 38, ez(seg(6, 0, 0.1))), YR = 270, g2 = ez(seg(4, 0.08, 0.22)) * 18, g1 = ez(seg(5, 0.02, 0.14)) * 18, g3 = ez(seg(5, 0.42, 0.54)) * 18, x0 = 320 - (12 * PW + g1 + g2 + g3) / 2;
      const sx = i => x0 + PW * (i + 0.5) + (i > 2 ? g1 : 0) + (i > 5 ? g2 : 0) + (i > 8 ? g3 : 0), rx = i => 320 + (i - 5.5) * PW, cutX = k => (sx(k * 3 + 2) + sx(k * 3 + 3)) / 2;
      if (on(3, 3)) s += RAW.map((_, i) => h.rect(rx(i) - 21, YR - 26, 42, 52, { c: C.mute, w: 3, dash: '5 6', rx: 8, op: 1 - seg(3, 0.88, 0.93) })).join('');
      const lift = ez(seg(2, 0, 0.12)) * (1 - ez(seg(3, 0, 0.04))), two = seg(4, 0.42, 0.46) * (v.p <= 4 ? 1 : 0), lo2 = v.p > 5 ? 0 : seg(5, 0.16, 0.2) * (1 - seg(5, 0.42, 0.46)), hi2 = v.p > 5 ? 0 : seg(5, 0.56, 0.6) * (1 - seg(5, 0.8, 0.84)), now60 = seg(10, 0.36, 0.38);
      const cards = ROW.map((w, i) => {
        const j = RAW.indexOf(w), t = c1((seg(3, 0.03, 0.9) * 12 - i) / 0.9), x = h.lerp(rx(j), sx(i), ez(c1((t - 0.2) / 0.6))), up = j === 5 || j === 6, y = t < 0.2 ? h.lerp(YR, 220, t / 0.2) : t < 0.8 ? h.lerp(220, 150, (t - 0.2) / 0.6) : h.lerp(150, YS, (t - 0.8) / 0.2);
        const k = Math.floor(i / 3), q = seg(5, 0.8 + k * 0.05, 0.84 + k * 0.05), mark = (i === 5 || i === 6) && two || (i === 2 || i === 3) && lo2 || (i === 8 || i === 9) && hi2, red = up && lift > 0.5, big = i === 11 && now60;
        return [t > 0 && t < 1, h.pop(x, y - (t ? 0 : lift * (up ? 34 : 0)), seg(1, j * 0.05, j * 0.05 + 0.2), h.rect(-21, -26, 42, 52, { fill: red ? C.paper : mark ? C.priL : q > 0.5 ? C[COL[k] + 'L'] : C.paper, c: red ? C.no : mark ? C.pri : q > 0.5 ? C[COL[k]] : C.ink, w: red || mark || big ? 5.5 : 3.5, rx: 8 }) + h.math(0, 12, String(big ? BIG : w), { size: 32 }))];
      });
      s += cards.sort((a, b) => a[0] - b[0]).map(c => c[1]).join('');   // 正在飛的那張畫在最上面

      if (on(1, 1)) {   // 伏地挺身：手腳不動，肩膀一上一下
        const sh = 112 + 26 * (1 - Math.cos(seg(1, 0, 1) * Math.PI * 6)), S1 = [232, sh], H1 = [222, 196], F1 = [448, 190], d = h.dist(S1, H1), e = Math.sqrt(Math.max(0, 46 * 46 - d * d / 4)), E = [227 + e, (sh + 196) / 2];
        const limb = (d, w) => h.path(d, { c: C.ink, w: w + 8 }) + h.path(d, { c: C.blue, w });
        s += h.line(140, 206, 500, 206, { w: 5 }) + limb(`M${F1}L${S1.map(Math.round)}`, 26) + h.circ(194, sh - 14, 25, { fill: C.blue, c: C.ink, w: 4 }) + limb(`M${S1.map(Math.round)}L${E.map(Math.round)}L${H1}`, 15);
        s += say(320, 54, 1, '12 個同學做伏地挺身', 40) + say(320, 368, seg(1, 0.6, 0.75), '一張卡＝一個人的次數', 38);
      }
      if (on(2, 2)) {
        s += say(320, 58, 1, '直接拿中間兩張？', 42) + h.path('M297 200V184H343V200', { c: C.no, w: 5, op: seg(2, 0.2, 0.28) }) + say(320, 162, seg(2, 0.3, 0.42), '(11＋2)÷2＝6.5', 46);
        s += say(320, 368, seg(2, 0.72, 0.84), '還沒排隊，中間是 6.5 ✗', 40, C.no);
      }
      if (on(3, 3)) {
        const z = seg(3, 0.9, 0.97);
        s += z ? h.g(z, h.arrow([80, 146], [560, 146], { w: 6, s: 20 }) + h.text(44, 160, '小', { size: 40 }) + h.text(598, 160, '大', { size: 40 })) + say(320, 260, z, '從小排到大', 48) : say(320, 368, 1, '每次拿最小的', 42);
      }

      // ── 切三刀 ──
      const knife = (k, t) => v.p <= 5 ? h.line(cutX(k), 26, cutX(k), 26 + 88 * t, { c: C.ink, w: 5, dash: '9 8', op: t > 0 ? 1 : 0 }) : '';
      s += knife(1, seg(4, 0, 0.1)) + knife(0, seg(5, 0, 0.08)) + knife(2, seg(5, 0.4, 0.48));
      if (on(4, 5)) s += pill(cutX(1), 166, seg(4, 0.52, 0.62), String(Q[1]));
      if (on(4, 4)) {
        s += [0, 6].map((a, k) => h.g(seg(4, 0.24 + k * 0.08, 0.3 + k * 0.08), h.span(sx(a) - 20, sx(a + 5) + 20, 112, '6 人', { down: 1, size: 38 }))).join('');
        s += say(320, 244, seg(4, 0.52, 0.62), '11 和 13 的中間', 38) + say(320, 314, seg(4, 0.7, 0.8), '第 2 四分位數', 44) + say(320, 372, seg(4, 0.84, 0.94), '就是中位數', 44);
      }
      if (on(5, 5)) {
        s += pill(cutX(0), 166, seg(5, 0.2, 0.28), String(Q[0])) + pill(cutX(2), 166, seg(5, 0.6, 0.68), String(Q[2]));
        s += [[0, 0.3], [1, -1], [2, 0.7]].map(([k, a]) => say(cutX(k), 246, a < 0 ? 1 : seg(5, a, a + 0.07), `第 ${k + 1}`, 38) + say(cutX(k), 290, a < 0 ? 1 : seg(5, a, a + 0.07), '四分位數', 34)).join('');
        s += say(cutX(0), 364, seg(5, 0.2, 0.28), '6 和 8 的中間', 34) + say(cutX(2), 364, seg(5, 0.6, 0.68), '18 和 22 的中間', 34);
      }

      // ── 盒狀圖：點落到數線 → 7 到 20 長出盒子 → 兩邊拉到最小、最大 ──
      if (v.p > 5) {
        const Y = 216, YB = 120, HB = 62, m = YB + HB / 2, L = h.axis(34, 608, Y, 0, h.lerp(34, 62, ez(seg(10, 0, 0.2)))), X = L.x, r = Math.min(8.5, (X(1) - X(0)) * 0.6);
        const run = ez(seg(10, 0.4, 0.62)), mx = h.lerp(HI, BIG, run), e = h.lerp(Q[0], Q[2], ez(seg(6, 0.56, 0.68))), wl = ez(seg(6, 0.78, 0.85)), wr = ez(seg(6, 0.88, 0.95)), box = seg(6, 0.56, 0.57);
        const col = (j, op) => h.rect(X(SEG[j]), YB - 8, X(SEG[j + 1]) - X(SEG[j]), Y - YB + 8, { fill: C[COL[j]], op: op * 0.4 });
        const cnt = j => seg(7, 0.4 + j * 0.11, 0.48 + j * 0.11), bump = t => Math.sin(Math.PI * t);
        if (on(7, 7)) s += col(3, seg(7, 0, 0.06) * (1 - seg(7, 0.34, 0.4))) + [0, 1, 2, 3].map(j => col(j, bump(cnt(j)))).join('');
        if (on(8, 8)) s += [0, 1].map(j => col(j, seg(8, 0.48, 0.54) * (1 - seg(8, 0.7, 0.74)))).join('') + col(3, seg(8, 0.72, 0.78));
        s += h.g(seg(6, 0, 0.07), L.draw({ step: 10, size: 32 }));
        s += h.g(box, Q.map((q, k) => h.line(X(q), YB + HB, X(q), Y, { c: C.ink, w: 3, dash: '4 7', op: [1, seg(6, 0.7, 0.74), seg(6, 0.66, 0.68)][k] })).join(''));
        const wk = (a, b, t, k) => t > 0 ? h.line(X(a), m, X(b), m, { c: C[k], w: 7 }) + h.line(X(b), m - 18, X(b), m + 18, { c: C[k], w: 7 }) : '';
        s += wk(Q[0], h.lerp(Q[0], LO, wl), wl, 'blue') + wk(Q[2], h.lerp(Q[2], mx, wr), wr, 'pur');
        if (box) s += h.rect(X(Q[0]), YB, X(Math.min(e, Q[1])) - X(Q[0]), HB, { fill: C.priL, c: C.pri, w: 5 }) + h.rect(X(Q[1]), YB, X(Math.max(e, Q[1])) - X(Q[1]), HB, { fill: C.okL, c: C.ok, w: 5 }) + h.line(X(Q[1]), YB, X(Q[1]), YB + HB, { w: 8, op: seg(6, 0.7, 0.74) });
        if (v.p > 8) s += h.rect(X(Q[0]), YB, X(Q[2]) - X(Q[0]), HB, { c: C.ink, w: 6, op: v.p > 9 ? 1 : seg(9, 0.5, 0.56) });
        ROW.forEach((w, i) => { const t = seg(6, 0.08 + i * 0.03, 0.2 + i * 0.03), k = Math.floor(i / 3), jump = on(7, 7) ? bump(cnt(k)) * 16 : 0; if (t > 0) s += h.circ(h.lerp(sx(i), X(i === 11 ? mx : w), ez(t)), h.lerp(62, Y, t * t) - jump, r, { fill: C[COL[k]], c: C.ink, w: 2.5 }); });
        s += [[LO, 0.83], [Q[0], 0.56], [Q[1], 0.7], [Q[2], 0.66], [HI, 0.93]].map(([q, a], i) => i === 4 && run > 0 ? say(X(BIG), 106, seg(10, 0.62, 0.67), String(BIG), 38, C.pur) : say(X(q), 106, seg(6, a, a + 0.06), String(q), 38)).join('');

        if (on(6, 6)) s += seg(6, 0.94, 1) ? say(320, 350, seg(6, 0.93, 1), '盒狀圖', 54) : say(320, 346, 1, v.p < 5.56 ? '每個人點在數線上' : '7 到 20 畫成盒子', 42);
        const under = f => [0, 1, 2, 3].map(j => f(X(SEG[j]) + 4, X(SEG[j + 1]) - 4, j)).join(''), br = (a, b, y, o) => h.path(`M${a} ${y - 9}V${y}H${b}V${y - 9}`, Object.assign({ c: C.ink, w: 4 }, o));
        if (on(7, 7)) s += seg(7, 0.36, 0.38) ? under((a, b, j) => br(a, b, 276, { c: C[COL[j]], op: cnt(j) }) + say((a + b) / 2, 314, cnt(j), '3 人', 34, C[COL[j]])) + say(320, 380, seg(7, 0.86, 0.94), '長度不是人數', 44) : say((X(Q[2]) + X(HI)) / 2, 312, seg(7, 0, 0.08), '最長，人最多？', 38, C.pur);
        if (on(8, 8)) s += under((a, b, j) => br(a, b, 274, { c: C[COL[j]] }) + say((a + b) / 2, 328, seg(8, j * 0.09, 0.09 + j * 0.09), '約[[1/4]]', 32, C[COL[j]])) + say(X(7), 392, seg(8, 0.48, 0.58), '短＝擠在一起', 36) + say(X(25), 392, seg(8, 0.72, 0.82), '長＝分得很開', 36, C.pur);
        if (v.p > 8) {
          const a = X(Q[0]), b = X(Q[2]), all = seg(9, 0, 0.1), t = v.p > 9 ? 1 : seg(9, 0.5, 0.6), far = now60 > 0;
          s += br(X(LO), X(LO) + (X(mx) - X(LO)) * ez(all), 340, {}) + say((X(LO) + X(mx)) / 2, 382, far ? seg(10, 0.68, 0.76) : seg(9, 0.12, 0.22), far ? `全距 ${BIG}−${LO}＝${BIG - LO}` : `全距 ${HI}−${LO}＝${HI - LO}`, 38);
          s += br(a, b, 276, { op: t, c: C.pri }) + say((a + b) / 2, 318, t, `${Q[2]}−${Q[0]}＝${Q[2] - Q[0]}`, 38, C.pri) + say(b + 86, 202, t, '四分位距', 34, C.pri) + say(b + 236, 202, seg(10, 0.84, 0.92), '沒變！', 38, C.pri);
          if (v.p > 9 && !far) s += say(470, 318, seg(10, 0, 0.06), '尺變長了', 44);   // 先說是尺變長，盒子才不會被看成變短
        }
      }
      return s;
    },
    prac: [
      { q: '8 個人的次數是 5、7、8、10、14、15、19、25。四分位距是多少？', calc: { f: 'iqr', a: [5, 7, 8, 10, 14, 15, 19, 25] }, opts: ['20', '9.5', '12'], ans: 1,
        why: '每 2 個人一段。Q1 是 7 和 8 的中間 7.5，Q3 是 15 和 19 的中間 17，17−7.5＝9.5。20 是 25−5，那是全距；12 是 10 和 14 的中間，那是中位數。' },
      { q: '很多人的成績畫成盒狀圖：Q1＝55、中位數 60、Q3＝80。55～60 和 60～80，哪一段人比較多？', calc: { f: 'seg', q: [55, 60, 80] }, opts: ['差不多，都約四分之一', '60～80 比較多', '看不出來'], ans: 0,
        why: 'Q1 到中位數、中位數到 Q3，都大約是四分之一的人。選 60～80 是把長度當成人數，長只代表分數散得比較開；選看不出來，是忘了每一段都約四分之一。' },
      { q: '盒狀圖上 Q1＝55、中位數 60、Q3＝80。55 分以上的人，大約占全部的多少？', calc: { f: 'above', q: [55, 60, 80], x: 55 }, opts: ['25%', '50%', '75%'], ans: 2,
        why: '55 是 Q1，它上面還有 3 段，每段約 25%，合起來約 75%。25% 是 55 分以下的人；50% 是 60 分以上的人，那是從中位數算起。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DQ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
