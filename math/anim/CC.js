/* anim/CC.js — 🎬 CC 多項式（八上 1-2、1-3）：三種磁磚，同一種才能合。加＝排在一起、減＝三種都拿走、乘＝鋪長方形、除＝知道一邊把磁磚鋪回去，剩的是餘式。介面見 math/anim.js 檔頭；磁磚照 CA.js。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94;
  const A = [2, 3, 1], B = [1, 2, 4];                 // 2x^{2}＋3x＋1、x^{2}＋2x＋4（x^{2}、x、1 各幾塊）
  const M = [1, 2], N = [2, 3];                       // (x＋2)(2x＋3)
  const YA = 50, YB = 196, RX = 172, RY = 70, DX = 70, DY = 60;   // 兩排磁磚的高度；長方形左上角（乘、除）
  const lerp = (a, b, t) => a + (b - a) * t, ease = x => x * x * (3 - 2 * x);
  // 一排：x^{2}、直的 x、1（一欄 3 塊）；回每一種第 i 塊的中心
  const line = (nx, nv, col, y, xl = XL) => { const a = 320 - (nx * xl + nv * U + col * U + 40) / 2, b = a + nx * xl + 20, c = b + nv * U + 20; return { xx: i => [a + (i + 0.5) * xl, y + xl / 2, 0], xv: i => [b + (i + 0.5) * U, y + xl / 2, 0], 1: i => [c + ((i / 3 | 0) + 0.5) * U, y + (i % 3 + 0.5) * U, 0] }; };
  const S = {
    id: 'CC', title: '多項式：同一種才能合併', icon: '🧺', H: 420,
    key: { u: U, xl: XL, a: A, b: B, m: M, n: N, sum: [3, 5, 5], bad: [2, 7, 9], prod: [2, 7, 6], more: 2 },
    // sh：伸縮；ad、sp：排成兩排（0）或合成一排（1）；w：只減第一項；e：四塊一塊一塊鋪；m：0 長方形、1 排成一堆、2 放好 2x、3 放好 3；r：多 2 塊
    v0: { p: 0, sh: 0, ad: 0, sp: 0, st: 0, w: 0, e: 0, m: 0, r: 0 },
    steps: [
      { t: '三種磁磚：大正方形 x^{2}、長條 x、小方塊 1。x 伸長縮短時，x^{2} 和 x 跟著變，1 不變。', v: { p: 1, sh: 1 }, ms: 3000, lin: ['sh'] },
      { t: '(2x^{2}＋3x＋1)＋(x^{2}＋2x＋4)：同一種的排在一起，就是 3x^{2}＋5x＋5。', v: { p: 2, ad: 1, sp: 1 }, ms: 4200 },
      { t: '常見的錯：3x^{2}＋5x 合成 8x^{3}。x 伸縮時，正方形變兩邊、長條只變一邊，不是同一種，不能合。', v: { p: 3, st: 1 }, ms: 3000, lin: ['st'] },
      { t: '減法是拿走：3x^{2}＋5x＋5 拿走 (x^{2}＋2x＋4)，三種都要拿。剩下 2x^{2}＋3x＋1。', v: { p: 4, sp: 0 }, ms: 1800 },
      { t: '常見的錯：只減第一項，後面照抄，變成 2x^{2}＋7x＋9。明明是拿走，長條怎麼會變多？', v: { p: 5, w: 1 }, ms: 1800 },
      { t: '乘法是鋪長方形：一邊 x＋2、一邊 2x＋3，切成 4 塊，是 2x^{2}、3x、4x、6。', v: { p: 6, e: 4 }, ms: 4000, lin: ['e'] },
      { t: '躺著的 4x 轉成站著，和 3x 是同一種。合起來就是 2x^{2}＋7x＋6。', v: { p: 7, m: 1 }, ms: 2000 },
      { t: '除法倒過來：面積 2x^{2}＋7x＋6，一邊是 x＋2。另一邊先放 2x，用掉 2x^{2}＋4x，剩 3x＋6。', v: { p: 8, m: 2 }, ms: 2000 },
      { t: '再放 3，用掉 3x＋6，剛好用完。所以另一邊是 2x＋3。', v: { p: 9, m: 3 }, ms: 1800 },
      { t: '如果面積多 2 小塊，是 2x^{2}＋7x＋8，就會剩下 2。商是 2x＋3，餘式是 2。', v: { p: 10, r: 1 }, ms: 1200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (a, b) => c1(Math.min((v.p - a) * 8 + 4.4, 1 - (v.p - (b || a)) * 2.2));   // 舊的淡完，新的很快出來，搬動才看得清楚
      const T = (x, y, s, fill, op, size, anchor) => h.math(x, y, s, { size: size || 26, fill, op, anchor });
      const row = (y, ps, op, z = 28) => { let x = 320 - ps.reduce((n, q) => n + h.mathW(q[0], z), 0) / 2; return h.g(op, ps.map(q => { const s = h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start', op: q[2] }); x += h.mathW(q[0], z) + 4; return s; }).join('')); };
      // 一塊磁磚：c＝[中心 x, 中心 y, 轉幾度, 字的透明度]。轉的時候字保持正的；搬到一半先不寫字，才不會疊字
      const tl = (k, c, op, xl = XL) => {
        const o = { u: U, xl, op }, w = k === 'xx' ? xl : U, ht = k === '1' ? U : xl, d = c[2] || 0, lo = c[3] == null ? 1 : c[3];
        if (lo > 0.99 && d > 89.5) return h.tile(c[0] - ht / 2, c[1] - w / 2, 'x', o);
        if (lo > 0.99 && d < 0.5) return h.tile(c[0] - w / 2, c[1] - ht / 2, k, o);
        return h.g(op, h.g(1, h.tile(c[0] - w / 2, c[1] - ht / 2, k, { u: U, xl, lab: '' }), `rotate(${d.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})`) + T(c[0], c[1] + 10, k === '1' ? '1' : k === 'xx' ? 'x^{2}' : 'x', k === '1' ? C.pri : k === 'xx' ? C.pur : C.blue, lo, 28));
      };
      const mv = (a, b, t) => [0, 1, 2].map(i => lerp(a[i], b[i], t)).concat(Math.min(a[3] == null ? 1 : a[3], Math.hypot(a[0] - b[0], a[1] - b[1]) < 1 ? 1 : c1(Math.abs(t - 0.5) * 8 - 3)));
      let s = '', g = '';
      const P = C.pur, B2 = C.blue, O2 = C.pri;
      // 第 1 步：伸縮
      if (v.p < 1.5) {
        const xl = XL + 46 * Math.sin(2 * Math.PI * v.sh), y = 250;
        s += h.g(c1(v.p * 4) * c1(1 - (v.p - 1) * 2.2), tl('xx', [160, y - xl / 2, 0], 1, xl) + tl('xv', [350, y - xl / 2, 0], 1, xl) + tl('1', [500, y - U / 2, 0], 1)
          + T(160, y - xl - 12, 'x', P) + T(160 - xl / 2 - 20, y - xl / 2 + 9, 'x', P) + T(350 - 36, y - xl / 2 + 9, 'x', B2) + T(350, y - xl - 12, '1', B2) + T(500, y - U - 12, '1', O2) + T(500 - 34, y - 9, '1', O2)
          + T(160, y + 38, '大正方形', P, 1, 24) + T(350, y + 38, '長條', B2, 1, 24) + T(500, y + 38, '小方塊', O2, 1, 24) + T(320, 360, 'x 變，x^{2} 和 x 跟著變；1 不變', C.ink, 1, 26));
      }
      // 第 2～5 步：加、減（同一批磁磚，合起來和拿走是倒過來）
      if (v.p > 1.4 && v.p < 5.6) {
        const xl = XL - 40 * Math.pow(Math.sin(2 * Math.PI * v.st), 2), t = v.p < 3 ? ease(c1((v.sp - 0.85) / 0.15)) : v.sp, L = line(A[0] + B[0], A[1] + B[1], 2, 0, xl), W = line(2, 7, 3, 60);
        ['xx', 'xv', '1'].forEach((k, j) => {
          const one = k === '1' ? 1 - on(3) : 1;
          for (let i = 0; i < A[j] + B[j]; i++) {
            const mine = i < A[j], q = L[k](mine ? i : i - A[j]), e = L[k](i), from = [q[0], q[1] + (mine ? YA : YB), 0], both = [e[0], e[1] + 120, 0], gone = k === 'xx' && !mine;   // gone：錯法裡唯一真的拿走的
            g += tl(k, mv(mv(from, both, t), gone ? from : W[k](i), v.w), one * (gone ? c1(1 - v.w * 2) : 1), xl);
          }
          if (v.w > 0.01 && j) for (let i = 0; i < B[j]; i++) { const q = L[k](i), c = mv([q[0], q[1] + YB, 0], W[k](A[j] + B[j] + i), v.w), ht = j === 1 ? XL : U; g += tl(k, c, v.w) + h.rect(c[0] - U / 2 + 2, c[1] - ht / 2 + 2, U - 4, ht - 4, { c: C.no, w: 4, op: v.w }); }   // 多出來的
        });
        g += h.rect(12, YB - 12, 616, 132, { c: C.no, w: 3, dash: '8 6', rx: 12, op: on(4) * c1(1 - v.sp * 3) }) + T(230, YB + 56, '拿走', C.no, on(4) * c1(1 - v.sp * 3), 28) + T(320, 220, '紅框是多出來的', C.no, on(5), 26);
        s += h.g(c1(v.ad * 8 - 3.6) * c1(1 - (v.p - 5) * 2.2), g);
        s += h.g(on(2), T(320, 356, '(2x^{2}＋3x＋1)＋(x^{2}＋2x＋4)', C.ink, 1, 26)) + row(402, [['＝', C.ink], ['3x^{2}', P], ['＋5x', B2], ['＋5', O2]], on(2));
        s += h.g(on(3), T(320, 300, '3x^{2}＋5x＝8x^{3} ✗', C.no, 1, 30) + T(320, 352, '寫成 3x^{2}＋5x 就好', C.ok, 1, 28));
        s += h.g(on(4), T(320, 358, '(3x^{2}＋5x＋5)−(x^{2}＋2x＋4)', C.ink, 1, 26)) + row(402, [['＝', C.ink], ['2x^{2}', P], ['＋3x', B2], ['＋1', O2]], on(4));
        s += h.g(on(5), T(320, 294, '(3x^{2}＋5x＋5)−(x^{2}＋2x＋4)', C.ink, 1, 26) + T(320, 344, '＝3x^{2}＋5x＋5−x^{2}＋2x＋4 ✗', C.no, 1, 26) + T(320, 394, '＝2x^{2}＋7x＋9', C.no, 1, 28));
      }
      // 第 6～10 步：乘、除（同一批磁磚換位置）
      if (v.p > 5.4) {
        const rect = (x, y) => ({ xx: i => [x + (i + 0.5) * XL, y + XL / 2, 0], xv: i => [x + 2 * XL + (i + 0.5) * U, y + XL / 2, 0], xh: i => [x + (i % 2 + 0.5) * XL, y + XL + ((i >> 1) + 0.5) * U, 90], 1: i => [x + 2 * XL + (i % 3 + 0.5) * U, y + XL + ((i / 3 | 0) + 0.5) * U, 0] });
        const R = rect(RX, RY), D = rect(DX, DY), Q = line(2, 7, 2, 90), pile = Object.assign({}, Q, { xh: i => Q.xv(i + 3) }), half = Object.assign({}, D, { xv: i => [420 + (i + 0.5) * U, DY + XL / 2, 0], 1: i => [544 + ((i / 3 | 0) + 0.5) * U, DY + (i % 3 + 0.5) * U, 0] });
        const F = [R, pile, half, D], ve = Math.max(0, v.e * 2 - 4), a = Math.min(2, Math.floor(v.m)), t = v.m - a; let f = '';
        [['xx', 2], ['xv', 3], ['xh', 4], ['1', 6]].forEach(([k, n], j) => { const e = c1(ve - j); for (let i = 0; i < n; i++) { const c = mv(F[a][k](i), F[a + 1][k](i), t); f += tl(k === 'xh' ? 'xv' : k, [c[0] + 24 * (1 - e), c[1] + 24 * (1 - e), c[2], c[3]], e); } });
        const lab = (x, y, op, o3) => h.g(op, T(x + XL, y - 14, '2x', P) + T(x + 2 * XL + 1.5 * U, y - 14, '3', O2, o3) + T(x - 22, y + XL / 2 + 9, 'x', P) + T(x - 22, y + XL + U + 9, '2', O2));
        f += lab(RX, RY, on(6), 1) + lab(DX, DY, on(8, 10), on(9, 10));
        f += h.rect(DX + 2 * XL + 1, DY + 1, 3 * U - 2, XL + 2 * U - 2, { c: C.mute, w: 2.5, dash: '7 6', op: on(8) }) + T(DX + 2 * XL + 1.5 * U, DY + 92, '？', C.mute, on(8), 34);
        [0, 1].forEach(i => { f += tl('1', [452 + 60 * i, DY + 76 - 30 * (1 - v.r), 0], v.r); });
        f += T(482, DY + 40, '剩下 2 塊', O2, on(10), 26);
        s += h.g(c1((v.p - 5.45) * 8), f);
        s += T(320, 320, '(x＋2)(2x＋3)', C.ink, on(6), 28) + row(372, [['＝', C.ink], ['2x^{2}', P, c1(ve)], ['＋3x', B2, c1(ve - 1)], ['＋4x', B2, c1(ve - 2)], ['＋6', O2, c1(ve - 3)]], on(6), 30);
        s += row(300, [['2x^{2}', P], ['＋3x＋4x', B2], ['＋6', O2]], on(7)) + row(352, [['＝', C.ink], ['2x^{2}', P], ['＋7x', B2], ['＋6', O2]], on(7), 32);
        // 直式：一欄一種，只留現在這幾行
        const col = [230, 320, 390], ln = (y, q, note, c) => q.map((x, i) => x ? T(col[i], y, x, [P, B2, O2][i], 1, 28, 'end') : '').join('') + T(430, y, note, c || C.ink, 1, 24, 'start');
        const dv = (op, q) => h.g(op, ln(292, q[0], q[1]) + T(132, 332, '−)', C.ink, 1, 28) + ln(332, q[2], q[3], C.no) + h.line(120, 344, 396, 344, { w: 3 }) + ln(380, q[4], q[5], C.ok));
        s += dv(on(8), [['2x^{2}', '＋7x', '＋6'], '全部', ['2x^{2}', '＋4x', ''], '放 2x 用掉', ['', '3x', '＋6'], '剩下']) + dv(on(9), [['', '3x', '＋6'], '剛才剩下', ['', '3x', '＋6'], '放 3 用掉', ['', '', '0'], '剛好用完']);
        s += h.g(on(10), T(320, 310, '2x^{2}＋7x＋8＝(x＋2)(2x＋3)＋2', C.ink, 1, 28)) + row(366, [['商 2x＋3', C.ink], ['，餘式 2', O2]], on(10), 30);
      }
      return s;
    },
    prac: [
      { q: '(5x^{2}＋2x＋3)−(2x^{2}−4x＋1)＝？', calc: { f: 'sub', a: [5, 2, 3], b: [2, -4, 1] }, opts: ['3x^{2}−2x＋2', '3x^{2}＋6x＋2', '3x^{2}−2x＋4', '9x^{3}＋2'], ans: 1,
        why: '減一個括號，每一項都要減：5−2＝3、2−(−4)＝6、3−1＝2，是 3x^{2}＋6x＋2。3x^{2}−2x＋2 是減 −4x 沒有變成加 4x；3x^{2}−2x＋4 只減第一項，後面照抄；9x^{3}＋2 把不同種的硬合起來。' },
      { q: '(x＋3)(2x＋1)＝？', calc: { f: 'mul', a: [1, 3], b: [2, 1] }, opts: ['2x^{2}＋3', '2x^{2}＋6x＋3', '2x^{2}＋7x＋4', '2x^{2}＋7x＋3'], ans: 3,
        why: '4 塊是 2x^{2}、x、6x、3，合起來 2x^{2}＋7x＋3。2x^{2}＋3 只乘頭和尾，漏掉中間兩塊；2x^{2}＋6x＋3 漏掉 x×1 那一塊；2x^{2}＋7x＋4 角落用加的，3＋1。' },
      { q: '(x^{2}＋5x＋10)÷(x＋2)，餘式是多少？', calc: { f: 'rem', a: [1, 5, 10], b: 2 }, fields: [{ lab: '餘式＝', t: 'num', neg: 1 }], ans: [4],
        why: '先放 x，用掉 x^{2}＋2x，剩 3x＋10；再放 3，用掉 3x＋6，剩 4。寫 10 是把常數項直接當餘式；寫 3 是把商 x＋3 的 3 當成餘式。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CC = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
