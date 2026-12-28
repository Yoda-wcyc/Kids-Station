/* anim/DJ.js — 🎬 DJ 同一段弧的圓周角（九上 2-2）：弧 100 度，P 滑到哪都是 50；滑過 B 變成看 260 度的弧，是 130；對角 50＋130＝180；AB 變直徑就是 90。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。DG～DJ 同一套顏色：半徑＝綠、弦和切線＝藍、圓心到線（點）的距離＝橘、弧和圓心角＝橘、圓周角＝紫。 */
(function (G) {
  'use strict';
  const O = [192, 202], R = 145, SWING = 65;   // 圓上的點用角度記：0＝右、90＝下
  const S = {
    id: 'DJ', title: '同一段弧，圓周角都相等', icon: '👀', H: 398, look: 2,
    key: { O, R, arc: 100 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '弧 AB 是 100 度，P 在圓上。圓周角是弧的度數的一半，所以是 50 度。', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: 'P 沿著圓周滑來滑去，角的樣子一直變，可是量到的都是 50 度。', v: { p: 2 }, ms: 5000, lin: ['p'] },
      { t: '量到還不夠，要有理由：P 在這邊不管滑到哪，看的都是同一段弧 AB，都是 100 度的一半。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: 'P 滑過 B，跑到另一邊，還是 50 度嗎？錯了，現在看的是另一段弧。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '另一段弧是 360−100＝260 度。圓周角是它的一半，所以是 130 度。', v: { p: 5 }, ms: 3000, lin: ['p'] },
      { t: '兩邊各留一個點，就是圓內接四邊形。兩段弧合起來 360 度，一半是 180，所以對角加起來 180，不一定一樣大。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '把 A、B 拉開，讓 ~{AB} 變成直徑。這時候 P 看的弧是半個圓，180 度。', v: { p: 7 }, ms: 4000, lin: ['p'] },
      { t: '180 的一半是 90，所以半圓的圓周角是直角。P 滑到哪裡都是 90 度。', v: { p: 8 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, X = 516, Dg = Math.PI / 180;   // 第 N 步演到 t（0～1）；X＝右邊那欄字的中央
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => (/[{]/.test(s) ? h.math : h.text)(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c) => pop(X, y, at(t, a, a + 0.09), s, z, c);
      const pt = (a, r = R) => [O[0] + r * Math.cos(a * Dg), O[1] + r * Math.sin(a * Dg)];
      // 弧：黑邊＋粗線，從 a 度順時針到 b 度；light＝Q 看的那段，用淺橘
      const arc = (a, b, light) => { if (b - a < 1) return ''; const p = pt(a), q = pt(b), d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${R} ${R} 0 ${b - a > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; return h.path(d, { c: K.ink, w: 19 }) + h.path(d, { c: light ? K.priL : K.pri, w: 12 }); };
      // P 在哪裡（度）、A 和 B 在哪裡
      const open = N === 7 ? E(t, 0, 0.3) : N === 8 ? 1 : 0, a0 = 140 + 40 * open, b0 = 40 - 40 * open, sw = N === 2 || N === 8 ? E(t, 0.04, 0.86) : 0;
      const Pa = (N === 4 ? h.lerp(270, 450, E(t, 0, 0.55)) : N === 5 || N === 6 ? 450 : N === 7 ? h.lerp(450, 630, E(t, 0.32, 0.74)) : 270) + SWING * Math.sin(2 * Math.PI * sw);
      const P = pt(Pa), A = pt(a0), B = pt(b0), Q = pt(270), size = a0 - b0, rel = (((Pa - b0) % 360) + 360) % 360, far = rel > size;   // far＝P 在上面，看的是下面的弧
      const near = a => { const d = ((a % 360) + 360) % 360; return Math.min(d, 360 - d); }, clear = at(Math.min(near(Pa - a0), near(Pa - b0)), 12, 24);   // 太靠近 A、B 時先不寫字
      // 用座標量角：p→A、p→B 的夾角，和中間的方向
      const meas = p => { const a = Math.atan2(A[1] - p[1], A[0] - p[0]), b = Math.atan2(B[1] - p[1], B[0] - p[0]), d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return { deg: Math.round(Math.abs(d) / Dg), mid: a + d / 2 }; };
      const fan = (p, full, r) => { const m = meas(p); return h.wedge(p[0], p[1], r, m.mid / Dg - m.deg / 2, m.deg, { fill: full ? K.pur : K.purL, c: K.pur, w: 4 }); };
      const lab = (p, r, k, s) => { const m = meas(p); return pop(p[0] + r * Math.cos(m.mid), p[1] + r * Math.sin(m.mid), k, s || m.deg + '°', 34, s ? K.no : K.pur); };
      const sides = (p, k, op) => h.seg(p, h.mix(p, A, k), { c: K.blue, w: 7, op }) + h.seg(p, h.mix(p, B, k), { c: K.blue, w: 7, op });
      const draw1 = N === 1 ? E(t, 0.24, 0.44) : 1, wrong = N === 4 && !far;   // wrong＝已經滑過 B
      let s = h.band(0, K.blueL) + h.circ(O[0], O[1], R, { fill: K.paper, c: K.ink, w: 4 });

      if (N === 5 || N === 6) s += arc(b0, a0, 1);
      s += far ? arc(b0, N === 1 ? h.lerp(b0 + 6, a0, E(t, 0, 0.18)) : a0) : arc(a0, N === 5 ? a0 + h.lerp(20, 260, E(t, 0, 0.34)) : b0 + 360);
      if (N >= 7) s += h.seg(A, B, { c: K.blue, w: 7, op: at(t, N === 7 ? 0.24 : -1, N === 7 ? 0.32 : 0) });

      // 第 3 步：左右各多一個位置，三個角看同一段弧
      const more = N === 3 ? [[-SWING, 0], [SWING, 0.14]].map(([d, w]) => ({ p: pt(270 + d * E(t, w, w + 0.18)), k: at(t, w + 0.18, w + 0.26), on: t > w })).filter(q => q.on) : [];
      const dim = N === 3 ? 1 - 0.45 * at(t, 0.4, 0.46) : 1;   // 圓心角出來時，左右兩個角變淡
      s += h.g(dim, more.map(q => fan(q.p, 0, 38) + sides(q.p, 1)).join(''));
      if (N === 3) s += h.wedge(O[0], O[1], 40, b0, 100, { fill: K.priL, c: K.pri, w: 4, op: at(t, 0.42, 0.48) }) + h.seg(O, A, { c: K.ok, w: 7, op: at(t, 0.42, 0.48) }) + h.seg(O, B, { c: K.ok, w: 7, op: at(t, 0.42, 0.48) });

      // P 的角、Q 的角
      const an = N === 1 ? at(t, 0.44, 0.5) : N === 5 ? at(t, 0.44, 0.52) : N === 7 ? 0 : 1, pr = far ? 52 : 40;
      if (N === 6 && t > 0.02) s += fan(Q, 0, 52);
      if (N === 8) s += h.poly([P, h.mix(P, A, 34 / h.dist(P, A)), h.mix(h.mix(P, A, 34 / h.dist(P, A)), h.mix(P, B, 34 / h.dist(P, B)), 0.5).map((x, i) => 2 * x - P[i]), h.mix(P, B, 34 / h.dist(P, B))], { fill: K.purL }) + h.right(P, A, B, { s: 34, c: K.pur, w: 5 });
      else if (clear > 0.02 && !wrong) s += h.g(an, fan(P, N < 7, pr));
      if (N === 6 && t > 0.02) s += sides(Q, E(t, 0.02, 0.14)) + h.circ(Q[0], Q[1], 9, { fill: K.purL, c: K.ink, w: 3 });
      s += (draw1 > 0 ? sides(P, draw1) : '') + more.map(q => h.circ(q.p[0], q.p[1], 8, { fill: K.purL, c: K.ink, w: 3 })).join('') + (N === 3 || N >= 7 ? h.circ(O[0], O[1], 7, { op: N === 3 ? at(t, 0.42, 0.48) : at(t, N === 7 ? 0.24 : -1, N === 7 ? 0.32 : 0) }) : '');
      s += h.circ(P[0], P[1], 10, { fill: K.pur, c: K.ink, w: 3 }) + h.circ(A[0], A[1], 7) + h.circ(B[0], B[1], 7);

      // 名字、角的度數、弧的度數
      const nm = (a, n, k = 1, c) => { const q = pt(a, R + 31); return pop(q[0], q[1], k, n, 34, c); }, low = open > 0 ? [192, 378] : pt(62, R + 44), up = pt(222, R + 46);
      s += nm(Pa, 'P', clear > 0.5 ? 1 : 0, K.pur) + nm(a0, 'A') + nm(b0, 'B') + (N === 6 ? nm(270, 'Q', at(t, 0, 0.06), K.pur) : '') + (N === 3 ? pop(192, 176, at(t, 0.42, 0.48), 'O', 34) : N >= 7 ? pop(192, 234, N === 7 ? at(t, 0.28, 0.34) : 1, 'O', 34) : '');
      if (N <= 3) s += pop(low[0], low[1], N === 1 ? at(t, 0.14, 0.22) : 1, '100°', 36, K.pri);
      if (N === 5 || N === 6) s += pop(up[0], up[1], N === 5 ? at(t, 0.3, 0.38) : 1, '260°', 36, K.pri);
      if (N === 5 || N === 6) s += pop(low[0], low[1], N === 5 ? at(t, 0, 0.08) : 1, '100°', 36, K.pri);
      if (N >= 7) s += pop(low[0], low[1], N === 7 ? at(t, 0.76, 0.84) : 1, '180°', 36, K.pri);
      if (N <= 3) s += lab(P, 86, N === 1 ? at(t, 0.62, 0.7) : 1);
      if (N === 4 && far) s += clear > 0.5 ? lab(P, 86, 1) : '';
      if (N === 4 && !far) s += lab(P, 74, at(t, 0.55, 0.63), '50°？');
      if (N === 5 || N === 6) s += lab(P, 74, N === 5 ? at(t, 0.68, 0.76) : 1);
      if (N === 6) s += lab(Q, 86, at(t, 0.42, 0.5));
      if (N === 8) s += pop((P[0] + A[0] + B[0]) / 3, (P[1] + A[1] + B[1]) / 3, 1, meas(P).deg + '°', 34, K.pur);
      s += h.g(dim, more.map(q => lab(q.p, 69, q.k)).join(''));

      if (N === 1) s += say(110, 0.16, '弧 100°', 48, K.pri) + say(200, 0.5, '圓周角是一半', 38) + say(264, 0.62, '50°', 60, K.pur);
      if (N === 2) s += say(100, 0.01, 'P 滑來滑去', 40) + say(180, 0.08, '量到都是', 40) + pop(X, 254, at(t, 0.12, 0.2), '50°', 72, K.pur);
      if (N === 3) s += say(110, 0.44, '同一段弧', 46, K.pri) + say(176, 0.58, '都是 100°', 42, K.pri) + say(266, 0.76, '一半都是 50°', 38, K.pur);
      if (N === 4) s += say(110, 0.56, '還是 50° ✗', 42, K.no) + say(200, 0.74, '看的是', 40) + say(256, 0.76, '另一段弧', 46, K.pri);
      if (N === 5) s += say(100, 0.2, '360−100', 46) + say(158, 0.32, '＝260', 46, K.pri) + say(250, 0.6, '260÷2＝130', 37, K.pur);
      if (N === 6) s += say(66, 0.44, '360÷2＝180', 37, K.pri) + say(150, 0.62, '對角', 40) + say(206, 0.64, '50＋130＝180', 34, K.pur) + say(296, 0.84, '不一定一樣大', 37);
      if (N === 7) s += pop(X - 68, 120, at(t, 0.3, 0.39), '~{AB}', 42, K.blue) + pop(X + 34, 120, at(t, 0.3, 0.39), '是直徑', 40) + say(230, 0.78, '弧 180°', 50, K.pri);
      if (N === 8) s += say(120, 0.02, '180÷2＝90', 42, K.pur) + say(200, 0.2, '滑到哪裡', 42) + say(258, 0.24, '都是直角', 46, K.pur);
      return s;
    },
    prac: [
      { q: '~{AB} 是圓的直徑，P 在圓上，∠PAB＝35 度。∠PBA 是幾度？', calc: { f: 'dia', a: 35 }, opts: ['35 度', '55 度', '145 度'], ans: 1,
        why: '直徑看過去的圓周角是直角，所以 ∠P＝90 度，∠PBA＝180−90−35＝55（度）。選 35 是以為兩個角一樣大；選 145 是用 180−35，忘了 ∠P 的 90 度。' },
      { q: '四邊形 ABCD 的四個頂點都在圓上，∠A＝75 度。∠C 是幾度？', calc: { f: 'quad', a: 75 }, opts: ['75 度', '150 度', '105 度'], ans: 2,
        why: '圓內接四邊形的對角加起來是 180 度，180−75＝105（度）。選 75 是以為對角一樣大；選 150 是 75×2，那是弧的度數，不是 ∠C。' },
      { q: 'P、Q 都在圓上，而且在弦 ~{AB} 的同一邊，∠APB＝42 度。∠AQB 是幾度？', calc: { f: 'same', p: 42 }, opts: ['42 度', '84 度', '21 度'], ans: 0,
        why: '兩個角看的是同一段弧，所以一樣大，都是 42 度。選 84 是算成圓心角了；選 21 是多除了一次 2，圓周角跟圓周角比，不用再除。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DJ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
