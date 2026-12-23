/* 國二 八上 4-1 因式分解法解一元二次方程式（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：什麼是解、兩個數相乘是 0、用因式分解求解、重根。不考：配方和公式解（g8a10）、根與係數的關係、解的取捨（g8a11；應用題會直接寫「邊長是正的」）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。
   除了 sq，兩個解都不互為相反數（正負號弄反才不會剛好算對）；動畫 CJ、重點卡、學頁用過的一組解不出。 */
(function (MG) {
  'use strict';
  var H = MG.H, simp = H.simp, show = H.exShow;
  var N = function (n) { return show(String(n)); };                          // 負號換成 −
  var par = function (n) { return n < 0 ? '(' + N(n) + ')' : N(n); };
  var P = function (a, b, c) { return simp(a + 'x²＋(' + b + ')x＋(' + c + ')'); };   // ax²＋bx＋c
  var lin = function (m, n) { return simp(m + 'x＋(' + n + ')'); };              // mx＋n
  var F = function (m, n) { return n === 0 && m === 1 ? 'x' : '(' + lin(m, n) + ')'; };
  var S = function (n, m) { return simp('(' + n + ')/' + m); };                // 分數的解
  var or = function (p, q) { return 'x＝<b>' + show(String(p)) + '</b> 或 x＝<b>' + show(String(q)) + '</b>'; };
  var USED = ['2,5', '-4,1', '0,5', '0,7', '-6,4', '-6,3', '-3,6', '-3,5', '0,9', '-3,4'];   // 動畫、重點卡、學頁的例子
  // 抽兩個整數解：不是 0、不一樣、不互為相反數、沒用過；由小到大
  function two(r, lo, hi) {
    var p = H.ri(r, lo, hi), q = H.ri(r, lo, hi), t = Math.min(p, q); q = Math.max(p, q); p = t;
    return !p || !q || p === q || p + q === 0 || USED.indexOf(p + ',' + q) >= 0 ? null : [p, q];
  }
  var sol = function (a, err) { return H.ex(a.map(function (x) { return simp(String(x)); }), { sol: true, pre: 'x＝', err: err }); };
  var ONE = '只對了一個，還有一個解。';
  var neg = function (p, q, t) { return [[simp('−(' + p + ')'), simp('−(' + q + ')')], t || '正負號反了：讓 ' + show(lin(1, -q)) + ' 變成 0 的是 ' + N(q) + '，不是 ' + N(-q) + '。', 'rootsgn']; };

  MG.unit({
    id: 'g8a9', pending: '待課本核對', e0: 'zeroprd', keys: '/',
    cards: [
      { t: '「解」就是代進去以後，等號兩邊一樣大的數。',
        ex: 'x²−x＝12，代 x＝4：4²−4＝12，兩邊一樣，所以 <b>4 是一個解</b>。代 x＝−3：(−3)²−(−3)＝9＋3＝12，<b>−3 也是解</b>。',
        why: '有 x² 的時候，正數和負數都可能符合，最多有兩個解。找到一個以後，還要再找找看有沒有另一個。' },
      { t: '兩個數相乘是 0，至少有一個是 0。',
        ex: '(x−3)(x＋6)＝0，所以 x−3＝0 或 x＋6＝0，<b>x＝3 或 x＝−6</b>。',
        why: '5×□＝0，□ 只能是 0。別的數就不行：相乘是 12，可以是 3×4，也可以是 2×6，猜不出來。' },
      { t: '三個步驟：右邊變成 0，左邊因式分解，每個括號各自等於 0。',
        ex: 'x²＋2x＝24<br>→ x²＋2x−24＝0<br>→ (x＋6)(x−4)＝0<br>→ <b>x＝−6 或 x＝4</b>。',
        why: '只有右邊是 0 的時候，才可以把兩個括號拆開來看，所以第一步一定先把右邊變成 0。' },
      { t: '不要兩邊同除以 x，會弄丟一個解。',
        ex: 'x²＝9x → x²−9x＝0 → x(x−9)＝0 → <b>x＝0 或 x＝9</b>。',
        why: '同除以 x 只剩 x＝9。可是 x 有可能是 0，0 不能拿來除，x＝0 這個解就不見了。' },
      { t: '兩個括號一樣，兩個解也一樣，叫做重根。',
        ex: 'x²−10x＋25＝0 → (x−5)²＝0 → <b>x＝5（重根）</b>。',
        why: '(x−5)² 就是 (x−5)(x−5)，兩個括號都要 x＝5 才會變成 0，所以只有一個數。' },
      { t: '括號裡 x 前面有數字，最後還要除以它。',
        ex: '2x²−x−3＝0 → (2x−3)(x＋1)＝0 → 2x＝3 或 x＝−1 → <b>x＝[[3/2]] 或 x＝−1</b>。',
        why: '2x−3＝0 是一個小方程式：先把 3 移過去，再除以 2。直接寫 x＝3 的話，2×3−3＝3，不是 0。' }
    ],
    learn: [
      { steps: 'A', title: '從移項到兩個解', k: ['std', 'mov'], frames: [
        { t: '解 x²−3x＝18。右邊不是 0，還不能拆開。', m: 'x²−3x＝18' },
        { t: '兩邊同減 18，讓右邊變成 0。', m: 'x²−3x−18＝0' },
        { t: '找兩個數：相乘是 −18、相加是 −3，就是 −6 和 3。', m: '(x−6)(x＋3)＝0' },
        { t: '乘起來是 0，至少一個括號是 0。', m: 'x−6＝0 或 x＋3＝0' },
        { t: '兩個小方程式各解一次。', m: 'x＝6 或 x＝−3' },
        { t: '代回原來的式子檢查：36−18＝18，9＋9＝18，都對。', m: '6²−3×6＝18' }] },
      { steps: 'B', title: '看起來分解好了，其實不能拆', k: ['exp'], frames: [
        { t: '解 (x＋1)(x−3)＝12。左邊是兩個括號相乘，可是右邊是 12，不是 0。', m: '(x＋1)(x−3)＝12' },
        { t: '相乘是 12 的兩個數太多了：3×4、2×6……所以不能寫 x＋1＝12。先乘開。', m: 'x²−2x−3＝12' },
        { t: '兩邊同減 12，右邊才是 0。', m: 'x²−2x−15＝0' },
        { t: '重新因式分解：相乘是 −15、相加是 −2，就是 −5 和 3。', m: '(x−5)(x＋3)＝0' },
        { t: '兩個解代回去檢查：6×2＝12，(−2)×(−6)＝12，都對。', m: 'x＝5 或 x＝−3' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'chk', d: 1, n: 4, f: function (r, H, i) {
        var t = two(r, -7, 8); if (!t) return null; var p = t[0], q = t[1], b = -p - q, c = p * q;
        var L = i % 2 ? [p, -p, -q, p + q, 0] : [p, q, -p, -q, b]; if (i % 2 && (p + q === -p || p + q === -q || p + q === p) || !(i % 2) && [p, q, -p, -q].indexOf(b) >= 0) return null;
        var ok = function (x) { return x * x + b * x + c === 0; }, E = show(P(1, b, c)), hit = L.filter(ok);
        return H.Q('下面哪些數是 ' + E + '＝0 的解？（把對的全部選起來）', '把每個數代進左邊，算出來是 0 的才是解。' + hit.map(function (x) { return '代 ' + N(x) + '：' + N(x * x) + (b * x < 0 ? '−' : '＋') + Math.abs(b * x) + (c < 0 ? '−' : '＋') + Math.abs(c) + '＝0'; }).join('；') + '。其他的數算出來都不是 0，所以選 <b>' + hit.map(N).join('、') + '</b>。',
          H.set(H.shuffle(L, r), ok, N), {});
      } },
      { k: 'zero', d: 1, n: 6, f: function (r, H, i) {
        var t = two(r, -9, 9); if (!t) return null; var p = t[0], q = t[1], k = H.ri(r, 2, 6), T, a = [p, q], er = [neg(p, q)], why;
        if (i === 2) { p = 0; a = [0, q]; if (Math.abs(q) < 2 || q === 5 || q === 7 || q === 9) return null; T = 'x' + F(1, -q); er = [neg(0, q), [[q, q].map(String), 'x 自己也是一個因式，x＝0 也是解。', 'rootmis']]; why = '相乘是 0，所以 x＝0 或 ' + show(lin(1, -q)) + '＝0。'; }
        else if (i === 4) { if (k === p || k === q) return null; T = k + F(1, -p) + F(1, -q); er.push([[k, p].map(String), k + ' 只是乘在前面的數，它不會變成 0，不是解。', 'zeroprd']); why = k + ' 不是 0，所以是 ' + show(lin(1, -p)) + '＝0 或 ' + show(lin(1, -q)) + '＝0。'; }
        else if (i === 5) { k = H.pick(r, [2, 3]); if (p % k === 0) return null; a = [S(p, k), q]; T = F(k, -p) + F(1, -q); er = [neg(a[0], q), [[p, q].map(String), show(lin(k, -p)) + '＝0，移項以後還要除以 ' + k + '。', 'calc']]; why = '相乘是 0，所以 ' + show(lin(k, -p)) + '＝0 或 ' + show(lin(1, -q)) + '＝0，第一個移項後要再除以 ' + k + '。'; }
        else { if (i === 1 && !(p < 0 && q < 0) || i !== 1 && !(p < 0 && q > 0)) return null; if (i % 2) T = F(1, -q) + F(1, -p); else T = F(1, -p) + F(1, -q); er.push([[p, p].map(String), ONE, 'rootmis']); why = '相乘是 0，至少一個括號是 0：' + show(lin(1, -p)) + '＝0 或 ' + show(lin(1, -q)) + '＝0。'; }
        return H.Q('解方程式 ' + show(T) + '＝0。', why + '解是 ' + or(a[0], a[1]) + '。', sol(a, er), {});
      } },
      { k: 'gcf', d: 1, n: 5, f: function (r, H, i) {
        var a = i < 2 ? 1 : H.ri(r, 2, 5), p = H.ri(r, 3, 12) * (i % 2 ? -1 : 1), q; if ([5, 7, 9].indexOf(p) >= 0) return null;   // 動畫、重點卡用過
        if (i === 4) {
          return H.Q('方程式 x²＝' + p + 'x 的解是哪一個？', '不能兩邊同除以 x，因為 x 可能是 0。移項得 x²−' + p + 'x＝0，提出 x：x(x−' + p + ')＝0，所以 <b>x＝0 或 x＝' + p + '</b>。',
            H.mce('0 或 ' + p, [['只有 ' + p, 'rootmis'], ['0 或 −' + p, 'rootsgn'], [p + ' 或 −' + p, 'facform']], function (x) { return x.replace(/^(只有 )?/, function (m) { return m + 'x＝'; }).replace(/或 /, '或 x＝'); }), {});
        }
        if (i === 2) p = a * H.pick(r, [2, 3, 6, 8]); if (i === 3 && p % a === 0) return null; q = S(p, a);   // i＝2 可以整除、i＝3 解是分數
        var g = H.gcd(a, Math.abs(p)), T = g > 1 ? g + 'x' : 'x', in_ = lin(a / g, -p / g);
        return H.Q('解方程式 ' + show(P(a, -p, 0)) + '＝0。', '每一項都有 ' + T + '，先提出來：' + T + '(' + show(in_) + ')＝0。所以 x＝0 或 ' + show(in_) + '＝0，解是 ' + or(0, q) + '。',
          sol([0, q], [neg(0, q, '正負號反了：' + show(in_) + '＝0，移項以後要變號。'), a > 1 ? [['0', String(p)], a + 'x＝' + N(p) + '，還要除以 ' + a + '。', 'calc'] : [[q, q].map(String), 'x＝0 也是解，不要把 x 除掉。', 'rootmis']]), {});
      } },
      { k: 'sq', d: 1, n: 4, f: function (r, H, i) {
        var a = i < 2 ? 1 : H.ri(r, 2, 5), k = H.ri(r, 3, i < 2 ? 12 : 9); if (H.gcd(k, a) > 1) return null;
        var A = a * a, K = k * k, m = S(k, a), L = '(' + show(lin(a, k)) + ')(' + show(lin(a, -k)) + ')', eq = i === 3 ? show(P(A, 0, 0)) + '＝' + K : show(P(A, 0, -K)) + '＝0';
        return H.Q('用因式分解解方程式 ' + eq + '。', (i === 3 ? '先移項讓右邊變成 0，' : '') + '左邊是平方差：' + (a > 1 ? '(' + a + 'x)²' : 'x²') + '−' + k + '²＝' + L + '。兩個括號各自等於 0，解是 ' + or(m, simp('−(' + m + ')')) + '。',
          sol([m, simp('−(' + m + ')')], [[[S(K, A), S(-K, A)], K + ' 是 ' + k + '²，要拆成 ' + (a > 1 ? '(' + a + 'x＋' + k + ')(' + a + 'x−' + k + ')' : '(x＋' + k + ')(x−' + k + ')') + '。', 'facform'], a > 1 ? [[String(k), String(-k)], a + 'x＝' + k + '，還要除以 ' + a + '。', 'calc'] : [[m, m], '還有一個負的解，它的平方也是 ' + K + '。', 'rootmis']]), {});
      } },
      // ---------- d2 ----------
      { k: 'std', d: 2, n: 6, f: function (r, H, i) {
        var t = two(r, -9, 9); if (!t) return null; var p = t[0], q = t[1]; if (i < 2 ? !(p > 0) : i < 4 ? !(q < 0) : !(p < 0 && q > 0)) return null; if (i > 3 && (i === 4) !== (p + q > 0)) return null;
        return H.Q('解方程式 ' + show(P(1, -p - q, p * q)) + '＝0。', '找兩個數，相乘是 ' + N(p * q) + '、相加是 ' + N(-p - q) + '，就是 ' + N(-p) + ' 和 ' + N(-q) + '。分解成 ' + show(F(1, -p) + F(1, -q)) + '＝0，解是 ' + or(p, q) + '。',
          sol([p, q], [neg(p, q, '括號裡的數移到右邊要變號，把解代回去檢查。'), [[String(p), String(-q)], '有一個解的正負號不對，代回去檢查。', 'rootsgn']]), {});
      } },
      { k: 'mov', d: 2, n: 4, f: function (r, H, i) {
        var t = two(r, -9, 9); if (!t) return null; var p = t[0], q = t[1], b = -p - q, c = p * q, E, bad = [[String(p), String(-q)], '有一個解的正負號不對，代回去檢查。', 'rootsgn'], m;
        if (i === 0 || i === 1) { if (c > 0 && i === 0 || c < 0 && i === 1) return null; E = [P(1, b, 0), -c]; if (p === -c || q === -c || p === -c - b || q === -c - b) return null; bad = [[String(-c), String(-c - b)], '右邊是 ' + N(-c) + '，不是 0，不能把 x 和 ' + show(lin(1, b)) + ' 拆開。', 'zeroprd']; }
        else if (i === 2) E = ['x²', lin(-b, -c)];
        else { m = H.ri(r, 2, 8); if (b + m === 0 || m === c) return null; E = [P(2, b, 0), P(1, 0, -c)]; }
        return H.Q('解方程式 ' + E.map(N).join('＝') + '。', '先移項，讓右邊變成 0：' + show(P(1, b, c)) + '＝0。再分解成 ' + show(F(1, -p) + F(1, -q)) + '＝0，解是 ' + or(p, q) + '。', sol([p, q], [neg(p, q), bad]), {});
      } },
      { k: 'dbl', d: 2, n: 3, f: function (r, H, i) {
        var a = i === 2 ? H.pick(r, [2, 3]) : 1, p = H.ri(r, 3, 11) * (i === 1 ? -1 : 1); if (p === 5 || a > 1 && (p % a === 0)) return null; var s = S(p, a), T = show(lin(a, -p));
        return H.Q('解方程式 ' + show(P(a * a, -2 * a * p, p * p)) + '＝0。', '左邊是完全平方：(' + T + ')²＝0。兩個括號一樣，都要 ' + T + '＝0，所以 x＝<b>' + show(s) + '</b>（重根）。',
          sol([s], [[[s, simp('−(' + s + ')')], '這是完全平方，兩個括號一樣，只有一個解。', 'facform'], [[simp('−(' + s + ')'), simp('−(' + s + ')')], '正負號反了：' + T + '＝0，移項以後要變號。', 'rootsgn']]), {});
      } },
      { k: 'lead', d: 2, n: 3, f: function (r, H, i) {
        var a = H.pick(r, [2, 3, 5]), p = H.ri(r, -7, 7), q = H.ri(r, -6, 6); if (!p || !q || p % a === 0 || p === -a * q || p === q || (p > 0) === (q > 0) && i < 2 || a === 2 && p === 3 && q === -1) return null; var s = S(p, a);
        return H.Q('解方程式 ' + show(P(a, -a * q - p, p * q)) + '＝0。', '用十字交乘分解成 ' + show(F(a, -p) + F(1, -q)) + '＝0，所以 ' + show(lin(a, -p)) + '＝0 或 ' + show(lin(1, -q)) + '＝0，解是 ' + or(s, q) + '。',
          sol([s, q], [neg(s, q), [[String(p), String(q)], a + 'x＝' + N(p) + '，還要除以 ' + a + '。', 'calc']]), {});
      } },
      { k: 'mis', d: 2, n: 3, f: function (r, H, i) {
        var t = two(r, -8, 9); if (!t) return null; var p = t[0], q = t[1], b = -p - q, c = p * q, m = -c, L, why, A = function (x, y) { return show(lin(1, x)) + '＝0 或 ' + show(lin(1, y)) + '＝0'; }, X = function (x, y) { return 'x＝' + N(x) + ' 或 x＝' + N(y); }, E = show(P(1, b, c)) + '＝0';
        if (i === 0) { L = [show(F(1, -p) + F(1, -q)) + '＝0', A(-p, -q), X(-p, -q)]; why = '前兩步都對。' + show(lin(1, -p)) + '＝0 的解是 ' + N(p) + '，移到右邊要變號，所以 <b>第 3 步</b> 錯了，應該是 ' + X(p, q) + '。'; }
        else if (i === 1) { if (m <= 0 || [p, q].indexOf(m) >= 0 || [p, q].indexOf(m - b) >= 0) return null; E = show(P(1, b, 0)) + '＝' + m; L = ['x(' + show(lin(1, b)) + ')＝' + m, 'x＝' + m + ' 或 ' + show(lin(1, b)) + '＝' + m, X(m, m - b)]; why = '第 1 步只是提出 x，沒有錯。可是右邊是 ' + m + '，不是 0，不能拆開，所以 <b>第 2 步</b> 錯了。要先移項讓右邊變成 0，再分解。'; }
        else { L = [show(F(1, p) + F(1, q)) + '＝0', A(p, q), X(-p, -q)]; why = '把第 1 步乘開檢查：' + show(P(1, p + q, c)) + '，一次項的正負號不對，所以 <b>第 1 步</b> 就錯了，應該是 ' + show(F(1, -p) + F(1, -q)) + '＝0。'; }
        var ty = ['facsgn', 'zeroprd', 'rootsgn'], a = [3, 2, 1][i];
        return H.Q(H.pick(r, ['小安', '小宇', '小晴']) + '解 ' + E + '，寫了三步：<br>① ' + L[0] + '<br>② ' + L[1] + '<br>③ ' + L[2] + '<br>從哪一步開始錯？', why,
          H.mce('第 ' + a + ' 步', [1, 2, 3].filter(function (x) { return x !== a; }).map(function (x) { return ['第 ' + x + ' 步', ty[x - 1]]; }).concat([['三步都對', 'rootsgn']])), {});
      } },
      // ---------- d3 ----------
      { k: 'exp', d: 3, n: 4, f: function (r, H, i) {
        var t = two(r, -8, 9); if (!t) return null; var p = t[0], q = t[1], u = i === 3 ? 0 : H.ri(r, -6, 6), w = p + q - u, k = u * w - p * q;
        if (i !== 3 && (!u || !w) || u === w || !k || Math.abs(k) > 40 || k < 0 && i !== 2 || !w || u + w === 0) return null; if ([p, q].some(function (x) { return x === u + k || x === w + k; })) return null;
        var T = F(1, -u) + F(1, -w);
        return H.Q('解方程式 ' + show(T) + '＝' + N(k) + '。', '右邊不是 0，不能拆開。先乘開再移項：' + show(P(1, -u - w, p * q)) + '＝0，分解成 ' + show(F(1, -p) + F(1, -q)) + '＝0，解是 ' + or(p, q) + '。',
          sol([p, q], [[[String(u + k), String(w + k)], '右邊是 ' + N(k) + '，不是 0，不能讓每個因式都等於 ' + N(k) + '。', 'zeroprd'], [[String(u), String(w)], '這是右邊等於 0 的解，可是右邊是 ' + N(k) + '。', 'zeroprd'], neg(p, q)]), {});
      } },
      { k: 'par', d: 3, n: 3, f: function (r, H, i) {
        var t = two(r, -8, 8); if (!t) return null; if (r() < 0.5) t.reverse(); var p = t[0], q = t[1], b = -p - q, c = p * q; if (Math.abs(p) < 2 || (c === 10 && Math.abs(b) === 7) || (i === 0 && Math.abs(q) < 2)) return null;   // x²−7x＋10 是動畫的例子
        var kb = i !== 1, m = kb ? b : c, E = kb ? 'x² ＋ mx ' + (c < 0 ? '−' : '＋') + ' ' + Math.abs(c) : show(P(1, b, 0)) + ' ＋ m', sub = kb ? p * p + (p < 0 ? ' − ' : ' ＋ ') + Math.abs(p) + 'm' + (c < 0 ? ' − ' : ' ＋ ') + Math.abs(c) : p * p + (b * p < 0 ? ' − ' : ' ＋ ') + Math.abs(b * p) + ' ＋ m';
        return H.Q('方程式 ' + E + '＝0 有一個解是 ' + N(p) + '。m 是多少？另一個解是多少？', '解代進去會成立：代 x＝' + N(p) + '，' + sub + '＝0，得 m＝<b>' + N(m) + '</b>。方程式是 ' + show(P(1, b, c)) + '＝0，分解成 ' + show(F(1, -p) + F(1, -q)) + '＝0，另一個解是 <b>' + N(q) + '</b>。',
          H.nums([m, q], ['（m）', '（另一個解）'], { neg: true, err: [[H.tup(-m, q), 'm 移項以後正負號要變。', 'calc'], [H.tup(m, -q), '另一個解的正負號反了，代回去檢查。', 'rootsgn'], [H.tup(m, p), '這是題目給的那一個解，要寫另一個。', 'read']] }), {});
      } },
      { k: 'mk', d: 3, n: 3, f: function (r, H, i) {
        var a = i === 2 ? H.pick(r, [2, 3]) : 1, t = two(r, -8, 8); if (!t) return null; if (r() < 0.5) t.reverse(); var p = t[0], q = t[1]; if (a > 1 && (p % a === 0 || p === -a * q)) return null;
        var b = -a * q - p, c = p * q, s = S(p, a), o = a > 1 ? [[P(a, p - a * q, -c), 'rootsgn'], [P(1, -p - q, c), 'calc']] : [[P(1, b, -c), 'facsgn'], [P(1, c, b), 'crossm']]; if (Math.abs(b) < 2 || b === c) return null;
        return H.Q('哪一個方程式的兩個解是 ' + show(s) + ' 和 ' + N(q) + '？', '倒過來想：解是 ' + show(s) + '，因式是 ' + show(lin(a, -p)) + '；解是 ' + N(q) + '，因式是 ' + show(lin(1, -q)) + '。乘開 ' + show(F(a, -p) + F(1, -q)) + '，得到 <b>' + show(P(a, b, c)) + '＝0</b>。把兩個解代進去，都會是 0。',
          H.mce(P(a, b, c), [[P(a, -b, c), 'rootsgn']].concat(o), function (x) { return show(x) + '＝0 '; }), {});   // 最後留一個空格：檢查工具把選項接在一起看，不然會看成 0x²
      } },
      // ---------- 應用題 ----------
      { k: 'wMul', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = two(r, -12, 9); if (!t || t[0] > 0 || t[1] < 0) return null; var p = t[0], q = t[1], d = -p - q, k = -p * q; if (d < 2 || d > 8 || k < 12 || q === k || q === k - d) return null;
        return H.Q('一個數，和比它大 ' + d + ' 的數相乘，等於 ' + k + '。這個數可能是多少？（正的、負的都要寫）', '設這個數是 x，大 ' + d + ' 的數是 x＋' + d + '，列式 x(x＋' + d + ')＝' + k + '。移項得 ' + show(P(1, d, -k)) + '＝0，分解成 ' + show(F(1, -p) + F(1, -q)) + '＝0，解是 ' + or(p, q) + '。',
          sol([p, q], [neg(p, q), [[String(k), String(k - d)], '右邊是 ' + k + '，不是 0，不能拆開。', 'zeroprd']]), { d: d, k: k },
          { setupOpts: ['x(x＋' + d + ')＝' + k, ['x＋(x＋' + d + ')＝' + k, 'setup'], ['x(x−' + d + ')＝' + k, 'setup']] });
      } },
      { k: 'wDiff', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = two(r, -8, 11); if (!t || t[0] > 0 || t[1] < 0) return null; var p = t[0], q = t[1], b = p + q, k = -p * q; if (b < 2 || k < 6 || q === 2 || p === -1) return null;
        return H.Q('一個數的平方，比它的 ' + b + ' 倍多 ' + k + '。這個數可能是多少？（正的、負的都要寫）', '設這個數是 x，列式 x²＝' + b + 'x＋' + k + '。移項得 ' + show(P(1, -b, -k)) + '＝0，分解成 ' + show(F(1, -p) + F(1, -q)) + '＝0，解是 ' + or(p, q) + '。',
          sol([p, q], [neg(p, q), [[String(k), String(k + b)], '右邊要先變成 0，才能把兩個因式拆開。', 'zeroprd']]), { b: b, k: k },
          { setupOpts: ['x²＝' + b + 'x＋' + k, ['x²＋' + k + '＝' + b + 'x', 'setup'], ['2x＝' + b + 'x＋' + k, 'setup']] });
      } },
      { k: 'wRect', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.ri(r, 3, 12), q = H.ri(r, p + 1, p + 7), s = p + q, k = p * q, o = [['一條長 ' + 2 * s + ' 公分的鐵絲，剛好圍成一個長方形', '公分'], ['繞一塊長方形菜園走一圈是 ' + 2 * s + ' 公尺', '公尺']][i]; if (USED.indexOf(p + ',' + q) >= 0) return null;
        return H.Q(o[0] + '，它的面積是 ' + k + ' 平方' + o[1] + '。這個長方形的兩個邊長各是多少' + o[1] + '？', '一長一寬相加是 ' + 2 * s + '÷2＝' + s + '。設一邊是 x，另一邊是 ' + s + '−x，列式 x(' + s + '−x)＝' + k + '。整理得 ' + show(P(1, -s, k)) + '＝0，分解成 (x − ' + p + ')(x − ' + q + ')＝0，兩邊是 <b>' + p + '</b> 和 <b>' + q + '</b> ' + o[1] + '。',
          H.ex([String(p), String(q)], { sol: true, join: '和', suf: o[1], err: [neg(p, q, '邊長不會是負的，因式和解的正負號弄反了。'), [[String(k), String(Math.abs(s - k))], '右邊不是 0，不能把 x 和 ' + s + '−x 拆開。', 'zeroprd']] }), { L: 2 * s, k: k },
          { setupOpts: ['x(' + s + '−x)＝' + k, ['x(' + 2 * s + '−x)＝' + k, 'setup'], ['x(' + s + '＋x)＝' + k, 'setup']] });
      } },
      { k: 'wSqr', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 6, 13), a = i ? -H.ri(r, 2, 4) : H.ri(r, 2, 4), b = H.ri(r, 3, 8), k = (x + a) * (x + b), q = -a - b - x, u = ['公尺', '公分'][i]; if (a === b || a + b < 1 || q === -x) return null;
        var T = '(' + lin(1, a) + ')(' + lin(1, b) + ')', B = Math.abs(a);
        return H.Q((i ? '一張正方形的紙板，一邊剪短 ' + B + ' 公分，另一邊接長 ' + b + ' 公分' : '一塊正方形的草地，一邊加長 ' + a + ' 公尺，另一邊加長 ' + b + ' 公尺') + '，變成面積 ' + k + ' 平方' + u + '的長方形。原來的邊長是多少' + u + '？（邊長是正的）', '設原來的邊長是 x，列式 ' + show(T) + '＝' + k + '。右邊不是 0，乘開再移項：' + show(P(1, a + b, a * b - k)) + '＝0，分解成 ' + show(F(1, -x) + F(1, -q)) + '＝0。邊長是正的，所以是 <b>' + x + '</b> ' + u + '。',
          H.num(x, { suf: u, err: [[-q, '因式和解的正負號弄反了，代回去檢查。', 'rootsgn'], [x + b, '這是加長以後的邊，題目問原來的邊長。', 'read']] }), { a: a, b: b, k: k },
          { setupOpts: [T + '＝' + k, ['x²' + (a < 0 ? '−' : '＋') + B + '×' + b + '＝' + k, 'setup'], ['(' + lin(1, a) + ')＋(' + lin(1, b) + ')＝' + k, 'setup']] });
      } }
    ],
    lit: [{ id: 'g8a9-L1',
      ctx: { cap: '猜數字遊戲', text: '姊姊教大家玩猜數字。每個人心裡想一個數，正的、負的都可以。把這個數減 1，再把這個數加 3，最後把這兩個結果相乘，說出答案。例如想的數是 2，減 1 是 1，加 3 是 5，相乘以後說「5」。', src: '遊戲規則是為了練習而設計的' },
      qs: [
        { q: '小安想的數是 5，他應該說出多少？', d: 1, t: 'num', a: H.R(32), err: [[28, '加 3 是拿原來的 5 去加，不是拿減完的 4。', 'read'], [12, '最後是相乘，不是相加。', 'read']], why: '兩個結果都從原來的 5 開始算：5−1＝4，5＋3＝8，相乘是 4×8＝<b>32</b>。', v: { x: 5 } },
        { q: '小宇說出的答案是 0。他想的數可能是多少？把可能的都寫出來。', d: 2, t: 'ex', a: ['1', '−3'], sol: true, err: [[['−1', '3'], '讓 x−1 變成 0 的是 1，不是 −1。', 'rootsgn']], why: '設想的數是 x，(x−1)(x＋3)＝0。相乘是 0，至少一個是 0，所以 x−1＝0 或 x＋3＝0，是 <b>1</b> 或 <b>−3</b>。', v: { k: 0 } },
        { q: '小晴說出的答案是 45。她想的數可能是多少？把可能的都寫出來。', d: 3, t: 'ex', a: ['6', '−8'], sol: true, err: [[['46', '42'], '右邊是 45，不是 0，不能讓每個括號都等於 45。', 'zeroprd'], [['−6', '8'], '正負號反了，照規則代回去算一次。', 'rootsgn']], why: '(x−1)(x＋3)＝45，右邊不是 0，先乘開再移項：x²＋2x−48＝0，分解成 (x−6)(x＋8)＝0，是 <b>6</b> 或 <b>−8</b>。檢查：5×9＝45，(−9)×(−5)＝45。', v: { k: 45 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
