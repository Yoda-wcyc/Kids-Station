/* anim/AI.js — 🎬 AI 柱體體積：底面積×高（六下單元三）：底面一層一層往上疊。三角柱 6×8＝48，是長方體 96 的一半；圓柱半徑 3、高 10 → 282.6；半徑 5 的圓柱挖掉它 → 502.4。
   圓柱半徑不用 2：半徑 2 的圓周長和圓面積數字都是 12.56，看不出「用到圓周長」錯在哪。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：左邊立體一層一層疊，右邊是同一個底面轉正來看。v.s＝演到第幾步。 */
(function (G) {
  'use strict';
  const TA = 3, TB = 4, TH = 8, R = 3, R2 = 5, CH = 10;   // 直角三角形底面 3、4，柱高 8；圓柱半徑 3（洞）、5（外面），高 10
  const c2 = x => Math.round(x * 100) / 100, TRI = [[0, 0], [TB, 0], [0, -TA]], ring = r => Array.from({ length: 72 }, (_, i) => [r * Math.cos(i * Math.PI / 36), r * Math.sin(i * Math.PI / 36)]);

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

  const S = {
    id: 'AI', title: '柱體體積：底面積×高', icon: '🧱', H: 384, look: 2,
    key: { tri: [TA, TB, TH], area: TA * TB / 2, vol: TA * TB / 2 * TH, box: TA * TB * TH, r: R, r2: R2, h: CH, circle: c2(R * R * 3.14), round: c2(R * 2 * 3.14), cyl: c2(R * R * 3.14 * CH), big: c2(R2 * R2 * 3.14 * CH), left: c2((R2 * R2 - R * R) * 3.14 * CH), view, solid },   // test 重算
    v0: { s: 0, n: 0, m: 0 },
    steps: [
      { t: '這是三角柱，上、下兩個底面是一樣的直角三角形。高 8 公分，體積是多少？', v: { s: 1 }, ms: 2200, lin: ['s'] },
      { t: '先看底面：3×4÷2＝6 平方公分。在底面上鋪一層，高 1 公分，就是 6 立方公分。', v: { s: 2, n: 1 }, ms: 2800, lin: ['s', 'n'] },
      { t: '一層一層往上疊。高 8 公分就疊 8 層，6×8＝48 立方公分。', v: { s: 3, n: 8.7 }, ms: 4600, lin: ['s', 'n'] },
      { t: '小心！底面忘了÷2，寫成 3×4×8＝96，就變成整個長方體的體積了。', v: { s: 4 }, ms: 2400, lin: ['s'] },
      { t: '把長方體分開，剛好是 2 個一樣的三角柱。所以三角柱是 96 的一半，48 立方公分。', v: { s: 5 }, ms: 3400, lin: ['s'] },
      { t: '換成圓柱，底面是圓。半徑 3 公分，底面積 3×3×3.14＝28.26 平方公分。', v: { s: 6 }, ms: 2600, lin: ['s'] },
      { t: '一樣一層一層往上疊。高 10 公分就疊 10 層，28.26×10＝282.6 立方公分。', v: { s: 7, m: 10.8 }, ms: 5000, lin: ['s', 'm'] },
      { t: '小心，別用成圓周長！6×3.14＝18.84 是繞一圈的長度，不是底面的大小。', v: { s: 8 }, ms: 3000, lin: ['s'] },
      { t: '再來一個大圓柱，半徑 5 公分，高也是 10 公分。體積是 5×5×3.14×10＝785 立方公分。', v: { s: 9 }, ms: 2600, lin: ['s'] },
      { t: '中間挖掉剛才的圓柱：785－282.6＝502.4 立方公分。每種柱體都是底面積×高。', v: { s: 10 }, ms: 3400, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1);   // P(i)＝第 i 步演到哪裡（0～1）
      const out = i => 1 - at(P(i), 0, 0.08), tx = (s, z, fill) => h.text(0, 0, s, { size: z || 38, fill });
      const say = (i, a, j, x, y, s, z, fill) => h.g(j ? out(j) : 1, h.pop(x, y, at(P(i), a, a + 0.12), tx(s, z, fill)));   // 第 i 步演到 a 時彈出來，第 j 步一開始就收掉
      const L = h.lerp, HZ = 282, poly = (V, base, z) => base.map(p => V.P(p[0], p[1], z));
      const p1 = P(1), p2 = P(2), p4 = P(4), p5 = P(5), p6 = P(6), p8 = P(8), p9 = P(9), p10 = P(10), OR = [C.priL, C.pri];
      const rise = (x, y, p, g) => h.g(1, g, `translate(${x} ${y}) scale(${Math.max(0.01, h.back(p)).toFixed(3)}) translate(${-x} ${-y})`);   // 從底下彈出來
      const tall = (x, y1, y2, s, p) => h.g(p, h.path(`M${x + 10} ${y1}H${x}V${y2}H${x + 10}`, { c: C.ink, w: 3 }) + h.text(x - 8, (y1 + y2) / 2 + 12, s, { size: 32, anchor: 'end' }));
      // 已經疊好 k 層（最上面一層橘色），下一層正在落下來
      const stack = (V, base, n, H, round) => {
        const k = Math.min(H, Math.floor(n + 1e-6)), t = n - k; let g = '';
        if (k > 1) g += solid(h, V, base, 0, k - 1, { round, marks: Array.from({ length: k - 2 }, (_, i) => i + 1) });
        if (k > 0) g += solid(h, V, base, k - 1, k, { round, col: OR, nohide: k > 1 });
        if (t > 0.01 && k < H) g += h.g(at(t, 0, 0.2), solid(h, V, base, k + 1.6 * (1 - E(at(t, 0, 0.8))), k + 1 + 1.6 * (1 - E(at(t, 0, 0.8))), { round, col: OR, nohide: 1 }));
        return g;
      };
      let s = h.band(HZ, C.okL) + h.line(-900, HZ, 1540, HZ, { w: 4 });

      // ── 三角柱（左）＋攤平看的底面（右）──
      if (p6 < 0.08) {
        const u = 30, ox = 170 - 45 * E(at(p5, 0, 0.35)), oy = 336, V = view(ox, oy, u, -30), whole = p2 < 0.04 || p4 > 0; let g = '';
        if (p4 > 0) {   // 另外一半：滑過來拼成長方體；第 5 步拉開，轉半圈就跟藍色的一模一樣
          const mv = 110 * (1 - E(at(p4, 0, 0.5))) + 172 * E(at(p5, 0, 0.35)), ro = E(at(p5, 0.38, 0.75)) * Math.PI, co = Math.cos(ro), si = Math.sin(ro), mx = TB / 2, my = -TA / 2;
          const b2 = [[TB, 0], [TB, -TA], [0, -TA]].map(([x, y]) => [mx + (x - mx) * co - (y - my) * si, my + (x - mx) * si + (y - my) * co]);
          g += h.g(at(p4, 0, 0.08), solid(h, view(ox + mv, oy, u, -30), b2, 0, TH, { col: [C.noL, C.no] }));
        }
        g += whole ? solid(h, V, TRI, 0, TH, { top: C.priL }) : solid(h, V, TRI, 0, TH, { wire: 1, ink: C.mute, w: 2 }) + stack(V, TRI, v.n, TH);
        if (p4 > 0.5 && p5 === 0) g += solid(h, V, [[0, 0], [TB, 0], [TB, -TA], [0, -TA]], 0, TH, { wire: 1 });
        if (p2 === 0) g += h.poly(poly(V, TRI, TH * E(at(p1, 0.45, 0.8))), { fill: C.priL, c: C.pri, w: 5, op: at(p1, 0.35, 0.42) });   // 下底面往上移，跟上底面疊在一起
        g += h.g(out(5), tall(ox - 58, oy - 27, oy - 27 - TH * u, '8 公分', at(p1, 0.3, 0.4)));
        g += h.pop(ox + 52, 220, at(p5, 0.78, 0.88), tx('48', 40)) + h.pop(ox + 224, 220, at(p5, 0.86, 0.96), tx('48', 40));
        // 底面搬到右邊、轉正
        const q = 36, F = [[400, 148], [400 + TB * q, 148], [400, 148 - TA * q]], m = E(at(p2, 0.3, 0.62)), D = 86 * (1 - E(at(p4, 0, 0.5)));
        if (m > 0) g += h.g(out(5), (p4 > 0 ? h.poly([F[1], [F[1][0], F[2][1]], F[2]].map(p => [p[0] + D, p[1]]), { fill: C.noL, c: C.no, w: 4, op: at(p4, 0, 0.08) }) : '') + h.poly(poly(V, TRI, 1).map((p, i) => h.mix(p, F[i], m)), { fill: C.priL, c: C.pri, w: 4 }) + (m === 1 && p4 === 0 ? h.right(F[0], F[1], F[2]) : ''));
        g += say(2, 0.62, 3, 344, 104, '3 公分', 32) + say(2, 0.66, 3, 472, 186, '4 公分', 32) + say(2, 0.76, 3, 460, 246, '3×4÷2＝6', 42) + say(2, 0.88, 3, 460, 344, '1 層＝6 立方公分', 36);
        g += say(3, 0, 4, 446, 136, '6', 40);
        if (P(3) > 0.1) g += h.g(out(4), h.text(460, 236, `疊了 ${Math.min(TH, Math.floor(v.n + 1e-6))} 層`, { size: 40 }) + h.pop(460, 344, at(v.n, 8.1, 8.6), tx('6×8＝48 立方公分', 38)));
        g += say(1, 0.48, 2, 460, 130, '底面一樣大', 38, C.pri) + say(1, 0.85, 2, 460, 216, '體積＝？', 48);
        g += say(4, 0.5, 5, 460, 344, '3×4×8＝96', 44) + say(4, 0.72, 5, 460, 236, '忘了÷2 ✗', 42, C.no) + say(5, 0.4, 0, 525, 150, '2 個一樣', 38) + say(5, 0.9, 0, 525, 344, '96÷2＝48', 42);
        s += h.g(out(6), rise(170, 340, at(p1, 0, 0.3), g));
      }

      // ── 圓柱（左）＋攤平看的底面（右）──
      if (p6 > 0) {
        const u = 24, big = E(at(p9, 0, 0.4)), ox = L(216, 252, big), oy = 330, V = view(ox, oy, u, 0), r = L(R, R2, big), top = oy - CH * u, CX = L(475, 508, big), q = 19, CY = 102; let g = '';
        const flat = (rr, o) => h.poly(ring(rr).map(p => [CX + p[0] * q, CY + p[1] * q]), o);
        if (P(7) > 0.03 && p9 < 0.6) g += (p9 > 0 ? '' : solid(h, V, ring(r), 0, CH, { wire: 1, round: 1, ink: C.mute, w: 2 })) + stack(V, ring(R), v.m, CH, 1) + (p9 > 0 ? solid(h, V, ring(r), 0, CH, { wire: 1, round: 1 }) : '');
        g += h.g(P(7) > 0.03 ? at(p9, 0.45, 0.6) : 1, solid(h, V, ring(r), 0, CH, { round: 1, top: C.priL }));
        if (p10 > 0) {   // 中間那根整支往上抽走
          const o1 = { c: C.ink, w: 1.8, dash: '6 5' }, rim = (z, o) => h.poly(poly(V, ring(R), z), o), up = 15.5 * E(at(p10, 0.05, 0.6));
          g += rim(CH, { fill: C.paper, c: C.ink, w: 2.5 }) + rim(CH, { fill: C.blue, op: 0.45 }) + rim(0, o1) + h.line(ox - R * u, top, ox - R * u, oy, o1) + h.line(ox + R * u, top, ox + R * u, oy, o1);
          if (up < 15.4) g += solid(h, V, ring(R), CH + Math.max(0, up - CH), CH + Math.max(0.02, up), { round: 1, col: [C.noL, C.no], nohide: 1 });
        } else g += h.circ(ox, top, 5) + h.line(ox, top, ox + r * u, top, { w: 3 });
        const go = E(at(p8, 0.05, 0.45)), arc = f => ring(1).concat([[1, 0]]).slice(0, Math.max(2, Math.round(72 * go) + 1)).map(f).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
        if (p8 > 0 && p9 === 0) g += h.path('M' + arc(p => V.P(p[0] * R, p[1] * R, CH)), { c: C.no, w: 7 });
        g += tall(ox - r * u - 14 + 6 * big, oy, top, '10 公分', at(p6, 0.25, 0.35));
        s += rise(216, 340, at(p6, 0.04, 0.3), g);
        // 底面搬到右邊、轉正
        const m = E(at(p6, 0.35, 0.65));
        if (m > 0) {
          s += h.poly(ring(1).map(p => h.mix([ox + p[0] * r * u, top + p[1] * r * u * 0.35], [CX + p[0] * r * q, CY + p[1] * r * q], m)), { fill: p8 > 0 && p8 < 0.5 ? C.paper : C.priL, c: C.pri, w: 4 });
          if (p8 > 0 && p9 === 0) s += (p8 >= 0.5 && p8 < 0.8 ? flat(R, { fill: C.paper }) + h.wedge(CX, CY, R * q, -90, 359 * at(p8, 0.5, 0.8), { fill: C.priL }) : '') + h.path('M' + arc(p => [CX + p[0] * R * q, CY + p[1] * R * q]), { c: C.no, w: 8 });
          if (p10 > 0) s += h.g(at(p10, 0.05, 0.12), h.circ(CX, CY, R * q, { fill: C.paper, c: C.pri, w: 4 }));
          const line = m > 0.99 && P(7) === 0 || p9 > 0.4 && p10 === 0;
          if (line) s += h.circ(CX, CY, 5) + h.line(CX, CY, CX + r * q, CY, { w: 4 });
        }
        s += say(6, 0.65, 7, 475, 222, '半徑 3 公分', 38) + say(6, 0.8, 7, 475, 344, '3×3×3.14＝28.26', 36);
        s += say(7, 0, 8, 475, 113, '28.26', 34) + say(8, 0.8, 9, 475, 113, '28.26', 34);
        if (v.m >= 1) s += h.g(out(8), h.text(475, 236, `疊了 ${Math.min(CH, Math.floor(v.m + 1e-6))} 層`, { size: 40 }) + h.pop(475, 344, at(v.m, 10.1, 10.7), tx('28.26×10＝282.6', 38)));
        s += say(8, 0.4, 9, 475, 236, '底面用 18.84 ✗', 38, C.no) + say(8, 0.82, 9, 475, 344, '底面 28.26 ✓', 40, C.ok);
        s += say(9, 0.45, 10, 508, 248, '半徑 5 公分', 38) + say(9, 0.62, 10, 508, 326, '5×5×3.14×10', 32) + say(9, 0.8, 10, 508, 370, '＝785', 40);
        s += say(10, 0.3, 0, 508, 248, '785－282.6', 38) + say(10, 0.62, 0, 508, 326, '＝502.4', 42) + say(10, 0.82, 0, 508, 370, '底面積×高', 40, C.pri);
      }
      return s;
    },
    prac: [
      { q: '一個圓柱的底面半徑 4 公分、高 5 公分。體積是多少？（圓周率用 3.14）', calc: { f: 'cyl', r: 4, h: 5 }, opts: ['125.6 立方公分', '251.2 立方公分', '1004.8 立方公分', '62.8 立方公分'], ans: 1,
        why: '底面積 4×4×3.14＝50.24，50.24×5＝251.2（立方公分）。125.6 是用圓周長 25.12×5；1004.8 是把直徑 8 當成半徑；62.8 是半徑只乘一次，4×3.14×5。' },
      { q: '一個三角柱的底面是三角形，底 6 公分、高 5 公分，三角柱的高是 10 公分。體積是幾立方公分？', calc: { f: 'tri', a: 6, b: 5, h: 10 }, fields: [{ suf: '立方公分' }], ans: [150],
        why: '底面積 6×5÷2＝15，15×10＝150（立方公分）。寫 300 是底面忘了÷2，那是長方體的體積；寫 15 是只算了底面積，還沒乘高。' },
      { q: '一個圓柱的底面半徑 4 公分、高 10 公分，中間挖掉一個半徑 2 公分、一樣高的圓柱。剩下的體積是多少？（圓周率用 3.14）', calc: { f: 'hole', r2: 4, r: 2, h: 10 }, opts: ['125.6 立方公分', '502.4 立方公分', '628 立方公分', '376.8 立方公分'], ans: 3,
        why: '大圓柱 4×4×3.14×10＝502.4，挖掉 2×2×3.14×10＝125.6，剩下 376.8（立方公分）。選 125.6 是先把半徑相減，4－2＝2，這樣不對；選 502.4 是忘了減掉洞；選 628 是把兩個加起來。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AI = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
