/* anim/DO.js — 🎬 DO 二次函數 y＝ax²（九下 1-1）：描點、不能用直線連、a 的大小決定胖瘦、正負決定向上向下。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const XS = [-2, -1, 0, 1, 2], X5 = 2, AS = [2, 1, 0.5], YM = 8;   // 描的點；第 5 步比哪個 x；三條的 a；第 6 步都畫到 y＝8
  const S = {
    id: 'DO', title: '二次函數：a 決定開口', icon: '⛲', H: 400, look: 2,
    key: { xs: XS, x5: X5, as: AS, ym: YM, neg: -3, up: { ox: 166, oy: 362, u: 34 }, mid: { ox: 166, oy: 206, u: 32 } },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '正方形的邊長是 x，面積就是 y＝x^{2}。y 由 x 的平方決定，這種關係叫二次函數。', v: { p: 1 }, ms: 3600, lin: ['p'] },
      { t: '邊長不能是負的，但 y＝x^{2} 的 x 可以。x 是 −2、−1、0、1、2，y 是 4、1、0、1、4，一個一個點上去。', v: { p: 2 }, ms: 5000, lin: ['p'] },
      { t: '用直線連就錯了！放大看 x＝[[1/2]]：直線在 [[1/2]] 的高度，可是 ([[1/2]])^{2}＝[[1/4]]，點在線的下面。', v: { p: 3 }, ms: 3600, lin: ['p'] },
      { t: '點越描越密，看起來是一條曲線，叫拋物線。x 和 −x 的平方一樣，所以左右對稱；平方最小是 0，最低點是 (0, 0)。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '前面多乘一個數 a 呢？一樣是 x＝2：x^{2} 是 4，2x^{2} 是 8，[[1/2]]x^{2} 是 2。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '都畫到 8 那麼高。2x^{2} 長得快，所以比較瘦；[[1/2]]x^{2} 長得慢，所以開口比較大。', v: { p: 6 }, ms: 3800, lin: ['p'] },
      { t: '換成負的 y＝−x^{2}，每個點都翻到下面。開口變成向下，(0, 0) 變成最高點。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '別說 −3 比 1 小，−3x^{2} 開口就比較大！把它翻上來比，3 比 1 大，長得更快，所以比較瘦。', v: { p: 8 }, ms: 3800, lin: ['p'] },
      { t: '正負決定開口向上還是向下。不管正負號，數字越大越瘦，數字越小越胖。', v: { p: 9 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = 1 - on(now, 0, 0.05);   // 第 N 步演到 now（0～1）；上一步的字先退場
      // 彈出來的一行字，(x, y)＝正中央；s＝字串，或 [[字, 顏色, 後面空多少], …] 一個字一個顏色；次方另外放大，手機才看得清楚
      const bits = (s, z, c) => (Array.isArray(s) ? s : [[s, c]]).flatMap(([t, k, gap]) => t.split(/(\^\{\d\})/).filter(x => x).map((x, i, a) => { const up = x[0] === '^', S = up ? Math.max(30, z * 0.62) : z, r = up ? x[2] : x; return { r, k, S, dy: up ? z * 0.42 : 0, w: h.mathW(r, S) + 2 + (i === a.length - 1 ? (gap || 0) * z : 0) }; }));
      const wide = (s, z) => bits(s, z).reduce((m, q) => m + q.w, 0), put = (x, y, s, z, c) => { let p = x - wide(s, z) / 2; return bits(s, z, c).map(q => { const g = h.math(p + 1, y + z * 0.36 - q.dy, q.r, { size: q.S, fill: q.k, anchor: 'start' }); p += q.w; return g; }).join(''); };
      const pop = (x, y, k, s, z, c) => k >= 1 ? put(x, y, s, z, c) : h.pop(x, y, k, put(0, 0, s, z, c));
      const X = 501, K = S.key, L = h.lerp, H2 = '[[1/2]]', sq = x => x * x, B1 = C.blue, Y = C.pri, G1 = C.ok, R = C.pur, ink = C.ink;   // x²＝橘、2x² 和 3x²（瘦）＝藍、½x²（胖）＝綠、翻下去的＝紫
      const say = (y, k, s, z, c) => pop(X, y, k, s, z, c), cam = N < 7 ? 0 : N === 7 ? E(now, 0.02, 0.16) : 1, U0 = K.up, U1 = K.mid;   // 第 7 步鏡頭往下移，看得到負的
      const P = h.plane(U0.ox, L(U0.oy, U1.oy, cam), L(U0.u, U1.u, cam), [-4, 4], [L(0, -5, cam), L(9, 5, cam)]);
      const cur = (a, lim, c, o) => lim > 0.01 ? P.fn(x => a * x * x, Object.assign({ from: -lim, to: lim, c, w: 7 }, o)) : '', dot = (x, y, c, o = {}) => { const p = P.at(x, y); return h.circ(p[0], p[1], o.r || 9, { fill: o.open ? C.paper : c, c: o.open ? c : ink, w: 4, op: o.op }); };

      const stage = (n, t) => {
        let g = '';
        if (n === 1) {   // 正方形一次長 1 格，圖上的點跟著走
          const x = 1 + E(t, 0.22, 0.4) + E(t, 0.58, 0.76), u = 56, w = x * u, x0 = X - 84, y0 = 266, i = t < 0.22 ? 1 : t >= 0.4 && t < 0.58 ? 2 : t >= 0.76 ? 3 : 0, a = [0, 0, 0.4, 0.76][i], kk = i > 1 ? on(t, a, a + 0.07) : on(t, 0.04, 0.12);
          g += P.dot(x, sq(x), '', { guide: 1 }) + dot(x, sq(x), Y) + h.rect(x0, y0 - w, w, w, { fill: C.priL, c: Y, w: 6 }) + [1, 2].map(j => j < x - 0.01 ? h.line(x0 + j * u, y0 - w, x0 + j * u, y0, { c: Y, w: 3 }) + h.line(x0, y0 - j * u, x0 + w, y0 - j * u, { c: Y, w: 3 }) : '').join('');
          g += say(44, on(t, 0.02, 0.1), 'y＝x^{2}', 50, Y) + (i ? say(304, kk, '邊長 x＝' + i, 40) + say(358, kk, '面積 y＝' + i * i, 42, Y) : '');
        }
        if (n === 2 || n === 3) XS.forEach((x, i) => {   // 清單彈出一組，點就飛到圖上
          const a = 0.05 + i * 0.185, y = 112 + i * 63, k = n > 2 ? 1 : E(t, a + 0.05, a + 0.14), m = h.mix([396, y], P.at(x, sq(x)), k);
          if (n === 2) g += pop(X + 12, y, on(t, a, a + 0.05), `(${h.n(x)}, ${sq(x)})`, 44) + (k >= 1 && t < a + 0.2 && t < 0.98 ? P.dot(x, sq(x), '', { guide: 1 }) : '');
          g += h.circ(m[0], m[1], 9, { fill: Y, c: ink, w: 4, op: k > 0 ? 1 : 0 });
        });
        if (n === 2) g += say(44, 1, 'y＝x^{2}', 50, Y);
        if (n === 3) {   // 右邊把 0～1 這一格放大
          const Z = h.plane(400, 306, 200, [0, 1], [0, 1]), a = P.at(0, 1), b = P.at(1, 0), k = E(t, 0.16, 0.32), y = L(0.5, 0.25, E(t, 0.54, 0.72)), c1 = h.mix(a, [400, 106], k), w = L(b[0] - a[0], 200, k), e = on(t, 0.32, 0.38), zd = (x0, y0, c, o = {}) => { const p = Z.at(x0, y0); return h.circ(p[0], p[1], 10, { fill: o.open ? C.paper : c, c: o.open ? c : ink, w: 4, op: o.op }); };
          g = XS.slice(1).map((x, i) => P.seg(XS[i], sq(XS[i]), x, sq(x), { c: C.no, w: 6, dash: '10 9', op: on(t, 0.03 + i * 0.03, 0.06 + i * 0.03) })).join('') + g;
          g += h.g(on(t, 0.13, 0.16), h.rect(a[0], a[1], b[0] - a[0], b[1] - a[1], { c: ink, w: 4 }) + h.line(b[0], a[1], c1[0], c1[1], { w: 3, dash: '6 7' }) + h.line(b[0], b[1], c1[0], c1[1] + w, { w: 3, dash: '6 7' }) + h.rect(c1[0], c1[1], w, w, { fill: C.paper, c: ink, w: 5 }));
          g += h.g(e, Z.seg(0, 0, 1, 1, { c: C.no, w: 6, dash: '12 10' }) + Z.seg(0.5, 0, 0.5, 0.5, { c: C.mute, w: 4, dash: '8 8' }) + zd(0, 0, Y) + zd(1, 1, Y) + h.math(400, 340, '0', { size: 34 }) + h.math(600, 340, '1', { size: 34 }) + h.math(500, 358, H2, { size: 32 }) + zd(0.5, 0.5, C.no, { open: 1 }));
          g += pop(450, 178, on(t, 0.42, 0.5), H2, 32, C.no) + zd(0.5, y, Y, { op: on(t, 0.53, 0.55) }) + pop(550, 262, on(t, 0.72, 0.8), '[[1/4]]', 32, Y) + (t < 0.82 ? say(52, on(t, 0.05, 0.12), '用直線連？', 44, C.no) : say(52, on(t, 0.82, 0.92), '點在線下面', 44, Y));
        }
        if (n === 4) {   // 點越描越密 → 曲線 → 一對一對左右一樣高 → 最低點
          const x = L(0.5, 1.75, E(t, 0.6, 0.76)), k = on(t, 0.56, 0.6), D = Array.from({ length: 25 }, (_, i) => -3 + i / 4);
          g += cur(1, 3 * E(t, 0.3, 0.48), Y) + D.map((q, i) => XS.includes(q) ? dot(q, sq(q), Y) : h.pop(...P.at(q, sq(q)), on(t, 0.03 + i * 0.01, 0.06 + i * 0.01), h.circ(0, 0, 6, { fill: Y, c: ink, w: 3 }))).join('');
          g += h.g(k, P.seg(-x, sq(x), x, sq(x), { c: R, w: 6, dash: '10 9' }) + dot(-x, sq(x), R) + dot(x, sq(x), R)) + (t > 0.82 ? h.pop(...P.at(0, 0), on(t, 0.82, 0.9), h.circ(0, 0, 12, { fill: G1, c: ink, w: 4 })) : '');
          g += say(90, on(t, 0.44, 0.54), '拋物線', 58, Y) + say(200, on(t, 0.6, 0.7), '左右對稱', 48, R) + say(296, on(t, 0.82, 0.9), '最低點', 46, G1) + say(350, on(t, 0.86, 0.94), '(0, 0)', 46, G1);
        }
        if (n === 5) {   // 同一個 x＝2，三個高度
          const a = E(t, 0.3, 0.46), b = E(t, 0.62, 0.78), ends = (y, kk, s, c) => pop(P.at(X5, y)[0] + 30, P.at(X5, y)[1], kk, s, 38, c);
          g += h.g(0.55, cur(1, 3, Y)) + P.seg(X5, 0, X5, 9, { c: C.mute, w: 4, dash: '8 8' }) + (a > 0.05 ? h.arrow(P.at(X5, 4), P.at(X5, 4 + 4 * a - 0.3), { c: B1, w: 7, s: 18 }) : '') + (b > 0.05 ? h.arrow(P.at(X5, 4), P.at(X5, 4 - 2 * b + 0.3), { c: G1, w: 7, s: 18 }) : '');
          g += (a > 0 ? dot(X5, 4 + 4 * a, B1, { r: 11 }) : '') + (b > 0 ? dot(X5, 4 - 2 * b, G1, { r: 11 }) : '') + dot(X5, 4, Y, { r: 11 }) + ends(4, on(t, 0.12, 0.2), '4', Y) + ends(8, on(t, 0.46, 0.54), '8', B1) + ends(2, on(t, 0.78, 0.86), '2', G1);
          g += say(50, on(t, 0.02, 0.1), 'x＝2 的時候', 40) + say(130, on(t, 0.12, 0.2), 'x^{2}＝4', 50, Y) + say(215, on(t, 0.46, 0.54), '2x^{2}＝8', 50, B1) + say(318, on(t, 0.78, 0.86), H2 + 'x^{2}＝2', 44, G1);
        }
        if (n === 6) {   // 三條用一樣的速度往兩邊走，瘦的先到 8
          const x = L(0.6, 4, on(t, 0.03, 0.7)), col = [B1, Y, G1];
          g += [[-4, -0.9], [0, 4]].map(([a, b]) => P.seg(a, YM, b, YM, { c: C.mute, w: 4, dash: '9 8' })).join('') + AS.map((a, i) => { const l = Math.min(x, Math.sqrt(YM / a)); return cur(a, l, col[i]) + (l > 0 ? dot(-l, a * l * l, col[i]) + dot(l, a * l * l, col[i]) : ''); }).join('');
          g += say(54, on(t, 0.03, 0.1), '都畫到 8', 44) + say(146, on(t, 0.42, 0.52), '2x^{2}：瘦', 50, B1) + say(226, on(t, 0.58, 0.66), 'x^{2}：中間', 50, Y) + say(322, on(t, 0.74, 0.84), H2 + 'x^{2}：開口大', 38, G1);
        }
        if (n === 7) {
          const f = 1 - 2 * E(t, 0.3, 0.6), r5 = Math.sqrt(5);
          g += cur(1, r5, Y, { op: L(1, 0.6, on(t, 0.3, 0.4)) }) + XS.map(x => x && t > 0.3 ? P.seg(x, sq(x), x, f * sq(x), { c: C.mute, w: 4, dash: '7 7' }) : '').join('') + (t > 0.3 ? cur(f, r5, R) : '') + XS.map(x => dot(x, f * sq(x), t > 0.3 ? R : Y)).join('') + (t > 0.84 ? h.pop(...P.at(0, 0), on(t, 0.84, 0.92), h.circ(0, 0, 13, { fill: R, c: ink, w: 4 })) : '');
          g += say(60, on(t, 0.04, 0.12), 'y＝x^{2}', 48, Y) + say(114, on(t, 0.1, 0.18), '開口向上', 40, Y) + say(200, on(t, 0.56, 0.64), 'y＝−x^{2}', 48, R) + say(254, on(t, 0.64, 0.72), '開口向下', 40, R) + say(336, on(t, 0.84, 0.92), '最高點 (0, 0)', 40, R);
        }
        if (n === 8) {
          const f = L(-3, 3, E(t, 0.4, 0.64)), l = Math.sqrt(5 / 3);
          g += cur(1, Math.sqrt(5), Y) + cur(-3, l * E(t, 0.03, 0.14), B1) + (t > 0.4 ? cur(f, l, B1, { dash: '12 10' }) : '');
          g += say(54, on(t, 0.03, 0.1), 'y＝x^{2}', 46, Y) + say(116, on(t, 0.08, 0.16), 'y＝−3x^{2}', 46, B1) + say(188, on(t, 0.2, 0.3), '開口比較大 ✗', 40, C.no) + say(272, on(t, 0.66, 0.74), [['3', B1, 0.15], ['比', ink, 0.15], ['1', Y, 0.15], ['大', ink]], 44) + say(340, on(t, 0.8, 0.9), '比較瘦 ✓', 52, B1);
        }
        if (n === 9) {   // 正的兩條往上、負的兩條往下；藍瘦、綠胖
          const one = (sg, a, k0) => { const k = L(k0, 1, E(t, a, a + 0.16)); return cur(sg / 2, Math.sqrt(10) * k, G1) + cur(sg * 3, Math.sqrt(5 / 3) * k, B1); };
          g += one(1, 0, 0.35) + one(-1, 0.26, 0);
          g += say(48, on(t, 0.05, 0.13), '正的 ↑ 向上', 42) + say(106, on(t, 0.28, 0.36), '負的 ↓ 向下', 42) + say(178, on(t, 0.48, 0.55), [['3x^{2}', B1], ['、', ink], ['−3x^{2}', B1]], 38) + say(228, on(t, 0.56, 0.64), '數字大：瘦', 42, B1) + say(302, on(t, 0.72, 0.79), [[H2 + 'x^{2}', G1], ['、', ink], ['−' + H2 + 'x^{2}', G1]], 33) + say(366, on(t, 0.8, 0.9), '數字小：胖', 42, G1);
        }
        return g;
      };

      let s = h.band(0, C.blueL) + h.rect(-900, -20, 1262, 440, { fill: C.paper, c: ink, w: 4 });
      const b = P.at(4, 0), top = P.at(0, L(9, 5, cam));
      s += P.draw({ lab: 0, size: 32, name: 0 }) + h.text(b[0] + 34, b[1] + 10, 'x', { size: 34 }) + h.text(top[0] + 24, top[1] - 18, 'y', { size: 34 }) + (N < 7 ? h.text(146, 394, 'O', { size: 32 }) + [[-2, 0], [2, 0], [4, 0], [0, 2], [0, 4], [0, 6], [0, 8]].map(([x, y]) => { const p = P.at(x, y); return h.text(x ? p[0] : p[0] - 8, p[1] + (x ? 34 : 12), h.n(x || y), { size: 32, anchor: x ? 'middle' : 'end', halo: 1 }); }).join('') : cam < 1 ? '' : [-4, 4].map(x => h.text(P.at(x, 0)[0], b[1] + 34, h.n(x), { size: 32 })).join('') + h.text(148, P.at(0, 4)[1] + 12, '4', { size: 32 }));
      return s + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: '哪一條拋物線的開口最大，也就是最胖？', calc: { f: 'fat', as: [1, -3, 2, -1 / 3] }, opts: ['y＝x^{2}', 'y＝−3x^{2}', 'y＝2x^{2}', 'y＝−[[1/3]]x^{2}'], ans: 3,
        why: '不管正負號，數字越小越胖：[[1/3]] 最小，所以是 y＝−[[1/3]]x^{2}。選 y＝x^{2} 是漏看了負的那條；選 y＝−3x^{2} 是連負號一起比大小；選 y＝2x^{2} 是以為數字越大開口越大。' },
      { q: 'y＝ax^{2} 的圖形通過 (3, 18)，a 是多少？', calc: { f: 'find-a', x: 3, y: 18 }, fields: [{ lab: 'a＝', t: 'num', neg: 1 }], ans: [2],
        why: '把 x＝3、y＝18 代進去：18＝a×3^{2}＝9a，所以 a＝2。寫 6 是用 18÷3，忘了 x 要先平方。' },
      { q: 'y＝−2x^{2}，x＝−3 的時候，y 是多少？', calc: { f: 'value', a: -2, x: -3 }, opts: ['18', '36', '−18'], ans: 2,
        why: '先平方：(−3)^{2}＝9，再乘 −2，得到 −18。18 是把前面的負號弄丟，或把 (−3)^{2} 算成 −9；36 是先乘再平方：(−2)×(−3)＝6，6^{2}＝36，順序錯了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DO = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
