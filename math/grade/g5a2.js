/* 五上 單元二 因數與公因數（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a2.js。
   五上還沒教質數：短除法只說「用兩個數都能整除的數去除」，不提質數、質因數。 */
(function (MG) {
  'use strict';
  var H = MG.H;
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 因數（乘法配對：從 1 往上找，一對一對收，找到兩數碰頭就停）
  function facs(n) { var lo = [], hi = []; for (var i = 1; i * i <= n; i++) if (n % i === 0) { lo.push(i); if (i * i !== n) hi.unshift(n / i); } return lo.concat(hi); }
  // 乘法配對的算式清單：1×36、2×18…
  function pairs(n) { var s = []; for (var i = 1; i * i <= n; i++) if (n % i === 0) s.push(i + '×' + n / i); return s.join('、'); }
  var J = function (xs) { return xs.join('、'); };
  // 短除法：一直用「每個數都能整除的最小的數」去除 → {ps 左邊的除數, rest 最下面剩的, g 最大公因數, why 解說（先列因數，再給短除法當另一種算法）}
  function sd(xs) {
    var ps = [], cur = xs.slice(), p = 2, steps = [];
    while (p <= Math.min.apply(null, cur)) {
      if (cur.every(function (x) { return x % p === 0; })) { ps.push(p); cur = cur.map(function (x) { return x / p; }); steps.push('同時除以 ' + p + ' → ' + J(cur)); }
      else p++;
    }
    var g = ps.reduce(function (a, b) { return a * b; }, 1);
    return { ps: ps, rest: cur, g: g, why: xs.map(function (x) { return x + ' 的因數：' + J(facs(x)); }).join('；') + '。' + (xs.length > 2 ? '三個數都有的' : '兩邊都有的') + '最大的是 ' + g + '。<br>也可以用短除法：' + J(xs) + ' ' + steps.join('；') + '（除到沒有共同的因數了，只剩 1）。最大公因數＝' + (ps.length > 1 ? ps.join('×') + '＝' : '') + g + '。' };
  }
  // 兩個不一樣、而且除了 1 沒有共同因數的數（lo～hi）
  function coprime(r, lo, hi) { var x = H.ri(r, lo, hi), y = H.ri(r, lo, hi); return x !== y && H.gcd(x, y) === 1 ? [x, y] : null; }
  // 因數至少 6 個的數（12～100），選擇、列舉題用
  var RICH = []; for (var z = 12; z <= 100; z++) if (facs(z).length >= 6) RICH.push(z);
  // 公因數至少 3 個的最大公因數
  var CFG = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20];
  var ITEMS = [['糖果', '顆'], ['餅乾', '塊'], ['鉛筆', '枝'], ['貼紙', '張'], ['橘子', '個'], ['巧克力', '片']];
  var WHO = ['媽媽', '老師', '班長', '阿姨'];
  var CTX = [
    { v: '平分給小朋友', each: '每人', ask: '最多可以分給幾人？', lab: '人' },
    { v: '裝成一樣的禮物袋', each: '每袋', ask: '最多可以裝成幾袋？', lab: '袋' },
    { v: '擺成一樣的好幾盤', each: '每盤', ask: '最多可以擺成幾盤？', lab: '盤' }
  ];
  // 方塊排成 rows 排、每排 cols 個
  function blocks(rows, cols, label) {
    var b = '', s = 24;
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) b += '<rect x="' + (10 + x * s) + '" y="' + (10 + y * s) + '" width="' + (s - 2) + '" height="' + (s - 2) + '" rx="3" fill="#d6ecff" stroke="' + H.INK + '" stroke-width="1.5"/>';
    return H.svg(20 + cols * s, 20 + rows * s, b, label);
  }
  // 長方形（圖不照比例）：長 L、寬 W
  function rectSvg(L, W, u) {
    var w = 240, h = Math.max(70, Math.min(150, Math.round(240 * W / L)));
    var b = '<rect x="20" y="14" width="' + w + '" height="' + h + '" fill="#eef6ff" stroke="' + H.INK + '" stroke-width="2"/>' +
      H.txt(20 + w / 2, h + 38, L + ' ' + u, { fs: 15 }) + H.txt(w + 28, 14 + h / 2 + 5, W + ' ' + u, { fs: 15, a: 'start' });
    return H.svg(w + 110, h + 50, b, '長方形，長 ' + L + ' ' + u + '、寬 ' + W + ' ' + u);
  }
  // 性質判斷的一句話（x＝這句話裡的數）
  function says(s) {
    switch (s.k) {
      case 'one': return '1 是 ' + s.n + ' 的因數。';
      case 'self': return s.n + ' 最大的因數是 ' + s.n + ' 自己。';
      case 'pair': return s.a + ' 是 ' + s.n + ' 的因數，所以 ' + s.x + ' 也是 ' + s.n + ' 的因數。';
      case 'cf1': return '1 是 ' + s.n + ' 和 ' + s.m + ' 的公因數。';
      case 'cfg': return s.n + ' 和 ' + s.m + ' 的公因數，全部都是 ' + s.x + ' 的因數。';
      case 'dbl': return s.x + ' 是 ' + s.n + ' 的因數。';
      case 'cnt': return s.n + ' 一共有 ' + s.x + ' 個因數。';
      case 'gl': return s.n + ' 和 ' + s.m + ' 的最大公因數是 ' + s.x + '。';
      case 'only': return s.n + ' 和 ' + s.m + ' 的公因數只有 1。';
      case 'small': return s.n + ' 最小的因數是 ' + s.x + '。';
    }
  }

  MG.unit({
    id: 'g5a2', pending: '待課本核對',
    cards: [
      { t: '甲÷乙 除完沒有餘數（餘數是 0），就說甲能被乙「整除」。',
        ex: '42÷6＝7，沒有餘數 → 42 能被 6 <b>整除</b>。<br>42÷5＝8…2，有餘數 → 42 不能被 5 整除。',
        why: '整除就是「剛好分完、沒有剩」：42 個東西每 6 個一份，剛好分成 7 份。' },
      { t: '甲能被乙整除，乙就是甲的因數。找因數用乘法配對：從 1 開始，一對一對找，找到兩個數碰頭就停。',
        ex: '36：1×36、2×18、3×12、4×9、6×6 → 36 的因數有 1、2、3、4、6、9、12、18、36，<b>共 9 個</b>。',
        why: '因數都是成對出現的（乘起來是 36）；1 和 36 自己一定是因數；6×6 這種兩個一樣的只算一次。圖：36 個方塊排成 4 排、每排 9 個，剛好排完 → 4 和 9 都是 36 的因數。',
        svg: blocks(4, 9, '36 個方塊排成 4 排、每排 9 個') },
      { t: '兩個數共同的因數叫公因數；公因數裡最大的叫最大公因數。',
        ex: '18 的因數：1、2、3、6、9、18<br>24 的因數：1、2、3、4、6、8、12、24<br>兩邊都有的：1、2、3、6 → 公因數；最大公因數是 <b>6</b>。',
        why: '1 一定是公因數；最大公因數不會比兩個數裡小的那個還大，所以從小的那個數的因數裡找就好。' },
      { t: '數字比較大時，可以用短除法：一直用「兩個數都能整除的數」去除，把左邊的除數乘起來。',
        ex: '48 和 60：同時除以 2 → 24、30；同時除以 2 → 12、15；同時除以 3 → 4、5（沒有共同的因數了）。<br>最大公因數＝2×2×3＝<b>12</b>。',
        why: '左邊每次除掉的，都是兩個數共同擁有的部分；全部乘起來，就是它們共同的最大那一份。' },
      { t: '應用題看到「平分、沒有剩、最多幾份」或「切成最大的正方形」，就是找最大公因數。',
        ex: '24 顆糖果、36 塊餅乾平分給小朋友，兩種都沒有剩 → 人數要同時是 24 和 36 的因數 → 最多 <b>12 人</b>，每人 2 顆糖果、3 塊餅乾。',
        why: '每人拿一樣多又剛好分完，人數一定要整除兩種東西的數量（公因數）；要最多人，就取最大的公因數。' }
    ],
    gens: [
      // d1 選擇：哪一個算式是整除／不是整除
      { k: 'divis', d: 1, n: 5, f: function (r, _, i) {
        var yes = i % 2 === 0, ps = [], seen = {};
        for (var t = 0; t < 60 && ps.length < 4; t++) {
          var b = H.ri(r, 3, 9), want = ps.length === 0 ? yes : !yes;
          var a = want ? b * H.ri(r, Math.ceil(20 / b), Math.floor(99 / b)) : H.ri(r, 20, 99);
          if ((a % b === 0) !== want || seen[a + '÷' + b]) continue;
          seen[a + '÷' + b] = 1; ps.push([a, b]);
        }
        if (ps.length < 4) return null;
        var show = function (p) { return p[0] + '÷' + p[1]; };
        var res = ps.map(function (p) { var q = Math.floor(p[0] / p[1]), m = p[0] - q * p[1]; return show(p) + '＝' + q + (m ? '…' + m : ''); });
        return H.Q('下面哪一個算式' + (yes ? '是「整除」（除完沒有餘數）？' : '「不是」整除（除完有餘數）？'),
          '整除就是除完餘數是 0。一個一個算：' + J(res) + '。' + (yes ? '沒有餘數' : '有餘數') + '的是 ' + show(ps[0]) + '。',
          H.mc(show(ps[0]), ps.slice(1).map(show)), { ps: ps, yes: yes });
      } },
      // d1 選擇：哪一個數是（不是）N 的因數
      { k: 'isfac', d: 1, n: 5, f: function (r, _, i) {
        var N = H.pick(r, RICH), fs = facs(N), non = [], yes = i % 2 === 0, ans, wrong;
        for (var x = 2; x < N; x++) if (fs.indexOf(x) < 0) non.push(x);
        if (non.length < 2) return null;
        if (yes) { ans = H.pick(r, fs.slice(1, -1)); wrong = H.shuffle(non, r).slice(0, 2).concat([N * 2]); }
        else { ans = H.pick(r, non); wrong = [N].concat(H.shuffle(fs.slice(0, -1), r).slice(0, 2)); }
        return H.Q('下面哪一個數' + (yes ? '是 ' : '「不是」') + N + ' 的因數？',
          N + ' 的因數有：' + J(fs) + '。' + (yes ? ans + ' 在裡面，所以是 ' + N + ' 的因數。' + (N * 2) + ' 是 ' + N + ' 的倍數，不是因數（因數不會比 ' + N + ' 大）。'
            : ans + ' 不在裡面（' + N + '÷' + ans + ' 有餘數），所以不是 ' + N + ' 的因數。別忘了 ' + N + ' 自己也是它的因數。'),
          H.mc(ans, wrong), { N: N, cand: [ans].concat(wrong), yes: yes });
      } },
      // d1 填答：N 有幾個因數
      { k: 'count', d: 1, n: 5, f: function (r) {
        var N = H.ri(r, 12, 100), fs = facs(N), c = fs.length, sq = fs.some(function (x) { return x * x === N; });
        if (c < 4) return null;
        return H.Q(N + ' 有幾個因數？',
          '用乘法配對一對一對找：' + pairs(N) + '。' + N + ' 的因數有 ' + J(fs) + '，共 ' + c + ' 個。',
          H.num(c, { suf: '個', err: E(c, [[c - 2, '1 和 ' + N + ' 自己也是 ' + N + ' 的因數，別漏掉。'],
            sq ? [c + 1, '中間那一對是兩個一樣的數相乘，只能算一次。'] : [c - 1, '少找了一個。用乘法配對從 1 開始一對一對找，才不會漏。']]) }), { N: N });
      } },
      // d1 填答：乘法配對 N＝a×□
      { k: 'pair', d: 1, n: 4, f: function (r, _, i) {
        var a = H.ri(r, 2, 9), k = H.ri(r, 6, 24), N = a * k;
        if (a === k || N > 120) return null;
        var form = i % 2 ? '□×' + a + '＝' + N : N + '＝' + a + '×□';
        return H.Q('找 ' + N + ' 的因數：' + form + '，□ 是多少？',
          '□＝' + N + '÷' + a + '＝' + k + '。所以 ' + a + ' 和 ' + k + ' 都是 ' + N + ' 的因數（因數是成對出現的）。',
          H.num(k, { err: E(k, [[N - a, '不是用減的；想想 ' + a + ' 乘多少會等於 ' + N + '（用除法）。'], [N * a, '□ 要比 ' + N + ' 小；是用 ' + N + ' 除以 ' + a + '，不是乘。']]) }), { a: a, N: N });
      } },
      // d1 填答：兩數的最大公因數
      { k: 'gcd', d: 1, n: 5, f: function (r) {
        var g = H.ri(r, 2, 16), mn = coprime(r, 1, 9);
        if (!mn) return null;
        var a = g * mn[0], b = g * mn[1];
        if (a > 100 || b > 100 || a < 8) return null;
        var s = sd([a, b]), sm = Math.min(a, b);
        return H.Q(a + ' 和 ' + b + ' 的最大公因數是多少？',
          s.why,
          H.num(g, { err: E(g, [[a / g * b, '這是兩個數的公倍數，題目問的是公因數。'],
            [s.ps[0], '這是公因數沒錯，但還能再除，不是最大的。'], [1, '1 一定是公因數，但不一定是最大的。'],
            [sm, '小的那個數要能整除大的那個數才行；兩個數都要能被它整除。']]) }), { a: a, b: b });
      } },
      // d2 列舉：選出 N 的全部因數
      { k: 'facs', d: 2, n: 5, f: function (r) {
        var N = H.pick(r, RICH), fs = facs(N), non = [];
        for (var x = 2; x < N; x++) if (fs.indexOf(x) < 0) non.push(x);
        var good = H.shuffle(fs, r).slice(0, H.ri(r, 3, 4)), bad = H.shuffle(non, r).slice(0, 2).concat(r() < 0.5 ? [N * 2] : H.shuffle(non, r).slice(2, 3));
        var cand = good.concat(bad).filter(function (x, j, all) { return all.indexOf(x) === j; }).sort(function (p, q) { return p - q; });
        if (cand.length < 5) return null;
        return H.Q('下面哪些數是 ' + N + ' 的因數？<b>全部選出來。</b>',
          N + ' 的因數：' + pairs(N) + ' → ' + J(fs) + '。比 ' + N + ' 大的數一定不是因數；不在清單裡的，除下去都有餘數。',
          H.set(cand, function (x) { return N % x === 0; }), { N: N, cand: cand });
      } },
      // d2 列舉：選出 a 和 b 的全部公因數
      { k: 'cf', d: 2, n: 5, f: function (r) {
        var g = H.pick(r, CFG), mn = coprime(r, 2, 9);
        if (!mn) return null;
        var a = g * mn[0], b = g * mn[1];
        if (a > 100 || b > 100) return null;
        var fa = facs(a), fb = facs(b), com = facs(g);
        var onlyA = fa.filter(function (x) { return com.indexOf(x) < 0; }), onlyB = fb.filter(function (x) { return com.indexOf(x) < 0; }), none = [];
        for (var x = 2; x < Math.max(a, b); x++) if (a % x && b % x) none.push(x);
        var cand = H.shuffle(com, r).slice(0, H.ri(r, 2, 3)).concat(H.shuffle(onlyA, r).slice(0, 1), H.shuffle(onlyB, r).slice(0, 1), H.shuffle(none, r).slice(0, 1));
        cand = cand.filter(function (x, j, all) { return all.indexOf(x) === j; }).sort(function (p, q) { return p - q; });
        if (cand.length < 5) return null;
        return H.Q('下面哪些數是 ' + a + ' 和 ' + b + ' 的公因數？<b>全部選出來。</b>',
          a + ' 的因數：' + J(fa) + '；' + b + ' 的因數：' + J(fb) + '。兩邊都有的才是公因數：' + J(com) + '。只能整除其中一個數的不算。',
          H.set(cand, function (x) { return a % x === 0 && b % x === 0; }), { a: a, b: b, cand: cand });
      } },
      // d2 填答：a 和 b 有幾個公因數
      { k: 'cfn', d: 2, n: 4, f: function (r) {
        var g = H.pick(r, CFG), mn = coprime(r, 1, 9);
        if (!mn) return null;
        var a = g * mn[0], b = g * mn[1];
        if (a > 100 || b > 100) return null;
        var com = facs(g), c = com.length;
        return H.Q(a + ' 和 ' + b + ' 有幾個公因數？',
          a + ' 的因數：' + J(facs(a)) + '；' + b + ' 的因數：' + J(facs(b)) + '。兩邊都有的：' + J(com) + '，共 ' + c + ' 個。',
          H.num(c, { suf: '個', err: E(c, [[g, '這是最大公因數；題目問的是公因數一共有「幾個」。'], [c - 1, '1 也是公因數，別漏掉。']]) }), { a: a, b: b });
      } },
      // d2 應用：平分不剩，最多幾份（每份各幾個）
      { k: 'share', d: 2, n: 5, f: function (r, _, i) {
        var it = H.shuffle(ITEMS, r).filter(function (x) { return i % 3 !== 2 || !/鉛筆|貼紙/.test(x[0]); }).slice(0, 2), c = CTX[i % 3], who = H.pick(r, WHO), g = H.ri(r, 3, 15), mn = coprime(r, 2, 9);
        if (!mn) return null;
        var A = g * mn[0], B = g * mn[1];
        if (A > 150 || B > 150) return null;
        var s = sd([A, B]), L = A / g * B;
        var q = who + '有 ' + A + ' ' + it[0][1] + it[0][0] + '和 ' + B + ' ' + it[1][1] + it[1][0] + '，要' + c.v + '，' + c.each + '的' + it[0][0] + '一樣多、' + it[1][0] + '也一樣多，而且都沒有剩。' + c.ask;
        var why = c.lab + '數要同時能整除 ' + A + ' 和 ' + B + '（公因數），要最多就找最大公因數。' + s.why;
        var errs = [[L, '這個數比東西還多，分不出來；要找兩種數量都能整除的數。'], [s.ps[0], '這樣分也沒有剩，但不是最多；要找最大的公因數。']];
        // nums 的錯答是逐格比的：小的公因數可能剛好等於「每份幾個」那格的錯答，提示會講錯 → 只留公倍數那條
        if (i % 3 === 1) {
          return H.Q(q + '這時' + c.each + '各有幾' + it[0][1] + it[0][0] + '、幾' + it[1][1] + it[1][0] + '？',
            why + '<br>' + c.each + '有 ' + A + '÷' + g + '＝' + mn[0] + ' ' + it[0][1] + it[0][0] + '、' + B + '÷' + g + '＝' + mn[1] + ' ' + it[1][1] + it[1][0] + '。',
            H.nums([g, mn[0], mn[1]], [c.lab, it[0][1] + it[0][0], it[1][1] + it[1][0]], { err: errs.slice(0, 1) }), { A: A, B: B, two: true });
        }
        return H.Q(q, why + '所以' + c.ask.replace(/^最多可以/, '最多').replace(/幾/, ' ' + g + ' ').replace('？', '。'),
          H.num(g, { suf: c.lab, err: E(g, errs) }), { A: A, B: B, two: false });
      } },
      // d3 填答：三個數的最大公因數（單純計算／生活情境輪流）
      { k: 'gcd3', d: 3, n: 4, ext: true, f: function (r, _, i) {
        var g = H.ri(r, 2, 12), xs = [H.ri(r, 2, 10), H.ri(r, 2, 10), H.ri(r, 2, 10)];
        if (xs[0] === xs[1] || xs[1] === xs[2] || xs[0] === xs[2] || sd(xs).g !== 1) return null;
        var a = g * xs[0], b = g * xs[1], c = g * xs[2];
        if (Math.max(a, b, c) > 120) return null;
        var s = sd([a, b, c]), ab = H.gcd(a, b), bc = H.gcd(b, c);
        var err = E(g, [[ab, '這只是前兩個數的最大公因數，' + c + ' 也要能被它整除才行。'], [bc, '這只是後兩個數的最大公因數，' + a + ' 也要能被它整除才行。'], [1, '1 一定是公因數，但不一定是最大的。']]);
        if (i % 2) {
          return H.Q('老師有 ' + a + ' 枝鉛筆、' + b + ' 塊橡皮擦、' + c + ' 本筆記本，要分成一樣的文具袋：每袋的鉛筆一樣多、橡皮擦一樣多、筆記本也一樣多，全部分完沒有剩。最多可以分成幾袋？',
            '袋數要同時整除 ' + a + '、' + b + '、' + c + '，要最多就找三個數的最大公因數。' + s.why + '所以最多 ' + g + ' 袋。',
            H.num(g, { suf: '袋', err: err }), { a: a, b: b, c: c });
        }
        return H.Q(a + '、' + b + '、' + c + ' 三個數的最大公因數是多少？',
          s.why,
          H.num(g, { err: err }), { a: a, b: b, c: c });
      } },
      // d3 應用：長方形切成最大的正方形（邊長／塊數輪流）
      { k: 'sq', d: 3, n: 4, f: function (r, _, i) {
        var g = H.ri(r, 2, 15), mn = coprime(r, 2, 9);
        if (!mn) return null;
        mn.sort(function (p, q) { return q - p; });   // 長邊在前
        var L = g * mn[0], W = g * mn[1], s = sd([L, W]), thing = H.pick(r, ['長方形色紙', '長方形的包裝紙', '長方形的紙板', '長方形的海報紙']);
        if (L > 180) return null;
        var head = '一張' + thing + '長 ' + L + ' 公分、寬 ' + W + ' 公分（圖不照比例），要剪成大小一樣的正方形，而且沒有剩。';
        var base = '正方形的邊長要同時整除長和寬（公因數），要最大就找最大公因數。' + s.why;
        if (i % 2) {
          return H.Q(head + '如果正方形要剪得最大，可以剪成幾個？',
            base + '<br>邊長 ' + g + ' 公分：長邊可以剪 ' + L + '÷' + g + '＝' + mn[0] + ' 個，寬邊可以剪 ' + W + '÷' + g + '＝' + mn[1] + ' 個，共 ' + mn[0] + '×' + mn[1] + '＝' + mn[0] * mn[1] + '（個）。',
            H.num(mn[0] * mn[1], { suf: '個', err: E(mn[0] * mn[1], [[g, '這是正方形的邊長，題目問可以剪成幾個。'], [mn[0] + mn[1], '一排的個數要乘排數，不是相加。']]) }), { L: L, W: W, ask: 'n' }, { svg: rectSvg(L, W, '公分') });
        }
        return H.Q(head + '正方形的邊長最長是幾公分？',
          base + '所以邊長最長 ' + g + ' 公分。',
          H.num(g, { suf: '公分', err: E(g, [[W, '用寬當邊長，長邊會剩下一段，剪不完。'], [L / g * W, '這是公倍數，比紙還大；要找長和寬都能整除的數。']]) }), { L: L, W: W, ask: 's' }, { svg: rectSvg(L, W, '公分') });
      } },
      // d3 選擇：因數、公因數的性質（哪一句對／哪一句錯）
      { k: 'prop', d: 3, n: 4, f: function (r, _, i) {
        var N = H.pick(r, RICH), M = H.ri(r, 12, 99), G = H.gcd(N, M), fs = facs(N), c = fs.length;
        if (M === N || G < 2 || N % M === 0 || M % N === 0) return null;
        // 配對句不用平方數中間那個（「6 是 36 的因數，所以 6 也是」讀起來怪）
        var a = H.pick(r, fs.slice(1, -1).filter(function (x) { return x * x !== N; })), sp = fs[1];
        var T = [{ k: 'one', n: N }, { k: 'self', n: N }, { k: 'pair', n: N, a: a, x: N / a }, { k: 'cf1', n: N, m: M }, { k: 'cfg', n: N, m: M, x: G }];
        var F = [{ k: 'dbl', n: N, x: N * 2 }, { k: 'cnt', n: N, x: c - 2 }, { k: 'gl', n: N, m: M, x: N / G * M }, { k: 'only', n: N, m: M }, { k: 'small', n: N, x: sp }];
        var right = i % 2 === 0, ans = H.pick(r, right ? T : F), wrong = H.shuffle(right ? F : T, r).slice(0, 3);
        var note = {
          dbl: N * 2 + ' 是 ' + N + ' 的倍數，比 ' + N + ' 大，不是因數', cnt: N + ' 的因數有 ' + J(fs) + '，共 ' + c + ' 個', gl: N / G * M + ' 比兩個數都大，是公倍數；最大公因數是 ' + G,
          only: N + ' 和 ' + M + ' 的公因數有 ' + J(facs(G)), small: '最小的因數是 1'
        };
        var mark = function (s) { return '「' + says(s) + '」' + (note[s.k] ? '錯，' + note[s.k] : '對'); };
        return H.Q('下面哪一句話是' + (right ? '對' : '錯') + '的？',
          [ans].concat(wrong).map(mark).join('；') + '。',
          H.mc(ans, wrong, says), { st: [ans].concat(wrong), right: right });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
