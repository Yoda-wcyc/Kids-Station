/* anim/C.js — 🎬 C 噴泉何時再一起噴（每 20 分、每 30 分噴一次，2:45 一起噴 → 過 60 分＝3:45 再一起噴）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：兩座噴泉照時間噴水，時鐘走一圈，下面兩條時間帶一段一段接到一樣長。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const PA = 20, PB = 30, T0 = 2 * 60 + 45, MEET = 60;
  const X = m => 36 + m * 9.4, GY = 216, YA = 232, YB = 288, BH = 46;   // 時間帶 1 分＝9.4px；地面；兩條帶子的上緣、高
  const hm = m => { const t = T0 + m; return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const S = {
    id: 'C', title: '噴泉何時再一起噴', icon: '⛲', H: 384, look: 2,
    key: { a: PA, b: PB, start: hm(0), lcm: MEET, meet: hm(MEET), A: [0, 20, 40, 60], B: [0, 30, 60] },   // 動畫裡標的數字（test 用暴力法對）
    v0: { ax: 0, t: 0, mul: 0, link: 0 },
    steps: [
      { t: '橘色噴泉每 20 分噴一次，藍色噴泉每 30 分噴一次。2:45 兩座一起噴。', v: { ax: 1 }, ms: 1300, lin: ['ax'] },
      { t: '時間往前走。3:05 橘色噴，藍色還沒到。', v: { t: 20 }, ms: 2200, lin: ['t'] },
      { t: '3:15 藍色噴，3:25 橘色噴。還是沒碰在一起。', v: { t: 40 }, ms: 2600, lin: ['t'] },
      { t: '3:45 兩座又一起噴了！從 2:45 算起，剛好 60 分鐘。', v: { t: MEET }, ms: 2600, lin: ['t'] },
      { t: '60 是 20 的倍數（20×3），也是 30 的倍數（30×2）。', v: { mul: 1 }, ms: 2800, lin: ['mul'] },
      { t: '這就是 B 段學的公倍數！20 和 30 最小的公倍數是 60。', v: { link: 1 }, ms: 1400, lin: ['link'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, part = (x, a, b) => c1((x - a) / (b - a)), txt = (s, size, fill) => h.text(0, 0, s, { size, fill });
      let s = h.band(GY, C.okL);
      // 噴泉：時間一到就噴，過幾分鐘停下來
      const fountain = (x, per, col, bg) => {
        const m = per * Math.floor((v.t + 1) / per), p = m ? part(v.t, m - 1, m) * (1 - part(v.t, m + 3, m + 7)) : part(v.ax, 0.35, 1) * (1 - part(v.t, 3, 7)), H = 120 * h.back(p);
        let o = '';
        if (p > 0) {
          [[-1, 0.72], [1, 0.72], [-1, 0.45], [1, 0.45]].forEach(([d, k]) => { const X1 = d * 96 * k * p, top = -62 - H * (0.4 + k * 0.7); o += h.path(`M0 -62C${X1 * 0.25} ${top} ${X1 * 0.9} ${top} ${X1} -56`, { c: col, w: 8, op: 0.75 }); });
          o += h.path(`M0 -62V${-62 - H}`, { c: col, w: 12 });
          [[-22, 0.95], [22, 0.95], [0, 1.12]].forEach(([dx, k]) => { o += h.circ(dx * p, -62 - H * k, 6 * p, { fill: col }); });
        }
        return h.g(1, o + h.path('M-13 -48V-66H13V-48Z', { fill: bg, c: C.ink, w: 4 }) + h.path('M-88 -50H88Q86 4 58 4H-58Q-86 4 -88 -50Z', { fill: bg, c: C.ink, w: 4 }) + h.text(0, -11, `每 ${per} 分`, { size: 34, fill: col }), `translate(${x} ${GY})`);
      };
      s += fountain(112, PA, C.pri, C.priL) + fountain(528, PB, C.blue, C.blueL);

      // 時鐘：綠色＝走過的時間，60 分剛好一圈
      const cx = 320, cy = 82, m0 = Math.round(v.t), hand = (deg, len, w) => { const q = h.rot([cx, cy - len], [cx, cy], deg); return h.line(cx, cy, q[0], q[1], { w }); };
      let k = h.circ(cx, cy, 68, { fill: C.paper }) + (v.t > 59.9 ? h.circ(cx, cy, 64, { fill: C.okL }) : v.t > 0 ? h.wedge(cx, cy, 64, 180, v.t * 6, { fill: C.okL }) : '') + h.circ(cx, cy, 68, { fill: 'none', c: C.ink, w: 5 });
      for (let i = 0; i < 12; i++) { const a = h.rot([cx, cy - 60], [cx, cy], i * 30), b = h.rot([cx, cy - (i % 3 ? 54 : 49)], [cx, cy], i * 30); k += h.seg(a, b, { w: 3 }); }
      k += hand((T0 + v.t) / 2, 30, 8) + hand((T0 + v.t) * 6, 46, 5) + h.circ(cx, cy, 6);
      s += h.g(1 - 5 * v.mul, k + h.text(cx, 198, hm(m0), { size: 46 }));

      // 兩條時間帶：每噴一次就接上一段
      const strip = (y, per, col, bg, a, b) => {
        let o = h.rect(X(0), y, 1200, BH, { fill: C.paper, c: C.mute, w: 3, rx: 8 });
        for (let m = 0; m < Math.min(MEET, v.t); m += per) {
          const done = part(v.t, m + per - 1, m + per), mid = (X(m) + X(m + per)) / 2, i = m / per;
          o += h.rect(X(m), y, X(Math.min(v.t, m + per)) - X(m), BH, { fill: bg, c: col, w: 4, rx: 8 });
          if (m + per < MEET) o += h.g(1 - 5 * v.mul, h.pop(X(m + per) - 50, y + 35, done, txt(hm(m + per), 34)));
          o += h.pop(mid, y + 36, part(v.mul, a + i * b, a + i * b + 0.1), txt(per, 38, col));
        }
        return o;
      };
      s += strip(YA, PA, C.pri, C.priL, 0.2, 0.08) + strip(YB, PB, C.blue, C.blueL, 0.6, 0.08);
      // 碰在一起：同一條綠線
      const meet = part(v.t, MEET - 1, MEET);
      s += h.line(X(MEET), YA - 6, X(MEET), h.lerp(YA - 6, YB + BH + 6, meet), { c: C.ok, w: 8, op: meet });
      s += h.g(part(v.ax, 0, 0.4), h.text(X(0), 372, hm(0), { size: 36, anchor: 'start' })) + h.pop(X(MEET) - 36, 372, meet, txt(hm(MEET), 36, C.ok)) + h.pop(320, 372, meet, txt('60 分', 38, C.ok));

      // 中間換成算式，最後只留 60
      const eq = 1 - 4 * v.link;
      s += h.g(eq, h.pop(320, 92, part(v.mul, 0.45, 0.6), txt('20×3＝60', 40, C.pri)) + h.pop(320, 154, part(v.mul, 0.8, 0.95), txt('30×2＝60', 40, C.blue)));
      return s + h.pop(320, 116, part(v.link, 0.25, 0.6), txt('60', 92, C.ok)) + h.pop(320, 170, part(v.link, 0.55, 1), txt('最小公倍數', 36, C.ok));
    },
    prac: [
      { q: '橘車每 20 分開一班，藍車每 25 分開一班，8:10 兩台同時開。下一次同時開是幾點幾分？', calc: { f: 'bus', a: 20, b: 25, h: 8, m: 10 }, fields: [{ suf: '點' }, { suf: '分' }], ans: [9, 50],
        why: '找 20 和 25 的公倍數：20 的倍數 20、40、60、80、100，100 也是 25 的倍數。8:10 過 100 分（1 小時 40 分）是 9:50。' },
      { q: '一路公車每 12 分開一班，另一路每 18 分開一班，7:00 同時開。下一次同時開是幾點幾分？', calc: { f: 'bus', a: 12, b: 18, h: 7, m: 0 }, fields: [{ suf: '點' }, { suf: '分' }], ans: [7, 36],
        why: '找 12 和 18 的公倍數：12 的倍數 12、24、36，36 也是 18 的倍數。7:00 過 36 分是 7:36。' },
      { q: '小火車每 40 分開一班，大火車每 60 分開一班，10:15 同時開。下一次同時開是幾點幾分？', calc: { f: 'bus', a: 40, b: 60, h: 10, m: 15 }, fields: [{ suf: '點' }, { suf: '分' }], ans: [12, 15],
        why: '找 40 和 60 的公倍數：40 的倍數 40、80、120，120 也是 60 的倍數。10:15 過 120 分（2 小時）是 12:15。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.C = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
