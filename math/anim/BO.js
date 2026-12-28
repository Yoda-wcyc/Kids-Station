/* anim/BO.js — 🎬 BO 線對稱（七下 6-2）：半隻蝴蝶翻過去；AA′ 被對稱軸垂直平分；長方形、平行四邊形真的摺摺看，對角線摺不起來。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：綠色桌墊上摺紙，留下的那塊是藍、摺過去的那塊是橘、摺線是紫。 */
(function (G) {
  'use strict';
  const AA = 14, HALF = 7, U = 20, X0 = 320;           // AA′＝14 格，1 格 20 點；對稱軸在 x＝320
  const A = [X0 - HALF * U, 92], A2 = [X0 + HALF * U, 92];
  // 左半邊的翅膀：給幾個點，中間補成圓滑的線（A 一定在邊上）
  const curve = P => P.flatMap((_, i) => { const [a, b, c, d] = [-1, 0, 1, 2].map(k => P[(i + k + P.length) % P.length]); return Array.from({ length: 8 }, (_, j) => { const t = j / 8; return [0, 1].map(k => b[k] + ((c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t) / 2); }); });
  const ring = (x, y, r) => Array.from({ length: 24 }, (_, i) => [x + r * Math.cos(i * Math.PI / 12), y + r * Math.sin(i * Math.PI / 12)]);
  const WING = [[[318, 176], [290, 124], [240, 88], A, [160, 128], [184, 184], [250, 204], [318, 200]], [[318, 200], [246, 212], [196, 252], [212, 308], [266, 314], [306, 268]]].map(curve), SPOT = [ring(206, 146, 19), ring(246, 262, 19)];
  const PG = [[-100, 45], [50, 45], [100, -45], [-50, -45]];          // 平行四邊形：左下、右下、右上、左上（中心是原點）
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [BL, BR, TR, TL] = PG;
  // 摺法：[名字兩行, 摺線兩端, 摺過去的那一塊, 留下的那一塊]
  const PF = [
    ['橫的', '中線', [mid(TL, BL), mid(TR, BR)], [TL, TR, mid(TR, BR), mid(TL, BL)], [BL, BR, mid(TR, BR), mid(TL, BL)]],
    ['長的', '對角線', [BL, TR], [BL, TL, TR], [BL, BR, TR]],
    ['斜的', '中線', [mid(TL, TR), mid(BL, BR)], [TL, mid(TL, TR), mid(BL, BR), BL], [TR, mid(TL, TR), mid(BL, BR), BR]],
    ['短的', '對角線', [TL, BR], [TL, TR, BR], [TL, BL, BR]]
  ];
  const box = (w, t) => [[-w, -t], [w, -t], [w, t], [-w, t]];
  const S = {
    id: 'BO', title: '線對稱：摺過去會重合', icon: '🦋', H: 364, look: 2,
    key: { AA, HALF, U, X0, A, A2, PG },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '半隻蝴蝶沿著虛線翻過去，變成一隻完整的蝴蝶。這條虛線叫對稱軸。', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '翅膀上的 A 翻到 A′，它們是一對對稱點。把 AA′ 連起來。', v: { p: 2 }, ms: 2200, lin: ['p'] },
      { t: '因為摺過去會重合，A 和 A′ 到對稱軸一樣遠。AA′ 也和對稱軸垂直。', v: { p: 3 }, ms: 3800, lin: ['p'] },
      { t: 'AA′＝14，被對稱軸分成一樣長的兩段。A 到對稱軸是 14÷2＝7。', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '長方形沿兩條中線對摺，兩邊都會重合。這兩條都是對稱軸。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '沿長方形的對角線摺，角跑到外面，對不齊。所以對角線不是它的對稱軸。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '一般的平行四邊形呢？中線、對角線都摺摺看，4 種的角都對不齊，它沒有對稱軸。', v: { p: 7 }, ms: 6400, lin: ['p'] },
      { t: '錯法：沿對角線剪開，兩塊一樣大，就說是對稱軸。要轉半圈才疊得上，這不是對摺。', v: { p: 8 }, ms: 5200, lin: ['p'] },
      { t: '正方形有 4 條對稱軸，兩條對角線也算。圓沿每一條直徑摺都重合，有無限多條。', v: { p: 9 }, ms: 7000, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, p = v.p, pr = (n, a, b) => h.clamp01((p - n + 1 - a) / (b - a)), E = (n, a, b) => { const t = pr(n, a, b); return t * t * (3 - 2 * t); };   // 第 n 步裡 a～b 這段時間的進度；E＝慢進慢出
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.text(0, size * 0.36, s, { size, fill }));   // y＝字的中間
      const at = (n, a, b) => pr(n, a / S.steps[n - 1].ms, b / S.steps[n - 1].ms), scene = (a, b) => Math.min(a > 1 ? at(a, 90, 240) : 1, b < 9 ? 1 - at(b + 1, 0, 120) : 1);   // 第 a～b 步同一個場景；換場照毫秒算，每一步都一樣快
      const crease = (q, r, op) => h.seg(q, r, { c: K.pur, w: 6, dash: '12 9', op });
      // 摺紙：原來的外框（虛線）、留下的那塊（藍）、摺過去的那塊（橘）、摺線；z＝放大幾倍
      const fold = (cx, cy, z, all, [a, b], flap, stay, t, e) => {
        const mv = q => [q[0] * z + cx, q[1] * z + cy];
        return h.poly(all.map(mv), { c: K.ink, w: 2.5, dash: '7 7', op: 0.6 }) + h.poly(stay.map(mv), { fill: K.blueL, c: K.ink, w: 4 }) + h.poly(flap.map(q => mv(h.refl(q, a, b, t))), { fill: K.priL, c: K.ink, w: 4, op: 0.9 }) + crease(mv(h.mix(a, b, -e)), mv(h.mix(a, b, 1 + e)));
      };
      let s = h.band(-100, K.okL);

      const o1 = scene(1, 4);
      if (o1 > 0) {   // 蝴蝶：第 3 步右邊再摺回去一次，看 A′ 蓋到 A
        const back = E(3, 0.04, 0.26) * (1 - E(3, 0.42, 0.62)), ax = [[X0, 62], [X0, 344]], F = t => q => h.refl(q, ax[0], ax[1], t), t1 = E(1, 0.2, 0.8) * (1 - back), H = [X0, A[1]], ta = E(2, 0.2, 0.75) * (1 - back), dot = F(ta)(A);
        const wing = (f, fill, c) => WING.map(w => h.poly(w.map(f), { fill, c: K.ink, w: 4 })).join('') + SPOT.map(w => h.poly(w.map(f), { fill: c, c: K.ink, w: 3 })).join('') + h.path('M' + [[318, 164], [314, 140], [302, 124]].map(q => f(q).map(n => n.toFixed(1)).join(' ')).join('L'), { c: K.ink, w: 4 });
        let g = wing(q => q, K.blueL, K.blue) + (t1 > 0.01 ? wing(F(t1), K.priL, K.pri) : '') + h.rect(311, 156, 18, 112, { fill: K.ink, rx: 9 }) + crease(...ax) + pop(412, 344, pr(1, 0.82, 0.96), '對稱軸', 38, K.pur);
        g += h.seg(A, dot, { w: 5, op: ta > 0 ? 1 : 0 }) + h.circ(dot[0], dot[1], 9, { fill: K.pri, c: K.ink, w: 3, op: pr(2, 0.12, 0.2) }) + h.circ(A[0], A[1], 9, { fill: K.blue, c: K.ink, w: 3, op: pr(2, 0, 0.08) });
        g += pop(A[0] - 34, 88, pr(2, 0.02, 0.14), 'A', 42, K.blue) + h.g(1 - Math.min(1, back * 6), pop(A2[0] + 40, 88, pr(2, 0.75, 0.9), 'A′', 42, K.pri));
        g += h.g(Math.min(pr(3, 0.26, 0.32), 1 - pr(3, 0.42, 0.48)), pop(480, 200, pr(3, 0.26, 0.34), '重合', 48, K.ok));
        g += h.right(H, [X0, 200], A2, { s: 22, c: K.no, w: 6, op: pr(3, 0.68, 0.76) }) + h.tick(A, H, 2, { at: 0.5, c: K.ok, s: 13, op: pr(3, 0.8, 0.87) }) + h.tick(A2, H, 2, { at: 0.5, c: K.ok, s: 13, op: pr(3, 0.88, 0.95) });
        const n = E(4, 0.05, 0.3); g += h.path(`M${X0 - 140 * n} 64V54H${X0 + 140 * n}V64`, { c: K.ink, w: 4, op: n > 0 ? 1 : 0 }) + pop(X0, 27, pr(4, 0.28, 0.42), String(AA), 46) + [[250, 0.55], [390, 0.75]].map(([x, a]) => h.pop(x, 134, pr(4, a, a + 0.16), h.text(0, 16, HALF, { size: 46, fill: K.ok, halo: 1 }))).join('');
        s += h.g(o1, g);
      }
      if (scene(5, 5) > 0) {
        const w = 128, t = 86, R = box(w, t);
        s += h.g(scene(5, 5), fold(160, 134, 1, R, [[0, -t], [0, t]], [[-w, -t], [0, -t], [0, t], [-w, t]], [[0, -t], [w, -t], [w, t], [0, t]], E(5, 0.16, 0.42), 0.1) + fold(480, 134, 1, R, [[-w, 0], [w, 0]], [[-w, -t], [w, -t], [w, 0], [-w, 0]], [[-w, 0], [w, 0], [w, t], [-w, t]], E(5, 0.5, 0.76), 0.08)
          + pop(160, 268, pr(5, 0.42, 0.5), '✓ 重合', 42, K.ok) + pop(480, 268, pr(5, 0.76, 0.84), '✓ 重合', 42, K.ok) + pop(320, 330, pr(5, 0.88, 1), '兩條都是對稱軸', 40, K.pur));
      }
      if (scene(6, 6) > 0) {
        const [a, b, c, d] = box(156, 92), tip = h.refl(b, a, c, 1);
        s += h.g(scene(6, 6), fold(215, 124, 1, [a, b, c, d], [a, c], [a, b, c], [a, d, c], E(6, 0.18, 0.62), 0.06) + h.circ(215 + tip[0], 124 + tip[1], 22, { fill: 'none', c: K.no, w: 6, op: pr(6, 0.64, 0.7) }) + pop(350, 326, pr(6, 0.68, 0.8), '跑到外面', 40, K.no) + pop(505, 180, pr(6, 0.84, 0.98), '✗ 對不齊', 46, K.no));
      }
      // 平行四邊形：4 種摺法一種一種試，還沒輪到的先淡一點；右邊寫沿哪一條摺
      if (scene(7, 7) > 0) s += h.g(scene(7, 7), PF.map((f, i) => { const a = 0.05 + i * 0.235, cx = i % 2 ? 430 : 108, x = cx + 158, cy = i < 2 ? 72 : 232, y = i < 2 ? 38 : 202; return h.g(0.6 + 0.4 * pr(7, a - 0.03, a), fold(cx, cy, 1, PG, f[2], f[3], f[4], E(7, a + 0.02, a + 0.17), 0.05) + h.text(x, y + 12, f[0], { size: 33, fill: K.pur }) + h.text(x, y + 50, f[1], { size: 33, fill: K.pur })) + pop(x, y + 84, pr(7, a + 0.17, a + 0.22), '✗', 46, K.no); }).join(''));
      if (scene(8, 8) > 0) {   // 剪刀剪到底 → 兩塊分開 → 橘的那塊繞中心轉半圈，疊到藍的上面
        const c = [212, 182], mv = q => [c[0] + q[0] * 1.6, c[1] + q[1] * 1.6], [bl, br, tr, tl] = PG.map(mv), k = E(8, 0.08, 0.32), r = E(8, 0.5, 0.82), off = E(8, 0.32, 0.4) * (1 - r), sh = q => [q[0] - 8 * off, q[1] - 18 * off], done = pr(8, 0.32, 0.34);
        const e = h.mix(bl, tr, k * 1.08), sn = 6 + 16 * Math.abs(Math.sin(k * 9)), blade = h.path('M-26 0L22 -4L24 2L-26 5Z', { fill: K.paper, c: K.ink, w: 3 }) + h.circ(-35, -10, 11, { fill: 'none', c: K.pur, w: 7 });
        s += h.g(scene(8, 8), h.poly([bl, tl, tr], { c: K.ink, w: 2.5, dash: '7 7', op: 0.6 * done }) + h.poly([bl, br, tr], { fill: K.blueL, c: K.ink, w: 4 }) + h.poly([tr, tl, bl].map(q => h.rot(sh(q), c, 180 * r)), { fill: K.priL, c: K.ink, w: 4, op: r > 0 ? 0.9 : 1 })
          + h.g(1 - done, h.seg(bl, h.mix(bl, tr, k), { c: K.no, w: 5 }) + h.g(1, h.g(1, blade, `rotate(${sn.toFixed(1)})`) + h.g(1, blade, `scale(1 -1) rotate(${sn.toFixed(1)})`), `translate(${e[0].toFixed(1)} ${e[1].toFixed(1)}) rotate(${(Math.atan2(tr[1] - bl[1], tr[0] - bl[0]) * 180 / Math.PI).toFixed(1)}) scale(1.4)`))
          + h.circ(c[0], c[1], 8, { fill: K.pur, c: K.ink, w: 3, op: pr(8, 0.44, 0.48) })
          + h.g(1 - pr(8, 0.46, 0.5), pop(515, 150, pr(8, 0.36, 0.42), '一樣大', 44)) + pop(515, 150, pr(8, 0.5, 0.58), '轉半圈', 44, K.pri) + pop(515, 220, pr(8, 0.86, 0.98), '✗ 不是對摺', 40, K.no));
      }
      if (scene(9, 9) > 0) {   // 正方形每一條都摺一次再打開；圓也先摺一次半圓，再把直徑一條一條連出來
        const c = [165, 158], u = 98, Q = box(u, u), [a, b, d, e] = Q, CUT = [[90, [a, [0, -u], [0, u], e]], [0, [a, b, [u, 0], [-u, 0]]], [45, [b, d, a]], [135, [b, a, e]]];
        const L = (x, y, r, deg, k, o) => { const i = r * Math.cos(deg * Math.PI / 180), j = r * Math.sin(deg * Math.PI / 180); return h.line(x - i, y - j, x + i, y + j, Object.assign({ c: K.pur, w: 5, dash: '11 8', op: k }, o)); };
        let g = h.rect(c[0] - u, c[1] - u, 2 * u, 2 * u, { fill: K.blueL, c: K.ink, w: 4 }), ln = '';
        CUT.forEach(([deg, half], i) => {
          const t0 = 0.05 + i * 0.11, t = E(9, t0 + 0.015, t0 + 0.05) * (1 - E(9, t0 + 0.065, t0 + 0.1)), dir = [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)], mv = q => [c[0] + q[0], c[1] + q[1]];
          if (t > 0) g += h.poly(half.map(mv), { fill: K.okL, c: K.ink, w: 2.5, dash: '7 7' }) + h.poly(half.map(q => mv(h.refl(q, [0, 0], dir, t))), { fill: K.priL, c: K.ink, w: 4 });
          ln += L(c[0], c[1], i < 2 ? 116 : 152, deg, pr(9, t0 - 0.02, t0));
        });
        const o = [475, 158], ht = E(9, 0.57, 0.65) * (1 - E(9, 0.69, 0.76)), semi = Array.from({ length: 25 }, (_, i) => h.rot([o[0] - 104, o[1]], o, i * 7.5));   // 上半圓摺到下半圓上
        g += ln + h.circ(o[0], o[1], 104, { fill: K.blueL, c: K.ink, w: 4 }) + (ht > 0 ? h.poly(semi, { fill: K.okL, c: K.ink, w: 2.5, dash: '7 7' }) + h.poly(semi.map(q => h.refl(q, [0, o[1]], [640, o[1]], ht)), { fill: K.priL, c: K.ink, w: 4 }) : '');
        g += Array.from({ length: 12 }, (_, i) => { const a = i ? 0.77 + i * 0.012 : 0.54; return L(o[0], o[1], 122, i * 15, pr(9, a, a + 0.02), { w: 3, dash: '' }); }).join('');
        s += h.g(scene(9, 9), g + pop(165, 324, pr(9, 0.48, 0.54), '正方形：4 條', 38, K.pur) + pop(475, 324, pr(9, 0.9, 0.97), '圓：無限多條', 38, K.pur));
      }
      return s;
    },
    prac: [
      { q: 'A 和 A′ 是一對對稱點，A 到對稱軸是 9 公分。AA′ 有多長？', calc: { f: 'pair', d: 9 }, opts: ['9 公分', '4.5 公分', '18 公分'], ans: 2,
        why: '對稱軸把 AA′ 分成一樣長的兩段，每段 9 公分，所以 AA′＝9×2＝18（公分）。9 公分只算了一邊；4.5 公分是除以 2，方向反了。' },
      { q: '長 8 公分、寬 5 公分的長方形，有幾條對稱軸？', calc: { f: 'rect', w: 8, h: 5 }, opts: ['4 條', '2 條', '1 條', '0 條'], ans: 1,
        why: '只有兩條中線摺過去會重合，所以是 2 條。4 條是把對角線也算進去，可是沿對角線摺對不齊，正方形才可以；1 條是漏了另一條中線；0 條是把它當成一般的平行四邊形。' },
      { q: '四邊形 ABCD 沿直線 AC 對摺會完全重合。AB＝5 公分、BC＝8 公分，CD 是幾公分？', calc: { f: 'kite', a: 5, b: 8 }, fields: [{ suf: '公分', t: 'num' }], ans: [8],
        why: '摺線是 AC，A 和 C 不動，B 疊到 D。所以 BC 疊到 CD，CD＝BC＝8。寫 5 是拿對面的 AB 來當，那是平行四邊形的對邊一樣長；這裡和 AB 重合的是 AD。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BO = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
