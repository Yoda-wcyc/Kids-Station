/* anim/DI.js — 🎬 DI 圓周角（九上 2-2）：圓周角是圓心角的一半，三種位置各說一次理由（PB 是直徑 35→70、圓心在裡面 60→120、圓心在外面 40→80）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。DG～DJ 同一套顏色：半徑＝綠、弦和切線＝藍、圓心到線（點）的距離＝橘、弧和圓心角＝橘、圓周角＝紫。 */
(function (G) {
  'use strict';
  const O = [192, 202], R = 145;
  // 圓上的點用角度記：0＝右、90＝下。Q 是直徑的另一頭，永遠在 P 的對面
  const CASE = [{ P: 235, A: 125, B: 55 }, { P: 270, A: 160, B: 40 }, { P: 270, A: 210, B: 130 }];
  const S = {
    id: 'DI', title: '圓周角：圓心角的一半', icon: '🎯', H: 398, look: 2,
    key: { O, R, CASE },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '弧 AB 是 70 度。站在圓心看它，圓心角也是 70 度；站在圓周上的 P 看它，叫圓周角。', v: { p: 1 }, ms: 3400, lin: ['p'] },
      { t: '把圓周角搬到圓心，看起來要 2 個才塞滿。說「一樣大」就錯了，大約只有一半。', v: { p: 2 }, ms: 3800, lin: ['p'] },
      { t: '看起來還不夠，要找理由。先看最簡單的位置：~{PB} 剛好是直徑，假設 P 的角是 35 度。', v: { p: 3 }, ms: 2600, lin: ['p'] },
      { t: '~{OA} 和 ~{OP} 都是半徑，一樣長，所以△OAP 是等腰三角形，兩個底角一樣大，都是 35 度。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '外角等於兩個不相鄰內角的和，所以圓心角＝35＋35＝70 度，剛好是圓周角的 2 倍。', v: { p: 5 }, ms: 4000, lin: ['p'] },
      { t: '換個位置，圓心在角的裡面。從 P 畫一條直徑，把圓周角切成 35 度和 25 度兩塊。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '兩塊都跟剛才一樣，圓心角各是 2 倍，所以 70＋50＝120 度。圓周角 60 度，還是一半。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '圓心在角的外面，也畫直徑，改成用減的：圓周角 60−20＝40，圓心角 120−40＝80，還是一半。', v: { p: 8 }, ms: 7000, lin: ['p'] },
      { t: '三種位置都說明過了，所以圓周角＝圓心角的一半，也就是弧的度數的一半。', v: { p: 9 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, X = 516, Dg = Math.PI / 180;   // 第 N 步演到 t（0～1）；X＝右邊那欄字的中央
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => (/[{]/.test(s) ? h.math : h.text)(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c) => pop(X, y, at(t, a, a + 0.09), s, z, c);
      const pt = (a, r = R, o = O) => [o[0] + r * Math.cos(a * Dg), o[1] + r * Math.sin(a * Dg)];
      // 弧：黑邊＋橘色粗線，從 a 度順時針到 b 度
      const arc = (o, r, a, b, z = 1) => { const p = pt(a, r, o), q = pt(b, r, o), d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; return b - a < 1 ? '' : h.path(d, { c: K.ink, w: 19 * z }) + h.path(d, { c: K.pri, w: 12 * z }); };
      const sec = (p, r, a, sw, c, full, op) => sw < 0.5 ? '' : h.wedge(p[0], p[1], r, a, sw, { fill: K[full ? c : c + 'L'], c: K[c], w: 4, op });   // 角：full＝深色那塊
      const cut = (p, r, a, sw) => sw < 0.5 ? '' : h.wedge(p[0], p[1], r, a, sw, { fill: K.paper, c: K.mute, w: 3, dash: '6 6' });   // 減掉的那塊
      const lab = (p, a, r, s, c, k) => { const q = pt(a, r, p); return pop(q[0], q[1], k, s, 32, c); };   // 角度的字：從頂點 p 往 a 度的方向走 r
      const lead = (x, y, q, s, k, c) => h.g(k, h.line(x - 28, y, q[0], q[1], { c: K.mute, w: 3 }) + h.circ(q[0], q[1], 5)) + pop(x, y, k, s, 32, c);   // 扇形太窄放不下字：寫在旁邊，拉一條線過去
      let s = h.band(0, K.blueL);

      if (N === 9) {   // 三種位置排在一起
        ['在邊上', '在裡面', '在外面'].forEach((name, i) => {
          const c = CASE[i], o = [112 + 208 * i, 106], r = 82, p = pt(c.P, r, o), a = pt(c.A, r, o), b = pt(c.B, r, o), big = c.A - c.B, w = i * 0.2, k = at(t, w - 0.05, w + 0.04);
          s += h.g(k, h.circ(o[0], o[1], r, { fill: K.paper, c: K.ink, w: 4 }) + arc(o, r, c.B, c.A, 0.7) + sec(o, 28, c.B, big, 'pri') + sec(p, 34, (c.P + c.B) / 2 - 90, big / 2, 'pur', 1) + [a, b].map(q => h.seg(o, q, { c: K.ok, w: 5 })).join('') + [a, b].map(q => h.seg(p, q, { c: K.blue, w: 5 })).join('') + [o, p].map(q => h.circ(q[0], q[1], 6)).join('')) + pop(o[0], 220, k, name, 36) + pop(o[0], 270, at(t, w + 0.08, w + 0.17), `${big}÷2＝${big / 2}`, 36, K.pur);
        });
        return s + h.pop(320, 344, at(t, 0.76, 0.9), h.rect(-302, -34, 604, 68, { fill: K.paper, c: K.pur, w: 5, rx: 16 }) + h.text(0, 13, '圓周角＝圓心角÷2＝弧的度數÷2', { size: 36 }));
      }

      const c1 = { P: 270, A: 125, B: 55 }, was = N < 3 ? c1 : N === 3 ? c1 : N < 7 ? CASE[0] : CASE[1], now = N < 3 ? c1 : N < 6 ? CASE[0] : N < 8 ? CASE[1] : CASE[2], mv = N === 3 ? E(t, 0, 0.42) : N === 6 ? E(t, 0, 0.3) : N === 8 ? E(t, 0, 0.16) : 1;
      const c = {}; for (const q in now) c[q] = h.lerp(was[q], now[q], mv);
      if (N === 8) c.B = t < 0.4 ? h.lerp(40, 90, mv) : h.lerp(90, 130, E(t, 0.42, 0.54));   // B 先停在 Q（整塊 60、120），再往前切掉 20、40
      const P = pt(c.P), A = pt(c.A), B = pt(c.B), Q = pt(c.P - 180), full = c.A - c.B, dB = (c.P + c.B) / 2 - 90, dia = N === 6 ? at(t, 0.32, 0.36) : N > 6 ? 1 : 0;   // dB＝PB 的方向
      const r1 = N === 1 ? E(t, 0.24, 0.38) : 1, r2 = N === 1 ? E(t, 0.56, 0.7) : 1;
      s += h.circ(O[0], O[1], R, { fill: K.paper, c: K.ink, w: 4 }) + arc(O, R, c.B, N === 1 ? h.lerp(c.B + 6, c.A, E(t, 0, 0.16)) : c.A);

      // 角的色塊（先畫，線壓在上面）
      if (N === 1) s += sec(O, 62, c.B, full, 'pri', 0, at(t, 0.38, 0.42)) + sec(P, 56, dB, full / 2, 'pur', 0, at(t, 0.7, 0.74));
      if (N === 2) {   // 圓周角搬到圓心，一個一個塞進去
        s += sec(O, 74, c.B, full, 'pri') + sec(P, 56, dB, full / 2, 'pur');
        [[0, 55], [0.34, 90]].forEach(([w, a]) => { const k = E(t, w, w + 0.26), m = h.mix(P, O, k); if (t > w) s += sec(m, 56, h.lerp(dB, a, k), full / 2, 'pur', 1); });
      }
      if (N >= 3 && N <= 5) s += sec(P, 70, dB, full / 2, 'pur');
      if (N === 4) {   // 等腰三角形沿著中線翻過去，P 的角剛好蓋住 A 的角
        const k = E(t, 0.36, 0.62), m = h.mix(P, A, 0.5), f = h.refl(P, O, m, k);
        s += h.poly([O, P, A], { fill: K.okL, op: at(t, 0.2, 0.28) }) + sec(P, 70, dB, full / 2, 'pur') + (k > 0 && k < 1 ? h.poly([O, m, f], { fill: K.purL, c: K.pur, w: 4 }) : '') + sec(A, 70, 270, 35, 'pur', 0, at(t, 0.6, 0.63));
      }
      if (N === 5) {   // 兩個 35 度搬到圓心：一個平移，一個轉半圈
        const a = E(t, 0.03, 0.27), b = E(t, 0.34, 0.62), m = h.mix(P, O, a), n = h.mix(A, O, b);
        s += h.poly([O, P, A], { fill: K.okL }) + sec(P, 70, dB, 35, 'pur') + sec(A, 70, 270, 35, 'pur') + (t > 0.66 ? sec(O, 84, 55, 70, 'pri') : '') + (a > 0 ? sec(m, 70, 55, 35, 'pur', 1) : '') + (b > 0 ? sec(n, 70, 270 - 180 * b, 35, 'pur', 1) : '');
      }
      if (N === 6 && t < 0.36) s += sec(P, 70 + 30 * mv, dB, full / 2, 'pur');
      if (N === 6 && t >= 0.36 || N === 7) s += sec(P, 100, 90, 35, 'pur', 1, N === 6 ? at(t, 0.36, 0.42) : 1) + sec(P, 100, 65, 25, 'pur', 0, N === 6 ? at(t, 0.54, 0.6) : 1);
      if (N === 7) s += sec(O, 46, 90, 70 * E(t, 0.02, 0.2), 'pri', 1) + (t > 0.24 ? sec(O, 46, 90 - 50 * E(t, 0.24, 0.42), 50 * E(t, 0.24, 0.42), 'pri') : '');
      if (N === 8) s += sec(P, 100, dB, full / 2, 'pur', 1) + cut(P, 100, 90, (c.B - 90) / 2) + (c.B < 90 ? '' : sec(O, 58, c.B, full, 'pri', 1) + cut(O, 58, 90, c.B - 90));

      // 線：半徑綠、弦藍、直徑虛線
      const thick = N === 4 || N === 5 ? 9 : 7;
      s += [A, B].map(q => r2 > 0 ? h.seg(P, h.mix(P, q, r2), { c: K.blue, w: N === 3 && q === B && t > 0.42 ? 11 : 7 }) : '').join('') + [A, B].map(q => r1 > 0 ? h.seg(O, h.mix(O, q, r1), { c: K.ok, w: thick }) : '').join('');
      if (N === 4 || N === 5) s += h.seg(O, P, { c: K.ok, w: 9 });
      s += h.seg(P, h.mix(P, Q, N === 6 ? E(t, 0.32, 0.42) : 1), { c: K.mute, w: 5, dash: '10 9', op: dia });
      s += [O, A, B].map(q => h.circ(q[0], q[1], 7)).join('') + (N === 1 ? h.pop(P[0], P[1], at(t, 0.5, 0.56), h.circ(0, 0, 7)) : h.circ(P[0], P[1], 7));

      // 名字
      const nm = (a, n, k = 1) => { const q = pt(a, R + 27); return pop(q[0], q[1], k, n, 34); }, op = N < 3 ? [192, 172] : N < 6 ? [222, 184] : N < 8 ? [168, 184] : [222, 202];
      s += pop(op[0], op[1], 1, 'O', 34) + nm(c.P, 'P', N === 1 ? at(t, 0.5, 0.56) : 1) + nm(c.A, 'A') + (N === 8 && c.B > 75 && c.B < 107 ? '' : nm(c.B, 'B')) + (N === 7 || N === 6 && t > 0.42 || N === 8 && c.B > 75 ? nm(90, 'Q', N === 6 ? at(t, 0.42, 0.5) : N === 8 ? at(t, 0.13, 0.17) : 1) : '');

      if (N === 1) s += pop(192, 377, at(t, 0.1, 0.18), '弧 70°', 36, K.pri) + lab(O, 90, 88, '70°', K.pri, at(t, 0.4, 0.48)) + say(110, 0.42, '圓心角 70°', 40, K.pri) + say(230, 0.76, '圓周角 ？', 42, K.pur);
      if (N === 2) s += pop(192, 377, 1, '弧 70°', 36, K.pri) + say(90, 0.62, '2 個才塞滿', 40, K.pur) + say(180, 0.74, '一樣大 ✗', 42, K.no) + say(270, 0.86, '大約一半', 46);
      if (N === 3) s += pop(136, 173, at(t, 0.76, 0.86), '35°', 32, K.pur) + pop(X - 68, 110, at(t, 0.44, 0.53), '~{PB}', 42, K.blue) + pop(X + 34, 110, at(t, 0.44, 0.53), '是直徑', 40) + say(210, 0.66, '假設', 40) + say(264, 0.74, '∠P＝35°', 44, K.pur);
      if (N === 4) s += pop(136, 173, 1, '35°', 32, K.pur) + pop(136, 231, at(t, 0.64, 0.72), '35°', 32, K.pur) + pop(X - 56, 100, at(t, 0.04, 0.13), '~{OA}', 44, K.ok) + pop(X, 100, at(t, 0.04, 0.13), '＝', 40, K.ok) + pop(X + 56, 100, at(t, 0.04, 0.13), '~{OP}', 44, K.ok) + say(170, 0.24, '等腰三角形', 40) + say(264, 0.7, '底角都 35°', 40, K.pur);
      if (N === 5) s += (t > 0.05 && t < 0.2 ? '' : pop(136, 173, 1, '35°', 32, K.pur)) + (t > 0.36 && t < 0.56 ? '' : pop(136, 231, 1, '35°', 32, K.pur)) + lab(O, 90, 106, '70°', K.pri, at(t, 0.7, 0.78)) + say(80, 0.02, '外角 ∠AOB', 40, K.pri) + say(156, 0.62, '35°＋35°', 44, K.pur) + say(214, 0.72, '＝70°', 48, K.pri) + say(296, 0.86, '是 2 倍', 46);
      if (N === 6 || N === 7) s += lab(P, 107.5, 80, '35°', K.paper, N === 6 ? at(t, 0.44, 0.52) : 1) + lead(278, 128, pt(77.5, 76, P), '25°', N === 6 ? at(t, 0.62, 0.7) : 1, K.pur);
      if (N === 6) s += say(110, 0.1, '圓心在裡面', 42) + say(176, 0.4, '切成兩塊', 42) + say(264, 0.66, '35° 和 25°', 42, K.pur);
      if (N === 7) s += lab(O, 125, 80, '70°', K.pri, at(t, 0.18, 0.26)) + lab(O, 65, 84, '50°', K.pri, at(t, 0.4, 0.48)) + say(100, 0.5, '70＋50＝120', 37, K.pri) + say(172, 0.66, '35＋25＝60', 40, K.pur) + say(270, 0.84, '還是一半', 48);
      if (N === 8 && t < 0.42) s += lab(P, 120, 66, '60°', K.paper, at(t, 0.17, 0.22)) + lab(O, 150, 98, '120°', K.pri, at(t, 0.22, 0.27)) + say(50, 0.01, '圓心在外面', 40) + pop(X, 150, at(t, 0.17, 0.22), '∠APQ 60°', 38, K.pur) + pop(X, 220, at(t, 0.22, 0.27), '∠AOQ 120°', 38, K.pri);
      if (N === 8 && t >= 0.42) s += lab(P, 130, 76, '40°', K.paper, at(t, 0.62, 0.67)) + lead(262, 118, pt(100, 78, P), '20°', at(t, 0.54, 0.59)) + lab(O, 170, 97, '80°', K.pri, at(t, 0.78, 0.83)) + lab(O, 109, 90, '40°', undefined, at(t, 0.7, 0.75)) + pop(X - 8, 44, at(t, 0.42, 0.47), '∠APQ−∠BPQ', 32, K.pur) + pop(X, 98, at(t, 0.58, 0.64), '60−20＝40', 42, K.pur) + pop(X - 8, 186, at(t, 0.68, 0.73), '∠AOQ−∠BOQ', 32, K.pri) + pop(X, 240, at(t, 0.74, 0.8), '120−40＝80', 40, K.pri) + pop(X, 336, at(t, 0.88, 0.94), '還是一半', 48);
      return s;
    },
    prac: [
      { q: '同一段弧，圓心角是 110 度，圓周角是幾度？', calc: { f: 'half', c: 110 }, opts: ['110 度', '55 度', '220 度'], ans: 1,
        why: '圓周角是圓心角的一半，110÷2＝55（度）。選 110 是以為兩個角一樣大；選 220 是乘除弄反了，圓周角比較小，不是乘 2。' },
      { q: '圓周角是 40 度，它對的弧是幾度？', calc: { f: 'arc', p: 40 }, opts: ['80 度', '40 度', '20 度'], ans: 0,
        why: '圓周角是弧的度數的一半，所以弧是 40×2＝80（度）。選 40 是忘了乘 2；選 20 是該乘卻用除的。' },
      { q: '圓形鐘面上，把 8 和 12 連起來，再把 8 和 5 連起來。在「8」的夾角是幾度？', calc: { f: 'clock', at: 8, a: 12, b: 5 }, opts: ['150 度', '105 度', '75 度'], ans: 2,
        why: '夾角對的弧是 12 到 5，走 5 格，5×30＝150 度，一半是 75 度。選 150 是忘了除以 2；選 105 是看成另一邊的弧 210 度，那段弧上有「8」，不是這個角對的弧。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DI = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
