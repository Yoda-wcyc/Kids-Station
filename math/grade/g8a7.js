/* 國二 八上 3-1 提公因式與乘法公式作因式分解（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：因式和倍式、提公因式、平方差、完全平方、先提再用公式。不考：十字交乘、立方、分組分解；只出二次式（課綱 A-8-4）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。 */
(function (MG) {
  'use strict';
  var H = MG.H, simp = H.simp, show = H.exShow;
  var m = function (n) { return String(n).replace('-', '−'); };
  var li = function (a, b) { return simp(a + 'x＋(' + b + ')'); };                         // ax＋b
  var fa = function (a, p, c, q) { return '(' + li(a, p) + ')(' + li(c, q) + ')'; };       // (ax＋p)(cx＋q)
  var sq = function (a, b) { return '(' + li(a, b) + ')²'; };
  var ex = function (s) { return show(simp(s)); };                                          // 乘開以後的樣子
  // 動畫 CH、重點卡、學頁、題組用過的式子，題目不再出
  var NO = ['x²＋3x', 'x²＋x', '6x²＋9x', 'x²＋6x＋9', 'x²＋10x＋9', 'x²−9', '2x²−18', '8x²＋12x', 'x²−49', 'x²＋12x＋36', 'x²＋8x', '12x²＋20x', 'x²−64', 'x²＋10x＋25', '3x²−75', '12x²−18x', '2x²−28x＋98', 'x²＋16x＋64'].map(simp);
  var used = function (s) { return NO.indexOf(simp(s)) >= 0; };
  // 長方形切塊：cols、rows＝[[畫多寬, 邊上的字], …]，lab[列][欄]＝裡面的字
  function area(cols, rows, lab, label) {
    var x, y = 30, b = '', col = ['#e9dcff', '#d6ecff', '#d6ecff', '#fff0c9'];
    rows.forEach(function (R, i) {
      x = 62; b += H.txt(54, y + R[0] / 2 + 6, R[1], { a: 'end' });
      cols.forEach(function (C, j) {
        if (!i) b += H.txt(x + C[0] / 2, 20, C[1]);
        b += '<rect x="' + x + '" y="' + y + '" width="' + C[0] + '" height="' + R[0] + '" fill="' + col[i * 2 + j] + '" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(x + C[0] / 2, y + R[0] / 2 + 6, lab[i][j]);
        x += C[0];
      });
      y += R[0];
    });
    return H.svg(x + 20, y + 12, b, label);
  }
  // 大正方形裡面（mid）或角落挖掉一個小正方形
  function hole(p, q, mid) {
    var S = 160, s = S * q / p, x = mid ? 20 + (S - s) / 2 : 20 + S - s, y = mid ? 12 + (S - s) / 2 : 12, R = function (X, Y, w, f, d) { return '<rect x="' + X.toFixed(1) + '" y="' + Y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + w.toFixed(1) + '" fill="' + f + '" stroke="' + H.INK + '" stroke-width="2"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; };
    return H.svg(200, 200, R(20, 12, S, '#d9f2e0') + R(x, y, s, mid ? '#d6ecff' : '#ffffff', !mid) + H.txt(100, 192, m(p)) + H.txt(x + s / 2, y + s - 6, m(q)), '大正方形裡有一個小正方形');
  }

  MG.unit({
    id: 'g8a7', pending: '待課本核對', e0: 'facgcf', keys: 'x',
    cards: [
      { t: '因式和倍式：A 可以寫成 B×C，B 和 C 就是 A 的因式，A 是它們的倍式。',
        ex: 'x²＋8x＝x(x＋8)，所以 <b>x 和 x＋8</b> 都是 x²＋8x 的因式。',
        why: '跟 12＝3×4 一樣：3 和 4 是 12 的因數。把一個式子寫成幾個式子相乘，就叫因式分解。' },
      { t: '提公因式：每一項都有的數和文字，一次提到括號外面。',
        ex: '12x²＋20x＝<b>4x(3x＋5)</b>。',
        why: '這是分配律倒過來用。12 和 20 都有 4，兩項都有 x，所以提 4x；只提 2x 的話，括號裡還有 2 可以提。' },
      { t: '平方差：兩項、都是平方、中間是減號。a²−b²＝(a＋b)(a−b)。',
        ex: 'x²−64＝x²−8²＝<b>(x＋8)(x−8)</b>。',
        why: '乘開時中間是 −8x＋8x，剛好抵消，只剩頭尾兩項。x²＋64 中間是加號，不能用這個公式。' },
      { t: '完全平方：頭尾是平方、中間是 2 倍的相乘。a²＋2ab＋b²＝(a＋b)²，a²−2ab＋b²＝(a−b)²。',
        ex: 'x²＋10x＋25：頭是 x²、尾是 5²、中間是 2·x·5，所以是 <b>(x＋5)²</b>。',
        why: '中間那一項一定要檢查。長條要平分到兩邊，一邊 5 條，角落才剛好放 5×5 塊。',
        svg: area([[90, 'x'], [40, '5']], [[90, 'x'], [40, '5']], [['x²', '5x'], ['5x', '25']], '邊長 x＋5 的正方形切成 x²、5x、5x、25') },
      { t: '兩招一起用：先提公因式，再看剩下的能不能用公式。',
        ex: '3x²−75＝3(x²−25)＝<b>3(x＋5)(x−5)</b>。',
        why: '3x² 和 75 都不是平方，看起來不能用公式；提出 3 以後就看得出來了。提出來的 3 不能丟掉。' },
      { t: '一整個括號也可以當成一個東西來提、來套公式。',
        ex: 'x(x−4)＋7(x−4)＝<b>(x−4)(x＋7)</b>。',
        why: '把 x−4 想成一個盒子：x 個盒子加 7 個盒子，一共是 x＋7 個盒子。' }
    ],
    learn: [
      { steps: 'A', title: '提公因式，一次提乾淨', k: ['gcf'], frames: [
        { t: '把 12x²−18x 因式分解。先看數字：12 和 18 的最大公因數是 6。', m: '12x²−18x' },
        { t: '再看文字：第一項有 x²，第二項有 x，兩項都有的是 x。所以要提 6x。', m: '6x(　−　)' },
        { t: '括號裡填「原來的項除以 6x」：12x²÷6x＝2x，18x÷6x＝3。', m: '12x²−18x＝6x(2x−3)' },
        { t: '乘開檢查：6x×2x＝12x²，6x×3＝18x，對了。2x 和 3 沒有共同的因數，提乾淨了。', m: '6x(2x−3)＝12x²−18x' }] },
      { steps: 'B', title: '先提，再看公式', k: ['two', 'sqr'], frames: [
        { t: '2x²−28x＋98 的頭和尾都不是平方，先不要急著放棄，看看有沒有公因數。', m: '2x²−28x＋98' },
        { t: '三項都是 2 的倍數，提出 2。每一項都要除以 2。', m: '＝2(x²−14x＋49)' },
        { t: '括號裡有三項：頭是 x²，尾是 7²，中間 14x 是 2·x·7，是完全平方。', m: '＝2(x²−2·x·7＋7²)' },
        { t: '中間是減號，所以是 (x−7)²。前面的 2 要留著。', m: '＝2(x−7)²' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'isf', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), k = H.ri(r, 2, 5), A, p, q;
        if (i === 0) { A = simp('x²＋' + a + 'x'); if (used(A)) return null;
          return H.Q('下面哪一個是 ' + show(A) + ' 的因式？', '兩項都有 x，提出來：' + show(A) + '＝x(' + show(li(1, a)) + ')，所以 <b>' + show(li(1, a)) + '</b> 是因式。', H.mce(li(1, a), [[li(1, -a), 'facsgn'], [simp('x²＋' + a), 'facgcf'], [li(a, 1), 'facgcf']], show), { A: A }); }
        if (i === 1) { A = simp(k + 'x²−' + k * a + 'x'); if (a === k) return null;
          return H.Q('下面哪一個是 ' + show(A) + ' 的因式？', '提出 ' + k + 'x：' + show(A) + '＝' + k + 'x(' + show(li(1, -a)) + ')，所以 <b>' + show(li(1, -a)) + '</b> 是因式。', H.mce(li(1, -a), [[li(1, -k * a), 'facgcf'], [li(1, a), 'facsgn'], [li(k, -a), 'facgcf']], show), { A: A }); }
        if (i === 2) { p = H.ri(r, 2, 5); q = H.ri(r, 3, 7); if (p === q) return null; A = simp(fa(2, p, 1, q)); if (p % 2 === 0) return null;
          var L = li(1, q), F = '的因式', M = '的倍式', s = function (x, y, z) { return x + ' 是 ' + y + ' ' + z; };
          return H.Q('已知 ' + show(A) + '＝' + show(fa(2, p, 1, q)) + '。下面哪一句話對？', show(A) + ' 可以寫成 ' + show(L) + ' 乘另一個式子，所以 <b>' + show(L) + ' 是因式</b>，' + show(A) + ' 是倍式。',
            H.mce(s(L, A, F), [[s(L, A, M), 'facmul'], [s(A, L, F), 'facmul'], [s(li(1, p * q), A, F), 'calc']], show), { A: A }); }
        A = li(1, a);
        return H.Q('下面哪一個是 ' + show(A) + ' 的倍式？', '倍式是 ' + show(A) + ' 乘另一個式子。' + ex('x²＋' + a + 'x') + '＝x(' + show(A) + ')，所以選 <b>' + ex('x²＋' + a + 'x') + '</b>。', H.mce(simp('x²＋' + a + 'x'), [[simp('x²＋' + a), 'facgcf'], [simp('x²−' + a + 'x'), 'facsgn'], [simp('x²＋' + a * a), 'facform']], show), { L: a });
      } },
      { k: 'gcf', d: 1, n: 5, f: function (r, H, i) {
        var k = H.ri(r, 2, 7), p = i === 4 ? 1 : H.ri(r, 2, 5), q = i === 2 ? 1 : H.ri(r, 2, 9), s = i === 3 ? -1 : 1, ng = i === 4; if (H.gcd(p, q) !== 1 || i === 4 && q === k) return null;
        var kx = (ng ? '−' : '') + k + 'x', ans = kx + '(' + li(p, ng ? -q : s * q) + ')', A = simp(ans); if (used(A)) return null;
        var err = i === 2 ? [[kx + '(' + p + 'x)', k + 'x 整項提走，括號裡還要留 1。', 'facgcf'], [kx + '(' + li(p, k) + ')', k + 'x 除以 ' + k + 'x 是 1，不是 ' + k + '。', 'facgcf']]
          : ng ? [[kx + '(' + li(1, q) + ')', '提出負號以後，括號裡每一項都要變號。', 'facsgn'], [kx + '(' + li(1, -k * q) + ')', '第二項也要除以 ' + k + '。', 'facgcf']]
          : [[kx + '(' + li(p, s * k * q) + ')', '第二項只除了 x，也要除以 ' + k + '。', 'facgcf'], s < 0 ? [kx + '(' + li(p, q) + ')', '原來是減號，括號裡也要是減號。', 'facsgn'] : [kx + '(' + p + 'x＋' + q + 'x)', '第二項也要除以 x，剩下的沒有 x。', 'facgcf']];
        return H.Q('把 ' + show(A) + ' 因式分解。', (ng ? '第一項是負的，連負號一起提。' : '') + '兩項都有 ' + kx + '，提出來；' + (i === 2 ? '第二項整項提走，要留 1：' : '括號裡放每一項除以 ' + kx + ' 的結果：') + '<b>' + show(ans) + '</b>。', H.ex(ans, { need: 'factor', err: err }), { A: A });
      } },
      { k: 'difs', d: 1, n: 5, f: function (r, H, i) {
        var b = H.pick(r, [[4, 5], [6, 10], [9, 11], [10, 12], [5, 9]][i]), x = i === 4 ? 'a' : 'x', rev = i === 3, F = function (n, s) { return rev ? '(' + n + s + x + ')' : '(' + x + s + n + ')'; };
        var A = rev ? b * b + '−x²' : x + '²−' + b * b, ans = F(b, '＋') + F(b, '−');
        return H.Q('把 ' + show(A) + ' 因式分解。', '兩項都是平方、中間是減號，用平方差公式：' + b * b + '＝' + b + '²，所以是 <b>' + show(ans) + '</b>。',
          H.ex(ans, { need: 'factor', keys: x, err: [[F(b, '−') + '²', '這樣乘開中間會多一項；平方差是一個加、一個減。', 'facform'], [F(b * b, '＋') + F(b * b, '−'), b * b + ' 要先寫成 ' + b + '²，括號裡放 ' + b + '。', 'facform']] }), { b: b, rev: rev, x: x });
      } },
      { k: 'sqr', d: 1, n: 5, f: function (r, H, i) {
        var b = H.pick(r, [[5, 7], [8, 9], [9, 10], [4, 6], [11, 12]][i]) * (i % 2 ? -1 : 1), A = simp(sq(1, b)), c = Math.abs(b); if (used(A)) return null;
        return H.Q('把 ' + show(A) + ' 因式分解。', '頭是 x²、尾是 ' + c + '²，中間 ' + 2 * c + 'x 是 2×x×' + c + '，是完全平方；中間是' + (b > 0 ? '加' : '減') + '號，所以是 <b>' + show(sq(1, b)) + '</b>。',
          H.ex(sq(1, b), { need: 'factor', err: [[sq(1, -b), '中間那一項是' + (b > 0 ? '加' : '減') + '號，括號裡也要一樣。', 'facsgn'], [fa(1, c, 1, -c), '這是平方差，乘開沒有中間那一項。', 'facform'], [sq(1, 2 * b), '中間的 ' + 2 * c + ' 是 2 份，一份是 ' + c + '。', 'facform']] }), { b: b });
      } },
      // ---------- d2 ----------
      { k: 'gcfb', d: 2, n: 4, f: function (r, H, i) {
        var p = H.ri(r, 2, 9), q = H.ri(r, 2, 9), A, ans, err, why, B = '(' + li(1, -p) + ')'; if (p === q) return null;
        if (i === 0) { if (p === 4) return null; A = 'x' + B + '＋' + q + B; ans = B + '(' + li(1, q) + ')'; why = '兩項都有 ' + show(B) + '，整個提出來，剩下 x 和 ' + q + '：'; err = [[B + q + 'x', '剩下的 x 和 ' + q + ' 是相加，不是相乘。', 'facgcf'], [B + '(' + li(1, -q) + ')', q + ' 前面是加號。', 'facsgn']]; }
        else if (i === 1) {
          var a = H.ri(r, 3, 5), c = H.ri(r, 1, 2), b = H.ri(r, 1, 9), d = H.ri(r, 2, 9), D = b - d; if (!D || H.gcd(a - c, Math.abs(D)) !== 1) return null; B = '(' + li(1, p) + ')';
          A = B + '(' + li(a, b) + ')−' + B + '(' + li(c, d) + ')'; ans = B + '(' + li(a - c, D) + ')'; why = '提出 ' + show(B) + '，剩下 (' + show(li(a, b)) + ') − (' + show(li(c, d)) + ')＝' + show(li(a - c, D)) + '：'; err = [[B + '(' + li(a - c, b + d) + ')', '減掉整個括號，' + d + ' 也要變成減。', 'paren'], [B + '(' + li(a + c, b + d) + ')', '兩項中間是減號，剩下的要相減。', 'read']];
        } else if (i === 2) { A = 'x' + B + '−' + q + '(' + p + '−x)'; ans = B + '(' + li(1, q) + ')'; why = p + ' − x 是 ' + show(B) + ' 的相反，先改成 −' + show(B) + '，減就變成加：x' + show(B) + ' ＋ ' + q + show(B) + '＝'; err = [[B + '(' + li(1, -q) + ')', p + ' − x 換成 ' + show(li(1, -p)) + ' 時，前面的減號要變成加號。', 'facsgn'], [B + q + 'x', '剩下的 x 和 ' + q + ' 是相加，不是相乘。', 'facgcf']]; }
        else { B = '(' + li(1, p) + ')'; A = B + '²＋' + q + B; ans = B + '(' + li(1, p + q) + ')'; why = show(B) + '² 是兩個 ' + show(B) + ' 相乘，提走一個還剩一個，再加 ' + q + '：'; err = [[B + '(' + li(1, q) + ')', '提走一個以後，剩下的是整個 ' + show(li(1, p)) + '，不是只有 x。', 'facgcf'], [B + '(1＋' + q + ')', show(B) + '² 提走一個，還剩一個 ' + show(B) + '，不是 1。', 'facgcf']]; }
        return H.Q('把 ' + show(A) + ' 因式分解。', why + '<b>' + show(ans) + '</b>。', H.ex(ans, { need: 'factor', err: err }), { A: A });
      } },
      { k: 'difc', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 6), b = H.pick(r, [3, 4, 5, 7, 8, 9, 11]), rev = i === 3; if (H.gcd(a, b) !== 1) return null;
        var F = function (n, s) { return rev ? '(' + b + s + n + 'x)' : '(' + n + 'x' + s + b + ')'; }, A = rev ? b * b + '−' + a * a + 'x²' : a * a + 'x²−' + b * b, ans = F(a, '＋') + F(a, '−');
        return H.Q('把 ' + show(A) + ' 因式分解。', a * a + 'x²＝(' + a + 'x)²，' + b * b + '＝' + b + '²，中間是減號，用平方差：<b>' + show(ans) + '</b>。',
          H.ex(ans, { need: 'factor', err: [[F(a * a, '＋') + F(a * a, '−'), a * a + 'x² 是 ' + a + 'x 自己乘自己，前面的數也要開根號。', 'facform'], [F(a, '−') + '²', '這樣乘開中間會多一項；平方差是一個加、一個減。', 'facform']] }), { a: a, b: b, rev: rev });
      } },
      { k: 'sqc', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 5), c = H.pick(r, [3, 4, 5, 7]), b = i % 2 ? -c : c; if (H.gcd(a, c) !== 1) return null;
        return H.Q('把 ' + ex(sq(a, b)) + ' 因式分解。', '頭是 (' + a + 'x)²、尾是 ' + c + '²，中間 2×' + a + 'x×' + c + '＝' + 2 * a * c + 'x，剛好對，所以是 <b>' + show(sq(a, b)) + '</b>。',
          H.ex(sq(a, b), { need: 'factor', err: [[sq(a * a, b), a * a + 'x² 是 ' + a + 'x 自己乘自己，前面的數也要開根號。', 'facform'], [sq(a, -b), '中間那一項是' + (b > 0 ? '加' : '減') + '號，括號裡也要一樣。', 'facsgn'], [fa(a, c, a, -c), '這是平方差，乘開沒有中間那一項。', 'facform']] }), { a: a, b: b });
      } },
      { k: 'calc', d: 2, n: 4, f: function (r, H, i) {
        var p, q, T, a, hd = '用因式分解的方法計算 ';
        if (i === 0) { p = H.ri(r, 56, 88); q = 100 - p; if (p % 10 === 0) return null;
          return H.Q(hd + p + '² − ' + q + '²。', '平方差：(' + p + '＋' + q + ')×(' + p + '−' + q + ')＝100×' + (p - q) + '＝<b>' + 100 * (p - q) + '</b>。', H.num(100 * (p - q), { err: [[(p - q) * (p - q), '兩個數的平方相減，不是相減以後再平方。', 'facform'], [2 * p, '兩數的和、兩數的差，要相乘，不是相加。', 'facform']] }), { e: p + '*' + p + '-' + q + '*' + q }); }
        if (i === 1) { a = H.ri(r, 13, 48); p = H.ri(r, 53, 88); q = 100 - p; if (a % 10 === 0 || p % 10 === 0 || a === p || a === q) return null;
          return H.Q(hd + a + '×' + p + ' ＋ ' + a + '×' + q + '。', '兩項都有 ' + a + '，提出來：' + a + '×(' + p + '＋' + q + ')＝' + a + '×100＝<b>' + a * 100 + '</b>。', H.num(a * 100, { err: [[2 * a * 100, a + ' 是兩項共同的，提出來只寫一次。', 'facgcf'], [a * p + q, q + ' 前面也有乘 ' + a + '，不能漏掉。', 'distr']] }), { e: a + '*' + p + '+' + a + '*' + q }); }
        T = H.pick(r, [50, 60, 80, 100]); q = H.ri(r, 3, 9); p = i === 2 ? T - q : T + q; a = i === 2 ? '＋' : '−';
        return H.Q(hd + p + '² ' + a + ' 2×' + p + '×' + q + ' ＋ ' + q + '²。', '頭尾是平方，中間是 2 倍的相乘，是完全平方：(' + p + a + q + ')²＝' + T + '²＝<b>' + T * T + '</b>。',
          H.num(T * T, { err: [[p * p + q * q, '中間的 2×' + p + '×' + q + ' 不能丟掉。', 'sqmid'], [i === 2 ? (p - q) * (p - q) : (p + q) * (p + q), '中間是' + (i === 2 ? '加' : '減') + '號，括號裡也要一樣。', 'facsgn']] }), { e: p + '*' + p + (i === 2 ? '+' : '-') + '2*' + p + '*' + q + '+' + q + '*' + q });
      } },
      { k: 'mis', d: 2, n: 3, f: function (r, H, i) {
        var c = H.pick(r, [4, 5, 6, 8, 9]), d = H.pick(r, [4, 7, 8, 9]), k = H.ri(r, 2, 5), p = H.ri(r, 2, 4), a = H.ri(r, 2, 3), b = H.pick(r, [5, 7]), a2 = 5 - a, b2 = 12 - b;
        if (k === p) return null;
        var S = function (l, x) { return simp(l) + '＝' + x; }, kx = k + 'x', A1 = k * p + 'x²＋' + kx;
        var bad = { co: [S(a2 * a2 + 'x²−' + b2 * b2, fa(a2 * a2, b2, a2 * a2, -b2)), 'facform'], one: [S(A1, kx + '(' + li(p, k) + ')'), 'facgcf'], dif: [S('x²−' + c * c, sq(1, -c)), 'facform'], sum: [S('x²＋' + c * c, sq(1, c)), 'facform'], sgn: [S(sq(1, -d), sq(1, d)), 'facsgn'] };
        var ans = [S(A1, kx + '(' + li(p, 1) + ')'), S(a * a + 'x²−' + b * b, fa(a, b, a, -b)), S(sq(1, -d), sq(1, -d))][i];
        var why = ['每一項除以 ' + kx + '，第二項剩 1', a * a + 'x² 是 (' + a + 'x)²、' + b * b + ' 是 ' + b + '²，用平方差', '中間 ' + 2 * d + 'x＝2×x×' + d + '，前面是減號'][i];
        return H.Q('下面哪一個因式分解是對的？', '把右邊乘開，要跟左邊一樣才對。' + why + '，所以 <b>' + show(ans) + '</b>。', H.mce(ans, [['co', 'sum', 'sgn'], ['co', 'one', 'dif'], ['co', 'one', 'sum']][i].map(function (x) { return bad[x]; }), show), {});
      } },
      // ---------- d3 ----------
      { k: 'two', d: 3, n: 5, f: function (r, H, i) {
        var k = H.pick(r, i ? [3, 5, 6] : [2, 4, 7]), b = H.pick(r, i ? [3, 4, 5, 7] : [4, 5, 6, 9]), a = 1, s = r() < 0.5 ? -1 : 1, ans, err, why, lost;
        if (i === 2 || i === 4) { a = H.ri(r, 2, 3); b = H.pick(r, [3, 4, 5, 7]); k = H.ri(r, 2, 4); if (H.gcd(a, b) !== 1) return null; }
        if (k === b) return null; lost = '提出來的 ' + k + ' 要留在最前面，不能丟掉。';
        if (i === 0 || i === 2) { ans = k + fa(a, b, a, -b); why = '先提 ' + k + '：' + k + '(' + ex(fa(a, b, a, -b)) + ')。括號裡是平方差，所以是 '; err = [[fa(a, b, a, -b), lost, 'facgcf'], a > 1 ? [k + fa(a * a, b, a * a, -b), a * a + 'x² 是 ' + a + 'x 自己乘自己，前面的數也要開根號。', 'facform'] : [k + sq(1, -b), '括號裡是平方差，一個加、一個減。', 'facform']]; }
        else if (i === 3) { b = H.pick(r, [4, 5, 7, 8, 9]) * s; ans = '−' + sq(1, b); why = '第一項是負的，先提負號：−(' + ex(sq(1, b)) + ')。括號裡是完全平方，所以是 '; err = [[sq(1, b), '提出來的負號要留著。', 'facsgn'], ['−' + sq(1, -b), '提出負號，括號裡每一項都要變號，中間那一項也要。', 'facsgn']]; }
        else { b *= s; ans = k + sq(a, b); why = '先提 ' + k + '：' + k + '(' + ex(sq(a, b)) + ')。括號裡是完全平方，所以是 '; err = [[sq(a, b), lost, 'facgcf'], [k + sq(a, -b), '看中間那一項是加還是減。', 'facsgn']]; }
        var A = simp(ans); if (used(A) || used(A.replace(/^−/, ''))) return null;
        return H.Q('把 ' + show(A) + ' 因式分解，要分解到不能再分解。', why + '<b>' + show(ans) + '</b>。', H.ex(ans, { need: 'factor', err: err }), { A: A });
      } },
      { k: 'para', d: 3, n: 2, f: function (r, H, i) {
        var a = H.ri(r, 2, 5), b = H.pick(r, [3, 4, 5, 7, 8, 9]); if (H.gcd(a, b) !== 1) return null;
        if (!i) return H.Q(a * a + 'x² ＋ kx ＋ ' + b * b + ' 可以寫成 (□x ＋ □)² 的樣子，k 和兩個 □ 都是正數。k 是多少？', '頭是 (' + a + 'x)²、尾是 ' + b + '²，中間要是 2×' + a + 'x×' + b + '，所以 k＝<b>' + 2 * a * b + '</b>。',
          H.num(2 * a * b, { err: [[a * b, '中間有 2 份，還要乘 2。', 'sqmid'], [2 * b, a * a + 'x² 是 ' + a + 'x 的平方，' + a + ' 也要乘進去。', 'facform']] }), { a: a, b: b });
        return H.Q(a * a + 'x² − ' + 2 * a * b + 'x ＋ k 可以寫成 (□x − □)² 的樣子，兩個 □ 都是正數。k 是多少？', '頭是 (' + a + 'x)²，中間 ' + 2 * a * b + 'x＝2×' + a + 'x×' + b + '，所以後面的數是 ' + b + '，k＝' + b + '²＝<b>' + b * b + '</b>。',
          H.num(b * b, { err: [[a * a * b * b, '一半的平方只能用在 x² 前面是 1 的時候，這裡還要看 ' + a + 'x。', 'facform'], [b, b + ' 是括號裡的數，k 是它的平方。', 'read']] }), { a: a, m: -2 * a * b });
      } },
      { k: 'big', d: 3, n: 2, f: function (r, H, i) {
        var p = H.ri(r, 2, 9), q = H.ri(r, 2, 8), A, ans, err, why; if (p === q) return null;
        if (!i) { if (q === 2) return null; A = sq(1, p) + '−' + q * q; ans = fa(1, p + q, 1, p - q); why = '把 ' + show(li(1, p)) + ' 當成一個東西，' + q * q + '＝' + q + '²，用平方差：(' + show(li(1, p)) + ' ＋ ' + q + ')(' + show(li(1, p)) + ' − ' + q + ')＝'; err = [[sq(1, p - q), '平方差是一個加、一個減，不是兩個都減。', 'facform'], [fa(1, p + q * q, 1, p - q * q), q * q + ' 要先寫成 ' + q + '²。', 'facform']]; }
        else { if ((p + q) % 3 === 0) return null; A = sq(2, p) + '−' + sq(1, q); ans = fa(3, p + q, 1, p - q); why = '用平方差，兩個括號「相加」乘「相減」。相加是 ' + show(li(3, p + q)) + '；相減時整個括號都要變號，是 ' + show(li(1, p - q)) + '：'; err = [[fa(3, p + q, 1, p + q), '減掉整個 (' + show(li(1, q)) + ')，' + q + ' 也要變成減。', 'paren'], [sq(1, p - q), '兩個平方相減，不是相減以後再平方。', 'facform']]; }
        return H.Q('把 ' + show(A) + ' 因式分解。', why + '<b>' + show(ans) + '</b>。', H.ex(ans, { need: 'factor', err: err }), { A: A });
      } },
      { k: 'div', d: 3, n: 1, f: function (r, H) {
        var p = H.ri(r, 41, 68), q = H.ri(r, 13, 29), N = p * p - q * q, w = [p, q, p + q - 1, p - q + 1]; if (p + q > 99 || w.some(function (x) { return N % x === 0; })) return null;
        return H.Q('不要真的乘開，想想看：下面哪一個數可以整除 ' + p + '² − ' + q + '²？', '平方差：' + p + '² − ' + q + '²＝(' + p + '＋' + q + ')×(' + p + '−' + q + ')＝' + (p + q) + '×' + (p - q) + '，所以 <b>' + (p + q) + '</b> 可以整除它。', H.mce(p + q, w.map(function (x, j) { return [x, j < 2 ? 'facform' : 'calc']; })), { p: p, q: q });
      } },
      // ---------- 應用題 ----------
      { k: 'wRect', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var b = H.pick(r, [4, 5, 6, 9, 10]), k = H.ri(r, 2, 5), o = ['一張長方形的卡片', '一塊長方形的桌布'][i], A = i ? k + 'x²＋' + k * b + 'x' : 'x²−' + b * b, w = i ? k + 'x' : li(1, -b); if (i && k === b) return null;
        return H.Q(o + '（示意圖），面積是 ' + show(A) + ' 平方公分，' + (i ? '其中一邊是 ' + w + ' 公分。另一邊' : '寬是 ' + show(w) + ' 公分（x 大於 ' + b + '）。長') + '是多少公分？用 x 表示。', '把面積寫成' + (i ? '兩邊相乘' : '「寬×長」') + '：' + show(A) + '＝' + (i ? w : '(' + show(w) + ')') + '(' + show(li(1, b)) + ')，所以' + (i ? '另一邊' : '長') + '是 <b>' + show(li(1, b)) + '</b> 公分。',
          H.ex(li(1, b), { suf: '公分', err: i ? [[li(1, k * b), '第二項也要除以 ' + k + '。', 'facgcf'], [li(k, b), '第一項的 ' + k + ' 已經提到外面了。', 'facgcf']] : [[li(1, -b), '平方差是一個加、一個減，寬是減的那一個。', 'facform'], [li(1, b * b), b * b + ' 要先寫成 ' + b + '²。', 'facform']] }), { A: A, w: w },
          { svg: area([[180, '？']], [[80, show(w)]], [['面積 ' + show(A)]], '長方形，一邊是 ' + show(w) + '，另一邊是問號') });
      } },
      { k: 'wSquare', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 2, 4), b = H.pick(r, [3, 5, 7]), S = li(a, b); if (H.gcd(a, b) !== 1) return null;
        var hd = (i ? '一塊正方形的菜園' : '一面正方形的海報牆') + '，面積是 ' + ex(sq(a, b)) + ' 平方公尺（x 是正數）。', why = '面積是「邊長的平方」：' + ex(sq(a, b)) + '＝' + show(sq(a, b)) + '，邊長是 ' + show(S) + ' 公尺';
        if (!i) return H.Q(hd + '邊長是多少公尺？用 x 表示。', why.replace(/是 ([^是]*) 公尺$/, '是 <b>$1</b> 公尺') + '。', H.ex(S, { suf: '公尺', err: [[li(a * a, b), a * a + 'x² 是 ' + a + 'x 自己乘自己，前面的數也要開根號。', 'facform'], [li(a, b * b), b * b + ' 是 ' + b + ' 的平方，邊長裡放 ' + b + '。', 'facform']] }), { a: a, b: b, n: 1 });
        return H.Q(hd + '沿著四邊圍籬笆，要圍幾公尺？用 x 表示。', why + '。四邊一共 4×(' + show(S) + ')＝<b>' + ex('4(' + S + ')') + '</b> 公尺。', H.ex(simp('4(' + S + ')'), { suf: '公尺', loose: true, err: [[S, '這是一邊的長，要圍四邊。', 'read'], [simp('2(' + S + ')'), '正方形有四邊，要乘 4。', 'read'], [li(4 * a, b), '4 也要乘後面的 ' + b + '。', 'distr']] }), { a: a, b: b, n: 4 });
      } },
      { k: 'wDiff', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var T = i ? 100 : 50, h = i ? H.ri(r, 12, 24) : H.ri(r, 5, 9), p = T / 2 + h, q = T / 2 - h, u = i ? '公分' : '公尺', ans = p * p - q * q; if (i && p % 10 === 0) return null;
        return H.Q((i ? '一張邊長 ' + p + ' 公分的正方形紙板，在角落剪掉一個邊長 ' + q + ' 公分的正方形。剩下的面積' : '一塊邊長 ' + p + ' 公尺的正方形草地，中間有一個邊長 ' + q + ' 公尺的正方形水池。草地扣掉水池，面積') + '是多少平方' + u + '？', '大的面積減小的面積，用平方差比較好算：' + p + '² − ' + q + '²＝(' + p + '＋' + q + ')×(' + p + '−' + q + ')＝' + T + '×' + 2 * h + '＝<b>' + ans + '</b> 平方' + u + '。',
          H.num(ans, { suf: '平方' + u, err: [[4 * h * h, '不是邊長相減再平方；要用兩個面積相減。', 'facform'], [p * p + q * q, '是大的面積「減」小的面積。', 'setup']] }), { p: p, q: q },
          { svg: hole(p, q, !i), setupOpts: [p + '²−' + q + '²', ['(' + p + '−' + q + ')²', 'facform'], [p + '²＋' + q + '²', 'setup']] });
      } },
      { k: 'wInt', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var p = H.ri(r, 22, 36), q = H.ri(r, 8, 15), n = p - q; if (n < 9) return null;
        return H.Q('活動中心的椅子排成 ' + p + ' 排，每排 ' + p + ' 張。別班借走 ' + q + '×' + q + ' 張，剩下的椅子重新排成 ' + n + ' 排，每排一樣多。每排有幾張？', '剩下 ' + p + '² − ' + q + '²＝(' + p + '＋' + q + ')×(' + p + '−' + q + ')＝' + (p + q) + '×' + n + ' 張。排成 ' + n + ' 排，每排 <b>' + (p + q) + '</b> 張。',
          H.num(p + q, { suf: '張', err: [[n, p + '² − ' + q + '² 不是 (' + p + '−' + q + ')²。', 'facform'], [p * p - q * q, '這是剩下的總數，題目問每排幾張。', 'read']] }), { p: p, q: q, n: n },
          { setupOpts: ['(' + p + '²−' + q + '²)÷' + n, ['(' + p + '−' + q + ')²÷' + n, 'facform'], [p + '²−' + q + '²', 'read']] });
      } },
      { k: 'wOdd', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [['奇數', '5 和 7', 8, [16, 3, 5], '7² − 5²＝(7＋5)×(7−5)。兩個奇數差 2，和是中間偶數的 2 倍（12＝2×6）。所以答案＝2×2×偶數，偶數裡還有一個 2', 2, 1], ['偶數', '6 和 8', 4, [8, 3, 5], '8² − 6²＝(8＋6)×(8−6)。兩個偶數差 2，和是中間奇數的 2 倍（14＝2×7）。所以答案＝2×2×奇數', 2, 0], ['3 的倍數', '6 和 9', 9, [6, 4, 5], '9² − 6²＝(9＋6)×(9−6)。兩個數差 3，和也是 3 的倍數。所以答案＝3×（3 的倍數）', 3, 0]]);
        return H.Q('小宇拿兩個相鄰的' + t[0] + '（例如 ' + t[1] + '），用大的平方減小的平方。他換了很多組，發現答案都是同一個數的倍數。是哪一個數？', '平方差＝兩數的和×兩數的差。拿 ' + t[1] + ' 來看：' + t[4] + '，一定是 <b>' + t[2] + '</b> 的倍數。', H.mce(t[2], t[3].map(function (x, j) { return [x, j ? 'facform' : 'calc']; })), { step: t[5], off: t[6] });
      } }
    ],
    lit: [{ id: 'g8a7-L1',
      ctx: { cap: '拼一個正方形', text: '桌上有三種紙板：大正方形（邊長 x 公分）、長條（長 x 公分、寬 1 公分）、小方塊（邊長 1 公分）。小安拿了 1 張大正方形和 16 張長條，想把它們拼成沒有空隙、也不重疊的形狀。', src: '紙板的大小是假設的' },
      qs: [
        { q: '小安把 16 張長條全部排在大正方形的右邊，拼成一個長方形。這個長方形一邊是 x 公分，另一邊是幾公分？用 x 表示。', d: 1, t: 'ex', a: ['x＋16'], suf: '公分', err: [['16x', '長條的寬是 1 公分，16 張排在一起是 16 公分，要用加的。', 'setup'], ['x＋1', '一張長條寬 1 公分，這裡有 16 張。', 'read']], why: '面積是 x² ＋ 16x＝x(x ＋ 16)。一邊是 x，另一邊是 <b>x ＋ 16</b> 公分。', v: {} },
        { q: '他想改成拼「正方形」，所以把長條平分到大正方形的右邊和下面。角落還要補幾個小方塊，才會剛好是正方形？', d: 2, t: 'num', a: H.R(64), suf: '個', err: [[H.R(256), '16 張長條要分成兩邊，一邊只有 8 張。', 'facform'], [H.R(8), '8 是一邊的條數，角落要放 8×8 個。', 'read'], [H.R(16), '角落是正方形，要用一邊的條數自己乘自己。', 'facform']], why: '一邊 16÷2＝8 張長條，角落是 8×8＝<b>64</b> 個。這時面積是 x² ＋ 16x ＋ 64＝(x ＋ 8)²。', v: {} },
        { q: '小宇從第 2 題拼好的正方形拿走 9 個小方塊。剩下的面積，可以寫成哪兩個式子相乘？', d: 3, t: 'ex', need: 'factor', a: ['(x＋11)(x＋5)'], err: [['(x＋5)²', '拿走 9 是減掉 3²，平方差是一個加、一個減。', 'facform'], ['(x＋17)(x−1)', '9 要先寫成 3²，括號裡用 3。', 'facform'], ['(x＋8)²', '這是還沒拿走 9 個的面積。', 'read']], why: '正方形的面積是 (x ＋ 8)²，拿走 9＝3²。用平方差：(x ＋ 8 ＋ 3)(x ＋ 8 − 3)＝<b>(x ＋ 11)(x ＋ 5)</b>。', v: {} }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
