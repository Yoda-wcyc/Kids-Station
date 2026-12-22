/* anim/N.js — 🎬 N 容積：盒子有厚度（五下單元三）：沒有蓋子的盒子外面 12×8×6、厚 1 公分 → 轉到上面看長和寬（兩邊都扣）→ 轉到前面看高（只有底扣一次）→ 裡面 10×6×5＝300。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const L = 12, W = 8, T = 6, D = 1, l = L - 2 * D, w = W - 2 * D, t = T - D, V = l * w * t;
  const S = {
    id: 'N', title: '容積：盒子有厚度', icon: '📦', H: 404,
    key: { L, W, T, D, l, w, t, V, out: L * W * T, lidT: T - 2 * D },
    // 視角：yaw 左右轉、pit 往下看幾度、u 一公分畫多大、cx cy 中心；cut＝前面那片拿掉；a～e＝左右前後底亮起來；fill＝裝到多高、up＝搬出來多高
    v0: { yaw: 35, pit: 32, u: 21, cx: 215, cy: 185, cut: 0, a: 0, b: 0, c: 0, d: 0, e: 0, lid: 0, out: 1, thk: 0, dl: 0, dw: 0, dh: 0, dlid: 0, fill: 0, up: 0, inn: 0, fm: 0, sum: 0 },
    steps: [
      { t: '這個盒子沒有蓋子。從外面量，長 12 公分、寬 8 公分、高 6 公分。', v: {} },
      { t: '盒子的每一面都厚 1 公分，這些地方裝不了東西。要算容積，得看「內部」，也就是裡面有多大。', v: { a: 1, b: 1, c: 1, d: 1, e: 1, thk: 1 } },
      { t: '先看長：從上面往下看，左邊有一片、右邊也有一片。兩片都要扣，12－1－1＝10 公分。', v: { yaw: 0, pit: 90, u: 27, cx: 200, cy: 178, c: 0, d: 0, e: 0, out: 0, thk: 0, dl: 1 }, ms: 1800 },
      { t: '再看寬：前面有一片、後面也有一片。一樣扣兩次，8－1－1＝6 公分。', v: { a: 0, b: 0, c: 1, d: 1, dw: 1 }, ms: 1200 },
      { t: '最後看高：從前面切開來看，上面沒有蓋子，只有底下一片。只扣一次，6－1＝5 公分。', v: { pit: 0, cy: 186, cut: 1, c: 0, d: 0, e: 1, dh: 1 }, ms: 1800 },
      { t: '如果有蓋子，上面也多一片，高才要扣兩次：6－1－1＝4 公分。', v: { lid: 1, dlid: 1 }, ms: 1200 },
      { t: '這個盒子沒有蓋子，所以高是 5 公分。把裡面裝滿看看！', v: { lid: 0, dlid: 0, e: 0, cut: 0, yaw: 35, pit: 32, u: 21, cx: 215, cy: 185, fill: t }, ms: 2400 },
      { t: '把裡面的空間搬出來：長 10、寬 6、高 5。容積＝10×6×5＝300 立方公分。', v: { u: 15, cy: 246, up: 8.5, inn: 1, fm: 1 }, ms: 1800 },
      { t: '記住：長和寬兩邊都要扣，沒有蓋子的高只扣底。扣完再用裡面的長×寬×高！', v: { sum: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, rad = Math.PI / 180, sy = Math.sin(v.yaw * rad), cy = Math.cos(v.yaw * rad), sp = Math.sin(v.pit * rad), cp = Math.cos(v.pit * rad);
      // x 往右、y 往前（靠近我們）、z 往上；正投影
      const P = (x, y, z) => { x -= L / 2; y -= W / 2; z -= T / 2; return [v.cx + (x * cy - y * sy) * v.u, v.cy + ((x * sy + y * cy) * sp - z * cp) * v.u]; };
      const face = (p, k, f, c, hl) => { p = p.map(q => P(...q)); return h.poly(p, { fill: C.paper }) + h.poly(p, { fill: c, op: k }) + (hl > 0.01 ? h.poly(p, { fill: C.priL, op: hl }) + h.poly(p, { fill: C.pri, op: hl * k * 0.8 }) : '') + h.poly(p, { c: C.ink, w: f }); };
      // 一塊板子：只畫看得到的上、前、右三面（一面變成一條線就不畫）；mt、mf＝盒子裡看得到的底和後面，淡一點才分得出板子和空的地方
      const slab = (x0, x1, y0, y1, z0, z1, o) => h.g(o.op,
        (sp > 0.02 ? face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 0.24 * (o.mt || 1), 1.6, o.c || C.mute, o.hl) : '') +
        (cp > 0.02 ? face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], 0.4 * (o.mf || 1), 1.6, o.c || C.mute, o.hl) : '') +
        (sy * cp > 0.02 ? face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], 0.58, 1.6, o.c || C.mute, o.hl) : ''));
      const lab = (p, dx, dy, s, o) => { const q = P(...p); return h.text(q[0] + dx, q[1] + dy, s, o); };
      // 尺寸線：兩頭有小豎線
      const dim = (p, q, o) => { const a = P(...p), b = P(...q), n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[1] - a[1]) / n * 7, uy = (a[0] - b[0]) / n * 7; return h.line(...a, ...b, o) + h.line(a[0] - ux, a[1] - uy, a[0] + ux, a[1] + uy, o) + h.line(b[0] - ux, b[1] - uy, b[0] + ux, b[1] + uy, o); };
      let s = '';

      // 由遠到近：底 → 左 → 後 → 裡面的空間 → 前 → 右
      s += slab(0, L, 0, W, 0, D, { hl: v.e, mt: 0.3 }) + slab(0, D, 0, W, D, T, { hl: v.a }) + slab(D, L - D, 0, D, D, T, { hl: v.d, mf: 0.4 });
      const inner = v.fill > 0.01 ? slab(D, L - D, D, W - D, D + v.up, D + v.up + v.fill, { c: C.blue }) : '';
      if (v.up < t) s += inner;   // 還沒完全離開盒子：會被前面、右邊的板子擋住
      s += slab(D, L - D, D, W - D, T - D, T, { hl: 1, op: v.lid }) + slab(D, L - D, W - D, W, D, T, { hl: v.c, op: 1 - v.cut }) + slab(L - D, L, 0, W, D, T, { hl: v.b });
      if (v.up >= t) s += inner;

      // 外面的長、寬、高
      const o = { size: 24, op: c1(v.out * 2 - 1) };
      s += lab([L / 2, W, 0], -22, 36, '長 12 公分', { ...o, anchor: 'end' }) + lab([L, W / 2, 0], 22, 34, '寬 8 公分', { ...o, anchor: 'start' }) + lab([L, 0, T / 2], 12, 8, '高 6 公分', { ...o, anchor: 'start' });
      // 厚度
      const a0 = P(D / 2, W * 0.55, T);
      s += h.g(c1(v.thk * 2 - 1), h.line(a0[0], a0[1], 62, 58, { c: C.ink, w: 2.5 }) + h.circ(a0[0], a0[1], 4) + h.text(82, 46, '厚 1 公分', { size: 26 }));

      // 從上面看
      const top = c1(v.dl * 3 - 2) * c1(v.pit / 10 - 8), mid = c1(v.a * 2 - 1), wid = c1(v.dw * 2 - 1);
      const line = { w: 2.5, c: C.ink }, M = L * 0.3;
      s += h.g(top, dim([0, W + 0.55, T], [L, W + 0.55, T], line) + lab([L / 2, W + 0.55, T], 0, 32, '外面 12 公分', { size: 24 }));
      s += h.g(top * mid, lab([D / 2, W / 2, T], 0, 8, '1', { size: 24 }) + lab([L - D / 2, W / 2, T], 0, 8, '1', { size: 24 }) + dim([D, W / 2, T], [L - D, W / 2, T], line) + lab([L / 2, W / 2, T], 0, -14, '裡面 10 公分', { size: 26 }));
      s += h.g(top * wid, lab([M, D / 2, T], 0, 8, '1', { size: 24 }) + lab([M, W - D / 2, T], 0, 8, '1', { size: 24 }) + dim([M, D, T], [M, W - D, T], line) + lab([M, W / 2, T], 14, 8, '裡面 6 公分', { size: 26, anchor: 'start' }) + dim([L + 0.55, 0, T], [L + 0.55, W, T], line) + lab([L + 0.55, W / 2, T], 10, 8, '8', { size: 24, anchor: 'start' }));
      // 從前面看
      const fr = c1(v.dh * 3 - 2) * c1(1 - v.pit / 8) * c1(1 - v.yaw / 5), li = c1(v.dlid * 2 - 1);
      s += h.g(fr, lab([M, W, D / 2], 0, 8, '1', { size: 24 }) + dim([L + 0.55, W, 0], [L + 0.55, W, T], line) + lab([L + 0.55, W, T / 2], 10, 8, '6', { size: 24, anchor: 'start' }) + h.text(v.cx, 296, '從前面切開來看', { size: 24 }));
      s += h.g(fr * c1(1 - v.dlid * 2), dim([M, W, D], [M, W, T], line) + lab([M, W, (D + T) / 2], 14, 8, '裡面 5 公分', { size: 26, anchor: 'start' }) + lab([L / 2, W, T], 0, -20, '上面沒有蓋子', { size: 24 }));
      s += h.g(fr * li, lab([M, W, T - D / 2], 0, 8, '1', { size: 24 }) + dim([M, W, D], [M, W, T - D], line) + lab([M, W, T / 2], 14, 8, '剩 4 公分', { size: 26, anchor: 'start' }) + lab([L / 2, W, T], 0, -20, '多了蓋子', { size: 24 }));
      // 搬出來的空間
      const q = c1(v.inn * 3 - 2), zb = D + v.up;
      s += h.g(q, lab([D, W / 2, zb + t], -8, -10, '寬 6', { size: 24, anchor: 'end' }) + lab([L / 2, D, zb + t], 14, -12, '長 10', { size: 24, anchor: 'start' }) + lab([L - D, D, zb + t / 2], 10, 8, '高 5', { size: 24, anchor: 'start' }));

      // 右邊的紀錄
      const X = 432, row = (y, k, x) => h.g(k, h.rect(X - 10, y - 30, 204, 42, { fill: C.blueL, rx: 9 }) + h.text(X, y, x, { size: 24, anchor: 'start' }));
      s += h.text(X + 92, 44, '裡面有多大？', { size: 24, op: top || v.dw ? c1(v.dl * 2 - 1) : 0 });
      s += row(92, c1(v.dl * 2 - 1), '長 12－1－1＝10') + row(142, wid, '寬 8－1－1＝6') + row(192, c1(v.dh * 2 - 1), '高 6－1＝5');
      s += h.g(li, h.rect(X - 10, 222, 204, 76, { fill: C.priL, c: C.pri, rx: 10 }) + h.text(X + 92, 252, '有蓋子的高', { size: 24 }) + h.text(X + 92, 284, '6－1－1＝4', { size: 24 }));
      s += h.g(c1(v.fm * 2 - 1), h.text(X + 92, 246, '10×6×5＝300', { size: 28 }) + h.text(X + 92, 284, '300 立方公分', { size: 28 }));
      s += h.g(v.sum, h.rect(30, 350, 580, 46, { fill: C.priL, c: C.pri, rx: 12 }) + h.text(320, 382, '容積＝裡面的長×寬×高＝300 立方公分', { size: 26 }));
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
