/* 國一 七下 應用題作者 A4（G7_MATH_SPEC §9）：g7b6～g7b11 模板應用題 50 個（70 題）＋ g7b6～g7b14 素養題組 10 組（30 小題）。
   故事人寫、數字程式給（先選答案再倒推）；人名店名全部虛構、題組數字虛構。驗算在 test/mg-verify/g7w-b2.js（另一種算法）。
   格式：math/grade/G7_FORMAT.md §2。上線後 k 不改名、n 只能往後加、順序不動。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return F(x, 'dec'); };
  var NAMES = ['小宇', '小晴', '阿哲', '小安', '怡君', '家豪', '雅婷', '冠廷'];
  var noEq = function (ans) { return function (e) { return !H.eq(e[0], ans); }; };   // err 不能剛好等於正解
  var fl = function (a, b) { return Math.floor(a / b); }, ce = function (a, b) { return Math.ceil(a / b); };
  var PB = ['成正比', '成反比', '都不是', '既成正比也成反比'];
  // 正比反比判斷選擇題：ans 是 PB 裡的一個
  var pbMc = function (ans) { return H.mce(ans, PB.filter(function (s) { return s !== ans; }).map(function (s) { return [s, s === '都不是' ? 'read' : 'propd']; })); };
  var tbl = function (xs, ys, xl, yl) { return xl + '：' + xs.join('、') + '；對應的' + yl + '：' + ys.join('、'); };

  /* ====================== g7b6 3-1 比例式（8 模板／12 題）====================== */
  MG.more('g7b6', {
    gens: [
      // 食譜放大：a:b＝A:x
      { k: 'wRecipe', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var C = H.pick(r, [['鬆餅', '鬆餅粉', '公克', '鮮奶', '毫升'], ['蔥油餅', '麵粉', '公克', '水', '毫升'], ['水果茶', '紅茶', '毫升', '果汁', '毫升'], ['綠豆湯', '綠豆', '公克', '水', '毫升']]);
        var pq = H.pick(r, [[2, 3], [3, 4], [4, 5], [3, 2], [5, 4], [5, 3], [2, 5]]), m1 = H.pick(r, [20, 25, 30, 40, 50]), m2 = H.pick(r, [30, 40, 60, 70, 80, 90, 100, 120]);
        if (m1 === m2) return null;
        var a = pq[0] * m1, b = pq[1] * m1, A = pq[0] * m2, x = pq[1] * m2, who = H.pick(r, NAMES);
        return H.Q(who + '照食譜做' + C[0] + '：每用 ' + a + ' ' + C[2] + C[1] + '，要配 ' + b + ' ' + C[4] + C[3] + '。這次用了 ' + A + ' ' + C[2] + C[1] + '，照同樣的比例，' + C[3] + '要用多少' + C[4] + '？',
          C[1] + '：' + C[3] + '＝' + a + '：' + b + '＝' + A + '：x。外項相乘＝內項相乘：' + a + '×x＝' + b + '×' + A + '，x＝<b>' + x + '</b> ' + C[4] + '。',
          H.num(x, { suf: C[4], err: [[b + A - a, C[1] + '多用的量不能直接加到' + C[3] + '上，要照比例放大。', 'setup'], [H.R(a * A, b), '比的前後項對調了：' + C[1] + '對' + C[1] + '、' + C[3] + '對' + C[3] + '。', 'ratio']].filter(noEq(x)) }),
          { a: a, b: b, A: A }, { setupOpts: [a + '：' + b + '＝' + A + '：x', [a + '：' + b + '＝x：' + A, 'ratio'], ['x＝' + b + '＋(' + A + '−' + a + ')', 'setup']] });
      } },
      // 比例尺地圖：偶數題圖上 → 實際，奇數題實際 → 圖上
      { k: 'wMap', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var S = H.pick(r, [25000, 50000, 100000, 200000]), c = H.ri(r, 2, 12), km = H.R(c * S, 100000), sc = '1：' + H.comma(S);
        if (i % 2 === 0) return H.Q('一張地圖的比例尺是 ' + sc + '，地圖上兩個車站相距 ' + c + ' 公分，實際距離是幾公里？',
          '實際距離＝' + c + '×' + H.comma(S) + '＝' + H.comma(c * S) + ' 公分＝<b>' + D(km) + '</b> 公里（1 公里＝100,000 公分）。',
          H.num(km, { suf: '公里', err: [[c * S / 100, '這是公尺，題目問公里。', 'unit'], [c * S, '這是公分，要換成公里。', 'unit']] }), { S: S, c: c, i: 0 });
        return H.Q('一張地圖的比例尺是 ' + sc + '，實際相距 ' + D(km) + ' 公里的兩個車站，在地圖上相距幾公分？',
          D(km) + ' 公里＝' + H.comma(c * S) + ' 公分，圖上距離＝' + H.comma(c * S) + '÷' + H.comma(S) + '＝<b>' + c + '</b> 公分。',
          H.num(c, { suf: '公分', err: [[H.R(c, 100), '公里要換成公分（×100,000），不是公尺。', 'unit'], [c * 100000, '比例尺是「圖上 1 份代表實際 ' + H.comma(S) + ' 份」，要除以 ' + H.comma(S) + '。', 'ratio']] }), { S: S, km: km, i: 1 });
      } },
      // 調飲料：按比例分配
      { k: 'wDrink', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var pq = H.pick(r, [[1, 2], [2, 3], [3, 5], [1, 3], [3, 4], [2, 5]]), p = pq[0], q = pq[1], u = H.pick(r, [20, 30, 40, 50, 60, 80, 100]), T = (p + q) * u, x = q * u, who = H.pick(r, NAMES);
        return H.Q('奶茶的配方是紅茶：鮮奶＝' + p + '：' + q + '。' + who + '要調 ' + T + ' 毫升奶茶，需要鮮奶幾毫升？',
          '紅茶 ' + p + ' 份、鮮奶 ' + q + ' 份，共 ' + (p + q) + ' 份；一份＝' + T + '÷' + (p + q) + '＝' + u + ' 毫升，鮮奶＝' + u + '×' + q + '＝<b>' + x + '</b> 毫升。',
          H.num(x, { suf: '毫升', err: [[p * u, '這是紅茶的量：比的前後項對調了。', 'ratio'], [u, '這是一份的量，鮮奶有 ' + q + ' 份。', 'calc']].filter(noEq(x)) }), { p: p, q: q, T: T },
          { setupOpts: ['鮮奶＝' + T + '×[[' + q + '/' + (p + q) + ']]', ['鮮奶＝' + T + '×[[' + p + '/' + (p + q) + ']]', 'ratio'], ['鮮奶＝' + T + '×[[' + q + '/' + p + ']]', 'ratio']] });
      } },
      // 分獎金：兩個比化成連比
      { k: 'wPrize', d: 3, n: 2, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 1, 5), b = H.ri(r, 2, 5), c = H.ri(r, 2, 5), d = H.ri(r, 1, 5);
        if (a === b || c === d || b === c || H.gcd(a, b) > 1 || H.gcd(c, d) > 1) return null;
        var y = H.lcm(b, c), x = a * y / b, z = d * y / c, s = x + y + z;
        if (y > 20) return null;
        var u = H.pick(r, [20, 30, 40, 50, 60, 80, 100, 120, 150, 200]), T = s * u, ans = z * u;
        if (T < 600 || T > 6000) return null;
        var so = ['甲：乙：丙＝' + x + '：' + y + '：' + z, ['甲：乙：丙＝' + a + '：' + b + '：' + d, 'setup'], ['甲：乙：丙＝' + a + '：' + c + '：' + d, 'setup']];
        if (new Set(so.map(function (o) { return Array.isArray(o) ? o[0] : o; })).size < 3) return null;
        return H.Q('甲、乙、丙三人合作參加科展，得到獎金 ' + T + ' 元，約定照貢獻分配：甲：乙＝' + a + '：' + b + '，乙：丙＝' + c + '：' + d + '。丙可以分到幾元？',
          '乙要先化成一樣：乙取 ' + b + ' 和 ' + c + ' 的最小公倍數 ' + y + '，甲：乙：丙＝' + x + '：' + y + '：' + z + '，共 ' + s + ' 份。丙＝' + T + '×[[' + z + '/' + s + ']]＝<b>' + ans + '</b> 元。',
          H.num(ans, { suf: '元', err: [[H.R(T * d, a + b + d), '乙的數字不一樣（' + b + ' 和 ' + c + '），要先化成相同才能合成連比。', 'setup'], [u, '這是一份的錢，丙有 ' + z + ' 份。', 'calc']].filter(noEq(ans)) }),
          { a: a, b: b, c: c, d: d, T: T }, { setupOpts: so });
      } },
      // 身高與影長
      { k: 'wShadow', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var pq = H.pick(r, [[3, 2], [4, 3], [5, 4], [2, 1], [5, 3], [6, 5], [3, 4], [4, 5]]), p = pq[0], q = pq[1];
        var ks = []; for (var k = 1; k <= 90; k++) if (p * k >= 140 && p * k <= 175) ks.push(k);
        var kk = H.pick(r, ks), h = p * kk, s = q * kk, m = H.ri(r, 2, 6), S = q * m, ans = p * m, who = H.pick(r, NAMES);
        if (S > 20) return null;
        return H.Q('同一個時間，身高 ' + h + ' 公分的' + who + '影子長 ' + s + ' 公分；旁邊旗桿的影子長 ' + S + ' 公尺。旗桿高幾公尺？',
          '同一時間，身高：影長都一樣：' + h + '：' + s + '＝x：' + S + '，' + s + '×x＝' + h + '×' + S + '，x＝<b>' + ans + '</b> 公尺。',
          H.num(ans, { suf: '公尺', err: [[H.R(S * s, h), '比的前後項對調了：身高對身高、影長對影長。', 'ratio'], [H.R(S * 100 + h - s, 100), '不是「多幾公分」，要照比例算。', 'setup']].filter(noEq(ans)) }), { h: h, s: s, S: S },
          { setupOpts: [h + '：' + s + '＝x：' + S, [h + '：' + s + '＝' + S + '：x', 'ratio'], ['x＝' + S + '＋(' + h + '−' + s + ')÷100', 'setup']] });
      } },
      // 兩班人數：比＋差
      { k: 'wClass', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var ab = H.pick(r, [[5, 4], [6, 5], [7, 6], [8, 7], [4, 3], [7, 5], [5, 3], [9, 7]]), a = ab[0], b = ab[1], u = H.ri(r, 2, 10), x = b * u, dd = (a - b) * u;
        if (x < 20 || a * u > 35) return null;
        return H.Q('七年甲班和乙班人數的比是 ' + a + '：' + b + '，甲班比乙班多 ' + dd + ' 人。乙班有幾人？',
          '設乙班 x 人，甲班 x＋' + dd + ' 人：(x＋' + dd + ')：x＝' + a + '：' + b + '，' + b + '(x＋' + dd + ')＝' + a + 'x，x＝<b>' + x + '</b> 人。（也可以想成：' + a + '−' + b + '＝' + (a - b) + ' 份＝' + dd + ' 人' + (a - b > 1 ? '，一份 ' + u + ' 人' : '') + '，乙班 ' + b + ' 份＝' + x + ' 人。）',
          H.num(x, { suf: '人', err: [[a * u, '這是甲班的人數，題目問乙班。', 'setx'], [dd * b, '差 ' + (a - b) + ' 份才是 ' + dd + ' 人，要先算一份是幾人。', 'setup']].filter(noEq(x)) }), { a: a, b: b, d: dd },
          { setupOpts: ['(x＋' + dd + ')：x＝' + a + '：' + b, ['x：(x＋' + dd + ')＝' + a + '：' + b, 'ratio'], ['(x−' + dd + ')：x＝' + a + '：' + b, 'setup']] });
      } },
      // 零件配對：一組的零件個數 → 連比分配
      { k: 'wGear', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var S = H.pick(r, [6, 8, 10, 12]), n = H.ri(r, 5, 30), T = (6 + S) * n, ans = S * n;
        return H.Q('組一台模型車要用輪子 4 個、車軸 2 根、螺絲 ' + S + ' 顆。倉庫裡這三種零件剛好可以組成好幾台車、沒有剩下，三種零件合起來共 ' + T + ' 個。螺絲有幾顆？',
          '輪子：車軸：螺絲＝4：2：' + S + '，一台車用 ' + (6 + S) + ' 個零件，共 ' + T + '÷' + (6 + S) + '＝' + n + ' 台；螺絲＝' + S + '×' + n + '＝<b>' + ans + '</b> 顆。',
          H.num(ans, { suf: '顆', err: [[n, '這是可以組幾台車，題目問螺絲幾顆。', 'setx'], [4 * n, '這是輪子的個數。', 'read']].filter(noEq(ans)) }), { S: S, T: T });
      } },
      // 相片放大
      { k: 'wPhoto', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var lw = H.pick(r, [[15, 10], [12, 9], [10, 8], [20, 15], [18, 12], [16, 12]]), l = lw[0], w = lw[1], g = H.gcd(l, w), p = l / g, q = w / g, t = H.ri(r, 1, 30), L = p * t, ans = q * t;
        if (L < l * 1.5 || L > 90) return null;
        return H.Q('一張長 ' + l + ' 公分、寬 ' + w + ' 公分的相片，要等比例放大成長 ' + L + ' 公分的海報。海報的寬是幾公分？',
          '長：寬不變：' + l + '：' + w + '＝' + L + '：x，' + l + '×x＝' + w + '×' + L + '，x＝<b>' + ans + '</b> 公分。',
          H.num(ans, { suf: '公分', err: [[L - (l - w), '放大不是長、寬都加一樣多，要照比例。', 'setup'], [H.R(L * l, w), '比的前後項對調了。', 'ratio']].filter(noEq(ans)) }), { l: l, w: w, L: L },
          { setupOpts: [l + '：' + w + '＝' + L + '：x', [l + '：' + w + '＝x：' + L, 'ratio'], ['x＝' + L + '−(' + l + '−' + w + ')', 'setup']] });
      } }
    ],
    lit: [{
      id: 'g7b6-L1',
      ctx: { cap: '班級烤餅乾', text: '家政課要烤奶油餅乾，食譜寫的是「一份」的材料：', table: [['材料', '奶油', '糖', '麵粉'], ['一份（可以做 12 片）', '60 公克', '40 公克', '150 公克']], src: '食譜數字是虛構的。' },
      qs: [
        { q: '要做 36 片餅乾，麵粉要幾公克？', t: 'num', d: 1, a: H.R(450), suf: '公克', v: { f: 150, n: 36 },
          err: [[174, '片數多了 24 片，不是麵粉多 24 公克：36 片是 3 份。', 'setup'], [50, '36÷12＝3 份，要乘 3，不是除以 3。', 'calc']],
          why: '36÷12＝3 份，麵粉＝150×3＝450 公克。' },
        { q: '奶油：糖：麵粉的最簡整數比是哪一個？', t: 'mc', d: 2, opts: ['6：4：15', '15：4：6', '12：8：30', '3：2：15'], ov: ['6:4:15', '15:4:6', '12:8:30', '3:2:15'], a: 0, oe: [null, 'ratio', 'calc', 'calc'], v: { m: [60, 40, 150] },
          why: '60：40：150 三個數同除以最大公因數 10，得 6：4：15（6、4、15 沒有共同的質因數了）。' },
        { q: '家裡只剩 150 公克奶油（糖和麵粉都很多），照食譜的比例，最多可以做幾片餅乾？', t: 'num', d: 3, a: H.R(30), suf: '片', v: { b: 150, per: 60, n: 12 },
          err: [[H.R(5, 2), '150÷60＝2.5 是「份數」，一份 12 片，還要換成片數。', 'setx'], [24, '2.5 份不用捨去成 2 份：半份也做得出來。', 'calc']],
          why: '150÷60＝2.5 份，可以做 12×2.5＝30 片。' }
      ]
    }]
  });

  /* ====================== g7b7 3-2 正比與反比（12 模板／20 題）====================== */
  MG.more('g7b7', {
    gens: [
      // 油錢與公升（正比）
      { k: 'wFuel', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var p = H.ri(r, 26, 33), a = H.ri(r, 10, 40), c = H.ri(r, 5, 50), b = p * a, ans = p * c;
        if (a === c) return null;
        return H.Q('加油站的油價固定，媽媽加了 ' + a + ' 公升汽油付了 ' + b + ' 元。如果加 ' + c + ' 公升，要付幾元？',
          '油錢和公升數成正比：每公升 ' + b + '÷' + a + '＝' + p + ' 元，' + c + ' 公升要 ' + p + '×' + c + '＝<b>' + ans + '</b> 元。',
          H.num(ans, { suf: '元', err: [[b + c - a, '多（少）幾公升，不是多（少）幾元：要先算每公升幾元。', 'setup'], [H.R(b * a, c), '公升越多錢越多，是正比，不是反比。', 'propd']].filter(noEq(ans)) }), { a: a, b: b, c: c });
      } },
      // 工作人數與天數（反比）
      { k: 'wWork', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var job = H.pick(r, ['粉刷社區的圍牆', '整理圖書室的書', '把校園的落葉掃乾淨', '布置園遊會的會場']), a = H.ri(r, 3, 12), b = H.ri(r, 2, 15), T = a * b;
        var cs = []; for (var c0 = 2; c0 <= 20; c0++) if (T % c0 === 0 && c0 !== a) cs.push(c0);
        if (!cs.length) return null;
        var c = H.pick(r, cs), ans = T / c;
        if (ans < 2 || a + b === c + ans) return null;
        return H.Q(job + '，' + a + ' 個人一起做要 ' + b + ' 天。如果改成 ' + c + ' 個人做（每個人做得一樣快），要幾天？',
          '人數和天數成反比，人數×天數＝全部的工作量：' + a + '×' + b + '＝' + T + '，' + T + '÷' + c + '＝<b>' + ans + '</b> 天。',
          H.num(ans, { suf: '天', err: [[H.R(b * c, a), '人越多做越快，天數會變少：是反比，不是正比。', 'propd']] }), { a: a, b: b, c: c },
          { setupOpts: [a + '×' + b + '＝' + c + '×x', [a + '：' + b + '＝' + c + '：x', 'propd'], [a + '＋' + b + '＝' + c + '＋x', 'setup']] });
      } },
      // 速率與時間（反比）
      { k: 'wSpeed', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var v1 = H.pick(r, [12, 15, 18, 20, 24]), t1 = H.pick(r, [20, 30, 40, 45, 60]), v2 = H.pick(r, [10, 12, 15, 18, 20, 24, 30]), who = H.pick(r, NAMES);
        if (v1 === v2 || (v1 * t1) % v2) return null;
        var ans = v1 * t1 / v2;
        return H.Q(who + '騎腳踏車去外婆家，每小時騎 ' + v1 + ' 公里要 ' + t1 + ' 分鐘。走同一條路，如果每小時騎 ' + v2 + ' 公里，要幾分鐘？',
          '路程固定時，速率和時間成反比：' + v1 + '×' + t1 + '＝' + v2 + '×x，x＝<b>' + ans + '</b> 分鐘。',
          H.num(ans, { suf: '分鐘', err: [[H.R(v2 * t1, v1), '騎得越快，時間越短：是反比。', 'propd']] }), { v1: v1, t1: t1, v2: v2 });
      } },
      // 每人分得（反比）
      { k: 'wShare', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var n = H.ri(r, 4, 12), a = H.ri(r, 3, 10), T = n * a, ms = [];
        for (var m = 2; m <= 30; m++) if (T % m === 0 && m !== n) ms.push(m);
        var m2 = H.pick(r, ms), ans = T / m2;
        return H.Q('一箱橘子平分給 ' + n + ' 位同學，每人 ' + a + ' 顆剛好分完。如果改成平分給 ' + m2 + ' 位同學，每人幾顆？',
          '總數不變，人數和每人顆數成反比：一箱 ' + n + '×' + a + '＝' + T + ' 顆，' + T + '÷' + m2 + '＝<b>' + ans + '</b> 顆。',
          H.num(ans, { suf: '顆', err: [[H.R(a * m2, n), '人變多，每人分到的會變少：是反比。', 'propd']].filter(noEq(ans)) }), { n: n, a: a, m: m2 });
      } },
      // 印刷張數：有製版費就不是正比（i 偶數有製版費）
      { k: 'wPrint', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var c = H.pick(r, [1, 2, 3]), f = i % 2 === 0 ? H.pick(r, [50, 80, 100, 150]) : 0, xs = [100, 200, 300], ys = xs.map(function (x) { return c * x + f; });
        return H.Q('影印店印社團傳單，收費如下（x＝張數，y＝總價，單位：元）。' + tbl(xs, ys, 'x', ' y') + '。y 和 x 是什麼關係？',
          f ? '每多印 100 張多 ' + (100 * c) + ' 元，但 y÷x 不固定（' + ys[0] + '÷100 和 ' + ys[1] + '÷200 不一樣），因為另外收了 ' + f + ' 元製版費：不是正比，也不是反比。'
            : 'y÷x 都是 ' + c + '（每張 ' + c + ' 元），比值固定，所以 y 和 x 成正比。',
          pbMc(f ? '都不是' : '成正比'), { xs: xs, ys: ys });
      } },
      // 水龍頭個數與時間（反比）
      { k: 'wTap', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 2, 6), t = H.pick(r, [12, 18, 20, 24, 30, 36, 40, 45, 60]), T = a * t, bs = [];
        for (var b0 = 2; b0 <= 12; b0++) if (T % b0 === 0 && b0 !== a) bs.push(b0);
        if (!bs.length) return null;
        var b = H.pick(r, bs), ans = T / b;
        return H.Q('學校游泳池旁的蓄水池，打開 ' + a + ' 個相同的水龍頭，' + t + ' 分鐘可以注滿。如果打開 ' + b + ' 個，要幾分鐘注滿？',
          '水量固定，水龍頭個數和時間成反比：' + a + '×' + t + '＝' + b + '×x，x＝<b>' + ans + '</b> 分鐘。',
          H.num(ans, { suf: '分鐘', err: [[H.R(t * b, a), '水龍頭越多，注得越快：是反比。', 'propd']] }), { a: a, t: t, b: b });
      } },
      // 擺攤收入：目標金額固定，單價與杯數成反比
      { k: 'wStall', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var R0 = H.pick(r, [1200, 1500, 1800, 2400]), xs = [20, 30, 40, 60].filter(function (x) { return R0 % x === 0; }).slice(0, 3), ys = xs.map(function (x) { return R0 / x; });
        if (xs.length < 3) return null;
        return H.Q('園遊會想靠賣飲料收入 ' + R0 + ' 元，每杯賣價 x 元和要賣的杯數 y 杯如下：' + tbl(xs, ys, 'x', ' y') + '。y 和 x 是什麼關係？',
          'x×y 都是 ' + R0 + '（乘積固定），所以 y 和 x 成反比：賣得越貴，要賣的杯數越少。',
          pbMc('成反比'), { xs: xs, ys: ys });
      } },
      // 地圖距離（正比）：偶數題求比例常數，奇數題求未知
      { k: 'wMapDist', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var k = H.pick(r, [H.R(1, 2), H.R(2), H.R(3), H.R(5), H.R(3, 2), H.R(5, 2)]), a = H.ri(r, 2, 10), b = H.mul(k, a), c = H.ri(r, 3, 16);
        if (H.R(b)[1] !== 1 || a === c) return null;
        var lead = '某張地圖上，實際距離 y 公里和圖上距離 x 公分成正比。圖上 ' + a + ' 公分代表實際 ' + D(b) + ' 公里，';
        if (i % 2 === 0) return H.Q(lead + '比例常數（y÷x）是多少？', 'y÷x＝' + D(b) + '÷' + a + '＝<b>' + D(k) + '</b>（圖上 1 公分代表 ' + D(k) + ' 公里）。',
          H.num(k, { err: [[H.R(a, H.R(b)[0]), '比例常數是 y÷x，不是 x÷y。', 'propk']].filter(noEq(k)) }), { a: a, b: b, i: 0 });
        var ans = H.mul(k, c);
        return H.Q(lead + '圖上 ' + c + ' 公分代表實際幾公里？', '比例常數 ' + D(b) + '÷' + a + '＝' + D(k) + '，y＝' + D(k) + '×' + c + '＝<b>' + D(ans) + '</b> 公里。',
          H.num(ans, { suf: '公里', err: [[H.R(H.R(b)[0] * a, c), '圖上越長代表越遠，是正比，不是反比。', 'propd']].filter(noEq(ans)) }), { a: a, b: b, c: c, i: 1 });
      } },
      // 步伐（正比）
      { k: 'wStep', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var s = H.pick(r, [50, 60, 75]), as = [], Ns = [], z;
        for (z = 20; z <= 60; z++) if ((s * z) % 100 === 0) as.push(z);
        for (z = 100; z <= 600; z += 10) if ((s * z) % 100 === 0) Ns.push(z);
        var a = H.pick(r, as), N = H.pick(r, Ns), b = s * a / 100, c = s * N / 100, who = H.pick(r, NAMES);
        return H.Q(who + '走路每一步的長度都一樣，走 ' + a + ' 步是 ' + b + ' 公尺。從校門走到教室共 ' + c + ' 公尺，要走幾步？',
          '步數和距離成正比：' + a + '：' + b + '＝x：' + c + '，' + b + '×x＝' + a + '×' + c + '，x＝<b>' + N + '</b> 步。',
          H.num(N, { suf: '步', err: [[H.R(b * c, a), '把「每步幾公尺」和「每公尺幾步」弄反了。', 'propk']].filter(noEq(N)) }), { a: a, b: b, c: c });
      } },
      // 彈簧伸長（正比）：偶數題求伸長，奇數題求重量
      { k: 'wSpring', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [20, 25, 40, 50, 100]), b = H.ri(r, 1, 4), t = H.pick(r, a % 2 ? [2, 3, 4] : [2, 3, 4, H.R(3, 2), H.R(5, 2)]), c = H.mul(a, t), e = H.mul(b, t);
        var lead = '在彈性限度內，彈簧伸長的長度和掛的重量成正比。掛 ' + a + ' 公克的砝碼時伸長 ' + b + ' 公分，';
        if (i % 2 === 0) return H.Q(lead + '掛 ' + D(c) + ' 公克時伸長幾公分？', '每公克伸長 ' + b + '÷' + a + ' 公分，' + D(c) + ' 公克伸長 ' + b + '×' + D(c) + '÷' + a + '＝<b>' + D(e) + '</b> 公分。',
          H.num(e, { suf: '公分', err: [[H.div(a * b, c), '掛越重伸得越長，是正比，不是反比。', 'propd']].filter(noEq(e)) }), { a: a, b: b, c: c, i: 0 });
        return H.Q(lead + '要伸長 ' + D(e) + ' 公分，要掛幾公克？', '伸長 ' + D(e) + ' 公分是 ' + b + ' 公分的 ' + D(t) + ' 倍，重量也是 ' + D(t) + ' 倍：' + a + '×' + D(t) + '＝<b>' + D(c) + '</b> 公克。',
          H.num(c, { suf: '公克', err: [[H.div(a * b, e), '伸得越長要掛越重，是正比，不是反比。', 'propd']].filter(noEq(c)) }), { a: a, b: b, e: e, i: 1 });
      } },
      // 平分披薩（反比）
      { k: 'wPizza', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var T = H.pick(r, [12, 16, 18, 24]), ds = [2, 3, 4, 6, 8, 12].filter(function (x) { return T % x === 0 && x < T; }), a = H.pick(r, ds), c = H.pick(r, ds);
        if (a === c) return null;
        var ans = T / c;
        return H.Q('一盒披薩切成大小一樣的若干片，平分給 x 個人，每人分到 y 片。x＝' + a + ' 時 y＝' + (T / a) + '。x＝' + c + ' 時，y 是多少？',
          '片數固定，x 和 y 成反比：x×y＝' + a + '×' + (T / a) + '＝' + T + '，y＝' + T + '÷' + c + '＝<b>' + ans + '</b>。',
          H.num(ans, { suf: '片', err: [[H.R(T * c, a * a), '人越多每人分得越少：是反比。', 'propd']].filter(noEq(ans)) }), { a: a, ya: T / a, c: c });
      } },
      // 等速度行走：先算速率再算剩下的時間
      { k: 'wWalk', d: 3, n: 2, src: 'tpl', f: function (r, H) {
        var k = H.pick(r, [60, 65, 70, 75, 80]), x1 = H.ri(r, 2, 6), m = H.ri(r, 3, 10), ans = H.ri(r, 3, 12), D0 = k * (m + ans), who = H.pick(r, NAMES);
        return H.Q(who + '每天用一樣的速度走路上學，走的距離和時間成正比：走 ' + x1 + ' 分鐘可以走 ' + (k * x1) + ' 公尺。家到學校 ' + D0 + ' 公尺，' + who + '已經走了 ' + m + ' 分鐘，還要再走幾分鐘才會到？',
          '每分鐘走 ' + (k * x1) + '÷' + x1 + '＝' + k + ' 公尺；全程 ' + D0 + '÷' + k + '＝' + (m + ans) + ' 分鐘，還要 ' + (m + ans) + '−' + m + '＝<b>' + ans + '</b> 分鐘。',
          H.num(ans, { suf: '分鐘', err: [[m + ans, '這是全程的時間，題目問「還要」幾分鐘。', 'setx']] }), { k: k * x1, x1: x1, D: D0, m: m });
      } }
    ],
    lit: [{
      id: 'g7b7-L1',
      ctx: { cap: '社區菜園澆水', text: '社區菜園用一樣的水管澆水（每條水管每分鐘出水量相同）。表一是同時打開的水管條數和澆完整片菜園要的時間；表二是「一條水管」澆水的時間和用水量：',
        table: [['表一：水管條數', '1', '2', '3', '4'], ['澆完要幾分鐘', '60', '30', '20', '15'], ['表二：澆水分鐘數', '5', '10', '15', '20'], ['用水量（公升）', '40', '80', '120', '160']], src: '數字是虛構的情境。' },
      qs: [
        { q: '表一裡，「澆完要幾分鐘」和「水管條數」是什麼關係？', t: 'mc', d: 1, opts: PB.slice(), ov: PB.slice(), a: 1, oe: ['propd', null, 'read', 'propd'], v: { x: [1, 2, 3, 4], y: [60, 30, 20, 15] },
          why: '條數×分鐘數都是 60（1×60＝2×30＝3×20＝4×15），乘積固定，所以成反比。' },
        { q: '表二裡，用水量 y 和澆水分鐘數 x 成正比，比例常數（y÷x）是多少？', t: 'num', d: 2, a: H.R(8), v: { x: [5, 10, 15, 20], y: [40, 80, 120, 160] },
          err: [[H.R(1, 8), '比例常數是 y÷x，不是 x÷y。', 'propk']],
          why: 'y÷x＝40÷5＝80÷10＝8，比例常數是 8（一條水管每分鐘出水 8 公升）。' },
        { q: '同時打開 3 條水管把菜園澆完，總共用了幾公升的水？', t: 'num', d: 3, a: H.R(480), suf: '公升', v: { n: 3, per: 8, T: 60 },
          err: [[160, '這只算了一條水管：3 條同時開，每條都在出水。', 'read'], [1440, '3 條水管只要 20 分鐘，不是 60 分鐘。', 'propd']],
          why: '3 條要 20 分鐘，每條每分鐘 8 公升：3×20×8＝480 公升。（換個想法：不管開幾條，澆完同一片菜園的水量都一樣，1 條開 60 分鐘也是 60×8＝480。）' }
      ]
    }]
  });

  /* ====================== g7b8 4-1 一元一次不等式與解的圖示（6 模板／8 題）====================== */
  var SY = ['≥', '＞', '≤', '＜'];
  var syMc = function (ans, v) { return H.mce(ans, SY.filter(function (s) { return s !== ans; }).map(function (s) { return [s, 'ineqword']; }), function (s) { return 'x ' + s + ' ' + v; }); };
  // 數線選項：值 'rf'＝往右實心、'ro'、'lf'、'lo'
  var lineOpt = function (s) { return function (k) { return H.nline({ min: s - 5, max: s + 5, step: 1, lab: 5, ray: [s, k[0], k[1]], label: '數線：' + (k[1] === 'f' ? '實心' : '空心') + '點 ' + s + '，往' + (k[0] === 'r' ? '右' : '左') }); }; };
  var lineMc = function (ans, s) { return H.mce(ans, ['rf', 'ro', 'lf', 'lo'].filter(function (k) { return k !== ans; }).map(function (k) { return [k, k[0] === ans[0] ? 'ineqe' : 'ineqd']; }), lineOpt(s)); };
  MG.more('g7b8', {
    gens: [
      // 身高限制 → 不等式
      { k: 'wHeight', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var h = H.pick(r, [100, 110, 120, 130, 140]), K = [['身高 ' + h + ' 公分以上（含 ' + h + ' 公分）才能搭乘', '可以搭乘', '≥'], ['身高未滿 ' + h + ' 公分不能搭乘', '可以搭乘', '≥'], ['身高超過 ' + h + ' 公分不能進入兒童遊戲區', '可以進入兒童遊戲區', '≤'], ['身高未滿 ' + h + ' 公分可以免費入場', '可以免費入場', '＜'], ['身高超過 ' + h + ' 公分要買全票', '要買全票', '＞']], ki = H.ri(r, 0, 4), k = K[ki];
        return H.Q('遊樂園規定：「' + k[0] + '」。設身高是 x 公分，' + k[1] + '的人，x 要滿足哪一個不等式？',
          { '≥': k[1] + '的人身高是 ' + h + ' 公分以上，包含 ' + h + '：x ≥ ' + h + '。', '≤': '不超過 ' + h + ' 公分才能進入，包含 ' + h + '：x ≤ ' + h + '。', '＜': '未滿 ' + h + '＝比 ' + h + ' 小、不含 ' + h + '：x ＜ ' + h + '。', '＞': '超過 ' + h + '＝比 ' + h + ' 大、不含 ' + h + '：x ＞ ' + h + '。' }[k[2]],
          syMc(k[2], h), { h: h, kind: ki });
      } },
      // 電梯載重：代入檢驗（全選）
      { k: 'wLift', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var k = H.ri(r, 8, 15), W = 60 * k + H.pick(r, [0, 30]), c = [k - 2, k - 1, k, k + 1, k + 2];
        return H.Q('電梯標示「限重 ' + W + ' 公斤」（不能超過）。假設每個人都是 60 公斤，下面哪些人數可以一起搭這台電梯？（全部選出來）',
          '設 x 人，要 60x ≤ ' + W + '。把每個人數代進去：' + c.map(function (x) { return '60×' + x + '＝' + (60 * x) + (60 * x <= W ? ' ✔' : ' ✘'); }).join('、') + '（剛好 ' + W + ' 也可以，因為是「不能超過」）。',
          H.set(c, function (x) { return 60 * x <= W; }, function (x) { return x + ' 人'; }), { W: W, cand: c }, { e0: 'ineqe' });
      } },
      // 搭車年齡票
      { k: 'wTicket', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 4, 7), b = 65, c = H.ri(r, 10, 12);   // 敬老票照台灣慣例固定 65 歲
        var K = [['未滿 ' + a + ' 歲的小朋友免費搭乘', '可以免費搭乘', '＜', a], [b + ' 歲以上（含）可以買敬老票', '可以買敬老票', '≥', b], [c + ' 歲以下（含 ' + c + ' 歲）可以買兒童票', '可以買兒童票', '≤', c], ['超過 ' + c + ' 歲不能買兒童票', '不能買兒童票', '＞', c]], ki = H.ri(r, 0, 3), k = K[ki];
        return H.Q('客運公司規定：「' + k[0] + '」。設年齡是 x 歲，' + k[1] + '的人，x 要滿足哪一個不等式？',
          '「以上、以下」包含這個數（≥、≤）；「未滿、超過」不含（＜、＞）。所以是 x ' + k[2] + ' ' + k[3] + '。',
          syMc(k[2], k[3]), { kind: ki, n: k[3] });
      } },
      // 成績門檻 → 選數線
      { k: 'wScore', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var s = H.pick(r, [50, 55, 60, 65, 70, 75, 80]), K = [['段考成績至少 ' + s + ' 分，可以參加數學營', '可以參加數學營', 'rf'], ['段考成績超過 ' + s + ' 分，可以領獎狀', '可以領獎狀', 'ro'], ['段考成績未滿 ' + s + ' 分，要參加補救教學', '要參加補救教學', 'lo'], ['段考成績不超過 ' + s + ' 分，要寫訂正本', '要寫訂正本', 'lf']], ki = H.ri(r, 0, 3), k = K[ki];
        return H.Q('學校規定：「' + k[0] + '」。設成績是 x 分，哪一條數線表示' + k[1] + '的 x？',
          '有沒有包含 ' + s + '：' + (k[2][1] === 'f' ? '有（至少／不超過），用實心點' : '沒有（超過／未滿），用空心點') + '；方向：' + (k[2][0] === 'r' ? '比 ' + s + ' 大，往右' : '比 ' + s + ' 小，往左') + '。',
          lineMc(k[2], s), { s: s, kind: ki });
      } },
      // 預算上限 → 列不等式
      { k: 'wBudget', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var M = H.ri(r, 15, 40) * 10, p = H.pick(r, [25, 30, 35, 40, 45]), q = H.pick(r, [15, 20, 25, 30]), who = H.pick(r, NAMES);
        if (M < p + q + 50) return null;
        var ok = p + 'x＋' + q + ' ≤ ' + M;
        return H.Q(who + '帶了 ' + M + ' 元去文具店，買一支 ' + q + ' 元的筆，再買每本 ' + p + ' 元的筆記本。設買 x 本筆記本，錢要夠付，下面哪一個不等式是對的？',
          '花的錢＝' + p + 'x＋' + q + '，要「不超過」帶的錢（剛好花完也可以）：' + ok + '。',
          H.mce(ok, [[p + 'x＋' + q + ' ≥ ' + M, 'ineqword'], [p + 'x＋' + q + ' ＜ ' + M, 'ineqword'], [p + '(x＋' + q + ') ≤ ' + M, 'setup']]), { M: M, p: p, q: q });
      } },
      // 速限：要先換單位再代入（全選）
      { k: 'wSpeedLim', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var v = H.pick(r, [36, 54, 72, 90]), L = v * 1000 / 3600, c = [L - 3, L - 1, L, L + 1, L + 4];
        return H.Q('某路段速限是每小時 ' + v + ' 公里（不能超過）。測速器記錄了幾輛車的速度（單位：公尺／秒），哪些車「沒有超速」？（全部選出來）',
          '每小時 ' + v + ' 公里＝每 3600 秒 ' + (v * 1000) + ' 公尺＝每秒 ' + L + ' 公尺。設速度每秒 x 公尺，沒超速是 x ≤ ' + L + '（剛好 ' + L + ' 也沒超速）。',
          H.set(c, function (x) { return x <= L; }, function (x) { return '每秒 ' + x + ' 公尺'; }), { v: v, cand: c }, { e0: 'unit' });
      } }
    ],
    lit: [{
      id: 'g7b8-L1',
      ctx: { cap: '遊樂設施的身高規定', text: '某遊樂園門口的告示牌（設身高為 x 公分）：', table: [['設施', '規定'], ['雲霄飛車', '身高 140 公分以上（含）才能搭乘'], ['旋轉木馬', '身高未滿 120 公分要有家長陪同'], ['碰碰車', '身高超過 110 公分才能自己開']], src: '告示牌內容是虛構的。' },
      qs: [
        Object.assign({ q: '「可以搭雲霄飛車」寫成不等式是哪一個？', d: 1, v: { kind: 'ge', n: 140 }, why: '「以上（含）」包含 140：x ≥ 140。' }, syMc('≥', 140)),
        Object.assign({ q: '下面四位小朋友，哪些人搭旋轉木馬要有家長陪同？（全部選出來）', d: 2, v: { lim: 120, h: [118, 120, 105, 126] }, e0: 'ineqe',
          why: '未滿 120＝x ＜ 120（不含 120）：118 和 105 要陪同；剛好 120 不用。' }, H.set([118, 120, 105, 126], function (x) { return x < 120; }, function (x) { return '身高 ' + x + ' 公分'; })),
        Object.assign({ q: '哪一條數線表示「可以自己開碰碰車」的身高 x？', d: 3, v: { n: 110, kind: 'gt' }, why: '超過 110＝x ＞ 110：不含 110 用空心點，比 110 大往右。' }, lineMc('ro', 110))
      ]
    }]
  });

  /* ====================== g7b9 4-2 解一元一次不等式與應用（12 模板／20 題，每個都有 setupOpts）====================== */
  // 「至少」取比界線大的最小整數；「最多」取比界線小的最大整數；嚴格（＞、＜）剛好等於界線不算
  var ceilErr = function (lo, bd) { return [lo, '算出來 x ≥ ' + bd + '，要取比它大的整數，不能捨去。', 'ineqw']; };
  var floorErr = function (hi, bd, why) { return [hi, '算出來 x ≤ ' + bd + '，不能進位：' + why + '。', 'ineqw']; };
  // 兩筆錯答剛好同值時合成一句（不然第二句永遠不會出現）
  var merge = function (errs) { var out = []; errs.forEach(function (e) { var o = out.filter(function (z) { return H.eq(z[0], e[0]); })[0]; if (o) o[1] += '也可能是：' + e[1]; else out.push(e.slice()); }); return out; };
  MG.more('g7b9', {
    gens: [
      { k: 'wNoLoss', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var C = H.ri(r, 16, 60) * 50, p = H.pick(r, [25, 30, 35, 40, 45, 60]);
        if (C % p === 0) return null;
        var ans = ce(C, p);
        return H.Q('手作社義賣手工皂，材料費共 ' + C + ' 元，每塊賣 ' + p + ' 元。至少要賣幾塊，收入才不會少於材料費（不虧本）？',
          '設賣 x 塊：' + p + 'x ≥ ' + C + '，x ≥ ' + F(H.R(C, p), 'mixed') + '，x 是整數，所以至少 <b>' + ans + '</b> 塊。',
          H.num(ans, { suf: '塊', err: [ceilErr(ans - 1, F(H.R(C, p), 'mixed'))] }), { C: C, p: p },
          { setupOpts: [p + 'x ≥ ' + C, [p + 'x ≤ ' + C, 'ineqword'], ['x＋' + p + ' ≥ ' + C, 'setup'], [C + 'x ≥ ' + p, 'xorder']] });
      } },
      { k: 'wMaxBuy', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var M = H.ri(r, 20, 50) * 10, q = H.pick(r, [35, 45, 55, 65, 80]), p = H.pick(r, [15, 20, 25, 30, 35]), who = H.pick(r, NAMES);
        if ((M - q) % p === 0 || M - q < 2 * p) return null;
        var ans = fl(M - q, p);
        return H.Q(who + '帶 ' + M + ' 元去書局，買了一個 ' + q + ' 元的鉛筆盒後，剩下的錢要買每本 ' + p + ' 元的筆記本。最多可以買幾本？',
          '設買 x 本：' + q + '＋' + p + 'x ≤ ' + M + '，' + p + 'x ≤ ' + (M - q) + '，x ≤ ' + F(H.R(M - q, p), 'mixed') + '，最多 <b>' + ans + '</b> 本。',
          H.num(ans, { suf: '本', err: merge([floorErr(ans + 1, F(H.R(M - q, p), 'mixed'), '多買一本錢就不夠了'), [fl(M, p), '忘了先扣掉鉛筆盒的 ' + q + ' 元。', 'read']].filter(noEq(ans))) }), { M: M, q: q, p: p },
          { setupOpts: [q + '＋' + p + 'x ≤ ' + M, [q + '＋' + p + 'x ≥ ' + M, 'ineqword'], [p + 'x ≤ ' + M, 'read'], [q + 'x＋' + p + ' ≤ ' + M, 'xorder']] });
      } },
      { k: 'wPhone', d: 3, n: 2, src: 'tpl', f: function (r, H) {
        var a = H.pick(r, [100, 150, 200]), dd = H.ri(r, 6, 30) * 10, b = a + dd, p = H.pick(r, [2, 3]), q = p - H.pick(r, [1, 2]);
        if (q < 1) return null;
        var g = p - q, ans = fl(dd, g) + 1, exact = dd % g === 0, Q1 = q === 1 ? '' : q;   // 係數 1 不寫
        return H.Q('通話方案甲：月租 ' + a + ' 元，每通話 1 分鐘 ' + p + ' 元；方案乙：月租 ' + b + ' 元，每通話 1 分鐘 ' + q + ' 元。每個月至少要通話幾分鐘（整數），選方案乙才會比方案甲便宜？',
          '設通話 x 分鐘，乙比甲便宜：' + b + '＋' + Q1 + 'x ＜ ' + a + '＋' + p + 'x，' + dd + ' ＜ ' + (g === 1 ? 'x，也就是 x ＞ ' + dd : g + 'x，x ＞ ' + F(H.R(dd, g), 'mixed')) + '。比它大的最小整數是 <b>' + ans + '</b>' + (exact ? '（剛好 ' + (dd / g) + ' 分鐘時兩案一樣貴）' : '') + '。',
          H.num(ans, { suf: '分鐘', err: [[ans - 1, exact ? '剛好 ' + (ans - 1) + ' 分鐘時兩案一樣貴，「比較便宜」還要再多 1 分鐘。' : '要取比界線大的整數，不能捨去。', 'ineqw']] }), { a: a, b: b, p: p, q: q },
          { setupOpts: [b + '＋' + Q1 + 'x ＜ ' + a + '＋' + p + 'x', [b + '＋' + Q1 + 'x ＞ ' + a + '＋' + p + 'x', 'ineqword'], [b + '＋' + p + 'x ＜ ' + a + '＋' + Q1 + 'x', 'xorder'], [b + '＋' + Q1 + 'x ≤ ' + a + '＋' + p + 'x', 'ineqword']] });
      } },
      { k: 'wBus', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var c = H.pick(r, [40, 42, 43, 45, 48]), N = H.ri(r, 150, 400), trip = H.pick(r, ['校外教學', '畢業旅行', '運動會加油']);
        if (N % c === 0) return null;
        var ans = ce(N, c);
        return H.Q('七年級 ' + N + ' 位師生要搭遊覽車去' + trip + '，每輛車最多載 ' + c + ' 人。至少要租幾輛車？',
          '設租 x 輛：' + c + 'x ≥ ' + N + '，x ≥ ' + F(H.R(N, c), 'mixed') + '，至少 <b>' + ans + '</b> 輛（少一輛就有人坐不下）。',
          H.num(ans, { suf: '輛', err: [ceilErr(ans - 1, F(H.R(N, c), 'mixed'))] }), { N: N, c: c },
          { setupOpts: [c + 'x ≥ ' + N, [c + 'x ≤ ' + N, 'ineqword'], ['x＋' + c + ' ≥ ' + N, 'setup'], [N + 'x ≥ ' + c, 'xorder']] });
      } },
      { k: 'wExam', d: 3, n: 2, src: 'tpl', f: function (r, H) {
        var T = H.pick(r, [20, 25]), a = H.pick(r, [4, 5]), b = H.pick(r, [1, 2]), S = H.ri(r, 8, 18) * 5;
        if (S >= a * T - 10) return null;
        var ans = ce(S + b * T, a + b);
        if (ans > T || ans < 5) return null;
        var errs = [[ce(S, a), '沒算到答錯、沒作答要扣分。', 'read']];
        if ((S + b * T) % (a + b)) errs.push(ceilErr(ans - 1, F(H.R(S + b * T, a + b), 'mixed')));
        errs = errs.filter(noEq(ans)); if (!errs.length) return null;
        return H.Q('數學競賽共 ' + T + ' 題，答對一題得 ' + a + ' 分，答錯或沒作答每題扣 ' + b + ' 分。小安想要至少得 ' + S + ' 分，他至少要答對幾題？',
          '設答對 x 題，答錯（含沒作答）' + T + '−x 題：' + a + 'x−' + b + '(' + T + '−x) ≥ ' + S + '，' + (a + b) + 'x ≥ ' + (S + b * T) + '，x ≥ ' + F(H.R(S + b * T, a + b), 'mixed') + '，至少 <b>' + ans + '</b> 題。',
          H.num(ans, { suf: '題', err: errs }), { T: T, a: a, b: b, S: S },
          { setupOpts: [a + 'x−' + b + '(' + T + '−x) ≥ ' + S, [a + 'x ≥ ' + S, 'read'], [a + 'x−' + b + 'x ≥ ' + S, 'setup'], [a + 'x−' + b + '(' + T + '−x) ≤ ' + S, 'ineqword']] });
      } },
      { k: 'wSave', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var A = H.ri(r, 4, 16) * 50, w = H.pick(r, [50, 80, 120, 150]), P = H.ri(r, 10, 30) * 100;
        if (P - A < 2 * w || (P - A) % w === 0) return null;
        var ans = ce(P - A, w);
        return H.Q('阿哲已經存了 ' + A + ' 元，打算每週再存 ' + w + ' 元，想買一副 ' + P + ' 元的耳機。至少要再存幾週才夠？',
          '設再存 x 週：' + A + '＋' + w + 'x ≥ ' + P + '，' + w + 'x ≥ ' + (P - A) + '，x ≥ ' + F(H.R(P - A, w), 'mixed') + '，至少 <b>' + ans + '</b> 週。',
          H.num(ans, { suf: '週', err: [ceilErr(ans - 1, F(H.R(P - A, w), 'mixed')), [ce(P, w), '已經存的 ' + A + ' 元也要算進去。', 'read']].filter(noEq(ans)) }), { A: A, w: w, P: P },
          { setupOpts: [A + '＋' + w + 'x ≥ ' + P, [A + '＋' + w + 'x ≤ ' + P, 'ineqword'], [w + 'x ≥ ' + P, 'read'], [A + 'x＋' + w + ' ≥ ' + P, 'xorder']] });
      } },
      { k: 'wGroup', d: 3, n: 2, src: 'tpl', f: function (r, H) {
        var p = H.pick(r, [200, 240, 280, 300, 320]), n = H.pick(r, [20, 25, 30, 40]), dc = H.pick(r, [[H.R(4, 5), '八'], [H.R(9, 10), '九'], [H.R(3, 4), '七五']]), f = dc[0], g = H.mul(p, f), bd = H.mul(n, f);
        if (H.R(g)[1] !== 1) return null;
        var ans = Math.floor(bd[0] / bd[1]) + 1, gv = g[0], exact = bd[1] === 1;
        return H.Q('博物館門票每人 ' + p + ' 元；團體票不論實際人數，一律以 ' + n + ' 人計算、每張打' + dc[1] + '折（每張 ' + gv + ' 元）。人數不到 ' + n + ' 人時，至少要有幾人，買團體票才比較便宜？',
          '設 x 人，個人票比團體票貴：' + p + 'x ＞ ' + gv + '×' + n + '，' + p + 'x ＞ ' + (gv * n) + '，x ＞ ' + F(bd, 'mixed') + '，最少 <b>' + ans + '</b> 人' + (exact ? '（剛好 ' + bd[0] + ' 人時一樣貴）' : '') + '。',
          H.num(ans, { suf: '人', err: [[ans - 1, exact ? '剛好 ' + (ans - 1) + ' 人時兩種買法一樣貴，不算比較便宜。' : '要取比界線大的整數，不能捨去。', 'ineqw']] }), { p: p, n: n, g: gv },
          { setupOpts: [p + 'x ＞ ' + gv + '×' + n, [p + 'x ＜ ' + gv + '×' + n, 'ineqword'], [p + 'x ≥ ' + gv + '×' + n, 'ineqword'], [gv + 'x ＞ ' + p + '×' + n, 'xorder']] });
      } },
      { k: 'wBox', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var b = H.pick(r, [500, 600, 800, 1000]), m = H.pick(r, [250, 300, 350, 400, 450]), L = H.pick(r, [4, 5, 6, 8]), cap = L * 1000 - b;
        if (cap % m === 0) return null;
        var ans = fl(cap, m);
        return H.Q('搬書用的紙箱最多只能裝 ' + L + ' 公斤（含紙箱），空紙箱重 ' + b + ' 公克，每本書重 ' + m + ' 公克。這個紙箱最多可以裝幾本書？',
          L + ' 公斤＝' + (L * 1000) + ' 公克。設裝 x 本：' + b + '＋' + m + 'x ≤ ' + (L * 1000) + '，x ≤ ' + F(H.R(cap, m), 'mixed') + '，最多 <b>' + ans + '</b> 本。',
          H.num(ans, { suf: '本', err: merge([floorErr(ans + 1, F(H.R(cap, m), 'mixed'), '多裝一本就超重了'), [fl(L * 1000, m), '紙箱本身的重量也要算進去。', 'read']].filter(noEq(ans))) }), { b: b, m: m, L: L },
          { setupOpts: [b + '＋' + m + 'x ≤ ' + (L * 1000), [b + '＋' + m + 'x ≤ ' + L, 'unit'], [b + '＋' + m + 'x ≥ ' + (L * 1000), 'ineqword'], [m + 'x ≤ ' + (L * 1000), 'read']] });
      } },
      { k: 'wFair', d: 3, n: 2, src: 'tpl', f: function (r, H) {
        var f = H.pick(r, [300, 400, 500, 600]), c = H.pick(r, [10, 12, 15, 20]), p = c + H.pick(r, [10, 15, 20, 25]), G = H.pick(r, [500, 800, 1000, 1200]), g = p - c;
        if ((G + f) % g === 0) return null;
        var ans = ce(G + f, g);
        return H.Q('園遊會擺攤賣雞蛋糕，攤位費 ' + f + ' 元，每份材料成本 ' + c + ' 元、賣 ' + p + ' 元。想要賺到至少 ' + G + ' 元（扣掉攤位費和材料費），至少要賣幾份？',
          '每份賺 ' + p + '−' + c + '＝' + g + ' 元。設賣 x 份：' + g + 'x−' + f + ' ≥ ' + G + '，' + g + 'x ≥ ' + (G + f) + '，x ≥ ' + F(H.R(G + f, g), 'mixed') + '，至少 <b>' + ans + '</b> 份。',
          H.num(ans, { suf: '份', err: [ceilErr(ans - 1, F(H.R(G + f, g), 'mixed')), [ce(G + f, p), '每份還要扣掉材料成本 ' + c + ' 元。', 'read']].filter(noEq(ans)) }), { f: f, c: c, p: p, G: G },
          { setupOpts: ['(' + p + '−' + c + ')x−' + f + ' ≥ ' + G, [p + 'x−' + f + ' ≥ ' + G, 'read'], ['(' + p + '−' + c + ')x−' + f + ' ≤ ' + G, 'ineqword'], ['(' + p + '−' + c + ')x ≥ ' + G, 'read']] });
      } },
      { k: 'wPower', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var e = H.pick(r, [2, 4]), u = H.pick(r, [H.R(1), H.R(3, 2), H.R(2)]), per = H.mul(e, u)[0], B = H.ri(r, 30, 90) * 10;
        if (B % per === 0) return null;
        var ans = fl(B, per);
        return H.Q('小晴家的冷氣每開 1 小時用電 ' + D(u) + ' 度，每度電費 ' + e + ' 元。這個月冷氣電費想控制在 ' + B + ' 元以內（含 ' + B + ' 元），冷氣最多可以開幾小時？',
          '每小時電費 ' + e + '×' + D(u) + '＝' + per + ' 元。設開 x 小時：' + per + 'x ≤ ' + B + '，x ≤ ' + F(H.R(B, per), 'mixed') + '，最多 <b>' + ans + '</b> 小時。',
          H.num(ans, { suf: '小時', err: merge([floorErr(ans + 1, F(H.R(B, per), 'mixed'), '多開 1 小時就超過預算了'), [fl(B, e), '每小時用 ' + D(u) + ' 度，電費要再乘上度數。', 'read']].filter(noEq(ans))) }), { e: e, u: u, B: B },
          { setupOpts: [e + '×' + D(u) + '×x ≤ ' + B, [e + '×' + D(u) + '×x ≥ ' + B, 'ineqword'], [e + 'x ≤ ' + B, 'read'], ['(' + e + '＋' + D(u) + ')x ≤ ' + B, 'setup']] });
      } },
      { k: 'wAllow', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.pick(r, [200, 250, 300]), s = H.pick(r, [120, 150, 180]), w = a - s, P = H.ri(r, 6, 20) * 100;
        if (w <= 0) return null;
        var ans = fl(P, w) + 1, exact = P % w === 0;
        return H.Q('怡君每週零用錢 ' + a + ' 元，每週固定花 ' + s + ' 元買早餐，剩下的全部存起來。至少要存幾週，存款才會超過 ' + P + ' 元？',
          '每週存 ' + a + '−' + s + '＝' + w + ' 元。設存 x 週：' + w + 'x ＞ ' + P + '，x ＞ ' + F(H.R(P, w), 'mixed') + '，至少 <b>' + ans + '</b> 週' + (exact ? '（剛好 ' + (P / w) + ' 週是剛好 ' + P + ' 元，不算超過）' : '') + '。',
          H.num(ans, { suf: '週', err: [[ans - 1, exact ? '剛好存到 ' + P + ' 元不算「超過」。' : '要取比界線大的整數，不能捨去。', 'ineqw']] }), { a: a, s: s, P: P },
          { setupOpts: ['(' + a + '−' + s + ')x ＞ ' + P, ['(' + a + '−' + s + ')x ＜ ' + P, 'ineqword'], [a + 'x ＞ ' + P, 'read'], ['(' + a + '＋' + s + ')x ＞ ' + P, 'setup']] });
      } },
      { k: 'wLap', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var L = H.pick(r, [200, 250, 300, 400]), Dk = H.pick(r, [2, 3, 5]), Dm = Dk * 1000, k = H.ri(r, 1, 3), who = H.pick(r, NAMES);
        if (Dm % L === 0) return null;
        var ans = ce(Dm, L) - k;
        return H.Q('體育課要跑至少 ' + Dk + ' 公里，操場一圈 ' + L + ' 公尺。' + who + '已經跑了 ' + k + ' 圈，至少還要再跑幾圈？',
          Dk + ' 公里＝' + Dm + ' 公尺。設再跑 x 圈：' + L + '(' + k + '＋x) ≥ ' + Dm + '，' + k + '＋x ≥ ' + F(H.R(Dm, L), 'mixed') + '，' + k + '＋x 至少 ' + ce(Dm, L) + ' 圈，x 至少 <b>' + ans + '</b> 圈。',
          H.num(ans, { suf: '圈', err: [[ce(Dm, L), '已經跑的 ' + k + ' 圈要扣掉。', 'read'], [ans - 1, '要取比界線大的整數，不能捨去。', 'ineqw']] }), { L: L, D: Dm, k: k },
          { setupOpts: [L + '(' + k + '＋x) ≥ ' + Dm, [L + '(' + k + '＋x) ≥ ' + Dk, 'unit'], [L + 'x ≥ ' + Dm, 'read'], [L + '(' + k + '＋x) ≤ ' + Dm, 'ineqword']] });
      } }
    ],
    lit: [{
      id: 'g7b9-L1',
      ctx: { cap: '兩家影印店', text: '學校附近有兩家影印店，印黑白講義的收費方式不一樣：', table: [['店家', '收費方式'], ['甲店', '每張 2 元'], ['乙店', '先付會員費 100 元，之後每張 1 元']], src: '店家和價錢是虛構的。' },
      qs: [
        { q: '印 30 張講義，在乙店要付幾元？', t: 'num', d: 1, a: H.R(130), suf: '元', v: { n: 30 }, err: [[30, '別忘了乙店要先付會員費 100 元。', 'read'], [60, '這是甲店的價錢。', 'read']],
          why: '乙店：100＋1×30＝130 元。' },
        Object.assign({ q: '設印 x 張。「乙店比甲店便宜」寫成不等式是哪一個？', d: 2, v: {}, why: '乙店 100＋x 元、甲店 2x 元，乙比甲便宜：100＋x ＜ 2x。' },
          H.mce('100＋x ＜ 2x', [['100＋x ＞ 2x', 'ineqword'], ['100＋x ≤ 2x', 'ineqword'], ['100x ＜ 2x', 'setup']])),
        { q: '至少要印幾張，乙店才會比甲店便宜？', t: 'num', d: 3, a: H.R(101), suf: '張', v: { fee: 100, a: 2, b: 1 }, err: [[100, '印 100 張時兩家都是 200 元，一樣貴，要再多 1 張。', 'ineqw']],
          why: '100＋x ＜ 2x，100 ＜ x，比 100 大的最小整數是 101。' }
      ]
    }]
  });

  /* ====================== g7b10 5-1 統計圖表（6 模板／10 題：依目的選圖表）====================== */
  var CH = ['長條圖', '折線圖', '圓形圖', '直方圖', '列聯表'];
  // 選圖表：ans＝正確圖表；ctxs＝情境；fl＝驗算用的資料特徵 {time, whole, cont, two, multi}
  var chartGen = function (ans, ctxs, flag, special) {
    return function (r, H) {
      var c = H.pick(r, ctxs), wrong = H.shuffle(CH.filter(function (x) { return x !== ans; }), r).map(function (x) { return [x, (special && special[x]) || 'chart']; });
      if (special) wrong.sort(function (a, b) { return (special[b[0]] ? 1 : 0) - (special[a[0]] ? 1 : 0); });   // 特別的錯選項一定要出現
      return H.Q(c + '。要用哪一種統計圖表最合適？', {
        '折線圖': '要看「隨時間怎麼變化」：折線圖的線往上、往下，一眼看出增加或減少。', '圓形圖': '要看「每一部分占全體多少」：圓形圖整個圓是 100%，扇形越大占得越多。',
        '長條圖': special ? '可以複選時各項加起來超過 100%，不能畫成一個圓；比較各項人數用長條圖。' : '要「比較各類別的數量」：長條圖一條一類，高低一比就知道。',
        '直方圖': '資料是連續的數值、要分組看分布：用直方圖（長方形緊靠在一起，橫軸是組距）。', '列聯表': '同時看兩種分類交叉的人數：用列聯表（一邊列一種分類）。' }[ans],
        H.mce(ans, wrong), flag);
    };
  };
  MG.more('g7b10', {
    gens: [
      { k: 'wTrend', d: 1, n: 2, src: 'tpl', f: chartGen('折線圖', ['記錄一天中每小時的氣溫，想看氣溫什麼時候升高、什麼時候降低', '記錄家裡一到十二月每個月的用電度數，想看用電量怎麼變化', '記錄一株綠豆芽連續 10 天每天的高度，想看它長高的情形', '記錄過去 8 年學校每年的新生人數，想看人數是增加還是減少'], { time: 1 }) },
      { k: 'wPart', d: 1, n: 2, src: 'tpl', f: chartGen('圓形圖', ['調查全班最喜歡的早餐種類（每人只選一種），想看每一種占全班的比例', '整理家裡一個月的支出（伙食、交通、水電、其他），想看每一項占總支出的多少', '統計社區一週回收的資源（紙類、塑膠、玻璃、鐵鋁罐），想看各類占全部的比例', '統計全校學生上學的方式（每人只算一種），想看每一種方式占全體的比例'], { whole: 1 }) },
      { k: 'wCompare', d: 1, n: 2, src: 'tpl', f: chartGen('長條圖', ['比較七年級五個班級這學期借閱圖書的本數', '比較班上同學最喜歡的四種水果各有幾人', '比較園遊會五個攤位各賣出幾份點心', '比較學校四個社團的社員人數'], { cat: 1 }) },
      { k: 'wDist', d: 2, n: 2, src: 'tpl', f: chartGen('直方圖', ['測量全班 30 人的身高，把身高分成 140～145、145～150…公分幾組，看各組有幾人', '記錄全班 50 公尺跑步的秒數，每 1 秒一組，看大家成績的分布', '把七年級數學段考成績每 10 分分成一組，看各組的人數分布', '記錄 40 位同學一天睡覺的時數，每 1 小時一組，看分布的情形'], { cont: 1 }, { '長條圖': 'chart' }) },
      { k: 'wCross', d: 2, n: 1, src: 'tpl', f: chartGen('列聯表', ['同時調查同學的「性別」和「最喜歡的運動」，想看男生、女生各有幾人喜歡每一種運動', '同時記錄同學的「年級」和「上學方式」，想一次看出每個年級用各種方式上學的人數', '調查同學「有沒有吃早餐」和「第一節課會不會想睡覺」，想看兩件事交叉起來各有幾人'], { two: 1 }) },
      { k: 'wMulti', d: 3, n: 1, src: 'tpl', f: chartGen('長條圖', ['問卷「假日會做哪些運動？（可以複選）」統計每一種運動被選的人數，各項百分率加起來超過 100%，想比較各項的人數', '調查同學「喜歡哪些科目（可以複選）」，每個科目的人數加起來比全班人數還多，想比較各科目的人數'], { whole: 1, multi: 1 }, { '圓形圖': 'pctc' }) }
    ],
    lit: [{
      id: 'g7b10-L1',
      ctx: { cap: '班級運動時間調查', text: '七年丙班 40 位同學記錄自己一週的運動時間，整理成下表（組界含下限、不含上限，例如剛好 2 小時算在「2～4」這組）：',
        table: [['一週運動時間（小時）', '0～2', '2～4', '4～6', '6～8', '8～10'], ['人數', '3', '9', '14', '10', '4']], src: '數字是虛構的情境。' },
      qs: [
        { q: '哪一組的人數最多？', t: 'mc', d: 1, opts: ['4～6 小時', '6～8 小時', '2～4 小時', '8～10 小時'], ov: ['4-6', '6-8', '2-4', '8-10'], a: 0, oe: [null, 'chart', 'chart', 'read'], v: { n: [3, 9, 14, 10, 4] },
          why: '人數 3、9、14、10、4，最多的是 14 人，在 4～6 小時這組。' },
        { q: '一週運動時間「未滿 4 小時」的人，占全班的百分之幾？', t: 'num', d: 2, a: H.R(30), suf: '%', v: { n: [3, 9, 14, 10, 4], k: 2 },
          err: [[12, '這是人數，要再除以全班 40 人換成百分率。', 'pctc'], [H.R(45, 2), '未滿 4 小時有 0～2 和 2～4 兩組。', 'read']],
          why: '未滿 4 小時：3＋9＝12 人，12÷40＝0.3＝30%。' },
        { q: '畫成圓形圖時，「4～6 小時」這組扇形的圓心角是幾度？', t: 'num', d: 3, a: H.R(126), suf: '度', v: { n: [3, 9, 14, 10, 4], k: 2 },
          err: [[35, '35 是百分率，圓心角＝百分率×360°。', 'pctc'], [14, '14 是人數，要先算占全班的幾分之幾。', 'pctc']],
          why: '14÷40＝35%，圓心角＝360°×35%＝126°。' }
      ]
    }, {
      id: 'g7b10-L2',
      ctx: { cap: '社區資源回收量', text: '某社區一週的資源回收量（公斤）：', table: [['類別', '紙類', '塑膠', '鐵鋁罐', '玻璃', '其他'], ['回收量（公斤）', '120', '75', '30', '45', '30']], src: '數字是虛構的情境，不是實際統計。' },
      qs: [
        { q: '塑膠類占全部回收量的百分之幾？', t: 'num', d: 1, a: H.R(25), suf: '%', v: { kg: [120, 75, 30, 45, 30], k: 1 },
          err: [[75, '75 是公斤數，要除以總量 300 公斤。', 'pctc']],
          why: '總量 120＋75＋30＋45＋30＝300 公斤，75÷300＝25%。' },
        Object.assign({ q: '畫成圓形圖時，紙類扇形的圓心角是幾度？', d: 2, v: { kg: [120, 75, 30, 45, 30], k: 0 }, why: '120÷300＝40%，圓心角＝360°×40%＝144°。' },
          H.mce('144°', [['40°', 'pctc'], ['120°', 'read'], ['90°', 'calc']])),
        { q: '下一週塑膠類多回收了 60 公斤，其他類別都和這週一樣。塑膠類會占全部的百分之幾？', t: 'num', d: 3, a: H.R(75, 2), suf: '%', nice: 'dec', v: { kg: [120, 75, 30, 45, 30], k: 1, add: 60 },
          err: [[45, '總量也多了 60 公斤，分母要用 360。', 'pctc'], [20, '60 公斤是多出來的量，塑膠類一共 135 公斤。', 'read']],
          why: '塑膠 75＋60＝135 公斤，總量 300＋60＝360 公斤，135÷360＝0.375＝37.5%。' }
      ]
    }]
  });

  /* ====================== g7b11 5-2 統計數據（6 模板／10 題）====================== */
  var sorted = function (xs) { return xs.slice().sort(function (a, b) { return a - b; }); };
  MG.more('g7b11', {
    gens: [
      // 平均數
      { k: 'wQuiz', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var xs = [0, 1, 2, 3, 4].map(function () { return H.ri(r, 12, 20) * 5; }), who = H.pick(r, NAMES);   // 都是 5 的倍數，總和一定能被 5 整除
        var sum = xs.reduce(function (a, b) { return a + b; }, 0), ans = sum / 5, med = sorted(xs)[2];
        return H.Q(who + '這學期 5 次數學小考的成績是 ' + xs.join('、') + ' 分。平均是幾分？', '總和＝' + xs.join('＋') + '＝' + sum + '，平均數＝總和÷個數＝' + sum + '÷5＝<b>' + ans + '</b> 分。',
          H.num(ans, { suf: '分', err: [[sum, '總和還要除以 5 次。', 'calc'], [med, '這是中位數（排序後正中間），題目問平均數。', 'calc']].filter(noEq(ans)) }), { xs: xs });
      } },
      // 偶數筆中位數（沒排序、取錯中間）
      { k: 'wMedian', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var xs = [0, 1, 2, 3, 4, 5].map(function () { return H.ri(r, 20, 90); }), s = sorted(xs), ans = H.R(s[2] + s[3], 2), raw = H.R(xs[2] + xs[3], 2);
        if (new Set(xs).size < 6 || H.eq(raw, ans) || s[2] === s[3]) return null;
        return H.Q('社團 6 位同學一週的閱讀時間（分鐘）是：' + xs.join('、') + '。這 6 個數的中位數是多少分鐘？',
          '先由小排到大：' + s.join('、') + '。6 筆是偶數，取第 3、4 個的平均：(' + s[2] + '＋' + s[3] + ')÷2＝<b>' + D(ans) + '</b> 分鐘。',
          H.num(ans, { suf: '分鐘', err: [[raw, '要先由小排到大，才找中間。', 'medsort'], [s[2], '偶數筆要取中間兩個數的平均。', 'medev'], [s[3], '偶數筆要取中間兩個數的平均。', 'medev']].filter(noEq(ans)) }), { xs: xs });
      } },
      // 眾數（鞋號）
      { k: 'wMode', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var sz = [22, 23, 24, 25, 26], cs = sz.map(function () { return H.ri(r, 1, 12); }), mx = Math.max.apply(null, cs);
        if (cs.filter(function (c) { return c === mx; }).length > 1) return null;
        var ans = sz[cs.indexOf(mx)];
        return H.Q('運動用品店統計一天賣出的球鞋尺碼：' + sz.map(function (s, i) { return s + ' 號 ' + cs[i] + ' 雙'; }).join('、') + '。賣出尺碼的眾數是幾號？',
          '眾數是出現最多次的「值」：' + mx + ' 雙最多，對應的是 <b>' + ans + '</b> 號。',
          H.num(ans, { suf: '號', err: [[mx, '' + mx + ' 是次數（雙數），眾數要寫那個尺碼。', 'mode']] }), { sz: sz, cs: cs });
      } },
      // 次數分配表的平均數
      { k: 'wTable', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var N = H.pick(r, [20, 25]), cs = [0, 1, 2, 3].map(function () { return H.ri(r, 1, 8); }), rest = N - cs.reduce(function (a, b) { return a + b; }, 0);
        if (rest < 1 || rest > 10) return null;
        cs.push(rest);
        var tot = cs.reduce(function (a, c, v) { return a + v * c; }, 0), ans = H.R(tot, N);
        if (H.eq(ans, 2)) return null;
        return H.Q('七年丁班 ' + N + ' 位同學一週看課外書的本數：' + cs.map(function (c, v) { return v + ' 本的有 ' + c + ' 人'; }).join('、') + '。全班平均每人看幾本？',
          '每個本數乘人數再加起來：' + cs.map(function (c, v) { return v + '×' + c; }).join('＋') + '＝' + tot + ' 本，' + tot + '÷' + N + '＝<b>' + D(ans) + '</b> 本。',
          H.num(ans, { suf: '本', err: [[2, '0、1、2、3、4 直接平均沒有乘人數：每個本數要乘它的人數。', 'meanw'], [tot, '總本數還要除以 ' + N + ' 人。', 'calc']].filter(noEq(ans)) }), { cs: cs },
          { nice: 'dec' });
      } },
      // 已知平均求最後一筆
      { k: 'wNeed', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var xs = [0, 1, 2, 3].map(function () { return H.ri(r, 65, 95); }), b = H.ri(r, 75, 90), s4 = xs.reduce(function (a, c) { return a + c; }, 0), ans = 5 * b - s4;
        if (ans < 60 || ans > 100 || ans === b) return null;
        return H.Q('小晴前 4 次英文小考是 ' + xs.join('、') + ' 分，她希望 5 次的平均剛好是 ' + b + ' 分。第 5 次要考幾分？',
          '5 次總分要是 ' + b + '×5＝' + (5 * b) + ' 分，前 4 次共 ' + s4 + ' 分，第 5 次＝' + (5 * b) + '−' + s4 + '＝<b>' + ans + '</b> 分。',
          H.num(ans, { suf: '分', err: [[b, '平均 ' + b + ' 分不是每次都要 ' + b + ' 分：要看 5 次的總分。', 'calc']].filter(noEq(ans)) }), { xs: xs, b: b });
      } },
      // 有極端值時選代表值
      { k: 'wBest', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var xs = []; while (xs.length < 6) { var y = H.ri(r, 8, 20); if (xs.indexOf(y) < 0) xs.push(y); }
        xs.push(H.ri(r, 70, 95));
        var s = sorted(xs), mean = xs.reduce(function (a, c) { return a + c; }, 0) / 7;
        return H.Q('社區 7 戶人家上個月的用水量（度）是：' + xs.join('、') + '（其中一戶開了民宿）。想用一個數代表這個社區「一般家庭」的用水量，用哪一個代表值最合適？',
          '有一戶特別大（' + s[6] + ' 度），會把平均數拉高到約 ' + Math.round(mean) + ' 度，比大多數人家都多；7 個數都不一樣，沒有眾數。排序後正中間的中位數 ' + s[3] + ' 度不受極端值影響，最能代表一般家庭。',
          H.mce('中位數', [['平均數', 'outlier'], ['眾數', 'mode']]), { xs: xs });
      } }
    ],
    lit: [{
      id: 'g7b11-L1',
      ctx: { cap: '兩家早餐店的等餐時間', text: '同一天早上，兩家早餐店各記錄了 7 位客人點餐後等了幾分鐘：', table: [['甲店（分鐘）', '5', '20', '4', '3', '7', '4', '6'], ['乙店（分鐘）', '6', '5', '7', '6', '5', '7', '6']], src: '店家和數字是虛構的。' },
      qs: [
        { q: '甲店等餐時間的中位數是幾分鐘？', t: 'num', d: 1, a: H.R(5), suf: '分鐘', v: { t: [5, 20, 4, 3, 7, 4, 6] },
          err: [[3, '要先由小排到大，才找正中間。', 'medsort'], [7, '這是平均數，題目問中位數。', 'calc']],
          why: '由小排到大：3、4、4、5、6、7、20，正中間（第 4 個）是 5 分鐘。' },
        { q: '甲店等餐時間的平均數是幾分鐘？', t: 'num', d: 2, a: H.R(7), suf: '分鐘', v: { t: [5, 20, 4, 3, 7, 4, 6] },
          err: [[49, '總和還要除以 7 位客人。', 'calc'], [5, '這是中位數，題目問平均數。', 'calc']],
          why: '5＋20＋4＋3＋7＋4＋6＝49，49÷7＝7 分鐘。' },
        { q: '下面哪一個說法是對的？', t: 'mc', d: 3, opts: ['甲店平均數較大，是被 20 分鐘拉高的', '甲店的中位數比乙店的中位數還要大', '兩家店等餐時間的眾數一樣都是 6 分鐘', '乙店的平均數比乙店的中位數大了 1 分鐘'], ov: [0, 1, 2, 3], a: 0, oe: [null, 'medsort', 'mode', 'calc'],
          v: { A: [5, 20, 4, 3, 7, 4, 6], B: [6, 5, 7, 6, 5, 7, 6] },
          why: '甲店：平均 7、中位數 5、眾數 4；乙店：平均 6、中位數 6、眾數 6。甲店平均比較大，是因為有一位客人等了 20 分鐘（極端值）；中位數甲 5 比乙 6 小。' }
      ]
    }]
  });

  /* ====================== g7b12～g7b14：只有素養題組（各 1 組）====================== */
  MG.more('g7b12', {
    lit: [{
      id: 'g7b12-L1',
      ctx: { cap: '公車亭要蓋在哪裡', text: '甲站（A）和乙站（B）之間有一條筆直的道路，兩站相距 8 公里，M 是 AB 的中點。市政府想在「到兩站一樣遠」的地方蓋公車亭，先量了幾個地點：',
        table: [['地點', '到甲站（公里）', '到乙站（公里）'], ['學校', '5', '5'], ['公園', '4', '6'], ['圖書館 T', '7', '7'], ['市場', '3', '5']], src: '地點和距離是虛構的。' },
      qs: [
        Object.assign({ q: '哪些地點在 AB 的中垂線上？（全部選出來）', d: 1, v: { A: [5, 4, 7, 3], B: [5, 6, 7, 5] }, e0: 'read',
          why: '中垂線上的點到兩端一樣遠：學校（5、5）和圖書館 T（7、7）。' }, H.set(['學校', '公園', '圖書館 T', '市場'], function (x) { return x === '學校' || x === '圖書館 T'; })),
        { q: '在 AB 的中垂線上另找一點 P，P 到甲站 6.5 公里。P 到乙站幾公里？', t: 'num', d: 2, a: H.R(13, 2), suf: '公里', v: { PA: H.R(13, 2) },
          err: [[H.R(3, 2), '中垂線上的點到兩端一樣遠，不是用 8 去減。', 'read'], [4, '4 公里是 AM（中點到端點），題目問 PB。', 'read']],
          why: 'P 在 AB 的中垂線上，所以 PB＝PA＝6.5 公里。' },
        { q: '圖書館 T 在 AB 的中垂線上。T 到「AB 這條道路」的距離是哪一段的長度？', t: 'mc', d: 3, opts: ['TM 的長度', 'TA 的長度', 'TB 的長度', 'AM 的長度'], ov: ['TM', 'TA', 'TB', 'AM'], a: 0, oe: [null, 'perp', 'perp', 'read'], v: { on: 1 },
          why: '點到直線的距離是「垂直」的那一段。中垂線和 AB 垂直、交在 M，所以 TM ⊥ AB，距離是 TM 的長（TA、TB 是斜的，比較長）。' }
      ]
    }]
  });
  MG.more('g7b13', {
    lit: [{
      id: 'g7b13-L1',
      ctx: { cap: '招牌與標誌設計', text: '設計社要幫商店街做招牌，先研究大寫英文字母（印刷體、寬窄一樣的字型）和標誌的形狀：', table: [['候選字母', 'A', 'H', 'N', 'S', 'X', 'Z', 'E']], src: '情境是虛構的。' },
      qs: [
        Object.assign({ q: '表裡哪些字母是線對稱圖形？（全部選出來）', d: 1, v: { L: ['A', 'H', 'N', 'S', 'X', 'Z', 'E'] }, e0: 'symax',
          why: 'A（左右對摺）、H、X、E（上下對摺）都能找到對稱軸；N、S、Z 轉半圈會重合，但找不到一條線對摺後完全重合，不是線對稱。' },
          H.set(['A', 'H', 'N', 'S', 'X', 'Z', 'E'], function (x) { return 'AHXE'.indexOf(x) >= 0; })),
        { q: '字母 H 有幾條對稱軸？', t: 'num', d: 2, a: H.R(2), suf: '條', v: { L: 'H' },
          err: [[1, '除了左右對摺，上下對摺也會重合。', 'symax'], [4, '斜的線對摺不會重合。', 'symax']],
          why: 'H 沿著直的中線（左右）、橫的中線（上下）對摺都會重合，共 2 條。' },
        Object.assign({ q: '標誌原本是正方形，改成「四邊一樣長、但角不是直角」的菱形。對稱軸會變成幾條？', d: 3, v: { from: 4 },
          why: '正方形有 4 條（2 條對角線、2 條連對邊中點的線）。菱形只剩 2 條對角線；連對邊中點的線對摺不會重合。' },
          H.mce('2 條', [['4 條', 'symax'], ['1 條', 'symax'], ['0 條', 'symax']]))
      ]
    }]
  });
  MG.more('g7b14', {
    lit: [{
      id: 'g7b14-L1',
      ctx: { cap: '倉庫的監視器畫面', text: '倉庫裡用一樣大的正方體箱子堆貨。從正上方的監視器往下看，每一格寫的是那一格疊了幾個箱子（0＝沒有箱子）：',
        table: [['', '左', '中', '右'], ['後排', '1', '0', '2'], ['中排', '2', '1', '2'], ['前排', '3', '1', '1']], src: '情境是虛構的。' },
      qs: [
        { q: '倉庫裡一共有幾個箱子？', t: 'num', d: 1, a: H.R(13), suf: '個', v: { h: [[1, 0, 2], [2, 1, 2], [3, 1, 1]] },
          err: [[8, '這是有箱子的格子數；每一格疊幾層就算幾個。', 'viewn'], [9, '9 是格子數，有一格沒有箱子，而且有的格子不只 1 層。', 'cubecnt']],
          why: '1＋0＋2＋2＋1＋2＋3＋1＋1＝13 個。' },
        { q: '從前面看（前視圖），由左到右每一直排看到幾層？', t: 'mc', d: 2, opts: ['3、1、2', '2、1、3', '3、1、1', '2、2、3'], ov: ['3,1,2', '2,1,3', '3,1,1', '2,2,3'], a: 0, oe: [null, 'view', 'viewn', 'view'], v: { h: [[1, 0, 2], [2, 1, 2], [3, 1, 1]] },
          why: '前視圖每一直排看最高的那疊：左排 1、2、3 最高 3；中排 0、1、1 最高 1；右排 2、2、1 最高 2，所以是 3、1、2。' },
        { q: '如果只知道前視圖是「3、1、2」，還有上視圖（哪些格子有箱子，就是表裡不是 0 的格子），箱子最多可能有幾個？', t: 'num', d: 3, a: H.R(17), suf: '個', v: { front: [3, 1, 2], top: [[1, 0, 1], [1, 1, 1], [1, 1, 1]] },
          err: [[13, '13 是現在的箱子數；題目問「最多可能」：每一格都疊到前視圖那一排的高度。', 'cubecnt'], [6, '前視圖 3＋1＋2 只是看得到的，後面的格子也可以疊。', 'cubecnt']],
          why: '每一格最多疊到前視圖那一排的高度：左排 3 格×3 層＝9，中排有箱子的 2 格×1 層＝2，右排 3 格×2 層＝6，共 9＋2＋6＝17 個。' }
      ]
    }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
