/* anim/DG.js — 🎬 DG 弦心距（九上 2-1）：半徑 13、弦 24。圓心到弦的垂線把弦平分，直角三角形的底只有半條弦 12，弦心距 5；弦往外推到 12、往內推到 0，看弦長怎麼變。
   顏色跟 DE、DF、DH 同一套：直角記號＝黑色，斜邊（這裡是半徑）＝橘色，兩股＝藍（半條弦）、綠（弦心距）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const R = 13, CH = 24, DS = [0, 5, 12], half = d => Math.sqrt(R * R - d * d);   // 半徑、一開始的弦、三個弦心距
  const O = [200, 186], U = 13;                                                  // 圓心、1 公分畫幾點
  const S = {
    id: 'DG', title: '弦心距：垂直就會平分', icon: '🏹', H: 412,
    key: { r: R, chord: CH, ds: DS, o: O, u: U },
    // d＝弦心距；f 對摺（1＝疊好）、c 全等、x 錯法、y 算 5、o1 推出去、o0 推到圓心、a 三條一起看
    v0: { in: 0, d: DS[1], f: 0, c: 0, x: 0, y: 0, o1: 0, o0: 0, a: 0 },
    steps: [
      { t: '圓的半徑是 13，弦 AB 長 24。圓心到弦的垂直距離叫弦心距，它有多長？', v: { in: 1 }, ms: 1600 },
      { t: '沿著垂線把右半邊對摺過去。兩邊看起來剛好疊在一起。', v: { f: 1 }, ms: 2600 },
      { t: '看起來還不夠，要有理由：OA、OB 都是半徑，OM 共用，M 是直角。兩個三角形全等，所以 AM＝BM。', v: { f: 0, c: 1 }, ms: 2200 },
      { t: '直接拿 24 來算，13^{2}−24^{2} 是負的，算不下去。看圖，直角三角形的底只有半條弦！', v: { c: 0, x: 1 }, ms: 1500 },
      { t: '半條弦是 24÷2＝12。13^{2}−12^{2}＝25，所以弦心距是 5。', v: { x: 0, y: 1 }, ms: 1500 },
      { t: '把弦往外推，弦心距變成 12。這次半條弦是 5，別忘了乘 2，整條弦是 10。', v: { y: 0, o1: 1, d: DS[2] }, ms: 2600 },
      { t: '再把弦推到圓心，弦心距是 0。整條弦就是直徑 26，是最長的弦。', v: { o1: 0, o0: 1, d: DS[0] }, ms: 2800 },
      { t: '三條一起看：弦心距 0、5、12，弦長 26、24、10。半徑不變，離圓心越近，弦就越長。', v: { o0: 0, a: 1 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), X = 512, r = R * U;
      const T = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      const box = (y, s, k, size, op) => h.g(op == null ? 1 : op, h.rect(X - 114, y, 228, 58, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + 29 + (size || 28) * 0.36, s, size || 28));
      const w = half(v.d) * U, y = O[1] + v.d * U, M = [O[0], y], A = [O[0] - w, y], B = [O[0] + w, y], one = off(v.a);
      let s = h.circ(O[0], O[1], r, { fill: C.paper, c: C.ink, w: 3 });

      if (one > 0.01) {
        const t = h.lerp(0, 1, c1(v.in * 1.4)), tri = Math.max(v.c, v.x, v.y, v.o1), big = v.d > 0.6 ? 1 : 0; let g = '';
        // 全等的兩塊、算式用的那一塊
        g += h.poly([O, M, A], { fill: C.purL, op: late(v.c) }) + h.poly([O, M, B], { fill: C.purL, op: Math.max(late(v.c), late(v.x), late(v.y), late(v.o1)) * big });
        // 對摺：右半邊以垂線為軸翻到左邊
        if (v.f > 0.01) {
          const k = Math.cos(v.f * Math.PI), fx = x => O[0] + (x - O[0]) * k, arc = []; for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + Math.PI * i / 24; arc.push([fx(O[0] + r * Math.cos(a)), O[1] + r * Math.sin(a)]); }
          g += h.poly(arc, { fill: C.priL, c: C.pri, w: 3, op: 0.85 }) + h.line(fx(O[0]), y, fx(B[0]), y, { c: C.pri, w: 5 });
          g += h.line(O[0], O[1] - r, O[0], O[1] + r, { c: C.mute, w: 3, dash: '8 7' });
        }
        g += h.line(M[0] - w * t, y, M[0] + w * t * (v.f > 0.01 ? 0 : 1), y, { c: C.blue, w: 5 }) + h.line(M[0], y, B[0], y, { c: C.mute, w: 3, dash: '8 7', op: v.f });
        const red = late(v.x); g += h.line(A[0], y, B[0], y, { c: C.no, w: 7, op: red });
        g += h.seg(O, M, { c: C.ok, w: 5 }) + h.right(M, B, O, { op: c1(v.d - 0.6) * c1(1 - v.f * 4) }) + h.right(M, A, O, { op: late(v.c) });
        g += h.seg(O, A, { c: C.pri, w: 5, op: late(v.c) }) + h.seg(O, B, { c: C.pri, w: 5, op: c1(tri * 2 - 1) });
        g += h.tick(A, M, 2, { op: late(v.c) }) + h.tick(M, B, 2, { op: late(v.c) });
        // 名字和長度：一次只亮這一步要看的
        const nm = Math.max(c1(v.in * 2 - 1) * off(v.f), late(v.c)) * off(v.x) * off(v.y) * off(v.o1) * off(v.o0);
        const first = c1(v.in * 2 - 1) * off(v.f) * off(v.c) * off(v.x) * off(v.y) * off(v.o1) * off(v.o0);
        g += h.circ(O[0], O[1], 5) + T(O[0] - 20, O[1] - 8, 'O', 24, { op: off(v.o0) }) + h.g(nm, T(A[0] - 20, y + 12, 'A', 24) + T(B[0] + 20, y + 12, 'B', 24) + T(M[0] + 20 * late(v.c), y + 30, 'M', 24, { op: late(v.c) }));
        g += h.g(first, T(O[0], y + 34, '24', 28, { fill: C.blue }) + T(O[0] + 14, y - 22, '？', 28, { fill: C.ok, anchor: 'start' }));
        g += T(O[0], y + 36, '整條 24', 26, { fill: C.no, op: red });
        const lab = (op, sR, sH, sD) => { const m = h.mix(O, B, 0.5), n = [v.d * U / r, -w / r]; return h.g(op, T(m[0] + n[0] * 22, m[1] + n[1] * 22 + 9, sR, 26, { fill: C.pri }) + T(M[0] + Math.min(48, w * 0.46), y - 10, sH, 26, { fill: C.blue }) + T(M[0] - 14, (O[1] + y) / 2 + 9, sD, 26, { fill: C.ok, anchor: 'end' })); };
        g += lab(late(v.x), '13', '', '？') + lab(late(v.y), '13', '12', '5') + lab(late(v.o1), '13', '5', '12');
        g += h.span(A[0], B[0], y + 28, '10', { down: 1, size: 26, c: C.blue, op: late(v.o1) });
        g += T(O[0], y + 40, '直徑 26', 28, { fill: C.blue, op: late(v.o0) });
        s += h.g(one, g);
        // 右邊的說明
        s += h.g(first, T(X, 130, '半徑 13', 28, { fill: C.pri }) + T(X, 180, '弦 24', 28, { fill: C.blue }) + T(X, 230, '弦心距？', 28, { fill: C.ok }));
        s += h.g(late(v.f) * off(v.c), T(X, 160, '左邊、右邊', 28) + T(X, 206, '疊起來一樣？', 28));
        s += h.g(late(v.c), T(X, 84, 'OA＝OB（半徑）', 26, { fill: C.pri }) + T(X, 130, 'OM 共用', 26, { fill: C.ok }) + T(X, 176, 'M 是直角', 26) + T(X, 226, '→ 全等', 28) + box(250, 'AM＝BM', 'blue', 30));
        s += h.g(late(v.x), box(76, '✗ 13^{2}−24^{2}', 'no', 30) + T(X, 176, `＝${h.n(R * R - CH * CH)}`, 28, { fill: C.no }) + T(X, 240, '底是半條弦', 28) + T(X, 280, '不是整條', 28));
        s += h.g(late(v.y), T(X, 92, `半條 ${CH}÷2＝${CH / 2}`, 28, { fill: C.blue }) + T(X, 152, `13^{2}−12^{2}＝${R * R - CH * CH / 4}`, 28) + box(184, `弦心距＝${DS[1]}`, 'ok', 30));
        s += h.g(late(v.o1), T(X, 92, `13^{2}−12^{2}＝${R * R - DS[2] * DS[2]}`, 28) + T(X, 148, `半條＝${half(DS[2])}`, 28, { fill: C.blue }) + box(180, `整條 5×2＝${half(DS[2]) * 2}`, 'blue', 28));
        s += h.g(late(v.o0), T(X, 110, '弦心距 0', 28, { fill: C.ok }) + box(140, `弦＝13×2＝${2 * R}`, 'blue', 28) + T(X, 246, '最長的弦', 28));
      }

      // 三條一起看
      const a = late(v.a);
      if (a > 0.01) {
        let g = h.line(O[0], O[1], O[0], O[1] + DS[2] * U, { c: C.ok, w: 4 }) + h.circ(O[0], O[1], 5);
        DS.forEach((d, i) => { const q = c1(a * 3.4 - i), yy = O[1] + d * U, ww = half(d) * U * q; g += h.line(O[0] - ww, yy, O[0] + ww, yy, { c: C.blue, w: 6, op: q }) + (d ? h.right([O[0], yy], [O[0] + 50, yy], O, { op: q }) : '') + T(O[0] - (d > 9 ? 30 : 60), yy - 10, String(2 * half(d)), 28, { fill: C.blue, op: q }) + T(X - 62, 150 + i * 56, String(d), 30, { fill: C.ok, op: q }) + h.arrow([X - 26, 140 + i * 56], [X + 18, 140 + i * 56], { w: 3, op: q }) + T(X + 62, 150 + i * 56, String(2 * half(d)), 30, { fill: C.blue, op: q }); });
        s += h.g(a, g + T(X - 62, 92, '弦心距', 26, { fill: C.ok }) + T(X + 62, 92, '弦長', 26, { fill: C.blue }) + T(X, 336, '越近，弦越長', 28));
      }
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
