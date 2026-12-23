/* 國二 八下 3-2 基本的尺規作圖（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：畫一樣長的線段、一樣大的角、中垂線、角平分線、垂線、平行線的步驟和結果。不考：為什麼（要用全等，g8b7）；正五邊形這類作圖。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖照題目的數字畫，藍色弧先畫、橘色弧後畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, Z0 = [0, 0];
  var dir = function (c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI; };
  // 作圖的圖：o 照 H.fig，多一個 arcs：[圓心, 通過的點, 左右各幾度, 色] 或 [圓心, P, Q, 色]（從 P 逆時針到 Q）；t＝整張圖轉幾度
  // 每條弧下面墊幾段一樣顏色的短線段：H.fig 標字會避開線段，不會避開弧。這些輔助點用希臘字母當名字，不會跟題目的點撞到
  function fig(o, t) {
    var pt = {}, q = {}, n = 0, arc = [], seg = (o.seg || []).slice(); Object.keys(o).forEach(function (k) { if (k !== 'arcs') q[k] = o[k]; });
    var put = function (k, p) { pt[k] = G.turn(p, Z0, t || 0); };
    Object.keys(o.pt).forEach(function (k) { put(k, o.pt[k]); });
    (o.arcs || []).forEach(function (a) {
      var c = o.pt[a[0]], p = o.pt[a[1]], r = G.dist(c, p), d = dir(c, p), e = d, w = 6, ks = '', m, j;
      if (typeof a[2] === 'string') { e = dir(c, o.pt[a[2]]); if (e < d) e += 360; } else w = a[2];
      d -= w; e += w; m = Math.ceil((e - d) / 8); for (j = 0; j <= m; j++) { var k = String.fromCharCode(0x3b1 + n++); ks += k; put(k, G.on(c, r, d + (e - d) * j / m)); }
      arc.push([a[0], ks[0], ks[m], a[3] || 'r']); seg.push([ks, a[3] || 'r']);
    });
    q.pt = pt; q.arc = arc; q.seg = seg; return H.fig(q);
  }
  // 中垂線：AB＝2h、半徑 r；C 在上、D 在下、M 中點、y z 是直線的兩端
  function mid(h, r) { var k = Math.sqrt(r * r - h * h), x = k + h * 0.3; return { A: [-h, 0], B: [h, 0], C: [0, k], D: [0, -k], M: [0, 0], z: [0, x], y: [0, -x] }; }
  var MARC = [['A', 'C', 7, 'b'], ['A', 'D', 7, 'b'], ['B', 'C', 7], ['B', 'D', 7]];
  // 角平分線：∠AOB＝x（A 在下、B 在上），P、Q 在兩邊上、R 在平分線上、z 是平分線的尾端
  function bis(x, d) { var g = d || 0; return { O: Z0, A: G.on(Z0, 6, g), B: G.on(Z0, 6, g + x), P: G.on(Z0, 3, g), Q: G.on(Z0, 3, g + x), R: G.on(Z0, 5, g + x / 2), z: G.on(Z0, 6.2, g + x / 2) }; }
  var pick = function (o, s) { var q = {}; s.split('').forEach(function (k) { q[k] = o[k]; }); return q; };
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: err }); }, deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var s1 = function (o) { return o.s; }, any = function (r) { return H.ri(r, 0, 359); }, tilt = function (r) { return H.ri(r, -35, 35); };
  // [半徑, AB 的一半, C 離 AB 多遠]：每一題各用一列，數字才不會重複；動畫用過的 5-4-3、13-5-12 不放
  var T = [[[17, 8, 15], [34, 30, 16]], [[15, 12, 9], [30, 18, 24]], [[13, 12, 5], [26, 10, 24]], [[25, 15, 20], [20, 16, 12]], [[10, 8, 6], [29, 20, 21]], [[20, 12, 16], [17, 15, 8]], [[25, 20, 15], [29, 21, 20]], [[34, 30, 16], [34, 16, 30]]];
  // 排順序：[步驟, 要先有什麼, 做出什麼]
  var ORD = [
    ['畫 AB 的中垂線', [['圓規張開，寬度超過 AB 的一半', '', 'w'], ['用 A 當圓心，上下各畫一段弧', 'w', 'a'], ['寬度不變，用 B 當圓心畫弧，交在 C、D', 'wa', 'c'], ['用直尺連接 C、D', 'c', 'l']], '先張開圓規，才能從 A、B 畫弧；有了交點，才能連線'],
    ['平分 ∠AOB', [['用 O 當圓心畫弧，和兩邊交在 P、Q', '', 'p'], ['用 P 當圓心，在角的裡面畫弧', 'p', 'a'], ['半徑不變，用 Q 當圓心畫弧，交在 R', 'pa', 'c'], ['用直尺畫射線 OR', 'c', 'l']], '要先有 P、Q，才能用它們當圓心；有了交點 R，才能畫射線'],
    ['用射線 DE 當一邊，畫出和 ∠AOB 一樣大的角', [['用 O 當圓心畫弧，和兩邊交在 P、Q', '', 'p'], ['半徑不變，用 D 當圓心畫弧，和射線交在 E', 'p', 'e'], ['圓規張開 PQ 的寬度，用 E 當圓心畫弧，交在 F', 'pe', 'f'], ['用直尺畫射線 DF', 'f', 'l']], '先在 ∠AOB 上畫弧，再搬到 D；角的開口 PQ 最後才搬到 E'],
    ['過直線 L 上的 P 畫垂線', [['用 P 當圓心畫弧，和 L 交在 A、B', '', 'p'], ['把圓規張大，用 A 當圓心畫弧', 'p', 'a'], ['寬度不變，用 B 當圓心畫弧，交在 C', 'pa', 'c'], ['用直尺連接 P、C', 'c', 'l']], '先用 P 找出 A、B，再從 A、B 畫弧找到 C，最後連線'],
    ['過直線 L 外的 P 畫垂線', [['用 P 當圓心畫弧，和 L 交在 A、B', '', 'p'], ['用 A 當圓心，在 L 的另一邊畫弧', 'p', 'a'], ['半徑不變，用 B 當圓心畫弧，交在 D', 'pa', 'c'], ['用直尺連接 P、D', 'c', 'l']], '先用 P 找出 A、B，再從 A、B 畫弧找到 D，最後連線']
  ];
  // 過線上的點（on）、線外的點（off）畫垂線；st＝畫到第幾步
  function perpOn(st, t) { var p = { P: Z0, A: [-3, 0], B: [3, 0], y: [-5, 0], Z: [5.4, 0] }, a = [['P', 'A', 10, 'b'], ['P', 'B', 10, 'b']]; if (st > 1) { p.C = [0, 4]; p.z = [0, 5.2]; a.push(['A', 'C', 10], ['B', 'C', 10]); } return fig({ pt: p, nm: { Z: 'L' }, dot: 'PAB' + (st > 1 ? 'C' : ''), seg: ['yZ'].concat(st > 1 ? [['Pz', 'g']] : []), arcs: a, right: st > 1 ? ['CPB'] : [], label: '過直線 L 上的 P 畫垂線' }, t); }
  function perpOff(st, t) { var p = { P: [0, 3], A: [-3, 0], B: [3, 0], y: [-5, 0], Z: [5.4, 0] }, a = [['P', 'A', 9, 'b'], ['P', 'B', 9, 'b']]; if (st > 1) { p.D = [0, -3]; p.z = [0, -4]; a.push(['A', 'D', 10], ['B', 'D', 10]); } return fig({ pt: p, nm: { Z: 'L' }, dot: 'PAB' + (st > 1 ? 'D' : ''), seg: ['yZ'].concat(st > 1 ? [['Pz', 'g']] : []), arcs: a, label: '過直線 L 外的 P 畫垂線' }, t); }
  // 畫一樣大的角：左邊 ∠AOB＝x，右邊 ∠EDF；st 1＝兩邊的第一條弧、2＝全部
  function copy(x, st, t, o) {
    var p = bis(x), g = [9, 0], q = { O: p.O, A: p.A, B: p.B, P: p.P, Q: p.Q, D: g, E: [12, 0], x: [15, 0] }, a = [['O', 'P', 'Q', 'b'], st > 1 ? ['D', 'E', 'F', 'b'] : ['D', 'E', 'w', 'b']];
    q.w = G.on(g, 3, x + 12); if (st > 1) { q.F = G.on(g, 3, x); q.v = G.on(g, 6, x); a.push(['E', 'F', 16]); }
    var f = { pt: q, dot: 'ODPQE' + (st > 1 ? 'F' : ''), seg: ['AOB', 'Dx'].concat(st > 1 ? [['Dv', 'g']] : []), arcs: a, w: 330, label: '畫一個和 ∠AOB 一樣大的角' };
    Object.keys(o || {}).forEach(function (k) { f[k] = o[k]; }); return fig(f, t);
  }
  // 過線外的 P 畫平行線：在 P 畫一個和 ∠PAB 一樣大的角
  function para(x, t) { var A = Z0, P = G.on(A, 5, x), p = { A: A, P: P, y: [-1.6, 0], Z: [8, 0], x: G.on(A, 8.2, x), u: [2.4, 0], v: G.on(A, 2.4, x), w: G.on(P, 2.4, x), Q: [P[0] + 2.4, P[1]], z: [P[0] + 5, P[1]], s: [P[0] - 1.6, P[1]] }; return fig({ pt: p, nm: { Z: 'L' }, dot: 'APQ', seg: ['yZ', 'Ax', ['sz', 'g']], arcs: [['A', 'u', 'v', 'b'], ['P', 'Q', 'w', 'b'], ['w', 'Q', 16]], label: '過直線 L 外的 P 畫平行線' }, t); }

  MG.unit({
    id: 'g8b6', pending: '待課本核對', e0: 'constr',
    cards: [
      { t: '直尺只用來畫直線，不看刻度。圓規用來畫弧，也用來搬長度。',
        ex: '圓規張開 AB 的寬度，用 P 當圓心畫弧，和直線交在 Q，<b>PQ＝AB</b>。',
        why: '圓規張開以後寬度不變。針尖在 P，弧上每一點到 P 都是 AB 那麼長。',
        svg: fig({ pt: { A: [0, 3], B: [5, 3], P: Z0, Q: [5, 0], x: [7.5, 0] }, dot: 'ABPQ', seg: [['AB', 'b'], 'Px'], arcs: [['P', 'Q', 12]], tick: [['AB', 1], ['PQ', 1]] }) },
      { t: '中垂線：從兩個端點用一樣的半徑畫弧，連接兩個交點。',
        ex: 'AB＝12，兩次半徑都用 10（比一半 6 長），交在 C、D。CD 垂直 AB，而且 <b>AM＝MB＝6</b>。',
        why: '半徑比 AB 的一半短，兩條弧碰不到；剛好一半，只碰到中點一點，畫不出線。',
        svg: fig({ pt: mid(6, 10), dot: 'ABCD', seg: ['AB', ['yz', 'g']], arcs: MARC, right: ['CMB'] }) },
      { t: '角平分線：先用頂點畫弧找到 P、Q，再從 P、Q 用一樣的半徑畫弧找到 R。',
        ex: '∠AOB＝80 度，畫出 OR，<b>∠AOR＝∠ROB＝40 度</b>。',
        why: 'P、Q 離 O 一樣遠，R 離 P、Q 也一樣遠，所以 OR 不會偏向哪一邊。',
        svg: fig({ pt: bis(80), dot: 'OPQR', seg: ['AOB', ['Oz', 'g']], arcs: [['O', 'P', 'Q', 'b'], ['P', 'R', 8], ['Q', 'R', 8]] }) },
      { t: '畫一樣大的角：先搬半徑，再搬開口的寬度。畫平行線也是用這一招。',
        ex: '∠AOB＝50 度，照著畫出 ∠EDF，<b>∠EDF＝50 度</b>。',
        why: '兩邊的弧半徑一樣，開口 PQ 和 EF 也一樣寬，角的大小就一樣。',
        svg: copy(50, 2) },
      { t: '畫垂線：先用 P 當圓心畫弧，在 L 上找到 A、B，再照中垂線的方法畫。',
        ex: 'P 在 L 上或 L 外都可以，畫出來的線和 L 夾 <b>90 度</b>。',
        why: 'PA＝PB，P 剛好在 AB 的中垂線上，所以畫 AB 的中垂線就會經過 P。',
        svg: perpOff(2) }
    ],
    learn: [
      { steps: 'A', title: '從線外一點畫垂線', k: ['step', 'ord'], frames: [
        { t: 'P 在直線 L 外面。要畫一條線，經過 P，又和 L 垂直。', svg: fig({ pt: { P: [0, 3], y: [-5, 0], Z: [5.4, 0] }, nm: { Z: 'L' }, dot: 'P', seg: ['yZ'] }) },
        { t: '用 P 當圓心畫弧，圓規要張得夠開，弧才會和 L 交在兩點 A、B。', m: 'PA＝PB', svg: perpOff(1) },
        { t: '半徑不變，換 A、B 當圓心，在 L 的另一邊畫弧，交在 D。', m: 'DA＝DB', svg: perpOff(2) },
        { t: '連接 P、D。這條線把 AB 切成一樣長的兩段，也和 L 垂直。P 到 L 的距離就沿著這條線量。', m: 'PD ⊥ L' }] },
      { steps: 'B', title: '把一個角搬到別的地方', k: ['half', 'angc'], frames: [
        { t: '左邊是 ∠AOB，要在右邊的 D 點畫一個一樣大的角。不能用量角器。', svg: fig({ pt: { O: Z0, A: [6, 0], B: G.on(Z0, 6, 50), D: [9, 0], x: [15, 0] }, w: 330, dot: 'OD', seg: ['AOB', 'Dx'] }) },
        { t: '用 O 當圓心畫弧，交在 P、Q。半徑不變，用 D 當圓心也畫一條弧，交在 E。', m: 'OP＝DE', svg: copy(50, 1) },
        { t: '角張多開，看 PQ 有多寬。圓規張開 PQ 的寬度，用 E 當圓心畫弧，交在 F。', m: 'EF＝PQ', svg: copy(50, 2) },
        { t: '畫射線 DF，兩個角就一樣大。弧的半徑換大換小都可以，只要兩邊用一樣的。', m: '∠EDF＝∠AOB' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'step', d: 1, n: 6, f: function (r, H, i) {
        var x = 2 * H.ri(r, 22, 28), t = tilt(r), p, S = [
          function () { p = { A: [0, 3], B: [5, 3], P: Z0, y: [-1, 0], Z: [7.5, 0] }; return ['要在直線 L 上畫線段 PQ，和 AB 一樣長。圓規已經張開 AB 的寬度，下一步是什麼？', '圓規已經帶著 AB 的長，只要搬到 P 就好：<b>寬度不變，用 P 當圓心畫弧</b>，和 L 的交點就是 Q。',
            [{ s: '寬度不變，用 P 當圓心畫弧', c: 'P', r: 1 }, { s: '寬度不變，回 A 點再畫一次弧', c: 'A', r: 1 }, { s: '把寬度加倍，再從 P 點畫弧', c: 'P', r: 2 }, { s: '用直尺的刻度量出 AB 多長' }], fig({ pt: p, nm: { Z: 'L' }, dot: 'ABP', seg: [['AB', 'b'], 'yZ'] }, t)]; },
          function () { p = bis(x); p.D = [9, 0]; p.E = [12, 0]; return ['要用射線 DE 當一邊，畫出和 ∠AOB 一樣大的角。O 和 D 都用同樣的半徑畫好弧，交點是 P、Q 和 E。下一步是什麼？', '角張多開，看 PQ 有多寬。<b>量 PQ 的寬度，用 E 當圓心畫弧</b>，才能把開口搬過去。',
            [{ s: '量 PQ 的寬度，用 E 當圓心畫弧', c: 'E', w: 'PQ' }, { s: '保持 OP 的寬度，再從 E 點畫弧', c: 'E', w: 'OP' }, { s: '量 PQ 的寬度，再回到 D 點畫弧', c: 'D', w: 'PQ' }, { s: '用直尺把 D 點和 Q 點直接連起來' }], copy(x, 1, t)]; },
          function () { p = mid(4, 5.4); return ['要畫 AB 的中垂線。已經用 A 當圓心，在 AB 的兩側各畫一段弧。下一步是什麼？', '兩次的半徑要一樣，交點才會離 A、B 一樣遠：<b>寬度不變，換 B 當圓心畫弧</b>。',
            [{ s: '寬度不變，換 B 當圓心畫弧', c: 'B', r: 1 }, { s: '把寬度縮小，再從 B 點畫弧', c: 'B', r: 0.8 }, { s: '寬度不變，從 AB 中間畫弧', c: 'M', r: 1 }, { s: '用直尺把 A 點和弧連起來' }], fig({ pt: { A: p.A, B: p.B, x: p.C, y: p.D }, dot: 'AB', seg: ['AB'], arcs: [['A', 'x', 16, 'b'], ['A', 'y', 16, 'b']] }, any(r))]; },
          function () { p = bis(x + 14); return ['要平分 ∠AOB。用 O 當圓心畫弧，和兩邊交在 P、Q，也已經用 P 當圓心畫了一段弧。下一步是什麼？', '從 P、Q 畫弧的半徑要一樣，交點才不會歪一邊：<b>半徑和剛才一樣，從 Q 點畫弧</b>。',
            [{ s: '半徑和剛才一樣，從 Q 點畫弧', c: 'Q', r: 1 }, { s: '半徑改小一點，再從 Q 點畫弧', c: 'Q', r: 0.8 }, { s: '半徑和剛才一樣，回 O 點畫弧', c: 'O', r: 1 }, { s: '用直尺連接 P、Q，就平分好了' }], fig({ pt: { O: p.O, A: p.A, B: p.B, P: p.P, Q: p.Q, x: p.R }, dot: 'OPQ', seg: ['AOB'], arcs: [['O', 'P', 'Q', 'b'], ['P', 'x', 16]] }, any(r))]; },
          function () { p = { P: Z0, A: [-3, 0], B: [3, 0] }; return ['P 在直線 L 上，要畫過 P 的垂線。已經用 P 當圓心畫弧，和 L 交在 A、B。下一步是什麼？', 'PA 是 AB 的一半，寬度不變的話，兩條弧只碰到 P 一點。所以要<b>把寬度加大，再從 A、B 畫弧</b>。',
            [{ s: '把寬度加大，再從 A、B 畫弧', c: 'AB', r: 1.6 }, { s: '寬度都不變，再從 A、B 畫弧', c: 'AB', r: 1 }, { s: '把寬度加大，再從 P 畫一次弧', c: 'P', r: 1.6 }, { s: '用直尺把 A 和 B 兩點連起來' }], perpOn(1, t)]; },
          function () { p = { P: [0, 3], A: [-3, 0], B: [3, 0] }; return ['P 在直線 L 外，要畫過 P 的垂線。已經用 P 當圓心畫弧，和 L 交在 A、B。下一步是什麼？', '從 A、B 用同樣的半徑畫弧，交點離 A、B 一樣遠，再和 P 連起來就垂直 L。所以是<b>用同樣的半徑，從 A、B 畫弧</b>。',
            [{ s: '用同樣的半徑，從 A、B 畫弧', c: 'AB', r: 1 }, { s: '從 A、B 畫弧，B 的半徑小一點', c: 'AB', r: 1, r2: 0.8 }, { s: '用同樣的半徑，再從 P 點畫弧', c: 'P', r: 1 }, { s: '用直尺把 P 和 A 連成一條線' }], perpOff(1, t)]; }][i](), o = S[2];
        return H.Q(S[0], S[1], H.mce(o[0], [[o[1], 'constr'], [o[2], 'constr'], [o[3], 'constr']], s1), { i: i, pt: p }, { svg: S[3] });
      } },
      { k: 'tool', d: 1, n: 3, f: function (r, H, i) {
        var S = [['尺規作圖的時候，直尺可以拿來做哪一件事？', '尺規作圖的直尺當成沒有刻度，只能<b>畫一條通過兩點的直線</b>。量長度、量角度都不行。', 'ruler', [['畫一條通過兩點的直線', 'ruler', 'line'], ['量出一段線有幾公分長', 'ruler', 'measure'], ['量出一個角張開了幾度', 'ruler', 'angle'], ['畫出一段半徑固定的弧', 'compass', 'arc']]],
          ['圓規張開以後，寬度不會變。所以圓規除了畫弧，還可以做哪一件事？', '寬度不變，就能帶著一段長度走，<b>把線段的長搬到別處</b>。', 'compass', [['把線段的長搬到別處', 'compass', 'copy'], ['把兩個點連成一直線', 'ruler', 'line'], ['讀出一個角是多少度', 'compass', 'angle'], ['讀出線段是幾公分長', 'compass', 'measure']]],
          ['小宇畫 AB 的中垂線時做了下面幾件事。哪一件不合尺規作圖的規定？', '尺規作圖不看刻度，所以<b>用刻度量出 AB 的中點</b>不可以。中點要靠兩條弧的交點找。', 'no', [['用刻度量出 AB 的中點', 'ruler', 'measure'], ['用直尺連接兩條弧的交點', 'ruler', 'line'], ['用圓規從 B 點上下畫弧', 'compass', 'arc'], ['讓圓規一直保持原來的寬度', 'compass', 'copy']]]][i];
        var o = S[3].map(function (x) { return { s: x[0], t: x[1], d: x[2] }; });
        return H.Q(S[0], S[1], H.mce(o[0], [[o[1], 'constr'], [o[2], 'constr'], [o[3], 'constr']], s1), { ask: S[2] });
      } },
      { k: 'len', d: 1, n: 5, f: function (r, H, i) {
        var t = tilt(r), n, a, b, k, p, g;
        if (i < 2) {
          n = H.ri(r, 7, 24); if (n === 10 || n === 8) return null; p = mid(n, n * H.pick(r, [1.2, 1.3, 1.4])); g = { pt: p, dot: 'ABCD', seg: ['AB', ['yz', 'g']], arcs: MARC, len: i ? [['AM', String(n)]] : [['AM', '？']] };
          return i ? H.Q('用尺規畫出 AB 的中垂線 CD，和 AB 交在 M。量到 AM＝' + n + ' 公分，AB 是幾公分？', '中垂線通過 AB 的中點，AB 是 AM 的 2 倍：' + n + '×2＝<b>' + 2 * n + '</b> 公分。', cm(2 * n, [[n, 'AM 只是 AB 的一半。', 'bisect'], [n / 2, 'AB 比 AM 長，要乘 2，不是除以 2。', 'calc']]), { i: i, n: n }, { svg: fig(g, t) })
            : H.Q('線段 AB 長 ' + 2 * n + ' 公分。用尺規畫出 AB 的中垂線 CD，和 AB 交在 M。AM 是幾公分？', '中垂線通過 AB 的中點，把 AB 分成一樣長的兩段：' + 2 * n + '÷2＝<b>' + n + '</b> 公分。', cm(n, [[2 * n, '這是整段 AB 的長，AM 只有一半。', 'bisect'], [n / 2, '只要平分一次，除以 2 就好。', 'calc']]), { i: i, n: 2 * n }, { svg: fig(g, t) });
        }
        if (i === 4) {
          a = H.ri(r, 4, 12); k = H.ri(r, 3, 5); p = { A: [0, a], B: [a, a], P: Z0, Q: [k * a, 0], z: [(k + 0.5) * a, 0] }; g = [];
          for (n = 1; n < k; n++) p['uvwx'[n - 1]] = [n * a, 0]; for (n = 0; n < k; n++) g.push([n ? 'uvwx'[n - 1] : 'P', n === k - 1 ? 'Q' : 'uvwx'[n], 14]);
          return H.Q('AB 長 ' + a + ' 公分。圓規張開 AB 的寬度，從 P 開始，在射線上往同一個方向連續畫 ' + k + ' 次，最後的交點是 Q。PQ 是幾公分？', '圓規每畫一次就前進一個 AB 的長，畫 ' + k + ' 次：' + a + '×' + k + '＝<b>' + a * k + '</b> 公分。', cm(a * k, [[a * (k - 1), '少算了一段，第 1 次就從 P 前進了。', 'seqn'], [a * (k + 1), '多算了一段。', 'seqn'], [a, '這只是一次的長度。', 'read']]), { i: i, a: a, k: k }, { svg: fig({ pt: p, dot: 'ABPQ', seg: [['AB', 'b'], 'Pz'], arcs: g, len: [['AB', String(a)]] }, t) });
        }
        a = H.ri(r, 9, 20); b = H.ri(r, 4, a - 3); if (a === 2 * b || a === 3 * b) return null; var back = i === 3, e = back ? a - b : a + b, m = Math.max(a, e), y = 0.32 * m;
        p = { A: [0, 2 * y], B: [a, 2 * y], C: [0, y], D: [b, y], P: Z0, Q: [a, 0], R: [e, 0], z: [m * 1.15, 0] };
        return H.Q('AB 長 ' + a + ' 公分，CD 長 ' + b + ' 公分。在射線上先用圓規畫出 PQ＝AB，再用 Q 當圓心，' + (back ? '往回（靠近 P 的方向）' : '往外（離開 P 的方向）') + '畫出 QR＝CD。PR 是幾公分？', (back ? '往回畫，是從 AB 的長裡扣掉 CD 的長：' : '往外畫，是把兩段接起來：') + a + (back ? '−' : '＋') + b + '＝<b>' + e + '</b> 公分。',
          cm(e, [[back ? a + b : a - b, back ? 'R 是往回畫的，要用減的。' : 'R 是往外畫的，要用加的。', 'read'], [back ? b : a, back ? '這是 QR 的長。' : '這是 PQ 的長。', 'read']]), { i: i, a: a, b: b }, { svg: fig({ pt: p, dot: 'ABCDPQR', seg: [['AB', 'b'], ['CD', 'r'], 'Pz'], arcs: [['P', 'Q', 9, 'b'], ['Q', 'R', back ? 16 : 14]], len: [['AB', String(a)], ['CD', String(b)]] }, t) });
      } },
      { k: 'half', d: 1, n: 5, f: function (r, H, i) {
        var t = any(r), x, p, g = function (l) { return fig({ pt: p, dot: 'OPQR', seg: ['AOB', ['Oz', 'g']], arcs: [['O', 'P', 'Q', 'b'], ['P', 'R', 8], ['Q', 'R', 8]], ang: l }, t); };
        if (i === 0 || i === 4) { x = 2 * H.ri(r, i ? 48 : 24, i ? 76 : 44); if (x === 60 || x === 120 || x === 80) return null; p = bis(x); return H.Q('∠AOB＝' + x + ' 度。照圖上的方法用尺規畫出射線 OR，∠AOR 是幾度？', '從 P、Q 用一樣的半徑畫弧，OR 就是角平分線，兩邊各一半：' + x + '÷2＝<b>' + x / 2 + '</b> 度。', deg(x / 2, [[x, '這是整個 ∠AOB，∠AOR 只有一半。', 'bisect'], [180 - x, '這裡不是用 180 度去減，是把角平分。', 'read']]), { i: 0, x: x }, { svg: g([['AOR', '？']]) }); }
        if (i === 1) { x = H.ri(r, 24, 74); if (x === 60 || x === 30 || x === 40) return null; p = bis(2 * x); return H.Q('用尺規畫出 ∠AOB 的平分線 OR，量到 ∠AOR＝' + x + ' 度。∠AOB 是幾度？', '角平分線把角分成一樣大的兩半，∠AOB 是 ∠AOR 的 2 倍：' + x + '×2＝<b>' + 2 * x + '</b> 度。', deg(2 * x, [[x, '這只是一半，整個角還要乘 2。', 'bisect'], [H.R(x, 2), '從一半找整個角，要乘 2。', 'calc']]), { i: 1, x: x }, { svg: g([['AOR', x + '°']]) }); }
        if (i === 2) { x = H.ri(r, 32, 68); if (x === 60 || x === 45 || x === 50) return null; return H.Q('∠AOB＝' + x + ' 度。用尺規在 D 點畫出和它一樣大的 ∠EDF。如果兩邊畫弧的半徑都改成 2 倍，畫出來的 ∠EDF 是幾度？', '角的大小看兩邊張多開，跟弧的半徑沒有關係。兩邊用一樣的半徑，畫出來還是 <b>' + x + '</b> 度。', deg(x, [[2 * x, '半徑變大，角不會跟著變大。', 'constr'], [H.R(x, 2), '角的大小跟半徑沒有關係。', 'constr'], [180 - x, '是畫一樣大的角，不用拿 180 度去減。', 'read']]), { i: 2, x: x }, { svg: copy(x, 2, tilt(r), { ang: [['AOB', x + '°']] }) }); }
        x = H.ri(r, 20, 70); if (Math.abs(x - 45) < 4 || x === 30 || x === 60) return null; t = tilt(r) + H.pick(r, [0, 180]);
        return H.Q('過直線 L 上的 P，用尺規畫出 L 的垂線 PC。射線 PD 在 PC 和 PB 中間，∠CPD＝' + x + ' 度。∠DPB 是幾度？', '畫出來的是垂線，∠CPB＝90 度，扣掉 ∠CPD：90−' + x + '＝<b>' + (90 - x) + '</b> 度。', deg(90 - x, [[180 - x, '∠CPB 是直角 90 度，不是 180 度。', 'constr'], [x, '兩個角合起來是 90 度，不一定一樣大。', 'bisect']]), { i: 3, x: x },
          { svg: fig({ pt: { P: Z0, A: [-3, 0], B: [3, 0], y: [-5, 0], Z: [5.4, 0], C: [0, 4], z: [0, 5.2], D: G.on(Z0, 5, 90 - x) }, nm: { Z: 'L' }, dot: 'PABC', seg: ['yZ', ['Pz', 'g'], 'PD'], arcs: [['P', 'A', 10, 'b'], ['P', 'B', 10, 'b'], ['A', 'C', 10], ['B', 'C', 10]], ang: [['CPD', x + '°'], ['DPB', '？', 'b']] }, t) });
      } },
      // ---------- d2 ----------
      { k: 'ord', d: 2, n: 5, f: function (r, H, i) {
        var O = ORD[i], N = '甲乙丙丁', sh = H.shuffle([0, 1, 2, 3], r), st = {}, ans = '', t = tilt(r), W = [], p;   // sh[j]＝第 j 個（甲乙丙丁）是第幾步
        if (sh.join('') === '0123') return null;
        sh.forEach(function (x, j) { st[N[j]] = O[1][x].slice(1); }); [0, 1, 2, 3].forEach(function (x) { ans += N[sh.indexOf(x)]; });
        var sw = function (s, a, b) { s = s.split(''); var y = s[a]; s[a] = s[b]; s[b] = y; return s.join(''); }, c = H.ri(r, 0, 2); W = [sw(ans, c, c + 1), sw(ans, 0, 3), sw(sw(ans, 0, 1), 2, 3), sw(sw(ans, 1, 2), c, 3)];
        var svg = i === 0 ? fig({ pt: pick(mid(6, 8), 'ABCDyz'), dot: 'ABCD', seg: ['AB', ['yz', 'g']], arcs: MARC }, t) : i === 1 ? (p = bis(2 * H.ri(r, 28, 55)), fig({ pt: p, dot: 'OPQR', seg: ['AOB', ['Oz', 'g']], arcs: [['O', 'P', 'Q', 'b'], ['P', 'R', 8], ['Q', 'R', 8]] }, any(r))) : i === 2 ? copy(H.ri(r, 40, 65), 2, t) : i === 3 ? perpOn(2, t) : perpOff(2, t);
        return H.Q('要' + O[0] + '。下面四個步驟，照順序怎麼排？<br>' + sh.map(function (x, j) { return N[j] + '：' + O[1][x][0]; }).join('<br>'), O[2] + '。順序是 <b>' + ans.split('').join('→') + '</b>。',
          H.mce(ans, H.shuffle(W, r).map(function (w) { return [w, 'constr']; }), function (s) { return s.split('').join('→'); }), { st: st }, { svg: svg });
      } },
      { k: 'rad', d: 2, n: 4, f: function (r, H, i) {
        var t = tilt(r), cmS = function (x) { return H.fmt(x, 'dec') + ' 公分'; }, n = 2 * H.ri(r, 7, 15), h = n / 2, e, svg = fig({ pt: { A: Z0, B: [n, 0] }, dot: 'AB', seg: ['AB'], len: [['AB', String(n)]], h: 200 }, t + H.pick(r, [0, 60, 90]));
        if (i === 0) { e = h + H.ri(r, 1, 3); return H.Q('AB 長 ' + n + ' 公分。要用 A、B 當圓心，拿一樣的半徑畫弧，找出 AB 的中垂線。半徑選哪一個可以？', '半徑要比 AB 的一半長，兩條弧才會交在兩點。一半是 ' + h + ' 公分，只有 <b>' + e + ' 公分</b>比它長。', H.mce(e, [[h, 'constr'], [h - H.ri(r, 1, 2), 'constr'], [h - H.ri(r, 3, 4), 'constr']], cmS), { i: i, n: n }, { svg: svg }); }
        if (i === 1) { e = h - H.ri(r, 0, 2); return H.Q('AB 長 ' + n + ' 公分。用 A、B 當圓心，拿一樣的半徑畫弧，要找 AB 的中垂線。半徑選哪一個會畫不出來？', '半徑要比 AB 的一半（' + h + ' 公分）長，兩條弧才會交在兩點。<b>' + e + ' 公分</b>' + (e === h ? '剛好是一半，只碰到中點一點' : '比一半短，兩條弧碰不到') + '。', H.mce(e, [[h + H.ri(r, 1, 2), 'constr'], [h + H.ri(r, 3, 5), 'constr'], [n, 'constr']], cmS), { i: i, n: n }, { svg: svg }); }
        if (i === 2) { n = H.ri(r, 7, 14); e = n + H.ri(r, 1, 3); return H.Q('P 離直線 L 有 ' + n + ' 公分。要過 P 畫 L 的垂線，先用 P 當圓心畫弧，和 L 交在兩點。半徑選哪一個可以？', '半徑要比 P 到 L 的距離 ' + n + ' 公分長，弧才會和 L 交在兩點，所以選 <b>' + e + ' 公分</b>。剛好 ' + n + ' 公分只會碰到一點。', H.mce(e, [[n, 'constr'], [n - H.ri(r, 1, 2), 'constr'], [n - H.ri(r, 3, 4), 'constr']], cmS), { i: i, n: n }, { svg: fig({ pt: { P: [0, n], x: Z0, y: [-n, 0], Z: [n, 0] }, nm: { Z: 'L' }, dot: 'P', seg: ['yZ', 'Px-'], right: ['PxZ'], len: [['Px', String(n)]], h: 200 }, t) }); }
        return H.Q('AB 長 ' + n + ' 公分。用 A、B 當圓心，拿一樣的半徑畫弧，要交在兩點。如果半徑是整數公分，最少要幾公分？', '半徑要「超過」AB 的一半。一半是 ' + h + ' 公分，剛好 ' + h + ' 公分只碰到一點，所以最少要 <b>' + (h + 1) + ' 公分</b>。', H.mce(h + 1, [[h, 'constr'], [n, 'constr'], [n + 1, 'constr'], [h + 5, 'constr']], cmS), { i: i, n: n }, { svg: svg });
      } },
      { k: 'angc', d: 2, n: 5, f: function (r, H, i) {
        var x, y, t = any(r), p, a, b;
        if (i === 0) { x = 4 * H.ri(r, 19, 38); if (x === 120 || x === 80) return null; p = { O: Z0, A: G.on(Z0, 6, 0), B: G.on(Z0, 6, x), C: G.on(Z0, 6, x / 2), D: G.on(Z0, 6, x / 4) }; return H.Q('∠AOB＝' + x + ' 度。先用尺規畫出 ∠AOB 的平分線 OC，再畫出 ∠AOC 的平分線 OD。∠DOB 是幾度？', '平分一次，∠AOC＝∠COB＝' + x / 2 + ' 度；再平分一次，∠DOC＝' + x / 4 + ' 度。∠DOB＝' + x / 4 + '＋' + x / 2 + '＝<b>' + 3 * x / 4 + '</b> 度。', deg(3 * x / 4, [[x / 4, '這是 ∠AOD，題目問的是 ∠DOB。', 'read'], [x / 2, '這是 ∠COB，還要加上 ∠DOC。', 'bisect']]), { i: i, x: x }, { svg: fig({ pt: p, dot: 'O', seg: ['AOB', ['OC', 'g'], ['OD', 'b']], ang: [['DOB', '？']] }, t) }); }
        if (i === 1) { x = 2 * H.ri(r, 17, 64); if (x === 60 || x === 120 || Math.abs(x - 90) < 5) return null; p = { O: Z0, A: [-6, 0], B: [6, 0], C: G.on(Z0, 5.5, 180 - x), D: G.on(Z0, 5.5, (180 - x) / 2) }; return H.Q('A、O、B 在同一條直線上，∠AOC＝' + x + ' 度。用尺規畫出 ∠COB 的平分線 OD，∠COD 是幾度？', '先找 ∠COB＝180−' + x + '＝' + (180 - x) + ' 度，OD 把它平分：' + (180 - x) + '÷2＝<b>' + (180 - x) / 2 + '</b> 度。', deg((180 - x) / 2, [[180 - x, '這是 ∠COB，還要平分。', 'bisect'], [x / 2, '平分的是 ∠COB，不是 ∠AOC。', 'read']]), { i: i, x: x }, { svg: fig({ pt: p, dot: 'O', seg: ['AB', 'OC', ['OD', 'g']], ang: [['AOC', x + '°'], ['COD', '？', 'b']] }, t) }); }
        if (i === 2) { var out = r() < 0.5, g = [10.5, 0]; x = H.ri(r, 52, 88); y = H.ri(r, 24, 44); if (x === 2 * y || x === 60 || y === 30) return null; a = out ? x + y : x - y; if (a === y) return null;
          return H.Q('∠AOB＝' + x + ' 度，∠CDE＝' + y + ' 度。用尺規以 OB 為一邊，在 ∠AOB 的' + (out ? '外面' : '裡面') + '畫出 ∠BOF，和 ∠CDE 一樣大。∠AOF 是幾度？', '∠BOF 和 ∠CDE 一樣大，是 ' + y + ' 度。畫在' + (out ? '外面，兩個角接起來：' + x + '＋' : '裡面，要從 ∠AOB 扣掉：' + x + '−') + y + '＝<b>' + a + '</b> 度。', deg(a, [[out ? x - y : x + y, out ? '畫在外面，要用加的。' : '畫在裡面，要用減的。', 'read'], [y, '這是 ∠BOF，題目問 ∠AOF。', 'read']]), { i: i, x: x, y: out ? y : -y },
            { svg: fig({ pt: { O: Z0, A: [6, 0], B: G.on(Z0, 6, x), F: G.on(Z0, 6, a), D: g, C: [15.5, 0], E: G.on(g, 5, y) }, w: 330, dot: 'OD', seg: ['AOB', 'CDE', ['OF', 'g']], ang: [['CDE', y + '°', 'b'], out ? ['AOB', x + '°'] : ['AOF', '？']] }, tilt(r)) }); }
        if (i === 3) { x = 2 * H.ri(r, 38, 72); y = H.ri(r, 17, x / 2 - 16); if (x === 120 || x === 90 || 4 * y === x || x === 80) return null; p = { O: Z0, A: [6, 0], B: G.on(Z0, 6, x), C: G.on(Z0, 6, x / 2), D: G.on(Z0, 6, x - y) }; return H.Q('∠AOB＝' + x + ' 度，用尺規畫出它的平分線 OC。射線 OD 在 OC 和 OB 中間，∠BOD＝' + y + ' 度。∠COD 是幾度？', 'OC 平分 ∠AOB，所以 ∠COB＝' + x + '÷2＝' + x / 2 + ' 度。扣掉 ∠BOD：' + x / 2 + '−' + y + '＝<b>' + (x / 2 - y) + '</b> 度。', deg(x / 2 - y, [[x - y, '要先平分 ∠AOB，再扣掉 ∠BOD。', 'bisect'], [x / 2, '這是 ∠COB，還要扣掉 ∠BOD。', 'read']]), { i: i, x: x, y: y }, { svg: fig({ pt: p, dot: 'O', seg: ['AOB', ['OC', 'g'], 'OD'], ang: [['BOD', y + '°'], ['COD', '？', 'b']] }, t) }); }
        b = H.ri(r, 34, 78); var c = H.ri(r, 34, 78); a = 180 - b - c; y = 180 - b - a / 2; if (a % 2 || Math.abs(b - c) < 10 || a < 44 || a === 60 || Math.abs(a - b) < 3 || Math.abs(a - c) < 3) return null; p = G.asa(b, 10, c); p.D = G.meet(p.A, G.turn(p.B, p.A, a / 2), p.B, p.C);
        return H.Q('三角形 ABC 中，∠B＝' + b + ' 度，∠C＝' + c + ' 度。用尺規畫出 ∠BAC 的平分線，和 BC 交在 D。∠ADB 是幾度？', '∠BAC＝180−' + b + '−' + c + '＝' + a + ' 度，平分後 ∠BAD＝' + a / 2 + ' 度。三角形 ABD：180−' + b + '−' + a / 2 + '＝<b>' + y + '</b> 度。', deg(y, [[90, '角平分線不一定和對邊垂直。', 'bisect'], [180 - b - a, '∠BAC 要先平分，只扣一半。', 'bisect'], [a / 2, '這是 ∠BAD，題目問 ∠ADB。', 'read']]), { i: i, b: b, c: c }, { svg: fig({ pt: p, seg: ['ABCA', ['AD', 'g']], ang: [['ABC', b + '°'], ['ACB', c + '°'], ['ADB', '？', 'b']] }, t) });
      } },
      { k: 'perp', d: 2, n: 5, f: function (r, H, i) {
        var e = H.pick(r, T[i]), R = e[0], h = e[1], k = e[2], p = mid(h, R), t = tilt(r) + H.pick(r, [0, 90]), sq = '√{' + R + '²−', S;
        var g = function (len, seg) { return fig({ pt: p, dot: 'ABCD', seg: ['AB', ['yz', 'g'], 'AC'].concat(seg || []), arcs: MARC, len: [['AC', String(R)]].concat(len || []) }, t); }, pre = 'AB 長 ' + 2 * h + ' 公分。用 A、B 當圓心，半徑都是 ' + R + ' 公分畫弧，交在 C、D。';
        if (i === 0) return H.Q(pre + 'CD 和 AB 交在 M，CM 是幾公分？', 'CD 是 AB 的中垂線，AM＝' + h + '，∠AMC＝90 度，AC 就是半徑 ' + R + '。CM＝' + sq + h + '²}＝<b>' + k + '</b> 公分。', cm(k, [[2 * k, '這是 CD 的長，CM 只有一半。', 'read'], [R - h, '直角三角形的邊要用平方算，不能直接減。', 'pythadd'], [R, '這是半徑 AC，不是 CM。', 'perp']]), { i: i, R: R, h: h }, { svg: g([['CM', '？']]) });
        if (i === 1) return H.Q(pre + 'CD 是幾公分？', 'CD 和 AB 垂直，也通過 AB 的中點，中點到 A 是 ' + h + '。C 到 AB 是 ' + sq + h + '²}＝' + k + '，D 在另一邊也一樣，所以 CD＝' + k + '×2＝<b>' + 2 * k + '</b> 公分。', cm(2 * k, [[k, '這只有 C 到 AB，還有 D 那一半。', 'read'], [2 * R, '半徑是斜的，CD 比兩條半徑接起來短。', 'perp'], [2 * (R - h), '直角三角形的邊要用平方算，不能直接減。', 'pythadd']]), { i: i, R: R, h: h }, { svg: g() });
        if (i === 2) return H.Q('用 A、B 當圓心，半徑都是 ' + R + ' 公分畫弧，交在 C、D。量到 CD＝' + 2 * k + ' 公分，AB 是幾公分？', 'AB 和 CD 互相垂直，也都通過對方的中點 M。CM＝' + k + '，AM＝' + sq + k + '²}＝' + h + '，AB＝' + h + '×2＝<b>' + 2 * h + '</b> 公分。', cm(2 * h, [[h, '這是 AM，AB 還要乘 2。', 'read'], [2 * R, '半徑是斜的，AB 比兩條半徑接起來短。', 'perp'], [2 * (R - k), '直角三角形的邊要用平方算，不能直接減。', 'pythadd']]), { i: i, R: R, h: k }, { svg: g() });
        if (i === 3) { S = { P: [0, k], A: [-h, 0], B: [h, 0], D: [0, -k], M: Z0, y: [-h * 1.4, 0], Z: [h * 1.5, 0], z: [0, -k * 1.15] }; return H.Q('P 在直線 L 外。用 P 當圓心，半徑 ' + R + ' 公分畫弧，和 L 交在 A、B，AB＝' + 2 * h + ' 公分。接著畫出過 P 的垂線 PM，M 在 L 上。P 到 L 的距離是幾公分？', '距離要沿著垂線量，就是 PM。M 是 AB 的中點，AM＝' + h + '，PA＝' + R + '，PM＝' + sq + h + '²}＝<b>' + k + '</b> 公分。', cm(k, [[R, 'PA 是斜的，不是距離。', 'perp'], [R - h, '直角三角形的邊要用平方算，不能直接減。', 'pythadd']]), { i: i, R: R, h: h }, { svg: fig({ pt: S, nm: { Z: 'L' }, dot: 'PABD', seg: ['yZ', 'PA', ['Pz', 'g']], arcs: [['P', 'A', 7, 'b'], ['P', 'B', 7, 'b'], ['A', 'D', 9], ['B', 'D', 9]], right: ['PMB'], len: [['PA', String(R)]] }, tilt(r)) }); }
        return H.Q(pre + '把 A、C、B、D 照順序連起來，圍成的四邊形周長是幾公分？', '四條邊 AC、CB、BD、DA 都是畫弧的半徑，都是 ' + R + ' 公分：' + R + '×4＝<b>' + 4 * R + '</b> 公分。', cm(4 * R, [[2 * h + 2 * k, '這是 AB 和 CD 相加，它們在四邊形裡面，不是邊。', 'read'], [2 * R, '四邊形有 4 條邊，只算到 2 條。', 'read'], [2 * R + 2 * h, 'AB 不是四邊形的邊。', 'read']]), { i: i, R: R, h: h }, { svg: g([], ['CBDA']) });
      } },
      // ---------- d3 ----------
      { k: 'fig', d: 3, n: 4, f: function (r, H, i) {
        var t = tilt(r), N = { on: 'P 在線上，畫 L 的垂線', off: '從直線外一點畫垂線', par: '過線外一點畫平行線', cp: '畫另一個一樣大的角', bi: '把一個角平分成兩半', mid: '畫一條線段的中垂線' }, x = 2 * H.ri(r, 27, 36), o = function (k) { return { s: N[k], k: k }; }, p, S;
        if (x === 60) return null;
        if (i === 0) S = ['看圖裡的弧和交點。直線 PD 是用哪一種作圖畫出來的？', 'P 在 L 外。先從 P 畫弧找到 A、B，再從 A、B 畫弧找到 D，PD 就和 L 垂直。這是<b>從直線外一點畫垂線</b>。', 'off', ['on', 'par', 'cp'], perpOff(2, t), { L: [[-3, 0], [3, 0]], P: [0, 3], R: [0, -3] }];
        else if (i === 1) S = ['看圖裡的弧和交點。右邊的射線 DF 是用哪一種作圖畫出來的？', '兩邊先畫半徑一樣的弧，再把 PQ 的寬度搬到 E，找到 F。∠EDF 就和 ∠AOB 一樣大。這是<b>畫另一個一樣大的角</b>。', 'cp', ['bi', 'off', 'mid'], copy(x - 10, 2, t), { ang: [[[6, 0], Z0, G.on(Z0, 6, x - 10)], [[12, 0], [9, 0], G.on([9, 0], 3, x - 10)]], ray: [Z0, [6, 0], G.on(Z0, 6, x - 10), G.on([9, 0], 3, x - 10)] }];
        else if (i === 2) { p = G.on(Z0, 5, x); S = ['看圖裡的弧和交點。直線 PQ 是用哪一種作圖畫出來的？', '先連 AP，再用 P 當頂點畫一個和 A 那裡一樣大的角，兩條線朝同一個方向。PQ 和 L 平行，這是<b>過線外一點畫平行線</b>。', 'par', ['off', 'bi', 'mid'], para(x, t), { L: [[-3, 0], [3, 0]], P: p, R: [p[0] + 2.4, p[1]], ray: [p, Z0, G.on(p, 2, x), [p[0] + 2.4, p[1]]] }]; }
        else { p = bis(x + 20); S = ['看圖裡的弧和交點。射線 OR 是用哪一種作圖畫出來的？', '從 O 畫弧找到 P、Q，再從 P、Q 用一樣的半徑畫弧，交在角的裡面。OR 把 ∠AOB 切成一樣大的兩塊，這是<b>把一個角平分成兩半</b>。', 'bi', ['cp', 'off', 'par'], fig({ pt: p, dot: 'OPQR', seg: ['AOB', ['Oz', 'g']], arcs: [['O', 'P', 'Q', 'b'], ['P', 'R', 8], ['Q', 'R', 8]] }, any(r)), { ray: [p.O, p.A, p.B, p.R], L: [p.O, p.A], P: p.O, R: p.R }]; }
        return H.Q(S[0], S[1], H.mce(o(S[2]), S[3].map(function (k) { return [o(k), 'constr']; }), s1), S[5], { svg: S[4] });
      } },
      { k: 'comb', d: 3, n: 6, f: function (r, H, i) {
        var t = tilt(r), x, a, b, p, e, h, k, R;
        if (i === 0) { x = 4 * H.ri(r, 4, 12); a = x / 4; p = { A: Z0, B: [x, 0], M: [2 * a, 0], N: [a, 0], u: [2 * a, 1.5 * a], v: [2 * a, -1.5 * a], w: [a, a], x: [a, -a] }; return H.Q('AB 長 ' + x + ' 公分。先用尺規畫 AB 的中垂線，和 AB 交在 M；再畫 AM 的中垂線，和 AB 交在 N。NB 是幾公分？', 'M 是 AB 的中點，AM＝MB＝' + 2 * a + '。N 是 AM 的中點，NM＝' + a + '。NB＝' + a + '＋' + 2 * a + '＝<b>' + 3 * a + '</b> 公分。', cm(3 * a, [[a, '這是 AN，題目問的是 NB。', 'read'], [2 * a, '這是 MB，還要加上 NM。', 'read']]), { i: i, x: x }, { svg: fig({ pt: p, dot: 'ABMN', seg: ['AB', ['uv', 'g'], ['wx', 'b']], tick: [['AN', 1], ['NM', 1]] }, t) }); }
        if (i === 1) { a = 2 * H.ri(r, 5, 12); b = 2 * H.ri(r, 3, 10); if (Math.abs(a - b) < 4 || a === 2 * b || b === 2 * a || a === 3 * b) return null; e = 0.22 * (a + b); p = { A: Z0, B: [a, 0], C: [a + b, 0], M: [a / 2, 0], N: [a + b / 2, 0], u: [a / 2, e], v: [a / 2, -e], w: [a + b / 2, e], x: [a + b / 2, -e] }; return H.Q('A、B、C 照順序在一條直線上，AB＝' + a + ' 公分，BC＝' + b + ' 公分。用尺規畫出 AB 的中垂線和 BC 的中垂線，分別和這條直線交在 M、N。MN 是幾公分？', 'M、N 是中點，MB＝' + a / 2 + '，BN＝' + b / 2 + '。MN＝' + a / 2 + '＋' + b / 2 + '＝<b>' + (a + b) / 2 + '</b> 公分。', cm((a + b) / 2, [[a + b, '這是 AC，MN 只有兩段的一半。', 'bisect'], [a / 2 + b, 'BC 也要平分。', 'bisect'], [Math.abs(a - b) / 2, 'M、N 在 B 的兩邊，要用加的。', 'read']]), { i: i, a: a, b: b }, { svg: fig({ pt: p, dot: 'ABCMN', seg: ['AC', ['uv', 'g'], ['wx', 'g']], tick: [['AM', 1], ['MB', 1], ['BN', 2], ['NC', 2]] }, t) }); }
        if (i === 2) { x = H.ri(r, 62, 105); if (x === 90 || Math.abs(135 - 2 * x) < 4) return null; p = { P: Z0, A: [-6, 0], B: [6, 0], C: [0, 6], D: G.on(Z0, 6, 45), E: G.on(Z0, 6, 45 + x) }; return H.Q('P 在直線 AB 上。先用尺規過 P 畫 AB 的垂線 PC，再畫 ∠CPB 的平分線 PD，最後在 PD 靠 A 的那一邊，畫出 ' + x + ' 度的 ∠DPE。∠EPA 是幾度？', '∠CPB＝90 度，平分後 ∠DPB＝45 度。A、P、B 在一直線上，∠EPA＝180−45−' + x + '＝<b>' + (135 - x) + '</b> 度。', deg(135 - x, [[180 - x, '還要扣掉 ∠DPB。', 'read'], [x - 45, '這是 ∠CPE，題目問的是 ∠EPA。', 'read'], [Math.abs(90 - x), '∠CPB 要先平分，∠DPB 是 45 度。', 'bisect']]), { i: i, x: x }, { svg: fig({ pt: p, dot: 'P', seg: ['AB', ['PC', 'g'], ['PD', 'b'], 'PE'], ang: [['DPE', ''], ['EPA', '？', 'b']] }, any(r)) }); }
        if (i === 3) { x = 2 * H.ri(r, 22, 58); if (x === 60 || Math.abs(x - 90) < 4 || x === 80) return null; p = { O: Z0, A: [7, 0], B: G.on(Z0, 7, x), C: G.on(Z0, 7, x / 2), P: G.on(Z0, 5, x / 2) }; p.Q = [p.P[0], 0]; return H.Q('∠AOB＝' + x + ' 度，用尺規畫出它的平分線 OC。P 在 OC 上，再過 P 畫 OA 的垂線，和 OA 交在 Q。∠OPQ 是幾度？', 'OC 平分 ∠AOB，∠POQ＝' + x / 2 + ' 度。PQ 和 OA 垂直，∠PQO＝90 度。∠OPQ＝180−90−' + x / 2 + '＝<b>' + (90 - x / 2) + '</b> 度。', deg(90 - x / 2, [[Math.abs(90 - x), '三角形裡的角只有 ∠AOB 的一半。', 'bisect'], [x / 2, '這是 ∠POQ，題目問的是 ∠OPQ。', 'read'], [180 - x / 2, '還要扣掉直角 90 度。', 'calc']]), { i: i, x: x }, { svg: fig({ pt: p, dot: 'OP', seg: ['AOB', ['OC', 'g'], 'PQ'], right: ['PQO'], ang: [['OPQ', '？', 'b']] }, any(r)) }); }
        if (i === 4) { e = H.pick(r, T[5]); R = e[0]; h = e[1]; k = e[2]; p = pick(mid(h, R), 'ABCM'); return H.Q('AB 長 ' + 2 * h + ' 公分。用 A、B 當圓心，半徑都是 ' + R + ' 公分，在 AB 的同一邊畫弧，交在 C。三角形 ABC 的面積是幾平方公分？', 'C 在 AB 的中垂線上，高 CM 通過中點 M，AM＝' + h + '。CM＝√{' + R + '²−' + h + '²}＝' + k + '。面積＝' + 2 * h + '×' + k + '÷2＝<b>' + h * k + '</b> 平方公分。', H.num(h * k, { suf: '平方公分', err: [[2 * h * k, '三角形的面積要除以 2。', 'areahf'], [h * R, '高要和 AB 垂直，AC 是斜的，不是高。', 'perp'], [H.R(h * k, 2), '底是整段 AB，不是一半。', 'read']] }), { i: i, R: R, h: h }, { svg: fig({ pt: p, dot: 'ABC', seg: ['ABCA', 'CM-'], arcs: [['A', 'C', 8, 'b'], ['B', 'C', 8]], right: ['CMB'], len: [['AC', String(R)], ['BC', String(R)]] }, any(r)) }); }
        x = 2 * H.ri(r, 22, 68); if (Math.abs(x - 90) < 8 || x === 60 || x === 120) return null; p = { O: Z0, A: [-6, 0], B: [6, 0], C: G.on(Z0, 5.6, 180 - x), D: G.on(Z0, 5.6, 180 - x / 2), E: G.on(Z0, 5.6, 90 - x / 2) };
        return H.Q('A、O、B 在同一條直線上，∠AOC＝' + x + ' 度。用尺規畫出 ∠AOC 的平分線 OD，再畫出 ∠COB 的平分線 OE。∠DOE 是幾度？', '∠DOC＝' + x + '÷2＝' + x / 2 + ' 度。∠COB＝180−' + x + '＝' + (180 - x) + ' 度，∠COE＝' + (180 - x) / 2 + ' 度。∠DOE＝' + x / 2 + '＋' + (180 - x) / 2 + '＝<b>90</b> 度。', deg(90, [[180 - x / 2, '∠COB 也要平分，只加一半。', 'bisect'], [(180 - x) / 2, '這是 ∠COE，還要加上 ∠DOC。', 'read'], [x / 2, '這是 ∠DOC，還要加上 ∠COE。', 'read']]), { i: i, x: x }, { svg: fig({ pt: p, dot: 'O', seg: ['AB', 'OC', ['OD', 'g'], ['OE', 'b']], ang: [['DOE', '？']] }, any(r)) });
      } },
      // ---------- 應用題 ----------
      { k: 'wMid', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var n = 2 * H.ri(r, i ? 46 : 32, i ? 58 : 42), y = H.ri(r, 8, 22), a = n / 2 + y; if (n / 2 === 2 * y) return null;
        return H.Q('一根木條長 ' + n + ' 公分。' + ['小安', '小宇'][i] + '用圓規和直尺畫中垂線，找到木條的正中間，再從正中間往右 ' + y + ' 公分鑽一個洞。這個洞離木條的左端幾公分？', '中垂線通過正中間，離左端 ' + n + '÷2＝' + n / 2 + ' 公分。再往右 ' + y + ' 公分：' + n / 2 + '＋' + y + '＝<b>' + a + '</b> 公分。', cm(a, [[n / 2 - y, '往右會離左端更遠，要用加的。', 'read'], [n / 2, '這是正中間，還要往右走。', 'read'], [n + y, '要從正中間開始算，不是從右端。', 'read']]), { n: n, y: y },
          { svg: fig({ pt: { A: Z0, B: [n, 0], M: [n / 2, 0], h: [a, 0], H: [a, n * 0.05], z: [n / 2, n * 0.2], y: [n / 2, -n * 0.2] }, nm: { A: '左端', B: '右端', M: ' ', H: '洞' }, dot: 'ABh', seg: ['AB', ['yz', 'g']], label: '木條' }), setupOpts: [n + '÷2＋' + y, [n + '÷2−' + y, 'setup'], [n + '＋' + y, 'setup']] });
      } },
      { k: 'wFan', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var x = 4 * H.ri(r, 26, 40); if (x === 120) return null;
        return H.Q('一把紙扇打開是 ' + x + ' 度。姊姊用尺規把這個角平分，再把每一半都平分，畫好線準備塗不同的顏色。最小的一格是幾度？', '平分一次是 ' + x + '÷2＝' + x / 2 + ' 度，再平分一次是 ' + x / 2 + '÷2＝<b>' + x / 4 + '</b> 度。', deg(x / 4, [[x / 2, '這是第一次平分，還要再平分一次。', 'read'], [H.R(x, 3), '畫了 3 條線，可是分成 4 格。', 'seqn'], [H.R(x, 8), '只平分了兩次，是 4 格。', 'calc']]), { x: x },
          { svg: fig({ pt: { o: Z0, y: G.on(Z0, 6, 90 - x / 2), z: G.on(Z0, 6, 90 + x / 2), x: G.on(Z0, 6, 90), w: G.on(Z0, 6, 90 - x / 4), v: G.on(Z0, 6, 90 + x / 4) }, seg: ['yoz', ['ox', 'g'], ['ow', 'b'], ['ov', 'b']], arcs: [['o', 'x', x / 2, 'k']], label: '紙扇' }) });
      } },
      { k: 'wBridge', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var e = H.pick(r, T[6 + i]), R = e[0], h = e[1], k = e[2], p, o; p = { P: [0, k], A: [-h, 0], B: [h, 0], y: [-h * 1.5, 0], Z: [h * 1.6, 0] };
        var g = function (l) { return fig({ pt: p, nm: { Z: 'L' }, dot: 'PAB', seg: [['yZ', 'b'], 'PA', 'PB'], len: l }, tilt(r)); };
        if (i === 0) return H.Q('河岸 L 是直的，小屋在 P。用一條 ' + R + ' 公尺的繩子從 P 拉直，剛好碰到河岸上的 A、B 兩點，AB 長 ' + 2 * h + ' 公尺。從小屋走到河岸，最短的路是幾公尺？', '最短的路和河岸垂直，會通過 AB 的中點，中點到 A 是 ' + h + ' 公尺。路長＝√{' + R + '²−' + h + '²}＝<b>' + k + '</b> 公尺。', H.num(k, { suf: '公尺', err: [[R, '斜著走到 A 不是最短的路。', 'perp'], [R - h, '直角三角形的邊要用平方算，不能直接減。', 'pythadd'], [h, '這是 AB 的一半，不是路的長。', 'read']] }), { i: i, R: R, h: h }, { svg: g([['PA', String(R)], ['PB', String(R)]]) });
        o = [{ s: '過 P 畫河岸 L 的垂線', w: 'perp' }, { s: '過 P 畫河岸 L 的平行線', w: 'par' }, { s: '把 P 和 A 連成一直線', w: 'PA' }, { s: '畫出線段 PA 的中垂線', w: 'mid' }];
        return H.Q('河岸 L 是直的，小屋在 P，A、B 是河岸上離 P 一樣遠的兩棵樹。要從小屋蓋一條最短的路到河岸，該用哪一種作圖找出路線？', '從一點到一條直線，和直線垂直的那一段最短，所以要<b>過 P 畫河岸 L 的垂線</b>。', H.mce(o[0], [[o[1], 'constr'], [o[2], 'perp'], [o[3], 'constr']], s1), { i: i, R: R, h: h }, { svg: g([]) });
      } },
      { k: 'wFold', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var x = 4 * H.ri(r, 14, 21); if (x === 60 || x === 80) return null;
        return H.Q('紙片的一個角是 ' + x + ' 度。先摺一次，讓角的兩邊疊在一起，摺痕是虛線 1。打開後，把下面的邊摺到虛線 1 上，摺痕是虛線 2。虛線 2 和上面的邊夾幾度？', '摺到兩邊疊在一起，摺痕就是角平分線。虛線 1 分成 ' + x / 2 + ' 和 ' + x / 2 + ' 度，虛線 2 再把下面那一半分成 ' + x / 4 + ' 和 ' + x / 4 + ' 度。夾角＝' + x / 4 + '＋' + x / 2 + '＝<b>' + 3 * x / 4 + '</b> 度。', deg(3 * x / 4, [[x / 4, '這是虛線 2 和下面的邊的夾角。', 'read'], [x / 2, '這是虛線 1 和上面的邊的夾角。', 'read']]), { x: x },
          { svg: fig({ pt: { o: Z0, x: [7, 0], y: G.on(Z0, 7, x), z: G.on(Z0, 6.4, x / 2), w: G.on(Z0, 6.4, x / 4), X: G.on(Z0, 6.4, x / 2), Y: G.on(Z0, 6.4, x / 4), p: G.on(Z0, 7 / Math.cos(x * Math.PI / 360), x / 2) }, nm: { X: '1', Y: '2' }, fill: ['oxpy'], seg: ['xoy', 'oz-', 'ow-'], ang: [['woy', '？', 'b']], label: '摺紙的角' }, H.ri(r, -20, 10)) });
      } },
      { k: 'wRope', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var e = H.pick(r, i ? [[15, 17, 25, 8, 20], [15, 25, 39, 20, 36], [20, 25, 29, 15, 21], [8, 10, 17, 6, 15]] : [[12, 15, 20, 9, 16], [12, 13, 20, 5, 16], [12, 13, 15, 5, 9], [24, 30, 40, 18, 32], [24, 26, 40, 10, 32]]), h = e[0], a = e[1], b = e[2], c = e[3], d = e[4];
        return H.Q('操場上 A、B 兩根柱子相距 ' + 2 * h + ' 公尺。兩人各拿一樣長的繩子，一頭綁在 A、B，把另一頭拉直碰在一起。繩子都是 ' + a + ' 公尺時碰在 C；都換成 ' + b + ' 公尺，碰在同一邊的 D。CD 是幾公尺？', 'C、D 都在 AB 的中垂線上，AB 的一半是 ' + h + '。C 離 AB 是 √{' + a + '²−' + h + '²}＝' + c + '，D 離 AB 是 √{' + b + '²−' + h + '²}＝' + d + '。CD＝' + d + '−' + c + '＝<b>' + (d - c) + '</b> 公尺。', H.num(d - c, { suf: '公尺', err: [[b - a, '繩子是斜的，不能拿繩長直接相減。', 'pythadd'], [d, '這是 D 到 AB，還要扣掉 C 到 AB。', 'read'], [d + c, 'C、D 在 AB 的同一邊，要用減的。', 'read']] }), { h: h, a: a, b: b },
          { svg: fig({ pt: { A: [-h, 0], B: [h, 0], C: [0, c], D: [0, d], M: Z0 }, nm: { M: ' ' }, dot: 'ABCD', seg: ['AB', 'ACB', 'ADB', ['DM', 'g']], label: '兩條繩子拉直碰在一起' }, tilt(r)) });
      } }
    ],
    lit: [{ id: 'g8b6-L1',
      ctx: { cap: '公園裡的水龍頭', text: '公園裡有兩座涼亭 A、B，中間是一條直直的步道，長 160 公尺。工人把一條繩子當圓規用：一頭固定在 A，拉直另一頭，在地上畫弧；再用一樣長的繩子從 B 畫弧，兩條弧交在 C、D。把 C、D 連起來，和步道交在 M。', svg: fig({ pt: mid(8, 10.4), dot: 'ABCD', seg: [['AB', 'b'], ['yz', 'g']], arcs: MARC, label: '涼亭 A、B 和兩條弧的交點 C、D' }), src: '數字是假設的' },
      qs: [
        { q: '水龍頭裝在 M。從涼亭 A 沿著步道走到水龍頭，要走幾公尺？', d: 1, t: 'num', a: H.R(80), suf: '公尺', err: [[160, '這是整條步道的長，M 在正中間。', 'bisect'], [40, '只平分一次，除以 2 就好。', 'calc']], why: 'CD 是 AB 的中垂線，M 是 AB 的中點。160÷2＝<b>80</b> 公尺。', v: { n: 160 } },
        { q: '繩子的長度可以換。下面哪一種長度，找不到 C、D 兩個交點？', d: 2, t: 'mc', opts: ['75 公尺', '85 公尺', '90 公尺', '95 公尺'], ov: [75, 85, 90, 95], a: 0, oe: [null, 'constr', 'constr', 'constr'], why: '繩子要比 AB 的一半長，兩條弧才會交在兩點。<b>75 公尺</b>比一半短，從 A 和從 B 畫的弧碰不到。', v: { n: 160 } },
        { q: '如果繩子長 100 公尺，C、D 兩點相距幾公尺？', d: 3, t: 'num', a: H.R(120), suf: '公尺', err: [[60, '這只有 C 到步道，還有 D 那一邊。', 'read'], [200, '繩子是斜的，CD 比兩條繩子接起來短。', 'perp'], [40, '直角三角形的邊要用平方算，不能直接減。', 'pythadd']], why: '三角形 AMC 是直角三角形，AC＝100，AM 是 AB 的一半。CM＝√{100²−80²}＝60，D 在另一邊也一樣，CD＝60×2＝<b>120</b> 公尺。', v: { n: 160, r: 100 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
