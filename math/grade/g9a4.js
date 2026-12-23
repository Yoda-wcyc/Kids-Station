/* 國三 九上 1-4 相似三角形的應用與三角比（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：用影子、鏡子、標竿量高度；sin A、cos A、tan A 是哪兩邊的比；30、45、60 度的邊長比。不考：其他角度的三角比數值、sin²＋cos²＝1 這類公式、鈍角。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖都照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, simp = H.simp, show = H.exShow;
  var F3 = ['sin', 'cos', 'tan'], DEF = { sin: '對邊÷斜邊', cos: '鄰邊÷斜邊', tan: '對邊÷鄰邊' };
  var TR = [[8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37]];           // 動畫用過 3-4-5、5-12-13，盡量避開
  var fr = function (a, b) { return '[[' + a + '/' + b + ']]'; };
  var ten = function (n) { return String(n / 10); };                          // 長度用 0.1 公尺當單位來算，不會有小數誤差
  // 直角三角形：n＝三個頂點的名字（要看的銳角、另一個銳角、直角），opp＝對邊、adj＝鄰邊；r 給了就隨機轉方向、翻面
  function rt(opp, adj, n, r) {
    var P = {}, s = r && r() < 0.5 ? -1 : 1, d = r ? 15 * H.ri(r, 0, 23) : 0;
    P[n[0]] = G.turn([adj * s, 0], [0, 0], d); P[n[1]] = G.turn([0, opp], [0, 0], d); P[n[2]] = [0, 0]; return P;
  }
  // 畫一個直角三角形 ABC（C 是直角）；o 其他照 H.fig
  function tri(P, o) { var q = { pt: P, seg: ['ABCA'], right: ['ACB'], fill: ['ABC'], label: '直角三角形 ABC' }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  // 三邊 → 三角比 [分子, 分母]
  function ratio(f, p, q, c) { return f === 'sin' ? [p, c] : f === 'cos' ? [q, c] : [p, q]; }
  var str = function (x) { return simp(x[0] + '/' + x[1]); };
  // 影子圖：小的 [高, 影]、大的 [高, 影]，字給 [小高, 小影, 大高, 大影]
  function shade(a, b, t, m) {
    var x = a[1] + b[1] * 0.3 + 0.4, P = { a: [0, a[0]], b: [0, 0], c: [a[1], 0], d: [x, b[0]], e: [x, 0], f: [x + b[1], 0] };
    if (m) Object.keys(P).forEach(function (k) { P[k] = [-P[k][0], P[k][1]]; });
    return H.fig({ pt: P, seg: ['bf', ['ab', 'g'], ['de', 'g'], 'ac-', 'df-'], right: ['abc', 'def'], len: [['ab', t[0]], ['bc', t[1]], ['de', t[2]], ['ef', t[3]]], label: '兩個東西和它們的影子' });
  }

  MG.unit({
    id: 'g9a4', pending: '待課本核對', e0: 'trigsd',
    cards: [
      { t: '同一時間，太陽光的方向一樣，「高度：影長」也都一樣。',
        ex: '木棍高 1.2 公尺，影長 0.9 公尺；樹的影長 3.6 公尺。3.6÷0.9＝4 倍，樹高 1.2×4＝<b>4.8 公尺</b>。',
        why: '光線和地面的夾角一樣，東西又都垂直地面，兩個直角三角形有兩個角一樣大，所以相似，對應邊成比例。',
        svg: shade([1.2, 0.9], [4.8, 3.6], ['1.2', '0.9', '4.8', '3.6']) },
      { t: '先找到要看的角：正對面是對邊，旁邊那條股是鄰邊，直角對面是斜邊。sin A＝[[對邊/斜邊]]、cos A＝[[鄰邊/斜邊]]、tan A＝[[對邊/鄰邊]]。',
        ex: '圖中 ∠A 的對邊是 8，鄰邊是 15，斜邊是 17：sin A＝<b>[[8/17]]</b>、cos A＝<b>[[15/17]]</b>、tan A＝<b>[[8/15]]</b>。',
        why: '換成看 ∠B，對邊就變成 15，鄰邊變成 8。角換了，對邊、鄰邊要重新找，斜邊不變。',
        svg: tri(rt(8, 15, 'ABC'), { ang: [['BAC', '']], len: [['BC', '8'], ['AC', '15'], ['AB', '17']] }) },
      { t: '角度一樣，三角比就一樣，跟三角形的大小沒有關係。',
        ex: '7、24、25 的三角形，sin A＝[[7/25]]。每邊放大 2 倍變成 14、48、50，sin A＝[[14/50]]＝<b>[[7/25]]</b>。',
        why: '放大時分子、分母同時乘上一樣的倍數，一除就約掉了。所以三角比是「角度」的性質。' },
      { t: '45 度的直角三角形：邊長比是 1：1：√{2}。',
        ex: '一股是 7，斜邊是 <b>7√{2}</b>。sin 45°＝[[1/√{2}]]＝<b>[[√{2}/2]]</b>，tan 45°＝<b>1</b>。',
        why: '兩個銳角都是 45 度，所以兩股一樣長。用畢氏定理：1²＋1²＝2，斜邊是 √{2}。',
        svg: tri(rt(7, 7, 'ABC'), { ang: [['BAC', '45°'], ['ABC', '45°']], len: [['BC', '7'], ['AC', '7'], ['AB', '7√2']] }) },
      { t: '30、60、90 度的三角形：對面的邊依序是 1：√{3}：2，斜邊是最短邊的 2 倍。',
        ex: '最短邊是 4，斜邊是 <b>8</b>，另一股是 <b>4√{3}</b>。cos 30°＝<b>[[√{3}/2]]</b>、tan 60°＝<b>√{3}</b>。',
        why: '它是半個正三角形。30 度對面是半條底邊，所以是斜邊的一半；另一股用畢氏定理：2²−1²＝3，是 √{3}。',
        svg: tri(rt(4, 4 * Math.sqrt(3), 'ABC'), { ang: [['BAC', '30°'], ['ABC', '60°']], len: [['BC', '4'], ['AC', '4√3'], ['AB', '8']] }) }
    ],
    learn: [
      { steps: 'A', title: '用鏡子量旗桿', k: ['mir'], frames: [
        { t: '鏡子平放在地上。小安往後退，直到在鏡子裡剛好看到旗桿的頂端。', svg: mirror(15, 20, 60, ['', '', '', '？']) },
        { t: '光照到鏡子再彈出去，兩邊和地面的夾角一樣大。人和旗桿都垂直地面，所以兩個直角三角形相似。', svg: mirror(15, 20, 60, ['', '', '', '？'], 1) },
        { t: '量得到的有三段：眼睛高 1.5 公尺、人到鏡子 2 公尺、鏡子到旗桿 6 公尺。', svg: mirror(15, 20, 60, ['1.5', '2', '6', '？'], 1) },
        { t: '地上的兩段是對應邊，6 是 2 的 3 倍。高度也要是 3 倍。', m: '旗桿高＝1.5×3＝4.5 公尺', svg: mirror(15, 20, 60, ['1.5', '2', '6', '4.5'], 1) }] },
      { steps: 'B', title: '給一個三角比，找出另一個', k: ['find'], frames: [
        { t: '∠C 是直角，cos A＝[[20/29]]。想知道 tan A，先畫一個三角形。', svg: tri(rt(21, 20, 'ABC'), { ang: [['BAC', '']] }) },
        { t: 'cos A 是鄰邊÷斜邊。大小不影響比值，就讓鄰邊是 20、斜邊是 29。', svg: tri(rt(21, 20, 'ABC'), { ang: [['BAC', '']], len: [['AC', '20'], ['AB', '29'], ['BC', '？']] }) },
        { t: '還缺對邊，用畢氏定理算。', m: '√{29²−20²}＝√{441}＝21', svg: tri(rt(21, 20, 'ABC'), { ang: [['BAC', '']], len: [['AC', '20'], ['AB', '29'], ['BC', '21']] }) },
        { t: 'tan A 是對邊÷鄰邊。', m: 'tan A＝[[21/20]]' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'sh', d: 1, n: 5, f: function (r, H, i) {
        var o = H.pick(r, [['竹竿', '旗桿', [20, 24]], ['小安', '路燈', [15, 16]], ['木棍', '大樹', [12, 15]]]), h = H.pick(r, o[2]), s = H.pick(r, [8, 10, 12, 15, 16, 20, 24, 25]), k2 = H.pick(r, [5, 6, 7, 8]), S = s * k2 / 2, T = h * k2 / 2, k = k2 / 2, back = i % 2;
        if (s === h || S % 1 || T % 1 || S > 80 || s > 2 * h || h > 2 * s) return null;
        return H.Q('同一時間，' + o[0] + '高 ' + ten(h) + ' 公尺，影長 ' + ten(s) + ' 公尺。' + (back ? o[1] + '高 ' + ten(T) + ' 公尺，影長是幾公尺？' : o[1] + '的影長是 ' + ten(S) + ' 公尺，' + o[1] + '高幾公尺？'),
          '太陽光的方向一樣，兩個三角形相似。' + (back ? '高度是 ' + ten(T) + '÷' + ten(h) + '＝' + k + ' 倍，影長也是：' + ten(s) + '×' + k + '＝<b>' + ten(S) + '</b> 公尺。' : '影長是 ' + ten(S) + '÷' + ten(s) + '＝' + k + ' 倍，高度也是：' + ten(h) + '×' + k + '＝<b>' + ten(T) + '</b> 公尺。'),
          H.num((back ? S : T) / 10, { suf: '公尺', err: back ? [[(s + T - h) / 10, '相似是「倍數」一樣，不是相差一樣多。', 'simmap'], [H.R(h * T, s * 10), '比例式放反了，高度要對高度、影長要對影長。', 'propseg']] : [[(h + S - s) / 10, '相似是「倍數」一樣，不是相差一樣多。', 'simmap'], [H.R(s * S, h * 10), '比例式放反了，高度要對高度、影長要對影長。', 'propseg']] }),
          { h: h, s: s, S: back ? null : S, T: back ? T : null }, { svg: shade([h / 10, s / 10], [T / 10, S / 10], [ten(h), ten(s), back ? ten(T) : '？', back ? '？' : ten(S)], r() < 0.5) });
      } },
      { k: 'tri', d: 1, n: 6, f: function (r, H, i) {
        var t = H.pick(r, TR.concat([[12, 16, 20], [15, 20, 25], [10, 24, 26]])), sw = r() < 0.5, p = sw ? t[1] : t[0], q = sw ? t[0] : t[1], c = t[2], f = F3[i % 3], at = i > 2 ? 'B' : 'A';   // p＝BC、q＝AC
        var o = at === 'A' ? p : q, a = at === 'A' ? q : p, x = ratio(f, o, a, c), ot = f === 'tan' ? ['sin', 'cos'] : f === 'sin' ? ['cos', 'tan'] : ['sin', 'tan'], ans = str(x), raw = fr(x[0], x[1]);
        return H.Q('直角三角形 ABC 中，∠C＝90 度，BC＝' + p + '，AC＝' + q + '，AB＝' + c + '。' + f + ' ' + at + ' 是多少？', '看 ∠' + at + '：對邊是 ' + o + '，鄰邊是 ' + a + '，斜邊是 ' + c + '。' + f + ' ' + at + '＝' + DEF[f] + '＝' + (show(ans) === raw ? '<b>' + raw + '</b>' : raw + '＝<b>' + show(ans) + '</b>') + '。',
          H.ex(ans, { err: [[str(ratio(ot[0], o, a, c)), '這是 ' + ot[0] + ' ' + at + '（' + DEF[ot[0]] + '）。', 'trigsd'], [str(ratio(ot[1], o, a, c)), '這是 ' + ot[1] + ' ' + at + '（' + DEF[ot[1]] + '）。', 'trigsd'], [simp(x[1] + '/' + x[0]), '分子、分母放反了。', 'trigsd']] }), { p: p, q: q, f: f, at: at },
          { svg: tri(rt(p, q, 'ABC', r), { ang: [[at === 'A' ? 'BAC' : 'ABC', '']], len: [['BC', String(p)], ['AC', String(q)], ['AB', String(c)]] }) });
      } },
      { k: 'opp', d: 1, n: 4, f: function (r, H, i) {
        var n = H.pick(r, ['PQR', 'DEF', 'XYZ', 'RST']), m = H.shuffle(n.split(''), r), a = m[0], b = m[1], c = m[2], sg = function (x, y) { return [x, y].sort().join(''); }, O = sg(b, c), A = sg(a, c), Y = sg(a, b), p = H.ri(r, 5, 9), q = H.ri(r, 7, 10), P = rt(p, q, m, r), v = { P: P, a: a, c: c, i: i }; if (p === q) return null;   // 45 度時對邊、鄰邊一樣長
        var svg = H.fig({ pt: P, seg: [a + b + c + a], right: [a + c + b], ang: [[b + a + c, '']], fill: [n], label: '直角三角形 ' + n });
        if (i === 3) return H.Q('直角三角形 ' + n + ' 中，∠' + c + '＝90 度。sin ' + a + ' 是哪兩條邊的比？', 'sin 是對邊÷斜邊。∠' + a + ' 的對邊是 ' + O + '，斜邊是直角對面的 ' + Y + '，所以是 <b>' + fr(O, Y) + '</b>。',
          H.mce(O + '/' + Y, [[A + '/' + Y, 'trigsd'], [O + '/' + A, 'trigsd'], [Y + '/' + O, 'trigsd']], function (x) { return '[[' + x + ']]'; }), v, { svg: svg });
        var w = ['對邊', '鄰邊', '斜邊'][i], ans = [O, A, Y][i];
        return H.Q('直角三角形 ' + n + ' 中，∠' + c + '＝90 度。' + (i === 2 ? '哪一條是斜邊？' : '看 ∠' + a + ' 的時候，哪一條是' + w + '？'), ['∠' + a + ' 的正對面，就是不碰到 ' + a + ' 的那一條：<b>' + O + '</b>。', '∠' + a + ' 旁邊有兩條邊，' + Y + ' 是斜邊，另一條 <b>' + A + '</b> 才是鄰邊。', '斜邊在直角 ∠' + c + ' 的正對面，也是最長的一條：<b>' + Y + '</b>。'][i],
          H.mce(ans, [O, A, Y].filter(function (x) { return x !== ans; }).map(function (x) { return [x, 'trigsd']; })), v, { svg: svg });
      } },
      { k: 'sp', d: 1, n: 4, f: function (r, H, i) {
        // [函數, 角度, 答案, 另外兩種寫錯的值, 反過來的值]
        var L = [['cos', 30, '√3/2', ['1/2', '這是 sin 30°。30 度對面的邊是最短的，鄰邊是 √{3} 那一條。'], ['√3/3', '這是 tan 30°，cos 要除以斜邊。']], ['tan', 60, '√3', ['√3/2', '這是 sin 60°，tan 要除以鄰邊，不是斜邊。'], ['√3/3', '分子、分母放反了，這是 tan 30°。']], ['cos', 45, '√2/2', ['1/2', '斜邊是一股的 √{2} 倍，不是 2 倍。'], ['√2', '分子、分母放反了，斜邊要放在分母。']], ['tan', 30, '√3/3', ['√3', '分子、分母放反了，這是 tan 60°。'], ['1/2', '這是 sin 30°，tan 要除以鄰邊。']], ['cos', 60, '1/2', ['√3/2', '這是 sin 60°。60 度的鄰邊是最短的那一條。'], ['2', '分子、分母放反了，斜邊要放在分母。']]];
        // 第 3 題固定問 sin（動畫也有這兩個值，但三個三角比都要練到）；45 度的 sin 和 cos 一樣大，不出
        var SN = [['sin', 30, '1/2', ['√3/2', '這是 cos 30°。30 度的對邊是最短的那一條。'], ['√3/3', '這是 tan 30°，sin 要除以斜邊。']], ['sin', 60, '√3/2', ['1/2', '這是 cos 60°。60 度的對邊是 √{3} 那一條，不是最短的。'], ['√3', '這是 tan 60°，sin 要除以斜邊。']]];
        var j = H.ri(r, 0, 4), x = i === 2 ? SN[j % 2] : L[(i + j) % 5], d = x[1], P = rt(Math.tan(d * Math.PI / 180) * 5, 5, 'ABC', r), o = d === 45 ? ['1', '1', '√{2}'] : d === 30 ? ['1', '√{3}', '2'] : ['√{3}', '1', '2'], q = x[0] === 'cos' ? [o[1], o[2]] : x[0] === 'sin' ? [o[0], o[2]] : [o[0], o[1]], raw = q[1] === '1' ? q[0] : fr(q[0], q[1]), a = show(x[2]);
        return H.Q('求 ' + x[0] + ' ' + d + '° 的值。（分母有根號的要有理化）', '三邊的比：對邊：鄰邊：斜邊＝' + o.join('：') + '。' + x[0] + ' 是' + DEF[x[0]] + '，所以是 ' + (raw === a ? '<b>' + a + '</b>' : raw + '＝<b>' + a + '</b>') + '。',
          H.ex(x[2], { keys: '√/', err: [[x[3][0], x[3][1], 'trigsd'], [x[4][0], x[4][1], 'trigsd']] }), { f: x[0], d: d }, { svg: tri(P, { ang: [['BAC', d + '°']] }) });
      } },
      // ---------- d2 ----------
      { k: 'inv', d: 2, n: 5, f: function (r, H, i) {
        // [三角比, 給哪一邊, 求哪一邊]：o 對邊 BC、a 鄰邊 AC、h 斜邊 AB
        var t = H.pick(r, TR.concat([[5, 12, 13]])), sw = r() < 0.5, k = H.ri(r, 2, 5), L = { o: sw ? t[1] : t[0], a: sw ? t[0] : t[1], h: t[2] }, N = { o: 'BC', a: 'AC', h: 'AB' }, W = { o: '對邊', a: '鄰邊', h: '斜邊' };
        var c = [['sin', 'h', 'o'], ['cos', 'h', 'a'], ['tan', 'a', 'o'], ['sin', 'o', 'h'], ['tan', 'o', 'a']][i], x = ratio(c[0], L.o, L.a, L.h), g = L[c[1]] * k, ans = L[c[2]] * k, th = 'oah'.replace(c[1], '').replace(c[2], ''); if (ans > 90 || g > 90) return null;
        return H.Q('直角三角形 ABC 中，∠C＝90 度，' + c[0] + ' A＝' + fr(x[0], x[1]) + '，' + N[c[1]] + '＝' + g + ' 公分。' + N[c[2]] + ' 是幾公分？', c[0] + ' A 是' + DEF[c[0]] + '，' + W[c[1]] + '：' + W[c[2]] + '＝' + L[c[1]] + '：' + L[c[2]] + '。' + N[c[1]] + ' 是 ' + L[c[1]] + ' 的 ' + k + ' 倍，' + N[c[2]] + '＝' + L[c[2]] + '×' + k + '＝<b>' + ans + '</b> 公分。',
          H.num(ans, { suf: '公分', err: [[L[th] * k, '這是' + W[th] + ' ' + N[th] + '，題目問的是' + W[c[2]] + '。', 'trigsd'], [H.R(g * L[c[1]], L[c[2]]), '比例放反了，先想清楚誰是分子、誰是分母。', 'trigsd'], [L[c[2]], '[[' + x[0] + '/' + x[1] + ']] 是比，不是真正的長度，還要看放大幾倍。', 'propseg']] }), { x: x, f: c[0], g: g, from: c[1], to: c[2] },
          { svg: tri(rt(L.o * k, L.a * k, 'ABC', r), { ang: [['BAC', '']], len: [[N[c[1]], String(g)], [N[c[2]], '？']] }) });
      } },
      { k: 'side', d: 2, n: 6, f: function (r, H, i) {
        var a = H.ri(r, 3, 11), R3 = Math.sqrt(3), c = [
          function () { return [45, 'AC', a, 'AB', a + '√2', '45 度的三角形，斜邊是一股的 √{2} 倍', [[String(2 * a), '30、60 度的三角形，斜邊才是最短邊的 2 倍。'], [a + '√3', '√{3} 是 30、60 度那種三角形的比。']]]; },
          function () { return [45, 'AB', 2 * a, 'BC', a + '√2', '斜邊是一股的 √{2} 倍，所以一股＝' + 2 * a + '÷√{2}', [[String(a), '45 度的三角形，斜邊是一股的 √{2} 倍，不是 2 倍。'], [2 * a + '√2', '一股比斜邊短，要除以 √{2}，不是乘。']]]; },
          function () { return [30, 'BC', a, 'AC', a + '√3', '30 度對面的 BC 是最短邊，60 度對面的 AC 是它的 √{3} 倍', [[String(2 * a), '最短邊的 2 倍是斜邊 AB，不是 AC。'], [a + '√2', '√{2} 是 45 度那種三角形的比。']]]; },
          function () { return [60, 'AB', 2 * a, 'BC', a + '√3', '最短邊 AC 是斜邊的一半，等於 ' + a + '；60 度對面的 BC 是 AC 的 √{3} 倍', [[String(a), '斜邊的一半是 AC，在 30 度對面。'], [2 * a + '√3', '要先算出最短邊，再乘 √{3}。']]]; },
          function () { return [30, 'AC', 3 * a, 'BC', a + '√3', 'AC 是最短邊 BC 的 √{3} 倍，所以 BC＝' + 3 * a + '÷√{3}', [[simp(3 * a + '/2'), '一半要用斜邊來算，AC 不是斜邊。'], [3 * a + '√3', 'BC 比 AC 短，要除以 √{3}，不是乘。']]]; },
          function () { return [60, 'BC', 3 * a, 'AB', 2 * a + '√3', '最短邊 AC＝' + 3 * a + '÷√{3}＝' + show(a + '√3') + '，斜邊 AB 是 AC 的 2 倍', [[String(6 * a), '斜邊是最短邊的 2 倍，BC 不是最短邊。'], [a + '√3', '這是最短邊 AC，斜邊還要乘 2。']]]; }][i]();
        if (i === 1 && a === 4 || i === 3 && a === 6) return null;   // 動畫的小考用過
        var P = rt(Math.tan(c[0] * Math.PI / 180) * 6, 6, 'ABC', r);
        return H.Q('直角三角形 ABC 中，∠C＝90 度，∠A＝' + c[0] + ' 度，' + c[1] + '＝' + c[2] + ' 公分。' + c[3] + ' 是幾公分？（化成最簡根式）', c[5] + '，' + c[3] + '＝<b>' + show(c[4]) + '</b> 公分。',
          H.ex(c[4], { suf: '公分', keys: '√/', err: c[6].map(function (e) { return e.concat('trigsd'); }) }), { d: c[0], from: c[1], to: c[3], g: c[2] },
          { svg: tri(P, { ang: [['BAC', c[0] + '°']], len: [[c[1], String(c[2])], [c[3], '？']] }) });
      } },
      { k: 'mir', d: 2, n: 4, f: function (r, H, i) {
        var h, a, k2, b, T, m = r() < 0.5;
        if (i % 2) {   // 標竿：眼睛貼在地面
          h = H.pick(r, [12, 15, 18, 20]); a = H.pick(r, [10, 15, 20, 25]); b = a * H.pick(r, [3, 4, 5, 6]) / 2; T = h * (a + b) / a; if (b % 1 || T % 1 || h === a) return null;
          var P = { e: [0, 0], f: [a, 0], p: [a, h], g: [a + b, 0], t: [a + b, T] }; if (m) Object.keys(P).forEach(function (n) { P[n] = [-P[n][0], P[n][1]]; });
          return H.Q('小安在離樹一段距離的地方立一根 ' + ten(h) + ' 公尺的標竿。他趴下來，眼睛貼著地面看，標竿頂端和樹頂剛好在同一直線上。這時眼睛離標竿 ' + ten(a) + ' 公尺，標竿離樹 ' + ten(b) + ' 公尺。樹高幾公尺？', '小三角形和大三角形共用眼睛那個角，又都有直角，所以相似。大三角形的底是 ' + ten(a) + '＋' + ten(b) + '＝' + ten(a + b) + '，是 ' + ten(a) + ' 的 ' + (a + b) / a + ' 倍，樹高 ' + ten(h) + '×' + (a + b) / a + '＝<b>' + ten(T) + '</b> 公尺。',
            H.num(T / 10, { suf: '公尺', err: [[H.R(h * b, a * 10), '大三角形的底是從眼睛到樹，兩段要加起來。', 'propseg'], [(h + b) / 10, '相似是「倍數」一樣，不是相差一樣多。', 'simmap']] }), { h: h, a: a, b: b, pole: 1 },
            { svg: H.fig({ pt: P, seg: ['eg', 'et-', ['fp', 'g'], ['gt', 'g']], right: ['pfe', 'tge'], len: [['ef', ten(a)], ['fg', ten(b)], ['fp', ten(h)], ['gt', '？']], label: '眼睛、標竿和樹頂在一直線上' }) });
        }
        h = H.pick(r, [12, 14, 15, 16]); a = H.pick(r, [10, 15, 20, 25]); k2 = H.pick(r, [5, 6, 7, 8]); b = a * k2 / 2; T = h * k2 / 2; if (b % 1 || T % 1 || h === a || h === 15 && a === 20 && k2 === 6) return null;
        return H.Q('小樂把一面鏡子平放在地上，往後退到剛好在鏡子裡看到' + (i ? '旗桿' : '路燈') + '頂端。她的眼睛離地 ' + ten(h) + ' 公尺，腳離鏡子 ' + ten(a) + ' 公尺；鏡子離' + (i ? '旗桿' : '路燈') + ' ' + ten(b) + ' 公尺。' + (i ? '旗桿' : '路燈') + '高幾公尺？', '光在鏡子兩邊的夾角一樣大，兩個直角三角形相似。地上的距離是 ' + ten(b) + '÷' + ten(a) + '＝' + k2 / 2 + ' 倍，高度也是：' + ten(h) + '×' + k2 / 2 + '＝<b>' + ten(T) + '</b> 公尺。',
          H.num(T / 10, { suf: '公尺', err: [[H.R(h * a, b * 10), '比例放反了，' + ten(a) + ' 公尺對的是眼睛的高度。', 'simmap'], [H.R(h * (a + b), a * 10), '兩個三角形的底是 ' + ten(a) + ' 和 ' + ten(b) + '，不用加起來。', 'propseg'], [(h + b - a) / 10, '相似是「倍數」一樣，不是相差一樣多。', 'simmap']] }), { h: h, a: a, b: b }, { svg: mirror(h, a, b, [ten(h), ten(a), ten(b), '？'], 1, m) });
      } },
      { k: 'cmp', d: 2, n: 4, f: function (r, H, i) {
        var t = H.pick(r, TR), sw = r() < 0.5, p = sw ? t[1] : t[0], q = sw ? t[0] : t[1], f = F3[i % 3], k = H.pick(r, [3, 4, 5]), x = ratio(f, p, q, t[2]), fm = function (v) { return H.fmt(v); };
        if (i < 2) return H.Q('直角三角形 ABC 中，∠C＝90 度，BC＝' + p + '，AC＝' + q + '，AB＝' + t[2] + '。把三邊都' + (i ? '縮小成原來的 ' + fr(1, k) : '放大成 ' + k + ' 倍') + '，新三角形的 ' + f + ' A 是多少？', '三邊' + (i ? '縮小' : '放大') + '的倍數一樣，新舊三角形相似，∠A 沒有變。分子、分母的倍數會約掉，' + f + ' A 還是 <b>' + fr(x[0], x[1]) + '</b>。',
          H.mce(H.R(x[0], x[1]), [[H.R(x[0] * k, x[1]), 'trigsd'], [H.R(x[0], x[1] * k), 'trigsd'], [H.R(x[1], x[0]), 'trigsd']], fm), { p: p, q: q, f: f, k: i ? 1 / k : k }, { svg: tri(rt(p, q, 'ABC', r), { ang: [['BAC', '']], len: [['BC', String(p)], ['AC', String(q)], ['AB', String(t[2])]] }) });
        if (i === 2) {
          var P = rt(5, 8, 'ABC', r), Q = rt(3, 4.8, 'DEF', r), x0 = 15; Object.keys(Q).forEach(function (n) { P[n] = [Q[n][0] + x0, Q[n][1]]; }); if (r() < 0.5) Object.keys(P).forEach(function (n) { P[n] = [P[n][1], P[n][0]]; });
          return H.Q('兩個直角三角形中，∠C＝∠F＝90 度，∠A＝∠D。下面哪一個和 ' + f + ' A 一樣大？', '∠A＝∠D，又都有直角，兩個三角形相似，所以 ' + f + ' A＝' + f + ' D。∠D 的對邊是 EF，鄰邊是 DF，斜邊是 DE，' + f + ' D＝' + DEF[f] + '＝<b>' + fr('EF', 'DF') + '</b>。',
            H.mce('EF/DF', [['EF/DE', 'trigsd'], ['DF/EF', 'simmap'], ['DF/DE', 'trigsd']], function (s) { return '[[' + s + ']]'; }), { P: P, f: f }, { svg: H.fig({ pt: P, seg: ['ABCA', 'DEFD'], right: ['ACB', 'DFE'], ang: [['BAC', ''], ['EDF', '']], fill: ['ABC', 'DEF'], label: '兩個相似的直角三角形' }) });
        }
        var S = { same: '一樣大，因為角度沒有變', times: '變成 ' + k + ' 倍，因為邊長變長了', part: '變小，因為斜邊變得更長了', sq: '變成 ' + k * k + ' 倍，因為面積變大了' };
        return H.Q('小宇用影印機把一個直角三角形放大成 ' + k + ' 倍。同一個銳角的 cos，放大後會怎麼樣？', '放大不會改變角度。鄰邊和斜邊都變成 ' + k + ' 倍，一除就約掉，所以 cos <b>一樣大</b>。',
          H.mce('same', [['times', 'trigsd'], ['part', 'trigsd'], ['sq', 'simsq']], function (s) { return S[s]; }), { k: k, p: p, q: q });
      } },
      // ---------- d3 ----------
      { k: 'two', d: 3, n: 4, f: function (r, H, i) {
        // AD 垂直 BC：左右兩個特殊角的直角三角形共用 AD
        var m = i === 3 ? 2 * H.ri(r, 1, 4) : H.ri(r, 3, 10), B = [45, 45, 30, 60][i], C = [30, 30, 45, 45][i], cot = function (d) { return 1 / Math.tan(d * Math.PI / 180); }, h = 10, d = 15 * H.ri(r, 0, 23), s = r() < 0.5 ? -1 : 1, P = { A: [0, h], B: [-h * cot(B) * s, 0], C: [h * cot(C) * s, 0], D: [0, 0] };
        Object.keys(P).forEach(function (n) { P[n] = G.turn(P[n], [0, 0], d); });
        var c = [
          ['AB＝' + m + ' 公分。AC 是幾公分？', m + '√2', '公分', '共用的高 AD 先算。∠B＝45 度，AD＝' + m + '÷√{2}＝' + show(simp(m + '√2/2')) + '。∠C＝30 度，AC 是 AD 的 2 倍：', [[String(2 * m), '2 倍要用 AD 來算，不是用 AB。'], [simp(m + '√2/2'), '這是中間的高 AD，還要再算 AC。'], [m + '√3', 'AC 在 30 度的三角形裡是斜邊，等於 AD 的 2 倍。']], [['AB', String(m)], ['AC', '？']]],
          ['AC＝' + 2 * m + ' 公分。AB 是幾公分？', m + '√2', '公分', '共用的高 AD 先算。∠C＝30 度，AD 是 AC 的一半，等於 ' + m + '。∠B＝45 度，AB 是 AD 的 √{2} 倍：', [[2 * m + '√2', '要先把 AC 除以 2，算出 AD。'], [m + '√3', '∠B 是 45 度，斜邊是一股的 √{2} 倍。'], [String(m), '這是中間的高 AD，還要再算 AB。']], [['AC', String(2 * m)], ['AB', '？']]],
          ['AB＝' + 2 * m + ' 公分。BC 是幾公分？', m + '√3＋' + m, '公分', '∠B＝30 度，AD＝' + m + '、BD＝' + show(m + '√3') + '。∠C＝45 度，CD＝AD＝' + m + '。BC＝BD＋CD＝', [[m + '√3', '這只有 BD，還要加上 CD。'], [m + '√3＋' + 2 * m, 'CD 和 AD 一樣長，不是和 AB 一樣長。'], [2 * m + '√3', m + ' 和 ' + show(m + '√3') + ' 不是同類，不能合併。', 'radadd']], [['AB', String(2 * m)], ['BC', '？']]],
          ['BD＝' + m + ' 公分。三角形 ABC 的面積是多少平方公分？', simp('(' + m + '+' + m + '√3)*' + m + '√3/2'), '平方公分', '∠B＝60 度，AD＝' + show(m + '√3') + '；∠C＝45 度，CD＝AD＝' + show(m + '√3') + '。面積＝(' + m + '＋' + show(m + '√3') + ')×' + show(m + '√3') + '÷2＝', [[simp('(' + m + '+' + m + '√3)*' + m + '√3'), '三角形的面積還要除以 2。', 'areahf'], [simp(m + '*' + m + '√3/2'), '這只有左、右其中一塊 ABD，還要加上 ACD。', 'read']], [['BD', String(m)]]]
        ][i], ans = simp(c[1]);
        return H.Q('三角形 ABC 中，AD 垂直 BC 於 D，∠B＝' + B + ' 度，∠C＝' + C + ' 度，' + c[0], c[3] + '<b>' + show(ans) + '</b> ' + c[2] + '。',
          H.ex(ans, { suf: c[2], keys: '√/＋', err: c[4].map(function (e) { return e[2] ? e : e.concat('trigsd'); }) }), { i: i, m: m, B: B, C: C },
          { svg: H.fig({ pt: P, seg: ['ABCA', 'AD'], right: [i === 3 ? 'ADC' : 'ADB'], ang: [['ABC', B + '°'], ['ACB', C + '°']], len: c[5].filter(function (e) { return e[0] !== 'BC'; }), label: '三角形 ABC 和高 AD' }) });
      } },
      { k: 'find', d: 3, n: 3, f: function (r, H, i) {
        var t = H.pick(r, TR), sw = r() < 0.5, p = sw ? t[1] : t[0], q = sw ? t[0] : t[1], c = t[2], g = ['tan', 'sin', 'cos'][i], f = ['sin', 'cos', 'tan'][i], x = ratio(g, p, q, c), y = ratio(f, p, q, c), W = [['對邊', '鄰邊', '斜邊', p, q, c, '＋'], ['對邊', '斜邊', '鄰邊', p, c, q, '−'], ['鄰邊', '斜邊', '對邊', q, c, p, '−']][i], big = W[6] === '＋' ? W[3] : W[4], sm = W[6] === '＋' ? W[4] : W[3], o3 = F3.filter(function (n) { return n !== f && n !== g; })[0];
        if (f === 'tan' && p === 21 && q === 20) return null;   // 學頁的例子
        return H.Q('直角三角形 ABC 中，∠C＝90 度，' + g + ' A＝' + fr(x[0], x[1]) + '。' + f + ' A 是多少？', '讓' + W[0] + '是 ' + W[3] + '、' + W[1] + '是 ' + W[4] + '，用畢氏定理算出' + W[2] + '：√{' + big + '²' + W[6] + sm + '²}＝' + W[5] + '。' + f + ' A 是' + DEF[f] + '＝<b>' + fr(y[0], y[1]) + '</b>。',
          H.ex(str(y), { err: [[str(ratio(o3, p, q, c)), '這是 ' + o3 + ' A。' + f + ' 是' + DEF[f] + '。', 'trigsd'], [simp(y[1] + '/' + y[0]), '分子、分母放反了。', 'trigsd'], [str(x), g + ' A 和 ' + f + ' A 用的邊不一樣，要重新找。', 'trigsd']] }), { g: g, x: x, f: f }, { svg: tri(rt(p, q, 'ABC', r), { ang: [['BAC', '']] }) });
      } },
      { k: 'tf', d: 3, n: 3, f: function (r, H, i) {
        var T = [['tanbig', '有的銳角，tan 會比 1 大', '45 度時對邊和鄰邊一樣長，tan 是 1；角再大一點，對邊比鄰邊長，tan 就超過 1'], ['sinlt', '每個銳角的 sin 都比 1 小', 'sin 是對邊÷斜邊，斜邊一定比對邊長，所以比 1 小'], ['swap', '∠C＝90 度時，sin A＝cos B', '∠A 的對邊 BC 就是 ∠B 的鄰邊，斜邊又是同一條，所以 sin A 和 cos B 都是 BC÷AB']][i];
        var F = H.shuffle([['cosbig', '有的銳角，它的 cos 會比 1 還要大'], ['dbl', 'sin 60° 剛好是 sin 30° 的 2 倍'], ['tanlt', '每個銳角的 tan 都會比 1 還要小'], ['dec', '銳角越大，它的 sin 值就會越小'], ['scale', '三角形放大 3 倍，tan 也變 3 倍']], r).slice(0, 3), S = {}; F.concat([T]).forEach(function (x) { S[x[0]] = x[1]; });
        return H.Q('關於三角比，下面哪一句是對的？', T[2] + '。答案是「<b>' + T[1] + '</b>」。', H.mce(T[0], F.map(function (x) { return [x[0], 'trigsd']; }), function (k) { return S[k]; }), {});
      } },
      // ---------- 應用題 ----------
      { k: 'wFlag', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var s = H.pick(r, [4, 5, 6, 8, 12, 15]), T = H.ri(r, 40, 120), S = s * T / 10, o = ['旗桿', '操場旁的大樹'][i]; if (S % 1 || T % 10 === 0) return null;
        return H.Q('下課時，小安把 1 公尺的木尺直立在操場上，影長 ' + ten(s) + ' 公尺。同一時間，' + o + '的影長是 ' + ten(S) + ' 公尺。' + ['旗桿', '大樹'][i] + '高幾公尺？', '同一時間，影長和高度的比都一樣。1 公尺高的影長是 ' + ten(s) + '，所以高度是 ' + ten(S) + '÷' + ten(s) + '＝<b>' + ten(T) + '</b> 公尺。',
          H.num(T / 10, { suf: '公尺', err: [[H.R(S * s, 100), '1 公尺高的影長是 ' + ten(s) + '，要看 ' + ten(S) + ' 裡有幾個 ' + ten(s) + '，用除的。', 'setup'], [(S - s + 10) / 10, '相似是「倍數」一樣，不是相差一樣多。', 'simmap']] }), { s: s, S: S },
          { setupOpts: [ten(S) + '÷' + ten(s), [ten(S) + '×' + ten(s), 'setup'], [ten(s) + '÷' + ten(S), 'propseg']] });
      } },
      { k: 'wTree', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = H.pick(r, [[5, 4], [6, 5], [2, 3], [5, 6], [4, 5], [3, 5]]), m = H.ri(r, 2, 5), e = H.pick(r, [14, 15, 16]), d = t[1] * m, h = t[0] * m, a = h + e / 10; if (d < 6 || d > 20 || h < 5) return null;
        var P = { g: [0, 0], e: [0, e / 10], f: [d, e / 10], b: [d, 0], t: [d, a] }; if (r() < 0.5) Object.keys(P).forEach(function (n) { P[n] = [-P[n][0], P[n][1]]; });
        return H.Q('小宇站在離' + ['樹', '燈塔'][i] + ' ' + d + ' 公尺的地方，抬頭看' + ['樹頂', '塔頂'][i] + '。視線和水平線的夾角是 ∠A，tan A＝' + fr(t[0], t[1]) + '。小宇的眼睛離地 ' + ten(e) + ' 公尺，' + ['樹', '燈塔'][i] + '高幾公尺？', 'tan A 是對邊÷鄰邊，水平距離 ' + d + ' 公尺是鄰邊。眼睛以上的高度是 ' + d + '×' + fr(t[0], t[1]) + '＝' + h + '，再加上眼睛的高度：' + h + '＋' + ten(e) + '＝<b>' + ten(h * 10 + e) + '</b> 公尺。',
          H.num((h * 10 + e) / 10, { suf: '公尺', err: [[h, '這只有眼睛以上的高度，還要加上 ' + ten(e) + '。', 'read'], [H.add(H.R(d * t[1], t[0]), H.R(e, 10)), 'tan 放反了，高度是對邊，在分子。', 'trigsd']] }), { d: d, t: t, e: e },
          { setupOpts: [d + '×' + fr(t[0], t[1]) + '＋' + ten(e), [d + '×' + fr(t[0], t[1]), 'read'], [d + '×' + fr(t[1], t[0]) + '＋' + ten(e), 'trigsd']],
            svg: H.fig({ pt: P, seg: ['gb', ['eg', 'g'], ['bt', 'g'], 'ef-', 'et'], right: ['efb'], ang: [['fet', 'A']], len: [['gb', String(d)]], label: '眼睛、樹頂和水平線' }) });
      } },
      { k: 'wSlide', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        if (i) { var h2 = H.pick(r, [12, 14, 16, 18, 22]), P2 = rt(h2, h2 * Math.sqrt(3), 'ABC'); return H.Q('公園的溜滑梯，滑道和地面的夾角是 30 度，頂端離地 ' + ten(h2) + ' 公尺。滑道長幾公尺？', '滑道是斜邊，' + ten(h2) + ' 公尺是 30 度的對邊，也就是斜邊的一半。滑道長 ' + ten(h2) + '×2＝<b>' + ten(2 * h2) + '</b> 公尺。',
          H.num(h2 / 5, { suf: '公尺', err: [[h2 / 20, '滑道是最長的斜邊，要乘 2，不是除以 2。', 'trigsd'], [h2 / 10, 'sin 30° 是 [[1/2]]，高度和滑道不一樣長。', 'trigsd']] }), { h: h2, s: [1, 2] }, { setupOpts: [ten(h2) + '×2', [ten(h2) + '÷2', 'trigsd'], [ten(h2) + '×√{3}', 'trigsd']], svg: tri(P2, { ang: [['BAC', '30°']], len: [['BC', ten(h2)], ['AB', '？']], label: '溜滑梯' }) }); }
        var t = H.pick(r, [[7, 25, 24], [8, 17, 15], [5, 13, 12]]), k = H.ri(r, 2, 4), h = t[0] * k, L = t[1] * k; if (h < 12 || h > 24) return null;
        return H.Q('公園的溜滑梯，滑道和地面的夾角是 ∠A，sin A＝' + fr(t[0], t[1]) + '。頂端離地 ' + ten(h) + ' 公尺，滑道長幾公尺？', '滑道是斜邊，離地的高度是 ∠A 的對邊。對邊：斜邊＝' + t[0] + '：' + t[1] + '，滑道長 ' + ten(h) + '×' + fr(t[1], t[0]) + '＝<b>' + ten(L) + '</b> 公尺。',
          H.num(L / 10, { suf: '公尺', err: [[t[2] * k / 10, '這是地面上的長度（鄰邊），滑道是斜邊。', 'trigsd'], [H.R(h * t[0], t[1] * 10), '滑道是斜邊，會比高度長，要用除的。', 'trigsd']] }), { h: h, s: [t[0], t[1]] },
          { setupOpts: [ten(h) + '÷' + fr(t[0], t[1]), [ten(h) + '×' + fr(t[0], t[1]), 'trigsd'], [ten(h) + '÷' + fr(t[0], t[2]), 'trigsd']], svg: tri(rt(h, t[2] * k, 'ABC'), { ang: [['BAC', '']], len: [['BC', ten(h)], ['AB', '？']], label: '溜滑梯' }) });
      } },
      { k: 'wKite', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var L = 2 * H.ri(r, 8, 24), w = i ? [45, 2] : [60, 3], a = L / 2, x = w[0] * Math.PI / 180, P = { h: [0, 0], k: [L * Math.cos(x), L * Math.sin(x)], f: [L * Math.cos(x), 0] }; if (r() < 0.5) Object.keys(P).forEach(function (n) { P[n] = [-P[n][0], P[n][1]]; });
        return H.Q('小安放風箏，把線拉直後放出 ' + L + ' 公尺，線和水平線的夾角是 ' + w[0] + ' 度。小安的手離地 1 公尺，風箏離地幾公尺？（化成最簡根式）', '線是斜邊，手以上的高度是 ' + w[0] + ' 度的對邊：' + L + '×sin ' + w[0] + '°＝' + L + '×' + fr('√{' + w[1] + '}', 2) + '＝' + show(a + '√' + w[1]) + '。再加上手的高度 1 公尺：<b>' + show(a + '√' + w[1] + '＋1') + '</b> 公尺。',
          H.ex(simp(a + '√' + w[1] + '＋1'), { suf: '公尺', keys: '√/＋', err: [[a + '√' + w[1], '這是手以上的高度，還要加上手離地的 1 公尺。', 'read'], [simp(a + '＋1'), i ? 'sin 45° 不是一半，30 度的對邊才是斜邊的一半。' : '斜邊的一半是水平距離，不是高度。', 'trigsd'], [simp(L + '√' + w[1] + '＋1'), 'sin ' + w[0] + '° 的分母還有 2，要除以 2。', 'calc']] }), { L: L, d: w[0] },
          { setupOpts: [L + '×' + fr('√{' + w[1] + '}', 2) + '＋1', [L + '×' + fr(1, 2) + '＋1', 'trigsd'], [L + '×' + fr('√{' + w[1] + '}', 2), 'read']], svg: H.fig({ pt: P, seg: ['hk', 'hf-', 'fk-'], right: ['hfk'], dot: 'hk', ang: [['fhk', w[0] + '°']], len: [['hk', String(L)]], label: '手、風箏和水平線' }) });
      } }
    ],
    lit: [{ id: 'g9a4-L1',
      ctx: { cap: '量校門口的樹', text: '小安想知道校門口的老樹有多高，可是爬不上去。早上 9 點，他直直站好，身高 1.6 公尺，影長 1.2 公尺；同一時間，樹的影長是 7.2 公尺。', svg: shade([1.6, 1.2], [9.6, 7.2], ['1.6', '1.2', '？', '7.2']), src: '數字是假設的' },
      qs: [
        { q: '這棵樹高幾公尺？', d: 1, t: 'num', a: H.R(96, 10), suf: '公尺', err: [[H.R(76, 10), '相似是「倍數」一樣，不是相差一樣多。', 'simmap'], [H.R(54, 10), '比例放反了，1.2 是影長，1.6 才是高度。', 'propseg']], why: '同一時間，光線的方向一樣，兩個三角形相似。影長是 7.2÷1.2＝6 倍，樹高 1.6×6＝<b>9.6</b> 公尺。', v: { h: 1.6, s: 1.2, S: 7.2 } },
        { q: '下午 4 點，太陽變低了，小安的影長變成 2 公尺。這時候樹的影長是幾公尺？', d: 2, t: 'num', a: H.R(12), suf: '公尺', err: [[H.R(8), '小安的影子多了 0.8 公尺，樹比較高，影子會多更多，要用倍數算。', 'simmap'], [H.R(72, 10), '太陽的方向變了，樹的影長也會變。', 'read'], [H.R(432, 100), '影子變長了，倍數放反了。', 'propseg']], why: '同一時間，樹的影長一直是小安影長的 7.2÷1.2＝6 倍。下午是 2×6＝<b>12</b> 公尺。', v: { s: 1.2, S: 7.2, s2: 2 } },
        { q: '陰天沒有影子。小安的眼睛離地 1.5 公尺，他拿 45 度的三角板，讓一股保持水平，眼睛沿著斜邊往上看。他要離樹幹幾公尺，才會剛好看到樹頂？', d: 3, t: 'num', a: H.R(81, 10), suf: '公尺', err: [[H.R(96, 10), '三角板是從眼睛的高度開始看的，要先扣掉 1.5 公尺。', 'read'], [H.R(111, 10), '眼睛以上的高度要用減的，不是加。', 'read'], [H.R(405, 100), '45 度的三角形，兩股一樣長，不是一半。', 'trigsd']], why: '樹高 1.6×(7.2÷1.2)＝9.6 公尺，眼睛以上是 9.6−1.5＝8.1。45 度的直角三角形兩股一樣長，所以離樹幹也是 <b>8.1</b> 公尺。', v: { h: 1.6, s: 1.2, S: 7.2, e: 1.5 } }
      ] }]
  });

  // 鏡子圖：h 眼睛高、a 人到鏡子、b 鏡子到桿子（0.1 公尺）；t 四個字：眼睛高、a、b、桿子高；eq 畫兩個一樣大的角
  function mirror(h, a, b, t, eq, m) {
    var P = { e: [-a, h], f: [-a, 0], m: [0, 0], g: [b, 0], t: [b, h * b / a] }; if (m) Object.keys(P).forEach(function (n) { P[n] = [-P[n][0], P[n][1]]; });
    return H.fig({ pt: P, seg: ['fg', ['fe', 'g'], ['gt', 'g'], 'emt'], right: ['efm', 'tgm'], ang: eq ? [['emf', ''], ['tmg', '']] : [], dot: 'm', len: [['fe', t[0]], ['fm', t[1]], ['mg', t[2]], ['gt', t[3]]].filter(function (x) { return x[1]; }), label: '人、地上的鏡子和桿子' });
  }
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
