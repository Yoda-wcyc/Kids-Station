/* 五上 單元十 柱體、錐體和球（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a10.js。
   圖：立體用斜投影簡圖（看不到的邊畫虛線），圖不照比例；角柱、角錐的底面是正 n 邊形。
   正方體展開圖的格子記成 [列, 行]（v.cells＝[列, 行, 字]），驗算檔把格子實際「滾」成正方體再比對。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, fr = H.fr;
  var NUM = ['', '', '', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  // 立體的名字：f＝'p' 角柱、'y' 角錐、'c' 圓柱、'k' 圓錐、's' 球
  function nm(f, n) { return f === 'p' ? NUM[n] + '角柱' : f === 'y' ? NUM[n] + '角錐' : f === 'c' ? '圓柱' : f === 'k' ? '圓錐' : '球'; }
  // n 邊形的名字（三邊形習慣叫三角形）
  function gon(n) { return n === 3 ? '三角形' : NUM[n] + '邊形'; }
  // n 角柱／n 角錐的面、邊、頂點個數
  function cnt(f, n) { return f === 'p' ? { F: n + 2, E: 3 * n, V: 2 * n } : { F: n + 1, E: 2 * n, V: n + 1 }; }
  // 錯答提示：去掉跟正解一樣的、重複的、不是正整數的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { if (typeof e[0] === 'number' && (Math.floor(e[0]) !== e[0] || e[0] <= 0)) return false; var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 容易跟它搞混的名字（選擇題錯答）
  function nbrs(f, n) {
    if (f === 'p' || f === 'y') return [nm(f === 'p' ? 'y' : 'p', n), nm(f, n + 1), n > 3 ? nm(f, n - 1) : nm(f, n + 2), f === 'p' ? '圓柱' : '圓錐'];
    return { c: ['圓錐', '四角柱', '球', '三角柱'], k: ['圓柱', '三角錐', '四角錐', '球'], s: ['圓柱', '圓錐', '圓形'] }[f];
  }

  // ---- 圖 ----
  var f2 = function (x) { return x.toFixed(1); };
  var SK = 'stroke="' + H.INK + '" stroke-width="2.5"', DS = SK + ' stroke-dasharray="6 5"';
  // 線段（dash＝看不到的邊畫虛線）
  function ln(p, q, dash) { return '<line x1="' + f2(p[0]) + '" y1="' + f2(p[1]) + '" x2="' + f2(q[0]) + '" y2="' + f2(q[1]) + '" ' + (dash ? DS : SK) + '/>'; }
  // 多邊形（展開圖的一個面）
  function poly(ps, fill) { return '<polygon points="' + ps.map(function (p) { return f2(p[0]) + ',' + f2(p[1]); }).join(' ') + '" fill="' + (fill || '#d6ecff') + '" stroke="' + H.INK + '" stroke-width="2"/>'; }
  // 立體斜投影簡圖：底面正 n 邊形的頂點壓扁在橢圓上；面朝前的側面才看得到，其他邊畫虛線
  function solid(f, n, label, extra) {
    var cx = 120, yb = 160, R = 80, Ry = 26, Ht = 110, b = '', k;
    var half = function (y, ry, sweep, dash) { return '<path d="M' + (cx - R) + ' ' + y + ' A' + R + ' ' + ry + ' 0 0 ' + sweep + ' ' + (cx + R) + ' ' + y + '" fill="none" ' + (dash ? DS : SK) + '/>'; };
    if (f === 's') {
      b = '<circle cx="' + cx + '" cy="100" r="80" fill="#eef6ff" ' + SK + '/>' + half(100, 22, 0) + half(100, 22, 1, true) + '<circle cx="' + cx + '" cy="100" r="4" fill="' + H.INK + '"/>';
    } else if (f === 'c') {
      b = half(yb, Ry, 0) + half(yb, Ry, 1, true) + '<ellipse cx="' + cx + '" cy="' + (yb - Ht) + '" rx="' + R + '" ry="' + Ry + '" fill="#eef6ff" ' + SK + '/>' + ln([cx - R, yb], [cx - R, yb - Ht]) + ln([cx + R, yb], [cx + R, yb - Ht]);
    } else if (f === 'k') {
      b = half(yb, Ry, 0) + half(yb, Ry, 1, true) + ln([cx - R, yb], [cx, yb - Ht - 20]) + ln([cx + R, yb], [cx, yb - Ht - 20]);
    } else {
      // off：奇數邊頂點朝正前方、偶數邊頂點朝左右再轉一點點，側面才不會側對著看成一條線、前後的直邊也不會疊在一起
      var P = [], T = [], vis = [], off = n % 2 ? Math.PI / 2 : 0.8 / n, ap = [cx, yb - Ht - 20];
      for (k = 0; k < n; k++) {
        var t = off + 2 * Math.PI * k / n; P.push([cx + R * Math.cos(t), yb + Ry * Math.sin(t)]); T.push([P[k][0], P[k][1] - Ht]);
        vis.push(Math.sin(off + 2 * Math.PI * (k + 0.5) / n) > 0);   // 第 k 個側面朝前（看得到）
      }
      if (f === 'p') b += '<polygon points="' + T.map(function (p) { return f2(p[0]) + ',' + f2(p[1]); }).join(' ') + '" fill="#eef6ff" stroke="none"/>';
      for (k = 0; k < n; k++) {
        var k1 = (k + 1) % n, side = vis[k] || vis[(k + n - 1) % n];
        b += ln(P[k], P[k1], !vis[k]) + (f === 'p' ? ln(T[k], T[k1]) + ln(P[k], T[k], !side) : ln(P[k], ap, !side));
      }
    }
    return H.svg(240, 200, b + (extra || ''), label || '立體圖形');
  }
  // 立體的展開圖：角柱＝n 個長方形一排＋上下各一個底面；角錐＝底面四周接 n 個三角形；圓柱＝長方形＋2 個圓；圓錐＝扇形＋1 個圓
  function solidNet(f, n) {
    var b = '', W, Hh, i;
    if (f === 'p') {
      var a = n <= 4 ? 56 : 44, h = 70, x0 = 20, th = 2 * Math.PI / n, j = Math.floor((n - 1) / 2);
      var g = function (sx, sy, dir) { var ps = [[sx, sy]]; for (var m = 0; m < n - 1; m++) ps.push([ps[m][0] + a * Math.cos(m * th), ps[m][1] + dir * a * Math.sin(m * th)]); return ps; };
      var ht = -Math.min.apply(null, g(0, 0, -1).map(function (p) { return p[1]; })), y0 = 16 + ht;
      for (i = 0; i < n; i++) b += poly([[x0 + i * a, y0], [x0 + (i + 1) * a, y0], [x0 + (i + 1) * a, y0 + h], [x0 + i * a, y0 + h]]);
      b += poly(g(x0 + j * a, y0, -1), '#eef6ff') + poly(g(x0 + j * a, y0 + h, 1), '#eef6ff');
      W = 2 * x0 + n * a; Hh = y0 + h + ht + 16;
    } else if (f === 'y') {
      var s = 50, Rp = s / (2 * Math.sin(Math.PI / n)), apo = Rp * Math.cos(Math.PI / n), t = 62, c = apo + t + 14, V = [];
      for (i = 0; i < n; i++) { var an = -Math.PI / 2 + Math.PI / n + 2 * Math.PI * i / n; V.push([c + Rp * Math.cos(an), c + Rp * Math.sin(an)]); }
      b += poly(V, '#eef6ff');
      for (i = 0; i < n; i++) {
        var A = V[i], B = V[(i + 1) % n], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dl = Math.sqrt((mx - c) * (mx - c) + (my - c) * (my - c));
        b += poly([A, B, [mx + (mx - c) / dl * t, my + (my - c) / dl * t]]);
      }
      W = Hh = 2 * c;
    } else if (f === 'c') {
      b = poly([[20, 68], [170, 68], [170, 138], [20, 138]]) + '<circle cx="95" cy="44" r="24" fill="#eef6ff" stroke="' + H.INK + '" stroke-width="2"/><circle cx="95" cy="162" r="24" fill="#eef6ff" stroke="' + H.INK + '" stroke-width="2"/>';
      W = 190; Hh = 200;
    } else {
      var L = 100, a1 = Math.PI / 8, a2 = Math.PI * 7 / 8, p1 = [110 + L * Math.cos(a1), 30 + L * Math.sin(a1)], p2 = [110 + L * Math.cos(a2), 30 + L * Math.sin(a2)];
      b = '<path d="M110 30 L' + f2(p1[0]) + ' ' + f2(p1[1]) + ' A' + L + ' ' + L + ' 0 0 1 ' + f2(p2[0]) + ' ' + f2(p2[1]) + ' Z" fill="#d6ecff" stroke="' + H.INK + '" stroke-width="2"/><circle cx="110" cy="167.5" r="37.5" fill="#eef6ff" stroke="' + H.INK + '" stroke-width="2"/>';
      W = 220; Hh = 220;
    }
    return H.svg(Math.ceil(W), Math.ceil(Hh), b, '展開圖');
  }
  // 球的重點卡圖：球心、半徑、直徑
  var BALL = solid('s', 0, '球：球心、半徑、直徑', '<line x1="40" y1="100" x2="200" y2="100" stroke="#d9480f" stroke-width="3"/>' + H.txt(160, 92, '半徑', { fs: 14, c: '#d9480f' }) + H.txt(120, 122, '球心', { fs: 14 }) + H.txt(120, 196, '直徑＝半徑×2', { fs: 14, c: '#d9480f' }));

  // ---- 正方體展開圖 ----
  var LAB = ['甲', '乙', '丙', '丁', '戊', '己'];
  // 11 種正方體展開圖：[格子, 相對的兩格（索引）]
  var NETS = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]].map(function (ab) {   // 1-4-1：[上, 中1, 中2, 中3, 中4, 下]
    return [[[0, ab[0]], [1, 0], [1, 1], [1, 2], [1, 3], [2, ab[1]]], [[0, 5], [1, 3], [2, 4]]];
  }).concat([1, 2, 3].map(function (k) {   // 2-3-1
    return [[[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, k]], [[0, 3], [1, 5], [2, 4]]];
  }), [
    [[[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], [[0, 3], [1, 4], [2, 5]]],   // 2-2-2 階梯
    [[[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]], [[0, 2], [1, 4], [3, 5]]]    // 3-3
  ]);
  // 6 個正方形但摺不成正方體的圖（田字、一排 5 格、兩面疊在一起）
  var NON = [
    [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [1, 3]], [[0, 0], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3]], [[0, 0], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3]],
    [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], [[0, 2], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]],
    [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [1, 3]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3]], [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [0, 3]]
  ];
  // 格子轉 rot 次 90°、要不要左右翻，再移到左上角（格子順序不變）
  function turn(cells, rot, flip) {
    var cs = cells.map(function (c) { var r = c[0], q = flip ? -c[1] : c[1]; for (var i = 0; i < rot; i++) { var t = r; r = q; q = -t; } return [r, q]; });
    var r0 = Math.min.apply(null, cs.map(function (c) { return c[0]; })), c0 = Math.min.apply(null, cs.map(function (c) { return c[1]; }));
    return cs.map(function (c) { return [c[0] - r0, c[1] - c0]; });
  }
  // 格子 → 字串（選項的值）；字串 → 格子
  function key(cells) { return cells.map(function (c) { return c[0] + ',' + c[1]; }).sort().join(';'); }
  function unkey(s) { return s.split(';').map(function (x) { return x.split(',').map(Number); }); }
  // 畫正方體展開圖；labs＝每格的字（選項圖不寫字）
  function cubeNet(cells, labs, label) {
    var cs = labs ? 44 : 30, mr = 0, mc = 0, b = '';
    cells.forEach(function (c, i) {
      mr = Math.max(mr, c[0]); mc = Math.max(mc, c[1]);
      b += '<rect x="' + (10 + c[1] * cs) + '" y="' + (10 + c[0] * cs) + '" width="' + cs + '" height="' + cs + '" fill="#d6ecff" stroke="' + H.INK + '" stroke-width="2"/>' + (labs ? H.txt(10 + c[1] * cs + cs / 2, 10 + c[0] * cs + cs / 2 + 7, labs[i], { fs: 18 }) : '');
    });
    return H.svg(20 + (mc + 1) * cs, 20 + (mr + 1) * cs, b, label || '正方體展開圖');
  }
  // 選項圖：aria 寫每一排塗了第幾格（只描述位置，不透露能不能摺）
  function netShow(s) {
    var cells = unkey(s), rows = [];
    cells.forEach(function (c) { (rows[c[0]] = rows[c[0]] || []).push(c[1] + 1); });
    return cubeNet(cells, null, '圖：' + rows.map(function (cs, i) { return '第' + (i + 1) + '排第' + cs.sort().join('、') + '格'; }).join('；'));
  }
  // 摺不成的原因：田字、一排 5 格，或把格子滾成正方體、找出跑到同一面的兩格（F＝[底面, 往右, 往下] 的方向，相反面＝負號）
  function whyNot(cells) {
    var at = {}, seen = {}, hit = null, m = 0; cells.forEach(function (c) { at[c] = 1; });
    if (cells.some(function (c) { return at[[c[0] + 1, c[1]]] && at[[c[0], c[1] + 1]] && at[[c[0] + 1, c[1] + 1]]; })) return '有 4 格排成「田」字';
    cells.forEach(function (c) { m = Math.max(m, c[0], c[1]); }); if (m > 3) return '有一排 5 格，繞一圈只要 4 格，第 5 格會疊到第 1 格';
    (function roll(c, F) {
      if (!at[c]) return; at[c] = 0;
      if (seen[F[0]]) hit = [seen[F[0]], c]; seen[F[0]] = c;
      roll([c[0], c[1] + 1], [F[1], -F[0], F[2]]); roll([c[0], c[1] - 1], [-F[1], F[0], F[2]]); roll([c[0] + 1, c[1]], [F[2], F[1], -F[0]]); roll([c[0] - 1, c[1]], [-F[2], F[1], F[0]]);
    })(cells[0], [1, 2, 3]);
    return hit.sort().map(function (c) { return '第 ' + (c[0] + 1) + ' 排第 ' + (c[1] + 1) + ' 格'; }).join('和') + '摺起來會疊在同一面';
  }
  // 隨機挑一張正方體展開圖、隨機轉向、6 格隨機寫上甲～己；回 {cells, labs, opp(索引)}
  function labeledNet(r) {
    var N = H.pick(r, NETS);
    return { cells: turn(N[0], H.ri(r, 0, 3), H.ri(r, 0, 1)), labs: H.shuffle(LAB, r), opp: function (i) { var p = N[1].filter(function (x) { return x.indexOf(i) >= 0; })[0]; return p[0] === i ? p[1] : p[0]; } };
  }
  var face = function (x) { return x + '面'; };

  // ---- 性質判斷的句子（prop）----
  var UNIT = { F: '個面', E: '條邊', V: '個頂點' };
  // 一句話：{t:'num'|'rel'|'shape', …, s:句子, ok:對不對}
  function stmt(r) {
    var f = H.pick(r, ['p', 'y']), n = H.ri(r, 3, 10), m = H.ri(r, 0, 2), c = cnt(f, n), o;
    if (m === 0) {
      var p = H.pick(r, ['F', 'E', 'V']), wr = f === 'p' ? { F: [n + 1, n], E: [2 * n, n + 2], V: [n, n + 1] }[p] : { F: [n + 2, n], E: [3 * n, n], V: [n, n + 2] }[p];
      var val = H.ri(r, 0, 1) ? c[p] : H.pick(r, wr.filter(function (x) { return x !== c[p]; }));
      o = { t: 'num', f: f, n: n, p: p, val: val, s: nm(f, n) + '有 ' + val + ' ' + UNIT[p], ok: val === c[p] };
    } else if (m === 1) {
      var R5 = f === 'p' ? [['base', 'par', true], ['side', 'perp', true], ['side', 'par', false], ['base', 'perp', false]] : [['side', 'perp', false], ['side', 'par', false]], x = H.pick(r, R5);
      o = { t: 'rel', f: f, n: n, a: x[0], rel: x[1], ok: x[2], s: nm(f, n) + (x[0] === 'base' ? '的兩個底面' : '的每個側面都和底面') + '互相' + (x[1] === 'par' ? '平行' : '垂直') };
    } else {
      var sh = H.pick(r, ['長方形', '三角形']);
      o = { t: 'shape', f: f, n: n, sh: sh, ok: sh === (f === 'p' ? '長方形' : '三角形'), s: nm(f, n) + '的側面都是' + sh };
    }
    return o;
  }

  MG.unit({
    id: 'g5a10', pending: '待課本核對',
    cards: [
      { t: '有兩個一樣大、互相平行的底面，側面是長方形的立體叫「角柱」；只有一個底面，側面是三角形、往上尖尖聚在一個頂點的叫「角錐」。底面是幾邊形就叫幾角柱、幾角錐；底面是圓形的叫圓柱、圓錐。',
        ex: '底面是五邊形的角柱叫<b>五角柱</b>；底面是三角形的角錐叫<b>三角錐</b>。長方體、正方體的底面是四邊形，所以也是<b>四角柱</b>。柱體和錐體以外，還有圓滾滾的<b>球</b>。',
        why: '看「底面」的形狀取名字最清楚：柱體上下一樣粗，錐體越往上越尖。', svg: solid('p', 5, '五角柱') },
      { t: '面、邊、頂點：n 角柱有 n＋2 個面、3n 條邊、2n 個頂點；n 角錐有 n＋1 個面、2n 條邊、n＋1 個頂點。',
        ex: '六角柱：面 6＋2＝<b>8 個</b>、邊 6×3＝<b>18 條</b>、頂點 6×2＝<b>12 個</b>。<br>六角錐：面 6＋1＝<b>7 個</b>、邊 6×2＝<b>12 條</b>、頂點 6＋1＝<b>7 個</b>。',
        why: '角柱：上下兩個底面各有 n 條邊、n 個頂點，再加連接上下的 n 條側邊。角錐：底面有 n 條邊、n 個頂點，再加從尖頂往下的 n 條邊和 1 個尖頂。', svg: solid('y', 6, '六角錐') },
      { t: '正方體、長方體上，相對的兩面互相平行（永遠碰不到）；相鄰的兩面互相垂直。每一面都有 1 個面和它平行、4 個面和它垂直。',
        ex: '長方體的上面：和它平行的是<b>下面</b>；和它垂直的是前、後、左、右，一共 <b>4 個面</b>。',
        why: '相對的面像地板和天花板，距離一直一樣；相鄰的面像地板和牆壁，夾成直角。角柱的兩個底面也互相平行，側面都和底面垂直。', svg: H.box(130, 80, 70, ['', '', ''], { label: '長方體' }) },
      { t: '展開圖：把立體沿著邊剪開攤平。正方體的展開圖一定是 6 個正方形，摺回去每一面都不能疊在一起；角柱的展開圖是 n 個長方形排一排，再加 2 個底面。',
        ex: '下面的展開圖摺成正方體：「甲」面的上下左右接著乙、丙、丁、戊 4 面，剩下沒碰到的「<b>己</b>」面就是甲的對面，和甲平行。',
        why: '摺起來時，碰在一起的面互相垂直；正方體每一面只有 1 個對面，所以四周 4 面以外剩下的那一面就是對面。', svg: cubeNet([[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], ['乙', '丙', '甲', '丁', '己', '戊']) },
      { t: '球的正中心叫「球心」；從球心到球面上任一點的線段叫「半徑」；穿過球心、兩端都在球面上的線段叫「直徑」。直徑＝半徑×2。',
        ex: '半徑 6 公分的球，直徑是 6×2＝<b>12 公分</b>。把它放進剛好裝得下的正方體盒子，盒子的邊長也是 <b>12 公分</b>。',
        why: '直徑可以看成兩條半徑接成一直線，所以是半徑的 2 倍；從任何方向切過球心，切面都是一樣大的圓。', svg: BALL }
    ],
    gens: [
      // d1 看圖說出立體的名字（選擇）
      { k: 'name', d: 1, n: 5, f: function (r) {
        var x = H.pick(r, [['p', 3], ['p', 4], ['p', 5], ['p', 6], ['y', 3], ['y', 4], ['y', 5], ['y', 6], ['c', 0], ['k', 0], ['s', 0]]), f = x[0], n = x[1], a = nm(f, n);
        var why = f === 'p' ? '上下有兩個一樣大的' + gon(n) + '底面，側面是長方形，所以是' + a + '。'
          : f === 'y' ? '底面是' + gon(n) + '，側面是三角形、往上聚成一個尖尖的頂點，所以是' + a + '。'
            : f === 'c' ? '上下兩個底面是一樣大的圓形，側面是彎彎的曲面，所以是圓柱。'
              : f === 'k' ? '底面是一個圓形，往上尖尖聚成一個頂點，所以是圓錐。' : '圓滾滾的，從任何方向看都是圓的，所以是球。';
        return H.Q('下面這個立體圖形叫什麼名字？', why, H.mc(a, H.shuffle(nbrs(f, n), r)), { f: f, n: n }, { svg: solid(f, n) });
      } },
      // d1 底面、側面是什麼形狀（選擇）
      { k: 'elem', d: 1, n: 4, f: function (r) {
        var f = H.pick(r, ['p', 'p', 'y', 'y', 'c', 'k']), n = H.ri(r, 3, 8), part = f === 'c' || f === 'k' ? 'base' : H.pick(r, ['base', 'side']), a, wrong, why;
        if (f === 'c' || f === 'k') { n = 0; a = '圓形'; wrong = ['長方形', '三角形', '扇形', '正方形']; why = (f === 'c' ? '圓柱上下兩個底面' : '圓錐的底面') + '都是圓形。'; }
        else if (part === 'base') { a = gon(n); wrong = [gon(n + 1), n > 3 ? gon(n - 1) : gon(n + 2), '圓形'].concat(n === 4 ? [] : ['長方形']); why = nm(f, n) + '是照底面取名字的：底面是' + a + '，所以叫' + nm(f, n) + '。'; }
        else if (f === 'p') { a = '長方形'; wrong = ['三角形', '圓形', '扇形'].concat(n === 4 ? [] : [gon(n)]); why = '角柱的側面把上下兩個底面連起來，每一個側面都是長方形。'; }
        else { a = '三角形'; wrong = ['長方形', '圓形', '扇形'].concat(n === 3 ? [] : [gon(n)]); why = '角錐的側面從底面的每一條邊往上聚到同一個頂點，每一個側面都是三角形。'; }
        return H.Q(nm(f, n) + '的' + (part === 'base' ? '底面' : '側面') + '是什麼形狀？', why, H.mc(a, H.shuffle(wrong, r)), { f: f, n: n, part: part });
      } },
      // d1 n 角柱／n 角錐有幾個面（填數字）
      { k: 'faces', d: 1, n: 6, f: function (r, _, i) {
        var f = H.pick(r, ['p', 'y']), n = H.ri(r, 3, 10), a = cnt(f, n).F, who = i % 2 ? nm(f, n) : '一個角' + (f === 'p' ? '柱' : '錐') + '的底面是' + gon(n) + '，它';
        var why = f === 'p' ? '角柱有上下 2 個底面，側面有 ' + n + ' 個（底面有幾條邊就有幾個側面）：' + n + '＋2＝' + a + '（個）。'
          : '角錐只有 1 個底面，側面有 ' + n + ' 個（底面有幾條邊就有幾個側面）：' + n + '＋1＝' + a + '（個）。';
        var err = f === 'p' ? [[n + 1, '角柱有上、下 2 個底面，不是 1 個。'], [n, '別忘了加上底面。']] : [[n + 2, '角錐只有 1 個底面，上面是尖尖的頂點。'], [n, '別忘了加上底面。']];
        return H.Q((i % 2 ? who + '有幾個面？' : who + '一共有幾個面？'), why, H.num(a, { suf: '個', err: E(a, err) }), { f: f, n: n });
      } },
      // d1 選出全部的柱體／錐體（列舉）
      { k: 'kind', d: 1, n: 4, f: function (r, _, i) {
        var P = ['三角柱', '四角柱', '五角柱', '六角柱', '八角柱', '長方體', '正方體', '圓柱'], Y = ['三角錐', '四角錐', '五角錐', '六角錐', '八角錐', '圓錐'];
        var col = i % 2 === 0, mine = col ? P : Y, other = (col ? Y : P).concat(['球']), g = H.ri(r, 2, 4);
        var cand = H.shuffle(H.shuffle(mine, r).slice(0, g).concat(H.shuffle(other, r).slice(0, 6 - g)), r);
        return H.Q('下面哪些是' + (col ? '柱體' : '錐體') + '？<b>全部選出來。</b>',
          col ? '柱體有兩個一樣大、互相平行的底面：角柱（長方體、正方體也是四角柱）和圓柱都是柱體；角錐、圓錐、球都不是。'
            : '錐體只有一個底面，往上尖尖聚成一個頂點：角錐和圓錐都是錐體；角柱、圓柱、球都不是。',
          H.set(cand, function (x) { return mine.indexOf(x) >= 0; }), { cand: cand, want: col ? '柱' : '錐' });
      } },
      // d1 球的半徑、直徑（填數字）
      { k: 'ball', d: 1, n: 5, f: function (r, _, i) {
        var m = i % 3, x = H.ri(r, 3, 30), a, q, why, err;
        if (m === 0) {
          a = 2 * x; q = '一顆球的半徑是 ' + x + ' 公分，它的直徑是幾公分？'; why = '直徑是兩條半徑接成一直線：' + x + '×2＝' + a + '（公分）。';
          err = [[x, '直徑穿過球心，是半徑的 2 倍。'], [H.R(x, 2), '半徑×2 才是直徑，不是除以 2。']];
        } else if (m === 1) {
          a = H.R(x, 2); q = '一顆球的直徑是 ' + x + ' 公分，它的半徑是幾公分？'; why = '半徑是直徑的一半：' + x + '÷2＝' + F(a, 'dec') + '（公分）。';
          err = [[2 * x, '半徑比直徑短，是直徑的一半。'], [x, '直徑是半徑的 2 倍，半徑要除以 2。']];
        } else {
          a = H.R(x, 2); q = '一個正方體盒子的邊長是 ' + x + ' 公分，裡面剛好放進一顆球（球碰到盒子的 6 個面）。這顆球的半徑是幾公分？';
          why = '球碰到上下兩面，所以盒子的邊長＝球的直徑＝' + x + ' 公分；半徑是一半：' + x + '÷2＝' + F(a, 'dec') + '（公分）。';
          err = [[x, '盒子的邊長是球的直徑，半徑還要除以 2。'], [2 * x, '盒子的邊長已經是直徑了，半徑要除以 2。']];
        }
        return H.Q(q, why, H.num(a, { suf: '公分', err: E(a, err) }), { m: m, x: x });
      } },
      // d2 n 角柱／n 角錐有幾條邊（含吸管骨架應用）
      { k: 'edges', d: 2, n: 5, f: function (r, _, i) {
        var f = H.pick(r, ['p', 'y']), n = H.ri(r, 3, 10), a = cnt(f, n).E, life = i % 2 === 1, u = life ? '根' : '條';
        var q = life ? '小安用吸管當「邊」、黏土球當「頂點」，做一個' + nm(f, n) + '的骨架。一共要用幾根吸管？' : nm(f, n) + '有幾條邊？';
        var why = f === 'p' ? '上下兩個底面各有 ' + n + ' 條邊，再加連接上下的 ' + n + ' 條側邊：' + n + '×3＝' + a + '（' + u + '）。'
          : '底面有 ' + n + ' 條邊，再加從尖頂往下連到底面每個頂點的 ' + n + ' 條邊：' + n + '×2＝' + a + '（' + u + '）。';
        var err = f === 'p' ? [[2 * n, '只算了上下兩個底面的邊，還有連接上下的側邊。'], [n, '上下底面和側邊都要算。']] : [[3 * n, '角錐只有 1 個底面，邊是「底面的邊＋往上的邊」。'], [n, '還有從尖頂往下的邊。']];
        return H.Q(q, why, H.num(a, { suf: u, err: E(a, err) }), { f: f, n: n });
      } },
      // d2 n 角柱／n 角錐有幾個頂點（含黏土球骨架應用）
      { k: 'verts', d: 2, n: 5, f: function (r, _, i) {
        var f = H.pick(r, ['p', 'y']), n = H.ri(r, 3, 10), a = cnt(f, n).V, life = i % 2 === 1;
        var q = life ? '小安用吸管當「邊」、黏土球當「頂點」，做一個' + nm(f, n) + '的骨架。一共要用幾個黏土球？' : nm(f, n) + '有幾個頂點？';
        var why = f === 'p' ? '上下兩個底面各有 ' + n + ' 個頂點：' + n + '×2＝' + a + '（個）。' : '底面有 ' + n + ' 個頂點，再加最上面尖尖的 1 個頂點：' + n + '＋1＝' + a + '（個）。';
        var err = f === 'p' ? [[n, '上下兩個底面都有頂點，要算兩次。'], [3 * n, '3n 是邊的數量；頂點只在上下兩個底面上。']] : [[n, '別忘了最上面尖尖的那個頂點。'], [n + 2, '底面的中心不是頂點，只算角上的點和尖頂。']];
        return H.Q(q, why, H.num(a, { suf: '個', err: E(a, err) }), { f: f, n: n });
      } },
      // d2 正方體展開圖：和某面平行的是哪一面（選擇）
      { k: 'para', d: 2, n: 4, f: function (r) {
        var N = labeledNet(r), ai = H.ri(r, 0, 5), oi = N.opp(ai), A = N.labs[ai];
        var nb = N.labs.filter(function (x, j) { return j !== ai && j !== oi; });
        return H.Q('把下面的展開圖摺成一個正方體。摺好以後，和「' + A + '」面平行的是哪一面？',
          '摺起來時，和「' + A + '」面碰在一起（相鄰）的有 ' + nb.join('、') + ' 這 4 面，它們都和「' + A + '」面垂直；剩下沒碰到的「' + N.labs[oi] + '」面是「' + A + '」面的對面，和它平行。',
          H.mc(N.labs[oi], H.shuffle(nb, r), face), { cells: N.cells.map(function (c, j) { return [c[0], c[1], N.labs[j]]; }), ask: A }, { svg: cubeNet(N.cells, N.labs) });
      } },
      // d2 正方體展開圖：和某面垂直的面有哪些（列舉）
      { k: 'perp', d: 2, n: 4, f: function (r) {
        var N = labeledNet(r), ai = H.ri(r, 0, 5), oi = N.opp(ai), A = N.labs[ai], O = N.labs[oi];
        var cand = H.shuffle(N.labs.filter(function (x, j) { return j !== ai; }), r);
        return H.Q('把下面的展開圖摺成一個正方體。摺好以後，和「' + A + '」面垂直的面有哪些？<b>全部選出來。</b>',
          '正方體的每一面，除了對面以外，其他 4 面都和它相鄰、互相垂直。「' + A + '」面的對面是「' + O + '」面（和它平行），所以其他 4 面都和「' + A + '」面垂直。',
          H.set(cand, function (x) { return x !== O; }, face), { cells: N.cells.map(function (c, j) { return [c[0], c[1], N.labs[j]]; }), ask: A }, { svg: cubeNet(N.cells, N.labs) });
      } },
      // d2 看展開圖說出是什麼立體（選擇）
      { k: 'netname', d: 2, n: 4, f: function (r) {
        var x = H.pick(r, [['p', 3], ['p', 4], ['p', 5], ['p', 6], ['y', 3], ['y', 4], ['y', 5], ['y', 6], ['c', 0], ['k', 0]]), f = x[0], n = x[1], a = nm(f, n);
        var why = f === 'p' ? '有 ' + n + ' 個長方形（側面）排成一排，再加 2 個一樣大的' + gon(n) + '（底面），摺起來是' + a + '。'
          : f === 'y' ? '中間是 1 個' + gon(n) + '（底面），四周接著 ' + n + ' 個三角形（側面），摺起來尖尖聚在一起，是' + a + '。'
            : f === 'c' ? '1 個長方形捲起來當側面，上下再蓋 2 個一樣大的圓形，摺起來是圓柱。' : '1 個扇形捲起來變成尖尖的側面，再接 1 個圓形當底面，摺起來是圓錐。';
        return H.Q('把一個立體沿著邊剪開攤平，得到下面的展開圖。這個立體是什麼？', why, H.mc(a, H.shuffle(nbrs(f, n), r)), { f: f, n: n }, { svg: solidNet(f, n) });
      } },
      // d2 球的生活應用：排成一排、疊成一罐、鋪一層（填數字）
      { k: 'ballw', d: 2, n: 4, f: function (r, _, i) {
        var m = i % 3, q, why, a, err, v;
        if (m === 0) {
          var rr = H.ri(r, 2, 9), k = H.ri(r, 3, 8), L = 2 * rr * k; a = rr; v = { m: m, k: k, L: L };
          q = k + ' 顆一樣大的球排成一排，剛好放滿一個長 ' + L + ' 公分的盒子（球和球、球和盒子都緊緊碰在一起）。每顆球的半徑是幾公分？';
          why = k + ' 顆球的直徑接起來＝盒子的長：一顆的直徑 ' + L + '÷' + k + '＝' + 2 * rr + '（公分），半徑是一半：' + 2 * rr + '÷2＝' + rr + '（公分）。';
          err = [[2 * rr, '這是一顆球的直徑，題目問半徑。'], [H.R(L, 2), '要先除以球的個數，找出一顆球的直徑。']];
        } else if (m === 1) {
          var r1 = H.ri(r, 2, 6), k1 = H.ri(r, 2, 5), thing = H.pick(r, ['網球', '彈力球', '塑膠球', '玩具球']); a = 2 * r1 * k1; v = { m: m, k: k1, r: r1 };
          q = '一個圓柱形的罐子，剛好可以把 ' + k1 + ' 顆半徑 ' + r1 + ' 公分的' + thing + '一顆一顆疊進去（上下緊緊碰在一起、碰到蓋子和罐底）。罐子裡面的高是幾公分？';
          why = '每顆球佔的高度是直徑 ' + r1 + '×2＝' + 2 * r1 + '（公分），' + k1 + ' 顆疊起來：' + 2 * r1 + '×' + k1 + '＝' + a + '（公分）。';
          err = [[r1 * k1, '每顆球佔的高度是直徑，不是半徑。'], [2 * r1, '要算 ' + k1 + ' 顆疊起來的高度。']];
        } else {
          var r2 = H.ri(r, 2, 5), p = H.ri(r, 2, 6), qq = H.ri(r, 2, 5), A = 2 * r2 * p + H.ri(r, 0, 2 * r2 - 1), B = 2 * r2 * qq + H.ri(r, 0, 2 * r2 - 1); a = p * qq; v = { m: m, r: r2, A: A, B: B };
          q = '一個長方體盒子的底面長 ' + A + ' 公分、寬 ' + B + ' 公分。把半徑 ' + r2 + ' 公分的球排在底面上，像棋盤一樣一橫排一直排對齊（只排一層、不能疊），最多可以放幾顆？';   // 限定對齊排：錯開排有時能多放，答案就不是長×寬了
          // 有餘數寫成「25÷6＝4…1」（不能寫 25÷6＝4）
          var dv = function (X, c) { return X + '÷' + 2 * r2 + '＝' + c + (X % (2 * r2) ? '…' + X % (2 * r2) + '，可以排 ' + c + ' 顆（剩下的不夠再放一顆）' : '，可以排 ' + c + ' 顆'); };
          why = '每顆球佔的寬度是直徑 ' + 2 * r2 + ' 公分。長邊：' + dv(A, p) + '；寬邊：' + dv(B, qq) + '。一共 ' + p + '×' + qq + '＝' + a + '（顆）。';
          err = [[Math.floor(A / r2) * Math.floor(B / r2), '每顆球佔的寬度是直徑（半徑×2），不是半徑。'], [p + qq, '排成一層是「長邊幾顆 × 寬邊幾顆」，要用乘的。']];
        }
        return H.Q(q, why, H.num(a, { suf: m === 2 ? '顆' : '公分', err: E(a, err) }), v);
      } },
      // d3 已知面、邊或頂點的數量，倒推是幾角柱／幾角錐（填數字）
      { k: 'back', d: 3, n: 4, f: function (r) {
        var f = H.pick(r, ['p', 'y']), n = H.ri(r, 3, 12), p = H.pick(r, ['F', 'E', 'V']), c = cnt(f, n), tot = c[p], fam = f === 'p' ? '角柱' : '角錐';
        var rule = f === 'p' ? { F: '面＝底面邊數＋2', E: '邊＝底面邊數×3', V: '頂點＝底面邊數×2' }[p] : { F: '面＝底面邊數＋1', E: '邊＝底面邊數×2', V: '頂點＝底面邊數＋1' }[p];
        var step = f === 'p' ? { F: '□＋2＝' + tot + '，□＝' + n, E: '□×3＝' + tot + '，□＝' + n, V: '□×2＝' + tot + '，□＝' + n }[p] : { F: '□＋1＝' + tot + '，□＝' + n, E: '□×2＝' + tot + '，□＝' + n, V: '□＋1＝' + tot + '，□＝' + n }[p];
        var err = f === 'p' ? { F: [[tot - 1, '角柱有 2 個底面，要減 2。'], [tot, '面的數量還包含 2 個底面。']], E: [[tot / 2, '角柱的邊是底面邊數的 3 倍（上、下底面＋側邊）。'], [tot, '角柱的邊是底面邊數的 3 倍。']], V: [[tot, '角柱的頂點是底面邊數的 2 倍。'], [tot / 3, '角柱的頂點在上下兩個底面，是底面邊數的 2 倍。']] }[p]
          : { F: [[tot - 2, '角錐只有 1 個底面，減 1 就好。'], [tot, '面的數量還包含 1 個底面。']], E: [[tot / 3, '角錐的邊是底面邊數的 2 倍（底面的邊＋往上的邊）。'], [tot, '角錐的邊是底面邊數的 2 倍。']], V: [[tot, '頂點還包含最上面的尖頂，要減 1。'], [tot - 2, '只有 1 個尖頂，減 1 就好。']] }[p];
        var exN = n === 5 ? 6 : 5;   // 作答格式的例子不能剛好是正解
        return H.Q('一個' + fam + '有 ' + tot + ' ' + UNIT[p] + '，它是幾' + fam + '？（例如' + NUM[exN] + fam + '就填 ' + exN + '）',
          rule + '。設底面有 □ 條邊：' + step + '，所以是' + NUM[n] + fam + '。',
          H.num(n, { suf: fam, err: E(n, err) }), { f: f, p: p, tot: tot });
      } },
      // d3 正方體：哪一張可以（或不能）摺成正方體（選擇，選項是圖）
      { k: 'net', d: 3, n: 4, f: function (r, _, i) {
        var good = i % 2 === 0, pk = function (cs) { return key(turn(cs, H.ri(r, 0, 3), H.ri(r, 0, 1))); };
        var yes = H.shuffle(NETS, r).slice(0, 3).map(function (x) { return pk(x[0]); }), no = H.shuffle(NON, r).slice(0, 3).map(pk);
        var a = good ? yes[0] : no[0], wrong = good ? no : yes;
        return H.Q(good ? '下面哪一張圖可以摺成一個正方體？' : '下面哪一張圖<b>不能</b>摺成一個正方體？',
          '正方體的展開圖一定是 6 個正方形，摺起來每一面都不能疊在一起。摺不成的圖常見三種：有 4 格排成「田」字、一排有 5 格以上、或摺起來有兩面跑到同一個位置。可以在紙上畫下來剪剪看、摺摺看。' + (good ? '' : '<br>這一題不能摺的那張圖：' + whyNot(unkey(a)) + '。'),
          H.mc(a, wrong, netShow), { cands: H.shuffle([a].concat(wrong), r), good: good });
      } },
      // d3 性質判斷：選出正確的句子（列舉）
      { k: 'prop', d: 3, n: 4, f: function (r) {
        var st = [], seen = {};
        for (var t = 0; t < 40 && st.length < 5; t++) { var s = stmt(r); if (!seen[s.s]) { seen[s.s] = 1; st.push(s); } }
        var nok = st.filter(function (s) { return s.ok; }).length;
        if (st.length < 5 || nok < 2 || nok > 4) return null;
        return H.Q('下面哪些句子是對的？<b>全部選出來。</b>',
          st.map(function (s) { return '「' + s.s + '」' + (s.ok ? '對' : '錯'); }).join('；') + '。記住：n 角柱有 n＋2 個面、3n 條邊、2n 個頂點，兩個底面平行、側面是長方形而且和底面垂直；n 角錐有 n＋1 個面、2n 條邊、n＋1 個頂點，側面是三角形，斜斜的不和底面垂直。',
          H.set(st.map(function (s) { return s.s; }), function (x) { return st.filter(function (s) { return s.s === x; })[0].ok; }), { st: st.map(function (s) { return { t: s.t, f: s.f, n: s.n, p: s.p, val: s.val, a: s.a, rel: s.rel, sh: s.sh, s: s.s }; }) });
      } },
      // d3 生活應用：長方體盒子上，和某一面垂直的面一共多大（填數字）
      { k: 'area', d: 3, n: 4, f: function (r) {
        var l = H.ri(r, 8, 20), w = H.ri(r, 3, l - 2), h = H.ri(r, 3, 15), ref = H.pick(r, ['bottom', 'front', 'right']), thing = H.pick(r, ['禮物盒', '餅乾盒', '收納箱', '面紙盒']);
        var refTxt = { bottom: '底面（貼著桌面那一面）', front: '前面（長 ' + l + ' 公分、高 ' + h + ' 公分那一面）', right: '右面（寬 ' + w + ' 公分、高 ' + h + ' 公分那一面）' }[ref];
        var A = { bottom: 2 * l * h + 2 * w * h, front: 2 * l * w + 2 * w * h, right: 2 * l * w + 2 * l * h }[ref], self = { bottom: l * w, front: l * h, right: w * h }[ref], all = 2 * (l * w + l * h + w * h);
        var parts = { bottom: '前、後（' + l + '×' + h + '）和左、右（' + w + '×' + h + '）', front: '上、下（' + l + '×' + w + '）和左、右（' + w + '×' + h + '）', right: '上、下（' + l + '×' + w + '）和前、後（' + l + '×' + h + '）' }[ref];
        return H.Q('一個長方體' + thing + '放在桌上，長 ' + l + ' 公分、寬 ' + w + ' 公分、高 ' + h + ' 公分。要在所有和' + refTxt + '<b>垂直</b>的面貼上包裝紙，一共要貼多少平方公分？',
          '和它垂直的是相鄰的 4 個面：' + parts + '，對面和它平行不用貼。' + { bottom: l + '×' + h + '×2＋' + w + '×' + h + '×2', front: l + '×' + w + '×2＋' + w + '×' + h + '×2', right: l + '×' + w + '×2＋' + l + '×' + h + '×2' }[ref] + '＝' + A + '（平方公分）。',
          H.num(A, { suf: '平方公分', err: E(A, [[all, '這是 6 個面全部；和它平行的那兩面不用貼。'], [A + self, '這一面自己和它的對面都不是「垂直」的面。'], [A / 2, '相鄰的面有 4 個，每一種都有 2 面。']]) }), { l: l, w: w, h: h, ref: ref }, { svg: H.box(l * 7, w * 7, h * 7, ['長 ' + l + ' 公分', '寬 ' + w + ' 公分', '高 ' + h + ' 公分']) });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
