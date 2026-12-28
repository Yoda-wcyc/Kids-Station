/* anim/DV.js — 🎬 DV 圓錐展開（九下 3）：底面半徑 3、母線 12，沿母線剪開攤平是 90 度的扇形；弧長＝底面圓周 6π，側面 36π，全部 45π。只給高 4 時先算母線 5。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：底面綠、側面藍、母線橘、圓周紫；攤平照真的曲面算，跟 DU 同一種角度和明暗。 */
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
    id: 'DV', title: '圓錐：攤開是一個扇形', icon: '🍦', H: 390, look: 2,
    key: { r: R, l: L, h2: H2, l2: L2, deg: DEG, arc: 2 * R, full: 2 * L, side: R * L, base: R * R, all: R * L + R * R, bad: 2 * R * L, side2: R * L2, bad2: R * H2, N, TEETH, sheet },   // 有 π 的只記 π 前面的數；test 從坐標重算
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '圓錐帽的底面半徑是 3，尖端到底邊的斜線是 12，這條斜線叫母線。沿著母線剪開。', v: { p: 1 }, ms: 3600, lin: ['p'] },
      { t: '慢慢攤平，看起來是一個扇形。扇形的半徑就是母線 12，不是底面半徑 3。', v: { p: 2 }, ms: 4500, lin: ['p'] },
      { t: '扇形的弧，本來就貼著底面圓周。拿圓周沿著弧滾一圈，剛好滾完，所以弧長＝2×π×3＝6π。', v: { p: 3 }, ms: 4800, lin: ['p'] },
      { t: '半徑 12 的整個圓，一圈是 2×π×12＝24π。6π 是它的 [[1/4]]，所以扇形是 360÷4＝90 度。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '寫成算式：360×[[底面半徑/母線]]＝360×[[3/12]]＝90 度。3 是 12 的 [[1/4]]，扇形就是整個圓的 [[1/4]]。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '側面積也是整個圓的 [[1/4]]：π×12×12÷4＝36π。剛好等於 π×3×12，就是 π×底面半徑×母線。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '小心，圓周 6π×母線 12＝72π 是長方形，圓柱的側面才這樣算。扇形切開排好，只填滿一半。', v: { p: 7 }, ms: 4800, lin: ['p'] },
      { t: '側面 36π，加上底面 π×3×3＝9π，全部是 45π。', v: { p: 8 }, ms: 4200, lin: ['p'] },
      { t: '只給高的時候，先算母線。底面半徑 3、高 4，母線是 √{3^{2}＋4^{2}}＝5，側面是 π×3×5＝15π，不是 12π。', v: { p: 9 }, ms: 4400, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, p = v.p, X = 522, pr = (n, a, b) => h.clamp01((p - n + 1 - a) / (b - a)), E = (n, a, b) => { const t = pr(n, a, b); return t * t * (3 - 2 * t); };   // 第 n 步裡 a～b 這段時間的進度；E＝慢進慢出
      const n0 = Math.max(1, Math.ceil(p)), only = n => n >= S.steps.length ? 1 : 1 - pr(n + 1, 0, 150 / S.steps[n].ms);   // 第 n 步的東西，下一步一開始就退場
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.text(0, size * 0.36, s, { size, fill })), popM = (x, y, k, s, size, fill) => h.pop(x, y, k, h.math(0, size * 0.36, s, { size, fill })), col = (n, y, a, s, size, fill) => h.g(only(n), pop(X, y, pr(n, a, a + 0.1), s, size, fill));
      let s = h.band(-100, K.purL);

      // 圓錐面（攤到一半也行）：一條一條由後往前畫，外面藍（越側越深）、裡面白；輪廓線最後畫
      const cone = (V, r, l, t) => {
        const Q = sheet(r, l, t), top = V.P(Q.top), rim = Q.rim.map(V.P), see = Q.nor.map(n => dot(n, V.e)), out = see.map(x => x > 1e-6), mid = i => dot(V.e, Q.rim[i]) + dot(V.e, Q.rim[i + 1]);
        return see.map((_, i) => i).sort((a, b) => mid(a) - mid(b)).map(i => { const q = [top, rim[i], rim[i + 1]], f = out[i] ? K.blueL : K.paper; return h.poly(q, { fill: f, c: f, w: 1.2 }) + (out[i] ? h.poly(q, { fill: K.blue, op: 0.3 * (1 - see[i]) }) : '') + h.seg(rim[i], rim[i + 1], { w: 4 }); }).join('')
          + rim.slice(0, N).map((q, i) => out[i] !== out[(i + N - 1) % N] && (i || t <= 0.001) ? h.seg(top, q, { w: 4 }) : '').join('') + (t > 0.001 ? [0, N].map(i => h.seg(top, rim[i], { c: K.pri, w: 7 })).join('') : '');
      };
      const ring = (V, r, yz, o) => h.poly(Array.from({ length: 48 }, (_, i) => { const b = i * PI / 24; return V.P([r * Math.cos(b), ...yz(r * Math.sin(b))]); }), o), flat = y => [y, 0];

      if (n0 < 9 || only(8) > 0) {
        // t 攤平；wh 縮小、放到整個圓的中間；k 切成 12 片排成一排
        const t = E(2, 0.02, 0.66), wh = n0 < 4 ? 0 : E(4, 0.02, 0.2), k = n0 < 7 ? 0 : n0 === 7 ? E(7, 0.03, 0.34) : 1 - E(8, 0.03, 0.36), net = n0 > 7;
        const u = h.lerp(h.lerp(28, 20.5, h.clamp01(t * 2)), net ? 20.5 : 15.3, wh), A = [h.lerp(195, net ? 195 : 200, wh), h.lerp(h.lerp(335, 12, t), net ? 12 : 195, wh)], Q = sheet(R, L, t), az = h.lerp(115, 0, n0 === 2 ? E(2, 0.02, 0.5) : t), el = h.lerp(0.35, 1, t);
        if (t > 0 && t < 1) { const q = Q.rim.map(q => view(A[0], A[1], u, az, el).P(q)); A[0] += Math.max(0, 14 - Math.min(...q.map(z => z[0]))); A[1] -= Math.max(0, Math.max(...q.map(z => z[1])) - 374); }   // 攤到一半會甩出去：整個讓一點，不要跑出畫面
        const V = view(A[0], A[1], u, az, el), dir = (r, d, o = A) => [o[0] + r * u * Math.cos(d * PI / 180), o[1] + r * u * Math.sin(d * PI / 180)], a0 = 90 - DEG / 2, a1 = 90 + DEG / 2; let g = '';
        // 底面：展開時先收在扇形下面，攤平後才往下滑出來，貼著弧的中間
        const disc = op => { const B = dir(L + R - 2 * R * (1 - E(2, 0.66, 0.8)), 90); return h.circ(B[0], B[1], R * u, { fill: K.okL, c: K.ink, w: 4, op }); };
        if (n0 < 5 && t >= 1) g += disc(only(3));
        if (t < 1) {
          // 立著的圓錐：看不到的底邊虛線、半徑、母線，再沿著母線剪一刀
          const O = V.P([0, 0, 0]), top = V.P(Q.top), rim = V.P(Q.rim[0]), W = V.P([0, R, 0]), m = h.mix(rim, top, 0.5), ct = E(1, 0.56, 0.9), tip = h.mix(top, rim, ct);
          g += cone(V, R, L, t);
          g += h.g(only(1), ring(V, R, flat, { c: K.ink, w: 3, dash: '9 8' }) + (pr(1, 0.03, 0.18) > 0 ? h.seg(O, h.mix(O, W, E(1, 0.03, 0.18)), { c: K.ok, w: 8 }) : '') + h.circ(O[0], O[1], 6) + pop(h.mix(O, W, 0.5)[0], O[1] - 54, pr(1, 0.14, 0.24), '3', 40, K.ok)
            + (pr(1, 0.28, 0.46) > 0 ? h.seg(top, h.mix(top, rim, E(1, 0.28, 0.46)), { c: K.pri, w: 9 }) : '') + pop(m[0] + 38, m[1] - 8, pr(1, 0.42, 0.52), '12', 42, K.pri)
            + (ct > 0 ? h.seg(top, tip, { c: K.ink, w: 13 }) + h.seg(top, tip, { c: K.paper, w: 6 }) : '') + h.g(pr(1, 0.54, 0.57) * (1 - pr(1, 0.93, 0.97)), h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: K.paper, c: K.ink, w: 3 }) + h.rect(-13, -94, 20, 42, { fill: K.pur, c: K.ink, w: 3, rx: 6 }), `translate(${tip[0].toFixed(1)} ${tip[1].toFixed(1)}) rotate(-75)`));
        } else {
          const sec = (d, o) => h.wedge(A[0], A[1], L * u, d, DEG, o), dim = n0 === 5 || n0 === 6 ? 1 - 0.4 * pr(5, 0.02, 0.1) * only(5) : 1;
          // 整個圓：同樣的扇形一個接一個轉過去，一共 4 個
          if (n0 > 3 && n0 < 8) g += h.g(only(6) * dim, [1, 2, 3].map(i => { const e = E(4, 0.12 + i * 0.09, 0.21 + i * 0.09); return e > 0 ? sec(a0 + 90 * (i - 1 + e), { fill: n0 > 5 && pr(6, 0.02, 0.1) >= 1 ? K.blueL : K.paper, c: K.ink, w: 3 }) : ''; }).join(''));
          if (k < 0.001) g += sec(a0, { fill: K.blueL, c: K.ink, w: 4 });
          else {
            // 切成 12 片，一片一片轉正排成一排；外面是 圓周×母線 的長方形，另外一半用紅色的填滿
            const uu = h.lerp(u, 19, k), st = DEG / TEETH, wd = 2 * L * Math.sin(st * PI / 360) * uu, all = wd * TEETH, x0 = 60, y0 = h.lerp(A[1], 62, k), old = only(7);
            for (let i = 0; i < TEETH; i++) { const a = h.lerp(a1 - st * (i + 0.5), 90, k); g += h.wedge(h.lerp(A[0], x0 + wd * (i + 0.5), k), y0, L * uu, a - st / 2, st, { fill: K.blueL, c: K.blue, w: h.lerp(0.8, 2.5, k) }); }
            if (n0 === 7 || old > 0) {
              for (let j = 0; j <= TEETH; j++) { const q = pr(7, 0.58 + j * 0.015, 0.62 + j * 0.015), l = j ? st / 2 : 0, r = j < TEETH ? st / 2 : 0; g += h.wedge(x0 + wd * j, y0 + L * uu, L * uu, -90 - l, l + r, { fill: K.noL, c: K.no, w: 2, op: q * old }); }
              g += h.g(old, h.rect(x0, y0, all, L * uu, { c: K.no, w: 6, dash: '14 11', op: pr(7, 0.36, 0.44) }) + pop(32, y0 + L * uu / 2, pr(7, 0.4, 0.48), '12', 40, K.pri) + pop(x0 + all / 2, y0 + L * uu + 38, pr(7, 0.4, 0.48), '6π', 42, K.pur));
            }
          }
          // 母線（橘）、底面半徑（綠）
          if (n0 < 5) g += h.g(only(3), [a0, a1].map(d => h.seg(A, dir(L, d), { c: K.pri, w: 7 })).join('')) + h.g(only(2), pop(dir(6.2, a1)[0] - 46, dir(6.2, a1)[1] - 6, pr(2, 0.76, 0.84), '12', 42, K.pri) + pop(A[0], A[1] + 7.6 * u, pr(2, 0.66, 0.74), '扇形', 46, K.blue));
          if (n0 < 4) { const B = dir(L + R, 90); g += h.g(pr(2, 0.86, 0.92) * only(2), h.seg(B, dir(R, 0, B), { c: K.ok, w: 7 }) + h.circ(B[0], B[1], 6)) + h.g(only(2), pop(B[0] + R * u / 2, B[1] - 26, pr(2, 0.88, 0.96), '3', 36, K.ok)); }
          // 第 3 步：底面圓周的分身移到弧的左端，沿著弧的內側滾；滾過的地方變紫色
          if (n0 === 3 || n0 === 4) {
            const f = q => q.map(n => n.toFixed(1)).join(' '), arc = (o, r, a, d, c) => d > 359.9 ? h.circ(o[0], o[1], r * u, { fill: 'none', c, w: 9 }) : d > 0.5 ? h.path(`M${f(dir(r, a, o))}A${f([r * u, r * u])} 0 ${d > 180 ? 1 : 0} 1 ${f(dir(r, a + d, o))}`, { c, w: 9 }) : '';
            const d = DEG * pr(3, 0.22, 0.76), a = a1 - d, go = E(3, 0.03, 0.18), o = h.mix(dir(L + R, 90), dir(L - R, a), go), used = d * L / R;
            g += arc(A, L, a, d, K.pur) + h.g(only(3) * pr(3, 0, 0.03), h.circ(o[0], o[1], R * u, { fill: K.okL, c: K.ink, w: 5 }) + arc(o, R, a + used, 360 - used, K.mute) + arc(o, R, a, used, K.pur) + h.circ(...dir(R, a + used, o), 9, { fill: K.pri, c: K.ink, w: 3 }));
          }
          if (n0 === 5 || n0 === 6) { const q = [dir(L, a1), dir(L, a0)].map(x => x.map(n => n.toFixed(1)).join(' ')); g += h.g(only(4), h.path(`M${q[0]}A${L * u} ${L * u} 0 0 0 ${q[1]}`, { c: K.pur, w: 9 })); }
          if (n0 > 3 && n0 < 7) g += h.g(only(5), h.right(A, dir(1, a0), dir(1, a1), { s: 22, w: 4, op: pr(4, 0.86, 0.92) * (n0 > 4 ? only(4) : 1) }) + pop(A[0], A[1] + 5.4 * u, pr(4, 0.86, 0.96), '90°', 42)) + h.g(only(4), pop(A[0], A[1] + 10.3 * u, pr(4, 0.2, 0.28), '6π', 40, K.pur));
          // 第 5 步：底面移到圓心，半徑 3 沿著母線量，量 4 次剛好 12
          if (n0 === 5 || n0 === 6) {
            const q = i => dir(R * i, a0), hop = i => E(5, 0.2 + i * 0.09, 0.27 + i * 0.09), m = dir(6, a1), w = dir(L, a0);
            g += h.g(only(5), h.pop(A[0], A[1], pr(5, 0.03, 0.12), h.circ(0, 0, R * u, { fill: K.okL, c: K.ink, w: 4 })) + h.seg(A, dir(L, a1), { c: K.pri, w: 8, op: pr(5, 0.1, 0.16) }) + pop(m[0] - 42, m[1] - 8, pr(5, 0.12, 0.2), '12', 40, K.pri)
              + [0, 1, 2, 3].map(i => { const e = hop(i); return e > 0 ? h.seg(q(i), h.mix(q(i), q(i + 1), e), { c: K.ok, w: 9 }) + h.circ(...q(i), 6) + (e >= 1 ? h.circ(...q(i + 1), 6) : '') + pop(q(i + 0.5)[0] + (i ? 24 : 4), q(i + 0.5)[1] - (i ? 20 : 28), pr(5, 0.25 + i * 0.09, 0.31 + i * 0.09), '3', 34, K.ok) : ''; }).join(''));
          }
          // 第 6 步：4 份的面積都一樣
          if (n0 === 6 || n0 === 7) g += h.g(only(6), [90, 180, 270, 0].map((d, i) => { const q = dir(7.6, d); return pop(q[0], q[1], pr(6, 0.36 + i * 0.05, 0.44 + i * 0.05), '36π', 40, K.blue); }).join(''));
          // 第 8 步：扇形合回去，底面從旁邊滾回來
          if (net) { const e = E(8, 0.42, 0.6), B = [h.lerp(-80, A[0], e), dir(L + R, 90)[1]]; g += pop(A[0], A[1] + 7.6 * u, pr(8, 0.36, 0.46), '36π', 52, K.blue) + (e > 0 ? h.circ(B[0], B[1], R * u, { fill: K.okL, c: K.ink, w: 4 }) : '') + pop(B[0], B[1], pr(8, 0.6, 0.7), '9π', 46, K.ok); }
        }
        s += h.g(n0 > 8 ? only(8) : 1, g);
      }

      // ── 第二個圓錐：只給高 ── 從正上方轉下來看，裡面有直角三角形
      if (n0 === 9) {
        const e = E(9, 0.03, 0.26), V = view(200, h.lerp(195, 292, e), h.lerp(54, 56, e), 0, h.lerp(1, 0.35, e)), O = V.P([0, 0, 0]), T = V.P([R, 0, 0]), top = V.P([0, 0, H2]), m = h.mix(T, top, 0.5), y = E(9, 0.32, 0.42), z = E(9, 0.5, 0.6);
        s += h.g(pr(9, 0.01, 0.035), cone(V, R, L2, 0) + ring(V, R, flat, { c: K.ink, w: 3, dash: '9 8' })
          + h.poly([O, T, top], { fill: K.priL, op: 0.9 * pr(9, 0.4, 0.48) }) + (e > 0 ? h.seg(O, h.mix(O, T, e), { c: K.ok, w: 8 }) : '') + (y > 0 ? h.seg(O, h.mix(O, top, y), { c: K.pur, w: 8 }) + h.right(O, T, top, { s: 22, w: 3.5, op: y }) : '') + (z > 0 ? h.seg(T, h.mix(T, top, z), { c: K.pri, w: 9 }) : '') + h.circ(O[0], O[1], 6)
          + pop((O[0] + T[0]) / 2, O[1] + 26, pr(9, 0.24, 0.32), '3', 40, K.ok) + pop(O[0] - 26, h.lerp(O[1], top[1], 0.4), pr(9, 0.38, 0.46), '4', 42, K.pur) + pop(m[0] + 32, m[1] - 14, pr(9, 0.56, 0.64), '5', 46, K.pri));
      }

      // ── 右邊 ──
      s += col(1, 96, 0.16, '底面半徑 3', 38, K.ok) + col(1, 158, 0.44, '母線 12', 44, K.pri) + col(1, 238, 0.6, '沿母線剪開', 40);
      s += col(2, 110, 0.7, '攤開是扇形', 40, K.blue) + col(2, 178, 0.8, '半徑＝12', 44, K.pri) + col(2, 240, 0.9, '不是 3', 40, K.ok);
      s += col(3, 96, 0.76, '剛好滾完', 40) + col(3, 164, 0.82, '弧長', 42, K.pur) + col(3, 220, 0.86, '＝2×π×3', 42, K.pur) + col(3, 276, 0.9, '＝6π', 48, K.pur);
      s += col(4, 64, 0.48, '整圈 24π', 44) + h.g(only(4), popM(X, 158, pr(4, 0.6, 0.7), '6π 是 [[1/4]]', 42, K.pur)) + col(4, 258, 0.76, '360÷4', 44) + col(4, 314, 0.86, '＝90 度', 46);
      if (n0 === 5 || n0 === 6) s += h.g(only(5), popM(X, 78, pr(5, 0.04, 0.14), '360×[[底面半徑/母線]]', 32) + popM(X, 196, pr(5, 0.6, 0.7), '＝360×[[3/12]]', 40) + pop(X, 292, pr(5, 0.82, 0.92), '＝90 度', 46));
      s += col(6, 84, 0.12, 'π×12×12÷4', 33) + col(6, 140, 0.3, '＝36π', 48, K.blue) + col(6, 238, 0.66, 'π×3×12', 42) + col(6, 294, 0.78, '＝36π', 48, K.blue);
      s += h.g(only(7), [[58, 0.42, '6π×12＝72π', 33], [108, 0.48, '是長方形', 38], [168, 0.54, '側面 72π ✗', 38, K.no], [252, 0.8, '只填滿一半', 38, K.blue], [308, 0.88, '72π÷2＝36π', 33, K.blue]].map(([y, a, t, z, c]) => pop(530, y, pr(7, a, a + 0.1), t, z, c)).join(''));
      s += col(8, 90, 0.4, '側面 36π', 42, K.blue) + col(8, 152, 0.64, '底面 9π', 42, K.ok) + col(8, 238, 0.74, '36π＋9π', 42) + col(8, 298, 0.84, '＝45π', 52);
      if (n0 === 9) s += popM(X, 64, pr(9, 0.46, 0.56), '√{3^{2}＋4^{2}}', 42) + pop(X, 122, pr(9, 0.58, 0.66), '＝5', 44, K.pri) + pop(X, 202, pr(9, 0.68, 0.76), 'π×3×5', 42) + pop(X, 256, pr(9, 0.76, 0.84), '＝15π', 48, K.blue) + pop(X, 330, pr(9, 0.88, 0.97), '不是 12π', 42, K.no);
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
