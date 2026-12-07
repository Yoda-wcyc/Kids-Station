/* 五上 單元一 多位小數與加減（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a1.js。
   小數一律用「分子＋位數」整數表示（n÷10^k），不走浮點；題目裡的小數字串用 ds() 照位數寫（0.60 不會變 0.6）。 */
(function (MG) {
  'use strict';
  var H = MG.H;
  var P10 = [1, 10, 100, 1000];
  var PL = ['個位', '十分位', '百分位', '千分位'], UN = ['1', '0.1', '0.01', '0.001'], NO = ['', '一', '二', '三'];
  var NM = ['整數', '十分位（小數第一位）', '百分位（小數第二位）'];
  var D = function (x) { return H.fmt(x, 'dec'); };
  // 整數 n÷10^k 寫成剛好 k 位小數的字串
  function ds(n, k) { if (!k) return String(n); var s = String(n); while (s.length <= k) s = '0' + s; return s.slice(0, -k) + '.' + s.slice(-k); }
  // 剛好 k 位小數（最後一位不是 0）的數，回分子 n（數＝n÷10^k），lo ≤ 數 ＜ hi
  function rn(r, k, lo, hi) { var n; do { n = H.ri(r, lo * P10[k], hi * P10[k] - 1); } while (k && n % 10 === 0); return n; }
  // 有理數 → 幾個 0.001（題目裡的數都在三位小數以內）
  var thou = function (x) { return H.mul(x, 1000)[0]; };
  // t 個 0.001 四捨五入到小數第 p 位 → 分子（÷10^p）
  function rnd(t, p) { var u = P10[3 - p], q = Math.floor(t / u); return (t - q * u) * 2 >= u ? q + 1 : q; }
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 定位板圖：c＝[個位, 十分位, 百分位, 千分位] 各有幾個
  function board(c) {
    var b = '', x0 = 20, w = 100;
    for (var i = 0; i < 4; i++) {
      var x = x0 + i * w;
      b += '<rect x="' + x + '" y="10" width="' + w + '" height="34" fill="#d6ecff" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(x + w / 2, 33, PL[i], { fs: 15 });
      b += '<rect x="' + x + '" y="44" width="' + w + '" height="46" fill="#fff" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(x + w / 2, 74, c[i] + ' 個', { fs: 18 });
    }
    b += '<circle cx="' + (x0 + w) + '" cy="100" r="5" fill="#d9480f"/>' + H.txt(x0 + w, 120, '小數點', { fs: 12, c: '#d9480f' });
    return H.svg(440, 126, b, '定位板：' + c.map(function (x, i) { return PL[i] + ' ' + x + ' 個'; }).join('、'));
  }
  // 數線圖：st 到 en 平分成 10 小格，箭頭指在第 j 格
  function nl(st, en, j) {
    var x0 = 40, g = 42, y = 60, b = '<line x1="16" y1="' + y + '" x2="484" y2="' + y + '" stroke="' + H.INK + '" stroke-width="2"/><path d="M484 ' + y + ' l-10 -6 v12 z" fill="' + H.INK + '"/>';
    for (var t = 0; t <= 10; t++) { var x = x0 + t * g, L = t % 10 === 0 ? 10 : t === 5 ? 8 : 6; b += '<line x1="' + x + '" y1="' + (y - L) + '" x2="' + x + '" y2="' + (y + L) + '" stroke="' + H.INK + '" stroke-width="2"/>'; }
    b += H.txt(x0, y + 30, st, { fs: 15 }) + H.txt(x0 + 10 * g, y + 30, en, { fs: 15 });
    var ax = x0 + j * g;
    b += '<path d="M' + ax + ' ' + (y - 12) + ' l-7 -14 h14 z" fill="#d9480f"/>' + H.txt(ax, y - 32, '？', { fs: 16, c: '#d9480f' });
    return H.svg(500, 100, b, '數線：' + st + ' 到 ' + en + ' 平分成 10 小格，其中一個刻度上有箭頭');
  }

  MG.unit({
    id: 'g5a1', pending: '待課本核對',
    cards: [
      { t: '小數點右邊第三位是千分位；1 個 0.001 讀作「零點零零一」，1000 個 0.001 是 1。',
        ex: '3.475＝3 個 1、4 個 0.1、7 個 0.01、5 個 0.001。<br>7 在百分位，代表 <b>0.07</b>；5 在千分位，代表 <b>0.005</b>。',
        why: '把 0.01 再平分成 10 份，每份就是 0.001。每往右一位，單位就變成左邊那一位的十分之一。',
        svg: board([3, 4, 7, 5]) },
      { t: '化聚：小數可以看成「幾個 0.01」或「幾個 0.001」；超過 10 個就往左進一位。',
        ex: '2.36 是 <b>236</b> 個 0.01，也是 2360 個 0.001。<br>48 個 0.001 是 <b>0.048</b>（百分位沒有，要寫 0 占位）。<br>2 個 1 和 15 個 0.01：15 個 0.01＝0.15，合起來 <b>2.15</b>。',
        why: '1 是 100 個 0.01，2 就是 200 個；再加上 0.36 的 36 個，一共 236 個 0.01。' },
      { t: '比大小：先比整數部分；一樣的話，從十分位、百分位、千分位一位一位比。小數末尾補 0，大小不變。',
        ex: '0.8 和 0.759：補成 0.800 和 0.759，十分位 8 比 7 大，所以 <b>0.8 比較大</b>。<br>0.6＝0.60＝0.600，但 0.06 不一樣大。',
        why: '0.8 是 800 個 0.001，0.759 是 759 個 0.001，換成同一個單位就能直接比。' },
      { t: '多位小數加減：小數點對齊（同一位對同一位），位數不夠補 0，再像整數一樣算。',
        ex: '3.6＋0.457：寫成 3.600＋0.457＝<b>4.057</b>。<br>5－2.378：5 寫成 5.000，不夠減就向前一位借 1：5.000－2.378＝<b>2.622</b>。',
        why: '只有同一位才能相加減（0.1 跟 0.1 算、0.001 跟 0.001 算），小數點對齊就是讓同一位排在一起。' },
      { t: '四捨五入取概數：要取到哪一位，就看它的下一位；5 以上進 1，比 5 小就捨去。',
        ex: '3.476 取到百分位：看千分位是 6，進 1 → <b>3.48</b>。<br>3.476 取到十分位：看百分位是 7，進 1 → <b>3.5</b>。',
        why: '3.476 在 3.47 和 3.48 之間，中間點是 3.475，它比較靠近 3.48，所以取 3.48。' }
    ],
    gens: [
      // d1 某一位上的數字代表多少（選擇）
      { k: 'place', d: 1, n: 5, f: function (r, _, i) {
        var n = rn(r, 3, 1, 50), s = ds(n, 3), f3 = s.split('.')[1], pos = H.ri(r, 1, 3), dg = +f3.charAt(pos - 1);
        if (!dg) return null;
        var byDigit = i % 2 === 0;
        if (byDigit && s.split(String(dg)).length !== 2) return null;   // 這個數字只出現一次，才問得清楚
        var ans = H.R(dg, P10[pos]), wrong = [0, 1, 2, 3].filter(function (p) { return p !== pos; }).map(function (p) { return H.R(dg, P10[p]); }).concat([dg * 10, H.R(+f3.slice(0, pos), P10[pos])]);
        return H.Q(byDigit ? '在 ' + s + ' 裡，數字 ' + dg + ' 代表多少？' : s + ' 的' + PL[pos] + '（小數第' + NO[pos] + '位）上的數字代表多少？',
          s + ' 的' + PL[pos] + '是 ' + dg + '；' + PL[pos] + '的一個單位是 ' + UN[pos] + '，' + dg + ' 個 ' + UN[pos] + ' 是 ' + D(ans) + '。',
          H.mc(ans, wrong, D), { s: s, pos: pos });
      } },
      // d1 化聚：是幾個 0.01／0.001；反過來幾個 0.001 是多少
      { k: 'units', d: 1, n: 5, f: function (r, _, i) {
        var m = i % 3, ans, u;
        if (m === 0) {
          var k = H.ri(r, 2, 3), n = rn(r, k, 0, 30), s = ds(n, k); u = H.ri(r, k, 3); ans = H.mul(H.R(n, P10[k]), P10[u]);
          return H.Q(s + ' 是幾個 ' + UN[u] + '？',
            '1 裡面有 ' + P10[u] + ' 個 ' + UN[u] + '。用' + PL[u] + '當單位來數（小數點往右移 ' + u + ' 位）：' + s + ' 是 ' + D(ans) + ' 個 ' + UN[u] + '。',
            H.num(ans, { suf: '個', err: E(ans, [[H.div(ans, 10), UN[u] + ' 是' + PL[u] + '，要數到' + PL[u] + '那一位，你少數了一位。'], [H.mul(ans, 10), UN[u] + ' 是' + PL[u] + '，你多數了一位。']]) }), { m: 0, s: s, u: u });
        }
        u = m === 1 ? 3 : 2;
        var N = H.ri(r, 2, u === 3 ? 2999 : 999);
        if (N % 10 === 0) return null;
        ans = H.R(N, P10[u]);
        return H.Q(N + ' 個 ' + UN[u] + ' 是多少？',
          '10 個 ' + UN[u] + ' 進成 1 個 ' + UN[u - 1] + '。' + N + ' 個 ' + UN[u] + ' 的最後一位要落在' + PL[u] + '，不夠的位寫 0 占位：' + D(ans) + '。',
          H.num(ans, { err: E(ans, [[H.mul(ans, 10), '最後一位要在' + PL[u] + '（小數第' + NO[u] + '位），你的小數點點錯位置了。'], [H.div(ans, 10), '最後一位要在' + PL[u] + '，你多寫了一個 0 占位。']]) }), { m: m, N: N, u: u });
      } },
      // d1 看定位板寫出小數（看圖；奇數題有一位超過 10 個要進位）
      { k: 'board', d: 1, n: 4, f: function (r, _, i) {
        var c = [H.ri(r, 1, 9), H.ri(r, 0, 9), H.ri(r, 0, 9), H.ri(r, 1, 9)], p = 0;
        if (i % 2) { p = H.ri(r, 1, 3); c[p] = H.ri(r, 11, 35); } else if (c.indexOf(0) < 0) c[H.ri(r, 1, 2)] = 0;
        var ans = H.R(0), says = [], parts = [];
        c.forEach(function (x, j) { ans = H.add(ans, H.R(x, P10[j])); if (x) { says.push(x + ' 個 ' + UN[j]); parts.push(D(H.R(x, P10[j]))); } });
        var err = i % 2 ? [H.fromDec(c[0] + '.' + c.slice(1).join('')), '超過 10 個要進位：10 個 ' + UN[p] + ' 是 1 個 ' + UN[p - 1] + '，不能把兩個數字擠在同一位。']
          : [H.fromDec(c[0] + '.' + c.slice(1).filter(function (x) { return x; }).join('')), '沒有的那一位要寫 0 占位，不然後面的數字會跑到錯的位置。'];
        return H.Q('定位板上有 ' + says.join('、') + '，合起來是多少？',
          parts.join('＋') + '＝' + D(ans) + (i % 2 ? '；' + c[p] + ' 個 ' + UN[p] + '＝' + parts[says.indexOf(c[p] + ' 個 ' + UN[p])] + '，要進位。' : '；沒有的那一位寫 0 占位。'),
          H.num(ans, { err: E(ans, [err]) }), { c: c.slice() }, { svg: board(c) });
      } },
      // d1 哪一個數最大／最小（選擇；位數不同）
      { k: 'cmp', d: 1, n: 5, f: function (r, _, i) {
        var w = H.ri(r, 0, 9), a = H.ri(r, 1, 8), lens = H.shuffle([1, 2, 3, H.pick(r, [2, 3])], r), xs = [], seen = {};
        for (var t = 0; t < 4; t++) {
          var f = String(a + H.ri(r, 0, 1));
          for (var j = 1; j < lens[t]; j++) f += j === lens[t] - 1 ? H.ri(r, 1, 9) : H.ri(r, 0, 9);
          var s = w + '.' + f, key = thou(H.fromDec(s));
          if (seen[key]) return null; seen[key] = 1; xs.push(s);
        }
        var big = i % 2 === 0, vals = xs.map(H.fromDec), ans = vals.slice().sort(function (x, y) { return big ? H.cmp(y, x) : H.cmp(x, y); })[0];
        return H.Q('下面哪一個數' + (big ? '最大' : '最小') + '？',
          '整數部分都是 ' + w + '，把小數補成三位再比（末尾補 0 大小不變）：' + vals.map(function (x) { return ds(thou(x), 3); }).join('、') + '，' + (big ? '最大' : '最小') + '的是 ' + D(ans) + '。',
          H.mc(ans, vals.filter(function (x) { return !H.eq(x, ans); }), D), { xs: xs, big: big });
      } },
      // d1 多位小數加法（位數不同，要對齊）
      { k: 'add', d: 1, n: 5, f: function (r, _, i) {
        var pa = H.ri(r, 1, 3), pb = i === 4 ? 0 : H.pick(r, [1, 2, 3].filter(function (p) { return p !== pa; })), na = rn(r, pa, 1, 30), nb = pb ? rn(r, pb, 0, 20) : H.ri(r, 2, 20);
        var a = H.R(na, P10[pa]), b = H.R(nb, P10[pb]), ans = H.add(a, b), mx = Math.max(pa, pb), sa = ds(na, pa), sb = ds(nb, pb);
        var x = i % 2 ? [sb, sa] : [sa, sb], pad = function (s) { return ds(thou(H.fromDec(s)) / P10[3 - mx], mx); };
        return H.Q(x[0] + '＋' + x[1] + '＝？',
          '小數點對齊，位數不夠補 0：' + pad(x[0]) + '＋' + pad(x[1]) + '＝' + ds(thou(ans) / P10[3 - mx], mx) + (ds(thou(ans) / P10[3 - mx], mx) === D(ans) ? '' : '＝' + D(ans)) + '。',
          H.num(ans, { err: E(ans, [[H.R(na + nb, P10[mx]), '要把小數點對齊（同一位對同一位），不是把最後一位對齊。']]) }), { a: x[0], b: x[1] });
      } },
      // d1 多位小數減法（要補 0、借位）
      { k: 'sub', d: 1, n: 5, f: function (r, _, i) {
        var pb = H.ri(r, 2, 3), nb = rn(r, pb, 1, 9), pa, na;
        if (i % 3 === 0) { pa = 0; na = H.ri(r, 2, 20); } else { pa = H.ri(r, 1, pb - 1); na = rn(r, pa, 1, 25); }
        var a = H.R(na, P10[pa]), b = H.R(nb, P10[pb]);
        if (H.cmp(a, b) <= 0) return null;
        var ans = H.sub(a, b), A = String(na * P10[pb - pa]), B = String(nb);
        while (B.length < A.length) B = '0' + B;
        var flip = ''; for (var j = 0; j < A.length; j++) flip += Math.abs(+A.charAt(j) - +B.charAt(j));   // 不借位、大的數字減小的
        var errs = [[H.R(+flip, P10[pb]), '不夠減要向前一位借 1 當 10，不能倒過來用大的數字減小的。']];
        if (na > nb) errs.push([H.R(na - nb, P10[pb]), '要把小數點對齊，位數不夠先補 0 再減。']);
        var sa = ds(na, pa), sb = ds(nb, pb);
        return H.Q(sa + '－' + sb + '＝？',
          '小數點對齊，' + sa + ' 補 0 寫成 ' + ds(+A, pb) + '，從最右邊一位一位減，不夠減就向前一位借 1：' + ds(+A, pb) + '－' + sb + '＝' + ds(thou(ans) / P10[3 - pb], pb) + (ds(thou(ans) / P10[3 - pb], pb) === D(ans) ? '' : '＝' + D(ans)) + '。',
          H.num(ans, { err: E(ans, errs) }), { a: sa, b: sb });
      } },
      // d2 數線上箭頭指的數（看圖）
      { k: 'nline', d: 2, n: 4, f: function (r, _, i) {
        var k = i % 2 ? 3 : 2, s0 = H.ri(r, k === 2 ? 1 : 101, k === 2 ? 99 : 999), j = H.ri(r, 1, 9);
        if (s0 % 10 === 0) return null;
        var lo = H.R(s0, P10[k - 1]), st = D(lo), en = D(H.R(s0 + 1, P10[k - 1])), ans = H.add(lo, H.R(j, P10[k]));
        return H.Q('數線上 ' + st + ' 到 ' + en + ' 之間平分成 10 小格，箭頭指的數是多少？',
          '一大段是 ' + UN[k - 1] + '，平分成 10 小格，每一小格是 ' + UN[k] + '。箭頭在 ' + st + ' 往右第 ' + j + ' 格：' + st + '＋' + j + ' 個 ' + UN[k] + '＝' + D(ans) + '。',
          H.num(ans, { err: E(ans, [[H.add(lo, H.R(j, P10[k - 1])), '每一小格是 ' + UN[k] + '，不是 ' + UN[k - 1] + '。'], [H.add(lo, H.R(j + 1, P10[k])), '從 ' + st + ' 開始往右數格子，起點那一條不算一格。']]) }),
          { st: st, j: j, k: k }, { svg: nl(st, en, j) });
      } },
      // d2 選出比某數大（或小）的全部
      { k: 'order', d: 2, n: 4, f: function (r, _, i) {
        var n = rn(r, 2, 1, 10), t = n * 10, big = i % 2 === 0, s = ds(n, 2), ip = +s.split('.')[0], d1 = +s.charAt(s.length - 2), d2 = +s.charAt(s.length - 1);
        var pool = [t + H.ri(r, 1, 9), t - H.ri(r, 1, 9), t + 10 * H.ri(r, 1, 4), t - 10 * H.ri(r, 1, 4), t + 100, t - 100,
          ip * 1000 + d1 * 100 + d2, ip * 1000 + d1 * 10 + d2, ip * 1000 + d2 * 100 + d1 * 10];   // 2.405、2.045、2.54 這種數字一樣、位置不同的
        var seen = {}, cand = [];
        H.shuffle(pool, r).forEach(function (x) { if (x > 0 && x !== t && !seen[x] && cand.length < 5) { seen[x] = 1; cand.push(H.R(x, 1000)); } });
        var T = H.R(n, 100), ok = function (x) { return H.cmp(x, T) === (big ? 1 : -1); }, yes = cand.filter(ok).length;
        if (cand.length < 5 || yes < 2 || yes > 4) return null;
        return H.Q('下面哪些數比 ' + s + (big ? ' 大' : ' 小') + '？<b>全部選出來。</b>',
          '補成三位小數再一位一位比：' + s + '＝' + ds(t, 3) + '；' + cand.map(function (x) { return ds(thou(x), 3); }).join('、') + '。比 ' + s + (big ? ' 大' : ' 小') + '的才選。',
          H.set(cand, ok, D), { T: s, xs: cand.map(D), big: big });
      } },
      // d2 哪一個數和它一樣大（末尾的 0）（選擇）
      { k: 'zero', d: 2, n: 4, f: function (r, _, i) {
        var k = H.ri(r, 1, 2), n = rn(r, k, 0, 10), xs = ds(n, k), ip = xs.split('.')[0], fp = xs.split('.')[1];
        var ans = xs + (k === 1 ? H.pick(r, ['0', '00']) : '0'), x = H.fromDec(xs);
        // 錯答都在三位小數以內；也放一個「末尾有 0」的錯答，不能只看有沒有 0 就猜
        var wr = k === 1 ? [ip + '.0' + fp, ip + '.00' + fp, ip + '.0' + fp + '0', String(parseInt(ip + fp, 10)) + '.0', ip + '.' + fp + '1']
          : [ip + '.0' + fp, ip + '.' + fp.charAt(0) + '0' + fp.charAt(1), String(parseInt(ip + fp.charAt(0), 10)) + '.' + fp.charAt(1) + '0', ip + '.' + fp + '1'];
        if (+ip) wr.push(ip + '0.' + fp);
        wr = H.shuffle(wr, r).filter(function (w) { return !H.eq(H.fromDec(w), x); });
        return H.Q(i % 2 ? '下面哪一個數等於 ' + xs + '？' : '下面哪一個數和 ' + xs + ' 一樣大？',
          '小數最後面的 0 可以補上、也可以去掉，大小不變：' + ans + '＝' + xs + '。在小數點後面「中間」加 0，數字的位置就變了（像 ' + ip + '.0' + fp + ' 就比 ' + xs + ' 小）。',
          H.mc(ans, wr, String), { x: xs });
      } },
      // d2 四捨五入到整數／十分位／百分位
      { k: 'round', d: 2, n: 5, f: function (r, _, i) {
        var p = i % 3, n = rn(r, 3, 0, 30), xs = ds(n, 3), y = rnd(n, p);
        if (n < 1000 && p === 0) return null;
        if (p && y % 10 === 0) return null;   // 避開 2.0、3.40 這種要不要寫 0 的答案
        var ans = H.R(y, P10[p]), nd = +xs.split('.')[1].charAt(p), errs = [[H.R(Math.floor(n / P10[3 - p]), P10[p]), '要看下一位（' + PL[p + 1] + '）：5 以上要進 1。']];
        if (p < 2) errs.push([H.R(rnd(n, p + 1), P10[p + 1]), '要取到' + PL[p] + '，答案只留到這一位，後面的不要。']);
        if (p > 0) errs.push([H.R(rnd(n, p - 1), P10[p - 1]), '取到' + PL[p] + '，答案要留到這一位，你少留了一位。']);
        if (nd < 5) errs.push([H.R(y + 1, P10[p]), '下一位比 5 小，要捨去，不用進 1。']);
        return H.Q('把 ' + xs + ' 四捨五入到' + NM[p] + '，大約是多少？',
          '取到' + PL[p] + '，看下一位（' + PL[p + 1] + '）是 ' + nd + '，' + (nd >= 5 ? '5 以上要進 1' : '比 5 小就捨去') + '：' + xs + ' 大約是 ' + ds(y, p) + '。',
          H.num(ans, { err: E(ans, errs) }), { x: xs, p: p });
      } },
      // d2 生活應用：兩步加減（公升、公尺、公斤）
      { k: 'life', d: 2, n: 5, f: function (r, _, i) {
        // 第 5 欄：A、B、C 的範圍 [下限, 上限)（書包、買肉用生活中合理的重量）
        var T = [
          ['水桶裡有 A 公升水，澆花用掉 B 公升，又裝進 C 公升，現在水桶裡有幾公升水？', '公升', 1, '又裝進', [5, 30, 0, 5, 0, 5]],
          ['一捆繩子長 A 公尺，剪下 B 公尺做跳繩，又剪下 C 公尺綁盆栽，還剩幾公尺？', '公尺', -1, '又剪下', [5, 30, 0, 5, 0, 5]],
          ['書包裡的課本重 A 公斤，放進一個 B 公斤的水壺後，又拿出 C 公斤的課本，書包裡的東西現在重幾公斤？', '公斤', -1, '拿出', [1, 5, 0.2, 1, 0.2, 1]],
          ['媽媽買了 A 公斤的豬肉和 B 公斤的雞肉，煮晚餐用掉 C 公斤，還剩幾公斤肉？', '公斤', -1, '用掉', [0.5, 3, 0.5, 3, 0.2, 1]]
        ], tp = i % 4, t = T[tp], s2 = tp < 2 ? -1 : 1, g = t[4];
        var pa = H.ri(r, 1, 3), pb = H.pick(r, [1, 2, 3].filter(function (p) { return p !== pa; })), pc = H.ri(r, 1, 3);
        var a = H.R(rn(r, pa, g[0], g[1]), P10[pa]), b = H.R(rn(r, pb, g[2], g[3]), P10[pb]), c = H.R(rn(r, pc, g[4], g[5]), P10[pc]);
        var s1 = s2 > 0 ? H.add(a, b) : H.sub(a, b), ans = t[2] > 0 ? H.add(s1, c) : H.sub(s1, c), alt = t[2] > 0 ? H.sub(s1, c) : H.add(s1, c);
        if (H.cmp(ans, 0) <= 0) return null;   // 繩子剪兩段可能不夠剪
        var q = t[0].replace('A', D(a)).replace('B', D(b)).replace('C', D(c));
        return H.Q(q,
          '先算 ' + D(a) + (s2 > 0 ? '＋' : '－') + D(b) + '＝' + D(s1) + '，再算 ' + D(s1) + (t[2] > 0 ? '＋' : '－') + D(c) + '＝' + D(ans) + '（' + t[1] + '）。小數點要對齊。',
          H.num(ans, { suf: t[1], err: E(ans, [[s1, '這只算了第一步，還有「' + t[3] + '」的部分。'], [alt, '「' + t[3] + '」要用' + (t[2] > 0 ? '加' : '減') + '的。']]) }),
          { tp: tp, a: D(a), b: D(b), c: D(c) });
      } },
      // d3 選出四捨五入後是某數的全部
      { k: 'rrange', d: 3, n: 4, f: function (r, _, i) {
        var p = i % 2 ? 2 : 1, n = rn(r, p, 1, 10), u = P10[3 - p], c = n * u, h = u / 2;
        var pool = [c - h, c + h, c - h - 1, c + h - 1, c + H.ri(r, -h, h - 1), c + H.ri(r, -h, h - 1), c + h + H.ri(r, 1, h), c - h - 1 - H.ri(r, 1, h), c];
        var seen = {}, cand = [];
        H.shuffle(pool, r).forEach(function (x) { if (x > 0 && !seen[x] && cand.length < 6) { seen[x] = 1; cand.push(H.R(x, 1000)); } });
        var ok = function (x) { return rnd(thou(x), p) === n; }, yes = cand.filter(ok).length;
        if (cand.length < 6 || yes < 2 || yes > 4) return null;
        var Ts = ds(n, p);
        return H.Q('下面哪些數四捨五入到' + NM[p] + '是 ' + Ts + '？<b>全部選出來。</b>',
          '每個數都看' + PL[p + 1] + '來決定進不進位：' + cand.map(function (x) { return D(x) + ' → ' + ds(rnd(thou(x), p), p); }).join('；') + '。四捨五入後是 ' + Ts + ' 的數，要大於或等於 ' + ds(c - h, 3) + '，而且比 ' + ds(c + h, 3) + ' 小。',
          H.set(cand, ok, D), { T: Ts, p: p, xs: cand.map(D) });
      } },
      // d3 生活應用：比多比少、還差多少、原來有多少（兩步）
      { k: 'gap', d: 3, n: 4, f: function (r, _, i) {
        var tp = i % 4, A, B, C, x, ans, q, why, errs;
        if (tp === 0) {
          var pB = H.ri(r, 2, 3);
          A = H.R(rn(r, 2, 2, 5), 100); B = H.R(rn(r, pB, 0, 1), P10[pB]);
          if (H.cmp(B, H.R(5, 100)) < 0) return null;   // 少跳不到 5 公分太瑣碎
          x = H.sub(A, B); ans = H.add(A, x);
          q = '哥哥跳遠跳了 ' + D(A) + ' 公尺，弟弟比哥哥少跳 ' + D(B) + ' 公尺。兩人合起來跳了幾公尺？';
          why = '先算弟弟：' + D(A) + '－' + D(B) + '＝' + D(x) + '（公尺）；兩人合起來：' + D(A) + '＋' + D(x) + '＝' + D(ans) + '（公尺）。';
          errs = [[x, '這是弟弟跳的，題目問兩人合起來。'], [H.add(H.add(A, A), B), '弟弟比哥哥「少」跳，弟弟要用減的。']];
        } else if (tp === 1) {
          var na = H.ri(r, 130, 175), nb = H.ri(r, 5, 29), nc = H.ri(r, 11, 45);
          if (na % 10 === 0 || nb % 10 === 0 || nc % 10 === 0) return null;
          A = H.R(na, 100); B = H.R(nb, 100); C = H.R(nc, 100); x = H.sub(A, B); ans = H.add(x, C);
          if (H.cmp(ans, H.R(145, 100)) < 0 || H.cmp(ans, H.R(178, 100)) > 0) return null;   // 媽媽身高要合理（1.45～1.78 公尺）
          q = '姊姊身高 ' + D(A) + ' 公尺，比妹妹高 ' + D(B) + ' 公尺；媽媽又比妹妹高 ' + D(C) + ' 公尺。媽媽身高幾公尺？';
          why = '先算妹妹：' + D(A) + '－' + D(B) + '＝' + D(x) + '（公尺）；媽媽：' + D(x) + '＋' + D(C) + '＝' + D(ans) + '（公尺）。';
          errs = [[H.add(H.add(A, B), C), '姊姊比妹妹高，所以妹妹比姊姊矮，要用減的。'], [x, '這是妹妹的身高，還要加上媽媽比妹妹高的部分。']];
        } else if (tp === 2) {
          var G = H.ri(r, 5, 12), pa = H.ri(r, 1, 3), pb = H.pick(r, [1, 2, 3].filter(function (p) { return p !== pa; }));
          A = H.R(rn(r, pa, 1, 4), P10[pa]); B = H.R(rn(r, pb, 1, 4), P10[pb]); x = H.add(A, B); ans = H.sub(G, x);
          if (H.cmp(ans, 0) <= 0) return null;
          C = H.R(G);
          q = '健走的目標是 ' + G + ' 公里。上午走了 ' + D(A) + ' 公里，下午走了 ' + D(B) + ' 公里，還差幾公里才達到目標？';
          why = '已經走了 ' + D(A) + '＋' + D(B) + '＝' + D(x) + '（公里）；還差 ' + G + '－' + D(x) + '＝' + D(ans) + '（公里）。';
          errs = [[H.sub(G, A), '下午走的也要扣掉。'], [x, '這是已經走的，題目問還差多少。']];
        } else {
          var pJ = H.ri(r, 1, 2);
          A = H.R(rn(r, 3, 0, 1), 1000); B = H.R(rn(r, pJ, 0, 1), P10[pJ]);
          if (H.cmp(A, H.R(1, 10)) < 0) return null;   // 倒給弟弟至少 0.1 公升，不要出 0.004 公升這種
          C = H.R(rn(r, 2, 0, 2), 100); x = H.add(A, B); ans = H.add(x, C);
          q = '一瓶果汁倒給弟弟 ' + D(A) + ' 公升、倒給妹妹 ' + D(B) + ' 公升後，還剩 ' + D(C) + ' 公升。這瓶果汁原來有幾公升？';
          why = '倒出去的：' + D(A) + '＋' + D(B) + '＝' + D(x) + '（公升）；原來的＝倒出去的＋剩下的：' + D(x) + '＋' + D(C) + '＝' + D(ans) + '（公升）。';
          errs = [[x, '這是倒出去的，原來的還要加上剩下的。']];
          if (H.cmp(C, x) > 0) errs.push([H.sub(C, x), '倒出去以後才剩這些，原來的要用加的。']);
        }
        var unit = tp === 2 ? '公里' : tp === 3 ? '公升' : '公尺';
        return H.Q(q, why, H.num(ans, { suf: unit, err: E(ans, errs) }), { tp: tp, a: D(A), b: D(B), c: C ? D(C) : null });
      } },
      // d3 四捨五入後是某數，原來的三位小數最大／最小可能是多少
      { k: 'maxmin', d: 3, n: 4, f: function (r, _, i) {
        var mode = i % 3, p = mode === 0 ? 1 : 2, mx = mode !== 2, n = rn(r, p, 1, 10), u = P10[3 - p], c = n * u, h = u / 2, Ts = ds(n, p);
        var t = mx ? c + h - 1 : c - h, ans = H.R(t, 1000), errs, why;
        if (mx) {
          why = '要捨去才會留下 ' + Ts + '，所以' + PL[p + 1] + '最大只能是 4（是 5 就進位了）' + (p === 1 ? '，千分位最大是 9' : '') + '：最大是 ' + ds(t, 3) + '。';
          errs = [[H.R(c + h, 1000), '這個數的' + PL[p + 1] + '是 5，四捨五入會進位，就不是 ' + Ts + ' 了。'], [H.R(c + h - (p === 1 ? 10 : 1) , 1000), '還可以再大一點：' + (p === 1 ? '千分位可以到 9。' : '想想千分位最大可以是幾。')], [H.R(c, 1000), '還可以再大一點：比 ' + Ts + ' 大一點點的數，捨去後也是 ' + Ts + '。']];
        } else {
          why = '比 ' + Ts + ' 小的數要進位才會變成 ' + Ts + '：從 ' + ds(n - 1, p) + ' 開始，千分位至少要是 5 才會進 1，所以最小是 ' + ds(t, 3) + '。';
          errs = [[H.R(c - h + 1, 1000), '還可以再小一點：千分位是 5 就會進位了。'], [H.R(c - h - 1, 1000), '這個數的千分位比 5 小，會捨去，變成 ' + ds(n - 1, p) + '。'], [H.R(c, 1000), '還可以再小：比 ' + Ts + ' 小一點的數，進位後也會是 ' + Ts + '。']];
        }
        return H.Q('一個三位小數四捨五入到' + NM[p] + '是 ' + Ts + '，這個數最' + (mx ? '大' : '小') + '可能是多少？',
          why, H.num(ans, { err: E(ans, errs) }), { T: Ts, p: p, mx: mx });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
