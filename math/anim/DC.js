/* anim/DC.js — 🎬 DC 平行線段：要跟整條邊比（九上 1-2）：DE 平行 BC、AD：DB＝2：3、BC＝15 → DE＝15×2/5＝6，不是 15×2/3＝10；中點時 7.5；25 塊小磚，上面 4 塊、梯形 21 塊。
   三角形 A、B、C 的位置和顏色跟 DB 一樣（△ADE 橘）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：三角形拆下來比、BC 切 5 份搬 2 份上去、小磚一排一排鋪、最後把小三角形拿走。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const TRI = [[170, 50], [30, 340], [420, 340]];   // A、B、C，同 DB
  const N5 = 5, M = 2, BC = 15, OFF = 326;           // 切 5 排，DE 在第 2 排下面；OFF：小三角形拿到右邊要移多遠
  const DE = BC * M / N5, BAD = BC * M / (N5 - M);
  const S = {
    id: 'DC', title: '平行線段：要跟整條邊比', icon: '📏', H: 388, look: 2,
    key: { tri: TRI, n: N5, m: M, bc: BC, off: OFF, de: DE, bad: BAD, half: BC / 2, top: 4, all: 25, rest: 21 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: 'DE 平行 BC，AD：DB＝2：3，BC＝15 公分。DE 多長？', v: { p: 1 }, ms: 2400, lin: ['p'] },
      { t: '很多人直接套 2：3，算成 15×[[2/3]]＝10 公分，這樣對嗎？等一下檢查。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: 'DE 平行 BC，同位角一樣大。小三角形和大三角形的角都一樣，所以形狀一樣，叫相似。', v: { p: 3 }, ms: 3600, lin: ['p'] },
      { t: '把小三角形拿起來，和大的比。小的 AD 對到的是整條 AB，不是只有 DB。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: 'AD：AB＝2：5，DE：BC 也是 2：5。15 分成 5 份取 2 份，DE＝15×[[2/5]]＝6 公分。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '切成一樣的小磚檢查：DE 有 2 塊寬，每塊 3 公分，也是 6。剛才的 10 太長，凸出去了。', v: { p: 6 }, ms: 4200, lin: ['p'] },
      { t: '如果 D、E 剛好是兩邊的中點，AD：AB＝1：2。DE 就是 BC 的一半，15÷2＝7.5 公分。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '回到 2：5，改看面積。上面有 1＋3＝4 塊小磚，整個是 1＋3＋5＋7＋9＝25 塊。', v: { p: 8 }, ms: 4600, lin: ['p'] },
      { t: '邊長是 2：5，面積是 2×2：5×5＝4：25。底和高都變了，所以要乘兩次。', v: { p: 9 }, ms: 3800, lin: ['p'] },
      { t: '下面的梯形是 25−4＝21 塊，不是 25 塊。所以小三角形和梯形的面積比是 4：21。', v: { p: 10 }, ms: 3800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, [A, B, Q] = TRI, u = (Q[0] - B[0]) / BC;   // 第 N 步演到 t（0～1）；Q 是圖上的 C；u＝1 公分幾格
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c, halo: 1 }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (x, y, a, s, z, c) => pop(x, y, at(t, a, a + 0.1), s, z, c), big = (p, q, c, o) => h.seg(p, q, Object.assign({ c, w: 11 }, o));
      const spot = (i, j) => [A[0] + (B[0] - A[0]) * i / N5 + (Q[0] - B[0]) * j / N5, A[1] + (B[1] - A[1]) * i / N5];   // 第 i 條橫線、左邊數來第 j 個點
      const sl = N === 1 ? E(t, 0, 0.4) : 1, d = N === 7 ? h.lerp(M, N5 / 2, E(t, 0.02, 0.2)) : N === 8 ? h.lerp(N5 / 2, M, E(t, 0, 0.12)) : M, D = h.mix(A, B, sl * d / N5), E1 = h.mix(A, Q, sl * d / N5);
      const go = OFF * (N === 4 ? E(t, 0, 0.28) : N === 5 ? 1 - E(t, 0, 0.2) : N === 10 ? E(t, 0, 0.36) : 0), mv = p => [p[0] + go, p[1]];   // 小三角形拿到右邊
      let s = h.band(0, C.purL) + h.poly(TRI, { fill: C.paper, op: N === 10 ? 1 - at(go, 0, 60) : 1 });

      // 小磚：第 r 排有 r＋1 塊正的、r 塊倒的；上面 M 排橘色，會跟著小三角形走
      const bk = N === 6 ? 5 * at(t, 0.02, 0.45) : N === 7 ? 0 : N === 8 ? 5 * at(t, 0.14, 0.72) : N > 8 ? 5 : 0;
      const brick = (r0, r1) => { let g = ''; for (let r = r0; r < r1; r++) { let b = ''; const o = { fill: r < M ? C.priL : C.blueL, c: r < M ? C.pri : C.blue, w: 3 }; for (let j = 0; j <= r; j++) b += h.poly([spot(r, j), spot(r + 1, j), spot(r + 1, j + 1)], o) + (j < r ? h.poly([spot(r, j), spot(r, j + 1), spot(r + 1, j + 1)], o) : ''); g += h.g(at(bk, r, r + 0.5), b); } return g; };
      const cut = N === 10 ? at(go, 0, 60) : 0;   // 拿走以後，大的只剩梯形
      s += (bk ? brick(M, N5) : '') + h.poly(TRI, { c: C.ink, w: 5, op: 1 - cut }) + h.g(cut, h.poly([D, B, Q, E1], { c: C.ink, w: 5 }) + h.path(`M${D}L${A}L${E1}`, { c: C.mute, w: 4, dash: '10 8' }));
      if (go && N < 10) s += h.seg(D, E1, { c: C.mute, w: 4, dash: '10 8' });
      s += h.poly([A, D, E1].map(mv), { fill: C.priL, c: C.pri, w: 5 }) + (bk ? h.g(1, brick(0, M), `translate(${go.toFixed(1)} 0)`) + h.poly([A, D, E1].map(mv), { c: C.ink, w: 5 }) : '');
      if (N < 3 || N === 7) s += h.g(N === 1 ? at(t, 0.42, 0.5) : 1, h.tick(D, E1, 1, { arrow: 1, at: 0.25, s: 14 }) + h.tick(B, Q, 1, { arrow: 1, at: 0.25, s: 14 }));

      const three = [[D, B, A, Q, C.blue, 1], [E1, Q, A, B, C.pur, 2]];
      if (N === 2) s += h.line(B[0] + 16, 312, B[0] + 16 + BAD * u * E(t, 0.36, 0.62), 312, { c: C.no, w: 14, op: at(t, 0.36, 0.38) }) + say(176, 280, 0.6, '10？', 40, C.no);
      if (N === 3) three.forEach(([to, from, p, q, c, n], i) => {   // 同位角：從 B、C 沿著邊滑到 D、E，剛好一樣大
        const k = E(t, 0.12 + i * 0.26, 0.32 + i * 0.26), a = V => h.ang(V, h.mix(V, p, 0.5), [V[0] + q[0] - from[0], V[1] + q[1] - from[1]], '', { c, fill: c === C.pur ? C.purL : C.blueL, r: 46, n, w: 5 });
        s += h.g(at(t, i * 0.26, 0.06 + i * 0.26), a(from) + (k ? a(h.mix(from, to, k)) : ''));
      });
      if (N === 3) s += h.ang(A, B, Q, '', { c: C.ok, fill: C.okL, r: 46, w: 5, op: at(t, 0.6, 0.68) });
      if (N === 4) {   // 先比 DB（錯），再比整條 AB（對）
        const wrong = at(t, 0.36, 0.42) * (1 - at(t, 0.62, 0.66)), all = E(t, 0.66, 0.82);
        s += h.g(at(t, 0.28, 0.34), big(mv(A), mv(D), C.ok)) + h.g(wrong, big(D, B, C.no)) + (all ? big(A, h.mix(A, B, all), C.ok) : '');
      }
      if (N === 5) {   // BC 切 5 份，取 2 份搬上去，跟 DE 一樣長
        const cutN = i => at(t, 0.3 + i * 0.03, 0.34 + i * 0.03), k = E(t, 0.6, 0.8), lift = [0, 1].map(j => h.mix(spot(N5, j * M), spot(M, j * M), k));
        s += [0, 1, 2, 3, 4, 5].map(j => h.line(spot(N5, j)[0], B[1] - 16, spot(N5, j)[0], B[1] + 4, { w: 5, op: cutN(j) })).join('') + h.g(at(t, 0.5, 0.56), big(spot(N5, 0), spot(N5, M), C.pri) + big(lift[0], lift[1], C.pri));
      }
      if (N === 7) {   // 一半搬上去
        const k = E(t, 0.42, 0.64), hf = h.mix(B, Q, 0.5);
        s += h.g(at(t, 0.22, 0.28), h.tick(A, D, 1, { s: 13 }) + h.tick(D, B, 1, { s: 13 }) + h.tick(A, E1, 2, { s: 13 }) + h.tick(E1, Q, 2, { s: 13 })) + h.g(at(t, 0.34, 0.4), big(B, hf, C.pri) + big(h.mix(B, D, k), h.mix(hf, E1, k), C.pri));
      }
      if (N === 6) s += h.line(D[0], D[1], D[0] + BAD * u * E(t, 0.66, 0.8), D[1], { c: C.no, w: 14, op: at(t, 0.66, 0.67) }) + h.g(at(t, 0.46, 0.5), big(D, E1, C.pri));
      if (N === 9) {   // 描底和左邊：小的 2、2，大的 5、5
        const k = E(t, 0.02, 0.2), q = E(t, 0.26, 0.5);
        s += h.g(at(t, 0.26, 0.28), big(A, h.mix(A, B, q), C.blue) + big(B, h.mix(B, Q, q), C.blue)) + big([A[0] + 10, A[1] + 28], h.mix([A[0] + 10, A[1] + 28], [D[0] + 12, D[1]], k), C.pri) + big(D, h.mix(D, E1, k), C.pri);
      }

      // 圖上的數字
      const left = (a, b, x, k, c, dx = -28) => { const m = h.mix(A, B, (a + b) / 2 / N5); return pop(m[0] + dx, m[1] - 10, k, x, 38, c); };
      if (N < 6) s += left(0, M, M, N === 1 ? at(t, 0.44, 0.54) : 1, C.pri) + left(M, N5, N5 - M, N === 1 ? at(t, 0.5, 0.6) : 1);
      if (N < 8) s += pop(225, 366, 1, '15 公分', 38);
      const de = (x, k, c) => pop((D[0] + E1[0]) / 2, D[1] + 32, k, x, 38, c);
      if (N < 4) s += de('？', N === 1 ? at(t, 0.76, 0.86) : 1, C.pri);
      if (N === 5) s += de('6 公分', at(t, 0.88, 0.98), C.pri);
      if (N === 6) s += [0, 1].map(j => pop(D[0] + (j + 0.5) * 78, D[1] + 32, at(t, 0.48 + j * 0.05, 0.56 + j * 0.05), 3, 38, C.pri)).join('') + say(412, D[1], 0.8, '10', 42, C.no);
      if (N === 7) s += de('7.5 公分', at(t, 0.78, 0.88), C.pri);
      if (N === 8) for (let r = 0; r < N5; r++) { const p = spot(r + 0.5, r + 0.5); s += pop(p[0] + 34, p[1], at(bk, r + 0.4, r + 0.9), 2 * r + 1, 38, r < M ? C.pri : C.blue); }
      if (N === 9) s += pop(172, 134, at(t, 0.18, 0.26), M, 38, C.pri) + pop(192, D[1] + 32, at(t, 0.18, 0.26), M, 38, C.pri) + left(0, N5, N5, at(t, 0.48, 0.56), C.blue, -36) + pop(225, 366, at(t, 0.48, 0.56), N5, 38, C.blue);
      if (N === 10) s += pop(192 + go, 132, at(t, 0.4, 0.5), '4', 48, C.pri) + say(225, 262, 0.62, '21', 60, C.blue);

      // 頂點的名字；小三角形拿走時 D、E 跟著走
      const nm = (p, x, dx, dy, k = 1) => h.circ(p[0], p[1], 8, { op: k }) + (k > 0.5 ? pop(p[0] + dx, p[1] + dy, 1, x, 34) : '');
      if (N < 8) s += (go < 40 ? nm(A, 'A', 0, -26) : nm(A, 'A', 0, -26) + nm(mv(A), 'A', 0, -26)) + nm(B, 'B', 0, 28) + nm(Q, 'C', 0, 28) + nm(mv(D), 'D', -26, N === 4 || N === 5 ? 16 : -12, at(sl, 0.3, 0.6)) + nm(mv(E1), 'E', N === 4 ? 24 : 28, N === 4 ? 22 : N === 6 ? -20 : -10, at(sl, 0.3, 0.6));

      if (N > 7) s += (N < 10 ? nm(A, 'A', 0, -26) : '') + nm(B, 'B', 0, 28) + nm(Q, 'C', 0, 28);

      // 右邊的重點
      if (N === 1) s += say(450, 50, 0.52, 'AD：DB＝2：3', 40) + say(474, 110, 0.72, 'DE 多長？', 44);
      if (N === 2) s += say(470, 66, 0.02, '15×[[2/3]]＝10', 40, C.no) + say(496, 156, 0.72, '對嗎？', 46);
      if (N === 3) s += say(450, 50, 0.68, '角都一樣', 42) + say(474, 110, 0.82, '小、大相似', 42, C.ok);
      if (N === 4) s += h.g(1 - 0.45 * at(t, 0.62, 0.66), say(510, 292, 0.4, '只對 DB ✗', 40, C.no)) + say(494, 234, 0.8, 'AD 對整條 AB', 40, C.ok);
      if (N === 5) s += say(450, 50, 0.2, 'AD：AB＝2：5', 40) + say(470, 106, 0.4, 'DE：BC＝2：5', 40) + say(494, 188, 0.8, '15×[[2/5]]＝6', 40, C.pri);
      if (N === 6) s += say(450, 50, 0.5, '一塊寬 3', 42) + say(474, 106, 0.58, '3×2＝6 ✓', 44, C.ok) + say(520, D[1], 0.86, '太長 ✗', 40, C.no);
      if (N === 7) s += say(450, 50, 0.24, 'AD：AB＝1：2', 40) + say(474, 110, 0.68, '15÷2＝7.5', 44, C.pri);
      if (N === 8) s += say(420, 50, 0.4, '1＋3＝4', 42, C.pri) + say(464, 106, 0.76, '1＋3＋5＋7＋9＝25', 32, C.blue);
      if (N === 9) s += say(450, 50, 0.54, '邊長 2：5', 42) + say(474, 110, 0.66, '2×2：5×5', 42) + say(500, 170, 0.8, '面積 4：25', 44, C.ok);
      if (N === 10) s += say(516, 228, 0.5, '25−4＝21', 42, C.blue) + say(516, 290, 0.8, '面積 4：21', 38, C.ok);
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
