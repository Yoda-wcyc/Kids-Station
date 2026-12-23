/* 國二 八下 4-1 平行線與截角性質（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：同位角、內錯角、同側內角；平行時的大小；怎麼判斷平行；平行線之間的距離。不考：平行四邊形的性質（g8b11）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖的角度都照數字畫，每題轉不同方向。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, O = [0, 0], RAD = Math.PI / 180;
  var deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var dg = function (v) { return H.fmt(v, 'dec') + ' 度'; }, id = function (s) { return s; }, no = function (n) { return '∠' + n; };
  function spin(p, r, keep) { var d = H.ri(r, 0, 359), m = !keep && r() < 0.5 ? -1 : 1, q = {}; Object.keys(p).forEach(function (k) { q[k] = G.turn([p[k][0] * m, p[k][1]], O, d); }); return q; }
  // 在 ks 這幾個點上多疊幾個不標名字的點，別的字母就會標到離它們遠的那一邊，不會壓到角的弧線
  function pull(p, ks) { for (var j = 0; j < 16; j++) p['_' + j] = p[ks[j % ks.length]]; return p; }
  function fig(p, o) { var q = { pt: p }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  function flip(p, a, b) { var f = G.foot(p, a, b); return [2 * f[0] - p[0], 2 * f[1] - p[1]]; }
  // 兩條線 L、M 被 N 切過，8 個位置：0～3 在 L 的路口（右上、左上、左下、右下），4～7 在 M 的路口。t＝N 和線夾幾度，w＝M 歪幾度
  var AT = [['b', 'p', 'N'], ['N', 'p', 'L'], ['L', 'p', 'q'], ['q', 'p', 'b'], ['d', 'q', 'p'], ['p', 'q', 'M'], ['M', 'q', 'f'], ['f', 'q', 'd']].map(function (x) { return x.join(''); });
  function two(t, w) { var h = 2.5, p = [h / Math.tan(t * RAD), h], q = [-p[0], -h]; return { L: [p[0] - 4, h], b: [p[0] + 4, h], p: p, q: q, M: G.on(q, 4, 180 + (w || 0)), d: G.on(q, 4, w || 0), N: G.on(p, 2.6, t), f: G.on(q, 2.6, t + 180) }; }
  // lab＝[[位置, 字, 色]…]；par 要不要標平行
  function cross(t, lab, r, o) { o = o || {}; var p = two(t, o.tilt); return fig(r ? spin(p, r) : p, { w: 320, h: 290, seg: ['Lb', 'Md', 'Nf'], par: o.free ? [] : [['pb', 1], ['qd', 1]], ang: lab.map(function (x) { return [AT[x[0]], x[1], x[2]]; }), label: 'L 和 M 被 N 切過' }); }
  var big = function (k, t) { return k % 2 ? 180 - t : t; };            // 位置 k 的角有幾度（平行時）
  var COR = function (k) { return (k + 4) % 8; }, ALT = { 2: 4, 4: 2, 3: 5, 5: 3 }, CO = { 2: 5, 5: 2, 3: 4, 4: 3 }, VER = function (k) { return k - k % 4 + (k + 2) % 4; };
  // 編號：位置 → 1～8
  function nums(r) { return H.pick(r, [[2, 1, 4, 3, 6, 5, 8, 7], [1, 2, 3, 4, 5, 6, 7, 8], [1, 3, 5, 7, 2, 4, 6, 8]]); }
  function all(n) { return n.map(function (x, k) { return [k, '∠' + x, k % 2 ? 'b' : 'r']; }); }
  var tv = function (r) { var t = H.ri(r, 48, 132); return Math.abs(t - 90) < 9 || [60, 120, 70, 110].indexOf(t) >= 0 ? 0 : t; };   // 90 度時三種角都一樣，不用
  var PQ = '兩線平行，', S1 = PQ + '同位角相等', S2 = PQ + '內錯角相等', S3 = PQ + '同側內角相加 180 度';
  // 長紙條沿 EF 摺一次：x＝∠DEF
  function strip(x) { var h = 2.6, f = h / Math.tan(x * RAD), p = { A: [-5, h], E: [0, h], B: [-5, 0], F: [f, 0], G: [h / Math.tan(2 * x * RAD), 0], C: [f + 3, 0], D: [f + 3, h] }; p.c = flip(p.C, p.E, p.F); p.d = flip(p.D, p.E, p.F); return p; }
  function stripFig(x, ang, r) { var p = strip(x); return fig(r ? spin(pull(p, 'EB'), r) : p, { w: 330, h: 300, fill: ['EFcd'], seg: ['EABF', 'EdcF', ['EF', 'r'], ['ED-', 'k'], ['DC-', 'k'], ['CF-', 'k']], ang: ang }); }
  // 折線：AB 在上、CD 在下，轉角 E。∠ABE＝a、∠CDE＝b（A、C 都在左邊）
  function bend(a, b) { var B = [0, 4.4], E = G.on(B, 2.2 / Math.sin(a * RAD), 180 + a), k = 2.2 / Math.sin(b * RAD), D = [E[0] + k * Math.cos(b * RAD), 0]; return { A: [Math.min(B[0], D[0], E[0]) - 3, 4.4], B: B, E: E, D: D, C: [Math.min(B[0], D[0], E[0]) - 3, 0] }; }
  var bendO = function (ang) { return { seg: ['ABEDC'], par: [['AB', 1], ['CD', 1]], ang: ang }; };
  var term = function (k, b) { return (k === 1 ? '' : k) + 'x' + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b); };

  MG.unit({
    id: 'g8b10', pending: '待課本核對', e0: 'parang',
    cards: [
      { t: '同位角在路口的同一個位置；內錯角在兩線中間、截線的兩側；同側內角在兩線中間、截線的同一側。',
        ex: '圖裡 ∠1 和 ∠5 是<b>同位角</b>，∠4 和 ∠6 是<b>內錯角</b>，∠4 和 ∠5 是<b>同側內角</b>。',
        why: '這三個名字只看位置，兩條線有沒有平行都可以這樣叫。平行的時候，才能說大小的關係。',
        svg: cross(64, all([2, 1, 4, 3, 6, 5, 8, 7]), null, { free: 1 }) },
      { t: '兩線平行：同位角相等，內錯角也相等。',
        ex: 'L∥M，紅色的角是 64 度，它的同位角和內錯角都是 <b>64 度</b>。',
        why: '把上面的路口沿著截線推下去，會跟下面的路口疊在一起，所以同位角相等。再用對頂角相等，內錯角也相等。',
        svg: cross(64, [[2, '64°'], [6, '64°', 'b'], [4, '64°', 'b']]) },
      { t: '兩線平行：同側內角相加是 180 度，不是相等。',
        ex: 'L∥M，一個同側內角是 64 度，另一個是 180−64＝<b>116 度</b>。',
        why: '64 度的內錯角就在 116 度的旁邊，兩個角拼成一直線，所以相加是 180 度。',
        svg: cross(64, [[2, '64°'], [5, '116°', 'b']]) },
      { t: '反過來可以判斷平行：同位角相等、內錯角相等、同側內角相加 180 度，有一個成立就平行。',
        ex: '兩條線被截，內錯角是 73 度和 73 度，兩條線<b>平行</b>；如果是 73 度和 75 度，就<b>不平行</b>。',
        why: '線只要歪一點點，兩個路口的角就不一樣大。對頂角相等、旁邊的角互補，什麼線都成立，不能用來判斷。' },
      { t: '兩條平行線之間的距離處處相等，所以同底的三角形面積一樣大。',
        ex: 'L∥M，三角形 ABC 和 DBC 都用 BC 當底，高一樣長，面積<b>一樣大</b>。',
        why: '高就是兩條平行線的距離。頂點沿著平行線滑動，三角形變斜了，底和高都沒有變。',
        svg: fig({ A: [1, 4], D: [6, 4], B: [2, 0], C: [5.6, 0], l: [-0.6, 4], m: [8, 4], n: [-0.6, 0], k: [8, 0] }, { seg: ['lm', 'nk', 'BAC', ['BDC', 'b']], par: [['Dm', 1], ['Ck', 1]] }) }
    ],
    learn: [
      { steps: 'A', title: '線往外凸的轉角', k: ['zig', 'zigg'], frames: [
        { t: 'AB∥CD，中間在 E 轉彎，像鉛筆的筆尖。∠B 是 128 度，∠D 是 138 度，要找 ∠BED。', svg: fig(bend(128, 138), bendO([['ABE', '128°'], ['CDE', '138°'], ['BED', '？', 'b']])) },
        { t: '過 E 往左畫一條跟 AB 平行的線，∠BED 被切成上、下兩塊。', svg: (function () { var p = bend(128, 138); p.f = [p.A[0], p.E[1]]; return fig(p, { seg: ['ABEDC', ['Ef-', 'b']], par: [['AB', 1], ['CD', 1], ['fE', 1]], ang: [['ABE', '128°'], ['CDE', '138°']] }); })() },
        { t: '上面那一塊和 ∠B 是同側內角，下面那一塊和 ∠D 也是。', m: '180−128＝52，180−138＝42' },
        { t: '兩塊合起來就是 ∠BED。', m: '∠BED＝52＋42＝94 度', svg: fig(bend(128, 138), bendO([['ABE', '128°'], ['CDE', '138°'], ['BED', '94°', 'b']])) }] },
      { steps: 'B', title: '摺紙條，哪些角一樣大', k: ['fold'], frames: [
        { t: '長紙條沿著 EF 摺過去，∠DEF＝56 度。虛線是原來的位置。', svg: stripFig(56, [['DEF', '56°']]) },
        { t: '摺過去的那一塊和原來一樣大，所以摺痕的另一邊也是 56 度。', m: '∠GEF＝∠DEF＝56 度', svg: stripFig(56, [['DEF', '56°'], ['GEF', '56°', 'b']]) },
        { t: '紙條的兩邊平行。∠EFB 和 ∠DEF 是內錯角，也是 56 度。', m: '∠EFB＝56 度', svg: stripFig(56, [['DEF', '56°'], ['EFB', '56°', 'b']]) },
        { t: 'A、E、D 在一直線上，扣掉兩個 56 度，剩下的就是 ∠AEG。', m: '∠AEG＝180−56×2＝68 度', svg: stripFig(56, [['AEG', '68°', 'b']]) }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'nm', d: 1, n: 5, f: function (r, H, i) {
        var t = tv(r), n = nums(r), k = i === 0 || i === 4 ? H.ri(r, 0, 7) : H.ri(r, 2, 5), N = ['同位角', '內錯角', '同側內角', '', '同位角'][i], to, w, b = k < 4 ? 4 : 0, q = '直線 L 和 M 被直線 N 所截。', v = { n: n, i: i, k: n[k] }; if (!t) return null;
        if (i === 3) { to = r() < 0.5 ? COR(k) : ALT[k]; v.to = n[to]; var a = to === COR(k) ? '同位角' : '內錯角'; return H.Q(q + no(n[k]) + ' 和 ' + no(n[to]) + ' 是什麼角？', a === '同位角' ? '兩個角都在自己路口的同一個位置，所以是<b>同位角</b>。' : '兩個角都在 L 和 M 的中間，又在 N 的不同側，所以是<b>內錯角</b>。',
          H.mce(a, ['同位角', '內錯角', '同側內角', '對頂角'].filter(function (x) { return x !== a; }).map(function (x) { return [x, 'parang']; }), id), v, { svg: cross(t, all(n), r, { free: 1 }) }); }
        to = i === 1 ? ALT[k] : i === 2 ? CO[k] : COR(k); w = [b, b + 1, b + 2, b + 3].filter(function (x) { return x !== to; }).concat(VER(k)).map(function (x) { return [n[x], 'parang']; });
        return H.Q((i === 4 ? '直線 L 和 M 不平行，被直線 N 所截。' : q) + no(n[k]) + ' 的' + N + '是哪一個？', { 同位角: '同位角在另一個路口的同一個位置：在 L、M 的同一側，也在 N 的同一側，是 ', 內錯角: '內錯角在 L 和 M 的中間，而且分在 N 的兩側，是 ', 同側內角: '同側內角在 L 和 M 的中間，而且在 N 的同一側，是 ' }[N] + '<b>' + no(n[to]) + '</b>。' + (i === 4 ? '兩線不平行也有同位角，只是不一樣大。' : ''),
          H.mce(n[to], H.shuffle(w, r), no), v, { svg: cross(t, all(n), r, { free: 1, tilt: i === 4 ? H.pick(r, [-13, 13]) : 0 }) });
      } },
      { k: 'cor', d: 1, n: 5, f: function (r, H, i) {
        var t = tv(r), k = H.ri(r, 0, 7), x = big(k, t), to = COR(k), s = i % 2; if (!t) return null;
        if (i === 4) { var p = { L: [-4, 4.4], b: [4, 4.4], M: [-4, 0], d: [4, 0], K: [-4, -4.4], e: [4, -4.4], p: [4.4 / Math.tan(t * RAD), 4.4], o: O, q: [-4.4 / Math.tan(t * RAD), -4.4] }; p.N = G.on(p.p, 2.4, t); p.f = G.on(p.q, 2.4, t + 180);
          if (Math.abs(p.p[0]) > 3) return null;
          return H.Q('直線 L、M、K 互相平行，都被直線 N 所截。L 上的角是 ' + t + ' 度，K 上標「？」的角是幾度？', '三條線互相平行，' + t + ' 度的同位角從 L 搬到 M、再搬到 K，都是 ' + t + ' 度。標「？」的角在它旁邊，拼成一直線：180−' + t + '＝<b>' + (180 - t) + '</b> 度。',
            deg(180 - t, [[t, '這是同位角，標「？」的角在它的旁邊。', 'parang'], [360 - t, '旁邊的角合成一直線，是 180 度。', 'calc']]), { i: i, t: t, k: 0, to: 5 }, { svg: fig(spin(p, r), { w: 320, h: 300, seg: ['Lb', 'Md', 'Ke', 'Nf'], par: [['pb', 1], ['od', 1], ['qe', 1]], ang: [['bpN', t + '°'], ['oqK', '？', 'b']] }) }); }
        if (s) to = to - to % 4 + (to + 1) % 4;
        return H.Q('L∥M，被直線 N 所截。一個角是 ' + x + ' 度，標「？」的角是幾度？', s ? S1 + '，把 ' + x + ' 度搬到另一個路口。標「？」的角在它旁邊，兩個角拼成一直線：180−' + x + '＝<b>' + (180 - x) + '</b> 度。' : '兩個角都在自己路口的同一個位置，是同位角。' + S1 + '，所以是 <b>' + x + '</b> 度。',
          deg(s ? 180 - x : x, s ? [[x, '這是同位角，標「？」的角在它的旁邊。', 'parang'], [360 - x, '旁邊的角合成一直線，是 180 度。', 'calc']] : [[180 - x, '同位角是相等，不是相加 180 度。', 'parang'], [360 - x, '同位角是相等，不用再算。', 'parang']]), { t: t, k: k, to: to, i: i }, { svg: cross(t, [[k, x + '°'], [to, '？', 'b']], r) });
      } },
      { k: 'alt', d: 1, n: 5, f: function (r, H, i) {
        var t = tv(r), x, k, p; if (!t) return null;
        if (i === 4) { k = H.ri(r, 2, 5); x = big(k, t); return H.Q('L∥M，被直線 N 所截。一個角是 ' + x + ' 度，標「？」的角是幾度？', '兩個角都在 L 和 M 中間，分在 N 的兩側，是內錯角。' + S2 + '，所以是 <b>' + x + '</b> 度。',
          deg(x, [[180 - x, '內錯角是相等，同側內角才是相加 180 度。', 'parang'], [360 - x, '內錯角是相等，不用再算。', 'parang']]), { t: t, k: k, to: ALT[k], i: i }, { svg: cross(t, [[k, x + '°'], [ALT[k], '？', 'b']], r) }); }
        // Z 形：AB 往左、CD 往右
        p = { B: [4.4 / Math.tan(t * RAD), 4.4], C: O }; p.A = [p.B[0] - 5, 4.4]; p.D = [5, 0]; p.E = G.on(O, 2.6, t + 180); if (i % 2) pull(p, 'D'); p = spin(p, r);
        if (i % 2) return H.Q('AB∥CD，把 BC 延長到 E。∠ABC＝' + t + ' 度，∠DCE 是幾度？', '∠BCD 和 ∠ABC 是內錯角，' + S2 + '，∠BCD＝' + t + ' 度。∠DCE 和它拼成一直線：180−' + t + '＝<b>' + (180 - t) + '</b> 度。',
          deg(180 - t, [[t, '這是 ∠BCD，∠DCE 在它的旁邊。', 'parang'], [360 - t, 'B、C、E 在一直線上，是 180 度。', 'calc']]), { t: t, k: 2, to: 7, i: i }, { svg: fig(p, { seg: ['ABCD', 'CE'], par: [['AB', 1], ['CD', 1]], ang: [['ABC', t + '°'], ['DCE', '？', 'b']] }) });
        delete p.E; return H.Q('AB∥CD，∠ABC＝' + t + ' 度。∠BCD 是幾度？', '∠ABC 和 ∠BCD 在兩線中間、BC 的兩側，是內錯角。' + S2 + '，所以是 <b>' + t + '</b> 度。',
          deg(t, [[180 - t, 'A 和 D 在 BC 的不同側，是內錯角，不是同側內角。', 'parang'], [360 - t, '內錯角是相等，不用再算。', 'parang']]), { t: t, k: 2, to: 4, i: i }, { svg: fig(p, { seg: ['ABCD'], par: [['AB', 1], ['CD', 1]], ang: [['ABC', t + '°'], ['BCD', '？', 'b']] }) });
      } },
      { k: 'co', d: 1, n: 4, f: function (r, H, i) {
        var t = tv(r), x, k, p, y; if (!t) return null;
        if (i === 1) { k = H.ri(r, 2, 5); x = big(k, t); return H.Q('L∥M，被直線 N 所截。一個角是 ' + x + ' 度，標「？」的角是幾度？', '兩個角都在 L 和 M 中間、N 的同一側，是同側內角。' + S3 + '：180−' + x + '＝<b>' + (180 - x) + '</b> 度。',
          deg(180 - x, [[x, '同側內角是相加 180 度，不是相等。', 'parang'], [360 - x, '相加是 180 度，不是 360 度。', 'parang']]), { t: t, k: k, to: CO[k], i: i }, { svg: cross(t, [[k, x + '°'], [CO[k], '？', 'b']], r) }); }
        if (i === 3) { y = H.ri(r, 100, 128); if (Math.abs(180 - y - t) < 5 || t > 125 || Math.abs(t - y) < 5) return null; p = { B: O, A: [4 / Math.tan((180 - t) * RAD), 4] }; p.D = [p.A[0] + 3.4, 4]; p.C = [p.D[0] + 4 / Math.tan((180 - y) * RAD), 0]; if (p.C[0] < 2.6) return null;
          return H.Q('四邊形 ABCD 中，AD∥BC，∠A＝' + t + ' 度，∠D＝' + y + ' 度。∠B 是幾度？', '∠A 和 ∠B 夾在兩條平行線中間、AB 的同一側，是同側內角，相加 180 度：180−' + t + '＝<b>' + (180 - t) + '</b> 度。這裡用不到 ∠D。',
            deg(180 - t, [[180 - y, '這是 ∠C。和 ∠B 配成一對的是 ∠A。', 'parang'], [t, '同側內角是相加 180 度，不是相等。', 'parang'], [360 - t - y, '∠A 和 ∠D 不用一起扣，AB 的兩端是 ∠A 和 ∠B。', 'read']]), { t: t, k: 3, to: 4, i: i }, { svg: fig(spin(p, r), { seg: ['ABCDA'], par: [['AD', 1], ['BC', 1]], ang: [['DAB', t + '°'], ['CDA', y + '°'], ['ABC', '？', 'b']] }) }); }
        p = { A: [4.4 / Math.tan(t * RAD) + 5, 4.4], B: [4.4 / Math.tan(t * RAD), 4.4], C: O, D: [5, 0] };
        return H.Q('AB∥CD，∠' + (i ? 'BCD' : 'ABC') + '＝' + (i ? t : 180 - t) + ' 度。∠' + (i ? 'ABC' : 'BCD') + ' 是幾度？', '∠ABC 和 ∠BCD 在兩線中間、BC 的同一側，是同側內角。' + S3 + '：180−' + (i ? t : 180 - t) + '＝<b>' + (i ? 180 - t : t) + '</b> 度。',
          deg(i ? 180 - t : t, [[i ? t : 180 - t, 'A 和 D 在 BC 的同一側，是同側內角，不是相等。', 'parang'], [i ? 360 - t : 180 + t, '相加是 180 度，不是 360 度。', 'parang']]), { t: t, k: i ? 4 : 3, to: i ? 3 : 4, i: i }, { svg: fig(spin(p, r), { seg: ['ABCD'], par: [['BA', 1], ['CD', 1]], ang: [[i ? 'BCD' : 'ABC', (i ? t : 180 - t) + '°'], [i ? 'ABC' : 'BCD', '？', 'b']] }) });
      } },
      // ---------- d2 ----------
      { k: 'xx', d: 2, n: 5, f: function (r, H, i) {
        var sum = i === 2 || i === 3, k = H.ri(r, 2, 5), to = i === 0 || i === 4 ? COR(k) : i === 1 ? ALT[k] : CO[k], x = H.ri(r, 11, 34), a = H.ri(r, 2, 5), c = H.ri(r, 1, 4), t = tv(r); if (!t || a === c) return null;
        var A = big(k, t), C = sum ? 180 - A : A, m = A - a * x, n = C - c * x; if (!m || !n || Math.abs(m) > 60 || Math.abs(n) > 60) return null;
        var bad = sum ? H.R(n - m, a - c) : H.R(180 - m - n, a + c), nm = i === 1 ? '內錯角' : sum ? '同側內角' : '同位角', e = [];
        if (bad[0] > 0 && a * bad[0] / bad[1] + m < 180) e.push([i === 3 ? H.add(H.mul(a, bad), m) : bad, sum ? '同側內角是相加 180 度，不是相等。' : nm + '是相等，不是相加 180 度。', 'parang']);
        e.push(i === 3 ? [x, '這是 x，還要代回去算 ∠1。', 'read'] : [A, '這是角的度數，題目問的是 x。', 'read']); if (i === 3) e.push([C, '這是 ∠2，題目問 ∠1。', 'read']); if (e[0][0][0] < 0) e.shift();
        var q = 'L∥M，∠1＝(' + term(a, m) + ') 度，∠2＝(' + term(c, n) + ') 度。', w = '∠1 和 ∠2 是' + nm + '，' + (sum ? '相加 180 度：(' + term(a, m) + ')＋(' + term(c, n) + ')＝180，' + (a + c) + 'x＝' + (180 - m - n) : '一樣大：' + term(a, m) + '＝' + term(c, n) + '，' + (Math.abs(a - c) === 1 ? '' : Math.abs(a - c) + 'x＝' + Math.abs(n - m) + '，')) + (sum ? '，' : '') + 'x＝' + (i === 3 ? x + '。∠1＝' + a + '×' + x + (m < 0 ? '−' : '＋') + Math.abs(m) + '＝<b>' + A + '</b> 度。' : '<b>' + x + '</b>。');
        return H.Q(q + (i === 3 ? '∠1 是幾度？' : 'x 是多少？'), w, i === 4 ? H.mce(x, [[bad[1] === 1 && bad[0] > 0 ? bad[0] : x + 6, 'parang'], [A, 'read'], [x + 3, 'calc'], [x - 4, 'calc']], String) : i === 3 ? deg(A, e) : H.num(x, { err: e }), { i: i, a: a, m: m, c: c, n: n, k: k, to: to }, { svg: cross(t, [[k, '∠1'], [to, '∠2', 'b']], r) });
      } },
      { k: 'par', d: 2, n: 5, f: function (r, H, i) {
        var t = tv(r), n = nums(r), k = H.ri(r, 2, 5), E = function (a, b) { return no(n[a]) + '＝' + no(n[b]); }, S = function (a, b) { return no(n[a]) + '＋' + no(n[b]) + '＝180 度'; }, nx = function (j) { return j - j % 4 + (j + 1) % 4; };
        if (i < 3) { if (!t) return null; var a = [E(k, COR(k)), E(k, ALT[k]), S(k, CO[k])][i], w = i === 0 ? [S(k, nx(k)), E(k, CO[k]), E(k, VER(k))] : i === 1 ? [S(k, COR(k)), E(k, VER(k)), E(k, CO[k])] : [S(k, nx(k)), S(k, ALT[k]), E(k, VER(k))];
          return H.Q('直線 L 和 M 被直線 N 所截。下面哪一個條件可以說明 L∥M？', ['同位角相等', '內錯角相等', '同側內角相加 180 度'][i] + '，兩線就平行，所以是 <b>' + a + '</b>。同一個路口的對頂角、旁邊的角，不管平不平行都成立，不能拿來判斷。', H.mce(a, w.map(function (x) { return [x, 'parang']; }), id), { i: i, n: n }, { svg: cross(t, all(n), r, { free: 1 }) }); }
        // 三條線 K、L、M 被 N 切過；u＝右上角幾度。i＝4：有的標在左上，數字一樣反而不平行
        var x = i === 4 ? H.pick(r, [77, 78, 79, 81, 82, 101, 102, 103]) : H.ri(r, 62, 82), y = i === 4 ? 180 - x : x + H.pick(r, [-9, -8, -7, 7, 8]), odd = H.ri(r, 0, 2), u = [0, 1, 2].map(function (j) { return j === odd ? y : x; }), side = [0, 0, 0], nm = ['K', 'L', 'M'], pr = [0, 1, 2].filter(function (j) { return j !== odd; });
        if (i === 4) { side[odd] = 1; side[pr[1]] = 1; } if (i === 3 && x === 70) return null;
        var sh = u.map(function (z, j) { return side[j] ? 180 - z : z; }), p = { N: [0, 6.4], f: [0, -5.4] }, ang = [], ab = 'abc', de = 'opq'; nm.forEach(function (c, j) { var o = [0, 3.8 - 3.8 * j]; p[de[j]] = o; p[ab[j]] = G.on(o, 4, 90 - u[j]); p[c] = G.on(o, 4, 270 - u[j]); ang.push([(side[j] ? c : ab[j]) + de[j] + 'N', sh[j] + '°', j === 1 ? 'b' : 'r']); });
        var P = function (a, b) { return nm[a] + '∥' + nm[b]; }, wr = [[0, 1], [1, 2], [0, 2]].filter(function (z) { return z[0] === odd || z[1] === odd; }).map(function (z) { return [P(z[0], z[1]), 'parang']; });
        return H.Q('直線 K、L、M 都被直線 N 所截，角度標在圖上。哪兩條線平行？', i === 3 ? '三個角都在路口的同一個位置，是同位角。' + nm[pr[0]] + ' 和 ' + nm[pr[1]] + ' 都是 ' + x + ' 度，同位角相等，所以 <b>' + P(pr[0], pr[1]) + '</b>。' : '先把角換到同一個位置再比。' + nm[pr[1]] + ' 的 ' + sh[pr[1]] + ' 度，旁邊的角是 180−' + sh[pr[1]] + '＝' + x + ' 度，和 ' + nm[pr[0]] + ' 的 ' + x + ' 度是同位角，所以 <b>' + P(pr[0], pr[1]) + '</b>。數字一樣、位置不同，不能直接比。',
          H.mce(P(pr[0], pr[1]), [['都不平行', 'parang']].concat(wr), id), { i: i, sh: sh, side: side }, { svg: fig(spin(p, r), { w: 330, h: 320, seg: ['Nf', 'Ka', 'Lb', 'Mc'], ang: ang }) });
      } },
      { k: 'tri', d: 2, n: 5, f: function (r, H, i) {
        var a = H.ri(r, 38, 84), b = H.ri(r, 38, 84), c = 180 - a - b, p, t; if (c < 36 || c > 100 || a === b || b === c || a === c || [a, b, c].indexOf(60) >= 0 || [a, b, c].indexOf(90) >= 0) return null;
        p = { B: O, C: [6, 0] }; p.A = G.on(O, 6 * Math.sin(c * RAD) / Math.sin(a * RAD), b);
        if (i === 0 || i === 4) { p.D = G.at(p.A, p.B, 0.55); p.E = G.at(p.A, p.C, 0.55); t = { seg: ['ABCA', 'DE'], par: [['DE', 1], ['BC', 1]] };
          if (!i) { t.ang = [['BAC', a + '°'], ['ADE', b + '°'], ['ACB', '？', 'b']]; return H.Q('三角形 ABC 中，D 在 AB 上，E 在 AC 上，DE∥BC。∠A＝' + a + ' 度，∠ADE＝' + b + ' 度。∠C 是幾度？', '∠B 和 ∠ADE 是同位角，' + S1 + '，∠B＝' + b + ' 度。三角形 ABC：180−' + a + '−' + b + '＝<b>' + c + '</b> 度。',
            deg(c, [[b, '∠ADE 的同位角是 ∠B，不是 ∠C。', 'parang'], [a + b, '這是 ∠A＋∠B，還要用 180 度去減。', 'extang'], [180 - b, '∠C 和 ∠ADE 不是同側內角。', 'parang']]), { i: i, a: a, b: b }, { svg: fig(spin(p, r), t) }); }
          t.ang = [['ABC', b + '°'], ['AED', c + '°'], ['BAC', '？', 'b']]; return H.Q('三角形 ABC 中，D 在 AB 上，E 在 AC 上，DE∥BC。∠B＝' + b + ' 度，∠AED＝' + c + ' 度。∠A 是幾度？', '∠C 和 ∠AED 是同位角，' + S1 + '，∠C＝' + c + ' 度。三角形 ABC：180−' + b + '−' + c + '＝<b>' + a + '</b> 度。',
            H.mce(a, [[b + c, 'extang'], [180 - b, 'parang'], [180 - c, 'parang'], [b, 'parang']], dg), { i: i, b: b, c: c }, { svg: fig(spin(p, r), t) }); }
        if (i === 1) { p.D = [p.A[0] - 3.4, p.A[1]]; p.E = [p.A[0] + 3.4, p.A[1]]; return H.Q('直線 DE 通過三角形 ABC 的頂點 A，DE∥BC。∠DAB＝' + b + ' 度，∠BAC＝' + a + ' 度。∠C 是幾度？', '∠B 和 ∠DAB 是內錯角，' + S2 + '，∠B＝' + b + ' 度。三角形 ABC：180−' + a + '−' + b + '＝<b>' + c + '</b> 度。',
          deg(c, [[b, '∠DAB 的內錯角是 ∠B，不是 ∠C。', 'parang'], [a + b, '這是 ∠DAC，和 ∠C 是同側內角，還要用 180 度去減。', 'parang'], [180 - a, '這是 ∠B＋∠C，還要扣掉 ∠B。', 'read']]), { i: i, a: a, b: b }, { svg: fig(spin(p, r), { seg: ['ABCA', 'DE'], par: [['AE', 1], ['BC', 1]], ang: [['DAB', b + '°'], ['BAC', a + '°'], ['ACB', '？', 'b']] }) }); }
        if (i === 2) { p = { O: O, A: G.on(O, 4, 180 - a), B: G.on(O, 4 * Math.sin(a * RAD) / Math.sin(b * RAD), b) }; p.D = [-p.A[0] * 0.8, -p.A[1] * 0.8]; p.C = [-p.B[0] * 0.8, -p.B[1] * 0.8]; pull(p, 'AC'); return H.Q('AB∥CD，AD 和 BC 交於 O。∠A＝' + a + ' 度，∠C＝' + b + ' 度。∠AOC 是幾度？', '∠B 和 ∠C 是內錯角，' + S2 + '，∠B＝' + b + ' 度。∠AOC 是三角形 AOB 的外角：' + a + '＋' + b + '＝<b>' + (a + b) + '</b> 度。',
          deg(a + b, [[c, '這是 ∠AOB，∠AOC 在它的旁邊。', 'extang'], [2 * a, '∠A 和 ∠C 不是內錯角，不一樣大。', 'parang'], [2 * b, '∠A 和 ∠C 不是內錯角，不一樣大。', 'parang']]), { i: i, a: a, b: b }, { svg: fig(spin(p, r), { seg: ['ADCBA'], par: [['AB', 1], ['CD', 1]], ang: [['BAO', a + '°'], ['OCD', b + '°'], ['AOC', '？', 'b']] }) }); }
        t = 2 * H.ri(r, 24, 41); if (t === 60) return null; p = { F: O, G: [5, 0], E: G.on(O, 5, t), C: [-2.4, 0], D: [7.6, 0] }; p.A = [p.E[0] - 3, p.E[1]]; p.B = [p.E[0] + 5.4, p.E[1]];
        return H.Q('AB∥CD，直線 EF 交 AB 於 E、交 CD 於 F。EG 平分 ∠BEF，G 在 CD 上，∠EFG＝' + t + ' 度。∠EGF 是幾度？', '∠BEF 和 ∠EFG 是同側內角，∠BEF＝180−' + t + '＝' + (180 - t) + ' 度，一半是 ' + (90 - t / 2) + ' 度。∠EGF 和 ∠BEG 是內錯角，也是 <b>' + (90 - t / 2) + '</b> 度。',
          deg(90 - t / 2, [[180 - t, '這是 ∠BEF，EG 把它平分了，還要除以 2。', 'read'], [t, '∠EFG 和 ∠EGF 不是內錯角。', 'parang'], [t / 2, '被平分的是 ∠BEF，不是 ∠EFG。', 'read']]), { i: i, t: t }, { svg: fig(spin(p, r), { seg: ['AB', 'CD', 'EF', ['EG', 'b']], par: [['EB', 1], ['CD', 1]], ang: [['EFG', t + '°'], ['EGF', '？', 'b']] }) });
      } },
      { k: 'fold', d: 2, n: 4, f: function (r, H, i) {
        var x = H.ri(r, 29, 67), q = '長紙條 ABCD 的 AD∥BC，沿著 EF 摺一次，摺過去的邊和 BC 交於 G（虛線是原來的位置）。', y; if ([30, 45, 56, 60].indexOf(x) >= 0 || Math.abs(x - 45) < 3 || i === 0 && x > 58) return null; y = i === 2 ? 180 - 2 * x : 2 * x;
        if (i < 2) return H.Q(q + '∠EFB＝' + x + ' 度，∠' + (i ? 'AEG' : 'EGB') + ' 是幾度？', '∠DEF 和 ∠EFB 是內錯角，也是 ' + x + ' 度；摺過去一樣大，∠GEF＝' + x + ' 度。' + (i ? '∠AEG＝180−' + x + '×2＝<b>' + (180 - 2 * x) + '</b> 度。' : '∠EGB 是三角形 EGF 的外角：' + x + '＋' + x + '＝<b>' + 2 * x + '</b> 度。'),
          deg(i ? 180 - 2 * x : 2 * x, i ? [[180 - x, '摺過去還有一個一樣大的角，要扣兩次。', 'read'], [2 * x, '這是 ∠DEG，∠AEG 還要用 180 度去減。', 'read'], [x, '∠AEG 和 ∠EFB 不是同位角。', 'parang']] : [[x, '∠EGB 和 ∠EFB 不一樣大，EG 和 EF 不平行。', 'parang'], [180 - 2 * x, '這是 ∠EGF，∠EGB 在它的旁邊。', 'read'], [180 - x, '摺過去還有一個一樣大的角，要算兩次。', 'read']]), { i: i, x: x }, { svg: stripFig(x, [['EFB', x + '°'], [i ? 'AEG' : 'EGB', '？', 'b']], r) });
        return H.Q(q + (i === 2 ? '∠AEG＝' + y + ' 度，∠EFB' : '∠EGB＝' + y + ' 度，∠DEF') + ' 是幾度？', i === 2 ? '摺痕兩邊的角一樣大，∠DEF＝(180−' + y + ')÷2＝' + x + ' 度。∠EFB 和 ∠DEF 是內錯角，也是 <b>' + x + '</b> 度。' : '∠DEG 和 ∠EGB 是內錯角，也是 ' + y + ' 度。摺痕 EF 把 ∠DEG 分成一樣大的兩個角：' + y + '÷2＝<b>' + x + '</b> 度。',
          deg(x, i === 2 ? [[180 - y, '這是 ∠DEG，摺痕把它分成兩個一樣大的角。', 'read'], [y / 2, '被摺痕平分的是 ∠DEG，不是 ∠AEG。', 'read'], [y, '∠EFB 和 ∠AEG 不是同位角。', 'parang']] : [[y, '這是 ∠DEG，摺痕把它分成兩個一樣大的角。', 'read'], [180 - y, '這是 ∠AEG，題目問的是 ∠DEF。', 'read'], [90 - x, '摺痕平分的是 ∠DEG，不是 ∠AEG。', 'read']]), { i: i, y: y }, { svg: stripFig(x, [i === 2 ? ['AEG', y + '°'] : ['EGB', y + '°'], [i === 2 ? 'EFB' : 'DEF', '？', 'b']], r) });
      } },
      // ---------- d3 ----------
      { k: 'zig', d: 3, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 28, 68), b = H.ri(r, 28, 68), e = a + b, p, q = 'AB∥CD，'; if (Math.abs(a - b) < 5 || e === 90 || e > 125 || a === 60 || b === 60 || a === 45 || b === 45) return null;
        if (i < 2) { p = spin(pull(bend(a, b), 'DB'), r); var w = '過 E 畫一條和 AB 平行的線，把 ∠BED 切成兩塊，分別是 ∠ABE、∠CDE 的內錯角。';
          if (!i) return H.Q(q + '∠ABE＝' + a + ' 度，∠CDE＝' + b + ' 度。∠BED 是幾度？', w + '∠BED＝' + a + '＋' + b + '＝<b>' + e + '</b> 度。', deg(e, [[180 - e, '兩塊都是內錯角，直接相加就好，不用再減。', 'parang'], [Math.abs(a - b), '∠BED 是兩塊合起來，要用加的。', 'parang'], [360 - e, '這是 ∠BED 外面那一大塊。', 'parang']]), { i: i, a: a, b: b }, { svg: fig(p, bendO([['ABE', a + '°'], ['CDE', b + '°'], ['BED', '？', 'b']])) });
          return H.Q(q + '∠ABE＝' + a + ' 度，∠BED＝' + e + ' 度。∠CDE 是幾度？', w + '其中一塊是 ' + a + ' 度，另一塊就是 ∠CDE＝' + e + '−' + a + '＝<b>' + b + '</b> 度。', deg(b, [[180 - e, 'EB 和 CD 不平行，∠BED 和 ∠CDE 相加不是 180 度。', 'parang'], [a, '∠ABE 和 ∠CDE 不是同位角，不一樣大。', 'parang'], [e, 'EB 和 CD 不平行，∠BED 和 ∠CDE 不會一樣大。', 'parang']]), { i: i, a: a, e: e }, { svg: fig(p, bendO([['ABE', a + '°'], ['BED', e + '°'], ['CDE', '？', 'b']])) }); }
        if (i === 2) { a = 180 - a; b = 180 - b; if (a > 146 || b > 146 || a === 128 || b === 138) return null; e = 360 - a - b; if (e < 50) return null; return H.Q(q + '∠ABE＝' + a + ' 度，∠CDE＝' + b + ' 度。∠BED 是幾度？', '過 E 畫一條和 AB 平行的線，把 ∠BED 切成兩塊，分別是 ∠ABE、∠CDE 的同側內角：180−' + a + '＝' + (180 - a) + '，180−' + b + '＝' + (180 - b) + '。相加是 <b>' + e + '</b> 度。',
          deg(e, [[a + b - 180, '每一塊都要用 180 度去減，兩塊一共是 360 度。', 'parang'], [180 - a, '這只是切成兩塊裡面的一塊，還有 ' + (180 - b) + ' 度那一塊。', 'read'], [a + b, '這裡是同側內角，不能把兩個角直接相加。', 'parang']]), { i: i, a: a, b: b }, { svg: fig(spin(bend(a, b), r), bendO([['ABE', a + '°'], ['CDE', b + '°'], ['BED', '？', 'b']])) }); }
        // E 在兩條線的外面：AB 往右延長和 DE 交於 F
        a = H.ri(r, 72, 128); b = H.ri(r, 32, 58); e = a - b; if (e < 26 || a === 90 || a === 120 || e === b || a === 2 * b || b === 45 || a + b > 175) return null; p = { E: [0, 6] }; p.B = [6 - 3, 3]; p.B = [3 / Math.tan((a) * RAD), 3]; p.F = [3 / Math.tan(b * RAD), 3]; p.D = [6 / Math.tan(b * RAD), 0]; p.A = [Math.min(p.B[0], 0) - 3, 3]; p.C = [Math.min(p.B[0], 0) - 1, 0]; p.h = [p.F[0] + 1.6, 3]; p.k = [p.D[0] + 1.6, 0]; pull(p, 'E');
        return H.Q('AB∥CD，DE 和直線 AB 交於 F。∠ABE＝' + a + ' 度，∠CDE＝' + b + ' 度。∠BED 是幾度？', '∠AFE 和 ∠CDE 是同位角，也是 ' + b + ' 度。∠ABE 是三角形 BEF 的外角，等於 ∠BEF＋∠BFE，所以 ∠BED＝' + a + '−' + b + '＝<b>' + e + '</b> 度。',
          deg(e, [[a + b, 'E 在兩條平行線的外面，不能直接相加。', 'parang'], [180 - a - b, '∠ABE 是三角形 BEF 的外角，不是裡面的角。', 'extang'], [180 - a, '這是 ∠EBF，還不是 ∠BED。', 'read']]), { i: i, a: a, b: b }, { svg: fig(spin(p, r), { w: 330, h: 290, seg: ['Ah', 'Ck', 'BED'], par: [['AB', 1], ['CD', 1]], ang: [['ABE', a + '°'], ['CDE', b + '°'], ['BED', '？', 'b']] }) });
      } },
      { k: 'zigg', d: 3, n: 3, f: function (r, H, i) {
        var a, e, f, d, p, h, q = 'AB∥CD，從 B 到 D 的路線在 E、F 各轉一次彎。';
        if (i === 1) { a = H.ri(r, 112, 146); e = H.ri(r, 112, 158); f = H.ri(r, 112, 158); d = 540 - a - e - f; if (d < 112 || d > 146 || [a, e, f, d].some(function (z, j, w) { return z === 135 || z === 120 || w.indexOf(z) !== j; })) return null;
          h = -(180 - a); p = { A: [-4, 0], B: O }; p.E = G.on(O, 3, h); h -= 180 - e; p.F = G.on(p.E, 3, h); h -= 180 - f; p.D = G.on(p.F, 3, h); p.C = [p.D[0] - 4, p.D[1]]; if (Math.min(p.D[0], 0) < -1.6) return null;
          return H.Q(q + '∠ABE＝' + a + ' 度，∠BEF＝' + e + ' 度，∠EFD＝' + f + ' 度。∠CDF 是幾度？', '過 E、F 各畫一條和 AB 平行的線，中間隔成 3 層，每一層都有一對同側內角，一共 180×3＝540 度。∠CDF＝540−' + a + '−' + e + '−' + f + '＝<b>' + d + '</b> 度。',
            deg(d, [[720 - a - e - f, '平行線隔成 3 層，是 3 個 180 度，不是 4 個。', 'parang'], [180 - d, '是同側內角，每一層相加是 180 度，不是相等。', 'parang'], [a, '∠ABE 和 ∠CDF 不是內錯角，不一樣大。', 'parang']]), { i: i, a: a, e: e, f: f }, { svg: fig(spin(p, r), { w: 320, h: 290, seg: ['ABEFDC'], par: [['AB', 1], ['CD', 1]], ang: [['ABE', a + '°'], ['BEF', e + '°'], ['EFD', f + '°'], ['CDF', '？', 'b']] }) }); }
        a = H.ri(r, 32, 62); var m = H.ri(r, 24, 44); d = H.ri(r, 32, 62); e = a + m; f = m + d; if (e === f || a === d || a === m || m === d || e === 90 || f === 90 || a === 60 || d === 60 || a === 45 || d === 45 || e === 60 || f === 60) return null;
        p = { B: O }; p.E = G.on(O, 3.4, 180 + a); p.F = G.on(p.E, 5, -m); p.D = G.on(p.F, 3.4, 180 + d); p.A = [Math.min(0, p.E[0]) - 2.4, 0]; p.C = [Math.max(p.D[0], p.F[0]) + 2.4, p.D[1]]; var s = function (x) { return { svg: fig(spin(p, r), { w: 330, h: 300, seg: ['ABEFDC'], par: [['AB', 1], ['DC', 1]], ang: [['ABE', a + '°'], ['BEF', e + '°'], x ? ['EFD', '？', 'b'] : ['EFD', f + '°'], x ? ['CDF', d + '°'] : ['CDF', '？', 'b']] }) }; }, w = '過 E、F 各畫一條和 AB 平行的線，角都用內錯角搬。∠BEF 被切成 ' + a + ' 度和 ' + m + ' 度，';
        return i ? H.Q(q + '∠ABE＝' + a + ' 度，∠BEF＝' + e + ' 度，∠CDF＝' + d + ' 度。∠EFD 是幾度？', w + '∠EFD 就是 ' + m + ' 度加上 ∠CDF：' + m + '＋' + d + '＝<b>' + f + '</b> 度。', deg(f, [[e, 'BE 和 FD 不平行，∠BEF 和 ∠EFD 不會一樣大。', 'parang'], [m, '這只是 ∠EFD 的一塊，還要加上 ' + d + ' 度。', 'read'], [e + d, '∠BEF 要先扣掉 ' + a + ' 度。', 'parang']]), { i: i, a: a, e: e, d: d }, s(1))
          : H.Q(q + '∠ABE＝' + a + ' 度，∠BEF＝' + e + ' 度，∠EFD＝' + f + ' 度。∠CDF 是幾度？', w + '∠EFD 靠 E 的那一塊也是 ' + m + ' 度，剩下的一塊就是 ∠CDF：' + f + '−' + m + '＝<b>' + d + '</b> 度。', deg(d, [[a, '∠ABE 和 ∠CDF 不是內錯角，不一樣大。', 'parang'], [Math.abs(f - e), '∠BEF 只有其中一塊會搬到 F，要先扣掉 ' + a + ' 度。', 'parang'], [f, '這是 ∠EFD，還要扣掉靠 E 的那一塊。', 'read']]), { i: i, a: a, e: e, f: f }, s(0));
      } },
      { k: 'area', d: 3, n: 3, f: function (r, H, i) {
        var p, S, s, h, b, c; if (i === 0) { p = { B: [2, 0], C: [2 + H.ri(r, 3, 4), 0], A: [H.ri(r, 0, 1), 4], D: [H.ri(r, 4, 5), 4], E: [H.ri(r, 7, 8), 4], l: [-2.4, 4], m: [9.4, 4], n: [-2.4, 0], k: [9.4, 0] }; if (r() < 0.5) { s = p.A; p.A = p.E; p.E = s; }
          return H.Q('直線 AE∥BC，D 也在直線 AE 上。三角形 ABC、三角形 DBC、三角形 EBC，哪一個面積最大？', '三個三角形的底都是 BC，高都是兩條平行線的距離，處處相等。底和高都一樣，面積<b>三個一樣大</b>。', H.mce('三個一樣大', [['三角形 ABC', 'read'], ['三角形 DBC', 'read'], ['三角形 EBC', 'read']], id), { i: i, A: p.A, B: p.B, C: p.C, D: p.D, E: p.E },
            { svg: fig(spin(p, r), { w: 320, seg: ['lm', 'nk', 'BAC', ['BDC', 'b'], ['BEC', 'g']], par: [['l' + (p.A[0] < p.E[0] ? 'A' : 'E'), 1], ['nB', 1]] }) }); }
        if (i === 1) { S = 2 * H.ri(r, 12, 30); s = H.ri(r, Math.ceil(S * 0.56), Math.floor(S * 0.78)); var k = S / s - 1; if (3 * (S - s) === S || S - s === 2 * s - S) return null; p = { B: O, C: [7, 0], A: [H.ri(r, 0, 3), 4.4] }; p.D = [p.A[0] + 7 * k, 4.4]; p.O = G.meet(p.A, p.C, p.B, p.D);
          return H.Q('四邊形 ABCD 中，AD∥BC，AC 和 BD 交於 O。三角形 ABC 的面積是 ' + S + ' 平方公分，三角形 OBC 的面積是 ' + s + ' 平方公分。三角形 OCD 的面積是多少？', '三角形 DBC 和 ABC 同底 BC，高都是平行線的距離，面積也是 ' + S + '。扣掉 OBC：' + S + '−' + s + '＝<b>' + (S - s) + '</b> 平方公分。',
            H.mce(S - s, [[s, 'read'], [2 * s - S, 'calc'], [S, 'read'], [S + s, 'calc']], function (v) { return H.fmt(v) + ' 平方公分'; }), { i: i, S: S, s: s }, { svg: fig(spin(p, r), { fill: ['OCD'], seg: ['ABCDA', 'AC', 'BD'], par: [['AD', 1], ['BC', 1]] }) }); }
        b = H.ri(r, 4, 9); c = H.ri(r, 4, 9); h = 2 * H.ri(r, 3, 5); if (b === c || Math.abs(b - c) < 2) return null; S = b * h / 2; s = c * h / 2; p = { B: O, C: [b, 0], E: [b + 3, 0], F: [b + 3 + c, 0], A: [H.ri(r, 1, b), h], D: [b + 3 + H.ri(r, 0, c), h], l: [-2.6, h], m: [b + c + 4.5, h], n: [-2.6, 0], k: [b + c + 4.5, 0] };
        return H.Q('直線 AD 和直線 BF 平行，C、E 都在 BF 上。BC＝' + b + ' 公分，EF＝' + c + ' 公分，三角形 ABC 的面積是 ' + S + ' 平方公分。三角形 DEF 的面積是多少？', '兩個三角形的高都是平行線的距離。高＝' + S + '×2÷' + b + '＝' + h + ' 公分，三角形 DEF 的面積＝' + c + '×' + h + '÷2＝<b>' + s + '</b> 平方公分。',
          H.mce(s, [[S, 'read'], [S + c - b, 'calc'], [2 * s, 'areahf'], [c * h / 2 + c, 'calc']], function (v) { return H.fmt(v) + ' 平方公分'; }), { i: i, b: b, c: c, S: S }, { svg: fig(spin(p, r), { w: 330, seg: ['lm', 'nk', 'BAC', 'EDF'], par: [['lA', 1], ['nB', 1]], len: [['BC', String(b)], ['EF', String(c)]] }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wPark', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 47, 76), p; if (x === 60 || x === 70) return null; p = { A: O, B: [4.4, 0], E: [7.4, 0], D: G.on(O, 6, x), C: G.on([4.4, 0], 6, x), z: [-1.6, 0] };
        return H.Q('斜的停車格，兩條白線 AD 和 BC 互相平行，A、B' + (i ? '、E' : '') + ' 都在路邊的直線上。∠DAB＝' + x + ' 度，∠' + (i ? 'CBE' : 'ABC') + ' 是幾度？', i ? '∠DAB 和 ∠CBE 都在白線的右邊、路邊線的上面，是同位角。' + S1 + '，所以是 <b>' + x + '</b> 度。' : '∠DAB 和 ∠ABC 在兩條白線中間、路邊線的同一側，是同側內角：180−' + x + '＝<b>' + (180 - x) + '</b> 度。',
          deg(i ? x : 180 - x, i ? [[180 - x, '這是 ∠ABC，∠CBE 在它的旁邊。', 'parang'], [90 - x, '白線和路邊沒有垂直，不能用 90 度。', 'read']] : [[x, '同側內角是相加 180 度，不是相等。', 'parang'], [90 - x, '白線和路邊沒有垂直，不能用 90 度。', 'read']]), { i: i, x: x }, { svg: fig(p, { seg: ['zE', 'AD', 'BC'], par: [['AD', 1], ['BC', 1]], ang: [['DAB', x + '°'], [i ? 'CBE' : 'ABC', '？', 'b']], nm: i ? {} : { E: ' ' } }) });
      } },
      { k: 'wRail', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = H.ri(r, 24, 38), p, m = r() < 0.5 ? -1 : 1; if (t === 30) return null; p = { A: O, B: G.on(O, 7, t), H: [6.4, 0] }; p.D = [0, 3.4]; p.C = [p.B[0], p.B[1] + 3.4]; Object.keys(p).forEach(function (k) { p[k] = [p[k][0] * m, p[k][1]]; });
        return i ? H.Q('樓梯的扶手 DC 和樓梯的斜線 AB 平行，柱子 AD、BC 都是直立的。工人量到 ∠BCD＝' + (90 - t) + ' 度。樓梯的斜線和水平線 AH 夾幾度？', '柱子 AD∥BC，∠ADC 和 ∠BCD 是同側內角，∠ADC＝' + (90 + t) + ' 度；DC∥AB，∠DAB＝180−' + (90 + t) + '＝' + (90 - t) + ' 度。柱子和水平線垂直：90−' + (90 - t) + '＝<b>' + t + '</b> 度。',
          deg(t, [[90 - t, '這是柱子和樓梯的夾角，題目問的是和水平線的夾角。', 'read'], [90 + t, '這是 ∠ADC，題目問的是和水平線的夾角。', 'read']]), { i: i, y: 90 - t }, { svg: fig(p, { seg: ['ABCDA', ['AH-', 'k']], par: [['AB', 1], ['DC', 1]], ang: [['BCD', (90 - t) + '°'], ['HAB', '？', 'b']] }) })
          : H.Q('樓梯的斜線 AB 和水平線 AH 夾 ' + t + ' 度，扶手 DC 和 AB 平行，柱子 AD 是直立的。柱子和扶手的夾角 ∠ADC 是幾度？', '柱子和水平線垂直，∠DAB＝90−' + t + '＝' + (90 - t) + ' 度。∠ADC 和 ∠DAB 是同側內角：180−' + (90 - t) + '＝<b>' + (90 + t) + '</b> 度。',
          deg(90 + t, [[90 - t, '這是 ∠DAB。同側內角要相加 180 度，不是相等。', 'parang'], [180 - t, '∠ADC 的同側內角是 ∠DAB，不是 ' + t + ' 度那個角。', 'parang'], [90, '柱子和水平線垂直，和斜的扶手不垂直。', 'read']]), { i: i, t: t }, { svg: fig(p, { seg: ['AB', 'DC', 'AD', 'BC', ['AH-', 'k']], par: [['AB', 1], ['DC', 1]], ang: [['HAB', t + '°'], ['ADC', '？', 'b']] }) });
      } },
      { k: 'wBox', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 21, 37), p; if (x === 30) return null; p = { B: O, C: [7, 0], D: [7, 7 * Math.tan(x * RAD)], A: [0, 7 * Math.tan(x * RAD)] }; p.P = flip(p.C, p.B, p.D); p.E = G.meet(p.B, p.P, p.A, p.D);
        return H.Q('小安把長方形的包裝紙 ABCD 沿著對角線 BD 摺過去，C 落在 P 點，BP 和 AD 交於 E。∠DBC＝' + x + ' 度，∠' + (i ? 'BED' : 'AEB') + ' 是幾度？', '摺過去一樣大，∠DBE＝' + x + ' 度，所以 ∠EBC＝' + 2 * x + ' 度。AD∥BC，' + (i ? '∠BED 和 ∠EBC 是同側內角：180−' + 2 * x + '＝<b>' + (180 - 2 * x) + '</b> 度。' : '∠AEB 和 ∠EBC 是內錯角，也是 <b>' + 2 * x + '</b> 度。'),
          deg(i ? 180 - 2 * x : 2 * x, i ? [[180 - x, '摺過去還有一個一樣大的角，∠EBC 是 ' + x + ' 度的 2 倍。', 'read'], [2 * x, '這是 ∠AEB，∠BED 在它的旁邊。', 'parang'], [90 - 2 * x, '這是 ∠ABE，題目問 ∠BED。', 'read']] : [[x, '∠AEB 的內錯角是 ∠EBC，不是 ∠DBC。', 'parang'], [180 - 2 * x, '這是 ∠BED，∠AEB 在它的旁邊。', 'parang'], [90 - 2 * x, '這是 ∠ABE，題目問 ∠AEB。', 'read']]), { i: i, x: x }, { svg: fig(spin(p, r), { fill: ['BDP'], seg: ['BADB', 'BPD', ['BC-', 'k'], ['CD-', 'k']], ang: [['DBC', x + '°'], [i ? 'BED' : 'AEB', '？', 'b']] }) });
      } },
      { k: 'wRoad', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 26, 52), y = H.ri(r, 22, 44), p, z = x + y; if (i) { x = H.ri(r, 48, 128); if (Math.abs(x - 90) < 9 || x === 60 || x === 120) return null; p = { A: [-4, 0], B: O, b: [3, 0], C: G.on(O, 5, x) }; p.c = G.on(p.C, 3, x); p.D = [p.C[0] - 4.4, p.C[1]]; pull(p, 'D');
          return H.Q('小宇騎腳踏車沿著直路從 A 往 B，在 B 向左轉 ' + x + ' 度騎到 C，在 C 再向左轉一次，騎上一條和 AB 平行、方向相反的路 CD。他在 C 向左轉了幾度？（虛線是轉彎前的方向）', '∠ABC＝180−' + x + '＝' + (180 - x) + ' 度，∠BCD 和它是同側內角，∠BCD＝' + x + ' 度。轉的角在 ∠BCD 的旁邊：180−' + x + '＝<b>' + (180 - x) + '</b> 度。',
            deg(180 - x, [[x, '這是 ∠BCD。車頭朝前面，轉的是它旁邊的角。', 'parang'], [180, '兩次一共轉 180 度，第一次已經轉了 ' + x + ' 度。', 'read']]), { i: i, x: x }, { svg: fig(spin(p, r, 1), { seg: ['ABCD', ['Bb-', 'k'], ['Cc-', 'k']], par: [['AB', 1], ['CD', 1]], ang: [['bBC', x + '°'], ['cCD', '？', 'b']] }) }); }
        if (Math.abs(x - y) < 4 || z === 90 || z === 60 || z === 45) return null; p = { A: [-3.4, 0], B: O, b: [3, 0], C: G.on(O, 4, x) }; p.c = G.on(p.C, 3, x); p.D = G.on(p.C, 4, z); p.d = G.on(p.D, 3, z); p.E = [p.D[0] + 4, p.D[1]]; pull(p, 'E');
        return H.Q('小安騎腳踏車沿著直路從 A 往 B，在 B 向左轉 ' + x + ' 度，在 C 再向左轉 ' + y + ' 度，到 D 向右轉，騎上一條和 AB 平行、方向相同的路 DE。他在 D 向右轉了幾度？（虛線是轉彎前的方向）', '過 C 畫一條和 AB 平行的線，同位角相等，原來的方向和 CD 夾 ' + x + '＋' + y + '＝' + z + ' 度。再用一次同位角搬到 D，要轉回來 <b>' + z + '</b> 度。',
          deg(z, [[y, '只轉回第二次的角，會和 BC 平行，不是和 AB 平行。', 'parang'], [x, '只轉回第一次的角還不夠，兩次都要轉回來。', 'parang'], [180 - z, '這是 ∠CDE，轉的角在它的旁邊。', 'parang']]), { i: i, x: x, y: y }, { svg: fig(spin(p, r, 1), { w: 320, h: 300, seg: ['ABCDE', ['Bb-', 'k'], ['Cc-', 'k'], ['Dd-', 'k']], par: [['AB', 1], ['DE', 1]], ang: [['bBC', x + '°'], ['cCD', y + '°'], ['dDE', '？', 'b']] }) });
      } }
    ],
    lit: [{ id: 'g8b10-L1',
      ctx: { cap: '社區活動中心的兩段樓梯', text: '活動中心門口的平台和地面平行。先從地面的 A 沿著下段樓梯往上走到轉角 E，再轉身走上段樓梯，往另一個方向走上平台的 C。下段樓梯和地面夾 28 度，上段樓梯和平台所在的水平線夾 35 度。', src: '數字是假設的',
        svg: (function () { var E = G.on(O, 7, 28), C = G.on(E, 5.4, 145); return fig({ A: O, E: E, C: C, g: [-1.4, 0], h: [8, 0], k: [-1.4, C[1]], m: [8, C[1]] }, { seg: ['gh', 'kC', ['Cm-', 'k'], 'AEC'], par: [['Ah', 1], ['kC', 1]], ang: [['hAE', '28°'], ['mCE', '35°', 'b']], label: '下面是地面，上面是平台，A 到 E 是下段樓梯，E 到 C 是上段樓梯' }); })() },
      qs: [
        { q: '下段樓梯旁邊裝扶手，扶手 QR 和樓梯的斜線 AP 平行，用直立的柱子 AQ 撐住。∠PAQ＝62 度，∠AQR 是幾度？', d: 1, t: 'num', a: H.R(118), suf: '度', err: [[62, '同側內角是相加 180 度，不是相等。', 'parang'], [28, '相加是 180 度，不是 90 度。', 'parang']], why: '∠PAQ 和 ∠AQR 在兩條平行線中間、柱子的同一側，是同側內角，相加 180 度：180−62＝<b>118</b> 度。', v: { x: 62 },
          svg: fig({ A: O, P: G.on(O, 7, 28), Q: [0, 3.6], R: G.on([0, 3.6], 7, 28) }, { seg: ['PAQR'], par: [['AP', 1], ['QR', 1]], ang: [['PAQ', '62°'], ['AQR', '？', 'b']] }) },
        { q: '工人要在轉角 E 往右鋪一塊休息平台 EF，而且要和地面平行。∠AEF 要做成幾度？', d: 2, t: 'mc', opts: ['152 度', '28 度', '142 度', '62 度'], ov: [152, 28, 142, 62], a: 0, oe: [null, 'parang', 'calc', 'calc'], why: '下段樓梯的斜線 AE 切過地面和 EF。地面上 28 度的角和 ∠AEF 是同側內角，相加要是 180 度才會平行：180−28＝<b>152 度</b>。', v: { x: 28 },
          svg: fig({ A: O, E: G.on(O, 7, 28), F: [G.on(O, 7, 28)[0] + 4, G.on(O, 7, 28)[1]], g: [-1, 0], h: [10, 0] }, { seg: ['gh', 'AEF'], ang: [['hAE', '28°'], ['AEF', '？', 'b']] }) },
        { q: '從側面看，下段樓梯和上段樓梯在轉角 E 的夾角 ∠AEC 是幾度？', d: 3, t: 'num', a: H.R(63), suf: '度', err: [[117, '兩塊都是內錯角，相加就好，不用再用 180 度去減。', 'parang'], [7, '∠AEC 是兩塊合起來，要用加的。', 'parang'], [35, '這只是上面那一塊，下面還有 28 度。', 'read']], why: '過 E 往左畫一條和地面平行的線，把 ∠AEC 切成兩塊。下面一塊和 28 度是內錯角，上面一塊和 35 度是內錯角：28＋35＝<b>63</b> 度。', v: { a: 28, b: 35 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
