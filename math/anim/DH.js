/* anim/DH.js — 🎬 DH 切線（九上 2-1）：直線往外移，交點 2 → 1 → 0；切點是切線上離圓心最近的點，所以半徑垂直切線；圓外一點 P，半徑 9、OP＝15，切線段 PA＝PB＝12。
   顏色跟 DE、DF、DG 同一套：直角記號＝黑色，斜邊（OP）＝橘色，兩股＝綠（半徑）、藍（切線段）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const R = 9, OP = 15, PA = Math.sqrt(OP * OP - R * R), WR = OP * OP + R * R;   // 半徑、OP；WR＝把 OP 當成股的錯法
  const U = 15, O = [156, 200], P = [O[0] + OP * U, O[1]], TH = Math.acos(R / OP);  // 1 公分畫幾點；TH＝∠AOP
  const A = [O[0] + R * U * Math.cos(TH), O[1] - R * U * Math.sin(TH)], DEG = TH * 180 / Math.PI;
  const K = [170, 200, 120], CASE = [0.5, 1, 1.5];   // 前半的圓：圓心 x、y、半徑；三種距離是半徑的幾倍
  const S = {
    id: 'DH', title: '切線：垂直半徑、兩條等長', icon: '🚲', H: 404,
    key: { r: R, op: OP, pa: PA, wr: WR, u: U, o: O, pt: P, k: K, cs: CASE },
    // p＝第幾張圖：1 直線往外移、2 比距離、3 切點最近、4 圓外一點
    v0: { p: 1, m: 0, d: 0, q: -1, r: 0, s: 0, x: 0, y: 0, b: 0, a: 0 },
    steps: [
      { t: '直線往外移，跟圓先碰到 2 點，再剩 1 點，最後 0 點。只碰 1 點的直線叫切線，那一點叫切點。', v: { m: 3 }, ms: 4800, lin: ['m'] },
      { t: '比一比圓心到直線的距離：比半徑短，碰 2 點；跟半徑一樣，碰 1 點；比半徑長，碰不到。', v: { p: 2, d: 1 }, ms: 2800 },
      { t: '切線上只有切點 T 在圓上，別的點 Q 都在圓外。OQ 比半徑長，所以 OT 是最短的。', v: { p: 3, q: 1 }, ms: 3600 },
      { t: '圓心到直線，最短的那一段一定垂直直線。所以 OT 垂直切線，直角就在切點 T。', v: { r: 1, q: 0 }, ms: 2000 },
      { t: '換成圓外一點 P，半徑 9，OP＝15。PA 剛好碰到圓，A 是切點，切線段 PA 有多長？', v: { p: 4, s: 1 }, ms: 3200 },
      { t: '用 15^{2}＋9^{2}＝306，算出約 17.5，錯了！直角在 A，OP 是斜邊，PA 不可能比它長。', v: { x: 1 }, ms: 1600 },
      { t: '斜邊是 15，所以用減的：15^{2}−9^{2}＝144。PA＝√{144}＝12。', v: { x: 0, y: 1 }, ms: 1500 },
      { t: '另一條切線 PB 呢？OA＝OB、OP 共用、都有直角，兩個三角形全等，所以 PA＝PB＝12。', v: { y: 0, b: 1 }, ms: 2600 },
      { t: '四邊形 OAPB 的四個角共 360°，兩個直角用掉 180°。剩下的 ∠P＋∠AOB＝180°。', v: { a: 1 }, ms: 2800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2), X = 516;
      const T = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      const box = (y, s, k, size, op) => h.g(op == null ? 1 : op, h.rect(X - 112, y, 224, 58, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + 29 + (size || 28) * 0.36, s, size || 28));
      // 直的線 x＝圓心＋t 倍半徑，畫出跟圓的交點
      const hits = (c, r, t) => { const e = Math.sqrt(Math.max(0, 1 - t * t)) * r, x = c[0] + t * r; return t > 1.001 ? '' : h.circ(x, c[1] - e, 8, { fill: C.no }) + (e > 0.5 ? h.circ(x, c[1] + e, 8, { fill: C.no }) : ''); };
      let s = '';

      // ── 1 往外移：每一站停一下 ──
      if (on(1) > 0.01) {
        const j = Math.min(2, Math.floor(v.m)), f = Math.min(1, v.m - j), t = h.lerp(j ? CASE[j - 1] : 0.15, CASE[j], c1(f * 1.7)), stop = i => c1((v.m - i) * 5 - 3), x = K[0] + t * K[2];
        let g = h.circ(K[0], K[1], K[2], { fill: C.paper, c: C.ink, w: 3 }) + h.circ(K[0], K[1], 5) + T(K[0], K[1] + 32, 'O', 24) + h.line(x, 20, x, 384, { c: C.blue, w: 5 }) + hits(K, K[2], t);
        g += T(X, 116, '碰到 2 點', 28, { op: stop(0) }) + h.g(stop(1), box(150, '1 點＝切線', 'blue', 30)) + T(X, 264, '0 點，碰不到', 28, { op: stop(2) });
        s += h.g(on(1), g);
      }

      // ── 2 比距離：三個小圖 ──
      if (on(2) > 0.01) {
        const r = 68, e = v.p > 1.99 ? late(v.d) : 0; let g = '';
        CASE.forEach((t, i) => {
          const c = [86 + i * 206, 158], x = c[0] + t * r;
          g += h.circ(c[0], c[1], r, { fill: C.paper, c: C.ink, w: 3 }) + h.line(x, 58, x, 258, { c: C.blue, w: 4 }) + h.line(c[0], c[1], c[0], c[1] + r, { c: C.ok, w: 5 }) + h.line(c[0], c[1], h.lerp(c[0], x, e), c[1], { c: C.pur, w: 6 }) + h.right([x, c[1]], [x, c[1] - 40], c, { s: 12, op: e }) + h.circ(c[0], c[1], 5) + hits(c, r, t);
          g += T(c[0] + 12, 40, ['碰 2 點', '碰 1 點', '碰不到'][i], 26) + T(c[0] + 12, 306, '距離' + '＜＝＞'[i] + '半徑', 26, { op: e });
        });
        g += h.line(126, 362, 166, 362, { c: C.pur, w: 6 }) + T(178, 371, '圓心到直線的距離', 24, { anchor: 'start', fill: C.pur }) + h.line(436, 362, 476, 362, { c: C.ok, w: 6 }) + T(488, 371, '半徑', 24, { anchor: 'start', fill: C.ok });
        s += h.g(on(2), g);
      }

      // ── 3 切點最近 → 垂直 ──
      if (on(3) > 0.01) {
        const t = [K[0] + K[2], K[1]], q = v.p > 2.99 ? v.q : v.q, Q = [t[0], t[1] + q * 140], L = h.dist(K, Q), e = h.mix(K, Q, K[2] / L), o = v.r > 0 ? c1(1 - v.r * 1.6) : 1, away = Math.abs(q) > 0.06 ? 1 : 0;
        let g = h.circ(K[0], K[1], K[2], { fill: C.paper, c: C.ink, w: 3 }) + h.line(t[0], 20, t[0], 384, { c: C.blue, w: 5 });
        g += h.g(o * away, h.seg(K, e, { c: C.mute, w: 4 }) + h.seg(e, Q, { c: C.no, w: 7 }) + h.circ(Q[0], Q[1], 8, { fill: C.no }) + T(Q[0] + 28, Q[1] + 9, 'Q', 26, { fill: C.no }));
        g += h.seg(K, t, { c: C.ok, w: 5 }) + h.circ(t[0], t[1], 7, { fill: C.ok }) + T(t[0] - 24, t[1] - 14, 'T', 26, { fill: C.ok, op: off(v.r) }) + T(t[0] + 26, t[1] + 9, 'T', 26, { fill: C.ok, op: late(v.r) }) + h.circ(K[0], K[1], 5) + T(K[0] - 20, K[1] + 9, 'O', 24) + h.right(t, K, [t[0], 20], { s: 22, w: 3.5, op: late(v.r) });
        g += h.g(off(v.r), T(X, 104, 'OT＝半徑', 28, { fill: C.ok }) + T(X, 164, 'OQ 多出紅色', 28, { fill: C.no }) + box(200, 'OT 最短', 'ok', 30));
        g += h.g(late(v.r), T(X, 104, '最短的一段', 28) + T(X, 150, '就是垂線', 28) + box(190, 'OT⊥切線', 'ok', 32));
        s += h.g(on(3), g);
      }

      // ── 4 圓外一點 P ──
      if (on(4) > 0.01) {
        const t = v.p > 3.99 ? late(v.s) : 0, r = R * U, th = Math.atan2(O[1] - A[1], P[0] - A[0]), an = th + (1 - t) * 0.42, len = PA * U + 60, ray = [P[0] - len * Math.cos(an), P[1] - len * Math.sin(an)], B = h.refl(A, O, P), b = late(v.b), ends = c1(t * 8 - 7), one = off(v.a);
        let g = h.circ(O[0], O[1], r, { fill: C.paper, c: C.ink, w: 3 });
        g += h.poly([O, A, P], { fill: C.purL, op: Math.max(late(v.x), late(v.y), b) * one }) + h.poly([O, A, P, B], { fill: C.purL, op: late(v.a) });
        const F = h.refl(A, O, P, c1(v.b * 1.25)); g += h.poly([O, F, P], { fill: C.purL, c: C.pur, w: 2, op: v.b > 0.01 ? one : 0 });   // 上面的三角形對 OP 翻下來
        g += h.seg(P, ray, { c: C.blue, w: 3, op: off(v.x) * off(v.y) * off(v.b) }) + h.seg(P, A, { c: C.blue, w: 6, op: ends }) + h.seg(O, A, { c: C.ok, w: 5, op: ends }) + h.seg(O, P, { c: C.pri, w: 5 }) + h.right(A, O, P, { op: ends });
        g += h.g(b, h.seg(P, B, { c: C.blue, w: 6 }) + h.seg(O, B, { c: C.ok, w: 5 }) + h.right(B, O, P));
        g += h.circ(O[0], O[1], 5) + h.circ(P[0], P[1], 5) + h.circ(A[0], A[1], 6, { op: ends }) + h.circ(B[0], B[1], 6, { op: b });
        g += T(O[0] - 20, O[1] + 9, 'O', 24) + T(P[0] + 4, P[1] + 34, 'P', 24) + T(A[0] + 8, A[1] - 14, 'A', 24, { op: ends }) + T(B[0] + 8, B[1] + 32, 'B', 24, { op: b });
        const na = [O[0] + (A[0] - O[0]) / 2 - 20, O[1] - (O[1] - A[1]) / 2 + 2], pa = [(A[0] + P[0]) / 2 + 20, (A[1] + P[1]) / 2 - 10];
        g += h.g(one, T(na[0], na[1], String(R), 26, { fill: C.ok, op: ends }) + T((O[0] + P[0]) / 2 - 44, O[1] + (v.b > 0.01 ? -12 : 32), v.x > 0.5 ? '斜邊 15' : String(OP), 26, { fill: C.pri, op: v.b > 0.01 ? late(v.b) * off(v.a) : v.x > 0.01 && v.x < 0.99 ? Math.abs(v.x * 2 - 1) : c1(1 - v.b * 4) }));
        g += T(pa[0], pa[1], '？', 28, { fill: C.blue, op: ends * off(v.y) * off(v.b) }) + T(pa[0], pa[1], String(PA), 28, { fill: C.blue, op: Math.max(late(v.y), b) * one }) + T(pa[0], 2 * O[1] - pa[1] + 20, String(PA), 28, { fill: C.blue, op: b * one });
        // 錯法：17.5 跟斜邊 15 比長短（同一個比例）
        const w = late(v.x); g += h.g(w, h.rect(20, 344, OP * U * w, 20, { fill: C.priL, c: C.pri }) + T(28 + OP * U * w, 362, '15', 24, { anchor: 'start', fill: C.pri }) + h.rect(20, 374, Math.sqrt(WR) * U * w, 20, { fill: C.noL, c: C.no }) + T(28 + Math.sqrt(WR) * U * w, 393, '17.5', 24, { anchor: 'start', fill: C.no }));
        // 兩個角搬到右邊，拼成一直線
        const mv = c1(v.a * 2 - 1), z = [X, 306], wo = h.mix(O, z, mv), wp = h.mix(P, z, mv), rr = 74, turn = mv;
        if (v.a > 0.01) g += h.wedge(O[0], O[1], 44, -DEG, 2 * DEG, { fill: C.okL, c: C.ok, w: 3, op: c1(v.a * 3) }) + h.wedge(P[0], P[1], 44, 90 + DEG, 180 - 2 * DEG, { fill: C.blueL, c: C.blue, w: 3, op: c1(v.a * 3) });
        s += h.g(on(4), g);
        if (mv > 0.01) s += h.wedge(wo[0], wo[1], h.lerp(44, rr, mv), h.lerp(-DEG, -2 * DEG, turn), 2 * DEG, { fill: C.okL, c: C.ok, w: 3 }) + h.wedge(wp[0], wp[1], h.lerp(44, rr, mv), h.lerp(90 + DEG, 180, turn), 180 - 2 * DEG, { fill: C.blueL, c: C.blue, w: 3 });
        s += h.g(on(4) * off(v.x) * off(v.y) * off(v.b), T(X, 130, '半徑 OA＝9', 28, { fill: C.ok }) + T(X, 182, 'OP＝15', 28, { fill: C.pri }) + T(X, 234, 'PA＝？', 28, { fill: C.blue }));
        s += h.g(late(v.x), box(60, '✗ 15^{2}＋9^{2}', 'no', 30) + T(X, 160, `√{${WR}}，約 17.5`, 28, { fill: C.no }) + T(X, 222, '17.5＞15', 30) + T(X, 266, '比斜邊還長！', 28));
        s += h.g(late(v.y), T(X, 110, `15^{2}−9^{2}＝${OP * OP - R * R}`, 28) + box(150, `PA＝√{${OP * OP - R * R}}＝${PA}`, 'blue', 28));
        s += h.g(b * one, T(X, 74, 'OA＝OB（半徑）', 26, { fill: C.ok }) + T(X, 118, 'OP 共用', 26, { fill: C.pri }) + T(X, 162, 'A、B 都是直角', 26) + T(X, 210, '→ 全等', 28) + box(234, `PA＝PB＝${PA}`, 'blue', 28));
        s += h.g(late(v.a), T(X, 84, '360−90−90＝180', 26) + box(116, '∠P＋∠AOB＝180°', 'pur', 22) + T(X, 344, '拼起來是一直線', 26));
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
