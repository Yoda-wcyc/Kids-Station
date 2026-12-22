/* anim/AN.js — 🎬 AN 圓形圖：百分率變成圓心角（六下單元六）：40 人的長條（16、10、8、6）繞成一圈 → 40%、25%、20%、15% → 144、90、72、54 度；百分率直接當度數只有 100 度，接不成一圈。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const NAME = ['西瓜', '芒果', '芭樂', '香蕉'], N = [16, 10, 8, 6], ALL = 40, PCT = [40, 25, 20, 15], DEG = [144, 90, 72, 54], DEC = ['0.4', '0.25', '0.2', '0.15'];
  const L = 580, BX = 30, BY = 150, BH = 60, CX = 195, CY = 190, R = 150;   // 長條；繞好的圓（長條一樣長、整個放大到半徑 R）
  const S = {
    id: 'AN', title: '圓形圖：百分率變成圓心角', icon: '📊', H: 404,
    key: { name: NAME, n: N, all: ALL, pct: PCT, deg: DEG, cx: CX, cy: CY, r: R, len: L, bx: BX },
    // b：長條繞起來（0 直的、1 接成一圈）；rot：接好後轉到從正上方開始；f：往圓心塗滿；deg：四塊加起來畫幾度
    v0: { in: 0, b: 0, rot: 0, f: 0, ppl: 1, p0: 0, p1: 0, d0: 0, d1: 0, deg: 360, hi: -1, bad: 0, ta: 0, tb: 0, tc: 0, td: 0, te: 0, tf: 0, end: 0 },
    steps: [
      { t: '問 40 個人最喜歡哪一種水果。1 格是 1 個人，照水果排成一長條。', v: { in: 1 } },
      { t: '把長條繞起來，頭和尾接成一圈。整圈就是全部的 40 人。', v: { b: 1, rot: 1, ta: 1 }, ms: 3400 },
      { t: '往圓心塗滿，就變成圓形圖。人越多，那一塊就越大。', v: { ta: 0, f: 1 }, ms: 1600 },
      { t: '先算百分率：喜歡西瓜的有 16 人，16÷40＝0.4，占全部的 40%。', v: { hi: 0, p0: 1, tb: 1 } },
      { t: '其他三種也這樣算，是 25%、20%、15%。四塊加起來，剛好 100%。', v: { hi: -1, p1: 1, tb: 0, tc: 1 } },
      { t: '40% 就畫 40 度嗎？不行，四塊只用掉 100 度，還空了 260 度，接不成一圈！', v: { tc: 0, deg: 100, bad: 1 }, ms: 2000 },
      { t: '整圈是 360 度，要用 360 去乘。西瓜占 40%，圓心角是 360×0.4＝144 度。', v: { deg: 360, bad: 0, hi: 0, d0: 1, td: 1 }, ms: 2000 },
      { t: '其他是 90 度、72 度、54 度。加起來剛好 360 度，圓就接滿了。', v: { hi: -1, d1: 1, td: 0, te: 1 } },
      { t: '也可以倒著算：芭樂是 72 度，72÷360＝0.2，占 20%。40×0.2＝8，有 8 人。', v: { hi: 2, te: 0, tf: 1 } },
      { t: '記住：整圈是 100%，也是 360 度。百分率×360 是圓心角，圓心角÷360 就變回百分率。', v: { hi: -1, tf: 0, end: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const FILL = [C.blueL, C.priL, C.okL, C.purL], LINE = [C.blue, C.pri, C.ok, C.pur], TAU = Math.PI * 2;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const X = 494, box = (y, s, fill, c, size, w) => h.rect(X - (w || 250) / 2, y, w || 250, 50, { fill, c, rx: 12 }) + T(X, y + 35, s, size || 28);
      const from = i => N.slice(0, i).reduce((a, b) => a + b, 0);
      let g = '', s = '';

      if (v.f < 0.99) {
        // 長條上離左邊 t（0～1）、離外緣 d 的點。外緣每一段的長度都照比例，彎的時候不會拉長或縮短哪一塊
        const spin = Math.PI * c1((v.rot - 0.75) * 4), b = c1(v.b / 0.75);   // 先接成一圈，再轉半圈讓頭尾到正上方
        const qx = h.lerp(BX + L / 2, CX, b * b * b), qy = h.lerp(BY, CY - R, b), rho = b > 0.001 ? h.lerp(L, TAU * R, b * b) / (TAU * b) : 0, th = h.lerp(BH, R, v.f);
        const P = (t, d) => { if (!rho) return [BX + L * t, BY + d]; const a = TAU * b * (t - 0.5) + spin; return [qx + (rho - d) * Math.sin(a), qy + rho - (rho - d) * Math.cos(a)]; };
        N.forEach((n, i) => {
          const a = from(i), o = [], q = []; for (let k = 0; k <= n; k++) { o.push(P((a + k) / ALL, 0)); q.unshift(P((a + k) / ALL, th)); }
          g += h.poly(o.concat(q), { fill: FILL[i] });
          for (let k = 1; k < n; k++) g += h.line(...P((a + k) / ALL, 0), ...P((a + k) / ALL, th), { c: LINE[i], w: 1.5, op: 1 - v.f });
          g += h.poly(o.concat(q), { c: C.ink, w: 3 });
        });
        const o1 = c1(1 - v.b * 16);
        N.forEach((n, i) => { const x = P((from(i) + n / 2) / ALL, 0)[0]; g += h.g(o1, T(x, BY - 18, NAME[i], 26) + T(x, BY + BH + 34, n + ' 人', 26)); });
        g += h.g(o1, h.span(BX, BX + L, BY + BH + 62, '全部 40 人', { down: 1, size: 28 }));
        // 接成一圈後，在圈圈外面標人數
        const o2 = c1(v.rot * 12 - 11) * c1(1 - v.f * 3); g += T(CX, CY + 10, '40 人', 32, { op: o2 });
      } else {
        const k = v.deg / 360, at = (r, a) => [CX + r * Math.sin(a * Math.PI / 180), CY - r * Math.cos(a * Math.PI / 180)];
        if (k < 0.999) g += h.circ(CX, CY, R, { fill: C.paper, c: C.mute, w: 2 });
        N.forEach((n, i) => { g += h.wedge(CX, CY, R, -90 + from(i) / ALL * 360 * k, n / ALL * 360 * k, { fill: FILL[i], c: C.ink, w: 3 }); });
        const hi = Math.round(v.hi); if (hi >= 0 && k > 0.999 && Math.abs(v.hi - hi) < 0.05) g += h.wedge(CX, CY, R, -90 + from(hi) / ALL * 360, DEG[hi], { c: LINE[hi], w: 9 });
        const lab = c1(k * 10 - 9);
        N.forEach((n, i) => {
          const m = (from(i) + n / 2) / ALL * 360, [x, y] = at(i ? 96 : 84, m), p = i ? v.p1 : v.p0, d = i ? v.d1 : v.d0;
          g += h.g(lab, T(x, y - 4, NAME[i], 24) + T(x, y + 24, n + ' 人', 24, { op: c1(1 - p * 2) }) + T(x, y + 24, PCT[i] + '%', 24, { op: half(p) * c1(1 - d * 2) }) + T(x, y + 24, DEG[i] + '°', 24, { op: half(d) }));
          const [ox, oy] = at(R + 28, m * 100 / 360); g += T(ox, oy + 8, PCT[i] + '°', 24, { op: v.deg < 110 ? half(v.bad) : 0 });
        });
        g += h.g(half(v.bad), T(CX - 36, CY + 62, '空了 260 度', 28, { fill: C.no }));
      }

      // 右邊
      const row = (y, a, b) => T(X - 122, y, a, 24, { anchor: 'start' }) + T(X + 124, y, b, 24, { anchor: 'end' });
      s += h.g(c1(v.ta * 12 - 11), T(X, 176, '一整圈', 30) + T(X, 220, '＝全部 40 人', 30));
      s += h.g(half(v.f) * c1(1 - v.p0 * 2), T(X, 176, '人越多，', 30) + T(X, 220, '那一塊越大', 30));
      s += h.g(half(v.tb), T(X, 130, '西瓜 16 人', 28) + box(152, '16÷40＝0.4', C.blueL, C.blue) + T(X, 246, '占 40%', 34));
      s += h.g(half(v.tc), T(X, 82, '百分率', 28) + [1, 2, 3].map(i => row(82 + i * 48, NAME[i], `${N[i]}÷40＝${DEC[i]}`)).join('') + T(320, 386, PCT.map(p => p + '%').join('＋') + '＝100%', 28));
      s += h.g(half(v.bad), h.rect(X - 100, 270, 220, 92, { fill: C.noL, c: C.no, rx: 12 }) + T(X + 10, 308, '✗ 只有 100 度', 26, { fill: C.no }) + T(X + 10, 346, '接不成一圈', 26));
      s += h.g(half(v.td), T(X, 120, '整圈 360 度', 28) + T(X, 160, '西瓜占 40%', 28) + box(182, '360×0.4＝144', C.blueL, C.blue) + T(X, 270, '圓心角 144 度', 28));
      s += h.g(half(v.te), T(X, 82, '圓心角', 28) + [1, 2, 3].map(i => row(82 + i * 48, NAME[i], `360×${DEC[i]}＝${DEG[i]}`)).join('') + T(320, 386, DEG.join('＋') + '＝360（度）', 28));
      s += h.g(half(v.tf), T(X, 74, '芭樂 72 度', 28) + box(94, '72÷360＝0.2', C.okL, C.ok) + T(X, 184, '占 20%', 30) + box(210, '40×0.2＝8', C.okL, C.ok) + T(X, 300, '有 8 人', 30));
      s += h.g(half(v.end), T(X, 76, '百分率', 28) + h.line(X, 92, X, 158, { w: 3 }) + h.path(`M${X - 8} 148L${X} 160L${X + 8} 148`, { w: 3, c: C.ink }) + T(X + 54, 134, '×360', 26) + T(X, 192, '圓心角', 28) + h.line(X, 210, X, 276, { w: 3 }) + h.path(`M${X - 8} 266L${X} 278L${X + 8} 266`, { w: 3, c: C.ink }) + T(X + 54, 252, '÷360', 26) + T(X, 310, '百分率', 28));
      return h.g(half(v.in), g) + s;
    },
    prac: [
      { q: '圓形圖上，「看書」這一塊的圓心角是 54 度。全部有 200 人，喜歡看書的有幾人？', calc: { f: 'deg2n', deg: 54, all: 200 }, fields: [{ suf: '人', t: 'num' }], ans: [30],
        why: '54÷360＝0.15，占全部的 15%，200×0.15＝30（人）。寫 108 是把 54 度當成 54% 了。' },
      { q: '坐公車上學的人占 35%。畫圓形圖時，這一塊的圓心角要畫幾度？', calc: { f: 'pct2deg', pct: 35 }, opts: ['35 度', '63 度', '126 度', '234 度'], ans: 2,
        why: '整圈是 360 度，360×0.35＝126（度）。35 度是把百分率直接當度數；63 度是用 180 去乘，那只有半圈；234 度是其他 65% 的圓心角。' },
      { q: '調查 60 人，其中 12 人養狗。畫成圓形圖，養狗這一塊的圓心角是幾度？', calc: { f: 'n2deg', n: 12, all: 60 }, opts: ['72 度', '12 度', '20 度', '43.2 度'], ans: 0,
        why: '12÷60＝0.2，360×0.2＝72（度）。12 度是把人數當度數；20 度是把 20% 當度數；43.2 度是把 12 人當成 12%，可是全部是 60 人，不是 100 人。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AN = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
