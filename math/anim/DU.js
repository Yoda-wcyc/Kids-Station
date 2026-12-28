/* anim/DU.js — 🎬 DU 角錐表面積（九下 3）：正四角錐底邊 6、高 4，四個側面往外倒下來變展開圖；側面的高是 5 不是 4，36＋60＝96（用錯的高只有 84）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：同一個角錐從頭用到尾，底面綠、側面藍、直直的高紫、斜的高橘；攤平和立回去都照真的轉動算。 */
(function (G) {
  'use strict';
  const A = 6, HT = 4, M = A / 2, SL = Math.hypot(M, HT), TH0 = Math.atan2(HT, -M);   // 底邊、高、底邊的一半、側面的高 5；TH0＝立著時側面和「往外」的夾角
  const D4 = [[1, 0], [0, 1], [-1, 0], [0, -1]], TX = [3, 4, 5];   // 四個側面往外的方向；最後數一數的底面邊數
  // 從 p（0＝正側面看、1＝正上方看）的高度看，轉 az 度；e＝朝我們這邊的方向
  const view = (ox, oy, u, az, p) => { const a = az * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), q = Math.sqrt(1 - p * p); return { P: ([x, y, z]) => [ox + (x * c - y * s) * u, oy + ((x * s + y * c) * p - z * q) * u], e: [s * q, c * q, p] }; };
  const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // 第 i 個側面：f＝0 立著、1 攤平，繞著底邊轉；len＝三角形的高
  const flap = (i, f, len = SL) => { const [x, y] = D4[i], t = TH0 * (1 - f), o = M + len * Math.cos(t); return [[M * x - M * y, M * y + M * x, 0], [M * x + M * y, M * y - M * x, 0], [o * x, o * y, len * Math.sin(t)]]; };
  // 底面正 n 邊形的角錐：頂點、面、稜
  const pyr = (n, r, ht) => { const I = Array.from({ length: n }, (_, i) => i); return { pt: I.map(i => [r * Math.cos(2 * Math.PI * i / n), r * Math.sin(2 * Math.PI * i / n), 0]).concat([[0, 0, ht]]), F: [I].concat(I.map(i => [i, (i + 1) % n, n])), E: I.map(i => [i, (i + 1) % n]).concat(I.map(i => [i, n])) }; };

  const S = {
    id: 'DU', title: '角錐：攤開來算表面積', icon: '⛺', H: 390, look: 2,
    key: { a: A, h: HT, sl: SL, base: A * A, side: A * SL / 2, all: A * A + 4 * A * SL / 2, bad: A * A + 4 * A * HT / 2, D4, flap, pyr, view, TX },   // test 從坐標重算
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '正四角錐的底面是邊長 6 的正方形，尖端到底面直直的高是 4。要把外面包滿，需要多大的紙？', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '把 4 個側面往外倒下來攤平。看起來是 1 個正方形，加上 4 個一樣的三角形。', v: { p: 2 }, ms: 4400, lin: ['p'] },
      { t: '先算底面。正方形是 6×6＝36。', v: { p: 3 }, ms: 2400, lin: ['p'] },
      { t: '小心，側面寫 6×4÷2＝12 是錯的。把側面立回去看，4 是角錐裡面直直的高，不在側面上。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '側面的高是斜的。從正中間剖開看，有一個直角三角形：橫的是 6 的一半 3，直的是 4。', v: { p: 5 }, ms: 4400, lin: ['p'] },
      { t: '直直的高跟底面垂直，可以用畢氏定理：3^{2}＋4^{2}＝9＋16＝25，所以斜的高是 5。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '再攤平一次。一個側面是 6×5÷2＝15，4 個就是 15×4＝60。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '全部的紙是 36＋60＝96。用錯的高 4 只算出 84，少了紅色那些，紙不夠包。', v: { p: 8 }, ms: 4400, lin: ['p'] },
      { t: '最後數一數。底面有 n 邊，就有 n 個側面，加上底面是 n＋1 個面；頂點也有 n＋1 個，稜有 2n 條。', v: { p: 9 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, p = v.p, X = 524, pr = (n, a, b) => h.clamp01((p - n + 1 - a) / (b - a)), E = (n, a, b) => { const t = pr(n, a, b); return t * t * (3 - 2 * t); };   // 第 n 步裡 a～b 這段時間的進度；E＝慢進慢出
      const n0 = Math.max(1, Math.ceil(p)), only = n => n >= S.steps.length ? 1 : 1 - pr(n + 1, 0, 150 / S.steps[n].ms);   // 第 n 步的東西，下一步一開始就退場
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.text(0, size * 0.36, s, { size, fill })), col = (n, y, a, s, size, fill) => h.g(only(n), pop(X, y, pr(n, a, a + 0.1), s, size, fill));
      let s = h.band(-100, K.purL);

      if (n0 < 9 || only(8) > 0) {
        // 鏡頭：立著看、從正上方看攤平的、從正側面看剖開的
        const UP = [-25, 0.35, 50, 206, 262], NET = [0, 1, 23.6, 200, 195], CUT = [0, 0, 60, 215, 306], to = (a, b, t, tu) => a.map((x, i) => h.lerp(x, b[i], i === 2 && tu != null ? tu : t));   // tu＝大小另外算：攤開前先縮小，才不會跑出畫面
        const cam = n0 === 1 ? UP : n0 === 2 ? to(UP, NET, E(2, 0.02, 0.6), E(2, 0, 0.34)) : n0 === 4 ? to(NET, UP, E(4, 0.02, 0.44), E(4, 0.2, 0.5)) : n0 === 5 ? to(UP, CUT, E(5, 0.34, 0.6)) : n0 === 6 ? CUT : n0 === 7 ? to(CUT, NET, E(7, 0.02, 0.42), E(7, 0, 0.24)) : NET;
        const f = n0 < 4 ? E(2, 0.04, 0.62) : n0 === 4 ? 1 - E(4, 0.03, 0.46) : n0 < 7 ? 0 : E(7, 0.06, 0.46), shut = h.clamp01(1 - f * 8), [az, el, u, ox, oy] = cam, V = view(ox, oy, u, az, el), P = V.P;
        const O = P([0, 0, 0]), top = P([0, 0, HT]), R = P([M, 0, 0]), B = [[M, M, 0], [-M, M, 0], [-M, -M, 0], [M, -M, 0]].map(P);
        const cut = n0 < 7 ? pr(5, 0, 0.05) : 1 - pr(7, 0, 0.08), tri = cut, peek = 0.45 * pr(4, 0.48, 0.56), dimS = n0 === 3 || n0 === 4 ? pr(3, 0.02, 0.12) * only(3) : 0, sh = E(8, 0.5, 0.66), slant = pr(6, 0.66, 0.82);
        let g = n0 === 5 ? '' : h.poly(B, { fill: K.okL }) + h.poly(B, { fill: K.ok, op: 0.35 * (pr(3, 0.02, 0.12) * only(3)) }) + h.poly(B, { c: K.ink, w: 4 });
        // 第 5 步：沿正中間（y＝0）切成兩半，前面那一半往前拉走，再轉到正面看切口
        if (n0 === 5) {
          const half = (y0, y1, d, op, front) => { const q = (x, y) => P([x, y + d, 0]), t = P([0, d, HT]), f = (pts, c, dk) => h.poly(pts, { fill: c }) + h.poly(pts, { fill: K.blue, op: dk }) + h.poly(pts, { c: K.ink, w: 4 }); return h.g(op, f([q(-M, y0), q(M, y0), q(M, y1), q(-M, y1)], K.okL, 0) + f([q(M, y0), q(M, y1), t], K.blueL, 0.25) + f([q(-M, y0), q(-M, y1), t], K.blueL, 0.2) + f([q(-M, front ? y1 : y0), q(M, front ? y1 : y0), t], K.blueL, 0.08)); };
          g += half(-M, 0, 0, 1 - pr(5, 0.34, 0.44), 0) + h.poly([P([-M, 0, 0]), R, top], { fill: K.paper, c: K.ink, w: 4 }) + half(0, M, 2.4 * E(5, 0.01, 0.24), 0.9 * (1 - pr(5, 0.2, 0.3)), 1);
        } else D4.map((_, i) => { const q = flap(i, f), n = cross(sub(q[1], q[0]), sub(q[2], q[0])); return { i, q, w: q.map(P), z: q.reduce((t, x) => t + dot(V.e, x), 0), see: Math.abs(dot(n, V.e)) / Math.hypot(...n) }; }).sort((a, b) => a.z - b.z).forEach(({ i, q, w, see }) => {
          let o = h.poly(w, { fill: K.blueL }) + h.poly(w, { fill: K.blue, op: 0.3 * (1 - see) });
          if (sh > 0) o = h.poly(w, { fill: K.no, op: 0.75 }) + h.poly(flap(i, f, h.lerp(SL, HT, sh)).map(P), { fill: K.blueL, c: K.ink, w: 3 });
          o += h.poly(w, { c: K.ink, w: 4 });
          if (i === 0 && n0 > 5) { const a = P([M, 0, 0]); o += h.seg(a, h.mix(a, w[2], slant), { c: K.pri, w: 9, op: slant > 0 ? 1 - pr(7, 0.68, 0.72) : 0 }); }   // 斜的高貼在右邊那一片上，跟著一起倒下來
          g += h.g((i === 1 ? (n0 < 7 ? 1 - peek - (1 - peek) * cut : 1 - cut) : 1) * (1 - 0.4 * dimS), o);
        });
        // 立著的時候：看不到的稜虛線、裡面直直的高、剖開的直角三角形
        if (shut > 0) {
          const F = P([0, M, 0]), hh = n0 === 1 ? E(1, 0.3, 0.55) : n0 < 4 ? 1 : n0 === 4 ? E(4, 0.5, 0.62) : 1, sec = [P([-M, 0, 0]), R, top], t2 = n0 === 5 ? pr(5, 0.62, 0.72) : 1;
          g += h.g(shut * (1 - cut), h.seg(B[2], B[3], { w: 3, dash: '9 8' }) + h.seg(B[3], B[0], { w: 3, dash: '9 8' }) + h.seg(B[3], top, { w: 3, dash: '9 8' }));
          g += h.g(shut * tri, (n0 === 5 ? '' : h.poly(sec, { fill: K.paper, c: K.ink, w: 4 })) + h.poly([O, R, top], { fill: K.priL, op: t2 }) + h.poly([O, R, top], { c: K.ink, w: 4, op: t2 }) + (el < 0.05 ? h.right(O, R, top, { s: 22, w: 3.5, op: t2 }) : ''));
          if (hh > 0) g += h.g(shut, h.seg(O, h.mix(O, top, hh), { c: K.pur, w: 8, dash: cut > 0.5 ? '' : '13 12' }) + h.circ(O[0], O[1], 6));
          g += h.g(shut, pop(O[0] + (cut > 0.5 ? -24 : 24), h.lerp(O[1], top[1], cut > 0.5 ? 0.36 : 0.1), (n0 === 1 ? pr(1, 0.5, 0.6) : n0 === 4 ? pr(4, 0.6, 0.7) : n0 === 5 ? only(4) + pr(5, 0.66, 0.76) : 1) * (n0 === 7 ? 1 - pr(7, 0, 0.03) : 1), '4', 42, K.pur));
          if (slant > 0) g += h.g(shut, h.seg(R, h.mix(R, top, slant), { c: K.pri, w: 9 }));
          g += h.g(only(1) * pr(1, 0.02, 0.06), h.seg(B[1], h.mix(B[1], B[0], E(1, 0.04, 0.2)), { c: K.ok, w: 9 }) + pop(F[0] - 8, F[1] + 36, pr(1, 0.14, 0.24), '6', 42, K.ok));
          if (n0 > 4) { const m = (O[0] + R[0]) / 2, a = P([-M, 0, 0]);
            g += h.g(only(6), pop(O[0], O[1] + 44, pr(5, 0.6, 0.68) * (1 - pr(5, 0.74, 0.77)), '6', 42, K.ok) + h.seg(a, R, { c: K.ok, w: 9, op: pr(5, 0.56, 0.62) * (1 - pr(5, 0.74, 0.77)) }) + h.seg(O, R, { c: K.ok, w: 9, op: pr(5, 0.77, 0.8) }) + pop(m, O[1] + 44, pr(5, 0.78, 0.88), '3', 42, K.ok));
            const q = h.mix(R, top, 0.5); g += h.g(only(6), h.g(1 - pr(6, 0.66, 0.68), pop(q[0] + 30, q[1] - 12, pr(5, 0.88, 0.98), '？', 42, K.pri)) + pop(q[0] + 30, q[1] - 12, pr(6, 0.82, 0.92), '5', 46, K.pri)); }
        }
        // 攤平後的面積：數字寫在那一片上
        const at = (d, r) => P([d[0] * r, d[1] * r, 0]);
        g += h.g(only(3), pop(O[0], O[1], pr(3, 0.5, 0.64), '36', 48, K.ok) + pop(O[0], B[0][1] + 24, pr(3, 0.1, 0.2), '6', 36, K.ok) + pop(B[1][0] - 20, O[1], pr(3, 0.18, 0.28), '6', 36, K.ok));
        if (n0 > 6) {
          g += h.g(1 - pr(7, 0.68, 0.72), pop(R[0] + 42, R[1] - 24, pr(7, 0.48, 0.55), '5', 38, K.pri) + pop(R[0] - 20, R[1], pr(7, 0.48, 0.55), '6', 38, K.ok));
          g += h.g(1 - pr(8, 0.44, 0.48), [0, 3, 2, 1].map((i, j) => { const q = at(D4[i], 4.4); return pop(q[0], q[1], j ? pr(7, 0.78 + j * 0.03, 0.84 + j * 0.03) : pr(7, 0.7, 0.76), '15', 38, K.blue); }).join('')) + pop(O[0], O[1], pr(8, 0.03, 0.12), '36', 48, K.ok);
        }
        s += h.g(n0 > 8 ? only(8) : 1, g);
      }

      // ── 右邊 ──
      s += col(1, 128, 0.7, '要多大', 46) + col(1, 186, 0.76, '的紙？', 46);
      s += col(2, 96, 0.64, '1 個正方形', 40, K.ok) + col(2, 158, 0.72, '＋', 44) + col(2, 220, 0.78, '4 個三角形', 40, K.blue);
      s += col(3, 128, 0.32, '6×6', 50, K.ok) + col(3, 194, 0.52, '＝36', 50, K.ok);
      s += col(4, 60, 0.04, '6×4÷2＝12', 38) + col(4, 114, 0.12, '側面 12 ✗', 42, K.no) + col(4, 222, 0.66, '4 在裡面', 42, K.pur) + col(4, 280, 0.78, '不在側面上', 38);
      s += col(5, 84, 0.08, '從中間剖開', 40) + col(5, 158, 0.74, '6 的一半 3', 40, K.ok) + col(5, 232, 0.88, '斜的高？', 42, K.pri);
      if (n0 === 6 || n0 === 7) s += h.g(only(6), [[70, 0.04, '3^{2}＋4^{2}'], [128, 0.24, '＝9＋16'], [186, 0.42, '＝25']].map(([y, a, t]) => h.pop(X, y, pr(6, a, a + 0.1), h.math(0, 15, t, { size: 42 }))).join(''));
      s += col(6, 266, 0.84, '斜的高 5', 44, K.pri);
      s += col(7, 70, 0.56, '6×5÷2', 44) + col(7, 126, 0.68, '＝15', 46, K.blue) + col(7, 232, 0.86, '15×4', 44) + col(7, 288, 0.9, '＝60', 46, K.blue);
      s += col(8, 76, 0.08, '36＋60', 46) + col(8, 134, 0.2, '＝96', 50) + col(8, 224, 0.52, '用錯的高 4', 38) + col(8, 278, 0.68, '只有 84 ✗', 42, K.no) + col(8, 332, 0.8, '紙不夠包', 40, K.no);

      // ── 數一數 ── 3 個角錐一起：先數面、再數頂點、再數稜
      if (n0 === 9) {
        const cx = [78, 232, 388], A9 = [0.12, 0.42, 0.7], on = i => pr(9, A9[i], A9[i] + 0.08), now = i => on(i) * (i < 2 ? 1 - pr(9, A9[i + 1] - 0.04, A9[i + 1]) : 1), cnt = [n => n + 1 + ' 個面', n => n + 1 + ' 頂點', n => 2 * n + ' 條稜'], c3 = [K.blue, K.pri, K.pur];
        TX.forEach((n, j) => {
          const { pt, F, E: L } = pyr(n, 1.5, 3), V = view(cx[j], 168, 40 * h.back(pr(9, 0.002 + j * 0.012, 0.045 + j * 0.012)), h.lerp(-40, 20, E(9, 0.03, 1)) + 90 / n, 0.35), w = pt.map(V.P), nor = F.map(f => { const a = pt[f[0]], k = cross(sub(pt[f[1]], a), sub(pt[f[2]], a)); return dot(k, V.e) * Math.sign(dot(k, sub(a, [0, 0, 0.8]))) / Math.hypot(...k); }), see = nor.map(x => x > 1e-6);
          if (pr(9, 0.002 + j * 0.012, 0.1) <= 0) return;
          F.forEach((f, i) => { if (see[i]) s += h.poly(f.map(x => w[x]), { fill: K.blueL }) + h.poly(f.map(x => w[x]), { fill: K.blue, op: 0.3 * (1 - nor[i]) + 0.35 * now(0) }); });
          L.forEach(e => { const vis = F.some((f, i) => see[i] && f.includes(e[0]) && f.includes(e[1])), k = on(2); s += (k < 1 ? h.seg(w[e[0]], w[e[1]], vis ? { w: 4 } : { w: 3, dash: '9 8' }) : '') + (k > 0 ? h.seg(w[e[0]], h.mix(w[e[0]], w[e[1]], k), { c: K.pur, w: 7, dash: vis ? '' : '9 10' }) : ''); });
          w.forEach(q => { if (on(1) > 0) s += h.circ(q[0], q[1], 8 * h.back(on(1)), { fill: K.pri, c: K.ink, w: 3 }); });
          s += pop(cx[j], 254, pr(9, 0.06 + j * 0.02, 0.12 + j * 0.02), '底面 ' + n + ' 邊', 32) + cnt.map((t, i) => h.g(i < 2 ? 1 - pr(9, A9[i + 1] - 0.04, A9[i + 1]) : 1, pop(cx[j], 324, pr(9, A9[i] + j * 0.03, A9[i] + 0.06 + j * 0.03), t(n), 40, c3[i]))).join('');
        });
        s += pop(550, 60, pr(9, 0.08, 0.14), '底面 n 邊', 38) + ['面 n＋1', '頂點 n＋1', '稜 2n'].map((t, i) => pop(550, 134 + 66 * i, pr(9, A9[i] + 0.14, A9[i] + 0.2), t, i === 1 ? 35 : 40, c3[i])).join('');
      }
      return s;
    },
    prac: [
      { q: '正四角錐的底面邊長 10、高 12、側面三角形的高 13。表面積是多少？', calc: { f: 'pyr', a: 10, h: 12, sl: 13 }, opts: ['340', '260', '360'], ans: 2,
        why: '底面 10×10＝100，一個側面 10×13÷2＝65，4 個 260，全部 100＋260＝360。340 是側面用到角錐的高 12；260 是只有側面，忘了加底面。' },
      { q: '正六角錐有幾條稜？', calc: { f: 'edge', n: 6 }, opts: ['12 條', '18 條', '7 條'], ans: 0,
        why: '底面一圈 6 條，從尖端連下來 6 條，一共 12 條。18 條是六角柱的，它上下各有一圈；7 是頂點的個數。' },
      { q: '正四角錐的底面邊長 16、高 15。表面積是多少？', calc: { f: 'pyr', a: 16, h: 15 }, opts: ['736', '800', '1344'], ans: 1,
        why: '先算側面的高：8^{2}＋15^{2}＝289，是 17。底面 16×16＝256，4 個側面 16×17÷2×4＝544，全部 800。736 是把高 15 當成側面的高；1344 是三角形忘了除以 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DU = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
