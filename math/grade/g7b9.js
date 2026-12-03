/* 國一 七下 4-2 解一元一次不等式與應用（A-7-8）—— C6 章節包（規格 _deploy/kids-member/docs/G7_MATH_SPEC.md §5-20；格式 math/grade/G7_FORMAT.md）
   程式題 35（d1 17／d2 11／d3 7；作者包 A4 另掛 20 題模板多是 d2、d3，合起來約 4:4:2）。只出單一不等式。重點與題目全部原創；驗算 test/mg-verify/g7b9.js。
   規格的產生器名稱 word 是 w 開頭（留給作者包），本檔改叫 app。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return H.toDec(x) ? F(x, 'dec') : F(x); };
  var OPS = ['＞', '≥', '＜', '≤'], FLIP = { '＞': '＜', '≥': '≤', '＜': '＞', '≤': '≥' }, EQT = { '＞': '≥', '≥': '＞', '＜': '≤', '≤': '＜' };
  var hasEq = function (op) { return op === '≥' || op === '≤'; };
  // 一邊的式子：term＝[m, k, s, dv] 代表 m×(kx＋s)÷dv
  function tstr(t) {
    var inner = H.linText([t[1], t[2]], ['x']), m = t[0] === 1 ? '' : t[0] === -1 ? '−' : F(t[0]);
    if (t[3] > 1) return m + '[[' + inner + '/' + t[3] + ']]';
    return t[0] === 1 ? inner : m + '(' + inner + ')';
  }
  var val = function (t, x) { return H.div(H.mul(t[0], H.add(H.mul(t[1], x), t[2])), t[3]); };
  // 先選答案 t：右邊的常數 s 由 L(t)＝R(t) 倒推；回 null＝湊不出整數
  function build(L, R0, t) {
    var s = H.sub(H.div(H.mul(val(L, t), R0[3]), R0[0]), H.mul(R0[1], t)); if (s[1] !== 1) return null;
    var R = [R0[0], R0[1], s[0], R0[3]], A = H.sub(H.sub(val(L, 1), val(L, 0)), H.sub(val(R, 1), val(R, 0)));
    if (!A[0]) return null;
    var Dn = H.lcm(L[3], R[3]), BL = val(L, 0), BR = val(R, 0);
    return { L: L, R: R, A: A, Dn: Dn, BL: BL, BR: BR, t: H.R(t) };
  }
  // 解題步驟（同乘去分母 → 移項 → 同除，負數要反向）
  function steps(P, op) {
    var a = H.mul(P.A, P.Dn), b = H.mul(H.sub(P.BR, P.BL), P.Dn), sol = H.cmp(P.A, 0) < 0 ? FLIP[op] : op;
    return (P.Dn > 1 ? '兩邊同乘 ' + P.Dn + ' 去分母，' : P.L[0] !== 1 || P.R[0] !== 1 ? '先去括號，' : '') + '把 x 的項移到左邊、數字移到右邊：' + (H.eq(a, 1) ? '<b>x ' + sol + ' ' + F(P.t) + '</b>。' : H.linText([a, 0], ['x']) + ' ' + op + ' ' + F(b) + '。<br>兩邊同除以 ' + F(a) +   // 係數 1 不用再「同除以 1」
      (H.cmp(a, 0) < 0 ? '（<b>除以負數，不等號要反向</b>）' : '（正數，不等號不變）') + '：<b>x ' + sol + ' ' + F(P.t) + '</b>。');
  }
  var show = function (o) { return 'x ' + o[0] + ' ' + F(o[1]); };
  // 選項：正解、沒反向（或亂反向）、等號弄錯、移項沒變號
  function opts(P, op, eqden) {
    var sol = H.cmp(P.A, 0) < 0 ? FLIP[op] : op, t = P.t, w = [[[FLIP[sol], t], 'ineqf'], [[EQT[sol], t], 'ineqe']];
    var te = eqden || H.div(H.add(P.BR, P.BL), P.A), e = eqden ? 'eqden' : 'eqmov';
    if (H.eq(te, t) || !H.nice(te)) { te = H.eq(t, 0) ? H.R(1) : H.mul(t, -1); e = 'eqmov'; }
    w.push([[sol, te], e]);
    return H.mce([sol, t], w, show);
  }
  var DIR = { r: '往右', l: '往左' }, FILL = { o: '空心點', f: '實心點' };
  function lineSVG(a, code) { var c = code.split(','); return H.nline({ min: a - 4, max: a + 4, step: 1, ray: [a, c[0], c[1]], label: '數線：從 ' + F(a) + ' ' + DIR[c[0]] + '畫，' + FILL[c[1]] }); }
  var ineqQ = function (P, op) { return tstr(P.L) + ' ' + op + ' ' + tstr(P.R); };
  var V = function (P, op, o) { var v = { L: P.L, R: P.R, op: op }; if (o) Object.keys(o).forEach(function (k) { v[k] = o[k]; }); return v; };
  var nz = function (r, a, b) { var x = H.ri(r, a, b); return x || null; };

  MG.unit({
    id: 'g7b9', pending: '待課本核對', e0: 'ineqf',
    cards: [
      { t: '不等式兩邊同加、同減一個數，不等號方向不變；所以移項跟方程式一樣，搬過去要變號。',
        ex: 'x ＋ 5 ＞ 2 → 兩邊同減 5 → <b>x ＞ −3</b>。<br>2x − 3 ≤ 7 → 2x ≤ 10 → <b>x ≤ 5</b>（兩邊同除以正數 2，方向不變）。',
        why: '天平左邊比較重，兩邊各放上（或拿走）一樣重的東西，還是左邊比較重。' },
      { t: '兩邊同乘或同除以「負數」，不等號要反向（＞ 變 ＜、≥ 變 ≤）。',
        ex: '−3x ＞ 12 → 兩邊同除以 −3，不等號反向 → <b>x ＜ −4</b>。<br>驗算：x＝−5，−3×(−5)＝15 ＞ 12 成立；x＝0，0 ＞ 12 不成立。',
        why: '2 ＜ 5，兩邊都乘以 −1 變成 −2 和 −5：在數線上像照鏡子一樣翻過來，−2 反而在 −5 的右邊，所以 −2 ＞ −5。' },
      { t: '解完畫在數線上：≥、≤ 用實心點，＞、＜ 用空心點；比它大往右，比它小往左。',
        ex: '4 − 2x ≥ 10 → −2x ≥ 6 → x ≤ −3：在 −3 畫實心點、往左畫。',
        why: '解出來以後，挑一個範圍裡的數代回原式檢查，可以確認方向有沒有弄反。',
        svg: H.nline({ min: -7, max: 1, step: 1, ray: [-3, 'l', 'f'], label: '數線：x ≤ −3' }) },
      { t: '應用題：解出範圍以後，要看題目問「最多」還是「最少」，答案通常是整數。',
        ex: '每個 35 元，有 300 元，最多買幾個？35x ≤ 300 → x ≤ 8[[4/7]] → 最多 <b>8 個</b>。<br>每頁放 6 張，要放 50 張，至少幾頁？6x ≥ 50 → x ≥ 8[[1/3]] → 至少 <b>9 頁</b>。',
        why: '最多 → 往下取整數（不能超過）；最少 → 往上取整數（不夠就要再多一個）。' }
    ],
    learn: [{ steps: 'U' }],
    gens: [
      // ---------- d1 ----------
      // ax＋b ○ c（a＞0），選解
      { k: 'solve', d: 1, n: 6, f: function (r, H, i) {
        var a = H.ri(r, 2, 6), b = nz(r, -9, 9), op = OPS[i % 4]; if (b == null) return null;
        var P = build([1, a, b, 1], [1, 0, 0, 1], H.ri(r, -6, 9)); if (!P) return null;
        return H.Q('解不等式 ' + ineqQ(P, op) + '，結果是哪一個？', steps(P, op), opts(P, op), V(P, op));
      } },
      // 不等式的性質：a＜b，則 −3a ○ −3b
      { k: 'prop', d: 1, n: 5, f: function (r, H, i) {
        var rel = r() < 0.5 ? '＜' : '＞', k = H.ri(r, 2, 9), kind = ['add', 'mul', 'sub', 'muln', 'divn', 'div'][(i + H.ri(r, 0, 1) * 3) % 6];
        var ex = { add: function (v) { return v + ' ＋ ' + k; }, sub: function (v) { return v + ' − ' + k; }, mul: function (v) { return k + v; }, muln: function (v) { return '−' + k + v; }, div: function (v) { return v + ' ÷ ' + k; }, divn: function (v) { return v + ' ÷ (−' + k + ')'; } }[kind];
        var neg = kind === 'muln' || kind === 'divn', ans = neg ? FLIP[rel] : rel;
        return H.Q('已知 a ' + rel + ' b，那麼 ' + ex('a') + ' ○ ' + ex('b') + '，○ 裡要填哪一個？',
          (neg ? '兩邊同' + (kind === 'muln' ? '乘以' : '除以') + '負數 −' + k + '，不等號要反向' : '兩邊同' + { add: '加', sub: '減', mul: '乘以正數', div: '除以正數' }[kind] + ' ' + k + '，不等號不變') + '，所以是 <b>' + ans + '</b>。',
          H.mce(ans, [[FLIP[ans], 'ineqf'], ['＝', 'calc'], ['不一定', 'read']]), { rel: rel, kind: kind, k: k });
      } },
      // 解得 x ○ □，□ 是多少
      { k: 'bd', d: 1, n: 6, f: function (r, H, i) {
        var a = H.ri(r, 2, 6), b = nz(r, -12, 12), op = OPS[(i + 1) % 4]; if (b == null) return null;
        var P = build([1, a, b, 1], [1, 0, 0, 1], H.ri(r, -7, 10)); if (!P) return null;
        return H.Q('解不等式 ' + ineqQ(P, op) + '，結果是 x ' + op + ' □，□ 是多少？', steps(P, op),
          H.num(P.t, { neg: true, err: [[H.div(H.add(P.BR, P.BL), P.A), '移項的時候要變號：' + F(b) + ' 搬到右邊變成 ' + F(-b) + '。', 'eqmov']] }), V(P, op));
      } },
      // ---------- d2 ----------
      // x 的係數是負的
      { k: 'neg', d: 2, n: 3, f: function (r, H, i) {
        var a = -H.ri(r, 2, 6), b = nz(r, -9, 12), op = OPS[(i + 2) % 4]; if (b == null) return null;
        var P = build([1, a, b, 1], [1, 0, 0, 1], H.ri(r, -6, 8)); if (!P) return null;
        return H.Q('解不等式 ' + ineqQ(P, op) + '，結果是哪一個？', steps(P, op), opts(P, op), V(P, op));
      } },
      // 兩邊都有 x
      { k: 'both', d: 2, n: 3, f: function (r, H, i) {
        var a = H.ri(r, -4, 7), c = H.ri(r, -4, 7), b = nz(r, -9, 9), op = OPS[(i + 3) % 4]; if (b == null || !a || !c || a === c || (i === 1 && a > c)) return null;
        var P = build([1, a, b, 1], [1, c, 0, 1], H.ri(r, -5, 8)); if (!P || !P.R[2]) return null;
        return H.Q('解不等式 ' + ineqQ(P, op) + '，結果是哪一個？', steps(P, op), opts(P, op), V(P, op));
      } },
      // 最大／最小整數解（邊界可能是分數）
      { k: 'maxint', d: 2, n: 3, f: function (r, H, i) {
        var a = H.pick(r, [-5, -4, -3, -2, 2, 3, 4, 5]), b = nz(r, -9, 9), op = OPS[i % 4]; if (b == null) return null;
        var t = H.R(H.ri(r, -20, 24), Math.abs(a)), P = build([1, a, b, 1], [1, 0, 0, 1], t); if (!P) return null;
        var sol = H.cmp(P.A, 0) < 0 ? FLIP[op] : op, big = sol === '＞' || sol === '≥', whole = t[1] === 1;
        var fl = Math.floor(t[0] / t[1]), ce = Math.ceil(t[0] / t[1]);
        var ans = big ? (whole ? (hasEq(sol) ? fl : fl + 1) : ce) : (whole ? (hasEq(sol) ? fl : fl - 1) : fl);
        var wrong = whole ? (hasEq(sol) ? (big ? ans + 1 : ans - 1) : fl) : (big ? fl : ce);
        return H.Q('不等式 ' + ineqQ(P, op) + ' 的' + (big ? '最小' : '最大') + '整數解是多少？',
          steps(P, op) + '<br>' + (whole ? (hasEq(sol) ? F(t) + ' 本身也算' : F(t) + ' 本身不算') : F(t) + '＝' + D(t) + ' 不是整數') + '，所以' + (big ? '最小' : '最大') + '的整數是 <b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: [[wrong, whole ? '注意有沒有「＝」：端點自己算不算。' : (big ? '比 ' + D(t) + ' 大的整數要往上找。' : '比 ' + D(t) + ' 小的整數要往下找。'), whole ? 'ineqe' : 'ineqw']] }), V(P, op, { ask: big ? 'min' : 'max' }));
      } },
      // 解完選數線圖（係數合起來是負的，要反向）
      { k: 'graph', d: 2, n: 2, f: function (r, H, i) {
        var op = OPS[(i * 2 + H.ri(r, 0, 1)) % 4], P;
        if (i % 2 === 0) { var a = -H.ri(r, 2, 5), b = nz(r, -9, 9); if (b == null) return null; P = build([1, a, b, 1], [1, 0, 0, 1], H.ri(r, -5, 5)); }
        else { var c1 = H.ri(r, 1, 3), c2 = c1 + H.ri(r, 1, 3), b2 = nz(r, -8, 8); if (b2 == null) return null; P = build([1, c1, b2, 1], [1, c2, 0, 1], H.ri(r, -5, 5)); if (P && !P.R[2]) return null; }
        if (!P) return null;
        var sol = H.cmp(P.A, 0) < 0 ? FLIP[op] : op, t = P.t[0];
        var d = sol === '＞' || sol === '≥' ? 'r' : 'l', f = hasEq(sol) ? 'f' : 'o', fd = d === 'r' ? 'l' : 'r', ff = f === 'f' ? 'o' : 'f';
        return H.Q('不等式 ' + ineqQ(P, op) + ' 的解，在數線上要怎麼畫？', steps(P, op) + '<br>' + (hasEq(sol) ? '有「＝」→ 實心點' : '沒有「＝」→ 空心點') + '；' + (d === 'r' ? '往右' : '往左') + '。',
          H.mce(d + ',' + f, [[fd + ',' + f, 'ineqf'], [d + ',' + ff, 'ineqe'], [fd + ',' + ff, 'ineqd']], function (code) { return lineSVG(t, code); }), V(P, op));
      } },
      // ---------- d3 ----------
      // 有括號或分數
      { k: 'par', d: 3, n: 4, f: function (r, H, i) {
        var op = OPS[(i + H.ri(r, 0, 3)) % 4], t = H.ri(r, -6, 8), P, eqden = null, form = i % 4;
        if (form === 0 || form === 2) {
          var m = H.pick(r, [-4, -3, -2, 2, 3, 4]), s = nz(r, -6, 6), n = H.ri(r, -3, 3); if (s == null || n === m) return null;
          P = build([m, 1, s, 1], [1, n, 0, 1], t); if (!P || !P.R[2] && !n) return null;
        } else if (form === 1) {
          var p = H.pick(r, [2, 3, 4, 5]), k = H.pick(r, [1, 2, 3, -1, -2]), s1 = nz(r, -9, 9); if (s1 == null || (k * t + s1) % p) return null;
          P = build([1, k, s1, p], [1, 0, 0, 1], t); if (!P) return null;
          eqden = H.div(H.sub(P.R[2], s1), k);   // 去分母時右邊忘了乘
        } else {
          var p1 = H.pick(r, [2, 3, 4]), p2 = H.pick(r, [3, 4, 5, 6]), s2 = nz(r, -6, 6); if (p1 === p2 || s2 == null || (t + s2) % p1) return null;
          P = build([1, 1, s2, p1], [1, 1, 0, p2], t); if (!P || !P.R[2]) return null;
        }
        return H.Q('解不等式 ' + ineqQ(P, op) + '，結果是哪一個？', steps(P, op), opts(P, op, eqden), V(P, op));
      } },
      // 應用（最多／最少，答案是正整數）
      { k: 'app', d: 3, n: 3, f: function (r, H, i) {
        var kind = (i + H.ri(r, 0, 1) * 3) % 4, n, q, ex, op, bound, max, suf, wrong, sw, set = ['設可以鋸出 x 段', '設可以載 x 袋米', '設需要 x 頁', '設這個整數是 x'][kind];
        if (kind === 0) { var b = H.ri(r, 12, 35), L = H.ri(r, 150, 400); if (L % b === 0) return null; n = [L, b]; op = '≤'; bound = H.R(L, b); max = true; suf = '段';
          q = '一塊長 ' + L + ' 公分的木板，要鋸成一段段 ' + b + ' 公分長的小木條（剩下的不要），最多可以鋸出幾段？'; ex = b + 'x ≤ ' + L; sw = L + 'x ≤ ' + b; }
        else if (kind === 1) { var W = H.ri(r, 8, 15) * 100, w = H.ri(r, 60, 140), bb = H.pick(r, [25, 30, 40, 50]); if ((W - w) % bb === 0) return null; n = [W, w, bb]; op = '≤'; bound = H.R(W - w, bb); max = true; suf = '袋';
          q = '一輛小貨車最多可以載重 ' + W + ' 公斤，司機和工具共重 ' + w + ' 公斤，每袋米重 ' + bb + ' 公斤，最多可以載幾袋米？'; ex = w + ' ＋ ' + bb + 'x ≤ ' + W; sw = w + 'x ＋ ' + bb + ' ≤ ' + W; }
        else if (kind === 2) { var per = H.pick(r, [4, 6, 8, 9, 12]), N = H.ri(r, 40, 150); if (N % per === 0) return null; n = [per, N]; op = '≥'; bound = H.R(N, per); max = false; suf = '頁';
          q = '一本相簿每頁可以放 ' + per + ' 張相片，要把 ' + N + ' 張相片全部放進去，至少需要幾頁？'; ex = per + 'x ≥ ' + N; sw = N + 'x ≥ ' + per; }
        else { var a = H.ri(r, 3, 9), s = H.ri(r, 2, 20), T = H.ri(r, 20, 90); n = [a, s, T]; op = '＞'; bound = H.R(T + s, a); max = false; suf = '';
          q = '一個整數的 ' + a + ' 倍減去 ' + s + '，結果大於 ' + T + '。這個整數最小是多少？'; ex = a + 'x − ' + s + ' ＞ ' + T; sw = a + 'x − ' + s + ' ≥ ' + T; }
        var whole = bound[1] === 1, fl = Math.floor(bound[0] / bound[1]);
        var ans = max ? fl : whole ? (op === '＞' ? fl + 1 : fl) : fl + 1;
        wrong = max ? fl + 1 : whole ? fl : fl;
        if (ans <= 0) return null;
        var setup = [ex, [ex.replace(op, FLIP[op]), 'ineqword'], [sw, kind === 3 ? 'ineqword' : 'setup']];
        return H.Q(q, set + '，列式：' + ex + '，解得 x ' + op + ' ' + D(bound) + (whole ? '' : '（不是整數）') + '。<br>' + (max ? '最多 → 不能超過，往下取整數' : op === '＞' && whole ? '要大於 ' + D(bound) + '，' + D(bound) + ' 本身不行' : '最少 → 不夠就要再多一個，往上取整數') + '：<b>' + ans + '</b>' + (suf ? ' ' + suf : '') + '。',
          H.num(ans, { suf: suf || undefined, err: [[wrong, max ? '不能超過，要往下取整數。' : whole ? '「大於」不包含 ' + D(bound) + ' 本身。' : '不夠的那一點也要算，要往上取整數。', max || !whole ? 'ineqw' : 'ineqe']] }), { kind: kind, n: n },
          { setupOpts: setup });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
