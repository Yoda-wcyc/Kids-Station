/* anim/M.js — 🎬 M 體積：切開或補滿（五下單元一）：台階切成 6×3×2＋2×3×2＝48；同一個台階補滿成 6×3×4，再減掉缺的 4×3×2，也是 48。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：刀子切開、缺角補上再拿走，只標正在算的那一塊；旁白、數字、練習都跟原版一樣。 */
(function (G) {
  'use strict';
  const L = 6, W = 3, H1 = 2, L2 = 2, H2 = 2, T = H1 + H2;   // 下面 6×3×2、上面靠左 2×3×2；補滿＝6×3×4
  const LOW = L * W * H1, UP = L2 * W * H2, BIG = L * W * T, MIS = (L - L2) * W * H2;
  const U = 34, OX = 182, OY = 194, K = Math.sqrt(3) / 2;   // 等角圖同 L.js：長往右下、寬往左下、高往上
  const BLUE = ['#d6e5fd', '#9dbdf4', '#6f98e6', '#2c4f96'], SKY = ['#d3f1f4', '#93d6de', '#5fb6c2', '#1f6470'], ORG = ['#ffd9b8', '#ffb277', '#f58f45', '#9a4a10'];   // [上面, 左前面, 右前面, 邊線]
  const P = (x, y, z) => [OX + (x - y) * K * U, OY + (x + y) * U / 2 - z * U];
  const S = {
    id: 'M', title: '體積：切開或補滿', icon: '✂️', H: 374, look: 2,
    key: { low: [L, W, H1], up: [L2, W, H2], big: [L, W, T], mis: [L - L2, W, H2], vol: LOW + UP, tops: { blue: BLUE[0], up: SKY[0], mis: ORG[0] } },   // test 一格一格數
    v0: { in: 0, cut: 0, a1: 0, a2: 0, m2: 0, fill: 0, big: 0, mis: 0, sub: 0, sum: 0 },
    steps: [
      { t: '這個台階不是長方體，不能直接用長×寬×高。怎麼辦？', v: { in: 1 }, ms: 1300, lin: ['in'] },
      { t: '方法一：切開。橫切一刀，變成上下兩個長方體。', v: { cut: 1 }, ms: 2600, lin: ['cut'] },
      { t: '下面那塊：長 6、寬 3、高 2 公分。6×3×2＝36 立方公分。', v: { a1: 1 }, ms: 1300, lin: ['a1'] },
      { t: '上面那塊 2×3×2＝12。合起來 36＋12＝48 立方公分。', v: { a2: 1 }, ms: 1900, lin: ['a2'] },
      { t: '方法二：補滿。把缺的角補起來，變成一個大長方體。', v: { cut: 0, m2: 1, fill: 1 }, ms: 2200, lin: ['m2', 'fill'] },
      { t: '大長方體的高是 2＋2＝4 公分。6×3×4＝72 立方公分。', v: { big: 1 }, ms: 2200, lin: ['big'] },
      { t: '補上去的那塊：長 6－2＝4、寬 3、高 2 公分。4×3×2＝24 立方公分。', v: { mis: 1 }, ms: 1700, lin: ['mis'] },
      { t: '補上去的本來沒有，一定要減掉！72－24＝48 立方公分。', v: { sub: 1 }, ms: 1900, lin: ['sub'] },
      { t: '兩種方法都是 48 立方公分。用一種算，再用另一種檢查！', v: { sum: 1 }, ms: 4200, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, part = (x, a, b) => { const t = c1((x - a) / (b - a)); return t * t * (3 - 2 * t); }, out = p => 1 - part(p, 0, 0.15);
      const face = (pts, i, c) => h.poly(pts, { fill: c[i], c: c[3], w: 2.2 });
      const cube = (x, y, z, c) => face([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 1, c) +
        face([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 2, c) + face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 0, c);
      const block = (x0, l, z0, ht, c) => { let s = ''; for (let z = 0; z < ht; z++) for (let x = 0; x < l; x++) for (let y = 0; y < W; y++) s += cube(x0 + x, y, z0 + z, c); return s; };   // 由後往前畫
      const edges = (list, dz, op, o) => list.map(([a, b]) => h.seg(P(a[0], a[1], a[2] + dz), P(b[0], b[1], b[2] + dz), Object.assign({ c: C.ink, w: 4, op }, o))).join('');
      const tx = (t, size, fill) => h.text(0, 0, t, { size, fill }), X = 506, on = (y, p, t, z, c) => h.pop(X, y, p, tx(t, z, c));
      const col = part(v.cut, 0.6, 0.85), up = part(v.cut, 0.62, 1) + 0.8 * Math.sin(Math.PI * part(v.sum, 0, 0.35));   // 刀子走完，上面那塊才變色、往上移
      let s = h.band(196, C.okL);

      // 台階：下面那塊、上面那塊
      let a = block(0, L, 0, H1, BLUE);
      a += edges([[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, H1]], [[L, W, 0], [L, W, H1]], [[L, 0, 0], [L, 0, H1]], [[L2, W, H1], [L, W, H1]], [[L, W, H1], [L, 0, H1]], [[L, 0, H1], [L2, 0, H1]]], 0);
      a += edges([[[0, W, H1], [L2, W, H1]], [[0, W, H1], [0, 0, H1]], [[0, 0, H1], [L2, 0, H1]]], 0, c1(up * 4));
      a += h.g(1 - col, block(0, L2, H1 + up, H2, BLUE)) + h.g(col, block(0, L2, H1 + up, H2, SKY));
      a += edges([[[0, W, H1], [0, W, T]], [[L2, W, H1], [L2, W, T]], [[L2, 0, H1], [L2, 0, T]], [[0, W, T], [L2, W, T]], [[L2, W, T], [L2, 0, T]], [[L2, 0, T], [0, 0, T]], [[0, 0, T], [0, W, T]], [[L2, W, H1], [L2, 0, H1]]], up);
      a += edges([[[0, W, H1], [L2, W, H1]]], up, c1(up * 4));
      s += h.g(c1(v.in * 3), a);
      // 切：刀子沿著兩邊走到底，後面留下紅線
      if (v.cut > 0.01 && v.cut < 0.99 && v.m2 < 0.01) {
        const p = P(0, W, H1), q = P(L2, W, H1), r = P(L2, 0, H1), k1 = c1(v.cut / 0.25), k2 = c1((v.cut - 0.25) / 0.33), e = k2 > 0 ? h.mix(q, r, k2) : h.mix(p, q, k1), op = 1 - part(v.cut, 0.6, 0.72);
        s += h.g(op, h.seg(p, h.mix(p, q, k1), { c: C.no, w: 6 }) + (k2 > 0 ? h.seg(q, e, { c: C.no, w: 6 }) : '') +
          h.g(1, h.path('M0 0L62 -16Q66 4 52 8Z', { fill: C.paper, c: C.ink, w: 4 }) + h.path('M58 -15L104 -27Q114 -18 106 -8L62 4Z', { fill: C.no, c: C.ink, w: 4 }), `translate(${e[0].toFixed(1)} ${e[1].toFixed(1)})`));
      }
      // 缺的那塊：從上面落下來補滿，最後拿走、只留虛線
      const drop = c1((v.fill - 0.28) / 0.34), hopp = c1((v.fill - 0.62) / 0.16), f = drop > 0 ? 1 : 0, hit = Math.sin(Math.PI * part(v.fill, 0.62, 0.98)), high = 2 * (1 - drop * drop) + 0.3 * Math.sin(Math.PI * hopp), gone = part(v.sub, 0.1, 0.6), again = Math.sin(Math.PI * part(v.sum, 0.42, 0.85)), gap = [[[L2, W, T], [L, W, T]], [[L, W, T], [L, 0, T]], [[L, 0, T], [L2, 0, T]], [[L, W, H1], [L, W, T]], [[L, 0, H1], [L, 0, T]]];
      s += edges(gap, 0, Math.max(part(v.fill, 0.08, 0.25) * (1 - part(v.fill, 0.6, 0.62)), gone * (1 - part(v.sum, 0.84, 0.92))), { c: C.pri, dash: '9 9' });
      s += h.g(c1(drop * 6) * f * (1 - gone) + again * 0.9, block(L2, L - L2, H1 + (v.sum > 0 ? 0 : v.sub > 0 ? gone * 1.4 : high), H2, ORG)) + edges(gap, 0, part(v.fill, 0.9, 1) * c1(1 - v.sub * 8));

      // 掉到位的那一下：大長方體的外框亮起來，旁邊有震動線，小人跳起來
      s += edges([[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, T]], [[L, 0, 0], [L, 0, T]], [[0, W, T], [0, 0, T]], [[0, 0, T], [L, 0, T]]], 0, hit, { c: C.pri, w: 10 });
      [[70, 262, -20, 6], [78, 284, -18, 14], [372, 296, 20, 6], [360, 316, 18, 14]].forEach(([x, y, a, b]) => { s += h.line(x, y, x + a, y + b, { c: C.pri, w: 6, op: hit }); });
      // 小人：先站在台階上，切的時候跳到旁邊，最後跳回去
      const j = part(v.cut, 0, 0.2) * (v.m2 ? 0 : 1) + (v.m2 ? 1 : 0), m = j * (1 - part(v.sum, 0.86, 1)), st = P(4.4, 1.3, H1);
      s += h.man(h.lerp(st[0], 598, m), h.lerp(st[1] - 28, 332, m) - 60 * Math.sin(Math.PI * m) - 44 * hit, 2, C.pur, c1(v.in * 3 - 1));

      // 長、寬、高：只標這一步在算的那一塊
      const lab = (x, y, t, anchor, op, fill) => h.text(x, y, t, { size: 36, anchor, op, fill }), LX = OX - 3 * K * U - 14, m1 = 1 - part(v.m2, 0, 0.12);
      const lo = part(v.a1, 0, 0.4) * out(v.a2), hi = part(v.a2, 0, 0.4) * m1, bg = part(v.big, 0, 0.3), mi = part(v.mis, 0.1, 0.5) * out(v.sub);
      s += lab(OX - 16, OY + 146, '長 6', 'end', lo + bg * out(v.mis)) + lab(OX + 142, OY + 164, '寬 3', 'start', lo + bg * out(v.mis)) + lab(LX, OY + 30, '高 2', 'end', lo);
      s += lab(LX, OY - 34 - U, '高 2', 'end', hi) + lab(OX - 50, OY - 118 - U, '寬 3', 'end', hi) + lab(OX + 56, OY - 120 - U, '長 2', 'start', hi);
      const two = bg * (1 - part(v.big, 0.45, 0.6));
      s += lab(LX, OY + 30, '2', 'end', two) + lab(LX, OY - 38, '2', 'end', two) + lab(LX, OY - 4, '高 4', 'end', part(v.big, 0.6, 0.8) * out(v.mis));
      s += lab(OX + 136, OY - 86, '長 6－2＝4', 'start', mi, C.pri) + lab(OX + 6 * K * U + 14, OY - 8, '高 2', 'start', mi, C.pri) + lab(OX + 6 * K * U + 14, OY + 42, '寬 3', 'start', mi, C.pri);
      s += edges([[[L2, 0, T], [L, 0, T]], [[L, 0, T], [L, 0, H1]], [[L, 0, H1], [L, W, H1]]], 0, mi, { c: h.T.pri, w: 8 });   // 補的那塊：長、高、寬三條邊描粗

      // 右邊的算式
      s += h.g(v.m2 ? 0 : out(v.cut), on(76, part(v.in, 0.5, 0.75), '不是長方體', 40) + on(130, part(v.in, 0.75, 1), '怎麼辦？', 40, C.pri));
      s += h.g(m1, on(44, part(v.cut, 0.1, 0.3), '方法一：切開', 38) + on(150, part(v.a1, 0.5, 0.9), '6×3×2＝36', 40, C.blue) + on(200, part(v.a2, 0.3, 0.6), '2×3×2＝12', 40, C.ok) + on(262, part(v.a2, 0.7, 1), '36＋12＝48', 40));
      const m2 = out(v.sum);
      s += h.g(m2, on(44, part(v.m2, 0.1, 0.35), '方法二：補滿', 38) + h.g(Math.max(out(v.mis), part(v.sub, 0.15, 0.35)), on(184, part(v.big, 0.75, 1), '6×3×4＝72', 40, C.blue)) + on(h.lerp(288, 236, part(v.sub, 0, 0.2)), part(v.mis, 0.6, 0.95), '4×3×2＝24', 40, C.pri) + on(286, part(v.sub, 0.6, 0.9), '72－24＝48', 40));
      s += on(52, part(v.sum, 0.13, 0.25), '切開', 36, C.blue) + on(102, part(v.sum, 0.25, 0.38), '36＋12＝48', 40) + on(166, part(v.sum, 0.42, 0.55), '補滿', 36, C.pri) + on(216, part(v.sum, 0.68, 0.8), '72－24＝48', 40) + on(282, part(v.sum, 0.85, 1), '一樣！', 48, C.ok);
      return s;
    },
    prac: [
      { q: '長 8 公分、寬 5 公分、高 6 公分的長方體木塊，從上面一角整條切掉長 3 公分、寬 5 公分、高 2 公分的一塊。剩下的體積是幾立方公分？', calc: { f: 'sub', a: [8, 5, 6], b: [3, 5, 2] }, fields: [{ suf: '立方公分' }], ans: [210],
        why: '整塊 8×5×6＝240，切掉的 3×5×2＝30，剩下 240－30＝210（立方公分）。' },
      { q: '兩個長方體疊成台階：下面長 7、寬 4、高 2 公分，上面長 3、寬 4、高 3 公分。台階的體積是幾立方公分？', calc: { f: 'add', a: [7, 4, 2], b: [3, 4, 3] }, fields: [{ suf: '立方公分' }], ans: [92],
        why: '下面 7×4×2＝56，上面 3×4×3＝36，合起來 56＋36＝92（立方公分）。' },
      { q: '台階下面長 5、寬 2、高 1 公分，上面靠左邊疊一塊長 2、寬 2、高 2 公分。補滿成 5×2×3 的大長方體，要減掉哪一塊？', calc: { f: 'pick', a: [5, 2, 1], b: [2, 2, 2], big: [5, 2, 3] }, opts: ['3×2×3', '3×2×2', '2×2×2'], ans: 1,
        why: '補的那塊長 5－2＝3、寬 2、高 3－1＝2，所以是 3×2×2＝12。檢查：30－12＝18，切開算 10＋8＝18，一樣。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.M = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
