/* anim/CH.js — 🎬 CH 因式分解（八上 3-1）：把碎片拼回長方形、讀兩邊的長。提公因式（別忘了 1、要提乾淨）、和的平方、平方差、兩招一起用。介面見 math/anim.js 檔頭；磁磚照 CA.js。
   2026-12-28 新畫法：磚放大、照順序拼、剪、轉；x^{2} 紫、x 藍、常數橘，圖和算式同色。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, O = { u: U, xl: XL };        // 磁磚：1 的邊長、x 的長（不是整數倍）；畫面上再整組放大
  const LU = 22, LX = 9.4, LB = 3;                    // 第 8～9 步：x^{2}−9 的 L 形，1 是 22 點、x 畫 9.4 個 1（x 要比 3 長）
  const S = {
    id: 'CH', title: '因式分解：拼回長方形', icon: '🧱', H: 384, look: 2,
    key: { u: U, xl: XL, strips: 3, big: [6, 9], sq: [6, 9], no: [10, 9], lu: LU, lx: LX, lb: LB, two: 18 },
    v0: { p: 0 },   // p＝演到第幾步，每一步裡的先後都從 p 的小數算
    steps: [
      { t: '乘開是把長方形切成碎片，因式分解倒過來。把碎片拼回長方形，讀出兩邊的長。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: 'x^{2}＋3x：1 塊大正方形、3 條長條，拼成高 x、長 x＋3。所以是 x(x＋3)。', v: { p: 2 }, ms: 4600, lin: ['p'] },
      { t: '換成 x^{2}＋x，只有 1 條長條。高 x、長 x＋1，就是 x(x＋1)。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '常見的錯：提出 x 後只寫 x·x，忘了 1。那條的寬是 1，不是沒有，拿掉就變小了。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '6x^{2}＋9x 先提 3，變成 3 份 (2x^{2}＋3x)。括號裡還有 x，再提出來才乾淨：3x(2x＋3)。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: 'x^{2}＋6x＋9：6 條長條分兩邊，一邊 3 條，角落剛好放 9 塊。拼成正方形，就是 (x＋3)^{2}。', v: { p: 6 }, ms: 5000, lin: ['p'] },
      { t: 'x^{2}＋10x＋9 呢？兩邊各 5 條，角落要 25 塊才滿，只有 9 塊，不能用這個公式。', v: { p: 7 }, ms: 4400, lin: ['p'] },
      { t: 'x^{2}−9 是大正方形挖掉一角。剪一刀、轉一次，拼成長方形，就是 (x＋3)(x−3)。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '常見的錯：x^{2}−9 寫成 (x−3)^{2}，紅色兩塊不見了。乘開是 x^{2}−6x＋9，對不起來，每次都要乘開檢查！', v: { p: 9 }, ms: 5000, lin: ['p'] },
      { t: '兩招一起用：2x^{2}−18 先提 2，變成 2(x^{2}−9)。再用平方差，是 2(x＋3)(x−3)。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - c1(now / 0.035);   // 第 N 步演到 now（0～1）；上一步的字先退場
      // 算式照磚分色：x^{2} 紫、x 藍、常數橘；x、y＝正中央
      const cut = s => s.match(/\^\{2\}|\)(?=\^)|\d*x|\d+|[^\dx^]+?(?=\)\^|\d|x|\^|$)/g), wd = (t, z) => t === '·' ? z * 0.4 : h.mathW(t, z), W = (s, z) => cut(s).reduce((n, t) => n + wd(t, z) + z * 0.06, -z * 0.06);
      const eq = (x, y, s, z, base) => { let a = x - W(s, z) / 2, c; return cut(s).map((t, i, T) => { if (t[0] !== '^') c = base || (/x$/.test(t) ? (T[i + 1] === '^{2}' ? C.pur : C.blue) : /^\d/.test(t) ? C.pri : C.ink); const g = t === '·' ? h.circ(a + z * 0.2, y + z * 0.08, z * 0.09, { fill: base }) : h.math(a + (t.length - t.trimStart().length) * 0.36 * z, y + z * 0.36, t.trim(), { size: z, anchor: 'start', fill: c }); a += wd(t, z) + z * 0.06; return g; }).join(''); };
      const pop = (x, y, k, s, z, c) => k >= 1 ? eq(x, y, s, z, c) : h.pop(x, y, k, eq(0, 0, s, z, c));
      const rise = (x, y, k, s, z, c) => h.g(k, eq(x, y + 14 * (1 - k), s, z, c));   // 靠邊、靠著別的字的：往上滑進來，不彈，才不會碰到
      const two = (y, a, b, ka, kb, z) => { const x = 320 - W(a + b, z) / 2; return pop(x + W(a, z) / 2, y, ka, a, z) + h.g(kb, eq(320 + W(a + b, z) / 2 - W(b, z) / 2 + 16 * (1 - kb), y, b, z)); };   // 等號那半邊晚一點才出來，左半邊不動
      const at = (x, y, z, g, op) => h.g(op == null ? 1 : op, h.g(1, g, `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)})`));
      // 一條 x：中心 (x, y)、轉 d 度；轉的時候字保持正的
      const strip = (x, y, d, op) => Math.abs(d) < 0.5 ? h.tile(x - U / 2, y - XL / 2, 'xv', { u: U, xl: XL, op }) : d > 89.5 ? h.tile(x - XL / 2, y - U / 2, 'x', { u: U, xl: XL, op }) : h.g(op, h.g(1, h.tile(x - U / 2, y - XL / 2, 'xv', { u: U, xl: XL, lab: '' }), `rotate(${d.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`) + h.math(x, y + 10, 'x', { size: 28, fill: C.blue }));
      const GRP = [0, 1, 1, 1, 1, 2, 3, 3, 4, 5, 6], ZA = 1.9, YA = 88, XS = 90, ZL = 1.3, F = [[128, 44, -10], [178, 58, 12], [226, 40, -14]];   // 同一組的步，圖是接著動的；F＝碎片散在哪裡
      // x^{2} 挖掉 9 的 L 形（右上角的點是 (0, 0)、1 是 u）：cut 剪到哪、gap 分開、r 轉到哪（繞右下角轉 90 度）
      const ell = (u, cut, gap, r, dig) => {
        const a = LX * u, d = a - LB * u, lo = [[0, d], [d, d], [d, a], [0, a]].map(q => h.rot(q, [a, a], 90 * r)).map(q => [q[0], q[1] + gap * (1 - r)]), hi = [[0, 0], [a, 0], [a, d], [0, d]], k = { c: C.ink, w: 3 };
        return h.rect(d, d, a - d, a - d, { c: C.mute, w: 3, dash: '7 6', op: 1 - r * 3 }) + h.poly(hi, { fill: C.purL }) + h.poly(lo, { fill: C.purL }) + (cut < 1 ? h.path(`M0 0H${a}V${d}H${d}V${a}H0V-1`, k) : hi.map((q, i) => h.seg(q, hi[(i + 1) % 4], k)).join('') + lo.map((q, i) => h.seg(q, lo[(i + 1) % 4], k)).join('')) +
          (dig < 1 ? h.rect(d + 26 * dig, d + 26 * dig, a - d, a - d, { fill: C.priL, c: C.pri, w: 3, op: 1 - dig }) : '') + (cut > 0 && cut < 1 ? h.line(0, d, d * cut, d, { c: C.no, w: 4 }) + h.g(1, h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: C.paper, c: C.ink, w: 3 }) + h.rect(-13, -94, 20, 42, { fill: C.no, c: C.ink, w: 3, rx: 6 }), `translate(${(d * cut).toFixed(1)} ${d.toFixed(1)}) rotate(24) scale(.6)`) : '');
      };

      // 圖
      const pic = (n, t) => {
        const on = (a, b) => c1((t - a) / (b - a)), E = (a, b) => { const k = on(a, b); return k * k * (3 - 2 * k); }, come = on(0.025, 0.06);
        if (n < 5) {   // 1～4：拆散 → 拼回 → 拿掉 2 條 → 連最後一條也忘了
          const w = XL + U * (n < 3 ? 3 : n === 3 ? 3 - 2 * E(0.32, 0.44) : 1), sq = n === 1 ? E(0.25, 0.45) : n === 2 ? 1 - E(0.02, 0.14) : 0;
          let g = h.tile(-42 * sq, 6 * sq, 'xx', { u: U, xl: XL, lab: '' }) + eq(XL / 2 - 42 * sq, XL / 2 + 6 * sq, 'x^{2}', 30) + (n === 4 ? h.rect(XL + 1, 1, U - 2, XL - 2, { fill: C.noL, c: C.no, w: 3, dash: '6 5', op: on(0.44, 0.54) }) : '');
          for (let i = 0; i < 3; i++) {
            const k = n === 1 ? E(0.3 + i * 0.1, 0.5 + i * 0.1) : n === 2 ? 1 - E(0.1 + i * 0.13, 0.25 + i * 0.13) : 0, go = i ? (n < 3 ? 0 : n > 3 ? 1 : E(0.18 - i * 0.08, 0.34 - i * 0.08)) : n === 4 ? E(0.28, 0.52) : 0;
            g += strip(h.lerp(XL + (i + 0.5) * U, F[i][0], k) + 50 * go, h.lerp(XL / 2, F[i][1], k), F[i][2] * k, 1 - go);
          }
          return at(320 - w * ZA / 2, YA, ZA, g);
        }
        if (n === 5) {   // 6x^{2}、9x → 分成一樣的 3 份 → 疊起來高 3x
          const gx = 30 * (1 - E(0.24, 0.4)), gy = 16 * (E(0.2, 0.34) - E(0.68, 0.8)), x = 0; let g = '';
          for (let i = 0; i < 3; i++) {
            const y = i * XL + (i - 1) * gy, X = x + 2 * XL + gx;
            g += h.rect(x, y, 2 * XL, XL, { fill: C.purL, c: C.pur, w: 3 }) + h.line(x + XL, y, x + XL, y + XL, { c: C.pur, w: 3 }) + h.rect(X, y, 3 * U, XL, { fill: C.blueL, c: C.blue, w: 3 });
            [0, 1].forEach(j => { g += eq(x + (j + 0.5) * XL, y + XL / 2, 'x^{2}', 46); });
            [0, 1, 2].forEach(j => { g += (j ? h.line(X + j * U, y, X + j * U, y + XL, { c: C.blue, w: 3 }) : '') + eq(X + (j + 0.5) * U, y + XL / 2, 'x', 37); });
          }
          return at(70, 62, 0.92, g, come);
        }
        if (n < 8) {   // 6：右邊 3 條，另外 3 條轉到下面，角落一塊一塊放；7：再多 4 條，角落缺很多
          const m = n === 6 ? E(0.18, 0.44) : 1, c = [0, 1].map(i => (1 - m) ** 2 * [276, 47][i] + 2 * m * (1 - m) * [266, 150][i] + m * m * [47, XL + 1.5 * U][i]); const z = n === 6 ? 1.4 : 1.4 - 0.25 * E(0.01, 0.12); let g = h.tile(0, 0, 'xx', { u: U, xl: XL, lab: '' }) + eq(XL / 2, XL / 2, 'x^{2}', 46 / z);
          for (let i = 0; i < 5; i++) {
            const k = n === 6 || i < 3 ? (i < 3 ? 1 : 0) : on(0.12 + (i - 3) * 0.06, 0.18 + (i - 3) * 0.06), j = n === 6 || i < 3 ? k : on(0.26 + (i - 3) * 0.06, 0.32 + (i - 3) * 0.06), p = h.rot([c[0] + (i - 1) * U, c[1]], c, 90 * m);
            g += strip(XL + (i + 0.5) * U + 8 * (1 - k), XL / 2, 0, k) + strip(p[0], p[1] + 20 * (1 - j), 90 * m, j);
          }
          for (let i = 0; i < 25; i++) {
            const a = i % 5, b = i / 5 | 0, x = XL + a * U, y = XL + b * U, k = n === 6 ? on(0.5 + (b * 3 + a) * 0.033, 0.55 + (b * 3 + a) * 0.033) : 1;
            g += a < 3 && b < 3 ? (k >= 1 ? h.tile(x, y, '1', O) : h.pop(x + U / 2, y + U / 2, k, h.tile(-U / 2, -U / 2, '1', O))) : n === 7 ? h.rect(x + 2, y + 2, U - 4, U - 4, { fill: C.noL, c: C.no, w: 2.5, dash: '5 4', op: on(0.56, 0.64) }) : '';
          }
          return at(50, 50, z, g, n === 6 ? come : 1);
        }
        if (n === 8) { const r = E(0.67, 0.83); return at(h.lerp(XS, 150, r), 56, ZL, ell(LU, on(0.4, 0.54), 26 * E(0.55, 0.63), r, E(0.16, 0.3)), come); }
        if (n === 9) {   // 只留 (x−3)^{2}，右邊和下面兩塊不見了
          const a = LX * LU, b = LB * LU, d = a - b, k = 9 * E(0.36, 0.48);
          return at(XS, 56, 1.25, h.rect(d + k, d + k, b, b, { c: C.mute, w: 3, dash: '7 6', op: 1 - k / 9 }) + (t < 0.3 ? ell(LU, 0, 0, 0, 1) : h.rect(d + k, 0, b, d, { fill: C.noL, c: C.no, w: 4 }) + h.rect(0, d + k, d, b, { fill: C.noL, c: C.no, w: 4 }) + h.rect(0, 0, d, d, { fill: C.purL, c: C.ink, w: 3 })), come);
        }
        return [84, 400].map(x => at(x, 104, 1.15, ell(15, on(0.44, 0.54), 14 * E(0.55, 0.61), E(0.64, 0.78), 1), come)).join('');   // 10：一樣的 2 份，一起剪、一起轉
      };

      // 字
      const txt = (n, t) => {
        const on = (a, b) => c1((t - a) / (b - a)), A = 320 - (XL + U * (n < 3 ? 3 : 1)) * ZA / 2, sqz = n === 6 ? 1.4 : 1.15;
        const side = (c, k0) => pop(A - 30, YA + XL * ZA / 2, on(k0, k0 + 0.08), 'x', 48) + pop(A + XL * ZA / 2, 62, on(k0 + 0.07, k0 + 0.15), 'x', 48) + pop(A + (XL + c * U / 2) * ZA, 62, on(k0 + 0.14, k0 + 0.22), String(c), 48);
        const sq = (c, k) => pop(50 + XL * sqz / 2, 26, k, 'x', 42) + pop(50 + (XL + c * U / 2) * sqz, 26, k, String(c), 42) + pop(28, 50 + XL * sqz / 2, k, 'x', 42) + pop(28, 50 + (XL + c * U / 2) * sqz, k, String(c), 42);
        const word = (x, y, a, b, s, z, c) => t < b ? pop(x, y, on(a, a + 0.07), s, z, c) : '';   // a 出來、b 收掉
        if (n === 1) return pop(320, 40, on(-0.06, 0.04), '乘開：切成碎片', 46, C.ink);
        if (n === 2) return two(328, 'x^{2}＋3x', '＝x(x＋3)', on(0.04, 0.11), on(0.86, 0.95), 52) + word(320, 38, 0.03, 0.52, '因式分解：拼回長方形', 46, C.ok) + side(3, 0.54);
        if (n === 3) return two(328, 'x^{2}＋x', '＝x(x＋1)', on(0.03, 0.12), on(0.82, 0.92), 52) + side(1, 0.46);
        if (n === 4) return pop(320, 328, on(0.03, 0.12), 'x^{2}＋x＝x·x　✗', 52, C.no) + pop(A - 30, YA + XL * ZA / 2, 1, 'x', 48) + pop(A + XL * ZA / 2, 62, 1, 'x', 48) + pop(A + (XL + U / 2) * ZA, 62, 1, '1', 48) + pop(538, YA + XL * ZA / 2, on(0.7, 0.8), '少了這條', 40, C.no);
        if (n === 5) return pop(488, 84, on(0.03, 0.1), '6x^{2}＋9x', 46) + pop(488, 160, on(0.4, 0.48), '＝3(2x^{2}＋3x)', 42) + word(488, 236, 0.34, 0.52, '一樣的 3 份', 42, C.pri) + [0, 1, 2].map(i => word(48, 90 + i * 101, 0.53, 0.67, 'x', 42)).join('') + word(488, 236, 0.53, 0.8, '裡面還有 x', 42, C.ink) +
          h.path('M64 62H56V321H64', { c: C.blue, w: 4, op: on(0.8, 0.84) }) + pop(27, 192, on(0.8, 0.87), '3x', 38) + pop(156, 34, on(0.8, 0.87), '2x', 42) + pop(293, 34, on(0.8, 0.87), '3', 42) + pop(488, 236, on(0.86, 0.93), '＝3x(2x＋3)', 42) + pop(488, 312, on(0.92, 0.99), '提乾淨了 ✓', 42, C.ok);
        if (n === 6) return pop(515, 280, on(0.03, 0.1), 'x^{2}＋6x＋9', 42) + pop(515, 100, on(0.44, 0.52), '一邊 3 條', 42, C.blue) + pop(515, 164, on(0.8, 0.86), '角落 9 塊', 42, C.pri) + sq(3, on(0.84, 0.9)) + pop(515, 340, on(0.9, 0.98), '＝(x＋3)^{2}', 44);
        if (n === 7) return rise(513, 70, on(0.03, 0.08), 'x^{2}＋10x＋9', 42) + sq(5, on(0.4, 0.48)) + pop(514, 142, on(0.4, 0.48), '兩邊各 5 條', 38, C.blue) + pop(510, 210, on(0.52, 0.6), '角落要 25 塊', 38, C.pri) + pop(514, 268, on(0.68, 0.76), '只有 9 塊', 38, C.pri) + pop(514, 336, on(0.84, 0.94), '還缺，拼不滿', 38, C.no);
        const zz = n === 9 ? 1.25 : ZL, a = LX * LU * zz, b = LB * LU * zz, d = a - b;
        if (n === 8) return word(XS + a / 2, 30, 0.05, 0.56, 'x', 44) + word(XS - 28, 56 + a / 2, 0.05, 0.56, 'x', 44) + word(XS + d + b / 2, 56 + d + b / 2, 0.05, 0.6, '9', 44) + word(510, 130, 0.05, 0.58, 'x^{2}−9', 60) + word(510, 270, 0.16, 0.38, '挖掉一角', 44, C.pri) + word(510, 270, 0.39, 0.57, '剪一刀', 44, C.no) + word(530, 300, 0.58, 0.82, '轉一次', 44, C.pur) +
          pop(150 + a / 2, 30, on(0.82, 0.88), 'x', 44) + pop(150 + a + b / 2, 30, on(0.82, 0.88), '3', 44) + pop(100, 56 + d / 2, on(0.85, 0.91), 'x−3', 42) + pop(320, 316, on(0.9, 0.98), 'x^{2}−9＝(x＋3)(x−3)', 50);
        if (n === 9) return word(XS + a / 2, 30, 0.04, 0.32, 'x', 44) + word(XS - 28, 56 + a / 2, 0.04, 0.32, 'x', 44) + rise(508, 66, on(0.04, 0.1), 'x^{2}−9', 44) + rise(508, 126, on(0.04, 0.1), '＝(x−3)^{2} ✗', 44, C.no) + pop(XS + d / 2, 30, on(0.34, 0.42), 'x−3', 40) + pop(44, 56 + d / 2, on(0.34, 0.42), 'x−3', 36) + pop(XS + d / 2, 56 + d / 2, on(0.4, 0.48), '(x−3)^{2}', 42) +
          pop(XS + d + b / 2 + 12, 56 + d / 2, on(0.5, 0.58), '少了', 34, C.no) + pop(XS + d / 2, 68 + d + b / 2, on(0.5, 0.58), '少了', 34, C.no) + pop(512, 204, on(0.66, 0.74), '乘開檢查', 40, C.ink) + pop(512, 266, on(0.74, 0.82), 'x^{2}−6x＋9', 44) + pop(512, 328, on(0.88, 0.97), '≠x^{2}−9', 44, C.no);
        const L = '2x^{2}−18', z = 46, x0 = 320 - W(L + '＝2(x＋3)(x−3)', z) / 2, R = s => x0 + W(L + s, z) - W(s, z) / 2, r1 = '＝2(x^{2}−9)', r2 = '＝2(x＋3)(x−3)';
        return pop(320, 34, on(0.12, 0.2), '一樣的 2 份', 42, C.pri) + [84, 400].map(x => word(x + 136, 240, 0.05, 0.6, '9', 36) + pop(x + 81, 82, on(0.79, 0.86), 'x', 38) + pop(x + 188, 82, on(0.79, 0.86), '3', 38) + pop(x - 42, 159, on(0.79, 0.86), 'x−3', 34)).join('') + pop(x0 + W(L, z) / 2, 322, on(0.03, 0.1), L, z) + (t < 0.86 ? rise(R(r1), 322, on(0.26, 0.33), r1, z) : '') + rise(R(r2), 322, on(0.88, 0.97), r2, z);
      };

      const old = N > 1 && out > 0 ? h.g(out, (GRP[N - 1] !== GRP[N] ? pic(N - 1, 1) : '') + txt(N - 1, 1)) : '';
      return h.band(0, C.okL) + pic(N, now) + old + txt(N, now);
    },
    prac: [
      { q: '把 8x^{2}＋12x 因式分解，提到不能再提，是哪一個？', calc: { f: 'gcf', a: [8, 12, 0] }, opts: ['4(2x^{2}＋3x)', '4x(2x＋12)', '4x(2x＋3)', '4x(2x＋3x)'], ans: 2,
        why: '兩項都有 4x，提出來剩 2x 和 3，是 4x(2x＋3)。4(2x^{2}＋3x) 括號裡還有 x，沒提乾淨；4x(2x＋12) 第二項只除以 x，4 沒除掉；4x(2x＋3x) 第二項只除以 4，x 沒除掉。' },
      { q: 'x^{2}−49 因式分解是？', calc: { f: 'diff', b: 7 }, opts: ['(x−7)^{2}', '(x＋7)(x−7)', '(x＋7)^{2}', '(x−49)(x＋1)'], ans: 1,
        why: '49＝7^{2}，用平方差得 (x＋7)(x−7)，乘開中間 −7x＋7x 抵消。(x−7)^{2} 是當成差的平方，乘開多了 −14x；(x＋7)^{2} 當成和的平方；(x−49)(x＋1) 只看乘起來是 −49，中間還有 −48x。' },
      { q: 'x^{2}＋□x＋36＝(x＋6)^{2}，□ 是多少？', calc: { f: 'mid', b: 6 }, fields: [{ lab: '□＝', t: 'num' }], ans: [12],
        why: '兩邊各 6 條長條，6＋6＝12。寫 6 是只算 1 邊，忘了另一邊也有；寫 36 是把角落的數抄過來。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CH = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
