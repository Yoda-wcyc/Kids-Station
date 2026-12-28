/* anim/X.js — 🎬 X 數量關係：每多 1 個多幾根（六上單元三）：火柴棒排正方形 4、7、10 根 → 4＋3×(個數－1)；10 個 31 根；倒著算 40 根排 13 個；換成併桌子 6 桌 14 人。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：火柴棒從火柴盒一組一組飛出來排好；第 1 個永遠橘色、多出來的永遠藍色。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const F = 4, INC = 3, N1 = 10, ST = 40, PF = 4, PI = 2, TB = 6;   // 第 1 個 4 根、每多 1 個多 3 根；桌子：1 桌 4 人、每多 1 桌多 2 人
  const at = n => F + INC * (n - 1), N2 = (ST - F) / INC + 1, ppl = n => PF + PI * (n - 1);
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const BX = 320, BY = 230, LINE = 326;   // 火柴盒的中心；下面白色那條的字
  const S = {
    id: 'X', title: '數量關係：每多 1 個多幾根', icon: '🔥', H: 350, look: 2,
    key: { first: F, inc: INC, n1: N1, sum1: at(N1), sticks: ST, n2: N2, pf: PF, pi: PI, tb: TB, people: ppl(TB) },   // test 一根一根數
    v0: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, i: 0, j: 0, k: 0 },   // 一步一個變數，0→1 演完那一步
    steps: [
      { t: '用火柴棒排正方形。第 1 個正方形要 4 根。', v: { a: 1 }, ms: 2200, lin: ['a'] },
      { t: '再接 1 個，中間那根可以共用，只要多 3 根。接下去每多 1 個，都是多 3 根。', v: { b: 1 }, ms: 4200, lin: ['b'] },
      { t: '小心，不是每個都要 4 根！寫成 4×3＝12 根，中間紅色的 2 根就多算了。', v: { c: 1 }, ms: 4800, lin: ['c'] },
      { t: '所以要這樣想：第 1 個 4 根，後面每多 1 個就多 3 根。', v: { d: 1 }, ms: 3000, lin: ['d'] },
      { t: '排 10 個呢？第 1 個 4 根，後面多了 9 個，4＋3×9＝31 根。', v: { e: 1 }, ms: 4600, lin: ['e'] },
      { t: '倒過來想：有 40 根，可以排幾個？先拿 4 根排第 1 個，還剩 36 根。', v: { f: 1 }, ms: 5000, lin: ['f'] },
      { t: '每 3 根可以再接 1 個，36÷3＝12 個。別忘了第 1 個，12＋1＝13 個！', v: { g: 1 }, ms: 6500, lin: ['g'] },
      { t: '換成併桌子。1 張坐 4 人，每多併 1 張，靠在一起的兩邊不能坐，只多 2 人。', v: { i: 1 }, ms: 5000, lin: ['i'] },
      { t: '併 6 張桌子：第 1 張 4 人，後面多了 5 張，4＋2×5＝14 人。', v: { j: 1 }, ms: 4600, lin: ['j'] },
      { t: '記住：先看第 1 個要多少，再看每多 1 個多多少。後面的個數要減 1！', v: { k: 1 }, ms: 4000, lin: ['k'] }
    ],
    draw(v, h) {
      const C = h.C, L = h.lerp, off = (p, a = 0, b = 0.08) => 1 - seg(p, a, b);
      const lab = (x, y, s, fill, p, z = 36) => h.pop(x, y - z * 0.36, p, h.text(0, z * 0.36, s, { size: z, fill }));
      const eq = (ps, p, z = 44) => { let a = -ps.reduce((n, q) => n + h.mathW(q[0], z) + 4, -4) / 2; return h.pop(320, LINE - z * 0.36, p, ps.map(([s, fill]) => { const o = h.math(a, z * 0.36, s, { size: z, fill, anchor: 'start' }); a += h.mathW(s, z) + 4; return o; }).join('')); };
      // 一根火柴棒：黑邊、木桿、紅頭，兩端留一點空才數得出來
      const stick = (x1, y1, x2, y2, c, z) => {
        const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len, g = z * 0.12, w = Math.max(5.5, z * 0.085), X = x2 - ux * g, Y = y2 - uy * g;
        return h.line(x1 + ux * g, y1 + uy * g, X, Y, { w: w + 4 }) + h.line(x1 + ux * g, y1 + uy * g, X, Y, { c, w }) + h.circ(X, Y, w * 0.8 + 1.5, { fill: C.no, c: C.ink, w: 2 });
      };
      // 從 (fx, fy) 飛到定位：q 0→1，inner 用定位後的座標畫
      const fly = (q, cx, cy, inner, fx = BX, fy = BY, z0 = 0.3) => { const z = L(z0, 1, q); return q >= 1 ? inner : q > 0 ? h.g(1, inner, `translate(${(L(fx, cx, q) - z * cx).toFixed(1)} ${(L(fy, cy, q) - z * cy).toFixed(1)}) scale(${z.toFixed(3)})`) : ''; };
      const sides = (x, y, z) => [[x, y + z, x, y], [x, y, x + z, y], [x + z, y, x + z, y + z], [x, y + z, x + z, y + z]];   // 左、上、右、下
      const three = (x, y, z) => sides(x, y, z).slice(1).map(q => stick(...q, C.blue, z)).join('');
      let s = h.band(0, C.okL) + h.band(270, C.paper) + h.line(-900, 270, 1540, 270, { w: 4 });

      // ── 火柴棒 ──
      const pour = v.f > 0.12, back = seg(v.f, 0, 0.1), box = seg(v.a, 0, 0.12) * off(v.f, 0.42, 0.48), bx = L(BX, 130, back), by = L(BY, 150, back);   // pour＝倒出 40 根以後
      if (box > 0) {
        s += h.g(box, h.g(1, h.rect(BX - 20, BY - 24, 116, 48, { fill: C.paper, c: C.ink, w: 4, rx: 4 }) + [-12, 0, 12].map(d => h.line(BX + 74, BY + d, BX + 88, BY + d, { c: C.pri, w: 5, op: off(v.f, 0.36, 0.4) })).join('')
          + h.rect(BX - 72, BY - 30, 138, 60, { fill: C.purL, c: C.ink, w: 4, rx: 6 }) + h.path('M0 18C-17 18 -18 0 -6 -9C-6 -2 -1 -2 0 -5C2 -12 -1 -17 -4 -21C12 -17 19 -3 16 7C14 14 8 18 0 18Z', { fill: C.pri, c: C.ink, w: 3 }).replace('<path', `<path transform="translate(${BX - 3} ${BY + 2})"`), `translate(${(bx - BX).toFixed(1)} ${(by - BY).toFixed(1)})`));
      }
      if (v.i < 0.08) {
        const shrink = pour ? 1 : seg(v.e, 0, 0.12), sh = seg(v.g, 0, 0.07), z = pour ? L(120, 46, sh) : L(90, 60, shrink), y0 = pour ? L(76, 30, sh) + 56 * seg(v.g, 0.6, 0.65) : L(97, 88, shrink) - z / 2;
        const full = pour ? N2 : L(L(1, 3, seg(v.b, 0, 0.14)), N1, shrink), gap = L(50, 14, seg(v.c, 0.74, 0.86)) * seg(v.c, 0, 0.16) * (1 - seg(v.d, 0.2, 0.36)), x0 = pour ? L(60, 21, sh) : 320 - full * z / 2 - gap, X = i => x0 + i * (z + gap);
        const T7 = [0.07, 0.155, 0.23, 0.29, 0.34, 0.38, 0.41, 0.44, 0.47, 0.5, 0.53, 0.56, 0.59];   // 一組一組拿：前幾組慢，後面加快
        const land = i => pour ? seg(v.g, T7[i - 1], T7[i]) : i < 3 ? seg(v.b, 0.34 + (i - 1) * 0.36, 0.5 + (i - 1) * 0.36) : seg(v.e, 0.14 + (i - 3) * 0.085, 0.215 + (i - 3) * 0.085);
        const first = i => pour ? seg(v.f, 0.58 + i * 0.07, 0.66 + i * 0.07) : seg(v.a, 0.12 + i * 0.16, 0.3 + i * 0.16);
        // 共用的那一根：先圈起來
        const share = seg(v.b, 0.14, 0.22) * off(v.b, 0.5, 0.56);
        // 桌上的 40 根：4 排，每排 10 根；拿走的就不畫
        const px = j => 248 + (j % 10) * 37, py = j => 98 + Math.floor(j / 10) * 41;
        if (pour) {
          for (let j = 0; j < ST; j++) {
            if (j >= ST - F ? first(j - ST + F) > 0 : land(Math.ceil((ST - F - j) / INC)) > 0) continue;
            const q = seg(v.f, 0.12 + Math.floor(j / 10) * 0.06 + (j % 10) * 0.004, 0.2 + Math.floor(j / 10) * 0.06 + (j % 10) * 0.004), x = L(bx + 60, px(j), q), y = L(by - 17, py(j), q);
            s += h.g(q > 0 ? 1 : 0, h.line(x, y + 6, x, y + 25, { w: 11 }) + h.line(x, y + 6, x, y + 25, { c: C.priL, w: 7 }) + h.circ(x, y + 3, 6.5, { fill: C.no, c: C.ink, w: 2 }));
          }
          s += lab(415, 78, ST + ' 根', C.ink, seg(v.f, 0.36, 0.44) * off(v.f, 0.64, 0.67), 42) + lab(415, 78, ST - F + ' 根', C.ink, seg(v.f, 0.86, 0.94) * off(v.g, 0, 0.04), 42) + lab(120, 254, '第 1 個', C.pri, seg(v.f, 0.86, 0.94) * off(v.g, 0, 0.04), 38);
        }
        let g = h.rect(X(0) + z - 15, y0 - 4, 30, z + 8, { fill: C.paper, c: C.ok, w: 5, rx: 15, op: share });
        for (let i = (pour ? N2 : N1) - 1; i > 0; i--) { const q = land(i); if (q > 0) g += fly(q, X(i) + z / 2, y0 + z / 2, three(X(i), y0, z), ...(pour ? [px(ST - F - 3 * i + 1), py(ST - F - 3 * i + 1) + 17, 0.75] : [])); }
        sides(X(0), y0, z).forEach((p, i) => { g += fly(first(i), (p[0] + p[2]) / 2, (p[1] + p[3]) / 2, stick(...p, C.pri, z), ...(pour ? [px(ST - F + i), py(ST - F + i) + 17] : [])); });
        // 錯的想法：後面每個也補滿 4 根，多出 2 根紅的
        for (let i = 1; i < 3; i++) g += fly(seg(v.c, 0.08 + i * 0.12, 0.18 + i * 0.12) * (1 - seg(v.d, 0, 0.18)), X(i), y0 + z / 2, stick(X(i), y0 + z, X(i), y0, C.no, z));
        const k = pour ? 1 : 1 - back;
        s += k > 0 ? h.g(off(v.i, 0.01, 0.06), g, k < 1 ? `translate(${((1 - k) * bx).toFixed(1)} ${((1 - k) * by).toFixed(1)}) scale(${k.toFixed(3)})` : '') : '';
        const ly = y0 + z + 40, old = off(v.e, 0, 0.05);
        s += h.pop(X(0) + z, 30, share, h.text(0, 0, '共用', { size: 36, fill: C.ok }));
        s += h.g(old, lab(X(0) + z / 2, ly, '4', C.pri, seg(v.a, 0.8, 0.95), 40));
        for (let i = 1; i < 3; i++) s += h.g(old, lab(X(i) + z / 2, ly, '＋3', C.blue, seg(v.b, 0.5 + (i - 1) * 0.36, 0.58 + (i - 1) * 0.36) * off(v.c) + seg(v.d, 0.3 + i * 0.1, 0.42 + i * 0.1), 40) + lab(X(i) + z / 2, ly, '4', C.no, seg(v.c, 0.2 + i * 0.12, 0.28 + i * 0.12) * off(v.d), 40));
        s += lab(320, 35, '多算 2 根', C.no, seg(v.c, 0.86, 0.95) * off(v.d), 38);
        // 第 1 個、後面多了幾個
        const br = (n, p) => h.g(p, h.path(`M${X(1) + 6} ${y0 + z + 10}V${y0 + z + 20}H${X(n) - 6}V${y0 + z + 10}`, { c: C.blue, w: 5 })) + lab((X(1) + X(n)) / 2, y0 + z + 56, `${n - 1} 個`, C.blue, p, 38);
        s += h.g(off(v.f, 0, 0.03), lab(X(0) + z / 2, y0 + z + 56, '4', C.pri, seg(v.e, 0.06, 0.14), 38) + br(N1, seg(v.e, 0.76, 0.84)));
        s += h.g(off(v.i, 0, 0.05), lab(X(0) + z / 2, y0 + z + 56, '1', C.pri, seg(v.g, 0.88, 0.95), 38) + br(N2, seg(v.g, 0.65, 0.71)));
      }
      const chain = (a, b, c, u, p1, p2, p3) => h.pop(170, LINE - 14, p1, h.text(0, 16, a, { size: 44, fill: C.pri })) + h.g(p2, h.arrow([208, LINE - 14], [276, LINE - 14], { w: 5 })) + h.pop(310, LINE - 14, p2, h.text(0, 16, b, { size: 44 })) + h.g(p3, h.arrow([346, LINE - 14], [414, LINE - 14], { w: 5 })) + h.pop(486, LINE - 14, p3, h.text(0, 16, c + ' ' + u, { size: 44 }));
      s += h.g(off(v.b, 0, 0.06), eq([['4 根', C.pri]], seg(v.a, 0.82, 1))) + h.g(off(v.c, 0, 0.05), chain(4, 7, 10, '根', seg(v.b, 0.06, 0.12), seg(v.b, 0.52, 0.6), seg(v.b, 0.88, 0.97)));
      s += h.g(off(v.d, 0, 0.05), eq([['4×3＝12 根 ✗', C.no]], seg(v.c, 0.54, 0.64)));
      s += h.g(off(v.e, 0, 0.03), eq([['4', C.pri], ['＋3×(個數－1)', C.blue]], seg(v.d, 0.65, 0.85)));
      s += h.g(off(v.f, 0, 0.03), eq([['4', C.pri], ['＋3×9', C.blue], ['＝31 根', C.ink]], seg(v.e, 0.85, 0.97)));
      s += h.g(off(v.g, 0, 0.03), eq([['40－', C.ink], ['4', C.pri], ['＝36', C.ink]], seg(v.f, 0.88, 0.98)));
      s += h.g(off(v.g, 0.86, 0.88), eq([['36÷3＝12 個', C.blue]], seg(v.g, 0.65, 0.71))) + h.g(off(v.i, 0, 0.03), eq([['12', C.blue], ['＋', C.ink], ['1', C.pri], ['＝13 個', C.ink]], seg(v.g, 0.88, 0.96), 48));

      // ── 併桌子：上下每張各坐 1 人，左右兩端各 1 人；右端那個人每次讓開、坐到新的那一端 ──
      if (v.i > 0) {
        const mv = seg(v.k, 0.06, 0.24), go = seg(v.j, 0, 0.12), z = L(76, 70, mv), y0 = L(76, 161, mv), cols = L(L(3, TB, go), 4, mv), x0 = 320 - cols * z / 2, hz = L(1.35, 1, mv), out = L(26, 18, mv);
        const man = (x, y, c, p) => h.pop(x, y, p, h.g(1, h.path('M-19 5Q-19 -8 0 -8Q19 -8 19 5Q19 13 0 13Q-19 13 -19 5Z', { fill: c, c: C.ink, w: 2.5 }) + h.circ(0, 0, 13, { fill: c, c: C.ink, w: 2.5 }), `scale(${hz.toFixed(3)})`));
        const t0 = m => m < 3 ? [v.i, 0.26 + (m - 1) * 0.36, 0.2] : [v.j, 0.12 + (m - 3) * 0.2, 0.13];   // 第 m 張（從 0 起）：哪個變數、幾時開始、多久
        let ex = 1, hop = Math.sin(Math.PI * mv), tb = '', pe = '';
        for (let m = TB - 1; m >= 0; m--) {
          const [p, a, d] = m ? t0(m) : [v.i, 0.02, 0.07], q = seg(p, a, a + d), leave = m > 3 ? mv : 0, x = x0 + m * z + (m ? (1 - q) * (660 - x0 - m * z) : 0) + leave * 400, sit = seg(p, a + d, a + d * 1.4);
          if (m) { ex += q * (m > 3 ? 1 - mv : 1); if (q > 0 && q < 1) hop = Math.sin(Math.PI * q); }
          if (m ? q > 0 && leave < 1 : 1) tb += h.g(m ? 1 : q, h.rect(x, y0, z, z, { fill: C.paper, c: C.ink, w: 4, rx: 7 }) + h.rect(x + 13, y0 + 13, z - 26, z - 26, { c: C.mute, w: 2.5, rx: 5 }));
          const c = m ? C.blue : C.pri, sp = m ? sit : seg(v.i, 0.09, 0.16);
          if (leave < 1) pe += h.g(1 - leave, man(x + z / 2, y0 - out, c, sp) + man(x + z / 2, y0 + z + out, c, sp));
          // 靠在一起的那兩邊不能坐
          if (m && m < 3) pe += h.g(seg(v.i, a + d, a + d + 0.05) * off(v.j), h.line(x, y0 + 6, x, y0 + z - 6, { c: C.no, w: 7 }));
          if (m < 3) pe += h.g(off(v.j, 0, 0.05), lab(x0 + (m + 0.5) * z, 252, m ? '＋2' : '4', c, m ? seg(v.i, a + d + 0.06, a + d + 0.12) : seg(v.i, 0.16, 0.22), 38));
        }
        s += tb + pe + man(x0 - out, y0 + z / 2, C.pri, seg(v.i, 0.09, 0.16)) + man(x0 + ex * z + out, y0 + z / 2 - 88 * hop, C.pri, seg(v.i, 0.09, 0.16));
        s += h.g(off(v.k, 0, 0.05), lab(x0 + z / 2, 256, '4', C.pri, seg(v.j, 0.08, 0.14), 38) + h.path(`M${x0 + z + 6} 212V222H${x0 + TB * z - 6}V212`, { c: C.blue, w: 5, op: seg(v.j, 0.72, 0.8) }) + lab(x0 + 3.5 * z, 258, '多 5 張', C.blue, seg(v.j, 0.72, 0.8), 36));
        s += h.g(off(v.j, 0, 0.05), chain(4, 6, 8, '人', seg(v.i, 0.16, 0.22), seg(v.i, 0.52, 0.6), seg(v.i, 0.88, 0.96)));
        s += h.g(off(v.k, 0, 0.05), eq([['4', C.pri], ['＋2×5', C.blue], [`＝${ppl(TB)} 人`, C.ink]], seg(v.j, 0.82, 0.95)));
        // 整理：火柴棒排在桌子上面，第 1 個對第 1 個
        if (v.k > 0) {
          const y = 49;
          s += sides(x0, y, z).map((p, n) => fly(seg(v.k, 0.24 + n * 0.02, 0.36 + n * 0.02), (p[0] + p[2]) / 2, (p[1] + p[3]) / 2, stick(...p, C.pri, z), x0, -60)).join('');
          for (let m = 1; m < 4; m++) s += fly(seg(v.k, 0.4 + m * 0.07, 0.5 + m * 0.07), x0 + (m + 0.5) * z, y + z / 2, three(x0 + m * z, y, z), 660, -60);
          s += lab(x0 + 8, 34, '第 1 個', C.pri, seg(v.k, 0.36, 0.46)) + lab(x0 + 2.6 * z, 34, '每多 1 個', C.blue, seg(v.k, 0.7, 0.78));
          s += eq([['第 1 個', C.pri], ['＋每次多的×(個數－1)', C.blue]], seg(v.k, 0.8, 0.96), 38);
        }
      }
      return s;
    },
    prac: [
      { q: '用火柴棒排三角形，一個接一個排成一排，相鄰的三角形共用 1 根。排 12 個三角形要幾根？', calc: { f: 'tri', n: 12 }, fields: [{ suf: '根' }], ans: [25],
        why: '第 1 個三角形 3 根，後面每多 1 個只多 2 根：3＋2×11＝25（根）。寫 36 是每個都算 3 根，共用的多算了；寫 27 是忘了減 1，後面只多了 11 個，不是 12 個。' },
      { q: '用火柴棒排正方形，一個接一個排成一排，相鄰的正方形共用 1 根。25 根剛好可以排幾個正方形？', calc: { f: 'sq', sticks: 25 }, opts: ['6 個', '7 個', '8 個'], ans: 2,
        why: '先拿 4 根排第 1 個，25－4＝21，21÷3＝7，再加上第 1 個，一共 8 個。選 7 個是忘了加第 1 個；選 6 個是用 25÷4，以為每個都要 4 根。' },
      { q: '一個紙杯高 8 公分。紙杯一個一個疊起來，每多疊 1 個，高度多 2 公分。疊 6 個紙杯，高幾公分？', calc: { f: 'cup', n: 6, first: 8, inc: 2 }, opts: ['18 公分', '20 公分', '48 公分'], ans: 0,
        why: '第 1 個高 8 公分，後面多疊 5 個，8＋2×5＝18（公分）。選 20 公分是用 2×6，忘了第 1 個已經算過；選 48 公分是用 8×6，可是杯子會套進去，不是每個都多 8 公分。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.X = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
