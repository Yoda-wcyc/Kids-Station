/* anim/DJ.js — 🎬 DJ 同一段弧的圓周角（九上 2-2）：弧 100 度，P 滑到哪都是 50；滑過 B 變成看 260 度的弧，是 130；對角 50＋130＝180；AB 變直徑就是 90。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const O = [192, 202], R = 145, SWING = 65;   // 圓上的點用角度記：0＝右、90＝下
  const S = {
    id: 'DJ', title: '同一段弧，圓周角都相等', icon: '👀', H: 400,
    key: { O, R, arc: 100 },
    v0: { A: 140, B: 40, P: 270, k: 0, sw: 0, an: 1, bad: 0, gh: 0, qa: 400, qo: 0, dm: 0, rt: 0, q1: 0, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0 },   // sw：來回滑幾趟
    steps: [
      { t: '弧 AB 是 100 度，P 在圓上。圓周角是弧的度數的一半，所以是 50 度。', v: { k: 1, q1: 1 }, ms: 1600 },
      { t: 'P 沿著圓周滑來滑去，角的樣子一直變，可是量到的都是 50 度。', v: { sw: 1, q1: 0, q2: 1 }, ms: 5000, lin: ['sw'] },
      { t: '量到還不夠，要有理由：P 在這邊不管滑到哪，看的都是同一段弧 AB，都是 100 度的一半。', v: { gh: 1, q2: 0, q3: 1 }, ms: 1800 },
      { t: 'P 滑過 B，跑到另一邊，還是 50 度嗎？錯了，現在看的是另一段弧。', v: { gh: 0, an: 0, P: 450, bad: 1, q3: 0, q4: 1 }, ms: 3600 },
      { t: '另一段弧是 360−100＝260 度。圓周角是它的一半，所以是 130 度。', v: { bad: 0, an: 1, q4: 0, q5: 1 }, ms: 1200 },
      { t: '兩邊各留一個點，就是圓內接四邊形。兩段弧合起來 360 度，一半是 180，所以對角加起來 180，不一定一樣大。', v: { qa: 270, qo: 1, q5: 0, q6: 1 }, ms: 2400 },
      { t: '把 A、B 拉開，讓 ~{AB} 變成直徑。這時候 P 看的弧是半個圓，180 度。', v: { A: 180, B: 0, P: 630, qo: 0, an: 0, dm: 1, q6: 0, q7: 1 }, ms: 3600 },
      { t: '180 的一半是 90，所以半圓的圓周角是直角。P 滑到哪裡都是 90 度。', v: { sw: 2, an: 1, rt: 1, q7: 0, q8: 1 }, ms: 5000, lin: ['sw'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = x => c1(x * 2 - 1), X = 508, Dg = Math.PI / 180;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const at = (a, r) => [O[0] + (r || R) * Math.cos(a * Dg), O[1] + (r || R) * Math.sin(a * Dg)];
      const arc = (a, b, c, op) => { const p = at(a), q = at(b); return h.path(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${R} ${R} 0 ${b - a > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, { c, w: 9, op }); };
      const box = (y, s, f, c, size) => h.rect(X - 122, y, 244, 54, { fill: f, c, rx: 10 }) + h.math(X, y + 38, s, { size: size || 28 });
      const row = (x, y, parts, size, fill) => { const w = parts.map(p => h.mathW(p, size) + 7); let l = x - (w.reduce((a, b) => a + b, 0) - 7) / 2; return parts.map((p, i) => { const g = h.math(l, y, p, { size, fill, anchor: 'start' }); l += w[i]; return g; }).join(''); };   // 線段名旁邊留一點空，字才不會黏住
      const nm = (a, t, c, op) => { const q = at(a, R + 24); return T(q[0], q[1] + 9, t, 26, { fill: c, op }); };
      const Pa = v.P + SWING * Math.sin(2 * Math.PI * v.sw), P = at(Pa), A = at(v.A), B = at(v.B), Q = at(v.qa), size = v.A - v.B;
      const rel = (((Pa - v.B) % 360) + 360) % 360, far = rel > size;   // far＝P 在大的那邊，看的是下面的弧
      const near = a => { const d = ((a % 360) + 360) % 360; return Math.min(d, 360 - d); }, clear = a => c1((Math.min(near(a - v.A), near(a - v.B)) - 9) / 8);   // 太靠近 A、B 時先不寫字
      // 用座標量角：v→a、v→b 的夾角，和中間的方向
      const meas = p => { const a = Math.atan2(A[1] - p[1], A[0] - p[0]), b = Math.atan2(B[1] - p[1], B[0] - p[0]), d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return { deg: Math.round(Math.abs(d) / Dg), mid: a + d / 2 }; };
      const ang = (p, c, f, r, lr, o) => { const m = meas(p), q = [p[0] + lr * Math.cos(m.mid), p[1] + lr * Math.sin(m.mid)]; return h.ang(p, A, B, '', { r, c, fill: f }) + h.g(o.op, T(q[0], q[1] + 9, o.s || m.deg + '°', 24, { fill: o.c || c, halo: 1 })); };
      const m = meas(P); let s = '';

      // 圓內接四邊形
      s += h.poly([A, Q, B, P], { fill: C.purL, op: 0.8 * on(v.qo) });
      const two = on(v.qo);
      if (v.qo > 0.01) s += h.g(v.qo, ang(Q, C.blue, C.blueL, 40, 64, { op: clear(v.qa) * two }));
      s += h.g(v.k * clear(Pa), v.rt > 0.5 ? h.right(P, A, B, { s: 24, c: C.pri, w: 4 }) + T(P[0] + 62 * Math.cos(m.mid), P[1] + 62 * Math.sin(m.mid) + 9, m.deg + '°', 26, { fill: C.pri, op: on(v.an), halo: 1 })
        : ang(P, v.bad > 0.5 ? C.no : C.pri, v.bad > 0.5 ? C.noL : C.priL, far ? 40 : 28, far ? 66 : 48, { op: on(v.an) }) + h.g(on(v.bad), T(P[0], P[1] - 42, '50°？', 24, { fill: C.no, halo: 1 })));
      // 圓、P 看的那段弧（橘色）、Q 看的那段弧（藍色）
      s += h.circ(O[0], O[1], R, { fill: 'none', c: C.ink, w: 3 }) + (far ? arc(v.B, v.A, C.pri) : arc(v.A, v.B + 360, C.pri) + arc(v.B, v.B + Math.max(0.5, size * v.qo), C.blue, v.qo));
      s += h.seg(A, B, { w: 3, op: v.dm }) + h.g(on(v.dm), h.circ(O[0], O[1], 6) + T(O[0], O[1] + 32, 'O', 26));
      // 同一段弧上的另外兩個位置＋圓心角
      if (v.gh > 0.01) {
        const g = on(v.gh); s += h.seg(O, A, { c: C.mute, w: 3, dash: '7 6', op: g }) + h.seg(O, B, { c: C.mute, w: 3, dash: '7 6', op: g });
        [[-SWING, C.blue, C.blueL], [SWING, C.pur, C.purL]].forEach(([d, c, f]) => { const p = at(270 + d * v.gh); s += h.g(v.gh, ang(p, c, f, 36, 62, { op: g }) + h.seg(p, A, { c, w: 3 }) + h.seg(p, B, { c, w: 3 }) + h.circ(p[0], p[1], 6, { fill: c })); });
        s += h.g(g, h.circ(O[0], O[1], 6) + T(O[0], O[1] - 14, 'O', 24, { halo: 1 }) + T(O[0], O[1] + 70, '100°', 24, { halo: 1 }));
      }
      s += h.g(v.qo, h.seg(Q, A, { c: C.blue, w: 3.5 }) + h.seg(Q, B, { c: C.blue, w: 3.5 }) + h.circ(Q[0], Q[1], 7, { fill: C.blue }) + nm(v.qa, 'Q', C.blue, clear(v.qa)));
      s += h.seg(P, h.mix(P, A, v.k), { c: C.pri, w: 3.5 }) + h.seg(P, h.mix(P, B, v.k), { c: C.pri, w: 3.5 }) + h.circ(P[0], P[1], 8, { fill: C.pri }) + nm(Pa, 'P', C.pri, clear(Pa)) + h.circ(A[0], A[1], 6) + h.circ(B[0], B[1], 6) + nm(v.A, 'A') + nm(v.B, 'B');
      // 弧的度數寫在圓外面
      const low = at(h.lerp(63, 90, v.dm), R + 30), up = at(222, R + 34);
      s += h.g(clear(Pa), far ? T(low[0], low[1] + 9, Math.round(size) + '°', 24, { fill: C.pri }) : T(up[0], up[1] + 9, Math.round(360 - size) + '°', 24, { fill: C.pri }));
      if (!far) s += h.g(two, T(low[0], low[1] + 9, Math.round(size) + '°', 24, { fill: C.blue }));

      // 右邊的說明
      s += h.g(on(v.q1), T(X, 110, '弧 AB 是 100°', 28, { fill: C.pri }) + T(X, 156, '圓周角是一半', 26) + box(186, '100÷2＝50', C.priL, C.pri, 30));
      s += h.g(on(v.q2), T(X, 110, 'P 一直滑', 26) + T(X, 160, '量到的角', 26) + h.rect(X - 70, 182, 140, 70, { fill: C.priL, c: C.pri, rx: 12 }) + T(X, 231, meas(P).deg + '°', 42));
      s += h.g(on(v.q3), T(X, 100, '三個角看的', 26) + T(X, 138, '都是同一段弧', 26, { fill: C.pri }) + box(172, '100÷2＝50', C.priL, C.pri, 30) + T(X, 272, '三個都是 50°', 26));
      s += h.g(on(v.q4), box(104, '✗ 還是 50°', C.noL, C.no) + T(X, 210, 'P 換到另一邊', 26) + T(X, 250, '看的弧也換了', 26, { fill: C.pri }));
      s += h.g(on(v.q5), T(X, 100, '另一段弧', 26, { fill: C.pri }) + T(X, 142, '360−100＝260', 28) + T(X, 206, '圓周角是一半', 26) + box(230, '260÷2＝130', C.priL, C.pri, 30));
      s += h.g(on(v.q6), T(X, 66, '∠P 和 ∠Q 是對角', 26) + box(88, '✗ 對角一樣大', C.noL, C.no) + T(X, 192, '兩段弧合起來', 26) + T(X, 230, '360÷2＝180', 28) + box(256, '50＋130＝180', C.okL, C.ok, 30));
      s += h.g(on(v.q7), row(X, 130, ['~{AB}', '是直徑'], 28) + T(X, 190, '弧＝半個圓', 26) + T(X, 236, '180°', 32, { fill: C.pri }));
      s += h.g(on(v.q8), T(X, 110, '半圓的弧 180°', 26, { fill: C.pri }) + box(136, '180÷2＝90', C.okL, C.ok, 30) + T(X, 240, '滑到哪裡', 26) + T(X, 278, '都是直角', 26));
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
