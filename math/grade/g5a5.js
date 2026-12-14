/* 五上 單元五 多邊形與扇形（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a5.js。
   圖：三角形、等腰三角形、平行四邊形照真的角度畫；一般四邊形、五邊形以上的圖不照比例（題目有寫）。扇形畫在虛線圓上，從正上方順時針畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, fr = H.fr, INK = H.INK;
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 兩格題的錯答提示：跟任何一格正解一樣的不放
  var E2 = function (ans, list) { return list.filter(function (e) { return e[0] > 0 && !ans.some(function (a) { return H.eq(e[0], a); }); }); };
  var NM = ['', '', '', '三角形', '四邊形', '五邊形', '六邊形', '七邊形', '八邊形', '九邊形', '十邊形', '十一邊形', '十二邊形'];
  // 正多邊形的名字（正四邊形就是正方形）
  var RN = function (n) { return n === 4 ? '正方形' : '正' + NM[n]; };
  var P1 = function (x) { return String(Math.round(x * 10) / 10); };
  var rad = function (d) { return d * Math.PI / 180; };
  var deg = function (xs) { return xs.map(function (x) { return x + '°'; }).join('、'); };

  // ---- 圖（只用來畫，答案不走這裡）----
  // 把點縮放、置中到 w×h 的框裡
  function fit(pts, w, h, pad) {
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var s = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1)), ox = (w - (x1 - x0) * s) / 2, oy = (h - (y1 - y0) * s) / 2;
    return pts.map(function (p) { return [ox + (p[0] - x0) * s, oy + (p[1] - y0) * s]; });
  }
  function cen(pts) { var x = 0, y = 0; pts.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / pts.length, y / pts.length]; }
  // 從點 p 往圖形中心移 d（d 負＝往外）
  function toward(c, p, d) { var dx = c[0] - p[0], dy = c[1] - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1; return [p[0] + dx / L * d, p[1] + dy / L * d]; }
  // 多邊形圖：labs＝頂點名、angs＝角裡的字、sides＝第 i 邊（第 i 點到第 i+1 點）旁的字、ticks＝要畫「一樣長」記號的邊
  function fig(pts, o) {
    var w = o.w || 320, h = o.h || 210, q = fit(pts, w, h, o.pad || 46), c = cen(q);
    var b = '<polygon points="' + q.map(function (p) { return P1(p[0]) + ',' + P1(p[1]); }).join(' ') + '" fill="#d6ecff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    (o.ticks || []).forEach(function (i) {
      var a = q[i], e = q[(i + 1) % q.length], m = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2], dx = e[0] - a[0], dy = e[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * 7, ny = dx / L * 7;
      b += '<line x1="' + P1(m[0] - nx) + '" y1="' + P1(m[1] - ny) + '" x2="' + P1(m[0] + nx) + '" y2="' + P1(m[1] + ny) + '" stroke="#d9480f" stroke-width="2.5"/>';
    });
    // 角的字：沿角平分線往裡移 ad；尖的角夾得緊，再往裡移到放得下為止
    var inAng = function (i) {
      var n = q.length, a = toward(q[(i + 1) % n], q[i], 1), e = toward(q[(i + n - 1) % n], q[i], 1), x = a[0] + e[0] - 2 * q[i][0], y = a[1] + e[1] - 2 * q[i][1], co = Math.sqrt(x * x + y * y) / 2;   // co＝cos(半個角)
      return toward([q[i][0] + x, q[i][1] + y], q[i], Math.max(o.ad || 30, Math.min(70, 18 / Math.sqrt(1 - co * co))));
    };
    (o.angs || []).forEach(function (s, i) { if (s) { var p = inAng(i); b += H.txt(P1(p[0]), P1(p[1] + 5), s, { fs: 14, c: s === '?' ? '#d9480f' : INK }); } });
    (o.labs || []).forEach(function (s, i) { if (s) { var p = toward(c, q[i], -15); b += H.txt(P1(p[0]), P1(p[1] + 6), s, { fs: 15 }); } });
    (o.sides || []).forEach(function (s, i) {
      if (!s) return; var a = q[i], e = q[(i + 1) % q.length], m = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2], L = Math.sqrt(Math.pow(e[0] - a[0], 2) + Math.pow(e[1] - a[1], 2)) || 1, nx = (e[1] - a[1]) / L, ny = (a[0] - e[0]) / L;
      if ((c[0] - m[0]) * nx + (c[1] - m[1]) * ny > 0) { nx = -nx; ny = -ny; }   // 往外推到整個字都離開這條邊
      var d = Math.max(18, 6 + Math.abs(nx) * H.tw(s, 14) / 2 + Math.abs(ny) * 8), p = [m[0] + nx * d, m[1] + ny * d];
      b += H.txt(P1(p[0]), P1(p[1] + 5), s, { fs: 14, c: s === '?' ? '#d9480f' : '#1971c2' });
    });
    return H.svg(w, h, b, o.label);
  }
  // 三角形 ABC：∠A、∠B 照真的角度（AB 在下面）
  function triPts(A, B) { var C = 180 - A - B, s = Math.sin(rad(B)) / Math.sin(rad(C)); return [[0, 0], [1, 0], [s * Math.cos(rad(A)), -s * Math.sin(rad(A))]]; }
  // 一般四邊形 ABCD（左下、右下、右上、左上，稍微歪一點）
  function quadPts(r) { return [0, 1, 2, 3].map(function (k) { var t = rad(135 - 90 * k + H.ri(r, -14, 14)), s = H.ri(r, 88, 112) / 100; return [s * Math.cos(t), s * Math.sin(t)]; }); }
  // 不規則 n 邊形（頂點繞一圈、角度稍微亂一點，一定不會交叉）
  // 遠近只亂 ±5%：亂太多會有頂點幾乎是平角（審查實量 500 題有 29 題 <15°），看起來少一個角
  function polyPts(r, n) { var j = Math.floor(90 / n), out = []; for (var k = 0; k < n; k++) { var t = rad(-90 + 360 * k / n + H.ri(r, -j, j)), s = H.ri(r, 95, 105) / 100; out.push([s * Math.cos(t), s * Math.sin(t)]); } return out; }
  // 正 n 邊形（底邊水平）
  function regPts(n) { var out = []; for (var k = 0; k < n; k++) { var t = rad(90 - 180 / n + 360 * k / n); out.push([Math.cos(t), Math.sin(t)]); } return out; }
  // 扇形：圓心角 d 度、角裡寫 lab
  function sec(d, lab) {
    var R0 = 70, cx = 100, cy = 88, a1 = rad(d - 90), am = rad(d / 2 - 90);
    var b = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R0 + '" fill="#eef6ff" stroke="#9aa9b8" stroke-width="1.5" stroke-dasharray="5 5"/>' +
      '<path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - R0) + ' A' + R0 + ',' + R0 + ' 0 ' + (d > 180 ? 1 : 0) + ' 1 ' + P1(cx + R0 * Math.cos(a1)) + ',' + P1(cy + R0 * Math.sin(a1)) + ' Z" fill="#ffd8a8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + INK + '"/>' + H.txt(P1(cx + 30 * Math.cos(am)), P1(cy + 30 * Math.sin(am) + 5), lab, { fs: 14, c: '#d9480f' });
    return H.svg(200, 176, b, lab === '?' ? '圓上的一個扇形，圓心角不知道' : '圓心角 ' + d + ' 度的扇形');
  }

  MG.unit({
    id: 'g5a5', pending: '待課本核對',
    cards: [
      { t: '用 3 條以上的線段頭尾相接圍成的封閉圖形叫「多邊形」。有幾條邊就叫幾邊形；每邊一樣長、每個角也一樣大的叫「正多邊形」。',
        ex: '一個圖形有 6 條邊、6 個頂點、6 個角 → <b>六邊形</b>。<br>正五邊形每邊 4 公分：周長＝4×5＝<b>20 公分</b>。',
        why: '多邊形的邊、頂點、角一樣多，數哪一個都可以。正多邊形每邊一樣長，所以周長＝邊長×邊數。', svg: fig(regPts(6), { label: '正六邊形', pad: 20, w: 200, h: 170 }) },
      { t: '三根棒子要圍成三角形：任意兩根加起來，都要比第三根長。',
        ex: '3、4、8 公分：3＋4＝7，比 8 短 → 圍不起來。<br>4、5、8 公分：4＋5＝9，比 8 長 → <b>可以</b>。<br>3、5、8 公分：3＋5＝8，剛好一樣長 → 會壓成一直線，<b>不行</b>。',
        why: '從一個頂點走到另一個頂點，直直走（第三邊）一定比繞過第三個頂點（另外兩邊）近。最快的檢查：最短的兩根加起來，比最長的那根長就可以。' },
      { t: '三角形三個內角合起來是 180°；四邊形四個內角合起來是 360°。',
        ex: '三角形兩個角是 50°、70°：第三個角＝180°－50°－70°＝<b>60°</b>。<br>四邊形三個角是 80°、100°、95°：第四個角＝360°－80°－100°－95°＝<b>85°</b>。',
        why: '把三角形的三個角撕下來拼在一起，剛好拼成一條直線（180°）。四邊形畫一條對角線可以切成 2 個三角形，所以是 180°×2＝360°；五邊形切成 3 個三角形，是 540°。', svg: fig(triPts(50, 70), { labs: ['A', 'B', 'C'], angs: ['50°', '70°', '?'], label: '三角形 ABC，兩個角 50 度和 70 度', w: 280, h: 210, pad: 28 }) },
      { t: '平行四邊形：對邊一樣長、對角一樣大；相鄰的兩個角合起來是 180°。',
        ex: '平行四邊形 ABCD，AB＝9 公分、∠A＝65°：<br>CD 是 AB 的對邊 → CD＝<b>9 公分</b>；∠C 是 ∠A 的對角 → ∠C＝<b>65°</b>；∠B＝180°－65°＝<b>115°</b>。',
        why: '四個角合起來 360°，兩組對角一樣大，所以「一個角＋旁邊的角」是 360° 的一半＝180°。', svg: fig([[0, 0], [9, 0], [9 + 5 * Math.cos(rad(65)), -5 * Math.sin(rad(65))], [5 * Math.cos(rad(65)), -5 * Math.sin(rad(65))]], { labs: ['A', 'B', 'C', 'D'], angs: ['65°', '', '', ''], sides: ['9 公分', '', '', ''], label: '平行四邊形 ABCD', w: 300, h: 170 }) },
      { t: '圓上兩條半徑和一段圓弧圍成的圖形叫「扇形」；兩條半徑夾的角叫「圓心角」。扇形是 [[圓心角/360]] 圓。',
        ex: '圓心角 90°：[[90/360]]＝<b>[[1/4]] 圓</b>。<br>[[2/3]] 圓的圓心角：360°÷3×2＝<b>240°</b>。',
        why: '一整圈是 360°。圓心角占 360° 的幾分之幾，扇形就是整個圓的幾分之幾。', svg: sec(90, '90°') }
    ],
    gens: [
      // d1 看圖或看頂點數，說出是幾邊形（選擇）
      { k: 'name', d: 1, n: 4, f: function (r, _, i) {
        var n = H.ri(r, 3, 8), wr = [n - 1, n + 1, n + 2, n - 2, n + 3].filter(function (x) { return x >= 3 && x <= 10; }).map(function (x) { return NM[x]; });
        if (i % 2 === 0) {
          var pts = polyPts(r, n);
          return H.Q(H.pick(r, ['下圖是幾邊形？', '數一數，下面這個圖形是幾邊形？', '下圖是由線段圍成的圖形，它是幾邊形？']),
            '數邊（或數頂點）：一共有 ' + n + ' 條邊、' + n + ' 個頂點，所以是' + NM[n] + '。', H.mc(NM[n], wr), { pts: pts.map(function (p) { return [+P1(p[0] * 100), +P1(p[1] * 100)]; }) },
            { svg: fig(pts, { label: '一個多邊形', pad: 20, w: 220, h: 180 }) });
        }
        var how = H.pick(r, [['有 ' + n + ' 個頂點', '頂點'], ['由 ' + n + ' 條線段圍成', '邊'], ['有 ' + n + ' 個角', '角']]);
        return H.Q('一個多邊形' + how[0] + '，它是幾邊形？', '多邊形的邊、頂點、角一樣多。' + how[1] + '有 ' + n + ' 個，就有 ' + n + ' 條邊，是' + NM[n] + '。', H.mc(NM[n], wr), { n: n });
      } },
      // d1 正多邊形的周長、邊長
      { k: 'regular', d: 1, n: 4, f: function (r, _, i) {
        var n = H.ri(r, 3, 8), s = H.ri(r, 3, 15), P = n * s, nm = RN(n), svg = fig(regPts(n), { sides: [i % 2 ? '?' : s + ' 公分'], label: nm, w: 220, h: 190 });
        if (i % 2 === 0) return H.Q(nm + '每一邊都是 ' + s + ' 公分，周長是幾公分？',
          '正多邊形每一邊一樣長。' + nm + '有 ' + n + ' 條邊，周長＝' + s + '×' + n + '＝' + P + '（公分）。',
          H.num(P, { suf: '公分', err: E(P, [[n + s, '周長是每一條邊加起來，' + n + ' 條一樣長的邊要用乘的。'], [s * (n - 1), '少算了一條邊，再數一次有幾條邊。'], [s * 4, '先數清楚有幾條邊，不是每個圖形都是 4 條。']]) }), { n: n, s: s, ask: 'P' }, { svg: svg });
        return H.Q('周長 ' + P + ' 公分的' + nm + '，每一邊是幾公分？',
          nm + '有 ' + n + ' 條一樣長的邊，周長平分成 ' + n + ' 份：' + P + '÷' + n + '＝' + s + '（公分）。',
          H.num(s, { suf: '公分', err: E(s, [[P * n, '一條邊一定比周長短，要用除的。'], [H.R(P, 4), '先數清楚有幾條邊，不一定是 4 條。'], [P - n, '要把周長平分，用除的。']]) }), { n: n, P: P, ask: 's' }, { svg: svg });
      } },
      // d1 哪三根棒子可以圍成三角形（選擇）
      { k: 'tri', d: 1, n: 5, f: function (r) {
        var a = H.ri(r, 2, 9), b = H.ri(r, a, 10), c = H.ri(r, b, a + b - 1), good = H.shuffle([a, b, c], r), bad = [], seen = {};
        seen[[a, b, c].join()] = 1;
        for (var t = 0; t < 40 && bad.length < 4; t++) {
          var x = H.ri(r, 2, 8), y = H.ri(r, x, 9), z = x + y + (bad.length ? H.ri(r, 1, 4) : 0), key = [x, y, z].join();   // 第一組剛好「兩邊和＝第三邊」
          if (!seen[key]) { seen[key] = 1; bad.push(H.shuffle([x, y, z], r)); }
        }
        var thing = H.pick(r, ['吸管', '木棒', '竹籤', '毛根']), show = function (t) { return t.join('、') + ' 公分'; };
        var say = function (t) { var s = t.slice().sort(function (p, q) { return p - q; }), m = s[0] + s[1]; return show(t) + '：' + s[0] + '＋' + s[1] + '＝' + m + (m > s[2] ? '，比 ' + s[2] + ' 長，可以' : m === s[2] ? '，跟 ' + s[2] + ' 一樣長，不行' : '，比 ' + s[2] + ' 短，不行'); };
        var ans = H.mc(good, bad, show); if (!ans) return null;
        return H.Q('下面哪一組長度的三根' + thing + '，可以頭尾相接圍成一個三角形？',
          '最短的兩根加起來，要比最長的那根長才可以（一樣長也不行）。' + ans.ov.map(say).join('；') + '。',   // 解說只講畫面上的 4 組
          ans, { cands: [good].concat(bad) });
      } },
      // d3 已知兩邊，第三邊可以是哪些長度（列出全部）
      { k: 'trirange', d: 3, n: 4, f: function (r, _, i) {
        var a = H.ri(r, 5, 12), b = H.ri(r, 2, a - 1), lo = a - b, hi = a + b, c = {};
        [lo, hi, H.pick(r, [lo - 1, hi + 1, hi + 2])].forEach(function (x) { if (x > 0) c[x] = 1; });
        for (var t = 0; t < 20 && Object.keys(c).length < 6; t++) c[H.ri(r, lo + 1, hi - 1)] = 1;
        var cands = Object.keys(c).map(Number).sort(function (p, q) { return p - q; });
        if (cands.length < 5) return null;
        var q = i % 2 ? '小美有 ' + a + ' 公分和 ' + b + ' 公分的兩根木棒，想再找一根當第三邊圍成三角形。下面哪些長度的木棒可以用？' : '一個三角形的兩邊是 ' + a + ' 公分和 ' + b + ' 公分，第三邊可能是下面哪些長度？';
        var ans = H.set(cands, function (x) { return x > lo && x < hi; }, function (x) { return x + ' 公分'; });
        if (ans.a.length < 2 || ans.a.length >= cands.length) return null;
        return H.Q(q + '<b>全部選出來。</b>',
          '第三邊要比兩邊的和短：' + a + '＋' + b + '＝' + hi + '，要比 ' + hi + ' 短；第三邊也要比兩邊的差長：' + a + '－' + b + '＝' + lo + '，不然第三邊加 ' + b + ' 還不夠 ' + a + ' 長。剛好等於 ' + lo + ' 或 ' + hi + ' 會壓成一直線，不行。所以要在 ' + lo + ' 和 ' + hi + ' 之間（不含）。',
          ans, { a: a, b: b, cands: cands });
      } },
      // d1 三角形已知兩角，求第三角
      { k: 'ang3', d: 1, n: 5, f: function (r, _, i) {
        var A = H.ri(r, 30, 110), B = H.ri(r, 30, 150 - A), C = 180 - A - B, ang = [A, B, C], L = ['A', 'B', 'C'], u = i % 3, kn = [0, 1, 2].filter(function (j) { return j !== u; });
        var x = ang[kn[0]], y = ang[kn[1]], ans = ang[u];
        return H.Q('三角形 ABC 中，∠' + L[kn[0]] + '＝' + x + '°、∠' + L[kn[1]] + '＝' + y + '°。∠' + L[u] + ' 是幾度？',
          '三角形三個內角合起來是 180°。∠' + L[u] + '＝180°－' + x + '°－' + y + '°＝' + ans + '°。',
          H.num(ans, { suf: '度', err: E(ans, [[360 - x - y, '三角形內角和是 180°，360° 是四邊形的。'], [x + y, '要用 180° 去減，不是把兩個角加起來。'], [180 - x, '兩個已知的角都要減掉。'], [180 - y, '兩個已知的角都要減掉。']]) }), { known: [x, y] },
          { svg: fig(triPts(A, B), { labs: L, angs: ang.map(function (d, j) { return j === u ? '?' : d + '°'; }), label: '三角形 ABC', w: 300, h: 230, pad: 28 }) });
      } },
      // d2 四邊形已知三角，求第四角
      { k: 'ang4', d: 2, n: 5, f: function (r, _, i) {
        var ang = [H.ri(r, 60, 130), H.ri(r, 60, 130), H.ri(r, 60, 130)], L = ['A', 'B', 'C', 'D'], s3 = ang[0] + ang[1] + ang[2], D = 360 - s3;
        if (D < 50 || D > 150) return null;
        ang.push(D); var u = i % 4, kn = [0, 1, 2, 3].filter(function (j) { return j !== u; }), ans = ang[u], ks = kn.map(function (j) { return ang[j]; });
        return H.Q('四邊形 ABCD 中，' + kn.map(function (j) { return '∠' + L[j] + '＝' + ang[j] + '°'; }).join('、') + '。∠' + L[u] + ' 是幾度？（圖不照比例）',
          '四邊形可以畫一條對角線切成 2 個三角形，內角和是 180°×2＝360°。∠' + L[u] + '＝360°－' + ks.join('°－') + '°＝' + ans + '°。',
          H.num(ans, { suf: '度', err: E(ans, [[180 - s3, '四邊形內角和是 360°，不是 180°。'], [s3, '要用 360° 去減，不是把三個角加起來。'], [360 - ks[0] - ks[1], '三個已知的角都要減掉。']].filter(function (e) { return e[0] > 0; })) }), { known: ks },
          { svg: fig(quadPts(r), { labs: L, angs: ang.map(function (d, j) { return j === u ? '?' : d + '°'; }), label: '四邊形 ABCD', w: 280, h: 200 }) });
      } },
      // d2 哪一組角度可以是三角形（四邊形）的內角（選擇）
      { k: 'which', d: 2, n: 4, f: function (r, _, i) {
        var good, bad, n;
        if (i % 2 === 0) {
          n = 3; var A = H.ri(r, 20, 100), B = H.ri(r, 20, 150 - A), C = 180 - A - B;
          good = [A, B, C]; bad = [[A + 10, B, C], [A, B, C - 10], [A + 60, B + 60, C + 60], [A, B + 20, C]];
        } else {
          n = 4; var a = [H.ri(r, 60, 130), H.ri(r, 60, 130), H.ri(r, 60, 130)], d = 360 - a[0] - a[1] - a[2];
          if (d < 50 || d > 160) return null;
          good = a.concat([d]); bad = [[a[0], a[1], a[2], d - 10], [a[0] + 10, a[1], a[2], d], good.map(function (x) { return x - 45; }), [a[0], a[1] + 20, a[2], d]];
        }
        bad = bad.filter(function (t) { return t.every(function (x) { return x > 0 && x < 180; }); }).map(function (t) { return H.shuffle(t, r); });
        var sum = function (t) { return t.reduce(function (p, q) { return p + q; }, 0); }, nm = n === 3 ? '三角形' : '四邊形', T = (n - 2) * 180;
        var ans = H.mc(good, bad, deg); if (!ans) return null;
        return H.Q('下面哪一組角度，可以是同一個' + nm + '的' + (n === 3 ? '三' : '四') + '個內角？',
          nm + '的內角和是 ' + T + '°，加起來剛好 ' + T + '° 的才可以。' + ans.ov.map(function (t) { return deg(t) + ' → ' + sum(t) + '°'; }).join('；') + '。',   // 解說只講畫面上的 4 組
          ans, { n: n, cands: [good].concat(bad) });
      } },
      // d2 等腰三角形的頂角、底角
      { k: 'iso', d: 2, n: 4, f: function (r, _, i) {
        var top, base, ans, q, why, err;
        if (i % 2 === 0) {
          top = 2 * H.ri(r, 10, 70); base = (180 - top) / 2; ans = base;
          q = '等腰三角形的頂角是 ' + top + '°，一個底角是幾度？';
          why = '等腰三角形兩個底角一樣大。180°－' + top + '°＝' + (180 - top) + '°，再平分給 2 個底角：' + (180 - top) + '°÷2＝' + base + '°。';
          err = E(ans, [[180 - top, '兩個底角一樣大，180° 減掉頂角後還要平分成 2 份。'], [top, '頂角和底角不一定一樣大。'], [H.R(360 - top, 2), '三角形內角和是 180°，不是 360°。']]);
        } else {
          base = H.ri(r, 25, 80); top = 180 - 2 * base; ans = top;
          q = '等腰三角形的一個底角是 ' + base + '°，頂角是幾度？';
          why = '等腰三角形兩個底角一樣大，都是 ' + base + '°。頂角＝180°－' + base + '°－' + base + '°＝' + top + '°。';
          err = E(ans, [[180 - base, '底角有 2 個，兩個都要減掉。'], [base, '頂角和底角不一定一樣大。'], [360 - 2 * base, '三角形內角和是 180°，不是 360°。']]);
        }
        return H.Q(q, why, H.num(ans, { suf: '度', err: err }), i % 2 === 0 ? { top: top } : { base: base },
          { svg: fig(triPts(base, base), { angs: i % 2 === 0 ? ['?', '', top + '°'] : [base + '°', '', '?'], ticks: [1, 2], label: '等腰三角形', w: 300, h: 210, pad: 24 }) });
      } },
      // d2 平行四邊形：對邊、對角（兩格）
      { k: 'para', d: 2, n: 4, f: function (r, _, i) {
        var a = H.ri(r, 6, 14), b = H.ri(r, 3, a - 2), x = H.pick(r, [50, 55, 60, 65, 70, 75, 80, 100, 105, 110, 115, 120, 125, 130]);
        var pts = [[0, 0], [a, 0], [a + b * Math.cos(rad(x)), -b * Math.sin(rad(x))], [b * Math.cos(rad(x)), -b * Math.sin(rad(x))]], head = '平行四邊形 ABCD 中，AB＝' + a + ' 公分、BC＝' + b + ' 公分、∠A＝' + x + '°。';
        if (i % 2 === 0) return H.Q(head + 'CD 是幾公分？∠C 是幾度？',
          '平行四邊形對邊一樣長、對角一樣大。CD 是 AB 的對邊，CD＝' + a + ' 公分；∠C 是 ∠A 的對角，∠C＝' + x + '°。',
          H.nums([a, x], ['公分', '度'], { err: E2([a, x], [[b, 'CD 的對邊是 AB，不是 BC。'], [180 - x, '∠C 在 ∠A 的正對面，是對角，對角一樣大。'], [360 - x, '∠C 是 ∠A 的對角，對角一樣大。']]) }), { a: a, b: b, x: x, ask: 'C' },
          { svg: fig(pts, { labs: ['A', 'B', 'C', 'D'], angs: [x + '°', '', '?', ''], sides: [a + ' 公分', b + ' 公分', '?', ''], label: '平行四邊形 ABCD', w: 360, h: 200, pad: 60 }) });
        return H.Q(head + 'AD 是幾公分？∠B 是幾度？',
          'AD 是 BC 的對邊，AD＝' + b + ' 公分。四個角合起來 360°，∠A＝∠C、∠B＝∠D，所以 ∠A＋∠B＝360°÷2＝180°，∠B＝180°－' + x + '°＝' + (180 - x) + '°。',
          H.nums([b, 180 - x], ['公分', '度'], { err: E2([b, 180 - x], [[a, 'AD 的對邊是 BC，不是 AB。'], [x, '∠B 跟 ∠A 是相鄰的兩個角，不是對角；相鄰兩角合起來 180°。'], [360 - x, '相鄰兩角合起來是 180°，不是 360°。']]) }), { a: a, b: b, x: x, ask: 'B' },
          { svg: fig(pts, { labs: ['A', 'B', 'C', 'D'], angs: [x + '°', '?', '', ''], sides: [a + ' 公分', b + ' 公分', '', '?'], label: '平行四邊形 ABCD', w: 360, h: 200, pad: 60 }) });
      } },
      // d3 多邊形切成三角形算內角和（兩格／正多邊形一個角／缺一個角）
      { k: 'polyang', d: 3, n: 3, ext: true, f: function (r, _, i) {
        var n, T;
        if (i % 3 === 0) {
          n = H.ri(r, 5, 12); T = (n - 2) * 180;
          return H.Q('從' + NM[n] + '的一個頂點畫出所有對角線，可以把它切成幾個三角形？' + NM[n] + '的內角和是幾度？',
            '從一個頂點出發，旁邊兩個頂點不用連，可以畫 ' + (n - 3) + ' 條對角線，切成 ' + n + '－2＝' + (n - 2) + ' 個三角形。每個三角形 180°：180°×' + (n - 2) + '＝' + T + '°。',
            H.nums([n - 2, T], ['個', '度'], { err: E2([n - 2, T], [[n, '三角形的個數比邊數少 2 個。'], [n - 3, '這是對角線的條數，三角形比對角線多 1 個。'], [n * 180, '切成的三角形不是 ' + n + ' 個，比邊數少 2 個。'], [n * 360, '每個三角形是 180°，而且三角形比邊數少 2 個。']]) }), { n: n, kind: 'sum' });
        }
        if (i % 3 === 1) {
          n = H.pick(r, [5, 6, 8, 9, 10, 12]); T = (n - 2) * 180;
          return H.Q(RN(n) + '每一個內角都一樣大，一個內角是幾度？',
            NM[n] + '可以切成 ' + (n - 2) + ' 個三角形，內角和＝180°×' + (n - 2) + '＝' + T + '°。正多邊形 ' + n + ' 個角一樣大：' + T + '°÷' + n + '＝' + T / n + '°。',
            H.num(T / n, { suf: '度', err: E(T / n, [[T, '這是全部角加起來，還要平分給 ' + n + ' 個角。'], [360 / n, '這是從中心分出來的角，不是內角。'], [180, '180° 是三角形的內角和；正多邊形一個內角＝內角和÷角的個數。']]) }), { n: n, kind: 'each' },
            { svg: fig(regPts(n), { label: RN(n), pad: 20, w: 200, h: 180 }) });
        }
        n = H.pick(r, [5, 6]); T = (n - 2) * 180;
        var ks = []; for (var j = 0; j < n - 1; j++) ks.push(H.ri(r, n === 5 ? 90 : 100, 150));
        var s = ks.reduce(function (p, q) { return p + q; }, 0), last = T - s;
        if (last < 60 || last > 170) return null;
        var errs = [[n * 180 - s, '切成的三角形比邊數少 2 個，不是 ' + n + ' 個。']]; if (360 - s > 0) errs.push([360 - s, NM[n] + '的內角和不是 360°，先數能切成幾個三角形。']);
        return H.Q(NM[n] + '其中 ' + (n - 1) + ' 個內角是 ' + deg(ks) + '，最後一個內角是幾度？（圖不照比例）',
          NM[n] + '切成 ' + (n - 2) + ' 個三角形，內角和＝180°×' + (n - 2) + '＝' + T + '°。已知的角合起來 ' + s + '°，最後一個＝' + T + '°－' + s + '°＝' + last + '°。',
          H.num(last, { suf: '度', err: E(last, errs) }), { n: n, known: ks, kind: 'miss' },
          { svg: fig(polyPts(r, n), { angs: ks.map(function (d) { return d + '°'; }).concat(['?']), label: NM[n], w: 260, h: 210, ad: 32 }) });
      } },
      // d1 圓心角是幾分之幾圓（最簡分數）
      { k: 'sec2f', d: 1, n: 5, f: function (r, _, i) {
        var m = H.pick(r, [2, 3, 4, 5, 6, 8, 9, 10, 12]), k = H.ri(r, 1, m - 1), g = 360 / m * k, a = H.R(g, 360);
        // 三種說法輪流（5 題不能有超過一半只差數字）
        return H.Q(['圓心角是 ' + g + '° 的扇形，是幾分之幾圓？', '一個扇形的圓心角是 ' + g + '°，它是整個圓的幾分之幾？', '把圓心角 ' + g + '° 的扇形剪下來，它占整個圓的幾分之幾？'][i % 3] + '（用最簡分數表示）',
          '一整圈是 360°。圓心角 ' + g + '° 占整圈的 ' + fr(g, 360) + '，約分後是 ' + fr(a[0], a[1]) + '，所以是 ' + fr(a[0], a[1]) + ' 圓。',
          H.num(a, { form: 'f', simp: true, err: E(a, [[H.R(360, g), '分子分母倒過來了：圓心角放分子、360 放分母。'], [H.R(g, 180), '一整圈是 360°，180° 只是半圈。'], [H.R(g, 100), '一整圈是 360°，不是 100°。']]) }), { g: g },
          { svg: sec(g, g + '°') });
      } },
      // d2 幾分之幾圓的圓心角
      { k: 'f2deg', d: 2, n: 4, f: function (r, _, i) {
        var m = H.pick(r, [3, 4, 5, 6, 8, 9, 10, 12]), k = H.ri(r, 1, m - 1);
        if (H.gcd(k, m) !== 1) return null;
        var g = 360 / m * k, q = i % 2 ? '把一個圓從圓心平分成 ' + m + ' 份，拿其中' + (k > 1 ? '相連的 ' + k + ' 份合成一個扇形' : ' 1 份') + '。這個扇形的圓心角是幾度？' : fr(k, m) + ' 圓的扇形，圓心角是幾度？';
        var errs = [[H.R(180 * k, m), '一整圈是 360°，不是 180°。'], [H.R(360 * m, k), '算反了：先把 360° 平分成 ' + m + ' 份，再取 ' + k + ' 份。']]; if (k > 1) errs.push([360 / m, '這只是 1 份，要算 ' + k + ' 份。']);
        return H.Q(q, '一整圈 360°，平分成 ' + m + ' 份，1 份是 360°÷' + m + '＝' + 360 / m + '°' + (k > 1 ? '；' + k + ' 份是 ' + 360 / m + '°×' + k + '＝' + g + '°' : '') + '。',
          H.num(g, { suf: '度', err: E(g, errs) }), { k: k, m: m }, { svg: sec(g, '?') });
      } },
      // d2 生活情境：切蛋糕、披薩，吃掉（剩下）的圓心角
      { k: 'pizza', d: 2, n: 4, f: function (r, _, i) {
        var m = H.pick(r, [3, 4, 5, 6, 8, 9, 10, 12]), k = H.ri(r, 1, m - 1), one = 360 / m, food = H.pick(r, ['圓形披薩', '圓形蛋糕', '圓形鬆餅', '圓形蔥油餅']), who = H.pick(r, ['弟弟', '妹妹', '小明', '阿嬤']);
        var eat = one * k, left = one * (m - k), ask = i % 2 ? 'left' : 'eat', ans = ask === 'eat' ? eat : left;
        return H.Q('媽媽把一個' + food + '從中心平分切成 ' + m + ' 片，' + who + '吃了 ' + k + ' 片。' + (ask === 'eat' ? who + '吃掉的部分' : '剩下的部分') + '合起來是一個扇形，圓心角是幾度？',
          '一整圈 360°，平分成 ' + m + ' 片，1 片是 360°÷' + m + '＝' + one + '°。' + (ask === 'eat' ? '吃了 ' + k + ' 片：' + one + '°×' + k : '剩下 ' + m + '－' + k + '＝' + (m - k) + ' 片：' + one + '°×' + (m - k)) + '＝' + ans + '°。',
          H.num(ans, { suf: '度', err: E(ans, [[one, '這只是 1 片的圓心角。'], [ask === 'eat' ? left : eat, ask === 'eat' ? '這是剩下的部分，題目問吃掉的。' : '這是吃掉的部分，題目問剩下的。'], [H.R(180 * (ask === 'eat' ? k : m - k), m), '一整圈是 360°，要把 360° 平分成 ' + m + ' 片。']]) }), { m: m, k: k, ask: ask });   // 不寫「不是 180°」：答案可能剛好 180°
      } },
      // d3 選出比半圓（或某個扇形）大／小的扇形（列出全部）
      { k: 'secset', d: 3, n: 4, f: function (r, _, i) {
        var tg = [{ T: 180, nm: '半圓', dir: 1 }, { T: 90, nm: fr(1, 4) + ' 圓', dir: -1 }, { T: 120, nm: fr(1, 3) + ' 圓', dir: 1 }, { T: 270, nm: fr(3, 4) + ' 圓', dir: -1 }][i % 4];
        var DG = [30, 40, 45, 60, 72, 80, 100, 135, 150, 160, 200, 225, 240, 300, 330], FS = [[1, 6], [1, 5], [1, 8], [2, 5], [3, 8], [5, 12], [7, 12], [3, 5], [5, 8], [2, 3], [5, 6], [7, 8]];
        var size = function (c) { return c.g != null ? c.g : 360 / c.m * c.k; }, used = {}, cands = [];
        var put = function (c) { var s = size(c); if (!used[s]) { used[s] = 1; cands.push(c); } };
        put({ g: tg.T });   // 一樣大的陷阱：換成度數寫法
        H.shuffle(DG, r).slice(0, 4).forEach(function (g) { put({ g: g }); });
        H.shuffle(FS, r).slice(0, 4).forEach(function (f) { put({ k: f[0], m: f[1] }); });
        cands = H.shuffle(cands, r).slice(0, 6);
        var show = function (c) { return c.g != null ? '圓心角 ' + c.g + '° 的扇形' : fr(c.k, c.m) + ' 圓'; }, ok = function (c) { return tg.dir > 0 ? size(c) > tg.T : size(c) < tg.T; };
        var ans = H.set(cands, ok, show);
        if (ans.a.length < 2 || ans.a.length >= cands.length) return null;
        return H.Q('下面的扇形都是從一樣大的圓剪下來的。哪些扇形比' + tg.nm + (tg.dir > 0 ? '大' : '小') + '？<b>全部選出來。</b>',
          '都換成圓心角來比：' + tg.nm + '是 ' + tg.T + '°。' + cands.map(function (c) { return c.g != null ? c.g + '°' : fr(c.k, c.m) + ' 圓＝' + size(c) + '°'; }).join('、') + '。比 ' + tg.T + '° ' + (tg.dir > 0 ? '大' : '小') + '的才選，剛好一樣大的不算。',
          ans, { T: tg.T, dir: tg.dir, cands: cands });
      } },
      // d3 生活情境：時鐘的指針轉過的圓心角、幾分之幾圈
      { k: 'clock', d: 3, n: 4, f: function (r, _, i) {
        var v = i % 3, t, a, b, ans;
        if (v === 0) {
          t = 5 * H.ri(r, 1, 11); ans = 6 * t;
          return H.Q('分針從 12 開始走了 ' + t + ' 分鐘。分針掃過的扇形，圓心角是幾度？',
            '分針走一圈是 60 分鐘、360°，1 分鐘走 360°÷60＝6°。' + t + ' 分鐘：6°×' + t + '＝' + ans + '°。',
            H.num(ans, { suf: '度', err: E(ans, [[30 * t, '分針走 1 分鐘只走 1 小格（一圈有 60 小格），' + (t === 10 ? '你可能算成 1 分鐘走 1 大格，或是算到還沒走到的部分了。' : '你算成 1 分鐘走 1 大格了。')], [360 - ans, '這是還沒走到的部分，題目問走過的。'], [t, '分鐘數不是度數，先算 1 分鐘轉幾度。']]) }), { kind: 'min', t: t });
        }
        if (v === 1) {
          a = H.ri(r, 1, 9); b = H.ri(r, a + 1, 12); ans = 30 * (b - a);
          return H.Q('時針從 ' + a + ' 點走到 ' + b + ' 點。時針掃過的扇形，圓心角是幾度？',
            '鐘面一圈 360° 平分成 12 大格，1 大格＝360°÷12＝30°。從 ' + a + ' 走到 ' + b + ' 是 ' + (b - a) + ' 大格：30°×' + (b - a) + '＝' + ans + '°。',
            H.num(ans, { suf: '度', err: E(ans, [[6 * (b - a), '時針走 1 小時是走 1 大格（一圈 12 大格），不是 1 小格。'], [360 - ans, '這是另一邊的部分，題目問掃過的。'], [30 * (b - a + 1), '算格數時多算了一格：用後面的數減前面的數。']]) }), { kind: 'hour', a: a, b: b });
        }
        t = H.pick(r, [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]); var f = H.R(t, 60);
        return H.Q('分針走了 ' + t + ' 分鐘，掃過的部分是整個鐘面的幾分之幾？（用最簡分數表示）',
          '分針走一圈是 60 分鐘，' + t + ' 分鐘占 ' + fr(t, 60) + ' 圈，約分後是 ' + fr(f[0], f[1]) + '。',
          H.num(f, { form: 'f', simp: true, err: E(f, [[H.R(60, t), '分子分母倒過來了：走的分鐘數放分子、60 放分母。'], [H.R(t, 12), '一圈是 60 分鐘，不是 12。'], [H.R(t, 100), '一圈是 60 分鐘，不是 100。']]) }), { kind: 'frac', t: t });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
