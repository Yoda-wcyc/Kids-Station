/* 國二 八下 3-3 三角形的全等性質（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：對應邊、對應角；SSS、SAS、ASA、AAS、RHS；用全等求長度和角度。不考：完整寫證明（g9a7）、相似（g9a3）、平行線的角（g8b10）、等腰三角形的性質（g8b8）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。每題都有圖，兩個三角形轉不同方向，長度和角度照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, O = [0, 0];
  var NM = [['ABC', 'DEF'], ['ABC', 'PQR'], ['PQR', 'STU'], ['DEF', 'XYZ'], ['GHK', 'ABC'], ['KLM', 'PQR']];
  var COLS = ['r', 'b', 'g'], P3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  var dg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  // 三個角 → 三個頂點 [A, B, C]（邊長照正弦的比例，最長邊約 10）
  function byAng(a, b) { var R = Math.PI / 180, c = 180 - a - b; return [G.on(O, 10 * Math.sin(c * R), b), O, [10 * Math.sin(a * R), 0]]; }
  function bySide(ab, bc, ca) { var t = G.sss(bc, ca, ab); return [t.A, t.B, t.C]; }
  var angs = function (T) { return [G.ang(T[1], T[0], T[2]), G.ang(T[0], T[1], T[2]), G.ang(T[0], T[2], T[1])]; };
  // 看得清楚、三個角都不一樣大（不是等腰，也避開 60、90 度）
  function good(T, lo) { var a = angs(T), s = a.slice().sort(function (x, y) { return x - y; }); return s[0] >= (lo || 34) && s[1] - s[0] >= 6 && s[2] - s[1] >= 6; }
  function rndA(r) { var a = H.ri(r, 36, 98), b = H.ri(r, 36, 98), c = 180 - a - b; return c < 36 || [a, b, c].some(function (x) { return x === 60 || x === 90 || x === 45; }) || !good(byAng(a, b)) ? null : [a, b, c]; }
  var SIDES = []; (function () { for (var a = 5; a < 13; a++) for (var b = a + 1; b < 14; b++) for (var c = b + 1; c < 15; c++) if (a + b > c + 1 && !(a === 5 && b === 7 && c === 8) && good(bySide(a, b, c))) SIDES.push([a, b, c]); })();
  // 全部的點一起轉 d 度（m＝先左右翻）
  function spin(p, d, m) { var o = {}; Object.keys(p).forEach(function (k) { o[k] = G.turn(m ? [-p[k][0], p[k][1]] : p[k], O, d); }); return o; }
  function rot(r, p) { return spin(p, H.ri(r, 0, 359), r() < 0.5); }
  function fg(p, o) { o.pt = p; o.w = o.w || 320; o.label = o.label || '三角形 ' + Object.keys(p).filter(function (k) { return /[A-Z]/.test(k); }).join('、'); return H.fig(o); }
  // 同一個三角形 T 畫兩次：左邊叫 n1、右邊叫 n2（照順序對應），方向不同，有一半的機會翻面
  function two(r, T, n1, n2) {
    var L = Math.max(G.dist(T[0], T[1]), G.dist(T[1], T[2]), G.dist(T[2], T[0])), a = H.ri(r, 0, 359), p = {}, x = 0;
    [[n1, a, false], [n2, a + H.ri(r, 60, 300), r() < 0.5]].forEach(function (s) {
      var q = T.map(function (t) { return G.turn(s[2] ? [-t[0], t[1]] : t, O, s[1]); }), X = q.map(function (t) { return t[0]; }), Y = q.map(function (t) { return t[1]; });
      var x0 = Math.min.apply(0, X), y0 = (Math.min.apply(0, Y) + Math.max.apply(0, Y)) / 2;
      q.forEach(function (t, i) { p[s[0][i]] = [t[0] - x0 + x, t[1] - y0]; }); x += Math.max.apply(0, X) - x0 + 0.42 * L;
    });
    return p;
  }
  // 兩個分開的三角形：角度的字要在三角形裡面、頂點的字要在外面、長度的字要明顯靠近自己那一邊，不是就換一組數字
  // 先看原本的排法合不合格（決定要不要重抽），再試避開角弧的排法；次序倒過來題目會變
  function fg2(p, o) {
    var s = okL(p, o, fg(p, Object.assign({ arcs: false }, o)));
    try { return okL(p, o, fg(p, o)); } catch (e) { if (!e.redo) throw e; return s; }
  }
  function okL(p, o, s) {
    var l = /<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/.exec(s).slice(1).map(Number), t = o.seg.map(function (x) { return x.slice(0, 3); }), a = p[t[0][0]], b = p[t[0][1]], k = Math.sqrt(Math.pow(l[2] - l[0], 2) + Math.pow(l[3] - l[1], 2)) / G.dist(a, b);
    var inn = function (q) { return t.some(function (T) { var z = [0, 1, 2].map(function (i) { var u = p[T[i]], v = p[T[(i + 1) % 3]]; return (v[0] - u[0]) * (q[1] - u[1]) - (v[1] - u[1]) * (q[0] - u[0]) > 0; }); return z[0] === z[1] && z[1] === z[2]; }); };
    var ds = function (q, u, v) { var d = G.dist(u, v), h = Math.max(0, Math.min(1, ((q[0] - u[0]) * (v[0] - u[0]) + (q[1] - u[1]) * (v[1] - u[1])) / d / d)); return G.dist(q, G.at(u, v, h)); };
    var far = function (q, w) { return !o.len.some(function (e) { var m = ds(q, p[e[0][0]], p[e[0][1]]); return e[1] === w && t.every(function (T) { return [0, 1, 2].every(function (i) { var c = T[i] + T[(i + 1) % 3]; return c === e[0] || c[1] + c[0] === e[0] || ds(q, p[c[0]], p[c[1]]) > 1.6 * m; }); }); }); };
    s.replace(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)</g, function (_, x, y, w) { var q = [a[0] + (x - l[0]) / k, a[1] - (y - 6 - l[1]) / k], e; if (/^[A-Z]$/.test(w) ? inn(q) : o.len ? far(q, w) : !inn(q)) { e = new Error('標字的位置會看錯'); e.redo = true; throw e; } });
    return s;
  }
  var sd = function (n, c) { return n[+c[0]] + n[+c[1]]; };                                          // 第 0、1 個頂點 → 'AB'
  var an = function (n, i) { return n[(i + 1) % 3] + n[i] + n[(i + 2) % 3]; };                        // 第 i 個角 → 'BAC'
  // 條件的寫法：'01'＝一組邊、'0'＝一組角、'2r'＝一組直角
  function ct(c, n, m) { return /r/.test(c) ? '∠' + n[+c[0]] + '＝∠' + m[+c[0]] + '＝90 度' : c.length === 1 ? '∠' + n[+c] + '＝∠' + m[+c] : sd(n, c) + '＝' + sd(m, c); }
  function pm(cs, q) { return cs.map(function (c) { return /r/.test(c) ? q[+c[0]] + 'r' : c.length === 1 ? String(q[+c]) : [q[+c[0]], q[+c[1]]].sort().join(''); }); }
  function marks(cs, n, m) {
    var o = { tick: [], ang: [], right: [] }, s = 0, a = 0;
    cs.forEach(function (c) { if (/r/.test(c)) o.right.push(an(n, +c[0]), an(m, +c[0])); else if (c.length === 1) { o.ang.push([an(n, +c), '', COLS[a]], [an(m, +c), '', COLS[a]]); a++; } else { s++; o.tick.push([sd(n, c), s], [sd(m, c), s]); } });
    o.seg = [n + n[0], m + m[0]]; return o;
  }
  var CASE = { SSS: ['01', '12', '02'], SAS: ['01', '1', '12'], ASA: ['0', '01', '1'], AAS: ['0', '1', '12'], RHS: ['2r', '01', '12'], SSA: ['01', '12', '0'], AAA: ['0', '1', '2'] };
  var rl = function (t) { return t + '性質'; }, rs = function (t) { return t.replace('性質', ''); };   // ASA、AAS 會被引擎當成字母相乘而「一樣大」，選項的值多加兩個字
  var join = function (cs, n, m) { return cs.map(function (c) { return ct(c, n, m); }).join('、'); };
  var pick3 = function (n, q) { return q.map(function (i) { return n[i]; }).join(''); };
  var ex = function (k, b) { return k + 'x' + (b < 0 ? '−' : '＋') + Math.abs(b); };
  var pos = function (es) { return es.filter(function (e) { return e[0] > 0 || Array.isArray(e[0]) && e[0][0] > 0; }); };
  var KITE = function (a, c) { var T = byAng(a, 180 - a - c), A = T[0], C = T[2], f = G.foot(T[1], A, C); return { A: A, B: T[1], C: C, D: G.at(T[1], f, 2) }; };   // AC 兩邊各一個，∠BAC＝a、∠BCA＝c

  // 重點卡用的固定圖
  var c1 = { A: [0.6, 3.6], B: [0, 0], C: [5, 0], D: [11.4, 3.6], E: [12, 0], F: [7, 0] };
  var kt = function (o) { return fg(spin(KITE(48, 30), 200), Object.assign({ w: 300 }, o)); };
  function vX() { var a = 40, b = 28, m = 10, R = Math.PI / 180, e = m * Math.sin(b * R) / Math.sin((a + b) * R), p = { A: O, B: G.on(O, m, 250), C: G.on(O, m, 250 + a), D: G.on(O, e, 250), E: G.on(O, e, 250 + a) }; p.F = G.meet(p.B, p.E, p.C, p.D); return p; }

  MG.unit({
    id: 'g8b7', pending: '待課本核對', e0: 'congmap',
    cards: [
      { t: '兩個三角形可以完全疊在一起，就是全等，記號是 ≅。頂點要照疊起來的順序寫。',
        ex: '△ABC ≅ △DEF：A 對 D、B 對 E、C 對 F。∠B＝80 度，∠E 就是 <b>80 度</b>；BC＝9，EF 就是 <b>9</b>。',
        why: '疊在一起的邊一樣長、疊在一起的角一樣大。順序寫對了，不看圖也知道誰對誰。',
        svg: fg(c1, { seg: ['ABCA', 'DEFD'], tick: [['AB', 1], ['DE', 1], ['BC', 2], ['EF', 2], ['CA', 3], ['FD', 3]] }) },
      { t: 'SSS：三邊都相等。SAS：兩邊和它們中間的「夾角」相等。這樣就全等。',
        ex: 'AB＝DE、∠B＝∠E、BC＝EF，∠B 夾在 AB 和 BC 中間，所以用 <b>SAS</b>。',
        why: '三邊固定，形狀就推不動。兩邊和夾角固定，兩個端點也固定了，第三邊只有一種連法。',
        svg: fg(c1, { seg: ['ABCA', 'DEFD'], tick: [['AB', 1], ['DE', 1], ['BC', 2], ['EF', 2]], ang: [['ABC', ''], ['DEF', '']] }) },
      { t: 'ASA：兩角和中間的「夾邊」相等。AAS：兩角和其中一角的對邊相等。這樣也全等。',
        ex: '∠A＝∠D、∠B＝∠E、BC＝EF。BC 不在 ∠A、∠B 中間，它是 ∠A 的對邊，所以用 <b>AAS</b>。',
        why: '兩個角一樣，用 180 度去減，第三個角也一樣。所以 AAS 可以換成 ASA。',
        svg: fg(c1, { seg: ['ABCA', 'DEFD'], tick: [['BC', 1], ['EF', 1]], ang: [['BAC', ''], ['EDF', ''], ['ABC', '', 'b'], ['DEF', '', 'b']] }) },
      { t: 'RHS：都是直角三角形，斜邊相等，再加一股相等，就全等。',
        ex: '斜邊都是 17、一股都是 8，另一股都是 √{17²−8²}＝<b>15</b>，三邊都一樣。',
        why: '有直角就能用畢氏定理，另一股會被算出來，所以其實三邊都固定了。',
        svg: fg({ A: [0, 8], B: [0, 0], C: [15, 0], D: [28, 15], E: [28, 0], F: [20, 0] }, { seg: ['ABCA', 'DEFD'], right: ['ABC', 'DEF'], len: [['AC', '17'], ['DF', '17'], ['AB', '8'], ['EF', '8']] }) },
      { t: '不夠的兩種：三個角相等（AAA）；兩邊和「不是夾角」的角相等（SSA）。',
        ex: '兩個三角形的角都是 40、60、80 度，一個大、一個小，<b>不一定全等</b>。',
        why: '角只管形狀，不管大小。SSA 的那兩邊，有一邊可以擺在兩個位置，可能畫出兩種三角形。',
        svg: (function () { var T = byAng(40, 60), p = {}; T.forEach(function (t, i) { p['ABC'[i]] = [t[0] * 0.6, t[1] * 0.6]; p['DEF'[i]] = [t[0] + 7, t[1]]; }); return fg(p, { seg: ['ABCA', 'DEFD'], ang: [['ABC', '60°'], ['DEF', '60°'], ['BAC', '', 'b'], ['EDF', '40°', 'b'], ['BCA', '', 'g'], ['EFD', '80°', 'g']] }); })() },
      { t: '兩個三角形有共用的邊或共用的角，就先賺到一個條件。',
        ex: 'AB＝AD、CB＝CD，AC 是共用的邊，三邊都相等，所以 △ABC ≅ △ADC（<b>SSS</b>）。',
        why: '同一條線段當然和自己一樣長。題目不一定會寫，要自己從圖上看出來。',
        svg: kt({ seg: ['ABCDA', ['AC', 'b']], tick: [['AB', 1], ['AD', 1], ['CB', 2], ['CD', 2]] }) }
    ],
    learn: [
      { steps: 'A', title: '先找三個條件，再搬角度', k: ['share', 'prf'], frames: [
        { t: 'AB＝AD、CB＝CD。∠BAC＝48 度、∠BCA＝30 度，要找 ∠D。∠D 在另一個三角形裡，那邊一個角都沒給。', svg: kt({ seg: ['ABCDA', 'AC'], tick: [['AB', 1], ['AD', 1], ['CB', 2], ['CD', 2]], ang: [['BAC', '48°'], ['BCA', '30°'], ['ADC', '？', 'b']] }) },
        { t: '題目給了兩組邊。還少一個條件：AC 是兩個三角形共用的邊，和自己一樣長。', m: 'AB＝AD、CB＝CD、AC＝AC', svg: kt({ seg: ['ABCDA', ['AC', 'b']], tick: [['AB', 1], ['AD', 1], ['CB', 2], ['CD', 2]] }) },
        { t: '三組邊都相等，用 SSS。寫的時候順序要對好：A 對 A、B 對 D、C 對 C。', m: '△ABC ≅ △ADC', svg: kt({ fill: ['ABC', 'ADC'], seg: ['ABCDA', 'AC'] }) },
        { t: '先在知道兩個角的三角形裡算 ∠B，再搬到對應的 ∠D。', m: '∠D＝∠B＝180−48−30＝102 度', svg: kt({ seg: ['ABCDA', 'AC'], ang: [['BAC', '48°'], ['BCA', '30°'], ['ABC', '102°', 'g'], ['ADC', '102°', 'b']] }) }] },
      { steps: 'B', title: '疊在一起的三角形，拆開來看', k: ['over'], frames: [
        { t: 'AB＝AC、AD＝AE。圖上線很多，先挑出要用的兩個三角形。', svg: fg(vX(), { seg: ['AB', 'AC', 'BE', 'CD'], tick: [['AD', 1], ['AE', 1]] }) },
        { t: '第一個是 △ABE：從 A 走到 B，再到 E。', svg: fg(vX(), { fill: ['ABE'], seg: ['AB', 'AC', 'CD', ['BE', 'r']] }) },
        { t: '第二個是 △ACD：從 A 走到 C，再到 D。它就是 △ABE 翻過來的樣子。', svg: fg(vX(), { fill: ['ACD'], seg: ['AB', 'AC', 'BE', ['CD', 'b']] }) },
        { t: '兩組邊相等，中間夾的 ∠A 是共用的，用 SAS。所以 ∠B 和 ∠C 一樣大。', m: '△ABE ≅ △ACD，∠ABE＝∠ACD', svg: fg(vX(), { seg: ['AB', 'AC', 'BE', 'CD'], tick: [['AD', 1], ['AE', 1]], ang: [['BAC', '', 'g'], ['ABE', ''], ['ACD', '']] }) }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'map', d: 1, n: 4, f: function (r, H, i) {
        var A = rndA(r); if (!A) return null; var N = NM[[0, 1, 4, 5][i]], n = N[0], m = pick3(N[1], P3[H.ri(r, 1, 5)]), p = two(r, byAng(A[0], A[1]), n, m), j = H.ri(r, 0, 2), k = (j + 1) % 3;
        if (i > 1) return H.Q('圖上記號一樣的邊，長度相等。寫成「△' + n + ' ≅ ？」的時候，問號要填哪一個？', '邊上的記號找出頂點：' + n[0] + ' 在 1 條線和 3 條線的邊中間，對到 ' + m[0] + '；同樣的方法，' + n[1] + ' 對 ' + m[1] + '、' + n[2] + ' 對 ' + m[2] + '。所以是 <b>△' + m + '</b>。',
          H.mce('△' + m, [['△' + m[0] + m[2] + m[1], 'congmap'], ['△' + m[1] + m[0] + m[2], 'congmap'], ['△' + m[2] + m[1] + m[0], 'congmap']]), { p: p, n: n },
          { svg: fg2(p, { seg: [n + n[0], m + m[0]], tick: [[n[0] + n[1], 1], [m[0] + m[1], 1], [n[1] + n[2], 2], [m[1] + m[2], 2], [n[2] + n[0], 3], [m[2] + m[0], 3]] }) });
        var S = i ? function (n, a) { return n[a] + n[(a + 1) % 3]; } : function (n, a) { return '∠' + n[a]; };
        return H.Q('△' + n + ' ≅ △' + m + '。' + S(n, j) + ' 的對應' + (i ? '邊' : '角') + '是哪一個？', '照頂點的順序對：' + n[0] + ' 對 ' + m[0] + '、' + n[1] + ' 對 ' + m[1] + '、' + n[2] + ' 對 ' + m[2] + '。所以 ' + S(n, j) + ' 對 <b>' + S(m, j) + '</b>。',
          H.mce(S(m, j), [[S(m, k), 'congmap'], [S(m, (j + 2) % 3), 'congmap'], [S(n, k), 'read']]), { p: p, n: n, m: m }, { svg: fg2(p, { seg: [n + n[0], m + m[0]] }) });
      } },
      { k: 'part', d: 1, n: 7, f: function (r, H, i) {
        var N = NM[i % 6], n = N[0], m = i < 2 ? N[1] : pick3(N[1], P3[H.ri(r, 1, 5)]), j = H.ri(r, 0, 2), o = { seg: [n + n[0], m + m[0]] }, T, p;
        var hd = '△' + n + ' ≅ △' + m + '，', map = n.split('').map(function (c, t) { return c + ' 對 ' + m[t]; }).join('、');
        if (i % 2 === 0) {
          var s = H.shuffle(H.pick(r, SIDES), r), E = ['01', '12', '20'], back = i === 4, a = back ? m : n, b = back ? n : m; p = two(r, bySide(s[0], s[1], s[2]), n, m);
          o.len = E.map(function (e, t) { return [sd(a, e), String(s[t])]; }).concat([[sd(b, E[j]), '？']]);
          return H.Q(hd + E.map(function (e, t) { return sd(a, e) + '＝' + s[t] + ' 公分'; }).join('，') + '。' + sd(b, E[j]) + ' 是幾公分？', '照順序對：' + map + '。' + sd(b, E[j]) + ' 對應 ' + sd(a, E[j]) + '，對應邊一樣長，是 <b>' + s[j] + '</b> 公分。',
            H.num(s[j], { suf: '公分', err: [1, 2].map(function (t) { var u = (j + t) % 3; return [s[u], '這是 ' + sd(a, E[u]) + ' 的長度。' + sd(b, E[j]) + ' 要照頂點的順序找，對的是 ' + sd(a, E[j]) + '。', 'congmap']; }) }), { p: p }, { svg: fg2(p, o) });
        }
        var A = rndA(r); if (!A) return null; p = two(r, byAng(A[0], A[1]), n, m); var k = (j + 1) % 3, l = (j + 2) % 3, a2 = i === 5 ? m : n, b2 = i === 5 ? n : m;
        o.ang = [[an(a2, j), A[j] + '°'], [an(a2, k), A[k] + '°', 'g'], [an(b2, j), '？', 'b']];
        return H.Q(hd + '∠' + a2[j] + '＝' + A[j] + ' 度，∠' + a2[k] + '＝' + A[k] + ' 度。∠' + b2[j] + ' 是幾度？', '照順序對：' + map + '。∠' + b2[j] + ' 對應 ∠' + a2[j] + '，對應角一樣大，是 <b>' + A[j] + '</b> 度。',
          dg(A[j], [[A[k], '這是 ∠' + a2[k] + '。∠' + b2[j] + ' 對的是 ∠' + a2[j] + '。', 'congmap'], [A[l], '這是第三個角。先照順序找對應角，這題不用算內角和。', 'congmap']]), { p: p }, { svg: fg2(p, o) });
      } },
      { k: 'cond', d: 1, n: 5, f: function (r, H, i) {
        var w = ['SAS', 'AAS', 'SSS', 'RHS', 'ASA'][i], N = NM[i], n = N[0], m = N[1], q = H.pick(r, P3), A; if (w === 'RHS') { var x = H.ri(r, 32, 40); A = [0, 0, 0]; A[q[2]] = 90; A[q[0]] = x; A[q[1]] = 90 - x; } else A = rndA(r); if (!A) return null;
        var cs = pm(CASE[w], q), p = two(r, byAng(A[0], A[1]), n, m), v = q.map(function (t) { return n[t]; }), S = cs.map(function (c) { return c.length > 1 ? sd(n, c) : ''; });
        var why = { SSS: '三組邊都相等', SAS: '∠' + v[1] + ' 剛好夾在 ' + S[0] + ' 和 ' + S[2] + ' 中間，是兩邊和夾角', ASA: S[1] + ' 剛好夾在 ∠' + v[0] + ' 和 ∠' + v[1] + ' 中間，是兩角和夾邊', AAS: S[2] + ' 不在 ∠' + v[0] + ' 和 ∠' + v[1] + ' 中間，它是 ∠' + v[0] + ' 的對邊，是兩角和一組對邊', RHS: '有直角，' + S[1] + ' 是斜邊，' + S[2] + ' 是一股' }[w];
        return H.Q('△' + n + ' 和 △' + m + ' 中，' + join(cs, n, m) + '。這三個條件剛好是哪一個全等性質？', why + '，所以是 <b>' + w + '</b>。',
          H.mce(rl(w), H.shuffle(['SSS', 'SAS', 'ASA', 'AAS', 'RHS'].filter(function (t) { return t !== w && !(w === 'RHS' && t === 'SAS'); }), r).sort(function (a, b) { var z = { SAS: 'ASA', ASA: 'AAS', AAS: 'ASA' }[w]; return (b === z) - (a === z); }).map(function (t) { return [rl(t), 'congssa']; }), rs), { p: p, n: n, m: m }, { svg: fg2(p, marks(cs, n, m)) });
      } },
      { k: 'bad', d: 1, n: 3, f: function (r, H, i) {
        var w = ['SSA', 'AAA', 'SSA'][i], N = NM[[0, 2, 3][i]], n = N[0], m = N[1], q = H.pick(r, P3), A = rndA(r); if (!A) return null; var T = byAng(A[0], A[1]), p = two(r, T, n, m), cs = pm(CASE[w], q);
        if (w === 'SSA' && (G.dist(T[q[1]], T[q[2]]) > 0.92 * G.dist(T[q[0]], T[q[1]]) || Math.abs(A[q[2]] - 90) < 10)) return null;   // 這時候真的畫得出兩種
        var bad = join(cs, n, m), wr = H.shuffle(['SSS', 'SAS', 'ASA', 'AAS'], r).slice(0, 3).map(function (t) { return [join(pm(CASE[t], H.pick(r, P3)), n, m), 'congssa']; });
        return H.Q('下面哪一組條件，「不能」確定 △' + n + ' 和 △' + m + ' 全等？', w === 'AAA' ? '三個角相等，只能說形狀一樣，可能一大一小。所以 <b>' + bad + '</b> 不能確定全等。' : '∠' + n[q[0]] + ' 不是 ' + sd(n, cs[0]) + ' 和 ' + sd(n, cs[1]) + ' 的夾角（夾角是 ∠' + n[q[1]] + '），這樣可能畫出兩種三角形。所以 <b>' + bad + '</b> 不能確定全等。',
          H.mce(bad, wr), { p: p, n: n, m: m }, { svg: fg2(p, { seg: [n + n[0], m + m[0]] }) });
      } },
      // ---------- d2 ----------
      { k: 'miss', d: 2, n: 5, f: function (r, H, i) {
        // [性質, 已經知道的, 要加的, 錯的…]
        var W = [['SAS', ['01', '0'], '02', ['12', '1', '2']], ['ASA', ['0', '1'], '01', ['12', '02', '2']], ['AAS', ['01', '0'], '2', ['1', '02', '12']], ['RHS', ['2r', '01'], '12', ['x', '0', '1']], ['', ['01', '0'], '12', ['02', '1', '2']]][i];
        var N = NM[[1, 3, 0, 5, 4][i]], n = N[0], m = N[1], q = H.pick(r, P3), A; if (i === 3) { var x = H.ri(r, 32, 40); A = [0, 0, 0]; A[q[2]] = 90; A[q[0]] = x; A[q[1]] = 90 - x; } else A = rndA(r); if (!A) return null;
        var T = byAng(A[0], A[1]), one = function (c) { return c === 'x' ? sd(n, pm(['12'], q)[0]) + '＝' + sd(m, pm(['02'], q)[0]) : ct(pm([c], q)[0], n, m); }, g = pm(W[1], q), ans = one(W[2]), v = q.map(function (t) { return n[t]; }), p = two(r, T, n, m);
        if (i === 4 && (G.dist(T[q[1]], T[q[2]]) > 0.92 * G.dist(T[q[0]], T[q[1]]) || Math.abs(A[q[2]] - 90) < 10)) return null;
        var S = function (c) { return sd(n, pm([c], q)[0]); };
        var why = ['SAS 要兩邊和夾角。∠' + v[0] + ' 的兩邊是 ' + S('01') + ' 和 ' + S('02') + '，還差 <b>' + ans + '</b>。', 'ASA 要兩角和中間的夾邊。∠' + v[0] + ' 和 ∠' + v[1] + ' 中間夾的是 ' + S('01') + '，還差 <b>' + ans + '</b>。', 'AAS 要兩個角，而且邊是其中一角的對邊。' + S('01') + ' 的對角是 ∠' + v[2] + '，還差 <b>' + ans + '</b>。', 'RHS 要直角、斜邊、一股。' + S('01') + ' 對著直角，是斜邊；還差一股，而且要對得起來：<b>' + ans + '</b>。', '加 <b>' + ans + '</b> 就變成兩邊和一個不是夾角的角，可能畫出兩種。其他三個分別是 SAS、ASA、AAS。'][i];
        return H.Q('△' + n + ' 和 △' + m + ' 中，已經知道 ' + join(g, n, m) + '。' + (i === 4 ? '再加哪一個條件，還是「不能」確定全等？' : '再加哪一個條件，就可以用 ' + W[0] + ' 說明 △' + n + ' ≅ △' + m + '？'), why,
          H.mce(ans, W[3].map(function (c) { return [one(c), c === 'x' ? 'congmap' : 'congssa']; })), { p: p, n: n, m: m, w: W[0] }, { svg: fg2(p, marks(g, n, m)) });
      } },
      { k: 'xx', d: 2, n: 5, f: function (r, H, i) {
        var N = NM[i], n = N[0], m = N[1], o = { seg: [n + n[0], m + m[0]] }, x = H.ri(r, 3, 9), k = H.ri(r, 2, 4), b = H.pick(r, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), s = k * x + b, hd = '△' + n + ' ≅ △' + m + '，', T, p, AB = sd(n, '01'), BC = sd(n, '12'), DE = sd(m, '01'), EF = sd(m, '12');
        if (i === 4) {
          x = H.ri(r, 12, 28); b = H.pick(r, [-12, -8, -6, 5, 7, 10, 14]); s = k * x + b; var a2 = H.ri(r, 36, 95); if (s < 36 || s > 98 || 180 - s - a2 < 36 || s === 60 || !good(byAng(s, a2))) return null; p = two(r, byAng(s, a2), n, m);
          o.ang = [[an(n, 0), ''], [an(n, 1), a2 + '°', 'g'], [an(m, 0), s + '°', 'b']];
          return H.Q(hd + '∠' + n[0] + '＝(' + ex(k, b) + ') 度，∠' + n[1] + '＝' + a2 + ' 度，∠' + m[0] + '＝' + s + ' 度。x 是多少？', '∠' + n[0] + ' 對應 ∠' + m[0] + '，一樣大：' + ex(k, b) + '＝' + s + '，' + k + 'x＝' + (s - b) + '，x＝<b>' + x + '</b>。',
            H.num(x, { err: pos([[H.R(a2 - b, k), '∠' + n[0] + ' 對的是 ∠' + m[0] + '，不是 ∠' + n[1] + '。', 'congmap'], [H.R(s + b, k), '把 ' + Math.abs(b) + ' 搬到另一邊，加減要相反。', 'eqmov'], [s, '這是角度，題目問的是 x。', 'setx']]) }), { p: p }, { svg: fg2(p, o) });
        }
        if (s < 7 || s > 26) return null;
        if (i === 1) {
          var k2 = H.ri(r, 1, k - 1), b2 = s - k2 * x; if (!b2 || Math.abs(b2) > 15) return null; var s2 = H.ri(r, Math.ceil(s * 0.7), Math.floor(s * 1.4)), s3 = H.ri(r, Math.ceil(s * 0.7), Math.floor(s * 1.4)); if (Math.abs(s2 - s3) < 2 || !good(T = bySide(s, s2, s3))) return null; p = two(r, T, n, m); var e2 = (k2 === 1 ? '' : k2) + ex('', b2);
          o.len = [[AB, ex(k, b)], [DE, e2]];
          return H.Q(hd + AB + '＝(' + ex(k, b) + ') 公分，' + DE + '＝(' + e2 + ') 公分。x 是多少？', AB + ' 對應 ' + DE + '，一樣長：' + ex(k, b) + '＝' + e2 + '。把 x 集中到左邊，' + (k - k2 === 1 ? '' : k - k2 + 'x＝' + (b2 - b) + '，') + 'x＝<b>' + x + '</b>。',
            H.num(x, { err: pos([[H.R(b2 + b, k - k2), '把 ' + Math.abs(b) + ' 搬到另一邊，加減要相反。', 'eqmov'], [H.R(b2 - b, k + k2), '右邊的 ' + (k2 === 1 ? '' : k2) + 'x 搬到左邊，要用減的。', 'eqmov'], [s, '這是邊長，題目問的是 x。', 'setx']]) }), { p: p }, { svg: fg2(p, o) });
        }
        var kk = H.ri(r, 1, 3), bb = H.ri(r, 1, 9), t2 = i === 3 ? kk * x + bb : H.ri(r, Math.ceil(s * 0.7), Math.floor(s * 1.4)), t3 = H.ri(r, Math.ceil(s * 0.7), Math.floor(s * 1.4)); if (t2 === s || i !== 3 && t2 === s + 2 * b || !good(T = bySide(s, t2, t3))) return null; p = two(r, T, n, m);
        if (i === 3) {
          var e3 = (kk === 1 ? '' : kk) + ex('', bb); if (kk === 2 && bb === x) return null; o.len = [[AB, ex(k, b)], [DE, String(s)], [EF, e3], [BC, '？']];
          return H.Q(hd + AB + '＝(' + ex(k, b) + ') 公分，' + DE + '＝' + s + ' 公分，' + EF + '＝(' + e3 + ') 公分。' + BC + ' 是幾公分？', AB + '＝' + DE + '：' + ex(k, b) + '＝' + s + '，x＝' + x + '。' + BC + '＝' + EF + '＝' + (kk === 1 ? '' : kk + '×') + x + '＋' + bb + '＝<b>' + t2 + '</b> 公分。',
            H.num(t2, { suf: '公分', err: [[x, '這是 x，還要代進 ' + e3 + '。', 'setx'], [s, '這是 ' + DE + '。' + BC + ' 對的是 ' + EF + '。', 'congmap']] }), { p: p }, { svg: fg2(p, o) });
        }
        o.len = [[AB, ex(k, b)], [DE, String(s)], [EF, String(t2)]];
        return H.Q(hd + AB + '＝(' + ex(k, b) + ') 公分，' + DE + '＝' + s + ' 公分，' + EF + '＝' + t2 + ' 公分。x 是多少？', AB + ' 對應 ' + DE + '，一樣長：' + ex(k, b) + '＝' + s + '，' + k + 'x＝' + (s - b) + '，x＝<b>' + x + '</b>。',
          H.num(x, { err: pos([[H.R(t2 - b, k), AB + ' 對的是 ' + DE + '，不是 ' + EF + '。', 'congmap'], [H.R(s + b, k), '把 ' + Math.abs(b) + ' 搬到另一邊，加減要相反。', 'eqmov']]) }), { p: p }, { svg: fg2(p, o) });
      } },
      { k: 'ang', d: 2, n: 5, f: function (r, H, i) {
        var A = rndA(r); if (!A) return null; var N = NM[(i + 2) % 6], n = N[0], m = i < 2 ? N[1] : pick3(N[1], P3[H.ri(r, 1, 5)]), p = two(r, byAng(A[0], A[1]), n, m), z = H.shuffle([0, 1, 2], r), a = z[0], b = z[1], c = z[2], q = i % 2 ? m : n;   // 一個角在左、一個角在右
        return H.Q('△' + n + ' ≅ △' + m + '，∠' + n[a] + '＝' + A[a] + ' 度，∠' + m[b] + '＝' + A[b] + ' 度。∠' + q[c] + ' 是幾度？', '先把角搬到同一個三角形：' + (i % 2 ? '∠' + n[a] + ' 對應 ∠' + m[a] + '，∠' + m[a] + '＝' + A[a] : '∠' + m[b] + ' 對應 ∠' + n[b] + '，∠' + n[b] + '＝' + A[b]) + ' 度。∠' + q[c] + '＝180−' + A[a] + '−' + A[b] + '＝<b>' + A[c] + '</b> 度。',
          dg(A[c], [[A[a] + A[b], '還要用 180 度去減。', 'calc'], [180 - (i % 2 ? A[b] : A[a]), '另一個三角形給的角也要搬過來扣掉。', 'read'], [i % 2 ? A[a] : A[b], '這個角對應的不是 ∠' + q[c] + '，照頂點的順序再對一次。', 'congmap']]), { p: p },
          { svg: fg2(p, { seg: [n + n[0], m + m[0]], ang: [[an(n, a), A[a] + '°'], [an(m, b), A[b] + '°', 'g'], [an(q, c), '？', 'b']] }) });
      } },
      { k: 'share', d: 2, n: 4, f: function (r, H, i) {
        var a = H.ri(r, 28, 62), c = H.ri(r, 28, 62), b = 180 - a - c, p, o; if (Math.abs(a - c) < 6 || Math.abs(a - 60) < 2 || Math.abs(b - 90) < 5 || b === 60 || Math.abs(a - 45) < 2) return null;
        if (i === 0) {
          p = rot(r, KITE(a, c)); return H.Q('AB＝AD、CB＝CD。∠BAC＝' + a + ' 度，∠BCA＝' + c + ' 度。∠ADC 是幾度？', 'AC 是共用的邊，三邊都相等，△ABC ≅ △ADC（SSS）。∠ADC＝∠ABC＝180−' + a + '−' + c + '＝<b>' + b + '</b> 度。',
            dg(b, [[a + c, '還要用 180 度去減。', 'calc'], [a, '∠ADC 對應的是 ∠ABC，不是 ∠BAC。', 'congmap'], [360 - 2 * a - 2 * c, '這是 ∠ABC 和 ∠ADC 加起來，只要一個。', 'read']]), { p: p },
            { svg: fg(p, { seg: ['ABCDA', 'AC'], tick: [['AB', 1], ['AD', 1], ['CB', 2], ['CD', 2]], ang: [['BAC', a + '°'], ['BCA', c + '°', 'g'], ['ADC', '？', 'b']] }) });
        }
        if (i === 1) {
          if (180 - 2 * a - b <= 0 || 2 * a === b) return null; p = rot(r, KITE(a, c)); return H.Q('AB＝AD，AC 把 ∠BAD 平分成兩半。∠BAD＝' + 2 * a + ' 度，∠ABC＝' + b + ' 度。∠ACD 是幾度？', '∠BAC＝∠DAC＝' + a + ' 度，AC 共用，△ABC ≅ △ADC（SAS），所以 ∠ADC＝' + b + ' 度。∠ACD＝180−' + a + '−' + b + '＝<b>' + c + '</b> 度。',
            dg(c, [[180 - 2 * a - b, '∠BAD 是整個大角，三角形裡只有它的一半。', 'read'], [a, '∠ACD 對應的是 ∠ACB，不是 ∠BAC。', 'congmap'], [2 * c, '這是整個 ∠BCD，題目只問一半。', 'read']]), { p: p },
            { svg: fg(p, { seg: ['ABCDA', 'AC'], tick: [['AB', 1], ['AD', 1]], ang: [['BAC', ''], ['CAD', ''], ['ABC', b + '°', 'g'], ['ACD', '？', 'b']] }) });
        }
        if (i === 2) {
          var T = byAng(a, b); p = rot(r, { A: T[0], B: T[1], C: T[2], D: [T[0][0] + T[2][0] - T[1][0], T[0][1] + T[2][1] - T[1][1]] }); return H.Q('AB＝CD、BC＝DA。∠BAC＝' + a + ' 度，∠BCA＝' + c + ' 度。∠BAD 是幾度？', 'AC 是共用的邊，△ABC ≅ △CDA（SSS）。∠DAC 對應 ∠BCA，是 ' + c + ' 度。∠BAD＝' + a + '＋' + c + '＝<b>' + (a + c) + '</b> 度。',
            dg(a + c, [[2 * a, 'A 對的是 C，所以 ∠DAC 對應 ∠BCA，不是 ∠BAC。', 'congmap'], [c, '這是 ∠DAC，還要加上 ∠BAC。', 'read'], [180 - a - c, '這是 ∠ABC。', 'read']]), { p: p },
            { svg: fg(p, { seg: ['ABCDA', 'AC'], tick: [['AB', 1], ['CD', 1], ['BC', 2], ['DA', 2]], ang: [['BAC', a + '°'], ['BCA', c + '°', 'g']] }) });
        }
        p = rot(r, KITE(a, 90 - a)); if (a > 56 || a === 30) return null; return H.Q('∠ABC＝∠ADC＝90 度，AB＝AD。∠BAD＝' + 2 * a + ' 度。∠ACB 是幾度？', '都有直角，斜邊 AC 共用，AB＝AD，△ABC ≅ △ADC（RHS）。∠BAC 是 ∠BAD 的一半，' + a + ' 度。∠ACB＝90−' + a + '＝<b>' + (90 - a) + '</b> 度。',
          dg(90 - a, pos([[180 - 2 * a, '這是整個 ∠BCD，還要除以 2。', 'read'], [90 - 2 * a, '∠BAD 是整個大角，要先除以 2。', 'read'], [a, '這是 ∠BAC，不是 ∠ACB。', 'congmap']])), { p: p },
          { svg: fg(p, { seg: ['ABCDA', 'AC'], tick: [['AB', 1], ['AD', 1]], right: ['ABC', 'ADC'], ang: [['ACB', '？', 'b']] }) });
      } },
      // ---------- d3 ----------
      { k: 'over', d: 3, n: 4, f: function (r, H, i) {
        var p, R = Math.PI / 180;
        if (i < 2) {
          var a = H.ri(r, 38, 66), b = H.ri(r, 20, 38), e = 10 * Math.sin(b * R) / Math.sin((a + b) * R); if (e < 4 || e > 7.2 || a === 60 || Math.abs(a - 2 * b) < 3 || a + b === 90 || a + 2 * b > 160) return null;
          p = { A: O, B: [10, 0], C: G.on(O, 10, a), D: [e, 0], E: G.on(O, e, a) }; p.F = G.meet(p.B, p.E, p.C, p.D); p = rot(r, p);
          var hd = 'D 在 AB 上，E 在 AC 上，BE 和 CD 交於 F。AB＝AC、AD＝AE，∠BAC＝' + a + ' 度，∠ABE＝' + b + ' 度。', why = '∠A 是共用的角，△ABE ≅ △ACD（SAS），所以 ∠ACD＝∠ABE＝' + b + ' 度。∠BDC 是 △ACD 的外角：' + a + '＋' + b + '＝' + (i ? '' : '<b>') + (a + b) + (i ? '' : '</b>') + ' 度。';
          return H.Q(hd + (i ? '∠BFC' : '∠BDC') + ' 是幾度？', why + (i ? '∠BFC 是 △BDF 的外角：' + (a + b) + '＋' + b + '＝<b>' + (a + 2 * b) + '</b> 度。' : ''),
            dg(i ? a + 2 * b : a + b, i ? [[a + b, '這是 ∠BDC。∠BFC 是 △BDF 的外角，還要再加 ∠ABE。', 'extang'], [180 - a - 2 * b, '這是 ∠BFD，和 ∠BFC 合起來是 180 度。', 'extang'], [180 - a - b, '這是 ∠AEB。', 'read']] : [[180 - a - b, '這是 ∠ADC，和 ∠BDC 合起來是 180 度。', 'extang'], [a + 2 * b, '∠ABE 只要加一次，∠BDC 是 △ACD 的外角。', 'extang'], [b, '這是 ∠ACD，不是 ∠BDC。', 'congmap']]), { p: p },
            { svg: fg(p, { h: 280, seg: ['AB', 'AC', 'BE', 'CD'], tick: [['AD', 1], ['AE', 1]], ang: [['BAC', a + '°'], ['ABE', b + '°', 'g'], [i ? 'BFC' : 'BDC', '？', 'b']] }) });
        }
        if (i === 2) {
          var m = H.ri(r, 9, 16), s = H.ri(r, 3, m - 4), z = SIDES.filter(function (t) { return t.indexOf(m) >= 0; }), t; if (!z.length || 2 * s === m || m - s === 2 * s) return null; t = H.shuffle(H.pick(r, z).filter(function (u) { return u !== m; }), r); var T = bySide(t[0], m, t[1]), fl = r() < 0.5;
          p = { A: T[0], B: O, C: [m, 0], E: [s, 0], F: [m + s, 0], D: fl ? [m + s - T[0][0], -T[0][1]] : [T[0][0] + s, T[0][1]] }; p = rot(r, p);
          return H.Q('B、E、C、F 依序在同一條直線上，△ABC ≅ △' + (fl ? 'DFE' : 'DEF') + '。BF＝' + (m + s) + ' 公分，EC＝' + (m - s) + ' 公分。BC 是幾公分？', 'BC 和 EF 是對應邊，一樣長。BC＋EF 比 BF 多算了一次 EC，所以 BC＋EF＝' + (m + s) + '＋' + (m - s) + '＝' + 2 * m + '，BC＝<b>' + m + '</b> 公分。',
            H.num(m, { suf: '公分', err: [[s, '這是 BE 的長度，還要加上 EC。', 'read'], [2 * s, '這是 BE 和 CF 加起來。', 'read'], [H.R(m + s, 2), 'BC 和 EF 有一段 EC 重疊，不能直接把 BF 分成一半。', 'setup']] }), { p: p }, { svg: fg(p, { h: 280, fill: ['ABC', 'DEF'], seg: ['ABCA', 'DEFD', 'BF'] }) });
        }
        var A = rndA(r); if (!A) return null; var U = byAng(A[0], A[1]), k = G.dist(U[1], U[2]) * (0.35 + 0.2 * r()); p = { A: U[0], B: U[1], C: U[2], D: [U[0][0] + k, U[0][1]], E: [k, 0], F: [U[2][0] + k, 0] }; p.G = G.meet(p.A, p.C, p.D, p.E); p = rot(r, p);
        return H.Q('B、E、C、F 依序在同一條直線上，△ABC ≅ △DEF，AC 和 DE 交於 G。∠ABC＝' + A[1] + ' 度，∠DFE＝' + A[2] + ' 度。∠EGC 是幾度？', '對應角相等：∠DEF＝∠ABC＝' + A[1] + ' 度，∠ACB＝∠DFE＝' + A[2] + ' 度。這兩個角都在 △GEC 裡，∠EGC＝180−' + A[1] + '−' + A[2] + '＝<b>' + A[0] + '</b> 度。',
          dg(A[0], [[A[1] + A[2], '還要用 180 度去減。', 'calc'], [180 - A[1], '∠DFE 也要搬到 ∠ACB，一起扣掉。', 'congmap'], [180 - 2 * A[1], '∠GCE 對應的是 ∠DFE，不是 ∠ABC。', 'congmap']].filter(function (e) { return e[0] > 0; })), { p: p }, { svg: fg(p, { h: 280, seg: ['ABCA', 'DEFD', 'BF'], ang: [['ABC', A[1] + '°'], ['DFE', A[2] + '°', 'g'], ['EGC', '？', 'b']] }) });
      } },
      { k: 'prf', d: 3, n: 3, f: function (r, H, i) {
        var a = H.ri(r, 34, 56), c = H.ri(r, 26, 50), p; if (Math.abs(a - c) < 6 || Math.abs(a + c - 90) < 8) return null;
        if (i === 0) {
          var u = 5 + 2 * r(), w = 3 + 1.4 * r(), t = H.ri(r, 55, 80); p = rot(r, { A: [-u, 0], D: [u, 0], B: G.on(O, w, 180 - t), C: G.on(O, w, -t), E: O });
          return H.Q('AD 和 BC 交於 E，EA＝ED、EB＝EC。小安想說明 △EAB ≅ △EDC，第三個條件他寫 ∠AEB＝∠DEC。這一步的理由是什麼？', 'AD 和 BC 是兩條直線，∠AEB 和 ∠DEC 在交點的兩邊相對，理由是<b>對頂角相等</b>。有了它，兩邊夾一角（SAS）就齊了。',
            H.mce('對頂角相等', [['對應角相等', 'congmap'], ['是共用的角', 'read'], ['都是直角 90 度', 'read']]), { p: p, i: 0 }, { svg: fg(p, { seg: ['AD', 'BC', 'AB', 'CD'], tick: [['EA', 1], ['ED', 1], ['EB', 2], ['EC', 2]] }) });
        }
        p = rot(r, KITE(a, c));
        if (i === 1) return H.Q('AC 平分 ∠BAD，也平分 ∠BCD。小宇寫：「∠BAC＝∠DAC、AC＝AC、∠BCA＝∠DCA，所以 △ABC ≅ △ADC。」最後一步用的是哪一個全等性質？', '兩組角相等，AC 剛好夾在 ∠BAC 和 ∠BCA 的中間，是兩角和夾邊，用 <b>ASA</b>。',
          H.mce(rl('ASA'), ['AAS', 'SAS', 'SSS'].map(function (t) { return [rl(t), 'congssa']; }), rs), { p: p, i: 1 }, { svg: fg(p, { seg: ['ABCDA', 'AC'], ang: [['BAC', ''], ['CAD', ''], ['BCA', '', 'b'], ['ACD', '', 'b']] }) });
        return H.Q('AB＝AD、CB＝CD。小宇先用 SSS 說明 △ABC ≅ △ADC，接著寫 ∠ABC＝∠ADC。後面這一步的理由是什麼？', '已經知道兩個三角形全等，∠ABC 和 ∠ADC 是疊在一起的角，理由是<b>全等三角形的對應角相等</b>。',
          H.mce('全等三角形的對應角相等', [['全等三角形的對應邊相等', 'congmap'], ['三角形的內角和是 180 度', 'read'], ['兩條直線相交，對頂角相等', 'read']]), { p: p, i: 2 }, { svg: fg(p, { seg: ['ABCDA', 'AC'], tick: [['AB', 1], ['AD', 1], ['CB', 2], ['CD', 2]], ang: [['ABC', '', 'b'], ['ADC', '', 'b']] }) });
      } },
      { k: 'rot', d: 3, n: 3, f: function (r, H, i) {
        var A = rndA(r); if (!A) return null; var a = A[0], b = A[1], c = A[2], t = i ? H.ri(r, 18, a - 18) : H.ri(r, a + 18, 115), m = r() < 0.5, U = byAng(a, b), l = G.dist(U[0], U[1]), k = G.dist(U[0], U[2]), p;
        if (a > 85 || a + t > 172 || i && (t < 18 || a - t < 18) || Math.abs(t - 60) < 1 || Math.abs(t - 2 * a) < 3 || Math.abs(a - 2 * t) < 3) return null;
        p = { A: O, B: [l, 0], C: G.on(O, k, a), D: G.on(O, l, t), E: G.on(O, k, t + a) }; if (i === 2) { p.F = G.meet(O, p.C, p.D, p.E); if (G.dist(O, p.F) > 0.92 * k) return null; }
        p = spin(p, H.ri(r, 0, 359), m); var hd = '△ABC 繞著 A 點' + (m ? '順' : '逆') + '時針轉，得到 △ADE（B 轉到 D，C 轉到 E）。';
        if (i === 0) return H.Q(hd + '∠BAC＝' + a + ' 度，∠BAD＝' + t + ' 度。∠CAD 是幾度？', '從 AB 轉到 AD 是 ' + t + ' 度，AC 在這中間，離 AB 有 ' + a + ' 度。∠CAD＝' + t + '−' + a + '＝<b>' + (t - a) + '</b> 度。',
          dg(t - a, [[t, '這是整個 ∠BAD，也等於 ∠CAE，要再扣掉一塊。', 'read'], [a, '這是 ∠BAC，也等於 ∠DAE。', 'congmap'], [t + a, '這是 ∠BAE。', 'read']]), { p: p }, { svg: fg(p, { h: 280, seg: ['ABCA', 'ADEA'], ang: [['BAC', a + '°'], ['CAD', '？', 'b']] }) });
        if (i === 1) return H.Q(hd + 'AD 在 ∠BAC 裡面，∠BAE＝' + (a + t) + ' 度，∠CAD＝' + (a - t) + ' 度。∠BAC 是幾度？', '∠BAC 和 ∠DAE 是對應角，一樣大。兩個加起來，比 ∠BAE 多算了一次 ∠CAD：' + (a + t) + '＋' + (a - t) + '＝' + 2 * a + '。∠BAC＝' + 2 * a + '÷2＝<b>' + a + '</b> 度。',
          dg(a, [[2 * t, '這是把重疊的 ∠CAD 減掉，剩下左右兩塊的和。', 'setup'], [t, '這是 ∠BAD，還要加上重疊的 ∠CAD。', 'read'], [H.R(a + t, 2), '兩個角有重疊，不能直接把 ∠BAE 分成一半。', 'setup']]), { p: p }, { svg: fg(p, { h: 280, seg: ['ABCA', 'ADEA'], ang: [['CAD', a - t + '°']] }) });
        return H.Q(hd + 'AC 和 DE 交於 F。∠BAC＝' + a + ' 度，∠ABC＝' + b + ' 度，∠CAE＝' + t + ' 度。∠AFD 是幾度？', '∠AED 對應 ∠ACB：180−' + a + '−' + b + '＝' + c + ' 度。∠AFD 是 △AFE 的外角，等於 ∠CAE＋∠AED＝' + t + '＋' + c + '＝<b>' + (t + c) + '</b> 度。',
          dg(t + c, [[t + b, 'E 對的是 C，所以 ∠AED 等於 ∠ACB，不是 ∠ABC。', 'congmap'], [180 - t - c, '這是 ∠AFE，和 ∠AFD 合起來是 180 度。', 'extang'], [c, '這是 ∠AED，還要加上 ∠CAE。', 'extang']]), { p: p }, { svg: fg(p, { h: 280, seg: ['ABCA', 'ADEA'], ang: [['ABC', b + '°', 'g'], ['CAE', t + '°'], ['AFD', '？', 'b']] }) });
      } },
      // ---------- 應用題 ----------
      { k: 'wPond', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var s = H.shuffle(H.pick(r, SIDES), r).map(function (x) { return x * 5 - H.ri(r, 0, 3); }), T; if (!good(T = bySide(s[0], s[1], s[2]))) return null;   // AB、BC、CA
        var A = T[0], B = T[1], C = T[2], p = { A: A, B: B, C: C, D: G.at(A, C, 2), E: G.at(B, C, 2) }; p = rot(r, p); var who = ['小安', '小宇'][i];
        return H.Q(who + '想知道池塘兩邊 A、B 的距離，但是不能走進水裡。他在岸上選一點 C，從 A 直直走過 C 到 D，讓 CD＝CA；再從 B 直直走過 C 到 E，讓 CE＝CB。量出來 DE＝' + s[0] + ' 公尺，CD＝' + s[2] + ' 公尺，CE＝' + s[1] + ' 公尺。AB 是幾公尺？', 'CA＝CD、CB＝CE，中間的對頂角也相等，△ABC ≅ △DEC（SAS）。AB 對應 DE，所以是 <b>' + s[0] + '</b> 公尺。',
          H.num(s[0], { suf: '公尺', err: [[s[2], 'CD 對應的是 CA，AB 對應的是 DE。', 'congmap'], [s[1], 'CE 對應的是 CB，AB 對應的是 DE。', 'congmap'], [s[1] + s[2], '這是走 A 到 C 再到 B 的路，不是 A、B 的直線距離。', 'read']] }), { p: p },
          { svg: fg(p, { h: 280, seg: ['AD', 'BE', 'DE', ['AB-', 'b']], tick: [['CA', 1], ['CD', 1], ['CB', 2], ['CE', 2]], len: [['DE', String(s[0])]] }) });
      } },
      { k: 'wBridge', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[24, 18, 30], [21, 20, 29], [30, 16, 34], [40, 30, 50], [35, 12, 37]]), p = { A: [0, t[1]], B: [-t[0], 0], D: O, C: [t[0], 0] };
        return H.Q('一座左右對稱的橋，中間的橋塔 AD 和橋面 BC 垂直，BD＝DC。左邊的鋼索 AB＝' + t[2] + ' 公尺，BD＝' + t[0] + ' 公尺。右邊的鋼索 AC 是幾公尺？', 'BD＝DC，AD 共用，中間都是直角，△ABD ≅ △ACD（SAS）。AC 對應 AB，所以是 <b>' + t[2] + '</b> 公尺。',
          H.num(t[2], { suf: '公尺', err: [[t[0], '這是橋面 DC 的長度。鋼索 AC 對應的是 AB。', 'congmap'], [2 * t[0], '這是整段橋面 BC 的長度。', 'read'], [t[1], '這是橋塔 AD 的高度。', 'read']] }), { p: p }, { svg: fg(p, { seg: ['BC', 'AD', ['AB', 'b'], ['AC', 'b']], right: ['ADB'], tick: [['BD', 1], ['DC', 1]], len: [['AB', String(t[2])], ['AC', '？']], label: '對稱的橋' }) });
      } },
      { k: 'wFold', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var d = H.ri(r, 19, 37), h = 6, w = 10, R = Math.PI / 180, e = 90 - d; if (d === 30 || i && Math.abs(90 - 4 * d) < 3) return null;
        var p = { A: [0, h], B: [w, h], C: [w, 0], D: O, E: [h * Math.tan(d * R), h], F: G.on(O, h, 90 - 2 * d) }; p = spin(p, H.pick(r, [0, 180, 12, -15, 168, 195]), r() < 0.5);
        var hd = '一張長方形的紙 ABCD，E 在 AB 上。沿著 DE 摺，A 剛好落在紙上的 F 點。', o = { seg: ['ABCDA', ['DE-', 'r'], 'DF', 'EF'], fill: ['DEF'] };
        if (i) { o.ang = [['ADE', d + '°'], ['CDF', '？', 'b']]; return H.Q(hd + '∠ADE＝' + d + ' 度。∠CDF 是幾度？', '摺過去的兩塊全等，△ADE ≅ △FDE，∠FDE＝∠ADE＝' + d + ' 度。長方形的角是 90 度，∠CDF＝90−' + d + '−' + d + '＝<b>' + (90 - 2 * d) + '</b> 度。',
          dg(90 - 2 * d, [[90 - d, '摺過去的 ∠FDE 也是 ' + d + ' 度，要再扣一次。', 'read'], [d, '∠CDF 和 ∠ADE 不是對應角，對應的是 ∠FDE。', 'congmap'], [180 - 2 * d, '長方形的一個角是 90 度，不是 180 度。', 'calc']]), { p: p }, { svg: fg(p, o) }); }
        o.ang = [['AED', e + '°'], ['BEF', '？', 'b']]; return H.Q(hd + '∠AED＝' + e + ' 度。∠BEF 是幾度？', '摺過去的兩塊全等，△ADE ≅ △FDE，∠FED＝∠AED＝' + e + ' 度。A、E、B 在一直線上，∠BEF＝180−' + e + '−' + e + '＝<b>' + (180 - 2 * e) + '</b> 度。',
          dg(180 - 2 * e, [[180 - e, '摺過去的 ∠FED 也是 ' + e + ' 度，要再扣一次。', 'read'], [e, '∠BEF 和 ∠AED 不是對應角，對應的是 ∠FED。', 'congmap'], [90 - e, '這是 ∠ADE。', 'read']]), { p: p }, { svg: fg(p, o) });
      } },
      { k: 'wKite', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 40, 56), b = H.ri(r, 92, 108), c = 180 - a - b, p; if (c < 24 || a === 45 || a === 2 * c) return null; p = KITE(a, c); var t = Math.atan2(p.A[1] - p.C[1], p.A[0] - p.C[0]) * 180 / Math.PI; p = spin(p, 90 - t + H.pick(r, [-25, -12, 14, 28]));
        var o = { h: 290, seg: ['ABCDA', ['AC', 'b']], tick: [['AB', 1], ['AD', 1], ['CB', 2], ['CD', 2]], label: '風箏的骨架' }, hd = '小安做風箏，外框 AB＝AD、CB＝CD，中間用一根竹子 AC 撐住。';
        if (i) { o.ang = [['ADC', b + '°', 'g'], ['ACB', '？', 'b']]; return H.Q(hd + '∠BAD＝' + 2 * a + ' 度，∠ADC＝' + b + ' 度。∠ACB 是幾度？', 'AC 共用，△ABC ≅ △ADC（SSS）。∠ABC＝' + b + ' 度，∠BAC 是 ∠BAD 的一半，' + a + ' 度。∠ACB＝180−' + a + '−' + b + '＝<b>' + c + '</b> 度。',
          dg(c, pos([[180 - 2 * a - b, '三角形裡的 ∠BAC 只有 ∠BAD 的一半。', 'read'], [2 * c, '這是整個 ∠BCD，題目只問竹子的一邊。', 'read'], [a, '這是 ∠BAC。', 'congmap']])), { p: p }, { svg: fg(p, o) }); }
        o.ang = [['BAC', a + '°'], ['ABC', b + '°', 'g']]; return H.Q(hd + '∠BAC＝' + a + ' 度，∠ABC＝' + b + ' 度。風箏下面的角 ∠BCD 是幾度？', 'AC 共用，△ABC ≅ △ADC（SSS），∠BCA＝∠DCA。∠BCA＝180−' + a + '−' + b + '＝' + c + ' 度，∠BCD＝2×' + c + '＝<b>' + 2 * c + '</b> 度。',
          dg(2 * c, [[c, '這只是竹子一邊的角，∠BCD 有兩塊一樣大的。', 'read'], [180 - a, '∠ABC 也要扣掉。', 'calc'], [2 * a, '這是上面的角 ∠BAD。', 'congmap']]), { p: p },
          { svg: fg(p, o), setupOpts: ['2×(180−' + a + '−' + b + ')', ['180−' + a + '−' + b, 'read'], ['2×(180−' + a + ')−' + b, 'setup']] });
      } },
      { k: 'wBlock', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 9, 18), b = H.ri(r, 5, 12); if (a - b < 3 || a === 2 * b) return null; if (r() < 0.5) { var z = a; a = b; b = z; }
        var p = { A: [0, a], D: O, C: [b, 0], E: [a + b, 0], B: [a + b, b] };
        return H.Q('兩疊積木 AD、BE 直直立在桌上，AD＝' + a + ' 公分，BE＝' + b + ' 公分。中間放一個三角板，直角的頂點 C 碰到桌面，另外兩個頂點剛好碰到積木的頂端 A、B，而且 AC＝BC。DE 是幾公分？', '∠ACD＋∠BCE＝90 度，∠ACD＋∠CAD＝90 度，所以 ∠CAD＝∠BCE。再加上直角和 AC＝CB，△ACD ≅ △CBE（AAS）。DC＝BE＝' + b + '，CE＝AD＝' + a + '，DE＝' + b + '＋' + a + '＝<b>' + (a + b) + '</b> 公分。',
          H.num(a + b, { suf: '公分', err: [[2 * a, 'DC 對應的是 BE，不是 AD。', 'congmap'], [2 * b, 'CE 對應的是 AD，不是 BE。', 'congmap'], [Math.abs(a - b), 'DE 是 DC 和 CE 接起來，要用加的。', 'calc']] }), { p: p },
          { svg: fg(p, { seg: ['DE', ['AD', 'b'], ['BE', 'b'], 'ACBA'], fill: ['ACB'], right: ['ADC', 'BEC', 'ACB'], tick: [['AC', 1], ['CB', 1]], len: [['AD', String(a)], ['BE', String(b)]], label: '三角板靠在兩疊積木上' }) });
      } }
    ],
    lit: [{ id: 'g8b7-L1',
      ctx: { cap: '不過河，量河有多寬', text: '小安和爸爸想知道一條河有多寬。河對岸有一棵樹 A，他們站在這一岸正對著樹的 B 點，然後照這三步走：①沿著河岸走一段，插一根旗子當作 C。②沿同一個方向再走一樣遠到 D，所以 CD＝BC。③在 D 轉 90 度，背對著河一直走，走到 E 的時候回頭看，旗子 C 剛好擋住樹 A，也就是 A、C、E 在同一條直線上。',
        svg: fg({ A: [0, 5.4], B: O, C: [3.4, 0], D: [6.8, 0], E: [6.8, -5.4], a: [-1.2, 5.4], b: [8, 5.4], c: [-1.2, 0], d: [8, 0] }, { h: 290, fill: ['abdc'], seg: [['ab', 'b'], ['cd', 'b'], 'AB-', 'AE-', 'DE'], right: ['ABC', 'CDE'], tick: [['BC', 1], ['CD', 1]], label: '河的兩岸和 A、B、C、D、E 五個點' }), src: '數字是假設的' },
      qs: [
        { q: '∠B 和 ∠D 都是直角，BC＝CD，在 C 點的兩個角是對頂角。可以用哪一個性質說明 △ABC ≅ △EDC？', d: 2, t: 'mc', opts: ['ASA', 'RHS', 'SAS', 'SSS'], ov: ['ASA', 'RHS', 'SAS', 'SSS'], a: 0, oe: [null, 'congssa', 'congssa', 'congssa'], why: '有兩組角（直角和對頂角）相等，BC、CD 剛好夾在這兩個角中間，是兩角和夾邊，用 <b>ASA</b>。RHS 需要斜邊相等，這裡並不知道。', v: {} },
        { q: '爸爸一步是 60 公分，從 D 走到 E 一共走了 45 步。樹 A 到 B 點的距離是幾公尺？', d: 2, t: 'num', a: H.R(27), suf: '公尺', err: [[2700, '這是公分，題目問公尺，要除以 100。', 'unit'], [45, '45 是步數，每一步是 60 公分。', 'read'], [54, 'AB 只對應 DE 一段，不用乘 2。', 'congmap']], why: 'AB 對應 ED，一樣長。DE＝60×45＝2700 公分＝<b>27</b> 公尺，AB 也是。', v: { step: 60, n: 45 } },
        { q: '小安想換一種走法。哪一種還是可以用全等量出 AB？', d: 3, t: 'mc', opts: ['BC 和 CD 都改成原來的 2 倍，其他照做', 'BC 不變，CD 走成 BC 的 2 倍，其他照做', '在 D 只轉 70 度就往前走，其他都照做', '從 D 走到哪裡停都可以，不用看旗子和樹'], ov: ['both', 'half', 'turn', 'stop'], a: 0, oe: [null, 'congssa', 'congssa', 'read'], why: '只要 BC＝CD、兩個直角、A、C、E 在一直線上，就有 ASA，DE 就等於 AB。所以 <b>BC 和 CD 一起變長</b>沒有關係；其他三種都少了一個條件。', v: { w: 27, bc: 17 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
