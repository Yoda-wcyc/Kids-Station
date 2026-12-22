/* anim/BF.js — 🎬 BF 直角坐標（七下 2-1）：(3, 2) 先往右 3、再往上 2；順序反了走到 (2, 3)；四個象限逆時針數；(0, −4) 站在 y 軸上；(−3, 2) 離 x 軸看上下。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = [3, 2], B = [2, 3], L = [-3, 2], Z = [0, -4], M = [-1, 2];   // B＝順序走反；Z＝軸上的點；M＝最後一步把 L 左右移到這裡
  const PL = { ox: 190, oy: 214, u: 40, n: 4 };
  const S = {
    id: 'BF', title: '直角坐標：先左右、再上下', icon: '🗺️', H: 400,
    key: { a: A, b: B, l: L, z: Z, m: M, pl: PL },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '從原點 O 出發，要走到 (3, 2)。第一個數 3 叫 x 坐標，管左右：往右走 3 格。', v: { p: 1 }, ms: 1600 },
      { t: '第二個數 2 叫 y 坐標，管上下：再往上走 2 格。到了，這裡就是 (3, 2)。', v: { p: 2 }, ms: 1400 },
      { t: '小心走反！先往上 3、再往右 2，會走到 (2, 3)，是不同的點。', v: { p: 3 }, ms: 2200 },
      { t: '換走 (−3, 2)。−3 是負的，所以往左走 3 格，再往上走 2 格。', v: { p: 4 }, ms: 2200 },
      { t: '兩條軸把平面分成四塊，每一塊叫一個象限。從右上開始，逆時針數：一、二、三、四。', v: { p: 5 }, ms: 3000 },
      { t: '右邊的 x 是正的，左邊是負的；上面的 y 是正的，下面是負的。四塊的正負號都不一樣。', v: { p: 6 }, ms: 1800 },
      { t: '(0, −4)：左右不走，往下走 4 格。它站在 y 軸上，不屬於任何一個象限。', v: { p: 7 }, ms: 1800 },
      { t: '(−3, 2) 往下量到 x 軸是 2 格，往右量到 y 軸是 3 格。離 x 軸多遠，看的是上下。', v: { p: 8 }, ms: 1800 },
      { t: '把點左右移動，離 x 軸一直是 2 格。所以離 x 軸多遠要看 y 坐標，不是看 x 坐標的 −3。', v: { p: 9 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(c1((p - a + 0.5) * 2), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));                                       // 第 n 步裡 a～b 這段時間的進度
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o)), X = 515;
      const P = h.plane(PL.ox, PL.oy, PL.u, [-PL.n, PL.n], [-PL.n, PL.n]);
      const nm = q => `(${h.n(q[0])}, ${h.n(q[1])})`;
      // 右邊的大坐標：左右藍、上下紫，跟走的箭頭同色
      const pair = (y, q, z) => { const a = [['(', C.ink], [h.n(q[0]), C.blue], [',', C.ink], ['', 0], [h.n(q[1]), C.pur], [')', C.ink]], w = a.map(k => k[0] ? h.mathW(k[0], z) : z * 0.25); let x = X - w.reduce((m, n) => m + n, 0) / 2; return a.map((k, i) => { const s = k[0] ? h.math(x, y, k[0], { size: z, fill: k[1], anchor: 'start' }) : ''; x += w[i]; return s; }).join(''); };
      // 先左右（kx）、再上下（ky）
      const walk = (q, kx, ky, leg, op) => { const e = [q[0] * kx, q[1] * ky]; return h.g(op, h.g(leg, h.arrow(P.at(0, 0), P.at(e[0], 0), { c: C.blue, w: 7, s: 16 }) + h.arrow(P.at(q[0], 0), P.at(q[0], e[1]), { c: C.pur, w: 7, s: 16 })) + P.dot(ky ? q[0] : e[0], e[1], '', { r: 9 }) + P.dot(q[0], q[1], nm(q), { r: 9, dx: q[0] > 0 ? 12 : 0, dy: -28, op: ky >= 1 ? 1 : 0 })); };
      let s = '';

      // 象限的底色（畫在格線下面）
      const Q = [[1, 1, C.priL, '第一象限', '(＋, ＋)'], [-1, 1, C.okL, '第二象限', '(−, ＋)'], [-1, -1, C.purL, '第三象限', '(−, −)'], [1, -1, C.blueL, '第四象限', '(＋, −)']], qk = i => c1(pr(5, 0.5) * 4 - i), side = PL.n * PL.u;
      s += h.g(sh(5, 6), Q.map((q, i) => h.rect(q[0] > 0 ? PL.ox : PL.ox - side, q[1] > 0 ? PL.oy - side : PL.oy, side, side, { fill: q[2], op: qk(i) })).join(''));
      { const a = P.at(L[0], L[1]); s += h.seg(a, h.mix(a, P.at(0, L[1]), pr(8, 0.5, 1)), { c: C.blue, w: 7, op: sh(8, 8) }) + h.rect(164, a[1] - 11, 20, 22, { fill: C.paper, op: sh(8, 8) > 0 ? 1 : 0 }); }   // 先畫，再空出刻度的 2，線才不會穿過數字
      s += P.draw({ lab: p > 4.5 && p < 6.5 ? 0 : 1 });   // 看象限的時候先收掉刻度的數字，底色上才不會擠
      s += h.g(sh(5, 7), Q.map((q, i) => T(PL.ox + q[0] * 90, q[1] > 0 ? 100 : 296, q[3], 24, { op: c1(qk(i) * 2 - 1) }) + h.math(PL.ox + q[0] * 90, q[1] > 0 ? 146 : 342, q[4], { size: 26, op: sh(6, 6) })).join(''));

      // 走到 (3, 2)；走反的 (2, 3)
      s += walk(A, pr(1), pr(2), sh(1, 3), Math.min(sh(1, 4), c1(p * 5)));
      if (p > 2) { const a = pr(3, 0.1, 0.55), b = pr(3, 0.6, 1);
        s += h.g(c1((3.5 - p) * 2), h.arrow(P.at(0, 0), P.at(0, B[1] * a), { c: C.no, w: 7, s: 16 }) + h.arrow(P.at(0, B[1]), P.at(B[0] * b, B[1]), { c: C.no, w: 7, s: 16 }) + P.dot(B[0] * b, B[1] * a, '', { r: 9, c: C.no }) + P.dot(B[0], B[1], nm(B), { r: 9, dy: -28, c: C.no, op: b >= 1 ? 1 : 0 })); }
      // (−3, 2)
      if (p > 3) s += walk(L, pr(4, 0.4, 0.7), pr(4, 0.7, 1), 1, c1((4.5 - p) * 2) * pr(4, 0.3, 0.4));
      // (0, −4)
      if (p > 6) { const y = Z[1] * pr(7, 0.3, 1); s += h.g(c1((7.5 - p) * 2), h.arrow(P.at(0, 0), P.at(0, y), { c: C.pur, w: 7, s: 16 }) + P.dot(0, y, '', { r: 7 }) + P.dot(0, Z[1], nm(Z), { r: 7, dx: 50, dy: -20, op: p >= 7 ? 1 : 0 })); }
      // (−3, 2) 到兩軸的距離，再左右移
      { const mx = h.lerp(L[0], M[0], pr(9)), a = P.at(mx, L[1]), f = P.at(mx, 0), k = pr(8, 0.5, 1);
        s += h.g(sh(8, 9), h.seg(a, h.mix(a, f, k), { c: C.pur, w: 7 }) + h.math(a[0] - 20, a[1] + 48, String(L[1]), { size: 28, fill: C.pur, halo: 1 })
          + h.g(sh(8, 8), h.math(130, 122, String(-L[0]), { size: 28, fill: C.blue, halo: 1 }))
          + P.dot(L[0], L[1], '', { open: 1, op: p > 8 ? 1 : 0 }) + P.dot(mx, L[1], '', { r: 9 }) + P.dot(L[0], L[1], nm(L), { r: 1, dy: -28, op: sh(8, 8) }) + P.dot(M[0], M[1], nm(M), { r: 1, dx: -36, dy: -28, op: p >= 9 ? 1 : 0 })); }

      // 右邊的說明
      const row = (y, t, c) => T(X, y, t, 26, { fill: c });
      s += h.g(Math.min(sh(1, 2), c1(p * 4)), pair(110, A, 52) + row(190, '左右：往右 3', C.blue) + h.g(sh(2, 2), row(240, '上下：往上 2', C.pur)));
      s += h.g(sh(3, 3), pair(110, A, 48) + T(X, 172, '≠', 40) + pair(236, B, 48) + row(300, '✗ 順序反了', C.no));
      s += h.g(sh(4, 4), pair(110, L, 52) + row(190, '左右：往左 3', C.blue) + row(240, '上下：往上 2', C.pur));
      { const cx = X, cy = 200, r = 88, k = pr(5, 0.5), e = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)], end = 20 + 310 * k; let d = '';
        for (let i = 0; i <= 40; i++) { const q = e(20 + 310 * k * i / 40); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
        s += h.g(sh(5, 5), h.line(cx - 66, cy, cx + 66, cy, { c: C.mute, w: 3 }) + h.line(cx, cy - 66, cx, cy + 66, { c: C.mute, w: 3 }) + h.path(d, { c: C.pri, w: 5 }) + h.arrow(e(end - 8), e(end), { c: C.pri, w: 5, s: 20 }) + ['一', '二', '三', '四'].map((t, i) => T(cx + Q[i][0] * 32, cy - Q[i][1] * 32 + 10, t, 30, { op: c1(qk(i) * 2 - 1) })).join('') + T(cx, 330, '逆時針', 26, { fill: C.pri })); }
      s += h.g(sh(6, 6), row(110, '右邊：x 是正的', C.blue) + row(154, '左邊：x 是負的', C.blue) + row(226, '上面：y 是正的', C.pur) + row(270, '下面：y 是負的', C.pur));
      s += h.g(sh(7, 7), pair(100, Z, 48) + row(170, '左右：不走', C.blue) + row(216, '上下：往下 4', C.pur) + row(284, '站在 y 軸上', C.ink) + row(326, '不屬於任何象限', C.ink));
      s += h.g(sh(8, 8), pair(110, L, 48) + row(190, '離 x 軸 2 格', C.pur) + row(240, '離 y 軸 3 格', C.blue));
      s += h.g(sh(9, 9), row(130, '左右移動', C.blue) + row(190, '離 x 軸還是 2 格', C.pur) + row(260, '看 y 坐標', C.pur));
      return s;
    },
    prac: [
      { q: '第二象限的點，離 x 軸 4、離 y 軸 2，坐標是？', calc: { f: 'dist', q: 2, toX: 4, toY: 2 }, opts: ['(−4, 2)', '(2, 4)', '(−2, 4)', '(2, −4)'], ans: 2,
        why: '離 y 軸 2 看左右，第二象限在左邊，x＝−2；離 x 軸 4 看上下，y＝4，所以是 (−2, 4)。(−4, 2) 把兩個距離對調；(2, 4) 忘了負號；(2, −4) 在第四象限，是順時針數了。' },
      { q: '點 (0, −5) 在哪裡？', calc: { f: 'where', p: [0, -5] }, opts: ['第三象限', '第四象限', 'x 軸上', 'y 軸上'], ans: 3,
        why: '左右不走，往下走 5 格，站在 y 軸上。選第三、第四象限，是只看到往下的 −5，忘了左右沒走；選 x 軸上，是看到 x 坐標是 0 就以為在 x 軸。' },
      { q: '從原點往左走 5 格，再往下走 1 格，會到哪個點？', calc: { f: 'walk', dx: -5, dy: -1 }, row: 1, fields: [{ lab: '(', suf: '，', t: 'num', neg: 1 }, { suf: ')', t: 'num', neg: 1 }], ans: [-5, -1],
        why: '往左是負的，x＝−5；往下也是負的，y＝−1，所以是 (−5, −1)。寫 (−1, −5) 是順序反了；寫 (5, 1) 是忘了負號。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
