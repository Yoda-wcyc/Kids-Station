/* 國一 七下 6-3 三視圖（S-7-2）—— C8 章節包（2026-12-03，待課本核對；格式 math/grade/G7_FORMAT.md）。題目全部原創，驗算在 test/mg-verify/g7b14.js（另一種算法：把每一塊積木當成小方塊逐塊投影、暴力列舉高度）。
   積木＝3×3 底盤的高度表 h[r][c]（r 0 後排～2 前排、c 0 左～2 右，每格 0～3 層），格子相連、不懸空、嵌在 3×3×3 裡。
   立體圖：斜角投影（往後＝往右上斜半格），從「前、右、上」看過去；畫面要讓孩子看得懂的題（數方塊、看圖選視圖），每一塊積木都要看得到（照真正的畫法逐點算，露出 ≥ 70／512 才算）。
   視圖的值＝去掉空白邊的方格字串（■ 有、□ 沒有，列由上到下用「／」隔開），選項圖的 aria-label 就是這串字。
   上視圖：從正上方看，圖的下緣＝前面；左視圖：站在左邊看（圖的左邊＝後面）；右視圖：站在右邊看（圖的左邊＝前面）。
   題數：程式題 45（d1 18／d2 18／d3 9）；素養題組由應用題作者 A4 另檔掛（MG.more）。 */
(function (MG) {
  'use strict';
  var H = MG.H, INK = H.INK;
  var NM = ['小安', '阿哲', '小芸', '宇晴', '柏翰', '佳穎', '品妤', '冠宇', '子晴', '承恩', '怡君', '俊傑'];
  var DIRS = { front: '前視圖', top: '上視圖', left: '左視圖', right: '右視圖' };
  var CELLS = []; for (var r0 = 0; r0 < 3; r0++) for (var c0 = 0; c0 < 3; c0++) CELLS.push([r0, c0]);
  var sum = function (h) { return h.reduce(function (s, row) { return s + row.reduce(function (a, b) { return a + b; }, 0); }, 0); };
  var cellsOf = function (h) { return CELLS.filter(function (p) { return h[p[0]][p[1]] > 0; }).length; };

  // ---------- 隨機堆法：o＝{k:[最少格, 最多格], hm:最高層, tot:[最少塊, 最多塊], vis:每塊都看得到, ok:其他條件} ----------
  function stack(r, o) {
    for (var t = 0; t < 400; t++) {
      var k = H.ri(r, o.k[0], o.k[1]), h = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], s = H.pick(r, CELLS), got = [s];
      h[s[0]][s[1]] = 1;
      while (got.length < k) {   // 一格一格往旁邊長（格子一定相連）
        var nb = [];
        got.forEach(function (p) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var a = p[0] + d[0], b = p[1] + d[1]; if (a >= 0 && a < 3 && b >= 0 && b < 3 && !h[a][b]) nb.push([a, b]); }); });
        var q = H.pick(r, nb); h[q[0]][q[1]] = 1; got.push(q);
      }
      got.forEach(function (p) { h[p[0]][p[1]] = H.ri(r, 1, o.hm); });
      var tot = sum(h);
      if (tot < o.tot[0] || tot > o.tot[1]) continue;
      if (o.vis && !allSeen(h)) continue;
      if (o.ok && !o.ok(h)) continue;
      return h;
    }
    return null;
  }

  // ---------- 視圖（用每一直排的最高層）----------
  function img(h, dir) {
    var rows = [], z, p, q;
    if (dir === 'top') { for (var r = 0; r < 3; r++) rows.push(h[r].map(function (x) { return x ? 1 : 0; })); return rows; }
    for (z = 2; z >= 0; z--) {
      var row = [];
      for (p = 0; p < 3; p++) { var m = 0; for (q = 0; q < 3; q++) m = Math.max(m, dir === 'front' ? h[q][p] : h[dir === 'left' ? p : 2 - p][q]); row.push(m > z ? 1 : 0); }
      rows.push(row);
    }
    return rows;
  }
  function key(rows) {   // 去掉空白的列和行 → '■□／■■'
    rows = rows.filter(function (row) { return row.some(Boolean); });
    if (!rows.length) return '';
    var cols = rows[0].map(function (x, j) { return rows.some(function (row) { return row[j]; }); });
    return rows.map(function (row) { return row.filter(function (x, j) { return cols[j]; }).map(function (x) { return x ? '■' : '□'; }).join(''); }).join('／');
  }
  var view = function (h, dir) { return key(img(h, dir)); };
  var unkey = function (k) { return k.split('／').map(function (row) { return row.split('').map(function (ch) { return ch === '■' ? 1 : 0; }); }); };
  var mirror = function (k) { return k.split('／').map(function (row) { return row.split('').reverse().join(''); }).join('／'); };
  var flipV = function (k) { return k.split('／').reverse().join('／'); };
  var nsq = function (k) { return (k.match(/■/g) || []).length; };
  // 少看一層／少一排（viewn 的錯圖）
  function fewer(k, top) {
    var g = unkey(k), out = [], j, i;
    if (top) {   // 上視圖：少畫一格
      for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) if (g[i][j]) { var t = g.map(function (row) { return row.slice(); }); t[i][j] = 0; out.push(key(t)); }
    } else {     // 前／左右視圖：某一直排少一層、或少畫最旁邊一排
      for (j = 0; j < g[0].length; j++) { var t2 = g.map(function (row) { return row.slice(); }); for (i = 0; i < t2.length; i++) if (t2[i][j]) { t2[i][j] = 0; break; } out.push(key(t2)); }
      if (g[0].length > 1) { out.push(key(g.map(function (row) { return row.slice(1); }))); out.push(key(g.map(function (row) { return row.slice(0, -1); }))); }
    }
    return out.filter(function (x) { return x && x !== k; });
  }

  // ---------- 畫圖 ----------
  var S3 = 30;
  function cubes(h) {   // [x 左右, y 前後（0 前）, z 上下]，照「離眼睛遠 → 近」排好（先畫的會被後畫的蓋住）
    var cs = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) for (var z = 0; z < h[r][c]; z++) cs.push([c, 2 - r, z]);
    var dep = function (p) { return -0.5 * p[0] + p[1] - 0.5 * p[2]; };
    return cs.sort(function (a, b) { return dep(b) - dep(a); });
  }
  function faces(c) {
    var x = c[0], y = c[1], z = c[2];
    return [[[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]],               // 前
      [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]],      // 上
      [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]]];     // 右
  }
  var proj = function (p, S, ox, oy) { return [ox + S * (p[0] + 0.5 * p[1]), oy - S * (p[2] + 0.5 * p[1])]; };
  // 每一塊都看得到：照畫的順序把每個面塗進小畫布，最後數每一塊露出幾點
  function allSeen(h) {
    var S = 16, W = 80, own = new Array(W * W), cs = cubes(h), cnt = cs.map(function () { return 0; });
    cs.forEach(function (c, id) {
      faces(c).forEach(function (f) {
        var P = f.map(function (p) { return proj(p, S, 4, 76); }), xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
        for (var py = Math.floor(Math.min.apply(null, ys)); py < Math.ceil(Math.max.apply(null, ys)); py++) for (var px = Math.floor(Math.min.apply(null, xs)); px < Math.ceil(Math.max.apply(null, xs)); px++) {
          var X = px + 0.5, Y = py + 0.5, pos = 0, neg = 0;
          for (var i = 0; i < 4; i++) { var a = P[i], b = P[(i + 1) % 4], cr = (b[0] - a[0]) * (Y - a[1]) - (b[1] - a[1]) * (X - a[0]); if (cr > 0) pos++; else if (cr < 0) neg++; }
          if (!(pos && neg) && px >= 0 && py >= 0 && px < W && py < W) own[py * W + px] = id;
        }
      });
    });
    own.forEach(function (id) { if (id != null) cnt[id]++; });
    return cnt.every(function (n) { return n >= 70; });
  }
  var pts = function (P) { return P.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); };
  function iso(h, label) {
    var S = S3, ox = 30, oy = 22 + S * 4.5, b = '', i, F = function (p) { return proj(p, S, ox, oy); };
    for (i = 0; i <= 3; i++) {   // 底盤 3×3 淡格線
      b += '<line x1="' + F([i, 0, 0])[0].toFixed(1) + '" y1="' + F([i, 0, 0])[1].toFixed(1) + '" x2="' + F([i, 3, 0])[0].toFixed(1) + '" y2="' + F([i, 3, 0])[1].toFixed(1) + '" stroke="#cfd8e3" stroke-width="1.5"/>';
      b += '<line x1="' + F([0, i, 0])[0].toFixed(1) + '" y1="' + F([0, i, 0])[1].toFixed(1) + '" x2="' + F([3, i, 0])[0].toFixed(1) + '" y2="' + F([3, i, 0])[1].toFixed(1) + '" stroke="#cfd8e3" stroke-width="1.5"/>';
    }
    var fill = ['#ffd8a8', '#fff4e6', '#f4a261'];
    cubes(h).forEach(function (c) { faces(c).forEach(function (f, k) { b += '<polygon points="' + pts(f.map(F)) + '" fill="' + fill[k] + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>'; }); });
    var fr = F([1.5, 0, 0]), lf = F([0, 1.5, 0]), rt = F([3, 1.5, 0]);
    b += H.txt(fr[0], fr[1] + 24, '前', { fs: 15, c: '#1864ab' }) + H.txt(lf[0] - 12, lf[1] + 6, '左', { fs: 15, c: '#1864ab', a: 'end' }) + H.txt(rt[0] + 12, rt[1] + 6, '右', { fs: 15, c: '#1864ab', a: 'start' });
    return H.svg(Math.ceil(ox + S * 4.5 + 40), Math.ceil(oy + 34), b, label || '正方體積木堆成的立體圖');
  }
  // 視圖（方格），aria-label＝方格字串
  function vsvg(k, cap) {
    var g = unkey(k), s = 26, top = cap ? 26 : 6, w = Math.max(g[0].length * s + 12, cap ? 90 : 0), x0 = (w - g[0].length * s) / 2, b = cap ? H.txt(w / 2, 18, cap, { fs: 14 }) : '';
    g.forEach(function (row, i) { row.forEach(function (v, j) { if (v) b += '<rect x="' + (x0 + j * s) + '" y="' + (top + i * s) + '" width="' + s + '" height="' + s + '" fill="#d6ecff" stroke="' + INK + '" stroke-width="2"/>'; }); });
    return H.svg(w, top + g.length * s + 6, b, k);
  }
  var show = function (k) { return vsvg(k); };
  // 前視圖＋上視圖（直排對齊；上視圖畫在前視圖下面，下緣是前面）
  function fronttop(h) {
    var s = 26, F = [0, 1, 2].map(function (c) { return Math.max(h[0][c], h[1][c], h[2][c]); }), cs = [0, 1, 2].filter(function (c) { return F[c]; }), rs = [0, 1, 2].filter(function (r) { return h[r].some(Boolean); });
    var mh = Math.max.apply(null, F), w = cs.length * s, x0 = 110, y0 = 12, y1 = y0 + mh * s + 34, b = H.txt(x0 - 14, y0 + mh * s / 2 + 5, '前視圖', { fs: 14, a: 'end' }) + H.txt(x0 - 14, y1 + rs.length * s / 2 + 5, '上視圖', { fs: 14, a: 'end' });
    cs.forEach(function (c, j) { for (var z = 0; z < F[c]; z++) b += '<rect x="' + (x0 + j * s) + '" y="' + (y0 + (mh - 1 - z) * s) + '" width="' + s + '" height="' + s + '" fill="#d6ecff" stroke="' + INK + '" stroke-width="2"/>'; });
    rs.forEach(function (r, i) { cs.forEach(function (c, j) { if (h[r][c]) b += '<rect x="' + (x0 + j * s) + '" y="' + (y1 + i * s) + '" width="' + s + '" height="' + s + '" fill="#e6fcf5" stroke="' + INK + '" stroke-width="2"/>'; }); });
    b += H.txt(x0 + w / 2, y1 + rs.length * s + 20, '（前）', { fs: 13, c: '#1864ab' });
    return H.svg(x0 + w + 30, y1 + rs.length * s + 28, b, '前視圖和上視圖');
  }
  // 由前視圖＋上視圖推方塊數：每格最多＝那一直排的高度；最少＝每一直排只要一格到最高、其他格各 1 塊
  function maxmin(h) {
    var mx = 0, mn = 0;
    for (var c = 0; c < 3; c++) {
      var F = Math.max(h[0][c], h[1][c], h[2][c]), n = [0, 1, 2].filter(function (r) { return h[r][c]; }).length;
      mx += F * n; if (n) mn += F + n - 1;
    }
    return [mx, mn];
  }
  var hv = function (h) { return h.map(function (row) { return row.slice(); }); };
  var ftv = function (h) { return { F: [0, 1, 2].map(function (c) { return Math.max(h[0][c], h[1][c], h[2][c]); }), T: h.map(function (row) { return row.map(function (x) { return x ? 1 : 0; }); }) }; };

  // 看圖選視圖：dir＝'front'｜'top'｜'left'｜'right'
  function pickView(r, H, i, dir) {
    var h = stack(r, { k: [3, 6], hm: 3, tot: [5, 10], vis: 1, ok: function (h) { return h.some(function (row) { return row.some(function (x) { return x >= 2; }); }); } });
    if (!h) return null;
    var ans = view(h, dir), wrong = [], other = { front: ['left', 'right', 'top'], top: ['front', 'left', 'right'], left: ['front', 'top', 'right'], right: ['front', 'top', 'left'] }[dir];
    if (dir === 'top') { wrong.push([mirror(ans), 'view'], [flipV(ans), 'view']); }
    else wrong.push([mirror(ans), 'view']);
    other.forEach(function (d) { wrong.push([view(h, d), 'view']); });
    fewer(ans, dir === 'top').forEach(function (k) { wrong.push([k, 'viewn']); });
    var o = H.mce(ans, wrong, show); if (!o || o.opts.length !== 4) return null;
    var where = { front: '站在前面看', top: '從正上方往下看（圖的下緣是前面）', left: '站在左邊看', right: '站在右邊看' }[dir];
    return H.Q(NM[i] + '用同樣大小的正方體積木堆出下圖。它的<b>' + DIRS[dir] + '</b>是哪一個？',
      DIRS[dir] + '要' + where + '：' + (dir === 'top' ? '有積木的格子都畫一格。' : '每一直排只看最高的那一疊有幾層。') + (dir === 'left' || dir === 'right' ? '左視圖和右視圖剛好左右相反，不要看反了。' : ''),
      o, { h: hv(h), dir: dir }, { svg: iso(h) });
  }
  // 數方塊（每一塊都看得到）
  function count(r, H, nm, o, d) {
    var h = stack(r, o); if (!h) return null;
    var ans = sum(h), cells = cellsOf(h), fsq = nsq(view(h, 'front'));
    var err = [[cells, '只數了上面看得到的格子；每一疊有幾層都要算進去。', 'cubecnt'], [fsq, '這是從前面看到的正方形個數，後面那幾排也有積木。', 'viewn']].filter(function (x, j, a) { return x[0] !== ans && a.findIndex(function (y) { return y[0] === x[0]; }) === j; });
    if (!err.length) return null;
    return H.Q(NM[nm] + '用同樣大小的正方體積木堆出下圖（積木不會懸空，每一塊都看得到）。' + (d === 2 ? '這堆積木一共有幾塊？' : '一共用了幾塊積木？'),
      '照底盤的格子一疊一疊數，每一格疊幾層就算幾塊：' + CELLS.filter(function (p) { return h[p[0]][p[1]]; }).map(function (p) { return h[p[0]][p[1]]; }).join('＋') + '＝<b>' + ans + '</b> 塊。',
      H.num(ans, { suf: '塊', err: err }), { h: hv(h) }, { svg: iso(h) });
  }

  MG.unit({
    id: 'g7b14', pending: '待課本核對', e0: 'view',
    cards: (function () {
      var ex = [[3, 1, 0], [2, 1, 0], [1, 0, 0]];
      return [
        { t: '三視圖：從前面、上面、右邊（有的題目改看左邊）三個方向看立體，把看到的形狀畫成正方形格子。',
          ex: '下面這堆積木：<b>前視圖</b>是「左邊一排 3 層、右邊一排 1 層」；<b>上視圖</b>看得到 5 格；<b>右視圖</b>由左到右（前 → 後）是 1 層、2 層、3 層。',
          why: '一張立體圖很難看出每一塊在哪裡，分成三個方向各畫一張平面圖，就能把立體「說清楚」。',
          svg: iso(ex, '例題的積木') + vsvg(view(ex, 'front'), '前視圖') + vsvg(view(ex, 'top'), '上視圖') + vsvg(view(ex, 'right'), '右視圖') },
        { t: '前視圖、右（左）視圖：每一直排只看最高的那一疊有幾層。',
          ex: '前視圖的左邊那一排，前、中、後三疊高 1、2、3 層 → 站在前面只看得到最高的 <b>3</b> 層（矮的被擋住，不會多畫）。',
          why: '從一個方向看過去，同一直排前後好幾疊會疊在一起，看到的高度就是最高的那一疊。' },
        { t: '上視圖：從正上方往下看，有積木的格子都畫一格，圖的下緣是「前面」；左視圖和右視圖剛好左右相反。',
          ex: '右視圖：站在右邊看，圖的<b>左邊是前面</b>、右邊是後面；左視圖：站在左邊看，圖的<b>左邊是後面</b>。所以右視圖左右翻過來就是左視圖。',
          why: '想像自己真的走到那個方向、面向積木：你的左手邊和右手邊就是畫在圖上的左右。' },
        { t: '由前視圖＋上視圖推方塊數：上視圖決定「哪幾格有積木」，前視圖決定「每一直排最高幾層」。',
          ex: '上視圖左右兩直排各有 2 格，前視圖左排 2 層、右排 3 層：<br>最多＝每格都疊到最高：2×2＋3×2＝<b>10</b> 塊；<br>最少＝每一直排只要一格疊到最高，其他格各 1 塊：(2＋1)＋(3＋1)＝<b>7</b> 塊。',
          why: '前視圖只說「最高幾層」，沒說每一格都那麼高，所以塊數會落在一個範圍裡，最多和最少之間的數都做得出來。' }
      ];
    })(),
    learn: [{ widget: 'cubes' }],
    gens: [
      // ---------- d1：看圖選視圖、小堆數方塊 ----------
      { k: 'front', d: 1, n: 5, f: function (r, H, i) { return pickView(r, H, i, 'front'); } },
      { k: 'top', d: 1, n: 4, f: function (r, H, i) { return pickView(r, H, i + 5, 'top'); } },
      { k: 'side', d: 1, n: 5, f: function (r, H, i) { return pickView(r, H, (i + 2) % 12, i % 2 ? 'left' : 'right'); } },   // 右視圖為主（5 題裡 3 題），左視圖當補充
      { k: 'small', d: 1, n: 4, f: function (r, H, i) { return count(r, H, i + 8, { k: [2, 4], hm: 2, tot: [3, 6], vis: 1 }, 1); } },
      // ---------- d2：數方塊、哪個方向看的、視圖有幾格 ----------
      { k: 'count', d: 2, n: 8, f: function (r, H, i) { return count(r, H, i, { k: [3, 6], hm: 3, tot: [6, 12], vis: 1 }, 2); } },   // 名字 0～7（small 用 8～11）
      { k: 'dir', d: 2, n: 6, f: function (r, H, i) {
        var h = stack(r, { k: [3, 6], hm: 3, tot: [5, 10], vis: 1 }); if (!h) return null;
        var ds = ['front', 'top', 'left', 'right'], d = ds[i % 4], k = view(h, d);
        if (ds.some(function (x) { return x !== d && view(h, x) === k; })) return null;   // 只有一個方向看得到這張圖
        return H.Q(NM[(i + 6) % 12] + '用正方體積木堆出下面的立體。下面的方格圖是從哪一個方向看到的視圖？',
          '把四個方向都想一遍：只有' + { front: '站在前面看', top: '從正上方看（下緣是前面）', left: '站在左邊看', right: '站在右邊看' }[d] + '，才會看到這個形狀，所以是<b>' + DIRS[d] + '</b>。',
          H.mce(DIRS[d], ds.filter(function (x) { return x !== d; }).map(function (x) { return [DIRS[x], 'view']; })), { h: hv(h), shown: k }, { svg: iso(h) + vsvg(k, '這個視圖') });
      } },
      { k: 'sq', d: 2, n: 4, f: function (r, H, i) {
        var h = stack(r, { k: [3, 6], hm: 3, tot: [6, 11], vis: 1 }); if (!h) return null;
        var d = ['front', 'top', 'left', 'right'][i], ans = nsq(view(h, d)), alt = nsq(view(h, d === 'top' ? 'front' : 'top')), tot = sum(h);
        var err = [[tot, '這是積木的總塊數；視圖只畫看得到的面，被擋住的不畫。', 'viewn'], [alt, '這是' + DIRS[d === 'top' ? 'front' : 'top'] + '的格數，方向看錯了。', 'view']].filter(function (x, j, a) { return x[0] !== ans && a.findIndex(function (y) { return y[0] === x[0]; }) === j; });
        if (!err.length) return null;
        return H.Q(NM[(i + 3) % 12] + '用正方體積木堆出下圖。把它的<b>' + DIRS[d] + '</b>畫出來，一共要畫幾個正方形？',
          '先畫出' + DIRS[d] + '：' + (d === 'top' ? '有積木的格子都畫一格' : '每一直排畫最高那一疊的層數') + '，數一數共 <b>' + ans + '</b> 個正方形。',
          H.num(ans, { suf: '個', err: err }), { h: hv(h), dir: d }, { svg: iso(h) });
      } },
      // ---------- d3：由前視圖＋上視圖推最多、最少 ----------
      { k: 'most', d: 3, n: 3, f: function (r, H, i) {
        var h = stack(r, { k: [3, 6], hm: 3, tot: [4, 14], ok: function (h) { var m = maxmin(h); return m[0] - m[1] >= 2; } }); if (!h) return null;
        var m = maxmin(h), F = ftv(h).F;
        return H.Q(NM[(i + 1) % 12] + '用正方體積木堆了一堆（不懸空），下圖是它的前視圖和上視圖。這堆積木<b>最多</b>可能有幾塊？',
          '上視圖的每一格都疊到那一直排的最高層數：' + [0, 1, 2].filter(function (c) { return F[c]; }).map(function (c) { return F[c] + '×' + [0, 1, 2].filter(function (r) { return h[r][c]; }).length; }).join('＋') + '＝<b>' + m[0] + '</b> 塊。',
          H.num(m[0], { suf: '塊', err: [[m[1], '這是最少的塊數；最多要讓每一格都疊到最高。', 'cubecnt'], [cellsOf(h), '上視圖的格子只是位置，每一格還可以疊好幾層。', 'cubecnt']].filter(function (x) { return x[0] !== m[0]; }) }), ftv(h), { svg: fronttop(h) });
      } },
      { k: 'least', d: 3, n: 3, f: function (r, H, i) {
        var h = stack(r, { k: [3, 6], hm: 3, tot: [4, 14], ok: function (h) { var m = maxmin(h); return m[0] - m[1] >= 2; } }); if (!h) return null;
        var m = maxmin(h), F = ftv(h).F, sF = F.reduce(function (a, b) { return a + b; }, 0);
        return H.Q(NM[(i + 8) % 12] + '用正方體積木堆了一堆（不懸空），下圖是它的前視圖和上視圖。這堆積木<b>最少</b>可能有幾塊？',
          '每一直排只要有一格疊到最高，其他有積木的格子各放 1 塊：' + [0, 1, 2].filter(function (c) { return F[c]; }).map(function (c) { return '(' + F[c] + '＋' + ([0, 1, 2].filter(function (r) { return h[r][c]; }).length - 1) + ')'; }).join('＋') + '＝<b>' + m[1] + '</b> 塊。',
          H.num(m[1], { suf: '塊', err: [[m[0], '這是最多的塊數；最少時其他格只要放 1 塊。', 'cubecnt'], [sF, '上視圖裡其他有積木的格子，每格至少還有 1 塊。', 'cubecnt']].filter(function (x, j, a) { return x[0] !== m[1] && a.findIndex(function (y) { return y[0] === x[0]; }) === j; }) }), ftv(h), { svg: fronttop(h) });
      } },
      { k: 'can', d: 3, n: 3, f: function (r, H, i) {
        var h = stack(r, { k: [3, 6], hm: 3, tot: [4, 14], ok: function (h) { var m = maxmin(h); return m[0] - m[1] >= 1 && m[1] >= 4; } }); if (!h) return null;
        var m = maxmin(h), ans = H.ri(r, m[1], m[0]);
        return H.Q(NM[(i + 10) % 12] + '用正方體積木堆了一堆（不懸空），下圖是它的前視圖和上視圖。這堆積木的塊數<b>可能</b>是多少？',
          '最少 ' + m[1] + ' 塊（每一直排只有一格疊到最高）、最多 ' + m[0] + ' 塊（每格都疊到最高），中間的數都做得到，所以是 <b>' + ans + '</b> 塊。',
          H.mce(ans, [[m[1] - 1, 'cubecnt'], [m[0] + 1, 'cubecnt'], [m[0] + 2, 'cubecnt'], [m[1] - 2, 'cubecnt']].filter(function (x) { return x[0] > 0; }), function (x) { return x + ' 塊'; }), ftv(h), { svg: fronttop(h) });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
