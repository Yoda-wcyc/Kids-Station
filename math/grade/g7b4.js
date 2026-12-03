/* 國一 七下 2-1 直角坐標平面（C5 章節包，2026-12-03；規格 docs/G7_MATH_SPEC.md §5-15；格式 math/grade/G7_FORMAT.md）
   程式題 50（d1 20／d2 20／d3 10）。模板應用題、素養題組歸 A3（math/grade/g7w-b1.js 用 MG.more 掛進來）。
   坐標圖 H.plane()（grade.js）：svg 上的 data-o（原點像素）、data-cs（一格幾像素）給驗算檔從圖反推點的坐標（test/mg-verify/g7b4.js）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var PT = function (x, y) { return '(' + F(x) + ', ' + F(y) + ')'; };
  var P = function (x) { return x < 0 ? '(' + F(x) + ')' : F(x); };   // 算式裡的負數加括號
  var NM = ['A', 'B', 'C', 'P', 'Q', 'R', 'S', 'T'], CN = ['一', '二', '三', '四'];
  var SG = [[1, 1], [-1, 1], [-1, -1], [1, -1]];                        // 第一～四象限的 (x, y) 正負號
  var WH = ['第一象限', '第二象限', '第三象限', '第四象限', 'x 軸上', 'y 軸上'];
  function where(x, y) { return !y ? 4 : !x ? 5 : x > 0 ? (y > 0 ? 0 : 3) : (y > 0 ? 1 : 2); }   // (0, 0) 不出
  // 指定象限的點，|x|≠|y|（x、y 對調才看得出來）
  function qpt(r, q, lo, hi) { var x = SG[q][0] * H.ri(r, lo, hi), y = SG[q][1] * H.ri(r, lo, hi); return Math.abs(x) === Math.abs(y) ? null : [x, y]; }
  var sgn = function (r) { return H.pick(r, [-1, 1]); };

  var plane = H.plane;   // 坐標平面圖（grade.js 共用，g7b4／g7b5 同一個畫法）

  MG.unit({
    id: 'g7b4', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '用數對標位置：先說好「誰寫前面」，一組數對就能指出一個位置。',
        ex: '教室座位用 (第幾行, 第幾排) 表示：「第 3 行第 5 排」記成 (3, 5)；那 (5, 3) 是「第 5 行第 3 排」，<b>是不同的位置</b>。',
        why: '只給一個數不夠：同一排有好幾個位置。兩個數、而且順序固定，位置才只有一個。' },
      { t: '直角坐標平面：橫的是 x 軸、直的是 y 軸，交在原點 O(0, 0)。點 P(a, b)：先左右走 a、再上下走 b。',
        ex: 'A(3, 2)：從 O 往右 3 格、再往上 2 格。<br>B(−4, −1)：從 O 往左 4 格、再往下 1 格。<br>坐標<b>先橫後直</b>：x 寫前面、y 寫後面。',
        why: '往右、往上是正，往左、往下是負，跟數線一樣；x 軸、y 軸就是兩條數線十字交叉。',
        svg: plane({ rg: 5, cs: 22, pts: [[3, 2, 'A'], [-4, -1, 'B']], label: '坐標平面上的 A(3, 2) 和 B(−4, −1)' }) },
      { t: '兩軸把平面分成四個象限：右上第一、左上第二、左下第三、右下第四（逆時針轉）。',
        ex: '第一象限 (＋, ＋)、第二象限 (−, ＋)、第三象限 (−, −)、第四象限 (＋, −)。<br>(0, 5) 在 y 軸上、(−3, 0) 在 x 軸上，<b>軸上的點不屬於任何象限</b>。',
        why: '象限是被兩條軸「圍起來」的四塊；點如果剛好壓在軸上，就不在任何一塊裡面。' },
      { t: '對稱點與平移：對哪一條軸對稱，那一個坐標不變、另一個變號；左右移動改 x、上下移動改 y。',
        ex: 'P(3, −2) 對 x 軸的對稱點 <b>(3, 2)</b>；對 y 軸 <b>(−3, −2)</b>；對原點 <b>(−3, 2)</b>。<br>P 向左移 4、再向上移 5：(3−4, −2＋5)＝<b>(−1, 3)</b>。',
        why: '沿 x 軸對摺時，點只是上下翻過去，左右位置沒動，所以 x 不變、y 變號。' },
      { t: '水平、鉛垂兩點的距離：相同的坐標不看，另一個坐標相減取絕對值；斜放的圖形用割補求面積。',
        ex: 'A(−2, 3)、B(5, 3)：y 一樣，AB＝|5−(−2)|＝<b>7</b>。<br>三角形三個頂點都不在同一條水平線上：先框一個長方形，再減掉旁邊的直角三角形。',
        why: '水平線段就像數線上的兩點；斜邊的長度國一還不會算，所以底和高要找水平、鉛垂的線段。' }
    ],
    learn: [{ widget: 'grid' }],
    gens: [
      // ---------- d1（一步、直接套觀念）----------
      // 看圖讀坐標：第 i 題用第 i%4 象限
      { k: 'read', d: 1, n: 6, f: function (r, H, i) {
        var p = qpt(r, i % 4, 1, 7); if (!p) return null;
        var x = p[0], y = p[1], A = NM[i];
        return H.Q('下面坐標平面上（一小格是 1），' + A + ' 點的坐標是什麼？',
          A + ' 點在原點的' + (x > 0 ? '右' : '左') + '邊 ' + Math.abs(x) + ' 格、' + (y > 0 ? '上' : '下') + '面 ' + Math.abs(y) + ' 格。先橫後直：x＝' + F(x) + '、y＝' + F(y) + '，所以是 <b>' + A + PT(x, y) + '</b>。',
          H.nums([x, y], ['x', 'y'], { form: 'pt', err: [[H.tup(y, x), '先橫後直：先寫左右（x），再寫上下（y）。', 'xyswp'], [H.tup(-x, y), '原點左邊的 x 是負的、右邊是正的。', 'quad'], [H.tup(x, -y), '原點下面的 y 是負的、上面是正的。', 'quad']] }),
          { x: x, y: y }, { svg: plane({ pts: [[x, y, A]], label: '坐標平面上有一個 ' + A + ' 點' }) });
      } },
      // 點出指定點（grid）：前 4 題四個象限、後 2 題在軸上
      { k: 'plot', d: 1, n: 6, f: function (r, H, i) {
        var p = i < 4 ? qpt(r, i, 1, 7) : i === 4 ? [sgn(r) * H.ri(r, 2, 7), 0] : [0, sgn(r) * H.ri(r, 2, 7)];
        if (!p) return null;
        var x = p[0], y = p[1], A = NM[i + 2];
        var errs = [[[[y, x]], '先橫後直：' + PT(x, y) + ' 是先左右走、再上下走。', 'xyswp']];
        if (x) errs.push([[[-x, y]], 'x 是' + (x > 0 ? '正' : '負') + '的，要往' + (x > 0 ? '右' : '左') + '走。', 'quad']);
        if (y) errs.push([[[x, -y]], 'y 是' + (y > 0 ? '正' : '負') + '的，要往' + (y > 0 ? '上' : '下') + '走。', 'quad']);
        var go = function (v, a, b, k) { return v ? '往' + (v > 0 ? a : b) + '走 ' + Math.abs(v) + ' 格' : k + '＝0 不用' + (k === 'x' ? '左右' : '上下') + '走'; };
        return H.Q('在坐標方格上點出 ' + A + PT(x, y) + '。',
          '從原點出發，先看 x：' + go(x, '右', '左', 'x') + '；再看 y：' + go(y, '上', '下', 'y') + '。' + (x && y ? '' : '這個點在 ' + (x ? 'x' : 'y') + ' 軸上。'),
          H.grid([[x, y]], { err: errs }), { x: x, y: y });
      } },
      // 在哪個象限（含軸上的點）
      { k: 'quad', d: 1, n: 8, f: function (r, H, i) {
        var p = i < 6 ? qpt(r, i % 4, 1, 9) : i === 6 ? [sgn(r) * H.ri(r, 1, 9), 0] : [0, sgn(r) * H.ri(r, 1, 9)];
        if (!p) return null;
        var x = p[0], y = p[1], w = where(x, y), wr = [], why;
        if (w >= 4) {
          wr.push([WH[9 - w], 'xyswp']);
          H.shuffle([0, 1, 2, 3], r).forEach(function (j) { wr.push([WH[j], 'axis']); });
          why = (w === 4 ? 'y＝0' : 'x＝0') + '，點壓在 ' + (w === 4 ? 'x' : 'y') + ' 軸上，<b>不屬於任何象限</b>。';
        } else {
          var s = where(y, x); if (s !== w) wr.push([WH[s], 'xyswp']);
          wr.push([WH[H.pick(r, [4, 5])], 'axis']);
          H.shuffle([0, 1, 2, 3].filter(function (j) { return j !== w && j !== s; }), r).forEach(function (j) { wr.push([WH[j], 'quad']); });
          why = 'x 是' + (x > 0 ? '正' : '負') + '的（在原點' + (x > 0 ? '右' : '左') + '邊）、y 是' + (y > 0 ? '正' : '負') + '的（在原點' + (y > 0 ? '上' : '下') + '面），所以在<b>' + WH[w] + '</b>。';
        }
        return H.Q('點 ' + NM[i] + PT(x, y) + ' 在哪裡？', why, H.mce(WH[w], wr), { x: x, y: y });
      } },
      // ---------- d2（兩三步）----------
      // 對 x 軸／y 軸／原點的對稱點：偶數題填答、奇數題選擇
      { k: 'sym', d: 2, n: 7, f: function (r, H, i) {
        var p = qpt(r, H.ri(r, 0, 3), 1, 8); if (!p) return null;
        var x = p[0], y = p[1], kd = i % 3, A = NM[i], R3 = [[x, -y], [-x, y], [-x, -y]], ans = R3[kd];
        var wrong = [0, 1, 2].filter(function (j) { return j !== kd; }).map(function (j) { return [R3[j], 'symp']; }).concat([[[y, x], 'xyswp'], [[-y, -x], 'xyswp']]);
        var why = ['對 x 軸對稱：沿 x 軸對摺，左右不動（x 不變）、上下翻過去（y 變號）', '對 y 軸對稱：沿 y 軸對摺，上下不動（y 不變）、左右翻過去（x 變號）', '對原點對稱：繞原點轉半圈，x、y 都變號'][kd] +
          '：' + A + PT(x, y) + ' → <b>' + PT(ans[0], ans[1]) + '</b>。';
        var q0 = '點 ' + A + PT(x, y) + ' 對' + (kd < 2 ? ' ' + 'xy'.charAt(kd) + ' 軸' : '原點') + '的對稱點';
        if (i % 2 === 0) return H.Q(q0 + '坐標是什麼？', why,
          H.nums(ans, ['x', 'y'], { form: 'pt', err: wrong.map(function (w) { return [H.tup(w[0][0], w[0][1]), w[1] === 'xyswp' ? '對稱不會把 x、y 對調。' : '想一想沿哪一條線對摺：哪一個坐標不變？', w[1]]; }) }), { x: x, y: y, kd: kd });
        return H.Q(q0 + '是哪一個？', why, H.mce(PT(ans[0], ans[1]), wrong.map(function (w) { return [PT(w[0][0], w[0][1]), w[1]]; })), { x: x, y: y, kd: kd });
      } },
      // 平移：最後 2 題只動一個方向
      { k: 'move', d: 2, n: 7, f: function (r, H, i) {
        var x = H.ri(r, -6, 6), y = H.ri(r, -6, 6), dx = i === 5 ? 0 : sgn(r) * H.ri(r, 1, 7), dy = i === 6 ? 0 : sgn(r) * H.ri(r, 1, 7);
        var ax = x + dx, ay = y + dy, A = NM[i];
        if (!x || !y || Math.abs(ax) > 9 || Math.abs(ay) > 9) return null;
        var mv = function (d, a, b) { return d ? '向' + (d > 0 ? a : b) + '移動 ' + Math.abs(d) + ' 個單位' : ''; };
        var st = function (k, v, d, a) { return d ? k + '：' + F(v) + (d > 0 ? '＋' : '−') + Math.abs(d) + '＝' + F(a) : k + ' 不變'; };
        var errs = (dx === -dy   // 這時兩種錯法算出同一點，合成一句
          ? [[H.tup(x - dx, y - dy), '方向反了：向右、向上用加，向左、向下用減；也檢查一下：左右移動改的是 x，上下移動改的是 y。', 'sgnrel']]
          : [[H.tup(x - dx, y - dy), '方向反了：向右、向上用加，向左、向下用減。', 'sgnrel'], [H.tup(x + dy, y + dx), '左右移動改的是 x，上下移動改的是 y。', 'xyswp']])
          .filter(function (e) { return !(H.eq(e[0][0], ax) && H.eq(e[0][1], ay)); });
        return H.Q('點 ' + A + PT(x, y) + ' ' + [mv(dx, '右', '左'), mv(dy, '上', '下')].filter(Boolean).join('，再') + '，到達的點坐標是什麼？',
          '左右移動改 x、上下移動改 y：' + st('x', x, dx, ax) + '；' + st('y', y, dy, ay) + '，到達 <b>' + PT(ax, ay) + '</b>。',
          H.nums([ax, ay], ['x', 'y'], { form: 'pt', err: errs }), { x: x, y: y, dx: dx, dy: dy });
      } },
      // 水平／鉛垂兩點距離：前 4 題一正一負（要跨過軸）
      { k: 'dist', d: 2, n: 6, f: function (r, H, i) {
        var hz = i % 2 === 0, c = H.ri(r, -7, 7), a = -H.ri(r, 1, 8), b = i < 4 ? H.ri(r, 1, 8) : -H.ri(r, 1, 8);
        if (a === b) return null;
        if (r() < 0.5) { var t = a; a = b; b = t; }
        var A = hz ? [a, c] : [c, a], B = hz ? [b, c] : [c, b], ans = Math.abs(a - b), K = hz ? 'x' : 'y';
        var errs = [[Math.abs(Math.abs(a) - Math.abs(b)), '一正一負要跨過 ' + (hz ? 'y' : 'x') + ' 軸：兩段加起來。', 'dstln'], [Math.abs(a + b), '距離是坐標相減，不是相加。', 'dstln'], [Math.abs(c), 'AB 是' + (hz ? '水平' : '鉛垂') + '線段，要看會變的 ' + K + ' 坐標。', 'xyswp']]
          .filter(function (e, j, all) { return e[0] > 0 && e[0] !== ans && all.findIndex(function (z) { return z[0] === e[0]; }) === j; });
        return H.Q('坐標平面上 A' + PT(A[0], A[1]) + '、B' + PT(B[0], B[1]) + ' 兩點的距離是多少？',
          'A、B 的 ' + (hz ? 'y' : 'x') + ' 坐標一樣，AB 是' + (hz ? '水平' : '鉛垂') + '線段：距離＝' + K + ' 坐標相減取絕對值＝|' + F(b) + '−' + P(a) + '|＝<b>' + ans + '</b>。',
          H.num(ans, { err: errs }), { A: A, B: B });
      } },
      // ---------- d3（要先判斷、多步驟）----------
      // 頂點坐標求面積：0、1 水平底三角形；2、3 斜放三角形（割補）；4 頂點在兩軸上的四邊形
      { k: 'area', d: 3, n: 5, f: function (r, H, i) {
        var V, A2, why, errs;
        if (i < 2) {
          var x1 = H.ri(r, -7, -1), x2 = H.ri(r, 1, 7), y0 = H.ri(r, -6, 2), x3 = H.ri(r, -6, 6), y3 = H.ri(r, y0 + 2, 7), fl = i ? -1 : 1;
          var bs = x2 - x1, h = y3 - y0; y0 *= fl; y3 *= fl; A2 = bs * h; if (A2 > 120) return null;
          V = [[x1, y0], [x2, y0], [x3, y3]];
          why = 'AB 是水平線段（y 坐標都是 ' + F(y0) + '）：底＝' + F(x2) + '−' + P(x1) + '＝' + bs + '；高＝C 到 AB 的鉛垂距離＝|' + F(y3) + '−' + P(y0) + '|＝' + h + '。面積＝' + bs + '×' + h + '÷2＝<b>' + F(H.R(A2, 2), 'dec') + '</b>。';
          errs = [[A2, '三角形面積要除以 2。', 'calc'], [H.R(bs * Math.abs(y3), 2), '高要從 AB 量起，不是從 x 軸量起。', 'read']];
        } else if (i < 4) {
          var Wd = H.ri(r, 3, 9), Ht = H.ri(r, 3, 9), xl = H.ri(r, -7, 7 - Wd), yb = H.ri(r, -7, 7 - Ht), s = H.ri(r, 1, Ht - 1), t = H.ri(r, 1, Wd - 1);
          var fx = r() < 0.5, fy = r() < 0.5, T = function (p) { return [fx ? 2 * xl + Wd - p[0] : p[0], fy ? 2 * yb + Ht - p[1] : p[1]]; };   // 鏡射換角落
          V = [[xl, yb], [xl + Wd, yb + s], [xl + t, yb + Ht]].map(T);
          var t1 = Wd * s, t2 = t * Ht, t3 = (Wd - t) * (Ht - s); A2 = 2 * Wd * Ht - t1 - t2 - t3;
          if (A2 > 120 || A2 < 12) return null;
          var hf = function (z) { return F(H.R(z, 2), 'dec'); };
          why = '用割補：框一個外面的長方形，橫 ' + Wd + '、直 ' + Ht + '，面積 ' + Wd * Ht + '；減掉旁邊三個直角三角形 ' + hf(t1) + '、' + hf(t2) + '、' + hf(t3) + '：' + Wd * Ht + '−' + hf(t1) + '−' + hf(t2) + '−' + hf(t3) + '＝<b>' + hf(A2) + '</b>。';
          errs = [[Wd * Ht, '這是外框長方形，還要減掉旁邊三個直角三角形。', 'read'], [A2, '三角形面積要除以 2。', 'calc']];
        } else {
          var p = H.ri(r, 1, 7), q = H.ri(r, 1, 7), m = H.ri(r, 1, 7), u = H.ri(r, 1, 7); A2 = (p + m) * (q + u); if (A2 > 120) return null;
          V = [[p, 0], [0, q], [-m, 0], [0, -u]];
          why = 'AC 在 x 軸上、BD 在 y 軸上：沿 x 軸切成上下兩個三角形，底都是 AC＝' + p + '＋' + m + '＝' + (p + m) + '，高分別是 ' + q + ' 和 ' + u + '：' + (p + m) + '×' + q + '÷2＋' + (p + m) + '×' + u + '÷2＝<b>' + F(H.R(A2, 2), 'dec') + '</b>。';
          errs = [[A2, '兩個三角形都要除以 2。', 'calc']];
        }
        var nm = V.map(function (z, j) { return 'ABCD'.charAt(j); }), ans = H.R(A2, 2);
        return H.Q('坐標平面上 ' + V.map(function (z, j) { return nm[j] + PT(z[0], z[1]); }).join('、') + '，' + (V.length === 3 ? '△ABC' : '四邊形 ABCD') + ' 的面積是多少？（一小格是 1）', why,
          H.num(ans, { err: errs.filter(function (e) { return H.cmp(e[0], 0) > 0 && !H.eq(e[0], ans); }) }), { V: V },
          { svg: plane({ poly: V, pts: V.map(function (z, j) { return [z[0], z[1], nm[j]]; }), label: (V.length === 3 ? '三角形 ABC' : '四邊形 ABCD') + '畫在坐標平面上' }) });
      } },
      // 條件判斷（選擇）：0 在 y 軸上求 a、1 在 x 軸上求 a、2／3 由 P 的象限推 Q 的位置、4 由象限判斷 a 的正負
      { k: 'cond', d: 3, n: 5, f: function (r, H, i) {
        var ST = function (p) { return p > 0 ? '＋' + p : '−' + (-p); }, a0 = sgn(r) * H.ri(r, 1, 6), p, q;
        if (i === 0) {
          p = -a0; q = sgn(r) * H.ri(r, 1, 6); if (a0 + q === 0) return null;
          return H.Q('點 P(a' + ST(p) + ', a' + ST(q) + ') 在 y 軸上，a 是多少？',
            'y 軸上的點，x 坐標是 0：a' + ST(p) + '＝0，a＝<b>' + F(a0) + '</b>。這時 P' + PT(0, a0 + q) + '。',
            H.mce(a0, [[-q, 'xyswp'], [-a0, 'sgnrel'], [q, 'calc'], [a0 + q, 'read']]), { kind: 'y', p: p, q: q });
        }
        if (i === 1) {
          q = -2 * a0; p = sgn(r) * H.ri(r, 1, 6); if (a0 + p === 0) return null;
          return H.Q('點 P(a' + ST(p) + ', 2a' + ST(q) + ') 在 x 軸上，a 是多少？',
            'x 軸上的點，y 坐標是 0：2a' + ST(q) + '＝0，2a＝' + F(-q) + '，a＝<b>' + F(a0) + '</b>。這時 P' + PT(a0 + p, 0) + '。',
            H.mce(a0, [[-p, 'xyswp'], [-a0, 'sgnrel'], [2 * a0, 'calc'], [q, 'eqmov']]), { kind: 'x', p: p, q: q });
        }
        var n = H.ri(r, 0, 3), sa = SG[n][0], sb = SG[n][1], pm = function (s) { return s > 0 ? '＞' : '＜'; }, pn = function (s) { return s > 0 ? '正' : '負'; };
        if (i < 4) {
          var rot = i === 3, qx = rot ? sb : -sa, qy = rot ? -sa : sb, w = where(qx, qy), alt = rot ? where(-sa, sb) : where(sa, -sb);
          var wr = [[WH[alt], rot ? 'xyswp' : 'symp'], [WH[n], 'quad']].concat([0, 1, 2, 3].map(function (j) { return [WH[j], 'quad']; }));
          return H.Q('已知點 P(a, b) 在第' + CN[n] + '象限，那麼點 Q' + (rot ? '(b, −a)' : '(−a, b)') + ' 在哪裡？',
            'P 在第' + CN[n] + '象限：a ' + pm(sa) + ' 0、b ' + pm(sb) + ' 0。Q 的 x 坐標是 ' + (rot ? 'b' : '−a') + '（' + pn(qx) + '）、y 坐標是 ' + (rot ? '−a' : 'b') + '（' + pn(qy) + '），所以 Q 在<b>' + WH[w] + '</b>。',
            H.mce(WH[w], wr), { kind: rot ? 'rot' : 'neg', n: n });
        }
        var c = sb * H.ri(r, 1, 9), ans = 'a' + pm(sa) + '0';
        return H.Q('點 P(a, ' + F(c) + ') 在第' + CN[n] + '象限，a 的正負是哪一個？',
          '第' + CN[n] + '象限的點：x 坐標是' + pn(sa) + '的、y 坐標是' + pn(sb) + '的，所以 <b>' + ans + '</b>。',
          H.mce(ans, [['a' + pm(-sa) + '0', 'quad'], ['a＝0', 'axis'], ['無法判斷', 'read']]), { kind: 's', n: n, c: c });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
