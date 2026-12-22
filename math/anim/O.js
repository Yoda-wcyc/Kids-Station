/* anim/O.js — 🎬 O 水位上升就是體積（五下單元三）：水缸內部 20×10、水深 5 → 放進石頭 → 水深 8；把上升的那一層搬出來 20×10×3＝600。
   石頭是真的 600 立方公分的多面體，水位照「沉在水裡的體積」算出來，不是寫死的。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const L = 20, W = 10, T = 10, A0 = 5, V = 600, AREA = L * W, UP = V / AREA, B = A0 + UP;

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
    id: 'O', title: '水位上升就是體積', icon: '🪨', H: 414,
    key: { L, W, T, a: A0, b: B, up: UP, V, rock: ROCK, level, below },
    v0: { rz: 11, dim: 1, d5: 1, d8: 0, hot: 0, up: 0, r1: 0, r2: 0, bad: 0, half: 0, sum: 0 },
    steps: [
      { t: '石頭的形狀不規則，量不出長、寬、高。它的體積要怎麼算呢？', v: {} },
      { t: '準備一個水缸：內部長 20 公分、寬 10 公分，水深 5 公分。把石頭慢慢放進去……', v: { rz: 5.6 }, ms: 2400, lin: ['rz'] },
      { t: '石頭完全沉到水裡，水沒有溢出來。水被石頭擠開，水深變成 8 公分！', v: { rz: 0, d8: 1 }, ms: 2600, lin: ['rz'] },
      { t: '水沒有變多，水位卻上升了。上升的這一層，就跟石頭一樣大！', v: { hot: 1, dim: 0 }, ms: 1200 },
      { t: '這一層有多高？用後來的水深減掉原來的：8－5＝3 公分。', v: { r1: 1 } },
      { t: '把上升的那一層搬出來看：是一個長 20、寬 10、高 3 公分的長方體。', v: { up: 1 }, ms: 1800 },
      { t: '20×10×3＝600，所以石頭的體積是 600 立方公分。', v: { r2: 1 } },
      { t: '小心，不能拿後來的水深 8 去乘：20×10×8＝1,600，把原來的水也算進去了。', v: { up: 0, hot: 0, r1: 0, r2: 0, bad: 1 }, ms: 1400 },
      { t: '還要注意：石頭露出水面，水就升得不夠多；水溢出來，也會算錯。', v: { bad: 0, d8: 0, rz: 2.4, half: 1 }, ms: 1800 },
      { t: '記住：石頭要完全沉到水裡、水沒有溢出來。體積＝底面積×上升的高度！', v: { half: 0, rz: 0, d8: 1, hot: 1, r1: 1, r2: 1, sum: 1 }, ms: 1800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, U = 14, CX = 246, CY = 244 - 56 * v.sum, a = 35 * Math.PI / 180, p = 26 * Math.PI / 180, sy = Math.sin(a), cy = Math.cos(a), sp = Math.sin(p), cp = Math.cos(p);
      // x 往右、y 往前、z 往上；正投影
      const P = (x, y, z) => { x -= L / 2; y -= W / 2; z -= T / 2; return [CX + (x * cy - y * sy) * U, CY + ((x * sy + y * cy) * sp - z * cp) * U]; };
      const pg = (pts, o) => h.poly(pts.map(q => P(...q)), o), ln = (q, r, o) => h.line(...P(...q), ...P(...r), o);
      const lab = (q, dx, dy, s, o) => { const r = P(...q); return h.text(r[0] + dx, r[1] + dy, s, o); };
      const topF = z => [[0, 0, z], [L, 0, z], [L, W, z], [0, W, z]], fr = (z0, z1) => [[0, W, z0], [L, W, z0], [L, W, z1], [0, W, z1]], rt = (z0, z1) => [[L, 0, z0], [L, W, z0], [L, W, z1], [L, 0, z1]];
      const lv = level(v.rz), wall = { c: C.ink, w: 2.5 }, back = { c: C.mute, w: 2 };
      // 石頭：朝著我們的面才畫，越朝上越亮
      const view = [sy * cp, cy * cp, sp], rock = sg => ROCK.map(f => {
        const u = f[1].map((x, i) => x - f[0][i]), w = f[2].map((x, i) => x - f[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = Math.hypot(...n);
        if (n[0] * view[0] + n[1] * view[1] + n[2] * view[2] <= 0) return '';
        const q = cut(f, lv - v.rz, sg); if (!q) return '';
        const pts = q.map(r => [r[0] + L / 2, r[1] + W / 2, r[2] + v.rz]), k = 0.3 + 0.35 * (1 - n[2] / m) * (n[0] > 0 ? 1 : 0.7);
        return pg(pts, { fill: C.purL, c: C.purL, w: 1 }) + pg(pts, { fill: C.pur, c: C.pur, w: 1, op: k });
      }).join('');
      let s = '';

      // 水缸的底和後面的邊 → 水裡的石頭 → 水 → 露在外面的石頭 → 前面的邊
      s += pg(topF(0), { fill: C.blueL, op: 0.6 }) + ln([0, 0, 0], [L, 0, 0], back) + ln([0, 0, 0], [0, W, 0], back) + ln([0, 0, 0], [0, 0, T], back);
      s += rock(1);
      s += pg(fr(0, lv), { fill: C.blue, op: 0.3 }) + pg(rt(0, lv), { fill: C.blue, op: 0.42 }) + pg(topF(lv), { fill: C.blue, op: 0.2 }) + pg(topF(lv), { c: C.blue, w: 2.5 });
      const layer = (dz, op, o2) => h.g(op, pg(fr(A0 + dz, B + dz), { fill: C.priL, op: o2 }) + pg(rt(A0 + dz, B + dz), { fill: C.priL, op: o2 }) + pg(topF(B + dz), { fill: C.priL, op: o2 }) + pg(fr(A0 + dz, B + dz), { fill: C.pri, op: 0.38 }) + pg(rt(A0 + dz, B + dz), { fill: C.pri, op: 0.55 }) + pg(topF(B + dz), { fill: C.pri, op: 0.18 }) + [topF(B + dz), fr(A0 + dz, B + dz), rt(A0 + dz, B + dz)].map(q => pg(q, { c: C.pri, w: 2.5 })).join(''));
      const dz = v.up * 8.6;
      if (v.up < 0.01) s += layer(0, v.hot, 0.25);
      s += rock(-1);
      if (v.rz > 0.01) { const q = P(L / 2, W / 2, v.rz + 7.1); s += h.line(q[0], q[1], q[0], 0, { c: C.mute, w: 3, op: c1(v.rz) }); }   // 吊著石頭的繩子
      // 原來的水面：虛線
      s += h.g(c1(v.d8 + v.half), h.path('M' + [[0, W, A0], [L, W, A0], [L, 0, A0]].map(q => P(...q).map(x => x.toFixed(1)).join(' ')).join('L'), { c: C.ink, w: 2.5, dash: '7 6' }));
      s += [[[0, W, 0], [L, W, 0]], [[L, W, 0], [L, 0, 0]], [[0, W, 0], [0, W, T]], [[L, W, 0], [L, W, T]], [[L, 0, 0], [L, 0, T]], [[0, W, T], [L, W, T]], [[L, W, T], [L, 0, T]], [[L, 0, T], [0, 0, T]], [[0, 0, T], [0, W, T]]].map(([q, r]) => ln(q, r, wall)).join('');
      if (v.up >= 0.01) s += layer(dz, v.hot, 1);

      // 水深：左邊那條邊上的刻度
      const tick = (z, t, op, c) => { const q = P(0, W, z); return h.g(op, h.line(q[0] - 12, q[1], q[0], q[1], { c, w: 4 }) + h.text(q[0] - 18, q[1] + 8, t, { size: 24, anchor: 'end' })); };
      s += tick(A0, '5 公分', v.d5, C.blue) + tick(B, '8 公分', c1(v.d8 * 3 - 2), C.pri) + tick(lv, '不到 8', c1(v.half * 3 - 2), C.no);
      // 底的長、寬
      s += lab([L / 2, W, 0], -20, 34, '長 20 公分', { size: 24, anchor: 'end' }) + lab([L, W / 2, 0], 16, 32, '寬 10 公分', { size: 24, anchor: 'start' });
      // 搬出來的那一層
      const q = c1(v.up * 3 - 2);
      s += h.g(q, lab([0, W / 2, B + dz], -8, -8, '寬 10', { size: 24, anchor: 'end' }) + lab([L / 2, 0, B + dz], 12, -12, '長 20', { size: 24, anchor: 'start' }) + lab([L, 0, (A0 + B) / 2 + dz], 10, 8, '高 3', { size: 24, anchor: 'start' }));

      // 右邊的紀錄
      const X = 524, up = 56 * v.sum, box = (y, ht, f, c) => h.rect(420, y, 208, ht, { fill: f, c, rx: 10 });
      s += h.g(c1(v.dim * 2 - 1), h.text(X, 70, '石頭有多大？', { size: 26 }));
      s += h.g(c1(v.r1 * 2 - 1), box(156 - up, 76, C.priL, C.pri) + h.text(X, 186 - up, '上升的高度', { size: 24 }) + h.text(X, 220 - up, '8－5＝3 公分', { size: 24 }));
      s += h.g(c1(v.r2 * 2 - 1), box(242 - up, 76, C.purL, C.pur) + h.text(X, 272 - up, '20×10×3＝600', { size: 24 }) + h.text(X, 306 - up, '600 立方公分', { size: 24 }));
      s += h.g(c1(v.bad * 2 - 1), box(130, 114, C.noL, C.no) + h.text(X, 162, '不能這樣算！', { size: 24 }) + h.text(X, 196, '20×10×8＝1,600', { size: 22 }) + h.text(X, 230, '石頭＋原來的水', { size: 24 }));
      s += h.g(c1(v.half * 2 - 1), box(130, 114, C.noL, C.no) + h.text(X, 162, '石頭露出水面', { size: 24 }) + h.text(X, 196, '水位升得不夠', { size: 24 }) + h.text(X, 230, '算出來太小', { size: 24 }));
      s += h.g(c1(v.sum * 2 - 1), h.rect(20, 366, 600, 44, { fill: C.priL, c: C.pri, rx: 12 }) + h.text(320, 397, '體積＝底面積×上升的高度＝600 立方公分', { size: 26 }));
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
