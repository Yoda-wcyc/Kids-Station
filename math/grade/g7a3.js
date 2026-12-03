/* 國一 七上 1-3 整數的乘除與四則運算（C1 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-3；格式 math/grade/G7_FORMAT.md）
   程式題 50（d1 20／d2 20／d3 10）；模板應用題、素養題組歸 A1（g7w-a1.js）。數字全部原創。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };     // 算式裡的負數加括號
  var sg = function (r) { return r() < 0.5 ? -1 : 1; };
  var uniq = function (errs, ans) { var out = []; errs.forEach(function (x) { if (!H.eq(x[0], ans) && !out.some(function (y) { return H.eq(y[0], x[0]); })) out.push(x); }); return out; };
  var W = function (errs) { return errs.map(function (x) { return [x[0], x[2]]; }); };
  var mc3 = function (o) { return o && o.opts.length >= 3 ? o : null; };

  MG.unit({
    id: 'g7a3', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '兩個數相乘：同號得正、異號得負，再把絕對值相乘。',
        ex: '(−3)×(−4)＝<b>12</b>；(−3)×4＝<b>−12</b>；3×(−4)＝<b>−12</b>。',
        why: '看規律：(−3)×2＝−6、(−3)×1＝−3、(−3)×0＝0，每次多 3；再往下 (−3)×(−1) 就是 <b>3</b>，所以負×負得正。' },
      { t: '很多個數連乘：數一數負數有幾個，偶數個得正、奇數個得負。',
        ex: '(−2)×3×(−1)×(−5)：負數有 3 個（奇數），2×3×1×5＝30，所以是 <b>−30</b>。',
        why: '每兩個負數一乘就變成正的，最後只看有沒有剩下一個負號。' },
      { t: '除法是乘法的逆運算；正負號規則跟乘法一樣。0 除以不是 0 的數得 0，除以 0 沒有意義。',
        ex: '(−24)÷(−6)＝<b>4</b>，因為 4×(−6)＝−24。<br>0÷(−5)＝<b>0</b>；(−5)÷0 <b>沒有意義</b>。',
        why: '(−5)÷0 要找一個數乘以 0 會等於 −5，可是任何數乘以 0 都是 0，找不到，所以沒有意義。' },
      { t: '四則運算的順序：先括號（小括號→中括號），再乘除，最後加減；同一級由左到右。',
        ex: '−8＋12÷(−4)×2＝−8＋(−3)×2＝−8＋(−6)＝<b>−14</b>。',
        why: '規定好順序，大家算同一個式子才會得到同一個答案。' },
      { t: '分配律可以簡算：a×(b＋c)＝a×b＋a×c。但除法沒有交換律、結合律。',
        ex: '99×(−7)＝(100−1)×(−7)＝−700＋7＝<b>−693</b>。<br>12÷4＝3，但 4÷12＝[[1/3]]，兩個不一樣。',
        why: '100 好乘，把 99 拆成 100−1，每一項都乘 −7 再相加，就不用直式了。' }
    ],
    // 學頁元件（g7-ui.js，U 包）：🎞️ I 負負得正（規律延伸＋倒帶影片）
    learn: [{ steps: 'I' }],
    gens: [
      // ---------- d1 ----------
      // 乘法：前 3 題 ±2～12 × ±2～12，後 3 題 ±10～30 × ±2～9
      { k: 'mul', d: 1, n: 6, f: function (r, H, i) {
        var a = sg(r) * (i < 3 ? H.ri(r, 2, 12) : H.ri(r, 10, 30)), b = sg(r) * (i < 3 ? H.ri(r, 2, 12) : H.ri(r, 2, 9));
        if (a > 0 && b > 0) return null;
        var ans = a * b, ex = P(a) + '×' + P(b), both = a < 0 && b < 0;
        return H.Q('計算：' + ex + '＝？', (both ? '負×負得正' : '一正一負相乘得負') + '：' + Math.abs(a) + '×' + Math.abs(b) + '＝' + Math.abs(ans) + '，所以 ' + ex + '＝<b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: [[-ans, both ? '兩個負數相乘，負號有 2 個（偶數），結果是正的。' : '只有 1 個負號（奇數），結果是負的。', 'mulsg']] }), { a: a, b: b });
      } },
      // 除法：先選商、除數，再乘出被除數（一定整除）
      { k: 'div', d: 1, n: 6, f: function (r, H) {
        var q = sg(r) * H.ri(r, 1, 20), d = sg(r) * H.ri(r, 2, 12);
        if (q > 0 && d > 0) return null;
        var dd = q * d, ex = P(dd) + '÷' + P(d);
        return H.Q('計算：' + ex + '＝？', '除法是乘法的逆運算：因為 ' + P(q) + '×' + P(d) + '＝' + F(dd) + '，所以 ' + ex + '＝<b>' + F(q) + '</b>（' + ((dd < 0) === (d < 0) ? '同號相除得正' : '異號相除得負') + '）。',
          H.num(q, { neg: true, err: [[-q, '正負號的規則跟乘法一樣：同號得正、異號得負。', 'mulsg']] }), { dd: dd, d: d });
      } },
      // 連乘除的正負號（選擇）
      { k: 'sign', d: 1, n: 4, f: function (r, H, i) {
        var m = 4 + i % 3, xs = [], ops = [], ex = '', neg = 0;
        for (var j = 0; j < m; j++) {
          var x = sg(r) * H.ri(r, 1, 9); xs.push(x); if (x < 0) neg++;
          if (j) { var op = i >= 2 && r() < 0.4 ? '÷' : '×'; ops.push(op); ex += op; }
          ex += P(x);
        }
        if (neg < 2) return null;
        var ans = neg % 2 ? '負數' : '正數';
        return H.Q('不用算出答案：' + ex + ' 的結果是正數、負數，還是 0？', '數一數負數有 ' + neg + ' 個，是' + (neg % 2 ? '奇' : '偶') + '數個，所以結果是<b>' + ans + '</b>（' + (ops.indexOf('÷') >= 0 ? '除法的正負號規則跟乘法一樣；' : '') + '沒有 0，結果不會是 0）。',
          mc3(H.mce(ans, [[neg % 2 ? '正數' : '負數', 'mulsg'], ['0', 'read']])), { xs: xs, ops: ops });
      } },
      // 0 的乘除（選擇）
      { k: 'zero', d: 1, n: 4, f: function (r, H, i) {
        var a = -H.ri(r, 2, 15), b = sg(r) * H.ri(r, 2, 9), c = sg(r) * H.ri(r, 2, 9), A = P(a);
        if (i === 0) return H.Q('計算：0÷' + A + '＝？', '0 除以任何不是 0 的數，答案都是 <b>0</b>（因為 0×' + A + '＝0）。',
          mc3(H.mce(0, [['沒有意義', 'div0'], [a, 'div0'], [1, 'calc']])), { kind: 'val', ex: '0÷' + A });
        if (i === 1) return H.Q('下面哪一個算式「沒有意義」？', '除以 0 沒有意義：找不到一個數乘以 0 會等於 ' + F(a) + '。0 除以 ' + A + '、乘以 0 都是 0，都算得出來。',
          mc3(H.mce(A + '÷0', [['0÷' + A, 'div0'], [A + '×0', 'div0'], ['0×' + A, 'div0']])), { kind: 'undef' });
        if (i === 2) { var ex = P(b) + '×' + A + '×0×' + P(c); return H.Q('計算：' + ex + '＝？', '連乘裡只要有一個 0，乘積就是 <b>0</b>。', mc3(H.mce(0, [[a * b * c, 'read'], ['沒有意義', 'div0'], [a * b, 'read']])), { kind: 'val', ex: ex }); }
        return H.Q('下面哪一個算式的結果是 0？', '0÷' + A + '＝<b>0</b>；' + A + '÷0 沒有意義；' + A + '÷' + A + '＝1；' + A + '÷' + P(-a) + '＝−1。',
          mc3(H.mce('0÷' + A, [[A + '÷0', 'div0'], [A + '÷' + A, 'calc'], [A + '÷' + P(-a), 'mulsg']])), { kind: 'zero' });
      } },
      // ---------- d2 ----------
      // 四則混合（含括號），|答| ≤ 200
      { k: 'mix', d: 2, n: 10, f: function (r, H, i) {
        var t = i % 5, ex, why, ans, errs, a, b, c, d, k, s;
        if (t === 0) {
          a = sg(r) * H.ri(r, 1, 30); b = sg(r) * H.ri(r, 2, 9); c = sg(r) * H.ri(r, 2, 9); if (b > 0 && c > 0) return null; ans = a + b * c;
          ex = F(a) + '＋' + P(b) + '×' + P(c);
          why = '先乘後加：' + P(b) + '×' + P(c) + '＝' + F(b * c) + '，' + F(a) + '＋' + P(b * c) + '＝<b>' + F(ans) + '</b>。';
          errs = [[(a + b) * c, '要先乘除、後加減，不能由左到右算。', 'order'], [a - b * c, '乘出來的正負號錯了。', 'mulsg']];
        } else if (t === 1) {
          c = sg(r) * H.ri(r, 2, 9); k = sg(r) * H.ri(r, 2, 9); b = c * k; a = sg(r) * H.ri(r, 1, 30); ans = a - k;
          ex = F(a) + '−' + P(b) + '÷' + P(c);
          why = '先除後減：' + P(b) + '÷' + P(c) + '＝' + F(k) + '，' + F(a) + '−' + P(k) + '＝<b>' + F(ans) + '</b>。';
          errs = [[H.div(a - b, c), '要先除、後減，不能由左到右算。', 'order'], [a + k, '除出來的正負號錯了。', 'mulsg']];
        } else if (t === 2) {
          a = sg(r) * H.ri(r, 2, 9); b = sg(r) * H.ri(r, 1, 15); c = sg(r) * H.ri(r, 1, 15); if (b === c) return null; ans = a * (b - c);
          ex = P(a) + '×(' + F(b) + '−' + P(c) + ')';
          why = '先算括號：' + F(b) + '−' + P(c) + '＝' + F(b - c) + '，' + P(a) + '×' + P(b - c) + '＝<b>' + F(ans) + '</b>。';
          errs = [[a * b - c, '括號外的 ' + P(a) + ' 要乘括號裡的每一項。', 'distr'], [-ans, '乘出來的正負號錯了。', 'mulsg']];
        } else if (t === 3) {
          c = sg(r) * H.ri(r, 2, 6); k = sg(r) * H.ri(r, 1, 8); s = c * k; a = sg(r) * H.ri(r, 1, 20); b = s - a; d = sg(r) * H.ri(r, 2, 5); if (!b) return null; ans = k * d;
          ex = '(' + F(a) + '＋' + P(b) + ')÷' + P(c) + '×' + P(d);
          why = '先算括號：' + F(a) + '＋' + P(b) + '＝' + F(s) + '；乘除由左到右：' + P(s) + '÷' + P(c) + '＝' + F(k) + '，' + P(k) + '×' + P(d) + '＝<b>' + F(ans) + '</b>。';
          errs = [[H.div(s, c * d), '乘除是同一級，要由左到右，不能先算後面的乘法。', 'order'], [-ans, '正負號錯了。', 'mulsg']];
        } else {
          b = sg(r) * H.ri(r, 2, 6); c = sg(r) * H.ri(r, 1, 12); d = sg(r) * H.ri(r, 1, 12); a = sg(r) * H.ri(r, 1, 30); if (!(c + d)) return null; ans = a - b * (c + d);
          ex = F(a) + '−' + P(b) + '×(' + F(c) + '＋' + P(d) + ')';
          why = '先括號、再乘、最後減：' + F(c) + '＋' + P(d) + '＝' + F(c + d) + '，' + P(b) + '×' + P(c + d) + '＝' + F(b * (c + d)) + '，' + F(a) + '−' + P(b * (c + d)) + '＝<b>' + F(ans) + '</b>。';
          errs = [[(a - b) * (c + d), '要先乘、後減，不能由左到右算。', 'order'], [a - b * c + d, '括號外的 ' + P(b) + ' 要乘括號裡的每一項。', 'distr']];
        }
        if (Math.abs(ans) > 200) return null;
        errs = uniq(errs, ans); if (!errs.length) return null;
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: errs }), { ex: ex });
      } },
      // 分配律、交換結合簡算；奇數題選擇
      { k: 'distr', d: 2, n: 10, f: function (r, H, i) {
        var t = Math.floor(i / 2), ex, why, ans, errs, a, b, c, k;
        if (t <= 1) {
          k = H.ri(r, 1, 3) * (t ? 1 : -1); a = -H.ri(r, 3, 19); b = 100 + k; ans = b * a; ex = b + '×' + P(a);
          var o = k < 0 ? '−' : '＋', K = Math.abs(k);
          why = ex + '＝(100' + o + K + ')×' + P(a) + '＝100×' + P(a) + o + K + '×' + P(a) + '＝' + F(100 * a) + (k * a < 0 ? '−' : '＋') + Math.abs(k * a) + '＝<b>' + F(ans) + '</b>。';
          errs = [[100 * a + k, '拆成 (100' + o + K + ')×' + P(a) + ' 時，' + K + ' 也要乘 ' + P(a) + '。', 'distr'], [-ans, '一正一負相乘得負。', 'mulsg']];
        } else if (t === 2) {
          var pr = H.pick(r, [[-25, 4], [25, -4], [-125, 8]]); b = sg(r) * H.ri(r, 3, 19); ans = pr[0] * pr[1] * b;
          ex = r() < 0.5 ? P(pr[0]) + '×' + P(b) + '×' + P(pr[1]) : P(pr[1]) + '×' + P(b) + '×' + P(pr[0]);
          why = '乘法可以交換、結合：先算 ' + P(pr[0]) + '×' + P(pr[1]) + '＝' + F(pr[0] * pr[1]) + '，再乘 ' + P(b) + '，得 <b>' + F(ans) + '</b>。';
          errs = [[-ans, '數一數負號有幾個：奇數個得負、偶數個得正。', 'mulsg'], [ans / 10, '少乘了一個 0。', 'calc'], [-ans / 10, '少乘一個 0，正負號也錯了。', 'mulsg']];
        } else if (t === 3) {
          a = -H.ri(r, 2, 15); b = H.ri(r, 11, 89); c = 100 - b; if (b % 10 === 0) return null; ans = 100 * a;
          ex = P(a) + '×' + b + '＋' + P(a) + '×' + c;
          why = '兩項都有 ' + P(a) + '，用分配律提出來：' + P(a) + '×(' + b + '＋' + c + ')＝' + P(a) + '×100＝<b>' + F(ans) + '</b>。';
          errs = [[-ans, '一正一負相乘得負。', 'mulsg'], [a * b + c, '提出 ' + P(a) + ' 以後，' + c + ' 也在括號裡，要一起乘 ' + P(a) + '。', 'distr'], [10 * a, b + '＋' + c + ' 是 100，不是 10。', 'calc']];
        } else {
          a = -H.ri(r, 2, 15); c = H.ri(r, 11, 79); b = c + 10; ans = 10 * a;
          ex = P(a) + '×' + b + '−' + P(a) + '×' + c;
          why = '兩項都有 ' + P(a) + '，用分配律提出來：' + P(a) + '×(' + b + '−' + c + ')＝' + P(a) + '×10＝<b>' + F(ans) + '</b>。';
          errs = [[-ans, '一正一負相乘得負。', 'mulsg'], [a * b - c, '提出 ' + P(a) + ' 以後，' + c + ' 也要乘 ' + P(a) + '。', 'distr'], [a * (b + c), '中間是減號，提出來後括號裡是 ' + b + '−' + c + '。', 'paren']];
        }
        errs = uniq(errs, ans);
        if (i % 2) return H.Q('用簡便的方法算 ' + ex + '，結果是哪一個？', why, mc3(H.mce(ans, W(errs))), { ex: ex });
        return H.Q('用分配律或交換、結合律簡算：' + ex + '＝？', why, H.num(ans, { neg: true, err: errs }), { ex: ex });
      } },
      // ---------- d3 ----------
      // 5～6 個運算、含中括號；中間每一步都是整數
      { k: 'long', d: 3, n: 5, f: function (r, H, i) {
        var ex, why, ans, errs, a, b, c, d, e, f, k;
        if (i % 2 === 0) {
          b = sg(r) * H.ri(r, 2, 5); c = sg(r) * H.ri(r, 1, 9); d = sg(r) * H.ri(r, 1, 9); if (c === d) return null;
          var inner = b * (c - d), qq = sg(r) * H.ri(r, 1, 12); e = sg(r) * H.ri(r, 2, 6); a = qq * e + inner; f = sg(r) * H.ri(r, 1, 20);
          if (!a || Math.abs(a) > 60) return null;
          ans = qq + f;
          ex = '[' + F(a) + '−' + P(b) + '×(' + F(c) + '−' + P(d) + ')]÷' + P(e) + '＋' + P(f);
          why = '小括號：' + F(c) + '−' + P(d) + '＝' + F(c - d) + '；中括號裡先乘：' + P(b) + '×' + P(c - d) + '＝' + F(inner) + '，' + F(a) + '−' + P(inner) + '＝' + F(a - inner) + '；再除：' + P(a - inner) + '÷' + P(e) + '＝' + F(qq) + '；最後 ' + F(qq) + '＋' + P(f) + '＝<b>' + F(ans) + '</b>。';
          errs = [[H.add(H.div((a - b) * (c - d), e), f), '中括號裡要先乘、再減，不能由左到右。', 'order'], [H.add(H.div(a + inner, e), f), '減去 ' + P(inner) + ' 時正負號錯了。', inner < 0 ? 'subng' : 'calc']];
        } else {
          e = sg(r) * H.ri(r, 2, 5); k = sg(r) * H.ri(r, 1, 6); c = sg(r) * H.ri(r, 1, 15); d = k * e - c; b = sg(r) * H.ri(r, 1, 12); a = sg(r) * H.ri(r, 2, 6); f = sg(r) * H.ri(r, 1, 20);
          if (!d || b === k) return null;
          ans = a * (b - k) - f;
          ex = P(a) + '×[' + F(b) + '−(' + F(c) + '＋' + P(d) + ')÷' + P(e) + ']−' + P(f);
          why = '小括號：' + F(c) + '＋' + P(d) + '＝' + F(k * e) + '；中括號裡先除：' + P(k * e) + '÷' + P(e) + '＝' + F(k) + '，' + F(b) + '−' + P(k) + '＝' + F(b - k) + '；再乘：' + P(a) + '×' + P(b - k) + '＝' + F(a * (b - k)) + '；最後 ' + F(a * (b - k)) + '−' + P(f) + '＝<b>' + F(ans) + '</b>。';
          errs = [[a * b - k - f, '中括號外的 ' + P(a) + ' 要乘括號裡的每一項。', 'distr'], [H.sub(H.mul(a, H.div(b - k * e, e)), f), '中括號裡要先除、再減，不能由左到右。', 'order']];
        }
        if (Math.abs(ans) > 200) return null;
        errs = uniq(errs, ans); if (!errs.length) return null;
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: errs }), { ex: ex });
      } },
      // 哪個等式不成立（除法、減法沒有交換律、結合律）
      { k: 'law', d: 3, n: 5, f: function (r, H, i) {
        var a = sg(r) * H.ri(r, 2, 15), b = sg(r) * H.ri(r, 2, 15), c = sg(r) * H.ri(r, 2, 9);
        var C = sg(r) * H.ri(r, 2, 3), B = C * sg(r) * H.ri(r, 2, 3), A = B * C * sg(r) * H.ri(r, 1, 3);
        if (Math.abs(a) === Math.abs(b)) return null;
        var trues = H.shuffle([
          P(a) + '＋' + P(b) + '＝' + P(b) + '＋' + P(a),
          P(a) + '×' + P(b) + '＝' + P(b) + '×' + P(a),
          '[' + P(a) + '×' + P(b) + ']×' + P(c) + '＝' + P(a) + '×[' + P(b) + '×' + P(c) + ']',
          '[' + P(a) + '＋' + P(b) + ']＋' + P(c) + '＝' + P(a) + '＋[' + P(b) + '＋' + P(c) + ']',
          P(a) + '×[' + P(b) + '＋' + P(c) + ']＝' + P(a) + '×' + P(b) + '＋' + P(a) + '×' + P(c)], r);
        var fs = [[P(A) + '÷' + P(B) + '＝' + P(B) + '÷' + P(A), H.div(A, B), H.div(B, A), '除法沒有交換律'],
          ['[' + P(A) + '÷' + P(B) + ']÷' + P(C) + '＝' + P(A) + '÷[' + P(B) + '÷' + P(C) + ']', H.div(H.div(A, B), C), H.div(A, H.div(B, C)), '除法沒有結合律'],
          [P(a) + '−' + P(b) + '＝' + P(b) + '−' + P(a), a - b, b - a, '減法沒有交換律']][i % 3];
        return H.Q('下面哪一個等式「不成立」（左右兩邊算出來不一樣）？', fs[3] + '：' + fs[0] + ' 的左邊＝' + F(fs[1]) + '，右邊＝' + F(fs[2]) + '，不一樣。其他三個是加法、乘法的交換律、結合律或分配律，一定成立。',
          mc3(H.mce(fs[0], trues.slice(0, 3).map(function (s) { return [s, 'calc']; }))), { kind: i % 3 });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
