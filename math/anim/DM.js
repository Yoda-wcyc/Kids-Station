/* anim/DM.js — 🎬 DM 內心：到三個邊一樣遠（九上 3-2）：草地挖最大的圓形水池，距離量垂直的 → 角平分線交在內心 → 切成 3 個同高的三角形，21×r＝84，r＝4；錯法 84÷42。DL、DM、DN 用同一個三角形 13、14、15；中垂線、角平分線是紫色虛線，中線是藍色實線。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const A = [0, 0], B = [14, 0], K = [5, 12], I = [6, 4], O = [7, 4.125];   // 三角形 13、14、15（y 往上；K＝頂點 C）、內心、外心
  const SIDE = [[K, A, 13], [A, B, 14], [B, K, 15]], Q1 = [6, 6];           // 三邊 CA、AB、BC；Q1：亂放的圓心
  const foot = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], k = ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y); return [a[0] + k * x, a[1] + k * y]; };
  const S = {
    id: 'DM', title: '內心：到三個邊一樣遠', icon: '⭕', H: 390, look: 2,
    key: { tri: [A, B, K], r: 4, bad: 2, q: Q1 },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間在 draw 裡自己分
    steps: [
      { t: '三角形草地要挖一個圓形水池，越大越好。圓心亂放的話，一碰到最近的邊就不能再大了。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '點到邊的距離，要量垂直的那一條，它最短。斜斜量到頂點，那是到頂點的距離，不是到邊。', v: { p: 2 }, ms: 3800, lin: ['p'] },
      { t: '角平分線把 ∠A 分成一樣大的兩半。圓心在線上滑，到 ~{CA}、~{AB} 都一樣遠（八年級學過）。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '再畫 ∠B 的角平分線，兩條交在 I。把圓心搬到 I，到三個邊看起來都一樣遠。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '理由：到 ~{CA}＝到 ~{AB}，到 ~{AB}＝到 ~{BC}，所以三段都一樣長。∠C 的角平分線也會通過 I。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '用這段距離當半徑畫圓，剛好碰到三個邊。I 叫做內心，就是內切圓的圓心。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '半徑 r 是多少？連 ~{IA}、~{IB}、~{IC}，切成 3 個三角形：底是 13、14、15，高都是 r。', v: { p: 7 }, ms: 3600, lin: ['p'] },
      { t: '排成一排，面積是 (13＋14＋15)×r÷2＝21×r。整個三角形的面積是 84，所以 r＝84÷21＝4。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '錯法：忘了三角形面積要÷2，直接算 84÷42＝2。半徑 2 的圓太小了，根本碰不到邊。', v: { p: 9 }, ms: 3800, lin: ['p'] },
      { t: '別弄混：外心用中垂線，到三個頂點一樣遠。內心用角平分線，到三個邊一樣遠。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c, x) => pop(x || 526, y, on(t, a, a + 0.1), s, z || 40, c);
      const U = 25, at = p => [44 + p[0] * U, 336 - p[1] * U], P = [A, B, K].map(at), i0 = at(I), r0 = S.key.r * U;
      const dot = (p, r, c) => h.circ(p[0], p[1], r, { fill: c, c: C.ink, w: 3 });
      // 內心 I：自己畫有上下橫的 I，才不會看成一直線
      const letI = (x, y, k) => k > 0 ? h.pop(x, y, k, [[C.paper, 13], [C.pur, 5]].map(([c, w]) => h.path('M-8 -13H8M0 -13V13M-8 13H8', { c, w })).join('')) : '';
      const axis = (p, q, k) => k > 0 ? h.seg(p, h.mix(p, q, k), { c: C.pur, w: 6, dash: '14 10' }) : '';   // 角平分線：紫色虛線（跟 CU 同一種畫法）
      // 平分的兩個半角各點一點＝一樣大
      const halfs = (i, k, R) => { const [a, b, c] = [0, 1, 2].map(j => P[(i + j) % 3]), d = q => Math.atan2(q[1] - a[1], q[0] - a[0]), m = d(i0); let g = Math.abs(d(b) - m); if (g > Math.PI) g = 2 * Math.PI - g; return [1, -1].map(z => h.circ(a[0] + R * Math.cos(m + z * g / 2), a[1] + R * Math.sin(m + z * g / 2), 5, { op: k })).join(''); };

      // ── 最後：同一個三角形，左邊找外心、右邊找內心 ──
      if (N === 10) return h.band(0, C.blueL) + [[O, 46, 0], [I, 372, 1]].map(([c, x, n]) => {
        const u = 16.4, a = n * 0.44, a1 = p => [x + p[0] * u, 262 - p[1] * u], q = [A, B, K].map(a1), o = a1(c), cx = x + 7 * u, d = E(t, a, a + 0.18), w = E(t, a + 0.2, a + 0.4), R = h.dist(o, n ? a1(foot(I, A, B)) : q[0]);
        const ends = n ? SIDE.map(([p, r]) => a1(foot(I, p, r))) : q, ln = n ? q.map(p => [p, o]) : SIDE.map(([p, r]) => { const m = h.mix(a1(p), a1(r), 0.5); return [h.mix(o, m, 1 + 18 / h.dist(o, m)), o]; });
        return pop(cx + (n ? 6 : 0), 30, 1, n ? '內心：角平分線' : '外心：中垂線', 36, C.pur) + h.poly(q, { fill: C.priL, c: C.ink, w: 5 }) + ln.map(([p, r]) => d > 0 ? h.seg(p, h.mix(p, r, d), { c: C.pur, w: 5, dash: '9 8' }) : '').join('')
          + ends.map(p => w > 0 ? h.seg(o, h.mix(o, p, on(w, 0, 0.5)), { c: C.ok, w: 7 }) + (n && w > 0.5 ? h.right(p, o, a1(A)[1] === p[1] ? q[1] : q[2], { s: 11, w: 3 }) : '') : '').join('') + h.circ(o[0], o[1], R * on(w, 0.4, 1), { fill: 'none', c: C.blue, w: 5, op: w > 0.4 ? 1 : 0 }) + (w > 0.5 ? ends.map(p => dot(p, 7, C.ok)).join('') : '') + dot(o, 9, C.pur).repeat(d >= 1 ? 1 : 0)
          + pop(cx, 358, on(t, a + 0.36, a + 0.44), n ? '到三個邊一樣遠' : '到三個頂點一樣遠', n ? 36 : 34, C.ok);
      }).join('');

      const names = k => P.map((p, i) => (k ? '' : dot(p, 8, C.ink)) + pop(p[0] + [-10, 10, 32][i], p[1] + [29, 29, -6][i], 1, 'ABC'[i], 36)).join('');

      // ── 切成 3 塊（zs＝每塊搬到哪，0 在原位、1 排好）：底接著底，高都是 r；等比縮小，形狀不變 ──
      const parts = (zs, k, num) => SIDE.map(([a, b, len], i) => {
        const z = zs[i];
        const W = 13.4, an = Math.atan2(b[1] - a[1], b[0] - a[0]) * (1 - z), m0 = at(h.mix(a, b, 0.5)), gap = 9 * k * (1 - z), nx = Math.sin(an), ny = Math.cos(an), x0 = 38 + ([0, 13, 27][i] + len / 2) * W;
        const M = [h.lerp(m0[0], x0, z) + nx * gap, h.lerp(m0[1], 118, z) + ny * gap], sx = h.lerp(U, W, z), fx = h.dist(a, foot(I, a, b)) - len / 2, loc = (x, y) => [M[0] + sx * x * Math.cos(an) - sx * y * Math.sin(an), M[1] - sx * x * Math.sin(an) - sx * y * Math.cos(an)];
        const f = loc(fx, 0), top = loc(fx, S.key.r), sg = fx > 0 ? -1 : 1, rr = h.mix(f, top, 0.42);
        return h.poly([loc(-len / 2, 0), loc(len / 2, 0), top], { fill: [C.priL, C.paper, C.purL][i], c: C.ink, w: 5 }) + (num ? h.g(1, h.seg(f, top, { c: C.ok, w: 7 }) + h.right(f, top, loc(-sg * len / 2, 0), { s: 15, w: 4 }) + pop(rr[0] + sg * 20 * Math.cos(an), rr[1] - sg * 20 * Math.sin(an), 1, 'r', 36, C.ok)) + pop(M[0] + nx * 27, M[1] + ny * 27, on(num, 0.3 + i * 0.2, 0.55 + i * 0.2), String(len), 38) : '');
      }).join('');
      if (N === 7) return h.band(0, C.blueL) + (t < 0.24 ? h.poly(P, { fill: C.priL, c: C.ink, w: 6 }) + P.map(p => h.seg(i0, h.mix(i0, p, E(t, 0, 0.2)), { c: C.ink, w: 6 })).join('') : parts([0, 0, 0], E(t, 0.24, 0.42), on(t, 0.42, 0.75))) + dot(i0, 9, C.pur) + (t < 0.24 ? letI(i0[0] + 42, i0[1] + 2, 1) : '') + names(t > 0.24) + say(60, 0.24, '切成 3 塊', 42) + say(130, 0.72, '高都是 r', 46, C.ok);
      if (N === 8) return h.band(0, C.blueL) + parts([E(t, 0.22, 0.34), E(t, 0.11, 0.23), E(t, 0, 0.12)], 1, 1) + pop(320, 222, on(t, 0.38, 0.48), '(13＋14＋15)×r÷2＝21×r', 40) + pop(166, 316, on(t, 0.58, 0.68), '21×r＝84', 42) + pop(456, 316, on(t, 0.78, 0.9), 'r＝84÷21＝4', 46, C.ok);

      // ── 草地和圓心 ──
      let g = h.poly(P, { fill: C.priL, c: C.ink, w: 6 });
      const q = N < 3 ? Q1 : N === 3 ? h.mix(h.mix(Q1, [3, 2], E(t, 0.14, 0.3)), [7.5, 5], E(t, 0.36, 0.86)) : N === 4 ? h.mix([7.5, 5], I, E(t, 0.24, 0.46)) : I, Q = at(q), F = SIDE.map(([a, b]) => at(foot(q, a, b))), D = F.map(f => h.dist(Q, f)), eq = i => D.some((e, j) => j !== i && Math.abs(e - D[i]) < 0.6);
      if (N === 1) {   // 水池越挖越大，碰到 BC 就停
        const k = E(t, 0, 0.6), hit = on(t, 0.6, 0.66), f = F[2];
        g += h.circ(Q[0], Q[1], Math.min(...D) * h.lerp(0.25, 1, k), { fill: C.blueL, c: C.blue, w: 6 }) + h.g(hit, h.seg(P[1], P[2], { c: C.no, w: 9 })) + h.pop(f[0], f[1], hit, h.circ(0, 0, 13, { fill: C.no, c: C.ink, w: 3 }));
        g += say(60, 0.03, '圓形水池', 40, C.blue) + say(130, 0.64, '碰到 BC 了', 40, C.no) + say(190, 0.76, '不能再大', 44, C.no);
      }
      if (N === 2) {   // 線從頂點 A 往右滑到垂足，越來越短
        const k = E(t, 0.3, 0.66), e = at([q[0] * k, 0]), end = on(t, 0.66, 0.74), len = h.dist(q, [q[0] * k, 0]);
        g += h.seg(Q, h.mix(Q, P[0], E(t, 0, 0.16)), { c: C.no, w: 7 }) + (k > 0 ? h.seg(Q, e, { c: C.ok, w: 10 }) : '') + h.g(end, h.right(at([q[0], 0]), Q, P[1], { s: 24, w: 5 }));
        g += say(50, 0.14, '到頂點 ' + h.n(Math.hypot(...q), 1), 40, C.no) + (k > 0 ? pop(520, 130, on(t, 0.3, 0.38), end > 0 ? '到邊 ' + h.n(len, 1) : h.n(len, 1), 50, C.ok) : '') + say(196, 0.76, '垂直最短', 42, C.ok);
      }
      if (N > 2) {
        const b1 = N === 3 ? E(t, 0, 0.16) : 1, b2 = N === 4 ? E(t, 0, 0.2) : N > 4 ? 1 : 0, b3 = N === 5 ? E(t, 0.62, 0.8) : N > 5 ? 1 : 0, op = N === 9 ? 0.55 : 1;
        const perp = N === 3 ? on(t, 0.26, 0.34) : 1, sweep = N === 6 ? E(t, 0.04, 0.6) : 0, wet = N === 6 ? on(t, 0.6, 0.72) : 0;
        g += h.circ(Q[0], Q[1], r0, { fill: C.blueL, c: C.blue, w: 6, op: wet });
        g += h.g(op, axis(P[0], h.mix(P[0], i0, N < 4 ? 1.42 : N === 4 ? h.lerp(1.42, 1.1, E(t, 0.3, 0.5)) : 1.1), b1) + axis(P[1], h.mix(P[1], i0, 1.12), b2) + axis(P[2], h.mix(P[2], i0, 1.2), b3) + halfs(0, on(b1, 0.8, 1), 46) + halfs(1, on(b2, 0.8, 1), 50) + halfs(2, on(b3, 0.8, 1), 46));
        // 到三邊的垂線；一樣長的變綠色。第 5 步講到哪兩條，哪兩條變粗
        const hot = i => N !== 5 || t > 0.44 ? 1 : t < 0.22 ? i < 2 : i > 0;
        if (N !== 9) g += h.g(perp, F.map((f, i) => { const z = N === 5 && !hot(i); return h.seg(Q, f, { c: eq(i) ? C.ok : C.pri, w: z ? 5 : 9, op: z ? 0.55 : 1 }) + h.right(f, Q, at(SIDE[i][0]), { s: 17, w: 4 }); }).join(''));
        const bars = y => h.g(perp, ['CA', 'AB', 'BC'].map((x, i) => pop(454, y + 15 + i * 46, 1, x, 34) + h.rect(484, y + i * 46, D[i] * 0.72, 30, { fill: eq(i) ? C.ok : C.pri, c: C.ink, w: 3, rx: 5 })).join(''));
        if (N === 3) g += bars(24) + say(200, 0.32, '到 CA、AB', 40) + say(252, 0.38, '一直一樣遠', 40, C.ok);
        if (N === 4) g += bars(24) + say(200, 0.5, '看起來', 40) + say(252, 0.54, '一樣遠了', 44, C.ok);
        if (N === 5) g += say(50, 0.02, '到 CA＝到 AB', 34, C.ok) + say(104, 0.22, '到 AB＝到 BC', 34, C.ok) + say(172, 0.44, '三段一樣長', 42, C.ok) + say(250, 0.8, '也通過', 42, C.pur, 512) + letI(596, 250, on(t, 0.8, 0.9));
        if (N === 6) {   // 半徑帶著筆繞一圈，剛好碰到三個邊
          const e = k => [Q[0] + r0 * Math.cos(Math.PI / 2 + k * 2 * Math.PI), Q[1] + r0 * Math.sin(Math.PI / 2 + k * 2 * Math.PI)], n = x => x.map(y => y.toFixed(1)).join(' '), arc = `A${r0} ${r0} 0 0 1 `;
          if (sweep > 0.01 && wet < 1) g += h.path(`M${n(e(0))}${arc}${n(e(sweep / 2))}${arc}${n(e(sweep * 0.999))}`, { c: C.blue, w: 6 }) + h.seg(Q, e(sweep), { c: C.blue, w: 5, op: 1 - wet });
          g += F.map(f => h.pop(f[0], f[1], wet, h.circ(0, 0, 10, { fill: C.ok, c: C.ink, w: 3 }))).join('') + say(60, 0.04, '當半徑畫圓', 40, C.blue) + letI(432, 136, on(t, 0.66, 0.76)) + say(136, 0.66, '是內心', 50, C.ok, 536) + say(206, 0.76, '碰到三個邊', 40);
        }
        if (N === 9) {   // 錯的半徑 2：圓停在半路，碰不到邊
          const k = E(t, 0.1, 0.46);
          g += h.circ(Q[0], Q[1], r0, { fill: 'none', c: C.blue, w: 5, op: on(t, 0.7, 0.78) }) + h.circ(Q[0], Q[1], S.key.bad * U * k, { fill: C.noL, c: C.no, w: 7, op: k > 0 ? 1 : 0 });
          g += say(50, 0.02, '84÷42＝2', 40) + say(118, 0.3, 'r＝2 ✗', 52, C.no) + say(186, 0.42, '忘了÷2', 42, C.no) + say(256, 0.62, '碰不到邊', 42, C.no, 535);
        }
      }
      g += dot(Q, 10, C.pur);
      const nI = N === 4 ? on(t, 0.5, 0.58) : N > 4 ? 1 : 0; g += letI(Q[0] + (N === 9 ? 30 : 42), Q[1] + 2, nI);
      return h.band(0, C.blueL) + g + names();
    },
    prac: [
      { q: '直角三角形的三邊是 8、15、17，內切圓的半徑是多少？', calc: { f: 'inR', s: [8, 15, 17] }, opts: ['1.5', '6', '3'], ans: 2,
        why: '面積是 8×15÷2＝60，周長是 8＋15＋17＝40。40×r÷2＝60，所以 r＝3。1.5 是 60÷40，忘了三角形面積要除以 2；6 是 8＋15−17，也忘了除以 2。' },
      { q: '三條筆直的步道圍成一個三角形。裡面要蓋涼亭，到三條步道一樣遠，要找哪種線的交點？', calc: { f: 'which' }, opts: ['三個角的平分線', '三個邊的中垂線', '三條中線'], ans: 0,
        why: '步道是邊，到三個邊一樣遠的是內心，用角平分線找。三個邊的中垂線交在外心，那是到三個頂點一樣遠；三條中線交在重心，到三個邊通常不一樣遠。' },
      { q: '三角形的周長是 40，內切圓的半徑是 3，面積是多少？', calc: { f: 'area', p: 40, r: 3 }, fields: [{ t: 'num' }], ans: [60],
        why: '從內心切成 3 個三角形，高都是 3，底加起來就是周長：40×3÷2＝60。寫 120 是忘了除以 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DM = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
