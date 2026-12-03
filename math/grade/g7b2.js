/* 國一 七下 1-2 解二元一次聯立方程式（C4 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-13；格式 math/grade/G7_FORMAT.md）
   程式題 50（d1 20／d2 20／d3 10）。一律先選解 (x, y)、再選係數（a₁b₂−a₂b₁≠0，只出唯一解），答案 nums＋form 'pt'。
   素養題組 1 組由作者包掛（本節沒有模板應用題）。數字全部原創。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var pm = function (r, a, b) { return H.ri(r, a, b) * (r() < 0.5 ? -1 : 1); };
  var Pn = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };
  var lin = function (cs, vs) { return H.linText(cs, vs).replace(/ /g, ''); };
  var E = function (e) { return lin([e[0], e[1]], ['x', 'y']) + '＝' + F(e[2]); };       // e＝[a, b, c]：ax＋by＝c
  var P = function (x, y) { return '(' + F(x) + ', ' + F(y) + ')'; };
  var yt = function (b) { return lin([b], ['y']); };
  var plusY = function (b) { return b < 0 ? yt(b) : '＋' + yt(b); };
  var co = function (k) { return (k < 0 ? '−' : '＋') + (Math.abs(k) === 1 ? '' : Math.abs(k)); };   // 括號前的係數（含正負號）
  var mk = function (a, b, x, y) { return [a, b, a * x + b * y]; };
  var det = function (e1, e2) { return e1[0] * e2[1] - e2[0] * e1[1]; };
  // 整數解（克拉瑪公式）；不是整數回 null
  var solve = function (e1, e2) { var D = det(e1, e2); if (!D) return null; var xn = e1[2] * e2[1] - e2[2] * e1[1], yn = e1[0] * e2[2] - e2[0] * e1[2]; return xn % D || yn % D ? null : [xn / D + 0, yn / D + 0]; };
  var sys = function (e1, e2) { return '<br>(1) ' + E(e1) + '<br>(2) ' + E(e2); };
  var ptAns = function (x0, y0, errs) { return H.nums([x0, y0], ['x', 'y'], { form: 'pt', neg: true, err: [[H.tup(y0, x0), '先寫 x、再寫 y。', 'xyswp']].concat(errs || []) }); };
  // 代回 (1) 求另一個未知數的算式
  // 係數是 ±1 時直接寫乘出來的數（−1×4 → −4）
  var back = function (e, o, val) {
    if (o === 0) return (Math.abs(e[0]) === 1 ? F(e[0] * val) : F(e[0]) + '×' + Pn(val)) + plusY(e[1]) + '＝' + F(e[2]);
    return lin([e[0]], ['x']) + (Math.abs(e[1]) === 1 ? (e[1] * val < 0 ? '−' : '＋') + Math.abs(val) : (e[1] < 0 ? '−' : '＋') + Math.abs(e[1]) + '×' + Pn(val)) + '＝' + F(e[2]);
  };
  // 加減消去挑乘數比較小的那個未知數（係數相反就直接相加）
  var bestT = function (e1, e2) { var sc = function (t) { var m = mult(e1, e2, t); return Math.max(m[0], Math.abs(m[1])); }; return sc(0) < sc(1) ? 0 : 1; };
  // 加減消去的倍數：消去第 t 個未知數（0＝x、1＝y），m1＝(1) 乘幾倍（正）、m2＝(2) 乘幾倍（含正負：負＝相減）
  var mult = function (e1, e2, t) { var L = H.lcm(Math.abs(e1[t]), Math.abs(e2[t])), m1 = L / Math.abs(e1[t]); return [m1, -e1[t] * m1 / e2[t]]; };
  function elimWhy(e1, e2, t, x0, y0) {
    var m = mult(e1, e2, t), m1 = m[0], m2 = m[1], o = 1 - t, vn = t ? 'y' : 'x', on = t ? 'x' : 'y';
    var rs = [0, 1, 2].map(function (j) { return m1 * e1[j] + m2 * e2[j]; }), s = '';
    if (m1 !== 1) s += '(1)×' + m1 + '：' + E(e1.map(function (v) { return v * m1; })) + '；';
    if (Math.abs(m2) !== 1) s += '(2)×' + Math.abs(m2) + '：' + E(e2.map(function (v) { return v * Math.abs(m2); })) + '；';
    s += vn + ' 的係數' + (m2 < 0 ? '一樣，兩式相減' : '相反，兩式相加') + '：' + lin([rs[o]], [on]) + '＝' + F(rs[2]) + (rs[o] === 1 ? '' : '，' + on + '＝' + F(o ? y0 : x0)) + '。';
    return s + '代回 (1)：' + back(e1, o, o ? y0 : x0) + '，' + vn + '＝' + F(t ? y0 : x0) + '。解是 <b>' + P(x0, y0) + '</b>。';
  }
  // 加減消去常見錯：mode 'sign'＝相加減時等號右邊沒跟著變號；'nomul'＝乘倍數時等號右邊沒乘 → 算出來的錯答
  function elimErr(e1, e2, t, x0, y0, mode) {
    var m = mult(e1, e2, t), m1 = m[0], m2 = m[1], o = 1 - t, oc = m1 * e1[o] + m2 * e2[o];
    var wc = mode === 'nomul' ? e1[2] + Math.sign(m2) * e2[2] : m1 * e1[2] - m2 * e2[2];   // nomul：兩式的常數項都沒乘倍數
    if (wc % oc) return [];
    var u = wc / oc + 0; if (u === (o ? y0 : x0)) return [];
    var msg = mode === 'nomul' ? '乘倍數時，等號右邊的數也要一起乘。' : '兩式相加減時，等號右邊的數也要跟著加減。', out = [];
    var w = (e1[2] - e1[o] * u) / e1[t];
    if (w === Math.round(w)) out.push([o ? H.tup(w + 0, u) : H.tup(u, w + 0), msg, 'elim']);
    if (o === 0) out.push([u, msg, 'elim']);
    return out;
  }

  MG.unit({
    id: 'g7b2', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '代入消去法：把一個式子寫成「y＝…」（或「x＝…」），整個代進另一個式子，就只剩一個未知數。',
        ex: '(1) y＝2x−1、(2) 3x＋y＝9<br>把 (1) 代入 (2)：3x＋(2x−1)＝9，5x−1＝9，5x＝10，x＝2；<br>代回 (1)：y＝2×2−1＝3。解是 <b>(2, 3)</b>。',
        why: '(1) 說 y 和 2x−1 一樣大，所以 (2) 裡的 y 可以整個換成 2x−1；兩個未知數變一個，就會解了。' },
      { t: '代入時一定要加括號：前面的係數要乘到括號裡的每一項。',
        ex: '(1) y＝x−2、(2) 2x−3y＝4<br>代入：2x−3(x−2)＝4，2x−3x＋6＝4，−x＝−2，x＝2；y＝2−2＝0。解是 <b>(2, 0)</b>。<br>沒加括號寫成 2x−3x−2＝4 就錯了。',
        why: '−3y 是「−3 乘 y」，y 換成 x−2 後，是 −3 乘「整個 x−2」：−3×x 和 −3×(−2) 都要乘。' },
      { t: '加減消去法：某個未知數的係數一樣就兩式相減，係數相反就兩式相加，把它消掉。',
        ex: '(1) 3x＋2y＝16、(2) x−2y＝0<br>y 的係數 2 和 −2 相反，(1)＋(2)：4x＝16，x＝4；<br>代回 (2)：4−2y＝0，y＝2。解是 <b>(4, 2)</b>。',
        why: '等號兩邊一樣大的式子相加（或相減），結果還是一樣大，就像兩座平衡的天平疊在一起。' },
      { t: '係數不一樣時，先把式子乘一個數，讓係數變成一樣（或相反）；整條式子每一項都要乘，包括等號右邊。',
        ex: '(1) 2x＋3y＝8、(2) 3x＋2y＝7<br>(1)×3：6x＋9y＝24；(2)×2：6x＋4y＝14；<br>相減：5y＝10，y＝2；代回 (1)：2x＋6＝8，x＝1。解是 <b>(1, 2)</b>。',
        why: '等號兩邊同乘一個數，還是相等；只乘左邊不乘右邊，式子就不成立了。' },
      { t: '解出來要驗算：代回「兩個原來的式子」都成立才對。哪一種方法快？有「y＝…」用代入，係數一樣或相反用加減。',
        ex: '(1, 2) 代回 2x＋3y＝8：2＋6＝8 ✓；代回 3x＋2y＝7：3＋4＝7 ✓。',
        why: '聯立方程式的解要兩個式子同時成立，只代一個式子檢查，可能剛好只滿足那一條。' }
    ],
    // 🎞️ S：兩座天平疊起來＝加減消去（程式在 math/grade/g7-ui.js，U 包寫）
    learn: [{ steps: 'S' }],
    gens: [
      // ---------- d1 ----------
      // 代入消去：一式已經是 y＝…（或 x＝…）
      { k: 'sub', d: 1, n: 7, f: function (r, H, i) {
        var x0 = pm(r, 1, 9), y0 = pm(r, 1, 9), p = pm(r, 1, 4), a = pm(r, 1, 6), b = pm(r, 1, 6); if (x0 === y0) return null;
        var yf = i % 2 === 0, q = yf ? y0 - p * x0 : x0 - p * y0; if (!q || Math.abs(q) > 20) return null;
        var c = a * x0 + b * y0, K = yf ? a + b * p : a * p + b; if (!K) return null;
        var v1 = yf ? 'x' : 'y', rhs = lin([p, q], [v1]), e1 = (yf ? 'y＝' : 'x＝') + rhs, Rv = yf ? c - b * q : c - a * q;
        var subTxt = yf ? lin([a], ['x']) + co(b) + '(' + rhs + ')' : (a < 0 ? '−' : '') + (Math.abs(a) === 1 ? '' : Math.abs(a)) + '(' + rhs + ')' + plusY(b);
        var errs = [], wr = c - q;   // 沒加括號：常數項沒乘到係數
        if (wr % K === 0) { var u = wr / K + 0, w = yf ? [u, p * u + q] : [p * u + q, u]; if (w[0] !== x0 || w[1] !== y0) errs.push([H.tup(w[0], w[1]), '代入時要整個加括號，括號外的數要乘到每一項。', 'subs']); }
        return H.Q('用代入消去法解聯立方程式：<br>(1) ' + e1 + '<br>(2) ' + E([a, b, c]) + '<br>(x, y)＝？',
          '把 (1) 整個代入 (2)（要加括號）：' + subTxt + '＝' + F(c) + '，整理得 ' + lin([K], [v1]) + '＝' + F(Rv) + '，' + v1 + '＝' + F(yf ? x0 : y0) + '；代回 (1)：' + (yf ? 'y' : 'x') + '＝' + F(yf ? y0 : x0) + '。解是 <b>' + P(x0, y0) + '</b>。',
          ptAns(x0, y0, errs), { form: yf ? 'y' : 'x', p: p, q: q, a: a, b: b, c: c });
      } },
      // 加減消去：某個未知數的係數已經一樣或相反
      { k: 'add', d: 1, n: 7, f: function (r, H, i) {
        var x0 = pm(r, 1, 9), y0 = pm(r, 1, 9), t = i % 2 === 0 ? 1 : 0; if (x0 === y0) return null;
        var c1 = [pm(r, 1, 6), pm(r, 1, 6)], c2 = [pm(r, 1, 6), pm(r, 1, 6)]; c2[t] = r() < 0.6 ? -c1[t] : c1[t];
        var e1 = mk(c1[0], c1[1], x0, y0), e2 = mk(c2[0], c2[1], x0, y0); if (!det(e1, e2)) return null;
        return H.Q('用加減消去法解聯立方程式：' + sys(e1, e2) + '<br>(x, y)＝？', elimWhy(e1, e2, t, x0, y0), ptAns(x0, y0, elimErr(e1, e2, t, x0, y0, 'sign')), { e1: e1, e2: e2 });
      } },
      // 要一步消去某個未知數，該怎麼做（選擇）
      { k: 'how', d: 1, n: 6, f: function (r, H, i) {
        var t = i % 2 === 0 ? 1 : 0, vn = t ? 'y' : 'x', s1 = [pm(r, 1, 9), pm(r, 1, 9)], s2 = [pm(r, 1, 9), pm(r, 1, 9)];
        s1[t] = pm(r, 1, 6); s2[t] = r() < 0.5 ? -s1[t] : s1[t];
        var x0 = pm(r, 1, 6), y0 = pm(r, 1, 6), e1 = mk(s1[0], s1[1], x0, y0), e2 = mk(s2[0], s2[1], x0, y0); if (!det(e1, e2)) return null;
        var ops = [['(1)＋(2)', 1, 1], ['(1)−(2)', 1, -1], ['(2)−(1)', -1, 1], ['(1)×2＋(2)', 2, 1], ['(1)＋(2)×2', 1, 2], ['(1)×2−(2)', 2, -1]];
        var kills = function (o) { return o[1] * e1[t] + o[2] * e2[t] === 0; }, good = ops.filter(kills)[0];
        return H.Q('解聯立方程式' + sys(e1, e2) + '<br>想用加減消去法<b>一步</b>消去 ' + vn + '，要怎麼做？',
          vn + ' 的係數是 ' + F(e1[t]) + ' 和 ' + F(e2[t]) + '：' + (e1[t] === e2[t] ? '一樣，兩式相減' : '相反，兩式相加') + '，' + vn + ' 就消掉了，所以是 <b>' + good[0] + '</b>。',
          H.mce(good[0], ops.filter(function (o) { return !kills(o); }).map(function (o) { return [o[0], 'elim']; })), { t1: e1[t], t2: e2[t], ops: ops });
      } },
      // ---------- d2 ----------
      // 乘一個式子再加減
      { k: 'mul', d: 2, n: 7, f: function (r, H, i) {
        var x0 = pm(r, 1, 9), y0 = pm(r, 1, 9), t = i % 2 === 0 ? 1 : 0, m = H.pick(r, [2, 3]); if (x0 === y0) return null;
        var c1 = [pm(r, 1, 6), pm(r, 1, 6)], c2 = [pm(r, 1, 9), pm(r, 1, 9)];
        c1[t] = pm(r, 1, 3); c2[t] = c1[t] * m * (r() < 0.5 ? -1 : 1);
        if (r() < 0.4) { var tmp = c1; c1 = c2; c2 = tmp; }   // 要乘的有時是 (2)
        var e1 = mk(c1[0], c1[1], x0, y0), e2 = mk(c2[0], c2[1], x0, y0); if (!det(e1, e2) || Math.abs(e1[2]) > 80 || Math.abs(e2[2]) > 80) return null;
        return H.Q('解聯立方程式：' + sys(e1, e2) + '<br>(x, y)＝？', elimWhy(e1, e2, t, x0, y0), ptAns(x0, y0, elimErr(e1, e2, t, x0, y0, 'nomul')), { e1: e1, e2: e2 });
      } },
      // 兩個式子都要乘
      { k: 'mulb', d: 2, n: 7, f: function (r, H, i) {
        var x0 = pm(r, 1, 6), y0 = pm(r, 1, 6), t = i % 2 === 0 ? 1 : 0; if (x0 === y0) return null;
        var a1 = pm(r, 2, 5), b1 = pm(r, 2, 5), a2 = pm(r, 2, 5), b2 = pm(r, 2, 5);
        var nodiv = function (p, q) { p = Math.abs(p); q = Math.abs(q); return p % q !== 0 && q % p !== 0; };
        if (!nodiv(a1, a2) || !nodiv(b1, b2)) return null;
        var e1 = mk(a1, b1, x0, y0), e2 = mk(a2, b2, x0, y0); if (!det(e1, e2)) return null;
        return H.Q('解聯立方程式：' + sys(e1, e2) + '<br>(x, y)＝？', elimWhy(e1, e2, t, x0, y0), ptAns(x0, y0, elimErr(e1, e2, t, x0, y0, 'sign')), { e1: e1, e2: e2 });
      } },
      // 哪一步開始錯（偶數題加減消去、奇數題代入消去）；錯在哪一步由程式注入，後面的步驟照錯的數繼續算
      { k: 'step', d: 2, n: 6, f: function (r, H, i) {
        var bad = H.ri(r, 1, 4), x0 = pm(r, 1, 6), y0 = pm(r, 1, 6), lines, eqs, why, v;
        if (i % 2 === 0) {
          var b = pm(r, 1, 5), a1 = pm(r, 1, 6), D = pm(r, 1, 3), a2 = a1 - D; if (!a2) return null;
          var c1 = a1 * x0 + b * y0, c2 = a2 * x0 + b * y0;
          var s1 = bad === 1 ? c1 + c2 : c1 - c2; if (bad === 1 && !c2) return null; if (s1 % D) return null;
          var X = (bad === 2 ? -s1 / D : s1 / D) + 0; if (bad === 2 && !s1) return null;
          var M = bad === 3 ? c1 + a1 * X : c1 - a1 * X; if (bad === 3 && !X) return null; if (M % b) return null;
          var Y = (bad === 4 ? -M / b : M / b) + 0; if (bad === 4 && !M) return null;
          eqs = '(1) ' + E([a1, b, c1]) + '<br>(2) ' + E([a2, b, c2]);
          lines = ['(1)−(2)：' + lin([D], ['x']) + '＝' + F(s1), 'x＝' + F(X), '把 x＝' + F(X) + ' 代入 (1)：' + F(a1) + '×' + Pn(X) + plusY(b) + '＝' + F(c1) + '，' + yt(b) + '＝' + F(M), 'y＝' + F(Y)];
          why = ['(1)−(2) 時，等號右邊也要相減：' + F(c1) + '−' + Pn(c2) + '＝' + F(c1 - c2) + '。',
            '兩邊同除以 x 的係數 ' + F(D) + '：x＝' + F(s1) + '÷' + Pn(D) + '＝' + F(s1 / D) + '，正負號要算對。',
            F(a1) + '×' + Pn(X) + '＝' + F(a1 * X) + ' 移到右邊要變號：' + yt(b) + '＝' + F(c1) + '−' + Pn(a1 * X) + '＝' + F(c1 - a1 * X) + '。',
            '兩邊同除以 ' + F(b) + '：y＝' + F(M) + '÷' + Pn(b) + '＝' + F(M / b) + '。'][bad - 1];
          v = { kind: 'e', a1: a1, a2: a2, b: b, c1: c1, c2: c2, s: [s1, X, M, Y] };
        } else {
          var p = pm(r, 1, 3), q = y0 - p * x0, a = pm(r, 1, 6), bb = pm(r, 2, 5), c = a * x0 + bb * y0, K = a + bb * p;
          if (!q || Math.abs(q) > 12 || !K || (bad === 1 && p < 0)) return null;
          var rhs = lin([p, q], ['x']), paren = bad !== 1;
          var Rv = bad === 1 ? c - q : bad === 2 ? c + bb * q : c - bb * q; if (Rv % K) return null;
          var X2 = (bad === 3 ? -Rv / K : Rv / K) + 0; if (bad === 3 && !Rv) return null;
          var Y2 = bad === 4 ? p * X2 - q : p * X2 + q;
          eqs = '(1) y＝' + rhs + '<br>(2) ' + E([a, bb, c]);
          lines = ['把 (1) 代入 (2)：' + lin([a], ['x']) + (bb < 0 ? '−' : '＋') + Math.abs(bb) + (paren ? '(' + rhs + ')' : '×' + rhs) + '＝' + F(c), '整理：' + lin([K], ['x']) + '＝' + F(Rv), 'x＝' + F(X2), '代回 (1)：y＝' + F(p) + '×' + Pn(X2) + (q < 0 ? '−' : '＋') + Math.abs(q) + '＝' + F(Y2)];
          why = ['代入時要整個加括號：' + lin([a], ['x']) + co(bb) + '(' + rhs + ')，' + F(bb) + ' 要乘到括號裡每一項。',
            '展開是 ' + lin([K], ['x']) + (bb * q < 0 ? '−' : '＋') + Math.abs(bb * q) + '＝' + F(c) + '，常數項移到右邊要變號：' + lin([K], ['x']) + '＝' + F(c - bb * q) + '。',
            '兩邊同除以 ' + F(K) + '：x＝' + F(Rv) + '÷' + Pn(K) + '＝' + F(Rv / K) + '。',
            'y＝' + F(p) + '×' + Pn(X2) + (q < 0 ? '−' : '＋') + Math.abs(q) + '＝' + F(p * X2 + q) + '，常數項的正負號要照抄。'][bad - 1];
          v = { kind: 's', p: p, q: q, a: a, b: bb, c: c, paren: paren, s: [K, Rv, X2, Y2] };
        }
        var ans = '第 ' + bad + ' 步';
        return H.Q('小明解下面的聯立方程式，從哪一步<b>開始</b>做錯了？<br>' + eqs + '<br>' + lines.map(function (s, j) { return '①②③④'.charAt(j) + ' ' + s; }).join('<br>'),
          '第 ' + bad + ' 步錯了：' + why + '正確的解是 ' + P(x0, y0) + '，算完記得代回兩個原式驗算。',
          H.mce(ans, [1, 2, 3, 4].filter(function (k) { return k !== bad; }).map(function (k) { return ['第 ' + k + ' 步', 'read']; })), v);
      } },
      // ---------- d3 ----------
      // 含括號或分數係數：先整理成 ax＋by＝c
      { k: 'par', d: 3, n: 4, f: function (r, H, i) {
        var x0 = pm(r, 1, 8), y0 = pm(r, 1, 8), n1, n2, t1, t2, w1, w2, v, msg, ee; if (x0 === y0) return null;
        var paren = function (k, vn, s) { return (k < 0 ? '−' : '') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + '(' + vn + (s < 0 ? '−' : '＋') + Math.abs(s) + ')'; };
        if (i % 2 === 0) {
          var a1 = pm(r, 2, 4), p = pm(r, 1, 5), b1 = pm(r, 1, 5), a2 = pm(r, 1, 5), b2 = pm(r, 2, 4), q = pm(r, 1, 5);
          var c1 = a1 * (x0 + p) + b1 * y0, c2 = a2 * x0 + b2 * (y0 + q);
          n1 = [a1, b1, c1 - a1 * p]; n2 = [a2, b2, c2 - b2 * q];
          t1 = paren(a1, 'x', p) + plusY(b1) + '＝' + F(c1); t2 = lin([a2], ['x']) + (b2 < 0 ? '−' : '＋') + paren(Math.abs(b2), 'y', q) + '＝' + F(c2);
          w1 = [a1, b1, c1 - p]; w2 = [a2, b2, c2 - q]; msg = '去括號時，括號外的數要乘到括號裡的每一項。'; ee = 'distr';
          v = { kind: 'p', a1: a1, p: p, b1: b1, c1: c1, a2: a2, b2: b2, q: q, c2: c2 };
        } else {
          var m = H.pick(r, [2, 3, 4]), nn = H.pick(r, [2, 3, 4, 6].filter(function (z) { return z !== m; })), sx = r() < 0.7 ? 1 : -1, sy = r() < 0.6 ? 1 : -1;
          x0 = m * pm(r, 1, 3); y0 = nn * pm(r, 1, 3); if (x0 === y0) return null;
          var A2 = pm(r, 1, 4), B2 = pm(r, 1, 4), L = H.lcm(m, nn), k1 = sx * x0 / m + sy * y0 / nn;
          n1 = [sx * L / m, sy * L / nn, k1 * L]; n2 = mk(A2, B2, x0, y0);
          t1 = (sx < 0 ? '−' : '') + '[[x/' + m + ']]' + (sy < 0 ? '−' : '＋') + '[[y/' + nn + ']]＝' + F(k1); t2 = E(n2);
          w1 = [n1[0], n1[1], k1]; w2 = n2; msg = '兩邊同乘 ' + L + ' 時，等號右邊的數也要乘。'; ee = 'eqden';
          v = { kind: 'f', m: m, n: nn, sx: sx, sy: sy, k1: k1, e2: n2 };
        }
        if (!det(n1, n2)) return null;
        var errs = [], ws = solve(w1, w2); if (ws && (ws[0] !== x0 || ws[1] !== y0)) errs.push([H.tup(ws[0], ws[1]), msg, ee]);
        return H.Q('解聯立方程式：<br>(1) ' + t1 + '<br>(2) ' + t2 + '<br>(x, y)＝？',
          '先整理成 ax＋by＝c 的樣子：(1) ' + E(n1) + '，(2) ' + E(n2) + '。再用加減消去：' + elimWhy(n1, n2, bestT(n1, n2), x0, y0).replace(/代回 \(1\)/, '代回整理後的 (1)'),
          ptAns(x0, y0, errs), v);
      } },
      // 已知解，求式子裡的 a、b
      { k: 'param', d: 3, n: 3, f: function (r, H, i) {
        var p = pm(r, 1, 5), q = pm(r, 1, 5), a = pm(r, 1, 6), b = pm(r, 1, 6); if (a === b) return null;
        var V = [[['ax＋by', [p, q]], ['bx−ay', [-q, p]]], [['ax−by', [p, -q]], ['ax＋by', [p, q]]], [['ax＋by', [p, q]], ['bx＋ay', [q, p]]]][i % 3];
        var M1 = V[0][1], M2 = V[1][1], c1 = M1[0] * a + M1[1] * b, c2 = M2[0] * a + M2[1] * b;
        if (M1[0] * M2[1] - M2[0] * M1[1] === 0) return null;
        return H.Q('已知 x＝' + F(p) + '、y＝' + F(q) + ' 是聯立方程式<br>(1) ' + V[0][0] + '＝' + F(c1) + '<br>(2) ' + V[1][0] + '＝' + F(c2) + '<br>的解，(a, b)＝？',
          '把 x＝' + F(p) + '、y＝' + F(q) + ' 代入，變成 a、b 的聯立方程式：' + lin(M1, ['a', 'b']) + '＝' + F(c1) + '，' + lin(M2, ['a', 'b']) + '＝' + F(c2) + '；用加減消去解得 a＝' + F(a) + '、b＝' + F(b) + '，所以 <b>(a, b)＝' + P(a, b) + '</b>。',
          H.nums([a, b], ['a', 'b'], { form: 'pt', neg: true, err: [[H.tup(b, a), '先寫 a、再寫 b。', 'xyswp']] }), { p: p, q: q, c1: c1, c2: c2, kind: i % 3 });
      } },
      // 哪一組聯立方程式的解是 (x₀, y₀)（錯選項：只有一式成立、x y 對調才成立）
      { k: 'pick', d: 3, n: 3, f: function (r, H) {
        var x0 = pm(r, 1, 6), y0 = pm(r, 1, 6), a1 = pm(r, 1, 5), b1 = pm(r, 1, 5), a2 = pm(r, 1, 5), b2 = pm(r, 1, 5);
        if (x0 === y0 || a1 === b1 || a1 * b2 - a2 * b1 === 0) return null;
        var e1 = mk(a1, b1, x0, y0), e2 = mk(a2, b2, x0, y0), d1 = pm(r, 1, 2), d2 = pm(r, 1, 2);
        var cs = [[e1, e2], [e1, [a2, b2, e2[2] + d2]], [[a1, b1, e1[2] + d1], e2], [mk(a1, b1, y0, x0), mk(a2, b2, y0, x0)]];
        var T = function (s) { return E(s[0]) + '，' + E(s[1]); };
        return H.Q('下面哪一組聯立方程式的解是 x＝' + F(x0) + '、y＝' + F(y0) + '？',
          '把 x＝' + F(x0) + '、y＝' + F(y0) + ' 代進每一組，<b>兩個式子都成立</b>的才對：' + T(cs[0]) + '。其他組只有一個式子成立，或是要把 x、y 對調才成立。',
          H.mce(T(cs[0]), [[T(cs[1]), 'pair'], [T(cs[2]), 'pair'], [T(cs[3]), 'xyswp']]), { x0: x0, y0: y0, cands: cs.map(function (s) { return [T(s)].concat(s[0], s[1]); }) });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
