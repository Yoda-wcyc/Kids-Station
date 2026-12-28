/* anim/CC.js — 🎬 CC 多項式（八上 1-2、1-3）：三種磁磚，同一種才能合。加＝排在一起、減＝三種都拿走、乘＝鋪長方形、除＝知道一邊把磁磚鋪回去，剩的是餘式。介面見 math/anim.js 檔頭；磁磚照 CA.js。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94;
  const A = [2, 3, 1], B = [1, 2, 4];                 // 2x^{2}＋3x＋1、x^{2}＋2x＋4（x^{2}、x、1 各幾塊）
  const M = [1, 2], N = [2, 3];                       // (x＋2)(2x＋3)
  const S = {
    id: 'CC', title: '多項式：同一種才能合併', icon: '🧺', H: 400, look: 2,
    key: { u: U, xl: XL, a: A, b: B, m: M, n: N, sum: [3, 5, 5], bad: [2, 7, 9], prod: [2, 7, 6], more: 2 },
    v0: { p: 0 },   // p＝演到第幾步；什麼時候出現、走到哪，全部從 p 算
    steps: [
      { t: '三種磁磚：大正方形 x^{2}、長條 x、小方塊 1。x 伸長縮短時，x^{2} 和 x 跟著變，1 不變。', v: { p: 1 }, ms: 3800, lin: ['p'] },
      { t: '(2x^{2}＋3x＋1)＋(x^{2}＋2x＋4)：同一種的排在一起，就是 3x^{2}＋5x＋5。', v: { p: 2 }, ms: 4800, lin: ['p'] },
      { t: '常見的錯：3x^{2}＋5x 合成 8x^{3}。x 伸縮時，正方形變兩邊、長條只變一邊，不是同一種，不能合。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '減法是拿走：3x^{2}＋5x＋5 拿走 (x^{2}＋2x＋4)，三種都要拿。剩下 2x^{2}＋3x＋1。', v: { p: 4 }, ms: 4400, lin: ['p'] },
      { t: '常見的錯：只減第一項，後面照抄，變成 2x^{2}＋7x＋9。明明是拿走，長條怎麼會變多？', v: { p: 5 }, ms: 4400, lin: ['p'] },
      { t: '乘法是鋪長方形：一邊 x＋2、一邊 2x＋3，切成 4 塊，是 2x^{2}、3x、4x、6。', v: { p: 6 }, ms: 4800, lin: ['p'] },
      { t: '躺著的 4x 轉成站著，和 3x 是同一種。合起來就是 2x^{2}＋7x＋6。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '除法倒過來：面積 2x^{2}＋7x＋6，一邊是 x＋2。另一邊先放 2x，用掉 2x^{2}＋4x，剩 3x＋6。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '再放 3，用掉 3x＋6，剛好用完。所以另一邊是 2x＋3。', v: { p: 9 }, ms: 4200, lin: ['p'] },
      { t: '如果面積多 2 小塊，是 2x^{2}＋7x＋8，就會剩下 2。商是 2x＋3，餘式是 2。', v: { p: 10 }, ms: 3200, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const n = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - n + 1, swap = n === 2 || n === 6, out = swap ? 0 : 1 - on(t, 0, 0.05);   // 第 n 步演到 t（0～1）；上一步的字先退場（第 2、6 步換一批磁磚，直接換掉，不讓兩張疊著）
      // 一段式子從 x 開始寫，回寬度（go＝0 只量不畫）；次方自己排，離字母遠一點，六種字型都不會黏在一起
      const sup = (x, y, z, s, fill, go) => { let X = x, g = ''; const e = Math.max(29, Math.round(z * 0.7)); s.split(/\^\{(\d)\}/).forEach((q, i) => { if (!q) return; if (go) g += i % 2 ? h.math(X + 3, y - z * 0.42, q, { size: e, fill, anchor: 'start' }) : h.math(X, y, q, { size: z, fill, anchor: 'start' }); X += i % 2 ? h.mathW(q, e) + 4 : h.mathW(q, z); }); return go ? g : X - x; };
      // 一行字，(x, y)＝正中央；ps＝[[字, 顏色, 彈出 0～1], …]；同時彈的整行一起放大
      const row = (x, y, z, ps, op) => {
        const k0 = ps[0][2], w = ps.map(q => sup(0, 0, z, q[0])), g = z * 0.06; let X = x - (w.reduce((a, b) => a + b, 0) + g * (ps.length - 1)) / 2;
        if (k0 > 0 && k0 < 1 && x - X > 215 && ps.every(q => q[2] === k0)) return h.g(op, h.g(k0, row(0, 0, z, ps.map(q => [q[0], q[1]])), `translate(${x} ${y}) scale(${(0.9 + 0.1 * k0).toFixed(3)})`));   // 很長的一行只淡入放大，不彈過頭，才不會超出畫面
        if (k0 > 0 && k0 < 1 && ps.every(q => q[2] === k0)) return h.g(op, h.pop(x, y, k0, row(0, 0, z, ps.map(q => [q[0], q[1]]))));
        return h.g(op, ps.map((q, i) => { const c = X + w[i] / 2, s = (a, b) => sup(a - w[i] / 2, b, z, q[0], q[1], 1); X += w[i] + g; return q[2] == null || q[2] >= 1 ? s(c, y + z * 0.36) : h.pop(c, y, q[2], s(0, z * 0.36)); }).join(''));
      };
      const one = (x, y, z, w, col, k) => row(x, y, z, [[w, col, k]]);
      const P = C.pur, B2 = C.blue, O = C.pri, NO = C.no, K = [P, B2, O], KD = ['xx', 'xv', '1'], YA = 72, YB = 196, X = 172, Y = 56, DX = 70;   // YA、YB＝上下兩排的中線；(X, Y)、(DX, Y)＝乘、除的長方形左上角
      // 一塊磁磚：c＝[中心 x, 中心 y, 轉幾度]；字永遠是正的。red＝多出來的，加紅框
      const tl = (k, c, op, xl, red) => {
        const L = xl || XL, w = k === 'xx' ? L : U, ht = k === '1' ? U : L, d = c[2] || 0, o = { u: U, xl: L, lab: '' }, i = KD.indexOf(k), fr = (x, y, a, b) => red ? h.rect(x + 2, y + 2, a - 4, b - 4, { c: NO, w: 5, rx: 4 }) : '';
        const body = d > 89.5 ? h.tile(c[0] - ht / 2, c[1] - w / 2, 'x', o) : d < 0.5 ? h.tile(c[0] - w / 2, c[1] - ht / 2, k, o) + fr(c[0] - w / 2, c[1] - ht / 2, w, ht) : h.g(1, h.tile(c[0] - w / 2, c[1] - ht / 2, k, o), `rotate(${d.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})`);
        return h.g(op == null ? 1 : op, body + one(c[0], c[1], i ? 32 : 42, ['x^{2}', 'x', '1'][i], K[i]));
      };
      // 一排：x^{2}、直的 x、1（一欄 3 塊）；回每一種第 i 塊的中心
      const line = (nx, nv, col, y, xl) => { const L = xl || XL, a = 320 - (nx * L + nv * U + col * U + 40) / 2, b = a + nx * L + 20, c = b + nv * U + 20; return { xx: i => [a + (i + 0.5) * L, y], xv: i => [b + (i + 0.5) * U, y], 1: i => [c + ((i / 3 | 0) + 0.5) * U, y + (i % 3 - 1) * U] }; };
      const all = (F, num, xl) => KD.map((k, j) => Array.from({ length: num[j] }, (_, i) => tl(k, F[k](i), 1, xl)).join('')).join('');
      const rect = x => ({ xx: i => [x + (i + 0.5) * XL, Y + XL / 2], xv: i => [x + 2 * XL + (i + 0.5) * U, Y + XL / 2], xh: i => [x + (i % 2 + 0.5) * XL, Y + XL + ((i >> 1) + 0.5) * U, 90], 1: i => [x + 2 * XL + (i % 3 + 0.5) * U, Y + XL + ((i / 3 | 0) + 0.5) * U] });
      const S0 = line(3, 5, 2, YA), S1 = line(3, 5, 2, YB), W = line(2, 7, 3, YA), Q = line(2, 7, 2, YA), R = rect(X), D = rect(DX), mix = (a, b, k) => [0, 1, 2].map(i => h.lerp(a[i] || 0, b[i] || 0, k));
      const side = { xv: i => [420 + (i + 0.5) * U, Y + XL / 2], 1: i => [556 + ((i / 3 | 0) + 0.5) * U, Y + (i % 3 + 0.5) * U] };   // 除法還沒用掉的，先放右邊

      // 圖形；q＝這一步演到哪
      const pic = (m, q) => {
        if (m === 1) {
          const w = Math.sin(2 * Math.PI * on(q, 0.3, 0.95)), xl = XL + (w > 0 ? 44 : 22) * w, y = 222, k = i => on(q, i * 0.02, i * 0.02 + 0.05), g = (i, a) => h.g(on(q, 0.2, 0.26), a);
          return h.g(k(0), tl('xx', [150, y - xl / 2], 1, xl)) + h.g(k(1), tl('xv', [362, y - xl / 2], 1, xl)) + h.g(k(2), tl('1', [530, y - U / 2], 1))
            + g(0, one(150, y - xl - 22, 38, 'x', P) + one(150 - xl / 2 - 20, y - xl / 2, 38, 'x', P) + one(362, y - xl - 22, 36, '1', B2) + one(362 - 36, y - xl / 2, 38, 'x', B2) + one(530, y - U - 22, 36, '1', O) + one(530 - 36, y - U / 2, 36, '1', O));
        }
        if (m === 2 || m === 4) {   // 加：同一種的一種一種併上去；減：一種一種拿下來（同一批磁磚倒著走）
          const up = j => m === 2 ? E(q, 0.34 + j * 0.18, 0.46 + j * 0.18) : 1 - E(q, 0.22 + j * 0.18, 0.34 + j * 0.18), c0 = m === 2 ? 0.6 + 0.4 * on(q, 0, 0.05) : 1, c1 = m === 2 ? on(q, 0.1, 0.16) : 1;
          let s = m === 4 ? h.rect(196, YB - 62, 424, 124, { fill: C.noL, c: NO, w: 4, dash: '10 8', rx: 14, op: on(q, 0.06, 0.14) }) + one(108, YB, 42, '拿走', NO, on(q, 0.1, 0.2)) : '';
          KD.forEach((k, j) => { for (let i = 0; i < A[j] + B[j]; i++) s += i < A[j] ? tl(k, S0[k](i), c0) : tl(k, mix(S1[k](i), S0[k](i), up(j)), c1); });
          return s + (m === 2 ? one(110, YB, 60, '＋', C.ink, on(q, 0.07, 0.14) * (1 - on(q, 0.3, 0.34))) : '');
        }
        if (m === 3) {   // x 伸縮：正方形兩邊都變，長條只變一邊
          const w = Math.sin(2 * Math.PI * on(q, 0.06, 0.62)), xl = XL + (w > 0 ? 14 : 36) * w, F = line(3, 5, 2, YA, xl), g = 1 - on(q, 0, 0.06), a = on(q, 0.12, 0.2), b = on(q, 0.3, 0.38);
          return KD.map((k, j) => h.g(j > 1 ? g : 1, Array.from({ length: S.key.sum[j] }, (_, i) => tl(k, F[k](i), 1, xl)).join(''))).join('') + one(S0.xx(1)[0], 168, 40, '兩邊都變', P, a) + one(S0.xv(2)[0], 168, 40, '只變一邊', B2, b);
        }
        if (m === 5) {   // 後面照抄：該拿走的沒拿走，反而又多出一份（紅框）
          const g = E(q, 0.06, 0.28);
          let s = h.g(1 - on(q, 0, 0.06), tl('xx', S1.xx(2)));
          KD.forEach((k, j) => { for (let i = 0; i < A[j] + (j ? B[j] : 0); i++) s += tl(k, mix(i < A[j] ? S0[k](i) : S1[k](i), W[k](i), g)); if (j) for (let i = 0; i < B[j]; i++) { const a = 0.34 + (j - 1) * 0.12 + i * 0.04, k0 = E(q, a, a + 0.08); s += tl(k, mix([W[k](A[j] + B[j] + i)[0], YB - 30], W[k](A[j] + B[j] + i), k0), on(q, a, a + 0.03), 0, 1); } });
          return s + one(320, 158, 38, '紅框：多出來的', NO, on(q, 0.6, 0.7));
        }
        if (m === 6) {
          const r = [[0, 'xx', 2], [1, 'xv', 3], [2, 'xh', 4], [3, '1', 6]].map(([j, k, c]) => Array.from({ length: c }, (_, i) => { const a = 0.18 + j * 0.17 + i * 0.015, e = E(q, a, a + 0.05), z = R[k](i); return tl(k === 'xh' ? 'xv' : k, [z[0], z[1] + 24 * (1 - e), z[2]], e); }).join('')).join('');
          return h.rect(X, Y, 2 * XL + 3 * U, XL + 2 * U, { fill: C.paper, c: C.mute, w: 4, dash: '10 8', op: 0.6 + 0.4 * on(q, 0, 0.05) }) + r;
        }
        if (m === 7) {   // 先排好站著的，再一條一條把躺著的往右拉、轉正、放上去
          const g = E(q, 0.03, 0.16);
          let s = [['xx', 2], ['xv', 3]].map(([k, c]) => Array.from({ length: c }, (_, i) => tl(k, mix(R[k](i), Q[k](i), g))).join('')).join('') + [5, 4, 3, 2, 1, 0].map((i, o) => tl('1', mix(R[1](i), Q[1](i), E(q, 0.02 + o * 0.02, 0.09 + o * 0.02)))).join('');
          [1, 3, 0, 2].forEach((i, o) => { const a = 0.18 + o * 0.14, f = R.xh(i), z = Q.xv(6 - o); s += tl('xv', [h.lerp(f[0], z[0], E(q, a, a + 0.06)), h.lerp(h.lerp(f[1], 186, E(q, a, a + 0.06)), z[1], E(q, a + 0.09, a + 0.14)), 90 * (1 - E(q, a + 0.05, a + 0.1))]); });
          return s;
        }
        // 除法：m＝8 放好 2x；9 再放 3；10 多 2 塊
        const g = m > 8 ? 1 : E(q, 0.03, 0.13), hole = m === 8 ? on(q, 0.74, 0.8) : 0;
        let s = h.rect(DX + 2 * XL + 1, Y + 1, 3 * U - 2, XL + 2 * U - 2, { fill: C.paper, c: C.mute, w: 4, dash: '10 8', op: m === 9 ? 1 : hole }) + (hole ? one(DX + 2 * XL + 1.5 * U, Y + 83, 64, '？', C.ink, hole) : '');
        for (let i = 0; i < 2; i++) s += tl('xx', mix(Q.xx(i), D.xx(i), g));
        for (let i = 0; i < 6; i++) { const a = 0.32 + i * 0.03; s += tl('1', m < 9 ? mix(Q[1](i), side[1](i), g) : mix(side[1](i), D[1](i), m > 9 ? 1 : E(q, a, a + 0.12))); }
        for (let i = 0; i < 3; i++) { const a = 0.08 + i * 0.06; s += tl('xv', m < 9 ? mix(Q.xv(i + 4), side.xv(i), g) : mix(side.xv(i), D.xv(i), m > 9 ? 1 : E(q, a, a + 0.1))); }
        [0, 2, 1, 3].forEach((i, o) => { const a = 0.2 + o * 0.13, f = mix(Q.xv(o), [Q.xv(o)[0] + 14, Y + XL / 2], g), z = D.xh(i), k = m > 8 ? 1 : E(q, a, a + 0.05), r = m > 8 ? 1 : E(q, a + 0.04, a + 0.09), l = m > 8 ? 1 : E(q, a + 0.08, a + 0.13); s += tl('xv', [h.lerp(f[0], z[0], l), h.lerp(h.lerp(f[1], 176, k), z[1], l), 90 * r]); });
        if (m === 10) for (let i = 0; i < 2; i++) { const a = 0.02 + i * 0.14; s += tl('1', [474 + i * 56, h.lerp(Y - 30, Y + 40, E(q, a, a + 0.16))], on(q, a, a + 0.05)); }
        return s;
      };
      // 長方形的邊長
      const edge = (x, a, b, c) => one(x + XL, 30, 40, '2x', P, a) + one(x + 2 * XL + 1.5 * U, 30, 40, '3', O, b) + one(x - 24, Y + XL / 2, 40, 'x', P, c) + one(x - 24, Y + XL + U, 40, '2', O, c);
      const lab = (m, q) => m === 6 ? edge(X, on(q, -0.02, 0.05), on(q, -0.02, 0.05), on(q, -0.02, 0.05)) : m === 8 ? edge(DX, on(q, 0.12, 0.18), 0, on(q, 0.12, 0.18)) : m === 9 ? edge(DX, 1, on(q, 0.62, 0.7), 1) + one(516, 92, 44, '另一邊', C.ink, on(q, 0.76, 0.84)) + row(516, 154, 52, [['2x', P, on(q, 0.82, 0.92)], ['＋3', O, on(q, 0.82, 0.92)]]) : m === 10 ? edge(DX, 1, 1, 1) + one(502, 168, 44, '剩下 2 塊', O, on(q, 0.36, 0.46)) : '';
      // 圖下面的算式
      const put = (y, q, a, da, eq) => row(320, y, 50, [...(eq ? [['＝', C.ink, on(q, a + 3 * da, a + 3 * da + 0.07)]] : []), ...eq.map((w, j) => [w, K[j], on(q, a + j * da, a + j * da + 0.07)])]);
      const cols = (y, w, note, c, k, op) => h.g(op, w.map((x, i) => x ? one([160, 262, 344][i] - sup(0, 0, 42, x) / 2, y, 42, x, K[i], k) : '').join('') + one(384 + h.mathW(note, 36) / 2, y, 36, note, c, k));
      const say = (m, q) => {
        if (m === 1) return [[150, '大正方形', P, '跟著變'], [362, '長條', B2, '跟著變'], [530, '小方塊', O, '不變']].map((w, i) => one(w[0], 262, 36, w[1], w[2], on(q, 0.1 + i * 0.07, 0.18 + i * 0.07)) + one(w[0], 330, 44, w[3], i < 2 ? w[2] : C.ink, on(q, 0.42 + i * 0.16, 0.5 + i * 0.16))).join('');
        if (m === 2) return one(320, 288, 42, '(2x^{2}＋3x＋1)＋(x^{2}＋2x＋4)', C.ink, on(q, 0.16, 0.24)) + put(346, q, 0.46, 0.18, ['3x^{2}', '＋5x', '＋5']);
        if (m === 3) return one(320, 254, 54, '3x^{2}＋5x＝8x^{3} ✗', NO, on(q, 0.62, 0.72)) + one(320, 332, 44, '不是同一種，不能合', C.ink, on(q, 0.8, 0.9));
        if (m === 4) return one(320, 292, 42, '(3x^{2}＋5x＋5)−(x^{2}＋2x＋4)', C.ink, on(q, 0.05, 0.13)) + put(346, q, 0.34, 0.18, ['2x^{2}', '＋3x', '＋1']);
        if (m === 5) return one(320, 222, 42, '(3x^{2}＋5x＋5)−(x^{2}＋2x＋4)', C.ink, on(q, 0.28, 0.36)) + one(320, 282, 41, '＝3x^{2}＋5x＋5−x^{2}＋2x＋4 ✗', NO, on(q, 0.68, 0.78)) + one(320, 342, 46, '變成 2x^{2}＋7x＋9', NO, on(q, 0.86, 0.95));
        if (m === 6) return one(320, 274, 46, '(x＋2)(2x＋3)', C.ink, on(q, 0.05, 0.13)) + row(320, 338, 50, [['＝', C.ink, on(q, 0.86, 0.93)], ['2x^{2}', P, on(q, 0.22, 0.29)], ['＋3x', B2, on(q, 0.39, 0.46)], ['＋4x', B2, on(q, 0.57, 0.64)], ['＋6', O, on(q, 0.77, 0.84)]]);
        if (m === 7) return row(320, 274, 46, [['2x^{2}', P], ['＋3x＋4x', B2], ['＋6', O]], on(q, 0.05, 0.09)) + row(320, 338, 50, [['＝2x^{2}', P, on(q, 0.78, 0.86)], ['＋7x', B2, on(q, 0.78, 0.86)], ['＋6', O, on(q, 0.78, 0.86)]]);
        // 直式：一欄一種
        const minus = (y, k) => one(46, y, 42, '−)', C.ink, k) + h.line(24, y + 26, 356, y + 26, { w: 4, op: k });
        if (m === 8) return cols(268, ['2x^{2}', '＋7x', '＋6'], '全部', C.ink, on(q, 0.08, 0.15)) + cols(320, ['2x^{2}', '＋4x', ''], '放 2x 用掉', NO, on(q, 0.76, 0.83)) + minus(320, on(q, 0.76, 0.83)) + cols(374, ['', '3x', '＋6'], '剩下', C.ink, on(q, 0.88, 0.95));
        if (m === 9) { const u = E(q, 0.05, 0.14); return cols(h.lerp(374, 268, u), ['', '3x', '＋6'], '剩下', C.ink) + cols(320, ['', '3x', '＋6'], '放 3 用掉', NO, on(q, 0.58, 0.65)) + minus(320, on(q, 0.58, 0.65)) + cols(374, ['', '', '0'], '剛好用完', C.ink, on(q, 0.68, 0.76)); }
        return one(320, 282, 41, '2x^{2}＋7x＋8＝(x＋2)(2x＋3)＋2', C.ink, on(q, 0.46, 0.58)) + row(320, 350, 48, [['商 2x＋3', C.ink, on(q, 0.68, 0.78)], ['　餘式 2', O, on(q, 0.82, 0.92)]]);
      };
      return h.band(0, C.okL) + pic(n, t) + (n > 1 && out ? h.g(out, (n < 9 ? lab(n - 1, 1) : '') + say(n - 1, 1)) : '') + lab(n, t) + say(n, t);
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
