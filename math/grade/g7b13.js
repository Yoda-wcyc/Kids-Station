/* 國一 七下 6-2 線對稱（S-7-4、S-7-5）—— C8 章節包（2026-12-03，待課本核對；格式 math/grade/G7_FORMAT.md）。題目全部原創，驗算在 test/mg-verify/g7b13.js（另一種算法：照頂點坐標暴力找對稱軸、在格子上暴力找對稱點、把邊角沿軸對摺配對）。
   前置：五上 g5a7 線對稱圖形（已上線），這節延伸到對稱軸條數、對稱性質、坐標平面上的對稱點（接 g7b4）。
   題數：程式題 45（d1 18／d2 18／d3 9）；素養題組由應用題作者 A4 另檔掛（MG.more）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, INK = H.INK, RED = '#d6336c', BLUE = '#1864ab', PUR = '#5f3dc4';
  var f1 = function (v) { return v.toFixed(1); };
  function reg(n, R0) { var out = []; for (var k = 0; k < n; k++) { var t = -Math.PI / 2 + 2 * Math.PI * k / n; out.push([R0 * Math.cos(t), R0 * Math.sin(t)]); } return out; }
  // 圖形庫：[名稱, 對稱軸條數, 頂點（畫圖用）, 常見錯答, 錯答說明]
  var SH = [
    ['平行四邊形', 0, [[0, 0], [120, 0], [160, 70], [40, 70]], 2, '平行四邊形沿對角線或中線對摺都不會重合，沒有對稱軸。'],
    ['長方形', 2, [[0, 0], [150, 0], [150, 80], [0, 80]], 4, '長方形的對角線不是對稱軸（沿對角線對摺，角會凸出去），只有兩條中線是。'],
    ['菱形', 2, [[70, 0], [140, 50], [70, 100], [0, 50]], 4, '菱形只有兩條對角線是對稱軸，連對邊中點的線不是。'],
    ['正方形', 4, [[0, 0], [90, 0], [90, 90], [0, 90]], 2, '正方形除了兩條中線，兩條對角線也是對稱軸。'],
    ['等腰梯形', 1, [[30, 0], [110, 0], [140, 70], [0, 70]], 2, '等腰梯形只有一條對稱軸：上下底中點的連線。'],
    ['箏形', 1, [[60, 0], [110, 40], [60, 130], [10, 40]], 2, '箏形只有一條對稱軸：把兩組等長邊的交會點連起來的那條對角線（箏形 ABCD 中 AB＝AD 交於 A、CB＝CD 交於 C，對稱軸是 AC），另一條對角線對摺不會重合。'],
    ['正三角形', 3, reg(3, 62), 1, '正三角形從每個頂點到對邊中點都是一條對稱軸，共 3 條。'],
    ['正五邊形', 5, reg(5, 60), 10, '正五邊形每條對稱軸都通過一個頂點和它對邊的中點，共 5 條。'],
    ['正六邊形', 6, reg(6, 60), 3, '正六邊形有 3 條「對角頂點的連線」和 3 條「對邊中點的連線」，共 6 條。'],
    ['等腰三角形', 1, [[60, 0], [110, 100], [10, 100]], 3, '兩腰一樣長、底邊不一樣長的等腰三角形，只有一條對稱軸。'],
    ['不等邊三角形', 0, [[0, 100], [130, 100], [40, 0]], 1, '三邊都不一樣長，怎麼摺都不會重合。'],
    ['直角梯形', 0, [[0, 0], [80, 0], [130, 80], [0, 80]], 1, '直角梯形的兩腰不一樣長，沒有對稱軸。'],
    ['正八邊形', 8, reg(8, 60), 4, '正 n 邊形有 n 條對稱軸：正八邊形共 8 條。']
  ];
  var byName = {}; SH.forEach(function (s) { byName[s[0]] = s; });
  function shapeSvg(s) {
    var P = s[2], xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys);
    var w = Math.max.apply(null, xs) - x0, h = Math.max.apply(null, ys) - y0;
    return H.svg(Math.ceil(w + 40), Math.ceil(h + 40), '<polygon points="' + P.map(function (p) { return f1(p[0] - x0 + 20) + ',' + f1(p[1] - y0 + 20); }).join(' ') + '" fill="#eaf5ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>', s[0]);
  }
  function tx(x, y, s, c) { return H.txt(x, y, s, { fs: 16, c: c || INK }); }
  function ln(a, b, st) { return '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" ' + (st || 'stroke="' + INK + '" stroke-width="2.5"') + '/>'; }
  var AXS = 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"';
  // 箏形 ABCD（AC 是對稱軸，A 上、B 左、C 下、D 右）
  function kiteSvg() {
    var A = [110, 20], B = [50, 80], C = [110, 200], D = [170, 80];
    return H.svg(220, 230, '<polygon points="110,20 50,80 110,200 170,80" fill="#fff4e6" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + ln([110, 6], [110, 216], AXS) +
      tx(A[0] + 14, A[1] + 2, 'A') + tx(B[0] - 14, B[1] + 6, 'B') + tx(C[0] + 14, C[1] + 10, 'C') + tx(D[0] + 14, D[1] + 6, 'D'), '以 AC 為對稱軸的箏形 ABCD（圖不照比例）');
  }
  // 等腰三角形 ABC（AB＝AC，AD 是對稱軸，D 在 BC 上）
  function isoSvg() {
    return H.svg(240, 200, '<polygon points="120,20 30,170 210,170" fill="#e6fcf5" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + ln([120, 8], [120, 186], AXS) +
      '<path d="M132 170 V158 H120" fill="none" stroke="' + RED + '" stroke-width="2"/>' + tx(120, 14, 'A') + tx(18, 178, 'B') + tx(222, 178, 'C') + tx(132, 192, 'D'), '等腰三角形 ABC，AD 是對稱軸（圖不照比例）');
  }
  // A、A′ 對稱於 L
  function ptsSvg() {
    return H.svg(260, 120, ln([130, 8], [130, 112], AXS) + tx(144, 20, 'L', RED) + ln([50, 60], [210, 60], 'stroke="' + BLUE + '" stroke-width="2.5"') + '<path d="M142 60 V48 H130" fill="none" stroke="' + RED + '" stroke-width="2"/>' +
      '<circle cx="50" cy="60" r="4" fill="' + INK + '"/><circle cx="210" cy="60" r="4" fill="' + INK + '"/><circle cx="130" cy="60" r="4" fill="' + RED + '"/>' + tx(40, 50, 'A') + tx(222, 50, 'A′') + tx(118, 82, 'M', RED), 'A 和 A′ 對稱於直線 L');
  }
  var lineName = function (t, c) { return (t === 'x' ? 'x' : 'y') + '＝' + F(c); };
  var axisText = function (t, c) { return !c ? (t === 'x' ? 'y 軸' : 'x 軸') : '直線 ' + lineName(t, c); };   // t 'x'＝鉛垂線 x＝c
  var refl = function (p, t, c) { return t === 'x' ? [2 * c - p[0], p[1]] : [p[0], 2 * c - p[1]]; };
  var P2 = function (p) { return '(' + F(p[0]) + ', ' + F(p[1]) + ')'; };

  MG.unit({
    id: 'g7b13', pending: '待課本核對', e0: 'symp',
    cards: [
      { t: '線對稱圖形：沿著一條直線對摺，兩邊能完全重合；這條直線叫做對稱軸。',
        ex: '等腰三角形沿著「頂點到底邊中點」的線對摺，兩邊剛好疊在一起，所以它是線對稱圖形，這條線就是<b>對稱軸</b>。',
        why: '「完全重合」表示每一個點都疊到另一邊的某一點上；只要有一個地方凸出去，就不是對稱軸。' },
      { t: '對稱的性質：對稱邊一樣長、對稱角一樣大。',
        ex: '箏形 ABCD 以 AC 為對稱軸：AB＝AD、CB＝CD、∠ABC＝∠ADC。AB＝5、BC＝8 → 周長＝5＋5＋8＋8＝<b>26</b>。',
        why: '對摺後 B 疊到 D，所以連到 B 的邊、角都疊到連到 D 的邊、角，大小當然一樣。' },
      { t: '對稱點的連線被對稱軸「垂直平分」：一樣遠，而且互相垂直。',
        ex: 'A、A′ 對稱於 L，AA′ 交 L 於 M：AM＝A′M、AA′ ⊥ L。AA′＝12 → AM＝<b>6</b>。',
        why: '對摺時 M 在摺線上不動，A 疊到 A′，所以 MA 疊到 MA′ 一樣長；左右兩個角疊在一起又合成平角，各是 90°。', svg: ptsSvg() },
      { t: '對稱軸條數：長方形、菱形 2 條，正方形 4 條，等腰三角形、等腰梯形、箏形 1 條，正 n 邊形 n 條，平行四邊形 0 條。',
        ex: '長方形的對角線<b>不是</b>對稱軸（沿對角線摺，角會凸出去）；平行四邊形怎麼摺都不重合，是 <b>0</b> 條。',
        why: '判斷對稱軸要真的想像對摺：「把圖分成一樣大的兩半」不一定能重合。' },
      { t: '坐標平面上的對稱點：對 x＝c 對稱，y 不變、x 變成 2c−x；對 y＝c 對稱，x 不變、y 變成 2c−y。',
        ex: 'A(5, 3) 對 x＝2 的對稱點：A 在 x＝2 右邊 3 格，對稱點在左邊 3 格 → <b>(−1, 3)</b>。對 y 軸（x＝0）的對稱點是 (−5, 3)。',
        why: '對稱點到對稱軸一樣遠、連線和對稱軸垂直：鉛垂的軸只會左右翻，所以只有 x 會變。' }
    ],
    learn: [{ widget: 'fold' }, { widget: 'grid' }],
    gens: [
      // ---------- d1 ----------
      { k: 'axis', d: 1, n: 9, f: function (r, H, i) {
        var s = SH[i];
        var tot = '共 ' + s[1] + ' 條';   // 說明裡已經有「共 N 條」就不再補一次
        return H.Q('下圖是一個「' + s[0] + '」，它有幾條對稱軸？', s[4].indexOf(tot) >= 0 ? s[4].replace(tot, '共 <b>' + s[1] + '</b> 條') : s[4].replace(/。$/, '') + '：<b>' + s[1] + '</b> 條。',
          H.num(s[1], { suf: '條', err: [[s[3], s[4], 'symax']] }), { name: s[0] }, { svg: shapeSvg(s) });
      } },
      { k: 'kax', d: 1, n: 9, f: function (r, H, i) {
        var kind = i < 7 ? [1, 2, 0, 3, 4, 5, 6][i] : i === 7 ? 'most' : 'not', ans, wrong;
        if (kind === 'most') {
          var by = {}; H.shuffle(SH, r).forEach(function (s) { if (by[s[1]] == null) by[s[1]] = s; });
          var four = H.shuffle(Object.keys(by), r).slice(0, 4).map(function (k) { return by[k]; }).sort(function (a, b) { return b[1] - a[1]; });
          ans = four[0]; wrong = four.slice(1);
        } else {
          var k = kind === 'not' ? 0 : kind, ok = SH.filter(function (s) { return s[1] === k; });
          ans = H.pick(r, ok); wrong = H.shuffle(SH.filter(function (s) { return s[1] !== k; }), r).slice(0, 5);
        }
        var q = kind === 'most' ? '下列哪一個圖形的對稱軸<b>最多</b>？' : kind === 'not' ? '下列哪一個圖形<b>不是</b>線對稱圖形？' : kind === 0 ? '下列哪一個圖形<b>沒有</b>對稱軸？' : '下列哪一個圖形剛好有 <b>' + kind + '</b> 條對稱軸？';
        var o = H.mce(ans[0], wrong.map(function (s) { return [s[0], 'symax']; })); if (!o) return null;   // 解說照畫面上真的選項列
        return H.Q(q, '數一數各圖形的對稱軸：' + o.ov.map(function (nm) { return nm + ' ' + byName[nm][1] + ' 條'; }).join('、') + '。所以是<b>' + ans[0] + '</b>。', o, { kind: kind });
      } },
      // ---------- d2 ----------
      // 用對稱性質求邊長、角度（偶數題填答、奇數題選擇）
      { k: 'prop', d: 2, n: 13, f: function (r, H, i) {
        var kind = i % 5, mc = i % 2 === 1, q, why, ans, err, svg, v, suf = '公分';
        if (kind === 0) {
          var a = H.ri(r, 3, 12), b = H.ri(r, a + 2, a + 12); ans = 2 * a + 2 * b; svg = kiteSvg(); v = { kind: kind, a: a, b: b };
          q = '下圖的箏形 ABCD 以 AC 為對稱軸，AB＝' + a + ' 公分、BC＝' + b + ' 公分，箏形的周長是多少公分？';
          why = 'AD 和 AB 是對稱邊、CD 和 CB 是對稱邊：周長＝' + a + '＋' + a + '＋' + b + '＋' + b + '＝<b>' + ans + '</b> 公分。';
          err = [[a + b, '對稱邊一樣長：AD＝AB、CD＝CB，四條邊都要加。', 'symp'], [2 * a + b, 'CD 和 CB 是對稱邊，也一樣長。', 'symp'], [a + 2 * b, 'AD 和 AB 是對稱邊，也一樣長。', 'symp']];
        } else if (kind === 1) {
          var x = H.pick(r, [70, 75, 80, 85, 90, 95, 100, 105, 110]), c = H.pick(r, [30, 40, 50, 60, 70]), y = 360 - 2 * x - c;
          if (y <= c || y >= 180) return null;
          ans = c; svg = kiteSvg(); suf = '°'; v = { kind: kind, x: x, y: y };
          q = '下圖的箏形 ABCD 以 AC 為對稱軸，∠ABC＝' + x + '°、∠BAD＝' + y + '°，∠BCD 是幾度？';
          why = '∠ADC 和 ∠ABC 是對稱角，也是 ' + x + '°。四邊形內角和 360°：∠BCD＝360°−' + y + '°−' + x + '°−' + x + '°＝<b>' + c + '°</b>。';
          err = [[360 - y - x, '∠ADC 和 ∠ABC 是對稱角，一樣大，兩個都要扣掉。', 'symp'], [180 - y, '四邊形內角和是 360°，不是 180°。', 'calc'], [x, '∠BCD 在對稱軸上，它的對稱角是自己，不是 ∠ABC。', 'symp']];
        } else if (kind === 2) {
          var t = H.pick(r, [15, 20, 25, 35, 40, 50, 55, 60]); ans = 90 - t; svg = isoSvg(); suf = '°'; v = { kind: kind, t: t };
          q = '下圖的等腰三角形 ABC 中，AB＝AC，AD 是對稱軸（D 在 BC 上）。∠BAD＝' + t + '°，∠B 是幾度？';
          why = '對稱軸和 BC 垂直：∠ADB＝90°。△ABD 內角和 180°：∠B＝180°−90°−' + t + '°＝<b>' + ans + '°</b>。';
          err = [[t, '∠B 和 ∠BAD 不是對稱角；∠BAD 的對稱角是 ∠CAD。', 'symp'], [180 - 2 * t, '這是 ∠B＋∠C；先用 ∠ADB＝90°。', 'calc'], [90 + t, '要用減的：∠B＝90°−∠BAD。', 'calc']];
        } else if (kind === 3) {
          var m = 2 * H.ri(r, 2, 12); svg = ptsSvg(); v = { kind: kind, m: m, mc: mc };
          if (mc) { ans = 2 * m; q = '如下圖，A 和 A′ 對稱於直線 L，AA′ 交 L 於 M。AM＝' + m + ' 公分，AA′ 是多少公分？'; why = '對稱軸平分 AA′：AA′＝2×AM＝2×' + m + '＝<b>' + ans + '</b> 公分。'; err = [[m, 'AM 只是一半，AA′＝AM＋MA′。', 'symp'], [m / 2, '是 AM 的 2 倍，不是一半。', 'calc'], [4 * m, 'AA′＝AM＋MA′，兩段各 ' + m + ' 公分。', 'calc']]; }
          else { ans = m / 2; q = '如下圖，A 和 A′ 對稱於直線 L，AA′ 交 L 於 M。AA′＝' + m + ' 公分，A 到直線 L 的距離是多少公分？'; why = 'AA′ ⊥ L，而且被 L 平分：A 到 L 的距離＝AM＝' + m + '÷2＝<b>' + ans + '</b> 公分。'; err = [[m, 'AA′ 被對稱軸平分，A 到 L 只有一半。', 'symp'], [2 * m, '要除以 2，不是乘 2。', 'calc']]; }
        } else {
          var aa = H.ri(r, 6, 15), dd = H.ri(r, 3, aa - 2); ans = 2 * aa + 2 * dd; svg = isoSvg(); v = { kind: kind, a: aa, d: dd };
          q = '下圖的等腰三角形 ABC 中，AB＝AC＝' + aa + ' 公分，AD 是對稱軸，BD＝' + dd + ' 公分，△ABC 的周長是多少公分？';
          why = 'B、C 對稱於 AD，對稱軸平分 BC：DC＝BD＝' + dd + '，BC＝' + 2 * dd + '。周長＝' + aa + '＋' + aa + '＋' + 2 * dd + '＝<b>' + ans + '</b> 公分。';
          err = [[2 * aa + dd, 'BC＝BD＋DC＝2×BD，不是 BD。', 'symp'], [aa + 2 * dd, 'AC 和 AB 一樣長，也要算。', 'symp'], [aa + dd, '這是 △ABD 的兩邊；周長要繞 △ABC 一圈。', 'read']];
        }
        err = err.filter(function (e, j, A) { return e[0] > 0 && e[0] !== ans && A.findIndex(function (z) { return z[0] === e[0]; }) === j; });
        if (mc) return H.Q(q, why, H.mce(ans, err.map(function (e) { return [e[0], e[2]]; }), function (z) { return F(z) + (suf === '°' ? '°' : ' ' + suf); }), v, { svg: svg });
        return H.Q(q, why, H.num(ans, { suf: suf, err: err }), v, { svg: svg });
      } },
      // 方格上點出對稱點（前 3 題 1 點、後 2 題 2 點）
      { k: 'draw', d: 2, n: 5, f: function (r, H, i) {
        var t = i % 2 ? 'y' : 'x', c = H.ri(r, -2, 2), n = i < 3 ? 1 : 2, P = [], tries = 0;
        while (P.length < n && tries++ < 100) {
          var p = [H.ri(r, -6, 6), H.ri(r, -6, 6)], q = refl(p, t, c), d = t === 'x' ? Math.abs(p[0] - c) : Math.abs(p[1] - c);
          if (d < 2 || d > 5 || Math.abs(q[0]) > 7 || Math.abs(q[1]) > 7 || p[0] === p[1] || P.some(function (z) { return z[0] === p[0] || z[1] === p[1]; })) continue;
          P.push(p);
        }
        if (P.length < n) return null;
        var A = P.map(function (p) { return refl(p, t, c); }), labs = ['A', 'B'];
        var bad1 = P.map(function (p) { return t === 'x' ? [-p[0], p[1]] : [p[0], -p[1]]; }), bad2 = P.map(function (p) { return refl(p, t === 'x' ? 'y' : 'x', c); }), sw = A.map(function (p) { return [p[1], p[0]]; });
        var err = [[sw, '先橫後直：先看左右（x），再看上下（y）。', 'xyswp'], [bad2, '翻錯方向了：對稱軸是' + (t === 'x' ? '鉛垂（直）' : '水平（橫）') + '的線，要往' + (t === 'x' ? '左右' : '上下') + '翻。', 'symp']];
        if (c) err.push([bad1, '對稱軸是 ' + lineName(t, c) + '，不是' + (t === 'x' ? ' y 軸' : ' x 軸') + '：要量到這條線的距離。', 'symp']);
        var key = function (s) { return JSON.stringify(s.map(String).sort()); };
        err = err.filter(function (e) { return key(e[0]) !== key(A) && e[0].every(function (p) { return Math.abs(p[0]) <= 8 && Math.abs(p[1]) <= 8; }); });
        var nm = P.map(function (p, j) { return labs[j] + P2(p); }).join('、');
        return H.Q('以藍色的直線 ' + lineName(t, c) + ' 為對稱軸，在方格上點出 ' + nm + ' 的對稱點' + (n > 1 ? '（兩個點都要點）' : '') + '。',
          P.map(function (p, j) { var d = t === 'x' ? p[0] - c : p[1] - c; return labs[j] + ' 在對稱軸' + (t === 'x' ? (d > 0 ? '右' : '左') : (d > 0 ? '上' : '下')) + '邊 ' + Math.abs(d) + ' 格，對稱點在另一邊 ' + Math.abs(d) + ' 格：<b>' + P2(A[j]) + '</b>'; }).join('；') + '。',
          H.grid(A, { err: err, show: { pts: P.map(function (p, j) { return [p[0], p[1], labs[j]]; }), segs: [t === 'x' ? [c, -8, c, 8] : [-8, c, 8, c]] } }), { P: P, t: t, c: c });
      } },
      // ---------- d3 ----------
      // 坐標：對稱點坐標
      { k: 'coord', d: 3, n: 5, f: function (r, H, i) {
        var ax = [['x', 2], ['x', 0], ['x', -1], ['y', 0], ['y', 3]][i], t = ax[0], c = ax[1];
        var p = [H.ri(r, -7, 7), H.ri(r, -7, 7)], d = t === 'x' ? p[0] - c : p[1] - c; if (!d || p[0] === p[1] || !p[0] || !p[1]) return null;
        var A = refl(p, t, c), err = [[H.tup(A[1], A[0]), '先橫後直：x 寫前面、y 寫後面。', 'xyswp'], [H.tup.apply(null, refl(p, t === 'x' ? 'y' : 'x', c)), '翻錯方向：' + (t === 'x' ? '鉛垂的軸只會讓 x 改變' : '水平的軸只會讓 y 改變') + '。', 'hv']];
        if (c) err.push([H.tup.apply(null, t === 'x' ? [-p[0], p[1]] : [p[0], -p[1]]), '這是對' + (t === 'x' ? ' y 軸' : ' x 軸') + '的對稱點；對稱軸是 ' + lineName(t, c) + '。', 'symp']);
        err = err.filter(function (e) { return !(H.eq(e[0][0], A[0]) && H.eq(e[0][1], A[1])); });
        return H.Q('坐標平面上，點 P' + P2(p) + ' 以' + (c ? axisText(t, c) + ' ' : ' ' + axisText(t, c)) + '為對稱軸的對稱點 P′ 坐標是多少？',
          'P 到對稱軸的距離是 ' + Math.abs(d) + '，對稱點在另一邊同樣遠；' + (t === 'x' ? 'y 不變，x＝' + F(c) + (d > 0 ? '−' : '＋') + Math.abs(d) : 'x 不變，y＝' + F(c) + (d > 0 ? '−' : '＋') + Math.abs(d)) + '，所以 P′＝<b>' + P2(A) + '</b>。',
          H.nums(A, ['x', 'y'], { form: 'pt', err: err }), { p: p, t: t, c: c });
      } },
      // 兩點的對稱軸是哪一條
      { k: 'axq', d: 3, n: 4, f: function (r, H, i) {
        var t = i % 2 ? 'y' : 'x', m = H.ri(r, -4, 4), d = H.ri(r, 1, 5), o = H.ri(r, -6, 6); if (o === m) return null;
        var a = m - d, b = m + d, A = t === 'x' ? [a, o] : [o, a], B = t === 'x' ? [b, o] : [o, b], u = t === 'x' ? 'y' : 'x';
        var ans = lineName(t, m), wrong = [[lineName(u, o), 'hv'], [lineName(u, m), 'hv'], [lineName(t, d), 'symp'], [lineName(t, a + b), 'symp']];   // 用了距離的一半、忘了除以 2（跟正解一樣的會被 mce 去掉）
        return H.Q('坐標平面上，A' + P2(A) + ' 和 B' + P2(B) + ' 對稱於哪一條直線？',
          'A、B 的 ' + u + ' 坐標一樣（都是 ' + F(o) + '），連線是' + (t === 'x' ? '水平' : '鉛垂') + '的，對稱軸要和它垂直、通過中點：' + t + '＝(' + F(a) + '＋' + (b < 0 ? '(' + F(b) + ')' : F(b)) + ')÷2＝' + F(m) + '，是 <b>' + ans + '</b>。',
          H.mce(ans, wrong), { A: A, B: B });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
