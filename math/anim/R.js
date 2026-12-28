/* anim/R.js — 🎬 R 邊長變 10 倍，面積、體積變幾倍（五下單元一、三、十）：線 10 倍 → 面 100 倍 → 體 1,000 倍；接到 1 公升、1 公頃；最後 1 立方公尺是「100 倍」的邊長，跟 10 倍分開。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：螞蟻走出一條線 → 線變成正方形的邊 → 正方形躺平變成最下面一層 → 疊成正方體。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const N = 10, K = Math.sqrt(3) / 2, U = 28, SX = 152, SY = 16, Z = 1.9;   // 每個方向 10 格；平面圖一格 28；第一步放大 Z 倍
  const S = {
    id: 'R', title: '邊長變 10 倍，面積、體積變幾倍', icon: '🔍', H: 372, look: 2,
    key: { n: N, line: N, area: N * N, vol: N * N * N, m: N * N, m3: Math.pow(N * N, 3) },   // test 重算
    v0: { sc: 0, len: 0, sq: 0, cells: 0, ly: 1, sum: 0, lt: 0, ha: 0, m3: 0, m4: 0 },   // sc＝場景：0 線和面、1 體、2 整理、3 公升、4 公頃、5 立方公尺
    steps: [
      { t: '1 公分的線，變成 10 倍長，就是 10 公分。', v: { len: N }, ms: 2800, lin: ['len'] },
      { t: '正方形的邊長也變 10 倍，面積也是 10 倍嗎？先排一排，剛好 10 個。', v: { sq: 1, cells: N }, ms: 2800, lin: ['sq', 'cells'] },
      { t: '可以排 10 排，10×10＝100 個。邊長變 10 倍，面積變 100 倍！', v: { cells: N * N }, ms: 3400, lin: ['cells'] },
      { t: '換成正方體，長、寬、高都變 10 倍。最下面一層有 10×10＝100 個。', v: { sc: 1 }, ms: 2600, lin: ['sc'] },
      { t: '高也變 10 倍，要疊 10 層，100×10＝1,000 個。體積變 1,000 倍！', v: { ly: N }, ms: 3800, lin: ['ly'] },
      { t: '線有 1 個方向，面有 2 個，體有 3 個。幾個方向變 10 倍，就乘幾次 10。', v: { sc: 2, sum: 1 }, ms: 3600, lin: ['sc', 'sum'] },
      { t: '邊長 10 公分的正方體，剛好裝 1 公升的水。所以 1 公升＝1,000 立方公分。', v: { sc: 3, lt: 1 }, ms: 3600, lin: ['sc', 'lt'] },
      { t: '1 公畝的邊長是 10 公尺，1 公頃的邊長是 100 公尺。邊長 10 倍，所以 1 公頃＝100 公畝。', v: { sc: 4, ha: 1 }, ms: 3600, lin: ['sc', 'ha'] },
      { t: '小心，1 公尺＝100 公分！1 立方公尺的邊長是 1 公分的 100 倍，不是 10 倍。', v: { sc: 5, m3: 1 }, ms: 2400, lin: ['sc', 'm3'] },
      { t: '長、寬、高都乘 100：100×100×100＝1,000,000。1 立方公尺＝1,000,000 立方公分。', v: { m4: 1 }, ms: 4800, lin: ['m4'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, lerp = h.lerp, on = (x, a, b) => c1((x - a) / (b - a)), ez = t => t * t * (3 - 2 * t);
      const tx = (s, size, fill) => h.text(0, 0, s, { size, fill }), T = (x, y, s, size, fill, anchor) => h.text(x, y, s, { size: size || 34, fill, anchor });
      const scene = k => v.sc >= k ? 1 - 20 * (v.sc - k) : on(v.sc, k - 0.96, k - 0.9);   // 舊的快退、新的緊接著進
      // 等角圖的正方體：每邊 10 格、疊到第 ly 層；一面一條格線 path，一個 M 是一格；go＝格線透明度
      const cube = (ox, oy, u, ly, L, D, grid, go) => {
        const P = (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u], d = q => 'M' + q.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
        let top = '', left = '', right = '';
        for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) top += d([P(a, b, ly), P(a + 1, b, ly), P(a + 1, b + 1, ly), P(a, b + 1, ly)]);
        for (let z = 0; z < ly - 0.01; z++) { const t = Math.min(ly, z + 1); for (let a = 0; a < N; a++) { left += d([P(a, N, z), P(a + 1, N, z), P(a + 1, N, t), P(a, N, t)]); right += d([P(N, a, z), P(N, a + 1, z), P(N, a + 1, t), P(N, a, t)]); } }
        const fL = [P(0, N, 0), P(N, N, 0), P(N, N, ly), P(0, N, ly)], fR = [P(N, N, 0), P(N, 0, 0), P(N, 0, ly), P(N, N, ly)], fT = [P(0, 0, ly), P(N, 0, ly), P(N, N, ly), P(0, N, ly)];
        const o = { c: D, w: grid, op: go };
        return [fT, fL, fR].map((f, i) => h.poly(f, { fill: L }) + (i ? h.poly(f, { fill: D, op: i === 1 ? 0.3 : 0.55 }) : '')).join('') + h.path(top, o) + h.path(left, o) + h.path(right, o) + [fL, fR, fT].map(f => h.poly(f, { c: C.ink, w: 3 })).join('');
      };
      const one = (ox, oy, u, L, D) => { const k = K * u, e = { c: C.ink, w: 3 };   // 一個小正方體
        return h.poly([[ox, oy - u], [ox + k, oy - u / 2], [ox, oy], [ox - k, oy - u / 2]], Object.assign({ fill: L }, e)) + h.poly([[ox - k, oy - u / 2], [ox, oy], [ox, oy + u], [ox - k, oy + u / 2]], Object.assign({ fill: D }, e)) + h.poly([[ox + k, oy - u / 2], [ox, oy], [ox, oy + u], [ox + k, oy + u / 2]], Object.assign({ fill: D }, e)); };
      const ant = (x, y, z) => h.g(1, h.path('M-9 -8L-14 0M0 -8V0M9 -8L14 0M17 -14Q20 -24 27 -24', { c: C.ink, w: 3 }) + h.circ(-13, -11, 8) + h.circ(0, -11, 6) + h.circ(13, -13, 8) + h.circ(16, -15, 2, { fill: C.paper }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z})`);
      let s = h.band(-20, C.priL);

      // 線和面：線走出來以後，搬去當正方形的邊
      if (v.sc <= 0) {
        const len = N * on(v.len, 1.2, 8.4), q = ez(on(v.sq, 0, 0.4)), out = 1 - 8 * v.sq, z = lerp(Z, 1, q), lx = lerp(54, SX, q), y = lerp(228, SY + N * U, q);
        const H0 = lerp(18, 12, q), seg = x => h.rect(x, 0, U, H0, { fill: C.pri, c: C.ink, w: 1.5 });
        let ten = ''; for (let i = 0; i < N; i++) if (len > i) ten += h.rect(i * U, 0, U * c1(len - i), H0, { fill: C.pri, c: C.ink, w: 1.5 });
        if (!v.sq) s += h.g(1, seg(0), `translate(54 92) scale(${Z})`) + T(82, 74, '1 公分', 38) + ant(54 + len * U * Z, 229, 1.7) + h.pop(320, 316, on(v.len, 8.6, 9.2), tx('10 公分', 44)) + h.pop(440, 120, on(v.len, 9.2, 10), tx('10 倍長', 60, C.pri));
        if (q >= 1) ten = h.rect(0, 0, N * U, 12, { fill: C.pri, c: C.ink, w: 3 });   // 到位以後就是正方形的一條邊
        s += h.g(1, ten, `translate(${lx.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)})`);
        if (v.sq > 0) {
          const n = v.cells <= N ? N * on(v.sq, 0.5, 0.86) : lerp(N, N * N, on(v.cells, 13, 82)), R = Math.round(n);
          s += h.rect(SX, SY, U * N, U * N, { fill: C.paper, c: C.mute, w: 3, dash: '8 7', op: q });
          for (let i = 0; i < R; i++) s += h.rect(SX + (i % N) * U, SY + (N - 1 - Math.floor(i / N)) * U, U, U, { fill: i ? C.blueL : C.pri, c: C.blue, w: 1.5 });
          s += h.g(on(v.sq, 0.2, 0.4), h.rect(56, 38, U, U, { fill: C.pri, c: C.ink, w: 3 }) + ant(70, 37, 0.9) + T(70, 104, '1 公分')) + h.g(q, T(292, 346, '10 公分') + T(SX - 10, 190, '10 公分', 34, C.ink, 'end'));
          const more = v.cells > N;
          s += h.g(more ? 1 - on(v.cells, 10, 16) : 1, h.pop(540, 130, on(v.sq, 0.88, 1), tx('10 個', 48, C.blue)) + h.pop(540, 200, on(v.sq, 0.94, 1), tx('10 倍？', 44)));
          s += h.pop(540, 90, on(v.cells, 83, 88), tx('10×10', 44)) + h.pop(540, 152, on(v.cells, 87, 92), tx('100 個', 48, C.blue)) + h.pop(540, 236, on(v.cells, 92, 96), tx('面積', 40)) + h.pop(540, 290, on(v.cells, 95, 100), tx('100 倍', 54, C.blue));
        }
      }

      // 體：正方形躺平，變成最下面一層，再一層一層往上疊
      const u = 16, ox = 300, oy = 190, P = (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u];
      const M = q => 'M' + q.map(p => p.map(Math.round).join(' ')).join('L');
      const frame = h.path(M([P(0, N, 0), P(0, N, N), P(0, 0, N), P(N, 0, N), P(N, 0, 0)]) + M([P(0, N, N), P(N, N, N), P(N, 0, N)]) + M([P(N, N, N), P(N, N, 0)]), { c: C.mute, w: 3, dash: '8 7' });
      const dims = (t, y) => T(150, 350, t) + T(452, 350, t) + T(150, y || 200, t, 34, C.ink, 'end'), unit = (c, d, t) => one(70, 46, u, c, d) + T(70, 104, t);
      if (v.sc > 0 && (v.sc < 1 || scene(1) > 0.01)) {
        const f = ez(on(v.sc, 0.04, 0.46)), lie = on(v.sc, 0.46, 0.58), ly = lerp(1, N, on(v.ly, 1.3, 8.4)); let o = '';
        if (v.sc < 0.58) {
          const at = (x, y) => h.mix([SX + x * U, SY + y * U], P(x, y, lie), f); let d = '';
          for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) d += 'M' + [at(a, b), at(a + 1, b), at(a + 1, b + 1), at(a, b + 1)].map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
          const e = [at(0, 0), at(N, 0), at(N, N), at(0, N)];
          o += h.poly(e, { fill: C.blueL }) + h.poly(e, { fill: C.okL, op: f }) + h.path(d, { c: C.blue, w: 1.5, op: 1 - f }) + h.path(d, { c: C.ok, w: 1.5, op: f }) + h.poly(e, { c: C.ink, w: 3 });
        } else o += h.g(on(v.sc, 0.58, 0.72), frame) + cube(ox, oy, u, ly, C.okL, C.ok, 1.2);
        o += unit(C.priL, C.pri, '1 公分') + ant(70, 31, 0.8) + h.g(on(v.sc, 0.6, 0.72), dims('10 公分'));
        o += h.g(1 - on(v.ly, 1, 1.4), h.pop(520, 48, on(v.sc, 0.74, 0.84), tx('10×10', 42)) + h.pop(540, 220, on(v.sc, 0.84, 1), tx('100 個', 48, C.ok)));
        if (v.ly > 1.4) o += T(540, 150, Math.floor(ly + 0.001) + ' 層', 44) + h.pop(504, 46, on(v.ly, 8.6, 9), tx('100×10＝1,000', 34)) + h.pop(540, 222, on(v.ly, 9.1, 9.5), tx('體積', 40)) + h.pop(540, 278, on(v.ly, 9.4, 10), tx('1,000 倍', 46, C.ok));
        s += h.g(v.sc < 1 ? 1 : scene(1), o);
      }

      // 整理：幾個方向，就乘幾次 10
      if (v.sc > 1 && scene(2) > 0.01) {
        let a = '', b = ''; for (let i = 0; i < N; i++) a += h.rect(i * 10, 0, 10, 10, { fill: C.pri, c: C.ink, w: 1.5 });
        for (let i = 0; i < N * N; i++) b += h.rect((i % N) * 10, Math.floor(i / N) * 10, 10, 10, { fill: C.blueL, c: C.blue, w: 1 });
        const ar = (p, q, t) => t > 0 ? h.arrow(p, h.mix(p, q, ez(t)), { c: C.no, w: 7, s: 18 }) : '', t = (i, j) => on(v.sum, 0.24 + i * 0.24 + j * 0.06, 0.32 + i * 0.24 + j * 0.06);
        let o = h.g(1, a, 'translate(48 108) scale(1.3)') + h.g(1, b, 'translate(255 42) scale(1.3)') + h.rect(255, 42, 130, 130, { c: C.ink, w: 3 }) + cube(530, 100, 7.4, N, C.okL, C.ok, 0.8);
        const Q = (x, y, z) => [530 + (x - y) * K * 7.4, 100 + (x + y) * 3.7 - z * 7.4];
        o += ar([48, 142], [178, 142], t(0, 0)) + ar([255, 190], [385, 190], t(1, 0)) + ar([238, 172], [238, 42], t(1, 1));
        const q = (p, d) => [p[0] + d[0], p[1] + d[1]];
        o += ar(q(Q(0, N, 0), [-6, 13]), q(Q(N, N, 0), [-6, 13]), t(2, 0)) + ar(q(Q(N, N, 0), [8, 13]), q(Q(N, 0, 0), [8, 13]), t(2, 1)) + ar(q(Q(0, N, 0), [-15, 0]), q(Q(0, N, N), [-15, 0]), t(2, 2));
        [[113, '1 個方向', '10', '10 倍', C.pri], [320, '2 個方向', '10×10', '100 倍', C.blue], [530, '3 個方向', '10×10×10', '1,000 倍', C.ok]].forEach(([x, d, m, r, c], i) => { const k = 0.24 + i * 0.24; o += h.pop(x, 244, on(v.sum, k + 0.08, k + 0.16), tx(d, 36)) + h.pop(x, 294, on(v.sum, k + 0.14, k + 0.2), tx(m, 36)) + h.pop(x, 350, on(v.sum, k + 0.18, k + 0.26), tx(r, 44, c)); });
        s += h.g(scene(2), o);
      }

      // 1 公升的水倒進邊長 10 公分的盒子
      if (v.sc > 2 && scene(3) > 0.01) {
        const pour = on(v.lt, 0.34, 0.74), tip = ez(on(v.lt, 0.22, 0.34)) * (1 - ez(on(v.lt, 0.76, 0.86))), lv = N * pour; let o = frame;
        if (lv > 0.05) o += cube(ox, oy, u, lv, C.blueL, C.blue, 1.2, on(v.lt, 0.76, 0.86));
        if (pour > 0 && pour < 1) o += h.path(`M${ox + 126} 108Q${ox + 48} 84 ${ox + 34} ${oy + 80 - lv * u}`, { c: C.blue, w: 12 });
        // 水瓶：瓶裡的水剛好倒完
        o += h.g(1, h.path('M-42 -44H42V44Q42 56 30 56H-30Q-42 56 -42 44Z', { fill: C.paper, c: C.ink, w: 4 }) + h.rect(-38, lerp(-26, 52, pour), 76, lerp(78, 0, pour), { fill: C.blue, op: 0.55, rx: 6 }) + h.path('M42 -24Q70 -24 70 4T42 32', { c: C.ink, w: 7 }), `translate(${lerp(540, 480, tip).toFixed(1)} ${lerp(84, 78, tip).toFixed(1)}) rotate(${(-78 * tip).toFixed(1)})`);
        o += dims('10 公分') + h.pop(545, 196, on(v.lt, 0.2, 0.3), tx('1 公升', 46, C.blue)) + h.pop(545, 250, on(v.lt, 0.86, 0.94), tx('＝1,000', 44)) + h.pop(545, 300, on(v.lt, 0.92, 1), tx('立方公分', 38));
        s += h.g(scene(3), o);
      }

      // 公畝和公頃：一塊田排成 100 塊
      if (v.sc > 3 && scene(4) > 0.01) {
        const n = Math.round(N * N * on(v.ha, 0.34, 0.8)); let o = h.rect(SX, SY, U * N, U * N, { fill: C.paper, c: C.mute, w: 3, dash: '8 7' }), leaf = '';
        for (let i = 0; i < n; i++) { const x = SX + (i % N) * U, y = SY + (N - 1 - Math.floor(i / N)) * U; o += h.rect(x, y, U, U, { fill: i ? C.okL : C.ok, c: C.ok, w: 1.5 }); if (i) leaf += `M${x + 14} ${y + 21}V${y + 13}M${x + 7} ${y + 8}Q${x + 9} ${y + 14} ${x + 14} ${y + 14}Q${x + 19} ${y + 14} ${x + 21} ${y + 8}`; }
        o += h.path(leaf, { c: C.ok, w: 2.5 }) + (n > 99 ? h.rect(SX, SY, U * N, U * N, { c: C.ink, w: 4 }) : '') + h.rect(56, 16, U, U, { fill: C.ok, c: C.ink, w: 3 }) + T(70, 82, '1 公畝', 34, C.ok) + T(70, 122, '10 公尺', 32);
        o += T(292, 346, '100 公尺') + T(SX - 6, 250, '100 公尺', 32, C.ink, 'end') + h.pop(540, 130, on(v.ha, 0.26, 0.36), tx('1 公頃', 48, C.ok)) + h.pop(540, 200, on(v.ha, 0.84, 1), tx('100 公畝', 44));
        s += h.g(scene(4), o);
      }

      // 1 立方公尺：先不畫格線，圈裡的點照真的比例（邊長是大正方體的 1/100）；下一步才切成 1,000 個 1 公升
      if (v.sc > 4) {
        let o = cube(ox, oy, u, N, C.purL, C.pur, 1.2, on(v.m4, 0.26, 0.38)) + dims('100 公分', 256);
        const m = 1 - 16 * v.m4, fly = ez(on(v.m4, 0.4, 0.54)), c = P(N, N, N);
        o += h.g(m, h.line(92, 68, 112, 88, { w: 12 }) + h.circ(70, 46, 32, { fill: C.paper, c: C.ink, w: 6 }) + h.circ(70, 46, N * u / 100, { fill: C.ink }) + T(70, 124, '1 公分') + h.pop(500, 46, on(v.m3, 0.3, 0.45), tx('1 公尺＝100 公分', 32)) + h.pop(540, 190, on(v.m3, 0.5, 0.68), tx('100 倍', 54, C.pur)) + h.pop(541, 256, on(v.m3, 0.78, 1), tx('不是 10 倍', 36, C.no)));
        if (fly > 0) o += one(lerp(c[0], 70, fly), lerp(c[1], 46, fly), u, C.blueL, C.blue) + h.pop(70, 104, on(v.m4, 0.54, 0.6), tx('1 公升', 34, C.blue)) + h.pop(70, 144, on(v.m4, 0.6, 0.66), tx('＝1,000', 34)) + h.pop(74, 182, on(v.m4, 0.62, 0.68), tx('立方公分', 32));   // 其中一格就是剛才的 1 公升
        o += h.g(1 - on(v.m4, 0.68, 0.71), h.pop(508, 46, on(v.m4, 0.06, 0.13), tx('100×100×100', 34)));   // 切成 1,000 格以後，改用格數算
        o += h.pop(542, 96, on(v.m4, 0.72, 0.78), tx('1,000 個', 42, C.blue)) + h.pop(542, 190, on(v.m4, 0.87, 0.93), tx('1,000,000', 38, C.pur)) + h.pop(542, 240, on(v.m4, 0.93, 1), tx('立方公分', 38));
        s += h.g(scene(5), o);
      }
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
