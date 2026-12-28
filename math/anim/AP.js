/* anim/AP.js — 🎬 AP 負數比大小（七上 1-1）：溫度從 0 降到 −3、再降到 −8，溫度計躺下來變成數線，越左邊越小；只看 8＞3 會寫反；|−8|＝8 是離 0 幾步；從 −8 到 3 走 11 步。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：白板溫度計躺下來就是數線（AP、AQ、AR 共用同一塊白板數線）；−8 藍、−3 橘，一格一格跳。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A = -8, B = -3, E = 3;                      // 主角：−8 和 −3；最後一步從 −8 走到 3
  const M = 9, SHOW = [-8, -5, -3, 0, 3, 5, 8];     // 數線畫 −9～9，寫出來的數字
  const UP = [190, 200, 18], LIE = [320, 190, 31];  // 直立、躺下時：0 的位置、1 格多長
  const S = {
    id: 'AP', title: '負數比大小：越左邊越小', icon: '🌡️', H: 400, look: 2,
    key: { a: A, b: B, e: E, up: UP, lie: LIE, walk: E - A },
    v0: { p: 0 },                                   // p＝演到第幾步；一步裡面的先後在 draw 裡用 t(從, 到) 排
    steps: [
      { t: '溫度計的紅柱從 0 度降到 −3 度，變冷了。', v: { p: 1 }, ms: 2200, lin: ['p'] },
      { t: '再降到 −8 度，更冷了。越往下，溫度越低。', v: { p: 2 }, ms: 2400, lin: ['p'] },
      { t: '讓溫度計躺下來，就變成一條數線。原本的下面變成左邊，所以越左邊越小。', v: { p: 3 }, ms: 3000, lin: ['p'] },
      { t: '從 −3 要再往左走，才會到 −8。−8 在 −3 的左邊，所以 −8＜−3。', v: { p: 4 }, ms: 3000, lin: ['p'] },
      { t: '錯法：看到 8＞3，就在前面加負號，寫成 −8＞−3。可是 −8 度比較冷，應該比較小！', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '8 和 3 是離 0 幾步，叫絕對值，寫成 |−8|＝8、|−3|＝3。步數比較多，不代表數比較大。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '負數離 0 越遠就越小。正數相反，離 0 越遠就越大。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '從 −8 走到 3：先走 8 步到 0，再走 3 步。一共 8＋3＝11 步，這就是兩點的距離。', v: { p: 8 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, on = (a, b) => h.clamp01((p - a) / (b - a)), t = (a, b) => { const x = on(a, b); return x * x * (3 - 2 * x); };
      const step = (n, g) => p <= n - 1 || p >= n + 0.025 ? '' : h.g(1 - on(n, n + 0.025), g);   // 只有第 n 步看得到的東西
      const say = (x, y, k, s, z, fill) => h.pop(x, y, k, h.text(0, 0, s, { size: z, fill }));
      const row = (cx, y, z, ps) => { let x = cx - ps.reduce((n, q) => n + h.mathW(q[0], z) + 8, -8) / 2; return ps.map(([q, c, k = 1]) => { const w = h.mathW(q, z), g = h.pop(x + w / 2, y, k, h.math(0, 0, q, { size: z, fill: c })); x += w + 8; return g; }).join(''); };   // 一行算式，每一塊自己的顏色、自己彈出來
      const f = t(2.06, 2.7), fi = f * Math.PI / 2, up3 = Math.sin(Math.PI * f), zm = 1 - 0.055 * up3, u = h.lerp(UP[2], LIE[2], f * f) * zm, o = [h.lerp(UP[0], LIE[0], f), h.lerp(UP[1], LIE[1], h.clamp01(f * 8)) - 7 * up3], le = (a, b) => h.lerp(a, b, f);
      const at = (x, d) => [o[0] + x * u * Math.sin(fi) + (d || 0) * Math.cos(fi), o[1] - x * u * Math.cos(fi) + (d || 0) * Math.sin(fi)];   // 值 x、離中線 d 的位置
      const T = p < 1 ? B * t(0.12, 0.75) : h.lerp(B, A, t(1.02, 1.75)), tube = 1 - on(2.66, 2.8), y = LIE[1], X = x => LIE[0] + x * LIE[2];
      // 溫度計和數線是同一塊白板，躺下來而已；轉的時候先往上移、縮小一點（zm），角才不會被切掉
      let s = h.band(-60, C.okL) + h.g(1, h.rect(-26, (-186 - 124 * f * f) * zm, le(110, 84), (380 + 240 * f * f) * zm, { fill: C.paper, c: C.ink, w: 4, rx: 14 }), `translate(${o[0].toFixed(1)} ${o[1].toFixed(1)}) rotate(${(90 * f).toFixed(2)})`);
      const thick = (a, b, c, w) => h.seg(a, b, { c, w });
      s += h.g(1 - tube, h.arrow(at(-M - 0.5), at(M + 0.8), { w: 5, s: 18 }));
      for (let i = -M; i <= M; i++) s += h.seg(at(i, le(20, i ? -10 : -16)), at(i, le(i ? 27 : 32, i ? 10 : 16)), { w: i ? 3 : 6 });
      s += h.g(tube, thick(at(-M + 0.6), at(M), C.ink, 32) + h.circ(...at(-M - 0.1), 19, { fill: C.no, c: C.ink, w: 4 }) + thick(at(-M + 1.6), at(M), C.paper, 25) + thick(at(-M - 0.1), at(T), C.no, 18));
      SHOW.forEach(i => { const q = at(i, le(56, 35)); s += h.text(q[0], q[1] + 11, h.n(i), { size: 32, fill: i === A && p > 1.7 ? C.blue : i === B && p > 0.7 ? C.pri : C.ink }); });
      // 一格一格跳：從 a 跳到 w
      const hops = (a, w, c) => { const d = Math.sign(w - a), n = Math.abs(w - a), r = q => Math.round(q * 10) / 10; let g = ''; for (let i = 0; i < n - 1e-6; i++) { const k = Math.min(1, n - i), x0 = X(a + d * i), x1 = X(a + d * (i + k)); g += h.path(`M${r(x0)} ${y - 14}Q${r((x0 + x1) / 2)} ${r(y - 14 - 56 * k)} ${r(x1)} ${y - 14}`, { c: c(a + d * (i + 0.5)), w: 5 }); } return g; };
      const dot = (x, c, k, up) => { const q = at(x); return k > 0 ? h.circ(q[0], q[1] - (up || 0), 13 * h.back(k), { fill: c, c: C.ink, w: 3 }) : ''; }, jump = w => { const e = Math.abs(w) % 1; return 112 * e * (1 - e); };
      const bar = (a, b, y0, c, ht = 18) => Math.abs(b - a) < 0.05 ? '' : h.path(`M${X(a).toFixed(1)} ${y0}V${y0 + ht}H${X(b).toFixed(1)}V${y0}Z`, { fill: c, c: C.ink, w: 3 });

      // ①② 直立：紅柱往下降，右邊報幾度
      const snow = (x, y0, z, k) => h.pop(x, y0, k, [0, 60, 120].map(a => { const q = [z * Math.cos(a * Math.PI / 180), z * Math.sin(a * Math.PI / 180)]; return h.line(-q[0], -q[1], q[0], q[1], { c: C.blue, w: 6 }); }).join(''));
      const up = 1 - on(2, 2.025), sit = p >= 0.75 && p <= 1.08 ? C.pri : p >= 1.75 ? C.blue : C.ink;
      if (up > 0) s += h.g(up, (Math.abs(T - (p < 1 ? 0 : B)) > 0.6 ? h.arrow([316, at(p < 1 ? 0 : B)[1]], [316, at(T)[1]], { c: C.blue, w: 8, s: 22 }) : '') + h.text(464, 214, h.n(Math.round(T)) + ' 度', { size: 84, fill: sit })
        + h.g(1 - on(1, 1.06), say(464, 292, on(0.78, 0.92), '變冷了', 46, C.pri)) + say(464, 292, on(1.78, 1.92), '更冷了', 46, C.blue) + snow(464, 92, 28, on(0.84, 0.97)) + snow(374, 72, 20, on(1.8, 1.9)) + snow(554, 72, 20, on(1.88, 1.98)));
      // 冷、暖跟著板子一起躺下
      const cw = (x, q, c) => { const m = at(x, -72); return h.text(m[0], m[1] + 14, q, { size: 38, fill: c }); };
      s += h.g(1 - on(3, 3.025), cw(7, '越暖', C.pri) + cw(-7, '越冷', C.blue));
      s += dot(B, C.pri, on(0.74, 0.86) * (1 - on(7, 7.08))) + dot(A, C.blue, on(1.74, 1.86) * (p > 7 ? 0 : 1));
      // ③ 左右
      const l3 = t(2.72, 2.84), r3 = t(2.84, 2.96);
      s += step(3, h.arrow([296, 284], [296 - 250 * l3, 284], { c: C.blue, w: 10, s: 26 }) + h.arrow([344, 284], [344 + 250 * r3, 284], { c: C.pri, w: 10, s: 26 }) + say(166, 350, on(2.76, 2.88), '越左邊越小', 44, C.blue) + say(474, 350, on(2.88, 3), '越右邊越大', 44, C.pri));
      if (p <= 2.99) return s;
      // ④ −3 往左跳 5 步到 −8
      const w4 = h.lerp(B, A, on(3.1, 3.62));
      s += step(4, hops(B, w4, () => C.blue) + (w4 < B && w4 > A ? dot(w4, C.blue, 1, jump(w4)) : '') + h.text(X((A + B) / 2), 112, '往左 ' + Math.floor(B - w4 + 1e-6) + ' 步', { size: 42, fill: C.blue, op: on(3.025, 3.04) }) + row(320, 344, 72, [['−8', C.blue, on(3.72, 3.82)], ['＜', C.ink, on(3.86, 3.98)], ['−3', C.pri, on(3.72, 3.82)]]));
      // ⑤ 錯法：8＞3 前面各貼一個負號
      const my = 336 - 32 * (1 - t(4.34, 4.5)), m5 = on(4.34, 4.38), big = (x, q, c, k) => say(x, 336, k, q, 72, c);
      s += step(5, big(191, '8', C.blue, on(4.05, 4.13)) + big(271, '＞', C.ink, on(4.1, 4.18)) + big(395, '3', C.pri, on(4.05, 4.13)) + h.text(136, my, '−', { size: 72, fill: C.no, op: m5 }) + h.text(340, my, '−', { size: 72, fill: C.no, op: m5 }) + big(495, '✗', C.no, on(4.6, 4.7))
        + say(250, 66, on(4.76, 4.88), '−8 在 −3 的左邊，比較小', 38, C.blue) + h.arrow([X(A), 86], [X(A), 86 + 72 * t(4.86, 4.98)], { c: C.blue, w: 8, s: 20 }));
      // ⑥ 絕對值＝離 0 幾步：從 0 往左量
      s += step(6, bar(0, A * t(5.06, 5.3), 66, C.blue, 14) + say(X(A / 2), 44, on(5.3, 5.4), '|−8|＝8', 40, C.blue) + bar(0, B * t(5.42, 5.56), 143, C.pri, 14) + say(X(B / 2), 124, on(5.56, 5.66), '|−3|＝3', 40, C.pri)
        + say(320, 312, on(5.1, 5.2), '絕對值＝離 0 幾步', 44) + say(320, 372, on(5.78, 5.92), '−8 走比較多步，卻比較小', 40, C.blue));
      // ⑦ 負的越遠越小、正的越遠越大
      s += dot(E, C.pri, on(6.48, 6.56)) + dot(-A, C.blue, on(6.7, 6.78) * (p > 7 ? 0 : 1));
      s += step(7, h.arrow([X(-0.5), 130], [X(-0.5 - 8.2 * t(6.02, 6.26)), 130], { c: C.pur, w: 10, s: 26 }) + h.arrow([X(0.5), 130], [X(0.5 + 8.2 * t(6.5, 6.8)), 130], { c: C.pur, w: 10, s: 26 }) + say(X(-4.6), 92, on(6.12, 6.22), '越遠越小', 44, C.pur) + say(X(4.6), 92, on(6.7, 6.82), '越遠越大', 44, C.pur)
        + row(X(-4.8), 334, 60, [['−8', C.blue, on(6.34, 6.44)], ['＜', C.ink, on(6.38, 6.48)], ['−3', C.pri, on(6.34, 6.44)]]) + row(X(4.8), 334, 60, [['3', C.pri, on(6.82, 6.92)], ['＜', C.ink, on(6.86, 6.96)], ['8', C.blue, on(6.82, 6.92)]]));
      // ⑧ 從 −8 一步一步跳到 3
      if (p > 7) {
        const w = p < 7.56 ? A * (1 - on(7.08, 7.5)) : E * on(7.58, 7.76);
        s += hops(A, w, i => i < 0 ? C.blue : C.pri) + bar(A, Math.min(0, w), 100, C.blue) + (w > 0 ? bar(0, w, 100, C.pri) : '') + h.text(X(A / 2), 86, Math.floor(Math.min(0, w) - A + 1e-6) + ' 步', { size: 46, fill: C.blue, op: on(7.025, 7.04) }) + (w > 0 ? h.text(X(E / 2), 86, Math.floor(w + 1e-6) + ' 步', { size: 46, fill: C.pri }) : '') + (w < E ? dot(w, C.pur, 1, jump(w)) : '') + dot(A, C.blue, on(7.12, 7.2))
          + row(320, 344, 68, [['8', C.blue, on(7.5, 7.57)], ['＋3', C.pri, on(7.76, 7.83)], ['＝11 步', C.ink, on(7.87, 7.98)]]);
      }
      return s;
    },
    prac: [
      { q: '數線上，A 在 −6、B 在 5。A 和 B 相距多少？', calc: { f: 'dist', a: -6, b: 5 }, opts: ['1', '11', '−1'], ans: 1,
        why: '從 −6 走 6 步到 0，再走 5 步到 5，一共 6＋5＝11。1 是 6−5，忘了兩點在 0 的兩邊；−1 是 −6＋5，而且距離不會是負的。' },
      { q: '把 −7、4、−2 由小排到大，哪一個對？', calc: { f: 'sort', n: [-7, 4, -2] }, opts: ['−2＜−7＜4', '−2＜4＜−7', '−7＜−2＜4'], ans: 2,
        why: '數線上由左到右是 −7、−2、4，所以 −7＜−2＜4。−2＜−7＜4 是只看 7＞2，負數要反過來；−2＜4＜−7 是完全沒看負號，只比 2、4、7。' },
      { q: '甲地 −12 度，乙地 −5 度。哪裡比較冷？冷多少度？', calc: { f: 'cold', a: -12, b: -5 }, opts: ['甲地，冷 7 度', '乙地，冷 7 度', '甲地，冷 17 度'], ans: 0,
        why: '−12 在 −5 的左邊，所以甲地比較冷。兩個都在 0 的左邊，相差 12−5＝7 度。選乙地是只看 12＞5；17 是 12＋5，在 0 的兩邊才用加的。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AP = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
