/* anim/R.js — 🎬 R 邊長變 10 倍，面積、體積變幾倍（五下單元一、三、十）：線 10 倍 → 面 100 倍 → 體 1,000 倍；接到 1 公升、1 公頃；最後 1 立方公尺是「100 倍」的邊長，跟 10 倍分開。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const N = 10, K = Math.sqrt(3) / 2, U = 28, SX = 112, SY = 36;   // 每個方向 10 格；平面圖一格 28
  const S = {
    id: 'R', title: '邊長變 10 倍，面積、體積變幾倍', icon: '🔍', H: 416,
    key: { n: N, line: N, area: N * N, vol: N * N * N, m: N * N, m3: Math.pow(N * N, 3) },   // test 重算
    v0: { ln: 0, len: 1, sq: 0, cells: 0, cu: 0, ly: 1, fr: 0, l1: 0, l2: 0, l3: 0, sum: 0, lt: 0, ha: 0, m3: 0, m4: 0, bar: '', bo: 0 },
    steps: [
      { t: '1 公分的線，變成 10 倍長，就是 10 公分。', v: { ln: 1, len: N, l1: 1, bar: '長度變 10 倍', bo: 1 }, ms: 2200, lin: ['len'] },
      { t: '正方形的邊長也變 10 倍，面積也是 10 倍嗎？先排一排，剛好 10 個。', v: { ln: 0, sq: 1, cells: N, bo: 0 }, ms: 2000 },
      { t: '可以排 10 排，10×10＝100 個。邊長變 10 倍，面積變 100 倍！', v: { cells: N * N, l2: 1, bar: '面積變 100 倍', bo: 1 }, ms: 2800, lin: ['cells'] },
      { t: '換成正方體，長、寬、高都變 10 倍。最下面一層有 10×10＝100 個。', v: { sq: 0, cu: 1, fr: 1, bo: 0 }, ms: 1400 },
      { t: '高也變 10 倍，要疊 10 層，100×10＝1,000 個。體積變 1,000 倍！', v: { ly: N, l3: 1, bar: '體積變 1,000 倍', bo: 1 }, ms: 3200, lin: ['ly'] },
      { t: '線有 1 個方向，面有 2 個，體有 3 個。幾個方向變 10 倍，就乘幾次 10。', v: { cu: 0, sum: 1, bo: 0 }, ms: 1200 },
      { t: '邊長 10 公分的正方體，剛好裝 1 公升的水。所以 1 公升＝1,000 立方公分。', v: { sum: 0, l1: 0, l2: 0, l3: 0, cu: 1, lt: 1, bar: '1 公升＝1,000 立方公分', bo: 1 }, ms: 2600 },
      { t: '1 公畝的邊長是 10 公尺，1 公頃的邊長是 100 公尺。邊長 10 倍，所以 1 公頃＝100 公畝。', v: { cu: 0, ha: 1, bar: '1 公頃＝100 公畝' }, ms: 1200 },
      { t: '小心，1 公尺＝100 公分！1 立方公尺的邊長是 1 公分的 100 倍，不是 10 倍。', v: { ha: 0, m3: 1, bo: 0 }, ms: 1200 },
      { t: '長、寬、高都乘 100：100×100×100＝1,000,000。1 立方公尺＝1,000,000 立方公分。', v: { m4: 1, bar: '1 立方公尺＝1,000,000 立方公分', bo: 1 }, ms: 1600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);   // half：前半段淡出、後半段淡入，兩個場景不會疊在一起
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, fill, c, size) => h.rect(436, y, 188, 46, { fill, c, rx: 10 }) + T(530, y + 33, s, size || 26);
      // 等角圖的正方體：每邊 10 格、疊到第 ly 層；一面一條格線 path，一個 M 是一格；grid＝格線粗細，go＝格線透明度
      const cube = (ox, oy, u, ly, L, D, grid, go) => {
        const P = (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u], d = q => 'M' + q.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
        let top = '', left = '', right = '';
        for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) top += d([P(a, b, ly), P(a + 1, b, ly), P(a + 1, b + 1, ly), P(a, b + 1, ly)]);
        for (let z = 0; z < ly - 0.01; z++) { const t = Math.min(ly, z + 1); for (let a = 0; a < N; a++) { left += d([P(a, N, z), P(a + 1, N, z), P(a + 1, N, t), P(a, N, t)]); right += d([P(N, a, z), P(N, a + 1, z), P(N, a + 1, t), P(N, a, t)]); } }
        const fL = [P(0, N, 0), P(N, N, 0), P(N, N, ly), P(0, N, ly)], fR = [P(N, N, 0), P(N, 0, 0), P(N, 0, ly), P(N, N, ly)], fT = [P(0, 0, ly), P(N, 0, ly), P(N, N, ly), P(0, N, ly)];
        const o = { c: D, w: grid, op: go };
        return [fT, fL, fR].map((f, i) => h.poly(f, { fill: L }) + (i ? h.poly(f, { fill: D, op: i === 1 ? 0.3 : 0.55 }) : '')).join('') + h.path(top, o) + h.path(left, o) + h.path(right, o) + [fL, fR, fT].map(f => h.poly(f, { c: C.ink, w: 2 })).join('');
      };
      const one = (ox, oy, u, L, D) => { const k = K * u, e = { c: C.ink, w: 1.5 };   // 一個小正方體
        return h.poly([[ox, oy - u], [ox + k, oy - u / 2], [ox, oy], [ox - k, oy - u / 2]], Object.assign({ fill: L }, e)) + h.poly([[ox - k, oy - u / 2], [ox, oy], [ox, oy + u], [ox - k, oy + u / 2]], Object.assign({ fill: D }, e)) + h.poly([[ox + k, oy - u / 2], [ox, oy], [ox, oy + u], [ox + k, oy + u / 2]], Object.assign({ fill: D }, e)); };
      let s = '';

      // 1 線
      const seg = (x, y, w) => h.rect(x, y, w, 12, { fill: C.pri, c: C.ink, w: 1.5 });
      let ten = ''; for (let i = 0; i < N; i++) ten += seg(66 + i * U, 210, U * c1(v.len - i));
      s += h.g(half(v.ln), seg(66, 110, U) + T(80, 96, '1 公分') + ten + (v.len > N - 0.1 ? T(66 + 5 * U, 254, '10 公分') : ''));

      // 2 面：小正方形＋10×10 的大正方形（公頃那一步同一張圖換成綠色）
      const square = (n, L, D, small, big, col) => {
        let g = h.rect(SX, SY, U * N, U * N, { fill: C.paper, c: C.mute, dash: '6 5' });
        for (let i = 0; i < Math.round(n); i++) g += h.rect(SX + (i % N) * U, SY + (N - 1 - Math.floor(i / N)) * U, U, U, { fill: i ? L : col, c: D, w: 1.5 });
        return g + h.rect(40, SY, U, U, { fill: col, c: C.ink }) + T(54, SY + 56, small) + T(SX - 6, SY + 158, big, 24, { anchor: 'end' }) + T(SX + 5 * U, SY + 310, big);
      };
      s += h.g(half(v.sq), square(v.cells, C.blueL, C.blue, '1 公分', '10 公分', C.pri));
      s += h.g(half(v.ha), square(N * N, C.okL, C.ok, '1 公畝', '100 公尺', C.ok) + box(50, '1 公畝', C.okL, C.ok) + T(530, 126, '邊長 10 公尺') + box(190, '1 公頃', C.okL, C.ok) + T(530, 266, '邊長 100 公尺') + T(530, 312, '100 格'));

      // 3 體：10×10×10 的正方體
      const u = 16, ox = 205, oy = 196, lv = v.lt > 0.01 ? Math.max(0.05, N * half(v.lt)) : v.ly;
      const P = (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u];
      const frame = [[0, N, 0], [0, N, N], [0, 0, N], [N, 0, N], [N, 0, 0]].map(p => P(...p)), dims = t => T(92, 352, t) + T(320, 352, t) + T(352, 204, t, 24, { anchor: 'start' });
      const dash = h.path('M' + frame.map(p => p.map(Math.round).join(' ')).join('L'), { c: C.mute, dash: '6 5' }) + h.path('M' + [P(0, N, N), P(N, N, N), P(N, 0, N)].map(p => p.map(Math.round).join(' ')).join('L') + 'M' + [P(N, N, N), P(N, N, 0)].map(p => p.map(Math.round).join(' ')).join('L'), { c: C.mute, dash: '6 5' });
      s += h.g(half(v.cu), h.g(v.fr, dash) + cube(ox, oy, u, lv, v.lt > 0.01 ? C.blueL : C.okL, v.lt > 0.01 ? C.blue : C.ok, 0.8) + one(54, 36, u, C.priL, C.pri) + T(54, 82, '1 公分') + dims('10 公分'));
      s += h.g(half(v.cu) * half(v.lt), box(60, '1 公升的水', C.blueL, C.blue) + T(530, 146, '10×10×10') + T(530, 180, '＝1,000'));
      // 1 立方公尺：先不畫格線，圈裡的點照真的比例（邊長是大正方體的 1/100）；下一步才切成 1,000 個 1 公升
      s += h.g(half(v.m3), cube(ox, oy, u, N, C.purL, C.pur, 0.8, half(v.m4)) + dims('100 公分') +
        h.g(c1(1 - v.m4 * 2), h.circ(54, 38, 16, { fill: C.priL, c: C.pri }) + h.circ(54, 38, u / 10, { fill: C.ink }) + T(54, 82, '1 公分') + T(530, 56, '1 公尺＝100 公分') + box(76, '邊長 100 倍', C.purL, C.pur) + T(530, 160, '不是 10 倍！', 26, { fill: C.no }) + T(530, 262, '圈圈裡的小點') + T(530, 296, '是 1 立方公分')) +
        h.g(half(v.m4), one(54, 36, u, C.purL, C.pur) + T(54, 82, '10 公分') + box(46, '100×100×100', C.purL, C.pur, 23) + T(530, 128, '＝1,000,000', 26) + T(530, 250, '1 小格是 1 公升') + T(530, 284, '一共 1,000 小格') + T(530, 318, '1,000×1,000')));

      // 右邊的紀錄：線、面、體
      [[v.l1, '線 10 倍', '10', C.priL, C.pri], [v.l2, '面 100 倍', '10×10', C.blueL, C.blue], [v.l3, '體 1,000 倍', '10×10×10', C.okL, C.ok]].forEach((r, i) => { s += h.g(half(r[0]), box(24 + i * 112, r[1], r[3], r[4]) + T(530, 98 + i * 112, r[2])); });
      // 總整理：三個小圖對齊右邊三格
      let mini = ''; for (let i = 0; i < N; i++) mini += h.rect(70 + i * 10, 50, 10, 12, { fill: C.pri, c: C.ink, w: 1 });
      for (let i = 0; i < N * N; i++) mini += h.rect(70 + (i % N) * 10, 122 + Math.floor(i / N) * 10, 10, 10, { fill: C.blueL, c: C.blue, w: 1 });
      s += h.g(half(v.sum), mini + cube(120, 304, 5.6, N, C.okL, C.ok, 0.4) + ['1 個方向', '2 個方向', '3 個方向'].map((t, i) => T(310, 72 + i * 112, t, 26)).join(''));

      // 最下面的結論
      s += h.g(half(v.bo), h.rect(60, 366, 520, 44, { fill: C.priL, c: C.pri, rx: 12 }) + T(320, 398, v.bar, 27));
      return s;
    },
    prac: [
      { q: '3 立方公尺是幾立方公分？', calc: { f: 'm3', n: 3 }, opts: ['300 立方公分', '3,000 立方公分', '30,000 立方公分', '3,000,000 立方公分'], ans: 3,
        why: '1 公尺＝100 公分，長、寬、高都要乘 100：100×100×100＝1,000,000，3 立方公尺＝3,000,000 立方公分。300 只乘了 1 個 100；30,000 只乘了 2 個 100，那是換面積；3,000 是把邊長當成 10 倍。' },
      { q: '正方體的邊長從 2 公分變成 20 公分。體積變成原來的幾倍？', calc: { f: 'cube', a: 2, b: 20 }, opts: ['10 倍', '1,000 倍', '100 倍', '30 倍'], ans: 1,
        why: '邊長變 10 倍，長、寬、高都要乘 10：10×10×10＝1,000 倍。10 倍是邊長；100 倍是面積；30 倍是把 3 個 10 加起來，要用乘的。' },
      { q: '一塊農地的面積是 2 公頃，也就是幾公畝？', calc: { f: 'ha', n: 2 }, fields: [{ suf: '公畝' }], ans: [200],
        why: '1 公頃的邊長是 1 公畝的 10 倍，面積是 10×10＝100 倍，所以 2×100＝200（公畝）。寫 20 是只乘了邊長的 10 倍；寫 2000 是乘成體積的 1,000 倍。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.R = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
