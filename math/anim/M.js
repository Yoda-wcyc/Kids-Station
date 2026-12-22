/* anim/M.js — 🎬 M 體積：切開或補滿（五下單元一）：台階切成 6×3×2＋2×3×2＝48；同一個台階補滿成 6×3×4，再減掉缺的 4×3×2，也是 48。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const L = 6, W = 3, H1 = 2, L2 = 2, H2 = 2, T = H1 + H2;   // 下面 6×3×2、上面靠左 2×3×2；補滿＝6×3×4
  const LOW = L * W * H1, UP = L2 * W * H2, BIG = L * W * T, MIS = (L - L2) * W * H2;
  const U = 32, OX = 195, OY = 190, K = Math.sqrt(3) / 2;   // 等角圖同 L.js：長往右下、寬往左下、高往上
  const BLUE = ['#d6e5fd', '#9dbdf4', '#6f98e6', '#2c4f96'], SKY = ['#d3f1f4', '#93d6de', '#5fb6c2', '#1f6470'], ORG = ['#ffd9b8', '#ffb277', '#f58f45', '#9a4a10'];   // [上面, 左前面, 右前面, 邊線]
  const P = (x, y, z) => [OX + (x - y) * K * U, OY + (x + y) * U / 2 - z * U];
  const S = {
    id: 'M', title: '體積：切開或補滿', icon: '✂️', H: 404,
    key: { low: [L, W, H1], up: [L2, W, H2], big: [L, W, T], mis: [L - L2, W, H2], vol: LOW + UP, tops: { blue: BLUE[0], up: SKY[0], mis: ORG[0] } },   // test 一格一格數
    v0: { in: 0, cut: 0, a1: 0, a2: 0, m2: 0, fill: 0, big: 0, mis: 0, sub: 0, sum: 0 },
    steps: [
      { t: '這個台階不是長方體，不能直接用長×寬×高。怎麼辦？', v: { in: 1 } },
      { t: '方法一：切開。橫切一刀，變成上下兩個長方體。', v: { cut: 1 }, ms: 1400 },
      { t: '下面那塊：長 6、寬 3、高 2 公分。6×3×2＝36 立方公分。', v: { a1: 1 } },
      { t: '上面那塊 2×3×2＝12。合起來 36＋12＝48 立方公分。', v: { a2: 1 } },
      { t: '方法二：補滿。把缺的角補起來，變成一個大長方體。', v: { cut: 0, m2: 1, fill: 1 }, ms: 2200 },
      { t: '大長方體的高是 2＋2＝4 公分。6×3×4＝72 立方公分。', v: { big: 1 } },
      { t: '補上去的那塊：長 6－2＝4、寬 3、高 2 公分。4×3×2＝24 立方公分。', v: { mis: 1 } },
      { t: '補上去的本來沒有，一定要減掉！72－24＝48 立方公分。', v: { sub: 1 }, ms: 1400 },
      { t: '兩種方法都是 48 立方公分。用一種算，再用另一種檢查！', v: { sum: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01;
      const face = (pts, i, c) => h.poly(pts, { fill: c[i], c: c[3], w: 1.4 });
      const cube = (x, y, z, c) => face([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 1, c) +
        face([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 2, c) + face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 0, c);
      const block = (x0, l, z0, ht, c) => { let s = ''; for (let z = 0; z < ht; z++) for (let x = 0; x < l; x++) for (let y = 0; y < W; y++) s += cube(x0 + x, y, z0 + z, c); return s; };   // 由後往前畫
      const edges = (list, dz, op, o) => list.map(([a, b]) => { const p = P(a[0], a[1], a[2] + dz), q = P(b[0], b[1], b[2] + dz); return h.line(p[0], p[1], q[0], q[1], Object.assign({ c: C.ink, w: 2.5, op }, o)); }).join('');
      const up = v.cut * 1.1;   // 切開後上面那塊往上移
      let s = '';

      // 台階：下面那塊、上面那塊（切開才變色）
      let a = block(0, L, 0, H1, BLUE);
      a += edges([[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, H1]], [[L, W, 0], [L, W, H1]], [[L, 0, 0], [L, 0, H1]], [[L2, W, H1], [L, W, H1]], [[L, W, H1], [L, 0, H1]], [[L, 0, H1], [L2, 0, H1]]], 0);
      a += edges([[[0, W, H1], [L2, W, H1]], [[0, W, H1], [0, 0, H1]], [[0, 0, H1], [L2, 0, H1]]], 0, v.cut);
      a += h.g(1 - v.cut, block(0, L2, H1 + up, H2, BLUE)) + h.g(v.cut, block(0, L2, H1 + up, H2, SKY));
      a += edges([[[0, W, H1], [0, W, T]], [[L2, W, H1], [L2, W, T]], [[L2, 0, H1], [L2, 0, T]], [[0, W, T], [L2, W, T]], [[L2, W, T], [L2, 0, T]], [[L2, 0, T], [0, 0, T]], [[0, 0, T], [0, W, T]], [[L2, W, H1], [L2, 0, H1]]], up);
      a += edges([[[0, W, H1], [L2, W, H1]]], up, v.cut);
      s += h.g(v.in, a);
      // 缺的那塊：從上面落下來補滿，最後拿走、只留虛線
      const f = c1(v.fill * 2 - 1), gap = [[[L2, W, T], [L, W, T]], [[L, W, T], [L, 0, T]], [[L, 0, T], [L2, 0, T]], [[L, W, H1], [L, W, T]], [[L, 0, H1], [L, 0, T]]];
      s += edges(gap, 0, v.sub, { c: C.pri, dash: '7 6' });
      s += h.g(f * (1 - v.sub), block(L2, L - L2, H1 + (1 - f + v.sub) * 1.2, H2, ORG)) + edges(gap, 0, f * c1(1 - v.sub * 3));

      // 長、寬、高（上面那塊的跟著往上移；補滿後兩個高合成一個）
      const lab = (x, y, t, anchor, op) => h.text(x, y, t, { size: 24, anchor, op: v.in * (op == null ? 1 : op) }), two = c1(1 - v.big * 2);
      s += lab(142, 324, '長 6 公分') + lab(378, 338, '寬 3 公分');
      s += lab(102, 214, '高 2 公分', 'end', two) + lab(102, 150 - up * U, '高 2 公分', 'end', two) + lab(102, 182, '高 4 公分', 'end', c1(v.big * 2 - 1));
      s += lab(240, 70 - up * U, '長 2 公分', 'start', c1(1 - v.fill * 3));

      // 右邊的算式
      const m1 = c1(1 - v.m2 * 2), m2 = c1(v.m2 * 2 - 1), CX = 520;
      const row = (y, t, fill, op) => h.g(op, h.rect(CX - 108, y - 29, 216, 42, { fill, rx: 10 }) + h.text(CX, y, t, { size: 24 }));
      s += h.g(m1, h.text(CX, 50, '方法一：切開', { size: 26, op: v.cut }) + row(106, '下面 6×3×2＝36', C.blueL, v.a1) + row(156, '上面 2×3×2＝12', C.okL, v.a2) +
        h.g(v.a2, h.text(CX, 220, '36＋12＝48', { size: 32 }) + h.text(CX, 256, '立方公分', { size: 24 })));
      s += h.g(m2, h.text(CX, 50, '方法二：補滿', { size: 26 }) + row(106, '大的 6×3×4＝72', C.blueL, v.big) + row(156, '補的 4×3×2＝24', C.priL, v.mis) +
        h.g(v.sub, h.text(CX, 220, '72－24＝48', { size: 32 }) + h.text(CX, 256, '立方公分', { size: 24 })));
      s += h.g(v.sum, h.rect(40, 352, 560, 46, { fill: C.priL, c: C.pri, rx: 12 }) + h.text(320, 384, '切開 36＋12＝48，補滿 72－24＝48，一樣！', { size: 24 }));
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
