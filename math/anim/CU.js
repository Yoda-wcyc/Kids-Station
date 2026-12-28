/* anim/CU.js — 🎬 CU 中垂線和角平分線（八下 3-4）：AB＝8、P 離 AB 有 3 → PA＝PB＝5（SAS）；OQ＝10 → 到兩邊的垂直距離都是 6（AAS）；斜著量 10 不是距離。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const AB = 8, HP = 3, OFF = 1, OQ = 10, DQ = 6, FOOT = Math.sqrt(OQ * OQ - DQ * DQ);    // P 離 AB 多遠、往右偏多少；OQ、Q 到兩邊的距離、O 到垂足
  const U = 44, A = [144, 300], B = [A[0] + AB * U, 300], M = [(A[0] + B[0]) / 2, 300], HA = Math.asin(DQ / OQ);   // HA＝角的一半
  const S = {
    id: 'CU', title: '中垂線和角平分線', icon: '🎯', H: 400, look: 2,
    key: { ab: AB, hp: HP, off: OFF, oq: OQ, dq: DQ, foot: FOOT, u: U, A, B, M },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: 'AB 長 8，中垂線從中點 M 垂直穿過去。P 在中垂線上走，PA 和 PB 會怎樣？', v: { p: 1 }, ms: 3800, lin: ['p'] },
      { t: '沿著中垂線對折，A 剛好疊到 B，PA 和 PB 看起來一樣長。但看起來還不夠，要說出理由。', v: { p: 2 }, ms: 3200, lin: ['p'] },
      { t: '左右兩個三角形：底都是 4、中間都是直角、共用 PM，所以 SAS 全等。對應邊一樣長，所以 PA＝PB。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: 'P 離 AB 有 3 的時候，PA＝PB＝5。P 走到中垂線的哪裡，兩邊都一樣長。', v: { p: 4 }, ms: 4000, lin: ['p'] },
      { t: '倒過來也對：到 A、B 一樣遠的點，都在中垂線上。往右偏一點，PA 約 5.8、PB 約 4.2，離 B 比較近。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '換成角：Q 在角平分線上，到兩邊的距離一樣嗎？先記住，距離要垂直量！', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '兩個三角形：角各一半、都有直角、共用 OQ，所以 AAS 全等。OQ＝10 時，兩段垂直距離都是 6。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '錯法：上面斜著量到 10，下面垂直量是 6，就說不一樣遠。斜的那段不是距離！', v: { p: 8 }, ms: 4000, lin: ['p'] },
      { t: '等腰三角形沿頂角平分線對折，左右也是 SAS 全等。所以這條線也是底邊的中垂線，兩個底角一樣大。', v: { p: 9 }, ms: 4200, lin: ['p'] },
      { t: '分清楚：中垂線是到兩個「點」一樣遠，角平分線是到兩條「邊」一樣遠。', v: { p: 10 }, ms: 4000, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (x, y, a, s, z, c, b) => b && t >= b ? '' : pop(x, y, at(t, a, a + 0.1), s, z, c);   // a 出現、b 收掉
      const side = (p, q, s, d, c, k) => { const L = h.dist(p, q), m = h.mix(p, q, 0.5); return pop(m[0] + (q[1] - p[1]) / L * d, m[1] - (q[0] - p[0]) / L * d, k, s, 42, c); };   // 線段旁邊的字；d 正的在 p→q 的左手邊
      const dot = (p, s, dx, dy, c, r) => h.circ(p[0], p[1], r || 9, { fill: c, c: K.ink, w: 3 }) + pop(p[0] + dx, p[1] + dy, 1, s, 36, c);
      const face = (ps, c, op) => h.poly(ps, { fill: c, op });   // 半透明的色塊，疊在紙上也看得到
      const axis = (p, q) => h.seg(p, q, { c: K.pur, w: 6, dash: '14 10' });   // 摺線＝中垂線、角平分線，都是紫色虛線
      const halfs = (o, dir, g) => [1, -1].map(z => h.circ(o[0] + 36 * Math.cos(dir + z * g / 2), o[1] + 36 * Math.sin(dir + z * g / 2), 5)).join('');   // 平分的兩個半角各點一點＝一樣大；dir＝平分線的方向、g＝半角
      let s = h.band(0, K.blueL);
      if (N < 6) {   // 一張紙：左半橘、右半白，P 在中間那條線上走
        const hi = N === 1 ? h.lerp(1, 5, E(t, 0.3, 0.8)) : N < 4 ? 5 : N === 4 ? (t < 0.4 ? h.lerp(5, 2, E(t, 0, 0.36)) : h.lerp(2, HP, E(t, 0.42, 0.62))) : HP, x = N === 5 ? OFF * E(t, 0.04, 0.4) : 0, P = [M[0] + x * U, 300 - hi * U];
        const f = N === 2 ? E(t, 0.02, 0.5) : N === 3 ? 1 - E(t, 0, 0.2) : 0, top = [M[0], 10], F = p => h.refl(p, M, top, f), A1 = F(A), W = 226, flat = f < 0.02, leg = N > 1 ? 1 : E(t, 0.1, 0.3);
        const half = (z, fill) => h.path('M' + [[M[0], 10], [M[0] + z * W, 10], [M[0] + z * W, 350], [M[0], 350]].map(p => (z < 0 ? F(p) : p).map(n => n.toFixed(1)).join(' ')).join('L'), { fill, c: K.ink, w: 4 });
        s += half(1, K.paper) + (flat ? '' : h.rect(M[0] - W, 10, W, 340, { c: K.mute, w: 3, dash: '9 9' })) + half(-1, K.priL);
        const k3 = [0.22, 0.38, 0.54].map(a => N === 3 ? at(t, a, a + 0.08) : 0), all = N === 3 ? at(t, 0.72, 0.8) : 0;   // 第 3 步：底、直角、共用邊，一樣一樣亮
        s += face([A, M, P], K.pri, 0.4 * all) + face([B, M, P], K.blue, 0.3 * all) + axis([M[0], 350], top);
        s += h.g(1, h.right(M, B, top, { s: 24, c: K.pur, w: 5 }) + (Math.abs(f - 0.5) > 0.1 ? h.right(M, A1, top, { s: 24, c: K.pur, w: 5 }) : '')) + (k3[1] ? h.g(k3[1], h.right(M, B, top, { s: 30, c: K.pur, w: 9 }) + h.right(M, A, top, { s: 30, c: K.pur, w: 9 })) : '');
        s += h.seg(M, B, { c: K.blue, w: 6 + 6 * k3[0] }) + h.seg(M, A1, { c: K.pri, w: 6 + 6 * k3[0] });
        if (N === 5) s += h.g(0.6, h.seg([M[0], P[1]], A, { c: K.pri, w: 4, dash: '8 9' }) + h.seg([M[0], P[1]], B, { c: K.blue, w: 4, dash: '8 9' }) + h.circ(M[0], P[1], 7, { fill: K.pur }));
        s += h.seg(P, h.mix(P, B, leg), { c: K.blue, w: 8 }) + h.seg(P, h.mix(P, A1, leg), { c: K.pri, w: 8, dash: f > 0.97 ? '14 14' : '' });
        if (k3[2]) s += h.g(k3[2], h.seg(P, M, { c: K.pur, w: 12 }));
        const eq = N === 1 ? 0 : N === 3 ? at(t, 0.84, 0.9) : N === 4 ? 1 : 0; if (eq) s += h.g(eq, h.tick(P, A, 2, { s: 14, at: 0.74 }) + h.tick(P, B, 2, { s: 14, at: 0.74 }));
        s += dot(B, 'B', 0, 30, K.blue) + h.circ(A1[0], A1[1], 9, { fill: K.pri, c: K.ink, w: 3 }) + (flat ? pop(A[0], 330, 1, 'A', 36, K.pri) : pop(B[0] + 28, 274, at(f, 0.93, 1), 'A', 36, K.pri)) + dot(M, 'M', 28, 30, K.ink) + dot(P, 'P', N === 5 ? 28 : 32, -14, K.pur, 11);
        if (N === 1) s += pop(254, 34, 1, '中垂線', 36, K.pur) + say(98, 376, 0.02, 'AB＝8', 40) + say(420, 376, 0.8, 'PA、PB 會怎樣？', 40);
        if (N === 2) s += say(190, 376, 0.52, 'A 疊到 B', 40, K.ok) + say(450, 376, 0.78, '理由是什麼？', 40);
        if (N === 3) s += pop(232, 328, k3[0], '4', 40, K.pri) + pop(408, 328, k3[0], '4', 40, K.blue) + say(120, 376, 0.22, '底都是 4', 38, K.ink, 0.72) + say(320, 376, 0.38, '都是直角', 38, K.pur, 0.72) + say(520, 376, 0.54, '共用 PM', 38, K.pur, 0.72) + say(190, 376, 0.72, 'SAS 全等', 44, K.ok) + say(450, 376, 0.86, 'PA＝PB', 48, K.ok);
        if (N === 4) s += h.seg(P, M, { c: K.pur, w: 8, op: at(t, 0.62, 0.68) }) + pop(346, 244, at(t, 0.64, 0.72), '3', 42, K.pur) + side(A, P, '5', 32, K.pri, at(t, 0.72, 0.8)) + side(P, B, '5', 32, K.blue, at(t, 0.72, 0.8)) + say(320, 376, 0.06, '一直一樣長', 40, K.ink, 0.78) + say(320, 376, 0.8, 'PA＝PB＝5', 48, K.ok);
        if (N === 5) s += side(A, P, h.n(Math.hypot(AB / 2 + OFF, HP), 1), 54, K.pri, at(t, 0.44, 0.54)) + side(P, B, h.n(Math.hypot(AB / 2 - OFF, HP), 1), 42, K.blue, at(t, 0.54, 0.64)) + say(170, 376, 0.68, 'PA＞PB', 44) + say(450, 376, 0.82, '離 B 比較近', 40, K.blue);
      } else if (N < 9) {   // 角：上面那邊橘、下面那邊藍；第 8 步鏡頭拉遠，才放得下斜的那段
        const u = N === 8 ? h.lerp(30, 19, E(t, 0, 0.14)) : 30, O = [90, 200], on = (r, g) => [O[0] + r * u * Math.cos(HA), O[1] - g * r * u * Math.sin(HA)], Q = [O[0] + OQ * u, 200], arm = 318 / u, foot = N === 6 ? h.lerp(3.4, FOOT, E(t, 0.16, 0.66)) : FOOT, C = on(foot, 1), D = on(foot, -1), sq = N === 6 ? at(t, 0.68, 0.76) : 1;
        const k = [0.02, 0.18, 0.34].map(a => N === 7 ? at(t, a, a + 0.08) : 0), all = N === 7 ? at(t, 0.48, 0.54) : 0, fo = N === 7 ? E(t, 0.54, 0.74) : 0, X = 540;
        s += face([O, C, Q], K.pri, 0.4 * all) + face([O, D, Q], K.blue, 0.3 * all) + (fo > 0 && fo < 1 ? h.poly([O, h.mix(C, D, fo), Q], { fill: K.priL, c: K.pri, w: 5, op: 0.85 }) : '');
        s += h.seg(O, on(arm, 1), { c: K.pri, w: 7 }) + h.seg(O, on(arm, -1), { c: K.blue, w: 7 }) + axis(O, [O[0] + (N === 8 ? 300 : 350), 200]) + h.g(k[2], h.seg(O, Q, { c: K.pur, w: 12 }));
        s += [[C, K.pri], [D, K.blue]].map(([p, c]) => h.ang(O, p, Q, '', { r: 58, c, w: 4 + 4 * k[0] }) + h.g(sq, h.right(p, O, Q, { s: 24, c: K.ink, w: 4 + 3 * k[1] }))).join('') + halfs(O, 0, HA);
        if (N < 8) s += h.seg(Q, C, { c: K.pri, w: 9 }) + h.seg(Q, D, { c: K.blue, w: 9 }) + pop(C[0] - 26, C[1] - 28, sq, 'C', 36, K.pri) + pop(D[0] - 26, D[1] + 28, sq, 'D', 36, K.blue) + pop(382, 24, 1, 'A', 36, K.pri) + pop(382, 376, 1, 'B', 36, K.blue);
        if (N === 6) s += say(X, 60, 0.03, '一樣遠嗎？', 38) + say(X, 340, 0.76, '要垂直量', 44, K.ok);
        if (N === 7) s += say(X, 50, 0.02, '角各一半', 38) + say(X, 104, 0.18, '都有直角', 38) + say(X, 158, 0.34, '共用 OQ', 38, K.pur) + say(X, 340, 0.48, 'AAS 全等', 44, K.ok) + pop(250, 172, at(t, 0.76, 0.84), '10', 42, K.pur) + side(C, Q, '6', 32, K.pri, at(t, 0.84, 0.92)) + side(Q, D, '6', 32, K.blue, at(t, 0.84, 0.92));
        if (N === 8) {
          const z = E(t, 0.2, 0.5), bad = on(FOOT + Math.sqrt(OQ * OQ - DQ * DQ) * z, 1), land = at(t, 0.5, 0.58), hue = z > 0.12 ? K.no : K.pri;   // 還垂直時是對的（橘），斜了才變紅
          s += h.g(at(t, 0.76, 0.84), h.seg(Q, C, { c: K.ok, w: 7, dash: '10 10' })) + h.seg(Q, D, { c: K.ok, w: 10 }) + h.seg(Q, bad, { c: hue, w: 10 }) + h.circ(bad[0], bad[1], 8, { fill: hue, c: K.ink, w: 3 });
          s += side(Q, D, '6', 30, K.ok, at(t, 0.1, 0.18)) + side(bad, Q, '10', 40, K.no, land) + say(520, 80, 0.56, '距離 10 ✗', 44, K.no) + say(530, 136, 0.78, '斜的不算', 38, K.no) + say(530, 300, 0.12, '垂直量是 6', 40, K.ok);
        }
        s += dot(O, 'O', -34, 0, K.ink) + dot(Q, 'Q', N === 8 ? 34 : 32, N === 8 ? 24 : -22, K.pur, 11);
      } else if (N === 9) {   // 等腰三角形也是一張紙：左半橘、右半藍，摺過去再打開
        const f = t < 0.4 ? E(t, 0.02, 0.32) : 1 - E(t, 0.42, 0.64), A1 = [320, 56], B1 = [160, 330], C1 = [480, 330], D1 = [320, 330], q = h.refl(B1, A1, D1, f), done = at(t, 0.66, 0.74), same = at(t, 0.84, 0.92), g = Math.atan2(160, 274);
        s += h.poly([A1, D1, C1], { fill: K.paper, c: K.ink, w: 5 }) + (f > 0.02 ? h.poly([A1, B1, D1], { c: K.mute, w: 3, dash: '9 9' }) : '') + h.poly([A1, q, D1], { fill: K.priL, c: K.ink, w: 5 }) + axis([320, 20], [320, 392]);
        s += h.ang(A1, q, D1, '', { r: 54, c: K.pri, w: 5 }) + h.ang(A1, C1, D1, '', { r: 54, c: K.blue, w: 5 }) + (f < 0.02 ? halfs(A1, Math.PI / 2, g) : '');
        s += h.tick(A1, q, 1, { s: 13 }) + h.tick(A1, C1, 1, { s: 13 }) + h.g(done, h.tick(B1, D1, 2, { s: 13 }) + h.tick(D1, C1, 2, { s: 13 }) + h.right(D1, A1, C1, { s: 24, c: K.pur, w: 5 }) + h.right(D1, A1, B1, { s: 24, c: K.pur, w: 5 })) + h.g(same, h.ang(B1, A1, D1, '', { r: 50, n: 2, c: K.ok, w: 5 }) + h.ang(C1, A1, D1, '', { r: 50, n: 2, c: K.ok, w: 5 }));
        s += dot(A1, 'A', 36, -14, K.ink) + h.circ(q[0], q[1], 9, { fill: K.pri, c: K.ink, w: 3 }) + (f < 0.02 ? pop(B1[0], 366, 1, 'B', 36, K.pri) : pop(516, 312, at(f, 0.93, 1), 'B', 36, K.pri)) + dot(C1, 'C', 0, 36, K.blue) + dot(D1, 'D', 28, 36, K.ink);
        s += say(118, 60, 0.32, 'SAS 全等', 42, K.ok) + say(530, 60, 0.7, '也是中垂線', 38, K.pur) + say(530, 116, 0.86, '底角一樣大', 38, K.ok);
      } else {   // 左：到兩個點；右：到兩條邊。P、Q 一起沿著紫線走
        const w = E(t, 0.08, 0.4) - 0.5 * E(t, 0.44, 0.66), A1 = [60, 262], B1 = [260, 262], m = [160, 262], P = [160, h.lerp(196, 70, w)], O = [368, 158], r = h.lerp(96, 210, w), Q = [O[0] + r, 158], on = (d, g) => [O[0] + d * Math.cos(HA), O[1] - g * d * Math.sin(HA)], F = r * Math.cos(HA);
        s += h.rect(14, 10, 296, 380, { fill: K.paper, c: K.ink, w: 4, rx: 16 }) + h.rect(330, 10, 296, 380, { fill: K.paper, c: K.ink, w: 4, rx: 16 });
        s += axis([160, 290], [160, 22]) + h.seg(A1, B1, { c: K.mute, w: 5 }) + h.right(m, B1, P, { s: 20, c: K.pur, w: 4 }) + axis(O, [610, 158]) + h.seg(O, on(222, 1), { c: K.pri, w: 11 }) + h.seg(O, on(222, -1), { c: K.blue, w: 11 });
        s += [[P, A1, 'pri'], [P, B1, 'blue'], [Q, on(F, 1), 'pri'], [Q, on(F, -1), 'blue']].map(([p, q, c], i) => h.seg(p, q, { c: K[c], w: 7 }) + h.tick(p, q, i < 2 ? 1 : 2, { s: 12 }) + (i > 1 ? h.right(q, O, Q, { s: 18, w: 4 }) : '')).join('');
        s += h.circ(60, 262, 14, { fill: K.pri, c: K.ink, w: 4 }) + h.circ(260, 262, 14, { fill: K.blue, c: K.ink, w: 4 }) + dot(P, 'P', 30, -14, K.pur, 11) + dot(Q, 'Q', 26, -24, K.pur, 11);
        s += pop(160, 318, at(t, -0.05, 0.06), '中垂線', 40, K.pur) + pop(478, 318, at(t, 0, 0.1), '角平分線', 40, K.pur) + say(160, 364, 0.66, '兩個「點」', 40) + say(478, 364, 0.8, '兩條「邊」', 40);
      }
      return s;
    },
    prac: [
      { q: 'P 在 AB 的中垂線上，PA＝3x−2，PB＝19。x 是多少？', calc: { f: 'eq', a: 3, b: 2, pb: 19 }, fields: [{ lab: 'x＝', t: 'num' }], ans: [7],
        why: 'P 在中垂線上，所以 PA＝PB。3x−2＝19，3x＝21，x＝7。寫 19 是把 PA 的長當成 x，還沒把 x 解出來。' },
      { q: 'Q 在 ∠AOB 的平分線上，OQ＝10，Q 到 OA 的垂直距離是 6。Q 到 OB 的垂直距離是多少？', calc: { f: 'dist', oq: 10, d: 6 }, opts: ['10', '8', '6'], ans: 2,
        why: '角平分線上的點，到兩邊的垂直距離一樣，所以也是 6。10 是斜的 OQ，不是距離；8 是頂點 O 到垂足的長，因為 6^{2}＋8^{2}＝10^{2}。' },
      { q: '△ABC 中，AC＝12、BC＝7。AB 的中垂線交 AC 於 D，△BCD 的周長是多少？', calc: { f: 'peri', ac: 12, bc: 7 }, opts: ['12', '19', '26', '24'], ans: 1,
        why: 'D 在 AB 的中垂線上，所以 BD＝AD。BD＋DC＝AD＋DC＝AC＝12，再加 BC，12＋7＝19。12 是漏了 BC；26 是 BC 多加一次；24 是把 BC 也當成 12。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CU = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
