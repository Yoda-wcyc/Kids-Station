/* anim/CG.js — 🎬 CG 兩點距離（八上 2-3）：水平、鉛垂的距離用減的；斜的先補成直角三角形，再用畢氏定理。A(1,1) B(5,4) 距離 5；P(−3,5) Q(3,−3) 距離 10；梯子 2.5、0.7 → 2.4 公尺。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：坐標平面跟 BF、BG 同一種：左右藍、上下紫、斜的橘；旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A = [1, 1], B = [5, 4], C0 = [B[0], A[1]];         // C0＝直角的那個點 C
  const P = [-3, 5], Q = [3, -3], R = [P[0], Q[1]];        // R＝直角的那個點
  const LAD = { len: 2.5, from: 1.5, foot: 0.7, high: 2.4 };   // 梯子：腳從 1.5 推到 0.7 公尺
  const S = {
    id: 'CG', title: '兩點距離：補成直角三角形', icon: '🗺️', H: 400, look: 2,
    key: { a: A, b: B, c: C0, p: P, q: Q, r: R, ab: 5, pq: 10, lad: LAD },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: 'A(1, 1) 和 C(5, 1) 在同一條水平線上，距離是 5−1＝4。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: 'C(5, 1) 和 B(5, 4) 在同一條鉛垂線上，也就是直的線，距離是 4−1＝3。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: 'A 到 B 是斜的，不能直接數格子。C 剛好是直角，連起來就是一個直角三角形。', v: { p: 3 }, ms: 2800, lin: ['p'] },
      { t: '有直角就能用畢氏定理：4^{2}＋3^{2}＝16＋9＝25，所以 AB＝5。', v: { p: 4 }, ms: 3200, lin: ['p'] },
      { t: '別算成 4＋3＝7！那是先往右、再往上走的路，直直走過去只有 5。', v: { p: 5 }, ms: 4400, lin: ['p'] },
      { t: '有負數也一樣。P(−3, 5) 和 Q(3, −3)，先從兩點畫鉛垂線和水平線，補出直角的點 R。', v: { p: 6 }, ms: 3200, lin: ['p'] },
      { t: '水平從 −3 走到 3，是 3−(−3)＝6，不是 0。鉛垂從 −3 走到 5，是 5−(−3)＝8。', v: { p: 7 }, ms: 3600, lin: ['p'] },
      { t: '再用畢氏定理：6^{2}＋8^{2}＝36＋64＝100，所以 PQ＝10。', v: { p: 8 }, ms: 3200, lin: ['p'] },
      { t: '記成公式：水平差^{2}＋鉛垂差^{2}，再開根號。誰減誰都可以，平方後一樣。', v: { p: 9 }, ms: 4400, lin: ['p'] },
      { t: '生活裡也用：梯子長 2.5 公尺，腳離牆 0.7 公尺。6.25−0.49＝5.76，靠到牆上 2.4 公尺高。', v: { p: 10 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, cut = [6, 10].includes(N), out = 1 - on(now, 0, cut ? 0.035 : 0.05);   // 第 N 步演到 now（0～1）；上一步的東西先退場，cut＝換一張圖：退完新的才進
      // 彈出來的字，(x, y)＝正中央；s 也可以是 [[字, 顏色], …]，一段一個顏色
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 * z : 0)), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      // 左右藍、上下紫、斜的橘（跟 BF、BG 一樣）；走錯的路紅
      const X = 519, HX = C.blue, VY = C.pur, SL = C.pri, sqs = (a, b) => [[a + '^{2}', HX], ['＋', C.ink], [b + '^{2}', VY]];
      const PA = h.plane(48, 338, 58, [0, 5], [0, 5]), PB = h.plane(176, 242, 36, [-4, 4], [-3, 5]);
      const nm = (s, q) => `${s}(${h.n(q[0])}, ${h.n(q[1])})`, co = (s, q, cx, cy) => [[s + '(', C.ink], [h.n(q[0]), cx || C.ink], [',', C.ink], [' ', C.ink], [h.n(q[1]), cy || C.ink], [')', C.ink]];
      const dot = (p, k) => h.pop(p[0], p[1], k == null ? 1 : k, h.circ(0, 0, 10, { fill: C.pri, c: C.ink, w: 4 })), run = (p, q, k, c, w) => k > 0 ? h.seg(p, h.mix(p, q, k), { c, w: w || 9 }) : '';
      const name = (x, y, k, s) => k > 0 ? h.g(1, `<g style="paint-order:stroke;stroke:${C.paper};stroke-width:6px;stroke-linejoin:round">${h.text(x, y + 12, s, { size: 32, halo: 1 })}</g>`) : '';
      const count = (p, q, n, k, dx, dy, c) => { let g = ''; for (let i = 1; i <= n; i++) { const m = h.mix(p, q, (i - 0.5) / n); g += pop(m[0] + dx, m[1] + dy, on(k * n, i - 0.6, i), String(i), 34, c); } return g; };

      const stage = (n, t) => {
        let g = '';
        if (n < 6) {
          const a = PA.at(...A), b = PA.at(...B), c = PA.at(...C0), k1 = n > 1 ? 1 : E(t, 0.28, 0.66), k2 = n > 2 ? 1 : n === 2 ? E(t, 0.2, 0.6) : 0, k3 = n > 3 ? 1 : n === 3 ? E(t, 0.12, 0.42) : 0;
          g += h.poly([a, c, b], { fill: C.priL, op: n > 3 ? 1 : n === 3 ? on(t, 0.6, 0.7) : 0 }) + PA.draw({ size: 32, name: 0 }) + h.text(383, 370, 'x', { size: 34 }) + h.text(76, 40, 'y', { size: 34 });
          g += run(a, c, k1, HX) + run(c, b, k2, VY) + run(a, b, k3, SL) + h.right(c, a, b, { s: 26, w: 5, op: n > 3 ? 1 : n === 3 ? on(t, 0.5, 0.56) : 0 });
          if (n === 1) g += count(a, c, 4, k1, 0, -28, HX);
          if (n === 2) g += count(c, b, 3, k2, 28, 0, VY);
          const s4 = n > 1 ? 1 : 0, s3 = n > 3 ? 1 : n === 3 ? on(t, 0.05, 0.12) : 0;
          g += pop((a[0] + c[0]) / 2, a[1] + 28, s4, '4', 42, HX) + pop(c[0] + 30, (b[1] + c[1]) / 2, s3, '3', 42, VY) + (n === 3 ? pop(200, 162, on(t, 0.76, 0.9), '？', 46, SL) : n > 3 ? pop(200, 162, n > 4 ? 1 : on(t, 0.72, 0.84), '5', 50, SL) : '');
          if (n === 5) { const w = on(t, 0.08, 0.5) * 7, far = w <= 4 ? h.mix(a, c, w / 4) : h.mix(c, b, (w - 4) / 3); g += h.seg(a, w <= 4 ? far : c, { c: C.no, w: 13 }) + (w > 4 ? h.seg(c, far, { c: C.no, w: 13 }) : '') + (w < 7 ? h.circ(far[0], far[1], 14, { fill: C.paper, c: C.no, w: 6 }) : ''); }
          const kc = n > 1 ? 1 : on(t, 0.12, 0.2), kb = n > 2 ? 1 : n === 2 ? on(t, 0.05, 0.13) : 0;
          g += dot(a) + dot(c, kc) + dot(b, kb) + name(106, a[1] + 32, 1, nm('A', A)) + name(334, c[1] + 32, kc, nm('C', C0)) + name(330, b[1] - 32, kb, nm('B', B));
          if (n === 1) g += pop(X, 76, on(t, 0.03, 0.1), co('A', A, HX), 44) + pop(X, 140, on(t, 0.13, 0.22), co('C', C0, HX), 44) + pop(X, 262, on(t, 0.74, 0.9), '5−1＝4', 56, HX);
          if (n === 2) g += pop(X, 76, on(t, 0.03, 0.12), co('C', C0, 0, VY), 44) + pop(X, 140, on(t, 0.08, 0.17), co('B', B, 0, VY), 44) + pop(X, 262, on(t, 0.7, 0.88), '4−1＝3', 56, VY);
          if (n === 3) g += pop(X, 90, on(t, 0.03, 0.12), 'A 到 B', 46, SL) + pop(X, 148, on(t, 0.28, 0.42), '是斜的', 46, SL) + pop(X, 246, on(t, 0.52, 0.64), 'C 是直角', 42) + pop(X, 304, on(t, 0.66, 0.8), '直角三角形', 40);
          if (n === 4) g += pop(X, 74, on(t, 0.03, 0.14), sqs(4, 3), 50) + pop(X, 146, on(t, 0.26, 0.38), '＝16＋9', 48) + pop(X, 210, on(t, 0.5, 0.62), '＝25', 48) + pop(X, 310, on(t, 0.82, 0.98), 'AB＝5', 56, SL);
          if (n === 5) {   // 兩條路拉直來比，1 格＝27 點
            const x = 424, k = on(t, 0.08, 0.5);
            g += pop(X, 50, on(t, 0.5, 0.6), '4＋3＝7', 48, C.no) + run([x, 98], [x + 189, 98], k, C.no, 12) + pop(X, 172, on(t, 0.62, 0.72), '直直走 5', 44, SL) + run([x, 220], [x + 189, 220], on(t, 0.62, 0.78) * 5 / 7, SL, 12) + pop(X, 320, on(t, 0.84, 0.97), 'AB＝7 ✗', 50, C.no);
          }
        } else if (n < 10) {
          const p = PB.at(...P), q = PB.at(...Q), r = PB.at(...R), six = n === 6, a = six ? E(t, 0.2, 0.42) : 1, b = six ? E(t, 0.44, 0.66) : 1, kr = six ? on(t, 0.66, 0.76) : 1, h1 = n > 7 ? 1 : n === 7 ? E(t, 0.1, 0.38) : 0, h2 = n > 7 ? 1 : n === 7 ? E(t, 0.54, 0.8) : 0;
          g += PB.draw({ lab: 0, name: 0 }) + [-4, -2, 2, 4].map(z => h.text(176 + z * 36, 276, h.n(z), { size: 32 }) + (z > -4 ? h.text(186, 253.5 - z * 36, h.n(z), { size: 32, anchor: 'start' }) : '')).join('') + h.text(362, 254, 'x', { size: 34 }) + h.text(202, 50, 'y', { size: 34 }) + run(p, q, six ? E(t, 0.02, 0.14) : 1, SL);
          // 先畫淡虛線補出 R，再從 R 一段一段量
          g += h.g(0.7, (a > 0 && h2 < 1 ? h.seg(p, h.mix(p, r, a), { c: VY, w: 7, dash: '10 10' }) : '') + (b > 0 && h1 < 1 ? h.seg(q, h.mix(q, r, b), { c: HX, w: 7, dash: '10 10' }) : '')) + run(r, q, h1, HX, 10) + run(r, p, h2, VY, 10);
          g += h.right(r, p, q, { s: 22, w: 4, op: six ? on(t, 0.78, 0.84) : 1 }) + (n === 9 ? '' : dot(p) + dot(q) + dot(r, kr));
          g += name(84, 34, 1, nm('P', P)) + name(290, 382, 1, nm('Q', Q)) + name(80, 382, kr, nm('R', R));
          g += pop(188, 379, n > 7 ? 1 : n === 7 ? on(t, 0.4, 0.48) : 0, '6', 40, HX) + pop(42, 206, n > 7 ? 1 : n === 7 ? on(t, 0.82, 0.9) : 0, '8', 40, VY) + pop(240, 208, n > 8 ? 1 : n === 8 ? on(t, 0.72, 0.84) : 0, '10', 42, SL);
          if (six) g += pop(X, 84, on(t, 0.04, 0.12), co('P', P, HX), 42) + pop(X, 148, on(t, 0.08, 0.16), co('Q', Q, 0, VY), 42) + h.arrow([X, 184], [X, 184 + 36 * on(t, 0.66, 0.72)], { w: 6, s: 18 }) + pop(X, 258, on(t, 0.72, 0.82), co('R', R, HX, VY), 42) + pop(X, 322, on(t, 0.86, 0.98), 'R 是直角', 42);
          if (n === 7) g += pop(X, 52, on(t, 0.03, 0.12), '水平', 42, HX) + pop(X, 108, on(t, 0.4, 0.48), '3−(−3)＝6', 42, HX) + pop(X, 158, on(t, 0.47, 0.54), '不是 0', 38) + pop(X, 244, on(t, 0.52, 0.6), '鉛垂', 42, VY) + pop(X, 300, on(t, 0.84, 0.96), '5−(−3)＝8', 42, VY);
          if (n === 8) g += pop(X, 74, on(t, 0.03, 0.14), sqs(6, 8), 50) + pop(X, 146, on(t, 0.26, 0.38), '＝36＋64', 48) + pop(X, 210, on(t, 0.5, 0.62), '＝100', 48) + pop(X, 310, on(t, 0.82, 0.98), 'PQ＝10', 54, SL);
          if (n === 9) {   // 箭頭掉頭：誰減誰，平方都一樣
            const e1 = [r[0] + 16, r[1]], e2 = [q[0] - 16, q[1]], f = E(t, 0.3, 0.46);
            g += h.arrow(h.mix(e1, e2, f), h.mix(e2, e1, f), { c: C.ink, w: 7, s: 24, op: on(t, 0.05, 0.1) }) + dot(p) + dot(q) + dot(r);
            g += pop(X, 40, on(t, 0.1, 0.18), '3−(−3)＝6', 38, HX) + pop(X, 92, on(t, 0.42, 0.5), '(−3)−3＝−6', 37, HX) + pop(X, 146, on(t, 0.54, 0.62), '平方都是 36', 36);
            g += h.pop(X, 280, on(t, 0.68, 0.78), h.rect(-108, -96, 216, 192, { fill: C.priL, c: SL, w: 5, rx: 16 })) + pop(X, 224, on(t, 0.74, 0.82), [['水平差', HX], ['^{2}', HX]], 42) + pop(X, 280, on(t, 0.77, 0.845), [['＋', C.ink], ['鉛垂差', VY], ['^{2}', VY]], 41) + pop(X, 338, on(t, 0.9, 1), '再開根號', 42);
          }
        } else {   // 梯子從 1.5 推到 0.7，靠得更高；長度不變
          const u = 130, W = [130, 352], f = h.lerp(LAD.from, LAD.foot, E(t, 0.1, 0.36)), y = Math.sqrt(LAD.len * LAD.len - f * f), F = [W[0] + f * u, W[1]], K = [W[0], W[1] - y * u], L = LAD.len * u, ux = (K[0] - F[0]) / L, uy = (K[1] - F[1]) / L, e = on(t, 0.84, 0.94);
          g += h.g(on(t, 0.01, 0.05), h.rect(-900, -10, 900 + W[0], 362, { fill: C.purL }) + [58, 126, 194, 262, 330].map((z, i) => h.line(-900, z, W[0], z, { c: C.paper, w: 4 }) + [0, 1, 2, 3, 4, 5].map(j => h.line((i % 2 ? 40 : 88) - j * 96, z, (i % 2 ? 40 : 88) - j * 96, z - 68, { c: C.paper, w: 4 })).join('')).join('') + h.line(W[0], -10, W[0], W[1], { w: 5 }) + h.rect(-900, W[1], 1296, 80, { fill: C.okL, c: C.ink, w: 5 }));
          // 兩根長桿中間夾橫桿；靠牆那根就是斜邊
          for (let i = 1; i < 9; i++) { const x = F[0] + ux * i * 36, z = F[1] + uy * i * 36; g += h.line(x, z, x + 34, z, { c: C.ink, w: 7 }); }
          g += [34, 0].map(d => h.line(F[0] + d, F[1], K[0] + d, K[1], { c: C.ink, w: 15 }) + h.line(F[0] + d, F[1], K[0] + d, K[1], { c: SL, w: 9 })).join('') + h.right(W, K, F, { s: 22, w: 4 });
          g += pop((F[0] + K[0]) / 2 + 92, (F[1] + K[1]) / 2 - 8, on(t, 0.03, 0.12), '2.5', 46, SL) + run(W, F, on(t, 0.36, 0.44), HX, 10) + pop(W[0] + f * u / 2, W[1] + 27, on(t, 0.4, 0.48), '0.7', 38, HX) + run(W, K, e, VY, 10) + pop(66, 210, on(t, 0.42, 0.5) * (e ? 0 : 1), '？', 50, VY) + pop(66, 210, on(t, 0.88, 0.97), '2.4', 48, VY);
          g += pop(X, 58, on(t, 0.44, 0.52), [['2.5^{2}', SL], ['−', C.ink], ['0.7^{2}', HX]], 42) + pop(X, 120, on(t, 0.54, 0.61), '＝6.25−0.49', 36) + pop(X, 176, on(t, 0.63, 0.7), '＝5.76', 42) + pop(X, 256, on(t, 0.74, 0.82), '√{5.76}＝2.4', 38, VY) + pop(X, 326, on(t, 0.85, 0.98), '2.4 公尺', 50, VY);
        }
        return g;
      };
      return h.band(0, C.blueL) + h.rect(-900, -20, 1298, 440, { fill: C.paper, c: C.ink, w: 4 }) + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + h.g(cut ? on(now, 0.03, 0.055) : 1, stage(N, now));
    },
    prac: [
      { q: '(1, 3) 和 (6, 15) 的距離是多少？', calc: { f: 'dist', p: [1, 3], q: [6, 15] }, opts: ['17', '13', '169', '7'], ans: 1,
        why: '水平差 5、鉛垂差 12，5^{2}＋12^{2}＝169，√{169}＝13。17 是把 5 和 12 直接相加；169 是忘了開根號；7 是把 12 和 5 相減。' },
      { q: '(−4, 3) 和 (4, −12) 的距離是多少？', calc: { f: 'dist', p: [-4, 3], q: [4, -12] }, opts: ['9', '23', '289', '17'], ans: 3,
        why: '水平差 4−(−4)＝8，鉛垂差 3−(−12)＝15，64＋225＝289，√{289}＝17。9 是沒看負號，水平算成 0、鉛垂算成 9；23 是把 8 和 15 直接相加；289 是忘了開根號。' },
      { q: '從 12 公尺高的柱子頂端拉一條直的繩子，到離柱子底部 9 公尺的地上。繩子長幾公尺？', calc: { f: 'rope', a: 12, b: 9 }, fields: [{ suf: '公尺', t: 'num' }], ans: [15],
        why: '柱子和地面是直角，繩子就是斜邊：12^{2}＋9^{2}＝144＋81＝225，√{225}＝15。寫 21 是把兩段直接相加；寫 3 是把兩段直接相減。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CG = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
