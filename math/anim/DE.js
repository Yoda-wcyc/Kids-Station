/* anim/DE.js — 🎬 DE 三角比（九上 1-4）：3-4-5 從角 A 放大成 6-8-10、9-12-15，對邊÷斜邊都是 0.6；角變大比值才變；換到角 B，對邊跟著換。
   DE、DF、DG、DH 四段同一套：直角記號＝黑色，斜邊＝橘色（C.pri），兩股＝藍、綠。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const OPP = 3, ADJ = 4, HYP = 5, KS = [1, 2, 3], H2 = 4, FAR = 8;   // 3-4-5；放大倍數；角 A 變大時的高；離樹 8 公尺
  const A0 = [36, 330], U = { one: 66, many: 28, wide: 60, name: 64, tree: 36 }, TALL = FAR * OPP / ADJ;   // U＝每一頁 1 公分畫幾點
  const S = {
    id: 'DE', title: '三角比：大小變，比值不變', icon: '📐', H: 400, look: 2,
    key: { opp: OPP, adj: ADJ, hyp: HYP, ks: KS, h2: H2, far: FAR, tall: TALL, a: A0, u: U },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '看角 A：正對面的邊叫對邊，長 3；旁邊的叫鄰邊，長 4。直角對面、最長的是斜邊，長 5。', v: { p: 1 }, ms: 4200, lin: ['p'] },
      { t: '拿對邊除以斜邊：3÷5＝0.6。先記住這個比值。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '把三角形放大 2 倍、3 倍，對邊和斜邊變成 6 和 10、9 和 15。算算看，都還是 0.6！', v: { p: 3 }, ms: 5000, lin: ['p'] },
      { t: '角 A 共用，又都有直角，所以三個都相似。每邊都乘 3，一除就約掉，比值不會變成 3 倍。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '底還是 4，把角 A 變大，高變成 4。比值約 0.71，不一樣了：比值是由角度決定的。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '給比值取名字：sin A 是對邊÷斜邊，cos A 是鄰邊÷斜邊，tan A 是對邊÷鄰邊。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '小心，換到角 B 還說對邊是 3，就錯了。B 的正對面是 4，所以 sin B＝[[4/5]]。', v: { p: 7 }, ms: 4400, lin: ['p'] },
      { t: '離樹 8 公尺，從地面看樹頂的角是 A，tan A＝[[3/4]]。樹高是 8×[[3/4]]＝6 公尺。', v: { p: 8 }, ms: 4400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - on(now, 0, 0.05);   // 第 N 步演到 now（0～1）；上一步的字先退場
      // 彈出來的一行字，(x, y)＝正中央；s＝字串，或 [[字, 顏色, 後面空多少], { n: [分子, 顏色], d: [分母, 顏色] }, …]
      const wid = (q, z) => q.n ? Math.max(h.mathW(q.n[0], z), h.mathW(q.d[0], z)) + 16 : h.mathW(q[0], z) + (0.07 + (q[2] || 0)) * z;
      const put = (q, x, y, z) => { const w = wid(q, z); return q.n ? h.math(x + w / 2, y - z * 0.52 - 5, q.n[0], { size: z, fill: q.n[1] }) + h.line(x + 3, y - z * 0.32, x + w - 3, y - z * 0.32, { w: 3 }) + h.math(x + w / 2, y + z * 0.48 + 5, q.d[0], { size: z, fill: q.d[1] }) : h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start' }); };
      const row = (x, y, a, z) => { let p = x - a.reduce((m, q) => m + wid(q, z), 0) / 2; return a.map(q => { const g = put(q, p + 0.035 * z, y + z * 0.36, z); p += wid(q, z); return g; }).join(''); };
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]]; return k >= 1 ? row(x, y, a, z) : h.pop(x, y, k, row(0, 0, a, z)); };
      const X = 526, L = h.lerp, t0 = now, O = C.blue, J = C.ok, Y = C.pri, R = C.pur;   // 對邊藍、鄰邊綠、斜邊橘；角和比值紫
      // 一張方格紙從頭用到尾：u＝1 公分畫幾點（鏡頭遠近）、k＝放大幾倍、b＝高
      const u = N < 3 ? U.one : N === 3 ? L(U.one, U.many, E(t0, 0.02, 0.13)) : N === 4 ? U.many : N === 5 ? L(U.many, U.wide, E(t0, 0.04, 0.16)) : N === 6 ? L(U.wide, U.name, E(t0, 0.02, 0.13)) : N === 7 ? U.name : L(U.name, U.tree, E(t0, 0.02, 0.14));
      const k = N === 3 ? 1 + E(t0, 0.2, 0.38) + E(t0, 0.54, 0.76) : N === 4 ? 3 : N === 8 ? 1 + E(t0, 0.02, 0.14) : 1, b = N === 5 ? L(OPP, H2, E(t0, 0.28, 0.58)) : N === 6 ? L(H2, OPP, E(t0, 0.02, 0.13)) : OPP;
      const pts = j => ({ A: A0, C: [A0[0] + ADJ * j * u, A0[1]], B: [A0[0] + ADJ * j * u, A0[1] - b * j * u] }), P = pts(k), sw = N === 7 && t0 >= 0.56;   // sw＝換成角 B 的對邊、鄰邊
      const col = sw ? [J, O, Y] : [O, J, Y], ends = Q => [[Q.C, Q.B], [Q.A, Q.C], [Q.A, Q.B]];
      const rods = (Q, w, kk, op) => h.g(op, ends(Q).map((e, i) => h.seg(e[0], e[1], { w: w[i] + 6 })).join('') + ends(Q).map((e, i) => h.seg(e[0], e[1], { c: C.paper, w: w[i] }) + (kk[i] > 0 ? h.seg(e[0], h.mix(e[0], e[1], kk[i]), { c: col[i], w: w[i] }) : '')).join(''));
      const m = h.mix(P.A, P.B, 0.5), hl = h.dist(P.A, P.B), nx = (P.B[1] - P.A[1]) / hl, ny = -(P.B[0] - P.A[0]) / hl;
      // 三邊旁邊的字：i＝0 右邊、1 下面、2 斜邊的左上方
      const lab = (i, s, kk, z) => { const w = h.mathW(s, z); return i === 0 ? pop(P.C[0] + 16 + w / 2, (P.B[1] + P.C[1]) / 2, kk, s, z, col[0]) : i === 1 ? pop((P.A[0] + P.C[0]) / 2, P.C[1] + 38, kk, s, z, col[1]) : pop(m[0] + nx * (22 + z * 0.3 + w * 0.3), m[1] + ny * (22 + z * 0.3 + w * 0.3), kk, s, z, col[2]); };
      const ratio = (y, kk, j, z) => pop(X, y, kk, [[String(OPP * j), O], ['÷', C.ink], [String(HYP * j), Y], ['＝', C.ink], ['0.6', R]], z || 35);
      const sinB = (y, kk, a, c, e) => pop(X, y, kk, [['sin', c, 0.15], ['B＝', c], { n: [a, c === C.ink ? O : c], d: ['5', c === C.ink ? Y : c] }, [e, c === C.ink ? C.ok : c]], 35);

      const stage = (n, t) => {
        let g = '';
        if (n === 1) {
          g += h.arrow(h.mix(P.A, [P.C[0], 231], 0.24), h.mix(P.A, [P.C[0], 231], 0.24 + 0.68 * on(t, 0.08, 0.2)), { c: R, w: 6, s: 18, dash: '10 9', op: 1 - on(t, 0.38, 0.42) }) + (t > 0.58 ? h.arrow(h.mix(P.C, m, 0.24), h.mix(P.C, m, 0.24 + 0.6 * on(t, 0.6, 0.7)), { c: C.ink, w: 6, s: 18, dash: '10 9', op: 1 - on(t, 0.94, 1) }) : '');
          [['對邊', OPP, 0.28], ['鄰邊', ADJ, 0.5], ['斜邊', HYP, 0.8]].forEach(([s, x, a], i) => { g += lab(i, String(x), on(t, a, a + 0.08), 44) + pop(X, 110 + i * 90, on(t, a + 0.03, a + 0.12), s + ' ' + x, 48, col[i]); });
        }
        if (n === 2) {   // 3 和 5 從圖上飛過來相除
          const f = (a, c, z, k1) => [0, 1].map(i => (1 - k1) * (1 - k1) * a[i] + 2 * k1 * (1 - k1) * c[i] + k1 * k1 * z[i]), a = E(t, 0.14, 0.36), c = E(t, 0.44, 0.7), q = f([340, 190], [420, 110], [X - 54, 170], a), r = f([140, 140], [380, 430], [X + 54, 170], c);
          g += [OPP, ADJ, HYP].map((x, i) => lab(i, String(x), 1, 44)).join('') + pop(X, 74, on(t, 0.05, 0.14), [['對邊', O], ['÷', C.ink], ['斜邊', Y]], 38);
          g += (a > 0 ? pop(q[0], q[1], 1, '3', 60, O) : '') + pop(X, 170, on(t, 0.68, 0.76), '÷', 60) + (c > 0 ? pop(r[0], r[1], 1, '5', 60, Y) : '') + pop(X, 270, on(t, 0.78, 0.9), [['＝', C.ink], ['0.6', R]], 68);
        }
        if (n === 3 || n === 4) {
          const at = n === 4 ? 9 : t, z = 36;
          KS.forEach((j, i) => { if (k >= j - 1e-6) g += pop(pts(j).C[0] + 21, A0[1] - OPP * j * u / 2, i ? on(at, i > 1 ? 0.76 : 0.38, i > 1 ? 0.82 : 0.44) : 1, String(OPP * j), z, O); });
          g += at < 0.2 ? lab(2, '5', 1, z) : at >= 0.38 && at < 0.54 ? lab(2, '10', on(at, 0.38, 0.44), z) : at >= 0.76 ? lab(2, '15', on(at, 0.76, 0.82), z) : '';
          if (n === 3) g += ratio(70, on(t, 0.05, 0.14), 1) + ratio(156, on(t, 0.42, 0.5), 2) + ratio(242, on(t, 0.8, 0.88), 3) + pop(X, 336, on(t, 0.9, 1), '都是 0.6', 48, R);
        }
        if (n === 4) {   // 上下的 ×3 一起劃掉
          const z = 42, x0 = X - (h.mathW('3×3', z) + 14 + z + h.mathW('3', z) + 14) / 2, y = 262, bx = x0 + 7 + z * 0.62, cut = (yb, a) => h.line(bx, yb + 4, bx + z * 1.56 * on(t, a, a + 0.07), yb + 4 - z * 0.8 * on(t, a, a + 0.07), { c: C.no, w: 6, op: on(t, a, a + 0.01) });
          g += KS.map((j, i) => h.right(pts(j).C, A0, pts(j).B, { s: 20, w: 4, op: on(t, 0.16 + i * 0.05, 0.2 + i * 0.05) })).join('');
          g += pop(X, 48, on(t, 0.05, 0.12), '角 A 共用', 40, R) + pop(X, 102, on(t, 0.16, 0.24), '都有直角', 40) + pop(X, 160, on(t, 0.34, 0.42), '三個都相似', 39);
          g += pop(x0 + (h.mathW('3×3', z) + 14) / 2, y, on(t, 0.48, 0.56), [{ n: ['3×3', O], d: ['5×3', Y] }], z) + cut(y - z * 0.16 - 5, 0.62) + cut(y + z * 0.84 + 5, 0.68) + pop(x0 + h.mathW('3×3', z) + 14 + (z + h.mathW('3', z) + 14) / 2, y, on(t, 0.78, 0.86), [['＝', C.ink], { n: ['3', O], d: ['5', Y] }], z) + pop(X, 358, on(t, 0.9, 1), '還是 0.6', 44, R);
        }
        if (n === 5) {
          g += h.seg(A0, [P.C[0], A0[1] - OPP * u], { c: C.mute, w: 5, dash: '10 9', op: on(t, 0.28, 0.32) }) + lab(1, '4', on(t, 0.12, 0.18), 44) + (t < 0.28 ? lab(0, '3', on(t, 0.12, 0.18), 44) + lab(2, '5', on(t, 0.12, 0.18), 44) : lab(0, '4', on(t, 0.58, 0.64), 44));
          g += ratio(80, on(t, 0.05, 0.12), 1) + pop(X, 172, on(t, 0.24, 0.32), '角 A 變大', 46, R) + pop(X, 260, on(t, 0.68, 0.78), '約 0.71', 54, R) + pop(X, 346, on(t, 0.84, 0.94), '比值變了', 46);
        }
        if (n === 6) {
          const F = ['對邊', '鄰邊', '斜邊'];
          g += F.map((s, i) => lab(i, s, on(t, 0.13, 0.2), 36)).join('') + [['sin', 0, 2], ['cos', 1, 2], ['tan', 0, 1]].map(([s, a, c], i) => pop(X, 72 + i * 128, on(t, 0.07 + i * 0.29, 0.14 + i * 0.29), [[s, C.ink, 0.15], ['A', R], ['＝', C.ink], { n: [F[a], col[a]], d: [F[c], col[c]] }], 33)).join('');
        }
        if (n === 7) {
          const w = h.mix(P.A, P.B, E(t, 0.03, 0.22));
          g += (sw ? ['鄰邊 3', '對邊 4', '斜邊 5'] : ['對邊 3', '鄰邊 4', '斜邊 5']).map((s, i) => lab(i, s, sw && i < 2 ? 0.6 + 0.4 * on(t, 0.56, 0.62) : on(t, 0.05, 0.12), 32)).join('');
          g += (t < 0.24 ? h.circ(w[0], w[1], 13, { fill: R, c: C.ink, w: 4 }) : '') + h.arrow(h.mix(P.B, [m[0] + 20, A0[1]], 0.36), h.mix(P.B, [m[0] + 20, A0[1]], 0.36 + 0.54 * on(t, 0.44, 0.55)), { c: R, w: 6, s: 18, dash: '10 9', op: on(t, 0.43, 0.45) });
          g += sinB(80, on(t, 0.27, 0.36), '3', C.no, '✗') + pop(X, 200, on(t, 0.6, 0.68), [['B', R, 0.1], ['的對面是', C.ink, 0.1], ['4', O]], 34) + sinB(314, on(t, 0.76, 0.86), '4', C.ink, '✓');
        }
        if (n === 8) {   // 視線從 A 一路看到樹頂
          const e = h.mix(P.A, P.B, E(t, 0.28, 0.46)), y = 288;
          g += (t > 0.27 && t < 0.5 ? h.circ(e[0], e[1], 13, { fill: R, c: C.ink, w: 4 }) : '') + lab(1, '8 公尺', on(t, 0.14, 0.22), 38) + (t < 0.84 ? pop(P.C[0] + 40, y, on(t, 0.22, 0.3), '？', 44, O) : pop(P.C[0] + 36, y, on(t, 0.84, 0.92), '6', 48, O));
          g += pop(X, 78, on(t, 0.07, 0.16), [['tan', C.ink, 0.15], ['A', R], ['＝', C.ink], { n: ['3', O], d: ['4', J] }], 42) + pop(X, 200, on(t, 0.5, 0.6), [['樹高', O], ['＝', C.ink], ['8', J], ['×', C.ink], { n: ['3', C.ink], d: ['4', C.ink] }], 34) + pop(X, 316, on(t, 0.82, 0.92), [['＝', C.ink], ['6 公尺', O]], 46);
        }
        return g;
      };

      let s = h.band(0, C.blueL) + h.rect(-900, -20, 1312, 440, { fill: C.paper, c: C.ink, w: 4 });
      for (let i = Math.ceil(-930 / u); A0[0] + i * u < 410; i++) s += h.line(A0[0] + i * u, 0, A0[0] + i * u, 400, { c: C.mute, w: 1.5, op: 0.3 });
      for (let i = Math.ceil(-70 / u); i * u < A0[1]; i++) s += h.line(-900, A0[1] - i * u, 410, A0[1] - i * u, { c: C.mute, w: 1.5, op: 0.3 });
      if (N === 8) s += h.rect(-898, A0[1], 1308, 72, { fill: C.okL, op: on(now, 0.02, 0.1) }) + h.pop(P.C[0], A0[1], on(now, 0.13, 0.26), h.rect(-13, -110, 26, 110, { fill: C.priL, c: C.ink, w: 4 }) + h.path('M-46 -92Q-80 -112 -58 -144Q-66 -186 -32 -192Q0 -238 32 -192Q66 -186 58 -144Q80 -112 46 -92Z', { fill: C.okL, c: C.ink, w: 4 }));
      const n1 = N === 1 ? [on(now, 0.18, 0.3), on(now, 0.42, 0.52), on(now, 0.7, 0.82)] : [1, 1, 1];
      const act = N === 6 ? [[0, 2], [1, 2], [0, 1]].findIndex((_, i) => now >= 0.07 + i * 0.29 && now < 0.34 + i * 0.29) : -1, hot = [0, 1, 2].map(i => N === 2 && (i === 0 && now > 0.1 && now < 0.4 || i === 2 && now > 0.42 && now < 0.74) || act >= 0 && [[0, 2], [1, 2], [0, 1]][act].includes(i) ? 16 : 9);
      // 三角形：大的在後面，小的留在裡面比
      if (N === 5 && out > 0) s += h.g(out, [3, 2].map(j => h.poly([A0, pts(j).C, pts(j).B], { fill: C.priL, c: C.ink, w: 4 })).join(''));
      if (N !== 8) s += h.poly([P.A, P.C, P.B], { fill: C.priL });
      if (N === 3 || N === 4) KS.forEach(j => { if (j < k - 0.01) { const Q = pts(j); s += h.seg(Q.C, Q.B, { w: 11 }) + h.seg(Q.C, Q.B, { c: O, w: 6 }); } });
      const aw = 1 - (N === 7 ? on(now, 0.02, 0.06) : 0), pu = N === 4 ? 22 * Math.sin(Math.PI * on(now, 0.04, 0.16)) : 0, bw = N === 7 ? on(now, 0.22, 0.28) : 0;
      s += h.ang(P.A, P.C, P.B, '', { r: 46 + pu, fill: C.purL, c: R, w: 6, op: aw }) + h.ang(P.B, P.A, P.C, '', { r: 46, fill: C.purL, c: R, w: 6, op: bw });
      s += rods(P, hot, n1) + (N === 4 ? '' : h.right(P.C, P.A, P.B, { s: 26, w: 4 })) + h.math(15, A0[1] + 46, 'A', { size: 38, fill: aw > 0.5 ? R : C.ink }) + pop(P.B[0], P.B[1] - 30, N === 7 ? on(now, 0.2, 0.28) : 0, 'B', 38, R);
      return s + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: '直角三角形的兩股是 5 和 12，斜邊是 13。角 A 的對邊是 5，sin A 是多少？', calc: { f: 'sin', opp: 5, adj: 12, hyp: 13 }, opts: ['[[12/13]]', '[[5/13]]', '[[5/12]]', '[[13/5]]'], ans: 1,
        why: 'sin A＝對邊÷斜邊＝[[5/13]]。[[12/13]] 用到鄰邊，那是 cos A；[[5/12]] 沒有用到斜邊，那是 tan A；[[13/5]] 是上下放反了，斜邊最長，sin 不會比 1 大。' },
      { q: '邊長 3、4、5 的直角三角形，sin A＝[[3/5]]。每一邊都放大 3 倍以後，sin A 變成多少？', calc: { f: 'scale', opp: 3, hyp: 5, k: 3 }, opts: ['[[9/5]]', '[[1/5]]', '[[3/5]]'], ans: 2,
        why: '對邊變 9、斜邊變 15，[[9/15]]＝[[3/5]]，沒有變。[[9/5]] 是只放大對邊，忘了斜邊；[[1/5]] 是只放大斜邊，[[3/15]]＝[[1/5]]。' },
      { q: '斜坡和地面的夾角是 A，sin A＝0.6。沿著斜坡走 50 公尺，會升高幾公尺？', calc: { f: 'slope', opp: 3, adj: 4, hyp: 5, go: 50 }, fields: [{ suf: '公尺', t: 'num' }], ans: [30],
        why: '走的 50 公尺是斜邊，升高的是對邊：50×0.6＝30（公尺）。寫 40 是用到 cos A＝0.8，50×0.8＝40 是水平前進的距離，不是升高。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DE = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
