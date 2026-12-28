/* anim/CT.js — 🎬 CT 全等（八下 3-3）：SSS、SAS、ASA 只畫得出一種；AAA 一大一小；SSA（8、5、30 度）碰到底邊兩次；RHS（13、5）只有一種。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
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
    id: 'CT', title: '全等：哪三個條件才夠', icon: '🔍', H: 400, look: 2,
    key: { sss: SSS, sas: SAS, asa: ASA, ssa: SSA, rhs: RHS, leg2, third, u: U, v: V, w: W, A2, B2, C1, C2, R, TT, HH },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '兩個三角形搬一搬、轉一轉、翻過來，能完全疊合，就叫全等。記號是 ≅。', v: { p: 1 }, ms: 4600, lin: ['p'] },
      { t: '每次都要量 6 樣（3 邊、3 角）嗎？先試兩個：兩邊 5 和 7，中間的角還能開開合合，不夠。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: '三邊都固定（SSS）：三根棒子一接好，就推不動了。照這三個長度，只畫得出一種。', v: { p: 3 }, ms: 4000, lin: ['p'] },
      { t: '兩邊加中間的夾角（SAS）：角固定，兩端也固定。第三邊只能這樣連，也只有一種。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '兩角夾一邊（ASA）：兩條線只會交在一點。知道兩個角，第三個角也知道，所以 AAS 也行。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '錯法一：三個角都一樣（AAA）。看起來很像還不夠，一大一小，疊不起來！', v: { p: 6 }, ms: 3400, lin: ['p'] },
      { t: '錯法二：兩邊和「不是夾角」的角（SSA）。AB 長 8、∠A 是 30°、BC 長 5，像鐘擺一樣擺。', v: { p: 7 }, ms: 3800, lin: ['p'] },
      { t: '碰到底邊兩次！條件都一樣，卻畫出兩個不一樣的三角形，所以 SSA 不能保證全等。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '例外：那個角是直角時（RHS）。斜邊 13、一股 5，另一股一定是 12，只有一種。', v: { p: 9 }, ms: 3400, lin: ['p'] },
      { t: '寫的時候要照順序：△ABC ≅ △DEF，就是 A 疊 D、B 疊 E、C 疊 F。所以 AB 對 DE。', v: { p: 10 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, X = 552;   // 第 N 步演到 t（0～1）；X＝右邊那欄字的中央
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c) => pop(X, y, at(t, a, a + 0.1), s, z, c);
      const side = (p, q, s, d, z, c, k) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return pop(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d, k == null ? 1 : k, s, z, c); };   // 線段旁邊的字；d 正的在 p→q 的左手邊
      const names = (ps, s, o, d = 28) => { const g = [0, 1].map(i => (ps[0][i] + ps[1][i] + ps[2][i]) / 3); return ps.map((p, i) => { const L = h.dist(p, g); return pop(p[0] + (p[0] - g[0]) / L * d, p[1] + (p[1] - g[1]) / L * d, 1, s[i], 36, o); }).join(''); };
      const tri = (ps, col, o) => (col === 'blue' ? h.poly(ps, { fill: K.blue, op: 0.35 }) : '') + h.poly(ps, Object.assign({ fill: col === 'blue' ? 'none' : K[col + 'L'], c: K[col], w: 6 }, o)), ghost = ps => h.poly(ps, { c: K.mute, w: 4, dash: '9 9' });
      const rod = (p, q, c) => h.seg(p, q, { w: 14 }) + h.seg(p, q, { c: K[c], w: 8 }), nail = p => h.circ(p[0], p[1], 8, { fill: K.paper, c: K.ink, w: 4 });   // 棒子、釘子
      const chips = cs => cs.map(([s, c, q], i) => h.pop(114 + i * 206, 33, at(t, i * 0.05 - 0.05, i * 0.05 + 0.04), h.rect(-98, -25, 196, 50, { fill: K[c + 'L'] || K.paper, c: K[c], w: 4, rx: 14, dash: q ? '9 7' : '' }) + h.math(0, 12, s, { size: 34, fill: K[c] }))).join('');   // 上面一排＝手上有的條件，顏色跟圖一樣
      const zoom = s => h.g(1, s, 'translate(-137 -78) scale(1.3)');   // 第 2～5 步放大畫：底邊 7 落在 x 110～438
      const c5 = ['邊 5', 'pri'], c7 = ['邊 7', 'blue'];
      let s = h.band(0, K.blueL);
      if (N === 1) {   // 橘色那塊：先搬、再轉、再翻，最後疊在藍色上
        const u = 32, b = [48, 262], P = [on(b, SSS[0] * u, deg), b, [b[0] + SSS[1] * u, 262]], g = [0, 1].map(i => (P[0][i] + P[1][i] + P[2][i]) / 3), g2 = [482, 166];
        const pose = (m, r, f) => P.map(p => { const c = h.mix(g2, g, m); return h.rot([c[0] + (p[0] - g[0]) * (2 * f - 1), c[1] + p[1] - g[1]], c, 150 * (1 - r)); }), G0 = pose(0, 0, 0);
        const word = (a, z, s) => t >= a && t < z ? pop(320, 368, at(t, a, a + 0.06), s, 44) : '';
        s += tri(P, 'blue') + ghost(G0) + tri(pose(E(t, 0.02, 0.27), E(t, 0.33, 0.52), E(t, 0.58, 0.78)), 'pri', { op: 0.75 }) + names(P, 'ABC', K.blue) + names(G0, 'DEF', K.pri);
        s += word(0, 0.3, '搬一搬') + word(0.3, 0.55, '轉一轉') + word(0.55, 0.82, '翻過來') + word(0.82, 9, '△ABC ≅ △DEF');
      }
      if (N === 2) {
        const A = on(B, 5 * U, 77.5 - 27.5 * Math.cos(3 * Math.PI * E(t, 0.04, 0.8))), A0 = on(B, 5 * U, 50);
        s += chips([c5, ['夾角？', 'no', 1], c7]) + zoom(tri([A, B, C], 'pri', { fill: K.noL, c: 'none' }) + ghost([A0, B, C]) + h.seg(A, C, { c: K.no, w: 4, dash: '9 9' }) + h.ang(B, A, C, '', { r: 46, c: K.no, w: 5 }) + rod(B, C, 'blue') + rod(B, A, 'pri') + [A, B, C].map(nail).join('') + side(B, A, '5', 28, 32, K.pri) + side(B, C, '7', -27, 32, K.blue));
        s += say(150, 0.08, '開開合合', 36) + say(214, 0.82, '不夠', 50, K.no);
      }
      if (N === 3) {
        const k = E(t, 0.1, 0.46), p = on(B, 5 * U, h.lerp(105, deg, k)), q = on(C, 8 * U * at(t, 0, 0.09), 180 - h.lerp(10, deg2, k)), A = on(B, 5 * U, deg), hit = 14 + 26 * Math.abs(Math.cos(2.5 * Math.PI * at(t, 0.52, 0.72)));
        s += chips([c5, c7, ['邊 8', 'pur']]) + zoom(tri([A, B, C], 'ok', { c: 'none', op: at(t, 0.46, 0.52) }) + rod(B, C, 'blue') + rod(B, p, 'pri') + rod(C, q, 'pur') + [B, C, p, q].map(nail).join('') + side(B, p, '5', 28, 32, K.pri) + side(B, C, '7', -27, 32, K.blue) + side(q, C, '8', 28, 32, K.pur, at(t, 0.08, 0.16)) +
          h.arrow([A[0] - hit - 62, A[1]], [A[0] - hit, A[1]], { c: K.no, w: 9, s: 22, op: at(t, 0.5, 0.54) }));   // 紅箭頭推兩下，三角形不動
        s += say(120, 0.64, '推不動', 36, K.no) + say(200, 0.78, 'SSS', 56, K.ok) + say(258, 0.84, '只有一種', 36, K.ok);
      }
      if (N === 4) {
        const A = on(B, SAS[0] * U, SAS[1]), p = on(B, SAS[0] * U, h.lerp(deg, SAS[1], E(t, 0.02, 0.26))), d = E(t, 0.42, 0.68);
        s += chips([c5, ['夾角 60°', 'ink'], c7]) + zoom(tri([A, B, C], 'ok', { c: 'none', op: at(t, 0.68, 0.76) }) + (d > 0 ? rod(A, h.mix(A, C, d), 'ok') : '') + h.ang(B, p, C, '', { r: 44, w: 5 }) + h.ang(B, A, C, '60°', { r: 44, lr: 80, size: 32, w: 5, op: at(t, 0.28, 0.34) }) + rod(B, C, 'blue') + rod(B, p, 'pri') + [B, C, p].map(nail).join('') + side(B, p, '5', 28, 32, K.pri) + side(B, C, '7', -27, 32, K.blue));
        s += say(200, 0.76, 'SAS', 56, K.ok) + say(258, 0.84, '只有一種', 36, K.ok);
      }
      if (N === 5) {
        const A = topOf(B, 7 * U), r = Math.max(0.2, E(t, 0, 0.5) * 1.1), done = at(t, 0.5, 0.58);
        s += chips([['角 50°', 'pri'], c7, ['角 60°', 'pur']]) + zoom(tri([A, B, C], 'ok', { c: 'none', op: done }) + h.seg(B, h.mix(B, A, r), { c: K.pri, w: 7 }) + h.seg(C, h.mix(C, A, r), { c: K.pur, w: 7 }) + rod(B, C, 'blue') + h.ang(B, A, C, '50°', { r: 38, lr: 76, size: 30, w: 5, c: K.pri }) + h.ang(C, A, B, '60°', { r: 38, lr: 74, size: 30, w: 5, c: K.pur }) + [B, C].map(nail).join('') + h.g(done, h.circ(A[0], A[1], 10, { fill: K.ok, c: K.ink, w: 4 })) + h.ang(A, B, C, '70°', { r: 34, lr: 66, size: 30, w: 5, op: at(t, 0.8, 0.86) }) + side(B, C, '7', -27, 32, K.blue));
        s += say(120, 0.56, '交在一點', 36) + say(200, 0.66, 'ASA', 56, K.ok) + say(258, 0.86, 'AAS 也行', 36, K.ok);
      }
      if (N === 6) {   // 角一樣的小三角形搬到大的上面，蓋不滿
        const mk = (x, w) => { const b = [x, 372]; return [topOf(b, w), b, [x + w, 372]]; }, big = mk(300, 312), sm = mk(h.lerp(30, 300, E(t, 0.12, 0.62)), 168);
        const arcs = q => [[1, 0, 2], [2, 0, 1], [0, 1, 2]].map(([a, b, c], i) => h.ang(q[a], q[b], q[c], '', { r: 34, n: i + 1, w: 4 })).join('');
        s += chips([['角 50°', 'ink'], ['角 60°', 'ink'], ['角 70°', 'ink']]) + tri(big, 'blue') + ghost(mk(30, 168)) + tri(sm, 'pri') + arcs(big) + arcs(sm);
        s += pop(150, 120, at(t, 0.7, 0.8), '疊不起來', 44, K.no) + pop(150, 180, at(t, 0.82, 0.92), 'AAA 不夠', 36, K.no);
      }
      if (N === 7 || (N === 8 && t < 0.66)) {   // BC 這根棒子掛在 B 上，沿虛線弧擺：先碰到右邊，再碰到左邊
        const one = N === 8 ? at(t, 0.16, 0.2) : 0, two = N === 8 ? at(t, 0.52, 0.56) : 0, ph = N === 7 ? 55 * Math.cos(2 * Math.PI * E(t, 0.12, 0.95)) : t < 0.26 ? h.lerp(55, swing, E(t, 0, 0.16)) : h.lerp(swing, -swing, E(t, 0.26, 0.52)), end = on(B2, SSA.bc * V, ph - 90), arc = [-145, -35].map(d => on(B2, SSA.bc * V, d).map(x => x.toFixed(1)).join(' '));
        const sub = (x, k, n, c) => pop(x - 9, 374, k, 'C', 36, c) + pop(x + 15, 384, k, n, 32, c);   // C₁、C₂：下標放大，手機才看得到
        s += chips([['AB＝8', 'pur'], ['BC＝5', 'pri'], ['∠A＝30°', 'ink']]) + h.path(`M${arc[0]}A${SSA.bc * V} ${SSA.bc * V} 0 0 0 ${arc[1]}`, { c: K.pri, w: 4, dash: '9 9' }) + h.line(-900, 340, 1540, 340, { w: 6 }) + h.ang(A2, B2, C2, '30°', { r: 62, lr: 112, size: 36, w: 5 }) + rod(A2, B2, 'pur') + (one ? rod(B2, C2, 'pri') : '') + rod(B2, end, 'pri') + [A2, B2, end].map(nail).join('');
        s += pop(A2[0] - 30, 372, 1, 'A', 36) + pop(B2[0], 100, 1, 'B', 36) + side(A2, B2, '8', 32, 40, K.pur) + (N === 7 ? side(B2, end, '5', 30, 40, K.pri, at(t, 0.95, 1)) + pop(130, 120, at(t, 0.08, 0.16), '像鐘擺', 44) : pop(130, 110, at(t, 0.54, 0.59), '碰到兩次', 44));
        s += h.g(one, h.circ(C2[0], C2[1], 12, { fill: K.blue, c: K.ink, w: 4 })) + sub(C2[0], one, '2', K.blue) + h.g(two, h.circ(C1[0], C1[1], 12, { fill: K.pri, c: K.ink, w: 4 })) + sub(C1[0], two, '1', K.pri);
      } else if (N === 8) {   // 拆成左右兩個完整的三角形
        const m = E(t, 0.66, 0.8), z = h.lerp(1, 0.64, m), lab = at(t, 0.8, 0.86);
        s += chips([['AB＝8', 'pur'], ['BC＝5', 'pri'], ['∠A＝30°', 'ink']]);
        s += [[C2, 278, 'blue', '2'], [C1, 20, 'pri', '1']].map(([c, x, col, n]) => {
          const [a, b, e] = [A2, B2, c].map(p => [h.lerp(A2[0], x, m) + (p[0] - A2[0]) * z, 340 + (p[1] - 340) * z - 10 * m]);
          return tri([a, b, e], col) + rod(a, b, 'pur') + rod(b, e, 'pri') + [a, b].map(nail).join('') + h.circ(e[0], e[1], 10, { fill: K[col], c: K.ink, w: 4 }) + h.ang(a, b, e, '', { r: 42, w: 5, op: lab }) + pop(a[0] + 92, a[1] - 15, lab, '30°', 32) + side(a, b, '8', 30, 38, K.pur, lab) + side(b, e, '5', 28, 38, K.pri, lab) + pop(a[0] + 4, 364, lab, 'A', 36) + pop(b[0], b[1] - 30, lab, 'B', 36) + pop(e[0] - 9, 364, lab, 'C', 36, K[col]) + pop(e[0] + 15, 374, lab, n, 32, K[col]);
        }).join('') + pop(190, 100, at(t, 0.84, 0.9), '兩個不一樣', 44) + pop(480, 100, at(t, 0.91, 0.97), 'SSA 不夠', 44, K.no);
      }
      if (N === 9) {
        const a0 = Math.atan2(HH[1] - TT[1], HH[0] - TT[0]) * 180 / Math.PI, k = E(t, 0.08, 0.56), e = on(TT, RHS.hyp * W, -a0 * k), done = at(t, 0.56, 0.64);
        s += chips([['斜邊 13', 'pur'], ['一股 5', 'pri'], ['直角', 'ink']]) + tri([R, TT, HH], 'ok', { c: 'none', op: done }) + h.line(-900, R[1], 1540, R[1], { w: 6 }) + (done ? h.seg(R, HH, { c: K.ok, w: 9, op: done }) : '') + h.right(R, TT, HH, { s: 30, w: 5 }) + rod(R, TT, 'pri') + rod(TT, e, 'pur') + [R, TT, e].map(nail).join('');
        s += side(R, TT, '5', 36, 44, K.pri) + side(TT, e, '13', k < 0.5 ? 34 : 38, 44, K.pur) + pop(312, 374, at(t, 0.64, 0.74), '12', 44, K.ok) + say(120, 0.76, 'RHS', 56, K.ok) + say(178, 0.84, '只有一種', 36, K.ok);
      }
      if (N === 10) {   // 整塊搬過去疊好，再一對一對點名
        const P = [[130, 64], [60, 222], [250, 222]], Q = P.map(p => [p[0] + 330, p[1]]), cs = ['pri', 'blue', 'ok'], z = 52, xs = [148, 182, 216, 478, 512, 546], m = E(t, 0.02, 0.28), last = at(t, 0.78, 0.84);
        s += tri(P, 'ok', { fill: K.paper, c: K.ink }) + tri(Q, 'ok', { fill: K.paper, c: K.ink }) + (m > 0 && m < 1 ? tri(P.map((p, i) => h.mix(p, Q[i], m)), 'pur', { op: 0.75 }) : '') + (m >= 1 ? tri(Q, 'pur') : '') + h.g(last, [P, Q].map(q => h.seg(q[0], q[1], { w: 16 }) + h.seg(q[0], q[1], { c: K.pur, w: 10 })).join(''));
        s += names(P, 'ABC', K.ink, 38) + names(Q, 'DEF', K.ink, 38) + [[104, '△'], [320, '≅'], [434, '△']].map(([x, c]) => pop(x, 312, 1, c, z)).join('');
        cs.forEach((c, i) => { const g = at(t, 0.3 + i * 0.15, 0.36 + i * 0.15); s += [P[i], Q[i]].map(p => h.g(g, h.circ(p[0], p[1], 12, { fill: K[c], c: K.ink, w: 4 }))).join('') + [0, 3].map(j => pop(xs[i + j], 312, g > 0 ? 0.6 + 0.4 * g : 1, 'ABCDEF'[i + j], z, g > 0 ? K[c] : K.ink)).join(''); });
        s += h.g(last, h.line(134, 346, 197, 346, { c: K.pur, w: 7 }) + h.line(464, 346, 527, 346, { c: K.pur, w: 7 })) + pop(320, 372, at(t, 0.84, 0.94), 'AB 對 DE', 44, K.pur);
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
