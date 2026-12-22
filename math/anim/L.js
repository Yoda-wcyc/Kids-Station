/* anim/L.js — 🎬 L 體積：一層一層堆（五下單元一）：1 立方公分的積木排一排 5 個 → 一層 5×3＝15 個 → 疊 4 層 60 個；看得到的只有 36 個，裡面藏 24 個。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const L = 5, W = 3, T = 4, A = L * W, V = A * T, HID = (L - 1) * (W - 1) * (T - 1), SEE = V - HID;   // 從一角看得到上、左前、右前三面 → 藏住的是往內縮一格的那一塊
  const U = 36, OX = 208, OY = 190, K = Math.sqrt(3) / 2;   // 等角圖：長往右下、寬往左下、高往上；一格 36
  const BLUE = ['#d6e5fd', '#9dbdf4', '#6f98e6', '#2c4f96'], SKY = ['#d3f1f4', '#93d6de', '#5fb6c2', '#1f6470'], ORG = ['#ffd9b8', '#ffb277', '#f58f45', '#9a4a10'], PUR = ['#e2d5fb', '#b99af0', '#9470dc', '#4d2f8f'];   // [上面, 左前面, 右前面, 邊線]
  const S = {
    id: 'L', title: '體積：一層一層堆', icon: '🧱', H: 404,
    key: { l: L, w: W, h: T, layer: A, vol: V, see: SEE, hid: HID, tops: { blue: [BLUE[0], SKY[0]], hid: PUR[0] } },   // test 一個一個數
    v0: { b: 1, in: 0, wf: 0, n: 1, rw: 1, ly: 1, see: 0, hid: 0, fm: 0, sum: 0 },
    steps: [
      { t: '這個積木的長、寬、高都是 1 公分。它佔的空間就是 1 立方公分。', v: { in: 1 } },
      { t: '這個長方體的體積是多少？數數看，要用幾個積木才能堆滿。', v: { b: 0, wf: 1 }, ms: 1400 },
      { t: '先排一排。長 5 公分，剛好排 5 個。', v: { n: L }, ms: 1600, lin: ['n'] },
      { t: '寬 3 公分，要排 3 排。一層有 5×3＝15 個。', v: { rw: W }, ms: 1600, lin: ['rw'] },
      { t: '高 4 公分，要疊 4 層。每多一層就多 15 個：15、30、45、60。', v: { ly: T }, ms: 3600, lin: ['ly'] },
      { t: '小心！只數看得到的積木，只有 36 個，不是 60 個。', v: { see: 1 } },
      { t: '變透明看看：裡面還藏著 24 個，一個都不能漏！36＋24＝60。', v: { hid: 1 }, ms: 1600 },
      { t: '用算的就不會漏：一層的個數×層數＝15×4＝60 個，就是 60 立方公分。', v: { see: 0, hid: 0, fm: 1 }, ms: 1400 },
      { t: '長×寬是一層的個數，高是層數。所以長方體的體積＝長×寬×高！', v: { sum: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01;
      // 等角座標：b＝1 時是第一步的大積木，b＝0 縮回長方體最裡面那一格
      const u = h.lerp(U, 120, v.b), ox = h.lerp(OX, 205, v.b), oy = h.lerp(OY, 180, v.b);
      const P = (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u];
      const top = (x, y, z, c, op) => h.poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], { fill: c[0], c: c[3], w: 1.4, op });
      const left = (x, y, z, c, op) => h.poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], { fill: c[1], c: c[3], w: 1.4, op });
      const right = (x, y, z, c, op) => h.poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], { fill: c[2], c: c[3], w: 1.4, op });
      const cube = (x, y, z, c, op) => left(x, y, z, c, op) + right(x, y, z, c, op) + top(x, y, z, c, op);
      const line = (p, q, o) => h.line(p[0], p[1], q[0], q[1], o);
      let s = '';

      // 長方體的框：後面三條虛線先畫，前面的等積木畫完再疊上去
      const O = P(0, 0, 0), wf = v.wf, o1 = { c: C.mute, w: 2, dash: '6 5', op: wf }, o2 = { c: C.ink, w: 2.5, op: wf };
      s += line(O, P(L, 0, 0), o1) + line(O, P(0, W, 0), o1) + line(O, P(0, 0, T), o1);

      // 積木：由後往前畫；還沒輪到的不畫，正要放的從上面落下來
      if (v.hid > 0.01) for (let z = 0; z < T - 1; z++) for (let x = 0; x < L - 1; x++) for (let y = 0; y < W - 1; y++) s += cube(x, y, z, PUR);
      let all = '';
      for (let z = 0; z < T; z++) for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) {
        const t = z ? c1(v.ly - z) : y ? c1(v.rw - y) : c1(v.n - x);
        if (t > 0.01) all += cube(x, y, z + (1 - t) * 1.1, z % 2 ? SKY : BLUE, t);
      }
      s += h.g(v.in * (1 - v.hid), all);
      // 看得到的那一層殼（上、左前、右前三面）：先變橘色，再變透明
      if (v.see > 0.01) {
        const op = v.see * h.lerp(1, 0.16, v.hid); let sh = '';
        for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) sh += top(x, y, T - 1, ORG);
        for (let z = 0; z < T; z++) { for (let x = 0; x < L; x++) sh += left(x, W - 1, z, ORG); for (let y = 0; y < W; y++) sh += right(L - 1, y, z, ORG); }
        s += h.g(op, sh);
      }
      [[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, T]], [[L, W, 0], [L, W, T]], [[L, 0, 0], [L, 0, T]], [[0, W, T], [L, W, T]], [[L, W, T], [L, 0, T]], [[L, 0, T], [0, 0, T]], [[0, 0, T], [0, W, T]]]
        .forEach(([p, q]) => { s += line(P(...p), P(...q), o2); });

      // 第一步：大積木的三個 1 公分
      const big = v.in * c1(v.b * 2 - 1);
      s += h.g(big, h.text(88, 128 + 118, '1 公分', { size: 26, anchor: 'end' }) + h.text(138, 296 + 28, '1 公分', { size: 26 }) + h.text(272, 296 + 28, '1 公分', { size: 26 }) +
        h.text(490, 170, '佔的空間', { size: 26 }) + h.text(490, 214, '1 立方公分', { size: 34 }));
      // 長方體的長、寬、高
      const d = c1(wf * 2 - 1);
      s += h.text(OX - 104, OY - 12, '高 4 公分', { size: 24, anchor: 'end', op: d }) + h.text(OX - 78, OY + 146, '長 5 公分', { size: 24, op: d }) + h.text(OX + 168, OY + 146, '寬 3 公分', { size: 24, op: d });

      // 右邊的紀錄
      s += h.text(510, 46, '一排 5 個', { size: 24, op: c1(v.n - L + 1) }) + h.text(510, 84, '一層 5×3＝15 個', { size: 24, op: c1(v.rw - W + 1) });
      const lad = c1(1 - v.see * 2) * c1(1 - v.fm * 2) * c1((v.ly - 1) * 4);
      for (let k = 1; k <= T; k++) s += h.g(lad * c1((v.ly - k) * 5 + (k === 1 ? 1 : 0) + (k === T ? 5 * (v.ly - T + 0.2) : 0)), h.rect(420, 96 + k * 44, 180, 38, { fill: k % 2 ? C.blueL : C.okL, rx: 8 }) + h.text(510, 124 + k * 44, `${k} 層 ${A * k} 個`, { size: 24 }));
      const se = c1(v.see * 2 - 1);
      s += h.g(se, h.rect(410, 130, 200, 48, { fill: C.priL, c: C.pri, rx: 10 }) + h.text(510, 163, '看得到 36 個', { size: 26 }));
      s += h.g(se * v.hid, h.rect(410, 190, 200, 48, { fill: C.purL, c: C.pur, rx: 10 }) + h.text(510, 223, '藏起來 24 個', { size: 26 }) + h.text(510, 282, '36＋24＝60 個', { size: 28 }));
      s += h.g(c1(v.fm * 2 - 1), h.text(510, 150, '一層的個數×層數', { size: 24 }) + h.text(510, 200, '15×4＝60 個', { size: 32 }) + h.text(510, 250, '60 立方公分', { size: 32 }));
      s += h.g(v.sum, h.rect(40, 352, 560, 46, { fill: C.priL, c: C.pri, rx: 12 }) + h.text(320, 385, '體積＝長×寬×高＝5×3×4＝60 立方公分', { size: 26 }));
      return s;
    },
    prac: [
      { q: '積木堆成長 4 個、寬 3 個、高 2 層的長方體，每個積木是 1 立方公分。小安從一個角看過去，數到 18 個，就說體積是 18 立方公分。他說得對嗎？', calc: { f: 'see', l: 4, w: 3, h: 2, see: 18 },
        opts: ['對，看到 18 個就是 18 立方公分', '不對，是 24 立方公分', '不對，是 12 立方公分'], ans: 1,
        why: '一層有 4×3＝12 個，疊 2 層：12×2＝24 個，所以是 24 立方公分。小安漏掉藏在裡面的 6 個。' },
      { q: '用 1 立方公分的積木堆長方體，長 6 個、寬 4 個、高 3 層。一共要用幾個積木？', calc: { f: 'vol', l: 6, w: 4, h: 3 }, fields: [{ suf: '個' }], ans: [72],
        why: '一層有 6×4＝24 個，疊 3 層：24×3＝72 個。' },
      { q: '長方體的長 7 公分、寬 4 公分、高 5 公分。體積是幾立方公分？', calc: { f: 'vol', l: 7, w: 4, h: 5 }, fields: [{ suf: '立方公分' }], ans: [140],
        why: '長×寬×高＝7×4×5：一層 28 個，疊 5 層，28×5＝140（立方公分）。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.L = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
