/* anim/AP.js — 🎬 AP 負數比大小（七上 1-1）：溫度從 0 降到 −3、再降到 −8，溫度計躺下來變成數線，越左邊越小；只看 8＞3 會寫反；|−8|＝8 是離 0 幾步；從 −8 到 3 走 11 步。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = -8, B = -3, E = 3;                      // 主角：−8 和 −3；最後一步從 −8 走到 3
  const M = 9, SHOW = [-8, -5, -3, 0, 3, 5, 8];     // 數線畫 −9～9，寫出來的數字
  const UP = [190, 200, 18], LIE = [320, 190, 31];  // 直立、躺下時：0 的位置、1 格多長
  const S = {
    id: 'AP', title: '負數比大小：越左邊越小', icon: '🌡️', H: 400,
    key: { a: A, b: B, e: E, up: UP, lie: LIE, walk: E - A },
    v0: { p: 0 },                                   // p＝演到第幾步；一步裡面的先後在 draw 裡用 t(從, 到) 排
    steps: [
      { t: '溫度計的紅柱從 0 度降到 −3 度，變冷了。', v: { p: 1 }, ms: 1800, lin: ['p'] },
      { t: '再降到 −8 度，更冷了。越往下，溫度越低。', v: { p: 2 }, ms: 2000, lin: ['p'] },
      { t: '讓溫度計躺下來，就變成一條數線。原本的下面變成左邊，所以越左邊越小。', v: { p: 3 }, ms: 2400, lin: ['p'] },
      { t: '從 −3 要再往左走，才會到 −8。−8 在 −3 的左邊，所以 −8＜−3。', v: { p: 4 }, ms: 1800, lin: ['p'] },
      { t: '錯法：看到 8＞3，就在前面加負號，寫成 −8＞−3。可是 −8 度比較冷，應該比較小！', v: { p: 5 }, ms: 2400, lin: ['p'] },
      { t: '8 和 3 是離 0 幾步，叫絕對值，寫成 |−8|＝8、|−3|＝3。步數比較多，不代表數比較大。', v: { p: 6 }, ms: 2200, lin: ['p'] },
      { t: '負數離 0 越遠就越小。正數相反，離 0 越遠就越大。', v: { p: 7 }, ms: 2000, lin: ['p'] },
      { t: '從 −8 走到 3：先走 8 步到 0，再走 3 步。一共 8＋3＝11 步，這就是兩點的距離。', v: { p: 8 }, ms: 3400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, p = v.p, t = (a, b) => { const x = h.clamp01((p - a) / (b - a)); return x * x * (3 - 2 * x); };
      const on = (n, a) => t(n - 1 + (a || 0.15), n - 1 + (a || 0.15) + 0.15) * (1 - t(n, n + 0.12));   // 第 n 步的東西：晚一點出現，下一步一開始就收掉
      const card = (k, s) => h.rect(70, 290, 500, 88, { fill: C[k + 'L'], c: C[k], rx: 14 }) + s;
      const f = t(2.15, 2.75), fi = f * Math.PI / 2, u = h.lerp(UP[2], LIE[2], f), o = h.mix(UP, LIE, f);
      const at = (x, d) => [o[0] + x * u * Math.sin(fi) + (d || 0) * Math.cos(fi), o[1] - x * u * Math.cos(fi) + (d || 0) * Math.sin(fi)];   // 值 x、離中線 d 的位置
      const T = p < 1 ? B * t(0.15, 0.9) : h.lerp(B, A, t(1.1, 1.9)), tube = 1 - t(2.75, 2.95), y = LIE[1];
      let s = '';
      // 溫度計 → 數線
      const thick = (a, b, c, w) => h.seg(a, b, { c, w });
      s += h.g(tube, thick(at(-M - 0.6), at(M), C.mute, 30) + thick(at(-M - 0.6), at(M), C.paper, 24) + h.circ(...at(-M - 0.6), 18, { fill: C.no }) + thick(at(-M - 0.6), at(T), C.no, 12));
      s += h.g(t(2.75, 2.95), h.arrow(at(-M - 0.4), at(M + 0.6), { w: 3 }));
      for (let i = -M; i <= M; i++) s += h.seg(at(i, h.lerp(17, i ? -8 : -12, f)), at(i, h.lerp(i ? 25 : 30, i ? 8 : 12, f)), { w: i ? 2 : 4 });
      SHOW.forEach(i => { const q = at(i, h.lerp(48, 32, f)); s += h.text(q[0], q[1] + 8, h.n(i), { size: 24, fill: i === A ? C.blue : i === B ? C.pri : C.ink }); });
      const dot = (x, c, op) => h.circ(...at(x), 10, { fill: c, c: C.paper, w: 3, op });
      const far = t(6.1, 6.3);
      s += dot(E, C.pri, far) + dot(-A, C.blue, far * (1 - t(7, 7.12)));
      s += dot(B, C.pri, t(0.88, 0.95) * (1 - t(7, 7.12))) + dot(A, C.blue, t(1.88, 1.95));
      // ①② 直立：現在幾度
      s += h.g(1 - t(2, 2.12), h.text(98, at(T)[1] + 11, h.n(Math.round(T)) + ' 度', { size: 32, fill: C.no }) + h.arrow([148, at(T)[1]], [172, at(T)[1]], { c: C.no, w: 4 })
        + h.text(470, 64, '越上面越暖', { size: 28, fill: C.pri }) + h.arrow([470, 84], [470, 304], { c: C.mute, w: 5, s: 18 }) + h.text(470, 344, '越下面越冷', { size: 28, fill: C.blue })
        + h.g(t(0.85, 1) * (1 - t(1, 1.12)), h.rect(370, 160, 200, 56, { fill: C.priL, rx: 12 }) + h.text(470, 199, '−3 度，冷', { size: 30 })) + h.g(t(1.85, 2), h.rect(370, 160, 200, 56, { fill: C.blueL, rx: 12 }) + h.text(470, 199, '−8 度，更冷', { size: 30 })));
      // ③ 左右
      const k3 = t(2.8, 3);
      s += h.g(on(3, 0.8), h.arrow([300, 300], [300 - 230 * k3, 300], { c: C.blue, w: 6, s: 18 }) + h.arrow([340, 300], [340 + 230 * k3, 300], { c: C.pri, w: 6, s: 18 }) + h.text(180, 346, '越左邊越小', { size: 30, fill: C.blue }) + h.text(460, 346, '越右邊越大', { size: 30, fill: C.pri }));
      if (p <= 2.95) return s;
      const L = h.axis(LIE[0] - M * LIE[2], LIE[0] + M * LIE[2], y, -M, M);
      // ④ −3 往左 5 步到 −8
      s += h.g(on(4), L.hop(B, h.lerp(B, A, t(3.2, 3.7)), '', { ht: 48 }) + h.text(L.x((A + B) / 2), 116, '往左 5 步', { size: 28, fill: C.blue, op: t(3.6, 3.75) }) + h.g(t(3.7, 3.85), card('ok', h.math(320, 350, '−8＜−3', { size: 48 }))));
      // ⑤ 錯法：8＞3 前面各貼一個負號
      const d5 = t(4.4, 4.7), op5 = h.clamp01(d5 * 2), my = 350 - 60 * (1 - d5), X = [[426, 308], [478, 360]];
      s += h.g(on(5), card('no', [['8', 206], ['＞', 260], ['3', 344]].map(([c, x]) => h.text(x, 350, c, { size: 48 })).join('') + h.text(174, my, '−', { size: 48, fill: C.no, op: op5 }) + h.text(312, my, '−', { size: 48, fill: C.no, op: op5 }))
        + h.g(t(4.75, 4.9), h.seg(X[0], X[1], { c: C.no, w: 10 }) + h.line(X[1][0], X[0][1], X[0][0], X[1][1], { c: C.no, w: 10 }) + h.text(320, 70, '−8 在 −3 的左邊，比較小', { size: 30, fill: C.blue }) + h.arrow([L.x(A), 84], [L.x(A), 168], { c: C.blue, w: 5, s: 16 })));
      // ⑥ 絕對值＝離 0 幾步：從 0 往左量
      const len = (x, a, b, yy, c, w) => { const k = t(a, b); return k < 0.02 ? '' : h.span(L.x(x * k), L.x(0), yy, '', { c }) + h.text(L.x(x / 2), yy - 16, k > 0.99 ? w : '', { size: 24, fill: c }) + h.line(L.x(0), yy, L.x(0), y - 14, { c: C.mute, w: 2, dash: '5 5' }); };
      s += h.g(on(6), len(B, 5.25, 5.5, 150, C.pri, '|−3|＝3') + len(A, 5.55, 5.9, 88, C.blue, '|−8|＝8') + h.g(t(5.8, 5.95), card('blue', h.text(320, 346, '絕對值＝離 0 幾步', { size: 36 }))));
      // ⑦ 負的越遠越小、正的越遠越大
      const k7 = t(6.3, 6.75);
      s += h.g(on(7), h.arrow([L.x(-0.4), 140], [L.x(-0.4 - 8.2 * k7), 140], { c: C.blue, w: 6, s: 18 }) + h.arrow([L.x(0.4), 140], [L.x(0.4 + 8.2 * k7), 140], { c: C.pri, w: 6, s: 18 }) + h.g(t(6.7, 6.85), h.text(L.x(-4.5), 112, '越遠越小', { size: 30, fill: C.blue }) + h.text(L.x(4.5), 112, '越遠越大', { size: 30, fill: C.pri })
        + h.rect(40, 290, 270, 88, { fill: C.blueL, c: C.blue, rx: 14 }) + h.math(175, 349, '−8＜−3', { size: 44 }) + h.rect(330, 290, 270, 88, { fill: C.priL, c: C.pri, rx: 14 }) + h.math(465, 349, '3＜8', { size: 44 })));
      // ⑧ 一步一步走過去
      const w = A + (E - A) * h.clamp01((p - 7.2) / 0.6), r = n => Math.round(n * 10) / 10; let g = '';
      for (let i = A; i < E; i++) { const k = h.clamp01(w - i); if (k > 0) g += h.path(`M${L.x(i)} ${y - 12}Q${r(L.x(i + 0.5 * k))} ${r(y - 12 - 44 * k)} ${r(L.x(i + k))} ${y - 12}`, { c: i < 0 ? C.blue : C.pri, w: 4 }); }
      s += h.g(on(8), g + h.span(L.x(A), L.x(0), 126, '8 步', { c: C.blue, size: 30, op: t(7.63, 7.7) }) + h.span(L.x(0), L.x(E), 126, '3 步', { c: C.pri, size: 30, op: t(7.8, 7.87) }) + h.g(t(7.85, 7.97), card('ok', h.math(320, 350, '8＋3＝11（步）', { size: 44 }))));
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
