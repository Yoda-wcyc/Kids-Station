/* 國二 八上 3-2 利用十字交乘法因式分解（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：x²＋bx＋c、ax²＋bx＋c（整數係數）、先提公因數再十字、選方法。不考：兩個文字、分數係數、解方程式。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。 */
(function (MG) {
  'use strict';
  var H = MG.H, simp = H.simp, show = H.exShow, abs = Math.abs;
  var m = function (n) { return String(n).replace('-', '−'); };
  var pn = function (n) { return n < 0 ? '(' + m(n) + ')' : m(n); };                       // 負數加括號
  var cx = function (n, s) { return (abs(n) === 1 ? (n < 0 ? '−' : '') : m(n)) + s; };      // 係數 1 不寫
  var tl = function (n, s) { return (n < 0 ? ' − ' : ' ＋ ') + abs(n) + (s || ''); };       // 接在後面的一項
  var li = function (a, b) { return simp(a + 'x＋(' + b + ')'); };                          // ax＋b
  var fa = function (a, p, c, q) { return '(' + li(a, p) + ')(' + li(c, q) + ')'; };        // (ax＋p)(cx＋q)
  var ex = function (s) { return show(simp(s)); };
  // 動畫 CI、重點卡、學頁、題組用過的式子，題目不再出
  var NO = ['x²＋7x＋12', 'x²−x−12', '2x²＋7x＋3', 'x²＋9x＋20', 'x²＋2x−15', '3x²＋11x＋6', 'x²＋8x＋15', 'x²−9x＋14', 'x²−3x−10', '2x²＋9x＋10', 'x²−5x−14', 'x²−2x−24', '3x²−10x−8', 'x²＋10x＋16', '2x²＋11x＋12', 'x²−10x＋21'].map(simp);
  var used = function (s) { return NO.indexOf(simp(s)) >= 0; };
  // 另一組乘起來一樣、加起來不一樣的數（正負號的樣子照原來的）；沒有就回 null
  function alt(p, q) {
    var c = abs(p * q), lo = Math.min(abs(p), abs(q)), best = 0, d;
    for (d = 1; d * d <= c; d++) if (c % d === 0 && d !== lo && (!best || abs(d - lo) < abs(best - lo))) best = d;
    if (!best) return null; d = c / best; return abs(p) < abs(q) ? [p < 0 ? -best : best, q < 0 ? -d : d] : [p < 0 ? -d : d, q < 0 ? -best : best];
  }
  var altNote = function (o, b) { return m(o[0]) + ' 和 ' + m(o[1]) + ' 相乘是對的，相加卻是 ' + m(o[0] + o[1]) + '，不是 ' + m(b) + '。'; };
  var two = function (p, q) { return pn(p) + '×' + pn(q) + '＝' + m(p * q) + '、' + m(p) + '＋' + pn(q) + '＝' + m(p + q); };
  // 十字：左邊、右邊各兩個，t＝[左上×右下, 左下×右上, 相加]
  function cross(l, r, t, label) {
    var L = function (x1, y1, x2, y2, c) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="3"/>'; }, R = '#d9480f', B = '#1864ab', b = L(66, 32, 124, 84, R) + L(66, 84, 124, 32, B);
    [0, 1].forEach(function (i) { b += H.txt(42, 34 + i * 56, l[i], { fs: 18 }) + H.txt(148, 34 + i * 56, r[i], { fs: 18 }); });
    if (t) b += H.txt(226, 34, t[0], { c: R }) + H.txt(226, 62, t[1], { c: B }) + '<line x1="186" y1="72" x2="266" y2="72" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(226, 94, t[2]);
    return H.svg(t ? 280 : 190, 106, b, label);
  }

  MG.unit({
    id: 'g8a8', pending: '待課本核對', e0: 'crossm', keys: 'x',
    cards: [
      { t: 'x²＋bx＋c：找兩個數，相乘是 c、相加是 b。',
        ex: 'x²＋8x＋15：3×5＝15、3＋5＝8，所以是 <b>(x＋3)(x＋5)</b>。',
        why: '(x＋p)(x＋q) 乘開是 x²＋(p＋q)x＋pq。中間是兩數的和，後面是兩數的積，倒過來找就對了。' },
      { t: '常數是正的：兩個數同號，跟一次項的正負號一樣。',
        ex: 'x²−9x＋14：(−2)×(−7)＝14、−2−7＝−9，所以是 <b>(x−2)(x−7)</b>。',
        why: '兩個負數相乘是正的，相加還是負的。所以看到「後面正、中間負」，兩個都用減。' },
      { t: '常數是負的：兩個數一正一負；不看正負號時比較大的那個數，跟一次項同號。',
        ex: 'x²−3x−10：2×(−5)＝−10、2−5＝−3，所以是 <b>(x＋2)(x−5)</b>。',
        why: '一正一負相加會抵消，剩下的正負號由比較大的那個決定。放反了，中間就會變成 ＋3x。' },
      { t: 'x² 前面不是 1：寫成十字，交叉相乘再相加，要等於中間那一項。',
        ex: '2x²＋9x＋10：左邊 2x、x，右邊 5、2，4x＋5x＝9x，對了。橫著讀：<b>(2x＋5)(x＋2)</b>。',
        why: '右邊上下對調，就變成 10x＋2x＝12x，不對。所以每試一次都要把中間那一項加出來看。',
        svg: cross(['2x', 'x'], ['5', '2'], ['2x×2＝4x', 'x×5＝5x', '共 9x'], '2x 和 x 在左邊，5 和 2 在右邊，交叉相乘是 4x 和 5x') },
      { t: '有公因數要先提，數字變小才好找。',
        ex: '3x²−15x−42＝3(x²−5x−14)＝<b>3(x＋2)(x−7)</b>。',
        why: '不先提的話，要試的數很多，最後括號裡也還有 3 可以提。提出來的 3 要留在前面。' },
      { t: '選方法的順序：先提公因數，再看公式，最後用十字交乘。',
        ex: '4x²−36：先提 4，剩 x²−9 是平方差。<br>x²−10x＋25：完全平方。<br>x²−10x＋21：兩個公式都不能用，<b>用十字交乘</b>。',
        why: '公式一看就能寫，十字要一組一組試，所以放在最後。' }
    ],
    learn: [
      { steps: 'A', title: '先決定正負號，再找數字', k: ['pos', 'negb', 'negc'], frames: [
        { t: '把 x²−2x−24 因式分解。要找兩個數：相乘是 −24、相加是 −2。', m: 'x²−2x−24' },
        { t: '相乘是負的，兩個數一正一負。相加是 −2，所以比較大的那個是負的。', m: '(x＋□)(x−□)' },
        { t: '24 可以拆成 1×24、2×12、3×8、4×6。大的減小的要是 2，只有 4 和 6。', m: '4×(−6)＝−24，4−6＝−2' },
        { t: '填進去，再把中間那一項加出來檢查：−6x＋4x＝−2x，對了。', m: 'x²−2x−24＝(x＋4)(x−6)' }] },
      { steps: 'B', title: '十字交乘：不對就換位置', k: ['lead'], frames: [
        { t: '把 3x²−10x−8 因式分解。3x² 拆成 3x 和 x，放左邊。', m: '3x²−10x−8', svg: cross(['3x', 'x'], ['？', '？'], null, '左邊 3x 和 x，右邊還不知道') },
        { t: '−8 先試 −4 和 2。交叉相乘：3x×2＝6x、x×(−4)＝−4x，加起來是 2x，不對。', m: '6x−4x＝2x', svg: cross(['3x', 'x'], ['−4', '2'], ['6x', '−4x', '共 2x'], '交叉相乘是 6x 和 −4x，共 2x') },
        { t: '右邊上下對調再試：3x×(−4)＝−12x、x×2＝2x，加起來是 −10x，對了。', m: '−12x＋2x＝−10x', svg: cross(['3x', 'x'], ['2', '−4'], ['−12x', '2x', '共 −10x'], '交叉相乘是 −12x 和 2x，共 −10x') },
        { t: '橫著讀：上面一排是 3x＋2，下面一排是 x−4。', m: '3x²−10x−8＝(3x＋2)(x−4)' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'pq', d: 1, n: 4, f: function (r, H, i) {
        var p = H.ri(r, 2, 6), q = H.ri(r, 3, 9); if (i === 2) { p = -p; q = -q; } else if (i === 3) { if (r() < 0.5) p = -p; else q = -q; } if (abs(p) >= abs(q)) return null;
        var o = alt(p, q), b = p + q; if (!o || used(fa(1, p, 1, q))) return null;
        return H.Q('哪兩個整數相乘是 ' + m(p * q) + '、相加是 ' + m(b) + '？', (i < 2 ? '相乘、相加都是正的，兩個數都是正的。' : i === 2 ? '相乘是正的、相加是負的，兩個數都是負的。' : '相乘是負的，兩個數一正一負。') + '把 ' + abs(p * q) + ' 拆成兩數相乘，一組一組試：' + two(p, q) + '，所以是 <b>' + m(p) + ' 和 ' + m(q) + '</b>。',
          H.ex([m(p), m(q)], { any: true, join: '和', as: m(p) + ' 和 ' + m(q), keys: ' ', err: [[o.map(m), altNote(o, b), 'crossm'], [[m(-p), m(-q)], '相加會變成 ' + m(-b) + '，正負號要再檢查。', 'facsgn']] }), { c: p * q, b: b });
      } },
      { k: 'pos', d: 1, n: 6, f: function (r, H, i) {
        var p = i < 2 ? H.ri(r, 1, 3) : H.ri(r, 2, 6), q = i < 2 ? H.ri(r, 2, 7) : H.ri(r, 4, 9), A = simp(fa(1, p, 1, q)), o = alt(p, q), b = p + q; if (p >= q || used(A)) return null;
        var err = [[fa(1, -p, 1, -q), '這樣乘開，中間會變成 −' + b + 'x。', 'facsgn']]; if (o) err.unshift([fa(1, o[0], 1, o[1]), altNote(o, b), 'crossm']); if (p > 1) err.push([fa(1, b, 1, p * q), '不是把 ' + b + ' 和 ' + p * q + ' 直接抄進去，要找相乘是 ' + p * q + '、相加是 ' + b + ' 的兩個數。', 'crossm']);
        return H.Q('把 ' + show(A) + ' 因式分解。', '找兩個數，相乘是 ' + p * q + '、相加是 ' + b + '：' + two(p, q) + '，所以是 <b>' + show(fa(1, p, 1, q)) + '</b>。', H.ex(fa(1, p, 1, q), { need: 'factor', err: err }), { A: A });
      } },
      { k: 'negb', d: 1, n: 5, f: function (r, H) {
        var p = -H.ri(r, 1, 6), q = -H.ri(r, 3, 9), A = simp(fa(1, p, 1, q)), o = alt(p, q), b = p + q; if (p <= q || used(A)) return null;
        var err = [[fa(1, -p, 1, -q), '這樣乘開，中間會變成 ＋' + -b + 'x。', 'facsgn']]; if (o) err.push([fa(1, o[0], 1, o[1]), altNote(o, b), 'crossm']);
        return H.Q('把 ' + show(A) + ' 因式分解。', '相乘是正的 ' + p * q + '、相加是負的 ' + m(b) + '，兩個數都是負的：' + two(p, q) + '，所以是 <b>' + show(fa(1, p, 1, q)) + '</b>。', H.ex(fa(1, p, 1, q), { need: 'factor', err: err }), { A: A });
      } },
      { k: 'chk', d: 1, n: 4, f: function (r, H, i) {
        var s = i > 1 ? -1 : 1, p = s * (i % 2 ? H.ri(r, 4, 6) : H.ri(r, 2, 3)), q = s * H.ri(r, 4, 9), A = simp(fa(1, p, 1, q)), c = p * q, b = p + q, w = [], d; if (abs(p) >= abs(q) || used(A)) return null;
        var W = function (x, y) { return m(x) + ' 和 ' + m(y); };
        for (d = 1; d * d <= c; d++) if (c % d === 0 && d !== abs(p)) w.push([W(s * d, s * c / d), 'crossm']);
        if (w.length < 2) return null; w = H.shuffle(w, r).slice(0, 2); w.push([W(p + s, q - s), 'crossm'], [W(-p, -q), 'facsgn']); if (p + s === q || p + s === q - s) return null;
        return H.Q('用十字交乘把 ' + show(A) + ' 因式分解，左邊放 x 和 x。右邊的兩個「？」要放哪兩個數？', '右邊的兩個數，相乘要是 ' + c + '、相加要是 ' + m(b) + '：' + two(p, q) + '。答案是 <b>' + W(p, q) + '</b>，寫成 ' + show(fa(1, p, 1, q)) + '。', H.mce(W(p, q), w), { A: A, c: c, b: b }, { svg: cross(['x', 'x'], ['？', '？'], null, '十字：左邊 x 和 x，右邊兩個問號') });
      } },
      // ---------- d2 ----------
      { k: 'negc', d: 2, n: 7, f: function (r, H, i) {
        var s = i % 2 ? 1 : -1, p = -s * H.ri(r, 1, 7), q = s * H.ri(r, 3, i < 4 ? 9 : 12), A = simp(fa(1, p, 1, q)), o = alt(p, q), b = p + q; if (abs(p) >= abs(q) || used(A) || !o) return null;
        return H.Q('把 ' + show(A) + ' 因式分解。', '相乘是 ' + m(p * q) + '，兩個數一正一負；相加是 ' + m(b) + '，所以比較大的 ' + abs(q) + ' 是' + (s > 0 ? '正' : '負') + '的：' + two(p, q) + '，所以是 <b>' + show(fa(1, p, 1, q)) + '</b>。',
          H.ex(fa(1, p, 1, q), { need: 'factor', err: [[fa(1, -p, 1, -q), '正負放反了，這樣中間會變成 ' + cx(-b, 'x') + '。', 'facsgn'], [fa(1, o[0], 1, o[1]), altNote(o, b), 'crossm']] }), { A: A });
      } },
      { k: 'lead', d: 2, n: 8, f: function (r, H, i) {
        var a = i < 6 ? H.ri(r, 2, 5) : H.pick(r, [2, 3, 4]), c = i < 6 ? 1 : H.pick(r, [2, 3]), S = [[1, 1], [1, 1], [-1, -1], [-1, 1], [1, -1], [-1, 1], [1, 1], [1, -1]][i], M = i < 6 ? 7 : 5, p = S[0] * H.ri(r, 1, M), q = S[1] * H.ri(r, 1, M);
        var x = a * q, y = c * p, b = x + y; if (a <= c || abs(p) === abs(q) || !b || H.gcd(a, abs(p)) !== 1 || H.gcd(c, abs(q)) !== 1) return null;
        var A = simp(fa(a, p, c, q)), ans = fa(a, p, c, q), C = cx(c, 'x'); if (used(A)) return null;
        return H.Q('把 ' + show(A) + ' 因式分解。', '左邊放 ' + a + 'x 和 ' + C + '，右邊放 ' + m(p) + ' 和 ' + m(q) + '。交叉相乘：' + a + 'x×' + pn(q) + '＝' + cx(x, 'x') + '、' + C + '×' + pn(p) + '＝' + cx(y, 'x') + '，加起來是 ' + cx(b, 'x') + '，對了。橫著讀：<b>' + show(ans) + '</b>。',
          H.ex(ans, { need: 'factor', err: [[fa(a, q, c, p), '右邊的兩個數上下放反了，中間會變成 ' + (a * p + c * q ? cx(a * p + c * q, 'x') : '0') + '。', 'crossm'], [fa(a, -p, c, -q), '正負號反了，中間會變成 ' + cx(-b, 'x') + '。', 'facsgn']] }), { A: A });
      } },
      { k: 'sgn', d: 2, n: 4, f: function (r, H, i) {
        var a = i === 3 ? H.pick(r, [2, 3]) : 1, S = [[1, -1], [-1, -1], [-1, 1], H.pick(r, [[1, -1], [-1, 1]])][i], p = H.ri(r, 2, 8), q = H.ri(r, 3, 9), P = S[0] * p, Q = S[1] * q, b = a * Q + P; if (p === q || !b || H.gcd(a, p) !== 1 || a === 1 && p > q) return null;
        var A = simp(fa(a, P, 1, Q)), F = function (u, v) { return fa(a, u * p, 1, v * q); }; if (used(A)) return null;
        return H.Q('已知 ' + show(A) + '＝(' + cx(a, 'x') + ' □ ' + p + ')(x □ ' + q + ')，□ 裡是加號或減號。哪一個對？', (P * Q > 0 ? '常數是正的，兩個符號一樣；中間是負的，所以都是減。' : '常數是負的，兩個符號一個加、一個減。') + '檢查中間那一項：' + cx(a * Q, 'x') + (P < 0 ? ' − ' : ' ＋ ') + p + 'x＝' + cx(b, 'x') + '，所以是 <b>' + show(F(S[0], S[1])) + '</b>。',
          H.mce(F(S[0], S[1]), [[-S[0], -S[1]], [S[0], -S[1]], [-S[0], S[1]]].map(function (x) { return [F(x[0], x[1]), 'facsgn']; }), show), { A: A });
      } },
      // ---------- d3 ----------
      { k: 'gcfc', d: 3, n: 4, f: function (r, H, i) {
        var k = i === 2 ? -1 : H.pick(r, [[2, 5], [3, 4], [1], [2, 3]][i]), a = i === 3 ? H.pick(r, [2, 3]) : 1, p = H.ri(r, 1, 6), q = H.ri(r, 2, 8); if (i === 1) p = -p; if (i > 1) q = -q;
        var b = a * q + p, I = simp(fa(a, p, 1, q)), K = k < 0 ? '−' : k, ans = K + fa(a, p, 1, q), A = simp(ans); if (abs(p) === abs(q) || !b || H.gcd(a, abs(p)) !== 1 || used(I)) return null;
        return H.Q('把 ' + show(A) + ' 因式分解，要分解到不能再分解。', (k < 0 ? '第一項是負的，先提負號' : '三項都是 ' + k + ' 的倍數，先提 ' + k) + '：' + K + '(' + show(I) + ')。再用十字交乘，中間 ' + cx(a * q, 'x') + (p < 0 ? ' − ' : ' ＋ ') + cx(abs(p), 'x') + '＝' + cx(b, 'x') + '，所以是 <b>' + show(ans) + '</b>。',
          H.ex(ans, { need: 'factor', err: [[fa(a, p, 1, q), '提出來的' + (k < 0 ? '負號' : ' ' + k + ' ') + '要留在最前面，不能丟掉。', k < 0 ? 'facsgn' : 'facgcf'], [K + fa(a, -p, 1, -q), k < 0 ? '提出負號，括號裡每一項都要變號，中間那一項也要。' : '正負號反了，括號裡的中間那一項會變成 ' + cx(-b, 'x') + '。', 'facsgn']] }), { A: A });
      } },
      { k: 'par', d: 3, n: 3, f: function (r, H, i) {
        var p = H.ri(r, 2, 7) * H.pick(r, [1, -1]), q = H.ri(r, 2, 9) * (i ? -1 : 1) * (p < 0 ? -1 : 1), a = i === 2 ? H.pick(r, [2, 3]) : 1, b, c = p * q, F = show(li(1, p)); if (i === 0 && r() < 0.5) q = -q; c = p * q; b = a * p + q; if (abs(p) === abs(q) || abs(b) < 2 || used(fa(a, q, 1, p)) || H.gcd(a, abs(q)) !== 1) return null;
        if (!i) return H.Q('x²' + tl(b, 'x') + ' ＋ k 有一個因式是 ' + F + '。k 是多少？', '設另一個因式是 x ＋ □。兩個數相加是 ' + m(b) + '，所以 □＝' + m(b) + ' − ' + pn(p) + '＝' + m(q) + '。k 是兩個數相乘：' + pn(p) + '×' + pn(q) + '＝<b>' + m(c) + '</b>。',
          H.num(c, { neg: true, err: [[q, '這是另一個因式裡的數，k 要把兩個數相乘。', 'setx'], [-c, '再看一次正負號：' + pn(p) + '×' + pn(q) + '。', 'facsgn'], [p * b, m(b) + ' 是兩個數的和，要先減掉 ' + pn(p) + '，才是另一個數。', 'crossm']] }), { a: 1, p: p, b: b });
        return H.Q((a > 1 ? a : '') + 'x² ＋ mx' + tl(c) + ' 有一個因式是 ' + F + '。m 是多少？', '設另一個因式是 ' + cx(a, 'x') + ' ＋ □。兩個數相乘是 ' + m(c) + '，所以 □＝' + m(c) + '÷' + pn(p) + '＝' + m(q) + '。' + (a > 1 ? '交叉相乘再相加：' + a + '×' + pn(p) + ' ＋ ' + pn(q) : 'm 是兩個數相加：' + m(p) + ' ＋ ' + pn(q)) + '＝<b>' + m(b) + '</b>。',
          H.num(b, { neg: true, err: [a > 1 ? [p + q, 'x² 前面是 ' + a + '，' + m(p) + ' 要先乘 ' + a + ' 再加。', 'crossm'] : [q, '這是另一個因式裡的數，m 要把兩個數相加。', 'setx'], [-b, '再看一次正負號，因式是 ' + F + '。', 'facsgn']] }), { a: a, p: p, c: c });
      } },
      { k: 'how', d: 3, n: 3, f: function (r, H, i) {
        var T = { D: '有公因數，提出後是平方差', F: '有公因數，提出後是完全平方', X: '有公因數，提出後不能直接用公式', N: '沒有公因數，而且不能直接用公式' }, k = H.ri(r, 2, 5), p = H.ri(r, 2, 6), q = H.ri(r, 3, 9), t = ['D', H.pick(r, ['F', 'X']), 'N'][i], s = H.pick(r, [1, -1]); if (p >= q) return null;
        if (t === 'N') k = 1; var ans = t === 'D' ? fa(1, q, 1, -q) : t === 'F' ? '(' + li(1, s * q) + ')²' : fa(1, -p, 1, s * q), I = simp(ans), A = simp(k + '(' + I + ')'); if (used(I)) return null;
        var why = (k > 1 ? (t === 'D' ? '兩' : '三') + '項都是 ' + k + ' 的倍數，先提出來，剩下 ' + show(I) + '。' : '三項沒有共同的因數，不用提。') + { D: '兩項都是平方、中間是減號，是平方差', F: '頭尾是平方，中間 ' + 2 * q + 'x＝2×x×' + q + '，是完全平方', X: '它不是平方差，也不是完全平方，用十字交乘', N: '它不是平方差，也不是完全平方，用十字交乘' }[t] + '：<b>' + show((k > 1 ? k : '') + ans) + '</b>。';
        return H.Q('要把 ' + show(A) + ' 因式分解，先看它的樣子。下面哪一句對？（公式是指平方差和完全平方）', why, H.mce(T[t], ['F', 'X', 'D', 'N'].filter(function (x) { return x !== t; }).map(function (x) { return [T[x], x === 'N' || t === 'N' ? 'facgcf' : 'facform']; })), { A: A });
      } },
      // ---------- 應用題 ----------
      { k: 'wRect', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.ri(r, 2, 6), q = H.ri(r, 3, 9), A = simp(fa(1, p, 1, q)), b = p + q, c = p * q, F = show(li(1, p)); if (p >= q || c - p === b || used(A)) return null;
        return H.Q(['一塊長方形的公布欄', '一間長方形的倉庫'][i] + '（示意圖），面積是 ' + show(A) + ' 平方公尺，寬是 ' + F + ' 公尺（x 是正數）。長是多少公尺？用 x 表示。', '寬裡面有 ' + p + '，另一個數乘 ' + p + ' 要是 ' + c + '，就是 ' + q + '；' + p + '＋' + q + '＝' + b + '，中間也對。面積＝(' + F + ')(' + show(li(1, q)) + ')，長是 <b>' + show(li(1, q)) + '</b> 公尺。',
          H.ex(li(1, q), { suf: '公尺', err: [[li(1, c - p), c + ' 是兩個數相乘，要用 ' + c + '÷' + p + '，不是用減的。', 'crossm'], [li(1, b), b + ' 是兩個數的和，還要減掉 ' + p + '。', 'crossm']] }), { A: A, w: li(1, p) },
          { svg: H.fig({ pt: { a: [0, 0], b: [i ? 5 : 7, 0], c: [i ? 5 : 7, 3], d: [0, 3] }, seg: ['abcda'], fill: ['abcd'], len: [['ab', '？'], [i ? 'bc' : 'da', F]], nts: true, h: 190, label: '長方形，寬 ' + F + '，長是問號' }) });
      } },
      { k: 'wTile', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = i ? 2 : 1, p = i ? H.pick(r, [1, 3, 5]) : H.ri(r, 2, 6), q = H.ri(r, 2, 7), A = simp(fa(a, p, 1, q)), b = a * q + p, c = p * q, o = alt(p, q), ans = fa(a, p, 1, q); if (p === q || !i && p > q || used(A) || !i && !o) return null;
        return H.Q('小安有 ' + a + ' 張大紙片（邊長 x 的正方形）、' + b + ' 張長紙條（長 x、寬 1）、' + c + ' 張小紙片（邊長 1 的正方形），全部用完，剛好拼成一個長方形。這個長方形的面積，可以寫成哪兩個式子相乘？', '總面積是 ' + show(A) + '。' + (i ? '左邊放 2x 和 x，右邊放 ' + p + ' 和 ' + q + '：2x×' + q + ' ＋ x×' + p + '＝' + b + 'x，對了' : two(p, q)) + '，所以是 <b>' + show(ans) + '</b>。',
          H.ex(ans, { need: 'factor', err: [i ? [fa(2, q, 1, p), '這樣長紙條要 ' + (2 * p + q) + ' 張，可是有 ' + b + ' 張。', 'crossm'] : [fa(1, o[0], 1, o[1]), '這樣長紙條要 ' + (o[0] + o[1]) + ' 張，可是有 ' + b + ' 張。', 'crossm'], [fa(a, b, 1, c), '不是把張數直接抄進去，要找出兩邊各放幾張。', 'crossm']] }), { a: a, b: b, c: c });
      } },
      { k: 'wNext', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var p = H.pick(r, [2, 5, 6, 7, 8]), q = p + 1, A = simp(fa(1, p, 1, q)), o = alt(p, q);
        return H.Q('x 是正整數。小宇用很多個 x 代入 ' + show(A) + '，發現答案一定是「兩個連續整數相乘」。這兩個整數是多少？用 x 表示。', '因式分解看看：' + two(p, q) + '，所以 ' + show(A) + '＝' + show(fa(1, p, 1, q)) + '。<b>' + show(li(1, p)) + ' 和 ' + show(li(1, q)) + '</b> 剛好差 1。',
          H.ex([li(1, p), li(1, q)], { any: true, join: '和', as: show(li(1, p)) + ' 和 ' + show(li(1, q)), err: [[[li(1, o[0]), li(1, o[1])], altNote(o, p + q), 'crossm'], [['x', 'x＋1'], '這兩個數相乘是 x² ＋ x，跟題目的式子不一樣。', 'read']] }), { b: p + q, c: p * q });
      } },
      { k: 'wVal', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var T = H.pick(r, [30, 40, 50]), p = H.ri(r, 2, 4), q = H.ri(r, 5, 9), x = T - p, A = simp(fa(1, p, 1, q)), o = alt(p, q); if (used(A) || !o) return null;
        return H.Q('體育館的椅子排成長方形，一共有 ' + show(A) + ' 張。x＝' + x + ' 的時候，一共有幾張？（先因式分解再代入，比較好算）', show(A) + '＝' + show(fa(1, p, 1, q)) + '。x＝' + x + ' 時是 (' + x + '＋' + p + ')×(' + x + '＋' + q + ')＝' + T + '×' + (x + q) + '＝<b>' + T * (x + q) + '</b> 張。',
          H.num(T * (x + q), { suf: '張', err: [[(x + o[0]) * (x + o[1]), altNote(o, p + q), 'crossm'], [(x - p) * (x - q), '三項都是加，括號裡兩個都是加號。', 'facsgn']] }), { x: x, b: p + q, c: p * q });
      } },
      { k: 'wBed', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = i ? 3 : 2, p = H.ri(r, 1, 7), q = H.ri(r, 1, 7), A = simp(fa(a, p, 1, q)), L = show(li(a, p)), W = show(li(1, q)), D = li(a - 1, p - q); if (p === q || H.gcd(a, p) !== 1 || used(A)) return null;
        return H.Q('一個長方形的' + ['花圃', '菜園'][i] + '，面積是 ' + show(A) + ' 平方公尺。長和寬都是 x 的一次式，係數都是整數，而且 x 大於 10。長比寬多幾公尺？用 x 表示。', '十字交乘：' + show(A) + '＝' + show(fa(a, p, 1, q)) + '。x 大於 10，所以長是 ' + L + '、寬是 ' + W + '。相減：(' + L + ') − (' + W + ')＝<b>' + show(D) + '</b> 公尺。',
          H.ex(D, { suf: '公尺', loose: true, err: [[li(a - 1, q - p), '十字的右邊兩個數放反了，先檢查中間那一項是不是 ' + (a * q + p) + 'x。', 'crossm'], [li(a - 1, p + q), '減掉整個 (' + W + ')，' + q + ' 也要變成減。', 'paren']] }), { a: a, b: a * q + p, c: p * q });
      } }
    ],
    lit: [{ id: 'g8a8-L1',
      ctx: { cap: '用磁磚拼長方形', text: '工人有三種磁磚：大磁磚（邊長 x 公寸）、長磁磚（長 x 公寸、寬 1 公寸）、小磁磚（邊長 1 公寸）。拼長方形時，長磁磚分成兩份，一份直的放在大磁磚右邊，一份橫的放在大磁磚下面，兩邊都要放；右下角再用小磁磚填滿。', src: '磁磚的大小是假設的' },
      qs: [
        { q: '1 塊大磁磚、10 塊長磁磚、16 塊小磁磚，剛好拼成一個長方形。面積可以寫成哪兩個式子相乘？', d: 1, t: 'ex', need: 'factor', a: ['(x＋2)(x＋8)'], err: [['(x＋4)(x＋4)', '4 和 4 相乘是 16，可是只用到 8 塊長磁磚，現在有 10 塊。', 'crossm'], ['(x＋1)(x＋16)', '1 和 16 相乘是 16，可是要用到 17 塊長磁磚。', 'crossm'], ['(x＋10)(x＋16)', '不是把塊數直接抄進去，要找出兩邊各放幾塊。', 'crossm']], why: '面積是 x² ＋ 10x ＋ 16。2×8＝16、2＋8＝10，所以是 <b>(x ＋ 2)(x ＋ 8)</b>：一邊放 2 塊、另一邊放 8 塊。', v: { A: 'x²＋10x＋16' } },
        { q: '還是 1 塊大磁磚、10 塊長磁磚，小磁磚換成別的數量。下面哪一個數量，拼不成長方形？', d: 2, t: 'mc', opts: ['20 塊', '9 塊', '21 塊', '24 塊'], ov: [20, 9, 21, 24], a: 0, oe: [null, 'crossm', 'crossm', 'crossm'], why: '10 塊分兩邊：1＋9、2＋8、3＋7、4＋6、5＋5，角落分別要 9、16、21、24、25 塊。沒有一種是 <b>20</b> 塊。', v: { n: 10 } },
        { q: '工人改用 2 塊大磁磚左右並排，再加 11 塊長磁磚、12 塊小磁磚，也剛好拼成一個長方形。面積可以寫成哪兩個式子相乘？', d: 3, t: 'ex', need: 'factor', a: ['(2x＋3)(x＋4)'], err: [['(2x＋4)(x＋3)', '這樣長磁磚只有 6＋4＝10 塊，把 3 和 4 對調再試。', 'crossm'], ['(2x＋1)(x＋12)', '1 和 12 相乘是 12，可是長磁磚要 24＋1＝25 塊。', 'crossm'], ['(x＋3)(x＋4)', '有 2 塊大磁磚，其中一個式子要是 2x 開頭。', 'read']], why: '面積是 2x² ＋ 11x ＋ 12。左邊放 2x 和 x，右邊放 3 和 4：2x×4 ＋ x×3＝11x，對了。所以是 <b>(2x ＋ 3)(x ＋ 4)</b>。', v: { A: '2x²＋11x＋12' } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
