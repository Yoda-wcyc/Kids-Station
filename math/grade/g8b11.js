/* 國二 八下 4-2 平行四邊形（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：對邊、對角、鄰角、對角線互相平分；怎麼判斷；面積和高。不考：菱形、長方形的性質（g8b12）、三角形兩邊中點的連線（g9a2）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。每題都有圖，照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, RAD = Math.PI / 180;
  // 整張圖轉一個方向（有時左右翻面）；up：不轉（桌子、停車格這種有上下的東西）
  function spin(p, r) { var t = 15 * H.ri(r, 0, 23), f = r() < 0.5 ? -1 : 1, q = {}; Object.keys(p).forEach(function (k) { q[k] = G.turn([p[k][0] * f, p[k][1]], [0, 0], t); }); return q; }
  // AB＝a、BC＝b、∠B＝B 度的平行四邊形 ABCD，O＝對角線的交點
  function para(a, b, B) { var A = G.on([0, 0], a, B), C = [b, 0]; return { A: A, B: [0, 0], C: C, D: [A[0] + b, A[1]], O: G.at(A, C, 0.5) }; }
  // OA＝p、OB＝q、∠AOB＝t 度
  function diag(p, q, t) { return { A: [-p, 0], C: [p, 0], B: G.on([0, 0], q, 180 + t), D: G.on([0, 0], q, t), O: [0, 0] }; }
  function only(p, s) { var q = {}; s.split('').forEach(function (k) { q[k] = p[k]; }); return q; }
  function pic(p, r, o) { var q = { pt: r ? spin(p, r) : p, label: '平行四邊形' }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return H.fig(q); }
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: err }); };
  var deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var slant = function (r) { return r() < 0.5 ? H.ri(r, 50, 74) : H.ri(r, 106, 130); };   // 不用 90 度附近，免得像長方形
  var T = function (k, v, b) { return k + v + (b < 0 ? '−' : '＋') + Math.abs(b); };
  var pos = function (e) { return [].concat(e[0]).every(function (x) { return (Array.isArray(x) ? x[0] : x) > 0; }); };   // 手機打不了負的錯答，拿掉
  var F = 'pargram';
  // x＝□、y＝□ 兩格；錯答從 H.tup 轉成字串（分數寫 3/2）
  var xy = function (x, y, err) { return H.ex([x, y], { pre: ['x＝', 'y＝'], keys: '/', err: err.filter(pos).map(function (e) { return [e[0].map(function (v) { return v[0] + (v[1] === 1 ? '' : '/' + v[1]); }), e[1], e[2]]; }) }); };
  // 兩組底和高：BC＝b、BC 上的高 h、AB＝c、CD 上的高 k，b×h＝c×k，兩個垂足都在邊上
  var HB = (function () { var o = [], b, c, h, k, w; for (b = 8; b <= 24; b++) for (c = 8; c <= 20; c++) for (h = 6; h < c; h++) { k = b * h / c; w = Math.sqrt(1 - h * h / c / c); if (b !== c && Math.floor(k) === k && h / c > 0.65 && h / c < 0.95 && c * w < 0.85 * b && b * w < 0.85 * c && Math.abs(k - h) > 1) o.push([b, h, c, k]); } return o; })();
  function high(t) { var p = para(t[2], t[0], Math.asin(t[1] / t[2]) / RAD); p.E = G.foot(p.A, p.B, p.C); p.F = G.foot(p.A, p.C, p.D); return p; }
  // 判斷：一定是平行四邊形的條件（和理由）、不一定的條件（和反例）
  var YES = [['AB＝CD，AD＝BC', '兩組對邊都一樣長'], ['AB 平行 CD，AB＝CD', '同一組對邊平行又一樣長'], ['AD 平行 BC，AD＝BC', '同一組對邊平行又一樣長'], ['∠A＝∠C，∠B＝∠D', '兩組對角都一樣大'], ['AO＝CO，BO＝DO', '兩條對角線互相平分']];
  var NO = [['AB＝BC，CD＝DA', '像風箏的形狀也符合'], ['AB＝AD，CB＝CD', '像風箏的形狀也符合'], ['AB 平行 CD，AD＝BC', '等腰梯形也符合'], ['AD 平行 BC，AB＝CD', '等腰梯形也符合'], ['∠A＝∠B，∠C＝∠D', '等腰梯形也符合'], ['AO＝BO，CO＝DO', '等腰梯形也符合']];
  function loose(r, x) {   // 不是平行四邊形的一般四邊形（示意圖），不讓孩子用看的
    var p = { A: [0.6 + r(), 4.4 + r()], B: [0, 0], C: [6 + r(), 0.6 * r()], D: [4.6 + r(), 3 + r()] }; p.O = G.meet(p.A, p.C, p.B, p.D);
    return pic(x ? p : only(p, 'ABCD'), r, { seg: ['ABCDA'].concat(x ? ['AC', 'BD'] : []), nts: true, label: '四邊形 ABCD 示意圖' });
  }
  var first = function (x) { return x[0]; };

  MG.unit({
    id: 'g8b11', pending: '待課本核對', e0: F,
    cards: [
      { t: '平行四邊形：兩組對邊都平行。對邊一樣長，對角一樣大。',
        ex: 'AB＝5 公分、BC＝8 公分，所以 CD＝5 公分、AD＝8 公分，周長是 (5＋8)×2＝<b>26 公分</b>。',
        why: '切一條對角線，兩個三角形剛好全等，對應的邊和角都一樣大。',
        svg: pic(only(para(5, 8, 62), 'ABCD'), null, { seg: ['ABCDA'], tick: [['AB', 1], ['CD', 1], ['BC', 2], ['AD', 2]], len: [['AB', '5'], ['BC', '8']] }) },
      { t: '相鄰的兩個角相加是 180 度。',
        ex: '∠B＝62 度，∠C＝180−62＝<b>118 度</b>；∠D 是 ∠B 的對角，也是 <b>62 度</b>。',
        why: '對邊平行，相鄰的兩個角就是同側內角，相加是 180 度。',
        svg: pic(only(para(5, 8, 62), 'ABCD'), null, { seg: ['ABCDA'], par: [['AB', 1], ['DC', 1]], ang: [['ABC', '62°'], ['BCD', '118°', 'b'], ['CDA', '62°']] }) },
      { t: '兩條對角線互相平分：交點是每一條的中點。',
        ex: 'AC＝12 公分，AO＝12÷2＝<b>6 公分</b>；BO＝4 公分，BD＝4×2＝<b>8 公分</b>。',
        why: '三角形 OAB 和 OCD 全等（兩組內錯角，加上 AB＝CD），所以 OA＝OC、OB＝OD。兩條對角線自己平分，長度不一定一樣。',
        svg: pic(diag(6, 4, 62), null, { seg: ['ABCDA', 'AC', 'BD'], tick: [['AO', 1], ['CO', 1], ['BO', 2], ['DO', 2]] }) },
      { t: '四種條件，有一種就能判斷是平行四邊形。',
        ex: '兩組對邊平行（定義）以外：① 兩組對邊一樣長 ② 兩組對角一樣大 ③ 對角線互相平分 ④ <b>同一組</b>對邊平行又一樣長。',
        why: '第 ④ 個要看清楚是同一組。一組平行、另一組一樣長，可能是等腰梯形。',
        svg: pic({ A: [2, 3], B: [0, 0], C: [8, 0], D: [6, 3] }, null, { seg: ['ABCDA'], par: [['AD', 1], ['BC', 1]], tick: [['AB', 1], ['CD', 1]], label: '等腰梯形，不是平行四邊形' }) },
      { t: '面積＝底×高。高要和底垂直，不是斜的那一邊。',
        ex: 'BC＝9 公分，BC 上的高 AE＝4 公分，斜邊 AB＝5 公分，面積是 9×4＝<b>36 平方公分</b>。',
        why: '把左邊的直角三角形剪下來搬到右邊，剛好拼成長 9、寬 4 的長方形。',
        svg: (function () { var p = para(5, 9, Math.asin(0.8) / RAD); p.E = G.foot(p.A, p.B, p.C); return pic(only(p, 'ABCDE'), null, { seg: ['ABCDA', 'AE-'], fill: ['ABE'], right: ['AEC'], len: [['AB', '5'], ['AE', '4'], ['AD', '9']] }); })() }
    ],
    learn: [
      { steps: 'A', title: '角平分線碰到平行線', k: ['bis'], frames: (function () {
        var p = para(5, 8, 64); p.E = G.at(p.A, p.D, 5 / 8); var q = only(p, 'ABCDE'), s = ['ABCDA', ['BE', 'r']];
        return [
          { t: 'AB＝5、BC＝8。BE 把 ∠B 分成一樣大的兩半，E 在 AD 上。要找 ED。', svg: pic(q, null, { seg: s, ang: [['ABE', ''], ['EBC', '']], len: [['AB', '5'], ['BC', '8'], ['ED', '？']] }) },
          { t: 'AD 和 BC 平行，∠AEB 和 ∠EBC 是內錯角，一樣大。', m: '∠AEB＝∠EBC', svg: pic(q, null, { seg: s, par: [['AE', 1], ['BC', 1]], ang: [['EBC', ''], ['AEB', '', 'b']] }) },
          { t: '∠EBC 又等於 ∠ABE，所以三角形 ABE 有兩個角一樣大，是等腰三角形。', m: '∠AEB＝∠ABE → AE＝AB＝5', svg: pic(q, null, { seg: s, fill: ['ABE'], ang: [['ABE', ''], ['AEB', '', 'b']], tick: [['AB', 1], ['AE', 1]] }) },
          { t: 'AD 和 BC 一樣是 8，扣掉 AE 就是 ED。', m: 'ED＝8−5＝3', svg: pic(q, null, { seg: s, len: [['AE', '5'], ['ED', '3']] }) }]; })() },
      { steps: 'B', title: '同一塊面積，兩組底和高', k: ['ar'], frames: (function () {
        var p = high([10, 6, 7.5, 8]), all = ['ABCDA'];
        return [
          { t: '這個平行四邊形，BC＝10，BC 上的高 AE＝6。', m: '面積＝10×6＝60', svg: pic(only(p, 'ABCDE'), null, { seg: all.concat(['AE-', ['BC', 'r']]), right: ['AEC'], len: [['AD', '10'], ['AE', '6']] }) },
          { t: '換 CD 當底，CD＝7.5。高要換成跟 CD 垂直的 AF。', svg: pic(only(p, 'ABCDF'), null, { seg: all.concat(['AF-', ['CD', 'r']]), right: ['AFC'], len: [['CD', '7.5'], ['AF', '？']] }) },
          { t: '圖形沒有變，面積還是 60。面積除以底，就是高。', m: 'AF＝60÷7.5＝8', svg: pic(only(p, 'ABCDF'), null, { seg: all.concat(['AF-', ['CD', 'r']]), right: ['AFC'], len: [['CD', '7.5'], ['AF', '8']] }) },
          { t: '底和高是一對的：底長，高就短；底短，高就長。不能拿這一邊的底去乘另一邊的高。' }]; })() }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'side', d: 1, n: 5, f: function (r, H, i) {
        var a = H.ri(r, 5, 16), b = H.ri(r, 5, 16), t = i % 3, P = 2 * (a + b), p = only(para(a, b, slant(r)), 'ABCD'); if (Math.abs(a - b) < 2 || Math.max(a, b) > 2.2 * Math.min(a, b) || (a === 7 && b === 11)) return null;
        if (!t) { var cd = r() < 0.5, x = cd ? a : b, y = cd ? b : a, n = cd ? 'CD' : 'AD', m = cd ? 'AB' : 'BC';
          return H.Q('平行四邊形 ABCD 中，AB＝' + a + ' 公分，BC＝' + b + ' 公分。' + n + ' 是幾公分？', '平行四邊形的對邊一樣長。' + n + ' 的對邊是 ' + m + '，所以 ' + n + '＝<b>' + x + '</b> 公分。',
            cm(x, [[y, n + ' 的對邊是 ' + m + '，不是另一條鄰邊。', F], [a + b, '對邊一樣長，不用相加。', 'read']]), { t: t, a: a, b: b, n: n }, { svg: pic(p, r, { seg: ['ABCDA'], len: [['AB', String(a)], ['BC', String(b)], [n, '？']] }) }); }
        if (t === 1) return H.Q('平行四邊形 ABCD 的周長是 ' + P + ' 公分，AB＝' + a + ' 公分。BC 是幾公分？', '對邊一樣長，AB＋BC 是周長的一半：' + P + '÷2＝' + P / 2 + '。BC＝' + P / 2 + '−' + a + '＝<b>' + b + '</b> 公分。',
          cm(b, [[P - 2 * a, '這是 BC 和 AD 兩條加起來，還要除以 2。', F], [P - a, '周長有四條邊，不是只有兩條。', F], [P / 2, '這是 AB＋BC，還要扣掉 AB。', 'read']]), { t: t, P: P, a: a }, { svg: pic(p, r, { seg: ['ABCDA'], len: [['AB', String(a)], ['BC', '？']] }) });
        return H.Q('平行四邊形 ABCD 中，AB＝' + a + ' 公分，AD＝' + b + ' 公分。周長是幾公分？', '對邊一樣長，所以 ' + a + ' 和 ' + b + ' 各有兩條：(' + a + '＋' + b + ')×2＝<b>' + P + '</b> 公分。',
          cm(P, [[a + b, '四條邊都要算，' + a + ' 和 ' + b + ' 各有兩條。', F], [2 * a + b, 'AD 的對邊 BC 也是 ' + b + ' 公分，漏了一條。', F]]), { t: t, a: a, b: b }, { svg: pic(p, r, { seg: ['ABCDA'], len: [['AB', String(a)], ['AD', String(b)]] }) });
      } },
      { k: 'ang', d: 1, n: 5, f: function (r, H, i) {
        var x = H.ri(r, 46, 134), t = i % 3, w = 180 - x, p = only(para(H.ri(r, 5, 6), H.ri(r, 7, 9), w), 'ABCD'); if (Math.abs(x - 90) < 8 || [60, 120, 65, 115, 70, 110].indexOf(x) >= 0) return null;
        if (!t) return H.Q('平行四邊形 ABCD 中，∠A＝' + x + ' 度。∠C 是幾度？', '∠A 和 ∠C 是對角，平行四邊形的對角一樣大，∠C＝<b>' + x + '</b> 度。',
          deg(x, [[w, '相加 180 度的是相鄰的角，∠C 是對角。', F]]), { t: t, x: x }, { svg: pic(p, r, { seg: ['ABCDA'], ang: [['DAB', x + '°'], ['BCD', '？', 'b']] }) });
        if (t === 1) return H.Q('平行四邊形 ABCD 中，∠A＝' + x + ' 度。∠B 是幾度？', 'AD 和 BC 平行，∠A 和 ∠B 是同側內角，相加是 180 度：180−' + x + '＝<b>' + w + '</b> 度。',
          deg(w, [[x, '一樣大的是對角 ∠C，∠B 是相鄰的角。', F], [360 - x, '相鄰的兩個角相加是 180 度，不是 360 度。', 'parang']]), { t: t, x: x }, { svg: pic(p, r, { seg: ['ABCDA'], ang: [['DAB', x + '°'], ['ABC', '？', 'b']] }) });
        return H.Q('平行四邊形 ABCD 中，∠A＋∠C＝' + 2 * x + ' 度。∠B 是幾度？', '∠A 和 ∠C 是對角，一樣大，∠A＝' + 2 * x + '÷2＝' + x + ' 度。∠B 和 ∠A 相鄰，∠B＝180−' + x + '＝<b>' + w + '</b> 度。',
          deg(w, [[x, '這是 ∠A，題目問相鄰的 ∠B。', 'read'], [360 - 2 * x, '這是 ∠B＋∠D，還要除以 2。', F]]), { t: t, x: x }, { svg: pic(p, r, { seg: ['ABCDA'], ang: [['DAB', ''], ['BCD', ''], ['ABC', '？', 'b']] }) });
      } },
      { k: 'dia', d: 1, n: 5, f: function (r, H, i) {
        var p = H.ri(r, 5, 14), q = H.ri(r, 5, 14), t = i % 3, z = diag(p, q, slant(r)), S = 2 * (p + q), seg = ['ABCDA', 'AC', 'BD'], h = '平行四邊形 ABCD 的對角線 AC、BD 交於 O。'; if (Math.abs(p - q) < 2 || Math.max(p, q) > 2 * Math.min(p, q)) return null;
        if (!t) return H.Q(h + 'AC＝' + 2 * p + ' 公分，BD＝' + 2 * q + ' 公分。AO 是幾公分？', '對角線互相平分，O 是 AC 的中點：AO＝' + 2 * p + '÷2＝<b>' + p + '</b> 公分。',
          cm(p, [[2 * p, '這是整條 AC，AO 只有一半。', F], [q, '這是 BD 的一半，AO 在 AC 上。', 'read'], [p + q, '兩條對角線各自平分，不用相加。', F]]), { t: t, p: p, q: q }, { svg: pic(z, r, { seg: seg, len: [['AO', '？']] }) });
        if (t === 1) return H.Q(h + 'AO＝' + p + ' 公分，BO＝' + q + ' 公分。BD 是幾公分？', '對角線互相平分，O 是 BD 的中點，DO＝BO：BD＝' + q + '×2＝<b>' + 2 * q + '</b> 公分。',
          cm(2 * q, [[q, '這是 BO，BD 還有另一半 DO。', F], [2 * p, '這是 AC。兩條對角線不一定一樣長。', F], [p + q, 'AO 和 BO 不在同一條對角線上。', 'read']]), { t: t, p: p, q: q }, { svg: pic(z, r, { seg: seg, len: [['AO', String(p)], ['BO', String(q)]] }) });
        return H.Q(h + 'AC＋BD＝' + S + ' 公分，AO＝' + p + ' 公分。BO 是幾公分？', '對角線互相平分，AC＝' + p + '×2＝' + 2 * p + '，BD＝' + S + '−' + 2 * p + '＝' + 2 * q + '，BO 是一半：<b>' + q + '</b> 公分。',
          cm(q, [[2 * q, '這是整條 BD，BO 只有一半。', F], [S - p, '要先把 AO 乘 2，才是整條 AC。', F], [p, 'AO＝CO，但是 AO 和 BO 不一定一樣長。', F]]), { t: t, p: p, S: S }, { svg: pic(z, r, { seg: seg, len: [['AO', String(p)], ['BO', '？']] }) });
      } },
      { k: 'tf', d: 1, n: 4, f: function (r, H, i) {
        var S = [
          ['邊', ['AB＝CD', 'AD＝BC'], ['AB＝BC', 'AD＝CD', 'AB＝AD', 'BC＝CD'], '對邊一樣長，鄰邊不一定'],
          ['角', ['∠A＝∠C', '∠B＝∠D'], ['∠A＝∠B', '∠C＝∠D', '∠B＝∠C', '∠A＋∠C＝180 度'], '對角一樣大，相鄰的角相加 180 度'],
          ['對角線', ['AO＝CO', 'BO＝DO'], ['AO＝BO', 'AC＝BD', 'CO＝DO', 'AC 垂直 BD'], '對角線互相平分，但不一定一樣長，也不一定垂直'],
          ['角', ['∠A＋∠B＝180 度', '∠B＋∠C＝180 度', '∠A＋∠D＝180 度'], ['∠A＋∠C＝180 度', '∠B＋∠D＝180 度', '∠A＝∠D', '∠B＝∠C'], '相鄰的角相加 180 度，對角一樣大']][i], ok = H.pick(r, S[1]), big = i === 2;
        var z = para(H.ri(r, 5, 6), H.ri(r, 8, 9), slant(r));
        return H.Q('四邊形 ABCD 是平行四邊形' + (big ? '，對角線交於 O' : '') + '。下面關於' + S[0] + '的說法，哪一個一定對？', '平行四邊形的' + S[3] + '。所以一定對的是 <b>' + ok + '</b>。',
          H.mce(ok, H.shuffle(S[2], r).map(function (x) { return [x, F]; }), String), {}, { svg: pic(big ? z : only(z, 'ABCD'), r, { seg: ['ABCDA'].concat(big ? ['AC', 'BD'] : []) }) });
      } },
      // ---------- d2 ----------
      { k: 'xx', d: 2, n: 5, f: function (r, H, i) {
        var t = i % 3, c = H.ri(r, 2, 4), e = H.pick(r, [-1, 1]) * H.ri(r, 1, 7), f = H.ri(r, 2, 4), g = H.pick(r, [-1, 1]) * H.ri(r, 1, 7), x, y, L, M, X, Y, z;
        if (t === 2) {
          c = H.ri(r, 2, 5); x = H.ri(r, 12, 40); e = H.pick(r, [-1, 1]) * H.ri(r, 2, 15); L = c * x + e; if (L < 46 || L > 134 || Math.abs(L - 90) < 8 || L === 60 || L === 120) return null;
          return H.Q('平行四邊形 ABCD 中，∠A＝(' + T(c, 'x', e) + ') 度，∠C＝' + L + ' 度，∠B＝y 度。x、y 各是多少？', '對角一樣大：' + T(c, 'x', e) + '＝' + L + '，x＝<b>' + x + '</b>。∠B 和 ∠C 相鄰，相加 180 度：y＝180−' + L + '＝<b>' + (180 - L) + '</b>。',
            xy(x, 180 - L, [[H.tup(x, L), '∠B 是相鄰的角，要用 180 度去減。', F], [H.tup(H.R(180 - L - e, c), 180 - L), '∠A 和 ∠C 是對角，要相等，不是相加 180 度。', F]]), { t: t, c: c, e: e, L: L },
            { svg: pic(only(para(5.5, 8, 180 - L), 'ABCD'), r, { seg: ['ABCDA'], ang: [['DAB', ''], ['BCD', L + '°'], ['ABC', 'y°', 'b']] }) });
        }
        x = H.ri(r, 3, 9); y = H.ri(r, 3, 9); L = c * x + e; M = f * y + g; if (x === y || L < 6 || M < 6 || Math.abs(L - M) < 2 || Math.max(L, M) > 2 * Math.min(L, M)) return null; X = T(c, 'x', e); Y = T(f, 'y', g);
        if (!t) return H.Q('平行四邊形 ABCD 中，AB＝' + X + '，CD＝' + L + '，BC＝' + M + '，AD＝' + Y + '。x、y 各是多少？', '對邊一樣長。AB＝CD：' + X + '＝' + L + '，x＝<b>' + x + '</b>。AD＝BC：' + Y + '＝' + M + '，y＝<b>' + y + '</b>。',
          xy(x, y, [[H.tup(H.R(M - e, c), H.R(L - g, f)), '相等的是對邊：AB 對 CD，AD 對 BC。', F], [H.tup(H.R(L + e, c), H.R(M + g, f)), '移項的時候要變號。', 'eqmov']]), { t: t, c: c, e: e, f: f, g: g, L: L, M: M },
          { svg: pic(only(para(L, M, slant(r)), 'ABCD'), r, { seg: ['ABCDA'], len: [['AB', X], ['CD', String(L)], ['BC', String(M)], ['AD', Y]] }) });
        z = diag(L, M, slant(r));
        return H.Q('平行四邊形 ABCD 的對角線交於 O。AO＝' + X + '，AC＝' + 2 * L + '，BO＝' + M + '，DO＝' + Y + '。x、y 各是多少？', '對角線互相平分。AO＝' + 2 * L + '÷2＝' + L + '：' + X + '＝' + L + '，x＝<b>' + x + '</b>。DO＝BO：' + Y + '＝' + M + '，y＝<b>' + y + '</b>。',
          xy(x, y, [[H.tup(H.R(2 * L - e, c), y), 'AO 只有 AC 的一半，' + 2 * L + ' 要先除以 2。', F], [H.tup(H.R(M - e, c), H.R(L - g, f)), 'AO 和 BO 不一定一樣長，要跟同一條對角線的另一半比。', F]]), { t: t, c: c, e: e, f: f, g: g, L: L, M: M },
          { svg: pic(z, r, { seg: ['ABCDA', 'AC', 'BD'], len: [['AO', X], ['BO', String(M)], ['DO', Y]] }) });
      } },
      { k: 'per', d: 2, n: 4, f: function (r, H, i) {
        var t = i % 3, a = H.ri(r, 7, 16), b = H.ri(r, 7, 18), m, k, z;
        if (!t) { if (b - a < 2 || b > 2 * a - 1) return null; z = para(a, b, slant(r));
          return H.Q('平行四邊形 ABCD 的對角線交於 O，AB＝' + a + ' 公分，BC＝' + b + ' 公分。三角形 OBC 的周長比三角形 OAB 多幾公分？', 'OB 是共用的，OC＝OA（對角線互相平分），所以兩個周長只差在 BC 和 AB：' + b + '−' + a + '＝<b>' + (b - a) + '</b> 公分。',
            cm(b - a, [[b, 'OAB 裡也有一條 AB，要用減的。', 'read'], [2 * (b - a), '每個三角形只有一條平行四邊形的邊，不用乘 2。', F]]), { t: t, a: a, b: b, O: Math.round(G.ang(z.A, z.B, z.C)) }, { svg: pic(z, r, { seg: ['ABCDA', 'AC', 'BD'], fill: ['OAB', 'OBC'], len: [['AB', String(a)], ['BC', String(b)]] }) }); }
        m = H.ri(r, 7, 20); k = (a * a + b * b - m * m) / (2 * a * b); if (Math.abs(k) < 0.2 || Math.abs(k) > 0.65 || a === b || Math.max(a, b) > 2 * Math.min(a, b)) return null; k = Math.acos(k) / RAD;
        if (t === 1) return H.Q('平行四邊形 ABCD 的對角線交於 O，AC＝' + 2 * a + ' 公分，BD＝' + 2 * b + ' 公分，AB＝' + m + ' 公分。三角形 OAB 的周長是幾公分？', '對角線互相平分，OA＝' + 2 * a + '÷2＝' + a + '，OB＝' + 2 * b + '÷2＝' + b + '。周長＝' + a + '＋' + b + '＋' + m + '＝<b>' + (a + b + m) + '</b> 公分。',
          cm(a + b + m, [[2 * a + 2 * b + m, 'OA、OB 只有對角線的一半，要先除以 2。', F], [a + b, '周長有三條邊，還要加上 AB。', 'read']]), { t: t, a: a, b: b, m: m }, { svg: pic(diag(a, b, k), r, { seg: ['ABCDA', 'AC', 'BD'], fill: ['OAB'], len: [['AB', String(m)]] }) });
        var P = 2 * (a + b), Q = a + b + m;
        return H.Q('平行四邊形 ABCD 的周長是 ' + P + ' 公分，三角形 ABC 的周長是 ' + Q + ' 公分。對角線 AC 是幾公分？', '對邊一樣長，AB＋BC 是 ' + P + ' 的一半＝' + P / 2 + '。三角形 ABC 的周長是 AB＋BC＋AC，所以 AC＝' + Q + '−' + P / 2 + '＝<b>' + m + '</b> 公分。',
          cm(m, [[Math.abs(P - Q), '三角形 ABC 只用到 AB 和 BC，要減的是周長的一半。', F], [P / 2, '這是 AB＋BC，還沒算到 AC。', 'read']]), { t: t, P: P, Q: Q }, { svg: pic(only(para(a, b, k), 'ABCD'), r, { seg: ['ABCDA', ['AC', 'r']], fill: ['ABC'], len: [['AC', '？']] }) });
      } },
      { k: 'ar', d: 2, n: 5, f: function (r, H, i) {
        // 底的長度標在一樣長的對邊，不跟垂足 E、F 擠在一起
        var t = i % 3, w = H.pick(r, HB.filter(function (x, j) { return j % 5 === i; })), b = w[0], h = w[1], c = w[2], k = w[3], z = high(w), S = b * h, seg = ['ABCDA', 'AE-'];
        if (!t) return H.Q('平行四邊形 ABCD 中，AE 垂直 BC 於 E。BC＝' + b + ' 公分，AE＝' + h + ' 公分，AB＝' + c + ' 公分。面積是幾平方公分？', '底是 BC，和它垂直的 AE 才是高：' + b + '×' + h + '＝<b>' + S + '</b> 平方公分。AB 是斜的，用不到。',
          H.num(S, { suf: '平方公分', err: [[b * c, 'AB 是斜的，不是高。高要和底垂直。', F], [S / 2, '三角形才要除以 2，平行四邊形不用。', F]] }), { t: t, b: b, h: h, c: c }, { svg: pic(only(z, 'ABCDE'), r, { seg: seg, right: ['AEC'], len: [['AD', String(b)], ['AE', String(h)], ['AB', String(c)]] }) });
        if (t === 1) return H.Q('平行四邊形 ABCD 中，AE 垂直 BC 於 E，AF 垂直 CD 於 F。BC＝' + b + ' 公分，AE＝' + h + ' 公分，CD＝' + c + ' 公分。AF 是幾公分？', '同一塊面積，換底也要換高。面積＝' + b + '×' + h + '＝' + S + '，用 CD 當底：AF＝' + S + '÷' + c + '＝<b>' + k + '</b> 公分。',
          cm(k, [[h, '底不一樣長，高也會不一樣。', F], [H.R(c * h, b), 'AE 是 BC 上的高，' + h + ' 要和 ' + b + ' 相乘。', F], [H.R(k * 2, 1), '這裡不是三角形，面積不用乘 2。', F]]), { t: t, b: b, h: h, c: c }, { svg: pic(only(z, 'ABCDEF'), r, { seg: seg.concat(['AF-']), right: ['AEC', 'AFC'], len: [['AD', String(b)], ['AE', String(h)], ['AB', String(c)], ['AF', '？']] }) });
        return H.Q('平行四邊形 ABCD 的面積是 ' + S + ' 平方公分，BC＝' + b + ' 公分，AB＝' + c + ' 公分，AE 垂直 BC 於 E。AE 是幾公分？', 'AE 和 BC 垂直，是 BC 上的高。面積＝BC×AE，所以 AE＝' + S + '÷' + b + '＝<b>' + h + '</b> 公分。',
          cm(h, [[k, 'AE 不垂直 AB，底要用 BC。', F], [2 * h, '這是平行四邊形，不是三角形，面積不用乘 2。', F]]), { t: t, b: b, S: S, c: c }, { svg: pic(only(z, 'ABCDE'), r, { seg: seg, right: ['AEC'], len: [['AD', String(b)], ['AB', String(c)], ['AE', '？']] }) });
      } },
      { k: 'jud', d: 2, n: 5, f: function (r, H, i) {
        var E = function (x) { return [x, F]; }, a, w, p, q, m;
        if (i === 0) { a = H.pick(r, YES); w = H.shuffle(NO, r).slice(0, 4);
          return H.Q('四邊形 ABCD 的對角線交於 O。符合哪一個條件，就一定是平行四邊形？（圖只是示意圖，不是真正的形狀）', '<b>' + a[0] + '</b>：' + a[1] + '，一定是平行四邊形。其他三個，等腰梯形或像風箏的形狀也做得到。', H.mce(a[0], w.map(first).map(E), String), { m: 'yes' }, { svg: loose(r, 1) }); }
        if (i === 1) { a = H.pick(r, NO); w = H.shuffle(YES, r);
          return H.Q('四邊形 ABCD 的對角線交於 O。符合哪一個條件，還「不一定」是平行四邊形？（圖只是示意圖，不是真正的形狀）', '<b>' + a[0] + '</b>：' + a[1] + '，所以不一定是平行四邊形。其他三個條件都可以判斷。', H.mce(a[0], w.map(first).map(E), String), { m: 'no' }, { svg: loose(r, 1) }); }
        if (i === 2) { a = H.pick(r, [['AB＝CD', '同一組對邊平行又一樣長'], ['AD 平行 BC', '兩組對邊都平行'], ['∠A＝∠C', '這兩個角都跟 ∠D 相加 180 度，所以 AD 也會平行 BC']]);
          return H.Q('四邊形 ABCD 中，AB 平行 CD。再加上哪一個條件，就一定是平行四邊形？（圖只是示意圖，不是真正的形狀）', '加上 <b>' + a[0] + '</b>：' + a[1] + '，一定是平行四邊形。其他的條件，梯形也做得到。', H.mce(a[0], [['AD＝BC', F], ['AC 和 BD 一樣長', F], ['∠A＝∠D', F]], String), { m: 'yes', plus: 'AB 平行 CD' }, { svg: pic({ A: [0, 0], B: [6 + r(), 0], C: [5 - r(), 3], D: [1 + r(), 3] }, r, { seg: ['ABCDA'], par: [['AB', 1], ['DC', 1]], nts: true, label: 'AB 平行 CD 的四邊形示意圖' }) }); }
        if (i === 3) { p = H.ri(r, 2, 7); q = H.ri(r, 2, 9); if (p >= q || H.gcd(p, q) > 1) return null; m = [p, q].concat([p, q]);
          return H.Q('四邊形 ABCD 的四個角 ∠A：∠B：∠C：∠D 是哪一個比，就一定是平行四邊形？（圖只是示意圖，不是真正的形狀）', '平行四邊形的對角一樣大：∠A＝∠C、∠B＝∠D，所以第 1、3 個數要一樣，第 2、4 個數也要一樣，是 <b>' + m.join('：') + '</b>。', H.mce(m.join('：'), [[[p, p, q, q].join('：'), F], [[p, q, q, p].join('：'), F], [[p, q, p, q + 1].join('：'), F]], String), { m: 'ratio' }, { svg: loose(r, 0) }); }
        p = H.ri(r, 4, 12); q = H.ri(r, 4, 12); if (Math.abs(p - q) < 2) return null; m = function (a, b, c, d) { return 'AO＝' + a + '，BO＝' + b + '，CO＝' + c + '，DO＝' + d; };
        return H.Q('四邊形 ABCD 的對角線交於 O。量出來是哪一組長度，就一定是平行四邊形？（圖只是示意圖，不是真正的形狀）', '對角線要互相平分：AO＝CO、BO＝DO。只有 <b>' + m(p, q, p, q) + '</b> 符合。', H.mce(m(p, q, p, q), [[m(p, p, q, q), F], [m(p, q, q, p), F], [m(p, q, p, q + 1), F]], String), { m: 'half' }, { svg: loose(r, 1) });
      } },
      // ---------- d3 ----------
      { k: 'bis', d: 3, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 6, 15), b = H.ri(r, 9, 24), x, z = para(a, b, slant(r)), s = ['ABCDA', ['BE', 'r']], half = [['ABE', ''], ['EBC', '']]; z.E = G.at(z.A, z.D, a / b); var h = '平行四邊形 ABCD 中，BE 平分 ∠ABC，E 在 AD 上。';
        if (i === 3) { x = 2 * H.ri(r, 24, 66); if (Math.abs(x - 90) < 8 || x === 60 || x === 120) return null; z = para(5, 8, 180 - x); z.E = G.at(z.A, z.D, 5 / 8);
          return H.Q(h + '∠A＝' + x + ' 度。∠BED 是幾度？', '∠ABC＝180−' + x + '＝' + (180 - x) + ' 度，平分後 ∠EBC＝' + (90 - x / 2) + ' 度。AD 平行 BC，∠BED 和 ∠EBC 是同側內角：180−' + (90 - x / 2) + '＝<b>' + (90 + x / 2) + '</b> 度。',
            deg(90 + x / 2, [[90 - x / 2, '這是 ∠AEB，∠BED 在它旁邊，相加 180 度。', 'parang'], [x, '∠ABC 要先平分，用的是一半。', 'read'], [180 - x, '這是 ∠ABC，還沒用到角平分線。', F]]), { t: 3, x: x }, { svg: pic(only(z, 'ABCDE'), r, { seg: s, ang: [['DAB', x + '°'], ['BED', '？', 'b']] }) }); }
        if (b - a < 3 || b === 2 * a || b > 2.2 * a) return null;
        if (!i) return H.Q(h + 'AB＝' + a + ' 公分，BC＝' + b + ' 公分。ED 是幾公分？', 'AD 平行 BC，∠AEB＝∠EBC＝∠ABE，所以 AE＝AB＝' + a + '。AD＝BC＝' + b + '，ED＝' + b + '−' + a + '＝<b>' + (b - a) + '</b> 公分。',
          cm(b - a, [[a, '這是 AE，題目問 ED。', 'read'], [b / 2, 'BE 平分的是角，E 不一定是 AD 的中點。', F]]), { t: 0, a: a, b: b, B: G.ang(z.A, z.B, z.C) }, { svg: pic(only(z, 'ABCDE'), r, { seg: s, ang: half, len: [['AB', String(a)], ['BC', String(b)], ['ED', '？']] }) });
        if (i === 1) return H.Q(h + 'AB＝' + a + ' 公分，ED＝' + (b - a) + ' 公分。平行四邊形 ABCD 的周長是幾公分？', 'AD 平行 BC，∠AEB＝∠EBC＝∠ABE，所以 AE＝AB＝' + a + '，AD＝' + a + '＋' + (b - a) + '＝' + b + '。周長＝(' + a + '＋' + b + ')×2＝<b>' + 2 * (a + b) + '</b> 公分。',
          cm(2 * (a + b), [[2 * b, 'ED 只是 AD 的一部分，還要加上 AE。', 'read'], [a + b, '這是 AB＋AD，周長要再乘 2。', F]]), { t: 1, a: a, e: b - a }, { svg: pic(only(z, 'ABCDE'), r, { seg: s, ang: half, len: [['AB', String(a)], ['ED', String(b - a)]] }) });
        if (b > 1.75 * a || b < 1.25 * a) return null; z.F = G.at(z.D, z.A, a / b);
        return H.Q('平行四邊形 ABCD 中，BE 平分 ∠ABC，CF 平分 ∠BCD，E、F 都在 AD 上。AB＝' + a + ' 公分，BC＝' + b + ' 公分。EF 是幾公分？', '角平分線加平行線，得到 AE＝AB＝' + a + '，DF＝DC＝' + a + '。兩段加起來比 AD 多出來的，就是重疊的 EF：' + a + '＋' + a + '−' + b + '＝<b>' + (2 * a - b) + '</b> 公分。',
          cm(2 * a - b, [[b - a, '這是 ED 的長，不是 EF。', 'read'], [a, 'AE 是 ' + a + '，EF 只是其中一段。', 'read']]), { t: 2, a: a, b: b, B: G.ang(z.A, z.B, z.C) }, { svg: pic(only(z, 'ABCDEF'), r, { seg: s.concat([['CF', 'b']]), len: [['AB', String(a)], ['BC', String(b)]] }) });
      } },
      { k: 'coor', d: 3, n: 3, f: function (r, H, i) {
        var c = function () { return H.pick(r, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); }, A = [c(), c()], B = [c(), c()], C = [c(), c()], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], p = function (P) { return '(' + H.fmt(P[0]) + ', ' + H.fmt(P[1]) + ')'; }, s = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]));
        var M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], L = [A, B, C, D], far = L.every(function (P, j) { return Math.abs(P[0]) <= 5 && Math.abs(P[1]) <= 5 && L.slice(0, j).concat(i === 2 ? [M] : []).every(function (Q) { return G.dist(P, Q) > 1.9; }); }); if (s < 12 || !far) return null;
        var go = function (P, Q) { var x = Q[0] - P[0], y = Q[1] - P[1]; return [x ? '往' + (x > 0 ? '右' : '左') + ' ' + Math.abs(x) + ' 格' : '', y ? '往' + (y > 0 ? '上' : '下') + ' ' + Math.abs(y) + ' 格' : ''].filter(Boolean).join('、'); };
        if (i === 2) { if (Math.floor(M[0]) !== M[0] || Math.floor(M[1]) !== M[1] || !M[0] || !M[1]) return null;
          return H.Q('平行四邊形 ABCD 的對角線交於 M。A' + p(A) + '、B' + p(B) + '、M' + p(M) + '。C 的坐標是什麼？', '對角線互相平分，M 是 AC 的中點。從 A 到 M 是' + go(A, M) + '，從 M 再走一樣的路就到 C：<b>' + p(C) + '</b>。',
            H.nums(C, ['x', 'y'], { form: 'pt', neg: true, err: [[H.tup(D[0], D[1]), '這是 B 的對角 D，題目問的是 C。', 'read'], [H.tup(M[0] - A[0], M[1] - A[1]), '這是走了幾格，要從 M 開始走才是 C。', F]] }), { A: A, M: M }, { svg: H.plane({ rg: 6, cs: 22, pts: [A.concat('A'), B.concat('B'), M.concat('M')], label: 'A、B、M 三點' }) }); }
        return H.Q('平行四邊形 ABCD 的三個頂點是 A' + p(A) + '、B' + p(B) + '、C' + p(C) + '。D 的坐標是什麼？', '照 A、B、C、D 的順序繞一圈，BA 和 CD 平行又一樣長。從 B 到 A 是' + go(B, A) + '，從 C 走一樣的路就到 D：<b>' + p(D) + '</b>。',
          H.nums(D, ['x', 'y'], { form: 'pt', neg: true, err: [[H.tup(A[0] + B[0] - C[0], A[1] + B[1] - C[1]), '這樣順序會變成 A、D、B、C，D 要接在 C 後面。', F], [H.tup(B[0] + C[0] - A[0], B[1] + C[1] - A[1]), '方向走反了。從 B 到 A，就要從 C 到 D。', F]] }), { A: A, B: B, C: C }, { svg: H.plane({ rg: 6, cs: 22, pts: [A.concat('A'), B.concat('B'), C.concat('C')], label: 'A、B、C 三點' }) });
      } },
      { k: 'cut', d: 3, n: 3, f: function (r, H, i) {
        var z = para(6, 8, slant(r)), sh = function (x) { return H.fmt(x, 'dec') + ' 平方公分'; }, S, a, b, c, h;
        if (!i) { h = H.ri(r, 24, 50); a = H.ri(r, 7, h - 7); b = H.ri(r, 7, h - 7); c = h - a; if ([a, c, h - b].indexOf(b) >= 0 || a === c || Math.min(a, c) / h < 0.28 || Math.min(b, h - b) / h < 0.28) return null;
          z.P = [z.B[0] + (z.C[0] - z.B[0]) * a / h + (z.A[0] - z.B[0]) * b / h, z.B[1] + (z.C[1] - z.B[1]) * a / h + (z.A[1] - z.B[1]) * b / h];
          return H.Q('P 是平行四邊形 ABCD 裡面的一點。三角形 PAB、PBC、PCD 的面積分別是 ' + a + '、' + b + '、' + c + ' 平方公分。三角形 PDA 的面積是多少？', 'PAB 和 PCD 的底 AB、CD 一樣長，兩個高相加就是整個的高，所以合起來是全部的一半。另外兩塊也是一半：' + a + '＋' + c + '−' + b + '＝<b>' + (h - b) + '</b> 平方公分。',
            H.mce(h - b, [[b, F], [a + b + c, F], [a, F], [c, F], [h, F]], sh), { a: a, b: b, c: c }, { svg: pic(only(z, 'ABCDP'), r, { seg: ['ABCDA', 'AP', 'BP', 'CP', 'DP'], fill: ['PAB', 'PBC', 'PCD'] }) }); }
        if (i === 1) { S = 16 * H.ri(r, 3, 9); z.E = G.at(z.B, z.C, 0.5);
          return H.Q('平行四邊形 ABCD 的面積是 ' + S + ' 平方公分，對角線交於 O，E 是 BC 的中點。塗色的三角形 OBE 面積是多少？', '三角形 ABC 是全部的一半。O 是 AC 的中點，OBC 又是它的一半：' + S + '÷4＝' + S / 4 + '。E 是 BC 的中點，再切一半：<b>' + S / 8 + '</b> 平方公分。',
            H.mce(S / 8, [[S / 4, F], [S / 2, F], [S / 16, 'calc'], [S * 3 / 8, 'calc']], sh), { S: S }, { svg: pic(z, r, { seg: ['ABCDA', 'AC', 'BD', 'OE'], fill: ['OBE'] }) }); }
        S = 2 * H.ri(r, 25, 60); a = H.ri(r, 8, S / 2 - 8); if (Math.abs(a - S / 4) < 3 || a / S < 0.13 || a / S > 0.37) return null; z.E = G.at(z.A, z.D, 2 * a / S);
        return H.Q('平行四邊形 ABCD 的面積是 ' + S + ' 平方公分，E 在 AD 上，三角形 ABE 的面積是 ' + a + ' 平方公分。三角形 CDE 的面積是多少？', '三角形 EBC 和平行四邊形同底等高，是一半：' + S / 2 + '。剩下的一半分給 ABE 和 CDE，所以 CDE＝' + S / 2 + '−' + a + '＝<b>' + (S / 2 - a) + '</b> 平方公分。',
          H.mce(S / 2 - a, [[S - a, F], [a, F], [S / 2, F], [S / 4, F]], sh), { S: S, a: a }, { svg: pic(only(z, 'ABCDE'), r, { seg: ['ABCDA', 'BE', 'CE'], fill: ['ABE', 'CDE'] }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wGate', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 48, 80), y = x + H.ri(r, 12, 40), a = H.ri(r, 18, 30), b = H.ri(r, 32, 45); if (Math.abs(y - 90) < 8 || x + y === 180 || x === 60 || y === 120) return null;
        if (i) return H.Q('伸縮門的每一格都是平行四邊形 ABCD，用鐵條做成。AB＝' + a + ' 公分，BC＝' + b + ' 公分。門拉開以後，角度變了，鐵條沒有變。做一格要用多少公分的鐵條？', '不管怎麼拉，對邊都一樣長，' + a + ' 和 ' + b + ' 各有兩條：(' + a + '＋' + b + ')×2＝<b>' + 2 * (a + b) + '</b> 公分。',
          cm(2 * (a + b), [[a + b, '一格有四條邊，' + a + ' 和 ' + b + ' 各有兩條。', F], [a * b, '鐵條的長度是周長，用加的。', 'setup']]), { i: i, a: a, b: b }, { svg: pic(only(para(a, b, y), 'ABCD'), null, { seg: ['ABCDA'], len: [['AB', String(a)], ['BC', String(b)]], label: '伸縮門的一格' }) });
        return H.Q('伸縮門的每一格都是平行四邊形 ABCD。門還沒拉開的時候 ∠B＝' + x + ' 度，拉開以後 ∠B 變成 ' + y + ' 度。這時候 ∠C 是幾度？', '拉開以後還是平行四邊形，相鄰的兩個角相加是 180 度：180−' + y + '＝<b>' + (180 - y) + '</b> 度。',
          deg(180 - y, [[y, '∠C 和 ∠B 相鄰，不是對角。', F], [180 - x, '這是還沒拉開的 ∠C，要用拉開以後的 ' + y + ' 度。', 'read']]), { i: i, y: y }, { svg: pic(only(para(a, b, y), 'ABCD'), null, { seg: ['ABCDA'], ang: [['ABC', y + '°'], ['BCD', '？', 'b']], label: '伸縮門的一格' }) });
      } },
      { k: 'wTable', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 38, 62), y = H.ri(r, 38, 62), z = {}, o, w = H.ri(r, 45, 70), e = H.ri(r, 8, 16), h = '摺疊桌的兩支桌腳 AC、BD，中點用螺絲鎖在 O。A、D 接在桌面下，B、C 踩在地上。'; if (Math.abs(x - y) < 6 || x + y === 90) return null;
        o = G.asa(x, 60, y); z = { B: o.B, C: o.C, O: o.A }; z.A = [2 * z.O[0] - 60, 2 * z.O[1]]; z.D = [2 * z.O[0], 2 * z.O[1]];
        if (!i) return H.Q(h + '∠OBC＝' + x + ' 度，∠OCB＝' + y + ' 度。桌腳 AC 和桌面的夾角 ∠OAD 是幾度？', '對角線互相平分，ABCD 是平行四邊形，桌面 AD 平行地面 BC。∠OAD 和 ∠OCB 是內錯角，一樣大：<b>' + y + '</b> 度。',
          deg(y, [[x, '∠OBC 的內錯角是 ∠ODA，不是 ∠OAD。', 'parang'], [180 - y, '內錯角一樣大，不是相加 180 度。', 'parang']]), { i: i, x: x, y: y }, { svg: pic(z, null, { seg: ['AC', 'BD', ['AD', 'b'], 'BC-'], ang: [['OBC', x + '°'], ['OCB', y + '°'], ['OAD', '？', 'b']], label: '摺疊桌的側面' }) });
        o = G.asa(52, w, 52); z = { B: o.B, C: o.C, O: o.A, A: [0, 2 * o.A[1]], D: [w, 2 * o.A[1]], p: [-e, 2 * o.A[1]], q: [w + e, 2 * o.A[1]] };
        return H.Q(h + '兩支桌腳踩地的距離 BC 是 ' + w + ' 公分，桌面的左右兩端都比 A、D 多出 ' + e + ' 公分。桌面全長是幾公分？', '對角線互相平分，ABCD 是平行四邊形，AD＝BC＝' + w + '。兩端各多 ' + e + '：' + w + '＋' + e + '×2＝<b>' + (w + 2 * e) + '</b> 公分。',
          cm(w + 2 * e, [[w + e, '左右兩端都有多出來，要加兩次。', 'read'], [w, '這是 AD，桌面還要加上多出來的兩端。', 'read'], [w - 2 * e, '桌面比 AD 長，要用加的。', 'setup']]), { i: i, w: w, e: e }, { svg: pic(z, null, { seg: ['AC', 'BD', ['pq', 'b'], 'BC-'], len: [['BC', String(w)], ['pA', String(e)], ['Dq', String(e)]], label: '摺疊桌的側面' }),
            setupOpts: [w + '＋' + e + '×2', [w + '＋' + e, 'setup'], [w + '×2＋' + e, 'setup']] });
      } },
      { k: 'wRug', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var w = H.pick(r, [[2, 2.5], [2.4, 3], [1.2, 1.5], [1.6, 2]]), h = w[0], c = w[1], b = H.ri(r, 3, 5), k = 100 * H.ri(r, 4, 9), S = Math.round(b * h * 10) / 10, z = para(c, b, Math.asin(h / c) / RAD), n = function (x) { return Math.round(x * 100) / 100; }; z.E = G.foot(z.A, z.B, z.C); z = only(z, 'ABCDE');
        if (!i) return H.Q('一塊地毯是平行四邊形，底 BC 長 ' + b + ' 公尺，另一邊 AB 長 ' + c + ' 公尺，BC 上的高 AE 是 ' + h + ' 公尺。地毯每平方公尺 ' + k + ' 元，這塊地毯要多少元？', '面積＝底×高，高是和 BC 垂直的 AE：' + b + '×' + h + '＝' + S + ' 平方公尺。' + S + '×' + k + '＝<b>' + n(S * k) + '</b> 元。',
          H.num(n(S * k), { suf: '元', err: [[n(b * c * k), 'AB 是斜的，不是高，要用 AE。', F], [n(S * k / 2), '平行四邊形的面積不用除以 2。', F]] }), { i: i, b: b, h: h, c: c, k: k }, { svg: pic(z, null, { seg: ['ABCDA', 'AE-'], right: ['AEC'], len: [['AD', String(b)], ['AB', String(c)], ['AE', String(h)]], label: '平行四邊形地毯' }),
            setupOpts: [b + '×' + h + '×' + k, [b + '×' + c + '×' + k, F], ['(' + b + '＋' + c + ')×2×' + k, 'setup']] });
        return H.Q('一塊平行四邊形的地毯，面積是 ' + S + ' 平方公尺。小安把長 ' + b + ' 公尺的邊 BC 緊靠牆壁。從牆壁到對邊 AD，要空出多寬的地方才放得下？', '從牆壁到對邊的寬，就是 BC 上的高。面積÷底＝' + S + '÷' + b + '＝<b>' + h + '</b> 公尺。',
          H.num(h, { suf: '公尺', err: [[n(2 * h), '平行四邊形的面積是底×高，不用乘 2。', F], [n(S - b), '面積是乘出來的，要用除的。', 'setup']].filter(pos) }), { i: i, b: b, S: S }, { svg: pic(z, null, { seg: ['ABCDA', 'AE-', ['BC', 'r']], right: ['AEC'], len: [['BC', String(b)], ['AE', '？']], label: '靠牆的地毯' }) });
      } },
      { k: 'wPark', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var w = H.pick(r, [2.5, 3]), L = H.pick(r, [5, 5.5, 6]), n = H.ri(r, 7, 14), t = i ? 3 : 2.75, e = 3, A = Math.sqrt(L * L - t * t), z = {}, j, s = ['ad'], N = 4; for (j = 0; j <= N; j++) { z['aeimq'[j]] = [w * j, 0]; z['bfjnr'[j]] = [w * j + t, A]; } s = ['aq', 'ab', 'ef', 'ij', 'mn', 'qr'];
        if (!i) { var T0 = (n + 1) * L + n * w; return H.Q('路邊的停車格是斜的，每一格都是平行四邊形，' + n + ' 格排成一排，相鄰兩格共用一條斜線。每條斜線長 ' + L + ' 公尺，每格靠路邊的那一邊長 ' + w + ' 公尺。斜線和靠路邊的線都要漆，靠車道的那一邊不漆。一共要漆幾公尺？（圖只畫 4 格）', n + ' 格共用斜線，要 ' + (n + 1) + ' 條：' + L + '×' + (n + 1) + '＝' + L * (n + 1) + '。靠路邊 ' + w + '×' + n + '＝' + w * n + '。相加是 <b>' + T0 + '</b> 公尺。',
          H.num(T0, { suf: '公尺', nice: 'dec', err: [[n * L + n * w, '最後一格的外面還要一條斜線，斜線比格數多 1。', 'seqn'], [T0 + n * w, '靠車道的那一邊不用漆。', 'read'], [2 * n * (L + w), '相鄰兩格的斜線是共用的，不能算兩次。', 'setup']] }), { i: i, n: n, L: L, w: w }, { svg: pic(z, null, { seg: s, len: [['ae', String(w)], ['ab', String(L)]], label: '斜的停車格' }),
            setupOpts: [L + '×' + (n + 1) + '＋' + w + '×' + n, [L + '×' + n + '＋' + w + '×' + n, 'setup'], ['(' + L + '＋' + w + ')×2×' + n, 'setup']] }); }
        var X = n * w + e; z.s = [w * N + t, 0];
        return H.Q('路邊有一段 ' + X + ' 公尺長的空地，要畫斜的停車格。每一格都是平行四邊形，靠路邊的那一邊長 ' + w + ' 公尺。因為格子是斜的，最後一格的上端會往前多占 ' + e + ' 公尺，也要留在空地裡。最多可以畫幾格？（圖只畫 4 格）', '對邊一樣長，每多一格就多占 ' + w + ' 公尺。先扣掉多占的 ' + e + ' 公尺：' + X + '−' + e + '＝' + n * w + '，' + n * w + '÷' + w + '＝<b>' + n + '</b> 格。',
          H.num(n, { suf: '格', err: [[Math.floor(X / w), '最後一格的上端會多占 ' + e + ' 公尺，要先扣掉。', 'read'], [n + 2, '多占的 ' + e + ' 公尺是用減的，不是用加的。', 'setup']] }), { i: i, X: X, w: w, e: e }, { svg: pic(z, null, { seg: s.concat(['qs-', 'rs-']), len: [['ae', String(w)], ['qs', String(e)]], label: '斜的停車格' }),
            setupOpts: ['(' + X + '−' + e + ')÷' + w, [X + '÷' + w, 'setup'], ['(' + X + '＋' + e + ')÷' + w, 'setup']] });
      } }
    ],
    lit: [{ id: 'g8b11-L1',
      ctx: { cap: '會變歪的置物架', text: '小安組了一個置物架 ABCD。上層板 AD 和下層板 BC 都是 60 公分，兩根側桿 AB 和 DC 都是 40 公分。四個角的螺絲沒有鎖緊，輕輕一推，整個架子就往旁邊歪。', svg: pic(only(para(40, 60, Math.asin(0.8) / RAD), 'ABCD'), null, { seg: ['ABCDA'], len: [['AB', '40'], ['BC', '60']], label: '推歪的置物架' }), src: '數字是假設的' },
      qs: [
        { q: '推歪以後，量到 ∠B 是 53 度。∠A 是幾度？', d: 1, t: 'num', a: H.R(127), suf: '度', err: [[53, '∠A 和 ∠B 相鄰，一樣大的是對角 ∠D。', F], [37, '相鄰的兩個角相加是 180 度，不是 90 度。', 'parang']], why: '兩組對邊都一樣長，架子是平行四邊形。相鄰的角相加 180 度：180−53＝<b>127</b> 度。', v: { B: 53 } },
        { q: '推的時候，哪一件事一直不會變？', d: 2, t: 'mc', opts: ['上、下層板互相平行', '兩條對角線一樣長', '上、下層板的距離一樣', '側桿和層板互相垂直'], ov: ['平行', '等長', '距離', '垂直'], a: 0, oe: [null, F, F, F], why: '兩組對邊一直都一樣長，所以一直是平行四邊形，<b>上、下層板互相平行</b>，東西才不會滑下來。角度變了，對角線和兩層的距離就跟著變。', v: { a: 40, b: 60 } },
        { q: '架子立正的時候是長方形。推歪以後，上、下層板的距離變成 32 公分。架子圍起來的面積少了幾平方公分？', d: 3, t: 'num', a: H.R(480), suf: '平方公分', err: [[1920, '這是推歪以後的面積，題目問少了多少。', 'read'], [0, '邊長沒有變，可是高變小了，面積會變小。', F], [240, '平行四邊形的面積是底×高，不用除以 2。', F]], why: '底一直是 60 公分，高從 40 變成 32。60×40＝2400，60×32＝1920，少了 <b>480</b> 平方公分。', v: { a: 40, b: 60, h: 32 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
