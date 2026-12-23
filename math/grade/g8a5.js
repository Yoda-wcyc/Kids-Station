/* 國二 八上 2-2 根式的運算（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：最簡根式、同類方根加減、根式乘除、分母有理化（一項、兩項）。不考：根號裡還有根號、三項的分母、立方根。
   程式題 49（d1 19／d2 20／d3 10）、應用題 7、素養題組 1。 */
(function (MG) {
  'use strict';
  var H = MG.H, simp = H.simp, show = H.exShow;
  var SF = [2, 3, 5, 6, 7, 10, 11, 13];                       // 沒有平方因數的數
  var rt = function (n) { return '√{' + n + '}'; };
  var kr = function (k, m) { return (k === 1 ? '' : k) + '√' + m; };   // k√m
  var pre = '（答案要化成最簡根式）';

  MG.unit({
    id: 'g8a5', pending: '待課本核對', e0: 'calc', keys: '√/',
    cards: [
      { t: '最簡根式：根號裡沒有可以搬出來的平方數，分母也沒有根號。',
        ex: '√{12}＝√{4×3}＝√{4}×√{3}＝<b>2√{3}</b>。',
        why: '4 是 2×2，開根號變成 2，才能搬到根號外面。直接寫成 4√{3} 就變大了：4√{3} 是 √{48}。' },
      { t: '乘和除：根號裡和根號裡算，根號外和根號外算。',
        ex: '2√{3}×5√{6}＝10√{18}＝10×3√{2}＝<b>30√{2}</b>。<br>√{30}÷√{5}＝√{30÷5}＝<b>√{6}</b>。',
        why: '(√{3}×√{6}) 自己乘自己是 3×6＝18，所以 √{3}×√{6} 就是 √{18}。' },
      { t: '加和減：根號裡的數一樣（同類方根）才能合併，只加減前面的數。',
        ex: '√{27}−√{12}＝3√{3}−2√{3}＝<b>√{3}</b>。',
        why: '把 √{3} 想成一段繩子：3 段拿走 2 段，剩 1 段。√{2} 和 √{3} 不一樣長，不能湊成同一種。' },
      { t: '加減不能拆根號：√{a＋b} 不是 √{a}＋√{b}。',
        ex: '√{9＋16}＝√{25}＝<b>5</b>，可是 √{9}＋√{16}＝3＋4＝7。',
        why: '拿簡單的數試一次就知道對不對。乘除可以拆，加減不行。' },
      { t: '分母有理化：分子、分母同乘一個數，把分母的根號變不見。',
        ex: '[[6/√{3}]]＝[[6×√{3}/√{3}×√{3}]]＝[[6√{3}/3]]＝<b>2√{3}</b>。',
        why: '上下同乘一樣的數，大小不會變；√{3}×√{3} 剛好是 3，分母就沒有根號了。' },
      { t: '分母有兩項：用平方差公式，加的改成減的再乘。',
        ex: '[[1/√{5}−2]]＝[[√{5}＋2/(√{5}−2)(√{5}＋2)]]＝[[√{5}＋2/5−4]]＝<b>√{5}＋2</b>。',
        why: '(a−b)(a＋b)＝a²−b²，兩個根號都平方，就都不見了。只乘 √{5} 的話，中間還會剩一個根號。' }
    ],
    learn: [
      { steps: 'A', title: '把平方數搬出根號', k: ['simp'], frames: [
        { t: '把 √{72} 化成最簡根式。先找 72 裡面最大的平方數。', m: '√{72}' },
        { t: '72＝36×2，36 是 6×6。拆成兩個根號相乘。', m: '√{72}＝√{36×2}＝√{36}×√{2}' },
        { t: '√{36} 是 6，搬到外面。2 沒有平方數可以搬，留在裡面。', m: '√{72}＝6√{2}' },
        { t: '檢查：6 搬回根號裡要變成 36，36×2＝72，對了。', m: '6√{2}＝√{6²×2}＝√{72}' }] },
      { steps: 'B', title: '先化簡，再加減', k: ['addsim'], frames: [
        { t: '√{50} 和 √{8} 看起來不一樣，先不要急著說不能合併。', m: '√{50}−√{8}' },
        { t: '各自化簡：50＝25×2，8＝4×2。', m: '＝5√{2}−2√{2}' },
        { t: '根號裡都是 2，是同一種。5 段減 2 段是 3 段。', m: '＝3√{2}' },
        { t: '直接寫 √{50−8}＝√{42} 就錯了：√{42} 約 6.5，3√{2} 只有約 4.2。', m: '√{50}−√{8} 不是 √{42}' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'simp', d: 1, n: 6, f: function (r, H, i) {
        var m = H.pick(r, SF), k = H.ri(r, 2, i < 3 ? 5 : 9), n = k * k * m; if (n > 500) return null;
        return H.Q('把 ' + rt(n) + ' 化成最簡根式。', n + '＝' + k * k + '×' + m + '，' + k * k + ' 開根號是 ' + k + '，搬到外面：' + rt(n) + '＝<b>' + show(kr(k, m)) + '</b>。',
          H.ex(kr(k, m), { err: [[kr(k * k, m), k * k + ' 搬出來要先開根號，變成 ' + k + '。', 'radout'], [kr(m, k), '裡面、外面的數放反了，平方數開根號後放外面。', 'radout']] }), { n: n });
      } },
      { k: 'issimp', d: 1, n: 3, f: function (r, H, i) {
        var p = H.shuffle(SF, r), a = p[0], b = p[1], c = p[2], k = H.ri(r, 2, 4), good = (i % 2 ? '√' : '2√') + a, w = '3√' + k * k * b, T = '[[1/√{' + c + '}]]', V = '√{[[1/' + p[3] + ']]}';
        return H.Q('下面哪一個是最簡根式？', show(w) + ' 的根號裡還能搬出 ' + k + '；' + T + ' 的分母有根號；' + V + ' 根號裡有分數。只有 <b>' + show(good) + '</b> 不能再化簡。',
          H.mce(good, [[w, 'radout'], ['1/√' + c, 'ratden'], ['√(1/' + p[3] + ')', 'ratden']], function (x) { return x === '1/√' + c ? T : /^√\(/.test(x) ? V : show(x); }), {});
      } },
      { k: 'mul', d: 1, n: 4, f: function (r, H, i) {
        var a = H.pick(r, SF), b = i === 3 ? a * H.pick(r, [4, 9]) : H.pick(r, SF); if (a === b) return null;
        var ans = simp('√(' + a * b + ')');
        return H.Q('計算 ' + rt(a) + '×' + rt(b) + pre + '。', rt(a) + '×' + rt(b) + '＝' + rt(a * b) + (ans === '√' + a * b ? '' : '＝<b>' + show(ans) + '</b>') + '。',
          H.ex(ans, { err: [['√' + (a + b), '乘法是根號裡的數相乘，不是相加。', 'radadd'], [String(a * b), '相乘以後還在根號裡，不要忘了根號。', 'radout']] }), { a: a, b: b });
      } },
      { k: 'like', d: 1, n: 4, f: function (r, H, i) {
        var m = H.pick(r, SF), a = H.ri(r, 3, 12), b = H.ri(r, 2, 9), mi = i % 2, s = mi ? a - b : a + b; if (s <= 1) return null;
        return H.Q('計算 ' + show(kr(a, m)) + (mi ? ' − ' : ' ＋ ') + show(kr(b, m)) + '。', '根號裡都是 ' + m + '，只算前面的數：' + a + (mi ? '−' : '＋') + b + '＝' + s + '，所以是 <b>' + show(kr(s, m)) + '</b>。',
          H.ex(kr(s, m), { err: [mi ? [String(s), '前面的數相減以後，根號還在。', 'radadd'] : [simp(s + '√' + 2 * m), '根號裡的數不用加，只加前面的數。', 'radadd'], [simp((mi ? a + b : a * b) + '√' + m), mi ? '看清楚是加還是減。' : '前面的數要相加，不是相乘。', 'read']] }), { a: a, b: b, m: m, s: mi ? -1 : 1 });
      } },
      { k: 'samekind', d: 1, n: 2, f: function (r, H) {
        var p = H.shuffle(SF.slice(0, 5), r), m = p[0], k = H.pick(r, [2, 3, 4]), w = [m * p[1], p[2] * 9, p[3] * 4];   // m×別的數：只看「是不是 m 的倍數」不能選對
        return H.Q('哪一個化簡以後，可以和 ' + rt(m) + ' 合併？', rt(k * k * m) + '＝' + show(kr(k, m)) + '，根號裡也是 ' + m + '，可以合併。其他的化簡以後，根號裡是別的數。',
          H.mce('√' + k * k * m, w.map(function (x) { return ['√' + x, 'radadd']; }), show), { m: m });
      } },
      // ---------- d2 ----------
      { k: 'addsim', d: 2, n: 5, f: function (r, H, i) {
        var m = H.pick(r, [2, 3, 5, 6, 7]), a = H.ri(r, 2, 6), b = H.ri(r, 1, 5), mi = i % 2, s = mi ? a - b : a + b; if (a === b || s < 1 || b === 1 && a < 3) return null;
        var A = a * a * m, B = b * b * m, op = mi ? ' − ' : ' ＋ ', ans = kr(s, m);
        var why = rt(A) + '＝' + show(kr(a, m)) + (b > 1 ? '、' + rt(B) + '＝' + show(kr(b, m)) : '') + '，' + show(kr(a, m)) + op + show(kr(b, m)) + '＝<b>' + show(ans) + '</b>。', bad = [simp('√' + (mi ? A - B : A + B)), '加減不能把根號裡的數直接加減，要先化簡。', 'sqrtadd'], b2 = [simp((mi ? a * a - b * b : a * a + b * b) + '√' + m), '平方數搬出來要先開根號。', 'radout'];
        if (i > 2) return H.Q(rt(A) + op + rt(B) + ' 等於哪一個？', why, H.mce(ans, [[bad[0], bad[2]], [b2[0], b2[2]], [simp(s + '√' + 2 * m), 'radadd'], [kr(s + 1, m), 'calc']], show), { A: A, B: B, s: mi ? -1 : 1 });
        return H.Q('計算 ' + rt(A) + op + rt(B) + pre + '。', why, H.ex(ans, { err: [bad, b2] }), { A: A, B: B, s: mi ? -1 : 1 });
      } },
      { k: 'muls', d: 2, n: 4, f: function (r, H) {
        var a = H.ri(r, 2, 6), c = H.ri(r, 2, 5), b = H.pick(r, SF.slice(0, 6)), d = H.pick(r, SF.slice(0, 6)); if (b === d) return null;
        var ans = simp(a * c + '√' + b * d);
        return H.Q('計算 ' + show(kr(a, b)) + '×' + show(kr(c, d)) + pre + '。', '外面乘外面：' + a + '×' + c + '＝' + a * c + '；裡面乘裡面：' + b + '×' + d + '＝' + b * d + '。合起來是 ' + show(a * c + '√' + b * d) + (ans === a * c + '√' + b * d ? '' : '＝<b>' + show(ans) + '</b>') + '。',
          H.ex(ans, { err: [[simp((a + c) + '√' + b * d), '外面的數也是用乘的。', 'radco'], [simp(a * c + '√' + (b + d)), '根號裡面也是用乘的。', 'radadd']] }), { a: a, b: b, c: c, d: d });
      } },
      { k: 'div', d: 2, n: 3, f: function (r, H, i) {
        var b = H.pick(r, [2, 3, 5, 7]), q = i === 2 ? H.pick(r, [12, 18, 8]) : H.pick(r, SF), a = b * q; if (q === b) return null; var ans = simp('√' + q);
        return H.Q('計算 ' + rt(a) + '÷' + rt(b) + pre + '。', '根號裡相除：' + a + '÷' + b + '＝' + q + '，所以是 ' + rt(q) + (ans === '√' + q ? '' : '＝<b>' + show(ans) + '</b>') + '。',
          H.ex(ans, { err: [[String(q), '相除以後還在根號裡。', 'radout'], [simp('√' + (a - b)), '除法是根號裡的數相除，不是相減。', 'radadd']] }), { a: a, b: b });
      } },
      { k: 'rat', d: 2, n: 5, f: function (r, H, i) {
        var b = H.pick(r, [2, 3, 5, 6, 7]), a = i < 3 ? b * H.ri(r, 2, 6) : H.ri(r, 1, 9); if (i >= 3 && a % b === 0) return null;
        var ans = simp(a + '√' + b + '/' + b), T = '[[' + a + '/√{' + b + '}]]', why = '分子、分母同乘 ' + rt(b) + '：' + T + '＝[[' + a + '√{' + b + '}/' + b + ']]' + (ans === a + '√' + b + '/' + b ? '' : '＝<b>' + show(ans) + '</b>') + '。';
        if (i === 2) return H.Q(T + ' 有理化以後是哪一個？', why, H.mce(ans, [[a + '√' + b, 'ratden'], [simp(a + '/' + b), 'ratden'], [simp(a / b + 1 + '√' + b), 'calc'], [simp('√' + a / b), 'radout']], show), { a: a, b: b });
        return H.Q('把 ' + T + ' 的分母有理化' + pre + '。', why, H.ex(ans, { err: [[a + '√' + b, '分子乘了 ' + rt(b) + '，分母變成 ' + b + '，不能丟掉。', 'ratden'], [simp(a + '/' + b), '分子也要乘 ' + rt(b) + '，大小才不會變。', 'ratden']] }), { a: a, b: b });
      } },
      { k: 'dist', d: 2, n: 3, f: function (r, H, i) {
        var a = H.pick(r, [2, 3, 5]), p = H.ri(r, 2, 4), q = H.pick(r, SF.slice(0, 5)), b = p * p * a, mi = i % 2; if (q === a) return null;
        var ex = '√' + a + '(√' + b + (mi ? '−' : '＋') + '√' + q + ')', ans = simp(ex);
        return H.Q('計算 ' + rt(a) + '(' + rt(b) + (mi ? ' − ' : ' ＋ ') + rt(q) + ')' + pre + '。', rt(a) + ' 兩項都要乘：' + rt(a * b) + (mi ? ' − ' : ' ＋ ') + rt(a * q) + '＝<b>' + show(ans) + '</b>。',
          H.ex(ans, { err: [[simp(a * p + (mi ? '−' : '＋') + '√' + q), '第二項也要乘 ' + rt(a) + '。', 'distr'], [simp(a * b + (mi ? '−' : '＋') + '√' + a * q), rt(a * b) + ' 要開根號，變成 ' + a * p + '。', 'radout']] }), { a: a, b: b, q: q, s: mi ? -1 : 1 });
      } },
      // ---------- d3 ----------
      { k: 'sq', d: 3, n: 3, f: function (r, H, i) {
        var a = H.pick(r, [3, 5, 6, 7]), b = H.pick(r, [2, 3, 5]), mi = i % 2; if (a <= b) return null;
        var ans = simp('(√' + a + (mi ? '−' : '＋') + '√' + b + ')²');
        return H.Q('計算 (' + rt(a) + (mi ? ' − ' : ' ＋ ') + rt(b) + ')²' + pre + '。', '用乘法公式：' + a + (mi ? ' − ' : ' ＋ ') + '2×' + rt(a) + '×' + rt(b) + ' ＋ ' + b + '＝<b>' + show(ans) + '</b>。',
          H.ex(ans, { err: [[String(mi ? a - b : a + b), mi ? '最後一項是「加」' + b + '，中間還要減 2×' + rt(a) + '×' + rt(b) + '。' : '中間還有 2×' + rt(a) + '×' + rt(b) + '。', 'sqmid'], [simp((a + b) + (mi ? '−' : '＋') + '√' + a * b), '中間項要乘 2。', 'sqmid']] }), { a: a, b: b, s: mi ? -1 : 1 });
      } },
      { k: 'conj', d: 3, n: 2, f: function (r, H) {
        var k = H.ri(r, 2, 4), m = H.pick(r, [2, 3, 5]), c = H.ri(r, 1, 5), ans = k * k * m - c * c; if (ans <= 0) return null;
        return H.Q('計算 (' + show(kr(k, m)) + ' ＋ ' + c + ')(' + show(kr(k, m)) + ' − ' + c + ')。', '平方差公式：(' + show(kr(k, m)) + ')² − ' + c + '²＝' + k * k * m + ' − ' + c * c + '＝<b>' + ans + '</b>。',
          H.num(ans, { neg: true, err: [[k * m - c * c, '(' + show(kr(k, m)) + ')² 是 ' + k * k + '×' + m + '，前面的 ' + k + ' 也要平方。', 'radco'], [k * k * m + c * c, '平方差是相減，不是相加。', 'sqdif']] }), { k: k, m: m, c: c });
      } },
      { k: 'ratb', d: 3, n: 3, f: function (r, H, i) {
        var c = H.ri(r, 1, 4), a = c * c + H.pick(r, [2, 3]), mi = i % 2, n = (a - c * c) * H.ri(r, 2, 3);   // 分母不能變成 1、也不能跟分子約光，不然只把符號反過來寫也會對
        if (!/^√/.test(simp('√' + a))) return null;
        var k = n / (a - c * c), ans = kr(k, a) + (mi ? '−' : '＋') + k * c;
        return H.Q('把 [[' + n + '/√{' + a + '}' + (mi ? '＋' : '−') + c + ']] 的分母有理化' + pre + '。', '分子、分母同乘 ' + rt(a) + (mi ? ' − ' : ' ＋ ') + c + '，分母變成 ' + a + ' − ' + c * c + '＝' + (a - c * c) + '，和分子的 ' + n + ' 約分，得 <b>' + show(ans) + '</b>。',
          H.ex(ans, { err: [[simp('√' + a + (mi ? '−' : '＋') + c), '分子的 ' + n + ' 也要乘，分母也要算出來，不是只把符號反過來。', 'ratconj'], [simp(n + '(√' + a + (mi ? '−' : '＋') + c + ')'), '分母是 ' + a + ' − ' + c * c + '＝' + (a - c * c) + '，還要除以它。', 'ratconj'], [simp(n + '(√' + a + (mi ? '−' : '＋') + c + ')/(' + (a + c * c) + ')'), '分母是平方「差」：' + a + ' − ' + c * c + '。', 'ratconj'], [simp(n + '√' + a + '/' + a + (mi ? '＋' : '−') + H.fmt(H.R(n, c)).replace('−', '')), '分母有兩項，不能拆成兩個分數。', 'ratconj']] }), { n: n, a: a, c: mi ? c : -c });
      } },
      { k: 'order', d: 3, n: 2, f: function (r, H) {
        var L = H.shuffle([[2, 5], [3, 3], [4, 2], [2, 10], [2, 11], [3, 5], [4, 3], [5, 2], [2, 13], [3, 6], [3, 7], [6, 2], [4, 5]], r).slice(0, 4).sort(function (x, y) { return y[0] * y[0] * y[1] - x[0] * x[0] * x[1]; });
        var top = function (g) { return L.slice(1).every(function (x) { return g(L[0]) >= g(x); }); };
        if (top(function (x) { return x[0]; }) || top(function (x) { return x[1]; }) || top(function (x) { return x[0] * x[1]; })) return null;   // 只看外面、只看裡面、或「外×裡」最大的，都不能剛好是答案
        return H.Q('下面哪一個數最大？', '把外面的數平方搬進根號裡再比：' + L.map(function (x) { return show(kr(x[0], x[1])) + '＝' + rt(x[0] * x[0] * x[1]); }).join('、') + '，最大的是 <b>' + show(kr(L[0][0], L[0][1])) + '</b>。',
          H.mce(kr(L[0][0], L[0][1]), L.slice(1).map(function (x) { return [kr(x[0], x[1]), 'radin']; }), show), { L: L });
      } },
      // ---------- 應用題 ----------
      { k: 'wSide', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var m = H.pick(r, [2, 3, 5, 6]), k = H.ri(r, 3, 6), n = k * k * m, o = [['一塊正方形的草地', '公尺'], ['一張正方形的色紙', '公分']][i]; if (n === 27 || n === 18) return null;   // 動畫用過
        return H.Q(o[0] + '，面積是 ' + n + ' 平方' + o[1] + '。它的邊長是多少' + o[1] + '？' + pre, '邊長×邊長＝' + n + '，邊長是 ' + rt(n) + '＝<b>' + show(kr(k, m)) + '</b> ' + o[1] + '。',
          H.ex(kr(k, m), { suf: o[1], err: [[H.simp(n + '/4'), '邊長是「自己乘自己等於 ' + n + '」的數，不是除以 4。', 'setup'], [kr(k * k, m), k * k + ' 搬出來要先開根號。', 'radout']] }), { n: n },
          { setupOpts: [rt(n), [n + '÷4', 'setup'], [n + '÷2', 'sqrthalf']] });
      } },
      { k: 'wArea', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = H.pick(r, i ? [[15, 5], [10, 2], [21, 3]] : [[14, 7], [6, 3], [15, 3]]), a = p[0], b = p[1], o = ['一塊長方形木板', '一面長方形的旗子'][i];
        var ans = simp('√' + a * b);
        return H.Q(o + '，長 ' + rt(a) + ' 公尺、寬 ' + rt(b) + ' 公尺。面積是多少平方公尺？' + pre, '面積＝長×寬＝' + rt(a) + '×' + rt(b) + '＝' + rt(a * b) + '＝<b>' + show(ans) + '</b> 平方公尺。',
          H.ex(ans, { suf: '平方公尺', err: [[simp('2√' + a + '＋2√' + b), '這樣算的是周長，題目問面積。', 'read'], [simp('√' + (a + b)), '根號裡的數要相乘。', 'radadd']] }), { a: a, b: b });
      } },
      { k: 'wPeri', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var m = H.pick(r, [2, 3, 5]), a = H.ri(r, 3, 5), b = H.ri(r, 1, 2), A = a * a * m, B = b * b * m, ans = kr(2 * (a + b), m), o = ['花圃', '菜園'][i];
        return H.Q('一個長方形的' + o + '，長 ' + rt(A) + ' 公尺、寬 ' + rt(B) + ' 公尺，繞一圈是多少公尺？' + pre, rt(A) + '＝' + show(kr(a, m)) + (b > 1 ? '、' + rt(B) + '＝' + show(kr(b, m)) : '') + '，長加寬是 ' + show(kr(a + b, m)) + '，再乘 2 是 <b>' + show(ans) + '</b> 公尺。',
          H.ex(ans, { suf: '公尺', err: [[kr(a + b, m), '只加了一個長和一個寬，還要乘 2。', 'read'], [simp('2√' + (A + B)), '根號裡的數不能直接加，要先化簡。', 'sqrtadd']] }), { A: A, B: B },
          { setupOpts: ['2×(' + rt(A) + '＋' + rt(B) + ')', [rt(A) + '×' + rt(B), 'setup'], ['2×' + rt(A + B), 'sqrtadd']] });
      } },
      { k: 'wOther', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var b = H.pick(r, [3, 5, 6]), k = H.ri(r, 2, 5), S = b * k, ans = kr(k, b);
        return H.Q('一塊長方形的布，面積 ' + S + ' 平方公尺，寬 ' + rt(b) + ' 公尺。長是多少公尺？' + pre, '長＝面積÷寬＝[[' + S + '/√{' + b + '}]]＝[[' + S + '√{' + b + '}/' + b + ']]＝<b>' + show(ans) + '</b> 公尺。',
          H.ex(ans, { suf: '公尺', err: [[String(k), '寬是 ' + rt(b) + '，不是 ' + b + '。', 'read'], [S + '√' + b, '要用面積「除以」寬。', 'setup']] }), { S: S, b: b },
          { setupOpts: [S + '÷' + rt(b), [S + '×' + rt(b), 'setup'], [S + '÷' + b, 'read']] });
      } }
    ],
    lit: [{ id: 'g8a5-L1',
      ctx: { cap: '剪一張「對摺後形狀不變」的紙', text: '影印紙有個特別的地方：對摺剪開以後，小張和大張的形狀一模一樣，因為長都是寬的 √{2} 倍。美勞課要照這個規則做一張大紙，寬是 20 公分。', src: '紙的尺寸是為了好算而假設的' },
      qs: [
        { q: '這張大紙的長是幾公分？（答案要化成最簡根式）', d: 1, t: 'ex', a: ['20√2'], suf: '公分', err: [['20＋√2', '是 √2 「倍」，要用乘的。', 'setup'], ['√40', '20 沒有平方，不能直接搬進根號裡。', 'radin']], why: '長＝寬的 √{2} 倍＝20×√{2}＝<b>20√{2}</b> 公分。', v: { w: 20 } },
        { q: '把這張大紙的長對摺、剪開，得到兩張小紙。小紙較短的邊是幾公分？（答案要化成最簡根式）', d: 2, t: 'ex', a: ['10√2'], suf: '公分', err: [['10', '對摺的是長，不是寬。', 'read'], ['20√2', '這是大紙的長，對摺以後只剩一半。', 'read'], ['20', '另一邊是 10√{2}，約 14.1，比 20 短。', 'read']], why: '摺的是長：20√{2}÷2＝10√{2}，約 14.1；寬沒有變，還是 20。所以較短的邊是 <b>10√{2}</b> 公分。', v: { w: 20 } },
        { q: '拿一張小紙，把較長的邊再對摺、剪開一次，得到更小的紙。更小的紙，周長是幾公分？（答案要化成最簡根式）', d: 3, t: 'ex', a: ['20＋20√2'], suf: '公分', err: [['10＋10√2', '只加了一個長和一個寬，還要乘 2。', 'read'], ['40＋20√2', '這是小紙的周長，還要再對摺一次。', 'read'], ['40√2', '10 和 10√{2} 不是同類方根，不能合併。', 'radadd']], why: '小紙的兩邊是 20 和 10√{2}，較長的 20 對摺變成 10。周長＝2×(10＋10√{2})＝<b>20＋20√{2}</b> 公分。10√{2} 還是 10 的 √{2} 倍，形狀沒有變。', v: { w: 20 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
