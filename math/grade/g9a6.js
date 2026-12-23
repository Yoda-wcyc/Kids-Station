/* 國三 九上 2-2 圓心角與圓周角（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：弧的度數＝圓心角、圓周角＝一半、同弧的圓周角相等、直徑的圓周角 90 度、圓內接四邊形對角互補。不考：弦切角、圓內角和圓外角的公式、公切線、四點共圓的證明。
   程式題 49（d1 19／d2 19／d3 11）、應用題 7、素養題組 1。圖的角度都照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, O = [0, 0];
  var on = function (d) { return G.on(O, 5, d); };             // 圓上 d 度的點（半徑固定 5）
  var ang = function (n) { return '∠' + n; };
  // 圓的圖：p＝{A: 幾度, …}，o 其他照 H.fig；dot:'' 不畫圓心
  function circ(p, o) {
    var c = o.dot === '' ? 'o' : 'O', pt = {}; pt[c] = O; Object.keys(p).forEach(function (k) { pt[k] = typeof p[k] === 'number' ? on(p[k]) : p[k]; });
    var q = { pt: pt, circ: [[c, 5]], dot: 'O', label: c === 'O' ? '圓 O' : '圓' }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q);
  }
  var deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var dg = function (v) { return H.fmt(v, 'dec') + ' 度'; };
  var P = { half: '圓周角是同一條弧圓心角的一半', arc: '弧的度數就是它圓心角的度數' };

  MG.unit({
    id: 'g9a6', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '弧的度數＝它的圓心角的度數。整個圓是 360 度。',
        ex: '圓心角 ∠AOB＝80 度，弧 AB 就是 <b>80 度</b>；另一邊的大弧是 360−80＝<b>280 度</b>。',
        why: '圓心像時鐘的中心，指針轉幾度，尖端就走了幾度的弧。圓再大，度數都一樣，變的是弧長。',
        svg: circ({ A: 130, B: 50 }, { seg: ['AOB'], arc: [['O', 'B', 'A']], ang: [['AOB', '80°']] }) },
      { t: '圓周角＝同一條弧的圓心角的一半，也就是弧的度數的一半。',
        ex: '弧 AB 是 80 度，∠ACB＝80÷2＝<b>40 度</b>。',
        why: '連 OC 並延長成直徑，左右各有一個等腰三角形。外角等於兩個底角相加，所以圓心角是圓周角的 2 倍。',
        svg: circ({ A: 130, B: 50, C: 260 }, { seg: ['AOB', 'ACB'], arc: [['O', 'B', 'A']], ang: [['AOB', '80°'], ['ACB', '40°', 'b']] }) },
      { t: '同一條弧的圓周角都一樣大。',
        ex: 'C、D 都在弧 AB 的同一側，∠ACB＝∠ADB。知道一個是 35 度，另一個也是 <b>35 度</b>。',
        why: '它們看的是同一條弧，都是那條弧的一半。',
        svg: circ({ A: 200, B: 270, C: 100, D: 50 }, { dot: '', seg: ['ACB', 'ADB'], arc: [['o', 'A', 'B']], ang: [['ACB', '35°'], ['ADB', '35°', 'b']] }) },
      { t: '直徑對的圓周角是 90 度。',
        ex: 'AB 是直徑，∠CAB＝32 度，∠ACB＝90 度，所以 ∠ABC＝90−32＝<b>58 度</b>。',
        why: '直徑把圓分成兩半，每一半是 180 度，圓周角是它的一半，剛好 90 度。',
        svg: circ({ A: 180, B: 0, C: 64 }, { seg: ['ABCA'], right: ['ACB'], ang: [['CAB', '32°']] }) },
      { t: '圓內接四邊形：對角相加是 180 度。',
        ex: '四邊形 ABCD 的四個頂點都在圓上，∠A＝75 度，∠C＝180−75＝<b>105 度</b>。',
        why: '∠A 看的弧和 ∠C 看的弧，合起來剛好是一整圈 360 度，兩個圓周角相加就是一半：180 度。',
        svg: circ({ A: 110, B: 200, C: 280, D: 350 }, { dot: '', seg: ['ABCDA'], ang: [['DAB', '75°'], ['BCD', '105°', 'b']] }) }
    ],
    learn: [
      { steps: 'A', title: '圓周角為什麼是一半', k: ['ins'], frames: [
        { t: '先看最簡單的位置：BC 剛好是直徑。∠C 是 35 度，要找圓心角 ∠AOB。', svg: circ({ A: 110, B: 40, C: 220 }, { seg: ['BCA', 'OA'], ang: [['ACB', '35°'], ['AOB', '？', 'b']] }) },
        { t: 'OA 和 OC 都是半徑，一樣長，所以三角形 OAC 是等腰三角形，兩個底角一樣大。', m: '∠OAC＝∠OCA＝35 度', svg: circ({ A: 110, B: 40, C: 220 }, { seg: ['BCA', 'OA'], tick: [['OA', 1], ['OC', 1]], ang: [['ACB', '35°'], ['CAO', '35°']] }) },
        { t: '∠AOB 是這個三角形的外角，等於兩個底角相加。', m: '∠AOB＝35＋35＝70 度', svg: circ({ A: 110, B: 40, C: 220 }, { seg: ['BCA', 'OA'], ang: [['ACB', '35°'], ['CAO', '35°'], ['AOB', '70°', 'b']] }) },
        { t: '圓心角是圓周角的 2 倍，反過來說，圓周角是圓心角的一半。C 在別的位置，畫一條直徑切成兩塊，也是一樣。', m: '35＝70÷2' }] },
      { steps: 'B', title: '看清楚對的是哪一條弧', k: ['major'], frames: [
        { t: '∠AOB＝100 度，C 在下面。∠ACB 對的是上面的小弧，是 100 的一半。', m: '∠ACB＝100÷2＝50 度', svg: circ({ A: 140, B: 40, C: 270 }, { seg: ['AOB', 'ACB'], arc: [['O', 'B', 'A']], ang: [['AOB', '100°'], ['ACB', '50°', 'b']] }) },
        { t: 'C 搬到上面的小弧上。這時候 ∠ACB 往下看，對的是下面的大弧。', m: '大弧＝360−100＝260 度', svg: circ({ A: 140, B: 40, C: 95 }, { seg: ['AOB', 'ACB'], arc: [['O', 'A', 'B']], ang: [['AOB', '100°']] }) },
        { t: '圓周角還是「弧的一半」，只是弧換了一條。', m: '∠ACB＝260÷2＝130 度', svg: circ({ A: 140, B: 40, C: 95 }, { seg: ['AOB', 'ACB'], arc: [['O', 'A', 'B']], ang: [['AOB', '100°'], ['ACB', '130°', 'b']] }) }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'cen', d: 1, n: 4, f: function (r, H, i) {
        var x = 5 * H.ri(r, 9, 33), a = H.ri(r, 20, 160), big = i % 2;
        return H.Q('圓 O 中，' + (big ? '圓心角 ∠AOB＝' + x + ' 度。沒有塗色的大弧 AB 是幾度？' : '沒有塗色的大弧 AB 是 ' + (360 - x) + ' 度。圖上標「？」的圓心角 ∠AOB 是幾度？'), P.arc + (big ? '，所以小弧 AB 是 ' + x + ' 度，大弧是 360−' + x + '＝<b>' + (360 - x) + '</b> 度。' : '。塗色的小弧 AB 是 360−' + (360 - x) + '＝' + x + ' 度，所以 ∠AOB 也是 <b>' + x + '</b> 度。'),
          deg(big ? 360 - x : x, big ? [[x, '這是小弧，題目問另一邊的大弧。', 'arcsel'], [180 - x, '整個圓是 360 度，不是 180 度。', 'cent']] : [[360 - x, '這是大弧的度數，∠AOB 對的是塗色的小弧。', 'arcsel'], [(360 - x) / 2, '圓周角才要除以 2。先用 360 度減，找出小弧。', 'insc'], [x / 2, '圓周角才要除以 2，圓心角和小弧一樣大。', 'insc']]), { x: x, big: big },
          { svg: circ({ A: a, B: a + x }, { seg: ['AOB'], arc: [['O', 'A', 'B']], ang: [['AOB', big ? x + '°' : '？']] }) });
      } },
      { k: 'ins', d: 1, n: 5, f: function (r, H, i) {
        var x = 2 * H.ri(r, 22, 70), a = H.ri(r, 0, 359), c = a + x + H.ri(r, 60, 360 - x - 60), mode = i % 2; if ([70, 80, 84, 100].indexOf(x) >= 0) return null;   // mode 1：給弧；這幾個數重點卡、動畫用過
        return H.Q('圓 O 中，' + (mode ? '塗色的小弧 AB 是 ' + x + ' 度' : '圓心角 ∠AOB＝' + x + ' 度') + '，C 在大弧 AB 上。∠ACB 是幾度？', P.half + '：' + x + '÷2＝<b>' + x / 2 + '</b> 度。',
          deg(x / 2, [[x, '圓周角比圓心角小，要再除以 2。', 'insc'], [2 * x, '圓心角才是圓周角的 2 倍，這裡弄反了。', 'cent'], [180 - x, '三角形 ACB 的內角和是 180 度，但 ' + x + ' 不是它的角。', 'insc']]), { a: a, x: x, c: c },
          { svg: circ({ A: a, B: a + x, C: c }, { seg: mode ? ['ACB'] : ['AOB', 'ACB'], arc: [['O', 'A', 'B']], ang: mode ? [['ACB', '？', 'b']] : [['AOB', x + '°'], ['ACB', '？', 'b']] }) });
      } },
      { k: 'back', d: 1, n: 4, f: function (r, H, i) {
        var y = H.ri(r, 22, 75), a = H.ri(r, 0, 359), c = a + 2 * y + H.ri(r, 60, 360 - 2 * y - 60), mode = i % 2; if ([35, 40, 42, 50, 75].indexOf(y) >= 0) return null;   // 重點卡、動畫用過
        return H.Q('A、B、C 都在圓 O 上，∠ACB＝' + y + ' 度。' + (mode ? '塗色的弧 AB 是幾度？' : '圓心角 ∠AOB 是幾度？'), '圓周角是一半，倒過來要乘 2：' + y + '×2＝<b>' + 2 * y + '</b> 度。',
          deg(2 * y, [[y, '圓周角只有圓心角（弧）的一半，不是一樣大。', 'insc'], [y / 2, '從圓周角找圓心角或弧，要乘 2，不是除以 2。', 'cent'], [180 - y, '180 度是圓內接四邊形對角的和，這裡要乘 2。', 'cycquad']]), { a: a, y: y, c: c },
          { svg: circ({ A: a, B: a + 2 * y, C: c }, { seg: mode ? ['ACB'] : ['AOB', 'ACB'], arc: [['O', 'A', 'B']], ang: mode ? [['ACB', y + '°']] : [['ACB', y + '°'], ['AOB', '？', 'b']] }) });
      } },
      { k: 'semi', d: 1, n: 3, f: function (r, H) {
        var x = H.ri(r, 18, 72), up = r() < 0.5 ? 1 : -1; if (x === 45) return null;
        return H.Q('AB 是圓 O 的直徑，C 在圓上，∠CAB＝' + x + ' 度。∠ABC 是幾度？', '直徑對的圓周角 ∠ACB＝90 度，所以 ∠ABC＝90−' + x + '＝<b>' + (90 - x) + '</b> 度。',
          deg(90 - x, [[180 - x, '∠ACB 是 90 度，也要扣掉。', 'semi'], [x, '兩個銳角不一定一樣大，它們相加是 90 度。', 'semi']]), { x: x },
          { svg: circ({ A: 180, B: 0, C: up * 2 * x }, { seg: ['ABCA'], ang: [['CAB', x + '°'], ['ABC', '？', 'b']] }) });
      } },
      { k: 'opp', d: 1, n: 3, f: function (r, H) {
        var x = H.ri(r, 62, 118), a = H.ri(r, 0, 359), w = 360 - 2 * x, b1 = Math.round(w * (0.4 + 0.2 * r())), d1 = Math.round(2 * x * (0.42 + 0.16 * r())); if (Math.abs(x - 90) < 8) return null;
        // 弧 DAB＝w（∠A 對的是另一條 2x）
        return H.Q('四邊形 ABCD 的四個頂點都在圓上，∠A＝' + x + ' 度。∠C 是幾度？', '圓內接四邊形的對角相加是 180 度：180−' + x + '＝<b>' + (180 - x) + '</b> 度。',
          H.mce(180 - x, [[x, 'cycquad'], [360 - x, 'cycquad'], [2 * x, 'cent'], [x / 2, 'insc']], dg), { a: a, w: w, b1: b1, d1: d1 },
          { svg: circ({ D: a, A: a + b1, B: a + w, C: a + w + d1 }, { dot: '', seg: ['ABCDA'], ang: [['DAB', x + '°'], ['BCD', '？', 'b']] }) });
      } },
      // ---------- d2 ----------
      { k: 'same', d: 2, n: 4, f: function (r, H, i) {
        // A、B、C、D 依序在圓上，AC 和 BD 交於 E；∠ACB＝∠ADB＝x、∠CBD＝∠CAD＝y
        var x = H.ri(r, 25, 50), y = H.ri(r, 25, 50), bc = 2 * H.ri(r, 45, 65), a = H.ri(r, 0, 359), da = 360 - 2 * x - 2 * y - bc; if (x === y || x + y === 90 || da < 40) return null;
        var p = { A: a, B: a + 2 * x, C: a + 2 * x + bc, D: a + 2 * x + bc + 2 * y }, E = G.meet(on(p.A), on(p.C), on(p.B), on(p.D)); p.E = E;
        if (i % 2) return H.Q('A、B、C、D 都在圓上，弦 AC 和弦 BD 在圓內交於 E。∠ADB＝' + x + ' 度，∠CBD＝' + y + ' 度。∠AEB 是幾度？', '∠ACB 和 ∠ADB 看同一條弧 AB，也是 ' + x + ' 度。∠AEB 是三角形 BCE 的外角：' + x + '＋' + y + '＝<b>' + (x + y) + '</b> 度。',
          H.mce(x + y, [[180 - x - y, 'extang'], [2 * x, 'cent'], [2 * (x + y), 'cent'], [x, 'arcsel']], dg), { p: [p.A, p.B, p.C, p.D], ask: 1 },
          { svg: circ(p, { dot: '', seg: ['AC', 'BD', 'AD', 'BC'], ang: [['ADB', x + '°'], ['CBD', y + '°'], ['AEB', '？', 'b']] }) });
        return H.Q('A、B、C、D 都在圓上，C、D 在弦 AB 的同一側。∠ACB＝' + x + ' 度，∠ABD＝' + (da / 2) + ' 度。∠BAD 是幾度？', '∠ADB 和 ∠ACB 看同一條弧 AB，也是 ' + x + ' 度。三角形 ABD：180−' + x + '−' + da / 2 + '＝<b>' + (180 - x - da / 2) + '</b> 度。',
          deg(180 - x - da / 2, [[90 - x, '這裡沒有直徑，不能用 90 度。', 'semi'], [180 - 2 * x - da / 2, x + ' 度已經是圓周角了，不用再乘 2。', 'cent'], [x + da / 2, '還要用 180 度去減。', 'calc']]), { p: [p.A, p.B, p.C, p.D], ask: 0 },
          { svg: circ({ A: p.A, B: p.B, C: p.C, D: p.D }, { dot: '', seg: ['ABDA', 'ACB'], ang: [['ACB', x + '°'], ['ABD', da / 2 + '°'], ['BAD', '？', 'b']] }) });
      } },
      { k: 'quad', d: 2, n: 4, f: function (r, H, i) {
        // 圓心角 BOD（小弧那一邊）＝x，A 在大弧上、C 在小弧上
        var x = 2 * H.ri(r, 45, 78), a = H.ri(r, 0, 359), c = a + Math.round(x * (0.4 + 0.2 * r())), A = a + x + Math.round((360 - x) * (0.42 + 0.16 * r()));
        var askC = i % 2, ans = askC ? 180 - x / 2 : x / 2;
        return H.Q('四邊形 ABCD 的頂點都在圓 O 上，A 在大弧 BD 上，C 在小弧 BD 上。圓心角 ∠BOD＝' + x + ' 度。∠' + (askC ? 'BCD' : 'BAD') + ' 是幾度？', '∠BAD 和 ∠BOD 看同一條小弧 BD，是它的一半：' + x + '÷2＝' + (askC ? x / 2 + ' 度。對角相加是 180 度，∠BCD＝180−' + x / 2 + '＝' : '') + '<b>' + ans + '</b> 度。',
          deg(ans, askC ? [[x / 2, '這是 ∠BAD。∠BCD 對的是另一邊的大弧。', 'arcsel'], [180 - x, '∠BOD 是圓心角，要先除以 2。', 'insc'], [x, '圓周角和圓心角不一樣大。', 'insc']] : [[x, '圓周角要再除以 2。', 'insc'], [180 - x, '180 度是對角的和，∠BOD 不是四邊形的角。', 'cycquad']]), { b: a, d: a + x, c: c, A: A, askC: askC },
          { svg: circ({ B: a, D: a + x, C: c, A: A }, { seg: ['ABCDA', 'BOD'], ang: [['BOD', x + '°'], [askC ? 'BCD' : 'BAD', '？', 'b']] }) });
      } },
      { k: 'rad', d: 2, n: 4, f: function (r, H) {
        var x = H.ri(r, 18, 62), w = 180 - 2 * x, a = H.ri(r, 0, 359), c = a + w + Math.round((360 - w) * (0.38 + 0.24 * r())); if (x === 30 || x === 45) return null;
        return H.Q('A、B、C 都在圓 O 上，C 在大弧 AB 上。∠OAB＝' + x + ' 度。∠ACB 是幾度？', 'OA＝OB，∠OBA 也是 ' + x + ' 度，∠AOB＝180−' + x + '×2＝' + w + ' 度。∠ACB 是它的一半：<b>' + w / 2 + '</b> 度。',
          deg(w / 2, [[w, '這是圓心角，圓周角還要除以 2。', 'insc'], [(180 - x) / 2, 'OA＝OB，兩個底角都要扣掉。', 'read'], [x, '∠OAB 和 ∠ACB 不一樣大。', 'arcsel']]), { a: a, x: x, c: c },
          { svg: circ({ A: a, B: a + w, C: c }, { seg: ['AOBA', 'ACB'], ang: [['OAB', x + '°'], ['ACB', '？', 'b']] }) });
      } },
      { k: 'diam', d: 2, n: 4, f: function (r, H, i) {
        var x = H.ri(r, 20, 68), up = r() < 0.5 ? 1 : -1, d = -up * H.ri(r, 60, 120); if (x === 45) return null;   // C 在一邊、D 在另一邊
        if (i % 2) return H.Q('AB 是圓 O 的直徑，C、D 在圓上，分別在 AB 的兩側。∠ABC＝' + x + ' 度。∠CDB 是幾度？', '直徑的圓周角 ∠ACB＝90 度，∠CAB＝90−' + x + '＝' + (90 - x) + ' 度。∠CDB 和 ∠CAB 看同一條弧 BC，也是 <b>' + (90 - x) + '</b> 度。',
          H.mce(90 - x, [[x, 'arcsel'], [180 - x, 'cycquad'], [2 * (90 - x), 'cent'], [90, 'semi']], dg), { c: up * 2 * (90 - x), d: d, ask: 'CDB' },
          { svg: circ({ A: 180, B: 0, C: up * 2 * (90 - x), D: d }, { w: 340, h: 300, seg: ['ABC', 'CDB'], ang: [['ABC', x + '°'], ['CDB', '？', 'b']] }) });
        return H.Q('AB 是圓 O 的直徑，C、D 在圓上，分別在 AB 的兩側。∠CAB＝' + x + ' 度。∠ADC 是幾度？', '直徑的圓周角 ∠ACB＝90 度，∠ABC＝90−' + x + '＝' + (90 - x) + ' 度。∠ADC 和 ∠ABC 看同一條弧 AC，也是 <b>' + (90 - x) + '</b> 度。',
          deg(90 - x, [[x, '∠CAB 看的是弧 BC，∠ADC 看的是弧 AC。', 'arcsel'], [180 - x, '這兩個角不是圓內接四邊形的對角。', 'cycquad'], [180 - 2 * x, '弧 AC 是這麼多度，圓周角還要除以 2。', 'insc']]), { c: up * 2 * x, d: d, ask: 'ADC' },
          { svg: circ({ A: 180, B: 0, C: up * 2 * x, D: d }, { seg: ['ABCA', 'ADC'], ang: [['CAB', x + '°'], ['ADC', '？', 'b']] }) });
      } },
      { k: 'arcr', d: 2, n: 3, f: function (r, H, i) {
        var p = H.pick(r, [[[2, 3, 4], [3, 4, 5]], [[2, 3, 5], [4, 5, 6], [1, 2, 3]], [[3, 5, 7], [2, 4, 9]]][i % 3]), q = H.shuffle(p, r), s = q[0] + q[1] + q[2], u = 360 / s, ans = q[0] * u / 2, a = H.ri(r, 0, 359);
        if (Math.floor(ans) !== ans || ans === 60 || q[0] === 2 || q[1] === 2 * q[0]) return null;   // 弧 BC 是 2 份時，答案剛好是一份的度數
        return H.Q('三角形 ABC 的三個頂點都在圓上，弧 BC：弧 CA：弧 AB＝' + q.join('：') + '。∠A 是幾度？', '全部是 ' + s + ' 份，弧 BC＝360×[[' + q[0] + '/' + s + ']]＝' + q[0] * u + ' 度。∠A 看的是弧 BC，是它的一半：<b>' + ans + '</b> 度。',
          deg(ans, [[2 * ans, '這是弧 BC 的度數，圓周角還要除以 2。', 'insc'], [q[1] * u / 2, '∠A 對的是弧 BC，不是弧 CA。', 'arcsel']].filter(function (e) { return e[0] !== ans; })), { q: q, a: a },
          { svg: circ({ B: a, C: a + q[0] * u, A: a + (q[0] + q[1]) * u }, { dot: '', seg: ['ABCA'], ang: [['CAB', '？', 'b']] }) });
      } },
      // ---------- d3 ----------
      { k: 'major', d: 3, n: 3, f: function (r, H) {
        var x = 2 * H.ri(r, 40, 80), a = H.ri(r, 0, 359), c = a + Math.round(x * (0.35 + 0.3 * r()));   // C 在小弧上 → 看大弧
        if (x === 120 || x === 100) return null;   // 100 度步驟動畫用過
        return H.Q('圓 O 中，圓心角 ∠AOB＝' + x + ' 度，C 在小弧 AB 上。∠ACB 是幾度？', 'C 在小弧上，∠ACB 看的是另一邊的大弧：360−' + x + '＝' + (360 - x) + ' 度，一半是 <b>' + (360 - x) / 2 + '</b> 度。',
          deg((360 - x) / 2, [[x / 2, 'C 在小弧上，看的是大弧，不是小弧。', 'arcsel'], [360 - x, '這是大弧的度數，還要除以 2。', 'insc'], [180 - x, '180 要減的是 ' + x + ' 的一半。', 'cycquad']]), { a: a, x: x, c: c },
          { svg: circ({ A: a, B: a + x, C: c }, { seg: ['AOB', 'ACB'], ang: [['AOB', x + '°'], ['ACB', '？', 'b']] }) });
      } },
      // 圖不畫圓心：畫了就看得出 AB 是直徑
      { k: 'len', d: 3, n: 3, f: function (r, H, i) {
        var t = H.pick(r, [[[6, 8, 10]], [[10, 24, 26]], [[16, 30, 34], [14, 48, 50]]][i % 3]), st = H.ri(r, 0, 359), sw = r() < 0.5, p = sw ? t[1] : t[0], q = sw ? t[0] : t[1], C = 2 * Math.atan2(q, p) * 180 / Math.PI;   // ∠A 的對邊是 BC＝q、鄰邊 AC＝p
        return H.Q('A、B、C 都在圓上，∠ACB＝90 度，AC＝' + p + ' 公分，BC＝' + q + ' 公分。這個圓的半徑是幾公分？', '圓周角是 90 度，它對的弧是 180 度，所以 AB 是直徑。AB＝√{' + p + '²＋' + q + '²}＝√{' + (p * p + q * q) + '}＝' + t[2] + '，半徑是 <b>' + t[2] / 2 + '</b> 公分。',
          H.num(t[2] / 2, { suf: '公分', err: [[t[2], 'AB 是直徑，半徑要再除以 2。', 'circr'], [(p + q) / 2, '直徑要用畢氏定理算，不是兩邊相加。', 'pythadd'], [(p * p + q * q) / 2, '算出來的是平方，要先開根號。', 'pythag']] }), { p: p, q: q },
          { svg: circ({ A: st + 180, B: st, C: st + C }, { dot: '', seg: ['ABCA'], right: ['ACB'], len: [['AC', String(p)], ['BC', String(q)]] }) });
      } },
      { k: 'eqs', d: 3, n: 3, f: function (r, H, i) {
        var x = H.ri(r, 12, 32), a = H.ri(r, 2, 4), c = H.ri(r, 1, 3), A = a * x + H.pick(r, [5, 10, -5, -10]), C = 180 - A, m = A - a * x, n = C - c * x; if (A < 50 || A > 130 || Math.abs(A - 90) < 6 || !n || Math.abs(n) > 90 || a === c) return null;
        var T = function (k, b) { return (k === 1 ? '' : k) + 'x' + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b); }, w = 360 - 2 * A, st = H.ri(r, 0, 359), bad = H.R(n - m, a - c);   // bad＝當成對角相等
        return H.Q('四邊形 ABCD 的頂點都在圓上。∠A＝(' + T(a, m) + ') 度，∠C＝(' + T(c, n) + ') 度。x 是多少？', '對角相加是 180 度：(' + T(a, m) + ')＋(' + T(c, n) + ')＝180，' + (a + c) + 'x＝' + (180 - m - n) + '，x＝<b>' + x + '</b>。',
          i === 2 ? H.mce(x, [[H.R(360 - m - n, a + c), 'cycquad'], [x + 5, 'calc'], [A, 'read'], [bad[1] === 1 && bad[0] > 0 ? bad[0] : x + 10, 'cycquad']], function (v) { return H.fmt(v, 'dec'); })
            : H.num(x, { neg: true, err: [[bad, '圓內接四邊形的對角是「相加 180 度」，不是相等。', 'cycquad'], [A, '這是 ∠A 的度數，題目問的是 x。', 'read']] }), { a: a, m: m, c: c, n: n },
          { svg: circ({ D: st, A: st + w / 2, B: st + w, C: st + w + A }, { dot: '', seg: ['ABCDA'], ang: [['DAB', ''], ['BCD', '', 'b']] }) });
      } },
      { k: 'iso', d: 3, n: 2, f: function (r, H) {
        // AB＝AC，D 在弧 BC 上（A 的對面）→ ∠ADC＝∠ABC
        var x = 2 * H.ri(r, 16, 42), y = 90 - x / 2, st = 90, D = 270 + H.pick(r, [-1, 1]) * Math.round(x * 0.45); if (x === 60) return null;
        return H.Q('三角形 ABC 的頂點都在圓上，AB＝AC，∠BAC＝' + x + ' 度。D 在不含 A 的弧 BC 上。∠ADC 是幾度？', 'AB＝AC，所以 ∠ABC＝(180−' + x + ')÷2＝' + y + ' 度。∠ADC 和 ∠ABC 都看弧 AC，也是 <b>' + y + '</b> 度。',
          deg(y, [[180 - x, '等腰三角形的兩個底角要平分，還要除以 2。', 'calc'], [x, '∠ADC 看的是弧 AC，不是弧 BC。', 'arcsel'], [90, 'AC 不是直徑，不能用 90 度。', 'semi']]), { x: x, D: D },
          { svg: circ({ A: st, B: 270 - x, C: 270 + x, D: D }, { dot: '', seg: ['ABCA', 'ADC'], tick: [['AB', 1], ['AC', 1]], ang: [['BAC', x + '°'], ['ADC', '？', 'b']] }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wClock', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var h = H.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], r).slice(0, 3), at = function (n) { return 90 - 30 * n; }, d = Math.abs(h[1] - h[2]), lo = Math.min(h[1], h[2]), hi = Math.max(h[1], h[2]), inn = h[0] > lo && h[0] < hi, k = inn ? 12 - d : d; if (k !== 3 && k !== 5) return null;   // 2 格的答案剛好是一大格 30 度；4 格是 120 度，180−120 也是 60
        return H.Q('圓形的鐘面上，用線把 ' + h[0] + ' 和 ' + h[1] + '、' + h[0] + ' 和 ' + h[2] + ' 連起來。在「' + h[0] + '」的夾角是幾度？', '鐘面一大格是 360÷12＝30 度。' + h[1] + ' 到 ' + h[2] + '（不經過 ' + h[0] + '）有 ' + k + ' 格，弧是 ' + 30 * k + ' 度，圓周角是一半：<b>' + 15 * k + '</b> 度。',
          deg(15 * k, [[30 * k, '這是弧的度數，角在圓周上，要除以 2。', 'insc'], [15 * (12 - k), '看錯弧了，要選不經過 ' + h[0] + ' 的那一條。', 'arcsel']]), { h: h }, { svg: circ({ P: at(h[0]), Q: at(h[1]), R: at(h[2]) }, { dot: 'O', nm: { O: ' ', P: String(h[0]), Q: String(h[1]), R: String(h[2]) }, seg: ['QPR'], ang: [['QPR', '？', 'b']], label: '鐘面上的 ' + h.join('、') }) });
      } },
      { k: 'wStage', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var y = i ? H.ri(r, 26, 58) : H.ri(r, 62, 75), st = 270 - y, p = [H.ri(r, 60, 80), H.ri(r, 258, 282)];   // Q 在舞台的另一邊，照抄 P 的角度不會對
        return H.Q('圓形劇場的舞台是弦 AB。小安坐在圓周上的 P，看舞台兩端的夾角是 ' + y + ' 度。' + ['小樂坐在圓周上的 Q，和 P 在舞台的兩側，看舞台兩端的夾角是幾度？', '導演站在圓心 O，看舞台兩端的夾角是幾度？'][i], i ? '導演看到的是圓心角，是圓周角的 2 倍：' + y + '×2＝<b>' + 2 * y + '</b> 度。' : 'P、Q 在弦 AB 的兩側，APBQ 是圓內接四邊形，對角相加是 180 度：180−' + y + '＝<b>' + (180 - y) + '</b> 度。',
          deg(i ? 2 * y : 180 - y, i ? [[y, '圓心比較靠近舞台，看到的角會比較大。', 'insc'], [y / 2, '圓心角是 2 倍，不是一半。', 'cent']] : [[y, 'Q 和 P 在同一側才會一樣大，這裡在兩側。', 'cycquad'], [2 * y, 'Q 在圓周上，不是在圓心。', 'cent']]), { y: y, p: p, i: i },
          { svg: circ(i ? { A: st, B: st + 2 * y, P: p[0] } : { A: st, B: st + 2 * y, P: p[0], Q: p[1] }, { dot: i ? 'O' : '', seg: [['AB', 'r']].concat(i ? ['APB', 'AOB'] : ['APB', 'AQB']), ang: [['APB', y + '°']].concat(i ? [['AOB', '？', 'b']] : [['AQB', '？', 'b']]) }) });
      } },
      { k: 'wTable', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var n = H.pick(r, i % 2 ? [8, 10] : [12, 15]), k = H.ri(r, 3, 4), u = 360 / n; if (k * u > 150 || k * u === 120) return null;   // k 也不能是 2：答案會剛好等於一段的度數
        return H.Q('圓桌邊平均坐了 ' + n + ' 個人，相鄰兩人的距離都一樣。甲和乙中間隔了 ' + (k - 1) + ' 個人。丙坐在對面（不在甲、乙中間），從丙看甲、乙的夾角是幾度？（把每個人當成圓上的一個點）', '圓周平分成 ' + n + ' 段，每段 360÷' + n + '＝' + u + ' 度。甲到乙走 ' + k + ' 段，是 ' + k * u + ' 度，圓周角是一半：<b>' + H.fmt(H.R(k * u * 10, 20), 'dec') + '</b> 度。',
          deg(H.R(k * u * 10, 20), [[k * u, '丙在圓周上，不是圓心，要再除以 2。', 'insc'], [H.R((k - 1) * u * 10, 20), '中間隔 ' + (k - 1) + ' 個人，要走 ' + k + ' 段。', 'seqn']]), { n: n, k: k }, { nice: 'dec' });
      } },
      { k: 'wPlate', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[12, 16, 20], [18, 24, 30]]);
        return H.Q('考古隊找到一個圓盤，想知道半徑。隊員把三角板的直角頂點放在圓盤邊上，兩邊碰到圓盤的 A、B 兩點，量到直角頂點到 A 是 ' + t[0] + ' 公分、到 B 是 ' + t[1] + ' 公分。圓盤的半徑是幾公分？', '圓周角 90 度對的是直徑，AB＝√{' + t[0] + '²＋' + t[1] + '²}＝' + t[2] + ' 公分，半徑是 <b>' + t[2] / 2 + '</b> 公分。',
          H.num(t[2] / 2, { suf: '公分', err: [[t[2], '這是直徑，題目問半徑。', 'circr'], [(t[0] + t[1]) / 2, '直徑要用畢氏定理算。', 'pythadd']] }), { p: t[0], q: t[1] },
          { setupOpts: ['√{' + t[0] + '²＋' + t[1] + '²}÷2', ['√{' + t[0] + '²＋' + t[1] + '²}', 'circr'], ['(' + t[0] + '＋' + t[1] + ')÷2', 'pythadd']] });
      } }
    ],
    lit: [{ id: 'g9a6-L1',
      ctx: { cap: '圓形展覽廳的攝影機', text: '一間圓形展覽廳要在牆上裝攝影機。這種攝影機可以看到 44 度的範圍，裝在牆上時，鏡頭都對著展覽廳裡面。', svg: circ({ A: 226, B: 314, P: 90 }, { dot: '', seg: ['APB'], arc: [['o', 'A', 'B']], ang: [['APB', '44°']], label: '攝影機在圓周上的 P，看到弧 AB' }), src: '數字是假設的' },
      qs: [
        { q: '攝影機裝在牆上的 P。它看得到的那段牆（弧 AB）是幾度？', d: 1, t: 'num', a: H.R(88), suf: '度', err: [[44, '44 度是圓周角，弧是它的 2 倍。', 'insc'], [22, '從圓周角找弧要乘 2。', 'cent']], why: '44 度是圓周角，弧是它的 2 倍：44×2＝<b>88</b> 度。', v: { p: 90, A: 226, B: 314 } },
        { q: '把攝影機搬到牆上另一個地方，鏡頭還是對著裡面。看得到的那段牆，度數會怎麼變？', d: 2, t: 'mc', opts: ['度數不會變', '離弧 AB 越遠，度數越大', '度數變成一半', '要看展覽廳多大才知道'], ov: ['度數不會變', '離弧 AB 越遠，度數越大', '度數變成一半', '要看展覽廳多大才知道'], a: 0, oe: [null, 'arcsel', 'insc', 'read'], why: '只要攝影機在圓周上，圓周角都是 44 度，對的弧都是它的 2 倍，所以<b>度數不會變</b>，跟位置、圓的大小沒有關係。', v: {} },
        { q: '要讓整圈牆都拍得到，牆上最少要裝幾臺這種攝影機？', d: 3, t: 'num', a: H.R(5), suf: '臺', err: [[9, '一臺看到的弧是 88 度，不是 44 度。', 'insc'], [4, '4 臺只有 352 度，還有一段拍不到，要再多一臺。', 'read']], why: '整圈是 360 度，一臺看到 88 度，360÷88 比 4 多一點。4 臺只有 352 度，不夠，所以最少要 <b>5</b> 臺。', v: { y: 44 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
