/* 國一 七上 2-4 指數律（C2 章節包，2026-12-03；格式 math/grade/G7_FORMAT.md、規格 G7_MATH_SPEC.md §5-8）
   程式題 45（d1 18／d2 18／d3 9）。底數 2、3、5、10、−2；數字全部原創；驗算 test/mg-verify/g7a8.js。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', LET = ['ᵃ', 'ᵇ', 'ᶜ'];
  function sup(n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (c) { return SUP.charAt(+c); }); }
  var B = function (a) { return a < 0 ? '(' + F(a) + ')' : String(a); };                 // 底數（負的加括號）
  var pw = function (a, e) { return B(a) + (e === 1 ? '' : sup(e)); };                     // 2⁵、(−2)³
  var D = function (x) { return F(x, 'dec'); };
  // a 的 e 次方（e 可以是負的）→ 有理數
  function pv(a, e) { var p = Math.pow(a, Math.abs(e)); return e >= 0 ? H.R(p) : H.R(1, p); }
  function fac(n, ps) { return ps.map(function (p) { var e = 0; while (n % p === 0) { n /= p; e++; } return e; }); }
  function pfs(ps, es) { return ps.map(function (p, j) { return es[j] ? pw(p, es[j]) : ''; }).filter(Boolean).join('×'); }
  var keep = function (ans) { return function (e) { return !H.same(e[0], ans); }; };
  var MCS = function (ok, wr, q) { if (MG.plain(q).indexOf(ok) >= 0) return null; var o = H.mce(ok, wr.filter(keep(ok)), String); return o && o.opts.length >= 3 ? o : null; };

  MG.unit({
    id: 'g7a8', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '同底數相乘，指數相加：aᵐ×aⁿ＝a 的 (m＋n) 次方。',
        ex: '2³×2²＝(2×2×2)×(2×2)＝<b>2⁵</b>：3 個 2 再乘 2 個 2，一共 5 個 2。',
        why: '次方是在數「有幾個 a 相乘」，兩堆合在一起，個數相加；底數不會變。' },
      { t: '次方的次方，指數相乘：(aᵐ)ⁿ＝a 的 (m×n) 次方。',
        ex: '(2³)²＝2³×2³＝<b>2⁶</b>：2 組、每組 3 個 2，一共 3×2＝6 個。',
        why: '(aᵐ)ⁿ 是 n 個 aᵐ 相乘，每個 aᵐ 有 m 個 a，所以一共 m×n 個 a。' },
      { t: '乘積的次方，每個因數都要次方：(a×b)ⁿ＝aⁿ×bⁿ。',
        ex: '(2×5)³＝2³×5³＝8×125＝1000＝<b>10³</b>。<br>12³×18²＝(2²×3)³×(2×3²)²＝2⁶×3³×2²×3⁴＝<b>2⁸×3⁷</b>。',
        why: '(a×b)×(a×b)×(a×b) 裡有 3 個 a、3 個 b，乘法可以交換順序，把 a 放一起、b 放一起。' },
      { t: '同底數相除，指數相減：aᵐ÷aⁿ＝a 的 (m−n) 次方（m ≥ n）；a⁰＝1（a 不是 0）。',
        ex: '2⁵÷2³＝[[2×2×2×2×2/2×2×2]]＝<b>2²</b>；3⁴÷3⁴＝3⁰＝<b>1</b>。',
        why: '分子分母同樣的 a 約掉 n 個，剩下 m−n 個；全部約掉就剩 1，所以 a⁰＝1。注意是相減，不是相除。' },
      { t: '比大小：把指數化成一樣，再比底數；科學記號相乘除：前面的數和 10 的次方分開算，最後把前面的數調成 1～10。',
        ex: '2³⁰＝(2³)¹⁰＝8¹⁰，3²⁰＝(3²)¹⁰＝9¹⁰，所以 <b>2³⁰＜3²⁰</b>。<br>(2.5×10⁴)×(6×10³)＝15×10⁷＝<b>1.5×10⁸</b>。',
        why: '指數大不一定比較大，要先化成同指數或同底數才能比；15 不在 1～10 之間，要寫成 1.5×10，次方再加 1。' }
    ],
    // 學頁元件（U 包）：🎞️ M 把 2³×2² 拆開數個數
    learn: [{ steps: 'M' }],
    gens: [
      // ---------- d1（填指數）----------
      { k: 'mul', d: 1, n: 4, f: function (r, H, i) {
        var a = [2, 3, 10, -2][i], m = H.ri(r, 2, 7), n = H.ri(r, 2, 7); if (m === 2 && n === 2) return null;
        return H.Q(pw(a, m) + '×' + pw(a, n) + '＝' + B(a) + ' 的 □ 次方，□ 是多少？', '同底數相乘：' + m + ' 個 ' + B(a) + ' 再乘 ' + n + ' 個 ' + B(a) + '，一共 ' + m + '＋' + n + '＝<b>' + (m + n) + '</b> 個，指數相加。',
          H.num(m + n, { err: [[m * n, '同底數相乘，指數是相加，不是相乘。', 'explaw']] }), { a: a, m: m, n: n });
      } },
      { k: 'pw', d: 1, n: 4, f: function (r, H, i) {
        var a = [3, 5, 2, 10][i], m = H.ri(r, 2, 5), n = H.ri(r, 2, 5); if (m === 2 && n === 2) return null;
        return H.Q('(' + pw(a, m) + ')' + sup(n) + '＝' + a + ' 的 □ 次方，□ 是多少？', n + ' 組 ' + pw(a, m) + ' 相乘，每組 ' + m + ' 個 ' + a + '：一共 ' + m + '×' + n + '＝<b>' + (m * n) + '</b> 個，指數相乘。',
          H.num(m * n, { err: [[m + n, '次方的次方，指數要相乘，不是相加。', 'explaw']] }), { a: a, m: m, n: n });
      } },
      { k: 'prd', d: 1, n: 3, f: function (r, H, i) {
        var p = [[2, 5], [3, 2], [5, 3]][i], e = H.ri(r, 2, 4), n = H.ri(r, 2, 4); if (e === 2 && n === 2) return null;
        return H.Q('(' + pw(p[0], e) + '×' + p[1] + ')' + sup(n) + '＝' + p[0] + ' 的 □ 次方×' + pw(p[1], n) + '，□ 是多少？',
          '括號裡每個因數都要 ' + n + ' 次方：(' + pw(p[0], e) + ')' + sup(n) + '×' + pw(p[1], n) + '，' + pw(p[0], e) + ' 的 ' + n + ' 次方，指數 ' + e + '×' + n + '＝<b>' + (e * n) + '</b>。',
          H.num(e * n, { err: [[e + n, '(' + pw(p[0], e) + ')' + sup(n) + ' 是次方的次方，指數要相乘。', 'explaw']] }), { p: p, e: e, n: n });
      } },
      { k: 'dv', d: 1, n: 4, f: function (r, H, i) {
        var a = [2, 5, -2, 3][i], m = H.ri(r, 5, 9), n = H.ri(r, 2, m - 2), bad = m % n === 0 && m / n !== m - n ? m / n : m + n;
        return H.Q(pw(a, m) + '÷' + pw(a, n) + '＝' + B(a) + ' 的 □ 次方，□ 是多少？', '同底數相除：' + m + ' 個 ' + B(a) + ' 約掉 ' + n + ' 個，剩 ' + m + '−' + n + '＝<b>' + (m - n) + '</b> 個，指數相減。',
          H.num(m - n, { err: [[bad, '同底數相除，指數要相減。', 'explaw']] }), { a: a, m: m, n: n });
      } },
      // 選擇：aᵐ×aⁿ 等於哪一個
      { k: 'law', d: 1, n: 3, f: function (r, H, i) {
        var a = [2, 3, 5][i], m = H.ri(r, 2, 6), n = H.ri(r, 2, 6); if (m === n || m * n === m + n) return null;
        var q = pw(a, m) + '×' + pw(a, n) + ' 等於哪一個？';
        return H.Q(q, '同底數相乘，底數不變、指數相加：' + pw(a, m) + '×' + pw(a, n) + '＝' + a + ' 的 ' + m + '＋' + n + ' 次方＝' + pw(a, m + n) + '。',
          MCS(pw(a, m + n), [[pw(a, m * n), 'explaw'], [pw(a * a, m + n), 'expbase'], [pw(a * a, m * n), 'expbase']], q), { a: a, m: m, n: n });
      } },
      // ---------- d2 ----------
      // 化成 2ᵃ×3ᵇ（×5ᶜ）
      { k: 'form', d: 2, n: 6, f: function (r, H, i) {
        var ps = i < 3 ? [2, 3] : [2, 3, 5], list = i < 3 ? [4, 6, 8, 9, 12, 16, 18, 24, 27, 36] : [6, 10, 12, 15, 18, 20, 30, 45];
        var A = H.pick(r, list), Bn = H.pick(r, list), m = H.ri(r, 2, 4), n = H.ri(r, 2, 4); if (A === Bn) return null;
        var fa = fac(A, ps), fb = fac(Bn, ps), es = ps.map(function (p, j) { return fa[j] * m + fb[j] * n; });
        if (es.some(function (e) { return !e || e > 20; })) return null;
        var naive = ps.map(function (p, j) { return (fa[j] ? fa[j] + m : 0) + (fb[j] ? fb[j] + n : 0); }), swap = ps.map(function (p, j) { return fa[j] * n + fb[j] * m; });
        var err = [[naive, '次方的次方，指數要相乘，不是相加。', 'explaw'], [swap, '每個數的次方要配對好，不要交換。', 'calc']].filter(function (e) { return e[0].join() !== es.join(); }).map(function (e) { return [H.tup.apply(null, e[0]), e[1], e[2]]; });
        if (!err.length) return null;
        var labs = ps.map(function (p, j) { return '（' + 'abc'.charAt(j) + '）'; });
        return H.Q(pw(A, m) + '×' + pw(Bn, n) + '＝' + ps.map(function (p, j) { return p + LET[j]; }).join('×') + '，' + labs.map(function (s) { return s.charAt(1); }).join('、') + ' 各是多少？',
          A + '＝' + pfs(ps, fa) + '、' + Bn + '＝' + pfs(ps, fb) + '；' + pw(A, m) + '＝' + pfs(ps, fa.map(function (e) { return e * m; })) + '、' + pw(Bn, n) + '＝' + pfs(ps, fb.map(function (e) { return e * n; })) + '；同底數相乘指數相加：<b>' + pfs(ps, es) + '</b>。',
          H.nums(es, labs, { err: err, as: pfs(ps, es) }), { A: A, m: m, B: Bn, n: n, ps: ps });
      } },
      // 用指數律算出值
      { k: 'val', d: 2, n: 6, f: function (r, H, i) {
        var a = H.pick(r, [2, 3, 5, -2]), form = i % 3, t = H.ri(r, 0, a === 5 ? 2 : 3), m, n, k, q, bad, why;
        if (form === 0) { m = H.ri(r, 2, 6); n = H.ri(r, 2, 6); k = m + n - t; if (k < 2) return null; q = pw(a, m) + '×' + pw(a, n) + '÷' + pw(a, k); bad = m * n - k; why = m + '＋' + n + '−' + k; }
        else if (form === 1) { m = H.ri(r, 2, 3); n = H.ri(r, 2, 3); k = m * n - t; if (k < 2) return null; q = '(' + pw(a, m) + ')' + sup(n) + '÷' + pw(a, k); bad = m + n - k; why = m + '×' + n + '−' + k; }
        else { n = H.ri(r, 2, 4); k = H.ri(r, 2, 4); m = n + t - k; if (m <= n || m < 2) { m = n + k + t; q = pw(a, m) + '÷' + pw(a, n) + '÷' + pw(a, k); bad = m - (n - k); why = m + '−' + n + '−' + k; } else { q = pw(a, m) + '÷' + pw(a, n) + '×' + pw(a, k); bad = m - (n + k); why = m + '−' + n + '＋' + k; } }
        var ans = pv(a, t), err = [[pv(a, bad), '指數律：相乘指數相加、相除指數相減、次方的次方指數相乘；由左到右算。', 'explaw']];
        if (t === 0) err.push([0, '不是 0 的數，0 次方是 1。', 'pow0']);
        err = err.filter(keep(ans)); if (!err.length) return null;
        return H.Q(q + '＝？', '指數：' + why + '＝' + t + '，所以是 ' + (t === 1 ? '' : pw(a, t) + '＝') + '<b>' + F(ans) + '</b>。', H.num(ans, { neg: a < 0, err: err }), { a: a, form: form, m: m, n: n, k: k, q: q });
      } },
      // 選擇：哪一個和這個式子相等
      { k: 'lawmc', d: 2, n: 6, f: function (r, H, i) {
        var form = i % 3, a, b, m, n, k, q, ok, wr;
        if (form === 0) { a = H.pick(r, [2, 3, 5]); m = H.ri(r, 2, 4); n = H.ri(r, 2, 3); k = H.ri(r, 1, 4); q = '(' + pw(a, m) + ')' + sup(n) + '×' + pw(a, k); ok = pw(a, m * n + k); wr = [[pw(a, m + n + k), 'explaw'], [pw(a, m * n * k), 'explaw'], [pw(a, (m + n) * k), 'explaw']]; }
        else if (form === 1) { var p = H.pick(r, [[2, 5], [2, 3], [3, 5], [2, 7]]); a = p[0]; b = p[1]; m = H.ri(r, 2, 6); q = pw(a, m) + '×' + pw(b, m); ok = pw(a * b, m); wr = [[pw(a * b, 2 * m), 'explaw'], [pw(a + b, m), 'expbase'], [pw(a * b, m * m), 'explaw']]; }
        else { a = H.pick(r, [2, 3, 10]); m = H.ri(r, 6, 9); n = H.ri(r, 2, m - 2); k = H.ri(r, 2, 4); q = pw(a, m) + '÷' + pw(a, n) + '×' + pw(a, k); ok = pw(a, m - n + k); wr = [[pw(a, m - n - k), 'explaw'], [pw(a, m + n + k), 'explaw'], [pw(a, (m - n) * k), 'explaw']]; if (m - n - k < 1) wr.shift(); }
        q += ' 等於哪一個？';
        var why = form === 1 ? '指數一樣，底數相乘：' + pw(a, m) + '×' + pw(b, m) + '＝(' + a + '×' + b + ')' + sup(m) + '＝' + ok + '。' : '指數律（由左到右）：' + (form === 0 ? m + '×' + n + '＋' + k + '＝' + (m * n + k) : m + '−' + n + '＋' + k + '＝' + (m - n + k)) + '，所以是 ' + ok + '。';
        return H.Q(q, why, MCS(ok, wr, q), { form: form, a: a, b: b, m: m, n: n, k: k });
      } },
      // ---------- d3 ----------
      // 比大小：化成同指數
      { k: 'cmp', d: 3, n: 3, f: function (r, H) {
        var a, b, s, t, g, va, vb, M, N, ok = false;
        for (var z = 0; z < 300 && !ok; z++) {
          a = H.pick(r, [2, 3, 5, 6, 7]); b = H.pick(r, [2, 3, 5, 6, 7]); s = H.ri(r, 1, 3); t = H.ri(r, 1, 3); g = H.ri(r, 5, 15);
          va = Math.pow(a, s); vb = Math.pow(b, t); M = s * g; N = t * g;
          ok = a !== b && s !== t && va !== vb && M <= 60 && N <= 60 && (M > N) !== (va > vb);   // 指數大的反而比較小（陷阱）
        }
        if (!ok) return null;
        var sym = va > vb ? '＞' : '＜', rev = sym === '＞' ? '＜' : '＞';
        return H.Q('比較大小：' + pw(a, M) + ' ○ ' + pw(b, N) + '，○ 裡要填哪一個？',
          '化成同指數 ' + g + '：' + pw(a, M) + '＝' + (s === 1 ? '' : '(' + pw(a, s) + ')' + sup(g) + '＝') + pw(va, g) + '，' + pw(b, N) + '＝' + (t === 1 ? '' : '(' + pw(b, t) + ')' + sup(g) + '＝') + pw(vb, g) + '；指數一樣比底數，' + va + ' ' + sym + ' ' + vb + '，所以 ' + pw(a, M) + ' ' + sym + ' ' + pw(b, N) + '。',
          H.mce(sym, [[rev, 'explaw'], ['＝', 'calc']]), { a: a, M: M, b: b, N: N });
      } },
      // 科學記號乘除
      { k: 'sciop', d: 3, n: 3, f: function (r, H, i) {
        var CO = ['1.2', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '1.6', '2.4', '7.5', '3.5', '4.5'], sa = H.pick(r, CO), sb = H.pick(r, CO), a = H.fromDec(sa), b = H.fromDec(sb);
        var mul = i !== 1, m = i === 2 ? -H.ri(r, 2, 8) : H.ri(r, 3, 12), n = H.ri(r, 2, 9), c0 = mul ? H.mul(a, b) : H.div(a, b), k0 = mul ? m + n : m - n, c = c0, k = k0;
        if (H.cmp(c, 10) >= 0) { c = H.div(c, 10); k++; } else if (H.cmp(c, 1) < 0) { c = H.mul(c, 10); k--; }
        if (!k || !H.nice(c, 'sci') || H.cmp(c, 1) < 0 || H.cmp(c, 10) >= 0) return null;
        var err = [[[c0, k0], '前面的數要 ≥1 而且 ＜10，還要再調整。', 'sci'], [[c, mul ? m * n : m + n], mul ? '10 的次方相乘，指數要相加。' : '10 的次方相除，指數要相減。', 'explaw']].filter(function (e) { return !(H.eq(e[0][0], c) && e[0][1] === k); }).map(function (e) { return [H.tup(e[0][0], e[0][1]), e[1], e[2]]; });
        var o = mul ? '×' : '÷', q = '(' + sa + '×10' + sup(m) + ')' + o + '(' + sb + '×10' + sup(n) + ')';
        var why = '前面的數：' + sa + o + sb + '＝' + D(c0) + '；10 的次方：' + F(m) + (mul ? '＋' : '−') + (n < 0 ? '(' + F(n) + ')' : n) + '＝' + F(k0) + '。' + (k !== k0 ? D(c0) + '×10' + sup(k0) + '＝<b>' + D(c) + '×10' + sup(k) + '</b>（前面的數調成 1～10）。' : '答案 <b>' + D(c) + '×10' + sup(k) + '</b>。');
        return H.Q(q + ' 的結果寫成科學記號 □×10 的 □ 次方（前面的數 ≥1、＜10），兩格各是多少？', why,
          H.nums([c, k], ['×10 的', '次方'], { neg: true, nice: ['sci', null], err: err }), { a: sa, b: sb, m: m, n: n, mul: mul });
      } },
      // 解指數方程式（銜接代數）
      { k: 'solve', d: 3, n: 3, f: function (r, H, i) {
        var a = H.pick(r, [2, 3, 5]), m, n, t, ans, bad, q, why, msg;
        if (i === 0) { m = H.ri(r, 2, 7); n = H.ri(r, 2, 7); if (m * n === m + n) return null; ans = m + n; bad = m * n; q = a + 'ˣ＝' + pw(a, m) + '×' + pw(a, n); why = '右邊同底數相乘：' + pw(a, m + n) + '，所以 x＝' + m + '＋' + n; msg = '同底數相乘，指數相加。'; }
        else if (i === 1) { t = a === 5 ? 2 : a === 3 ? 3 : H.ri(r, 3, 6); m = H.ri(r, 2, 5); var V = Math.pow(a, t); ans = m + t; bad = t; q = a + 'ˣ÷' + pw(a, m) + '＝' + V; why = V + '＝' + pw(a, t) + '，同底數相除指數相減：x−' + m + '＝' + t + '，x＝' + m + '＋' + t; msg = V + ' 是 ' + pw(a, t) + '，還要把除掉的 ' + m + ' 加回去。'; }
        else { m = H.ri(r, 2, 4); ans = H.ri(r, 2, 5); n = m * ans; bad = n - m; q = '(' + a + 'ˣ)' + sup(m) + '＝' + pw(a, n); why = '次方的次方指數相乘：x×' + m + '＝' + n + '，x＝' + n + '÷' + m; msg = '次方的次方是指數相乘，要用除的找 x。'; }
        if (bad === ans) return null;
        return H.Q('如果 ' + q + '，那麼 x 是多少？', why + '＝<b>' + ans + '</b>。', H.num(ans, { err: [[bad, msg, i === 1 ? 'read' : 'explaw']] }), { form: i, a: a, m: m, n: n, t: t });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
