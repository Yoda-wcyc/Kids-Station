/* anim/AZ.js — 🎬 AZ 去分母（七上 3-2）：兩條長條照 x 的真正大小畫。5x−3＝2x＋9 → x＝4；x/2＋1＝x/3＋3 兩邊都複製成 6 份 → 3x＋6＝2x＋18 → x＝12；1 和 3 沒乘 6 就不一樣長。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：兩條長條從頭到尾同一個位置，拿走一段就放大到滿版；x 藍、常數橘。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const E1 = { a: 5, b: -3, c: 2, d: 9, x: 4 };              // ax＋b＝cx＋d
  const E2 = { p: 2, b: 1, q: 3, d: 3, m: 6, x: 12, bad: 2 };  // x/p＋b＝x/q＋d，兩邊乘 m
  const X0 = 40, W = 560, U1 = W / (E1.a * E1.x), U2 = W / 42, U7 = W / 7, U4 = 48;   // 1 有幾格寬：第 1 步、6 份、1 份、第 10 步
  const Y1 = 110, Y2 = 238, HA = 70, HB = 84;                // 兩排的上緣；前半、後半（有分數，高一點）的條高
  const S = {
    id: 'AZ', title: '去分母：每一項都要乘', icon: '📏', H: 384, look: 2,
    key: { e1: E1, e2: E2, x0: X0, u1: U1, u2: U2, u7: U7, u4: U4, y1: Y1, y2: Y2 },
    // 一步一個變數（0→1）：in 擺長條、m 同減 2x、ad 同加 3、d 分 3 份、fr 有分數的、cp 複製成 6 份、gp 排整齊、sv 同減 2x 和 6、ln 常數沒乘、ck 代回去
    v0: { in: 0, m: 0, ad: 0, d: 0, fr: 0, cp: 0, gp: 0, sv: 0, ln: 0, ck: 0 },
    steps: [
      { t: '5x−3＝2x＋9，等號就是兩邊一樣大。照真正的大小畫成長條，上面扣掉紅色的 3，兩條就一樣長。', v: { in: 1 }, ms: 3600, lin: ['in'] },
      { t: '兩邊都拿走 2x，還是一樣長：3x−3＝9。', v: { m: 1 }, ms: 3000, lin: ['m'] },
      { t: '兩邊都加 3。左邊的 −3 抵掉，右邊變成 12，所以 3x＝12。', v: { ad: 1 }, ms: 3400, lin: ['ad'] },
      { t: '兩邊都平分成 3 份，一份就是 x＝4。', v: { d: 1 }, ms: 2600, lin: ['d'] },
      { t: '換有分母的：[[x/2]]＋1＝[[x/3]]＋3。兩條一樣長，可是有分數不好算。', v: { fr: 1 }, ms: 3000, lin: ['fr'] },
      { t: '兩邊都複製成 6 份，還是一樣長。6 是 2 和 3 的公倍數，乘了分母就會不見。', v: { cp: 1 }, ms: 4600, lin: ['cp'] },
      { t: '排整齊來數：左邊 6 份 [[x/2]] 是 3x，6 份 1 是 6。右邊是 2x 和 18。', v: { gp: 1 }, ms: 4800, lin: ['gp'] },
      { t: '3x＋6＝2x＋18，兩邊同減 2x、同減 6，得到 x＝12。', v: { sv: 1 }, ms: 5000, lin: ['sv'] },
      { t: '常見的錯：1 和 3 沒有乘 6，寫成 3x＋1＝2x＋3。兩條不一樣長了，解出來的 x＝2 也不對。', v: { ln: 1 }, ms: 5000, lin: ['ln'] },
      { t: '代回原本的式子檢查：x＝12 時兩邊都是 7。x＝2 時左邊 2、右邊 3[[2/3]]，不一樣大。', v: { ck: 1 }, ms: 5000, lin: ['ck'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const t = on(x, a, b); return t * t * (3 - 2 * t); }, out = (x, e = 0.06) => 1 - on(x, 0, e), L = h.lerp;
      // 一行算式分塊彈出來：[字, 顏色, 進度]；不彈過頭，才不會碰到隔壁的字
      const eq = (x, y, z, ps, op) => { const w = ps.map(p => h.mathW(p[0], z) + 8); let a = x - w.reduce((m, n) => m + n, 0) / 2; return h.g(op, ps.map((p, i) => { a += w[i]; return p[2] > 0 ? h.g(1, h.math(0, z * 0.36, p[0], { size: z, fill: p[1] }), `translate(${a - w[i] / 2} ${y - z * 0.36}) scale(${Math.min(1, h.back(p[2]))})`) : ''; }).join('')); };
      const msg = (s, p, op, c) => eq(320, 364, 40, [[s, c || C.pur, p]], op);
      // 一塊長條：x 藍、1 橘、n 紅；t＝裡面的字，p＝彈出來的進度，lp＝字的進度
      const box = (x, y, w, ht, k, t, p = 1, lp = 1, op) => {
        if (p <= 0 || w <= 0) return '';
        if (p < 1) return h.pop(x + w / 2, y + ht / 2, p, box(-w / 2, -ht / 2, w, ht, k, t, 1, lp, op));
        const [f, c] = k === 'x' ? [C.blueL, C.blue] : k === 'n' ? [C.noL, C.no] : [C.priL, C.pri], z = t && t.includes('[[') ? 32 : ht < 50 ? 34 : 40;
        return h.g(op, h.rect(x, y, w, ht, { fill: f, c: C.ink, w: 3 }) + (t ? h.pop(x + w / 2, y + ht / 2, lp, h.math(0, z * 0.36, t, { size: z, fill: c })) : ''));
      };
      const mark = (x, y, w, ht, op) => h.rect(x, y, w, ht, { c: C.pur, w: 8, rx: 6, op }), end = (x, y0, y1, op) => h.line(x, y0, x, y1, { c: C.pur, w: 5, dash: '10 8', op });
      let s = h.band(0, C.okL);

      if (v.fr < 0.03) {
        // 拿走左邊 2x（8 格）以後，剩下的 12 格放大到滿版
        const z = E(v.m, 0.4, 0.7), u = L(U1, W / 12, z), X = n => X0 + L(n * U1, (n - 8) * W / 12, z), x = E1.x, go = 1 - on(v.m, 0.24, 0.36), hi = on(v.m, 0.02, 0.1) * go;
        const add = E(v.ad, 0.26, 0.48), off = 1 - on(v.ad, 0.48, 0.56), dim = i => i > 2 ? 1 - 0.45 * on(v.d, 0.66, 0.76) : go;
        let g = '';
        for (let i = 0; i < E1.a; i++) g += box(X(i * x), Y1, x * u, HA, 'x', 'x', on(v.in, i * 0.07, 0.1 + i * 0.07), 1, i === 2 ? 1 : dim(i));
        g += box(X(17), Y1 + HA + 6, 3 * u, 44, 'n', '−3', on(v.in, 0.42, 0.52), 1, off);
        for (let i = 0; i < E1.c; i++) g += box(X(i * x), Y2, x * u, HA, 'x', 'x', on(v.in, 0.56 + i * 0.07, 0.66 + i * 0.07), 1, go);
        if (v.d < 0.4) {
          const one = on(v.ad, 0.62, 0.68);   // 9 和 3 接好，合成 12
          if (one < 1) g += box(X(8), Y2, 9 * u, HA, '1', '9', on(v.in, 0.72, 0.82), 1 - one) + box(X(17), Y2, 3 * u, HA, '1', '3', on(v.ad, 0.06, 0.18), 1 - one);
          if (one > 0) g += box(X(8), Y2, 12 * u, HA, '1', '12', 1, on(v.ad, 0.66, 0.78) * out(v.d), one);
        } else for (let i = 0; i < 3; i++) g += box(X(8 + i * x), Y2, x * u, HA, '1', '4', 1, on(v.d, 0.42 + i * 0.05, 0.52 + i * 0.05), i ? dim(3) : 1);
        // 上面的 ＋3 滑過去，跟 −3 抵掉
        g += h.g(off, h.pop(L(X(12.4), X(18.5), add), Y1 + HA + 28, on(v.ad, 0.06, 0.18), box(-1.5 * u, -22, 3 * u, 44, '1', add < 0.35 ? '＋3' : '')));
        g += mark(X(0), Y1, 8 * u, HA, hi) + mark(X(0), Y2, 8 * u, HA, hi);
        g += end(L(X(17), X(20), E(v.ad, 0.52, 0.62)), Y1 - 8, Y1 - 8 + (Y2 + HA + 16 - Y1) * on(v.in, 0.84, 0.94), on(v.in, 0.84, 0.86));
        for (const [i, t] of [[1, 0.08], [2, 0.2]]) if (v.d > t) g += h.line(X(8 + i * x), Y1 - 10, X(8 + i * x), L(Y1 - 10, Y2 + HA + 10, E(v.d, t, t + 0.16)), { c: C.ok, w: 8 });
        g += eq(320, 60, 46, [['5x', C.blue, on(v.in, 0.2, 0.32)], ['−3', C.no, on(v.in, 0.44, 0.54)], ['＝', C.ink, on(v.in, 0.76, 0.86)], ['2x', C.blue, on(v.in, 0.76, 0.86)], ['＋9', C.pri, on(v.in, 0.76, 0.86)]], 1 - on(v.m, 0.62, 0.68));
        g += eq(320, 60, 46, [['3x', C.blue, on(v.m, 0.72, 0.82)], ['−3', C.no, on(v.m, 0.76, 0.86)], ['＝9', C.pri, on(v.m, 0.8, 0.9)]], 1 - on(v.ad, 0.46, 0.52)) + eq(320, 60, 46, [['3x', C.blue, on(v.ad, 0.6, 0.7)], ['＝12', C.pri, on(v.ad, 0.68, 0.8)]], 1 - on(v.d, 0.56, 0.62)) + eq(320, 60, 54, [['x', C.blue, on(v.d, 0.7, 0.84)], ['＝4', C.pri, on(v.d, 0.74, 0.88)]]);
        g += msg('扣掉 3，兩條一樣長', on(v.in, 0.88, 1), out(v.m)) + msg('兩邊都拿走 2x', on(v.m, 0.06, 0.16), out(v.ad)) + msg('兩邊都加 3', on(v.ad, 0.06, 0.16), out(v.d)) + msg('兩邊都平分成 3 份', on(v.d, 0.06, 0.18));
        s += h.g(out(v.fr, 0.03), g);
      } else if (v.ln < 0.03) {
        const u = L(U7, U2, E(v.cp, 0.03, 0.18)), copy = i => i ? on(v.cp, 0.08 + i * 0.13, 0.16 + i * 0.13) : 1, whole = on(v.gp, 0.32, 0.35), whole2 = on(v.gp, 0.76, 0.79);
        let g = '';
        // 排整齊以前：一份＝「x 的一部分」＋常數；字只寫第一份；t＝排整齊的進度：常數先放到下面那一格，x 靠左、常數靠右，再放回來，不會互相穿過
        const parts = (y, part, c, lab, t, p0) => {
          const a = E2.x / part, lo = 1 - on(t, 0, 0.12), dn = E(t, 0.02, 0.2) * (1 - E(t, 0.8, 1)), mv = E(t, 0.24, 0.76), cy = y + (HB + 6) * dn, ch = L(HB, 34, dn); let q = '', k = '';
          for (let i = 0; i < E2.m; i++) {
            q += box(X0 + L(i * (a + c), i * a, mv) * u, y, a * u, HB, 'x', lab, i ? copy(i) : on(v.fr, p0, p0 + 0.08), i ? 0 : lo);
            const cx = X0 + L(i * (a + c) + a, E2.m * a + i * c, mv) * u, thin = c * u < 32;
            k += box(cx, cy, c * u, ch, '1', thin ? '' : h.n(c), i ? copy(i) : on(v.fr, p0 + 0.14, p0 + 0.26), i ? 0 : lo) + (thin && !i ? h.pop(cx + c * u / 2, y + HB + 21, Math.min(copy(i), on(v.cp, 0.18, 0.24)) * lo, h.math(0, 12, h.n(c), { size: 34, fill: C.pri })) : '');
          }
          return q + k;
        };
        const t1 = on(v.gp, 0.02, 0.32), t2 = on(v.gp, 0.46, 0.76);
        if (whole < 1) g += parts(Y1, E2.p, E2.b, '[[x/2]]', t1, 0.02);
        if (whole2 < 1) g += parts(Y2, E2.q, E2.d, '[[x/3]]', t2, 0.4);
        // 排好以後：合成 3x＋6、2x＋18；同減 2x、同減 6，每減一次就放大
        const z1 = E(v.sv, 0.26, 0.4), z2 = E(v.sv, 0.7, 0.82), k = L(L(U2, W / 18, z1), W / 12, z2), X = n => X0 + L(L(n * U2, (n - 24) * W / 18, z1), (n - 24) * W / 12, z2), go = 1 - on(v.sv, 0.16, 0.26), go6 = 1 - on(v.sv, 0.6, 0.68), cut = v.sv > 0.6;
        if (whole > 0) g += h.g(whole, [0, 1, 2].map(i => box(X(12 * i), Y1, 12 * k, HB, 'x', 'x', 1, on(v.gp, 0.35, 0.42), i < 2 ? go : 1)).join('') + box(X(36), Y1, 6 * k, HB, '1', '6', 1, on(v.gp, 0.36, 0.44), go6));
        if (whole2 > 0) g += h.g(whole2, [0, 1].map(i => box(X(12 * i), Y2, 12 * k, HB, 'x', 'x', 1, on(v.gp, 0.79, 0.86), go)).join('') + (!cut ? box(X(24), Y2, 18 * k, HB, '1', '18', 1, on(v.gp, 0.81, 0.88) * (1 - on(v.sv, 0.57, 0.6))) : box(X(24), Y2, 12 * k, HB, '1', '12', 1, on(v.sv, 0.6, 0.66)) + box(X(36), Y2, 6 * k, HB, '1', '', 1, 1, go6)));
        const hi = on(v.sv, 0.03, 0.08) * go, hi6 = on(v.sv, 0.5, 0.54) * go6;
        for (const y of [Y1, Y2]) g += mark(X(0), y, 24 * k, HB, hi) + mark(X(36), y, 6 * k, HB, hi6);
        const eo = v.cp > 0 ? Math.max(out(v.cp), on(v.cp, 0.84, 0.9)) : on(v.fr, 0.72, 0.8);
        if (v.sv === 0) g += end(X0 + W, Y1 - 8, Y1 + HB + 3, eo) + end(X0 + W, Y2 - 6, Y2 + HB + 8, eo);
        const F = (n, c, p) => [`[[x/${n}]]`, C.blue, p], A = (t, p) => [t, C.pri, p], I = (t, p) => [t, C.ink, p], b = on(v.cp, 0.82, 0.92);
        g += eq(320, 64, 36, [F(2, 1, on(v.fr, 0.1, 0.2)), A('＋1', on(v.fr, 0.24, 0.34)), I('＝', on(v.fr, 0.62, 0.72)), F(3, 1, on(v.fr, 0.62, 0.72)), A('＋3', on(v.fr, 0.62, 0.72))], 1 - on(v.cp, 0.76, 0.81));
        g += eq(320, 64, 36, [I('6×(', b), F(2, 1, b), A('＋1', b), I(')＝6×(', b), F(3, 1, b), A('＋3', b), I(')', b)], out(v.gp));
        g += eq(320, 64, 46, [['3x', C.blue, on(v.gp, 0.34, 0.42)], A('＋6', on(v.gp, 0.38, 0.46)), I('＝', on(v.gp, 0.84, 0.92)), ['2x', C.blue, on(v.gp, 0.84, 0.92)], A('＋18', on(v.gp, 0.84, 0.92))], 1 - on(v.sv, 0.34, 0.38)) + eq(320, 64, 50, [['x', C.blue, on(v.sv, 0.39, 0.45)], A('＋6', on(v.sv, 0.39, 0.45)), I('＝', on(v.sv, 0.39, 0.45)), A('18', on(v.sv, 0.39, 0.45))], 1 - on(v.sv, 0.74, 0.78)) + eq(320, 64, 54, [['x', C.blue, on(v.sv, 0.8, 0.9)], A('＝12', on(v.sv, 0.83, 0.93))]);
        const made = [1, 2, 3, 4, 5].filter(i => copy(i) > 0.5).length + 1;
        g += msg('兩條一樣長', on(v.fr, 0.82, 1), out(v.cp)) + (v.cp > 0.16 && v.cp < 0.86 ? msg(made + ' 份', on(v.cp, 0.16, 0.22)) : '') + msg('6 份', v.cp >= 0.86 ? 1 : 0, out(v.gp));
        g += msg('兩邊都減 2x', on(v.sv, 0.06, 0.12), 1 - on(v.sv, 0.44, 0.49)) + msg('兩邊都減 6', on(v.sv, 0.5, 0.56));
        s += h.g(out(v.ln, 0.03), g);
      } else if (v.ck < 0.03) {
        // 常數只剩 1 份：虛線是漏掉的
        const f = E(v.ln, 0.32, 0.5), X = n => X0 + n * U2, p = i => on(v.ln, 0.02 + i * 0.008, 0.06 + i * 0.008);
        const row = (y, nx, all, c, i, q) => { let g = ''; const e = nx * 12, w = L(all, c, f); for (let j = 0; j < nx; j++) g += box(X(12 * j), y, 12 * U2, HB, 'x', 'x', p(j));
          return g + h.rect(X(e + c), y + 2, (all - c) * U2, HB - 4, { fill: C.paper, c: C.no, w: 4, dash: '9 7', op: on(v.ln, 0.3, 0.32) }) + box(X(e), y, w * U2, HB, '1', f > 0 ? '' : h.n(all), p(nx), 1 - on(v.ln, 0.26, 0.3)) + end(X(e + w), y, y + HB + 6, p(4)) + eq(X(e + c + (all - c) / 2), y + HB + 33, 34, [['少 ' + h.n(all - c), C.no, on(v.ln, q, q + 0.1)]]); };
        let g = row(Y1, 3, 6, E2.b, 0, 0.48) + row(Y2, 2, 18, E2.d, 1, 0.54) + eq(X(36.5), Y1 - 14, 34, [['1', C.pri, on(v.ln, 0.5, 0.58)]]) + eq(X(25.5), Y2 + 54, 34, [['3', C.pri, on(v.ln, 0.5, 0.58)]]);
        g += eq(290, 60, 46, [['3x', C.blue, on(v.ln, 0.18, 0.26)], ['＋1', C.pri, on(v.ln, 0.18, 0.26)], ['＝', C.ink, on(v.ln, 0.18, 0.26)], ['2x', C.blue, on(v.ln, 0.18, 0.26)], ['＋3', C.pri, on(v.ln, 0.18, 0.26)], [' ✗', C.no, on(v.ln, 0.9, 1)]]) + eq(200, 364, 36, [['同減 2x、同減 1', C.pur, on(v.ln, 0.62, 0.7)]], 1 - on(v.ln, 0.8, 0.84)) + eq(200, 364, 40, [['算出 x＝2', C.no, on(v.ln, 0.85, 0.93)]]);
        s += h.g(out(v.ck, 0.03), g);
      } else {
        // 代回原本的式子，跟第 5 步同一種畫法、同一個比例：先放 x＝12（一樣長），再換 x＝2（不一樣長）
        const pair = (t0, op, x, l, r, say, c) => {
          const p = i => on(v.ck, t0 + i * 0.05, t0 + 0.05 + i * 0.05), last = on(v.ck, t0 + 0.22, t0 + 0.28), row = (y, [a, b, ta, tb, sum], i) => { const e = X0 + (a + b) * U7; return box(X0, y, a * U7, HB, 'x', ta, p(i)) + box(X0 + a * U7, y, b * U7, HB, '1', tb, p(i + 1)) + end(e, y - 6, y + HB + 6, last) + (sum ? eq(e + 62, y + 58, 44, [['＝' + sum, C.no, last]]) : ''); };
          return h.g(op, eq(320, 64, 46, [['x＝' + x, C.ink, on(v.ck, t0, t0 + 0.04)]]) + row(Y1, l, 0) + row(Y2, r, 2) + eq(l[4] ? 170 : 320, 364, 40, [[say, c, on(v.ck, t0 + 0.24, t0 + 0.32)]]));
        };
        if (v.ck < 0.55) s += pair(0.015, 1 - on(v.ck, 0.52, 0.55), 12, [6, 1, '6', '1'], [4, 3, '4', '3'], '兩邊都是 7 ✓', C.ok);
        else s += pair(0.55, 1, 2, [1, 1, '1', '1', '2'], [2 / 3, 3, '[[2/3]]', '3', '3[[2/3]]'], '不一樣大 ✗', C.no);
      }
      return s;
    },
    prac: [
      { q: '解方程式 [[x/4]]＋1＝[[x/5]]＋4，x＝？', calc: { f: 'eq', l: [1, 4, 1], r: [1, 5, 4], m: 20 }, fields: [{ lab: 'x＝', t: 'num', neg: 1 }], ans: [60],
        why: '兩邊同乘 20，每一項都要乘：5x＋20＝4x＋80，所以 x＝60。寫成 5x＋1＝4x＋4 會得到 x＝3，那是 1 和 4 忘了乘 20。' },
      { q: '[[x/4]]−2＝[[x/6]]＋1，兩邊同乘 12 以後是哪一個？', calc: { f: 'clear', l: [1, 4, -2], r: [1, 6, 1], m: 12 }, opts: ['3x−2＝2x＋1', '3x−24＝2x＋1', '3x−24＝2x＋12', '4x−24＝6x＋12'], ans: 2,
        why: '每一項都乘 12：12×[[x/4]]＝3x、12×2＝24、12×[[x/6]]＝2x、12×1＝12。3x−2＝2x＋1 是沒分母的兩項都漏乘；3x−24＝2x＋1 是右邊的 1 漏乘；4x−24＝6x＋12 是直接把分母搬上去當係數。' },
      { q: '解方程式 [[x/3]]−2＝[[x/5]]＋4，x＝？', calc: { f: 'eq', l: [1, 3, -2], r: [1, 5, 4], m: 15 }, opts: ['3', '45', '90', '15'], ans: 1,
        why: '兩邊同乘 15：5x−30＝3x＋60，2x＝90，x＝45。3 是 −2 和 ＋4 忘了乘 15；90 是停在 2x＝90，忘了除以 2；15 是把 −30 搬到右邊沒變號，變成 2x＝30。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AZ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
