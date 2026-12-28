/* anim/DT.js — 🎬 DT 空間的線（九下 3）：長方體 12 條稜跟 AB 比，平行 3、相交 4、歪斜 4；轉一下才看出 AB 和 CG 沒碰到；線和平面垂直、平行；正四面體歪斜的只有 1 條。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：同一個長方體從頭用到尾，AB 永遠橘色；平行藍、相交綠、歪斜紫。 */
(function (G) {
  'use strict';
  // 長方體 ABCD-EFGH：上面 ABCD、底面 EFGH，A 在 E 的正上方。x 往右、y 往我們這邊、z 往上
  const BOX = { A: [-2.5, 2, 4], B: [2.5, 2, 4], C: [2.5, -2, 4], D: [-2.5, -2, 4], E: [-2.5, 2, 0], F: [2.5, 2, 0], G: [2.5, -2, 0], H: [-2.5, -2, 0] };
  const BF = ['ABCD', 'EFGH', 'ABFE', 'BCGF', 'CDHG', 'DAEH'], EDGE = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
  const PAR = ['DC', 'EF', 'HG'], MEET = ['AD', 'AE', 'BC', 'BF'], SKEW = ['CG', 'DH', 'EH', 'FG'], UP = ['AE', 'BF', 'CG', 'DH'], RING = ['AB', 'BC', 'CD', 'DA'];
  const TS = 5, TR = TS / Math.sqrt(3), TET = { P: [0, 0, TS * Math.sqrt(2 / 3)] };   // 正四面體，稜長 5
  ['Q', 'R', 'S'].forEach((k, i) => { const a = i * 2 * Math.PI / 3; TET[k] = [TR * Math.cos(a), TR * Math.sin(a), 0]; });
  const TF = ['QRS', 'PQR', 'PRS', 'PSQ'], TE = ['PQ', 'PR', 'PS', 'QR', 'RS', 'SQ'];

  // 真的轉動：az＝繞直軸轉幾度、p＝從多高看（0＝正側面、1＝正上方）；e＝朝我們這邊的方向，用來分看得到的面。DU、DV 也用這一個
  const view = (ox, oy, u, az, p) => { const a = az * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), q = Math.sqrt(1 - p * p); return { P: ([x, y, z]) => [ox + (x * c - y * s) * u, oy + ((x * s + y * c) * p - z * q) * u], e: [s * q, c * q, p] }; };
  const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // 每個面朝我們多少（大於 0＝看得到）；一條稜兩邊的面都看不到＝看不到的稜，畫虛線
  const facing = (V, pt, F) => { const K = Object.values(pt), m = [0, 1, 2].map(i => K.reduce((t, p) => t + p[i], 0) / K.length), L = Math.hypot(...V.e); return F.map(f => { const a = pt[f[0]], n = cross(sub(pt[f[1]], a), sub(pt[f[2]], a)); return dot(n, V.e) * Math.sign(dot(n, sub(a, m))) / Math.hypot(...n) / L; }); };

  const S = {
    id: 'DT', title: '空間的線：平行、相交、歪斜', icon: '🧊', H: 386, look: 2,
    key: { BOX, EDGE, PAR, MEET, SKEW, UP, RING, TET, TE, view },   // test 用坐標重新分類
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '長方體有 12 條稜，稜就是兩個面交接的那條邊。先拿橘色的 AB，跟其他 11 條比。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '把 AB 平平移過去，剛好疊上 3 條稜。方向一樣、永遠不會碰到，這叫平行。', v: { p: 2 }, ms: 4200, lin: ['p'] },
      { t: '有 4 條稜碰到 AB：2 條碰在 A，2 條碰在 B。這叫相交，而且都是垂直。', v: { p: 3 }, ms: 3600, lin: ['p'] },
      { t: '剩下 4 條，其中一條是 CG。圖上它跟 AB 交叉了，那就是相交嗎？', v: { p: 4 }, ms: 2600, lin: ['p'] },
      { t: '把長方體轉一下。看起來 AB 在前、CG 在後，中間隔著 BC，根本沒有碰到。', v: { p: 5 }, ms: 4400, lin: ['p'] },
      { t: 'AB 在前面那一面、CG 在後面那一面，延長也碰不到，那是平行嗎？一橫一直，方向不同；不相交也不平行，就叫歪斜，有 4 條。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '在同一個平面上，兩條線不平行，延長就會碰到；不相交的，就是平行。到了空間，才會有歪斜。', v: { p: 7 }, ms: 4400, lin: ['p'] },
      { t: '換看線和平面。BF 跟底面上的 EF、FG 都垂直，這兩條又相交，所以 BF 垂直底面；直立的 4 條都是。', v: { p: 8 }, ms: 4400, lin: ['p'] },
      { t: '上面那一圈 4 條稜，到底面都一樣遠，怎麼延長都碰不到底面。這叫線和平面平行。', v: { p: 9 }, ms: 3800, lin: ['p'] },
      { t: '再看正四面體，4 個面都是正三角形，有 6 條稜。跟橘色那條碰在一起的有 4 條，歪斜的只有對面 1 條。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, p = v.p, X = 522, pr = (n, a, b) => h.clamp01((p - n + 1 - a) / (b - a)), E = (n, a, b) => { const t = pr(n, a, b); return t * t * (3 - 2 * t); };   // 第 n 步裡 a～b 這段時間的進度；E＝慢進慢出
      const n0 = Math.max(1, Math.ceil(p)), only = n => n >= S.steps.length ? 1 : 1 - pr(n + 1, 0, 150 / S.steps[n].ms);   // 第 n 步的東西，下一步一開始就退場
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.text(0, size * 0.36, s, { size, fill })), col = (n, y, a, s, size, fill) => h.g(only(n), pop(X, y, pr(n, a, a + 0.1), s, size, fill));
      let s = h.band(-100, K.purL);

      // 立體圖：看得到的面淡藍（越側越深）、看不到的稜虛線。hi＝要強調的稜 [兩點, 顏色, op, 畫到多長]；nw(i)＝第 i 條稜多粗
      const body = (V, pt, F, L, hi, base, nw) => {
        const f = facing(V, pt, F), P = q => V.P(pt[q]), hid = e => !F.some((x, i) => f[i] > 1e-6 && x.includes(e[0]) && x.includes(e[1])); let g = base || '';
        F.forEach((x, i) => { if (f[i] > 1e-6) { const q = [...x].map(P); g += h.poly(q, { fill: K.blueL, op: 0.75 }) + h.poly(q, { fill: K.blue, op: 0.3 * (1 - f[i]) }); } });
        L.forEach((e, i) => { g += h.seg(P(e[0]), P(e[1]), hid(e) ? { w: 3, dash: '9 8' } : { w: nw ? nw(i) : 4 }); });
        hi.forEach(([e, c, op, k = 1]) => { const a = P(e[0]); if (k > 0) g += h.seg(a, h.mix(a, P(e[1]), k), { c, w: 9, op, dash: hid(e) ? '13 12' : '' }); });
        return g;
      };

      // ── 長方體 ──（第 7 步鏡頭抬高，只留上面那一面）
      const up = n0 === 7 ? E(7, 0.05, 0.28) : n0 === 8 ? 1 - E(8, 0, 0.18) : 0, az = h.lerp(n0 < 5 ? -30 : n0 === 5 ? h.lerp(-30, 35, E(5, 0.02, 0.58)) : 35, -14, up);
      const V = view(h.lerp(205, 320, up), h.lerp(287, 293, up), 50, az, h.lerp(0.35, 0.7, up)), P = k => V.P(BOX[k]);
      const bx = n0 === 7 ? 1 - pr(7, 0, 0.05) : n0 === 8 ? pr(8, 0.17, 0.24) : n0 === 10 ? only(9) : 1;
      if (bx > 0.01) {
        const hi = [], put = (L, c, op, k) => { if (op > 0.01) L.forEach((e, i) => hi.push([e, c, op, k ? k(i) : 1])); };
        if (n0 === 2 || n0 === 3) ['DC', 'HG', 'EF'].forEach((e, i) => put([e], K.blue, only(2) * (pr(2, 0.24 + i * 0.28, 0.25 + i * 0.28))));
        if (n0 === 3 || n0 === 4) put(MEET, K.ok, only(3), i => E(3, [0.04, 0.16, 0.42, 0.54][i], [0.16, 0.28, 0.54, 0.66][i]));
        if (n0 > 3 && n0 < 8) put(['CG'], K.pur, 1, () => E(4, 0.03, 0.3));
        if (n0 === 6 || n0 === 7) put(['DH', 'EH', 'FG'], K.pur, 1, i => E(6, 0.36 + i * 0.1, 0.46 + i * 0.1));
        if (n0 === 8 || n0 === 9) { put(['FE', 'FG'], K.ink, only(8), () => E(8, 0.3, 0.42)); put(['BF', 'AE', 'CG', 'DH'], K.pri, only(8), i => i ? E(8, 0.7 + i * 0.05, 0.8 + i * 0.05) : E(8, 0.46, 0.56)); }
        if (n0 === 6 || n0 === 7) { put(['DC', 'EF', 'HG'], K.blue, pr(6, 0.72, 0.8)); put(MEET, K.ok, pr(6, 0.8, 0.88)); }
        if (n0 > 8) put(RING, K.pri, pr(9, 0.03, 0.12));
        if (n0 < 7) put(['AB'], K.pri, pr(1, 0.62, 0.7));
        const base = h.poly([...'EFGH'].map(P), { fill: K.priL, op: n0 > 7 ? pr(8, 0.24, 0.32) : 0 });
        let g = body(V, BOX, BF, EDGE, hi, base, i => n0 > 1 ? 4 : i < 12 * pr(1, 0.02, 0.5) ? 6 : 3);
        // 第 2 步：AB 的分身平平移過去，疊上 DC、HG、EF，一次移一段
        if (n0 === 2) { const way = ['AB', 'DC', 'HG', 'EF'], i = pr(2, 0.24, 0.25) + pr(2, 0.52, 0.53), a = 0.04 + 0.28 * i, m = E(2, a, a + 0.2), at = j => V.P(BOX[way[i][j]].map((x, z) => h.lerp(x, BOX[way[i + 1][j]][z], m))); if (i % 1 === 0 && m > 0 && m < 1) g += h.seg(at(0), at(1), { c: K.blue, w: 9 }); }
        // 第 6 步：前面那一面先亮、換後面那一面亮，不疊在一起
        if (n0 === 6) g += h.poly([...'ABFE'].map(P), { fill: K.pri, op: 0.45 * pr(6, 0.02, 0.07) * (1 - pr(6, 0.16, 0.2)) }) + h.poly([...'CDHG'].map(P), { fill: K.pur, op: 0.45 * pr(6, 0.2, 0.25) * (1 - pr(6, 0.36, 0.4)) });
        // 直角記號：在頂點 o，沿著 oa、oc 兩條稜各走 0.6
        const sq = (o, a, c, op) => { const O = BOX[o], w = q => { const d = sub(BOX[q], O); return d.map(x => x / Math.hypot(...d) * 0.6); }, m = w(a), q = w(c), at = (i, j) => V.P(O.map((x, z) => x + m[z] * i + q[z] * j)); return h.path('M' + [at(1, 0), at(1, 1), at(0, 1)].map(z => z.map(n => n.toFixed(1)).join(' ')).join('L'), { c: K.ink, w: 3.5, op }); };
        if (n0 === 3 || n0 === 4) g += MEET.map((e, i) => sq(e[0], e[0] === 'A' ? 'B' : 'A', e[1], only(3) * pr(3, [0.16, 0.28, 0.54, 0.66][i], [0.22, 0.34, 0.6, 0.72][i]))).join('');
        if (n0 === 8 || n0 === 9) g += sq('F', 'B', 'E', only(8) * pr(8, 0.54, 0.6)) + sq('F', 'B', 'G', only(8) * pr(8, 0.54, 0.6));
        // 第 4 步：圖上的交叉點＝CG 的 x 落在 AB 上的那個高度
        if (n0 === 4 || n0 === 5) { const [a, z, c] = ['A', 'B', 'C'].map(P), k = pr(4, 0.36, 0.5); if (k > 0) g += h.circ(c[0], h.lerp(a[1], z[1], h.clamp01((c[0] - a[0]) / (z[0] - a[0]))), 26 * h.back(k), { fill: 'none', c: K.ink, w: 6, op: only(4) }); }
        // 第 5 步：中間隔著 BC
        if (n0 === 5 || n0 === 6) { const a = P('B'), z = P('C'), m = h.mix(a, z, 0.5), k = E(5, 0.62, 0.74), o = { c: K.ink, w: 7, s: 20, op: only(5) }; g += h.arrow(m, h.mix(m, a, k), o) + h.arrow(m, h.mix(m, z, k), o); }
        // 第 9 步：上面一圈往下降，四個角走一樣遠，剛好疊在底面；分身只用細虛線，粗橘的只有上面 4 條
        if (n0 > 8) { const z = 4 * (1 - E(9, 0.18, 0.62)), q = k => V.P([BOX[k][0], BOX[k][1], z]); g += [...'ABCD'].map(k => h.seg(P(k), q(k), { c: K.pri, w: 5, dash: '3 11' })).join('') + h.poly([...'ABCD'].map(q), { fill: K.pri, op: 0.25 * pr(9, 0.12, 0.18) }) + h.poly([...'ABCD'].map(q), { c: K.pri, w: 3.5, dash: '8 9', op: pr(9, 0.12, 0.18) }); }
        // 頂點的名字：放在三條稜的反方向；A 固定放左下、B 在前面時往左一點，才不會壓到直角記號和箭頭
        const nm = (k, op) => { if (op < 0.01) return ''; const c = P(k); let x = 0, y = 0; EDGE.filter(e => e.includes(k)).forEach(e => { const q = P(e[0] === k ? e[1] : e[0]), d = h.dist(c, q) || 1; x += (c[0] - q[0]) / d; y += (c[1] - q[1]) / d; }); if (k === 'A') { x = -0.87; y = 0.5; } const f = k === 'B' ? h.clamp01(az / 35) : 0; x = h.lerp(x, -0.35, f); y = h.lerp(y, -1, f); const d = Math.hypot(x, y) || 1, r = k === 'G' ? 34 : 28 + 10 * f; return pop(c[0] + x / d * r, c[1] + y / d * r, op, k, 34); };
        const ab = n0 < 8 ? pr(1, 0.66, 0.76) : 0, bf = n0 === 8 || n0 === 9 ? pr(8, 0.3, 0.4) * only(8) : 0, cg = n0 > 3 && n0 < 8 ? pr(4, 0.2, 0.34) : 0;
        g += nm('A', ab) + nm('B', Math.max(ab, bf)) + nm('C', cg) + nm('G', Math.max(cg, bf)) + nm('E', bf) + nm('F', bf);
        s += h.g(bx, g);
      }

      // ── 第 7 步：上面那一面往外鋪大，AB、DC 兩條線延長 ──
      if (n0 === 7 || (n0 === 8 && p < 7.26)) {
        const at = (x, y) => V.P([x, y, 4]), big = E(7, 0.14, 0.3) * (1 - E(8, 0, 0.14)), g7 = n0 === 7 ? 1 : 1 - pr(8, 0.21, 0.25), w = h.lerp(2.5, 4.4, big), d = h.lerp(2, 2.7, big), L = Math.min(w, 4), t = E(7, 0.48, 0.72), end = [3.5, -2 + 7.5 * 4 / 7 * t];
        s += h.g(g7 * pr(7, 0, 0.03), h.poly([[-w, -d], [w, -d], [w, d], [-w, d]].map(q => at(...q)), { fill: K.blueL, c: K.ink, w: 4 })
          + (t > 0 ? h.seg(at(-4, -2), at(...end), { c: K.ink, w: 6, dash: '14 12', op: only(7) }) : '') + h.seg(at(-L, -2), at(L, -2), { c: K.blue, w: 9 }) + h.seg(at(-L, 2), at(L, 2), { c: K.pri, w: 9 }));
        const o = at(3, 2), q = at(2.4, -2), a = at(-4, 2), c = at(4, -2);
        s += h.g(only(7), pop(a[0] - 62, a[1] + 6, pr(7, 0.26, 0.34), 'AB', 38, K.pri) + pop(c[0] + 56, c[1] - 2, pr(7, 0.28, 0.36), 'DC', 38, K.blue) + h.circ(o[0], o[1], 13 * h.back(pr(7, 0.7, 0.78)), { fill: K.ok, c: K.ink, w: 4 }) + pop(o[0] + 6, o[1] + 66, pr(7, 0.72, 0.82), '碰到', 38, K.ok) + pop(q[0], q[1] + 38, pr(7, 0.32, 0.42), '平行', 38, K.blue) + pop(320, 344, pr(7, 0.86, 0.97), '空間才有歪斜', 42, K.pur));
      }

      // ── 正四面體 ── 先數碰在一起的 4 條，再轉過來看對面那 1 條
      if (n0 === 10) {
        const V = view(205, 296, 60 * h.back(pr(10, 0.01, 0.09)), h.lerp(40, -25, E(10, 0.52, 0.78)), 0.35);
        s += h.g(pr(10, 0.01, 0.03), body(V, TET, TF, TE, [['PR', K.ok], ['PS', K.ok], ['QR', K.ok], ['QS', K.ok]].map(([e, c], i) => [e, c, 1, E(10, 0.2 + i * 0.07, 0.27 + i * 0.07)]).concat([['RS', K.pur, 1, E(10, 0.76, 0.86)], ['PQ', K.pri, pr(10, 0.12, 0.16)]])));
      }

      // ── 右邊 ──
      const cnt = Math.min(12, Math.ceil(12 * pr(1, 0.02, 0.5)));
      if (cnt) s += h.g(only(1), h.text(X, 134, cnt + ' 條稜', { size: 48 })) + col(1, 200, 0.64, '先拿 AB', 40, K.pri) + col(1, 262, 0.8, '還有 11 條', 40);
      const c2 = [0.24, 0.52, 0.8].filter(a => pr(2, a, a + 0.01) >= 1).length;
      if (c2) s += col(2, 140, 0.22, '平行', 52, K.blue) + h.g(only(2), pop(X, 212, pr(2, c2 * 0.28 - 0.04, c2 * 0.28 + 0.06), c2 + ' 條', 52, K.blue));
      s += col(3, 74, 0.26, '碰在 A　2 條', 36) + col(3, 130, 0.64, '碰在 B　2 條', 36) + col(3, 214, 0.76, '相交 4 條', 46, K.ok) + col(3, 276, 0.86, '都垂直', 40);
      s += col(4, 140, 0.42, '圖上交叉了', 38) + col(4, 212, 0.62, '相交？', 52);
      s += col(5, 140, 0.66, '隔著 BC', 40) + col(5, 212, 0.8, '沒有碰到', 46);
      s += col(6, 84, 0.72, '平行 3 條', 40, K.blue) + col(6, 146, 0.8, '相交 4 條', 40, K.ok) + col(6, 208, 0.62, '歪斜 4 條', 46, K.pur) + col(6, 288, 0.9, '一共 11 條', 40);
      s += col(8, 120, 0.56, 'BF', 44, K.pri) + col(8, 176, 0.58, '垂直底面', 44, K.pri) + col(8, 258, 0.88, '直立的 4 條', 40);
      s += col(9, 120, 0.6, '一樣遠', 40) + col(9, 190, 0.72, '平行底面', 46, K.pri) + col(9, 252, 0.82, '4 條', 46, K.pri);
      s += col(10, 84, 0.1, '6 條稜', 46) + col(10, 170, 0.46, '相交 4 條', 42, K.ok) + col(10, 236, 0.84, '歪斜 1 條', 46, K.pur);
      return s;
    },
    prac: [
      { q: '長方體裡，和一條稜歪斜的稜有幾條？', calc: { f: 'skew' }, opts: ['7 條', '4 條', '3 條'], ans: 1,
        why: '一條稜跟其他 11 條比：平行 3 條、相交 4 條，剩下 11−3−4＝4 條就是歪斜。7 條是把平行的 3 條也算進去，它們也沒碰到，可是方向一樣；3 條是平行的，不是歪斜的。' },
      { q: '長方體裡，垂直底面的稜有幾條？', calc: { f: 'up' }, opts: ['8 條', '2 條', '4 條'], ans: 2,
        why: '直立的稜有 4 條，都垂直底面。8 條是算成上面和底面的稜，上面 4 條平行底面，底面 4 條就在底面上；2 條是只算前面那一面，後面那一面還有 2 條。' },
      { q: '正四面體有 6 條稜，和其中一條歪斜的有幾條？', calc: { f: 'tet' }, fields: [{ suf: '條' }], ans: [1],
        why: '一條稜的兩端各連出 2 條，相交的有 4 條，6−1−4＝1，只有對面那 1 條歪斜。寫 5 是把相交的 4 條也算進去了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DT = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
