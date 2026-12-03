/* 國一 七下 4-1 一元一次不等式與解的圖示（A-7-7、A-7-8）—— C6 章節包（規格 _deploy/kids-member/docs/G7_MATH_SPEC.md §5-19；格式 math/grade/G7_FORMAT.md）
   程式題 45（d1 20／d2 18／d3 7）。課綱界線：只出單一不等式，不出連續不等式（−2＜x≤3 這種）。重點與題目全部原創；驗算 test/mg-verify/g7b8.js。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var OPS = ['＞', '≥', '＜', '≤'];
  var holds = function (x, op, a) { var c = H.cmp(x, a); return op === '＞' ? c > 0 : op === '≥' ? c >= 0 : op === '＜' ? c < 0 : c <= 0; };
  var ineq = function (op, a) { return 'x ' + op + ' ' + F(a); };
  // 數線上的解：code＝'r,o'（往右、空心）…；a＝端點
  var DIR = { r: '往右', l: '往左' }, FILL = { o: '空心點', f: '實心點' };
  function lineSVG(a, code) {
    var c = code.split(',');
    return H.nline({ min: a - 4, max: a + 4, step: 1, ray: [a, c[0], c[1]], label: '數線：從 ' + F(a) + ' ' + DIR[c[0]] + '畫，' + FILL[c[1]] });
  }
  var codeOf = function (op) { return (op === '＞' || op === '≥' ? 'r' : 'l') + ',' + (op === '≥' || op === '≤' ? 'f' : 'o'); };
  // 文字 → 不等號（「以上、以下」含本數）
  var WORDS = [['x 至少是 A', '≥'], ['x 至多是 A', '≤'], ['x 不超過 A', '≤'], ['x 超過 A', '＞'], ['x 未滿 A', '＜'], ['x 不少於 A', '≥'], ['x 不多於 A', '≤'],
    ['x 大於 A', '＞'], ['x 小於 A', '＜'], ['x 不小於 A', '≥'], ['x 不大於 A', '≤'], ['x 在 A 以上', '≥'], ['x 在 A 以下', '≤']];

  MG.unit({
    id: 'g7b8', pending: '待課本核對', e0: 'ineqword',
    cards: [
      { t: '不等號有四個：＞（大於）、＜（小於）、≥（大於或等於）、≤（小於或等於）。',
        ex: '「至少 5」＝可以是 5，也可以比 5 大 → <b>x ≥ 5</b>。<br>「至多 5」「不超過 5」→ <b>x ≤ 5</b>；「超過 5」→ <b>x ＞ 5</b>；「未滿 5」→ <b>x ＜ 5</b>。<br>「5 以上」「5 以下」都包含 5 本身（≥、≤）。',
        why: '≥ 是「＞ 或 ＝」合起來，下面那一橫就是等號。看到「至少、至多、不超過、以上、以下」，就要想：剛好等於行不行？' },
      { t: '情境 → 不等式：先找出用 x 表示的量，再看題目要「比誰大／比誰小／能不能等於」。',
        ex: '每張票 120 元，帶 1000 元買 x 張，錢要夠：<b>120x ≤ 1000</b>（剛好 1000 元也夠）。<br>某數 x 的 3 倍減 2 超過 10：<b>3x − 2 ＞ 10</b>。',
        why: '「錢夠用」＝花的錢不能比帶的錢多，可以剛好一樣，所以是 ≤。' },
      { t: '不等式的解：能讓不等式成立的數，通常有無限多個（不是只有一個）。',
        ex: 'x ＋ 3 ＞ 7：代 x＝5，5＋3＝8 ＞ 7 成立，5 是解；代 x＝4，4＋3＝7 不大於 7，4 不是解。<br>所有比 4 大的數都是解：<b>x ＞ 4</b>。',
        why: '方程式通常只有一個解，不等式的解是一整段範圍；用「代進去看成不成立」就能檢查。' },
      { t: '在數線上畫解：端點有「＝」（≥、≤）畫實心點，沒有（＞、＜）畫空心點；比它大往右、比它小往左。',
        ex: 'x ≥ −2：在 −2 畫<b>實心點</b>，往<b>右</b>畫線。<br>x ＜ 3：在 3 畫<b>空心點</b>，往<b>左</b>畫線。',
        why: '空心＝那一點自己不算；實心＝那一點也算進去。數線上越右邊越大，所以「大於」往右。',
        svg: H.nline({ min: -5, max: 5, step: 1, ray: [-2, 'r', 'f'], label: '數線：x ≥ −2' }) }
    ],
    learn: [{ widget: 'numline', mode: 'ineq' }],
    gens: [
      // ---------- d1 ----------
      // 文字 → 不等號
      { k: 'phr', d: 1, n: 5, f: function (r, H, i) {
        var w = WORDS[(i * 3 + H.ri(r, 0, 2)) % WORDS.length], a = H.ri(r, -9, 30), s = w[0].replace(/A/g, F(a));
        return H.Q('「' + s + '」用不等式表示，是哪一個？', '「' + s + '」' + (w[1] === '≥' || w[1] === '≤' ? '包含剛好等於 ' + F(a) : '不包含 ' + F(a) + ' 本身') + '，所以是 <b>' + ineq(w[1], a) + '</b>。',
          H.mce(w[1], OPS.filter(function (o) { return o !== w[1]; }).map(function (o) { return [o, 'ineqword']; }), function (o) { return ineq(o, a); }), { w: w[0], a: a });
      } },
      // 哪些數是解（代入檢驗）
      { k: 'issol', d: 1, n: 5, f: function (r, H, i) {
        var a = H.pick(r, [1, 1, 2, 3]), b = H.ri(r, -9, 9), t = H.ri(r, -5, 8), op = OPS[i % 4], c = a * t + b; if (!b) return null;
        var cand = []; for (var z = t - 2; z <= t + 3; z++) cand.push(z);
        var left = H.linText([a, b], ['x']), q = H.set(cand, function (x) { return holds(x, op, t); });
        q.oe = cand.map(function (x) { return holds(x, op, t) ? null : x === t ? 'ineqe' : 'ineqd'; });
        return H.Q('下面哪些數是不等式 ' + left + ' ' + op + ' ' + F(c) + ' 的解？（全部選出來）',
          '一個一個代進去：x＝' + F(t) + ' 時左邊剛好是 ' + F(c) + '，' + (op === '≥' || op === '≤' ? '有「＝」所以成立' : '不是' + (op === '＞' ? '大於' : '小於') + '，不成立') + '；' + (op === '＞' || op === '≥' ? '比 ' + F(t) + ' 大' : '比 ' + F(t) + ' 小') + '的數都成立。<br>解是 ' + q.a.map(function (j) { return F(cand[j]); }).join('、') + '。',
          q, { a: a, b: b, op: op, c: c, cand: cand });
      } },
      // 解在數線上怎麼畫（四張數線圖選一）
      { k: 'line', d: 1, n: 5, f: function (r, H, i) {
        var a = H.ri(r, -6, 6), op = OPS[(i + H.ri(r, 0, 3)) % 4], ok = codeOf(op), c = ok.split(',');
        var flipD = (c[0] === 'r' ? 'l' : 'r'), flipF = (c[1] === 'o' ? 'f' : 'o');
        return H.Q('不等式 ' + ineq(op, a) + ' 的解，在數線上要怎麼畫？',
          (op === '≥' || op === '≤' ? '有「＝」，' + F(a) + ' 也是解 → 實心點' : '沒有「＝」，' + F(a) + ' 不是解 → 空心點') + '；' + (c[0] === 'r' ? '比 ' + F(a) + ' 大 → 往右' : '比 ' + F(a) + ' 小 → 往左') + '。',
          H.mce(ok, [[c[0] + ',' + flipF, 'ineqe'], [flipD + ',' + c[1], 'ineqd'], [flipD + ',' + flipF, 'ineqd']], function (code) { return lineSVG(a, code); }), { a: a, op: op });
      } },
      // 最小／最大整數
      { k: 'edge', d: 1, n: 5, f: function (r, H, i) {
        var a = H.ri(r, -9, 12), op = OPS[i % 4], big = op === '＞' || op === '≥', eqk = op === '≥' || op === '≤';
        var ans = eqk ? a : big ? a + 1 : a - 1, wrong = eqk ? (big ? a + 1 : a - 1) : a;
        return H.Q('滿足 ' + ineq(op, a) + ' 的' + (big ? '最小' : '最大') + '整數是多少？',
          (eqk ? '有「＝」，' + F(a) + ' 本身就是解' : '沒有「＝」，' + F(a) + ' 不算') + '，所以' + (big ? '最小' : '最大') + '的整數是 <b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: [[wrong, eqk ? '≥、≤ 包含等號，' + F(a) + ' 自己就可以。' : '＞、＜ 不包含 ' + F(a) + ' 本身。', 'ineqe']] }), { a: a, op: op, big: big });
      } },
      // ---------- d2 ----------
      // 情境列不等式
      { k: 'form', d: 2, n: 6, f: function (r, H, i) {
        var c = (i + H.ri(r, 0, 1) * 6) % 7, s, A, B, op, C;
        if (c === 0) { A = H.ri(r, 2, 6); B = -H.ri(r, 1, 9); C = H.ri(r, 10, 40); op = '≥'; s = '一個數 x 的 ' + A + ' 倍減去 ' + (-B) + '，結果至少是 ' + C + '。'; }
        else if (c === 1) { A = 1; B = H.ri(r, 3, 20); C = H.ri(r, 21, 60); op = '＜'; s = '一個數 x 加上 ' + B + ' 以後，結果未滿 ' + C + '。'; }
        else if (c === 2) { B = H.ri(r, 2, 9) * 100; A = H.ri(r, 2, 9) * 10; C = H.ri(r, 12, 30) * 100; op = '＞'; s = '小安已經存了 ' + B + ' 元，之後每週再存 ' + A + ' 元，x 週後的存款超過 ' + C + ' 元。'; }
        else if (c === 3) { B = H.ri(r, 3, 9) * 100; A = H.ri(r, 15, 30) * 10; C = H.ri(r, 3, 6) * 1000; op = '≤'; s = '一箱蘋果，空箱子重 ' + B + ' 公克，每顆蘋果重 ' + A + ' 公克，裝了 x 顆以後總重量不超過 ' + C + ' 公克。'; }
        else if (c === 4) { A = H.R(1, 2); B = H.ri(r, 2, 15); C = H.ri(r, 16, 40); op = '＞'; s = '一個數 x 的一半再加上 ' + B + '，結果大於 ' + C + '。'; }
        else if (c === 5) { A = H.ri(r, 12, 36) * 5; B = H.ri(r, 6, 15) * 10; C = H.ri(r, 10, 20) * 100; op = '≤'; s = '一盒蛋捲 ' + A + ' 元，買 x 盒再加運費 ' + B + ' 元，總價不多於 ' + C + ' 元。'; }
        else { A = H.ri(r, 2, 6); B = H.ri(r, 10, 40); C = H.ri(r, 60, 150); op = '≥'; s = '每分鐘可以摺 ' + A + ' 隻紙鶴，已經摺好 ' + B + ' 隻，再摺 x 分鐘後，紙鶴的總數不少於 ' + C + ' 隻。'; }
        if (H.eq(A, B)) return null;
        var flipE = { '＞': '≥', '≥': '＞', '＜': '≤', '≤': '＜' }, flipD = { '＞': '＜', '≥': '≤', '＜': '＞', '≤': '≥' };
        var show = function (o) { return H.linText([o[0], o[1]], ['x']) + ' ' + o[2] + ' ' + F(o[3]); };
        var ok = [H.R(A), H.R(B), op, C];
        return H.Q(s + '<br>用不等式表示，是哪一個？', '先寫出用 x 表示的量：' + H.linText([A, B], ['x']) + '；「' + ({ '＞': '超過、大於', '≥': '至少、不少於', '＜': '未滿', '≤': '不超過、不多於' })[op] + '」用「' + op + '」，所以是 <b>' + show(ok) + '</b>。',
          H.mce(ok, [[[H.R(A), H.R(B), flipE[op], C], 'ineqword'], [[H.R(A), H.R(B), flipD[op], C], 'ineqword'], [[H.R(B), H.R(A), op, C], 'setup']], show), { c: c, s: s });
      } },
      // x ≤ a 的正整數有哪些（全選）
      { k: 'pos', d: 2, n: 6, f: function (r, H, i) {
        var kind = i % 4, a, op, sg, cand = [], z;
        if (kind < 2) { a = H.ri(r, 3, 5); op = kind ? '＜' : '≤'; sg = '正'; for (z = 0; z <= a + 2; z++) cand.push(z); }
        else { a = -H.ri(r, 3, 5); op = kind === 3 ? '＞' : '≥'; sg = '負'; for (z = a - 2; z <= 0; z++) cand.push(z); }
        var ok = function (x) { return (sg === '正' ? x > 0 : x < 0) && holds(x, op, a); }, q = H.set(cand, ok);
        q.oe = cand.map(function (x) { return ok(x) ? null : x === 0 ? 'read' : x === a ? 'ineqe' : 'ineqd'; });
        return H.Q('下面哪些是「' + ineq(op, a) + '」的' + sg + '整數解？（全部選出來）',
          (op === '≥' || op === '≤' ? F(a) + ' 本身也算' : F(a) + ' 本身不算') + '；0 不是正數也不是負數。所以是 ' + q.a.map(function (j) { return F(cand[j]); }).join('、') + '。',
          q, { a: a, op: op, sg: sg, cand: cand });
      } },
      // 正（負）整數解共有幾個
      { k: 'cnt', d: 2, n: 6, f: function (r, H, i) {
        var kind = i % 4, a = H.ri(r, 6, 25), op, sg, ans;
        if (kind < 2) { op = kind ? '＜' : '≤'; sg = '正'; ans = kind ? a - 1 : a; }
        else { a = -a; op = kind === 3 ? '＞' : '≥'; sg = '負'; ans = kind === 3 ? -a - 1 : -a; }
        var wrong = op === '≥' || op === '≤' ? ans - 1 : ans + 1;
        return H.Q('不等式 ' + ineq(op, a) + ' 的' + sg + '整數解共有幾個？',
          (sg === '正' ? '從 1 數到 ' + (op === '≤' ? a : a - 1) : '從 −1 數到 ' + F(op === '≥' ? a : a + 1)) + '（' + (op === '≥' || op === '≤' ? F(a) + ' 本身也算' : F(a) + ' 本身不算') + '），共 <b>' + ans + '</b> 個。',
          H.num(ans, { suf: '個', err: [[wrong, op === '≥' || op === '≤' ? '有「＝」，' + F(a) + ' 自己也要算進去。' : '沒有「＝」，' + F(a) + ' 自己不能算。', 'ineqe']] }), { a: a, op: op, sg: sg });
      } },
      // ---------- d3 ----------
      // 關於解的敘述，哪一個正確
      { k: 'stmt', d: 3, n: 3, f: function (r, H, i) {
        var a = H.pick(r, [-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]), op = OPS[(i + H.ri(r, 0, 3)) % 4], big = op === '＞' || op === '≥', eqk = op === '≥' || op === '≤';
        var e = eqk ? a : big ? a + 1 : a - 1, near = eqk ? (big ? a + 1 : a - 1) : a;
        var show = function (o) { return o[0] === 'only' ? ineq(op, a) + ' 的解只有 ' + F(o[1]) + ' 這一個' : ineq(op, a) + ' 的整數解中，' + (o[0] === 'min' ? '最小' : '最大') + '的是 ' + F(o[1]); };
        var ok = [big ? 'min' : 'max', e];
        return H.Q('關於不等式 ' + ineq(op, a) + '，下列敘述哪一個正確？',
          '不等式的解有無限多個。' + (eqk ? F(a) + ' 本身也是解' : F(a) + ' 本身不是解') + '，解往' + (big ? '右' : '左') + '一直延伸，所以只有' + (big ? '最小' : '最大') + '的整數 <b>' + F(e) + '</b>，沒有' + (big ? '最大' : '最小') + '的。',
          H.mce(ok, [[[ok[0], near], 'ineqe'], [[big ? 'max' : 'min', e], 'ineqd'], [['only', e], 'read']], show), { a: a, op: op });
      } },
      // 整數解恰好有 k 個，求端點 a
      { k: 'cntk', d: 3, n: 4, f: function (r, H, i) {
        var kind = i % 4, k = H.ri(r, 2, 9), op, sg, a;
        if (kind < 2) { op = kind ? '＜' : '≤'; sg = '正'; a = kind ? k + 1 : k; } else { op = kind === 3 ? '＞' : '≥'; sg = '負'; a = kind === 3 ? -k - 1 : -k; }
        var eqk = op === '≥' || op === '≤', wrong = eqk ? (sg === '正' ? a + 1 : a - 1) : (sg === '正' ? a - 1 : a + 1);
        return H.Q('已知 a 是整數，不等式 x ' + op + ' a 的' + sg + '整數解恰好有 ' + k + ' 個，a 是多少？',
          sg + '整數解是 ' + (sg === '正' ? '1、2、…、' + k : '−1、−2、…、' + F(-k)) + '。' + (eqk ? '有「＝」，a 自己也是解，所以 a＝' : '沒有「＝」，a 自己不是解，要再往外一格，所以 a＝') + '<b>' + F(a) + '</b>。',
          H.num(a, { neg: true, err: [[wrong, eqk ? '有「＝」，a 本身也算一個解。' : '沒有「＝」，a 本身不算解。', 'ineqe']] }), { k: k, op: op, sg: sg });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
