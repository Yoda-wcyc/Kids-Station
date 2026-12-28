/* anim/DP.js — 🎬 DP 拋物線平移（九下 1-2）：y＝(x−3)² 頂點在右邊 (3, 0)，不是左邊；再往上 2；換一條 y＝−2(x＋1)²＋5 找頂點和最大值。不做配方。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const HH = 3, KK = 2, B = { a: -2, h: -1, k: 5 }, XS = [1, 2, 3, 4, 5];   // y＝(x−3)²＋2；第二條 y＝−2(x＋1)²＋5；列表的 x
  const S = {
    id: 'DP', title: '拋物線平移：頂點搬到哪', icon: '🏀', H: 400, look: 2,
    key: { h: HH, k: KK, b: B, xs: XS, p1: { ox: 160, oy: 362, u: 34 }, p2: { ox: 166, oy: 262, u: 32 } },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: 'y＝x^{2} 的頂點在 (0, 0)。那 y＝(x−3)^{2} 的頂點會在左邊還是右邊？', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '看到減 3 就往左移，錯了！代 x＝−3，(−3−3)^{2}＝(−6)^{2}＝36，不是 0，頂點不在那裡。', v: { p: 2 }, ms: 3800, lin: ['p'] },
      { t: '平方最小是 0，所以頂點在括號變成 0 的地方。x−3＝0，x 是 3，頂點是右邊的 (3, 0)。', v: { p: 3 }, ms: 3800, lin: ['p'] },
      { t: '每個點都一樣：y 要是 4，本來 x＝2，現在要 x＝5。x 都要多 3，所以整條往右 3。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: '後面再加 2：y＝(x−3)^{2}＋2。每個 y 都多 2，整條往上 2，頂點變成 (3, 2)。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '列表檢查：x 是 1 到 5，y 是 6、3、2、3、6。左右對稱，對稱軸是 x＝3，最小值是 2。', v: { p: 6 }, ms: 5000, lin: ['p'] },
      { t: '把原來的 y＝x^{2} 搬過來，剛好疊在一起。前面的 a 都是 1，只是搬家，胖瘦不變。', v: { p: 7 }, ms: 3200, lin: ['p'] },
      { t: '換一條 y＝−2(x＋1)^{2}＋5。括號要變成 0，x 是 −1，所以頂點是 (−1, 5)，不是 (1, 5)。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '−2 是負的，開口向下，頂點就是最高的地方。x＝−1 的時候，y 有最大值 5。', v: { p: 9 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - on(now, 0, 0.05);   // 第 N 步演到 now（0～1）；上一步的字先退場
      // 彈出來的一行字，(x, y)＝正中央；s＝字串，或 [[字, 顏色, 後面空多少], …] 一個字一個顏色；次方另外放大，手機才看得清楚
      const bits = (s, z, c) => (Array.isArray(s) ? s : [[s, c]]).flatMap(([t, k, gap]) => t.split(/(\^\{\d\})/).filter(x => x).map((x, i, a) => { const up = x[0] === '^', S = up ? Math.max(30, z * 0.62) : z, r = up ? x[2] : x; return { r, k, S, dy: up ? z * 0.42 : 0, w: h.mathW(r, S) + 2 + (i === a.length - 1 ? (gap || 0) * z : 0) }; }));
      const wide = (s, z) => bits(s, z).reduce((m, q) => m + q.w, 0), put = (x, y, s, z, c) => { let p = x - wide(s, z) / 2; return bits(s, z, c).map(q => { const g = h.math(p + 1, y + z * 0.36 - q.dy, q.r, { size: q.S, fill: q.k, anchor: 'start' }); p += q.w; return g; }).join(''); };
      const pop = (x, y, k, s, z, c) => k >= 1 ? put(x, y, s, z, c) : h.pop(x, y, k, put(0, 0, s, z, c));
      const K = S.key, L = h.lerp, sq = x => x * x, Y = C.pri, R = C.pur, B1 = C.blue, G1 = C.ok, ink = C.ink;   // y＝x²＝橘（跟 DO 一樣）、搬過去的＝紫、a＝−2 那條＝藍、怎麼搬＝綠
      const cam = N < 8 ? 0 : N === 8 ? E(now, 0.01, 0.09) : 1, c1 = K.p1, c2 = K.p2, edge = L(412, 362, cam), X = (edge + 640) / 2, say = (y, k, s, z, c) => pop(X, y, k, s, z, c);   // 第 8 步鏡頭換到第二條
      const P = h.plane(L(c1.ox, c2.ox, cam), L(c1.oy, c2.oy, cam), L(c1.u, c2.u, cam), [-4, L(6, 4, cam)], [L(0, -3, cam), L(8, 6, cam)]);
      const par = (a, b, c, o) => P.fn(x => sq(x - a) + b, Object.assign({ c, w: 7 }, o)), dot = (x, y, c, o = {}) => { const p = P.at(x, y); return h.circ(p[0], p[1], o.r || 9, { fill: o.open ? C.paper : c, c: o.open ? c : ink, w: 4, op: o.op }); };
      const move = (a, b, c = G1) => h.dist(P.at(...a), P.at(...b)) > 22 ? h.arrow(P.at(...a), P.at(...b), { c, w: 7, s: 18 }) : '', big = (x, y, c, k) => h.pop(...P.at(x, y), k, h.circ(0, 0, 12, { fill: c, c: ink, w: 4 }));
      const E1 = 'y＝(x−3)^{2}', E2 = 'y＝−2(x＋1)^{2}＋5';

      const stage = (n, t) => {
        let g = '';
        if (n === 1) {
          const q = x => { const p = P.at(x, 0); return h.pop(p[0], p[1], on(t, 0.66, 0.76), h.circ(0, 0, 10, { fill: C.paper, c: R, w: 5 })) + pop(p[0], p[1] - 40, on(t, 0.7, 0.8), '？', 48, R); };
          g += par(0, 0, Y, { from: -2.83, to: 2.83, k: E(t, 0.04, 0.36) }) + big(0, 0, Y, on(t, 0.36, 0.44)) + q(-HH) + q(HH);
          g += say(70, on(t, 0.02, 0.1), 'y＝x^{2}', 50, Y) + say(128, on(t, 0.36, 0.46), '頂點 (0, 0)', 40, Y) + say(236, on(t, 0.54, 0.64), E1, 44, R) + say(310, on(t, 0.7, 0.8), '左？右？', 48, R);
        }
        if (n === 2) {
          const a = -HH * E(t, 0.05, 0.3);
          g += h.g(0.6, par(0, 0, Y)) + dot(0, 0, Y) + par(a, 0, C.no, { from: Math.max(-4, a - 1.8), to: a + 1.8, dash: '12 10' }) + dot(a, 0, C.no, { r: 12 });
          g += say(60, on(t, 0.04, 0.12), t < 0.84 ? '往左 3？' : '往左 3 ✗', 46, C.no) + say(142, on(t, 0.36, 0.44), '代 x＝−3', 42) + say(212, on(t, 0.48, 0.56), '(−3−3)^{2}', 44) + say(272, on(t, 0.62, 0.7), '＝(−6)^{2}＝36', 36) + say(344, on(t, 0.76, 0.84), '不是 0', 48, C.no);
        }
        if (n === 3) {   // 沿著 x 軸一格一格走，走到括號變 0
          const w = on(t, 0.12, 0.7) * 6, i = Math.min(6, Math.floor(w + 1e-9)), x = -HH + i + E(w - i, 0, 0.6), hit = i === 6, c = hit ? G1 : C.no;
          g += h.g(0.6, par(0, 0, Y)) + dot(0, 0, Y) + move([-HH, 0], [x, 0]) + (hit ? big(HH, 0, R, 0.7 + 0.3 * on(t, 0.7, 0.78)) : dot(x, 0, G1, { r: 12 }));
          g += say(56, on(t, 0.05, 0.12), E1, 42, R) + say(136, on(t, 0.06, 0.12), 'x＝' + h.n(i - HH), 48) + say(210, on(t, 0.06, 0.12), 'x−3＝' + h.n(i - 2 * HH), 48, c) + say(296, on(t, 0.76, 0.84), '頂點', 46, R) + say(350, on(t, 0.8, 0.9), '(3, 0)', 50, R);
        }
        if (n === 4) {   // 先看 y＝4 的那一個點，再看別的點，整條跟著搬
          const a = E(t, 0.1, 0.3), b = E(t, 0.46, 0.58), c = E(t, 0.62, 0.82), pr = (x, y, k) => (k > 0 ? move([x, y], [x + HH * k, y]) + dot(x + HH * k, y, R) : '') + dot(x, y, Y);
          g += h.g(0.6, par(0, 0, Y)) + (c > 0 ? par(HH * c, 0, R) : '') + pr(2, 4, a) + (t > 0.4 ? pr(0, 0, b) + pr(-1, 1, b) : dot(0, 0, Y));
          g += say(56, on(t, 0.05, 0.12), 'y 要是 4', 44) + say(130, on(t, 0.05, 0.13), [['本來', ink, 0.2], ['x＝2', Y]], 40) + say(190, on(t, 0.3, 0.38), [['現在', ink, 0.2], ['x＝5', R]], 40) + say(274, on(t, 0.44, 0.54), '都要多 3', 44, G1) + say(346, on(t, 0.82, 0.92), '往右 3', 54, G1);
        }
        if (n === 5) {
          const y = KK * E(t, 0.24, 0.54), up = y > 0 && t <= 0.55, z = 33, w1 = wide(E1, z), w2 = wide('＋2', z);
          g += h.g(0.6, par(0, 0, Y)) + (y > 0 ? h.g(0.6, par(HH, 0, R, { dash: '9 9', w: 4 })) : '') + par(HH, y, up ? C.mute : R, up ? { w: 6, dash: '12 10' } : {}) + XS.map(x => move([x, sq(x - HH)], [x, sq(x - HH) + y]) + dot(x, sq(x - HH) + y, R)).join('');
          g += h.g(on(t, 0.05, 0.09), pop(X - w2 / 2, 80, 1, E1, z, R)) + pop(X + w1 / 2, 80, on(t, 0.55, 0.62), '＋2', z, G1) + say(170, on(t, 0.12, 0.2), '往上 2', 54, G1) + say(270, on(t, 0.68, 0.76), '頂點', 46, R) + say(326, on(t, 0.72, 0.82), '(3, 2)', 50, R);
        }
        if (n === 6) {   // 一組一組對，再把左半邊摺到右半邊
          const f = E(t, 0.66, 0.84), W = 1 - 2 * f, flap = Array.from({ length: 41 }, (_, i) => P.at(HH - W * i * 2.449 / 40, sq(i * 2.449 / 40) + KK)), d = 'M' + flap.map(p => p.map(q => q.toFixed(1)).join(' ')).join('L');
          g += h.seg(P.at(HH, 0), P.at(HH, 8), { c: G1, w: 5, dash: '10 9', op: on(t, 0.58, 0.64) }) + par(HH, KK, R) + (f > 0 ? h.path(d + 'L' + P.at(HH, sq(2.449) + KK).join(' ') + 'Z', { fill: C.okL, op: 0.7 }) + h.path(d, { c: G1, w: 9 }) : '');
          g += XS.map((x, i) => { const a = 0.05 + i * 0.1, k = on(t, a, a + 0.06), y = sq(x - HH) + KK; return (t > a && t < a + 0.1 ? P.dot(x, y, '', { guide: 1, c: R }) : '') + big(x, y, R, k) + pop(X, 38 + i * 48, k, `(${x}, ${y})`, 40, x === HH ? R : ink); }).join('');
          g += say(292, on(t, 0.62, 0.7), '對稱軸 x＝3', 38, G1) + say(352, on(t, 0.86, 0.96), '最小值 2', 46, R);
        }
        if (n === 7) {   // 橘色的搬過來，疊在紫色上面
          const k = E(t, 0.1, 0.6);
          g += h.g(0.6, par(0, 0, Y, { w: 4, dash: '9 9' })) + par(HH, KK, R, { w: 15 }) + par(HH * k, KK * k, Y, { w: 6 }) + move([0, 0], [HH * k, KK * k]) + dot(HH * k, KK * k, Y);
          g += say(64, on(t, 0.03, 0.11), 'y＝x^{2}', 48, Y) + h.g(on(t, 0.05, 0.1), say(134, 1, E1 + '＋2', 33, R)) + say(226, on(t, 0.62, 0.72), 'a 都是 1', 46) + say(316, on(t, 0.78, 0.9), '胖瘦不變', 50, G1);
        }
        if (n > 7) {
          // 式子跟著曲線走：搬動時是灰虛線，停下來才變藍實線、才換成新的式子
          const e = n > 8 ? 9 : t, mx = B.h * E(e, 0.24, 0.36), my = B.k * E(e, 0.56, 0.68), f = x => B.a * sq(x - mx) + my, go = e > 0.24 && e < 0.36 || e > 0.56 && e < 0.68, k = e < 0.36 ? on(e, 0.07, 0.12) : e < 0.68 ? on(e, 0.36, 0.42) : on(e, 0.68, 0.74);
          g += P.fn(f, go ? { c: C.mute, w: 6, dash: '12 10' } : { c: B1, w: 7, k: E(e, 0.01, 0.13) }) + say(50, k, e < 0.36 ? 'y＝−2x^{2}' : e < 0.68 ? 'y＝−2(x＋1)^{2}' : E2, 32, B1);
          if (n === 8) g += (t > 0.16 ? dot(mx, my, go ? C.mute : B1, { r: 12 }) : '') + say(126, on(t, 0.4, 0.47), 'x＋1＝0', 46) + say(186, on(t, 0.47, 0.54), 'x＝−1', 46) + say(262, on(t, 0.72, 0.79), '頂點 (−1, 5)', 42, B1) + (t > 0.84 ? h.pop(...P.at(1, 5), on(t, 0.84, 0.9), h.circ(0, 0, 10, { fill: C.paper, c: C.no, w: 5 })) : '') + say(338, on(t, 0.86, 0.95), '(1, 5) ✗', 46, C.no);
          if (n === 9) {   // 從右邊爬上去、翻過頂點、再回到最高的地方
            const x = t < 0.5 ? L(1, B.h, E(t, 0.06, 0.46)) : B.h - 1.4 * Math.sin(Math.PI * E(t, 0.5, 0.8)), y = f(x);
            g += P.seg(-4, y, 4, y, { c: G1, w: 5, dash: '10 9' }) + dot(x, y, G1, { r: 12 });
            g += say(130, on(t, 0.05, 0.13), '開口向下', 46, B1) + say(218, on(t, 0.42, 0.5), 'x＝−1 最高', 42) + say(312, on(t, 0.82, 0.92), '最大值 5', 56, G1);
          }
        }
        return g;
      };

      let s = h.band(0, C.blueL) + h.rect(-900, -20, edge + 900, 440, { fill: C.paper, c: ink, w: 4 });
      const ax = P.at(L(6, 4, cam), 0), ay = P.at(0, L(8, 6, cam));
      s += P.draw({ lab: 0, size: 32, name: 0 }) + h.text(ax[0] + 34, ax[1] + 10, 'x', { size: 34 }) + h.text(ay[0] + 24, ay[1] - 26 + 22 * cam, 'y', { size: 34 }) + (cam > 0 ? '' : h.text(140, 394, 'O', { size: 32 }) + [[-2, 0], [2, 0], [4, 0], [6, 0], [0, 2], [0, 4], [0, 6], [0, 8]].map(([x, y]) => { const p = P.at(x, y); return h.text(x ? p[0] : p[0] - 8, p[1] + (x ? 34 : 12), h.n(x || y), { size: 32, anchor: x ? 'middle' : 'end', halo: 1 }); }).join('')) + (cam < 1 ? '' : [-4, 4].map(x => h.text(P.at(x, 0)[0], ax[1] + 34, h.n(x), { size: 32 })).join('') + h.text(P.at(0, 4)[0] + 20, P.at(0, 4)[1] + 12, '4', { size: 32 }));   // 第二條的刻度少寫幾個，才不會壓到線
      return s + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: 'y＝2(x−4)^{2}−1 的頂點在哪裡？', calc: { f: 'vertex', a: 2, h: 4, k: -1 }, opts: ['(−4, −1)', '(4, 1)', '(4, −1)'], ans: 2,
        why: '括號要是 0，x 是 4；這時候 y＝−1，頂點是 (4, −1)。(−4, −1) 是照抄括號裡的負號，x＝−4 時括號是 −8；(4, 1) 是把後面的減 1 看成加 1。' },
      { q: 'y＝x^{2} 往左移 2、往下移 3，會變成哪一條？', calc: { f: 'shift', dx: -2, dy: -3 }, opts: ['y＝(x＋2)^{2}−3', 'y＝(x−2)^{2}−3', 'y＝(x＋2)^{2}＋3'], ans: 0,
        why: '頂點搬到 (−2, −3)。x＝−2 時括號要是 0，所以是 y＝(x＋2)^{2}−3。y＝(x−2)^{2}−3 的頂點在右邊，左右弄反；y＝(x＋2)^{2}＋3 是往上 3，上下弄反。' },
      { q: 'y＝−(x−2)^{2}＋7 的最大值是多少？', calc: { f: 'max', a: -1, h: 2, k: 7 }, fields: [{ lab: '最大值＝', t: 'num', neg: 1 }], ans: [7],
        why: '開口向下，頂點 (2, 7) 最高，所以最大值是 7。寫 2 是把 x 當成最大值了：2 是「什麼時候」最大，7 才是「最大是多少」。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DP = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
