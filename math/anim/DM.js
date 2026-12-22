/* anim/DM.js — 🎬 DM 內心：到三個邊一樣遠（九上 3-2）：草地挖最大的圓形水池，距離量垂直的 → 角平分線交在內心 → 切成 3 個同高的三角形，21×r＝84，r＝4；錯法 84÷42。DL、DM、DN 用同一個三角形 13、14、15；中垂線藍、角平分線紫、中線橘。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = [0, 0], B = [14, 0], K = [5, 12], I = [6, 4], O = [7, 4.125];   // 三角形 13、14、15（y 往上；K＝頂點 C）、內心、外心
  const SIDE = [[K, A, 13], [A, B, 14], [B, K, 15]], Q1 = [6, 6];           // 三邊 CA、AB、BC；Q1：亂放的圓心
  const foot = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], k = ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y); return [a[0] + k * x, a[1] + k * y]; };
  const S = {
    id: 'DM', title: '內心：到三個邊一樣遠', icon: '⭕', H: 400,
    key: { tri: [A, B, K], r: 4, bad: 2, q: Q1 },
    // p：圓心走到哪；pond：亂放的水池；f：量距離的線滑過去；b1～b3：三條角平分線；eq：理由；ci：內切圓；cut：切 3 塊；row：3 塊排成一排；wr：錯法；sum：最後的比較
    v0: { in: 0, p: 0, pond: 1, f: 0, b1: 0, b2: 0, b3: 0, eq: 0, ci: 0, cut: 0, row: 0, wr: 0, sum: 0 },
    steps: [
      { t: '三角形草地要挖一個圓形水池，越大越好。圓心亂放的話，一碰到最近的邊就不能再大了。', v: { in: 1, p: 1 }, ms: 2600 },
      { t: '點到邊的距離，要量垂直的那一條，它最短。斜斜量到頂點，那是到頂點的距離，不是到邊。', v: { pond: 0, f: 1 }, ms: 2800 },
      { t: '角平分線把 ∠A 分成一樣大的兩半。圓心在線上滑，到 ~{CA}、~{AB} 都一樣遠（八年級學過）。', v: { f: 0, p: 2, b1: 1 }, ms: 3400, lin: ['p'] },
      { t: '再畫 ∠B 的角平分線，兩條交在 I。把圓心搬到 I，到三個邊看起來都一樣遠。', v: { p: 3, b2: 1 }, ms: 2600 },
      { t: '理由：到 ~{CA}＝到 ~{AB}，到 ~{AB}＝到 ~{BC}，所以三段都一樣長。∠C 的角平分線也會通過 I。', v: { eq: 3, b3: 1 }, ms: 3000, lin: ['eq'] },
      { t: '用這段距離當半徑畫圓，剛好碰到三個邊。I 叫做內心，就是內切圓的圓心。', v: { eq: 0, ci: 1 }, ms: 2000 },
      { t: '半徑 r 是多少？連 ~{IA}、~{IB}、~{IC}，切成 3 個三角形：底是 13、14、15，高都是 r。', v: { cut: 1 }, ms: 2000 },
      { t: '排成一排，面積是 (13＋14＋15)×r÷2＝21×r。整個三角形的面積是 84，所以 r＝84÷21＝4。', v: { row: 1 }, ms: 3200 },
      { t: '錯法：忘了三角形面積要÷2，直接算 84÷42＝2。半徑 2 的圓太小了，根本碰不到邊。', v: { row: 0, cut: 0, ci: 0, wr: 1 }, ms: 2400 },
      { t: '別弄混：外心用中垂線，到三個頂點一樣遠。內心用角平分線，到三個邊一樣遠。', v: { sum: 3 }, ms: 3000, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26, anchor: 'start' }, o));
      const U = 23, at = p => [44 + p[0] * U, 340 - p[1] * U], P = [A, B, K].map(at), i0 = at(I), X = 410;
      let s = '', g = '';
      // 圓心的路線：亂放（水池從小變大）→ ∠A 的角平分線上滑 → 內心
      const q = v.p <= 1 ? Q1 : v.p <= 1.25 ? h.mix(Q1, [3, 2], (v.p - 1) / 0.25) : v.p <= 2 ? h.mix([3, 2], [7.5, 5], (v.p - 1.25) / 0.75) : h.mix([7.5, 5], I, half(v.p - 2));
      const F = SIDE.map(([a, b]) => foot(q, a, b)), D = F.map(f => h.dist(q, f)), Q = at(q);
      const body = c1(1 - v.cut * 2) * c1(1 - v.row * 3);              // 切開以後，原來的三角形淡掉
      g += h.poly(P, { fill: C.okL, c: C.ink, w: 4, op: body });
      g += h.circ(Q[0], Q[1], Math.min(...D) * U * c1(v.p), { fill: C.blueL, c: C.blue, w: 3, op: half(v.pond) });
      if (v.ci > 0.02) g += h.circ(i0[0], i0[1], S.key.r * U * v.ci, { fill: C.blueL, c: C.blue, w: 4, op: body });
      g += h.g(c1(v.p * 20 - 19) * c1(v.pond * 8 - 7), T(X, 160, '碰到 BC 了') + T(X, 206, '不能再大'));
      // 角平分線（紫）：從頂點畫過 I，頂點兩邊的弧表示一樣大的角
      [[0, c1(v.b1 * 3)], [1, v.b2], [2, v.b3]].forEach(([i, k]) => { if (k < 0.01) return; const a = P[i]; g += h.g(body * c1(1 - v.wr * 2), h.seg(a, h.mix(a, i0, k * (i ? 1.05 : Math.max(1.05, q[0] / 6 + 0.05))), { c: C.pur, w: 4 }) + [1, 2].map(j => h.ang(a, P[(i + j) % 3], i0, '', { r: 42, n: i + 1, c: C.pur, op: half(k) })).join('')); });
      // 量距離：先是亂放的點到 AB，線從頂點 A 滑到垂足
      const fo = c1(v.f * 8 - 1) * c1(1 - (v.p - 1) * 8);
      if (fo > 0.01) { const t = half(v.f), e = at([q[0] * t, 0]); g += h.g(fo, h.seg(Q, P[0], { c: C.no, w: 4, dash: '9 7' }) + h.seg(Q, e, { c: C.ok, w: 6 }) + h.right(at([q[0], 0]), Q, P[1], { op: c1(t * 20 - 19) }) + T(X, 100, '到頂點：' + h.n(Math.hypot(...q), 1), { fill: C.no }) + T(X, 176, '這條線的長度') + T(X, 224, h.n(h.dist(q, [q[0] * t, 0]), 1), { size: 36, fill: C.ok }) + T(X, 280, '垂直的最短', { fill: C.ok, op: c1(t * 20 - 19) })); }
      // 到三邊的垂線＋右邊排在一起比長短；一樣長的變綠色
      const perp = c1((v.p - 1.15) * 8) * body, bars = perp * c1(1 - v.ci * 2) * c1(1 - v.wr * 2), bad = half(v.wr), eq = i => D.some((e, j) => j !== i && Math.abs(e - D[i]) < 0.04);
      g += h.circ(i0[0], i0[1], S.key.r * U, { fill: C.paper, c: C.blue, w: 3, op: body * bad }) + h.circ(i0[0], i0[1], S.key.bad * U * v.wr, { fill: C.noL, c: C.no, w: 5, op: bad });
      g += h.g(perp, F.map((f, i) => { const z = at(f); return h.seg(Q, z, { c: eq(i) ? C.ok : C.ink, w: 5 }) + h.right(z, Q, at(SIDE[i][0]), { s: 13 }); }).join(''));
      g += h.g(bars, T(X, 60, '到三邊的距離') + ['到 CA', '到 AB', '到 BC'].map((x, i) => T(X, 110 + i * 44, x) + h.rect(496, 90 + i * 44, D[i] * U * 0.8, 22, { fill: eq(i) ? C.okL : C.paper, c: eq(i) ? C.ok : C.ink, w: 3, rx: 4 })).join(''));
      [['到 CA＝到 AB', C.pur], ['到 AB＝到 BC', C.pur], ['三段一樣長', C.ok]].forEach((x, i) => { g += T(X, 262 + i * 44, x[0], { fill: x[1], op: c1(v.eq - i) }); });
      const nm = half(v.ci) * c1(1 - v.cut * 2);
      g += T(X, 170, 'I 是內心', { size: 30, fill: C.pur, op: nm }) + T(X, 214, '內切圓的圓心', { op: nm });
      g += T(X, 100, '✗ 忘了÷2', { fill: C.no, op: bad }) + T(X, 144, '84÷42＝2', { size: 30, fill: C.no, op: bad }) + T(X, 226, '✓ 42÷2＝21', { fill: C.ok, op: bad }) + T(X, 270, '84÷21＝4', { size: 30, fill: C.ok, op: bad });
      g += h.circ(Q[0], Q[1], 8, { fill: C.pur, c: C.paper, w: 2, op: body }) + h.text(Q[0] - 24, Q[1] - 14, 'I', { size: 26, fill: C.pur, halo: 1, op: body * half(v.p - 2) });
      P.forEach((p, i) => { g += h.pt(p, 'ABC'[i], { size: 26, r: 6, op: c1(1 - v.row * 3) * (v.cut > 0.5 ? half(v.cut) : body), dx: [-22, 22, 0][i], dy: [14, 14, -26][i] }); });
      // 3 個三角形：先分開一點，再轉正排成一排（底接著底、高都是 r）
      if (v.cut > 0.01) {
        const z = v.row * v.row * (3 - 2 * v.row), W = 13.5, sc = h.lerp(U, W, z), col = [[C.priL, C.pri], [C.blueL, C.blue], [C.purL, C.pur]];
        g += h.g(half(v.cut), SIDE.map(([a, b, len], i) => {
          const an = Math.atan2(b[1] - a[1], b[0] - a[0]) * (1 - z), m0 = at(h.mix(a, b, 0.5)), nx = Math.sin(an), ny = Math.cos(an), gap = 7 * (1 - z);   // (nx, ny)：螢幕上往底邊外面的方向
          const x0 = 36 + ([0, 13, 27][i] + len / 2) * W, M = [h.lerp(m0[0], x0, z) + nx * gap, h.lerp(m0[1], 178, z) + ny * gap], fx = h.dist(a, foot(I, a, b)) - len / 2;
          const loc = (x, y) => [M[0] + sc * (x * Math.cos(an) - y * Math.sin(an)), M[1] - sc * (x * Math.sin(an) + y * Math.cos(an))], f = loc(fx, 0), top = loc(fx, S.key.r), rr = h.mix(f, top, 0.45), sg = fx > 0 ? -1 : 1;
          return h.poly([loc(-len / 2, 0), loc(len / 2, 0), top], { fill: col[i][0], c: col[i][1], w: 3.5 }) + h.seg(f, top, { c: C.ok, w: 5 }) + h.right(f, top, loc(sg * len / 2, 0), { s: 11 })
            + h.text(rr[0] + sg * 15 * Math.cos(an), rr[1] - sg * 15 * Math.sin(an) + 7, 'r', { size: 26, fill: C.ok }) + h.text(M[0] + nx * 24, M[1] + ny * 24 + 9, String(len), { size: 26 });
        }).join(''));
        const t = c1(half(v.cut) - v.row * 3), e = k => c1(v.row * 12 - 9 - k);
        g += T(X, 80, '底：13、14、15', { op: t }) + T(X, 126, '高：都是 r', { fill: C.ok, op: t });
        g += h.text(320, 70, '3 塊的高都是 r', { size: 28, fill: C.ok, op: e(0) }) + h.math(320, 268, '(13＋14＋15)×r÷2＝21×r', { size: 28, op: e(0) }) + h.math(320, 318, '整個面積＝14×12÷2＝84', { size: 28, op: e(1) }) + h.math(320, 370, 'r＝84÷21＝4', { size: 32, fill: C.ok, op: e(2) });
      }
      s += h.g(c1(v.in * 6) * c1(1 - v.sum), g);
      // 外心、內心並排：同一個三角形
      if (v.sum > 1) [[41, O, 0], [365, I, 1]].forEach(([x, c, n]) => {
        const u = 17, a = p => [x + p[0] * u, 272 - p[1] * u], t = [A, B, K].map(a), o = a(c), cx = x + 7 * u, k = c1(v.sum - 1 - n);
        const ln = n ? t.map(p => h.seg(p, o, { c: C.pur, w: 4 })) : [0, 1, 2].map(i => { const m = h.mix(t[i], t[(i + 1) % 3], 0.5); return h.seg(m, h.mix(m, o, 1 + 24 / h.dist(m, o)), { c: C.blue, w: 4 }) + h.right(m, t[i], o, { s: 11, c: C.blue }); });
        const ds = n ? SIDE.map(([p, w]) => a(foot(I, p, w))) : t;
        s += h.g(k, h.text(cx, 36, n ? '內心：角平分線' : '外心：中垂線', { size: 28, fill: n ? C.pur : C.blue }) + h.poly(t, { c: C.ink, w: 4 }) + h.circ(o[0], o[1], h.dist(o, ds[0]) * k, { fill: 'none', c: C.ok, w: 3 }) + ln.join('') + ds.map(p => h.seg(o, p, { c: C.ok, w: 4, dash: '8 6' }) + h.circ(p[0], p[1], 6, { fill: C.ok })).join('') + h.circ(o[0], o[1], 8, { fill: n ? C.pur : C.blue }) + h.text(cx, 382, n ? '到三個邊一樣遠' : '到三個頂點一樣遠', { size: 28, fill: C.ok }));
      });
      return s;
    },
    prac: [
      { q: '直角三角形的三邊是 8、15、17，內切圓的半徑是多少？', calc: { f: 'inR', s: [8, 15, 17] }, opts: ['1.5', '6', '3'], ans: 2,
        why: '面積是 8×15÷2＝60，周長是 8＋15＋17＝40。40×r÷2＝60，所以 r＝3。1.5 是 60÷40，忘了三角形面積要除以 2；6 是 8＋15−17，也忘了除以 2。' },
      { q: '三條筆直的步道圍成一個三角形。裡面要蓋涼亭，到三條步道一樣遠，要找哪種線的交點？', calc: { f: 'which' }, opts: ['三個角的平分線', '三個邊的中垂線', '三條中線'], ans: 0,
        why: '步道是邊，到三個邊一樣遠的是內心，用角平分線找。三個邊的中垂線交在外心，那是到三個頂點一樣遠；三條中線交在重心，到三個邊通常不一樣遠。' },
      { q: '三角形的周長是 40，內切圓的半徑是 3，面積是多少？', calc: { f: 'area', p: 40, r: 3 }, fields: [{ t: 'num' }], ans: [60],
        why: '從內心切成 3 個三角形，高都是 3，底加起來就是周長：40×3÷2＝60。寫 120 是忘了除以 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DM = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
