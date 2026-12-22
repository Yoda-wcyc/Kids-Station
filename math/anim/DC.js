/* anim/DC.js — 🎬 DC 平行線段：要跟整條邊比（九上 1-2）：DE 平行 BC、AD：DB＝2：3、BC＝15 → DE＝15×2/5＝6，不是 15×2/3＝10；中點時 7.5；25 塊小磚，上面 4 塊、梯形 21 塊。
   三角形 A、B、C 的位置和顏色跟 DB 一樣（△ADE 橘）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TRI = [[170, 50], [30, 340], [420, 340]];   // A、B、C，同 DB
  const N = 5, M = 2, BC = 15, OFF = 326;           // 切 5 排，DE 在第 2 排下面；OFF：小三角形拿到右邊要移多遠
  const DE = BC * M / N, BAD = BC * M / (N - M);
  const S = {
    id: 'DC', title: '平行線段：要跟整條邊比', icon: '📏', H: 392,
    key: { tri: TRI, n: N, m: M, bc: BC, off: OFF, de: DE, bad: BAD, half: BC / 2, top: 4, all: 25, rest: 21 },
    // p＝第幾步；d：D 在 AB 的第幾份（2 或 2.5）；sl：DE 往下滑；ar：角從 B、C 滑到 D、E；mv：小三角形拿到右邊；up：BC 的 2 份移到 DE；bk：鋪了幾排磚；ed：描邊
    v0: { p: 0, d: M, sl: 0, ar: 0, mv: 0, up: 0, bk: 0, ed: 0 },
    steps: [
      { t: 'DE 平行 BC，AD：DB＝2：3，BC＝15 公分。DE 多長？', v: { p: 1, sl: 1 }, ms: 1800 },
      { t: '很多人直接套 2：3，算成 15×[[2/3]]＝10 公分，這樣對嗎？等一下檢查。', v: { p: 2 }, ms: 1500 },
      { t: 'DE 平行 BC，同位角一樣大。小三角形和大三角形的角都一樣，所以形狀一樣，叫相似。', v: { p: 3, ar: 1 }, ms: 2800 },
      { t: '把小三角形拿起來，和大的比。小的 AD 對到的是整條 AB，不是只有 DB。', v: { p: 4, mv: 1 }, ms: 2600 },
      { t: 'AD：AB＝2：5，DE：BC 也是 2：5。15 分成 5 份取 2 份，DE＝15×[[2/5]]＝6 公分。', v: { p: 5, mv: 0, up: 1 }, ms: 3000 },
      { t: '切成一樣的小磚檢查：DE 有 2 塊寬，每塊 3 公分，也是 6。剛才的 10 太長，凸出去了。', v: { p: 6, bk: N }, ms: 3000, lin: ['bk'] },
      { t: '如果 D、E 剛好是兩邊的中點，AD：AB＝1：2。DE 就是 BC 的一半，15÷2＝7.5 公分。', v: { p: 7, d: N / 2, bk: 0 }, ms: 2200 },
      { t: '回到 2：5，改看面積。上面有 1＋3＝4 塊小磚，整個是 1＋3＋5＋7＋9＝25 塊。', v: { p: 8, d: M, bk: N }, ms: 3200, lin: ['bk'] },
      { t: '邊長是 2：5，面積是 2×2：5×5＝4：25。底和高都變了，所以要乘兩次。', v: { p: 9, ed: 1 }, ms: 2600 },
      { t: '下面的梯形是 25−4＝21 塊，不是 25 塊。所以小三角形和梯形的面積比是 4：21。', v: { p: 10, mv: 1 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, X = 528, [A, B, Q] = TRI, sub = (p, q) => [p[0] - q[0], p[1] - q[1]], add = (p, q) => [p[0] + q[0], p[1] + q[1]];
      const hold = (a, b) => Math.min(c1((v.p - a + 1) * 4 - 1), c1(1 - (v.p - b) * 4)), late = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o));
      const F = (y, s, size, o) => h.math(X, y, s, Object.assign({ size: size || 28 }, o));
      const box = (y, s, k, size) => h.rect(X - 100, y, 200, 48, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + 33, s, size || 26);
      const sl = late(v.sl), d = sl * v.d / N, D = h.mix(A, B, d), E = h.mix(A, Q, d), go = late(v.mv) * OFF, m = p => [p[0] + go, p[1]], inn = hold(1, 10);
      const at = (i, j) => [A[0] + (B[0] - A[0]) * i / N + (Q[0] - B[0]) * j / N, A[1] + (B[1] - A[1]) * i / N];   // 第 i 條橫線、左邊數來第 j 個點
      const u = (Q[0] - B[0]) / BC;                                                                          // 1 公分幾格
      let s = '';

      // 小磚：第 r 排有 r＋1 塊正的、r 塊倒的；上面 M 排是橘色，會跟著小三角形移動
      const bricks = Math.max(hold(6, 6), hold(8, 10)), pile = lo => { let g = ''; for (let r = lo ? M : 0; r < (lo ? N : M); r++) { const op = c1(v.bk - r); for (let j = 0; j <= r; j++) { const o = { fill: lo ? C.blueL : C.priL, c: lo ? C.blue : C.pri, w: 2, op }; g += h.poly([at(r, j), at(r + 1, j), at(r + 1, j + 1)], o) + (j < r ? h.poly([at(r, j), at(r, j + 1), at(r + 1, j + 1)], o) : ''); } } return g; };
      const small = h.poly([A, D, E].map(m), { fill: C.priL, c: C.pri, w: 3 });
      s += h.g(inn, h.g(bricks, pile(1)) + small + h.g(bricks, h.g(1, pile(0), `translate(${Math.round(go * 10) / 10} 0)`)));
      const cut = hold(10, 10) * late(v.mv);   // 小三角形拿走以後，大的只剩梯形
      s += h.g(inn, h.poly(TRI, { c: C.ink, w: 3, op: 1 - cut }) + h.g(cut, h.poly([D, B, Q, E], { c: C.ink, w: 3 }) + h.path(`M${D}L${A}L${E}`, { c: C.mute, w: 2.5, dash: '7 6' })) + h.seg(m(D), m(E), { c: C.pri, w: 6 }));
      s += h.g(Math.max(hold(1, 2), hold(7, 7)) * sl, h.tick(D, E, 1, { arrow: 1, at: 0.25 }) + h.tick(B, Q, 1, { arrow: 1, at: 0.25 }));

      // 錯的 10 公分：第 2 步先躺在下面，第 6 步拿去跟 DE 比
      const w = BAD * u;
      s += h.g(hold(2, 2), h.line(46, 318, 46 + w, 318, { c: C.no, w: 10 }) + T(46 + w / 2, 304, '10 公分？', 26, { fill: C.no }));
      s += h.g(hold(6, 6) * c1(v.bk - 4), h.line(D[0], D[1], D[0] + w, D[1], { c: C.no, w: 9 }) + h.seg(D, E, { c: C.pri, w: 9 }) + T(D[0] + w - 24, 202, '✗ 10', 26, { fill: C.no }));

      // 同位角：∠B、∠C 往上滑到 D、E
      const ar = late(v.ar), turn = (V, W, a, b, o) => { const f = t => { const z = h.mix(V, W, t); return h.ang(z, add(z, sub(a, V)), add(z, sub(b, V)), '', o); }; return f(0) + f(ar); };
      s += h.g(hold(3, 3), turn(B, D, A, Q, { c: C.blue, fill: C.blueL, r: 38 }) + turn(Q, E, A, B, { c: C.pur, fill: C.purL, r: 38, n: 2 }));
      // 整條 AB 對 AD
      s += h.g(hold(4, 4), h.seg(A, B, { c: C.ok, w: 9 }) + h.seg(m(A), m(D), { c: C.ok, w: 9 }));
      // BC 分 5 份，取 2 份往上移到 DE
      const two = [0, 1].map(j => h.mix(at(N, j * M), at(M, j * M), late(v.up)));
      s += h.g(hold(5, 5), [0, 1, 2, 3, 4, 5].map(j => { const p = at(N, j); return h.line(p[0], p[1] - 14, p[0], p[1], { c: C.ink, w: 3 }); }).join('') + h.seg(at(N, 0), at(N, M), { c: C.pri, w: 9 }) + h.seg(two[0], two[1], { c: C.pri, w: 9 }));
      // 描邊：小的先、大的後
      const trace = (P, k, c) => { const L = P.map((p, i) => h.dist(p, P[(i + 1) % 3])), all = L[0] + L[1] + L[2]; let left = all * k, g = ''; P.forEach((p, i) => { if (left > 0.5) g += h.seg(p, h.mix(p, P[(i + 1) % 3], c1(left / L[i])), { c, w: 8 }); left -= L[i]; }); return g; };
      s += h.g(hold(9, 9), trace(TRI, c1(v.ed * 2 - 1), C.blue) + trace([A, D, E], c1(v.ed * 2), C.pri));
      s += h.g(hold(7, 7), h.tick(A, D, 1) + h.tick(D, B, 1) + h.tick(A, E, 2) + h.tick(E, Q, 2));

      // 圖上的數字
      const lab = (a, b, t, op) => { const p = h.mix(A, B, (a + b) / 2); return T(p[0] - 22, p[1] - 1, t, 28, { op }); };
      s += h.g(Math.max(hold(1, 5) * sl, 0), lab(0, d, M, 1) + lab(d, 1, N - M, 1));
      s += T(225, 374, '15 公分', 26, { op: hold(1, 7) });
      const de = (t, op) => T((D[0] + E[0]) / 2, D[1] + 30, t, 26, { op });
      s += de('？', hold(1, 3) * sl) + de('6 公分', hold(5, 5) * late(late(v.up))) + de('7.5 公分', hold(7, 7));
      s += h.g(hold(6, 6), [0, 1].map(j => T((at(M, j)[0] + at(M, j + 1)[0]) / 2, D[1] + 30, 3, 24, { op: c1(v.bk - 4) })).join('') + [0, 1, 2, 3, 4].map(j => T((at(N, j)[0] + at(N, j + 1)[0]) / 2, B[1] - 10, 3, 24, { op: c1(v.bk - 4) })).join(''));
      for (let r = 0; r < N; r++) { const p = at(r + 0.5, r + 0.5); s += T(p[0] + 30, p[1] + 9, 2 * r + 1, 26, { fill: r < M ? C.pri : C.blue, op: hold(8, 8) * c1(v.bk - r) }); }
      s += T(225, 374, '梯形 21 塊', 26, { fill: C.blue, op: hold(10, 10) });

      // 頂點名
      const nm = p => h.pt(p(A), 'A') + h.g(late(sl), h.pt(p(D), 'D', { dx: -24, dy: 0, c: C.pri }) + h.pt(p(E), 'E', { dx: 24, dy: -20 * hold(6, 6), c: C.pri }));
      s += h.g(inn, h.pt(B, 'B', { dy: 26 }) + h.pt(Q, 'C', { dy: 26 }) + nm(p => p) + (go > 60 ? h.g(c1(go / 60 - 1), nm(m)) : ''));

      // 右邊的說明
      s += h.g(hold(1, 1), T(X, 70, 'DE 平行 BC', 28) + T(X, 114, 'AD：DB＝2：3', 28) + T(X, 158, 'BC＝15 公分', 28) + box(182, 'DE＝？', 'pri', 28));
      s += h.g(hold(2, 2), T(X, 70, '直接套 2：3', 28) + F(136, '15×[[2/3]]＝10', 30, { fill: C.no }) + T(X, 214, '對嗎？', 30));
      s += h.g(hold(3, 3), T(X, 62, '∠D＝∠B', 28, { fill: C.blue }) + T(X, 104, '∠E＝∠C', 28, { fill: C.pur }) + T(X, 146, '∠A 共用', 28) + box(170, '角都一樣：相似', 'pri', 26));
      s += h.g(hold(4, 4) * late(v.mv), T(X, 226, 'AD：AB', 28, { fill: C.ok }) + T(X, 266, '＝2：(2＋3)', 28) + box(284, '＝2：5', 'pri', 30) + T(X + 10, 368, '✗ 不是 2：3', 26, { fill: C.no }));
      s += h.g(hold(5, 5), T(X, 62, 'DE：BC＝2：5', 28) + F(130, 'DE＝15×[[2/5]]', 28) + box(172, '＝6 公分', 'pri', 30));
      s += h.g(hold(6, 6), T(X, 58, 'BC 是 5 塊寬', 26) + T(X, 96, '一塊 15÷5＝3', 26) + T(X, 134, 'DE 是 2 塊寬', 26) + box(236, '✓ 3×2＝6', 'ok', 28));
      s += h.g(hold(7, 7), T(X, 70, 'D、E 是中點', 28) + T(X, 114, 'AD：AB＝1：2', 28) + T(X, 158, 'DE＝15÷2', 28) + box(180, '＝7.5 公分', 'pri', 28));
      s += h.g(hold(8, 8), T(X, 62, '上面', 26, { fill: C.pri }) + T(X, 98, '1＋3＝4 塊', 28) + T(X, 164, '整個', 26, { fill: C.blue }) + T(X, 200, '1＋3＋5＋7＋9', 26) + T(X, 238, '＝25 塊', 28));
      s += h.g(hold(9, 9), T(X, 62, '小的 2×2＝4', 28, { fill: C.pri }) + T(X, 106, '大的 5×5＝25', 28, { fill: C.blue }) + T(X, 160, '面積比', 26) + box(176, '4：25', 'pri', 32));
      s += h.g(hold(10, 10) * late(v.mv), T(X, 214, '4 塊', 28, { fill: C.pri }) + T(X, 256, '25−4＝21', 28, { fill: C.blue }) + box(274, '4：21', 'pri', 32) + T(X + 10, 362, '✗ 不是 4：25', 26, { fill: C.no }));
      return s;
    },
    prac: [
      { q: '△ABC 中，D 在 AB 上、E 在 AC 上，DE 平行 BC。AD＝2、DB＝4、DE＝5，BC＝？', calc: { f: 'base', ad: 2, db: 4, de: 5 }, opts: ['10', '7', '15'], ans: 2,
        why: '要跟整條 AB 比：AB＝2＋4＝6，AD：AB＝2：6＝1：3，所以 BC＝5×3＝15。選 10 是拿 DB 去配，算成 5×4÷2。選 7 是用加的：2 到 4 多 2，就寫 5＋2＝7，可是比要用乘除。' },
      { q: '一個三角形的三邊是 12、16、18 公分。把三邊的中點連起來，裡面新三角形的周長是幾公分？', calc: { f: 'mid', s: [12, 16, 18] }, fields: [{ t: 'num', suf: '公分' }], ans: [23],
        why: '每一條中點連線，都是對面那條邊的一半：6＋8＋9＝23。填 46 是把原來的三邊加起來，忘了每條都只有一半。' },
      { q: '△ABC 中，D 在 AB 上、E 在 AC 上，DE 平行 BC，AD：DB＝1：2。△ABC 的面積是 45，△ADE 的面積是多少？', calc: { f: 'area', a: 1, b: 2, all: 45 }, opts: ['5', '15', '11.25'], ans: 0,
        why: '跟整條邊比是 1：3，面積比是 1×1：3×3＝1：9，45÷9＝5。選 15 是只乘了一次 [[1/3]]，面積要乘兩次。選 11.25 是用 1：2 去算，45÷4，忘了要跟整條邊比。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DC = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
