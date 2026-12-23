/* 國二 八上 1-3 多項式的乘除（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：單項乘單項、單項乘多項、二項乘二項、二項乘三項；除以單項；二次除以一次、二次除以二次；被除式＝除式×商式＋餘式。
   不考：分離係數法、三次除以一次、餘式定理。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。餘式一定要填一格（餘式是 0 也要寫 0），才分得出「忘記寫餘式」。 */
(function (MG) {
  'use strict';
  var H = MG.H, simp = H.simp, show = H.exShow, lt = H.linText;
  var L = ['', 'x', 'x²', 'x³'];
  var P = function (p) { return lt(p, L.slice(0, p.length).reverse()); };              // [a, b, c] → ax² ＋ bx ＋ c（最多到 x³）
  var S = function (p) { return simp(p.map(function (c, i) { return '(' + c + ')' + L[p.length - 1 - i]; }).join('＋')); };   // 同上，答案用的字串
  var mu = function (p, q) { var o = p.concat(q.slice(1)).map(function () { return 0; }); p.forEach(function (a, i) { q.forEach(function (b, j) { o[i + j] += a * b; }); }); return o; };   // 多項式相乘
  var ad = function (p, q, k) { var n = Math.max(p.length, q.length), z = function (a) { while (a.length < n) a = [0].concat(a); return a; }; p = z(p); q = z(q); return p.map(function (x, i) { return x + (k || 1) * q[i]; }); };   // p ＋ kq
  var tm = function (c, p) { var s = lt([c], [L[p]]); return c < 0 ? '(' + s + ')' : s; };   // 單獨一項，負的加括號
  var cl = function (c, p) { return (c < 0 ? '−' : '＋') + lt([Math.abs(c)], [L[p]]); };      // 直式裡第二欄以後的一項
  var B = function (s) { return '<b>' + show(s) + '</b>'; }, F = H.fmt;
  var sg = function (r, a, b) { return (r() < 0.5 ? -1 : 1) * H.ri(r, a, b); };
  var ok = function (p) { return p.every(function (x) { return x; }); };
  // 除法直式：dv 除式、q 商式 [x 項, 常數]、R 每一橫排 [x², x, 常數]；第 2、4 排下面畫線
  function ld(dv, q, R) {
    var X = [128, 194, 256], b = '', t = function (x, y, s) { return s ? H.txt(x, y, s, { fs: 18, c: s === '？' ? '#c62828' : H.INK }) : ''; }, ln = function (x, y) { return '<line x1="' + x + '" y1="' + y + '" x2="288" y2="' + y + '" stroke="' + H.INK + '" stroke-width="2"/>'; };
    b += t(X[1], 24, q[0]) + t(X[2], 24, q[1]) + ln(94, 34) + '<path d="M94 34 q10 14 -4 30" fill="none" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(84, 56, dv, { fs: 18, a: 'end' });
    R.forEach(function (w, j) { w.forEach(function (s, i) { b += t(X[i], 56 + j * 30, s); }); if (j === 1 || j === 3) b += ln(j === 1 ? 104 : 166, 64 + j * 30); });
    return H.svg(294, 66 + R.length * 30 - 22, b, '除法直式');
  }
  // 面積圖：W、Y＝每一直排的寬、每一橫排的高（px）
  function area(W, Y, top, left, cell) {
    var b = '', x, y = 30, x0 = 18 + Math.max.apply(0, left.map(function (s) { return H.tw(s, 17); }));
    Y.forEach(function (h, j) { x = x0; W.forEach(function (w, i) { b += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + ['#d6ecff', '#fff0c9', '#d9f2e0'][(i + j) % 3] + '" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(x + w / 2, y + h / 2 + 6, cell[j][i], { fs: 17 }) + (j ? '' : H.txt(x + w / 2, 20, top[i], { fs: 17 })); x += w; }); b += H.txt(x0 - 8, y + h / 2 + 6, left[j], { fs: 17, a: 'end' }); y += h; });
    return H.svg(Math.ceil(x + 10), y + 8, b, '面積圖');
  }
  var D = ['3x²', '−2x', '＋4'];

  MG.unit({
    id: 'g8a3', pending: '待課本核對', e0: 'polymul', keys: 'x²³/',
    cards: [
      { t: '單項乘單項：數字乘數字，x 乘 x。',
        ex: '4x×(−3x²)＝4×(−3)×x×x²＝<b>−12x³</b>。',
        why: 'x 是 1 個 x，x² 是 2 個 x 相乘，合起來有 3 個 x 相乘，所以是 x³。' },
      { t: '單項乘多項：括號裡每一項都要乘到。',
        ex: '−2x(5x−3)＝−2x×5x＋(−2x)×(−3)＝<b>−10x²＋6x</b>。',
        why: '外面的負號會跟著乘進去，後面的 −3 就變成正的。' },
      { t: '多項乘多項：左邊每一項乘右邊每一項，再合併同類項。',
        ex: '(3x＋2)(x＋5)＝3x²＋15x＋2x＋10＝<b>3x²＋17x＋10</b>。',
        why: '兩項乘兩項有 4 塊，兩項乘三項有 6 塊。先數有沒有漏，再合併。',
        svg: area([120, 80], [70, 56], ['3x', '2'], ['x', '5'], [['3x²', '2x'], ['15x', '10']]) },
      { t: '除以單項：每一項都要除。',
        ex: '(8x²−12x)÷(4x)＝8x²÷(4x)−12x÷(4x)＝<b>2x−3</b>。',
        why: 'x²÷x＝x，x÷x＝1。一項一項分開除，沒有一項可以漏掉。' },
      { t: '長除法：一次放一項，放完要減掉。減掉的每一項都要變號。',
        ex: '(2x²＋x−7)÷(x−3)：商式是 2x＋7，餘式是 <b>14</b>。',
        why: 'x−(−6x)＝7x，減掉負的會變多。剩下的次數比除式低，就不能再放了。',
        svg: ld('x−3', ['2x', '＋7'], [['2x²', '＋x', '−7'], ['2x²', '−6x', ''], ['', '7x', '−7'], ['', '7x', '−21'], ['', '', '14']]) },
      { t: '被除式＝除式×商式＋餘式。用它來檢查，也用它來找被除式。',
        ex: '除式 x＋4、商式 x−1、餘式 6，被除式是 (x＋4)(x−1)＋6＝<b>x²＋3x＋2</b>。',
        why: '跟 17÷5＝3 餘 2 一樣，17＝5×3＋2。餘式是 0 的時候，就叫整除。' }
    ],
    learn: [
      { steps: 'A', title: '長除法一步一步來', k: ['div', 'chk'], frames: [
        { t: '算 (3x²−2x＋4)÷(x＋1)。先看最前面：x 要乘多少，才會變成 3x²？', m: '3x²÷x＝3x', svg: ld('x＋1', ['3x', ''], [D]) },
        { t: '3x 乘回整個除式，寫在下面。', m: '3x(x＋1)＝3x²＋3x', svg: ld('x＋1', ['3x', ''], [D, ['3x²', '＋3x', '']]) },
        { t: '相減。−2x−3x＝−5x，再把 ＋4 搬下來。', m: '剩下 −5x＋4', svg: ld('x＋1', ['3x', ''], [D, ['3x²', '＋3x', ''], ['', '−5x', '＋4']]) },
        { t: 'x 乘 −5 是 −5x，所以商式的下一項是 −5。', m: '−5(x＋1)＝−5x−5', svg: ld('x＋1', ['3x', '−5'], [D, ['3x²', '＋3x', ''], ['', '−5x', '＋4'], ['', '−5x', '−5']]) },
        { t: '4−(−5)＝9。9 沒有 x，不能再放，它就是餘式。', m: '商式 3x−5，餘式 9', svg: ld('x＋1', ['3x', '−5'], [D, ['3x²', '＋3x', ''], ['', '−5x', '＋4'], ['', '−5x', '−5'], ['', '', '9']]) }] },
      { steps: 'B', title: '兩項乘三項有 6 塊', k: ['tri', 'cnt'], frames: [
        { t: '算 (2x−3)(x²＋4x−1)。畫一個 2 排、3 欄的表，6 格都要填。', svg: area([80, 80, 80], [48, 48], ['x²', '4x', '−1'], ['2x', '−3'], [['', '', ''], ['', '', '']]) },
        { t: '上面一排都乘 2x。', m: '2x³＋8x²−2x', svg: area([80, 80, 80], [48, 48], ['x²', '4x', '−1'], ['2x', '−3'], [['2x³', '8x²', '−2x'], ['', '', '']]) },
        { t: '下面一排都乘 −3，注意正負號。', m: '−3x²−12x＋3', svg: area([80, 80, 80], [48, 48], ['x²', '4x', '−1'], ['2x', '−3'], [['2x³', '8x²', '−2x'], ['−3x²', '−12x', '3']]) },
        { t: '合併同類項：x² 有 8x² 和 −3x²，x 有 −2x 和 −12x。', m: '2x³＋5x²−14x＋3' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'mono', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, 2, 9), f, m, c;
        if (i === 0) return a * b === a + b ? null : H.Q('計算 ' + a + 'x × (−' + b + 'x)。', '數字相乘：' + a + '×(−' + b + ')＝−' + a * b + '；x×x＝x²。答案是 ' + B('−' + a * b + 'x²') + '。', H.ex('−' + a * b + 'x²', { err: [['−' + a * b + 'x', 'x×x 是 x²，不是 x。', 'explaw'], [a * b + 'x²', '一正一負相乘是負的。', 'mulsg']] }), { a: a, b: -b, p: 2 });
        if (i === 1) return H.Q('計算 ' + a + 'x × ' + b + 'x²。', '數字相乘：' + a + '×' + b + '＝' + a * b + '；x 和 x² 一共有 3 個 x 相乘，是 x³。答案是 ' + B(a * b + 'x³') + '。', H.ex(a * b + 'x³', { err: [[a * b + 'x²', 'x×x² 有 3 個 x 相乘。', 'explaw'], [a + b + 'x³', '前面的數字也要用乘的。', 'calc']] }), { a: a, b: b, p: 3 });
        if (i === 2) return H.Q('計算 (−' + a + 'x)²。', '(−' + a + 'x)²＝(−' + a + 'x)×(−' + a + 'x)。負負得正，' + a + '×' + a + '＝' + a * a + '，答案是 ' + B(a * a + 'x²') + '。', H.ex(a * a + 'x²', { err: [['−' + a * a + 'x²', '兩個負的相乘是正的。', 'powng'], [a + 'x²', '括號裡的 ' + a + ' 也要平方。', 'powmul'], [2 * a + 'x²', a + ' 的平方不是 ' + a + '×2。', 'powmul']] }), { a: -a, b: -a, p: 2 });
        f = H.pick(r, [[2, 3], [3, 4], [2, 5], [3, 5], [5, 6]]); m = f[1] * H.ri(r, 2, 5); c = f[0] * m / f[1];
        return H.Q('計算 (−[[' + f[0] + '/' + f[1] + ']]x) × ' + m + 'x²。', '數字相乘：−[[' + f[0] + '/' + f[1] + ']]×' + m + '＝−' + c + '；x×x²＝x³。答案是 ' + B('−' + c + 'x³') + '。', H.ex('−' + c + 'x³', { err: [['−' + c + 'x²', 'x×x² 有 3 個 x 相乘。', 'explaw'], ['−' + f[0] * m + 'x³', '還要除以分母 ' + f[1] + '。', 'calc']] }), { a: H.R(-f[0], f[1]), b: m, p: 3 });
      } },
      { k: 'mp', d: 1, n: 5, f: function (r, H, i) {
        var k = H.ri(r, 2, 6) * (i === 2 || i === 4 ? -1 : 1), q = [H.ri(r, 2, 7), (i === 0 ? 1 : i === 3 ? -1 : r() < 0.5 && i === 4 ? 1 : -1) * H.ri(r, 2, 9)], n, ans, bad, K = P([k, 0]); if (i === 3) q.push(H.ri(r, 2, 9));
        n = q.length; ans = mu([k, 0], q); bad = q.map(function (x, j) { return j ? x : 0; }); bad = ad(mu([k, 0], [q[0]].concat(q.slice(1).map(function () { return 0; }))), bad);
        return H.Q('計算 ' + (i === 4 ? '(' + P(q) + ') × (' + K + ')' : K + '(' + P(q) + ')') + '。', '每一項都要乘 ' + K + '：' + q.map(function (x, j) { return tm(k, 1) + '×' + tm(x, n - 1 - j) + '＝' + P(mu([k, 0], [x].concat(q.slice(j + 1).map(function () { return 0; })))); }).join('、') + '。加起來是 ' + B(S(ans)) + '。',
          H.ex(S(ans), { err: [[S(bad), '只乘了第一項，後面的也要乘 ' + K + '。', 'distr'], k < 0 ? [S(ans.map(function (x, j) { return j === 1 ? -x : x; })), '第二項的正負號再看一次，' + K + ' 的負號也要乘進去。', 'mulsg'] : [S(ans.slice(0, -1)), 'x 也要乘進去，每一項都會多一個 x。', 'explaw']] }), { k: k, q: q });
      } },
      { k: 'dm', d: 1, n: 4, f: function (r, H, i) {
        var d = H.ri(r, 2, 8), q = H.ri(r, 2, 9), f, n = [d * q, -d * q, d * q, 0][i], pn = [2, 3, 2, 3][i], pd = [1, 1, 2, 2][i], m = i === 2 ? -d : d, c, ans, e, N, M;
        if (i === 3) { f = H.pick(r, [[3, 2], [5, 2], [4, 3], [5, 3], [7, 4]]); q = H.ri(r, 2, 4); n = f[0] * q; m = f[1] * q; ans = f[0] + 'x/' + f[1]; e = [[f[1] + 'x/' + f[0], '上下顛倒了，是 ' + n + ' 除以 ' + m + '。', 'frdiv'], [simp(f[0] + 'x²/' + f[1]), 'x³÷x²，3 個 x 約掉 2 個，剩 1 個。', 'explaw']]; }
        else { c = n / m; ans = simp('(' + c + ')' + L[pn - pd]); e = [[simp('(' + c + ')' + (i === 2 ? 'x' : L[pn])), i === 2 ? 'x²÷x²＝1，x 都約掉了。' : '上下都有 x，要約掉一個。', 'explaw'], [simp('(' + (n - m) + ')' + L[pn - pd]), '前面的數字要相除，不是相減。', 'calc']]; }
        N = P([n].concat([0, 0, 0].slice(0, pn))); M = P([m].concat([0, 0, 0].slice(0, pd)));
        return H.Q('計算 ' + N + ' ÷ (' + M + ')。' + (i === 3 ? '（係數寫成最簡分數）' : ''), '數字除數字，x 除 x：' + (i === 3 ? n + '÷' + m + '＝[[' + f[0] + '/' + f[1] + ']]' : F(n) + '÷' + (m < 0 ? '(' + F(m) + ')' : m) + '＝' + F(c)) + '，' + L[pn] + '÷' + L[pd] + '＝' + (L[pn - pd] || '1') + '。答案是 ' + B(ans) + '。', H.ex(ans, { err: e }), { n: n, m: m, pn: pn, pd: pd });
      } },
      { k: 'dp', d: 1, n: 4, f: function (r, H, i) {
        var k = H.ri(r, 2, 6) * (i === 3 ? -1 : 1), q = [H.ri(r, 2, 7), (i === 0 ? 1 : i === 1 ? -1 : r() < 0.5 ? 1 : -1) * H.ri(r, 2, 9)], N, K = P([k, 0]), e, n; if (q[0] === Math.abs(q[1])) return null; if (i === 2) q.push(1);
        N = mu([k, 0], q); n = q.length;
        e = i === 2 ? [[S([q[0], q[1], 0]), '最後一項 ' + k + 'x÷' + k + 'x＝1，不是 0，不能丟掉。', 'polydiv'], [S([q[0], q[1], k]), k + 'x÷' + k + 'x＝1，數字也要除。', 'distr']]
          : [[S(ad([q[0], 0], [N[1], 0])), '第二項也要除以 ' + K + '。', 'distr'], i === 3 ? [S([-q[0], -q[1]]), '除以負的，正負號要相反。', 'mulsg'] : [S([q[0] + q[1], 0]), 'x÷x＝1，第二項的 x 會約掉。', 'explaw']];
        return H.Q('計算 (' + P(N) + ') ÷ (' + K + ')。', '每一項都要除以 ' + K + '：' + q.map(function (x, j) { return P([N[j]].concat([0, 0, 0].slice(0, n - j))) + ' 除以 ' + K + ' 是 ' + F(x) + L[n - 1 - j]; }).join('，').replace(/ 是 (−?)1(x)/g, ' 是 $1$2') + '。答案是 ' + B(S(q)) + '。', H.ex(S(q), { err: e }), { N: N, k: k });
      } },
      { k: 'cnt', d: 1, n: 2, f: function (r, H, i) {
        var a = [H.ri(r, 2, 5), sg(r, 2, 7)], b = [H.ri(r, 2, 4), sg(r, 2, 6), sg(r, 2, 9)], t = i ? 1 : 2, all = [], good = [], bad = [], sh = function (o) { return o.p.map(function (w) { return tm(a[1 - w[0]], w[0]) + '×' + tm(b[2 - w[1]], w[1]); }).join(' 和 '); };
        [1, 0].forEach(function (x) { [2, 1, 0].forEach(function (y) { all.push([x, y]); }); }); good = all.filter(function (w) { return w[0] + w[1] === t; });
        all.forEach(function (w) { if (w[0] + w[1] !== t) good.forEach(function (g) { bad.push({ p: g[0] > w[0] || g[0] === w[0] && g[1] > w[1] ? [g, w] : [w, g] }); }); });   // 一個對、一個錯
        return H.Q('把 (' + P(a) + ')(' + P(b) + ') 乘開。合併以前，' + L[t] + ' 項是哪兩個乘積？', (i ? 'x 乘常數，或常數乘 x，才會得到 x' : 'x 乘 x，或常數乘 x²，才會得到 x²') + '。所以是 <b>' + sh({ p: good }) + '</b>。', H.mce({ p: good }, H.shuffle(bad, r).map(function (x) { return [x, 'polymul']; }), sh), { t: t });
      } },
      // ---------- d2 ----------
      { k: 'bi', d: 2, n: 5, f: function (r, H, i) {
        var s = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, -1]][i], p = [H.ri(r, 2, 5), s[0] * H.ri(r, 2, 9)], q = [H.ri(r, 1, 4), s[1] * H.ri(r, 2, 9)], ans = mu(p, q), x = p[0] * q[1], y = p[1] * q[0]; if (!ans[1] || x === y || Math.abs(ans[1]) === Math.abs(x) || Math.abs(ans[1]) === Math.abs(y)) return null;
        return H.Q('計算 (' + (i === 4 ? lt([p[1], p[0]], ['', 'x']) : P(p)) + ')(' + P(q) + ')。', '左邊每一項乘右邊每一項，有 4 個乘積：' + P([p[0] * q[0], x, 0]) + cl(y, 1).replace(/^(.)/, ' $1 ') + cl(p[1] * q[1], 0).replace(/^(.)/, ' $1 ') + '。中間兩項合併，答案是 ' + B(S(ans)) + '。',
          H.ex(S(ans), { err: [[S([ans[0], 0, ans[2]]), '只乘了頭和頭、尾和尾，中間還有兩個。', 'polymul'], i ? [S([ans[0], x - y, ans[2]]), '中間兩項的正負號再看一次。', 'mulsg'] : [S([ans[0], x, ans[2]]), p[1] + '×' + (q[0] === 1 ? '' : q[0]) + 'x 漏掉了。', 'polymul']] }), { p: p, q: q });
      } },
      { k: 'tri', d: 2, n: 3, f: function (r, H, i) {
        var p = [H.ri(r, 1, 3), (i === 1 ? -1 : 1) * H.ri(r, 2, 5)], q = [H.ri(r, 1, 3), (i === 2 ? -1 : r() < 0.5 ? 1 : -1) * H.ri(r, 2, 6), sg(r, 1, 6)], ans = mu(p, q), u = mu([p[0], 0], q), v = mu([p[1]], q); if (!ok(ans) || p[0] === 1 && q[0] === 1) return null;
        return H.Q('計算 (' + P(p) + ')(' + P(q) + ')。', '先用 ' + P([p[0], 0]) + ' 乘三項：' + P(u) + '。再用 ' + F(p[1]) + ' 乘三項：' + P(v) + '。合併同類項，答案是 ' + B(S(ans)) + '。',
          H.ex(S(ans), { err: [[S([ans[0], 0, 0, ans[3]]), '兩項乘三項有 6 個乘積，只乘了頭和尾。', 'polymul'], [S([ans[0], u[1], u[2], ans[3]]), F(p[1]) + ' 也要乘到每一項，不是只乘最後一項。', 'polymul'], p[1] < 0 ? [S(ad(u, v, -1)), F(p[1]) + ' 的負號要乘到每一項。', 'mulsg'] : [S(ad(u, [q[0], q[1], q[2]])), '第二排是乘 ' + p[1] + '，不是照抄。', 'polymul']] }), { p: p, q: q });
      } },
      { k: 'div', d: 2, n: 5, f: function (r, H, i) {
        var p = [i === 2 ? H.ri(r, 2, 3) : 1, (i % 2 ? -1 : 1) * H.ri(r, 1, 6)], q = [H.ri(r, i === 3 ? 2 : 1, 4), sg(r, 1, 7)], t = i === 4 ? 0 : sg(r, 1, 9), N, C2, e = [], n2; if (i === 3) q[1] = -p[1] * q[0]; N = ad(mu(p, q), [t]); if (i !== 3 && !N[1] || !N[2] || N[0] === 1 && i === 1) return null;
        n2 = (N[1] + p[1] * q[0]) / p[0]; C2 = N[2] + p[1] * q[1];
        e.push([[S(q), F(C2)], '最後一步要用減的，餘式的正負號再算一次。', 'polydiv']); if (n2 === Math.floor(n2)) e.push([[S([q[0], n2]), F(N[2] - p[1] * n2)], '減掉第一次放的，每一項都要變號。', 'polydiv']);
        if (i === 4) e.push([[S(q), F(N[2])], '常數項還要減掉，剛好是 0，這是整除。', 'polydiv']);
        return H.Q('計算 (' + P(N) + ') ÷ (' + P(p) + ')，寫出商式和餘式。', (i === 3 ? '缺了 x 項，那一欄先補 0。' : '') + '先放 ' + P([q[0], 0]) + '，減掉 ' + P(mu(p, [q[0], 0])) + '，剩 ' + P([p[0] * q[1], N[2]]) + '。再放 ' + F(q[1]) + '，減掉 ' + P(mu(p, [q[1]])) + '，剩 ' + F(t) + '。商式是 ' + B(S(q)) + '，餘式是 <b>' + F(t) + '</b>' + (i === 4 ? '，剛好整除，餘式要寫 0' : '') + '。',
          H.ex([S(q), F(t)], { pre: ['商式＝', '餘式＝'], err: e }), { N: N, p: p });
      } },
      { k: 'dq', d: 2, n: 3, f: function (r, H, i) {
        var d = [H.ri(r, 1, 3), sg(r, 1, 5), sg(r, 1, 6)], k = H.ri(r, 2, 4), t = [sg(r, 1, 7), sg(r, 1, 9)], N; if (i === 2) t[0] = -k * d[1]; N = ad(d.map(function (x) { return k * x; }), t); if (i < 2 && !N[1] || !N[2]) return null;
        return H.Q('計算 (' + P(N) + ') ÷ (' + P(d) + ')，寫出商式和餘式。', '看最高次項：' + P([N[0], 0, 0]) + ' 除以 ' + P([d[0], 0, 0]) + ' 是 ' + k + '，商式是 <b>' + k + '</b>。' + k + '(' + P(d) + ')＝' + P(d.map(function (x) { return k * x; })) + '，減掉以後剩 ' + B(S(t)) + '，次數比除式低，就是餘式。',
          H.ex(['' + k, S(t)], { pre: ['商式＝', '餘式＝'], err: [[['' + k, S([N[1] + k * d[1], N[2] + k * d[2]])], '減掉的時候，每一項都要變號。', 'polydiv'], [['' + k, S([N[1] - d[1], N[2] - d[2]])], '要先把商式 ' + k + ' 乘進去，再減。', 'polydiv'], [['' + k, S([t[0], N[2] + k * d[2]])], '常數項也要變號。', 'polydiv']] }), { N: N, d: d });
      } },
      { k: 'chk', d: 2, n: 3, f: function (r, H, i) {
        var p = [1, (i === 1 ? 1 : -1) * H.ri(r, 2, 6)], q = [H.ri(r, 2, 5), sg(r, 2, 6)], t = sg(r, 1, 9), N = ad(mu(p, q), [t]), pq = mu(p, [q[0], 0]), dv = P(p).replace(/ /g, ''), top = [P([q[0], 0]), ''], R1 = [P([N[0], 0, 0]), N[1] ? cl(N[1], 1) : '', cl(N[2], 0)], ask = '小安用直式算 (' + P(N) + ') ÷ (' + P(p) + ')。'; if (!N[1] || !N[2] || N[1] === pq[1] || i === 0 && P(N).indexOf(P([Math.abs(q[1]), N[2]])) >= 0) return null;
        if (i === 0) return H.Q(ask + '圖裡的「？」是相減以後的那一行，應該是什麼？', '兩行相減：' + P([N[1], 0]) + ' 減掉 ' + (pq[1] < 0 ? '(' + P([pq[1], 0]) + ')' : P([pq[1], 0])) + ' 是 ' + P([q[1], 0]) + '，再把常數項 ' + F(N[2]) + ' 搬下來，是 ' + B(S([q[1], N[2]])) + '。',
          H.mce(S([q[1], N[2]]), [[S([N[1] + pq[1], N[2]]), 'polydiv'], [S([q[1], -N[2]]), 'polydiv'], [S([-q[1], N[2]]), 'polydiv'], [S([N[1] + pq[1], -N[2]]), 'polydiv']], show), { N: N, p: p, m: q[0], w: 0 }, { svg: ld(dv, top, [R1, [P([pq[0], 0, 0]), cl(pq[1], 1), ''], ['', '？', '']]) });
        if (i === 1) return H.Q(ask + '商式先放了 ' + P([q[0], 0]) + '。圖裡的「？」這一行，應該是什麼？', '「？」是 ' + P([q[0], 0]) + ' 乘整個除式：' + P([q[0], 0]) + '(' + P(p) + ')＝' + B(S(pq)) + '。寫好以後才相減。',
          H.mce(S(pq), [[S([pq[0], 0, p[1]]), 'distr'], [S([pq[0], -pq[1], 0]), 'mulsg'], [S([pq[0], p[1], 0]), 'polydiv'], [S([pq[0], q[0] + p[1], 0]), 'calc']], show), { N: N, p: p, m: q[0], w: 1 }, { svg: ld(dv, top, [R1, ['', '？', '']]) });
        var sh = function (o) { return '商 ' + P(o.q) + '，餘 ' + F(o.t); };
        return H.Q('(' + P(N) + ') ÷ (' + P(p) + ')，四個人算出來的不一樣。用「除式×商式＋餘式」檢查，哪一個對？', '把 (' + P(p) + ')(' + P(q) + ') 乘開，是 ' + P(mu(p, q)) + '，' + (t < 0 ? '減 ' + -t : '再加 ' + t) + ' 剛好是被除式，所以是<b>' + sh({ q: q, t: t }) + '</b>。',
          H.mce({ q: q, t: t }, [[{ q: q, t: N[2] + p[1] * q[1] }, 'polydiv'], [{ q: [q[0], N[1] + pq[1]], t: N[2] - p[1] * (N[1] + pq[1]) }, 'polydiv'], [{ q: q, t: -t }, 'polydiv'], [{ q: [q[0], -q[1]], t: t }, 'polydiv']].filter(function (w) { return w[0].q[1]; }), sh), { N: N, p: p, w: 2 });
      } },
      // ---------- d3 ----------
      { k: 'inv', d: 3, n: 4, f: function (r, H, i) {
        var p = [i === 2 ? H.ri(r, 2, 3) : 1, sg(r, 2, 6)], q = [H.ri(r, 2, 4), sg(r, 1, 7)], t = sg(r, 2, 9), m = mu(p, q), N = ad(m, [t]); if (!ok(N) || !ok(m)) return null;
        if (i === 3) return H.Q(P(N) + ' 除以某個一次式，商式是 ' + P(q) + '，餘式是 ' + F(t) + '。這個一次式是什麼？', '除式×商式＝被除式−餘式＝' + P(N) + (t < 0 ? ' ＋ ' + -t : ' − ' + t) + '＝' + P(m) + '。再除以商式：(' + P(m) + ')÷(' + P(q) + ')＝' + B(S(p)) + '。',
          H.ex(S(p), { err: [[S([p[0], -p[1]]), '乘回去檢查常數項，正負號反了。', 'polydiv'], [S([p[0], m[1]]), '要先放 x，減掉以後再看剩多少。', 'polydiv']] }), { N: N, q: q, t: t });
        return H.Q('一個多項式除以 ' + P(p) + '，商式是 ' + P(q) + '，餘式是 ' + F(t) + '。這個多項式是什麼？', '被除式＝除式×商式＋餘式。(' + P(p) + ')(' + P(q) + ')＝' + P(m) + '，再' + (t < 0 ? '加 (' + F(t) + ')' : '加 ' + t) + '，是 ' + B(S(N)) + '。',
          H.ex(S(N), { err: [[S(m), '還要加上餘式。', 'polydiv'], [S(ad(m, [t], -1)), '餘式是用加的，不是減的。', 'polydiv'], [S([m[0], 0, N[2]]), '相乘的時候，漏了中間兩項。', 'polymul']] }), { p: p, q: q, t: t });
      } },
      { k: 'rem', d: 3, n: 3, f: function (r, H, i) {
        var g = (i ? -1 : 1) * H.ri(r, 2, 6), p = [1, g], q = [i === 2 ? 1 : H.ri(r, 2, 4), sg(r, 2, 7)], t = i === 1 ? sg(r, 2, 9) : 0, N = ad(mu(p, q), [t]), k; if (!N[1] || !N[2] || Math.abs(q[1]) === Math.abs(g)) return null;
        if (i === 2) { k = N[1]; if (Math.abs(k) === Math.abs(g)) return null; return H.Q('x² ＋ kx' + cl(N[2], 0).replace(/^(.)/, ' $1 ') + ' 可以被 ' + P(p) + ' 整除。k 是多少？', '整除就是「除式×商式」剛好等於它。最高次項是 x²，商式是 x＋□。常數項 (' + F(g) + ')×□＝' + F(N[2]) + '，□＝' + F(q[1]) + '。(' + P(p) + ')(' + P(q) + ')＝' + P(N) + '，所以 k＝<b>' + F(k) + '</b>。',
          H.num(k, { neg: true, err: [[q[1], '這是商式的常數項，還要乘開才看得到 k。', 'setx'], [-k, '正負號反了，乘開檢查一次。', 'mulsg']] }), { p: p, N: [1, null, N[2]], t: 0 }); }
        k = N[2];
        return H.Q(P([N[0], N[1], 0]) + ' ＋ k 除以 ' + P(p) + '，' + (i ? '餘式是 ' + F(t) : '剛好整除') + '。k 是多少？', '先放 ' + P([q[0], 0]) + '，剩 ' + P([q[1], 0]) + ' ＋ k。再放 ' + F(q[1]) + '，用掉 ' + P(mu(p, [q[1]])) + '，剩下 k' + (g * q[1] < 0 ? ' ＋ ' : ' − ') + Math.abs(g * q[1]) + '。這就是餘式 ' + F(t) + '，所以 k＝<b>' + F(k) + '</b>。',
          H.num(k, { neg: true, err: i ? [[g * q[1], '這是整除的時候。還要把餘式算進去。', 'read'], [g * q[1] - t, '餘式要加上去，不是減掉。', 'polydiv']] : [[-k, '剩下的要剛好是 0，正負號再看一次。', 'polydiv'], [q[1], '這是商式的常數項，還要乘 ' + F(g) + '。', 'setx']] }), { p: p, N: [N[0], N[1], null], t: t });
      } },
      { k: 'area', d: 3, n: 3, f: function (r, H, i) {
        var p = [H.ri(r, 3, 5), H.ri(r, 3, 9)], q = [H.ri(r, 2, 3), H.ri(r, 4, 9)], c = i === 2 ? H.ri(r, 2, 3) : H.ri(r, 2, 3), m = mu(p, q), cut = [[1, 0, 0], [c, 0], [c * c]][i], ans = ad(m, cut, -1), x = p[0] * q[1], y = p[1] * q[0]; if (p[1] <= q[1]) return null;   // 長要比寬長
        var cw = ['x', 'x', '' + c][i], ch = ['x', '' + c, '' + c][i], hole = ['邊長 x 的正方形', '長 x、寬 ' + c + ' 的長方形', '邊長 ' + c + ' 的正方形'][i], at = ['右上角', '左上角', '右下角'][i], u = i === 1 ? 3 : 2.6, v = i === 1 ? 1.8 : 2.6;
        var pt = i === 0 ? { a: [0, 0], b: [9, 0], c: [9, 6 - v], d: [9 - u, 6 - v], e: [9 - u, 6], f: [0, 6], g: [9, 6] } : i === 1 ? { a: [9, 0], b: [0, 0], c: [0, 6 - v], d: [u, 6 - v], e: [u, 6], f: [9, 6], g: [0, 6] } : { a: [0, 6], b: [9, 6], c: [9, v], d: [9 - u, v], e: [9 - u, 0], f: [0, 0], g: [9, 0] };
        return H.Q('一塊長方形，長 ' + P(p) + '、寬 ' + P(q) + '，' + at + '少了一個' + hole + '（示意圖）。塗色部分的面積是哪一個？', '整塊是 (' + P(p) + ')(' + P(q) + ')＝' + P(m) + '。再減掉缺的 ' + P(cut) + '，是 ' + B(S(ans)) + '。',
          H.mce(S(ans), [[S(m), 'read'], [S(ad(m, cut)), 'read'], [S(ad([m[0], 0, m[2]], cut, -1)), 'polymul'], [S(ad([m[0], x, m[2]], cut, -1)), 'polymul'], [S(ad([m[0], y, m[2]], cut, -1)), 'polymul']], show), { p: p, q: q, c: c, i: i },
          { svg: H.fig({ pt: pt, seg: ['abcdefa', 'cge-'], fill: ['abcdef'], len: [['ab', P(p).replace(/ /g, '')], ['fa', P(q).replace(/ /g, '')], ['cg', ch], ['ge', cw]], nts: true, label: '長方形少一個角' }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wSide', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var k = H.ri(r, 2, 5), q = [H.ri(r, 2, 6), H.ri(r, 2, 9)], N = mu([k, 0], q), K = k + 'x';
        if (i) return H.Q('一塊長方形的布，長 (' + P(q) + ') 公尺、寬 ' + K + ' 公尺。面積是多少平方公尺？（要乘開）', '面積＝長×寬＝' + K + '(' + P(q) + ')。每一項都要乘 ' + K + '，是 ' + B(S(N)) + ' 平方公尺。', H.ex(S(N), { suf: '平方公尺', err: [[S([N[0], 0, q[1]]), '長的第二項也要乘 ' + K + '。', 'distr'], [S([2 * q[0] + 2 * k, 2 * q[1]]), '這是周長，題目問面積。', 'read']] }), { k: k, q: q });
        return H.Q('一塊長方形的菜園，面積是 (' + P(N) + ') 平方公尺，寬是 ' + K + ' 公尺。長是多少公尺？', '長＝面積÷寬＝(' + P(N) + ')÷(' + K + ')。每一項都要除，是 ' + B(S(q)) + ' 公尺。', H.ex(S(q), { suf: '公尺', err: [[S([q[0] + N[1], 0]), '第二項也要除以 ' + K + '。', 'distr'], [S([q[0] + q[1], 0]), 'x÷x＝1，第二項的 x 會約掉。', 'explaw']] }), { k: k, N: N });
      } },
      { k: 'wShare', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = [1, H.ri(r, 2, 6)], q = [H.ri(r, 2, 4), (i ? -1 : 1) * H.ri(r, 1, 6)], t = H.ri(r, 2, 9), N = ad(mu(p, q), [t]), o = i ? ['顆糖果', '裝進', '個盒子', '每盒', '顆'] : ['張貼紙', '分給', '個班', '每班', '張']; if (!ok(N)) return null;
        return H.Q('有 (' + P(N) + ') ' + o[0] + '，平均' + o[1] + ' (' + P(p) + ') ' + o[2] + '，' + o[3] + '盡量多。x 是比 10 大的整數。' + o[3] + '有幾' + o[4] + '？剩下幾' + o[4] + '？', '平均分就是用除的。(' + P(N) + ')÷(' + P(p) + ')：先放 ' + P([q[0], 0]) + '，剩 ' + P([q[1], N[2]]) + '；再放 ' + F(q[1]) + '，剩 ' + t + '。' + o[3] + ' ' + B(S(q)) + ' ' + o[4] + '，剩 <b>' + t + '</b> ' + o[4] + '。',
          H.ex([S(q), '' + t], { pre: [o[3], '剩下'], labels: [o[4], o[4]], err: [[[S(q), F(N[2] + p[1] * q[1])], '最後一步要用減的。', 'polydiv'], [[S([q[0], N[1] + p[1] * q[0]]), F(N[2] - p[1] * (N[1] + p[1] * q[0]))], '減掉第一次放的，每一項都要變號。', 'polydiv']] }), { N: N, p: p });
      } },
      { k: 'wFloor', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var p = [H.ri(r, 2, 4), H.ri(r, 1, 6)], q = [1, H.ri(r, 2, 6)], m = mu(p, q), b = H.ri(r, 2, 5), c = [1, 0, 0].map(function (x, j) { return j === 1 ? b : x; }), ans = i ? ad(m, c) : m;
        if (!i) return H.Q('一間教室的地板是長方形，長 (' + P(p) + ') 公尺、寬 (' + P(q) + ') 公尺。地板的面積是多少平方公尺？（要乘開）', '面積＝長×寬＝(' + P(p) + ')(' + P(q) + ')。4 個乘積都要算，合併以後是 ' + B(S(m)) + ' 平方公尺。', H.ex(S(m), { suf: '平方公尺', err: [[S([m[0], 0, m[2]]), '只乘了頭和頭、尾和尾，中間還有兩塊。', 'polymul'], [S([2 * p[0] + 2, 2 * p[1] + 2 * q[1]]), '這是周長，題目問面積。', 'read']] }), { p: p, q: q });
        return H.Q('客廳長 (' + P(p) + ') 公尺、寬 (' + P(q) + ') 公尺，房間長 (' + P([1, b]) + ') 公尺、寬 x 公尺，都是長方形。兩個地方都要鋪木地板，一共要鋪多少平方公尺？（要化簡）', '客廳是 (' + P(p) + ')(' + P(q) + ')＝' + P(m) + '，房間是 x(' + P([1, b]) + ')＝' + P(c) + '。加起來是 ' + B(S(ans)) + ' 平方公尺。', H.ex(S(ans), { suf: '平方公尺', err: [[S(m), '這只有客廳，還要加上房間。', 'read'], [S(ad([m[0], 0, m[2]], c)), '客廳的面積漏了中間兩項。', 'polymul']] }), { p: p, q: q, b: b });
      } },
      { k: 'wBase', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var W = 2 * H.ri(r, 8, 12), Lg = W + 2 * H.ri(r, 3, 7), m = mu([-2, Lg], [-2, W]), z = 5, ans = i ? m.concat([0]) : m, w = [m[0], 0, m[2]], one = [1, -(Lg + W), Lg * W];
        var pt = { a: [z, 0], b: [Lg - z, 0], c: [Lg - z, z], d: [Lg, z], e: [Lg, W - z], f: [Lg - z, W - z], g: [Lg - z, W], h: [z, W], i: [z, W - z], j: [0, W - z], k: [0, z], l: [z, z], m: [0, 0], n: [Lg, 0], o: [Lg, W], p: [0, W] };
        if (i) { w = w.concat([0]); one = one.concat([0]); }
        return H.Q('一張長 ' + Lg + ' 公分、寬 ' + W + ' 公分的紙板，四個角各剪掉一個邊長 x 公分的正方形，再把四邊摺起來，做成沒有蓋子的盒子。盒子的' + (i ? '容積是多少立方公分' : '底面積是多少平方公分') + '？（要乘開）', '長和寬的兩頭都少了 x，底面是 (' + Lg + '−2x)(' + W + '−2x)＝' + (i ? P(m) + '。高是 x，再乘 x，是 ' : '') + B(S(ans)) + (i ? ' 立方公分' : ' 平方公分') + '。',
          H.ex(S(ans), { suf: i ? '立方公分' : '平方公分', err: [[S(one), '每一邊的兩頭都剪掉了，要減 2x。', 'read'], [S(w), '相乘的時候，漏了中間兩項。', 'polymul'], i ? [S(m), '這是底面積，還要乘高 x。', 'read'] : [S([-4, 0, m[2]]), '這是扣掉 4 個角的面積，不是底面積。', 'read']] }), { L: Lg, W: W, i: i },
          { svg: H.fig({ pt: pt, seg: ['abcdefghijkla', 'lcfil-', 'amk-', 'bnd-', 'eog-', 'hpj-'], fill: ['lcfi'], len: [['mn', Lg + ' 公分'], ['no', W + ' 公分'], ['pj', 'x']], label: '紙板四個角各剪掉一個正方形' }) });
      } }
    ],
    lit: [{ id: 'g8a3-L1',
      ctx: { cap: '停車場的長和寬', text: '社區要把一塊長方形的空地改成停車場。一個停車格長 2x 公尺、寬 x 公尺。空地的寬是 (4x＋6) 公尺，面積是 (32x²＋60x＋18) 平方公尺。', src: '尺寸是為了好算而假設的' },
      qs: [
        { q: '一個停車格的面積是多少平方公尺？', d: 1, t: 'ex', a: ['2x²'], keys: 'x²³/', suf: '平方公尺', err: [['2x', 'x×x 是 x²，不是 x。', 'explaw'], ['6x', '這是周長，題目問面積。', 'read'], ['3x', '長和寬要相乘，不是相加。', 'setup']], why: '長×寬＝2x×x＝<b>2x²</b> 平方公尺。', v: {} },
        { q: '空地的長是多少公尺？', d: 2, t: 'ex', a: ['8x＋3'], keys: 'x²³/', suf: '公尺', err: [['8x＋27', '減掉 8x×6＝48x 要變號：60x−48x＝12x。', 'polydiv'], ['8x＋10', '不能頭除頭、中間除中間。先放 8x，減掉以後再看剩多少。', 'polydiv'], ['8x−3', '剩下 12x＋18，要再放 ＋3。', 'polydiv']], why: '長＝面積÷寬。先放 8x，減掉 32x²＋48x，剩 12x＋18；再放 3，剛好用完。長是 <b>8x＋3</b> 公尺。', v: {} },
        { q: '停車格排成 2 排，每排 8 格，其他地方是車道。x＝2.5 時，車道的面積是多少平方公尺？', d: 3, t: 'num', a: H.R(168), suf: '平方公尺', err: [[268, '一共有 2 排，是 16 格，不是 8 格。', 'read'], [368, '這是整塊空地，還要扣掉停車格。', 'read'], [[711, 2], '只扣掉一格，要扣掉 16 格。', 'read']], why: '16 格是 16×2x²＝32x²。車道是 32x²＋60x＋18−32x²＝60x＋18。x＝2.5 時，60×2.5＋18＝<b>168</b> 平方公尺。', v: { x: 2.5, n: 16 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
