/* anim/AN.js — 🎬 AN 圓形圖：百分率變成圓心角（六下單元六）：40 人的長條（16、10、8、6）繞成一圈 → 40%、25%、20%、15% → 144、90、72、54 度；百分率直接當度數只有 100 度，接不成一圈。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：40 個小人跳進長條變成 40 格，長條繞成一圈再塗滿；講到哪一種水果，那一塊就拉出來。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const NAME = ['西瓜', '芒果', '芭樂', '香蕉'], N = [16, 10, 8, 6], ALL = 40, PCT = [40, 25, 20, 15], DEG = [144, 90, 72, 54], DEC = ['0.4', '0.25', '0.2', '0.15'];
  const L = 580, BX = 30, BY = 104, BH = 52, CX = 195, CY = 190, R = 150, X = 502;   // 長條；繞好的圓（長條一樣長、整個放大到半徑 R）；右邊那一欄的中心
  const S = {
    id: 'AN', title: '圓形圖：百分率變成圓心角', icon: '📊', H: 384, look: 2,
    key: { name: NAME, n: N, all: ALL, pct: PCT, deg: DEG, cx: CX, cy: CY, r: R, len: L, bx: BX },
    // b：長條繞起來（0 直的、1 接成一圈）；rot：接好後轉到從正上方開始；f：往圓心塗滿；其餘一步一個變數（0→1）：
    // p0、p1 算百分率，bad 百分率直接當度數，d0、d1 算圓心角，inv 倒著算，end 記住
    v0: { in: 0, b: 0, rot: 0, f: 0, p0: 0, p1: 0, bad: 0, d0: 0, d1: 0, inv: 0, end: 0 },
    steps: [
      { t: '問 40 個人最喜歡哪一種水果。1 格是 1 個人，照水果排成一長條。', v: { in: 1 }, ms: 2600, lin: ['in'] },
      { t: '把長條繞起來，頭和尾接成一圈。整圈就是全部的 40 人。', v: { b: 1, rot: 1 }, ms: 4200, lin: ['b', 'rot'] },
      { t: '往圓心塗滿，就變成圓形圖。人越多，那一塊就越大。', v: { f: 1 }, ms: 2400, lin: ['f'] },
      { t: '先算百分率：喜歡西瓜的有 16 人，16÷40＝0.4，占全部的 40%。', v: { p0: 1 }, ms: 2800, lin: ['p0'] },
      { t: '其他三種也這樣算，是 25%、20%、15%。四塊加起來，剛好 100%。', v: { p1: 1 }, ms: 4200, lin: ['p1'] },
      { t: '40% 就畫 40 度嗎？不行，四塊只用掉 100 度，還空了 260 度，接不成一圈！', v: { bad: 1 }, ms: 3400, lin: ['bad'] },
      { t: '整圈是 360 度，要用 360 去乘。西瓜占 40%，圓心角是 360×0.4＝144 度。', v: { d0: 1 }, ms: 3400, lin: ['d0'] },
      { t: '其他是 90 度、72 度、54 度。加起來剛好 360 度，圓就接滿了。', v: { d1: 1 }, ms: 4200, lin: ['d1'] },
      { t: '也可以倒著算：芭樂是 72 度，72÷360＝0.2，占 20%。40×0.2＝8，有 8 人。', v: { inv: 1 }, ms: 3800, lin: ['inv'] },
      { t: '記住：整圈是 100%，也是 360 度。百分率×360 是圓心角，圓心角÷360 就變回百分率。', v: { end: 1 }, ms: 3600, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), E = (x, a, b) => { const t = on(x, a, b); return t * t * (3 - 2 * t); };
      const FILL = [C.blueL, C.priL, C.okL, C.purL], LINE = [C.blue, C.pri, C.ok, C.pur], TAU = Math.PI * 2;
      const pop = (x, y, p, s, size, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y, p, h.text(0, size * 0.36, s, { size, fill })));
      const from = i => N.slice(0, i).reduce((a, b) => a + b, 0), out = x => 1 - on(x, 0, 0.07);
      const at = (r, a) => [CX + r * Math.sin(a * Math.PI / 180), CY - r * Math.cos(a * Math.PI / 180)];
      const rim = (r, a, b, o) => { const p = at(r, a), q = at(r, b); return b - a < 0.5 ? '' : h.path(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, o); };
      // 四種水果，寬高約 40
      const leaf = h.path('M0 -13Q4 -24 16 -22Q12 -12 0 -13Z', { fill: C.ok, c: C.ink, w: 2.5 });
      const fruit = [
        h.path('M-22 -10H22A22 22 0 0 1 -22 -10Z', { fill: C.no, c: C.ink, w: 3 }) + h.path('M-19 -5A20 20 0 0 0 19 -5', { c: C.ok, w: 5 }) + h.circ(-7, -3, 2.5) + h.circ(7, -3, 2.5) + h.circ(0, 3, 2.5),
        h.path('M-18 4Q-18 -14 2 -14Q20 -12 18 4Q14 18 -2 18Q-18 18 -18 4Z', { fill: C.pri, c: C.ink, w: 3 }) + leaf,
        h.circ(0, 2, 17, { fill: C.ok, c: C.ink, w: 3 }) + leaf + h.circ(-5, -2, 3, { fill: C.okL }),
        h.path('M-20 -8Q-4 8 18 -14L22 -10Q14 18 -8 14Q-20 10 -20 -8Z', { fill: C.priL, c: C.ink, w: 3 })
      ], icon = (i, x, y, p, z) => p > 0 ? h.g(1, fruit[i], `translate(${x} ${y}) scale(${(z * h.back(p)).toFixed(3)})`) : '';
      let s = h.band(346, C.blueL);

      if (v.f < 0.7) {
        // 長條上離左邊 t（0～1）、離外緣 d 的點。外緣每一段的長度都照比例，彎的時候不會拉長或縮短哪一塊
        const spin = Math.PI * E(v.rot, 0.72, 0.9), b = on(v.b, 0.12, 0.7), fill = E(v.f, 0.05, 0.7);   // 先接成一圈，再轉半圈讓頭尾到正上方
        const qx = h.lerp(BX + L / 2, CX, b * b * b), qy = h.lerp(BY, CY - R, b), rho = b > 0.001 ? h.lerp(L, TAU * R, b * b) / (TAU * b) : 0, th = h.lerp(BH, R, fill);
        const P = (t, d) => { if (!rho) return [BX + L * t, BY + d]; const a = TAU * b * (t - 0.5) + spin; return [qx + (rho - d) * Math.sin(a), qy + rho - (rho - d) * Math.cos(a)]; };
        let g = '';
        N.forEach((n, i) => {
          const a = from(i), o = [], q = []; for (let k = 0; k <= n; k++) { o.push(P((a + k) / ALL, 0)); q.unshift(P((a + k) / ALL, th)); }
          g += h.poly(o.concat(q), { fill: FILL[i] });
          for (let k = 1; k < n; k++) g += h.line(...P((a + k) / ALL, 0), ...P((a + k) / ALL, th), { c: LINE[i], w: 1.5, op: 1 - fill });
          g += h.poly(o.concat(q), { c: C.ink, w: 3.5 });
        });
        s += h.g(on(v.in, 0.4, 0.5), g);
        // 40 個小人站在自己的水果上面（兩排），接著一起跳進格子裡
        const jump = E(v.b, 0, 0.09), o1 = 1 - on(v.b, 0.02, 0.09), w = L / ALL;
        N.forEach((n, i) => {
          const mid = BX + (from(i) + n / 2) * w, t = 0.5 + i * 0.09;
          for (let k = 0; k < n; k++) { const p = on(v.in, (from(i) + k) * 0.009, (from(i) + k) * 0.009 + 0.06); if (p > 0 && o1 > 0) s += h.man(BX + (from(i) + (k >> 1) * 2 + 1) * w, (k % 2 ? 80 : 40) + 50 * jump, 1.2 * h.back(p), LINE[i], o1); }
          s += h.g(o1, icon(i, mid, 186, on(v.in, t, t + 0.1), 1) + pop(mid, 230, on(v.in, t, t + 0.1), NAME[i], 34, LINE[i]) + pop(mid, 272, on(v.in, t + 0.04, t + 0.14), n + ' 人', 34));
        });
        s += h.g(o1 * on(v.in, 0.9, 1), h.span(BX, BX + L, 298, '全部 40 人', { down: 1, size: 36 }));
        s += pop(CX, CY, on(v.rot, 0.9, 0.97), '40 人', 50, C.ink, out(v.f)) + h.g(out(v.f), pop(X, 156, on(v.rot, 0.86, 0.94), '一整圈', 48) + pop(X, 222, on(v.rot, 0.92, 1), '＝全部', 48));
      } else {
        const k = v.d0 > 0 ? h.lerp(100 / 360, 1, E(v.d0, 0, 0.2)) : h.lerp(1, 100 / 360, E(v.bad, 0.04, 0.42));   // 四塊加起來占整圈的多少
        const pull = [Math.max(E(v.p0, 0, 0.12) * (1 - E(v.p1, 0, 0.1)), E(v.d0, 0.2, 0.32) * (1 - E(v.d1, 0, 0.1))), 0, E(v.inv, 0, 0.12) * (1 - E(v.end, 0, 0.1)), 0], lab = v.d0 > 0 ? on(k, 0.95, 1) : out(v.bad), see = i => on(v.f, 0.7 + i * 0.05, 0.76 + i * 0.05);
        if (k < 0.999) s += h.circ(CX, CY, R, { fill: C.paper }) + rim(R, 360 * k, 359.9, { c: C.no, w: 5, dash: '4 13' });
        N.forEach((n, i) => {
          const m = (from(i) + n / 2) / ALL * 360, dx = 14 * pull[i] * Math.sin(m * Math.PI / 180), dy = -14 * pull[i] * Math.cos(m * Math.PI / 180), [x, y] = at(i === 3 ? 103 : i ? 98 : 86, m);
          s += h.wedge(CX + dx, CY + dy, R, -90 + from(i) / ALL * 360 * k, n / ALL * 360 * k, { fill: FILL[i], c: pull[i] > 0.5 ? LINE[i] : C.ink, w: 3.5 + 4 * pull[i] });
          // 塊裡的字：名字＋人數 → 百分率 → 度數（算出來才換）
          const p = i ? on(v.p1, 0.18 * i, 0.18 * i + 0.1) : on(v.p0, 0.82, 0.95), d = i ? on(v.d1, 0.18 * i, 0.18 * i + 0.1) : on(v.d0, 0.84, 0.96);
          s += h.g(lab * see(i), h.text(x + dx, y + dy - 6, NAME[i], { size: 33, fill: LINE[i] }) + h.text(x + dx, y + dy + 28, n + ' 人', { size: 33, op: c1(1 - p * 2) }) + pop(x + dx, y + dy + 17, d > 0 ? 0 : on(p, 0.5, 1), PCT[i] + '%', 34) + pop(x + dx, y + dy + 17, d, DEG[i] + '°', 34));
          const [ox, oy] = at(R + 32, m * 100 / 360); s += pop(ox, oy, on(v.bad, 0.42 + i * 0.05, 0.5 + i * 0.05), PCT[i] + '°', 32, LINE[i], out(v.d0));
        });

        // 右邊：一次只留這一步的
        s += h.g(out(v.p0), pop(X, 156, on(v.f, 0.84, 0.94), '人越多', 48) + pop(X, 222, on(v.f, 0.9, 1), '塊越大', 48));
        s += h.g(out(v.p1), icon(0, X, 52, on(v.p0, 0.08, 0.2), 1.7) + pop(X, 134, on(v.p0, 0.2, 0.32), '16÷40', 48) + pop(X, 200, on(v.p0, 0.4, 0.52), '＝0.4', 48) + pop(X, 276, on(v.p0, 0.62, 0.78), '＝40%', 60, C.blue));
        const rows = (p, f) => [1, 2, 3].map(i => icon(i, 373, i * 88 + 14, on(p, 0.18 * i - 0.1, 0.18 * i), 0.95) + pop(519, i * 88 + 14, on(p, 0.18 * i - 0.06, 0.18 * i + 0.04), f(i), 32, LINE[i])).join('');
        s += h.g(out(v.bad), rows(v.p1, i => `${N[i]}÷40＝${DEC[i]}`) + pop(320, 365, on(v.p1, 0.82, 0.96), PCT.map(p => p + '%').join('＋') + '＝100%', 34));
        s += h.g(out(v.d0), pop(CX - 4, CY + 66, on(v.bad, 0.7, 0.82), '空了 260 度', 38, C.no) + pop(X + 6, 270, on(v.bad, 0.6, 0.7), '只有 100 度', 40) + pop(X + 6, 322, on(v.bad, 0.84, 0.98), '接不成一圈 ✗', 36, C.no));
        s += h.g(out(v.d1), pop(X, 70, on(v.d0, 0.2, 0.3), '整圈 360 度', 42) + pop(X, 160, on(v.d0, 0.36, 0.48), '360×0.4', 48) + pop(X, 236, on(v.d0, 0.66, 0.8), '＝144 度', 56, C.blue));
        { const [q, z] = [E(v.d0, 0.48, 0.68), 14 * pull[0]]; if (q > 0 && v.d1 < 0.07) s += h.g(out(v.d1), rim(34, 0, 144 * q, { c: C.blue, w: 7 }), `translate(${(z * 0.951).toFixed(1)} ${(-z * 0.309).toFixed(1)})`); }
        s += h.g(out(v.inv), rows(v.d1, i => `360×${DEC[i]}＝${DEG[i]}`) + pop(320, 365, on(v.d1, 0.82, 0.96), DEG.join('＋') + '＝360（度）', 34));
        let men = ''; for (let i = 0; i < 8; i++) men += h.man(X + (i - 3.5) * 33, 258, 1.3 * h.back(on(v.inv, 0.68 + i * 0.025, 0.74 + i * 0.025)), C.ok);
        s += h.g(out(v.end), pop(X, 48, on(v.inv, 0.12, 0.24), '72÷360＝0.2', 42) + pop(X, 110, on(v.inv, 0.32, 0.44), '占 20%', 50, C.ok) + pop(X, 192, on(v.inv, 0.5, 0.62), '40×0.2＝8', 42) + (v.inv > 0.68 ? men : '') + pop(X, 314, on(v.inv, 0.88, 1), '8 人', 50, C.ok));
        // 記住：來回兩個箭頭；整圈描一次
        const e = v.end, box = (y, p, t) => h.pop(X, y, p, h.rect(-88, -32, 176, 64, { fill: C.priL, c: C.ink, w: 4, rx: 14 }) + h.text(0, 15, t, { size: 42 })), d1 = E(e, 0.18, 0.34), d2 = E(e, 0.5, 0.66);
        s += box(56, on(e, 0.05, 0.17), '百分率') + box(292, on(e, 0.32, 0.44), '圓心角');
        s += h.arrow([X - 28, 100], [X - 28, 100 + 148 * d1], { c: C.pri, w: 8, s: 22 }) + h.arrow([X + 28, 248], [X + 28, 248 - 148 * d2], { c: C.blue, w: 8, s: 22 });
        s += pop(X - 84, 174, on(e, 0.24, 0.36), '×360', 36, C.pri) + pop(X + 80, 174, on(e, 0.56, 0.68), '÷360', 36, C.blue);
        s += rim(R + 7, 0, 359.9 * E(e, 0.66, 0.88), { c: C.ok, w: 7 }) + pop(320, 368, on(e, 0.86, 1), '整圈＝100%＝360 度', 36, C.ok);
      }
      return s;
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
