/* anim/E.js — 🎬 E 內角和（三角形 180°；四邊形 360°：120°、90°、85° → ★＝65°；三個正三角形拼梯形是 360° 不是 540°）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：在桌墊上撕紙、剪紙、拼紙。頂點由角度算出來，畫的時候只整張放大、搬位置，角度不變。 */
(function (G) {
  'use strict';
  const RAD = Math.PI / 180, cos = d => Math.cos(d * RAD), sin = d => Math.sin(d * RAD);
  // 三角形：A 50°、B 70°、C 60°
  const TA = [70, 250], TB = [300, 250], AC = 230 * sin(70) / sin(60), TC = [TA[0] + AC * cos(50), TA[1] - AC * sin(50)];
  // 四邊形：左下 90°、右下 85°、右上 ★65°、左上 120°（解出右上角）
  const qx = 260, qy = 120;
  const Q3m = (() => { // 解 (0,qy)+t(cos30,sin30) ＝ (qx,0)+s(cos95,sin95)
    const a = cos(30), b = -cos(95), c = sin(30), d = -sin(95), det = a * d - b * c, ex = qx, ey = -qy;
    const t = (ex * d - b * ey) / det; return [t * cos(30), qy + t * sin(30)];
  })();
  const QM = [[0, 0], [qx, 0], Q3m, [0, qy]], QS = 0.82, QP = QM.map(p => [150 + QS * p[0], 292 - QS * p[1]]);
  const QANG = [90, 85, 65, 120];
  // 三個正三角形：下排 B0 B1 B2、上排 T0 T1
  const s3 = 150, B0 = [80, 252], B1 = [B0[0] + s3, B0[1]], B2 = [B0[0] + 2 * s3, B0[1]], T0 = [B0[0] + s3 / 2, B0[1] - s3 * sin(60)], T1 = [T0[0] + s3, T0[1]];
  // 放大 k 倍，並把 o 搬到 to
  const big = (pts, k, o, to) => pts.map(p => [to[0] + (p[0] - o[0]) * k, to[1] + (p[1] - o[1]) * k]);
  const TRI = big([TA, TB, TC], 1.25, TA, [26, 296]), QUAD = big(QP, 1.3, QP[0], [34, 326]), TILE = big([B0, B1, B2, T0, T1], 1.24, B0, [24, 282]), P = [478, 236];
  // 頂點 V 的內角：扇形起點角、掃過角（SVG 角度）
  const ang = (V, Pp) => Math.atan2(Pp[1] - V[1], Pp[0] - V[0]) / RAD;
  const corner = (V, Pp, N) => { const a1 = ang(V, Pp), a2 = ang(V, N), sw = ((a2 - a1) % 360 + 360) % 360; return sw <= 180 ? { a0: a1, sw } : { a0: a2, sw: 360 - sw }; };
  const at = (V, deg, r) => [V[0] + r * cos(deg), V[1] + r * sin(deg)];
  const S = {
    id: 'E', title: '內角和', icon: '🔺', H: 350, look: 2,
    key: { tri: [50, 70, 60], triPts: [TA, TB, TC], quadKnown: [120, 90, 85], star: 65, quadAng: QANG, quadPts: QP, tiles: 3, wrong: 540, right: 360, tilePts: { B0, B1, B2, T0, T1 } },
    v0: { sc1: 0, mv: 0, sc2: 0, cut: 0, star: 0, sc3: 0, join: 0, sum: 0, mid: 0, fin: 0 },
    steps: [
      { t: '三角形三個角加起來是幾度？把三個角撕下來看看。', v: { sc1: 1 }, ms: 1300 },
      { t: '三個角拼在一起，剛好排成一直線：50°＋60°＋70°＝180°。', v: { mv: 1 }, ms: 3000, lin: ['mv'] },
      { t: '四邊形切一刀，變成兩個三角形：180°＋180°＝360°。', v: { sc2: 1, cut: 1 }, ms: 3000, lin: ['sc2', 'cut'] },
      { t: '已知 120°、90°、85°，★＝360°－120°－90°－85°＝65°。', v: { star: 1 }, ms: 3000, lin: ['star'] },
      { t: '三個正三角形拼成梯形。每個 180°，加起來是 540° 嗎？', v: { sc3: 1, join: 1, sum: 1 }, ms: 2800, lin: ['sc3', 'join', 'sum'] },
      { t: '不對！中間三個角拼成一直線（平角），不是梯形的角：540°－180°＝360°。', v: { mid: 1 }, ms: 2400, lin: ['mid'] },
      { t: '梯形是四邊形，內角和一樣是 360°！', v: { fin: 1 }, ms: 1800, lin: ['fin'] }
    ],
    draw(v, h) {
      const C = h.C, cl = h.clamp01, on = (x, a, b) => cl((x - a) / (b - a)), ease = t => t * t * (3 - 2 * t);
      const T = (x, y, s, size, fill, op) => h.text(x, y + size * 0.36, s, { size, fill, op });   // y＝字的中間
      const pop = (x, y, p, s, size, fill) => h.pop(x, y, p, T(0, 0, s, size, fill));
      let s = h.band(-100, C.blueL);   // 桌墊
      // ---- 場景 1：撕下三個角，一個接一個拼到右邊 ----
      const o1 = cl(v.sc1 * 2) * cl(1 - v.sc2 * 8);
      if (o1 > 0.01) {
        const R = 100, [a, b, c] = TRI;
        // 撕下來的角：圓弧那邊是鋸齒
        const torn = (V, a0, sw, o, z = 1) => { const n = Math.round(sw / 5), pts = [V]; for (let i = 0; i <= n; i++) pts.push(at(V, a0 + sw * i / n, R + (i % 2 ? 5 : -3) * z)); return h.poly(pts, o); };
        let g = h.poly(TRI, { fill: C.paper, c: C.ink, w: 4 }), fly = '';
        [[a, c, b, 50, C.pri, -180], [c, a, b, 60, C.pur, -130], [b, a, c, 70, C.ok, -70]].forEach(([V, Pp, N, deg, col, tgt], i) => {
          const k = corner(V, Pp, N), t = i < 2 ? ease(on(v.mv, 0.02 + i * 0.22, 0.24 + i * 0.22)) : on(v.mv, 0.46, 0.84), d = ((tgt - k.a0) % 360 + 540) % 360 - 180, a0 = k.a0 + d * (i < 2 ? t : ease(on(t, 0, 0.65)));   // 轉最近的方向
          let p = h.mix(V, P, t); p[1] -= 60 * Math.sin(Math.PI * t);
          if (i === 2) { const lo = 346, up = ease(on(t, 0.65, 1)); p = [h.lerp(V[0], P[0], ease(on(t, 0.12, 0.65))), h.lerp(h.lerp(V[1], lo, ease(on(t, 0, 0.25))), P[1], up)]; }   // 第三片從下面繞進來，不蓋住前兩片
          if (t > 0) g += torn(V, k.a0, k.sw, { fill: C.blueL, c: C.blueL, w: 6 }) + torn(V, k.a0, k.sw, { c: C.mute, w: 2.5, dash: '7 7' });
          const L = at(p, a0 + k.sw / 2, 66);
          const one = torn(p, a0, k.sw, { fill: col, c: C.ink, w: 3 }, cl(t * 12)) + T(L[0], L[1], deg + '°', 34, h.T.on);
          fly = i === 1 ? one + fly : fly + one;   // 60° 從 50° 的後面滑進去
        });
        const e = on(v.mv, 0.84, 0.92);
        g += fly + h.line(P[0] - 130 * e, P[1] + 3, P[0] + 130 * e, P[1] + 3, { w: 7, c: C.no, op: e });
        g += T(P[0], P[1] - 70, '加起來', 40, C.ink, cl(1 - v.mv * 12)) + T(P[0], P[1] - 14, '？', 52, C.no, cl(1 - v.mv * 12)) + pop(P[0], P[1] + 50, on(v.mv, 0.9, 1), '一直線 180°', 42, C.no);
        s += h.g(o1, g);
      }
      // ---- 場景 2：剪刀沿對角線剪開；再合起來找 ★ ----
      const o2 = cl(v.sc2 * 8 - 1) * cl(1 - v.sc3 * 8);
      if (o2 > 0.01) {
        const [q1, q2, q3, q4] = QUAD, cut = on(v.cut, 0.25, 0.6), x = 495, back1 = on(v.star, 0, 0.15), out = on(v.cut, 0.6, 0.72), gap = 11 * on(v.cut, 0.62, 0.74) * (1 - back1), old = 1 - back1;
        const nx = (q2[1] - q4[1]) / h.dist(q2, q4) * gap, ny = -(q2[0] - q4[0]) / h.dist(q2, q4) * gap, mv = (t, k) => t.map(p => [p[0] + nx * k, p[1] + ny * k]);
        let g = '';
        if (gap > 0.01) g += h.poly(mv([q1, q2, q4], -1), { fill: C.paper, c: C.ink, w: 4 }) + h.poly(mv([q2, q3, q4], 1), { fill: C.paper, c: C.ink, w: 4 }) + h.g(gap / 11, h.poly(mv([q1, q2, q4], -1), { fill: C.priL, c: C.ink, w: 4 }) + h.poly(mv([q2, q3, q4], 1), { fill: C.okL, c: C.ink, w: 4 }));
        else g += h.poly(QUAD, { fill: C.paper, c: C.ink, w: 4 });
        if (v.star < 0.01) {
          /* 剪到底，再滑出去淡掉 */ const e = h.mix(q4, q2, cut + out * 0.13), sn = Math.abs(Math.sin(cut * 9)) * 16 + 6, blade = () => h.path('M-26 0L22 -4L24 2L-26 5Z', { fill: C.paper, c: C.ink, w: 3 }) + h.circ(-35, -10, 11, { fill: 'none', c: C.pri, w: 7 });
          if (gap < 0.01) g += h.seg(q4, q2, { w: 3, c: C.mute, dash: '4 9' }) + h.seg(q4, h.mix(q4, q2, cut), { w: 5, c: C.no });
          g += h.g(cl(v.cut * 8 - 1.4) * cl(2 - out * 2), h.g(1, blade(), `rotate(${sn.toFixed(1)})`) + h.g(1, blade(), `scale(1 -1) rotate(${sn.toFixed(1)})`), `translate(${e[0].toFixed(1)} ${e[1].toFixed(1)}) rotate(${ang(q4, q2).toFixed(1)}) scale(1.5)`);
        }
        const cen = t => [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3], c1 = cen([q1, q2, q4]), c2 = cen([q2, q3, q4]);
        const p1 = on(v.cut, 0.7, 0.78), p2 = on(v.cut, 0.78, 0.86);
        g += h.g(old, pop(c1[0] - 4, c1[1] + 12, p1, '180°', 36, C.pri) + pop(c2[0], c2[1], p2, '180°', 36, C.ok) + pop(x - 66, 130, p1, '180°', 40, C.pri) + pop(x, 130, p2, '＋', 40) + pop(x + 66, 130, p2, '180°', 40, C.ok));
        g += h.g(cl(1 - v.star * 7), pop(x, 200, on(v.cut, 0.88, 1), '＝360°', 48));
        // 360° 一個一個減，減到哪個角、哪個角就亮
        g += T(x + 20, 44, '360°', 40, C.ink, on(v.star, 0.15, 0.22));
        [[3, C.pri], [0, C.blue], [1, C.ok], [2, C.pur]].forEach(([i, c], j) => {
          const V = QUAD[i], k = corner(V, QUAD[(i + 3) % 4], QUAD[(i + 1) % 4]), p = on(v.star, 0.24 + j * 0.17, 0.36 + j * 0.17), L = at(V, i === 3 ? 6 : k.a0 + k.sw / 2, i === 2 ? 84 : i === 3 ? 90 : 80);
          g += h.wedge(V[0], V[1], i === 2 ? 56 : 46, k.a0, k.sw, { fill: c, c: C.ink, w: 3, op: p }) + pop(L[0], L[1], p, i === 2 ? '★' : QANG[i] + '°', i === 2 ? 44 : 34, c);
          if (i !== 2) g += h.pop(x + 20, 98 + j * 52, p, h.text(38, 14, '－' + QANG[i] + '°', { size: 38, fill: c, anchor: 'end' }));
        });
        g += h.line(x - 90, 236, x + 90, 236, { w: 4, op: on(v.star, 0.72, 0.8) }) + pop(x, 280, on(v.star, 0.85, 1), '★＝65°', 48, C.pur);
        s += h.g(o2, g);
      }
      // ---- 場景 3：三個正三角形拼成梯形 ----
      const o3 = cl(v.sc3 * 8 - 1);
      if (o3 > 0.01) {
        const [b0, b1, b2, t0, t1] = TILE, x = 512, k = 1 - ease(on(v.join, 0.35, 0.6)), mv = (t, dx, dy) => t.map(p => [p[0] + dx * k, p[1] + dy * k]);
        const tri = [[mv([b0, b1, t0], -16, 26), C.priL, C.pri], [mv([t0, b1, t1], 0, -62), C.purL, C.pur], [mv([b1, b2, t1], 16, 26), C.okL, C.ok]];
        let g = tri.map(([t, f]) => h.poly(t, { fill: f, c: C.ink, w: 4 })).join('');
        // 每個 180°
        tri.forEach(([t, , c], i) => { g += h.g(cl(1 - v.mid * 6), pop((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3 + (i === 1 ? -6 : 6), on(v.sum, 0.6 + i * 0.08, 0.7 + i * 0.08), '180°', 36, c)); });
        g += h.g(cl(1 - v.fin * 5), pop(x, 90, on(v.sum, 0.8, 0.88), '3×180°', 40) + pop(x, 150, on(v.sum, 0.9, 1), '＝540°', 44) + pop(x + 102, 150, on(v.sum, 0.9, 1) * cl(1 - v.mid * 6), '？', 44, C.no));
        // 最後三片合成一整塊梯形
        const tz = [b0, b2, t1, t0];
        g += h.poly(tz, { fill: C.paper, c: C.ink, w: 4, op: on(v.fin, 0, 0.3) });
        // 中間三個角一個一個亮，排成平角
        const mids = [[b1, b0, t0, C.pri], [b1, t0, t1, C.pur], [b1, t1, b2, C.ok]].map(([V, a, b, c], i) => { const q = corner(V, a, b); return h.wedge(V[0], V[1], 58, q.a0, q.sw, { fill: c, c: C.ink, w: 3, op: on(v.mid, 0.12 + i * 0.13, 0.24 + i * 0.13) }); }).join(''), e = on(v.mid, 0.5, 0.62);
        g += h.g(cl(1 - v.fin * 5), mids + h.line(b1[0] - 90 * e, b1[1], b1[0] + 90 * e, b1[1], { w: 8, c: C.no, op: e }) + pop(b1[0], b1[1] + 36, e, '平角 180°', 38, C.no) + pop(x, 210, on(v.mid, 0.68, 0.78), '－180°', 42, C.no) + pop(x, 272, on(v.mid, 0.86, 1), '＝360°', 48, C.blue));
        // 梯形自己的四個角
        tz.forEach((V, i) => { const q = corner(V, tz[(i + 3) % 4], tz[(i + 1) % 4]), p = on(v.fin, 0.3 + i * 0.1, 0.42 + i * 0.1), L = at(V, q.a0 + q.sw / 2, q.sw > 90 ? 76 : 88); g += h.wedge(V[0], V[1], 48, q.a0, q.sw, { fill: C.blue, c: C.ink, w: 3, op: p }) + pop(L[0], L[1], p, Math.round(q.sw) + '°', 34, C.blue); });
        g += pop(x, 130, on(v.fin, 0.72, 0.85), '內角和', 40) + pop(x, 196, on(v.fin, 0.82, 1), '360°', 56, C.blue);
        s += h.g(o3, g);
      }
      return s;
    },
    prac: [
      { q: '三角形的兩個角是 42° 和 75°，第三個角是幾度？', calc: { f: 'tri-ang', known: [42, 75] }, fields: [{ lab: '第三個角', suf: '度' }], ans: [63],
        why: '三角形三個角加起來是 180°：180－42－75＝63，所以是 63°。' },
      { q: '四邊形的三個角是 125°、80°、70°，第四個角是幾度？', calc: { f: 'quad', known: [125, 80, 70] }, fields: [{ lab: '第四個角', suf: '度' }], ans: [85],
        why: '四邊形可以切成兩個三角形，內角和 360°：360－125－80－70＝85，所以是 85°。' },
      { q: '四個一樣的正三角形排成一排，拼成一個平行四邊形。這個平行四邊形的內角和是幾度？', calc: { f: 'tiles', n: 4 }, opts: ['720°', '540°', '360°'], ans: 2,
        why: '4×180°＝720°，但上下各有一個點的三個角拼成平角（180°），不是平行四邊形的角：720－180－180＝360°。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.E = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
