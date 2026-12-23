/* 國二 八上 4-2 配方法與公式解（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：平方＝常數、配方、公式解、看 b²−4ac 有幾個解。不考：根與係數的關係、解的取捨（g8a11；應用題會直接寫「邊長是正的」）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。
   要配方的一次項係數不用 ±2、±4、±8（一半的平方會跟別的錯法一樣大），也不用動畫 CK、CL 的 6 和 10。 */
(function (MG) {
  'use strict';
  var H = MG.H, simp = H.simp, show = H.exShow;
  var N = function (n) { return show(String(n)); };
  var P = function (a, b, c) { return simp(a + 'x²＋(' + b + ')x＋(' + c + ')'); };
  var E0 = function (a, b, c) { return show(P(a, b, c)) + '＝0'; };
  var B = function (m) { return '(' + show(simp('x＋(' + m + ')')) + ')'; };          // (x＋m)
  var sf = function (n) { return n > 1 && simp('√' + n) === '√' + n; };              // 開不出來、也不能化簡
  var irr = function (n) { return n > 1 && simp('√' + n).indexOf('√') >= 0; };       // 開不出整數
  // (n ± √k)/d 的兩個解；畫面上寫成 n ± √k 或上下排
  var two = function (n, k, d) { return ['＋', '−'].map(function (s) { return simp('((' + n + ')' + s + '√' + k + ')/' + (d || 1)); }); };
  var pm = function (n, k, d) { var t = show(simp('√' + k)); return (d || 1) === 1 ? N(n) + ' ± ' + t : '[[' + N(n) + '±' + t + '/' + d + ']]'; };
  var sol = function (a, err) { return H.ex(a, { sol: true, pre: 'x＝', err: err }); };
  var sq = function (n) { return n < 0 ? '(' + N(n) + ')²' : n + '²'; };
  var plus = function (n) { return (n < 0 ? '−' : '＋') + Math.abs(n); };
  var disc = function (a, b, c) { return sq(b) + '−4×' + a + '×' + (c < 0 ? '(' + N(c) + ')' : c); };   // b²−4ac 代進去的樣子
  var L = function (w, label) {   // 一塊 x×x 加兩條 x×w，缺右上角
    return H.fig({ pt: { a: [0, 0], b: [5, 0], c: [7, 0], d: [7, 5], e: [5, 5], f: [5, 7], g: [0, 7], h: [0, 5], k: [7, 7] }, seg: ['acdefga', 'heb', 'fkd-'], fill: ['acdefg'], len: [['ab', 'x'], ['bc', '' + w], ['gh', '' + w], ['ha', 'x']], dot: '', nts: true, label: label });
  };

  MG.unit({
    id: 'g8a10', pending: '待課本核對', e0: 'quadf', keys: '√/',
    cards: [
      { t: '一個括號的平方等於某個數，直接開根號，正、負兩個都要。',
        ex: '(x−3)²＝6 → x−3＝√{6} 或 x−3＝−√{6} → <b>x＝3±√{6}</b>。',
        why: '√{6} 和 −√{6} 平方以後都是 6。± 是「加、減各一個」的簡寫，所以有兩個解。' },
      { t: '配方：加上「一次項係數一半的平方」，就變成完全平方。',
        ex: 'x²＋8x：8 的一半是 4，4²＝16。x²＋8x＋<b>16</b>＝(x＋4)²。',
        why: '把 8 條長條平分到兩邊，一邊 4 條，角落剛好缺一塊 4×4 的正方形，補上去就完整了。', svg: L(4, '大正方形缺一個角') },
      { t: '用配方法解方程式：左邊補多少，右邊也要補多少。',
        ex: 'x²＋8x＝5 → x²＋8x＋16＝5＋16 → (x＋4)²＝21 → <b>x＝−4±√{21}</b>。',
        why: '等號兩邊要一樣大。只補左邊，方程式就變成另外一題了。' },
      { t: '公式解：ax²＋bx＋c＝0 的解是 x＝[[−b±√{b²−4ac}/2a]]。',
        ex: '3x²−5x＋1＝0，a＝3、b＝−5、c＝1。b²−4ac＝25−12＝13，<b>x＝[[5±√{13}/6]]</b>。',
        why: '這個公式就是把 ax²＋bx＋c＝0 拿去配方得到的結果。先把右邊變成 0，再看 a、b、c，正負號要一起帶走。' },
      { t: 'b²−4ac 叫做判別式，看它就知道有幾個解：大於 0 兩個、等於 0 重根、小於 0 沒有解。',
        ex: 'x²＋3x＋5＝0，b²−4ac＝9−20＝−11，小於 0，<b>沒有解</b>。',
        why: 'b²−4ac 在根號裡面。正數可以開出正負兩個；0 加減都一樣；負數不能開根號，因為任何數的平方都不會是負的。' },
      { t: '公式算完，根號先化簡，再看能不能約分；分子兩項要一起約。',
        ex: 'x＝[[−4±√{24}/2]]＝[[−4±2√{6}/2]]＝<b>−2±√{6}</b>。',
        why: '分母的 2 是整個分子一起除，所以 −4 和 2√{6} 都要除以 2，不能只除一個。' }
    ],
    learn: [
      { steps: 'A', title: '用配方法解方程式', k: ['half', 'comp'], frames: [
        { t: '解 x²−14x＋46＝0。相乘 46、相加 −14 的整數找不到，改用配方。', m: 'x²−14x＋46＝0' },
        { t: '先把 46 移到右邊，左邊留下有 x 的項。', m: 'x²−14x＝−46' },
        { t: '−14 的一半是 −7，平方是 49。兩邊都加 49。', m: 'x²−14x＋49＝−46＋49' },
        { t: '左邊變成完全平方，右邊算出來是 3。', m: '(x−7)²＝3' },
        { t: '開根號，正、負都要，再把 −7 移到右邊。', m: 'x＝7±√{3}' }] },
      { steps: 'B', title: '用公式解方程式', k: ['disc', 'form'], frames: [
        { t: '解 2x²＋7x＋1＝0。先寫下 a、b、c。', m: 'a＝2、b＝7、c＝1' },
        { t: '先算根號裡面的 b²−4ac。大於 0，所以有兩個解。', m: '7²−4×2×1＝49−8＝41' },
        { t: '代進公式。b 是 7，所以前面是 −7；分母是 2×2。', m: 'x＝[[−7±√{41}/4]]' },
        { t: '√{41} 不能化簡，也不能約分，這就是答案。4 是整個分子一起除。', m: 'x＝[[−7＋√{41}/4]] 或 [[−7−√{41}/4]]' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'sqrt', d: 1, n: 6, f: function (r, H, i) {
        var m = H.ri(r, 1, 9) * (i % 2 ? 1 : -1), k = i < 3 ? H.pick(r, [2, 3, 5, 7, 10, 11, 13]) : i < 5 ? H.pick(r, [8, 12, 18, 20, 27, 28]) : H.pick(r, [9, 16, 25, 36, 49]), s = Math.sqrt(k);
        if (m === 2 || m === -2 && k === 5 || m === -3 || i === 5 && s === Math.abs(m)) return null;
        var a = two(-m, k), T = B(m).slice(1, -1), rt = '√{' + k + '}', sm = show(simp('√' + k)), eq = B(m) + '²＝' + k;
        return H.Q('解方程式 ' + eq + '。' + (i === 5 ? '' : '（根號要化簡）'), k + ' 的平方根有正、負兩個：' + T + '＝' + (i === 5 ? s + ' 或 −' + s : rt + ' 或 −' + rt + (sm === show('√' + k) ? '' : '，' + rt + '＝' + sm)) + '。把 ' + N(m) + ' 移到右邊，x＝<b>' + (i === 5 ? show(a[0]) + '</b> 或 x＝<b>' + show(a[1]) : pm(-m, k)) + '</b>。',
          sol(a, [[two(m, k), N(m) + ' 移到右邊要變成 ' + N(-m) + '。', 'rootsgn'], [[simp(-m + '＋' + k), simp(-m + '−' + k)], k + ' 是平方以後的數，還要開根號。', 'sqrthalf'], [[a[0], a[0]], '開根號有正、負兩個，還有一個解。', 'rootmis']]), {});
      } },
      { k: 'half', d: 1, n: 5, f: function (r, H, i) {
        var b = i < 3 ? H.pick(r, [12, 14, 16, 18, 20, 22, 24]) : H.pick(r, i === 3 ? [3, 5] : [7, 9]), g = i % 2 ? -1 : 1, h = i < 3 ? String(b / 2) : '[[' + b + '/2]]', a = H.R(b * b, 4);
        return H.Q('x² ' + (g < 0 ? '−' : '＋') + ' ' + b + 'x ＋ □ 要變成完全平方，□ 是多少？', '要加「一次項係數一半的平方」。' + b + ' 的一半是 ' + h + '，' + (i < 3 ? b / 2 + '²' : '(' + h + ')²') + '＝<b>' + H.fmt(a) + '</b>，就會變成 (x ' + (g < 0 ? '−' : '＋') + ' ' + h + ')²。',
          H.num(a, { fr: true, err: [[H.R(b, 2), '一半以後還要再平方。', 'compsq'], [b * b, '要先除以 2，再平方。', 'compsq'], [H.R(b * b, 2), '是先取一半再平方，不是平方以後取一半。', 'compsq']] }), {});
      } },
      { k: 'disc', d: 1, n: 5, f: function (r, H, i) {
        var a = i < 2 ? 1 : H.ri(r, 2, 4), b = H.ri(r, 3, 9) * (i % 2 ? -1 : 1), c = H.ri(r, 1, 6) * (i === 1 || i === 2 || i === 4 ? -1 : 1), D = b * b - 4 * a * c; if (D === 17 || D === 0 || b * b + 4 * a * c === 2 * b - 4 * a * c || a === 1 && b === 6) return null;
        return H.Q('方程式 ' + E0(a, b, c) + ' 的判別式 b²−4ac 是多少？', 'a＝' + a + '、b＝' + N(b) + '、c＝' + N(c) + '，正負號要一起代進去：' + disc(a, b, c) + '＝' + b * b + plus(-4 * a * c) + '＝<b>' + N(D) + '</b>。',
          H.num(D, { neg: true, err: [[b * b + 4 * a * c, c < 0 ? 'c 是負的，減掉負的要變成加。' : 'b² 後面是「減」4ac。', 'discr'], b < 0 ? [-b * b - 4 * a * c, 'b 是負的，平方以後是正的 ' + b * b + '。', 'discr'] : [2 * b - 4 * a * c, 'b² 是 b×b，不是 b×2。', 'discr']] }), {});
      } },
      { k: 'cnt', d: 1, n: 3, f: function (r, H, i) {
        var a, b, c, D, K = ['兩個不同的解', '兩個解一樣大', '一個解都沒有'], ty = [2, 0, 1][i], w = H.ri(r, 3, 9);
        if (ty === 1) { a = H.pick(r, [1, 4, 9]); if (w === 5 && a === 1 || w === 3) return null; b = -2 * Math.sqrt(a) * w; c = w * w; if (r() < 0.5) b = -b; }
        else { a = H.ri(r, 1, 3); b = H.ri(r, 3, 7); c = ty ? H.ri(r, 1, 8) : -H.ri(r, 1, 7); if (b === 6 || !ty && b * b + 4 * a * c >= 0) return null; }   // b²、−4ac 的正負號弄錯時，解的個數也要跟著錯
        D = b * b - 4 * a * c; if (ty === 0 ? D <= 0 : ty === 2 ? D >= 0 : D) return null; if (a === 1 && b === 3 && (c === 5 || c === -2)) return null;
        return H.Q('不用真的解出來。方程式 ' + E0(a, b, c) + ' 有幾個解？', '看判別式 b²−4ac：' + disc(a, b, c) + '＝' + N(D) + '，' + ['大於 0，根號加、減各一個', '等於 0，加、減都一樣，是重根', '小於 0，負數不能開根號'][ty] + '，答案是<b>' + K[ty] + '</b>。',
          H.mce(K[ty], K.filter(function (x, j) { return j !== ty; }).concat(['這樣看不出來']).map(function (x) { return [x, 'discr']; })), {});
      } },
      // ---------- d2 ----------
      { k: 'comp', d: 2, n: 5, f: function (r, H, i) {
        var m = H.pick(r, i === 4 ? [6, 7] : [6, 7, 8, 9]) * (i % 2 ? -1 : 1), K = H.pick(r, i === 2 || i === 3 ? [2, 3, 5, 6, 7, 11, 13] : [m * m + 1, m * m + 2, m * m + 3, m * m + 5, m * m + 6]), k = K - m * m; if (!irr(K) || m === -7 && K === 3) return null;
        var a = two(-m, K), eq = i === 1 || i === 2 ? E0(1, 2 * m, -k) : show(P(1, 2 * m, 0)) + '＝' + N(k), bad = k > 0 ? [two(-m, k), '左邊加了 ' + m * m + '，右邊也要加 ' + m * m + '。', 'compsq'] : [two(-m, 4 * m * m + k), '要加的是「一半」的平方：' + Math.abs(m) + '²＝' + m * m + '。', 'compsq'];
        return H.Q('用配方法解方程式 ' + eq + '。', (i === 1 || i === 2 ? '先移項：' + show(P(1, 2 * m, 0)) + '＝' + N(k) + '。' : '') + N(2 * m) + ' 的一半是 ' + N(m) + '，平方是 ' + m * m + '。兩邊都加 ' + m * m + '：' + B(m) + '²＝' + K + '，所以 x＝<b>' + pm(-m, K) + '</b>。',
          sol(a, [bad, [two(m, K), B(m).slice(1, -1) + ' 的 ' + N(m) + ' 移到右邊要變號。', 'rootsgn']]), {});
      } },
      { k: 'form', d: 2, n: 8, f: function (r, H, i) {
        var a = i < 4 ? 1 : H.ri(r, 2, 4), b = H.pick(r, [1, 3, 5, 7, 9]) * (i % 4 < 2 ? 1 : -1), c = H.ri(r, 1, 5) * (i % 2 ? -1 : 1), D = b * b - 4 * a * c; if (!sf(D) || D === 17 || D > 120 || [[3, -5, 1], [2, 7, 1]].some(function (x) { return x + '' === [a, b, c] + ''; })) return null;
        var d = 2 * a, bad = b * b + 4 * a * c, er = [[two(b, D, d), '分子的第一個是 −b，b 是 ' + N(b) + '，所以是 ' + N(-b) + '。', 'quadf'], [['＋', '−'].map(function (s) { return simp('(' + -b + ')' + s + '√' + D + '/' + d); }), N(-b) + ' 也要除以 ' + d + '，不是只有根號除。', 'quadf']];
        er.push(bad > 0 ? [two(-b, bad, d), '根號裡的正負號錯了：' + disc(a, b, c) + '＝' + D + '。', 'discr'] : [two(-b, D, a), '分母是 2a，要除以 ' + d + '。', 'quadf']);
        return H.Q('用公式解方程式 ' + E0(a, b, c) + '。', 'a＝' + a + '、b＝' + N(b) + '、c＝' + N(c) + '。b²−4ac＝' + b * b + plus(-4 * a * c) + '＝' + D + '。代進公式，−b 是 ' + N(-b) + '，分母是 2×' + a + '＝' + d + '，x＝<b>' + pm(-b, D, d) + '</b>。', sol(two(-b, D, d), er), {});
      } },
      { k: 'kind', d: 2, n: 4, f: function (r, H, i) {
        var a, b, c, D, u, w, s, q = '解方程式 ', t = '。兩個解一樣就按「重根」，沒有解就按「無解」。';
        if (i % 2 === 0) {
          a = H.ri(r, 1, 3); b = H.ri(r, 2, 7); c = H.ri(r, 2, 9); D = b * b - 4 * a * c; if (D >= 0 || a === 1 && (b === 3 && c === 5 || b === 6)) return null;
          return H.Q(q + E0(a, b, c) + t, '先看 b²−4ac：' + disc(a, b, c) + '＝' + N(D) + '，小於 0。負數不能開根號，任何數的平方都不會是負的，所以<b>無解</b>。', sol([], [[two(-b, -D, 2 * a), '根號裡是 ' + N(D) + '，負數不能開根號，不可以把負號丟掉。', 'discr']]), {});
        }
        if (i === 1) {
          u = H.pick(r, [2, 3]); w = H.pick(r, [1, 3, 5, 7]) * (r() < 0.5 ? 1 : -1); if (w % u === 0) return null; a = u * u; b = -2 * u * w; c = w * w; s = simp('(' + w + ')/' + u);
          return H.Q(q + E0(a, b, c) + t, 'b²−4ac＝' + b * b + '−' + 4 * a * c + '＝0，根號的部分是 0，加、減都一樣。x＝[[' + N(-b) + '/' + 2 * a + ']]＝<b>' + show(s) + '</b>（重根）。', sol([s], [[[s, simp('−(' + s + ')')], 'b²−4ac 是 0，兩個解一樣大，不是一正一負。', 'discr'], [[simp('−(' + s + ')'), simp('−(' + s + ')')], '公式前面是 −b，正負號要變。', 'quadf']]), {});
        }
        b = H.pick(r, [-9, -7, -5, 5, 7]); c = H.ri(r, 1, 8); D = b * b - 4 * c; if (!sf(D) || D === 17) return null;
        return H.Q(q + E0(1, b, c) + t, 'b²−4ac＝' + b * b + '−' + 4 * c + '＝' + D + '，大於 0，有兩個解。代進公式，x＝<b>' + pm(-b, D, 2) + '</b>。', sol(two(-b, D, 2), [[two(b, D, 2), '公式前面是 −b，b 是 ' + N(b) + '，所以是 ' + N(-b) + '。', 'quadf'], [two(-b, D, 1), '還要除以 2a，也就是 2。', 'quadf']]), {});
      } },
      { k: 'mis', d: 2, n: 2, f: function (r, H, i) {
        var a = H.ri(r, 2, 4), b = H.pick(r, [-9, -7, -5, -3]), c = -H.ri(r, 1, 6), D = b * b - 4 * a * c, w = i ? 1 : H.pick(r, [0, 2]), K = ['最前面的正負號寫錯', '根號裡的正負號寫錯', '分母少寫了一個 2 倍', '每個地方都寫對了'], C = Math.abs(c); if (!sf(D)) return null;
        var top = w === 0 ? b : -b, ins = sq(b) + (w === 1 ? '−' : '＋') + '4×' + a + '×' + C, den = w === 2 ? String(a) : '2×' + a;
        return H.Q(H.pick(r, ['小安', '小宇', '小晴']) + '用公式解 ' + E0(a, b, c) + '，第一步寫成 x＝[[' + N(top) + '±√{' + ins + '}/' + den + ']]。哪裡寫錯了？', 'a＝' + a + '、b＝' + N(b) + '、c＝' + N(c) + '。−b 是 ' + -b + '；−4ac 是 −4×' + a + '×(' + N(c) + ')，負負得正，要用加的；分母是 2×' + a + '。對照一下，是<b>' + K[w] + '</b>。',
          H.mce(K[w], K.filter(function (x, j) { return j !== w; }).map(function (x) { return [x, x === K[1] ? 'discr' : 'quadf']; })), { top: top, ins: b * b + (w === 1 ? -4 : 4) * a * C, den: w === 2 ? a : 2 * a, K: K });
      } },
      // ---------- d3 ----------
      { k: 'formr', d: 3, n: 4, f: function (r, H, i) {
        var a = [2, 3, 5, 2][i], m = H.ri(r, 1, 5) * (i % 2 ? -1 : 1), c = H.ri(r, 1, 6) * (i % 3 ? -1 : 1), K = m * m - a * c; if (!sf(K) || m % a === 0 || K > 50 || H.gcd(H.gcd(a, 2 * Math.abs(m)), Math.abs(c)) > 1) return null;
        var D = 4 * K, d = 2 * a, half = '[[' + N(-2 * m) + '±2√{' + K + '}/' + d + ']]';
        return H.Q('用公式解方程式 ' + E0(a, 2 * m, c) + '。（答案要約到最簡）', 'b²−4ac＝' + 4 * m * m + plus(-4 * a * c) + '＝' + D + '，√{' + D + '}＝2√{' + K + '}。x＝' + half + '，分子兩項和分母都除以 2，x＝<b>' + pm(-m, K, a) + '</b>。',
          sol(two(-m, K, a), [[two(-m, D, a), '約分時，根號前面的 2 也要一起約掉。', 'quadf'], [two(-2 * m, K, a), '約分時，前面的 ' + N(-2 * m) + ' 也要一起除以 2。', 'quadf'], [two(m, K, a), '公式前面是 −b，正負號要變。', 'quadf']]), {});
      } },
      { k: 'par', d: 3, n: 3, f: function (r, H, i) {
        var b, a, k, c;
        if (i === 2) {
          c = H.pick(r, [6, 7, 9, 11, 12]); k = 2 * c;
          return H.Q('方程式 x² ＋ kx ＋ ' + c * c + '＝0 的兩個解一樣（重根），而且 k 是正數。k 是多少？', '重根就是 b²−4ac＝0：k²−4×' + c * c + '＝0，k²＝' + 4 * c * c + '。k 是正數，所以 k＝<b>' + k + '</b>。檢查：(x＋' + c + ')²＝x²＋' + k + 'x＋' + c * c + '。', H.num(k, { err: [[c, '中間項是 2×' + c + '，還要乘 2。', 'sqmid'], [4 * c * c, '這是 k²，還要開根號。', 'sqrthalf']] }), {});
        }
        a = i ? H.pick(r, [2, 3]) : 1; b = i ? 2 * a * H.pick(r, [3, 4, 5]) : H.pick(r, [14, 18, 22, 26]); k = b * b / 4 / a; if (i === 0 && r() < 0.5) b = -b;
        return H.Q('方程式 ' + show(P(a, b, 0)) + ' ＋ k＝0 的兩個解一樣（重根）。k 是多少？', '重根就是 b²−4ac＝0：' + b * b + '−4' + (a > 1 ? '×' + a + '×' : '') + 'k＝0，' + 4 * a + 'k＝' + b * b + '，k＝<b>' + k + '</b>。',
          H.num(k, { err: [i ? [b * b / 4, '4ac 裡面還有 a＝' + a + '，要一起除。', 'discr'] : [Math.abs(b) / 2, '一半以後還要平方。', 'compsq'], [b * b, 'b²＝4ac，還要除以 ' + 4 * a + '。', 'discr']] }), {});
      } },
      { k: 'mv', d: 3, n: 2, f: function (r, H, i) {
        var p = H.ri(r, -5, 5), q = H.ri(r, 1, 6), m = H.ri(r, 2, 6), s = H.ri(r, 1, 9) * (i ? -1 : 1), b = p + q - m, c = p * q - s, D = b * b - 4 * c, D2; if (!p || p === q || p + q === 0 || !c || Math.abs(b) < 3 || !sf(D) || D === 17 || D > 100) return null;
        D2 = (p + q + m) * (p + q + m) - 4 * (p * q + s); var er = [[two(b, D, 2), '公式前面是 −b，b 是 ' + N(b) + '，所以是 ' + N(-b) + '。', 'quadf'], [two(-b, D, 1), '還要除以 2a，也就是 2。', 'quadf']]; if (D2 > 0) er.unshift([two(-p - q - m, D2, 2), '把右邊的 ' + show(simp(m + 'x＋(' + s + ')')) + ' 移到左邊，每一項都要變號。', 'calc']);
        return H.Q('解方程式 ' + B(p) + B(q) + '＝' + show(simp(m + 'x＋(' + s + ')')) + '。', '先乘開再移項，讓右邊變成 0：' + E0(1, b, c) + '。b²−4ac＝' + b * b + plus(-4 * c) + '＝' + D + '，代進公式，x＝<b>' + pm(-b, D, 2) + '</b>。', sol(two(-b, D, 2), er), {});
      } },
      { k: 'how', d: 3, n: 1, f: function (r, H) {
        var A = [], x, y, b = H.ri(r, 5, 9), c = H.pick(r, [-2, -3, 3, 5, 7]), t; if (!sf(b * b - 4 * c)) return null;
        for (t = 0; t < 30 && A.length < 3; t++) { x = H.ri(r, -7, 7); y = H.ri(r, 1, 7); if (x && x + y && x !== y && Math.abs(x + y) > 1 && A.every(function (z) { return z !== P(1, x + y, x * y); })) A.push(P(1, x + y, x * y)); }
        return H.Q('下面四個方程式，有三個可以用整數做十字交乘，很快就能解；剩下一個找不到這樣的整數，要用配方法或公式解。是哪一個？', '找不到兩個整數相乘是 ' + N(c) + '、相加是 ' + b + '，所以 <b>' + E0(1, b, c) + '</b> 不能用整數做十字交乘。它的 b²−4ac＝' + (b * b - 4 * c) + '，開根號不是整數。其他三個都找得到。',
          H.mce(P(1, b, c), A.map(function (z) { return [z, 'crossm']; }), function (z) { return show(z) + '＝0 '; }), {});   // 最後留一個空格：檢查工具把選項接在一起看，不然會看成 0x²
      } },
      // ---------- 應用題 ----------
      { k: 'wNum', d: 1, n: 3, src: 'tpl', f: function (r, H, i) {
        var h = H.ri(r, 4, 12), g = i % 2 ? 1 : -1, k = H.pick(r, i === 2 ? [12, 18, 20, 28] : [3, 5, 6, 7, 10, 11, 13, 15]), a = two(-g * h, k), o = g < 0 ? '−' : '＋'; if (h === k) return null;
        return H.Q('一個數' + (g < 0 ? '減掉' : '加上') + ' ' + h + ' 以後再平方，結果是 ' + k + '。這個數可能是多少？（兩個都要寫）', '設這個數是 x，列式 (x' + o + h + ')²＝' + k + '。開根號有正、負兩個，x' + o + h + '＝±' + show(simp('√' + k)) + '，所以 x＝<b>' + pm(-g * h, k) + '</b>。',
          sol(a, [[two(g * h, k), h + ' 移到右邊，加減要反過來。', 'rootsgn'], [[simp(-g * h + '＋' + k), simp(-g * h + '−' + k)], k + ' 是平方以後的數，還要開根號。', 'sqrthalf']]), { h: g * h, k: k },
          { setupOpts: ['(x' + o + h + ')²＝' + k, ['x²' + o + h + '＝' + k, 'setup'], ['2(x' + o + h + ')＝' + k, 'setup']] });
      } },
      { k: 'wRect', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var m = H.ri(r, 4, 9), K = H.pick(r, [2, 3, 5, 6, 7, 8, 10, 11, 12]), k = m * m - K, u = i ? '公尺' : '公分'; if (k < 4 || m === 5 && K === 5) return null;
        return H.Q((i ? '用 ' + 4 * m + ' 公尺長的繩子，剛好圍出一塊長方形的草地' : '一條 ' + 4 * m + ' 公分長的鐵絲，剛好折成一個長方形') + '，面積是 ' + k + ' 平方' + u + '。長和寬各是多少' + u + '？', '長加寬是 ' + 4 * m + '÷2＝' + 2 * m + '。設寬是 x，長是 ' + 2 * m + '−x，列式 x(' + 2 * m + '−x)＝' + k + '，整理成 ' + show(P(1, -2 * m, 0)) + '＝−' + k + '。兩邊都加 ' + m * m + '：(x−' + m + ')²＝' + K + '，長和寬是 <b>' + pm(m, K) + '</b> ' + u + '。',
          H.ex(two(m, K), { sol: true, join: '和', suf: u, err: [[two(2 * m, 4 * m * m - k), 4 * m + ' 是一整圈，長加寬只有一半。', 'setup'], [two(-m, K), '(x−' + m + ')²，移項以後是正的 ' + m + '。', 'rootsgn']] }), { L: 4 * m, k: k },
          { setupOpts: ['x(' + 2 * m + '−x)＝' + k, ['x(' + 4 * m + '−x)＝' + k, 'setup'], ['x(' + 2 * m + '＋x)＝' + k, 'setup']] });
      } },
      { k: 'wFrame', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var w = H.ri(r, 3, 5), n = H.pick(r, [2, 3, 5]), k = H.ri(r, 12, 18), S = k * k * n;
        return H.Q('一張正方形的畫，四周都裝上寬 ' + w + ' 公分的框。連框一起算，面積是 ' + S + ' 平方公分。這張畫的邊長是多少公分？（邊長是正的，根號要化簡）', '左右兩邊都有框，連框的邊長是 x＋' + 2 * w + '，列式 (x＋' + 2 * w + ')²＝' + S + '。邊長是正的，只取正的根號：x＋' + 2 * w + '＝√{' + S + '}＝' + k + '√{' + n + '}，x＝<b>' + k + '√{' + n + '} − ' + 2 * w + '</b> 公分。',
          H.ex(k + '√' + n + '−' + 2 * w, { suf: '公分', err: [[k + '√' + n + '−' + w, '左右兩邊都有框，要減兩次 ' + w + '。', 'read'], [k + '√' + n, '這是連框一起算的邊長，還要減掉框。', 'read']] }), { w: w, S: S },
          { setupOpts: ['(x＋' + 2 * w + ')²＝' + S, ['(x＋' + w + ')²＝' + S, 'read'], ['x²＋' + 2 * w + '²＝' + S, 'sqmid']] });
      } },
      { k: 'wBed', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var m = H.ri(r, 5, 7), K = H.pick(r, [60, 63, 72, 75, 80, 90, 98, 108, 112, 125, 128, 147]), k = K - m * m, b = 2 * m, x = Math.sqrt(K) - m; if (x < 2.5 || k < 12) return null; var s = simp('√' + K);
        return H.Q((i ? '一塊長方形的花圃，長比寬多 ' + b + ' 公尺，面積是 ' + k + ' 平方公尺。花圃的寬是多少公尺？' : '一塊正方形的花圃，把其中一邊加長 ' + b + ' 公尺，另一邊不變，面積變成 ' + k + ' 平方公尺。原來的邊長是多少公尺？') + '（邊長是正的，根號要化簡）', '設' + (i ? '寬' : '原來的邊長') + '是 x，列式 x(x＋' + b + ')＝' + k + '，也就是 x²＋' + b + 'x＝' + k + '。兩邊都加 ' + m * m + '：(x＋' + m + ')²＝' + K + '。邊長是正的，x＝<b>' + show(s) + ' − ' + m + '</b> 公尺。',
          H.ex(s + '−' + m, { suf: '公尺', err: [[simp('√' + k + '−' + m), '左邊加了 ' + m * m + '，右邊也要加。', 'compsq'], [s + '＋' + m, m + ' 移到右邊要變成減。', 'rootsgn'], [s, '這是 x＋' + m + '，還要減掉 ' + m + '。', 'read']] }), { b: b, k: k },
          { setupOpts: ['x(x＋' + b + ')＝' + k, ['x²＋' + b + '＝' + k, 'setup'], ['2x＋2(x＋' + b + ')＝' + k, 'setup']] });
      } }
    ],
    lit: [{ id: 'g8a10-L1',
      ctx: { cap: '補成一個大正方形', text: '美勞課有一張正方形紙板，邊長是 x 公分。小晴在它的上面和右邊，各貼一條長 x 公分、寬 6 公分的紙條，拼成一個缺角的形狀（示意圖）。她想補上缺的那個角，變成一個大正方形。', src: '紙板的大小是假設的', svg: L(6, '正方形紙板貼上兩條紙條，缺一個角') },
      qs: [
        { q: '缺的那個角，面積是多少平方公分？', d: 1, t: 'num', a: H.R(36), suf: '平方公分', err: [[12, '面積是 6×6，不是 6＋6。', 'compsq'], [6, '6 是邊長，還要算面積。', 'compsq']], why: '缺的角兩邊都跟紙條一樣寬，是 6 公分。面積是 6×6＝<b>36</b> 平方公分。', v: { w: 6 } },
        { q: '小晴量出缺角的形狀（還沒補角）面積是 133 平方公分。補好以後，大正方形的邊長是多少公分？', d: 2, t: 'num', a: H.R(13), suf: '公分', err: [[169, '這是大正方形的面積，邊長還要開根號。', 'sqrthalf'], [7, '這是原來那張紙板的邊長 x，題目問大正方形。', 'read']], why: '缺的角兩邊都是 6 公分，補上去以後面積是 133＋6×6＝169。邊長×邊長＝169，所以邊長是 <b>13</b> 公分。', v: { w: 6, S: 133 } },
        { q: '小宇也用寬 6 公分的紙條，貼在另一張正方形紙板上，缺角的形狀面積是 124 平方公分。他那張正方形紙板的邊長 x 是多少公分？（根號要化簡）', d: 3, t: 'ex', a: ['4√10−6'], suf: '公分', err: [['4√10', '這是大正方形的邊長，還要減掉紙條的寬。', 'read'], ['2√31−6', '補了角，面積也要加上那個角的 36。', 'compsq'], ['4√10＋6', '大正方形比紙板多 6 公分，要用減的。', 'rootsgn']], why: '列式 x²＋12x＝124。兩邊都加 6²＝36，變成 (x＋6)²＝160。邊長是正的，x＋6＝√{160}＝4√{10}，所以 x＝<b>4√{10} − 6</b> 公分，大約 6.6 公分。', v: { w: 6, S: 124 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
