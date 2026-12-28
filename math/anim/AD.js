/* anim/AD.js — 🎬 AD 速率：每 1 分鐘走多遠（六上單元八）：甲 5 分走 350 公尺、乙 4 分走 320 公尺，都換成 1 分鐘再比；時速 54 公里＝分速 900 公尺＝秒速 15 公尺；時速 60 公里開 20 分＝20 公里。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：草地上的馬路，人和車照速率走；切成 1 分鐘、鏡頭拉近、一層一層放大。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const TA = 5, DA = 350, TB = 4, DB = 320, VA = DA / TA, VB = DB / TB;   // 甲、乙：幾分鐘、幾公尺、1 分鐘幾公尺
  const KMH = 54, MH = KMH * 1000, MM = MH / 60, MS = MM / 60;            // 時速 → 分速 → 秒速
  const TRIP = 60, MIN = 20, GO = TRIP * MIN / 60;                        // 時速 60 公里開 20 分鐘
  const X0 = 84, SC = 1.4, SC1 = 6, B0 = 60, B1 = 580;                    // SC：1 公尺幾點；SC1：放大看 1 分鐘時；B0～B1：汽車那幾條路
  // 人、路、背景：AD、AG、AH 三段同一種畫法。x＝人現在的位置、y＝腳底、z＝大小（從腳底放大，位置不變）、d＝面向（1 右、-1 左），腳跟著位置擺動
  const f1 = n => n.toFixed(1), part = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
  const big = (h, x, y, z, inner) => h.g(1, inner, `translate(${f1(x * (1 - z))} ${f1(y * (1 - z))}) scale(${z})`);
  const man = (h, x, y, z, c, d) => {
    const k = h.C.ink, s = Math.sin(x / 9) * 9;
    return big(h, x, y, z, h.path(`M${f1(x - s)} ${y - 2}L${f1(x)} ${y - 19}L${f1(x + s)} ${y - 2}`, { c: k, w: 6 }) + h.path(`M${f1(x - 9)} ${y - 16}V${y - 29}Q${f1(x - 9)} ${y - 38} ${f1(x)} ${y - 38}Q${f1(x + 9)} ${y - 38} ${f1(x + 9)} ${y - 29}V${y - 16}Z`, { fill: c, c: k, w: 3 }) +
      h.line(x, y - 29, x + d * (6 + s * 0.6), y - 20, { c: k, w: 4 }) + h.circ(x, y - 47, 9, { fill: c, c: k, w: 3 }) + h.circ(x + d * 3.5, y - 46, 4.5, { fill: h.C.paper }));
  };
  const road = (h, y, ht) => h.rect(-900, y, 2440, ht, { fill: h.C.mute }) + h.line(-900, y, 1540, y, { w: 3 }) + h.line(-900, y + ht, 1540, y + ht, { w: 3 }) + h.line(-900, y + ht / 2, 1540, y + ht / 2, { c: h.C.paper, w: 4, dash: '22 18' });
  const car = (h, x, y, z, c) => big(h, x, y, z, h.path(`M${f1(x - 26)} ${y - 6}V${y - 18}H${f1(x - 16)}L${f1(x - 8)} ${y - 31}H${f1(x + 8)}L${f1(x + 16)} ${y - 18}H${f1(x + 26)}V${y - 6}Z`, { fill: c, c: h.C.ink, w: 3 }) + h.path(`M${f1(x - 8)} ${y - 18}L${f1(x - 4)} ${y - 26}H${f1(x + 5)}L${f1(x + 9)} ${y - 18}Z`, { fill: h.C.paper }) + [-14, 14].map(d => h.circ(x + d, y - 6, 6, { fill: h.C.paper, c: h.C.ink, w: 4 })).join(''));
  const S = {
    id: 'AD', title: '速率：每 1 分鐘走多遠', icon: '🏃', H: 392, look: 2,
    key: { ta: TA, da: DA, tb: TB, db: DB, va: VA, vb: VB, kmh: KMH, mm: MM, ms: MS, trip: TRIP, min: MIN, go: GO, X0, SC, SC1, B0, B1 },   // test 重算
    v0: { in: 0, ask: 0, t: 0, bad: 0, cut: 0, one: 0, car: 0, sec: 0, trip: 0, d: 0, ok: 0 },
    steps: [
      { t: '甲 5 分鐘走 350 公尺，乙 4 分鐘走 320 公尺。誰走得比較快？', v: { in: 1, ask: 1 }, ms: 1500, lin: ['in'] },
      { t: '同時出發走走看。乙走 4 分鐘就停了，甲走了 5 分鐘。', v: { ask: 0, t: 5 }, ms: 5000, lin: ['t'] },
      { t: '甲走得比較遠，不代表比較快！甲多走了 1 分鐘，時間不一樣，不能直接比。', v: { bad: 1 }, ms: 1600, lin: ['bad'] },
      { t: '都換成「1 分鐘走多遠」就能比。甲 350÷5＝70 公尺，乙 320÷4＝80 公尺。', v: { bad: 0, cut: 1 }, ms: 3000, lin: ['cut'] },
      { t: '放大看第 1 分鐘：乙走 80 公尺，甲走 70 公尺，乙比較快。速率＝距離÷時間。', v: { one: 2 }, ms: 4000, lin: ['one'] },
      { t: '時速 54 公里是 1 小時走 54000 公尺。1 小時有 60 分鐘，54000÷60＝900，分速 900 公尺。', v: { car: 1 }, ms: 4000, lin: ['car'] },
      { t: '1 分鐘有 60 秒，把 900 公尺再分成 60 份，900÷60＝15，秒速 15 公尺。', v: { sec: 1 }, ms: 4000, lin: ['sec'] },
      { t: '換一題：時速 60 公里開 20 分鐘，算成 60×20＝1200 公里就錯了！開 1 小時才走 60 公里。', v: { trip: 1 }, ms: 2600, lin: ['trip'] },
      { t: '時速要配小時。20 分鐘＝[[1/3]] 小時，60×[[1/3]]＝20，走了 20 公里。', v: { d: GO, ok: 1 }, ms: 5000, lin: ['d', 'ok'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, txt = (s, size, fill, anchor) => h.text(0, 0, s, { size, fill, anchor }), T = (x, y, s, size, fill, o) => h.text(x, y, s, Object.assign({ size, fill }, o));
      let s = h.band(-20, C.okL);

      // 甲、乙兩條路；放大時整條路一起拉長，後面幾分鐘滑出畫面
      const a = c1(1.4 - v.car * 22);
      if (a > 0) {
        const z = c1(v.one), sc = h.lerp(SC, SC1, z * z * (3 - 2 * z)), w1 = c1(v.one - 1), far = c1(1 - v.one * 8);
        const lane = (y, name, c, cl, n, per, k) => {
          const stop = Math.min(v.t, n), end = X0 + stop * per * sc;
          let g = road(h, y, 52) + h.line(X0, y, X0, y + 52, { c: C.paper, w: 6 }) + h.circ(38, y + 26, 23, { fill: C.paper, c, w: 4 }) + T(38, y + 39, name, 36, c);
          g += h.g(far, h.pop(X0, y - 28, part(v.in, 0.2 + k * 0.35, 0.5 + k * 0.35), txt(`${n} 分鐘走 ${n * per} 公尺`, 34, c, 'start'))) + T(X0, y - 28, `第 1 分鐘走 ${per} 公尺`, 34, c, { anchor: 'start', op: c1(v.one * 8 - 1.5) });
          for (let i = 0; i < n; i++) {   // 走過的每 1 分鐘是一格
            const x = X0 + i * per * sc, w = per * sc, p = part(v.cut, k * 0.5 + 0.12 + i * 0.06, k * 0.5 + 0.2 + i * 0.06), o = i ? c1(2.4 - v.one * 3) : 1;
            g += h.g(o, h.rect(x, y + 55, w * c1(stop - i), 32, { fill: cl, c, w: 3, rx: 4 }) + (i >= TB ? h.rect(x, y + 55, w, 32, { fill: C.noL, c: C.no, w: 5, rx: 4, op: c1(v.bad * 3) * c1(1 - v.cut * 14) }) : '') + h.line(x + w, y + 50, x + w, y + 50 + 42 * p, { w: 5, op: p }));
            g += h.g(i ? far : 1, h.pop(x + w / 2, y + 83, p, txt(per, 32, c)));
          }
          return g + (v.one < 0.95 ? man(h, end, y + 50, 1.2, c, 1) : man(h, X0 + w1 * per * SC1, y + 50, 1.2, c, 1));
        };
        let g = lane(62, '甲', C.blue, C.blueL, TA, VA, 0) + lane(216, '乙', C.pri, C.priL, TB, VB, 1);
        g += h.g(far, h.pop(594, 254, part(v.t, 4, 4.25) * c1(1 - v.cut * 14), h.circ(0, -12, 22, { fill: C.paper, c: C.no, w: 4 }) + txt('停', 32, C.no)));
        g += h.pop(320, 364, part(v.in, 0.75, 1) * c1(1 - v.t * 8), txt('誰比較快？', 44));
        // 碼錶：1 分鐘轉一圈
        const hand = h.rot([232, 326], [232, 350], v.t * 360);
        g += h.g(c1(v.t * 8 - 0.4) * c1(1 - v.bad * 6) * c1(1 - v.cut * 12), h.rect(226, 311, 12, 10, { fill: C.ink }) + h.circ(232, 350, 32, { fill: C.paper, c: C.ink, w: 4 }) + h.line(232, 350, hand[0], hand[1], { c: C.no, w: 5 }) + T(282, 366, `${Math.floor(v.t + 1e-6)} 分鐘`, 46, C.ink, { anchor: 'start' }));
        g += h.pop(520, 184, part(v.bad, 0.2, 0.5) * c1(1 - v.cut * 14), txt('✗ 多走 1 分鐘', 34, C.no)) + h.pop(320, 364, part(v.bad, 0.6, 1) * c1(1 - v.cut * 14), txt('時間不一樣，不能直接比', 38, C.no));
        g += h.g(far, h.pop(168, 364, part(v.cut, 0.08, 0.18), txt(`${DA}÷${TA}＝${VA}`, 44, C.blue)) + h.pop(472, 364, part(v.cut, 0.54, 0.64), txt(`${DB}÷${TB}＝${VB}`, 44, C.pri)));
        g += h.line(X0 + VA * SC1, 204, X0 + VA * SC1, 300, { c: C.blue, w: 4, dash: '9 9', op: part(v.one, 1.9, 2) }) + h.pop(540, 192, part(v.one, 1.8, 2), txt('比較快！', 38, C.pri)) + h.pop(320, 364, part(v.one, 1.7, 1.9), txt('速率＝距離÷時間', 46));
        s += h.g(a, g);
      }

      // 時速 → 分速 → 秒速：每次切 60 份，拿第 1 份放大成下一條路
      const b = c1(v.car * 22 - 0.8) * c1(1.4 - v.trip * 14);
      if (b > 0) {
        // run＝車開到哪、cut＝切到哪、big＝上一條的第 1 份放大到哪、num＝右邊的數字
        const row = (y, left, right, c, cl, run, cut, zoom, num) => {
          let g = zoom < 1 ? '' : road(h, y, 32);
          if (y > 60) g = h.pop(362, y - 52, part(zoom, 0, 0.25), txt('÷60', 38)) + h.poly([[B0, y - 86], [B0 + (B1 - B0) / 60, y - 86], [h.lerp(B0 + 9, B1, zoom), h.lerp(y - 86, y, zoom)], [B0, h.lerp(y - 86, y, zoom)]], { fill: cl, op: c1(zoom * 5) }) + g;
          if (zoom < 1) return g;
          let tick = '';
          if (cut > 0) for (let i = 0; i <= 60 * cut; i++) tick += h.line(B0 + i * (B1 - B0) / 60, y + 34, B0 + i * (B1 - B0) / 60, y + 48, { c, w: 2 });
          const strip = h.rect(B0, y + 34, B1 - B0, 14, { fill: C.paper, c, w: 3 }) + h.rect(B0, y + 34, (B1 - B0) * run, 14, { fill: cl, c, w: 3 }) + h.rect(B0, y + 34, (B1 - B0) / 60, 14, { fill: c, op: cut });
          return g + strip + tick + car(h, B0 + run * (B1 - B0), y + 30, 1.15, c) + T(B0, y - 13, left, 34, c, { anchor: 'start' }) + h.pop(B1 - 80, y - 13, num, txt(right, 34, c));
        };
        let g = row(50, `時速 ${KMH} 公里`, `${MH} 公尺`, C.blue, C.blueL, part(v.car, 0.06, 0.26), part(v.car, 0.3, 0.42), 1, part(v.car, 0.25, 0.32));
        g += row(184, '分速', `${MM} 公尺`, C.pri, C.priL, part(v.sec, 0, 0.33), part(v.sec, 0.35, 0.5), part(v.car, 0.42, 0.6), part(v.car, 0.6, 0.68));
        g += row(318, '秒速', `${MS} 公尺`, C.pur, C.purL, part(v.sec, 0.7, 0.88), 0, part(v.sec, 0.5, 0.68), part(v.sec, 0.88, 0.96));
        g += h.g(c1(1 - v.sec * 10), h.pop(320, 330, part(v.car, 0.7, 0.8), txt(`${MH}÷60＝${MM}`, 46, C.pri)));
        s += h.g(b, g);
      }

      // 時速 60 公里開 20 分鐘
      const c = c1(v.trip * 14 - 0.8);
      if (c > 0) {
        const X = km => B0 + km * (B1 - B0) / TRIP, full = part(v.trip, 0.75, 1), third = part(v.ok, 0.04, 0.16), up = part(v.ok, 0, 0.08), there = part(v.ok, 0.95, 1);
        let g = road(h, 68, 50) + h.rect(X(0), 122, B1 - B0, 22, { fill: C.paper, c: C.ink, w: 3 }) + h.rect(X(0), 122, X(v.d) - X(0), 22, { fill: C.okL, c: C.ok, w: 5 });
        for (let i = 0; i <= 3; i++) {
          const p = i % 3 ? third : 1, q = i === 3 ? full : i === 2 ? 0 : i ? there : 1;   // 20 公里等車到了才出來
          g += h.line(X(i * GO), 118, X(i * GO), 156, { w: 4, op: p }) + h.pop(X(i * GO), 190, p, txt(`${i * MIN} 分`, 34)) + h.pop(X(i * GO) - (i === 3 ? 8 : 0), 228, q, txt(`${i * GO} 公里`, 33, C.blue));
        }
        g += car(h, X(v.d), 113, 1.5, C.blue) + h.g(1 - up, h.pop(320, 44, full, txt('1 小時走 60 公里', 38, C.blue)));
        g = h.g(1, g, `translate(0 ${f1(-46 * up)})`);   // 整條路往上移，下面放兩行算式
        g += h.g(c1(1 - v.ok * 9), h.pop(340, 330, part(v.trip, 0.15, 0.35), txt('60×20＝1200 公里', 46, C.no)) + h.pop(106, 334, part(v.trip, 0.45, 0.65), txt('✗', 66, C.no)));
        const L = '60×[[1/3]]＝', R = '20 公里', x0 = 320 - h.mathW(L + R, 40) / 2, m = (x, y, p, f, fill, anchor) => h.pop(x, y, p, h.math(0, 0, f, { size: 40, fill, anchor }));
        g += m(320, 252, part(v.ok, 0.18, 0.28), '20 分鐘＝[[1/3]] 小時') + m(x0, 350, part(v.ok, 0.55, 0.65), L, C.ok, 'start') + m(x0 + h.mathW(L, 40), 350, there, R, C.ok, 'start');
        s += h.g(c, g);
      }
      return s;
    },
    prac: [
      { q: '時速 36 公里是秒速幾公尺？', calc: { f: 'kmh', x: 36 }, fields: [{ lab: '秒速', suf: '公尺' }], ans: [10],
        why: '36 公里＝36000 公尺。36000÷60＝600，是分速 600 公尺；600÷60＝10，是秒速 10 公尺。寫 600 是只除了一次 60，那是 1 分鐘走的。' },
      { q: '甲 6 分鐘走 420 公尺，乙 5 分鐘走 375 公尺。誰走得比較快？', calc: { f: 'fast', a: [420, 6], b: [375, 5] }, opts: ['甲，因為他走得比較遠', '甲，因為他走得比較久', '乙，因為他每分鐘走得比較遠'], ans: 2,
        why: '甲 420÷6＝70，乙 375÷5＝75，乙每分鐘多走 5 公尺，乙比較快。甲走得比較遠，是因為多走了 1 分鐘；走得比較久，也不代表比較快。' },
      { q: '汽車的時速是 80 公里，開了 15 分鐘，走了幾公里？', calc: { f: 'trip', v: 80, min: 15 }, opts: ['1200 公里', '12 公里', '20 公里', '320 公里'], ans: 2,
        why: '15 分鐘＝[[1/4]] 小時，80×[[1/4]]＝20（公里）。1200 公里是把分鐘直接乘時速；12 公里是把 15 分鐘當成 0.15 小時；320 公里是除以 [[1/4]]，除反了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AD = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
