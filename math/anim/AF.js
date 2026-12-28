/* anim/AF.js — 🎬 AF 比例尺：圖上 1 公分是多遠（六上單元九）：1：5000 → 圖上 1 公分鑽進去看＝5000 公分＝50 公尺；路長 4 公分＝200 公尺；倒過來 300 公尺畫 6 公分；1 公分代表 2 公里＝1：200000。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：地圖、尺、小人走路；圖上 1 公分掉下來放大成一條路，走 1 公尺切一格。v.s＝演到第幾步。 */
(function (G) {
  'use strict';
  const R = 5000, M = R / 100, CM = 4, REAL = 300, KM = 2, X0 = 50, S1 = 90, RY = 118;   // M＝圖上 1 公分是幾公尺；地圖上 1 公分畫 90 寬、路在 y＝RY
  const S = {
    id: 'AF', title: '比例尺：圖上 1 公分是多遠', icon: '🗺️', H: 376, look: 2,
    key: { r: R, m: M, cm: CM, dist: CM * M, real: REAL, draw: REAL / M, km: KM, r2: KM * 100000, s1: S1, x0: X0 },   // test 重算
    v0: { s: 0 },
    steps: [
      { t: '這張地圖的比例尺是 1：5000。家到公園的路，圖上量起來是 4 公分，實際有多遠？', v: { s: 1 }, ms: 1600, lin: ['s'] },
      { t: '1：5000 就是圖上 1 公分，實際是 5000 公分。把這 1 公分放大來看！', v: { s: 2 }, ms: 2400, lin: ['s'] },
      { t: '5000 公分換成公尺。每 100 公分是 1 公尺，切成一格，剛好切出 50 格。', v: { s: 3 }, ms: 4400, lin: ['s'] },
      { t: '5000÷100＝50。所以圖上 1 公分，就是實際 50 公尺。', v: { s: 4 }, ms: 1600, lin: ['s'] },
      { t: '回到地圖。路長 4 公分，有 4 段 50 公尺，50×4＝200 公尺。', v: { s: 5 }, ms: 3600, lin: ['s'] },
      { t: '小心，4×5000＝20000 的單位是公分，不是公尺！20000 公分除以 100，才是 200 公尺。', v: { s: 6 }, ms: 3000, lin: ['s'] },
      { t: '倒過來：實際 300 公尺的路，圖上要畫幾公分？每 50 公尺畫 1 公分，300÷50＝6 公分。', v: { s: 7 }, ms: 3000, lin: ['s'] },
      { t: '乘除別弄反！300×50＝15000 公分，圖上的路就要畫 150 公尺長，紙根本放不下。', v: { s: 8 }, ms: 2400, lin: ['s'] },
      { t: '有的地圖這樣標：圖上 1 公分代表 2 公里。寫成 1：多少呢？', v: { s: 9 }, ms: 2800, lin: ['s'] },
      { t: '兩邊都要換成公分。2 公里＝2000 公尺＝200000 公分，所以是 1：200000。', v: { s: 10 }, ms: 3000, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1);   // P(i)＝第 i 步演到哪裡（0～1）
      const out = i => 1 - at(P(i), 0, 0.08), tx = (s, z, fill) => h.text(0, 0, s, { size: z || 38, fill });
      const say = (i, a, j, x, y, s, z, fill) => h.g(j ? out(j) : 1, h.pop(x, y, at(P(i), a, a + 0.12), tx(s, z, fill)));   // 第 i 步演到 a 時彈出來，第 j 步一開始就收掉
      const p2 = P(2), p3 = P(3), p5 = P(5), p7 = P(7), p8 = P(8), p9 = P(9), p10 = P(10), L = h.lerp;
      const len = p9 > 0 ? L(8, 4, E(at(p9, 0, 0.12))) : CM + 2 * E(at(p7, 0, 0.3)) + 2 * E(at(p8, 0, 0.5)), over = len > 6.02, x1 = X0 + len * S1 + Math.max(0, len - 6) * 400;   // 太長時一路衝出地圖
      const hop = p9 > 0 ? 0 : CM * at(p5, 0.2, 0.8) + 2 * at(p7, 0.35, 0.65), km = p9 > 0;
      let s = '';
      // 地圖：草地、樹、一條直直的路
      s += h.rect(-900, -20, 2440, 190, { fill: C.okL });
      const tree = (x, y) => h.rect(x - 4, y, 8, 18, { fill: C.ink }) + h.circ(x, y - 10, 18, { fill: C.ok, c: C.ink, w: 3 });
      const hill = x => h.path(`M${x - 70} ${RY - 8}L${x} 26L${x + 70} ${RY - 8}Z`, { fill: C.purL, c: C.ink, w: 3 });
      s += h.g(at(p9, 0, 0.1), hill(545) + hill(610)) + tree(-60, 70) + tree(-130, 84) + (over ? '' : h.g(km ? 0 : 1, tree(x1 + 78, 80) + tree(x1 + 124, 64)));
      s += h.line(X0, RY, x1, RY, { w: 14 }) + h.line(X0 + 4, RY, x1 - 4, RY, { c: C.paper, w: 2.5, dash: '10 9' });
      for (let i = 0; i < Math.min(6, Math.ceil(hop)); i++) s += h.line(X0 + i * S1 + 3, RY, X0 + i * S1 + 3 + 84 * h.clamp01(hop - i), RY, { c: i % 2 ? C.blue : C.pri, w: 14, op: out(8) });
      if (p2 > 0 && p5 < 0.15) s += h.rect(X0, RY - 11, S1, 22, { fill: C.pri, c: C.ink, w: 3 });
      s += h.path(`M0 72L28 40L56 72V${RY + 7}H0Z`, { fill: C.priL, c: C.ink, w: 3 }) + h.text(28, 110, '家', { size: 32 });
      if (x1 < 700) s += h.line(x1, 60, x1, RY - 7, { w: 5 }) + h.rect(x1 - 44, 16, 88, 46, { fill: C.paper, c: C.ink, w: 3, rx: 8 }) + (over ? '' : h.text(x1, 51, '公園', { size: 32, fill: C.ok }));
      const zoom = E(at(p2, 0.15, 0.7)) * (1 - E(at(p5, 0, 0.15)));
      if (!km) s += h.man(Math.min(Math.max(X0 + hop * S1, 78), x1 - 26, 560), RY - 25, 1.3, C.pur, 1 - at(zoom, 0, 0.2));
      else s += h.g(1, h.path('M-26 -4V-14H-14L-8 -26H12L18 -14H26V-4Z', { fill: C.pur, c: C.ink, w: 3 }) + h.circ(-13, -4, 6, { fill: C.paper, c: C.ink, w: 3 }) + h.circ(13, -4, 6, { fill: C.paper, c: C.ink, w: 3 }), `translate(${L(90, 372, E(at(p9, 0.2, 0.75))).toFixed(1)} ${RY - 4})`);
      if (over) s += h.path(`M594 ${RY - 20}L616 ${RY}L594 ${RY + 20}`, { c: C.no, w: 6, op: at(p8, 0.2, 0.4) * out(9) });
      s += h.g(km ? 0 : 1, h.pop(222, 56, at(P(1), 0.15, 0.4), tx('1：5000', 40))) + (km ? h.g(1 - at(p10, 0.7, 0.75), h.pop(222, 56, at(p9, 0.08, 0.2), tx('1：？', 40))) + h.pop(222, 56, at(p10, 0.76, 0.88), tx('1：200000', 40, C.pri)) : '');
      // 尺：1 公分畫 90
      s += h.rect(X0 - 16, 140, 574, 56, { fill: C.paper, c: C.ink, w: 3, rx: 6 }) + (p2 > 0 && p5 < 0.15 ? h.rect(X0, 142, S1, 52, { fill: C.priL }) : '');
      for (let i = 0; i <= 60; i++) s += h.line(X0 + i * S1 / 10, 140, X0 + i * S1 / 10, i % 10 ? (i % 5 ? 147 : 151) : 157, { w: i % 10 ? 1 : 2.5 });
      const end = Math.round(len);
      for (let i = 0; i <= 6; i++) s += h.text(X0 + i * S1 + (i === 6 ? -2 : 0), 188, i, { size: 32, fill: i === end && !km && zoom === 0 ? C.no : C.ink });

      // 把第 1 公分放大：從尺上掉下來、拉寬；小人在上面走，走 1 公尺切一格
      if (zoom > 0.01) {
        const x = X0, w = L(S1, 540, zoom), y = L(150, 262, E(at(zoom, 0, 0.6))), k = Math.floor(M * at(p3, 0.1, 0.92) + 1e-6);
        let z = h.path(`M${X0} 198L${x} ${y}M${X0 + S1} 198L${x + w} ${y}`, { c: C.pri, w: 3, dash: '8 7', op: at(zoom, 0.6, 1) }) + h.rect(x, y, w, 48, { fill: C.priL });
        for (let i = 0; i < k; i++) z += h.rect(x + i * w / M, y, w / M, 48, { fill: i % 2 ? C.priL : C.pri });
        z += h.rect(x, y, w, 48, { c: C.ink, w: 3 }) + h.man(X0 + 540 * k / M, 242, 1.4, C.pur, at(zoom, 0.85, 1));
        z += say(2, 0.72, 3, 320, 299, '5000 公分', 38) + h.pop(320, 286, at(P(4), 0.5, 0.65) * (p5 > 0 ? 0 : 1), h.rect(-88, -21, 176, 42, { fill: C.paper, c: C.ink, w: 3, rx: 10 }) + h.text(0, 12, '50 公尺', { size: 36, fill: C.pri }));
        s += z + (k >= 1 ? h.g(out(4), h.text(320, 356, `切出 ${k} 格`, { size: 42 })) : '') + say(4, 0.1, 5, 320, 356, '5000÷100＝50', 44) + say(2, 0.82, 3, 320, 356, '1 公分 → 5000 公分', 40);
      }

      // 每走 1 公分，下面就多一塊
      for (let i = 0; i < 6; i++) {
        const p6 = P(6), big = p6 > 0 && p7 === 0, c = i % 2 ? [C.blueL, C.blue] : [C.priL, C.pri];
        s += h.g(out(8), h.pop(X0 + (i + 0.5) * S1, 237, at(hop, i + 0.75, i + 1), h.rect(-42, -25, 84, 50, { fill: c[0], c: c[1], w: 3, rx: 8 }) + h.text(0, 13, big ? R : M, { size: big ? 32 : 36 })));
      }
      const Z = 334;
      s += say(1, 0.45, 2, 320, 256, '圖上 4 公分', 40) + say(1, 0.7, 2, 320, 320, '實際多遠？', 46, C.pri);
      s += say(5, 0.84, 6, 320, Z, '50×4＝200 公尺', 46);
      s += h.g(1 - at(P(6), 0.36, 0.42), say(6, 0.08, 7, 320, Z, '4×5000＝20000', 44)) + say(6, 0.42, 7, 320, 312, '4×5000＝20000 公尺 ✗', 36, C.no) + say(6, 0.72, 7, 320, 358, '20000 公分＝200 公尺 ✓', 36, C.ok);
      s += h.g(1 - at(p7, 0.66, 0.72), say(7, 0.08, 8, 320, Z, '300 公尺 → ？公分', 42)) + say(7, 0.74, 8, 320, Z, '300÷50＝6 公分', 46);
      s += say(8, 0.3, 9, 320, 262, '300×50＝15000 公分', 40) + say(8, 0.6, 9, 320, 326, '要畫 150 公尺長 ✗', 42, C.no);
      // 1 公分代表 2 公里：黑白相間的線段比例尺，跟上面的尺對齊
      if (km) {
        for (let i = 0; i < 4; i++) s += h.rect(X0 + i * S1, 206, S1 * at(p9, 0.2 + i * 0.13, 0.33 + i * 0.13), 16, { fill: i % 2 ? C.paper : C.ink, c: C.ink, w: 3 });
        for (let i = 0; i <= 4; i++) s += h.text(X0 + i * S1, 256, i * KM, { size: 34, op: at(p9, 0.18 + i * 0.13, 0.22 + i * 0.13) });
        s += h.text(X0 + 4 * S1 + 62, 256, '公里', { size: 34, op: at(p9, 0.72, 0.8) }) + say(9, 0.8, 10, 320, Z, '圖上 1 公分＝2 公里', 42);
        s += h.text(70, 306, '2 公里' + (p10 > 0.22 ? '＝2000 公尺' : '') + (p10 > 0.45 ? '＝200000 公分' : ''), { size: 32, anchor: 'start', op: at(p10, 0.08, 0.14) }) + say(10, 0.65, 0, 320, 360, '1：200000', 48, C.pri);
      }
      return s;
    },
    prac: [
      { q: '在比例尺 1：20000 的地圖上，量到學校到車站是 5 公分。實際距離是幾公尺？', calc: { f: 'real', r: 20000, cm: 5 }, fields: [{ suf: '公尺' }], ans: [1000],
        why: '圖上 1 公分是 20000 公分＝200 公尺，200×5＝1000（公尺）。寫 100000 是還沒把公分換成公尺；寫 4000 是用 20000÷5，乘除弄反了。' },
      { q: '在比例尺 1：10000 的地圖上，實際 800 公尺的路要畫幾公分？', calc: { f: 'draw', r: 10000, m: 800 }, opts: ['80000 公分', '8 公分', '0.08 公分'], ans: 1,
        why: '圖上 1 公分是 10000 公分＝100 公尺，800÷100＝8（公分）。選 80000 公分是用 800×100，乘除弄反了；選 0.08 公分是直接用 800÷10000，忘了先把公尺換成公分。' },
      { q: '地圖上標著「1 公分代表 5 公里」。用比例尺表示是哪一個？', calc: { f: 'km', km: 5 }, opts: ['1：5', '1：5000', '1：50000', '1：500000'], ans: 3,
        why: '兩邊都換成公分：5 公里＝5000 公尺＝500000 公分，所以是 1：500000。1：5 沒有換單位；1：5000 只換成公尺；1：50000 少乘了一個 10。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
