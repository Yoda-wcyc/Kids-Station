/* 國三 九下 3-1、3-2 立體圖形（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：空間裡的直線和平面、柱體的表面積和體積、角錐和圓錐的表面積、展開圖。不考：錐體的體積、球、空間坐標。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。
   斜著畫的圖，往後的邊會縮短，所以那條邊的字寫「柱高 9」（不核對比例）；正面的邊都照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, INK = H.INK;
  var cm2 = '平方公分', cm3 = '立方公分';
  var val = function (x) { return Array.isArray(x) ? x[0] / x[1] : x; };
  var uniq = function (err) { return err.filter(function (e, i) { return !err.slice(0, i).some(function (x) { return Math.abs(val(x[0]) - val(e[0])) < 1e-9; }); }); };   // 兩種錯法算出一樣的數，只留第一句
  var num = function (a, suf, err) { return H.num(a, { suf: suf, err: uniq(err) }); };
  var pi = function (a, suf, err) { return H.ex(a + 'π', { suf: suf, err: uniq(err).map(function (e) { return [e[0] + 'π'].concat(e.slice(1)); }) }); };
  var opt = function (a, b) { Object.keys(b || {}).forEach(function (k) { a[k] = b[k]; }); return a; };

  // ---------- 圖 ----------
  // 倒下來的柱體：正面（底面）照真正的形狀畫，往右上方 (sh) 拉出厚度；看不到的邊畫虛線
  var FN = 'abcdefgh', KN = 'stuvwxyz';
  function ext(base, sh, o) {
    var n = base.length, pt = {}, seg = [], i, vis = base.map(function (p, i) { var q = base[(i + 1) % n]; return (q[1] - p[1]) * sh[0] - (q[0] - p[0]) * sh[1] > 1e-9; });
    base.forEach(function (p, i) { pt[FN[i]] = p; pt[KN[i]] = [p[0] + sh[0], p[1] + sh[1]]; });
    for (i = 0; i < n; i++) { var j = (i + 1) % n; seg.push(FN[i] + FN[j], KN[i] + KN[j] + (vis[i] ? '' : '-'), FN[i] + KN[i] + (vis[i] || vis[(i + n - 1) % n] ? '' : '-')); }
    if (o.nohid) seg = seg.filter(function (s) { return !/-$/.test(s); });
    return H.fig({ pt: opt(pt, o.pt), seg: seg.concat(o.seg || []), fill: [FN.slice(0, n)], len: o.len, right: o.right, h: 220, label: o.label });
  }
  // 往後的長度：真正的長 d 縮成大約一半，太長、太短都拉回來，圖才看得清楚
  function back(d, size, r, deg) { var k = Math.max(0.35 * size, Math.min(0.75 * size, d * 0.5)), a = deg || H.ri(r, 25, 45); return G.on([0, 0], k, a); }
  // 長方體 ABCD－EFGH：ABCD 在上面、A 的正下方是 E；flip 左右相反
  function cube(l, w, h, flip, o) {
    var s = [w * 0.5, w * 0.36], f = function (x, y) { return [flip ? -x : x, y]; };
    return H.fig(opt({ pt: { A: f(0, h), B: f(l, h), C: f(l + s[0], h + s[1]), D: f(s[0], h + s[1]), E: f(0, 0), F: f(l, 0), G: f(l + s[0], s[1]), H: f(s[0], s[1]) }, h: 230, label: '長方體 ABCD－EFGH' }, { seg: ['ABCDA', 'EFG', 'AE', 'BF', 'CG', 'EH-', 'HG-', 'DH-'].concat(o.seg || []), fill: o.fill }));
  }
  // 字描白邊：壓到線也看得清楚
  function halo(svg) { return svg.replace(/<text /g, '<text stroke="#fff" stroke-width="4" paint-order="stroke" '); }
  // 立體圖的畫面大小：照 r：h 的比例放大到剛好（太扁的拉高一點，字才放得下）
  function sol(kind, r, h, lab, n) { var k = Math.min(74 / r, 130 / h); return halo(H.solid(kind, { n: n, r: Math.max(30, r * k), h: Math.max(54, h * k), lab: lab })); }
  var pyr = function (a, h, lab) { return sol('pyramid', a * 0.72, h, lab, 4); };
  // 正四角錐、只標側稜
  function pyrE(a, e) { return H.fig({ pt: { a: [0, 0], b: [a, 0], c: [1.3 * a, 0.2 * a], d: [0.3 * a, 0.2 * a], p: [0.65 * a, 0.1 * a + Math.sqrt(e * e - a * a / 2)] }, seg: ['abc', 'cd-', 'da-', 'ap', 'bp', 'cp', 'dp-'], len: [['ab', a + ' 公分'], ['ap', '側稜 ' + e]], h: 220, label: '正四角錐' }); }
  // 扇形：半徑 R、圓心角 t 度（fig 的角只畫 180 度以內，超過就分三段畫）；bot 有給就在下面接一個底面圓（半徑 b）
  function fan(R, t, o) {
    var pt = { o: [0, 0], a: G.on([0, 0], R, 270 - t / 2), b: G.on([0, 0], R, 270 + t / 2) }, i, q = o || {};
    for (i = 1; i < 8; i++) pt['cdefghi'[i - 1]] = G.on([0, 0], R, 270 - t / 2 + t * i / 8);
    if (q.r) pt.m = [0, -R - q.r];
    return H.fig({ pt: pt, seg: ['oa', 'ob'], arc: [['o', 'a', 'b', 'b']], circ: q.r ? [['m', q.r]] : [], ang: !q.ang ? [] : t < 180 ? [['aob', q.ang]] : [['aod', ''], ['doh', q.ang.replace('°', ' 度')], ['hob', '']], len: q.len ? [['ob', q.len]] : [], h: 230, label: '扇形' });
  }
  // 多邊形拼的圖（展開圖）：polys＝[[[x, y], …], …]，y 向上
  function pic(polys, label, W) {
    var P = [].concat.apply([], polys), X = P.map(function (p) { return p[0]; }), Y = P.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, X), y1 = Math.max.apply(0, Y), w = Math.max.apply(0, X) - x0, h = y1 - Math.min.apply(0, Y), k = Math.min((W || 220) / w, 150 / h);
    return H.svg(Math.ceil(w * k + 12), Math.ceil(h * k + 12), polys.map(function (q) { return '<polygon points="' + q.map(function (p) { return (6 + (p[0] - x0) * k).toFixed(1) + ',' + (6 + (y1 - p[1]) * k).toFixed(1); }).join(' ') + '" fill="#d6ecff" stroke="' + INK + '" stroke-width="2"/>'; }).join(''), label);
  }
  var rect = function (x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; };
  // 三角柱的展開圖：側面三個長方形寬 a、b、c，高 h；top、bot＝有沒有三角形；more＝再多一個長方形；two＝兩個三角形都在上面
  function netTri(a, b, c, h, o, label) {
    var x = (a * a + b * b - c * c) / (2 * b), y = Math.sqrt(a * a - x * x), u = (c * c + a * a - b * b) / (2 * a), v = Math.sqrt(c * c - u * u), q = [rect(0, 0, a, h), rect(a, 0, b, h), rect(a + b, 0, c, h)];
    if (o.more) q.push(rect(a + b + c, 0, b, h));
    q.push([[a, h], [a + b, h], [a + x, h + y]]); if (o.bot) q.push([[a, 0], [a + b, 0], [a + x, -y]]); if (o.two) q.push([[0, h], [a, h], [u, h + v]]);
    return pic(q, label);
  }
  // 錐的展開圖：正 n 邊形的外面接 m 個三角形，三角形的高 s
  function netPyr(n, m, s, label) {
    var R = 1 / Math.sin(Math.PI / n), p = [], q, i; for (i = 0; i < n; i++) p.push(G.on([0, 0], R, -90 - 180 / n + 360 / n * i)); q = [p];
    for (i = 0; i < m; i++) { var a = p[i], b = p[(i + 1) % n], c = G.at(a, b, 0.5), d = G.dist([0, 0], c); q.push([a, b, G.at([0, 0], c, (d + s) / d)]); }
    return pic(q, label);
  }
  var netBox = function (a, b, h, label) { return pic([rect(0, 0, a, h), rect(a, 0, b, h), rect(a + b, 0, a, h), rect(2 * a + b, 0, b, h), rect(a, h, b, a), rect(a, -a, b, a)], label); };
  var sq4 = function (label) { return pic([rect(0, 0, 2, 2), rect(2, 0, 2, 2), rect(-2, 0, 2, 2), rect(0, 2, 2, 2), rect(0, -2, 2, 2)], label); };
  // 六個正方形的圖：'□■□□／■■■■／□■□□'
  function cells(s) { var q = []; s.split('／').forEach(function (row, y) { row.split('').forEach(function (c, x) { if (c === '■') q.push(rect(x, -y, 1, 1)); }); }); return pic(q, s, 130); }
  var CUBE = { y: ['□■□□／■■■■／□■□□', '■□□□／■■■■／□□□■', '■□□□／■■■■／□■□□', '□■□□／■■■■／□□■□', '■■□□／□■■■／□■□□', '■■□□／□■■□／□□■■'], n: ['□■■□／■■■■／□□□□', '■□□■／■■■■／□□□□', '■■□□／■■□□／□■■□', '■■□□／■■■□／□□■□', '■□■□／■■■■／□□□□', '■■■□／■□□□／■■□□', '□■□□／■■■□／■□■□'] };
  // 兩個圓柱疊在一起（大的在下面）
  function stack(R, h1, r, h2, lab) {
    var k = Math.min(80 / R, 150 / (h1 + h2)), a = R * k, b = r * k, y2 = 16 + b * 0.3, y1 = y2 + h2 * k, y0 = y1 + h1 * k, c = 14 + a, w = ' fill="#d6ecff" stroke="' + INK + '" stroke-width="2"/>', f = function (v) { return v.toFixed(1); };
    var body = function (q, t, d) { return '<path d="M' + f(c - q) + ' ' + f(t) + 'V' + f(d) + 'A' + f(q) + ' ' + f(q * 0.3) + ' 0 0 0 ' + f(c + q) + ' ' + f(d) + 'V' + f(t) + '"' + w + '<ellipse cx="' + f(c) + '" cy="' + f(t) + '" rx="' + f(q) + '" ry="' + f(q * 0.3) + '"' + w.replace('#d6ecff', '#eef6ff'); };
    return halo(H.svg(Math.ceil(c + a + 90), Math.ceil(y0 + a * 0.3 + 8), body(a, y1, y0) + body(b, y2, y1) + H.txt(f(c + b + 8), f((y1 + y2) / 2 + 2), lab[1], { a: 'start', fs: 15, c: '#1971c2' }) + H.txt(f(c + a + 8), f((y0 + y1) / 2 + 8), lab[0], { a: 'start', fs: 15, c: '#1971c2' }), '兩個圓柱疊在一起'));
  }

  // ---------- 長方體的稜和面 ----------
  var ED = ['AB', 'BC', 'CD', 'AD', 'EF', 'FG', 'GH', 'EH', 'AE', 'BF', 'CG', 'DH'], DR = [0, 1, 0, 1, 0, 1, 0, 1, 2, 2, 2, 2], FC = [['ABCD', 2], ['EFGH', 2], ['ABFE', 1], ['DCGH', 1], ['BCGF', 0], ['ADHE', 0]];   // DR 稜的方向、FC 面和哪個方向垂直
  var dirOf = function (e) { return DR[ED.indexOf(e)]; }, rel = function (a, b) { return dirOf(a) === dirOf(b) ? 'p' : a.indexOf(b[0]) >= 0 || a.indexOf(b[1]) >= 0 ? 'x' : 's'; };
  var RN = { p: '平行', x: '相交而且垂直', s: '歪斜', o: '在同一條直線上' };
  var KIND = ['', '', '', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  var TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];                               // 直角三角形底面
  var HT = [[20, 24, 26], [8, 3, 5], [18, 12, 15], [16, 6, 10], [14, 24, 25], [32, 12, 20], [30, 20, 25]];   // 正四角錐 [底邊, 高, 斜高]（10、12、13 動畫用過；12、8、10 的體積和表面積都是 384，不出）
  var CN = [[5, 12, 13], [8, 15, 17], [12, 16, 20], [7, 24, 25], [12, 5, 13], [15, 8, 17], [15, 20, 25], [8, 6, 10]];   // 圓錐 [半徑, 高, 母線]
  var P = { V: '柱體的體積＝底面積×高', S: '柱體的表面積＝兩個底面＋側面，側面攤開是長方形，寬是底面的周長', cone: '圓錐的側面攤開是扇形，面積是 π×底面半徑×母線' };

  MG.unit({
    id: 'g9b5', pending: '待課本核對', e0: 'solface',
    cards: [
      { t: '空間裡的兩條直線，除了相交、平行，還有一種：不相交也不平行，叫做歪斜。',
        ex: '長方體裡，EH 和 AB 不會碰到，方向也不同，所以是 <b>歪斜</b>；EF 和 AB 方向一樣，是平行。',
        why: '同一個平面上，不平行的線遲早會碰到。空間裡可以一條在上面、一條在下面，錯開就碰不到了。',
        svg: cube(6, 5, 4, false, { seg: [['AB', 'r'], ['EH', 'b']] }) },
      { t: 'n 角柱有 2n 個頂點、3n 條稜、n＋2 個面；n 角錐有 n＋1 個頂點、2n 條稜、n＋1 個面。',
        ex: '五角柱：頂點 5×2＝<b>10</b> 個，稜 5×3＝<b>15</b> 條，面 5＋2＝<b>7</b> 個。',
        why: '柱體有上下兩圈，中間再用 n 條側稜連起來。錐體只有下面一圈，全部收到一個尖端。',
        svg: H.solid('prism', { n: 5, r: 64, h: 90 }) },
      { t: '柱體：體積＝底面積×高；表面積＝底面積×2＋底面周長×高。',
        ex: '圓柱底面半徑 5、高 8：體積 π×5×5×8＝<b>200π</b>；表面積 25π×2＋10π×8＝<b>130π</b>。',
        why: '側面沿著高剪開，攤平是一個長方形，一邊是高，另一邊剛好繞底面一圈。柱體的高（柱高）是兩個底面的距離，倒下來放也一樣。',
        svg: H.solid('cyl', { r: 60, h: 96, lab: { r: '5', h: '8' } }) },
      { t: '角錐的表面積＝底面＋每一個側面三角形。側面三角形的高是「斜高」，不是角錐的高。',
        ex: '正四角錐底面邊長 24、高 9。斜高＝√{12²＋9²}＝15，表面積＝24×24＋24×15÷2×4＝<b>1296</b>。',
        why: '側面是斜的，它的高也是斜的。底邊的一半、角錐的高、斜高，剛好圍成一個直角三角形。',
        svg: pyr(24, 18, { s: '24', h: '9', l: '15' }) },
      { t: '圓錐的側面攤開是扇形：半徑是母線，弧長等於底面圓周。',
        ex: '底面半徑 6、母線 10：圓心角 360×[[6/10]]＝<b>216 度</b>，側面積 π×6×10＝<b>60π</b>。',
        why: '扇形的弧原本貼著底面的圓。底面圓周是大圓圓周的 [[6/10]]，扇形就是大圓的 [[6/10]]。',
        svg: fan(10, 216, { ang: '216°', len: '10', r: 6 }) }
    ],
    learn: [
      { steps: 'A', title: '把三角柱剪開來算', k: ['pa', 'net'], frames: [
        { t: '三角柱的底面是直角三角形，三邊是 6、8、10，柱高是 7。', svg: ext([[0, 0], [8, 0], [0, 6]], [3.2, 2.2], { len: [['ab', '8'], ['ac', '6'], ['bt', '柱高 7']], right: ['bac'], label: '三角柱' }) },
        { t: '剪開攤平，有 2 個三角形和 3 個長方形，一共 5 個面。', svg: netTri(6, 10, 8, 7, { bot: true }, '三角柱的展開圖') },
        { t: '3 個長方形一樣高，可以併成一個大的，寬就是底面的周長。', m: '(6＋8＋10)×7＝168' },
        { t: '兩個底面都是直角三角形，不要忘了除以 2，也不要只算一個。', m: '6×8÷2×2＝48' },
        { t: '側面和兩個底面加起來。', m: '168＋48＝216' }] },
      { steps: 'B', title: '只知道高，怎麼算圓錐的側面', k: ['cone', 'fan'], frames: [
        { t: '圓錐的底面半徑是 9，高是 12。要算側面積，還缺母線。', svg: H.solid('cone', { r: 72, h: 96, lab: { r: '9', h: '12', l: '？' } }) },
        { t: '半徑、高、母線圍成直角三角形，母線是斜邊。', m: '√{9²＋12²}＝√{225}＝15' },
        { t: '攤開的扇形，半徑是 15，弧長是底面圓周 18π。', m: '圓心角＝360×[[9/15]]＝216 度', svg: fan(15, 216, { ang: '216°', len: '15' }) },
        { t: '側面積用 π×底面半徑×母線，不是乘高。', m: 'π×9×15＝135π' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'line', d: 1, n: 5, f: function (r, H, i) {
        var l = H.ri(r, 5, 7), w = H.ri(r, 4, 6), h = H.ri(r, 4, 6), flip = i % 2 === 1, e = H.pick(r, ED), of = function (t) { return H.shuffle(ED.filter(function (x) { return x !== e && rel(e, x) === t; }), r); }, T = '長方體 ABCD－EFGH 中，', v = { i: i, e: e };
        if (i < 2) { var t = i ? 'p' : 's', a = of(t)[i], o = of(i ? 's' : 'p'), x = of('x');
          return H.Q(T + '哪一條稜和 ' + e + ' ' + RN[t] + '？', i ? e + ' 和 <b>' + a + '</b> 方向一樣，永遠不會碰到，是平行。' + o[0] + '、' + o[1] + ' 也碰不到，可是方向不同，那是歪斜；' + x[0] + ' 會碰到 ' + e + '。' : e + ' 和 <b>' + a + '</b> 不會碰到，方向也不同，是歪斜。' + o[0] + ' 方向一樣，是平行；' + x[0] + '、' + x[1] + ' 會碰到 ' + e + '，是相交。',
            H.mce(a, (i ? [o[0], o[1], x[0]] : [o[0], x[0], x[1]]).map(function (y) { return [y, 'linrel']; }), String), v, { svg: cube(l, w, h, flip, { seg: [[e, 'r']] }) }); }
        if (i === 2) { var b = H.pick(r, ED.filter(function (y) { return y !== e; })), k = rel(e, b);
          return H.Q(T + '紅色的 ' + e + ' 和藍色的 ' + b + ' 是什麼關係？', (k === 'p' ? '兩條線方向一樣，不會碰到' : k === 'x' ? '兩條線碰在同一個頂點，夾角是 90 度' : '兩條線不會碰到，方向也不一樣') + '，所以是<b>' + RN[k] + '</b>。',
            H.mce(k, ['o', 'p', 'x', 's'].filter(function (y) { return y !== k; }).map(function (y) { return [y, 'linrel']; }), function (y) { return RN[y]; }), { i: i, e: e, b: b }, { svg: cube(l, w, h, flip, { seg: [[e, 'r'], [b, 'b']] }) }); }
        var F = H.pick(r, FC);
        if (i === 3) { var c = H.shuffle(ED.filter(function (y) { return dirOf(y) === F[1]; }), r)[2], d = H.shuffle(ED.filter(function (y) { return dirOf(y) !== F[1]; }), r);
          return H.Q(T + '哪一條稜和塗色的面 ' + F[0] + ' 垂直？', c + ' 和這個面上相交的兩條邊都垂直，所以 <b>' + c + '</b> 垂直面 ' + F[0] + '。其他三條不是在這個面上，就是和它平行。',
            H.mce(c, d.slice(0, 3).map(function (y) { return [y, 'linrel']; }), String), { i: i, f: F[0] }, { svg: cube(l, w, h, flip, { fill: [F[0]] }) }); }
        var g = FC.filter(function (y) { return y[1] !== dirOf(e) && !(y[0].indexOf(e[0]) >= 0 && y[0].indexOf(e[1]) >= 0); }), z = FC.filter(function (y) { return g.indexOf(y) < 0; }), m = H.pick(r, g)[0];
        return H.Q(T + '哪一個面和 ' + e + ' 平行？', e + ' 怎麼延長都碰不到面 <b>' + m + '</b>，所以平行。其他的面，有的包含 ' + e + '，有的和它垂直。',
          H.mce(m, H.shuffle(z, r).slice(0, 3).map(function (y) { return [y[0], 'linrel']; }), function (y) { return '面 ' + y; }), v, { svg: cube(l, w, h, flip, { seg: [[e, 'r']] }) });
      } },
      { k: 'cnt', d: 1, n: 5, f: function (r, H, i) {
        // 六、八角柱前後的側稜會疊成一條，圖看不清楚，不放圖
        var n = i === 3 ? H.ri(r, 7, 12) : H.ri(r, 5, 8), K = KIND[n];
        if (i === 0) return H.Q(K + '角柱有幾條稜？', '上面一圈 ' + n + ' 條、下面一圈 ' + n + ' 條，中間直立的側稜也有 ' + n + ' 條：' + n + '×3＝<b>' + 3 * n + '</b> 條。', num(3 * n, '條', [[2 * n, '中間直立的 ' + n + ' 條側稜也要數。', 'solface'], [n + 2, '這是面的個數。', 'read']]), { kind: 'prism', n: n, ask: 'e' }, { svg: n % 2 ? H.solid('prism', { n: n, r: 72, h: 90 }) : '' });
        if (i === 1) return H.Q(K + '角錐有幾個面？', '底面有 ' + n + ' 條邊，每條邊往上接一個三角形，有 ' + n + ' 個側面，再加 1 個底面：<b>' + (n + 1) + '</b> 個。', num(n + 1, '個', [[n, '底面也是一個面。', 'solface'], [n + 2, '角錐只有一個底面，上面是尖的。', 'solface']]), { kind: 'pyr', n: n, ask: 'f' }, { svg: H.solid('pyramid', { n: n, r: 74, h: 120 }) });
        if (i === 2) return H.Q(K + '角柱有幾個頂點？', '上面的底面有 ' + n + ' 個頂點，下面的底面也有 ' + n + ' 個：' + n + '×2＝<b>' + 2 * n + '</b> 個。', num(2 * n, '個', [[n, '上下兩個底面都要數。', 'solface'], [3 * n, '這是稜的條數。', 'read'], [n + 1, '這是角錐的頂點數。', 'read']]), { kind: 'prism', n: n, ask: 'v' }, { svg: n % 2 ? H.solid('prism', { n: n, r: 72, h: 90 }) : '' });
        if (i === 3) return H.Q(K + '角錐有幾條稜？', '底面一圈有 ' + n + ' 條，從尖端連到底面的側稜也有 ' + n + ' 條：' + n + '×2＝<b>' + 2 * n + '</b> 條。', num(2 * n, '條', [[3 * n, '這是角柱的算法，角錐上面沒有另一圈。', 'read'], [n, '底面那一圈和側稜都要數。', 'solface'], [n + 1, '這是頂點的個數，也是面的個數。', 'read']]), { kind: 'pyr', n: n, ask: 'e' });
        n = H.ri(r, 7, 15); return H.Q('一個角柱有 ' + 3 * n + ' 條稜，它是幾角柱？（只填數字）', '角柱的稜分成三組：上面一圈、下面一圈、直立的側稜，每一組一樣多。' + 3 * n + '÷3＝<b>' + n + '</b>，是 ' + n + ' 角柱。', num(n, '角柱', [[H.R(3 * n, 2), '角錐才是分成兩組，角柱有三組。', 'solface'], [3 * n - 2, '面的個數才是邊數加 2。', 'read']]), { E: 3 * n });
      } },
      { k: 'pv', d: 1, n: 5, f: function (r, H, i) {
        var t = H.pick(r, i === 4 ? TRI.slice(0, 2) : TRI.slice(2)), p = t[0], q = t[1], h = H.ri(r, 6, 15), U = '，柱高 ' + h + ' 公分';
        if (i === 0 || i === 4) {
          var V = p * q / 2 * h, back4 = i === 4, svg = ext(i ? [[0, 0], [q, 0], [q, p]] : [[0, 0], [q, 0], [0, p]], back(h, q, r), { len: [['ab', String(q)], [i ? 'bc' : 'ac', String(p)]].concat(back4 ? [] : [['bt', '柱高 ' + h]]), right: [i ? 'abc' : 'bac'], label: '三角柱' });
          if (back4) return H.Q('三角柱的底面是直角三角形，兩股是 ' + p + ' 公分和 ' + q + ' 公分，體積是 ' + V + ' 立方公分。柱高是幾公分？', P.V + '，所以高＝體積÷底面積。底面積 ' + p + '×' + q + '÷2＝' + p * q / 2 + '，高是 ' + V + '÷' + p * q / 2 + '＝<b>' + h + '</b> 公分。', num(h, '公分', [[H.R(h, 2), '底面是三角形，面積要除以 2。', 'areahf'], [3 * h, '柱體的體積是底面積×高，不用乘 3。', 'calc']]), { p: p, q: q, V: V }, { svg: svg });
          return H.Q('三角柱的底面是直角三角形，兩股是 ' + p + ' 公分和 ' + q + ' 公分' + U + '。體積是幾立方公分？', P.V + '。底面積 ' + p + '×' + q + '÷2＝' + p * q / 2 + '，體積 ' + p * q / 2 + '×' + h + '＝<b>' + V + '</b> 立方公分。', num(V, cm3, [[2 * V, '底面是三角形，面積要除以 2。', 'areahf'], [(p + q + t[2]) * h, '這是側面積，體積要用底面積去乘。', 'read']]), { p: p, q: q, h: h }, { svg: svg });
        }
        if (i === 1) {
          var a = H.ri(r, 4, 8), b = a + 2 * H.ri(r, 1, 3), g = H.ri(r, 4, 8), A = (a + b) * g / 2, x = H.pick(r, [0, (b - a) / 2]); if (g === h || a === g) return null;
          return H.Q('四角柱的底面是梯形，上底 ' + a + ' 公分、下底 ' + b + ' 公分、梯形的高 ' + g + ' 公分' + U + '。體積是幾立方公分？', P.V + '。梯形面積 (' + a + '＋' + b + ')×' + g + '÷2＝' + A + '，體積 ' + A + '×' + h + '＝<b>' + A * h + '</b> 立方公分。', num(A * h, cm3, [[2 * A * h, '梯形面積要除以 2。', 'areahf'], [A * g, '最後要乘柱高 ' + h + '，不是梯形的高。', 'read'], [b * g * h, '底面是梯形，不是長方形。', 'read']]), { a: a, b: b, g: g, h: h },
            { svg: ext([[0, 0], [b, 0], [x + a, g], [x, g]], back(h, b, r), x ? { pt: { m: [x, 0] }, seg: ['dm-'], right: ['dmb'], len: [['ab', String(b)], ['dm', String(g)], ['bt', '柱高 ' + h]], label: '底面是梯形的四角柱' } : { right: ['bad'], len: [['ab', String(b)], ['ad', String(g)], ['bt', '柱高 ' + h]], label: '底面是梯形的四角柱' }) });
        }
        if (i === 2) { var n = H.pick(r, [5, 7]), B = H.ri(r, 21, 60);
          return H.Q(KIND[n] + '角柱的底面積是 ' + B + ' 平方公分，高 ' + h + ' 公分。體積是幾立方公分？', '不管底面是幾邊形，' + P.V + '：' + B + '×' + h + '＝<b>' + B * h + '</b> 立方公分。', num(B * h, cm3, [[2 * B * h, '體積只要用一個底面積去乘。', 'solface'], [n * B * h, '不用再乘 ' + n + '，' + B + ' 已經是整個底面的面積。', 'read']]), { B: B, h: h }, { svg: H.solid('prism', { n: n, r: 72, h: 60 + 4 * h, lab: { h: String(h) } }) }); }
        var c = H.pick(r, [[6, 8], [10, 24], [12, 16], [8, 6], [10, 8], [12, 10], [14, 8]]), m = c[0], k = c[1];
        return H.Q('四角柱的底面是菱形，兩條對角線是 ' + m + ' 公分和 ' + k + ' 公分' + U + '。體積是幾立方公分？', P.V + '。菱形面積是對角線相乘除以 2：' + m + '×' + k + '÷2＝' + m * k / 2 + '，體積 ' + m * k / 2 + '×' + h + '＝<b>' + m * k / 2 * h + '</b> 立方公分。', num(m * k / 2 * h, cm3, [[m * k * h, '菱形用對角線算面積，要除以 2。', 'areahf'], [m * k / 4 * h, '菱形有 4 個小直角三角形，不是 2 個。', 'areahf']]), { m: m, k: k, h: h },
          { svg: ext([[0, -m / 2], [k / 2, 0], [0, m / 2], [-k / 2, 0]], back(h, Math.max(m, k), r, 8), { seg: ['ac-', 'bd-'], label: '底面是菱形的四角柱' }) });
      } },
      { k: 'pa', d: 1, n: 4, f: function (r, H, i) {
        var h = H.ri(r, 6, 14), t = H.pick(r, TRI), p = t[0], q = t[1], c = t[2], C, B, S, U = '柱高 ' + h + ' 公分。表面積是幾平方公分？';
        var ans = function (C, B, h, half) { return num(2 * B + C * h, cm2, [[B + C * h, '柱體有上下兩個底面。', 'solface'], [C * h, '這只是側面，還要加兩個底面。', 'solface'], [B * h, '這是體積，題目問的是表面積。', 'read']].concat(half ? [[4 * B + C * h, '底面的面積要除以 2。', 'areahf']] : [])); };
        var why = function (C, B, bt, ct) { return '兩個底面：' + bt + '×2＝' + 2 * B + '。側面攤開是長方形，寬是底面周長 ' + ct + '：' + C + '×' + h + '＝' + C * h + '。一共 <b>' + (2 * B + C * h) + '</b> 平方公分。'; };
        if (i === 0) { C = p + q + c; B = p * q / 2; if (h === p || h === q || (p === 6 && h === 7)) return null;
          return H.Q('三角柱的底面是直角三角形，三邊是 ' + p + '、' + q + '、' + c + ' 公分，' + U, why(C, B, p + '×' + q + '÷2', p + '＋' + q + '＋' + c + '＝' + C), ans(C, B, h, true), { b: [[0, 0], [p, 0], [0, q]], h: h },
            { svg: ext([[0, 0], [p, 0], [0, q]], back(h, q, r), { len: [['ab', String(p)], ['ac', String(q)], ['bt', '柱高 ' + h]], right: ['bac'], label: '三角柱' }) }); }
        if (i === 1) { var m = H.pick(r, [[6, 8, 5], [10, 24, 13], [12, 16, 10], [16, 30, 17], [16, 12, 10]]); C = 4 * m[2]; B = m[0] * m[1] / 2;
          return H.Q('四角柱的底面是菱形，對角線是 ' + m[0] + ' 公分和 ' + m[1] + ' 公分，邊長 ' + m[2] + ' 公分，' + U, why(C, B, m[0] + '×' + m[1] + '÷2', m[2] + '×4＝' + C), ans(C, B, h, true), { b: [[0, -m[0] / 2], [m[1] / 2, 0], [0, m[0] / 2], [-m[1] / 2, 0]], h: h },
            { svg: ext([[0, -m[0] / 2], [m[1] / 2, 0], [0, m[0] / 2], [-m[1] / 2, 0]], back(h, Math.max(m[0], m[1]), r, 8), { seg: ['ac-', 'bd-'], len: [['da', String(m[2])]], label: '底面是菱形的四角柱' }) }); }
        if (i === 2) { var n = H.pick(r, [5, 7]); C = H.ri(r, 20, 40); B = H.ri(r, 24, 60); S = C * C / (4 * Math.PI); if (B > 0.85 * S || B < 0.5 * S) return null;   // 周長、面積要像真的多邊形
          return H.Q(KIND[n] + '角柱的底面周長是 ' + C + ' 公分，底面積是 ' + B + ' 平方公分，' + U, '兩個底面：' + B + '×2＝' + 2 * B + '。側面攤開是長方形，寬是底面周長：' + C + '×' + h + '＝' + C * h + '。一共 <b>' + (2 * B + C * h) + '</b> 平方公分。', ans(C, B, h), { C: C, B: B, h: h }, { svg: H.solid('prism', { n: n, r: 72, h: 60 + 4 * h, lab: { h: String(h) } }) }); }
        var z = H.pick(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13]]), a = H.ri(r, 4, 9), b = a + 2 * z[0], g = z[1]; C = a + b + 2 * z[2]; B = (a + b) * g / 2; if (h === g) return null;
        return H.Q('四角柱的底面是等腰梯形，上底 ' + a + '、下底 ' + b + '、兩腰各 ' + z[2] + '、梯形的高 ' + g + '（都是公分），' + U, why(C, B, '(' + a + '＋' + b + ')×' + g + '÷2', a + '＋' + b + '＋' + z[2] + '×2＝' + C), ans(C, B, h, true), { b: [[0, 0], [b, 0], [z[0] + a, g], [z[0], g]], h: h },
          { svg: ext([[0, 0], [b, 0], [z[0] + a, g], [z[0], g]], back(h, b, r), { pt: { m: [z[0], 0] }, seg: ['dm-'], right: ['dmb'], len: [['ab', String(b)], ['ad', String(z[2])], ['bt', '柱高 ' + h]], label: '底面是等腰梯形的四角柱' }) });
      } },
      // ---------- d2 ----------
      { k: 'cyl', d: 2, n: 5, f: function (r, H, i) {
        var a = i === 3 ? H.ri(r, 5, 8) : H.ri(r, 3, 9), h = H.ri(r, 4, 14), dia = i === 2 || i === 3, D = (dia ? '底面直徑 ' + 2 * a : '底面半徑 ' + a) + ' 公分、高 ' + h + ' 公分', hd = dia ? '半徑是 ' + 2 * a + '÷2＝' + a + '。' : '', V = a * a * h, S = 2 * a * a + 2 * a * h; if (a === h || (a === 5 && h === 8) || V === S) return null;
        var w4 = 2 * Math.PI * a / h, svg = sol('cyl', a, h, dia ? { h: String(h) } : { r: String(a), h: String(h) });
        if (i === 4) return H.Q('圓柱的側面沿著高剪開，攤平是一個長方形，一邊長 ' + 2 * a + 'π 公分（繞底面一圈），另一邊是圓柱的高 ' + h + ' 公分。圓柱的體積是幾立方公分？（用 π 表示）', '繞底面一圈就是圓周長：2×π×半徑＝' + 2 * a + 'π，半徑是 ' + a + '。體積＝底面積×高＝π×' + a + '×' + a + '×' + h + '＝<b>' + V + 'π</b> 立方公分。',
          pi(V, cm3, [[4 * V, 2 * a + ' 是直徑，要先除以 2 才是半徑。', 'circr'], [2 * a * h, '這是側面長方形的面積，不是體積。', 'read']]), { L: 2 * a, h: h }, { svg: H.fig({ pt: { a: [0, 0], b: [w4, 0], c: [w4, 1], d: [0, 1] }, seg: ['abcda'], fill: ['abcd'], len: [['ab', 2 * a + 'π 公分'], ['bc', h + ' 公分']], w: 260, label: '側面攤開的長方形' }) });
        if (i % 2 === 0) return H.Q('圓柱的' + D + '。體積是幾立方公分？（用 π 表示）', hd + '體積＝底面積×高＝π×' + a + '×' + a + '×' + h + '＝<b>' + V + 'π</b> 立方公分。', pi(V, cm3, [dia ? [4 * V, '題目給的是直徑，要先除以 2。', 'circr'] : [2 * a * h, '底面積是 π×半徑×半徑，不是圓周長。', 'arcarea'], [S, '這是表面積，題目問的是體積。', 'read']]), { a: a, h: h, ask: 'V' }, { svg: svg });
        return H.Q('圓柱的' + D + '。表面積是幾平方公分？（用 π 表示）', hd + '兩個底面：π×' + a + '×' + a + '×2＝' + 2 * a * a + 'π。側面是長方形，寬是圓周長 ' + 2 * a + 'π：' + 2 * a + 'π×' + h + '＝' + 2 * a * h + 'π。一共 <b>' + S + 'π</b> 平方公分。',
          pi(S, cm2, [dia ? [8 * a * a + 4 * a * h, '題目給的是直徑，要先除以 2。', 'circr'] : [2 * a * a + a * h, '側面的寬是整個圓周長 2×π×半徑。', 'solface'], [a * a + 2 * a * h, '圓柱有上下兩個底面。', 'solface'], [2 * a * h, '這只是側面，還要加兩個底面。', 'solface']]), { a: a, h: h, ask: 'S' }, { svg: svg });
      } },
      { k: 'cone', d: 2, n: 5, f: function (r, H, i) {
        var t = H.pick(r, CN), a = i > 1 && i < 4 ? t[0] : H.ri(r, 3, 9), l = i > 1 && i < 4 ? t[2] : H.ri(r, a + 2, a + 9), h = t[1], hg = i === 2 || i === 3, all = i === 1 || i === 3; if (l === 2 * a || (a === 3 && l === 12) || (a === 5 && l === 8) || (a === 6 && l === 10)) return null;   // 後三組動畫、重點卡用過
        var S = a * l + (all ? a * a : 0), D = (i === 4 ? '底面直徑 ' + 2 * a : '底面半徑 ' + a) + ' 公分、' + (hg ? '高 ' + h : '母線 ' + l) + ' 公分';
        return H.Q('圓錐的' + D + '。' + (all ? '表面積（要算底面）' : '側面積') + '是幾平方公分？（用 π 表示）',
          (hg ? '半徑、高、母線圍成直角三角形，母線＝√{' + a + '²＋' + h + '²}＝' + l + '。' : i === 4 ? '半徑是 ' + 2 * a + '÷2＝' + a + '。' : '') + P.cone + '：π×' + a + '×' + l + '＝' + (all ? a * l + 'π。底面是 π×' + a + '×' + a + '＝' + a * a + 'π，一共 <b>' + S + 'π</b>' : '<b>' + S + 'π</b>') + ' 平方公分。',
          pi(S, cm2, [hg ? [a * h + (all ? a * a : 0), '要用斜的母線，不是直直的高。', 'conefan'] : i === 4 ? [2 * a * l, '題目給的是直徑，要先除以 2。', 'circr'] : [2 * a * l + (all ? a * a : 0), '側面攤開是扇形，不是長方形，只有「圓周×母線」的一半。', 'conefan'], all ? [a * l, '這只是側面，還要加底面。', 'solface'] : [a * l + a * a, '題目只問側面，不用加底面。', 'read'], [l * l + (all ? a * a : 0), '這是整個大圓的面積，扇形只是其中一部分。', 'arcpart']]), { a: a, l: hg ? 0 : l, h: hg ? h : 0, all: all },
          { svg: sol('cone', a, Math.sqrt(l * l - a * a), hg ? { r: String(a), h: String(h) } : i === 4 ? { l: String(l) } : { r: String(a), l: String(l) }) });
      } },
      { k: 'pyr', d: 2, n: 5, f: function (r, H, i) {
        var t = H.pick(r, i === 4 ? [[16, 15, 17], [14, 24, 25]] : HT), a = i < 2 ? 2 * H.ri(r, 3, 9) : t[0], s = i < 2 ? H.ri(r, a / 2 + 2, a + 5) : i === 4 ? t[1] : t[2], h = t[1], e = t[2], S = a * a + 2 * a * s; if (a === s || (a === 10 && s === 13) || 2 * s <= a) return null;   // 斜高要比底邊的一半長，四片才碰得到尖端
        var end = '底面 ' + a + '×' + a + '＝' + a * a + '，4 個側面 ' + a + '×' + s + '÷2×4＝' + 2 * a * s + '，一共 <b>' + S + '</b> 平方公分。', no = [2 * a * s, '這只是 4 個側面，還要加底面。', 'solface'], hf = [a * a + 4 * a * s, '側面是三角形，面積要除以 2。', 'areahf'], Q0 = '表面積是幾平方公分？';
        if (i < 2) return H.Q(i ? '正四角錐的底面周長是 ' + 4 * a + ' 公分，側面三角形的高（斜高）是 ' + s + ' 公分。' + Q0 : '正四角錐的底面是邊長 ' + a + ' 公分的正方形，側面三角形的高（斜高）是 ' + s + ' 公分。' + Q0, (i ? '底面是正方形，邊長 ' + 4 * a + '÷4＝' + a + '。' : '攤開來是 1 個正方形和 4 個一樣的三角形。') + end, num(S, cm2, [hf, no, [a * a + a * s / 2, '側面有 4 個，不是 1 個。', 'solface']]), { a: a, s: s }, { svg: pyr(a, Math.sqrt(s * s - a * a / 4), i ? { l: String(s) } : { s: String(a), l: String(s) }) });
        if (i < 4) return H.Q('正四角錐的底面邊長 ' + a + ' 公分，' + (i === 2 ? '高 ' : '尖端到底面的垂直距離是 ') + h + ' 公分。' + Q0, '側面三角形的高要另外算：底邊的一半是 ' + a / 2 + '，斜高＝√{' + a / 2 + '²＋' + h + '²}＝' + s + '。' + end, num(S, cm2, [[a * a + 2 * a * h, h + ' 是角錐的高，側面三角形要用斜高。', 'solface'], hf, no]), { a: a, h: h }, { svg: pyr(a, h, { s: String(a), h: String(h) }) });
        return H.Q('正四角錐的底面邊長 ' + a + ' 公分，每一條側稜都是 ' + e + ' 公分。' + Q0, '側面是等腰三角形，兩腰 ' + e + '，從尖端往底邊畫高，會平分底邊：斜高＝√{' + e + '²−' + a / 2 + '²}＝' + s + '。' + end, num(S, cm2, [[a * a + 2 * a * e, e + ' 是側稜，不是側面三角形的高。', 'solface'], hf, no]), { a: a, e: e }, { svg: pyrE(a, e) });
      } },
      { k: 'net', d: 2, n: 4, f: function (r, H, i) {
        if (i === 0) {
          var K = ['三角柱', '三角錐', '四角柱', '四角錐'], k = H.pick(r, K), a = H.ri(r, 4, 6), b = H.ri(r, 5, 7), c = H.ri(r, 4, 6), h = H.ri(r, 7, 10), W = { 三角柱: '兩個三角形是底面，三個長方形是側面', 三角錐: '四個面都是三角形，一個當底面，三個往上收成尖端', 四角柱: '六個面都是四邊形，上下兩個是底面', 四角錐: '一個正方形是底面，四個三角形往上收成尖端' };
          var L = '一個立體的展開圖', svg = k === '三角柱' ? netTri(a, b, c, h, { bot: true }, L) : k === '四角柱' ? netBox(a, b + 1, h, L) : netPyr(k === '三角錐' ? 3 : 4, k === '三角錐' ? 3 : 4, H.ri(r, 20, 30) / 10, L);
          return H.Q('下面這張紙沿著線摺起來，剛好圍成一個立體。它是哪一種立體？', '看每一個面的形狀：' + W[k] + '，所以是<b>' + k + '</b>。', H.mce(k, K.filter(function (x) { return x !== k; }).map(function (x) { return [x, 'solface']; }), String), { i: i }, { svg: svg });
        }
        if (i === 1) {
          var p = H.ri(r, 4, 6), q = H.ri(r, 5, 7), s = H.ri(r, 4, 6), g = H.ri(r, 7, 10), N = { a: ['三個長方形，上面和下面各一個三角形', { bot: true }], b: ['三個長方形，上面兩個三角形，下面沒有', { two: true }], c: ['三個長方形，上面一個三角形，下面沒有', {}], d: ['四個長方形，上面和下面各一個三角形', { bot: true, more: true }] };
          return H.Q('哪一個是三角柱的展開圖？', '三角柱有 3 個長方形側面，還有上、下 2 個三角形底面。兩個底面要<b>分在長方形的上邊和下邊</b>，摺起來才能一個蓋上面、一個蓋下面。', H.mce('a', [['b', 'solface'], ['c', 'solface'], ['d', 'solface']], function (x) { return netTri(p, q, s, g, N[x][1], N[x][0]); }), { i: i });
        }
        if (i === 2) { var y = H.pick(r, CUBE.y), z = H.shuffle(CUBE.n, r).slice(0, 3);
          return H.Q('哪一個可以摺成正方體？', '選一格當底面，其他的往上摺。正方體的 6 個面都要剛好蓋到一次，只有<b>這一個</b>做得到；其他的圖，摺起來都有格子疊在一起，就有面空著沒蓋到。', H.mce(y, z.map(function (x) { return [x, 'solface']; }), cells), { i: i }); }
        var u = H.ri(r, 22, 32) / 10, M = { a: ['一個正方形，外面接四個三角形'], b: ['一個正方形，外面接三個三角形'], c: ['一個三角形，外面接三個三角形'], d: ['一個正方形，外面接四個正方形'] };
        return H.Q('哪一個是正四角錐的展開圖？', '正四角錐的底面是正方形，4 條邊各往上接一個三角形，所以是 <b>1 個正方形和 4 個三角形</b>。', H.mce('a', [['b', 'solface'], ['c', 'solface'], ['d', 'solface']], function (x) { return x === 'd' ? sq4(M.d[0]) : netPyr(x === 'c' ? 3 : 4, x === 'a' ? 4 : 3, u, M[x][0]); }), { i: i });
      } },
      // ---------- d3 ----------
      { k: 'fan', d: 3, n: 3, f: function (r, H, i) {
        var l = H.pick(r, [8, 9, 10, 12, 15, 16, 18, 20, 24]), a = H.ri(r, 3, l - 2), h = 0, t; if (i === 2) { t = H.pick(r, [[8, 6, 10], [12, 16, 20], [12, 9, 15], [15, 20, 25], [16, 12, 20]]); a = t[0]; h = t[1]; l = t[2]; }
        var A = 360 * a / l; if (A !== Math.floor(A) || [4, 3, 2].some(function (k) { return l === k * a; })) return null;
        if (i === 1) { if (A > 320) return null; return H.Q('圓錐的側面攤開是一個圓心角 ' + A + ' 度的扇形，圓錐的底面半徑是 ' + a + ' 公分。母線是幾公分？', '扇形的弧長等於底面圓周，所以圓心角占 360 度的比例，就是底面半徑占母線的比例：[[' + a + '/母線]]＝[[' + A + '/360]]，母線＝' + a + '×360÷' + A + '＝<b>' + l + '</b> 公分。', num(l, '公分', [[2 * l, '底面用的是半徑，不是直徑。', 'circr'], [H.R(a * A, 360), '母線比底面半徑長，這裡乘除弄反了。', 'conefan']]), { a: a, A: A }, { svg: fan(l, A, { ang: A + '°' }) }); }
        return H.Q('圓錐的底面半徑 ' + a + ' 公分、' + (h ? '高 ' + h : '母線 ' + l) + ' 公分。側面攤開的扇形，圓心角是幾度？', (h ? '母線＝√{' + a + '²＋' + h + '²}＝' + l + '。' : '') + '扇形的半徑是母線 ' + l + '，弧長是底面圓周 ' + 2 * a + 'π，是大圓圓周 ' + 2 * l + 'π 的 [[' + a + '/' + l + ']]。圓心角＝360×[[' + a + '/' + l + ']]＝<b>' + A + '</b> 度。',
          num(A, '度', [h ? [H.R(360 * a, h), '扇形的半徑是母線，不是高。', 'conefan'] : [2 * A, '底面用的是半徑，不是直徑。', 'circr'], [A / 2, '整個圓是 360 度，不是 180 度。', 'arcpart'], [360 - A, '這是大圓剪掉的那一塊。', 'read']]), { a: a, l: h ? 0 : l, h: h }, { svg: sol('cone', a, Math.sqrt(l * l - a * a), h ? { r: String(a), h: String(h) } : { r: String(a), l: String(l) }) });
      } },
      { k: 'comb', d: 3, n: 4, f: function (r, H, i) {
        var a, b, h, g, d, S;
        if (i === 0) {   // 兩個長方體：左邊高、右邊矮，前後一樣厚
          a = H.ri(r, 9, 14); b = H.ri(r, 4, a - 4); g = H.ri(r, 3, 6); h = g + H.ri(r, 3, 6); d = H.ri(r, 5, 9); var L = a * g + b * (h - g); S = 2 * L + 2 * (a + h) * d;
          return H.Q('兩個長方體黏成一個像樓梯的立體，正面的尺寸如圖（單位：公分），前後的厚度是 ' + d + ' 公分。整個立體的表面積是幾平方公分？', '把它看成底面是 L 形的柱體。L 形面積 ' + a + '×' + g + '＋' + b + '×' + (h - g) + '＝' + L + '；L 形的周長等於大長方形的周長 (' + a + '＋' + h + ')×2＝' + 2 * (a + h) + '。表面積 ' + L + '×2＋' + 2 * (a + h) + '×' + d + '＝<b>' + S + '</b> 平方公分。',
            num(S, cm2, [[S + 2 * b * d, '黏起來的地方，上下兩面都看不到了，不能算。', 'solface'], [S - L, '前面和後面都要算。', 'solface'], [L * d, '這是體積，題目問的是表面積。', 'read']]), { a: a, b: b, g: g, h: h, d: d },
            { svg: ext([[0, 0], [a, 0], [a, g], [b, g], [b, h], [0, h]], back(d, a, r), { nohid: true, len: [['ab', String(a)], ['af', String(h)], ['ef', String(b)], ['bc', String(g)]], label: 'L 形的立體' }) });
        }
        if (i === 1) { a = 2 * H.ri(r, 3, 8); g = H.ri(r, a / 2 + 1, a + 2); h = H.ri(r, 4, 12); S = a * a + 4 * a * h + 2 * a * g; if (g === h || g === a) return null;
          var pt = { a: [0, 0], b: [a, 0], c: [a * 1.4, a * 0.3], e: [0, h], f: [a, h], g: [a * 1.4, h + a * 0.3], h: [a * 0.4, h + a * 0.3], d: [a * 0.4, a * 0.3], p: [a * 0.7, h + a * 0.15 + Math.sqrt(g * g - a * a / 4)] };
          return H.Q('底面是正方形的柱體，上面剛好接一個正四角錐。底面邊長 ' + a + ' 公分，柱體高 ' + h + ' 公分，角錐側面三角形的高（斜高）' + g + ' 公分。整個立體的表面積是幾平方公分？', '看得到的面：下面 1 個正方形 ' + a * a + '，柱體側面 ' + a + '×4×' + h + '＝' + 4 * a * h + '，角錐側面 ' + a + '×' + g + '÷2×4＝' + 2 * a * g + '。接起來的那一面藏在裡面，不算。一共 <b>' + S + '</b> 平方公分。',
            num(S, cm2, [[S + 2 * a * a, '接起來的地方藏在裡面，柱體上面和角錐底面都不算。', 'solface'], [S + 2 * a * g, '角錐的側面是三角形，要除以 2。', 'areahf'], [S - a * a, '最下面的底面也要算。', 'solface']]), { a: a, h: h, g: g },
            { svg: H.fig({ pt: pt, seg: ['abc', 'ad-', 'dc-', 'dh-', 'ae', 'bf', 'cg', 'efg', 'eh-', 'hg-', 'ep', 'fp', 'gp', 'hp-'], len: [['ab', String(a)], ['cg', '高 ' + h]], h: 240, label: '柱體上面接角錐' }) }); }
        if (i === 2) { a = H.ri(r, 5, 9); b = H.ri(r, 3, a - 2); h = H.ri(r, 4, 9); g = H.ri(r, 4, 9); S = 2 * a * a + 2 * a * h + 2 * b * g; if (h === g || h === a || g === b) return null;
          return H.Q('大圓柱上面黏一個小圓柱。大圓柱底面半徑 ' + a + ' 公分、高 ' + h + ' 公分；小圓柱底面半徑 ' + b + ' 公分、高 ' + g + ' 公分。整個立體的表面積是幾平方公分？（用 π 表示）', '從正上方看，露出來的圓環加上小圓柱的頂，剛好是一個大圓。所以上下合起來是 2 個大圓：' + 2 * a * a + 'π。側面是 ' + 2 * a + 'π×' + h + '＝' + 2 * a * h + 'π 和 ' + 2 * b + 'π×' + g + '＝' + 2 * b * g + 'π。一共 <b>' + S + 'π</b> 平方公分。',
            pi(S, cm2, [[S + 2 * b * b, '黏起來的地方，兩個小圓都看不到了，不能算。', 'solface'], [S + b * b, '小圓柱的頂已經算在大圓裡了。', 'solface'], [a * a * h + b * b * g, '這是體積，題目問的是表面積。', 'read']]), { a: a, b: b, h: h, g: g }, { svg: stack(a, h, b, g, ['高 ' + h, '高 ' + g]) }); }
        a = H.ri(r, 7, 12); b = H.ri(r, 2, a - 4); d = H.ri(r, 5, 12); S = 2 * (a * a - b * b) + 4 * (a + b) * d; if (d === a) return null; var m = (a - b) / 2;
        return H.Q('一塊木頭是柱體，底面是邊長 ' + a + ' 公分的正方形，柱高 ' + d + ' 公分。從一個底面的正中間，沿著柱高的方向挖一個邊長 ' + b + ' 公分的正方形洞，一直穿到另一個底面。挖好以後，表面積（洞裡面也算）是幾平方公分？', '兩個底面各少一個小正方形：(' + a * a + '−' + b * b + ')×2＝' + 2 * (a * a - b * b) + '。外面的側面 ' + a + '×4×' + d + '＝' + 4 * a * d + '，洞裡面多了 4 面 ' + b + '×4×' + d + '＝' + 4 * b * d + '。一共 <b>' + S + '</b> 平方公分。',
          num(S, cm2, [[S - 4 * b * d, '洞裡面的 4 面也要算。', 'solface'], [S + 2 * b * b, '兩個底面都被挖掉一個小正方形，要扣掉。', 'solface'], [(a * a - b * b) * d, '這是體積，題目問的是表面積。', 'read']]), { a: a, b: b, d: d },
          { svg: ext([[0, 0], [a, 0], [a, a], [0, a]], back(d, a, r), { nohid: true, pt: { i: [m, m], j: [m + b, m], k: [m + b, m + b], l: [m, m + b] }, seg: ['ijkli'], len: [['ab', String(a)], ['bt', '柱高 ' + d]], label: '中間挖穿的柱體' }) });
      } },
      { k: 'rev', d: 3, n: 2, f: function (r, H, i) {
        if (!i) { var a = H.ri(r, 3, 9), l = H.ri(r, a + 2, a + 10); if (l === 2 * a) return null;
          return H.Q('圓錐的側面積是 ' + a * l + 'π 平方公分，底面半徑是 ' + a + ' 公分。母線是幾公分？', P.cone + '。π×' + a + '×母線＝' + a * l + 'π，母線＝' + a * l + '÷' + a + '＝<b>' + l + '</b> 公分。', num(l, '公分', [[H.R(l, 2), '側面是扇形，不是長方形，不能直接除以底面圓周。', 'conefan'], [H.R(l, a), '底面半徑只除一次，不是除以半徑的平方。', 'arcarea']]), { a: a, S: a * l }, { svg: sol('cone', a, Math.sqrt(l * l - a * a), { r: String(a), l: '？' }) }); }
        var b = 2 * H.ri(r, 3, 9), s = H.ri(r, b / 2 + 2, b + 6), S = b * b + 2 * b * s; if (s === b) return null;
        return H.Q('正四角錐的底面邊長是 ' + b + ' 公分，表面積是 ' + S + ' 平方公分。側面三角形的高（斜高）是幾公分？', '先扣掉底面：' + S + '−' + b * b + '＝' + 2 * b * s + '，這是 4 個側面。一個側面是 ' + b * s / 2 + '，三角形面積＝' + b + '×斜高÷2，斜高＝' + b * s / 2 + '×2÷' + b + '＝<b>' + s + '</b> 公分。', num(s, '公分', [[H.R(S, 2 * b), '表面積有算底面，要先扣掉。', 'solface'], [H.R(s, 2), '側面是三角形，回推的時候要乘 2。', 'areahf'], [4 * s, '側面有 4 個，要先除以 4。', 'solface']]), { b: b, S: S }, { svg: pyr(b, Math.sqrt(s * s - b * b / 4), { s: String(b), l: '？' }) });
      } },
      { k: 'tf', d: 3, n: 1, f: function (r, H) {
        var T = { pp: '和面 ABCD 垂直的稜，彼此都平行', ll: '和稜 AE 垂直的稜，彼此都平行', no: '碰不到稜 AE 的稜，都和 AE 平行', fp: '和面 ABCD 平行的稜，彼此都平行', px: '面 ABCD 的邊，和面 EFGH 的邊都平行' };
        var W = { ll: 'AB、AD 都垂直 AE，卻相交', no: 'BC 碰不到 AE，卻是歪斜', fp: 'EF、FG 都平行面 ABCD，卻相交', px: 'AB 和 EH 是歪斜' }, o = H.shuffle(['ll', 'no', 'fp', 'px'], r).slice(0, 3);
        return H.Q('看圖裡的長方體，只看它的 12 條稜。下面哪一句對？', '和面 ABCD 垂直的稜是 AE、BF、CG、DH，方向都一樣，所以<b>彼此都平行</b>。其他三句都找得到反例：' + o.map(function (k) { return W[k]; }).join('；') + '。',
          H.mce('pp', o.map(function (k) { return [k, 'linrel']; }), function (k) { return T[k]; }), {}, { svg: cube(6, 5, 4, false, {}) });
      } },
      // ---------- 應用題 ----------
      { k: 'wBox', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[3, 4], [6, 10], [5, 8]]), h = H.pick(r, [15, 18, 20, 24]), V = t[0] * t[1] / 2 * h;
        return H.Q('一盒巧克力的盒子是三角柱，底面是直角三角形，兩股長 ' + t[0] + ' 公分和 ' + t[1] + ' 公分，盒子長 ' + h + ' 公分（柱高）。盒子的體積是幾立方公分？', P.V + '。底面積 ' + t[0] + '×' + t[1] + '÷2＝' + t[0] * t[1] / 2 + '，體積 ' + t[0] * t[1] / 2 + '×' + h + '＝<b>' + V + '</b> 立方公分。', num(V, cm3, [[2 * V, '底面是三角形，面積要除以 2。', 'areahf'], [(t[0] + t[1]) * h, '底面積是相乘再除以 2，不是相加。', 'calc']]), { p: t[0], q: t[1], h: h },
          { svg: ext([[0, 0], [t[1], 0], [0, t[0]]], back(h, t[1], r), { len: [['ab', String(t[1])], ['ac', String(t[0])], ['bt', '柱高 ' + h]], right: ['bac'], label: '三角柱的盒子' }) });
      } },
      { k: 'wTank', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        if (i) { var a = H.pick(r, [40, 50, 60]), b = H.pick(r, [30, 40, 50]), x = H.pick(r, [15, 20, 25, 35]), W = a * b * x / 1000; if (a <= b) return null;
          return H.Q('長方體水缸，裡面的底面是長 ' + a + ' 公分、寬 ' + b + ' 公分的長方形，高 45 公分。倒進 ' + W + ' 公升的水，水深是幾公分？（1 公升＝1000 立方公分）', '水的形狀也是柱體，水深＝水的體積÷底面積。' + W + ' 公升＝' + W * 1000 + ' 立方公分，' + W * 1000 + '÷(' + a + '×' + b + ')＝<b>' + x + '</b> 公分。', num(x, '公分', [[45 - x, '這是水面到缸口的距離。', 'read'], [H.R(x, 10), '1 公升是 1000 立方公分，不是 100。', 'unit']]), { a: a, b: b, W: W }, { setupOpts: [W + '×1000÷(' + a + '×' + b + ')', [W + '×1000÷(' + a + '×45)', 'setup'], [W + '×1000÷(' + a + '＋' + b + ')', 'setup']], svg: H.box(a * 2.6, b * 2.6, 45 * 2, [a + ' 公分', b + ' 公分', '45 公分'], { label: '長方體水缸' }) }); }
        var p = H.pick(r, [20, 30, 40]), h = H.pick(r, [60, 80, 90, 100]), V = 314 * p * p * h / 1e5;
        return H.Q('圓柱形的儲水桶，裡面的底面半徑 ' + p + ' 公分，高 ' + h + ' 公分。裝滿水是幾公升？（圓周率用 3.14 算，1 公升＝1000 立方公分）', P.V + '。3.14×' + p + '×' + p + '×' + h + '＝' + V * 1000 + ' 立方公分，除以 1000，是 <b>' + V + '</b> 公升。', opt(num(V, '公升', [[4 * V, p + ' 公分已經是半徑，不用乘 2。', 'circr'], [628 * p * h / 1e5, '底面積是 3.14×半徑×半徑，不是圓周長。', 'arcarea']]), { nice: 'dec' }), { p: p, h: h },
          { setupOpts: ['3.14×' + p + '×' + p + '×' + h + '÷1000', ['3.14×' + p + '×2×' + h + '÷1000', 'arcarea'], ['3.14×' + 2 * p + '×' + 2 * p + '×' + h + '÷1000', 'circr']], svg: sol('cyl', p, h, { r: String(p), h: String(h) }) });
      } },
      { k: 'wCan', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [3, 4, 5]), h = H.pick(r, [9, 10, 11, 12, 13]), n = H.pick(r, [4, 5, 6]);
        if (!i) return H.Q('工廠要在圓柱形罐頭的側面貼一圈標籤紙，剛好繞一圈、不重疊，從最上面貼到最下面。罐頭底面直徑 ' + 2 * a + ' 公分，高 ' + h + ' 公分。貼 ' + n + ' 個罐頭，要用幾平方公分的標籤紙？（用 π 表示）', '側面攤開是長方形，寬是圓周長 ' + 2 * a + 'π。一張是 ' + 2 * a + 'π×' + h + '＝' + 2 * a * h + 'π，' + n + ' 張是 <b>' + 2 * a * h * n + 'π</b> 平方公分。',
          pi(2 * a * h * n, cm2, [[4 * a * h * n, '圓周長是 π×直徑，' + 2 * a + ' 公分已經是直徑，不用再乘 2。', 'circr'], [2 * a * h, '這是一個罐頭的，一共有 ' + n + ' 個。', 'read'], [(2 * a * h + 2 * a * a) * n, '標籤只貼側面，上下兩個圓不用貼。', 'read']]), { a: a, h: h, n: n, side: 1 }, { svg: sol('cyl', a, h, { h: String(h) }) });
        var S = 2 * a * a + 2 * a * h;
        return H.Q('做一個有蓋子的圓柱形茶葉罐，底面半徑 ' + a + ' 公分，高 ' + h + ' 公分。如果接縫不算，至少要用幾平方公分的鐵片？（用 π 表示）', '有蓋子，所以上下兩個圓都要：π×' + a + '×' + a + '×2＝' + 2 * a * a + 'π。側面 ' + 2 * a + 'π×' + h + '＝' + 2 * a * h + 'π。一共 <b>' + S + 'π</b> 平方公分。', pi(S, cm2, [[S - a * a, '有蓋子，上下兩個圓都要算。', 'solface'], [a * a * h, '這是體積，鐵片要算表面積。', 'read'], [2 * a * a + a * h, '側面的寬是整個圓周長 2×π×半徑。', 'solface']]), { a: a, h: h, n: 1 }, { svg: sol('cyl', a, h, { r: String(a), h: String(h) }) });
      } },
      { k: 'wTent', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[12, 16, 20], [9, 12, 15], [15, 20, 25], [12, 9, 15]]), L = H.pick(r, [3, 4, 5]), w = t[0] / 5, h = t[1] / 10, s = t[2] / 10, f = function (x) { return +x.toFixed(2); }, A = f(w * h), B = f(2 * s * L), S = f(A + B);
        return H.Q('露營的帳篷是躺著的三角柱，前後是等腰三角形：底 ' + w + ' 公尺、高 ' + h + ' 公尺、兩腰各 ' + s + ' 公尺。帳篷長 ' + L + ' 公尺。地板另外鋪墊子，不用布。做帳篷要幾平方公尺的布？', '要布的有前後 2 個三角形和 2 片斜的長方形，地板不算。三角形 ' + w + '×' + h + '÷2×2＝' + A + '，斜的兩片 ' + s + '×' + L + '×2＝' + B + '，一共 <b>' + S + '</b> 平方公尺。',
          opt(num(S, '平方公尺', [[f(S + w * L), '地板鋪墊子，不用布。', 'read'], [f(B + 2 * A), '三角形的面積要除以 2。', 'areahf'], [f(A + 2 * h * L), '斜的那一片要用腰長，不是用高。', 'solface']]), { nice: 'dec' }), { w: w, h: h, L: L }, { svg: ext([[0, 0], [w, 0], [w / 2, h]], back(L, w, r), { pt: { m: [w / 2, 0] }, seg: ['cm-'], len: [['ab', String(w)], ['ac', String(s)], ['bt', '長 ' + L]], label: '三角柱形的帳篷' }) });
      } },
      { k: 'wHat', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[20, 15, 25], [20, 21, 29], [24, 18, 30], [28, 21, 35]]);
        return H.Q('斗笠的形狀是圓錐，沒有底。底部的圓直徑 ' + 2 * t[0] + ' 公分，尖端到底部的高是 ' + t[1] + ' 公分。在外面貼滿一層布，要幾平方公分的布？（用 π 表示）', '要貼的只有側面。半徑是 ' + t[0] + '，母線＝√{' + t[0] + '²＋' + t[1] + '²}＝' + t[2] + '。側面積＝π×' + t[0] + '×' + t[2] + '＝<b>' + t[0] * t[2] + 'π</b> 平方公分。', pi(t[0] * t[2], cm2, [[t[0] * t[1], '要用斜的母線，不是直直的高。', 'conefan'], [2 * t[0] * t[2], '側面積用的是底面半徑，不是直徑。', 'circr'], [t[0] * t[2] + t[0] * t[0], '斗笠沒有底，不用加底面。', 'read']]), { a: t[0], h: t[1] }, { svg: sol('cone', t[0], t[1], { r: String(t[0]), h: String(t[1]) }) });
      } },
      { k: 'wRoof', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[8, 3, 5], [4, 1.5, 2.5], [4.8, 1.8, 3], [6, 2.25, 3.75], [4, 2.1, 2.9]]), c = H.pick(r, [5, 6, 7, 9]), f = function (x) { return +x.toFixed(2); }, S = f(2 * t[0] * t[2]), up = function (x) { return Math.ceil(f(x) / c); }, n = up(S); if (f(S / c) % 1 === 0 || f(S / c) % 1 >= .5 || n < 3 || [c, t[0], t[1]].indexOf(n) >= 0) return null;   // 答案不能等於題目裡的數字（照抄就對）；四捨五入也不能剛好對；c 不用 4（會跟 4 片約掉，只算一片也對）
        return H.Q('涼亭的屋頂是正四角錐，底部是邊長 ' + t[0] + ' 公尺的正方形，屋頂高 ' + t[1] + ' 公尺。要把 4 片斜的屋頂外面都刷上漆，一桶漆可以刷 ' + c + ' 平方公尺，至少要買幾桶？', '斜高＝√{' + t[0] / 2 + '²＋' + t[1] + '²}＝' + t[2] + '，4 片屋頂 ' + t[0] + '×' + t[2] + '÷2×4＝' + S + ' 平方公尺。' + (n - 1) + ' 桶只能刷 ' + (n - 1) * c + '，不夠，所以要買 <b>' + n + '</b> 桶。',
          num(n, '桶', [[n - 1, (n - 1) + ' 桶刷不完，要多買一桶。', 'ineqw'], [up(2 * t[0] * t[1]), '屋頂的斜面要用斜高，不是用屋頂的高。', 'solface'], [up(S + t[0] * t[0]), '只刷 4 片斜的屋頂，底部不用刷。', 'read']]), { a: t[0], h: t[1], c: c }, { svg: pyr(t[0], t[1], { s: String(t[0]), h: String(t[1]) }) });
      } }
    ],
    lit: [{ id: 'g9b5-L1',
      ctx: { cap: '做生日帽', text: '姊姊要用厚紙板幫大家做圓錐形的生日帽。帽子底部的圓，半徑是 8 公分；從帽尖到底部邊緣的斜線（母線）是 20 公分。她先剪一個扇形，再捲起來黏好。黏的地方很窄，先不算。', svg: sol('cone', 8, 18.3, { r: '8', l: '20' }), src: '數字是假設的' },
      qs: [
        { q: '這個扇形的弧長是幾公分？（用 π 表示）', d: 1, t: 'ex', a: ['16π'], suf: '公分', err: [['40π', '這是半徑 20 的整個圓，扇形的弧只要剛好繞帽子底部一圈。', 'arcpart'], ['64π', '這是底部圓的面積，不是圓周長。', 'arcarea'], ['8π', '圓周長是 2×π×半徑。', 'circr']], why: '捲起來以後，扇形的弧剛好繞帽子底部一圈，所以弧長等於底部的圓周長：2×π×8＝<b>16π</b> 公分。', v: { a: 8 } },
        { q: '扇形的圓心角要畫幾度？', d: 2, t: 'num', a: H.R(144), suf: '度', err: [[288, '底部用的是半徑，不是直徑。', 'circr'], [72, '整個圓是 360 度，不是 180 度。', 'arcpart'], [216, '這是大圓剪掉的那一塊。', 'read']], why: '扇形是半徑 20 的大圓剪下來的。帽子底部的圓周是大圓圓周的 [[8/20]]，圓心角也是 360 度的 [[8/20]]：<b>144</b> 度。', v: { a: 8, l: 20 } },
        { q: '厚紙板是半徑 20 公分的圓形，剪的時候，扇形的尖角都要對準紙板的圓心。每頂帽子要用完整的一片扇形，不能用小片拼起來。做 7 頂帽子，最少要用幾張紙板？', d: 3, t: 'num', a: H.R(4), suf: '張', err: [[3, '一張剪 2 個以後剩下的不夠再剪一個，不能把剩下的拼起來。', 'unreal'], [7, '一張圓形紙板可以剪不只一個扇形。', 'read']], why: '一個扇形是 360×[[8/20]]＝144 度，一張紙板 360÷144＝2.5，最多剪 2 個。7 頂帽子：7÷2＝3.5，3 張只有 6 個，所以最少要 <b>4</b> 張。', v: { a: 8, l: 20, n: 7 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
