/* 國三 九上 1-1 連比（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：a：b 和 b：c 接成 a：b：c、連比例式、按連比分配、2x＝3y＝4z。不考：線段的比（g9a2）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。 */
(function (MG) {
  'use strict';
  var H = MG.H;
  var gcd3 = function (a) { return a.reduce(function (g, x) { return H.gcd(g, x); }, 0); };
  var red = function (a) { var g = gcd3(a); return a.map(function (x) { return x / g; }); };
  var J = function (a) { return a.join('：'); };
  var S = function (a) { return a.map(String); };
  var dif = function (a) { return a[0] !== a[1] && a[1] !== a[2] && a[0] !== a[2]; };
  var tri = function (r, lo, hi) { for (;;) { var a = [H.ri(r, lo, hi), H.ri(r, lo, hi), H.ri(r, lo, hi)]; if (dif(a) && gcd3(a) === 1) return a; } };   // 三個不一樣、已經最簡的比
  var uniq = function (err) { return err.filter(function (e, i) { return !err.slice(0, i).some(function (x) { return H.same(x[0], e[0]); }); }); };   // 兩種錯法算出一樣的數，只留第一句
  var num = function (a, o) { o.err = uniq(o.err); return H.num(a, o); };
  var rt = function (a, pre, err) { return H.ex(S(a), { form: 'ratio', pre: pre, err: uniq(err).map(function (e) { return [S(e[0])].concat(e.slice(1)); }) }); };
  var seg = function (name, n, unit, style) { var s = [], i; for (i = 0; i < n; i++) s.push([1, unit || '', style || '']); return { name: name, segs: s }; };
  // p：q 和 r：s，共同項是 q、r → 接好的連比 [p 那項, 共同項, s 那項]
  function link(p, q, r, s) { var L = H.lcm(q, r); return [p * L / q, L, s * L / r]; }
  // 接比的四個數：p：q、r：s 都最簡，q≠r（動畫用過的 2：3、4：5 和 3：4、6：5 不出）；nd＝true 兩個共同項互相不是倍數
  function four(r, nd) { for (;;) { var a = [H.ri(r, 2, 9), H.ri(r, 2, 9), H.ri(r, 2, 9), H.ri(r, 2, 9)]; if (H.gcd(a[0], a[1]) === 1 && H.gcd(a[2], a[3]) === 1 && a[1] !== a[2] && (a[0] !== a[2] || a[1] !== a[3]) && !/^(2345|3465)$/.test(a.join('')) && H.lcm(a[1], a[2]) <= 40 && (a[1] % a[2] && a[2] % a[1] ? nd : !nd) && dif(link(a[0], a[1], a[2], a[3]))) return a; } }
  var both = function (n, a, b, L) { return n + (/[a-z]/.test(n) ? ' ' : '') + '有 ' + a + ' 份、也有 ' + b + ' 份，先都變成 ' + L + ' 份。'; };

  MG.unit({
    id: 'g9a1', pending: '待課本核對', e0: 'ratjoin',
    cards: [
      { t: '連比就是三個量一起比，寫成 a：b：c。三個數同乘或同除一個不是 0 的數，比不變。',
        ex: '18：30：42，三個數都除以 6，化成最簡整數比 <b>3：5：7</b>。',
        why: '每一份的大小換了，可是誰有幾份的關係沒有變。只除其中兩個，關係就跑掉了。',
        svg: H.bars([seg('甲', 3), seg('乙', 5), seg('丙', 7)]) },
      { t: '兩個比要接起來，中間那一項要先變成一樣的數。',
        ex: 'a：b＝5：4，b：c＝6：7。b 都變成 12：a：b＝15：12，b：c＝12：14，所以 a：b：c＝<b>15：12：14</b>。',
        why: 'b 是同一個量，不能一下子算 4 份、一下子算 6 份。份數一樣，每一份才一樣大，才能放在一起比。' },
      { t: 'x：y：z＝3：5：7，也可以寫成 [[x/3]]＝[[y/5]]＝[[z/7]]。',
        ex: '讓它們都等於 k，x＝3k、y＝5k、z＝7k。如果 x＝12，k＝4，z＝7×4＝<b>28</b>。',
        why: 'k 就是「一份有多大」。x 有 3 份，除以 3 就是一份；三個量的一份都一樣大。' },
      { t: '按連比分配：先加出一共幾份，再算一份是多少。',
        ex: '把 150 分成 3：5：7，一共 15 份，一份是 150÷15＝10，三個數是 <b>30、50、70</b>。',
        why: '全部是 15 份合起來的，所以要除以 15，不是除以 3 個人。',
        svg: H.bars([{ name: '150', segs: [[3, '3 份'], [5, '5 份'], [7, '7 份']] }]) },
      { t: '看到 2x＝5y＝10z，先找一個大家都能整除的數。',
        ex: '把乘完的結果都看成 10 份：x 是 5 份、y 是 2 份、z 是 1 份，所以 x：y：z＝<b>5：2：1</b>。',
        why: '正數乘完一樣大，前面乘的數越大，自己就越小。所以不能直接寫成 2：5：10。' }
    ],
    learn: [
      { steps: 'A', title: '把兩個比接起來', k: ['join', 'joinn'], frames: [
        { t: '甲：乙＝3：2，乙：丙＝3：4。乙在上面是 2 份，在下面是 3 份，還不能接。', svg: H.bars([seg('甲', 3), seg('乙', 2, '', 'q'), seg('乙', 3, '', 'q'), seg('丙', 4)]) },
        { t: '2 和 3 的最小公倍數是 6。上面的比兩項都乘 3，下面的比兩項都乘 2。', m: '3：2＝9：6　3：4＝6：8' },
        { t: '現在乙兩邊都是 6 份，每一份一樣大，可以接了。乙只寫一次。', m: '甲：乙：丙＝9：6：8', svg: H.bars([seg('甲', 9), seg('乙', 6, '', 'q'), seg('丙', 8)]) },
        { t: '接完檢查一次：把前兩個、後兩個各自化簡，要跟題目一樣。', m: '9：6＝3：2　6：8＝3：4' }] },
      { steps: 'B', title: '乘完一樣大，怎麼變成比', k: ['rec'], frames: [
        { t: 'x、y、z 都是正數，4x＝6y＝9z，三個乘完都一樣大。猜猜看，誰最大？', m: '4x＝6y＝9z' },
        { t: '4、6、9 的最小公倍數是 36，把乘完的結果都看成 36 份。', m: 'x：36÷4＝9 份　y：36÷6＝6 份　z：36÷9＝4 份' },
        { t: 'x 只要乘 4 就到 36 份，所以 x 最大；z 要乘 9 才到，所以 z 最小。', m: 'x：y：z＝9：6：4', svg: H.bars([seg('x', 9), seg('y', 6), seg('z', 4)]) }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'simp', d: 1, n: 5, f: function (r, H, i) {
        var a = tri(r, 2, 9 + i), k = [H.pick(r, [6, 8]), 9, 12, 4, 6][i], b = a.map(function (x) { return x * k; });
        var w = H.pick(r, [['紅、黃、藍三種彈珠各有 ', ' 顆', '紅：黃：藍'], ['三條緞帶的長照順序是 ', ' 公分', '長度比'], ['甲、乙、丙三箱水果各重 ', ' 公斤', '甲：乙：丙']]);
        return H.Q(i < 3 ? '把 ' + J(b) + ' 化成最簡整數比。' : w[0] + b.join('、') + w[1] + '。' + w[2] + '化成最簡整數比是多少？',
          '三個數要一起除以同一個數。' + b.join('、') + ' 的最大公因數是 ' + k + '，都除以 ' + k + '，得到 <b>' + J(a) + '</b>。',
          rt(a, '', [[[a[0], a[1], b[2]], '第三個數也要一起除以 ' + k + '。', 'calc'], [[a[2], a[1], a[0]], '順序要照題目寫，前後不能對調。', 'ratio']]), { b: b });
      } },
      { k: 'join', d: 1, n: 5, f: function (r, H, i) {
        var a = H.ri(r, 2, 11), m = H.ri(r, 2, 11), c = H.ri(r, 2, 11), t = [0, 1, 0, 2, 1][i]; if (!dif([a, m, c]) || H.gcd(a, m) > 1 || H.gcd(m, c) > 1) return null;
        if (t === 2) return H.Q('a：b＝' + m + '：' + a + '，a：c＝' + m + '：' + c + '。a：b：c 是多少？', '這次兩個比都有的是 a，兩邊都是 ' + m + ' 份，可以直接接。照 a、b、c 的順序寫：<b>' + J([m, a, c]) + '</b>。',
          rt([m, a, c], 'a：b：c＝', [[[a, m, c], '要照 a、b、c 的順序寫，a 是 ' + m + ' 份。', 'ratio'], [[2 * m, a, c], 'a 是同一個量，份數不用相加。', 'ratjoin']]), { t: t, q: [m, a, m, c] });
        return H.Q('a：b＝' + a + '：' + m + '，' + (t ? 'c：b＝' + c + '：' + m : 'b：c＝' + m + '：' + c) + '。a：b：c 是多少？', '兩個比裡的 b 都是 ' + m + ' 份，份數已經一樣，可以直接接，b 只寫一次：<b>' + J([a, m, c]) + '</b>。',
          rt([a, m, c], 'a：b：c＝', [[[a, 2 * m, c], 'b 是同一個量，份數不用相加。', 'ratjoin'], t ? [[a, c, m], '第二個比是 c 寫在前面，看清楚誰是幾份。', 'ratio'] : [[c, m, a], '要照 a、b、c 的順序寫。', 'ratio']]), { t: t, q: [a, m, t ? c : m, t ? m : c] });
      } },
      { k: 'val', d: 1, n: 5, f: function (r, H, i) {
        var a = tri(r, 2, 9), k = H.ri(r, 3, 9), n = i % 3, N = ['x', 'y', 'z'], o = [0, 1, 2].filter(function (j) { return j !== n; }), g = a[n] * k;
        var add = o.map(function (j) { return g + a[j] - a[n]; }); if (add[0] < 1 || add[1] < 1) return null;
        return H.Q('x：y：z＝' + J(a) + '，' + N[n] + '＝' + g + '。' + N[o[0]] + ' 和 ' + N[o[1]] + ' 各是多少？', '先找一份是多少：' + N[n] + ' 是 ' + a[n] + ' 份，' + g + '÷' + a[n] + '＝' + k + '。' + o.map(function (j) { return N[j] + '＝' + a[j] + '×' + k + '＝<b>' + a[j] * k + '</b>'; }).join('，') + '。',
          H.ex(o.map(function (j) { return String(a[j] * k); }), { pre: o.map(function (j) { return N[j] + '＝'; }), err: [[S(add), '比要一起乘，不是一起加。', 'propk'], [o.map(function (j) { return String(a[j] * g); }), '要先除以 ' + a[n] + '，算出一份是多少。', 'propk']] }), { a: a, n: n, g: g });
      } },
      { k: 'kp', d: 1, n: 4, f: function (r, H, i) {
        var a = tri(r, 2, 9), N = ['x', 'y', 'z'], fr = function (b) { return b.map(function (d, j) { return '[[' + N[j] + '/' + d + ']]'; }).join('＝'); };
        if (i % 2) {
          var b = [a[2], a[1], a[0]];
          return H.Q('x：y：z＝' + J(a) + '（x、y、z 都不是 0）。下面哪一個寫法的意思一樣？', '一份的大小都一樣：x 有 ' + a[0] + ' 份，x÷' + a[0] + ' 就是一份，y、z 也是，所以寫成 <b>' + fr(a) + '</b>。',
            H.mce(fr(a), [[fr(b), 'ratio'], [a.map(function (d, j) { return d + N[j]; }).join('＝'), 'propk'], [a.map(function (d, j) { return N[j] + '＋' + d; }).join('＝'), 'propk']], String), { a: a });
        }
        var u = H.ri(r, 2, 4), w = H.ri(r, 5, 7), n = H.ri(r, 2, 9), g = a.map(function (x) { return x * u; }), m = function (k) { return a.map(function (x, j) { return x * k[j]; }); };
        return H.Q('下面哪一個比和 ' + J(g) + ' 一樣？', J(g) + ' 的三個數都除以 ' + u + '，是 ' + J(a) + '；再都乘 ' + w + '，就是 <b>' + J(m([w, w, w])) + '</b>。三個數要同乘同除，不能同加。',
          H.mce(J(m([w, w, w])), [[J(g.map(function (x) { return x + n; })), 'propk'], [J(m([w, w, u])), 'propk'], [J(m([w, w, w]).reverse()), 'ratio'], [J(m([u, w, w])), 'propk']], String), { g: g });
      } },
      // ---------- d2 ----------
      { k: 'joinn', d: 2, n: 5, f: function (r, H, i) {
        var a = four(r, i > 0), p = a[0], q = a[1], s = a[2], t = a[3], k = link(p, q, s, t), L = k[1], ty = [0, 0, 1, 0, 2][i];   // ty 1：共同的是 a；2：共同的是 c
        var N = [['a', 'b', 'c'], ['b', 'a', 'c'], ['a', 'c', 'b']][ty], ord = function (x) { return ty === 1 ? [x[1], x[0], x[2]] : ty === 2 ? [x[0], x[2], x[1]] : x; }, ans = ord(k);
        return H.Q(N[0] + '：' + N[1] + '＝' + p + '：' + q + '，' + N[1] + '：' + N[2] + '＝' + s + '：' + t + '。a：b：c 是多少？', '兩個比都有 ' + N[1] + '。' + both(N[1], q, s, L) + N[0] + '：' + N[1] + '＝' + k[0] + '：' + L + '，' + N[1] + '：' + N[2] + '＝' + L + '：' + k[2] + '，a：b：c＝<b>' + J(ans) + '</b>。',
          rt(ans, 'a：b：c＝', [[ord([p, q, t]), N[1] + ' 的份數不一樣，要先變成一樣才能接。', 'ratjoin'], [ord([p, s, t]), N[1] + ' 的份數不一樣，不能只留其中一個。', 'ratjoin'], [ord([p, L, t]), N[1] + ' 乘了，旁邊那一項也要跟著乘。', 'ratjoin']]), { N: N, q: a });
      } },
      { k: 'eq', d: 2, n: 4, f: function (r, H, i) {
        var a = tri(r, 2, 9), k = H.ri(r, 3, 9), s = a[0] + a[1] + a[2], h = '[[x/' + a[0] + ']]＝[[y/' + a[1] + ']]＝[[z/' + a[2] + ']]', W = '讓它們都等於 k，x＝' + a[0] + 'k、y＝' + a[1] + 'k、z＝' + a[2] + 'k。';
        if (i % 2 === 0) { var n = i / 2 * 2, N = ['x', 'y', 'z'][n];
          return H.Q(h + '，而且 x＋y＋z＝' + s * k + '。' + N + ' 是多少？', W + '加起來是 ' + s + 'k＝' + s * k + '，k＝' + k + '，' + N + '＝' + a[n] + '×' + k + '＝<b>' + a[n] * k + '</b>。',
            num(a[n] * k, { err: [[k, '這是 k，還要乘 ' + a[n] + ' 才是 ' + N + '。', 'setx'], [H.R(s * k, 3), '三個數不一樣大，不能平分成 3 份。', 'propk'], [H.R(s * k, a[n]), '要先除以份數的總和 ' + s + '。', 'propk']] }), { a: a, c: [1, 1, 1], T: s * k, n: n }); }
        var m = H.ri(r, 2, 4), c = i === 1 ? [m, 1, -1] : [m, -1, 1], u = c[0] * a[0] + c[1] * a[1] + c[2] * a[2]; if (u < 2) return null;
        return H.Q(h + '，而且 ' + m + 'x' + (c[1] > 0 ? '＋' : '−') + 'y' + (c[2] > 0 ? '＋' : '−') + 'z＝' + u * k + '。y 是多少？', W + m + 'x 是 ' + m * a[0] + 'k，代進去：(' + m * a[0] + (c[1] > 0 ? '＋' : '−') + a[1] + (c[2] > 0 ? '＋' : '−') + a[2] + ')k＝' + u * k + '，k＝' + k + '，y＝' + a[1] + '×' + k + '＝<b>' + a[1] * k + '</b>。',
          num(a[1] * k, { err: [[k, '這是 k，還要乘 ' + a[1] + ' 才是 y。', 'setx'], [H.R(u * k * a[1], s), '題目不是 x＋y＋z，要照它的係數和加減號代進去。', 'read']] }), { a: a, c: c, T: u * k, n: 1 });
      } },
      { k: 'sh', d: 2, n: 5, f: function (r, H, i) {
        var P = ['甲', '乙', '丙'], n = i % 3, k = H.ri(r, 4, 12), a, s, h, o;
        if (i < 3) { a = tri(r, 2, 9); s = a[0] + a[1] + a[2];
          return H.Q('把 ' + s * k + ' 分成甲、乙、丙三個數，甲：乙：丙＝' + J(a) + '。' + P[n] + '是多少？', '一共 ' + a.join('＋') + '＝' + s + ' 份，一份是 ' + s * k + '÷' + s + '＝' + k + '。' + P[n] + '有 ' + a[n] + ' 份：' + a[n] + '×' + k + '＝<b>' + a[n] * k + '</b>。',
            num(a[n] * k, { err: [[k, '這只是一份，' + P[n] + '有 ' + a[n] + ' 份。', 'setx'], [H.R(s * k, 3), '三個數不一樣大，不能平分。', 'propk'], [H.R(s * k, a[n]), '要除以全部的份數 ' + s + '，不是除以 ' + a[n] + '。', 'propk']] }), { q: [a[0], a[1], a[1], a[2]], T: s * k, n: n },
            i === 1 ? { svg: H.bars([{ name: '全部', segs: a.map(function (x, j) { return [x, P[j], j === n ? 'q' : '']; }) }]) } : {}); }
        o = four(r, true); a = link(o[0], o[1], o[2], o[3]); s = a[0] + a[1] + a[2]; n = i === 3 ? 0 : 2; k = H.ri(r, 2, 5); if (s > 80) return null;
        h = o[0] + o[1] + o[3];
        return H.Q('甲、乙、丙三個數的和是 ' + s * k + '，甲：乙＝' + o[0] + '：' + o[1] + '，乙：丙＝' + o[2] + '：' + o[3] + '。' + P[n] + '是多少？', both('乙', o[1], o[2], a[1]) + '甲：乙：丙＝' + J(a) + '，一共 ' + s + ' 份，一份是 ' + k + '，' + P[n] + '＝' + a[n] + '×' + k + '＝<b>' + a[n] * k + '</b>。',
          num(a[n] * k, { err: [[H.R(s * k * (n ? o[3] : o[0]), h), '乙的份數不一樣，不能直接接成 ' + J([o[0], o[1], o[3]]) + '。', 'ratjoin'], [k, '這只是一份，還要乘份數。', 'setx']] }), { q: o, T: s * k, n: n });
      } },
      { k: 'fr', d: 2, n: 3, f: function (r, H, i) {
        if (i === 2) {
          var A = tri(r, 2, 15), g = H.pick(r, [2, 3, 4, 6]), d = A.map(function (x) { return x * g; }), z = d[2]; if (z % 10 || d[0] % 10 === 0 || d[1] % 10 === 0) return null;
          var q = d.map(function (x) { return x / 10; });
          return H.Q('把 ' + J(q) + ' 化成最簡整數比。', '先都乘 10 變成整數：' + J(d) + '。再都除以 ' + g + '，得到 <b>' + J(A) + '</b>。',
            rt(A, '', [[red([d[0], d[1], z / 10]), z / 10 + ' 也要乘 10。', 'calc'], [[A[2], A[1], A[0]], '順序要照題目寫。', 'ratio']]), { q: d.map(function (x) { return [x, 10]; }) });
        }
        var D = [H.ri(r, 2, 9), H.ri(r, 2, 9), H.ri(r, 2, 9)], M = i ? [H.ri(r, 1, 5), H.ri(r, 1, 5), H.ri(r, 1, 5)] : [1, 1, 1], L = H.lcm(H.lcm(D[0], D[1]), D[2]);
        if (!dif(D) || L > 60 || L === Math.max.apply(0, D) || D.some(function (x, j) { return M[j] >= x || H.gcd(M[j], x) > 1; }) || (i && dif(M) === false)) return null;
        var e = D.map(function (x, j) { return M[j] * L / x; }), B = red(e); if (!dif(B)) return null;
        return H.Q('把 ' + D.map(function (x, j) { return '[[' + M[j] + '/' + x + ']]'; }).join('：') + ' 化成最簡整數比。', '同乘分母的最小公倍數 ' + L + '，把分母消掉，' + (gcd3(e) > 1 ? '是 ' + J(e) + '，再都除以 ' + gcd3(e) + '，' : '') + '得到 <b>' + J(B) + '</b>。',
          rt(B, '', [[red(D), '不能只看分母，分母越大，分數不會跟著越大。', 'propk']].concat(i ? [[red(M), '分母不一樣，不能只比分子。', 'propk']] : [[[B[2], B[1], B[0]], '順序要照題目寫。', 'ratio']])), { q: D.map(function (x, j) { return [M[j], x]; }) });
      } },
      { k: 'mis', d: 2, n: 2, f: function (r, H, i) {
        var st = ['①', '②', '③', '沒有錯'], show = function (n) { return n < 3 ? '第 ' + st[n] + ' 步' : '都沒有錯'; }, w = i ? 2 : H.ri(r, 0, 2), others = [0, 1, 2, 3].filter(function (n) { return n !== w; });
        if (!i) {
          var o = four(r, true), k = link(o[0], o[1], o[2], o[3]), L = k[1], x = w === 0 ? o[0] : k[0], y = w === 1 ? o[3] : k[2], z = [x, w === 2 ? 2 * L : L, y];
          return H.Q('a：b＝' + o[0] + '：' + o[1] + '，b：c＝' + o[2] + '：' + o[3] + '，小宇這樣求 a：b：c。從哪一步開始錯？<br>① a：b＝' + x + '：' + L + '<br>② b：c＝' + L + '：' + y + '<br>③ a：b：c＝' + J(z), (w === 2 ? '①、② 都對，b 都是 ' + L + ' 份，接的時候只寫一次，不用相加。' : (w ? '② 只把 b 乘了 ' + L / o[2] + '，c' : '① 只把 b 乘了 ' + L / o[1] + '，a') + ' 沒有跟著乘，比就變了。') + '所以是<b>' + show(w) + '</b>，正確是 ' + J(k) + '。',
            H.mce(w, others.map(function (n) { return [n, w === 2 ? 'ratjoin' : 'propk']; }), show), { i: 0, o: o, s: [[x, L], [L, y], z] });
        }
        var a = tri(r, 2, 9), s = a[0] + a[1] + a[2], u = 3 * H.ri(r, 2, 5), T = s * u, e = a[2] + u;
        return H.Q('x：y：z＝' + J(a) + '，x＋y＋z＝' + T + '。小安這樣求 z，從哪一步開始錯？<br>① 一共 ' + s + ' 份<br>② 一份是 ' + u + '<br>③ z＝' + e, '①、② 都對。z 有 ' + a[2] + ' 份，要用乘的：' + a[2] + '×' + u + '＝' + a[2] * u + '，他用加的，所以是<b>第 ③ 步</b>。',
          H.mce(w, others.map(function (n) { return [n, 'propk']; }), show), { i: 1, a: a, T: T, s: [s, u, e] });
      } },
      // ---------- d3 ----------
      { k: 'rec', d: 3, n: 4, f: function (r, H, i) {
        if (i === 3) {   // 兩個式子：ax＝by、cy＝dz
          var o = four(r, true), k = link(o[0], o[1], o[2], o[3]); if (o[0] === o[3]) return null; var n = red([o[1] * o[3], o[0] * o[3], o[0] * o[2]]);   // 沒有對調：x：y＝a：b
          return H.Q(o[1] + 'x＝' + o[0] + 'y，' + o[3] + 'y＝' + o[2] + 'z（x、y、z 都不是 0）。x：y：z 是多少？', '乘完一樣大，比要對調：x：y＝' + o[0] + '：' + o[1] + '，y：z＝' + o[2] + '：' + o[3] + '。y 都變成 ' + k[1] + '，x：y：z＝<b>' + J(k) + '</b>。',
            rt(k, 'x：y：z＝', [[n, o[1] + 'x＝' + o[0] + 'y 時，x：y 是 ' + o[0] + '：' + o[1] + '，要對調。', 'propk'], [[o[0], o[1], o[3]], 'y 的份數不一樣，要先變成一樣才能接。', 'ratjoin']]), { c: [o[1], o[0], o[3], o[2]], two: 1 });
        }
        var a = tri(r, 2, 12), L = H.lcm(H.lcm(a[0], a[1]), a[2]), x = a.map(function (c) { return L / c; }); if (L > 72 || !dif(x) || Math.max.apply(0, x) > 24) return null;
        return H.Q(i === 2 ? 'x 的 ' + a[0] + ' 倍、y 的 ' + a[1] + ' 倍、z 的 ' + a[2] + ' 倍都一樣大（x、y、z 都不是 0）。x：y：z 是多少？' : a[0] + 'x＝' + a[1] + 'y＝' + a[2] + 'z（x、y、z 都不是 0）。x：y：z 是多少？', '把乘完的結果都看成 ' + L + ' 份（' + a.join('、') + ' 的最小公倍數）：x 是 ' + L + '÷' + a[0] + '＝' + x[0] + ' 份，y 是 ' + x[1] + ' 份，z 是 ' + x[2] + ' 份。x：y：z＝<b>' + J(x) + '</b>。',
          rt(x, 'x：y：z＝', [[a, '乘的數越大，自己越小，不能直接照抄。', 'propk'], [[a[2], a[1], a[0]], '不是前後對調，三個數要各自算倒過來的份數。', 'propk']]), { c: a });
      } },
      { k: 'expr', d: 3, n: 3, f: function (r, H, i) {
        var a = tri(r, 2, 9), A;
        if (i === 2) { A = [a[0] + a[1], a[1] + a[2], a[2] + a[0]]; if (gcd3(A) > 1 || !dif(A)) return null; var t = A[0] + A[1] + A[2];
          return H.Q('(x＋y)：(y＋z)：(z＋x)＝' + J(A) + '。x：y：z 是多少？', '讓三個和是 ' + A.join('k、') + 'k。全部加起來，x、y、z 都算了 2 次，所以 x＋y＋z＝' + t + 'k÷2＝' + t / 2 + 'k。再各減掉兩個的和：x＝' + a[0] + 'k，y＝' + a[1] + 'k，z＝' + a[2] + 'k，比是 <b>' + J(a) + '</b>。',
            rt(a, 'x：y：z＝', [[A, '這是兩個相加以後的比，還要拆開。', 'setx'], [[a[2], a[0], a[1]], 'x 要用總和減掉 (y＋z)，看清楚減的是哪一個。', 'read']]), { i: 2, A: A }); }
        if (!i) { A = red([a[0] + a[1], a[1] + a[2], a[2] + a[0]]); if (!dif(A)) return null;
          return H.Q('x：y：z＝' + J(a) + '。(x＋y)：(y＋z)：(z＋x) 是多少？', '讓 x＝' + a[0] + 'k、y＝' + a[1] + 'k、z＝' + a[2] + 'k。三個和是 ' + [a[0] + a[1], a[1] + a[2], a[2] + a[0]].join('k、') + 'k，比是 <b>' + J(A) + '</b>。',
            rt(A, '', [[a, '這是 x：y：z，題目問的是兩個相加以後的比。', 'setx'], [red([a[0] * a[1], a[1] * a[2], a[2] * a[0]]), '題目是相加，不是相乘。', 'read']]), { i: 0, a: a }); }
        var m = tri(r, 2, 6), B = red([a[0] * m[0], a[1] * m[1], a[2] * m[2]]); if (!dif(B) || Math.max.apply(0, B) > 60) return null;
        return H.Q('x：y：z＝' + J(a) + '。' + m[0] + 'x：' + m[1] + 'y：' + m[2] + 'z 是多少？（化成最簡整數比）', '讓 x＝' + a[0] + 'k、y＝' + a[1] + 'k、z＝' + a[2] + 'k，各乘前面的數，是 ' + a.map(function (x, j) { return x * m[j]; }).join('k、') + 'k，化簡得到 <b>' + J(B) + '</b>。',
          rt(B, '', [[a, '前面的 ' + m.join('、') + ' 也要乘進去。', 'read'], [m, '這只是前面乘的數，還要看 x、y、z 各有幾份。', 'read']]), { i: 1, a: a, m: m });
      } },
      { k: 'tot', d: 3, n: 2, f: function (r, H, i) {
        var k = H.ri(r, 3, 9), a, o = null, s, d;
        if (i) { o = four(r, true); a = link(o[0], o[1], o[2], o[3]); } else a = tri(r, 2, 11);
        s = a[0] + a[1] + a[2]; d = a[2] - a[0]; if (d < 2 || s > 70) return null;
        var bad = o ? [H.R(d * k * (o[0] + o[1] + o[3]), Math.abs(o[3] - o[0]) || 1), '乙的份數不一樣，不能直接接成 ' + J([o[0], o[1], o[3]]) + '。', 'ratjoin'] : [d * k * s, d * k + ' 是 ' + d + ' 份，要先除以 ' + d + ' 找出一份。', 'propk'];
        return H.Q((o ? '甲：乙＝' + o[0] + '：' + o[1] + '，乙：丙＝' + o[2] + '：' + o[3] : '甲：乙：丙＝' + J(a)) + '，丙比甲多 ' + d * k + '。甲、乙、丙的和是多少？', (o ? both('乙', o[1], o[2], a[1]) + '甲：乙：丙＝' + J(a) + '。' : '') + '丙比甲多 ' + a[2] + '−' + a[0] + '＝' + d + ' 份，' + d + ' 份是 ' + d * k + '，一份是 ' + k + '。一共 ' + s + ' 份，和是 ' + s + '×' + k + '＝<b>' + s * k + '</b>。',
          num(s * k, { err: [bad, [a[2] * k, '這只是丙，題目問三個的和。', 'setx'], [d * k * 3, '不是 3 個一樣大的數。', 'propk']] }), { q: o || [a[0], a[1], a[1], a[2]], d: d * k });
      } },
      { k: 'tf', d: 3, n: 1, f: function (r, H) {
        var a = H.ri(r, 2, 5), b = H.ri(r, 2, 6), c = a + b; if (a === b || H.gcd(a, b) > 1) return null;
        var T = { sum: 'x 和 y 加起來，剛好等於 z', fix: 'x、y、z 一定就是 ' + a + '、' + b + '、' + c, add: 'x、y、z 都加 1，比還是一樣', mul: a + 'x、' + b + 'y、' + c + 'z 一樣大', dbl: 'x 變成 2 倍，比還是一樣' };
        return H.Q('x、y、z 都是正數，x：y：z＝' + J([a, b, c]) + '。下面哪一句一定對？', '讓 x＝' + a + 'k、y＝' + b + 'k、z＝' + c + 'k。x＋y＝' + c + 'k，<b>剛好等於 z</b>。k 不一定是 1，所以 x 不一定是 ' + a + '；三個數要「一起乘」比才不變，都加 1 或只乘一個都不行。',
          H.mce('sum', [['add', 'propk'], ['fix', 'propk'], ['mul', 'propk'], ['dbl', 'propk']], function (k) { return T[k]; }), { a: [a, b, c] });
      } },
      // ---------- 應用題 ----------
      { k: 'wDrink', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, i ? [[2, 3, 10], [3, 4, 12], [2, 5, 14]] : [[5, 2, 30], [4, 3, 40], [5, 3, 40]]), k = H.pick(r, [20, 25, 30, 40]), N = i ? ['蜂蜜', '檸檬汁', '水'] : ['奶茶粉', '糖', '熱水'], u = i ? ' 毫升' : ' 公克';
        return H.Q('姊姊調' + (i ? '蜂蜜檸檬水' : '一大桶奶茶') + '，' + N.join('：') + '＝' + J(a) + (i ? '（體積比）' : '（重量比）') + '。她用了 ' + a[1] * k + u + '的' + N[1] + '，要加多少' + N[2] + '？', N[1] + '是 ' + a[1] + ' 份，一份是 ' + a[1] * k + '÷' + a[1] + '＝' + k + u + '。' + N[2] + '有 ' + a[2] + ' 份：' + a[2] + '×' + k + '＝<b>' + a[2] * k + '</b>' + u + '。',
          num(a[2] * k, { suf: u.trim(), err: [[a[1] * k + a[2] - a[1], '比要一起乘，不是一起加。', 'propk'], [a[1] * k * a[2], '要先除以 ' + a[1] + '，算出一份是多少。', 'propk'], [a[0] * k, '這是' + N[0] + '，題目問的是' + N[2] + '。', 'read']] }), { a: a, g: a[1] * k });
      } },
      { k: 'wTri', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.pick(r, [[2, 3, 7], [3, 4, 8], [2, 5, 8], [4, 5, 9], [3, 4, 5], [2, 7, 9], [3, 7, 8], [4, 5, 6]]), u = 180 / (a[0] + a[1] + a[2]);
        return H.Q('小宇要剪一面三角形的旗子，三個內角的比是 ' + J(a) + '。最大的角是幾度？', '三角形的內角和是 180 度，一共 ' + (a[0] + a[1] + a[2]) + ' 份，一份是 ' + u + ' 度。最大的角有 ' + a[2] + ' 份：' + a[2] + '×' + u + '＝<b>' + a[2] * u + '</b> 度。',
          num(a[2] * u, { suf: '度', err: [[2 * a[2] * u, '三角形的內角和是 180 度，不是 360 度。', 'polyang'], [a[0] * u, '這是最小的角。', 'read'], [u, '這只是一份。', 'setx']] }), { a: a });
      } },
      { k: 'wMoney', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var o = H.pick(r, i ? [[3, 4, 6, 7], [5, 6, 4, 3], [3, 2, 3, 5]] : [[4, 3, 2, 5], [3, 2, 5, 4], [5, 4, 6, 7]]), a = link(o[0], o[1], o[2], o[3]), s = a[0] + a[1] + a[2], k = H.pick(r, i ? [2, 3, 4] : [50, 100]), n = i ? 2 : 0;
        var N = i ? ['第一組', '第二組', '第三組'] : ['小安', '小宇', '小晴'], bad = [o[0], o[1], o[3]], bs = bad[0] + bad[1] + bad[2], f = function (x, y) { return s * k + '×[[' + x + '/' + y + ']]'; };
        return H.Q(i ? '三組同學一共撿了 ' + s * k + ' 個寶特瓶，第一組：第二組＝' + o[0] + '：' + o[1] + '，第二組：第三組＝' + o[2] + '：' + o[3] + '。第三組撿了幾個？' : '三個人合作參加比賽，得到獎金 ' + s * k + ' 元，約好照工作時間分。小安和小宇的時間比是 ' + o[0] + '：' + o[1] + '，小宇和小晴是 ' + o[2] + '：' + o[3] + '。小安可以分到幾元？',
          both(N[1], o[1], o[2], a[1]) + '三' + (i ? '組' : '人') + '的比是 ' + J(a) + '，一共 ' + s + ' 份，一份是 ' + k + '。' + N[n] + '：' + a[n] + '×' + k + '＝<b>' + a[n] * k + '</b> ' + (i ? '個' : '元') + '。',
          num(a[n] * k, { suf: i ? '個' : '元', err: [[H.R(s * k * bad[n], bs), N[1] + '的份數不一樣，不能直接接成 ' + J(bad) + '。', 'ratjoin'], [a[1] * k, '這是' + N[1] + '的。', 'read'], [k, '這只是一份。', 'setx']] }), { o: o, T: s * k, n: n },
          { setupOpts: [f(a[n], s), [f(bad[n], bs), 'ratjoin'], [f(a[n], s - a[n]), 'setup']] });
      } },
      { k: 'wMix', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.pick(r, [[2, 5, 8], [2, 3, 6], [3, 5, 7], [2, 5, 7]]), k = H.pick(r, [20, 30, 40, 50]), s = a[0] + a[1] + a[2], n = H.ri(r, 1, 2), N = ['水泥', '砂', '石子'];
        return H.Q('工人拌混凝土，水泥：砂：石子的重量比是 ' + J(a) + '（水另外加）。這三樣一共要 ' + s * k + ' 公斤，' + N[n] + '要幾公斤？', '一共 ' + s + ' 份，一份是 ' + s * k + '÷' + s + '＝' + k + ' 公斤。' + N[n] + '有 ' + a[n] + ' 份：' + a[n] + '×' + k + '＝<b>' + a[n] * k + '</b> 公斤。',
          num(a[n] * k, { suf: '公斤', err: [[H.R(s * k, 3), '三樣的份數不一樣，不能平分。', 'propk'], [k, '這只是一份。', 'setx'], [H.R(s * k, a[n]), '要除以全部的份數 ' + s + '。', 'propk']] }), { a: a, T: s * k, n: n },
          { setupOpts: [s * k + '×[[' + a[n] + '/' + s + ']]', [s * k + '÷' + a[n], 'propk'], [s * k + '×[[' + a[n] + '/' + (s - a[n]) + ']]', 'setup']], svg: H.bars([{ name: '全部', segs: a.map(function (x, j) { return [x, N[j], j === n ? 'q' : '']; }) }]) });
      } },
      { k: 'wPens', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.pick(r, [[6, 4, 3], [10, 6, 5], [12, 8, 3], [15, 10, 6]]), L = H.lcm(H.lcm(a[0], a[1]), a[2]), x = a.map(function (c) { return L / c; });
        return H.Q('買 ' + a[0] + ' 枝鉛筆、買 ' + a[1] + ' 枝原子筆、買 ' + a[2] + ' 枝螢光筆，花的錢都一樣多。一枝鉛筆、一枝原子筆、一枝螢光筆的價錢比是多少？', '花一樣多的錢，買得越多枝，一枝越便宜。讓花的錢都是 ' + L + ' 份，一枝是 ' + a.map(function (c, j) { return L + '÷' + c + '＝' + x[j]; }).join('、') + '，價錢比是 <b>' + J(x) + '</b>。',
          rt(x, '', [[a, '這是枝數的比。買越多枝的，一枝越便宜。', 'propk'], [[a[2], a[1], a[0]], '不是前後對調，要用一樣多的錢去除以枝數。', 'propk']]), { a: a });
      } },
      { k: 'wRope', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var o = H.pick(r, [[3, 4, 6, 7], [2, 3, 5, 6], [5, 6, 9, 10], [3, 5, 4, 7]]), a = link(o[0], o[1], o[2], o[3]), k = H.pick(r, [2, 3, 4, 5]), d = a[2] - a[0], s = a[0] + a[1] + a[2], b = [o[0], o[1], o[3]];
        return H.Q('一條繩子剪成紅、黃、藍三段。紅：黃＝' + o[0] + '：' + o[1] + '，黃：藍＝' + o[2] + '：' + o[3] + '，藍段比紅段長 ' + d * k + ' 公分。原來的繩子長幾公分？', both('黃段', o[1], o[2], a[1]) + '紅：黃：藍＝' + J(a) + '。藍比紅多 ' + d + ' 份，是 ' + d * k + ' 公分，一份 ' + k + ' 公分。一共 ' + s + ' 份：' + s + '×' + k + '＝<b>' + s * k + '</b> 公分。',
          num(s * k, { suf: '公分', err: [[H.R(d * k * (b[0] + b[1] + b[2]), b[2] - b[0]), '黃段的份數不一樣，不能直接接成 ' + J(b) + '。', 'ratjoin'], [a[2] * k, '這只是藍段的長。', 'setx']] }), { o: o, d: d * k });
      } }
    ],
    lit: [{ id: 'g9a1-L1',
      ctx: { cap: '園遊會的氣泡果汁', text: '班上園遊會要賣氣泡果汁。試喝以後，大家決定：柳橙汁和蘋果汁的體積比是 5：3，蘋果汁和氣泡水的體積比是 2：3。', src: '數字是假設的' },
      qs: [
        { q: '柳橙汁：蘋果汁：氣泡水是多少？（寫成最簡整數比）', d: 1, t: 'ex', form: 'ratio', a: ['10', '6', '9'], err: [[['5', '3', '3'], '蘋果汁的份數不一樣，要先變成一樣才能接。', 'ratjoin'], [['5', '2', '3'], '蘋果汁的份數不一樣，不能只留其中一個。', 'ratjoin'], [['5', '6', '3'], '蘋果汁乘了，旁邊那一項也要跟著乘。', 'ratjoin']], why: '蘋果汁有 3 份、也有 2 份，先都變成 6 份：5：3＝10：6，2：3＝6：9。接起來是 <b>10：6：9</b>。', v: { o: [5, 3, 2, 3] } },
        { q: '照這個比調 5000 毫升的氣泡果汁，要用幾毫升的蘋果汁？', d: 2, t: 'num', a: H.R(1200), suf: '毫升', err: [[H.R(5000, 3), '三種飲料的份數不一樣，不能平分。', 'propk'], [H.R(15000, 11), '蘋果汁的份數不一樣，不能直接接成 5：3：3。', 'ratjoin'], [200, '這只是一份，蘋果汁不只一份。', 'setx']], why: '一共 10＋6＋9＝25 份，一份是 5000÷25＝200 毫升。蘋果汁有 6 份：6×200＝<b>1200</b> 毫升。', v: { o: [5, 3, 2, 3], T: 5000 } },
        { q: '冰箱裡有柳橙汁 3000 毫升、蘋果汁 1500 毫升、氣泡水 2700 毫升。味道不能變，最多可以調出幾毫升？', d: 3, t: 'num', a: H.R(6250), suf: '毫升', err: [[7500, '蘋果汁不夠，要看哪一種最先用完。', 'read'], [7200, '不能全部倒在一起，比會變，味道就不一樣了。', 'propk']], why: '看每一種夠做多大的一份：3000÷10＝300，1500÷6＝250，2700÷9＝300。蘋果汁最先用完，一份最多 250 毫升，一共 25×250＝<b>6250</b> 毫升。', v: { o: [5, 3, 2, 3], h: [3000, 1500, 2700] } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
