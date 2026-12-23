/* 國二 八下 3-5 三角形的邊角關係（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：兩邊的和大於第三邊、第三邊的範圍、大邊對大角、大角對大邊、外角比遠的內角大。不考：兩個三角形夾角大、對邊就大（樞紐定理）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖照題目的數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, O = [0, 0], E = 'triineq', S = 'sideang';
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: err }); };
  // 三個角 → [A, B, C]（邊長照正弦的比例）；三個邊 → [A, B, C]
  function byAng(a, b) { var R = Math.PI / 180, c = 180 - a - b; return [G.on(O, 10 * Math.sin(c * R), b), O, [10 * Math.sin(a * R), 0]]; }
  function bySide(ab, bc, ca) { var t = G.sss(bc, ca, ab); return [t.A, t.B, t.C]; }
  function spin(p, d, m) { var o = {}; Object.keys(p).forEach(function (k) { o[k] = G.turn(m ? [-p[k][0], p[k][1]] : p[k], O, d); }); return o; }
  function rot(r, p) { return spin(p, H.ri(r, 0, 359), r() < 0.5); }
  function fg(p, o) { o.pt = p; o.w = o.w || 300; o.label = o.label || '三角形 ' + Object.keys(p).filter(function (k) { return /[A-Z]/.test(k); }).join('、'); return H.fig(o); }
  function tri(n, T) { var p = {}; T.forEach(function (t, i) { p[n[i]] = t; }); return p; }
  var side = function (n, i) { return [n[1] + n[2], n[2] + n[0], n[0] + n[1]][i]; };                 // 第 i 個角的對邊
  var an = function (n, i) { return n[(i + 1) % 3] + n[i] + n[(i + 2) % 3]; };
  // 三個角：每個 32 度以上，彼此差 7 度以上，不用 60、90 度
  function rndA(r) { var a = H.ri(r, 32, 105), b = H.ri(r, 32, 105), c = 180 - a - b, s = [a, b, c].sort(function (x, y) { return x - y; }); return s[0] < 32 || s[1] - s[0] < 7 || s[2] - s[1] < 7 || s.indexOf(60) >= 0 || s.indexOf(90) >= 0 ? null : [a, b, c]; }
  var SIDES = []; (function () { for (var a = 5; a < 14; a++) for (var b = a + 1; b < 15; b++) for (var c = b + 1; c < 17; c++) { var T, g; if (a + b <= c + 1 || a === 5 && b === 7 || a === 6 && b === 7 && c === 9) continue; T = bySide(a, b, c); g = [G.ang(T[1], T[0], T[2]), G.ang(T[0], T[1], T[2]), G.ang(T[0], T[2], T[1])].sort(function (x, y) { return x - y; }); if (g[0] >= 30 && g[1] - g[0] >= 6 && g[2] - g[1] >= 6) SIDES.push([a, b, c]); } })();
  var NM = ['ABC', 'PQR', 'DEF', 'KLM', 'STU'];
  var by = function (v) { return [0, 1, 2].sort(function (x, y) { return v[y] - v[x]; }); };         // 由大到小的位置

  MG.unit({
    id: 'g8b9', pending: '待課本核對', e0: E,
    cards: [
      { t: '三角形任兩邊相加，要大於第三邊。只要檢查最短的兩邊就夠了。',
        ex: '4、6、9：4＋6＝10，比 9 大，<b>可以</b>。4、6、10：4＋6＝10，剛好相等，<b>不行</b>。',
        why: '直走最近，繞路一定比較遠。如果兩根短的接起來剛好和長的一樣，就會躺平，圍不出三角形。',
        svg: fg(spin(tri('ABC', bySide(4, 9, 6)), 0), { seg: ['ABCA'], len: [['AB', '4'], ['BC', '9'], ['CA', '6']] }) },
      { t: '第三邊要比「兩邊相減」長，比「兩邊相加」短。',
        ex: '兩邊是 6 和 10，第三邊要大於 10−6＝<b>4</b>，小於 10＋6＝<b>16</b>。',
        why: '兩根棒子慢慢打開，打到最開接近相加，合到最緊接近相減，兩頭都碰不到。' },
      { t: '同一個三角形裡，比較長的邊，對面的角比較大。',
        ex: 'AB＝6、BC＝11、CA＝8。BC 最長，對面的 <b>∠A 最大</b>；AB 最短，對面的 <b>∠C 最小</b>。',
        why: '角張得越開，對面的兩個端點就離得越遠。要看「對面」，不是看旁邊。',
        svg: fg(spin(tri('ABC', bySide(6, 11, 8)), 0), { seg: ['AB', 'CA', ['BC', 'r']], len: [['AB', '6'], ['BC', '11'], ['CA', '8']], ang: [['BAC', '']] }) },
      { t: '反過來也對：比較大的角，對面的邊比較長。',
        ex: '∠A＝42 度、∠B＝65 度，∠C＝180−42−65＝73 度。∠C 最大，對面的 <b>AB 最長</b>。',
        why: '先把三個角都算出來再比。直角三角形的 90 度最大，所以斜邊最長。',
        svg: fg(spin(tri('ABC', byAng(42, 65)), 0), { seg: [['AB', 'r'], 'BC', 'CA'], ang: [['BAC', '42°', 'b'], ['ABC', '65°', 'b'], ['ACB', '73°']] }) },
      { t: '三角形的外角，比兩個不相鄰的內角都大。',
        ex: '∠ACD 是外角，∠ACD＝∠A＋∠B，所以 <b>∠ACD＞∠A</b>，<b>∠ACD＞∠B</b>。',
        why: '外角是兩個遠的內角加起來，當然比其中任何一個都大。和旁邊的 ∠ACB 就不一定了。',
        svg: fg({ A: [1.6, 4], B: O, C: [4.4, 0], D: [7.4, 0] }, { seg: ['ABCA', 'CD'], ang: [['ACD', ''], ['BAC', '', 'b'], ['ABC', '', 'b']] }) },
      { t: '等腰三角形只給兩個長度時，兩種可能都要試，圍不成的刪掉。',
        ex: '兩邊是 3 和 7。3、3、7：3＋3＝6，不到 7，圍不成。只剩 7、7、3，周長是 <b>17</b>。',
        why: '題目沒說哪一個是腰。先列出兩種，再用「兩邊相加大於第三邊」檢查。' }
    ],
    learn: [
      { steps: 'A', title: '第三邊可以多長', k: ['mx', 'rng', 'cnt'], frames: [
        { t: 'AB 長 9、BC 長 4，在 B 點用釘子釘住，可以開開合合。AC 會是多少？', svg: fg({ A: O, B: [9, 0], C: G.on([9, 0], 4, 80) }, { seg: ['AB', 'BC', ['AC-', 'r']], len: [['AB', '9'], ['BC', '4'], ['AC', '？']] }) },
        { t: '打到最開，三點排成一直線，AC＝9＋4＝13。這時候躺平了，不是三角形，所以 AC 要比 13 短。', m: 'AC＜13', svg: fg({ A: O, B: [9, 0], C: [13, 0] }, { seg: ['ABC'], len: [['AB', '9'], ['BC', '4']], dot: 'ABC' }) },
        { t: '合到最緊，C 疊到 AB 上，AC＝9−4＝5。這也躺平了，所以 AC 要比 5 長。', m: 'AC＞5', svg: fg({ A: O, B: [9, 0], C: [5, 0] }, { seg: ['AB'], len: [['AC', '5'], ['CB', '4']], dot: 'ABC' }) },
        { t: '合起來，AC 在 5 和 13 之間，兩頭都不能等於。是整數的話，就是 6、7、8、9、10、11、12。', m: '5＜AC＜13，整數有 7 個' }] },
      { steps: 'B', title: '兩個三角形裡找最長的線', k: ['long', 'mix'], frames: [
        { t: '圖裡有五條線段，哪一條最長？大角對大邊只能在同一個三角形裡用，所以先看左邊的三角形。', svg: Q4([50, 55], [70, 48], { ang: 1 }) },
        { t: '△ABD：∠A＝180−50−55＝75 度，最大，所以對面的 BD 是這三條裡最長的。', m: 'BD＞AD，BD＞AB', svg: Q4([50, 55], [70, 48], { fill: ['ABD'], red: 'BD' }) },
        { t: '△BCD：∠C＝180−70−48＝62 度，∠CBD＝70 度最大，所以對面的 CD 最長，比 BD 還長。', m: 'CD＞BD', svg: Q4([50, 55], [70, 48], { fill: ['BCD'], red: 'CD' }) },
        { t: 'BD 是兩個三角形共用的，像接力棒一樣，把兩邊接起來比。', m: 'CD＞BD＞其他，所以 CD 最長' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'can', d: 1, n: 6, f: function (r, H, i) {
        var seen = {}, mk = function (k) { for (var t = 0; t < 40; t++) { var a = H.ri(r, 3, 9), b = H.ri(r, a + 1, 13), c = a + b + k; if (c <= b || c > 20 || seen[a + b + '|' + c] || a === 5 && b === 7) continue; seen[a + b + '|' + c] = 1; return [a, b, c]; } return [3, 4, 7 + k]; };
        var no = i % 2, sh = function (t) { return H.shuffle(t, r).join('、'); }, A = no ? mk(i === 3 ? H.ri(r, 1, 3) : 0) : mk(-H.ri(r, 1, 2)), W = no ? [mk(-1), mk(-2), mk(-3)] : [mk(0), mk(H.ri(r, 1, 3)), mk(0)], s = A[0] + A[1];
        return H.Q('下面四組長度（單位：公分），哪一組' + (no ? '「不能」' : '可以') + '圍成三角形？', '看最短的兩邊相加，有沒有比最長的大。<b>' + A.join('、') + '</b>：' + A[0] + '＋' + A[1] + '＝' + s + (no ? s === A[2] ? '，和 ' + A[2] + ' 剛好相等，會躺平，圍不成。' : '，比 ' + A[2] + ' 小，兩根碰不到，圍不成。' : '，比 ' + A[2] + ' 大，可以。其他三組的兩短邊相加都沒有比較大。'),
          H.mce(sh(A), W.map(function (t) { return [sh(t), E]; })), { no: no });
      } },
      { k: 'big', d: 1, n: 4, f: function (r, H, i) {
        var n = NM[i], s = H.shuffle(H.pick(r, SIDES), r), p = rot(r, tri(n, bySide(s[2], s[0], s[1]))), q = by(s), k = i % 2 ? q[2] : q[0], w = i % 2 ? '短' : '長';   // s[j]＝第 j 個角的對邊
        return H.Q('△' + n + ' 中，' + [2, 0, 1].map(function (j) { return side(n, j) + '＝' + s[j] + ' 公分'; }).join('，') + '。哪一個角最' + (i % 2 ? '小' : '大') + '？', '最' + w + '的邊是 ' + side(n, k) + '，它對面的角是 ∠' + n[k] + '，所以 <b>∠' + n[k] + '</b> 最' + (i % 2 ? '小' : '大') + '。',
          H.mce('∠' + n[k], [['∠' + n[q[1]], S], ['∠' + n[i % 2 ? q[0] : q[2]], S], ['要用量角器量才知道', S]]), { p: p, n: n, small: i % 2 }, { svg: fg(p, { seg: [n + n[0]], len: [2, 0, 1].map(function (j) { return [side(n, j), String(s[j])]; }) }) });
      } },
      { k: 'long', d: 1, n: 3, f: function (r, H, i) {
        var n = NM[(i + 1) % 5], A = rndA(r); if (!A) return null; var q = by(A), k = i === 1 ? q[2] : q[0], g = [0, 1, 2].filter(function (j) { return j !== k; }), p = rot(r, tri(n, byAng(A[0], A[1]))), w = i === 1 ? ['短', '小'] : ['長', '大'];
        return H.Q('△' + n + ' 中，∠' + n[g[0]] + '＝' + A[g[0]] + ' 度，∠' + n[g[1]] + '＝' + A[g[1]] + ' 度。哪一邊最' + w[0] + '？', '先算第三個角：∠' + n[k] + '＝180−' + A[g[0]] + '−' + A[g[1]] + '＝' + A[k] + ' 度，最' + w[1] + '。它對面的邊是 <b>' + side(n, k) + '</b>，所以最' + w[0] + '。',
          H.mce(side(n, k), [[side(n, g[0]), S], [side(n, g[1]), S], ['三邊一樣長', S]]), { p: p, n: n, short: i === 1 }, { svg: fg(p, { seg: [n + n[0]], ang: g.map(function (j) { return [an(n, j), A[j] + '°']; }) }) });
      } },
      { k: 'mx', d: 1, n: 6, f: function (r, H, i) {
        var a = H.ri(r, 4, 15), b = H.ri(r, a + 2, 22), lo = i % 2; if (lo && b - a === a) return null;
        return H.Q('三角形有兩邊長 ' + (r() < 0.5 ? a + ' 公分和 ' + b : b + ' 公分和 ' + a) + ' 公分，第三邊的長度也是整數公分。第三邊最' + (lo ? '短' : '長') + '是幾公分？', lo ? '第三邊要大於兩邊相減：' + b + '−' + a + '＝' + (b - a) + '。剛好 ' + (b - a) + ' 會躺平，所以最短是 <b>' + (b - a + 1) + '</b> 公分。' : '第三邊要小於兩邊相加：' + a + '＋' + b + '＝' + (a + b) + '。剛好 ' + (a + b) + ' 會躺平，所以最長是 <b>' + (a + b - 1) + '</b> 公分。',
          cm(lo ? b - a + 1 : a + b - 1, lo ? [[b - a, '剛好等於相減，三邊會躺平，要再長一點。', E], [1, '太短了，' + a + ' 和 1 接起來碰不到 ' + b + ' 的另一頭。', E], [a, '第三邊不一定要和已知的邊一樣長。', E]] : [[a + b, '剛好等於相加，三邊會躺平，要再短一點。', E], [b, '第三邊可以比已知的兩邊都長。', E], [b - a + 1, '這是最短的，題目問最長。', 'read']]), { a: a, b: b, lo: lo });
      } },
      // ---------- d2 ----------
      { k: 'rng', d: 2, n: 5, f: function (r, H, i) {
        var a = H.ri(r, 4, 14), b = H.ri(r, a + 3, 22), k = H.ri(r, 2, 6), d = b - a, s = a + b, L = ['＜ x ＜', ''];
        if (i < 3) return H.Q('三角形的三邊長是 ' + a + ' 公分、' + b + ' 公分和 x 公分。x 要在哪兩個數之間？', '要比相減大、比相加小：' + b + '−' + a + '＝' + d + '，' + b + '＋' + a + '＝' + s + '。所以 x 大於 <b>' + d + '</b>、小於 <b>' + s + '</b>。',
          H.nums([d, s], L, { err: [[H.tup(0, s), '太短也不行，x 要比兩邊相減還大。', E], [H.tup(d + 1, s - 1), 'x 不一定是整數，例如 ' + d + '.5 也可以。', 'read'], [H.tup(a, b), 'x 可以比 ' + a + ' 短，也可以比 ' + b + ' 長。', E]] }), { a: a, b: b, k: 0 });
        if (d - k < 1) return null;
        return H.Q('三角形的三邊長是 ' + a + ' 公分、' + b + ' 公分和 (x＋' + k + ') 公分。x 要在哪兩個數之間？', '第三邊 x＋' + k + ' 要大於 ' + b + '−' + a + '＝' + d + '，小於 ' + b + '＋' + a + '＝' + s + '。兩邊都減 ' + k + '，x 大於 <b>' + (d - k) + '</b>、小於 <b>' + (s - k) + '</b>。',
          H.nums([d - k, s - k], L, { err: [[H.tup(d, s), '這是第三邊 x＋' + k + ' 的範圍，還要減 ' + k + ' 才是 x。', 'setx'], [H.tup(d + k, s + k), '把 ' + k + ' 搬到另一邊，要用減的。', 'eqmov'], [H.tup(0, s - k), '太短也不行，第三邊要比兩邊相減還大。', E]] }), { a: a, b: b, k: k });
      } },
      { k: 'cnt', d: 2, n: 6, f: function (r, H, i) {
        var a = H.ri(r, 4, 10), b = H.ri(r, a + 1, 17), lo = b - a, hi = a + b, m = i % 3, ok = function (x) { return m === 0 || (m === 1 ? x > b : x % 2 === 0); }, L = [], j; for (j = lo + 1; j < hi; j++) if (ok(j)) L.push(j); var n = L.length, all = 2 * a - 1;
        if (m === 0 && b === a + 2) return null; var ds = L.length > 7 ? L.slice(0, 2).join('、') + '……' + L[n - 1] : L.join('、');
        return H.Q('三角形有兩邊長 ' + a + ' 公分和 ' + b + ' 公分，第三邊是' + ['整數公分', '整數公分，而且比另外兩邊都長', '偶數公分'][m] + '。第三邊有幾種可能的長度？', '第三邊大於 ' + b + '−' + a + '＝' + lo + '，小於 ' + b + '＋' + a + '＝' + hi + '。' + (m ? '符合條件的有 ' : '整數有 ') + ds + '，共 <b>' + n + '</b> 種。',
          H.num(n, { suf: '種', err: m === 0 ? [[all + 2, lo + ' 和 ' + hi + ' 會躺平，都不能算。', E], [2 * a, '直接用 ' + hi + '−' + lo + ' 會多算一種，' + hi + ' 會躺平，不能算。', E], [all - 1, '從 ' + (lo + 1) + ' 數到 ' + (hi - 1) + '，頭尾都要算進去。', 'calc'], [hi - 1, '太短也不行，要比 ' + lo + ' 大。', E]] : m === 1 ? [[a, hi + ' 會躺平，不能算。', E], [all, '第三邊還要比 ' + b + ' 長，短的那些要刪掉。', 'read']] : [[all, '題目只要偶數。', 'read'], [Math.floor((hi - 1) / 2), '太短也不行，要比 ' + lo + ' 大。', E]].concat(lo % 2 === 0 ? [[n + 2, lo + ' 和 ' + hi + ' 會躺平，都不能算。', E]] : []) }), { a: a, b: b, m: m });
      } },
      { k: 'ord', d: 2, n: 5, f: function (r, H, i) {
        var n = NM[(i + 3) % 5], v, p, o = { seg: [n + n[0]] }, f = i % 2, show = function (q) { return q.map(function (j) { return f ? side(n, j) : '∠' + n[j]; }).join('＞'); }, q;
        if (f) { v = rndA(r); if (!v) return null; p = rot(r, tri(n, byAng(v[0], v[1]))); } else { v = H.shuffle(H.pick(r, SIDES), r); p = rot(r, tri(n, bySide(v[2], v[0], v[1]))); } q = by(v);
        var g = H.shuffle([0, 1, 2], r).slice(0, 2).sort(), h = 3 - g[0] - g[1]; if (f) o.ang = g.map(function (j) { return [an(n, j), v[j] + '°']; }); else o.len = [2, 0, 1].map(function (j) { return [side(n, j), String(v[j])]; });
        var wr = [[q[2], q[1], q[0]], [q[1], q[0], q[2]], [q[0], q[2], q[1]], [q[1], q[2], q[0]]].map(function (z) { return [show(z), S]; });
        return f ? H.Q('△' + n + ' 中，∠' + n[g[0]] + '＝' + v[g[0]] + ' 度，∠' + n[g[1]] + '＝' + v[g[1]] + ' 度。三邊由長到短排，哪一個對？', '∠' + n[h] + '＝180−' + v[g[0]] + '−' + v[g[1]] + '＝' + v[h] + ' 度。角由大到小是 ' + q.map(function (j) { return '∠' + n[j]; }).join('、') + '，換成對面的邊，就是 <b>' + show(q) + '</b>。', H.mce(show(q), wr), { p: p }, { svg: fg(p, o) })
          : H.Q('△' + n + ' 中，' + [2, 0, 1].map(function (j) { return side(n, j) + '＝' + v[j] + ' 公分'; }).join('，') + '。三個角由大到小排，哪一個對？', '邊由長到短是 ' + q.map(function (j) { return side(n, j); }).join('、') + '，換成對面的角，就是 <b>' + show(q) + '</b>。', H.mce(show(q), wr), { p: p }, { svg: fg(p, o) });
      } },
      { k: 'ext', d: 2, n: 3, f: function (r, H, i) {
        var A = rndA(r); if (!A) return null; var T = byAng(A[0], A[1]), p = tri('ABC', T);
        if (i === 1) {
          p.D = G.at(p.A, p.C, 0.35 + 0.25 * r()); p.E = G.at(p.B, p.D, 0.45 + 0.2 * r()); var a = G.ang(p.B, p.A, p.C), d = G.ang(p.B, p.D, p.C), e = G.ang(p.B, p.E, p.C); if (d - a < 12 || e - d < 12 || e > 160) return null; p = rot(r, p);
          return H.Q('D 在 AC 上，E 在 BD 上。∠BEC、∠BDC、∠A 由大到小排，哪一個對？', '∠BDC 是 △ABD 的外角，比 ∠A 大。∠BEC 是 △CDE 的外角，比 ∠BDC 大。所以 <b>∠BEC＞∠BDC＞∠A</b>。',
            H.mce('∠BEC＞∠BDC＞∠A', [['∠A＞∠BDC＞∠BEC', 'extang'], ['∠BDC＞∠BEC＞∠A', 'extang'], ['∠BEC＞∠A＞∠BDC', 'extang']]), { p: p }, { svg: fg(p, { h: 280, seg: ['ABCA', 'BD', 'EC'], ang: [['BAC', '', 'g'], ['BDC', '', 'b'], ['BEC', '']] }) });
        }
        var x = 180 - A[2], w = x - H.ri(r, 28, 46); if (i === 2) { if (w < 34) return null; p = tri('ABC', byAng(w, x - w)); } p.D = G.at(p.B, p.C, 1.6); p = rot(r, p);   // 圖就畫成答案的角度
        if (i === 0) { if (A[2] > 80) return null; return H.Q('D 在 BC 的延長線上。不管三角形 ABC 是什麼形狀，哪一個「一定」對？', '∠ACD 是外角，等於 ∠A＋∠B，所以一定比 ∠A 大。∠ACB 如果是鈍角，∠ACD 就比它小，其他兩個也不一定。答案是 <b>∠ACD＞∠A</b>。',
          H.mce('∠ACD＞∠A', [['∠ACD＞∠ACB', 'extang'], ['∠ACB＞∠A', S], ['∠A＞∠B', 'read']]), { p: p }, { svg: fg(p, { seg: ['ABCA', 'CD'], ang: [['ACD', '']] }) }); }
        if (Math.abs(x - 90) < 8 || x > 138 || w === 180 - x || Math.abs(w - 2 * (x - w)) < 1) return null;
        return H.Q('D 在 BC 的延長線上，∠ACD＝' + x + ' 度。∠A 可能是下面哪一個？', '∠ACD 是外角，等於 ∠A＋∠B，所以 ∠A 要比 ' + x + ' 度小。四個裡面只有 <b>' + w + ' 度</b>可以。',
          H.mce(w, [[x, 'extang'], [x + H.ri(r, 3, 8), 'extang'], [x + H.ri(r, 12, 25), 'extang']], function (v) { return v + ' 度'; }), { p: p, x: x }, { svg: fg(p, { seg: ['ABCA', 'CD'], ang: [['ACD', x + '°'], ['BAC', '？', 'b']] }) });
      } },
      // ---------- d3 ----------
      { k: 'isor', d: 3, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 4, 11), b;
        if (i === 1) { var P = 4 * a + 2 * H.ri(r, 1, 6) - a % 2, leg = (P - a) / 2; if (leg % 1 || P - 2 * a < 2 * a || a === 6 && P === 26) return null; return H.Q('等腰三角形的周長是 ' + P + ' 公分，其中一邊是 ' + a + ' 公分。它的腰是幾公分？', '如果 ' + a + ' 是腰，底是 ' + P + '−' + a + '−' + a + '＝' + (P - 2 * a) + '，可是 ' + a + '＋' + a + '＝' + 2 * a + '，沒有比 ' + (P - 2 * a) + ' 大，圍不成。所以 ' + a + ' 是底，腰＝(' + P + '−' + a + ')÷2＝<b>' + leg + '</b> 公分。',
          cm(leg, [[a, a + ' 當腰的話，底是 ' + (P - 2 * a) + '，圍不成三角形。', E], [P - 2 * a, '這是把 ' + a + ' 當成腰算出來的底，圍不成三角形。', E], [P - a, '兩個腰加起來才是這麼多，還要除以 2。', 'calc']]), { P: P, a: a }); }
        if (i === 3) { b = H.ri(r, a + 2, 2 * a - 1); if (b >= 2 * a) return null; return H.Q('等腰三角形的兩邊長是 ' + a + ' 公分和 ' + b + ' 公分。它的周長最大是幾公分？', '兩種都圍得成：' + a + '、' + a + '、' + b + ' 的周長是 ' + (2 * a + b) + '；' + b + '、' + b + '、' + a + ' 的周長是 ' + (a + 2 * b) + '。最大是 <b>' + (a + 2 * b) + '</b> 公分。',
          cm(a + 2 * b, [[2 * a + b, '這是另一種，周長比較小。', 'read'], [a + b, '只加了兩邊，三角形有三邊。', 'calc'], [3 * b, '這樣三邊都是 ' + b + '，沒有用到 ' + a + '。', 'read']]), { a: a, b: b }); }
        b = i ? 2 * a : H.ri(r, 2 * a + 1, 2 * a + 7); var z = r() < 0.5;
        return H.Q('等腰三角形的兩邊長是 ' + (z ? b + ' 公分和 ' + a : a + ' 公分和 ' + b) + ' 公分。它的周長是幾公分？', '試兩種：' + a + '、' + a + '、' + b + '，' + a + '＋' + a + '＝' + 2 * a + (i ? '，和 ' + b + ' 相等，會躺平' : '，比 ' + b + ' 小') + '，圍不成。只剩 ' + b + '、' + b + '、' + a + '，周長是 <b>' + (a + 2 * b) + '</b> 公分。',
          cm(a + 2 * b, [[2 * a + b, a + '、' + a + '、' + b + ' 圍不成三角形，' + a + '＋' + a + ' 沒有比 ' + b + ' 大。', E], [a + b, '只加了兩邊，等腰三角形還有一條腰。', 'calc']]), { a: a, b: b });
      } },
      { k: 'per', d: 3, n: 3, f: function (r, H, i) {
        var P = H.ri(r, 17, 34), m = Math.ceil(P / 2) - 1, s = H.ri(r, 5, 9), half = P / 2, x, L = [], all = 0;
        var tip = P % 2 ? '一半是 ' + half + '，' : '一半是 ' + half + '，剛好 ' + half + ' 會躺平，';
        if (i === 0) return H.Q('一個三角形的三邊都是整數公分，周長是 ' + P + ' 公分。最長的一邊最多是幾公分？', '最長邊要比另外兩邊相加短，所以要比周長的一半短。' + P + ' 的' + tip + '最多是 <b>' + m + '</b> 公分。',
          cm(m, [[P % 2 ? m + 1 : half, '這樣另外兩邊相加是 ' + (P - Math.floor(half + 0.5)) + '，沒有比它大，圍不成。', E], [P - 2, '另外兩邊各 1 公分，根本碰不到。', E]]), { P: P });
        if (i === 1) { if (P - s - m >= m || P - s - m < 1) return null; return H.Q('一個三角形的周長是 ' + P + ' 公分，有一邊是 ' + s + ' 公分，另外兩邊也都是整數公分。另外兩邊裡，比較長的那一邊最多是幾公分？', '任何一邊都要比另外兩邊相加短，也就是比周長的一半短。' + P + ' 的' + tip + '所以最多是 <b>' + m + '</b> 公分，另一邊是 ' + (P - s - m) + ' 公分。',
          cm(m, [[P % 2 ? m + 1 : half, '這樣另外兩邊相加是 ' + (P - Math.floor(half + 0.5)) + '，沒有比它大，圍不成。', E], [P - s - 1, '剩下的一邊只有 1 公分，碰不到。', E], [P - s, '這是另外兩邊加起來的長度。', 'read']]), { P: P, s: s }); }
        for (x = 1; x <= (P - s) / 2; x++) { all++; if (P - s - x < x + s) L.push([x, P - s - x]); } if (L.length < 2 || L.length > 4 || all === L.length || L.some(function (z) { return z[0] === z[1] && z[0] === s; })) return null;
        return H.Q('用一條 ' + P + ' 公分的繩子圍三角形，三邊都是整數公分，其中一邊固定是 ' + s + ' 公分。可以圍出幾種不同的三角形？', '另外兩邊相加是 ' + (P - s) + '，相差要比 ' + s + ' 小。符合的有 ' + L.map(function (z) { return z.join(' 和 '); }).join('、') + '，共 <b>' + L.length + '</b> 種。',
          H.num(L.length, { suf: '種', err: [[all, '只看相加是 ' + (P - s) + ' 還不夠，有些圍不成三角形。', E], [2 * L.length - (L[L.length - 1][0] === L[L.length - 1][1] ? 1 : 0), '兩邊交換還是同一個三角形，只能算一種。', 'read']].concat((P - 2 * s) % 2 === 0 ? [[L.length + 1, '有一種剛好躺平，不能算。', E]] : []) }), { P: P, s: s });
      } },
      { k: 'mix', d: 3, n: 3, f: function (r, H, i) {
        // a＝[∠ABD, ∠ADB, ∠A]、b＝[∠CBD, ∠CDB, ∠C]；BD 是左邊的第一名，右邊的第一名不是 BD，而且差得夠多
        var sh = i === 2, a, b, k, p, z, t; for (t = 0; t < 300; t++) {
          p = null; a = rndA(r); b = rndA(r); if (!a || !b) continue; k = sh ? by(b)[2] : by(b)[0];
          if (by(a)[sh ? 2 : 0] !== 2 || k === 2 || a[0] + b[0] > 160 || a[1] + b[1] > 160) continue;
          p = quad(a, b); z = ['AB', 'AD', 'BC', 'CD', 'BD'].map(function (s) { return G.dist(p[s[0]], p[s[1]]); }).sort(function (x, y) { return x - y; }); if (sh ? z[1] / z[0] > 1.06 : z[4] / z[3] > 1.06) break; p = null;
        }
        if (!p) return null;
        var ans = k === 0 ? 'CD' : 'BC', oth = k === 0 ? 'BC' : 'CD', w = sh ? ['短', '小'] : ['長', '大'], g = k === 0 ? '∠CBD' : '∠CDB'; p = rot(r, p); var hide = i === 1 ? 1 : 0;
        // 每個三角形標兩個角，第三個角自己算
        var ta = hide ? [['BAD', a[2]], ['ABD', a[0]]] : [['ABD', a[0]], ['ADB', a[1]]], tb = hide ? [['BCD', b[2]], [k === 0 ? 'CDB' : 'CBD', b[1 - k]]] : [['CBD', b[0]], ['CDB', b[1]]];
        var nt = function (t) { return '∠' + t[0] + '＝' + t[1] + ' 度'; };
        return H.Q('四邊形 ABCD 中，連接 BD。' + ta.concat(tb).map(nt).join('，') + '。圖上的五條線段裡，哪一條最' + w[0] + '？', '△ABD 裡 ∠A＝' + a[2] + ' 度最' + w[1] + '，BD 最' + w[0] + '。△BCD 裡 ∠C＝' + b[2] + ' 度，' + g + '＝' + b[k] + ' 度最' + w[1] + '，對面的 ' + ans + ' 最' + w[0] + '，比 BD 還' + w[0] + '。所以是 <b>' + ans + '</b>。',
          H.mce(ans, [['BD', S], [oth, S], [r() < 0.5 ? 'AB' : 'AD', S]]), { p: p, sh: sh }, { svg: fg(p, { h: 280, seg: ['ABCDA', 'BD'], ang: ta.map(function (t) { return [t[0], t[1] + '°']; }).concat(tb.map(function (t) { return [t[0], t[1] + '°', 'b']; })) }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wHome', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 5, 9), b = H.ri(r, 2, a - 2), s = a + b, d = a - b, hd = '小安家離學校 ' + a + ' 公里，小宇家離學校 ' + b + ' 公里（都是直線距離）。兩家和學校可能圍成三角形，也可能在同一條直線上。';
        if (i) return H.Q(hd + '兩個人的家最遠可能相距幾公里？', '兩家和學校不在一直線上時，會圍成三角形，距離小於 ' + s + '。最遠是兩家在學校的相反方向，三點排成一直線：' + a + '＋' + b + '＝<b>' + s + '</b> 公里。',
          H.num(s, { suf: '公里', err: [[s - 1, '題目說三個地方可能在同一條直線上，這時候剛好是 ' + s + ' 公里，不用再減 1。', 'read'], [d, '這是最近的情形，兩家在學校的同一邊。', 'read'], [a, '兩家可以在學校的不同邊，距離會更遠。', E]] }), { a: a, b: b });
        var bad = d > 2 && r() < 0.5 ? d - 1 : s + H.ri(r, 1, 2), mid = H.shuffle([d, s, a, d + 1, s - 1, b + 2].filter(function (x, j, z) { return x >= d && x <= s && z.indexOf(x) === j; }), r).slice(0, 3);
        return H.Q(hd + '兩個人的家「不可能」相距幾公里？', '最近是在同一個方向：' + a + '−' + b + '＝' + d + ' 公里；最遠是在相反的方向：' + a + '＋' + b + '＝' + s + ' 公里。' + bad + ' 不在 ' + d + ' 到 ' + s + ' 之間，所以不可能是 <b>' + bad + ' 公里</b>。',
          H.mce(bad, mid.map(function (x) { return [x, E]; }), function (x) { return x + ' 公里'; }), { a: a, b: b });
      } },
      { k: 'wTripod', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = 5 * H.ri(r, 5, 9), b = 5 * H.ri(r, a / 5 + 2, 15); if (b - a === a) return null;
        return H.Q(['爸爸要用三根鐵條焊一個三角形的腳架，已經有 ' + a + ' 公分和 ' + b + ' 公分的各一根。第三根的長度是整數公分，最短要幾公分？', '小宇用三根木條釘一個三角形的花架，已經有 ' + a + ' 公分和 ' + b + ' 公分的各一根。第三根的長度是整數公分，最長可以是幾公分？'][i], i ? '第三根要比 ' + a + '＋' + b + '＝' + (a + b) + ' 短，剛好相等會躺平，所以最長是 <b>' + (a + b - 1) + '</b> 公分。' : '第三根要比 ' + b + '−' + a + '＝' + (b - a) + ' 長，剛好相等會躺平，所以最短是 <b>' + (b - a + 1) + '</b> 公分。',
          cm(i ? a + b - 1 : b - a + 1, i ? [[a + b, '剛好相等會躺平，釘不成三角形。', E], [b, '第三根可以比另外兩根都長。', E]] : [[b - a, '剛好相等會躺平，焊不成三角形。', E], [1, '太短了，碰不到另一根的頭。', E], [a, a < b - a ? '太短了，' + a + ' 和 ' + a + ' 接起來碰不到 ' + b + ' 的另一頭。' : '還可以再短一點，用 ' + b + '−' + a + ' 去想。', E]]), { a: a, b: b, lo: !i });
      } },
      { k: 'wStick', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var s = H.shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], r).slice(0, 4).sort(function (x, y) { return x - y; }), C = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].map(function (c) { return c.map(function (j) { return s[j]; }); }), ok = C.filter(function (c) { return c[0] + c[1] > c[2]; }), eq = C.filter(function (c) { return c[0] + c[1] === c[2]; }); if (ok.length < 1 || ok.length + eq.length > 3 || !eq.length || ok.some(function (c) { return c.join() === '5,7,8' || c.join() === '6,7,9'; })) return null;
        return H.Q(['小安', '小宇'][i] + '有四根木棒，長度是 ' + H.shuffle(s, r).join('、') + ' 公分。每次選三根，頭尾接起來圍三角形，可以圍出幾種不同的三角形？', '四根選三根有 4 種選法，看兩根短的相加有沒有比長的大。可以的是 ' + ok.map(function (c) { return '(' + c.join('、') + ')'; }).join('、') + '；' + eq.map(function (c) { return c[0] + '＋' + c[1] + '＝' + c[2]; }).join('、') + ' 會躺平，不算。共 <b>' + ok.length + '</b> 種。',
          H.num(ok.length, { suf: '種', err: [[4, '不是每一種選法都圍得成，要一組一組檢查。', E], [ok.length + eq.length, '兩根短的相加剛好等於長的，會躺平，不能算。', E]] }), { s: s });
      } },
      { k: 'wShort', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[20, 21, 29], [12, 35, 37], [16, 30, 34], [28, 45, 53], [33, 56, 65]]), a = t[0], b = t[1], c = t[2], p = { A: [0, a], B: O, C: [b, 0], D: [b, a] }; p = spin(p, H.pick(r, [0, 90, 180, 270]));
        return H.Q('長方形的廣場 ABCD，AB＝' + a + ' 公尺，BC＝' + b + ' 公尺。從 A 走到 C，直直穿過廣場，會比先走到 B 再走到 C 少走幾公尺？', '兩邊相加一定比第三邊長，所以直走比較近。AC＝√{' + a + '²＋' + b + '²}＝' + c + ' 公尺，繞路是 ' + a + '＋' + b + '＝' + (a + b) + ' 公尺，少走 ' + (a + b) + '−' + c + '＝<b>' + (a + b - c) + '</b> 公尺。',
          H.num(a + b - c, { suf: '公尺', err: [[c, '這是直走的距離，題目問的是少走多少。', 'setx'], [a + b, '這是繞路的距離，還要減掉直走的。', 'setx'], [b - a, '要拿「繞路」和「直走」相減，不是兩邊相減。', 'setup']] }), { a: a, b: b },
          { svg: fg(p, { seg: ['ABCDA', ['AC-', 'r']], right: ['ABC'], len: [['AB', String(a)], ['BC', String(b)]], label: '長方形廣場' }), setupOpts: [a + '＋' + b + '−√{' + a + '²＋' + b + '²}', ['√{' + a + '²＋' + b + '²}', 'setx'], [a + '＋' + b, 'setx']] });
      } },
      { k: 'wWire', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var P = H.ri(r, 16, 32); if (P % 3 === 0) return null; var L = []; for (var g = 1; 2 * g < P; g++) if (2 * g > P - 2 * g) L.push(g); var all = Math.floor((P - 1) / 2);
        return H.Q('小安把一條 ' + P + ' 公分的鐵絲剛好用完，折成等腰三角形，三邊都是整數公分。可以折出幾種不同的三角形？', '設腰是 x，底是 ' + P + '−2x。兩腰相加要比底大：2x＞' + P + '−2x，x＞' + H.fmt(H.R(P, 4), 'dec') + '；底要大於 0，x＜' + H.fmt(H.R(P, 2), 'dec') + '。x 是 ' + L.join('、') + '，共 <b>' + L.length + '</b> 種。',
          H.num(L.length, { suf: '種', err: [[all, '腰太短的時候，兩個腰碰不到，圍不成三角形。', E], [L.length + 1, '有一種剛好躺平，或是底變成 0，不能算。', E]] }), { P: P });
      } }
    ],
    lit: [{ id: 'g8b9-L1',
      ctx: { cap: '搭一個三角形的展架', text: '園遊會要用木條搭三角形的展架。倉庫裡有五種長度的木條：30、40、60、90、110 公分，每一種都有很多根。木條要頭尾相接，不能鋸短，也不能接長。', src: '數字是假設的' },
      qs: [
        { q: '已經選好 40 公分和 60 公分的木條各一根。第三根可以用哪些長度？', d: 1, t: 'mc', opts: ['30、40、60、90 公分', '40、60、90 公分', '30、40、60、90、110 公分', '30、40、60 公分'], ov: ['30、40、60、90 公分', '40、60、90 公分', '30、40、60、90、110 公分', '30、40、60 公分'], a: 0, oe: [null, E, E, E], why: '第三根要大於 60−40＝20，小於 60＋40＝100。30、40、60、90 都在中間，110 太長。所以是 <b>30、40、60、90 公分</b>。', v: { a: 40, b: 60 } },
        { q: '第一組用 60、90、110 公分的木條各一根搭好。最大的角在哪兩根木條中間？', d: 2, t: 'mc', opts: ['60 和 90 公分的中間', '90 和 110 公分的中間', '60 和 110 公分的中間', '三個角都一樣大'], ov: ['60 和 90 公分的中間', '90 和 110 公分的中間', '60 和 110 公分的中間', '三個角都一樣大'], a: 0, oe: [null, S, S, S], why: '最長的是 110，它對面的角最大。110 的對面，就是另外兩根的交點，所以在 <b>60 和 90 公分的中間</b>。', v: { s: [60, 90, 110] } },
        { q: '第二組要讓左右兩根一樣長，底下那一根用 90 公分。這個展架的三根木條，加起來最少要用幾公分？', d: 3, t: 'num', a: H.R(210), suf: '公分', err: [[170, '40＋40＝80，比 90 短，兩根碰不到。', E], [150, '30＋30＝60，比 90 短，兩根碰不到。', E], [270, '三根都用 90 可以，但還有更短的選法。', 'read']], why: '左右兩根相加要比 90 長。30＋30＝60、40＋40＝80 都不夠，60＋60＝120 才可以。加起來是 60＋60＋90＝<b>210</b> 公分。', v: { base: 90 } }
      ] }]
  });
  // 四邊形 ABCD 和對角線 BD：a＝[∠ABD, ∠ADB]、b＝[∠CBD, ∠CDB]
  function quad(a, b) { var B = O, D = [10, 0], f = function (x, y, s) { var R = Math.PI / 180, l = 10 * Math.sin(y * R) / Math.sin((x + y) * R); return G.on(O, l, s * x); }; return { A: f(a[0], a[1], 1), B: B, C: f(b[0], b[1], -1), D: D }; }
  function Q4(a, b, o) { var p = spin(quad(a, b), 74), g = [['ABD', a[0] + '°'], ['ADB', a[1] + '°'], ['CBD', b[0] + '°', 'b'], ['CDB', b[1] + '°', 'b']]; if (!o.ang) g = o.fill[0] === 'ABD' ? [['BAD', '75°']].concat(g.slice(0, 2)) : [['BCD', '62°', 'b']].concat(g.slice(2)); return fg(p, { h: 280, fill: o.fill, seg: ['AB', 'BC', 'CD', 'DA', 'BD'].map(function (s) { return s === o.red ? [s, 'r'] : s; }), ang: g }); }
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
