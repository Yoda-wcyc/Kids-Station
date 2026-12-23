/* 國二 八下 3-1 內角與外角（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：互餘、互補、對頂角；三角形內角和、外角；多邊形內角和；正多邊形的一個內角。不考：多邊形外角和的公式；平行線的角（g8b10）；等腰三角形的性質（g8b8）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖的角度都照數字畫，每題轉不同方向。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, O = [0, 0];
  var CN = { 3: '三角形', 4: '四邊形', 5: '五邊形', 6: '六邊形', 7: '七邊形', 8: '八邊形', 9: '九邊形', 10: '十邊形', 11: '十一邊形', 12: '十二邊形', 13: '十三邊形', 14: '十四邊形', 15: '十五邊形', 16: '十六邊形', 18: '十八邊形', 20: '二十邊形', 24: '二十四邊形' };
  var SETS = ['ABCDE', 'PQRST', 'DEFGH', 'KLMNP', 'RSTUV'];   // 三角形三個頂點＋延長線上的兩點
  var inn = function (n) { return 180 * (n - 2) / n; };          // 正 n 邊形的一個內角
  var deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var dg = function (v) { return H.fmt(v, 'dec') + ' 度'; };
  // 三角形：x、y 是下面兩個角（直角也可以），底邊長 6
  function tri(x, y) { var c = 6 * Math.sin(y * Math.PI / 180) / Math.sin((x + y) * Math.PI / 180); return [G.on(O, c, x), O, [6, 0]]; }   // [上, 左, 右]
  // 整張圖轉一個角度、有時左右翻（keep：題目有說向左、向右，不能翻）
  function spin(p, r, keep) { var d = H.ri(r, 0, 359), m = !keep && r() < 0.5 ? -1 : 1, q = {}; Object.keys(p).forEach(function (k) { q[k] = G.turn([p[k][0] * m, p[k][1]], O, d); }); return q; }
  // 在 ks 這幾個點上多疊幾個不標名字的點，別的字母就會標到離它們遠的那一邊，不會壓到角的弧線
  function pull(p, ks) { for (var j = 0; j < 16; j++) p['_' + j] = p[ks[j % ks.length]]; return p; }
  function fig(p, o) { var q = { pt: p }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  // 照內角畫多邊形：最後兩條邊用「接回起點」算出來；邊太短就重抽
  function poly(a, len) {
    var n = a.length, d = 0, p = [O], i, dir = [0]; for (i = 1; i < n; i++) dir.push(d += 180 - a[i]);
    for (i = 0; i < n - 2; i++) p.push(G.on(p[i], len[i], dir[i]));
    var q = p[n - 2], e = G.meet(q, G.on(q, 1, dir[n - 2]), O, G.on(O, 1, dir[n - 1])), u = G.dist(q, e), w = G.dist(e, O);
    if (u < 2.2 || w < 2.2 || u > 9 || w > 9 || G.dist(G.on(q, u, dir[n - 2]), e) > 1e-6 || G.dist(G.on(e, w, dir[n - 1]), O) > 1e-6) return null;
    p.push(e); return p;
  }
  function obj(names, pts) { var o = {}; pts.forEach(function (p, i) { o[names[i]] = p; }); return o; }
  // 正 n 邊形：從 a 出發，第一條邊往 d 度、長 s，t＝1 逆時針／−1 順時針
  function reg(n, a, d, s, t) { var p = [a], i; for (i = 1; i < n; i++) p.push(G.on(p[i - 1], s, d + t * 360 / n * (i - 1))); return p; }
  var LOW = 'abcdefghijklmnopqrstuvwxyz', ring = function (s) { return s + s[0]; };
  var SUM3 = '三角形的內角和是 180 度', EXT = '外角等於不相鄰的兩個內角相加';
  var KIND = ['銳角三角形', '直角三角形', '鈍角三角形', '條件不夠，不能判斷'], id = function (s) { return s; };
  // 重點卡、學頁共用的圖
  var T0 = function (o) { var t = tri(48, 74); return fig({ A: t[0], B: t[1], C: t[2], D: [9.4, 0] }, o); };
  var BI = function (o) { var t = tri(54, 78), b = G.on(O, 4, 27), c = G.on(t[2], 4, 141); return fig({ A: t[0], B: O, C: t[2], I: G.meet(O, b, t[2], c) }, o); };
  // 兩塊正多邊形共用一條邊，剩下的空隙角
  function gap(n, m, r, s) { var a = inn(n), b = inn(m), p = reg(n, O, a, 3, -1), q = reg(m, O, a, 3, 1), pt = obj(LOW, p), nb = LOW.slice(n, n + m - 2).split(''); q.slice(2).forEach(function (x, i) { pt[nb[i]] = x; });
    var pp = LOW.slice(0, n), qq = 'ab' + nb.join(''); return fig(spin(pt, r), { seg: [ring(pp), ring(qq)], fill: [pp, qq], ang: [[pp[n - 1] + 'a' + qq[m - 1], s]] }); }

  MG.unit({
    id: 'g8b5', pending: '待課本核對', e0: 'polyang',
    cards: [
      { t: '互餘：兩個角相加是 90 度。互補：兩個角相加是 180 度。對頂角一樣大。',
        ex: '∠1＝38 度。它的餘角是 90−38＝<b>52 度</b>，補角是 180−38＝<b>142 度</b>，對頂角是 <b>38 度</b>。',
        why: '互餘可以拼成直角，互補可以拼成一直線。兩條直線交叉時，相對的兩個角都跟旁邊同一個角互補，所以一樣大。',
        svg: fig({ a: G.on(O, 4, 38), b: G.on(O, 4, 218), c: [4, 0], d: [-4, 0], o: O }, { seg: ['ab', 'cd'], ang: [['aoc', '38°'], ['aod', '142°', 'b'], ['bod', '38°']] }) },
      { t: '三角形的三個內角相加是 180 度。',
        ex: '兩個內角是 48 度和 74 度，第三個角是 180−48−74＝<b>58 度</b>。',
        why: '把三個角撕下來，尖角對在一起排好，剛好拼成一直線，就是 180 度。',
        svg: T0({ pt: (function () { var t = tri(48, 74); return { A: t[0], B: t[1], C: t[2] }; })(), seg: ['ABCA'], ang: [['ABC', '48°'], ['ACB', '74°'], ['BAC', '58°', 'b']] }) },
      { t: '三角形的外角＝不相鄰的兩個內角相加。',
        ex: '∠A＝58 度，∠B＝48 度，外角 ∠ACD＝58＋48＝<b>106 度</b>。',
        why: '外角和旁邊的內角拼成 180 度；三個內角也是 180 度。拿掉同一個 ∠ACB，剩下的一定一樣大。',
        svg: T0({ seg: ['ABCA', 'CD'], ang: [['BAC', '58°'], ['ABC', '48°'], ['ACD', '106°', 'b']] }) },
      { t: 'n 邊形的內角和＝(n−2)×180 度。',
        ex: '七邊形可以切成 7−2＝5 個三角形，內角和是 5×180＝<b>900 度</b>。',
        why: '從一個頂點往外連線，每個三角形都用到一條對面的邊。和這個頂點相連的 2 條邊用不到，所以三角形比邊數少 2 個。',
        svg: fig(obj(LOW, reg(7, O, 10, 3, 1)), { seg: ['abcdefga', ['ac-', 'b'], ['ad-', 'b'], ['ae-', 'b'], ['af-', 'b']] }) },
      { t: '正多邊形的每個內角一樣大：先算內角和，再除以邊數。',
        ex: '正九邊形：(9−2)×180＝1260，1260÷9＝<b>140 度</b>。',
        why: '「正」多邊形的邊一樣長、角也一樣大，所以全部的和可以平分給每一個角。',
        svg: fig(obj(LOW, reg(9, O, 0, 3, 1)), { seg: ['abcdefghia'], ang: [['iab', '140°']] }) }
    ],
    learn: [
      { steps: 'A', title: '兩條角平分線夾幾度', k: ['bis'], frames: [
        { t: '三角形 ABC 裡，∠A＝48 度。BI 把 ∠B 平分，CI 把 ∠C 平分。要找 ∠BIC。', svg: BI({ seg: ['ABCA', ['BI', 'b'], ['CI', 'b']], ang: [['BAC', '48°'], ['BIC', '？', 'b']] }) },
        { t: '先不用知道 ∠B、∠C 各是幾度，只要知道它們的和。', m: '∠B＋∠C＝180−48＝132 度', svg: BI({ seg: ['ABCA', ['BI', 'b'], ['CI', 'b']], ang: [['BAC', '48°'], ['ABC', '', 'b'], ['ACB', '', 'b']] }) },
        { t: '兩條平分線各取一半，合起來就是這個和的一半。', m: '∠IBC＋∠ICB＝132÷2＝66 度', svg: BI({ fill: ['IBC'], seg: ['ABCA', ['BI', 'b'], ['CI', 'b']], ang: [['IBC', '', 'b'], ['ICB', '', 'b']] }) },
        { t: '最後看小三角形 IBC。它的內角和也是 180 度，扣掉剛才的 66 度。', m: '∠BIC＝180−66＝114 度', svg: BI({ fill: ['IBC'], seg: ['ABCA', ['BI', 'b'], ['CI', 'b']], ang: [['BIC', '114°', 'b']] }) }] },
      { steps: 'B', title: '從一個內角找出邊數', k: ['idx', 'reg'], frames: [
        { t: '一個正多邊形的每個內角都是 160 度，它有幾個邊？先假設有 n 個邊。' },
        { t: '內角和有兩種算法。第一種：切成 n−2 個三角形。', m: '內角和＝180×(n−2)' },
        { t: '第二種：n 個角都是 160 度，乘起來。', m: '內角和＝160×n' },
        { t: '兩種算法算的是同一個東西，所以相等。解出 n。', m: '180n−360＝160n，20n＝360，n＝18' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'rel', d: 1, n: 5, f: function (r, H, i) {
        var x = H.ri(r, 21, 78), s; if (x === 45 || x === 60 || x === 30) return null;
        if (i === 0) return H.Q('∠1 和 ∠2 互餘，∠1＝' + x + ' 度。∠2 是幾度？', '互餘就是相加 90 度，剛好拼成直角：90−' + x + '＝<b>' + (90 - x) + '</b> 度。',
          deg(90 - x, [[180 - x, '相加 180 度是互補，互餘是相加 90 度。', 'angsum'], [x, '互餘是相加 90 度，不是一樣大。', 'angsum']]), { i: i, x: x },
          { svg: fig(spin({ a: [5, 0], b: [0, 5], c: G.on(O, 5, x), o: O }, r), { seg: ['aobo', 'oc'], ang: [['aoc', '∠1'], ['boc', '∠2', 'b']] }) });
        if (i === 1) { s = H.ri(r, 102, 156); return H.Q('A、O、B 在一直線上，∠AOC＝' + s + ' 度。∠BOC 是幾度？', '兩個角合起來是一直線，互補，相加 180 度：180−' + s + '＝<b>' + (180 - s) + '</b> 度。',
          deg(180 - s, [[s, '這兩個角相加是 180 度，不是一樣大。', 'angsum'], [s - 90, '一直線是 180 度，不是 90 度。', 'angsum'], [360 - s, '繞一圈才是 360 度，一直線是 180 度。', 'calc']]), { i: i, x: s },
          { svg: fig(spin({ A: [-5, 0], B: [5, 0], O: O, C: G.on(O, 5, 180 - s) }, r), { seg: ['AB', 'OC'], ang: [['AOC', s + '°'], ['BOC', '？', 'b']] }) }); }
        if (i === 2 || i === 3) return H.Q('直線 AB 和直線 CD 交於 O，∠AOC＝' + x + ' 度。' + (i === 2 ? '∠BOD' : '∠AOD') + ' 是幾度？', i === 2 ? '∠BOD 在 ∠AOC 的正對面，是對頂角，一樣大：<b>' + x + '</b> 度。' : 'C、O、D 在一直線上，∠AOC 和 ∠AOD 互補：180−' + x + '＝<b>' + (180 - x) + '</b> 度。',
          deg(i === 2 ? x : 180 - x, i === 2 ? [[180 - x, '這是旁邊的角，∠BOD 是正對面的角。', 'read'], [90 - x, '這兩條線沒有互相垂直，不能用 90 度。', 'angsum']] : [[x, '對頂角才一樣大，∠AOD 在旁邊。', 'read'], [90 - x, '一直線是 180 度，不是 90 度。', 'angsum']]), { i: i, x: x },
          { svg: fig(spin(pull({ A: [5, 0], B: [-5, 0], C: G.on(O, 5, x), D: G.on(O, 5, x + 180), O: O }, 'AD'), r), { seg: ['AB', 'CD'], ang: [['AOC', x + '°'], [i === 2 ? 'BOD' : 'AOD', '？', 'b']] }) });
        return H.Q('一個角的餘角是 ' + x + ' 度，這個角的補角是幾度？', '先找出這個角：90−' + x + '＝' + (90 - x) + ' 度。再算補角：180−' + (90 - x) + '＝<b>' + (90 + x) + '</b> 度。',
          deg(90 + x, [[180 - x, x + ' 度是餘角，要先算出原來的角。', 'read'], [90 - x, '這是原來的角，題目問它的補角。', 'read']]), { i: i, x: x });
      } },
      { k: 'tri', d: 1, n: 5, f: function (r, H, i) {
        var x = H.ri(r, 32, 88), y = H.ri(r, 32, 88), z = 180 - x - y, L = SETS[i], right = i === 3; if (right) y = 90, z = 90 - x;
        if (z < 28 || x === y || z === x || z === y || !right && z === 90 || x === 60 || y === 60 || z === 60 || x === 45) return null;
        var t = tri(x, y), p = {}; p[L[0]] = t[0]; p[L[1]] = t[1]; p[L[2]] = t[2]; p = spin(p, r);
        var a = '∠' + L[1], b = '∠' + L[2], tn = L.slice(0, 3), o = { seg: [ring(tn)], ang: [[L[0] + L[1] + L[2], x + '°'], [L[1] + L[0] + L[2], '？', 'b']] }; if (right) o.right = [L[0] + L[2] + L[1]]; else o.ang.push([L[0] + L[2] + L[1], y + '°']);
        return H.Q('三角形 ' + tn + ' 中，' + a + '＝' + x + ' 度，' + b + (right ? ' 是直角' : '＝' + y + ' 度') + '。∠' + L[0] + ' 是幾度？', SUM3 + '，扣掉知道的兩個角：180−' + x + '−' + y + '＝<b>' + z + '</b> 度。',
          deg(z, right ? [[180 - x, '直角也是三角形的一個角，90 度也要扣掉。', 'read'], [x, '兩個銳角相加是 90 度，不一定一樣大。', 'calc']] : [[x + y, '這是兩個角的和，還要用 180 度去減。', 'extang'], [180 - x, '只扣了一個角，' + y + ' 度也要扣掉。', 'read'], [360 - x - y, '360 度是四邊形的內角和，三角形是 180 度。', 'polyang']]), { x: x, y: y }, { svg: fig(p, o) });
      } },
      { k: 'ext', d: 1, n: 5, f: function (r, H, i) {
        var x = H.ri(r, 34, 86), y = H.ri(r, 34, 86), c = 180 - x - y, L = SETS[(i + 2) % 5]; if (c < 34 || x === y || c === x || c === y || c === 90 || x === 60 || y === 60 || c === 60) return null;
        var t = tri(y, c), p = {}; p[L[0]] = t[0]; p[L[1]] = t[1]; p[L[2]] = t[2]; p[L[3]] = [9.2, 0]; p = spin(p, r);
        var q = '延長三角形 ' + L.slice(0, 3) + ' 的 ' + L[1] + L[2] + ' 邊到 ' + L[3] + '。', E = '∠' + L[0] + L[2] + L[3], adj = i === 4, ask = [L[0] + L[2] + L[3], '？', 'b'];
        return H.Q(q + (adj ? '∠' + L[1] + '＝' + y + ' 度，∠' + L[0] + L[2] + L[1] + '＝' + c + ' 度。' : '∠' + L[0] + '＝' + x + ' 度，∠' + L[1] + '＝' + y + ' 度。') + E + ' 是幾度？', adj ? '外角和旁邊的內角拼成一直線，相加 180 度：180−' + c + '＝<b>' + (180 - c) + '</b> 度。這裡用不到 ' + y + ' 度。' : E + ' 是外角，' + EXT + '：' + x + '＋' + y + '＝<b>' + (x + y) + '</b> 度。',
          deg(180 - c, adj ? [[y + c, '要加的是「不相鄰」的兩個內角，∠' + L[0] + L[2] + L[1] + ' 就在外角旁邊。', 'extang'], [180 - y - c, '這是 ∠' + L[0] + '，不是外角。', 'extang']] : [[c, '這是旁邊的內角，外角是它的補角。', 'extang'], [180 - x, '外角旁邊的內角不是 ∠' + L[0] + '。', 'extang']]), { x: x, y: y },
          { svg: fig(p, { seg: [ring(L.slice(0, 3)), L[2] + L[3]], ang: [[L[0] + L[1] + L[2], y + '°'], adj ? [L[0] + L[2] + L[1], c + '°'] : [L[1] + L[0] + L[2], x + '°'], ask] }) });
      } },
      { k: 'nm', d: 1, n: 4, f: function (r, H, i) {
        var x = H.ri(r, 48, 76), y = H.ri(r, 48, 76), L = SETS[(i * 2 + 1) % 5], A = L[0], B = L[1], C = L[2], D = L[3], E = L[4]; if (x + y > 134 || x === y || 180 - x - y === x || 180 - x - y === y) return null;
        var t = tri(y, 180 - x - y), p = {}; p[A] = t[0]; p[B] = t[1]; p[C] = t[2]; p[D] = [9.4, 0]; p[E] = G.at(t[0], t[2], 1 + 3.4 / G.dist(t[0], t[2])); p = spin(p, r);
        var s = fig(p, { seg: [A + B + C + A, C + D, C + E] }), q = '把三角形 ' + A + B + C + ' 的 ' + B + C + ' 邊延長到 ' + D + '，' + A + C + ' 邊延長到 ' + E + '。', n = function (a, b, c) { return '∠' + a + b + c; };
        var acd = n(A, C, D), dce = n(D, C, E), acb = n(A, C, B), abc = n(A, B, C), bac = n(B, A, C), v = { L: L, i: i, x: x, y: y }, X = { svg: s };
        if (i === 0) return H.Q(q + '下面哪一個是三角形 ' + A + B + C + ' 的外角？', '外角是「一條邊」和「另一條邊的延長線」夾的角。' + A + C + ' 是邊，' + C + D + ' 是 ' + B + C + ' 的延長線，所以是 <b>' + acd + '</b>。' + dce + ' 的兩邊都是延長線，不算。', H.mce(acd, [[dce, 'extang'], [acb, 'extang'], [abc, 'extang']], id), v, X);
        if (i === 1) return H.Q(q + acd + ' 等於哪兩個角相加？', acd + ' 是外角，' + EXT + '。它旁邊的是 ' + acb + '，另外兩個就是 <b>' + bac + '＋' + abc + '</b>。', H.mce(bac + '＋' + abc, [[bac + '＋' + acb, 'extang'], [abc + '＋' + acb, 'extang'], [acb + '＋' + dce, 'extang']], id), v, X);
        if (i === 2) return H.Q(q + '哪一個角和 ' + acd + ' 相加是 180 度？', B + '、' + C + '、' + D + ' 在一直線上，' + acd + ' 和旁邊的 <b>' + acb + '</b> 合起來就是一直線，180 度。', H.mce(acb, [[bac, 'extang'], [abc, 'extang'], [n(B, C, E), 'extang']], id), v, X);
        return H.Q(q + '哪一個角一定和 ' + dce + ' 一樣大？', dce + ' 的兩邊是 ' + B + C + ' 和 ' + A + C + ' 的延長線，它的正對面是 <b>' + acb + '</b>。對頂角一樣大。', H.mce(acb, [[acd, 'read'], [bac, 'read'], [abc, 'read']], id), v, X);
      } },
      // ---------- d2 ----------
      { k: 'two', d: 2, n: 4, f: function (r, H, i) {
        var x = H.ri(r, 34, 84), y = H.ri(r, 34, 84), c = 180 - x - y, L = SETS[(i * 2) % 5], A = L[0], B = L[1], C = L[2], D = L[3], E = L[4]; if (c < 34 || x === y || c === x || c === y || c === 90 || x === 60 || y === 60 || c === 60) return null;
        var t = tri(y, c), p = {}; p[A] = t[0]; p[B] = t[1]; p[C] = t[2]; p[D] = [9, 0]; if (i % 2) { p[E] = [-3, 0]; pull(p, A); } p = spin(p, r);
        var acd = '∠' + A + C + D;
        if (i % 2) return H.Q(E + '、' + B + '、' + C + '、' + D + ' 在一直線上，∠' + A + B + E + '＝' + (180 - y) + ' 度，' + acd + '＝' + (180 - c) + ' 度。∠' + B + A + C + ' 是幾度？', '先把外角換成旁邊的內角：180−' + (180 - y) + '＝' + y + '，180−' + (180 - c) + '＝' + c + '。再用內角和：180−' + y + '−' + c + '＝<b>' + x + '</b> 度。',
          deg(x, [[180 - x, '這是兩個內角 ' + y + '＋' + c + ' 的和，還要用 180 度去減。', 'calc'], [180 + x, '這是兩個外角直接相加，要先換成內角。', 'extang']]), { i: i, y: y, c: c },
          { svg: fig(p, { seg: [A + B + C + A, E + B, C + D], ang: [[A + B + E, (180 - y) + '°'], [A + C + D, (180 - c) + '°'], [B + A + C, '？', 'b']] }) });
        return H.Q('延長三角形 ' + A + B + C + ' 的 ' + B + C + ' 邊到 ' + D + '，' + acd + '＝' + (x + y) + ' 度，∠' + A + '＝' + x + ' 度。∠' + B + ' 是幾度？', EXT + '，所以 ∠' + A + '＋∠' + B + '＝' + (x + y) + ' 度，∠' + B + '＝' + (x + y) + '−' + x + '＝<b>' + y + '</b> 度。',
          deg(y, [[c, '這是外角旁邊的 ∠' + A + C + B + '。', 'extang'], [180 - x, '180 度要扣掉的是兩個內角。', 'read'], [2 * x + y, '外角已經是兩個角的和，要用減的。', 'extang']]), { i: i, x: x, e: x + y },
          { svg: fig(p, { seg: [A + B + C + A, C + D], ang: [[B + A + C, x + '°'], [A + C + D, (x + y) + '°'], [A + B + C, '？', 'b']] }) });
      } },
      { k: 'quad', d: 2, n: 4, f: function (r, H, i) {
        var a, k, j = i === 3; if (j) { k = H.pick(r, [[2, 3, 4, 3], [4, 5, 6, 3], [5, 4, 6, 5], [3, 5, 4, 6], [5, 7, 4, 8], [4, 3, 6, 7], [7, 5, 6, 6]]); var u = k[0] + k[1] + k[2] + k[3]; a = k.map(function (z) { return z * 360 / u; }); }
        else { a = [H.ri(r, 58, 128), H.ri(r, 58, 128), H.ri(r, 58, 128)]; a.push(360 - a[0] - a[1] - a[2]); }
        if (a.some(function (z, n) { return z < 50 || z > 138 || !j && (z === 90 || z === 60 || z === 120 || a.indexOf(z) !== n); })) return null;
        var p = poly(a, [5, 4.4]); if (!p) return null; p = obj('ABCD', p); var d = a[3], s3 = a[0] + a[1] + a[2], F = function (e) { return [['DAB', a[0] + '°'], ['ABC', a[1] + '°'], ['BCD', a[2] + '°'], e]; }, g = '∠A＝' + a[0] + ' 度，∠B＝' + a[1] + ' 度，∠C＝' + a[2] + ' 度';
        if (j) { var mx = Math.max.apply(0, k); return H.Q('四邊形 ABCD 中，∠A：∠B：∠C：∠D＝' + k.join('：') + '。最大的角是幾度？', '四邊形的內角和是 360 度，一共 ' + u + ' 份，一份是 360÷' + u + '＝' + 360 / u + ' 度。最大的占 ' + mx + ' 份：<b>' + mx * 360 / u + '</b> 度。',
          deg(mx * 360 / u, [[H.R(mx * 180, u), '四邊形的內角和是 360 度，不是 180 度。', 'polyang'], [360 / u, '這是一份的大小，還要乘 ' + mx + '。', 'read']]), { k: k }, { svg: fig(spin(p, r), { seg: ['ABCDA'] }) }); }
        if (i === 1) { p.E = G.at(p.C, p.D, 1 + 2.4 / G.dist(p.C, p.D)); return H.Q('四邊形 ABCD 中，' + g + '。把 CD 延長到 E，∠ADE 是幾度？', '四邊形的內角和是 360 度，∠ADC＝360−' + a[0] + '−' + a[1] + '−' + a[2] + '＝' + d + ' 度。∠ADE 和它互補：180−' + d + '＝<b>' + (180 - d) + '</b> 度。',
          deg(180 - d, [[d, '這是裡面的 ∠ADC，∠ADE 在外面。', 'read'], [360 - d, '∠ADE 和 ∠ADC 拼成一直線，是 180 度。', 'calc']]), { a: a, i: i }, { svg: fig(spin(p, r), { seg: ['ABCDA', 'DE'], ang: F(['ADE', '？', 'b']) }) }); }
        return H.Q('四邊形 ABCD 中，' + g + '。∠D 是幾度？', '四邊形可以切成 2 個三角形，內角和是 360 度：360−' + a[0] + '−' + a[1] + '−' + a[2] + '＝<b>' + d + '</b> 度。',
          i === 2 ? H.mce(d, [[180 - d, 'extang'], [360 - a[0] - a[1], 'read'], [540 - s3 - 2 * (180 - d) > 0 ? 540 - s3 : d + 10, 'polyang'], [d - 10, 'calc'], [a[1], 'calc']], dg) : deg(d, [[360 - a[0] - a[1], '只扣了兩個角，∠C 也要扣掉。', 'read'], [540 - s3, '540 度是五邊形的內角和，四邊形是 360 度。', 'polyang']]), { a: a, i: i }, { svg: fig(spin(p, r), { seg: ['ABCDA'], ang: F(['CDA', '？', 'b']) }) });
      } },
      { k: 'sum', d: 2, n: 4, f: function (r, H, i) {
        var n = H.ri(r, [7, 9, 7, 7][i], [16, 13, 9, 9][i]), S = 180 * (n - 2), p; if (n === 13 && i > 0) return null;
        if (i === 0) return H.Q(CN[n] + '的內角和是幾度？', '從一個頂點連線，可以切成 ' + n + '−2＝' + (n - 2) + ' 個三角形，每個 180 度：180×' + (n - 2) + '＝<b>' + S + '</b> 度。',
          deg(S, [[180 * n, '三角形的個數比邊數少 2 個。', 'polyang'], [180 * (n - 1), '三角形的個數要少 2 個，不是少 1 個。', 'polyang'], [180 * (n - 3), n - 3 + ' 是對角線的條數，三角形還要多 1 個。', 'polyang']]), { n: n });
        if (i === 1) return H.Q('從一個多邊形的一個頂點，最多可以畫出 ' + (n - 3) + ' 條對角線。這個多邊形的內角和是幾度？', n - 3 + ' 條對角線會把它切成 ' + (n - 2) + ' 個三角形（切 1 刀變 2 塊，切 2 刀變 3 塊）。180×' + (n - 2) + '＝<b>' + S + '</b> 度。',
          deg(S, [[180 * (n - 3), '三角形的個數比對角線多 1 個。', 'polyang'], [180 * (n - 5), n - 3 + ' 是對角線的條數，不是邊數。', 'read']]), { n: n });
        if (i === 2) { p = obj(LOW, reg(n, O, 0, 3, 1)); var c = [0, 0], f = LOW.slice(0, n).split(''); f.forEach(function (k) { c[0] += p[k][0] / n; c[1] += p[k][1] / n; }); p.z = [c[0] + 0.7, c[1] - 0.6];
          return H.Q('在' + CN[n] + '裡面選一點，和每個頂點連起來，切成 ' + n + ' 個三角形。這個' + CN[n] + '的內角和是幾度？', n + ' 個三角形一共 180×' + n + '＝' + 180 * n + ' 度。中間那一圈 360 度不是' + CN[n] + '的角，要扣掉：' + 180 * n + '−360＝<b>' + S + '</b> 度。',
            deg(S, [[180 * n, '中間那一圈 360 度不是多邊形的角，要扣掉。', 'polyang'], [180 * n - 180, '中間一整圈是 360 度，不是 180 度。', 'polyang']]), { n: n }, { svg: fig(spin(p, r), { seg: [ring(LOW.slice(0, n))].concat(f.map(function (k) { return ['z' + k + '-', 'b']; })), dot: 'z' }) }); }
        var a = [H.ri(r, 84, 134), H.ri(r, 84, 134), H.ri(r, 84, 134), H.ri(r, 84, 134)], e = 540 - a[0] - a[1] - a[2] - a[3]; if (e < 84 || e > 134 || a.concat(e).some(function (z, j, w) { return z === 90 || w.indexOf(z) !== j; })) return null;
        p = poly(a.concat(e), [4, 4, 4]); if (!p) return null; var t = '五邊形 ABCDE 中，∠A＝' + a[0] + ' 度，∠B＝' + a[1] + ' 度，∠C＝' + a[2] + ' 度，∠D＝' + a[3] + ' 度。∠E 是幾度？', s = a[0] + a[1] + a[2] + a[3];
        return H.Q(t, '五邊形可以切成 3 個三角形，內角和是 180×3＝540 度。四個角的和是 ' + s + ' 度，∠E＝540−' + s + '＝<b>' + e + '</b> 度。',
          deg(e, [[720 - s, '720 度是六邊形的內角和，五邊形要切成 3 個三角形。', 'polyang'], [180 - e, '這是 ∠E 的外角。', 'extang']]), { n: 5, a: a }, { svg: fig(spin(obj('ABCDE', p), r), { seg: ['ABCDEA'], ang: [['EAB', a[0] + '°'], ['ABC', a[1] + '°'], ['BCD', a[2] + '°'], ['CDE', a[3] + '°'], ['DEA', '？', 'b']] }) });
      } },
      { k: 'reg', d: 2, n: 4, f: function (r, H, i) {
        var n = H.pick(r, [[9, 15, 20], [8, 10, 12], [8, 10, 12, 18], [10, 12, 15, 18, 20]][i]), m = H.pick(r, [8, 9, 10, 12, 15]), a = inn(n), S = 180 * (n - 2), N = '正' + CN[n], w = '內角和是 180×(' + n + '−2)＝' + S + ' 度，' + n + ' 個角一樣大，' + S + '÷' + n + '＝', p = obj(LOW, reg(n, O, 0, 3, 1)), L = LOW.slice(0, n);
        if (i === 1) { p.x = [-3, 0]; return H.Q('把' + N + '的一條邊延長，多出來的那個外角是幾度？', w + a + ' 度，這是內角。外角和它互補：180−' + a + '＝<b>' + (180 - a) + '</b> 度。',
          deg(180 - a, [[a, '這是內角，外角要用 180 度去減。', 'extang'], [360 - a, '內角和外角拼成一直線，是 180 度。', 'extang'], [180 / n, '180 度是一個三角形的內角和，要先乘 ' + n + '−2。', 'polyang']]), { n: n, i: i }, { svg: fig(spin(p, r), { seg: [ring(L), ['ax-', 'k']], ang: [[L[n - 1] + 'ax', '？', 'b']] }) }); }
        if (i === 3) { if (n <= m) return null; var b = inn(m); return H.Q(N + '的一個內角，比正' + CN[m] + '的一個內角多幾度？', '分開算：' + N + '是 180×' + (n - 2) + '÷' + n + '＝' + a + ' 度，正' + CN[m] + '是 180×' + (m - 2) + '÷' + m + '＝' + b + ' 度，相差 <b>' + (a - b) + '</b> 度。',
          deg(a - b, [[180 * (n - m), '這是內角「和」的差，還沒有平分給每個角。', 'polyang'], [180, '不是每多一條邊就多 180 度，那是內角和。', 'polyang'], [H.sub(H.R(180, m), H.R(180, n)), '要先算內角和，再除以邊數。', 'polyang']]), { n: n, m: m, i: i }); }
        return H.Q(N + '的一個內角是幾度？', w + '<b>' + a + '</b> 度。', i === 2 ? H.mce(a, [[360 / n, 'polyang'], [inn(n) + 180 / n, 'polyang'], [S, 'polyang'], [a - 180 / n, 'polyang']], dg)
          : deg(a, [[S, '這是全部的和，還要除以 ' + n + '。', 'polyang'], [180 - a, '這是外角，題目問內角。', 'extang'], [180 / n, '180 要先乘 (' + n + '−2)，再除以 ' + n + '。', 'polyang']]), { n: n, i: i }, n > 12 ? {} : { svg: fig(spin(p, r), { seg: [ring(L)], ang: [[L[n - 1] + 'ab', '？', 'b']] }) });
      } },
      { k: 'kind', d: 2, n: 3, f: function (r, H, i) {
        var x, y, z, q, w, s; if (i === 0) { x = H.ri(r, 24, 46); y = H.ri(r, 24, 46); if (x + y > 82 || x === y) return null; q = '三角形的兩個內角是 ' + x + ' 度和 ' + y + ' 度。這是哪一種三角形？'; z = 180 - x - y; w = '第三個角是 180−' + x + '−' + y + '＝' + z + ' 度，比 90 度大，所以是<b>鈍角三角形</b>。'; }
        else if (i === 1) { x = H.ri(r, 24, 66); y = 90; z = 90 - x; if (x === 45 || x === 30 || x === 60) return null; q = '三角形 ABC 中，∠A＝' + x + ' 度，∠B 的外角是 ' + (180 - z) + ' 度。這是哪一種三角形？'; w = '∠B＝180−' + (180 - z) + '＝' + z + ' 度，∠C＝180−' + x + '−' + z + '＝90 度，所以是<b>直角三角形</b>。'; }
        else { var k = H.pick(r, [[4, 5, 6], [5, 6, 7], [3, 4, 5], [2, 3, 4], [5, 7, 8]]); s = k[0] + k[1] + k[2]; k = H.shuffle(k, r); x = k[0] * 180 / s; y = k[1] * 180 / s; z = k[2] * 180 / s; q = '三角形三個內角的比是 ' + k.join('：') + '。這是哪一種三角形？'; w = '180 度分成 ' + s + ' 份，一份 ' + 180 / s + ' 度，最大的角是 ' + Math.max(x, y, z) + ' 度，比 90 度小，所以是<b>銳角三角形</b>。'; }
        var a = KIND[[2, 1, 0][i]]; return H.Q(q, w, H.mce(a, KIND.filter(function (t) { return t !== a; }).map(function (t) { return [t, 'calc']; }), id), { x: x, y: y, z: i === 1 ? 180 - z : 0, i: i });
      } },
      // ---------- d3 ----------
      { k: 'idx', d: 3, n: 3, f: function (r, H, i) {
        var n, t, m, k; if (i === 0) { n = H.ri(r, 11, 16); t = 180 * (n - 2); return H.Q('一個多邊形的內角和是 ' + t + ' 度，它是幾邊形？', '一個三角形 180 度，' + t + '÷180＝' + (n - 2) + ' 個三角形。邊數比三角形多 2：' + (n - 2) + '＋2＝<b>' + n + '</b>，是' + (CN[n] || n + ' 邊形') + '。',
          H.num(n, { suf: '邊形', err: [[n - 2, '這是三角形的個數，邊數還要加 2。', 'polyang'], [n - 1, '邊數比三角形的個數多 2，不是多 1。', 'polyang'], [n - 4, '是加 2，不是再減 2。', 'polyang']] }), { s: t }); }
        if (i === 1) { n = H.pick(r, [9, 10, 12, 15, 20, 24]); t = inn(n); return H.Q('一個正多邊形的每個內角都是 ' + t + ' 度，它有幾個邊？', '設有 n 個邊，內角和用兩種方法算：180(n−2)＝' + t + 'n，' + (180 - t) + 'n＝360，n＝<b>' + n + '</b>。',
          H.num(n, { suf: '個邊', err: [[H.add(H.R(t, 180), 2), t + ' 度只是一個角，不是內角和。', 'polyang'], [H.R(360, t), '要除的是 180−' + t + '，不是 ' + t + '。', 'polyang'], [H.R(180, 180 - t), '180(n−2) 乘開是 180n−360，不是 180n−180。', 'calc']] }), { t: t }); }
        m = H.ri(r, 4, 8); k = H.ri(r, 2, 4); n = k * (m - 2) + 2; if (n > 16) return null;
        return H.Q('一個多邊形的內角和，是' + CN[m] + '內角和的 ' + k + ' 倍。它有幾個邊？', CN[m] + '切成 ' + (m - 2) + ' 個三角形，' + k + ' 倍就是 ' + k * (m - 2) + ' 個三角形。邊數比三角形多 2：<b>' + n + '</b> 個邊。',
          H.num(n, { suf: '個邊', err: [[m * k, '內角和變 ' + k + ' 倍，是三角形的個數變 ' + k + ' 倍，不是邊數。', 'polyang'], [n - 2, '這是三角形的個數，邊數還要加 2。', 'polyang']] }), { m: m, k: k });
      } },
      { k: 'bis', d: 3, n: 4, f: function (r, H, i) {
        var B = H.ri(r, 46, 88), C = H.ri(r, 46, 88), A = 180 - B - C, t, p, I; if (i === 3 ? A % 2 : (B + C) % 2) return null; if (A < 36 || A > 98 || A === 90 || A === 60 || A === 48 || B === C || A === B || A === C || B === 60 || C === 60) return null;
        t = tri(B, C); p = { A: t[0], B: t[1], C: t[2] };
        if (i === 3) { p.D = G.meet(p.A, G.on(p.A, 1, B + 180 + A / 2), p.B, p.C); return H.Q('三角形 ABC 中，∠B＝' + B + ' 度，∠C＝' + C + ' 度。AD 平分 ∠BAC，D 在 BC 上。∠ADC 是幾度？', '∠BAC＝180−' + B + '−' + C + '＝' + A + ' 度，一半是 ' + A / 2 + ' 度。∠ADC 是三角形 ABD 的外角：' + B + '＋' + A / 2 + '＝<b>' + (B + A / 2) + '</b> 度。',
          deg(B + A / 2, [[C + A / 2, '這是 ∠ADB，要加的是 ∠B，不是 ∠C。', 'extang'], [B + A, 'AD 把 ∠BAC 平分了，只能加一半。', 'read'], [90, '角平分線不一定和 BC 垂直。', 'read']]), { i: i, B: B, C: C }, { svg: fig(spin(p, r), { seg: ['ABCA', ['AD', 'b']], ang: [['ABC', B + '°'], ['ACB', C + '°'], ['ADC', '？', 'b']] }) }); }
        p.I = I = G.meet(p.B, G.on(p.B, 1, B / 2), p.C, G.on(p.C, 1, 180 - C / 2)); p.b = p.d = p.e = p.B; p.c = p.f = p.g = p.C;   // 多放幾個不標名字的點，I 的字才會標在角的外面
        var w = (B + C) / 2, h = 180 - w, q = '三角形 ABC 中，BI 平分 ∠ABC，CI 平分 ∠ACB。';
        var o = { w: 330, h: 300, seg: ['ABCA', ['BI', 'b'], ['CI', 'b']], ang: [] };
        if (i === 0) o.ang = [['BAC', A + '°'], ['BIC', '？', 'b']]; if (i === 1) o.ang = [['BIC', '？', 'b']]; if (i === 2) o.ang = [['BIC', h + '°'], ['BAC', '？', 'b']];
        var s = fig(spin(p, r), o);
        if (i === 0) return H.Q(q + '∠A＝' + A + ' 度，∠BIC 是幾度？', '∠B＋∠C＝180−' + A + '＝' + (B + C) + ' 度，各取一半合起來是 ' + w + ' 度。三角形 IBC 的內角和也是 180 度：180−' + w + '＝<b>' + h + '</b> 度。',
          deg(h, [[180 - A, '這是 ∠B＋∠C，還沒有平分，也不是 ∠BIC。', 'read'], [w, '這是兩個一半的和，還要用 180 度去減。', 'polyang'], [2 * A, '∠BIC 不是 ∠A 的 2 倍。', 'extang']]), { i: i, B: B, C: C }, { svg: s });
        if (i === 1) return H.Q(q + '∠ABC＝' + B + ' 度，∠ACB＝' + C + ' 度，∠BIC 是幾度？', '兩個角各取一半：' + H.fmt(H.R(B, 2), 'dec') + '＋' + H.fmt(H.R(C, 2), 'dec') + '＝' + w + ' 度。三角形 IBC 的內角和是 180 度：180−' + w + '＝<b>' + h + '</b> 度。',
          deg(h, [[A, '這是 ∠A，I 在三角形裡面，角會比較大。', 'read'], [w, '這是兩個一半的和，還要用 180 度去減。', 'polyang'], [180 - B - C / 2, '∠B 也要取一半。', 'read']]), { i: i, B: B, C: C }, { svg: s });
        return H.Q(q + '∠BIC＝' + h + ' 度，∠A 是幾度？', '兩個一半的和是 180−' + h + '＝' + w + ' 度，所以 ∠B＋∠C＝' + w + '×2＝' + 2 * w + ' 度。∠A＝180−' + 2 * w + '＝<b>' + A + '</b> 度。',
          deg(A, [[w, '這只是兩個一半的和，∠B＋∠C 還要乘 2。', 'read'], [2 * w, '這是 ∠B＋∠C，∠A 還要用 180 度去減。', 'polyang'], [h / 2, '∠A 不是 ∠BIC 的一半。', 'extang']]), { i: i, t: h }, { svg: s });
      } },
      { k: 'mix', d: 3, n: 3, f: function (r, H, i) {
        var e, n, a; if (i === 0) { e = 2 * H.ri(r, 48, 66); if (e === 120) return null; a = '∠A＋∠B＝' + e + ' 度'; return H.Q('三角形 ABC 中，∠C 的外角是 ' + e + ' 度。不知道其他的角，下面哪一個推理一定對？', '∠C 的外角等於不相鄰的 ∠A 和 ∠B 相加，所以 <b>' + a + '</b>。∠A 和 ∠B 各是多少不知道，不能說它們一樣大。',
          H.mce(a, [['∠A＋∠B＝' + (180 - e) + ' 度', 'extang'], ['∠A＋∠C＝' + e + ' 度', 'extang'], ['∠A＝∠B＝' + e / 2 + ' 度', 'read']], id), { i: i, e: e }); }
        if (i === 1) { e = H.ri(r, 41, 84); if (e === 60) return null; return H.Q('一個三角形有一個外角是 ' + e + ' 度。下面哪一個推理一定對？', '旁邊的內角是 180−' + e + '＝' + (180 - e) + ' 度，比 90 度大，所以它<b>一定是鈍角三角形</b>。外角是銳角，內角反而是鈍角。',
          H.mce('一定是鈍角三角形', [['一定是銳角三角形', 'extang'], ['一定是直角三角形', 'extang'], ['三種三角形都有可能', 'extang']], id), { i: i, e: e }); }
        n = H.pick(r, [6, 9, 10, 12]); return H.Q('把正' + CN[n] + '換成正' + CN[2 * n] + '，邊數變成 2 倍。下面哪一個說法對？', '一個內角從 ' + inn(n) + ' 度變成 ' + inn(2 * n) + ' 度；外角從 ' + (180 - inn(n)) + ' 度變成 ' + (180 - inn(2 * n)) + ' 度，<b>每個外角變成一半</b>。內角和從 ' + (n - 2) + ' 個三角形變成 ' + (2 * n - 2) + ' 個，比 2 倍還多。',
          H.mce('每個外角變成一半', [['每個內角變成 2 倍', 'polyang'], ['內角和剛好變成 2 倍', 'polyang'], ['內角和只多 360 度', 'polyang']], id), { i: i, n: n });
      } },
      // ---------- 應用題 ----------
      { k: 'wRoof', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 24, 42), y = H.ri(r, 24, 42), z = 180 - x - y; if (Math.abs(x - y) < 4 || z === 120 || x === 30 || y === 30) return null;
        var t = tri(x, y), p = { A: t[0], B: t[1], C: t[2], d: [0.6, -2], e: [5.4, -2], f: [0.6, 0], g: [5.4, 0] };
        return i ? H.Q('一間小木屋的屋頂從側面看是三角形 ABC，底邊 BC 是水平的。屋頂最高的地方 ∠A＝' + z + ' 度，左邊屋頂和水平面夾 ' + x + ' 度。右邊屋頂和水平面夾幾度？', SUM3 + '，扣掉知道的兩個角：180−' + z + '−' + x + '＝<b>' + y + '</b> 度。',
          deg(y, [[180 - z, '這是左右兩個角的和，還要扣掉左邊的 ' + x + ' 度。', 'read'], [x, '題目沒有說左右一樣斜。', 'read']]), { x: x, z: z, i: i }, { svg: fig(p, { seg: ['ABCA', 'fdeg'], ang: [['BAC', z + '°'], ['ABC', x + '°'], ['ACB', '？', 'b']] }) })
          : H.Q('一間小木屋的屋頂從側面看是三角形 ABC，底邊 BC 是水平的。左邊屋頂和水平面夾 ' + x + ' 度，右邊夾 ' + y + ' 度。屋頂最高的地方 ∠A 是幾度？', SUM3 + '，扣掉左右兩個角：180−' + x + '−' + y + '＝<b>' + z + '</b> 度。',
          deg(z, [[x + y, '這是左右兩個角的和，還要用 180 度去減。', 'extang'], [180 - 2 * x, '左右兩邊不一樣斜，要各扣各的。', 'read'], [90, '題目沒有說 ∠A 是直角，要用算的。', 'read']]), { x: x, y: y, i: i }, { svg: fig(p, { seg: ['ABCA', 'fdeg'], ang: [['ABC', x + '°'], ['ACB', y + '°'], ['BAC', '？', 'b']] }) });
      } },
      { k: 'wFold', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x, p; if (i === 0) { x = H.ri(r, 20, 38); if (x === 30) return null; var a = 5; p = { A: O, B: [a, 0], C: [a, 7], D: [0, 7], E: [a, a * Math.tan(x * Math.PI / 180)], P: G.on(O, a, 2 * x) };
          return H.Q('小安把長方形色紙 ABCD 沿著 AE 摺過去，頂點 B 落在紙上的 P 點。∠BAE＝' + x + ' 度，∠DAP 是幾度？', '摺過去的角和原來一樣大，∠EAP＝∠BAE＝' + x + ' 度。∠BAD 是直角，扣掉兩個 ' + x + ' 度：90−' + x + '×2＝<b>' + (90 - 2 * x) + '</b> 度。',
            deg(90 - 2 * x, [[90 - x, '摺過去還有一個一樣大的角，要扣兩次。', 'read'], [2 * x, '這是 ∠BAP，∠DAP 還要用 90 度去減。', 'read'], [180 - 2 * x, '長方形的角是 90 度，不是 180 度。', 'polyang']]), { i: i, x: x }, { svg: fig(spin(p, r), { fill: ['APE'], seg: ['ECDA', 'APEA', ['ABE-', 'k']], ang: [['BAE', x + '°'], ['DAP', '？', 'b']] }) }); }
        x = H.ri(r, 42, 74); if (x === 60) return null; var b = H.ri(r, 52, 74), t = tri(b, 180 - b - x), u = H.ri(r, 58, 80), w = 180 - x - u; if (180 - b - x < 40 || w < 52 || w > 82 || w === u) return null;
        // ∠ADE＝u、∠AED＝w；摺過去以後 ∠BDP＝180−2u、∠CEP＝180−2w
        var A = t[0], D = G.at(A, t[1], 2.6 / G.dist(A, t[1])), dl = G.dist(A, D), ae = dl * Math.sin(u * Math.PI / 180) / Math.sin(w * Math.PI / 180), E = G.at(A, t[2], ae / G.dist(A, t[2])), f = G.foot(A, D, E); p = { A: A, B: t[1], C: t[2], D: D, E: E, P: [2 * f[0] - A[0], 2 * f[1] - A[1]] };
        if (180 - 2 * u < 18 || 180 - 2 * w < 18 || p.P[1] < 0.5 || ae > G.dist(A, t[2]) * 0.75 || dl > G.dist(A, t[1]) * 0.75) return null;
        return H.Q('小宇把三角形色紙 ABC 的角 A 沿著 DE 往裡面摺，A 落在 P 點。∠A＝' + x + ' 度，∠BDP＋∠CEP 是幾度？', '∠ADE＋∠AED＝180−' + x + '＝' + (180 - x) + ' 度，摺過去又蓋上一樣大的兩個角。D、E 兩個平角一共 360 度：360−' + (180 - x) + '×2＝<b>' + 2 * x + '</b> 度。',
          deg(2 * x, [[180 - x, '這是 ∠ADE＋∠AED，題目問的是另外兩個角。', 'read'], [360 - (180 - x), '摺過去又蓋上一樣大的角，要扣兩次。', 'read'], [x, '兩個角的和不會剛好等於 ∠A。', 'extang']]), { i: i, x: x, b: b, u: u }, { svg: fig(spin(p, r), { fill: ['PDE'], seg: ['DBCE', 'DEPD', ['DAE-', 'k']], ang: [['DAE', x + '°'], ['BDP', '', 'b'], ['CEP', '', 'b']] }) });
      } },
      { k: 'wTile', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var n, m, a, b, g; if (i === 0) { n = m = H.pick(r, [5, 8, 9, 10, 12]); a = b = inn(n); g = 360 - 2 * a; return H.Q('設計師把兩塊一樣大的正' + CN[n] + '地磚邊對邊拼在一起。頂點旁邊還留下一個空隙，這個空隙的角是幾度？', '正' + CN[n] + '的內角是 180×' + (n - 2) + '÷' + n + '＝' + a + ' 度。繞頂點一圈是 360 度，扣掉兩塊：360−' + a + '×2＝<b>' + g + '</b> 度。',
          deg(g, [[360 - a, '頂點旁邊有兩塊地磚，要扣兩次。', 'read'], [a, '這是地磚的角，不是空隙。', 'read'], [2 * a, '這是兩塊地磚的角，空隙要用 360 度去減。', 'read']]), { n: n, m: m }, { svg: gap(n, m, r, '？') }); }
        g = H.pick(r, [[4, 5], [4, 6], [3, 8], [3, 9], [3, 10], [5, 6], [5, 8], [6, 8], [4, 9], [5, 12]]); n = g[0]; m = g[1]; a = inn(n); b = inn(m); g = 360 - a - b; if (r() < 0.5) { var t = n; n = m; m = t; t = a; a = b; b = t; }
        var N = function (k) { return k === 4 ? '正方形' : '正' + CN[k]; };
        return H.Q('一塊' + N(n) + '和一塊' + N(m) + '地磚邊對邊拼在一起，再放一塊地磚，剛好把頂點旁邊的空隙填滿。第三塊地磚在這裡的角是幾度？', N(n) + '的內角是 ' + a + ' 度，' + N(m) + '是 ' + b + ' 度。繞頂點一圈是 360 度：360−' + a + '−' + b + '＝<b>' + g + '</b> 度。',
          deg(g, [[a + b, '這是前兩塊的角，空隙要用 360 度去減。', 'read'], [360 - 2 * a, '兩塊地磚的角不一樣大，要各扣各的。', 'read'], [360 - 2 * b, '兩塊地磚的角不一樣大，要各扣各的。', 'read']]), { n: n, m: m }, { svg: gap(n, m, r, '？') });
      } },
      { k: 'wTurn', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var n = H.pick(r, i ? [8, 9, 10, 12, 15, 18] : [5, 8, 9, 10, 12]), a = inn(n), t = 180 - a, s = H.ri(r, 2, 6), p = [[-3, 0], O, [3, 0], G.on(O, 3, t), G.on(G.on(O, 3, t), 3, 2 * t)];
        if (i === 0) return H.Q('機器車要在地上走出一個正' + CN[n] + '。每走完一條邊，車頭要向左轉幾度，才能走下一條邊？', '正' + CN[n] + '的內角是 180×' + (n - 2) + '÷' + n + '＝' + a + ' 度。車頭本來朝著邊的延長線，要轉的是外角：180−' + a + '＝<b>' + t + '</b> 度。',
          deg(t, [[a, '這是內角。車頭朝前面，要轉的是外角。', 'extang'], [180 * (n - 2), '這是全部內角的和。', 'polyang'], [a / 2, '不是內角的一半，是 180 度減內角。', 'extang']]), { n: n }, { svg: fig(spin({ S: p[0], o: p[1], b: p[2], c: p[3], d: p[4] }, r, 1), { nm: { S: '出發' }, seg: ['Socd', ['ob-', 'k']], ang: [['boc', '？', 'b']], label: '走到轉角，虛線是原來的方向' }) });
        return H.Q('機器車每前進 ' + s + ' 公尺，就向左轉 ' + t + ' 度，一直重複。它第一次回到出發點時，一共走了幾公尺？', '轉 ' + t + ' 度，路線的內角是 180−' + t + '＝' + a + ' 度，走出一個正多邊形。180(n−2)＝' + a + 'n，n＝' + n + '。一共走 ' + s + '×' + n + '＝<b>' + s * n + '</b> 公尺。',
          H.num(s * n, { suf: '公尺', err: [[n, '這是邊數，還要乘每條邊 ' + s + ' 公尺。', 'read'], [s * (n - 2), n - 2 + ' 是三角形的個數，邊數還要加 2。', 'polyang'], [H.R(180 * s, t), '轉滿 180 度只是朝反方向，還沒有回到出發點。', 'polyang']] }), { t: t, s: s }, { svg: fig(spin({ S: p[0], o: p[1], b: p[2], c: p[3], d: p[4] }, r, 1), { nm: { S: '出發' }, seg: ['Socd', ['ob-', 'k']], ang: [['boc', t + '°']], label: '每走一段就向左轉' }) });
      } }
    ],
    lit: [{ id: 'g8b5-L1',
      ctx: { cap: '廣場的地磚能不能拼滿', text: '社區要替廣場鋪地磚。所有的地磚都是正多邊形、邊長一樣，而且要邊對邊拼。想要拼滿不留空隙，繞著每個頂點的角加起來要剛好 360 度。', src: '數字是假設的' },
      qs: [
        { q: '第一種設計想用正八邊形的地磚。正八邊形的一個內角是幾度？', d: 1, t: 'num', a: H.R(135), suf: '度', err: [[1080, '這是內角和，還要除以 8。', 'polyang'], [45, '這是外角，題目問內角。', 'extang'], [180, '算成 180×8÷8 了。三角形的個數比邊數少 2 個，是 6 個。', 'polyang']], why: '正八邊形切成 6 個三角形，內角和是 180×6＝1080 度。8 個角一樣大，1080÷8＝<b>135</b> 度。', v: { n: 8 } },
        { q: '第二種設計只用一種地磚。下面哪一種可以自己拼滿，不留空隙？', d: 2, t: 'mc', opts: ['正六邊形', '正五邊形', '正九邊形', '正十邊形'], ov: ['正六邊形', '正五邊形', '正九邊形', '正十邊形'], a: 0, oe: [null, 'polyang', 'polyang', 'polyang'], why: '360 要能被內角整除。<b>正六邊形</b>的內角是 120 度，3 塊剛好 360 度。正五邊形 108 度、正九邊形 140 度、正十邊形 144 度，都除不盡。', v: {} },
        { q: '第三種設計，每個頂點旁邊放一塊正方形、一塊正五邊形，再放一塊正多邊形，剛好拼滿。第三塊是正幾邊形？', d: 3, t: 'num', a: H.R(20), suf: '邊形', err: [[162, '這是第三塊的內角，題目問它有幾個邊。', 'read'], [18, '三角形有 18 個，邊數還要加 2。', 'polyang']], why: '正五邊形的內角是 108 度，第三塊的內角是 360−90−108＝162 度。設它有 n 個邊，180(n−2)＝162n，18n＝360，n＝<b>20</b>。', v: { a: 4, b: 5 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
