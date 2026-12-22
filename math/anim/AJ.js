/* anim/AJ.js — 🎬 AJ 柱體表面積：側面攤開是長方形（六下單元三）：三角柱（底面 3、4、5，高 6）攤開 12×6＝72，加 2 個底 → 84；圓柱半徑 3、高 5：18.84×5＝94.2，加 2 個底 → 150.72；沒蓋子 122.46。
   側面是真的沿著底面一圈攤開的：每一段的長度從頭到尾不變，底面和長方形用同一個比例。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TA = 3, TB = 4, TC = 5, TH = 6, R = 3, CH = 5, U0 = 36, UT = 28, UC = 18;   // U0＝立體時 1 公分；UT、UC＝三角柱、圓柱攤平時 1 公分
  const c2 = x => Math.round(x * 100) / 100, RAD = Math.PI / 180, TRI = [[0, 0], [TB, 0], [0, -TA]], N = 72, ring = r => Array.from({ length: N }, (_, i) => [r * Math.cos(i * 2 * Math.PI / N), r * Math.sin(i * 2 * Math.PI / N)]);

  // 柱體的立體畫法（AI、AJ 用同一份）：底面 base＝[[x, y]…]（y 往我們這邊），從 z0 高到 z1。寬和高都照比例，前後的深度乘 0.35；看不到的邊用虛線
  const view = (ox, oy, u, az) => { const a = az * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return { P: (x, y, z) => [ox + (x * c - y * s) * u, oy + ((x * s + y * c) * 0.35 - z) * u], d: [s, c] }; };
  const solid = (h, V, base, z0, z1, o = {}) => {
    const n = base.length, C = h.C, col = o.col || [C.blueL, C.blue], w = o.w || 2.5, ink = o.ink || C.ink, nx = i => base[(i + 1) % n], at = (p, z) => V.P(p[0], p[1], z), pt = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    const sg = Math.sign(base.reduce((t, p, i) => t + p[0] * nx(i)[1] - nx(i)[0] * p[1], 0));
    const see = base.map((p, i) => { const q = nx(i); return ((q[1] - p[1]) * V.d[0] - (q[0] - p[0]) * V.d[1]) * sg / Math.hypot(q[0] - p[0], q[1] - p[1]); }), vis = i => see[(i + n) % n] > 1e-6;
    // 沿著底面一圈，把連在一起的邊接成一條線：on＝看得到的、看不到的
    const run = (on, z) => { let d = ''; for (let i = 0; i < n; i++) if (vis(i) === on && vis(i - 1) !== on) { d += 'M' + pt(at(base[i], z)); for (let j = i; vis(j) === on && j < i + n; j++) d += 'L' + pt(at(nx(j % n), z)); } return d; };
    let s = '';
    if (!o.wire) {
      if (o.round) { const m = base.filter((p, i) => vis(i) || vis(i - 1)).sort((p, q) => at(p, 0)[0] - at(q, 0)[0]); s += h.poly(m.map(p => at(p, z0)).concat(m.reverse().map(p => at(p, z1))), { fill: col[0] }); }
      else base.forEach((p, i) => { if (!vis(i)) return; const q = nx(i), f = [at(p, z0), at(q, z0), at(q, z1), at(p, z1)]; s += h.poly(f, { fill: col[0] }) + h.poly(f, { fill: col[1], op: 0.32 * (1 - see[i]) + 0.04 }); });
      s += h.poly(base.map(p => at(p, z1)), { fill: o.top || col[0] });
    }
    if (!o.nohide) { s += h.path(run(false, z0), { c: ink, w: w * 0.7, dash: '6 5' }); base.forEach((p, i) => { if (!vis(i) && !vis(i - 1)) { const a = at(p, z0), b = at(p, z1); if (!o.round) s += h.line(a[0], a[1], b[0], b[1], { c: ink, w: w * 0.7, dash: '6 5' }); } }); }
    (o.marks || []).forEach(z => { s += h.path(run(true, z), { c: col[1], w: 1.6 }); });
    base.forEach((p, i) => { if (o.round ? vis(i) !== vis(i - 1) : vis(i) || vis(i - 1)) { const a = at(p, z0), b = at(p, z1); s += h.line(a[0], a[1], b[0], b[1], { c: ink, w }); } });
    return s + h.path(run(true, z0), { c: ink, w }) + h.poly(base.map(p => at(p, z1)), { c: ink, w });
  };

  // 側面繞底面一圈的那條線：f＝0 包著底面，f＝1 攤成一直線（每一段的長不變）
  const triLine = f => { const a = -90 - 90 * f, b = -Math.atan2(TA, -TB) / RAD * (1 - f); return [[TA * Math.cos(a * RAD), TA * Math.sin(a * RAD)], [0, 0], [TB, 0], [TB + TC * Math.cos(b * RAD), TC * Math.sin(b * RAD)]]; };
  const cirLine = f => Array.from({ length: N + 1 }, (_, i) => { const s = (i / N * 2 - 1) * Math.PI * R, k = (1 - f) / R; return k < 1e-4 ? [s, R] : [Math.sin(k * s) / k, R - (1 - Math.cos(k * s)) / k]; });

  const S = {
    id: 'AJ', title: '柱體表面積：側面攤開是長方形', icon: '🥫', H: 404,
    key: { tri: [TA, TB, TC, TH], round: TA + TB + TC, side: (TA + TB + TC) * TH, base: TA * TB / 2, sa: (TA + TB + TC) * TH + TA * TB, r: R, h: CH, len: c2(2 * R * 3.14), cside: c2(2 * R * 3.14 * CH), cbase: c2(R * R * 3.14), csa: c2(2 * R * 3.14 * CH + 2 * R * R * 3.14), open: c2(2 * R * 3.14 * CH + R * R * 3.14), ut: UT, uc: UC, triLine, cirLine, view, solid },   // test 重算
    // A＝三角柱、B＝圓柱；un、cu＝攤開多少（0 立體、1 攤平）；eg、rim＝底面一圈塗上顏色；dia＝把長當成直徑；lid＝蓋子
    v0: { in: 0, A: 1, un: 0, q1: 0, q2: 0, eg: 0, q3: 0, q4: 0, B: 0, cu: 0, p1: 0, p2: 0, rim: 0, len: 0, p3: 0, dia: 0, p4: 0, p5: 0, lid: 1, p6: 0 },
    steps: [
      { t: '這個三角柱的底面三邊是 3、4、5 公分，高 6 公分。表面有 2 個底面，還有繞一圈的側面。', v: { in: 1, q1: 1 } },
      { t: '把 2 個底面翻開，側面沿著一條邊剪開、攤平。3 個側面接起來，就是 1 個大長方形！', v: { un: 1, q1: 0, q2: 1 }, ms: 4200 },
      { t: '看顏色：大長方形的長，就是繞底面一圈的長，3＋4＋5＝12 公分。寬就是柱子的高，6 公分。', v: { q2: 0, eg: 1, q3: 1 }, ms: 1400 },
      { t: '側面 12×6＝72。底面 3×4÷2＝6，有 2 個，所以表面積是 72＋6×2＝84 平方公分。', v: { q3: 0, q4: 1 } },
      { t: '換成圓柱，像一個罐頭。底面半徑 3 公分，高 5 公分，側面是彎的，怎麼算？', v: { A: 0, q4: 0, B: 1, p1: 1 }, ms: 1400 },
      { t: '一樣把底面翻開，側面剪開、攤平。彎彎的側面，也變成 1 個長方形！', v: { cu: 1, rim: 1, p1: 0, p2: 1 }, ms: 4600 },
      { t: '長就是繞底面一圈的圓周長，6×3.14＝18.84 公分。側面是 18.84×5＝94.2 平方公分。', v: { len: 1, p2: 0, p3: 1 }, ms: 1400 },
      { t: '小心，長不是直徑 6 公分！用 6×5 只有紅色這一塊，要 3 條直徑再多一點，才夠繞一圈。', v: { len: 0, dia: 1, p3: 0, p4: 1 }, ms: 1800 },
      { t: '底面 3×3×3.14＝28.26，有 2 個。表面積是 94.2＋28.26×2＝150.72 平方公分。', v: { len: 1, dia: 0, p4: 0, p5: 1 } },
      { t: '圓桶沒有蓋子呢？少 1 個底面，只加 1 個底：94.2＋28.26＝122.46 平方公分。', v: { lid: 0, p5: 0, p6: 1 }, ms: 1600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), lerp = h.lerp;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const OR = [C.priL, C.pri], BL = [C.blueL, C.blue], RD = [C.noL, C.no], GR = [C.okL, C.ok], PU = [C.purL, C.pur];
      const X = 534, box = (y, s, c, size) => h.rect(X - 101, y, 202, 50, { fill: c[0], c: c[1], rx: 10 }) + T(X, y + 35, s, size || 26);
      const tall = (x, y1, y2, s) => h.path(`M${x + 9} ${y1}H${x}V${y2}H${x + 9}`, { c: C.ink, w: 2.5 }) + T(x - 38, (y1 + y2) / 2 - 6, '高', 24) + T(x - 38, (y1 + y2) / 2 + 24, s, 24);
      const arrow = (x1, x2, y) => h.path(`M${x1 + 11} ${y - 7}L${x1 + 2} ${y}L${x1 + 11} ${y + 7}M${x1 + 2} ${y}H${x2 - 2}M${x2 - 11} ${y - 7}L${x2 - 2} ${y}L${x2 - 11} ${y + 7}`, { c: C.ink, w: 2.5 });
      const ln = (p, q, o) => h.line(p[0], p[1], q[0], q[1], o);

      // 立體 → 攤平：底面沿著前面那條邊翻開（yh＝那條邊的位置），側面照 line(f) 打開。回傳 { s 圖, P 座標 }，整張圖放在 (cx, cy) 的正中間
      const net = (t, o) => {
        const fi = c1(t * 2.2) * 90 * RAD, f = c1(t * 1.7 - 0.7), L = o.line(f), z = 0.0001;
        const flap = (p, up) => { const d = o.yh - p[1]; return [p[0], o.yh - d * Math.cos(fi), up ? o.H + d * Math.sin(fi) : -d * Math.sin(fi)]; };
        const top = o.base.map(p => flap(p, 1)), bot = o.base.map(p => flap(p, 0));
        const u = lerp(U0, o.u, c1(t * 2.2)), V0 = view(0, 0, u, lerp(o.az, 0, f)), all = top.concat(bot, L.map(p => [p[0], p[1], 0]), L.map(p => [p[0], p[1], o.H])).map(p => V0.P(...p)), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
        const V = view(o.cx - (Math.min(...xs) + Math.max(...xs)) / 2, o.cy - (Math.min(...ys) + Math.max(...ys)) / 2, u, lerp(o.az, 0, f)), P = V.P, flat = pts => pts.map(p => P(...p));
        let s = h.poly(flat(bot), { fill: C.blueL, c: C.ink, w: 2.5 });
        L.slice(1).map((q, i) => ({ p: L[i], q, i })).sort((a, b) => dep(V, a) - dep(V, b)).forEach(({ p, q, i }) => {   // 由遠到近
          const n = [-(q[1] - p[1]), q[0] - p[0]], see = (n[0] * V.d[0] + n[1] * V.d[1]) / Math.hypot(...n), c = o.col(i), a = P(p[0], p[1], 0), b = P(q[0], q[1], 0), c0 = P(q[0], q[1], o.H), d = P(p[0], p[1], o.H), out = see > z;
          s += h.poly([a, b, c0, d], { fill: out ? c[0] : C.paper, c: o.round ? (out ? c[0] : C.paper) : 'none', w: 1 }) + (o.round ? '' : h.poly([a, b, c0, d], { fill: c[1], op: out ? 0.32 * (1 - see) : 0.1 }));
          s += ln(a, b, { w: 2.5 }) + ln(d, c0, { w: 2.5 });
          if (!o.round || i === 0) s += ln(a, d, { w: 2.5 }); if (!o.round || i === L.length - 2) s += ln(b, c0, { w: 2.5 });
        });
        s += h.g(o.lid, h.poly(flat(top), { fill: C.blueL, c: C.ink, w: 2.5 })) + h.g(1 - o.lid, h.poly(flat(top), { c: C.no, w: 2.5, dash: '7 6' }));
        if (t < 0.01) s += solid(h, V, o.base, 0, o.H, { wire: 1, round: o.round });   // 還沒翻開：補上看不到的虛線
        return { s, P, L, bot, top, u };
      };
      const dep = (V, e) => (e.p[0] + e.q[0]) * V.d[0] + (e.p[1] + e.q[1]) * V.d[1];
      let s = '';

      // ── 三角柱：3 綠、4 橘、5 紫 ──
      const a = late(v.A) * v.in, CS = [GR, OR, PU];
      if (a > 0.01) {
        const n = net(v.un, { line: triLine, base: TRI, yh: 0, H: TH, az: -30, u: UT, cx: lerp(210, 186, c1(v.un * 2)), cy: 204, col: i => CS[i], lid: 1 }), P = n.P; let g = n.s;
        const solidT = c1(1 - v.un * 40), A = P(0, 0, 0), Cc = P(0, -TA, 0), up = P(0, -TA, TH), B1 = P(TB, 0, TH);
        g += h.g(solidT, T(A[0] - 14, A[1] + 26, '3 公分', 24, { anchor: 'end' }) + T(A[0] + 20, A[1] + 26, '4 公分', 24, { anchor: 'start' }) + T((up[0] + B1[0]) / 2, Math.min(up[1], B1[1]) - 10, '5 公分', 24) + tall(Cc[0] - 14, Cc[1], up[1], '6 公分'));
        const l = P(-TA, 0, 0), r = P(TB + TC, 0, 0), rt = P(TB + TC, 0, TH), fl = c1(v.un * 12 - 11);
        g += h.g(fl, T(r[0] + 38, (r[1] + rt[1]) / 2 - 6, '高', 24) + T(r[0] + 38, (r[1] + rt[1]) / 2 + 24, '6 公分', 24));
        if (v.eg > 0.01) {   // 底面一圈的三條邊，和長方形的長，塗同樣的顏色
          const c = P(...n.bot[2]), b = P(TB, 0, 0), a0 = P(0, 0, 0), k = { w: 8 };
          g += h.g(v.eg, ln(l, a0, { ...k, c: C.ok }) + ln(a0, c, { ...k, c: C.ok }) + ln(c, b, { ...k, c: C.pur }) + ln(b, r, { ...k, c: C.pur }) + ln(a0, b, { ...k, c: C.pri }) +
            T((l[0] + a0[0]) / 2, l[1] - 14, '3 公分', 24) + T((a0[0] + b[0]) / 2, l[1] - 14, '4 公分', 24) + T((b[0] + r[0]) / 2, l[1] - 14, '5 公分', 24) +
            T(a0[0] - 12, (a0[1] + c[1]) / 2 + 12, '3 公分', 24, { anchor: 'end' }) + T((b[0] + c[0]) / 2 + 16, (b[1] + c[1]) / 2 + 24, '5 公分', 24, { anchor: 'start' }) +
            arrow(l[0], r[0], l[1] - 92) + T((b[0] + r[0]) / 2, l[1] - 104, '長 12 公分', 24));
        }
        s += h.g(a, g);
      }
      s += h.g(late(v.q1), T(X, 92, '2 個底面', 28, { fill: C.blue }) + T(X, 134, '（藍色）', 24) + T(X, 200, '3 個側面', 28) + T(X, 240, '有 1 個在後面', 24) + T(X, 310, '表面積＝？', 32));
      s += h.g(late(v.q2), T(X, 150, '3 個側面', 28) + T(X, 192, '接成 1 個', 28) + T(X, 234, '大長方形', 28));
      s += h.g(late(v.q3), T(X, 76, '繞底面一圈', 26) + box(94, '3＋4＋5＝12', OR, 28) + T(X, 176, '就是長方形的長', 26) + T(X, 262, '柱子的高 6', 26) + T(X, 298, '就是長方形的寬', 26));
      s += h.g(late(v.q4), T(X, 50, '側面', 26) + box(64, '12×6＝72', OR, 28) + T(X, 152, '2 個底面', 26) + box(166, '6×2＝12', BL, 28) + T(X, 254, '全部加起來', 26) + box(268, '72＋12＝84', GR, 30) + T(X, 350, '平方公分', 26));

      // ── 圓柱 ──
      const b = late(v.B);
      if (b > 0.01) {
        const n = net(v.cu, { line: cirLine, base: ring(R), yh: R, H: CH, az: 0, u: UC, cx: lerp(222, 186, c1(v.cu * 2)), cy: 204, col: () => OR, lid: v.lid, round: 1 }), P = n.P; let g = n.s;
        const st = c1(1 - v.cu * 40), o = P(0, 0, CH), e = P(R, 0, CH), bl = P(-R, 0, 0), tl = P(-R, 0, CH);
        if (v.rim > 0.01) g += h.g(v.rim, h.path('M' + n.L.map(p => P(p[0], p[1], 0)).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), { c: C.pur, w: 7, op: c1(v.cu * 3 - 1) }) + h.poly(n.bot.map(p => P(...p)), { c: C.pur, w: 7 }));
        g += h.g(st, h.circ(o[0], o[1], 4.5) + ln(o, e, { w: 3 }) + T(o[0], o[1] - R * n.u * 0.35 - 12, '半徑 3 公分', 24) + tall(bl[0] - 14, bl[1], tl[1], '5 公分'));
        const l = P(-Math.PI * R, R, 0), r = P(Math.PI * R, R, 0), t = P(0, R, CH), fl = c1(v.cu * 12 - 11), W = r[0] - l[0], D = 2 * R * n.u;
        g += h.g(fl, T(r[0] + 38, (l[1] + t[1]) / 2 - 6, '高', 24) + T(r[0] + 38, (l[1] + t[1]) / 2 + 24, '5 公分', 24));
        const cb = P(...n.bot[0]), cc = [P(0, R, 0)[0], cb[1]];   // 下面那個圓的圓心
        g += h.g(late(v.len), T(l[0] + W / 2, t[1] + 34, '長 18.84 公分', 26) + arrow(l[0] + 3, r[0] - 3, t[1] + 50));
        g += h.g(fl * c1(1 - v.dia * 2), h.circ(cc[0], cc[1], 4) + h.line(cc[0], cc[1], cc[0] + D / 2, cc[1], { w: 2.5 }) + T(cc[0], cc[1] - 12, '半徑 3', 22));
        if (v.dia > 0.01) {   // 直徑一條一條排在長方形的長上面：3 條還差一點點
          let d = h.rect(l[0], t[1], D, l[1] - t[1], { fill: C.noL, c: C.no, w: 4 }) + h.line(cc[0] - D / 2, cc[1], cc[0] + D / 2, cc[1], { c: C.no, w: 6 }) + T(cc[0], cc[1] - 12, '直徑 6', 24);
          for (let i = 0; i < 3; i++) d += h.g(c1(v.dia * 4 - 1 - i), h.line(l[0] + i * D + 4, l[1] - 18, l[0] + (i + 1) * D - 4, l[1] - 18, { c: C.no, w: 6 }) + h.line(l[0] + (i + 1) * D, l[1] - 30, l[0] + (i + 1) * D, l[1] - 6, { c: C.no, w: 3 }) + T(l[0] + (i + 0.5) * D, l[1] - 34, '直徑 6', 24));
          g += h.g(late(v.dia), d);
        }
        s += h.g(b, g);
      }
      s += h.g(late(v.p1), T(X, 110, '2 個底面是圓', 26, { fill: C.blue }) + T(X, 176, '側面是彎的', 26) + T(X, 262, '表面積＝？', 32));
      s += h.g(late(v.p2), T(X, 130, '紫色的邊', 26, { fill: C.pur }) + T(X, 168, '本來繞底面一圈', 26) + T(X, 234, '攤平以後', 26) + T(X, 272, '是長方形的長', 26));
      s += h.g(late(v.p3), T(X, 76, '長＝圓周長', 26, { fill: C.pur }) + box(92, '6×3.14＝18.84', PU, 24) + T(X, 200, '側面的面積', 26) + box(216, '18.84×5＝94.2', OR, 24) + T(X, 300, '平方公分', 24));
      s += h.g(late(v.p4), box(90, '✗ 6×5＝30', RD, 28) + T(X, 176, '直徑是從這邊', 24) + T(X, 208, '到對面，不是一圈', 24) + T(X, 272, '一圈＝3.14 條直徑', 23) + box(290, '✓ 18.84×5', GR, 28));
      s += h.g(late(v.p5), T(X, 46, '側面 94.2', 26) + T(X, 104, '1 個底面 28.26', 25) + T(X, 146, '2 個底面', 25) + box(160, '28.26×2＝56.52', BL, 23) + T(X, 254, '全部加起來', 24) + box(268, '150.72', GR, 32) + T(X, 350, '平方公分', 24));
      s += h.g(late(v.p6), T(X, 60, '側面 94.2', 26) + T(X, 100, '1 個底面 28.26', 26) + box(122, '122.46', GR, 32) + T(X, 204, '平方公分', 24) + box(258, '✗ 150.72', RD, 28) + T(X, 342, '蓋子也算進去了', 25));
      return s;
    },
    prac: [
      { q: '一個沒有蓋子的圓柱形鐵桶，底面半徑 4 公分、高 10 公分。做這個鐵桶要多少鐵皮？（圓周率用 3.14）', calc: { f: 'open', r: 4, h: 10 }, opts: ['351.68 平方公分', '130.24 平方公分', '301.44 平方公分', '251.2 平方公分'], ans: 2,
        why: '側面 8×3.14×10＝251.2，底面 4×4×3.14＝50.24，沒有蓋子只加 1 個底：301.44（平方公分）。351.68 是加了 2 個底；130.24 是把側面的長用成直徑 8；251.2 是忘了加底面。' },
      { q: '一個三角柱的底面是直角三角形，三邊是 6、8、10 公分（直角在 6 和 8 中間），三角柱的高是 5 公分。表面積是幾平方公分？', calc: { f: 'tri', s: [6, 8, 10], h: 5 }, fields: [{ suf: '平方公分' }], ans: [168],
        why: '側面 (6＋8＋10)×5＝120，底面 6×8÷2＝24，2 個是 48，120＋48＝168（平方公分）。寫 144 是只加了 1 個底面；寫 216 是底面忘了÷2；寫 120 是只算了側面。' },
      { q: '一個圓柱的底面半徑 5 公分、高 4 公分。把側面剪開攤平成長方形，高是長方形的寬，長方形的長是幾公分？（圓周率用 3.14）', calc: { f: 'len', r: 5 }, opts: ['10 公分', '31.4 公分', '15.7 公分', '78.5 公分'], ans: 1,
        why: '長就是底面的圓周長：直徑 10×3.14＝31.4（公分）。10 公分是直徑，繞不了一圈；15.7 公分是用半徑×3.14，忘了乘 2；78.5 是圓面積，不是長度。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AJ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
