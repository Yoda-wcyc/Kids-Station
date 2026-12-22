/* anim/AD.js — 🎬 AD 速率：每 1 分鐘走多遠（六上單元八）：甲 5 分走 350 公尺、乙 4 分走 320 公尺，都換成 1 分鐘再比；時速 54 公里＝分速 900 公尺＝秒速 15 公尺；時速 60 公里開 20 分＝20 公里。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TA = 5, DA = 350, TB = 4, DB = 320, VA = DA / TA, VB = DB / TB;   // 甲、乙：幾分鐘、幾公尺、1 分鐘幾公尺
  const KMH = 54, MH = KMH * 1000, MM = MH / 60, MS = MM / 60;            // 時速 → 分速 → 秒速
  const TRIP = 60, MIN = 20, GO = TRIP * MIN / 60;                        // 時速 60 公里開 20 分鐘
  const X0 = 84, SC = 1.4, SC1 = 6, B0 = 60, B1 = 580;                    // SC：1 公尺幾點；SC1：放大看 1 分鐘時；B0～B1：汽車那幾條路
  // 跑道和人：AD、AG、AH 三段同一種畫法。x＝人現在的位置、y＝腳底、d＝面向（1 右、-1 左），腳跟著位置擺動
  const man = (h, x, y, c, d) => { const s = Math.sin(x / 9) * 9; return h.line(x, y - 20, x + s, y, { c, w: 5 }) + h.line(x, y - 20, x - s, y, { c, w: 5 }) + h.line(x, y - 33, x, y - 20, { c, w: 11 }) + h.line(x, y - 32, x + d * 11, y - 23, { c, w: 4 }) + h.circ(x, y - 46, 9, { fill: c }) + h.line(x, y - 51, x + d * 14, y - 51, { c, w: 4 }); };
  const road = (h, x0, x1, y, ht) => h.rect(x0, y, x1 - x0, ht, { fill: h.C.paper, c: h.C.mute, w: 3, rx: 8 });
  const car = (h, x, y, c) => h.path(`M${x - 24} ${y - 7}V${y - 19}H${x - 14}L${x - 7} ${y - 31}H${x + 8}L${x + 15} ${y - 19}H${x + 24}V${y - 7}Z`, { fill: c, c, w: 2 }) + h.circ(x - 13, y - 6, 6, { fill: h.C.ink }) + h.circ(x + 13, y - 6, 6, { fill: h.C.ink });
  const S = {
    id: 'AD', title: '速率：每 1 分鐘走多遠', icon: '🏃', H: 404,
    key: { ta: TA, da: DA, tb: TB, db: DB, va: VA, vb: VB, kmh: KMH, mm: MM, ms: MS, trip: TRIP, min: MIN, go: GO, X0, SC, SC1, B0, B1 },   // test 重算
    v0: { in: 0, ask: 0, t: 0, bad: 0, cut: 0, one: 0, car: 0, c1: 0, z1: 0, c2: 0, z2: 0, c3: 0, trip: 0, no: 0, d: 0, ok: 0 },
    steps: [
      { t: '甲 5 分鐘走 350 公尺，乙 4 分鐘走 320 公尺。誰走得比較快？', v: { in: 1, ask: 1 } },
      { t: '同時出發走走看。乙走 4 分鐘就停了，甲走了 5 分鐘。', v: { ask: 0, t: 5 }, ms: 5000, lin: ['t'] },
      { t: '甲走得比較遠，不代表比較快！甲多走了 1 分鐘，時間不一樣，不能直接比。', v: { bad: 1 } },
      { t: '都換成「1 分鐘走多遠」就能比。甲 350÷5＝70 公尺，乙 320÷4＝80 公尺。', v: { bad: 0, cut: 1 }, ms: 1200 },
      { t: '放大看第 1 分鐘：乙走 80 公尺，甲走 70 公尺，乙比較快。速率＝距離÷時間。', v: { one: 2 }, ms: 4000, lin: ['one'] },
      { t: '時速 54 公里是 1 小時走 54000 公尺。1 小時有 60 分鐘，54000÷60＝900，分速 900 公尺。', v: { car: 1, c1: 1, z1: 1 }, ms: 3600, lin: ['car', 'c1', 'z1'] },
      { t: '1 分鐘有 60 秒，把 900 公尺再分成 60 份，900÷60＝15，秒速 15 公尺。', v: { c2: 1, z2: 1, c3: 1 }, ms: 3200 },
      { t: '換一題：時速 60 公里開 20 分鐘，算成 60×20＝1200 公里就錯了！開 1 小時才走 60 公里。', v: { trip: 1, no: 1 } },
      { t: '時速要配小時。20 分鐘＝[[1/3]] 小時，60×[[1/3]]＝20，走了 20 公里。', v: { no: 0, d: GO, ok: 1 }, ms: 2600, lin: ['d'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (x, y, w, s, fill, c, size) => h.rect(x, y, w, 46, { fill, c, rx: 10 }) + T(x + w / 2, y + 32, s, size || 26);
      let s = '';

      // 甲、乙兩條跑道
      const a = half(v.in) * c1(1 - v.car * 8);
      if (a > 0) {
        const z = c1(v.one), sc = h.lerp(SC, SC1, z), w1 = c1(v.one - 1);
        const lane = (y, name, c, cl, n, per) => {
          const D = n * per, stop = Math.min(v.t, n);
          let g = road(h, X0 - 14, 612, y, 58) + T(44, y + 40, name, 32, { fill: c });
          g += h.line(X0, y, X0, y + 58, { c: C.mute, w: 3 });
          g += h.span(X0, X0 + D * SC, y - 12, `${n} 分鐘走 ${D} 公尺`, { c, size: 24, op: c1(1 - v.one * 4) });
          g += h.span(X0, X0 + per * SC1, y - 12, `1 分鐘走 ${per} 公尺`, { c, size: 24, op: half(z) });
          for (let i = 0; i < n; i++) {   // 走過的每 1 分鐘是一格
            const op = i ? c1(1 - v.one * 4) : 1, x = X0 + i * per * sc, w = per * sc, extra = i >= TB ? v.bad : 0, on = c1(stop - i);
            g += h.g(op, h.rect(x, y + 64, w * on, 32, { fill: cl, c, w: 2 }) + h.rect(x, y + 64, w, 32, { fill: C.noL, c: C.no, w: 4, op: extra }) +
              T(x + w / 2, y + 88, `第 ${i + 1} 分`, 22, { op: c1(on * 4 - 3) * c1(1 - v.cut * 2) }) + T(x + w / 2, y + 88, `${per} 公尺`, 22, { op: half(v.cut) }));
          }
          return g + h.g(c1(1 - v.one * 4), man(h, X0 + stop * per * SC, y + 54, c, 1)) + h.g(c1(v.one * 4 - 3), man(h, X0 + w1 * per * SC1, y + 54, c, 1));
        };
        let g = lane(52, '甲', C.blue, C.blueL, TA, VA) + lane(202, '乙', C.pri, C.priL, TB, VB);
        g += T(320, 368, '誰比較快？', 34, { op: half(v.ask) * c1(1 - v.t * 8) });
        g += T(320, 366, `過了 ${Math.floor(v.t + 1e-6)} 分鐘`, 30, { op: c1(v.t * 8 - 1) * c1(1 - v.bad * 2) * c1(1 - v.cut * 2) });
        g += h.g(half(v.bad), h.rect(40, 312, 560, 84, { fill: C.noL, c: C.no, rx: 12 }) + T(320, 346, '✗ 甲走得比較遠，所以甲比較快', 26, { fill: C.no }) + T(320, 382, '甲多走了 1 分鐘，這樣比不公平', 25));
        g += h.g(half(v.cut) * c1(1 - v.one * 4), box(24, 326, 288, '甲 350÷5＝70 公尺', C.blueL, C.blue) + box(328, 326, 288, '乙 320÷4＝80 公尺', C.priL, C.pri));
        g += h.g(half(w1), h.rect(40, 312, 560, 84, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 346, '甲分速 70 公尺，乙分速 80 公尺', 26) + T(320, 382, '速率＝距離÷時間', 27));
        s += h.g(a, g);
      }

      // 時速 → 分速 → 秒速：每次切 60 份，拿 1 份放大
      const b = c1(v.car * 8 - 1) * c1(1 - v.trip * 2);   // 前一幕先消失，車子才開
      if (b > 0) {
        const row = (y, lab, c, cl, run, from) => {
          let g = from ? h.poly([[B0, y - 86], [B0 + (B1 - B0) / 60, y - 86], [B1, y], [B0, y]], { fill: C.purL }) : '';   // 上一條的第 1 份放大成這一條
          g += road(h, B0 - 30, B1 + 30, y, 48) + h.rect(B0, y + 34, B1 - B0, 14, { fill: cl });
          for (let i = 0; i <= 60; i++) g += h.line(B0 + i * (B1 - B0) / 60, y + 34, B0 + i * (B1 - B0) / 60, y + 48, { c, w: 1.5 });
          return g + car(h, B0 + run * (B1 - B0), y + 34, c) + T(B0, y - 14, lab, 25, { anchor: 'start' });
        };
        s += h.g(b, row(50, `1 小時：54 公里＝${MH} 公尺`, C.blue, C.blueL, c1(v.c1 * 1.4 - 0.4)) + h.g(half(v.z1), row(184, `1 分鐘：${MH}÷60＝${MM} 公尺`, C.pri, C.priL, v.c2, 1)) + h.g(half(v.z2), row(318, `1 秒鐘：${MM}÷60＝${MS} 公尺`, C.ok, C.okL, half(v.c3), 1)));
        s += h.g(b, T(610, 36, '時速', 25, { anchor: 'end', fill: C.blue }) + T(610, 170, '分速', 25, { anchor: 'end', fill: C.pri, op: half(v.z1) }) + T(610, 304, '秒速', 25, { anchor: 'end', fill: C.ok, op: half(v.z2) }));
      }

      // 時速 60 公里開 20 分鐘
      const c = half(v.trip);
      if (c > 0) {
        const X = km => B0 + km * (B1 - B0) / TRIP, n = Math.min(3, TRIP / GO);
        let g = h.span(X(0), X(TRIP), 48, '1 小時走 60 公里', { size: 26 }) + road(h, B0 - 30, B1 + 30, 74, 70) + h.rect(X(0), 122, X(v.d) - X(0), 22, { fill: C.okL, c: C.ok });
        for (let i = 0; i <= n; i++) g += h.line(X(i * GO), 118, X(i * GO), 156, { w: 3 }) + T(X(i * GO), 182, `${i * MIN} 分`, 24) + T(X(i * GO), 212, `${i * GO} 公里`, 24);
        g += car(h, X(v.d), 116, C.blue);
        g += h.g(half(v.no), h.rect(40, 258, 560, 120, { fill: C.noL, c: C.no, rx: 12 }) + T(320, 306, '✗ 60×20＝1200 公里', 32, { fill: C.no }) + T(320, 352, '時速 60 公里，配的是小時，不是分鐘', 25));
        g += h.g(half(v.ok), h.rect(40, 246, 560, 146, { fill: C.okL, c: C.ok, rx: 12 }) + T(172, 293, '20 分鐘＝', 28) + h.frac(258, 284, 20, 60, { size: 26 }) + T(296, 293, '＝', 28) + h.frac(334, 284, 1, 3, { size: 26 }) + T(362, 293, '小時', 28, { anchor: 'start' }) +
          T(212, 363, '60×', 28) + h.frac(258, 354, 1, 3, { size: 26 }) + T(284, 363, '＝20（公里）', 28, { anchor: 'start' }));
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
