/* 五上 單元九 面積（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a9.js。
   圖：座標用公分（y 往上），長寬同一個比例畫（照比例）；只有「圖不照比例」的題目（單位換算、式子題）用固定形狀畫，題目會寫明。
   紅色虛線＝高（附直角記號），灰色虛線＝延長線或分割線，橘色粗線＝指定的底。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, fr = H.fr;
  var RED = '#d9480f', BLUE = '#1971c2';
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 數字＋單位（小數照寫）
  var cm = function (x, u) { return F(x, 'dec') + ' ' + (u || '公分'); };
  // 勾股整數組 [水平, 垂直, 斜邊]：斜邊也是整數，圖才能照比例畫（斜邊當干擾的長度）
  var TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20]];
  var small = function (mx, my) { return TRI.filter(function (t) { return t[0] <= mx && t[1] <= my; }); };
  var LET = ['a', 'b', 'c', 'm', 'n', 'x', 'y'];   // 底用的字母；高固定用 h 或 k，才不會把 b 當成高

  // ---- 畫圖小工具（像素）----
  var P1 = function (v) { return +v.toFixed(1); };
  function ln(a, b, c, dash, w) { return '<line x1="' + P1(a[0]) + '" y1="' + P1(a[1]) + '" x2="' + P1(b[0]) + '" y2="' + P1(b[1]) + '" stroke="' + c + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>'; }
  function poly(ps, fill) { return '<polygon points="' + ps.map(function (p) { return P1(p[0]) + ',' + P1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + H.INK + '" stroke-width="2" stroke-linejoin="round"/>'; }
  // 點 p 到線段 ab 的距離
  function far(p, a, b) { var x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1))); return Math.sqrt(Math.pow(p[0] - a[0] - t * x, 2) + Math.pow(p[1] - a[1] - t * y, 2)); }
  // 直角記號：A＝線段另一端、F＝垂足、T＝記號要畫在哪一側（都是像素）
  function mark(A, F0, T, c) {
    var dx = A[0] - F0[0], dy = A[1] - F0[1], L = Math.sqrt(dx * dx + dy * dy) || 1; dx /= L; dy /= L;
    var nx = -dy, ny = dx; if ((T[0] - F0[0]) * nx + (T[1] - F0[1]) * ny < 0) { nx = -nx; ny = -ny; }
    var p = function (x, y) { return P1(x) + ' ' + P1(y); };
    return '<path d="M' + p(F0[0] + 9 * nx, F0[1] + 9 * ny) + ' L' + p(F0[0] + 9 * nx + 9 * dx, F0[1] + 9 * ny + 9 * dy) + ' L' + p(F0[0] + 9 * dx, F0[1] + 9 * dy) + '" fill="none" stroke="' + c + '" stroke-width="1.5"/>';
  }
  // 畫一張圖：o.pts 圖形頂點；o.more 其他多邊形 [[頂點, 填色]]；o.ds 灰虛線；o.th 橘色粗邊；o.hs 高（紅虛線＋直角）[[頂x,頂y,垂足x,垂足y,朝向x,朝向y]]；
  // o.rt 邊本身是高、只畫直角記號（同 hs 格式）；o.sg 藍虛線段 [[x1,y1,x2,y2,直角朝向x|null,朝向y]]；o.ls 標字 [[x,y,字,dx,dy,對齊,色]]；o.cl 圈起來的編號 [[第幾條 o.sg, 想放的位置 0～1, 字]]（自動沿著自己那條線移開，不壓到別條線和別的編號）
  function fig(o) {
    var all = o.pts.slice(), segs = [].concat(o.hs || [], o.ds || [], o.sg || [], o.rt || []);
    (o.more || []).forEach(function (m) { all = all.concat(m[0]); });
    segs.forEach(function (s) { all.push([s[0], s[1]], [s[2], s[3]]); });
    var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var k = Math.min(300 / Math.max(x1 - x0, 1), 160 / Math.max(y1 - y0, 1), 24), PL = 72, PT = 30;
    var X = function (p) { return [PL + (p[0] - x0) * k, PT + (y1 - p[1]) * k]; };
    var b = poly(o.pts.map(X), o.fill || '#d6ecff');
    (o.more || []).forEach(function (m) { b += poly(m[0].map(X), m[1]); });
    (o.ds || []).forEach(function (s) { b += ln(X([s[0], s[1]]), X([s[2], s[3]]), '#9aa9b8', true); });
    (o.th || []).forEach(function (s) { b += ln(X([s[0], s[1]]), X([s[2], s[3]]), '#f08c00', false, 5); });
    (o.hs || []).forEach(function (s) { var A = X([s[0], s[1]]), F0 = X([s[2], s[3]]); b += ln(A, F0, RED, true) + mark(A, F0, X([s[4], s[5]]), RED); });
    (o.rt || []).forEach(function (s) { b += mark(X([s[0], s[1]]), X([s[2], s[3]]), X([s[4], s[5]]), H.INK); });
    (o.sg || []).forEach(function (s) { var A = X([s[0], s[1]]), F0 = X([s[2], s[3]]); b += ln(A, F0, BLUE, true) + (s[4] != null ? mark(A, F0, X([s[4], s[5]]), BLUE) : ''); });
    var put = [];
    (o.cl || []).forEach(function (l) {
      var g = o.sg[l[0]], best = -1, p;
      for (var j = 0; j <= 80; j++) {   // 離想放的位置由近到遠試；離別條線 18px、別的編號 26px 就好，都不夠就取最寬的
        var t = l[1] + (j % 2 ? 1 : -1) * Math.ceil(j / 2) / 50; if (t < 0.08 || t > 0.92) continue;
        var z = X([g[0] + (g[2] - g[0]) * t, g[1] + (g[3] - g[1]) * t]);
        var room = Math.min.apply(null, [18].concat(o.sg.map(function (s, n) { return n === l[0] ? 18 : far(z, X([s[0], s[1]]), X([s[2], s[3]])); }), put.map(function (w) { return far(z, w, w) - 8; })));
        if (room > best) { best = room; p = z; }
      }
      put.push(p); b += '<circle cx="' + P1(p[0]) + '" cy="' + P1(p[1]) + '" r="10" fill="#fff" stroke="' + BLUE + '" stroke-width="1.5"/>' + H.txt(P1(p[0]), P1(p[1] + 5), l[2], { fs: 14, c: BLUE });
    });
    (o.ls || []).forEach(function (l) { if (!l[2]) return; var p = X([l[0], l[1]]); b += H.txt(P1(p[0] + (l[3] || 0)), P1(p[1] + (l[4] || 0)), l[2], { fs: 15, a: l[5] || 'middle', c: l[6] }); });
    return H.svg(Math.ceil(PL * 2 + (x1 - x0) * k), Math.ceil(PT + 40 + (y1 - y0) * k), b, o.label);
  }
  // 平行四邊形：底 b、高 h、上邊往右錯開 s（負＝往左，|s| < b）；lab＝[底, 高, 左斜邊]（'' 不標）
  function paraSvg(b, h, s, lab, aria) {
    var fx = s > 0 ? s : b + s;
    return fig({ pts: [[0, 0], [b, 0], [b + s, h], [s, h]], hs: [[fx, h, fx, 0, b / 2, 0]], label: aria,
      ls: [[b / 2, 0, lab[0], 0, 24], [fx, h / 2, lab[1], s > 0 ? 8 : -8, 5, s > 0 ? 'start' : 'end', RED], [s / 2, h / 2, lab[2], -10, 5, 'end']] });
  }
  // 三角形：底 (0,0)～(b,0)、頂點 (p,h)；p＜0 或 p＞b＝鈍角（高在外面、底要延長）；p＝0 或 b＝直角
  // lab＝[底, 高, 斜邊]；side＝斜邊標在左邊 'L'（(0,0)～頂點）或右邊 'R'（(b,0)～頂點）
  function triSvg(b, h, p, lab, side, aria) {
    var o = { pts: [[0, 0], [b, 0], [p, h]], ls: [[b / 2, 0, lab[0], 0, 24]], ds: [], hs: [], rt: [], label: aria };
    if (p === 0 || p === b) { o.rt.push([p, h, p, 0, b - p, 0]); o.ls.push([p, h / 2, lab[1], p ? 8 : -8, 5, p ? 'start' : 'end', RED]); }
    else {
      var lf = p < 0 || (p > b / 2 && p < b);   // 高的字放在空間比較大的那一側
      o.hs.push([p, h, p, 0, b / 2, 0]); o.ls.push([p, h / 2, lab[1], lf ? -8 : 8, 5, lf ? 'end' : 'start', RED]);
      if (p < 0) o.ds.push([p, 0, 0, 0]); if (p > b) o.ds.push([b, 0, p, 0]);
    }
    if (side === 'L') o.ls.push([p / 2, h / 2, lab[2], p < 0 ? 10 : -10, 5, p < 0 ? 'start' : 'end']);
    if (side === 'R') o.ls.push([(b + p) / 2, h / 2, lab[2], p > b ? -10 : 10, 5, p > b ? 'end' : 'start']);
    return fig(o);
  }
  // 梯形：下底 B、上底 A、高 h、上底左端在 x＝s（0 ≤ s ≤ B－A）；lab＝[下底, 上底, 高, 左斜邊, 右斜邊]
  function trapSvg(B, A, h, s, lab, aria) {
    var o = { pts: [[0, 0], [B, 0], [s + A, h], [s, h]], ls: [[B / 2, 0, lab[0], 0, 24], [s + A / 2, h, lab[1], 0, -10]], hs: [], rt: [], label: aria };
    if (s === 0) { o.rt.push([0, h, 0, 0, B, 0]); o.ls.push([0, h / 2, lab[2], -8, 5, 'end', RED]); }
    else if (s + A === B) { o.rt.push([B, h, B, 0, 0, 0]); o.ls.push([B, h / 2, lab[2], 8, 5, 'start', RED]); }
    else { o.hs.push([s, h, s, 0, B / 2, 0]); o.ls.push([s, h / 2, lab[2], 8, 5, 'start', RED]); }
    o.ls.push([s / 2, h / 2, lab[3], -10, 5, 'end'], [(B + s + A) / 2, h / 2, lab[4], 10, 5, 'start']);
    return fig(o);
  }
  // 房子形（長方形上面接三角形）：長 L、長方形高 Hh、屋頂高 g、屋頂頂點在 x＝q
  function houseSvg(L, Hh, g, q, lab, aria, more) {
    return fig({ pts: [[0, 0], [L, 0], [L, Hh], [q, Hh + g], [0, Hh]], ds: [[0, Hh, L, Hh]], hs: [[q, Hh + g, q, Hh, 0, Hh]], more: more, label: aria,
      ls: [[L / 2, 0, lab[0], 0, 24], [L, Hh / 2, lab[1], 8, 5, 'start'], [q, Hh + g * 0.3, lab[2], q > L / 2 ? -8 : 8, 5, q > L / 2 ? 'end' : 'start', RED]].concat(lab[3] || []) });
  }
  // 式子：三種圖形的正確面積式和常見錯式（A、B＝上底、下底或底；h＝高；可以是字母或數字）
  function exprs(kind, A, B, h) {
    if (kind === 'trap') return { ok: '(' + A + '＋' + B + ')×' + h + '÷2', bad: ['(' + A + '＋' + B + ')×' + h, A + '＋' + B + '×' + h + '÷2', A + '×' + B + '×' + h + '÷2', '(' + A + '＋' + h + ')×' + B + '÷2'] };
    if (kind === 'tri') return { ok: A + '×' + h + '÷2', bad: [A + '×' + h, A + '＋' + h + '÷2', '(' + A + '＋' + h + ')×2', A + '×' + h + '×2'] };
    return { ok: A + '×' + h, bad: [A + '×' + h + '÷2', A + '＋' + h, '(' + A + '＋' + h + ')×2', A + '×' + A] };
  }
  var NAME = { trap: '梯形', tri: '三角形', para: '平行四邊形' };
  // 圖形描述（same 題的選項）：{s:'tri'|'para'|'trap', b 底或下底, a 上底, h 高}
  var desc = function (x) { return x.s === 'trap' ? '上底 ' + x.a + '、下底 ' + x.b + '、高 ' + x.h + ' 的梯形' : '底 ' + x.b + '、高 ' + x.h + ' 的' + NAME[x.s]; };
  var dbl = function (x) { return x.s === 'trap' ? (x.a + x.b) * x.h : x.s === 'tri' ? x.b * x.h : 2 * x.b * x.h; };   // 面積×2（整數）

  // 方格紙：12×8 格、每格 1 公分；pts＝格點座標（y 往上），names＝頂點名
  function gridSvg(pts, names, aria) {
    var c = 26, m = 22, W = 12, Hh = 8, b = '', i;
    var X = function (p) { return [m + p[0] * c, m + (Hh - p[1]) * c]; };
    for (i = 0; i <= W; i++) b += ln([m + i * c, m], [m + i * c, m + Hh * c], '#cfd8e3', false, 1);
    for (i = 0; i <= Hh; i++) b += ln([m, m + i * c], [m + W * c, m + i * c], '#cfd8e3', false, 1);
    b += poly(pts.map(X), '#d6ecff');
    var cx = 0, cy = 0; pts.forEach(function (p) { cx += p[0] / pts.length; cy += p[1] / pts.length; });
    pts.forEach(function (p, j) { var q = X(p), dx = p[0] - cx, dy = cy - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1; b += H.txt(P1(q[0] + 13 * dx / L), P1(q[1] + 13 * dy / L + 5), names[j], { fs: 14, c: RED }); });
    return H.svg(m * 2 + W * c, m * 2 + Hh * c, b, aria);
  }

  MG.unit({
    id: 'g5a9', pending: '待課本核對',
    cards: [
      { t: '平行四邊形的面積＝底×高。高是從對邊畫到底、和底垂直的線段，斜斜的邊不是高。',
        ex: '底 8 公分、高 4 公分的平行四邊形（斜邊 5 公分用不到）：8×4＝<b>32 平方公分</b>。',
        why: '沿著高剪下一個三角形，移到另一邊，就拼成長方形：長方形的長＝平行四邊形的底，寬＝高，所以面積＝底×高。',
        svg: paraSvg(8, 4, 3, ['底 8 公分', '高 4 公分', '5 公分'], '平行四邊形，底 8 公分，高 4 公分') },
      { t: '三角形的面積＝底×高÷2。鈍角三角形的高可能在外面，要把底延長才畫得到。',
        ex: '底 6 公分、高 4 公分的鈍角三角形（高在外面）：6×4÷2＝24÷2＝<b>12 平方公分</b>。延長出來的虛線不算在底裡面。',
        why: '兩個一樣的三角形可以拼成一個平行四邊形（底、高都一樣），所以三角形是它的一半，要 ÷2。',
        svg: triSvg(6, 4, -3, ['底 6 公分', '高 4 公分', ''], '', '鈍角三角形，底 6 公分，高 4 公分，高在三角形外面') },
      { t: '梯形的面積＝(上底＋下底)×高÷2。',
        ex: '上底 4 公分、下底 10 公分、高 6 公分：(4＋10)×6÷2＝14×6÷2＝84÷2＝<b>42 平方公分</b>。',
        why: '兩個一樣的梯形倒過來拼，變成一個平行四邊形：底＝上底＋下底、高不變；梯形是它的一半，所以要 ÷2。',
        svg: trapSvg(10, 4, 6, 3, ['下底 10 公分', '上底 4 公分', '高 6 公分', '', ''], '梯形，上底 4 公分，下底 10 公分，高 6 公分') },
      { t: '公式可以用符號寫：底 a、高 h 的平行四邊形＝a×h，三角形＝a×h÷2；上底 a、下底 b、高 h 的梯形＝(a＋b)×h÷2。',
        ex: '梯形的 a＝6、b＝9、h＝4：(a＋b)×h÷2＝(6＋9)×4÷2＝15×4÷2＝<b>30</b>（平方公分）。',
        why: '用字母代替數字，不管多大的圖形都能用同一個式子算；要算的時候把數字放進字母的位置就好。',
        svg: trapSvg(10, 5, 5, 2, ['b', 'a', 'h', '', ''], '梯形，上底 a，下底 b，高 h') },
      { t: '複合圖形：切成會算的圖形再加起來，或補成大圖形再減掉多的。',
        ex: '長方形 10×6 上面接一個底 10、高 4 的三角形：10×6＋10×4÷2＝60＋20＝<b>80 平方公分</b>。',
        why: '面積可以拆開再加、也可以先補再減，換一種切法算出來一樣，就可以用來檢查。',
        svg: houseSvg(10, 6, 4, 5, ['10 公分', '6 公分', '4 公分'], '長方形上面接一個三角形') }
    ],
    gens: [
      // d1 平行四邊形面積（圖上有斜邊當干擾）
      { k: 'para', d: 1, n: 6, f: function (r) {
        var t = H.pick(r, small(9, 16)), s = t[0], h = t[1], c = t[2], b = H.ri(r, s + 2, Math.max(s + 6, 16)), lean = H.pick(r, [1, -1]), u = H.pick(r, ['公分', '公分', '公尺']), a = b * h;
        if (b === c || b === h) return null;   // 三個長度都不一樣，才看得出哪個是底、哪個是高
        return H.Q('下圖平行四邊形標了 3 個長度：' + H.shuffle([b, h, c], r).join('、') + ' ' + u + '。紅色虛線是高，這個平行四邊形的面積是多少平方' + u + '？',
          '平行四邊形面積＝底×高。底是 ' + b + ' ' + u + '，跟底垂直的高是紅色虛線 ' + h + ' ' + u + '（斜邊 ' + c + ' ' + u + ' 不是高）：' + b + '×' + h + '＝' + a + '（平方' + u + '）。',
          H.num(a, { suf: '平方' + u, err: E(a, [[b * c, '斜邊不是高。高要跟底垂直，用紅色虛線那條。'], [H.R(a, 2), '平行四邊形不用 ÷2，要 ÷2 的是三角形。'], [c * h, '下面那條邊才是底，斜斜的邊不是底也不是高。']]) }),
          { b: b, h: h, s: s * lean, c: c }, { svg: paraSvg(b, h, s * lean, [cm(b, u), cm(h, u), cm(c, u)], '平行四邊形，底 ' + b + ' ' + u + '，高 ' + h + ' ' + u + '，斜邊 ' + c + ' ' + u) });
      } },
      // d1 三角形面積（銳角、鈍角高在外面、直角，輪流）
      { k: 'tri', d: 1, n: 6, f: function (r, _, i) {
        var m = i % 3, t = H.pick(r, small(12, 16)), s = t[0], h = t[1], c = t[2], u = H.pick(r, ['公分', '公分', '公尺']), b, p, side, q0, e2;
        if (m === 0) { b = H.ri(r, s + 2, s + 10); p = s; side = 'L'; q0 = '下圖三角形標了 3 個長度：'; }
        else if (m === 1) { b = H.ri(r, 4, 14); if (H.pick(r, [0, 1])) { p = -s; side = 'L'; } else { p = b + s; side = 'R'; } q0 = '下圖三角形的高在外面（紅色虛線），底要延長（灰色虛線）才碰得到高。圖上標了 3 個長度：'; }
        else { b = s; p = H.pick(r, [0, b]); side = p ? 'L' : 'R'; q0 = '下圖是直角三角形，標了 3 個長度：'; }
        if (b === c || b === h) return null;   // 標的 3 個長度都不一樣
        var a = H.R(b * h, 2), hw = m === 2 ? '有直角記號的那條邊 ' + h + ' ' + u + ' 就是高' : '高是紅色虛線 ' + h + ' ' + u;
        e2 = m === 1 ? [H.R((b + s) * h, 2), '灰色虛線是延長出來的，底只算三角形自己那條邊。'] : [H.R(b * c, 2), '斜邊不是高。高要跟底垂直。'];
        return H.Q(q0 + H.shuffle([b, h, c], r).join('、') + ' ' + u + '。' + (m === 0 ? '紅色虛線是高，' : '') + '這個三角形的面積是多少平方' + u + '？',
          '三角形面積＝底×高÷2。底是 ' + b + ' ' + u + '，' + hw + '：' + b + '×' + h + '÷2＝' + b * h + '÷2＝' + F(a, 'dec') + '（平方' + u + '）。',
          H.num(a, { suf: '平方' + u, err: E(a, [[b * h, '三角形面積＝底×高÷2，忘了 ÷2。'], e2, [H.R(c * h, 2), '斜邊不是底，底是下面那條邊。']]) }),
          { b: b, h: h, p: p, c: c, side: side }, { svg: triSvg(b, h, p, [cm(b, u), cm(h, u), cm(c, u)], side, '三角形，底 ' + b + ' ' + u + '，高 ' + h + ' ' + u + '，斜邊 ' + c + ' ' + u) });
      } },
      // d1 梯形面積（一般、直角梯形、等腰梯形，輪流）
      { k: 'trap', d: 1, n: 6, f: function (r, _, i) {
        var m = i % 3, t = H.pick(r, small(9, 12)), h = t[1], c = t[2], u = H.pick(r, ['公分', '公分', '公尺']), A = H.ri(r, 3, 10), B, s, lab, q0;
        if (m === 0) { s = t[0]; B = s + A + H.ri(r, 1, 6); lab = ['', '', '', cm(c, u), '']; q0 = '下圖梯形標了 4 個長度：'; }
        else if (m === 1) { s = 0; B = A + t[0]; lab = ['', '', '', '', cm(c, u)]; q0 = '下圖梯形左邊那條邊和上底、下底都垂直。圖上標了 4 個長度：'; }
        else { s = t[0]; B = A + 2 * s; lab = ['', '', '', cm(c, u), cm(c, u)]; q0 = '下圖梯形左右兩條斜邊一樣長。圖上標了 4 個長度：'; }
        lab[0] = cm(B, u); lab[1] = cm(A, u); lab[2] = cm(h, u);
        if ([A, B, h, c].some(function (x, j, xs) { return xs.indexOf(x) !== j; })) return null;   // 標的 4 個長度都不一樣
        var a = H.R((A + B) * h, 2);
        return H.Q(q0 + H.shuffle([A, B, h, c], r).join('、') + ' ' + u + '。這個梯形的面積是多少平方' + u + '？',
          '梯形面積＝(上底＋下底)×高÷2。上底 ' + A + '、下底 ' + B + '、高 ' + h + '（' + (m === 1 ? '垂直的那條邊' : '紅色虛線') + '）：(' + A + '＋' + B + ')×' + h + '÷2＝' + (A + B) + '×' + h + '÷2＝' + F(a, 'dec') + '（平方' + u + '）。',
          H.num(a, { suf: '平方' + u, err: E(a, [[(A + B) * h, '梯形面積最後要 ÷2，別忘了。'], [B * h, '只用了下底。要先把上底和下底加起來。'], [H.R((A + B) * c, 2), '斜邊不是高。高要跟上下底垂直。']]) }),
          { B: B, A: A, h: h, s: s, c: c }, { svg: trapSvg(B, A, h, s, lab, '梯形，上底 ' + A + ' ' + u + '，下底 ' + B + ' ' + u + '，高 ' + h + ' ' + u) });
      } },
      // d1 面積公式用符號表示（選擇）；第 4 種反過來問「這是哪一種圖形的公式」
      { k: 'formula', d: 1, n: 5, f: function (r, _, i) {
        var ls = H.shuffle(LET, r), A = ls[0], B = ls[1], h = H.pick(r, ['h', 'k']), m = i % 4, kind = ['trap', 'tri', 'para', ''][m];
        if (!kind) {
          var k2 = H.pick(r, ['trap', 'tri']), f0 = exprs(k2, A, B, h).ok;
          return H.Q('「' + f0 + '」是哪一種圖形的面積公式？（' + h + ' 代表高）',
            k2 === 'trap' ? '把兩條平行的邊 ' + A + '、' + B + ' 加起來，乘高 ' + h + '，再 ÷2：這是梯形的公式「(上底＋下底)×高÷2」。' : '底 ' + A + ' 乘高 ' + h + ' 再 ÷2：這是三角形的公式「底×高÷2」。',
            H.mc(NAME[k2], ['平行四邊形', k2 === 'trap' ? '三角形' : '梯形', '正方形']), { m: 'name', f: f0, A: A, B: B, h: h });
        }
        var x = exprs(kind, A, B, h), svg;
        if (kind === 'trap') svg = trapSvg(10, 5, 5, 2, [B, A, h, '', ''], '梯形，上底 ' + A + '，下底 ' + B + '，高 ' + h);
        else if (kind === 'tri') svg = triSvg(10, 6, 3, [A, h, ''], '', '三角形，底 ' + A + '，高 ' + h);
        else svg = paraSvg(10, 5, 3, [A, h, ''], '平行四邊形，底 ' + A + '，高 ' + h);
        var q = kind === 'trap' ? '梯形的上底是 ' + A + '、下底是 ' + B + '、高是 ' + h : NAME[kind] + '的底是 ' + A + '、高是 ' + h;
        return H.Q('下圖' + q + '。它的面積用符號怎麼表示？',
          kind === 'trap' ? '梯形面積＝(上底＋下底)×高÷2，把字母放進去：' + x.ok + '。' : kind === 'tri' ? '三角形面積＝底×高÷2，所以是 ' + x.ok + '。' : '平行四邊形面積＝底×高，所以是 ' + x.ok + '，不用 ÷2。',
          H.mc(x.ok, x.bad), { m: kind, A: A, B: B, h: h }, { svg: svg });
      } },
      // d2 圖上哪一條線段是這個底的高（選擇）
      { k: 'pickh', d: 2, n: 4, f: function (r, _, i) {
        var labs = H.shuffle(['①', '②', '③', '④'], r), b, h, sg, o, why, nm;
        if (i % 2 === 0) {
          b = H.ri(r, 8, 16); h = H.ri(r, 4, 9); nm = '三角形';
          var p = i % 4 === 0 ? H.pick(r, [H.ri(r, 1, Math.floor(b / 2) - 2), H.ri(r, Math.ceil(b / 2) + 2, b - 1)]) : H.pick(r, [-H.ri(r, 2, 4), b + H.ri(r, 2, 4)]);
          var mx = p <= b / 2 ? (b + p) / 2 : p / 2, my = h / 2;   // 另一條邊的中點
          var t = b * p / (p * p + h * h), oh;   // (b,0) 到左邊那條邊的垂足；不在邊上就換 (0,0) 到右邊那條邊
          if (t > 0.1 && t < 0.9) oh = [b, 0, t * p, t * h];
          else { t = b * (b - p) / ((p - b) * (p - b) + h * h); if (!(t > 0.1 && t < 0.9)) return null; oh = [0, 0, b + t * (p - b), t * h]; }
          sg = [[p, h, p, 0, b / 2, 0], [p, h, b / 2, 0, null, 0], [mx, my, mx, 0, b / 2, 0], [oh[0], oh[1], oh[2], oh[3], p, h]];
          o = { pts: [[0, 0], [b, 0], [p, h]], th: [[0, 0, b, 0]], ds: p < 0 ? [[p, 0, 0, 0]] : p > b ? [[b, 0, p, 0]] : [] };
          why = '三角形的高：從底對面的頂點，畫一條和底（或底的延長線）垂直的線段。' + labs[0] + ' 從頂點出發又和底垂直，是高；' + labs[1] + ' 從頂點畫到底的中點，沒有垂直；' + labs[2] + ' 雖然垂直，可是不是從頂點出發；' + labs[3] + ' 是拿別的邊當底時的高。答案是 ' + labs[0] + '。';
        } else {
          var s = H.ri(r, 2, 3); h = H.ri(r, 5, 8); nm = '平行四邊形';
          var hi = Math.min(14, Math.floor(0.8 * (s * s + h * h) / s));
          if (hi < s + 5) return null;
          b = H.ri(r, s + 5, hi);
          var xh = H.ri(r, s + 1, b - 1), tq = b * s / (s * s + h * h);
          sg = [[xh, h, xh, 0, 0, 0], [0, 0, b + s, h, null, 0], [s, h, b, 0, null, 0], [b, 0, tq * s, tq * h, s, h]];
          o = { pts: [[0, 0], [b, 0], [b + s, h], [s, h]], th: [[0, 0, b, 0]] };
          why = '平行四邊形的高：在上下兩條平行的邊之間，畫一條和底垂直的線段。' + labs[0] + ' 和底垂直，是高；' + labs[1] + '、' + labs[2] + ' 是對角線，沒有垂直；' + labs[3] + ' 和斜邊垂直，是拿斜邊當底時的高。答案是 ' + labs[0] + '。';
        }
        o.sg = sg; o.label = nm + '和 4 條藍色虛線段 ①、②、③、④';
        var at = nm === '三角形' ? [0.72, 0.38, 0.5, 0.25] : [0.5, 0.2, 0.2, 0.35];   // 編號放在線段上不同位置，才不會擠在一起
        o.ls = [[b / 2, 0, '底 ' + b + ' 公分', 0, 24]];
        o.cl = sg.map(function (g, j) { return [j, at[j], labs[j]]; });
        return H.Q('下圖' + (i % 4 === 2 ? '鈍角三角形' : nm) + '以橘色的邊（' + b + ' 公分）當底。圖中藍色虛線哪一條是這個底的高？', why,
          H.mc(labs[0], labs.slice(1)), { segs: sg.map(function (g, j) { return { lab: labs[j], x1: g[0], y1: g[1], x2: g[2], y2: g[3] }; }), h: h, apex: nm === '三角形' ? [o.pts[2][0], o.pts[2][1]] : null }, { svg: fig(o) });
      } },
      // d2 已知面積，反推高或底（平行四邊形、三角形）
      { k: 'back', d: 2, n: 5, f: function (r, _, i) {
        var m = i % 4, tri = m >= 2, askH = m % 2 === 0, b = H.ri(r, 4, 18), h = H.ri(r, 3, 12), nm = tri ? '三角形' : '平行四邊形';
        if (tri && (b * h) % 2) return null;
        var a = tri ? b * h / 2 : b * h, ans = askH ? h : b, other = askH ? b : h, w1 = askH ? '底' : '高', w2 = askH ? '高' : '底';
        if (a - other === ans) return null;   // 「面積減已知」的錯法剛好等於正解的不出
        var lab = askH ? [cm(b), '? 公分', ''] : ['? 公分', cm(h), ''];
        var svg = tri ? triSvg(b, h, H.ri(r, 1, b - 1), lab, '', nm + '，' + w1 + ' ' + other + ' 公分，' + w2 + '不知道') : paraSvg(b, h, H.ri(r, 1, Math.min(4, b - 1)), lab, nm + '，' + w1 + ' ' + other + ' 公分，' + w2 + '不知道');
        var why = tri ? '三角形面積＝底×高÷2，所以「底×高」＝面積×2＝' + a + '×2＝' + 2 * a + '。' + w2 + '＝' + 2 * a + '÷' + other + '＝' + ans + '（公分）。'
          : '平行四邊形面積＝底×高，所以' + w2 + '＝面積÷' + w1 + '＝' + a + '÷' + other + '＝' + ans + '（公分）。';
        var err = tri ? [[H.R(a, other), '三角形面積是底×高÷2，要先把面積 ×2，才是底×高。'], [a - other, '要用除的，不是減。']] : [[H.R(2 * a, other), '平行四邊形面積＝底×高，不用先 ×2（那是三角形）。'], [a - other, '要用除的，不是減。']];
        return H.Q('一個' + nm + '的面積是 ' + a + ' 平方公分，' + w1 + '是 ' + other + ' 公分。它的' + w2 + '是幾公分？', why,
          H.num(ans, { suf: '公分', err: E(ans, err) }), { m: (tri ? 't' : 'p') + (askH ? 'h' : 'b'), a: a, o: other }, { svg: svg });
      } },
      // d2 選出面積一樣大的圖形（列出全部）
      { k: 'same', d: 2, n: 4, f: function (r) {
        var kind = H.pick(r, ['tri', 'para', 'trap']), T = kind === 'trap' ? { s: 'trap', a: H.ri(r, 2, 7), b: 0, h: H.ri(r, 2, 8) } : { s: kind, b: H.ri(r, 4, 12), h: H.ri(r, 3, 10) };
        if (kind === 'trap') T.b = H.ri(r, T.a + 1, 12);
        var D = dbl(T), good = [], bad = [], x, y, a;
        var put = function (c) { if (c.s === T.s && c.b === T.b && c.h === T.h && c.a === T.a) return; var d = dbl(c); if (d === D) good.push(c); else if (d === 2 * D || 2 * d === D || Math.abs(d - D) <= 4) bad.push(c); };
        for (x = 2; x <= 16; x++) for (y = 2; y <= 16; y++) { put({ s: 'tri', b: x, h: y }); if (x <= 12 && y <= 12) put({ s: 'para', b: x, h: y }); }
        for (a = 2; a <= 11; a++) for (x = a + 1; x <= 12; x++) for (y = 2; y <= 10; y++) put({ s: 'trap', a: a, b: x, h: y });
        if (good.length < 2) return null;
        var g = H.shuffle(good, r).slice(0, H.ri(r, 2, 3)), twin = T.s === 'trap' ? null : { s: T.s === 'tri' ? 'para' : 'tri', b: T.b, h: T.h };   // 等底等高但不同圖形（面積差 2 倍）一定放一個
        var bd = twin && dbl(twin) !== D ? [twin] : [];
        H.shuffle(bad, r).forEach(function (c) { if (bd.length + g.length < 5 && desc(c) !== desc(bd[0] || {})) bd.push(c); });
        if (bd.length + g.length < 5) return null;
        var cand = H.shuffle(g.concat(bd), r), area = function (c) { return F(H.R(dbl(c), 2), 'dec'); };
        return H.Q('單位都是公分。下面哪些圖形的面積，和「' + desc(T) + '」一樣大？<b>全部選出來。</b>',
          '先算目標：' + desc(T) + '的面積是 ' + area(T) + ' 平方公分。再一個一個算：' + cand.map(function (c) { return desc(c) + ' ' + area(c); }).join('；') + '。和 ' + area(T) + ' 一樣的才選。',
          H.set(cand, function (c) { return dbl(c) === D; }, desc), { T: T, cand: cand });
      } },
      // d2 方格紙上的三角形、平行四邊形、梯形
      { k: 'grid', d: 2, n: 5, f: function (r, _, i) {
        var m = i % 3, st = H.ri(r, 0, 4), names = 'ABCDEFGH'.slice(st, st + (m ? 4 : 3)).split(''), pts, a, why, err, nm, x0, y0;
        if (m === 0) {
          var b = H.ri(r, 3, 8), h = H.ri(r, 2, 6), p = H.ri(r, -2, b + 2), lo = Math.min(0, p), w = Math.max(b, p) - lo;
          if (w > 11) return null;
          x0 = H.ri(r, 0, 12 - w) - lo; y0 = H.ri(r, 0, 8 - h); nm = '三角形';
          pts = [[x0, y0], [x0 + b, y0], [x0 + p, y0 + h]]; a = H.R(b * h, 2);
          why = '數格子：底 ' + names[0] + names[1] + ' 是 ' + b + ' 格＝' + b + ' 公分，高（頂點 ' + names[2] + ' 到底那條線的垂直距離）是 ' + h + ' 格＝' + h + ' 公分。' + b + '×' + h + '÷2＝' + F(a, 'dec') + '（平方公分）。';
          err = [[b * h, '三角形面積要 ÷2。'], [H.R((b + 1) * h, 2), '底是兩個頂點之間有幾格，不是有幾條線。']];
        } else if (m === 1) {
          var b2 = H.ri(r, 3, 7), h2 = H.ri(r, 2, 6), s = H.pick(r, [-3, -2, -1, 1, 2, 3]), lo2 = Math.min(0, s);
          x0 = H.ri(r, 0, 12 - b2 - Math.abs(s)) - lo2; y0 = H.ri(r, 0, 8 - h2); nm = '平行四邊形';
          pts = [[x0, y0], [x0 + b2, y0], [x0 + b2 + s, y0 + h2], [x0 + s, y0 + h2]]; a = b2 * h2;
          why = '數格子：底 ' + names[0] + names[1] + ' 是 ' + b2 + ' 公分，上下兩條邊之間的垂直距離（高）是 ' + h2 + ' 公分。' + b2 + '×' + h2 + '＝' + a + '（平方公分）。';
          err = [[H.R(a, 2), '平行四邊形不用 ÷2。'], [b2 * (h2 + 1), '高是兩條邊之間有幾格，不是有幾條線。']];
        } else {
          var B = H.ri(r, 4, 9), A = H.ri(r, 2, B - 1), h3 = H.ri(r, 2, 6), s3 = H.ri(r, 0, B - A);
          x0 = H.ri(r, 0, 12 - B); y0 = H.ri(r, 0, 8 - h3); nm = '梯形';
          pts = [[x0, y0], [x0 + B, y0], [x0 + s3 + A, y0 + h3], [x0 + s3, y0 + h3]]; a = H.R((A + B) * h3, 2);
          why = '數格子：下底 ' + names[0] + names[1] + ' 是 ' + B + ' 公分，上底 ' + names[3] + names[2] + ' 是 ' + A + ' 公分，高 ' + h3 + ' 公分。(' + A + '＋' + B + ')×' + h3 + '÷2＝' + F(a, 'dec') + '（平方公分）。';
          err = [[(A + B) * h3, '梯形面積最後要 ÷2。'], [B * h3, '要用上底＋下底，不是只用下底。']];
        }
        return H.Q('下面方格紙上，每一小格都是邊長 1 公分的正方形。' + nm + ' ' + names.join('') + ' 的面積是多少平方公分？', why,
          H.num(a, { suf: '平方公分', err: E(a, err) }), { pts: pts }, { svg: gridSvg(pts, names, '方格紙上的' + nm + ' ' + names.join('')) });
      } },
      // d2 用含字母的式子表示面積（選擇；圖不照比例）
      { k: 'expr', d: 2, n: 4, f: function (r, _, i) {
        var kind = ['trap', 'tri', 'para'][i % 3], L = H.pick(r, ['x', 'y', 'a', 'n']), w = H.ri(r, 0, kind === 'trap' ? 2 : 1), d = [], svg, q;
        while (d.length < 3) { var v = H.ri(r, 3, 15); if (d.indexOf(v) < 0) d.push(v); }
        if (kind === 'trap') { d.sort(function (x, y) { return x - y; }); d = [d[0], d[2], d[1]]; }   // 上底＜下底
        d[w] = L;
        var A = d[0], B = kind === 'trap' ? d[1] : null, h = kind === 'trap' ? d[2] : d[1], x = exprs(kind, A, B, h), u = function (z) { return z + ' 公分'; };
        if (kind === 'trap') { q = '梯形的上底 ' + u(A) + '、下底 ' + u(B) + '、高 ' + u(h); svg = trapSvg(10, 5, 5, 2, [u(B), u(A), u(h), '', ''], '梯形，上底 ' + A + '，下底 ' + B + '，高 ' + h); }
        else if (kind === 'tri') { q = '三角形的底 ' + u(A) + '、高 ' + u(h); svg = triSvg(10, 6, 3, [u(A), u(h), ''], '', '三角形，底 ' + A + '，高 ' + h); }
        else { q = '平行四邊形的底 ' + u(A) + '、高 ' + u(h); svg = paraSvg(10, 5, 3, [u(A), u(h), ''], '平行四邊形，底 ' + A + '，高 ' + h); }
        return H.Q('下圖' + q + '（圖不照比例）。它的面積（平方公分）可以用哪一個式子表示？',
          '把數字和 ' + L + ' 放進公式（' + (kind === 'trap' ? '(上底＋下底)×高÷2' : kind === 'tri' ? '底×高÷2' : '底×高') + '）：' + x.ok + '。',
          H.mc(x.ok, x.bad), { m: kind, A: A, B: B, h: h, L: L }, { svg: svg });
      } },
      // d2 生活：長度單位不一樣，先換成公分（圖不照比例）
      { k: 'field', d: 2, n: 4, f: function (r, _, i) {
        var m = i % 3, a, q, why, err, svg, v;
        if (m === 0) {
          var bm = H.ri(r, 1, 4), hc = 5 * H.ri(r, 6, 19), thing = H.pick(r, ['帆布', '招牌', '布旗', '木板']);
          a = bm * 100 * hc / 2; v = { m: 'tri', bm: bm, hc: hc };
          q = '一塊三角形的' + thing + '，底是 ' + bm + ' 公尺，高是 ' + hc + ' 公分。它的面積是多少平方公分？';
          why = '單位要一樣：' + bm + ' 公尺＝' + bm * 100 + ' 公分。三角形面積＝' + bm * 100 + '×' + hc + '÷2＝' + H.comma(a) + '（平方公分）。';
          err = [[H.R(bm * hc, 2), '底和高的單位不一樣，要先把公尺換成公分（1 公尺＝100 公分）。'], [bm * 100 * hc, '三角形面積要 ÷2。']];
          svg = triSvg(10, 6, 4, [bm + ' 公尺', hc + ' 公分', ''], '', '三角形，底 ' + bm + ' 公尺，高 ' + hc + ' 公分');
        } else if (m === 1) {
          var pm = H.ri(r, 1, 3), pc = 5 * H.ri(r, 6, 19), th2 = H.pick(r, ['地墊', '海報', '桌墊', '花布']);
          a = pm * 100 * pc; v = { m: 'para', bm: pm, hc: pc };
          q = '一塊平行四邊形的' + th2 + '，底是 ' + pm + ' 公尺，高是 ' + pc + ' 公分。它的面積是多少平方公分？';
          why = '單位要一樣：' + pm + ' 公尺＝' + pm * 100 + ' 公分。平行四邊形面積＝' + pm * 100 + '×' + pc + '＝' + H.comma(a) + '（平方公分）。';
          err = [[pm * pc, '底和高的單位不一樣，要先把公尺換成公分（1 公尺＝100 公分）。'], [pm * 50 * pc, '平行四邊形不用 ÷2。']];
          svg = paraSvg(10, 5, 3, [pm + ' 公尺', pc + ' 公分', ''], '平行四邊形，底 ' + pm + ' 公尺，高 ' + pc + ' 公分');
        } else {
          var ac = 10 * H.ri(r, 4, 9), bc = ac + 10 * H.ri(r, 1, 6), hm = H.ri(r, 1, 2), th3 = H.pick(r, ['玻璃窗', '鏡子', '木門板']);
          a = (ac + bc) * hm * 50; v = { m: 'trap', ac: ac, bc: bc, hm: hm };
          q = '一面梯形的' + th3 + '，上底 ' + ac + ' 公分、下底 ' + bc + ' 公分，高是 ' + hm + ' 公尺。它的面積是多少平方公分？';
          why = '單位要一樣：' + hm + ' 公尺＝' + hm * 100 + ' 公分。梯形面積＝(' + ac + '＋' + bc + ')×' + hm * 100 + '÷2＝' + H.comma(a) + '（平方公分）。';
          err = [[H.R((ac + bc) * hm, 2), '高的單位是公尺，要先換成公分（1 公尺＝100 公分）。'], [(ac + bc) * hm * 100, '梯形面積最後要 ÷2。']];
          svg = trapSvg(10, 6, 5, 2, [bc + ' 公分', ac + ' 公分', hm + ' 公尺', '', ''], '梯形，上底 ' + ac + ' 公分，下底 ' + bc + ' 公分，高 ' + hm + ' 公尺');
        }
        return H.Q(q + '（圖不照比例）', why, H.num(a, { suf: '平方公分', err: E(a, err) }), v, { svg: svg });
      } },
      // d3 梯形反推：已知面積求下底、高或上底
      { k: 'backt', d: 3, n: 4, f: function (r, _, i) {
        var m = i % 3, a = H.ri(r, 2, 10), b = H.ri(r, a + 2, 18), h = H.ri(r, 3, 12), s = H.ri(r, 1, b - a - 1);
        if (((a + b) * h) % 2) return null;
        var S = (a + b) * h / 2, ans, q, why, err, lab;
        if (m === 0) {
          ans = b; lab = ['? 公分', cm(a), cm(h), '', ''];
          q = '梯形的面積是 ' + S + ' 平方公分，上底 ' + a + ' 公分、高 ' + h + ' 公分。下底是幾公分？';
          why = '(上底＋下底)×高÷2＝面積，倒回去：上底＋下底＝' + S + '×2÷' + h + '＝' + (a + b) + '，下底＝' + (a + b) + '－' + a + '＝' + b + '（公分）。';
          err = [[H.sub(H.R(S, h), a), '面積÷高只得到「(上底＋下底)÷2」，要先把面積 ×2 再 ÷高。'], [a + b, '這是上底＋下底，還要減掉上底。']];
        } else if (m === 1) {
          ans = h; lab = [cm(b), cm(a), '? 公分', '', ''];
          q = '梯形的面積是 ' + S + ' 平方公分，上底 ' + a + ' 公分、下底 ' + b + ' 公分。高是幾公分？';
          why = '(上底＋下底)×高÷2＝面積，所以 (上底＋下底)×高＝' + S + '×2＝' + 2 * S + '，高＝' + 2 * S + '÷(' + a + '＋' + b + ')＝' + 2 * S + '÷' + (a + b) + '＝' + h + '（公分）。';
          err = [[H.R(S, a + b), '梯形面積有 ÷2，要先把面積 ×2 再除以 (上底＋下底)。'], [H.R(2 * S, b), '要除以「上底＋下底」，不是只除以下底。']];
        } else {
          ans = a; lab = [cm(b), '? 公分', cm(h), '', ''];
          q = '梯形的面積是 ' + S + ' 平方公分，下底 ' + b + ' 公分、高 ' + h + ' 公分。上底是幾公分？';
          why = '上底＋下底＝面積×2÷高＝' + S + '×2÷' + h + '＝' + (a + b) + '，上底＝' + (a + b) + '－' + b + '＝' + a + '（公分）。';
          err = [[H.R(S, h), '面積÷高只得到「(上底＋下底)÷2」，要先把面積 ×2 再 ÷高，最後減掉下底。'], [a + b, '這是上底＋下底，還要減掉下底。']];
        }
        return H.Q(q, why, H.num(ans, { suf: '公分', err: E(ans, err) }), { m: ['b', 'h', 'a'][m], S: S, a: a, b: b, h: h },
          { svg: trapSvg(b, a, h, s, lab, '梯形，面積 ' + S + ' 平方公分，有一個長度不知道') });
      } },
      // d3 複合圖形：長方形剪掉三角形、長方形接三角形（房子形）、長方形拼直角梯形
      { k: 'comp', d: 3, n: 4, f: function (r, _, i) {
        var m = i % 3, a, q, why, err, svg, v;
        if (m === 0) {
          var L = H.ri(r, 10, 20), Hh = H.ri(r, 6, 14);
          if (Hh >= L) return null;   // 長要比寬長
          var t = H.ri(r, 3, L - 5), u = H.ri(r, 2, L - t - 2), qx = H.ri(r, 1, t - 1), g = H.ri(r, 2, Hh - 2);
          a = H.sub(L * Hh, H.R(t * g, 2)); v = { m: 'notch', L: L, H: Hh, t: t, u: u, q: qx, g: g };
          q = '一張長 ' + L + ' 公分、寬 ' + Hh + ' 公分的長方形紙板，從下面那條邊剪掉一個底 ' + t + ' 公分、高 ' + g + ' 公分的三角形（如圖）。剩下的紙板面積是多少平方公分？';
          why = '先算整張長方形：' + L + '×' + Hh + '＝' + L * Hh + '；剪掉的三角形：' + t + '×' + g + '÷2＝' + F(H.R(t * g, 2), 'dec') + '；剩下 ' + L * Hh + '－' + F(H.R(t * g, 2), 'dec') + '＝' + F(a, 'dec') + '（平方公分）。';
          err = [[L * Hh, '剪掉的三角形要扣掉。'], [L * Hh - t * g, '剪掉的是三角形，面積要 ÷2 再扣。']];
          svg = fig({ pts: [[0, 0], [u, 0], [u + qx, g], [u + t, 0], [L, 0], [L, Hh], [0, Hh]], ds: [[u, 0, u + t, 0]], hs: [[u + qx, g, u + qx, 0, u, 0]], label: '長方形紙板從下面剪掉一個三角形',
            ls: [[L / 2, Hh, cm(L), 0, -10], [0, Hh / 2, cm(Hh), -8, 5, 'end'], [u + t / 2, 0, cm(t), 0, 24], [u + qx, g / 2, cm(g), 2 * qx >= t ? -6 : 6, 5, 2 * qx >= t ? 'end' : 'start', RED]] });
        } else if (m === 1) {
          var L2 = H.ri(r, 6, 16), H2 = H.ri(r, 4, 10), g2 = H.ri(r, 3, 8), q2 = H.ri(r, 1, L2 - 1);
          if (H2 >= L2) return null;   // 長要比寬長
          a = H.add(L2 * H2, H.R(L2 * g2, 2)); v = { m: 'house', L: L2, H: H2, g: g2, q: q2 };
          q = '下圖是一個長 ' + L2 + ' 公分、寬 ' + H2 + ' 公分的長方形，上面接一個底 ' + L2 + ' 公分、高 ' + g2 + ' 公分的三角形。整個圖形的面積是多少平方公分？';
          why = '分成兩塊：長方形 ' + L2 + '×' + H2 + '＝' + L2 * H2 + '，三角形 ' + L2 + '×' + g2 + '÷2＝' + F(H.R(L2 * g2, 2), 'dec') + '，合起來 ' + F(a, 'dec') + '（平方公分）。';
          err = [[L2 * H2, '上面的三角形也要算進去。'], [L2 * H2 + L2 * g2, '三角形的面積要 ÷2。'], [L2 * (H2 + g2), '整個不是長方形，上面那塊是三角形，要分開算。']];
          svg = houseSvg(L2, H2, g2, q2, [cm(L2), cm(H2), cm(g2)], '長方形上面接一個三角形');
        } else {
          var T = H.ri(r, 10, 20), L3 = H.ri(r, 3, T - 3), H3 = H.ri(r, 6, 14), t3 = H.ri(r, 2, H3 - 2), w3 = T - L3;
          a = H.add(L3 * H3, H.R((H3 + t3) * w3, 2)); v = { m: 'rtrap', T: T, L: L3, H: H3, t: t3 };
          q = '下圖的圖形：下面長 ' + T + ' 公分、左邊高 ' + H3 + ' 公分、右邊高 ' + t3 + ' 公分、上面長 ' + L3 + ' 公分；左右兩條邊都和下面垂直，上面那條邊和下面平行。整個圖形的面積是多少平方公分？';
          why = '從上面那條邊的右端往下切一刀：左邊是長方形 ' + L3 + '×' + H3 + '＝' + L3 * H3 + '；右邊是直角梯形，上底 ' + t3 + '、下底 ' + H3 + '（左右兩條直的邊）、高 ' + T + '－' + L3 + '＝' + w3 + '：(' + t3 + '＋' + H3 + ')×' + w3 + '÷2＝' + F(H.R((H3 + t3) * w3, 2), 'dec') + '。合起來 ' + F(a, 'dec') + '（平方公分）。';
          err = [[T * H3, '右邊比較矮，不是整個長方形。'], [L3 * H3, '右邊那塊梯形也要算進去。'], [L3 * H3 + (H3 + t3) * w3, '梯形面積要 ÷2。']];
          svg = fig({ pts: [[0, 0], [T, 0], [T, t3], [L3, H3], [0, H3]], rt: [[0, H3, 0, 0, T, 0], [T, t3, T, 0, 0, 0]], label: '長方形和直角梯形拼成的圖形',
            ls: [[T / 2, 0, cm(T), 0, 24], [0, H3 / 2, cm(H3), -8, 5, 'end'], [T, t3 / 2, cm(t3), 8, 5, 'start'], [L3 / 2, H3, cm(L3), 0, -10]] });
        }
        return H.Q(q, why, H.num(a, { suf: '平方公分', err: E(a, err) }), v, { svg: svg });
      } },
      // d3 生活應用：花圃種花、菜園扣小路、做旗子、牆面油漆
      { k: 'life', d: 3, n: 4, f: function (r, _, i) {
        var m = i % 4, a, q, why, err, svg, v, suf = '平方公尺';
        if (m === 0) {
          var A = H.ri(r, 2, 8), B = H.ri(r, A + 2, 14), h = H.ri(r, 2, 8), k = H.ri(r, 2, 6), s = H.ri(r, 0, B - A);
          if (((A + B) * h * k) % 2) return null;
          var S = H.R((A + B) * h, 2); a = (A + B) * h * k / 2; suf = '棵'; v = { m: 'flower', A: A, B: B, h: h, k: k, s: s };
          q = '學校有一塊梯形花圃，上底 ' + A + ' 公尺、下底 ' + B + ' 公尺、高 ' + h + ' 公尺。每 1 平方公尺種 ' + k + ' 棵花，整塊花圃一共要種幾棵花？';
          why = '先算花圃面積：(' + A + '＋' + B + ')×' + h + '÷2＝' + F(S, 'dec') + '（平方公尺）。每平方公尺 ' + k + ' 棵：' + F(S, 'dec') + '×' + k + '＝' + a + '（棵）。';
          err = [[(A + B) * h * k, '梯形面積要 ÷2。'], [S, '這是花圃的面積，還要乘每平方公尺種幾棵。']];
          svg = trapSvg(B, A, h, s, [cm(B, '公尺'), cm(A, '公尺'), cm(h, '公尺'), '', ''], '梯形花圃，上底 ' + A + ' 公尺，下底 ' + B + ' 公尺，高 ' + h + ' 公尺');
        } else if (m === 1) {
          var L = H.ri(r, 10, 20), Hh = H.ri(r, 5, 12), w = H.ri(r, 1, 3), u = H.ri(r, 2, L - w - 6), sl = H.ri(r, 2, 4);
          if (Hh >= L) return null;   // 長要比寬長
          a = L * Hh - w * Hh; v = { m: 'path', L: L, H: Hh, w: w, u: u, sl: sl };
          q = '一塊長 ' + L + ' 公尺、寬 ' + Hh + ' 公尺的長方形菜園，中間有一條平行四邊形的小路（灰色），小路的底是 ' + w + ' 公尺，從菜園的一邊通到對邊。扣掉小路，可以種菜的地方有多少平方公尺？';
          why = '小路是平行四邊形，底 ' + w + ' 公尺，高就是菜園的寬 ' + Hh + ' 公尺：' + w + '×' + Hh + '＝' + w * Hh + '。菜園 ' + L + '×' + Hh + '＝' + L * Hh + '，扣掉小路：' + L * Hh + '－' + w * Hh + '＝' + a + '（平方公尺）。';
          err = [[L * Hh, '小路不能種菜，要扣掉。'], [w * Hh, '這是小路的面積，題目問可以種菜的地方。'], [H.sub(L * Hh, H.R(w * Hh, 2)),'小路是平行四邊形，面積是底×高，不用 ÷2。']];
          svg = fig({ pts: [[0, 0], [L, 0], [L, Hh], [0, Hh]], more: [[[[u, 0], [u + w, 0], [u + w + sl, Hh], [u + sl, Hh]], '#e9ecef']], label: '長方形菜園中間有一條平行四邊形小路',
            ls: [[L / 2, Hh, cm(L, '公尺'), 0, -10], [0, Hh / 2, cm(Hh, '公尺'), -8, 5, 'end'], [u + w / 2, 0, cm(w, '公尺'), 0, 24]] });
        } else if (m === 2) {
          var b = 5 * H.ri(r, 4, 12), h2 = H.ri(r, 15, 40), n = H.ri(r, 3, 12);
          if ((b * h2 * n) % 2) return null;
          a = b * h2 * n / 2; suf = '平方公分'; v = { m: 'flag', b: b, h: h2, n: n };
          q = '運動會要做 ' + n + ' 面一樣的三角形小旗子，每面旗子的底是 ' + b + ' 公分、高是 ' + h2 + ' 公分。一共要用多少平方公分的布？';
          why = '一面旗子：' + b + '×' + h2 + '÷2＝' + F(H.R(b * h2, 2), 'dec') + '（平方公分）；' + n + ' 面：' + F(H.R(b * h2, 2), 'dec') + '×' + n + '＝' + a + '（平方公分）。';
          err = [[b * h2 * n, '三角形面積要 ÷2。'], [H.R(b * h2, 2), '這只是一面旗子，還要乘面數。']];
          svg = triSvg(b, h2, H.ri(r, 1, b - 1), [cm(b), cm(h2), ''], '', '三角形旗子，底 ' + b + ' 公分，高 ' + h2 + ' 公分');
        } else {
          var L4 = H.ri(r, 4, 10), H4 = H.ri(r, 3, 6), g = H.ri(r, 2, 4), dw = H.ri(r, 1, 2), q4 = H.ri(r, 1, L4 - 1), dx = H.ri(r, 1, L4 - dw - 1);
          a = H.sub(H.add(L4 * H4, H.R(L4 * g, 2)), dw * 2); v = { m: 'wall', L: L4, H: H4, g: g, dw: dw, dx: dx, q: q4 };
          q = '倉庫的一面牆，下面是長 ' + L4 + ' 公尺、高 ' + H4 + ' 公尺的長方形，上面是底 ' + L4 + ' 公尺、高 ' + g + ' 公尺的三角形。牆上有一扇寬 ' + dw + ' 公尺、高 2 公尺的長方形門不用油漆。要油漆的面積是多少平方公尺？';
          why = '長方形 ' + L4 + '×' + H4 + '＝' + L4 * H4 + '，三角形 ' + L4 + '×' + g + '÷2＝' + F(H.R(L4 * g, 2), 'dec') + '，門 ' + dw + '×2＝' + dw * 2 + '。' + L4 * H4 + '＋' + F(H.R(L4 * g, 2), 'dec') + '－' + dw * 2 + '＝' + F(a, 'dec') + '（平方公尺）。';
          err = [[H.add(L4 * H4, H.R(L4 * g, 2)), '門不用油漆，要扣掉。'], [L4 * H4 + L4 * g - dw * 2, '三角形的面積要 ÷2。'], [L4 * H4 - dw * 2, '上面的三角形也要油漆。']];
          svg = houseSvg(L4, H4, g, q4, [cm(L4, '公尺'), cm(H4, '公尺'), cm(g, '公尺'), [[dx + dw / 2, 2, '門', 0, 20]]], '牆面：長方形上面接三角形，下面有一扇門', [[[[dx, 0], [dx + dw, 0], [dx + dw, 2], [dx, 2]], '#ffffff']]);
        }
        return H.Q(q, why, H.num(a, { suf: suf, err: E(a, err) }), v, { svg: svg });
      } },
      // d3 底、高改變時面積的變化；等積的圖形求高或底（選擇）
      { k: 'scale', d: 3, n: 3, f: function (r, _, i) {
        var m = i % 3, q, why, ans, wrong, show, v, svg;
        if (m === 0) {
          var tri = H.pick(r, [true, false]), b = H.ri(r, 4, 12), h = H.ri(r, 3, 10), mb = H.ri(r, 2, 4), mh = H.ri(r, 1, 3), nm = tri ? '三角形' : '平行四邊形';
          ans = mb * mh; wrong = [mb + mh, mb, mh, mb * mh * 2, H.R(mb * mh, 2), mb * mh + 1]; show = function (x) { return F(x) + ' 倍'; };
          q = '一個' + nm + '底 ' + b + ' 公分、高 ' + h + ' 公分。如果底變成原來的 ' + mb + ' 倍，高' + (mh === 1 ? '不變' : '變成原來的 ' + mh + ' 倍') + '，新的面積是原來的幾倍？';
          var A0 = H.R(b * h, tri ? 2 : 1), A1 = H.R(b * mb * h * mh, tri ? 2 : 1);
          why = '原來：' + b + '×' + h + (tri ? '÷2' : '') + '＝' + F(A0, 'dec') + '；新的：' + b * mb + '×' + h * mh + (tri ? '÷2' : '') + '＝' + F(A1, 'dec') + '。' + F(A1, 'dec') + '÷' + F(A0, 'dec') + '＝' + ans + '，是原來的 ' + ans + ' 倍（底的倍數×高的倍數）。';
          v = { m: 'x', tri: tri, b: b, h: h, mb: mb, mh: mh };
          svg = tri ? triSvg(b, h, H.ri(r, 1, b - 1), [cm(b), cm(h), ''], '', '原來的三角形，底 ' + b + ' 公分，高 ' + h + ' 公分') : paraSvg(b, h, H.ri(r, 1, Math.min(3, b - 1)), [cm(b), cm(h), ''], '原來的平行四邊形，底 ' + b + ' 公分，高 ' + h + ' 公分');
        } else if (m === 1) {
          var b1 = H.ri(r, 4, 15), h1 = H.ri(r, 3, 12);
          ans = 2 * h1; wrong = [h1, H.R(h1, 2), 4 * h1, h1 + 2]; show = function (x) { return F(x, 'dec') + ' 公分'; };
          q = '平行四邊形的底 ' + b1 + ' 公分、高 ' + h1 + ' 公分。有一個三角形的底也是 ' + b1 + ' 公分，面積和這個平行四邊形一樣大。三角形的高是幾公分？';
          why = '平行四邊形面積 ' + b1 + '×' + h1 + '＝' + b1 * h1 + '。三角形 ' + b1 + '×高÷2＝' + b1 * h1 + '，所以 ' + b1 + '×高＝' + 2 * b1 * h1 + '，高＝' + ans + '（公分）。底一樣時，三角形的高要是平行四邊形的 2 倍。';
          v = { m: 'tri', b: b1, h: h1 };
        } else {
          var a2 = H.ri(r, 2, 9), c2 = H.ri(r, a2 + 1, 15), h3 = H.ri(r, 3, 10);
          ans = H.R(a2 + c2, 2); wrong = [a2 + c2, c2, a2, c2 - a2, H.R(a2 * c2, 2)]; show = function (x) { return F(x, 'dec') + ' 公分'; };
          q = '梯形的上底 ' + a2 + ' 公分、下底 ' + c2 + ' 公分、高 ' + h3 + ' 公分。有一個平行四邊形的高也是 ' + h3 + ' 公分，面積和這個梯形一樣大。平行四邊形的底是幾公分？';
          why = '梯形面積 (' + a2 + '＋' + c2 + ')×' + h3 + '÷2＝' + F(H.R((a2 + c2) * h3, 2), 'dec') + '。平行四邊形 底×' + h3 + '＝' + F(H.R((a2 + c2) * h3, 2), 'dec') + '，底＝' + F(H.R((a2 + c2) * h3, 2), 'dec') + '÷' + h3 + '＝' + F(ans, 'dec') + '（公分），剛好是 (上底＋下底)÷2。';
          v = { m: 'trap', a: a2, c: c2, h: h3 };
        }
        return H.Q(q, why, H.mc(ans, wrong, show), v, svg ? { svg: svg } : null);
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
