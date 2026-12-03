/* 國一 七上 3-2 解一元一次方程式（A-7-2、A-7-3）—— C3 章節包（2026-12-03；規格 docs/G7_MATH_SPEC.md §5-10、§6；格式 math/grade/G7_FORMAT.md）
   程式題 55（d1 22／d2 22／d3 11）＋理解關卡 5（關 3 天平兩邊同做 3、關 4 移項是捷徑 2）。一律先選解 x（±1～15 的整數）再倒推方程式。
   素養題組歸應用題作者 A2（g7w-a2.js）。驗算：test/mg-verify/g7a10.js（把題目印出來的方程式代數字解、代回原式檢查）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return F(x, 'dec'); };
  function tm(c, v, first, dec) {
    c = H.R(c); var neg = c[0] < 0, ab = H.R(Math.abs(c[0]), c[1]), body = v && H.eq(ab, 1) ? v : F(ab, dec ? 'dec' : '') + v;
    return first ? (neg ? '−' : '') + body : (neg ? ' − ' : ' ＋ ') + body;
  }
  function seq(ts, dec) { var s = ''; ts.forEach(function (t) { if (!H.eq(t[0], 0)) s += tm(t[0], t[1], !s, dec); }); return s || '0'; }
  function lin(a, b) { return seq([[a, 'x'], [b, '']]); }
  function grp(k, a, b) { return (H.eq(k, 1) ? '' : H.eq(k, -1) ? '−' : F(k)) + '(' + lin(a, b) + ')'; }
  var P = function (x) { return H.cmp(x, 0) < 0 ? '(' + F(x) + ')' : F(x); };
  var tight = function (s) { return s.replace(/ /g, ''); };
  var drop = function (es, ans) { return es.filter(function (e) { try { return !H.eq(e[0], ans); } catch (x) { return false; } }); };
  // 一邊＝[[k, 項[], 分母?], …]：k(項…)；只有一項就把 k 乘進去；有分母畫成分數
  function side(gs) {
    var s = '';
    gs.forEach(function (g) {
      var k = H.R(g[0]), ts = g[1], neg = k[0] < 0, ab = H.R(Math.abs(k[0]), k[1]), body;
      if (ts.length === 1) { if (H.eq(H.mul(k, ts[0][0]), 0)) return; s += tm(H.mul(k, ts[0][0]), ts[0][1], !s); return; }
      body = g[2] ? '[[' + tight(seq(ts)) + '/' + g[2] + ']]' : (H.eq(ab, 1) ? '' : F(ab)) + '(' + seq(ts) + ')';
      s += s ? (neg ? ' − ' : ' ＋ ') + body : (neg ? '−' : '') + body;
    });
    return s || '0';
  }
  var fin = function (A, rhs, s) { return (H.eq(A, 1) ? '' : tm(A, 'x', true) + ' ＝ ' + F(rhs) + ' → ') + 'x ＝ <b>' + F(s) + '</b>'; };
  var eqt = function (e) { return side(e[0]) + ' ＝ ' + side(e[1]); };
  var C1 = function (c) { return [[1, [[c, '']]]]; };   // 一邊只有常數
  var X1 = function (c) { return [[1, [[c, 'x']]]]; };  // 一邊只有 cx
  var CIRC = ['①', '②', '③', '④'];
  // 找錯步題：lines＝4 行（每行 [左, 右]），程式在其中一行注入錯誤、後面照錯的那行繼續算
  function stepQ(who, E0, lines, wrong, right, reason) {
    var eqs = [eqt(E0)].concat(lines.map(eqt));
    return H.Q(who + '解方程式 ' + eqs[0] + '，寫了下面四步。哪一步做錯了？<br>' + lines.map(function (l, j) { return CIRC[j] + ' ' + eqs[j + 1]; }).join('<br>'),
      '正確的做法：' + right.map(function (l, j) { return CIRC[j] + ' ' + eqt(l); }).join('　') + '。<br>第 ' + wrong + ' 步錯了：' + reason + '。',
      H.mce(wrong, [1, 2, 3, 4].filter(function (j) { return j !== wrong; }).map(function (j) { return [j, 'read']; }), function (x) { return '第 ' + x + ' 步'; }), { eqs: eqs });
  }
  // (x ＋ a)/b 和 (x − c)/d：找 a、c 讓 e＝(s＋a)/b − (s−c)/d 是不為 0 的整數
  function denPick(r) {
    var b = H.pick(r, [2, 3, 4, 6]), d = H.pick(r, [2, 3, 4, 6]); if (b === d || H.lcm(b, d) > 12) return null;
    for (var t = 0; t < 80; t++) {
      var s = H.ri(r, -9, 9), a = H.ri(r, -9, 9), c = H.ri(r, -9, 9);
      var e = H.sub(H.R(s + a, b), H.R(s - c, d));
      if (s && a && c && e[1] === 1 && e[0] && Math.abs(e[0]) <= 9) return { s: s, a: a, b: b, c: c, d: d, e: e[0], L: H.lcm(b, d) };
    }
    return null;
  }

  MG.unit({
    id: 'g7a10', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '方程式＝含有未知數的等式；能讓等式成立的 x 值，叫做方程式的「解」。',
        ex: '2x ＋ 1 ＝ 7：代 x ＝ 3，左邊 2×3 ＋ 1 ＝ 7，和右邊一樣，所以 <b>x ＝ 3 是解</b>；代 x ＝ 4，左邊是 9，不是解。',
        why: '解方程式就是在問：「哪一個 x 會讓這句話成立？」' },
      { t: '等量公理：等號兩邊同加、同減、同乘一個數，或同除以一個不是 0 的數，等式仍然成立。',
        ex: '3x ＋ 2 ＝ 14 → 兩邊同減 2：3x ＝ 12 → 兩邊同除以 3：<b>x ＝ 4</b>。',
        why: '像天平：兩邊做一樣的事，就一直保持平衡；只動一邊，天平就歪了。' },
      { t: '移項：把一項從等號一邊搬到另一邊，要變號（＋變 −、− 變 ＋）。',
        ex: '5x − 4 ＝ 2x ＋ 8 → 5x − 2x ＝ 8 ＋ 4 → 3x ＝ 12 → <b>x ＝ 4</b>。',
        why: '−4 搬過去變 ＋4，其實就是「兩邊同加 4」的簡寫；看不懂的時候，就寫回兩邊同做。' },
      { t: '有括號先去括號；有分母先兩邊同乘公分母，每一項都要乘。',
        ex: '[[x＋1/2]] ＝ [[x−1/3]] ＋ 1 → 兩邊同乘 6：3(x ＋ 1) ＝ 2(x − 1) ＋ 6 → 3x ＋ 3 ＝ 2x ＋ 4 → <b>x ＝ 1</b>。',
        why: '最後那個 ＋1 沒有分母，也要乘 6；漏乘是最常見的錯。小數係數也一樣：兩邊同乘 10 或 100。' },
      { t: '解完一定要驗算：把解代回「原來的」方程式，左右兩邊一樣大才對。',
        ex: '解 2(x − 3) ＝ x ＋ 1 得 x ＝ 7。驗算：左邊 2×(7 − 3) ＝ 8，右邊 7 ＋ 1 ＝ 8，<b>一樣</b>。',
        why: '代回原式（不是代回自己算到一半的式子），才抓得到前面哪一步算錯。' }
    ],
    // 學頁：關 3 🎞️ P 天平兩邊同做、關 4 🎞️ Q 移項是捷徑、⚖️ 國一天平（g7-ui.js，U 包畫）
    learn: [{ steps: 'P' }, { steps: 'Q' }, { widget: 'balance7' }],
    gens: [
      // ---------- d1 ----------
      // x＝s 是哪些方程式的解（全選，代入檢驗）
      { k: 'issol', d: 1, n: 6, f: function (r, H) {
        var s = H.ri(r, -9, 9) || 3, nOk = H.ri(r, 2, 3), out = [], seen = {};
        var mk = function (root) {
          var t = H.ri(r, 0, 4), a = H.ri(r, 2, 6), b = H.ri(r, 1, 9);
          if (t === 2 && root % a) t = 4;
          return [lin(a, b) + ' ＝ ' + F(a * root + b), lin(1, -b) + ' ＝ ' + F(root - b), '[[x/' + a + ']] ＝ ' + F(H.R(root, a)), seq([[b, ''], [-1, 'x']]) + ' ＝ ' + F(b - root), a + 'x ＝ ' + F(a * root)][t];
        };
        for (var t = 0; t < 40 && out.length < 5; t++) {
          var ok = out.filter(function (o) { return o[1]; }).length < nOk, root = ok ? s : s + H.pick(r, [-2, -1, 1, 2]), e = mk(root);
          if (!seen[e]) { seen[e] = 1; out.push([e, ok]); }
        }
        if (out.length < 5) return null;
        out = H.shuffle(out, r);
        var c = out.map(function (o) { return o[0]; }), q = H.set(c, function (e) { return out.filter(function (o) { return o[0] === e; })[0][1]; });
        q.oe = out.map(function (o) { return o[1] ? null : 'notsol'; });
        return H.Q('x ＝ ' + F(s) + ' 是下面哪些方程式的解？（全部選出來）', '把 x ＝ ' + F(s) + ' 代進每一個方程式，左右兩邊一樣大的才是解：' + out.filter(function (o) { return o[1]; }).map(function (o) { return o[0]; }).join('、') + '。', q, { s: s, cand: c });
      } },
      // 一步：ax＝b、x＋a＝b、x/a＝b
      { k: 'one', d: 1, n: 8, f: function (r, H, i) {
        var kind = i % 3, s, a, eq, es, why;
        if (kind === 0) { a = H.ri(r, 2, 12) * (r() < 0.4 ? -1 : 1); s = H.ri(r, -15, 15); eq = tm(a, 'x', true) + ' ＝ ' + F(a * s); es = [[a * s - a, '兩邊要同「除以」' + F(a) + '，不是減。', 'eqmov'], [a * s * a, '兩邊要同「除以」' + F(a) + '，不是乘。', 'eqdiv']]; if (a < 0) es.push([-s, '除以負數，答案的正負號要變。', 'eqdiv']); why = '兩邊同除以 ' + F(a) + '：x ＝ ' + F(a * s) + ' ÷ ' + P(a); }
        else if (kind === 1) { a = H.ri(r, 2, 12) * (r() < 0.5 ? -1 : 1); s = H.ri(r, -15, 15); eq = lin(1, a) + ' ＝ ' + F(s + a); es = [[s + 2 * a, F(a) + ' 移到右邊要變號。', 'eqmov']]; why = '兩邊同' + (a > 0 ? '減 ' + a : '加 ' + (-a)) + '：x ＝ ' + F(s + a) + (a > 0 ? ' − ' : ' ＋ ') + Math.abs(a); }
        else { a = H.ri(r, 2, 5); var b = H.ri(r, 1, Math.floor(15 / a)) * (r() < 0.5 ? -1 : 1); s = a * b; eq = '[[x/' + a + ']] ＝ ' + F(b); es = [[H.R(b, a), '[[x/' + a + ']] 是 x 除以 ' + a + '，兩邊要同「乘以」' + a + '。', 'eqdiv'], [b - a, '兩邊要同乘以 ' + a + '。', 'eqmov']]; why = '兩邊同乘以 ' + a + '：x ＝ ' + F(b) + ' × ' + a; }
        if (!s) return null;
        return H.Q('解方程式 ' + eq + '，x ＝ ？', why + ' ＝ <b>' + F(s) + '</b>。驗算：代回原式兩邊一樣。', H.num(s, { neg: true, err: drop(es, s) }), { eq: eq });
      } },
      // 兩步：ax ＋ b ＝ c（奇數題左右對調）
      { k: 'two', d: 1, n: 8, f: function (r, H, i) {
        var a = H.ri(r, 2, 9) * (r() < 0.3 ? -1 : 1), b = H.ri(r, -15, 15), s = H.ri(r, -15, 15), c = a * s + b; if (!b || !s) return null;
        var eq = i % 2 ? F(c) + ' ＝ ' + lin(a, b) : lin(a, b) + ' ＝ ' + F(c);
        var es = drop([[H.div(c + b, a), F(b) + ' 移到另一邊要變號。', 'eqmov'], [c - b - a, '最後要兩邊同除以 ' + F(a) + '。', 'eqdiv']], s);
        return H.Q('解方程式 ' + eq + '，x ＝ ？', '先把 ' + F(b) + ' 移到另一邊（變號）：' + tm(a, 'x', true) + ' ＝ ' + F(c) + (b > 0 ? ' − ' : ' ＋ ') + Math.abs(b) + ' ＝ ' + F(c - b) + '；兩邊同除以 ' + F(a) + '：x ＝ <b>' + F(s) + '</b>。',
          H.num(s, { neg: true, err: es }), { eq: eq });
      } },
      // ---------- d2 ----------
      // 兩邊都有 x
      { k: 'both', d: 2, n: 8, f: function (r, H) {
        var a = H.ri(r, -9, 9), c = H.ri(r, -9, 9), b = H.ri(r, -15, 15), s = H.ri(r, -12, 12); if (!a || !c || a === c || !b || !s) return null;
        var d = (a - c) * s + b; if (Math.abs(d) > 60) return null;
        var eq = lin(a, b) + ' ＝ ' + lin(c, d), es = [[H.div(d + b, a - c), F(b) + ' 移到右邊要變號。', 'eqmov']];
        if (a + c) es.push([H.div(d - b, a + c), tm(c, 'x', true) + ' 移到左邊要變號。', 'eqmov']);
        es = drop(es, s); if (!es.length) return null;
        return H.Q('解方程式 ' + eq + '，x ＝ ？', 'x 的項移到左邊、數字移到右邊（都要變號）：' + seq([[a, 'x'], [-c, 'x']]) + ' ＝ ' + seq([[d, ''], [-b, '']]) + ' → ' + fin(a - c, d - b, s) + '。',
          H.num(s, { neg: true, err: es }), { eq: eq });
      } },
      // 含括號
      { k: 'par', d: 2, n: 8, f: function (r, H, i) {
        var a = H.ri(r, 2, 6), b = H.ri(r, -9, 9), s = H.ri(r, -12, 12), eq, es, why; if (!b || !s || s + b === 0) return null;
        if (i % 2 === 0) { var c0 = a * (s + b); eq = grp(a, 1, b) + ' ＝ ' + F(c0); es = [[H.div(c0 - b, a), a + ' 要乘進括號裡的每一項。', 'distr']]; why = '去括號：' + lin(a, a * b) + ' ＝ ' + F(c0) + ' → ' + fin(a, c0 - a * b, s); }
        else {
          var c = H.ri(r, -5, 5), d = H.ri(r, -9, 9); if (!c || c === a || !d) return null;
          var e = a * (s + b) - c * (s + d); eq = grp(a, 1, b) + ' ＝ ' + grp(c, 1, d) + (e ? (e < 0 ? ' − ' : ' ＋ ') + Math.abs(e) : '');
          es = [[H.div(d + e - b, a - c), '括號外的數要乘進括號裡的每一項。', 'distr']];
          why = '去括號：' + lin(a, a * b) + ' ＝ ' + seq([[c, 'x'], [c * d, ''], [e, '']]) + ' → ' + fin(a - c, c * d + e - a * b, s);
        }
        es = drop(es, s); if (!es.length) return null;
        return H.Q('解方程式 ' + eq + '，x ＝ ？', why + '。', H.num(s, { neg: true, err: es }), { eq: eq });
      } },
      // 哪一步做錯了（注入 paren／合併／eqmov／eqdiv 其中一步）
      { k: 'step', d: 2, n: 6, f: function (r, H, i) {
        var inj = i % 4, s = H.ri(r, -8, 8), a = H.ri(r, 2, 6), b = H.ri(r, 1, 9), p = H.ri(r, -6, 6), q = H.ri(r, -9, 9);
        if (!s || !p || !q || a === b || a - b === 1 || (inj === 3 && a > b)) return null;   // a−b＝1 時 ③④ 都是「x ＝ …」
        var d = a * (s + p) - (b * s - q), C = a * p + q; if (!C) return null;
        var E0 = [[[a, [[1, 'x'], [p, '']]], [-1, [[b, 'x'], [-q, '']]]], C1(d)];
        var mk = function (j) {   // j＝注入哪一步（−1＝全對）
          var q1 = j === 0 ? -q : q, Cc = a * p + q1, A = j === 1 ? a + b : a - b, R3 = j === 2 ? d + Cc : d - Cc, x4 = H.div(R3, j === 3 ? -A : A);
          return [[[[1, [[a, 'x']]], [1, [[a * p, '']]], [1, [[-b, 'x']]], [1, [[q1, '']]]], C1(d)], [[[1, [[A, 'x']]], [1, [[Cc, '']]]], C1(d)], [X1(A), C1(R3)], [X1(1), C1(x4)]];
        };
        var lines = mk(inj), right = mk(-1), x4 = lines[3][1][0][1][0][0];
        if (!H.nice(x4) || !H.eq(right[3][1][0][1][0][0], s) || !lines[1][0][1][1][0][0]) return null;
        var why = ['括號前是負號，−(' + lin(b, -q) + ') ＝ ' + seq([[-b, 'x'], [q, '']]) + '，每一項都要變號',
          '合併同類項：' + seq([[a, 'x'], [-b, 'x']]) + ' ＝ ' + tm(a - b, 'x', true) + '，−' + tm(b, 'x', true) + ' 不能當成 ＋' + tm(b, 'x', true),
          '移項要變號：' + F(C) + ' 從左邊移到右邊要變成 ' + F(-C),
          '兩邊同除以 x 的係數 ' + F(a - b) + '（連負號一起除）'][inj];
        return stepQ('小華', E0, lines, inj + 1, right, why);
      } },
      // ---------- d3 ----------
      // 分數係數（去分母）
      { k: 'den', d: 3, n: 4, f: function (r, H) {
        var o = denPick(r); if (!o) return null;
        var m1 = o.L / o.b, m2 = o.L / o.d, eq = '[[' + tight(lin(1, o.a)) + '/' + o.b + ']] ＝ [[' + tight(lin(1, -o.c)) + '/' + o.d + ']]' + (o.e < 0 ? ' − ' : ' ＋ ') + Math.abs(o.e);
        var es = drop([[H.div(o.e - m2 * o.c - m1 * o.a, m1 - m2), '兩邊同乘 ' + o.L + ' 時，沒有分母的 ' + F(o.e) + ' 也要乘 ' + o.L + '。', 'eqden'], [H.div(o.L * o.e - o.c - m1 * o.a, m1 - m2), m2 + ' 要乘進 (' + lin(1, -o.c) + ') 的每一項。', 'distr']], o.s);
        return H.Q('解方程式 ' + eq + '，x ＝ ？', '兩邊同乘公分母 ' + o.L + '：' + grp(m1, 1, o.a) + ' ＝ ' + grp(m2, 1, -o.c) + (o.L * o.e < 0 ? ' − ' : ' ＋ ') + Math.abs(o.L * o.e) + ' → ' + lin(m1, m1 * o.a) + ' ＝ ' + lin(m2, -m2 * o.c + o.L * o.e) + ' → ' + fin(m1 - m2, -m2 * o.c + o.L * o.e - m1 * o.a, o.s) + '。',
          H.num(o.s, { neg: true, err: es }), { eq: eq });
      } },
      // 小數係數
      { k: 'dec', d: 3, n: 3, f: function (r, H) {
        var Pp = H.ri(r, 1, 9), Rr = H.ri(r, 1, 9), s = H.ri(r, -15, 15), t = H.ri(r, -9, 9); if (Pp === Rr || !s || !t) return null;
        var Qq = Rr * (s + t) - Pp * s; if (!Qq) return null;
        var p = H.R(Pp, 10), rr = H.R(Rr, 10), q = H.R(Qq, 10);
        var eq = tm(p, 'x', true, 1) + (Qq < 0 ? ' − ' : ' ＋ ') + D(H.R(Math.abs(Qq), 10)) + ' ＝ ' + D(rr) + '(' + lin(1, t) + ')';
        var es = drop([[H.div(H.sub(t, q), H.sub(p, rr)), D(rr) + ' 要乘進括號裡的每一項（' + F(t) + ' 也要乘）。', 'distr'], [H.div(H.sub(Rr * t, q), Pp - Rr), '兩邊同乘 10 時，' + D(q) + ' 也要乘 10。', 'eqden']], s);
        return H.Q('解方程式 ' + eq + '，x ＝ ？', '兩邊同乘 10：' + seq([[Pp, 'x'], [Qq, '']]) + ' ＝ ' + grp(Rr, 1, t) + ' → ' + seq([[Pp, 'x'], [Qq, '']]) + ' ＝ ' + lin(Rr, Rr * t) + ' → ' + fin(Pp - Rr, Rr * t - Qq, s) + '。',
          H.num(s, { neg: true, err: es }), { eq: eq });
      } },
      // 已知解，反求式子裡的 a
      { k: 'rev', d: 3, n: 2, f: function (r, H, i) {
        var s = H.ri(r, -6, 6), c = H.ri(r, -6, 6), A, eq, es, why; if (!s || !c) return null;
        if (i === 0) {
          A = H.ri(r, -6, 6); var b = H.ri(r, -9, 9); if (!A || A === c || !b) return null;
          var d = A * s + b - c * s; eq = 'ax' + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b) + ' ＝ ' + lin(c, d);
          es = [[H.div(c * s + d + b, s), F(b) + ' 移到右邊要變號。', 'eqmov']]; if (s < 0) es.push([H.div(c * -s + d - b, -s), '代入負數要加括號：x 是 ' + F(s) + '。', 'xsub']);
          why = '把 x ＝ ' + F(s) + ' 代進去：a×' + P(s) + (b < 0 ? ' − ' : ' ＋ ') + Math.abs(b) + ' ＝ ' + F(c) + '×' + P(s) + (d < 0 ? ' − ' : ' ＋ ') + Math.abs(d) + (s === 1 ? '' : ' → ' + tm(s, 'a', true) + ' ＝ ' + F(c * s + d - b));   // s＝1 時這一步就是答案，不重寫
        } else {
          var k = H.ri(r, 2, 5), d1 = 0; A = H.ri(r, -9, 9); if (!A || A === s) return null;
          d1 = k * (s - A) - c * s; eq = k + '(x − a) ＝ ' + lin(c, d1);
          es = [[k * s - c * s - d1, k + ' 要乘進括號：' + k + '(x − a) ＝ ' + k + 'x − ' + k + 'a。', 'distr']];
          why = '把 x ＝ ' + F(s) + ' 代進去：' + k + '×(' + F(s) + ' − a) ＝ ' + F(c * s + d1) + ' → ' + F(s) + ' − a ＝ ' + F((c * s + d1) / k);
        }
        es = drop(es, A); if (!es.length) return null;
        return H.Q('已知 x ＝ ' + F(s) + ' 是方程式 ' + eq + ' 的解，a 是多少？', '解就是代進去會讓等式成立的數。' + why + ' → a ＝ <b>' + F(A) + '</b>。', H.num(A, { neg: true, err: es }), { eq: eq, s: s });
      } },
      // 哪一步做錯了（分數方程式：注入 eqden／paren）
      { k: 'dstep', d: 3, n: 2, f: function (r, H, i) {
        var o = denPick(r); if (!o) return null;
        var inj = i % 2, m1 = o.L / o.b, m2 = o.L / o.d, E0 = [[[1, [[1, 'x'], [o.a, '']], o.b], [-1, [[1, 'x'], [-o.c, '']], o.d]], C1(o.e)];
        var mk = function (j) {
          var R1 = j === 0 ? o.e : o.L * o.e, c2 = j === 1 ? -m2 * o.c : m2 * o.c, A = m1 - m2, R3 = R1 - m1 * o.a - c2;
          return [[[[m1, [[1, 'x'], [o.a, '']]], [-m2, [[1, 'x'], [-o.c, '']]]], C1(R1)], [[[1, [[m1, 'x']]], [1, [[m1 * o.a, '']]], [1, [[-m2, 'x']]], [1, [[c2, '']]]], C1(R1)], [X1(A), C1(R3)], [X1(1), C1(H.div(R3, A))]];
        };
        var lines = mk(inj), right = mk(-1); if (!H.nice(lines[3][1][0][1][0][0])) return null;
        var why = ['兩邊同乘 ' + o.L + ' 時，右邊的 ' + F(o.e) + ' 也要乘：' + o.L + '×' + P(o.e) + ' ＝ ' + F(o.L * o.e), '−' + m2 + '(' + lin(1, -o.c) + ') 去括號是 ' + seq([[-m2, 'x'], [m2 * o.c, '']]) + '，後面那一項要變號'][inj];
        return stepQ('小美', E0, lines, inj + 1, right, why);
      } }
    ],
    // 理解關卡（§6-2）：關 3（x1～x3）、關 4（x4～x5）；kind 見 g7a9
    checks: [
      { gate: 3, kind: 'step', q: '解 3x ＋ 2 ＝ 14 時，下面哪一個做法是對的？', t: 'mc',
        opts: ['兩邊同減 2，再兩邊同除以 3', '只在左邊減 2，再把左邊除以 3', '兩邊同加 2，再兩邊同除以 3', '兩邊同減 2，再兩邊同乘以 3'], ov: ['sub-div', 'one', 'add-div', 'sub-mul'], a: 0, oe: [null, 'eqone', 'eqmov', 'eqdiv'],
        why: '要讓 x 單獨留下來：先兩邊同減 2 → 3x ＝ 12，再兩邊同除以 3 → x ＝ 4。兩邊都要做一樣的事。', v: { a: 3, b: 2, c: 14 } },
      { gate: 3, kind: 'step', q: '天平平衡：左邊是 3 個 x 盒子和 2 個砝碼，右邊是 14 個砝碼。如果只從左邊拿走 2 個砝碼，天平會怎樣？', t: 'mc',
        opts: ['往右邊（沒有拿的那邊）傾斜', '還是平衡', '往左邊（拿走砝碼的那邊）傾斜', '要先知道 x 是多少才能判斷'], ov: ['right', 'even', 'left', 'unknown'], a: 0, oe: [null, 'eqone', 'eqone', 'eqone'],
        why: '左邊變輕了，右邊沒變，所以天平往右邊沉下去。要保持平衡，右邊也要拿走 2 個砝碼。', v: { a: 3, b: 2, c: 14, rm: 2 } },
      { gate: 3, kind: 'sub', q: '解 2x − 3 ＝ 7，再把答案代回去驗算。x ＝ ？', t: 'num', a: H.R(5),
        why: '兩邊同加 3：2x ＝ 10；兩邊同除以 2：x ＝ 5。驗算：2×5 − 3 ＝ 7 ✓。', err: [[2, '−3 搬過去要變 ＋3：2x ＝ 10。', 'eqmov'], [20, '最後要兩邊同「除以」2。', 'eqdiv']], v: { eq: '2x − 3 ＝ 7' } },
      { gate: 4, kind: 'step', q: '小安解 5x − 4 ＝ 2x ＋ 8：① 5x − 2x ＝ 8 − 4　② 3x ＝ 4　③ x ＝ [[4/3]]。哪一步移項錯了？', t: 'mc',
        opts: ['第 1 步', '第 2 步', '第 3 步', '三步都對'], ov: [1, 2, 3, 0], a: 0, oe: [null, 'read', 'read', 'eqmov'],
        why: '−4 從左邊移到右邊要變號成 ＋4：5x − 2x ＝ 8 ＋ 4，所以 3x ＝ 12、x ＝ 4。驗算：5×4 − 4 ＝ 16，2×4 ＋ 8 ＝ 16 ✓。',
        v: { eqs: ['5x − 4 ＝ 2x ＋ 8', '5x − 2x ＝ 8 − 4', '3x ＝ 4', 'x ＝ [[4/3]]'] } },
      { gate: 4, kind: 'step', q: '解 4x ＝ x ＋ 9（可以用「兩邊同減 x」，也可以用「移項」，兩種寫法答案要一樣）。x ＝ ？', t: 'num', a: H.R(3),
        why: '兩邊同減 x：4x − x ＝ x ＋ 9 − x → 3x ＝ 9 → x ＝ 3。移項：x 搬到左邊變 −x，4x − x ＝ 9 → x ＝ 3。兩種寫法其實是同一件事。', err: [[H.R(9, 5), 'x 搬到左邊要變號成 −x。', 'eqmov'], [9, '4x − x 是 3x，不是 x。', 'xcoef']], v: { eq: '4x ＝ x ＋ 9' } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
