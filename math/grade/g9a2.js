/* 國三 九上 1-2 比例線段（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：平行線截出一樣的比、反過來判斷平行、三角形兩邊中點的連線、同高的面積比。不考：相似的判斷（g9a3）、量高度（g9a4）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。每題都有圖，長度照數字畫；上段等於下段（1：1）一律不出。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, R = H.R;
  // 整張圖轉一個隨機的角度、隨機翻面，每題的方向才不會一樣
  function spin(r, p) { var t = H.ri(r, 0, 359), f = r() < 0.5 ? -1 : 1, o = {}; Object.keys(p).forEach(function (k) { o[k] = G.turn([p[k][0] * f, p[k][1]], [0, 0], t); }); return o; }
  function mix(p, o) { var q = { pt: p }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  // 三角形 ABC：知道 AB、AC 和 ∠A
  var tA = function (ab, ac, deg) { return { A: [0, 0], B: G.on([0, 0], ab, 0), C: G.on([0, 0], ac, deg) }; };
  // 三角形 ABC：知道 AB、BC 和 ∠B
  var tB = function (ab, bc, deg) { return { B: [0, 0], C: [bc, 0], A: G.on([0, 0], ab, deg) }; };
  function cut(p, t) { p.D = G.at(p.A, p.B, t); p.E = G.at(p.A, p.C, t); return p; }   // DE 平行 BC，AD：AB＝t
  var PR = [[2, 3], [3, 2], [3, 4], [4, 3], [3, 5], [5, 3], [2, 5], [5, 2], [4, 5], [5, 4], [1, 3], [3, 1]];
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: E(err) }); };
  // 錯答：0 以下的、重複的拿掉（跟正解一樣的留著，引擎會重抽）
  function E(xs) { return xs.filter(function (e, i) { return H.cmp(e[0], 0) > 0 && !xs.slice(0, i).some(function (y) { return H.eq(y[0], e[0]); }); }); }
  var S = String, P0 = 'D 在 AB 上，E 在 AC 上，DE 平行 BC。';
  var DEP = [['DE', 1], ['BC', 1]];
  // 一次式的字：x、2x、x＋3、2x−1
  var L = function (k, s) { return (k === 1 ? '' : k) + 'x' + (s ? (s < 0 ? '−' : '＋') + Math.abs(s) : ''); };
  // 三條平行線：a、b 是左邊兩段，c、d 是右邊兩段
  function rails(r, a, b, c, d) {
    var V = Math.min(a + b, c + d) * (0.8 + 0.16 * r()), sg = function () { return r() < 0.5 ? -1 : 1; }, u = sg() * Math.sqrt((a + b) * (a + b) - V * V), w = sg() * Math.sqrt((c + d) * (c + d) - V * V), g = V * 0.5 + Math.max(0, u - w), e = V * 0.16;
    var p = { A: [0, V], C: [u, 0], D: [g, V], F: [g + w, 0] }; p.B = G.at(p.A, p.C, a / (a + b)); p.E = G.at(p.D, p.F, c / (c + d));
    [['A', 'D', 'a', 'd'], ['B', 'E', 'b', 'e'], ['C', 'F', 'c', 'f']].forEach(function (x) { p[x[2]] = [p[x[0]][0] - e, p[x[0]][1]]; p[x[3]] = [p[x[1]][0] + e, p[x[1]][1]]; });
    return p;
  }
  var RS = ['ad', 'be', 'cf', 'AC', 'DF'], RP = [['ad', 1], ['be', 1], ['cf', 1]];
  // 應用題、題組用的正立三角形：A 在上面，BC 在地面
  function up(ab, ac, bc, t) { var q = G.sss(bc, ac, ab); return cut({ A: q.A, B: q.B, C: q.C }, t); }

  MG.unit({
    id: 'g9a2', pending: '待課本核對', e0: 'propseg',
    cards: [
      { t: 'DE 平行 BC，兩邊會截出一樣的比：AD：DB＝AE：EC。',
        ex: 'AD＝6、DB＝4、AE＝9，6：4＝9：EC，EC＝4×9÷6＝<b>6</b>。',
        why: '平行線讓左右兩邊同時被切，左邊切成幾比幾，右邊也一樣。要看的是「比」，不是差多少公分。',
        svg: mix(cut(tA(10, 15, 58), 0.6), { seg: ['ABCA', ['DE', 'b']], par: DEP, len: [['AD', '6'], ['DB', '4'], ['AE', '9'], ['EC', '？']] }) },
      { t: '算 DE 和 BC，要用「上段比全部」：AD：AB＝DE：BC。',
        ex: 'AD＝4、DB＝8、BC＝15，AB＝12，DE＝15×[[4/12]]＝<b>5</b>。',
        why: 'BC 是整個大三角形的底，所以左邊也要拿整條 AB 來比，不能只拿下段 DB。',
        svg: mix(cut(tB(12, 15, 62), 1 / 3), { seg: ['ABCA', ['DE', 'b']], par: DEP, len: [['AD', '4'], ['DB', '8'], ['BC', '15'], ['DE', '？']] }) },
      { t: '三條平行線截兩條直線，截出來的比也一樣：AB：BC＝DE：EF。',
        ex: 'AB＝4、BC＝6、DE＝6，EF＝6×6÷4＝<b>9</b>。',
        why: '把其中一條直線平移，讓兩條的起點合在一起，就變成三角形裡的平行線。',
        svg: mix({ A: [0, 9], B: [-1.7, 5.4], C: [-4.3, 0], D: [6, 9], E: [10.8, 5.4], F: [18, 0], a: [-2, 9], d: [8, 9], b: [-3.7, 5.4], e: [12.8, 5.4], c: [-6.3, 0], f: [20, 0] }, { seg: RS, par: RP, len: [['AB', '4'], ['BC', '6'], ['DE', '6'], ['EF', '？']] }) },
      { t: '倒過來：兩邊截出一樣的比，就可以說 DE 平行 BC。',
        ex: 'AD：DB＝6：9、AE：EC＝8：12，都是 2：3，所以 <b>DE 平行 BC</b>。',
        why: '過 D 畫一條平行 BC 的線，它也會把 AC 切成 2：3。切點只有一個，所以那條線就是 DE。',
        svg: mix(cut(tA(15, 20, 52), 0.4), { seg: ['ABCA', ['DE', 'b']], len: [['AD', '6'], ['DB', '9'], ['AE', '8'], ['EC', '12']] }) },
      { t: '三角形兩邊中點的連線，平行第三邊，長度是第三邊的一半。',
        ex: 'D、E 是 AB、AC 的中點，BC＝18，DE＝18÷2＝<b>9</b>。',
        why: 'D 是中點，AD：AB＝1：2，所以 DE：BC 也是 1：2。',
        svg: mix(cut(tB(14, 18, 66), 0.5), { seg: ['ABCA', ['DE', 'b']], tick: [['AD', 1], ['DB', 1], ['AE', 2], ['EC', 2]], len: [['BC', '18'], ['DE', '？']] }) },
      { t: '兩個三角形一樣高，面積的比就是底的比。',
        ex: 'BD＝6、DC＝10，△ABD：△ADC＝6：10＝<b>3：5</b>。',
        why: '兩個三角形的尖端都在 A，底都在 BC 上，高是同一條。面積＝底×高÷2，高一樣，只看底。',
        svg: (function () { var p = tB(13, 16, 44); p.D = G.at(p.B, p.C, 6 / 16); p.H = G.foot(p.A, p.B, p.C); return mix(p, { fill: ['ABD', 'ADC'], seg: ['ABCA', 'AD', 'AH-'], right: ['AHC'], len: [['BD', '6'], ['DC', '10']] }); })() }
    ],
    learn: [
      { steps: 'A', title: '上段要比下段，還是比全部', k: ['tot', 'up'], frames: (function () {
        var p = cut(tB(9, 12, 65), 2 / 3), f = function (o) { o.seg = o.seg || ['ABCA', ['DE', 'b']]; return mix(p, o); };
        return [
          { t: 'DE 平行 BC，AD＝6、DB＝3、BC＝12。DE 有多長？', svg: f({ par: DEP, len: [['AD', '6'], ['DB', '3'], ['BC', '12'], ['DE', '？']] }) },
          { t: '先試試看「上段比下段」：6：3＝DE：12。算出來 DE＝24，比 BC 還長，可是 DE 在三角形裡面，不可能。', m: '12×6÷3＝24（不合理）' },
          { t: 'DE 是小三角形 ADE 的底，BC 是大三角形 ABC 的底。小的配小的，大的配大的。', m: 'AD 配 DE，AB 配 BC', svg: f({ fill: ['ADE'], seg: [['AD', 'r'], ['DE', 'r'], 'DB', 'AECB'], len: [['AD', '6'], ['DE', '？']] }) },
          { t: '大三角形的左邊是整條 AB，不是只有 DB。', m: 'AB＝6＋3＝9', svg: f({ fill: ['ABC'], seg: [['AB', 'r'], ['BC', 'r'], 'AC', 'DE'], len: [['BC', '12']] }) },
          { t: '用「上段比全部」再算一次。8 比 12 短，合理。', m: 'DE＝12×[[6/9]]＝8', svg: f({ par: DEP, len: [['AD', '6'], ['DB', '3'], ['BC', '12'], ['DE', '8']] }) }];
      })() },
      { steps: 'B', title: '兩層平行，一層一層看', k: ['two'], frames: (function () {
        var p = cut(tA(9, 10, 62), 2 / 3); p.F = G.at(p.A, p.D, 2 / 3); var s = ['ABCA', 'DE', 'DC', 'FE'];
        return [
          { t: 'DE 平行 BC，FE 平行 DC。AF＝4、FD＝2，DB 有多長？', svg: mix(p, { seg: s, len: [['AF', '4'], ['FD', '2'], ['DB', '？']] }) },
          { t: '先只看三角形 ADC。裡面的 FE 平行 DC，所以右邊也切成一樣的比。', m: 'AE：EC＝AF：FD＝4：2＝2：1', svg: mix(p, { fill: ['ADC'], seg: s.concat([['FE', 'r'], ['DC', 'r']]), len: [['AF', '4'], ['FD', '2']] }) },
          { t: '再看整個三角形 ABC。DE 平行 BC，左邊的比跟右邊一樣，也是 2：1。', m: 'AD：DB＝AE：EC＝2：1', svg: mix(p, { fill: ['ABC'], seg: s.concat([['DE', 'b'], ['BC', 'b']]) }) },
          { t: '這一層的上段是整條 AD＝4＋2＝6，不是 FD。', m: '6：DB＝2：1，DB＝3', svg: mix(p, { seg: s, len: [['AF', '4'], ['FD', '2'], ['DB', '3']] }) }];
      })() }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'up', d: 1, n: 5, f: function (r, H, i) {
        var q = H.pick(r, PR), m = H.ri(r, 2, 5), n = H.ri(r, 2, 6), g = [q[0] * m, q[1] * m, q[0] * n, q[1] * n], N = ['AD', 'DB', 'AE', 'EC'], ask = [3, 2, 1, 0, 3][i]; if (m === n || Math.max.apply(0, g) > 24 || Math.min.apply(0, g) < 3) return null;
        var s = [1, 0, 3, 2][ask], pu = (ask + 2) % 4, ps = (s + 2) % 4, a = g[ask], v = g.slice(); v[ask] = null;   // s＝同一邊的另一段；pu、ps＝另一邊的對應段
        return H.Q(P0 + N.filter(function (x, j) { return j !== ask; }).map(function (x) { return x + '＝' + g[N.indexOf(x)]; }).join('、') + ' 公分。' + N[ask] + ' 是幾公分？',
          '平行線把兩邊截成一樣的比：' + N[ask] + '：' + N[s] + '＝' + N[pu] + '：' + N[ps] + '＝' + g[pu] + '：' + g[ps] + '。' + N[ask] + '＝' + g[s] + '×' + g[pu] + '÷' + g[ps] + '＝<b>' + a + '</b> 公分。',
          cm(a, [[g[s] + g[pu] - g[ps], '要看比，不是看差多少公分。', 'propseg'], [R(g[s] * g[ps], g[pu]), '上段和下段對反了，上段要對上段。', 'propseg']]), { g: v },
          { svg: mix(spin(r, cut(tA(g[0] + g[1], g[2] + g[3], H.ri(r, 48, 82)), q[0] / (q[0] + q[1]))), { seg: ['ABCA', 'DE'], par: DEP, len: N.map(function (x, j) { return [x, j === ask ? '？' : S(g[j])]; }) }) });
      } },
      { k: 'prop', d: 1, n: 5, f: function (r, H, i) {
        var N = ['ABCDE', 'PQRST', 'KMNGH', 'OABCD', 'TUVWX'][i], W = function (s) { return s.replace(/[A-E]/g, function (c) { return N['ABCDE'.indexOf(c)]; }); }, t = H.pick(r, [0.36, 0.4, 0.62, 0.66]), p = cut(tA(10, H.ri(r, 8, 13), H.ri(r, 48, 80)), t), o = {};
        var T = [['AD：DB＝AE：EC', 'AD：DB＝AE：AC', 'AD：AB＝AE：EC', 'AD：DB＝DE：BC'], ['AD：AB＝DE：BC', 'AD：DB＝DE：BC', 'DB：AB＝DE：BC', 'AD：AB＝AE：EC'], ['DB：AB＝EC：AC', 'DB：AB＝AE：AC', 'DB：AD＝AE：EC', 'DB：AB＝DE：BC'], ['AB：AD＝AC：AE', 'AB：AD＝AC：EC', 'AB：DB＝AC：AE', 'AB：AD＝AE：AC'], ['AE：AC＝DE：BC', 'AE：EC＝DE：BC', 'EC：AC＝DE：BC', 'AE：AC＝BC：DE']][i].map(W);
        var why = ['左右兩邊都用「上段比下段」', '左邊用「上段比全部」，底才能用 DE：BC', '左右兩邊都用「下段比全部」', '左右兩邊都用「全部比上段」', '右邊用「上段比全部」，底才能用 DE：BC'][i];
        p = spin(r, p); 'ABCDE'.split('').forEach(function (c, j) { o[N[j]] = p[c]; });
        return H.Q(W('三角形 ABC 中，D 在 AB 上，E 在 AC 上，DE 平行 BC。') + '下面哪一個比例式是對的？', '等號兩邊要用同一種比法。' + why.replace('DE：BC', W('DE：BC')) + '，所以是 <b>' + T[0] + '</b>。',
          H.mce(T[0], T.slice(1).map(function (x) { return [x, 'propseg']; }), S), { n: N, t: t }, { svg: mix(o, { seg: [W('ABCA'), W('DE')], par: [[W('DE'), 1], [W('BC'), 1]] }) });
      } },
      { k: 'mid', d: 1, n: 5, f: function (r, H, i) {
        var x = H.ri(r, 5, 19), b = 2 * x, ac = b * (0.8 + 0.4 * r()), tk = [['AD', 1], ['DB', 1], ['AE', 2], ['EC', 2]], h = 'D、E 分別是 AB、AC 的中點，', w = '中點的連線平行第三邊，長度是它的一半';
        if (i === 2) {
          var B = H.ri(r, 42, 78), C = H.ri(r, 42, 78), A = 180 - B - C; if (B === C || A === B || A === C || A < 35) return null;
          var q = G.asa(B, 10, C); return H.Q(h + '∠A＝' + A + ' 度，∠C＝' + C + ' 度。∠ADE 是幾度？', '中點的連線 DE 平行 BC，同位角相等，∠ADE＝∠B＝180−' + A + '−' + C + '＝<b>' + B + '</b> 度。',
            H.num(B, { suf: '度', err: [[C, '∠ADE 的同位角是 ∠B，不是 ∠C。', 'parang'], [180 - B, '∠ADE 在三角形裡面，和 ∠B 是同位角，不是互補。', 'parang'], [R(B, 2), '長度才是一半，角度不會變成一半。', 'propseg']] }), { A: A, C: C },
            { svg: mix(spin(r, cut({ A: q.A, B: q.B, C: q.C }, 0.5)), { seg: ['ABCA', 'DE'], tick: tk, ang: [['BAC', A + '°'], ['ACB', C + '°'], ['ADE', '？', 'b']] }) });
        }
        var rev = i % 2, p = spin(r, cut(tB(ac, b, H.ri(r, 50, 75)), 0.5));
        return rev ? H.Q(h + 'DE＝' + x + ' 公分。BC 是幾公分？', w + '。DE 是 BC 的一半，BC＝' + x + '×2＝<b>' + b + '</b> 公分。', cm(b, [[x, 'DE 和 BC 平行，但不一樣長。', 'propseg'], [R(x, 2), 'DE 是比較短的那一條，BC 要乘 2。', 'propseg']]), { de: x }, { svg: mix(p, { seg: ['ABCA', 'DE'], tick: tk, len: [['DE', S(x)], ['BC', '？']] }) })
          : H.Q(h + 'BC＝' + b + ' 公分。DE 是幾公分？', w + '。DE＝' + b + '÷2＝<b>' + x + '</b> 公分。', cm(x, [[b, 'AD 和 DB 一樣長，但是 DE 要跟整個三角形的底比，是 1：2。', 'propseg'], [2 * b, 'DE 在三角形裡面，不會比 BC 長。', 'propseg']]), { bc: b }, { svg: mix(p, { seg: ['ABCA', 'DE'], tick: tk, len: [['BC', S(b)], ['DE', '？']] }) });
      } },
      { k: 'area', d: 1, n: 4, f: function (r, H, i) {
        var q = H.pick(r, PR), m = H.ri(r, 2, 4), a = q[0] * m, b = q[1] * m, s = q[0] + q[1], X = [['△ABD', '△ADC', q[0], q[1], 'BD：DC', a, b], ['△ABD', '△ABC', q[0], s, 'BD：BC', a, a + b], ['△ADC', '△ABD', q[1], q[0], 'DC：BD', b, a], ['△ADC', '△ABC', q[1], s, 'DC：BC', b, a + b]][i], g = H.gcd(X[2], X[3]); if (g !== 1 || a < 3 || b < 3 || a + b > 24) return null;
        var p = tB((a + b) * (0.7 + 0.3 * r()), a + b, H.ri(r, 50, 75)); p.D = G.at(p.B, p.C, a / (a + b));
        var bad = i % 2 ? [[S(X[2]), S(s - X[2])], '第二個是整個三角形，底要用整條 BC。', 'propseg'] : [[S(X[3]), S(X[2])], '順序反了，先問的要寫前面。', 'ratio'];
        return H.Q('D 在 BC 上，BD＝' + a + ' 公分，DC＝' + b + ' 公分。' + X[0] + ' 的面積：' + X[1] + ' 的面積是多少？（化成最簡整數比）', '兩個三角形的底都在 BC 上，尖端都是 A，高一樣，所以面積比＝底的比：' + X[4] + '＝' + X[5] + '：' + X[6] + '＝<b>' + X[2] + '：' + X[3] + '</b>。',
          H.ex([S(X[2]), S(X[3])], { form: 'ratio', err: [bad, [[S(X[2] * X[2]), S(X[3] * X[3])], '這兩個三角形只有底不一樣，高一樣，不用平方。', 'simsq']] }), { a: a, b: b, i: i },
          { svg: mix(spin(r, p), { fill: i % 2 ? [i === 1 ? 'ABD' : 'ADC'] : ['ABD', 'ADC'], seg: ['ABCA', 'AD'], len: [['BD', S(a)], ['DC', S(b)]] }) });
      } },
      // ---------- d2 ----------
      { k: 'tot', d: 2, n: 6, f: function (r, H, i) {
        var q = H.pick(r, PR), m = H.ri(r, 2, 4), w = H.ri(r, 2, 6), a = q[0] * m, b = q[1] * m, s = q[0] + q[1], bc = s * w, de = q[0] * w, k = i % 3, z = w / m; if (a < 3 || b < 3 || a + b > 28 || bc > 40 || w === m || z < 0.6 || z > 1.7 || (q[0] === 2 && q[1] === 3 && bc === 15)) return null;
        if (k === 2) {
          var c = q[0] * w, d = q[1] * w; if (c < 3 || d < 3 || c === a + b) return null;   // AE 剛好等於 AB，照抄就會對
          return H.Q(P0 + 'AD＝' + a + '、AB＝' + (a + b) + '、EC＝' + d + ' 公分。AE 是幾公分？', 'EC 是右邊的下段，左邊也要用下段：DB＝' + (a + b) + '−' + a + '＝' + b + '。AE：EC＝AD：DB＝' + a + '：' + b + '，AE＝' + d + '×' + a + '÷' + b + '＝<b>' + c + '</b> 公分。',
            cm(c, [[R(d * a, a + b), 'EC 是下段，要對 DB，不是對整條 AB。', 'propseg'], [R(d * b, a), '上段和下段對反了。', 'propseg']]), { ad: a, ab: a + b, ec: d, k: 2 },
            { svg: mix(spin(r, cut(tA(a + b, c + d, H.ri(r, 48, 80)), q[0] / s)), { seg: ['ABCA', 'DE'], par: DEP, len: [['AD', S(a)], ['AE', '？'], ['EC', S(d)]] }) });
        }
        var p = spin(r, cut(tB(a + b, bc, H.ri(r, 48, 85)), q[0] / s));
        return k ? H.Q(P0 + 'AD＝' + a + '、DB＝' + b + '、DE＝' + de + ' 公分。BC 是幾公分？', '底的比要用「上段比全部」：AB＝' + a + '＋' + b + '＝' + (a + b) + '，DE：BC＝' + a + '：' + (a + b) + '。BC＝' + de + '×' + (a + b) + '÷' + a + '＝<b>' + bc + '</b> 公分。',
          cm(bc, [[R(de * b, a), 'BC 是大三角形的底，要對整條 AB，不是對 DB。', 'propseg'], [de + b, '要看比，不是加上 DB。', 'propseg']]), { ad: a, db: b, de: de, k: 1 }, { svg: mix(p, { seg: ['ABCA', 'DE'], par: DEP, len: [['AD', S(a)], ['DB', S(b)], ['DE', S(de)], ['BC', '？']] }) })
          : H.Q(P0 + 'AD＝' + a + '、DB＝' + b + '、BC＝' + bc + ' 公分。DE 是幾公分？', '底的比要用「上段比全部」：AB＝' + a + '＋' + b + '＝' + (a + b) + '，DE：BC＝' + a + '：' + (a + b) + '。DE＝' + bc + '×' + a + '÷' + (a + b) + '＝<b>' + de + '</b> 公分。',
            cm(de, [[R(bc * a, b), 'BC 是大三角形的底，要對整條 AB，不是對 DB。', 'propseg'], [bc - de, '這是用下段 DB 去比，DE 要對上段 AD。', 'propseg']]), { ad: a, db: b, bc: bc, k: 0 }, { svg: mix(p, { seg: ['ABCA', 'DE'], par: DEP, len: [['AD', S(a)], ['DB', S(b)], ['BC', S(bc)], ['DE', '？']] }) });
      } },
      { k: 'xx', d: 2, n: 4, f: function (r, H, i) {
        var q = H.pick(r, PR.slice(0, 10)), m = H.ri(r, 2, 4), n = H.ri(r, 2, 5), a = q[0] * m, b = q[1] * m, c = q[0] * n, d = q[1] * n, x = H.ri(r, 2, 12), k1 = i === 3 ? 2 : 1, k2 = [1, 2, 1, 1][i], s = a - k1 * x, t = b - k2 * x, D = k1 * q[1] - k2 * q[0];
        if (m === n || !D || Math.abs(s) > 7 || Math.abs(t) > 7 || (i === 0 && s) || (!s && !t) || Math.max(a, b, c, d) > 22 || [Math.abs(s), Math.abs(t), c, d].indexOf(x) >= 0) return null;   // 答案不能等於題目裡的數字（照抄就對）
        var A = L(k1, s), B = L(k2, t), pa = function (z) { return /[＋−]/.test(z) ? '(' + z + ')' : z; }, er = [], W = k1 * (c + d) - k2 * c, X = t * c - s * (c + d); if (a !== x) er.push([a, '這是 AD 的長，題目問的是 x。', 'setx']); if (b !== x) er.push([b, '這是 DB 的長，題目問的是 x。', 'setx']); if (W && X / W > 0) er.push([R(X, W), 'AE：EC 是上段比下段，不要拿 AC 來比。', 'propseg']);
        return H.Q(P0 + 'AD＝' + A + '、DB＝' + B + '、AE＝' + c + '、EC＝' + d + '（單位：公分）。x 是多少？', '兩邊的比一樣：' + pa(A) + '：' + pa(B) + '＝' + c + '：' + d + '＝' + q[0] + '：' + q[1] + '。外項相乘＝內項相乘：' + q[1] + pa(A) + '＝' + q[0] + (pa(B) === '2x' ? '×2x' : pa(B)) + '，x＝<b>' + x + '</b>。',
          H.num(x, { err: E(er) }), { k1: k1, s: s, k2: k2, t: t, c: c, d: d },
          { svg: mix(spin(r, cut(tA(a + b, c + d, H.ri(r, 50, 85)), q[0] / (q[0] + q[1]))), { seg: ['ABCA', 'DE'], par: DEP, len: [['AD', A], ['DB', B], ['AE', S(c)], ['EC', S(d)]] }) });
      } },
      { k: 'jud', d: 2, n: 4, f: function (r, H, i) {
        var q = H.pick(r, [[2, 3], [3, 4], [3, 5], [2, 5], [4, 5]]), m = H.ri(r, 2, 4), n = H.ri(r, 2, 4), e = H.ri(r, 3, 9), u = H.ri(r, 2, 4), a = q[0] * m, b = q[1] * m, c = q[0] * n, d = q[1] * n, s = q[0] + q[1]; if (m === n || e === a || u === m || u === n) return null;
        var F = function (N, g) { return N.map(function (x, j) { return x + '＝' + g[j]; }).join('，'); }, N1 = ['AD', 'DB', 'AE', 'EC'], N2 = ['AD', 'AB', 'AE', 'AC'], N3 = ['DB', 'AB', 'EC', 'AC'], N4 = ['AD', 'DB', 'AE', 'AC'];
        var yes = F(N1, [a, b, c, d]), dif = F(N1, [a, b, e, e + b - a]), who = F(N4, [a, b, c, d]), crs = F(N1, [a, b, d, c]), neg = i % 2, bad = i === 1 ? dif : who, p = cut(tA(10, H.ri(r, 9, 13), H.ri(r, 50, 80)), 0.42); p.E = G.at(p.A, p.C, 0.5);
        var M = neg ? H.mce(bad, [[F(N1, [a, b, q[0] * u, q[1] * u]), 'propseg'], [F(N2, [a, s * m, c, s * n]), 'propseg'], [F(N3, [b, s * m, d, s * n]), 'propseg']], S) : H.mce(yes, [[dif, 'propseg'], [who, 'propseg'], [crs, 'propseg']], S);
        return H.Q('D 在 AB 上，E 在 AC 上（示意圖）。下面哪一組長度' + (neg ? '不能說 DE 平行 BC？' : '可以說 DE 平行 BC？') + '（單位：公分）',
          neg ? (i === 1 ? '兩邊的比要一樣才平行。' + a + '：' + b + ' 和 ' + e + '：' + (e + b - a) + ' 只是差一樣多，比不一樣。' : '左邊給的是上段和下段，右邊給的是上段和全部。EC＝' + d + '−' + c + '＝' + (d - c) + '，' + a + '：' + b + ' 和 ' + c + '：' + (d - c) + ' 不一樣。') + '其他三組兩邊的比都一樣。答案是 <b>' + bad + '</b>。'
            : '兩邊要用同一種比法，而且比要一樣。AD：DB＝' + a + '：' + b + '＝' + q.join('：') + '，AE：EC＝' + c + '：' + d + '＝' + q.join('：') + '，所以是 <b>' + yes + '</b>。', M, {},
          { svg: mix(spin(r, p), { seg: ['ABCA', 'DE'], nts: true }) });
      } },
      { k: 'three', d: 2, n: 5, f: function (r, H, i) {
        var q = H.pick(r, PR.slice(0, 10)), m = H.ri(r, 2, 4), n = H.ri(r, 2, 5), a = q[0] * m, b = q[1] * m, c = q[0] * n, d = q[1] * n; if (m === n || Math.max(a + b, c + d) > 36 || Math.max(m, n) / Math.min(m, n) > 1.6) return null;
        var v = { AB: a, BC: b, DE: c, EF: d, AC: a + b, DF: c + d }, C = [['EF', 'AB', 'BC', 'DE'], ['DE', 'AB', 'BC', 'DF'], ['BC', 'AB', 'DE', 'EF'], ['DF', 'AB', 'BC', 'DE'], ['EF', 'AB', 'AC', 'DF']][i], ans = v[C[0]], g = {}; C.slice(1).forEach(function (k) { g[k] = v[k]; });
        var er = [[[c + b - a, '要看比，不是看差多少公分。', 'propseg'], [R(c * a, b), '兩邊的順序要一樣，AB 對 DE。', 'propseg']], [[R((c + d) * a, b), 'DF 是全部，左邊也要用全部 AC。', 'propseg'], [d, '這是 EF，題目問的是 DE。', 'read']], [[a + d - c, '要看比，不是看差多少公分。', 'propseg'], [R(a * c, d), '兩邊的順序要一樣，AB 對 DE。', 'propseg']], [[d, '這是 EF，DF 還要加上 DE。', 'read'], [2 * c + b - a, 'EF 要用比來算，不是看差多少公分。', 'propseg']], [[c, '這是 DE，題目問的是 EF。', 'read'], [R((c + d) * b, a), 'DF 是全部，左邊也要用全部 AC。', 'propseg']]][i];
        var why = ['AB：BC＝DE：EF，' + a + '：' + b + '＝' + c + '：EF，EF＝' + c + '×' + b + '÷' + a, 'DF 是全部，要跟 AC＝' + (a + b) + ' 配：DE：DF＝' + a + '：' + (a + b) + '，DE＝' + (c + d) + '×' + a + '÷' + (a + b), 'AB：BC＝DE：EF，' + a + '：BC＝' + c + '：' + d + '，BC＝' + a + '×' + d + '÷' + c, 'AB：BC＝DE：EF，EF＝' + c + '×' + b + '÷' + a + '＝' + d + '，DF＝' + c + '＋' + d, 'BC＝' + (a + b) + '−' + a + '＝' + b + '，EF：DF＝BC：AC＝' + b + '：' + (a + b) + '，EF＝' + (c + d) + '×' + b + '÷' + (a + b)][i];
        return H.Q('三條平行線截兩條直線，交點是 A、B、C 和 D、E、F。' + C.slice(1).map(function (k) { return k + '＝' + v[k]; }).join('、') + ' 公分。' + C[0] + ' 是幾公分？', '平行線截出一樣的比。' + why + '＝<b>' + ans + '</b> 公分。', cm(ans, er), { g: g, ask: C[0] },
          { svg: mix(spin(r, rails(r, a, b, c, d)), { seg: RS, par: RP, len: ['AB', 'BC', 'DE', 'EF'].filter(function (k) { return g[k] || k === C[0]; }).map(function (k) { return [k, k === C[0] ? '？' : S(v[k])]; }) }) });
      } },
      // ---------- d3 ----------
      { k: 'two', d: 3, n: 4, f: function (r, H, i) {
        var p;
        if (i < 2) {
          var q = H.pick(r, [[2, 1, 4], [2, 1, 6], [3, 1, 3], [3, 1, 6], [3, 2, 3], [2, 3, 2], [3, 4, 3], [4, 3, 4], [1, 2, 3], [1, 2, 4], [1, 3, 3]]), m = q[2], f = q[0] * m, g = q[1] * m, ad = f + g, db = ad * q[1] / q[0], ans = i ? ad + db : db; p = cut(tA(ad + db, (ad + db) * (0.85 + 0.3 * r()), H.ri(r, 52, 85)), ad / (ad + db)); p.F = G.at(p.A, p.B, f / (ad + db));
          return H.Q(P0 + 'F 在 AD 上，FE 平行 DC。AF＝' + f + '、FD＝' + g + ' 公分。' + (i ? 'AB' : 'DB') + ' 是幾公分？', '看三角形 ADC：AE：EC＝AF：FD＝' + f + '：' + g + '。再看三角形 ABC：AD：DB＝AE：EC＝' + f + '：' + g + '，AD＝' + ad + '，DB＝' + ad + '×' + g + '÷' + f + '＝' + (i ? db + '，AB＝' + ad + '＋' + db + '＝' : '') + '<b>' + ans + '</b> 公分。',
            cm(ans, i ? [[db, '這是 DB，AB 還要加上 AD。', 'read'], [H.add(ad, R(g * g, f)), '第二層的上段是整條 AD，不是 FD。', 'propseg']] : [[R(g * g, f), '第二層的上段是整條 AD，不是 FD。', 'propseg'], [g, '兩層的比一樣，但是長度不一樣。', 'propseg'], [ad + db, '這是 AB，題目問 DB。', 'read']]), { f: f, g: g, ask: i ? 'AB' : 'DB' },
            { svg: mix(spin(r, p), { seg: ['ABCA', 'DE', 'DC', 'FE'], len: [['AF', S(f)], ['FD', S(g)]].concat(i ? [] : [['DB', '？']]) }) });
        }
        var u = H.pick(r, PR), k = H.ri(r, 2, 4), w = H.ri(r, 2, 5), a = u[0] * k, b = u[1] * k, de = u[0] * w, fc = u[1] * w; if (a < 3 || b < 3 || de < 3 || fc < 3 || a === de || a + b > 28 || (de + fc) / (a + b) > 1.7 || (de + fc) / (a + b) < 0.6) return null;
        p = cut(tB(a + b, de + fc, H.ri(r, 50, 85)), a / (a + b)); p.F = G.at(p.B, p.C, a / (a + b)); var last = i === 3;
        return H.Q(P0 + 'F 在 BC 上，EF 平行 AB。AD＝' + a + '、DB＝' + b + '、' + (last ? 'DE＝' + de : 'BC＝' + (de + fc)) + ' 公分。FC 是幾公分？',
          'DE 平行 BC，AE：EC＝' + a + '：' + b + '；EF 平行 AB，BF：FC＝AE：EC＝' + a + '：' + b + '。' + (last ? 'DBFE 是平行四邊形，BF＝DE＝' + de + '，FC＝' + de + '×' + b + '÷' + a : 'FC＝' + (de + fc) + '×' + b + '÷' + (a + b)) + '＝<b>' + fc + '</b> 公分。',
          cm(fc, last ? [[de + fc, '這是整條 BC，題目問 FC。', 'read'], [R(de * a, b), '比的順序反了，BF 對 AD，FC 對 DB。', 'propseg']] : [[de, '這是 BF，FC 要用下段 DB 去比。', 'propseg'], [R((de + fc) * b, a), 'BC 是全部，左邊也要用全部 AB。', 'propseg']]), last ? { a: a, b: b, de: de } : { a: a, b: b, bc: de + fc },
          { svg: mix(spin(r, p), { seg: ['ABCA', 'DE', 'EF'], len: [['AD', S(a)], ['DB', S(b)], ['FC', '？']].concat(last ? [['DE', S(de)]] : []) }) });
      } },
      { k: 'areab', d: 3, n: 3, f: function (r, H, i) {
        var q = H.pick(r, PR.slice(0, 8).concat([[1, 3], [1, 2], [2, 1]])), t = H.pick(r, PR.slice(0, 8).concat([[1, 3], [1, 2], [2, 1]])), a = q[0], b = q[1], c = t[0], d = t[1], K = H.ri(r, 1, 4), all = (a + b) * (c + d) * K, p; if (all > 150 || all < 20 || a * d === b * c || a * c === b * d) return null;
        if (i === 2) {
          p = tA(10, H.ri(r, 9, 13), H.ri(r, 50, 85)); p.D = G.at(p.A, p.B, a / (a + b)); p.E = G.at(p.A, p.C, c / (c + d)); var x = a * c * K, y = all * a / (a + b);
          return H.Q('D 在 AB 上，AD：DB＝' + a + '：' + b + '；E 在 AC 上，AE：EC＝' + c + '：' + d + '。△ABC 的面積是 ' + all + ' 平方公分，△ADE 的面積是幾平方公分？', '連 DC。△ADC 和 △ABC 同高，看 AD：AB：' + all + '×[[' + a + '/' + (a + b) + ']]＝' + y + '。△ADE 和 △ADC 同高，看 AE：AC：' + y + '×[[' + c + '/' + (c + d) + ']]＝<b>' + x + '</b> 平方公分。',
            H.num(x, { suf: '平方公分', err: E([[y, '這是 △ADC，還要再切一次才是 △ADE。', 'read'], [R(all * a * c, b * d), '要跟全部比：AD 比 AB，不是 AD 比 DB。', 'propseg'], [R(all * a * a, (a + b) * (a + b)), '右邊的比不一樣，不能把左邊的比用兩次。', 'read']]) }), { r: [a, b, c, d], all: all, i: i },
            { svg: mix(spin(r, p), { fill: ['ADE'], seg: ['ABCA', 'DE', 'DC-'] }) });
        }
        p = tB(H.ri(r, 9, 13), 13, H.ri(r, 50, 78)); p.D = G.at(p.B, p.C, a / (a + b)); p.E = G.at(p.A, p.D, c / (c + d)); var abd = all * a / (a + b), bde = a * d * K, abe = a * c * K, h = 'D 在 BC 上，BD：DC＝' + a + '：' + b + '；E 在 AD 上，AE：ED＝' + c + '：' + d + '。', g = { fill: [i ? 'ABE' : 'BDE'], seg: ['ABCA', 'AD', 'BE'] };
        return i ? H.Q(h + '△ABE 的面積是 ' + abe + ' 平方公分，△ABC 的面積是幾平方公分？', '△ABE 和 △ABD 同高，看 AE：AD：△ABD＝' + abe + '×[[' + (c + d) + '/' + c + ']]＝' + abd + '。△ABD 和 △ABC 同高，看 BD：BC：' + abd + '×[[' + (a + b) + '/' + a + ']]＝<b>' + all + '</b> 平方公分。',
          H.num(all, { suf: '平方公分', err: E([[abd, '這是 △ABD，還要再加上 △ADC。', 'read'], [R(abe * d * b, c * a), '要跟全部比：AE 比 AD，不是 AE 比 ED。', 'propseg'], [R(abe * (a + b), a), '△ABE 不是 △ABD，要先算出 △ABD。', 'read']]) }), { r: [a, b, c, d], abe: abe, i: i }, { svg: mix(spin(r, p), g) })
          : H.Q(h + '△ABC 的面積是 ' + all + ' 平方公分，△BDE 的面積是幾平方公分？', '△ABD 和 △ABC 同高，看 BD：BC：' + all + '×[[' + a + '/' + (a + b) + ']]＝' + abd + '。△BDE 和 △ABD 同高，看 ED：AD：' + abd + '×[[' + d + '/' + (c + d) + ']]＝<b>' + bde + '</b> 平方公分。',
            H.num(bde, { suf: '平方公分', err: E([[abd, '這是 △ABD，還要再切一次。', 'read'], [abe, '這是 △ABE，△BDE 要看 ED 那一段。', 'propseg'], [R(all * a * d, b * c), '要跟全部比：BD 比 BC，不是 BD 比 DC。', 'propseg']]) }), { r: [a, b, c, d], all: all, i: i }, { svg: mix(spin(r, p), g) });
      } },
      { k: 'midq', d: 3, n: 2, f: function (r, H, i) {
        var e = H.ri(r, 8, 22), f = H.ri(r, 8, 22), t = 0.4 + 0.2 * r(), s = 0.36 + 0.26 * r(), z = H.ri(r, 65, 115), p = {}; if (e === f || e / f > 1.7 || f / e > 1.7) return null;
        p.A = [-e * t, 0]; p.C = [e * (1 - t), 0]; p.B = G.on([0, 0], f * s, z + 180); p.D = G.on([0, 0], f * (1 - s), z); p.P = G.at(p.A, p.B, 0.5); p.Q = G.at(p.B, p.C, 0.5); p.R = G.at(p.C, p.D, 0.5); p.S = G.at(p.D, p.A, 0.5);
        var h = '四邊形 ABCD 四邊的中點依序是 P、Q、R、S。', w = '連對角線。PQ 是 △ABC 兩邊中點的連線，是 AC 的一半；SR 也是 AC 的一半，加起來剛好是 AC。PS 和 QR 加起來剛好是 BD。', g = { fill: ['PQRS'], seg: ['ABCDA', ['PQRSP', 'b'], 'AC-', 'BD-'] };
        return i ? H.Q(h + '四邊形 PQRS 的周長是 ' + (e + f) + ' 公分，對角線 AC＝' + e + ' 公分。對角線 BD 是幾公分？', w + 'BD＝' + (e + f) + '−' + e + '＝<b>' + f + '</b> 公分。', cm(f, [[R(f, 2), '這是 QR 的長，BD 是它的 2 倍。', 'propseg'], [2 * (e + f) - e, '周長就等於兩條對角線的和，不用再乘 2。', 'propseg'], [R(2 * f + e, 2), 'PQ 和 SR 都是 AC 的一半，兩條都要扣掉。', 'read']]), { per: e + f, ac: e }, { svg: mix(spin(r, p), g) })
          : H.Q(h + '對角線 AC＝' + e + ' 公分，BD＝' + f + ' 公分。四邊形 PQRS 的周長是幾公分？', w + '周長＝' + e + '＋' + f + '＝<b>' + (e + f) + '</b> 公分。', cm(e + f, [[R(e + f, 2), '這是相鄰兩邊的和，周長有四邊。', 'read'], [2 * (e + f), '每一邊是對角線的一半，不是跟對角線一樣長。', 'propseg']]), { ac: e, bd: f }, { svg: mix(spin(r, p), g) });
      } },
      { k: 'cmp', d: 3, n: 1, f: function (r, H) {
        var q = H.pick(r, [[2, 3], [3, 4], [3, 5], [4, 5]]), s = q[0] + q[1], x = H.ri(r, 2, 4), y = H.ri(r, 2, 5), z = H.ri(r, 3, 7), ab = s * x, ac = s * y, bc = s * z, V = { AE: q[0] * y, EC: q[1] * y, DB: q[1] * x, DE: q[0] * z }, o = Object.keys(V).sort(function (a, b) { return V[b] - V[a]; }), A = Math.acos((ab * ab + ac * ac - bc * bc) / (2 * ab * ac)) * 180 / Math.PI;
        if (!(A > 45 && A < 110) || x === y || o[0] === 'DE' || V[o[0]] - V[o[1]] < 2 || bc * q[0] / q[1] <= V[o[0]]) return null;   // 用「上段比下段」去算 DE，會以為 DE 最長
        return H.Q(P0 + 'AB＝' + ab + '、AC＝' + ac + '、BC＝' + bc + '、AD＝' + q[0] * x + ' 公分。AE、EC、DB、DE 這四段，哪一段最長？', '左邊 AD：AB＝' + q[0] + '：' + s + '。AE＝' + V.AE + '、EC＝' + V.EC + '、DB＝' + V.DB + '；DE 要跟整條 BC 比，DE＝' + bc + '×[[' + q[0] + '/' + s + ']]＝' + V.DE + '。最長的是 <b>' + o[0] + '</b>。',
          H.mce(o[0], o.slice(1).map(function (k) { return [k, 'propseg']; }), S), { ab: ab, ac: ac, bc: bc, ad: q[0] * x }, { svg: mix(spin(r, cut(tA(ab, ac, A), q[0] / s)), { seg: ['ABCA', 'DE'], par: DEP }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wLadder', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var q = H.pick(r, [[3, 4], [4, 5], [2, 3], [3, 5]]), m = H.ri(r, 8, 14), n = m + H.ri(r, 1, 2), a = q[0] * m, b = q[1] * m, c = q[0] * n, d = q[1] * n, V = (a + b) * 0.97, u = Math.sqrt((a + b) * (a + b) - V * V), w = Math.sqrt((c + d) * (c + d) - V * V), g = V * 0.4; if (a + b > 110 || a + b < 70) return null;
        var p = { A: [0, V], C: [-u, 0], D: [g, V], F: [g + w, 0] }; p.B = G.at(p.A, p.C, a / (a + b)); p.E = G.at(p.D, p.F, a / (a + b));
        var y = i ? c : d, k = i ? d : c, L1 = i ? b : a, L2 = i ? a : b;
        return H.Q('陽臺的爬藤架上窄下寬，三根橫木互相平行。左邊的木條量到 AB＝' + a + ' 公分、BC＝' + b + ' 公分；右邊量到 ' + (i ? 'EF＝' + d : 'DE＝' + c) + ' 公分。' + (i ? 'DE' : 'EF') + ' 是幾公分？', '三根橫木平行，左右截出一樣的比：AB：BC＝DE：EF。' + (i ? 'DE' : 'EF') + '＝' + k + '×' + L2 + '÷' + L1 + '＝<b>' + y + '</b> 公分。',
          cm(y, [[k + L2 - L1, '要看比，不是看差多少公分。', 'propseg'], [R(k * L1, L2), '上段要對上段，下段要對下段。', 'propseg']]), { a: a, b: b, k: k, i: i },
          { setupOpts: [k + '×' + L2 + '÷' + L1, [k + '×' + L1 + '÷' + L2, 'propseg'], [k + '＋' + L2 + '−' + L1, 'propseg']], svg: mix(p, { seg: ['AC', 'DF', 'AD', 'BE', 'CF'], len: [['AB', S(a)], ['BC', S(b)], ['DE', i ? '？' : S(c)], ['EF', i ? S(d) : '？']], label: '上窄下寬的爬藤架，三根橫木 AD、BE、CF' }) });
      } },
      { k: 'wStair', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var u = H.pick(r, [30, 40, 50, 60]), q = H.pick(r, [[1, 3], [2, 3], [3, 2], [3, 5], [1, 4]]), s = q[0] + q[1], ab = 5 * u, bc = 4 * u, ad = ab * q[0] / s, db = ab - ad, de = bc * q[0] / s; if (ad % 1 || de % 1 || de < 40) return null;
        var p = cut({ B: [0, 0], C: [bc, 0], A: [bc, 3 * u] }, q[0] / s), h = '樓梯下面有一間儲藏室，從側面看是三角形 ABC：AB 是樓梯，BC 是地面，AC 是牆。要裝一片跟地面平行的層板 DE，D 靠著樓梯，E 靠著牆。', o = { seg: ['ABCA', ['DE', 'r']], right: ['ACB'], label: '樓梯下的儲藏室，層板 DE' };
        if (i) { o.len = [['BC', S(bc)], ['DE', S(de)], ['AD', '？']]; return H.Q(h + 'AB＝' + ab + ' 公分，BC＝' + bc + ' 公分，層板長 ' + de + ' 公分。D 要離樓梯最上面的 A 幾公分？', '層板平行地面，AD：AB＝DE：BC＝' + de + '：' + bc + '。AD＝' + ab + '×' + de + '÷' + bc + '＝<b>' + ad + '</b> 公分。',
          cm(ad, [[db, '這是 D 到 B 的長，題目問離 A 多遠。', 'read'], [de, '層板和樓梯是不同的邊，不一樣長。', 'propseg'], [ab - (bc - de), '要看比，不是看差多少公分。', 'propseg']]), { ab: ab, bc: bc, de: de }, { setupOpts: [ab + '×' + de + '÷' + bc, [ab + '×(' + bc + '−' + de + ')÷' + bc, 'propseg'], [ab + '−(' + bc + '−' + de + ')', 'propseg']], svg: mix(p, o) }); }
        o.len = [['AD', S(ad)], ['DB', S(db)], ['BC', S(bc)], ['DE', '？']];
        return H.Q(h + 'AD＝' + ad + ' 公分，DB＝' + db + ' 公分，BC＝' + bc + ' 公分。層板要多長？', '層板的長要用「上段比全部」：AB＝' + ad + '＋' + db + '＝' + ab + '，DE＝' + bc + '×' + ad + '÷' + ab + '＝<b>' + de + '</b> 公分。',
          cm(de, [[R(bc * ad, db), '地面 BC 要對整條樓梯 AB，不是對 DB。', 'propseg'], [bc - de, 'DE 要對上段 AD，不是下段 DB。', 'propseg']]), { ad: ad, db: db, bc: bc }, { setupOpts: [bc + '×' + ad + '÷(' + ad + '＋' + db + ')', [bc + '×' + ad + '÷' + db, 'propseg'], [bc + '×' + db + '÷(' + ad + '＋' + db + ')', 'propseg']], svg: mix(p, o) });
      } },
      { k: 'wTripod', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var q = H.pick(r, [[2, 3], [3, 4], [3, 2], [4, 3], [3, 5]]), s = q[0] + q[1], m = H.ri(r, 14, 26), w = H.ri(r, 8, 16), ad = q[0] * m, db = q[1] * m, bc = s * w, de = q[0] * w, ab = s * m; if (ab < 100 || ab > 160 || bc / ab < 0.45 || bc / ab > 0.8) return null;
        var p = up(ab, ab, bc, q[0] / s), h = '攝影機腳架從正面看，兩支腳 AB、AC 一樣長，中間有一根跟地面平行的橫桿 DE。', o = { seg: ['BAC', ['DE', 'r'], 'BC-'], label: '腳架的兩支腳和橫桿' };
        if (i) { o.len = [['DB', S(db)], ['BC', S(bc)], ['DE', '？']]; return H.Q(h + 'AB＝' + ab + ' 公分，DB＝' + db + ' 公分，兩支腳尖的距離 BC＝' + bc + ' 公分。橫桿 DE 是幾公分？', '先算上段 AD＝' + ab + '−' + db + '＝' + ad + '。DE：BC＝AD：AB，DE＝' + bc + '×' + ad + '÷' + ab + '＝<b>' + de + '</b> 公分。',
          cm(de, [[bc - de, 'DE 要對上段 AD，不是下段 DB。', 'propseg'], [R(bc * ad, db), 'BC 要對整支腳 AB，不是對 DB。', 'propseg']]), { ab: ab, db: db, bc: bc }, { setupOpts: [bc + '×(' + ab + '−' + db + ')÷' + ab, [bc + '×' + db + '÷' + ab, 'propseg'], [bc + '×(' + ab + '−' + db + ')÷' + db, 'propseg']], svg: mix(p, o) }); }
        o.len = [['AD', S(ad)], ['DB', S(db)], ['DE', S(de)], ['BC', '？']];
        return H.Q(h + 'AD＝' + ad + ' 公分，DB＝' + db + ' 公分，橫桿 DE＝' + de + ' 公分。兩支腳尖 B、C 相距幾公分？', 'BC 要跟整支腳配：AB＝' + ad + '＋' + db + '＝' + ab + '，BC＝' + de + '×' + ab + '÷' + ad + '＝<b>' + bc + '</b> 公分。',
          cm(bc, [[R(de * db, ad), 'BC 要對整支腳 AB，不是對 DB。', 'propseg'], [de + db, '要看比，不是加上 DB。', 'propseg']]), { ad: ad, db: db, de: de }, { setupOpts: [de + '×(' + ad + '＋' + db + ')÷' + ad, [de + '×' + db + '÷' + ad, 'propseg'], [de + '＋' + db, 'propseg']], svg: mix(p, o) });
      } },
      { k: 'wRiver', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var q = H.pick(r, [[3, 2], [4, 3], [5, 2], [5, 3], [2, 3], [3, 1]]), m = H.ri(r, 4, 9), w = H.ri(r, 3, 6), a = q[0] * m, b = q[1] * m, s = q[0] + q[1], bd = q[0] * w, ce = s * w; if (a < 14 || a > 40 || b < 6 || ce / (a + b) < 0.45 || ce / (a + b) > 1.1 || a === bd || a === ce || i && q[0] === 5) return null;   // 兩題的比不要一樣
        var e = ce * 0.18, p = { A: [0, a + b], B: [0, b], C: [0, 0], D: [bd, b], E: [ce, 0], a: [-e * 2, a + b], b: [ce + e, a + b], c: [-e * 2, b], d: [ce + e, b] }, T = ['小安', '小宇'][i];
        return H.Q(T + '想量河寬。對岸有一棵樹 A，這岸的 B 正對著樹，C 在 B 的正後方，A、B、C 在一直線上。BD、CE 都跟河岸平行，A、D、E 也在一直線上。量到 BC＝' + b + ' 公尺、BD＝' + bd + ' 公尺、CE＝' + ce + ' 公尺。河寬 AB 是幾公尺？',
          'BD 平行 CE，所以 AB：AC＝BD：CE。設 AB＝x，AC＝x＋' + b + '，x：(x＋' + b + ')＝' + bd + '：' + ce + '＝' + q[0] + '：' + s + '。x 占 ' + q[0] + ' 份，' + b + ' 公尺占 ' + q[1] + ' 份，x＝<b>' + a + '</b> 公尺。',
          H.num(a, { suf: '公尺', err: E([[R(b * bd, ce), 'CE 要對整條 AC，不是對 BC。', 'propseg'], [a + b, '這是 AC 的長，河寬是 AB。', 'read'], [bd, 'BD 是沿著河岸走的，不是河寬。', 'read']]) }), { b: b, bd: bd, ce: ce },
          { setupOpts: ['x：(x＋' + b + ')＝' + bd + '：' + ce, ['x：' + b + '＝' + bd + '：' + ce, 'propseg'], ['(x＋' + b + ')：x＝' + bd + '：' + ce, 'propseg']], svg: mix(p, { seg: [['ab', 'b'], ['cd', 'b'], 'ACE', 'AE', 'BD'], len: [['AB', '？'], ['BC', S(b)], ['BD', S(bd)], ['CE', S(ce)]], label: '河的兩岸、樹 A 和走過的路線' }) });
      } }
    ],
    lit: [{ id: 'g9a2-L1',
      ctx: { cap: '在梯子上加踏板', text: '爸爸有一座 A 字梯，從側面看是三角形 ABC。梯腳 AB 長 180 公分，AC 長 168 公分，張開後兩腳在地面上的距離 BC 是 120 公分。他想在兩支梯腳中間加踏板，每一片踏板 DE 都要跟地面平行，D 釘在 AB 上，E 釘在 AC 上。', svg: mix(up(180, 168, 120, 0.4), { seg: ['BAC', ['DE', 'r'], 'BC-'], len: [['BC', '120']], label: 'A 字梯的側面和一片踏板 DE' }), src: '數字是假設的' },
      qs: [
        { q: '第一片踏板的 D 釘在離頂端 A 45 公分的地方。E 要釘在離 A 幾公分的地方，踏板才會跟地面平行？', d: 1, t: 'num', a: R(42), suf: '公分', err: [[45, '兩支梯腳不一樣長，離頂端的距離也不會一樣。', 'propseg'], [33, '要看比，不是看差多少公分。', 'propseg'], [56, '168 是整支梯腳，左邊也要用整支 180。', 'propseg']], why: '踏板平行地面，AE：AC＝AD：AB＝45：180＝1：4。AE＝168÷4＝<b>42</b> 公分。', v: { ab: 180, ac: 168, ad: 45 } },
        { q: '哪一個算式可以算出第一片踏板的長？（D 離頂端 A 45 公分，DB＝135 公分）', d: 2, t: 'mc', opts: ['120×45÷180', '120×45÷135', '120×135÷180', '120−180＋135'], ov: ['120×45÷180', '120×45÷135', '120×135÷180', '120−180＋135'], a: 0, oe: [null, 'propseg', 'propseg', 'propseg'], why: 'DE 要對上段 AD，BC 要對整條 AB：DE：120＝45：180，所以是 <b>120×45÷180</b>。', v: { ab: 180, ac: 168, bc: 120, ad: 45 } },
        { q: '爸爸手邊還有一片 80 公分長的木板，想當第二片踏板，剛好接在兩支梯腳中間。D 要釘在離地面那一端 B 幾公分的地方？（沿著梯腳量）', d: 3, t: 'num', a: R(60), suf: '公分', err: [[120, '這是離頂端 A 的距離，題目問離 B 多遠。', 'read'], [40, '要看比，不是看差多少公分。', 'propseg'], [108, 'BC 是整個三角形的底，要對整條 AB，不是對 DB。', 'propseg']], why: 'AD：AB＝DE：BC＝80：120＝2：3，AD＝180×[[2/3]]＝120 公分。離 B 是 180−120＝<b>60</b> 公分。', v: { ab: 180, ac: 168, bc: 120, de: 80 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
