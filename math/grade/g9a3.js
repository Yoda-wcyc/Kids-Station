/* 國三 九上 1-3 相似多邊形（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：放大縮小、對應邊和對應角、AA／SAS／SSS、周長比、面積比。不考：量高度的應用（g9a4）、三角比。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。倍數 1 和 2 一律不出（2 倍時「平方」和「乘 2」一樣大）。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, R = H.R, S = String;
  function mix(p, o) { var q = { pt: p }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  function rot(p, t, flip) { var o = {}; Object.keys(p).forEach(function (k) { o[k] = G.turn([flip ? -p[k][0] : p[k][0], p[k][1]], [0, 0], t); }); return o; }
  function box(p) { var x = Object.keys(p).map(function (k) { return p[k][0]; }), y = Object.keys(p).map(function (k) { return p[k][1]; }), a = Math.min.apply(0, x), b = Math.min.apply(0, y); return [a, b, Math.max.apply(0, x) - a, Math.max.apply(0, y) - b]; }
  // 兩個圖形排在一起（左右或上下，看哪一種畫得比較大），先各轉 t、u 度
  function duo(p, t, q, u, flip) {
    var P = rot(p, t), Q = rot(q, u, flip), a = box(P), b = box(Q), g = 0.2 * Math.max(a[2], a[3], b[2], b[3]), o = {};
    var side = Math.min(232 / (a[2] + b[2] + g), 182 / Math.max(a[3], b[3])) >= Math.min(232 / Math.max(a[2], b[2]), 182 / (a[3] + b[3] + g));
    Object.keys(P).forEach(function (k) { o[k] = [P[k][0] - a[0], P[k][1] - a[1] + (side ? 0 : b[3] + g)]; });
    Object.keys(Q).forEach(function (k) { o[k] = [Q[k][0] - b[0] + (side ? a[2] + g : 0), Q[k][1] - b[1]]; });
    return o;
  }
  // 隨機轉方向。H.fig 的字是往整張圖的外側標，轉 30 次挑「頂點名字和邊長落在圖形外面」最多的那一次
  function two(r, p, q) {
    var best, i, set = [Object.keys(p), Object.keys(q)], inn = function (z, P) { var w = 0; P.forEach(function (a, i) { var b = P[(i + 1) % P.length]; if ((a[1] > z[1]) !== (b[1] > z[1]) && z[0] < a[0] + (b[0] - a[0]) * (z[1] - a[1]) / (b[1] - a[1])) w = !w; }); return w; };
    for (i = 0; i < 30; i++) {
      var o = duo(p, H.ri(r, 0, 359), q, H.ri(r, 0, 359), r() < 0.5), all = Object.keys(o).map(function (k) { return o[k]; }), c = [0, 1].map(function (j) { return all.reduce(function (n, z) { return n + z[j] / all.length; }, 0); }), e = Math.max.apply(0, all.map(function (z) { return G.dist(z, c); })) * 0.04, bad = 0;
      set.forEach(function (ks) { var P = ks.map(function (k) { return o[k]; }); P.forEach(function (a, j) { var b = P[(j + 1) % P.length], m = G.at(a, b, 0.5), d = G.dist(a, b), n = [(b[1] - a[1]) / d * e, (a[0] - b[0]) / d * e], s = n[0] * (m[0] - c[0]) + n[1] * (m[1] - c[1]) < 0 ? -1 : 1; if (inn(G.at(a, c, -e / G.dist(a, c)), P)) bad += 10; if (inn([m[0] + s * n[0], m[1] + s * n[1]], P)) bad++; }); });
      if (!best || bad < best[0]) best = [bad, o];
    }
    return best[1];
  }
  var spin = function (r, p) { return rot(p, H.ri(r, 0, 359), r() < 0.5); };
  // 三角形：n＝三個頂點的名字，s＝[第 1、2 點的邊, 第 2、3 點的邊, 第 3、1 點的邊]
  function tri(n, s) { var q = G.sss(s[1], s[2], s[0]), o = {}; o[n[0]] = q.A; o[n[1]] = q.B; o[n[2]] = q.C; return o; }
  // 三角形：n＝頂點的名字，a＝三個角，L＝最長邊大約的長
  function triA(n, a, L) { var s = a.map(function (x) { return Math.sin(x * Math.PI / 180); }), m = L / Math.max.apply(0, s); return tri(n, [s[2] * m, s[0] * m, s[1] * m]); }
  // 四邊形：四個角 a（A、B、C、D），AB＝w、AD＝u
  function quadA(n, a, w, u) { var A = [0, 0], B = [w, 0], D = G.on(A, u, a[0]), o = {}, C = G.meet(B, G.on(B, 1, 180 - a[1]), D, G.on(D, 1, 180 - a[1] - a[2])); [A, B, C, D].forEach(function (p, i) { o[n[i]] = p; }); return o; }
  var scale = function (p, k, n) { var o = {}; Object.keys(p).forEach(function (c, i) { o[n[i]] = [p[c][0] * k, p[c][1] * k]; }); return o; };
  // 錯答：小數換成分數；0 以下的、重複的拿掉（跟正解一樣的留著，引擎會重抽）
  function E(xs) { return xs.map(function (e) { return [typeof e[0] === 'number' ? R(Math.round(e[0] * 100), 100) : e[0], e[1], e[2]]; }).filter(function (e, i, a) { return H.cmp(e[0], 0) > 0 && !a.slice(0, i).some(function (y) { return H.eq(y[0], e[0]); }); }); }
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: E(err) }); }, sq = function (a, err) { return H.num(a, { suf: '平方公分', err: E(err) }); };
  var SIM = '△ABC∼△DEF', TT = ['ABCA', 'DEFD'], T1 = ['AB', 'BC', 'CA'], T2 = ['DE', 'EF', 'FD'];
  var BASE = [[4, 5, 6], [5, 6, 8], [4, 6, 7], [5, 7, 8], [6, 7, 9], [5, 4, 7], [7, 5, 6], [8, 6, 7], [6, 4, 5]];
  var KK = [[3, 2], [2, 3], [3, 1], [1, 3], [4, 3], [3, 4], [5, 3], [3, 5], [5, 2], [2, 5]];   // p：q＝後面的圖：前面的圖
  var tms = function (k) { return H.fmt(R(k[0], k[1]), k[1] === 3 ? '' : 'dec'); };
  var by = function (a, b) { return (a === 1 ? '' : '×' + a) + (b === 1 ? '' : '÷' + b); };   // ×a÷b，1 不寫
  var ratio = function (a, b) { var g = H.gcd(a, b); return [S(a / g), S(b / g)]; };

  MG.unit({
    id: 'g9a3', pending: '待課本核對', e0: 'simmap',
    cards: [
      { t: '相似＝形狀一樣，大小可以不一樣。對應角都相等，對應邊的比都一樣。',
        ex: '△ABC∼△DEF，AB＝8、DE＝12，放大 12÷8＝1.5 倍。BC＝10，EF＝10×1.5＝<b>15</b>。',
        why: '放大的時候每一條邊都乘同一個數，角的開口不會變。',
        svg: mix(duo(tri('ABC', [8, 10, 9]), 0, tri('DEF', [12, 15, 13.5]), 25), { seg: TT, len: [['AB', '8'], ['BC', '10'], ['DE', '12'], ['EF', '？']] }) },
      { t: '對應邊要用角來找：相等的角，對面的邊就是對應邊。',
        ex: '∠A＝∠Q、∠B＝∠R，剩下的 ∠C＝∠P。∠A 對面是 BC，∠Q 對面是 PR，所以 BC 對應 <b>PR</b>。',
        why: '圖形會轉方向、會翻面，看位置容易配錯，角不會騙人。',
        svg: mix(duo(triA('ABC', [48, 72, 60], 9), 0, triA('QRP', [48, 72, 60], 13), 130), { seg: ['ABCA', 'PQRP', ['BC', 'r'], ['PR', 'r']], ang: [['BAC', '48°'], ['ABC', '72°', 'b'], ['PQR', '48°'], ['PRQ', '72°', 'b']] }) },
      { t: '三角形不用全部量。AA、SAS、SSS，有一種成立就相似。',
        ex: 'AA：兩個角相等。SAS：兩邊的比一樣，<b>夾角</b>相等。SSS：三邊的比都一樣。',
        why: '這些條件都會把三角形的形狀固定住。兩邊加一個「不是夾角」的角，形狀還可能有兩種，不能用。',
        svg: mix(duo({ A: [0, 0], B: [9, 0], C: G.on([0, 0], 6, 50) }, 0, { D: [0, 0], E: [12, 0], F: G.on([0, 0], 8, 50) }, 15), { seg: TT, ang: [['BAC', '50°'], ['EDF', '50°']], len: [['AB', '9'], ['CA', '6'], ['DE', '12'], ['FD', '8']] }) },
      { t: '周長的比＝邊長的比。',
        ex: '邊長比 2：3，小的周長 20，大的周長＝20×[[3/2]]＝<b>30</b>。',
        why: '每一條邊都乘同一個數，加起來也是乘那個數。' },
      { t: '面積的比＝邊長的比的平方。',
        ex: '邊長比 2：3，面積比是 2²：3²＝4：9。小的面積 20，大的是 20×[[9/4]]＝<b>45</b>。',
        why: '三角形面積是「底×高÷2」。底放大幾倍，高也放大幾倍，所以要乘兩次。',
        svg: mix(duo(tri('ABC', [6, 7, 5]), 0, tri('DEF', [9, 10.5, 7.5]), 0), { fill: ['ABC', 'DEF'], seg: TT, len: [['AB', '6'], ['DE', '9']] }) },
      { t: '知道面積比，要開根號才是邊長比。',
        ex: '面積 18 和 50，18：50＝9：25，邊長比是 √{9}：√{25}＝<b>3：5</b>。',
        why: '面積比是邊長比乘自己算出來的，所以倒回去要找「誰乘自己」。先約分，才容易看出平方數。' }
    ],
    learn: [
      { steps: 'A', title: '用角找對應邊', k: ['map', 'len'], frames: (function () {
        var p = duo(triA('ABC', [50, 75, 55], 13), 0, triA('RPQ', [50, 75, 55], 17), 200), g = function (o) { o.seg = ['ABCA', 'PQRP'].concat(o.x || []); return mix(p, o); };
        return [
          { t: '兩個三角形相似。大的轉了方向，AB 的對應邊是 PQ、QR，還是 PR？', svg: g({ x: [['AB', 'r']], ang: [['BAC', '50°'], ['ABC', '75°', 'b'], ['QRP', '50°'], ['PQR', '55°', 'g']] }) },
          { t: '先把角補齊。兩個三角形都少一個角，用 180 度去減。', m: '∠C＝180−50−75＝55 度，∠P＝180−50−55＝75 度' },
          { t: '一樣的角配成一對：∠A 配 ∠R，∠B 配 ∠P，∠C 配 ∠Q。', m: '寫成 △ABC∼△RPQ', svg: g({ ang: [['BAC', '50°'], ['ABC', '75°', 'b'], ['ACB', '55°', 'g'], ['QRP', '50°'], ['RPQ', '75°', 'b'], ['PQR', '55°', 'g']] }) },
          { t: 'AB 的兩端是 A 和 B，換成 R 和 P，所以對應邊是 PR。檢查：AB 對著 55 度，PR 也對著 55 度。', m: 'AB 對應 PR', svg: g({ x: [['AB', 'r'], ['PR', 'r']], ang: [['ACB', '55°', 'g'], ['PQR', '55°', 'g']] }) }];
      })() },
      { steps: 'B', title: '邊長 3 倍，面積為什麼是 9 倍', k: ['arr', 'back'], frames: (function () {
        var A = [4, 9], B = [0, 0], C = [12, 0], p = { A: A, B: B, C: C, D: G.at(A, B, 1 / 3), E: G.at(A, C, 1 / 3), f: G.at(A, B, 2 / 3), g: G.at(A, C, 2 / 3), h: [4, 0], i: [8, 0], j: G.at(G.at(A, B, 2 / 3), G.at(A, C, 2 / 3), 0.5) };
        return [
          { t: '小三角形 ADE 的每一邊都放大 3 倍，變成大三角形 ABC。面積也是 3 倍嗎？', svg: mix(p, { fill: ['ADE'], seg: ['ABCA', 'DE'] }) },
          { t: '用小三角形當磚，把大三角形鋪滿看看。第一排 1 塊，第二排 3 塊。', m: '1＋3＝4', svg: mix(p, { fill: ['ADE'], seg: ['ABCA', 'DE', 'fg', 'DjE'] }) },
          { t: '第三排 5 塊，全部鋪滿。', m: '1＋3＋5＝9', svg: mix(p, { fill: ['ADE'], seg: ['ABCA', 'DE', 'fg', 'DjE', 'fhjig', 'hj', 'ij'] }) },
          { t: '底變 3 倍，高也變 3 倍，要乘兩次。倒過來，知道面積是 9 倍，邊長就是 √{9}＝3 倍。', m: '3×3＝9' }];
      })() }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'map', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 38, 80), b = H.ri(r, 38, 80), c = 180 - a - b, n = H.shuffle(['P', 'Q', 'R'], r), j = H.ri(r, 0, 2), k = [2, 0, 1][j], ask = T1[j]; if (Math.abs(a - b) < 10 || Math.abs(b - c) < 10 || Math.abs(a - c) < 10 || c < 35 || n.join('') === 'PQR' || (i > 1 && n[0] === 'Q')) return null;
        var side = function (x, y) { return [x, y].sort().join(''); }, ans = side(n[j], n[(j + 1) % 3]), opt = ['PQ', 'QR', 'PR'].filter(function (x) { return x !== ans; }).map(function (x) { return [x, 'simmap']; }), p = two(r, triA('ABC', [a, b, c], 10), triA(n, [a, b, c], H.pick(r, [8, 12.5])));
        var an = function (x, v, col) { var o = n.filter(function (z) { return z !== x; }); return [o[0] + x + o[1], v + '°', col]; };
        if (i % 2) return H.Q('△ABC∼△' + n.join('') + '。' + ask + ' 的對應邊是哪一條？', '頂點照順序對：A 對 ' + n[0] + '、B 對 ' + n[1] + '、C 對 ' + n[2] + '。' + ask + ' 的兩端換成 ' + n[j] + '、' + n[(j + 1) % 3] + '，對應邊是 <b>' + ans + '</b>。', H.mce(ans, opt, S), { n: n.join(''), ask: ask }, { svg: mix(p, { seg: ['ABCA', 'PQRP'] }) });
        return H.Q('△ABC 和 △PQR 相似，∠A＝∠' + n[0] + '＝' + a + ' 度，∠B＝∠' + n[1] + '＝' + b + ' 度。' + ask + ' 的對應邊是哪一條？', '相等的角對面的邊才是對應邊。' + ask + ' 對著 ∠' + 'ABC'[k] + '，' + (k === 2 ? '剩下的角 ∠C＝∠' + n[2] : '∠' + 'ABC'[k] + '＝∠' + n[k]) + '，∠' + n[k] + ' 對面的邊是 <b>' + ans + '</b>。', H.mce(ans, opt, S), { a: [a, b, c], n: n.join(''), ask: ask },
          { svg: mix(p, { seg: ['ABCA', 'PQRP'], ang: [['BAC', a + '°'], ['ABC', b + '°', 'b'], an(n[0], a), an(n[1], b, 'b')] }) });
      } },
      { k: 'len', d: 1, n: 6, f: function (r, H, i) {
        var k = H.pick(r, KK), b = H.pick(r, BASE), quad = i > 3, m = H.ri(r, 1, 2), P = b.map(function (x) { return x * k[1] * m; }), Q = b.map(function (x) { return x * k[0] * m; }), j = H.ri(r, 0, 2), g = (j + H.ri(r, 1, 2)) % 3, back = i % 2; if (Math.max.apply(0, P.concat(Q)) > 40 || Math.min.apply(0, P.concat(Q)) < 4) return null;
        var N1 = quad ? ['AB', 'BC', 'DA'] : T1, N2 = quad ? ['EF', 'FG', 'HE'] : T2, f;
        if (quad) { var a = [H.ri(r, 70, 110), H.ri(r, 70, 110)], q = {}; q.A = [0, 0]; q.B = [P[0], 0]; q.C = G.on(q.B, P[1], 180 - a[1]); q.D = G.on(q.A, P[2], a[0]); if (G.dist(q.C, q.D) < P[0] * 0.4) return null; f = two(r, q, scale(q, k[0] / k[1], 'EFGH')); } else f = two(r, tri('ABC', P), tri('DEF', Q));
        var ask = back ? N1[g] : N2[g], X = back ? P : Q, Y = back ? Q : P, NX = back ? N1 : N2, NY = back ? N2 : N1;
        return H.Q((quad ? '四邊形 ABCD∼四邊形 EFGH' : SIM) + '，' + N1[j] + '＝' + P[j] + '、' + N2[j] + '＝' + Q[j] + '、' + NY[g] + '＝' + Y[g] + ' 公分。' + ask + ' 是幾公分？', '對應邊的比都一樣：' + ask + '：' + NY[g] + '＝' + NX[j] + '：' + NY[j] + '＝' + X[j] + '：' + Y[j] + '。' + ask + '＝' + Y[g] + '×' + X[j] + '÷' + Y[j] + '＝<b>' + X[g] + '</b> 公分。',
          cm(X[g], [[Y[g] + X[j] - Y[j], '相似是乘同一個倍數，不是加減一樣多。', 'simmap'], [R(Y[g] * Y[j], X[j]), '大的和小的弄反了，看圖檢查誰比較長。', 'simmap']]), { x: X[j], y: Y[j], z: Y[g] },
          { svg: mix(f, { seg: quad ? ['ABCDA', 'EFGHE'] : TT, len: [[N1[j], S(P[j])], [N2[j], S(Q[j])], [N1[g], back ? '？' : S(P[g])], [N2[g], back ? S(Q[g]) : '？']] }) });
      } },
      { k: 'ang', d: 1, n: 4, f: function (r, H, i) {
        var k = H.pick(r, i % 2 ? [[4, 5], [3, 5], [3, 4]] : [[3, 2], [5, 4], [8, 5]]), z = tms(k);
        if (i % 2) {
          var q = [H.ri(r, 65, 120), H.ri(r, 65, 120), H.ri(r, 65, 120)], d = 360 - q[0] - q[1] - q[2]; q.push(d); if (d < 62 || d > 125 || Math.abs(q[0] - q[1]) < 5 || q.slice(0, 3).some(function (x) { return Math.abs(x - d) < 5; })) return null;
          var Q0 = quadA('ABCD', q, 10, H.ri(r, 7, 10)); if (G.dist(Q0.B, Q0.C) < 5 || G.dist(Q0.C, Q0.D) < 5 || G.dist(Q0.B, Q0.C) > 14) return null;
          return H.Q('四邊形 ABCD∼四邊形 EFGH，EF 是 AB 的 ' + z + ' 倍。∠A＝' + q[0] + ' 度、∠B＝' + q[1] + ' 度、∠C＝' + q[2] + ' 度。∠H 是幾度？', '放大或縮小，角都不會變，∠H 對應 ∠D。四邊形內角和 360 度，∠D＝360−' + q[0] + '−' + q[1] + '−' + q[2] + '＝<b>' + d + '</b> 度。',
            H.num(d, { suf: '度', err: E([[R(d * k[0], k[1]), '變大、變小的是邊長，角度不會跟著變。', 'simmap'], [q[1], '∠H 對應 ∠D，不是對面的 ∠B。', 'simmap']]) }), { q: q.slice(0, 3) },
            { svg: mix(two(r, Q0, scale(Q0, k[0] / k[1], 'EFGH')), { seg: ['ABCDA', 'EFGHE'], ang: [['DAB', q[0] + '°'], ['ABC', q[1] + '°', 'b'], ['BCD', q[2] + '°', 'g'], ['GHE', '？']] }) });
        }
        var a = H.ri(r, 38, 85), b = H.ri(r, 38, 85), c = 180 - a - b; if (c < 38 || c === 60 || c === 45 || Math.abs(a - c) < 5 || Math.abs(b - c) < 5 || a === b) return null;
        var T = triA('ABC', [a, b, c], 10);
        return H.Q(SIM + '，DE 是 AB 的 ' + z + ' 倍。∠A＝' + a + ' 度，∠B＝' + b + ' 度。∠F 是幾度？', '放大或縮小，角都不會變，∠F 對應 ∠C。∠C＝180−' + a + '−' + b + '＝<b>' + c + '</b> 度。',
          H.num(c, { suf: '度', err: E([[R(c * k[0], k[1]), '變大、變小的是邊長，角度不會跟著變。', 'simmap'], [a, '∠F 對應 ∠C，不是 ∠A。', 'simmap'], [b, '∠F 對應 ∠C，不是 ∠B。', 'simmap']]) }), { a: a, b: b },
          { svg: mix(two(r, T, scale(T, k[0] / k[1], 'DEF')), { seg: TT, ang: [['BAC', a + '°'], ['ABC', b + '°', 'b'], ['DFE', '？', 'g']] }) });
      } },
      { k: 'sc', d: 1, n: 5, f: function (r, H, i) {
        var k = H.pick(r, i < 3 ? [[3, 2], [5, 2], [3, 1]] : [[2, 3], [3, 4], [3, 5], [2, 5]]), b = H.pick(r, BASE), m = H.ri(r, 1, 3), P = b.map(function (x) { return x * k[1] * m; }), Q = b.map(function (x) { return x * k[0] * m; }), j = H.ri(r, 0, 2), g = (j + 1) % 3; if (Math.max.apply(0, P.concat(Q)) > 40 || Math.min.apply(0, P.concat(Q)) < 4) return null;
        var o = { suf: '倍', err: E([[R(k[1], k[0]), '順序反了，要用 △DEF 的邊除以 △ABC 的邊。', 'ratio'], [R(Q[j], P[g]), T2[j] + ' 的對應邊是 ' + T1[j] + '，不是 ' + T1[g] + '。', 'simmap'], [Math.abs(Q[j] - P[j]), '倍數是用除的，不是相減。', 'calc']]) }; if (i > 2) o.form = 'f';
        return H.Q(SIM + '，' + T1[j] + '＝' + P[j] + '、' + T1[g] + '＝' + P[g] + '、' + T2[j] + '＝' + Q[j] + ' 公分。△DEF 的邊長是 △ABC 的幾倍？' + (i > 2 ? '（用分數表示）' : ''), '找一組對應邊來除：' + T2[j] + ' 對應 ' + T1[j] + '，' + Q[j] + '÷' + P[j] + '＝<b>' + H.fmt(R(k[0], k[1]), i > 2 ? '' : 'dec') + '</b> 倍。' + (i > 2 ? '比 1 小，就是縮小。' : ''),
          H.num(R(k[0], k[1]), o), { p: P[j], q: Q[j] }, { svg: mix(two(r, tri('ABC', P), tri('DEF', Q)), { seg: TT, len: [[T1[j], S(P[j])], [T1[g], S(P[g])], [T2[j], S(Q[j])]] }) });
      } },
      // ---------- d2 ----------
      { k: 'jud', d: 2, n: 5, f: function (r, H, i) {
        var OP = ['AA 相似', 'SAS 相似', 'SSS 相似', '不一定相似'], k = H.pick(r, [[3, 2], [4, 3], [5, 3], [2, 3], [3, 4]]), h1, h2, v, p, o = { seg: TT }, why, ans;
        if (i === 0 || i === 4) {
          var a = H.ri(r, 40, 80), b = H.ri(r, 40, 80), c = 180 - a - b, x = i ? c : b; if (c < 36 || Math.abs(b - c) < 6 || Math.abs(a - b) < 6 || Math.abs(a - c) < 6) return null; ans = 0;
          h1 = '∠A＝' + a + ' 度、∠B＝' + b + ' 度'; h2 = i ? '∠D＝' + a + ' 度、∠F＝' + c + ' 度' : '∠D＝' + a + ' 度、∠E＝' + b + ' 度'; v = [{ A: a, B: b }, i ? { A: a, C: c } : { A: a, B: b }]; p = two(r, triA('ABC', [a, b, c], 10), triA('DEF', [a, b, c], 10 * k[0] / k[1]));
          o.ang = [['BAC', a + '°'], ['ABC', b + '°', 'b'], ['EDF', a + '°'], i ? ['DFE', x + '°', 'g'] : ['DEF', x + '°', 'b']]; why = i ? '先補第三個角：∠C＝180−' + a + '−' + b + '＝' + c + ' 度，跟 ∠F 一樣大。∠A＝∠D、∠C＝∠F，兩個角相等' : '∠A＝∠D、∠B＝∠E，兩個角相等，第三個角也一定相等';
        } else if (i === 1) {
          var t = H.ri(r, 36, 105), s = H.pick(r, [[4, 5], [5, 6], [5, 7], [4, 6], [6, 7], [5, 4], [7, 5]]), ab = s[0] * k[1], ac = s[1] * k[1], de = s[0] * k[0], df = s[1] * k[0]; if (t === 60 || t === 90) return null; ans = 1;
          h1 = '∠A＝' + t + ' 度、AB＝' + ab + '、AC＝' + ac; h2 = '∠D＝' + t + ' 度、DE＝' + de + '、DF＝' + df; v = [{ A: t, c: ab, b: ac }, { A: t, c: de, b: df }];
          p = two(r, { A: [0, 0], B: [ab, 0], C: G.on([0, 0], ac, t) }, { D: [0, 0], E: [de, 0], F: G.on([0, 0], df, t) }); o.ang = [['BAC', t + '°'], ['EDF', t + '°']]; o.len = [['AB', S(ab)], ['CA', S(ac)], ['DE', S(de)], ['FD', S(df)]];
          why = 'AB：DE＝' + ab + '：' + de + '，AC：DF＝' + ac + '：' + df + '，都是 ' + k[1] + '：' + k[0] + '。∠A 和 ∠D 是夾角，也相等';
        } else if (i === 2) {
          var B0 = H.pick(r, BASE), P = B0.map(function (z) { return z * k[1]; }), Q = B0.map(function (z) { return z * k[0]; }), n = H.pick(r, ['EFD', 'FDE', 'DFE', 'EDF']); ans = 2; p = two(r, tri('ABC', P), tri(n, Q)); var L = {}; [0, 1, 2].forEach(function (j) { L[[n[j], n[(j + 1) % 3]].sort().join('')] = Q[j]; });
          h1 = 'AB＝' + P[0] + '、BC＝' + P[1] + '、CA＝' + P[2]; h2 = 'DE＝' + L.DE + '、EF＝' + L.EF + '、FD＝' + L.DF; v = [{ c: P[0], a: P[1], b: P[2] }, { c: L.DE, a: L.EF, b: L.DF }]; o.len = [['AB', S(P[0])], ['BC', S(P[1])], ['CA', S(P[2])], ['DE', S(L.DE)], ['EF', S(L.EF)], ['FD', S(L.DF)]];
          var up = function (z) { return z.slice().sort(function (m, w) { return m - w; }); }; why = '三邊由短到長排：' + up(P).join('、') + ' 和 ' + up(Q).join('、') + '，每一組的比都是 ' + k[1] + '：' + k[0];
        } else {
          // 兩邊加一個不是夾角的角：左邊畫銳角的那一種，右邊畫鈍角的那一種
          var W = H.pick(r, [[40, 10, 7, 15, 10.5], [35, 12, 8, 18, 12], [40, 9, 6, 12, 8], [32, 10, 6, 15, 9], [38, 12, 9, 16, 12], [36, 10, 7, 20, 14], [42, 12, 9, 8, 6]]), th = W[0], C1 = Math.asin(W[1] * Math.sin(th * Math.PI / 180) / W[2]) * 180 / Math.PI, C2 = 180 - C1; ans = 3;
          h1 = '∠A＝' + th + ' 度、AB＝' + W[1] + '、BC＝' + W[2]; h2 = '∠D＝' + th + ' 度、DE＝' + W[3] + '、EF＝' + W[4]; v = [{ A: th, c: W[1], a: W[2] }, { A: th, c: W[3], a: W[4] }];
          var mk = function (n, c, a, C) { var b = a * Math.sin((180 - th - C) * Math.PI / 180) / Math.sin(th * Math.PI / 180); return tri(n, [c, a, b]); }; p = two(r, mk('ABC', W[1], W[2], C1), mk('DEF', W[3], W[4], C2)); o.ang = [['BAC', th + '°'], ['EDF', th + '°']]; o.len = [['AB', S(W[1])], ['BC', S(W[2])], ['DE', S(W[3])], ['EF', S(W[4])]];
          why = '兩組邊的比一樣，可是 ∠A 不是 AB 和 BC 的夾角，不能用 SAS。看圖，兩個三角形都符合條件，形狀卻不同';
        }
        return H.Q('△ABC 中，' + h1 + '；△DEF 中，' + h2 + '。這兩個三角形相似嗎？用哪一種性質判斷？', why + '。答案是 <b>' + OP[ans] + '</b>。', H.mce(OP[ans], OP.filter(function (z, j) { return j !== ans; }).map(function (z) { return [z, 'simcond']; }), S), { t: v }, { svg: mix(p, o) });
      } },
      { k: 'xx', d: 2, n: 5, f: function (r, H, i) {
        var p;
        if (i === 4) {
          var w = H.pick(r, [[4, 6, 9], [9, 12, 16], [8, 12, 18], [9, 15, 25], [16, 20, 25], [12, 18, 27], [18, 24, 32]]), t = H.ri(r, 45, 80); p = { B: [0, 0], C: [w[2], 0], A: G.on([0, 0], w[1], t), D: [w[0], 0] };
          return H.Q('D 在 BC 上，∠BAD＝∠C。BD＝' + w[0] + ' 公分，AB＝' + w[1] + ' 公分。BC 是幾公分？', '∠B 共用，∠BAD＝∠C，△BAD∼△BCA（AA）。對應邊 BD：BA＝BA：BC，' + w[0] + '：' + w[1] + '＝' + w[1] + '：BC，BC＝' + w[1] + '×' + w[1] + '÷' + w[0] + '＝<b>' + w[2] + '</b> 公分。',
            cm(w[2], [[2 * w[1] - w[0], '相似是乘同一個倍數，不是加一樣多。', 'simmap'], [w[2] - w[0], '這是 DC，BC 是整條。', 'read'], [w[0] + w[1], '要先找出相似的三角形，再列比例式。', 'simmap']]), { bd: w[0], ba: w[1], t: t, k: 4 }, { svg: mix(spin(r, p), { seg: ['ABCA', 'AD'], ang: [['BAD', ''], ['ACB', '']], len: [['BD', S(w[0])], ['AB', S(w[1])]] }) });
        }
        if (i % 2) {
          var k = H.pick(r, KK.slice(0, 2).concat(KK.slice(4))), m = H.ri(r, 2, 5), n = H.ri(r, 2, 5), oa = k[0] * m, od = k[1] * m, ab = k[0] * n, cd = k[1] * n, ob = oa * (0.8 + 0.4 * r()), c = (oa * oa + ob * ob - ab * ab) / (2 * oa * ob), th = Math.acos(c) * 180 / Math.PI; if (m === n || !(th > 42 && th < 115) || Math.max(oa + od, ab, cd) > 36 || Math.min(oa, od, ab, cd) < 4) return null;
          p = spin(r, { O: [0, 0], A: [oa, 0], B: G.on([0, 0], ob, th), D: [-od, 0], C: G.on([0, 0], ob * od / oa, th + 180) }); var h = 'AD 和 BC 交於 O，AB 平行 CD。', g = { seg: ['AB', 'CD', 'AD', 'BC'], par: [['AB', 1], ['DC', 1]] }, y = '平行線的內錯角相等，△OAB∼△ODC（AA）。';
          if (i === 1) { g.len = [['OA', S(oa)], ['OD', S(od)], ['AB', S(ab)], ['CD', '？']]; return H.Q(h + 'OA＝' + oa + '、OD＝' + od + '、AB＝' + ab + ' 公分。CD 是幾公分？', y + 'CD：AB＝OD：OA＝' + od + '：' + oa + '，CD＝' + ab + '×' + od + '÷' + oa + '＝<b>' + cd + '</b> 公分。', cm(cd, [[R(ab * oa, od), '對反了，CD 和 OD 在同一個三角形裡。', 'simmap'], [ab + od - oa, '相似是乘同一個倍數，不是加減一樣多。', 'simmap']]), { oa: oa, od: od, ab: ab, k: 1 }, { svg: mix(p, g) }); }
          g.len = [['OA', '？'], ['AB', S(ab)], ['CD', S(cd)]];
          return H.Q(h + 'AB＝' + ab + '、CD＝' + cd + '、AD＝' + (oa + od) + ' 公分。OA 是幾公分？', y + 'OA：OD＝AB：CD＝' + ab + '：' + cd + '＝' + k[0] + '：' + k[1] + '。AD 分成 ' + (k[0] + k[1]) + ' 份，OA 占 ' + k[0] + ' 份：' + (oa + od) + '×[[' + k[0] + '/' + (k[0] + k[1]) + ']]＝<b>' + oa + '</b> 公分。', cm(oa, [[R((oa + od) * ab, cd), 'AD 是兩段加起來的長，不是 OD。', 'propseg'], [od, '這是 OD，OA 要對 AB。', 'simmap']]), { ab: ab, cd: cd, ad: oa + od, k: 3 }, { svg: mix(p, g) });
        }
        // 共角、不平行：∠ADE＝∠C，△ADE∼△ACB
        var q = H.pick(r, [[2, 3], [2, 5], [3, 5], [3, 4], [1, 3]]), b = H.pick(r, [[4, 5, 6], [5, 6, 7], [5, 4, 6], [6, 5, 7], [6, 7, 8], [7, 8, 9], [7, 6, 9], [5, 7, 8], [8, 7, 10], [7, 9, 10]]), u = q[1] * H.ri(r, 1, 2), AB = b[0] * u, AC = b[1] * u, BC = b[2] * u, ad = AC * q[0] / q[1], ae = AB * q[0] / q[1], de = BC * q[0] / q[1]; if (BC > 40 || ad > AB * 0.8 || ae > AC * 0.8 || ad < 4 || ae < 4) return null;
        p = tri('ABC', [AB, BC, AC]); p.D = G.at(p.A, p.B, ad / AB); p.E = G.at(p.A, p.C, ae / AC); p = spin(r, p); var hh = 'D 在 AB 上，E 在 AC 上，∠ADE＝∠C。', yy = '∠A 共用，∠ADE＝∠C，△ADE∼△ACB（AA），AD 對應 AC。', gg = { seg: ['ABCA', 'DE'], ang: [['ADE', ''], ['ACB', '']] };
        if (i) { gg.len = [['AD', S(ad)], ['AE', '？']]; return H.Q(hh + 'AB＝' + AB + '、AC＝' + AC + '、AD＝' + ad + ' 公分。AE 是幾公分？', yy + 'AE：AB＝AD：AC＝' + ad + '：' + AC + '，AE＝' + AB + '×' + ad + '÷' + AC + '＝<b>' + ae + '</b> 公分。', cm(ae, [[R(AC * ad, AB), 'DE 和 BC 不平行，AD 對應的是 AC，不是 AB。', 'simmap'], [AC - ae, '這是 EC，題目問 AE。', 'read']]), { ab: AB, ac: AC, ad: ad, k: 2 }, { svg: mix(p, gg) }); }
        gg.len = [['AD', S(ad)], ['BC', S(BC)], ['DE', '？']];
        return H.Q(hh + 'AB＝' + AB + '、AC＝' + AC + '、BC＝' + BC + '、AD＝' + ad + ' 公分。DE 是幾公分？', yy + 'DE：CB＝AD：AC＝' + ad + '：' + AC + '，DE＝' + BC + '×' + ad + '÷' + AC + '＝<b>' + de + '</b> 公分。', cm(de, [[R(BC * ad, AB), 'DE 和 BC 不平行，AD 對應的是 AC，不是 AB。', 'simmap'], [BC - (AC - ad), '相似是乘同一個倍數，不是減一樣多。', 'simmap']]), { ab: AB, ac: AC, bc: BC, ad: ad, k: 0 }, { svg: mix(p, gg) });
      } },
      { k: 'arr', d: 2, n: 5, f: function (r, H, i) {
        var k = H.pick(r, i === 4 ? [[3, 1], [3, 2], [5, 2]] : i < 2 ? [[3, 2], [3, 1], [4, 3], [5, 3], [5, 2]] : [[2, 3], [1, 3], [3, 4], [3, 5], [2, 5]]), m = H.ri(r, 2, 5), u = H.ri(r, Math.ceil(m * m * 0.26), Math.floor(m * m * 0.55)), ab = k[1] * m, de = k[0] * m, s = k[1] * k[1] * u, t = k[0] * k[0] * u, x = 0.25 + 0.5 * r(), h = 2 * s / ab, T = { A: [0, 0], B: [ab, 0], C: [ab * x, h] }, f = two(r, T, scale(T, k[0] / k[1], 'DEF'));   // 三角形的高照面積算，圖才是真的
        if (ab < 4 || de < 4 || Math.max(ab, de) > 30) return null;
        if (i === 4) return H.Q('把 △ABC 的每一邊都放大成 ' + tms(k) + ' 倍，得到 △DEF。△DEF 的面積是 △ABC 的幾倍？', '底變 ' + tms(k) + ' 倍，高也變 ' + tms(k) + ' 倍，面積要乘兩次：' + tms(k) + '×' + tms(k) + '＝<b>' + H.fmt(R(k[0] * k[0], k[1] * k[1]), 'dec') + '</b> 倍。',
          H.num(R(k[0] * k[0], k[1] * k[1]), { suf: '倍', nice: 'dec', err: E([[R(k[0], k[1]), '這是邊長的倍數，面積還要再乘一次。', 'simsq'], [R(2 * k[0], k[1]), '平方是自己乘自己，不是乘 2。', 'simsq']]) }), { k: R(k[0], k[1]) }, { svg: mix(f, { fill: ['ABC', 'DEF'], seg: TT }) });
        var g = H.gcd(ab, de);
        return H.Q(SIM + '，AB＝' + ab + ' 公分，DE＝' + de + ' 公分。△ABC 的面積是 ' + s + ' 平方公分，△DEF 的面積是幾平方公分？', '邊長比 DE：AB＝' + de / g + '：' + ab / g + '，面積比要平方：' + (de / g) * (de / g) + '：' + (ab / g) * (ab / g) + '。△DEF＝' + s + by(k[0] * k[0], k[1] * k[1]) + '＝<b>' + t + '</b> 平方公分。',
          sq(t, [[R(s * k[0], k[1]), '這樣只乘了一次。底和高都變了，邊長比要平方。', 'simsq'], [R(s * 2 * k[0], k[1]), '平方是自己乘自己，不是乘 2。', 'simsq'], [s + de - ab, '面積不是跟著邊長加減。', 'simsq']]), { ab: ab, de: de, s: s }, { svg: mix(f, { fill: ['ABC', 'DEF'], seg: TT, len: [['AB', S(ab)], ['DE', S(de)]] }) });
      } },
      { k: 'peri', d: 2, n: 4, f: function (r, H, i) {
        var k = H.pick(r, KK), b = H.pick(r, BASE), m = H.ri(r, 1, 2), P = b.map(function (x) { return x * k[1] * m; }), Q = b.map(function (x) { return x * k[0] * m; }), j = H.ri(r, 0, 2), p = P[0] + P[1] + P[2], q = Q[0] + Q[1] + Q[2]; if (Math.max.apply(0, P.concat(Q)) > 40 || Math.min.apply(0, P.concat(Q)) < 4) return null;
        var f = two(r, tri('ABC', P), tri('DEF', Q)), L = [[T1[j], S(P[j])], [T2[j], S(Q[j])]], sm = [R(p * k[0] * k[0], k[1] * k[1]), '周長是長度，跟邊長的比一樣，不用平方。', 'simsq'], df = [p + Q[j] - P[j], '每一條邊都要乘倍數，不是只加一次差。', 'simmap'];
        if (i === 0) return H.Q(SIM + '，AB＝' + P[0] + '、BC＝' + P[1] + '、CA＝' + P[2] + '、' + T2[j] + '＝' + Q[j] + ' 公分。△DEF 的周長是幾公分？', '△ABC 的周長是 ' + P.join('＋') + '＝' + p + '。周長比＝邊長比＝' + Q[j] + '：' + P[j] + '，△DEF 的周長＝' + p + '×' + Q[j] + '÷' + P[j] + '＝<b>' + q + '</b> 公分。',
          cm(q, [[p, '這是 △ABC 的周長，還要乘倍數。', 'read'], sm, df]), { P: P, j: j, q: Q[j] }, { svg: mix(f, { seg: TT, len: [['AB', S(P[0])], ['BC', S(P[1])], ['CA', S(P[2])], [T2[j], S(Q[j])]] }) });
        if (i === 2) return H.Q(SIM + '，△ABC 的周長是 ' + p + ' 公分，△DEF 的周長是 ' + q + ' 公分。' + T1[j] + '＝' + P[j] + ' 公分，' + T2[j] + ' 是幾公分？', '邊長比＝周長比，' + T2[j] + '：' + T1[j] + '＝' + q + '：' + p + '＝' + k[0] + '：' + k[1] + '。' + T2[j] + '＝' + P[j] + by(k[0], k[1]) + '＝<b>' + Q[j] + '</b> 公分。',
          cm(Q[j], [[P[j] + q - p, '周長差多少，不是每一邊都差那麼多。', 'simmap'], [R(P[j] * k[1], k[0]), '大的和小的弄反了。', 'simmap']]), { p: p, q: q, x: P[j], back: 1 }, { svg: mix(f, { seg: TT, len: [[T1[j], S(P[j])], [T2[j], '？']] }) });
        return H.Q(SIM + '，' + T1[j] + '＝' + P[j] + ' 公分，' + T2[j] + '＝' + Q[j] + ' 公分。△ABC 的周長是 ' + p + ' 公分，△DEF 的周長是幾公分？', '周長比＝邊長比＝' + Q[j] + '：' + P[j] + '＝' + k[0] + '：' + k[1] + '。△DEF 的周長＝' + p + by(k[0], k[1]) + '＝<b>' + q + '</b> 公分。', cm(q, [sm, df]), { p: p, x: P[j], q: Q[j] }, { svg: mix(f, { seg: TT, len: L }) });
      } },
      // ---------- d3 ----------
      { k: 'back', d: 3, n: 4, f: function (r, H, i) {
        var tr = i % 2, k = H.pick(r, tr ? [[2, 3], [3, 4], [3, 5], [1, 3], [4, 5]] : [[2, 3], [3, 4], [2, 5], [3, 5], [3, 1], [3, 2], [4, 3], [5, 3], [5, 2]]), p = k[0], q = k[1], u = H.ri(r, 2, 6), s = p * p * u, t = q * q * u; if (Math.max(s, t) > 120 || (p === 3 && q === 5 && u === 2)) return null;
        if (tr) {
          var w = tri('ABC', [10, H.ri(r, 9, 13), H.ri(r, 8, 11)]); w.D = G.at(w.A, w.B, p / q); w.E = G.at(w.A, w.C, p / q); w = spin(r, w); var g = { fill: ['ADE'], seg: ['ABCA', 'DE'], par: [['DE', 1], ['BC', 1]] }, h = 'D 在 AB 上，E 在 AC 上，DE 平行 BC。△ADE 的面積是 ' + s + ' 平方公分，';
          return i === 1 ? H.Q(h + '四邊形 DBCE 的面積是 ' + (t - s) + ' 平方公分。AD：AB 是多少？（化成最簡整數比）', '△ADE∼△ABC，要用整個 △ABC 來比：' + s + '＋' + (t - s) + '＝' + t + '。面積比 ' + s + '：' + t + '＝' + p * p + '：' + q * q + '，開根號得到 AD：AB＝<b>' + p + '：' + q + '</b>。',
            H.ex([S(p), S(q)], { form: 'ratio', err: [[[S(p * p), S(q * q)], '這是面積比，邊長比還要開根號。', 'simsq'], [ratio(s, t - s), '四邊形 DBCE 和 △ADE 不相似，要用整個 △ABC。', 'simmap'], [[S(p), S(q - p)], '這是 AD：DB，題目問 AD：AB。', 'propseg']] }), { s: s, t: t, ask: 'AB' }, { svg: mix(w, g) })
            : H.Q(h + '△ABC 的面積是 ' + t + ' 平方公分。AD：DB 是多少？（化成最簡整數比）', '△ADE∼△ABC，面積比 ' + s + '：' + t + '＝' + p * p + '：' + q * q + '，開根號得到 AD：AB＝' + p + '：' + q + '。DB 占 ' + q + '−' + p + '＝' + (q - p) + ' 份，AD：DB＝<b>' + p + '：' + (q - p) + '</b>。',
              H.ex([S(p), S(q - p)], { form: 'ratio', err: [[[S(p), S(q)], '這是 AD：AB，DB 要再減掉 AD。', 'propseg'], [ratio(s, t - s), '面積比要先開根號，才是邊長比。', 'simsq']] }), { s: s, t: t, ask: 'DB' }, { svg: mix(w, g) });
        }
        var T = tri('ABC', [10, H.ri(r, 8, 13), H.ri(r, 8, 12)]), a = i ? '△ABC 的周長：△DEF 的周長' : 'AB：DE';
        return H.Q(SIM + '，△ABC 的面積是 ' + s + ' 平方公分，△DEF 的面積是 ' + t + ' 平方公分。' + a + (i ? '' : ' ') + '是多少？（化成最簡整數比）', '面積比是邊長比的平方。先約分：' + s + '：' + t + '＝' + p * p + '：' + q * q + '，再開根號，' + (i ? '周長比＝邊長比' : a) + '＝<b>' + p + '：' + q + '</b>。',
          H.ex([S(p), S(q)], { form: 'ratio', err: [[[S(p * p), S(q * q)], '這是面積比，' + (i ? '周長' : '邊長') + '比還要開根號。', 'simsq'], [[S(q), S(p)], '順序反了，△ABC 要寫前面。', 'ratio']] }), { s: s, t: t }, { svg: mix(two(r, T, scale(T, q / p, 'DEF')), { fill: ['ABC', 'DEF'], seg: TT }) });
      } },
      { k: 'ovl', d: 3, n: 3, f: function (r, H, i) {
        var p, k = H.pick(r, [[2, 3], [3, 4], [3, 5], [3, 1], [1, 3], [3, 2], [4, 3], [4, 1]]), a = k[0], b = k[1], u = H.ri(r, 1, 5);
        if (i === 0) {
          var m = H.ri(r, 1, 3), s = a * a * u, t = (a + b) * (a + b) * u; if (t > 200 || a * m < 3 || b * m < 3) return null; p = tri('ABC', [10, H.ri(r, 9, 13), H.ri(r, 8, 11)]); p.D = G.at(p.A, p.B, a / (a + b)); p.E = G.at(p.A, p.C, a / (a + b));
          return H.Q('D 在 AB 上，E 在 AC 上，DE 平行 BC。AD＝' + a * m + ' 公分，DB＝' + b * m + ' 公分，△ADE 的面積是 ' + s + ' 平方公分。四邊形 DBCE 的面積是幾平方公分？', '△ADE∼△ABC，AD：AB＝' + a + '：' + (a + b) + '，面積比 ' + a * a + '：' + (a + b) * (a + b) + '。△ABC＝' + s + by((a + b) * (a + b), a * a) + '＝' + t + '，扣掉 △ADE：' + t + '−' + s + '＝<b>' + (t - s) + '</b> 平方公分。',
            sq(t - s, [[t, '這是整個 △ABC，還要扣掉 △ADE。', 'read'], [R(s * b * b, a * a), '四邊形 DBCE 不是三角形，不能直接用 DB 的平方。', 'simmap'], [R(s * b, a), '面積比不是邊長比，要平方，還要跟整個 △ABC 比。', 'simsq']]), { a: a * m, b: b * m, s: s, i: 0 }, { svg: mix(spin(r, p), { fill: ['DBCE'], seg: ['ABCA', 'DE'], par: [['DE', 1], ['BC', 1]] }) });
        }
        if (i === 1) {
          var n = H.ri(r, 2, 4), s1 = a * a * u, all = (a + b) * (a + b) * u; if (all > 200 || a * n < 3 || b * n < 3 || a === 4 && b === 1) return null; var ht = (a + b) * n * (0.5 + 0.2 * r()), x = (r() - 0.5) * n; p = { A: [0, ht], B: [a * n, ht], D: [(a - b) * n / 2 + x, 0], C: [(a + b) * n / 2 + x, 0] }; p.O = G.meet(p.A, p.C, p.B, p.D);
          return H.Q('梯形 ABCD 中，AB 平行 CD，AB＝' + a * n + ' 公分，CD＝' + b * n + ' 公分，對角線交於 O。△OAB 的面積是 ' + s1 + ' 平方公分。整個梯形的面積是幾平方公分？', '△OAB∼△OCD，邊長比 ' + a + '：' + b + '，△OCD＝' + b * b * u + '。OA：OC＝' + a + '：' + b + '，△OBC 和 △OAB 同高，△OBC＝' + a * b * u + '；△OAD 也是 ' + a * b * u + '。全部相加是 <b>' + all + '</b> 平方公分。',
            sq(all, [[(a * a + b * b) * u, '左右還有 △OAD 和 △OBC 兩塊。', 'read'], [R(s1 * (a + b), a), '面積比要用邊長比的平方。', 'simsq'], [(a * a + b * b + a * b) * u, '左右兩塊都要加，不是只加一塊。', 'read']]), { a: a * n, b: b * n, s: s1, i: 1 }, { svg: mix(spin(r, p), { fill: ['OAB'], seg: ['ABCDA', 'AC', 'BD'], par: [['AB', 1], ['DC', 1]], len: [['AB', S(a * n)], ['CD', S(b * n)]] }) });
        }
        var w = H.pick(r, [[12, 6, 4], [15, 10, 6], [30, 20, 12], [20, 30, 12], [30, 15, 10], [24, 12, 8], [12, 24, 8], [10, 15, 6], [18, 9, 6], [21, 28, 12], [28, 21, 12], [35, 14, 10], [24, 40, 15], [40, 24, 15]]), B = w[0], h = w[1], z = w[2], ax = B * (0.3 + 0.4 * r()); if (h / B > 1.6) return null; p = { A: [ax, h], B: [0, 0], C: [B, 0] }; p.D = G.at(p.B, p.A, z / h); p.E = G.at(p.C, p.A, z / h); p.F = [p.E[0], 0]; p.G = [p.D[0], 0];
        return H.Q('三角形 ABC 裡放一個正方形 DEFG，D 在 AB 上，E 在 AC 上，G、F 在 BC 上。BC＝' + B + ' 公分，A 到 BC 的高是 ' + h + ' 公分。正方形的邊長是幾公分？', '設邊長 x。DE 平行 BC，△ADE∼△ABC，小三角形的高是 ' + h + '−x。底的比＝高的比：x：' + B + '＝(' + h + '−x)：' + h + '，' + h + 'x＝' + B + '(' + h + '−x)，x＝<b>' + z + '</b> 公分。',
          cm(z, [[R(h, 2), '正方形的上面那一邊不一定在一半高的地方。', 'simmap'], [R(B, 2), 'D、E 不一定是中點，DE 不一定是 BC 的一半。', 'simmap'], [h - z, '這是上面小三角形的高。', 'read']]), { b: B, h: h, x: ax / B, i: 2 }, { svg: mix(spin(r, p), { fill: ['DEFG'], seg: ['ABCA', 'GDEF'], right: ['DGF', 'EFG'] }) });
      } },
      { k: 'no', d: 3, n: 3, f: function (r, H, i) {
        var Y = ['兩個正方形', '兩個正三角形', '兩個等腰直角三角形', '兩個圓', '兩個正六邊形'], N = ['兩個菱形', '兩個長方形', '兩個等腰三角形', '兩個直角三角形', '兩個平行四邊形', '兩個等腰梯形'], W = { '兩個菱形': '菱形每一邊的比都一樣，但是角可以不同', '兩個長方形': '長方形的角都是 90 度，但是長和寬的比可以不同', '兩個等腰三角形': '等腰三角形的頂角可以大、可以小', '兩個直角三角形': '直角三角形只有一個角固定，另外兩個角可以不同', '兩個平行四邊形': '平行四邊形的角和邊的比都可以不同', '兩個等腰梯形': '等腰梯形的角和邊的比都可以不同' }, V = { '兩個正方形': '角都是 90 度，四邊都一樣長', '兩個正三角形': '角都是 60 度，用 AA 就知道', '兩個等腰直角三角形': '角都是 45、45、90 度，用 AA 就知道', '兩個圓': '圓只要把半徑放大或縮小，就能完全疊起來', '兩個正六邊形': '角都是 120 度，六邊都一樣長' };
        var bad = function (xs) { return xs.map(function (x) { return [x, 'simmap']; }); }, n = H.shuffle(N, r), y = H.shuffle(Y, r);
        if (i === 0) return H.Q('隨便畫兩個同一種圖形，下面哪一組「不一定」相似？', '相似要角都相等，邊的比也都一樣。' + W[n[0]] + '，所以不一定相似的是 <b>' + n[0] + '</b>。其他三組的形狀都固定，只有大小不同。', H.mce(n[0], bad(y.slice(0, 3)), S), {});
        if (i === 1) return H.Q('隨便畫兩個同一種圖形，下面哪一組「一定」相似？', '一定相似的是 <b>' + y[0] + '</b>：' + V[y[0]] + '。其他三組的角或邊的比可以不一樣。', H.mce(y[0], bad(n.slice(0, 3)), S), {});
        var a = H.ri(r, 34, 80), b = H.ri(r, 96, 130), c = H.ri(r, 25, 65); if (a === 60 || a === 45 || c === 45) return null;
        var T = ['有一個角是 ' + a + ' 度的兩個等腰三角形', '有一個角是 ' + b + ' 度的兩個等腰三角形', '有一個角是 ' + c + ' 度的兩個直角三角形', '頂角都是 ' + a + ' 度的兩個等腰三角形'];
        return H.Q('下面哪一組三角形「不一定」相似？', a + ' 度可能是頂角，也可能是底角：角是 ' + a + '、' + (180 - a) / 2 + '、' + (180 - a) / 2 + ' 或 ' + a + '、' + a + '、' + (180 - 2 * a) + '，形狀不同。所以是 <b>' + T[0] + '</b>。' + b + ' 度比 90 大，只能是頂角。', H.mce(T[0], bad(T.slice(1)), S), {});
      } },
      // ---------- 應用題 ----------
      { k: 'wPhoto', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var b = H.pick(r, [[15, 10], [12, 9], [18, 12], [21, 15], [14, 10], [20, 15]]), k = H.pick(r, [[5, 2], [3, 1], [8, 5], [12, 5], [4, 3], [7, 3], [5, 3], [3, 2]]), l = b[0], w = b[1], L = l * k[0] / k[1], W = w * k[0] / k[1]; if (L % 1 || W % 1 || L > 60) return null;
        var g = i ? [W, w, l, L] : [L, l, w, W], N = i ? ['寬', '長'] : ['長', '寬'], p = duo({ A: [0, 0], B: [l, 0], C: [l, w], D: [0, w] }, 0, { E: [0, 0], F: [L, 0], G: [L, W], H: [0, W] }, 0), n = {}; 'ABCDEFGH'.split('').forEach(function (c) { n[c.toLowerCase()] = p[c]; });
        return H.Q('小安有一張長 ' + l + ' 公分、寬 ' + w + ' 公分的照片，要放大成一樣形狀的大照片。大照片的' + N[0] + '是 ' + g[0] + ' 公分，' + N[1] + '是幾公分？', '照片不能變形，長和寬要放大一樣的倍數：' + g[0] + '÷' + g[1] + '＝' + tms(k) + ' 倍。' + N[1] + '＝' + g[2] + '×' + g[0] + '÷' + g[1] + '＝<b>' + g[3] + '</b> 公分。',
          cm(g[3], [[g[2] + g[0] - g[1], '放大是乘同一個倍數，兩邊加一樣多會變形。', 'simmap'], [R(g[1] * g[0], g[2]), N[0] + '要對' + N[0] + '，' + N[1] + '要對' + N[1] + '。', 'simmap']]), { g: g.slice(0, 3) },
          { setupOpts: [g[2] + '×' + g[0] + '÷' + g[1], [g[2] + '＋' + g[0] + '−' + g[1], 'simmap'], [g[1] + '×' + g[0] + '÷' + g[2], 'simmap']], svg: mix(n, { seg: ['abcda', 'efghe'], fill: ['abcd', 'efgh'], len: i ? [['ab', S(l)], ['da', S(w)], ['ef', '？'], ['he', S(W)]] : [['ab', S(l)], ['da', S(w)], ['ef', S(L)], ['he', '？']], label: '原來的照片和放大的照片' }) });
      } },
      { k: 'wMap', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var k = H.pick(r, [20, 30, 40, 50]), s = H.ri(r, 3, 12), a = H.ri(r, 3, 6), t = s * k * k;
        if (!i) return H.Q('地圖上 1 公分代表實際 ' + k + ' 公尺。一座公園在地圖上的面積是 ' + s + ' 平方公分，實際的面積是幾平方公尺？', '地圖和實際的形狀相似。地圖上邊長 1 公分的正方形，實際邊長 ' + k + ' 公尺，面積是 ' + k + '×' + k + '＝' + k * k + ' 平方公尺。' + s + '×' + k * k + '＝<b>' + t + '</b> 平方公尺。',
          H.num(t, { suf: '平方公尺', err: E([[s * k, '面積的兩個方向都要放大，要乘兩次 ' + k + '。', 'simsq'], [s * k * 2, '平方是自己乘自己，不是乘 2。', 'simsq']]) }), { s: s, a: 1, b: k }, { setupOpts: [s + '×' + k + '×' + k, [s + '×' + k, 'simsq'], [s + '×' + k + '×2', 'simsq']] });
        if (t < 3000 || t > 15000) return null;
        return H.Q('地圖上量到一條路長 ' + a + ' 公分，這條路實際是 ' + a * k + ' 公尺。同一張地圖上，操場的面積是 ' + s + ' 平方公分，實際的面積是幾平方公尺？', '先算地圖上 1 公分代表幾公尺：' + a * k + '÷' + a + '＝' + k + '。面積的長和寬都要放大，' + s + '×' + k + '×' + k + '＝<b>' + t + '</b> 平方公尺。',
          H.num(t, { suf: '平方公尺', err: E([[s * k, '面積的兩個方向都要放大，要乘兩次 ' + k + '。', 'simsq'], [s * a * k, '要先算 1 公分代表幾公尺。', 'read'], [s * a * k * a * k, '要先除以 ' + a + '，算出 1 公分代表幾公尺。', 'read']]) }), { s: s, a: a, b: a * k }, { setupOpts: [s + '×(' + a * k + '÷' + a + ')×(' + a * k + '÷' + a + ')', [s + '×' + a * k + '÷' + a, 'simsq'], [s + '×' + a * k + '×' + a * k + '÷' + a, 'simsq']] });
      } },
      { k: 'wModel', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        if (!i) {
          var c = H.pick(r, [[18, 25, 3.5], [24, 18, 2.5], [20, 23, 3], [15, 30, 4], [16, 28, 4], [18, 24, 3.5]]), L = c[0] * c[1], x = c[0] * c[2];
          return H.Q('模型車和真的車形狀相似。模型車長 ' + c[1] + ' 公分，真的車長 ' + L + ' 公分。模型車的輪子直徑是 ' + c[2] + ' 公分，真的輪子直徑是幾公分？', '每個長度都放大一樣的倍數：' + L + '÷' + c[1] + '＝' + c[0] + ' 倍。輪子的直徑是 ' + c[2] + '×' + c[0] + '＝<b>' + x + '</b> 公分。',
            cm(x, [[c[2] * c[0] * c[0], '直徑是長度，乘一次倍數就好，不用平方。', 'simsq'], [c[2] + L - c[1], '放大是用乘的，不是加一樣多。', 'simmap']]), { l: c[1], L: L, d: c[2] }, { setupOpts: [c[2] + '×' + L + '÷' + c[1], [c[2] + '＋' + L + '−' + c[1], 'simmap'], [c[1] + '×' + L + '÷' + c[2], 'simmap']] });
        }
        var n = H.pick(r, [3, 4, 5, 6, 7]), h = H.pick(r, [20, 25, 30]), m = H.ri(r, 5, 12), t = m * n * n;
        return H.Q('雕像的小模型高 ' + h + ' 公分，真的雕像高 ' + h * n + ' 公分，兩個形狀相似。模型的表面塗一層漆用了 ' + m + ' 毫升。真的雕像塗一樣厚的漆，要用幾毫升？', '漆的量跟表面的面積有關。高度放大 ' + h * n + '÷' + h + '＝' + n + ' 倍，面積放大 ' + n + '×' + n + '＝' + n * n + ' 倍，要 ' + m + '×' + n * n + '＝<b>' + t + '</b> 毫升。',
          H.num(t, { suf: '毫升', err: E([[m * n, '塗漆塗的是面積，要乘兩次倍數。', 'simsq'], [2 * m * n, '平方是自己乘自己，不是乘 2。', 'simsq']]) }), { h: h, H: h * n, m: m }, { setupOpts: [m + '×' + n + '×' + n, [m + '×' + n, 'simsq'], [m + '×' + n + '×2', 'simsq']] });
      } },
      { k: 'wCopy', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        if (!i) {
          var c = H.pick(r, [[150, 80, 12, 10], [150, 60, 9, 10], [120, 150, 18, 10], [140, 50, 7, 10], [125, 120, 15, 10], [160, 75, 12, 10]]), n = c[2], s = 25 * H.ri(r, 1, 4), t = s * n * n / 100; if (t % 1) return null;
          return H.Q('影印機設成 ' + c[0] + '%，邊長就變成原來的 ' + c[0] / 100 + ' 倍。小宇把一個面積 ' + s + ' 平方公分的圖案先用 ' + c[0] + '% 影印，再把印出來的用 ' + c[1] + '% 影印一次。最後的圖案面積是幾平方公分？', '邊長一共變成 ' + c[0] / 100 + '×' + c[1] / 100 + '＝' + n / 10 + ' 倍，面積要平方：' + n / 10 + '×' + n / 10 + '＝' + n * n / 100 + ' 倍。' + s + '×' + n * n / 100 + '＝<b>' + t + '</b> 平方公分。',
            sq(t, [[R(s * n, 10), '影印機放大的是邊長，面積還要再乘一次。', 'simsq'], [R(s * (c[0] + c[1] - 100), 100), '兩次影印的倍數要相乘，不是相加減。', 'calc'], [R(s * c[0] * c[0], 10000), '這是第一次影印的面積，後面還有一次。', 'read']]), { a: c[0], b: c[1], s: s });
        }
        var k = H.pick(r, [[3, 2, 150], [6, 5, 120], [7, 5, 140], [8, 5, 160], [4, 5, 80], [3, 5, 60]]), u = H.ri(r, 1, 4), a = k[1] * k[1] * u, b = k[0] * k[0] * u; if (a < 12) return null;
        return H.Q('影印機設成 130%，邊長就變成原來的 1.3 倍。小安有一個面積 ' + a + ' 平方公分的圖案，想印成面積 ' + b + ' 平方公分。影印機要設成百分之幾？', '面積變成 ' + b + '÷' + a + '＝' + H.fmt(R(b, a), 'dec') + ' 倍。邊長的倍數乘自己是 ' + H.fmt(R(b, a), 'dec') + '，所以是 ' + k[2] / 100 + ' 倍，要設成 <b>' + k[2] + '</b>%。',
          H.num(k[2], { suf: '%', err: E([[R(b * 100, a), '這是面積的倍數，影印機設的是邊長的倍數。', 'simsq'], [100 + (b - a), '倍數要用除的，不是相減。', 'calc'], [R(b * 50, a), '倒回去要開根號，不是除以 2。', 'simsq']]) }), { a: a, b: b });
      } }
    ],
    lit: [{ id: 'g9a3-L1',
      ctx: { cap: '把海報放大', text: '校慶快到了，班上先做一張小海報：長 40 公分、寬 30 公分，中間畫了一個三角形的班徽。大家很喜歡，決定再做幾張形狀一樣、比較大的海報，貼在走廊上。每一張大海報都和小海報相似，班徽也一起放大。', svg: mix({ a: [0, 0], b: [40, 0], c: [40, 30], d: [0, 30], e: [14, 11], f: [26, 11], g: [20, 19] }, { fill: ['abcd', 'efg'], seg: ['abcda', 'efge'], len: [['ab', '40'], ['da', '30']], label: '小海報和中間的三角形班徽' }), src: '數字是假設的' },
      qs: [
        { q: '第一張大海報長 100 公分。寬要幾公分才不會變形？', d: 1, t: 'num', a: R(75), suf: '公分', err: [[90, '長和寬要乘同一個倍數，都加 60 公分會變形。', 'simmap'], [12, '放大以後的寬會比 30 公分長。', 'simmap']], why: '長放大 100÷40＝2.5 倍，寬也要放大 2.5 倍：30×2.5＝<b>75</b> 公分。', v: { l: 40, w: 30, L: 100 } },
        { q: '小海報上的班徽面積是 48 平方公分。在長 100 公分的大海報上，班徽的面積是幾平方公分？', d: 2, t: 'num', a: R(300), suf: '平方公分', err: [[120, '這樣只乘了一次。底和高都放大，要乘兩次。', 'simsq'], [240, '平方是自己乘自己，不是乘 2。', 'simsq'], [108, '面積不是跟著長度加一樣多。', 'simsq']], why: '邊長放大 2.5 倍，面積放大 2.5×2.5＝6.25 倍：48×6.25＝<b>300</b> 平方公分。', v: { l: 40, L: 100, s: 48 } },
        { q: '把小海報整張塗上底色，用了 8 毫升顏料。現在有 72 毫升顏料，塗一樣厚，最大可以塗滿一張長幾公分的相似海報？', d: 3, t: 'num', a: R(120), suf: '公分', err: [[360, '9 倍是面積的倍數，邊長的倍數要開根號。', 'simsq'], [180, '倒回去要開根號，不是除以 2。', 'simsq']], why: '顏料是 72÷8＝9 倍，面積就是 9 倍。邊長的倍數乘自己是 9，所以邊長是 3 倍：40×3＝<b>120</b> 公分。', v: { l: 40, w: 30, m: 8, M: 72 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
