/* 國一 七下 1-3 聯立方程式的應用（C4 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-14；格式 math/grade/G7_FORMAT.md）
   本節程式題 10（數字問題；d1 4／d2 4／d3 2）。模板應用題 40（20 個模板、每個附 setupOpts）、素養題組 2 組由作者包 A3（math/grade/g7w-b1.js）掛進來。
   保證：解為正整數；先選答案再倒推條件。數字全部原創。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var J = function (x, y) { return '甲＝' + x + '、乙＝' + y; };
  var pair = function (x, y, e) { return H.nums([x, y], ['和', ''], { err: [[H.tup(y, x), '甲、乙寫反了：先寫甲、再寫乙。', 'setx']].concat(e || []) }); };

  MG.unit({
    id: 'g7b3', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '讀：先把題目裡的兩個條件找出來。兩個未知數，就要兩個條件，才列得出兩個式子。',
        ex: '「兩數的和是 30，差是 8」：條件一＝和是 30，條件二＝差是 8。',
        why: '一個條件只能列一個式子；二元一次方程式只有一個時有無限多組解，要兩個條件才會剩一組。' },
      { t: '設：用 x、y 代表題目問的兩個量，寫清楚「誰是 x、誰是 y」。',
        ex: '設大數是 x、小數是 y（x、y 都是正整數）。',
        why: '寫清楚設什麼，解完才不會把 x、y 的答案寫反（設甲答乙）。' },
      { t: '列：一個條件列一個式子；「比……多」「是……的幾倍」照字面的順序寫。',
        ex: '和是 30：x＋y＝30；差是 8：x−y＝8。<br>「甲比乙的 2 倍多 3」：x＝2y＋3；「甲是乙的 3 倍」：x＝3y（不是 y＝3x）。',
        why: '「甲是乙的 3 倍」表示甲比較大，所以 3 要乘在乙（y）身上。' },
      { t: '解＋驗：解聯立方程式，再代回「題目的文字」檢查，最後看答案合不合理。',
        ex: 'x＋y＝30、x−y＝8 兩式相加：2x＝38，x＝19，y＝11。<br>驗算：19＋11＝30 ✓、19−11＝8 ✓。答：大數 19、小數 11。',
        why: '代回自己列的式子只能檢查「解有沒有算錯」；代回題目的文字，連「式子有沒有列錯」也一起檢查到了。人數、個數還要是正整數才合理。' }
    ],
    gens: [
      // ---------- d1 ----------
      // 偶數題：和差求兩數；奇數題：「是幾倍」選對聯立列式
      { k: 'sd', d: 1, n: 4, f: function (r, H, i) {
        if (i % 2 === 0) {
          var y = H.ri(r, 2, 40), D = H.ri(r, 1, 20), x = y + D, S = x + y;
          return H.Q('兩數的和是 ' + S + '，差是 ' + D + '。這兩數各是多少？（大的寫前面）',
            '設大數 x、小數 y：x＋y＝' + S + '，x−y＝' + D + '。兩式相加：2x＝' + (S + D) + '，x＝' + x + '；y＝' + S + '−' + x + '＝' + y + '。驗算：' + x + '＋' + y + '＝' + S + '，' + x + '−' + y + '＝' + D + '。答：<b>' + x + ' 和 ' + y + '</b>。',
            H.nums([x, y], ['和', ''], { err: [[H.tup(y, x), '大的要寫前面。', 'read'], [S + D, '2x＝' + (S + D) + '，還要除以 2。', 'calc']] }), { kind: 'sd', S: S, D: D });
        }
        var k = H.ri(r, 2, 5), y1 = H.ri(r, 2, 20), x1 = k * y1, S1 = x1 + y1; if ((k - 1) * y1 === k) return null;
        var cs = [['x＋y＝' + S1 + '，x＝' + k + 'y', [1, 1, S1], [1, -k, 0], null], ['x＋y＝' + S1 + '，y＝' + k + 'x', [1, 1, S1], [-k, 1, 0], 'xorder'],
          ['x＋y＝' + S1 + '，x＝y＋' + k, [1, 1, S1], [1, -1, k], 'setup'], ['x−y＝' + S1 + '，x＝' + k + 'y', [1, -1, S1], [1, -k, 0], 'setup']];
        return H.Q('甲數是乙數的 ' + k + ' 倍，甲、乙兩數的和是 ' + S1 + '。設甲數是 x、乙數是 y，哪一組聯立方程式正確？',
          '「甲是乙的 ' + k + ' 倍」：甲比較大，' + k + ' 乘在乙身上，x＝' + k + 'y；「和是 ' + S1 + '」：x＋y＝' + S1 + '。（解得 x＝' + x1 + '、y＝' + y1 + '。）',
          H.mce(cs[0][0], cs.slice(1).map(function (c) { return [c[0], c[3]]; })), { kind: 'k', S: S1, k: k, cands: cs.map(function (c) { return c.slice(0, 3); }) });
      } },
      // ---------- d2 ----------
      // 偶數題：「比幾倍多」＋和，求甲乙；奇數題：從選項找出兩個條件都符合的一組
      { k: 'mul', d: 2, n: 4, f: function (r, H, i) {
        if (i % 2 === 0) {
          var y = H.ri(r, 2, 20), k = H.ri(r, 2, 4), p = H.ri(r, 1, 9), x = k * y + p, S = x + y, e = [];
          if ((S + p) % (k + 1) === 0) { var yw = (S + p) / (k + 1); if (yw !== y && S - yw > 0) e.push([H.tup(S - yw, yw), '「多 ' + p + '」要加：x＝' + k + 'y＋' + p + '。', 'setup']); }
          return H.Q('甲數比乙數的 ' + k + ' 倍多 ' + p + '，而且甲、乙兩數的和是 ' + S + '。甲、乙兩數各是多少？（依序填甲、乙）',
            '設甲 x、乙 y：x＝' + k + 'y＋' + p + '，x＋y＝' + S + '。代入消去：(' + k + 'y＋' + p + ')＋y＝' + S + '，' + (k + 1) + 'y＝' + (S - p) + '，y＝' + y + '，x＝' + x + '。驗算：' + x + '＝' + k + '×' + y + '＋' + p + '，' + x + '＋' + y + '＝' + S + '。答：<b>甲 ' + x + '、乙 ' + y + '</b>。',
            pair(x, y, e), { kind: 'kp', k: k, p: p, S: S });
        }
        var al = H.pick(r, [2, 3]), be = H.pick(r, [2, 3]), x1 = H.ri(r, 3, 20), p1 = H.ri(r, 1, 15), y1 = al * x1 - p1, S1 = x1 + be * y1;
        if (y1 < 2 || x1 === y1) return null;
        var f1 = function (x, y) { return al * x - y === p1; }, f2 = function (x, y) { return x + be * y === S1; };
        if (f1(y1, x1) && f2(y1, x1)) return null;
        return H.Q('甲數的 ' + al + ' 倍比乙數多 ' + p1 + '，甲數加上乙數的 ' + be + ' 倍是 ' + S1 + '。甲、乙兩數是下面哪一組？',
          '設甲 x、乙 y：' + al + 'x−y＝' + p1 + '，x＋' + be + 'y＝' + S1 + '，解得 x＝' + x1 + '、y＝' + y1 + '。驗算：' + al + '×' + x1 + '−' + y1 + '＝' + p1 + ' ✓，' + x1 + '＋' + be + '×' + y1 + '＝' + S1 + ' ✓。其他選項只符合一個條件，或甲乙寫反。',
          H.mce(J(x1, y1), [[J(y1, x1), 'setx'], [J(x1 + 1, y1 + al), 'pair'], [J(x1 + be, y1 - 1), 'pair']]), { kind: 'ab', al: al, be: be, p: p1, S: S1 });
      } },
      // ---------- d3 ----------
      // 分數係數：i＝0 填答、i＝1 選擇
      { k: 'frac', d: 3, n: 2, f: function (r, H, i) {
        var m = H.pick(r, [2, 3, 4]), n = H.pick(r, [2, 3, 4].filter(function (z) { return z !== m; })), L = H.lcm(m, n);
        if (i === 0) {
          var a = H.ri(r, 2, 9), b = H.ri(r, 1, 9), x = m * a, y = n * b, c = a + b, d = x - y; if (d <= 0) return null;
          var e = [], A = L / m, B = L / n;   // 去分母時右邊沒乘：Ax＋By＝c、x−y＝d
          if ((c + B * d) % (A + B) === 0) { var xw = (c + B * d) / (A + B); if (xw - d > 0 && xw !== x) e.push([H.tup(xw, xw - d), '兩邊同乘 ' + L + ' 時，等號右邊的 ' + c + ' 也要乘。', 'eqden']); }
          return H.Q('甲數的 [[1/' + m + ']] 加上乙數的 [[1/' + n + ']] 是 ' + c + '，而且甲數比乙數大 ' + d + '。甲、乙兩數各是多少？（依序填甲、乙）',
            '設甲 x、乙 y：[[x/' + m + ']]＋[[y/' + n + ']]＝' + c + '，x−y＝' + d + '。第一式兩邊同乘 ' + L + '：' + A + 'x＋' + B + 'y＝' + (c * L) + '；把 x＝y＋' + d + ' 代入：' + (A + B) + 'y＋' + (A * d) + '＝' + (c * L) + '，y＝' + y + '，x＝' + x + '。驗算：' + x + '÷' + m + '＋' + y + '÷' + n + '＝' + a + '＋' + b + '＝' + c + '。答：<b>甲 ' + x + '、乙 ' + y + '</b>。',
            pair(x, y, e), { kind: 0, m: m, n: n, c: c, d: d });
        }
        var a1 = H.ri(r, 3, 12), b1 = H.ri(r, 1, a1 - 1), x1 = m * a1, y1 = n * b1, c1 = a1 - b1, S = x1 + y1;
        var g1 = function (x, y) { return H.eq(H.sub(H.R(x, m), H.R(y, n)), c1); };
        if (x1 === y1 || (g1(y1, x1) && y1 + x1 === S) || g1(x1 + 1, y1 - 1)) return null;
        return H.Q('甲數的 [[1/' + m + ']] 比乙數的 [[1/' + n + ']] 多 ' + c1 + '，甲、乙兩數的和是 ' + S + '。甲、乙兩數是下面哪一組？',
          '設甲 x、乙 y：[[x/' + m + ']]−[[y/' + n + ']]＝' + c1 + '，x＋y＝' + S + '。第一式同乘 ' + L + '：' + (L / m) + 'x−' + (L / n) + 'y＝' + (c1 * L) + '，解得 x＝' + x1 + '、y＝' + y1 + '。驗算：' + x1 + '÷' + m + '−' + y1 + '÷' + n + '＝' + a1 + '−' + b1 + '＝' + c1 + ' ✓，' + x1 + '＋' + y1 + '＝' + S + ' ✓。',
          H.mce(J(x1, y1), [[J(y1, x1), 'setx'], [J(x1 + m, y1 + n), 'pair'], [J(x1 + 1, y1 - 1), 'pair']]), { kind: 1, m: m, n: n, c: c1, S: S });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
