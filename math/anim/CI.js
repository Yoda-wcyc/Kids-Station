/* anim/CI.js — 🎬 CI 十字交乘：兩邊放什麼（八上 3-2）：x^{2}＋7x＋12 的磁磚拼成長方形，角落 12 塊試 1×12、2×6、3×4；錯法 2 和 5 角落只有 10 塊；再寫成十字表，練負數和 2x^{2}。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一組磚一塊一塊換位子試排法，再換成十字表斜著乘、橫著讀。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, Y0 = 56;                                 // 磁磚照 CA.js：1 的邊長、x 的長（不是整數倍）
  const B = 7, N = 12;                                            // x^{2}＋7x＋12
  const TRY = [[12, 1, 57], [6, 2, 165], [4, 3, 201], [5, 2, 145]];   // 右邊幾條、下面幾條、圖的左邊從哪裡開始；第 2～5 步
  const X = [                                                     // 十字表：第幾步、左邊 x 的係數、右邊的數、中間要的、尾巴
    { k: 6, q: 'x^{2}＋7x＋12', l: [1, 1], r: [3, 4], want: 7, end: '(x＋3)(x＋4)' },
    { k: 7, q: 'x^{2}−x−12', l: [1, 1], r: [3, -4], want: -1, end: '(x＋3)(x−4)' },
    { k: 8, q: 'x^{2}−x−12', l: [1, 1], r: [-3, 4], want: -1, end: '正負放反，−x 變成 x' },
    { k: 9, q: '2x^{2}＋7x＋3', l: [2, 1], r: [3, 1], want: 7, end: '要 7x，只有 5x' },
    { k: 10, q: '2x^{2}＋7x＋3', l: [2, 1], r: [1, 3], want: 7, end: '(2x＋1)(x＋3)', swap: 1 }];
  // 每一步 7 條、12 小塊各在哪一格：長條 't3'＝上面第 3 條、'b0'＝左下第 0 條；小塊 '4,1'＝第 4 欄第 1 列、'e0'＝放不下的
  const ROW = ([r, b]) => [Array.from({ length: B }, (_, i) => i < Math.min(r, B) ? 't' + i : 'b' + (i - Math.min(r, B))), Array.from({ length: N }, (_, i) => i < r * b ? `${i % r},${Math.floor(i / r)}` : 'e' + (i - r * b)).sort((a, z) => (z[0] === 'e') - (a[0] === 'e'))];
  // 換排法：位子還在的不動，其他的照順序補空位；rank＝第幾個動（−1＝不動），離空位近的先走
  const move = (old, want, up) => { const free = want.filter(s => !old.includes(s)), go = old.map((s, i) => i).filter(i => !want.includes(old[i])).sort((i, j) => { const [a, b] = [old[i], old[j]].map(s => s.includes(',') ? s.split(',').map(Number) : [-s.slice(1), 0]); return b[1] - a[1] || (up ? b[0] - a[0] : a[0] - b[0]); }); const now = [...old], rank = old.map(() => -1); go.forEach((i, k) => { now[i] = free[k]; rank[i] = k; }); return { now, rank }; };
  const PLAN = [{ bar: ROW(TRY[0])[0], one: ROW(TRY[0])[1], br: Array(B).fill(-1), or: Array.from({ length: N }, (_, i) => i) }];
  TRY.slice(1).forEach((t, i) => { const p = PLAN[i], [b, o] = ROW(t), x = move(p.bar, b), y = move(p.one, o, i === 2); PLAN.push({ bar: x.now, br: x.rank, one: y.now, or: y.rank }); });
  const S = {
    id: 'CI', title: '十字交乘：兩邊放什麼', icon: '✖️', H: 384, look: 2,
    key: { b: B, n: N, u: U, xl: XL, tries: TRY.map(t => t.slice(0, 2)), x: X },
    v0: { p: 0 },   // p＝演到第幾步，每一步裡的先後都從 p 的小數算
    steps: [
      { t: 'x^{2}＋7x＋12 有 1 塊大正方形、7 條長條、12 小塊。要把它們拼成長方形。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '角落的 12 塊要排成長方形。排 1×12，兩邊要 1＋12＝13 條，可是只有 7 條。', v: { p: 2 }, ms: 5000, lin: ['p'] },
      { t: '改排 2×6，兩邊要 2＋6＝8 條，還是少 1 條。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '改排 3×4，兩邊剛好 3＋4＝7 條！長方形的兩邊是 x＋3 和 x＋4。', v: { p: 4 }, ms: 5000, lin: ['p'] },
      { t: '錯法：只看加起來是 7，選 2 和 5。角落只有 2×5＝10 格，多出 2 小塊放不下。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '寫成十字：左邊 x、x，右邊 3、4。斜著乘是 4x 和 3x，加起來 7x；橫著讀就是答案。', v: { p: 6 }, ms: 5000, lin: ['p'] },
      { t: 'x^{2}−x−12：乘起來是 −12，要一正一負；加起來是 −1，所以選 3 和 −4。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '錯法：正負放反，寫成 (x−3)(x＋4)，中間會變成 x，不是 −x。斜著乘完一定要加加看。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '2x^{2}＋7x＋3：左邊放 2x、x。右邊先放 3、1，得到 2x＋3x＝5x，不對。', v: { p: 9 }, ms: 5000, lin: ['p'] },
      { t: '右邊上下對調，變成 1、3，6x＋x＝7x，對了。橫著讀：(2x＋1)(x＋3)，別斜著讀。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, n0 = h.n, N0 = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N0 + 1, out = 1 - c1(now / 0.035);   // 第 N0 步演到 now（0～1）；上一步的字先退場
      // 算式照磚分色：x^{2} 紫、x 藍、常數橘（base＝整條同一色）；× 用灰線畫小一點，才不會看成 x；x、y＝正中央
      const cut = s => s.match(/\^\{2\}|×|\d*x|\d+|[^\dx^×]+/g), wd = (t, z) => t === '×' ? z * 0.8 : h.mathW(t, z), W = (s, z) => cut(s).reduce((n, t) => n + wd(t, z) + z * 0.06, -z * 0.06);
      const eq = (x, y, s, z, base) => { let a = x - W(s, z) / 2, c; return cut(s).map((t, i, T) => { if (t[0] !== '^') c = base || (/x$/.test(t) ? (T[i + 1] === '^{2}' ? C.pur : C.blue) : /^\d/.test(t) ? C.pri : C.ink); const m = a + z * 0.4, r = z * 0.17, g = t === '×' ? h.path(`M${(m - r).toFixed(1)} ${(y - r).toFixed(1)}l${(2 * r).toFixed(1)} ${(2 * r).toFixed(1)}m0 ${(-2 * r).toFixed(1)}l${(-2 * r).toFixed(1)} ${(2 * r).toFixed(1)}`, { c: h.T.mute, w: z * 0.09 }) : h.math(a + (t.length - t.trimStart().length) * 0.36 * z, y + z * 0.36, t.trim(), { size: z, anchor: 'start', fill: c }); a += wd(t, z) + z * 0.06; return g; }).join(''); };
      const pop = (x, y, k, s, z, c) => k >= 1 ? eq(x, y, s, z, c) : h.pop(x, y, k, eq(0, 0, s, z, c));

      // 1～5：同一組磚換位子。座標是還沒放大的，畫的時候以中線為準放大 Z 倍
      const ZS = [0, 1.12, 1.14, 1.3, 1.15, 1.3], YS = [0, 84, 84, 84, 76, 84], SX = (n, x) => 320 + (x - 320) * ZS[n], SY = (n, y) => YS[n] + (y - Y0) * ZS[n];
      const barAt = s => s[0] === 't' ? [XL + (+s.slice(1) + 0.5) * U, Y0 + XL / 2, 0] : [XL / 2, Y0 + XL + (+s.slice(1) + 0.5) * U, 90];   // 中心、轉幾度
      const oneAt = s => s[0] === 'e' ? [XL + TRY[3][0] * U + 40, Y0 + XL + s[1] * U] : [XL + s.split(',')[0] * U, Y0 + XL + s.split(',')[1] * U];
      const tiles = (n, t) => {
        const on = (a, b) => c1((t - a) / (b - a)), E = (a, b) => { const k = on(a, b); return k * k * (3 - 2 * k); }, f = n === 3 ? E(0.6, 0.73) : n === 5 ? E(0.34, 0.47) : n > 1 ? E(0.02, 0.16) : 1, P = PLAN[n - 2], Q = PLAN[n - 3], o = { u: U, xl: XL };
        const x0 = n === 1 ? 40 : h.lerp(n === 2 ? 40 : TRY[n - 3][2], TRY[n - 2][2], f), z = n === 1 ? ZS[1] : h.lerp(ZS[n - 1], ZS[n], f), y0 = n === 1 ? YS[1] : h.lerp(YS[n - 1], YS[n], f), T0 = [0, 0, 0.12, 0.03, 0.1, 0.38][n], B0 = [0, 0, 0, 0.38, 0.4, 0.12][n], gap = [0, 0, 0.036, 0.032, 0.05, 0.05][n];
        let g = h.g(n > 1 ? 1 : on(-0.02, 0.05), h.tile(x0, Y0, 'xx', Object.assign({ lab: '' }, o)) + eq(x0 + XL / 2, Y0 + XL / 2, 'x^{2}', 48 / z));
        for (let i = 0; i < N; i++) {   // 小塊：往下排的先下再左，往上排的先右再上
          const pile = [448 - x0 + i % 4 * U, Y0 + (2 - Math.floor(i / 4)) * U], B1 = n > 1 ? oneAt(P.one[i]) : pile, A = n > 2 ? oneAt(Q.one[i]) : pile, k = n === 1 ? 1 : P.or[i] < 0 ? 1 : E(T0 + P.or[i] * gap, T0 + 0.16 + P.or[i] * gap), a = c1(k * 2), b = c1(k * 2 - 1), dn = B1[1] >= A[1];
          g += h.g(n > 1 ? 1 : on(0.4 + i * 0.025, 0.45 + i * 0.025), h.tile(x0 + h.lerp(A[0], B1[0], dn ? b : a), h.lerp(A[1], B1[1], dn ? a : b), '1', o));
        }
        for (let i = 0; i < B; i++) {   // 長條：從右邊繞到下面、轉 90 度（第 5 步倒著走），不從別的磚前面穿過
          const pile = [120 + (i + 0.5) * U, Y0 + XL / 2, 0], e = n > 1 ? barAt(P.bar[i]) : pile, a = n > 2 ? barAt(Q.bar[i]) : pile, k = n === 1 ? 1 : n === 2 ? f : P.br[i] < 0 ? 1 : on(B0 + P.br[i] * 0.11, B0 + 0.21 + P.br[i] * 0.11);
          const up = n === 5, u = up ? 1 - k : k, S = up ? e : a, D = up ? a : e, xr = XL + (up ? 5 : 6) * U + (n === 4 ? 18 : 52), low = Y0 + XL + (n === 3 ? 2 : 3) * U + 24, way = [S, [xr, S[1], 0], [xr, low, 90], [D[0], low, 90], D], cut = [0, 0.14, 0.48, 0.86, 1], j = Math.max(1, cut.findIndex(c => c >= u)), m = c1((u - cut[j - 1]) / (cut[j] - cut[j - 1])), far = n > 2 && P.br[i] >= 0 && k < 1, at = far ? way[j].map((q, r) => h.lerp(way[j - 1][r], q, m)) : null;
          const x = x0 + (far ? at[0] : h.lerp(a[0], e[0], k)), y = far ? at[1] : h.lerp(a[1], e[1], k), d = far ? at[2] : h.lerp(a[2], e[2], k), w = n > 1 ? 1 : on(0.1 + i * 0.035, 0.16 + i * 0.035);
          g += d < 0.5 ? h.tile(x - U / 2, y - XL / 2, 'xv', Object.assign({ op: w }, o)) : d > 89.5 ? h.tile(x - XL / 2, y - U / 2, 'x', o) : h.g(1, h.tile(x - U / 2, y - XL / 2, 'xv', Object.assign({ lab: '' }, o)), `rotate(${d.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`) + h.math(x, y + 10, 'x', { size: 28, fill: C.blue });
        }
        if (n === 2 || n === 3) for (let i = 0; i < TRY[n - 2][0] + TRY[n - 2][1]; i++) {   // 還缺的長條
          const r = TRY[n - 2][0], s = i < r ? 't' + i : 'b' + (i - r), m = barAt(s), w = s[0] === 't' ? U : XL;
          if (!P.bar.includes(s)) g += h.rect(x0 + m[0] - w / 2 + 3, m[1] - (U + XL - w) / 2 + 3, w - 6, U + XL - w - 6, { fill: C.noL, c: C.no, w: 3, dash: '7 5', op: on(0.74, 0.79) });
        }
        if (n === 5) g += h.rect(x0 + XL + TRY[3][0] * U + 33, Y0 + XL - 7, U + 14, 2 * U + 14, { c: C.no, w: 4, rx: 8, op: on(0.74, 0.8) });
        return h.g(1, g, `translate(${(320 * (1 - z)).toFixed(1)} ${(y0 - Y0 * z).toFixed(1)}) scale(${z.toFixed(3)})`);
      };
      const say = (n, t) => {
        const on = (a, b) => c1((t - a) / (b - a)), title = s => pop(320, 40, on(0.03, 0.09), s, 48, C.pri);
        if (n === 1) return pop(SX(1, 87), 234, on(0.05, 0.12), '1 塊', 42, C.pur) + pop(SX(1, 286), 234, on(0.38, 0.46), '7 條', 42, C.blue) + pop(SX(1, 520), 244, on(0.74, 0.82), '12 小塊', 42, C.pri) + pop(320, 324, on(0.86, 0.96), 'x^{2}＋7x＋12', 56);
        if (n === 2) return title('1×12') + pop(320, 284, on(0.78, 0.84), '1＋12＝13 條', 48, C.blue) + pop(320, 344, on(0.88, 0.95), '只有 7 條', 46, C.no);
        if (n === 3) return title('2×6') + pop(188, 346, on(0.78, 0.84), '2＋6＝8 條', 46, C.blue) + pop(482, 346, on(0.88, 0.95), '還少 1 條', 46, C.no);
        if (n === 4) {
          const T = TRY[2], l = SX(4, T[2]), r = SX(4, T[2] + XL + T[0] * U), b = SY(4, Y0 + XL + T[1] * U);
          return (t < 0.84 ? title('3×4') : '') + pop(320, 350, on(0.72, 0.78), '3＋4＝7 條 ✓', 48, C.ok) + h.path(`M${l} 70V60H${r}V70`, { c: C.ok, w: 4, op: on(0.85, 0.88) }) + h.path(`M${l - 8} ${YS[4]}H${l - 18}V${b}H${l - 8}`, { c: C.ok, w: 4, op: on(0.85, 0.88) }) + pop(320, 32, on(0.86, 0.94), 'x＋4', 46) + pop(l - 78, (YS[4] + b) / 2, on(0.9, 0.98), 'x＋3', 46);
        }
        return title('2×5') + pop(158, 346, on(0.64, 0.69), '2＋5＝7 條', 46, C.blue) + pop(480, 346, on(0.74, 0.79), '2×5＝10 格', 46, C.pri) + pop(536, 110, on(0.82, 0.89), '多出', 40, C.no) + pop(536, 160, on(0.86, 0.94), '2 小塊', 40, C.no);
      };

      // 6～10：十字表。左邊放 x 的係數、右邊放數；斜著乘（一紫一藍）→ 加起來 → 橫著讀
      const co = c => (Math.abs(c) === 1 ? (c < 0 ? '−' : '') : n0(c)) + 'x', pn = c => c < 0 ? `(${n0(c)})` : n0(c), sg = c => (c < 0 ? '−' : '＋') + Math.abs(c), LX = 80, RX = 264, Y = [112, 206], PX = 496;
      const slots = op => h.g(op, [LX, RX].map(x => Y.map(y => h.rect(x - 54, y - 34, 108, 68, { fill: C.paper, c: C.ink, w: 4, rx: 14 })).join('')).join(''));
      const cross = (n, t) => {
        const on = (a, b) => c1((t - a) / (b - a)), { q, l, r, want, end } = X[n - 6], d = [l[0] * r[1], l[1] * r[0]], sum = d[0] + d[1], good = sum === want, f = good ? C.ok : C.no;
        const t0 = [0.22, 0.46, 0.24, 0.24, 0.32][n - 6], K = (a, b) => c1((t - t0 - a * (1 - t0)) / ((b - a) * (1 - t0))), sw = n === 10 ? on(0.08, 0.26) : 1, S1 = sw * sw * (3 - 2 * sw), bow = n === 10 ? 66 * Math.sin(Math.PI * S1) : 0, e4 = K(0.76, 0.84), line = (a, b, k, c) => k > 0 ? h.seg(a, h.mix(a, b, k), { c, w: 7 }) : '';
        let g = pop(320, 32, n === 8 || n === 10 ? 1 : on(0.03, 0.09), q, 48);
        if (good) g += Y.map(y => h.rect(LX - 66, y - 43, RX - LX + 132, 86, { fill: C.okL, c: C.ok, w: 6, rx: 20, op: e4 })).join('') + slots(e4 > 0 ? 1 : 0);
        g += line([LX + 54, Y[0] + 14], [RX - 54, Y[1] - 14], K(0, 0.14), C.pur) + line([LX + 54, Y[1] - 14], [RX - 54, Y[0] + 14], K(0.26, 0.4), C.blue);
        [0, 1].forEach(i => { g += pop(LX, Y[i], n === 6 || n === 9 ? on(0.04 + i * 0.03, 0.1 + i * 0.03) : 1, co(l[i]), 50, C.ink) + pop(RX + (i ? -bow : bow), h.lerp(Y[n === 10 ? 1 - i : i], Y[i], S1), n === 10 ? 1 : n === 7 ? on(0.32 + i * 0.05, 0.38 + i * 0.05) : on(0.1 + i * 0.04, 0.16 + i * 0.04), sg(r[i]), 50, C.pri); });
        if (n === 7 && t < 0.46) g += pop(PX, 140, on(0.06, 0.13), '乘起來 −12', 44, C.ink) + pop(PX, 214, on(0.19, 0.26), '加起來 −1', 44, C.ink);
        g += h.line(LX - 60, 258, RX + 60, 258, { w: 4, op: n === 10 ? 1 : on(t0 - 0.08, t0 - 0.03) }) + pop(LX, 286, n === 10 ? 1 : on(t0 - 0.06, t0 + 0.01), l[0] * l[1] === 1 ? 'x^{2}' : n0(l[0] * l[1]) + 'x^{2}', 42) + pop(RX, 286, n === 10 ? 1 : on(t0 - 0.03, t0 + 0.04), sg(r[0] * r[1]), 42, C.pri);   // 直著乘也要對
        g += pop(PX, 98, K(0.12, 0.2), `${co(l[0])}×${pn(r[1])}＝${co(d[0])}`, 38, C.pur) + pop(PX, 154, K(0.38, 0.46), `${co(l[1])}×${pn(r[0])}＝${co(d[1])}`, 38, C.blue) + h.line(372, 184, 622, 184, { w: 4, op: K(0.5, 0.54) }) + pop(PX, 214, K(0.53, 0.61), `${co(d[0])}${d[1] < 0 ? '−' : '＋'}${co(Math.abs(d[1]))}＝${co(sum)}`, 38, f) + pop(PX, 266, K(0.64, 0.72), good ? '中間對了 ✓' : '中間不對 ✗', 38, f);
        return g + h.pop(320, 346, K(0.84, 0.94), h.rect(-240, -32, 480, 64, { fill: C.paper, c: f, w: 5, rx: 16 }) + eq(0, 0, end, good ? 46 : 42, good ? 0 : f));
      };

      const draw = (n, t) => n < 6 ? say(n, t) : cross(n, t), old = N0 > 1 && out > 0 ? h.g(out, (N0 === 6 ? tiles(5, 1) : '') + draw(N0 - 1, 1)) : '';
      return h.band(0, C.okL) + (N0 < 6 ? tiles(N0, now) : slots(N0 > 6 ? 1 : c1((now - 0.03) / 0.03))) + old + draw(N0, now);
    },
    prac: [
      { q: 'x^{2}＋9x＋20 因式分解是？', calc: { f: 'fac', t: [1, 9, 20], o: [[1, 2, 1, 10], [1, 3, 1, 6], [1, 4, 1, 5], [1, 1, 1, 8]] }, opts: ['(x＋2)(x＋10)', '(x＋3)(x＋6)', '(x＋4)(x＋5)', '(x＋1)(x＋8)'], ans: 2,
        why: '4×5＝20、4＋5＝9，兩個都對，所以是 (x＋4)(x＋5)。(x＋2)(x＋10) 乘起來是 20，可是加起來是 12；(x＋3)(x＋6) 加起來是 9，可是乘起來是 18；(x＋1)(x＋8) 加起來是 9，可是乘起來只有 8。' },
      { q: 'x^{2}＋2x−15 因式分解是？', calc: { f: 'fac', t: [1, 2, -15], o: [[1, 5, 1, -3], [1, -5, 1, 3], [1, 5, 1, 3], [1, 15, 1, -1]] }, opts: ['(x＋5)(x−3)', '(x−5)(x＋3)', '(x＋5)(x＋3)', '(x＋15)(x−1)'], ans: 0,
        why: '5×(−3)＝−15、5−3＝2，所以是 (x＋5)(x−3)。(x−5)(x＋3) 正負放反，中間變成 −2x；(x＋5)(x＋3) 沒看到 −15 是負的，乘起來變成 15，中間也變成 8x；(x＋15)(x−1) 乘起來對，可是中間是 14x。' },
      { q: '3x^{2}＋11x＋6 因式分解是？', calc: { f: 'fac', t: [3, 11, 6], o: [[3, 3, 1, 2], [3, 2, 1, 3], [3, 1, 1, 6]] }, opts: ['(3x＋3)(x＋2)', '(3x＋2)(x＋3)', '(3x＋1)(x＋6)'], ans: 1,
        why: '左邊 3x、x，右邊 2、3：斜著乘 9x＋2x＝11x，所以是 (3x＋2)(x＋3)。(3x＋3)(x＋2) 是右邊上下放反，中間是 6x＋3x＝9x；(3x＋1)(x＋6) 把 6 拆成 1 和 6，中間是 18x＋x＝19x。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CI = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
