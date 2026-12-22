/* anim/Q.js — 🎬 Q 表面積：黏起來、切開、挖一塊（五下單元七）：兩個邊長 3 的正方體 108 → 黏起來少 2 面 90 → 切一刀多 2 面 108；從角上挖 54 不變、從面的正中間挖（沒挖穿）58。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const E = 3, FACE = E * E, ONE = FACE * 6, K = Math.sqrt(3) / 2;
  const CORNER = [2, 2, 2], CENTER = [1, 1, 2];   // 挖掉的是哪一格（3×3×3 裡的座標）
  const S = {
    id: 'Q', title: '表面積：黏起來、切開、挖一塊', icon: '🧊', H: 404,
    key: { e: E, one: ONE, two: ONE * 2, glued: ONE * 2 - FACE * 2, corner: CORNER, center: CENTER, cornerSA: ONE, centerSA: ONE + 4 },   // test 一格一格數
    // A＝黏和切（兩個正方體）；pos＝挖：0 沒挖、1 角上那塊拿走、2 放回去改挖正中間；end＝最後的整理
    v0: { in: 0, A: 1, red: 0, thru: 0, gap: 2, cut: 0, f1: 0, f2: 0, f3: 0, B: 0, pos: 0, less: 0, more: 0, less2: 0, more2: 0, end: 0 },
    steps: [
      { t: '兩個邊長 3 公分的正方體，分開放。一個的表面積是 3×3×6＝54，兩個一共 108 平方公分。', v: { in: 1, f1: 1 } },
      { t: '等一下要把紅色的這兩個面黏在一起。每個面 3×3＝9 平方公分。', v: { red: 1, thru: 1 } },
      { t: '黏起來！兩個紅色的面都藏到裡面了，要扣掉 2 個面，不是 1 個：108－9×2＝90。', v: { gap: 0, f2: 1 }, ms: 1800 },
      { t: '換個地方，跟右邊的面平行切一刀。兩塊各多出 1 個切面，一共多 2 個面：90＋9×2＝108。', v: { red: 0, cut: 1, f3: 1 }, ms: 2600 },
      { t: '再來挖挖看，從正方體的角上挖掉一個邊長 1 公分的小正方體。原來的面少了 3 個小面，每個 1 平方公分。', v: { A: 0, B: 1, pos: 1, less: 1 }, ms: 2200 },
      { t: '可是挖掉的地方，又露出 3 個一樣大的新面。少 3 個、多 3 個，表面積不變，還是 54。', v: { more: 1 } },
      { t: '把小正方體放回去，改從面的正中間往下挖，不要挖穿。這次只少了洞口 1 個小面。', v: { less: 0, more: 0, pos: 2, less2: 1 }, ms: 3200, lin: ['pos'] },
      { t: '變透明看看：洞裡多了 4 個側面和 1 個底，一共 5 個小面。54－1＋5＝58，表面積變多了！', v: { more2: 1 }, ms: 1400 },
      { t: '挖掉一塊，不一定都不變！每次都先數：少了哪些面，又多了哪些面。', v: { B: 0, end: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, lerp = h.lerp, late = t => c1(t * 2 - 1);
      const iso = (ox, oy, u) => (x, y, z) => [ox + (x - y) * K * u, oy + (x + y) * u / 2 - z * u];   // 等角圖：跟 L 一樣，長往右下、寬往左下、高往上
      const SH = [0, 0.14, 0.32];   // 上、左前、右前：同一個底色疊深一點，看得出立體（顏色都走 C）
      const RED = [C.noL, C.no], GRN = [C.okL, C.ok], BLU = [C.blueL, C.blue];
      const line = (p, q, o) => h.line(p[0], p[1], q[0], q[1], o);
      const face = (pts, c, d, edge, w) => h.poly(pts, { fill: c[0] }) + h.poly(pts, { fill: c[1], op: SH[d] || 0 }) + h.poly(pts, { c: edge, w });
      // 長方體 [x0,x1]×[0,E]×[0,E]：三個看得到的面；slab＝底色＋1 公分格線，rim＝粗邊
      const three = (P, x0, x1) => [[P(x0, 0, E), P(x1, 0, E), P(x1, E, E), P(x0, E, E)], [P(x0, E, 0), P(x1, E, 0), P(x1, E, E), P(x0, E, E)], [P(x1, 0, 0), P(x1, E, 0), P(x1, E, E), P(x1, 0, E)]];
      const slab = (P, x0, x1, w) => {
        const gl = { c: C.blue, w: w / 2, op: 0.7 };
        let s = three(P, x0, x1).map((p, d) => h.poly(p, { fill: C.blueL }) + h.poly(p, { fill: C.blue, op: SH[d] || 0 })).join('');
        for (let x = Math.floor(x0) + 1; x < x1 - 0.01; x++) s += line(P(x, 0, E), P(x, E, E), gl) + line(P(x, E, 0), P(x, E, E), gl);
        for (let i = 1; i < E; i++) s += line(P(x0, i, E), P(x1, i, E), gl) + line(P(x0, E, i), P(x1, E, i), gl) + line(P(x1, i, 0), P(x1, i, E), gl) + line(P(x1, 0, i), P(x1, E, i), gl);
        return s;
      };
      const rim = (P, x0, x1, w) => three(P, x0, x1).map(p => h.poly(p, { c: C.ink, w })).join('');
      // 兩塊沿著長排：在 at 分開 gap；red／grn＝分開處那兩個面的顏色；thru＝右邊那塊變透明，才看得到它左邊的面
      const pair = (P, at, gap, o) => {
        const w = o.w, R0 = (x, y, z) => P(x + gap, y, z), c = o.red ? RED : GRN, op = o.red || o.grn || 0;
        const wall = Q => h.g(op, h.poly([Q(at, 0, 0), Q(at, E, 0), Q(at, E, E), Q(at, 0, E)], { fill: c[0], c: c[1], w }));
        return slab(P, 0, at, w) + rim(P, 0, at, w) + wall(P) + (gap > 0.02 ? wall(R0) : '') + h.g(lerp(1, 0.25, o.thru), slab(R0, at, 2 * E, w)) + rim(R0, at, 2 * E, w);
      };
      // 挖過的正方體：一格一格畫（由後往前），只畫沒被隔壁擋住的面；gone＝挖掉那一格，露出來的新面用 nw 染綠
      const block = (P, gone, nw, w) => {
        let s = '';
        const hit = (x, y, z) => !!gone && x === gone[0] && y === gone[1] && z === gone[2], has = (x, y, z) => x < E && y < E && z < E && !hit(x, y, z);
        const one = (p, d, isNew) => { s += face(p, BLU, d, isNew ? C.ink : C.blue, isNew ? w : w / 2); if (isNew) s += h.g(nw, face(p, GRN, d, C.ink, w)); };
        for (let n = 0; n <= 3 * E - 3; n++) for (let x = 0; x < E; x++) for (let y = 0; y < E; y++) {
          const z = n - x - y; if (z < 0 || !has(x, y, z)) continue;
          if (!has(x, y, z + 1)) one([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 0, hit(x, y, z + 1));
          if (!has(x, y + 1, z)) one([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 1, hit(x, y + 1, z));
          if (!has(x + 1, y, z)) one([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 2, hit(x + 1, y, z));
        }
        // 洞口的粗邊最後再描一次，不然會被旁邊的格子蓋住
        const e = gone && (gone === CORNER ? [[[2, 2, 3], [2, 3, 3], [2, 3, 2], [3, 3, 2], [3, 2, 2], [3, 2, 3]]] : [[[1, 1, 3], [2, 1, 3], [2, 2, 3], [1, 2, 3]]]);
        return s + (e || []).map(p => h.poly(p.map(q => P(...q)), { c: C.ink, w })).join('');
      };
      // 正方體的粗邊；角被挖掉時，靠近那個角的三條邊各短一格
      const frame = (P, cut, w) => {
        const e = E - (cut ? 1 : 0);
        return [[[0, E, 0], [E, E, 0]], [[E, E, 0], [E, 0, 0]], [[0, E, 0], [0, E, E]], [[E, 0, 0], [E, 0, E]], [[0, E, E], [0, 0, E]], [[0, 0, E], [E, 0, E]], [[E, E, 0], [E, E, e]], [[0, E, E], [e, E, E]], [[E, 0, E], [E, e, E]]]
          .map(([a, b]) => line(P(...a), P(...b), { c: C.ink, w })).join('');
      };
      // 拿出來的小正方體（從 z0 往上高 t）：cs＝上、左前、右前三個面的顏色
      const bit = (P, [x, y], z0, t, cs) => {
        const X = x + 1, Y = y + 1, z = z0 + t, f = (p, d) => face(p, cs[d], d, C.ink, 2.2);
        return f([P(x, Y, z0), P(X, Y, z0), P(X, Y, z), P(x, Y, z)], 1) + f([P(X, y, z0), P(X, Y, z0), P(X, Y, z), P(X, y, z)], 2) + f([P(x, y, z), P(X, y, z), P(X, Y, z), P(x, Y, z)], 0);
      };
      const shift = (dx, dy, inner) => h.g(1, inner, `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
      const chip = (y, t, c, op) => h.g(op, h.rect(402, y, 226, 44, { fill: c[0], c: c[1], rx: 10 }) + h.text(515, y + 31, t, { size: 24 }));
      let s = '';

      // ── 黏起來、切開 ──
      const a = late(v.A);
      if (a > 0.01) {
        const at = lerp(E, 2, c1(v.cut * 2)), gap = v.gap + 1.6 * c1(v.cut * 2 - 1), u = 34, P = iso(192 - (E + gap) * K * u / 2, 185 - (3 * E + gap) * u / 4 + E * u, u), e1 = P(E, E, 0);
        s += h.g(a * v.in, pair(P, at, gap, { red: v.red, grn: c1(v.cut * 2 - 1), thru: v.thru, w: 2.5 }) + h.text(e1[0] - 44, e1[1] + 32, '邊長 3 公分', { size: 24, op: c1(1 - v.f2 * 3) }));
        s += h.g(a, h.g(v.f1, h.text(515, 46, '一個 3×3×6＝54', { size: 25 }) + h.text(515, 86, '兩個 54×2＝108', { size: 25 }) + h.text(515, 344, '單位：平方公分', { size: 22 })) +
          h.g(v.f2, chip(112, '黏一處：少 2 個面', RED) + h.text(515, 192, '108－18＝90', { size: 30 })) +
          h.g(v.f3, chip(222, '切一刀：多 2 個面', GRN) + h.text(515, 302, '90＋18＝108', { size: 30 })));
      }

      // ── 挖一塊 ──
      const b = late(v.B);
      if (b > 0.01) {
        const P = iso(150, 180, 44), ca = v.pos <= 1 ? v.pos : c1(1 - (v.pos - 1) * 2.5), up = c1((v.pos - 1.45) / 0.25), out = c1((v.pos - 1.7) / 0.3), mid = up > 0.001, gone = mid ? CENTER : ca > 0.001 ? CORNER : null;
        s += h.g(b * lerp(1, 0.22, v.more2), block(P, gone, v.more, 2.2)) + h.g(b, frame(P, gone === CORNER, 2.5));
        if (v.more2 > 0.01) {   // 變透明：洞的底和 4 個側面（靠近我們的兩面半透明，不然會擋住裡面）
          const [x, y, z] = CENTER, X = x + 1, Y = y + 1, Z = z + 1, q = (p, d, op) => h.g(op, face(p, GRN, d, C.ink, 2));
          s += h.g(b * v.more2, q([P(x, y, z), P(X, y, z), P(X, Y, z), P(x, Y, z)], 0) + q([P(x, y, z), P(X, y, z), P(X, y, Z), P(x, y, Z)], 1) + q([P(x, y, z), P(x, Y, z), P(x, Y, Z), P(x, y, Z)], 2) +
            q([P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)], 1, 0.35) + q([P(X, y, z), P(X, Y, z), P(X, Y, Z), P(X, y, Z)], 2, 0.35));
        }
        if (!mid && ca > 0.001) s += h.g(b, shift(178 * ca, -60 * ca, bit(P, CORNER, E - 1, 1, [RED, RED, RED])));   // 三個紅色的面＝原來在外面的面
        const pc = P(CENTER[0] + 1, CENTER[1] + 1, E + 1);
        if (mid) s += h.g(b, shift((328 - pc[0]) * out, (120 - pc[1]) * out, bit(P, CENTER, E, up, [RED, BLU, BLU])));   // 只有上面那一面原來在外面
        const l1 = late(v.less), l2 = late(v.less2);
        s += h.g(b, h.text(82, 338, '邊長 3 公分', { size: 24 }) + h.text(328, 194, '邊長 1 公分', { size: 22, op: Math.max(l1, l2) }) + h.text(200, 384, '每個小面 1×1＝1 平方公分', { size: 24, op: Math.max(l1, l2) }) + h.text(515, 46, '原來 3×3×6＝54', { size: 25 }) +
          chip(66, '少 3 個小面', RED, l1) + chip(118, '多 3 個小面', GRN, v.more) + h.g(v.more, h.text(515, 218, '54－3＋3＝54', { size: 30 }) + h.text(515, 260, '不變！', { size: 32 })) +
          chip(66, '少 1 個小面', RED, l2) + chip(118, '多 5 個小面', GRN, v.more2));
        const q = 38, sq = (i, j, t) => h.rect(496 + i * q, 212 + j * q, q, q, { fill: C.okL, c: C.ink }) + h.text(515 + i * q, 239 + j * q, t, { size: 22 });   // 洞攤平：1 個底＋4 個側面
        s += h.g(b * v.more2, sq(0, 0, '底') + sq(-1, 0, '側') + sq(1, 0, '側') + sq(0, -1, '側') + sq(0, 1, '側') + h.text(515, 330, '54－1＋5＝58', { size: 30 }) + h.text(515, 372, '變多！', { size: 32 }));
      }

      // ── 整理 ──
      const e = late(v.end);
      if (e > 0.01) {
        const card = (i, t, l1, l2, c, pic) => { const x = i % 2 ? 326 : 12, y = i > 1 ? 206 : 10; return h.rect(x, y, 302, 186, { fill: C.paper, c: c[1], w: 3, rx: 14 }) + pic(x, y) + h.text(x + 208, y + 46, t, { size: 25 }) + h.text(x + 208, y + 96, l1, { size: 24 }) + h.rect(x + 134, y + 120, 148, 44, { fill: c[0], rx: 10 }) + h.text(x + 208, y + 151, l2, { size: 26 }); };
        const two = (at, gap, o) => (x, y) => pair(iso(x + 68 - (E + gap) * K * 6, y + 93 - (3 * E + gap) * 3 + E * 12, 12), at, gap, Object.assign({ thru: 1, w: 1.5 }, o)), dig = c => (x, y) => { const P = iso(x + 68, y + 93, 19); return block(P, c, 1, 1.5) + frame(P, c === CORNER, 1.8); };
        s += h.g(e, card(0, '黏起來', '黏一處', '少 2 個面', RED, two(E, 0, { red: 1 })) + card(1, '切開', '切一刀', '多 2 個面', GRN, two(E, 1.3, { grn: 1 })) +
          card(2, '挖在角上', '少 3、多 3', '不變', BLU, dig(CORNER)) + card(3, '挖在面中間', '少 1、多 5', '變多', GRN, dig(CENTER)));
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
