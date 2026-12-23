/* 國二 八上 5 統計資料處理（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：累積次數、相對次數、累積相對次數的表和折線圖。不考：平均數、中位數的計算（國一）；四分位數、盒狀圖（g9b3）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。總人數不用 100（人數和百分比會一樣），也不用 20（動畫 CN 的數字）。 */
(function (MG) {
  'use strict';
  var H = MG.H, INK = H.INK, K = 5;   // 每張表、每張圖都是 5 組
  var sum = function (a) { return a.reduce(function (s, x) { return s + x; }, 0); };
  var acc = function (c) { return c.map(function (_, i) { return sum(c.slice(0, i + 1)); }); };
  // 題材：[名稱, 單位, 第一組左端, 組距]
  var TH = [['身高', '公分', 140, 10], ['立定跳遠', '公分', 120, 20], ['一週閱讀時間', '分鐘', 0, 30], ['上學時間', '分鐘', 0, 10], ['體重', '公斤', 35, 5], ['坐姿體前彎', '公分', 10, 5], ['仰臥起坐', '次', 10, 10]];
  var at = function (T, i) { return T[2] + i * T[3]; };                               // 第 i 條組界
  var g = function (T, i) { return at(T, i) + '～' + at(T, i + 1); };                  // 第 i 組
  var gu = function (T, i) { return g(T, i) + ' ' + T[1]; };
  var under = function (T, i) { return '未滿 ' + at(T, i) + ' ' + T[1]; }, over = function (T, i) { return at(T, i) + ' ' + T[1] + '以上'; };
  var NOTE = '（每組含左端，不含右端）';
  // N 分成 5 組，每組是 u 的倍數、至少 u；中間的組比較多。flat＝不偏中間
  function dist(r, N, u, flat) {
    var a = [1, 1, 1, 1, 1], m = N / u - K; for (; m > 0; m--) a[Math.floor((flat ? r() : (r() + r()) / 2) * K)]++;
    if (a.join() === '2,3,5,6,4') return dist(r, N, u, flat);   // 動畫 CN 的數字
    return a.map(function (x) { return x * u; });
  }
  // 同一個錯答只留第一句
  var er = function (L) { return L.filter(function (e, i) { return !L.slice(0, i).some(function (y) { return JSON.stringify(y[0]) === JSON.stringify(e[0]); }); }); };
  function tbl(rows, label) {
    var cw = rows[0].map(function (_, j) { return Math.max.apply(null, rows.map(function (row) { return Math.ceil(H.tw(row[j], 14)); })) + 14; }), ch = 32, b = '';
    rows.forEach(function (row, i) { var x = 1; row.forEach(function (c, j) { b += '<rect x="' + x + '" y="' + (1 + i * ch) + '" width="' + cw[j] + '" height="' + ch + '" fill="' + (/^[甲乙]$/.test(c) ? '#fff4d6' : i === 0 || j === 0 ? '#eef6ff' : '#fff') + '" stroke="' + INK + '" stroke-width="1.5"/>' + H.txt(x + cw[j] / 2, 1 + i * ch + 21, c, { fs: 14 }); x += cw[j]; }); });
    return H.svg(sum(cw) + 2, rows.length * ch + 2, b, label);
  }
  var hd = function (T) { return T[0] + '（' + T[1] + '）'; };
  // 一欄是分組、後面每一欄 [標題, 5 個值]
  function gt(T, cols, extra) { return tbl([[hd(T)].concat(cols.map(function (c) { return c[0]; }))].concat([0, 1, 2, 3, 4].map(function (i) { return [g(T, i)].concat(cols.map(function (c) { return String(c[1][i]); })); }), extra || []), T[0] + '的統計表'); }
  var edges = function (T) { return [0, 1, 2, 3, 4, 5].map(function (i) { return at(T, i); }); };
  var cl = function (T, S, top, step) { return H.chart({ x: edges(T), y: S, kind: 'line', cum: true, top: top, step: step, xt: hd(T), yt: '累積次數（人）', label: T[0] + '的累積次數折線圖' }); };
  var pl = function (T, S) { return H.chart({ x: edges(T), y: S, kind: 'line', cum: true, top: 100, step: 10, xt: hd(T), yt: '累積相對次數（%）', label: T[0] + '的累積相對次數折線圖' }); };
  var rl = function (T, p) { return H.chart({ x: edges(T), y: p, kind: 'line', top: 60, step: 10, xt: hd(T), yt: '相對次數（%）', label: T[0] + '的相對次數折線圖' }); };   // 沒有累積：點在組中點
  var pc = function (a) { return a.map(function (x) { return x + '%'; }); };
  var CN = [[36, 4, 40], [45, 5, 50], [27, 3, 30], [32, 4, 40], [35, 5, 40], [18, 2, 20]];      // 累積次數折線圖：[總數, 一格, 縱軸最大]
  var TN = [[25, 1], [40, 2], [50, 1], [60, 3], [80, 4], [30, 3]];                               // 表：[總數, 每組是幾的倍數] → 百分率都是整數
  var pct = { suf: '%' }, WHO = '位同學的';
  var num = function (a, suf, err) { return H.num(a, { suf: suf, err: er(err) }); };
  // 四個選項的比較題
  var CMP = ['甲班', '乙班', '兩班一樣高', '人數不同，不能比'], cmpShow = function (x) { return CMP[x]; };

  var C1 = ['身高', '公分', 145, 5], c1 = [4, 9, 16, 14, 7], S1 = acc(c1), p1 = c1.map(function (x) { return x * 2; }), P1 = acc(p1);   // 重點卡、學頁共用：50 人
  MG.unit({
    id: 'g8a12', pending: '待課本核對', e0: 'cumfreq',
    cards: [
      { t: '相對次數＝這一組的次數÷總次數，常寫成百分率。',
        ex: '50 位同學，有 14 位的身高是 160～165 公分，相對次數＝14÷50＝0.28＝<b>28%</b>。',
        why: '次數說的是「有幾個」，相對次數說的是「占全部的多少」。所有組的相對次數加起來是 100%。' },
      { t: '累積次數＝從第一組加到這一組。',
        ex: '人數依序是 4、9、16、14、7，累積次數就是 4、13、29、43、<b>50</b>。',
        why: '把前面每一組都疊上來，就知道「未滿這一組右端」的一共有幾個。最後一個累積次數，一定等於總次數。',
        svg: gt(C1, [['人數', c1], ['累積次數', S1]]) },
      { t: '累積折線圖的點畫在每一組的右端，高度是累積到那裡的量。',
        ex: '橫軸 160 的點，高度是 58%，表示未滿 160 公分的占 <b>58%</b>；160 公分以上的占 100−58＝<b>42%</b>。',
        why: '量到右端，這一組的人才全部算完。因為是一直往上加，線只會往上或走平。相對次數折線圖沒有累積，點畫在每一組的中間，高度就是那一組自己的。',
        svg: H.chart({ x: edges(C1), y: P1, kind: 'line', cum: true, top: 100, step: 10, xt: hd(C1), yt: '累積相對次數（%）' }) },
      { t: '要某一組的量，用「這一點」減「前一點」。',
        ex: '未滿 165 公分的有 43 人，未滿 160 公分的有 29 人，160～165 公分的有 43−29＝<b>14 人</b>。',
        why: '累積的數把前面的組也算進去了，扣掉前面的，才是這一組自己的。線越陡，這一組的人越多。' },
      { t: '兩群人的總數不一樣，要比相對次數。',
        ex: '甲班 25 人有 9 人達標，是 36%；乙班 40 人有 12 人達標，是 30%。乙班達標的人比較多，但 <b>甲班達標的比例比較高</b>。',
        why: '人多的班，達標的人本來就容易比較多。除以總人數以後，才是在一樣的標準上比。' }
    ],
    learn: [
      { steps: 'A', title: '一張表，一欄一欄補滿', k: ['rel', 'cum', 'tab'], frames: [
        { t: '50 位同學量身高，先數出每一組有幾人。', svg: gt(C1, [['人數', c1]]) },
        { t: '每一組的人數都除以總人數 50，就是相對次數。', m: '4÷50＝8%，9÷50＝18%', svg: gt(C1, [['人數', c1], ['相對次數', pc(p1)]]) },
        { t: '從第一組開始往下加，就是累積相對次數。', m: '8＋18＝26，26＋32＝58', svg: gt(C1, [['人數', c1], ['相對次數', pc(p1)], ['累積相對次數', pc(P1)]]) },
        { t: '檢查：最後一格一定是 100%。不是的話，回頭找哪一組漏加了。', m: '58＋28＋14＝100' }] },
      { steps: 'B', title: '第 25 位在哪一組', k: ['med', 'back'], frames: [
        { t: '把 50 個人從矮排到高。想知道第 25 位的身高在哪一組，看累積次數就好。', svg: gt(C1, [['人數', c1], ['累積次數', S1]]) },
        { t: '累積到 150～155 這一組，才排到第 13 位，還沒輪到他。', m: '4＋9＝13' },
        { t: '再加下一組的 16 人，已經排到第 29 位。第 14 位到第 29 位，都在這一組。', m: '13＋16＝29' },
        { t: '25 在 14 和 29 中間，所以第 25 位在 155～160 公分這一組。', m: '13＜25，25＜29' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'rel', d: 1, n: 5, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.pick(r, TN), c = dist(r, N[0], N[1]), j = H.ri(r, 0, 4), n = c[j], a = 100 * n / N[0], t = i % 2;
        if (i === 4) {
          c = dist(r, 100, 10); j = H.ri(r, 1, 3);
          return H.Q('下面是一些同學' + T[0] + '的相對次數折線圖，點畫在每一組的中間。' + gu(T, j) + '這一組的相對次數是百分之幾？', '點畫在每一組的中間，高度就是這一組自己的相對次數。找到 ' + g(T, j) + ' 中間的點，高度是 <b>' + c[j] + '%</b>。這不是累積的圖，不用再減前一點。',
            num(c[j], '%', [[c[j - 1], '這是旁邊那一組的點，要找 ' + g(T, j) + ' 中間的點。', 'read'], [c[j + 1], '這是旁邊那一組的點，要找 ' + g(T, j) + ' 中間的點。', 'read'], [acc(c)[j], '這是累積相對次數。題目只問這一組，前面的不用加。', 'cumfreq'], [Math.abs(c[j] - c[j - 1]), '累積的圖才要減前一點，這張圖不用。', 'cumfreq']]), { T: T.slice(2), c: c, a: at(T, j), b: at(T, j + 1), mid: 1 }, { svg: rl(T, c) });
        }
        return H.Q(t ? '下表是一些同學的' + T[0] + NOTE + '。' + gu(T, j) + '這一組的相對次數是百分之幾？' : '調查 ' + N[0] + ' ' + WHO + T[0] + '，' + gu(T, j) + '的有 ' + n + ' 人。這一組的相對次數是百分之幾？',
          '相對次數是這一組占全部的多少。' + (t ? '全部有 ' + c.join('＋') + '＝' + N[0] + ' 人，' : '') + n + '÷' + N[0] + '＝' + H.fmt(H.R(n, N[0]), 'dec') + '＝<b>' + a + '%</b>。',
          num(a, '%', [[n, '這是人數，還要除以總人數。', 'relfreq'], [H.R(100 * n, N[0] - n), '要除以全部的人，不是除以其他組的人。', 'relfreq'], [H.R(n, N[0]), '這是小數，題目問百分之幾，還要乘 100。', 'unit']]), { T: T.slice(2), c: c, a: at(T, j), b: at(T, j + 1) }, t ? { svg: gt(T, [['人數', c]]) } : null);
      } },
      { k: 'cum', d: 1, n: 5, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.ri(r, 28, 60), c = dist(r, N, 1), j = H.ri(r, 1, 3), S = acc(c);
        return H.Q('下表是 ' + N + ' ' + WHO + T[0] + NOTE + '。' + (i % 2 ? under(T, j + 1) + '的一共有幾人？' : '累積到 ' + gu(T, j) + '這一組，累積次數是幾人？'), '累積就是從第一組加到這一組：' + c.slice(0, j + 1).join('＋') + '＝<b>' + S[j] + '</b> 人。',
          num(S[j], '人', [[c[j], '這只是 ' + g(T, j) + ' 這一組，前面的也要加。', 'cumfreq'], [S[j - 1], g(T, j) + ' 這一組也要加進去。', 'cumfreq'], [N - S[j - 1], '要從第一組往下加，不是從最後一組往上加。', 'cumfreq'], [N - S[j], '這是後面幾組的人數。', 'read']]), { T: T.slice(2), c: c, a: T[2], b: at(T, j + 1) }, { svg: gt(T, [['人數', c]]) });
      } },
      { k: 'rd', d: 1, n: 4, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.pick(r, CN), S = acc(dist(r, N[0], N[1])), j = H.ri(r, 1, 3), all = i === 3, c = S.map(function (x, k) { return x - (S[k - 1] || 0); });
        if (all) return H.Q('下面是一些同學' + T[0] + '的累積次數折線圖。一共調查了幾人？', '累積到最後一組，就把每一個人都算進去了。最右邊的點高度是 <b>' + N[0] + '</b>，所以一共 ' + N[0] + ' 人。',
          num(N[0], '人', [[N[2], '這是縱軸最上面的數，要看最右邊的點有多高。', 'read'], [S[3], '最後一組的人還沒加進來。', 'cumfreq']]), { T: T.slice(2), c: c, a: T[2], b: at(T, 5) }, { svg: cl(T, S, N[2], N[1]) });
        return H.Q('下面是 ' + N[0] + ' ' + WHO + T[0] + '累積次數折線圖。' + under(T, j + 1) + '的有幾人？', '點畫在每一組的右端。找到橫軸 ' + at(T, j + 1) + '，往上看那個點的高度是 <b>' + S[j] + '</b>，就是' + under(T, j + 1) + '的人數。',
          num(S[j], '人', [[S[j - 1], '你看的是橫軸 ' + at(T, j) + ' 的點。', 'read'], [N[0] - S[j], '這是 ' + over(T, j + 1) + '的人數。', 'read'], [c[j], '這只是 ' + g(T, j) + ' 這一組的人數。', 'cumfreq']]), { T: T.slice(2), c: c, a: T[2], b: at(T, j + 1) }, { svg: cl(T, S, N[2], N[1]) });
      } },
      { k: 'hi', d: 1, n: 5, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.pick(r, i === 3 ? TN : CN), u = N[1], c = dist(r, N[0], u, i !== 2), t = i % 2, j = 0, k; for (k = 1; k < K; k++) if (c[k] > c[j]) j = k;
        if (j === 4 || c.some(function (x, k) { return k !== j && x > c[j] - (t ? 2 : u); })) return null;
        if (i === 3) c = c.map(function (x) { return 100 * x / N[0]; });
        var S = acc(c), un = i === 3 ? '%' : ' 人', w = [[4, 'cumfreq']]; [0, 1, 2, 3].forEach(function (k) { if (k !== j) w.push([k, 'calc']); });
        return H.Q((t ? '下表是一些同學' + T[0] + '的' + (i === 3 ? '累積相對次數' : '累積次數') + NOTE + '。' : '下面是一些同學' + T[0] + '的累積次數折線圖。') + '哪一組的人最多？', (t ? '累積的數要跟前一個相減，才是這一組自己的。' : '哪一段往上升最多，那一組的人就最多。') + g(T, j) + ' 增加了 ' + S[j] + '−' + (S[j - 1] || 0) + '＝' + c[j] + un + '，最多，答案是 <b>' + g(T, j) + '</b>。',
          H.mce(j, w, function (x) { return gu(T, x); }), { T: T.slice(2), c: c }, { svg: t ? gt(T, [i === 3 ? ['累積相對次數', pc(S)] : ['累積次數', S]]) : cl(T, S, N[2], u) });
      } },
      // ---------- d2 ----------
      { k: 'back', d: 2, n: 5, f: function (r, H, i) {
        var T = H.pick(r, TH), ch = i === 1 || i === 2, N = ch ? H.pick(r, CN) : [H.ri(r, 30, 60), 1], c = dist(r, N[0], N[1]), S = acc(c), two = i === 2 || i === 4, j = H.ri(r, 1, two ? 2 : 3), e = two ? j + 1 : j, A = S[e] - S[j - 1];
        return H.Q('下' + (ch ? '面' : '表') + '是 ' + N[0] + ' ' + WHO + T[0] + '累積次數' + (ch ? '折線圖' : '') + '。' + at(T, j) + ' ' + T[1] + '以上、' + under(T, e + 1) + '的有幾人？',
          under(T, e + 1) + '的有 ' + S[e] + ' 人，裡面有 ' + S[j - 1] + ' 人' + under(T, j) + '，要扣掉：' + S[e] + '−' + S[j - 1] + '＝<b>' + A + '</b> 人。',
          num(A, '人', [[S[e], '這是' + under(T, e + 1) + '的全部，還要扣掉前面的。', 'cumfreq'], [S[e] - S[j], two ? '少算了 ' + g(T, j) + ' 這一組。' : '兩個點選錯了。', 'cumfreq'], [N[0] - S[j - 1], '這是 ' + over(T, j) + '的全部，後面幾組不能算。', 'read'], [S[Math.min(4, e + 1)] - S[e], '你算到後面一組去了。', 'read']].filter(function (x) { return x[0]; })), { T: T.slice(2), c: c, a: at(T, j), b: at(T, e + 1) },
          { svg: ch ? cl(T, S, N[2], N[1]) : i ? tbl([[T[0], '累積次數']].concat(S.map(function (s, k) { return [under(T, k + 1), String(s)]; })), T[0] + '的累積次數表') : gt(T, [['累積次數', S]]) });
      } },
      { k: 'tab', d: 2, n: 5, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.pick(r, TN), c = dist(r, N[0], N[1]), p = c.map(function (x) { return 100 * x / N[0]; }), P = acc(p), a = H.ri(r, 0, 4), b = H.ri(r, 1, 3), t = i % 2; if (a === b || p[b] === P[b - 1]) return null;
        var cc = c.map(String), pp = pc(p), PP = pc(P); PP[b] = '乙'; if (t) cc[a] = '甲'; else pp[a] = '甲';
        return H.Q('下表是 ' + N[0] + ' ' + WHO + T[0] + NOTE + '。甲、乙各是多少？依序填進兩格。', (t ? '甲是人數，用總人數乘相對次數：' + N[0] + '×' + p[a] + '%＝<b>' + c[a] + '</b>。' : '甲是相對次數，用人數除以總人數：' + c[a] + '÷' + N[0] + '＝<b>' + p[a] + '%</b>。') + '乙是累積，從第一組加到這一組：' + p.slice(0, b + 1).join('＋') + '＝<b>' + P[b] + '%</b>。',
          H.nums([t ? c[a] : p[a], P[b]], t ? ['人', '%'] : ['%', '%'], { err: [[H.tup(t ? p[a] : c[a], P[b]), t ? '甲那一欄是人數，不是百分率。' : '甲那一欄是相對次數，人數還要除以 ' + N[0] + '。', 'relfreq'], [H.tup(t ? c[a] : p[a], p[b]), '乙是累積的，前面幾組也要加進去。', 'cumfreq'], [H.tup(t ? c[a] : p[a], P[b - 1]), '乙要連自己這一組也加進去。', 'cumfreq']] }), { T: T.slice(2), c: c, a: a, b: b, t: t },
          { svg: gt(T, [['人數', cc], ['相對次數', pp], ['累積相對次數', PP]]) });
      } },
      { k: 'crd', d: 2, n: 5, f: function (r, H, i) {
        var T = H.pick(r, TH), c = dist(r, 100, 10), P = acc(c), j = H.ri(r, 1, 3), q = '下面是一些同學' + T[0] + '的累積相對次數折線圖。', v = { T: T.slice(2), c: c }, sv = { svg: pl(T, P) };
        if (i === 4) { v.inv = P[j]; return H.Q(q + '未滿多少' + T[1] + '的同學占 ' + P[j] + '%？', '從縱軸 ' + P[j] + '% 往右找到點，再往下看橫軸，是 <b>' + at(T, j + 1) + '</b> ' + T[1] + '。點畫在每一組的右端。', num(at(T, j + 1), T[1], [[at(T, j), '點畫在每一組的右端，不是左端。', 'cumfreq'], [at(T, j) + T[3] / 2, '點畫在右端，不是每一組的中間。', 'cumfreq']]), v, sv); }
        if (i % 2 === 0) { v.a = at(T, j + 1); v.b = at(T, 5); return H.Q(q + over(T, j + 1) + '的占百分之幾？', '橫軸 ' + at(T, j + 1) + ' 的點是 ' + P[j] + '%，那是' + under(T, j + 1) + '的。全部是 100%，剩下的就是 ' + over(T, j + 1) + '：100−' + P[j] + '＝<b>' + (100 - P[j]) + '%</b>。',
          num(100 - P[j], '%', [[P[j], '這是' + under(T, j + 1) + '的，題目問的是「以上」。', 'read'], [100 - P[j - 1], '你看的是橫軸 ' + at(T, j) + ' 的點。', 'read'], [c[j + 1], '這只是 ' + g(T, j + 1) + ' 這一組，後面的組也要算。', 'cumfreq']]), v, sv); }
        v.a = at(T, j); v.b = at(T, j + 1);
        return H.Q(q + gu(T, j) + '這一組占百分之幾？', '這一組自己的量，是兩個點的高度差：' + P[j] + '−' + P[j - 1] + '＝<b>' + c[j] + '%</b>。',
          num(c[j], '%', [[P[j], '這是' + under(T, j + 1) + '的全部，要扣掉前一個點。', 'cumfreq'], [P[j - 1], '這是前面幾組的，還沒算到這一組。', 'cumfreq'], [100 - P[j], '這是後面幾組的。', 'read'], [c[j + 1], '你算到後面一組去了。', 'read'], [c[j - 1], '你算到前面一組去了。點畫在每一組的右端。', 'read']]), v, sv);
      } },
      { k: 'cmpr', d: 2, n: 4, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.shuffle(H.pick(r, [[25, 40], [30, 50], [25, 50], [40, 60], [30, 40], [25, 30]]), r), c = N.map(function (n) { return dist(r, n, 1); }), j = H.ri(r, 2, 4), t = i % 2;
        var n = c.map(function (x) { return sum(x.slice(j)); }), p = n.map(function (x, k) { return 100 * x / N[k]; }), a = p[0] > p[1] ? 0 : p[0] < p[1] ? 1 : 2; if (p.some(function (x) { return x !== Math.floor(x); })) return null;
        if (i === 2 ? a !== 2 : a === 2 || n[a] >= n[1 - a] || Math.abs(p[0] - p[1]) < 3) return null;   // 只比人數一定選錯
        var more = n[0] > n[1] ? 0 : 1;
        return H.Q((t ? '下表是兩班同學的' + T[0] + NOTE + '。' : '量' + T[0] + '：甲班 ' + N[0] + ' 人，' + over(T, j) + '的有 ' + n[0] + ' 人；乙班 ' + N[1] + ' 人，' + over(T, j) + '的有 ' + n[1] + ' 人。') + '哪一班「' + over(T, j) + '」的比例比較高？', '兩班人數不同，要比相對次數。甲班 ' + n[0] + '÷' + N[0] + '＝' + p[0] + '%，乙班 ' + n[1] + '÷' + N[1] + '＝' + p[1] + '%，所以是<b>' + CMP[a] + '</b>。',
          H.mce(a, [[more, 'relfreq'], [1 - more, 'calc'], [2, 'calc'], [3, 'relfreq']].filter(function (x) { return x[0] !== a; }), cmpShow), { T: T.slice(2), c: c, a: at(T, j) }, t ? { svg: gt(T, [['甲班', c[0]], ['乙班', c[1]]], [['合計', String(N[0]), String(N[1])]]) } : null);
      } },
      // ---------- d3 ----------
      { k: 'total', d: 3, n: 4, f: function (r, H, i) {
        var T = H.pick(r, TH), ch = i % 2, N = H.pick(r, [40, 60, 80, 120, 140, 160, 180, 240]), c = dist(r, 100, ch ? 10 : 5), P = acc(c), j = H.ri(r, 1, 3), up = i > 1, d = up ? 100 - P[j] : c[j], n = N * d / 100; if (n !== Math.floor(n) || n === d) return null;
        var what = up ? over(T, j + 1) : gu(T, j);
        return H.Q((ch ? '下面是一些同學' + T[0] + '的累積相對次數折線圖。' : '調查一些同學的' + T[0] + '，' + (up ? '' : under(T, j) + '的占 ' + P[j - 1] + '%，') + under(T, j + 1) + '的占 ' + P[j] + '%。') + '已知 ' + what + '的有 ' + n + ' 人，全部有幾人？', '先找 ' + n + ' 人占百分之幾：' + (up ? '100−' + P[j] : P[j] + '−' + P[j - 1]) + '＝' + d + '%。全部的 ' + d + '% 是 ' + n + ' 人，全部是 ' + n + '÷[[' + d + '/100]]＝<b>' + N + '</b> 人。',
          num(N, '人', [[H.R(100 * n, P[j]), P[j] + '% 是' + under(T, j + 1) + '的全部，不是這 ' + n + ' 人占的。', 'cumfreq'], [H.R(n * d, 100), '這是 ' + n + ' 人的 ' + d + '%。要找全部，是用除的。', 'relfreq']].concat(up ? [] : [[H.R(100 * n, P[j - 1]), P[j - 1] + '% 是' + under(T, j) + '的，跟這 ' + n + ' 人無關。', 'cumfreq']])), { T: T.slice(2), c: c, a: up ? at(T, j + 1) : at(T, j), b: up ? at(T, 5) : at(T, j + 1), n: n }, ch ? { svg: pl(T, P) } : null);
      } },
      { k: 'med', d: 3, n: 3, f: function (r, H, i) {
        var T = H.pick(r, TH), ch = i !== 1, N = ch ? H.pick(r, [[25, 5, 30], [35, 5, 40], [45, 5, 50]]) : [2 * H.ri(r, 15, 27) + 1, 1], m = (N[0] + 1) / 2, c, S, j, k, h, t;
        for (t = 0; t < 200; t++) {   // 正中間的人不在人最多的組、也不在第 3 組，猜的才不會剛好對
          c = dist(r, N[0], N[1], true); S = acc(c); j = 0; while (S[j] < m) j++; h = c.indexOf(Math.max.apply(null, c)); if (j !== 2 && c[j] < c[h] && j > 0) break;
        }
        if (t === 200) return null;
        var w = [[h, 'read'], [2, 'cumfreq']]; for (k = 4; k >= 0; k--) if (k !== j && k !== h && k !== 2) w.push([k, 'cumfreq']);
        return H.Q('下' + (ch ? '面' : '表') + '是 ' + N[0] + ' ' + WHO + T[0] + '累積次數' + (ch ? '折線圖' : '') + '。把 ' + N[0] + ' 個人由小到大排，正中間那一位在哪一組？', N[0] + ' 個人的正中間是第 ' + m + ' 位，前後各有 ' + (m - 1) + ' 人。' + under(T, j) + '的有 ' + S[j - 1] + ' 人，' + under(T, j + 1) + '的有 ' + S[j] + ' 人，第 ' + m + ' 位在 <b>' + gu(T, j) + '</b>這一組。',
          H.mce(j, w, function (x) { return gu(T, x); }), { T: T.slice(2), c: c }, { svg: ch ? cl(T, S, N[2], N[1]) : gt(T, [['累積次數', S]]) });
      } },
      { k: 'inv', d: 3, n: 3, f: function (r, H, i) {
        var T = H.pick(r, TH), N = H.pick(r, [40, 60, 70, 80, 120, 160, 180]), c = dist(r, 100, 10), P = acc(c), j = H.ri(r, 1, 3), mid = i === 2, d = mid ? c[j] : 100 - P[j], n = N * d / 100;
        return H.Q('下' + (i === 1 ? '表' : '面') + '是 ' + N + ' ' + WHO + T[0] + '累積相對次數' + (i === 1 ? NOTE : '折線圖') + '。' + (mid ? at(T, j) + ' ' + T[1] + '以上、' + under(T, j + 1) : over(T, j + 1)) + '的有幾人？', (mid ? '兩點相減，這一組占 ' + P[j] + '−' + P[j - 1] : under(T, j + 1) + '的占 ' + P[j] + '%，以上的占 100−' + P[j]) + '＝' + d + '%。再用總人數乘：' + N + '×' + d + '%＝<b>' + n + '</b> 人。',
          num(n, '人', [[d, '這是百分之幾，還要換成人數。', 'relfreq'], [N * P[j] / 100, '這是' + under(T, j + 1) + '的全部人數。', 'cumfreq'], mid ? [N * P[j - 1] / 100, '這是' + under(T, j) + '的人數。', 'cumfreq'] : [N * (100 - P[j - 1]) / 100, '你看的是 ' + at(T, j) + ' 的那一個數。', 'read']]), { T: T.slice(2), c: c, N: N, a: mid ? at(T, j) : at(T, j + 1), b: mid ? at(T, j + 1) : at(T, 5) }, { svg: i === 1 ? gt(T, [['累積相對次數', pc(P)]]) : pl(T, P) });
      } },
      // ---------- 應用題 ----------
      { k: 'wJump', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 3, 7), b = H.ri(r, 6, 12), c = H.ri(r, 7, 14), d = H.ri(r, 3, 8), x = i ? 160 : 180, A = i ? c + d : a + b + c;
        return H.Q('體育老師量立定跳遠：未滿 140 公分的有 ' + a + ' 人，140～160 公分的有 ' + b + ' 人，160～180 公分的有 ' + c + ' 人，180 公分以上的有 ' + d + ' 人（每組含左端，不含右端）。' + (i ? '160 公分以上可以參加校隊選拔，' : '未滿 180 公分的要再練習，') + '一共有幾人？', '把符合的每一組都加起來：' + (i ? c + '＋' + d : a + '＋' + b + '＋' + c) + '＝<b>' + A + '</b> 人。',
          num(A, '人', i ? [[c, '180 公分以上的也符合。', 'cumfreq'], [a + b, '這是未滿 160 公分的人數。', 'read'], [d, '160～180 公分的也符合。', 'cumfreq']] : [[c, '前面兩組也未滿 180 公分。', 'cumfreq'], [a + b, '160～180 公分的也未滿 180 公分。', 'cumfreq'], [d, '這是 180 公分以上的人數。', 'read']]), { n: [a, b, c, d], x: x, up: i });
      } },
      { k: 'wRead', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var N = H.pick(r, TN), a = N[1] * H.ri(r, 2, 4), b = N[1] * H.ri(r, 3, 5), c = N[0] - a - b, p = 100 * c / N[0]; if (c < 2 || c > N[0] * 0.6 || c <= b || a === b || [N[0], a, b].indexOf(p) >= 0) return null;   // 答案不能等於題目裡的數字（照抄就對）
        return H.Q('圖書館請 ' + N[0] + ' 位同學記下一週的閱讀時間：未滿 1 小時的有 ' + a + ' 人，1 小時以上、未滿 2 小時的有 ' + b + ' 人，其他人都是 2 小時以上。2 小時以上的占百分之幾？', '先找 2 小時以上的人數：' + N[0] + '−' + a + '−' + b + '＝' + c + ' 人。再除以總人數：' + c + '÷' + N[0] + '＝<b>' + p + '%</b>。',
          num(p, '%', [[c, '這是人數，還要除以總人數。', 'relfreq'], [H.R(100 * c, a + b), '要除以全部的人，不是除以其他人。', 'relfreq'], [100 - p, '這是未滿 2 小時的。', 'read']]), { N: N[0], n: [a, b] });
      } },
      { k: 'wTrip', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var N = H.pick(r, TN), c = dist(r, N[0], N[1]), S = acc(c), j = i ? 1 : 2, n = c[j], p = 100 * n / N[0], u = function (k) { return '未滿 ' + 10 * (k + 1) + ' 分鐘的有 ' + S[k] + ' 人'; };
        return H.Q('調查 ' + N[0] + ' 位同學上學要花的時間：' + u(0) + '，' + u(1) + '，' + u(2) + '，其他人都是 30 分鐘以上。' + 10 * j + ' 分鐘以上、未滿 ' + 10 * (j + 1) + ' 分鐘的有幾人？占全部的百分之幾？', u(j) + '，裡面有 ' + S[j - 1] + ' 人未滿 ' + 10 * j + ' 分鐘，' + S[j] + '−' + S[j - 1] + '＝<b>' + n + '</b> 人。占全部的 ' + n + '÷' + N[0] + '＝<b>' + p + '%</b>。',
          H.nums([n, p], ['人', '%'], { err: [[H.tup(S[j], 100 * S[j] / N[0]), S[j] + ' 人是未滿 ' + 10 * (j + 1) + ' 分鐘的全部，要扣掉更快到的人。', 'cumfreq'], [[H.R(n), H.R(100 * n, S[j])], '占「全部」的多少，要除以 ' + N[0] + '。', 'relfreq']] }), { N: N[0], S: S, j: j });
      } },
      { k: 'wShirt', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var N = H.pick(r, [40, 60, 80, 120]), a = 5 * H.ri(r, 4, 7), b = 5 * H.ri(r, 12, 17), n = N * (b - a) / 100, q = function (x) { return N + '×' + x + '÷100'; };
        return H.Q('合唱團 ' + N + ' 人訂團服。未滿 155 公分的穿 S 號，155 公分以上、未滿 165 公分的穿 M 號，165 公分以上的穿 L 號。身高未滿 155 公分的占 ' + a + '%，未滿 165 公分的占 ' + b + '%。M 號要訂幾件？', '穿 M 號的，是未滿 165 公分的裡面扣掉未滿 155 公分的：' + b + '−' + a + '＝' + (b - a) + '%。' + N + '×' + (b - a) + '%＝<b>' + n + '</b> 件。',
          num(n, '件', [[N * b / 100, '這把穿 S 號的人也算進去了。', 'cumfreq'], [N * (100 - b) / 100, '這是 L 號的件數。', 'read'], [b - a, '這是百分之幾，還要乘總人數。', 'relfreq']]), { N: N, a: a, b: b }, { setupOpts: [q('(' + b + '−' + a + ')'), [q(b), 'cumfreq'], [q('(100−' + b + ')'), 'read']] });
      } },
      { k: 'wSleep', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var N = H.pick(r, [120, 140, 160, 180, 240]), a = 5 * H.ri(r, 5, 9), b = 5 * H.ri(r, 14, 17), o = 100 - b, n = N * (a - o) / 100; if (a - o < 10 || n !== Math.floor(n) || n === a - o) return null;
        return H.Q('學校調查同學的睡眠時間：未滿 7 小時的占 ' + a + '%，未滿 8 小時的占 ' + b + '%。未滿 7 小時的人，比 8 小時以上的人多 ' + n + ' 人。一共調查了幾人？', '8 小時以上的占 100−' + b + '＝' + o + '%。兩群人差 ' + a + '−' + o + '＝' + (a - o) + '%，剛好是 ' + n + ' 人，全部是 ' + n + '÷[[' + (a - o) + '/100]]＝<b>' + N + '</b> 人。',
          num(N, '人', [[H.R(100 * n, b - a), b + '−' + a + ' 是 7 小時以上、未滿 8 小時的，不是兩群人的差。', 'cumfreq'], [H.R(100 * n, a), n + ' 人是兩群人的差，不是未滿 7 小時的全部。', 'read']]), { a: a, b: b, n: n });
      } },
      { k: 'wRank', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var N = H.ri(r, 32, 48), T = TH[1], c = dist(r, N, 1), S = acc(c), j = H.ri(r, 2, 3), hi = N - S[j] + 1, lo = N - S[j - 1]; if (c[j] < 4) return null;
        return H.Q('運動會有 ' + N + ' 人比立定跳遠，每個人的距離都不一樣，跳最遠的是第 1 名。下表是累積次數' + NOTE + '。小安跳的距離在 ' + gu(T, j) + '這一組，他最好是第幾名？最差是第幾名？（提示：先算比這一組跳得更遠的有幾人。）', '比這一組遠的有 ' + N + '−' + S[j] + '＝' + (N - S[j]) + ' 人，所以最好是第 <b>' + hi + '</b> 名。這一組有 ' + S[j] + '−' + S[j - 1] + '＝' + c[j] + ' 人，他排在這一組最後面時，是第 ' + (N - S[j]) + '＋' + c[j] + '＝<b>' + lo + '</b> 名。',
          H.nums([hi, lo], ['名', '名'], { err: [[H.tup(S[j - 1] + 1, S[j]), '這是從最近的排過來，第 1 名是跳最遠的。', 'read'], [H.tup(hi - 1, lo), '前面有 ' + (hi - 1) + ' 人，他最好是下一名。', 'cumfreq']] }), { T: T.slice(2), c: c, j: j }, { svg: gt(T, [['累積次數', S]]) });
      } }
    ],
    lit: [{ id: 'g8a12-L1',
      ctx: { cap: '兩個班的跳繩', text: '甲班 25 人、乙班 30 人測一分鐘跳繩，下表是每一組的人數（每組含左端，不含右端）。跳 120 下以上可以拿到獎章。', table: [['跳幾下', '甲班', '乙班'], ['60～80', '3', '3'], ['80～100', '6', '9'], ['100～120', '8', '9'], ['120～140', '5', '6'], ['140～160', '3', '3']], src: '數字是假設的' },
      qs: [
        { q: '甲班跳未滿 120 下的，累積有幾人？', d: 1, t: 'num', a: H.R(17), suf: '人', err: [[8, '這只是 100～120 這一組，前面兩組也要加。', 'cumfreq'], [9, '100～120 這一組也未滿 120 下。', 'cumfreq'], [21, '這是乙班的人數。', 'read']], why: '從第一組加到 100～120 這一組：3＋6＋8＝<b>17</b> 人。', v: { c: [3, 6, 8, 5, 3] } },
        { q: '哪一班拿到獎章的比例比較高？', d: 2, t: 'mc', opts: ['甲班，占全班的比較多', '乙班，有 9 人，比較多人', '一樣高，都是最後兩組', '不能比，兩班的人數不同'], ov: ['甲', '乙', '一樣', '不能比'], a: 0, oe: [null, 'relfreq', 'read', 'relfreq'], why: '甲班有 5＋3＝8 人，8÷25＝32%；乙班有 6＋3＝9 人，9÷30＝30%。乙班人數多 1 人，可是比例是 <b>甲班</b> 比較高。', v: { c: [[3, 6, 8, 5, 3], [3, 9, 9, 6, 3]] } },
        { q: '老師希望兩班合起來，有 40% 的人拿到獎章。跳未滿 120 下的人裡面，至少還要幾個人進步到 120 下以上？', d: 3, t: 'num', a: H.R(5), suf: '人', err: [[22, '這是目標的人數，已經拿到的要扣掉。', 'read'], [2, '這只算了甲班，題目是兩班合起來。', 'read'], [13, '甲班已經拿到的人也要扣掉。', 'read']], why: '兩班一共 25＋30＝55 人，40% 是 55×40%＝22 人。現在有 8＋9＝17 人拿到，還差 22−17＝<b>5</b> 人。', v: { c: [[3, 6, 8, 5, 3], [3, 9, 9, 6, 3]], p: 40 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
