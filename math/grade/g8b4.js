/* 國二 八下 2 線型函數與其圖形（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：什麼是函數、函數值、一次函數和常數函數、圖形、從兩點求式子。不考：f(x) 記號、「斜率」這個詞、二次函數。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。坐標圖都用 H.plane，照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, show = H.exShow, plane = H.plane, BL = '#1971c2', OR = '#d9480f';
  var abs = Math.abs, sg = function (r) { return H.pick(r, [-1, 1]); };
  var nz = function (r, m) { return sg(r) * H.ri(r, 1, m); };                      // −m～m，不含 0
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };                 // 負數加括號
  var pm = function (b) { return (b < 0 ? ' − ' : ' ＋ ') + F(abs(b)); };           // 後面接的常數
  var PT = function (x, y) { return '(' + F(x) + ', ' + F(y) + ')'; };
  // ax＋b 的字串（給 H.ex、選項、驗算）；a 可以是 '1/2'；Y＝顯示「y＝…」
  var L = function (a, b) { var t = String(b).replace('-', '−'); return a === 0 ? t : (a === 1 ? '' : a === -1 ? '−' : String(a).replace('-', '−')) + 'x' + (b ? (b < 0 ? '−' : '＋') + abs(b) : ''); };
  var Y = function (s) { return 'y＝' + show(s); };
  var ln = function (a, b, c) { return [a, -1, -b, c || BL]; };                      // 直線 y＝ax＋b 給 H.plane

  var known = function (a, b) { return a === 2 && b === 1 || a === 3 && b === -2; };   // 動畫 CQ 已經教過的 y＝2x＋1、y＝3x−2

  MG.unit({
    id: 'g8b4', pending: '待課本核對', e0: 'fnval', keys: 'x/',
    cards: [
      { t: '函數：每給一個 x，都剛好對到一個 y，就說 y 是 x 的函數。',
        ex: '一枝筆 8 元，買 x 枝要 y 元。買 5 枝一定是 40 元，所以 y <b>是</b> x 的函數。<br>x＝3 同時對到 y＝4 和 y＝6，y 就<b>不是</b> x 的函數。',
        why: '函數像一臺機器，放進同一個數，出來的一定是同一個數。不同的 x 出來一樣的 y 沒有關係。' },
      { t: '函數值：把 x 的值放進式子，算出來的 y。',
        ex: 'y＝−4x ＋ 9，x＝−2 時，y＝−4×(−2) ＋ 9＝8 ＋ 9＝<b>17</b>。',
        why: '−4x 是 −4 乘 x，要先乘再加。x 是負的時候要加括號，才不會漏掉負號。' },
      { t: 'y＝ax ＋ b 的圖形是一條直線。b 是 x＝0 時的高度，a 是往右 1 格時 y 變多少。',
        ex: 'y＝−2x ＋ 3：和 y 軸交在 <b>(0, 3)</b>，往右 1 格就<b>往下 2 格</b>。',
        why: 'x＝0 時 ax 是 0，只剩下 b。x 多 1，ax 就多一個 a。a 是正的往右上走，是負的往右下走。',
        svg: plane({ rg: 5, cs: 22, lines: [ln(-2, 3)], pts: [[0, 3], [1, 1], [2, -1]], label: '直線 y＝−2x＋3，通過 (0, 3)、(1, 1)、(2, −1)' }) },
      { t: '一次函數和常數函數，合起來叫線型函數。a 不是 0 是一次函數；a 是 0 是常數函數。',
        ex: 'y＝4 是常數函數，x 是 −3、0、5，y 都是 <b>4</b>。',
        why: 'y＝4 就是 y＝0×x ＋ 4，x 再怎麼變，y 都不動，所以圖形是一條水平線。',
        svg: plane({ rg: 5, cs: 22, lines: [ln(0, 4)], pts: [[-3, 4], [2, 4]], label: '水平線 y＝4' }) },
      { t: '和兩軸的交點：和 y 軸相交，x 是 0；和 x 軸相交，y 是 0。',
        ex: 'y＝3x − 6：x＝0 時 y＝−6，和 y 軸交在 <b>(0, −6)</b>。y＝0 時 3x＝6，x＝2，和 x 軸交在 <b>(2, 0)</b>。',
        why: 'y 軸上的點沒有往左右走，所以 x 是 0。x 軸上的點沒有往上下走，所以 y 是 0。' },
      { t: '知道兩點就能找出式子：先算 a，再把一個點放進去找 b。',
        ex: '通過 (2, 1) 和 (5, −8)：往右 3 格，y 少 9，a＝−9÷3＝−3。放進 (2, 1)：1＝−6 ＋ b，b＝7。式子是 <b>y＝−3x ＋ 7</b>。',
        why: 'a 是「往右 1 格」的變化。往右 3 格少 9，平均分給每 1 格才是 3。' }
    ],
    learn: [
      { steps: 'A', title: '從圖上的兩點找出式子', k: ['twop', 'tab'], frames: [
        { t: '直線通過 A(−2, −3) 和 B(4, 0)。要找 y＝ax ＋ b 的 a 和 b。', svg: plane({ rg: 6, cs: 22, lines: [ln(0.5, -2)], pts: [[-2, -3, 'A'], [4, 0, 'B']], label: '通過 A(−2, −3) 和 B(4, 0) 的直線' }) },
        { t: '從 A 走到 B：往右走 4−(−2)＝6 格，往上走 0−(−3)＝3 格。', m: 'x 多 6，y 多 3' },
        { t: 'a 是往右 1 格的變化，所以要除以 6。直接寫 a＝3 就錯了。', m: 'a＝3÷6＝[[1/2]]' },
        { t: '把 B(4, 0) 放進 y＝[[1/2]]x ＋ b，找 b。', m: '0＝2 ＋ b，b＝−2' },
        { t: '用 A 檢查：[[1/2]]×(−2) − 2＝−3，對了。圖上的直線也真的通過 (0, −2)。', m: 'y＝[[1/2]]x − 2' }] },
      { steps: 'B', title: '直線和兩軸圍成的三角形', k: ['ax', 'area'], frames: [
        { t: '直線 y＝−2x ＋ 4 和 x 軸、y 軸圍成一個三角形。先找兩個交點。', svg: plane({ rg: 5, cs: 22, lines: [ln(-2, 4)], poly: [[0, 0], [2, 0], [0, 4]], label: '直線 y＝−2x＋4 和兩軸圍成的三角形' }) },
        { t: '和 y 軸相交時 x＝0，y＝4，交點是 (0, 4)。', m: 'x＝0，y＝4' },
        { t: '和 x 軸相交時 y＝0，0＝−2x ＋ 4，x＝2，交點是 (2, 0)。', m: 'y＝0，x＝2' },
        { t: '兩軸互相垂直，所以底是 2、高是 4。三角形的面積要除以 2。', m: '2×4÷2＝4' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'isf', d: 1, n: 4, f: function (r, H, i) {
        if (i % 2) {   // 情境：同一個 x 會不會對到兩個 y
          var S = i === 1 ? ['x 是班上同學的年齡，y 是他的身高', 'x 是正方形的邊長，y 是它的周長', 'x 是買鉛筆的枝數，一枝 8 元，y 是總價', 'x 是攝氏溫度，y 是換算成的華氏溫度']
            : ['x 是正數，y 是平方以後等於 x 的數', 'x 是正數，y 是 x 自己乘自己的數', 'x 是任意一個數，y 是 x 的 2 倍再加 5', 'x 是任意一個數，y 不管怎樣都是 3'];
          return H.Q('下面哪一個，y <b>不是</b> x 的函數？', i === 1 ? '同樣是 14 歲，有人 150 公分、有人 165 公分。<b>一個 x 對到好幾個 y</b>，所以不是函數。其他三個，x 知道了，y 就只有一個。' : 'x＝9 時，平方是 9 的數有 3 和 −3。<b>一個 x 對到兩個 y</b>，所以不是函數。y 都是 3 的那個，每個 x 還是只對到一個 y，是函數。',
            H.mce(S[0], S.slice(1).map(function (x) { return [x, 'fnval']; })), {});
        }
        var x = H.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], r), y = H.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], r), s = function (a) { return a.map(function (p) { return p[0] + '→' + p[1]; }).join('、'); }, by = function (a) { return a.slice().sort(function (p, q) { return p[0] - q[0]; }); };
        var X = x.slice(0, 3), bad = by([[x[3], y[0]], [x[3], y[1]], [x[4], y[2]]]), con = by([[X[0], y[3]], [X[1], y[3]], [X[2], y[3]]]);
        if (!i) return H.Q('箭頭左邊是 x，右邊是 y。哪一個的 y <b>不是</b> x 的函數？', '在 <b>' + s(bad) + '</b> 裡，x＝' + x[3] + ' 同時對到 ' + y[0] + ' 和 ' + y[1] + '，所以不是函數。不同的 x 對到一樣的 y 沒有關係。',
          H.mce(s(bad), [[s(con), 'fnval'], [s(by([[x[5], y[4]], [x[6], y[5]], [x[7], y[4]]])), 'fnval'], [s(by([[x[0], y[6]], [x[4], y[7]], [x[8], y[8]]])), 'fnval']]), {});
        return H.Q('箭頭左邊是 x，右邊是 y。哪一個的 y <b>是</b> x 的函數？', '在 <b>' + s(con) + '</b> 裡，每個 x 都只對到一個 y，所以是函數，y 都一樣也可以。其他三個都有一個 x 對到兩個 y。',
          H.mce(s(con), [[s(bad), 'fnval'], [s(by([[x[5], y[4]], [x[6], y[5]], [x[5], y[6]]])), 'fnval'], [s(by([[x[7], y[7]], [x[8], y[8]], [x[8], y[2]]])), 'fnval']]), {});
      } },
      { k: 'val', d: 1, n: 6, f: function (r, H, i) {
        if (i === 5) {
          var c = nz(r, 9), t = H.ri(r, 2, 9); if (abs(c) === t) return null;
          return H.Q('y＝' + F(c) + '，當 x＝' + t + ' 時，y 是多少？', '這是常數函數，式子裡沒有 x，所以 x 是多少，y 都是 <b>' + F(c) + '</b>。', H.num(c, { neg: true, err: [[c * t, '式子裡沒有 x，不用乘。', 'fnval'], [t, '這是 x 的值，題目問 y。', 'read'], [c + t, '式子裡沒有 x，不用加。', 'fnval']] }), { f: L(0, c), x: t });
        }
        var hf = i === 4, a = hf ? 0.5 : (i > 1 ? -1 : 1) * H.ri(r, 2, 6), x = hf ? 2 * H.ri(r, 2, 7) : (i % 2 ? -1 : 1) * H.ri(r, 2, 6), b = nz(r, 9), y = a * x + b; if (a === b || a === x || [abs(a), abs(x), abs(b)].indexOf(y) >= 0) return null;   // 答案不能等於題目裡的數字（照抄就對）
        var A = hf ? '1/2' : a, As = hf ? '[[1/2]]' : F(a), e = [[a * (x + b), '先算 ' + As + '×x，再加減後面的數；後面的數不用乘。', 'fnval'], [a + x + b, As + 'x 是 ' + As + ' 乘 x，不是相加。', 'xjux']]; if (x < 0) e.unshift([-a * x + b, 'x 是負的，代進去要加括號，負號不能丟掉。', 'xsub']);
        return H.Q(Y(L(A, b)) + '，當 x＝' + F(x) + ' 時，y 是多少？', '把 x＝' + F(x) + ' 放進去：y＝' + As + '×' + P(x) + pm(b) + '＝' + F(a * x) + pm(b) + '＝<b>' + F(y) + '</b>。', H.num(y, { neg: true, err: e }), { f: L(A, b), x: x });
      } },
      { k: 'pt', d: 1, n: 4, f: function (r, H, i) {
        var pic = i > 1, a = sg(r) * H.ri(r, 2, 3), b = nz(r, 4), x = pic ? nz(r, 2) : sg(r) * H.ri(r, 2, 5), y = a * x + b; if (a === b || y === x || !y || abs(a) === abs(b) || pic && (abs(y) > 5 || abs(a * x - b) > 6 || i === 2 !== x < 0)) return null;   // 錯的點也要在格子裡
        return H.Q(pic ? '下圖是一條直線。哪一個點在這條直線上？' : '哪一個點在 ' + Y(L(a, b)) + ' 的圖形上？', pic ? '在圖上找每個點：先左右走，再上下走。只有 <b>' + PT(x, y) + '</b> 落在直線上。' : '把 x 放進式子，算出來的 y 要一樣。x＝' + F(x) + ' 時，y＝' + F(a) + '×' + P(x) + pm(b) + '＝' + F(y) + '，所以 <b>' + PT(x, y) + '</b> 在圖形上。',
          H.mce(PT(x, y), [[PT(y, x), 'xyswp'], [PT(x, -a * x + b), 'xsub'], [PT(x, a * x - b), 'fnval'], [PT(-x, y), 'xsub']]), { f: L(a, b), pic: pic }, pic ? { svg: plane({ rg: 6, cs: 22, lines: [ln(a, b)], label: '坐標平面上的一條直線' }) } : null);
      } },
      { k: 'kind', d: 1, n: 5, f: function (r, H, i) {
        var a = nz(r, 8), b = nz(r, 9), m = H.ri(r, 2, 5), f, A = a, B = b, e, w; if (abs(a) === abs(b) || a === 1) return null;
        if (i === 0) { f = L(a, b); w = 'x 前面的數是 a，後面單獨的數是 b，正負號要一起看。'; e = [[H.tup(b, a), 'a 是 x 前面的數，b 是後面單獨的數，兩個放反了。', 'linab'], [H.tup(a, -b), '數字前面的正負號要一起看。', 'linab']]; }
        else if (i === 1) { a = A = -abs(a); f = (b < 0 ? '−' : '') + abs(b) + (a === -1 ? '−x' : '−' + -a + 'x'); w = '順序換了，還是看 x 前面的數：' + F(a) + ' 是 a，' + F(b) + ' 是 b。'; e = [[H.tup(b, a), 'a 是 x 前面的數，不是寫在前面的數。', 'linab'], [H.tup(-a, b), 'x 前面是減號，a 是負的。', 'xcoef']]; }
        else if (i === 2) { A = -1; B = 0; f = '−x'; w = '−x 就是 −1 乘 x；後面沒有單獨的數，b 就是 0。'; e = [[H.tup(0, -1), 'a 是 x 前面的數，放反了。', 'linab'], [H.tup(1, 0), '−x 是 −1 乘 x，負號不能丟掉。', 'xcoef'], [H.tup(0, 0), '−x 前面不是 0，是 −1。', 'xcoef']]; }
        else if (i === 3) { A = 0; f = L(0, b); w = '沒有 x 這一項，就是 0×x' + pm(b) + '，是常數函數。'; e = [[H.tup(b, 0), '這個數沒有乘 x，它是 b。', 'linab'], [H.tup(1, b), '沒有 x 這一項，a 是 0，不是 1。', 'linab']]; }
        else { B = a * m; f = a + '(x＋' + m + ')'; f = f.replace('-', '−').replace('−1(', '−('); w = '先乘開：' + F(a) + ' 要乘 x，也要乘 ' + m + '，得到 y＝' + show(L(a, B)) + '。'; e = [[H.tup(a, m), '括號外的數，括號裡每一項都要乘。', 'distr'], [H.tup(B, a), 'a 是 x 前面的數，放反了。', 'linab']]; if (B === a) return null; }
        return H.Q('把 ' + Y(f) + ' 寫成 y＝ax ＋ b 的樣子，a、b 各是多少？', w + '所以 <b>a＝' + F(A) + '，b＝' + F(B) + '</b>。', H.ex([F(A), F(B)], { pre: ['a＝', 'b＝'], keys: '0', err: e.map(function (x) { return [x[0].map(function (n) { return F(n); }), x[1], x[2]]; }) }), { f: f });
      } },
      // ---------- d2 ----------
      { k: 'inv', d: 2, n: 4, f: function (r, H, i) {
        var a = (i % 2 ? -1 : 1) * H.ri(r, 2, 7), x = (i > 1 ? -1 : 1) * H.ri(r, 2, 8), b = nz(r, 9), y = a * x + b; if (abs(a) === abs(b) || abs(a) === abs(x) || !y) return null;
        return H.Q(i === 3 ? Y(L(a, b)) + ' 的圖形通過點 (p, ' + F(y) + ')。p 是多少？' : Y(L(a, b)) + '，y＝' + F(y) + ' 時，x 是多少？', (i === 3 ? '點在圖形上，坐標放進式子會成立。' : '這次知道的是 y。') + F(y) + '＝' + show(L(a, b)).replace('x', i === 3 ? 'p' : 'x') + '，移項得 ' + show(L(a, 0)).replace('x', i === 3 ? 'p' : 'x') + '＝' + F(y - b) + '，所以是 ' + F(y - b) + '÷' + P(a) + '＝<b>' + F(x) + '</b>。',
          H.num(x, { neg: true, err: [[a * y + b, F(y) + ' 是 y 的值，不是 x 的值。', 'fnval'], [y - b, '還要除以 x 前面的 ' + F(a) + '。', 'eqdiv'], [H.R(y + b, a), F(b) + ' 移到另一邊要變號。', 'eqmov']] }), { f: L(a, b), y: y });
      } },
      { k: 'gr', d: 2, n: 5, f: function (r, H, i) {
        var a = (i === 1 || i === 4 ? -1 : 1) * H.ri(r, 1, 3), b = nz(r, 4), rev = i % 2, S = L(a, b); if (abs(a) === abs(b) || known(a, b)) return null;
        var w = [[L(-a, b), 'linab'], [L(b, a), 'linab'], [L(a, -b), 'linab'], [L(-a, -b), 'linab']], why = 'x＝0 時 y＝' + F(b) + '，直線和 y 軸交在 (0, ' + F(b) + ')。x 每多 1，y ' + (a > 0 ? '多 ' : '少 ') + abs(a) + '，所以往右' + (a > 0 ? '上' : '下') + '走。';
        if (rev) return H.Q('哪一個是 ' + Y(S) + ' 的圖形？', why, H.mce(S, w, function (s) { var p = H.simp(s), at = /^(−?\d*)x/.exec(p), k = at[1] === '' ? 1 : at[1] === '−' ? -1 : +at[1].replace('−', '-'), c = +(p.slice(at[0].length).replace('−', '-').replace('＋', '') || 0); return plane({ rg: 5, cs: 18, lines: [ln(k, c)], label: '往右' + (k > 0 ? '上' : '下') + '走、每格 ' + abs(k) + '，和 y 軸交在' + (c > 0 ? '正' : '負') + ' ' + abs(c) + ' 的直線' }); }), { f: S });
        return H.Q('下圖的直線是哪一個函數的圖形？', why + '式子是 <b>' + Y(S) + '</b>。', H.mce(S, w, Y), { pic: 1 }, { svg: plane({ rg: 5, cs: 24, lines: [ln(a, b)], label: '坐標平面上的一條直線' }) });
      } },
      { k: 'ax', d: 2, n: 5, f: function (r, H, i) {
        var a = sg(r) * H.ri(r, 2, 6), p = nz(r, 7), b = -a * p, S = Y(L(a, b)); if (abs(p) === 1 || abs(a) === abs(b) || abs(b) > 30) return null;
        if (i % 2) return H.Q(S + ' 的圖形和 <b>y 軸</b>交在哪一點？', 'y 軸上的點，x 都是 0。x＝0 時 y＝' + F(b) + '，交點是 <b>' + PT(0, b) + '</b>。',
          H.nums([0, b], ['x', 'y'], { form: 'pt', err: [[H.tup(b, 0), 'y 軸上的點，x 才是 0。先寫 x、再寫 y。', 'xyswp'], [H.tup(p, 0), '這是和 x 軸的交點。', 'read'], [H.tup(0, a), '要代 x＝0，剩下的是後面的數，不是 x 前面的數。', 'linab']] }), { f: L(a, b), y: 1 });
        return H.Q(S + ' 的圖形和 <b>x 軸</b>交在哪一點？', 'x 軸上的點，y 都是 0。0＝' + show(L(a, b)) + '，' + show(L(a, 0)) + '＝' + F(-b) + '，x＝' + F(p) + '，交點是 <b>' + PT(p, 0) + '</b>。',
          H.nums([p, 0], ['x', 'y'], { form: 'pt', err: [[H.tup(0, p), 'x 軸上的點，y 才是 0。先寫 x、再寫 y。', 'xyswp'], [H.tup(0, b), '這是和 y 軸的交點。', 'read'], [H.tup(-p, 0), '移項要變號。', 'eqmov'], [H.tup(b, 0), '要代 y＝0，再把 x 解出來。', 'fnval']] }), { f: L(a, b) });
      } },
      { k: 'tab', d: 2, n: 5, f: function (r, H, i) {
        var a = (i === 2 || i === 4 ? -1 : 1) * H.ri(r, 2, 5), b = nz(r, 9), st = i > 2 ? H.ri(r, 2, 3) : 1, x0 = i === 0 || i === 3 ? 0 : i === 4 ? st : H.ri(r, 1, 3), X = [0, 1, 2, 3].map(function (k) { return x0 + k * st; }), V = X.map(function (x) { return a * x + b; }), d = a * st; if (abs(a) === abs(b) || known(a, b)) return null;
        var e = [[L(b, a), 'a 是 x 每多 1 時 y 的變化，b 是 x＝0 時的 y，兩個放反了。', 'linab']]; if (st > 1) e.unshift([L(d, V[0] - d * X[0]), 'x 一次多 ' + st + '，y 的變化要再除以 ' + st + '。', 'linab']); if (x0) e.push([L(a, V[0]), F(V[0]) + ' 是 x＝' + x0 + ' 時的 y，b 要看 x＝0。', 'linab']);
        return H.Q('y 是 x 的線型函數。x 是 ' + X.join('、') + ' 時，y 依序是 ' + V.map(function (v) { return F(v); }).join('、') + '。寫出 y 和 x 的關係式。', 'x 每多 ' + st + '，y ' + (a > 0 ? '多 ' : '少 ') + abs(d) + '，所以 a＝' + (st > 1 ? F(d) + '÷' + st + '＝' : '') + F(a) + '。' + (x0 ? 'x＝' + x0 + ' 時 ' + F(V[0]) + '＝' + F(a * x0) + ' ＋ b，b＝' + F(b) : 'x＝0 時 y＝' + F(b) + '，b＝' + F(b)) + '。答案是 <b>' + Y(L(a, b)) + '</b>。',
          H.ex(L(a, b), { pre: 'y＝', err: e }), { X: X, V: V });
      } },
      // ---------- d3 ----------
      { k: 'twop', d: 3, n: 5, f: function (r, H, i) {
        var pic = i < 2, M = i ? 'P' : 'A', N = i ? 'Q' : 'B', a = (i % 2 ? -1 : 1) * H.ri(r, 2, 4), b = nz(r, pic ? 4 : 9), dx = H.ri(r, 2, 4), x1 = pic ? H.ri(r, -4, 1) : nz(r, 5), x2 = x1 + dx, y1 = a * x1 + b, y2 = a * x2 + b, dy = y2 - y1; if (!x1 || !x2 || !y1 || !y2 || abs(a) === abs(b) || pic && (abs(y1) > 5 || abs(y2) > 5) || y1 === x1 || dy === b || known(a, b)) return null;
        return H.Q(pic ? '直線通過圖上的 ' + M + '、' + N + ' 兩點，寫出它的關係式。' : 'y＝ax ＋ b 的圖形通過 ' + PT(x1, y1) + ' 和 ' + PT(x2, y2) + '，寫出這個關係式。', (pic ? M + PT(x1, y1) + '、' + N + PT(x2, y2) + '。' : '') + '往右 ' + dx + ' 格，y ' + (dy > 0 ? '多 ' : '少 ') + abs(dy) + '，a＝' + F(dy) + '÷' + dx + '＝' + F(a) + '。把 ' + PT(x1, y1) + ' 放進去：' + F(y1) + '＝' + F(a * x1) + ' ＋ b，b＝' + F(b) + '。答案是 <b>' + Y(L(a, b)) + '</b>。',
          H.ex(L(a, b), { pre: 'y＝', err: [[L(dy, y1 - dy * x1), 'x 走了 ' + dx + ' 格，y 的變化要再除以 ' + dx + '。', 'linab'], [L(b, a), 'a 要乘 x，b 是單獨的數，兩個放反了。', 'linab'], [L(-a, y1 + a * x1), '兩個相減的順序要一樣，才不會變號。', 'linab'], [L(a, y1), F(y1) + ' 是 x＝' + F(x1) + ' 時的 y，b 要再算。', 'linab']] }), { X: [x1, x2], V: [y1, y2] },
          pic ? { svg: plane({ rg: 6, cs: 22, lines: [ln(a, b)], pts: [[x1, y1, M], [x2, y2, N]], label: '通過 ' + M + '、' + N + ' 兩點的直線' }) } : null);
      } },
      { k: 'area', d: 3, n: 3, f: function (r, H, i) {
        var p = nz(r, 5), b = sg(r) * H.ri(r, 2, 6), a, q, c, s, S; if (!i) { p = 8 * sg(r); b = 4 * sg(r); }   // 第 1 題用底 8 高 4：格子裡 x 前面是整數的都不行（底 2 的面積＝高、底 3 高 6 的面積＝底加高、底 4 高 8 的面積＝式子裡的 2×8），算錯也會對
        if (i === 2) {   // 倒著找 a
          b = 2 * H.ri(r, 3, 8); p = H.pick(r, [3, 4, 6]); a = -b / p; s = b * p / 2; if (a % 1 || a === -1) return null;
          return H.Q('a 是負數，直線 y＝ax ＋ ' + b + ' 和 x 軸、y 軸圍成的三角形面積是 ' + s + '。a 是多少？', '和 y 軸交在 (0, ' + b + ')，高是 ' + b + '。底×' + b + '÷2＝' + s + '，底是 ' + p + '。a 是負的，直線往右下走，通過 (' + p + ', 0)：0＝' + p + 'a ＋ ' + b + '，a＝<b>' + F(a) + '</b>。',
            H.num(a, { neg: true, err: [[-a, '題目說 a 是負數，直線往右下走。', 'read'], [2 * a, '三角形的面積要除以 2，底是 ' + p + '。', 'areahf'], [-p, '這是底的長度，還要用它把 a 算出來。', 'setx']] }), { b: b, s: s });
        }
        a = -b / p; s = abs(b * p) / 2; if (i && a % 1 || abs(p) === 1 || abs(b) === abs(p)) return null;
        if (!i) { S = L((a < 0 ? '−' : '') + '1/2', b); return H.Q('直線 ' + Y(S) + ' 和 x 軸、y 軸圍成一個三角形（塗色的部分）。面積是多少？', '和 y 軸交在 ' + PT(0, b) + '，和 x 軸交在 ' + PT(p, 0) + '。底是 ' + abs(p) + '、高是 ' + abs(b) + '，面積＝' + abs(p) + '×' + abs(b) + '÷2＝<b>' + F(H.R(abs(b * p), 2)) + '</b>。',
          H.num(s, { err: [[2 * s, '三角形的面積要除以 2。', 'areahf'], [abs(b) + abs(p), '這是底加高，面積是底×高÷2。', 'calc'], [H.R(abs(a * b), 2), '底不是 x 前面的數，要代 y＝0 找出來。', 'linab']] }), { f: [S] },
          { svg: plane({ rg: 8, cs: 18, lines: [ln(a, b)], poly: [[0, 0], [p, 0], [0, b]], label: '一條直線和兩軸圍成的三角形' }) }); }
        q = (p > 0 ? -1 : 1) * H.ri(r, 1, 5); c = -b / q; s = abs(b) * (abs(p) + abs(q)) / 2; if (c % 1 || abs(q) === abs(p)) return null;
        return H.Q('直線 ' + Y(L(a, b)) + ' 和 ' + Y(L(c, b)) + ' 都通過 y 軸上的同一點。這兩條直線和 x 軸圍成的三角形（塗色的部分）面積是多少？', '兩條都通過 ' + PT(0, b) + '，高是 ' + abs(b) + '。代 y＝0，和 x 軸交在 ' + PT(p, 0) + ' 和 ' + PT(q, 0) + '，底是 ' + abs(p) + '＋' + abs(q) + '＝' + (abs(p) + abs(q)) + '。面積＝' + (abs(p) + abs(q)) + '×' + abs(b) + '÷2＝<b>' + F(H.R(abs(b) * (abs(p) + abs(q)), 2)) + '</b>。',
          H.num(s, { err: [[2 * s, '三角形的面積要除以 2。', 'areahf'], [H.R(abs(b * p), 2), '底從左邊的交點量到右邊的交點，不是只有一半。', 'read'], [H.R(abs(b) * abs(abs(p) - abs(q)), 2), '兩個交點在原點的左右兩邊，距離要相加。', 'dstln']] }), { f: [L(a, b), L(c, b)] },
          { svg: plane({ rg: 6, cs: 22, lines: [ln(a, b), ln(c, b, OR)], poly: [[q, 0], [p, 0], [0, b]], label: '兩條直線和 x 軸圍成的三角形' }) });
      } },
      { k: 'cmp', d: 3, n: 2, f: function (r, H, i) {
        var p = nz(r, 3), q = nz(r, 3), a = nz(r, 2), c = nz(r, 2), b = q - a * p, d = q - c * p; if (p === q || !b || !d || (i ? a >= c : a <= c)) return null;
        return H.Q('藍線甲是 ' + Y(L(a, b)) + '，橘線乙是 ' + Y(L(c, d)) + '。x 在什麼範圍時，甲的 y 比乙大？', '兩條直線交在 ' + PT(p, q) + '，x＝' + F(p) + ' 時一樣高。再看圖，在交點的' + (i ? '左' : '右') + '邊，甲在乙的上面，所以是 <b>x' + (i ? '＜' : '＞') + F(p) + '</b>。',
          H.mce('x' + (i ? '＜' : '＞') + F(p), [['x' + (i ? '＞' : '＜') + F(p), 'ineqd'], ['x' + (i ? '＜' : '＞') + F(q), 'xyswp'], ['x' + (i ? '＞' : '＜') + F(q), 'xyswp']], function (s) { return s + ' 時'; }), { f: [L(a, b), L(c, d)] },
          { svg: plane({ rg: 6, cs: 22, lines: [ln(a, b), ln(c, d, OR)], label: '甲（藍）、乙（橘）兩條直線' }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wTaxi', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var b = 5 * H.ri(r, 14, 20), a = H.ri(r, 18, 28), x = H.ri(r, 4, 12), T = '有一個車隊的車資這樣算：上車先收 ' + b + ' 元，每走 1 公里再加 ' + a + ' 元。';
        if (i) return H.Q(T + '走 x 公里，車資是 y 元。哪一個式子對？', '每公里 ' + a + ' 元，x 公里是 ' + a + 'x 元，再加上車先收的 ' + b + ' 元：<b>' + Y(L(a, b)) + '</b>。', H.mce(L(a, b), [[L(b, a), 'linab'], [L(a + b, 0), 'setup'], [L(a, -b), 'setup']], Y), { a: a, b: b });
        return H.Q(T + '走 ' + x + ' 公里，車資是多少元？', '走 x 公里的車資是 ' + a + 'x ＋ ' + b + '。x＝' + x + ' 時，' + a + '×' + x + '＋' + b + '＝<b>' + (a * x + b) + '</b> 元。',
          H.num(a * x + b, { suf: '元', err: [[b * x + a, '每公里加的是 ' + a + ' 元，' + b + ' 元只收一次。', 'linab'], [(a + b) * x, b + ' 元只收一次，不用乘公里數。', 'setup'], [a * x, '還要加上車先收的 ' + b + ' 元。', 'read']] }), { a: a, b: b, x: x },
          { setupOpts: [a + '×' + x + '＋' + b, [b + '×' + x + '＋' + a, 'linab'], ['(' + a + '＋' + b + ')×' + x, 'setup']] });
      } },
      { k: 'wCandle', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var c = H.pick(r, [2, 3, 4]), x = H.ri(r, 3, 6), e = H.ri(r, 5, 9), l = c * x + e; if (e === c * x || l > 30) return null;
        if (!i) return H.Q('一根蠟燭長 ' + l + ' 公分，點燃以後每小時短 ' + c + ' 公分。點了 x 小時（還沒燒完），剩下 y 公分。寫出 y 和 x 的關係式。', 'x 小時短了 ' + c + 'x 公分，要從原來的長度拿掉，所以 <b>' + Y(L(-c, l)) + '</b>。',
          H.ex(L(-c, l), { pre: 'y＝', err: [[L(c, l), '蠟燭越燒越短，要用減的。', 'setup'], [L(l, -c), '每小時的變化才要乘 x。', 'linab'], [L(c, 0), '這是燒掉的長度，題目問剩下的。', 'read']] }), { l: l, c: c });
        return H.Q('一根蠟燭長 ' + l + ' 公分，點燃以後每小時短 ' + c + ' 公分。點了幾小時，會剩下 ' + e + ' 公分？', '剩下的長度是 ' + l + '−' + c + 'x。' + l + '−' + c + 'x＝' + e + '，' + c + 'x＝' + (l - e) + '，x＝<b>' + x + '</b> 小時。',
          H.num(x, { suf: '小時', err: [[H.R(e, c), e + ' 公分是剩下的，不是燒掉的。', 'read'], [l - e, '這是燒掉的長度，還要除以每小時的 ' + c + ' 公分。', 'eqdiv'], [H.R(l + e, c), '燒掉的長度要用減的。', 'eqmov']] }), { l: l, c: c, e: e },
          { setupOpts: [l + '−' + c + 'x＝' + e, [c + 'x＝' + e, 'read'], [l + '＋' + c + 'x＝' + e, 'setup']] });
      } },
      { k: 'wWater', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 8, 12), b = H.ri(r, 17, 45), m = H.pick(r, [10, 12, 15]), n = m + H.pick(r, [5, 8, 10]), y = a * m + b, z = a * n + b; if (b % m === 0) return null;
        return H.Q('水費是「固定的基本費」加上「每度的錢×度數」。小安家上次用 ' + m + ' 度，付 ' + y + ' 元；這次用 ' + n + ' 度，付 ' + z + ' 元。' + (i ? '基本費是多少元？' : '每度水是多少元？'), '兩次的基本費一樣，多付的錢都是多用的水：(' + z + '−' + y + ')÷(' + n + '−' + m + ')＝' + (z - y) + '÷' + (n - m) + '＝' + (i ? a + ' 元。基本費＝' + y + '−' + a + '×' + m + '＝<b>' + b + '</b> 元。' : '<b>' + a + '</b> 元。'),
          H.num(i ? b : a, { suf: '元', err: i ? [[a, '這是每度的錢，題目問基本費。', 'setx'], [z - y, '這是多用 ' + (n - m) + ' 度的錢，不是基本費。', 'read'], [a * m, '這是上次用水的錢，要從 ' + y + ' 元裡拿掉。', 'setx']] : [[H.R(y, m), y + ' 元裡有基本費，不能直接除以度數。', 'setup'], [z - y, '這是多用 ' + (n - m) + ' 度的錢，還要再除以度數。', 'linab'], [b, '這是基本費，題目問每度的錢。', 'setx']] }), { m: m, n: n, y: y, z: z, i: i },
          i ? null : { setupOpts: ['(' + z + '−' + y + ')÷(' + n + '−' + m + ')', [y + '÷' + m, 'setup'], ['(' + z + '＋' + y + ')÷(' + n + '＋' + m + ')', 'setup']] });
      } },
      { k: 'wPhone', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.ri(r, 1, 2), q = p + H.ri(r, 2, 3), x = 10 * H.ri(r, 4, 9), B = 10 * H.ri(r, 5, 12), A = B + (q - p) * x, t = H.pick(r, [20, 30, 50, 60, 100, 120, 150]), T = '甲方案月租 ' + A + ' 元，通話每分鐘 ' + p + ' 元；乙方案月租 ' + B + ' 元，通話每分鐘 ' + q + ' 元。';
        if (!i) return H.Q(T + '一個月通話幾分鐘時，兩個方案的費用一樣？', '通話 x 分鐘，甲是 ' + show(L(p, A)) + '，乙是 ' + show(L(q, B)) + '。一樣時 ' + show(L(p, A)) + '＝' + show(L(q, B)) + '，' + (A - B) + '＝' + (q - p) + 'x，x＝<b>' + x + '</b> 分鐘。',
          H.num(x, { suf: '分鐘', err: [[A - B, '月租差 ' + (A - B) + ' 元，還要除以每分鐘差的 ' + (q - p) + ' 元。', 'eqdiv'], [H.R(A - B, p + q), '兩邊的 x 要相減，不是相加。', 'eqmov'], [p * x + A, '這是費用，題目問幾分鐘。', 'setx']] }), { A: A, B: B, p: p, q: q },
          { setupOpts: [L(p, A) + '＝' + L(q, B), [L(A, p) + '＝' + L(B, q), 'linab'], [L(p, B) + '＝' + L(q, A), 'read']] });
        var a = p * t + A, b = q * t + B, d = abs(a - b), o = a < b ? '甲' : '乙', u = o === '甲' ? '乙' : '甲', S = function (n, m) { return n + '方案便宜 ' + m + ' 元'; }; if (abs(t - x) < 20 || d === A - B) return null;
        return H.Q(T + '小宇一個月通話 ' + t + ' 分鐘，選哪一個方案比較便宜？便宜多少？', '甲：' + p + '×' + t + '＋' + A + '＝' + a + ' 元。乙：' + q + '×' + t + '＋' + B + '＝' + b + ' 元。所以 <b>' + S(o, d) + '</b>。',
          H.mce(S(o, d), [[S(u, d), 'read'], [S('乙', A - B), 'read'], [S('甲', (q - p) * t), 'setup']]), { A: A, B: B, p: p, q: q, t: t });
      } }
    ],
    lit: [{ id: 'g8b4-L1',
      ctx: { cap: '哪一種租車方案划算？', text: '小安一家要租車玩一天。租車公司有兩種方案，費用都是「基本費」加上「每公里的錢×公里數」，油錢已經包含在裡面。', table: [['方案', '基本費', '每公里'], ['甲', '1100 元', '4 元'], ['乙', '500 元', '9 元']], src: '數字是假設的' },
      qs: [
        { q: '選甲方案，開 x 公里的費用是 y 元。寫出 y 和 x 的關係式。', d: 1, t: 'ex', a: ['4x＋1100'], pre: 'y＝', err: [['1100x＋4', '每公里 4 元才要乘公里數，1100 元只收一次。', 'linab'], ['1104x', '1100 元只收一次，不用乘公里數。', 'setup']], why: 'x 公里是 4x 元，再加只收一次的 1100 元，所以 <b>y＝4x ＋ 1100</b>。', v: { b: 1100, a: 4 } },
        { q: '小安家選乙方案，最後付了 1220 元。這一天開了幾公里？', d: 2, t: 'num', a: H.R(80), suf: '公里', err: [[H.R(1220, 9), '1220 元裡有基本費，要先拿掉 500 元。', 'setup'], [720, '這是公里數的錢，還要除以每公里 9 元。', 'eqdiv'], [30, '看清楚，付的是乙方案的費用。', 'read']], why: '9x ＋ 500＝1220，9x＝720，x＝<b>80</b> 公里。', v: { b: 500, a: 9, y: 1220 } },
        { q: '開超過多少公里以後，甲方案會比乙方案便宜？', d: 3, t: 'num', a: H.R(120), suf: '公里', err: [[600, '基本費差 600 元，還要除以每公里差的 5 元。', 'eqdiv'], [150, '甲每公里要付 4 元，乙每公里要付 9 元，差的是 5 元。', 'setup'], [1580, '這是費用，題目問公里數。', 'setx']], why: '甲的基本費多 600 元，但是每公里少 5 元。600÷5＝120，開 120 公里時兩個一樣多，超過 <b>120</b> 公里，甲就比較便宜。', v: { A: [1100, 4], B: [500, 9] } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
