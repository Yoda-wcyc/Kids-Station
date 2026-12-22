/* anim/BL.js — 🎬 BL 直方圖（七下 5-1）：20 個分數一個一個掉進每 10 分一組的格子，70、80 停在交界、放右邊那組 → 2、5、7、4、2；長條黏在一起；70 放左邊會變 7、5；5 人是 25%。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const D = [52, 58, 61, 63, 65, 68, 69, 70, 70, 72, 74, 75, 77, 79, 80, 83, 86, 88, 91, 95], LO = 50, W = 10, NB = 5;   // 分數（由小到大）、第一組從幾分起、組距、幾組
  const X0 = 50, BW = 108, BASE = 350, CH = 32, CW = 52, LANE = 94;     // 第一組的左邊、一組多寬、底線、一個人多高、數字卡多寬、上面橫著走的通道
  const bin = n => Math.floor((n - LO) / W), CNT = [0, 0, 0, 0, 0], LV = D.map(n => CNT[bin(n)]++);   // 每組幾人、每張卡疊在第幾層
  // 每張卡什麼時候掉（p 的時間），一次只有一張在空中；停在交界的 70、80 另外有「往右移」的時間
  const slot = (a, b, from, to, i) => { const w = (b - a) / (to - from); return [a + (i - from) * w, a + (i - from + 1) * w]; };
  const WHEN = D.map((n, i) => i < 7 ? slot(1.25, 1.96, 0, 7, i) : i < 9 ? slot(2.05, 2.45, 7, 9, i) : i < 14 ? slot(3.05, 3.55, 9, 14, i) : i < 15 ? [3.55, 3.7] : slot(4.06, 4.82, 15, 20, i));
  const EDGE = { 70: [2.68, 2.92], 80: [3.84, 3.96] };
  const S = {
    id: 'BL', title: '直方圖：每個數放進哪一組', icon: '📊', H: 420,
    key: { d: D, lo: LO, w: W, x0: X0, bw: BW, base: BASE, ch: CH, cw: CW, pct: 25 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '20 個人的分數，最低 52 分，最高 95 分。一個一個看太亂，把它們分組。', v: { p: 1 }, ms: 1400 },
      { t: '每 10 分一組：50～60、60～70、70～80……每個分數掉進自己那一組。', v: { p: 2 }, ms: 4600, lin: ['p'] },
      { t: '70 分停在交界，要去哪邊？每一組都是「以上、未滿」，70 放進「70 以上、未滿 80」，右邊這組。', v: { p: 3 }, ms: 3600, lin: ['p'] },
      { t: '72 到 79 都放這組。80 分又停在交界，一樣放右邊，進「80 以上、未滿 90」那組。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '全部放好，從左到右是 2、5、7、4、2 人。加起來 20 人，一個都沒漏。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '分數是連續的，一組結束就接著下一組，中間沒有空格。所以直方圖的長條要黏在一起。', v: { p: 6 }, ms: 2200 },
      { t: '把兩個 70 分放左邊就錯了，會變成 7 人和 5 人。左邊那組是「未滿 70」，不包含 70。', v: { p: 7 }, ms: 2400 },
      { t: '60～70 有 5 人，要除以全部的 20 人：5÷20＝25%。5 只是人數，不是 5%。', v: { p: 8 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p;
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));   // 第 n 步裡 a～b 這段時間的進度
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 30 }, o));
      const bx = i => X0 + i * BW, mid = i => bx(i) + BW / 2, top = n => BASE - n * CH;
      let s = '';

      s += h.g(Math.min(c1(p * 3 - 2), 1 - pr(2, 0, 0.12)), T(320, 220, '20 個人的分數', 34) + T(320, 268, '最低 52，最高 95', 28));
      // 底線、組界
      s += h.g(pr(2, 0.12, 0.24), h.line(30, BASE, 610, BASE, { w: 3 }) + [0, 1, 2, 3, 4, 5].map(i => h.line(bx(i), BASE, bx(i), BASE + 8, { w: 3 }) + T(bx(i), BASE + 32, String(LO + i * W), 24)).join('') + [1, 2, 3, 4].map(i => h.line(bx(i), 130, bx(i), BASE, { c: C.mute, w: 1.5, dash: '5 7', op: 1 - pr(6, 0, 0.3) })).join(''));
      [[2, 3, 0, 0.5], [3, 4, 0.55, 0.72]].forEach(([i, n, a, b]) => { const out = c1((n + 0.3 - p) * 5), at = LO + i * W; s += h.line(bx(i), 126, bx(i), BASE, { c: C.pri, w: 4, dash: '8 6', op: Math.min(pr(n, a, a + 0.05), out) }) + T(320, 412, `${at} 以上、未滿 ${at + W}：放右邊`, 26, { fill: C.pri, op: Math.min(pr(n, b, b + 0.08), out) }); });

      // 數字卡
      const cards = 1 - pr(6, 0, 0.35);
      if (cards > 0) D.forEach((n, i) => {
        const b = bin(n), ex = EDGE[n], stop = ex ? bx(b) : mid(b), t = c1((p - WHEN[i][0]) / (WHEN[i][1] - WHEN[i][0])), ty = BASE - (LV[i] + 0.5) * CH;
        const x = h.lerp(50 + (i >> 1) * 60, stop, c1((t - 0.2) / 0.45)) + (ex ? BW / 2 * c1((p - ex[0]) / (ex[1] - ex[0])) : 0), y = t < 0.65 ? h.lerp(i % 2 ? 22 : 58, LANE, c1(t / 0.2)) : h.lerp(LANE, ty, (t - 0.65) / 0.35);
        const c = ex && t > 0 ? 'pri' : 'blue';
        s += h.g(cards * c1(p * 24 - i), h.rect(x - CW / 2, y - 14, CW, 28, { fill: C[c + 'L'], c: C[c], w: 2.5, rx: 5 }) + T(x, y + 9, String(n), 24));
      });

      // 長條：從一疊卡片變寬，黏在一起。錯法：最上面兩個人搬到左邊那組，第 8 步搬回來
      const sl = pr(7, 0.2, 0.75) * (1 - pr(8, 0, 0.3)), hi = pr(8, 0.35, 0.45), w = h.lerp(CW, BW, pr(6, 0.35, 1));
      if (p > 5) {
        CNT.forEach((n, i) => { const k = i === 2 && sl > 0 ? n - 2 : n, c = i === 1 && hi > 0 ? 'ok' : 'blue'; s += h.rect(mid(i) - w / 2, top(k), w, k * CH, { fill: C[c + 'L'], c: C[c], w: 3, op: pr(6, 0, 0.35) }); });
        if (sl > 0) { const x = h.lerp(bx(2), bx(1), sl); s += h.rect(x, top(7), BW, 2 * CH, { fill: C.noL, c: C.no, w: 3 }) + h.line(x, top(6), x + BW, top(6), { c: C.no, w: 3 }) + [5, 6].map(l => T(x + BW / 2, top(l) - 7, '70', 24)).join(''); }
      }
      // 幾人（搬的途中，中間兩組先不寫）
      const cn = (i, n, o, c) => T(mid(i), top(n) - 9, n + ' 人', 26, { op: o, fill: c }), all = pr(5, 0.86, 0.96), two = Math.min(all, Math.max(1 - pr(7, 0, 0.15), pr(8, 0.32, 0.42)));
      s += CNT.map((n, i) => cn(i, n, i === 1 || i === 2 ? two : all, i === 1 && hi > 0 ? C.ok : null)).join('');
      const wr = Math.min(pr(7, 0.8, 0.95), 1 - pr(8, 0, 0.1));
      s += cn(1, CNT[1] + 2, wr, C.no) + cn(2, CNT[2] - 2, wr, C.no);

      // 上面的說明
      s += T(320, 60, '一組接一組，沒有空格', 30, { op: Math.min(pr(6, 0.7, 0.9), 1 - pr(7, 0, 0.15)) }) + T(320, 60, '✗ 70 放左邊：7 人、5 人', 30, { fill: C.no, op: wr });
      // 5 人占全部的多少：20 格裡塗 5 格
      if (p > 7.3) { const N = D.length, cw = NB * BW / N, on = pr(8, 0.5, 0.75) * CNT[1] + 0.001, a = i => i + 1 <= on; s += h.g(hi, D.map((_, i) => h.rect(X0 + i * cw, 8, cw, 32, { fill: a(i) ? C.okL : C.paper, c: a(i) ? C.ok : C.mute, w: 2 })).join('')) + h.g(pr(8, 0.78, 0.92), M(170, 80, '5÷20＝25%', 32, { fill: C.ok }) + T(500, 80, '✗ 不是 5%', 28, { fill: C.no })); }
      return s;
    },
    prac: [
      { q: '全部 40 人，有 8 人在「60 以上、未滿 70」這一組。這組占全部的百分之幾？', calc: { f: 'pct', n: 8, all: 40 }, fields: [{ suf: '%', t: 'num' }], ans: [20],
        why: '這組的人數÷全部的人數：8÷40＝0.2＝20%。寫 8 是把人數直接當成百分率；寫 32 是算成其他組的人數，40−8。' },
      { q: '直方圖每 10 分一組，每組都是「以上、未滿」。剛好 90 分要放哪一組？', calc: { f: 'edge', n: 90, w: 10 }, opts: ['80～90', '90～100', '兩組都放'], ans: 1,
        why: '90～100 是「90 以上、未滿 100」，包含 90，放這組。80～90 是「未滿 90」，不包含 90；兩組都放，同一個人就算了兩次。' },
      { q: '分數有 45、50、52、57、60、60、63。「50 以上、未滿 60」這一組有幾人？', calc: { f: 'count', d: [45, 50, 52, 57, 60, 60, 63], lo: 50, hi: 60 }, opts: ['5 人', '4 人', '2 人', '3 人'], ans: 3,
        why: '50、52、57，共 3 人。5 人是把兩個 60 也放進來；4 人是漏掉 50、又放進兩個 60；2 人是漏掉 50，「50 以上」要包含 50。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BL = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
