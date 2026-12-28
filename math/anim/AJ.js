/* anim/AJ.js — 🎬 AJ 柱體表面積：側面攤開是長方形（六下單元三）：三角柱（底面 3、4、5，高 6）攤開 12×6＝72，加 2 個底 → 84；圓柱半徑 3、高 5：18.84×5＝94.2，加 2 個底 → 150.72；沒蓋子 122.46。
   側面是真的沿著底面一圈攤開的：每一段的長度從頭到尾不變，底面和長方形用同一個比例。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：剪刀剪開、翻開底面、側面攤平；底面的邊跟長方形的長同色同長。v.s＝演到第幾步。 */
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
    id: 'AJ', title: '柱體表面積：側面攤開是長方形', icon: '🥫', H: 384, look: 2,
    key: { tri: [TA, TB, TC, TH], round: TA + TB + TC, side: (TA + TB + TC) * TH, base: TA * TB / 2, sa: (TA + TB + TC) * TH + TA * TB, r: R, h: CH, len: c2(2 * R * 3.14), cside: c2(2 * R * 3.14 * CH), cbase: c2(R * R * 3.14), csa: c2(2 * R * 3.14 * CH + 2 * R * R * 3.14), open: c2(2 * R * 3.14 * CH + R * R * 3.14), ut: UT, uc: UC, triLine, cirLine, view, solid },   // test 重算
    v0: { s: 0 },
    steps: [
      { t: '這個三角柱的底面三邊是 3、4、5 公分，高 6 公分。表面有 2 個底面，還有繞一圈的側面。', v: { s: 1 }, ms: 2400, lin: ['s'] },
      { t: '把 2 個底面翻開，側面沿著一條邊剪開、攤平。3 個側面接起來，就是 1 個大長方形！', v: { s: 2 }, ms: 4800, lin: ['s'] },
      { t: '看顏色：大長方形的長，就是繞底面一圈的長，3＋4＋5＝12 公分。寬就是柱子的高，6 公分。', v: { s: 3 }, ms: 3600, lin: ['s'] },
      { t: '側面 12×6＝72。底面 3×4÷2＝6，有 2 個，所以表面積是 72＋6×2＝84 平方公分。', v: { s: 4 }, ms: 3200, lin: ['s'] },
      { t: '換成圓柱，像一個罐頭。底面半徑 3 公分，高 5 公分，側面是彎的，怎麼算？', v: { s: 5 }, ms: 2200, lin: ['s'] },
      { t: '一樣把底面翻開，側面剪開、攤平。彎彎的側面，也變成 1 個長方形！', v: { s: 6 }, ms: 5000, lin: ['s'] },
      { t: '長就是繞底面一圈的圓周長，6×3.14＝18.84 公分。側面是 18.84×5＝94.2 平方公分。', v: { s: 7 }, ms: 3600, lin: ['s'] },
      { t: '小心，長不是直徑 6 公分！用 6×5 只有紅色這一塊，要 3 條直徑再多一點，才夠繞一圈。', v: { s: 8 }, ms: 3600, lin: ['s'] },
      { t: '底面 3×3×3.14＝28.26，有 2 個。表面積是 94.2＋28.26×2＝150.72 平方公分。', v: { s: 9 }, ms: 3200, lin: ['s'] },
      { t: '圓桶沒有蓋子呢？少 1 個底面，只加 1 個底：94.2＋28.26＝122.46 平方公分。', v: { s: 10 }, ms: 2800, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1);   // P(i)＝第 i 步演到哪裡（0～1）
      const out = i => 1 - at(P(i), 0, 0.08), tx = (s, z, fill) => h.text(0, 0, s, { size: z || 38, fill });
      const say = (i, a, j, x, y, s, z, fill) => h.g(j ? out(j) : 1, h.pop(x, y, at(P(i), a, a + 0.12), tx(s, z, fill)));   // 第 i 步演到 a 時彈出來，第 j 步一開始就收掉
      const L0 = h.lerp, solidLine = (p, q, o) => h.line(p[0], p[1], q[0], q[1], o), P5 = P(5), X = 508;
      const p2 = P(2), p3 = P(3), p4 = P(4), p6 = P(6), p7 = P(7), p8 = P(8), p9 = P(9), p10 = P(10);
      const rise = (x, y, p, g) => h.g(1, g, `translate(${x} ${y}) scale(${Math.max(0.01, h.back(p)).toFixed(3)}) translate(${-x} ${-y})`);
      const tall = (x, y1, y2, s) => h.path(`M${x + 10} ${y1}H${x}V${y2}H${x + 10}`, { c: C.ink, w: 3 }) + h.text(x - 8, (y1 + y2) / 2 + 12, s, { size: 32, anchor: 'end' });
      const wide = (x, y1, y2, s) => h.path(`M${x - 10} ${y1}H${x}V${y2}H${x - 10}`, { c: C.ink, w: 3 }) + h.text(x + 20, (y1 + y2) / 2 + 12, s, { size: 36 });
      const scissors = (x, y) => h.g(1, h.path('M-5 -2L7 28M5 -2L-7 28', { c: C.ink, w: 5 }) + h.circ(-10, -14, 9, { fill: C.no, c: C.ink, w: 3 }) + h.circ(10, -14, 9, { fill: C.no, c: C.ink, w: 3 }), `translate(${x.toFixed(1)} ${y.toFixed(1)})`);

      const chip = (t, w, z) => h.rect(-w / 2, -z * 0.92, w, z * 1.24, { fill: C.paper, c: C.ink, w: 3, rx: 10 }) + tx(t, z);
      // 立體 → 攤平：底面沿著前面那條邊翻開（yh＝那條邊的位置），側面照 line(f) 打開。整張圖放在 (cx, cy) 的正中間
      const dep = (V, e) => (e.p[0] + e.q[0]) * V.d[0] + (e.p[1] + e.q[1]) * V.d[1];
      const net = (t, o) => {
        const fi = at(t, 0, 0.45) * 90 * RAD, f = at(t, 0.41, 1), L = o.line(f), z = 0.0001;
        const flap = (p, up) => { const d = o.yh - p[1]; return [p[0], o.yh - d * Math.cos(fi), up ? o.H + d * Math.sin(fi) : -d * Math.sin(fi)]; };
        const top = o.base.map(p => flap(p, 1)), bot = o.base.map(p => flap(p, 0));
        const u = L0(U0, o.u, at(t, 0, 0.45)), V0 = view(0, 0, u, L0(o.az, 0, f)), all = top.concat(bot, L.map(p => [p[0], p[1], 0]), L.map(p => [p[0], p[1], o.H])).map(p => V0.P(...p)), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
        const V = view(o.cx - (Math.min(...xs) + Math.max(...xs)) / 2, o.cy - (Math.min(...ys) + Math.max(...ys)) / 2, u, L0(o.az, 0, f)), Q = V.P, flat = pts => pts.map(p => Q(...p));
        let s = h.poly(flat(bot), { fill: C.blueL, c: C.ink, w: 3 });
        L.slice(1).map((q, i) => ({ p: L[i], q, i })).sort((a, b) => dep(V, a) - dep(V, b)).forEach(({ p, q, i }) => {   // 由遠到近
          const n = [-(q[1] - p[1]), q[0] - p[0]], see = (n[0] * V.d[0] + n[1] * V.d[1]) / Math.hypot(...n), c = o.col(i), a = Q(p[0], p[1], 0), b = Q(q[0], q[1], 0), c0 = Q(q[0], q[1], o.H), d = Q(p[0], p[1], o.H), seen = see > z;
          s += h.poly([a, b, c0, d], { fill: seen ? c[0] : C.paper, c: o.round ? (seen ? c[0] : C.paper) : 'none', w: 1 }) + (o.round ? '' : h.poly([a, b, c0, d], { fill: c[1], op: seen ? 0.32 * (1 - see) : 0.1 }));
          if (o.round && seen) [0.3, 4.3].forEach(k => { s += h.poly([Q(p[0], p[1], k), Q(q[0], q[1], k), Q(q[0], q[1], k + 0.4), Q(p[0], p[1], k + 0.4)], { fill: C.pri, c: C.pri, w: 1 }); });   // 罐頭標籤紙的兩條邊
          s += solidLine(a, b, { w: 3 }) + solidLine(d, c0, { w: 3 });
          if (!o.round || (f > 0 && i === 0)) s += solidLine(a, d, { w: 3 }); if (!o.round || (f > 0 && i === L.length - 2)) s += solidLine(b, c0, { w: 3 });
        });
        s += o.lid ? h.poly(flat(top), { fill: C.blueL, c: C.ink, w: 3 }) : h.poly(flat(top), { c: C.no, w: 3, dash: '8 7' });
        if (t < 0.01) s += solid(h, V, o.base, 0, o.H, { wire: 1, round: o.round });   // 還沒翻開：補上看不到的虛線
        return { s, P: Q, L, bot, top, u, flat };
      };
      // 切割墊：左右鋪滿的淡格線
      let s = ''; for (let i = -32; i <= 55; i++) s += h.line(i * 28 + 12, -20, i * 28 + 12, 400, { c: C.mute, w: 1, op: 0.35 }); for (let j = 0; j < 14; j++) s += h.line(-900, j * 28 + 10, 1540, j * 28 + 10, { c: C.mute, w: 1, op: 0.35 });

      // ── 三角柱：3 綠、4 橘、5 紫 ──
      if (P5 < 0.08) {
        const un = at(p2, 0.24, 0.85), n = net(un, { line: triLine, base: TRI, yh: 0, H: TH, az: -30, u: UT, cx: L0(212, 184, at(un, 0, 0.5)), cy: 192, col: i => [[C.okL, C.ok], [C.priL, C.pri], [C.purL, C.pur]][i], lid: 1 }), Q = n.P; let g = n.s;
        const a0 = Q(0, 0, 0), c0 = Q(0, -TA, 0), up = Q(0, -TA, TH), b1 = Q(TB, 0, TH);
        if (p2 < 0.24) {
          g += h.g(out(2), h.g(at(P(1), 0.35, 0.45), h.text(a0[0] - 14, a0[1] + 28, '3 公分', { size: 32, anchor: 'end' }) + h.text(a0[0] + 18, a0[1] + 28, '4 公分', { size: 32, anchor: 'start' }) + h.text((up[0] + b1[0]) / 2, Math.min(up[1], b1[1]) - 12, '5 公分', { size: 32 })) + h.g(at(P(1), 0.5, 0.6), tall(c0[0] - 14, c0[1], up[1], '6 公分')));
          if (p2 > 0.02) { const e = h.mix(up, c0, E(at(p2, 0.03, 0.22))); g += solidLine(up, e, { c: C.no, w: 5 }) + scissors(e[0], e[1] - 24); }
        }
        if (un === 1) {
          const l = Q(-TA, 0, 0), b = Q(TB, 0, 0), r = Q(TB + TC, 0, 0), rt = Q(TB + TC, 0, TH), c = Q(...n.bot[2]), y = l[1], dim = out(4);
          g += h.g(out(3), h.rect(l[0], rt[1], r[0] - l[0], y - rt[1], { c: C.no, w: 7, rx: 3, op: at(p2, 0.86, 0.9) }));
          // 底面的邊跟長方形的長，同色同長，一條一條對
          [[[a0, c], [a0, l], C.ok, 3], [[a0, b], [a0, b], C.pri, 4], [[b, c], [b, r], C.pur, 5]].forEach(([e1, e2, col, len], i) => {
            const t = at(p3, 0.05 + i * 0.2, 0.2 + i * 0.2), k = E(t); if (t <= 0) return;
            g += solidLine(e1[0], e1[1], { w: 8, c: col }) + (i === 1 ? '' : solidLine(e2[0], h.mix(e2[0], e2[1], k), { w: 8, c: col }));
            g += h.g(dim, h.pop((e2[0][0] + e2[1][0]) / 2, y - 14, at(t, 0.7, 1), tx(len, 36, col)) + (i === 1 ? '' : h.pop(i ? (b[0] + c[0]) / 2 + 24 : a0[0] - 20, (y + c[1]) / 2 + 18, at(t, 0, 0.3), tx(len, 36, col))));
          });
          g += h.g(at(p3, 0.8, 0.9), wide(r[0] + 14, y, rt[1], '6'));
          g += h.g(dim, h.g(at(p3, 0.68, 0.76), h.arrow([(l[0] + r[0]) / 2, y - 66], [l[0] + 4, y - 66]) + h.arrow([(l[0] + r[0]) / 2, y - 66], [r[0] - 4, y - 66])) + h.pop((l[0] + r[0]) / 2, y - 104, at(p3, 0.7, 0.8), chip('長 12', 130, 38)));
          const mid = [(l[0] + r[0]) / 2, (y + rt[1]) / 2 + 18];
          g += h.pop(mid[0], mid[1], at(p4, 0.12, 0.26), chip('72', 110, 50)) + h.pop(a0[0] + 34, y + 42, at(p4, 0.4, 0.5), tx('6', 36, C.blue)) + h.pop(a0[0] + 34, rt[1] - 16, at(p4, 0.48, 0.58), tx('6', 36, C.blue));
        }
        s += h.g(out(5), rise(212, 330, at(P(1), 0, 0.3), g));
        s += say(1, 0.62, 2, X, 130, '2 個底面', 40, C.blue) + say(1, 0.72, 2, X, 186, '＋', 40) + say(1, 0.8, 2, X, 242, '3 個側面', 40);
        s += say(2, 0.86, 3, X, 170, '接成 1 個', 40) + say(2, 0.9, 3, X, 222, '長方形', 46, C.no);
        s += say(3, 0.03, 4, X, 110, '繞一圈', 38);
        [['3', C.ok, -92, 0.12], ['＋', C.ink, -60, 0.32], ['4', C.pri, -28, 0.32], ['＋', C.ink, 4, 0.52], ['5', C.pur, 36, 0.52], ['＝12', C.ink, 90, 0.68]].forEach(([t, c, x, a]) => { s += say(3, a, 4, X + x - 6, 168, t, 36, c); });
        s += say(3, 0.86, 4, X, 262, '寬＝高 6', 38);
        s += say(4, 0.1, 5, X, 84, '12×6＝72', 40) + say(4, 0.4, 5, X, 150, '6×2＝12', 40, C.blue) + say(4, 0.68, 5, X, 240, '72＋12', 40) + say(4, 0.82, 5, X, 296, '＝84', 50) + say(4, 0.88, 5, X, 342, '平方公分', 34);
      }

      // ── 罐頭 ──
      if (P5 > 0) {
        const cu = at(p6, 0.22, 0.88), n = net(cu, { line: cirLine, base: ring(R), yh: R, H: CH, az: 0, u: UC, cx: L0(232, 184, at(cu, 0, 0.5)), cy: 192, col: () => [C.priL, C.pri], lid: p10 === 0, round: 1 }), Q = n.P; let g = '';
        g += n.s;
        if (p6 > 0 && p6 < 0.24) { const a = Q(0, -R, CH), e = h.mix(a, Q(0, -R, 0), E(at(p6, 0.03, 0.2))); g += solidLine(a, e, { c: C.no, w: 5, dash: '10 9' }) + scissors(e[0], e[1] - 20); }   // 剪的是背面那條線，所以畫虛線
        const o = Q(0, 0, CH), bl = Q(-R, 0, 0), tl = Q(-R, 0, CH);
        if (p6 === 0) g += h.g(at(P5, 0.35, 0.45), h.circ(o[0], o[1], 5) + solidLine(o, Q(R, 0, CH), { w: 4 }) + h.text(o[0], o[1] - R * n.u * 0.35 - 14, '半徑 3 公分', { size: 34 })) + h.g(at(P5, 0.5, 0.6), tall(bl[0] - 14, bl[1], tl[1], '5 公分'));
        if (cu === 1) {
          const l = Q(-Math.PI * R, R, 0), r = Q(Math.PI * R, R, 0), t = Q(0, R, CH), W = r[0] - l[0], D = 2 * R * n.u, cc = [t[0], n.flat(n.bot).reduce((q, p) => q + p[1], 0) / N], ct = [t[0], n.flat(n.top).reduce((q, p) => q + p[1], 0) / N], mid = (l[1] + t[1]) / 2 + 13;
          g += h.g(at(p6, 0.9, 1), wide(r[0] + 14, l[1], t[1], '5'));
          // 底面滾一圈有多長，長方形的長就有多長
          const k = E(at(p7, 0.05, 0.45)); if (k > 0) { const m = Math.round(k * N), ar = Array.from({ length: m + 1 }, (_, i) => { const a = (i / N * 2 - 0.5) * Math.PI; return `${(cc[0] + D / 2 * Math.cos(a)).toFixed(1)} ${(cc[1] + D / 2 * Math.sin(a)).toFixed(1)}`; }); g += h.path('M' + ar.join('L'), { c: C.pur, w: 7 }) + h.line(l[0], l[1], l[0] + W * k, l[1], { c: C.pur, w: 7 }); }
          if (p8 === 0) g += h.circ(cc[0], cc[1], 5) + h.line(cc[0], cc[1], cc[0] + D / 2, cc[1], { w: 4 }) + h.text(cc[0], cc[1] - 12, '3', { size: 34 });
          g += h.g(out(8), h.pop(t[0], mid, at(p7, 0.45, 0.57), tx('長 18.84', 40)));
          if (p8 > 0 && p9 < 0.08) {   // 直徑一條一條搬上去排：3 條還差一點點
            let d = h.rect(l[0], t[1], D, l[1] - t[1], { fill: C.noL, c: C.no, w: 4, op: at(p8, 0.3, 0.38) }) + h.line(cc[0] - D / 2, cc[1], cc[0] + D / 2, cc[1], { c: C.no, w: 6 }) + h.text(cc[0], cc[1] - 12, '6', { size: 36 });
            for (let i = 0; i < 3; i++) { const e = at(p8, 0.08 + i * 0.22, 0.28 + i * 0.22), k2 = E(e), x = L0(cc[0] - D / 2, l[0] + i * D, k2) + 4, y = L0(cc[1], l[1] - 22, k2); if (e > 0) d += h.line(x, y, x + D - 8, y, { c: C.no, w: 6 }) + h.pop(l[0] + (i + 0.5) * D, l[1] - 38, at(e, 0.9, 1), tx('6', 36, C.no)); }
            g += h.g(out(9), d + h.rect(l[0] + 3 * D, t[1], W - 3 * D, l[1] - t[1], { fill: C.pur, op: at(p8, 0.74, 0.84) }));
          }
          g += h.pop(t[0], mid + 2, at(p9, 0.08, 0.2), tx('94.2', 46)) + h.pop(cc[0], cc[1] + 12, at(p9, 0.28, 0.4), tx('28.26', 34, C.blue)) + (p10 === 0 ? h.pop(ct[0], ct[1] + 12, at(p9, 0.4, 0.52), tx('28.26', 34, C.blue)) : '');
          if (p10 > 0 && p10 < 0.6) g += h.g(1, h.circ(0, 0, D / 2, { fill: C.blueL, c: C.ink, w: 3 }) + h.text(0, 12, p10 < 0.12 ? '28.26' : '', { size: 34, fill: C.blue }), `translate(${(ct[0] + 60 * at(p10, 0, 0.6)).toFixed(1)} ${(ct[1] - 190 * Math.pow(at(p10, 0, 0.6), 2)).toFixed(1)}) rotate(${(50 * at(p10, 0, 0.6)).toFixed(1)})`);   // 蓋子飛走
        }
        s += rise(222, 330, at(P5, 0.05, 0.32), g);
        s += say(5, 0.62, 6, X, 160, '側面是彎的', 40) + say(5, 0.8, 6, X, 226, '怎麼算？', 46, C.pri) + say(6, 0.88, 7, X, 190, '長方形！', 48, C.pri);
        s += say(7, 0.1, 8, X, 92, '繞一圈', 38, C.pur) + say(7, 0.47, 8, X, 142, '6×3.14＝18.84', 32) + say(7, 0.68, 8, X, 238, '側面', 38, C.pri) + say(7, 0.76, 8, X, 288, '18.84×5＝94.2', 32);
        s += say(8, 0.3, 9, X, 130, '只用 6×5 ✗', 38, C.no) + say(8, 0.8, 9, X, 220, '3 條多一點', 38) + say(8, 0.88, 9, X, 268, '才是一圈', 38, C.pur);
        s += say(9, 0.1, 0, X, 110, '94.2', 40) + say(9, 0.45, 10, X, 166, '＋28.26×2', 40, C.blue) + say(9, 0.7, 10, X, 250, '＝150.72', 46);
        s += say(9, 0.78, 10, X, 300, '平方公分', 34) + say(10, 0.68, 0, X, 300, '平方公分', 34) + say(10, 0.3, 0, X, 166, '＋28.26', 40, C.blue) + say(10, 0.6, 0, X, 250, '＝122.46', 46);
      }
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
