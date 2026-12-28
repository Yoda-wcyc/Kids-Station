/* anim/L.js — 🎬 L 體積：一層一層堆（五下單元一）：1 立方公分的積木排一排 5 個 → 一層 5×3＝15 個 → 疊 4 層 60 個；看得到的只有 36 個，裡面藏 24 個。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：桌上一塊一塊堆，每疊一層旁邊報一次；旁白、數字、練習都跟原版一樣。 */
(function (G) {
  'use strict';
  const L = 5, W = 3, T = 4, A = L * W, V = A * T, HID = (L - 1) * (W - 1) * (T - 1), SEE = V - HID;   // 從一角看得到上、左前、右前三面 → 藏住的是往內縮一格的那一塊
  const U = 38, OX = 258, OY = 172, K = Math.sqrt(3) / 2;   // 等角圖：長往右下、寬往左下、高往上；一格 38
  const BLUE = ['#d6e5fd', '#9dbdf4', '#6f98e6', '#2c4f96'], SKY = ['#d3f1f4', '#93d6de', '#5fb6c2', '#1f6470'], ORG = ['#ffd9b8', '#ffb277', '#f58f45', '#9a4a10'], PUR = ['#e2d5fb', '#b99af0', '#9470dc', '#4d2f8f'];   // [上面, 左前面, 右前面, 邊線]
  const S = {
    id: 'L', title: '體積：一層一層堆', icon: '🧱', H: 346, look: 2,
    key: { l: L, w: W, h: T, layer: A, vol: V, see: SEE, hid: HID, tops: { blue: [BLUE[0], SKY[0]], hid: PUR[0] } },   // test 一個一個數
    v0: { b: 1, in: 0, wf: 0, n: 1, rw: 1, ly: 1, see: 0, hid: 0, fm: 0, sum: 0 },
    steps: [
      { t: '這個積木的長、寬、高都是 1 公分。它佔的空間就是 1 立方公分。', v: { in: 1 }, ms: 1500, lin: ['in'] },
      { t: '這個長方體的體積是多少？數數看，要用幾個積木才能堆滿。', v: { b: 0, wf: 1 }, ms: 1700, lin: ['b', 'wf'] },
      { t: '先排一排。長 5 公分，剛好排 5 個。', v: { n: L }, ms: 1600, lin: ['n'] },
      { t: '寬 3 公分，要排 3 排。一層有 5×3＝15 個。', v: { rw: W }, ms: 1800, lin: ['rw'] },
      { t: '高 4 公分，要疊 4 層。每多一層就多 15 個：15、30、45、60。', v: { ly: T }, ms: 3600, lin: ['ly'] },
      { t: '小心！只數看得到的積木，只有 36 個，不是 60 個。', v: { see: 1 }, ms: 2000, lin: ['see'] },
      { t: '變透明看看：裡面還藏著 24 個，一個都不能漏！36＋24＝60。', v: { hid: 1 }, ms: 3000, lin: ['hid'] },
      { t: '用算的就不會漏：一層的個數×層數＝15×4＝60 個，就是 60 立方公分。', v: { see: 0, hid: 0, fm: 1 }, ms: 2000, lin: ['fm'] },
      { t: '長×寬是一層的個數，高是層數。所以長方體的體積＝長×寬×高！', v: { sum: 1 }, ms: 3000, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, part = (x, a, b) => { const t = c1((x - a) / (b - a)); return t * t * (3 - 2 * t); };
      const ex = part(v.fm, 0.2, 0.6) * (1 - part(v.sum, 0, 0.25)), back = 1 - part(v.fm, 0, 0.2), hid = v.hid * back, see = v.see * back;
      const o = v.fm ? 0 : Math.sin(Math.PI * part(hid, 0.03, 0.62)), shut = c1(1 - o * 4);   // o＝三面往外推開多少；推開時先收掉外框和長寬高   // 用算的那一步：四層拉開一點，看得出是 4 個 15
      const b = 1 - part(1 - v.b, 0, 0.45);   // 大積木先縮小，外框晚一點才出來
      const u = h.lerp(U * (1 - 0.1 * ex), 118 * h.back(v.in), b), ox = h.lerp(OX, 240, b), oy = h.lerp(OY + 4 * ex, 148, b);
      const P = (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u];
      const F = (x, y, z) => [OX + (x - y) * K * U, OY + (x + y) * U / 2 - z * U];   // 外框一出來就是原本大小，積木自己縮進去
      const top = (x, y, z, c) => h.poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], { fill: c[0], c: c[3], w: 2.2 });
      const left = (x, y, z, c) => h.poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], { fill: c[1], c: c[3], w: 2.2 });
      const right = (x, y, z, c) => h.poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], { fill: c[2], c: c[3], w: 2.2 });
      const cube = (x, y, z, c) => left(x, y, z, c) + right(x, y, z, c) + top(x, y, z, c);
      const tx = (t, size, fill) => h.text(0, 0, t, { size, fill }), X = 534;   // X＝右邊那欄字的中心
      let s = h.band(190, C.okL);

      // 長方體的框：後面三條虛線先畫，前面的等積木畫完再疊上去
      const O = F(0, 0, 0), wf = part(v.wf, 0.25, 0.45) * (1 - ex) * shut, o1 = { c: C.ink, w: 3, dash: '7 7', op: wf * 0.6 }, o2 = { c: C.ink, w: 4, op: wf };
      s += h.seg(O, F(L, 0, 0), o1) + h.seg(O, F(0, W, 0), o1) + h.seg(O, F(0, 0, T), o1);

      // 積木：由後往前畫；正要放的從上面落下來
      if (hid > 0.01) { let q = ''; for (let z = 0; z < T - 1; z++) for (let x = 0; x < L - 1; x++) for (let y = 0; y < W - 1; y++) q += cube(x, y, z, PUR); s += h.g(part(hid, 0, 0.05), q); }
      let all = '';
      for (let z = 0; z < T; z++) for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) {
        const t = part(z ? v.ly - z : y ? v.rw - y : v.n - x, 0, 0.65);
        if (t > 0.01) all += h.g(c1(t * 3), cube(x, y, z * (1 + 0.28 * ex) + (1 - t) * 1.3, z % 2 ? SKY : BLUE));
      }
      s += h.g(c1(v.in * 4) * (1 - part(hid, 0, 0.08)), all);
      // 看得到的三面：上、左前、右前一面一面變橘色；再像打開盒子一樣往外推開、露出裡面，合回來時變透明
      if (see > 0.01) {
        let a = '', b = '', c = '';
        for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) a += top(x, y, T - 1 + 0.45 * o, ORG);
        for (let z = 0; z < T; z++) { for (let x = 0; x < L; x++) b += left(x, W - 1 + 1.35 * o, z, ORG); for (let y = 0; y < W; y++) c += right(L - 1 + 1.35 * o, y, z, ORG); }
        s += h.g(h.lerp(1, 0.22, part(hid, 0.2, 0.65)) * back, h.g(part(v.see, 0, 0.2), a) + h.g(part(v.see, 0.2, 0.4), b) + h.g(part(v.see, 0.4, 0.6), c));
      }
      [[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, T]], [[L, W, 0], [L, W, T]], [[L, 0, 0], [L, 0, T]], [[0, W, T], [L, W, T]], [[L, W, T], [L, 0, T]], [[L, 0, T], [0, 0, T]], [[0, 0, T], [0, W, T]]]
        .forEach(([p, q]) => { s += h.seg(F(...p), F(...q), o2); });

      // 第一步：大積木的三個 1 公分
      s += h.g(c1(v.b * 12 - 11), h.pop(63, 220, part(v.in, 0.3, 0.55), tx('1 公分', 36)) + h.pop(168, 306, part(v.in, 0.45, 0.7), tx('1 公分', 36)) + h.pop(312, 306, part(v.in, 0.6, 0.85), tx('1 公分', 36)) + h.pop(500, 150, part(v.in, 0.75, 1), tx('1 立方公分', 44, C.blue)));
      // 長方體的長、寬、高；最後一步沿著邊一條一條描過去
      const d = shut * part(v.wf, 0.5, 1) * c1(1 - ex * 3), g1 = part(v.sum, 0.25, 0.4), g2 = part(v.sum, 0.4, 0.55), g3 = part(v.sum, 0.65, 0.85), run = (p, q, k, c) => k > 0 ? h.seg(P(...p), h.mix(P(...p), P(...q), k), { c, w: 9 }) : '';
      s += run([0, W, 0], [L, W, 0], g1, C.pri) + run([L, W, 0], [L, 0, 0], g2, C.pri) + run([0, W, 0], [0, W, T], g3, C.pur);
      s += h.text(OX - 108, OY - 6, '高 4 公分', { size: 32, anchor: 'end', op: d, fill: g3 ? C.pur : C.ink }) + h.text(OX - 26, OY + 146, '長 5 公分', { size: 34, anchor: 'end', op: d, fill: g1 ? C.pri : C.ink }) + h.text(OX + 122, OY + 160, '寬 3 公分', { size: 34, anchor: 'start', op: d, fill: g2 ? C.pri : C.ink });

      // 右邊：一次只留這一步的字
      const out = p => 1 - part(p, 0, 0.15), on = (y, p, t, z, c) => h.pop(X, y, p, tx(t, z, c));
      s += h.g(out((v.n - 1) / (L - 1)), h.pop(529, 120, part(v.wf, 0.6, 1), tx('要幾個積木？', 32)));
      s += h.g(v.n > 1.6 ? 1 - part(v.rw, W - 0.5, W - 0.38) : 0, on(120, 1, `一排 ${Math.floor(v.n + 0.35)} 個`, 40, C.blue));
      s += h.g(out((v.ly - 1) * 2), on(84, part(v.rw, W - 0.35, W), '5×3＝15', 40, C.blue) + on(136, part(v.rw, W - 0.2, W), '一層 15 個', 38));
      // 每疊好一層，旁邊就報一次
      for (let k = 1; k <= T; k++) s += h.g(out(v.see) * out(v.fm), h.text(OX + 178, OY + 125 - k * U, `${k} 層 ${A * k} 個`, { size: 34, anchor: 'start', fill: k % 2 ? C.blue : C.ink, op: k === 1 ? part(v.ly, 1.1, 1.3) : part(v.ly, k - 0.35, k - 0.1) }));
      const eye = h.path('M-46 0Q0 -44 46 0Q0 44 -46 0Z', { fill: C.paper, c: C.ink, w: 5 }) + h.circ(0, 0, 15, { fill: C.pri, c: C.ink, w: 4 }) + h.circ(0, 0, 5);
      s += h.g(out(v.hid) * out(v.fm), h.pop(X, 62, part(v.see, 0, 0.25), eye) + on(134, part(v.see, 0.6, 0.8), '看得到', 38) + on(184, part(v.see, 0.7, 0.95), '36 個', 48, C.pri));
      s += h.g(out(v.fm), on(70, part(v.hid, 0.6, 0.72), '裡面藏著', 38) + on(122, part(v.hid, 0.66, 0.8), '24 個', 48, C.pur) + h.pop(530, 184, part(v.hid, 0.82, 1), tx('36＋24＝60', 32)));
      for (let k = 0; k < T; k++) { const q = P(L, 0, k * (1 + 0.28 * ex) + 0.5); s += h.g(out(v.sum), h.pop(q[0] + 32, q[1] + 12, part(v.fm, 0.4 + k * 0.08, 0.55 + k * 0.08), tx('15', 34, k % 2 ? C.ink : C.blue))); }
      s += h.g(out(v.sum), on(42, part(v.fm, 0.75, 0.9), '15×4＝60', 36) + on(86, part(v.fm, 0.85, 1), '立方公分', 36));
      s += on(60, part(v.sum, 0.2, 0.35), '體積＝', 40) + h.pop(488, 112, part(v.sum, 0.4, 0.55), tx('長×寬', 38, C.pri)) + h.pop(588, 112, part(v.sum, 0.7, 0.85), tx('×高', 38, C.pur)) + on(168, part(v.sum, 0.85, 1), '5×3×4＝60', 32);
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
