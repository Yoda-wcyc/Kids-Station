/* 五上 單元七 線對稱圖形（2026-11-24，待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a7.js（另一種算法：把頂點座標對摺找對稱點）。
   圖：八邊形以甲線（虛線）為對稱軸，M、N＝甲線和上下（或左右）兩條邊的交點（中點）；箏形以一條對角線為對稱軸。數字隨機，圖不照比例。
   八邊形頂點 0～7 照圖繞一圈（0＝左上），頂點 i 的對稱點＝7－i；邊 j＝頂點 j 到 j+1，邊 3、邊 7 被甲線平分，其他邊 j 的對稱邊＝(14－j)%8。字母可以整圈轉（s），圖可以橫放（h）。
   fixed＝第 13 回紙本上錯的兩題原題（id g5a7-pp1、g5a7-pp2）＋評量 7-2 的同型改寫題（g5a7-pp3，2026-11-30），不進練習題庫；math/paper.js MG_ROWS 補進錯題庫。
   2026-11-30 加七邊形「軸上的點對摺不動」17 題（axp、axh、axe、axr；頂點 0 和 M 在甲線上）。
   2026-12-28 補四種題型（isym、nax／dax、hpt／hset、perp／perp2）；12-10 加紙本作業常錯三種專練各 8 題（sper 數邊算周長、scor 找對稱角／對稱邊、saxq 這是不是對稱軸）＋各一題同型題 fixed pp4～pp6（paper.js MG_ROWS 補進錯題庫）。 */
(function (MG) {
  'use strict';
  var H = MG.H, INK = H.INK, RED = '#d6336c', BLUE = '#1864ab', PUR = '#5f3dc4';
  var PV = [[-40, -90], [-100, -40], [-100, 35], [-50, 90], [50, 90], [100, 35], [100, -40], [40, -90]];
  var ABC = 'ABCDEFGH';
  function Lof(s) { return function (i) { return ABC.charAt((((i + s) % 8) + 8) % 8); }; }   // 第 i 個頂點的字母
  function en(L, j) { var a = L(j), b = L(j + 1); return a < b ? a + b : b + a; }   // 邊 j 的名字（字母照 ABC 順序）
  function mir(j) { return (14 - j) % 8; }   // 邊 j 的對稱邊
  // 錯答提示：去掉跟正解一樣、不是整數、重複的
  function E(ans, list) { var seen = {}; return list.filter(function (e) { var x = e[0]; if (typeof x !== 'number' || Math.floor(x) !== x || x <= 0 || x === ans || seen[x]) return false; seen[x] = 1; return true; }); }
  function tx(p, s, o) { o = o || {}; return '<text x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" font-size="' + (o.fs || 16) + '" text-anchor="middle" dominant-baseline="central" font-weight="700" fill="' + (o.c || INK) + '"' + (o.halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke"' : '') + '>' + s + '</text>'; }
  function line(a, b, st) { return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" ' + st + '/>'; }
  var out = function (p, k) { var n = Math.sqrt(p[0] * p[0] + p[1] * p[1]) || 1; return [p[0] * (1 + k / n), p[1] * (1 + k / n)]; };
  var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };

  // 整條邊 a–b 的括線（d＝往外的方向）：數字要避開甲線、只能放在半邊旁，沒有括線會被看成半條的長
  function span(a, b, d, c) {
    var k = 3 / Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)), pt = function (p, q, h) { return (p[0] + (q[0] - p[0]) * k + d[0] * h).toFixed(1) + ' ' + (p[1] + (q[1] - p[1]) * k + d[1] * h).toFixed(1); };
    return '<path class="span" d="M' + pt(a, b, 4) + ' L' + pt(a, b, 10) + ' L' + pt(b, a, 10) + ' L' + pt(b, a, 4) + '" fill="none" stroke="' + c + '" stroke-width="2"/>';
  }

  // 八邊形：o＝{s:字母轉幾格, h:橫放, hl:要畫粗的邊, e:[[點, 點, 字]]（點 8＝M、9＝N）, g:{頂點: 字}}
  function oct(o) {
    o = o || {};
    var L = Lof(o.s || 0), P = PV.map(function (p) { return o.h ? [p[1], p[0]] : p; });
    P.push(mid(P[7], P[0]), mid(P[3], P[4]));
    var C = function (p) { return [150 + p[0], 140 + p[1]]; };
    var b = '<polygon points="' + P.slice(0, 8).map(function (p) { var q = C(p); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="#eaf5ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (o.hl != null) b += line(C(P[o.hl]), C(P[(o.hl + 1) % 8]), 'stroke="#f08c00" stroke-width="7" stroke-linecap="round"');
    var M = P[8], N = P[9], dl = Math.sqrt(Math.pow(N[0] - M[0], 2) + Math.pow(N[1] - M[1], 2)), u = [(N[0] - M[0]) / dl, (N[1] - M[1]) / dl], pp = [-u[1], u[0]];
    b += line(C([M[0] - u[0] * 24, M[1] - u[1] * 24]), C([N[0] + u[0] * 24, N[1] + u[1] * 24]), 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"');
    b += tx(C([N[0] + u[0] * 37, N[1] + u[1] * 37]), '甲', { c: RED });
    [[M, 'M'], [N, 'N']].forEach(function (x, k) { var q = C(x[0]); b += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.5" fill="' + RED + '"/>' + tx(C([x[0][0] + u[0] * (k ? -15 : 15) + pp[0] * 13, x[0][1] + u[1] * (k ? -15 : 15) + pp[1] * 13]), x[1], { fs: 14, c: RED }); });
    for (var i = 0; i < 8; i++) b += tx(C(out(P[i], 17)), L(i));
    (o.e || []).forEach(function (x) { var m = mid(P[x[0]], P[x[1]]), q = out(m, 15), c = x[2] === '?' ? RED : BLUE; if (!(q[0] * pp[0] + q[1] * pp[1])) { q = out(m, 22); b += span(C(P[x[0]]), C(P[x[1]]), [(q[0] - m[0]) / 22, (q[1] - m[1]) / 22], c); q = [q[0] - pp[0] * 18, q[1] - pp[1] * 18]; } b += tx(C(q), x[2], { c: c, halo: 1 }); });
    Object.keys(o.g || {}).forEach(function (i) { b += tx(C(out(P[+i], -27)), o.g[i], { fs: 13, c: o.g[i] === '?' ? RED : PUR }); });
    return H.svg(300, 286, b + (o.e || o.g ? tx([60, 277], '示意圖，沒有照比例', { fs: 12, c: '#868e96' }) : ''), '以甲線為對稱軸的八邊形');
  }
  // 箏形（對稱軸直放）：a＝上面的角、c＝下面的角（都在對稱軸上），照角度畫；Lt＝[上, 左, 下, 右] 的字母；g＝[上, 左, 下, 右] 要標的字
  function kite(a, c, Lt, g) {
    var w = 70, rad = Math.PI / 360, yt = -w / Math.tan(a * rad), yb = w / Math.tan(c * rad), k = Math.min(1, 200 / (yb - yt));
    var P = [[0, yt * k], [-w * k, 0], [0, yb * k], [w * k, 0]], W = Math.ceil(2 * w * k + 110), Ht = Math.ceil((yb - yt) * k + 90);
    var C = function (p) { return [W / 2 + p[0], 45 - yt * k + p[1]]; };
    var b = '<polygon points="' + P.map(function (p) { var q = C(p); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="#fff4e6" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    b += line(C([0, P[0][1] - 22]), C([0, P[2][1] + 22]), 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"');
    var LO = [[0, -17], [-17, 0], [0, 17], [17, 0]], GI = [[0, 24], [26, 0], [0, -22], [-26, 0]];
    P.forEach(function (p, i) { b += tx(C([p[0] + LO[i][0] + (i % 2 ? 0 : 14), p[1] + LO[i][1]]), Lt[i]); if (g && g[i]) b += tx(C([p[0] + GI[i][0], p[1] + GI[i][1]]), g[i], { fs: 13, c: g[i] === '?' ? RED : PUR, halo: 1 }); });
    return H.svg(W, Ht, b, '箏形');
  }

  /* 七邊形（2026-11-30「軸上的點對摺不動」專練；紙本連兩週錯：一端在軸上的邊，對稱邊要留住軸上那一點）：
     頂點 0 在甲線上（對稱點是自己），甲線再通過邊 3（頂點 3、4）的中點 M；頂點 i 的對稱點＝(7－i)%7，邊 j（頂點 j 到 j+1）的對稱邊＝6－j（邊 3 自己被切成兩半）。
     圖 o＝{s:字母轉幾格, h:橫放, hl:要畫粗的邊, e:[[點, 點, 字]]（點 7＝M）}。 */
  var PH = [[0, -100], [72, -48], [96, 22], [46, 92], [-46, 92], [-96, 22], [-72, -48]], ABC7 = 'ABCDEFG';
  function Lof7(s) { return function (i) { return ABC7.charAt((((i + s) % 7) + 7) % 7); }; }
  function en7(L, j) { var a = L(j), b = L(j + 1); return a < b ? a + b : b + a; }
  function hep(o) {
    o = o || {};
    var P = PH.map(function (p) { return o.h ? [p[1], p[0]] : p; }); P.push(mid(P[3], P[4]));
    var L = Lof7(o.s || 0), C = function (p) { return [150 + p[0], 140 + p[1]]; };
    var b = '<polygon points="' + P.slice(0, 7).map(function (p) { var q = C(p); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="#f3f0ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (o.hl != null) b += line(C(P[o.hl]), C(P[(o.hl + 1) % 7]), 'stroke="#f08c00" stroke-width="7" stroke-linecap="round"');
    var T = P[0], M = P[7], dl = Math.sqrt(Math.pow(M[0] - T[0], 2) + Math.pow(M[1] - T[1], 2)), u = [(M[0] - T[0]) / dl, (M[1] - T[1]) / dl], pp = [-u[1], u[0]];
    b += line(C([T[0] - u[0] * 26, T[1] - u[1] * 26]), C([M[0] + u[0] * 26, M[1] + u[1] * 26]), 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"');
    b += tx(C([M[0] + u[0] * 39, M[1] + u[1] * 39]), '甲', { c: RED });
    [T, M].forEach(function (p) { var q = C(p); b += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="4" fill="' + RED + '"/>'; });
    b += tx(C([M[0] - u[0] * 15 + pp[0] * 13, M[1] - u[1] * 15 + pp[1] * 13]), 'M', { fs: 14, c: RED });
    for (var i = 0; i < 7; i++) { var q = out(P[i], 17); if (!i) q = [q[0] + pp[0] * 15, q[1] + pp[1] * 15]; b += tx(C(q), L(i)); }   // 軸上的點：字母往旁邊挪，不壓在虛線上
    (o.e || []).forEach(function (x) { var m = mid(P[x[0]], P[x[1]]), q = out(m, 15), c = x[2] === '?' ? RED : BLUE; if (!(q[0] * pp[0] + q[1] * pp[1])) { q = out(m, 22); b += span(C(P[x[0]]), C(P[x[1]]), [(q[0] - m[0]) / 22, (q[1] - m[1]) / 22], c); q = [q[0] - pp[0] * 18, q[1] - pp[1] * 18]; } b += tx(C(q), x[2], { c: c, halo: 1 }); });
    return H.svg(300, 284, b + (o.e || o.g ? tx([60, 274], '示意圖，沒有照比例', { fs: 12, c: '#868e96' }) : ''), '以甲線為對稱軸的七邊形');
  }
  // 一端在軸上的邊（j 0 或 6，軸上那點＝頂點 0）／被甲線切開的一半（m 3 或 4，軸上那點＝M），問對稱邊：o＝{s, h, j | m}
  function edgeQ(o) {
    var L = Lof7(o.s), head = '下圖以甲線為對稱軸，';
    if (o.m) {
      var vi = o.m, ask = L(vi) + 'M', ans = L(7 - vi) + 'M', bot = en7(L, 3);
      return H.Q(head + '甲線通過 ' + bot + ' 的中點 M。' + ask + ' 的對稱邊是哪一條？',
        'M 在甲線上，沿著甲線對摺時<b>M 不會動</b>；點 ' + L(vi) + ' 疊到點 ' + L(7 - vi) + '。<br>所以 ' + ask + ' 疊到 ' + ans + '：<b>' + ask + ' 和 ' + ans + ' 是對稱邊，一樣長</b>，各是 ' + bot + ' 的一半。',
        H.mc(ans, [ask, bot, en7(L, vi === 3 ? 4 : 2)]), { h: o.h, s: o.s, a: L(vi), b: 'M' }, { svg: hep({ h: o.h, s: o.s }) });
    }
    var j = o.j, k = j === 0 ? 1 : 6, en = en7(L, j), an = en7(L, 6 - j), trap = en7(L, j === 0 ? 5 : 1);
    return H.Q(head + '邊 ' + en + ' 的對稱邊是哪一條？',
      '點 ' + L(0) + ' 在甲線上，沿著甲線對摺時<b>它不會動</b>（對稱點就是自己）；點 ' + L(k) + ' 疊到點 ' + L(7 - k) + '。<br>所以邊 ' + en + ' 疊到邊 ' + an + '：<b>' + en + ' 和 ' + an + ' 是對稱邊，一樣長</b>。' + L(0) + ' 沒有搬家，所以不是 ' + trap + '。',
      H.mc(an, [trap, en7(L, j === 0 ? 1 : 5), en7(L, j === 0 ? 4 : 2), en7(L, 3)]), { h: o.h, s: o.s, a: L(j), b: L(j + 1) }, { svg: hep({ h: o.h, s: o.s, hl: j }) });
  }

  // ---- 題目（gens 和 fixed 共用） ----
  // 甲線通過邊的中點：o＝{h, s, top:上面那條（否則下面）, end:問哪一半, n:已知整條（求一半）| m:已知一半（求整條）}
  function midQ(o) {
    var L = Lof(o.s), j = o.top ? 7 : 3, P = o.top ? 'M' : 'N', vi = o.top ? (o.end ? 7 : 0) : (o.end ? 4 : 3), oi = 7 - vi;
    var e = en(L, j), hn = L(vi) + P, on = L(oi) + P, head = '下圖以甲線為對稱軸，甲線通過 ' + e + ' 的中點 ' + P + '。';
    if (o.n) return H.Q(head + e + '＝' + o.n + ' 公分，' + hn + ' 是幾公分？',
      '沿著甲線對摺，' + hn + ' 會疊到 ' + on + '，所以 <b>' + hn + ' 和 ' + on + ' 一樣長</b>，各是 ' + e + ' 的一半。<br>' + hn + '＝' + o.n + '÷2＝' + o.n / 2 + '（公分）',
      H.num(o.n / 2, { suf: '公分', err: E(o.n / 2, [[o.n, '這是整條 ' + e + ' 的長，' + P + ' 是中點，要除以 2。'], [o.n * 2, '要的是一半，不是兩倍喔。']]) }),
      { whole: o.n }, { svg: oct({ h: o.h, s: o.s, e: [[j, (j + 1) % 8, String(o.n)]] }) });
    return H.Q(head + hn + '＝' + o.m + ' 公分，' + e + ' 是幾公分？',
      '沿著甲線對摺，' + hn + ' 會疊到 ' + on + '，所以 <b>' + hn + ' 和 ' + on + ' 一樣長</b>。<br>' + e + '＝' + hn + '＋' + on + '＝' + o.m + '×2＝' + o.m * 2 + '（公分）',
      H.num(o.m * 2, { suf: '公分', err: E(o.m * 2, [[o.m, '這只是 ' + hn + '，' + e + ' 還要加上一樣長的 ' + on + '。']]) }),
      { half: o.m }, { svg: oct({ h: o.h, s: o.s, e: [[vi, o.top ? 8 : 9, String(o.m)]] }) });
  }
  // 已知周長和幾條邊，求一條邊：o＝{h, s, P:周長, giv:[[邊, 長, 寫法?]]（上下那兩條＋其他對稱邊各給一邊）, ask:要問的邊}
  function periQ(o) {
    var L = Lof(o.s), nm = function (g) { return g[2] || en(L, g[0]); }, self = function (j) { return j === 3 || j === 7; };
    var side = o.giv.filter(function (g) { return !self(g[0]); }), terms = [], K1 = 0;
    o.giv.forEach(function (g) { K1 += g[1]; terms.push(g[1]); if (!self(g[0])) terms.push(g[1]); });
    var K = terms.reduce(function (s, x) { return s + x; }, 0), D = o.P - K, an = en(L, o.ask), mn = en(L, mir(o.ask));
    return H.Q('下圖以甲線為對稱軸，周長是 ' + o.P + ' 公分，' + o.giv.map(function (g) { return nm(g) + '＝' + g[1] + ' 公分'; }).join('、') + '，' + an + ' 是幾公分？',
      '先找一樣長的邊（對稱邊）：<b>' + side.map(function (g) { return nm(g) + '＝' + en(L, mir(g[0])) + '＝' + g[1]; }).join('、') + '</b>；<b>' + an + '＝' + mn + '</b>，兩條都還不知道。<br>' +
      '周長＝八條邊加起來，先把知道的加起來：' + terms.join('＋') + '＝' + K + '（公分）<br>' +
      '剩下 ' + an + '＋' + mn + '＝' + o.P + '－' + K + '＝' + D + '（公分）<br>兩條一樣長：' + an + '＝' + D + '÷2＝' + D / 2 + '（公分）',
      H.num(D / 2, { suf: '公分', err: E(D / 2, [[D, an + '＋' + mn + ' 才是 ' + D + '，兩條一樣長，要再除以 2。'], [o.P - K1, '別忘了對稱邊也一樣長：' + side.map(function (g) { return en(L, mir(g[0])); }).join('、') + ' 沒寫出來，也要算進周長。'], [(o.P - K1) / 2, '別忘了對稱邊也一樣長：' + side.map(function (g) { return en(L, mir(g[0])); }).join('、') + ' 沒寫出來，也要算進周長。']]) }),
      { h: !!o.h, s: o.s, P: o.P, giv: o.giv.map(function (g) { return [nm(g), g[1]]; }), ask: an },
      { svg: oct({ h: o.h, s: o.s, e: o.giv.map(function (g) { return [g[0], (g[0] + 1) % 8, String(g[1])]; }).concat([[o.ask, (o.ask + 1) % 8, '?']]) }) });
  }
  /* ---- 2026-12-10 紙本作業常錯三種專練（sper 數邊算周長、scor 找對稱角／對稱邊、saxq 這是不是對稱軸）；題目原創 ----
     SH＝線對稱多邊形（甲線＝直的 x＝0；p 照圖繞一圈，m[i]＝頂點 i 的對稱點，手寫；驗算檔另外用座標對摺算） */
  var SH = [
    { n: '五邊形', p: [[0, -100], [85, -25], [85, 85], [-85, 85], [-85, -25]], m: [0, 4, 3, 2, 1] },
    { n: '六邊形', p: [[0, -105], [75, -40], [75, 50], [0, 100], [-75, 50], [-75, -40]], m: [0, 5, 4, 3, 2, 1] },
    { n: '六邊形', p: [[-50, -90], [50, -90], [100, 0], [50, 90], [-50, 90], [-100, 0]], m: [1, 0, 5, 4, 3, 2] },
    { n: '七邊形', p: PH, m: [0, 6, 5, 4, 3, 2, 1] },
    { n: '七邊形', p: [[0, -105], [85, -25], [32, -25], [32, 95], [-32, 95], [-32, -25], [-85, -25]], m: [0, 6, 5, 4, 3, 2, 1] },
    { n: '八邊形', p: PV, m: [7, 6, 5, 4, 3, 2, 1, 0] }
  ];
  var uv = function (x, y) { var l = Math.sqrt(x * x + y * y) || 1; return [x / l, y / l]; };
  // 一張圖：o＝{sh, s:字母轉幾格, h:橫放, e:[[頂點, 頂點, 字]], g:{頂點: 字}}；標字往圖形外面（照兩條邊的外法線），角的字往裡面
  function shp(o) {
    var S = SH[o.sh], n = S.p.length, ABCn = ABC.slice(0, n), L = function (i) { return ABCn.charAt((((i + (o.s || 0)) % n) + n) % n); };
    var P = S.p.map(function (p) { return o.h ? [p[1], p[0]] : p; }), C = function (p) { return [150 + p[0], 150 + p[1]]; };
    var ar = 0; P.forEach(function (p, i) { var q = P[(i + 1) % n]; ar += p[0] * q[1] - q[0] * p[1]; });
    var nrm = function (i) { var a = P[i], b = P[(i + 1) % n], u = uv(b[0] - a[0], b[1] - a[1]); return ar > 0 ? [u[1], -u[0]] : [-u[1], u[0]]; };   // 邊 i 的外法線
    var bis = function (i) { var a = nrm((i + n - 1) % n), b = nrm(i); return uv(a[0] + b[0], a[1] + b[1]); };
    var b = '<polygon points="' + P.map(function (p) { var q = C(p); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="#e6fcf5" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    var ys = S.p.map(function (p) { return p[1]; }), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), ax = function (y) { return C(o.h ? [y, 0] : [0, y]); };
    b += line(ax(y0 - 22), ax(y1 + 22), 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"') + tx(ax(y1 + 40), '甲', { c: RED });
    // 軸上的頂點：字母往旁邊挪，不壓在虛線上
    P.forEach(function (p, i) { var d = bis(i), on = !S.p[i][0]; b += tx(C([p[0] + d[0] * (on ? 10 : 16) + (on && !o.h ? 15 : 0), p[1] + d[1] * (on ? 10 : 16) + (on && o.h ? 15 : 0)]), L(i)); });
    var dent = function (i) { var a = nrm((i + n - 1) % n), e = nrm(i); return (a[0] * e[1] - a[1] * e[0]) * ar < 0; };   // 凹進去的頂點：字母在外面，旁邊那條邊的數字要離遠一點
    (o.e || []).forEach(function (x) { var d = nrm(x[0]), A = P[x[0]], B = P[x[1]], w = dent(x[0]) ? 0.7 : dent(x[1]) ? 0.3 : 0.5, m = [A[0] + (B[0] - A[0]) * w, A[1] + (B[1] - A[1]) * w]; var c = x[2] === '?' ? RED : BLUE, k = 15; if (S.p[x[0]][0] * S.p[x[1]][0] < 0) { b += span(C(A), C(B), d, c); m[o.h ? 1 : 0] += 18; k = 22; } /* 甲線穿過的邊：數字往旁邊挪，不壓虛線、不黏著「甲」 */ b += tx(C([m[0] + d[0] * k, m[1] + d[1] * k]), x[2], { c: c, halo: 1 }); });
    Object.keys(o.g || {}).forEach(function (i) { var d = bis(+i), p = P[+i]; b += tx(C([p[0] - d[0] * 24, p[1] - d[1] * 24]), o.g[i], { fs: 13, c: PUR, halo: 1 }); });
    return H.svg(300, 300, b + (o.e || o.g ? tx([60, 290], '示意圖，沒有照比例', { fs: 12, c: '#868e96' }) : ''), '以甲線為對稱軸的' + S.n);
  }
  // 圖 o 的頂點字母、邊名（字母照 ABC 順序）、甲線右邊（或橫放時下面）的邊、被甲線穿過的邊
  function shpInfo(o) {
    var S = SH[o.sh], n = S.p.length, L = function (i) { return ABC.charAt((((i + o.s) % n) + n) % n); };
    var nm = function (i, j) { var a = L(i), c = L(j); return a < c ? a + c : c + a; }, ed = [], cr = [];
    S.p.forEach(function (a, i) { var c = S.p[(i + 1) % n]; if (a[0] * c[0] < 0) cr.push(i); else if (a[0] + c[0] > 0) ed.push(i); });
    return { S: S, n: n, L: L, nm: nm, en: function (i) { return nm(i, (i + 1) % n); }, me: function (i) { return nm(S.m[i], S.m[(i + 1) % n]); }, ed: ed, cr: cr };
  }
  // sper 數邊算周長：標出甲線一邊的每條邊＋被甲線穿過的邊（整條），求周長
  function perQ(o) {
    var I = shpInfo(o), giv = I.ed.map(function (i, k) { return [i, o.len[k]]; }).concat(I.cr.map(function (i, k) { return [i, o.cl[k]]; }));
    var sR = o.len.reduce(function (s, x) { return s + x; }, 0), sC = o.cl.reduce(function (s, x) { return s + x; }, 0), P = 2 * sR + sC, nR = I.ed.length, nC = I.cr.length;
    var mine = I.ed.map(I.en).join('、'), mirr = I.ed.map(I.me).join('、'), crs = I.cr.map(I.en).join('、'), tip = '先數有幾條邊，對稱的邊一樣長';
    return H.Q('下圖的' + I.S.n + '以甲線為對稱軸，' + giv.map(function (g) { return I.en(g[0]) + '＝' + g[1] + ' 公分'; }).join('、') + '。這個' + I.S.n + '的周長是幾公分？',
      '先數有幾條邊：這個' + I.S.n + '一共有 ' + I.n + ' 條邊。甲線這一邊的 ' + nR + ' 條（' + mine + '）和另一邊的 ' + nR + ' 條（' + mirr + '）是對稱邊，<b>一樣長</b>' +
        (nC ? '；被甲線穿過的 ' + crs + (nC > 1 ? ' 各' : ' ') + '只有 1 條，對摺時跟自己疊在一起，不用乘 2' : '') + '。<br>周長＝(' + o.len.join('＋') + ')×2' + (nC ? '＋' + o.cl.join('＋') : '') + (nC ? '＝' + sR * 2 + '＋' + sC : '') + '＝' + P + '（公分）',
      H.num(P, { suf: '公分', err: E(P, [[sR + sC, tip + '：另一邊的 ' + mirr + ' 沒標出來，也一樣長，要算進周長。'], [2 * (sR + sC), tip + '：' + crs + ' 被甲線穿過，' + (nC > 1 ? '各' : '') + '只有 1 條，不用乘 2。'], [2 * sR, tip + '：別忘了被甲線穿過的 ' + crs + '。']]) }),
      { sh: o.sh, h: !!o.h, s: o.s, giv: giv.map(function (g) { return [I.en(g[0]), g[1]]; }) },
      { svg: shp({ sh: o.sh, h: o.h, s: o.s, e: giv.map(function (g) { return [g[0], (g[0] + 1) % I.n, String(g[1])]; }) }) });
  }
  // scor 找對稱角／對稱邊：o＝{sh, s, h, p:頂點（問角）| j:邊}；錯答＝同一邊的角／邊（對摺不會疊在一起）
  function corQ(o) {
    var I = shpInfo(o), S = I.S, n = I.n, onAx = function (i) { return S.m[i] === i; }, head = '下圖以甲線為對稱軸，沿著甲線對摺，';
    if (o.p != null) {
      var p = o.p, an = I.L(S.m[p]), nb = [(p + n - 1) % n, (p + 1) % n].filter(function (i) { return !onAx(i) && i !== S.m[p]; });   // 同一邊的鄰居（對稱點剛好是鄰居時不算）
      var wr = nb.map(I.L).concat([I.L(p)], nb.map(function (i) { return I.L(S.m[i]); })).filter(function (x, k, a) { return x !== an && a.indexOf(x) === k; });
      return H.Q(head + '∠' + I.L(p) + ' 會和哪一個角疊在一起？',
        '點 ' + I.L(p) + ' 會疊到點 ' + an + '，所以 ∠' + I.L(p) + ' 和 ∠' + an + ' 疊在一起：<b>對稱角一樣大</b>。' + (nb.length ? '∠' + nb.map(I.L).join('、∠') + ' 和 ∠' + I.L(p) + ' 在甲線的同一邊，對摺時不會疊在一起。' : ''),
        H.mc('∠' + an, wr.map(function (x) { return '∠' + x; })), { sh: o.sh, h: !!o.h, s: o.s, p: I.L(p) }, { svg: shp({ sh: o.sh, h: o.h, s: o.s, g: (function () { var g = {}; g[p] = '?'; return g; })() }) });
    }
    var j = o.j, ans = I.me(j), side = [(j + n - 1) % n, (j + 1) % n].filter(function (i) { return I.cr.indexOf(i) < 0 && I.en(i) !== ans; });
    var wr2 = side.map(I.en).concat(side.map(I.me), I.cr.map(I.en)).filter(function (x, k, a) { return x !== ans && x !== I.en(j) && a.indexOf(x) === k; });
    return H.Q(head + '邊 ' + I.en(j) + ' 會和哪一條邊疊在一起？',
      '點 ' + I.L(j) + ' 疊到點 ' + I.L(S.m[j]) + '、點 ' + I.L(j + 1) + ' 疊到點 ' + I.L(S.m[(j + 1) % n]) + '，所以邊 ' + I.en(j) + ' 疊到邊 ' + ans + '：<b>對稱邊一樣長</b>。' +
        (side.length ? side.map(I.en).join('、') + ' 和 ' + I.en(j) + ' 在甲線的同一邊，對摺時不會疊在一起。' : ''),
      H.mc(ans, wr2), { sh: o.sh, h: !!o.h, s: o.s, a: I.L(j), b: I.L(j + 1) }, { svg: shp({ sh: o.sh, h: o.h, s: o.s, e: [[j, (j + 1) % n, '?']] }) });
  }
  /* saxq 這是不是對稱軸：圖形（線段）＋幾條虛線（甲、乙、丙），哪些是對稱軸；答案寫法「只有甲」「只有甲和丙」「兩條都是」「三條都不是」
     t：0 中（上下凸出不一樣）、1 中（一樣）、2 箏形、3 菱形、4 長方形、5 等腰梯形、6 平行四邊形、7 正方形。單位：1 公分＝20 格 */
  var AXN = '甲乙丙';
  function axSay(ls, ok) {
    var y = ls.filter(function (x, k) { return ok[k]; }), all = ls.length === 2 ? '兩條' : '三條';
    var j2 = function (a) { return a.length === 1 ? a[0] : a.slice(0, -1).join('、') + '和' + a[a.length - 1]; };
    return !y.length ? all + '都不是' : y.length === ls.length ? all + '都是' : '只有' + j2(y);
  }
  function axisQ(r, t, fix) {
    var R = function (a, b) { return fix ? fix.shift() : H.ri(r, a, b); }, segs, lns, nm, ex = '', why, lab = [];
    var poly = function (ps) { return ps.map(function (p, i) { var q = ps[(i + 1) % ps.length]; return [p[0], p[1], q[0], q[1]]; }); };
    if (t < 2) {
      var bw = 20 * R(3, 4), bh = 20 * R(2, 2), up = R(1, 3), dn = t ? up : R(1, 3); if (!t && up === dn) return null;
      segs = poly([[-bw, -bh], [bw, -bh], [bw, bh], [-bw, bh]]).concat([[0, -bh - 20 * up, 0, bh + 20 * dn]]);
      nm = '一個「中」字'; ex = '（中間那一直往上凸出 ' + up + ' 公分、往下凸出 ' + dn + ' 公分）';
      lab = [[0, -bh - 10 * up, up + ' 公分'], [0, bh + 10 * dn, dn + ' 公分']];
      lns = [[0, -1, 0, 1, 1, '直的虛線把方框和中間那一直都對半分，左右兩邊一樣大，對摺會完全疊在一起'],
        [-1, 0, 1, 0, !!t, t ? '上下凸出一樣長（都是 ' + up + ' 公分），對摺會完全疊在一起' : '往上凸出 ' + up + ' 公分、往下凸出 ' + dn + ' 公分，不一樣長，對摺疊不起來']];
    } else if (t < 4) {
      var c = 5 * R(9, 13), p = 5 * R(9, 21), q = t === 3 ? p : 5 * R(9, 21); if (t === 2 && Math.abs(p - q) < 15 || t === 3 && Math.abs(p - c) < 15) return null;
      segs = poly([[0, -p], [c, 0], [0, q], [-c, 0]]); nm = t === 2 ? '一個箏形' : '一個菱形';
      lns = [[0, -1, 0, 1, 1, '直的對角線兩邊一樣大，對摺會完全疊在一起'],
        [-1, 0, 1, 0, t === 3, t === 3 ? '菱形四條邊一樣長，橫的對角線也把它分成一樣大的兩半，對摺會完全疊在一起' : '箏形上下兩半不一樣大（上面尖的長度和下面不一樣），對摺疊不起來']];
      if (t === 3) lns.push([c, -p, -c, p, 0, '這條線穿過兩條邊的中點，可是對摺後兩邊的角對不上，疊不起來']);
    } else if (t === 4 || t === 7) {
      var w = 10 * (t === 7 ? R(6, 8) : R(7, 10)), h = t === 7 ? w : 10 * R(4, 6);
      segs = poly([[-w, -h], [w, -h], [w, h], [-w, h]]); nm = t === 7 ? '一個正方形' : '一個長方形';
      lns = [[0, -1, 0, 1, 1, '左右兩半一樣大，對摺會完全疊在一起'], [-1, 0, 1, 0, 1, '上下兩半一樣大，對摺會完全疊在一起'],
        [-w, -h, w, h, t === 7, t === 7 ? '正方形四條邊一樣長，沿著對角線對摺也會完全疊在一起' : '沿著對角線對摺，長邊會疊到短邊上，疊不起來（對角線把它分成一樣大的兩半，可是不是對稱軸）']];
    } else if (t === 5) {
      var tw = 10 * R(3, 5), bw2 = 10 * R(8, 10), hh = 10 * R(5, 6);
      segs = poly([[-tw, -hh], [tw, -hh], [bw2, hh], [-bw2, hh]]); nm = '一個等腰梯形';
      lns = [[0, -1, 0, 1, 1, '左右兩半一樣大，對摺會完全疊在一起'], [-1, 0, 1, 0, 0, '上底和下底不一樣長，對摺疊不起來'], [-tw, -hh, bw2, hh, 0, '對角線兩邊的形狀不一樣，對摺疊不起來']];
    } else {
      var w2 = 5 * R(11, 15), sk = 5 * R(5, 7), h2 = 5 * R(8, 11);
      segs = poly([[-w2 + sk, -h2], [w2 + sk, -h2], [w2 - sk, h2], [-w2 - sk, h2]]); nm = '一個平行四邊形（不是長方形）';
      lns = [[0, -1, 0, 1, 0, '斜的邊對摺後會朝另一個方向斜，疊不起來'], [-1, 0, 1, 0, 0, '上面那條邊往右偏、下面那條往左偏，對摺疊不起來'], [-w2 + sk, -h2, w2 - sk, h2, 0, '對角線把它分成一樣大的兩半，可是對摺疊不起來（要「轉半圈」才會重合，不是對摺）']];
    }
    if (!fix) lns = H.shuffle(lns, r);
    var ls = lns.map(function (x, k) { return AXN.charAt(k); }), ok = lns.map(function (x) { return !!x[4]; }), ans = axSay(ls, ok);
    var subs = [], m; for (m = 0; m < 1 << ls.length; m++) subs.push(axSay(ls, ls.map(function (x, k) { return !!(m >> k & 1); })));
    // 圖：圖形實線、每條候選線用不同顏色虛線＋字（直線用兩點表示，畫的時候延長到圖外）
    var Cc = function (x, y) { return [150 + x, 150 + y]; }, COL = ['#d6336c', '#1864ab', '#2b8a3e'], b = '';
    // 「中」中間那一直畫粗，蓋在上面的甲虛線兩旁還看得到它（甲線是對稱軸，不能挪開）
    segs.forEach(function (s) { b += line(Cc(s[0], s[1]), Cc(s[2], s[3]), 'stroke="' + INK + '" stroke-width="' + (t < 2 && !s[0] && !s[2] ? 8 : 3) + '" stroke-linecap="round"'); });
    lns.forEach(function (x, k) { var u = uv(x[2] - x[0], x[3] - x[1]), o0 = [(x[0] + x[2]) / 2, (x[1] + x[3]) / 2], Lh = 122, e = function (d) { return Cc(o0[0] + u[0] * d, o0[1] + u[1] * d); };
      b += line(e(-Lh), e(Lh), 'stroke="' + COL[k] + '" stroke-width="2.5" stroke-dasharray="8 6"') + tx(e(Lh + 13), ls[k], { c: COL[k], fs: 15, halo: 1 }); });
    lab.forEach(function (x) { b += tx(Cc(x[0] + 30, x[1]), x[2], { fs: 13, c: PUR, halo: 1 }); });
    why = '沿著對稱軸對摺，兩邊會<b>完全疊在一起</b>（一樣大、一樣長）。<br>' + lns.map(function (x, k) { return ls[k] + (x[4] ? ' 是' : ' <b>不是</b>') + '：' + x[5] + '。'; }).join('<br>') + '<br>所以答案是「' + ans + '」。';
    return H.Q('下圖是' + nm + ex + '，虛線 ' + ls.join('、') + ' 哪些是它的對稱軸？', why, H.mc(ans, fix ? subs : H.shuffle(subs, r)),
      { segs: segs, lines: lns.map(function (x) { return x.slice(0, 4); }), ls: ls }, { svg: H.svg(300, 300, b, nm + '和幾條虛線') });
  }
  /* ---- 2026-12-28 補四種題型（題目原創）：isym 是不是線對稱圖形、nax 有幾條對稱軸／dax 畫對稱軸、hpt／hset 方格紙畫另一半、perp／perp2 對稱點連線和對稱軸 ----
     PL＝圖形；a＝對稱軸（手寫，驗算檔另外用座標對摺算）：外框上第 b 個點，雙數 2i＝頂點 i、單數 2i+1＝邊 i 的中點 */
  var reg = function (n) { var p = []; for (var i = 0; i < n; i++) p.push([90 * Math.sin(2 * Math.PI * i / n), -90 * Math.cos(2 * Math.PI * i / n)]); return p; };
  var PL = [
    { n: '等腰三角形', p: [[0, -90], [55, 80], [-55, 80]], a: [[0, 3]], w: '從上面的尖角往底邊正中間對摺' },
    { n: '正三角形', p: reg(3), a: [[0, 3], [2, 5], [4, 1]], w: '三個角都可以往對面那條邊的正中間對摺' },
    { n: '正方形', p: [[-72, -72], [72, -72], [72, 72], [-72, 72]], a: [[1, 5], [3, 7], [0, 4], [2, 6]], w: '左右對摺、上下對摺、沿兩條對角線對摺都可以' },
    { n: '長方形', p: [[-90, -52], [90, -52], [90, 52], [-90, 52]], a: [[1, 5], [3, 7]], w: '左右對摺、上下對摺可以；沿對角線對摺疊不起來' },
    { n: '菱形', p: [[0, -90], [58, 0], [0, 90], [-58, 0]], a: [[0, 4], [2, 6]], w: '沿兩條對角線對摺都可以' },
    { n: '等腰梯形', p: [[-45, -60], [45, -60], [90, 60], [-90, 60]], a: [[1, 5]], w: '從上底正中間往下底正中間對摺' },
    { n: '箏形', p: [[0, -90], [60, -35], [0, 90], [-60, -35]], a: [[0, 4]], w: '從上面的角往下面的角對摺' },
    { n: '正五邊形', p: reg(5), a: [[0, 5], [2, 7], [4, 9], [6, 1], [8, 3]], w: '五個角都可以往對面那條邊的正中間對摺' },
    { n: '正六邊形', p: reg(6), a: [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]], w: '連對面的角有 3 條、連對面邊的正中間有 3 條' },
    { n: '箭頭', p: [[0, -90], [70, -10], [28, -10], [28, 90], [-28, 90], [-28, -10], [-70, -10]], a: [[0, 7]], w: '從箭頭的尖端往底邊正中間對摺' },
    { n: '十字形', p: [[-28, -84], [28, -84], [28, -28], [84, -28], [84, 28], [28, 28], [28, 84], [-28, 84], [-28, 28], [-84, 28], [-84, -28], [-28, -28]], a: [[1, 13], [7, 19], [4, 16], [10, 22]], w: '左右、上下、兩個斜的方向對摺都可以' },
    { n: '平行四邊形', p: [[-40, -50], [95, -50], [40, 50], [-95, 50]], a: [], w: '斜邊對摺後會往另一個方向斜；要轉半圈才會重合，不是對摺' },
    { n: '三邊不等長的三角形', p: [[-50, -70], [95, 65], [-80, 65]], a: [], w: '三條邊都不一樣長，怎麼摺都疊不起來' },
    { n: '直角梯形', p: [[-70, -55], [20, -55], [85, 55], [-70, 55]], a: [], w: '一邊是直的、一邊是斜的，對摺疊不起來' },
    { n: 'L 形', p: [[-55, -90], [-10, -90], [-10, 45], [60, 45], [60, 90], [-55, 90]], a: [], w: '直的那一段和橫的那一段不一樣長，對摺疊不起來' },
    { n: 'Z 形', p: [[-80, -80], [35, -80], [35, 45], [80, 45], [80, 80], [-35, 80], [-35, -45], [-80, -45]], a: [], w: '要轉半圈才會重合，不是對摺' }
  ];
  function turn(p, t) { var c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180); return p.map(function (q) { return [q[0] * c - q[1] * s, q[0] * s + q[1] * c]; }); }
  function pgn(p, fill) { return '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  var NO = '①②③④⑤⑥';
  // 是不是線對稱圖形：四個圖形全部選出來；at＝[圖形, 轉幾度]
  function isymQ(r) {
    var yes = H.ri(r, 2, 3), Y = [], N = []; PL.forEach(function (s, i) { (s.a.length ? Y : N).push(i); });
    var at = H.shuffle(H.shuffle(Y, r).slice(0, yes).concat(H.shuffle(N, r).slice(0, 4 - yes)), r).map(function (i) { return [i, H.pick(r, [0, 0, 90, 25])]; });
    var b = at.map(function (x, k) { var c = [80 + 150 * (k % 2), 85 + 160 * (k > 1 ? 1 : 0)]; return pgn(turn(PL[x[0]].p, x[1]).map(function (q) { return [c[0] + q[0] * 0.62, c[1] + q[1] * 0.62]; }), '#fff4e6') + tx([c[0] - 62, c[1] - 66], NO[k]); }).join('');
    var show = function (x) { return NO[x] + ' ' + PL[at[x][0]].n; };
    return H.Q('下面四個圖形，哪些是線對稱圖形？（全部選出來）',
      '找得到一條直線，沿著它對摺，兩邊<b>完全疊在一起</b>，就是線對稱圖形。圖形轉了方向也一樣。<br>' + at.map(function (x, k) { return show(k) + (PL[x[0]].a.length ? ' <b>是</b>：' : ' <b>不是</b>：') + PL[x[0]].w + '。'; }).join('<br>'),
      H.set([0, 1, 2, 3], function (x) { return PL[at[x][0]].a.length > 0; }, show), { ps: at.map(function (x) { return turn(PL[x[0]].p, x[1]); }) }, { svg: H.svg(310, 325, b, '四個圖形') });
  }
  function naxQ(i, t) {
    var S = PL[i], p = turn(S.p, t);
    return H.Q('下圖是' + (i > 11 ? '一個' : '') + S.n + '，它有幾條對稱軸？', '一條一條試著對摺，兩邊完全疊在一起才算。' + S.n + '：' + S.w + '。<br>所以有 <b>' + S.a.length + ' 條</b>對稱軸。',
      H.num(S.a.length, { suf: '條' }), { p: p }, { svg: H.svg(220, 220, pgn(p.map(function (q) { return [110 + q[0], 110 + q[1]]; }), '#e6fcf5'), S.n) });
  }
  // 畫對稱軸：外框上標 5 個點（頂點或邊的中點），哪兩個點連起來是對稱軸
  function daxQ(r, i) {
    var S = PL[i], n = S.p.length, p = turn(S.p, H.pick(r, [0, 90])), at = function (b) { var a = p[b >> 1]; return b % 2 ? mid(a, p[((b >> 1) + 1) % n]) : a; };
    var ax = H.pick(r, S.a), rest = H.shuffle(p.concat(p).map(function (x, b) { return b; }).filter(function (b) { return ax.indexOf(b) < 0; }), r).slice(0, 3);
    if (ax.concat(rest).some(function (x, k, a) { return a.slice(k + 1).some(function (y) { var c = at(x), d = at(y); return Math.abs(c[0] - d[0]) + Math.abs(c[1] - d[1]) < 40; }); })) return null;   // 兩點太近，字會疊在一起
    var bs = ax.concat(rest).sort(function (x, y) { return x - y; }), nm = function (b) { return ABC[bs.indexOf(b)]; }, pr = function (x, y) { return [nm(x), nm(y)].sort().join('和'); };
    var good = S.a.map(function (x) { return x.join(); }), wr = [];
    bs.forEach(function (x, k) { bs.slice(k + 1).forEach(function (y) { if (good.indexOf(x + ',' + y) < 0 && good.indexOf(y + ',' + x) < 0) wr.push(pr(x, y)); }); });
    var C = function (q) { return [130 + q[0], 130 + q[1]]; }, pts = {}, b = pgn(p.map(C), '#eaf5ff');
    bs.forEach(function (x) { var q = at(x); pts[nm(x)] = q; b += '<circle cx="' + C(q)[0].toFixed(1) + '" cy="' + C(q)[1].toFixed(1) + '" r="4.5" fill="' + RED + '"/>' + tx(C(out(q, 18)), nm(x), { halo: 1 }); });
    var ans = pr(ax[0], ax[1]);
    return H.Q('要在這個' + S.n + '上畫一條對稱軸，用直尺連哪兩個點？（在邊上的點都是那條邊的中點）',
      '連 ' + ans.replace('和', '、') + ' 兩點，沿著這條線對摺，兩邊會<b>完全疊在一起</b>。其他的連法，對摺後兩邊疊不起來。',
      H.mc(ans, H.shuffle(wr, r)), { p: p, pts: pts }, { svg: H.svg(260, 260, b, S.n + '和五個點') });
  }
  /* 方格紙：甲線在正中間（直放或橫放 h），畫好的那一半在 sd（-1 左／上、1 右／下）；half＝那一半不在甲線上的頂點 [離甲線幾格, 第幾排]，top、bot＝甲線上的兩個端點；cand＝標號的點 */
  var GS = 24;
  function cell(o, d, y) { var s = [150 + d * GS, 30 + y * GS]; return o.h ? [s[1], s[0]] : s; }
  function gridFig(o, half, top, bot, names, cand) {
    var b = '', k, G = function (d, y) { return cell(o, d, y); };
    for (k = -5; k <= 5; k++) b += line(G(k, 0), G(k, 8), 'stroke="#ced4da" stroke-width="1"');
    for (k = 0; k <= 8; k++) b += line(G(-5, k), G(5, k), 'stroke="#ced4da" stroke-width="1"');
    var pts = [[0, top]].concat(half.map(function (q) { return [q[0] * o.sd, q[1]]; }), [[0, bot]]).map(function (q) { return G(q[0], q[1]); });
    b += '<polyline points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '" fill="#d0ebff" fill-opacity=".6" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    b += line(G(0, -0.6), G(0, 8.6), 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"') + tx(G(0, 9.2), '甲', { c: RED });
    names.forEach(function (n, j) { if (n) { var q = G(half[j][0] * o.sd, half[j][1]); b += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="' + BLUE + '"/>' + tx([q[0] + (o.h ? 11 : o.sd * 12), q[1] + (o.h ? o.sd * 12 : -11)], n, { c: BLUE, halo: 1 }); } });
    cand.forEach(function (c, j) { var q = G(-c[0] * o.sd, c[1]); b += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="#fff" stroke="' + PUR + '" stroke-width="2"/>' + tx(q, String(j + 1), { c: PUR, fs: 14 }); });   // 號碼直接蓋在格子點上，不會看錯是哪一點
    return H.svg(o.h ? 270 : 300, o.h ? 300 : 270, b, '方格紙上，甲線是對稱軸，已經畫好一半的圖形');
  }
  var sideN = function (o, s) { return o.h ? (s < 0 ? '上面' : '下面') : (s < 0 ? '左邊' : '右邊'); };
  function halfQ(r, m, many) {   // m＝幾個頂點不在甲線上；many：把另一半的頂點全部選出來（否則只問一個點）
    var o = { h: r() < 0.5, sd: r() < 0.5 ? -1 : 1 }, ys = H.shuffle([1, 2, 3, 4, 5, 6, 7], r).slice(0, m).sort(), half = ys.map(function (y) { return [H.ri(r, 2, 4), y]; });
    if (half.every(function (q) { return q[0] === half[0][0]; })) return null;
    var top = Math.max(0, ys[0] - H.ri(r, 0, 1)), bot = Math.min(8, ys[m - 1] + H.ri(r, 0, 1)), nm = half.map(function (q, i) { return ABC[i]; });
    var ln = [[0, top]].concat(half, [[0, bot]]); if (ln.some(function (q, i) { var a = ln[i - 1], c = ln[i + 1]; return a && c && (q[0] - a[0]) * (c[1] - q[1]) === (c[0] - q[0]) * (q[1] - a[1]); })) return null;   // 三點排成一直線＝不是頂點
    var pick = H.ri(r, 0, m - 1), use = many ? half : [half[pick]], key = function (q) { return q.join(); }, all = half.map(key), cand = use.slice();
    // 錯的點：離甲線多一格或少一格、同樣格數但排數不對
    H.shuffle(use.reduce(function (a, q) { return a.concat([[q[0] - 1, q[1]], [q[0] + 1, q[1]], [q[0], q[1] - 1], [q[0], q[1] + 1]]); }, []), r).forEach(function (q) {
      if (cand.length < (many ? m + 3 : 4) && q[0] > 0 && q[0] < 6 && q[1] >= 0 && q[1] <= 8 && all.indexOf(key(q)) < 0 && cand.map(key).indexOf(key(q)) < 0) cand.push(q); });
    if (cand.length < (many ? m + 3 : 4)) return null;
    cand = H.shuffle(cand, r);
    var here = sideN(o, o.sd), there = sideN(o, -o.sd), no = function (q) { return NO[cand.map(key).indexOf(key(q))]; };
    var say = function (q) { return '點 ' + nm[half.indexOf(q)] + ' 在甲線' + here + ' ' + q[0] + ' 格，對稱點在甲線' + there + ' <b>' + q[0] + ' 格</b>、同一' + (o.h ? '直行' : '橫排') + '：' + no(q); };
    var v = { h: o.h, sd: o.sd, half: half, cand: cand, ask: many ? null : pick }, ex = { svg: gridFig(o, half, top, bot, many ? nm : nm.map(function (n, i) { return i === pick ? n : ''; }), cand) }, idx = cand.map(function (q, i) { return i; }), sh = function (i) { return NO[i]; };
    if (many) return H.Q('方格紙上，甲線是對稱軸，' + here + '畫好了一半。要畫出' + there + '的另一半，' + nm.join('、') + ' 的對稱點是哪 ' + m + ' 個點？（全部選出來）', '一個頂點一個頂點數格子：<br>' + use.map(say).join('<br>') + '<br>點好以後，照順序連起來，就是另一半。',
      H.set(idx, function (i) { return all.indexOf(key(cand[i])) >= 0; }, sh), v, ex);
    var a = cand.map(key).indexOf(key(use[0]));
    return H.Q('方格紙上，甲線是對稱軸，' + here + '畫好了一半。要畫出另一半，點 ' + nm[pick] + ' 的對稱點是哪一個點？', say(use[0]) + '。', H.mc(NO[a], idx.filter(function (i) { return i !== a; }).map(sh)), v, ex);
  }
  // 對稱點連線：甲線垂直平分每一條；ds＝每一對離甲線幾公分，字母照順序（左邊、右邊）；lb＝[第幾對, 'L' 半條左／'W' 整條, 字]
  function linkFig(h, ds, nm, lb) {
    var mx = Math.max.apply(null, ds), C = function (x, y) { return h ? [40 + y, 150 + x] : [150 + x, 40 + y]; }, H0 = 70 * ds.length + 20, b = line(C(0, -22), C(0, H0 - 14), 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"') + tx(C(0, H0), '甲', { c: RED });
    ds.forEach(function (d, k) {
      var x = 50 + 55 * d / mx, y = 35 + 65 * k;
      b += line(C(-x, y), C(x, y), 'stroke="' + INK + '" stroke-width="2.5"');
      [[-x, nm[k][0]], [x, nm[k][1]]].forEach(function (e) { var q = C(e[0], y); b += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="4" fill="' + BLUE + '"/>' + tx(C(e[0] + (e[0] < 0 ? -16 : 16), y), e[1]); });
      if (nm[k][2]) { var c0 = C(0, y); b += '<circle cx="' + c0[0] + '" cy="' + c0[1] + '" r="4" fill="' + RED + '"/>' + tx(C(12, y + 14), nm[k][2], { c: RED, fs: 14, halo: 1 }); }
      (lb || []).forEach(function (z) { if (z[0] !== k) return; if (z[1] === 'W') b += span(C(-x, y), C(x, y), h ? [-1, 0] : [0, -1], BLUE); b += tx(C(-x / 2, y - (z[1] === 'W' ? (h ? 28 : 21) : 13)), z[2], { c: BLUE, halo: 1 }); });
    });
    var W = 300, Ht = H0 + 60; return H.svg(h ? Ht : W, h ? W : Ht, b, '對稱點的連線和對稱軸甲線');
  }
  var TIE = '對摺時 ';
  function perpQ(r, i) {
    var h = r() < 0.5, t = H.pick(r, [['A', 'F', 'P'], ['B', 'G', 'Q'], ['C', 'H', 'R'], ['D', 'E', 'S']]), a = t[0], c = t[1], p = t[2], d = H.ri(r, 3, 12), hd = '下圖以甲線為對稱軸，' + a + ' 和 ' + c + ' 是對稱點，' + a + c + ' 和甲線相交在 ' + p + ' 點。';
    var fact = TIE + a + ' 疊到 ' + c + '、' + p + ' 不動，所以 <b>' + a + p + '＝' + c + p + '</b>：對稱點到對稱軸一樣遠。';
    if (i % 3 === 0) return H.Q(hd + a + c + '＝' + 2 * d + ' 公分，' + a + p + ' 是幾公分？', fact + '<br>' + a + p + '＝' + 2 * d + '÷2＝' + d + '（公分）', H.num(d, { suf: '公分', err: E(d, [[2 * d, '這是整條 ' + a + c + '，' + p + ' 在正中間，要除以 2。']]) }), { whole: 2 * d }, { svg: linkFig(h, [d], [t], [[0, 'W', String(2 * d)]]) });
    if (i % 3 === 1) return H.Q(hd + a + p + '＝' + d + ' 公分，' + a + c + ' 是幾公分？', fact + '<br>' + a + c + '＝' + d + '×2＝' + 2 * d + '（公分）', H.num(2 * d, { suf: '公分', err: E(2 * d, [[d, '這只是 ' + a + ' 到甲線，還要加上一樣長的 ' + c + p + '。']]) }), { half: d }, { svg: linkFig(h, [d], [t], [[0, 'L', String(d)]]) });
    return H.Q(hd + a + c + ' 和甲線的交角是幾度？', '沿著甲線對摺，' + p + ' 點旁邊的兩個角會疊在一起，所以一樣大；兩個角合起來是 180°，每個是 180÷2＝<b>90°</b>。<br>所以對稱點的連線和對稱軸<b>互相垂直</b>。', H.mc(90, [180, 45, 60, 100], deg), { x: 5 * d, y: 0 }, { svg: linkFig(h, [d], [t]) });
  }
  // 兩對對稱點：i 雙數＝求兩條連線合起來多長；單數＝哪一句一定對
  function perp2Q(r, i) {
    var h = r() < 0.5, u = H.ri(r, 2, 9), w = H.ri(r, 2, 9); if (u === w) return null;
    var hd = '下圖以甲線為對稱軸，A 和 F、B 和 G 都是對稱點。';
    if (i % 2 === 0) return H.Q(hd + 'A 到甲線 ' + u + ' 公分，B 到甲線 ' + w + ' 公分。AF 和 BG 合起來是幾公分？',
      '對稱點到對稱軸<b>一樣遠</b>：F 到甲線也是 ' + u + ' 公分，G 到甲線也是 ' + w + ' 公分。<br>AF＝' + u + '×2＝' + 2 * u + '，BG＝' + w + '×2＝' + 2 * w + '，合起來 ' + 2 * u + '＋' + 2 * w + '＝' + 2 * (u + w) + '（公分）',
      H.num(2 * (u + w), { suf: '公分', err: E(2 * (u + w), [[u + w, '只算到甲線的一邊，另一邊也一樣遠，要再乘 2。']]) }), { u: u, w: w }, { svg: linkFig(h, [u, w], [['A', 'F'], ['B', 'G']], [[0, 'L', String(u)], [1, 'L', String(w)]]) });
    var st = ['AF 和 BG 互相平行', 'AF 和甲線互相平行', 'AF 和 BG 一樣長', 'AF 和 BG 互相垂直', 'BG 和甲線互相平行'];
    return H.Q(hd + 'A 到甲線 ' + u + ' 公分，B 到甲線 ' + w + ' 公分。下面哪一句是對的？', '對稱點的連線都和對稱軸<b>垂直</b>。AF、BG 都和甲線垂直，所以 AF 和 BG 互相平行。<br>AF＝' + 2 * u + ' 公分、BG＝' + 2 * w + ' 公分，不一樣長。',
      H.mc(st[0], H.shuffle(st.slice(1), r)), { u: u, w: w, st: 1 }, { svg: linkFig(h, [u, w], [['A', 'F'], ['B', 'G']], [[0, 'L', String(u)], [1, 'L', String(w)]]) });
  }
  // 箏形兩個軸上的角：a、c 是 10 的倍數、不一樣大、合起來 120～200（圖才畫得開）
  function kiteAC(r) { for (var t = 0; t < 40; t++) { var a = 10 * H.ri(r, 6, 13), c = 10 * H.ri(r, 6, 13); if (a !== c && a + c >= 120 && a + c <= 200) return [a, c]; } return null; }
  var deg = function (x) { return x + '°'; };

  MG.unit({
    id: 'g5a7', pending: '待課本核對',
    cards: [
      { t: '線對稱圖形：沿著一條直線對摺，兩邊會完全疊在一起；這條直線叫做「對稱軸」。',
        ex: '下圖的八邊形沿著甲線對摺，左右兩邊完全疊在一起，所以它是線對稱圖形，甲線是對稱軸。<br>對摺後疊在一起的點、邊、角，叫做<b>對稱點、對稱邊、對稱角</b>：A 和 H、B 和 G 是對稱點；AB 和 GH 是對稱邊。<br>對稱軸不一定只有一條：等腰三角形 1 條、長方形 2 條、正三角形 3 條、正方形 4 條；平行四邊形一條也沒有，不是線對稱圖形。',
        why: '對摺會完全疊在一起，所以疊在一起的東西一定一樣：對稱邊一樣長、對稱角一樣大。', svg: oct({ s: 0, hl: 0 }) },
      { t: '對稱邊一樣長、對稱角一樣大。',
        ex: '甲線是對稱軸：AB＝GH、BC＝FG、CD＝EF；∠B＝∠G、∠C＝∠F。<br>BC＝5 公分 → FG 也是 <b>5 公分</b>；∠B＝130° → ∠G 也是 <b>130°</b>。<br>對稱點 B、G 連起來，會和甲線<b>垂直</b>，B、G 到甲線<b>一樣遠</b>。<br>在方格紙上畫另一半：每個頂點離甲線幾格，就在另一邊同一排的<b>同樣格數</b>點一點，再照順序連起來。',
        why: '先想「對摺後疊到哪裡」：B 疊到 G、C 疊到 F，所以邊 BC 疊到邊 FG，∠B 疊到 ∠G。',
        svg: oct({ s: 0, e: [[1, 2, '5'], [5, 6, '5']], g: { 1: '130°', 6: '130°' } }) },
      { t: '對稱軸穿過一條邊時，會從那條邊的正中間（中點）切開。',
        ex: '甲線通過 AH 的中點 M：AM＝HM。<br>AH＝10 公分 → AM＝10÷2＝<b>5 公分</b>。',
        why: 'A 疊到 H，M 在對稱軸上不會動，所以 AM 疊到 HM，兩段一樣長，各是一半。', svg: oct({ s: 0, e: [[7, 0, '10']] }) },
      { t: '求周長或不知道的邊：先寫出「哪兩條邊一樣長」，再列式。',
        ex: '周長 50 公分，AH＝10、DE＝6、GF＝5、EF＝4，AB＝？<br>① 一樣長的邊：BC＝GF＝5、CD＝EF＝4、AB＝GH。<br>② 知道的加起來：10＋6＋5＋5＋4＋4＝34。<br>③ AB＋GH＝50－34＝16，AB＝16÷2＝<b>8 公分</b>。<br>只知道一半的邊：一半的周長×2＝周長。',
        why: '周長是八條邊全部加起來；對稱邊雖然沒寫出來，也一樣長，要記得算進去。',
        svg: oct({ s: 0, e: [[7, 0, '10'], [3, 4, '6'], [5, 6, '5'], [4, 5, '4'], [0, 1, '?']] }) },
      { t: '箏形有一條對稱軸；不在對稱軸上的兩個角一樣大。',
        ex: '箏形 ABCD，AC 是對稱軸，∠A＝70°、∠C＝110°：<br>∠B＝∠D＝(360－70－110)÷2＝180÷2＝<b>90°</b>。',
        why: '四邊形四個角加起來是 360°；扣掉對稱軸上的兩個角，剩下的平分給兩個一樣大的角。',
        svg: kite(70, 110, ['A', 'B', 'C', 'D'], ['70°', '?', '110°', '?']) },
      { t: '在對稱軸上的點，對摺時不會動：它的對稱點就是自己。',
        ex: '下圖 A 和 M 都在甲線上。A 的對稱點是 <b>A</b>、M 的對稱點是 <b>M</b>；B 疊到 G。<br>所以邊 AB 的對稱邊是 <b>AG</b>（A 留在原地），不是 FG。<br>DE 被甲線從中點 M 切開：DM＝EM，DE＝8 → DM＝<b>4</b>。',
        why: '對摺是沿著甲線折，甲線上的點本來就在折線上，不會跑到別的地方；只有不在線上的點才會換到另一邊。', svg: hep({ s: 0, hl: 0, e: [[3, 4, '8']] }) }
    ],
    gens: [
      // d1 ① 甲線通過邊的中點：整條求一半（也有一半求整條）
      { k: 'mid', d: 1, n: 6, f: function (r, _, i) {
        var o = { s: H.ri(r, 0, 7), h: r() < 0.5, top: i % 2 === 0, end: r() < 0.5 };
        if (i % 3 === 2) o.m = H.ri(r, 2, 9); else o.n = 2 * H.ri(r, 2, 9);
        return midQ(o); } },
      // d1 ④ 對稱邊是哪一條（也有對稱點）
      { k: 'pair', d: 1, n: 8, f: function (r, _, i) {
        var s = H.ri(r, 0, 7), h = r() < 0.5, L = Lof(s);
        if (i % 2 === 0) {
          var j = H.pick(r, [0, 1, 2, 4, 5, 6]), m = mir(j), ans = en(L, m);
          return H.Q('下圖以甲線為對稱軸，邊 ' + en(L, j) + ' 的對稱邊是哪一條？',
            '沿著甲線對摺，點 ' + L(j) + ' 疊到點 ' + L(7 - j) + '、點 ' + L(j + 1) + ' 疊到點 ' + L(6 - j) + '，所以邊 ' + en(L, j) + ' 疊到邊 ' + ans + '：<b>' + en(L, j) + ' 和 ' + ans + ' 是對稱邊，一樣長</b>。',
            H.mc(ans, H.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(function (x) { return x !== j && x !== m; }).map(function (x) { return en(L, x); }), r)), { h: h, s: s, e: j }, { svg: oct({ h: h, s: s, hl: j }) });
        }
        var p = H.ri(r, 0, 7), a = L(7 - p);
        return H.Q('下圖以甲線為對稱軸，點 ' + L(p) + ' 的對稱點是哪一個？',
          '沿著甲線對摺，點 ' + L(p) + ' 會疊到點 ' + a + '：<b>' + L(p) + ' 和 ' + a + ' 是對稱點</b>，到甲線一樣遠。',
          H.mc(a, H.shuffle(ABC.split('').filter(function (x) { return x !== a && x !== L(p); }), r)), { h: h, s: s, p: p }, { svg: oct({ h: h, s: s }) }); } },
      // d1 ⑤ 對稱角的度數
      { k: 'ang', d: 1, n: 5, f: function (r) {
        var s = H.ri(r, 0, 7), h = r() < 0.5, L = Lof(s), i = H.ri(r, 0, 7), m = 7 - i, x = 5 * H.ri(r, 20, 32), g = {}; g[i] = deg(x); g[m] = '?';
        return H.Q('下圖以甲線為對稱軸，∠' + L(i) + '＝' + x + '°，∠' + L(m) + ' 是幾度？',
          '沿著甲線對摺，點 ' + L(i) + ' 疊到點 ' + L(m) + '，∠' + L(i) + ' 和 ∠' + L(m) + ' 完全疊在一起：<b>對稱角一樣大</b>。<br>∠' + L(m) + '＝∠' + L(i) + '＝' + x + '°',
          H.num(x, { suf: '度', err: E(x, [[180 - x, '對稱角一樣大，不用拿 180 去減。']]) }), { h: h, s: s, i: i, x: x }, { svg: oct({ h: h, s: s, g: g }) }); } },
      // d2 ⑤ 對稱角（選哪一句對）
      { k: 'angmc', d: 2, n: 5, f: function (r) {
        var s = H.ri(r, 0, 7), h = r() < 0.5, L = Lof(s), i = H.ri(r, 0, 7), m = 7 - i, x = 5 * H.ri(r, 20, 32), g = {}; g[i] = deg(x);
        var say = function (v, y) { return '∠' + L(v) + '＝' + y + '°'; };
        return H.Q('下圖以甲線為對稱軸，∠' + L(i) + '＝' + x + '°。下面哪一句一定是對的？',
          '沿著甲線對摺，點 ' + L(i) + ' 疊到點 ' + L(m) + '，所以 <b>∠' + L(m) + ' 和 ∠' + L(i) + ' 一樣大</b>，也是 ' + x + '°。旁邊的角題目沒有說，不一定一樣大。',
          H.mc(say(m, x), H.shuffle([say(i + 1, x), say(i - 1, x), say(m, 180 - x), say(m + 1, x), say(m - 1, x)], r).filter(function (o) { return o !== say(i, x); })), { h: h, s: s, i: i, x: x }, { svg: oct({ h: h, s: s, g: g }) }); } },
      // d2 ③ 已知一半的邊，求周長
      { k: 'half', d: 2, n: 6, f: function (r, _, i) {
        var s = H.ri(r, 0, 7), h = r() < 0.5, L = Lof(s), vs = i % 2 === 0 ? [0, 1, 2, 3] : [7, 6, 5, 4];
        var nm = function (a, b) { return a > 7 ? L(b) + 'M' : b > 7 ? L(a) + 'N' : en(L, Math.min(a, b)); };
        var segs = [[8, vs[0]], [vs[0], vs[1]], [vs[1], vs[2]], [vs[2], vs[3]], [vs[3], 9]], lens = segs.map(function (x, k) { return k === 0 || k === 4 ? H.ri(r, 2, 7) : H.ri(r, 3, 9); });
        var names = segs.map(function (x) { return nm(x[0], x[1]); }), others = segs.map(function (x) { return nm(x[0] > 7 ? 8 : 7 - x[0], x[1] > 7 ? 9 : 7 - x[1]); });
        var S = lens.reduce(function (a, b) { return a + b; }, 0);
        return H.Q('下圖以甲線為對稱軸，' + names.map(function (n, k) { return n + '＝' + lens[k] + ' 公分'; }).join('、') + '。這個八邊形的周長是幾公分？',
          '甲線把八邊形分成完全一樣的兩半：另一半的 ' + others.join('、') + ' 和這一半的 ' + names.join('、') + ' <b>一樣長</b>。<br>一半的周長＝' + lens.join('＋') + '＝' + S + '（公分）<br>周長＝' + S + '×2＝' + S * 2 + '（公分）',
          H.num(S * 2, { suf: '公分', err: E(S * 2, [[S, '這只是一半的周長，另一半一樣長，要再乘 2。']]) }), { h: h, s: s, segs: names.map(function (n, k) { return [n, lens[k]]; }) },
          { svg: oct({ h: h, s: s, e: segs.map(function (x, k) { return [x[0], x[1], String(lens[k])]; }) }) }); } },
      // d2 ⑥ 箏形：已知對稱軸上的兩個角，求另外兩個（一樣大）的角＝(360－a－b)÷2
      { k: 'kite', d: 2, n: 6, f: function (r, _, i) {
        var ac = kiteAC(r); if (!ac) return null;
        var a = ac[0], c = ac[1], x = 180 - (a + c) / 2, Lt = i % 2 ? ['B', 'C', 'D', 'A'] : ['A', 'B', 'C', 'D'], sd = i % 3 === 2 ? 3 : 1, g = [deg(a), '', deg(c), '']; g[sd] = '?';
        return H.Q('下圖是一個箏形，直線 ' + Lt[0] + Lt[2] + ' 是它的對稱軸。∠' + Lt[0] + '＝' + a + '°、∠' + Lt[2] + '＝' + c + '°，∠' + Lt[sd] + ' 是幾度？',
          '沿著對稱軸 ' + Lt[0] + Lt[2] + ' 對摺，點 ' + Lt[1] + ' 會疊到點 ' + Lt[3] + '，所以 <b>∠' + Lt[1] + '＝∠' + Lt[3] + '</b>（兩個角一樣大）。<br>四邊形的四個角合起來是 360°：∠' + Lt[1] + '＋∠' + Lt[3] + '＝360－' + a + '－' + c + '＝' + (360 - a - c) + '（度）<br>' +
          '∠' + Lt[sd] + '＝' + (360 - a - c) + '÷2＝' + x + '（度）<br>一次列式：(360－' + a + '－' + c + ')÷2＝' + x,
          H.num(x, { suf: '度', err: E(x, [[360 - a - c, '這是 ∠' + Lt[1] + '＋∠' + Lt[3] + ' 兩個角合起來，要再除以 2。']]) }), { a: a, c: c },
          { svg: kite(a, c, Lt, g) }); } },
      // d3 ② 已知周長和幾條邊，求一條邊（列對稱邊相等再回推）
      { k: 'peri', d: 3, n: 6, f: function (r, _, i) {
        var t = 2 * H.ri(r, 2, 6), bo = 2 * H.ri(r, 2, 6), len = [H.ri(r, 2, 9), H.ri(r, 2, 9), H.ri(r, 2, 9)], u = i % 3, giv = [[7, t], [3, bo]];
        for (var k = 0; k < 3; k++) if (k !== u) giv.push([r() < 0.5 ? k : mir(k), len[k]]);
        return periQ({ h: r() < 0.5, s: H.ri(r, 0, 7), P: t + bo + 2 * (len[0] + len[1] + len[2]), giv: giv, ask: r() < 0.5 ? u : mir(u) }); } },
      // d3 ⑥ 箏形：已知對稱軸上一個角和旁邊一個角，求對稱軸上另一個角（選擇）
      { k: 'kite2', d: 3, n: 4, f: function (r, _, i) {
        var ac = kiteAC(r); if (!ac) return null;
        var a = ac[0], c = ac[1], x = 180 - (a + c) / 2, Lt = i % 2 ? ['B', 'C', 'D', 'A'] : ['A', 'B', 'C', 'D'];
        return H.Q('下圖是一個箏形，直線 ' + Lt[0] + Lt[2] + ' 是它的對稱軸。∠' + Lt[0] + '＝' + a + '°、∠' + Lt[1] + '＝' + x + '°，∠' + Lt[2] + ' 是幾度？',
          '沿著對稱軸對摺，點 ' + Lt[1] + ' 會疊到點 ' + Lt[3] + '，兩個角一樣大：<b>∠' + Lt[3] + '＝∠' + Lt[1] + '＝' + x + '°</b>。<br>四個角合起來是 360°：∠' + Lt[2] + '＝360－' + a + '－' + x + '－' + x + '＝' + c + '（度）',
          H.mc(c, [360 - a - x, x, a, 180 - x], deg), { a: a, x: x }, { svg: kite(a, c, Lt, [deg(a), deg(x), '?', '']) }); } },
      // ---- 2026-11-30「軸上的點對摺不動」專練（七邊形，題號只能往後加；新題型的答對次數不在 syncmerge MG_K → 只存本機） ----
      // d1 找對稱點：軸上的頂點、M（對稱點是自己），夾一題普通的點對照
      { k: 'axp', d: 1, n: 4, f: function (r, _, i) {
        var s = H.ri(r, 0, 6), h = r() < 0.5, L = Lof7(s), p = i % 2 === 0 ? 0 : i === 1 ? 7 : H.ri(r, 1, 6);
        var nm = function (x) { return x === 7 ? 'M' : L(x); }, a = nm(p === 7 ? 7 : (7 - p) % 7), on = p === 0 || p === 7;
        return H.Q('下圖以甲線為對稱軸，點 ' + nm(p) + ' 的對稱點是哪一個？',
          on ? '點 ' + nm(p) + ' 在甲線（對稱軸）上，沿著甲線對摺時<b>它不會動</b>，所以點 ' + nm(p) + ' 的對稱點<b>就是它自己</b>。' : '沿著甲線對摺，點 ' + nm(p) + ' 會疊到點 ' + a + '：<b>' + nm(p) + ' 和 ' + a + ' 是對稱點</b>。只有在甲線上的點（' + L(0) + ' 和 M），對稱點才是自己。',
          H.mc(a, p === 0 ? [L(1), L(6), 'M', L(3)] : p === 7 ? [L(3), L(4), L(0)] : [L(p), L((8 - p) % 7), L((6 - p) % 7), 'M']), { h: h, s: s, p: p }, { svg: hep({ h: h, s: s }) }); } },
      // d1 被甲線平分的邊：整條求一半（也有一半求整條）
      { k: 'axh', d: 1, n: 3, f: function (r, _, i) {
        var s = H.ri(r, 0, 6), h = r() < 0.5, L = Lof7(s), vi = r() < 0.5 ? 3 : 4, e = en7(L, 3), hn = L(vi) + 'M', on = L(7 - vi) + 'M', head = '下圖以甲線為對稱軸，甲線通過點 ' + L(0) + ' 和 ' + e + ' 的中點 M。';
        if (i === 2) { var m = H.ri(r, 2, 9);
          return H.Q(head + hn + '＝' + m + ' 公分，' + e + ' 是幾公分？', '沿著甲線對摺，M 不會動、' + L(vi) + ' 疊到 ' + L(7 - vi) + '，所以 <b>' + hn + ' 和 ' + on + ' 一樣長</b>。<br>' + e + '＝' + hn + '＋' + on + '＝' + m + '×2＝' + m * 2 + '（公分）',
            H.num(m * 2, { suf: '公分', err: E(m * 2, [[m, '這只是 ' + hn + '，' + e + ' 還要加上一樣長的 ' + on + '。']]) }), { half: m }, { svg: hep({ h: h, s: s, e: [[vi, 7, String(m)]] }) }); }
        var n = 2 * H.ri(r, 3, 9);
        return H.Q(head + e + '＝' + n + ' 公分，' + hn + ' 是幾公分？', '沿著甲線對摺，M 不會動、' + L(vi) + ' 疊到 ' + L(7 - vi) + '，所以 <b>' + hn + ' 和 ' + on + ' 一樣長</b>，各是 ' + e + ' 的一半。<br>' + hn + '＝' + n + '÷2＝' + n / 2 + '（公分）',
          H.num(n / 2, { suf: '公分', err: E(n / 2, [[n, '這是整條 ' + e + ' 的長，M 是中點，要除以 2。'], [n * 2, '要的是一半，不是兩倍喔。']]) }), { whole: n }, { svg: hep({ h: h, s: s, e: [[3, 4, String(n)]] }) }); } },
      // d2 一端在軸上的邊（或被切開的一半），對稱邊是哪一條：軸上的點留在原地
      { k: 'axe', d: 2, n: 5, f: function (r, _, i) {
        var o = { s: H.ri(r, 0, 6), h: r() < 0.5 }; if (i < 3) o.j = i === 1 ? 6 : 0; else o.m = i === 3 ? 3 : 4;
        return edgeQ(o); } },
      // d3 周長：對稱邊沒寫出來也要算、被平分的邊只有一條（i 0、2、4 求周長；i 1、3 已知周長求一條邊，i 1 問軸上那點旁邊的邊）
      { k: 'axr', d: 3, n: 5, f: function (r, _, i) {
        var s = H.ri(r, 0, 6), h = r() < 0.5, L = Lof7(s), len = [H.ri(r, 3, 9), H.ri(r, 2, 9), H.ri(r, 2, 9)], bo = 2 * H.ri(r, 2, 6), P = 2 * (len[0] + len[1] + len[2]) + bo, bn = en7(L, 3);
        var side = function (k) { return r() < 0.5 ? k : 6 - k; }, nm = function (g) { return g[2] || en7(L, g[0]); };
        if (i % 2 === 0) {
          var giv = [0, 1, 2].map(function (k) { return [side(k), len[k]]; }), half = i === 4, vi = r() < 0.5 ? 3 : 4, bg = half ? [vi, bo / 2, L(vi) + 'M'] : [3, bo], S3 = len[0] + len[1] + len[2];
          var mis = giv.map(function (g) { return en7(L, 6 - g[0]); }).join('、');
          return H.Q('下圖以甲線為對稱軸，' + giv.concat([bg]).map(function (g) { return nm(g) + '＝' + g[1] + ' 公分'; }).join('、') + '。這個七邊形的周長是幾公分？',
            '先找一樣長的邊（對稱邊）：<b>' + giv.map(function (g) { return en7(L, g[0]) + '＝' + en7(L, 6 - g[0]) + '＝' + g[1]; }).join('、') + '</b>（' + L(0) + ' 在甲線上，' + L(0) + ' 旁邊的兩條邊是一對）。<br>' +
            (half ? L(vi) + 'M 是 ' + bn + ' 的一半：' + bn + '＝' + bo / 2 + '×2＝' + bo + '（公分），' + bn + ' 只有一條。<br>' : bn + ' 被甲線平分，只有一條。<br>') +
            '周長＝(' + len.join('＋') + ')×2＋' + bo + '＝' + S3 * 2 + '＋' + bo + '＝' + P + '（公分）',
            H.num(P, { suf: '公分', err: E(P, [[S3 + bo, '對稱邊沒寫出來也一樣長：' + mis + ' 也要算進周長。'], [2 * (S3 + bo), bn + ' 被甲線切成兩半，整條只有一條，不用乘 2。'], [2 * S3 + bo / 2, half ? L(vi) + 'M 只是 ' + bn + ' 的一半，要乘 2 才是整條。' : '']].filter(function (x) { return x[1]; })) }),
            { h: h, s: s, giv: giv.concat([bg]).map(function (g) { return [nm(g), g[1]]; }) },
            { svg: hep({ h: h, s: s, e: giv.map(function (g) { return [g[0], (g[0] + 1) % 7, String(g[1])]; }).concat([half ? [vi, 7, String(bo / 2)] : [3, 4, String(bo)]]) }) });
        }
        var u = i === 1 ? 0 : (r() < 0.5 ? 1 : 2), ask = side(u), gv = [0, 1, 2].filter(function (k) { return k !== u; }).map(function (k) { return [side(k), len[k]]; }), an = en7(L, ask), mn = en7(L, 6 - ask);
        var K1 = bo + gv[0][1] + gv[1][1], K = bo + 2 * (gv[0][1] + gv[1][1]), D = P - K;
        return H.Q('下圖以甲線為對稱軸，周長是 ' + P + ' 公分，' + gv.map(function (g) { return en7(L, g[0]) + '＝' + g[1] + ' 公分'; }).join('、') + '、' + bn + '＝' + bo + ' 公分，' + an + ' 是幾公分？',
          '先找一樣長的邊（對稱邊）：<b>' + gv.map(function (g) { return en7(L, g[0]) + '＝' + en7(L, 6 - g[0]) + '＝' + g[1]; }).join('、') + '</b>；<b>' + an + '＝' + mn + '</b>，兩條都還不知道' + (u === 0 ? '（' + L(0) + ' 在甲線上不會動，所以 ' + an + ' 的對稱邊是 ' + mn + '）' : '') + '。' + bn + ' 被甲線平分，只有一條。<br>' +
          '知道的加起來：' + bo + '＋' + gv.map(function (g) { return g[1] + '＋' + g[1]; }).join('＋') + '＝' + K + '（公分）<br>剩下 ' + an + '＋' + mn + '＝' + P + '－' + K + '＝' + D + '（公分）<br>兩條一樣長：' + an + '＝' + D + '÷2＝' + D / 2 + '（公分）',
          H.num(D / 2, { suf: '公分', err: E(D / 2, [[D, an + '＋' + mn + ' 才是 ' + D + '，兩條一樣長，要再除以 2。'], [P - K1, '別忘了對稱邊也一樣長，沒寫出來的也要算進周長。'], [(P - K1) / 2, '別忘了對稱邊也一樣長，沒寫出來的也要算進周長。']]) }),
          { h: h, s: s, P: P, giv: gv.map(function (g) { return [en7(L, g[0]), g[1]]; }).concat([[bn, bo]]), ask: an },
          { svg: hep({ h: h, s: s, e: gv.map(function (g) { return [g[0], (g[0] + 1) % 7, String(g[1])]; }).concat([[3, 4, String(bo)], [ask, (ask + 1) % 7, '?']]) }) }); } },
      // ---- 2026-12-10 紙本作業常錯三種專練（題號只能往後加；新題型的答對次數不在 syncmerge MG_K → 只存本機，完成紀錄照舊記在 g5a7） ----
      // d2 數邊算周長：給甲線一邊的邊長（被甲線穿過的邊給整條），求整個圖形的周長
      { k: 'sper', d: 2, n: 8, f: function (r, _, i) {
        var sh = i % SH.length, I0 = shpInfo({ sh: sh, s: 0 });
        return perQ({ sh: sh, s: H.ri(r, 0, I0.n - 1), h: r() < 0.5, len: I0.ed.map(function () { return H.ri(r, 2, 12); }), cl: I0.cr.map(function () { return H.ri(r, 3, 16); }) }); } },
      // d1 找對稱角／對稱邊：對摺後疊在一起的，不是同一邊旁邊的（i 雙數問角、單數問邊）
      { k: 'scor', d: 1, n: 8, f: function (r, _, i) {
        var o = { sh: H.ri(r, 0, SH.length - 1), s: 0, h: r() < 0.5 }, S = SH[o.sh], n = S.p.length, I0 = shpInfo(o); o.s = H.ri(r, 0, n - 1);
        if (i % 2 === 0) o.p = H.pick(r, S.p.map(function (p, k) { return k; }).filter(function (k) { return S.m[k] !== k; }));
        else o.j = H.pick(r, S.p.map(function (p, k) { return k; }).filter(function (k) { return I0.cr.indexOf(k) < 0; }));
        return corQ(o); } },
      // d2 這是不是對稱軸：中（上下凸出不一樣／一樣）、箏形、菱形、長方形、等腰梯形、平行四邊形、正方形
      { k: 'saxq', d: 2, n: 8, f: function (r, _, i) { return axisQ(r, i); } },
      // ---- 2026-12-28 補四種題型（題號只能往後加；答對次數只存本機） ----
      { k: 'isym', d: 1, n: 8, f: function (r) { return isymQ(r); } },
      { k: 'nax', d: 1, n: 10, f: function (r, _, i) { return naxQ([3, 2, 1, 0, 5, 4, 7, 8, 11, 10][i], H.pick(r, [0, 0, 90])); } },
      { k: 'dax', d: 2, n: 6, f: function (r, _, i) { return daxQ(r, [5, 3, 0, 6, 9, 4][i]); } },
      { k: 'hpt', d: 1, n: 6, f: function (r, _, i) { return halfQ(r, 2 + i % 2, false); } },
      { k: 'hset', d: 2, n: 6, f: function (r, _, i) { return halfQ(r, 2 + i % 2, true); } },
      { k: 'perp', d: 1, n: 6, f: function (r, _, i) { return perpQ(r, i); } },
      { k: 'perp2', d: 2, n: 4, f: function (r, _, i) { return perp2Q(r, i); } }
    ],
    // 第 13 回紙本（線對稱圖形）八邊形 ABCDEFGH、甲線＝MN（直放，A、H 在上）：錯的兩題原題
    fixed: [
      Object.assign(midQ({ s: 0, h: false, top: true, end: 0, n: 8 }), { k: 'pp1', src: '第 13 回紙本' }),
      Object.assign(periQ({ s: 0, h: false, P: 40, giv: [[7, 8, 'AH'], [5, 4, 'GF'], [4, 4, 'EF'], [3, 8, 'DE']], ask: 0 }), { k: 'pp2', d: 3, src: '第 13 回紙本' }),
      // 評量 7-2 第 1 題 (2)（2026-11-30）：一端在軸上的邊找對稱邊（孩子把軸上的點也搬走了）；原卷圖文不收，改成原創同型題（七邊形、字母不同）
      Object.assign(edgeQ({ s: 3, h: false, j: 6 }), { k: 'pp3', d: 2, src: '評量 7-2 紙本' }),
      // 12-10 紙本作業常錯的三種（2026-12-10）：原創同型題，不抄講義原題
      Object.assign(perQ({ sh: 4, s: 0, h: false, len: [6, 5, 9], cl: [4] }), { k: 'pp4', d: 2, src: '12-10 紙本作業' }),
      Object.assign(corQ({ sh: 0, s: 0, h: false, p: 1 }), { k: 'pp5', d: 1, src: '12-10 紙本作業' }),
      Object.assign(axisQ(null, 0, [4, 2, 1, 3]), { k: 'pp6', d: 2, src: '12-10 紙本作業' })
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
