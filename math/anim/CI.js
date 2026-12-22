/* anim/CI.js — 🎬 CI 十字交乘：兩邊放什麼（八上 3-2）：x^{2}＋7x＋12 的磁磚拼成長方形，角落 12 塊試 1×12、2×6、3×4；錯法 2 和 5 角落只有 10 塊；再寫成十字表，練負數和 2x^{2}。介面見 math/anim.js 檔頭。 */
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
  const S = {
    id: 'CI', title: '十字交乘：兩邊放什麼', icon: '✖️', H: 400,
    key: { b: B, n: N, u: U, xl: XL, tries: TRY.map(t => t.slice(0, 2)), x: X },
    v0: { p: 0 },                                                 // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: 'x^{2}＋7x＋12 有 1 塊大正方形、7 條長條、12 小塊。要把它們拼成長方形。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '角落的 12 塊要排成長方形。排 1×12，兩邊要 1＋12＝13 條，可是只有 7 條。', v: { p: 2 }, ms: 3400, lin: ['p'] },
      { t: '改排 2×6，兩邊要 2＋6＝8 條，還是少 1 條。', v: { p: 3 }, ms: 3200, lin: ['p'] },
      { t: '改排 3×4，兩邊剛好 3＋4＝7 條！長方形的兩邊是 x＋3 和 x＋4。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '錯法：只看加起來是 7，選 2 和 5。角落只有 2×5＝10 格，多出 2 小塊放不下。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '寫成十字：左邊 x、x，右邊 3、4。斜著乘是 4x 和 3x，加起來 7x；橫著讀就是答案。', v: { p: 6 }, ms: 5000, lin: ['p'] },
      { t: 'x^{2}−x−12：乘起來是 −12，要一正一負；加起來是 −1，所以選 3 和 −4。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '錯法：正負放反，寫成 (x−3)(x＋4)，中間會變成 x，不是 −x。斜著乘完一定要加加看。', v: { p: 8 }, ms: 4600, lin: ['p'] },
      { t: '2x^{2}＋7x＋3：左邊放 2x、x。右邊先放 3、1，得到 2x＋3x＝5x，不對。', v: { p: 9 }, ms: 4600, lin: ['p'] },
      { t: '右邊上下對調，變成 1、3，6x＋x＝7x，對了。橫著讀：(2x＋1)(x＋3)，別斜著讀。', v: { p: 10 }, ms: 5400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, n = h.n, M = (x, y, s, size, fill, o) => h.math(x, y, s, Object.assign({ size, fill }, o));
      const u = k => c1(v.p - k + 1), hold = (a, b) => Math.min(c1((v.p - a + 0.88) * 8), c1(1 - (v.p - b) * 10));   // 第 a～b 步看得到；舊的先消失、新的再出現
      const part = (k, a, b) => { const x = c1((u(k) - a) / (b - a)); return x * x * (3 - 2 * x); };                  // 第 k 步裡 a～b 這一段的進度
      let s = '';

      if (hold(1, 5)) {
        // 每一種排法：大正方形、7 條長條、12 小塊各在哪裡；miss＝還缺的長條
        const o = { u: U, xl: XL }, slot = ([r, , x0], i) => i < r ? [x0 + XL + i * U, Y0, 'xv'] : [x0, Y0 + XL + (i - r) * U, 'x'];
        const put = t => ({ q: [t[2], Y0], bars: Array.from({ length: B }, (_, i) => slot(t, i < Math.min(t[0], B) ? i : t[0] + i - Math.min(t[0], B))), one: Array.from({ length: N }, (_, i) => i < t[0] * t[1] ? [t[2] + XL + i % t[0] * U, Y0 + XL + Math.floor(i / t[0]) * U] : [t[2] + XL + t[0] * U + 40, Y0 + XL + (i - t[0] * t[1]) * U]) });
        const pile = { q: [40, Y0], bars: Array.from({ length: B }, (_, i) => [160 + i * U, Y0, 'xv']), one: Array.from({ length: N }, (_, i) => [448 + i % 4 * U, Y0 + Math.floor(i / 4) * U]) };
        const P = [pile].concat(TRY.map(put)), j = Math.min(3, Math.max(0, Math.floor(v.p - 1 + 1e-9))), t = part(j + 2, 0.12, 0.62), a = P[j], b = P[j + 1], still = t < 0.001 || t > 0.999, mid = p => [p[0] + (p[2] === 'x' ? XL : U) / 2, p[1] + (p[2] === 'x' ? U : XL) / 2];
        const lab = still ? {} : { lab: '' }, on = i => part(1, 0.12 + i * 0.035, 0.17 + i * 0.035), q = h.mix(a.q, b.q, t);
        let g = h.g(on(0), h.tile(q[0], q[1], 'xx', o));
        a.bars.forEach((A, i) => { const Z = b.bars[i], to = t > 0.5 ? Z : A;
          if (still || A[2] === Z[2]) { const p = h.mix(A, Z, t); g += h.g(on(1 + i), h.tile(p[0], p[1], to[2], Object.assign({}, o, lab))); }
          else { const m = h.mix(mid(A), mid(Z), t); g += h.g(1, h.tile(m[0] - XL / 2, m[1] - U / 2, 'x', Object.assign({}, o, lab)), `rotate(${Math.round(90 * (A[2] === 'x' ? t : 1 - t))} ${Math.round(m[0])} ${Math.round(m[1])})`); } });
        a.one.forEach((A, i) => { const p = h.mix(A, b.one[i], t); g += h.g(on(8 + i), h.tile(p[0], p[1], '1', Object.assign({}, o, lab))); });
        [2, 3, 5].forEach(k => { const T = TRY[k - 2], w = hold(k, k) * part(k, 0.68, 0.78); if (w <= 0.01) return;
          for (let i = 0; i < T[0] + T[1]; i++) if (i < T[0] ? i >= B : i - T[0] >= B - Math.min(B, T[0])) { const m = slot(T, i); g += h.rect(m[0] + 3, m[1] + 3, (m[2] === 'x' ? XL : U) - 6, (m[2] === 'x' ? U : XL) - 6, { c: C.no, w: 3, dash: '7 5', op: w }); } });
        const say = (k, x, y, w, t1, t2) => h.g(hold(k, k) * part(k, 0.78, 0.88), h.rect(40, y ? 288 : 300, 560, y ? 100 : 60, { fill: C[w + 'L'], c: C[w], rx: 12 }) + M(320, y ? 326 : 340, t1, 28, C[w]) + (t2 ? M(320, 370, t2, 28, C[w]) : ''));
        g += h.g(hold(1, 1) * part(1, 0.84, 0.94), h.text(87, 190, '1 塊', { size: 26, fill: C.pur }) + h.text(286, 190, '7 條', { size: 26, fill: C.blue }) + h.text(520, 204, '12 小塊', { size: 26, fill: C.pri }) + M(320, 340, 'x^{2}＋7x＋12', 38));
        g += say(2, 0, 1, 'no', '1×12：要 1＋12＝13 條', '只有 7 條，少 6 條') + say(3, 0, 1, 'no', '2×6：要 2＋6＝8 條', '只有 7 條，少 1 條');
        const T = TRY[2], w4 = hold(4, 4) * part(4, 0.66, 0.76);
        g += h.g(w4, h.span(T[2], T[2] + XL + T[0] * U, 44, 'x＋4', { size: 26, c: C.ok }) + h.path(`M${T[2] - 8} ${Y0}H${T[2] - 16}V${Y0 + XL + T[1] * U}H${T[2] - 8}`, { c: C.ok, w: 2.5 }) + h.text(T[2] - 58, Y0 + 120, 'x＋3', { size: 26, fill: C.ok }));
        g += h.g(hold(4, 4) * part(4, 0.8, 0.9), h.rect(40, 316, 560, 60, { fill: C.okL, c: C.ok, rx: 12 }) + M(320, 356, '3＋4＝7 條，剛好 → (x＋3)(x＋4)', 28, C.ok));
        const D = TRY[3]; g += h.rect(D[2] + XL + D[0] * U + 32, Y0 + XL - 8, U + 16, 2 * U + 16, { c: C.no, w: 4, rx: 8, op: hold(5, 5) * part(5, 0.66, 0.76) }) + say(5, 0, 1, 'no', '2＋5＝7 條，條數對了', '可是 2×5＝10 格，多出 2 小塊');
        s += h.g(hold(1, 5), g);
      }

      // 十字表：左邊 x 的係數、右邊的數；斜著乘 → 加起來 → 橫著讀
      const co = c => (Math.abs(c) === 1 ? (c < 0 ? '−' : '') : n(c)) + 'x', pn = c => c < 0 ? `(${n(c)})` : n(c), sg = c => (c < 0 ? '−' : '＋') + Math.abs(c);
      X.forEach(({ k, q, l, r, want, end, swap }) => {
        if (!hold(k, k)) return;
        const lx = 90, rx = 250, y = [110, 220], d = [l[0] * r[1], l[1] * r[0]], sum = d[0] + d[1], good = sum === want, z = 36, f = good ? C.ok : C.no;
        const t0 = swap ? 0.42 : 0.24, at = (a, b) => part(k, t0 + a * (1 - t0), t0 + b * (1 - t0)), sw = swap ? part(k, 0.16, 0.38) : 1, bow = swap ? 40 * Math.sin(Math.PI * sw) : 0;
        const e1 = at(0, 0.2), e2 = at(0.25, 0.45), e3 = at(0.5, 0.65), e4 = at(0.72, 0.9), row = good ? 1 : 0;
        const A1 = [lx + 36, y[0] - 6], A2 = [rx - 40, y[1] - 18], B1 = [lx + 36, y[1] - 18], B2 = [rx - 40, y[0] - 6];
        let g = M(320, 44, q, 34);
        if (row) g += [0, 1].map(i => h.rect(lx - 48, y[i] - 41, 250, 58, { fill: C.okL, c: C.ok, w: 3, rx: 14, op: e4 })).join('');
        g += (e1 > 0.01 ? h.seg(A1, h.mix(A1, A2, e1), { c: C.pri, w: 4 }) : '') + (e2 > 0.01 ? h.seg(B1, h.mix(B1, B2, e2), { c: C.blue, w: 4 }) : '');
        g += [0, 1].map(i => M(lx, y[i], co(l[i]), z)).join('') + [0, 1].map(i => M(rx + (i ? -bow : bow), h.lerp(y[1 - i], y[i], sw), sg(r[i]), z)).join('');
        g += h.line(42, 246, 300, 246, { c: C.mute, w: 3 }) + M(lx, 292, l[0] * l[1] === 1 ? 'x^{2}' : n(l[0] * l[1]) + 'x^{2}', 30) + M(rx, 292, sg(r[0] * r[1]), 30);
        g += M(470, 108, `${co(l[0])}×${pn(r[1])}＝${co(d[0])}`, 30, C.pri, { op: e1 }) + M(470, 162, `${co(l[1])}×${pn(r[0])}＝${co(d[1])}`, 30, C.blue, { op: e2 }) + h.g(e3, h.line(345, 184, 595, 184, { c: C.mute, w: 3 }) + M(470, 226, `${co(d[0])}${d[1] < 0 ? '−' : '＋'}${co(Math.abs(d[1]))}＝${co(sum)}`, 30, f) + M(470, 274, good ? '中間對了 ✓' : '中間不對 ✗', 28, f));
        g += h.g(e4, h.rect(100, 322, 440, 58, { fill: good ? C.okL : C.noL, c: f, rx: 12 }) + M(320, 361, end, 32, f));
        s += h.g(hold(k, k), g);
      });
      return s;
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
