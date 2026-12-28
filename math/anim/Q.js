/* anim/Q.js — 🎬 Q 表面積：黏起來、切開、挖一塊（五下單元七）：兩個邊長 3 的正方體 108 → 黏起來少 2 面 90 → 切一刀多 2 面 108；從角上挖 54 不變、從面的正中間挖（沒挖穿）58。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：桌上的冰塊，紅＝少掉的面、綠＝多出來的面。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const E = 3, FACE = E * E, ONE = FACE * 6, K = Math.sqrt(3) / 2;
  const CORNER = [2, 2, 2], CENTER = [1, 1, 2];   // 挖掉的是哪一格（3×3×3 裡的座標）
  const S = {
    id: 'Q', title: '表面積：黏起來、切開、挖一塊', icon: '🧊', H: 384, look: 2,
    key: { e: E, one: ONE, two: ONE * 2, glued: ONE * 2 - FACE * 2, corner: CORNER, center: CENTER, cornerSA: ONE, centerSA: ONE + 4 },   // test 一格一格數
    // sc＝場景：0 黏和切、1 挖、2 整理；pos＝挖：1 角上那塊拿走、2 放回去改挖正中間
    v0: { sc: 0, in: 0, red: 0, gap: 2, glue: 0, cut: 0, pos: 0, less: 0, more: 0, less2: 0, more2: 0, end: 0 },
    steps: [
      { t: '兩個邊長 3 公分的正方體，分開放。一個的表面積是 3×3×6＝54，兩個一共 108 平方公分。', v: { in: 1 }, ms: 2000, lin: ['in'] },
      { t: '等一下要把紅色的這兩個面黏在一起。每個面 3×3＝9 平方公分。', v: { red: 1 }, ms: 1400, lin: ['red'] },
      { t: '黏起來！兩個紅色的面都藏到裡面了，要扣掉 2 個面，不是 1 個：108－9×2＝90。', v: { gap: 0, glue: 1 }, ms: 4200, lin: ['gap', 'glue'] },
      { t: '換個地方，跟右邊的面平行切一刀。兩塊各多出 1 個切面，一共多 2 個面：90＋9×2＝108。', v: { red: 0, cut: 1 }, ms: 3600, lin: ['red', 'cut'] },
      { t: '再來挖挖看，從正方體的角上挖掉一個邊長 1 公分的小正方體。原來的面少了 3 個小面，每個 1 平方公分。', v: { sc: 1, pos: 1, less: 1 }, ms: 2800, lin: ['sc', 'pos', 'less'] },
      { t: '可是挖掉的地方，又露出 3 個一樣大的新面。少 3 個、多 3 個，表面積不變，還是 54。', v: { more: 1 }, ms: 3600, lin: ['more'] },
      { t: '把小正方體放回去，改從面的正中間往下挖，不要挖穿。這次只少了洞口 1 個小面。', v: { less: 0, more: 0, pos: 2, less2: 1 }, ms: 3800, lin: ['less', 'more', 'pos', 'less2'] },
      { t: '變透明看看：洞裡多了 4 個側面和 1 個底，一共 5 個小面。54－1＋5＝58，表面積變多了！', v: { more2: 1 }, ms: 3600, lin: ['more2'] },
      { t: '挖掉一塊，不一定都不變！每次都先數：少了哪些面，又多了哪些面。', v: { sc: 2, end: 1 }, ms: 4600, lin: ['sc', 'end'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, lerp = h.lerp, on = (x, a, b) => c1((x - a) / (b - a)), ez = t => t * t * (3 - 2 * t);
      const iso = (ox, oy, u) => (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u];   // 等角圖：長往右下、寬往左下、高往上
      const SH = [0, 0.14, 0.32], RED = [C.noL, C.no], GRN = [C.okL, C.ok], BLU = [C.blueL, C.blue];   // SH：上、左前、右前，同一個底色疊深一點
      const face = (pts, c, d, edge, w) => h.poly(pts, { fill: c[0] }) + h.poly(pts, { fill: c[1], op: SH[d] || 0 }) + h.poly(pts, { c: edge, w });
      const tx = (s, size, fill) => h.text(0, 0, s, { size, fill }), move = (dx, dy, o) => h.g(1, o, `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
      // 長方體 [x0,x1]×[0,E]×[0,E]：三個看得到的面；slab＝底色＋1 公分格線，rim＝粗邊
      const three = (P, x0, x1) => [[P(x0, 0, E), P(x1, 0, E), P(x1, E, E), P(x0, E, E)], [P(x0, E, 0), P(x1, E, 0), P(x1, E, E), P(x0, E, E)], [P(x1, 0, 0), P(x1, E, 0), P(x1, E, E), P(x1, 0, E)]];
      const slab = (P, x0, x1, w) => {
        const gl = { c: C.blue, w: w / 2, op: 0.7 };
        let s = three(P, x0, x1).map((p, d) => h.poly(p, { fill: C.blueL }) + h.poly(p, { fill: C.blue, op: SH[d] || 0 })).join('');
        for (let x = x0 + 1; x < x1; x++) s += h.seg(P(x, 0, E), P(x, E, E), gl) + h.seg(P(x, E, 0), P(x, E, E), gl);
        for (let i = 1; i < E; i++) s += h.seg(P(x0, i, E), P(x1, i, E), gl) + h.seg(P(x0, E, i), P(x1, E, i), gl) + h.seg(P(x1, i, 0), P(x1, i, E), gl) + h.seg(P(x1, 0, i), P(x1, E, i), gl);
        return s;
      };
      const rim = (P, x0, x1, w) => three(P, x0, x1).map(p => h.poly(p, { c: C.ink, w })).join('');
      // 兩塊沿著長排，在 at 分開 gap；c, op＝分開處那兩個面的顏色；右邊那塊變透明，才看得到它左邊的面；saw 0～1＝刀子切到哪裡
      const pair = (P, at, gap, o) => {
        const w = o.w, R0 = (x, y, z) => P(x + gap, y, z), wall = Q => h.g(o.op, h.poly([Q(at, 0, 0), Q(at, E, 0), Q(at, E, E), Q(at, 0, E)], { fill: o.c[0], c: o.c[1], w }));
        const sawing = o.saw != null, top = sawing ? E * (1 - o.saw) : 0;
        const knife = sawing ? h.poly([P(at, -0.4, top), P(at, 3.5, top), P(at, 3.5, top + 1.3), P(at, -0.1, top + 1.3)], { fill: C.paper, c: C.ink, w: 3 }) + h.path('M' + [P(at, 3.5, top + 0.95), P(at, 5, top + 0.95)].map(p => p.join(' ')).join('L'), { c: C.ink, w: 18 }) + h.path('M' + [P(at, 3.6, top + 0.95), P(at, 5, top + 0.95)].map(p => p.join(' ')).join('L'), { c: C.pri, w: 11 }) : '';
        return slab(P, 0, at, w) + (sawing ? '' : rim(P, 0, at, w)) + wall(P) + (o.glue || '') + knife + (gap > 0.02 ? wall(R0) : '') + h.g(lerp(1, 0.25, o.thru), slab(R0, at, 2 * E, w)) +
          (sawing ? rim(P, 0, 2 * E, w) + h.seg(P(at, 0, E), P(at, E, E), { c: C.no, w: 5, op: on(o.saw, 0, 0.1) }) + h.seg(P(at, E, E), P(at, E, top), { c: C.no, w: 5 }) : rim(R0, at, 2 * E, w));
      };
      // 挖過的正方體：一格一格畫（由後往前），只畫沒被隔壁擋住的面；nw(d)＝露出來的新面染綠多少
      const block = (P, gone, nw, w) => {
        let s = '';
        const hit = (x, y, z) => !!gone && x === gone[0] && y === gone[1] && z === gone[2], has = (x, y, z) => x < E && y < E && z < E && !hit(x, y, z);
        const one = (p, d, isNew) => { s += face(p, BLU, d, isNew ? C.ink : C.blue, isNew ? w : w / 2); if (isNew) s += h.g(nw(d), face(p, GRN, d, C.ink, w)); };
        for (let n = 0; n <= 3 * E - 3; n++) for (let x = 0; x < E; x++) for (let y = 0; y < E; y++) {
          const z = n - x - y; if (z < 0 || !has(x, y, z)) continue;
          if (!has(x, y, z + 1)) one([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 0, hit(x, y, z + 1));
          if (!has(x, y + 1, z)) one([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 1, hit(x, y + 1, z));
          if (!has(x + 1, y, z)) one([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 2, hit(x + 1, y, z));
        }
        // 洞口的粗邊最後再描一次，不然會被旁邊的格子蓋住
        const e = gone && (gone === CORNER ? [[2, 2, 3], [2, 3, 3], [2, 3, 2], [3, 3, 2], [3, 2, 2], [3, 2, 3]] : [[1, 1, 3], [2, 1, 3], [2, 2, 3], [1, 2, 3]]);
        return s + (e ? h.poly(e.map(q => P(...q)), { c: C.ink, w }) : '');
      };
      // 正方體的粗邊；角被挖掉時，靠近那個角的三條邊各短一格
      const frame = (P, cut, w) => {
        const e = E - (cut ? 1 : 0);
        return [[[0, E, 0], [E, E, 0]], [[E, E, 0], [E, 0, 0]], [[0, E, 0], [0, E, E]], [[E, 0, 0], [E, 0, E]], [[0, E, E], [0, 0, E]], [[0, 0, E], [E, 0, E]], [[E, E, 0], [E, E, e]], [[0, E, E], [e, E, E]], [[E, 0, E], [E, e, E]]]
          .map(([a, b]) => h.seg(P(...a), P(...b), { c: C.ink, w })).join('');
      };
      // 拿出來的小正方體（從 z0 往上高 t）：cs＝上、左前、右前三個面的顏色
      const bitFaces = (P, [x, y], z0, t) => { const X = x + 1, Y = y + 1, z = z0 + t; return [[P(x, y, z), P(X, y, z), P(X, Y, z), P(x, Y, z)], [P(x, Y, z0), P(X, Y, z0), P(X, Y, z), P(x, Y, z)], [P(X, y, z0), P(X, Y, z0), P(X, Y, z), P(X, y, z)]]; };
      const bit = (P, at, z0, t, cs, w) => { const f = bitFaces(P, at, z0, t); return [1, 2, 0].map(d => face(f[d], cs[d], d, C.ink, w || 3)).join(''); };
      // 正中間那個洞的底和 4 個側面；p(i)＝第 i 面亮多少（靠近我們的兩面半透明，不然會擋住裡面）
      const hole = (P, p, w) => { const [x, y, z] = CENTER, X1 = x + 1, Y = y + 1, Z = z + 1; return [[[P(x, y, z), P(X1, y, z), P(X1, Y, z), P(x, Y, z)], 0, 1], [[P(x, y, z), P(X1, y, z), P(X1, y, Z), P(x, y, Z)], 1, 1], [[P(x, y, z), P(x, Y, z), P(x, Y, Z), P(x, y, Z)], 2, 1], [[P(x, Y, z), P(X1, Y, z), P(X1, Y, Z), P(x, Y, Z)], 1, 0.55], [[P(X1, y, z), P(X1, Y, z), P(X1, Y, Z), P(X1, y, Z)], 2, 0.55]].map(([f, d, op], i) => h.g(p(i) * op, face(f, GRN, d, C.ink, w))).join(''); };
      const X = 500, chip = (y, t, c, p) => h.pop(X, y, p, h.rect(-112, -25, 224, 50, { fill: c[0], c: c[1], w: 4, rx: 12 }) + h.text(0, 13, t, { size: 36 }));
      let s = h.band(lerp(214, -20, on(v.sc, 1, 1.05)), C.priL);

      // ── 黏起來、切開 ──
      const a = 1 - 20 * v.sc;
      if (a > 0.01) {
        const cutting = v.cut > 0, apart = 2.2 * ez(on(v.cut, 0.52, 0.72)), at = cutting ? 2 : E, gap = cutting ? apart : 2 * (1 - ez(on(2 - v.gap, 0.9, 1.3)));
        const u = 34, P = iso(186 - (E + gap) * K * u / 2, 178 - (3 * E + gap) * u / 4 + E * u, u), g9 = (Q, y, z) => { const p = Q(at, y, z); return [p[0], p[1] + 14]; }, red = on(v.red, 0, 0.4), R0 = (x, y, z) => P(x + gap, y, z);
        const saw = v.cut > 0 && v.cut < 0.52 ? ez(on(v.cut, 0.1, 0.44)) : null, grn = on(v.cut, 0.52, 0.56), first = h.back(on(v.in, 0, 0.25)), sign = cutting ? '＋9' : '9', nine = cutting ? on(v.cut, 0.72, 0.84) : on(v.red, 0.6, 1) * (1 - on(-v.gap, -1.9, -1.6)), nc = cutting ? C.ok : C.no;
        // 先擠膠水，再推過去「啪」一聲黏住
        const ZIG = [[2.6, 2.5], [0.7, 2.5], [2.6, 1.8], [0.9, 1.8], [2.6, 1.1], [1.4, 1.1]], k5 = 5 * on(v.glue, 0.06, 0.4), dots = ZIG.filter((_, i) => i <= k5).concat(k5 < 5 ? [h.mix(ZIG[Math.floor(k5)], ZIG[Math.floor(k5) + 1], k5 % 1)] : []).map(q => P(E, ...q)), tip = dots[dots.length - 1];
        const gluing = !cutting && v.glue > 0, glue = gluing && v.glue < 0.65 ? h.path('M' + dots.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L'), { c: C.pri, w: 9 }) : '';
        let o = pair(P, at, gap, { glue,  c: cutting && v.cut > 0.52 ? GRN : RED, op: cutting ? (v.cut > 0.52 ? grn : 0) : red, thru: cutting ? Math.max(1 - on(v.cut, 0, 0.08), on(v.cut, 0.58, 0.7)) : red, w: 3, saw });
        o += [g9(P, 2.05, 1.9), g9(R0, 2, 0.95)].map(p => h.pop(...p, nine, h.text(0, 0, sign, { size: 40, fill: nc, halo: 1 }))).join('');
        const e1 = P(0, E, 0), hit = P(E, 1.5, E), pa = on(v.glue, 0.64, 0.7) * (1 - on(v.glue, 0.78, 0.84));
        if (gluing) o += h.g(1 - on(v.glue, 0.4, 0.45), h.path('M0 0L8 -22H-8Z', { fill: C.paper, c: C.ink, w: 3 }) + h.rect(-19, -84, 38, 62, { fill: C.pri, c: C.ink, w: 4, rx: 9 }) + h.rect(-19, -66, 38, 24, { fill: C.paper, c: C.ink, w: 3 }), `translate(${tip[0].toFixed(1)} ${tip[1].toFixed(1)}) rotate(28)`);
        if (gluing) o += [[-52, -20, -78, -34], [-22, -42, -34, -68], [20, -44, 30, -70], [54, -20, 80, -36]].map(q => h.line(hit[0] + q[0], hit[1] + q[1], hit[0] + q[2], hit[1] + q[3], { c: C.no, w: 7, op: pa })).join('');
        o += h.pop(e1[0] + 44, e1[1] + 84, on(v.in, 0.25, 0.4) * (1 - on(-v.gap, -2, -1.8)), tx('3 公分', 34));
        s += h.g(a, move(0, -150 * (1 - first), o));
        const old = 1 - 0.4 * on(v.glue, 0, 0.2);
        s += h.g(a, h.g(old, h.pop(X, 50, on(v.in, 0.35, 0.5), tx('一個 3×3×6＝54', 33)) + h.pop(X, 98, on(v.in, 0.65, 0.8), tx('兩個 54×2＝108', 33))) +
          h.g(1 - 8 * v.cut, chip(160, '少 2 個面', RED, on(v.glue, 0.66, 0.8))) + h.pop(X, 230, on(v.glue, 0.85, 1), tx('108－18＝90', 40, C.no)) +
          chip(286, '多 2 個面', GRN, on(v.cut, 0.8, 0.9)) + h.pop(X, 356, on(v.cut, 0.9, 1), tx('90＋18＝108', 40, C.ok)));
      }

      // ── 挖一塊 ──
      const b = Math.min(on(v.sc, 0.05, 0.1), 1 - 20 * (v.sc - 1));
      if (b > 0.01) {
        const P = iso(150, 178, 44), ca = v.pos <= 1 ? ez(on(v.pos, 0.35, 0.72)) : 1 - ez(on(v.pos, 1.04, 1.34)), up = ez(on(v.pos, 1.48, 1.68)), out = ez(on(v.pos, 1.7, 0.9 + 1)), mid = up > 0.001, gone = mid ? CENTER : ca > 0.001 ? CORNER : null;
        const go = d => on(v.pos > 1 && v.pos < 1.4 ? 1 : v.pos > 1 ? 0 : v.more, 0.08 + d * 0.22, 0.28 + d * 0.22), see = on(v.more2, 0, 0.15); let o = '';
        o += h.g(lerp(1, 0.22, see), block(P, gone, d => go(d) >= 1 ? 1 : 0, 3)) + frame(P, gone === CORNER, 3);
        if (see > 0) o += hole(P, i => on(v.more2, 0.2 + i * 0.11, 0.26 + i * 0.11), 3);   // 變透明，一面一面亮起來
        if (!mid && ca > 0.001) {
          const D = [178 * ca, -72 * ca]; o += move(...D, bit(P, CORNER, E - 1, 1, [RED, RED, RED]));   // 三個紅色的面＝原來在外面的面
          // 每個紅面都配得到洞裡一個一樣大的新面：一個一個飛過去比
          bitFaces(P, CORNER, E - 1, 1).forEach((f, d) => { const t = go(d), p0 = P(0, 0, 0), to = d === 0 ? P(0, 0, -1) : d === 1 ? P(0, -1, 0) : P(-1, 0, 0), e = ez(t); if (t > 0 && t < 1) o += move(lerp(D[0], to[0] - p0[0], e), lerp(D[1], to[1] - p0[1], e), face(f, GRN, d, C.ink, 3)); });
        }
        const pc = P(CENTER[0] + 1, CENTER[1] + 1, E + 1);
        if (mid) o += move((328 - pc[0]) * out, (108 - pc[1]) * out, bit(P, CENTER, E, up, [RED, BLU, BLU]));   // 只有上面那一面原來在外面
        // 夾子：垂下來夾住小正方體，拿走、放回去、再改夾正中間那塊
        const top0 = P(2.5, 2.5, E), top1 = P(1.5, 1.5, E + up), over = ez(on(v.pos, 1.36, 1.46)), claw = mid ? [top1[0] + (328 - pc[0]) * out, top1[1] + (108 - pc[1]) * out] : [top0[0] + 178 * ca, lerp(lerp(-60, top0[1], v.pos > 1 ? 1 : ez(on(v.pos, 0.1, 0.33))), top1[1], over) - 72 * ca];
        const arm = 'M-6 -30L-21 -14L-14 4M6 -30L21 -14L14 4';
        o += h.g(1, h.line(0, -500, 0, -40, { w: 5 }) + h.path(arm, { c: C.ink, w: 11 }) + h.path(arm, { c: C.pri, w: 5 }) + h.rect(-15, -46, 30, 18, { fill: C.pri, c: C.ink, w: 3, rx: 5 }), `translate(${claw[0].toFixed(1)} ${claw[1].toFixed(1)})`);
        const back = v.pos > 1 && v.pos < 2, l1 = back ? 1 : v.less, m1 = back ? 1 : v.more, fade = 1 - on(v.pos, 1, 1.1), l2 = v.less2, lab = Math.max(on(l1, 0.75, 0.85) * (v.pos > 1 ? 0 : 1), on(l2, 0.9, 1));
        o += h.text(70, 326, '3 公分', { size: 34 }) + h.pop(330, 190, lab, tx('1 公分', 34));
        o += h.g(1 - on(v.more2, 0, 0.1), h.pop(X, 52, on(v.sc, 0.1, 0.2), tx('原來 54', 40)));
        o += h.g(fade, chip(106, '少 3 個小面', RED, on(l1, 0.85, 1)) + chip(166, '多 3 個小面', GRN, on(m1, 0.74, 0.82)) + h.pop(X, 248, on(m1, 0.84, 0.92), tx('54－3＋3＝54', 38)) + h.pop(X, 316, on(m1, 0.92, 1), tx('不變！', 52)));
        const y1 = lerp(106, 36, on(v.more2, 0.04, 0.16)), sq = (i, x, y, t) => h.pop(X + x * 46, 192 + y * 46, on(v.more2, 0.2 + i * 0.11, 0.28 + i * 0.11), h.rect(-23, -23, 46, 46, { fill: C.okL, c: C.ink, w: 3 }) + h.text(0, 12, t, { size: 33 }));   // 洞攤平：1 個底＋4 個側面
        o += chip(y1, '少 1 個小面', RED, on(l2, 0.9, 1)) + chip(93, '多 5 個小面', GRN, on(v.more2, 0.76, 0.84)) + sq(0, 0, 0, '底') + sq(1, 0, -1, '側') + sq(2, -1, 0, '側') + sq(3, 0, 1, '側') + sq(4, 1, 0, '側');
        o += h.pop(X, 306, on(v.more2, 0.85, 0.92), tx('54－1＋5＝58', 38)) + h.pop(X, 364, on(v.more2, 0.92, 1), tx('變多！', 48));
        s += h.g(b, o);
      }

      // ── 整理：四種再各演一次 ──
      const e = on(v.sc, 1.04, 1.08);
      if (e > 0.01) {
        const T = i => on(v.end, 0.12 + i * 0.22, 0.32 + i * 0.22), cell = (i, l1, l2, l3, c, pic) => {
          const x = i % 2 ? 322 : 2, y = i > 1 ? 194 : 4, t = ez(T(i));
          const res = (y, s) => h.pop(233, y, on(T(i), 0.7, 1), h.rect(-78, -25, 156, 50, { fill: c[0], c: c[1], w: 4, rx: 12 }) + h.text(0, 13, s, { size: 34 }));
          return move(x, y, pic(t) + (l3 ? h.text(233, 44, l1, { size: 32 }) + h.pop(233, 94, on(T(i), 0.55, 0.9), tx(l2, 32)) + res(146, l3) : h.text(233, 62, l1, { size: 34 }) + res(120, l2)));
        };
        const two = (at, g0, g1, c) => t => { const gap = lerp(g0, g1, t), u = 16.5; return pair(iso(77 - (E + gap) * K * u / 2, 94 - (3 * E + gap) * u / 4 + E * u, u), at, gap, { thru: 1, w: 3, c, op: c === RED ? 1 : on(gap, 0, 0.6) }); };
        // 挖中間那格：拿走以後變透明，洞裡 5 面都看得到
        const dig = (c, dx, dy) => t => { const P = iso(72, 104, 27), g = t > 0.001 ? c : null, see = c === CENTER ? on(t, 0.5, 0.9) : 0; return h.g(lerp(1, 0.25, see), block(P, g, () => 1, 2.5)) + frame(P, g === CORNER, 3) + (see ? hole(P, () => see, 3) : '') + (g ? move(dx * t, dy * t, bit(P, c, E - 1, 1, c === CORNER ? [RED, RED, RED] : [RED, BLU, BLU], 2.5)) : ''); };
        s += h.g(e, h.line(320, 14, 320, 370, { c: C.pri, w: 4 }) + h.line(14, 190, 626, 190, { c: C.pri, w: 4 }) + cell(0, '黏起來', '少 2 個面', '', RED, two(E, 1, 0, RED)) + cell(1, '切開', '多 2 個面', '', GRN, two(E, 0, 1, GRN)) +
          cell(2, '挖在角上', '少 3、多 3', '不變', BLU, dig(CORNER, 51, -46)) + cell(3, '挖在面中間', '少 1、多 5', '變多', GRN, dig(CENTER, 50, -30)));
      }
      return s;
    },
    prac: [
      { q: '3 個邊長 2 公分的正方體排成一排，黏成一個長方體。它的表面積是多少平方公分？', calc: { f: 'glue', n: 3, s: 2 }, fields: [{ suf: '平方公分' }], ans: [56],
        why: '分開時 2×2×6×3＝72。黏了 2 處，每處藏起來 2 個面，一共少 4 個面：4×4＝16，72－16＝56（平方公分）。寫 64 是只扣了 2 個面；寫 72 是忘了扣。' },
      { q: '一個邊長 4 公分的正方體木塊，從一個角挖掉一個邊長 2 公分的小正方體。剩下木塊的表面積是多少？', calc: { f: 'corner', s: 4, t: 2 },
        opts: ['84 平方公分', '96 平方公分', '72 平方公分'], ans: 1,
        why: '原來 4×4×6＝96。從角上挖，少了 3 個小面，又露出 3 個一樣大的新面，所以還是 96。選 84 是只扣掉 3 個小面（2×2×3＝12），漏了新露出來的 3 個；選 72 是把小正方體的 6 個面都扣掉了，其實它只有 3 個面原本在外面。' },
      { q: '一個邊長 5 公分的正方體木塊，從一個面的正中間往下挖掉一個邊長 1 公分的小正方體，沒有挖穿。剩下木塊的表面積是多少？', calc: { f: 'center', s: 5, t: 1 },
        opts: ['150 平方公分', '149 平方公分', '155 平方公分', '154 平方公分'], ans: 3,
        why: '原來 5×5×6＝150。洞口少 1 個小面，洞裡多 4 個側面和 1 個底，150－1＋5＝154。選 150 是以為挖掉都不變，可是這次不是挖在角上；選 149 是忘了洞裡的新面；選 155 是忘了扣掉洞口。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.Q = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
