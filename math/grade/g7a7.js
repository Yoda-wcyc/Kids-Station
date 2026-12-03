/* 國一 七上 2-3 分數的四則運算（C2 章節包，2026-12-03；格式 math/grade/G7_FORMAT.md、規格 G7_MATH_SPEC.md §5-7）
   程式題 50（d1 20／d2 20／d3 10）。答案都是 nice()；數字全部原創；驗算 test/mg-verify/g7a7.js。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var M = function (x) { return F(x, 'mixed'); };
  var D = function (x) { return F(x, 'dec'); };
  var P = function (x) { return H.cmp(x, 0) < 0 ? '(' + F(x) + ')' : F(x); };
  var PM = function (x) { return H.cmp(x, 0) < 0 ? '(' + M(x) + ')' : M(x); };
  var neg = function (x) { return H.mul(x, -1); };
  var DEN = [2, 3, 4, 5, 6, 8, 9, 10, 12];
  // 真分數（最簡），s＝true 時是負的；分母只用漂亮分母
  function fr(r, s) { var d = H.pick(r, DEN), n = H.ri(r, 1, d - 1); return H.gcd(n, d) === 1 ? H.R(s ? -n : n, d) : null; }
  // 整數或分數（帶正負）
  function op(r) { return r() < 0.35 ? H.R(H.ri(r, 1, 9) * (r() < 0.5 ? -1 : 1)) : fr(r, r() < 0.5); }
  // 通分後的寫法（不約分）：−[[8/12]]
  function un(x, l) { var n = x[0] * l / x[1]; return (n < 0 ? '−' : '') + '[[' + Math.abs(n) + '/' + l + ']]'; }
  var pt = function (s) { return s.replace(/\[\[(\d+)\/(\d+)\]\]/g, '$1/$2'); };   // [[3/4]] → 3/4（純文字）
  var allNice = function (xs) { return xs.every(function (x) { return x && H.nice(x); }); };
  var keep = function (ans) { return function (e) { return !H.eq(e[0], ans); }; };
  var N = function (ans, err) { err = err.filter(keep(ans)); return err.length ? H.num(ans, { neg: true, simp: true, fr: 1, err: err }) : null; };   // fr：正確答案用分數顯示
  var MC = function (ans, wr) { var o = H.mce(ans, wr.filter(keep(ans))); return o && o.opts.length >= 3 ? o : null; };

  MG.unit({
    id: 'g7a7', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '負分數比大小：先通分，數線上越右邊越大；負數的分子越大，反而越小。',
        ex: '−[[2/3]] 和 −[[3/4]]：通分成 −[[8/12]]、−[[9/12]]，−[[9/12]] 離 0 比較遠，所以 <b>−[[3/4]] ＜ −[[2/3]]</b>。',
        why: '負數離 0 越遠越小；通分以後分母一樣，比分子就知道誰離 0 比較遠。' },
      { t: '加減：先通分，分母不變，只把分子相加減；負號可以看成分子的負號。',
        ex: '−[[5/6]]＋[[3/4]]＝−[[10/12]]＋[[9/12]]＝[[(−10)＋9/12]]＝<b>−[[1/12]]</b>。',
        why: '分母是「切成幾等份」，份數一樣大才能直接數份數；分母相加就變成另一種大小的份了。' },
      { t: '乘法：先決定正負號，再分子乘分子、分母乘分母，能約分先約；帶分數先化成假分數。',
        ex: '−1[[1/2]]×[[4/9]]＝−[[3/2]]×[[4/9]]＝<b>−[[2/3]]</b>。',
        why: '−1[[1/2]] 是 −(1＋[[1/2]])，整數和分數兩部分都是負的，不是 −1＋[[1/2]]。' },
      { t: '倒數與除法：兩數相乘等於 1，就互為倒數；除以一個數＝乘它的倒數。0 沒有倒數。',
        ex: '[[5/6]]÷(−[[10/9]])＝[[5/6]]×(−[[9/10]])＝<b>−[[3/4]]</b>。<br>−2[[1/2]] 的倒數：先化成 −[[5/2]]，倒數是 <b>−[[2/5]]</b>（正負號不變）。',
        why: '÷[[10/9]] 是問「裡面有幾個 [[10/9]]」，跟 ×[[9/10]] 一樣；倒數的正負號跟原數一樣，乘起來才會是 ＋1。' },
      { t: '四則混合：先括號、再乘除、最後加減；小數可以先化成分數再算。',
        ex: '[[1/2]]−0.75×[[2/3]]＝[[1/2]]−[[3/4]]×[[2/3]]＝[[1/2]]−[[1/2]]＝<b>0</b>。',
        why: '整數的運算規則，分數、小數完全一樣適用；0.25＝[[1/4]]、0.75＝[[3/4]]、1.5＝[[3/2]] 這幾個常用的要記熟。' },
      { t: '分配律可以簡算；繁分數就是「分子 ÷ 分母」。',
        ex: '([[5/6]]−[[3/4]])×(−24)＝[[5/6]]×(−24)−[[3/4]]×(−24)＝−20＋18＝<b>−2</b>。<br><span class="fr"><span class="fr-n">[[1/2]]＋[[1/3]]</span><span class="fr-d">[[5/6]]−[[1/2]]</span></span>＝[[5/6]]÷[[1/3]]＝<b>[[5/2]]</b>。',
        why: '先乘 24 可以把分母消掉，不用通分；繁分數的分數線就是除號，先把上下各自算好再相除。' }
    ],
    gens: [
      // ---------- d1 ----------
      // 負分數比大小（最後一題是負帶分數）
      { k: 'cmp', d: 1, n: 4, f: function (r, H, i) {
        var x = fr(r, true), y = fr(r, true); if (!x || !y || x[1] === y[1] || H.eq(x, y)) return null;
        var w = i === 3 ? H.ri(r, 1, 3) : 0; x = H.sub(x, w); y = H.sub(y, w);
        var s = H.cmp(x, y) > 0 ? '＞' : '＜', rev = s === '＞' ? '＜' : '＞', l = H.lcm(x[1], y[1]);
        var why = (w ? '整數部分一樣，比分數部分；' : '') + '通分：' + un(H.add(x, w), l) + '、' + un(H.add(y, w), l) + '，負數離 0 越遠越小，所以 ' + M(x) + ' ' + s + ' ' + M(y) + '。';
        return H.Q('比較大小：' + M(x) + ' ○ ' + M(y) + '，○ 裡要填哪一個？', why, H.mce(s, [[rev, 'cmpng'], ['＝', 'calc']]), { x: x, y: y });
      } },
      // 異分母加減（含負）
      { k: 'add', d: 1, n: 4, f: function (r, H, i) {
        var x = fr(r, r() < 0.5), y = fr(r, r() < 0.6); if (!x || !y || x[1] === y[1] || H.lcm(x[1], y[1]) > 60) return null;
        if (H.cmp(x, 0) > 0 && H.cmp(y, 0) > 0) x = neg(x);
        var sub = i % 2 === 1, ans = sub ? H.sub(x, y) : H.add(x, y), l = H.lcm(x[1], y[1]); if (!H.nice(ans) || H.eq(ans, 0)) return null;
        var o = sub ? '−' : '＋', bad = sub ? H.R(x[0] - y[0], x[1] - y[1]) : H.R(x[0] + y[0], x[1] + y[1]);
        return H.Q(F(x) + o + P(y) + '＝？', '先通分（分母 ' + l + '）：' + un(x, l) + o + '(' + un(y, l) + ')＝<b>' + F(ans) + '</b>。',
          N(ans, [[bad, '分母不能直接' + (sub ? '相減' : '相加') + '：先通分，分母不變、只算分子。', 'fradd']]), { x: x, y: y, sub: sub });
      } },
      // 乘法（後 2 題有負帶分數）
      { k: 'mul', d: 1, n: 4, f: function (r, H, i) {
        var x, y, wx, err;
        if (i < 2) { x = fr(r, r() < 0.5); y = fr(r, r() < 0.5); if (!x || !y) return null; if (H.cmp(x, 0) > 0 && H.cmp(y, 0) > 0) y = neg(y); }
        else { var w = H.ri(r, 1, 3), fp = fr(r, false); y = fr(r, r() < 0.4); if (!fp || !y) return null; x = neg(H.add(w, fp)); wx = H.add(-w, fp); }
        var ans = H.mul(x, y); if (!H.nice(ans)) return null;
        err = i < 2 ? [[neg(ans), '正負號：一正一負得負、兩個負得正。', 'frsg']] : [[H.mul(wx, y), '負帶分數的整數和分數兩部分都是負的；先化成假分數再乘。', 'frmix']];
        return H.Q(M(x) + '×' + PM(y) + '＝？', (i < 2 ? '' : M(x) + '＝' + F(x) + '，') + '先定正負號、能約先約：' + F(x) + '×' + P(y) + '＝<b>' + F(ans) + '</b>。', N(ans, err), { x: x, y: y });
      } },
      // 除法
      { k: 'div', d: 1, n: 4, f: function (r, H) {
        var x = fr(r, r() < 0.5), y = fr(r, r() < 0.5); if (!x || !y || H.eq(x, y)) return null;
        if (H.cmp(x, 0) > 0 && H.cmp(y, 0) > 0) x = neg(x);
        var ans = H.div(x, y); if (!H.nice(ans)) return null;
        return H.Q(F(x) + '÷' + P(y) + '＝？', '除以一個數＝乘它的倒數：' + F(x) + '×' + P(H.div(1, y)) + '＝<b>' + F(ans) + '</b>。',
          N(ans, [[H.mul(x, y), '除以分數要乘「倒數」，不是直接相乘。', 'frdiv'], [H.div(y, x), '只把除數倒過來，被除數不動。', 'frdiv']]), { x: x, y: y });
      } },
      // 倒數：負真分數、負假分數、負帶分數、小數
      { k: 'recip', d: 1, n: 4, f: function (r, H, i) {
        var x, show;
        if (i === 0) { x = fr(r, true); if (!x || x[0] === -1) return null; show = F(x); }
        else if (i === 1) { var d = H.pick(r, [2, 3, 4, 5, 6]), n = H.ri(r, d + 1, 3 * d); if (H.gcd(n, d) !== 1) return null; x = H.R(-n, d); show = F(x); }
        else if (i === 2) { var fp = fr(r, false); if (!fp) return null; x = neg(H.add(H.ri(r, 1, 3), fp)); show = M(x); }
        else { x = H.fromDec(H.pick(r, ['0.25', '0.4', '0.75', '1.25', '2.5', '0.8', '1.5', '0.6', '1.2', '0.125'])); if (r() < 0.5) x = neg(x); show = D(x); }
        var ans = H.div(1, x); if (!H.nice(ans) || !H.nice(x)) return null;
        var why = (i >= 2 ? show + '＝' + F(x) + '，' : '') + '分子分母對調，正負號不變：倒數是 <b>' + F(ans) + '</b>（' + F(x) + '×' + P(ans) + '＝1）。';
        return H.Q(show + ' 的倒數是多少？', why, N(ans, [[neg(ans), '倒數的正負號跟原數一樣（乘起來要是 ＋1）。', 'recip'], [neg(x), '倒數是分子分母對調，不是相反數。', 'recip']]), { x: x });
      } },
      // ---------- d2 ----------
      // 三項四則（含括號）
      { k: 'mix', d: 2, n: 6, f: function (r, H, i) {
        var a = op(r), b = op(r), c = op(r), form = i % 4, ans, bad, mid, q, why;
        if (!a || !b || !c || [a, b, c].every(function (x) { return x[1] === 1; })) return null;
        if (form === 0) { mid = H.mul(b, c); ans = H.add(a, mid); bad = H.mul(H.add(a, b), c); q = F(a) + '＋' + P(b) + '×' + P(c); why = '先乘：' + P(b) + '×' + P(c) + '＝' + F(mid) + '，再加：' + F(a) + '＋' + P(mid); }
        else if (form === 1) { mid = H.div(b, c); ans = H.sub(a, mid); bad = H.div(H.sub(a, b), c); q = F(a) + '−' + P(b) + '÷' + P(c); why = '先除：' + P(b) + '÷' + P(c) + '＝' + F(mid) + '，再減：' + F(a) + '−' + P(mid); }
        else if (form === 2) { mid = H.sub(a, b); ans = H.mul(mid, c); bad = H.sub(a, H.mul(b, c)); q = '(' + F(a) + '−' + P(b) + ')×' + P(c); why = '先算括號：' + F(a) + '−' + P(b) + '＝' + F(mid) + '，再乘：' + P(mid) + '×' + P(c); }
        else { mid = H.add(b, c); if (H.eq(mid, 0)) return null; ans = H.div(a, mid); bad = H.add(H.div(a, b), c); q = F(a) + '÷(' + F(b) + '＋' + P(c) + ')'; why = '先算括號：' + F(b) + '＋' + P(c) + '＝' + F(mid) + '，再除：' + F(a) + '÷' + P(mid); }
        if (!allNice([ans, mid])) return null;
        return H.Q(q + '＝？', why + '＝<b>' + F(ans) + '</b>。', N(ans, [[bad, '運算順序：先括號、再乘除、最後加減。', 'order']]), { form: form, a: a, b: b, c: c });
      } },
      // 小數和分數混算
      { k: 'dec', d: 2, n: 5, f: function (r, H, i) {
        var x = H.fromDec(H.pick(r, ['0.25', '0.75', '1.5', '0.5', '1.25', '0.4', '0.6', '2.5', '0.2', '1.2'])), y = fr(r, r() < 0.5), o = ['−', '×', '÷'][i % 3], ans, bad, e, msg;
        if (!y) return null; if (r() < 0.5) x = neg(x);
        if (o === '−') { ans = H.sub(x, y); bad = H.add(x, y); e = 'frsg'; msg = '減去負數要變成加；減去正數才是減。'; if (H.cmp(y, 0) > 0) { bad = H.sub(neg(x), y); msg = '第一個數的正負號不能丟。'; } }
        else if (o === '×') { ans = H.mul(x, y); bad = neg(ans); e = 'frsg'; msg = '正負號：一正一負得負、兩個負得正。'; }
        else { ans = H.div(x, y); bad = H.mul(x, y); e = 'frdiv'; msg = '除以分數要乘它的倒數。'; }
        if (!H.nice(ans) || H.eq(ans, 0)) return null;
        return H.Q(D(x) + o + P(y) + '＝？', '小數先化成分數：' + D(x) + '＝' + F(x) + '；' + F(x) + o + P(y) + '＝<b>' + F(ans) + '</b>。', N(ans, [[bad, msg, e]]), { x: x, y: y, o: o });
      } },
      // 負帶分數的加減
      { k: 'mixed', d: 2, n: 5, f: function (r, H, i) {
        var w1 = H.ri(r, 1, 3), f1 = fr(r, false), w2 = H.ri(r, 1, 3), f2 = fr(r, false); if (!f1 || !f2 || H.lcm(f1[1], f2[1]) > 24) return null;
        var x = neg(H.add(w1, f1)), y = H.add(w2, f2), sub = i % 2 === 1, o = sub ? '−' : '＋', ans = sub ? H.sub(x, y) : H.add(x, y), wx = H.add(-w1, f1);
        if (!H.nice(ans) || H.eq(ans, 0)) return null;
        return H.Q(M(x) + o + M(y) + '＝？', M(x) + '＝' + F(x) + '、' + M(y) + '＝' + F(y) + '：' + F(x) + o + F(y) + '＝<b>' + F(ans) + '</b>。（' + M(x) + '＝−' + w1 + '−' + F(f1) + '，整數和分數部分都是負的）',
          N(ans, [[sub ? H.sub(wx, y) : H.add(wx, y), '負帶分數是 −(整數＋分數)，分數部分也是負的。', 'frmix']]), { x: x, y: y, sub: sub });
      } },
      // 哪一個和 −a/b 一樣大（負號的位置）
      { k: 'sgn', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, 2, 12); if (a === b || H.gcd(a, b) !== 1) return null;
        var fq = function (n, d) { return '[[' + n + '/' + d + ']]'; };
        var ok = i % 2 ? fq(a, '−' + b) : fq('−' + a, b);
        var o = H.mce(ok, [[fq('−' + a, '−' + b), 'frsg'], ['−' + fq('−' + a, b), 'frsg'], [fq(a, b), 'frsg'], ['−' + fq(b, a), 'recip']], String);
        return H.Q('下面哪一個和 −' + fq(a, b) + ' 一樣大？', '負號放在分子、分母或整個分數前面都一樣，只能算一次：−' + fq(a, b) + '＝' + fq('−' + a, b) + '＝' + fq(a, '−' + b) + '。兩個負號就變成正的了。', o, { a: a, b: b });
      } },
      // ---------- d3 ----------
      // 分配律簡算
      { k: 'distr', d: 3, n: 4, f: function (r, H, i) {
        var ans, q, why, err;
        if (i % 2 === 0) {
          var c = fr(r, true), qq = H.pick(r, [3, 4, 5, 7, 9]), p = H.ri(r, 1, qq - 1), k = H.ri(r, 1, 2); if (!c || H.gcd(p, qq) !== 1) return null;
          var X = H.R(p, qq), Y = H.R(k * qq - p, qq); ans = H.mul(k, c);
          q = F(X) + '×' + P(c) + '＋' + F(Y) + '×' + P(c) + '＝？';
          why = '兩項都乘 ' + P(c) + '，用分配律提出來：(' + F(X) + '＋' + F(Y) + ')×' + P(c) + '＝' + k + '×' + P(c) + '＝<b>' + F(ans) + '</b>。';
          err = [[k, '提出來以後，還要再乘括號外的那個數。', 'distr'], [neg(ans), '正負號：乘以負數，結果要變號。', 'frsg']];
          return H.Q(q, why, N(ans, err), { form: 0, X: X, Y: Y, c: c });
        }
        var x = fr(r, r() < 0.5), y = fr(r, false); if (!x || !y || x[1] === y[1]) return null;
        var n = H.lcm(x[1], y[1]) * H.ri(r, 1, 2) * (r() < 0.5 ? -1 : 1); if (Math.abs(n) > 72) return null;
        ans = H.sub(H.mul(x, n), H.mul(y, n)); if (H.eq(ans, 0)) return null;
        q = '(' + F(x) + '−' + F(y) + ')×' + P(n) + '＝？（用分配律）';
        why = F(x) + '×' + P(n) + '−' + F(y) + '×' + P(n) + '＝' + F(H.mul(x, n)) + '−' + P(H.mul(y, n)) + '＝<b>' + F(ans) + '</b>。';
        return H.Q(q, why, N(ans, [[H.sub(H.mul(x, n), y), '括號外的數要乘進括號裡的每一項。', 'distr']]), { form: 1, x: x, y: y, n: n });
      } },
      // 繁分數（分子、分母各一個加減）
      { k: 'cplx', d: 3, n: 3, f: function (r, H) {
        var a = fr(r, r() < 0.3), b = fr(r, false), c = fr(r, false), d = fr(r, r() < 0.3); if (!a || !b || !c || !d) return null;
        var T = H.add(a, b), B = H.sub(c, d); if (H.eq(T, 0) || H.eq(B, 0)) return null;
        var ans = H.div(T, B); if (!allNice([T, B, ans])) return null;
        var big = '<span class="fr"><span class="fr-n">' + F(a) + '＋' + F(b) + '</span><span class="fr-d">' + F(c) + '−' + P(d) + '</span></span>';
        return H.Q('計算繁分數：' + big + '＝？', '分數線就是除號：分子 ' + F(a) + '＋' + F(b) + '＝' + F(T) + '，分母 ' + F(c) + '−' + P(d) + '＝' + F(B) + '，' + F(T) + '÷' + P(B) + '＝<b>' + F(ans) + '</b>。',
          N(ans, [[H.div(B, T), '是「分子÷分母」，上下不能倒過來。', 'frdiv'], [H.mul(T, B), '分數線是除號，不是乘號。', 'frdiv']]), { a: a, b: b, c: c, d: d },
          { pq: '計算繁分數：(' + pt(F(a) + '＋' + F(b)) + ')/(' + pt(F(c) + '−' + P(d)) + ')＝？' });   // 錯題清單的純文字版（plain() 會把上下兩排黏在一起）
      } },
      // 選擇：混合運算（錯選項來自運算順序、符號、乘除弄錯）
      { k: 'mixmc', d: 3, n: 3, f: function (r, H, i) {
        var a = op(r), b = fr(r, r() < 0.5), c = op(r), ans, wr, q; if (!a || !b || !c) return null;
        if (i === 0) { ans = H.sub(a, H.mul(b, c)); q = F(a) + '−' + P(b) + '×' + P(c); wr = [[H.mul(H.sub(a, b), c), 'order'], [H.add(a, H.mul(b, c)), 'frsg'], [H.sub(a, H.div(b, c)), 'frdiv']]; }
        else if (i === 1) { ans = H.mul(H.div(a, b), c); q = F(a) + '÷' + P(b) + '×' + P(c); wr = [[H.div(a, H.mul(b, c)), 'order'], [H.mul(H.mul(a, b), c), 'frdiv'], [neg(ans), 'frsg']]; }
        else { ans = H.add(a, H.div(b, c)); q = F(a) + '＋' + P(b) + '÷' + P(c); wr = [[H.div(H.add(a, b), c), 'order'], [H.add(a, H.mul(b, c)), 'frdiv'], [H.sub(a, H.div(b, c)), 'frsg']]; }
        if (!H.nice(ans)) return null;
        var st = i === 0 ? '先乘：' + P(b) + '×' + P(c) + '＝' + F(H.mul(b, c)) + '，再減：' + F(a) + '−' + P(H.mul(b, c))
          : i === 1 ? '由左到右，先除：' + F(a) + '÷' + P(b) + '＝' + F(H.div(a, b)) + '，再乘：' + P(H.div(a, b)) + '×' + P(c)
          : '先除：' + P(b) + '÷' + P(c) + '＝' + F(H.div(b, c)) + '，再加：' + F(a) + '＋' + P(H.div(b, c));
        return H.Q('計算 ' + q + '，答案是哪一個？', '先乘除、後加減（乘除由左到右）。' + st + '＝<b>' + F(ans) + '</b>。', MC(ans, wr), { form: i, a: a, b: b, c: c });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
