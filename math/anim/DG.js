/* anim/DG.js — 🎬 DG 弦心距（九上 2-1）：半徑 13、弦 24。圓心到弦的垂線把弦平分，直角三角形的底只有半條弦 12，弦心距 5；弦往外推到 12、往內推到 0，看弦長怎麼變。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。DG～DJ 同一套顏色：半徑＝綠、弦和切線＝藍、圓心到線（點）的距離＝橘、弧和圓心角＝橘、圓周角＝紫。 */
(function (G) {
  'use strict';
  const R = 13, CH = 24, DS = [0, 5, 12], half = d => Math.sqrt(R * R - d * d);   // 半徑、一開始的弦、三個弦心距
  const O = [200, 186], U = 13;                                                  // 圓心、1 公分畫幾點
  const S = {
    id: 'DG', title: '弦心距：垂直就會平分', icon: '🏹', H: 396, look: 2,
    key: { r: R, chord: CH, ds: DS, o: O, u: U },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '圓的半徑是 13，弦 AB 長 24。圓心到弦的垂直距離叫弦心距，它有多長？', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '沿著垂線把右半邊對摺過去。兩邊看起來剛好疊在一起。', v: { p: 2 }, ms: 2800, lin: ['p'] },
      { t: '看起來還不夠，要有理由：OA、OB 都是半徑，OM 共用，M 是直角。兩個三角形全等，所以 AM＝BM。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '直接拿 24 來算，13^{2}−24^{2} 是負的，算不下去。看圖，直角三角形的底只有半條弦！', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '半條弦是 24÷2＝12。13^{2}−12^{2}＝25，所以弦心距是 5。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '把弦往外推，弦心距變成 12。這次半條弦是 5，別忘了乘 2，整條弦是 10。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '再把弦推到圓心，弦心距是 0。整條弦就是直徑 26，是最長的弦。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '三條一起看：弦心距 0、5、12，弦長 26、24、10。半徑不變，離圓心越近，弦就越長。', v: { p: 8 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, X = 518, r = R * U;   // 第 N 步演到 t（0～1）；X＝右邊那欄字的中央
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => (/[{]/.test(s) ? h.math : h.text)(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c) => pop(X, y, at(t, a, a + 0.09), s, z, c);
      const box = (y, a, s, c) => h.pop(X, y, at(t, a, a + 0.09), h.rect(-114, -34, 228, 68, { fill: K.paper, c: K[c], w: 5, rx: 16 }) + h.text(0, 15, s, { size: 40, fill: K[c] }));
      const d = N === 6 ? h.lerp(DS[1], DS[2], E(t, 0, 0.34)) : N === 7 ? h.lerp(DS[2], DS[0], E(t, 0, 0.5)) : N === 8 ? DS[0] : DS[1];
      const w = half(d) * U, y = O[1] + d * U, M = [O[0], y], A = [O[0] - w, y], B = [O[0] + w, y];
      const chord = (dd, c) => h.line(O[0] - half(dd) * U, O[1] + dd * U, O[0] + half(dd) * U, O[1] + dd * U, { c: c || K.blue, w: 8 });
      let s = h.band(0, K.blueL) + h.circ(O[0], O[1], r, { fill: K.paper, c: K.ink, w: 4 });

      if (N === 8) {   // 三條弦留在同一個圓裡，右邊的數字跟弦一樣高
        const move = [0, h.lerp(DS[0], DS[1], E(t, 0.03, 0.22)), h.lerp(DS[1], DS[2], E(t, 0.36, 0.58))], done = [0, 0.23, 0.59], from = [-1, 0, 0.35];
        s += h.line(O[0], O[1], O[0], O[1] + (t > 0.35 ? move[2] : move[1]) * U, { c: K.pri, w: 8 });
        DS.forEach((q, i) => { const k = at(t, done[i], done[i] + 0.08), yy = O[1] + q * U, e = O[0] + half(q) * U; if (t < from[i]) return;
          s += h.seg(O, [O[0] + half(move[i]) * U, O[1] + move[i] * U], { c: K.ok, w: 6 }) + chord(move[i]) + h.line(e + 10, yy, 424, yy, { c: K.mute, w: 3, dash: '3 9', op: k }) + pop(456, yy, k, String(q), 44, K.pri) + pop(582, yy, k, String(2 * half(q)), 44, K.blue); });
        return s + h.circ(O[0], O[1], 7) + pop(200, 152, 1, 'O', 34) + pop(456, 124, at(t, -0.03, 0.06), '弦心距', 36, K.pri) + pop(582, 124, at(t, -0.03, 0.06), '弦長', 36, K.blue) + say(58, 0.78, '越近，弦越長', 36);
      }

      const tri = P => h.poly([O, M, P], { fill: K.priL });
      const fold = N === 2 ? E(t, 0.02, 0.6) : N === 3 ? 1 - E(t, 0, 0.2) : 0;   // 對摺：右半邊以垂線為軸翻到左邊
      if (N === 3 && t > 0.62) s += tri(A) + tri(B);
      if (N >= 4 && N <= 6) s += tri(B);
      if (fold > 0) {
        const k = Math.cos(fold * Math.PI), fx = x => O[0] + (x - O[0]) * k, arc = f => Array.from({ length: 25 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 24; return [f(O[0] + r * Math.cos(a)), O[1] + r * Math.sin(a)]; });
        s += h.seg(A, M, { c: K.blue, w: 8 }) + h.poly(arc(x => x + 3), { fill: K.blueL, c: K.blueL, w: 6 }) + h.poly(arc(x => x), { c: K.mute, w: 3, dash: '8 8' });
        s += h.poly(arc(fx), { fill: K.priL, c: K.ink, w: 4 }) + h.line(O[0], y, fx(B[0]), y, { c: K.blue, w: 8 }) + h.line(O[0], 6, O[0], 366, { c: K.ink, w: 3, dash: '10 8' });
      } else {
        const g = N === 1 ? E(t, 0.22, 0.46) : 1, red = N === 4 && t < 0.5;
        if (g > 0) s += h.line(A[0], y, h.lerp(A[0], B[0], g), y, { c: red ? K.no : K.blue, w: 8 });
        if (N === 4 && !red || N === 5 || N === 6) s += h.seg(M, B, { c: K.blue, w: 13 });
      }
      // 半徑：第 1 步先畫在上面；第 3 步兩條一起出來；第 4 步起是斜邊
      const up = [O[0] + r * Math.cos(-0.9), O[1] + r * Math.sin(-0.9)], two = E(t, 0.22, 0.34);
      if (N === 1) s += h.seg(O, h.mix(O, up, E(t, 0, 0.16)), { c: K.ok, w: 8 }) + pop(222, 100, at(t, 0.12, 0.2), '13', 38, K.ok);
      if (N === 3 && two > 0) s += h.seg(O, h.mix(O, A, two), { c: K.ok, w: 8 }) + h.seg(O, h.mix(O, B, two), { c: K.ok, w: 8 });
      if (N >= 4) s += h.seg(O, B, { c: K.ok, w: 8 });
      if (N === 7 && d < 0.5) s += h.seg(A, B, { c: K.blue, w: 8 });
      s += h.seg(O, h.mix(O, M, N === 1 ? E(t, 0.52, 0.68) : 1), { c: K.pri, w: N === 3 && t > 0.36 && t < 0.5 ? 14 : 8, op: d > 0.05 ? 1 : 0 });
      const rt = (P, op) => h.right(M, P, O, { s: N === 6 ? 12 : 24, w: 4, op });
      s += rt(B, N === 1 ? at(t, 0.68, 0.72) : N === 2 ? 0 : N === 3 ? at(t, 0.48, 0.52) : N === 7 ? at(d, 1.5, 3) : 1) + rt(A, N === 3 ? at(t, 0.48, 0.52) : 0) + h.circ(O[0], O[1], 7);
      if (N === 3) s += [A, B].map(P => h.tick(P, M, 2, { s: 13, op: at(t, 0.82, 0.88) })).join('');
      // 點的名字
      const nx = Math.max(24, h.lerp(24, 20, at(d, 5, 0))), low = N === 6 || N === 7 ? at(d, 9, 12) : 0, ny = h.lerp(h.lerp(y, y + 22, at(d, 0, 5)), y + 26, low), out = N === 7 && d < 5 ? 18 : nx;
      s += N === 7 && d < 1 ? pop(200, 152, 1, 'O', 34) : pop(174, 172, 1, 'O', 34);
      if (N === 1) s += pop(A[0] - 22, ny, at(t, 0.2, 0.28), 'A', 34) + pop(B[0] + 22, ny, at(t, 0.44, 0.52), 'B', 34);
      else if (N === 2 || fold > 0) s += pop(20, 274, 1, 'A', 34) + (N === 2 ? pop(20, 234, at(t, 0.62, 0.7), 'B', 34) : '');
      else s += pop(A[0] - out, ny, 1, 'A', 34) + pop(B[0] + out, ny, 1, 'B', 34);

      if (N === 1) s += pop(200, 288, at(t, 0.44, 0.52), '24', 40, K.blue) + pop(170, 222, at(t, 0.72, 0.8), '？', 38, K.pri) + say(150, 0.8, '弦心距', 50, K.pri) + say(218, 0.88, '有多長？', 42);
      if (N === 2) s += say(150, 0.66, '看起來', 40) + say(208, 0.74, '剛好疊在一起', 38);
      if (N === 3) s += pop(200, 288, at(t, 0.46, 0.54), 'M', 34) + say(50, 0.24, 'OA＝OB', 40, K.ok) + say(108, 0.36, 'OM 共用', 40, K.pri) + say(166, 0.5, 'M 是直角', 40) + say(236, 0.64, '全等', 50) + box(318, 0.82, 'AM＝BM', 'blue');
      if (N >= 4 && N <= 6) s += pop((O[0] + B[0]) / 2 + d * U / r * 32, (O[1] + y) / 2 - w / r * 28, 1, '13', 38, K.ok);   // 跟著斜邊走
      if (N === 4) s += (t < 0.5 ? pop(200, 288, at(t, 0, 0.08), '24', 40, K.no) : pop(278, 288, at(t, 0.52, 0.6), '半條', 38, K.blue)) + say(64, 0.02, '底用 24 ✗', 40, K.no) + say(136, 0.14, '13^{2}−24^{2}', 44) + say(192, 0.26, `＝${h.n(R * R - CH * CH)}`, 44) + say(280, 0.76, '底只有半條弦', 36, K.blue);
      if (N === 5) s += (t < 0.08 ? pop(200, 288, 1, '24', 40, K.blue) : pop(122, 288, at(t, 0.08, 0.16), '12', 40, K.blue) + pop(278, 288, at(t, 0.08, 0.16), '12', 40, K.blue)) + pop(172, 222, t < 0.7 ? 1 : at(t, 0.7, 0.78), t < 0.7 ? '？' : '5', 40, K.pri) + say(76, 0.01, `${CH}÷2＝${CH / 2}`, 42, K.blue) + say(146, 0.36, '13^{2}−12^{2}', 44) + say(200, 0.46, `＝${R * R - CH * CH / 4}`, 44) + box(296, 0.7, `弦心距 ${DS[1]}`, 'pri');
      if (N === 6) s += pop(168, 254, at(t, 0.36, 0.44), '12', 40, K.pri) + pop(231, 318, at(t, 0.6, 0.68), '5', 36, K.blue) + pop(170, 318, at(t, 0.76, 0.84), '5', 36, K.blue) + pop(200, 374, at(t, 0.8, 0.88), '10', 38, K.blue) + say(66, 0.42, '13^{2}−12^{2}', 44) + say(120, 0.5, `＝${R * R - DS[2] * DS[2]}`, 44) + say(200, 0.62, `半條弦 ${half(DS[2])}`, 40, K.blue) + box(290, 0.8, `5×2＝${half(DS[2]) * 2}`, 'blue');
      if (N === 7) s += pop(200, 224, at(t, 0.64, 0.72), '26', 42, K.blue) + say(80, 0.5, '弦心距 0', 42, K.pri) + box(274, 0.64, `直徑 ${2 * R}`, 'blue') + say(346, 0.82, '最長的弦', 42);
      return s;
    },
    prac: [
      { q: '圓的半徑是 17，弦心距是 8。這條弦有多長？', calc: { f: 'chord', r: 17, d: 8 }, opts: ['15', '9', '30'], ans: 2,
        why: '半條弦：17^{2}−8^{2}＝225，√{225}＝15，整條是 15×2＝30。15 只是半條弦，忘了乘 2；9 是直接用 17−8，要用畢氏定理才對。' },
      { q: '一條弦長 18，弦心距是 12。圓的半徑是多少？', calc: { f: 'radius', chord: 18, d: 12 }, opts: ['21', '15', '18'], ans: 1,
        why: '先切一半：18÷2＝9。半徑是斜邊：9^{2}＋12^{2}＝225，√{225}＝15。21 是直接把 9＋12 加起來；18 是把整條弦當成半徑。' },
      { q: '半徑 10 的圓裡有三條弦，弦心距是 2、5、9。哪一條弦最長？', calc: { f: 'longest', r: 10, ds: [2, 5, 9] }, opts: ['弦心距 2 的', '弦心距 5 的', '弦心距 9 的'], ans: 0,
        why: '半徑都是 10，離圓心越近，弦越長，所以是弦心距 2 的。選弦心距 9 的，是以為離越遠越長，其實它最靠邊、最短；選弦心距 5 的，是以為在中間的最長，它的弦長也排中間。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DG = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
