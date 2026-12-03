/* 國一 七下 3-1 比例式（N-7-9）—— C6 章節包（規格 _deploy/kids-member/docs/G7_MATH_SPEC.md §5-17；格式 math/grade/G7_FORMAT.md）
   程式題 40（d1 17／d2 15／d3 8；作者包 A4 另掛 12 題模板，d1 才不會掉到 30% 以下）。重點與題目全部原創；驗算 test/mg-verify/g7b6.js。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return F(x, 'dec'); };
  var rs = function (a, b) { return a + '：' + b; };
  // 兩個互質、不相等的 1～9
  function cp(r) { var p = H.ri(r, 1, 9), q = H.ri(r, 1, 9); return p !== q && H.gcd(p, q) === 1 ? [p, q] : null; }
  // 「x＋s」的寫法（s 可以是負的）
  var xs = function (s) { return 'x' + (s < 0 ? '−' + (-s) : '＋' + s); };
  // 兩項相乘的寫法：其中一項是 x 就寫成 5x
  var prod = function (a, b) { return a === 'x' ? b + 'x' : b === 'x' ? a + 'x' : a + '×' + b; };
  var lt = function (cs, vs) { return H.linText(cs, vs).replace(/ /g, ''); };
  var kt = function (c) { return c === 1 ? 'k' : c === -1 ? '−k' : F(c) + 'k'; };   // 係數 1 不寫：1k → k

  MG.unit({
    id: 'g7b6', pending: '待課本核對', e0: 'propk',
    cards: [
      { t: '比 a：b 讀作「a 比 b」，a 是前項、b 是後項；比值＝a÷b。前後項同乘或同除以一個不是 0 的數，比不變。',
        ex: '12：18 → 同除以 6 → <b>2：3</b>，比值是 [[2/3]]。<br>0.6：1.5 → 同乘以 10 → 6：15 → 同除以 3 → <b>2：5</b>。<br>[[2/3]]：[[3/4]] → 同乘以 12 → <b>8：9</b>。',
        why: '比值就是分數 [[前項/後項]]，分子、分母同乘同除，大小不變。忘了的話可以回看六上〈比與比值〉。' },
      { t: '比例式 a：b＝c：d 的意思是兩個比的比值相等；a、d 叫外項，b、c 叫內項。',
        ex: '2：3＝8：12，因為 [[2/3]]＝[[8/12]]。<br>外項是 2 和 12，內項是 3 和 8。',
        why: '「外」是寫在最外面的兩個數，「內」是夾在中間的兩個數。' },
      { t: '比例式最重要的性質：外項相乘＝內項相乘（ad＝bc）。',
        ex: '3：5＝x：20 → 外項 3×20＝內項 5×x → 60＝5x → <b>x＝12</b>。<br>驗算：3：5 和 12：20 的比值都是 [[3/5]]。',
        why: '[[a/b]]＝[[c/d]] 兩邊同乘 b×d，左邊剩 a×d、右邊剩 b×c，所以 ad＝bc。比的前後項不能對調，要不然算出來的就不是同一個比。' },
      { t: '連比 a：b：c：兩個比裡共同的那一項，要先化成一樣的數，才能連起來。',
        ex: 'a：b＝2：3，b：c＝4：5 → b 是 3 和 4，最小公倍數 12。<br>a：b＝8：12、b：c＝12：15 → <b>a：b：c＝8：12：15</b>。',
        why: '同一個 b 不能一下子是 3 份、一下子是 4 份；化成 12 份以後，大家用的是同一種「一份」。' },
      { t: '按比例分配：先算一共幾份，總數÷總份數＝1 份，再乘各自的份數。',
        ex: '把 360 元按 4：5 分給甲、乙：一共 9 份，1 份＝360÷9＝40 元 → 甲 4×40＝<b>160 元</b>，乙 5×40＝<b>200 元</b>。',
        why: '4：5 不是說甲拿 4 元，是把錢切成一樣大的 9 份，甲拿其中 4 份。可以先設甲 4k、乙 5k，4k＋5k＝360 → k＝40。' }
    ],
    gens: [
      // ---------- d1 ----------
      // 化成最簡整數比：整數、小數、分數輪流
      { k: 'simp', d: 1, n: 6, f: function (r, H, i) {
        var pq = cp(r); if (!pq) return null;
        var p = pq[0], q = pq[1], a, b, why, m;
        if (i % 3 === 0) { m = H.ri(r, 2, 12); a = H.R(p * m); b = H.R(q * m); why = '前後項同除以最大公因數 ' + m + '：' + rs(p * m, q * m) + '＝<b>' + rs(p, q) + '</b>。'; }
        else if (i % 3 === 1) {
          m = H.pick(r, [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 15]); a = H.R(p * m, 10); b = H.R(q * m, 10);
          if (a[1] === 1 && b[1] === 1) return null;
          why = '先同乘以 10' + (m > 1 ? '，變成整數比 ' + rs(p * m, q * m) + '，再同除以 ' + m : '') + '，得到 <b>' + rs(p, q) + '</b>。';
        } else {
          var d1 = H.pick(r, [2, 3, 4, 5, 6]), d2 = H.pick(r, [2, 3, 4, 5, 6]), n1 = H.ri(r, 1, d1 - 1), n2 = H.ri(r, 1, d2 - 1);
          if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) return null;
          a = H.R(n1, d1); b = H.R(n2, d2); var rr = H.div(a, b); p = rr[0]; q = rr[1];
          if (p === q || p > 30 || q > 30) return null;
          var L = H.lcm(d1, d2), A = H.mul(a, L)[0], B = H.mul(b, L)[0];
          why = '前後項同乘以分母的最小公倍數 ' + L + (H.gcd(A, B) > 1 ? '，變成整數比 ' + rs(A, B) + '，再同除以 ' + H.gcd(A, B) : '') + '，得到 <b>' + rs(p, q) + '</b>。';
        }
        return H.Q('把 ' + (i % 3 === 2 ? rs(F(a), F(b)) : rs(D(a), D(b))) + ' 化成最簡整數比。', why,   // 分數題照分數寫，解說講的分母才對得上
          H.nums([p, q], ['：', ''], { err: [[H.tup(q, p), '前項、後項的順序不能換。', 'ratio']] }), { a: a, b: b });
      } },
      // 解比例式：x 輪流在四個位置
      { k: 'solve', d: 1, n: 6, f: function (r, H, i) {
        var pq = cp(r); if (!pq) return null;
        var m1 = H.ri(r, 1, 8), m2 = H.ri(r, 2, 12); if (m1 === m2) return null;
        var t = [pq[0] * m1, pq[1] * m1, pq[0] * m2, pq[1] * m2], pos = i % 4, ans = t[pos], partner = 3 - pos;
        var oth = [0, 1, 2, 3].filter(function (j) { return j !== pos && j !== partner; });
        var wrong = H.div(t[partner] * t[oth[0]], t[oth[1]]);
        if (H.eq(wrong, ans)) return null;
        var s = t.map(function (v, j) { return j === pos ? 'x' : String(v); });
        var known = t[oth[0]] * t[oth[1]], outer = pos === 0 || pos === 3;
        return H.Q('解比例式：' + rs(s[0], s[1]) + '＝' + rs(s[2], s[3]) + '，x 是多少？',
          '外項相乘＝內項相乘：' + prod(s[0], s[3]) + '＝' + prod(s[1], s[2]) + '。<br>' + (outer ? t[partner] + 'x＝' + known : known + '＝' + t[partner] + 'x') + '，x＝' + known + '÷' + t[partner] + '＝<b>' + ans + '</b>。',
          H.num(ans, { err: [[wrong, '要外項乘外項、內項乘內項，不是隨便兩個數相乘。', 'propk']] }), { s: s });
      } },
      // 哪一個比和 a：b 相等
      { k: 'same', d: 1, n: 5, f: function (r, H) {
        var pq = cp(r); if (!pq) return null;
        var p = pq[0], q = pq[1], m0 = H.ri(r, 1, 4), m1 = H.ri(r, 2, 9), k = H.ri(r, 1, 6); if (m0 === m1) return null;
        var a = p * m0, b = q * m0;
        return H.Q('下列哪一個比和 ' + rs(a, b) + ' 相等？', rs(a, b) + ' 的前後項同乘或同除以同一個數，比才會相等：' + (m0 > 1 ? rs(a, b) + '＝' : '') + rs(p, q) + '＝<b>' + rs(p * m1, q * m1) + '</b>。前後項「同加」一個數，比就變了。',
          H.mce(rs(p * m1, q * m1), [[rs(q * m1, p * m1), 'ratio'], [rs(a + k, b + k), 'calc'], [rs(p * m1, b), 'calc']]), { a: a, b: b });
      } },
      // ---------- d2 ----------
      // 含 x 的比例式：(x＋s1)：a＝(x＋s2)：b 或 a：(x＋s1)＝b：(x＋s2)
      { k: 'solvex', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 2, 9), b = H.ri(r, 2, 9), t = H.ri(r, 1, 4), x = H.ri(r, -6, 15); if (a === b || !x) return null;
        var s1 = a * t - x, s2 = b * t - x; if (!s1 || !s2) return null;
        var wrong = H.div(b * s2 - a * s1, a - b), errs = [[wrong, '外項乘外項、內項乘內項，別乘錯對象。', 'propk']];
        if (!H.eq(-x, wrong)) errs.push([-x, '移項的時候要變號。', 'eqmov']);
        var X1 = '(' + xs(s1) + ')', X2 = '(' + xs(s2) + ')';
        var q = i % 2 === 0 ? rs(X1, a) + '＝' + rs(X2, b) : rs(a, X1) + '＝' + rs(b, X2);
        var eqn = i % 2 === 0 ? b + X1 + '＝' + a + X2 : a + X2 + '＝' + b + X1;
        return H.Q('解比例式：' + q + '，x 是多少？',
          '外項相乘＝內項相乘：' + eqn + '。<br>展開：' + (i % 2 === 0 ? lt([b, b * s1], ['x']) + '＝' + lt([a, a * s2], ['x']) + '，移項：' + lt([b - a, 0], ['x']) + '＝' + F(a * s2 - b * s1) : lt([a, a * s2], ['x']) + '＝' + lt([b, b * s1], ['x']) + '，移項：' + lt([a - b, 0], ['x']) + '＝' + F(b * s1 - a * s2)) + '，x＝<b>' + F(x) + '</b>。<br>驗算：' + (x + s1) + '：' + a + ' 和 ' + (x + s2) + '：' + b + ' 的比值都是 ' + t + '。',
          H.num(x, { neg: true, err: errs.filter(function (e) { return !H.eq(e[0], x); }) }), { a: a, b: b, s1: s1, s2: s2 });
      } },
      // 連比
      { k: 'cont', d: 2, n: 4, f: function (r, H, i) {
        var pq = cp(r), rs2 = cp(r); if (!pq || !rs2) return null;
        var p = pq[0], q = pq[1], u = rs2[0], s = rs2[1]; if (q === u) return null;
        var L = H.lcm(q, u), A = p * L / q, C = s * L / u, g = H.gcd(H.gcd(A, L), C), ans = [A / g, L / g, C / g];
        if (Math.max.apply(null, ans) > 90) return null;
        var nm = i % 2 ? ['甲', '乙', '丙'] : ['a', 'b', 'c'];
        var naive = [p, q, s], errs = ans.some(function (v, j) { return v !== naive[j]; }) ? [[H.tup(p, q, s), nm[1] + ' 在兩個比裡的數不一樣，要先化成相同的數再連起來。', 'calc']] : [];
        errs.push([H.tup(ans[2], ans[1], ans[0]), '要照 ' + nm.join('：') + ' 的順序寫。', 'ratio']);
        return H.Q(nm[0] + '：' + nm[1] + '＝' + rs(p, q) + '，' + nm[1] + '：' + nm[2] + '＝' + rs(u, s) + '，' + nm.join('：') + ' 的最簡整數比是多少？',
          nm[1] + ' 在兩個比裡分別是 ' + q + ' 和 ' + u + '，化成最小公倍數 ' + L + '：' + nm[0] + '：' + nm[1] + '＝' + rs(A, L) + '，' + nm[1] + '：' + nm[2] + '＝' + rs(L, C) + '。<br>' + (g > 1 ? '連起來 ' + A + '：' + L + '：' + C + '，同除以 ' + g + '，得到 <b>' : '連起來就是 <b>') + ans.join('：') + '</b>。',
          H.nums(ans, ['：', '：', ''], { err: errs }), { p: p, q: q, u: u, s: s });
      } },
      // 按比例分配：偶數題兩人、奇數題三人
      { k: 'share', d: 2, n: 4, f: function (r, H, i) {
        var it = H.pick(r, [['元', '元獎金'], ['顆', '顆彈珠'], ['張', '張貼紙'], ['公克', '公克麵粉']]), u = H.ri(r, 3, 30), ws, nm;
        if (i % 2 === 0) { var pq = cp(r); if (!pq) return null; ws = pq; nm = ['甲', '乙']; }
        else { ws = [H.ri(r, 1, 6), H.ri(r, 1, 6), H.ri(r, 1, 6)]; nm = ['甲', '乙', '丙']; if (H.gcd(H.gcd(ws[0], ws[1]), ws[2]) !== 1 || ws[0] === ws[1] && ws[1] === ws[2]) return null; }
        var tot = ws.reduce(function (s, w) { return s + w; }, 0), N = tot * u, ans = ws.map(function (w) { return w * u; });
        var rev = ans.slice().reverse(), errs = [];
        if (rev.some(function (v, j) { return v !== ans[j]; })) errs.push([H.tup.apply(null, rev), '份數要照 ' + nm.join('、') + ' 的順序對好。', 'ratio']);
        errs.push([H.R(N, ws.length), '不是平分，要照比例分。', 'calc']);
        return H.Q('把 ' + N + ' ' + it[1] + '按照' + nm.join('：') + '＝' + ws.join('：') + ' 分配，' + nm.join('、') + '依序各分到多少' + it[0] + '？',
          '一共 ' + ws.join('＋') + '＝' + tot + ' 份，1 份＝' + N + '÷' + tot + '＝' + u + ' ' + it[0] + '。<br>' + nm.map(function (n, j) { return n + ' ' + ws[j] + '×' + u + '＝' + ans[j]; }).join('，') + '（' + it[0] + '）。',
          H.nums(ans, ans.map(function () { return it[0]; }), { err: errs }), { w: ws, N: N });
      } },
      // 比例式改寫成哪一個等式（外項乘積＝內項乘積）
      { k: 'cross', d: 2, n: 3, f: function (r, H, i) {
        var pq = cp(r); if (!pq) return null;
        var m1 = H.ri(r, 1, 6), m2 = H.ri(r, 2, 9); if (m1 === m2) return null;
        var t = [pq[0] * m1, pq[1] * m1, pq[0] * m2, pq[1] * m2], pos = (i + 1) % 4;
        var s = t.map(function (v, j) { return j === pos ? 'x' : String(v); });
        var holds = function (o) { return o[0] === 'pp' ? t[o[1]] * t[o[2]] === t[o[3]] * t[o[4]] : t[o[1]] + t[o[2]] === t[o[3]] + t[o[4]]; };
        var show = function (o) { return o[0] === 'pp' ? prod(s[o[1]], s[o[2]]) + '＝' + prod(s[o[3]], s[o[4]]) : s[o[1]] + '＋' + s[o[2]] + '＝' + s[o[3]] + '＋' + s[o[4]]; };
        var ok = ['pp', 0, 3, 1, 2], bad = [['pp', 0, 1, 2, 3], ['pp', 0, 2, 1, 3], ['sm', 0, 3, 1, 2]];
        if (bad.some(holds)) return null;
        return H.Q('比例式 ' + rs(s[0], s[1]) + '＝' + rs(s[2], s[3]) + ' 可以改寫成哪一個等式？',
          '外項相乘＝內項相乘：外項是 ' + s[0] + ' 和 ' + s[3] + '，內項是 ' + s[1] + ' 和 ' + s[2] + '，所以 <b>' + show(ok) + '</b>。',
          H.mce(ok, bad.map(function (o) { return [o, 'propk']; }), show), { t: t, pos: pos });
      } },
      // ---------- d3 ----------
      // x：y＝a：b，求 (px＋qy)：(ux＋wy) 的比值
      { k: 'k', d: 3, n: 5, f: function (r, H) {
        var pq = cp(r); if (!pq) return null;
        var a = pq[0], b = pq[1], p = H.ri(r, 1, 3), q = H.ri(r, 1, 3), u = H.ri(r, 1, 3), w = H.pick(r, [-3, -2, -1, 1, 2, 3]);
        if (u * a + w * b === 0) return null;
        var ans = H.R(p * a + q * b, u * a + w * b); if (!H.nice(ans) || H.eq(ans, 1)) return null;
        var errs = [];
        if (u * b + w * a !== 0) errs.push([H.R(p * b + q * a, u * b + w * a), 'x 對應 ' + a + '、y 對應 ' + b + '，不要對調。', 'ratio']);
        errs.push([p * a + q * b, '這是前項；比值還要除以後項。', 'calc']);
        errs = errs.filter(function (e) { return !H.eq(e[0], ans); }); if (!errs.length) return null;
        var top = lt([p, q, 0], ['x', 'y']), bot = lt([u, w, 0], ['x', 'y']), T = p * a + q * b, B = u * a + w * b;
        return H.Q('已知 x：y＝' + rs(a, b) + '（x、y 都不是 0），(' + top + ')：(' + bot + ') 的比值是多少？',
          '設 x＝' + kt(a) + '、y＝' + kt(b) + '（k 不是 0）：<br>' + top + '＝' + kt(T) + '，' + bot + '＝' + kt(B) + '。<br>比值＝' + kt(T) + '÷' + (B < 0 ? '(' + kt(B) + ')' : kt(B)) + '＝<b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: errs }), { a: a, b: b, p: p, q: q, u: u, w: w });
      } },
      // x：y＝a：b，下列何者正確
      { k: 'rel', d: 3, n: 3, f: function (r, H, i) {
        var pq = cp(r); if (!pq || pq[0] < 2 || pq[1] < 2) return null;
        var a = pq[0], b = pq[1];
        var show = function (o) {
          if (o[0] === 'lin') return o[1] + 'x＝' + o[2] + 'y';
          if (o[0] === 'fr') return '[[x/y]]＝' + F(H.R(o[1], o[2]));
          if (o[0] === 'yx') return 'y＝' + F(H.R(o[1], o[2])) + 'x';
          return 'x 一定是 ' + o[1] + '，y 一定是 ' + o[2];
        };
        var sets = [
          [['lin', b, a], [['lin', a, b], 'ratio'], [['fr', b, a], 'ratio'], [['one', a, b], 'read']],
          [['fr', a, b], [['fr', b, a], 'ratio'], [['lin', a, b], 'ratio'], [['one', a, b], 'read']],
          [['yx', b, a], [['yx', a, b], 'ratio'], [['lin', a, b], 'ratio'], [['one', a, b], 'read']]
        ][i % 3];
        return H.Q('已知 x：y＝' + rs(a, b) + '（x、y 都不是 0），下列哪一個一定正確？',
          '外項相乘＝內項相乘：' + b + 'x＝' + a + 'y，也就是 [[x/y]]＝' + F(H.R(a, b)) + '、y＝' + F(H.R(b, a)) + 'x，所以 <b>' + show(sets[0]) + '</b> 正確。<br>x：y＝' + rs(a, b) + ' 只說兩數的比，x 也可以是 ' + 2 * a + '、y 是 ' + 2 * b + '。',
          H.mce(sets[0], sets.slice(1), show), { a: a, b: b });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
