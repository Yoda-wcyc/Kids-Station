/* anim/BL.js — 🎬 BL 直方圖（七下 5-1）：20 個分數一個一個掉進每 10 分一組的格子，70、80 停在交界、放右邊那組 → 2、5、7、4、2；長條黏在一起；70 放左邊會變 7、5；5 人是 25%。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：20 張分數卡先散在桌上，再一張一張掉進組裡疊起來，疊好的卡直接變成長條。 */
(function (G) {
  'use strict';
  const D = [52, 58, 61, 63, 65, 68, 69, 70, 70, 72, 74, 75, 77, 79, 80, 83, 86, 88, 91, 95], LO = 50, W = 10, NB = 5;   // 分數（由小到大）、第一組從幾分起、組距、幾組
  const X0 = 50, BW = 108, BASE = 350, CH = 32, CW = 52, LANE = 94;     // 第一組的左邊、一組多寬、底線、一個人多高、數字卡多寬、上面橫著走的通道
  const bin = n => Math.floor((n - LO) / W), CNT = [0, 0, 0, 0, 0], LV = D.map(n => CNT[bin(n)]++);   // 每組幾人、每張卡疊在第幾層
  // 每張卡什麼時候掉（p 的時間），一次只有一張在空中；停在交界的 70、80 另外有「往右移」的時間
  const slot = (a, b, from, to, i) => { const w = (b - a) / (to - from); return [a + (i - from) * w, a + (i - from + 1) * w]; };
  const WHEN = D.map((n, i) => i < 7 ? slot(1.3, 1.97, 0, 7, i) : i < 9 ? slot(2.05, 2.45, 7, 9, i) : i < 14 ? slot(3.05, 3.55, 9, 14, i) : i < 15 ? [3.55, 3.7] : slot(4.05, 4.65, 15, 20, i));
  const EDGE = { 70: [2.68, 2.92], 80: [3.84, 3.96] };
  // 還沒掉的卡：上面兩排、每排 10 張，故意不照大小排；同一欄下面那張一定先走，才不會穿過別張
  const LOW = [8, 3, 15, 0, 11, 5, 2, 13, 6, 1], UP = [12, 17, 19, 7, 16, 10, 4, 18, 14, 9];
  const WAIT = D.map((n, i) => { const lo = LOW.includes(i), c = (lo ? LOW : UP).indexOf(i); return { x: 50 + c * 60, y: lo ? 58 : 22, y0: 108 + (lo ? 150 : 0) + c % 2 * 75 + (i * 7 % 5 - 2) * 3, a: (i * 11 % 7 - 3) * 3 }; });   // y0、a：一開始散在桌上的高度和歪幾度
  const S = {
    id: 'BL', title: '直方圖：每個數放進哪一組', icon: '📊', H: 396, look: 2,
    key: { d: D, lo: LO, w: W, x0: X0, bw: BW, base: BASE, ch: CH, cw: CW, pct: 25 },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '20 個人的分數，最低 52 分，最高 95 分。一個一個看太亂，把它們分組。', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '每 10 分一組：50～60、60～70、70～80……每個分數掉進自己那一組。', v: { p: 2 }, ms: 5200, lin: ['p'] },
      { t: '70 分停在交界，要去哪邊？每一組都是「以上、未滿」，70 放進「70 以上、未滿 80」，右邊這組。', v: { p: 3 }, ms: 3800, lin: ['p'] },
      { t: '72 到 79 都放這組。80 分又停在交界，一樣放右邊，進「80 以上、未滿 90」那組。', v: { p: 4 }, ms: 5000, lin: ['p'] },
      { t: '全部放好，從左到右是 2、5、7、4、2 人。加起來 20 人，一個都沒漏。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '分數是連續的，一組結束就接著下一組，中間沒有空格。所以直方圖的長條要黏在一起。', v: { p: 6 }, ms: 2800, lin: ['p'] },
      { t: '把兩個 70 分放左邊就錯了，會變成 7 人和 5 人。左邊那組是「未滿 70」，不包含 70。', v: { p: 7 }, ms: 3200, lin: ['p'] },
      { t: '60～70 有 5 人，要除以全部的 20 人：5÷20＝25%。5 只是人數，不是 5%。', v: { p: 8 }, ms: 4200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p;
      const pr = (n, a, b) => c1((p - n + 1 - a) / (b - a)), E = (n, a, b) => { const t = pr(n, a, b); return t * t * (3 - 2 * t); };   // 第 n 步裡 a～b 這段時間的進度；E＝慢進慢出
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size }, o)), pop = (x, y, k, s, size, fill) => h.pop(x, y, k, T(0, size * 0.36, s, size, { fill }));   // pop 的 y＝字的中間
      const bx = i => X0 + i * BW, mid = i => bx(i) + BW / 2, top = n => BASE - n * CH;
      let s = h.band(BASE, C.blueL);

      s += h.g(1 - pr(2, 0, 0.04), pop(170, 38, pr(1, 0.66, 0.8), '最低 52 分', 40, C.pur) + pop(470, 38, pr(1, 0.82, 0.96), '最高 95 分', 40, C.pur));
      // 組界、底線
      const ax = pr(2, 0.08, 0.14), rule = n => Math.min(pr(n, n === 3 ? 0.48 : 0.72, n === 3 ? 0.56 : 0.78), 1 - pr(n + 1, 0, 0.05));
      s += [[2, 3], [3, 4]].map(([i, n]) => h.rect(bx(i), 126, BW, BASE - 126, { fill: C.priL, op: rule(n) })).join('');
      s += h.g(ax, [1, 2, 3, 4].map(i => h.line(bx(i), i === 4 ? h.lerp(268, 130, pr(4, 0, 0.1)) : 130, bx(i), BASE, { c: C.mute, w: 2, dash: '5 8', op: 1 - pr(6, 0, 0.3) })).join('') + h.line(30, BASE, 610, BASE, { w: 4 }) + [0, 1, 2, 3, 4, 5].map(i => h.line(bx(i), BASE, bx(i), BASE + 9, { w: 4 }) + T(bx(i), BASE + 38, String(LO + i * W), 34)).join(''));
      s += h.g(1 - pr(2, 0.29, 0.32), [0, 1, 2, 3, 4].map(i => { const t = pr(2, 0.1 + i * 0.03, 0.15 + i * 0.03); return h.g(t, h.arrow([bx(i) + 8, 326], [bx(i) + 8 + (BW - 16) * t, 326], { c: C.pri, w: 6, s: 16 })) + pop(mid(i), 296, t, '10 分', 34, C.pri); }).join(''));
      s += h.g(1 - pr(3, 0, 0.05), h.pop(502, 215, pr(2, 0.26, 0.32), T(0, 14, '每 10 分一組', 38, { fill: C.pri })));
      // 停在交界的時候：規則寫在旁邊，實心＝有包含、空心＝沒包含
      [[2, 3, 502], [3, 4, 563]].forEach(([i, n, x]) => {
        const o = rule(n), at = LO + i * W; s += h.line(bx(i), 126, bx(i), BASE, { c: C.pri, w: 6, op: Math.min(pr(n, n === 3 ? 0.2 : 0.62, n === 3 ? 0.25 : 0.66), 1 - pr(n + 1, 0, 0.05)) });
        s += h.g(o, h.line(bx(i), BASE, bx(i + 1), BASE, { c: C.pri, w: 9 }) + h.circ(bx(i), BASE, 10, { fill: C.pri, c: C.ink, w: 3 }) + h.circ(bx(i + 1), BASE, 10, { fill: C.paper, c: C.pri, w: 5 }) + T(x, 196, at + ' 以上', 38, { fill: C.pri }) + T(x, 246, `未滿 ${at + W}`, 38, { fill: C.pri }));
      });

      // 數字卡：散在桌上 → 縮小排到上面 → 一張一張掉進組裡
      const cards = 1 - pr(6, 0, 0.3), sc = 1 - E(2, 0, 0.05), up = E(2, 0.03, 0.1);
      if (cards > 0) D.forEach((n, i) => {
        const b = bin(n), ex = EDGE[n], q = WAIT[i], stop = ex ? bx(b) : mid(b), t = c1((p - WHEN[i][0]) / (WHEN[i][1] - WHEN[i][0])), ty = BASE - (LV[i] + 0.5) * CH, y0 = h.lerp(q.y0, q.y, up);
        const x = h.lerp(q.x, stop, c1((t - 0.2) / 0.45)) + (ex ? BW / 2 * c1((p - ex[0]) / (ex[1] - ex[0])) : 0), y = t < 0.65 ? h.lerp(y0, LANE, c1(t / 0.2)) : h.lerp(LANE, ty, (t - 0.65) / 0.35);
        const end = i === 0 ? pr(1, 0.62, 0.7) : i === D.length - 1 ? pr(1, 0.78, 0.86) : 0, c = ex && t > 0 && p < b + 1.05 ? 'pri' : end * sc > 0.5 ? 'pur' : 'blue';
        const card = h.rect(x - CW / 2, y - 14, CW, 28, { fill: C[c + 'L'], c: c === 'blue' ? C.ink : C[c], w: 3, rx: 5 }) + T(x, y + 11.5, String(n), 32), z = h.back(c1((p - i * 0.028) / 0.08)) * (1 + (0.5 + 0.16 * end) * sc);
        s += sc > 0 ? (z > 0 ? h.g(1, card, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(q.a * sc).toFixed(1)}) scale(${z.toFixed(3)}) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})`) : '') : h.g(cards, card);
      });

      // 長條：從一疊卡片變寬，黏在一起。錯法：最上面兩個人搬到左邊那組，第 8 步搬回來
      const sl = E(7, 0.12, 0.42) * (1 - E(8, 0, 0.14)), hi = pr(8, 0.16, 0.22), w = h.lerp(CW, BW, E(6, 0.25, 0.6));
      if (p > 5) {
        CNT.forEach((n, i) => { const k = i === 2 && sl > 0 ? n - 2 : n; s += h.rect(mid(i) - w / 2, top(k), w, k * CH, { fill: i === 1 && hi > 0 ? C.okL : C.blueL, c: C.ink, w: 4, op: pr(6, 0, 0.25) }); });
        s += h.g(1 - pr(7, 0, 0.06), [1, 2, 3, 4].map(i => { const t = E(6, 0.58 + i * 0.05, 0.7 + i * 0.05); return h.line(bx(i), BASE, bx(i), h.lerp(BASE, top(Math.min(CNT[i - 1], CNT[i])), t), { c: C.pri, w: 9, op: t > 0 ? 1 : 0 }); }).join(''));   // 接起來的地方
        if (sl > 0) { const x = h.lerp(bx(2), bx(1), sl); s += h.rect(x, top(7), BW, 2 * CH, { fill: C.noL, c: C.no, w: 5 }) + h.line(x, top(6), x + BW, top(6), { c: C.no, w: 3 }) + [5, 6].map(l => T(x + BW / 2, top(l) - 4.5, '70', 32)).join(''); }
      }
      // 幾人（搬的途中，中間兩組先不寫）
      const cn = (i, n, k, c) => pop(mid(i), top(n) - 21, k, n + ' 人', 36, c), wr = Math.min(pr(7, 0.42, 0.54), 1 - pr(8, 0, 0.03));
      s += CNT.map((n, i) => { const all = pr(5, 0.67 + i * 0.03, 0.75 + i * 0.03); return cn(i, n, i === 1 || i === 2 ? Math.min(all, Math.max(1 - pr(7, 0.05, 0.12), pr(8, 0.14, 0.22))) : all, i === 1 && hi > 0 ? C.ok : null); }).join('');
      s += cn(1, CNT[1] + 2, wr, C.no) + cn(2, CNT[2] - 2, wr, C.no);

      // 上面的一行字：一次一句
      s += h.g(1 - pr(6, 0, 0.08), pop(320, 48, pr(5, 0.86, 0.98), CNT.join('＋') + '＝20', 44)) + h.g(1 - pr(7, 0, 0.06), pop(320, 48, pr(6, 0.8, 0.95), '中間沒有空格', 42, C.pri));
      s += h.g(1 - pr(8, 0, 0.05), pop(320, 48, pr(7, 0.06, 0.16), '70 放左邊？', 42, C.no) + pop(75, 160, pr(7, 0.62, 0.74), '未滿 70', 34, C.no) + pop(75, 206, pr(7, 0.72, 0.84), '不包含 70', 32, C.no) + pop(466, 48, pr(7, 0.86, 0.98), '✗', 54, C.no));
      // 5 人占全部的多少：左邊那組亮一個人，上面 20 格就塗一格
      if (p > 7) {
        const N = D.length, cw = NB * BW / N, lit = i => pr(8, 0.38 + i * 0.05, 0.4 + i * 0.05);
        s += D.map((_, i) => h.g(pr(8, 0.03 + i * 0.008, 0.06 + i * 0.008), h.rect(X0 + i * cw, 10, cw, 32, { fill: i < 5 && lit(i) >= 1 ? C.okL : C.paper, c: C.ink, w: 3 }) + (i < 5 ? h.circ(X0 + (i + 0.5) * cw, 26, 10 * lit(i), { fill: C.ok }) : ''))).join('');
        for (let i = 0; i < 5; i++) s += (i ? h.line(bx(1), top(i), bx(2), top(i), { w: 3, op: hi }) : '') + h.circ(mid(1), top(i + 0.5), 10 * lit(i), { fill: C.ok });
        s += pop(505, 74, pr(8, 0.24, 0.34), '全部 20 人', 36) + pop(136, 92, pr(8, 0.68, 0.8), '5÷20＝25%', 42, C.ok) + pop(505, 142, pr(8, 0.86, 0.98), '✗ 不是 5%', 38, C.no);
      }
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
