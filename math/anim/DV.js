/* anim/DV.js — 🎬 DV 圓錐展開（九下 3）：底面半徑 3、母線 12，沿母線剪開攤平是 90 度的扇形；弧長＝底面圓周 6π，側面 36π，全部 45π。只給高 4 時先算母線 5。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PI = Math.PI, R = 3, L = 12, H2 = 4, L2 = Math.hypot(R, H2), DEG = 360 * R / L, N = 36, TEETH = 12;   // 底面半徑、母線；第二個圓錐高 4、母線 5；扇形角度；曲面分幾條；切開幾片
  // 從 p（0＝正側面看、1＝正上方看）的高度看，轉 az 度；e＝朝我們這邊的方向
  const view = (ox, oy, u, az, p) => { const a = az * PI / 180, s = Math.sin(a), c = Math.cos(a), q = Math.sqrt(1 - p * p); return { P: ([x, y, z]) => [ox + (x * c - y * s) * u, oy + ((x * s + y * c) * p - z * q) * u], e: [s * q, c * q, p] }; };
  // 剪開以後攤到 t（0＝圓錐、1＝平的）：母線不變、弧長不變，只有張開的角度變。回 { w 底邊半徑, top 尖端, rim 底邊的點, nor 每一條朝外的方向 }
  const sheet = (r, l, t) => {
    const a0 = Math.asin(r / l), al = a0 + (PI / 2 - a0) * t, w = l * Math.sin(al), ph = 2 * PI * r / w, at = i => -ph / 2 + ph * i / N;
    return { w, top: [0, 0, l * Math.cos(al)], rim: Array.from({ length: N + 1 }, (_, i) => [w * Math.sin(at(i)), w * Math.cos(at(i)), 0]), nor: Array.from({ length: N }, (_, i) => [Math.cos(al) * Math.sin(at(i + 0.5)), Math.cos(al) * Math.cos(at(i + 0.5)), Math.sin(al)]) };
  };
  const dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0);

  const S = {
    id: 'DV', title: '圓錐：攤開是一個扇形', icon: '🍦', H: 400,
    key: { r: R, l: L, h2: H2, l2: L2, deg: DEG, arc: 2 * R, full: 2 * L, side: R * L, base: R * R, all: R * L + R * R, bad: 2 * R * L, side2: R * L2, bad2: R * H2, N, TEETH, sheet },   // 有 π 的只記 π 前面的數；test 從坐標重算
    // t 攤平；az、p、u、oy 鏡頭；ct 剪開；l1、l12 長度；dk 底面、dc 移到圓心；on、rl 滾一圈；wh 整個圓；dg 角度；tk 半徑分 4 段；ar 四份的面積；sl 切開排成一排、rc 長方形；nb 面積；k2 第二個圓錐、a2 它的鏡頭
    v0: { c: 0, t: 0, az: 110, p: 0.38, u: 26, oy: 330, ct: 0, l1: 0, l12: 0, dk: 1, dc: 0, rl: 0, on: 0, wh: 0, dg: 0, tk: 0, ar: 0, sl: 0, rc: 0, nb: 0, k2: 0, a2: 1, q1: 0, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0, q9: 0 },
    steps: [
      { t: '圓錐帽的底面半徑是 3，尖端到底邊的斜線是 12，這條斜線叫母線。沿著母線剪開。', v: { c: 1, az: 205, ct: 1, l1: 1, q1: 1 }, ms: 2600 },
      { t: '慢慢攤平，看起來是一個扇形。扇形的半徑就是母線 12，不是底面半徑 3。', v: { t: 1, az: 360, p: 1, u: 19.5, oy: 26, l1: 0, l12: 1, q1: 0, q2: 1 }, ms: 4500 },
      { t: '扇形的弧，本來就貼著底面圓周。拿圓周沿著弧滾一圈，剛好滾完，所以弧長＝2×π×3＝6π。', v: { on: 1, rl: 1, q2: 0, q3: 1 }, ms: 4500, lin: ['rl'] },
      { t: '半徑 12 的整個圓，一圈是 2×π×12＝24π。6π 是它的 [[1/4]]，所以扇形是 360÷4＝90 度。', v: { on: 0, dk: 0, l12: 0, wh: 1, dg: 1, q3: 0, q4: 1 }, ms: 3200 },
      { t: '寫成算式：360×[[底面半徑/母線]]＝360×[[3/12]]＝90 度。3 是 12 的 [[1/4]]，扇形就是整個圓的 [[1/4]]。', v: { dk: 1, dc: 1, tk: 1, q4: 0, q5: 1 }, ms: 1800 },
      { t: '側面積也是整個圓的 [[1/4]]：π×12×12÷4＝36π。剛好等於 π×3×12，就是 π×底面半徑×母線。', v: { dk: 0, tk: 0, dg: 0, ar: 1, q5: 0, q6: 1 }, ms: 2400 },
      { t: '小心，圓周 6π×母線 12＝72π 是長方形，圓柱的側面才這樣算。扇形切開排好，只填滿一半。', v: { wh: 0, ar: 0, u: 19, oy: 90, sl: 1, rc: 1, q6: 0, q7: 1 }, ms: 3600 },
      { t: '側面 36π，加上底面 π×3×3＝9π，全部是 45π。', v: { sl: 0, rc: 0, u: 19.5, oy: 26, dc: 0, dk: 1, nb: 1, q7: 0, q8: 1 }, ms: 2800 },
      { t: '只給高的時候，先算母線。底面半徑 3、高 4，母線是 √{3^{2}＋4^{2}}＝5，側面是 π×3×5＝15π，不是 12π。', v: { c: 0, nb: 0, k2: 1, a2: 0.3, q8: 0, q9: 1 }, ms: 2400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), X = 526, T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, a, b, size) => h.rect(X - 106, y, 212, 50, { fill: a, c: b, rx: 10 }) + T(X, y + 35, s, size || 26);
      let s = '';
      // 圓錐面（攤到一半也行）：一條一條由後往前畫，外面橘、裡面藍；cut＝沿母線剪到哪裡
      const cone = (V, r, l, t, cut) => {
        const Q = sheet(r, l, t), top = V.P(Q.top), rim = Q.rim.map(V.P), see = Q.nor.map(n => dot(n, V.e) > 1e-6), mid = i => dot(V.e, Q.rim[i]) + dot(V.e, Q.rim[i + 1]);
        let g = see.map((_, i) => i).sort((a, b) => mid(a) - mid(b)).map(i => {
          const f = see[i] ? C.priL : C.blueL, open = t > 0.01;
          return h.poly([top, rim[i], rim[i + 1]], { fill: f, c: f, w: 1.2 }) + h.seg(rim[i], rim[i + 1], { w: 3 }) + (open && (i === 0 || i === N - 1) ? h.seg(top, rim[i ? N : 0], { c: C.no, w: 4 }) : '');
        }).join('') + rim.slice(0, N).map((p, i) => see[i] !== see[(i + N - 1) % N] && (i || t <= 0.01) ? h.seg(top, p, { w: 2.5 }) : '').join('');   // 輪廓線最後畫，才不會被旁邊的面蓋掉一半
        if (cut > 0.01 && t <= 0.01) { const p = h.mix(top, rim[0], cut); g += h.seg(top, p, { c: C.no, w: 5 }) + h.circ(p[0], p[1], 7, { fill: C.no }); }
        return g;
      };
      const ring = (V, r, yz, o) => h.poly(Array.from({ length: 48 }, (_, i) => { const b = i * PI / 24; return V.P([r * Math.cos(b), ...yz(r * Math.sin(b))]); }), o), flat = y => [y, 0], ox = 205;

      const c = late(v.c);
      if (c > 0.01) {
        const mv = c1(v.wh * 2), fan = c1(v.wh * 2 - 1), sl = c1(v.sl * 1.6 - 0.6), u = h.lerp(v.u, 15, mv), A = [ox, h.lerp(v.oy, 200, mv)], V = view(ox, A[1], u, v.az, v.p),   // 整個圓：先縮小移到中間（mv），再張開（fan）
          Q = sheet(R, L, v.t), dir = (r, d, o = A) => [o[0] + r * u * Math.cos(d * PI / 180), o[1] + r * u * Math.sin(d * PI / 180)]; let g = '';
        // 底面：連在弧的中間，跟著往外翻（像門一樣繞著連接點轉半圈）；dc＝移到大圓的圓心
        const th = PI * v.t, B = dir(L + R, 90), disc = () => h.g(late(v.dk), ring(V, R, y => [Q.w - (R - y) * Math.cos(th) - v.dc * (L + R), -(R - y) * Math.sin(th)], { fill: C.okL, c: C.ink, w: 2.5 }));
        if (v.dc < 0.5) g += disc();
        if (v.t < 0.999) {
          g += cone(V, R, L, v.t, v.ct);
          const O = V.P([0, 0, 0]), E = [O[0] + R * u, O[1]], top = V.P(Q.top);
          g += h.g(c1(1 - v.t * 8), ring(V, R, flat, { c: C.ink, w: 1.8, dash: '6 5' }) + h.g(late(v.l1), h.seg(O, E, { w: 3 }) + h.circ(O[0], O[1], 5) + T(O[0] + R * u * 0.34, O[1] - 5, '3', 24) + T((top[0] + E[0]) / 2 + 30, (top[1] + E[1]) / 2, '12', 30) + T(top[0] - 68, top[1] + 86, '剪開', 24, { fill: C.no, op: late(v.ct) })));
        } else {
          g += h.g(c1(fan * 4), [90, 180, 270].map(d => h.wedge(A[0], A[1], L * u, 45 + d * fan, DEG, { fill: v.ar > 0.01 ? C.blueL : C.paper, c: C.mute, w: 2 })).join(''));
          if (sl < 0.01) g += h.wedge(A[0], A[1], L * u, 90 - DEG / 2, DEG, { fill: C.priL, c: C.ink, w: 3 });
          else {   // 切成 12 片，一片一片轉正排成一排，外面是 圓周×母線 的長方形
            const st = DEG / TEETH, wd = 2 * L * Math.sin(st * PI / 360) * u, k = sl, all = wd * TEETH, x0 = 46;
            for (let i = 0; i < TEETH; i++) { const a = h.lerp(90 + DEG / 2 - st * (i + 0.5), 90, k); g += h.wedge(h.lerp(A[0], x0 + wd * (i + 0.5), k), A[1], L * u, a - st / 2, st, { fill: C.priL, c: C.ink, w: 2 }); }
            g += h.g(c1(v.rc * 5 - 4), h.rect(x0, A[1], all, L * u, { c: C.no, w: 3.5, dash: '10 7' }) + T(23, A[1] + L * u / 2, '12', 28) + T(x0 + all / 2, A[1] + L * u + 42, '圓周 6π', 28));
          }
          g += h.g(v.l12 * (1 - c1(v.wh * 6)), T(ox - 6 * u * 0.72 - 24, A[1] + 6 * u * 0.68, '12', 30) + h.g(1 - v.dc, h.seg(B, dir(R, 0, B), { w: 3 }) + h.circ(B[0], B[1], 5) + T(B[0] + R * u / 2, B[1] - 8, '3', 28)));
          // 弧長＝圓周：圓周在弧的內側滾，滾過的地方變橘色
          if (v.on > 0.01) {
            const f = p => p.map(n => n.toFixed(1)).join(' '), arc = (o, r, a, d, q) => d > 359.9 ? h.circ(o[0], o[1], r * u, { fill: 'none', c: q, w: 7 }) : d > 0.5 ? h.path(`M${f(dir(r, a, o))}A${f([r * u, r * u])} 0 ${d > 180 ? 1 : 0} 1 ${f(dir(r, a + d, o))}`, { c: q, w: 7 }) : '';
            const d = DEG * v.rl, a = 90 + DEG / 2 - d, o = dir(L - R, a), used = d * L / R;
            g += h.g(c1(v.on * 4) * (1 - c1(v.wh * 6)), arc(A, L, a, d, C.pri) + h.circ(o[0], o[1], R * u, { fill: C.paper, op: 0.6 }) + arc(o, R, a + used, 360 - used, C.mute) + arc(o, R, a, used, C.pri) + h.circ(...dir(R, a + used, o), 7, { fill: C.no }));
          }
          g += h.g(late(v.dg), h.right(A, dir(1, 45), dir(1, 135), { s: 20 }) + T(A[0], A[1] + 118, '90°', 30));
          if (v.dc >= 0.5) g += disc();
          g += h.g(late(v.tk), h.seg(A, dir(L, 0), { w: 3 }) + h.seg(A, dir(R, 0), { c: C.pri, w: 7 }) + [1, 2, 3, 4].map(i => h.line(A[0] + i * R * u, A[1] - 8, A[0] + i * R * u, A[1] + 8, { w: 3 })).join('') + h.circ(A[0], A[1], 5) + T(A[0] + R * u / 2, A[1] - 10, '3', 26) + T(A[0] + 7.5 * u, A[1] - 16, '12', 28));
          g += h.g(fan, [90, 180, 270, 0].map((d, i) => { const q = dir(7.6, d); return h.g(c1(v.ar * 8 - 4 - i), T(q[0], q[1] + 10, '36π', 28)); }).join(''));
          g += h.g(c1(v.nb * 5 - 4), T(ox, A[1] + 7.6 * u, '36π', 34) + T(B[0], B[1] + 12, '9π', 30));
        }
        s += h.g(c, g);
      }

      // ── 第二個圓錐：只給高 ──
      const k2 = late(v.k2);
      if (k2 > 0.01) {
        const V = view(202, 292, 52, 0, v.a2), O = V.P([0, 0, 0]), E = V.P([R, 0, 0]), top = V.P([0, 0, H2]);
        s += h.g(k2, ring(V, R, flat, { fill: C.okL }) + cone(V, R, L2, 0, 0) + ring(V, R, flat, { c: C.ink, w: 1.8, dash: '6 5' })
          + h.g(c1(v.k2 * 5 - 4), h.seg(O, top, { c: C.no, w: 4, dash: '9 7' }) + h.seg(O, E, { w: 4 }) + h.right(O, E, top, { s: 18 }) + h.seg(top, E, { c: C.pri, w: 7 }) + h.circ(O[0], O[1], 5) + T(O[0] - 22, (O[1] + top[1]) / 2 + 16, '4', 30, { fill: C.no }) + T((O[0] + E[0]) / 2, O[1] + 32, '3', 30) + T((top[0] + E[0]) / 2 + 26, (top[1] + E[1]) / 2 - 6, '5', 32, { fill: C.pri })));
      }

      // ── 右邊 ──
      s += h.g(late(v.q1), T(X, 130, '底面半徑 3', 28) + T(X, 182, '母線 12', 28) + T(X, 246, '沿紅線剪開', 26, { fill: C.no }));
      s += h.g(c1(v.q2 * 5 - 4), T(X, 120, '攤開是扇形', 28) + box(146, '半徑＝母線 12', C.priL, C.pri) + T(X, 250, '不是 3', 28, { fill: C.no }));
      s += h.g(late(v.q3), T(X, 90, '滾一圈', 28) + T(X, 128, '剛好滾完整條弧', 24) + T(X, 200, '弧長＝底面圓周', 26) + box(222, '2×π×3＝6π', C.priL, C.pri, 28));
      s += h.g(late(v.q4), T(X, 62, '整個圓一圈', 26) + T(X, 100, '2×π×12＝24π', 28) + h.math(X, 180, '[[6/24]]＝[[1/4]]', { size: 30 }) + T(X, 254, '4 份裡的 1 份', 24) + box(276, '360÷4＝90 度', C.priL, C.pri));
      s += h.g(late(v.q5), T(X, 80, '扇形的角度', 28) + h.math(X, 156, '360×[[3/12]]', { size: 34 }) + box(214, '＝90 度', C.priL, C.pri, 30) + T(X, 310, '上面放底面半徑', 24) + T(X, 344, '下面放母線', 24));
      s += h.g(late(v.q6), T(X, 62, '整個圓', 26) + T(X, 100, 'π×12×12＝144π', 26) + box(130, '144π÷4＝36π', C.priL, C.pri) + T(X, 236, '也等於', 24) + box(256, 'π×3×12＝36π', C.okL, C.ok) + T(X, 344, 'π×底面半徑×母線', 24));
      s += h.g(late(v.q7), box(70, '✗ 6π×12＝72π', C.noL, C.no) + T(X, 158, '這是紅色長方形', 26, { fill: C.no }) + T(X, 220, '一片一片尖尖的', 24) + T(X, 254, '只填滿一半', 26) + box(280, '72π÷2＝36π', C.okL, C.ok));
      s += h.g(late(v.q8), T(X, 100, '側面　36π', 28) + T(X, 148, '底面　9π', 28) + box(180, '36π＋9π＝45π', C.okL, C.ok) + T(X, 270, '別忘了底面', 24));
      s += h.g(late(v.q9), T(X, 56, '先算母線', 26) + h.math(X, 108, '√{3^{2}＋4^{2}}＝5', { size: 30 }) + T(X, 168, '側面積', 26) + box(186, 'π×3×5＝15π', C.okL, C.ok) + T(X, 284, '把高當成母線', 24, { fill: C.no }) + box(302, '✗ π×3×4＝12π', C.noL, C.no));
      return s;
    },
    prac: [
      { q: '圓錐的底面半徑 2、母線 6。側面攤開的扇形是幾度？', calc: { f: 'deg', r: 2, l: 6 }, opts: ['120 度', '60 度', '240 度'], ans: 0,
        why: '360×[[2/6]]＝120 度。60 度是把母線 6 當成直徑，用了 [[2/12]]；240 度是把底面直徑 4 當成半徑，用了 [[4/6]]。' },
      { q: '圓錐的底面半徑 5、母線 8。表面積是多少？', calc: { f: 'all', r: 5, l: 8 }, opts: ['40π', '105π', '65π'], ans: 2,
        why: '側面 π×5×8＝40π，底面 π×5×5＝25π，全部 65π。40π 是忘了加底面；105π 是把側面當成長方形，10π×8＝80π，多了一倍。' },
      { q: '圓錐的底面半徑 6、高 8。側面積是幾 π？只填 π 前面的數字。', calc: { f: 'side', r: 6, h: 8 }, fields: [{ suf: 'π' }], ans: [60],
        why: '先算母線：6^{2}＋8^{2}＝100，母線是 10，側面 π×6×10＝60π。寫 48 是把高 8 當成母線；寫 120 是把側面當成長方形，12π×10，要再除以 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DV = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
