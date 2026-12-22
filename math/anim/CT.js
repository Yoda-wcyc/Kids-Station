/* anim/CT.js — 🎬 CT 全等（八下 3-3）：SSS、SAS、ASA 只畫得出一種；AAA 一大一小；SSA（8、5、30 度）碰到底邊兩次；RHS（13、5）只有一種。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const SSS = [5, 7, 8], SAS = [5, 60, 7], ASA = [50, 7, 60], SSA = { ab: 8, bc: 5, a: 30 }, RHS = { hyp: 13, leg: 5 };
  const rad = d => d * Math.PI / 180, on = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];   // deg＝往上抬幾度
  const deg = Math.acos((SSS[0] ** 2 + SSS[1] ** 2 - SSS[2] ** 2) / (2 * SSS[0] * SSS[1])) * 180 / Math.PI, deg2 = Math.acos((SSS[1] ** 2 + SSS[2] ** 2 - SSS[0] ** 2) / (2 * SSS[1] * SSS[2])) * 180 / Math.PI;   // 三邊算出兩個底角
  const U = 36, B = [190, 320], C = [B[0] + 7 * U, 320];                           // 第 2～5 步的底邊 7
  const third = 180 - ASA[0] - ASA[2], topOf = (b, w) => on(b, w * Math.sin(rad(ASA[2])) / Math.sin(rad(third)), ASA[0]);   // 兩角夾一邊：上面的頂點
  // SSA：B 在底邊上方 hgt，BC 這根棒子碰到底邊的地方＝B 正下方左右各 half
  const V = 50, A2 = [70, 340], B2 = on(A2, SSA.ab * V, SSA.a), hgt = A2[1] - B2[1], half = Math.sqrt((SSA.bc * V) ** 2 - hgt * hgt), C1 = [B2[0] - half, 340], C2 = [B2[0] + half, 340], swing = Math.asin(half / (SSA.bc * V)) * 180 / Math.PI;
  const W = 32, R = [120, 345], TT = [120, 345 - RHS.leg * W], leg2 = Math.sqrt(RHS.hyp ** 2 - RHS.leg ** 2), HH = [120 + leg2 * W, 345];
  const S = {
    id: 'CT', title: '全等：哪三個條件才夠', icon: '🔍', H: 400,
    key: { sss: SSS, sas: SAS, asa: ASA, ssa: SSA, rhs: RHS, leg2, third, u: U, v: V, w: W, A2, B2, C1, C2, R, TT, HH },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '兩個三角形搬一搬、轉一轉、翻過來，能完全疊合，就叫全等。記號是 ≅。', v: { p: 1 }, ms: 3600 },
      { t: '每次都要量 6 樣（3 邊、3 角）嗎？先試兩個：兩邊 5 和 7，中間的角還能開開合合，不夠。', v: { p: 2 }, ms: 3400 },
      { t: '三邊都固定（SSS）：三根棒子一接好，就推不動了。照這三個長度，只畫得出一種。', v: { p: 3 }, ms: 2400 },
      { t: '兩邊加中間的夾角（SAS）：角固定，兩端也固定。第三邊只能這樣連，也只有一種。', v: { p: 4 }, ms: 2400 },
      { t: '兩角夾一邊（ASA）：兩條線只會交在一點。知道兩個角，第三個角也知道，所以 AAS 也行。', v: { p: 5 }, ms: 2600 },
      { t: '錯法一：三個角都一樣（AAA）。看起來很像還不夠，一大一小，疊不起來！', v: { p: 6 }, ms: 2600 },
      { t: '錯法二：兩邊和「不是夾角」的角（SSA）。AB 長 8、∠A 是 30°、BC 長 5，像鐘擺一樣擺。', v: { p: 7 }, ms: 3600 },
      { t: '碰到底邊兩次！條件都一樣，卻畫出兩個不一樣的三角形，所以 SSA 不能保證全等。', v: { p: 8 }, ms: 3200 },
      { t: '例外：那個角是直角時（RHS）。斜邊 13、一股 5，另一股一定是 12，只有一種。', v: { p: 9 }, ms: 2600 },
      { t: '寫的時候要照順序：△ABC ≅ △DEF，就是 A 疊 D、B 疊 E、C 疊 F。所以 AB 對 DE。', v: { p: 10 }, ms: 2600 }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, sub = (t, x, y) => c1((t - x) / (y - x));
      const a = n => sub(v.p, n - 0.7, n), see = (i, j) => Math.min(sub(v.p, i - 0.85, i - 0.7), 1 - sub(v.p, j, j + 0.15));   // a(n)＝第 n 步演到哪；see(i, j)＝第 i～j 步看得到
      const T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26 }, o));
      const side = (p, q, s, d, o) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return T(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d + 9, s, o); };   // 線段旁邊的字；d 正的在 p→q 的左手邊
      const mid = ps => [0, 1].map(i => (ps[0][i] + ps[1][i] + ps[2][i]) / 3), names = (ps, s, o) => { const g = mid(ps); return ps.map((p, i) => { const L = h.dist(p, g); return h.pt(p, s[i], Object.assign({ dx: (p[0] - g[0]) / L * 26, dy: (p[1] - g[1]) / L * 26 }, o)); }).join(''); };
      const tri = (ps, col, o) => h.poly(ps, Object.assign({ fill: K[col + 'L'], c: K[col], w: 4 }, o)), ghost = (ps, op) => h.poly(ps, { c: K.mute, w: 3, dash: '7 6', op });
      const rod = (p, q, col, o) => h.seg(p, q, Object.assign({ c: K[col], w: 7 }, o));
      const chips = (n, cs, ti, bad) => h.g(see(n, n), cs.map((s, i) => { const lit = s !== '夾角？'; return h.rect(24 + i * 146, 8, 134, 44, { fill: lit ? K.okL : K.paper, c: lit ? K.ok : K.no, w: 2.5, rx: 12, dash: lit ? '' : '6 5' }) + T(91 + i * 146, 39, s, { size: 24, fill: lit ? K.ink : K.no }); }).join('') + T(546, 40, ti, { size: 30, fill: bad ? K.no : K.ok }));
      let s = chips(2, ['邊 5', '邊 7', '夾角？'], '不夠', 1) + chips(3, ['邊 5', '邊 7', '邊 8'], 'SSS') + chips(4, ['邊 5', '夾角 60°', '邊 7'], 'SAS') + chips(5, ['角 50°', '夾邊 7', '角 60°'], 'ASA') + chips(6, ['角 50°', '角 60°', '角 70°'], 'AAA ✗', 1) + chips(7, ['AB＝8', 'BC＝5', '∠A＝30°'], 'SSA', 1) + chips(8, ['AB＝8', 'BC＝5', '∠A＝30°'], 'SSA ✗', 1) + chips(9, ['斜邊 13', '一股 5', '直角'], 'RHS');
      if (see(1, 1) > 0) {
        const u = 32, b = [50, 280], P = [on(b, SSS[0] * u, deg), b, [b[0] + SSS[1] * u, 280]], g = mid(P), g2 = [475, 180], k = a(1);
        // 橘色那塊：先搬、再轉、再翻，最後疊在藍色上
        const pose = (m, r, f) => P.map(p => { const c = [h.lerp(g2[0], g[0], m), h.lerp(g2[1], g[1], m)]; return h.rot([c[0] + (p[0] - g[0]) * (1 - 2 * (1 - f)), c[1] + p[1] - g[1]], c, 150 * (1 - r)); });
        s += h.g(see(1, 1), tri(P, 'blue') + ghost(pose(0, 0, 0), 1) + tri(pose(sub(k, 0, 0.35), sub(k, 0.35, 0.65), sub(k, 0.7, 1)), 'pri', { op: 0.8 }) + names(P, 'ABC') + names(pose(0, 0, 0), 'DEF') + T(320, 378, '△ABC ≅ △DEF', { size: 32, op: sub(k, 0.85, 1) }));
      }
      if (see(2, 2) > 0) {
        const k = a(2), A = on(B, 5 * U, 77.5 - 27.5 * Math.cos(3 * Math.PI * k)), A0 = on(B, 5 * U, 50);
        s += h.g(see(2, 2), ghost([A0, B, C], 1) + tri([A, B, C], 'pri', { c: 'none', op: 0.7 }) + h.seg(A, C, { c: K.no, w: 4, dash: '8 7' }) + rod(B, C, 'blue') + rod(B, A, 'pri') + h.ang(B, A, C, '', { r: 44, c: K.no }) + h.circ(B[0], B[1], 7) + side(B, A, '5', 24, { fill: K.pri }) + side(B, C, '7', -26, { fill: K.blue }));
      }
      if (see(3, 3) > 0) {
        const k = sub(a(3), 0, 0.8), done = sub(a(3), 0.8, 1), p = on(B, 5 * U, h.lerp(130, deg, k)), q = on(C, 8 * U, 180 - h.lerp(8, deg2, k)), A = on(B, 5 * U, deg);
        s += h.g(see(3, 3), tri([A, B, C], 'ok', { c: 'none', op: done }) + rod(B, C, 'blue') + rod(B, p, 'pri') + rod(C, q, 'pur') + [B, C, p, q].map(z => h.circ(z[0], z[1], 7)).join('') + side(B, p, '5', 24, { fill: K.pri }) + side(B, C, '7', -26, { fill: K.blue }) + side(q, C, '8', 24, { fill: K.pur }) + T(530, 200, '推不動！', { fill: K.ok, op: done }));
      }
      if (see(4, 4) > 0) {
        const k = a(4), A = on(B, SAS[0] * U, SAS[1]), d = sub(k, 0.4, 0.85);
        s += h.g(see(4, 4), tri([A, B, C], 'ok', { c: 'none', op: sub(k, 0.85, 1) }) + (d > 0.01 ? h.seg(A, h.mix(A, C, d), { c: K.ok, w: 6 }) : '') + rod(B, C, 'blue') + rod(B, on(B, SAS[0] * U, SAS[1] * sub(k, 0, 0.35)), 'pri') + h.ang(B, A, C, '60°', { r: 38, lr: 72, op: sub(k, 0.3, 0.4) }) + [B, C].map(z => h.circ(z[0], z[1], 7)).join('') + h.g(sub(k, 0.3, 0.4), h.circ(A[0], A[1], 7) + side(B, A, '5', 24, { fill: K.pri })) + side(B, C, '7', -26, { fill: K.blue }) + T(530, 200, '只有一種', { fill: K.ok, op: sub(k, 0.85, 1) }));
      }
      if (see(5, 5) > 0) {
        const k = a(5), A = topOf(B, 7 * U), r = Math.max(0.02, sub(k, 0, 0.6) * 1.25), done = sub(k, 0.6, 0.75);
        s += h.g(see(5, 5), tri([A, B, C], 'ok', { c: 'none', op: done }) + h.seg(B, h.mix(B, A, r), { c: K.pri, w: 5 }) + h.seg(C, h.mix(C, A, r), { c: K.pur, w: 5 }) + rod(B, C, 'blue') + h.ang(B, A, C, '50°', { r: 38, lr: 74 }) + h.ang(C, A, B, '60°', { r: 38, lr: 70 }) + h.circ(A[0], A[1], 8, { op: done }) + h.ang(A, B, C, '70°', { r: 34, lr: 64, op: sub(k, 0.8, 1) }) + side(B, C, '7', -26, { fill: K.blue }) + T(530, 200, '交在一點', { fill: K.ok, op: done }));
      }
      if (see(6, 6) > 0) {
        const k = a(6), mk = (x, w) => { const b = [x, 350]; return [topOf(b, w), b, [x + w, 350]]; }, big = mk(340, 260), x = h.lerp(40, 340, sub(k, 0.1, 0.8)), sm = mk(x, 160), arcs = (t, lab) => h.ang(t[1], t[0], t[2], '', { r: 30 }) + (lab ? h.ang(t[1], t[0], t[2], '50°', { r: 30, lr: 62, size: 22, op: sub(k, 0.8, 0.9) }) : '') + h.ang(t[2], t[0], t[1], lab ? '60°' : '', { r: 30, n: 2, lr: 58, size: 22 }) + h.ang(t[0], t[1], t[2], lab ? '70°' : '', { r: 30, n: 3, lr: 58, size: 22 });
        s += h.g(see(6, 6), tri(big, 'blue') + ghost(mk(40, 160), 1) + tri(sm, 'pri', { op: 0.85 }) + arcs(sm) + arcs(big, 1) + T(120, 130, '疊不滿！', { size: 30, fill: K.no, op: sub(k, 0.8, 1) }));
      }
      if (see(7, 8) > 0) {
        const k7 = a(7), k8 = a(8), t = v.p <= 7 ? 50 * Math.cos(1.5 * Math.PI * k7) : k8 < 0.35 ? -swing * k8 / 0.35 : h.lerp(-swing, swing, sub(k8, 0.4, 0.88)), end = on(B2, SSA.bc * V, t - 90), one = sub(k8, 0.35, 0.45), two = sub(k8, 0.88, 1);
        const e0 = on(B2, SSA.bc * V, -145), e1 = on(B2, SSA.bc * V, -35), n = x => Math.round(x * 10) / 10;
        s += h.g(see(7, 8), h.g(two, tri([A2, B2, C2], 'blue')) + h.g(one, tri([A2, B2, C1], 'pri')) + h.path(`M${n(e0[0])} ${n(e0[1])}A${SSA.bc * V} ${SSA.bc * V} 0 0 0 ${n(e1[0])} ${n(e1[1])}`, { c: K.mute, w: 3, dash: '7 7' }) + h.line(A2[0], 340, 620, 340, { w: 4 }) + h.seg(A2, B2, { w: 6 }) + rod(B2, end, 'pur') + h.circ(end[0], end[1], 8, { fill: K.pur }) +
          h.ang(A2, B2, C2, '30°', { r: 58, lr: 100 }) + h.pt(A2, 'A', { dx: -22, dy: 14 }) + h.pt(B2, 'B', { dy: -24 }) + side(A2, B2, '8', 24) + h.g(1 - sub(v.p, 7, 7.15), side(B2, end, '5', 22, { fill: K.pur })) +
          h.g(one, h.circ(C1[0], C1[1], 8, { fill: K.pri }) + T(C1[0] - 8, 376, 'C_{1}', { fill: K.pri }) + side(B2, C1, '5', -22, { fill: K.pur })) + h.g(two, h.circ(C2[0], C2[1], 8, { fill: K.blue }) + T(C2[0] + 14, 376, 'C_{2}', { fill: K.blue }) + side(B2, C2, '5', 22, { fill: K.pur })));
      }
      if (see(9, 9) > 0) {
        const k = a(9), ang0 = Math.atan2(HH[1] - TT[1], HH[0] - TT[0]) * 180 / Math.PI, e = on(TT, RHS.hyp * W, -ang0 * sub(k, 0.1, 0.8)), done = sub(k, 0.8, 1);
        s += h.g(see(9, 9), tri([R, TT, HH], 'ok', { c: 'none', op: done }) + h.line(R[0], R[1], 610, R[1], { w: 4 }) + rod(R, TT, 'pri') + rod(TT, e, 'pur') + h.right(R, TT, HH) + h.circ(e[0], e[1], 8, { fill: K.pur }) + side(R, TT, '5', 24, { fill: K.pri }) + side(TT, e, '13', 26, { fill: K.pur }) + h.g(done, side(R, HH, '12', -26, { fill: K.ok })));
      }
      if (see(10, 10) > 0) {
        const k = a(10), P = [[120, 56], [60, 178], [240, 178]], Q = P.map(p => [640 - p[0], p[1]]), cs = ['pri', 'blue', 'ok'], xs = [290, 350, 410];
        s += h.g(see(10, 10), tri(P, 'blue', { fill: K.paper, c: K.ink }) + tri(Q, 'blue', { fill: K.paper, c: K.ink }) + h.g(sub(k, 0.75, 1), rod(P[0], P[1], 'pur') + rod(Q[0], Q[1], 'pur')) + [P, Q].map(t => h.tick(t[0], t[1], 1) + h.tick(t[1], t[2], 2) + h.tick(t[2], t[0], 3)).join('') + names(P, 'ABC') + names(Q, 'DEF') +
          T(230, 278, '△', { size: 38 }) + T(170, 374, '≅', { size: 38 }) + T(230, 374, '△', { size: 38 }) +
          cs.map((c, i) => { const g = sub(k, i * 0.25, i * 0.25 + 0.25), m = h.mix(P[i], Q[i], g); return T(xs[i], 278, 'ABC'[i], { size: 38, fill: K[c] }) + T(xs[i], 374, 'DEF'[i], { size: 38, fill: K[c] }) + (g > 0.02 ? h.line(xs[i], 290, xs[i], 290 + 48 * g, { c: K[c], w: 5 }) : '') + [P[i], Q[i]].map(p => h.circ(p[0], p[1], 9, { fill: K[c], op: g })).join('') + h.circ(m[0], m[1], 9, { fill: K[c], op: g > 0 && g < 1 ? 1 : 0 }); }).join('') +
          T(540, 330, 'AB 對 DE', { fill: K.pur, op: sub(k, 0.75, 1) }));
      }
      return s;
    },
    prac: [
      { q: '△ABC 和 △DEF 中，AB＝DE、∠B＝∠E、BC＝EF。可以用哪個條件說它們全等？', calc: { f: 'which', give: ['AB', 'B', 'BC'] }, opts: ['ASA', 'SSS', 'SAS', '不一定全等'], ans: 2,
        why: '∠B 剛好夾在 AB 和 BC 中間，是兩邊和夾角，所以用 SAS。ASA 要兩個角，這裡只有一個；SSS 要三個邊，這裡只給兩邊；選不一定全等，是沒看出 ∠B 就是夾角。' },
      { q: '哪一種條件不能保證兩個三角形全等？', calc: { f: 'not' }, opts: ['三個角分別相等', '三個邊分別相等', '兩邊和夾角分別相等', '兩角和夾邊分別相等'], ans: 0,
        why: '三個角一樣，三角形還可以一大一小，所以不能保證全等。三個邊是 SSS、兩邊和夾角是 SAS、兩角和夾邊是 ASA，都可以。' },
      { q: '△ABC ≅ △PQR，AB＝5、BC＝8、CA＝7。QR 是多少？', calc: { f: 'match', AB: 5, BC: 8, CA: 7 }, fields: [{ lab: 'QR＝', t: 'num' }], ans: [8],
        why: '照順序：A 對 P、B 對 Q、C 對 R，所以 QR 對 BC，是 8。寫 5 是把 QR 對到 AB；寫 7 是把 QR 對到 CA。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CT = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
