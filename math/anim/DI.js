/* anim/DI.js — 🎬 DI 圓周角（九上 2-2）：圓周角是圓心角的一半，三種位置各說一次理由（PB 是直徑 35→70、圓心在裡面 60→120、圓心在外面 40→80）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const O = [192, 202], R = 145;
  // 圓上的點用角度記：0＝右、90＝下。Q 是直徑的另一頭，永遠在 P 的對面
  const CASE = [{ P: 235, A: 125, B: 55 }, { P: 270, A: 160, B: 40 }, { P: 270, A: 210, B: 130 }];
  const S = {
    id: 'DI', title: '圓周角：圓心角的一半', icon: '🎯', H: 400,
    key: { O, R, CASE },
    v0: { P: 270, A: 125, B: 55, k: 0, c70: 1, arc: 1, cp: 0, cpo: 1, a35: 0, iso: 0, ex: 0, dq: 0, in2: 0, ce2: 0, out: 0, tri: 0, q1: 0, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0 },
    steps: [
      { t: '弧 AB 是 70 度。站在圓心看它，圓心角也是 70 度；站在圓周上的 P 看它，叫圓周角。', v: { k: 1, q1: 1 }, ms: 2200 },
      { t: '把圓周角搬到圓心，看起來要 2 個才塞滿。說「一樣大」就錯了，大約只有一半。', v: { cp: 1, q1: 0, q2: 1 }, ms: 2400 },
      { t: '看起來還不夠，要找理由。先看最簡單的位置：~{PB} 剛好是直徑，假設 P 的角是 35 度。', v: { P: 235, cpo: 0, c70: 0, arc: 0, a35: 1, q2: 0, q3: 1 }, ms: 1600 },
      { t: '~{OA} 和 ~{OP} 都是半徑，一樣長，所以△OAP 是等腰三角形，兩個底角一樣大，都是 35 度。', v: { iso: 1, q3: 0, q4: 1 }, ms: 2200 },
      { t: '外角等於兩個不相鄰內角的和，所以圓心角＝35＋35＝70 度，剛好是圓周角的 2 倍。', v: { ex: 1, c70: 1, q4: 0, q5: 1 }, ms: 2600 },
      { t: '換個位置，圓心在角的裡面。從 P 畫一條直徑，把圓周角切成 35 度和 25 度兩塊。', v: { P: 270, A: 160, B: 40, iso: 0, ex: 0, a35: 0, c70: 0, dq: 1, in2: 1, q5: 0, q6: 1 }, ms: 2200 },
      { t: '兩塊都跟剛才一樣，圓心角各是 2 倍，所以 70＋50＝120 度。圓周角 60 度，還是一半。', v: { ce2: 1, q6: 0, q7: 1 }, ms: 1600 },
      { t: '圓心在角的外面，也畫直徑，改成用減的：圓周角 60−20＝40，圓心角 120−40＝80，還是一半。', v: { A: 210, B: 130, in2: 0, ce2: 0, out: 1, q7: 0, q8: 1 }, ms: 2600 },
      { t: '三種位置都說明過了，所以圓周角＝圓心角的一半，也就是弧的度數的一半。', v: { tri: 1, q8: 0 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = x => c1(x * 2 - 1), X = 508, Dg = Math.PI / 180;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const at = (a, r, o) => [(o || O)[0] + r * Math.cos(a * Dg), (o || O)[1] + r * Math.sin(a * Dg)];
      const arc = (o, r, a, b, c, w, op) => { const p = at(a, r, o), q = at(b, r, o); return h.path(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, { c, w, op }); };
      const sec = (p, r, a, sw, f, c, op) => h.wedge(p[0], p[1], r, a, sw, { fill: f, c, w: 2.5, op });
      const lab = (p, a, r, s, c, op) => { const q = at(a, r, p); return T(q[0], q[1] + 9, s, 24, { fill: c, op, halo: 1 }); };   // 角度的字：頂點 p、往 a 度的方向走 r
      const box = (y, s, f, c, size) => h.rect(X - 122, y, 244, 52, { fill: f, c, rx: 10 }) + h.math(X, y + 36, s, { size: size || 27 });
      const P = at(v.P, R), A = at(v.A, R), B = at(v.B, R), Q = at(v.P - 180, R), main = c1(1 - v.tri * 2.5);
      const row = (x, y, parts, size, fill) => { const w = parts.map(p => h.mathW(p, size) + 7); let l = x - (w.reduce((a, b) => a + b, 0) - 7) / 2; return parts.map((p, i) => { const g = h.math(l, y, p, { size, fill, anchor: 'start' }); l += w[i]; return g; }).join(''); };   // 線段名旁邊留一點空，字才不會黏住
      let s = '';
      if (main > 0.01) {
        const k1 = c1(v.k * 2), k2 = c1(v.k * 2 - 1); let g = '', keep = c1(1 - v.dq * 6);   // keep：換到第二種位置時，等腰三角形那組先收掉
        // 角的淡底（先畫，線壓在上面）
        g += sec(O, 40, v.B, v.A - v.B, C.priL, C.pri, k1 * on(v.c70) * (1 - c1(v.cp * 5) * v.cpo));
        const half = (v.A - v.B) / 2, dB = (v.P + v.B) / 2 - 90;   // P 的角：大小、PB 的方向
        g += sec(P, 44, dB, half, C.blueL, C.blue, k2 * c1(1 - v.dq * 3));
        if (v.cp > 0.01) { const p = h.mix(P, O, c1(v.cp * 1.4)), r = 17.5 * c1(v.cp * 2.5 - 1.5); g += sec(p, 44, 72.5 - r, 35, C.blueL, C.blue, v.cpo) + sec(p, 44, 72.5 + r, 35, C.blueL, C.blue, v.cpo); }
        // 等腰三角形：一半沿著中線翻過去，剛好蓋住另一半
        if (v.iso * keep > 0.01) { const M = h.mix(P, A, 0.5); g += h.g(keep, h.poly([O, P, A], { fill: C.okL, op: 0.55 * v.iso }) + h.poly([O, M, h.refl(P, O, M, v.iso)], { fill: C.okL, op: 0.4 * c1((1 - v.iso) * 6) }) + h.poly([O, M, h.refl(P, O, M, v.iso)], { c: C.ok, w: 2.5, op: c1((1 - v.iso) * 6) }) + sec(P, 44, 55, 35, C.blueL, C.blue, v.iso) + sec(A, 44, 270, 35, C.blueL, C.blue, on(v.iso))); }
        if (v.ex * keep > 0.01) { const t = v.ex; g += h.g(keep, sec(h.mix(P, O, c1(t * 1.5)), 44, 55, 35, C.blueL, C.blue, c1(t * 5)) + sec(h.mix(A, O, c1(t * 1.5)), 44, 270 - 180 * c1(t * 1.5 - 0.5), 35, C.blueL, C.blue, c1(t * 5))); }
        // 直徑切成兩塊：橘色＝Q 到 A，藍色＝Q 到 B
        const Qa = v.P - 180;
        g += h.g(on(v.in2), sec(P, 52, Qa, (v.A - Qa) / 2, C.priL, C.pri) + sec(P, 52, (Qa + v.B) / 2, c1((Qa - v.B) / 50) * 25, C.blueL, C.blue));
        g += h.g(on(v.ce2), sec(O, 36, Qa, (v.A - Qa) * v.ce2, C.priL, C.pri) + sec(O, 36, Qa - (Qa - v.B) * v.ce2, Math.max(0.1, (Qa - v.B) * v.ce2), C.blueL, C.blue));
        g += h.g(on(v.out), sec(P, 46, 110, 40, C.priL, C.pri) + sec(P, 66, 90, 20, C.blueL, C.blue) + sec(O, 66, 130, 80, C.priL, C.pri) + sec(O, 36, 90, 40, C.blueL, C.blue));
        // 圓、弧、線
        g += h.circ(O[0], O[1], R, { fill: 'none', c: C.ink, w: 3 }) + arc(O, R, v.B, v.A, C.pri, 9);
        g += h.seg(P, Q, { c: C.mute, w: 3, dash: '7 6', op: v.dq });
        g += h.seg(O, h.mix(O, A, k1), { c: C.pri, w: 3.5, op: k1 }) + h.seg(O, h.mix(O, B, k1), { c: C.pri, w: 3.5, op: k1 }) + h.seg(P, h.mix(P, A, k2), { c: C.blue, w: 3.5, op: k2 }) + h.seg(P, h.mix(P, B, k2), { c: C.blue, w: 3.5, op: k2 });
        g += h.g(v.iso * keep, h.tick(O, A, 1, { at: 0.24 }) + h.tick(O, P, 1, { at: 0.24 }));
        // 名字和度數
        const nm = (a, t, op) => { const q = at(a, R + 24); return T(q[0], q[1] + 9, t, 26, { op }); };
        g += h.circ(O[0], O[1], 6) + T(O[0] + 24, O[1] - 2, 'O', 26, { halo: 1 }) + [P, A, B].map(p => h.circ(p[0], p[1], 6)).join('') + nm(v.P, 'P') + nm(v.A, 'A') + nm(v.B, 'B') + nm(v.P - 180, 'Q', v.dq * c1((Math.abs(v.B - Qa) - 14) / 8));
        g += h.g(on(v.arc), T(O[0], O[1] + R + 34, '弧 70°', 24, { fill: C.pri }));
        g += lab(O, 90, 66, '70°', C.pri, k1 * on(v.c70)) + lab(P, 72.5, 78, '35°', C.blue, on(v.a35)) + lab(A, 287.5, 78, '35°', C.blue, on(v.iso) * keep);
        g += h.g(on(v.in2), lab(P, 108, 92, '35°', C.pri) + lab(P, 77.5, 109, '25°', C.blue)) + h.g(on(v.ce2), lab(O, 125, 60, '70°', C.pri) + lab(O, 65, 62, '50°', C.blue));
        g += h.g(on(v.out), lab(P, 130, 78, '40°', C.pri) + T(P[0] + 27, P[1] + 74, '20°', 24, { fill: C.blue }) + lab(O, 170, 94, '80°', C.pri) + lab(O, 110, 62, '40°', C.blue));
        s += h.g(main, g);
      }
      // 右邊的說明
      s += h.g(on(v.q1), T(X, 90, '在圓心：∠AOB', 26, { fill: C.pri }) + T(X, 128, '圓心角 70°', 26) + T(X, 220, '在圓周：∠APB', 26, { fill: C.blue }) + T(X, 258, '圓周角＝？', 26));
      s += h.g(on(v.q2), T(X, 100, '2 個圓周角', 26, { fill: C.blue }) + T(X, 138, '塞滿 1 個圓心角', 26) + box(190, '✗ 一樣大', C.noL, C.no) + T(X, 286, '看起來是一半', 26));
      s += h.g(on(v.q3), row(X, 130, ['~{PB}', '是直徑'], 28) + T(X, 176, '通過圓心 O', 26) + T(X, 250, '∠APB＝35°', 28, { fill: C.blue }));
      s += h.g(on(v.q4), T(X, 90, '半徑一樣長', 26) + box(112, '', C.okL, C.ok) + row(X, 149, ['~{OA}', '＝', '~{OP}'], 30) + T(X, 220, '等腰三角形', 26) + T(X, 258, '底角都是 35°', 26, { fill: C.blue }));
      s += h.g(on(v.q5), T(X, 100, '外角＝兩個內角的和', 25) + T(X, 160, '35°＋35°＝70°', 30, { fill: C.pri }) + box(200, '70＝35×2', C.priL, C.pri, 30));
      s += h.g(on(v.q6), T(X, 100, '圓心在角裡面', 26) + T(X, 170, '圓周角', 26) + T(X, 212, '35°＋25°＝60°', 30));
      s += h.g(on(v.q7), T(X, 90, '圓周角', 26) + T(X, 128, '35°＋25°＝60°', 28) + T(X, 188, '圓心角', 26) + T(X, 226, '70°＋50°＝120°', 28) + box(262, '120÷2＝60', C.okL, C.ok, 30));
      s += h.g(on(v.q8), T(X, 90, '∠APQ−∠BPQ', 26) + T(X, 128, '60°−20°＝40°', 28) + T(X, 188, '∠AOQ−∠BOQ', 26) + T(X, 226, '120°−40°＝80°', 28) + box(262, '80÷2＝40', C.okL, C.ok, 30));
      // 三種位置放在一起
      if (v.tri > 0.4) {
        ['剛好在邊上', '在角裡面', '在角外面'].forEach((name, i) => {
          const c = CASE[i], o = [112 + 208 * i, 108], r = 80, p = at(c.P, r, o), a = at(c.A, r, o), b = at(c.B, r, o), big = c.A - c.B;
          s += h.g(c1(v.tri * 4 - 1.6 - i * 0.6), h.circ(o[0], o[1], r, { fill: 'none', c: C.ink, w: 2.5 }) + arc(o, r, c.B, c.A, C.pri, 8) + h.seg(p, at(c.P - 180, r, o), { c: C.mute, w: 2.5, dash: '6 5' })
            + h.seg(o, a, { c: C.pri, w: 3 }) + h.seg(o, b, { c: C.pri, w: 3 }) + h.seg(p, a, { c: C.blue, w: 3 }) + h.seg(p, b, { c: C.blue, w: 3 }) + h.circ(o[0], o[1], 5) + h.circ(p[0], p[1], 5)
            + T(o[0], 224, name, 24) + T(o[0], 264, `${big}÷2＝${big / 2}`, 28, { fill: C.blue }));
        });
        s += h.g(c1(v.tri * 5 - 4), h.rect(50, 296, 540, 60, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 336, '圓周角＝圓心角÷2＝弧的度數÷2', 28));
      }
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
