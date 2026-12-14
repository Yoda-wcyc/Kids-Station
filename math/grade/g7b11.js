/* 國一 七下 5-2 統計數據（D-7-2）—— C7 章節包（2026-12-03；規格 docs/G7_MATH_SPEC.md §5-22；格式 math/grade/G7_FORMAT.md）
   程式題 40（d1 16／d2 16／d3 8）；模板 6 個＋素養題組 1 組歸應用題作者 A4（g7w-b2.js）。
   資料全部由固定種子產生（虛構）；平均數、中位數答案是整數或一位小數（nice:'dec'）。驗算 test/mg-verify/g7b11.js。 */
(function (MG) {
  'use strict';
  var H = MG.H, INK = H.INK, D = function (x) { return H.fmt(x, 'dec'); };
  var sum = function (a) { return a.reduce(function (s, x) { return s + x; }, 0); };
  var asc = function (a, b) { return a - b; };
  var mid = function (xs) { var s = xs.slice().sort(asc), n = s.length; return n % 2 ? H.R(s[(n - 1) / 2]) : H.R(s[n / 2 - 1] + s[n / 2], 2); };
  // 照原順序取正中間（沒排序就取的錯答）
  var rawMid = function (xs) { var n = xs.length; return n % 2 ? H.R(xs[(n - 1) / 2]) : H.R(xs[n / 2 - 1] + xs[n / 2], 2); };
  // 不重複的 c 個整數（lo～hi）
  function distinct(r, c, lo, hi) { var s = {}, out = []; for (var t = 0; out.length < c && t < 200; t++) { var x = H.ri(r, lo, hi); if (!s[x]) { s[x] = 1; out.push(x); } } return out.length === c ? out : null; }
  // 表格：rows＝[[格字…]…]，第 0 列、第 0 欄是表頭
  function tbl(rows, label) {
    var cw = rows[0].map(function (_, j) { return Math.max.apply(null, rows.map(function (row) { return String(row[j]).length; })) * 15 + (j ? 18 : 26); });
    var ch = 34, b = '';
    rows.forEach(function (row, i) { var x = 1; row.forEach(function (c, j) { b += '<rect x="' + x + '" y="' + (1 + i * ch) + '" width="' + cw[j] + '" height="' + ch + '" fill="' + (i === 0 || j === 0 ? '#eef6ff' : '#fff') + '" stroke="' + INK + '" stroke-width="1.5"/>' + H.txt(x + cw[j] / 2, 1 + i * ch + 23, c, { fs: 15 }); x += cw[j]; }); });
    return H.svg(sum(cw) + 2, rows.length * ch + 2, b, label);
  }
  // 次數分配表（橫的）：名稱、單位、值、人數
  var ftbl = function (th, unit, vals, cnt) { return tbl([[th + '（' + unit + '）'].concat(vals.map(String), ['合計']), ['人數'].concat(cnt.map(String), [String(sum(cnt))])], th + '次數分配表'); };
  var NAMES = ['小安', '阿哲', '小芸', '阿凱', '小晴', '阿翔'];

  MG.unit({
    id: 'g7b11', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '平均數＝全部資料加起來÷資料的筆數。',
        ex: '5 次小考 80、75、90、85、70 分：總和 400，400÷5＝<b>80</b> 分。',
        why: '想像把多的分給少的，最後每一筆都一樣多，那個「一樣多」就是平均數。平均數不一定是資料裡出現過的數。' },
      { t: '中位數：先由小排到大，排在正中間的數；偶數筆就取中間兩個數的平均。',
        ex: '12、5、9、20、7 → 排好 5、7、<b>9</b>、12、20，中位數 9。<br>4、10、6、8 → 排好 4、6、8、10，中位數＝(6＋8)÷2＝<b>7</b>。',
        why: '中位數把資料切成一半一半：比它小的和比它大的一樣多，所以一定要先排好順序再找中間。' },
      { t: '眾數：出現次數最多的那個「值」（不是次數）。',
        ex: '鞋子尺寸 23、24、24、25、24、23（號）：24 出現 3 次最多，眾數是 <b>24 號</b>（不是 3）。',
        why: '像「最多人喜歡哪種口味」這種不是數字的資料，不能算平均數、中位數，只能用眾數。' },
      { t: '次數分配表求平均數：每個值×它的次數，加起來，再÷總次數。',
        ex: '進球數 1、2、3 球的人數是 2、5、3：總進球＝1×2＋2×5＋3×3＝21，總人數 10，平均＝21÷10＝<b>2.1</b> 球。',
        why: '表裡的「2 球、5 人」代表有 5 個人都是 2 球，要算 5 次；只把 1、2、3 相加再÷3 就漏掉了人數。' },
      { t: '極端值會把平均數拉走，中位數比較不受影響；資料有特別大或特別小的數時，用中位數比較能代表多數。',
        ex: '7 位員工月薪（萬元）3、3、4、4、5、5、60：平均數＝84÷7＝<b>12</b>，但中位數只有 <b>4</b>，4 比較像大部分人的月薪。<br>用計算機加很多數時，可以每算一個「值×次數」就按 M＋ 存起來，最後按 MR 叫出總和；有的計算機有 Σ 鍵可以直接加總。',
        why: '平均數要把每一個數都加進去，一個 60 就把總和撐大；中位數只看排在中間的位置，最大的數再大，中間的數也不會變。' }
    ],
    learn: [{ widget: 'statpull' }],
    gens: [
      // ---------- d1（一步、直接算）----------
      // 平均數：前 3 題整數、後 2 題一位小數
      { k: 'mean', d: 1, n: 5, f: function (r, H, i) {
        var t = [['一分鐘仰臥起坐次數', '下', 20, 50], ['數學小考成績', '分', 60, 100], ['投籃 10 次的進球數', '球', 1, 10], ['一週閱讀時間', '分鐘', 30, 120], ['立定跳遠成績', '公分', 150, 220]][i];
        var c = H.ri(r, 5, 8), xs = []; while (xs.length < c) xs.push(H.ri(r, t[2], t[3]));
        var s = sum(xs);
        if (i < 3 ? s % c : (s % c === 0 || s * 10 % c)) return null;
        var ans = H.R(s, c);
        return H.Q('下面是 ' + c + ' 位同學的' + t[0] + '（' + t[1] + '）：' + xs.join('、') + '。平均數是多少？',
          '總和＝' + xs.join('＋') + '＝' + s + '，' + s + '÷' + c + '＝<b>' + D(ans) + '</b> ' + t[1] + '。',
          H.num(ans, { suf: t[1], err: [[s, '這是總和，還要除以 ' + c + '（筆數）。', 'calc']] }), { xs: xs }, { nice: 'dec' });
      } },
      // 中位數：偶數題奇數筆、奇數題偶數筆；資料沒排序
      { k: 'med', d: 1, n: 5, f: function (r, H, i) {
        var t = [['每天看電視的時間', '分鐘', 20, 90], ['一週的零用錢', '元', 50, 300], ['一分鐘跳繩次數', '下', 60, 160], ['身高', '公分', 140, 170], ['上學路上花的時間', '分鐘', 5, 50]][i];
        var c = i % 2 ? H.pick(r, [6, 8]) : H.pick(r, [7, 9]), xs = distinct(r, c, t[2], t[3]); if (!xs) return null;
        var ans = mid(xs), s = xs.slice().sort(asc), errs = [[rawMid(xs), '要先由小排到大，才找正中間。', 'medsort']];
        if (c % 2 === 0) errs.push([s[c / 2 - 1], '偶數筆要取中間兩個數的平均。', 'medev'], [s[c / 2], '偶數筆要取中間兩個數的平均。', 'medev']);
        if (H.eq(errs[0][0], ans)) return null;   // 沒排序的中間剛好也對：換一組
        return H.Q('下面是 ' + c + ' 位同學' + t[0] + '（' + t[1] + '）：' + xs.join('、') + '。中位數是多少？',
          '先排好：' + s.join('、') + '。' + (c % 2 ? '共 ' + c + ' 筆，正中間是第 ' + (c + 1) / 2 + ' 個：<b>' + D(ans) + '</b>。' : '共 ' + c + ' 筆，取第 ' + c / 2 + '、' + (c / 2 + 1) + ' 個的平均：(' + s[c / 2 - 1] + '＋' + s[c / 2] + ')÷2＝<b>' + D(ans) + '</b>。'),
          H.num(ans, { suf: t[1], err: errs }), { xs: xs }, { nice: 'dec' });
      } },
      // 眾數（原始資料）
      { k: 'mode', d: 1, n: 3, f: function (r, H, i) {
        var t = [['鞋子尺寸', '號', 22, 26], ['一週吃早餐的天數', '天', 3, 7], ['投籃 10 次的進球數', '球', 2, 9]][i];
        var m = H.ri(r, t[2], t[3]), cnt = H.ri(r, 3, 5), xs = [], k = {};
        for (var j = 0; j < cnt; j++) xs.push(m);
        for (var tt = 0; xs.length < 13 && tt < 200; tt++) { var x = H.ri(r, t[2], t[3]); if (x !== m && (k[x] || 0) < cnt - 1) { k[x] = (k[x] || 0) + 1; xs.push(x); } }
        if (xs.length < 13 || cnt === m) return null;
        xs = H.shuffle(xs, r);
        return H.Q('下面是 13 位同學的' + t[0] + '（' + t[1] + '）：' + xs.join('、') + '。眾數是多少？',
          m + ' 出現 ' + cnt + ' 次，比其他的值都多，所以眾數是 <b>' + m + '</b> ' + t[1] + '（' + cnt + ' 是次數，不是眾數）。',
          H.num(m, { suf: t[1], err: [[cnt, '這是出現的次數，眾數要答那個值。', 'mode']] }), { xs: xs });
      } },
      // 眾數（次數分配表，選擇）
      { k: 'fmode', d: 1, n: 3, f: function (r, H, i) {
        var t = [['鞋子尺寸', '號', 22], ['家裡的人數', '人', 3], ['一週運動天數', '天', 1]][i];
        var vals = [0, 1, 2, 3, 4].map(function (x) { return t[2] + x; }), cnt = vals.map(function () { return H.ri(r, 1, 12); });
        var mx = Math.max.apply(null, cnt); if (cnt.filter(function (x) { return x === mx; }).length > 1) return null;
        var m = vals[cnt.indexOf(mx)], mn = vals[cnt.indexOf(Math.min.apply(null, cnt))];
        return H.Q('某班同學' + t[0] + '的次數分配表如下。這組資料的眾數是多少' + t[1] + '？',
          '人數最多的是 ' + mx + ' 人，那一格的值是 ' + m + '，所以眾數是 <b>' + m + '</b> ' + t[1] + '（' + mx + ' 是次數）。',
          H.mce(m, [[mx, 'mode'], [vals[4], 'chart'], [mn, 'chart'], [sum(cnt), 'mode'], [vals[0], 'chart']]), { vals: vals, cnt: cnt },
          { svg: ftbl(t[0], t[1], vals, cnt) });
      } },
      // ---------- d2（兩三步）----------
      // 次數分配表的平均數（加權）
      { k: 'table', d: 2, n: 5, f: function (r, H, i) {
        var t = [['每週閱讀本數', '本', 0], ['小考分數', '分', 6], ['投籃 5 次的進球數', '球', 1], ['一週運動天數', '天', 2], ['家裡養的寵物數', '隻', 0]][i];
        var vals = [0, 1, 2, 3, 4].map(function (x) { return t[2] + x; }), N = H.pick(r, [10, 20, 25]), cnt = [1, 1, 1, 1, 1];   // 總人數 10、20、25：平均數最多兩位小數
        for (var z = N - 5; z > 0; z--) cnt[H.ri(r, 0, 4)]++;
        var s = sum(vals.map(function (v, k) { return v * cnt[k]; }));
        var ans = H.R(s, N), plain = H.R(sum(vals), 5);
        if (H.eq(ans, plain)) return null;
        return H.Q('某班同學「' + t[0] + '」的次數分配表如下。全班的平均數是多少' + t[1] + '？',
          '每個值×人數再加起來：' + vals.map(function (v, k) { return v + '×' + cnt[k]; }).join('＋') + '＝' + s + '；總人數 ' + N + '，' + s + '÷' + N + '＝<b>' + D(ans) + '</b> ' + t[1] + '。',
          H.num(ans, { suf: t[1], err: [[plain, '沒有乘人數：每個值要乘它的人數。', 'meanw'], [s, '這是總和，還要除以總人數 ' + N + '。', 'calc']] }), { vals: vals, cnt: cnt },
          { svg: ftbl(t[0], t[1], vals, cnt), nice: 'dec' });
      } },
      // 已知平均數，求缺的那一筆
      { k: 'miss', d: 2, n: 5, f: function (r, H, i) {
        var t = [['數學小考', '分'], ['英文小考', '分'], ['一分鐘跳繩', '下'], ['投籃比賽', '分'], ['自然小考', '分']][i], nm = H.pick(r, NAMES);
        var c = H.ri(r, 4, 6), m = H.ri(r, 70, 88), xs = []; while (xs.length < c - 1) xs.push(H.ri(r, 60, 100));
        var ans = c * m - sum(xs); if (ans < 50 || ans > 100) return null;
        return H.Q(nm + '參加了 ' + c + ' 次' + t[0] + '，平均是 ' + m + ' ' + t[1] + '。前 ' + (c - 1) + ' 次是 ' + xs.join('、') + ' ' + t[1] + '，第 ' + c + ' 次是多少' + t[1] + '？',
          c + ' 次的總和＝' + m + '×' + c + '＝' + c * m + '，減掉前 ' + (c - 1) + ' 次的總和 ' + sum(xs) + '：' + c * m + '−' + sum(xs) + '＝<b>' + ans + '</b> ' + t[1] + '。',
          H.num(ans, { suf: t[1], err: [[c * m, '這是 ' + c + ' 次的總和，還要減掉前 ' + (c - 1) + ' 次。', 'calc'], [m, '平均數不是每一次都一樣。', 'calc']].filter(function (x) { return x[0] !== ans; }) }), { m: m, xs: xs, c: c });
      } },
      // 中位數（偶數筆、沒排序；選擇）
      { k: 'medmc', d: 2, n: 3, f: function (r, H, i) {
        var t = [['一週上網時間', '小時', 2, 30], ['手機裡的 App 數', '個', 15, 60], ['一個月看的書', '本', 1, 20]][i], c = H.pick(r, [6, 8]), xs = distinct(r, c, t[2], t[3]); if (!xs) return null;
        var s = xs.slice().sort(asc), ans = mid(xs), mean = H.R(sum(xs), c);
        if (H.eq(rawMid(xs), ans)) return null;
        return H.Q('下面是 ' + c + ' 位同學' + t[0] + '（' + t[1] + '）：' + xs.join('、') + '。中位數是多少？',
          '先排好：' + s.join('、') + '。偶數筆，取中間兩個 ' + s[c / 2 - 1] + '、' + s[c / 2] + ' 的平均：<b>' + D(ans) + '</b>。',
          H.mce(ans, [[rawMid(xs), 'medsort'], [s[c / 2 - 1], 'medev'], [s[c / 2], 'medev'], [H.nice(mean, 'dec') ? mean : -1, 'calc']].filter(function (x) { return H.cmp(x[0], 0) > 0; }), D), { xs: xs });
      } },
      // 次數分配表的中位數
      { k: 'tmed', d: 2, n: 3, f: function (r, H, i) {
        var t = [['一週運動天數', '天', 1], ['每天喝水的杯數', '杯', 3], ['一個月看電影的次數', '次', 0]][i];
        var vals = [0, 1, 2, 3, 4, 5].map(function (x) { return t[2] + x; }), N = H.pick(r, [20, 30]), cnt = [1, 1, 1, 1, 1, 1];
        for (var k = N - 6; k > 0; k--) cnt[H.ri(r, 0, 5)]++;
        var all = []; vals.forEach(function (v, j) { for (var z = 0; z < cnt[j]; z++) all.push(v); });
        var ans = mid(all), colMid = H.R(vals[2] + vals[3], 2);
        var errs = [[colMid, '要照人數把每個人的值排出來，再找正中間。', 'medsort'], [H.R(sum(all), N), '這是平均數，不是中位數。', 'calc']].filter(function (x) { return !H.eq(x[0], ans); });
        if (!errs.length) return null;
        return H.Q('某班 ' + N + ' 位同學「' + t[0] + '」的次數分配表如下。中位數是多少' + t[1] + '？',
          '共 ' + N + ' 人，中位數是第 ' + N / 2 + '、' + (N / 2 + 1) + ' 人的平均。從小的一格一格累加人數：第 ' + N / 2 + ' 人是 ' + all[N / 2 - 1] + '、第 ' + (N / 2 + 1) + ' 人是 ' + all[N / 2] + '，中位數＝<b>' + D(ans) + '</b> ' + t[1] + '。',
          H.num(ans, { suf: t[1], err: errs }), { vals: vals, cnt: cnt },
          { svg: ftbl(t[0], t[1], vals, cnt), nice: 'dec' });
      } },
      // ---------- d3（要先判斷）----------
      // 哪個代表值比較適合：有極端值 → 中位數；類別資料 → 眾數
      { k: 'best', d: 3, n: 3, f: function (r, H, i) {
        var OPT = ['平均數', '中位數', '眾數', '以上都不能用'];
        if (i === 1) {
          var cs = ['紅色', '藍色', '黑色', '白色'], cnt = cs.map(function () { return H.ri(r, 3, 12); });
          if (cnt.filter(function (x) { return x === Math.max.apply(null, cnt); }).length > 1) return null;
          return H.Q('全班投票選班服顏色：' + cs.map(function (c, j) { return c + ' ' + cnt[j] + ' 票'; }).join('、') + '。想說出「全班最多人想要哪一種顏色」，應該用哪一個代表值？',
            '顏色不是數字，不能加起來算平均，也不能排大小找中間；看哪一種票數最多，用的是<b>眾數</b>。',
            H.mce('眾數', [['平均數', 'mode'], ['中位數', 'mode'], ['以上都不能用', 'read']]), { kind: 'cat', cnt: cnt });
        }
        var t = i === 0 ? ['某間小公司 7 位員工的月薪', '萬元', 3, 9, 7, 40, 90, '大部分員工的月薪'] : ['某社區 9 戶人家上個月的用水量', '度', 10, 30, 9, 120, 200, '大部分人家的用水量'];
        var xs = distinct(r, t[4] - 1, t[2], t[3]); if (!xs) return null;
        xs.push(H.ri(r, t[5], t[6])); xs.sort(asc);
        var mean = sum(xs) / xs.length, md = xs[(xs.length - 1) / 2];
        return H.Q(t[0] + '（' + t[1] + '）：' + xs.join('、') + '。想用一個數說明「' + t[7] + '」，用哪一個代表值最適合？',
          '最後一個 ' + xs[xs.length - 1] + ' 特別大，平均數約 ' + Math.round(mean) + '，被它拉高了；資料沒有重複的數，眾數也沒有意義。中位數 ' + md + ' 不受極端值影響，最能代表大部分，答案是<b>中位數</b>。',
          H.mce('中位數', [['平均數', 'outlier'], ['眾數', 'mode'], ['以上都不能用', 'read']]), { kind: 'num', xs: xs });
      } },
      // 加入一筆資料後，平均數、中位數怎麼變
      { k: 'change', d: 3, n: 2, f: function (r, H, i) {
        var xs = distinct(r, 5, 10, 40); if (!xs) return null; xs.sort(asc);
        var s = sum(xs), x;
        if (i === 0) x = xs[4] + H.ri(r, 5, 30);                         // 加入比最大還大的數
        else { if (s % 5) return null; x = s / 5; if (x === xs[2] || xs.indexOf(x) >= 0) return null; }   // 加入剛好等於平均數的數
        var ys = xs.concat([x]), dir = function (a, b) { var c = H.cmp(b, a); return c > 0 ? '變大' : c < 0 ? '變小' : '不變'; };
        var dm = dir(H.R(s, 5), H.R(s + x, 6)), dd = dir(mid(xs), mid(ys)), alt = function (d) { return d === '不變' ? '變大' : '不變'; };
        var show = function (p) { return '平均數' + p[0] + '，中位數' + p[1]; };
        return H.Q('一組資料：' + xs.join('、') + '。再加入一筆資料 ' + x + ' 之後，平均數和中位數各會怎麼變？',
          '原來平均數＝' + s + '÷5＝' + D(H.R(s, 5)) + '，中位數＝' + xs[2] + '。加入 ' + x + ' 後共 6 筆：平均數＝' + (s + x) + '÷6' + ((s + x) % 6 && !H.toDec(H.R(s + x, 6)) ? '，約 ' + Math.round((s + x) / 6 * 10) / 10 : '＝' + D(H.R(s + x, 6))) + '（' + dm + '）；排好後中位數＝' + D(mid(ys)) + '（' + dd + '）。答案：<b>' + show([dm, dd]) + '</b>。',
          H.mce(show([dm, dd]), [[show([alt(dm), dd]), 'calc'], [show([dm, alt(dd)]), 'medev'], [show([alt(dm), alt(dd)]), 'read']]), { xs: xs, x: x });
      } },
      // 兩組合起來的平均（人數不同，不能直接平均兩個平均數）
      { k: 'merge', d: 3, n: 3, f: function (r, H, i) {
        // 先選答案 ans，再倒推：n1(m1−ans)＝n2(ans−m2) → m1＝ans＋k·n2/g、m2＝ans−k·n1/g
        var t = ['數學', '英文', '國文'][i], n1 = H.ri(r, 10, 35), n2 = H.ri(r, 10, 35), ans = H.ri(r, 65, 85), g = H.gcd(n1, n2), k = H.ri(r, 1, 3) * (r() < 0.5 ? -1 : 1);
        var m1 = ans + k * n2 / g, m2 = ans - k * n1 / g, tot = n1 * m1 + n2 * m2;
        if (n1 === n2 || m1 < 50 || m1 > 98 || m2 < 50 || m2 > 98) return null;
        return H.Q('甲班 ' + n1 + ' 人，' + t + '考試平均 ' + m1 + ' 分；乙班 ' + n2 + ' 人，平均 ' + m2 + ' 分。兩班合起來的平均是幾分？',
          '先算兩班總分：' + m1 + '×' + n1 + '＋' + m2 + '×' + n2 + '＝' + tot + '；總人數 ' + (n1 + n2) + '，' + tot + '÷' + (n1 + n2) + '＝<b>' + ans + '</b> 分。兩班人數不一樣，不能直接 (' + m1 + '＋' + m2 + ')÷2。',
          H.num(ans, { suf: '分', err: [[H.R(m1 + m2, 2), '兩班人數不一樣，不能直接把兩個平均相加除以 2。', 'meanw'], [tot, '這是兩班的總分，還要除以總人數。', 'calc']].filter(function (x) { return !H.eq(x[0], ans); }) }), { n1: n1, m1: m1, n2: n2, m2: m2 });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
