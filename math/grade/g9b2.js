/* 國三 九下 1-2 二次函數圖形與最大值、最小值（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：y＝a(x−h)²＋k 的頂點、對稱軸、平移、最大值或最小值、和坐標軸的交點。不考：把 y＝ax²＋bx＋c 配方、利潤和面積的最大值應用題。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。拋物線都用 H.plane 的 par，照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, R = H.R, F = function (x) { return H.fmt(typeof x === 'number' && x % 1 ? R(Math.round(x * 100), 100) : x, 'dec'); }, show = H.exShow, plane = H.plane, abs = Math.abs, OR = '#d9480f';
  var sg = function (r) { return H.pick(r, [-1, 1]); };
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };                 // 負數加括號
  var pm = function (x) { return (x < 0 ? '−' : '＋') + abs(x); };
  var PT = function (x, y) { return '(' + F(x) + ', ' + F(y) + ')'; };
  var N = function (a) { a = R(a); return a[0] / a[1]; };
  var fs = function (a) { a = R(a); return (a[0] < 0 ? '−' : '') + abs(a[0]) + (a[1] > 1 ? '/' + a[1] : ''); };   // 分數 → '−2/3'
  var fa = function (a) { a = R(a); return H.fmt(a); };
  // a(x−h)²＋k 的字串（給選項、驗算）；Y＝顯示「y＝…」
  var S = function (a, h, k) { a = R(a); return (a[1] === 1 && abs(a[0]) === 1 ? (a[0] < 0 ? '−' : '') : fs(a)) + (h ? '(x' + pm(-h) + ')²' : 'x²') + (k ? pm(k) : ''); };
  var Y = function (s) { return 'y＝' + show(s); };
  var pic = function (a, h, k, o) { o = o || {}; o.rg = 6; o.cs = 22; o.par = [[N(a), h, k]]; o.label = o.label || '坐標平面上的一條拋物線'; return plane(o); };
  var seen = function (t) { return ['(x−3)²＋2', '−2(x＋1)²＋5', '2(x−4)²−1', '(x＋2)²−3', '−(x−2)²＋7'].indexOf(t) >= 0; };   // 動畫 DP 已經教過的
  // 抽 h、k：都不是 0，而且絕對值不一樣（一樣的話讀反、變號也會對）
  var hk = function (r, a, m, n) { var h = sg(r) * H.ri(r, 1, m), k = sg(r) * H.ri(r, 1, n); return abs(h) === abs(k) || seen(S(a, h, k)) ? null : [h, k]; };
  var onX = function (a, h, k) { return abs(N(a) * (5.7 - h) * (5.7 - h) + k) < 1.5; };   // 曲線會壓到 x 軸的「x」字
  // 圖用的一組：頂點在格子裡、開口那一邊看得到
  var pk = function (r, s) { var a = H.pick(r, [R(s), R(s, 2), R(2 * s)]), p = hk(r, a, 4, 4); return !p || p[1] * s > 1 || onX(a, p[0], p[1]) ? null : [a, p[0], p[1]]; };
  var inside = function (h) { return '括號 (x' + (h > 0 ? ' − ' : ' ＋ ') + abs(h) + ') 要變成 0，x 是 ' + F(h); };
  var vErr = function (h, k) { return [[H.tup(-h, k), '讓括號變成 0 的 x 才是頂點的 x，正負號反了。', 'vertex'], [H.tup(k, h), '先寫 x、再寫 y，兩個放反了。', 'xyswp'], [H.tup(h, -k), '括號外面的數就是頂點的 y，不用變號。', 'vertex']]; };

  MG.unit({
    id: 'g9b2', pending: '待課本核對', e0: 'vertex', keys: '/',
    cards: [
      { t: 'y＝a(x−h)² ＋ k 的頂點是 (h, k)，對稱軸是直線 x＝h。',
        ex: 'y＝3(x ＋ 5)² − 2：括號要變成 0，x 是 −5，這時 y＝−2。頂點是 <b>(−5, −2)</b>，對稱軸是 <b>x＝−5</b>。',
        why: '平方最小是 0，圖形就在括號變成 0 的地方轉彎。看到「加 5」，x 要是 −5 才會變成 0。' },
      { t: '最大值、最小值都是頂點的 y。a 是正的有最小值，a 是負的有最大值。',
        ex: 'y＝−(x − 1)² ＋ 4：a 是負的，開口向下，x＝1 時 y 有<b>最大值 4</b>。',
        why: '開口向下，頂點就是最高的地方。題目問「值」是問 y；問「x 是多少的時候」才回答 1。',
        svg: pic(-1, 1, 4, { pts: [[1, 4]], label: '拋物線 y＝−(x−1)²＋4，頂點 (1, 4)' }) },
      { t: '平移：a 不變，只要看頂點搬到哪裡。',
        ex: '把 y＝2x² 向左平移 4 個單位，再向下平移 1 個單位：頂點從 (0, 0) 搬到 (−4, −1)，式子是 <b>y＝2(x ＋ 4)² − 1</b>。',
        why: '整條搬家，胖瘦和方向都沒有變，所以 a 一樣。先找新的頂點，再寫式子，就不會弄錯加減。' },
      { t: '和 y 軸的交點：代 x＝0。',
        ex: 'y＝2(x − 3)² − 5：x＝0 時，y＝2×9 − 5＝13，交在 <b>(0, 13)</b>。',
        why: 'y 軸上的點 x 都是 0。後面的 −5 是頂點的高度，不是和 y 軸相交的高度。' },
      { t: '和 x 軸的交點：代 y＝0，再解方程式。',
        ex: 'y＝(x ＋ 2)² − 9：(x ＋ 2)²＝9，x ＋ 2＝3 或 −3，所以 <b>x＝1 或 −5</b>。',
        why: '頂點在 x 軸下面、開口向上，會穿過 x 軸兩次。頂點剛好在 x 軸上只有 1 個；頂點在上面又往上開，就沒有交點。',
        svg: pic(1, -2, -4, { pts: [[-4, 0], [0, 0]], label: '開口向上、頂點在 x 軸下面，和 x 軸交在兩點' }) },
      { t: '知道頂點和另外一點，就能找出 a。',
        ex: '頂點 (2, −1)，通過 (5, 8)：設 y＝a(x − 2)² − 1，放進去 8＝9a − 1，a＝<b>1</b>。',
        why: '頂點已經告訴我們 h 和 k，只剩 a 不知道，用一個點就能算出來。' }
    ],
    learn: [
      { steps: 'A', title: '跟著頂點搬家', k: ['mov', 'eqn'], frames: [
        { t: 'y＝−[[1/2]]x² 的頂點在 (0, 0)。把它向左平移 2 個單位，再向上平移 3 個單位。', svg: plane({ rg: 6, cs: 22, par: [[-0.5, 0, 0]], pts: [[0, 0]], label: '拋物線 y＝−1/2 x²' }) },
        { t: '先搬頂點：向左 2，x 變成 −2；向上 3，y 變成 3。', m: '(0, 0) → (−2, 3)' },
        { t: '整條線一起搬。橘色是搬完的樣子，胖瘦沒有變，a 還是 −[[1/2]]。', svg: plane({ rg: 6, cs: 22, par: [[-0.5, 0, 0], [-0.5, -2, 3, OR]], pts: [[-2, 3]], label: '平移前（藍）和平移後（橘）的拋物線' }) },
        { t: '頂點是 (−2, 3)，括號要在 x＝−2 時變成 0，所以是 x ＋ 2。', m: 'y＝−[[1/2]](x ＋ 2)² ＋ 3' }] },
      { steps: 'B', title: '找和 x 軸的交點', k: ['xi', 'cnt'], frames: [
        { t: 'y＝(x ＋ 1)² − 4 和 x 軸交在哪裡？先看圖：有兩個交點。', svg: pic(1, -1, -4, { label: '拋物線 y＝(x＋1)²−4' }) },
        { t: 'x 軸上的點 y 都是 0，代 y＝0。', m: '(x ＋ 1)² − 4＝0' },
        { t: '把 4 移過去。平方是 4 的數有 2 和 −2。', m: 'x ＋ 1＝2 或 −2' },
        { t: '再減 1，得到兩個 x。它們離對稱軸 x＝−1 都是 2 格。', m: 'x＝1 或 −3' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'ver', d: 1, n: 6, f: function (r, H, i) {
        var s = i % 2 ? -1 : 1, a, p, h, k, q, f;
        if (i > 3) { p = pk(r, s); if (!p) return null; h = p[1]; k = p[2]; q = i === 4 ? '下圖拋物線的頂點坐標是多少？' : '看圖，這條拋物線最高的點在哪裡？寫出它的坐標。';
          return H.Q(q, '頂點是拋物線轉彎的地方，也就是最' + (s > 0 ? '低' : '高') + '的點。它在 y 軸的' + (h > 0 ? '右' : '左') + '邊 ' + abs(h) + ' 格、x 軸的' + (k > 0 ? '上' : '下') + '面 ' + abs(k) + ' 格，所以是 <b>' + PT(h, k) + '</b>。',
            H.nums([h, k], ['x', 'y'], { form: 'pt', err: [[H.tup(k, h), '先寫左右（x），再寫上下（y）。', 'xyswp'], [H.tup(-h, k), '看清楚頂點在 y 軸的左邊還是右邊。', 'quad'], [H.tup(h, -k), '看清楚頂點在 x 軸的上面還是下面。', 'quad']] }), { pic: 1 }, { svg: pic(p[0], h, k) }); }
        a = R(s * H.ri(r, 1, 5)); p = hk(r, a, 8, 9); if (!p) return null; h = p[0]; k = p[1]; f = i === 3 ? (k < 0 ? '−' : '') + abs(k) + S(a, h, 0) : S(a, h, k);   // i＝3：k 寫在前面
        return H.Q(Y(f) + ' 的圖形，頂點坐標是多少？', inside(h) + '，這時 y＝' + F(k) + '。頂點是 <b>' + PT(h, k) + '</b>。', H.nums([h, k], ['x', 'y'], { form: 'pt', err: vErr(h, k) }), { f: f });
      } },
      { k: 'ax', d: 1, n: 5, f: function (r, H, i) {
        var s = sg(r), a, p, h, k;
        if (i === 3) { h = sg(r) * H.ri(r, 2, 6); k = H.ri(r, 2, 6); var m = h - k, n = h + k, y = sg(r) * H.ri(r, 2, 9); if (!m || !n || abs(m) === abs(n)) return null;
          return H.Q('一條拋物線通過 ' + PT(m, y) + ' 和 ' + PT(n, y) + '，對稱軸是直線 x＝c。c 是多少？', '兩個點一樣高，所以左右對稱，對稱軸在正中間：(' + F(m) + (n < 0 ? '−' : '＋') + abs(n) + ')÷2＝<b>' + F(h) + '</b>。',
            H.num(h, { neg: true, err: [[m + n, '要找正中間，加起來還要除以 2。', 'symax'], [k, '這是點到對稱軸的距離，題目問對稱軸在哪裡。', 'read'], [y, '這是兩個點的高度，對稱軸是直的線，看 x。', 'hv']] }), { m: m, n: n }); }
        if (i === 4) { p = pk(r, 1); if (!p) return null; h = p[1]; k = p[2]; return H.Q('下圖拋物線的對稱軸是直線 x＝c。c 是多少？', '對稱軸通過頂點，是直直的一條線。頂點的 x 坐標是 ' + F(h) + '，所以 c＝<b>' + F(h) + '</b>。', H.num(h, { neg: true, err: [[k, '這是頂點的 y，對稱軸要看頂點的 x。', 'hv'], [-h, '看清楚頂點在 y 軸的左邊還是右邊。', 'quad']] }), { pic: 1 }, { svg: pic(p[0], h, k) }); }
        a = R(s * H.ri(r, 1, 5)); p = hk(r, a, 9, 9); if (!p) return null; h = p[0]; k = p[1];
        return H.Q(Y(S(a, h, k)) + ' 圖形的對稱軸是直線 x＝c。c 是多少？', '對稱軸通過頂點。' + inside(h) + '，所以 c＝<b>' + F(h) + '</b>。', H.num(h, { neg: true, err: [[-h, '讓括號變成 0 的 x 才是，正負號反了。', 'vertex'], [k, '這是頂點的 y，對稱軸要看頂點的 x。', 'hv']] }), { f: S(a, h, k) });
      } },
      { k: 'mm', d: 1, n: 5, f: function (r, H, i) {
        var s = i % 2 ? -1 : 1, w = s > 0 ? '最小' : '最大', p, a, h, k;
        if (i === 3) { p = pk(r, s); if (!p) return null; h = p[1]; k = p[2]; return H.Q('下圖是一個二次函數的圖形。y 的' + w + '值是多少？', '開口向下，頂點最高。頂點是 ' + PT(h, k) + '，' + w + '值看 y，是 <b>' + F(k) + '</b>。', H.num(k, { neg: true, err: [[h, '這是頂點的 x，最大值要看 y。', 'maxmin'], [-k, '看清楚頂點在 x 軸的上面還是下面。', 'quad']] }), { pic: 1 }, { svg: pic(p[0], h, k) }); }
        a = R(s * H.ri(r, 1, 6)); p = hk(r, a, 9, 12); if (!p) return null; h = p[0]; k = p[1];
        if (i === 4) return H.Q(Y(S(a, h, k)) + '，x 是多少的時候，y 有' + w + '值？', '平方最小是 0，所以括號變成 0 的時候 y 最小。' + inside(h) + '，答案是 <b>' + F(h) + '</b>。', H.num(h, { neg: true, err: [[k, '這是最小值，題目問的是「x 是多少的時候」。', 'maxmin'], [-h, '讓括號變成 0 的 x 才是，正負號反了。', 'vertex']] }), { f: S(a, h, k), x: 1 });
        return H.Q(Y(S(a, h, k)) + ' 的' + w + '值是多少？', show(S(a, h, 0)) + ' ' + (s > 0 ? '最小' : '最大') + '是 0，發生在 x＝' + F(h) + '。這時 y＝' + F(k) + '，所以' + w + '值是 <b>' + F(k) + '</b>。', H.num(k, { neg: true, err: [[h, '這是 x 的值，' + w + '值要看 y。', 'maxmin'], [-h, w + '值是頂點的 y，不是括號裡的數。', 'maxmin'], [N(a) + k, '括號最小是 0，不是 1。', 'maxmin']] }), { f: S(a, h, k) });
      } },
      { k: 'dir', d: 1, n: 3, f: function (r, H, i) {
        var s = i === 1 ? 1 : -1, a, p, h, k, T = function (u, y) { return '有最' + (u ? '小' : '大') + '值 ' + F(y); }; if (i === 2) { p = pk(r, 1); if (!p) return null; a = p[0]; s = 1; h = p[1]; k = p[2]; } else { a = R(s * H.ri(r, 2, 6)); p = hk(r, a, 9, 9); if (!p) return null; h = p[0]; k = p[1]; }
        return H.Q((i === 2 ? '下圖的二次函數' : Y(S(a, h, k)) + ' ') + '有最大值還是最小值？是多少？', (i === 2 ? '' : 'a 是' + (s > 0 ? '正' : '負') + '的，') + '開口向' + (s > 0 ? '上，頂點最低' : '下，頂點最高') + '。頂點是 ' + PT(h, k) + '，看 y，所以<b>' + T(s > 0, k) + '</b>。',
          H.mce(T(s > 0, k), [[T(s < 0, k), 'pardir'], [T(s > 0, h), 'maxmin'], [T(s < 0, h), 'maxmin']]), i === 2 ? { pic: 1 } : { f: S(a, h, k) }, i === 2 ? { svg: pic(a, h, k) } : null);
      } },
      // ---------- d2 ----------
      { k: 'mov', d: 2, n: 5, f: function (r, H, i) {
        var s = sg(r), dx = sg(r) * H.ri(r, 1, 6), dy = sg(r) * H.ri(r, 1, 6), p, a, h, k, g = i > 2; if (abs(dx) === abs(dy)) return null;
        if (g) { p = pk(r, s); if (!p) return null; a = p[0]; h = p[1]; k = p[2]; } else { a = R(s * H.ri(r, 1, 4)); p = i ? hk(r, a, 6, 6) : [0, 0]; if (!p) return null; h = p[0]; k = p[1]; }
        var X = h + dx, Z = k + dy, T = '向' + (dx > 0 ? '右' : '左') + '平移 ' + abs(dx) + ' 個單位，再向' + (dy > 0 ? '上' : '下') + '平移 ' + abs(dy) + ' 個單位'; if (X === Z) return null;
        return H.Q('把' + (g ? '圖中的拋物線' : ' ' + Y(S(a, h, k)) + ' 的圖形') + T + '。新的頂點坐標是多少？', '原來的頂點是 ' + PT(h, k) + '。左右移動改 x：' + F(h) + (dx > 0 ? '＋' : '−') + abs(dx) + '＝' + F(X) + '；上下移動改 y：' + F(k) + (dy > 0 ? '＋' : '−') + abs(dy) + '＝' + F(Z) + '。新的頂點是 <b>' + PT(X, Z) + '</b>。',
          H.nums([X, Z], ['x', 'y'], { form: 'pt', err: [[H.tup(h - dx, k + dy), '向右 x 變大，向左 x 變小，方向反了。', 'vertex'], [H.tup(h + dx, k - dy), '向上 y 變大，向下 y 變小，方向反了。', 'vertex'], [H.tup(h + dy, k + dx), '左右改 x，上下改 y，放反了。', 'xyswp']].concat(i ? [[H.tup(-h + dx, k + dy), g ? '原來的頂點就讀錯了，看清楚它在 y 軸的左邊還是右邊。' : '原來的頂點就讀錯了，讓括號變成 0 的 x 才是。', g ? 'quad' : 'vertex']] : []) }), g ? { pic: 1, dx: dx, dy: dy } : { f: S(a, h, k), dx: dx, dy: dy }, g ? { svg: pic(a, h, k) } : null);
      } },
      { k: 'eqn', d: 2, n: 5, f: function (r, H, i) {
        var a = H.pick(r, [R(2), R(3), R(-1), R(-2), R(-3), R(1, 2), R(-1, 2)]), dx = (i % 2 ? 1 : -1) * H.ri(r, 1, 6), dy = sg(r) * H.ri(r, 1, 6), p = i > 2 ? hk(r, a, 4, 4) : [0, 0]; if (!p || abs(dx) === abs(dy)) return null;
        var h = p[0], k = p[1], X = h + dx, Z = k + dy; if (!X || !Z || abs(X) === abs(Z)) return null;
        return H.Q('把 ' + Y(S(a, h, k)) + ' 的圖形向' + (dx > 0 ? '右' : '左') + '平移 ' + abs(dx) + ' 個單位，再向' + (dy > 0 ? '上' : '下') + '平移 ' + abs(dy) + ' 個單位，會變成哪一個函數的圖形？', '看頂點：' + PT(h, k) + ' 搬到 ' + PT(X, Z) + '。a 不變。括號要在 x＝' + F(X) + ' 時變成 0，所以是 <b>' + Y(S(a, X, Z)) + '</b>。',
          H.mce(S(a, X, Z), [[S(a, -X, Z), 'vertex'], [S(a, X, k - dy), 'vertex'], [S(a, h - dx, k - dy), 'vertex'], [S(H.mul(a, -1), X, Z), 'pardir']], Y), { f: S(a, h, k), dx: dx, dy: dy });
      } },
      { k: 'yi', d: 2, n: 5, f: function (r, H, i) {
        var a = i === 4 ? R(sg(r), H.pick(r, [2, 3])) : R((i % 2 ? -1 : 1) * H.ri(r, 1, 4)), p = hk(r, a, i === 4 ? 6 : 5, 9); if (!p) return null; var h = p[0], k = p[1], y = N(a) * h * h + k; if (abs(h) < 3 || y % 1 || !y) return null;
        return H.Q(Y(S(a, h, k)) + ' 的圖形和 y 軸交在 (0, c)。c 是多少？', 'y 軸上的點 x 是 0。x＝0 時，' + (R(a)[1] === 1 && abs(N(a)) === 1 ? (N(a) < 0 ? 'y＝−' : 'y＝') : 'y＝' + fa(a) + '×') + P(-h) + '²' + ' ' + (k < 0 ? '−' : '＋') + ' ' + abs(k) + '＝' + F(N(a) * h * h) + ' ' + (k < 0 ? '−' : '＋') + ' ' + abs(k) + '＝<b>' + F(y) + '</b>。',
          H.num(y, { neg: true, err: [[k, '這是頂點的高度。和 y 軸相交要代 x＝0。', 'maxmin'], [H.add(H.mul(a, -h), k), '括號算出來還要平方。', 'powmul'], N(a) === 1 ? null : [H.add(H.mul(H.mul(a, h), H.mul(a, h)), k), '先算平方，再乘 ' + fa(a) + '。', 'order'], [H.add(H.mul(a, 2 * h), k), abs(h) + '² 是自己乘自己，不是乘 2。', 'powmul'], [H.sub(k, H.mul(a, h * h)), '平方是正的，再看 a 的正負號。', 'mulsg']].filter(function (e, j, L) { return e && !L.slice(0, j).some(function (g) { return g && H.eq(g[0], e[0]); }); }) }), { f: S(a, h, k) });
      } },
      { k: 'gr', d: 2, n: 4, f: function (r, H, i) {
        var s = [1, -1, -1, 1][i], p = pk(r, s); if (!p || abs(p[1]) < 2 || abs(p[1]) > 3 || abs(p[2]) > 3) return null; var a = R(s), h = p[1], k = p[2], T = S(a, h, k), w = [[S(a, -h, k), 'vertex'], [S(R(-s), h, k), 'pardir'], [S(a, h, -k), 'vertex'], [S(a, k, h), 'xyswp']];
        if (i % 2) return H.Q('哪一個是 ' + Y(T) + ' 的圖形？', 'a 是' + (s > 0 ? '正的，開口向上' : '負的，開口向下') + '。' + inside(h) + '，所以頂點是 <b>' + PT(h, k) + '</b>。', H.mce(T, w, function (t) { var g = /^(−?)\(x([−＋])(\d+)\)²([−＋])(\d+)$/.exec(t), A = g[1] ? -1 : 1, X = g[2] === '−' ? +g[3] : -g[3], Z = g[4] === '−' ? -g[5] : +g[5]; return plane({ rg: 5, cs: 18, par: [[A, X, Z]], label: '開口向' + (A > 0 ? '上' : '下') + '，頂點在 y 軸' + (X > 0 ? '右' : '左') + '邊 ' + abs(X) + ' 格、x 軸' + (Z > 0 ? '上' : '下') + '面 ' + abs(Z) + ' 格' }); }), { f: T });
        return H.Q('下圖的拋物線是哪一個函數的圖形？', '開口向' + (s > 0 ? '上，a 是正的' : '下，a 是負的') + '。頂點是 ' + PT(h, k) + '，括號要在 x＝' + F(h) + ' 時變成 0，所以是 <b>' + Y(T) + '</b>。', H.mce(T, w, Y), { pic: 1 }, { svg: pic(a, h, k) });
      } },
      // ---------- d3 ----------
      { k: 'fa', d: 3, n: 4, f: function (r, H, i) {
        var g = i < 2, d = sg(r) * (g ? H.ri(r, 3, 4) : H.ri(r, 3, 5)), a, h, k, x, y, nm = ['A', 'P'][i];
        if (g) { h = sg(r) * H.ri(r, 1, 3); k = sg(r) * H.ri(r, 1, 5); x = h + d; y = (i ? -1 : 1) * H.ri(r, 2, 9) + k; a = R(y - k, d * d); if (abs(x) > 5 || abs(y) > 5 || !x || !y || a[1] > 4 || onX(a, h, k)) return null; }
        else { a = R((i % 2 ? -1 : 1) * H.ri(r, 2, 5)); h = sg(r) * H.ri(r, 1, 6); k = sg(r) * H.ri(r, 1, 9); x = h + d; y = a[0] * d * d + k; if (!x || !y || [h, k, x, y].map(abs).indexOf(a[0]) >= 0) return null; }
        if (abs(h) === abs(k)) return null;
        return H.Q(g ? '圖中拋物線的頂點是 V，並且通過 ' + nm + ' 點。把它寫成 y＝a(x−h)² ＋ k，a 是多少？' : '拋物線 y＝a(x−h)² ＋ k 的頂點是 ' + PT(h, k) + '，並且通過 ' + PT(x, y) + '。a 是多少？', (g ? '頂點 V' + PT(h, k) + '，' + nm + PT(x, y) + '。' : '') + '頂點告訴我們 y＝' + ('a' + S(1, h, k)).replace(/([−＋])/g, ' $1 ') + '。把 ' + PT(x, y) + ' 放進去：' + F(y) + '＝' + d * d + 'a ' + (k < 0 ? '−' : '＋') + ' ' + abs(k) + '，' + d * d + 'a＝' + F(y - k) + '，a＝<b>' + fa(a) + '</b>。',
          H.ex(fs(a), { pre: 'a＝', keys: '/', err: [[fs(R(y, d * d)), '頂點的 y 是 ' + F(k) + '，要先移過去。', 'eqmov'], [fs(R(y - k, d)), '括號算出來是 ' + F(d) + '，還要平方。', 'powmul'], x + h && (x + h) * (x + h) !== d ? [fs(R(y - k, (x + h) * (x + h))), '括號裡是 x 減 h，正負號反了。', 'vertex'] : null, [fs(R(y + k, d * d)), F(k) + ' 移到另一邊要變號。', 'eqmov']].filter(Boolean) }), { h: h, k: k, x: x, y: y }, g ? { svg: pic(a, h, k, { pts: [[h, k, 'V'], [x, y, nm]], label: '頂點 V、通過 ' + nm + ' 的拋物線' }) } : null);
      } },
      { k: 'xi', d: 3, n: 3, f: function (r, H, i) {
        // i＝2：交點是分數（(x−h)²＝c²/s²）
        var s = i === 2 ? H.ri(r, 2, 3) : 1, a = R(i === 2 ? s * s : (i ? -1 : 1) * H.ri(r, 1, 3)), h = sg(r) * H.ri(r, 1, 6), c = i === 2 ? H.pick(r, [2, 3, 4, 5, 7]) : H.ri(r, 2, 6), m = R(c, s), k = -N(a) * c * c / s / s; if (i === 2 && (c % s === 0 || abs(h) * s === 2 * c) || i < 2 && (abs(h) === c || abs(k) > 60) || abs(h) === abs(k)) return null;
        var w = function (u, t) { return [fs(H.add(u, t)), fs(H.sub(u, t))]; }, q = H.mul(m, m), T = 'x' + (h > 0 ? ' − ' : ' ＋ ') + abs(h), A = w(h, m), M = show(fs(m));
        return H.Q(Y(S(a, h, k)) + ' 的圖形和 x 軸交在兩點。這兩點的 x 坐標是多少？', 'x 軸上的點 y 是 0。' + (abs(k) === N(q) ? '移項得 (' : '移項得 ' + show(S(a, h, 0)) + '＝' + F(-k) + '，兩邊都除以 ' + F(a) + '，(') + T + ')²＝' + show(fs(q)) + '，' + T + '＝' + M + ' 或 −' + M + '，所以 x＝<b>' + show(A[0]) + ' 或 ' + show(A[1]) + '</b>。',
          H.ex(A, { sol: true, pre: 'x＝', keys: '/', err: [[w(-h, m), '括號裡的數移到另一邊要變號。', 'rootsgn'], [w(h, q), '平方是 ' + fa(q) + '，還要開根號。', 'pythag'], [[fs(m), fs(H.mul(m, -1))], '這是整個括號的值，還要再算出 x。', 'setx']].concat(i === 2 ? [[w(h, c), '前面的 ' + F(a) + ' 還沒有除掉。', 'eqdiv']] : []) }), { f: S(a, h, k) });
      } },
      { k: 'cnt', d: 3, n: 3, f: function (r, H, i) {
        var s = i === 0 ? -1 : i === 1 ? 1 : sg(r), a = R(s * H.ri(r, 2, 5)), h = sg(r) * H.ri(r, 1, 7), k = i === 2 ? 0 : H.ri(r, 1, 8), n = [2, 0, 1][i]; if (abs(h) === k) return null;
        return H.Q(Y(S(a, h, k)) + ' 的圖形和 x 軸有幾個交點？', '頂點是 ' + PT(h, k) + '，' + ['在 x 軸上面；a 是負的，開口向下，會往下穿過 x 軸兩次', '在 x 軸上面；a 是正的，開口向上，一直往上走，碰不到 x 軸', '剛好在 x 軸上；其他的點都在 x 軸的同一邊'][i] + '，所以有 <b>' + n + ' 個</b>。', H.mce(n, [0, 1, 2, 3].filter(function (x) { return x !== n; }).map(function (x) { return [x, x === 3 ? 'calc' : 'pardir']; }), function (x) { return F(x) + ' 個'; }), { f: S(a, h, k) });
      } },
      // ---------- 應用題 ----------
      { k: 'wHoop', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.pick(r, [[5, 3, 4], [6, 3, 3.5], [5, 2, 3], [10, 4, 3.6], [8, 4, 3.8], [10, 5, 4.5], [9, 3, 3.2]]), n = p[0], h = p[1], k = p[2], T = '小宇投籃。球離他的水平距離是 x 公尺時，離地面的高度是 y 公尺，' + Y(S(R(-1, n), h, k)) + '。';
        return H.Q(T + (i ? '球飛到最高的時候，離小宇的水平距離是幾公尺？' : '球最高飛到離地面幾公尺？'), '開口向下，頂點 (' + h + ', ' + k + ') 就是最高的地方。' + (i ? '水平距離是 x，所以是 <b>' + h + '</b> 公尺。' : '高度是 y，所以是 <b>' + k + '</b> 公尺。'),
          H.num(i ? h : k, { neg: true, suf: '公尺', nice: 'dec', err: i ? [[k, '這是最高的高度，題目問水平距離。', 'maxmin'], [-h, '讓括號變成 0 的 x 才是，不是 −' + h + '。', 'vertex']] : [[h, '這是球的水平距離，題目問高度。', 'maxmin'], [k - h * h / n, '這是 x＝0，剛出手時的高度。', 'read']].filter(function (e) { return Math.abs(e[0] * 100 % 1) < 1e-9 || e[0] === h; }) }), { n: n, h: h, k: k, i: i });
      } },
      { k: 'wNoz', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.pick(r, i ? [[4, 2, 4], [3, 1, 3], [5, 2, 5], [9, 3, 4], [4, 1, 9]] : [[4, 3, 4], [8, 4, 5], [2, 3, 6], [5, 3, 4], [3, 3, 5], [10, 5, 4]]), n = p[0], h = p[1], k = p[2], m = Math.sqrt(k * n), y = k - h * h / n, f = Y(S(R(-1, n), h, k));
        if (i && (m % 1 || m === h)) return null;
        return H.Q('噴泉的水往右邊噴。離噴頭的水平距離是 x 公尺時，水離地面 y 公尺，' + f + '。' + (i ? '水會落在離噴頭幾公尺的地面上？' : '噴頭（x＝0）離地面幾公尺？'), i ? '落到地面時 y＝0：(x−' + h + ')²＝' + m * m + '，x−' + h + '＝' + m + ' 或 −' + m + '，x＝' + (h + m) + ' 或 ' + F(h - m) + '。水往右邊噴，x 是正的，所以是 <b>' + (h + m) + '</b> 公尺。' : 'x＝0 時，y＝−[[1/' + n + ']]×' + h * h + '＋' + k + '＝' + F(-h * h / n) + '＋' + k + '＝<b>' + F(y) + '</b> 公尺。',
          H.num(i ? h + m : y, { suf: '公尺', nice: 'dec', err: i ? [[m, '這是整個括號的值，還要再加 ' + h + '。', 'setx'], [h, '這是最高的地方，不是落地的地方。', 'maxmin'], [h + m * m, '平方是 ' + m * m + '，還要開根號。', 'pythag']] : [[k, '這是水最高的高度，不是噴頭的高度。', 'maxmin'], [k + h * h / n, '前面是負的，要用減的。', 'mulsg'], [H.sub(k, R(h, n)), '括號算出來還要平方。', 'powmul']] }), { n: n, h: h, k: k, i: i },
          i ? { setupOpts: ['−(x−' + h + ')²÷' + n + '＋' + k + '＝0', ['−(x＋' + h + ')²÷' + n + '＋' + k + '＝0', 'vertex'], ['−(x−' + h + ')²÷' + n + '＋' + k + '＝' + k, 'read']] } : null);
      } },
      { k: 'wBall', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.pick(r, [[1, 2], [3, 3], [4, 4], [2, 4], [5, 5], [6, 6], [8, 4]]), n = p[0], h = p[1], u = h * h / n, y = H.ri(r, 3, 8), k = y + u; if (k === h || k === 2 * h || u === y || !i && u === h) return null;
        return H.Q('小樂站在陽臺上把球往外拋。球離陽臺的水平距離是 x 公尺時，離地面 y 公尺，' + Y(S(R(-1, n), h, k)) + '。' + (i ? '球再次飛到和出手（x＝0）一樣高的時候，水平距離是幾公尺？' : '球最高的時候，比出手（x＝0）的時候高幾公尺？'), i ? '一樣高的兩個點左右對稱，對稱軸是 x＝' + h + '。出手在對稱軸左邊 ' + h + ' 公尺，另一個點在右邊 ' + h + ' 公尺：' + h + '＋' + h + '＝<b>' + 2 * h + '</b> 公尺。' : '最高是頂點的 y，' + k + ' 公尺。x＝0 時 y＝' + (n > 1 ? '−[[1/' + n + ']]×' : '−') + h * h + '＋' + k + '＝' + y + ' 公尺。高了 ' + k + '−' + y + '＝<b>' + u + '</b> 公尺。',
          H.num(i ? 2 * h : u, { suf: '公尺', err: i ? [[h, '這是球最高的時候，還要再往右一樣遠。', 'symp'], [y, '這是出手的高度，題目問水平距離。', 'read'], [k, '這是最高的高度，題目問水平距離。', 'maxmin']] : [[k, '這是離地面的高度，還要減掉出手的高度。', 'read'], [y, '這是出手的高度，題目問高了多少。', 'read'], [h, '這是球最高時的水平距離，題目問高度的差。', 'maxmin']].filter(function (e) { return e[0] !== u || e[2] !== 'maxmin'; }) }), { n: n, h: h, k: k, i: i });
      } },
      // 車寬的一半不能剛好等於門腳到車邊的距離（h≠2m），彩帶長不能剛好等於 h，不然看錯位置也會對
      { k: 'wGate', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.pick(r, i ? [[4, 6, 9, 4], [9, 12, 16, 9], [4, 8, 16, 6], [2, 6, 18, 4]] : [[10, 10, 10, 3], [5, 5, 5, 3], [4, 8, 16, 3], [9, 12, 16, 3]]), n = p[0], h = p[1], k = p[2], m = p[3], y = k - m * m / n, T = '一座拋物線形的拱門，左邊的門腳在原點，' + Y(S(R(-1, n), h, k)) + '（x 是水平距離，y 是高度，單位：公尺）。';
        if (i) return H.Q(T + '在離地面 ' + y + ' 公尺高的地方，從左到右拉一條水平的彩帶，兩頭都綁在拱門上。彩帶長幾公尺？', y + '＝−[[1/' + n + ']](x−' + h + ')²＋' + k + '，(x−' + h + ')²＝' + m * m + '，x＝' + (h - m) + ' 或 ' + (h + m) + '。彩帶長 ' + (h + m) + '−' + (h - m) + '＝<b>' + 2 * m + '</b> 公尺。',
          H.num(2 * m, { suf: '公尺', err: [[m, '這只是正中間到一邊，彩帶有左右兩邊。', 'symp'], [h + m, '這是右邊綁的位置，還要減掉左邊的位置。', 'dstln'], [2 * m * m, '平方是 ' + m * m + '，要先開根號。', 'pythag'], [2 * h, '這是地面上兩個門腳的距離。', 'read']] }), { n: n, h: h, k: k, y: y });
        return H.Q(T + '一輛寬 ' + 2 * m + ' 公尺、車頂是平的花車，從拱門正中間通過。花車最高不能超過幾公尺？（先想想：車頂的哪裡最靠近拱門？）', '正中間是 x＝' + h + '。車的兩邊離正中間 ' + m + ' 公尺，那裡的高度最低，x−' + h + '＝' + m + '：y＝−[[1/' + n + ']]×' + m * m + '＋' + k + '＝<b>' + F(y) + '</b> 公尺。',
          H.num(y, { neg: true, suf: '公尺', nice: 'dec', err: [[k, '這是正中間的高度，車的兩邊會先碰到拱門。', 'maxmin'], [H.sub(k, R(4 * m * m, n)), '車從正中間過，每一邊只有 ' + m + ' 公尺。', 'symp'], [H.sub(k, R(m, n)), m + ' 要先平方。', 'powmul'], [H.sub(k, R((m - h) * (m - h), n)), '離正中間 ' + m + ' 公尺，不是離門腳 ' + m + ' 公尺。', 'read']] }), { n: n, h: h, k: k, w: 2 * m });
      } }
    ],
    lit: [{ id: 'g9b2-L1',
      ctx: { cap: '廣場噴水池', text: '圓形噴水池的正中間有一個噴頭，水柱向四面八方噴，每一邊的形狀都一樣。圖是往右邊噴的那一條（只看 y 軸的右邊，還沒畫到落下的地方）：離噴頭的水平距離是 x 公尺時，水離水面 y 公尺，y＝−[[1/5]](x − 3)² ＋ 5。', svg: plane({ rg: 7, cs: 19, par: [[-0.2, 3, 5]], label: '往右邊噴的水柱 y＝−1/5 (x−3)²＋5' }), src: '數字是假設的' },
      qs: [
        { q: '水柱最高的地方，離水面幾公尺？', d: 1, t: 'num', a: R(5), suf: '公尺', err: [[3, '這是最高點離噴頭的水平距離，題目問高度。', 'maxmin'], [R(16, 5), '這是 x＝0 時的高度，不是最高的地方。', 'read']], why: 'a 是負的，開口向下，頂點 (3, 5) 最高。高度看 y，是 <b>5</b> 公尺。', v: { n: 5, h: 3, k: 5 } },
        { q: '噴頭在 x＝0 的地方。噴頭比水面高幾公尺？', d: 2, t: 'num', a: R(16, 5), nice: 'dec', suf: '公尺', err: [[5, '這是水柱最高的高度，噴頭要代 x＝0。', 'maxmin'], [R(28, 5), '括號算出來是 −3，還要平方。', 'powmul'], [R(19, 5), '3² 是 3×3，不是 3×2。', 'powmul'], [R(34, 5), '前面是負的，要用減的。', 'mulsg']], why: 'x＝0 時，y＝−[[1/5]]×9＋5＝−1.8＋5＝<b>3.2</b> 公尺。', v: { n: 5, h: 3, k: 5 } },
        { q: '水柱落下時都要落在池子裡。水池的直徑最少要幾公尺？', d: 3, t: 'num', a: R(16), suf: '公尺', err: [[8, '這是正中間到水落下的地方，只有半徑。', 'circr'], [10, '括號的值是 5，還要加 3 才是 x。', 'setx'], [56, '平方是 25，要先開根號。', 'pythag'], [12, '落到水面時 y 是 0，不是和噴頭一樣高。', 'read']], why: '落到水面時 y＝0：(x−3)²＝25，x＝8 或 −2，往右邊噴所以取 8。噴頭在正中間，半徑最少 8 公尺，直徑最少 <b>16</b> 公尺。', v: { n: 5, h: 3, k: 5 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
