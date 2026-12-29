/* 五上 單元六 異分母分數的加減（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a6.js。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, fr = H.fr;
  var M = function (r) { return H.fmt(r, 'mixed'); };
  var SIMP = '（用最簡分數或帶分數表示）', MIX = '（用最簡的帶分數表示）';
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 分母 d 的真分數（分子跟 d 互質，所以已經是最簡分數，分母就是 d）
  function pr(r, d) { var cs = []; for (var k = 1; k < d; k++) if (H.gcd(k, d) === 1) cs.push(k); return H.R(H.pick(r, cs), d); }
  // 有公因數、但不是倍數關係的分母
  var SHARE = [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [4, 10], [6, 10], [8, 10]];
  // 兩個不一樣的分母：t 0＝一個是另一個的倍數、1＝有公因數但不是倍數、2＝互質（相乘 ≤ 45）；順序隨機
  function dens(r, t) {
    var p = null;
    if (t === 0) { var b = H.ri(r, 2, 6); p = [b, b * H.ri(r, 2, Math.floor(12 / b))]; }
    else if (t === 1) p = H.pick(r, SHARE).slice();
    else for (var k = 0; k < 60 && !p; k++) { var x = H.ri(r, 2, 9), y = H.ri(r, 2, 9); if (x !== y && H.gcd(x, y) === 1 && x * y <= 45) p = [x, y]; }
    if (!p) p = [3, 4];
    return H.ri(r, 0, 1) ? p : [p[1], p[0]];
  }
  // 兩個分母不一樣的真分數
  function two(r, t) { var p = dens(r, t); return [pr(r, p[0]), pr(r, p[1])]; }
  var whole = function (x) { return Math.floor(x[0] / x[1]); };
  // 通分後的分子
  var up = function (x, L) { return x[0] * L / x[1]; };
  // 兩個真分數加減的完整算法（通分 → 分子加減 → 約分 → 化成帶分數）
  function steps(x, y, op) {
    var L = H.lcm(x[1], y[1]), a = up(x, L), c = up(y, L), s = op === '＋' ? a + c : a - c, ans = H.R(s, L);
    var t = '分母 ' + x[1] + ' 和 ' + y[1] + ' 的最小公分母是 ' + L + '，先通分，再把分子' + (op === '＋' ? '相加' : '相減') + '：' + F(x) + op + F(y) + '＝' + fr(a, L) + op + fr(c, L) + '＝' + fr(s, L);
    if (H.gcd(s, L) !== 1) t += '＝' + F(ans);
    if (ans[1] !== 1 && ans[0] > ans[1]) t += '＝' + M(ans);
    return t + '。';
  }
  // 沒通分、分子直接照算（常見錯）
  function U0(xs, ops, L) { var n = xs[0][0]; ops.forEach(function (o, j) { n += (o === '＋' ? 1 : -1) * xs[j + 1][0]; }); return n; }
  var val = function (e) { return e.op === '＋' ? H.add(e.x, e.y) : H.sub(e.x, e.y); };
  var show = function (e) { return F(e.x) + e.op + F(e.y); };
  // 一個加或減的算式（減法一定大減小）
  function expr(r, op) { var xy = two(r, H.ri(r, 0, 2)); if (op === '－' && H.cmp(xy[0], xy[1]) < 0) xy.reverse(); return { x: xy[0], y: xy[1], op: op }; }
  // 圖上的分數用「2 1/3」純文字
  var pt = function (x) { return M(x).replace(/\[\[(\d+)\/(\d+)\]\]/, ' $1/$2').trim(); };
  var dv = function (x) { return x[0] / x[1]; };   // 只給線段圖量長度用，不拿來算答案
  // 重點卡的圖：[[1/2]]＋[[1/3]] 都切成 6 份
  function strip() {
    var b = '', rows = [[3, 0, '1/2＝3/6'], [0, 2, '1/3＝2/6'], [3, 2, '合起來 5/6']];
    rows.forEach(function (w, j) {
      for (var i = 0; i < 6; i++) { var fill = i < w[0] ? '#7fb8f0' : i < w[0] + w[1] ? '#f08c00' : '#ffffff'; b += '<rect x="' + (20 + i * 40) + '" y="' + (10 + j * 44) + '" width="40" height="30" fill="' + fill + '" stroke="' + H.INK + '" stroke-width="1.5"/>'; }
      b += H.txt(270, 31 + j * 44, w[2], { a: 'start', fs: 15 });
    });
    return H.svg(400, 146, b, '二分之一加三分之一，都切成六份，合起來是六分之五');
  }
  // 帶分數 w 又 n/d（2026-12-29 補弱點 20 題用）
  function mx(w, n, d) { return H.R(w * d + n, d); }
  // 三角形三條線：上 5/6、左下 3/4、下中 1/2、右下 2/3；左邊中間甲、右邊中間乙
  function tri() {
    var P = [[160, 38, 5, 6], [100, 118, '甲'], [220, 118, '乙'], [40, 198, 3, 4], [160, 198, 1, 2], [280, 198, 2, 3]], b = '<path d="M160 38L40 198H280Z" fill="none" stroke="' + H.INK + '" stroke-width="2"/>';
    P.forEach(function (p) {
      var x = p[0], y = p[1], u = p.length === 3;
      b += '<circle cx="' + x + '" cy="' + y + '" r="30" fill="' + (u ? '#ffffff' : '#ffd166') + '" stroke="' + H.INK + '" stroke-width="2"' + (u ? ' stroke-dasharray="5 4"' : '') + '/>';
      b += u ? H.txt(x, y + 7, p[2], { fs: 18 }) : H.txt(x, y - 5, p[2], { fs: 18 }) + '<path d="M' + (x - 11) + ' ' + y + 'h22" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(x, y + 19, p[3], { fs: 18 });
    });
    return H.svg(320, 236, b, '三角形三條線：最上面六分之五，下面由左到右四分之三、二分之一、三分之二；左邊中間是甲，右邊中間是乙');
  }
  var NAMES = ['小明', '小美', '阿哲', '小芸', '小華', '阿凱', '小婷', '小宇'];
  // 一步應用的情境：{x}{y} 換成分數
  var JOIN = [['媽媽做蛋糕用了 {x} 公斤麵粉，做餅乾用了 {y} 公斤麵粉，一共用了幾公斤麵粉？', '公斤'],
    ['早上澆花用了 {x} 公升的水，傍晚又用了 {y} 公升，今天澆花一共用了幾公升的水？', '公升'],
    ['{n}上午走了 {x} 公里，下午走了 {y} 公里，這一天一共走了幾公里？', '公里'],
    ['做一個風箏用了 {x} 公尺的紅繩子和 {y} 公尺的藍繩子，一共用了幾公尺的繩子？', '公尺']];
  var LEFT = [['一瓶果汁有 {x} 公升，倒出 {y} 公升給客人喝，瓶子裡還剩幾公升？', '公升'],
    ['一袋米有 {x} 公斤，煮飯用掉 {y} 公斤，還剩幾公斤？', '公斤'],
    ['{n}有一條 {x} 公尺長的緞帶，包禮物剪掉 {y} 公尺，還剩幾公尺？', '公尺'],
    ['一桶油有 {x} 公升，炒菜用掉 {y} 公升，還剩幾公升？', '公升']];
  var REST = [['一個披薩，哥哥吃了 {x} 個，妹妹吃了 {y} 個，還剩幾分之幾個？', '個'],
    ['一塊菜園，其中 {x} 種高麗菜，{y} 種玉米，其他的地種花。種花的地占整塊菜園的幾分之幾？', ''],
    ['一本故事書，{n}第一天看了全書的 {x}，第二天看了全書的 {y}，還剩全書的幾分之幾沒看？', ''],
    ['一盒巧克力，{n}送給同學全盒的 {x}，自己吃了全盒的 {y}，還剩全盒的幾分之幾？', '']];
  function fill(s, n, x, y) { return s.split('{n}').join(n).split('{x}').join(x).split('{y}').join(y); }

  MG.unit({
    id: 'g5a6', pending: '待課本核對',
    cards: [
      { t: '分母不一樣的分數相加：先通分成同分母，再把分子相加。',
        ex: '[[1/2]]＋[[1/3]]：2 和 3 的最小公分母是 6 → [[3/6]]＋[[2/6]]＝<b>[[5/6]]</b>。',
        why: '分母不一樣，每一份的大小就不一樣，不能直接加。都切成 6 等份以後，一份一樣大，才能數一共有幾份。分子加分子、分母加分母是錯的：[[1/2]]＋[[1/2]] 會變成 [[2/4]]，兩個半個加起來怎麼可能還是半個？',
        svg: strip() },
      { t: '分母不一樣的分數相減：一樣先通分，再把分子相減，最後約到最簡。',
        ex: '[[5/6]]－[[1/4]]：6 和 4 的最小公分母是 12 → [[10/12]]－[[3/12]]＝<b>[[7/12]]</b>。',
        why: '通分時分母乘幾倍，分子也要乘一樣的倍數，分數才會一樣大。用兩個分母相乘（24）當公分母也可以，只是數字比較大，算完要記得約分。' },
      { t: '帶分數相加：整數加整數、分數加分數；分數部分超過 1 就要進位。',
        ex: '2[[3/4]]＋1[[1/2]]：整數 2＋1＝3；分數 [[3/4]]＋[[2/4]]＝[[5/4]]＝1[[1/4]]；合起來 3＋1[[1/4]]＝<b>4[[1/4]]</b>。',
        why: '[[5/4]] 已經比 1 多了，多出來的 1 要搬到整數部分，分數部分才會比 1 小，才是帶分數。' },
      { t: '帶分數相減：分數部分不夠減，就向整數借 1。',
        ex: '4[[1/3]]－1[[3/4]]：通分成 4[[4/12]]－1[[9/12]]；[[4/12]] 不夠減 [[9/12]]，借 1 變成 3[[16/12]]，3[[16/12]]－1[[9/12]]＝<b>2[[7/12]]</b>。',
        why: '借來的 1＝[[12/12]]，加到 [[4/12]] 變成 [[16/12]]，整數 4 變 3。不能倒過來用 [[9/12]]－[[4/12]]，那樣是減錯方向。' },
      { t: '應用題：合起來、一共用加法；用掉、剩下、相差用減法；全部當作 1。',
        ex: '一個蛋糕，哥哥吃 [[1/3]] 個、妹妹吃 [[1/4]] 個，還剩 1－[[1/3]]－[[1/4]]＝[[12/12]]－[[4/12]]－[[3/12]]＝<b>[[5/12]]</b> 個。',
        why: '先想清楚題目問的是「合起來」還是「剩下、差多少」，再列算式。畫線段圖把全部和每一段標出來，最不會弄錯。' }
    ],
    gens: [
      // d1 真分數＋真分數（分母倍數、有公因數、互質輪流）
      { k: 'add', d: 1, n: 6, f: function (r, _, i) {
        var xy = two(r, i % 3), x = xy[0], y = xy[1], L = H.lcm(x[1], y[1]), ans = H.add(x, y);
        return H.Q(F(x) + '＋' + F(y) + '＝？' + SIMP, steps(x, y, '＋'),
          H.num(ans, { form: 'f', simp: true, err: E(ans, [[H.R(x[0] + y[0], x[1] + y[1]), '分母不一樣不能分子加分子、分母加分母，要先通分。'], [H.R(x[0] + y[0], L), '通分時分母變大了，分子也要乘一樣的倍數。']]) }), { x: x, y: y });
      } },
      // d1 真分數－真分數（大減小）
      { k: 'sub', d: 1, n: 6, f: function (r, _, i) {
        var e = expr(r, '－'), x = e.x, y = e.y, L = H.lcm(x[1], y[1]), ans = H.sub(x, y), err = [[H.add(x, y), '題目是減，不是加。']];
        if (x[0] > y[0] && x[1] > y[1]) err.push([H.R(x[0] - y[0], x[1] - y[1]), '分母不一樣不能分子減分子、分母減分母，要先通分。']);
        if (x[0] > y[0]) err.push([H.R(x[0] - y[0], L), '通分時分母變大了，分子也要乘一樣的倍數。']);
        return H.Q(F(x) + '－' + F(y) + '＝？' + SIMP, steps(x, y, '－'),
          H.num(ans, { form: 'f', simp: true, err: E(ans, err) }), { x: x, y: y });
      } },
      // d1 選出正確的和或差（選擇；錯答＝分子加分子分母加分母、沒通分子…）
      { k: 'pick', d: 1, n: 4, f: function (r, _, i) {
        var op = i % 2 ? '－' : '＋', e = expr(r, op), x = e.x, y = e.y, L = H.lcm(x[1], y[1]), ans = val(e), w = [];
        var nn = op === '＋' ? x[0] + y[0] : x[0] - y[0], dd = op === '＋' ? x[1] + y[1] : x[1] - y[1];
        if (nn > 0 && dd > 0) w.push(H.R(nn, dd));
        if (nn > 0) w.push(H.R(nn, L));
        w.push(op === '＋' ? (H.cmp(x, y) > 0 ? H.sub(x, y) : H.sub(y, x)) : H.add(x, y));   // 加減弄反
        w.push(H.add(ans, H.R(1, L)));
        if (H.cmp(ans, H.R(1, L)) > 0) w.push(H.sub(ans, H.R(1, L)));
        return H.Q('下面哪一個是 ' + show(e) + ' 的答案？', steps(x, y, op), H.mc(ans, w, M), { e: e });
      } },
      // d1 通分的最小公分母
      { k: 'lcd', d: 1, n: 4, f: function (r, _, i) {
        var xy = two(r, i % 4 === 3 ? 2 : 1), x = xy[0], y = xy[1], b = x[1], d = y[1], L = H.lcm(b, d);
        return H.Q(F(x) + ' 和 ' + F(y) + ' 要通分，最小公分母是多少？',
          '最小公分母就是兩個分母的最小公倍數。' + Math.max(b, d) + ' 的倍數：' + [1, 2, 3, 4, 5, 6].map(function (k) { return Math.max(b, d) * k; }).filter(function (m) { return m <= L; }).join('、') + '……，第一個也是 ' + Math.min(b, d) + ' 的倍數的是 ' + L + '。',
          H.num(L, { err: E(L, [[b * d, '兩個分母相乘也是公分母，但不一定最小；要找兩個分母最小的公倍數。'], [Math.max(b, d), '這個數不是 ' + Math.min(b, d) + ' 的倍數，不能當公分母。'], [H.gcd(b, d), '這是最大公因數；公分母要找公倍數。']]) }), { x: x, y: y });
      } },
      // d1 通分：填兩個新分子（兩格）
      { k: 'conv', d: 1, n: 5, f: function (r, _, i) {
        var xy = two(r, i % 3), x = xy[0], y = xy[1], L = H.lcm(x[1], y[1]), A = up(x, L), B = up(y, L);
        var err = [[x[0], '分母乘了幾倍，分子也要乘一樣的倍數。'], [y[0], '分母乘了幾倍，分子也要乘一樣的倍數。']].filter(function (e) { return e[0] !== A && e[0] !== B; });
        return H.Q('用最小公分母 ' + L + ' 把 ' + F(x) + ' 和 ' + F(y) + ' 通分：' + F(x) + '＝' + fr('甲', L) + '，' + F(y) + '＝' + fr('乙', L) + '。甲、乙各是多少？',
          (x[1] === L ? F(x) + ' 的分母已經是 ' + L + '，不用變' : x[1] + '×' + L / x[1] + '＝' + L + '，分子也乘 ' + L / x[1] + '：' + x[0] + '×' + L / x[1] + '＝' + A) + '；' +
          (y[1] === L ? F(y) + ' 的分母已經是 ' + L + '，不用變' : y[1] + '×' + L / y[1] + '＝' + L + '，分子也乘 ' + L / y[1] + '：' + y[0] + '×' + L / y[1] + '＝' + B) + '。所以甲＝' + A + '，乙＝' + B + '。',
          H.nums([A, B], ['（甲）', '（乙）'], { err: err }), { x: x, y: y });
      } },
      // d2 帶分數＋帶分數（分數部分要進位）
      { k: 'madd', d: 2, n: 5, f: function (r, _, i) {
        var xy = two(r, i % 3), p = xy[0], q = xy[1];
        if (H.cmp(H.add(p, q), 1) <= 0) return null;   // 要進位
        var w1 = H.ri(r, 1, 5), w2 = H.ri(r, 1, 4), x = H.add(w1, p), y = H.add(w2, q), ans = H.add(x, y);
        if (ans[1] === 1) return null;
        var L = H.lcm(p[1], q[1]), a = up(p, L), c = up(q, L), fs = H.R(a + c, L);
        return H.Q(M(x) + '＋' + M(y) + '＝？' + MIX,
          '整數加整數：' + w1 + '＋' + w2 + '＝' + (w1 + w2) + '；分數加分數，先通分：' + F(p) + '＋' + F(q) + '＝' + fr(a, L) + '＋' + fr(c, L) + '＝' + fr(a + c, L) + '＝' + M(fs) + '。分數部分比 1 大，要進位：' + (w1 + w2) + '＋' + M(fs) + '＝' + M(ans) + '。',
          H.num(ans, { form: 'f', simp: true, mixed: true, err: E(ans, [[H.sub(ans, 1), '分數部分加起來超過 1，要進位到整數部分（整數要再加 1）。'], [H.add(w1 + w2, H.R(p[0] + q[0], p[1] + q[1])), '分母不一樣不能分子加分子、分母加分母，要先通分。']]) }), { x: x, y: y });
      } },
      // d2 帶分數－帶分數（要借位；第 5 題是整數－帶分數）
      { k: 'msub', d: 2, n: 5, f: function (r, _, i) {
        var x, y, ans, why, err;
        if (i % 5 === 4) {
          var W = H.ri(r, 3, 8), q0 = pr(r, H.ri(r, 2, 12)), v2 = H.ri(r, 1, W - 2);
          x = H.R(W); y = H.add(v2, q0); ans = H.sub(x, y);
          why = '整數不能直接減分數，先從 ' + W + ' 借 1：' + W + '＝' + (W - 1) + fr(q0[1], q0[1]) + '。' + (W - 1) + fr(q0[1], q0[1]) + '－' + M(y) + '＝' + (W - 1 - v2) + fr(q0[1] - q0[0], q0[1]) + '。';
          err = [[H.add(W - v2, q0), '不能把分數直接搬下來，要從整數借 1 來減。'], [H.add(ans, 1), '借了 1 給分數部分，整數部分要少 1。']];
        } else {
          var xy = two(r, i % 3), p = xy[0], q = xy[1];
          if (H.cmp(p, q) > 0) { p = xy[1]; q = xy[0]; }   // 被減數的分數部分比較小 → 要借位
          var w1 = H.ri(r, 3, 7), w2 = H.ri(r, 1, w1 - 2), L = H.lcm(p[1], q[1]), a = up(p, L), c = up(q, L);
          x = H.add(w1, p); y = H.add(w2, q); ans = H.sub(x, y);
          why = '先通分：' + M(x) + '－' + M(y) + '＝' + w1 + fr(a, L) + '－' + w2 + fr(c, L) + '。' + fr(a, L) + ' 不夠減 ' + fr(c, L) + '，向整數借 1（1＝' + fr(L, L) + '）：' + w1 + fr(a, L) + '＝' + (w1 - 1) + fr(a + L, L) + '。' +
            (w1 - 1) + fr(a + L, L) + '－' + w2 + fr(c, L) + '＝' + (w1 - 1 - w2) + fr(a + L - c, L) + (H.gcd(a + L - c, L) !== 1 ? '＝' + M(ans) : '') + '。';
          err = [[H.add(w1 - w2, H.sub(q, p)), '分數部分不夠減時，不能倒過來大減小，要向整數借 1。'], [H.add(ans, 1), '借了 1 給分數部分，整數部分要少 1。']];
        }
        return H.Q(M(x) + '－' + M(y) + '＝？' + MIX, why, H.num(ans, { form: 'f', simp: true, mixed: true, err: E(ans, err) }), { x: x, y: y });
      } },
      // d2 一步應用（合起來、用掉、全部當作 1 求剩下）
      { k: 'life', d: 2, n: 5, f: function (r, _, i) {
        var t = i % 3, n = H.pick(r, NAMES), xy, x, y, ans, c, q, why, err;
        if (t === 0) {
          xy = two(r, H.ri(r, 0, 2)); x = xy[0]; y = xy[1]; ans = H.add(x, y); c = H.pick(r, JOIN);
          q = fill(c[0], n, F(x), F(y)); why = '「一共」是合起來，用加法：' + steps(x, y, '＋');
          err = [[H.cmp(x, y) > 0 ? H.sub(x, y) : H.sub(y, x), '「一共」是合起來，要用加法。']];
        } else if (t === 1) {
          xy = two(r, H.ri(r, 0, 2)); x = H.add(H.ri(r, 1, 3), xy[0]); y = xy[1]; ans = H.sub(x, y); c = H.pick(r, LEFT);
          q = fill(c[0], n, M(x), F(y));
          var L = H.lcm(x[1], y[1]);
          why = '「還剩」是從全部拿掉一部分，用減法：' + M(x) + '－' + F(y) + '＝' + F(x) + '－' + F(y) + '＝' + fr(up(x, L), L) + '－' + fr(up(y, L), L) + '＝' + fr(up(x, L) - up(y, L), L) + (H.gcd(up(x, L) - up(y, L), L) !== 1 ? '＝' + F(ans) : '') + (ans[0] > ans[1] && ans[1] !== 1 ? '＝' + M(ans) : '') + '。';
          err = [[H.add(x, y), '用掉了要變少，是減法，不是加起來。']];
        } else {
          xy = two(r, H.ri(r, 0, 2)); x = xy[0]; y = xy[1]; ans = H.sub(H.sub(1, x), y); c = H.pick(r, REST);
          if (H.cmp(ans, 0) <= 0) return null;
          var L2 = H.lcm(x[1], y[1]), A = up(x, L2), B = up(y, L2);
          q = fill(c[0], n, F(x), F(y));
          why = '全部當作 1，把兩部分都減掉：1－' + F(x) + '－' + F(y) + '＝' + fr(L2, L2) + '－' + fr(A, L2) + '－' + fr(B, L2) + '＝' + fr(L2 - A - B, L2) + (H.gcd(L2 - A - B, L2) !== 1 ? '＝' + F(ans) : '') + '。';
          err = [[H.add(x, y), '這是兩部分合起來，題目問的是剩下的（全部是 1）。'], [H.sub(1, x), '還有另一部分也要減掉。']];
        }
        return H.Q(q + SIMP, why, H.num(ans, { form: 'f', simp: true, suf: c[1], err: E(ans, err) }), { t: t, x: x, y: y });
      } },
      // d2 □ 裡填多少（加減互逆）
      { k: 'miss', d: 2, n: 4, f: function (r, _, i) {
        var t = i % 3, e = expr(r, t === 0 ? '＋' : '－'), x, k, ans, q, why, err;
        if (t === 0) { x = e.x; k = val(e); ans = e.y; q = '□＋' + F(x) + '＝' + M(k); why = '□ 加上 ' + F(x) + ' 才等於 ' + M(k) + '，所以 □＝' + M(k) + '－' + F(x) + '＝' + F(ans) + '。'; err = [[H.add(k, x), '□ 加上 ' + pt(x) + ' 才等於右邊，□ 比右邊小，要用減法。']]; }
        else if (t === 1) { x = e.y; k = val(e); ans = e.x; q = '□－' + F(x) + '＝' + F(k); why = '□ 減掉 ' + F(x) + ' 剩下 ' + F(k) + '，所以 □＝' + F(k) + '＋' + F(x) + '＝' + M(ans) + '。'; err = [[k, '□ 減掉 ' + pt(x) + ' 以後才剩 ' + pt(k) + '，□ 比 ' + pt(k) + ' 大，要用加法。']]; if (H.cmp(k, x)) err.push([H.cmp(k, x) > 0 ? H.sub(k, x) : H.sub(x, k), '□ 減掉一些還剩 ' + pt(k) + '，□ 比 ' + pt(k) + ' 大，要用加法。']); }
        else { x = e.x; k = val(e); ans = e.y; q = F(x) + '－□＝' + F(k); why = F(x) + ' 減掉 □ 剩下 ' + F(k) + '，所以 □＝' + F(x) + '－' + F(k) + '＝' + F(ans) + '。'; err = [[H.add(x, k), '□ 是被拿掉的那一部分，要用 ' + pt(x) + ' 減掉剩下的。']]; }
        return H.Q(q + '，□ 裡要填多少？' + SIMP, why, H.num(ans, { form: 'f', simp: true, err: E(ans, err) }), { t: t, x: x, k: k });
      } },
      // d2 哪一個算式的答案最大／最小（選擇）
      { k: 'big', d: 2, n: 4, f: function (r, _, i) {
        var big = i % 2 === 0, cs = [], seen = {};
        for (var t = 0; t < 30 && cs.length < 4; t++) { var e = expr(r, H.pick(r, ['＋', '－'])), kv = JSON.stringify(val(e)); if (seen[kv]) continue; seen[kv] = 1; cs.push(e); }
        if (cs.length < 4) return null;
        var ans = cs.reduce(function (b, e) { return H.cmp(val(e), val(b)) === (big ? 1 : -1) ? e : b; });
        return H.Q('下面哪一個算式的答案最' + (big ? '大' : '小') + '？',
          '每一個都先通分再算：' + cs.map(function (e) { return show(e) + '＝' + M(val(e)); }).join('；') + '。最' + (big ? '大' : '小') + '的是 ' + show(ans) + '。',
          H.mc(ans, cs.filter(function (e) { return e !== ans; }), show), { big: big });
      } },
      // d3 三個分數連加減（由左往右）
      { k: 'three', d: 3, n: 4, f: function (r, _, i) {
        var base = H.pick(r, [[2, 3, 4, 6, 12], [2, 3, 4, 6, 8, 12], [2, 3, 6, 9], [2, 4, 5, 10], [2, 3, 5, 6, 10], [2, 3, 4, 6, 9, 12]]);
        var ds = H.shuffle(base, r).slice(0, 3), xs = ds.map(function (d) { return pr(r, d); }), ops = [['＋', '＋'], ['＋', '－'], ['－', '＋'], ['－', '－']][i % 4];
        if (ops[0] === '－') { xs.sort(function (a, b) { return H.cmp(b, a); }); ds = xs.map(function (x) { return x[1]; }); }   // 先減的話，最大的放第一個
        var s1 = ops[0] === '＋' ? H.add(xs[0], xs[1]) : H.sub(xs[0], xs[1]), ans = ops[1] === '＋' ? H.add(s1, xs[2]) : H.sub(s1, xs[2]);
        if (H.cmp(s1, 0) <= 0 || H.cmp(ans, 0) <= 0 || ans[1] === 1) return null;
        var L = H.lcm(H.lcm(ds[0], ds[1]), ds[2]), U = xs.map(function (x) { return up(x, L); }), N = ans[0] * L / ans[1];
        var err = [];
        if (ops[0] === '－' && ops[1] === '＋' && H.cmp(xs[0], H.add(xs[1], xs[2])) > 0) err.push([H.sub(xs[0], H.add(xs[1], xs[2])), '加減混在一起要由左往右算，不能先算後面的加法。']);
        if (ops[0] === '－' && ops[1] === '－') err.push([H.add(H.sub(xs[0], xs[1]), xs[2]), '後面也是減號，' + pt(xs[2]) + ' 也要減掉。']);
        if (ops[0] === '＋' && ops[1] === '－') err.push([H.add(s1, xs[2]), '最後是減號，' + pt(xs[2]) + ' 要減掉，不是加上。']);
        if (ops[0] === '－' && ops[1] === '＋') err.push([H.add(H.add(xs[0], xs[1]), xs[2]), '中間是減號，' + pt(xs[1]) + ' 要減掉，不是加上。']);
        var nn = U0(xs, ops, L);
        if (nn > 0) err.push([H.R(nn, L), '通分時分母變大了，分子也要乘一樣的倍數。']);
        if (ops[0] === '＋' && ops[1] === '＋') err.push([H.R(xs[0][0] + xs[1][0] + xs[2][0], ds[0] + ds[1] + ds[2]), '分母不一樣不能直接分子加分子、分母加分母，要先通分。']);
        return H.Q(F(xs[0]) + ops[0] + F(xs[1]) + ops[1] + F(xs[2]) + '＝？' + SIMP,
          '三個分數一起通分，' + ds.join('、') + ' 的最小公分母是 ' + L + '，再由左往右算：' + F(xs[0]) + ops[0] + F(xs[1]) + ops[1] + F(xs[2]) + '＝' + fr(U[0], L) + ops[0] + fr(U[1], L) + ops[1] + fr(U[2], L) + '＝' + fr(N, L) + (H.gcd(N, L) !== 1 ? '＝' + F(ans) : '') + (ans[0] > ans[1] ? '＝' + M(ans) : '') + '。',
          H.num(ans, { form: 'f', simp: true, err: E(ans, err) }), { xs: xs, ops: ops });
      } },
      // d3 兩步應用（比少再合起來、原來有多少、還差多少；有線段圖）
      { k: 'more', d: 3, n: 4, f: function (r, _, i) {
        var t = i % 3, n = H.pick(r, NAMES), xy = two(r, H.ri(r, 0, 2)), x, y, z, T, ans, q, why, err, svg = null, suf;
        if (t === 0) {
          x = H.add(H.ri(r, 1, 2), xy[0]); y = xy[1]; ans = H.sub(H.mul(x, 2), y); suf = '公升';
          if (ans[1] === 1) return null;
          var kid = H.pick(r, [['哥哥', '弟弟'], ['姊姊', '妹妹'], ['爸爸', '媽媽']]);
          q = kid[0] + '今天喝了 ' + M(x) + ' 公升的水，' + kid[1] + '比' + kid[0] + '少喝 ' + F(y) + ' 公升。兩人一共喝了幾公升的水？';
          why = '先算' + kid[1] + '：' + M(x) + '－' + F(y) + '＝' + M(H.sub(x, y)) + '（公升）；再合起來：' + M(x) + '＋' + M(H.sub(x, y)) + '＝' + M(ans) + '（公升）。';
          err = [[H.add(x, y), kid[1] + '是比' + kid[0] + '「少」，要先用減法算' + kid[1] + '喝多少。'], [H.sub(x, y), '這是' + kid[1] + '喝的，題目問兩人一共。']];
          svg = H.bars([{ name: kid[0], segs: [[dv(x), pt(x) + ' 公升']] }, { name: kid[1], segs: [[dv(H.sub(x, y)), '？', 'q'], [dv(y), '少 ' + pt(y), 'd']] }]);
        } else if (t === 1) {
          x = xy[0]; y = xy[1]; z = H.add(H.ri(r, 1, 4), pr(r, H.pick(r, [x[1], y[1]]))); ans = H.add(H.add(x, y), z); suf = '公升';   // 剩下的分母跟用掉的其中一個一樣 → 三數的最小公分母＝兩分母的（≤45）
          if (ans[1] === 1) return null;
          q = '一桶油，第一天用掉 ' + F(x) + ' 公升，第二天用掉 ' + F(y) + ' 公升，還剩 ' + M(z) + ' 公升。這桶油原來有幾公升？';
          why = '原來的＝用掉的＋剩下的：' + F(x) + '＋' + F(y) + '＝' + M(H.add(x, y)) + '（公升），' + M(H.add(x, y)) + '＋' + M(z) + '＝' + M(ans) + '（公升）。';
          err = [[H.add(x, y), '這是兩天用掉的，還要加上剩下的。']];
          if (H.cmp(z, H.add(x, y)) > 0) err.push([H.sub(H.sub(z, x), y), '剩下的是用掉以後的，原來的要把用掉的加回去。']);
        } else {
          T = H.R(H.ri(r, 2, 5)); x = xy[0]; y = xy[1]; ans = H.sub(H.sub(T, x), y); suf = '公里';
          q = n + '這週要跑 ' + T[0] + ' 公里，星期一跑了 ' + F(x) + ' 公里，星期二跑了 ' + F(y) + ' 公里，還差幾公里？';
          why = '先算已經跑的：' + steps(x, y, '＋').replace(/。$/, '') + '（公里）；還差 ' + T[0] + '－' + M(H.add(x, y)) + '＝' + M(ans) + '（公里）。';
          err = [[H.add(x, y), '這是已經跑的，還要用全部去減。'], [H.sub(T, x), '星期二跑的也要減掉。']];
          svg = H.bars([{ name: '全部', segs: [[dv(x), '星期一'], [dv(y), '星期二'], [dv(ans), '？', 'q']] }]);
        }
        return H.Q(q + SIMP, why, H.num(ans, { form: 'f', simp: true, suf: suf, err: E(ans, err) }), { t: t, x: x, y: y, z: z || null, T: T || null }, svg ? { svg: svg } : null);
      } },
      // d3 列出全部：和比 1 大／差比 [[1/2]] 小的算式
      { k: 'set', d: 3, n: 4, f: function (r, _, i) {
        var add = i % 2 === 0, T = add ? H.R(1) : H.R(1, 2), cs = [], seen = {};
        for (var t = 0; t < 40 && cs.length < 5; t++) { var e = expr(r, add ? '＋' : '－'), s = show(e); if (seen[s] || H.eq(val(e), T)) continue; seen[s] = 1; cs.push(e); }
        var ok = function (e) { return H.cmp(val(e), T) === (add ? 1 : -1); }, yes = cs.filter(ok).length;
        if (cs.length < 5 || yes < 2 || yes > 4) return null;
        return H.Q('下面哪些算式的答案' + (add ? '比 1 大' : '比 ' + F(T) + ' 小') + '？<b>全部選出來。</b>',
          '先通分再算：' + cs.map(function (e) { return show(e) + '＝' + M(val(e)); }).join('；') + '。' + (add ? '比 1 大' : '比 ' + F(T) + ' 小') + '的才選。',
          H.set(cs, ok, show), { add: add });
      } },
      // ---- 2026-12-29 補弱點 20 題（整數忘了減、借 1 換錯、加減看反、少做一步、每條線的和相等）：原創固定題；題號只能往後加 ----
      // d2 帶分數相減的常見錯：整數也要減、借 1 換成幾分之幾、減假分數
      { k: 'wsub', d: 2, n: 6, f: function (r, _, i) {
        var X = [[mx(8, 3, 5), mx(3, 1, 4)], [mx(5, 2, 3), H.R(2, 7)], null, [mx(7, 1, 6), mx(2, 3, 4)], [H.R(9), mx(4, 5, 8)], [mx(5, 1, 6), H.R(15, 8)]][i];
        if (!X) return H.Q('6[[4/15]] 向整數借 1，變成 5' + fr('□', 15) + '。□ 是多少？', '借來的 1 就是 [[15/15]]。15＋4＝19，所以 6[[4/15]]＝5[[19/15]]。',
          H.num(19, { err: [[14, '借來的 1 要換成 15 個 [[1/15]]，不是 10 個。'], [15, '原來的 4 個 [[1/15]] 還在，要加上去。'], [5, '借來的 1 等於 [[15/15]]，要加 15，不是加 1。']] }), { x: mx(6, 4, 15), w: 5, d: 15 });
        var x = X[0], y = X[1], ans = H.sub(x, y), plus = [H.add(x, y), '看一下符號：這題是減，不是加。'];
        var W = [
          ['通分：8[[12/20]]－3[[5/20]]。分數 12－5＝7，整數 8－3＝5，答案 5[[7/20]]。估一估：8 多減 3 多，大約是 5。', [[mx(8, 7, 20), '整數 8 還沒有減 3。'], [mx(5, 17, 20), '這題是減，分子要用 12－5。'], plus]],
          ['通分：5[[14/21]]－[[6/21]]。分子 14－6＝8，答案 5[[8/21]]。', [plus]], null,
          ['通分：7[[2/12]]－2[[9/12]]。2 不夠減 9，借 1：12＋2＝14，變成 6[[14/12]]－2[[9/12]]＝4[[5/12]]。', [[mx(5, 5, 12), '借走 1 以後，整數 7 要變成 6。'], [mx(5, 7, 12), '不可以倒過來用 9－2。2 不夠減 9，要向整數借 1。'], [5, '借來的 12 要加在前面那個數的分子：12＋2。後面的 9 不能動。'], plus]],
          ['先借 1：9＝8[[8/8]]。8[[8/8]]－4[[5/8]]＝4[[3/8]]。', [[mx(5, 5, 8), '[[5/8]] 是要減掉的，不能直接搬下來。'], [mx(5, 3, 8), '借走 1 以後，9 要變成 8。'], plus]],
          ['先把假分數換成帶分數：[[15/8]]＝1[[7/8]]。通分：5[[4/24]]－1[[21/24]]，借 1 變成 4[[28/24]]－1[[21/24]]＝3[[7/24]]。', [[mx(4, 7, 24), '整數部分再檢查：借走的 1，或 [[15/8]] 裡面的 1，有一個漏掉了。'], plus]]
        ][i];
        return H.Q((i === 5 ? M(x) + '－' + F(y) : M(x) + '－' + M(y)) + '＝？' + MIX, W[0], H.num(ans, { form: 'f', simp: true, mixed: true, err: W[1] }), { x: x, y: y });
      } },
      // d2 找出哪一步算錯、先估答案大約是多少（選擇）；v.st＝每一步的值
      { k: 'bug', d: 2, n: 4, f: function (r, _, i) {
        var STEP = ['①', '②', '③', '全部都對'], pick = function (a) { return H.mc(a, STEP.filter(function (s) { return s !== a; })); };
        return [
          function () { return H.Q('小樂算 9[[2/3]]－4[[1/5]]：<br>① ＝9[[10/15]]－4[[3/15]]<br>② ＝9[[7/15]]<br>哪裡錯了？', '通分是對的，分數 10－3＝7 也對，但是整數也要減：9－4＝5。正確答案是 5[[7/15]]。估一估：9 多減 4 多，不會是 9 多。',
            H.mc('② 整數忘了減', ['② 分子應該用加的', '① 通分算錯', '全部都對']), { x: mx(9, 2, 3), y: mx(4, 1, 5), got: mx(9, 7, 15), w: 4 }); },
          function () { return H.Q('小樂算 6[[1/4]]－2[[5/6]]：<br>① ＝6[[3/12]]－2[[10/12]]<br>② ＝5[[22/12]]－2[[10/12]]<br>③ ＝3[[12/12]]＝4<br>從哪一步開始錯？', '借來的 1 是 [[12/12]]，要加在原來的 3 上面：12＋3＝15。小樂加到後面的 10 去了，所以 ② 開始錯。正確是 5[[15/12]]－2[[10/12]]＝3[[5/12]]。',
            pick('②'), { op: '－', x: mx(6, 1, 4), y: mx(2, 5, 6), st: [H.sub(mx(6, 3, 12), mx(2, 10, 12)), H.sub(mx(5, 22, 12), mx(2, 10, 12)), H.R(4)] }); },
          function () { return H.Q('小樂算 2[[5/6]]＋[[3/8]]：<br>① ＝2[[40/48]]＋[[18/48]]<br>② ＝2[[58/48]]＝3[[10/48]]<br>③ ＝3[[5/14]]<br>從哪一步開始錯？', '48 是 6 和 8 的公倍數，可以用；②的進位也對。約分時 10÷2＝5、48÷2＝24，所以是 3[[5/24]]，③ 才錯。一開始用最小公分母 24，數字小，比較不會算錯。',
            pick('③'), { op: '＋', x: mx(2, 5, 6), y: H.R(3, 8), st: [H.add(mx(2, 40, 48), H.R(18, 48)), mx(3, 10, 48), mx(3, 5, 14)] }); },
          function () { return H.Q('先不要算。12[[1/3]]－5[[3/7]] 的答案最接近哪一個數？', '12 多減 5 多，大約是 7。算完如果得到 12 多，就知道整數忘了減；得到 17 多，就是把減看成加。', H.mc(7, [12, 18, 5]), { x: mx(12, 1, 3), y: mx(5, 3, 7), near: true }); }
        ][i]();
      } },
      // d3 讀題：先決定加還是減，再做完最後一步（比少再合起來、平分後合起來／相差、比較輕）
      { k: 'read', d: 3, n: 6, f: function (r, _, i) {
        var a, b, c, less = '是相差的量，不是比較少的那個的量。';
        var N = function (q, why, ans, suf, err, v) { return H.Q(q + SIMP, why, H.num(ans, { form: 'f', simp: true, suf: suf, err: err }), v); };
        if (i === 0) return H.Q('一包紅豆重 [[5/6]] 公斤，一包綠豆比一包紅豆輕 [[1/4]] 公斤。各買一包，一共重幾公斤？哪一個算式對？', '綠豆比較輕，所以綠豆是 [[5/6]]－[[1/4]]。題目問兩包一共，還要再加紅豆的 [[5/6]]。',
          H.mc('[[5/6]]＋（[[5/6]]－[[1/4]]）', ['[[5/6]]＋（[[5/6]]＋[[1/4]]）', '[[5/6]]＋[[1/4]]', '[[5/6]]－[[1/4]]']), { x: '[[5/6]]', y: '[[1/4]]' });
        if (i === 1) { a = H.R(7, 8); b = H.R(1, 6); c = H.sub(a, b); return N('一盒大餅乾重 [[7/8]] 公斤，一盒小餅乾比一盒大餅乾輕 [[1/6]] 公斤。各買一盒，一共重幾公斤？', '小餅乾：[[21/24]]－[[4/24]]＝[[17/24]]。一共：[[21/24]]＋[[17/24]]＝[[38/24]]＝1[[14/24]]＝1[[7/12]] 公斤。', H.add(a, c), '公斤',
          [[c, '這是一盒小餅乾的重量，還要加上大餅乾。'], [H.add(a, H.add(a, b)), '小餅乾比較輕，小餅乾要用減的。'], [H.add(a, b), '[[1/6]] ' + less]], { t: 0, x: a, y: b }); }
        if (i === 2) { a = H.R(7, 2); b = mx(1, 3, 5); c = H.sub(a, b); return N('大鍋可以裝 [[7/2]] 公升的湯，小鍋比大鍋少裝 1[[3/5]] 公升。兩個鍋子都裝滿，一共有幾公升的湯？', '第一步，小鍋：3[[5/10]]－1[[6/10]]＝2[[15/10]]－1[[6/10]]＝1[[9/10]]。第二步，兩鍋一共：3[[5/10]]＋1[[9/10]]＝4[[14/10]]＝5[[2/5]] 公升。', H.add(a, c), '公升',
          [[c, '這只是小鍋的湯。題目問兩個鍋子一共，還差一步。'], [H.add(a, b), '1[[3/5]] ' + less], [H.add(a, H.add(a, b)), '小鍋比較少，小鍋要用減的。']], { t: 0, x: a, y: b }); }
        if (i === 3) { a = H.R(9, 10); b = H.R(7, 6); return N('把 9 公升的果汁平分成 10 瓶，7 公升的牛奶平分成 6 瓶。一瓶果汁和一瓶牛奶共有幾公升？', '一瓶果汁 9÷10＝[[9/10]]，一瓶牛奶 7÷6＝[[7/6]]。「共有」用加：[[27/30]]＋[[35/30]]＝[[62/30]]＝2[[2/30]]＝2[[1/15]] 公升。', H.add(a, b), '公升',
          [[H.sub(b, a), '圈出「共有」：是合起來，要用加。'], [1, '要先分別算出一瓶有多少，再加起來。']], { t: 1, a: [9, 10], b: [7, 6] }); }
        if (i === 4) { a = H.R(5, 6); b = H.R(11, 8); return N('把 5 公斤的麵粉平分成 6 袋，11 公斤的糖平分成 8 袋。一袋糖比一袋麵粉重幾公斤？', '一袋麵粉 [[5/6]] 公斤，一袋糖 [[11/8]] 公斤。「比…重幾公斤」是問相差，用減：[[33/24]]－[[20/24]]＝[[13/24]] 公斤。', H.sub(b, a), '公斤',
          [[H.add(a, b), '圈出「比…重」：是問相差多少，要用減。']], { t: 2, a: [11, 8], b: [5, 6] }); }
        a = mx(5, 1, 4); b = H.R(17, 5); return N('一隻貓重 5[[1/4]] 公斤，一隻鸚鵡比貓輕 [[17/5]] 公斤。鸚鵡重幾公斤？', '[[17/5]]＝3[[2/5]]。5[[5/20]]－3[[8/20]]＝4[[25/20]]－3[[8/20]]＝1[[17/20]] 公斤。', H.sub(a, b), '公斤',
          [[H.add(a, b), '鸚鵡比較輕，要用減的。'], [mx(2, 17, 20), '借走 1 以後，整數 5 要變成 4。'], [mx(2, 3, 20), '5 不夠減 8，要向整數借 1，不能倒過來減。']], { t: 3, x: a, y: b });
      } },
      // d3 每一條直線三個數的和相等：先找三個數都知道的線
      { k: 'line', d: 3, n: 4, f: function (r, _, i) {
        var T = H.R(5, 6), A = H.R(3, 4), B = H.R(1, 2), C = H.R(2, 3), S = H.add(H.add(A, B), C), L = H.sub(H.sub(S, T), A), Rt = H.sub(H.sub(S, T), C);
        var N = function (q, why, ans, err, v, svg) { return H.Q(q + SIMP, why, H.num(ans, { form: 'f', simp: true, err: err }), v, svg ? { svg: svg } : null); };
        var hd = '圖上每一條直線的三個分數，加起來都一樣大。', v = { i: i, T: T, A: A, B: B, C: C }, sum = '最下面那條線三個數都知道：[[9/12]]＋[[6/12]]＋[[8/12]]＝[[23/12]]';
        if (i === 0) return N(hd + '每一條線的和是多少？', sum + '＝1[[11/12]]。', S, [[H.add(A, C), '中間的 [[1/2]] 也要加。']], v, tri());
        if (i === 1) return N(hd + '甲是多少？', sum + '。左邊那條線：甲＝[[23/12]]－[[10/12]]－[[9/12]]＝[[4/12]]＝[[1/3]]。', L, [[H.sub(S, T), '還要再減掉左下角的 [[3/4]]。'], [H.sub(S, A), '還要再減掉最上面的 [[5/6]]。'], [Rt, '這是乙。甲在左邊那條線上。']], v, tri());
        if (i === 2) return N(hd + '乙是多少？', sum + '。右邊那條線：乙＝[[23/12]]－[[10/12]]－[[8/12]]＝[[5/12]]。檢查：[[10/12]]＋[[5/12]]＋[[8/12]]＝[[23/12]]，對了。', Rt, [[H.sub(S, T), '還要再減掉右下角的 [[2/3]]。'], [H.sub(S, C), '還要再減掉最上面的 [[5/6]]。'], [L, '這是甲。乙在右邊那條線上。']], v, tri());
        return N('一條線上三個數的和是 4：1[[2/5]]、□、2[[1/4]]。□ 是多少？', '先把知道的兩個加起來：1[[8/20]]＋2[[5/20]]＝3[[13/20]]。再用 4 減：3[[20/20]]－3[[13/20]]＝[[7/20]]。檢查：三個數加起來要剛好是 4。', H.R(7, 20),
          [[mx(1, 7, 20), '把你的答案和另外兩個數加起來，會比 4 多 1。借走的 1 忘了減。'], [mx(3, 13, 20), '這是兩個數的和，還要用 4 去減。']], { i: 3, S: 4, x: mx(1, 2, 5), y: mx(2, 1, 4) });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
