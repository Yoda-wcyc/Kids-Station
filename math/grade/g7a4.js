/* 國一 七上 1-4 指數與科學記號（C1 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-4；格式 math/grade/G7_FORMAT.md）
   程式題 45（d1 18／d2 18／d3 9）；模板應用題、素養題組歸 A1（g7w-a1.js）。數字全部原創；奈米、微米題的物體是虛構的例子（只用單位定義，不用真實尺寸）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return F(x, 'dec'); };
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };
  var sg = function (r) { return r() < 0.5 ? -1 : 1; };
  var uniq = function (errs, ans) { var out = []; errs.forEach(function (x) { if (!H.eq(x[0], ans) && !out.some(function (y) { return H.eq(y[0], x[0]); })) out.push(x); }); return out; };
  var mc3 = function (o) { return o && o.opts.length >= 3 ? o : null; };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  var sup = function (n) { return String(n).split('').map(function (ch) { return ch === '-' ? '⁻' : SUP.charAt(+ch); }).join(''); };   // 上標次方（純文字，錯題清單也看得懂）
  var pw = function (a, n) { var x = 1; for (var j = 0; j < n; j++) x *= a; return x; };
  var base = function (a) { return a < 0 ? '(' + F(a) + ')' : F(a); };
  var p10 = function (e) { return e >= 0 ? H.R(Math.pow(10, e)) : H.R(1, Math.pow(10, -e)); };
  var sci = function (a, e) { return D(a) + '×10' + sup(e); };
  var Dc = function (x) { x = H.R(x); return x[1] === 1 ? (x[0] < 0 ? '−' : '') + H.comma(Math.abs(x[0])) : D(x); };   // 整數加千分位
  // s 位有效數字的整數（第一位、最後一位不是 0）
  var sig = function (r, s) { var m = s === 1 ? H.ri(r, 2, 9) : s === 2 ? H.ri(r, 11, 99) : H.ri(r, 101, 999); return m % 10 ? m : null; };

  MG.unit({
    id: 'g7a4', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: 'aⁿ（a 的 n 次方）＝n 個 a 相乘；a 叫底數、n 叫指數。',
        ex: '2³＝2×2×2＝<b>8</b>（不是 2×3＝6）。<br>(−3)²＝(−3)×(−3)＝<b>9</b>。',
        why: '一張紙對摺 1 次變 2 層、2 次變 4 層、3 次變 8 層：每摺一次就再乘 2，所以是 2³。' },
      { t: '不是 0 的數，0 次方都是 1：a⁰＝1（a≠0）。',
        ex: '5⁰＝<b>1</b>；(−7)⁰＝<b>1</b>。',
        why: '2³＝8、2²＝4、2¹＝2，次方每少 1 就除以 2；再少 1 就是 2÷2＝1，所以 2⁰＝1。' },
      { t: '(−a)ⁿ 和 −aⁿ 不一樣：有括號才是「負的 a」整個相乘。',
        ex: '(−2)⁴＝(−2)×(−2)×(−2)×(−2)＝<b>16</b>；−2⁴＝−(2×2×2×2)＝<b>−16</b>；(−2)³＝<b>−8</b>。',
        why: '負數乘偶數次得正、乘奇數次得負；沒有括號時，次方只管 2，負號最後才加上去。' },
      { t: '有次方的四則運算：先括號，再次方，再乘除，最後加減。',
        ex: '(−3)²×2−4²＝9×2−16＝18−16＝<b>2</b>。',
        why: '次方是「一串乘法」的簡寫，要先把它算成一個數，才能跟別的數乘除加減。' },
      { t: '科學記號：寫成 a×10ⁿ，1≤a＜10。很大的數 n 是正的，很小的數 n 是負的。',
        ex: '3,500,000＝<b>3.5×10⁶</b>（小數點往左移 6 位）。<br>0.00042＝<b>4.2×10⁻⁴</b>（小數點往右移 4 位）。',
        why: '10ⁿ 就是「小數點移 n 位」：一眼就看出數有多大，不用一個一個數 0。' },
      { t: '科學記號比大小：先比次方，次方一樣才比前面的數。單位：1 微米＝10⁻⁶ 公尺、1 奈米＝10⁻⁹ 公尺。',
        ex: '9.9×10⁵ ＜ 1.2×10⁶（次方 5 ＜ 6）。<br>35 奈米＝35×10⁻⁹ 公尺＝<b>3.5×10⁻⁸</b> 公尺。',
        why: '10⁶ 是 10⁵ 的 10 倍，前面的數再大也不會到 10，所以次方大的一定比較大。' }
    ],
    // 學頁元件（g7-ui.js，U 包）：🎞️ K 紙對摺看次方長大＋小數點左右移
    learn: [{ steps: 'K' }],
    gens: [
      // ---------- d1 ----------
      // 次方的值：n 輪流 2、3、4、0；每 3 題第 3 題是選擇
      { k: 'pow', d: 1, n: 9, f: function (r, H, i) {
        var n = [2, 3, 4, 0][i % 4], a = sg(r) * H.ri(r, 2, 10), ans = pw(a, n);
        if (Math.abs(ans) > 10000) return null;
        var ex = base(a) + sup(n);
        var why = n === 0 ? '不是 0 的數，0 次方都是 1：' + ex + '＝<b>1</b>。' : ex + ' 是 ' + n + ' 個 ' + base(a) + ' 相乘：' + Array(n + 1).join(base(a) + '×').slice(0, -1) + '＝<b>' + F(ans) + '</b>。';
        if (i % 3 === 2) {
          var w = n === 0 ? [[0, 'pow0'], [a, 'pow0'], [-1, 'calc']] : [[a * n, 'powmul'], [-ans, a < 0 ? 'powng' : 'mulsg'], [pw(a, n + 1), 'powmul'], [-pw(a, n + 1), 'powmul']];
          return H.Q('計算 ' + ex + '，結果是哪一個？', why, mc3(H.mce(ans, w)), { a: a, n: n });
        }
        var errs = n === 0 ? [[0, '0 次方不是 0：不是 0 的數，0 次方都是 1。', 'pow0'], [a, '0 次方不是原來的數，是 1。', 'pow0']] : [[a * n, '次方不是乘法：' + ex + ' 是 ' + n + ' 個 ' + base(a) + ' 相乘。', 'powmul']];
        if (a < 0 && n % 2 === 0 && n) errs.push([-ans, '偶數個負數相乘，結果是正的。', 'powng']);
        if (a < 0 && n % 2 === 1) errs.push([-ans, '奇數個負數相乘，結果是負的。', 'mulsg']);
        errs = uniq(errs, ans); if (!errs.length) return null;
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: errs }), { a: a, n: n });
      } },
      // 大數 → 科學記號（a 1～3 位有效數字，n 3～12）
      { k: 'big', d: 1, n: 9, f: function (r, H, i) {
        var s = 1 + i % 3, n = H.ri(r, 3, 12), m = sig(r, s); if (!m) return null;
        var a = H.R(m, Math.pow(10, s - 1)), N = m * Math.pow(10, n - s + 1);
        var errs = [[H.tup(a, n + 1), '次方多了 1：數一數小數點往左移了幾位。', 'sciexp'], [H.tup(a, n - 1), '次方少了 1：數一數小數點往左移了幾位。', 'sciexp']];
        if (s > 1) errs.unshift([H.tup(m, n - s + 1), '前面的數要 ≥1 而且 ＜10，' + m + ' 太大了。', 'sci']);
        return H.Q('把 ' + H.comma(N) + ' 寫成科學記號 a×10ⁿ（1≤a＜10），a 和 n 各是多少？',
          H.comma(N) + '＝<b>' + sci(a, n) + '</b>：' + D(a) + ' 在 1 和 10 之間，小數點從最後面往左移了 ' + n + ' 位，所以 n＝' + n + '。',
          H.nums([a, n], ['×10 的', '次方'], { err: errs, nice: ['sci', null] }), { N: N });
      } },
      // ---------- d2 ----------
      // (−a)ⁿ、−aⁿ、(−1)ⁿ、−(−a)ⁿ（選擇）
      { k: 'powng', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 5), n = H.pick(r, [2, 4]), ex, ans, w, why;
        if (i === 0) { ex = '(−' + a + ')' + sup(n); ans = pw(a, n); w = [[-ans, 'powng'], [-a * n, 'powmul'], [a * n, 'powmul']]; why = '有括號：' + n + ' 個 (−' + a + ') 相乘，負號有 ' + n + ' 個（偶數），所以是 <b>' + ans + '</b>。'; }
        else if (i === 1) { ex = '−' + a + sup(n); ans = -pw(a, n); w = [[-ans, 'powng'], [-a * n, 'powmul'], [a * n, 'powmul']]; why = '沒有括號：只有 ' + a + ' 自己乘 ' + n + ' 次（' + pw(a, n) + '），最後再加上負號，所以是 <b>' + F(ans) + '</b>。'; }
        else if (i === 2) { n = H.ri(r, 11, 25); ex = '(−1)' + sup(n); ans = n % 2 ? -1 : 1; w = [[-ans, 'mulsg'], [-n, 'powmul'], [n, 'powmul']]; why = n + ' 個 (−1) 相乘：' + n + ' 是' + (n % 2 ? '奇' : '偶') + '數，所以是 <b>' + F(ans) + '</b>。'; }
        else { a = H.ri(r, 2, 3); n = H.pick(r, [3, 5]); ex = '−(−' + a + ')' + sup(n); ans = pw(a, n); w = [[-ans, 'mulsg'], [a * n, 'powmul'], [-a * n, 'powmul']]; why = '(−' + a + ')' + sup(n) + ' 是 ' + n + ' 個負數相乘，等於 −' + pw(a, n) + '；前面再加一個負號，變成 <b>' + ans + '</b>。'; }
        return H.Q('計算 ' + ex + '，結果是哪一個？', why, mc3(H.mce(ans, w)), { t: i, a: a, n: n });
      } },
      // 含次方的四則
      { k: 'mix', d: 2, n: 5, f: function (r, H, i) {
        var t = i % 5, a, b, c, d, n, m, s, ex, why, ans, errs;
        if (t === 0) {
          a = H.ri(r, 2, 5); b = H.ri(r, 2, 5); c = H.ri(r, 2, 6); ans = a * a * b - c * c;
          ex = '(−' + a + ')²×' + b + '−' + c + '²';
          why = '先算次方：(−' + a + ')²＝' + a * a + '，' + c + '²＝' + c * c + '；再乘：' + a * a + '×' + b + '＝' + a * a * b + '；最後 ' + a * a * b + '−' + c * c + '＝<b>' + F(ans) + '</b>。';
          errs = [[-a * a * b - c * c, '(−' + a + ')² 有括號，是 2 個負數相乘，結果是正的。', 'powng'], [-2 * a * b - 2 * c, '次方不是乘法：(−' + a + ')² 是 (−' + a + ')×(−' + a + ')。', 'powmul']];
        } else if (t === 1) {
          a = H.ri(r, 2, 6); b = H.ri(r, 2, 4); c = H.pick(r, [b, b * b]); var q = pw(b, 3) / c; ans = -a * a - q;
          ex = '−' + a + '²＋(−' + b + ')³÷' + c;
          why = '先算次方：−' + a + '²＝−' + a * a + '，(−' + b + ')³＝−' + pw(b, 3) + '；再除：(−' + pw(b, 3) + ')÷' + c + '＝−' + q + '；最後 −' + a * a + '＋(−' + q + ')＝<b>' + F(ans) + '</b>。';
          errs = [[a * a - q, '−' + a + '² 沒有括號，是 −(' + a + '×' + a + ')，結果是負的。', 'powng'], [-a * a + q, '(−' + b + ')³ 是 3 個負數相乘，結果是負的。', 'mulsg']];
        } else if (t === 2) {
          a = sg(r) * H.ri(r, 1, 15); b = sg(r) * H.ri(r, 2, 5); if (a === 8) return null; ans = (a - 8) * b;
          ex = '[(−2)³＋' + P(a) + ']×' + P(b);
          why = '先算次方：(−2)³＝−8；再算中括號：−8＋' + P(a) + '＝' + F(a - 8) + '；最後 ' + P(a - 8) + '×' + P(b) + '＝<b>' + F(ans) + '</b>。';
          errs = [[(8 + a) * b, '(−2)³ 是 3 個負數相乘，等於 −8。', 'mulsg'], [(a - 6) * b, '(−2)³ 不是 (−2)×3。', 'powmul'], [-8 + a * b, '中括號要先算完，再乘 ' + P(b) + '。', 'order']];
        } else if (t === 3) {
          a = sg(r) * H.ri(r, 2, 20); n = H.ri(r, 2, 9); b = H.ri(r, 2, 3); m = H.ri(r, 2, 4); var u = n % 2 ? -1 : 1; ans = a * u - pw(b, m);
          ex = P(a) + '×(−1)' + sup(n) + '−' + b + sup(m);
          why = '先算次方：(−1)' + sup(n) + '＝' + F(u) + '（' + n + ' 是' + (n % 2 ? '奇' : '偶') + '數），' + b + sup(m) + '＝' + pw(b, m) + '；再乘：' + P(a) + '×' + P(u) + '＝' + F(a * u) + '；最後 ' + F(a * u) + '−' + pw(b, m) + '＝<b>' + F(ans) + '</b>。';
          errs = [[-a * u - pw(b, m), '(−1)' + sup(n) + ' 的正負號看 ' + n + ' 是奇數還是偶數。', 'mulsg'], [a * u - b * m, b + sup(m) + ' 不是 ' + b + '×' + m + '。', 'powmul']];
        } else {
          s = sg(r) * H.ri(r, 2, 6); a = H.ri(r, -5, 9); b = a - s; c = H.pick(r, [Math.abs(s), s * s]); d = sg(r) * H.ri(r, 2, 9); ans = s * s / c - 1;
          ex = '(' + F(a) + '−' + P(b) + ')²÷' + c + '−' + base(d) + '⁰';
          why = '先算括號：' + F(a) + '−' + P(b) + '＝' + F(s) + '；次方：' + P(s) + '²＝' + s * s + '，' + base(d) + '⁰＝1；再除：' + s * s + '÷' + c + '＝' + s * s / c + '；最後 ' + s * s / c + '−1＝<b>' + F(ans) + '</b>。';
          errs = [[s * s / c, base(d) + '⁰ 是 1，不是 0。', 'pow0'], [s * s / c - d, base(d) + '⁰ 不是 ' + F(d) + '，是 1。', 'pow0'], [H.sub(H.div(2 * s, c), 1), P(s) + '² 不是 ' + P(s) + '×2。', 'powmul']];
        }
        errs = uniq(errs, ans); if (!errs.length) return null;
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: errs }), { t: t, a: a, b: b, c: c, d: d, n: n, m: m });
      } },
      // 次方比大小（選 ＞＜＝）
      { k: 'cmp', d: 2, n: 3, f: function (r, H, i) {
        var L, Rt, lv, rv, mis = i === 0 ? 'calc' : 'powng', tmp;
        if (i === 0) {
          var p = H.pick(r, [[2, 3, 3, 2], [2, 5, 5, 2], [3, 4, 4, 3], [2, 6, 6, 2], [3, 5, 5, 3], [2, 4, 4, 2]]); if (r() < 0.5) p = [p[2], p[3], p[0], p[1]];
          L = p[0] + sup(p[1]); Rt = p[2] + sup(p[3]); lv = pw(p[0], p[1]); rv = pw(p[2], p[3]);
        } else if (i === 1) {
          var a = H.ri(r, 2, 4), m = H.ri(r, 2, 4), b = H.ri(r, 2, 4), n = H.ri(r, 2, 4); if (a === b) return null;
          L = '(−' + a + ')' + sup(m); Rt = '(−' + b + ')' + sup(n); lv = pw(-a, m); rv = pw(-b, n);
        } else {
          var a2 = H.ri(r, 2, 5), m2 = H.ri(r, 2, 4);
          L = '−' + a2 + sup(m2); Rt = '(−' + a2 + ')' + sup(m2); lv = -pw(a2, m2); rv = pw(-a2, m2);
          if (r() < 0.5) { tmp = L; L = Rt; Rt = tmp; tmp = lv; lv = rv; rv = tmp; }
        }
        var s = lv > rv ? '＞' : lv < rv ? '＜' : '＝';
        var w = ['＞', '＜', '＝'].filter(function (x) { return x !== s; }).map(function (x) { return [x, x === '＝' && i === 0 ? 'powmul' : mis]; });
        return H.Q('比較大小：' + L + ' ○ ' + Rt + '，○ 裡要填哪一個？', '先算出來再比：' + L + '＝' + F(lv) + '，' + Rt + '＝' + F(rv) + '，所以 ' + L + ' ' + s + ' ' + Rt + '。',
          mc3(H.mce(s, w)), { L: L, R: Rt });
      } },
      // 小數 → 科學記號（n 2～9）
      { k: 'small', d: 2, n: 3, f: function (r, H, i) {
        var s = 1 + i % 3, n = H.ri(r, 2, 9), m = sig(r, s); if (!m) return null;
        var a = H.R(m, Math.pow(10, s - 1)), str = '0.' + Array(n).join('0') + m;
        var errs = [[H.tup(a, n), '小數點往右移，次方是負的。', 'sciexp'], [H.tup(a, -n + 1), '次方差了 1：數一數小數點往右移了幾位。', 'sciexp'], [H.tup(a, -n - 1), '次方差了 1：數一數小數點往右移了幾位。', 'sciexp']];
        if (s > 1) errs.unshift([H.tup(m, -(n + s - 1)), '前面的數要 ≥1 而且 ＜10。', 'sci']);
        return H.Q('把 ' + str + ' 寫成科學記號 a×10ⁿ（1≤a＜10），a 和 n 各是多少？',
          str + '＝<b>' + sci(a, -n) + '</b>：小數點往右移 ' + n + ' 位才到 ' + D(a) + '（在 1 和 10 之間）；往右移，次方是負的，所以 n＝−' + n + '。',
          H.nums([a, -n], ['×10 的', '次方'], { neg: true, err: errs, nice: ['sci', null] }), { str: str });
      } },
      // 科學記號 → 原數（n −6～9，可以寫小數）
      { k: 'back', d: 2, n: 3, f: function (r, H, i) {
        var s = H.ri(r, 1, 3), m = sig(r, s), e = i === 0 ? H.ri(r, 3, 9) : i === 1 ? -H.ri(r, 2, 6) : (r() < 0.5 ? H.ri(r, 3, 9) : -H.ri(r, 2, 6));
        if (!m) return null;
        var a = H.R(m, Math.pow(10, s - 1)), ans = H.mul(a, p10(e));
        return H.Q(sci(a, e) + ' 寫成一般的數是多少？（可以寫小數）', '10' + sup(e) + ' 表示小數點往' + (e > 0 ? '右' : '左') + '移 ' + Math.abs(e) + ' 位：' + D(a) + ' → <b>' + Dc(ans) + '</b>。',
          H.num(ans, { nice: 'sci', err: [[H.mul(ans, 10), '小數點' + (e > 0 ? '多' : '少') + '移了一位。', 'sciexp'], [H.div(ans, 10), '小數點' + (e > 0 ? '少' : '多') + '移了一位。', 'sciexp']] }), { a: a, e: e });
      } },
      // ---------- d3 ----------
      // 科學記號比大小：找最大／最小；陷阱＝前面的數最大（小）但次方不是
      { k: 'scicmp', d: 3, n: 5, f: function (r, H, i) {
        var big = i % 2 === 0, E = i >= 3 ? -H.ri(r, 3, 8) : H.ri(r, 4, 9), cf = function (lo, hi) { return H.R(H.ri(r, lo, hi), 10); };
        var xs = [[big ? cf(11, 49) : cf(61, 99), E], [big ? cf(70, 99) : cf(11, 30), big ? E - 1 : E + 1]];
        for (var j = 0; j < 2; j++) xs.push([cf(11, 99), big ? E - H.ri(r, 1, 3) : E + H.ri(r, 1, 3)]);
        var str = xs.map(function (x) { return sci(x[0], x[1]); });
        if (new Set(str).size < 4) return null;
        return H.Q('下面哪一個數' + (big ? '最大' : '最小') + '？', '科學記號先比次方，次方一樣才比前面的數。10' + sup(E) + ' 的次方' + (big ? '最大' : '最小') + '，所以' + (big ? '最大' : '最小') + '的是 <b>' + str[0] + '</b>；' + str[1] + ' 前面的數雖然比較' + (big ? '大' : '小') + '，但次方比較' + (big ? '小' : '大') + '。',
          mc3(H.mce(str[0], str.slice(1).map(function (x) { return [x, 'scicmp']; }))), { big: big });
      } },
      // 奈米、微米換公尺（科學記號）；物體是虛構的例子，只用單位定義
      { k: 'unit', d: 3, n: 4, f: function (r, H, i) {
        var ctx = [['有一種病毒（虛構的例子），直徑大約是', '奈米', -9], ['有一種細菌（虛構的例子），長度大約是', '微米', -6], ['實驗做出的一種小顆粒（虛構的例子），寬大約是', '奈米', -9], ['有一種很細的纖維（虛構的例子），粗大約是', '微米', -6]][i];
        var s = H.ri(r, 1, 3), m = sig(r, s); if (!m) return null;
        var p = s - 1 + H.ri(r, 0, 1), X = m * Math.pow(10, p - s + 1), a = H.R(m, Math.pow(10, s - 1)), k = ctx[2], e = p + k;
        if (X > (k === -9 ? 999 : 99)) return null;   // 大小要像樣（病毒幾十～幾百奈米、細菌纖維幾～幾十微米）
        var fact = '1 ' + ctx[1] + '＝10' + sup(k) + ' 公尺';
        var errs = [[H.tup(a, -e), '長度比 1 公尺小很多，次方要是負的。', 'sciexp'], [H.tup(a, e + 1), '次方差了 1：數一數小數點總共移了幾位。', 'sciexp'], [H.tup(a, e - 1), '次方差了 1：數一數小數點總共移了幾位。', 'sciexp']];
        if (X >= 10) errs.unshift([H.tup(X, k), '前面的數要 ≥1 而且 ＜10。', 'sci']);
        return H.Q(ctx[0] + ' ' + H.comma(X) + ' ' + ctx[1] + '（' + fact + '）。這個長度是多少公尺？寫成科學記號 a×10ⁿ。',
          H.comma(X) + ' ' + ctx[1] + '＝' + (X < 10 ? '' : H.comma(X) + '×10' + sup(k) + ' 公尺＝' + Dc(H.mul(X, p10(k))) + ' 公尺＝') + '<b>' + sci(a, e) + '</b> 公尺。',
          H.nums([a, e], ['×10 的', '次方'], { neg: true, err: errs, nice: ['sci', null] }), { X: X, k: k }, { facts: [fact] });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
