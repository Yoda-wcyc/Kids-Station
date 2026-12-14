/* 國一 七下 5-1 統計圖表（D-7-1）—— C7 章節包（2026-12-03；規格 docs/G7_MATH_SPEC.md §5-21；格式 math/grade/G7_FORMAT.md）
   程式題 30（d1 12／d2 12／d3 6）；模板 6 個＋素養題組 2 組歸應用題作者 A4（g7w-b2.js）。
   資料全部由固定種子產生（虛構）；圖由程式畫 SVG。驗算 test/mg-verify/g7b10.js 從 SVG 量回長條高度、折線點、扇形角度重算。 */
(function (MG) {
  'use strict';
  var H = MG.H, INK = H.INK, CN = '零一二三四五六七八九';
  var COL = ['#ffb74d', '#90caf9', '#a5d6a7', '#f48fb1', '#ce93d8'];
  var f1 = function (x) { return x.toFixed(1); };
  var sum = function (a) { return a.reduce(function (s, x) { return s + x; }, 0); };
  var cls = function (r) { return '七年' + CN[H.ri(r, 1, 9)] + '班'; };
  // N 拆成 k 份、每份至少 mn
  function split(r, N, k, mn) { var a = []; for (var i = 0; i < k; i++) a.push(mn); for (var t = N - k * mn; t > 0; t--) a[H.ri(r, 0, k - 1)]++; return a; }

  // ---- 圖 ----
  // 表格：rows＝[[格字…]…]，第 0 列、第 0 欄是表頭
  function tbl(rows, label) {
    var cw = rows[0].map(function (_, j) { return Math.max.apply(null, rows.map(function (row) { return String(row[j]).length; })) * 15 + 26; });
    var ch = 34, b = '';
    rows.forEach(function (row, i) { var x = 1; row.forEach(function (c, j) { b += '<rect x="' + x + '" y="' + (1 + i * ch) + '" width="' + cw[j] + '" height="' + ch + '" fill="' + (i === 0 || j === 0 ? '#eef6ff' : '#fff') + '" stroke="' + INK + '" stroke-width="1.5"/>' + H.txt(x + cw[j] / 2, 1 + i * ch + 23, c, { fs: 15 }); x += cw[j]; }); });
    return H.svg(sum(cw) + 2, rows.length * ch + 2, b, label);
  }
  // 直方圖：lo 第一組下限、w 組距、cs 各組次數、sc 一格幾人；長條相連，縱軸每 2 格標一次數字
  function hist(lo, w, cs, sc, unit, label) {
    var lines = Math.ceil(Math.max.apply(null, cs) / sc) + 1; if (lines % 2) lines++;
    var g = 2 * Math.max(5, Math.floor(84 / lines)), x0 = 56, y0 = 34 + lines * g, bw = 60, n = cs.length, b = '', j, i;
    for (j = 0; j <= lines; j++) { var y = y0 - j * g; b += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + n * bw + 10) + '" y2="' + y + '" stroke="#cfd8e3" stroke-width="1"/>'; if (j % 2 === 0) b += '<text class="yl" x="' + (x0 - 8) + '" y="' + (y + 5) + '" font-size="14" text-anchor="end" font-weight="700" fill="' + INK + '">' + j * sc + '</text>'; }
    cs.forEach(function (c, k) { var h = c * g / sc; b += '<rect class="hb" x="' + (x0 + k * bw) + '" y="' + (y0 - h) + '" width="' + bw + '" height="' + h + '" fill="#90caf9" stroke="' + INK + '" stroke-width="2"/>'; });
    for (i = 0; i <= n; i++) b += H.txt(x0 + i * bw, y0 + 23, String(lo + i * w), { fs: 13 });
    b += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + n * bw + 14) + '" y2="' + y0 + '" stroke="' + INK + '" stroke-width="2"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="22" stroke="' + INK + '" stroke-width="2"/>';
    b += H.txt(x0 + n * bw + 18, y0 + 23, '（' + unit + '）', { fs: 13, a: 'start' }) + H.txt(x0 + 6, 17, '人數（人）', { fs: 13, a: 'start' });
    return H.svg(Math.ceil(x0 + n * bw + 22 + H.tw('（' + unit + '）', 17)), y0 + 32, b, label);
  }
  // 折線圖：ms 月份、vs 各月的值（點上標數字）
  function lineChart(ms, vs, unit, label) {
    var top = Math.ceil(Math.max.apply(null, vs) / 100) * 100, x0 = 60, y0 = 214, hgt = 170, gap = 64, b = '';
    var Y = function (v) { return y0 - v / top * hgt; }, X = function (i) { return x0 + 30 + i * gap; };
    for (var t = 0; t <= 4; t++) { var v = top / 4 * t, y = f1(Y(v)); b += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (X(vs.length - 1) + 24) + '" y2="' + y + '" stroke="#cfd8e3" stroke-width="1"/>' + H.txt(x0 - 8, +y + 5, String(v), { fs: 13, a: 'end' }); }
    b += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (X(vs.length - 1) + 28) + '" y2="' + y0 + '" stroke="' + INK + '" stroke-width="2"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="30" stroke="' + INK + '" stroke-width="2"/>';
    b += '<polyline class="ln" points="' + vs.map(function (v, i) { return X(i) + ',' + f1(Y(v)); }).join(' ') + '" fill="none" stroke="#d9480f" stroke-width="3"/>';
    vs.forEach(function (v, i) { b += '<circle cx="' + X(i) + '" cy="' + f1(Y(v)) + '" r="4" fill="#d9480f"/>' + H.txt(X(i), f1(Y(v) - 10), String(v), { fs: 13 }) + H.txt(X(i), y0 + 20, ms[i] + '月', { fs: 13 }); });
    b += H.txt(x0 + 4, 18, '（' + unit + '）', { fs: 13, a: 'start' });
    return H.svg(X(vs.length - 1) + 44, y0 + 32, b, label);
  }
  // 圓形圖：從 12 點鐘方向順時針畫；vals 加起來＝tot；shows＝每塊第二行字
  function pie(names, vals, tot, shows, label) {
    var cx = 150, cy = 140, R = 120, a = 0, b = '', lab = '';
    names.forEach(function (nm, i) {
      var a1 = a + vals[i] / tot * 2 * Math.PI, m = (a + a1) / 2;
      b += '<path class="sl" d="M' + cx + ',' + cy + ' L' + f1(cx + R * Math.sin(a)) + ',' + f1(cy - R * Math.cos(a)) + ' A' + R + ',' + R + ' 0 ' + (a1 - a > Math.PI ? 1 : 0) + ' 1 ' + f1(cx + R * Math.sin(a1)) + ',' + f1(cy - R * Math.cos(a1)) + ' Z" fill="' + COL[i % COL.length] + '" stroke="' + INK + '" stroke-width="2"/>';
      var lx = f1(cx + R * 0.6 * Math.sin(m)), ly = cy - R * 0.6 * Math.cos(m);
      lab += H.txt(lx, f1(ly - 3), nm, { fs: 14 }) + H.txt(lx, f1(ly + 15), shows[i], { fs: 14 });
      a = a1;
    });
    return H.svg(300, 282, b + '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + INK + '"/>' + lab, label);
  }

  // ---- 題材 ----
  // 直方圖題材：[名稱, 單位, 第一組下限, 組距]
  var HT = [['一週運動時間', '小時', 0, 2], ['數學小考成績', '分', 40, 10], ['身高', '公分', 140, 5], ['一分鐘跳繩次數', '下', 60, 20]];
  var TH = [['最喜歡的運動', ['籃球', '躲避球', '羽球', '跑步', '桌球']], ['早餐吃什麼', ['飯糰', '三明治', '蛋餅', '麵包', '饅頭']], ['上學的方式', ['走路', '腳踏車', '公車', '家長接送']], ['最喜歡的水果', ['芭樂', '香蕉', '西瓜', '鳳梨', '芒果']], ['假日最常做的事', ['看書', '打球', '逛夜市', '看電影', '畫畫']]];
  function survey(r, N, mn) { var th = H.pick(r, TH); return { th: th[0], names: H.shuffle(th[1], r).slice(0, 4), u: split(r, N, 4, mn) }; }
  var NAMES = ['小安', '阿哲', '小芸', '阿凱', '小晴', '阿翔'];

  MG.unit({
    id: 'g7b10', pending: '待課本核對', e0: 'chart',
    cards: [
      { t: '次數分配表：把資料分成幾組，數一數每一組有幾筆（次數）。',
        ex: '20 位同學的成績分成 50～60、60～70、70～80、80～90、90～100 五組，每組數出人數 2、5、7、4、2，加起來剛好 <b>20</b> 人。',
        why: '一大串數字看不出重點，分組數次數後，一眼就看出哪一組最多、資料集中在哪裡。各組次數加起來一定等於總數，可以拿來檢查。' },
      { t: '相對次數＝這一組的次數÷總次數，常寫成百分率。',
        ex: '全班 40 人，有 8 人一週運動 4～6 小時：相對次數＝8÷40＝0.2＝<b>20%</b>。',
        why: '兩班人數不一樣時，直接比人數不公平；比「占全班的多少」（相對次數）才公平。所有組的相對次數加起來是 100%。' },
      { t: '直方圖：橫軸是連續的分組，長條緊緊相連；每一組包含左端、不包含右端。',
        ex: '「60～70 分」這一組是 60 分以上、未滿 70 分：考 70 分的人要算在 <b>70～80</b> 那一組。',
        why: '直方圖畫的是數量資料（成績、身高）的分布，組和組之間沒有空隙，所以長條相連；長條圖畫的是類別（喜歡的水果），長條分開。',
        svg: hist(50, 10, [2, 5, 7, 4, 2], 1, '分', '成績直方圖') },
      { t: '圓形圖：圓心角＝百分率×360°；反過來，百分率＝圓心角÷360°×100%。',
        ex: '占 25% → 圓心角 25%×360°＝<b>90°</b>；圓心角 72° → 72÷360＝0.2＝<b>20%</b>。（複習六下〈圓形圖〉）',
        why: '整個圓是 360°，代表全部（100%）；每一塊占全體多少，扇形的圓心角就占 360° 的多少。' },
      { t: '選圖表看目的：比多少用長條圖、看占全體多少用圓形圖、看隨時間的變化用折線圖、看兩種分類用列聯表。',
        ex: '一年中每個月的氣溫 → <b>折線圖</b>；全班上學方式各占多少 → <b>圓形圖</b>；男生女生各喜歡哪種球類 → <b>列聯表</b>。（折線圖複習五下〈大數與折線圖〉）',
        why: '同一份資料可以畫成不同的圖，但每種圖擅長回答的問題不一樣：折線往上爬得越陡，表示那段時間增加得越多。' }
    ],
    gens: [
      // ---------- d1（一步、直接讀）----------
      // 數次數（原始資料）：注意「以上」含、「未滿」不含
      { k: 'freq', d: 1, n: 4, f: function (r, H, i) {
        var subj = ['數學', '英文', '國文', '自然'][i], lo = H.pick(r, [50, 60, 70, 80]), hi = lo + 10, xs = [lo, hi];
        while (xs.length < 20) xs.push(H.ri(r, 40, 99));
        xs = H.shuffle(xs, r);
        var inG = xs.filter(function (x) { return x >= lo && x < hi; }), ans = inG.length;
        var withHi = xs.filter(function (x) { return x >= lo && x <= hi; }).length, noLo = xs.filter(function (x) { return x > lo && x < hi; }).length;
        return H.Q(cls(r) + ' 20 位同學的' + subj + '小考成績（分）如下：<br>' + xs.join('、') + '<br>成績在 ' + lo + ' 分以上、未滿 ' + hi + ' 分的有幾人？',
          '「' + lo + ' 分以上」包含 ' + lo + ' 分，「未滿 ' + hi + ' 分」不包含 ' + hi + ' 分。符合的成績：' + inG.sort(function (a, b) { return a - b; }).join('、') + '，共 <b>' + ans + '</b> 人。',
          H.num(ans, { suf: '人', err: [[withHi, '「未滿 ' + hi + ' 分」不包含 ' + hi + ' 分。', 'chart'], [noLo, '「' + lo + ' 分以上」要包含 ' + lo + ' 分。', 'chart']] }), { xs: xs, lo: lo, hi: hi });
      } },
      // 讀直方圖某組人數（縱軸每 2 格才標數字）
      { k: 'hist', d: 1, n: 4, f: function (r, H, i) {
        var t = HT[i], N = H.pick(r, [20, 25, 30, 40]), sc = N >= 30 ? 2 : 1, cs = split(r, N, 5, 1), j = H.ri(r, 0, 4), lo = t[2] + j * t[3], hi = lo + t[3], ans = cs[j];
        var errs = [];
        if (sc === 2) errs.push([ans / 2, '縱軸一格是 2 人，不是 1 人。', 'chart']);
        if (j > 0) errs.push([cs[j - 1], '看錯組了：要找「' + lo + '～' + hi + '」這一條。', 'chart']);
        if (j < 4) errs.push([cs[j + 1], '看錯組了：要找「' + lo + '～' + hi + '」這一條。', 'chart']);
        errs = errs.filter(function (x, k) { return x[0] !== ans && Math.floor(x[0]) === x[0] && errs.findIndex(function (y) { return y[0] === x[0]; }) === k; });
        if (!errs.length) return null;
        return H.Q('下面是' + cls(r) + ' ' + N + ' 位同學「' + t[0] + '」的直方圖（每一組包含左端的數、不包含右端的數）。' + t[0] + '在 ' + lo + ' ' + t[1] + '以上、未滿 ' + hi + ' ' + t[1] + '的有幾人？',
          '找到 ' + lo + '～' + hi + ' 這一條：縱軸一格是 ' + sc + ' 人，長條高 ' + ans / sc + ' 格，所以是 <b>' + ans + '</b> 人。',
          H.num(ans, { suf: '人', err: errs }), { j: j, N: N },
          { svg: hist(t[2], t[3], cs, sc, t[1], t[0] + '直方圖') });
      } },
      // 折線圖：哪一段增加最多（陷阱：最高點那一段不一定增加最多）
      { k: 'line', d: 1, n: 4, f: function (r, H, i) {
        var t = [['某飲料店', '杯', '每個月賣出的珍珠奶茶杯數'], ['小安家', '度', '每個月的用電度數'], ['某圖書館', '本', '每個月借出的書'], ['某果園', '公斤', '每個月採收的芭樂']][i];
        var m0 = H.pick(r, [1, 3, 5, 7]), ms = [], vs = [H.ri(r, 10, 30) * 10], k;
        for (k = 0; k < 6; k++) ms.push(m0 + k);
        for (k = 1; k < 6; k++) { var v = vs[k - 1] + H.ri(r, -6, 9) * 10; if (v < 60 || v > 480) return null; vs.push(v); }
        var rise = [0, 1, 2, 3, 4].map(function (s) { return vs[s + 1] - vs[s]; }), best = rise.indexOf(Math.max.apply(null, rise));
        if (rise[best] <= 0 || rise.filter(function (x) { return x === rise[best]; }).length > 1) return null;
        var top = vs.indexOf(Math.max.apply(null, vs)), trap = top - 1;
        if (trap < 0 || trap === best || vs.filter(function (x) { return x === vs[top]; }).length > 1) return null;   // 一定要有「最高點」陷阱
        var fall = rise.indexOf(Math.min.apply(null, rise)), show = function (s) { return ms[s] + ' 月到 ' + ms[s + 1] + ' 月'; };
        var wrong = [[trap, 'chart'], [fall, 'chart']].concat([0, 1, 2, 3, 4].map(function (s) { return [s, 'chart']; }));
        return H.Q('下面是' + t[0] + t[2] + '的折線圖（單位：' + t[1] + '）。哪兩個月之間增加得最多？',
          show(best) + '從 ' + vs[best] + ' 增加到 ' + vs[best + 1] + '，增加 ' + rise[best] + ' ' + t[1] + '，是折線往上爬最陡的一段。最高點在 ' + ms[top] + ' 月，但那一段只增加 ' + rise[trap] + '。',
          H.mce(best, wrong, show), { ms: ms },
          { svg: lineChart(ms, vs, t[1], t[0] + t[2] + '折線圖') });
      } },
      // ---------- d2（兩三步、換算）----------
      // 相對次數（百分率）：總數 20、25、40、50
      { k: 'rel', d: 2, n: 3, f: function (r, H, i) {
        var t = HT[i], N = [20, 25, 40, 50][H.ri(r, 0, 3)], cs = split(r, N, 5, 1), j = H.ri(r, 0, 4), c = cs[j], lo = t[2] + j * t[3], hi = lo + t[3];
        if (c * 100 % N) return null;
        var ans = c * 100 / N, rows = [['組別（' + t[1] + '）', '人數']];
        cs.forEach(function (x, k) { rows.push([(t[2] + k * t[3]) + '～' + (t[2] + (k + 1) * t[3]), String(x)]); });
        rows.push(['合計', String(N)]);
        return H.Q(cls(r) + ' ' + N + ' 位同學「' + t[0] + '」的次數分配表如下。「' + lo + '～' + hi + ' ' + t[1] + '」這一組的相對次數是百分之多少？',
          '相對次數＝' + c + '÷' + N + '＝' + H.fmt(H.R(c, N), 'dec') + '，換成百分率是 <b>' + ans + '%</b>。',
          H.num(ans, { suf: '%', err: [[c, '這是次數（人數），還要除以總人數 ' + N + '。', 'pctc'], [H.R(c, N), '算出的相對次數要再乘 100 才是百分率。', 'pctc']] }), { cs: cs, j: j },
          { svg: tbl(rows, t[0] + '次數分配表') });
      } },
      // 圓形圖：百分率 ↔ 圓心角（偶數題給百分率求角度、奇數題反過來）
      { k: 'pie', d: 2, n: 3, f: function (r, H, i) {
        var s = survey(r, 20, 3), j = H.ri(r, 0, 3), u = s.u[j], nm = s.names[j];
        if (i % 2 === 0) return H.Q('「' + s.th + '」的圓形百分圖如下。如果改畫成標圓心角的圓形圖，「' + nm + '」這一塊的圓心角是幾度？',
          '「' + nm + '」占 ' + u * 5 + '%，圓心角＝' + u * 5 + '%×360°＝<b>' + u * 18 + '°</b>。',
          H.num(u * 18, { suf: '度', err: [[u * 5, '這是百分率，還要乘 360°。', 'pctc']] }), { j: j, to: 'deg' },
          { svg: pie(s.names, s.u, 20, s.u.map(function (x) { return x * 5 + '%'; }), s.th + '圓形百分圖') });
        return H.Q('「' + s.th + '」的圓形圖如下（標的是圓心角）。「' + nm + '」占全部的百分之多少？',
          '「' + nm + '」的圓心角是 ' + u * 18 + '°，' + u * 18 + '÷360＝' + H.fmt(H.R(u, 20), 'dec') + '＝<b>' + u * 5 + '%</b>。',
          H.num(u * 5, { suf: '%', err: [[u * 18, '這是圓心角，要除以 360° 再乘 100%。', 'pctc'], [H.R(u, 20), '還要乘 100 才是百分率。', 'pctc']] }), { j: j, to: 'pct' },
          { svg: pie(s.names, s.u, 20, s.u.map(function (x) { return x * 18 + '°'; }), s.th + '圓形圖') });
      } },
      // 列聯表補空格
      { k: 'cross', d: 2, n: 3, f: function (r, H, i) {
        var t = [{ g: ['男生', '女生'], c: ['籃球', '排球', '羽球'], th: '最喜歡的球類', p: function (c) { return '最喜歡' + c; } },
          { g: ['七年一班', '七年二班'], c: ['走路', '騎腳踏車', '家長接送'], th: '上學方式', p: function (c) { return '上學方式是「' + c + '」'; } },
          { g: ['男生', '女生'], c: ['音樂社', '美術社', '科學社'], th: '參加的社團', p: function (c) { return '參加' + c; } }][i];
        var a = [[H.ri(r, 2, 15), H.ri(r, 2, 15), H.ri(r, 2, 15)], [H.ri(r, 2, 15), H.ri(r, 2, 15), H.ri(r, 2, 15)]], rr = H.ri(r, 0, 1), cc = H.ri(r, 0, 2), ans = a[rr][cc];
        var rs = a.map(sum), cs = [0, 1, 2].map(function (k) { return a[0][k] + a[1][k]; });
        var rows = [[t.th].concat(t.c, ['合計'])];
        a.forEach(function (row, x) { rows.push([t.g[x]].concat(row.map(function (v, y) { return x === rr && y === cc ? '？' : String(v); }), [String(rs[x])])); });
        rows.push(['合計'].concat(cs.map(String), [String(rs[0] + rs[1])]));
        var errs = [[a[1 - rr][cc], '看錯列了：要看「' + t.g[rr] + '」那一列。', 'chart'], [cs[cc], '這是' + t.c[cc] + '的合計，還要減掉另一列。', 'chart']].filter(function (x) { return x[0] !== ans; });
        if (!errs.length) return null;
        var others = a[rr].filter(function (v, y) { return y !== cc; });
        return H.Q('下面是調查「' + t.th + '」的列聯表，有一格被墨水蓋住了（？）。' + t.g[rr] + '中' + t.p(t.c[cc]) + '的有幾人？',
          '看「' + t.g[rr] + '」那一列：合計 ' + rs[rr] + ' 人，減掉另外兩格 ' + others.join('、') + '：' + rs[rr] + '−' + others.join('−') + '＝<b>' + ans + '</b> 人。（也可以用直的合計 ' + cs[cc] + '−' + a[1 - rr][cc] + ' 驗算）',
          H.num(ans, { suf: '人', err: errs }), { a: a, rr: rr, cc: cc },
          { svg: tbl(rows, t.th + '列聯表') });
      } },
      // 直方圖的組：剛好在組界上的值算哪一組
      { k: 'group', d: 2, n: 3, f: function (r, H, i) {
        var t = [['數學成績', '分', 40, 10], ['體重', '公斤', 35, 5], ['一週上網時間', '小時', 0, 2]][i], lo = t[2], w = t[3], X = lo + H.ri(r, 2, 4) * w, nm = H.pick(r, NAMES);
        var g = function (a) { return a + '～' + (a + w); };
        return H.Q('把全班同學的' + t[0] + '畫成直方圖：從 ' + lo + ' ' + t[1] + '開始，每 ' + w + ' ' + t[1] + '一組（例如「' + g(lo) + '」這一組是 ' + lo + ' ' + t[1] + '以上、未滿 ' + (lo + w) + ' ' + t[1] + '）。' + nm + '的' + t[0] + '剛好是 ' + X + ' ' + t[1] + '，要算在哪一組？',
          '每一組包含左端、不包含右端：「' + g(X - w) + '」是未滿 ' + X + '，不含 ' + X + '；' + X + ' 是「<b>' + g(X) + '</b>」這一組的左端。',
          H.mce(g(X), [[g(X - w), 'chart'], [g(X + w), 'chart'], [g(X - 2 * w), 'chart']]), { lo: lo, w: w, X: X });
      } },
      // ---------- d3（要先判斷、多步驟）----------
      // 圓形圖（標圓心角）＋一組人數 → 推別組人數／全班人數／兩組相差
      { k: 'pieq', d: 3, n: 3, f: function (r, H, i) {
        var N = H.pick(r, [20, 30, 36, 40]), per = 360 / N, s = survey(r, N, 2), deg = s.u.map(function (c) { return c * per; });
        var A = H.ri(r, 0, 3), B = (A + H.ri(r, 1, 3)) % 4, C = [0, 1, 2, 3].filter(function (x) { return x !== A && x !== B; })[0];
        var nA = s.names[A], a = s.u[A], lead = '調查' + cls(r) + '全班同學「' + s.th + '」，畫成下面的圓形圖（標的是圓心角）。已知「' + nA + '」有 ' + a + ' 人，';
        var step = '「' + nA + '」' + a + ' 人占 ' + deg[A] + '°，所以 1 人占 ' + deg[A] + '÷' + a + '＝' + per + '°；', svg = pie(s.names, s.u, N, deg.map(function (x) { return x + '°'; }), s.th + '圓形圖'), v = { a: a, dA: deg[A], dB: deg[B], dC: deg[C], kind: i % 3 };
        var Qn = function (q, why, ans, errs) { errs = errs.filter(function (x) { return x[0] !== ans; }); return errs.length ? H.Q(lead + q, step + why, H.num(ans, { suf: '人', err: errs }), v, { svg: svg }) : null; };
        if (i % 3 === 0) return Qn('「' + s.names[B] + '」有幾人？', '「' + s.names[B] + '」' + deg[B] + '°÷' + per + '°＝<b>' + s.u[B] + '</b> 人。', s.u[B],
          [[N, '這是全班人數，還要算「' + s.names[B] + '」那一塊。', 'read'], [deg[B], '圓心角的度數不是人數。', 'pctc']]);
        if (i % 3 === 1) return Qn('全班有幾人？', '全班 360°÷' + per + '°＝<b>' + N + '</b> 人。', N,
          [[deg[A], '圓心角的度數不是人數。', 'pctc'], [H.R(a * 100, deg[A]), '整個圓是 360°，不是 100。', 'pctc']]);
        var hi = deg[B] >= deg[C] ? B : C, lo = hi === B ? C : B, diff = s.u[hi] - s.u[lo];
        if (!diff) return null;
        v.dB = deg[hi]; v.dC = deg[lo];
        return Qn('「' + s.names[hi] + '」比「' + s.names[lo] + '」多幾人？', '兩塊相差 ' + deg[hi] + '°−' + deg[lo] + '°＝' + (deg[hi] - deg[lo]) + '°，' + (deg[hi] - deg[lo]) + '÷' + per + '＝<b>' + diff + '</b> 人。', diff,
          [[deg[hi] - deg[lo], '這是圓心角的差，還要換成人數。', 'pctc']]);
      } },
      // 兩班比例比較：人數多≠比例高（要比相對次數）
      { k: 'cmp', d: 3, n: 3, f: function (r, H, i) {
        var act = ['每天吃早餐', '每週運動超過 3 小時', '有參加社團'][i], ns = H.shuffle([20, 25, 40, 50], r), n1 = ns[0], n2 = ns[1], k1 = H.ri(r, 3, n1 - 2), k2 = H.ri(r, 3, n2 - 2);
        if (k1 * 100 % n1 || k2 * 100 % n2) return null;
        var p1 = k1 * 100 / n1, p2 = k2 * 100 / n2;
        if (p1 === p2 || k1 === k2 || (k1 > k2) === (p1 > p2)) return null;   // 只看人數會選錯
        var ans = p1 > p2 ? '甲班' : '乙班', oth = ans === '甲班' ? '乙班' : '甲班';
        return H.Q('甲班 ' + n1 + ' 人中有 ' + k1 + ' 人' + act + '；乙班 ' + n2 + ' 人中有 ' + k2 + ' 人' + act + '。哪一班「' + act + '」的人所占的比例（相對次數）比較高？',
          '要比相對次數：甲班 ' + k1 + '÷' + n1 + '＝' + p1 + '%，乙班 ' + k2 + '÷' + n2 + '＝' + p2 + '%，所以是 <b>' + ans + '</b>。只看人數 ' + k1 + ' 和 ' + k2 + '，會被兩班人數不同騙了。',
          H.mce(ans, [[oth, 'pctc'], ['兩班一樣高', 'calc'], ['人數不同，不能比較', 'read']]), { n1: n1, k1: k1, n2: n2, k2: k2 });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
