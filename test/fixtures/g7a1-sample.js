/* 國一 七上 1-1 負數與數線 —— 範例章節（E 引擎包交件的 fixture，2026-12-03；格式說明 math/grade/G7_FORMAT.md）
   用途：給 C／A／U 包照著寫；test/j1-math.test.js 用它跑「練習一輪＋單元測驗＋錯題重做＋段考模擬」。
   C1 正式寫 g7a1 時：把上半段（MG.unit）複製成 math/grade/g7a1.js（最後一行 require 路徑改成 '../grade.js'），驗算複製成 test/mg-verify/g7a1.js；
   下半段（MG.more）是應用題作者 A1 的寫法，正式檔在 math/grade/g7w-a1.js。
   題數：程式題 50（d1 20／d2 20／d3 10）＋模板應用題 1＋素養題組 1 組 3 題＝54 個題目 id。數字全部原創；題組數字虛構。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return F(x, 'dec'); };                           // 小數顯示（負號是 −）
  var P = function (x) { return H.cmp(x, 0) < 0 ? '(' + D(x) + ')' : D(x); }; // 算式裡的負數加括號

  MG.unit({
    id: 'g7a1', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '相反意義的量：先說好哪一邊是「正」，反方向就用「負」表示。',
        ex: '把「存入 300 元」記作 ＋300 元，那麼「提出 250 元」就記作 <b>−250 元</b>。<br>把「零上 5°C」記作 ＋5°C，「零下 3°C」就記作 <b>−3°C</b>。',
        why: '正、負只是在說「方向」：哪一邊當正是自己先約定的，約定好了，反方向就一定是負。' },
      { t: '數線：一條直線上取 0（原點），往右是正數、往左是負數，每一格一樣長。',
        ex: '一格是 1：從 0 往左數 4 格是 <b>−4</b>；一格是 0.5：從 0 往左數 3 格是 <b>−1.5</b>。',
        why: '溫度計橫過來放就是數線：0 上面（右邊）是零上，下面（左邊）是零下。', svg: H.nline({ min: -5, max: 5, step: 1, pts: [[-4, 'A'], [3, 'B']] }) },
      { t: '相反數：在數線上跟 a 離 0 一樣遠、但在另一邊的數，記作 −a。',
        ex: '5 的相反數是 <b>−5</b>；−7 的相反數是 <b>7</b>；0 的相反數是 <b>0</b>。',
        why: '把 0 當成鏡子，a 照到鏡子另一邊就是它的相反數，所以兩個數離 0 一樣遠。' },
      { t: '比大小：數線上越右邊的數越大。所有負數都比 0 小，負數離 0 越遠反而越小。',
        ex: '−8 在 −3 的左邊，所以 <b>−8 ＜ −3</b>；−[[1/2]] 和 −[[1/3]]：[[1/2]] 比較大，所以 −[[1/2]] 離 0 比較遠，<b>−[[1/2]] ＜ −[[1/3]]</b>。',
        why: '欠 8 元比欠 3 元「更少錢」：負數的數字越大，代表往反方向走得越遠。' },
      { t: '絕對值 |a|＝a 到 0 的距離；兩點 a、b 的距離＝|a−b|。',
        ex: '|−6|＝<b>6</b>，|6|＝6。<br>數線上 −3 和 5 的距離：|5−(−3)|＝|8|＝<b>8</b>（從 −3 走到 0 是 3 步，再走到 5 是 5 步，共 8 步）。',
        why: '距離是「走幾步」，步數不會是負的，所以絕對值一定 ≥ 0。' }
    ],
    // 學頁元件（程式在 math/grade/g7-ui.js，U 包寫）：🎞️ J 絕對值與距離、🧩 數線以 0 為鏡子看相反數
    learn: [{ steps: 'J' }, { widget: 'numline', mode: 'mirror' }],
    gens: [
      // ---------- d1（一步、數字小）----------
      // 相對量：偶數題填答、奇數題選擇
      { k: 'rel', d: 1, n: 4, f: function (r, H, i) {
        var c = H.pick(r, [['零上', '零下', '°C'], ['存入', '提出', '元'], ['得', '失', '分'], ['往東走', '往西走', '公尺']]), b = H.ri(r, 2, 30), n = H.ri(r, 2, 50);
        if (n === b) return null;
        var lead = '如果把「' + c[0] + ' ' + b + ' ' + c[2] + '」記作 ＋' + b + ' ' + c[2] + '，';
        var why = c[1] + '是' + c[0] + '的反方向，所以要加負號：記作 −' + n + ' ' + c[2] + '。';
        if (i % 2 === 0) return H.Q(lead + '那麼「' + c[1] + ' ' + n + ' ' + c[2] + '」要記作多少' + c[2] + '？', why,
          H.num(-n, { neg: true, suf: c[2], err: [[n, '方向相反要加負號。', 'sgnrel']] }), { n: n, c: c[1] });
        return H.Q(lead + '「' + c[1] + ' ' + n + ' ' + c[2] + '」要記作哪一個？', why,
          H.mce(-n, [[n, 'sgnrel'], [-b, 'read'], [b, 'read']], function (x) { return (H.cmp(x, 0) > 0 ? '＋' : '') + F(x) + ' ' + c[2]; }), { n: n, c: c[1] });
      } },
      // 讀數線：一格 1、2、5、0.5（第 i 題用第 i 種，題目文字才不會重複）
      { k: 'read', d: 1, n: 4, f: function (r, H, i) {
        var o = [{ s: 1, m: 10, lab: 5, bad: 5 }, { s: 2, m: 20, lab: 5, bad: 10 }, { s: 5, m: 50, lab: 2, bad: 10 }, { s: 0.5, m: 5, lab: 2, bad: 1 }][i];
        var ticks = Math.round(o.m * 2 / o.s), k;
        for (var t = 0; t < 40; t++) { k = H.ri(r, 1, ticks - 1); if ((k * o.s - o.m) % o.bad !== 0) break; }   // 點不要剛好落在有寫數字的刻度
        var val = H.fromDec(String(-o.m + k * o.s)); if (H.cmp(val, 0) > 0 && r() < 0.6) return null;            // 多出負數
        var one = H.fromDec(String(o.s)), errs = [[H.mul(val, -1), '讀成另一邊了：0 的左邊是負數。', 'cmpng']];
        if (o.s !== 1) errs.push([H.div(val, one), '一小格是 ' + o.s + '，不是 1。', 'chart']);
        return H.Q('下面數線一小格是 ' + o.s + '，A 點表示的數是多少？', '先看有寫數字的刻度：一小格是 ' + o.s + '。A 在 0 的' + (H.cmp(val, 0) < 0 ? '左' : '右') + '邊，所以是 <b>' + D(val) + '</b>。',
          H.num(val, { neg: true, err: errs.filter(function (x) { return !H.eq(x[0], val); }) }), { min: -o.m, step: o.s, k: k },
          { svg: H.nline({ min: -o.m, max: o.m, step: o.s, lab: o.lab, pts: [[-o.m + k * o.s, 'A']], label: '數線，一小格 ' + o.s }) });
      } },
      // 相反數：前 2 題整數、後 2 題分數（分母只用漂亮分母）
      { k: 'opp', d: 1, n: 4, f: function (r, H, i) {
        var a = i < 2 ? H.ri(r, 1, 99) * (r() < 0.6 ? -1 : 1) : (function () { var d = H.pick(r, [2, 3, 4, 5, 6, 8, 9]), n = H.ri(r, 1, d - 1); return H.gcd(n, d) === 1 ? H.R(n * (r() < 0.6 ? -1 : 1), d) : null; })();
        if (a == null) return null;
        var ans = H.mul(a, -1);
        return H.Q(F(a) + ' 的相反數是多少？', '相反數：正負號換過來、數字不變。' + F(a) + ' 的相反數是 <b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: [[a, '這是原來的數，相反數要把正負號換過來。', 'abs']] }), { a: a });
      } },
      // 絕對值：a 是負的（錯答 −|a| 才看得出來）
      { k: 'abs', d: 1, n: 4, f: function (r, H, i) {
        var a = i < 2 ? -H.ri(r, 2, 99) : (function () { var d = H.pick(r, [2, 3, 4, 5, 8]), n = H.ri(r, 1, 3 * d); return n % d && H.gcd(n, d) === 1 ? H.R(-n, d) : null; })();
        if (a == null) return null;
        var ans = H.mul(a, -1);
        return H.Q('|' + F(a) + '| 是多少？', '|' + F(a) + '| 是 ' + F(a) + ' 到 0 的距離，距離不會是負的：<b>' + F(ans) + '</b>。',
          H.num(ans, { neg: true, err: [[a, '絕對值是「離 0 幾步」，不會是負的。', 'abs']] }), { a: a });
      } },
      // 比大小（選 ＞＜＝）
      { k: 'cmp', d: 1, n: 4, f: function (r, H, i) {
        var mk = [function () { return H.R(-H.ri(r, 1, 20)); }, function () { var d = H.pick(r, [2, 3, 4, 5]); return H.R(-H.ri(r, 1, d - 1), d); }, function () { return H.R(-H.ri(r, 1, 49), 10); }][i % 3];
        var x = mk(), y = i === 3 ? H.R(-H.ri(r, 1, 9)) : mk(); if (H.eq(x, y)) return null;
        var s = H.cmp(x, y) > 0 ? '＞' : '＜', rev = s === '＞' ? '＜' : '＞';
        return H.Q('比較大小：' + D(x) + ' ○ ' + D(y) + '，○ 裡要填哪一個？', '數線上越右邊越大：' + D(x) + ' ' + s + ' ' + D(y) + '（負數離 0 越遠越小）。',
          H.mce(s, [[rev, 'cmpng'], ['＝', 'calc']]), { x: x, y: y });
      } },
      // ---------- d2（兩三步、含負數分數）----------
      // 絕對值是 k 的數（全選）
      { k: 'absk', d: 2, n: 5, f: function (r, H) {
        var k = H.ri(r, 2, 20), c = [H.R(k), H.R(-k), H.R(1, k), H.R(-1, k), H.R(0)];
        return H.Q('絕對值是 ' + k + ' 的數有哪些？（全部選出來）', '離 0 剛好 ' + k + ' 步的數有兩個：' + k + ' 和 −' + k + '。',
          H.set(c, function (x) { return H.eq(x, k) || H.eq(x, -k); }), { k: k, cand: c });
      } },
      // 由小到大排（選排法）：錯的排法來自「看絕對值」「負數照數字排」「排反」
      { k: 'sort', d: 2, n: 5, f: function (r, H) {
        var xs = [H.R(-H.ri(r, 2, 9)), H.R(-H.ri(r, 1, 9), 2), H.R(H.ri(r, 1, 9)), H.R(-H.ri(r, 11, 39), 10)];
        if (new Set(xs.map(String)).size < 4 || xs.some(function (x) { return !H.nice(x); })) return null;
        var asc = function (a, b) { return H.cmp(a, b); }, show = function (ys) { return ys.map(D).join(' ＜ '); };
        var ok = xs.slice().sort(asc);
        var byAbs = xs.slice().sort(function (a, b) { return H.cmp(H.mul(a, H.cmp(a, 0)), H.mul(b, H.cmp(b, 0))); });
        var negWrong = xs.filter(function (x) { return H.cmp(x, 0) < 0; }).sort(function (a, b) { return -asc(a, b); }).concat(xs.filter(function (x) { return H.cmp(x, 0) >= 0; }).sort(asc));
        return H.Q('把 ' + xs.map(D).join('、') + ' 由小到大排列，哪一個是對的？', '數線上由左到右排：負數離 0 越遠越小，所以是 ' + show(ok) + '。',
          H.mce(show(ok), [[show(negWrong), 'cmpng'], [show(byAbs), 'abs'], [show(ok.slice().reverse()), 'read']]), { xs: xs });
      } },
      // 範圍（全選）：偶數題「比 a 大的負整數」、奇數題「絕對值 ≤ k 的整數」
      { k: 'range', d: 2, n: 5, f: function (r, H, i) {
        var c = [], z;
        if (i % 2 === 0) { var a = -3 - i / 2; for (z = a - 1; z <= 1; z++) c.push(z); return H.Q('下面哪些是「比 ' + F(a) + ' 大的負整數」？（全部選出來）', '比 ' + F(a) + ' 大＝在它右邊；負整數＝0 左邊的整數，所以是 ' + F(a + 1) + ' 到 −1。', H.set(c, function (x) { return x > a && x < 0; }), { kind: 'gt', a: a, cand: c }); }
        var k = 1 + (i + 1) / 2; for (z = -k - 1; z <= k + 1; z++) c.push(z);
        return H.Q('下面哪些是「絕對值 ≤ ' + k + ' 的整數」？（全部選出來）', '離 0 不超過 ' + k + ' 步：−' + k + ' 到 ' + k + '，別忘了 0。', H.set(c, function (x) { return Math.abs(x) <= k; }), { kind: 'abs', k: k, cand: c });
      } },
      // 兩點距離
      { k: 'dist', d: 2, n: 5, f: function (r, H, i) {
        var a = -H.ri(r, 1, 20), b = i < 3 ? H.ri(r, 1, 20) : -H.ri(r, 1, 20); if (a === b) return null;
        var ans = Math.abs(a - b), errs = [[Math.abs(Math.abs(a) - Math.abs(b)), '一正一負時，要走過 0：兩段步數相加。', 'dstln'], [Math.abs(a + b), '距離是兩數相減再取絕對值。', 'dstln']];
        return H.Q('數線上 A 點是 ' + F(a) + '、B 點是 ' + F(b) + '，A、B 兩點的距離是多少？', '距離＝|' + F(a) + '−' + P(b) + '|＝|' + F(a - b) + '|＝<b>' + ans + '</b>。',
          H.num(ans, { err: errs.filter(function (x) { return x[0] !== ans; }) }), { a: a, b: b });
      } },
      // ---------- d3（要先判斷、多步驟）----------
      // 已知 A 和距離，B 在哪（兩個答案，小的先寫）
      { k: 'from', d: 3, n: 5, f: function (r, H) {
        var a = H.ri(r, -8, 8), k = H.ri(r, 2, 9); if (!a) return null;
        return H.Q('數線上 A 點是 ' + F(a) + '，B 點和 A 點相距 ' + k + '。B 點可能是哪兩個數？（小的寫前面）', 'B 可能在 A 的左邊或右邊：' + F(a) + '−' + k + '＝' + F(a - k) + '，' + F(a) + '＋' + k + '＝' + F(a + k) + '。',
          H.nums([a - k, a + k], ['和', ''], { neg: true, err: [[H.tup(a + k, a - k), '兩個都對了，小的要寫前面。', 'read'], [k, '' + k + ' 是距離，不是 B 的位置。', 'dstln']] }), { a: a, k: k });
      } },
      // 中點：偶數題填答、奇數題選擇
      { k: 'mid', d: 3, n: 5, f: function (r, H, i) {
        var a = -H.ri(r, 2, 20), b = H.ri(r, -15, 18); if ((a + b) % 2 || b - a < 4) return null;
        var ans = (a + b) / 2, half = (b - a) / 2;
        var q = '數線上 A 點是 ' + F(a) + '、B 點是 ' + F(b) + '。A、B 的中點 M 表示的數是多少？', why = 'AB 距離 ' + (b - a) + '，一半是 ' + half + '；從 A 往右走 ' + half + '：' + F(a) + '＋' + half + '＝<b>' + F(ans) + '</b>。';
        if (i % 2 === 0) return H.Q(q, why, H.num(ans, { neg: true, err: [[half, '這是距離的一半，還要從 A 走過去。', 'dstln'], [a + b, '中點要再除以 2。', 'calc']].filter(function (x) { return x[0] !== ans; }) }), { a: a, b: b });
        return H.Q(q, why, H.mce(ans, [[half, 'dstln'], [-ans, 'cmpng'], [a + b, 'calc']]), { a: a, b: b });
      } }
    ]
  });

  /* ======== 以下是應用題作者（A1）的寫法；正式檔 math/grade/g7w-a1.js，用 MG.more 掛進同一節 ======== */
  MG.more('g7a1', {
    gens: [
      // 模板應用題：k 一律 w 開頭；src:'tpl'；先選答案再倒推；setupOpts＝[正確列式, [錯的列式, e], …]（練習時先選列式）
      { k: 'wTemp', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = -H.ri(r, 2, 9), k = H.ri(r, 5, 14), m = H.ri(r, 3, 12), ans = a + k - m;
        if (ans === a || ans > 9) return null;
        var A = '(' + F(a) + ')';
        return H.Q('山上清晨的氣溫是 ' + F(a) + '°C，到中午上升了 ' + k + '°C，到了晚上又下降 ' + m + '°C。晚上的氣溫是幾度？',
          '上升用加、下降用減：' + A + '＋' + k + '−' + m + '＝' + F(a + k) + '−' + m + '＝<b>' + F(ans) + '</b>°C。',
          H.num(ans, { neg: true, suf: '°C', err: [[a + k + m, '「下降」要用減的。', 'setup'], [-a + k - m, '清晨是零下，要用負數。', 'sgnrel']].filter(function (x) { return x[0] !== ans; }) }), { a: a, k: k, m: m },
          { setupOpts: [A + '＋' + k + '−' + m, [A + '−' + k + '＋' + m, 'sgnrel'], [A + '＋' + k + '＋' + m, 'setup'], [F(-a) + '＋' + k + '−' + m, 'sgnrel']] });
      } }
    ],
    // 素養題組：id＝<節>-L<n>；情境＋3 小題（至少 1 題 d3）；數字固定、全部原創；題組裡的小題就是一般題目欄位（不用 H 也可以）
    lit: [{
      id: 'g7a1-L1',
      ctx: { cap: '高山測站的一週', text: '某座高山上的測站記錄了一週每天的最低氣溫：', table: [['星期', '一', '二', '三', '四', '五', '六', '日'], ['最低溫（°C）', '−2', '1', '−5', '0', '−3', '2', '−1']], src: '數字是虛構的情境，不是實測資料。' },
      qs: [
        { q: '這一週哪一天最冷？', t: 'mc', d: 1, opts: ['星期三', '星期六', '星期一', '星期五'], ov: ['三', '六', '一', '五'], a: 0, oe: [null, 'cmpng', 'read', 'read'], v: { t: [-2, 1, -5, 0, -3, 2, -1] },
          why: '最低溫越小越冷：−5 在數線上最左邊，所以是星期三。' },
        { q: '這一週「最高的最低溫」和「最低的最低溫」相差幾度？', t: 'num', d: 2, a: H.R(7), suf: '°C', v: { t: [-2, 1, -5, 0, -3, 2, -1] },
          err: [[3, '把 −5 當成 5 了：2−(−5)＝2＋5。', 'subng'], [-7, '相差多少是正的：大的減小的。', 'dstln']],
          why: '最高的是 2（星期六）、最低的是 −5（星期三）：2−(−5)＝2＋5＝7°C。' },
        { q: '把七天的最低溫由低排到高，正中間（第 4 個）是哪一天？', t: 'mc', d: 3, opts: ['星期日', '星期四', '星期一', '星期二'], ov: ['日', '四', '一', '二'], a: 0, oe: [null, 'cmpng', 'read', 'cmpng'], v: { t: [-2, 1, -5, 0, -3, 2, -1] },
          why: '由低到高：−5（三）、−3（五）、−2（一）、−1（日）、0（四）、1（二）、2（六），第 4 個是星期日。' }
      ]
    }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../../math/grade.js'));
