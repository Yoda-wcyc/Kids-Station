/* anim/BH.js — 🎬 BH 比例式（七下 3-1）：2：3＝8：12 排成 10×15 的長方形，對角線兩邊一樣大，各拿走一樣大的小三角形，剩下 2×12 和 8×3 一樣大；再用 4：7＝12：x 演「用加的」為什麼錯。長方形照真正比例畫。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const R1 = [2, 3, 8, 12], R2 = [4, 7, 12, 21], WR = R2[1] + (R2[2] - R2[0]);   // [外, 內, 內, 外]；WR＝用加的，算成 15
  const BX = 85, BY = 352, U = 21, U2 = 11.25;                                    // 長方形左下角、一格幾點（第二題比較大，格子小一點）
  const S = {
    id: 'BH', title: '比例式：外項相乘等於內項相乘', icon: '🪟', H: 400,
    key: { r1: R1, r2: R2, wr: WR, bx: BX, by: BY, u: U, u2: U2 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '2：3＝8：12，兩個比一樣，這叫比例式。外面的 2 和 12 叫外項，裡面的 3 和 8 叫內項。', v: { p: 1 }, ms: 1800 },
      { t: '畫一個大長方形：寬是 2＋8，高是 3＋12。再從左下到右上畫一條對角線。', v: { p: 2 }, ms: 2200 },
      { t: '往右 2、往上 3；再往右 8、往上 12。兩個比一樣，方向就一樣，對角線剛好穿過中間的角。', v: { p: 3 }, ms: 2600 },
      { t: '對角線把大長方形分成橘、藍兩個三角形。藍的轉半圈疊上去，剛好一樣大。', v: { p: 4 }, ms: 2600 },
      { t: '對角線也把左下、右上的小長方形各切成一樣的兩半。橘、藍各拿走一小一大，拿走的一樣大。', v: { p: 5 }, ms: 2000 },
      { t: '原來一樣大，拿走的也一樣大，剩下的就一樣大：2×12＝24，8×3＝24。', v: { p: 6 }, ms: 1400 },
      { t: '2×12 是外項相乘，3×8 是內項相乘。比例式裡，外項相乘等於內項相乘。', v: { p: 7 }, ms: 1400 },
      { t: '換 4：7＝12：x，有人把 4、7 都加 8，算成 15。檢查 4×15＝60、7×12＝84，不一樣，錯了。', v: { p: 8 }, ms: 1800 },
      { t: '要讓外項相乘等於內項相乘：4x＝7×12＝84，兩邊同除以 4，x＝21。這次對角線穿過角了。', v: { p: 9 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(c1((p - a + 0.5) * 2), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));                                       // 第 n 步裡 a～b 這段時間的進度
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), X = 475, Mt = (y, s, o) => h.math(X, y, s, Object.assign({ size: 30 }, o));
      // 比例式：外項橘、內項藍；k＝上下兩條弧畫到哪
      const ratio = (cx, y, r, z, k, name) => {
        const a = [[r[0], C.pri], ['：'], [r[1], C.blue], ['＝'], [r[2], C.blue], ['：'], [r[3], C.pri]].map(q => [String(q[0]), q[1] || C.ink]), w = a.map(q => h.mathW(q[0], z)), cs = []; let x = cx - w.reduce((m, n) => m + n, 0) / 2, g = '';
        a.forEach((q, i) => { g += h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start' }); cs.push(x + w[i] / 2); x += w[i]; });
        const arc = (x1, x2, y1, d, c) => { let q = ''; for (let i = 0; i <= 24; i++) { const t = i / 24 * k; q += (i ? 'L' : 'M') + (x1 + (x2 - x1) * t).toFixed(1) + ' ' + (y1 + d * 4 * t * (1 - t)).toFixed(1); } return h.path(q, { c, w: 4, op: k > 0 ? 1 : 0 }); };
        g += arc(cs[0], cs[6], y - z * 0.95, -z * 0.75, C.pri) + arc(cs[2], cs[4], y + z * 0.3, z * 0.45, C.blue);
        return g + (name ? h.g(c1(k * 2 - 1), T(cx, y - z * 1.95, '外項：2 和 12', 28, { fill: C.pri }) + T(cx, y + z * 1.35, '內項：3 和 8', 28, { fill: C.blue })) : '');
      };
      const okBox = (w, y, ht) => h.rect(X - w / 2, y, w, ht, { fill: C.okL, c: C.ok, rx: 12, w: 3 });
      let s = h.g(Math.min(sh(1, 1), c1(p * 4)), ratio(320, 220, R1, 68, pr(1, 0.3, 1), 1));

      // ---- 2：3＝8：12 的長方形；格子坐標 (x, y) 從左下角算 ----
      if (p > 1 && p < 7.5) {
        const [a, b, c, d] = R1, W = a + c, H = b + d, at = (x, y) => [BX + x * U, BY - y * U], pl = (ps, o) => h.poly(ps.map(q => at(q[0], q[1])), o);
        const fill = sh(4, 7), dash = { c: C.mute, w: 2.5, dash: '7 6', op: pr(2, 0.4, 0.8) };
        let g = pl([[0, b], [a, b], [a, H], [0, H]], { fill: C.priL, op: fill }) + pl([[a, 0], [W, 0], [W, b], [a, b]], { fill: C.blueL, op: fill });   // 最後剩下的兩塊
        g += h.g(sh(3, 3), pl([[0, 0], [a, 0], [a, b], [0, b]], { fill: C.okL }) + pl([[a, b], [W, b], [W, H], [a, H]], { fill: C.okL }));
        // 拿走的四個三角形：第 5 步飛到右邊（縮成一半），上排橘、下排藍
        const t = pr(5, 0.4, 1), to = [[350, 180], [400, 180], [350, 346], [400, 346]], tri = [[[0, 0], [0, b], [a, b]], [[a, b], [a, H], [W, H]], [[0, 0], [a, 0], [a, b]], [[a, b], [W, b], [W, H]]];
        const pcs = tri.map((q, i) => { const o = i % 2 ? [a, b] : [0, 0]; return h.poly(q.map(z => h.mix(at(z[0], z[1]), [to[i][0] + (z[0] - o[0]) * U / 2, to[i][1] - (z[1] - o[1]) * U / 2], t)), { fill: i < 2 ? C.priL : C.blueL, c: t > 0 ? (i < 2 ? C.pri : C.blue) : 'none', w: 2.5 }); }).join('');
        g += h.seg(at(0, b), at(W, b), dash) + h.seg(at(a, 0), at(a, H), dash) + h.g(sh(4, 5), pcs);
        g += h.rect(BX, at(0, H)[1], W * U, H * U, { c: C.ink, w: 3 }) + h.seg(at(0, 0), h.mix(at(0, 0), at(W, H), pr(2, 0.7, 1)), { c: C.ink, w: 4 });
        // 走兩段階梯
        { const w = pr(3, 0.3, 1) * 4, L = [[0, 0], [a, 0], [a, b], [W, b], [W, H]].map(q => at(q[0], q[1])); g += h.g(sh(3, 3), [0, 1, 2, 3].map(i => h.arrow(L[i], h.mix(L[i], L[i + 1], c1(w - i)), { c: C.ok, w: 7, s: 16 })).join('') + h.circ(L[2][0], L[2][1], 9, { fill: C.ok })); }
        // 藍的繞著中心轉半圈；疊好以後變淡，才看得到下面的橘色
        { const r = pr(4, 0.4, 1); const ps = [[0, 0], [W, 0], [W, H]].map(q => h.rot(at(q[0], q[1]), at(W / 2, H / 2), 180 * r)), o = r > 0 ? c1((4.4 - p) * 2.5) : 0; g += h.poly(ps, { fill: C.blueL, c: 'none', op: o * h.lerp(0.75, 0.2, pr(4, 0.85, 1)) }) + h.poly(ps, { fill: 'none', c: C.blue, w: 5, dash: '10 7', op: o * 0.75 }); }
        const N = (x, y, q, col) => h.math(x, y + 10, String(q), { size: 28, fill: col });
        g += N(at(a / 2, 0)[0], BY + 22, a, C.pri) + N(at(a + c / 2, 0)[0], BY + 22, c, C.blue) + N(BX - 26, at(0, b / 2)[1], b, C.blue) + N(BX - 26, at(0, b + d / 2)[1], d, C.pri);
        g += h.g(sh(6, 7), N(at(a / 2, 0)[0], at(0, b + d / 2)[1], a * d, C.pri) + N(at(a + c / 2, 0)[0], at(0, b / 2)[1], c * b, C.blue));
        s += h.g(sh(2, 7), g);
      }
      s += h.g(sh(2, 2), ratio(X, 90, R1, 38, 0) + Mt(190, '寬 2＋8') + Mt(240, '高 3＋12'));
      s += h.g(sh(3, 3), ratio(X, 90, R1, 38, 0) + Mt(180, '往右 2、往上 3', { size: 28 }) + Mt(224, '往右 8、往上 12', { size: 28 }) + T(X, 294, '比一樣，方向就一樣', 28, { fill: C.ok }));
      s += h.g(sh(4, 4), T(X, 150, '轉半圈疊上去', 28) + T(X, 200, '剛好一樣大', 30, { fill: C.ok }));
      s += h.g(sh(5, 5), T(556, 110, '橘色', 26, { fill: C.pri }) + T(556, 146, '拿走的', 26, { fill: C.pri }) + T(556, 276, '藍色', 26, { fill: C.blue }) + T(556, 312, '拿走的', 26, { fill: C.blue }));
      s += h.g(sh(6, 6), T(X, 80, '剩下的', 28) + Mt(140, '左上 2×12＝24', { fill: C.pri }) + Mt(196, '右下 8×3＝24', { fill: C.blue }) + T(X, 262, '一樣大', 32, { fill: C.ok }));
      s += h.g(sh(7, 7), ratio(X, 104, R1, 40, pr(7, 0.5, 1)) + Mt(210, '2×12＝3×8', { size: 34 }) + okBox(276, 246, 100) + T(X, 286, '外項相乘', 28) + T(X, 326, '＝內項相乘', 28));

      // ---- 4：7＝12：x，先用錯的 15，再長到 21 ----
      if (p > 7) {
        const [a, b, c, d] = R2, hi = h.lerp(WR, d, pr(9, 0.4, 1)), at = (x, y) => [BX + x * U2, BY - y * U2], box = (x, y, w, t, o) => h.rect(at(x, 0)[0], at(0, y + t)[1], w * U2, t * U2, o), dash = { c: C.mute, w: 2.5, dash: '7 6' };
        let g = box(0, b, a, hi, { fill: C.priL }) + box(a, 0, c, b, { fill: C.blueL }) + box(0, 0, a + c, b + hi, { c: C.ink, w: 3 }) + h.seg(at(0, b), at(a + c, b), dash) + h.seg(at(a, 0), at(a, b + hi), dash) + h.seg(at(0, 0), at(a + c, b + hi), { c: C.ink, w: 3, dash: '10 7' });
        [[C.no, c1((8.5 - p) * 2)], [C.ok, c1((p - 8.5) * 2)]].forEach(([col, o]) => { g += h.g(o, h.seg(at(0, 0), at(a, b), { c: col, w: 6 }) + h.seg(at(a, b), at(a + c, b + hi), { c: col, w: 6 }) + h.circ(at(a, b)[0], at(a, b)[1], 8, { fill: col })); });
        const m = at(0, b + hi / 2)[1], ax = at(a / 2, 0)[0], cx = at(a + c / 2, 0)[0], N = (x, y, q, col, o) => h.math(x, y + 10, String(q), { size: 28, fill: col, op: o });
        g += N(ax, BY + 22, a, C.pri) + N(cx, BY + 22, c, C.blue) + N(BX - 26, at(0, b / 2)[1], b, C.blue) + N(cx, at(0, b / 2)[1], b * c, C.blue);
        g += h.g(sh(8, 8), N(BX - 26, m, WR, C.pri) + N(ax, m, a * WR, C.pri)) + h.g(sh(9, 9), N(BX - 26, m, d, C.pri) + N(ax, m, a * d, C.pri));
        s += h.g(sh(8, 9), g);
      }
      s += h.g(sh(8, 8), ratio(X, 76, [R2[0], R2[1], R2[2], 'x'], 38, 0) + Mt(138, '4＋8＝12') + Mt(180, '7＋8＝15？') + Mt(248, '4×15＝60', { fill: C.pri }) + Mt(292, '7×12＝84', { fill: C.blue }) + T(X, 346, '✗ 不一樣大', 28, { fill: C.no }));
      s += h.g(sh(9, 9), ratio(X, 92, [R2[0], R2[1], R2[2], 'x'], 38, pr(9, 0.5, 1)) + Mt(178, '4x＝7×12＝84') + Mt(228, 'x＝84÷4＝21') + okBox(240, 264, 60) + Mt(304, '4×21＝84 ✓'));
      return s;
    },
    prac: [
      { q: '3：5＝12：x，x＝？', calc: { f: 'prop', r: [3, 5, 12, 'x'] }, opts: ['14', '7.2', '20', '60'], ans: 2,
        why: '外項相乘＝內項相乘：3x＝5×12＝60，x＝20。14 是看到 3 加 9 變 12，5 也加 9；7.2 是乘錯對象，算成 3×12÷5；60 是忘了再除以 3。' },
      { q: '哪一個比可以和 6：9 寫成比例式？', calc: { f: 'same', r: [6, 9] }, opts: ['10：13', '10：15', '15：10', '12：27'], ans: 1,
        why: '6：9＝10：15，外項 6×15＝90，內項 9×10＝90，一樣。10：13 是兩個都加 4；15：10 是前後放反了；12：27 是一個乘 2、一個乘 3。' },
      { q: 'x：6＝10：4，x＝？', calc: { f: 'prop', r: ['x', 6, 10, 4] }, fields: [{ lab: 'x＝', t: 'num', neg: 1 }], ans: [15],
        why: '外項是 x 和 4，內項是 6 和 10：4x＝6×10＝60，x＝15。寫 12 是用加的，看到 10 比 4 多 6，就算 6＋6；寫 60 是忘了再除以 4。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BH = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
