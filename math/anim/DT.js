/* anim/DT.js — 🎬 DT 空間的線（九下 3）：長方體 12 條稜跟 AB 比，平行 3、相交 4、歪斜 4；轉一下才看出 AB 和 CG 沒碰到；線和平面垂直、平行；正四面體歪斜的只有 1 條。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  // 長方體 ABCD-EFGH：上面 ABCD、底面 EFGH，A 在 E 的正上方。x 往右、y 往我們這邊、z 往上
  const BOX = { A: [-2.5, 2, 4], B: [2.5, 2, 4], C: [2.5, -2, 4], D: [-2.5, -2, 4], E: [-2.5, 2, 0], F: [2.5, 2, 0], G: [2.5, -2, 0], H: [-2.5, -2, 0] };
  const BF = ['ABCD', 'EFGH', 'ABFE', 'BCGF', 'CDHG', 'DAEH'], EDGE = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
  const PAR = ['DC', 'EF', 'HG'], MEET = ['AD', 'AE', 'BC', 'BF'], SKEW = ['CG', 'DH', 'EH', 'FG'], UP = ['AE', 'BF', 'CG', 'DH'], RING = ['AB', 'BC', 'CD', 'DA'];
  const TS = 5, TR = TS / Math.sqrt(3), TET = { P: [0, 0, TS * Math.sqrt(2 / 3)] };   // 正四面體，稜長 5
  ['Q', 'R', 'S'].forEach((k, i) => { const a = i * 2 * Math.PI / 3; TET[k] = [TR * Math.cos(a), TR * Math.sin(a), 0]; });
  const TF = ['QRS', 'PQR', 'PRS', 'PSQ'], TE = ['PQ', 'PR', 'PS', 'QR', 'RS', 'SQ'];

  // 跟 AI.js 的 view 同一種畫法（寬和高照比例，前後的深度乘 k）；e＝朝我們這邊的方向，用來分看得到的面
  const view = (ox, oy, u, az, k = 0.35) => { const a = az * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return { P: ([x, y, z]) => [ox + (x * c - y * s) * u, oy + ((x * s + y * c) * k - z) * u], e: [s, c, k] }; };
  const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // 每個面朝我們多少（大於 0＝看得到）；一條稜兩邊的面都看不到＝看不到的稜，畫虛線
  const facing = (V, pt, F) => { const K = Object.values(pt), m = [0, 1, 2].map(i => K.reduce((t, p) => t + p[i], 0) / K.length), L = Math.hypot(...V.e); return F.map(f => { const a = pt[f[0]], n = cross(sub(pt[f[1]], a), sub(pt[f[2]], a)); return dot(n, V.e) * Math.sign(dot(n, sub(a, m))) / Math.hypot(...n) / L; }); };

  const S = {
    id: 'DT', title: '空間的線：平行、相交、歪斜', icon: '🧊', H: 400,
    key: { BOX, EDGE, PAR, MEET, SKEW, UP, RING, TET, TE, view },   // test 用坐標重新分類
    // az 轉角；p 平行、sl 移過去；m 相交；cg 那一條 CG、x 圖上的交叉、gap 中間隔著 BC；sk 歪斜；fl 同一個平面、tl 歪一點；up 直立的稜；rg 上面一圈、dn 降下來；te 正四面體、ta 它的轉角；tb 右邊的表
    v0: { bx: 0, az: -58, ab: 1, n1: 0, p: 0, sl: 0, m: 0, n2: 0, cg: 0, x: 0, gap: 0, n3: 0, sk: 0, sum: 0, fl: 0, tl: 0, up: 0, rg: 0, dn: 0, te: 0, ta: 20, tb: 1, q1: 0, q4: 0, q5: 0, q7: 0, q8: 0, q9: 0, q10: 0 },
    steps: [
      { t: '長方體有 12 條稜，稜就是兩個面交接的那條邊。先拿橘色的 AB，跟其他 11 條比。', v: { bx: 1, az: -30, q1: 1 }, ms: 1600 },
      { t: '把 AB 平平移過去，剛好疊上 3 條稜。方向一樣、永遠不會碰到，這叫平行。', v: { p: 1, sl: 1, n1: 1, q1: 0 }, ms: 2400 },
      { t: '有 4 條稜碰到 AB：2 條碰在 A，2 條碰在 B。這叫相交，而且都是垂直。', v: { p: 0, m: 1, n2: 1 }, ms: 1400 },
      { t: '剩下 4 條，其中一條是 CG。圖上它跟 AB 交叉了，那就是相交嗎？', v: { m: 0, cg: 1, x: 1, tb: 0, q4: 1 }, ms: 1600 },
      { t: '把長方體轉一下。看起來 AB 在前、CG 在後，中間隔著 BC，根本沒有碰到。', v: { az: 35, x: 0, gap: 1, q4: 0, q5: 1 }, ms: 3400 },
      { t: 'AB 在前面那一面、CG 在後面那一面，延長也碰不到，那是平行嗎？一橫一直，方向不同；不相交也不平行，就叫歪斜，有 4 條。', v: { gap: 0, sk: 1, tb: 1, n3: 1, sum: 1, q5: 0 }, ms: 1600 },
      { t: '在同一個平面上，兩條線不平行，延長就會碰到；不相交的，就是平行。到了空間，才會有歪斜。', v: { bx: 0, sk: 0, cg: 0, tb: 0, sum: 0, fl: 1, tl: 1, q7: 1 }, ms: 2600 },
      { t: '換看線和平面。BF 跟底面上的 EF、FG 都垂直，這兩條又相交，所以 BF 垂直底面；直立的 4 條都是。', v: { fl: 0, q7: 0, bx: 1, ab: 0, up: 1, q8: 1 }, ms: 1600 },
      { t: '上面那一圈 4 條稜，到底面都一樣遠，怎麼延長都碰不到底面。這叫線和平面平行。', v: { up: 0, q8: 0, rg: 1, dn: 1, q9: 1 }, ms: 2400 },
      { t: '再看正四面體，4 個面都是正三角形，有 6 條稜。跟橘色那條碰在一起的有 4 條，歪斜的只有對面 1 條。', v: { bx: 0, rg: 0, q9: 0, te: 1, ta: 192, q10: 1 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), X = 522, T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, a, b, size) => h.rect(X - 108, y, 216, 50, { fill: a, c: b, rx: 10 }) + T(X, y + 35, s, size || 26);
      let s = '';

      // 立體圖：面淡色、看不到的稜虛線。hi＝要強調的稜 [兩點, 顏色, op, 畫到多長]
      const body = (V, pt, F, E, hi, base) => {
        const f = facing(V, pt, F), P = q => V.P(pt[q]), hid = e => !F.some((x, i) => f[i] > 1e-6 && x.includes(e[0]) && x.includes(e[1])); let g = '';
        F.forEach((x, i) => { if (f[i] > 1e-6) { const q = [...x].map(P); g += h.poly(q, { fill: C.blueL, op: 0.6 }) + h.poly(q, { fill: C.blue, op: 0.2 * (1 - f[i]) }); } });
        g += base || '';
        E.forEach(e => { g += h.seg(P(e[0]), P(e[1]), hid(e) ? { w: 1.8, dash: '6 5' } : { w: 2.5 }); });
        hi.forEach(([e, c, op, k = 1]) => { const a = P(e[0]); g += h.seg(a, h.mix(a, P(e[1]), k), { c, w: 6.5, op, dash: hid(e) ? '11 10' : '' }); });
        return g;
      };

      // ── 長方體 ──
      const b = late(v.bx);
      if (b > 0.01) {
        const V = view(202, 286, 47, v.az), P = k => V.P(BOX[k]), hi = [], put = (L, c, op, k) => { if (op > 0.01) L.forEach(e => hi.push([e, c, op, k])); };
        put(PAR, C.blue, c1(v.p * v.sl * 6 - 5)); put(MEET, C.ok, late(v.m), late(v.m)); put(SKEW, C.pur, late(v.sk)); put(['CG'], C.pur, c1(v.cg * 2) * (1 - late(v.sk)), c1(v.cg * 1.4)); put(UP, C.blue, late(v.up), late(v.up)); put(RING, C.pri, late(v.rg)); put(['AB'], C.pri, v.ab);
        let g = body(V, BOX, BF, EDGE, hi, h.poly([...'EFGH'].map(P), { fill: C.priL, op: Math.max(late(v.up), late(v.rg)) }));
        // 平行：AB 移過去疊在另外 3 條上
        if (v.p > 0.01 && v.sl < 0.99) PAR.forEach(e => { const at = i => V.P(BOX['AB'[i]].map((x, j) => h.lerp(x, BOX[e[i]][j], v.sl))); g += h.seg(at(0), at(1), { c: C.blue, w: 6.5, op: c1(v.p * 5) }); });
        // 直角記號：在頂點 o，沿著 oa、oc 兩條稜各走 0.6
        const sq = (o, a, c, op) => { const O = BOX[o], w = q => { const d = sub(BOX[q], O); return d.map(x => x / Math.hypot(...d) * 0.6); }, p = w(a), q = w(c), at = (i, j) => V.P(O.map((x, z) => x + p[z] * i + q[z] * j)); return h.path('M' + [at(1, 0), at(1, 1), at(0, 1)].map(z => z.map(n => n.toFixed(1)).join(' ')).join('L'), { c: C.ink, w: 2.5, op }); };
        g += MEET.map(e => sq(e[0], e[0] === 'A' ? 'B' : 'A', e[1], late(v.m))).join('') + sq('F', 'B', 'E', late(v.up)) + sq('F', 'B', 'G', late(v.up));
        // 圖上的交叉點：CG 的 x 落在 AB 上的那個高度
        if (v.x > 0.01) { const [a, z, c] = ['A', 'B', 'C'].map(P); g += h.circ(c[0], h.lerp(a[1], z[1], c1((c[0] - a[0]) / (z[0] - a[0]))), 40 - 18 * v.x, { fill: 'none', c: C.no, w: 4.5, op: late(v.x) }); }
        // 中間隔著 BC
        if (v.gap > 0.01) { const a = P('B'), z = P('C'), m = h.mix(a, z, 0.5), o = { c: C.no, w: 4.5, s: 14, op: c1(v.gap * 5 - 4) }; g += h.arrow(m, a, o) + h.arrow(m, z, o); }
        // 上面一圈往下降，剛好疊在底面
        if (v.rg > 0.01) g += h.poly([...'ABCD'].map(k => V.P([BOX[k][0], BOX[k][1], 4 * (1 - v.dn)])), { c: C.pri, w: 4, dash: '10 8', op: late(v.rg) });
        // 頂點的名字：放在三條稜的反方向，才不會壓到稜；A 固定放左下，才不會壓到直角記號
        const nm = (k, op) => { const p = P(k); let x = 0, y = 0; EDGE.filter(e => e.includes(k)).forEach(e => { const q = P(e[0] === k ? e[1] : e[0]), d = h.dist(p, q) || 1; x += (p[0] - q[0]) / d; y += (p[1] - q[1]) / d; }); if (k === 'A') { x = -0.87; y = 0.5; } const d = Math.hypot(x, y) || 1; return h.pt(p, k, { dx: x / d * 24, dy: y / d * 24, size: 26, op }); };
        const cg = c1(v.cg * 3 - 2), up = late(v.up); g += nm('A', v.ab) + nm('B', Math.max(v.ab, up)) + nm('C', cg) + nm('G', Math.max(cg, up)) + nm('E', up) + nm('F', up);
        s += h.g(b, g);
      }

      // ── 同一個平面 ──
      if (v.fl > 0.5) {
        const V = view(200, 200, 42, -14, 0.8), P = (x, y) => V.P([x, y, 0]), L = 3.7, y1 = 1.7, y2 = -1.3, x = 3, sl = (y1 - y2) / (x + L) * v.tl;
        s += h.g(late(v.fl), h.poly([[-4, -2.7], [4, -2.7], [4, 2.7], [-4, 2.7]].map(p => P(...p)), { fill: C.blueL, c: C.ink, w: 2 }) + h.seg(P(-L, y2), P(L, y2 + sl * 2 * L), { c: C.mute, w: 4, dash: '10 8' })
          + h.seg(P(-L, y2), P(L, y2), { c: C.blue, w: 6.5 }) + h.seg(P(-L, y1), P(L, y1), { c: C.pri, w: 6.5 }) + h.circ(...P(x, y1), 9, { fill: C.no, op: c1(v.tl * 8 - 7) }));
      }

      // ── 正四面體 ──
      const te = late(v.te);
      if (te > 0.01) s += h.g(te, body(view(200, 300, 58, v.ta), TET, TF, TE, [['PQ', C.pri, 1], ['RS', C.pur, c1(v.te * 5 - 4)]]));

      // ── 右邊 ──
      s += h.g(late(v.q1), T(X, 130, '12 條稜', 32) + T(X, 190, 'AB 是 1 條', 26, { fill: C.pri }) + T(X, 240, '還有 11 條要比', 26));
      const tb = late(v.tb) * (1 - late(v.q1)) * (v.n1 > 0 ? 1 : 0);
      s += h.g(tb, T(X, 62, '跟 AB 比', 26, { fill: C.pri }) + h.g(late(v.n1), box(84, '平行　3 條', C.blueL, C.blue)) + h.g(late(v.n2), box(152, '相交　4 條', C.okL, C.ok)) + h.g(late(v.n3), box(220, '歪斜　4 條', C.purL, C.pur)) + h.g(late(v.sum), T(X, 324, '3＋4＋4＝11', 30) + T(X, 362, '全部比完了', 24)));
      s += h.g(late(v.q4), T(X, 110, '圖上交叉了', 28) + box(140, '相交？', C.noL, C.no, 30) + T(X, 240, '圖是平的，', 24) + T(X, 276, '長方體是立體的', 24));
      s += h.g(late(v.q5), T(X, 110, 'AB 和 CG', 28) + box(140, '沒有碰到', C.okL, C.ok, 28) + T(X, 240, '紅色箭頭是', 24) + T(X, 276, '中間隔的距離', 24));
      s += h.g(late(v.q7), T(X, 62, '同一個平面', 28) + box(82, '不相交＝平行', C.blueL, C.blue) + T(X, 172, '灰線歪一點', 24) + T(X, 204, '就碰到紅點', 24) + T(X, 280, '空間裡多一種', 28) + box(300, '歪斜', C.purL, C.pur, 28));
      s += h.g(late(v.q8), box(84, 'BF 垂直 EF', C.blueL, C.blue) + box(146, 'BF 垂直 FG', C.blueL, C.blue) + T(X, 240, '所以 BF 垂直底面', 25) + T(X, 300, '直立的稜', 24) + T(X, 336, '4 條都垂直底面', 25));
      s += h.g(late(v.q9), T(X, 120, '上面一圈', 26) + box(144, '4 條平行底面', C.priL, C.pri) + T(X, 250, '往下降一樣多', 24) + T(X, 286, '剛好疊在底面', 24));
      s += h.g(late(v.q10), T(X, 80, '6 條稜', 30) + T(X, 126, '跟橘色那條比', 24) + box(152, '相交　4 條', C.paper, C.ink) + box(220, '歪斜　1 條', C.purL, C.pur) + T(X, 324, '1＋4＋1＝6', 30));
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
