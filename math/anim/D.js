/* anim/D.js — 🎬 D 三角形邊長條件（摺疊尺 4、11 的第三邊在 7～15 之間；屋頂 9、9、18 圍不起來；積木條 5、9、11、14 能排 3 種）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：尺、斜板、積木條都照公分數等比例畫，一格＝1 公分；第三邊拉到上面的尺規量長短。 */
(function (G) {
  'use strict';
  const RAD = Math.PI / 180, A = 4, B = 11, U = 32, J = [200, 262], MX = 64, MY = 66;   // J＝摺疊尺的關節；MX, MY＝上面尺規的 0
  const STICKS = [5, 9, 11, 14], COMBOS = [[5, 9, 11], [5, 9, 14], [5, 11, 14], [9, 11, 14]];
  const TRY = [COMBOS[0], COMBOS[2], COMBOS[3], COMBOS[1]];   // 試的順序：圍不起來的那組放最後，停下來看清楚
  const deg = (a, b, c) => Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))) / RAD;   // 三邊 a、b、c，a 和 c 夾的角
  const S = {
    id: 'D', title: '三角形邊長條件', icon: '📐', H: 340, look: 2,
    key: { a: A, b: B, lo: B - A, hi: A + B, iso: [9, 9, 18], sticks: STICKS, combos: COMBOS, can: 3, cannot: [[5, 9, 14]], th: [12, 165] },
    v0: { sc1: 0, up: 0, th: 60, m7: 0, m15: 0, band: 0, sc2: 0, fold: 50, sc3: 0, k: 0, rule: 0 },
    steps: [
      { t: '摺疊尺的兩節是 4 公分和 11 公分，中間有關節。第三邊可以是多長？', v: { sc1: 1, up: 1 }, ms: 1800, lin: ['sc1'] },
      { t: '把夾角收小，第三邊接近 11－4＝7，三角形被壓扁了！', v: { th: 12, m7: 1 }, ms: 1600 },
      { t: '把夾角張大，第三邊接近 11＋4＝15，又快拉成一直線了！', v: { th: 165, m15: 1 }, ms: 2000 },
      { t: '所以第三邊要比 7 長、比 15 短，在 7～15 之間（7 和 15 都不行）。', v: { th: 75, band: 1 }, ms: 1300 },
      { t: '小屋頂的底 18 公分，兩片斜板各 9 公分。躺平才碰到：9＋9＝18，圍不起來 ✗', v: { sc2: 1, fold: 0 }, ms: 2400, lin: ['sc2'] },
      { t: '積木條 5、9、11、14 挑 3 根，一組一組試：5＋9＝14 不比 14 長 ✗', v: { sc3: 1, k: 4 }, ms: 5000, lin: ['k', 'sc3'] },
      { t: '能排 3 種，只有 5、9、14 不行。口訣：兩短邊加起來要比長邊長！', v: { rule: 1 }, ms: 1200 }
    ],
    draw(v, h) {
      const C = h.C, cl = h.clamp01, on = (x, a, b) => cl((x - a) / (b - a)), COL = { 4: C.pri, 5: C.pri, 9: C.ok, 11: C.blue, 14: C.pur, 18: C.pur };
      // n 公分的木條：從 p 往 d 度（往上為正）伸出去，每公分一格
      const stick = (p, d, n, u, c, y = -11) => { let g = h.rect(0, y, n * u, 22, { fill: c, c: C.ink, w: 3, rx: 5 }); for (let i = 1; i < n; i++) g += h.line(i * u, y + 3, i * u, y + 11, { w: 2 }); return h.g(1, g, `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(-d).toFixed(2)})`); };
      const end = (p, d, l) => [p[0] + l * Math.cos(d * RAD), p[1] - l * Math.sin(d * RAD)];
      // 長度牌：掛在木條中間，往外側（side 1＝左手邊）偏一點
      const tag = (p, d, n, u, side) => { const m = end(end(p, d, n * u / 2), d + 90, 25 * side); return h.circ(m[0], m[1], 23, { fill: C.paper, c: COL[n], w: 4 }) + h.text(m[0], m[1] + 11.5, n, { size: 32 }); };
      let s = '';
      // ---- 場景 1：摺疊尺，第三邊拉到上面量 ----
      const o1 = cl(v.sc1 * 3) * cl(1 - v.sc2 * 4);
      if (o1 > 0.01) {
        const T = end(J, v.th, A * U), E = [J[0] + B * U, J[1]], d = h.dist(T, E) / U, X = c => MX + c * U;
        let g = h.band(104, C.okL);
        g += h.rect(X(7), MY - 19, (X(15) - X(7)) * v.band, 38, { fill: C.okL, c: C.ok, w: 4, rx: 6 });
        g += h.line(X(0), MY + 16, X(16), MY + 16, { w: 3, c: C.mute });
        for (let c = 0; c <= 16; c++) g += h.line(X(c), MY + 16, X(c), MY + 8, { w: 2, c: C.mute });
        [[7, on(v.m7, 0.6, 1)], [15, on(v.m15, 0.6, 1)]].forEach(([c, p]) => {
          g += h.line(X(c), MY - 20, X(c), MY + 20, { w: 5, c: C.no, op: p }) + h.pop(X(c), 36, p, h.text(0, 0, c, { size: 36, fill: C.no }));
          g += h.pop(X(c) + (c === 7 ? -44 : 44), 36, on(v.band, 0.5, 1), h.text(0, 0, '✗', { size: 34, fill: C.no }));
        });
        g += h.pop(X(11), 36, on(v.band, 0.6, 1), h.text(0, 0, '在這裡 ✓', { size: 36, fill: C.ok }));
        g += h.wedge(J[0], J[1], 42, -v.th, v.th, { fill: C.paper, c: C.ink, w: 2 });
        g += stick(J, 0, B, U, COL[11]) + stick(J, v.th, A, U, COL[4]) + h.circ(J[0], J[1], 9, { fill: C.paper, c: C.ink, w: 4 });
        g += h.seg(T, E, { w: 9, c: C.pur }) + h.circ(T[0], T[1], 7, { fill: C.pur }) + h.circ(E[0], E[1], 7, { fill: C.pur });
        // 第三邊複製一份，長度不變，轉平放到尺規上
        const a = Math.atan2(E[1] - T[1], E[0] - T[0]) * (1 - v.up), m = h.mix(h.mix(T, E, 0.5), [X(d / 2), MY], v.up), w = d * U / 2 - 6 * v.up;
        g += h.line(m[0] - w * Math.cos(a), m[1] - w * Math.sin(a), m[0] + w * Math.cos(a), m[1] + w * Math.sin(a), { w: 13, c: C.pur, op: cl(v.up * 5) });
        g += h.pop(X(d) + 30, MY + 6, on(v.up, 0.8, 1) * cl(1 - v.m7 * 5), h.text(0, 6, '？', { size: 40, fill: C.pur }));
        g += tag(J, 0, B, U, -1) + tag(J, v.th, A, U, 1);
        g += h.text((T[0] + E[0]) / 2 + 40 * Math.sin(v.th * RAD), (T[1] + E[1]) / 2 - 26, '第三邊', { size: 36, fill: C.pur, anchor: v.th > 30 && v.th < 120 ? 'start' : 'middle' });
        g += h.text(320, 156, '壓扁了！', { size: 40, fill: C.no, op: on(-v.th, -22, -14) }) + h.text(320, 156, '快成一直線了！', { size: 40, fill: C.no, op: on(v.th, 155, 163) });
        s += h.g(o1, g);
      }
      // ---- 場景 2：小屋頂 9、9、18，兩片斜板往下倒 ----
      const o2 = cl(v.sc2 * 4 - 1) * cl(1 - v.sc3 * 16);
      if (o2 > 0.01) {
        const u = 26, f = Math.min(50, v.fold * 1.5), L = [86, 218], R = [L[0] + 18 * u, L[1]], L2 = [L[0], 229], R2 = [R[0], 229], tl = end(L2, f, 9 * u), tr = end(R2, 180 - f, 9 * u), flat = on(-f, -4, 0);
        let g = h.band(316, C.okL) + h.rect(116, 240, 408, 78, { fill: C.priL, c: C.ink, w: 4 });
        g += h.rect(160, 262, 44, 34, { fill: C.blueL, c: C.ink, w: 3, rx: 4 }) + h.line(182, 262, 182, 296, { w: 3 }) + h.rect(436, 260, 40, 58, { fill: C.pri, c: C.ink, w: 3, rx: 4 }) + h.circ(467, 291, 3);
        g += stick([L[0], 240], 0, 18, u, COL[18]) + stick(L2, f, 9, u, COL[9], -22) + h.g(1, stick([0, 0], f, 9, u, COL[9], -22), `translate(${R2[0]} ${R2[1]}) scale(-1 1)`);   // 用板子的下緣量 9 公分，躺平才真的碰到
        g += tag([L[0], 240], 0, 18, u, -1) + tag(L, f, 9, u, 1) + tag(R, 180 - f, 9, u, -1);
        const gap = on(f, 6, 14);
        g += h.line(tl[0] + 16, tl[1], tr[0] - 16, tr[1], { w: 5, c: C.no, dash: '2 12', op: gap }) + h.text(320, tl[1] - 22, '碰不到', { size: 36, fill: C.no, op: gap });
        g += h.pop(320, 78, flat, h.text(0, 0, '9＋9＝18', { size: 44 })) + h.pop(320, 134, flat, h.text(0, 0, '圍不起來 ✗', { size: 40, fill: C.no }));
        s += h.g(o2, g);
      }
      // ---- 場景 3：積木條一組一組試，圍得起來的亮綠色 ----
      const o3 = cl(v.sc3 * 16 - 1);
      if (o3 > 0.01) {
        const u = 25, P = [24, 238], k = on(v.k, 0.5, 2) * 3 + on(v.k, 2, 3.2), sw = v.rule > 0.5, i = sw ? 2 : Math.min(3, Math.floor(k)), t = sw ? 1 : k - i;
        const [a, b, c] = TRY[i], good = a + b > c, da = deg(a, b, c), db = deg(b, a, c), up = 22 * (1 - on(t, 0.03, 0.38)), y = P[1] - (good ? 0 : 22), Q = [P[0] + (14 - c) / 2 * u, y], R = [Q[0] + c * u, y], done = on(t, 0.38, 0.5);
        const top = end(Q, da, a * u), mid = P[0] + 7 * u;
        let g = h.band(P[1] + 11, C.priL), w = '';
        if (good) w += h.poly([Q, R, top], { fill: C.okL, op: done });
        w += stick([Q[0], P[1]], 0, c, u, COL[c]) + stick(Q, da + up, a, u, COL[a]) + h.g(1, stick([0, 0], db + up, b, u, COL[b]), `translate(${R[0]} ${R[1]}) scale(-1 1)`);
        w += tag([Q[0], P[1]], 0, c, u, -1) + tag(Q, da + up, a, u, 1) + tag(R, 180 - db - up, b, u, -1);
        if (!sw) w += h.pop(mid, 332, done, h.text(0, 0, a + '＋' + b + (good ? '＞' : '＝') + c + (good ? ' ✓' : ' ✗'), { size: 38, fill: good ? C.ok : C.no }));
        g += h.g(Math.abs(v.rule - 0.5) * 2, w);   // 最後一步換成圍得起來的那組
        g += h.pop(mid, 332, on(v.rule, 0.6, 1), h.text(0, 0, '短＋短＞長', { size: 42, fill: C.pri }));
        TRY.forEach((q, j) => { const yes = q[0] + q[1] > q[2]; g += h.pop(516, 88 + j * 66, on(k - j, 0.5, 0.75), h.rect(-116, -28, 232, 56, { fill: yes ? C.okL : C.noL, c: yes ? C.ok : C.no, w: 4, rx: 12 }) + h.text(-104, 12, q.join('、'), { size: 32, anchor: 'start', fill: C.ink }) + h.text(94, 12, yes ? '✓' : '✗', { size: 32, fill: yes ? C.ok : C.no })); });
        g += h.text(516, 42, '挑 3 根', { size: 36, op: cl(1 - v.rule * 2.5) }) + h.pop(516, 42, on(v.rule, 0.5, 0.9), h.text(0, 0, '能排 3 種', { size: 40, fill: C.ok }));
        s += h.g(o3, g);
      }
      return s;
    },
    prac: [
      { q: '三角形的兩條邊是 4 公分和 10 公分，第三邊可以是多少？', calc: { f: 'tri3', a: 4, b: 10, opts: [6, 9, 14, 15] }, opts: ['6 公分', '9 公分', '14 公分', '15 公分'], ans: 1,
        why: '第三邊要比 10－4＝6 長、比 10＋4＝14 短，只有 9 公分可以。6 和 14 剛好躺平，也不行。' },
      { q: '一個等腰三角形，其中兩條邊是 6 公分和 13 公分，第三邊是幾公分？', calc: { f: 'iso', a: 6, b: 13 }, fields: [{ lab: '第三邊', suf: '公分' }], ans: [13],
        why: '如果第三邊是 6：6＋6＝12 比 13 短，圍不起來。所以是 13：6＋13＝19 比 13 長，可以。' },
      { q: '4 根竹籤長 2、5、8、9 公分，挑 3 根圍三角形，能圍成幾種？（順序不同算同一組）', calc: { f: 'combo', sticks: [2, 5, 8, 9] }, fields: [{ lab: '能圍成', suf: '種' }], ans: [2],
        why: '2＋5＝7 比 8、9 都短，2、5、8 和 2、5、9 不行；2＋8＝10＞9 ✓、5＋8＝13＞9 ✓，共 2 種。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.D = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
