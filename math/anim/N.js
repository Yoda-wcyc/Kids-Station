/* anim/N.js — 🎬 N 容積：盒子有厚度（五下單元三）：沒有蓋子的盒子外面 12×8×6、厚 1 公分 → 轉到上面看長和寬（兩邊都扣）→ 轉到前面看高（只有底扣一次）→ 裡面 10×6×5＝300。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：要扣掉的板子變紅、裡面的空間是藍色；旁白、數字、練習都跟原版一樣。 */
(function (G) {
  'use strict';
  const L = 12, W = 8, T = 6, D = 1, l = L - 2 * D, w = W - 2 * D, t = T - D, V = l * w * t;
  const S = {
    id: 'N', title: '容積：盒子有厚度', icon: '📦', H: 372, look: 2,
    key: { L, W, T, D, l, w, t, V, out: L * W * T, lidT: T - 2 * D },
    // 視角：yaw 左右轉、pit 往下看幾度、u 一公分畫多大、cx cy 中心；cut＝前面那片拿掉；a～e＝左右前後底亮起來；fill＝裝到多高、up＝搬出來（0→1）
    v0: { in: 0, yaw: 35, pit: 32, u: 23, cx: 240, cy: 168, cut: 0, a: 0, b: 0, c: 0, d: 0, e: 0, lid: 0, out: 1, thk: 0, dl: 0, dw: 0, dh: 0, dlid: 0, fill: 0, up: 0, inn: 0, fm: 0, sum: 0 },
    steps: [
      { t: '這個盒子沒有蓋子。從外面量，長 12 公分、寬 8 公分、高 6 公分。', v: { in: 1 }, ms: 1300, lin: ['in'] },
      { t: '盒子的每一面都厚 1 公分，這些地方裝不了東西。要算容積，得看「內部」，也就是裡面有多大。', v: { a: 1, b: 1, c: 1, d: 1, e: 1, thk: 1 }, ms: 1600, lin: ['a', 'b', 'c', 'd', 'e', 'thk'] },
      { t: '先看長：從上面往下看，左邊有一片、右邊也有一片。兩片都要扣，12－1－1＝10 公分。', v: { yaw: 0, pit: 90, u: 28, cx: 188, cy: 160, c: 0, d: 0, e: 0, out: 0, thk: 0, dl: 1 }, ms: 1800 },
      { t: '再看寬：前面有一片、後面也有一片。一樣扣兩次，8－1－1＝6 公分。', v: { a: 0, b: 0, c: 1, d: 1, dw: 1 }, ms: 1600 },
      { t: '最後看高：從前面切開來看，上面沒有蓋子，只有底下一片。只扣一次，6－1＝5 公分。', v: { pit: 0, cy: 186, cut: 1, c: 0, d: 0, e: 1, dh: 1 }, ms: 2000 },
      { t: '如果有蓋子，上面也多一片，高才要扣兩次：6－1－1＝4 公分。', v: { lid: 1, dlid: 1 }, ms: 1700 },
      { t: '這個盒子沒有蓋子，所以高是 5 公分。把裡面裝滿看看！', v: { lid: 0, dlid: 0, e: 0, cut: 0, yaw: 35, pit: 32, u: 23, cx: 196, cy: 190, fill: t }, ms: 2800 },
      { t: '把裡面的空間搬出來：長 10、寬 6、高 5。容積＝10×6×5＝300 立方公分。', v: { u: 19, cx: 152, cy: 196, up: 1, inn: 1, fm: 1 }, ms: 3000 },
      { t: '記住：長和寬兩邊都要扣，沒有蓋子的高只扣底。扣完再用裡面的長×寬×高！', v: { sum: 1 }, ms: 3600, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, rad = Math.PI / 180, sy = Math.sin(v.yaw * rad), cy = Math.cos(v.yaw * rad), sp = Math.sin(v.pit * rad), cp = Math.cos(v.pit * rad);
      const part = (x, a, b) => { const k = c1((x - a) / (b - a)); return k * k * (3 - 2 * k); }, out = p => 1 - part(p, 0, 0.15);
      // x 往右、y 往前（靠近我們）、z 往上；正投影
      const P = (x, y, z) => { x -= L / 2; y -= W / 2; z -= T / 2; return [v.cx + (x * cy - y * sy) * v.u, v.cy + ((x * sy + y * cy) * sp - z * cp) * v.u]; };
      const poly = (p, o) => h.poly(p, o);
      const face = (p, k, c, hl) => poly(p, { fill: C.paper }) + poly(p, { fill: c, op: k }) + (hl > 0.01 ? h.g(hl, poly(p, { fill: C.noL }) + poly(p, { fill: C.no, op: 0.25 + k * 0.7 })) : '') + poly(p, { c: C.ink, w: 3 });
      // 一塊板子：只畫看得到的上、前、右三面（一面變成一條線就不畫）；mt、mf＝盒子裡看得到的底和後面，淡一點才分得出板子和空的地方；dx、dy＝整塊在畫面上移多遠
      const slab = (x0, x1, y0, y1, z0, z1, o) => { const Q = a => a.map(q => { const r = P(...q); return [r[0] + (o.dx || 0), r[1] + (o.dy || 0)]; }), c = o.c || C.pri; return h.g(o.op,
        (sp > 0.02 ? face(Q([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]), 0.26 * (o.mt || 1), c, o.hl) : '') +
        (cp > 0.02 ? face(Q([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]), 0.45 * (o.mf || 1), c, o.hl) : '') +
        (sy * cp > 0.02 ? face(Q([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]), 0.65, c, o.hl) : '')); };
      const lab = (p, dx, dy, s, o) => { const q = P(...p); return h.text(q[0] + dx, q[1] + dy, s, { size: 34, ...o }); };
      // 尺寸線：兩頭有小豎線
      const dim = (p, q) => { const a = P(...p), b = P(...q), n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[1] - a[1]) / n * 9, uy = (a[0] - b[0]) / n * 9, o = { w: 4 }; return h.seg(a, b, o) + h.line(a[0] - ux, a[1] - uy, a[0] + ux, a[1] + uy, o) + h.line(b[0] - ux, b[1] - uy, b[0] + ux, b[1] + uy, o); };
      const tx = (s, size, fill) => h.text(0, 0, s, { size, fill });
      // 桌面：從上面看時整張都是桌子，從前面看時只在盒子下面
      let s = h.band(v.pit < 32 ? h.lerp(v.cy + T / 2 * v.u, 170, v.pit / 32) : h.lerp(170, -20, (v.pit - 32) / 58), C.okL);

      // 由遠到近：底 → 左 → 後 → 裡面的空間 → 前 → 右。板子亮紅色＝要扣掉的；最後一步再亮一輪
      const lit = (k, i) => Math.max(part(k, i * 0.14, i * 0.14 + 0.3), part(v.sum, [0, 0, 0.25, 0.25, 0.5][i], [0.15, 0.15, 0.4, 0.4, 0.65][i]));
      const hl = [v.a, v.b, v.c, v.d, v.e].map(lit), f = t * part(v.fill / t, 0.5, 1), side = part(v.up, 0.4, 0.95), lift = 5.4 * part(v.up, 0, 0.42), mv = { dx: 278 * side, dy: 88 * side };
      s += slab(0, L, 0, W, 0, D, { hl: hl[4], mt: 0.3 }) + slab(0, D, 0, W, D, T, { hl: hl[0] }) + slab(D, L - D, 0, D, D, T, { hl: hl[3], mf: 0.4 });
      // 裡面的空間（藍色）：先裝滿，再搬到旁邊；搬出來後畫 1 公分的格子
      let inner = f > 0.01 ? slab(D, L - D, D, W - D, D + lift, D + lift + f, { c: C.blue, ...mv }) : '';
      if (v.up > 0.01) {
        const z0 = D + lift, z1 = z0 + f, g = (p, q) => { const a = P(...p), b = P(...q); return h.line(a[0] + mv.dx, a[1] + mv.dy, b[0] + mv.dx, b[1] + mv.dy, { c: C.blue, w: 1.6 }); }; let q = '';
        for (let x = D + 1; x < L - D; x++) q += g([x, D, z1], [x, W - D, z1]) + g([x, W - D, z0], [x, W - D, z1]);
        for (let y = D + 1; y < W - D; y++) q += g([D, y, z1], [L - D, y, z1]) + g([L - D, y, z0], [L - D, y, z1]);
        for (let z = z0 + 1; z < z1 - 0.01; z++) q += g([D, W - D, z], [L - D, W - D, z]) + g([L - D, D, z], [L - D, W - D, z]);
        inner += h.g(part(v.up, 0, 0.3), q);
      }
      if (lift < t) s += inner;   // 還沒完全離開盒子：會被前面、右邊的板子擋住
      // 從上面、從前面看時，裡面塗淡藍
      const zt = T - D * v.lid, flat = (1 - part(v.out, 0, 0.3)) * Math.max(part(v.pit, 80, 90), 1 - part(v.pit, 0, 10)) * c1(1 - v.yaw / 5);
      s += h.g(flat, h.poly((v.pit > 45 ? [[D, D, T], [L - D, D, T], [L - D, W - D, T], [D, W - D, T]] : [[D, W, D], [L - D, W, D], [L - D, W, zt], [D, W, zt]]).map(q => P(...q)), { fill: C.blueL, c: C.ink, w: 3 }));
      const lz = 2.2 * (1 - part(v.lid, 0, 0.8));
      s += slab(D, L - D, D, W - D, T - D + lz, T + lz, { hl: 1, op: c1(v.lid * 3) }) + slab(D, L - D, W - D, W, D, T, { hl: hl[2], op: 1 - v.cut }) + slab(L - D, L, 0, W, D, T, { hl: hl[1] });
      if (lift >= t) s += inner;

      // 外面的長、寬、高
      const o0 = v.fill || v.dl ? 0 : out(v.thk);
      s += h.g(o0, [[[L / 2, W, 0], -92, 46, '長 12 公分'], [[L, W / 2, 0], 92, 46, '寬 8 公分'], [[L, 0, T / 2], 94, 12, '高 6 公分']].map(([p, x, y, w], i) => { const q = P(...p); return h.pop(q[0] + x, q[1] + y, part(v.in, i * 0.3, i * 0.3 + 0.35), tx(w, 34)); }).join(''));
      // 厚度：指著右邊那片板子的上緣
      const a0 = P(L - D / 2, W * 0.35, T);
      s += h.g(out(v.dl), h.g(part(v.thk, 0.5, 0.7), h.line(a0[0], a0[1], 478, 72, { w: 4 }) + h.circ(a0[0], a0[1], 7)) + h.pop(530, 56, part(v.thk, 0.6, 0.9), tx('厚 1 公分', 40, C.no)));

      // 從上面看
      const top = c1(v.pit / 10 - 8), mid = part(v.dl, 0.8, 1) * (1 - part(v.dw, 0, 0.2)), wid = part(v.dw, 0.3, 0.6), M = L * 0.24, one = (p, k) => { const q = P(...p); return h.pop(q[0], q[1] - 18, k, tx('1', 34)); };
      // 板子太薄，1 拉線標到外面；dir＝-1 往上、1 往下
      const thick = (p, k, dir) => { const q = P(...p); return h.g(k, h.circ(q[0], q[1], 5) + h.line(q[0], q[1], q[0], q[1] + dir * 24, { w: 4 })) + h.pop(q[0], q[1] + (dir > 0 ? 54 : -32), k, tx('1', 34)); };
      s += h.g(top * mid, dim([0, W + 0.55, T], [L, W + 0.55, T]) + lab([L / 2, W + 0.55, T], 0, 44, '外面 12 公分') + one([D / 2, W / 2, T], mid) + one([L - D / 2, W / 2, T], mid) + dim([D + 0.2, W / 2, T], [L - D - 0.2, W / 2, T]) + lab([L / 2, W / 2, T], 0, -18, '裡面 10 公分', { size: 36, fill: C.blue }));
      s += h.g(top * wid, thick([1.7, D / 2, T], wid, -1) + thick([1.7, W - D / 2, T], wid, 1) + dim([M, D + 0.2, T], [M, W - D - 0.2, T]) + lab([M, W / 2, T], 18, 12, '裡面 6 公分', { size: 36, anchor: 'start', fill: C.blue }) + dim([L + 0.55, 0, T], [L + 0.55, W, T]) + lab([L + 0.55, W / 2, T], 14, 12, '8', { anchor: 'start' }));
      // 從前面看
      const fr = part(v.dh, 0.75, 1) * c1(1 - v.pit / 8) * c1(1 - v.yaw / 5), li = part(v.dlid, 0.5, 0.8), no = 1 - part(v.dlid, 0, 0.2);
      s += h.g(fr, thick([1.7, W, D / 2], fr, 1) + dim([L + 0.55, W, 0], [L + 0.55, W, T]) + lab([L + 0.55, W, T / 2], 14, 12, '6', { anchor: 'start' }));
      s += h.g(fr * no, dim([M, W, D + 0.2], [M, W, T]) + lab([M, W, (D + T) / 2], 18, 12, '裡面 5 公分', { size: 36, anchor: 'start', fill: C.blue }) + lab([L / 2, W, T], 0, -20, '上面沒有蓋子'));
      s += h.g(fr * li, thick([1.7, W, T - D / 2], li, -1) + dim([M, W, D + 0.2], [M, W, T - D - 0.2]) + lab([M, W, T / 2], 18, 12, '剩 4 公分', { size: 36, anchor: 'start', fill: C.no }) + lab([L / 2, W, T], 0, -20, '如果有蓋子', { fill: C.no }));

      // 右邊：上面是正在算的，下面是算好的（藍色牌子）
      const X = 514, eq = (p, t1, t2, c) => h.pop(X, 62, p, tx(t1, 42)) + h.pop(X, 112, p, tx(t2, 46, c || C.blue)), chip = (y, p, t1) => h.pop(X, y, p, h.rect(-66, -27, 132, 50, { fill: C.paper, c: C.blue, w: 4, rx: 12 }) + h.text(0, 11, t1, { size: 36, fill: C.blue }));
      const now = out(v.fill / t);
      s += h.g(now * out(v.dw), eq(part(v.dl, 0.8, 1), '12－1－1', '＝10')) + h.g(now * out(v.dh), eq(part(v.dw, 0.5, 0.8), '8－1－1', '＝6')) + h.g(now * no, eq(part(v.dh, 0.8, 1), '6－1', '＝5')) + h.g(now, eq(li, '6－1－1', '＝4', C.no));
      s += h.g(1 - part(v.inn, 0, 0.15), chip(182, part(v.dl, 0.9, 1), '長 10') + chip(242, part(v.dw, 0.7, 1), '寬 6') + h.g(1 - 0.4 * v.lid, chip(302, part(v.dh, 0.9, 1), '高 5')));

      // 搬出來的空間：長、寬、高
      const zb = D + lift, at = (p, dx, dy, i, s1, an) => { const q = P(...p); return h.pop(q[0] + mv.dx + dx, q[1] + mv.dy + dy, part(v.inn, 0.8 + i * 0.05, 0.9 + i * 0.05), h.text(0, 0, s1, { size: 36, anchor: an, fill: C.blue })); };
      s += at([L / 2, W - D, zb], -12, 42, 0, '長 10', 'end') + at([L - D, W / 2, zb], 12, 42, 1, '寬 6', 'start') + at([L - D, D, zb + t / 2], 12, 12, 2, '高 5', 'start');
      s += h.g(out(v.sum), h.pop(320, 356, part(v.fm, 0.88, 1), tx('10×6×5＝300 立方公分', 42)));
      // 記住：兩邊、兩邊、只有底
      [['長扣兩邊', 106, 0.05], ['寬扣兩邊', 320, 0.3], ['高只扣底', 534, 0.55]].forEach(([w, x, k]) => { s += h.pop(x, 40, part(v.sum, k, k + 0.15), tx(w, 42, C.no)); });
      s += h.pop(320, 356, part(v.sum, 0.75, 1), tx('容積＝裡面的長×寬×高', 42, C.blue));
      return s;
    },
    prac: [
      { q: '一個沒有蓋子的長方體盒子，外部長 16 公分、寬 12 公分、高 9 公分，每一面都厚 1 公分。它的容積是多少？', calc: { f: 'inner', L: 16, W: 12, T: 9, D: 1, lid: 0 },
        opts: ['1,320 立方公分', '980 立方公分', '1,120 立方公分', '1,728 立方公分'], ans: 2,
        why: '內部長 16－1－1＝14、寬 12－1－1＝10；沒有蓋子，高只扣底：9－1＝8。14×10×8＝1,120（立方公分）。1,320 是長、寬都只扣了一邊；980 是高也扣了兩次；1,728 是忘了扣厚度。' },
      { q: '一個有蓋子的長方體木箱，外部長 12 公分、寬 10 公分、高 7 公分，每一面都厚 1 公分。它的容積是幾立方公分？', calc: { f: 'inner', L: 12, W: 10, T: 7, D: 1, lid: 1 }, fields: [{ suf: '立方公分' }], ans: [400],
        why: '有蓋子，上面和底下各有一片，高也要扣兩次：7－1－1＝5。內部長 12－1－1＝10、寬 10－1－1＝8，10×8×5＝400（立方公分）。如果算出 480，是高只扣了一次；算出 840，是忘了扣厚度。' },
      { q: '一個沒有蓋子的長方體盒子，外部長 24 公分、寬 14 公分、高 12 公分，每一面都厚 2 公分。內部的長、寬、高各是幾公分？', calc: { f: 'dims', L: 24, W: 14, T: 12, D: 2, lid: 0 }, fields: [{ lab: '長', suf: '公分' }, { lab: '寬', suf: '公分' }, { lab: '高', suf: '公分' }], ans: [20, 10, 10],
        why: '這次厚 2 公分。長 24－2－2＝20、寬 14－2－2＝10，兩邊都要扣；沒有蓋子，高只扣底：12－2＝10。如果長寫 22、寬寫 12，是只扣了一邊；高寫 8，是多扣了一次。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.N = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
