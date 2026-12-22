/* anim/AI.js — 🎬 AI 柱體體積：底面積×高（六下單元三）：底面一層一層往上疊。三角柱 6×8＝48，是長方體 96 的一半；圓柱半徑 3、高 10 → 282.6；半徑 5 的圓柱挖掉它 → 502.4。
   圓柱半徑不用 2：半徑 2 的圓周長和圓面積數字都是 12.56，看不出「用到圓周長」錯在哪。介面見 math/anim.js 檔頭。 */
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
    id: 'AI', title: '柱體體積：底面積×高', icon: '🧱', H: 404,
    key: { tri: [TA, TB, TH], area: TA * TB / 2, vol: TA * TB / 2 * TH, box: TA * TB * TH, r: R, r2: R2, h: CH, circle: c2(R * R * 3.14), round: c2(R * 2 * 3.14), cyl: c2(R * R * 3.14 * CH), big: c2(R2 * R2 * 3.14 * CH), left: c2((R2 * R2 - R * R) * 3.14 * CH), view, solid },   // test 重算
    // A＝三角柱（n 疊幾層、box 補成長方體、sep 分開）；B＝圓柱（m 疊幾層、rim 圓周長、big 換成大的、dig 挖洞）
    v0: { in: 0, A: 1, full: 1, n: 0, q1: 0, q2: 0, q3: 0, box: 0, q4: 0, sep: 0, q5: 0, B: 0, bf: 1, m: 0, p1: 0, p2: 0, rim: 0, p3: 0, big: 0, p4: 0, dig: 0, p5: 0 },
    steps: [
      { t: '這是三角柱，上、下兩個底面是一樣的直角三角形。高 8 公分，體積是多少？', v: { in: 1, q1: 1 } },
      { t: '先看底面：3×4÷2＝6 平方公分。在底面上鋪一層，高 1 公分，就是 6 立方公分。', v: { full: 0, n: 1, q1: 0, q2: 1 }, ms: 1800 },
      { t: '一層一層往上疊。高 8 公分就疊 8 層，6×8＝48 立方公分。', v: { n: TH, q2: 0, q3: 1 }, ms: 4000, lin: ['n'] },
      { t: '小心！底面忘了÷2，寫成 3×4×8＝96，就變成整個長方體的體積了。', v: { full: 1, box: 1, q3: 0, q4: 1 }, ms: 1600 },
      { t: '把長方體分開，剛好是 2 個一樣的三角柱。所以三角柱是 96 的一半，48 立方公分。', v: { sep: 1, q4: 0, q5: 1 }, ms: 3000 },
      { t: '換成圓柱，底面是圓。半徑 3 公分，底面積 3×3×3.14＝28.26 平方公分。', v: { A: 0, q5: 0, B: 1, p1: 1 }, ms: 1400 },
      { t: '一樣一層一層往上疊。高 10 公分就疊 10 層，28.26×10＝282.6 立方公分。', v: { bf: 0, m: CH, p1: 0, p2: 1 }, ms: 4400, lin: ['m'] },
      { t: '小心，別用成圓周長！6×3.14＝18.84 是繞一圈的長度，不是底面的大小。', v: { rim: 1, p2: 0, p3: 1 } },
      { t: '再來一個大圓柱，半徑 5 公分，高也是 10 公分。體積是 5×5×3.14×10＝785 立方公分。', v: { bf: 1, rim: 0, big: 1, p3: 0, p4: 1 }, ms: 1800 },
      { t: '中間挖掉剛才的圓柱：785－282.6＝502.4 立方公分。每種柱體都是底面積×高。', v: { dig: 1, p4: 0, p5: 1 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), X = 516;   // X：右邊說明的中心
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const OR = [C.priL, C.pri], BL = [C.blueL, C.blue], RD = [C.noL, C.no], GR = [C.okL, C.ok];
      const box = (y, s, c, size) => h.rect(X - 119, y, 238, 50, { fill: c[0], c: c[1], rx: 10 }) + T(X, y + 35, s, size || 26);
      // 高的標示：左邊一條直的括線
      const tall = (x, y1, y2, s) => h.path(`M${x + 9} ${y1}H${x}V${y2}H${x + 9}`, { c: C.ink, w: 2.5 }) + T(x - 46, (y1 + y2) / 2 - 6, '高', 24) + T(x - 46, (y1 + y2) / 2 + 24, s, 24);
      // 已經疊好 k 層（最上面一層橘色），下一層正在落下來
      const stack = (V, base, n, H, round) => {
        const k = Math.floor(n + 1e-6), t = n - k; let g = '';
        if (k > 1) g += solid(h, V, base, 0, k - 1, { round, marks: Array.from({ length: k - 2 }, (_, i) => i + 1) });
        if (k > 0) g += solid(h, V, base, k - 1, k, { round, col: OR, nohide: k > 1 });
        if (t > 0.01 && k < H) g += h.g(c1(t * 3), solid(h, V, base, k + (1 - t) * 1.6, k + 1 + (1 - t) * 1.6, { round, col: OR, nohide: 1 }));
        return g;
      };
      let s = '';

      // ── 三角柱 ──
      const a = late(v.A) * v.in;
      if (a > 0.01) {
        const u = 30, ox = 150, oy = 346, V = view(ox, oy, u, -30), f = c1(v.full * 2 - 1); let g = '';
        if (v.box > 0.01) {   // 另外一半：先移開，再轉半圈，就跟原來那個一模一樣
          const mv = c1(v.sep * 1.8), ro = c1(v.sep * 2.2 - 1.2) * Math.PI, co = Math.cos(ro), si = Math.sin(ro), mx = TB / 2, my = -TA / 2;
          const b2 = [[TB, 0], [TB, -TA], [0, -TA]].map(([x, y]) => [mx + (x - mx) * co - (y - my) * si, my + (x - mx) * si + (y - my) * co]);
          g += h.g(v.box, solid(h, view(ox + 172 * mv, oy, u, -30), b2, 0, TH, { col: RD }));
        }
        if (f < 0.99) g += solid(h, V, TRI, 0, TH, { wire: 1, ink: C.mute, w: 2 }) + stack(V, TRI, v.n, TH);
        g += h.g(f, solid(h, V, TRI, 0, TH, {}));
        g += h.g(v.box * c1(1 - v.sep * 10), solid(h, V, [[0, 0], [TB, 0], [TB, -TA], [0, -TA]], 0, TH, { wire: 1 }));   // 還沒分開：長方體看不到的邊補虛線
        g += T(ox - 14, oy + 26, `${TA} 公分`, 24, { anchor: 'end' }) + T(ox + 20, oy + 26, `${TB} 公分`, 24, { anchor: 'start' }) + tall(ox - 58, oy - 27, oy - 27 - TH * u, `${TH} 公分`);
        s += h.g(a, g);
      }
      const base3 = y => {   // 底面攤平看：直角三角形 3×4
        const q = 26, x = X - TB * q / 2 + 14; let g = h.poly([[x, y], [x + TB * q, y], [x, y - TA * q]], { fill: C.priL, c: C.pri, w: 3 });
        return g + h.path(`M${x + 14} ${y}V${y - 14}H${x}`, { c: C.ink, w: 2 }) + T(x + TB * q / 2, y + 28, '4 公分', 24) + T(x - 8, y - TA * q / 2 + 8, '3 公分', 24, { anchor: 'end' });
      };
      s += h.g(late(v.q1), T(X, 60, '底面', 26) + base3(160) + T(X, 262, '高 8 公分', 28) + T(X, 312, '體積＝？', 32));
      s += h.g(late(v.q2), T(X, 40, '底面', 26) + base3(136) + box(188, '3×4÷2＝6', OR, 28) + T(X, 270, '平方公分', 24) + T(X, 326, '鋪 1 層（高 1 公分）', 24) + T(X, 362, '是 6 立方公分', 26));
      s += h.g(late(v.q3), T(X, 72, `疊了 ${Math.floor(v.n + 1e-6)} 層`, 30) + T(X, 122, '每層 6 立方公分', 26) + box(150, '6×8＝48', OR, 32) + T(X, 234, '立方公分', 26) + T(X, 300, '體積＝底面積×高', 28, { fill: C.pri }));
      s += h.g(late(v.q4), box(80, '✗ 3×4×8＝96', RD, 28) + T(X, 176, '這是長方體', 28) + T(X, 236, '紅色那一半', 26, { fill: C.no }) + T(X, 272, '不是三角柱的', 26));
      s += h.g(late(v.q5), h.rect(454, 90, 176, 50, { fill: C.okL, c: C.ok, rx: 10 }) + T(542, 125, '96÷2＝48', 28) + T(542, 180, '6×8 也是 48', 25) + T(542, 236, '一樣大', 28));

      // ── 圓柱 ──
      const b = late(v.B);
      if (b > 0.01) {
        const u = 24, ox = h.lerp(216, 234, v.big), oy = 330, V = view(ox, oy, u, 0), r = h.lerp(R, R2, v.big), top = oy - CH * u, f = c1(v.bf * 2 - 1); let g = '';
        if (f < 0.99) g += solid(h, V, ring(r), 0, CH, { wire: 1, round: 1, ink: C.mute, w: 2 }) + stack(V, ring(R), v.m, CH, 1);
        g += h.g(f, solid(h, V, ring(r), 0, CH, { round: 1 }));
        if (v.dig > 0.01) {   // 洞：上面看得到洞口和裡面的牆，其他用虛線
          const o1 = { c: C.ink, w: 1.8, dash: '6 5' }, e = z => h.poly(ring(R).map(p => V.P(p[0], p[1], z)), { c: C.ink, w: 1.8, dash: '6 5' });
          g += h.g(c1(v.dig * 6), h.poly(ring(R).map(p => V.P(p[0], p[1], CH)), { fill: C.paper, c: C.ink, w: 2.5 }) + h.poly(ring(R).map(p => V.P(p[0], p[1], CH)), { fill: C.blue, op: 0.4 }) + e(0) + h.line(ox - R * u, top, ox - R * u, oy, o1) + h.line(ox + R * u, top, ox + R * u, oy, o1));
          const up = 1.7 * c1(v.dig * 1.6), w = c1(3 - v.dig * 3.4); if (w > 0.01) g += h.g(w, solid(h, V, ring(R), CH - 0.02, CH + up, { round: 1, col: RD, nohide: 1 }));
        }
        const rl = v.dig > 0.01 ? c1(v.dig * 6 - 5) : 1;   // 洞挖好以後，半徑線畫在洞的左邊那一圈會看不懂，改看右邊的圖
        g += h.g(v.dig > 0.01 ? 0 : 1, h.circ(ox, top, 4.5) + h.line(ox, top, ox + r * u, top, { w: 3 }));
        g += h.g(rl, T(ox, top - r * u * 0.35 - 12, `${v.dig > 0.5 ? '外面' : ''}半徑 ${Math.round(r)} 公分`, 24));
        g += h.g(v.rim, h.poly(ring(R).map(p => V.P(p[0], p[1], CH)), { c: C.no, w: 6 }));
        g += tall(ox - r * u - 14, oy, top, `${CH} 公分`);
        s += h.g(b, g);
      }
      const disc = (y, r, q, s, x = X - 30) => h.circ(x, y, r * q, { fill: C.priL, c: C.pri, w: 3 }) + h.circ(x, y, 4) + h.line(x, y, x + r * q, y, { w: 2.5 }) + T(x + r * q + 8, y + 8, s, 24, { anchor: 'start' });
      s += h.g(late(v.p1), T(X, 38, '底面是圓', 26) + disc(118, R, 21, '3 公分') + box(204, '3×3×3.14＝28.26', OR, 24) + T(X, 288, '平方公分', 24));
      s += h.g(late(v.p2), T(X, 72, `疊了 ${Math.floor(v.m + 1e-6)} 層`, 30) + T(X, 122, '每層 28.26 立方公分', 24) + box(150, '28.26×10＝282.6', OR, 25) + T(X, 234, '立方公分', 26) + T(X, 300, '體積＝底面積×高', 28, { fill: C.pri }));
      s += h.g(late(v.p3), h.circ(X, 66, 46, { fill: 'none', c: C.no, w: 6 }) + T(X, 146, '圓周長 18.84 公分', 24) + box(160, '✗ 18.84×10', RD, 26) + h.circ(X, 268, 42, { fill: C.okL, c: C.ok, w: 3 }) + T(X, 338, '圓面積 28.26', 24) + box(348, '✓ 28.26×10', GR, 26));
      s += h.g(late(v.p4), T(X, 38, '底面', 26) + disc(116, R2, 13, '5 公分') + T(X, 232, '5×5×3.14＝78.5', 26) + box(254, '78.5×10＝785', OR, 27) + T(X, 338, '立方公分', 26));
      s += h.g(late(v.p5), h.circ(X, 74, 60, { fill: C.blueL, c: C.ink, w: 3 }) + h.circ(X, 74, 36, { fill: C.paper, c: C.ink, w: 3 }) + h.circ(X, 74, 4) + h.line(X, 74, X + 36, 74) + T(X, 166, '洞的半徑 3 公分', 24) + T(X, 208, '大圓柱 785', 25) + T(X, 242, '挖掉 282.6', 25, { fill: C.no }) + box(260, '785－282.6＝502.4', OR, 24) + T(X, 340, '立方公分', 24));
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
