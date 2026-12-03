/* 國一 七下 2-2 二元一次方程式的圖形（C5 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-16；格式 math/grade/G7_FORMAT.md）
   程式題 45（d1 18／d2 18／d3 9）。模板應用題、素養題組歸 A3（math/grade/g7w-b1.js 用 MG.more 掛進來）。交點、截距一律整數。
   坐標圖 H.plane()（grade.js 共用，跟 g7b4 同一個畫法）：data-o、data-cs 給驗算檔從圖反推直線（test/mg-verify/g7b5.js）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var PT = function (x, y) { return '(' + F(x) + ', ' + F(y) + ')'; };
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };
  var WH = ['第一象限', '第二象限', '第三象限', '第四象限', 'x 軸上', 'y 軸上'];
  function where(x, y) { return !y ? 4 : !x ? 5 : x > 0 ? (y > 0 ? 0 : 3) : (y > 0 ? 1 : 2); }
  var sgn = function (r) { return H.pick(r, [-1, 1]); };
  // ax＋by＝c 約到最簡、第一個係數為正
  function norm(a, b, c) { var g = H.gcd(H.gcd(a, b), c) || 1; if (a < 0 || (!a && b < 0)) g = -g; return [a / g, b / g, c / g]; }
  function EQ(L) { return H.linText([L[0], L[1]], ['x', 'y']).replace(/ /g, '') + '＝' + F(L[2]); }   // 跟其他節一樣不留空格
  var term = function (c, v) { return c === 1 ? v : c === -1 ? '−' + v : F(c) + v; };
  var lhs = function (L, x, y) { return L[0] * x + L[1] * y; };
  // 「ax＝c，x＝…」；a＝1 時 x＝c 就是答案，不再寫一次
  var solv = function (a, v, c, ans) { return term(a, v) + '＝' + F(c) + (a === 1 ? '' : '，' + v + '＝' + F(ans)); };

  var plane = H.plane;   // 坐標平面圖（grade.js 共用，g7b4／g7b5 同一個畫法）
  // 由截距 (p, 0)、(0, q) 決定的直線 qx＋py＝pq（約到最簡）
  var byInt = function (p, q) { return norm(q, p, p * q); };

  MG.unit({
    id: 'g7b5', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '二元一次方程式的每一組解都是一個點，把這些點描出來，會排成一條直線。',
        ex: 'x＋y＝4 的解：(0, 4)、(1, 3)、(2, 2)、(4, 0)、(−1, 5)…<br>描在坐標平面上連起來，就是一條直線；<b>線上每一個點都是解</b>，不在線上的點都不是解。',
        why: 'x 每多 1，y 就少 1，變化的量一直一樣，所以點一格一格整齊地排成一直線。',
        svg: plane({ rg: 5, cs: 22, lines: [[1, 1, 4]], pts: [[0, 4], [1, 3], [2, 2], [4, 0], [-1, 5]], label: '直線 x＋y＝4 和線上的五個點' }) },
      { t: 'y＝c 是水平線、x＝c 是鉛垂線。',
        ex: 'y＝−2：不管 x 是多少，y 都是 −2，點 (0, −2)、(3, −2)…排成一條<b>水平線</b>（跟 x 軸平行）。<br>x＝3：點 (3, 0)、(3, 5)…排成一條<b>鉛垂線</b>（跟 y 軸平行）。',
        why: 'y＝−2 可以看成 0x＋y＝−2：x 是什麼都可以，只有 y 被固定住，所以點只能左右排開。' },
      { t: '點在不在直線上：把點的 x、y 代進方程式，左右兩邊相等才在線上。',
        ex: '(2, −1) 在 3x＋2y＝4 上嗎？3×2＋2×(−1)＝4，相等，<b>在線上</b>。<br>(−1, 2) 呢？3×(−1)＋2×2＝1，不等於 4，<b>不在線上</b>。',
        why: '直線就是「所有解排成的點」，所以點在線上 ⇔ 它是方程式的解。' },
      { t: '和兩軸的交點：令 y＝0 得到和 x 軸的交點；令 x＝0 得到和 y 軸的交點。',
        ex: '2x−3y＝6：令 y＝0，2x＝6，x＝3 → 交 x 軸於 <b>(3, 0)</b>；令 x＝0，−3y＝6，y＝−2 → 交 y 軸於 <b>(0, −2)</b>。<br>兩點決定一條直線：描出這兩點連起來就畫好了。',
        why: 'x 軸上的點 y 都是 0，y 軸上的點 x 都是 0，所以代 0 進去最快。' },
      { t: '兩條直線的交點，就是兩個方程式的公共解（聯立方程式的解）。',
        ex: 'x＋y＝5 和 x−y＝1：解聯立得 x＝3、y＝2，兩條線交在 <b>(3, 2)</b>。<br>代回檢查：3＋2＝5、3−2＝1，兩式都成立。',
        why: '交點同時在兩條線上，所以同時是兩個方程式的解；反過來，聯立方程式的解畫出來就是交點。' }
    ],
    learn: [{ steps: 'T' }, { widget: 'grid', mode: 'line' }],
    gens: [
      // ---------- d1（一步、直接套觀念）----------
      // 哪些點在直線上（全選）：錯的點來自 x、y 對調、只改一個正負號
      { k: 'ongr', d: 1, n: 6, f: function (r, H, i) {
        var a = H.ri(r, -4, 4), b = H.ri(r, -4, 4); if (!a || !b || H.gcd(a, b) !== 1) return null;
        var x0 = H.ri(r, -3, 3), y0 = H.ri(r, -3, 3), L = norm(a, b, a * x0 + b * y0), on = [], off = [];
        var isOn = function (p) { return lhs(L, p[0], p[1]) === L[2]; }, has = function (xs, p) { return xs.some(function (z) { return z[0][0] === p[0] && z[0][1] === p[1]; }); };
        [-1, 0, 1, 2].forEach(function (t) { var p = [x0 + t * b, y0 - t * a]; if (Math.abs(p[0]) <= 9 && Math.abs(p[1]) <= 9) on.push([p, null]); });
        on = H.shuffle(on, r).slice(0, 2 + i % 2); if (on.length < 2) return null;
        on.forEach(function (z) { var p = z[0]; [[[p[1], p[0]], 'xyswp'], [[-p[0], p[1]], 'ongr'], [[p[0], -p[1]], 'ongr']].forEach(function (w) { if (!isOn(w[0]) && !has(off, w[0])) off.push(w); }); });
        off = H.shuffle(off, r).slice(0, 5 - on.length); if (on.length + off.length < 5) return null;
        var cand = H.shuffle(on.concat(off), r), S = H.set(cand.map(function (z) { return PT(z[0][0], z[0][1]); }), function (s) { return on.some(function (z) { return PT(z[0][0], z[0][1]) === s; }); });
        S.oe = cand.map(function (z) { return z[1]; });
        return H.Q('下面哪些點在直線 ' + EQ(L) + ' 上？（全部選出來）',
          '把點的 x、y 代進左邊，算出來等於 ' + F(L[2]) + ' 的才在線上：' + cand.map(function (z) { return PT(z[0][0], z[0][1]) + ' 代入得 ' + F(lhs(L, z[0][0], z[0][1])) + (z[1] ? '' : ' ✓'); }).join('；') + '。',
          S, { L: L, cand: S.ov });
      } },
      // 填表：給 x 求 y
      { k: 'table', d: 1, n: 6, f: function (r, H, i) {
        var a0 = H.ri(r, -5, 5), b0 = H.pick(r, [1, -1, 2, -2, 3, -3]); if (!a0) return null;
        var x1 = H.ri(r, -4, 4), y1 = H.ri(r, -6, 6), L = norm(a0, b0, a0 * x1 + b0 * y1), a = L[0], b = L[1], c = L[2], xs = [];
        for (var x = -5; x <= 5; x++) if (x !== x1 && (c - a * x) % b === 0) xs.push(x);
        if (!xs.length) return null;
        var x2 = H.pick(r, xs), y2 = (c - a * x2) / b; if (Math.abs(y2) > 12) return null;
        var yw = [x1, x2].map(function (z) { return H.div(c + a * z, b); });   // 移項沒變號
        var swp = H.eq(yw[0], y2) && H.eq(yw[1], y1);   // 沒變號剛好算成兩格對調：提示會誤導，這筆錯答不放
        var errs = swp ? [] : [[H.tup(yw[0], yw[1]), '移項要變號：' + term(a, 'x') + ' 搬到右邊變成減。', 'eqmov']].filter(function (e) { return !(H.eq(e[0][0], y1) && H.eq(e[0][1], y2)); })
          .concat(yw.filter(function (z, j) { return !H.eq(z, [y1, y2][j]); }).map(function (z) { return [z, '移項要變號。', 'eqmov']; }));
        var st = function (z, y) { return 'x＝' + F(z) + ' 代入：' + term(b, 'y') + '＝' + F(c) + '−' + P(a * z) + '＝' + F(c - a * z) + (b === 1 ? '' : '，y＝' + F(y)); };
        return H.Q('在直線 ' + EQ(L) + ' 上，x＝' + F(x1) + ' 和 x＝' + F(x2) + ' 時，y 各是多少？（依序填）', st(x1, y1) + '；' + st(x2, y2) + '。',
          H.nums([y1, y2], ['（x＝' + F(x1) + '）', '（x＝' + F(x2) + '）'], { neg: true, err: errs }), { L: L, xs: [x1, x2] });
      } },
      // x＝c、y＝c 的圖形（選圖）
      { k: 'hv', d: 1, n: 6, f: function (r, H, i) {
        var vt = i % 2 === 0, c = sgn(r) * H.ri(r, 1, 5), key = function (v, k) { return (v ? 'x' : 'y') + '=' + k; };
        var show = function (s) { var v = s.charAt(0) === 'x', k = +s.slice(2); return plane({ rg: 6, cs: 12, lines: [v ? [1, 0, k] : [0, 1, k]], label: '通過 ' + (v ? PT(k, 0) : PT(0, k)) + ' 的' + (v ? '鉛垂線' : '水平線') }); };
        var V = vt ? 'x' : 'y', U = vt ? 'y' : 'x';
        return H.Q('哪一張圖是方程式 ' + V + '＝' + F(c) + ' 的圖形？',
          V + '＝' + F(c) + '：不管 ' + U + ' 是多少，' + V + ' 都是 ' + F(c) + '，像 ' + (vt ? PT(c, 0) + '、' + PT(c, 2) + '、' + PT(c, -3) : PT(0, c) + '、' + PT(2, c) + '、' + PT(-3, c)) + '…排成一條<b>' + (vt ? '鉛垂線' : '水平線') + '</b>（跟 ' + U + ' 軸平行）。',
          H.mce(key(vt, c), [[key(!vt, c), 'hv'], [key(vt, -c), 'ongr'], [key(!vt, -c), 'hv']], show), { vt: vt, c: c });
      } },
      // ---------- d2（兩三步）----------
      // 四條直線選一條：錯圖＝截距對調、正負號反
      { k: 'pick', d: 2, n: 5, f: function (r, H, i) {
        var p = sgn(r) * H.ri(r, 1, 6), q = sgn(r) * H.ri(r, 1, 6); if (Math.abs(p) === Math.abs(q)) return null;
        var L = byInt(p, q), key = function (u, w) { return u + ',' + w; };
        var show = function (s) { var t = s.split(',').map(Number); return plane({ rg: 6, cs: 12, lines: [byInt(t[0], t[1])], label: '通過 ' + PT(t[0], 0) + ' 和 ' + PT(0, t[1]) + ' 的直線' }); };
        return H.Q('哪一條直線是 ' + EQ(L) + ' 的圖形？',
          '找和兩軸的交點：令 y＝0，' + solv(L[0], 'x', L[2], p) + '，交 x 軸於 ' + PT(p, 0) + '；令 x＝0，' + solv(L[1], 'y', L[2], q) + '，交 y 軸於 ' + PT(0, q) + '。<b>通過這兩點的直線</b>就是。',
          H.mce(key(p, q), [[key(q, p), 'xyswp'], [key(-p, q), 'ongr'], [key(p, -q), 'ongr'], [key(-p, -q), 'ongr']], show), { L: L });
      } },
      // 和 x 軸／y 軸的交點
      { k: 'axis', d: 2, n: 5, f: function (r, H, i) {
        var p = sgn(r) * H.ri(r, 1, 9), q = sgn(r) * H.ri(r, 1, 9); if (Math.abs(p) === Math.abs(q)) return null;
        var L = byInt(p, q), onX = i % 2 === 0, ans = onX ? [p, 0] : [0, q];
        var errs = onX ? [[H.tup(0, p), '先橫後直：x 軸上的點 y＝0，0 要寫在後面。', 'xyswp'], [H.tup(q, 0), '令 x＝0 算出來的是和 y 軸的交點。', 'axis']]
          : [[H.tup(q, 0), '先橫後直：y 軸上的點 x＝0，0 要寫在前面。', 'xyswp'], [H.tup(0, p), '令 y＝0 算出來的是和 x 軸的交點。', 'axis']];
        return H.Q('直線 ' + EQ(L) + ' 和 ' + (onX ? 'x' : 'y') + ' 軸的交點坐標是什麼？',
          onX ? 'x 軸上的點 y＝0：代入得 ' + solv(L[0], 'x', L[2], p) + '，交點是 <b>' + PT(p, 0) + '</b>。'
            : 'y 軸上的點 x＝0：代入得 ' + solv(L[1], 'y', L[2], q) + '，交點是 <b>' + PT(0, q) + '</b>。',
          H.nums(ans, ['x', 'y'], { form: 'pt', err: errs }), { L: L, onX: onX });
      } },
      // 兩直線的交點：前 3 題看圖、其他解聯立
      { k: 'inter', d: 2, n: 8, f: function (r, H, i) {
        var x0 = sgn(r) * H.ri(r, 1, 5), y0 = sgn(r) * H.ri(r, 1, 5); if (Math.abs(x0) === Math.abs(y0)) return null;
        var a1 = H.ri(r, -3, 3), b1 = H.ri(r, -3, 3), a2 = H.ri(r, -3, 3), b2 = H.ri(r, -3, 3);
        if ((!a1 && !b1) || (!a2 && !b2) || a1 * b2 - a2 * b1 === 0) return null;
        var L1 = norm(a1, b1, a1 * x0 + b1 * y0), L2 = norm(a2, b2, a2 * x0 + b2 * y0), pic = i < 3;
        var chk = '代回檢查：L₁ 左邊＝' + F(lhs(L1, x0, y0)) + '、L₂ 左邊＝' + F(lhs(L2, x0, y0)) + '，兩式都成立。';
        return H.Q((pic ? '下圖畫出' : '') + '直線 L₁：' + EQ(L1) + ' 和 L₂：' + EQ(L2) + (pic ? '，它們的交點坐標是什麼？' : ' 的交點坐標是什麼？（解聯立方程式）'),
          (pic ? '從圖上看，兩條線交在格子點 <b>' + PT(x0, y0) + '</b>。' : '交點同時在兩條直線上，就是聯立方程式的解：解得 x＝' + F(x0) + '、y＝' + F(y0) + '，交點是 <b>' + PT(x0, y0) + '</b>。') + chk,
          H.nums([x0, y0], ['x', 'y'], { form: 'pt', err: [[H.tup(y0, x0), '先橫後直：x 寫前面、y 寫後面。', 'xyswp'], [H.tup(x0, -y0), '代回兩式檢查看看：y 的正負號不對。', 'calc'], [H.tup(-x0, y0), '代回兩式檢查看看：x 的正負號不對。', 'calc']] }),
          { L1: L1, L2: L2 }, pic ? { svg: plane({ lines: [L1.concat('#1971c2'), L2.concat('#d9480f')], label: '坐標平面上的兩條直線 L₁（藍）、L₂（橘）' }) } : null);
      } },
      // ---------- d3（要先判斷、多步驟）----------
      // 兩直線與 x 軸圍成的三角形面積
      { k: 'area', d: 3, n: 5, f: function (r, H, i) {
        var y0 = sgn(r) * H.ri(r, 1, 6), x0 = H.ri(r, -4, 4), p1 = H.ri(r, -7, 3), p2 = H.ri(r, p1 + 2, 8), bs = p2 - p1, A2 = bs * Math.abs(y0);
        if (A2 > 120 || x0 === p1 || x0 === p2) return null;
        var L1 = norm(y0, -(x0 - p1), y0 * p1), L2 = norm(y0, -(x0 - p2), y0 * p2), ans = H.R(A2, 2);
        var errs = [[A2, '三角形面積要除以 2。', 'calc'], [H.R(bs * Math.abs(x0), 2), '高是交點到 x 軸的距離，要看交點的 y 坐標。', 'xyswp']].filter(function (e) { return H.cmp(e[0], 0) > 0 && !H.eq(e[0], ans); });
        if (errs.length === 2 && H.eq(errs[0][0], errs[1][0])) errs = [[A2, '三角形面積要除以 2；高要看交點的 y 坐標（到 x 軸的距離）。', 'calc']];   // 兩種錯法同值，合成一句
        return H.Q('直線 L₁：' + EQ(L1) + '、L₂：' + EQ(L2) + ' 和 x 軸圍成一個三角形，面積是多少？',
          '令 y＝0：L₁ 交 x 軸於 ' + PT(p1, 0) + '、L₂ 交 x 軸於 ' + PT(p2, 0) + '；解聯立得 L₁、L₂ 的交點 ' + PT(x0, y0) + '。底＝' + F(p2) + '−' + P(p1) + '＝' + bs + '，高＝|' + F(y0) + '|＝' + Math.abs(y0) + '，面積＝' + bs + '×' + Math.abs(y0) + '÷2＝<b>' + F(ans, 'dec') + '</b>。',
          H.num(ans, { err: errs }), { L1: L1, L2: L2 });
      } },
      // 點 P(m, k) 在直線上，P 在哪裡（先求 k 再判斷）；最後 1 題 k＝0
      { k: 'locate', d: 3, n: 4, f: function (r, H, i) {
        var m = sgn(r) * H.ri(r, 1, 6), k = i === 3 ? 0 : sgn(r) * H.ri(r, 1, 6), a0 = H.ri(r, -4, 4), b0 = H.pick(r, [1, -1, 2, -2, 3, -3]); if (!a0) return null;
        var L = norm(a0, b0, a0 * m + b0 * k), a = L[0], b = L[1], c = L[2], w = where(m, k), wi = where(m, (c + a * m) / b);   // 移項沒變號算出的 k
        var wr = wi !== w ? [[WH[wi], 'eqmov']] : [];
        H.shuffle([0, 1, 2, 3, 4, 5].filter(function (j) { return j !== w && j !== wi; }), r).forEach(function (j) { wr.push([WH[j], w >= 4 ? (j < 4 ? 'axis' : 'xyswp') : (j < 4 ? 'quad' : 'axis')]); });
        return H.Q('點 P(' + F(m) + ', k) 在直線 ' + EQ(L) + ' 上，P 點在哪裡？',
          '把 x＝' + F(m) + ' 代入：' + term(b, 'y') + '＝' + F(c) + '−' + P(a * m) + '＝' + F(c - a * m) + '，k＝' + F(k) + '。P' + PT(m, k) + ' 在' + (w >= 4 ? ' ' : '') + '<b>' + WH[w] + '</b>' + (w >= 4 ? '，不屬於任何象限' : '') + '。',
          H.mce(WH[w], wr), { L: L, m: m });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
