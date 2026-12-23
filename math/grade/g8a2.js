/* 國二 八上 1-2 多項式的加減（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：項、係數、常數項、次數、升冪降冪、同類項、加減、代數字求值，只有一個文字 x。不考：多項式的乘除（g8a3）、分離係數法、f(x) 記號。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。代入的數不用 0、1、2：x＝0、1 時很多錯法會撞到答案，x＝2 時 x² 和 2x 一樣大。 */
(function (MG) {
  'use strict';
  var H = MG.H, show = H.exShow, lt = H.linText;
  var L = ['', 'x', 'x²', 'x³', 'x⁴', 'x⁵'];
  var T = function (a) { return lt(a.map(function (t) { return t[0]; }), a.map(function (t) { return L[t[1]]; })); };   // [[係數, 次方], …] 照給的順序寫
  var P = function (p) { return lt(p, ['x²', 'x', '']); };                         // [a, b, c] → ax² ＋ bx ＋ c
  var S = function (p) { return H.simp(p[0] + 'x²＋(' + p[1] + ')x＋(' + p[2] + ')'); };   // 同上，答案用的字串
  var ad = function (p, q, k) { return p.map(function (x, i) { return x + (k || 1) * q[i]; }); };   // p ＋ kq
  var pn = function (n) { return H.cmp(n, 0) < 0 ? '(' + H.fmt(n) + ')' : H.fmt(n); };
  var B = function (s) { return '<b>' + show(s) + '</b>'; }, par = function (s) { return '(' + s + ')'; };
  var sg = function (r, a, b) { return (r() < 0.5 ? -1 : 1) * H.ri(r, a, b); };     // 正負都可以的整數，不會是 0
  var ok = function (p) { return p.every(function (x) { return x; }); };           // 三項都還在
  // 直式：cols＝每一橫排的字（一欄一欄對齊），ln＝在第幾排下面畫線
  function vert(rows, ln) {
    return H.svg(260, rows.length * 30 + 14, rows.map(function (w, j) { return w.map(function (s, i) { return s ? H.txt([30, 90, 160, 230][i], 26 + j * 30, s, { fs: 18, c: i ? H.INK : '#c62828' }) : ''; }).join(''); }).join('') + '<line x1="14" y1="' + (ln * 30 + 5) + '" x2="250" y2="' + (ln * 30 + 5) + '" stroke="' + H.INK + '" stroke-width="2"/>', '直式');
  }

  MG.unit({
    id: 'g8a2', pending: '待課本核對', e0: 'polyadd', keys: 'x',
    cards: [
      { t: '多項式是由「數×x 的次方」加起來的式子。x 不可以在分母，也不可以在絕對值裡。',
        ex: '4x²−x＋6 有三項：x² 項的係數是 4，x 項的係數是 <b>−1</b>，常數項是 6。',
        why: '前面的正負號要跟著那一項走。−x 就是 −1×x，所以係數是 −1，不是 0。' },
      { t: '次數看最高的那一項。只有一個數（不是 0）時，是 0 次。',
        ex: '5−2x＋3x² 的最高次項是 3x²，它是 <b>二次</b>多項式。',
        why: '最高次項不一定寫在最前面，先把每一項的次方都看過一遍。' },
      { t: '降冪：次方從大排到小。升冪：從小排到大。',
        ex: '7＋2x²−5x 照降冪排，是 <b>2x²−5x＋7</b>。',
        why: '搬動時正負號要一起搬，式子的值才不會變。' },
      { t: '加法：同類項才能合併，只加前面的係數。',
        ex: '(4x²−3x＋2)＋(x²＋5x−8)＝<b>5x²＋2x−6</b>。',
        why: 'x² 和 x 是不一樣的東西，像公斤和公尺，不能加在一起。' },
      { t: '減法：減掉一個括號，裡面每一項都要變號。',
        ex: '(4x²−3x＋2)−(x²＋5x−8)＝4x²−3x＋2−x²−5x＋8＝<b>3x²−8x＋10</b>。',
        why: '括號裡的 −8 是「少 8」。減掉「少 8」就是多 8，所以變成 ＋8。' },
      { t: '代數字進去：負數要加括號，先算次方，再算乘。',
        ex: 'x＝−4 時，2x²＋3x−1＝2×(−4)²＋3×(−4)−1＝32−12−1＝<b>19</b>。',
        why: '(−4)² 是 (−4)×(−4)＝16，是正的。沒加括號就容易變成 −16。' }
    ],
    learn: [
      { steps: 'A', title: '缺項的時候，位置空下來', k: ['miss', 'sub'], frames: [
        { t: '算 (6x²−5)−(2x²−3x)。兩個都只有兩項，但是種類不一樣。', m: '(6x²−5)−(2x²−3x)' },
        { t: '寫成直式，同一種對齊同一欄。沒有的那一項空著，或寫 0。', svg: vert([['', '6x²', '', '−5'], ['−）', '2x²', '−3x', '']], 2) },
        { t: '一欄一欄減。x 那一欄是 0−(−3x)＝3x，常數那一欄是 −5−0＝−5。', svg: vert([['', '6x²', '', '−5'], ['−）', '2x²', '−3x', ''], ['', '4x²', '＋3x', '−5']], 2) },
        { t: '不對齊的話，會把 −5 和 −3x 放在一起減，那就錯了。', m: '(6x²−5)−(2x²−3x)＝4x²＋3x−5' }] },
      { steps: 'B', title: '□ 是哪一個多項式', k: ['inv', 'twice'], frames: [
        { t: '(x²＋2x)＋□＝5x²−x＋4。先想簡單的：3＋□＝10，□ 是 10−3。', m: '3＋□＝10 → □＝10−3' },
        { t: '換成多項式也一樣，用和減掉已經知道的那一個。', m: '□＝(5x²−x＋4)−(x²＋2x)' },
        { t: '減掉括號，每一項變號，再合併同類項。', m: '□＝5x²−x＋4−x²−2x＝4x²−3x＋4' },
        { t: '加回去檢查：x²＋2x 加 4x²−3x＋4，剛好是 5x²−x＋4。', m: '(x²＋2x)＋(4x²−3x＋4)＝5x²−x＋4' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'ispoly', d: 1, n: 3, f: function (r, H, i) {
        var n = function () { return H.ri(r, 2, 9); }, a = n(), b = n(), c = n(), d = n(), e = n();
        var Y = [a + 'x² − ' + b + 'x', '−' + c, '[[x/' + d + ']] ＋ ' + e, 'x³ − ' + a], N = ['[[' + b + '/x]] ＋ ' + a, '|x| − ' + c, 'x² ＋ [[' + d + '/x²]]', '[[1/x＋' + e + ']]'];
        var c5 = H.shuffle(H.shuffle(Y, r).slice(0, i === 1 ? 2 : 3).concat(H.shuffle(N, r).slice(0, i === 1 ? 3 : 2)), r), q = H.set(c5, function (x) { return Y.indexOf(x) >= 0; }, function (x) { return x; });
        return H.Q('下面哪些是 x 的多項式？（全部選出來）', 'x 在分母、x 在絕對值裡，都不是多項式。單獨一個數是多項式；x 除以一個數，等於乘一個分數，也是多項式。答案是 <b>' + q.a.map(function (j) { return c5[j]; }).join('</b>、<b>') + '</b>。', q, {});
      } },
      { k: 'deg', d: 1, n: 4, f: function (r, H, i) {
        if (i === 3) { var c = H.ri(r, 3, 15); return H.Q('−' + c + ' 也是多項式。它的次數是多少？', '次數看 x 的最高次方。−' + c + ' 裡面沒有 x，是常數多項式，次數是 <b>0</b>。', H.num(0, { suf: '次', err: [[1, '沒有 x 的項，次數是 0。', 'polydeg'], [c, c + ' 是數字，不是 x 的次方。', 'polydeg']] }), { s: '−' + c }); }
        var m = [2, 4, 5][i], ps = H.shuffle([m, m - 1, 0], r), t = ps.map(function (p) { return [sg(r, 2, 9), p]; }), sum = 2 * m - 1, e = []; if (ps[0] === m) return null;
        [[ps[0], '這是第一項的次方，要找最高的。'], [sum, '次方不用加起來，看最高的就好。'], [3, '這是項數。次數看 x 的最高次方。']].forEach(function (x) { if (x[0] !== m && !e.some(function (y) { return y[0] === x[0]; })) e.push([x[0], x[1], 'polydeg']); });
        return H.Q('多項式 ' + T(t) + ' 的次數是多少？', '每一項的次方是 ' + ps.join('、') + '（常數項是 0），最高的是 <b>' + m + '</b>，所以是 ' + m + ' 次多項式。', H.num(m, { suf: '次', err: e }), { s: T(t) });
      } },
      { k: 'coef', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, 2, 9), c = H.ri(r, 2, 9), t, ans, w, err, why; if (a === b || b === c || a === c) return null;
        if (i === 0) { t = [[b, 1], [-a, 2], [c, 0]]; w = 'x² 項的係數'; ans = -a; err = [[a, '前面的負號要一起帶走。', 'polydeg'], [b, '這是 x 項的係數。', 'polydeg']]; why = 'x² 那一項是 −' + a + 'x²'; }
        else if (i === 1) { t = [[c, 0], [-1, 1], [a, 2]]; w = 'x 項的係數'; ans = -1; err = [[0, '沒寫數字不是 0，−x 就是 −1×x。', 'xcoef'], [1, '前面的負號要一起帶走。', 'xcoef'], [a, '這是 x² 項的係數。', 'polydeg']]; why = 'x 那一項是 −x，就是 −1×x'; }
        else if (i === 2) { t = [[a, 2], [-c, 0], [b, 1]]; w = '常數項'; ans = -c; err = [[c, '前面的負號要一起帶走。', 'polydeg'], [b, '常數項是沒有 x 的那一項。', 'polydeg']]; why = '沒有 x 的那一項是 −' + c; }
        else { t = [[a, 2], [-c, 0]]; w = 'x 項的係數'; ans = 0; err = [[a, '這是 x² 項的係數。x² 和 x 不一樣。', 'polydeg'], [-c, '這是常數項。', 'polydeg'], [1, '沒有 x 這一項，係數是 0，不是 1。', 'xcoef']]; why = '式子裡沒有 x 項，就是 0×x'; }
        return H.Q('多項式 ' + T(t) + ' 的' + (/^x/.test(w) ? ' ' : '') + w + '是多少？', why + '，所以答案是 <b>' + H.fmt(ans) + '</b>。', H.num(ans, { neg: true, err: err }), { s: T(t), w: i % 4 === 0 ? 2 : i === 2 ? 0 : 1 });
      } },
      { k: 'ord', d: 1, n: 3, f: function (r, H, i) {
        var up = i === 1, ps = H.shuffle(i === 2 ? [3, 2, 1, 0] : [3, 1, 0], r), t = ps.map(function (p) { return [sg(r, 2, 9), p]; }), by = function (f) { return { o: t.slice().sort(f) }; };
        var A = by(function (x, y) { return up ? x[1] - y[1] : y[1] - x[1]; }), Z = by(function (x, y) { return up ? y[1] - x[1] : x[1] - y[1]; });
        var C = by(function (x, y) { return y[0] - x[0]; }), G = { o: A.o.map(function (x, j) { return [Math.abs(x[0]) * (t[j][0] < 0 ? -1 : 1), x[1]]; }) };   // G：正負號留在原地
        var ans = H.mce(A, [[Z, 'polydeg'], [G, 'polydeg'], [C, 'polydeg'], [{ o: t }, 'polydeg']], function (x) { return T(x.o); }); if (!ans || ans.opts.length < 4 || JSON.stringify(A.o) === JSON.stringify(t)) return null;
        return H.Q('把 ' + T(t) + ' 照' + (up ? '升' : '降') + '冪排列，是哪一個？', (up ? '升冪是次方從小排到大' : '降冪是次方從大排到小') + '，每一項的正負號要跟著一起搬：<b>' + T(A.o) + '</b>。', ans, { t: t, d: up ? 1 : -1 });
      } },
      { k: 'add', d: 1, n: 5, f: function (r, H, i) {
        var p = [H.ri(r, 2, 7), sg(r, 2, 9), sg(r, 2, 9)], q = [H.ri(r, 2, 7), -H.ri(r, 2, 9), sg(r, 2, 9)], s = ad(p, q); if (i === 3) { p[0] = -p[0]; s = ad(p, q); } if (!ok(s) || !(s[0] + s[1])) return null;
        var Q2 = i === 4 ? T([[q[2], 0], [q[1], 1], [q[0], 2]]) : P(q);
        return H.Q('計算 (' + P(p) + ') ＋ (' + Q2 + ')。', '同類項合併，只加係數：x² 項 ' + p[0].toString().replace('-', '−') + '＋' + q[0] + '＝' + H.fmt(s[0]) + '，x 項 ' + H.fmt(p[1]) + '−' + -q[1] + '＝' + H.fmt(s[1]) + '，常數項 ' + H.fmt(p[2]) + (q[2] < 0 ? '−' + -q[2] : '＋' + q[2]) + '＝' + H.fmt(s[2]) + '。答案是 ' + B(S(s)) + '。',
          H.ex(S(s), { err: [[S([s[0], p[1] - q[1], s[2]]), '第二個括號的 x 項是 ' + H.fmt(q[1]) + 'x，負號要帶著。', 'addsg'], [S([s[0] + s[1], 0, s[2]]), 'x² 和 x 不是同類項，不能合併。', 'polyadd']] }), { p: p, q: q });
      } },
      // ---------- d2 ----------
      { k: 'sub', d: 2, n: 6, f: function (r, H, i) {
        var p = [H.ri(r, 2, 9), sg(r, 2, 9), sg(r, 2, 9)], q = [H.ri(r, 2, 9), (i % 2 ? 1 : -1) * H.ri(r, 2, 9), sg(r, 2, 9)], s = ad(p, q, -1); if (!ok(s)) return null;
        var A = P(p), C = P(q), ask = i === 4 ? '從 ' + A + ' 減去 ' + C + '，得到哪一個多項式？' : i === 5 ? A + ' 比 ' + C + ' 多多少？（用多項式表示）' : '計算 (' + A + ') − (' + C + ')。';
        return H.Q(ask, '減掉整個括號，裡面每一項都要變號：' + P(p) + lt([1].concat(q.map(function (x) { return -x; })), ['#', 'x²', 'x', '']).replace('#', '') + '＝' + B(S(s)) + '。',
          H.ex(S(s), { err: [[S([s[0], p[1] + q[1], p[2] + q[2]]), '只有第一項變號了，後面每一項也要變號。', 'polyneg'], [S([s[0], s[1], p[2] + q[2]]), '最後的常數項也要變號。', 'polyneg'], [S(ad(p, q)), '這是相加，題目是相減。', 'read']] }), { p: p, q: q });
      } },
      { k: 'val', d: 2, n: 4, f: function (r, H, i) {
        var x = i === 3 ? H.ri(r, 3, 5) : i === 2 ? -0.5 : -H.pick(r, i ? [4, 6] : [3, 5]), X = i === 2 ? H.R(-1, 2) : x, a = i === 2 ? 4 * H.ri(r, 2, 4) : H.ri(r, 2, 4), b = i === 2 ? 2 * sg(r, 2, 5) : sg(r, 2, 6), c = sg(r, 1, 9); if (i === 3) a = -a;
        var v = a * x * x + b * x + c, ex = H.fmt(a) + '×' + pn(X) + '²' + (b < 0 ? '−' + -b : '＋' + b) + '×' + pn(X) + (c < 0 ? '−' + -c : '＋' + c);
        return H.Q('x＝' + H.fmt(X) + ' 時，' + P([a, b, c]) + ' 的值是多少？', (i === 3 ? '先算次方再乘，負號最後才看' : '負數代進去要加括號，先算次方') + '：' + ex + '＝' + lt([a * x * x, b * x, c], ['', '', '']).replace(/ /g, '') + '＝<b>' + H.fmt(v) + '</b>。',
          H.num(v, { neg: true, err: [i === 3 ? [-a * x * x + b * x + c, '只有 ' + x + ' 平方，前面的負號還在。', 'powng'] : [-a * x * x + b * x + c, '(' + H.fmt(X) + ')² 是負負得正。', 'powng'], [a * a * x * x + b * x + c, '只有 x 平方，' + H.fmt(a) + ' 不用平方。', 'powmul'], [a * x * x - b * x + c, 'x 項的正負號算反了。', 'xsub']] }), { p: [a, b, c], x: x });
      } },
      { k: 'mix', d: 2, n: 4, f: function (r, H, i) {
        var p = [H.ri(r, 2, 8), sg(r, 1, 8), sg(r, 1, 8)], q = [H.ri(r, 1, 5), sg(r, 1, 8), sg(r, 1, 8)], t = [i % 2 ? H.ri(r, 1, 5) : 0, sg(r, 2, 7), sg(r, 1, 8)], a = [1, -1, -1, -1][i], b = [-1, 1, -1, 1][i];
        var s = ad(ad(p, q, a), t, b), W = function (m, k) { return k > 0 ? m : m.map(function (x, j) { return j === m.findIndex(Boolean) ? -x : x; }); }, bad = ad(ad(p, W(q, a)), W(t, b)); if (!ok(s)) return null;   // W：只有第一項變號
        return H.Q('化簡 (' + P(p) + ')' + (a > 0 ? ' ＋ ' : ' − ') + '(' + P(q) + ')' + (b > 0 ? ' ＋ ' : ' − ') + '(' + P(t) + ')。', '括號前面是減號的，裡面每一項變號；是加號的不變。再合併：x² 項的係數是 ' + H.fmt(s[0]) + '，x 項是 ' + H.fmt(s[1]) + '，常數項是 ' + H.fmt(s[2]) + '。答案是 ' + B(S(s)) + '。',
          H.ex(S(s), { err: [[S(bad), '減號後面的括號，每一項都要變號，不是只變第一項。', 'polyneg'], [S(ad(ad(p, q), t)), '看清楚括號前面是加還是減。', 'read']] }), { p: p, q: q, t: t, a: a, b: b });
      } },
      { k: 'miss', d: 2, n: 3, f: function (r, H, i) {
        var a = H.ri(r, 4, 9), b = sg(r, 2, 9), c = sg(r, 2, 9), d = H.ri(r, 2, 9), p, q, bad, k = i === 2 ? 1 : -1, A, C; if (a === d || b === c || b === -c) return null;
        if (i === 0) { p = [a, 0, b]; q = [d, c, 0]; bad = [a - d, 0, b - c]; }
        else if (i === 1) { p = [a, b, 0]; q = [0, d, c]; bad = [a - d, b - c, 0]; }
        else { p = [-a, 0, b]; q = [d, c, 0]; bad = [d - a, 0, b + c]; }
        A = i === 2 ? T([[b, 0], [-a, 2]]) : P(p); C = i === 2 ? T([[c, 1], [d, 2]]) : P(q); var s = ad(p, q, k); if (!ok(s)) return null;
        return H.Q('計算 (' + A + ')' + (k > 0 ? ' ＋ ' : ' − ') + '(' + C + ')。', '先把同一種的對齊，缺的那一項當成 0。' + (k > 0 ? '' : '減掉的每一項都要變號。') + 'x² 項 ' + H.fmt(s[0]) + '，x 項 ' + H.fmt(s[1]) + '，常數項 ' + H.fmt(s[2]) + '，答案是 ' + B(S(s)) + '。',
          H.ex(S(s), { err: [[S(bad), '照順序一個對一個合併了。要看是不是同類項。', 'polyadd'], k > 0 ? [S(ad(p, q, -1)), '這是相減，題目是相加。', 'read'] : [S([p[0] - q[0], i ? p[1] - q[1] : -p[1] + q[1], i ? q[2] : p[2]]), '減掉的每一項都要變號。', 'polyneg']] }), { p: p, q: q, k: k });
      } },
      { k: 'mis', d: 2, n: 2, f: function (r, H, i) {
        var p = [H.ri(r, 4, 9), sg(r, 2, 9), sg(r, 2, 9)], q = [H.ri(r, 1, 3), sg(r, 2, 9), sg(r, 2, 9)], w = i ? H.pick(r, [2, 3]) : 1, V6 = ['x²', 'x', '', 'x²', 'x', ''], G = function (a, b) { return '(' + lt([a, b], ['', '']) + ')'; };
        var m = w === 1 ? [-q[0], q[1], q[2]] : q.map(function (x) { return -x; }), l1 = lt(p.concat(m), V6), m2 = w === 2 ? [m[0], q[1], m[2]] : m, s = ad(p, m2), l3 = w === 3 ? P([s[0] + s[1], 0, s[2]]) : P(s); if (!ok(s) || !ok(ad(p, q, -1)) || !(s[0] + s[1])) return null;
        var l2 = G(p[0], m2[0]) + 'x² ＋ ' + G(p[1], m2[1]) + 'x ＋ ' + G(p[2], m2[2]), E = '(' + P(p) + ') − (' + P(q) + ')', N = ['三步都對', '第 ① 步', '第 ② 步', '第 ③ 步'];
        return H.Q('小宇計算 ' + E + '：<br>① ＝' + l1 + '<br>② ＝' + l2 + '<br>③ ＝' + l3 + '<br>他從哪一步開始錯？', ['', '減掉括號，裡面每一項都要變號，① 只變了第一項', '① 是對的。② 把 x 項放在一起時，' + H.fmt(-q[1]) + 'x 的正負號寫反了', '①、② 都對。③ 把 x² 和 x 加在一起，可是它們不是同類項'][w] + '，所以是<b>' + N[w] + '</b>。正確答案是 ' + show(S(ad(p, q, -1))) + '。',
          H.mce(w, [1, 2, 3, 0].filter(function (x) { return x !== w; }).map(function (x) { return [x, w === 3 ? 'polyadd' : 'polyneg']; }), function (x) { return N[x]; }), { E: E, l: [l1, l2, l3] });
      } },
      // ---------- d3 ----------
      { k: 'inv', d: 3, n: 4, f: function (r, H, i) {
        var a = [H.ri(r, 1, 6), sg(r, 2, 8), sg(r, 1, 8)], b = [H.ri(r, 2, 9), sg(r, 2, 8), sg(r, 1, 8)], A = P(a), C = P(b), s = i === 1 ? ad(a, b, -1) : i === 2 ? ad(a, b) : ad(b, a, -1); if (!ok(s) || a[0] === b[0]) return null;
        var q = ['(' + A + ') ＋ □＝' + C + '。□ 是哪一個多項式？', '(' + A + ') − □＝' + C + '。□ 是哪一個多項式？', '□ − (' + A + ')＝' + C + '。□ 是哪一個多項式？', '有一個多項式，加上 ' + A + ' 以後變成 ' + C + '。這個多項式是什麼？'][i];
        var how = ['□＝和−已知的加數', '□＝被減數−差', '□＝差＋減數', '要找的＝和−加上去的'][i], F = i === 1 ? '(' + A + ')−(' + C + ')' : i === 2 ? '(' + C + ')＋(' + A + ')' : '(' + C + ')−(' + A + ')';
        return H.Q(q, how + '＝' + F + '＝' + B(S(s)) + '。', H.ex(S(s), { err: [i === 2 ? [S(ad(b, a, -1)), '□ 是被減數，要用差加回減數。', 'eqmov'] : [S(ad(a, b)), i === 1 ? '□ 是減數，要用 ' + A + ' 去減。' : '要用減的，才能找回加數。', 'eqmov'], i === 2 ? [S(ad(a, b, -1)), '□ 是被減數，要用加的。', 'eqmov'] : [S(s.map(function (x) { return -x; })), '減的順序反了。', 'eqmov']] }), { a: a, b: b, i: i });
      } },
      { k: 'par', d: 3, n: 3, f: function (r, H, i) {
        var m = H.ri(r, 2, 9), b = sg(r, 2, 9), n = [sg(r, 2, 9), sg(r, 2, 9), H.ri(r, 1, 4), sg(r, 2, 9)], k = i === 1 ? 1 : -1, ans = -k * b, E, w, xs; if (m === n[2]) return null;
        if (i === 2) { xs = n[0] - n[1]; if (!xs) return null; b = Math.abs(b); ans = b; E = '(ax²' + lt([1, n[0], n[3]], ['#', 'x', '']).replace('#', '') + ') − (' + P([b, n[1], n[2]]) + ')'; w = '化簡以後是一次多項式'; }
        else { E = '(' + m + 'x² ＋ ax' + lt([1, n[0]], ['#', '']).replace('#', '') + ')' + (k > 0 ? ' ＋ ' : ' − ') + '(' + P([n[2], b, n[1]]) + ')'; w = '化簡以後沒有 x 項'; }
        var t = i === 2 ? 'x²' : 'x', c = 'a' + (k * b < 0 ? '−' : '＋') + Math.abs(b);
        return H.Q('a 是一個數。' + E + ' ' + w + '。a 是多少？', (i === 2 ? '一次多項式沒有 x² 項，也就是 x² 項的係數是 0。' : '沒有 x 項，就是 x 項的係數是 0。') + t + ' 項合併是 (' + c + ')' + t + '，' + c + '＝0，所以 a＝<b>' + H.fmt(ans) + '</b>。',
          H.num(ans, { neg: true, err: [[-ans, t + ' 項的係數合起來要是 0，正負號再看一次。', 'polyneg'], [0, 'a 是 0 的話，另一個括號的 ' + t + ' 項還在。', 'polydeg']] }), { E: E, w: i === 2 ? 2 : 1 });
      } },
      { k: 'twice', d: 3, n: 2, f: function (r, H, i) {
        var a = [H.ri(r, 3, 9), sg(r, 2, 9), sg(r, 2, 9)], b = [H.ri(r, 1, 4), sg(r, 2, 6), sg(r, 1, 6)], k = i ? 1 : -1, wr = ad(a, b, -k), an = ad(a, b, k); if (!ok(wr) || !ok(an)) return null;
        return H.Q('小安要把一個多項式' + (i ? '加上 ' : '減去 ') + P(b) + '，卻看成' + (i ? '減去' : '加上') + '，算出 ' + P(wr) + '。正確的答案是什麼？', '先找回原來的多項式：' + (i ? '把減掉的加回來' : '把加上的減掉') + '，是 ' + show(S(a)) + '。再照題目' + (i ? '加上 ' : '減去 ') + P(b) + '，得到 ' + B(S(an)) + '。',
          H.ex(S(an), { err: [[S(a), '這是原來的多項式，還要再' + (i ? '加' : '減') + '一次。', 'setx'], [S(ad(wr, b, -k)), '方向反了，越錯越遠。', 'read']] }), { a: a, b: b, k: k });
      } },
      { k: 'cmpd', d: 3, n: 1, f: function (r, H) {
        var n = H.ri(r, 2, 4), T2 = { all: '一定是 ' + n + ' 次', sum: '一定是 ' + 2 * n + ' 次', some: '可能不到 ' + n + ' 次', none: '一定不到 ' + n + ' 次' };
        return H.Q('兩個 ' + n + ' 次多項式相加，和不是 0。和的次數是哪一種情形？', '最高次項的係數一正一負時會抵消，例如 (' + T([[3, n], [1, 1]]) + ')＋(' + T([[-3, n], [2, 0]]) + ')＝x＋2，只剩 1 次。不抵消時才是 ' + n + ' 次，所以<b>' + T2.some + '</b>。',
          H.mce('some', [['all', 'polydeg'], ['sum', 'explaw'], ['none', 'polydeg']], function (x) { return T2[x]; }), { n: n });
      } },
      // ---------- 應用題 ----------
      { k: 'wPeri', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 2, 5), p = H.ri(r, 1, 9), b = H.ri(r, 1, 4), q = H.ri(r, 2, 9), s = i ? [0, 2 * a + b, 2 * p + q] : [0, 2 * a + 2 * b, 2 * p + 2 * q], A = P([0, a, p]), C = P([0, b, q]); if (a <= b || p === q) return null;
        return H.Q(i ? '一個等腰三角形的花圃，兩腰都是 (' + A + ') 公尺，底邊是 (' + C + ') 公尺。繞一圈是多少公尺？（用 x 表示）' : '一塊長方形的球場，長 (' + A + ') 公尺、寬 (' + C + ') 公尺。周長是多少公尺？（用 x 表示）',
          (i ? '兩個腰加一個底：2(' + A + ')＋(' + C + ')' : '周長是 2 個長加 2 個寬：2(' + A + ')＋2(' + C + ')') + '＝' + P([0, 2 * a, 2 * p]) + ' ＋ ' + P(i ? [0, b, q] : [0, 2 * b, 2 * q]) + '＝' + B(S(s)) + ' 公尺。',
          H.ex(S(s), { suf: '公尺', err: [[S([0, a + b, p + q]), i ? '等腰三角形有兩個腰，只加了一個。' : '只加了一個長和一個寬，還要乘 2。', 'read'], [S(i ? [0, 2 * a + b, p + q] : [0, 2 * a + 2 * b, p + q]), '乘 2 的時候，括號裡的常數也要乘。', 'distr']] }), { a: a, p: p, b: b, q: q, i: i });
      } },
      { k: 'wMoney', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 5, 8), p = 10 * H.ri(r, 6, 12), b = H.ri(r, 1, 2), q = 5 * H.ri(r, 2, 6), c = H.ri(r, 1, 2), t = 5 * H.ri(r, 1, 5), s; if (q === t) return null;
        if (i) { s = [0, a - b - c, p - q - t]; return H.Q('小宇有 (' + P([0, a, p]) + ') 元，買筆花了 (' + P([0, b, q]) + ') 元，買本子花了 (' + P([0, c, t]) + ') 元。還剩多少元？（用 x 表示）', '花掉的兩筆都要減，而且每一項都要變號：' + P([0, a, p]) + '−(' + P([0, b, q]) + ')−(' + P([0, c, t]) + ')＝' + B(S(s)) + ' 元。',
          H.ex(S(s), { suf: '元', err: [[S([0, a - b - c, p + q + t]), '減掉括號，裡面的常數也要變成減。', 'polyneg'], [S([0, a - b, p - q]), '還有買本子的錢沒有減。', 'read']] }), { a: a, p: p, b: b, q: q, c: c, t: t, i: i }); }
        s = [0, 2 * a - b, 2 * p - q];
        return H.Q('姊姊有 (' + P([0, a, p]) + ') 元，小安的錢比姊姊少 (' + P([0, b, q]) + ') 元。兩個人一共有多少元？（用 x 表示）', '小安有 (' + P([0, a, p]) + ')−(' + P([0, b, q]) + ')＝' + P([0, a - b, p - q]) + ' 元。再加上姊姊的 ' + P([0, a, p]) + '，一共 ' + B(S(s)) + ' 元。',
          H.ex(S(s), { suf: '元', err: [[S([0, a - b, p - q]), '這是小安的錢，還要加上姊姊的。', 'setx'], [S([0, 2 * a - b, 2 * p + q]), '「少」是減掉一整個括號，常數也要減。', 'polyneg'], [S([0, a + b, p + q]), '「少 ' + P([0, b, q]) + '」不是「有 ' + P([0, b, q]) + '」。', 'setup']] }), { a: a, p: p, b: b, q: q, i: i });
      } },
      { k: 'wTicket', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 2, 4), b = H.ri(r, 2, 5), c = 10 * H.ri(r, 3, 9), x = 10 * H.ri(r, 18, 30); if (a === b) return null;
        if (i) { var v = a * x + b * (x - c); return H.Q('遊樂園的大人票一張 ' + x + ' 元，兒童票比大人票便宜 ' + c + ' 元。買 ' + a + ' 張大人票和 ' + b + ' 張兒童票，一共要多少元？', '設大人票一張 x 元，總價是 ' + a + 'x＋' + b + '(x−' + c + ')＝' + (a + b) + 'x−' + b * c + '。x 用 ' + x + ' 代進去：' + (a + b) + '×' + x + '−' + b * c + '＝<b>' + v + '</b> 元。',
          H.num(v, { suf: '元', err: [[a * x + b * x - c, '每一張兒童票都便宜 ' + c + ' 元，' + b + ' 張都要算。', 'distr'], [(a + b) * (x - c), '只有兒童票比較便宜，大人票還是 ' + x + ' 元。', 'read']] }), { a: a, b: b, c: c, x: x },
          { setupOpts: [a + '×' + x + '＋' + b + '×(' + x + '−' + c + ')', [a + '×' + x + '＋' + b + '×' + x + '−' + c, 'distr'], [a + '×(' + x + '−' + c + ')＋' + b + '×' + x, 'read']] }); }
        return H.Q('博物館的大人票一張 x 元，學生票比大人票便宜 ' + c + ' 元。買 ' + a + ' 張大人票和 ' + b + ' 張學生票，一共要多少元？（用 x 表示，要化簡）', '學生票一張是 (x−' + c + ') 元。總價＝' + a + 'x＋' + b + '(x−' + c + ')＝' + a + 'x＋' + b + 'x−' + b * c + '＝' + B(S([0, a + b, -b * c])) + ' 元。',
          H.ex(S([0, a + b, -b * c]), { suf: '元', err: [[S([0, a + b, -c]), '每一張學生票都便宜 ' + c + ' 元，' + b + ' 張都要算。', 'distr'], [S([0, a + b, -(a + b) * c]), '只有學生票比較便宜，大人票沒有。', 'read']] }), { a: a, b: b, c: c });
      } },
      { k: 'wBox', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 2, 5), p = H.ri(r, 1, 12), b = H.ri(r, 1, 3), q = H.ri(r, 2, 15), n = H.ri(r, 3, 4), A = P([0, a, p]), C = P([0, b, q]), d = 2 * a - (n - 1) * b, e = 2 * p - (n - 1) * q, up = [0, 3 * a + b, 3 * p + q], dn = [0, a + n * b, p + n * q]; if (d <= 0) return null;
        var head = '大紙箱一個高 (' + A + ') 公分，小紙箱一個高 (' + C + ') 公分。甲堆疊 3 個大的、1 個小的；乙堆疊 1 個大的、' + n + ' 個小的。';
        if (i) {
          var x = -e / d, h = a * x + p;   // n＝3 時一樣高就代表大小紙箱一樣高，不合理
          if (n === 3 || e >= 0 || d < 2 || x !== Math.floor(x) || x < 4 || x > 15 || h > 60 || h === x) return null;
          return H.Q(head + '兩堆剛好一樣高。x 是多少？', '甲堆高 ' + P(up) + '，乙堆高 ' + P(dn) + '。一樣高就是 ' + P(up) + '＝' + P(dn) + '，移項得 ' + P([0, d, 0]) + '＝' + -e + '，x＝<b>' + x + '</b>。',
            H.num(x, { err: [[h, '這是大紙箱的高，題目問 x。', 'setx'], [H.R(up[2] + dn[2], d), '常數移到另一邊要變號。', 'eqmov']] }), { a: a, p: p, b: b, q: q, n: n, i: i },
            { setupOpts: ['3(' + A + ')＋(' + C + ')＝(' + A + ')＋' + n + '(' + C + ')', ['3(' + A + ')＋(' + C + ')＝(' + A + ')＋(' + C + ')', 'read'], ['3(' + A + ')＋' + n + '(' + C + ')＝(' + A + ')＋(' + C + ')', 'setup']] });
        }
        if (e <= 0) return null;
        return H.Q(head + '甲堆比乙堆高多少公分？（用 x 表示）', '甲堆高 3(' + A + ')＋(' + C + ')＝' + P(up) + '，乙堆高 (' + A + ')＋' + n + '(' + C + ')＝' + P(dn) + '。相減時每一項都要變號，是 ' + B(S([0, d, e])) + ' 公分。',
          H.ex(S([0, d, e]), { suf: '公分', err: [[S([0, d, up[2] + dn[2]]), '減掉乙堆時，常數也要變成減。', 'polyneg'], [S(ad(up, dn)), '這是兩堆的總高，題目問相差多少。', 'read']] }), { a: a, p: p, b: b, q: q, n: n, i: i });
      } }
    ],
    lit: [{ id: 'g8a2-L1',
      ctx: { cap: '文具店的收入', text: '一枝原子筆賣 x 元，一本筆記本比一枝原子筆貴 15 元。下面是今天賣出的數量。收入＝單價×數量。', table: [['', '原子筆', '筆記本'], ['上午', '8 枝', '3 本'], ['下午', '12 枝', '7 本']], src: '數字是假設的' },
      qs: [
        { q: '上午的收入是多少元？（用 x 表示，要化簡）', d: 1, t: 'ex', a: ['11x＋45'], keys: 'x', suf: '元', err: [['11x＋15', '每一本筆記本都貴 15 元，3 本要乘 3。', 'distr'], ['24x＋45', '8x 和 3x 是相加，不是相乘。', 'xlike']], why: '筆記本一本 (x＋15) 元。上午是 8x＋3(x＋15)＝8x＋3x＋45＝<b>11x＋45</b> 元。', v: { a: [8, 3], b: [0, 0] } },
        { q: '下午的收入比上午多多少元？（用 x 表示，要化簡）', d: 2, t: 'ex', a: ['8x＋60'], keys: 'x', suf: '元', err: [['8x＋150', '減掉上午的收入時，每一項都要變號。', 'polyneg'], ['19x＋105', '這是下午的收入，還要減掉上午的。', 'setx'], ['8x＋15', '下午多賣了 4 本筆記本，每一本都貴 15 元。', 'distr']], why: '下午多賣 4 枝筆、4 本筆記本，多收 4x＋4(x＋15)＝<b>8x＋60</b> 元。用下午的收入減上午的也一樣。', v: { a: [12, 7], b: [8, 3] } },
        { q: '今天一整天的收入是 750 元。一本筆記本賣多少元？', d: 3, t: 'num', a: H.R(35), suf: '元', err: [[20, '這是一枝原子筆的價錢，題目問筆記本。', 'setx'], [40, '750 裡面有筆記本貴的 10×15＝150 元，要先扣掉再除以 30。', 'setup']], why: '一整天賣出 20 枝筆、10 本筆記本：20x＋10(x＋15)＝30x＋150＝750，x＝20。筆記本是 20＋15＝<b>35</b> 元。', v: { p: 20, n: 10, S: 750 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
