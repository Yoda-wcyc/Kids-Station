/* 國二 八下 4-3 特殊四邊形（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：長方形、菱形、箏形、正方形、梯形、等腰梯形；梯形兩腰中點的連線（中線）。不考：圓內接四邊形（g9a6）、三角形兩邊中點的連線（g9a2）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, RAD = Math.PI / 180, show = H.exShow;
  // 整張圖轉一個方向（有時左右翻面）；r 給 null 就不轉
  function spin(p, r) { var t = 15 * H.ri(r, 0, 23), f = r() < 0.5 ? -1 : 1, q = {}; Object.keys(p).forEach(function (k) { q[k] = G.turn([p[k][0] * f, p[k][1]], [0, 0], t); }); return q; }
  function pic(p, r, o) { var q = { pt: r ? spin(p, r) : p, label: '四邊形' }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  function only(p, s) { var q = {}; s.split('').forEach(function (k) { q[k] = p[k]; }); return q; }
  function rect(a, b) { return { A: [0, b], B: [0, 0], C: [a, 0], D: [a, b], O: [a / 2, b / 2] }; }                    // BC＝a、AB＝b
  function rhom(p, q) { return { A: [-p, 0], B: [0, -q], C: [p, 0], D: [0, q], O: [0, 0] }; }                          // OA＝p、OB＝q
  function kite(a, c, p) { return { A: [-a, 0], B: [0, -p], C: [c, 0], D: [0, p], E: [0, 0] }; }                       // AE＝a、CE＝c、BE＝DE＝p
  function trap(a, b, h, x) { var A = [x, h], D = [x + a, h], C = [b, 0]; return { A: A, B: [0, 0], C: C, D: D, M: G.at(A, [0, 0], 0.5), N: G.at(D, C, 0.5) }; }   // AD＝a 平行 BC＝b、高 h；x＝A 往右偏多少
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: err }); };
  var deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var ar = function (a, err) { return H.num(a, { suf: '平方公分', err: err }); };
  var K = 'quadkind', X2 = ['ABCDA', 'AC', 'BD'], MID = [['AM', 1], ['MB', 1], ['DN', 2], ['NC', 2]];
  var TR = [[8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [20, 21, 29], [10, 24, 26], [18, 24, 30], [15, 36, 39], [16, 30, 34]];   // 直角三角形三邊
  var tri = function (r) { var t = H.pick(r, TR), s = r() < 0.5; return s ? t : [t[1], t[0], t[2]]; };
  var LEG = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17]];                          // 梯形旁邊的直角三角形：底、高、斜的腰
  var KT = [[12, 5, 13, 16, 20], [12, 9, 15, 16, 20], [12, 5, 13, 9, 15], [24, 10, 26, 18, 30], [24, 18, 30, 32, 40], [15, 8, 17, 20, 25], [20, 15, 25, 21, 29]];   // 箏形：BE、AE、AB、CE、BC
  var YES = [['對角線一樣長的平行四邊形是長方形', '對角線一樣長的平行四邊形，四個角都是直角'], ['對角線垂直的平行四邊形是菱形', '對角線垂直的平行四邊形，鄰邊會一樣長'], ['對角線一樣長的菱形是正方形', '菱形再加上對角線一樣長，四個角都變成直角'], ['對角線垂直的長方形是正方形', '長方形再加上對角線垂直，四個邊都一樣長'], ['四個邊一樣長的四邊形是菱形', '四個邊一樣長就是菱形的定義']];
  var NO = [['對角線一樣長的四邊形是長方形', '等腰梯形的對角線也一樣長'], ['對角線垂直的四邊形是菱形', '箏形的對角線也垂直'], ['四個邊一樣長的四邊形是正方形', '菱形的四個邊也一樣長，角不一定是直角'], ['對角線互相平分的四邊形是菱形', '每一個平行四邊形的對角線都互相平分'], ['對角線一樣長的平行四邊形是正方形', '長方形的對角線也一樣長，鄰邊不一定一樣長']];

  MG.unit({
    id: 'g8b12', pending: '待課本核對', e0: K,
    cards: [
      { t: '長方形的對角線一樣長，又互相平分。',
        ex: 'AC＝10 公分，BD 也是 10 公分，AO＝BO＝CO＝DO＝<b>5 公分</b>。',
        why: '三角形 ABC 和 DCB 全等（SAS），所以 AC＝DB。交點到四個頂點一樣遠，切出來的都是等腰三角形。',
        svg: pic(rect(8, 6), null, { seg: X2, right: ['ABC'], tick: [['AO', 1], ['BO', 1], ['CO', 1], ['DO', 1]] }) },
      { t: '菱形的四邊一樣長。對角線互相垂直、互相平分，還平分每一個角。',
        ex: '對角線是 6 和 8 公分，一半是 3 和 4，邊長＝√{3²＋4²}＝<b>5 公分</b>；面積＝6×8÷2＝<b>24 平方公分</b>。',
        why: '四個小三角形的三邊都一樣長，全等（SSS），所以中間四個角都是 90 度。',
        svg: pic(rhom(4, 3), null, { seg: X2, right: ['AOD'], tick: [['AB', 1], ['BC', 1], ['CD', 1], ['DA', 1]] }) },
      { t: '箏形有兩組鄰邊一樣長。對角線互相垂直，但只有一條一定被平分。',
        ex: 'AB＝AD、CB＝CD，AC 垂直平分 BD。AC＝21、BD＝16，面積＝21×16÷2＝<b>168</b>。',
        why: 'A 到 B、D 一樣遠，C 到 B、D 也一樣遠，所以 AC 是 BD 的中垂線。',
        svg: pic(kite(6, 15, 8), null, { seg: X2, right: ['AED'], tick: [['AB', 1], ['AD', 1], ['BC', 2], ['CD', 2]] }) },
      { t: '正方形又是長方形、又是菱形：對角線一樣長、互相垂直、互相平分。',
        ex: '邊長 5 公分，對角線＝√{5²＋5²}＝√{50}＝<b>5√{2} 公分</b>。',
        why: '四個角是直角，所以有長方形的性質；四個邊一樣長，所以也有菱形的性質。',
        svg: pic(rect(5, 5), null, { seg: X2, right: ['ABC', 'AOB'], len: [['AB', '5'], ['BC', '5']] }) },
      { t: '梯形的中線（兩腰中點的連線）＝上底和下底的平均，而且跟底平行。',
        ex: '上底 4、下底 10，中線＝(4＋10)÷2＝<b>7</b>。梯形面積＝(上底＋下底)×高÷2，也就是<b>中線×高</b>。',
        why: '拿兩個一樣的梯形倒過來拼，變成平行四邊形，兩條中線接起來就是上底＋下底。',
        svg: pic(trap(4, 10, 5, 2), null, { seg: ['ABCDA', ['MN', 'r']], tick: MID, len: [['AD', '4'], ['BC', '10'], ['MN', '7']] }) },
      { t: '等腰梯形：兩腰一樣長，同一條底的兩個角一樣大，對角線也一樣長。',
        ex: '∠B＝65 度，∠C＝<b>65 度</b>，∠A＝∠D＝180−65＝<b>115 度</b>。',
        why: '從 A、D 各畫一條高，左右兩個直角三角形全等（RHS），所以 ∠B＝∠C。上下兩底平行，∠A 和 ∠B 相加是 180 度。',
        svg: pic(only(trap(4, 4 + 2 * 4 / Math.tan(65 * RAD), 4, 4 / Math.tan(65 * RAD)), 'ABCD'), null, { seg: ['ABCDA'], tick: [['AB', 1], ['CD', 1]], ang: [['ABC', '65°'], ['BCD', '65°'], ['DAB', '115°', 'b'], ['CDA', '115°', 'b']] }) }
    ],
    learn: [
      { steps: 'A', title: '知道中線，倒回去找上底', k: ['midd'], frames: (function () {
        var p = trap(6, 16, 7, 3), s = ['ABCDA', ['MN', 'r']];
        return [
          { t: '中線 MN＝11，下底 BC＝16。上底 AD 是多少？', svg: pic(p, null, { seg: s, tick: MID, len: [['BC', '16'], ['MN', '11'], ['AD', '？']] }) },
          { t: '中線是上底和下底的平均。平均乘 2，就是兩個底加起來。', m: 'AD＋BC＝11×2＝22' },
          { t: '扣掉下底，剩下的就是上底。', m: 'AD＝22−16＝6', svg: pic(p, null, { seg: s, len: [['BC', '16'], ['MN', '11'], ['AD', '6']] }) },
          { t: '檢查：從 6 到 11 多 5，從 11 到 16 也多 5。中線剛好在正中間。', m: '6 → 11 → 16' }]; })() },
      { steps: 'B', title: '等腰梯形：畫兩條高', k: ['iso'], frames: (function () {
        var p = trap(8, 20, 8, 6), q; p.E = [6, 0]; p.F = [14, 0]; q = only(p, 'ABCDEF');
        return [
          { t: '等腰梯形，上底 8、下底 20、腰 10。高是多少？', svg: pic(only(p, 'ABCD'), null, { seg: ['ABCDA'], len: [['AD', '8'], ['BC', '20'], ['AB', '10'], ['CD', '10']] }) },
          { t: '從 A、D 畫兩條高。中間是長方形，EF 和上底一樣長，也是 8。', svg: pic(q, null, { seg: ['ABCDA', 'AE-', 'DF-'], fill: ['AEFD'], right: ['AEB', 'DFC'], len: [['AD', '8'], ['AB', '10']] }) },
          { t: '左右兩個直角三角形全等，多出來的長度平分給兩邊。', m: 'BE＝(20−8)÷2＝6', svg: pic(q, null, { seg: ['ABCDA', 'AE-', 'DF-'], fill: ['ABE', 'DFC'], right: ['AEB', 'DFC'], len: [['BE', '6'], ['FC', '6'], ['AB', '10']] }) },
          { t: '用畢氏定理算高。腰是斜邊，要用減的。', m: 'AE＝√{10²−6²}＝√{64}＝8', svg: pic(q, null, { seg: ['ABCDA', 'AE-', 'DF-'], fill: ['ABE'], right: ['AEB'], len: [['BE', '6'], ['AB', '10'], ['AE', '8']] }) }]; })() }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'kind', d: 1, n: 5, f: function (r, H, i) {
        var N = ['平行四邊形', '長方形', '菱形', '正方形', '箏形', '等腰梯形'];
        var S = [['兩條對角線一樣長', [1, 3, 5], '菱形和箏形的對角線是垂直，不一定一樣長'], ['兩條對角線互相垂直', [2, 3, 4], '長方形和等腰梯形的對角線是一樣長，不一定垂直'], ['四個邊一樣長', [2, 3], '箏形只有鄰邊兩兩一樣長，長方形只有對邊一樣長'], ['兩條對角線互相平分', [0, 1, 2, 3], '只要是平行四邊形就會互相平分。箏形不一定，等腰梯形不會'], ['四個角都是直角', [1, 3], '菱形的四邊一樣長，角不一定是直角']][i];
        var out = H.pick(r, [0, 1, 2, 3, 4, 5].filter(function (j) { return S[1].length > 2 || S[1].indexOf(j) < 0; })), c = N.filter(function (x, j) { return j !== out; }), ok = function (x) { return S[1].indexOf(N.indexOf(x)) >= 0; };
        return H.Q('下面哪些四邊形，一定有「' + S[0] + '」這個性質？', '一定有的是 <b>' + c.filter(ok).join('、') + '</b>。' + S[2] + '。', H.set(c, ok, String), { p: i });
      } },
      { k: 'rect', d: 1, n: 5, f: function (r, H, i) {
        var t = i % 4, h = '長方形 ABCD 的對角線交於 O，', p, b, x, w, z;
        if (!t) { p = H.ri(r, 6, 15); z = rect(2 * p * Math.cos(33 * RAD), 2 * p * Math.sin(33 * RAD));
          return H.Q(h + 'AC＝' + 2 * p + ' 公分。BO 是幾公分？', '長方形的對角線一樣長，BD＝AC＝' + 2 * p + '，又互相平分，所以 BO＝' + 2 * p + '÷2＝<b>' + p + '</b> 公分。',
            cm(p, [[2 * p, '這是整條 BD，BO 只有一半。', K], [p / 2, '只要平分一次，除以 2 就好。', 'calc']]), { t: t, m: 2 * p }, { svg: pic(z, r, { seg: X2, right: ['ABC'], len: [['BO', '？']] }) }); }
        if (t === 1) { w = tri(r); if ([15, 39].indexOf(w[2]) < 0) return null;   // 其他幾組 g8a6 或動畫用過
          return H.Q('長方形 ABCD 中，AB＝' + w[0] + ' 公分，BC＝' + w[1] + ' 公分。對角線 BD 是幾公分？', '長方形的對角線一樣長，BD＝AC。∠B 是直角，AC＝√{' + w[0] + '²＋' + w[1] + '²}＝√{' + w[2] * w[2] + '}＝<b>' + w[2] + '</b> 公分。',
            cm(w[2], [[w[0] + w[1], '斜邊要用畢氏定理算，不是兩邊相加。', 'pythadd'], [w[2] * w[2], '這是對角線的平方，最後要開根號。', 'pythag']]), { t: t, a: w[0], b: w[1] }, { svg: pic(only(rect(w[1], w[0]), 'ABCD'), r, { seg: ['ABCDA', ['BD', 'r']], right: ['ABC'], len: [['AB', String(w[0])], ['BC', String(w[1])], ['BD', '？']] }) }); }
        if (t === 2) { x = H.ri(r, 22, 42); if (x === 30) return null; z = rect(10 * Math.cos(x * RAD), 10 * Math.sin(x * RAD));
          return H.Q(h + '∠ACB＝' + x + ' 度。∠AOB 是幾度？', 'OB＝OC，三角形 OBC 是等腰三角形，∠OBC 也是 ' + x + ' 度。∠AOB 是它的外角：' + x + '＋' + x + '＝<b>' + 2 * x + '</b> 度。',
            deg(2 * x, [[180 - 2 * x, '這是 ∠BOC，∠AOB 在它旁邊。', 'extang'], [90 - x, '這是 ∠BAC，不是 ∠AOB。', 'read'], [90, '長方形的對角線不一定垂直。', K]]), { t: t, x: x }, { svg: pic(z, r, { seg: X2, ang: [['ACB', x + '°'], ['AOB', '？', 'b']] }) }); }
        p = H.ri(r, 7, 15); b = H.ri(r, 8, 24); if (b < p || b > 1.8 * p) return null; z = rect(b, Math.sqrt(4 * p * p - b * b));
        return H.Q(h + 'AO＝' + p + ' 公分，BC＝' + b + ' 公分。三角形 OBC 的周長是幾公分？', '長方形的對角線一樣長又互相平分，所以 BO＝CO＝AO＝' + p + '。周長＝' + p + '＋' + p + '＋' + b + '＝<b>' + (2 * p + b) + '</b> 公分。',
          cm(2 * p + b, [[p + b, 'BO 和 CO 都是 ' + p + ' 公分，兩條都要加。', K], [4 * p + b, 'BO、CO 是對角線的一半，不用再乘 2。', K]]), { t: t, p: p, b: b }, { svg: pic(z, r, { seg: X2, fill: ['OBC'], len: [['AO', String(p)], ['BC', String(b)]] }) });
      } },
      { k: 'rh', d: 1, n: 5, f: function (r, H, i) {
        var t = i % 4, x = 2 * H.ri(r, 25, 65), y = x / 2, z = rhom(10 * Math.sin(y * RAD), 10 * Math.cos(y * RAD)), a, m; if (Math.abs(x - 90) < 8 || x === 60 || x === 120) return null;   // ∠ABC＝x
        if (!t) return H.Q('菱形 ABCD 中，∠ABC＝' + x + ' 度。∠ABD 是幾度？', '菱形的對角線會平分頂點的角，BD 把 ∠ABC 分成一樣大的兩半：' + x + '÷2＝<b>' + y + '</b> 度。',
          deg(y, [[x, '這是整個 ∠ABC，∠ABD 只有一半。', K], [90 - y, '這是 ∠BAC，不是 ∠ABD。', 'read']]), { t: t, x: x }, { svg: pic(only(z, 'ABCD'), r, { seg: ['ABCDA', 'BD'], tick: [['AB', 1], ['BC', 1]], ang: [['ABD', '？', 'b']] }) });
        if (t === 1) return H.Q('菱形 ABCD 的對角線交於 O，∠ABC＝' + x + ' 度。∠BAC 是幾度？', 'BD 平分 ∠ABC，∠ABO＝' + y + ' 度。對角線互相垂直，∠AOB＝90 度，所以 ∠BAC＝90−' + y + '＝<b>' + (90 - y) + '</b> 度。',
          deg(90 - y, [[y, '這是 ∠ABD，∠BAC 是直角三角形的另一個銳角。', K], [180 - x, '這是整個 ∠BAD，∠BAC 只有一半。', K]]), { t: t, x: x }, { svg: pic(z, r, { seg: X2, right: ['AOB'], ang: [['BAC', '？', 'b']] }) });
        if (t === 2) return H.Q('菱形 ABCD 中，∠ABD＝' + y + ' 度。∠BAD 是幾度？', '菱形的四邊一樣長，AB＝AD，∠ADB 也是 ' + y + ' 度。∠BAD＝180−' + y + '×2＝<b>' + (180 - x) + '</b> 度。',
          deg(180 - x, [[x, '這是 ∠ABC。∠BAD 和它相鄰，相加 180 度。', K], [180 - y, '等腰三角形的兩個底角都要扣掉。', 'read'], [90 - y, '這只是 ∠BAC，∠BAD 是它的 2 倍。', K]]), { t: t, y: y }, { svg: pic(only(z, 'ABCD'), r, { seg: ['ABCDA', 'BD'], tick: [['AB', 1], ['AD', 1]], ang: [['ABD', y + '°'], ['BAD', '？', 'b']] }) });
        a = H.ri(r, 8, 18); m = H.ri(r, 8, 28); if (m === a || m < 0.8 * a || m > 1.6 * a || Math.abs(m - 1.414 * a) < 1) return null;
        return H.Q('菱形 ABCD 的周長是 ' + 4 * a + ' 公分，對角線 BD＝' + m + ' 公分。三角形 ABD 的周長是幾公分？', '菱形的四邊一樣長，每邊＝' + 4 * a + '÷4＝' + a + '。三角形 ABD 的周長＝' + a + '＋' + a + '＋' + m + '＝<b>' + (2 * a + m) + '</b> 公分。',
          cm(2 * a + m, [[4 * a + m, '三角形 ABD 只用到兩條邊，不是四條。', 'read'], [a + m, 'AB 和 AD 都要加。', 'read']]), { t: t, P: 4 * a, m: m }, { svg: pic(only(rhom(Math.sqrt(a * a - m * m / 4), m / 2), 'ABCD'), r, { seg: ['ABCDA', 'BD'], fill: ['ABD'], len: [['BD', String(m)]] }) });
      } },
      { k: 'mid', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 5, 16), b = H.ri(r, 9, 28), m = (a + b) / 2, z = trap(a, b, (a + b) * 0.32, H.ri(r, -1, 4) / 4 * (b - a)), h = '梯形 ABCD 中，AD 平行 BC，M、N 是兩腰 AB、CD 的中點。'; if (b - a < 4 || (a + b) % 2 || b > 3.5 * a || b === 3 * a || (a === 5 && b === 13)) return null;
        if (i === 2) return H.Q(h + 'MN＝' + m + ' 公分。AD＋BC 是幾公分？', '中線是上底和下底的平均，兩個底加起來就是中線的 2 倍：' + m + '×2＝<b>' + 2 * m + '</b> 公分。',
          cm(2 * m, [[m, '中線是平均，要乘 2 才是兩個底的和。', K], [m / 2, '是乘 2，不是除以 2。', 'calc']]), { m: m }, { svg: pic(z, r, { seg: ['ABCDA', ['MN', 'r']], tick: MID, len: [['MN', String(m)]] }) });
        return H.Q(h + 'AD＝' + a + ' 公分，BC＝' + b + ' 公分。MN 是幾公分？', '梯形的中線是上底和下底的平均：(' + a + '＋' + b + ')÷2＝<b>' + m + '</b> 公分。',
          cm(m, [[a + b, '還要除以 2，中線才是平均。', K], [b - a, '中線是平均，要用加的，不是相減。', K], [(b - a) / 2, '要先相加再除以 2，不是相減。', K]]), { a: a, b: b }, { svg: pic(z, r, { seg: ['ABCDA', ['MN', 'r']], tick: MID, len: [['AD', String(a)], ['BC', String(b)], ['MN', '？']] }) });
      } },
      // ---------- d2 ----------
      { k: 'rhs', d: 2, n: 5, f: function (r, H, i) {
        var t = i % 3, w = tri(r), p = w[0], q = w[1], c = w[2], z = rhom(p, q);
        if (!t) return H.Q('菱形 ABCD 的對角線交於 O，AC＝' + 2 * p + ' 公分，BD＝' + 2 * q + ' 公分。AB 是幾公分？', '對角線互相垂直又平分，兩股是 ' + p + ' 和 ' + q + '。AB＝√{' + p + '²＋' + q + '²}＝√{' + c * c + '}＝<b>' + c + '</b> 公分。',
          cm(c, [[2 * c, '兩條對角線要先各取一半，再用畢氏定理。', K], [p + q, '要先平方再相加，不是直接相加。', 'pythadd'], [c * c, '這是邊長的平方，最後要開根號。', 'pythag']]), { t: t, m: 2 * p, n: 2 * q }, { svg: pic(z, r, { seg: X2, right: ['AOB'], len: [['AB', '？']] }) });
        if (t === 1) return H.Q('菱形 ABCD 的對角線交於 O，AB＝' + c + ' 公分，AC＝' + 2 * p + ' 公分。面積是幾平方公分？', 'AO＝' + p + '，BO＝√{' + c + '²−' + p + '²}＝' + q + '，BD＝' + 2 * q + '。面積＝對角線相乘再除以 2：' + 2 * p + '×' + 2 * q + '÷2＝<b>' + 2 * p * q + '</b> 平方公分。',
          ar(2 * p * q, [[4 * p * q, '用對角線算菱形的面積，要再除以 2。', 'areahf'], [p * q, '相乘的是整條對角線，不是一半。', K], [c * c, '菱形的角不是直角，不能用邊長乘邊長。', K]]), { t: t, c: c, m: 2 * p }, { svg: pic(z, r, { seg: X2, right: ['AOB'], len: [['AB', String(c)]] }) });
        return H.Q('菱形 ABCD 的對角線交於 O，AB＝' + c + ' 公分，AC＝' + 2 * p + ' 公分。BD 是幾公分？', 'AO＝' + 2 * p + '÷2＝' + p + '。三角形 AOB 是直角三角形，BO＝√{' + c + '²−' + p + '²}＝' + q + '，BD＝' + q + '×2＝<b>' + 2 * q + '</b> 公分。',
          cm(2 * q, [[q, '這是 BO，BD 是它的 2 倍。', K], [2 * (c - p), '要先平方再相減，不是直接相減。', 'pythadd'], [2 * p, '菱形的兩條對角線不一定一樣長。', K]]), { t: t, c: c, m: 2 * p }, { svg: pic(z, r, { seg: X2, right: ['AOB'], len: [['AB', String(c)]] }) });
      } },
      { k: 'kite', d: 2, n: 4, f: function (r, H, i) {
        var h = '箏形 ABCD 中，AB＝AD，CB＝CD', w = H.pick(r, KT), T = [['AB', 1], ['AD', 1], ['BC', 2], ['CD', 2]], z = kite(w[1], w[3], w[0]), m = w[1] + w[3], n = 2 * w[0], S = m * n / 2, x, y, B;
        if (i === 0) return H.Q(h + '，AC＝' + m + ' 公分，BD＝' + n + ' 公分。面積是幾平方公分？', '箏形的對角線互相垂直，外面剛好可以框一個長方形，箏形是它的一半：' + m + '×' + n + '÷2＝<b>' + S + '</b> 平方公分。',
          ar(S, [[2 * S, '這是外面整個長方形，箏形只有一半。', 'areahf'], [S / 2, '只要除以 2 一次。', 'calc']]), { t: i, w: w }, { svg: pic(z, r, { seg: X2, right: ['AED'], tick: T }) });
        if (i === 1) return H.Q(h + '，對角線交於 E。BD＝' + n + '，AE＝' + w[1] + '，CE＝' + w[3] + '（單位：公分）。箏形的周長是幾公分？', 'AC 垂直平分 BD，BE＝' + w[0] + '。AB＝√{' + w[1] + '²＋' + w[0] + '²}＝' + w[2] + '，BC＝√{' + w[3] + '²＋' + w[0] + '²}＝' + w[4] + '。周長＝(' + w[2] + '＋' + w[4] + ')×2＝<b>' + 2 * (w[2] + w[4]) + '</b> 公分。',
          cm(2 * (w[2] + w[4]), [[w[2] + w[4], '這樣只算了一半，AD 和 CD 也要加。', 'read'], [2 * (m + n), '周長是外面四條邊，要用畢氏定理算出來。', 'pythadd']]), { t: i, w: w }, { svg: pic(z, r, { seg: X2, right: ['AED'], len: [['AE', String(w[1])], ['CE', String(w[3])]] }) });
        if (i === 2) { x = H.ri(r, 76, 126); y = H.ri(r, 42, 66); B = (360 - x - y) / 2; if (Math.floor(B) !== B || y === 60 || x === 90 || x === 120 || B === 90 || B === x) return null; z = kite(5 / Math.tan(x / 2 * RAD), 5 / Math.tan(y / 2 * RAD), 5);
          return H.Q(h + '，∠A＝' + x + ' 度，∠C＝' + y + ' 度。∠B 是幾度？', '畫對角線 AC，三角形 ABC 和 ADC 全等（SSS），所以 ∠B＝∠D。四邊形內角和是 360 度：(360−' + x + '−' + y + ')÷2＝<b>' + B + '</b> 度。',
            deg(B, [[2 * B, '這是 ∠B＋∠D，還要平分。', K], [180 - x, '箏形的對邊不平行，相鄰的角不是相加 180 度。', K], [x, '一樣大的是 ∠B 和 ∠D，不是 ∠A 和 ∠B。', K]]), { t: i, x: x, y: y }, { svg: pic(only(z, 'ABCD'), r, { seg: ['ABCDA'], tick: T, ang: [['DAB', x + '°'], ['BCD', y + '°'], ['ABC', '？', 'b']] }) }); }
        return H.Q(h + '。箏形的面積是 ' + S + ' 平方公分，AC＝' + m + ' 公分。BD 是幾公分？', '面積＝AC×BD÷2，所以 AC×BD＝' + S + '×2＝' + 2 * S + '，BD＝' + 2 * S + '÷' + m + '＝<b>' + n + '</b> 公分。',
          cm(n, [[n / 2, '面積有除以 2，倒回去要先乘 2。', 'areahf'], [m, '箏形的兩條對角線不一定一樣長。', K]]), { t: i, S: S, m: m }, { svg: pic(z, r, { seg: X2, right: ['AED'], tick: T }) });
      } },
      { k: 'tar', d: 2, n: 4, f: function (r, H, i) {
        var g = H.pick(r, LEG), a = H.ri(r, 4, 16), b = a + g[0], h = g[1], S = (a + b) * h / 2, z = trap(a, b, h, 0), R4 = '梯形 ABCD 中，AD 平行 BC，∠B＝90 度', sd = only(z, 'ABCD'), m, q; if (a > 2.5 * h || h > 2 * a) return null;
        if (i === 0) return H.Q(R4 + '。AD＝' + a + '，BC＝' + b + '，AB＝' + h + '，CD＝' + g[2] + '（單位：公分）。面積是幾平方公分？', 'AB 和兩個底垂直，AB 就是高。面積＝(上底＋下底)×高÷2＝(' + a + '＋' + b + ')×' + h + '÷2＝<b>' + S + '</b> 平方公分。CD 是斜的，用不到。',
          ar(S, [[2 * S, '梯形面積最後要除以 2。', 'areahf'], [(a + b) * g[2] / 2, 'CD 是斜的，不是高。', K]]), { t: i, a: a, b: b, h: h }, { svg: pic(sd, r, { seg: ['ABCDA'], right: ['ABC'], len: [['AD', String(a)], ['BC', String(b)], ['AB', String(h)], ['CD', String(g[2])]] }) });
        if (i === 1) { m = H.ri(r, 9, 20); h = H.ri(r, 5, 12); if (h > m) return null; z = trap(0.65 * m, 1.35 * m, h, H.ri(r, 0, 4) / 4 * 0.7 * m); q = z; q.E = [z.A[0] + 0.3 * m, h]; q.F = [q.E[0], 0];
          return H.Q('梯形 ABCD 中，AD 平行 BC，M、N 是兩腰的中點，MN＝' + m + ' 公分，梯形的高是 ' + h + ' 公分。面積是幾平方公分？', '中線＝(上底＋下底)÷2，梯形面積＝(上底＋下底)÷2×高，就是中線×高：' + m + '×' + h + '＝<b>' + m * h + '</b> 平方公分。',
            ar(m * h, [[m * h / 2, '中線已經除過 2 了，不用再除一次。', 'areahf'], [2 * m * h, '中線×高就是面積，不用乘 2。', K]]), { t: i, m: m, h: h }, { svg: pic({ A: q.A, B: q.B, C: q.C, D: q.D, M: q.M, N: q.N, e: q.E, f: q.F }, r, { seg: ['ABCDA', ['MN', 'r'], 'ef-'], right: ['efC'], len: [['MN', String(m)]] }) }); }
        if (i === 2) return H.Q(R4 + '。AD＝' + a + '，BC＝' + b + '，CD＝' + g[2] + '（單位：公分），DE 垂直 BC 於 E。面積是幾平方公分？', 'DE 是高，EC＝' + b + '−' + a + '＝' + g[0] + '，DE＝√{' + g[2] + '²−' + g[0] + '²}＝' + h + '。面積＝(' + a + '＋' + b + ')×' + h + '÷2＝<b>' + S + '</b> 平方公分。',
          ar(S, [[(a + b) * g[2] / 2, 'CD 是斜的，不是高，要先用畢氏定理算高。', K], [2 * S, '梯形面積最後要除以 2。', 'areahf']]), { t: i, a: a, b: b, c: g[2] }, { svg: pic({ A: z.A, B: z.B, C: z.C, D: z.D, E: [a, 0] }, r, { seg: ['ABCDA', 'DE-'], right: ['ABC', 'DEC'], len: [['AD', String(a)], ['CD', String(g[2])]] }) });
        return H.Q('梯形 ABCD 的面積是 ' + S + ' 平方公分，AD 平行 BC，AD＝' + a + ' 公分，BC＝' + b + ' 公分。高是幾公分？', '(上底＋下底)×高＝面積×2＝' + 2 * S + '。上底＋下底＝' + (a + b) + '，高＝' + 2 * S + '÷' + (a + b) + '＝<b>' + h + '</b> 公分。',
          cm(h, [[h / 2, '面積有除以 2，倒回去要先乘 2。', 'areahf'], [H.R(2 * S, b), '兩個底都要算進去，不是只有下底。', 'read']]), { t: i, S: S, a: a, b: b }, { svg: pic({ A: [g[0] / 2, h], B: [0, 0], C: [b, 0], D: [g[0] / 2 + a, h], e: [g[0] / 2 + a * 0.4, h], f: [g[0] / 2 + a * 0.4, 0] }, r, { seg: ['ABCDA', 'ef-'], right: ['efC'], len: [['AD', String(a)], ['ef', '？'], ['BC', String(b)]] }) });
      } },
      { k: 'iso', d: 2, n: 4, f: function (r, H, i) {
        var h0 = '等腰梯形 ABCD 中，AD 平行 BC，AB＝CD', T = [['AB', 1], ['CD', 1]], x, k, w, a, b, z, base = function (B) { var e = 5 / Math.tan(B * RAD); return only(trap(5, 5 + 2 * e, 5, e), 'ABCD'); };
        if (i === 0) { x = H.ri(r, 48, 78); if (x === 60) return null;
          return H.Q(h0 + '，∠B＝' + x + ' 度。∠D 是幾度？', '等腰梯形的兩個底角一樣大，∠C＝∠B＝' + x + ' 度。AD 平行 BC，∠C 和 ∠D 相加 180 度：180−' + x + '＝<b>' + (180 - x) + '</b> 度。',
            deg(180 - x, [[x, '和 ∠B 一樣大的是同一條底上的 ∠C，不是對角 ∠D。', K], [90 - x, '∠C 和 ∠D 是同側內角，相加是 180 度。', 'parang']]), { t: i, x: x }, { svg: pic(base(x), r, { seg: ['ABCDA'], tick: T, ang: [['ABC', x + '°'], ['CDA', '？', 'b']] }) }); }
        if (i === 2) { k = 2 * H.ri(r, 12, 40); if (k === 60) return null; x = 90 - k / 2;
          return H.Q(h0 + '，∠A 比 ∠B 大 ' + k + ' 度。∠C 是幾度？', 'AD 平行 BC，∠A＋∠B＝180。∠A 比 ∠B 多 ' + k + '，所以 ∠B＝(180−' + k + ')÷2＝' + x + '。同一條底的兩個角一樣大，∠C＝<b>' + x + '</b> 度。',
            deg(x, [[180 - x, '這是 ∠A。∠C 和 ∠B 一樣大。', K], [180 - k, '還要除以 2，這是兩個 ∠B 的大小。', 'calc']]), { t: i, k: k }, { svg: pic(base(x), r, { seg: ['ABCDA'], tick: T, ang: [['DAB', ''], ['ABC', ''], ['BCD', '？', 'b']] }) }); }
        w = H.pick(r, LEG); a = H.ri(r, 4, 16); b = a + 2 * w[0]; if (a > 2 * w[1] || w[1] > 2.2 * a || b > 3.6 * a || (i === 3 && w[0] === 2 * (w[2] - w[1]))) return null; z = trap(a, b, w[1], w[0]); z.E = [w[0], 0]; z = only(z, 'ABCDE');
        if (i === 1) return H.Q(h0 + '。AD＝' + a + '，BC＝' + b + '，AB＝' + w[2] + '（單位：公分），AE 垂直 BC 於 E。AE 是幾公分？', '從 A、D 畫兩條高，左右多出來的一樣長：BE＝(' + b + '−' + a + ')÷2＝' + w[0] + '。AE＝√{' + w[2] + '²−' + w[0] + '²}＝<b>' + w[1] + '</b> 公分。',
          cm(w[1], [[w[0], '這是 BE，還要用畢氏定理算 AE。', 'read'], [w[2] - w[0], '要先平方再相減，不是直接相減。', 'pythadd'], [w[2], 'AB 是斜的腰，不是高。', K]]), { t: i, a: a, b: b, c: w[2] }, { svg: pic(z, r, { seg: ['ABCDA', 'AE-'], right: ['AEC'], len: [['AD', String(a)], ['AB', String(w[2])], ['AE', '？']] }) });
        return H.Q(h0 + '，AE 垂直 BC 於 E。AD＝' + a + '，AB＝' + w[2] + '，AE＝' + w[1] + '（單位：公分）。BC 是幾公分？', 'BE＝√{' + w[2] + '²−' + w[1] + '²}＝' + w[0] + '。左右兩邊各多出 ' + w[0] + '，BC＝' + a + '＋' + w[0] + '×2＝<b>' + b + '</b> 公分。',
          cm(b, [[a + w[0], '左右兩邊都有多出來，要加兩次。', K], [2 * w[0], '中間還有一段和 AD 一樣長。', 'read'], [a + 2 * (w[2] - w[1]), '要先平方再相減，不是直接相減。', 'pythadd']]), { t: i, a: a, c: w[2], h: w[1] }, { svg: pic(z, r, { seg: ['ABCDA', 'AE-'], right: ['AEC'], len: [['AD', String(a)], ['AB', String(w[2])], ['AE', String(w[1])]] }) });
      } },
      { k: 'tf', d: 2, n: 2, f: function (r, H, i) {
        var a = H.pick(r, i ? NO : YES), w = H.shuffle(i ? YES : NO, r).map(function (x) { return [x[0], K]; });
        return H.Q(i ? '下面哪一句話是錯的？' : '下面哪一句話是對的？', i ? '錯的是 <b>' + a[0] + '</b>。' + a[1] + '，所以不能這樣說。' : '對的是 <b>' + a[0] + '</b>。' + a[1] + '。其他三句都找得到不符合的圖形。', H.mce(a[0], w, String), { ok: !i });
      } },
      // ---------- d3 ----------
      { k: 'midd', d: 3, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 5, 18), k = 2 * H.ri(r, 2, 8), b = a + k, m = a + k / 2, h = 2 * H.ri(r, 3, 8), z = trap(a, b, h, H.ri(r, 0, 4) / 4 * k), s = ['ABCDA', ['MN', 'r']], h0 = '梯形 ABCD 中，AD 平行 BC，M、N 是兩腰的中點。', S = m * h, L; if (b > 3 * a || h > 1.3 * m || h < 0.4 * m) return null;
        if (i === 0) return H.Q(h0 + 'MN＝' + m + ' 公分，BC＝' + b + ' 公分。AD 是幾公分？', '中線是兩個底的平均，AD＋BC＝' + m + '×2＝' + 2 * m + '。AD＝' + 2 * m + '−' + b + '＝<b>' + a + '</b> 公分。',
          cm(a, [[2 * m, '這是 AD＋BC，還要扣掉 BC。', 'read'], [b - m, '這是 BC 比 MN 多的，AD 還要再從 MN 扣掉它。', K], [H.R(m + b, 2), 'MN 才是平均，不是把 MN 和 BC 再平均一次。', K]]), { t: i, m: m, b: b }, { svg: pic(z, r, { seg: s, tick: MID, len: [['AD', '？'], ['BC', String(b)], ['MN', String(m)]] }) });
        if (i === 1) return H.Q('梯形 ABCD 的面積是 ' + S + ' 平方公分，AD 平行 BC，高是 ' + h + ' 公分，AD＝' + a + ' 公分。BC 是幾公分？', '面積＝中線×高，中線＝' + S + '÷' + h + '＝' + m + '。AD＋BC＝' + m + '×2＝' + 2 * m + '，BC＝' + 2 * m + '−' + a + '＝<b>' + b + '</b> 公分。',
          cm(b, [[m, '這是中線，還要乘 2 再扣掉 AD。', K], [m - a, '面積有除以 2，要先乘 2 才是兩個底的和。', 'areahf'], [2 * m, '這是兩個底的和，還要扣掉 AD。', 'read']]), { t: i, S: S, h: h, a: a }, { svg: pic({ A: z.A, B: z.B, C: z.C, D: z.D, e: [z.A[0] + a / 2, h], f: [z.A[0] + a / 2, 0] }, r, { seg: ['ABCDA', 'ef-'], right: ['efC'], len: [['AD', String(a)], ['ef', String(h)]] }) });
        if (i === 2) { L = (m + b) * h / 4; if (Math.floor(L) !== L) return null;
          return H.Q(h0 + 'AD＝' + a + '，BC＝' + b + '，梯形的高是 ' + h + '（單位：公分）。塗色的梯形 MBCN 面積是幾平方公分？', 'MN＝(' + a + '＋' + b + ')÷2＝' + m + '。MBCN 也是梯形，高是全部的一半＝' + h / 2 + '。面積＝(' + m + '＋' + b + ')×' + h / 2 + '÷2＝<b>' + L + '</b> 平方公分。',
            ar(L, [[S / 2, '下面那塊比較寬，不是全部的一半。', K], [2 * L, 'MBCN 的高只有全部的一半。', 'read'], [S - L, '這是上面那塊 AMND。', 'read']]), { t: i, a: a, b: b, h: h }, { svg: pic(z, r, { seg: s, fill: ['MBCN'], tick: MID, len: [['AD', String(a)], ['BC', String(b)]] }) }); }
        return H.Q(h0 + 'MN＝' + m + ' 公分，BC 比 AD 長 ' + k + ' 公分。AD 是幾公分？', 'MN 在 AD 和 BC 的正中間，BC 比 AD 多 ' + k + '，MN 就比 AD 多一半＝' + k / 2 + '。AD＝' + m + '−' + k / 2 + '＝<b>' + a + '</b> 公分。',
          cm(a, [[b, '這是比較長的 BC。', 'read'], [m - k, k + ' 是 BC 和 AD 差的，MN 和 AD 只差一半。', K]].filter(function (e) { return e[0] > 0; })), { t: i, m: m, k: k }, { svg: pic(z, r, { seg: s, tick: MID, len: [['AD', '？'], ['MN', String(m)]] }) });
      } },
      { k: 'sq', d: 3, n: 3, f: function (r, H, i) {
        var a = H.ri(r, 3, 15), d = 2 * a, z = only(rect(5, 5), 'ABCD'), ex = function (s, err) { return H.ex(s, { suf: '公分', err: err }); }, seg = ['ABCDA', ['BD', 'r']];
        if (i === 0) return H.Q('正方形 ABCD 的邊長是 ' + a + ' 公分。對角線 BD 是幾公分？（化成最簡根式）', '三角形 BCD 是直角三角形，BD＝√{' + a + '²＋' + a + '²}＝√{' + 2 * a * a + '}＝<b>' + show(a + '√2') + '</b> 公分。',
          ex(a + '√2', [[String(2 * a), '要先平方再相加，不是兩邊直接相加。', 'pythadd'], [String(2 * a * a), '這是對角線的平方，最後要開根號。', 'pythag']]), { t: i, a: a }, { svg: pic(z, r, { seg: seg, right: ['BCD'], len: [['BC', String(a)], ['BD', '？']] }) });
        if (i === 1) return H.Q('正方形 ABCD 的對角線 BD＝' + d + ' 公分。邊長是幾公分？（化成最簡根式）', '設邊長是 x，x²＋x²＝' + d + '²，x²＝' + d * d / 2 + '，x＝√{' + d * d / 2 + '}＝<b>' + show(a + '√2') + '</b> 公分。',
          ex(a + '√2', [[d + '√2', '邊長比對角線短，不能再乘 √{2}。', 'pythleg'], [String(a), '對角線的一半是頂點到中心的距離，不是邊長。', K], [String(d * d / 2), '這是邊長的平方，最後要開根號。', 'pythag']]), { t: i, d: d }, { svg: pic(z, r, { seg: seg, right: ['BCD'], len: [['BD', String(d)], ['BC', '？']] }) });
        return H.Q('正方形 ABCD 的對角線 BD＝' + d + ' 公分。周長是幾公分？（化成最簡根式）', '設邊長是 x，x²＋x²＝' + d + '²，x²＝' + d * d / 2 + '，x＝' + show(a + '√2') + '。周長是 4 倍：<b>' + show(4 * a + '√2') + '</b> 公分。',
          ex(4 * a + '√2', [[a + '√2', '這是一邊的長，周長要再乘 4。', 'read'], [4 * d + '√2', '邊長比對角線短，不能用對角線乘 √{2}。', 'pythleg'], [String(4 * d), '對角線不是邊長，要先算出一邊。', K]]), { t: i, d: d }, { svg: pic(z, r, { seg: seg, right: ['BCD'], len: [['BD', String(d)]] }) });
      } },
      { k: 'cls', d: 3, n: 3, f: function (r, H, i) {
        var P = '平行四邊形', L = [
          [[P, '兩條對角線一樣長', '長方形', '對角線一樣長的平行四邊形，四個角都是直角'], [P, '有一個角是直角', '長方形', '鄰角相加 180 度、對角一樣大，所以四個角都是直角']],
          [[P, '兩條對角線互相垂直', '菱形', '對角線垂直又平分，四個小三角形全等，所以四個邊一樣長'], [P, '有一組鄰邊一樣長', '菱形', '對邊本來就一樣長，鄰邊也一樣長，四個邊就都一樣長']],
          [['菱形', '有一個角是直角', '正方形', '四個邊一樣長，四個角又都是直角'], ['菱形', '兩條對角線一樣長', '正方形', '對角線一樣長讓四個角都變成直角，四個邊又一樣長'], ['長方形', '兩條對角線互相垂直', '正方形', '對角線垂直讓四個邊都一樣長，四個角又都是直角'], ['長方形', '有一組鄰邊一樣長', '正方形', '四個角都是直角，四個邊又都一樣長']]][i], a = H.pick(r, L);
        return H.Q('四邊形 ABCD 是' + a[0] + '，而且' + a[1] + '。這樣它一定是下面哪一種四邊形？（如果不只一種一定對，選條件最多的那一種）', a[3] + '，所以一定是 <b>' + a[2] + '</b>。' + (i < 2 ? (i ? '角不一定是直角' : '鄰邊不一定一樣長') + '，所以不能說是正方形。' : '只說是' + (a[0] === '菱形' ? '菱形或長方形' : '長方形或菱形') + '也對，但是正方形的條件最多。'),
          H.mce(a[2], ['長方形', '菱形', '正方形', '等腰梯形'].filter(function (x) { return x !== a[2]; }).map(function (x) { return [x, K]; }), String), { b: a[0], c: a[1] });
      } },
      // ---------- 應用題 ----------
      { k: 'wDesk', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = 2 * H.ri(r, 24, 32), b = 2 * H.ri(r, 44, 60), h = 50, e = (b - a) / 2, z = trap(a, b, h, e); if (b === 3 * a) return null;
        if (!i) return H.Q('教室的桌面是等腰梯形，上底 ' + a + ' 公分、下底 ' + b + ' 公分。把兩張一樣的桌子並排，其中一張轉半圈，腰貼著腰。拼成的平行四邊形，長的那一邊是幾公分？', '轉半圈以後，一張的下底接著另一張的上底，排成一直線：' + b + '＋' + a + '＝<b>' + (a + b) + '</b> 公分。',
          cm(a + b, [[2 * b, '有一張轉了半圈，接上去的是它的上底。', 'read'], [(a + b) / 2, '這是中線，不用除以 2。', K]]), { i: i, a: a, b: b }, { svg: pic({ A: z.A, B: z.B, C: z.C, D: z.D, e: [a + e + b, h], f: [a + b, 0] }, null, { seg: ['ABCDA', 'Def', 'Cf'], fill: ['ABCD'], nm: { A: ' ', B: ' ', C: ' ', D: ' ' }, len: [['AD', String(a)], ['BC', String(b)]], label: '兩張梯形桌拼在一起' }) });
        return H.Q('教室的桌面是梯形，上底 ' + a + ' 公分、下底 ' + b + ' 公分。小宇要在兩腰的中點 M、N 之間貼一條膠帶，把桌面分成前後兩區。膠帶要貼幾公分長？', '兩腰中點的連線是梯形的中線，等於上底和下底的平均：(' + a + '＋' + b + ')÷2＝<b>' + (a + b) / 2 + '</b> 公分。',
          cm((a + b) / 2, [[a + b, '還要除以 2，中線是平均。', K], [b - a, '是平均，不是相減。', K]]), { i: i, a: a, b: b }, { svg: pic(z, null, { seg: ['ABCDA', ['MN', 'r']], len: [['AD', String(a)], ['BC', String(b)], ['MN', '？']], label: '梯形桌面' }) });
      } },
      { k: 'wKite', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var w = H.pick(r, [[24, 18, 30, 32, 40], [30, 16, 34, 40, 50], [20, 15, 25, 21, 29], [24, 10, 26, 32, 40], [36, 15, 39, 48, 60], [30, 16, 34, 72, 78]]), m = w[1] + w[3], n = 2 * w[0], z = kite(w[1], w[3], w[0]), T = [['AB', 1], ['AD', 1], ['BC', 2], ['CD', 2]], z2 = {}; Object.keys(z).forEach(function (k) { z2[k] = G.turn(z[k], [0, 0], -90); });
        if (!i) return H.Q('小安做了一個箏形的風箏 ABCD，用兩根竹條當骨架，AC＝' + m + ' 公分，BD＝' + n + ' 公分。風箏的紙面面積是幾平方公分？', '箏形的兩條對角線互相垂直，面積＝對角線相乘再除以 2：' + m + '×' + n + '÷2＝<b>' + m * n / 2 + '</b> 平方公分。',
          ar(m * n / 2, [[m * n, '這是外面整個長方形，箏形只有一半。', 'areahf'], [2 * (m + n), '竹條的長度相加跟面積沒有關係。', 'setup']]), { i: i, w: w }, { svg: pic(z2, null, { seg: ['ABCDA', ['AC', 'r'], ['BD', 'r']], right: ['AED'], tick: T, label: '箏形的風箏' }), setupOpts: [m + '×' + n + '÷2', [m + '×' + n, 'areahf'], ['(' + m + '＋' + n + ')÷2', 'setup']] });
        return H.Q('小安做了一個箏形的風箏 ABCD，AB＝AD，CB＝CD，兩根竹條交於 E。BD＝' + n + '，AE＝' + w[1] + '，CE＝' + w[3] + '（單位：公分）。沿著風箏外圍貼一圈膠帶，要貼幾公分？', 'AC 垂直平分 BD，BE＝' + w[0] + '。AB＝√{' + w[1] + '²＋' + w[0] + '²}＝' + w[2] + '，BC＝√{' + w[3] + '²＋' + w[0] + '²}＝' + w[4] + '。一圈＝(' + w[2] + '＋' + w[4] + ')×2＝<b>' + 2 * (w[2] + w[4]) + '</b> 公分。',
          cm(2 * (w[2] + w[4]), [[w[2] + w[4], '左右兩邊都要貼，還要乘 2。', 'read'], [m + n, '這是兩根竹條的長度，不是外圍。', 'read'], [2 * (m + n), '斜的邊要用畢氏定理算，不是直接相加。', 'pythadd']]), { i: i, w: w }, { svg: pic(z2, null, { seg: ['ABCDA', ['AC', 'r'], ['BD', 'r']], right: ['AED'], len: [['AE', String(w[1])], ['CE', String(w[3])]], label: '箏形的風箏' }) });
      } },
      { k: 'wLadder', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 26, 36), b = a + 4 * H.ri(r, 3, 6), m = (a + b) / 2, x = (b + m) / 2, Z = 80, e = (b - a) / 2, p = {}, j, L = 'abcde', M = 'pqrst'; for (j = 0; j < 5; j++) { p[L[j]] = [e * j / 4, Z * j / 4]; p[M[j]] = [b - e * j / 4, Z * j / 4]; }
        var h = '一個木梯有 5 根踏板，上下間隔都一樣，兩側的木條是直的，越往上越窄。最下面的踏板長 ' + b + ' 公分，最上面的踏板長 ' + a + ' 公分。', o = { seg: ['ae', 'pt', 'ap', 'bq', 'cr', 'ds', 'et'], len: [['ap', String(b)], ['et', String(a)]], label: '5 根踏板的木梯' }; o.seg[i ? 3 : 4] = [i ? 'bq' : 'cr', 'r'];
        if (!i) return H.Q(h + '正中間（第 3 根）的踏板長幾公分？', '最上面和最下面的踏板是梯形的兩個底，第 3 根剛好連接兩腰的中點，是中線：(' + a + '＋' + b + ')÷2＝<b>' + m + '</b> 公分。',
          cm(m, [[a + b, '中線是平均，還要除以 2。', K], [e, '是相加再除以 2，不是相減。', K]]), { i: i, a: a, b: b }, { svg: pic(p, null, o), setupOpts: ['(' + a + '＋' + b + ')÷2', ['(' + b + '−' + a + ')÷2', 'setup'], [a + '＋' + b, 'setup']] });
        return H.Q(h + '從下面數來第 2 根踏板長幾公分？', '第 3 根是中線：(' + a + '＋' + b + ')÷2＝' + m + '。第 2 根在第 1 根和第 3 根的正中間，又是這個小梯形的中線：(' + b + '＋' + m + ')÷2＝<b>' + x + '</b> 公分。',
          cm(x, [[m, '這是第 3 根，第 2 根還要再算一次平均。', 'read'], [(a + m) / 2, '這是從上面數來的第 2 根。', 'read']]), { i: i, a: a, b: b }, { svg: pic(p, null, o) });
      } },
      { k: 'wFrame', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var w = H.pick(r, i ? [[30, 40, 50], [25, 60, 65], [24, 32, 40], [36, 48, 60], [40, 42, 58]] : [[90, 120, 150], [80, 150, 170], [60, 80, 100], [50, 120, 130], [75, 100, 125], [60, 91, 109]]), p = w[0], q = w[1], c = w[2];
        if (!i) return H.Q('木工釘好一個窗框 ABCD，AB＝CD＝' + p + ' 公分，AD＝BC＝' + q + ' 公分。他沒有量角度的工具，只量一條對角線。對角線要剛好是幾公分，才能確定窗框是長方形？', '兩組對邊一樣長，窗框已經是平行四邊形。只要再有一個角是直角，就是長方形。兩邊的平方相加＝對角線的平方，才有直角：√{' + p + '²＋' + q + '²}＝<b>' + c + '</b> 公分。',
          cm(c, [[p + q, '斜邊要用畢氏定理算，不是直接相加。', 'pythadd'], [q, '對角線是直角三角形的斜邊，一定比 ' + q + ' 長。', 'pythleg']]), { i: i, p: p, q: q }, { svg: pic({ A: [q * 0.12, p * 0.99], B: [0, 0], C: [q, 0], D: [q * 1.12, p * 0.99] }, null, { seg: ['ABCDA', ['AC-', 'r']], len: [['AB', String(p)], ['BC', String(q)]], label: '還沒有校正的窗框' }), setupOpts: ['√{' + p + '²＋' + q + '²}', [p + '＋' + q, 'pythadd'], ['√{' + q + '²−' + p + '²}', 'pythleg']] });
        return H.Q('一扇菱形的窗戶，窗框的周長是 ' + 4 * c + ' 公分。直的木條 AC 長 ' + 2 * p + ' 公分，剛好連接上下兩個頂點。橫的木條 BD 要連接左右兩個頂點，要幾公分？', '菱形一邊＝' + 4 * c + '÷4＝' + c + '。對角線互相垂直又平分，一半是 ' + p + '，另一半＝√{' + c + '²−' + p + '²}＝' + q + '，BD＝' + q + '×2＝<b>' + 2 * q + '</b> 公分。',
          cm(2 * q, [[q, '這只有半根，還要乘 2。', K], [2 * (c - p), '要先平方再相減，不是直接相減。', 'pythadd'], [2 * p, '菱形的兩條對角線不一定一樣長。', K]]), { i: i, P: 4 * c, m: 2 * p }, { svg: pic({ A: [0, p], B: [-q, 0], C: [0, -p], D: [q, 0] }, null, { seg: ['ABCDA', ['AC', 'b'], ['BD-', 'r']], label: '菱形的窗戶' }), setupOpts: ['2×√{' + c + '²−' + p + '²}', ['√{' + c + '²−' + p + '²}', 'setup'], ['2×(' + c + '−' + p + ')', 'pythadd']] });
      } }
    ],
    lit: [{ id: 'g8b12-L1',
      ctx: { cap: '校門口的梯形花台', text: '校門口要做一個等腰梯形的花台 ABCD，AD 平行 BC。靠牆的 BC 長 14 公尺，靠走道的 AD 長 6 公尺，左右兩邊 AB 和 CD 都是 5 公尺。', svg: pic(only(trap(6, 14, 3, 4), 'ABCD'), null, { seg: ['ABCDA'], len: [['AD', '6'], ['BC', '14'], ['AB', '5'], ['CD', '5']], label: '等腰梯形的花台' }), src: '數字是假設的' },
      qs: [
        { q: '花台中間要拉一條燈線，連接 AB 和 CD 的中點。燈線要幾公尺？', d: 1, t: 'num', a: H.R(10), suf: '公尺', err: [[20, '還要除以 2，中線是兩個底的平均。', K], [8, '是平均，不是相減。', K]], why: '兩腰中點的連線是中線，等於兩個底的平均：(6＋14)÷2＝<b>10</b> 公尺。', v: { a: 6, b: 14, c: 5 } },
        { q: '從走道到牆壁的垂直距離是幾公尺？', d: 2, t: 'num', a: H.R(3), suf: '公尺', err: [[4, '這是一邊多出來的長度，還要用畢氏定理算高。', 'read'], [1, '要先平方再相減，不是 5−4。', 'pythadd'], [5, '5 公尺是斜的邊，不是垂直距離。', K]], why: '畫兩條高，左右各多出 (14−6)÷2＝4 公尺。高＝√{5²−4²}＝√{9}＝<b>3</b> 公尺。', v: { a: 6, b: 14, c: 5 } },
        { q: '花台要鋪滿花土，一包花土可以鋪 4 平方公尺。最少要買幾包？', d: 3, t: 'num', a: H.R(8), suf: '包', err: [[7, '7 包只能鋪 28 平方公尺，還差一點，要多買一包。', 'read'], [15, '梯形面積忘了除以 2。', 'areahf'], [13, '左右兩邊是斜的，5 公尺不是高。', K]], why: '高是 3 公尺，面積＝(6＋14)×3÷2＝30 平方公尺。30÷4＝7.5，7 包不夠，最少要 <b>8</b> 包。', v: { a: 6, b: 14, c: 5, u: 4 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
