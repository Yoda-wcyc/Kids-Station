/* anim/P.js — 🎬 P 表面積：三組對面（五下單元七）：L 那個 5×3×4 的盒子剪開攤平，6 個面兩兩一樣大：(15＋20＋12)×2＝94；再摺回去，跟體積 60 比一比。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const L = 5, W = 3, T = 4, AR = { a: L * W, b: L * T, c: W * T }, HALF = AR.a + AR.b + AR.c, SA = HALF * 2, V = L * W * T;
  const R = Math.PI / 180, K = Math.sqrt(3) / 2, OX = 208, OY = 190, U = 36, NU = 25;   // OX、OY、U 跟 L 一樣，所以盒子跟 L 畫在同一個位置；攤平後一格 NU
  // 6 個面在空間裡的位置：f＝0 是盒子，f＝1 是攤平（下面不動，其他面沿著邊往外翻 90 度；上面接在後面的邊上，再多翻 90 度）
  // {n 名字, g 哪一對, see 從 L 那個角看得到嗎, p 四個頂點, a×b 兩邊幾格}
  function faces(f) {
    const s = Math.sin(90 * f * R), c = Math.cos(90 * f * R), s2 = Math.sin(180 * f * R), c2 = Math.cos(180 * f * R);
    const F = (n, g, see, o, A, a, B, b) => { const at = (i, j) => [0, 1, 2].map(k => o[k] + A[k] * i + B[k] * j); return { n, g, see, a, b, at, p: [at(0, 0), at(a, 0), at(a, b), at(0, b)] }; };
    return [
      F('下', 'a', 0, [0, 0, 0], [1, 0, 0], L, [0, 1, 0], W), F('後', 'b', 0, [0, 0, 0], [1, 0, 0], L, [0, -s, c], T), F('左', 'c', 0, [0, 0, 0], [0, 1, 0], W, [-s, 0, c], T),
      F('前', 'b', 1, [0, W, 0], [1, 0, 0], L, [0, s, c], T), F('右', 'c', 1, [L, 0, 0], [0, 1, 0], W, [s, 0, c], T), F('上', 'a', 1, [0, -s * T, c * T], [1, 0, 0], L, [0, c2, s2], W)
    ];
  }
  const S = {
    id: 'P', title: '表面積：三組對面', icon: '📦', H: 404,
    key: { l: L, w: W, h: T, area: AR, half: HALF, sa: SA, vol: V, faces },   // test 一格一格數、把展開圖摺回去
    v0: { in: 0, col: 0, thru: 0, un: 0, r1: 0, r2: 0, r3: 0, r6: 0, a: 0, b: 0, c: 0, da: 1, db: 1, dc: 1, half: 0, x2: 0, sum: 0, cube: 0 },
    steps: [
      { t: '這是「體積」那段的盒子，外面全部貼滿色紙，要多大？把外面所有面的面積加起來，就是表面積。', v: { in: 1, r1: 1 } },
      { t: '從一個角看過去，只看得到 3 個面：上面、前面、右面。', v: { col: 1, r1: 0, r2: 1 } },
      { t: '小心！後面還躲著 3 個面：下面、後面、左面，一共 6 個面。', v: { thru: 1, r3: 1 }, ms: 1400 },
      { t: '沿著邊剪開，攤平看看。6 個面都躺平了，一個都沒少。', v: { thru: 0, un: 1, r2: 0, r3: 0, r6: 1 }, ms: 3600 },
      { t: '上面和下面是一對，一樣大：長×寬＝5×3＝15 平方公分。', v: { a: 1, r6: 0, db: 0.3, dc: 0.3 } },
      { t: '前面和後面是一對，一樣大：長×高＝5×4＝20 平方公分。', v: { b: 1, da: 0.3, db: 1 } },
      { t: '左面和右面是一對，一樣大：寬×高＝3×4＝12 平方公分。', v: { c: 1, db: 0.3, dc: 1 } },
      { t: '三種面各算一個，15＋20＋12＝47，只有一半。每種都有 2 個，要再乘 2：47×2＝94。', v: { half: 1, x2: 1, da: 1, db: 1 }, ms: 1400 },
      { t: '摺回去，剛好又包成原來的盒子。所以表面積是 94 平方公分。', v: { un: 0, sum: 1 }, ms: 3600 },
      { t: '不要跟體積搞混！表面積算外面的 6 個面，用平方公分；體積算裡面裝了幾個積木，用立方公分。', v: { thru: 1, cube: 1 }, ms: 1600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, lerp = h.lerp;
      const COL = { a: [C.blueL, C.blue], b: [C.okL, C.ok], c: [C.priL, C.pri] }, DIM = { a: v.da, b: v.db, c: v.dc };
      // 鏡頭：等角（跟 L 同一個角度）慢慢轉到正上方；大小和位置跟著變，不會跑出畫面
      const fs = faces(c1(v.un * 1.5)), cam = c1(v.un * 1.5 - 0.5), az = lerp(45, 0, cam) * R, el = lerp(Math.asin(1 / Math.sqrt(3)), Math.PI / 2, cam);
      const raw = ([x, y, z]) => [x * Math.cos(az) - y * Math.sin(az), (x * Math.sin(az) + y * Math.cos(az)) * Math.sin(el) - z * Math.cos(el)];
      const near = ([x, y, z]) => (x * Math.sin(az) + y * Math.cos(az)) * Math.cos(el) + z * Math.sin(el);
      const all = [].concat(...fs.map(q => q.p.map(raw))), xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const cx = lerp(OX + (L - W) * K * U / 2, 190, v.un), cy = lerp(OY + (L + W - 2 * T) * U / 4, 211, v.un);
      const k = Math.min(lerp(U * K / Math.SQRT1_2, NU, v.un), Math.min(350, 2 * (385 - cx)) / (x1 - x0), 352 / (y1 - y0));
      const P = p => { const q = raw(p); return [cx + (q[0] - (x0 + x1) / 2) * k, cy + (q[1] - (y0 + y1) / 2) * k]; };
      const seg = (p, q, o) => { p = P(p); q = P(q); return h.line(p[0], p[1], q[0], q[1], o); };
      const mid = q => [0, 1, 2].map(i => (q.p[0][i] + q.p[2][i]) / 2);
      const flat = c1(v.un * 8 - 7), shut = c1(1 - v.un * 8), fl = c1(v.un * 4 - 3), sh = c1(1 - v.un * 5);   // 翻到一半時先不標字，免得字飄在外面
      let s = '', tx = '';

      // 6 個面：由遠到近畫。每一面有 1 公分的格子，可以自己數
      const paint = q => {
        const gl = { c: COL[q.g][1], w: 1.2, op: 0.6 }, pts = q.p.map(P);
        let g = h.poly(pts, { fill: C.paper }) + h.poly(pts, { fill: COL[q.g][0], op: v.col });
        for (let i = 1; i < q.a; i++) g += seg(q.at(i, 0), q.at(i, q.b), gl);
        for (let j = 1; j < q.b; j++) g += seg(q.at(0, j), q.at(q.a, j), gl);
        return h.g(DIM[q.g] * (q.see ? lerp(1, 0.12, v.thru) : 1), g) + h.poly(pts, { c: C.ink, w: 2.5, op: DIM[q.g] });
      };
      const label = q => {   // 面的名字；算過以後下面多一行面積（變透明時，後、左的字讓開前面的粗邊；輪到別的面時只有底色變淡，字不變淡才看得清楚）
        const m = P(q.see ? mid(q) : q.at(q.a / 2, q.b / 2 + (q.n === '後' ? 1 : q.n === '左' ? -1 : 0) * (1 - fl))), ar = v[q.g], op = v.in * v.col * Math.max(sh * (q.see ? c1(1 - v.thru * 2) : c1(v.thru * 2 - 1) * (1 - c1(v.cube * 2))), fl);
        return h.g(op, h.rect(m[0] - 24, m[1] - lerp(17, 33, ar), 48, lerp(34, 66, ar), { fill: COL[q.g][0], rx: 8, op: DIM[q.g] }) + h.text(m[0], m[1] + lerp(9, -8, ar), q.n, { size: 24 }) + h.text(m[0], m[1] + 26, AR[q.g], { size: 26, op: ar }));
      };
      fs.slice().sort((p, q) => near(mid(p)) - near(mid(q))).forEach((q, i) => {
        if (i === 3 && v.cube > 0.01) {   // 最後一步：裡面裝滿 1 立方公分的積木（後面 3 個面和前面 3 個面中間）
          let b = '';
          const f = (p, d) => { b += h.poly(p.map(P), { fill: C.purL, c: C.pur, w: 1.5 }) + h.poly(p.map(P), { fill: C.pur, op: d }); };
          for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) f([[x, y, T], [x + 1, y, T], [x + 1, y + 1, T], [x, y + 1, T]], 0);
          for (let z = 0; z < T; z++) { for (let x = 0; x < L; x++) f([[x, W, z], [x + 1, W, z], [x + 1, W, z + 1], [x, W, z + 1]], 0.2); for (let y = 0; y < W; y++) f([[L, y, z], [L, y + 1, z], [L, y + 1, z + 1], [L, y, z + 1]], 0.4); }
          s += h.g(v.cube, b);
        }
        s += paint(q); tx += label(q);
      });
      s = h.g(v.in, s) + tx;

      // 長、寬、高：盒子的時候跟 L 放同一個位置；攤平後標在展開圖旁邊
      s += h.g(v.in * shut, h.text(OX - 104, OY - 12, '高 4 公分', { size: 24, anchor: 'end' }) + h.text(OX - 78, OY + 146, '長 5 公分', { size: 24 }) + h.text(OX + 168, OY + 146, '寬 3 公分', { size: 24 }));
      s += h.g(flat, h.text(190, 28, '長 5 公分', { size: 24 }) + h.text(262, 82, '寬 3 公分', { size: 24, anchor: 'start' }) + h.text(262, 169, '高 4 公分', { size: 24, anchor: 'start' }));

      // 右邊的紀錄
      const card = (y, t, c, op) => h.g(op, h.rect(395, y, 230, 48, { fill: c[0], c: c[1], rx: 10 }) + h.text(510, y + 33, t, { size: 25 })), PUR = [C.purL, C.pur];
      s += h.g(c1(v.r1 * 2 - 1), h.text(510, 130, '表面積', { size: 34 }) + h.text(510, 178, '外面所有的面', { size: 26 }) + h.text(510, 214, '面積加起來', { size: 26 }));
      s += card(130, '看得到 3 個面', COL.a, c1(v.r2 * 3 - 2)) + card(190, '躲起來 3 個面', PUR, c1(v.r3 * 3 - 2)) + h.text(510, 282, '3＋3＝6 個面', { size: 28, op: c1(v.r3 * 3 - 2) });
      s += h.g(c1(v.r6 * 3 - 2), h.text(510, 190, '攤平後', { size: 28 }) + h.text(510, 232, '有 6 個面', { size: 32 }));
      s += h.g(c1(1 - v.cube * 2), card(28, '上、下 5×3＝15', COL.a, v.a) + card(84, '前、後 5×4＝20', COL.b, v.b) + card(140, '左、右 3×4＝12', COL.c, v.c) +
        h.text(510, 228, '15＋20＋12＝47', { size: 28, op: v.half }) + h.g(v.x2, h.text(510, 270, '47×2＝94', { size: 32 }) + h.text(510, 310, '94 平方公分', { size: 30 })));
      const big = (y, a, b, c) => h.rect(395, y, 230, 112, { fill: c[0], c: c[1], rx: 12 }) + h.text(510, y + 42, a, { size: 25 }) + h.text(510, y + 88, b, { size: 30 });
      s += h.g(c1(v.cube * 2 - 1), big(40, '表面積：外面', '94 平方公分', COL.a) + big(172, '體積：裡面', '60 立方公分', PUR));
      s += h.g(c1(v.sum * 4 - 3), h.rect(40, 352, 560, 46, { fill: C.priL, c: C.pri, rx: 12 }) + h.text(320, 384, '表面積＝(長×寬＋長×高＋寬×高)×2', { size: 26 }));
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
