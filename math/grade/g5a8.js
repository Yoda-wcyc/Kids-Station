/* 五上 單元八 整數四則運算（待課本核對）。重點與題目全部原創；答案由程式算，驗算在 test/mg-verify/g5a8.js。
   算式一律用 tokens 陣列出題（數字、'＋'、'－'、'×'、'÷'、'('、')'，最多一層括號），join('') 就是題目上的算式；
   驗算檔另外寫一個「直接讀字串」的遞迴求值器重算，不共用這裡的 calc()。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  // 錯答提示：去掉跟正解一樣的、重複的
  var E = function (ans, list) { var seen = {}; return list.filter(function (e) { var k = JSON.stringify(H.R(e[0])); if (H.eq(e[0], ans) || seen[k]) return false; seen[k] = 1; return true; }); };
  // 一個運算；bad＝這次求值有沒有出現「不是整數或小於 0」的中間結果
  var bad = 0;
  function op(x, o, y) {
    var z = o === '＋' ? H.add(x, y) : o === '－' ? H.sub(x, y) : o === '×' ? H.mul(x, y) : H.div(x, y);
    if (z[1] !== 1 || z[0] < 0) bad = 1;
    return z;
  }
  // 算式求值：括號裡先算，再先乘除、後加減（同一級由左往右）
  function calc(t) {
    var i = t.indexOf('('), k;
    if (i >= 0) { var j = t.indexOf(')'); return calc(t.slice(0, i).concat([calc(t.slice(i + 1, j))], t.slice(j + 1))); }
    var a = [t[0]];
    for (k = 1; k < t.length; k += 2) if (t[k] === '×' || t[k] === '÷') a[a.length - 1] = op(a[a.length - 1], t[k], t[k + 1]); else a.push(t[k], t[k + 1]);
    var v = H.R(a[0]);
    for (k = 1; k < a.length; k += 2) v = op(v, a[k], a[k + 1]);
    return v;
  }
  // 寬鬆求值（可以有分數、負數）；除以 0 回 null
  function val(t) { try { bad = 0; return calc(t); } catch (e) { return null; } }
  // 嚴格求值：每一步都要是 0 以上的整數，不然回 null（題目、正解用）
  function nice(t) { var v = val(t); return v && !bad ? v[0] : null; }
  var noP = function (t) { return t.filter(function (x) { return x !== '(' && x !== ')'; }); };
  // 由左往右硬算（不管括號、不管先乘除）＝常見錯法
  function ltr(t) { var u = noP(t), v = H.R(u[0]); for (var k = 1; k < u.length; k += 2) v = op(v, u[k], u[k + 1]); return v; }
  var S = function (t) { return t.join(''); };
  // 一步一步算的過程（括號裡先 → 先乘除 → 由左往右），回「算式＝算式＝…＝答案」給解說用；只用在每一步都是整數的算式
  function steps(t) {
    var out = [S(t)];
    while (t.length > 1) {
      var i = t.indexOf('('), lo = i >= 0 ? i + 1 : 0, hi = i >= 0 ? t.indexOf(')') : t.length, k = -1, m;
      for (m = lo + 1; m < hi; m += 2) if (t[m] === '×' || t[m] === '÷') { k = m; break; }
      if (k < 0) k = lo + 1;
      t = t.slice(0, k - 1).concat([op(t[k - 1], t[k], t[k + 1])[0]], t.slice(k + 2));
      i = t.indexOf('('); if (i >= 0 && t[i + 2] === ')') t = t.slice(0, i).concat([t[i + 1]], t.slice(i + 3));
      out.push(S(t));
    }
    return out.join('＝');
  }
  // 錯的選項：去掉算不出來的（除以 0）、跟正解一樣大的
  function others(right, list) { var rv = val(right); return list.filter(function (t) { var v = val(t); return v && !H.eq(v, rv); }); }
  // 四則混合的式子（order j＝0～5、mix j＝6～9），每一步都是整數
  function form(r, j) {
    var a = H.ri(r, 2, 15), b = H.ri(r, 2, 15), c = H.ri(r, 2, 15), d = H.ri(r, 2, 15), e, s;
    switch (j) {
      case 0: return [H.ri(r, 10, 99), '＋', H.ri(r, 2, 9), '×', H.ri(r, 2, 15)];
      case 1: b = H.ri(r, 2, 9); c = H.ri(r, 2, 12); return [b * c + H.ri(r, 1, 99), '－', b, '×', c];
      case 2: c = H.ri(r, 2, 9); return [H.ri(r, 5, 99), '＋', c * H.ri(r, 2, 12), '÷', c];
      case 3: return ['(', H.ri(r, 5, 60), '＋', H.ri(r, 2, 40), ')', '×', H.ri(r, 2, 9)];
      case 4: return a * b >= c * d ? [a, '×', b, '－', c, '×', d] : [c, '×', d, '－', a, '×', b];
      case 5: c = H.ri(r, 2, 9); b = H.ri(r, 5, 60); return ['(', b + c * H.ri(r, 2, 12), '－', b, ')', '÷', c];
      case 6: e = H.ri(r, 2, 9); return [H.ri(r, 10, 80), '＋', H.ri(r, 2, 9), '×', H.ri(r, 2, 12), '－', e * H.ri(r, 2, 9), '÷', e];
      case 7: d = H.ri(r, 2, 9); s = d * H.ri(r, 2, 9); a = H.ri(r, 1, s - 1); c = H.ri(r, 2, 8); if (c >= d) c++;   // c≠d：不然 ×d÷d 抵消，錯答提示會跟正解一樣
        return ['(', a, '＋', s - a, ')', '×', c, '÷', d];
      case 8: b = H.ri(r, 10, 40); return [H.ri(r, 2, 9), '×', '(', b, '－', H.ri(r, 2, b - 1), ')', '＋', H.ri(r, 5, 99)];
      default: b = H.ri(r, 2, 9); c = H.ri(r, 2, 9); d = H.ri(r, 2, 9); return ['(', b * c + d * H.ri(r, 2, 15), '－', b, '×', c, ')', '÷', d];
    }
  }
  // 四則混合計算題（order、mix 共用）
  function mixQ(t, lead) {
    var ans = nice(t); if (ans == null) return null;
    var hasP = t.indexOf('(') >= 0;
    return H.Q(lead + S(t) + '＝？', (hasP ? '括號裡先算，再' : '') + '先乘除、後加減，同一級由左往右：' + steps(t) + '。',
      H.num(ans, { err: E(ans, [[ltr(t), '不能從左邊一路算過去；要先乘除、後加減' + (hasP ? '，括號裡的最先算' : '') + '。']].concat(hasP ? [[val(noP(t)), '括號裡的要最先算。']] : [])) }), { e: S(t) });
  }
  var WHO = ['小明', '小華', '阿美', '小安', '小芳'];
  var AVG = [{ w: '這 # 天跳繩的次數', u: '次', lo: 60, hi: 150, q: '平均每天跳幾次' }, { w: '這 # 次數學小考的分數', u: '分', lo: 60, hi: 100, q: '平均每次考幾分' },
    { w: '這 # 天看課外書的時間', u: '分鐘', lo: 15, hi: 60, q: '平均每天看幾分鐘' }, { w: '這 # 週存下來的零用錢', u: '元', lo: 20, hi: 120, q: '平均每週存幾元' },
    { w: '這 # 天收集的回收瓶', u: '個', lo: 5, hi: 40, q: '平均每天收集幾個' }];
  var BACK = [{ t: '數學考試的分數', cw: '次', u: '分', lo: 60, hi: 100, x: '考了幾分' }, { t: '跳繩的次數', cw: '天', u: '次', lo: 80, hi: 160, x: '跳了幾次' },
    { t: '收集的回收瓶', cw: '天', u: '個', lo: 10, hi: 40, x: '收集了幾個' }];

  // 每日四則運算 5 題（2026-12-07，五年級主年級每日清單；math/grade.html?daily=ops）：這 5 個題型各 1 題，同一天固定同一組
  var DAILY = ['samep', 'nobrk', 'quick', 'menu', 'check'];
  // 價目表的品名、單位、單價範圍（menu 用）
  var MENU = [['紅豆麵包', '個', 25, 45], ['鮮奶', '瓶', 30, 55], ['三明治', '個', 35, 60], ['蘋果', '顆', 15, 30], ['飯糰', '個', 28, 42], ['優格', '杯', 20, 40]];
  // 價目表的圖：一列一項（品名、每個幾元）
  function menuSvg(its) {
    var h = 44 + its.length * 30, b = '<rect x="1" y="1" width="258" height="' + (h - 2) + '" rx="8" fill="#eef6ff" stroke="' + H.INK + '" stroke-width="2"/>' + H.txt(130, 26, '價目表', { fs: 16 });
    its.forEach(function (it, k) { var y = 58 + k * 30; b += H.txt(22, y, it[0], { fs: 15, a: 'start' }) + H.txt(238, y, '每' + it[1] + ' ' + it[4] + ' 元', { fs: 15, a: 'end' }); });
    return H.svg(260, h, b, '價目表：' + its.map(function (it) { return it[0] + '每' + it[1] + ' ' + it[4] + ' 元'; }).join('、'));
  }
  // 只留 0 以上的整數錯答（小朋友打得出來的）
  var nat = function (list) { return list.filter(function (e) { var x = H.R(e[0]); return x[1] === 1 && x[0] >= 0; }); };
  // 簡便算法・分配律（2026-12-10，quick6～8）：j 0＝a×c±b×c、1＝三項同乘數、2＝好算的數（105×1998＝105×(2000－2)）
  var DQ = '先找一樣的乘數，把它抽出來', DN = '把數拆成好算的數，例如 99＝100－1，兩個都要乘';   // DN＝第 2 型（好算的數）沒有共同乘數，提示不能叫他找一樣的乘數
  function distQ(r, j) {
    var a, b, c, d, o, s, t, ans, why, err;
    if (j === 0) {
      c = H.ri(r, 12, 99); o = H.pick(r, ['＋', '－']);
      if (o === '＋') { s = H.pick(r, [100, 100, 1000]); a = H.ri(r, 11, s - 11); b = s - a; } else { s = H.pick(r, [10, 100]); b = H.ri(r, 11, 89); a = b + s; }
      if (a % 10 === 0 || b % 10 === 0 || a === c || b === c) return null;
      var pos = H.ri(r, 0, 2);
      t = pos === 0 ? [a, '×', c, o, b, '×', c] : pos === 1 ? [c, '×', a, o, c, '×', b] : [a, '×', c, o, c, '×', b]; ans = s * c;
      why = '兩項都有乘 ' + c + '。' + DQ + '：(' + a + o + b + ')×' + c + '＝' + s + '×' + c + '＝' + ans + '。';
      err = [[s + c, DQ + '：抽出 ' + c + ' 以後是「(' + a + o + b + ')×' + c + '」，要用乘的。'],
        o === '－' ? [(a + b) * c, DQ + '；原本是減，括號裡也要減：(' + a + '－' + b + ')×' + c + '。'] : [a * c + b, DQ + '：' + b + ' 也要乘 ' + c + '。']];
    } else if (j === 1) {
      c = H.ri(r, 6, 99); o = H.pick(r, ['＋', '－']);
      if (o === '＋') { a = H.ri(r, 11, 60); b = H.ri(r, 11, 89 - a); d = 100 - a - b; } else { d = H.ri(r, 11, 60); a = H.ri(r, 51, 99); b = 100 + d - a; }
      if ([a, b, d].some(function (x) { return x < 11 || x > 99 || x % 10 === 0 || x === c; })) return null;
      var cf = H.ri(r, 0, 1), tm = function (x) { return cf ? [c, '×', x] : [x, '×', c]; };
      t = tm(a).concat(['＋'], tm(b), [o], tm(d)); ans = 100 * c;
      why = '三項都有乘 ' + c + '。' + DQ + '：(' + a + '＋' + b + o + d + ')×' + c + '＝100×' + c + '＝' + ans + '。';
      err = [[100 + c, DQ + '：抽出 ' + c + ' 以後是「(' + a + '＋' + b + o + d + ')×' + c + '」，要用乘的。'],
        o === '＋' ? [(a + b) * c + d, DQ + '：三項都有乘 ' + c + '，' + d + ' 也要放進括號裡一起乘。'] : [(a + b + d) * c, DQ + '；' + d + ' 前面原本是減，括號裡也要減。']];
    } else {
      var m = H.pick(r, [[1998, 2000], [2002, 2000], [998, 1000], [1002, 1000], [999, 1000], [1001, 1000], [99, 100], [101, 100], [198, 200], [202, 200]]), B = m[1], dd = m[0] - B, sg = dd < 0 ? '－' : '＋', ad = Math.abs(dd);
      a = H.ri(r, 12, 150); if (a % 10 === 0) return null;
      var af = H.ri(r, 0, 1), xp = function (x, y) { return af ? x + '×' + y : y + '×' + x; };   // af：a 寫在前面
      t = af ? [a, '×', m[0]] : [m[0], '×', a]; ans = a * m[0];
      why = m[0] + ' 很接近 ' + B + '：' + m[0] + '＝' + B + sg + ad + '，所以 ' + S(t) + '＝' + xp(a, '(' + B + sg + ad + ')') + '＝' + xp(a, B) + sg + xp(a, ad) + '＝' + a * B + sg + a * ad + '＝' + ans + '。';
      err = [[a * B + dd, DN + '：' + xp(a, '(' + B + sg + ad + ')') + ' 裡的 ' + ad + ' 也要乘 ' + a + '。'], [a * B, DN + '：' + xp(a, B) + ' 之後還要' + (dd < 0 ? '減掉 ' : '加上 ') + xp(a, ad) + '。']];
    }
    return H.Q('用簡便算法算：' + S(t) + '＝？', why, H.num(ans, { err: E(ans, nat(err)) }), { e: S(t) });
  }

  MG.unit({
    id: 'g5a8', pending: '待課本核對',
    cards: [
      { t: '連除兩個數，等於除以這兩個數的積：a÷b÷c＝a÷(b×c)；連除的順序也可以交換。',
        ex: '1800÷4÷25＝1800÷(4×25)＝1800÷100＝<b>18</b>。<br>720÷9÷8 先除以 8 比較好算：720÷8÷9＝90÷9＝<b>10</b>。',
        why: '先平分成 4 份、每份再平分成 25 份，就等於一開始直接平分成 4×25＝100 份；先分 25 份再分 4 份，最後每份也一樣多。' },
      { t: '四則混合計算的順序：括號裡先算 → 先乘除、後加減 → 同一級由左往右。',
        ex: '120－8×(3＋6)÷4<br>＝120－8×9÷4（括號先算）<br>＝120－72÷4＝120－18＝<b>102</b>。',
        why: '大家約好同一個計算順序，同一個算式才只會有一個答案，別人看你的算式也會算出一樣的數。' },
      { t: '應用題可以把幾個步驟寫成一個算式（併式）；要先算的那一段加上括號。',
        ex: '買 3 枝 15 元的筆和 2 本 40 元的簿子，付 200 元：<br>200－(3×15＋2×40)＝200－(45＋80)＝200－125＝<b>75 元</b>。',
        why: '花掉的錢要先算出來，才能從 200 元裡減掉，所以「花掉的錢」那一段要加括號。' },
      { t: '分配律：a×(b＋c)＝a×b＋a×c，a×(b－c)＝a×b－a×c。湊成整十、整百就很好算。',
        ex: '25×(40＋4)＝25×40＋25×4＝1000＋100＝<b>1100</b>。<br>99×36＝(100－1)×36＝3600－36＝<b>3564</b>。<br>47×8＋53×8＝(47＋53)×8＝100×8＝<b>800</b>。',
        why: '25×44 就是 44 個 25，拆成 40 個 25 和 4 個 25，再合起來，個數一樣多。' },
      { t: '平均＝總和÷個數；知道平均和個數，總和＝平均×個數。',
        ex: '三次小考 84、90、93 分：(84＋90＋93)÷3＝267÷3＝<b>89 分</b>。<br>4 天平均跑 1200 公尺 → 4 天一共跑 1200×4＝4800 公尺。',
        why: '平均就是把多的移給少的，讓每一份都一樣多；移來移去總和不會變，所以用總和來平分。' },
      { t: '簡便算法：連減＝減去括號裡的和，連除＝除以兩數的積；算完用「加回去」「乘回去」驗算。',
        ex: '1000－136－264＝1000－(136＋264)＝1000－400＝<b>600</b>；加回去驗算：600＋400＝1000 ✓。<br>7200÷8÷10＝7200÷(8×10)＝7200÷80＝<b>90</b>；乘回去驗算：90×80＝7200 ✓。',
        why: '加和減、乘和除是反過來的運算：差＋減掉的數＝被減數、商×除數＝被除數。算完反過來算一次，對得回去才放心，也最容易抓到「加錯」「少一個 0」。' }
    ],
    gens: [
      // d1 連除用「除以兩數的積」來算
      { k: 'chain', d: 1, n: 5, f: function (r, _, i) {
        var P = [[4, 25], [25, 4], [2, 5], [5, 2], [8, 125], [125, 8], [5, 20], [2, 50], [4, 5], [5, 4], [20, 5]];
        var p = i % 5 < 3 ? H.pick(r, P) : [H.ri(r, 2, 9), H.ri(r, 2, 9)], b = p[0], c = p[1], q = H.ri(r, i % 5 < 3 ? 3 : 2, i % 5 < 3 ? 60 : 30), a = b * c * q;
        return H.Q('用「連除兩個數＝除以這兩個數的積」來算：' + a + '÷' + b + '÷' + c + '＝？',
          '先算兩個除數的積：' + b + '×' + c + '＝' + b * c + '，所以 ' + a + '÷' + b + '÷' + c + '＝' + a + '÷(' + b + '×' + c + ')＝' + a + '÷' + b * c + '＝' + q + '。',
          H.num(q, { err: E(q, [[a / b, '只除了 ' + b + '，還要再除以 ' + c + '。'], [H.R(a * c, b), '連除不是除以「' + b + '÷' + c + '」；要除以兩個數的積。'], [H.R(a, b + c), '要除以兩個數的「積」，不是兩個數的和。']]) }),
          { a: a, b: b, c: c });
      } },
      // d1 選擇：哪個算式跟 a÷b÷c 答案一樣
      { k: 'same', d: 1, n: 4, f: function (r, _, i) {
        var L = [2, 3, 4, 5, 6, 8, 9, 25], b = H.pick(r, L), c = H.pick(r, L), a = b * c * H.ri(r, 2, 40);
        if (b === c) return null;
        var right = i % 2 ? [a, '÷', c, '÷', b] : [a, '÷', '(', b, '×', c, ')'];
        var wr = others(right, [[a, '÷', '(', b, '÷', c, ')'], [a, '÷', b, '×', c], [a, '÷', '(', b, '＋', c, ')'], [a, '×', b, '÷', c], [a, '÷', '(', Math.max(b, c), '－', Math.min(b, c), ')']]);
        return H.Q('哪一個算式的答案和 ' + a + '÷' + b + '÷' + c + ' 一樣？',
          a + '÷' + b + '÷' + c + ' 是先除以 ' + b + ' 再除以 ' + c + '，等於一次除以 ' + b + '×' + c + '＝' + b * c + '；連除也可以交換順序。所以 ' + S(right) + ' 一樣是 ' + a / (b * c) + '。',
          H.mc(S(right), wr.map(S)), { a: a, b: b, c: c, cand: [right].concat(wr).map(S) });
      } },
      // d3 列出全部：連除三個數，哪些算式答案一樣（換順序、除數先乘起來）
      { k: 'swap', d: 3, n: 3, f: function (r) {
        var L = H.shuffle([2, 3, 4, 5, 6, 8], r), b = L[0], c = L[1], d = L[2], a = b * c * d * H.ri(r, 2, 20), T = [a, '÷', b, '÷', c, '÷', d];
        var ok = [[a, '÷', '(', b, '×', c, '×', d, ')'], [a, '÷', d, '÷', c, '÷', b], [a, '÷', '(', b, '×', c, ')', '÷', d], [a, '÷', b, '÷', '(', c, '×', d, ')'], [a, '÷', c, '÷', '(', b, '×', d, ')']];
        var no = others(T, [[a, '÷', '(', b, '÷', c, ')', '÷', d], [a, '÷', b, '×', c, '÷', d], [a, '÷', '(', b, '＋', c, '＋', d, ')'], [a, '÷', '(', b, '×', c, ')', '×', d], [a, '÷', b, '÷', c, '×', d]]);
        var nr = H.ri(r, 2, 3), pk = H.shuffle(H.shuffle(ok, r).slice(0, nr).concat(H.shuffle(no, r).slice(0, 6 - nr)), r), okS = ok.map(S);
        return H.Q('下面哪些算式的答案和 ' + S(T) + ' 一樣？<b>全部選出來。</b>',
          '連除可以交換順序，也可以把幾個除數先乘起來再一次除：' + S(T) + '＝' + a + '÷(' + b + '×' + c + '×' + d + ')＝' + a + '÷' + b * c * d + '＝' + a / (b * c * d) + '。逐一算算看：' +
            pk.map(function (t) { return S(t) + (nice(t) == null ? ' 不一樣' : '＝' + nice(t)); }).join('；') + '。等於 ' + a / (b * c * d) + ' 的才選。',
          H.set(pk.map(S), function (s) { return okS.indexOf(s) >= 0; }), { a: a, b: b, c: c, d: d, cand: pk.map(S) });
      } },
      // d1 四則混合照計算順序算（含括號）
      { k: 'order', d: 1, n: 6, f: function (r, _, i) { return mixQ(form(r, i % 6), '照四則計算的順序算：'); } },
      // d2 四個數、三個運算的混合計算
      { k: 'mix', d: 2, n: 4, f: function (r, _, i) { return mixQ(form(r, 6 + i % 4), '按照計算順序算出答案：'); } },
      // d2 選擇：括號加在哪裡，答案才會是指定的數
      { k: 'brk', d: 2, n: 4, f: function (r) {
        var OPS = ['＋', '－', '×', '÷', '＋', '－', '×'], t, k, base, cs, seen, good, tr;
        // 合格的算式不多（約 4%），在這裡多試幾次，不靠 bank 換種子
        for (tr = 0; tr < 60; tr++) {
          t = [H.ri(r, 2, 12)];
          for (k = 0; k < 3; k++) t.push(H.pick(r, OPS), H.ri(r, 2, 12));
          base = val(t); cs = []; seen = [];
          [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3]].forEach(function (p) {
            // 只留每一步都夠減、除得盡的加法（五年級還沒學負數）
            var u = t.slice(0, 2 * p[0]).concat(['('], t.slice(2 * p[0], 2 * p[1] + 1), [')'], t.slice(2 * p[1] + 1)), v = nice(u);
            if (v != null && !H.eq(v, base) && seen.indexOf(v) < 0) { seen.push(v); cs.push(u); }
          });
          good = cs.filter(function (u) { return nice(u) > 0; });
          if (good.length && cs.length >= 3) break;
        }
        if (tr === 60) return null;
        var R0 = H.pick(r, good), V = nice(R0), wr = cs.filter(function (u) { return u !== R0; });
        return H.Q('在算式「' + S(t) + '」裡加上一組括號，讓答案等於 ' + V + '。括號要怎麼加？',
          '括號裡的要最先算：' + steps(R0) + '。括號加在其他地方，算出來都不是 ' + V + '：' + wr.map(function (u) { return S(u) + '＝' + F(val(u)); }).join('；') + '。',
          H.mc(S(R0), wr.map(S)), { V: V, cand: cs.map(S) });
      } },
      // d2 選擇：應用題要用哪一個併式
      { k: 'which', d: 2, n: 4, f: function (r, _, i) {
        var j = i % 4, a, b, c, q, R0, W, why, u, v;
        if (j === 0) {
          var it = H.pick(r, [['原子筆', '枝'], ['橡皮擦', '個'], ['果汁', '瓶'], ['麵包', '個']]), n = H.ri(r, 2, 6), p = H.ri(r, 12, 45), m = H.pick(r, [100, 200, 500]);
          if (m <= n * p) return null;
          q = H.pick(r, WHO) + '買了 ' + n + ' ' + it[1] + it[0] + '，每' + it[1] + ' ' + p + ' 元，付了 ' + m + ' 元，應該找回幾元？';
          R0 = [m, '－', n, '×', p]; W = [['(', m, '－', n, ')', '×', p], [m, '－', n, '＋', p], [n, '×', p, '－', m], [m, '÷', n, '×', p]];
          why = '先算花了多少錢（' + n + '×' + p + '），再從 ' + m + ' 元裡減掉；先乘後減，不用加括號：'; u = '元'; v = { k: 'change', m: m, n: n, p: p };
        } else if (j === 1) {
          b = H.ri(r, 5, 30); c = H.ri(r, 2, 6); a = b + c * H.ri(r, 8, 30);
          q = '圖書室有 ' + a + ' 本故事書，先捐出 ' + b + ' 本，剩下的平分給 ' + c + ' 個班，每班分到幾本？';
          R0 = ['(', a, '－', b, ')', '÷', c]; W = [[a, '－', b, '÷', c], [a, '÷', c, '－', b], ['(', a, '＋', b, ')', '÷', c], [a, '－', b, '×', c]];
          why = '要先算剩下幾本（' + a + '－' + b + '）再平分；要先算的減法加上括號：'; u = '本'; v = { k: 'share', a: a, b: b, c: c };
        } else if (j === 2) {
          a = H.ri(r, 12, 30); b = H.ri(r, 8, 25); c = H.ri(r, 5, 40);
          q = '禮堂每排放 ' + a + ' 張椅子，放了 ' + b + ' 排，後來又加放 ' + c + ' 張，一共有幾張椅子？';
          R0 = [a, '×', b, '＋', c]; W = [[a, '×', '(', b, '＋', c, ')'], ['(', a, '＋', b, ')', '×', c], [a, '＋', b, '×', c], [a, '×', b, '－', c]];
          why = '先算 ' + b + ' 排有幾張（' + a + '×' + b + '），再加上 ' + c + ' 張；先乘後加，不用加括號：'; u = '張'; v = { k: 'rows', a: a, b: b, c: c };
        } else {
          a = H.ri(r, 6, 24); b = H.ri(r, 2, 9); c = H.ri(r, 2, 12);
          if ((a * b) % c || b === c || a === b) return null;
          q = '每盒巧克力有 ' + a + ' 顆，買了 ' + b + ' 盒，全部平分給 ' + c + ' 位同學，每人分到幾顆？';
          R0 = [a, '×', b, '÷', c]; W = [[a, '÷', b, '×', c], [a, '×', c, '÷', b], [a, '×', b, '×', c], [a, '＋', b, '÷', c]];
          why = '先算一共有幾顆（' + a + '×' + b + '），再平分給 ' + c + ' 人；乘除由左往右算：'; u = '顆'; v = { k: 'pack', a: a, b: b, c: c };
        }
        // 題目裡的數要都不同，選項裡才分得出哪個數是哪個（例：每排 16 張、放 16 排 → 換種子）
        var ns = R0.filter(function (x) { return typeof x === 'number'; });
        if (ns.some(function (x, k) { return ns.indexOf(x) !== k; })) return null;
        var wr = others(R0, W); v.cand = [R0].concat(wr).map(S);
        return H.Q(q + '<br>下面哪一個算式可以算出答案？', why + steps(R0) + '（' + u + '）。', H.mc(S(R0), wr.map(S)), v);
      } },
      // d2 三步驟應用（買東西找錢、裝袋、買票、連除平分）
      { k: 'step', d: 2, n: 5, f: function (r, _, i) {
        var j = i % 4, a, b, c, d, x, y, p, q, m, ans;
        if (j === 0) {
          x = H.ri(r, 2, 6); p = H.ri(r, 8, 25); y = H.ri(r, 2, 5); q = H.ri(r, 20, 60); m = H.pick(r, [200, 500, 1000]);
          var cost = x * p + y * q; if (cost >= m) return null; ans = m - cost;
          return H.Q('買 ' + x + ' 枝原子筆和 ' + y + ' 本筆記本，原子筆每枝 ' + p + ' 元，筆記本每本 ' + q + ' 元，付了 ' + m + ' 元，應該找回幾元？',
            '花掉的錢要先算，所以加括號：' + m + '－(' + x + '×' + p + '＋' + y + '×' + q + ')＝' + m + '－(' + x * p + '＋' + y * q + ')＝' + m + '－' + cost + '＝' + ans + '（元）。',
            H.num(ans, { suf: '元', err: E(ans, [[cost, '這是花掉的錢，題目問的是找回多少。'], [m - x * p - q, '筆記本買了 ' + y + ' 本，每本的錢要乘 ' + y + '。'], [m - x * p + y * q, '花掉的錢全部都要減掉；括號裡是加。']]) }),
            { k: 'change', m: m, x: x, p: p, y: y, q: q });
        }
        if (j === 1) {
          a = H.ri(r, 3, 9); b = H.ri(r, 20, 40); d = H.pick(r, [5, 6, 8, 10, 12]);
          var T = a * b; c = T % d + d * H.ri(r, 0, 2); if (!c) c = d; ans = (T - c) / d;
          return H.Q('果園採了 ' + a + ' 箱橘子，每箱 ' + b + ' 顆，挑出壞掉的 ' + c + ' 顆，剩下的每 ' + d + ' 顆裝一袋，可以裝幾袋？',
            '先算全部有幾顆、拿掉壞的，再裝袋：(' + a + '×' + b + '－' + c + ')÷' + d + '＝(' + T + '－' + c + ')÷' + d + '＝' + (T - c) + '÷' + d + '＝' + ans + '（袋）。',
            H.num(ans, { suf: '袋', err: E(ans, [[T - c, '這是剩下的顆數，還要每 ' + d + ' 顆裝一袋。'], [H.R(T, d), '壞掉的要先拿掉，再裝袋。']]) }),
            { k: 'bag', a: a, b: b, c: c, d: d });
        }
        if (j === 2) {
          x = H.ri(r, 2, 6); y = H.ri(r, 2, 8); p = 10 * H.ri(r, 10, 25); q = 10 * H.ri(r, 4, 9); ans = x * p + y * q;
          return H.Q(x + ' 位大人和 ' + y + ' 位小孩去動物園，大人票每張 ' + p + ' 元、小孩票每張 ' + q + ' 元，一共要付幾元？',
            '大人和小孩分開算再相加：' + x + '×' + p + '＋' + y + '×' + q + '＝' + x * p + '＋' + y * q + '＝' + ans + '（元）。',
            H.num(ans, { suf: '元', err: E(ans, [[(x + y) * p, '小孩票比較便宜，大人和小孩要分開算。'], [x * p + q, '小孩有 ' + y + ' 位，小孩票要乘 ' + y + '。']]) }),
            { k: 'ticket', x: x, p: p, y: y, q: q });
        }
        b = H.ri(r, 2, 6); c = H.ri(r, 3, 9); ans = H.ri(r, 2, 15); a = b * c * ans;
        return H.Q('有 ' + a + ' 張貼紙，平分給 ' + b + ' 個班，每班再平分給 ' + c + ' 組，每組分到幾張？',
          '連除兩個數＝除以兩數的積：' + a + '÷' + b + '÷' + c + '＝' + a + '÷(' + b + '×' + c + ')＝' + a + '÷' + b * c + '＝' + ans + '（張）。',
          H.num(ans, { suf: '張', err: E(ans, [[a / b, '這是每班分到的張數，還要再平分給 ' + c + ' 組。'], [H.R(a * c, b), '連除不是除以「' + b + '÷' + c + '」。'], [H.R(a, b + c), '要除以兩數的積，不是兩數的和。']]) }),
          { k: 'share', a: a, b: b, c: c });
      } },
      // d3 多步驟應用（四個以上的數、併式）
      { k: 'multi', d: 3, n: 4, f: function (r, _, i) {
        var j = i % 4, a, b, c, d, x, y, p, q, m, k, T, ans;
        if (j === 0) {
          a = H.ri(r, 2, 9); b = H.pick(r, [6, 8, 10, 12, 20]); c = H.pick(r, [6, 10, 12]); d = H.pick(r, [3, 4, 5, 6, 8, 9]); T = a * b * c;
          if (T % d) return null; ans = T / d;
          return H.Q('學校買了 ' + a + ' 箱鉛筆，每箱 ' + b + ' 盒，每盒 ' + c + ' 枝，全部平分給 ' + d + ' 個班，每班分到幾枝？',
            '併式：' + a + '×' + b + '×' + c + '÷' + d + '＝' + a * b + '×' + c + '÷' + d + '＝' + T + '÷' + d + '＝' + ans + '（枝）。',
            H.num(ans, { suf: '枝', err: E(ans, [[T, '這是全部的枝數，還要平分給 ' + d + ' 個班。'], [H.R(a * b, d), '這樣只算到盒數；每盒有 ' + c + ' 枝，還要乘 ' + c + '。']]) }),
            { k: 'pencil', a: a, b: b, c: c, d: d });
        }
        if (j === 1) {
          x = H.ri(r, 2, 5); p = H.ri(r, 25, 45); y = H.ri(r, 2, 5); q = H.ri(r, 15, 30); m = H.pick(r, [500, 1000]); k = H.ri(r, 2, 5);
          T = x * p + y * q; var ch = m - T; if (ch % k) return null; ans = ch / k;
          return H.Q(k + ' 個同學合買早餐，買了 ' + x + ' 個三明治和 ' + y + ' 杯豆漿，三明治每個 ' + p + ' 元，豆漿每杯 ' + q + ' 元。付了 ' + m + ' 元，找回的錢由這 ' + k + ' 個人平分，每人分到幾元？',
            '先算花掉：' + x + '×' + p + '＋' + y + '×' + q + '＝' + x * p + '＋' + y * q + '＝' + T + '（元）；找回 ' + m + '－' + T + '＝' + ch + '（元）；每人 ' + ch + '÷' + k + '＝' + ans + '（元）。',
            H.num(ans, { suf: '元', err: E(ans, [[ch, '這是找回的錢，還要平分給 ' + k + ' 個人。'], [H.R(T, k), '要平分的是找回的錢，不是花掉的錢。']]) }),
            { k: 'bfast', m: m, x: x, p: p, y: y, q: q, n: k });
        }
        if (j === 2) {
          p = 10 * H.ri(r, 20, 40); q = p / 2; x = H.ri(r, 2, 8); y = H.ri(r, 2, 10); k = H.ri(r, 2, 5); T = x * p + y * q;
          if (T % k || x < k) return null; ans = T / k;   // 每個家庭至少一位大人
          return H.Q('幾個家庭一起去看表演：大人票每張 ' + p + ' 元，兒童票每張 ' + q + ' 元，買了 ' + x + ' 張大人票、' + y + ' 張兒童票。費用由 ' + k + ' 個家庭平分，每個家庭要付幾元？',
            '全部的費用要先算，加括號：(' + x + '×' + p + '＋' + y + '×' + q + ')÷' + k + '＝(' + x * p + '＋' + y * q + ')÷' + k + '＝' + T + '÷' + k + '＝' + ans + '（元）。',
            H.num(ans, { suf: '元', err: E(ans, [[T, '這是全部的費用，還要除以 ' + k + ' 個家庭。'], [H.add(x * p, H.R(y * q, k)), '括號要包住全部的費用再平分，不能只平分兒童票。']]) }),
            { k: 'ticket', x: x, p: p, y: y, q: q, f: k });
        }
        c = H.pick(r, [4, 5, 6, 10, 12]); d = H.pick(r, [5, 10, 20, 25]); b = H.ri(r, 2, 6); a = c * d * H.ri(r, 2, 15); ans = a * b / (c * d);
        return H.Q('玩具工廠每天做 ' + a + ' 個玩具，做了 ' + b + ' 天。每 ' + c + ' 個裝一盒，每 ' + d + ' 盒裝一箱，一共可以裝幾箱？',
          '一箱有 ' + c + '×' + d + '＝' + c * d + ' 個，所以 ' + a + '×' + b + '÷' + c + '÷' + d + '＝' + a * b + '÷(' + c + '×' + d + ')＝' + a * b + '÷' + c * d + '＝' + ans + '（箱）。',
          H.num(ans, { suf: '箱', err: E(ans, [[a * b / c, '這是盒數，還要每 ' + d + ' 盒裝一箱。'], [H.R(a * b, c + d), '一箱是 ' + c + '×' + d + ' 個，不是 ' + c + '＋' + d + ' 個。']]) }),
          { k: 'toy', a: a, b: b, c: c, d: d });
      } },
      // d1 用分配律簡便計算
      { k: 'dist', d: 1, n: 5, f: function (r, _, i) {
        var j = i % 5, a, b, c, t, ans, why, err;
        if (j === 0) {
          a = H.ri(r, 12, 48); b = H.pick(r, [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200]); c = H.ri(r, 1, 9); t = [a, '×', '(', b, '＋', c, ')']; ans = a * (b + c);
          why = '括號裡每一項都要乘 ' + a + '：' + a + '×' + b + '＋' + a + '×' + c + '＝' + a * b + '＋' + a * c + '＝' + ans + '。';
          err = [[a * b + c, '括號裡的 ' + c + ' 也要乘 ' + a + '。'], [a * b, '只算了 ' + a + '×' + b + '，' + a + '×' + c + ' 還沒加上去。']];
        } else if (j === 1) {
          var m = H.pick(r, [99, 98, 101, 102, 999, 1001]), B = m < 500 ? 100 : 1000, dd = m - B, sg = dd < 0 ? '－' : '＋', ad = Math.abs(dd);
          a = H.ri(r, 12, 89); t = [m, '×', a]; ans = m * a;
          why = m + ' 很接近 ' + B + '：' + m + '×' + a + '＝(' + B + sg + ad + ')×' + a + '＝' + B + '×' + a + sg + ad + '×' + a + '＝' + B * a + sg + ad * a + '＝' + ans + '。';
          err = [[B * a + dd, '(' + B + sg + ad + ')×' + a + ' 要拆成 ' + B + '×' + a + sg + ad + '×' + a + '，' + ad + ' 也要乘 ' + a + '。']];
        } else if (j === 2) {
          a = H.ri(r, 12, 99); b = H.ri(r, 11, 89); c = 100 - b; t = [a, '×', b, '＋', a, '×', c]; ans = a * 100;
          why = '兩項都有乘 ' + a + '，把 ' + a + ' 提出來：' + a + '×(' + b + '＋' + c + ')＝' + a + '×100＝' + ans + '。';
          err = [[a + 100, '把 ' + a + ' 提出來後是「' + a + '×(' + b + '＋' + c + ')」，要用乘的。']];
        } else if (j === 3) {
          a = H.ri(r, 12, 99); c = H.ri(r, 1, 89); b = c + H.pick(r, [10, 100]); t = [a, '×', b, '－', a, '×', c]; ans = a * (b - c);
          why = '兩項都有乘 ' + a + '，把 ' + a + ' 提出來：' + a + '×(' + b + '－' + c + ')＝' + a + '×' + (b - c) + '＝' + ans + '。';
          err = [[a * (b + c), '原本是減，把 ' + a + ' 提出來之後括號裡也要減。']];
        } else {
          a = H.ri(r, 3, 30); b = H.ri(r, 11, 89); c = 100 - b; t = [b, '×', a, '＋', c, '×', a]; ans = 100 * a;
          why = '兩項都有乘 ' + a + '，把 ' + a + ' 提出來：(' + b + '＋' + c + ')×' + a + '＝100×' + a + '＝' + ans + '。';
          err = [[100 + a, '提出 ' + a + ' 後是「(' + b + '＋' + c + ')×' + a + '」，要用乘的。']];
        }
        return H.Q('用分配律簡便算：' + S(t) + '＝？', why, H.num(ans, { err: E(ans, err) }), { e: S(t) });
      } },
      // d2 列出全部：哪些算式跟 a×(b＋c)（或 a×(b－c)）一樣
      { k: 'distf', d: 2, n: 4, f: function (r, _, i) {
        var a = H.ri(r, 3, 12), b = H.ri(r, 13, 40), c = H.ri(r, 2, 9), o = i % 2 ? '－' : '＋';
        if (a === c) return null;
        var T = [a, '×', '(', b, o, c, ')'], tv = nice(T);
        var ok = [[a, '×', b, o, a, '×', c], ['(', b, o, c, ')', '×', a], [b, '×', a, o, c, '×', a]];
        if (o === '＋') ok.push([a, '×', c, '＋', a, '×', b]);
        var no = others(T, o === '＋' ? [[a, '×', b, '＋', c], [a, '×', b, '×', c], [b, '×', a, '＋', c], ['(', a, '＋', b, ')', '×', c], [a, '＋', b, '×', c]]
          : [[a, '×', b, '－', c], [a, '×', b, '×', c], [b, '×', a, '－', c], [a, '×', b, '＋', a, '×', c], ['(', b, '＋', c, ')', '×', a]]);
        var nr = H.ri(r, 2, 3); if (no.length < 5 - nr) return null;
        var pk = H.shuffle(H.shuffle(ok, r).slice(0, nr).concat(H.shuffle(no, r).slice(0, 5 - nr)), r), okS = ok.map(S);
        return H.Q('下面哪些算式的答案和 ' + S(T) + ' 一樣？<b>全部選出來。</b>',
          '分配律：' + S(T) + '＝' + a + '×' + b + o + a + '×' + c + '＝' + tv + '；乘法前後交換，答案不變。逐一算算看：' + pk.map(function (t) { return S(t) + '＝' + F(val(t)); }).join('；') + '。等於 ' + tv + ' 的才選。',
          H.set(pk.map(S), function (s) { return okS.indexOf(s) >= 0; }), { t: S(T), cand: pk.map(S) });
      } },
      // d1 求平均
      { k: 'avg', d: 1, n: 5, f: function (r) {
        var c = H.pick(r, AVG), n = H.ri(r, 3, 5), xs = [], s = 0, k, ys = [];
        for (k = 1; k < n; k++) { xs.push(H.ri(r, c.lo, c.hi)); s += xs[k - 1]; }
        for (k = c.lo; k <= c.hi; k++) if ((s + k) % n === 0) ys.push(k);
        var x = H.pick(r, ys); xs.push(x); s += x;
        var avg = s / n;
        return H.Q(H.pick(r, WHO) + c.w.replace('#', n) + '分別是 ' + xs.join('、') + ' ' + c.u + '，' + c.q + '？',
          '平均＝總和÷個數：(' + xs.join('＋') + ')÷' + n + '＝' + s + '÷' + n + '＝' + avg + '（' + c.u + '）。',
          H.num(avg, { suf: c.u, err: E(avg, [[s, '這是總和，還要除以個數。'], [H.R(s, n - 1), '個數數錯了，要數清楚一共有幾個數。'], [H.R(s, n + 1), '個數數錯了，要數清楚一共有幾個數。']]) }),
          { xs: xs });
      } },
      // d3 已知平均和其中幾個，求最後一個
      { k: 'avgback', d: 3, n: 4, f: function (r) {
        var c = H.pick(r, BACK), n = H.ri(r, 3, 5), xs = [], s = 0, k, ys = [];
        for (k = 1; k < n; k++) { xs.push(H.ri(r, c.lo, c.hi)); s += xs[k - 1]; }
        for (k = c.lo; k <= c.hi; k++) if ((s + k) % n === 0) ys.push(k);
        var x = H.pick(r, ys), A = (s + x) / n;
        return H.Q(H.pick(r, WHO) + '這 ' + n + ' ' + c.cw + c.t + '平均是 ' + A + ' ' + c.u + '，前 ' + (n - 1) + ' ' + c.cw + '分別是 ' + xs.join('、') + ' ' + c.u + '。第 ' + n + ' ' + c.cw + c.x + '？',
          '先算總和：平均×個數＝' + A + '×' + n + '＝' + A * n + '。前 ' + (n - 1) + ' ' + c.cw + '合起來 ' + xs.join('＋') + '＝' + s + '，所以第 ' + n + ' ' + c.cw + '是 ' + A * n + '－' + s + '＝' + x + '（' + c.u + '）。',
          H.num(x, { suf: c.u, err: E(x, [[A, '平均不是每一' + c.cw + '都一樣多；要先用「平均×個數」算出總和。'], [A * n, '這是全部的總和，還要減掉前面幾' + c.cw + '的。']]) }),
          { A: A, n: n, xs: xs });
      } },
      // d3 加入一人後的平均、兩組合起來的平均
      { k: 'avgadd', d: 3, n: 4, f: function (r, _, i) {
        if (i % 2 === 0) {
          var n = H.ri(r, 3, 8), A = H.ri(r, 28, 40), B = A + H.pick(r, [-2, -1, 1, 2]), w = (n + 1) * B - n * A;
          if (w < 20 || w > 60) return null;
          return H.Q(n + ' 位同學的平均體重是 ' + A + ' 公斤，又來了一位 ' + w + ' 公斤的同學。現在這 ' + (n + 1) + ' 位同學的平均體重是幾公斤？',
            '先算總和：原來 ' + n + ' 位共 ' + A + '×' + n + '＝' + n * A + '（公斤），加上新同學 ' + n * A + '＋' + w + '＝' + (n * A + w) + '（公斤）；人數變成 ' + (n + 1) + ' 位：' + (n * A + w) + '÷' + (n + 1) + '＝' + B + '（公斤）。',
            H.num(B, { suf: '公斤', err: E(B, [[H.R(A + w, 2), '人數不一樣，不能把原來的平均和新同學直接平均；要先算總和。'], [n * A + w, '這是總和，還要除以人數。'], [H.R(n * A + w, n), '來了一位新同學，人數變多了。']]) }),
            { k: 'add', n: n, A: A, w: w });
        }
        var n1 = H.ri(r, 3, 10), n2 = H.ri(r, 3, 10), g = H.gcd(n1, n2), k = H.pick(r, [-3, -2, -1, 1, 2, 3]), M = H.ri(r, 70, 90), A1 = M + n2 / g * k, A2 = M - n1 / g * k, T = n1 * A1 + n2 * A2;
        if (n1 === n2 || A1 > 100 || A2 > 100 || A1 < 50 || A2 < 50) return null;
        return H.Q('甲組 ' + n1 + ' 人的數學平均是 ' + A1 + ' 分，乙組 ' + n2 + ' 人的平均是 ' + A2 + ' 分。兩組合起來，平均是幾分？',
          '先算兩組的總分：' + A1 + '×' + n1 + '＝' + A1 * n1 + '，' + A2 + '×' + n2 + '＝' + A2 * n2 + '，合起來 ' + T + ' 分；總人數 ' + n1 + '＋' + n2 + '＝' + (n1 + n2) + ' 人：' + T + '÷' + (n1 + n2) + '＝' + M + '（分）。',
          H.num(M, { suf: '分', err: E(M, [[H.R(A1 + A2, 2), '兩組人數不一樣，不能直接把兩個平均相加再除以 2。'], [T, '這是兩組的總分，還要除以總人數。']]) }),
          { k: 'merge', n1: n1, A1: A1, n2: n2, A2: A2 });
      } },
      // d1 選擇（每日第 1 題）：兩個算式的答案一樣大嗎（連除、連減、乘除和括號）
      { k: 'samep', d: 1, n: 6, f: function (r, _, i) {
        var j = i % 6, b = H.ri(r, 2, 9), c = H.ri(r, 2, 9), a, L, T, why;
        if (j === 0) { a = b * c * H.ri(r, 3, 30); L = [a, '÷', b, '÷', c]; T = [a, '÷', '(', b, '×', c, ')']; why = '連除兩個數，等於除以這兩個數的積'; }
        else if (j === 1) { b = c * H.ri(r, 2, 6); a = b * c * H.ri(r, 2, 20); L = [a, '÷', b, '÷', c]; T = [a, '÷', '(', b, '÷', c, ')']; why = '連除兩個數要除以兩數的「積」；除以兩數的「商」除得比較少'; }
        else if (j === 2) { b = H.ri(r, 12, 180); c = H.ri(r, 12, 180); a = b + c + H.ri(r, 20, 400); L = [a, '－', b, '－', c]; T = [a, '－', '(', b, '＋', c, ')']; why = '連減兩個數，等於減去這兩個數的和'; }
        else if (j === 3) { c = H.ri(r, 5, 90); b = c + H.ri(r, 5, 150); a = b + H.ri(r, 20, 400); L = [a, '－', b, '－', c]; T = [a, '－', '(', b, '－', c, ')']; why = '連減兩個數要減去兩數的「和」；減去兩數的「差」減得比較少'; }
        else if (j === 4) { a = b * c * H.ri(r, 2, 25); L = [a, '÷', b, '×', c]; T = [a, '÷', '(', b, '×', c, ')']; why = '「÷' + b + '×' + c + '」是除完再乘，「÷(' + b + '×' + c + ')」是除以兩數的積，不一樣'; }
        else { b = c * H.ri(r, 2, 9); a = H.ri(r, 3, 40); L = [a, '×', b, '÷', c]; T = [a, '×', '(', b, '÷', c, ')']; why = '乘除混合時，' + b + '÷' + c + ' 除得盡，先算後面的乘除，答案一樣'; }
        if (H.ri(r, 0, 1)) { var t0 = L; L = T; T = t0; }
        var lv = nice(L), tv = nice(T); if (lv == null || tv == null) return null;
        var ans = lv === tv ? '一樣大' : lv > tv ? '左邊的算式比較大' : '右邊的算式比較大';
        return H.Q('比一比「' + S(L) + '」和「' + S(T) + '」：這兩個算式的答案一樣大嗎？',
          why + '。算算看：' + steps(L) + '；' + steps(T) + '。',
          H.mc(ans, ['一樣大', '左邊的算式比較大', '右邊的算式比較大']), { L: S(L), R: S(T) });
      } },
      // d2 選擇（每日第 2 題）：先算出答案，再判斷拿掉括號後答案會不會變
      { k: 'nobrk', d: 2, n: 6, f: function (r, _, i) {
        var j = i % 6, a, b, c, t, k;
        if (j === 0) { b = H.ri(r, 2, 12); c = H.ri(r, 2, 12); t = [H.ri(r, 10, 99), '＋', '(', b, '×', c, ')']; }
        else if (j === 1) { t = ['(', H.ri(r, 5, 60), '＋', H.ri(r, 2, 40), ')', '×', H.ri(r, 2, 9)]; }
        else if (j === 2) { c = H.ri(r, 2, 9); k = H.ri(r, 2, 12); t = [k + H.ri(r, 10, 120), '－', '(', c * k, '÷', c, ')']; }
        else if (j === 3) { b = H.ri(r, 12, 150); c = H.ri(r, 5, 99); t = [b + c + H.ri(r, 10, 300), '－', '(', b, '＋', c, ')']; }
        else if (j === 4) { c = H.ri(r, 2, 9); t = [H.ri(r, 10, 99), '＋', '(', c * H.ri(r, 2, 12), '÷', c, ')']; }
        else { b = H.ri(r, 2, 9); c = H.ri(r, 2, 9); t = [b * c * H.ri(r, 2, 20), '÷', '(', b, '×', c, ')']; }
        var ans = nice(t), u = noP(t), np = nice(u); if (ans == null || np == null) return null;
        var same = ans === np, w = same ? ltr(t) : H.R(np);   // 錯的那個數：一樣的題用「由左往右硬算」，會變的題用「拿掉括號後」的數
        if (w[1] !== 1 || w[0] < 0 || w[0] === ans) return null;
        var X = String(ans), W = String(w[0]), Y = '，拿掉括號答案一樣', N = '，拿掉括號答案會變';
        return H.Q('先算出「' + S(t) + '」的答案，再判斷：把括號拿掉，寫成「' + S(u) + '」，答案會一樣嗎？',
          '括號裡先算：' + steps(t) + '。拿掉括號：' + steps(u) + '。' + (same ? '本來就是先乘除、後加減，括號裡的乘除拿掉括號也是先算，所以答案一樣（這組括號可以省略）。' : '拿掉括號，計算的順序就變了，答案不一樣，所以這組括號不能省略。'),
          H.mc(X + (same ? Y : N), [X + (same ? N : Y), W + Y, W + N]), { t: S(t), u: S(u) });
      } },
      // d1 簡便算法（每日第 3 題）：加法湊整、連減＝減去兩數的和、連除＝除以兩數的積，只填答案
      // 2026-12-10 加分配律（紙本作業常錯）：quick6～8＝兩項同乘數、三項同乘數、好算的數（105×1998）；quick0～5 不動（錯題 id 不變）
      { k: 'quick', d: 1, n: 9, f: function (r, _, i) {
        if (i >= 6) return distQ(r, i - 6);
        var j = i % 3, T, a, b, c, t, ans, why, err;
        if (j < 2) { T = 100 * H.ri(r, 1, 5); b = H.ri(r, 11, T - 11); if (b % 10 === 0) return null; c = T - b; }
        if (j === 0) {
          a = H.ri(r, 101, 899); t = [a, '＋', b, '＋', c]; ans = a + T;
          why = b + '＋' + c + ' 剛好湊成 ' + T + '，先加這兩個：' + a + '＋(' + b + '＋' + c + ')＝' + a + '＋' + T + '＝' + ans + '。';
          err = [[a + T - 100, b + '＋' + c + ' 個位、十位湊整後要進位到百位；減回去驗算看看。'], [a + b, c + ' 還沒加。']];
        } else if (j === 1) {
          a = T + H.ri(r, 50, 800); t = [a, '－', b, '－', c]; ans = a - T;
          why = '連減兩個數＝減去兩數的和：' + a + '－(' + b + '＋' + c + ')＝' + a + '－' + T + '＝' + ans + '。加回去驗算：' + ans + '＋' + T + '＝' + a + '。';
          err = [[a - Math.abs(b - c), '連減兩個數要減去兩數的「和」，不是差。'], [a - T + 100, '括號裡的和加錯了？加回去驗算：答案＋減掉的數要等於被減數。'], [a - T - 100, '括號裡的和加錯了？加回去驗算：答案＋減掉的數要等於被減數。']];
        } else {
          var p = H.pick(r, [[4, 25], [25, 4], [5, 20], [20, 5], [2, 50], [50, 2], [125, 8], [8, 125], [4, 250], [2, 5]]); b = p[0]; c = p[1]; ans = H.ri(r, 3, 60); a = b * c * ans; t = [a, '÷', b, '÷', c];
          why = '連除兩個數＝除以兩數的積：' + a + '÷(' + b + '×' + c + ')＝' + a + '÷' + b * c + '＝' + ans + '。乘回去驗算：' + ans + '×' + b * c + '＝' + a + '。';
          err = [[ans * 10, '多了一個 0？乘回去驗算：商×除數要等於被除數。'], [H.R(ans, 10), '少了一個 0？乘回去驗算：商×除數要等於被除數。'], [H.R(a * c, b), '連除兩個數要除以兩數的「積」。']];
        }
        return H.Q('用簡便算法算：' + S(t) + '＝？', why, H.num(ans, { err: E(ans, nat(err)) }), { e: S(t) });
      } },
      // d2 價目表應用題（每日第 4 題）：先選對算式（3 選 1），再算答案
      { k: 'menu', d: 2, n: 6, f: function (r, _, i) {
        var j = i % 3, its = H.shuffle(MENU, r).slice(0, 3).map(function (x) { return x.slice(0, 4).concat([H.ri(r, x[2], x[3])]); });
        var A = its[0], B = its[1], p = A[4], q = B[4], x = H.ri(r, 2, 6), y = H.ri(r, 2, 6), m, R0, W, ans, u, why, err, qq;
        if (p === q) return null;
        if (j === 0) {
          m = H.pick(r, [200, 500, 1000]); var cost = x * p + y * q; if (cost >= m) return null; ans = m - cost; u = '元';
          qq = '媽媽買了 ' + x + ' ' + A[1] + A[0] + '和 ' + y + ' ' + B[1] + B[0] + '，付了 ' + m + ' 元，應該找回幾元？';
          R0 = [m, '－', '(', x, '×', p, '＋', y, '×', q, ')']; W = [[m, '－', x, '×', p, '＋', y, '×', q], [m, '－', '(', x, '＋', y, ')', '×', p]];
          why = '花掉的錢要先算，所以加括號：' + steps(R0) + '（元）。';
          err = [[cost, '這是花掉的錢，題目問的是找回幾元。'], [m - x * p + y * q, '括號要包住全部花掉的錢，兩樣都要減掉。']];
        } else if (j === 1) {
          if (x * p <= y * q) return null; ans = x * p - y * q; u = '元';
          qq = '買 ' + x + ' ' + A[1] + A[0] + '比買 ' + y + ' ' + B[1] + B[0] + '多花幾元？';
          R0 = [x, '×', p, '－', y, '×', q]; W = [[x, '×', p, '＋', y, '×', q], [x, '×', q, '－', y, '×', p]];
          why = '兩樣分別算出要花的錢，再相減；先乘後減，不用加括號：' + steps(R0) + '（元）。';
          err = [[x * p + y * q, '題目問「多花幾元」，要相減。'], [x * q - y * p, '兩樣東西的單價對調了，再對一次價目表：' + A[0] + '一' + A[1] + '、' + B[0] + '一' + B[1] + '各是幾元？']];
        } else {
          ans = H.ri(r, 2, 8); m = x * p + ans * q;
          if (m > 1000) return null; u = B[1];
          qq = '小華帶了 ' + m + ' 元，先買 ' + x + ' ' + A[1] + A[0] + '，剩下的錢全部買' + B[0] + '，可以買幾' + B[1] + '？';
          R0 = ['(', m, '－', x, '×', p, ')', '÷', q]; W = [[m, '－', x, '×', p, '÷', q], [m, '÷', q, '－', x, '×', p]];
          why = '剩下的錢要先算，所以加括號：' + steps(R0) + '（' + u + '）。';
          err = [[m - x * p, '這是剩下的錢，還要看可以買幾' + u + '。']];
        }
        var wr = others(R0, W); if (wr.length < 2) return null;
        return H.Q(qq + '（價錢看價目表）', why, H.num(ans, { suf: u, err: E(ans, nat(err)) }),
          { k: j, m: m, x: x, p: p, y: y, q: q }, { svg: menuSvg(its), setupOpts: [S(R0)].concat(wr.map(function (w) { return [S(w), 'g5setup']; })) });
      } },
      // d2 驗算型（每日第 5 題）：連除合併後掉了 0、連減合併後括號裡加錯 → 乘回去／加回去驗算
      { k: 'check', d: 2, n: 6, f: function (r, _, i) {
        var a, b, c, d, t, ans, why, err;
        if (i % 2 === 0) {
          b = H.ri(r, 3, 9); c = H.pick(r, [10, 20, 30, 50]); ans = 10 * H.ri(r, 2, 15); a = b * c * ans; t = [a, '÷', b, '÷', c];
          why = '連除＝除以兩數的積：' + a + '÷(' + b + '×' + c + ')＝' + a + '÷' + b * c + '＝' + ans + '。乘回去驗算：' + ans + '×' + b * c + '＝' + a + '，對得回去。';
          err = [[ans / 10, '少了一個 0！乘回去驗算：商×除數要等於被除數。'], [ans * 10, '多了一個 0！乘回去驗算：商×除數要等於被除數。'], [H.R(a * c, b), '連除要除以兩數的「積」，不是除完再乘。']];
          return H.Q('先把除數合併再算，算完記得「乘回去驗算」：' + S(t) + '＝？', why, H.num(ans, { err: E(ans, nat(err)) }), { e: S(t) });
        }
        b = H.ri(r, 101, 299); if (b % 10 === 0) return null; c = 100 * H.ri(r, Math.floor(b / 100) + 2, 6) - b; d = 10 * H.ri(r, 11, 49); if (d % 100 === 0) return null;
        var sum = b + c + d; a = sum + H.ri(r, 100, 900); ans = a - sum; t = [a, '－', b, '－', c, '－', d];
        why = '連減＝減去括號裡的和：' + a + '－(' + b + '＋' + c + '＋' + d + ')＝' + a + '－' + sum + '＝' + ans + '。加回去驗算：' + ans + '＋' + sum + '＝' + a + '，對得回去。';
        err = [[a - (sum - d % 100), '括號裡加錯了（' + d + ' 的十位沒加進去？）。加回去驗算：答案＋減掉的數要等於被減數。'], [a - sum + 100, '括號裡的和加錯了。加回去驗算：答案＋減掉的數要等於被減數。'], [a - sum - 100, '括號裡的和加錯了。加回去驗算：答案＋減掉的數要等於被減數。']];
        return H.Q('用「減去括號裡的和」來算，算完記得「加回去驗算」：' + S(t) + '＝？', why, H.num(ans, { err: E(ans, nat(err)) }), { e: S(t) });
      } }
    ],
    // 每日四則運算 5 題：DAILY 每個題型從題庫挑 1 題（依日期 YYMMDD 固定），照 DAILY 的順序
    daily: function (day) { return DAILY.map(function (k) { var qs = MG.bank('g5a8').filter(function (q) { return q.k === k; }); return qs[MG.hash('g5a8|daily|' + day + '|' + k) % qs.length]; }); }
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
