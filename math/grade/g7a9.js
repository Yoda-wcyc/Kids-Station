/* 國一 七上 3-1 代數式與化簡（A-7-1）★代數入門 —— C3 章節包（2026-12-03；規格 docs/G7_MATH_SPEC.md §5-9、§6；格式 math/grade/G7_FORMAT.md）
   程式題 50（d1 20／d2 20／d3 10）＋理解關卡 14（關 0 先備 8、關 1 神秘盒子 3、關 2 式子是計算機 3）。
   模板應用題、素養題組歸應用題作者 A2（math/grade/g7w-a2.js，MG.more 掛進來）。數字全部原創。驗算：test/mg-verify/g7a9.js（把題目上的式子直接拿來代數字算）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  // 一項（帶正負號）：first＝第一項（負號貼著、正號省略）；係數 ±1 的字母項省略 1
  function tm(c, v, first) {
    c = H.R(c); var neg = c[0] < 0, ab = H.R(Math.abs(c[0]), c[1]), body = v && H.eq(ab, 1) ? v : F(ab) + v;
    return first ? (neg ? '−' : '') + body : (neg ? ' − ' : ' ＋ ') + body;
  }
  // 一串項照順序寫出來（不合併）：[[係數, 'x'|''], …]
  function seq(ts) { var s = ''; ts.forEach(function (t) { if (!H.eq(t[0], 0)) s += tm(t[0], t[1], !s); }); return s || '0'; }
  function lin(a, b, v) { return seq([[a, v || 'x'], [b, '']]); }
  // k(ax ＋ b)
  function grp(k, a, b) { return (H.eq(k, 1) ? '' : H.eq(k, -1) ? '−' : F(k)) + '(' + lin(a, b) + ')'; }
  var P = function (x) { return H.cmp(x, 0) < 0 ? '(' + F(x) + ')' : F(x); };   // 算式裡的負數加括號
  var tight = function (s) { return s.replace(/ /g, ''); };                       // 分數線上面的式子不留空白
  var drop = function (es, ans) { return es.filter(function (e) { return !H.eq(e[0], ans); }); };

  MG.unit({
    id: 'g7a9', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '用字母代表一個數：x 是「還不知道、但在這一題裡固定不變的一個數」。',
        ex: '一盒彈珠有 x 顆，3 盒就是 3×x 顆，寫成 <b>3x</b> 顆；再多 2 顆就是 <b>3x ＋ 2</b> 顆。',
        why: '字母不是「蘋果、盒子」這種東西，而是一個數；同一題裡同一個字母，代表的數都一樣。' },
      { t: '代數式的寫法：數字乘字母省略「×」、數字寫前面；1x 寫成 x；除法寫成分數。',
        ex: 'x × 5 ＝ <b>5x</b>；1 × x ＝ <b>x</b>；(−1) × x ＝ <b>−x</b>；x ÷ 4 ＝ <b>[[x/4]]</b>。',
        why: '省略乘號比較好讀，但要記得 5x 的意思是「5 乘以 x」，不是五十幾。' },
      { t: '代入求值：把 x 換成數字再算；代入負數要加括號。',
        ex: 'x ＝ −2 時，3x ＋ 5 ＝ 3×(−2) ＋ 5 ＝ −6 ＋ 5 ＝ <b>−1</b>。',
        why: '3x 是 3×x：x ＝ 4 時是 12，不是 34；代入 −2 不加括號，很容易把 3×(−2) 看成 3−2。' },
      { t: '項、係數、常數項：用「＋」把式子拆開，每一段是一項；x 前面的數是係數，沒有 x 的是常數項。',
        ex: '4x − 7 ＝ 4x ＋ (−7)：x 的係數是 <b>4</b>、常數項是 <b>−7</b>。−x ＋ 3：x 的係數是 <b>−1</b>。',
        why: '減一個數等於加它的相反數，所以負號要跟著後面那一項走。' },
      { t: '同類項才能合併：x 的項跟 x 的項合、數字跟數字合。',
        ex: '5x ＋ 3 − 2x ＋ 4 ＝ (5 − 2)x ＋ (3 ＋ 4) ＝ <b>3x ＋ 7</b>。2x ＋ 3 不能寫成 5x。',
        why: 'x 的磚（長條）和 1 的磚（小方塊）長得不一樣，不能算成同一種。代 x ＝ 2 檢查：2x ＋ 3 ＝ 7，5x ＝ 10，不一樣。' },
      { t: '分配律與去括號：括號外的數要乘進每一項；括號前是負號，裡面每一項都要變號。',
        ex: '3(2x − 1) − 2(x − 4) ＝ 6x − 3 − 2x ＋ 8 ＝ <b>4x ＋ 5</b>。',
        why: '2(x ＋ 3) 是 2 個 (x ＋ 3)：x ＋ 3 ＋ x ＋ 3 ＝ 2x ＋ 6，所以 3 也被算了 2 次。' }
    ],
    // 學頁：關 1 🎞️ N 神秘盒子、關 2 🎞️ O 代數磚、🧩 代數磚互動（g7-ui.js，U 包畫）
    learn: [{ steps: 'N' }, { steps: 'O' }, { widget: 'tiles' }],
    gens: [
      // ---------- d1 ----------
      // 文字 → 式子（選擇）
      { k: 'phrase', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, 1, 9), kind = i % 4; if (a === b) return null;
        var T = [
          ['比 x 的 ' + a + ' 倍少 ' + b, lin(a, -b), [[seq([[b, ''], [-a, 'x']]), 'xorder'], [grp(a, 1, -b), 'distr'], [lin(a, b), 'xorder']], '先算 x 的 ' + a + ' 倍是 ' + a + 'x，再「少 ' + b + '」就減 ' + b],
          ['x 的 ' + a + ' 倍再加上 ' + b, lin(a, b), [[grp(a, 1, b), 'distr'], [lin(a, -b), 'xorder'], [lin(b, a), 'xorder']], '先算 x 的 ' + a + ' 倍是 ' + a + 'x，再加上 ' + b],
          ['x 加上 ' + b + ' 以後，再乘以 ' + a, grp(a, 1, b), [[lin(a, b), 'distr'], ['x ＋ ' + b + ' × ' + a, 'order'], [lin(b, a), 'xorder']], '先加：x ＋ ' + b + '；整個再乘以 ' + a + '，要加括號'],
          ['x 除以 ' + a + ' 以後，再減去 ' + b, '[[x/' + a + ']] − ' + b, [['[[x−' + b + '/' + a + ']]', 'order'], [b + ' − [[x/' + a + ']]', 'xorder'], ['[[' + a + '/x]] − ' + b, 'xorder']], '先除：[[x/' + a + ']]；再減去 ' + b]
        ][kind];
        return H.Q('「' + T[0] + '」用代數式寫出來是哪一個？', T[3] + '：<b>' + T[1] + '</b>。', H.mce(T[1], T[2]), { kind: kind, a: a, b: b });
      } },
      // 寫法慣例（選擇）
      { k: 'rule', d: 1, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, 2, 9), kind = i % 4;
        if (kind === 3 && (a + b === a * b || a === b)) return null;
        var T = [
          ['x × ' + a, a + 'x', [['x' + a, 'xorder'], [a + ' ＋ x', 'xjux'], ['x ＋ ' + a, 'xjux']], '數字乘字母：省略乘號、數字寫前面'],
          ['x ÷ ' + a, '[[x/' + a + ']]', [['[[' + a + '/x]]', 'xorder'], [a + 'x', 'calc'], ['x − ' + a, 'calc']], '除以 ' + a + ' 寫成分數，x 在分子'],
          ['(−1) × x', '−x', [['x', 'xcoef'], ['−1', 'xcoef'], ['1 − x', 'xorder']], '(−1) 乘 x 就是 x 的相反數，1 省略、負號留著'],
          [a + ' × x × ' + b, (a * b) + 'x', [[(a + b) + 'x', 'calc'], ['' + a + b + 'x', 'xjux'], ['x' + (a * b), 'xorder']], '數字先乘起來：' + a + '×' + b + '＝' + (a * b) + '，再寫在 x 前面']
        ][kind];
        return H.Q('「' + T[0] + '」用代數式的寫法，最簡要寫成哪一個？', T[3] + '：<b>' + T[1] + '</b>。', H.mce(T[1], T[2]), { kind: kind, a: a, b: b });
      } },
      // 代入求值：偶數題 x 是正的、奇數題 x 是負的
      { k: 'eval', d: 1, n: 5, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, -9, 9), x = H.ri(r, 1, 9) * (i % 2 ? -1 : 1); if (!b) return null;
        var ex = lin(a, b), ans = a * x + b;
        var es = x > 0 ? [[10 * a + x + b, a + 'x 不是把 ' + a + ' 和 ' + x + ' 寫在一起，是 ' + a + '×' + x + '。', 'xjux'], [a + x + b, a + 'x 是 ' + a + '×x，不是 ' + a + '＋x。', 'xjux']]
          : [[a + x + b, '代入負數要加括號：' + a + '×(' + F(x) + ')，不是 ' + a + F(x) + '。', 'xsub'], [-a * x + b, a + '×(' + F(x) + ') 是負的：正乘負得負。', 'mulsg']];
        return H.Q('x ＝ ' + F(x) + ' 時，' + ex + ' 的值是多少？', '把 x 換成 ' + P(x) + '：' + a + '×' + P(x) + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b) + ' ＝ ' + F(a * x) + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b) + ' ＝ <b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: drop(es, ans) }), { expr: ex, x: x });
      } },
      // 係數與常數項（兩格）
      { k: 'term', d: 1, n: 4, f: function (r, H, i) {
        var kind = i % 4, a, b, ex, es = [];
        if (kind === 0) { a = H.ri(r, 2, 9) * (r() < 0.5 ? -1 : 1); b = H.ri(r, -9, 9); ex = lin(a, b); }
        else if (kind === 1) { a = -1; b = H.ri(r, -9, 9); ex = lin(a, b); es.push([0, '−x 還是有 x，係數不是 0。', 'xcoef'], [1, '−x 的係數是 −1，負號要算進去。', 'xcoef']); }
        else if (kind === 2) { a = -H.ri(r, 2, 9); b = H.ri(r, 1, 9); ex = seq([[b, ''], [a, 'x']]); es.push([-a, '係數要連前面的負號一起：' + F(a) + '。', 'xcoef']); }
        else { var m = H.pick(r, [2, 3, 4, 5]); a = H.R(1, m); b = H.ri(r, -9, 9); ex = '[[x/' + m + ']]' + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b); es.push([m, '[[x/' + m + ']] 是 x 的 [[1/' + m + ']] 倍，係數是 [[1/' + m + ']]。', 'xcoef']); }
        if (!b || H.eq(a, b)) return null;
        es.unshift([H.tup(b, a), '先寫 x 的係數、再寫常數項。', 'read']);
        return H.Q('代數式 ' + ex + ' 裡，x 的係數和常數項各是多少？', '把式子看成「加」起來的項：x 那一項是 ' + tm(a, 'x', true) + '，係數是 <b>' + F(a) + '</b>；沒有 x 的常數項是 <b>' + F(b) + '</b>' + (b < 0 ? '（負號跟著那一項走）' : '') + '。',
          H.nums([a, b], ['（x 的係數）', '（常數項）'], { neg: true, fr: 1, err: es }), { expr: ex });
      } },
      // 同類項（全選）
      { k: 'like', d: 1, n: 3, f: function (r, H) {
        var t = H.ri(r, 2, 9) * (r() < 0.4 ? -1 : 1), u = H.ri(r, 2, 9) * (r() < 0.5 ? -1 : 1), m = H.pick(r, [2, 3, 5]), c2 = H.ri(r, 2, 9);
        if (Math.abs(u) === Math.abs(t) || c2 === Math.abs(t)) return null;
        var yes = [tm(u, 'x', true), r() < 0.5 ? 'x' : '−x', '[[x/' + m + ']]'], no = [String(Math.abs(t)), F(t) + 'y', String(c2)];
        var c = H.shuffle(yes.concat(no), r), q = H.set(c, function (s) { return yes.indexOf(s) >= 0; });
        q.oe = c.map(function (s) { return yes.indexOf(s) >= 0 ? null : 'xlike'; });
        return H.Q('下面哪些是 ' + tm(t, 'x', true) + ' 的同類項？（全部選出來）', '同類項＝字母部分一樣（都是一個 x），係數不管：' + yes.join('、') + '。數字（常數項）和 y 的項都不是 x 的同類項。', q, { cand: c });
      } },
      // ---------- d2 ----------
      // 代入負數求值（含括號）
      { k: 'evaltwo', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 6), b = H.ri(r, -9, 9), c = H.ri(r, 1, 9), x = -H.ri(r, 1, 9), ex, ans, es, why; if (!b || x + b === 0) return null;
        if (i % 2 === 0) {
          ex = grp(a, 1, b) + ' − ' + c; ans = a * (x + b) - c;
          es = [[a * x + b - c, a + ' 要乘進括號裡的每一項。', 'distr'], [a * (-x + b) - c, '代入負數要加括號：x 是 ' + F(x) + '，不是 ' + (-x) + '。', 'xsub']];
          why = a + '×(' + F(x) + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b) + ') − ' + c + ' ＝ ' + a + '×' + P(x + b) + ' − ' + c + ' ＝ ' + F(a * (x + b)) + ' − ' + c;
        } else {
          ex = c + ' − ' + grp(a, 1, -b); ans = c - a * (x - b);
          es = [[c - a * x - a * b, '括號前是 −' + a + '，裡面每一項都要變號。', 'paren'], [c - a * x + b, a + ' 要乘進括號裡的每一項。', 'distr']];
          why = c + ' − ' + a + '×(' + F(x) + (b < 0 ? ' ＋ ' : ' − ') + Math.abs(b) + ') ＝ ' + c + ' − ' + a + '×' + P(x - b) + ' ＝ ' + c + ' − ' + P(a * (x - b));
        }
        es = drop(es, ans); if (!es.length) return null;
        return H.Q('x ＝ ' + F(x) + ' 時，' + ex + ' 的值是多少？', '先算括號裡面：' + why + ' ＝ <b>' + F(ans) + '</b>。', H.num(ans, { neg: true, err: es }), { expr: ex, x: x });
      } },
      // 合併同類項 → □x ＋ □
      { k: 'simp', d: 2, n: 5, f: function (r, H) {
        var sg = function () { return r() < 0.5 ? -1 : 1; }, a = H.ri(r, 1, 9) * sg(), c = H.ri(r, 1, 9) * sg(), b = H.ri(r, 1, 9) * sg(), d = H.ri(r, 1, 9) * sg();
        if (!(a + c) || !(b + d)) return null;
        var ts = H.shuffle([[a, 'x'], [b, ''], [c, 'x'], [d, '']], r), ex = seq(ts), es = [[H.tup(a + b + c + d, 0), '數字和 x 的項不能合在一起：x 的項合併、常數合併。', 'xlike']];
        if (a + b + c + d !== a + c) es.push([a + b + c + d, '數字不能併進 x 的係數。', 'xlike']);
        var xs = ts.filter(function (t) { return t[1]; }), ns = ts.filter(function (t) { return !t[1]; });   // 照原式的順序寫，學生好對照
        return H.Q('化簡 ' + ex + '，寫成 □x ＋ □。', 'x 的項：' + seq(xs) + ' ＝ ' + tm(a + c, 'x', true) + '；常數：' + seq(ns) + ' ＝ ' + F(b + d) + '。所以是 <b>' + lin(a + c, b + d) + '</b>。',
          H.nums([a + c, b + d], ['x'], { form: 'lin', err: es }), { expr: ex });
      } },
      // 分配律、去括號、除以常數
      { k: 'distr', d: 2, n: 5, f: function (r, H, i) {
        var kind = i % 3, ex, A, B, es, why;
        if (kind === 0) {
          var k = H.ri(r, 2, 6) * (r() < 0.5 ? -1 : 1), a = H.ri(r, 1, 6), b = H.ri(r, -9, 9); if (!b) return null;
          ex = grp(k, a, b); A = k * a; B = k * b; es = [[H.tup(A, b), F(k) + ' 也要乘到 ' + F(b) + '。', 'distr']];
          if (k < 0) es.push([H.tup(A, -B), F(k) + '×' + P(b) + '：符號要看清楚。', 'mulsg']);
          why = F(k) + '×' + (a === 1 ? 'x' : a + 'x') + ' ＋ ' + P(k) + '×' + P(b);
        } else if (kind === 1) {
          var a1 = H.ri(r, 1, 9), b1 = H.ri(r, 1, 9);
          ex = '−(' + lin(a1, -b1) + ')'; A = -a1; B = b1; es = [[H.tup(-a1, -b1), '括號前是負號，−' + b1 + ' 也要變號成 ＋' + b1 + '。', 'paren'], [H.tup(a1, -b1), '括號前的負號要乘進去，每一項都變號。', 'paren']];
          why = '括號前是負號，拿掉括號時每一項都變號';
        } else {
          var k2 = H.ri(r, 2, 6), m = H.ri(r, 1, 5) * (r() < 0.4 ? -1 : 1), n = H.ri(r, 1, 9) * (r() < 0.5 ? -1 : 1);
          ex = '(' + lin(k2 * m, k2 * n) + ') ÷ ' + k2; A = m; B = n; es = [[H.tup(m, k2 * n), '常數項 ' + F(k2 * n) + ' 也要除以 ' + k2 + '。', 'distr']];
          why = '每一項都除以 ' + k2 + '：' + F(k2 * m) + 'x ÷ ' + k2 + ' ＋ ' + P(k2 * n) + ' ÷ ' + k2;
        }
        return H.Q('化簡 ' + ex + '，寫成 □x ＋ □。', why + ' ＝ <b>' + lin(A, B) + '</b>。', H.nums([A, B], ['x'], { form: 'lin', err: es }), { expr: ex });
      } },
      // 「不管 x 是多少都一樣大」（恆等）
      { k: 'same', d: 2, n: 3, f: function (r, H, i) {
        var kind = i % 3, ex, ans, w;
        if (kind === 0) { var k = H.ri(r, 2, 6), b = H.ri(r, 1, 9); ex = grp(k, 1, b); ans = lin(k, k * b); w = [[lin(k, b), 'distr'], [(k + k * b) + 'x', 'xlike'], [(k + b) + 'x', 'xlike'], [lin(1, k * b), 'distr']]; }
        else if (kind === 1) { var b1 = H.ri(r, 2, 9); ex = '−(' + lin(1, -b1) + ')'; ans = lin(-1, b1); w = [[lin(-1, -b1), 'paren'], [lin(1, -b1), 'paren'], [lin(1, b1), 'paren']]; }   // 不用「(b1−1)x」：b1＝2 會出現「1x」
        else { var a = H.ri(r, 2, 6), c = H.ri(r, 2, 6), b2 = H.ri(r, 1, 9); if (a + c === a * c) return null; ex = seq([[a, 'x'], [b2, ''], [c, 'x']]); ans = lin(a + c, b2); w = [[(a + b2 + c) + 'x', 'xlike'], [lin(a * c, b2), 'calc'], [lin(a + c, -b2), 'calc']]; }
        return H.Q('不管 x 是多少，都和 ' + ex + ' 一樣大的是哪一個？', '化簡 ' + ex + ' ＝ <b>' + ans + '</b>。可以代 x ＝ 1、x ＝ 2 檢查：兩個式子算出來都一樣。', H.mce(ans, w), { expr: ex });
      } },
      // 代一個數檢查說法（理解題）
      { k: 'check', d: 2, n: 3, f: function (r, H, i) {
        var kind = i % 3, L, Rt, x0, vl, vr, mis, fix;
        if (kind === 0) { var a = H.ri(r, 2, 6), b = H.ri(r, 1, 9); x0 = H.ri(r, 2, 5); L = lin(a, b); Rt = (a + b) + 'x'; vl = a * x0 + b; vr = (a + b) * x0; mis = 'xlike'; fix = a + 'x 和 ' + b + ' 不是同類項，不能合併'; }
        else if (kind === 1) { var k = H.ri(r, 2, 6), b1 = H.ri(r, 1, 9); x0 = H.ri(r, 1, 5); L = grp(k, 1, b1); Rt = lin(k, b1); vl = k * (x0 + b1); vr = k * x0 + b1; mis = 'distr'; fix = k + ' 要乘到 ' + b1 + '：' + L + ' ＝ ' + lin(k, k * b1); }
        else { var b2 = H.ri(r, 2, 9); x0 = H.ri(r, 1, 9); L = '−(' + lin(1, -b2) + ')'; Rt = lin(-1, -b2); vl = -x0 + b2; vr = -x0 - b2; mis = 'paren'; fix = '括號前是負號，−' + b2 + ' 要變號：' + L + ' ＝ ' + lin(-1, b2); }
        var no = function (p, q) { return '不對：左邊是 ' + F(p) + '、右邊是 ' + F(q); }, yes = function (p) { return '對：兩邊都是 ' + F(p); };
        return H.Q('小明說「' + L + ' ＝ ' + Rt + '」不管 x 是多少都成立。代 x ＝ ' + x0 + ' 檢查，哪一個說法正確？',
          '代 x ＝ ' + x0 + '：左邊 ＝ ' + F(vl) + '，右邊 ＝ ' + F(vr) + '，不一樣，所以小明說錯了（只要找到一個 x 不成立，就不是「不管 x 是多少都成立」）。錯在：' + fix + '。',
          H.mce(no(vl, vr), [[yes(vr), mis], [no(vr, vl), 'read'], [yes(vl), mis]]), { L: L, R: Rt, x: x0 });
      } },
      // ---------- d3 ----------
      // 兩個括號
      { k: 'mixs', d: 3, n: 4, f: function (r, H) {
        var a = H.ri(r, 2, 5), b = H.ri(r, 1, 4), c = H.ri(r, -6, 6), d = H.ri(r, 2, 5), e = H.ri(r, 1, 4), f = H.ri(r, -6, 6);
        var A = a * b - d * e, B = -a * c + d * f; if (!c || !f || !A || !B) return null;
        var ex = grp(a, b, -c) + ' − ' + grp(d, e, -f), es = [[H.tup(A, -a * c - d * f), '第二個括號前是 −' + d + '，乘進去後每一項都要變號。', 'paren']];
        if (-c + f !== B) es.push([H.tup(A, -c + f), '括號外的數要乘到括號裡的常數。', 'distr']);
        return H.Q('化簡 ' + ex + '，寫成 □x ＋ □。', '去括號：' + seq([[a * b, 'x'], [-a * c, ''], [-d * e, 'x'], [d * f, '']]) + '，再合併同類項 ＝ <b>' + lin(A, B) + '</b>。',
          H.nums([A, B], ['x'], { form: 'lin', err: es }), { expr: ex });
      } },
      // 分數式相減
      { k: 'frac', d: 3, n: 3, f: function (r, H) {
        var p = H.pick(r, [2, 3, 4, 5, 6]), q = H.pick(r, [2, 3, 4, 6]), a = H.ri(r, 1, 5), c = H.ri(r, 1, 5), b = H.ri(r, -7, 7), d = H.ri(r, -7, 7);
        if (p === q || !b || !d) return null;
        var A = H.sub(H.R(a, p), H.R(c, q)), B = H.sub(H.R(b, p), H.R(d, q)), L = H.lcm(p, q);
        if (!A[0] || !B[0] || !H.nice(A) || !H.nice(B)) return null;
        var ex = '[[' + tight(lin(a, b)) + '/' + p + ']] − [[' + tight(lin(c, d)) + '/' + q + ']]';
        return H.Q('化簡 ' + ex + '，寫成 □x ＋ □。', '通分（公分母 ' + L + '）：分子 ' + (L / p) + '(' + lin(a, b) + ') − ' + (L / q) + '(' + lin(c, d) + ') ＝ ' + lin(a * L / p - c * L / q, b * L / p - d * L / q) + '，再每一項除以 ' + L + '：<b>' + lin(A, B) + '</b>。',
          H.nums([A, B], ['x'], { form: 'lin', err: [[H.tup(A, H.add(H.R(b, p), H.R(d, q))), '後面整個分數前是減號，分子每一項都要變號。', 'paren']] }), { expr: ex });
      } },
      // 規律圖形 → 代數式（選擇）
      { k: 'pat', d: 3, n: 3, f: function (r, H, i) {
        var f, d, u = '根', story, use = '要用', one;   // one＝「n 個／張」的量詞＋東西
        if (i === 0) { f = 4; d = 3; one = ['排', '個正方形']; story = '用火柴棒排正方形，一個接一個排成一列（相鄰的正方形共用一根）'; }
        else if (i === 1) { f = 3; d = 2; one = ['排', '個三角形']; story = '用火柴棒排三角形，一正一倒排成一列（相鄰的三角形共用一根）'; }
        else { f = H.ri(r, 4, 8); d = H.ri(r, 2, f - 2); u = '人'; use = '可以坐'; one = ['併', '張桌子']; story = '餐廳把桌子併成一長排：1 張桌子坐 ' + f + ' 人，每多併 1 張就多坐 ' + d + ' 人'; }
        var ans = lin(d, f - d, 'n'), k = function (n) { return one[0] + ' ' + n + ' ' + one[1]; };
        return H.Q(story + '。' + k(1) + use + ' ' + f + ' ' + u + '、' + k(2) + use + ' ' + (f + d) + ' ' + u + '、' + k(3) + use + ' ' + (f + 2 * d) + ' ' + u + '……照這樣下去，' + k('n') + use + '幾' + u + '？',
          '每多' + one[0] + ' 1 ' + one[1].charAt(0) + '就多 ' + d + ' ' + u + '：' + k('n') + '是 ' + f + ' 再加 (n − 1) 個 ' + d + '，' + f + ' ＋ ' + d + '(n − 1) ＝ <b>' + ans + '</b>。代 n ＝ 1 檢查：' + d + ' ＋ ' + (f - d) + ' ＝ ' + f + '。',
          H.mce(ans, [[f + 'n', 'setup'], [lin(1, d, 'n'), 'xorder'], [lin(d, f, 'n'), 'calc']]), { f: f, d: d });
      } }
    ],
    // 理解關卡（§6-2）：關 0 先備 8 題（x1～x8）、關 1 神秘盒子（x9～x11）、關 2 式子是計算機（x12～x14）
    // kind：pre 先備｜sub 代入檢驗｜step 找錯步｜id 恆等｜setx 你設的 x（§6-5 四類）
    checks: [
      { gate: 0, kind: 'pre', q: '□ ＋ 7 ＝ 12，□ 是多少？', t: 'num', a: H.R(5), why: '□ ＝ 12 − 7 ＝ 5。驗算：5 ＋ 7 ＝ 12。', err: [[19, '加 7 才等於 12，所以 □ 要用 12 減 7。', 'eqmov']], v: { op: '+', b: 7, c: 12 } },
      { gate: 0, kind: 'pre', q: '□ × 6 ＝ 42，□ 是多少？', t: 'num', a: H.R(7), why: '□ ＝ 42 ÷ 6 ＝ 7。驗算：7 × 6 ＝ 42。', err: [[36, '乘 6 才等於 42，要用除的：42 ÷ 6。', 'eqdiv']], v: { op: '*', b: 6, c: 42 } },
      { gate: 0, kind: 'pre', q: '20 − □ ＝ 8，□ 是多少？', t: 'num', a: H.R(12), why: '20 減掉 □ 剩 8，□ ＝ 20 − 8 ＝ 12。驗算：20 − 12 ＝ 8。', err: [[28, '20 減掉 □ 變小成 8，□ 不會比 20 大。', 'eqmov']], v: { op: 'm', b: 20, c: 8 } },
      { gate: 0, kind: 'pre', q: '計算 3 ＋ 4 × 5。', t: 'num', a: H.R(23), why: '先乘除後加減：4 × 5 ＝ 20，3 ＋ 20 ＝ 23。', err: [[35, '要先算乘法 4 × 5，再加 3。', 'order']], v: { s: '3＋4×5' } },
      { gate: 0, kind: 'pre', q: '計算 (18 − 6) ÷ 3 × 2。', t: 'num', a: H.R(8), why: '先算括號 18 − 6 ＝ 12；乘除由左到右：12 ÷ 3 ＝ 4，4 × 2 ＝ 8。', err: [[2, '乘除要由左到右：先 ÷ 3，再 × 2。', 'order']], v: { s: '(18−6)÷3×2' } },
      { gate: 0, kind: 'pre', q: '計算 [[3/4]] ＋ [[1/6]]。', t: 'num', a: H.R(11, 12), why: '通分成十二分之幾：[[9/12]] ＋ [[2/12]] ＝ [[11/12]]。', err: [[H.R(4, 10), '不能分子加分子、分母加分母，要先通分。', 'fradd']], v: { s: '3/4＋1/6' } },
      { gate: 0, kind: 'pre', q: '計算 [[2/3]] ÷ [[4/9]]。', t: 'num', a: H.R(3, 2), why: '除以 [[4/9]] 就是乘 [[9/4]]：[[2/3]] × [[9/4]] ＝ [[18/12]] ＝ [[3/2]]。', err: [[H.R(8, 27), '除以分數要乘它的倒數，不是直接相乘。', 'frdiv']], v: { s: '(2/3)÷(4/9)' } },
      { gate: 0, kind: 'pre', q: '哥哥比弟弟大 4 歲。再過 5 年，哥哥比弟弟大幾歲？', t: 'num', a: H.R(4), suf: '歲', why: '兩個人都長大 5 歲，相差的歲數不會變（差不變），還是 4 歲。', err: [[9, '兩個人都長大 5 歲，差不變。', 'read']], v: { gap: 4, yrs: 5 } },
      { gate: 1, kind: 'sub', q: '一樣的盒子裝一樣多的彈珠：兩盒再加 3 顆，一共 11 顆。也就是 x ＋ x ＋ 3 ＝ 11，x 是多少？（可以一個一個試）', t: 'num', a: H.R(4), suf: '顆',
        why: '試試看：x ＝ 3 時 3 ＋ 3 ＋ 3 ＝ 9，太少；x ＝ 4 時 4 ＋ 4 ＋ 3 ＝ 11，剛好。所以 x ＝ 4。', err: [[8, '有兩個盒子：x ＋ x 是 2 個 x。', 'xcoef'], [H.R(11, 2), '還有 3 顆在盒子外面。', 'read']], v: { n: 2, plus: 3, tot: 11 } },
      { gate: 1, kind: 'sub', q: 'x ＝ 4 時，x ＋ 5 是多少？', t: 'num', a: H.R(9), why: '把 x 換成 4：4 ＋ 5 ＝ 9。', err: [[45, 'x ＋ 5 是「x 再加 5」，不是把 4 和 5 寫在一起。', 'xjux']], v: { x: 4, s: 'x＋5' } },
      { gate: 1, kind: 'setx', q: '同一題裡，兩個盒子上都寫著 x。兩個盒子裡的彈珠，一定一樣多嗎？', t: 'mc',
        opts: ['一定一樣多：同一題裡，同一個字母代表同一個數', '不一定：x 每次打開盒子，都可能變成另一個不同的數', '不一定：要把兩個盒子都打開才知道', '一定不一樣：兩個不同的盒子就是兩個不同的數'], ov: ['same', 'rand', 'open', 'diff'], a: 0, oe: [null, 'read', 'read', 'read'],
        why: '在同一題裡，x 是一個「還不知道、但固定不變」的數，寫一樣的字母就是一樣的數，所以一定一樣多。' },
      { gate: 2, kind: 'sub', q: 'x ＝ 4 時，3x 是多少？', t: 'num', a: H.R(12), why: '3x 是 3 × x：3 × 4 ＝ 12。', err: [[34, '3x 不是把 3 和 4 寫在一起，是 3 × 4。', 'xjux'], [7, '3x 是 3 × x，不是 3 ＋ x。', 'xjux']], v: { x: 4, s: '3x' } },
      { gate: 2, kind: 'id', q: '哪一個式子不管 x 是多少，都等於 2(x ＋ 3)？', t: 'mc', opts: ['2x ＋ 6', '2x ＋ 3', '5x', '8x'], ov: ['2x ＋ 6', '2x ＋ 3', '5x', '8x'], a: 0, oe: [null, 'distr', 'xlike', 'xlike'],
        why: '2(x ＋ 3) 是 2 個 (x ＋ 3)：x ＋ 3 ＋ x ＋ 3 ＝ 2x ＋ 6。代 x ＝ 1 檢查：2(1 ＋ 3) ＝ 8，2×1 ＋ 6 ＝ 8。', v: { expr: '2(x ＋ 3)' } },
      { gate: 2, kind: 'sub', q: '有人說「2x ＋ 3 ＝ 5x」不管 x 是多少都對。代 x ＝ 2 看看，哪一個說法正確？', t: 'mc',
        opts: ['不對：左邊是 7、右邊是 10', '對：兩邊都是 7', '對：兩邊都是 10', '不對：左邊是 25、右邊是 10'], ov: ['n|7|10', 'y|7|7', 'y|10|10', 'n|25|10'], a: 0, oe: [null, 'xlike', 'xlike', 'xjux'],
        why: '代 x ＝ 2：左邊 2×2 ＋ 3 ＝ 7，右邊 5×2 ＝ 10，不一樣，所以不對。2x 和 3 不是同類項，不能合成 5x。', v: { L: '2x ＋ 3', R: '5x', x: 2 } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
