/* anim/O.js — 🎬 O 水位上升就是體積（五下單元三）：水缸內部 20×10、水深 5 → 放進石頭 → 水深 8；把上升的那一層搬出來 20×10×3＝600。
   石頭是真的 600 立方公分的多面體，水位照「沉在水裡的體積」算出來，不是寫死的。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：石頭吊著慢慢沉下去，上升的那一層是橘色；旁白、數字、練習都跟原版一樣。 */
(function (G) {
  'use strict';
  const L = 20, W = 10, T = 10, A0 = 5, V = 600, AREA = L * W, UP = V / AREA, B = A0 + UP, HALF = 3;   // HALF＝露出水面那一步，石頭離缸底多高

  // ---- 石頭：四圈七邊形疊起來、上下封口，再等比例縮放到剛好 600 ----
  const N7 = [0, 1, 2, 3, 4, 5, 6], RING = [[4.9, 3.1, 0], [6.9, 4.05, 1.7], [6.3, 3.75, 4.4], [3.6, 2.4, 6.1]], WOB = [1, 0.93, 1.04, 0.95, 1.02, 0.92, 1];
  const raw = RING.map(([a, b, z], k) => N7.map(i => { const g = (i + (k % 2) * 0.5) / 7 * 2 * Math.PI; return [a * WOB[(i + k) % 7] * Math.cos(g), b * WOB[(i + k) % 7] * Math.sin(g), z]; }));
  const tris = [];
  for (let k = 0; k < 3; k++) N7.forEach(i => { const j = (i + 1) % 7, a = raw[k], b = raw[k + 1]; if (k % 2) tris.push([a[i], a[j], b[j]], [a[i], b[j], b[i]]); else tris.push([a[i], a[j], b[i]], [a[j], b[j], b[i]]); });
  for (let i = 1; i < 6; i++) { tris.push([raw[0][0], raw[0][i + 1], raw[0][i]], [raw[3][0], raw[3][i], raw[3][i + 1]]); }
  const det = (p, q, r) => p[0] * (q[1] * r[2] - q[2] * r[1]) - p[1] * (q[0] * r[2] - q[2] * r[0]) + p[2] * (q[0] * r[1] - q[1] * r[0]);
  // 多邊形用水平面 z 切開，留下面（sg＝1）或上面（sg＝-1）
  const cut = (p, z, sg) => { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], da = (z - a[2]) * sg, db = (z - b[2]) * sg; if (da >= 0) o.push(a); if (da * db < 0) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]); } }); return o.length > 2 ? o : null; };
  // z 以下的體積：每一片跟水面上的一點圍成四面體，加起來
  const below = (F, z) => F.reduce((s, f) => { const p = cut(f, z, 1); if (p) for (let i = 1; i < p.length - 1; i++) s += det(...[p[0], p[i], p[i + 1]].map(q => [q[0], q[1], q[2] - z])) / 6; return s; }, 0);
  const K = Math.cbrt(V / below(tris, 99)), ROCK = tris.map(f => f.map(q => q.map(x => x * K)));
  // 石頭底部離缸底 rz 公分時的水深：水深＝（原來的水＋沉在水裡的體積）÷底面積
  const level = rz => { let a = A0, b = T; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (A0 + below(ROCK, m - rz) / AREA > m) a = m; else b = m; } return (a + b) / 2; };

  const S = {
    id: 'O', title: '水位上升就是體積', icon: '🪨', H: 370, look: 2,
    key: { L, W, T, a: A0, b: B, up: UP, V, rock: ROCK, level, below },
    v0: { in: 0, tk: 0, rz: 11, d8: 0, hot: 0, up: 0, r1: 0, r2: 0, bad: 0, half: 0, sum: 0 },
    steps: [
      { t: '石頭的形狀不規則，量不出長、寬、高。它的體積要怎麼算呢？', v: { in: 1 }, ms: 1300 },
      { t: '準備一個水缸：內部長 20 公分、寬 10 公分，水深 5 公分。把石頭慢慢放進去……', v: { tk: 1, rz: 5.6 }, ms: 2800, lin: ['tk', 'rz'] },
      { t: '石頭完全沉到水裡，水沒有溢出來。水被石頭擠開，水深變成 8 公分！', v: { rz: 0, d8: 1 }, ms: 2800, lin: ['rz', 'd8'] },
      { t: '水沒有變多，水位卻上升了。上升的這一層，就跟石頭一樣大！', v: { hot: 1 }, ms: 1700, lin: ['hot'] },
      { t: '這一層有多高？用後來的水深減掉原來的：8－5＝3 公分。', v: { r1: 1 }, ms: 1300, lin: ['r1'] },
      { t: '把上升的那一層搬出來看：是一個長 20、寬 10、高 3 公分的長方體。', v: { up: 1 }, ms: 1800 },
      { t: '20×10×3＝600，所以石頭的體積是 600 立方公分。', v: { r2: 1 }, ms: 1500, lin: ['r2'] },
      { t: '小心，不能拿後來的水深 8 去乘：20×10×8＝1,600，把原來的水也算進去了。', v: { up: 0, hot: 0, r1: 0, r2: 0, bad: 1 }, ms: 1700 },
      { t: '還要注意：石頭露出水面，水就升得不夠多；水溢出來，也會算錯。', v: { bad: 0, d8: 0, rz: HALF, half: 1 }, ms: 2200 },
      { t: '記住：石頭要完全沉到水裡、水沒有溢出來。體積＝底面積×上升的高度！', v: { half: 0, rz: 0, d8: 1, hot: 1, r1: 1, r2: 1, sum: 1 }, ms: 4000, lin: ['sum', 'rz'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, U = 13.5, CX = 278, CY = 203, a = 35 * Math.PI / 180, p = 26 * Math.PI / 180, sy = Math.sin(a), cy = Math.cos(a), sp = Math.sin(p), cp = Math.cos(p);
      const part = (x, a, b) => { const k = c1((x - a) / (b - a)); return k * k * (3 - 2 * k); }, out = q => 1 - part(q, 0, 0.15);
      // x 往右、y 往前、z 往上；正投影
      const P = (x, y, z) => { x -= L / 2; y -= W / 2; z -= T / 2; return [CX + (x * cy - y * sy) * U, CY + ((x * sy + y * cy) * sp - z * cp) * U]; };
      const pg = (pts, o) => h.poly(pts.map(q => P(...q)), o), ln = (q, r, o) => h.seg(P(...q), P(...r), o);
      const lab = (q, dx, dy, s, o) => { const r = P(...q); return h.text(r[0] + dx, r[1] + dy, s, { size: 34, ...o }); };
      const topF = z => [[0, 0, z], [L, 0, z], [L, W, z], [0, W, z]], fr = (z0, z1) => [[0, W, z0], [L, W, z0], [L, W, z1], [0, W, z1]], rt = (z0, z1) => [[L, 0, z0], [L, W, z0], [L, W, z1], [L, 0, z1]];
      const rz = v.sum > 0 ? HALF * (1 - part(v.sum, 0, 0.3)) : v.rz, bad = v.bad * (1 - part(v.half, 0, 0.2));   // 最後一步：石頭先沉到底，再看上升的那一層
      const lv = level(rz), wall = { c: C.ink, w: 4 }, back = { c: C.mute, w: 3 }, tx = (t, size, fill) => h.text(0, 0, t, { size, fill });
      // 石頭：朝著我們的面才畫，越朝上越亮；先用粗黑線畫一次，露出來的就是外框。sg＝1 水裡、-1 水上、0 整顆
      const view = [sy * cp, cy * cp, sp], rock = sg => {
        let line = '', fill = '';
        ROCK.forEach(f => {
          const u = f[1].map((x, i) => x - f[0][i]), w = f[2].map((x, i) => x - f[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = Math.hypot(...n);
          if (n[0] * view[0] + n[1] * view[1] + n[2] * view[2] <= 0) return;
          const q = sg ? cut(f, lv - rz, sg) : f; if (!q) return;
          const pts = q.map(r => [r[0] + L / 2, r[1] + W / 2, r[2] + rz]), k = 0.3 + 0.35 * (1 - n[2] / m) * (n[0] > 0 ? 1 : 0.7);
          line += pg(pts, { c: C.ink, w: 8 }); fill += pg(pts, { fill: C.purL, c: C.purL, w: 1 }) + pg(pts, { fill: C.pur, c: C.pur, w: 1, op: k });
        });
        return line + fill;
      };
      const mini = (x, y, z) => { const q = P(L / 2, W / 2, rz + 3.2); return `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)}) translate(${(-q[0]).toFixed(1)} ${(-q[1]).toFixed(1)})`; };
      const X = 534, on = (y, k, t, z, c) => h.pop(X, y, k, tx(t, z, c));
      let s = h.band(178, C.okL);

      // 第一步：桌上一顆大石頭，長、寬、高都量不出來
      if (v.tk < 0.99) {
        const q = P(L / 2, W / 2, rz + 3.2), k = part(v.tk, 0, 0.45);
        s += h.g(1, rock(0), mini(h.lerp(320, q[0], k), h.lerp(190, q[1], k), h.lerp(1.55, 1, k)));
        s += h.g(1 - part(v.tk, 0, 0.12), h.pop(92, 200, part(v.in, 0, 0.35), tx('高？', 44)) + h.pop(208, 330, part(v.in, 0.3, 0.65), tx('長？', 44)) + h.pop(450, 330, part(v.in, 0.6, 1), tx('寬？', 44)));
      }
      let k = '';
      // 水溢出來：缸腳一灘水（水滴在最後面畫）
      const wet = v.sum ? 0 : part(v.half, 0.68, 0.95), foot = P(L, W, 0);
      if (wet > 0) k += h.path(`M${foot[0] - 104 * wet} ${foot[1] - 4}Q${foot[0] - 98 * wet} ${foot[1] + 22 * wet} ${foot[0] - 20} ${foot[1] + 20 * wet}T${foot[0] + 26 * wet} ${foot[1] - 2}Q${foot[0]} ${foot[1] - 22} ${foot[0] - 104 * wet} ${foot[1] - 4}Z`, { fill: C.blue, c: C.ink, w: 4 });
      // 水缸的底和後面的邊 → 水裡的石頭 → 水 → 露在外面的石頭 → 前面的邊
      k += pg(topF(0), { fill: C.paper }) + pg(topF(0), { fill: C.blueL }) + ln([0, 0, 0], [L, 0, 0], back) + ln([0, 0, 0], [0, W, 0], back) + ln([0, 0, 0], [0, 0, T], back);
      const base = part(v.sum, 0.4, 0.55);
      k += pg(topF(0), { fill: C.blue, op: 0.5 * base });
      if (v.tk >= 0.99) k += rock(1);
      const col = bad > 0.01 ? C.no : C.blue;   // 錯的算法：把整缸水都算進去，整缸變紅
      k += pg(fr(0, lv), { fill: C.blue, op: 0.32 * (1 - bad) }) + pg(rt(0, lv), { fill: C.blue, op: 0.45 * (1 - bad) }) + pg(topF(lv), { fill: C.blue, op: 0.2 }) + pg(topF(lv), { c: col, w: 4 });
      k += h.g(bad, pg(fr(0, lv), { fill: C.no, op: 0.4 }) + pg(rt(0, lv), { fill: C.no, op: 0.55 }) + pg(topF(lv), { fill: C.no, op: 0.25 }));
      // 上升的那一層（橘色）；最後一步從 5 往上長到 8
      const hot = v.sum > 0 ? part(v.sum, 0.55, 0.62) : v.hot, B1 = v.sum > 0 ? h.lerp(A0 + 0.05, B, part(v.sum, 0.55, 0.8)) : B;
      const layer = (dz, op, o2) => h.g(op, [[fr(A0 + dz, B1 + dz), 0.38], [rt(A0 + dz, B1 + dz), 0.55], [topF(B1 + dz), 0.18]].map(([q, d]) => pg(q, { fill: C.priL, op: o2 }) + pg(q, { fill: C.pri, op: d })).join('') + [topF(B1 + dz), fr(A0 + dz, B1 + dz), rt(A0 + dz, B1 + dz)].map(q => pg(q, { c: C.pri, w: 4 })).join(''));
      const dz = v.up * 7.4;
      if (v.up < 0.01) k += layer(0, hot, 0.25);
      if (v.tk >= 0.99) k += rock(-1);
      if (rz > 0.01) { const q = P(L / 2, W / 2, rz + 6.8); k += h.line(q[0], q[1], q[0], -400, { c: C.ink, w: 5, op: c1(rz) }); }   // 吊著石頭的繩子
      // 原來的水面：虛線
      k += h.g(part(v.d8 + v.half, 0, 0.3), h.path('M' + [[0, W, A0], [L, W, A0], [L, 0, A0]].map(q => P(...q).map(x => x.toFixed(1)).join(' ')).join('L'), { c: C.ink, w: 4, dash: '9 9' }));
      k += [[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, T]], [[L, W, 0], [L, W, T]], [[L, 0, 0], [L, 0, T]], [[0, W, T], [L, W, T]], [[L, W, T], [L, 0, T]], [[L, 0, T], [0, 0, T]], [[0, 0, T], [0, W, T]]].map(([q, r]) => ln(q, r, wall)).join('');
      if (v.up >= 0.01) k += layer(dz, v.hot, 1);

      // 水深：左邊那條邊上的刻度
      const tick = (z, t, op, c) => { const q = P(0, W, z); return h.g(op, h.line(q[0] - 14, q[1], q[0], q[1], { c, w: 6 }) + h.text(q[0] - 20, q[1] + 8, t, { size: 34, anchor: 'end', fill: c })); };
      const lvR = P(L, 0, lv);
      k += tick(A0, '5 公分', 1, C.blue) + tick(B, '8 公分', v.sum ? part(v.sum, 0.3, 0.38) : part(v.d8, 0.86, 0.98), C.pri) + h.g(part(v.half, 0.8, 1), h.line(lvR[0], lvR[1], lvR[0] + 14, lvR[1], { c: C.no, w: 6 }) + h.text(lvR[0] + 20, lvR[1] + 12, '不到 8', { size: 36, anchor: 'start', fill: C.no }));
      // 底的長、寬
      k += h.g(1 - c1(v.up * 4), lab([L / 2, W, 0], -12, 44, '長 20 公分', { anchor: 'end', fill: base > 0.5 ? C.blue : C.ink }) + lab([L, W / 2, 0], 12, 44, '寬 10 公分', { anchor: 'start', fill: base > 0.5 ? C.blue : C.ink }));
      [[14, W, 10, 8.8], [17.5, W, 10, 3.6], [L, 5, 10, 6.4]].forEach(([x, y, z0, z1]) => { const q = P(x, y, h.lerp(z0, z1, wet)); k += h.path(`M${q[0].toFixed(1)} ${(q[1] - 18).toFixed(1)}q13 17 13 25a13 13 0 0 1 -26 0q0 -8 13 -25Z`, { fill: C.blue, c: C.ink, w: 4, op: c1(wet * 4) }); });
      s += h.g(part(v.tk, 0.1, 0.5), k);
      // 搬出來的那一層
      s += h.g(part(v.up, 0.8, 1), lab([0, W / 2, B + dz], -10, -8, '寬 10', { size: 36, anchor: 'end', fill: C.pri }) + lab([L / 2, 0, B + dz], 34, -4, '長 20', { size: 36, anchor: 'start', fill: C.pri }) + lab([L, 0, (A0 + B) / 2 + dz], 14, 12, '高 3', { size: 36, anchor: 'start', fill: C.pri }));

      // 右邊：一次只留這一步的字
      const h3 = v.sum || v.bad || v.half ? 0 : 1;
      s += h.g(h3 * out(v.r1), h.pop(X, 74, part(v.hot, 0.35, 0.65), h.g(1, rock(0), mini(0, 0, 0.72))) + on(180, part(v.hot, 0.6, 1), '一樣大！', 42, C.pur));
      s += h.g(h3 * out(v.up), on(84, part(v.r1, 0.15, 0.5), '8－5', 48) + on(140, part(v.r1, 0.5, 0.9), '＝3 公分', 46, C.pri));
      s += h.g(h3, on(196, part(v.r2, 0, 0.35), '20×10×3', 36) + on(250, part(v.r2, 0.4, 0.7), '＝600', 52, C.pur) + on(300, part(v.r2, 0.65, 1), '立方公分', 40, C.pur));
      const nb = v.half || v.sum ? 0 : 1, cross = h.path('M-24 -24L24 24M24 -24L-24 24', { c: C.no, w: 11 });
      s += h.g(nb, h.pop(X, 60, part(v.bad, 0.65, 0.9), cross) + on(136, part(v.bad, 0.2, 0.5), '20×10×8', 36) + on(190, part(v.bad, 0.4, 0.7), '＝1,600', 48, C.no));
      s += h.g(v.sum ? 0 : 1, on(64, part(v.half, 0.4, 0.65), '露出水面 ✗', 36, C.no) + on(124, part(v.half, 0.65, 0.9), '水溢出來 ✗', 36, C.no));
      s += h.pop(136, 40, part(v.sum, 0.33, 0.45), tx('體積＝', 40)) + h.pop(270, 40, part(v.sum, 0.4, 0.55), tx('底面積', 40, C.blue)) + h.pop(456, 40, part(v.sum, 0.75, 0.95), tx('×上升的高度', 40, C.pri));
      return s;
    },
    prac: [
      { q: '長方體水缸內部長 15 公分、寬 10 公分，水深 4 公分。放進一顆石頭完全沉到水裡，水沒有溢出來，水深變成 6 公分。石頭的體積是多少？', calc: { f: 'rise', l: 15, w: 10, a: 4, b: 6 },
        opts: ['900 立方公分', '300 立方公分', '600 立方公分'], ans: 1,
        why: '水位上升 6－4＝2 公分，15×10×2＝300（立方公分）。900 是拿後來的水深 6 去乘，把原來的水也算進去了；600 是拿原來的水深 4 去乘，那是原來的水。' },
      { q: '長方體水缸內部長 12 公分、寬 10 公分，水深 7 公分。放進一個鐵球完全沉到水裡，水沒有溢出來，水深變成 11 公分。鐵球的體積是幾立方公分？', calc: { f: 'rise', l: 12, w: 10, a: 7, b: 11 }, fields: [{ suf: '立方公分' }], ans: [480],
        why: '水位上升 11－7＝4 公分，12×10×4＝480（立方公分）。如果算出 1320，是拿後來的水深 11 去乘；算出 840，那是原來的水。' },
      { q: '想用「底面積×水位上升的高度」算出石頭的體積，哪一種放法算得對？', calc: { f: 'cond' },
        opts: ['石頭有一半露出水面', '石頭完全沉到水裡，水溢出來一些', '石頭完全沉到水裡，水沒有溢出來'], ans: 2,
        why: '石頭要完全沉到水裡，水也不能溢出來，上升的那一層才會跟石頭一樣大。露出水面的部分沒有擠開水，會算得太小；水溢出來，少算了流掉的水，也會太小。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.O = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
