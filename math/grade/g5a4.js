/* 五上 單元四 擴分、約分與通分（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a4.js。
   分數的值一律用有理數 [分子, 分母]；要照原樣顯示（沒約分）的分數用 fr(分子, 分母)、選項值存原樣 [分子, 分母]（比對時 H.same 會先約分）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, fr = H.fr;
  var SIMP = '（用最簡分數表示）';
  // 錯答提示：去掉跟正解一樣的、重複的（nums 的正解是陣列：跟任何一格一樣的也去掉）
  var E = function (ans, list) { var as = H.isR(ans) ? [ans] : ans, seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (as.some(function (a) { return H.eq(e[0], a); }) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 最簡真分數：分母 a～b
  function pf(r, a, b) { for (;;) { var d = H.ri(r, a, b), n = H.ri(r, 1, d - 1); if (H.gcd(n, d) === 1) return [n, d]; } }
  // 分母都是某個數的因數（通分後的分母不會太大）：[公分母上限, 可用的分母]
  var FAM = [[12, [2, 3, 4, 6, 12]], [18, [2, 3, 6, 9, 18]], [20, [2, 4, 5, 10, 20]], [24, [3, 4, 6, 8, 12]], [30, [2, 3, 5, 6, 10, 15]]];
  // 從分母清單抽一個最簡真分數
  function pfIn(r, ds) { for (;;) { var d = H.pick(r, ds), n = H.ri(r, 1, d - 1); if (H.gcd(n, d) === 1) return [n, d]; } }
  // 一串分數的最小公分母
  var lcdOf = function (xs) { return xs.reduce(function (L, x) { return H.lcm(L, H.R(x)[1]); }, 1); };
  // 通分成分母 L 的寫法：[[3/4]]＝[[9/12]]
  var to = function (x, L) { x = H.R(x); return fr(x[0] * L / x[1], L); };
  // 解說用：分母已經是 L 的不寫「[[8/15]]＝[[8/15]]」
  var at = function (x, L) { return fr(x[0], x[1]) + (x[1] === L ? '（不用變）' : '＝' + to(x, L)); };
  // 長條：d 格塗 n 格（x0, y 起點，寬 w）
  function strip(n, d, x0, y, w) {
    var s = '', cw = w / d;
    for (var i = 0; i < d; i++) s += '<rect x="' + (x0 + i * cw).toFixed(1) + '" y="' + y + '" width="' + cw.toFixed(1) + '" height="30" fill="' + (i < n ? '#7fb8f0' : '#ffffff') + '" stroke="' + H.INK + '" stroke-width="1.5"/>';
    return s;
  }
  // 上下兩條一樣長的長條：上 d 格塗 n 格，下 D 格塗 m 格（m 可省略＝不塗）
  function two(n, d, D, m, label) {
    var b = H.txt(22, 36, '上', { fs: 15 }) + strip(n, d, 40, 14, 400) + H.txt(22, 86, '下', { fs: 15 }) + strip(m || 0, D, 40, 64, 400);
    return H.svg(460, 108, b, label);
  }

  MG.unit({
    id: 'g5a4', pending: '待課本核對',
    cards: [
      { t: '整數相除除不盡，可以用分數表示：被除數當分子、除數當分母。',
        ex: '平分：3 個披薩平分給 4 人，3÷4＝<b>[[3/4]]</b>（個）。<br>分裝：7 公升的水每 2 公升裝成一瓶，7÷2＝[[7/2]]＝<b>3[[1/2]]</b>（瓶）。',
        why: '把每個披薩都切成 4 片，每人從每個披薩拿 1 片，3 個披薩就拿到 3 片，也就是 3 個 [[1/4]]＝[[3/4]] 個。' },
      { t: '擴分：分子和分母同時乘上同一個數（不能是 0），分數的大小不變。',
        ex: '[[2/3]]＝[[2×4/3×4]]＝<b>[[8/12]]</b>。',
        why: '長條切成 3 格塗 2 格；每一格再切成 4 小格，就變成 12 小格塗 8 小格，塗色的部分一樣多。',
        svg: two(2, 3, 12, 8, '上面 3 格塗 2 格，下面 12 格塗 8 格，一樣多') },
      { t: '約分：分子和分母同時除以同一個公因數；約到只剩公因數 1，就是最簡分數。',
        ex: '[[18/24]]：18 和 24 的最大公因數是 6，同除以 6 → <b>[[3/4]]</b>。<br>慢慢約也可以：[[18/24]]＝[[9/12]]＝[[3/4]]。',
        why: '約分是把擴分倒回去，大小一樣不變。用最大公因數一次就能約到最簡，不用約很多次。' },
      { t: '通分：用兩個分母的公倍數（通常用最小公倍數）當新分母，把分數變成同分母。',
        ex: '[[3/4]] 和 [[5/6]]：4 和 6 的最小公倍數是 12 → [[3/4]]＝[[9/12]]、[[5/6]]＝[[10/12]]。',
        why: '分母一樣，每一份就一樣大，只要比分子就知道誰大：[[10/12]] 比 [[9/12]] 大，所以 <b>[[5/6]] 比較大</b>。' }
    ],
    gens: [
      // d1 整數相除用分數表示（有時是假分數）
      { k: 'divf', d: 1, n: 5, f: function (r, _, i) {
        var b = H.ri(r, 2, 12), a = i % 2 ? H.ri(r, b + 1, 4 * b) : H.ri(r, 1, b - 1);
        if (H.gcd(a, b) !== 1) return null;
        var ans = H.R(a, b), w = Math.floor(a / b);
        return H.Q(a + '÷' + b + '＝？（用分數表示，可以寫假分數或帶分數）',
          '整數相除可以寫成分數：被除數 ' + a + ' 當分子、除數 ' + b + ' 當分母，' + a + '÷' + b + '＝' + fr(a, b) + (w ? '＝' + F(ans, 'mixed') : '') + '。',
          H.num(ans, { form: 'f', err: E(ans, [[H.R(b, a), '分子分母寫反了：被除數當分子、除數當分母。']].concat(w ? [[w, '不能只寫商，還沒分完的也要分下去，用分數表示整個結果。']] : [])) }), { a: a, b: b });
      } },
      // d1 看圖擴分：下面的長條要塗幾格才跟上面一樣多
      { k: 'pic', d: 1, n: 4, f: function (r) {
        var x = pf(r, 2, 6), k = H.ri(r, 2, 4), n = x[0], d = x[1], D = d * k;
        if (D > 20) return null;
        return H.Q('上下兩條長條一樣長。上面切成 ' + d + ' 格、塗了 ' + n + ' 格；下面切成 ' + D + ' 格。下面要塗幾格，塗色的部分才會跟上面一樣多？',
          '上面是 ' + fr(n, d) + '。分母 ' + d + ' 變成 ' + D + ' 是乘 ' + k + '（上面每 1 格切成 ' + k + ' 小格），分子也要乘 ' + k + '：' + fr(n, d) + '＝' + fr(n * k, D) + '，要塗 ' + n * k + ' 格。',
          H.num(n * k, { suf: '格', err: E(n * k, [[n, '下面每格比較小，塗一樣多格是不夠的。'], [n + D - d, '擴分不是加：分母乘幾，分子也要乘幾。']]) }), { n: n, d: d, D: D },
          { svg: two(n, d, D, 0, '上面 ' + d + ' 格塗 ' + n + ' 格，下面 ' + D + ' 格') });
      } },
      // d1 擴分／約分填空：[[2/3]]＝[[□/12]]（填分子或分母）
      { k: 'expand', d: 1, n: 5, f: function (r, _, i) {
        var x = pf(r, 2, 9), k = H.ri(r, 2, 6), n = x[0], d = x[1], N = n * k, D = d * k, t = i % 3, q, why, ans, err;
        if (t === 0) {
          ans = N; q = fr(n, d) + '＝' + fr('□', D) + '，□ 是多少？';
          why = '分母 ' + d + '×' + k + '＝' + D + '，分子也要乘 ' + k + '：' + n + '×' + k + '＝' + N + '。';
          err = [[n + D - d, '擴分不是加：分母乘了 ' + k + '，分子也要乘同一個數。'], [n, '分母變了，分子也要跟著乘。']];
        } else if (t === 1) {
          ans = D; q = fr(n, d) + '＝' + fr(N, '□') + '，□ 是多少？';
          why = '分子 ' + n + '×' + k + '＝' + N + '，分母也要乘 ' + k + '：' + d + '×' + k + '＝' + D + '。';
          err = [[d + N - n, '擴分不是加：分子乘了幾，分母也要乘幾。'], [d, '分子變了，分母也要跟著乘。']];
        } else {
          ans = n; q = fr(N, D) + '＝' + fr('□', d) + '，□ 是多少？';
          why = '分母 ' + D + '÷' + k + '＝' + d + '，分子也要除以 ' + k + '：' + N + '÷' + k + '＝' + n + '。這是約分。';
          err = [[N, '分母變小了，分子也要除以同一個數。']].concat(N - (D - d) > 0 ? [[N - (D - d), '約分不是減：分母除以幾，分子也要除以幾。']] : []);
        }
        return H.Q(q, why, H.num(ans, { err: E(ans, err) }), { n: n, d: d, k: k, t: t });
      } },
      // d1 選擇：哪個分數跟它一樣大（有時問哪個不一樣大）
      { k: 'eqv', d: 1, n: 5, f: function (r, _, i) {
        var x = pf(r, 2, 8), n = x[0], d = x[1], m = i % 2 ? H.ri(r, 2, 3) : 1, bn = n * m, bd = d * m, no = i % 3 === 2;
        var show = function (p) { return fr(p[0], p[1]); }, ks = H.shuffle([1, 2, 3, 4, 5, 6].filter(function (k) { return k !== m; }), r);
        var plus = H.ri(r, 1, 4), fake = [[bn + plus, bd + plus], [bn * ks[0], bd], [bn, bd * ks[0]], [bd, bn], [bn * ks[0], bd * ks[0] + 1]];
        var ans, wrong, why, m4;
        if (!no) {
          ans = [n * ks[0], d * ks[0]]; wrong = fake;
          why = fr(bn, bd) + ' 的分子、分母同乘（或同除以）一個數，大小不變：' + fr(bn, bd) + '＝' + show(ans) + '。其他的分子分母不是同乘同除，大小都變了。';
        } else {
          ans = fake[0]; wrong = ks.slice(0, 4).map(function (k) { return [n * k, d * k]; }); m4 = H.mc(ans, wrong, show); if (!m4) return null;
          why = fr(bn, bd) + '＝' + m4.ov.slice(1).map(show).join('＝') + '（分子分母同乘或同除以一個數）。' + show(ans) + ' 是分子分母都「加」' + plus + '，大小變了。';
        }
        return H.Q('下面哪一個分數跟 ' + fr(bn, bd) + (no ? ' <b>不一樣大</b>？' : ' 一樣大？'), why, H.mc(ans, wrong, show), { bn: bn, bd: bd, no: no });
      } },
      // d1 約成最簡分數（有時是假分數）
      { k: 'reduce', d: 1, n: 5, f: function (r, _, i) {
        var x = pf(r, 2, 9), k = H.ri(r, 2, 6), n = x[0], d = x[1];
        if (i % 4 === 3) { var t = n; n = d; d = t; if (d === 1) return null; }   // 假分數
        var N = n * k, D = d * k, ans = H.R(N, D);
        return H.Q('把 ' + fr(N, D) + ' 約成最簡分數。' + (n > d ? '（可以寫假分數）' : ''),
          N + ' 和 ' + D + ' 的最大公因數是 ' + k + '，分子分母同除以 ' + k + '：' + fr(N, D) + '＝' + fr(n, d) + '。' + n + ' 和 ' + d + ' 只剩公因數 1，已經是最簡分數。',
          H.num(ans, { form: 'f', simp: true, err: E(ans, [[H.R(D, N), '分子分母寫反了。']].concat(n > 1 ? [[H.R(N - k, D - k), '約分是分子分母同時「除以」同一個數，不是減。']] : [])) }), { N: N, D: D });
      } },
      // d2 平分、分裝的應用（每人分到幾個；每 b 公升裝一瓶可以裝幾瓶；或是全部的幾分之幾）
      { k: 'share', d: 2, n: 4, f: function (r, _, i) {
        var t = i % 3, b = H.ri(r, 3, 9), a = H.ri(r, 2, 11), it = H.pick(r, [['個披薩', '個'], ['條吐司', '條'], ['公升的果汁', '公升'], ['公尺的緞帶', '公尺'], ['個蛋糕', '個']]);
        if (a % b === 0) return null;
        var who = H.pick(r, ['人', '個小朋友', '組']), ans, q, why, err, unit = it[1];
        if (t === 0) {
          ans = H.R(a, b);
          q = a + ' ' + it[0] + '平分給 ' + b + ' ' + who + '，每' + (who === '組' ? '組' : '人') + '分到幾' + it[1] + '？（用最簡分數或帶分數表示）';
          why = '平分用除法：' + a + '÷' + b + '＝' + fr(a, b) + (H.gcd(a, b) > 1 ? '＝' + F(ans) : '') + (ans[0] > ans[1] ? '＝' + F(ans, 'mixed') : '') + '（' + it[1] + '）。';
          err = [[H.R(b, a), '寫反了：要分的總量 ' + a + ' 當分子、分成幾份當分母。'], [H.R(1, b), '這是 1 ' + it[1] + '平分的結果；有 ' + a + ' ' + it[1] + '要分，每份是它的 ' + a + ' 倍。']];
        } else if (t === 1) {   // 分裝：總量 ÷ 每份的量
          var bx = H.pick(r, [['公升的果汁', '公升', '裝成', '瓶'], ['公尺的緞帶', '公尺', '剪成', '段'], ['公斤的米', '公斤', '裝成', '袋']]), w = Math.floor(a / b);
          ans = H.R(a, b); unit = bx[3];
          q = a + ' ' + bx[0] + '，每 ' + b + ' ' + bx[1] + bx[2] + '一' + bx[3] + '，可以' + bx[2] + '幾' + bx[3] + '？（用最簡分數或帶分數表示）';
          why = '分裝也用除法：總量÷每份的量＝' + a + '÷' + b + '＝' + fr(a, b) + (H.gcd(a, b) > 1 ? '＝' + F(ans) : '') + (ans[0] > ans[1] ? '＝' + F(ans, 'mixed') : '') + '（' + bx[3] + '）。';
          err = [[H.R(b, a), '寫反了：總量 ' + a + ' 當分子、每' + bx[3] + '的量 ' + b + ' 當分母。']].concat(w ? [[w, '裝滿的只有 ' + w + ' ' + bx[3] + '，剩下不到一' + bx[3] + '的也要用分數算進去。']] : []);
        } else {
          ans = H.R(1, b);
          q = a + ' ' + it[0] + '平分給 ' + b + ' ' + who + '，每' + (who === '組' ? '組' : '人') + '分到的是全部的幾分之幾？' + SIMP;
          why = '全部平分成 ' + b + ' 份，每份就是全部的 ' + fr(1, b) + '（跟總共有幾' + it[1] + '無關）。每份的量是 ' + a + '÷' + b + '＝' + F(H.R(a, b)) + '（' + it[1] + '），那是另一個問題。';
          err = [[H.R(a, b), '這是每份有幾' + it[1] + '；題目問的是占全部的幾分之幾。'], [H.R(1, a), '是分成 ' + b + ' 份，分母要看分成幾份。']];
        }
        return H.Q(q, why, H.num(ans, { form: 'f', simp: true, suf: t < 2 ? unit : undefined, err: E(ans, err) }), { a: a, b: b, t: t });
      } },
      // d2 列出全部：哪些是最簡分數
      { k: 'simple', d: 2, n: 4, f: function (r) {
        var ns = H.ri(r, 2, 4), cand = [], vals = {};
        var put = function (p) { var k = H.R(p).join('/'); if (vals[k] || p[0] >= p[1]) return false; vals[k] = 1; cand.push(p); return true; };
        for (var t = 0; t < 60 && cand.length < ns; t++) put(pf(r, 3, 15));
        for (t = 0; t < 60 && cand.length < 6; t++) { var x = pf(r, 2, 7), k = H.ri(r, 2, 4); put([x[0] * k, x[1] * k]); }
        if (cand.length < 6) return null;
        cand = H.shuffle(cand, r);
        var simp = function (p) { return H.gcd(p[0], p[1]) === 1; };
        return H.Q('下面哪些是最簡分數？<b>全部選出來。</b>',
          '分子和分母的公因數只有 1，才是最簡分數：' + cand.map(function (p) { var g = H.gcd(p[0], p[1]); return fr(p[0], p[1]) + (g === 1 ? ' 是' : ' 不是（' + p[0] + ' 和 ' + p[1] + ' 都可以被 ' + g + ' 整除）'); }).join('；') + '。',
          H.set(cand, simp, function (p) { return fr(p[0], p[1]); }), {});
      } },
      // d2 通分：用最小公分母，填公分母和兩個新分子
      { k: 'common', d: 2, n: 5, f: function (r) {
        var x = pf(r, 2, 12), y = pf(r, 2, 12), L = H.lcm(x[1], y[1]);
        if (x[1] === y[1] || L > 60 || (L === x[1] || L === y[1]) && r() < 0.5) return null;   // 一個分母是另一個的倍數：只留一半
        var ans = [L, x[0] * L / x[1], y[0] * L / y[1]];
        return H.Q('用最小公分母把 ' + fr(x[0], x[1]) + ' 和 ' + fr(y[0], y[1]) + ' 通分。公分母是多少？兩個分數的新分子各是多少？',
          x[1] + ' 和 ' + y[1] + ' 的最小公倍數是 ' + L + '，用 ' + L + ' 當公分母：' + [x, y].map(function (z) { return at(z, L) + (z[1] === L ? '' : '（分子分母同乘 ' + L / z[1] + '）'); }).join('，') + '。',
          H.nums(ans, ['（公分母）', '（' + x[0] + '/' + x[1] + ' 的新分子）', '（' + y[0] + '/' + y[1] + ' 的新分子）'], { err: E(ans, [[x[1] * y[1], '兩個分母相乘也是公分母，但題目要最小的公分母。'], [x[0], '分母乘了幾倍，分子也要乘一樣的倍數。'], [y[0], '分母乘了幾倍，分子也要乘一樣的倍數。']]) }),
          { a: x[0], b: x[1], c: y[0], d: y[1] });
      } },
      // d2 選擇：異分母比大小，選最大（或最小）的
      { k: 'cmp', d: 2, n: 5, f: function (r, _, i) {
        var fam = H.pick(r, FAM), big = i % 2 === 0, xs = [], ds = {}, vs = {};
        for (var t = 0; t < 60 && xs.length < 4; t++) { var x = pfIn(r, fam[1]), k = x.join('/'); if (ds[x[1]] || vs[k]) continue; ds[x[1]] = 1; vs[k] = 1; xs.push(x); }
        if (xs.length < 4) return null;
        var ans = xs.reduce(function (m, x) { return H.cmp(x, m) === (big ? 1 : -1) ? x : m; }), L = lcdOf(xs);
        return H.Q('下面哪一個分數' + (big ? '最大' : '最小') + '？',
          '先通分成分母 ' + L + '：' + xs.map(function (x) { return at(x, L); }).join('，') + '。分母一樣比分子，' + to(ans, L) + ' ' + (big ? '最大' : '最小') + '，所以是 ' + fr(ans[0], ans[1]) + '。',
          H.mc(ans, xs.filter(function (x) { return x !== ans; })), { big: big });
      } },
      // d3 列出全部：哪些分數比某個分數大（或小）
      { k: 'order', d: 3, n: 4, f: function (r, _, i) {
        var fam = H.pick(r, FAM), ref = pfIn(r, fam[1]), big = i % 2 === 0, xs = [], vs = {};
        vs[ref.join('/')] = 1;
        for (var t = 0; t < 80 && xs.length < 5; t++) { var x = pfIn(r, fam[1]), k = x.join('/'); if (vs[k] || x[1] === ref[1]) continue; vs[k] = 1; xs.push(x); }
        if (xs.length < 5) return null;
        var ok = function (x) { return H.cmp(x, ref) === (big ? 1 : -1); }, yes = xs.filter(ok).length, L = lcdOf(xs.concat([ref]));
        if (yes < 2 || yes > 4) return null;
        return H.Q('下面哪些分數比 ' + fr(ref[0], ref[1]) + (big ? ' 大' : ' 小') + '？<b>全部選出來。</b>',
          '全部通分成分母 ' + L + '：' + at(ref, L) + '；' + xs.map(function (x) { return at(x, L); }).join('，') + '。分子比 ' + (ref[0] * L / ref[1]) + (big ? ' 大' : ' 小') + '的才選。',
          H.set(xs, ok), { ref: ref, big: big });
      } },
      // d3 生活情境：誰比較多（可能一樣多）
      { k: 'wcmp', d: 3, n: 4, f: function (r, _, i) {
        var fam = H.pick(r, FAM), x = pfIn(r, fam[1]), y, same = i % 4 === 1;
        if (same) { var m = H.ri(r, 2, 4), j = H.ri(r, 2, 4); x = pf(r, 2, 5); if (m === j) return null; y = [x[0] * j, x[1] * j]; x = [x[0] * m, x[1] * m]; }
        else { y = pfIn(r, fam[1]); if (y[1] === x[1] || H.eq(x, y)) return null; }
        var ppl = H.shuffle(['小明', '小華', '阿哲', '小美', '小安', '佳佳'], r), p = ppl[0], s = ppl[1];
        var ctx = H.pick(r, [['兩瓶一樣大的果汁', '瓶', '喝了', '喝得多'], ['兩條一樣長的跑道', '圈', '跑了', '跑得多'], ['兩個一樣大的披薩', '個', '吃了', '吃得多'], ['兩面一樣大的牆', '面牆', '油漆了', '油漆得多']]);
        var c = H.cmp(x, y), ans = c > 0 ? p : c < 0 ? s : '兩人一樣多', L = H.lcm(x[1], y[1]);
        return H.Q(ctx[0] + '，' + p + ctx[2] + ' ' + fr(x[0], x[1]) + ' ' + ctx[1] + '，' + s + ctx[2] + ' ' + fr(y[0], y[1]) + ' ' + ctx[1] + '。誰' + ctx[3] + '？',
          '分母不一樣也能比：通分成分母 ' + L + '，' + at(x, L) + '，' + at(y, L) + '。' + (c ? '分子比較大的比較多，是' + ans + '。' : '兩個一樣大，所以兩人一樣多。'),
          H.mc(ans, [p, s, '兩人一樣多', '沒辦法比較']), { x: x, y: y, p: p, s: s });
      } },
      // d3 大數字約分（用最大公因數一次約完）
      { k: 'gcdred', d: 3, n: 4, f: function (r) {
        var x = pf(r, 2, 11), g = H.pick(r, [6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 24]), N = x[0] * g, D = x[1] * g, ans = H.R(N, D);
        var p = [2, 3, 5, 7].filter(function (s) { return g % s === 0; })[0];   // g 最小的質因數：9、15、21 時分子分母不一定都是偶數
        if (D > 200 || N < 12) return null;
        return H.Q('把 ' + fr(N, D) + ' 約成最簡分數。',
          '找 ' + N + ' 和 ' + D + ' 的最大公因數：是 ' + g + '。分子分母同除以 ' + g + '：' + N + '÷' + g + '＝' + x[0] + '，' + D + '÷' + g + '＝' + x[1] + '，得 ' + F(ans) + '。只用小的公因數（例如 ' + p + '）約一次，還不是最簡分數。',
          H.num(ans, { form: 'f', simp: true, err: E(ans, [[H.R(N / g, D), '分子除了，分母也要除以同一個數。'], [H.R(D, N), '分子分母寫反了。']].concat(x[0] > 1 ? [[H.R(N - g, D - g), '約分是同時「除以」，不是減。']] : [])) }), { N: N, D: D });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
