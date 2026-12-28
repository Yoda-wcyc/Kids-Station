/* anim/U.js — 🎬 U 短除法：最大公因數和最小公倍數（六上單元一）：24＝2×2×2×3、36＝2×2×3×3 排成積木，兩邊都有的 2、2、3 搬到短除法左邊 → 12；左邊只算一次，再乘下面剩的 2、3 → 72。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：積木從架子上搬進短除法，再搬成一排；橘＝兩邊都有，藍＝24 剩下的，綠＝36 剩下的，從頭到尾同色。 */
(function (G) {
  'use strict';
  const A = 24, B = 36, FA = [2, 2, 2, 3], FB = [2, 2, 3, 3], PAIR = [0, 1, 3], REST = 2;   // PAIR：上下兩排一樣的是第幾欄（照除的順序）；REST：剩下的那一欄
  const PS = PAIR.map(i => FA[i]), GCD = PS.reduce((a, b) => a * b), RA = FA[REST], RB = FB[REST], LCM = GCD * RA * RB;
  const ROWS = [[A, B]]; PS.forEach(p => { const r = ROWS[ROWS.length - 1]; ROWS.push([r[0] / p, r[1] / p]); });   // 短除法每一列
  const S = {
    id: 'U', title: '短除法：最大公因數和最小公倍數', icon: '🧮', H: 352, look: 2,
    key: { a: A, b: B, fa: FA, fb: FB, ps: PS, rest: [RA, RB], rows: ROWS, gcd: GCD, lcm: LCM, mul: A * B },   // test 用列舉重算
    v0: { in: 0, d: 0, gc: 0, lc: 0, chk: 0, bad: 0, end: 0 },
    steps: [
      { t: '24＝2×2×2×3，36＝2×2×3×3。把每個質因數排成一塊積木。', v: { in: 1 }, ms: 2600, lin: ['in'] },
      { t: '兩邊都有 2，就一起除以 2，把 2 記在左邊。24 和 36 變成 12 和 18。', v: { d: 1 }, ms: 3000, lin: ['d'] },
      { t: '12 和 18 還有共同的 2，再除一次，變成 6 和 9。', v: { d: 2 }, ms: 3000, lin: ['d'] },
      { t: '6 和 9 都有 3，除以 3，剩下 2 和 3。除了 1，沒有共同的因數了，停！', v: { d: 3 }, ms: 4600, lin: ['d'] },
      { t: '左邊的 2、2、3 是兩邊都有的。全部乘起來是 12，就是最大公因數。', v: { gc: 1 }, ms: 3400, lin: ['gc'] },
      { t: '最小公倍數：左邊的只算一次，再乘下面剩的 2 和 3，就是 72。', v: { lc: 1 }, ms: 3400, lin: ['lc'] },
      { t: '看積木：前面 4 塊是 24，後面 4 塊是 36。中間的 2、2、3 兩邊一起用，所以最小。', v: { chk: 1 }, ms: 3400, lin: ['chk'] },
      { t: '小心！直接算 24×36＝864，兩邊都有的 2、2、3 算了兩次，多乘了 12，太大了。', v: { bad: 1 }, ms: 3400, lin: ['bad'] },
      { t: '別弄反！公因數不會比 24 大，12 才對；公倍數不會比 36 小，72 才對。', v: { end: 1 }, ms: 3200, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), ez = (p, a, b) => { const t = at(p, a, b); return t * t * (3 - 2 * t); }, out = p => 1 - at(p, 0, 0.05);
      const say = (x, y, p, s, z, fill) => h.pop(x, y, p, h.text(0, 0, s, { size: z, fill }));
      const K = { com: [C.priL, C.pri], a: [C.blueL, C.blue], b: [C.okL, C.ok], no: [C.noL, C.no], raw: [C.paper, C.ink] };
      const blk = (x, y, n, k, op) => h.g(op, h.rect(x, y, 44, 44, { fill: K[k][0], c: K[k][1], w: 4, rx: 7 }) + h.text(x + 22, y + 34, n, { size: 34 }));
      // 沿著折線走：每一段照長度分時間
      const go = (pts, t) => { let L = 0; const d = pts.slice(1).map((p, i) => { const l = h.dist(p, pts[i]); L += l; return l; }); let u = t * L; for (let i = 0; i < d.length; i++) { if (u <= d[i] || i === d.length - 1) return h.mix(pts[i], pts[i + 1], d[i] ? Math.min(1, u / d[i]) : 1); u -= d[i]; } };
      const PX = 64, BX = 102, Y = [52, 158], LX = 368, CX = [482, 572], CY = r => 46 + r * 72, LANE = 226, TY = 338;   // Y＝兩層架子；LANE＝搬積木走的那條路；TY＝桌上的大字
      let s = h.band(-60, C.okL) + h.band(298, C.priL) + h.line(-900, 298, 1540, 298, { w: 4 }), g = h.rect(BX - 14, 34, 4 * PX + 8, 264, { fill: C.paper, c: C.ink, w: 5, rx: 6 });
      // 架子上的兩排積木；搬走以後才補上淡淡的一塊當紀錄
      const took = r => v.d - r > 0.2, gone = [at(v.d, 2.72, 2.74), at(v.d, 2.52, 2.54)];
      [FA, FB].forEach((f, k) => {
        g += h.text(12, Y[k] + 35, `${k ? B : A}＝`, { size: 32, anchor: 'start', op: at(v.in, k * 0.35, k * 0.35 + 0.1) }) + h.rect(BX - 14, Y[k] + 46, 4 * PX + 8, 12, { fill: C.pri, c: C.ink, w: 3 });
        f.forEach((n, i) => {
          const r = PAIR.indexOf(i), a = 0.06 + k * 0.35 + i * 0.07, p = at(v.in, a, a + 0.1), left = r >= 0 ? took(r) : gone[k] > 0;
          const two = r >= 0 && v.d > r && v.d - r <= 0.2, kind = r >= 0 ? (two || left ? 'com' : 'raw') : v.d > 2.4 ? (k ? 'b' : 'a') : 'raw';
          g += blk(BX + i * PX, h.lerp(Y[k] - 26, Y[k], h.back(p)), n, kind, p * (left ? 0.55 * (r >= 0 ? at(v.d - r, 0.36, 0.46) : at(v.d, k ? 2.62 : 2.82, k ? 2.7 : 2.9)) : 1));
        });
      });
      s += h.g(out(v.gc), g);

      // 短除法：到左邊才寫下一列
      let w = '';
      ROWS.forEach((row, r) => {
        if (r === PS.length) return;
        const p = q => r ? at(v.d, r - 0.28 + q, r - 0.14 + q) : at(v.d, q, 0.08 + q);
        row.forEach((n, k) => { w += say(CX[k], CY(r) + 14, p(k * 0.1), n, 42); });
        const t = r ? at(v.d, r + 0.02, r + 0.14) : at(v.d, 0, 0.1);
        w += t > 0 ? h.path(`M428 ${CY(r) - 28}V${CY(r) + 34}H${h.lerp(428, 624, t).toFixed(1)}`, { c: C.ink, w: 5 }) : '';
      });
      // 上面那塊先疊到下面那塊（兩塊合成一塊），再走到左邊
      let fly = '';
      PAIR.forEach((i, r) => {
        const d = v.d - r, x = BX + i * PX, y1 = Y[0], y2 = Y[1];
        if (d <= 0.2) return;
        const dn = ez(d, 0.2, 0.32), t = ez(d, 0.32, r === 2 ? 0.5 : 0.68), p = go([[x, y2], [x, LANE], [LX, LANE], [LX, CY(r) - 22]], t);
        if (dn < 1) fly += blk(x, y2, dn < 0.4 ? FB[i] : '', 'com') + blk(x, h.lerp(y1, y2, dn), FA[i], 'com'); else fly += blk(p[0], p[1], FA[i], 'com');
      });
      const xr = BX + REST * PX, endY = CY(3) - 22;
      if (gone[1]) { const p = go([[xr, Y[1]], [xr, endY], [CX[1] - 22, endY]], ez(v.d, 2.52, 2.72)); fly += blk(p[0], p[1], RB, 'b'); }
      if (gone[0]) { const p = go([[xr, Y[0]], [xr, endY], [CX[0] - 22, endY]], ez(v.d, 2.72, 2.92)); fly += blk(p[0], p[1], RA, 'a'); }
      w += fly;
      // 要乘的框起來：最大公因數＝左邊；最小公倍數＝左邊＋下面
      w += h.rect(LX - 9, CY(0) - 31, 62, 206, { c: C.pri, w: 6, rx: 12, op: at(v.gc, 0.02, 0.1) * out(v.lc) });
      w += h.path(`M${LX - 9} ${CY(0) - 31}H${LX + 53}V${CY(3) - 31}H${CX[1] + 31}V${CY(3) + 31}H${LX - 9}Z`, { c: C.pur, w: 6, op: at(v.lc, 0.04, 0.12) });
      s += h.g(out(v.chk), w);

      // 桌上的大字：一次只留一句
      s += h.g(out(v.d), say(496, 122, at(v.in, 0.66, 0.8), '最大公因數？', 38, C.pri) + say(496, 192, at(v.in, 0.82, 0.96), '最小公倍數？', 38, C.pur) + say(320, TY, at(v.in, 0.1, 0.25), '一個質因數一塊', 38));
      ['兩邊都有 2，除以 2', '還有 2，再除一次', '都有 3，除以 3'].forEach((x, r) => { s += h.g(1 - at(v.d, r === 2 ? 2.86 : r + 1, r === 2 ? 2.89 : r + 1.05), say(320, TY, at(v.d, r + 0.05, r + 0.18), x, 40)); });
      s += h.g(out(v.gc), say(320, TY, at(v.d, 2.89, 2.98), '沒有共同的了，停！', 40, C.no));

      // 一排積木（y＝322 那一列，整組平移放大）：左邊搬來 2、2、3＝12；兩頭再接上 2 和 3＝72；24×36 會多出一份紅的
      const bad = ez(v.bad, 0.04, 0.3), z0 = h.lerp(1.2, 1.75, ez(v.chk, 0.05, 0.3)), z = h.lerp(z0, 1.4, bad), px = h.lerp(54, 50, bad), by = 322;
      const bx = i => 36 + i * px, mid = h.lerp(166, 36 + (7 * 50 + 22 + 44) / 2, bad), top = h.lerp(110, h.lerp(112, 118, bad), ez(v.chk, 0.05, 0.3)), tx = h.lerp(176, 320, ez(v.chk, 0.05, 0.3)) - z * mid, ty = top - z * by;
      const loc = (x, y) => [(x - tx) / z, (y - ty) / z];   // 畫面上的位置 → 這一排自己的座標
      g = '';
      PS.forEach((n, i) => { const t = ez(v.gc, 0.1 + i * 0.16, 0.26 + i * 0.16), to = [bx(i + 1), by]; if (t > 0) { const p = go([loc(LX, CY(i) - 22), loc(bx(i + 1) * z + tx, CY(i) - 22), to], t); g += v.bad > 0 && i < 3 ? '' : blk(p[0], p[1], t < 0.12 ? '' : n, 'com'); } });
      // 藍的 2、綠的 3 從桌面繞過去，接在兩頭
      [[0, RA, 'a', 0.12], [4, RB, 'b', 0.36]].forEach(([i, n, kd, a], k) => {
        const t = ez(v.lc, a, a + 0.24), x = i ? bx(4 + 3 * bad) + 22 * bad : bx(0); if (t <= 0) return;
        const p = t < 1 ? go([loc(CX[k] - 22, endY), loc(CX[k] - 22, 299), loc(x * z + tx, 299), [x, by]], t) : [x, by]; g += blk(p[0], p[1], n, kd);
      });
      if (v.bad > 0) { PS.forEach((n, i) => { g += blk(h.lerp(bx(i + 1), bx(i + 4) + 22, bad), by, n, 'no'); }); PS.forEach((n, i) => { g += blk(bx(i + 1), by, n, 'com'); }); }
      s += h.g(out(v.end), g, `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${z.toFixed(4)})`);
      const sx = i => bx(i) * z + tx, sw = 44 * z;   // 畫面上第 i 塊的左邊、寬
      // 12、72 的名字
      s += h.g(out(v.chk), say(176, 62, at(v.gc, 0.78, 0.96), `最大公因數 ${GCD}`, 40, C.pri) + say(176, 220, at(v.lc, 0.8, 0.98), `最小公倍數 ${LCM}`, 40, C.pur));
      s += h.g(out(v.lc), say(320, TY, at(v.gc, 0.6, 0.76), `${PS.join('×')}＝${GCD}`, 42)) + h.g(out(v.chk), say(320, TY, at(v.lc, 0.62, 0.8), `${[RA].concat(PS, RB).join('×')}＝${LCM}`, 42));
      // 前 4 塊、後 4 塊
      const br = (x1, x2, y, t, n, c, down) => t <= 0 ? '' : h.span(x1, h.lerp(x1, x2, t), y, '', { c, down }) + h.pop((x1 + x2) / 2, down ? y + 44 : y - 12, at(t, 0.8, 1), h.text(0, 0, n, { size: 44, fill: c }));
      const c1 = out(v.bad);
      s += h.g(c1, (v.chk > 0.3 ? br(sx(0), sx(3) + sw, 92, ez(v.chk, 0.3, 0.48), A, C.blue) : '') + (v.chk > 0.52 ? br(sx(1), sx(4) + sw, 210, ez(v.chk, 0.52, 0.7), B, C.ok, 1) : ''));
      s += h.g(c1, h.rect(sx(1) - 8, top - 8, sx(3) + sw - sx(1) + 16, sw + 16, { c: C.pri, w: 7, rx: 14, op: at(v.chk, 0.76, 0.84) }) + say(320, TY, at(v.chk, 0.8, 0.98), '中間的一起用，最小', 40));
      // 錯法：共同的算了兩次
      const wx = i => tx + (36 + i * 50 + (i > 3 ? 22 : 0)) * z;
      s += h.g(out(v.end), v.bad < 0.3 ? '' : br(wx(0), wx(3) + sw, 98, ez(v.bad, 0.3, 0.42), A, C.ink) + say((wx(3) + sw + wx(4)) / 2, 88, at(v.bad, 0.4, 0.46), '×', 44) + br(wx(4), wx(7) + sw, 98, ez(v.bad, 0.42, 0.54), B, C.ink) +
        br(wx(4), wx(6) + sw, 198, ez(v.bad, 0.72, 0.86), `多乘了 ${GCD}`, C.no, 1) + say(320, TY, at(v.bad, 0.54, 0.68), `${A}×${B}＝${A * B} 太大了 ✗`, 42, C.no));

      // 最後：四個數照大小排在數線上，公因數在 24 左邊找、公倍數在 36 右邊找
      if (v.end > 0.03) {
        const X = n => 34 + n * 7, LY = 176, l = ez(v.end, 0.22, 0.4), r = ez(v.end, 0.56, 0.74), dot = (n, p, k) => h.pop(X(n), LY, p, h.rect(-30, -30, 60, 60, { fill: K[k][0], c: K[k][1], w: 5, rx: 10 }) + h.text(0, 14, n, { size: 40 }));
        g = h.rect(X(A) - (X(A) + 900) * l, LY - 64, (X(A) + 900) * l, 128, { fill: C.priL }) + h.rect(X(B), LY - 64, 1200 * r, 128, { fill: C.purL });
        g += h.line(-900, LY, 1540, LY, { w: 5, c: C.mute }) + dot(A, at(v.end, 0.03, 0.13), 'raw') + dot(B, at(v.end, 0.1, 0.22), 'raw');
        g += dot(GCD, at(v.end, 0.36, 0.48), 'com') + say(X(GCD), 92, at(v.end, 0.44, 0.56), '最大公因數', 36, C.pri);
        g += h.pop(X(LCM), LY, at(v.end, 0.7, 0.82), h.rect(-30, -30, 60, 60, { fill: C.paper, c: C.pur, w: 5, rx: 10 }) + h.text(0, 14, LCM, { size: 40 })) + say(X(LCM), 92, at(v.end, 0.78, 0.9), '最小公倍數', 36, C.pur);
        s += g + say(X(GCD), 282, at(v.end, 0.46, 0.6), `不比 ${A} 大`, 36, C.pri) + say(X(LCM), 282, at(v.end, 0.8, 0.94), `不比 ${B} 小`, 36, C.pur) + say(320, TY, at(v.end, 0.05, 0.17), '別弄反！', 42);
      }
      return s;
    },
    prac: [
      { q: '用短除法算 30 和 42 的最大公因數和最小公倍數。', calc: { f: 'both', a: 30, b: 42 }, fields: [{ lab: '最大公因數：' }, { lab: '最小公倍數：' }], ans: [6, 210],
        why: '30 和 42 一起除以 2，變成 15 和 21；再除以 3，剩 5 和 7。最大公因數＝2×3＝6，最小公倍數＝2×3×5×7＝210。寫 1260 是直接 30×42，共同的 2、3 算了兩次。' },
      { q: '18 和 30 的最小公倍數是多少？', calc: { f: 'lcm', a: 18, b: 30 }, opts: ['540', '6', '90', '15'], ans: 2,
        why: '短除法左邊是 2、3，下面剩 3 和 5，全部乘起來：2×3×3×5＝90。540 是直接 18×30，共同的 2、3 算了兩次；6 是最大公因數，弄反了；15 只乘下面的 3×5，忘了乘左邊。' },
      { q: '小安用短除法算 24 和 30：左邊寫 2、3，下面剩 4 和 5。24 和 30 的最大公因數是多少？', calc: { f: 'gcd', a: 24, b: 30, ps: [2, 3], rest: [4, 5] }, opts: ['6', '120', '20', '3'], ans: 0,
        why: '左邊的 2、3 是兩邊都有的，乘起來 2×3＝6。120 是連下面的 4、5 也乘進去，那是最小公倍數；20 只乘下面的 4×5；3 只看最後一次除的數，漏掉前面的 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.U = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
