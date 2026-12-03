/* 國一 七上 1-2 整數的加減（C1 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-2；格式 math/grade/G7_FORMAT.md）
   程式題 50（d1 20／d2 20／d3 10）；模板應用題、素養題組歸 A1（g7w-a1.js）。數字全部原創。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };     // 算式裡的負數加括號
  var sg = function (r) { return r() < 0.5 ? -1 : 1; };
  // 錯答去重、去掉跟正解一樣的
  var uniq = function (errs, ans) { var out = []; errs.forEach(function (x) { if (!H.eq(x[0], ans) && !out.some(function (y) { return H.eq(y[0], x[0]); })) out.push(x); }); return out; };
  var W = function (errs) { return errs.map(function (x) { return [x[0], x[2]]; }); };   // err 列 → mce 錯答
  var mc3 = function (o) { return o && o.opts.length >= 3 ? o : null; };               // 至少 3 個選項，不然重抽

  MG.unit({
    id: 'g7a2', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '加法＝在數線上走路：加正數往右走，加負數往左走。',
        ex: '(−3)＋5：從 −3 往右走 5 步，到 <b>2</b>。<br>4＋(−6)：從 4 往左走 6 步，到 <b>−2</b>。',
        why: '把正數想成「往前走」、負數想成「往後退」，加起來就是最後停在哪裡。' },
      { t: '同號相加：絕對值相加、符號不變；異號相加：大的減小的，符號跟絕對值大的一樣。',
        ex: '(−4)＋(−6)＝−(4＋6)＝<b>−10</b>。<br>(−9)＋4：9−4＝5，−9 的絕對值比較大，所以是 <b>−5</b>。',
        why: '一正一負會互相抵消：欠 9 元、有 4 元，還完還欠 5 元。' },
      { t: '減去一個數，等於加上它的相反數：a−b＝a＋(−b)。',
        ex: '3−(−5)＝3＋5＝<b>8</b>。<br>−2−6＝−2＋(−6)＝<b>−8</b>。',
        why: '減去 −5，就像拿走一筆 5 元的欠債，你反而多了 5 元。' },
      { t: '交換律、結合律：每個數「帶著前面的符號」一起搬，可以先湊整再算。',
        ex: '(−27)＋58＋27＝[(−27)＋27]＋58＝0＋58＝<b>58</b>。<br>46−19−26＝46−26−19＝20−19＝<b>1</b>。',
        why: '把減法都看成「加上負數」，加法的順序就可以隨便換，結果不變。' },
      { t: '去括號：括號前是負號，拿掉括號時裡面每一項都要變號。',
        ex: '−(4＋7)＝−4−7＝<b>−11</b>。<br>10−(4−7)＝10−4＋7＝<b>13</b>。',
        why: '−(a−b) 是「把 a−b 整個拿走」：拿走 a，也要把原本減掉的 b 還回來，所以 −(a−b)＝−a＋b。' }
    ],
    // 學頁元件（g7-ui.js，U 包）：🎞️ H 數線走路、🧩 正負片（紅＋1 藍−1 抵消）、🧩 數線走路
    learn: [{ steps: 'H' }, { widget: 'tiles', mode: 'chips' }, { widget: 'numline', mode: 'walk' }],
    gens: [
      // ---------- d1 ----------
      // 加法：至少一個負數；每 3 題第 3 題是選擇（只出一正一負）
      { k: 'add', d: 1, n: 10, f: function (r, H, i) {
        var a = sg(r) * H.ri(r, 1, 20), b = sg(r) * H.ri(r, 1, 20), ans = a + b;
        if ((a > 0 && b > 0) || !ans) return null;
        var ex = F(a) + '＋' + P(b), mix = a * b < 0, A = Math.abs(a), B = Math.abs(b), s = ans < 0 ? -1 : 1;
        var why = mix ? '一正一負會互相抵消：' + Math.max(A, B) + '−' + Math.min(A, B) + '＝' + Math.abs(ans) + '，符號跟絕對值大的 ' + F(A > B ? a : b) + ' 一樣，所以 ' + ex + '＝<b>' + F(ans) + '</b>。'
          : '兩個都是負數：絕對值相加 ' + A + '＋' + B + '＝' + (A + B) + '，符號還是負的，所以 ' + ex + '＝<b>' + F(ans) + '</b>。';
        if (i % 3 === 2) {
          if (!mix) return null;
          return H.Q('計算 ' + ex + '，結果是哪一個？', why, mc3(H.mce(ans, [[-ans, 'addsg'], [s * (A + B), 'addsg'], [-s * (A + B), 'addsg']])), { a: a, b: b });
        }
        var errs = mix ? [[-ans, '符號要跟絕對值大的那個數一樣。', 'addsg'], [s * (A + B), '一正一負不是相加，是互相抵消（大的減小的）。', 'addsg']]
          : [[A + B, '兩個負數相加，結果還是負的。', 'addsg'], [-Math.abs(A - B), '同號相加要把絕對值加起來。', 'addsg']];
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: uniq(errs, ans) }), { a: a, b: b });
      } },
      // 減法：減數是負的占 6／10；奇數題選擇
      { k: 'sub', d: 1, n: 10, f: function (r, H, i) {
        var a = sg(r) * H.ri(r, 1, 20), b = (i % 4 < 2 ? -1 : 1) * H.ri(r, 1, 20), ans = a - b;
        if (!ans) return null;
        var ex = F(a) + '−' + P(b);
        var why = b < 0 ? '減去 ' + F(b) + ' 等於加上它的相反數 ' + (-b) + '：' + F(a) + '＋' + (-b) + '＝<b>' + F(ans) + '</b>。'
          : '減去 ' + b + ' 等於加上 −' + b + '：' + F(a) + '＋(−' + b + ')＝<b>' + F(ans) + '</b>。';
        var errs = b < 0 ? [[a + b, '減去負數要變成加上正數。', 'subng'], [-ans, '算出來的符號反了。', 'addsg']]
          : [[a + b, '減去 ' + b + ' 是往左（負的方向）走 ' + b + ' 步。', 'addsg'], [-ans, '算出來的符號反了。', 'addsg']];
        errs = uniq(errs, ans);
        if (i % 2) return H.Q('計算 ' + ex + '，結果是哪一個？', why, mc3(H.mce(ans, W(errs).concat([[-(a + b), b < 0 ? 'subng' : 'addsg']]))), { a: a, b: b });
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: errs }), { a: a, b: b });
      } },
      // ---------- d2 ----------
      // 連加減 3～4 項（至少一項是負數）
      { k: 'chain', d: 2, n: 7, f: function (r, H, i) {
        var m = 3 + i % 2, t0 = sg(r) * H.ri(r, 1, 50), ex = F(t0), flat = F(t0), ans = t0, pos = Math.max(t0, 0), neg = Math.min(t0, 0), terms = [], k = -1;
        for (var j = 1; j < m; j++) {
          var op = r() < 0.5 ? '＋' : '−', v = sg(r) * H.ri(r, 1, 50), c = op === '＋' ? v : -v;
          terms.push([op, v]); ex += op + P(v); flat += c < 0 ? '−' + (-c) : '＋' + c; ans += c;
          if (c > 0) pos += c; else neg += c;
          if (k < 0 && v < 0) k = j - 1;
        }
        if (k < 0 || Math.abs(ans) > 99) return null;
        var tk = terms[k], ck = tk[0] === '＋' ? tk[1] : -tk[1];
        var errs = [[ans - 2 * ck, tk[0] === '−' ? '−(' + F(tk[1]) + ') 要變成 ＋' + (-tk[1]) + '。' : '＋(' + F(tk[1]) + ') 就是 −' + (-tk[1]) + '。', tk[0] === '−' ? 'subng' : 'addsg'], [-ans, '算出來的符號反了。', 'addsg']];
        return H.Q('計算：' + ex + '＝？', '先整理符號：' + ex + '＝' + flat + '；正的合起來是 ' + pos + '，負的合起來是 ' + F(neg) + '，' + pos + '＋' + P(neg) + '＝<b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: uniq(errs, ans) }), { ex: ex });
      } },
      // 去括號：a−(b−c)、−(a＋b)＋c、a−(−b＋c)
      { k: 'paren', d: 2, n: 7, f: function (r, H, i) {
        var t = i % 3, a = sg(r) * H.ri(r, 1, 40), b = H.ri(r, 1, 40), c = H.ri(r, 1, 40), ex, open, ans, bad;
        if (b === c) return null;
        if (t === 0) { ex = F(a) + '−(' + b + '−' + c + ')'; open = F(a) + '−' + b + '＋' + c; ans = a - b + c; bad = a - b - c; }
        else if (t === 1) { a = Math.abs(a); c = H.ri(r, 1, 60); ex = '−(' + a + '＋' + b + ')＋' + c; open = '−' + a + '−' + b + '＋' + c; ans = -a - b + c; bad = -a + b + c; }
        else { ex = F(a) + '−(−' + b + '＋' + c + ')'; open = F(a) + '＋' + b + '−' + c; ans = a + b - c; bad = a - b + c; }
        return H.Q('計算：' + ex + '＝？', '括號前面是負號，拿掉括號時裡面每一項都要變號：' + ex + '＝' + open + '＝<b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: uniq([[bad, '去括號時，括號裡的每一項都要變號。', 'paren'], [-ans, '算出來的符號反了。', 'addsg']], ans) }), { ex: ex });
      } },
      // 交換結合湊整（選寫法）：錯的寫法＝搬家時沒帶著自己的符號
      { k: 'law', d: 2, n: 6, f: function (r, H, i) {
        var T = H.pick(r, [100, 200]), b = H.ri(r, 11, 89), a, c;
        if (i % 2 === 0) { a = -H.ri(r, 13, 87); c = T - a; } else { a = H.ri(r, 13, 87); c = -(T + a); }   // a＋c 湊成整百
        if (a % 10 === 0 || b % 10 === 0) return null;
        var ex = F(a) + '−' + b + '＋' + P(c), ans = a - b + c, sum = a + c, good = '[' + F(a) + '＋' + P(c) + ']−' + b;   // 外層用中括號，裡面才有小括號（同重點卡）
        return H.Q('計算 ' + ex + ' 時，想先把 ' + F(a) + ' 和 ' + P(c) + ' 湊在一起算。哪一種寫法跟原式的結果一樣？',
          '每個數要「帶著前面的符號」一起搬家：' + ex + '＝' + good + '＝' + F(sum) + '−' + b + '＝<b>' + F(ans) + '</b>。',
          mc3(H.mce(good, [[F(a) + '−[' + b + '＋' + P(c) + ']', 'paren'], ['[' + F(a) + '＋' + P(c) + ']＋' + b, 'paren'], ['[' + F(a) + '−' + P(c) + ']−' + b, 'addsg']])), { ex: ex });
      } },
      // ---------- d3 ----------
      // 三位數、含中括號
      { k: 'big', d: 3, n: 5, f: function (r, H, i) {
        var a = sg(r) * H.ri(r, 100, 999), b = H.ri(r, 100, 999), c = H.ri(r, 100, 999), d = H.ri(r, 100, 999), ex, why, ans, errs;
        if (i % 2 === 0) {
          var in1 = c - d, mid = b - in1; ans = a - mid;
          ex = F(a) + '−[' + b + '−(' + c + '−' + d + ')]';
          why = '由內往外算：小括號 ' + c + '−' + d + '＝' + F(in1) + '；中括號 ' + b + '−' + P(in1) + '＝' + F(mid) + '；最後 ' + F(a) + '−' + P(mid) + '＝<b>' + F(ans) + '</b>。';
          errs = [[a - b + c + d, '小括號拿掉時沒變號：' + b + '−(' + c + '−' + d + ') 是 ' + b + '−' + c + '＋' + d + '。', 'paren'], [a - b - c + d, '中括號前面是負號，拿掉時裡面每一項都要變號。', 'paren']];
        } else {
          var s = c + d, mid2 = b - s; ans = a + mid2;
          ex = F(a) + '＋[' + b + '−(' + c + '＋' + d + ')]';
          why = '由內往外算：小括號 ' + c + '＋' + d + '＝' + s + '；中括號 ' + b + '−' + s + '＝' + F(mid2) + '；最後 ' + F(a) + '＋' + P(mid2) + '＝<b>' + F(ans) + '</b>。';
          errs = [[a + b - c + d, '小括號前面是負號，' + d + ' 也要變號。', 'paren'], [-ans, '算出來的符號反了。', 'addsg']];
        }
        if (Math.abs(ans) > 999) return null;
        return H.Q('計算：' + ex + '＝？', why, H.num(ans, { neg: true, err: uniq(errs, ans) }), { ex: ex });
      } },
      // □ 填空（預告代數）：a＋□＝b、□−a＝b、a−□＝b；奇數題選擇
      { k: 'box', d: 3, n: 5, f: function (r, H, i) {
        var t = i % 3, x = sg(r) * H.ri(r, 2, 40), a = sg(r) * H.ri(r, 2, 40), b, eq, why, errs;
        if (t === 0) {
          b = a + x; eq = F(a) + '＋□＝' + F(b);
          why = '□＝' + F(b) + '−' + P(a) + '＝<b>' + F(x) + '</b>（驗算：' + F(a) + '＋' + P(x) + '＝' + F(b) + '）。';
          errs = [[b + a, '□ 要用 ' + F(b) + '−' + P(a) + ' 來算。', a < 0 ? 'subng' : 'addsg'], [-x, '算出來的符號反了。', 'addsg']];
        } else if (t === 1) {
          b = x - a; eq = '□−' + P(a) + '＝' + F(b);
          why = '把減掉的加回來：□＝' + F(b) + '＋' + P(a) + '＝<b>' + F(x) + '</b>（驗算：' + F(x) + '−' + P(a) + '＝' + F(b) + '）。';
          errs = [[b - a, '□ 減掉 ' + P(a) + ' 才等於 ' + F(b) + '，所以要把 ' + P(a) + ' 加回來。', a < 0 ? 'subng' : 'addsg'], [-x, '算出來的符號反了。', 'addsg']];
        } else {
          b = a - x; eq = F(a) + '−□＝' + F(b);
          why = '□＝' + F(a) + '−' + P(b) + '＝<b>' + F(x) + '</b>（驗算：' + F(a) + '−' + P(x) + '＝' + F(b) + '）。';
          errs = [[b - a, '□＝' + F(a) + '−' + P(b) + '，不是 ' + F(b) + '−' + P(a) + '。', 'addsg'], [a + b, '□ 要用 ' + F(a) + '−' + P(b) + ' 來算。', b < 0 ? 'subng' : 'addsg']];
        }
        if (!b) return null;
        errs = uniq(errs, x);
        if (i % 2) return H.Q('下面哪一個數填進 □，等式 ' + eq + ' 會成立？', why, mc3(H.mce(x, W(errs).concat([[x + (x < 0 ? -10 : 10), 'calc']]))), { t: t, a: a, b: b });
        return H.Q('□ 裡要填多少，等式才會成立？　' + eq, why, H.num(x, { neg: true, err: errs }), { t: t, a: a, b: b });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
