/* 五上 單元三 倍數與公倍數（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a3.js。 */
(function (MG) {
  'use strict';
  var H = MG.H;
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // N 的前 k 個倍數：「N、2N、3N…」
  var list = function (N, k) { var o = []; for (var i = 1; i <= k; i++) o.push(N * i); return o.join('、'); };
  // 三位數，個位是 d
  var withOnes = function (r, d) { return H.ri(r, 10, 99) * 10 + d; };
  var EVEN = [2, 4, 6, 8], ODD = [1, 3, 7, 9];
  // 列出大的數的倍數，找第一個也是小的數的倍數（說明用）
  var lcmWhy = function (a, b, l) { var m = Math.max(a, b), s = Math.min(a, b); return '列出 ' + m + ' 的倍數：' + list(m, l / m) + '……，第一個也是 ' + s + ' 的倍數的是 ' + l + '，所以最小公倍數是 ' + l + '。'; };
  // 兩個數 a<b，b 不是 a 的倍數，最小公倍數不超過 max；不合格回 null
  var pair = function (r, xs, max) { var s = H.shuffle(xs, r), a = Math.min(s[0], s[1]), b = Math.max(s[0], s[1]), l = H.lcm(a, b); return b % a === 0 || l > max ? null : [a, b, l]; };
  // 幾時幾分（0 分不寫）
  var hm = function (h, m) { return h + ' 時' + (m ? ' ' + m + ' 分' : ''); };
  var T = function (min) { return Math.floor(min / 60) ? hm(Math.floor(min / 60), min % 60) : min + ' 分'; };
  var RULE = { 2: '個位是 0、2、4、6、8 的數是 2 的倍數', 5: '個位是 0 或 5 的數是 5 的倍數', 10: '個位是 0 的數是 10 的倍數' };

  MG.unit({
    id: 'g5a3', pending: '待課本核對',
    cards: [
      { t: '一個數乘 1、2、3……得到的數，都是它的倍數。倍數有無限多個，最小的倍數就是它自己。',
        ex: '7 的倍數：7×1＝7、7×2＝14、7×3＝21……，第 5 個倍數是 7×5＝<b>35</b>。<br>63÷7＝9 剛好除盡，所以 63 是 7 的倍數；64÷7＝9 餘 1，<b>64 不是</b>。',
        why: '「A 是 N 的倍數」就是「A 可以被 N 整除」。從 N 開始一直加 N，就會一個一個找到所有倍數。' },
      { t: '判別 2、5、10 的倍數只要看個位：個位 0、2、4、6、8 是 2 的倍數；個位 0、5 是 5 的倍數；個位 0 是 10 的倍數。',
        ex: '345：個位 5 → 是 5 的倍數，不是 2 和 10 的倍數。<br>870：個位 0 → <b>同時是 2、5、10 的倍數</b>。',
        why: '十位以上都是 10 的倍數，而 10 可以被 2、5、10 整除，所以能不能整除只看個位剩下的那一點。' },
      { t: '兩個數共同的倍數叫公倍數；公倍數裡最小的叫最小公倍數。',
        ex: '4 的倍數：4、8、<b>12</b>、16、20、<b>24</b>……；6 的倍數：6、<b>12</b>、18、<b>24</b>……<br>4 和 6 的公倍數有 12、24、36……，最小公倍數是 <b>12</b>。',
        why: '公倍數一樣有無限多個，而且都是最小公倍數的倍數。找最小公倍數：列出大的數的倍數，第一個也是小的數倍數的就是。4×6＝24 是公倍數，但不一定最小。' },
      { t: '在一個範圍裡數倍數：先找第一個和最後一個，再數中間有幾個。',
        ex: '20～50 之間 6 的倍數：第一個 24（6×4），最後一個 48（6×8），共 8－4＋1＝<b>5 個</b>（24、30、36、42、48）。',
        why: '6×4 到 6×8，乘的數是 4、5、6、7、8，頭尾都要算，所以是 8－4＋1。' },
      { t: '應用題裡「同時發生」「剛好分完、至少要幾個」要用最小公倍數。',
        ex: '甲燈每 6 秒閃一次、乙燈每 8 秒閃一次，剛剛同時閃 → 再過 6 和 8 的最小公倍數 <b>24 秒</b>會再同時閃。',
        why: '再一次同時閃，經過的秒數要同時是 6 的倍數和 8 的倍數，又要最早，就是最小公倍數。' }
    ],
    gens: [
      // d1 選擇：哪一個是（不是）N 的倍數
      { k: 'ismul', d: 1, n: 5, f: function (r, _, i) {
        var N = H.ri(r, 3, 12), k = H.ri(r, 4, 15), not = i % 2 === 1, ans, wrong, why;
        if (!not) {
          ans = N * k; wrong = [ans + 1, ans - 1, ans + 2, N + 1, ans + N - 1];
          why = ans + '÷' + N + '＝' + k + '，剛好除盡，所以 ' + ans + ' 是 ' + N + ' 的倍數（' + N + '×' + k + '）。其他的數除以 ' + N + ' 都有餘數。';
        } else {
          var rem = H.ri(r, 1, N - 1); ans = N * k + rem; wrong = [N * k, N * (k + 1), N * (k - 1), N * (k + 2), N * (k + 3)];
          why = ans + '÷' + N + '＝' + k + ' 餘 ' + rem + '，除不盡，所以 ' + ans + ' 不是 ' + N + ' 的倍數。其他的數都是 ' + N + '×幾，都是 ' + N + ' 的倍數。';
        }
        // 第 2、3 題換「整除」說法，題幹才不會只差一個數字
        var alt = Math.floor(i / 2) % 2 === 1;
        return H.Q('下面哪一個數' + (alt ? (not ? '<b>不能</b>被 ' : '可以被 ') + N + ' 整除？' : (not ? '<b>不是</b> ' : '是 ') + N + ' 的倍數？'), why, H.mc(ans, wrong), { N: N, not: not });
      } },
      // d1 填答：N 的第 k 個倍數
      { k: 'nth', d: 1, n: 5, f: function (r, _, i) {
        var N = H.ri(r, 2, 15), k = H.ri(r, 4, 12), ans = N * k;
        var q = i % 2 ? N + ' 的倍數從小排到大是 ' + list(N, 3) + '……，第 ' + k + ' 個是多少？' : N + ' 的第 ' + k + ' 個倍數是多少？';
        return H.Q(q, N + ' 的倍數就是 ' + N + '×1、' + N + '×2、' + N + '×3……；第 ' + k + ' 個是 ' + N + '×' + k + '＝' + ans + '。',
          H.num(ans, { err: E(ans, [[N * (k - 1), '第 1 個倍數是 ' + N + ' 自己（' + N + '×1），第 ' + k + ' 個要乘 ' + k + '。'], [N + k, '倍數是用乘的，不是用加的。'], [N * (k + 1), '多數了一個：第 1 個倍數就是 ' + N + '×1。']]) }), { N: N, k: k });
      } },
      // d1 列出全部：選出 2（5、10）的倍數（看個位）
      { k: 'test', d: 1, n: 5, f: function (r, _, i) {
        var m = [2, 5, 10][i % 3], good = m === 2 ? [0, 2, 4, 6, 8] : m === 5 ? [0, 5] : [0];
        var bad = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (d) { return good.indexOf(d) < 0; }), ng = H.ri(r, 2, 3), c = [];
        for (var j = 0; j < 6; j++) c.push(withOnes(r, H.pick(r, j < ng ? good : bad)));
        c.sort(function (x, y) { return x - y; });
        if (c.some(function (x, j) { return j && c[j - 1] === x; })) return null;
        var ok = function (x) { return good.indexOf(x % 10) >= 0; };
        // 三種說法輪流（i＝0..4 → 0,1,2,1,2），題幹才不會只差一個數字
        var say = (i + Math.floor(i / 3)) % 3;
        return H.Q(['下面哪些數是 ' + m + ' 的倍數？', '下面哪些數可以被 ' + m + ' 整除？', '下面的數裡，哪些是 ' + m + ' 的倍數？'][say] + '<b>全部選出來。</b>',
          RULE[m] + '。' + c.map(function (x) { return x + ' 個位是 ' + x % 10 + (ok(x) ? '，是' : '，不是'); }).join('；') + '。',
          H.set(c, ok), { m: m });
      } },
      // d1 選擇：同時看 2 和 5 的倍數（個位判別）
      { k: 'rule', d: 1, n: 4, f: function (r, _, i) {
        var kind = i % 4, P = [
          ['同時是 2 和 5 的倍數', [0], [5].concat(EVEN)],
          ['是 5 的倍數，但不是 2 的倍數', [5], [0].concat(EVEN, ODD)],
          ['是 2 的倍數，但不是 5 的倍數', EVEN, [0, 5].concat(ODD)],
          ['不是 2 的倍數，也不是 5 的倍數', ODD, [0, 5].concat(EVEN)]
        ][kind];
        var d = H.pick(r, P[1]), ans = withOnes(r, d), bd = H.shuffle(P[2], r);
        if (kind === 0 || kind === 1) bd = [P[2][0]].concat(bd);   // 一定放一個「只差一點」的干擾（個位 5 或 0）
        var wrong = bd.slice(0, 5).map(function (x) { return withOnes(r, x); });
        return H.Q('下面哪一個數' + P[0] + '？',
          '2 的倍數看個位是不是 0、2、4、6、8；5 的倍數看個位是不是 0 或 5。' + ans + ' 的個位是 ' + d + '，' + P[0] + '；其他的數個位不合。',
          H.mc(ans, wrong), { kind: kind });
      } },
      // d1 填答：兩數的最小公倍數
      { k: 'lcm', d: 1, n: 5, f: function (r) {
        var a = H.ri(r, 2, 10), b = H.ri(r, 3, 12); if (a >= b || b % a === 0) return null;
        var l = H.lcm(a, b), g = H.gcd(a, b);
        return H.Q(a + ' 和 ' + b + ' 的最小公倍數是多少？', lcmWhy(a, b, l),
          H.num(l, { err: E(l, [[a * b, '相乘一定是公倍數，但不一定最小；從 ' + b + ' 的倍數一個一個往上找找看。'], [g, '這是公因數；最小公倍數不會比大的那個數小。'], [b, b + ' 不是 ' + a + ' 的倍數。']]) }), { a: a, b: b });
      } },
      // d2 列出全部：「□」填哪些數字會是 2（5）的倍數
      { k: 'digit', d: 2, n: 4, f: function (r, _, i) {
        var kind = i % 4, C = [
          ['是 2 的倍數', function (d) { return d % 2 === 0; }],
          ['是 5 的倍數', function (d) { return d === 0 || d === 5; }],
          ['不是 2 的倍數', function (d) { return d % 2 === 1; }],
          ['是 2 的倍數，但不是 10 的倍數', function (d) { return d % 2 === 0 && d !== 0; }]
        ][kind];
        var p = i % 2 ? H.ri(r, 100, 999) : H.ri(r, 10, 99), c = H.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], r).slice(0, 6).sort(function (x, y) { return x - y; });
        var ng = c.filter(C[1]).length; if (ng < 2 || ng === c.length) return null;
        var all = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(C[1]);
        return H.Q('「' + p + '□」是一個' + (p > 99 ? '四' : '三') + '位數，它' + C[0] + '。□ 裡可以填哪些數字？<b>全部選出來。</b>',
          '□ 在個位，只要看個位就能判別：' + (kind === 1 ? RULE[5] : RULE[2]) + (kind === 2 ? '，題目要「不是」，就要選其他的數字' : kind === 3 ? '，個位 0 又會是 10 的倍數，要去掉' : '') + '。所以 □ 可以填 ' + all.join('、') + '；選項裡有的是 ' + c.filter(C[1]).join('、') + '。',
          H.set(c, C[1]), { p: p, kind: kind });
      } },
      // d2 填答：A～B 之間 N 的倍數有幾個
      { k: 'count', d: 2, n: 5, f: function (r, _, i) {
        var N = H.ri(r, 3, 12), A = H.ri(r, 10, 60);
        if (i % 3 === 0 && A % N) A += N - A % N;   // 起點剛好是倍數（頭要算）
        var B = A + H.ri(r, 30, 90);
        if (i % 3 === 1) B -= B % N;                 // 終點剛好是倍數（尾要算）
        var f = Math.ceil(A / N), l = Math.floor(B / N), ans = l - f + 1;
        return H.Q('從 ' + A + ' 到 ' + B + ' 的整數裡（' + A + ' 和 ' + B + ' 也算），' + N + ' 的倍數有幾個？',
          '先找頭尾：第一個是 ' + f * N + '（' + N + '×' + f + '），最後一個是 ' + l * N + '（' + N + '×' + l + '）。乘的數從 ' + f + ' 到 ' + l + '，頭尾都要算：' + l + '－' + f + '＋1＝' + ans + '（個）。',
          H.num(ans, { suf: '個', err: E(ans, [[l, '這是從 1 數到 ' + B + ' 的個數，比 ' + A + ' 小的倍數不能算進去。'], [ans - 1, '頭尾都要算：最後一個是第幾個，減第一個是第幾個，還要再加 1。'], [ans + 1, '多算了一個，看看頭或尾是不是超出範圍。']]) }), { N: N, A: A, B: B });
      } },
      // d2 列出全部：選出 a 和 b 的公倍數
      { k: 'cm', d: 2, n: 4, f: function (r) {
        var p = pair(r, [2, 3, 4, 5, 6, 8, 9, 10, 12], 40); if (!p) return null;
        var a = p[0], b = p[1], l = p[2], good = [], bad = [];
        for (var m = b; m <= 100; m++) { if (m % l === 0) good.push(m); else if (m % a === 0 || m % b === 0) bad.push(m); }
        var g = H.shuffle(good, r).slice(0, H.ri(r, 2, 3)), c = g.concat(H.shuffle(bad, r).slice(0, 6 - g.length)).sort(function (x, y) { return x - y; });
        return H.Q('下面哪些數是 ' + a + ' 和 ' + b + ' 的公倍數？<b>全部選出來。</b>',
          '公倍數要同時是 ' + a + ' 的倍數，也是 ' + b + ' 的倍數。' + a + ' 和 ' + b + ' 的最小公倍數是 ' + l + '，公倍數就是 ' + l + ' 的倍數：' + good.join('、') + '……。其他的數只是其中一個數的倍數。',
          H.set(c, function (x) { return x % l === 0; }), { a: a, b: b });
      } },
      // d2 填答：第 k 個公倍數、最大的二位數公倍數
      { k: 'cmk', d: 2, n: 4, f: function (r, _, i) {
        var p = pair(r, [2, 3, 4, 5, 6, 8, 9, 10, 12], 36); if (!p) return null;
        var a = p[0], b = p[1], l = p[2];
        if (i % 2 === 0) {
          var k = H.ri(r, 2, 4), ans = l * k;
          return H.Q(a + ' 和 ' + b + ' 的公倍數從小排到大，第 ' + k + ' 個是多少？',
            '最小公倍數是 ' + l + '，公倍數就是 ' + l + ' 的倍數：' + list(l, k) + '……，第 ' + k + ' 個是 ' + l + '×' + k + '＝' + ans + '。',
            H.num(ans, { err: E(ans, [[l, '這是第 1 個（最小公倍數），題目問第 ' + k + ' 個。'], [a * b * k, a + '×' + b + ' 不是最小公倍數，排出來的順序會跳過一些公倍數。']].concat((b * k) % a ? [[b * k, b + '×' + k + ' 只是 ' + b + ' 的倍數，不是 ' + a + ' 的倍數。']] : [])) }), { a: a, b: b, k: k });
        }
        var top = Math.floor(99 / l) * l;
        return H.Q(a + ' 和 ' + b + ' 的公倍數裡，最大的二位數是多少？',
          '公倍數都是最小公倍數 ' + l + ' 的倍數：' + list(l, Math.floor(99 / l) + 1) + '……；比 100 小的最大是 ' + top + '。',
          H.num(top, { err: E(top, [[l, '這是最小的公倍數，題目問最大的二位數。'], [Math.floor(99 / b) * b, '這只是 ' + b + ' 的倍數，要同時是 ' + a + ' 的倍數。'], [top + l, '這已經是三位數了。']]) }), { a: a, b: b, top: 1 });
      } },
      // d2 應用：同時發生，至少再過多久（最小公倍數）
      { k: 'wmeet', d: 2, n: 5, f: function (r) {
        var p = pair(r, [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20], 120); if (!p) return null;
        var a = p[0], b = p[1], l = p[2], tp = H.pick(r, [
          ['公園的兩座噴水池，大的每 {a} 分鐘噴一次水，小的每 {b} 分鐘噴一次。剛剛兩座同時噴水，至少再過幾分鐘會再同時噴？', '分鐘'],
          ['阿哲每 {a} 天幫盆栽澆一次水，妹妹每 {b} 天幫魚缸換一次水。今天兩件事在同一天做，至少再過幾天兩件事又會在同一天做？', '天'],
          ['舞台上有兩串燈飾，一串每 {a} 秒閃一次，另一串每 {b} 秒閃一次。剛剛兩串同時閃，至少再過幾秒會再同時閃？', '秒'],
          ['手錶設了兩個提醒，一個每 {a} 分鐘響一次，另一個每 {b} 分鐘響一次。剛剛兩個同時響，至少再過幾分鐘會再同時響？', '分鐘'],
          ['小明每 {a} 天去游泳一次，姊姊每 {b} 天去游泳一次。今天兩人一起去游泳，至少再過幾天兩人會再同一天去？', '天']
        ]);
        return H.Q(tp[0].replace('{a}', a).replace('{b}', b),
          '再一次同時發生，經過的時間要同時是 ' + a + ' 和 ' + b + ' 的倍數，又要最早 → 最小公倍數。' + lcmWhy(a, b, l) + '答案是 ' + l + ' ' + tp[1] + '。',
          H.num(l, { suf: tp[1], err: E(l, [[a * b, '相乘是公倍數，但題目問「至少」，要找最小的公倍數。'], [H.gcd(a, b), '這是公因數；同時發生要找公倍數。'], [a + b, '兩個時間不是加起來，要找同時是兩個數倍數的時間。']]) }), { a: a, b: b });
      } },
      // d3 填答：三個數的最小公倍數
      { k: 'lcm3', d: 3, n: 4, ext: true, f: function (r) {
        var s = H.shuffle([2, 3, 4, 5, 6, 8, 9, 10, 12, 15], r).slice(0, 3).sort(function (x, y) { return x - y; }), a = s[0], b = s[1], c = s[2];
        var x = H.lcm(a, b), l = H.lcm(x, c);
        if (l > 180 || l === c) return null;
        var miss = [[a, H.lcm(b, c)], [b, H.lcm(a, c)], [c, x]].map(function (m) { return [m[1], '漏掉了 ' + m[0] + '：答案要同時是三個數的倍數。']; });
        return H.Q(a + '、' + b + '、' + c + ' 的最小公倍數是多少？',
          '一步一步找：先找 ' + a + ' 和 ' + b + ' 的最小公倍數是 ' + x + '；再找 ' + x + ' 和 ' + c + ' 的最小公倍數。' + (x === c ? x + ' 和 ' + c + ' 一樣，所以是 ' + l + '。' : x % c === 0 ? x + ' 已經是 ' + c + ' 的倍數，所以是 ' + l + '。' : lcmWhy(x, c, l)),
          H.num(l, { err: E(l, [[a * b * c, '三個數相乘是公倍數，但不一定最小。']].concat(miss)) }), { a: a, b: b, c: c });
      } },
      // d3 應用：剛好分完（或都剩 1 個），至少有幾個
      { k: 'wpack', d: 3, n: 4, f: function (r, _, i) {
        var p = pair(r, [3, 4, 5, 6, 8, 9, 10, 12, 15], 90); if (!p) return null;
        var a = p[0], b = p[1], l = p[2], rem = i % 2, ans = l + rem, q, u;
        if (!rem) {
          var t0 = H.pick(r, [['一盒巧克力，平分給 {a} 個人剛好分完，平分給 {b} 個人也剛好分完。這盒巧克力至少有幾顆？', '顆'], ['一包彈珠，每 {a} 顆裝一袋剛好裝完，每 {b} 顆裝一袋也剛好裝完。這包彈珠至少有幾顆？', '顆'], ['一疊色紙，每 {a} 張綁一束剛好綁完，每 {b} 張綁一束也剛好綁完。這疊色紙至少有幾張？', '張']]);
          q = t0[0]; u = t0[1];
        } else {
          var t1 = H.pick(r, [['一籃橘子，每 {a} 顆裝一袋會剩 1 顆，每 {b} 顆裝一袋也剩 1 顆。這籃橘子超過 {b} 顆，至少有幾顆？', '顆'], ['運動會進場排隊，每排 {a} 人會多出 1 人，每排 {b} 人也多出 1 人。隊伍超過 {b} 人，至少有幾人？', '人']]);
          q = t1[0]; u = t1[1];
        }
        return H.Q(q.replace('{a}', a).replace(/\{b\}/g, b),
          (rem ? '拿掉多出來的 1 個，剩下的數就能剛好分完，' : '') + '要同時是 ' + a + ' 和 ' + b + ' 的倍數，又要最少 → 最小公倍數 ' + l + '。' + (rem ? '再加回多出來的 1 個：' + l + '＋1＝' + ans + '（' + u + '）。' : '答案是 ' + l + ' ' + u + '。'),
          H.num(ans, { suf: u, err: E(ans, (rem ? [[l, '兩種分法都多 1 個，算出最小公倍數後還要再加 1。']] : []).concat([[a * b + rem, '相乘是公倍數，但題目問「至少」，要用最小公倍數。'], [H.gcd(a, b) + rem, (rem ? '這是用公因數算的' : '這是公因數') + '；兩種分法都要剛好，數量要同時是 ' + a + ' 和 ' + b + ' 的倍數，要找公倍數。']])) }), { a: a, b: b, rem: rem });
      } },
      // d3 應用：同時發車，下一次同時是幾時幾分（兩格）
      { k: 'wtime', d: 3, n: 3, f: function (r) {
        var p = pair(r, [6, 8, 9, 10, 12, 15, 18, 20, 24, 30], 150); if (!p) return null;
        var a = p[0], b = p[1], l = p[2], h = H.ri(r, 6, 9), m = H.ri(r, 0, 11) * 5, st = h * 60 + m, end = st + l;
        if (end >= 12 * 60) return null;
        var nm = H.pick(r, [['甲路公車', '乙路公車'], ['紅線接駁車', '藍線接駁車'], ['山線小火車', '海線小火車']]), err = [];
        if (a * b !== l) err.push([H.tup(Math.floor((st + a * b) / 60), (st + a * b) % 60), '相乘是公倍數，但「下一次」要用最小公倍數。']);
        if (m + l % 60 >= 60) err.push([H.tup(h + Math.floor(l / 60), m + l % 60), '分滿 60 要進 1 時。']);
        return H.Q(nm[0] + '每 ' + a + ' 分發一班，' + nm[1] + '每 ' + b + ' 分發一班。上午 ' + hm(h, m) + '兩車同時發車，下一次同時發車是上午幾時幾分？',
          '經過的時間要同時是 ' + a + ' 和 ' + b + ' 的倍數，最少是最小公倍數。' + lcmWhy(a, b, l) + l + ' 分＝' + T(l) + '；上午 ' + hm(h, m) + '再過 ' + T(l) + ' → 上午 ' + hm(Math.floor(end / 60), end % 60) + '。',
          H.nums([Math.floor(end / 60), end % 60], ['時', '分'], { err: err }), { h: h, m: m, a: a, b: b });
      } },
      // d3 列出全部：一個範圍裡，同時是 a 和 b 倍數的可能數量
      { k: 'range', d: 3, n: 3, f: function (r) {
        var p = pair(r, [3, 4, 5, 6, 8, 9, 10, 12], 30); if (!p) return null;
        var a = p[0], b = p[1], l = p[2], lo = H.ri(r, 30, 70), hi = lo + H.ri(r, 40, 70), good = [], bad = [];
        if (lo % l === 0 || hi % l === 0) return null;   // 頭尾本身是公倍數時「之間」含不含頭尾說不清，換一組
        for (var x = lo; x <= hi; x++) { if (x % l === 0) good.push(x); else if (x % a === 0 || x % b === 0) bad.push(x); }
        if (good.length < 2) return null;
        var out = [Math.floor((lo - 1) / l) * l, (Math.floor(hi / l) + 1) * l].filter(function (y) { return y > 0; });   // 公倍數但超出範圍
        var g = H.shuffle(good, r).slice(0, H.ri(r, 2, 3)), c = g.concat(H.shuffle(out, r).slice(0, 1), H.shuffle(bad, r)).slice(0, 6).sort(function (x, y) { return x - y; });
        var tp = H.pick(r, [['一箱蘋果的數量在 {lo} 到 {hi} 顆之間。每 {a} 顆一數剛好數完，每 {b} 顆一數也剛好數完。這箱蘋果可能是幾顆？', '顆'], ['參加營隊的人數在 {lo} 到 {hi} 人之間。每 {a} 人一組剛好分完，每 {b} 人一組也剛好分完。參加的可能是幾人？', '人']]);
        return H.Q(tp[0].replace('{lo}', lo).replace('{hi}', hi).replace('{a}', a).replace('{b}', b) + '<b>全部選出來。</b>',
          '數量要同時是 ' + a + ' 和 ' + b + ' 的倍數 → 是最小公倍數 ' + l + ' 的倍數：' + list(l, Math.floor(hi / l) + 1) + '……；在 ' + lo + '～' + hi + ' 之間的是 ' + good.join('、') + '（' + tp[1] + '）。',
          H.set(c, function (y) { return y % l === 0 && y >= lo && y <= hi; }), { a: a, b: b, lo: lo, hi: hi });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
