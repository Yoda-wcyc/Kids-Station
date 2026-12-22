/* anim/CF.js — 🎬 CF 畢氏定理（八上 2-3）：4 塊一樣的直角三角形放進邊長 7 的框，空的是斜邊的正方形；只用平移搬一搬，空的變成 3×3 和 4×4 → 斜邊^2＝9＋16。三角形從頭到尾只平移和轉，不變形。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const LEG = [3, 4], HYP = 5, SIDE = 7, ALT = 2;      // 兩股、斜邊、大框邊長；ALT＝第 6 步換成股長 2 和 5
  const SUB = [5, 12, 13], CK = [8, 15, 17], OPEN = 120;  // 第 8 步、第 9 步的三邊；夾角張大到幾度
  const c1 = t => Math.max(0, Math.min(1, t));
  const S = {
    id: 'CF', title: '畢氏定理：四塊搬一搬', icon: '🧩', H: 410,
    key: { leg: LEG, hyp: HYP, side: SIDE, alt: ALT, sub: SUB, ck: CK, open: OPEN },
    // p＝場景（1 搬三角形、2 拉直、3 求股、4 張大）；t 排進框、m 搬、sq 塗兩個正方形、two 兩框對照、a 其中一股
    v0: { p: 1, in: 0, t: 0, m: 0, sq: 0, two: 0, a: LEG[0], gen: 0, w: 0, d: 0, th: 90 },
    steps: [
      { t: '直角三角形夾著直角的兩邊叫股，直角對面的邊叫斜邊。兩股是 3 和 4，斜邊多長？', v: { in: 1 }, ms: 1400 },
      { t: '拿 4 塊一樣的，排進邊長 7 的大框。兩個銳角合起來 90 度，所以中間是正方形，邊長就是斜邊。', v: { t: 1 }, ms: 2400 },
      { t: '開始搬！三角形只平移，兩塊兩塊拼成 3×4 的長方形。', v: { m: 1 }, ms: 4200, lin: ['m'] },
      { t: '現在空出來的地方，變成兩個正方形：3×3＝9 和 4×4＝16。', v: { sq: 1 }, ms: 1500 },
      { t: '大框沒變，4 塊三角形也沒變，所以空的一樣大。斜邊^{2}＝9＋16＝25，斜邊是 5。', v: { two: 1 }, ms: 3000 },
      { t: '換成別的直角三角形，也能這樣搬。所以兩股各自平方再相加，等於斜邊的平方。', v: { a: ALT, gen: 1 }, ms: 2400 },
      { t: '斜邊是 3＋4＝7 嗎？把兩股拉直，擺在斜邊旁邊，太長了，所以不能直接相加。', v: { p: 2, w: 1 }, ms: 3800, lin: ['w'] },
      { t: '知道斜邊 13、一股 5，求另一股要用減的：169−25＝144，另一股是 12。', v: { p: 3, d: 1 }, ms: 2400 },
      { t: '要有直角才行：3 和 4 的夾角張大，第三邊就比 5 長。倒過來，三邊符合的一定是直角，像 8^{2}＋15^{2}＝17^{2}。', v: { p: 4, th: OPEN }, ms: 2400 }
    ],
    // 第 k 塊（0～3）在大框裡的三個頂點（單位：格）：直角、股 b 的頂端、股 a 的頂端。t 0→1 排進四個角，m 0→1 搬開
    tri(k, a, t, m, h) {
      const b = SIDE - a, T0 = [[0, SIDE], [0, a], [a, SIDE]], c0 = [a / 3, SIDE - b / 3], ck = h.rot(c0, [SIDE / 2, SIDE / 2], 90 * k);
      const ph = c1((k === 3 ? m : k === 2 ? m - 1 / 3 : m - 2 / 3) * 3), mv = [[b, 0], [0, 0], [0, a], [-a, -b]][k];   // 一塊一塊搬：右下 → 右上 → 左下，途中不會疊到別塊
      const go = c1(t * 2 - 1), dx = (ck[0] - c0[0]) * go + 2 * (1 - go) + mv[0] * ph, dy = (ck[1] - c0[1]) * go - 1.4 * (1 - go) + mv[1] * ph;   // 先在中間轉好，再平移到角落，才不會跑出框
      return T0.map(p => h.rot(p, c0, 90 * k * c1(t * 2))).map(p => [p[0] + dx, p[1] + dy]);
    },
    draw(v, h) {
      const C = h.C, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2);
      const T = (x, y, s, z, o) => h.math(x, y, s, Object.assign({ size: z || 26 }, o)), L_ = { anchor: 'start' };
      let s = '';

      if (on(1)) {
        const a = v.a, b = SIDE - a, tw = v.two, u = h.lerp(50, 36, tw), oy = h.lerp(22, 30, tw), HOLE = [[0, a], [b, 0], [SIDE, b], [a, SIDE]];
        const frame = (ox, m, t) => { const at = p => [ox + p[0] * u, oy + p[1] * u]; let g = h.rect(ox, oy, SIDE * u, SIDE * u, { fill: C.paper, c: C.ink, w: 4, op: t }); for (let k = 3; k >= 0; k--) g += h.poly(S.tri(k, a, t, m, h).map(at), { fill: k % 2 ? C.blueL : C.purL, c: k % 2 ? C.blue : C.pur, w: 3, op: k ? c1(t * 4) : 1 }); return g; };
        const ox = h.lerp(34, 352, tw), at = p => [ox + p[0] * u, oy + p[1] * u], c9 = at([b + a / 2, a / 2]), c16 = at([b / 2, a + b / 2]);
        // 右（或唯一）的框：空出來的兩個正方形
        let g = frame(ox, v.m, v.t) + h.g(v.sq, h.rect(ox + b * u, oy, a * u, a * u, { fill: C.okL, c: C.ok, w: 3 }) + h.rect(ox, oy + a * u, b * u, b * u, { fill: C.priL, c: C.pri, w: 3 }));
        g += h.g(half(v.sq) * off(tw), T(c9[0], c9[1] + 10, '3×3＝9', 28) + T(c16[0], c16[1] + 11, '4×4＝16', 32));
        g += h.g(half(tw) * off(v.gen), T(c9[0], c9[1] + 11, '9', 32) + T(c16[0], c16[1] + 12, '16', 34)) + h.g(half(v.gen), T(c9[0], c9[1] + 10, '股^{2}', 28) + T(c16[0], c16[1] + 10, '股^{2}', 32));

        // 第 1、2 步：三角形上的字跟著第一塊走
        const P = S.tri(0, a, v.t, 0, h).map(at), one = off(v.t), lab = off(v.m) * off(tw) * Math.max(c1(1 - v.t * 6), c1(v.t * 12 - 11)), hy = h.mix(P[1], P[2], v.in);
        g += h.g(lab, T(P[0][0] - 17, (P[0][1] + P[1][1]) / 2 + 10, '4', 28) + T((P[0][0] + P[2][0]) / 2, P[0][1] + 27, '3', 28) + h.right(P[0], P[1], P[2], { s: 16 }));
        g += h.g(one, h.line(P[1][0], P[1][1], hy[0], hy[1], { c: C.pri, w: 7 }) + T((P[1][0] + P[2][0]) / 2 + 16, (P[1][1] + P[2][1]) / 2 - 6, '斜邊？', 30, { ...L_, fill: C.pri, op: half(v.in) }) + T(420, 110, '直角三角形', 28, L_) + T(420, 156, '兩股 3 和 4', 28, L_));
        const e = c1(v.t * 12 - 11) * lab, V = at([a, SIDE]);
        g += h.g(e, h.poly(HOLE.map(at), { fill: C.priL, c: C.pri, w: 4 }) + T(...at([3.5, 3.4]), '斜邊^{2}', 34) + h.ang(V, at([0, a]), at([0, SIDE]), '1', { r: 28, lr: 46, c: C.pur }) + h.ang(V, at([SIDE, SIDE]), at([SIDE, b]), '2', { r: 34, lr: 58, c: C.blue }) + h.right(V, at([0, a]), at([SIDE, b]), { c: C.pri })
          + T(404, 74, '大框邊長 7', 26, L_) + T(404, 144, '∠1＋∠2＝90°', 26, L_) + T(404, 184, '180°−90°＝90°', 26, L_) + T(404, 224, '中間的角是直角', 26, L_) + T(404, 294, '中間是正方形', 26, { ...L_, fill: C.pri }));
        g += h.g(half(v.sq) * off(tw), T(404, 130, '空出兩個正方形', 26, L_) + T(404, 190, '3×3＝9', 30, { ...L_, fill: C.ok }) + T(404, 240, '4×4＝16', 30, { ...L_, fill: C.pri }));

        // 兩框對照：左邊那個從右邊分出來，三角形搬回原來的位置
        if (tw > 0.01) {
          const lx = h.lerp(34, 36, tw), at2 = p => [lx + p[0] * u, oy + p[1] * u], c = at2([3.5, 3.5]);
          g += h.g(c1(tw * 3), frame(lx, 1 - half(tw), 1) + h.g(c1(tw * 20 - 19), h.poly(HOLE.map(at2), { fill: C.priL, c: C.pri, w: 4 }) + T(c[0], c[1] + 10, '斜邊^{2}', 30)));
          g += h.g(half(tw), T(320, oy + 3.5 * u + 12, '＝', 34) + h.g(off(v.gen), T(320, 334, '斜邊^{2}＝9＋16＝25', 32) + T(320, 386, '斜邊＝5', 32, { fill: C.pri })) + h.g(half(v.gen), T(320, 328, '兩股換成 2 和 5，一樣能搬', 26) + h.rect(110, 346, 420, 58, { fill: C.priL, c: C.pri, w: 3, rx: 12 }) + T(320, 387, '股^{2}＋股^{2}＝斜邊^{2}', 32)));
        }
        s += h.g(on(1), g);
      }

      if (on(2)) {
        // 兩股拉直：3 那段先繞著直角轉到同一直線，再整條轉平、放到斜邊下面
        const u = 70, P = [75, 296], Q = [P[0] + HYP * u, P[1]], R = [P[0] + 3.2 * u, P[1] - 2.4 * u], t1 = c1(v.w * 2), t2 = half(v.w), al = Math.atan2(2.4, 3.2) * 180 / Math.PI;
        const mv = p => { const q = h.rot(p, P, al * t2); return [q[0], q[1] + 56 * t2]; }, A = mv(P), B = mv(R), D = mv(h.rot(Q, R, -90 * t1));
        const lb = (p, q, t) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return T(m[0] + (q[1] - p[1]) / L * 22, m[1] - (q[0] - p[0]) / L * 22 + 10, t, 28); };
        let g = h.seg(P, R, { c: C.mute, dash: '7 7', w: 3 }) + h.seg(R, Q, { c: C.mute, dash: '7 7', w: 3 }) + h.right(R, P, Q, { c: C.mute }) + h.seg(P, Q, { c: C.pri, w: 9 }) + T(P[0] + 262, P[1] - 14, '斜邊 5', 28, { fill: C.pri });
        g += h.seg(A, B, { c: C.pur, w: 8 }) + h.seg(B, D, { c: C.blue, w: 8 }) + h.circ(B[0], B[1], 6) + lb(A, B, '4') + lb(B, D, '3');
        const e = c1(v.w * 10 - 9);
        g += h.g(e, h.line(Q[0], Q[1] + 10, Q[0], Q[1] + 84, { c: C.no, dash: '6 6', w: 3 }) + h.line(Q[0], Q[1] + 74, P[0] + SIDE * u, Q[1] + 74, { c: C.no, w: 5 }) + T(P[0] + 6 * u, Q[1] + 106, '多出來', 26, { fill: C.no }) + T(500, 120, '✗ 3＋4＝7', 34, { fill: C.no }) + T(500, 166, '比斜邊 5 還長', 26));
        s += h.g(on(2), g);
      }

      if (on(3)) {
        const [p, q, r] = SUB, u = 26, V = [165, 176], A = [V[0], V[1] - p * u], B = [V[0] + q * u, V[1]], x0 = 66, k = 3, d = v.d, dn = c1((d - 0.35) * 2.5), e = c1(d * 5 - 4), by = 230;
        let g = h.poly([V, A, B], { fill: C.purL, c: C.pur, w: 4 }) + h.right(V, A, B) + h.seg(A, B, { c: C.pri, w: 6 }) + T(V[0] - 22, V[1] - 56, '5', 30) + T(345, 94, '13', 30, { fill: C.pri }) + T(321, 210, '？', 28, { op: c1(4 - d * 5) }) + T(321, 210, '12', 30, { fill: C.ok, op: e });
        const w1 = p * p * k, w2 = (r * r - p * p) * k;
        g += h.rect(x0 + w1, by, w2, 52, { fill: C.okL, c: C.ok, w: 3 }) + h.rect(x0, by + 66 * dn, w1, 52, { fill: C.blueL, c: C.blue, w: 3 }) + h.rect(x0, by, w1 + w2, 52, { fill: C.priL, c: C.pri, w: 3, op: c1(1 - d * 4) }) + T(320, by + 37, '13^{2}＝169', 30, { op: c1(1 - d * 6) });
        g += h.g(c1(d * 4 - 1), T(x0 + w1 / 2, by + 66 * dn + 37, '25', 30) + T(x0 + w1 + w2 / 2, by + 37, '剩下 144', 30)) + h.g(e, T(388, 338, '13^{2}−5^{2}＝169−25＝144', 30) + T(370, 390, '√{144}＝12', 32, { fill: C.ok }));
        s += h.g(on(3), g);
      }

      if (on(4)) {
        const u = 40, V = [100, 214], [a, b] = LEG, a0 = v.th * Math.PI / 180, top = [V[0] + a * u * Math.cos(a0), V[1] - a * u * Math.sin(a0)], B = [V[0] + b * u, V[1]], G0 = [V[0], V[1] - a * u], len = h.dist(top, B) / u, k = c1((v.th - 90) / (OPEN - 90)), m = h.mix(V, top, 0.5);
        let g = h.seg(G0, B, { c: C.mute, dash: '7 7', w: 3 }) + h.seg(V, G0, { c: C.mute, dash: '7 7', w: 3 }) + h.poly([V, top, B], { c: C.ink, w: 4 }) + h.seg(top, B, { c: C.no, w: 6 });
        g += T(m[0] - 24, m[1] + 14, '3', 28) + T(V[0] + b * u / 2, V[1] + 34, '4', 28) + h.right(V, G0, B, { op: off(k) }) + h.ang(V, B, top, '', { r: 26, c: C.no, op: k }) + T(160, 60, '夾角 ' + h.n(v.th, 0) + '°', 28);
        g += h.line(40, 290, 40 + HYP * u, 290, { c: C.mute, w: 9 }) + T(264, 299, '5', 28, { fill: C.mute }) + h.line(40, 330, 40 + len * u, 330, { c: C.no, w: 9 }) + T(160, 386, '張大就比 5 長', 28, { op: half(k), fill: C.no });
        const [p, q] = CK, w = 13.5, V2 = [390, 214], A2 = [390, 214 - p * w], B2 = [390 + q * w, 214];
        g += h.line(326, 40, 326, 390, { c: C.mute, dash: '8 8' });
        g += h.g(half(k), h.poly([V2, A2, B2], { fill: C.okL, c: C.ok, w: 4 }) + h.right(V2, A2, B2) + T(368, 170, '8', 28) + T(491, 248, '15', 28) + T(516, 138, '17', 28) + T(484, 60, '三邊 8、15、17', 28) + T(484, 300, '8^{2}＋15^{2}＝289', 28) + T(484, 340, '17^{2}＝289', 28) + T(484, 386, '✓ 是直角', 28, { fill: C.ok }));
        s += h.g(on(4), g);
      }
      return s;
    },
    prac: [
      { q: '直角三角形的兩股是 9 和 12，斜邊是多少？', calc: { f: 'hyp', a: 9, b: 12 }, opts: ['21', '√{63}', '15', '225'], ans: 2,
        why: '9^{2}＋12^{2}＝81＋144＝225，√{225}＝15。21 是兩股直接相加；√{63} 是該加卻減，144−81＝63；225 是忘了開根號。' },
      { q: '直角三角形的斜邊是 17，一股是 8，另一股是多少？', calc: { f: 'leg', c: 17, a: 8 }, fields: [{ t: 'num' }], ans: [15],
        why: '求股要用減的：17^{2}−8^{2}＝289−64＝225，√{225}＝15。寫 9 是把邊長直接相減；寫 225 是忘了開根號。' },
      { q: '哪一組三邊會圍成直角三角形？', calc: { f: 'which', sets: [[5, 12, 13], [4, 5, 6], [3, 5, 8], [7, 8, 12]] }, opts: ['5、12、13', '4、5、6', '3、5、8', '7、8、12'], ans: 0,
        why: '25＋144＝169，剛好是 13^{2}，所以是 5、12、13。4、5、6 只是連續的數，16＋25＝41，不是 36；3、5、8 是 3＋5＝8，連三角形都圍不成；7、8、12 是 49＋64＝113，不是 144。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
