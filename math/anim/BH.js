/* anim/BH.js — 🎬 BH 比例式（七下 3-1）：2：3＝8：12 排成 10×15 的長方形，對角線兩邊一樣大，各拿走一樣大的小三角形，剩下 2×12 和 8×3 一樣大；再用 4：7＝12：x 演「用加的」為什麼錯。長方形照真正比例畫。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：外項橘、內項藍從頭到尾同色；小長方形長大成大長方形、三角形一片一片拿走再配對比。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const R1 = [2, 3, 8, 12], R2 = [4, 7, 12, 21], WR = R2[1] + (R2[2] - R2[0]);   // [外, 內, 內, 外]；WR＝用加的，算成 15
  const BX = 85, BY = 352, U = 21, U2 = 11.25, KZ = 0.72;                         // 長方形左下角、一格幾點（第二題比較大，格子小一點）、三角形拿到右邊縮成幾倍
  const S = {
    id: 'BH', title: '比例式：外項相乘等於內項相乘', icon: '🪟', H: 394, look: 2,
    key: { r1: R1, r2: R2, wr: WR, bx: BX, by: BY, u: U, u2: U2 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '2：3＝8：12，兩個比一樣，這叫比例式。外面的 2 和 12 叫外項，裡面的 3 和 8 叫內項。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '畫一個大長方形：寬是 2＋8，高是 3＋12。再從左下到右上畫一條對角線。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: '往右 2、往上 3；再往右 8、往上 12。兩個比一樣，方向就一樣，對角線剛好穿過中間的角。', v: { p: 3 }, ms: 4000, lin: ['p'] },
      { t: '對角線把大長方形分成橘、藍兩個三角形。藍的轉半圈疊上去，剛好一樣大。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '對角線也把左下、右上的小長方形各切成一樣的兩半。橘、藍各拿走一小一大，拿走的一樣大。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '原來一樣大，拿走的也一樣大，剩下的就一樣大：2×12＝24，8×3＝24。', v: { p: 6 }, ms: 3400, lin: ['p'] },
      { t: '2×12 是外項相乘，3×8 是內項相乘。比例式裡，外項相乘等於內項相乘。', v: { p: 7 }, ms: 3600, lin: ['p'] },
      { t: '換 4：7＝12：x，有人把 4、7 都加 8，算成 15。檢查 4×15＝60、7×12＝84，不一樣，錯了。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '要讓外項相乘等於內項相乘：4x＝7×12＝84，兩邊同除以 4，x＝21。這次對角線穿過角了。', v: { p: 9 }, ms: 4800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, c1 = h.clamp01, L = h.lerp, on = (n, a, b) => c1((p - n + 1 - a) / (b - a)), E = t => t * t * (3 - 2 * t);   // on(第 n 步, a, b)＝那一步 a～b 這段的進度
      const keep = (a, b) => (p > a - 1 ? 1 : 0) * (1 - on(b + 1, 0, 0.035)), X = 474;   // 第 a～b 步看得到；右邊那一欄的中心
      const M = (x, y, q, s, size, fill) => h.pop(x, y, q, h.math(0, size * 0.36, s, { size, fill }));   // (x, y)＝字的正中間
      // 比例式：外項橘、內項藍；q＝四個數彈出來、k1／k2＝外項、內項的弧畫到哪
      const ratio = (cx, y, r, z, q, k1, k2, lc) => {
        const a = [r[0], '：', r[1], '＝', r[2], '：', r[3]].map(String), col = [C.pri, C.ink, C.blue, C.ink, C.blue, C.ink, lc || C.pri], w = a.map(t => h.mathW(t, z)), cs = []; const sp = z * 0.05; let x = cx - w.reduce((m, n) => m + n + sp, -sp) / 2, g = '';
        a.forEach((t, i) => { cs.push(x + w[i] / 2); x += w[i] + sp; g += M(cs[i], y, c1(q * 4 - i * 0.5), t, z, col[i]); });
        const arc = (x1, x2, y1, d, c, k) => { let t = ''; for (let i = 0; i <= 24; i++) { const e = i / 24 * k; t += (i ? 'L' : 'M') + (x1 + (x2 - x1) * e).toFixed(1) + ' ' + (y1 + d * 4 * e * (1 - e)).toFixed(1); } return k > 0 ? h.path(t, { c, w: 6 }) : ''; };
        return g + arc(cs[0], cs[6], y - z * 0.5, -z * 0.6, C.pri, k1) + arc(cs[2], cs[4], y + z * 0.5, z * 0.4, C.blue, k2);
      };
      let s = h.band(0, C.purL);

      // 比例式先在正中間，第 2 步縮到右上角
      const go = E(on(2, 0, 0.2)), one = keep(1, 1);
      if (p <= 4) s += h.g(keep(1, 3), ratio(L(320, X, go), L(196, 76, go), R1, L(86, 44, go), on(1, 0, 0.35), on(1, 0.4, 0.58) * one, on(1, 0.7, 0.86) * one));
      s += h.g(one, M(320, 50, on(1, 0.55, 0.68), '外項 2、12', 48, C.pri) + M(320, 326, on(1, 0.85, 1), '內項 3、8', 48, C.blue));

      // ---- 2：3＝8：12 的長方形；格子坐標 (x, y) 從左下角算 ----
      if (p > 1 && p <= 7) {
        const [a, b, c, d] = R1, W = a + c, H = b + d, at = (x, y) => [BX + x * U, BY - y * U], pl = (ps, o) => h.poly(ps.map(q => at(q[0], q[1])), o), bx = (x, y, w, t, o) => pl([[x, y], [x + w, y], [x + w, y + t], [x, y + t]], o);
        const col = on(4, 0, 0.12); let g = h.rect(BX, at(0, H)[1], W * U, H * U, { fill: C.paper, op: on(2, 0.5, 0.6) }), fly = '';
        // 小長方形長大，變成右上的大長方形：比一樣，方向就一樣
        if (p > 2 && col < 1) { const t = E(on(3, 0.42, 0.8)); g += h.g(1 - col, bx(0, 0, a, b, { fill: C.okL }) + (t > 0 ? bx(a * t, b * t, L(a, c, t), L(b, d, t), { fill: C.okL, c: C.ok, w: 3 }) : '')); }
        if (col > 0) {
          const old = keep(6, 7) && on(6, 0, 0.12), rest = [[0, b, a, d, C.priL, C.pri], [a, 0, c, b, C.blueL, C.blue]];
          g += h.g(col, rest.map(q => bx(q[0], q[1], q[2], q[3], { fill: q[4] })).join(''));
          // 一格一格：兩塊剩下的都畫上格線
          if (old) rest.forEach(([x, y, w, t, , k], j) => { const q = on(6, 0.1 + j * 0.3, 0.35 + j * 0.3), o = { c: k, w: 2 }; for (let i = 1; i < w; i++) g += h.seg(at(x + i, y), at(x + i, y + t), { ...o, op: q }); for (let i = 1; i < t; i++) g += h.seg(at(x, y + i), at(x + w, y + i), { ...o, op: q }); g += bx(x, y, w, t, { c: k, w: 6, op: q }); });
          // 四個三角形：第 5 步一片一片拿到右邊，一小對一小、一大對一大；藍的大塊先走，橘的大塊再從右上繞出去
          const to = [[340, 316], [322, 246], [560, 316], [506, 246]], turn = [0, 3, 1, 2], tri = [[[0, 0], [0, b], [a, b]], [[a, b], [a, H], [W, H]], [[0, 0], [a, 0], [a, b]], [[a, b], [W, b], [W, H]]];
          tri.forEach((q, i) => { const o = i % 2 ? [a, b] : [0, 0], t = E(on(5, 0.02 + turn[i] * 0.19, 0.2 + turn[i] * 0.19)), ps = q.map(z => h.mix(at(z[0], z[1]), [to[i][0] + (z[0] - o[0]) * U * KZ, to[i][1] - (z[1] - o[1]) * U * KZ], t)).map(z => [z[0], z[1] - (i === 1 ? 34 * Math.sin(Math.PI * t) : 0)]), pc = h.poly(ps, { fill: i < 2 ? C.priL : C.blueL, c: t > 0 ? (i < 2 ? C.pri : C.blue) : 'none', w: 4 }); if (t > 0) fly += h.g(keep(5, 5), pc); else g += h.g(col, pc); });
        }
        const line = { c: C.ink, w: 2.5, dash: '8 7', op: on(2, 0.55, 0.65) };
        g += h.seg(at(0, b), at(W, b), line) + h.seg(at(a, 0), at(a, H), line) + h.rect(BX, at(0, H)[1], W * U, H * U, { c: C.ink, w: 4, op: on(2, 0.5, 0.6) });
        // 四段邊：2、8 接成寬，3、12 接成高
        const side = (P0, P1, q, k) => q > 0 ? h.seg(P0, h.mix(P0, P1, q), { c: k, w: 8 }) : '';
        g += side(at(0, 0), at(a, 0), on(2, 0.04, 0.12), C.pri) + side(at(a, 0), at(W, 0), on(2, 0.12, 0.26), C.blue) + side(at(0, 0), at(0, b), on(2, 0.26, 0.34), C.blue) + side(at(0, b), at(0, H), on(2, 0.34, 0.5), C.pri);
        g += h.g(Math.max(1 - on(4, 0.12, 0.22), on(4, 0.88, 0.96)), M(BX + a * U / 2, BY + 23, on(2, 0.06, 0.14), '2', 36, C.pri) + M(BX + (a + c / 2) * U, BY + 23, on(2, 0.18, 0.28), '8', 36, C.blue) + M(BX - 32, at(0, b / 2)[1], on(2, 0.28, 0.36), '3', 36, C.blue) + M(BX - 32, at(0, b + d / 2)[1], on(2, 0.42, 0.52), '12', 36, C.pri));   // 三角形在轉的時候，邊上的數字先收起來
        const dg = on(2, 0.7, 1); if (dg > 0) g += h.seg(at(0, 0), h.mix(at(0, 0), at(W, H), E(dg)), { c: C.ink, w: 6 });
        // 走兩段階梯
        if (p > 2 && col < 1) { const L4 = [[0, 0], [a, 0], [a, b], [W, b], [W, H]].map(q => at(q[0], q[1])); g += h.g(1 - col, [0, 1, 2, 3].map(i => { const q = i < 2 ? on(3, 0.02 + i * 0.12, 0.14 + i * 0.12) : on(3, 0.5 + i * 0.1, 0.62 + i * 0.1); return h.arrow(L4[i], h.mix(L4[i], L4[i + 1], q), { c: C.ok, w: 8, s: 20 }); }).join('') + h.circ(L4[2][0], L4[2][1], 11 * h.back(on(3, 0.84, 0.94)), { fill: C.ok, c: C.ink, w: 3 })); }
        // 藍的繞著中心轉半圈，疊到橘的上面
        if (p > 3 && p < 4.1) { const r = E(on(4, 0.25, 0.85)), ps = [[0, 0], [W, 0], [W, H]].map(q => h.rot(at(q[0], q[1]), at(W / 2, H / 2), 180 * r)), o = 1 - on(5, 0, 0.08); if (r > 0) fly += h.poly(ps, { fill: C.blueL, op: o * L(0.85, 0.4, on(4, 0.85, 0.95)) }) + h.poly(ps, { c: C.blue, w: 7, dash: '14 11', op: o }); }
        s += g + fly;
      }
      s += h.g(keep(2, 2), M(X, 186, on(2, 0.16, 0.3), '寬 2＋8', 48) + M(X, 256, on(2, 0.4, 0.54), '高 3＋12', 48));
      s += h.g(keep(3, 3), M(X, 168, on(3, 0.14, 0.28), '往右 2、往上 3', 38) + M(X, 224, on(3, 0.74, 0.86), '往右 8、往上 12', 38) + M(X, 306, on(3, 0.88, 1), '方向一樣', 50, C.ok));
      s += h.g(keep(4, 4), M(X, 150, on(4, 0.1, 0.24), '轉半圈', 50, C.blue) + M(X, 226, on(4, 0.85, 1), '一樣大', 60, C.ok));
      s += h.g(keep(5, 5), M(X, 285, on(5, 0.44, 0.52), '＝', 50) + M(X, 170, on(5, 0.78, 0.86), '＝', 50) + M(X, 360, on(5, 0.86, 1), '拿走的一樣大', 44, C.ok));
      s += h.g(keep(6, 6), M(X, 70, on(6, 0, 0.12), '剩下的', 44) + M(X, 146, on(6, 0.28, 0.42), '2×12＝24', 50, C.pri) + M(X, 216, on(6, 0.58, 0.72), '8×3＝24', 50, C.blue) + M(X, 306, on(6, 0.85, 1), '一樣大', 60, C.ok));
      s += h.g(keep(7, 7), ratio(X, 82, R1, 44, on(7, 0.06, 0.16) * 1.8, on(7, 0.15, 0.32), on(7, 0.42, 0.55)) + M(391, 196, on(7, 0.28, 0.42), '2×12', 44, C.pri) + M(478, 196, on(7, 0.6, 0.68), '＝', 44) + M(554, 196, on(7, 0.5, 0.62), '3×8', 44, C.blue)
        + h.pop(X, 304, on(7, 0.76, 1), h.rect(-140, -58, 280, 116, { fill: C.okL, c: C.ok, w: 5, rx: 16 }) + h.math(0, -8, '外項相乘', { size: 42, fill: C.pri }) + h.math(0, 42, '＝內項相乘', { size: 42, fill: C.blue })));

      // ---- 4：7＝12：x：同一個圖變形；先用錯的 15，再長到 21 ----
      if (p > 7) {
        const m = E(on(8, 0, 0.16)), grow = E(on(9, 0.4, 0.75)), Q = [0, 1, 2].map(i => L(R1[i] * U, R2[i] * U2, m)), hi = L(L(R1[3] * U, WR * U2, m), R2[3] * U2, grow), [a, b, c] = Q, ct = [BX + a, BY - b], end = [BX + a + c, BY - b - hi], top = BY - b - hi;
        const fin = on(9, 0.75, 0.8), k = fin ? C.ok : C.no, dash = { c: C.ink, w: 2.5, dash: '8 7' }, n8 = on(8, 0.16, 0.26), ax = BX + a / 2, cx = BX + a + c / 2;
        s += h.rect(BX, top, a + c, b + hi, { fill: C.paper }) + h.rect(BX, top, a, hi, { fill: C.priL }) + h.rect(BX + a, BY - b, c, b, { fill: C.blueL }) + h.seg([BX, BY - b], [BX + a + c, BY - b], dash) + h.seg([BX + a, BY], [BX + a, top], dash) + h.rect(BX, top, a + c, b + hi, { c: C.ink, w: 4 });
        const bend = on(8, 0.16, 0.24), str = { w: 4, dash: '12 9', op: bend }; s += h.poly([[BX, BY], ct, end], { fill: C.no, op: 0.35 * bend * (1 - fin) }) + h.seg([BX, BY], end, str) + h.seg([BX, BY], ct, { c: bend ? k : C.ink, w: 6 }) + h.seg(ct, end, { c: bend ? k : C.ink, w: 6 }) + h.circ(ct[0], ct[1], 10, { fill: k, c: C.ink, w: 3, op: bend });
        s += M(ax, BY + 23, n8, '4', 36, C.pri) + M(cx, BY + 23, n8, '12', 36, C.blue) + M(BX - 32, BY - b / 2, n8, '7', 36, C.blue) + M(BX - 32, BY - b - hi / 2, on(8, 0.42, 0.52) * (1 - on(9, 0.36, 0.4)), '15', 36, C.no) + M(BX - 32, BY - b - hi / 2, on(9, 0.76, 0.86), '21', 36, C.pri);
        // 算到哪一塊，那一塊描粗邊；面積寫在右邊的算式，不跟邊長擠在一起
        s += h.rect(BX, top, a, hi, { c: C.pri, w: 7, op: on(8, 0.61, 0.68) }) + h.rect(BX + a, BY - b, c, b, { c: C.blue, w: 7, op: on(8, 0.73, 0.8) });
        const w8 = keep(8, 8), wrong = on(8, 0.46, 0.5) * w8 > 0.5;
        s += ratio(X, 82, [4, 7, 12, wrong ? 15 : 'x'], 44, on(8, 0.06, 0.18) * 1.8, on(9, 0.02, 0.14), on(9, 0.1, 0.2), wrong ? C.no : 0);
        s += h.g(w8 * (1 - on(8, 0.56, 0.6)), M(X, 184, on(8, 0.22, 0.32), '4＋8＝12', 48) + M(X, 254, on(8, 0.36, 0.46), '7＋8＝15', 48, C.no));
        s += h.g(w8, M(X, 184, on(8, 0.61, 0.71), '4×15＝60', 48, C.pri) + M(X, 254, on(8, 0.73, 0.83), '7×12＝84', 48, C.blue) + M(X, 336, on(8, 0.88, 1), '不一樣，錯了', 46, C.no));
        s += M(X, 190, on(9, 0.16, 0.3), '4x＝7×12＝84', 42) + M(X, 254, on(9, 0.32, 0.44), 'x＝84÷4', 42) + h.pop(X, 334, on(9, 0.78, 1), h.rect(-104, -40, 208, 80, { fill: C.okL, c: C.ok, w: 5, rx: 16 }) + h.math(0, 20, 'x＝21', { size: 56, fill: C.pri }));
      }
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
