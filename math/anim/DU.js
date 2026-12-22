/* anim/DU.js — 🎬 DU 角錐表面積（九下 3）：正四角錐底邊 6、高 4，四個側面往外倒下來變展開圖；側面的高是 5 不是 4，36＋60＝96（用錯的高只有 84）。介面見 math/anim.js 檔頭。 */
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
    id: 'DU', title: '角錐：攤開來算表面積', icon: '⛺', H: 400,
    key: { a: A, h: HT, sl: SL, base: A * A, side: A * SL / 2, all: A * A + 4 * A * SL / 2, bad: A * A + 4 * A * HT / 2, D4, flap, pyr, view, TX },   // test 從坐標重算
    // f 攤平；az、p、u、oy 鏡頭；hl 裡面的高、hr 高變紅；six 寫 6；cut 前面剖開、tri 直角三角形、sl 側面的高；b1 底面、s1 側面；sh 用錯的高；n9 數一數、spin 它的轉角
    v0: { pic: 0, f: 0, az: -62, p: 0.35, u: 46, oy: 296, hl: 0, hr: 0, six: 0, cut: 0, tri: 0, sl: 0, b1: 0, s1: 0, sh: 0, n9: 0, spin: -40, q1: 0, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0 },
    steps: [
      { t: '正四角錐的底面是邊長 6 的正方形，尖端到底面直直的高是 4。要把外面包滿，需要多大的紙？', v: { pic: 1, az: -25, hl: 1, six: 1, q1: 1 }, ms: 1800 },
      { t: '把 4 個側面往外倒下來攤平。看起來是 1 個正方形，加上 4 個一樣的三角形。', v: { f: 1, az: 0, p: 1, u: 23, oy: 200, hl: 0, six: 0, q1: 0, q2: 1 }, ms: 4000 },
      { t: '先算底面。正方形是 6×6＝36。', v: { b1: 1, q2: 0, q3: 1 }, ms: 1200 },
      { t: '小心，側面寫 6×4÷2＝12 是錯的。把側面立回去看，4 是角錐裡面直直的高，不在側面上。', v: { f: 0, az: -25, p: 0.35, u: 46, oy: 296, b1: 0, hl: 1, hr: 1, q3: 0, q4: 1 }, ms: 3600 },
      { t: '側面的高是斜的。從正中間剖開看，有一個直角三角形：橫的是 6 的一半 3，直的是 4。', v: { az: 0, p: 0, oy: 306, cut: 1, tri: 1, hr: 0, q4: 0, q5: 1 }, ms: 2600 },
      { t: '直直的高跟底面垂直，可以用畢氏定理：3^{2}＋4^{2}＝9＋16＝25，所以斜的高是 5。', v: { sl: 1, q5: 0, q6: 1 }, ms: 1800 },
      { t: '再攤平一次。一個側面是 6×5÷2＝15，4 個就是 15×4＝60。', v: { f: 1, p: 1, u: 23, oy: 200, cut: 0, tri: 0, hl: 0, sl: 0, s1: 1, q6: 0, q7: 1 }, ms: 4000 },
      { t: '全部的紙是 36＋60＝96。用錯的高 4 只算出 84，少了紅色那些，紙不夠包。', v: { b1: 1, sh: 1, q7: 0, q8: 1 }, ms: 2000 },
      { t: '最後數一數。底面有 n 邊，就有 n 個側面，加上底面是 n＋1 個面；頂點也有 n＋1 個，稜有 2n 條。', v: { pic: 0, q8: 0, n9: 1, spin: 20 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), X = 522, T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, a, b, size) => h.rect(X - 108, y, 216, 50, { fill: a, c: b, rx: 10 }) + T(X, y + 35, s, size || 26);
      let s = '';

      const pic = late(v.pic);
      if (pic > 0.01) {
        const V = view(202, v.oy, v.u, v.az, v.p), P = V.P, O = P([0, 0, 0]), top = P([0, 0, HT]), shut = c1(1 - v.f * 8); let g = '';
        const B = [[M, M, 0], [-M, M, 0], [-M, -M, 0], [M, -M, 0]].map(P);
        g += h.poly(B, { fill: C.okL }) + h.poly(B, { c: C.ink, w: 2.5 });
        // 側面：後面的先畫。cut＝前面那一片拿掉，看得到裡面
        const L = D4.map((_, i) => { const q = flap(i, v.f), n = cross(sub(q[1], q[0]), sub(q[2], q[0])); return { i, w: q.map(P), z: q.reduce((t, x) => t + dot(V.e, x), 0), see: Math.abs(dot(n, V.e)) / Math.hypot(...n) }; }).sort((a, b) => a.z - b.z);
        L.forEach(({ i, w, see }) => {
          let o = h.poly(w, { fill: C.blueL }) + h.poly(w, { fill: C.blue, op: 0.3 * (1 - see) });
          if (v.sh > 0.01) o += h.g(late(v.sh), h.poly(w, { fill: C.no, op: 0.6 }) + h.poly(flap(i, v.f, h.lerp(SL, HT, late(v.sh))).map(P), { fill: C.blueL }));
          g += h.g(i === 1 ? 1 - 0.94 * v.cut : 1, o + h.poly(w, { c: C.ink, w: 2.5 }));
        });
        // 看不到的稜和裡面的高：虛線
        if (shut > 0.01) {
          const c = v.hr > 0.5 ? C.no : C.ink, R = P([M, 0, 0]), f = P([0, M, 0]), tri = [O, R, top];
          g += h.g(shut * (1 - v.cut), h.poly(B, { c: C.ink, w: 1.8, dash: '6 5' }) + B.map(b => h.seg(b, top, { w: 1.8, dash: '6 5' })).join(''));
          g += h.g(shut * v.tri, h.poly(tri, { fill: C.priL, op: 0.95 }) + h.poly(tri, { c: C.ink, w: 2.5 }) + (v.p < 0.2 ? h.right(O, R, top, { s: 18 }) : ''));
          g += h.g(shut * late(v.hl), h.seg(O, top, { c, w: 4.5, dash: v.tri > 0.5 ? '' : '9 7' }) + h.circ(O[0], O[1], 5) + T(O[0] + 20, h.lerp(O[1], top[1], 0.16) + 8, '4', 30, { fill: c, op: c1(1 - v.tri * 2) }) + T(O[0] - 20, h.lerp(O[1], top[1], 0.42) + 8, '4', 30, { op: late(v.tri) }));
          g += h.g(shut * late(v.sl), h.seg(R, h.mix(R, top, late(v.sl)), { c: C.pri, w: 7 }) + T((R[0] + top[0]) / 2 + 24, (R[1] + top[1]) / 2, '5', 32, { fill: C.pri }));
          g += h.g(shut * late(v.tri), T((O[0] + R[0]) / 2, O[1] + 34, '3', 30) + h.span(P([-M, 0, 0])[0], R[0], O[1] + 48, '6', { down: 1, size: 28 }));
          g += h.g(shut * late(v.six), T(f[0] - 6, f[1] + 32, '6', 30));
        }
        // 攤平後寫上面積
        const on = c1(v.f * 10 - 9); g += h.g(on * late(v.b1), h.poly(B, { c: C.ok, w: 6 }) + T(O[0], O[1] + 12, '36', 34)) + D4.map((d, i) => { const q = P([d[0] * 4.5, d[1] * 4.5, 0]); return h.g(on * c1(v.s1 * 8 - 4 - i), T(q[0], q[1] + 10, '15', 28)); }).join('');
        s += h.g(pic, g);
      }

      // 右邊的三角形：底 6，高寫多少
      const tri = (y, ht, c, f) => { const k = 22, a = [X, y - ht * k], d = [X + 3 * k, y]; return h.poly([[X - 3 * k, y], d, a], { fill: f, c, w: 3 }) + h.seg([X, y], a, { c, w: 3, dash: '7 6' }) + h.right([X, y], d, a, { s: 12 }) + T(X + 17, y - ht * k * 0.3, String(ht), 26, { fill: c }) + T(X, y + 28, '6', 26); };
      s += h.g(late(v.q1), T(X, 140, '底面邊長 6', 28) + T(X, 190, '高 4', 28) + T(X, 260, '表面積＝？', 32, { fill: C.pri }));
      s += h.g(late(v.q2), box(110, '1 個正方形', C.okL, C.ok) + T(X, 200, '＋', 30) + box(222, '4 個三角形', C.blueL, C.blue) + T(X, 310, '4 個都一樣大', 24));
      s += h.g(late(v.q3), T(X, 140, '底面', 28) + box(164, '6×6＝36', C.okL, C.ok, 30));
      s += h.g(late(v.q4), tri(150, HT, C.no, C.noL) + box(204, '✗ 6×4÷2＝12', C.noL, C.no) + T(X, 300, '4 在角錐裡面', 26, { fill: C.no }) + T(X, 338, '不是側面的高', 26));
      s += h.g(late(v.q5), T(X, 110, '中間剖開', 28) + T(X, 164, '6÷2＝3', 28) + T(X, 210, '高 4', 28) + T(X, 270, '斜的高＝？', 30, { fill: C.pri }));
      s += h.g(late(v.q6), T(X, 80, '畢氏定理', 28) + h.math(X, 142, '3^{2}＋4^{2}', { size: 32 }) + h.math(X, 192, '＝9＋16＝25', { size: 28 }) + h.math(X, 248, '25＝5×5', { size: 28 }) + box(274, '斜的高＝5', C.priL, C.pri, 28));
      s += h.g(late(v.q7), tri(160, SL, C.pri, C.priL) + box(208, '6×5÷2＝15', C.blueL, C.blue, 28) + box(282, '15×4＝60', C.blueL, C.blue, 28));
      s += h.g(late(v.q8), T(X, 66, '底面＋4 個側面', 26) + box(86, '36＋60＝96', C.okL, C.ok, 30) + T(X, 200, '高用成 4', 26, { fill: C.no }) + box(218, '✗ 36＋48＝84', C.noL, C.no) + T(X, 308, '紅色是少掉的紙', 24) + T(X, 344, '96−84＝12', 28));

      // ── 數一數 ──
      const n9 = late(v.n9);
      if (n9 > 0.01) {
        const cx = [172, 302, 432, 568], rows = [['底面', n => n + ' 邊', 'n 邊'], ['面', n => n + 1, 'n＋1'], ['頂點', n => n + 1, 'n＋1'], ['稜', n => 2 * n, '2n']]; let g = '';
        TX.forEach((n, j) => {
          const { pt, F, E } = pyr(n, 1.5, 3), V = view(cx[j], 158, 38, v.spin + 90 / n, 0.35), w = pt.map(V.P), see = F.map(f => { const a = pt[f[0]], k = cross(sub(pt[f[1]], a), sub(pt[f[2]], a)); return dot(k, V.e) * dot(k, sub(a, [0, 0, 0.8])) > 1e-6; });
          F.forEach((f, i) => { if (see[i]) g += h.poly(f.map(x => w[x]), { fill: C.blueL }); });
          E.forEach(e => { g += h.seg(w[e[0]], w[e[1]], F.some((f, i) => see[i] && f.includes(e[0]) && f.includes(e[1])) ? { w: 2.5 } : { w: 1.8, dash: '5 5' }); });
          w.forEach(p => { g += h.circ(p[0], p[1], 4.5, { fill: C.pri }); });
        });
        g += h.rect(504, 196, 128, 196, { fill: C.priL, rx: 10 }) + T(cx[3], 110, 'n 代表', 24) + T(cx[3], 144, '幾邊都可以', 24);
        rows.forEach(([a, f, z], i) => { const y = 230 + i * 48; if (i) g += h.line(16, y - 34, 626, y - 34, { c: C.mute, w: 1.5 }); g += T(56, y, a, 26) + TX.map((n, j) => T(cx[j], y, String(f(n)), 26)).join('') + T(cx[3], y, z, 28); });
        s += h.g(n9, g);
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
