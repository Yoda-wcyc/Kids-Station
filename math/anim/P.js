/* anim/P.js — 🎬 P 表面積：三組對面（五下單元七）：L 那個 5×3×4 的盒子剪開攤平，6 個面兩兩一樣大：(15＋20＋12)×2＝94；再摺回去，跟體積 60 比一比。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：桌上的盒子貼色紙 → 剪刀沿邊剪 → 攤平 → 一對一對抽出來疊著比 → 摺回去。對面同一色。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const L = 5, W = 3, T = 4, AR = { a: L * W, b: L * T, c: W * T }, HALF = AR.a + AR.b + AR.c, SA = HALF * 2, V = L * W * T;
  const R = Math.PI / 180, K = Math.sqrt(3) / 2, OX = 208, OY = 190, U = 36, NU = 25;   // 盒子一格 U，攤平後一格 NU
  // 6 個面在空間裡的位置：f＝0 是盒子，f＝1 是攤平（下面不動，其他面沿著邊往外翻 90 度；上面接在後面的邊上，再多翻 90 度）
  // {n 名字, g 哪一對, see 從這個角看得到嗎, p 四個頂點, a×b 兩邊幾格}
  function faces(f) {
    const s = Math.sin(90 * f * R), c = Math.cos(90 * f * R), s2 = Math.sin(180 * f * R), c2 = Math.cos(180 * f * R);
    const F = (n, g, see, o, A, a, B, b) => { const at = (i, j) => [0, 1, 2].map(k => o[k] + A[k] * i + B[k] * j); return { n, g, see, a, b, at, p: [at(0, 0), at(a, 0), at(a, b), at(0, b)] }; };
    return [
      F('下', 'a', 0, [0, 0, 0], [1, 0, 0], L, [0, 1, 0], W), F('後', 'b', 0, [0, 0, 0], [1, 0, 0], L, [0, -s, c], T), F('左', 'c', 0, [0, 0, 0], [0, 1, 0], W, [-s, 0, c], T),
      F('前', 'b', 1, [0, W, 0], [1, 0, 0], L, [0, s, c], T), F('右', 'c', 1, [L, 0, 0], [0, 1, 0], W, [s, 0, c], T), F('上', 'a', 1, [0, -s * T, c * T], [1, 0, 0], L, [0, c2, s2], W)
    ];
  }
  const NET = faces(1), CUT = [[0, 0, T], [0, W, T], [L, W, T], [L, 0, T], [L, 0, 0]];   // 剪刀走的邊
  const S = {
    id: 'P', title: '表面積：三組對面', icon: '📦', H: 384, look: 2,
    key: { l: L, w: W, h: T, area: AR, half: HALF, sa: SA, vol: V, faces },   // test 一格一格數、把展開圖摺回去
    v0: { in: 0, col: 0, thru: 0, cut: 0, un: 0, a: 0, b: 0, c: 0, half: 0, sum: 0, cube: 0 },   // thru：0→1 變透明、→2 變回來、→3 再變透明
    steps: [
      { t: '這是「體積」那段的盒子，外面全部貼滿色紙，要多大？把外面所有面的面積加起來，就是表面積。', v: { in: 1 }, ms: 1300, lin: ['in'] },
      { t: '從一個角看過去，只看得到 3 個面：上面、前面、右面。', v: { col: 1 }, ms: 2800, lin: ['col'] },
      { t: '小心！後面還躲著 3 個面：下面、後面、左面，一共 6 個面。', v: { thru: 1 }, ms: 2000, lin: ['thru'] },
      { t: '沿著邊剪開，攤平看看。6 個面都躺平了，一個都沒少。', v: { thru: 2, cut: 1, un: 1 }, ms: 4600, lin: ['thru', 'cut', 'un'] },
      { t: '上面和下面是一對，一樣大：長×寬＝5×3＝15 平方公分。', v: { a: 1 }, ms: 2600, lin: ['a'] },
      { t: '前面和後面是一對，一樣大：長×高＝5×4＝20 平方公分。', v: { b: 1 }, ms: 2600, lin: ['b'] },
      { t: '左面和右面是一對，一樣大：寬×高＝3×4＝12 平方公分。', v: { c: 1 }, ms: 2600, lin: ['c'] },
      { t: '三種面各算一個，15＋20＋12＝47，只有一半。每種都有 2 個，要再乘 2：47×2＝94。', v: { half: 1 }, ms: 3600, lin: ['half'] },
      { t: '摺回去，剛好又包成原來的盒子。所以表面積是 94 平方公分。', v: { un: 0, sum: 1 }, ms: 3600, lin: ['un', 'sum'] },
      { t: '不要跟體積搞混！表面積算外面的 6 個面，用平方公分；體積算裡面裝了幾個積木，用立方公分。', v: { thru: 3, cube: 1 }, ms: 3000, lin: ['thru', 'cube'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, lerp = h.lerp, on = (x, a, b) => c1((x - a) / (b - a)), E = t => t * t * (3 - 2 * t);
      const COL = { a: [C.blueL, C.blue], b: [C.okL, C.ok], c: [C.priL, C.pri] }, tx = (s, size, fill) => h.text(0, 0, s, { size, fill });
      // 鏡頭：等角慢慢轉到正上方；大小和位置跟著變，不會跑出畫面
      const w = on(v.un, 0.3, 0.94), fs = faces(E(c1(w * 1.5))), cam = E(c1(w * 1.5 - 0.5)), az = lerp(45, 0, cam) * R, el = lerp(Math.asin(1 / Math.sqrt(3)), Math.PI / 2, cam);
      const raw = ([x, y, z]) => [x * Math.cos(az) - y * Math.sin(az), (x * Math.sin(az) + y * Math.cos(az)) * Math.sin(el) - z * Math.cos(el)];
      const near = ([x, y, z]) => (x * Math.sin(az) + y * Math.cos(az)) * Math.cos(el) + z * Math.sin(el);
      const all = [].concat(...fs.map(q => q.p.map(raw))), xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const cx = lerp(OX + (L - W) * K * U / 2, 190, w), cy = lerp(OY + (L + W - 2 * T) * U / 4, 211, w), k = Math.min(lerp(U * K / Math.SQRT1_2, NU, w), 340 / (x1 - x0), 352 / (y1 - y0));
      const P = p => { const q = raw(p); return [cx + (q[0] - (x0 + x1) / 2) * k, cy + (q[1] - (y0 + y1) / 2) * k]; };
      const z = lerp(1.08, 1, w), gx = lerp(186, 172, w) - cx * z, gy = 192 - cy * z, IN = (x, y) => [(x - gx) / z, (y - gy) / z];   // 整組再搬到左半邊；IN＝畫面上的點換回組裡
      const mid = q => [0, 1, 2].map(i => (q.p[0][i] + q.p[2][i]) / 2);
      const tr = v.thru <= 1 ? on(v.thru, 0, 0.35) : v.thru <= 2 ? 1 - on(v.thru, 1, 1.08) : on(v.thru, 2, 2.2), box = 1 - on(v.un, 0, 0.05), flat = on(v.un, 0.94, 1);
      const bump = on(v.half, 0, 0.12) * (1 - on(v.half, 0.48, 0.56));   // 算 47 的時候，每種只亮一個
      const now = v.half > 0 ? '' : v.c > 0 ? 'c' : v.b > 0 ? 'b' : v.a > 0 ? 'a' : '', dim = q => (now && now !== q.g ? 0.55 : 1) * (q.see ? 1 : 1 - 0.45 * bump), done = { a: on(v.a, 0.72, 0.9), b: on(v.b, 0.72, 0.9), c: on(v.c, 0.72, 0.9) };

      // 一張有格子的色紙，四個角給定；1 公分一格
      const sheet = (p, a, b, g, op) => {
        const at = (i, j) => h.mix(h.mix(p[0], p[1], i / a), h.mix(p[3], p[2], i / a), j / b), gl = { c: COL[g][1], w: 1.5, op: 0.7 };
        let s = h.poly(p, { fill: COL[g][0] });
        for (let i = 1; i < a; i++) s += h.seg(at(i, 0), at(i, b), gl);
        for (let j = 1; j < b; j++) s += h.seg(at(0, j), at(a, j), gl);
        return h.g(op, s);
      };
      const flatSheet = (x, y, a, b, g) => { const X = a * NU / 2, Y = b * NU / 2, p = [[x - X, y - Y], [x + X, y - Y], [x + X, y + Y], [x - X, y + Y]]; return sheet(p, a, b, g) + h.rect(x - X, y - Y, 2 * X, 2 * Y, { c: C.ink, w: 3 }); };

      // 桌子：攤平時變成從正上方看，整張都是桌面
      let s = h.band(lerp(214, -20, cam), C.purL), tags = '', g = ''; const fly = ['', '', ''];
      const SEE = ['上', '前', '右'], stick = q => q.see ? E(on(v.col, 0.06 + SEE.indexOf(q.n) * 0.26, 0.28 + SEE.indexOf(q.n) * 0.26)) : on(v.col, 0, 0.01);
      const paint = q => {
        const pts = q.p.map(P), st = stick(q); let o = h.poly(pts, { fill: C.paper });
        if (st >= 1) o += sheet(pts, q.a, q.b, q.g, dim(q));
        else if (q.see) { const i = SEE.indexOf(q.n), X = q.a * 14, Y = q.b * 14, x = 500 + i * 16, y = 250 - i * 16, m = [[x - X, y - Y], [x + X, y - Y], [x + X, y + Y], [x - X, y + Y]].map((p, j) => h.mix(IN(...p), pts[j], st)); fly[i] = h.g(on(v.in, 0.45 - i * 0.15, 0.6 - i * 0.15), sheet(m, q.a, q.b, q.g) + h.path('M' + m.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z', { c: C.ink, w: 3 })); }
        return h.g(q.see && (v.thru <= 2 || q.n === '前') ? lerp(1, 0.12, tr) : 1, o) + h.poly(pts, { c: C.ink, w: 2.5 });
      };
      const label = q => {   // 名字；攤平算過以後旁邊多出面積
        const m = P(q.see || flat ? mid(q) : q.at(q.a / 2, q.b / 2 + (q.n === '後' ? 0.9 : q.n === '左' ? -1 : 0))), i = ['下', '後', '左'].indexOf(q.n), d = done[q.g];
        const p = flat ? on(flat, 0, 1) : q.see ? on(stick(q), 0.9, 1) * box * (v.thru > 2 && q.n !== '前' ? 1 : 1 - on(tr, 0, 0.3)) : v.thru <= 1 ? on(v.thru, 0.3 + i * 0.15, 0.42 + i * 0.15) : 0;
        return h.pop(m[0] - 24 * (flat ? E(d) : 0), m[1] + 12, p, tx(q.n, 34)) + (flat ? h.pop(m[0] + 20, m[1] + 12, d, tx(AR[q.g], 34, COL[q.g][1])) : '');
      };
      fs.slice().sort((p, q) => near(mid(p)) - near(mid(q))).forEach((q, i) => {
        if (i === 3 && v.cube > 0.01) for (let zz = 0; zz < T; zz++) {   // 最後一步只有前面變透明，看得到色紙在外、積木在裡；裡面一層一層裝滿 1 立方公分的積木
          const t = E(on(v.cube, 0.12 + zz * 0.14, 0.26 + zz * 0.14)), Z = zz + (1 - t) * (T - 1 - zz); let b = '';
          const f = (p, d) => { b += h.poly(p.map(P), { fill: C.purL, c: C.pur, w: 1.5 }) + h.poly(p.map(P), { fill: C.pur, op: d }); };
          for (let x = 0; x < L; x++) f([[x, W, Z], [x + 1, W, Z], [x + 1, W, Z + 1], [x, W, Z + 1]], 0.35);
          for (let y = 0; y < W; y++) f([[L, y, Z], [L, y + 1, Z], [L, y + 1, Z + 1], [L, y, Z + 1]], 0.55);
          for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) f([[x, y, Z + 1], [x + 1, y, Z + 1], [x + 1, y + 1, Z + 1], [x, y + 1, Z + 1]], 0.12);
          g += h.g(t, b);
        }
        g += paint(q); tags += label(q);
      });
      // 剪刀沿著邊走，走過的邊變紅
      if (v.cut > 0 && v.un < 0.32 && v.cut < 0.32) {
        const far = 15 * on(v.cut, 0.04, 0.27), red = { c: C.no, w: 6 }; let left = far, tip = CUT[0];
        for (let i = 1; i < CUT.length && left > 0; i++) { const n = h.dist(CUT[i - 1], CUT[i]) || T, len = Math.abs(CUT[i][2] - CUT[i - 1][2]) || n, t = Math.min(1, left / len), e = CUT[i].map((q, j) => lerp(CUT[i - 1][j], q, t)); g += h.seg(P(CUT[i - 1]), P(e), red); tip = e; left -= len; }
        [[0, 3], [L, 8]].forEach(([x, st]) => { const t = on(far, st, st + 4); if (t) g += h.seg(P([x, W, T]), P([x, W, T * (1 - t)]), red); });
        const p = P(tip);
        g += h.g(1, h.path('M0 0L30 20M0 0L22 30', { c: C.ink, w: 6 }) + h.circ(40, 24, 10, { fill: C.paper, c: C.no, w: 6 }) + h.circ(26, 40, 10, { fill: C.paper, c: C.no, w: 6 }), `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
      }
      // 一對面各抽一張（從展開圖底下滑出來），疊在右邊比：一樣大
      const SX = 500, SY = 262, DIMS = { a: ['長 5', '寬 3'], b: ['長 5', '高 4'], c: ['高 4', '寬 3'] };
      [['a', v.a, v.b], ['b', v.b, v.c], ['c', v.c, v.half]].forEach(([n, p, next]) => {
        const op = 1 - 6 * next; if (p <= 0 || op <= 0) return; let o = '', q0;
        NET.filter(q => q.g === n).reverse().forEach((q, i) => { const t = E(on(p, i * 0.34, 0.32 + i * 0.34)), m = mid(q), pa = n === 'c' ? [T, W] : [q.a, q.b]; q0 = pa; if (t > 0) o += flatSheet(lerp(172 + (m[0] - 2.5) * NU, SX - i * 9, t), lerp(192 + m[1] * NU, SY - i * 9, t), pa[0], pa[1], n); });
        o += h.pop(SX - 4, SY + q0[1] * NU / 2 + 38, on(p, 0.28, 0.4), tx(DIMS[n][0], 34)) + h.pop(SX - q0[0] * NU / 2 - 46, SY + 8, on(p, 0.28, 0.4), tx(DIMS[n][1], 34));
        s += h.g(op, o);
      });
      s += h.g(1, g + tags + fly.reverse().join(''), `translate(${gx.toFixed(2)} ${gy.toFixed(2)}) scale(${z.toFixed(4)})`);

      // 右邊：一次只講一件事
      const X = 494, chip = (y, t, c, p) => h.pop(X, y, p, h.rect(-134, -24, 268, 48, { fill: c[0], c: c[1], w: 4, rx: 12 }) + h.text(0, 12, t, { size: 33 }));
      s += h.g(1 - 8 * v.col, h.pop(X, 110, on(v.in, 0.6, 1), tx('要多大？', 48)));
      s += h.g(1 - 12 * v.cut, h.pop(X, 100, on(v.col, 0.86, 1), tx('看得到 3 個', 40)) + h.pop(X, 170, on(v.thru, 0.72, 0.84), tx('躲起來 3 個', 40, C.pur)) + h.pop(X, 268, on(v.thru, 0.88, 1), tx('6 個面', 60)));
      s += h.g(1 - 6 * v.a, h.pop(X, 210, flat, tx('6 個面', 60)));
      s += h.g(1 - 8 * v.sum, chip(34, '上、下 5×3＝15', COL.a, on(v.a, 0.8, 1)) + chip(88, '前、後 5×4＝20', COL.b, on(v.b, 0.8, 1)) + chip(142, '左、右 3×4＝12', COL.c, on(v.c, 0.8, 1)) +
        h.pop(X, 220, on(v.half, 0.16, 0.28), tx('15＋20＋12＝47', 34)) + h.pop(X, 288, on(v.half, 0.58, 0.7), tx('47×2＝94', 50)) + h.pop(X, 350, on(v.half, 0.84, 1), tx('94 平方公分', 40)));
      // 摺回去：三種面各 2 個
      s += h.g(1 - 8 * v.cube, [['長×寬', COL.a], ['長×高', COL.b], ['寬×高', COL.c]].map(([t, c], i) => h.pop(450, 62 + i * 60, on(v.sum, 0.2 + i * 0.12, 0.32 + i * 0.12), h.rect(-68, -26, 136, 52, { fill: c[0], c: c[1], w: 4, rx: 12 }) + h.text(0, 13, t, { size: 36 }))).join('') +
        h.g(on(v.sum, 0.56, 0.64), h.path('M530 38Q544 38 544 54V108L554 122L544 136V190Q544 206 530 206', { c: C.ink, w: 4 })) + h.pop(594, 138, on(v.sum, 0.6, 0.72), tx('×2', 46)) + h.pop(X, 292, on(v.sum, 0.86, 1), tx('94 平方公分', 44)));
      s += h.pop(X, 92, on(v.cube, 0.1, 0.25), tx('外面：表面積', 36)) + h.pop(X, 144, on(v.cube, 0.15, 0.3), tx('94 平方公分', 42)) + h.pop(X, 242, on(v.cube, 0.7, 0.82), tx('裡面：體積', 36)) + h.pop(X, 294, on(v.cube, 0.84, 1), tx('60 立方公分', 42, C.pur));
      return s;
    },
    prac: [
      { q: '一個長方體的長 6 公分、寬 4 公分、高 2 公分。它的表面積是多少平方公分？', calc: { f: 'sa', l: 6, w: 4, h: 2 }, fields: [{ suf: '平方公分' }], ans: [88],
        why: '三種面：6×4＝24，6×2＝12，4×2＝8，加起來 44。每種有 2 個，44×2＝88（平方公分）。寫 44 是忘了對面那 3 個面；寫 48 是算成體積了。' },
      { q: '一個長方體盒子長 7 公分、寬 3 公分、高 2 公分。小安把看得到的 3 個面加起來：21＋14＋6＝41，就說表面積是 41 平方公分。他說得對嗎？', calc: { f: 'say', l: 7, w: 3, h: 2 },
        opts: ['對，是 41 平方公分', '不對，是 42 平方公分', '不對，是 82 平方公分'], ans: 2,
        why: '41 只有看得到的 3 個面，後面還有一樣大的 3 個面，所以 41×2＝82（平方公分）。42 是 7×3×2，那是體積，不是表面積。' },
      { q: '一個長方體禮物盒長 8 公分、寬 5 公分、高 4 公分。外面 6 個面都要貼滿包裝紙，不重疊，要用多少包裝紙？', calc: { f: 'wrap', l: 8, w: 5, h: 4 },
        opts: ['8×5×4＝160（立方公分）', '(40＋32＋20)×2＝184（平方公分）', '40＋32＋20＝92（平方公分）'], ans: 1,
        why: '貼外面的面，要算表面積：8×5＝40，8×4＝32，5×4＝20，每種 2 個，92×2＝184（平方公分）。160 是體積，算的是裡面的空間；92 只貼了 3 個面，還有一半沒貼。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.P = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
