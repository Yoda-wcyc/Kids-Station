/* anim/AF.js — 🎬 AF 比例尺：圖上 1 公分是多遠（六上單元九）：1：5000 → 圖上 1 公分鑽進去看＝5000 公分＝50 公尺；路長 4 公分＝200 公尺；倒過來 300 公尺畫 6 公分；1 公分代表 2 公里＝1：200000。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const R = 5000, M = R / 100, CM = 4, REAL = 300, KM = 2, X0 = 50, S1 = 90, RY = 118;   // M＝圖上 1 公分是幾公尺；地圖上 1 公分畫 90 寬、路在 y＝RY
  const S = {
    id: 'AF', title: '比例尺：圖上 1 公分是多遠', icon: '🗺️', H: 404,
    key: { r: R, m: M, cm: CM, dist: CM * M, real: REAL, draw: REAL / M, km: KM, r2: KM * 100000, s1: S1, x0: X0 },   // test 重算
    // len＝路在圖上幾公分；zm＝把第 1 公分放大；cut＝切出幾格 1 公尺；hop＝標了幾段 50 公尺；km＝換成 1 公分代表 2 公里
    v0: { in: 0, len: CM, one: 0, zm: 0, cut: 0, q1: 0, q2: 0, z2: 0, z3: 0, z4: 0, hop: 0, f5: 0, f6: 0, f7: 0, f8: 0, km: 0, f9: 0, f10: 0 },
    steps: [
      { t: '這張地圖的比例尺是 1：5000。家到公園的路，圖上量起來是 4 公分，實際有多遠？', v: { in: 1, q1: 1 } },
      { t: '1：5000 就是圖上 1 公分，實際是 5000 公分。把這 1 公分放大來看！', v: { q1: 0, one: 1, zm: 1, z2: 1 }, ms: 2600 },
      { t: '5000 公分換成公尺。每 100 公分是 1 公尺，切成一格，剛好切出 50 格。', v: { cut: M, z2: 0, z3: 1 }, ms: 4000, lin: ['cut'] },
      { t: '5000÷100＝50。所以圖上 1 公分，就是實際 50 公尺。', v: { z3: 0, z4: 1 } },
      { t: '回到地圖。路長 4 公分，有 4 段 50 公尺，50×4＝200 公尺。', v: { zm: 0, one: 0, z4: 0, hop: CM, f5: 1 }, ms: 3000 },
      { t: '小心，4×5000＝20000 的單位是公分，不是公尺！20000 公分除以 100，才是 200 公尺。', v: { f5: 0, f6: 1 } },
      { t: '倒過來：實際 300 公尺的路，圖上要畫幾公分？每 50 公尺畫 1 公分，300÷50＝6 公分。', v: { len: REAL / M, hop: REAL / M, f6: 0, f7: 1 }, ms: 2400 },
      { t: '乘除別弄反！300×50＝15000 公分，圖上的路就要畫 150 公尺長，紙根本放不下。', v: { len: 8, f7: 0, f8: 1 }, ms: 2000 },
      { t: '有的地圖這樣標：圖上 1 公分代表 2 公里。寫成 1：多少呢？', v: { len: CM, hop: 0, f8: 0, km: 1, f9: 1 }, ms: 1600 },
      { t: '兩邊都要換成公分。2 公里＝2000 公尺＝200000 公分，所以是 1：200000。', v: { f9: 0, f10: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), n0 = Math.round;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const OR = [C.priL, C.pri], BL = [C.blueL, C.blue], RD = [C.noL, C.no], GR = [C.okL, C.ok];
      const box = (y, s, c, size, x = 60, w = 520) => h.rect(x, y, w, 52, { fill: c[0], c: c[1], rx: 12 }) + T(x + w / 2, y + 36, s, size || 28);
      const EDGE = 620, x1 = X0 + v.len * S1, over = x1 > EDGE - 20;
      let s = '', g = '';

      // ── 地圖：草地、樹、一條直直的路，下面放一把尺（1 公分＝90）──
      g += h.rect(20, 12, 600, 178, { fill: C.okL, c: C.ok, w: 3, rx: 10 });
      const tree = (x, y) => h.rect(x - 3, y, 6, 14, { fill: C.ink }) + h.circ(x, y - 8, 14, { fill: C.ok });
      g += tree(300, 52) + tree(334, 46);
      const xe = Math.min(x1, EDGE - 2);
      g += h.line(X0, RY, xe, RY, { c: C.ink, w: 14 }) + h.line(X0 + 4, RY, xe - 4, RY, { c: C.paper, w: 2.5, dash: '10 9' });
      // 家（原點）和公園（終點）：放在路的上面
      const home = h.path(`M${X0 - 20} 82L${X0} 64L${X0 + 20} 82V106H${X0 - 20}Z`, { fill: C.priL, c: C.pri, w: 3 }) + T(X0 + 28, 96, '家', 24, { anchor: 'start' });
      const flag = x => h.line(x, 62, x, 106, { w: 4 }) + h.poly([[x, 60], [x - 30, 71], [x, 82]], { fill: C.no });
      g += home + (over ? h.path(`M${EDGE - 26} ${RY - 20}L${EDGE - 4} ${RY}L${EDGE - 26} ${RY + 20}`, { c: C.no, w: 6 }) : flag(x1) + T(x1 - 40, 96, '公園', 24, { anchor: 'end', op: c1(1 - Math.abs(v.len - n0(v.len)) * 4) }));
      // 尺
      let ru = h.rect(X0 - 14, 140, 560, 42, { fill: C.paper, c: C.ink, w: 2, rx: 4 });
      for (let i = 0; i <= 60; i++) ru += h.line(X0 + i * S1 / 10, 140, X0 + i * S1 / 10, i % 10 ? (i % 5 ? 145 : 149) : 154, { w: i % 10 ? 1 : 2.5 });
      for (let i = 0; i <= 6; i++) ru += T(X0 + i * S1 + (i === 6 ? -9 : 0), 177, i, 22);
      g += ru;
      // 每 1 公分一段：標出實際多遠
      const unit = v.km > 0.5 ? KM + ' 公里' : M + ' 公尺';
      for (let i = 0; i < Math.min(6, Math.ceil(v.hop)); i++) g += h.g(c1(v.hop - i) * (v.f8 > 0 ? c1(1 - v.f8 * 2) : 1), h.line(X0 + i * S1 + 3, RY, X0 + (i + 1) * S1 - 3, RY, { c: i % 2 ? C.blue : C.pri, w: 14 }));
      s += h.g(v.in, g);
      if (v.one > 0.01) s += h.g(v.one, h.rect(X0, RY - 11, S1, 22, { fill: C.pri, c: C.ink, w: 2.5 }));

      // ── 把第 1 公分放大：格子帶從路上長出來，拉寬成 540 ──
      const zx = 50, zw = 540, zy = 262, zh = 44;
      if (v.zm > 0.01) {
        const t = c1(v.zm * 1.6 - 0.6), x = h.lerp(X0, zx, t), w = h.lerp(S1, zw, t), y = h.lerp(194, zy, t), ht = h.lerp(22, zh, t);
        let z = h.path(`M${X0} 186L${x} ${y}M${X0 + S1} 186L${x + w} ${y}`, { c: C.pri, w: 2.5, dash: '7 6', op: c1(t * 3 - 2) }) + h.rect(x, y, w, ht, { fill: C.priL });
        const k = Math.floor(v.cut + 1e-6);
        for (let i = 0; i < k; i++) z += h.rect(zx + i * zw / M, zy, zw / M, zh, { fill: i % 2 ? C.priL : C.pri, w: 0 });
        z += h.rect(x, y, w, ht, { c: C.ink, w: 3 });
        for (let i = 0; i <= M; i += 10) if (k >= i && v.cut > 0.01) z += h.line(zx + i * zw / M, zy + zh, zx + i * zw / M, zy + zh + 8, { w: 2.5 }) + T(zx + i * zw / M, zy + zh + 32, i === M ? i + ' 公尺' : i, 24);
        s += h.g(c1(t * 5), z);
        s += h.g(c1(t * 5 - 4), T(612, 216, '圖上 1 公分，放大來看', 24, { anchor: 'end' }) + T(220, 252, '實際 5000 公分', 26));
      }
      s += h.g(late(v.z2) * c1(v.zm * 3 - 2), box(334, '1：5000　兩邊都是公分', OR));
      s += h.g(late(v.z3), box(346, `1 格＝100 公分＝1 公尺，切出 ${n0(v.cut)} 格`, OR, 26));
      s += h.g(late(v.z4), box(346, '5000 公分＝50 公尺', OR, 30));

      // ── 下半部的說明和算式 ──
      s += h.g(late(v.q1), box(214, '比例尺 1：5000', OR, 32) + T(320, 312, '圖上 4 公分', 28) + T(320, 356, '實際是幾公尺？', 28));
      const seg = (k, op) => { let q = ''; for (let i = 0; i < k; i++) q += h.g(c1(v.hop - i), T(X0 + (i + 0.5) * S1, 222, M, 26, { fill: i % 2 ? C.blue : C.pri })); return h.g(op, q + T(320, 254, `每 1 公分是 ${M} 公尺`, 24)); };
      s += h.g(late(v.f5), seg(CM, 1) + box(274, `50×4＝${CM * M}（公尺）`, OR, 32) + T(320, 364, '圖上 → 實際，用乘的', 26));
      s += h.g(late(v.f6), box(208, '✗ 4×5000＝20000（公尺）', RD) + T(320, 290, '這是 20 公里，走路要好幾個小時！', 25) + box(312, '✓ 20000 公分＝200 公尺', GR));
      s += h.g(late(v.f7), seg(REAL / M, 1) + box(274, '300÷50＝6（公分）', BL, 32) + T(320, 364, '實際 → 圖上，用除的', 26));
      s += h.g(late(v.f8), box(206, '✗ 300×50＝15000（公分）', RD) + box(278, '圖上 → 實際：變大，用乘的', OR, 26) + box(342, '實際 → 圖上：變小，用除的', BL, 26));
      // 1 公分代表 2 公里：黑白相間的線段比例尺，跟上面的尺對齊
      if (v.km > 0.01) {
        let q = '';
        for (let i = 0; i < 4; i++) q += h.rect(X0 + i * S1, 238, S1, 16, { fill: i % 2 ? C.paper : C.ink, c: C.ink, w: 2.5 }) + h.line(X0 + i * S1, 184, X0 + i * S1, 204, { c: C.mute, w: 1.5, dash: '4 4' });
        for (let i = 0; i <= 4; i++) q += T(X0 + i * S1, 230, i * KM, 24);
        s += h.g(late(v.km), q + T(X0 + 4 * S1 + 26, 230, '公里', 24, { anchor: 'start' }));
        s += h.g(late(v.f9), box(278, '圖上 1 公分 → 實際 2 公里', BL) + T(320, 374, '1：？', 34));
        s += h.g(late(v.f10), T(320, 296, '2 公里＝2000 公尺＝200000 公分', 28) + box(320, '1 公分：200000 公分 → 1：200000', OR, 28));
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
