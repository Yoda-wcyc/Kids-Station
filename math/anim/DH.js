/* anim/DH.js — 🎬 DH 切線（九上 2-1）：直線往外移，交點 2 → 1 → 0；切點是切線上離圓心最近的點，所以半徑垂直切線；圓外一點 P，半徑 9、OP＝15，切線段 PA＝PB＝12。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。DG～DJ 同一套顏色：半徑＝綠、弦和切線＝藍、圓心到線（點）的距離＝橘、弧和圓心角＝橘、圓周角＝紫。 */
(function (G) {
  'use strict';
  const R = 9, OP = 15, PA = Math.sqrt(OP * OP - R * R), WR = OP * OP + R * R;   // 半徑、OP；WR＝把 OP 當成股的錯法
  const U = 15, O = [156, 200], P = [O[0] + OP * U, O[1]], TH = Math.acos(R / OP);  // 1 公分畫幾點；TH＝∠AOP
  const A = [O[0] + R * U * Math.cos(TH), O[1] - R * U * Math.sin(TH)], B = [A[0], 2 * O[1] - A[1]], DEG = TH * 180 / Math.PI;
  const K = [170, 200, 120], CASE = [0.5, 1, 1.5];   // 前半的圓：圓心 x、y、半徑；三種距離是半徑的幾倍
  const S = {
    id: 'DH', title: '切線：垂直半徑、兩條等長', icon: '🚲', H: 396, look: 2,
    key: { r: R, op: OP, pa: PA, wr: WR, u: U, o: O, pt: P, k: K, cs: CASE },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '直線往外移，跟圓先碰到 2 點，再剩 1 點，最後 0 點。只碰 1 點的直線叫切線，那一點叫切點。', v: { p: 1 }, ms: 5000, lin: ['p'] },
      { t: '比一比圓心到直線的距離：比半徑短，碰 2 點；跟半徑一樣，碰 1 點；比半徑長，碰不到。', v: { p: 2 }, ms: 4600, lin: ['p'] },
      { t: '切線上只有切點 T 在圓上，別的點 Q 都在圓外。OQ 比半徑長，所以 OT 是最短的。', v: { p: 3 }, ms: 3800, lin: ['p'] },
      { t: '圓心到直線，最短的那一段一定垂直直線。所以 OT 垂直切線，直角就在切點 T。', v: { p: 4 }, ms: 2800, lin: ['p'] },
      { t: '換成圓外一點 P，半徑 9，OP＝15。PA 剛好碰到圓，A 是切點，切線段 PA 有多長？', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '用 15^{2}＋9^{2}＝306，算出約 17.5，錯了！直角在 A，OP 是斜邊，PA 不可能比它長。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '斜邊是 15，所以用減的：15^{2}−9^{2}＝144。PA＝√{144}＝12。', v: { p: 7 }, ms: 3000, lin: ['p'] },
      { t: '另一條切線 PB 呢？OA＝OB、OP 共用、都有直角，兩個三角形全等，所以 PA＝PB＝12。', v: { p: 8 }, ms: 4200, lin: ['p'] },
      { t: '四邊形 OAPB 的四個角共 360°，兩個直角用掉 180°。剩下的 ∠P＋∠AOB＝180°。', v: { p: 9 }, ms: 4800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, X = 524;   // 第 N 步演到 t（0～1）；X＝右邊那欄字的中央
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => (/[{]/.test(s) ? h.math : h.text)(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c) => pop(X, y, at(t, a, a + 0.09), s, z, c);
      const box = (y, a, s, c, z = 40) => h.pop(X, y, at(t, a, a + 0.09), h.rect(-106, -34, 212, 68, { fill: C.paper, c: C[c], w: 5, rx: 16 }) + h.text(0, z * 0.36, s, { size: z, fill: C[c] }));
      const zoom = s => h.g(1, s, 'translate(-46 -60) scale(1.3)'), Z = p => [p[0] * 1.3 - 46, p[1] * 1.3 - 60];   // 第 1、3、4 步放大畫；Z＝放大後在哪裡
      const disc = (c, r) => h.circ(c[0], c[1], r, { fill: C.paper, c: C.ink, w: 4 });
      // 直的線 x＝圓心＋k 倍半徑，畫出跟圓的交點
      const hits = (c, r, k) => { const e = Math.sqrt(Math.max(0, 1 - k * k)) * r, x = c[0] + k * r; return k > 1.001 ? '' : h.circ(x, c[1] - e, 8, { fill: C.pur, c: C.ink, w: 2 }) + (e > 0.5 ? h.circ(x, c[1] + e, 8, { fill: C.pur, c: C.ink, w: 2 }) : ''); };
      let s = h.band(0, C.blueL);

      if (N === 1) {   // 直線往外移，每一站停一下
        const k = t < 0.36 ? h.lerp(0.1, CASE[0], E(t, 0, 0.2)) : t < 0.7 ? h.lerp(CASE[0], CASE[1], E(t, 0.36, 0.52)) : h.lerp(CASE[1], CASE[2], E(t, 0.72, 0.88)), x = K[0] + k * K[2], T = Z([K[0] + K[2], K[1]]);
        // 直線走掉後，切線的位置留一條淡線和切點；右邊換「碰到 0 點」當主角
        const gone = at(t, 0.72, 0.76), tan = at(t, 0.54, 0.6), old = a => 1 - 0.4 * at(t, a, a + 0.05), cap = at(t, 0.84, 0.93);
        s += zoom(disc(K, K[2]) + h.circ(K[0], K[1], 5) + h.g(gone * 0.6, h.line(K[0] + K[2], 52, K[0] + K[2], 348, { c: C.blue, w: 7, dash: '12 11' })) + h.line(x, 52, x, 348, { c: C.blue, w: 7 }) + (gone > 0 ? h.circ(K[0] + K[2], K[1], 7, { fill: C.pur, c: C.ink, w: 2 }) : '') + hits(K, K[2], k));
        s += pop(146, 200, 1, 'O', 36) + pop(T[0] - 58, T[1], tan, '切點', 38, C.pur) + pop(T[0] - 44, 372, tan, '切線', 36, C.blue);
        return s + h.g(old(0.52), pop(528, 84, at(t, 0.2, 0.29), '碰到 2 點', 40)) + h.g(old(0.72), pop(528, 180, at(t, 0.54, 0.63), '碰到 1 點', 40, t > 0.72 ? C.ink : C.blue)) + h.pop(528, 296, cap, h.rect(-100, -36, 200, 72, { fill: C.paper, c: C.ink, w: 5, rx: 16 }) + h.text(0, 15, '碰到 0 點', { size: 40 }));
      }

      if (N === 2) {   // 橘色的距離跟綠色的半徑疊在一起比
        CASE.forEach((k, i) => {
          const c = [86 + i * 206, 184], r = 68, x = c[0] + k * r, m = c[0] + 12, a = 0.2 + i * 0.22, d = E(t, a, a + 0.08), rot = 90 * (1 - E(t, a + 0.09, a + 0.17)), e = h.rot([c[0] + r, c[1]], c, rot), q = at(t, a + 0.17, a + 0.23);
          s += h.g(at(t, i * 0.05 - 0.04, i * 0.05 + 0.03), disc(c, r) + h.line(x, 80, x, 288, { c: C.blue, w: 7 }) + (d > 0 ? h.line(c[0], c[1], h.lerp(c[0], x, d), c[1], { c: C.pri, w: 15 }) : '') + h.seg(c, e, { c: C.ok, w: 6 }) + h.circ(c[0], c[1], 6) + hits(c, r, k) + pop(m, 42, 1, ['2 點', '1 點', '0 點'][i], 40));
          s += pop(m - 53, 342, q, '距離', 32, C.pri) + pop(m, 342, q, '＜＝＞'[i], 32) + pop(m + 53, 342, q, '半徑', 32, C.ok);
        });
        return s;
      }

      if (N === 3 || N === 4) {   // Q 在切線上跑，橘色＝比半徑多出來的；第 4 步 Q 滑回 T
        const T = [K[0] + K[2], K[1]], q = N === 3 ? h.lerp(-1, 1, E(t, 0, 0.76)) : 1 - E(t, 0, 0.4), Q = [T[0], T[1] + q * 132], e = h.mix(K, Q, K[2] / h.dist(K, Q)), zT = Z(T), zQ = Z(Q);
        s += zoom(disc(K, K[2]) + h.line(T[0], 52, T[0], 348, { c: C.blue, w: 7 }) + (Math.abs(q) > 0.05 ? h.seg(K, e, { c: C.mute, w: 6 }) + h.seg(e, Q, { c: C.pri, w: 10 }) + h.circ(Q[0], Q[1], 8, { fill: C.pri, c: C.ink, w: 2 }) : '') + h.right(T, K, [T[0], 60], { s: 26, w: 4, op: N === 4 ? at(t, 0.46, 0.52) : 0 }) + h.seg(K, T, { c: C.ok, w: 8 }) + h.circ(T[0], T[1], 8, { fill: C.ok, c: C.ink, w: 2 }) + h.circ(K[0], K[1], 5));
        s += pop(146, 200, 1, 'O', 36) + pop(zT[0] + 28, zT[1], 1, 'T', 36, C.ok) + (Math.abs(q) > 0.28 ? pop(zQ[0] + 30, zQ[1] - 6 * Math.sign(q), 1, 'Q', 36, C.pri) : '');
        return s + (N === 3 ? say(84, 0.04, 'OT＝半徑', 40, C.ok) + say(146, 0.3, 'OQ 多一截', 38, C.pri) + box(300, 0.8, 'OT 最短', 'ok') : say(84, 0.4, '最短的那段', 40) + say(142, 0.52, '一定垂直', 40) + box(300, 0.68, 'OT⊥切線', 'ok'));
      }

      // 圓外一點 P
      const r = R * U, tri = (Y, o) => h.poly([O, Y, P], Object.assign({ fill: C.priL }, o)), rt = (Y, op) => h.right(Y, O, P, { s: 22, w: 4, op });
      const blue = Y => h.seg(P, Y, { c: C.blue, w: 8 }), green = Y => h.seg(O, Y, { c: C.ok, w: 8 });
      s += disc(O, r);
      if (N === 9) s += h.poly([O, A, P, B], { fill: C.paper });
      if (N === 7) s += tri(A, { op: at(t, 0, 0.1) });
      if (N === 8) { const k = E(t, 0, 0.3); s += tri(A) + tri(h.refl(A, O, P, k), { c: k < 1 ? C.pri : 'none', w: 4 }); }   // 上面的三角形對 OP 翻下來
      if (N === 5) {   // 直線繞著 P 轉，剛好碰到圓；半徑也轉過去
        const k = E(t, 0.24, 0.6), th = Math.atan2(O[1] - A[1], P[0] - A[0]) + (1 - k) * 0.42, L = PA * U + 70, m = h.rot([O[0] + r, O[1]], O, h.lerp(90, -DEG, k)), done = t > 0.6, go = at(t, 0.2, 0.24);
        s += h.seg(P, [P[0] - L * Math.cos(th), P[1] - L * Math.sin(th)], { c: C.blue, w: 4, op: go }) + (done ? blue(A) + rt(A, at(t, 0.7, 0.75)) : '') + h.seg(O, h.mix(O, P, E(t, 0, 0.16)), { c: C.pri, w: 8 }) + green(m) + h.circ(m[0], m[1], 7, { fill: C.ok, op: done ? 0 : 1 });
        s += (t < 0.24 ? pop(130, 268, 1, '9', 38, C.ok) : pop(172, 138, at(t, 0.62, 0.7), '9', 38, C.ok)) + pop(322, 116, at(t, 0.8, 0.88), '？', 42, C.blue);
      } else s += blue(A) + green(A) + (N < 9 ? h.seg(O, P, { c: C.pri, w: 8 }) : '') + rt(A) + (N < 9 ? pop(172, 138, 1, '9', 38, C.ok) : '');
      if (N === 9 || N === 8 && t > 0.3) s += blue(B) + green(B) + rt(B) + h.circ(B[0], B[1], 7) + pop(243, 338, 1, 'B', 36);
      s += h.circ(O[0], O[1], 7) + h.circ(P[0], P[1], 7) + pop(130, 200, 1, 'O', 36) + pop(402, 178, 1, 'P', 36) + (N > 5 || t > 0.6 ? h.circ(A[0], A[1], 7) + pop(243, 62, 1, 'A', 36) : '');
      if (N < 8) s += pop(222, 230, N === 5 ? at(t, 0.14, 0.22) : 1, N === 6 || N === 7 ? '斜邊 15' : '15', 34, C.pri);
      if (N === 5) s += say(110, 0.8, '切線段', 42, C.blue) + say(172, 0.88, 'PA＝？', 48, C.blue);
      if (N === 6) {   // 17.5 的棒子先沿著 PA 量，再放平跟斜邊比
        const L = Math.sqrt(WR) * U * E(t, 0, 0.24), k = E(t, 0.34, 0.58), a = (180 + (90 - DEG) * (1 - k)) * Math.PI / 180, p = [P[0], P[1] + 64 * k], done = at(t, 0.58, 0.64);
        s += h.line(O[0], O[1] + 8, O[0], p[1], { w: 3, dash: '6 7', op: done }) + h.line(P[0], P[1] + 8, P[0], p[1], { w: 3, dash: '6 7', op: done }) + h.line(p[0], p[1], p[0] + L * Math.cos(a), p[1] + L * Math.sin(a), { c: C.no, w: 11 }) + pop(186, 296, done, '17.5', 38, C.no);
        s += say(50, 0.02, '15^{2}＋9^{2}', 44) + say(104, 0.12, `＝${WR}`, 44) + say(284, 0.24, 'PA 約 17.5 ✗', 34, C.no) + say(346, 0.68, '比斜邊還長', 40, C.no);
      }
      if (N === 7) s += pop(326, 118, at(t, 0.7, 0.78), String(PA), 42, C.blue) + say(50, 0.06, '15^{2}−9^{2}', 44) + say(104, 0.18, `＝${OP * OP - R * R}`, 44) + say(272, 0.42, `PA＝√{${OP * OP - R * R}}`, 40, C.blue) + box(344, 0.7, `PA＝${PA}`, 'blue');
      if (N === 8) s += pop(326, 118, 1, String(PA), 42, C.blue) + pop(326, 288, at(t, 0.84, 0.92), String(PA), 42, C.blue) + say(44, 0.32, 'OA＝OB', 38, C.ok) + say(96, 0.44, 'OP 共用', 38, C.pri) + say(148, 0.56, '都有直角', 38) + say(270, 0.7, '全等', 48) + box(344, 0.84, `PA＝PB＝${PA}`, 'blue', 32);
      if (N === 9) {   // 兩個角一個一個搬到右邊，拼成一直線
        const z = [X, 262], a = E(t, 0.34, 0.54), b = E(t, 0.58, 0.76), arcTo = (p, k) => { const m = h.mix(p, z, k); return [m[0], m[1] + 95 * Math.sin(Math.PI * k)]; }, wo = arcTo(O, a), wp = h.mix(P, z, b), on = at(t, 0.24, 0.3), o1 = { fill: C.priL, c: C.pri, w: 5 }, o2 = { fill: C.purL, c: C.pur, w: 5 };
        s += h.wedge(O[0], O[1], 44, -DEG, 2 * DEG, Object.assign({ op: on }, o1)) + h.wedge(P[0], P[1], 44, 90 + DEG, 180 - 2 * DEG, Object.assign({ op: on }, o2));
        if (a > 0) s += h.wedge(wo[0], wo[1], h.lerp(44, 84, a), h.lerp(-DEG, -2 * DEG, a), 2 * DEG, o1);
        if (b > 0) s += h.wedge(wp[0], wp[1], h.lerp(44, 84, b), h.lerp(90 + DEG, 180, b), 180 - 2 * DEG, o2);
        s += pop(510, 48, at(t, 0, 0.09), '四個角 360°', 36) + pop(510, 104, at(t, 0.14, 0.23), '兩個直角 180°', 32) + pop(448, 306, at(t, 0.8, 0.89), '∠P', 32, C.pur) + pop(498, 306, at(t, 0.8, 0.89), '＋', 32) + pop(572, 306, at(t, 0.8, 0.89), '∠AOB', 32, C.pri) + say(358, 0.8, '＝180°', 44);
      }
      return s;
    },
    prac: [
      { q: '圓 O 的半徑是 8，圓外一點 P，OP＝17。從 P 畫切線碰到圓，切線段有多長？', calc: { f: 'tan', r: 8, op: 17 }, opts: ['15', '9', '√{353}'], ans: 0,
        why: '直角在切點，OP 是斜邊：17^{2}−8^{2}＝225，√{225}＝15。9 是直接用 17−8；√{353} 是把 OP 當成股，用 17^{2}＋8^{2}，算出來比斜邊還長。' },
      { q: 'PA、PB 是圓 O 的兩條切線，A、B 是切點。∠P＝50°，∠AOB 是幾度？', calc: { f: 'quad', p: 50 }, opts: ['50°', '100°', '130°'], ans: 2,
        why: '四邊形 OAPB 裡 ∠A、∠B 都是 90°，所以 ∠AOB＝360°−90°−90°−50°＝130°。50° 是以為 ∠P 和 ∠AOB 一樣大；100° 是直接乘 2，它們是加起來 180°，不是 2 倍。' },
      { q: '圓的半徑是 6 公分，圓心到直線的距離也是 6 公分。直線和圓有幾個交點？', calc: { f: 'hits', r: 6, d: 6 }, opts: ['0 個', '1 個', '2 個'], ans: 1,
        why: '距離和半徑一樣長，剛好碰到 1 點，這條直線是切線。0 個要距離比半徑長才會；2 個要距離比半徑短，直線才會穿過圓。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DH = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
