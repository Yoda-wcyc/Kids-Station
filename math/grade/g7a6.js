/* 國一 七上 2-2 最大公因數與最小公倍數（C2 章節包，2026-12-03；格式 math/grade/G7_FORMAT.md、規格 G7_MATH_SPEC.md §5-6）
   程式題 35（d1 16／d2 15／d3 4）＋重用 math/gcd-word.js 的 6 個模板（進階範圍、三個數，經 GW.make 出題、不重寫故事）＝41。
   gcd-word 題：瀏覽器要先載入 math/short-division.js、math/gcd-word.js（window.GW）；沒有 GW 時這 6 題不出（其他題 id 不受影響）。
   數字全部原創；驗算 test/mg-verify/g7a6.js。 */
(function (MG, GW) {
  'use strict';
  var H = MG.H;
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', LET = ['ᵃ', 'ᵇ', 'ᶜ'];
  function sup(n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (c) { return SUP.charAt(+c); }); }
  function pw(p, e) { return e === 1 ? String(p) : p + sup(e); }
  function pfs(fs) { return fs.filter(function (x) { return x[1] > 0; }).map(function (x) { return pw(x[0], x[1]); }).join('×'); }
  function val(fs) { return fs.reduce(function (s, x) { return s * Math.pow(x[0], x[1]); }, 1); }
  function prod(xs) { return xs.reduce(function (s, x) { return s * x; }, 1); }
  var g3 = function (a, b, c) { return H.gcd(H.gcd(a, b), c); }, l3 = function (a, b, c) { return H.lcm(H.lcm(a, b), c); };
  var nz = function (fs) { return fs.filter(function (x) { return x[1] > 0; }).length; };
  // 兩個數的指數表（同一組底數）：每個數至少 2 個底數；共同底數至少 1 個
  function pair(r, ps, hi) {
    var A = ps.map(function (p) { return [p, H.ri(r, 0, hi)]; }), B = ps.map(function (p) { return [p, H.ri(r, 0, hi)]; });
    var mn = ps.map(function (p, j) { return Math.min(A[j][1], B[j][1]); }), mx = ps.map(function (p, j) { return Math.max(A[j][1], B[j][1]); });
    if (nz(A) < 2 || nz(B) < 2 || mn.every(function (e) { return !e; }) || mn.join() === mx.join() || pfs(A) === pfs(B)) return null;
    return { A: A, B: B, mn: mn, mx: mx };
  }
  var ex = function (A) { return A.map(function (x) { return x[1]; }); };

  var gens = [
    // ---------- d1 ----------
    // 用標準分解式求 GCD 的指數
    { k: 'gcdpf', d: 1, n: 5, f: function (r, H, i) {
      var ps = i < 3 ? [2, 3, 5] : [2, 3, 7], P = pair(r, ps, 4); if (!P) return null;
      return H.Q('A＝' + pfs(P.A) + '，B＝' + pfs(P.B) + '。A 和 B 的最大公因數寫成 ' + ps.map(function (p, j) { return p + LET[j]; }).join('×') + '，a、b、c 各是多少？（沒有的底數，指數填 0）',
        '最大公因數：共同的底數、指數取小的。' + ps.map(function (p, j) { return p + ' 取 ' + P.mn[j]; }).join('、') + '，所以是 ' + pfs(ps.map(function (p, j) { return [p, P.mn[j]]; })) + '。',
        H.nums(P.mn, ['（a）', '（b）', '（c）'], { err: [[H.tup.apply(null, P.mx), '指數取大的是最小公倍數；最大公因數要取小的。', 'glexp']] }), { A: ex(P.A), B: ex(P.B), ps: ps });
    } },
    // 用標準分解式求 LCM 的指數
    { k: 'lcmpf', d: 1, n: 5, f: function (r, H, i) {
      var ps = i < 3 ? [2, 3, 5] : [2, 5, 7], P = pair(r, ps, 3); if (!P) return null;
      var sum = ps.map(function (p, j) { return P.A[j][1] + P.B[j][1]; });
      return H.Q('A＝' + pfs(P.A) + '，B＝' + pfs(P.B) + '。A 和 B 的最小公倍數寫成 ' + ps.map(function (p, j) { return p + LET[j]; }).join('×') + '，a、b、c 各是多少？',
        '最小公倍數：所有的底數都要、指數取大的。' + ps.map(function (p, j) { return p + ' 取 ' + P.mx[j]; }).join('、') + '，所以是 ' + pfs(ps.map(function (p, j) { return [p, P.mx[j]]; })) + '。',
        H.nums(P.mx, ['（a）', '（b）', '（c）'], { err: [[H.tup.apply(null, P.mn), '指數取小的是最大公因數；最小公倍數要取大的。', 'glexp'], [H.tup.apply(null, sum), '指數相加是 A×B，不是最小公倍數。', 'calc']] }), { A: ex(P.A), B: ex(P.B), ps: ps });
    } },
    // 選出互質的數對
    { k: 'copr', d: 1, n: 3, f: function (r, H) {
      var nc = H.ri(r, 2, 4), ps = [], seen = {}, t = 0;
      while (ps.length < 6 && t++ < 300) {
        var x, y;
        if (ps.length < nc) { x = H.ri(r, 4, 30); y = H.ri(r, 4, 40); if (H.gcd(x, y) !== 1) continue; }
        else { var g = H.pick(r, [2, 3, 5, 7]); x = g * H.ri(r, 2, 9); y = g * H.ri(r, 2, 9); }
        if (x === y) continue; if (x > y) { var s = x; x = y; y = s; }
        if (!seen[x + ',' + y]) { seen[x + ',' + y] = 1; ps.push([x, y]); }
      }
      if (ps.length < 6) return null;
      ps.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var lab = function (p) { return p[0] + ' 和 ' + p[1]; };
      return H.Q('下面哪些數對互質？（全部選出來）', '互質＝最大公因數是 1（沒有共同的質因數）：' + ps.map(function (p) { var g = H.gcd(p[0], p[1]); return lab(p) + (g === 1 ? '（互質）' : '（都是 ' + g + ' 的倍數）'); }).join('、') + '。',
        H.set(ps.map(lab), function (s) { var p = s.split(' 和 ').map(Number); return H.gcd(p[0], p[1]) === 1; }), { ps: ps });
    } },
    // 選擇：用標準分解式表示的 GCD／LCM（偶數題 LCM、奇數題 GCD）
    { k: 'pfmc', d: 1, n: 3, f: function (r, H, i) {
      var ps = [2, 3, 5, 7], sa = H.shuffle(ps, r).slice(0, 2), sb = H.shuffle(ps, r).slice(0, 2), com = sa.filter(function (p) { return sb.indexOf(p) >= 0; });
      if (com.length !== 1) return null;
      var A = ps.map(function (p) { return [p, sa.indexOf(p) >= 0 ? H.ri(r, 1, 3) : 0]; }), B = ps.map(function (p) { return [p, sb.indexOf(p) >= 0 ? H.ri(r, 1, 3) : 0]; });
      var by = function (fn) { return pfs(ps.map(function (p, j) { return [p, fn(A[j][1], B[j][1])]; })); };
      var both = function (a, b) { return a && b; };
      var gcd = by(function (a, b) { return Math.min(a, b); }), lcm = by(Math.max), unMin = by(function (a, b) { return both(a, b) ? Math.min(a, b) : a + b; }), comMax = by(function (a, b) { return both(a, b) ? Math.max(a, b) : 0; }), sum = by(function (a, b) { return a + b; });
      var head = 'A＝' + pfs(A) + '，B＝' + pfs(B) + '。A 和 B 的';
      var o = i % 2 === 0 ? H.mce(lcm, [[unMin, 'glexp'], [comMax, 'glexp'], [sum, 'calc'], [gcd, 'gl']], String) : H.mce(gcd, [[comMax, 'glexp'], [unMin, 'glexp'], [lcm, 'gl']], String);
      if (!o || o.opts.length < 3) return null;
      return H.Q(head + (i % 2 === 0 ? '最小公倍數' : '最大公因數') + '是哪一個？',
        i % 2 === 0 ? '最小公倍數：所有的底數都要、指數取大的 → ' + lcm + '。' : '最大公因數：只取共同的底數（' + com[0] + '）、指數取小的 → ' + gcd + '。', o, { A: ex(A), B: ex(B), ps: ps, kind: i % 2 === 0 ? 'lcm' : 'gcd' });
    } },
    // ---------- d2 ----------
    // 三個數的最大公因數
    { k: 'gcdt', d: 2, n: 4, f: function (r, H) {
      var g = H.ri(r, 2, 15), x = H.ri(r, 2, 20), y = H.ri(r, 2, 20), z = H.ri(r, 2, 20), a = g * x, b = g * y, c = g * z;
      if (g3(x, y, z) !== 1 || x === y || y === z || x === z || Math.max(a, b, c) > 300) return null;
      var err = [[l3(a, b, c), '這是最小公倍數；「最大公因數」是三個數都能被它整除的最大數。', 'gl'], [H.gcd(a, b), '這只是前兩個數的最大公因數，第三個數也要能整除。', 'read']].filter(function (e) { return e[0] !== g; });
      return H.Q(a + '、' + b + '、' + c + ' 的最大公因數是多少？', a + '、' + b + '、' + c + ' 都是 ' + g + ' 的倍數（' + a + '＝' + g + '×' + x + '、' + b + '＝' + g + '×' + y + '、' + c + '＝' + g + '×' + z + '），' + x + '、' + y + '、' + z + ' 沒有共同的因數了，所以是 <b>' + g + '</b>。',
        H.num(g, { err: err }), { a: a, b: b, c: c });
    } },
    // 三個數的最小公倍數
    { k: 'lcmt', d: 2, n: 4, f: function (r, H) {
      var a = H.ri(r, 4, 30), b = H.ri(r, 4, 30), c = H.ri(r, 4, 30), L = l3(a, b, c), g = g3(a, b, c), P = a * b * c;
      if (a === b || b === c || a === c || L > 3000 || L === Math.max(a, b, c)) return null;
      var early = g * (a / g) * (b / g) * (c / g);   // 短除法「三個數沒有共同因數就停」
      var err = [[P, '三數相乘是公倍數，但不一定最小。', 'calc'], [early, '短除法要除到任兩個數都互質才停，不能三個數沒有共同因數就停。', 'pfmiss']].filter(function (e, j, s) { return e[0] !== L && (j === 0 || e[0] !== s[0][0]); });
      if (!err.length) return null;
      var f3 = function (n) { var out = []; [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].forEach(function (p) { var e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); }); return pfs(out); };
      return H.Q(a + '、' + b + '、' + c + ' 的最小公倍數是多少？', a + '＝' + f3(a) + '、' + b + '＝' + f3(b) + '、' + c + '＝' + f3(c) + '；所有底數、指數取大：' + f3(L) + '＝<b>' + L + '</b>。',
        H.num(L, { err: err }), { a: a, b: b, c: c });
    } },
    // 已知 GCD、LCM 和一個數，求另一個數
    { k: 'prod', d: 2, n: 4, f: function (r, H) {
      var g = H.ri(r, 2, 12), m = H.ri(r, 2, 9), n = H.ri(r, 2, 9); if (m === n || H.gcd(m, n) !== 1) return null;
      var a = g * m, b = g * n, L = g * m * n;
      return H.Q('兩個正整數的最大公因數是 ' + g + '、最小公倍數是 ' + L + '。其中一個數是 ' + a + '，另一個數是多少？',
        '兩個數：最大公因數×最小公倍數＝兩數相乘。' + g + '×' + L + '＝' + (g * L) + '，' + (g * L) + '÷' + a + '＝<b>' + b + '</b>。（檢查：' + a + ' 和 ' + b + ' 的最大公因數 ' + g + '、最小公倍數 ' + L + '。）',
        H.num(b, { err: [[L / a, '還要乘上最大公因數：另一個數＝最大公因數×最小公倍數÷' + a + '。', 'calc'], [L, '這是最小公倍數，不是另一個數。', 'gl']] }), { g: g, L: L, a: a });
    } },
    // 選擇：三個數的 GCD 或 LCM（偶數題 GCD、奇數題 LCM）
    { k: 'glmc', d: 2, n: 3, f: function (r, H, i) {
      var a, b, c, o;
      if (i % 2 === 0) {
        var g = H.ri(r, 2, 9), x = H.ri(r, 2, 12), y = H.ri(r, 2, 12), z = H.ri(r, 2, 12); a = g * x; b = g * y; c = g * z;
        if (g3(x, y, z) !== 1 || H.gcd(x, y) === 1 || x === y || y === z || x === z) return null;
        o = H.mce(g, [[l3(a, b, c), 'gl'], [H.gcd(a, b), 'read'], [Math.min(a, b, c), 'calc']]);
        if (!o || o.opts.length < 3) return null;
        return H.Q(a + '、' + b + '、' + c + ' 的最大公因數是哪一個？', '三個數都能被它整除的最大數：' + a + '、' + b + '、' + c + ' 都是 ' + g + ' 的倍數，除以 ' + g + ' 後是 ' + x + '、' + y + '、' + z + '，沒有共同因數了，所以是 ' + g + '。', o, { a: a, b: b, c: c, kind: 'gcd' });
      }
      a = H.ri(r, 4, 20); b = H.ri(r, 4, 20); c = H.ri(r, 4, 20); var L = l3(a, b, c);
      if (a === b || b === c || a === c || L > 2000 || L === Math.max(a, b, c)) return null;
      o = H.mce(L, [[g3(a, b, c), 'gl'], [a * b * c, 'calc'], [H.lcm(a, b), 'read']]);
      if (!o || o.opts.length < 3) return null;
      return H.Q(a + '、' + b + '、' + c + ' 的最小公倍數是哪一個？', '要同時是 ' + a + '、' + b + '、' + c + ' 的倍數、而且最小：' + L + '（' + L + '÷' + a + '＝' + (L / a) + '、' + L + '÷' + b + '＝' + (L / b) + '、' + L + '÷' + c + '＝' + (L / c) + '）。', o, { a: a, b: b, c: c, kind: 'lcm' });
    } },
    // ---------- d3 ----------
    // 選擇：已知 GCD、LCM，哪一組可能是這兩個數
    { k: 'twin', d: 3, n: 2, f: function (r, H) {
      var g = H.ri(r, 2, 8), m = H.ri(r, 2, 7), n = H.ri(r, 2, 7); if (m >= n || H.gcd(m, n) !== 1) return null;
      var L = g * m * n, lab = function (x, y) { return x + ' 和 ' + y; };
      var o = H.mce(lab(g * m, g * n), [[lab(g * m, L), 'gl'], [lab(g, g * m), 'read'], [lab(g * n, L), 'gl'], [lab(g, g * n), 'read']], String);
      if (!o || o.opts.length < 3) return null;
      return H.Q('兩個正整數的最大公因數是 ' + g + '、最小公倍數是 ' + L + '，下面哪一組可能是這兩個數？',
        '一個一個檢查：' + lab(g * m, g * n) + ' 的最大公因數是 ' + g + '、最小公倍數是 ' + L + '，對。' + lab(g * m, L) + ' 的最大公因數是 ' + (g * m) + '；' + lab(g, g * m) + ' 的最小公倍數只有 ' + (g * m) + '，都不對。', o, { g: g, L: L });
    } },
    // 公因數有幾個（＝最大公因數的因數個數）
    { k: 'cfac', d: 3, n: 2, f: function (r, H) {
      var ps = [2, 3, 5], P = pair(r, ps, 4); if (!P) return null;
      var cnt = prod(P.mn.map(function (e) { return e + 1; })), big = prod(P.mx.map(function (e) { return e + 1; })), pe = prod(P.mn.filter(function (e) { return e; }));
      var err = [[big, '這是最小公倍數的因數個數；公因數都是最大公因數的因數。', 'gl'], [pe, '指數要先加 1 再相乘（取 0 個也是一種）。', 'pfmiss']].filter(function (e) { return e[0] !== cnt; });
      if (!err.length) return null;
      var G = ps.map(function (p, j) { return [p, P.mn[j]]; });
      return H.Q('A＝' + pfs(P.A) + '，B＝' + pfs(P.B) + '。A 和 B 的正公因數一共有幾個？',
        '公因數都是最大公因數的因數。最大公因數＝' + pfs(G) + '，它的因數有 ' + G.filter(function (x) { return x[1]; }).map(function (x) { return '(' + x[1] + '＋1)'; }).join('×') + '＝<b>' + cnt + '</b> 個。',
        H.num(cnt, { err: err }), { A: ex(P.A), B: ex(P.B), ps: ps });
    } }
  ];

  // 重用 math/gcd-word.js 的模板（進階範圍）：k＝本節自己的代號，不 w 開頭（算本節程式題）
  function gw(k, tid, d) {
    return { k: k, d: d, n: 1, f: function (r, H) {
      var p = GW.make(tid, 'adv', r, 7); if (!p || p.time) return null;   // 7＝國一（class3 班名寫七年）
      var keys = p.keys, g = keys.reduce(H.gcd), L = keys.reduce(H.lcm), ans = p.ask.ans;
      var err = (p.kind === 'gcd' ? [[L, '這是最小公倍數；「平分、剪成最大」要找最大公因數。', 'gl']] : [[g, '這是最大公因數；「再一次同時、最少」要找最小公倍數。', 'gl']]);
      if (tid === 'rem') err.unshift([L, '別忘了把剩下的 ' + p.v[2] + ' 顆加回去。', 'read']);
      if (p.kind === 'lcm') err.push([prod(keys), '直接相乘是公倍數，但不一定最小。', 'calc']);
      err = err.filter(function (e, j, s) { return e[0] !== ans && s.map(function (x) { return x[0]; }).indexOf(e[0]) === j; });
      var extra = p.toks.some(function (t) { return t.role === 'dist'; }) ? '（題目裡有些數字用不到。）' : '';   // 模板刻意放的干擾數字，先講明
      return H.Q(p.text.replace(/\{(\d+)\}/g, function (m, j) { return p.v[+j]; }) + p.ask.q + extra, p.sol, H.num(ans, { suf: p.ask.unit, err: err }), { tid: tid, v: p.v });
    } };
  }
  if (GW) gens = gens.concat([gw('flag', 'flag', 2), gw('fruit', 'fruit3', 3), gw('team', 'class3', 3), gw('meet', 'meet3', 3), gw('pack', 'pack3', 3), gw('rem', 'rem', 3)]);

  MG.unit({
    id: 'g7a6', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '最大公因數：用標準分解式，取「共同的底數」，指數取小的。',
        ex: '72＝2³×3²、60＝2²×3×5 → 最大公因數＝2²×3＝<b>12</b>。',
        why: '公因數要同時能整除兩個數，每個底數最多只能取到兩個數裡比較少的那一份；5 只有 60 有，不能取。' },
      { t: '最小公倍數：取「所有的底數」，指數取大的。',
        ex: '72＝2³×3²、60＝2²×3×5 → 最小公倍數＝2³×3²×5＝<b>360</b>。',
        why: '公倍數要同時是兩個數的倍數，每個底數都要夠兩個數用，所以取大的，而且一個底數都不能漏。' },
      { t: '三個數也一樣；用短除法求三個數的最小公倍數，要除到「任兩個數都互質」才停。',
        ex: '12＝2²×3、18＝2×3²、30＝2×3×5 → 最大公因數＝2×3＝<b>6</b>，最小公倍數＝2²×3²×5＝<b>180</b>。',
        why: '像 4、6、9：三個數沒有共同因數，但 4 和 6 還有公因數 2、6 和 9 還有 3，這時停下來，最小公倍數就會算錯。' },
      { t: '互質：兩個數的最大公因數是 1。互質的兩個數，最小公倍數就是兩數相乘。',
        ex: '8＝2³、15＝3×5，沒有共同的質因數 → 8 和 15 互質，最小公倍數＝8×15＝<b>120</b>。',
        why: '沒有共同的底數，每個底數直接全部取，就是兩數相乘。' },
      { t: '兩個數：最大公因數 × 最小公倍數 ＝ 兩數相乘。（三個數不一定成立）',
        ex: '12 和 18：最大公因數 6、最小公倍數 36，6×36＝216＝12×18。',
        why: '每個底數，最大公因數取小的、最小公倍數取大的，小的＋大的＝兩個數的指數相加，剛好就是兩數相乘。' }
    ],
    // 學頁元件（U 包）：🎞️ L 後半（文氏圖找 GCD／LCM）
    learn: [{ steps: 'L', mode: 'venn' }],
    gens: gens
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'), typeof window !== 'undefined' ? window.GW : require('../gcd-word.js'));
