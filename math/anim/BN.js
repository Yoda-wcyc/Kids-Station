/* anim/BN.js — 🎬 BN 垂直和中垂線（七下 6-1）：P 到直線的 3 條線段，圓規畫弧看出垂直的那條最短；再把 DE 沿中垂線對摺，QD 疊到 QE。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const PA = 13, PB = 12, PC = 15, AB = 5, BC = 9;     // 5-12-13、9-12-15：圖上的長度照比例
  const DE = 10, QM = 12, QM2 = 6, U = 22;             // U：1 格畫幾點
  const P = [290, 56], Y = P[1] + PB * U, A = [P[0] - AB * U, Y], B = [P[0], Y], C = [P[0] + BC * U, Y];
  const M = [240, 316], D = [M[0] - DE / 2 * U, M[1]], E = [M[0] + DE / 2 * U, M[1]];
  const S = {
    id: 'BN', title: '最短的那一條：垂直和中垂線', icon: '📐', H: 382, look: 2,
    key: { PA, PB, PC, DE, U, P, A, B, C, D, E, M },
    v0: { p: 0, s: 0, qm: QM },   // p＝演到第幾步；s＝PA 往 B 靠多少；qm＝Q 離 M 幾格
    steps: [
      { t: 'P 在直線外。從 P 畫 3 條線段到直線：PA＝13、PB＝12、PC＝15。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '圓規的針放在 P，張開 12 畫弧。看起來只碰到直線 1 點，就是 B。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: 'PB 和直線垂直，這條最短。它的長度叫「點到直線的距離」，是 12。', v: { p: 3 }, ms: 2600, lin: ['p'] },
      { t: '錯法：拿斜斜的 PA＝13 當距離。往 B 靠過去還會變短，所以 13 不是最短。', v: { p: 4, s: 1 }, ms: 3400, lin: ['p', 's'] },
      { t: '換一條線段 DE，長 10，中點是 M。過 M 又垂直 DE 的直線，叫 DE 的中垂線。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '沿中垂線對摺。兩邊都是 90°，DM 和 ME 都是 5，所以 D 剛好疊到 E。', v: { p: 6 }, ms: 3400, lin: ['p'] },
      { t: '打開，在中垂線上隨便取一點 Q，再摺一次。Q 沒有動，D 疊到 E，QD 就疊到 QE。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '打開來，QD 和 QE 都是 13。看起來一樣長還不夠，理由是對摺會完全重合。', v: { p: 8 }, ms: 3000, lin: ['p'] },
      { t: 'Q 換個位置，QD 和 QE 一起變短，還是一樣長。中垂線上的每一點都這樣。', v: { p: 9, qm: QM2 }, ms: 3200, lin: ['p', 'qm'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - on(now, 0, 0.06);   // 第 N 步演到 now（0～1）；上一步的東西先退場
      // 彈出來的字，(x, y)＝正中央；parts＝[[字, 顏色], …] 一個字一個顏色，後面可以再空一點
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 + (q[2] || 0) : 0) * z), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      const X = 528, R = PB * U, top = [M[0], 14], K = S.key.C, e = S.key.E, far = d => [P[0] + R * Math.cos(d * Math.PI / 180), P[1] + R * Math.sin(d * Math.PI / 180)];
      const pt = (p, s, dx, dy, c) => h.circ(p[0], p[1], 8, { fill: c || C.ink, c: C.ink, w: 3 }) + pop(p[0] + dx, p[1] + dy, 1, s, 36, c);

      // 前半：P 到直線的三條線段
      const drop = (n, t) => {
        const bad = n === 4, num = n === 2 ? 1 - on(t, 0.02, 0.08) + on(t, 0.72, 0.8) : 1, best = n > 2 ? on(t, 0.06, 0.2) + (n > 3) : 0; let g = h.line(-900, Y, 1540, Y, { w: 7 }) + h.text(590, Y - 16, '直線', { size: 34 });
        [[A, PA, -38], [B, PB, 32], [K, PC, 42]].forEach(([q, len, dx], i) => {
          const k = n > 1 ? 1 : on(t, 0.04 + i * 0.26, 0.2 + i * 0.26), m = h.mix(P, q, 0.5), hot = (i === 1 && best) || (bad && !i), c = i === 1 && best ? C.ok : bad && !i ? C.no : C.blue;
          g += h.g(n < 3 || hot ? 1 : 0.55, h.seg(P, h.mix(P, q, k), { c, w: hot ? 11 : 7 }) + h.g(num, pop(m[0] + dx, m[1], n > 1 ? 1 : on(t, 0.2 + i * 0.26, 0.28 + i * 0.26), String(len), 44, c))) + h.g(n > 1 ? 1 : on(t, 0.17 + i * 0.26, 0.2 + i * 0.26), pt(q, 'ABC'[i], 0, 36));
        });
        if (n === 1) g += pop(X - 8, 60, on(t, 0.86, 1), '哪條最短？', 42);
        if (n === 2) {   // 圓規從左掃到右；掃完，比 12 長出來的部分變紅
          const k = on(t, 0.14, 0.66), d = 145 - 110 * k, a = far(145), b = far(d), u = [(b[0] - P[0]) / R, (b[1] - P[1]) / R], hinge = [P[0] + u[0] * R / 2 - u[1] * 96, P[1] + u[1] * R / 2 + u[0] * 96], op = on(t, 0.06, 0.1) * (1 - on(t, 0.68, 0.74)), red = on(t, 0.74, 0.8);
          g += h.path(`M${a.map(x => h.n(x, 1).replace('−', '-')).join(' ')}A${R} ${R} 0 0 0 ${b.map(x => h.n(x, 1)).join(' ')}`, { c: C.pri, w: 6, op: k > 0 ? 1 : 0 });
          g += h.g(red, h.seg(h.mix(P, A, PB / PA), A, { c: C.no, w: 9 }) + h.seg(h.mix(P, K, PB / PC), K, { c: C.no, w: 9 })) + h.g(on(t, 0.76, 0.82), h.circ(B[0], B[1], 13, { fill: C.ok, c: C.ink, w: 4 }));
          g += h.g(op, [P, b].map((q, i) => h.seg(hinge, q, { w: 15 }) + h.seg(hinge, h.mix(hinge, q, 0.86), { c: i ? C.pri : C.pur, w: 8 })).join('') + h.circ(hinge[0], hinge[1], 15, { fill: C.paper, c: C.ink, w: 4 }));
          g += pop(X - 8, 60, on(t, 0.06, 0.16), '張開 12', 44, C.pri) + pop(X - 8, 118, on(t, 0.84, 0.96), '只碰到 1 點', 40, C.ok);
        }
        if (n > 2) g += h.right(B, P, K, { s: 26, c: C.ok, w: 6, op: n > 3 ? 1 : on(t, 0.22, 0.3) });
        if (n === 3) g += pop(X - 8, 50, on(t, 0.3, 0.42), '垂直 → 最短', 38, C.ok) + pop(X - 8, 116, on(t, 0.6, 0.76), '距離＝12', 50, C.ok);
        if (bad) {   // 斜的線段往 B 靠，一路變短
          const z = E(v.s, 0.24, 0.82), at = q => h.mix(A, B, q);
          [0.25, 0.5, 0.75].forEach(q => { if (z > q && n === N) g += h.seg(P, at(q), { c: C.no, w: 3, dash: '7 8', op: 0.6 }); });
          if (n === N && z > 0 && z < 1) g += h.seg(P, at(z), { c: C.no, w: 9 }) + h.circ(at(z)[0], Y, 10, { fill: C.no, c: C.ink, w: 4 });
          g += h.arrow([A[0], Y - 20], [A[0] + 84 * z, Y - 20], { c: C.no, w: 6, s: 16 });
          g += pop(X - 8, 50, on(t, 0.06, 0.16), '距離 13 ✗', 46, C.no) + pop(X - 8, 116, on(t, 0.8, 0.94), '還會變短', 44, C.no);
        }
        return g + pt(P, 'P', 30, -24);
      };

      // 後半：一張紙沿中垂線對摺，左半橘、右半藍
      const fold = (n, t) => {
        const f = n === 6 ? E(t, 0.34, 0.8) : n === 7 ? (t < 0.5 ? 1 - E(t, 0.04, 0.24) : E(t, 0.6, 0.86)) : n === 8 ? 1 - E(t, 0.04, 0.4) : 0;   // f＝摺了多少
        const ax = n > 5 ? 1 : E(t, 0.5, 0.74), Q = [M[0], M[1] - (n === N ? v.qm : QM) * U], F = p => h.refl(p, M, top, f), d = F(D), W = 180, H0 = 12, H1 = 370, flat = f < 0.02;
        const half = (tf, fill, op) => h.path('M' + [[M[0], H0], [M[0] + W, H0], [M[0] + W, H1], [M[0], H1]].map(p => tf(p).map(x => x.toFixed(1)).join(' ')).join('L'), { fill, c: C.ink, w: 4, op });   // 半張紙，中間不畫邊
        let g = half(p => p, C.paper, 1) + half(p => h.refl(p, M, top), C.paper, n > 5 ? 0 : 1) + half(q => F(h.refl(q, M, top)), C.priL, ax);
        if (!flat) g += h.rect(M[0] - W, H0, W, H1 - H0, { c: C.mute, w: 3, dash: '9 9' });
        const de = n > 5 ? 1 : E(t, -0.06, 0.1), sq = n > 5 ? 1 : on(t, 0.76, 0.84);
        g += h.line(M[0], H1, M[0], H1 - (H1 - 14) * ax, { c: C.pur, w: 6, dash: '14 10', op: ax > 0 ? 1 : 0 }) + h.g(sq, h.right(M, e, top, { s: 24, c: C.pur, w: 5 }) + (Math.abs(f - 0.5) > 0.1 ? h.right(M, d, top, { s: 24, c: C.pur, w: 5 }) : ''));
        g += h.seg(M, h.mix(M, e, de), { c: C.blue, w: 6 }) + h.seg(M, h.mix(M, d, de), { c: C.pri, w: 6 });
        const side = (k, s, y, dx, z) => pop(M[0] + dx, y, k, s, z, C.blue) + (flat ? pop(M[0] - dx, y, k, s, z, C.pri) : '');   // 左右一樣的數字；左半摺起來的時候先收
        if (n > 6) {   // Q 在摺線上，不會動
          const q = n > 7 ? 1 : on(t, 0.28, 0.36), k = n > 7 ? 1 : E(t, 0.38, 0.54);
          if (n === 9) { const o = [M[0], M[1] - QM * U]; g += h.g(0.55, h.seg(o, e, { c: C.blue, w: 4, dash: '8 9' }) + h.seg(o, D, { c: C.pri, w: 4, dash: '8 9' }) + h.circ(o[0], o[1], 6, { fill: C.pur })); }
          if (k > 0) g += h.seg(Q, h.mix(Q, e, k), { c: C.blue, w: 8 }) + h.seg(Q, h.mix(Q, d, k), { c: C.pri, w: 8, dash: f > 0.97 ? '14 14' : '' });
          if (q > 0) g += h.circ(Q[0], Q[1], 10, { fill: C.pur, c: C.ink, w: 4 }) + pop(Q[0] + 34, Q[1] - 8, q, 'Q', 38, C.pur);
        }
        if (n === 5) g += pop(M[0], 282, on(t, 0.24, 0.32) * (1 - on(t, 0.42, 0.48)), '10', 44) + pop(M[0] + 66, 44, on(t, 0.8, 0.92), '中垂線', 36, C.pur);
        if (n === 6) g += side(on(t, 0.06, 0.18), '5', 288, 62, 40);
        if (n === 8) g += side(on(t, 0.42, 0.54), '13', 176, 96, 46);
        if (n === 9) g += h.tick(Q, e, 2, { s: 14 }) + h.tick(Q, D, 2, { s: 14 });
        // D 的名字：摺的途中先收，疊到 E 以後寫在 E 的右上角
        g += h.g(on(de, 0.8, 1), h.circ(e[0], e[1], 8, { fill: C.blue, c: C.ink, w: 3 }) + pop(e[0], 348, 1, 'E', 36, C.blue) + h.circ(d[0], d[1], 8, { fill: C.pri, c: C.ink, w: 3 }) + (f < 0.1 ? pop(d[0], 348, 1, 'D', 36, C.pri) : pop(d[0] + 32, d[1] - 22, on(f, 0.93, 1), 'D', 36, C.pri)));
        g += h.g(n > 5 ? 1 : on(t, 0.36, 0.42), h.circ(M[0], M[1], 8, { fill: C.ink }) + pop(M[0] + 28, 346, 1, 'M', 36));
        const say = (y, a, s, c, z) => pop(X, y, on(t, a, a + 0.12), s, z || 40, c);
        if (n === 5) g += say(80, 0.06, 'DE＝10') + say(150, 0.38, 'M 是中點') + say(220, 0.8, '垂直 DE', C.pur);
        if (n === 6) g += say(80, 0.06, '都是 90°', C.pur) + say(150, 0.16, 'DM＝ME') + say(244, 0.84, 'D 疊到 E', C.ok, 44);
        if (n === 7) g += say(80, 0.3, 'Q 沒有動', C.pur) + say(150, 0.84, 'D 疊到 E') + say(244, 0.88, 'QD 疊到 QE', C.ok, 36);
        if (n === 8) g += say(100, 0.52, 'QD＝QE', C.ok, 50) + say(210, 0.74, '對摺') + say(262, 0.8, '完全重合');
        if (n === 9) g += say(80, 0.06, '一起變短') + say(170, 0.6, 'QD＝QE', C.ok, 50) + say(260, 0.84, '每一點都一樣', C.pur, 34);
        return g;
      };
      const stage = (n, t) => n < 5 ? drop(n, t) : fold(n, t);
      const s = h.band(0, C.blueL);
      return s + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: 'Q 在 DE 的中垂線上，QD＝2x＋3、QE＝11。x 是多少？', calc: { f: 'bisect', a: 2, b: 3, c: 11 }, fields: [{ lab: 'x＝', t: 'num', neg: 1 }], ans: [4],
        why: 'Q 在中垂線上，所以 QD＝QE：2x＋3＝11，2x＝8，x＝4。寫 7 是把 3 加過去，(11＋3)÷2；寫 8 是算到 2x＝8，忘了再除以 2。' },
      { q: 'P 在直線 L 外，A、B、C 都在 L 上。PA＝17、PB＝15、PC＝25，而且 PB⊥L。P 到 L 的距離是多少？', calc: { f: 'dist', all: [17, 15, 25], ab: 8, bc: 20 }, opts: ['17', '25', '15'], ans: 2,
        why: '垂直的那條才是距離，PB⊥L，所以是 15，也是三條裡最短的。17 是拿斜的 PA 來當；25 也是斜的，還是最長的那條。' },
      { q: 'Q 在 DE 的中垂線上，中垂線和 DE 交在 M。DM＝6、QD＝10，三角形 QDE 的周長是多少？', calc: { f: 'peri', dm: 6, qd: 10 }, opts: ['26', '32', '22', '16'], ans: 1,
        why: 'QE＝QD＝10，DE 是 DM 的 2 倍，也就是 12。周長是 10＋10＋12＝32。26 是把 DE 只算一半 6；22 是漏了 QE；16 只加了 10 和 6。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BN = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
