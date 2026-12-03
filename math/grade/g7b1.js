/* 國一 七下 1-1 二元一次方程式與解（C4 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-12；格式 math/grade/G7_FORMAT.md）
   程式題 40（d1 16／d2 16／d3 8）。模板應用題 10、素養題組 1 組由作者包 A3（math/grade/g7w-b1.js）用 MG.more 掛進來。數字全部原創。
   數對一律用字串 '(3, −2)' 當選項值（[3,2] 會被引擎當成分數 3/2）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var pm = function (r, a, b) { return H.ri(r, a, b) * (r() < 0.5 ? -1 : 1); };          // ±a～b
  var Pn = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };                      // 算式裡的負數加括號
  var lin = function (cs, vs) { return H.linText(cs, vs).replace(/ /g, ''); };
  var E = function (a, b, c) { return lin([a, b], ['x', 'y']) + '＝' + F(c); };          // ax＋by＝c
  var P = function (x, y) { return '(' + F(x) + ', ' + F(y) + ')'; };
  var yt = function (b) { return lin([b], ['y']); };
  var plusY = function (b) { return b < 0 ? yt(b) : '＋' + yt(b); };
  var chk = function (a, b, x, y) { return Pn(a) + '×' + Pn(x) + '＋' + Pn(b) + '×' + Pn(y) + '＝' + F(a * x + b * y); };

  MG.unit({
    id: 'g7b1', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '二元一次方程式：有兩個未知數（例如 x、y），而且每個未知數的次數都是 1 的等式。',
        ex: '2x＋3y＝12 是二元一次方程式。<br>x＋5＝9 只有一個未知數，是一元一次方程式；x×x＋y＝5 裡 x 的次數是 2，不是一次。',
        why: '「二元」是兩個未知數，「一次」是未知數最多只乘一次。兩個條件都要符合。' },
      { t: '二元一次方程式的解是「一組數」(x, y)：代進去，等號兩邊一樣大。',
        ex: '2x＋3y＝12：x＝3、y＝2 代入，2×3＋3×2＝12，成立，所以 <b>(3, 2)</b> 是解。<br>(2, 3) 代入：2×2＋3×3＝13，不成立，所以 (2, 3) 不是解。',
        why: '(x, y) 的順序固定：先寫 x、再寫 y。順序換了，代進去的位置就不一樣了。' },
      { t: '一個二元一次方程式有無限多組解：x 隨便選一個數，就算得出對應的 y。',
        ex: '2x＋3y＝12：x＝0 → y＝4；x＝3 → y＝2；x＝6 → y＝0；x＝−3 → 3y＝18，y＝6。<br>把 x 移到右邊就能直接算：3y＝12−2x，y＝[[12−2x/3]]。',
        why: '把這些解畫在方格紙上，會排成一直線（下一章 2-2 會學）；線上的每一點都是解，所以解有無限多組。' },
      { t: '如果規定 x、y 都是正整數，解就只剩有限幾組，可以一個一個試出來。',
        ex: '2x＋3y＝24 的正整數解：y＝[[24−2x/3]]，x 試 1、2、3…，24−2x 要是 3 的倍數而且大於 0：<br>x＝3 → y＝6；x＝6 → y＝4；x＝9 → y＝2，共 <b>3 組</b>。（x＝12 時 y＝0，0 不是正整數。）',
        why: '正整數要大於 0，所以 x、y 都不能是 0 或負數；x 越大，y 越小，試到 y 變成 0 就可以停了。' },
      { t: '聯立方程式的解（公共解）：兩個式子要<b>同時</b>成立的那一組 (x, y)。',
        ex: 'x＋y＝5、x−y＝1：(3, 2) 代入，3＋2＝5 ✓、3−2＝1 ✓，是公共解。<br>(4, 1)：4＋1＝5 ✓，但 4−1＝3 ✗，只是第一式的解，不是公共解。',
        why: '每個方程式各有無限多組解，兩邊共同擁有的那一組才是聯立方程式的解，所以兩個式子都要代進去檢查。' }
    ],
    // 🎞️ T 前半：表格一格一格算，點排成一條線（程式在 math/grade/g7-ui.js，U 包寫）
    learn: [{ steps: 'T' }],
    gens: [
      // ---------- d1 ----------
      // 哪些數對是解（全選）：2～3 組真的解＋寫反、差一格的假解
      { k: 'issol', d: 1, n: 8, f: function (r, H) {
        var a = pm(r, 1, 4), b = pm(r, 1, 4), x0 = H.ri(r, -4, 4), y0 = H.ri(r, -4, 4), c = a * x0 + b * y0;
        var sols = [[x0, y0], [x0 + b, y0 - a]]; if (r() < 0.5) sols.push([x0 - b, y0 + a]);
        var on = function (p) { return a * p[0] + b * p[1] === c; }, all = sols.map(function (p) { return [p, null]; }), seen = {};
        sols.forEach(function (p) { seen[p.join()] = 1; });
        [[[sols[1][1], sols[1][0]], 'xyswp'], [[y0, x0], 'xyswp'], [[x0, y0 + 1], 'ongr'], [[x0 + 1, y0], 'ongr'], [[-x0, y0], 'ongr']].forEach(function (w) {
          if (all.length < 5 && !seen[w[0].join()] && !on(w[0])) { seen[w[0].join()] = 1; all.push(w); }
        });
        if (all.length < 5 || all.some(function (x) { return Math.abs(x[0][0]) > 9 || Math.abs(x[0][1]) > 9; })) return null;
        all = H.shuffle(all, r);
        var opts = all.map(function (x) { return P(x[0][0], x[0][1]); }), ans = [];
        all.forEach(function (x, j) { if (!x[1]) ans.push(j); });
        return H.Q('下面哪些數對 (x, y) 是 ' + E(a, b, c) + ' 的解？（全部選出來）',
          '把 x、y 代進 ' + lin([a, b], ['x', 'y']) + '，算出來等於 ' + F(c) + ' 的才是解：' + sols.map(function (p) { return P(p[0], p[1]) + '：' + chk(a, b, p[0], p[1]); }).join('；') + '。',
          { t: 'set', opts: opts, ov: opts.slice(), a: ans, oe: all.map(function (x) { return x[1]; }) }, { a: a, b: b, c: c, pts: all.map(function (x) { return x[0]; }) });
      } },
      // 給 x 求 y
      { k: 'findy', d: 1, n: 8, f: function (r, H) {
        var a = pm(r, 1, 9), b = pm(r, 1, 9), p = pm(r, 1, 6), y0 = H.ri(r, -9, 9), c = a * p + b * y0;
        if (Math.abs(c) > 60) return null;
        var errs = [[H.div(c + a * p, b), F(a * p) + ' 移到等號另一邊要變號。', 'eqmov']];
        if (Math.abs(b) !== 1) errs.push([c - a * p, '算到 ' + yt(b) + '＝' + F(c - a * p) + ' 之後，還要除以 y 的係數 ' + F(b) + '。', 'eqdiv']);
        return H.Q('在二元一次方程式 ' + E(a, b, c) + ' 中，當 x＝' + F(p) + ' 時，y 是多少？',
          '把 x＝' + F(p) + ' 代入：' + F(a) + '×' + Pn(p) + plusY(b) + '＝' + F(c) + '，' + yt(b) + '＝' + F(c) + '−' + Pn(a * p) + '＝' + F(b * y0) + '，y＝<b>' + F(y0) + '</b>。',
          H.num(y0, { neg: true, err: errs.filter(function (x) { return !H.eq(x[0], y0); }) }), { a: a, b: b, c: c, p: p });
      } },
      // ---------- d2 ----------
      // 正整數解有幾組
      { k: 'posint', d: 2, n: 6, f: function (r, H) {
        var a = H.ri(r, 2, 7), b = H.ri(r, 2, 7), c = H.ri(r, 12, 72);
        if (a === b || H.gcd(a, b) !== 1 || (c % a && c % b)) return null;   // 有 x＝0 或 y＝0 的解，錯答「算進 0」才看得出來
        var sols = [], all0 = 0;
        for (var x = 0; a * x <= c; x++) if ((c - a * x) % b === 0) { all0++; if (x > 0 && c - a * x > 0) sols.push([x, (c - a * x) / b]); }
        if (sols.length < 1 || sols.length > 6) return null;
        return H.Q('x、y 都是正整數，' + E(a, b, c) + ' 有幾組解？',
          'y＝[[' + c + '−' + a + 'x/' + b + ']]，x 從 1 開始試，' + c + '−' + a + 'x 要是 ' + b + ' 的倍數而且大於 0：' + sols.map(function (p) { return P(p[0], p[1]); }).join('、') + '，共 <b>' + sols.length + '</b> 組。（0 不是正整數。）',
          H.num(sols.length, { suf: '組', err: [[all0, 'x＝0 或 y＝0 的那一組不能算：0 不是正整數。', 'read']] }), { a: a, b: b, c: c });
      } },
      // 哪一組是聯立方程式的解（錯選項：只滿足其中一式、x y 寫反）
      { k: 'common', d: 2, n: 6, f: function (r, H) {
        var x0 = H.ri(r, -6, 6), y0 = H.ri(r, -6, 6), a1 = pm(r, 1, 5), b1 = pm(r, 1, 5), a2 = pm(r, 1, 5), b2 = pm(r, 1, 5);
        if (x0 === y0 || a1 * b2 - a2 * b1 === 0) return null;
        var c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        if (a1 * y0 + b1 * x0 === c1 && a2 * y0 + b2 * x0 === c2) return null;
        return H.Q('下面哪一組 (x, y) 是聯立方程式<br>(1) ' + E(a1, b1, c1) + '<br>(2) ' + E(a2, b2, c2) + '<br>的解？',
          '公共解要讓兩個式子都成立。' + P(x0, y0) + ' 代入：(1) ' + chk(a1, b1, x0, y0) + ' ✓，(2) ' + chk(a2, b2, x0, y0) + ' ✓。其他選項只讓其中一個式子成立，或是 x、y 寫反了。',
          H.mce(P(x0, y0), [[P(x0 + b1, y0 - a1), 'pair'], [P(x0 + b2, y0 - a2), 'pair'], [P(y0, x0), 'xyswp']]), { a1: a1, b1: b1, c1: c1, a2: a2, b2: b2, c2: c2 });
      } },
      // 用 x 表示 y：y＝□x＋□
      { k: 'expr', d: 2, n: 4, f: function (r, H) {
        var b = H.pick(r, [2, 3, 4, 5, 6, -2, -3, -4]), a = pm(r, 1, 9), c = pm(r, 1, 24);
        if (a % b === 0 && c % b === 0) return null;
        var k = H.div(-a, b), m = H.div(c, b);
        return H.Q('把 ' + E(a, b, c) + ' 改寫成用 x 表示 y 的樣子：y＝□x＋□，兩格各是多少？',
          '先把 x 那一項移到右邊（要變號）：' + yt(b) + '＝' + lin([-a, c], ['x']) + '；兩邊同除以 ' + F(b) + '：y＝<b>' + H.linText([k, m], ['x']) + '</b>。',
          H.nums([k, m], ['x'], { form: 'lin', neg: true, err: [[H.tup(H.div(a, b), m), 'x 那一項移到右邊要變號。', 'eqmov'], [H.tup(-a, c), '右邊每一項都要除以 y 的係數 ' + F(b) + '。', 'eqdiv']] }), { a: a, b: b, c: c });
      } },
      // ---------- d3 ----------
      // 已知是解，求式子裡的未知係數或數對裡的 k
      { k: 'param', d: 3, n: 4, f: function (r, H, i) {
        var errs;
        if (i % 2 === 0) {
          var a = pm(r, 1, 9), b = pm(r, 1, 9), p = pm(r, 1, 6), q = pm(r, 1, 6), c = a * p + b * q;
          errs = [[H.div(c + b * q, p), F(b * q) + ' 移到右邊要變號。', 'eqmov']];
          if (H.div(c - b * p, q)[1] === 1 && (c - b * p) / q !== a) errs.push([(c - b * p) / q, 'x＝' + F(p) + '、y＝' + F(q) + '，x、y 代反了。', 'xyswp']);
          return H.Q('已知 x＝' + F(p) + '、y＝' + F(q) + ' 是二元一次方程式 ax' + plusY(b) + '＝' + F(c) + ' 的一組解，a 是多少？',
            '把 x＝' + F(p) + '、y＝' + F(q) + ' 代入：a×' + Pn(p) + '＋' + Pn(b) + '×' + Pn(q) + '＝' + F(c) + '，' + F(p) + 'a＝' + F(c) + '−' + Pn(b * q) + '＝' + F(a * p) + '，a＝<b>' + F(a) + '</b>。',
            H.num(a, { neg: true, err: errs.filter(function (x) { return !H.eq(x[0], a); }) }), { kind: 'a', p: p, q: q, b: b, c: c });
        }
        var k = pm(r, 1, 8), d = pm(r, 1, 5), a2 = pm(r, 1, 6), b2 = pm(r, 1, 6); if (a2 + b2 === 0) return null;
        var c2 = a2 * k + b2 * (k + d);
        errs = [[H.div(c2 + b2 * d, a2 + b2), F(b2 * d) + ' 移到右邊要變號。', 'eqmov']];
        return H.Q('數對 (k, k' + (d < 0 ? '−' : '＋') + Math.abs(d) + ') 是二元一次方程式 ' + E(a2, b2, c2) + ' 的一組解，k 是多少？',
          '把 x＝k、y＝k' + (d < 0 ? '−' : '＋') + Math.abs(d) + ' 代入：' + lin([a2], ['k']) + (b2 < 0 ? '−' : '＋') + (Math.abs(b2) === 1 ? '' : Math.abs(b2)) + '(k' + (d < 0 ? '−' : '＋') + Math.abs(d) + ')＝' + F(c2) +
          '，' + lin([a2 + b2], ['k']) + '＝' + F(c2) + '−' + Pn(b2 * d) + '＝' + F((a2 + b2) * k) + '，k＝<b>' + F(k) + '</b>。',
          H.num(k, { neg: true, err: errs.filter(function (x) { return !H.eq(x[0], k); }) }), { kind: 'k', a: a2, b: b2, c: c2, d: d });
      } },
      // 一個方程式＋一句條件，選出那一組（兩個條件都要符合）
      { k: 'cond', d: 3, n: 4, f: function (r, H, i) {
        var kind = i % 4, d = H.ri(r, 1, 6), kk = H.pick(r, [2, 3]);
        var g = [function (x) { return x + d; }, function (x) { return kk * x; }, function (x) { return -x; }, function (x) { return x - d; }][kind];
        var al = [-1, -kk, 1, 1][kind], be = [1, 1, 1, -1][kind];
        var txt = ['y 比 x 大 ' + d, 'y 是 x 的 ' + kk + ' 倍', 'x 和 y 互為相反數', 'x 比 y 大 ' + d][kind];
        var x0 = pm(r, 1, 6), y0 = g(x0), a = pm(r, 1, 5), b = pm(r, 1, 5), c = a * x0 + b * y0;
        if (x0 === y0 || Math.abs(y0) > 12 || a * be - b * al === 0) return null;
        var both = function (x, y) { return a * x + b * y === c && g(x) === y; };
        var oe1 = [x0 + b, y0 - a], oc = [x0 + 1, g(x0 + 1)];
        if (both(y0, x0) || both(oe1[0], oe1[1]) || both(oc[0], oc[1])) return null;
        var ctext = [F(y0) + ' 比 ' + F(x0) + ' 大 ' + d, F(y0) + ' 是 ' + F(x0) + ' 的 ' + kk + ' 倍', F(x0) + ' 和 ' + F(y0) + ' 互為相反數', F(x0) + ' 比 ' + F(y0) + ' 大 ' + d][kind];
        return H.Q('x、y 滿足 ' + E(a, b, c) + '，而且 ' + txt + '。這組 (x, y) 是哪一個？',
          '兩個條件都要符合：' + P(x0, y0) + ' 代入 ' + chk(a, b, x0, y0) + ' ✓，而且 ' + ctext + ' ✓。只符合其中一個條件的不算。',
          H.mce(P(x0, y0), [[P(oe1[0], oe1[1]), 'pair'], [P(oc[0], oc[1]), 'pair'], [P(y0, x0), 'xyswp']]), { a: a, b: b, c: c, kind: kind, d: d, k: kk });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
