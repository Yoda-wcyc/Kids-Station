/* 國一 七下 應用題作者 A3（docs/G7_MATH_SPEC.md §4-5、§5-12～5-16、§9；格式 math/grade/G7_FORMAT.md §2，2026-12-03）
   模板應用題 35 個：g7b1 8 個（10 題）、g7b3 20 個（40 題，每個附 setupOpts）、g7b4 3 個（4 題）、g7b5 4 個（6 題）；
   素養題組 6 組：g7b1、g7b2、g7b3×2、g7b4、g7b5。故事、人名、店名全部虛構；數字由程式先選答案再倒推；題組數字固定、虛構。
   驗算：test/mg-verify/g7w-b1.js（暴力列舉，跟出題的倒推算法不同）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;

  // ---------- 共用小工具 ----------
  // 一次式 ax＋by＝c 的文字；e＝[a, b, c, 顯示字?]（有第 4 欄就用它，例：'x＋5＝3(y＋5)'）
  function term(c, v, first) { if (!c) return ''; var s = (Math.abs(c) === 1 ? '' : Math.abs(c)) + v; return (c < 0 ? '−' : first ? '' : '＋') + s; }
  function eqT(e) { return e[3] || term(e[0], 'x', true) + term(e[1], 'y', !e[0]) + '＝' + F(e[2]); }
  function sysT(s) { return eqT(s[0]) + '，' + eqT(s[1]); }
  function holds(e, x, y) { return e[0] * x + e[1] * y === e[2]; }
  // 驗算字：2×12＋4×8＝56 ✓
  function chk(e, x, y) {
    var p = function (c, val, first) { if (!c) return ''; return (c < 0 ? '−' : first ? '' : '＋') + (Math.abs(c) === 1 ? '' : Math.abs(c) + '×') + val; };
    return p(e[0], x, true) + p(e[1], y, !e[0]) + '＝' + F(e[2]) + ' ✓';
  }
  // 加減消去的解題步驟（挑乘數比較小的那個未知數消去）
  function how(s0, x, y) {
    var nm = ['x', 'y'], val = [x, y], best = null;
    // 係數有公因數就先約掉（例：2(x＋y)＝30 → x＋y＝15），比乘大數再消去少繞一步
    var gs = s0.map(function (e) { var g = H.gcd(Math.abs(e[0]), Math.abs(e[1])); return g > 1 && e[2] % g === 0 ? g : 1; });
    var s = s0.map(function (e, j) { return [e[0] / gs[j], e[1] / gs[j], e[2] / gs[j]]; });
    var pre = s0[0][3] || s0[1][3] ? '先整理成 ' + eqT(s0[0].slice(0, 3)) + '，' + eqT(s0[1].slice(0, 3)) + '。' : '';
    if (gs[0] > 1 || gs[1] > 1) pre += (gs[0] > 1 && gs[1] > 1 ? (gs[0] === gs[1] ? '兩式同除以 ' + gs[0] : '第一式同除以 ' + gs[0] + '、第二式同除以 ' + gs[1]) : (gs[0] > 1 ? '第一式' : '第二式') + '同除以 ' + Math.max(gs[0], gs[1])) +
      '：' + eqT(s[0]) + '，' + eqT(s[1]) + '。';
    if (pre) pre += '<br>';
    [0, 1].forEach(function (v) {
      var m1 = s[1][v], m2 = s[0][v]; if (!m1 || !m2) return;
      var g = H.gcd(m1, m2); m1 /= g; m2 /= g; if (m1 < 0) { m1 = -m1; m2 = -m2; }
      var sc = Math.max(m1, Math.abs(m2)); if (!best || sc < best.sc) best = { v: v, m1: m1, m2: m2, sc: sc };
    });
    if (!best) return pre + '解得 x＝' + x + '、y＝' + y + '。';
    var v = best.v, u = 1 - v, m1 = best.m1, m2 = Math.abs(best.m2), k = s[0][u] * best.m1 - s[1][u] * best.m2, c = s[0][2] * best.m1 - s[1][2] * best.m2, op = best.m2 > 0 ? '相減' : '相加';
    var mul = m1 === 1 && m2 === 1 ? '兩式' + op : m2 === 1 ? '第一式×' + m1 + '，再和第二式' + op : m1 === 1 ? '第二式×' + m2 + '，再和第一式' + op : '第一式×' + m1 + '、第二式×' + m2 + '，再' + op;
    return pre + mul + '，消去 ' + nm[v] + '：' + term(k, nm[u], true) + '＝' + F(c) +
      (k === 1 ? '' : '，得 ' + nm[u] + '＝' + val[u]) + '；代回去得 ' + nm[v] + '＝' + val[v] + '。';
  }
  /* 聯立應用題（g7b3）：o.sys＝[正確聯立, [式, 式, e]（錯的列式）…]；o.x、o.y＝答案（正整數，先選好）；o.n＝[兩個量的名稱]、o.u＝[單位]
     i 偶數 → nums 填兩格；i 奇數 → 選擇題。錯選項／err：兩格寫反（setx）、只符合其中一式的整數組（pair）。
     保證：答案兩式都成立、行列式≠0、錯的列式代入答案不會兩式都成立（不然回 null 重抽）。 */
  function pairQ(i, o) {
    var x = o.x, y = o.y, s = o.sys, s0 = s[0], st = o.step || 1;
    if (x === y || !holds(s0[0], x, y) || !holds(s0[1], x, y) || s0[0][0] * s0[1][1] === s0[0][1] * s0[1][0]) return null;
    if (s.slice(1).some(function (w) { return holds(w[0], x, y) && holds(w[1], x, y); })) return null;
    var good = o.ok || function (a, b) { return a > 0 && b > 0; }, alt = [], seen = {};
    seen[x + '|' + y] = seen[y + '|' + x] = 1;
    s0.forEach(function (e) {
      var g = H.gcd(e[0], e[1]), dx = e[1] / g * st, dy = -e[0] / g * st;
      [1, -1].forEach(function (k) { var a = x + k * dx, b = y + k * dy, key = a + '|' + b; if (good(a, b) && !seen[key]) { seen[key] = 1; alt.push([a, b]); } });
    });
    if (alt.length < 2) return null;
    var lab = [o.u[0] + '（' + o.n[0] + '）', o.u[1] + '（' + o.n[1] + '）'];
    var show = function (k) { var p = k.split('|'); return o.n[0] + ' ' + p[0] + (o.u[0] ? ' ' + o.u[0] : '') + '、' + o.n[1] + ' ' + p[1] + (o.u[1] ? ' ' + o.u[1] : ''); };
    var ans = i % 2
      ? H.mce(x + '|' + y, [[y + '|' + x, 'setx']].concat(alt.map(function (p) { return [p[0] + '|' + p[1], 'pair']; })), show)
      : H.nums([x, y], lab, { err: [[H.tup(y, x), '兩格寫反了：看清楚題目先問哪一個。', 'setx']].concat(alt.map(function (p) { return [H.tup(p[0], p[1]), '這組只符合其中一個條件；兩個條件都要成立才是答案。', 'pair']; })) });
    var v = o.v; v.sys = s.map(function (w) { return [w[0].slice(0, 3), w[1].slice(0, 3)]; });
    var why = '設' + (/^[0-9A-Za-z]/.test(o.set) ? ' ' : '') + o.set + '。<br>列式：' + sysT(s0) + '<br>' + how(s0, x, y) + '<br>驗算：' + (o.chk || s0.map(function (e) { return chk(e, x, y); }).join('，')) + '。' + (o.tail || '');
    return H.Q(o.q, why, ans, v, { setupOpts: [sysT(s0)].concat(s.slice(1).map(function (w) { return [sysT(w), w[2]]; })), e0: 'setup' });
  }
  // 「總數＋總價」型（x＋y＝n、ax＋by＝T）的三個錯式：單價對調、兩個總數對調、和寫成差
  function sumSys(a, b, n, T) { return [[[1, 1, n], [a, b, T]], [[1, 1, n], [b, a, T], 'setx'], [[1, 1, T], [a, b, n], 'setup'], [[1, -1, n], [a, b, T], 'read']]; }
  var ptShow = function (s) { return '(' + s.replace(',', ', ') + ')'; };

  // =================== g7b1 1-1 二元一次方程式與解：模板 8 個、10 題 ===================
  MG.more('g7b1', {
    gens: [
      // 兩種文具：選方程式
      { k: 'wPen', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 5, 15), b = H.ri(r, 10, 30), x = H.ri(r, 2, 9), y = H.ri(r, 2, 6), T = a * x + b * y;
        if (a === b) return null;
        return H.Q('鉛筆一枝 ' + a + ' 元、橡皮擦一個 ' + b + ' 元。小翔買了鉛筆和橡皮擦，共花了 ' + T + ' 元。設鉛筆買了 x 枝、橡皮擦買了 y 個，哪一個方程式是對的？',
          '鉛筆的錢＋橡皮擦的錢＝總價：鉛筆 x 枝是 ' + a + 'x 元、橡皮擦 y 個是 ' + b + 'y 元，所以是 <b>' + eqT([a, b, T]) + '</b>。',
          H.mce(eqT([a, b, T]), [[eqT([b, a, T]), 'setx'], [eqT([1, 1, T]), 'setup'], [eqT([a, -b, T]), 'setup']]), { a: a, b: b, T: T });
      } },
      // 雞兔腳數：給 x 求 y
      { k: 'wLegs', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var c = H.ri(r, 2, 20), y = H.ri(r, 3, 20), ft = 2 * c + 4 * y, alt = ft - 4 * c;
        var err = [[2 * y, '扣掉雞的腳以後，還要除以 4（兔子有 4 隻腳）。', 'setup'], [y + c, '問的是兔子有幾隻，不是雞和兔子的總數。', 'setx']];
        if (alt > 0 && alt % 2 === 0 && alt / 2 !== y) err.push([alt / 2, '雞 2 隻腳、兔子 4 隻腳，別對調。', 'setx']);
        return H.Q('農場裡的雞和兔子一共有 ' + ft + ' 隻腳。設雞有 x 隻、兔子有 y 隻，可以列出 2x＋4y＝' + ft + '。如果雞有 ' + c + ' 隻，兔子有幾隻？',
          '把 x＝' + c + ' 代入：2×' + c + '＋4y＝' + ft + '，4y＝' + (ft - 2 * c) + '，y＝<b>' + y + '</b>。',
          H.num(y, { suf: '隻', err: err.filter(function (e) { return e[0] !== y; }) }), { c: c, ft: ft });
      } },
      // 大人小孩票：給 x 求 y
      { k: 'wTicket', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [150, 200, 250, 300]), b = H.pick(r, [60, 80, 100, 120]), c = H.ri(r, 1, 5), y = H.ri(r, 1, 8), T = a * c + b * y, nm = ['美術館', '科學館'][i];
        var err = [[y + c, '問的是兒童人數，不是全家總人數。', 'setx']], sw = T - b * c;
        if (sw > 0 && sw % a === 0 && sw / a !== y) err.push([sw / a, '大人、兒童的票價別對調。', 'setx']);
        return H.Q(nm + '的門票：大人每張 ' + a + ' 元、兒童每張 ' + b + ' 元。一家人共付了 ' + T + ' 元。設大人 x 人、兒童 y 人，可以列出 ' + eqT([a, b, T]) + '。如果大人有 ' + c + ' 人，兒童有幾人？',
          '把 x＝' + c + ' 代入：' + a + '×' + c + '＋' + b + 'y＝' + T + '，' + b + 'y＝' + (T - a * c) + '，y＝<b>' + y + '</b>。',
          H.num(y, { suf: '人', err: err }), { a: a, b: b, c: c, T: T });
      } },
      // 硬幣：正整數解有幾組
      { k: 'wCoin', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var T = H.ri(r, 11, 40) * 10, m = T / 10, cnt = Math.floor((m - 1) / 5);
        if (cnt < 2) return null;
        return H.Q('小芬要用 10 元和 50 元硬幣湊出剛好 ' + T + ' 元，兩種硬幣都至少用 1 枚。設 10 元用 x 枚、50 元用 y 枚，方程式 10x＋50y＝' + T + ' 的正整數解有幾組？（也就是有幾種湊法）',
          '兩邊同除以 10：x＋5y＝' + m + '。y＝1 時 x＝' + (m - 5) + '；y 每多 1，x 就少 5；x 至少要 1，所以 y 可以是 1～' + cnt + '，共 <b>' + cnt + '</b> 組。',
          H.num(cnt, { suf: '組', err: [[cnt + 1, '兩種硬幣都至少 1 枚：x＝0 或 y＝0 的情況都不算。', 'read']] }), { T: T });
      } },
      // 兩種包裝：哪些買法剛好
      { k: 'wPack', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.pick(r, [3, 4]), b = H.pick(r, [5, 7]), N = H.ri(r, 30, 70), sols = [], x;
        for (x = 1; a * x < N; x++) if ((N - a * x) % b === 0) sols.push([x, (N - a * x) / b]);
        if (sols.length < 2 || sols.length > 3) return null;
        var isSol = function (p) { return p[0] > 0 && p[1] > 0 && a * p[0] + b * p[1] === N; }, seen = {}, dis = [];
        sols.forEach(function (p) { seen[p] = 1; });
        [[sols[0][1], sols[0][0]], [sols[0][0] + 1, sols[0][1]], [sols[1][0], sols[1][1] + 1], N % a === 0 ? [N / a, 0] : null, N % b === 0 ? [0, N / b] : null].forEach(function (p) {
          if (p && p[0] >= 0 && p[1] >= 0 && !seen[p] && !isSol(p) && dis.length < 3) { seen[p] = 1; dis.push(p); }
        });
        if (dis.length < 2) return null;
        var cands = H.shuffle(sols.concat(dis), r).map(function (p) { return p[0] + ',' + p[1]; });
        return H.Q('糖果有兩種包裝：小包每包 ' + a + ' 顆、大包每包 ' + b + ' 顆。要剛好買到 ' + N + ' 顆，而且兩種都至少買 1 包。用 (小包包數, 大包包數) 表示，下面哪些買法可以？（全部選出來）',
          '設小包 x 包、大包 y 包：' + eqT([a, b, N]) + '，x、y 都至少 1。把每個選項代進去，剛好 ' + N + ' 顆的是 ' + sols.map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join('、') + '。',
          H.set(cands, function (s) { var p = s.split(','); return isSol([+p[0], +p[1]]); }, ptShow), { a: a, b: b, N: N, cand: cands }, { e0: 'ongr' });
      } },
      // 兩分球三分球：三分球最多幾球
      { k: 'wBall', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var S = H.ri(r, 14, 40), best = 0, y0 = 0, y;
        for (y = 1; 3 * y <= S - 2; y++) if ((S - 3 * y) % 2 === 0) best = y;
        for (y = 0; 3 * y <= S; y++) if ((S - 3 * y) % 2 === 0) y0 = y;
        if (!best) return null;
        var err = [[y0, '兩分球也至少要進 1 球。', 'read'], [Math.floor(S / 3), '剩下的分數要剛好用兩分球湊出來（要是偶數）。', 'calc']].filter(function (e, k, a) { return e[0] !== best && (!k || e[0] !== a[0][0]); });
        if (!err.length) return null;
        return H.Q('小傑在一場籃球賽中只投進兩分球和三分球（沒有罰球），共得 ' + S + ' 分，而且兩種球都至少進 1 球。設兩分球進 x 球、三分球進 y 球，三分球最多進了幾球？',
          '2x＋3y＝' + S + '，x 至少 1：從 y 大的試起，' + S + '−3y 要是正的偶數。y＝' + best + ' 時 2x＝' + (S - 3 * best) + '，x＝' + (S - 3 * best) / 2 + ' ✓，所以三分球最多 <b>' + best + '</b> 球。',
          H.num(best, { suf: '球', err: err }), { S: S });
      } },
      // 數對 (x, y) 表示買法
      { k: 'wTea', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [25, 30, 35]), b = H.pick(r, [45, 50, 55, 60]), p = H.ri(r, 1, 6), q = H.ri(r, 1, 6), T = a * p + b * q, nm = ['紅茶', '綠茶'][i];
        if (p === q) return null;
        var sh = function (s) { return '(x, y)＝(' + s.replace(',', ', ') + ')'; };
        return H.Q('飲料店的' + nm + '一杯 ' + a + ' 元、奶茶一杯 ' + b + ' 元。小芸買了 ' + p + ' 杯' + nm + '和 ' + q + ' 杯奶茶，剛好花了 ' + T + ' 元。設' + nm + ' x 杯、奶茶 y 杯，小芸的買法是方程式 ' + eqT([a, b, T]) + ' 的哪一組解？',
          'x 是' + nm + '杯數、y 是奶茶杯數，數對先寫 x 再寫 y：<b>(' + p + ', ' + q + ')</b>。驗算：' + a + '×' + p + '＋' + b + '×' + q + '＝' + T + ' ✓。',
          H.mce(p + ',' + q, [[q + ',' + p, 'xyswp'], [a + ',' + b, 'read'], [(p + q) + ',' + q, 'read']], sh), { a: a, b: b, p: p, q: q, T: T });
      } },
      // 郵票：5 元最少幾張
      { k: 'wStamp', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var x0 = H.ri(r, 1, 11), y0 = H.ri(r, 1, 8), T = 5 * x0 + 12 * y0, mn = 0, my = 0, x;
        for (x = 1; 5 * x < T; x++) if ((T - 5 * x) % 12 === 0) { mn = x; my = (T - 5 * x) / 12; break; }
        var err = [];
        if (my !== mn) err.push([my, '這是 12 元郵票的張數，題目問的是 5 元郵票。', 'setx']);
        if (T % 12 === 0) err.push([0, '兩種郵票都至少要貼 1 張。', 'read']);
        if (!err.length) return null;
        return H.Q('寄一個包裹要貼剛好 ' + T + ' 元的郵票，手邊只有 5 元和 12 元兩種郵票，兩種都至少貼 1 張。5 元郵票最少要貼幾張？',
          '設 5 元 x 張、12 元 y 張：5x＋12y＝' + T + '。從 x＝1 開始試，' + T + '−5x 要是 12 的倍數：x＝' + mn + ' 時 12y＝' + (T - 5 * mn) + '，y＝' + my + ' ✓，所以 5 元郵票最少 <b>' + mn + '</b> 張。',
          H.num(mn, { suf: '張', err: err }), { T: T });
      } }
    ],
    lit: [{
      id: 'g7b1-L1',
      ctx: { cap: '文具店買筆', text: '小真帶了 150 元到文具店，價目表如下：', table: [['品項', '自動鉛筆', '原子筆', '筆記本'], ['單價（元）', '20', '15', '35']], src: '數字是虛構的情境。' },
      qs: [
        { q: '如果只買自動鉛筆和原子筆，剛好花完 150 元。設自動鉛筆買 x 枝、原子筆買 y 枝，哪一個方程式是對的？', t: 'mc', d: 1,
          opts: ['20x＋15y＝150', '15x＋20y＝150', 'x＋y＝150', '35x＋y＝150'], ov: ['20x＋15y＝150', '15x＋20y＝150', 'x＋y＝150', '35x＋y＝150'], a: 0, oe: [null, 'setx', 'setup', 'setup'],
          why: '自動鉛筆 x 枝是 20x 元、原子筆 y 枝是 15y 元，加起來 150 元：20x＋15y＝150。', v: { p: [20, 15], T: 150 } },
        { q: '承上題，兩種筆都至少買 1 枝，一共有幾種買法？', t: 'num', d: 2, a: H.R(2), suf: '種',
          err: [[3, '自動鉛筆 0 枝、原子筆 10 枝不算：兩種都至少要 1 枝。', 'read']],
          why: '20x＋15y＝150 兩邊同除以 5：4x＋3y＝30。30−4x 要是 3 的倍數：x＝3 時 y＝6；x＝6 時 y＝2；x＝0 不算。共 2 種。', v: { p: [20, 15], T: 150 } },
        { q: '小真改成先買 1 本筆記本，剩下的錢剛好買自動鉛筆和原子筆（兩種都至少 1 枝）。自動鉛筆最多可以買幾枝？', t: 'num', d: 3, a: H.R(5), suf: '枝',
          err: [[2, '這是自動鉛筆最少的情況，題目問最多。', 'read'], [1, '1 是原子筆的枝數。', 'setx']],
          why: '150−35＝115 元。20x＋15y＝115 → 4x＋3y＝23：x＝2 時 y＝5、x＝5 時 y＝1，x 再大 y 就不到 1 枝。最多 5 枝。', v: { p: [20, 15], T: 115 } }
      ]
    }]
  });

  // =================== g7b2 1-2 解二元一次聯立方程式：模板 0、題組 1 組 ===================
  MG.more('g7b2', {
    lit: [{
      id: 'g7b2-L1',
      ctx: { cap: '兩種解法', text: '解聯立方程式 2x＋3y＝12（第一式）、4x−y＝10（第二式），阿哲和小婷用了不同方法：',
        table: [['步驟', '阿哲（代入消去法）', '小婷（加減消去法）'], ['①', '由第二式得 y＝4x−10', '第一式×2：4x＋6y＝24'], ['②', '代入第一式：2x＋3(4x−10)＝12', '和第二式相減：5y＝14'],
          ['③', '14x−30＝12，x＝3', 'y＝[[14/5]]'], ['④', 'y＝4×3−10＝2', '代回求得 x＝[[9/5]]']], src: '情境是虛構的。' },
      qs: [
        { q: '小婷從哪一步開始算錯？', t: 'mc', d: 1, opts: ['第②步', '第①步', '第③步', '第④步'], ov: ['②', '①', '③', '④'], a: 0, oe: [null, 'elim', 'calc', 'calc'],
          why: '第②步：(4x＋6y)−(4x−y)＝6y＋y＝7y，減掉 −y 要變成加 y，應該是 7y＝14；小婷算成 5y。', v: {} },
        { q: '這組聯立方程式正確的解是多少？', t: 'nums', d: 2, form: 'pt', labels: ['x', 'y'], a: [H.R(3), H.R(2)],
          err: [[H.tup(2, 3), '先寫 x、再寫 y。', 'xyswp'], [H.tup(H.R(9, 5), H.R(14, 5)), '這是小婷算錯的結果，代回第二式不成立。', 'notsol']],
          why: '照阿哲的算法 x＝3、y＝2。驗算：2×3＋3×2＝12 ✓、4×3−2＝10 ✓。', v: { s: [[2, 3, 12], [4, -1, 10]] } },
        { q: '如果用加減消去法，而且只把其中一個式子乘一個數，下面哪一種做法可以馬上消去一個未知數？', t: 'mc', d: 3,
          opts: ['第二式×3，再和第一式相加', '第一式×2，再和第二式相加', '第二式×3，再和第一式相減', '第一式×3，再和第二式相加'], ov: ['2x3+', '1x2+', '2x3-', '1x3+'], a: 0, oe: [null, 'elim', 'elim', 'elim'],
          why: '第二式×3：12x−3y＝30，和第一式 2x＋3y＝12 相加，3y 和 −3y 抵消：14x＝42，x＝3。其他做法加減完 x、y 都還在。', v: { s: [[2, 3, 12], [4, -1, 10]] } }
      ]
    }]
  });

  // =================== g7b3 1-3 聯立方程式的應用：模板 20 個、40 題（每個附 setupOpts）===================
  MG.more('g7b3', {
    gens: [
      // ---- d1 ----
      { k: 'wChick', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 5, 30), y = H.ri(r, 4, 25), h = x + y, ft = 2 * x + 4 * y, nm = H.pick(r, ['阿嬤的農場', '山上的休閒農場', '親子牧場']);
        return pairQ(i, { x: x, y: y, n: ['鴨子', '兔子'], u: ['隻', '隻'], set: '鴨子 x 隻、兔子 y 隻', v: { h: h, ft: ft },
          q: nm + '裡只養了鴨子和兔子，數一數共有 ' + h + ' 個頭、' + ft + ' 隻腳。鴨子和兔子各有幾隻？',
          sys: [[[1, 1, h], [2, 4, ft]], [[1, 1, h], [4, 2, ft], 'setx'], [[1, 1, ft], [2, 4, h], 'setup'], [[1, 1, h], [2, 4, h], 'read']] });
      } },
      { k: 'wGoods', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [12, 15, 18, 20]), b = H.pick(r, [25, 30, 35, 45]), x = H.ri(r, 2, 12), y = H.ri(r, 2, 10), n = x + y, T = a * x + b * y;
        return pairQ(i, { x: x, y: y, n: ['原子筆', '筆記本'], u: ['枝', '本'], set: '原子筆 x 枝、筆記本 y 本', v: { a: a, b: b, n: n, T: T },
          q: '小葉文具行的原子筆一枝 ' + a + ' 元、筆記本一本 ' + b + ' 元。小真買了這兩種文具共 ' + n + ' 件，付了 ' + T + ' 元。原子筆和筆記本各買了多少？', sys: sumSys(a, b, n, T) });
      } },
      { k: 'wTicket', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [150, 180, 200, 250]), b = H.pick(r, [60, 70, 80, 90]), x = H.ri(r, 2, 15), y = H.ri(r, 3, 25), n = x + y, T = a * x + b * y, nm = H.pick(r, ['海洋館', '天文館', '動物園']);
        return pairQ(i, { x: x, y: y, n: ['大人', '小孩'], u: ['人', '人'], set: '大人 x 人、小孩 y 人', v: { a: a, b: b, n: n, T: T },
          q: nm + '的門票：全票每張 ' + a + ' 元、兒童票每張 ' + b + ' 元。社區讀書會帶了大人和小孩共 ' + n + ' 人入場，門票一共付了 ' + T + ' 元。大人和小孩各有幾人？', sys: sumSys(a, b, n, T) });
      } },
      { k: 'wCoin', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 3, 30), y = H.ri(r, 2, 20), n = x + y, T = 10 * x + 50 * y;
        return pairQ(i, { x: x, y: y, n: ['10 元', '50 元'], u: ['枚', '枚'], set: '10 元硬幣 x 枚、50 元硬幣 y 枚', v: { n: n, T: T },
          q: '撲滿裡只有 10 元和 50 元兩種硬幣，共 ' + n + ' 枚，合計 ' + T + ' 元。10 元和 50 元硬幣各有幾枚？',
          sys: [[[1, 1, n], [10, 50, T]], [[1, 1, n], [50, 10, T], 'setx'], [[1, 1, T], [10, 50, n], 'setup'], [[1, 1, n], [1, 5, T], 'unit']] });
      } },
      { k: 'wSumDiff', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var y = H.ri(r, 20, 80), D = H.ri(r, 3, 30), x = y + D, T = x + y;
        return pairQ(i, { x: x, y: y, n: ['一班', '二班'], u: ['個', '個'], set: '一班回收 x 個、二班回收 y 個', v: { T: T, D: D },
          q: '環保週，七年一班和七年二班一共回收了 ' + T + ' 個寶特瓶，一班比二班多回收 ' + D + ' 個。兩班各回收了幾個？',
          sys: [[[1, 1, T], [1, -1, D]], [[1, 1, T], [-1, 1, D], 'xorder'], [[1, 1, D], [1, -1, T], 'setup']] });
      } },
      { k: 'wGame', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 3, 15), y = H.ri(r, 2, 12), N = x + y, S = 2 * x + y;
        return pairQ(i, { x: x, y: y, n: ['勝', '敗'], u: ['場', '場'], set: '勝 x 場、敗 y 場', v: { N: N, S: S },
          q: '班際籃球聯賽規定：每勝一場得 2 分、每敗一場得 1 分（沒有和局）。七年三班一共打了 ' + N + ' 場，得了 ' + S + ' 分。勝和敗各幾場？',
          sys: [[[1, 1, N], [2, 1, S]], [[1, 1, N], [1, 2, S], 'setx'], [[1, 1, S], [2, 1, N], 'setup'], [[1, 1, N], [2, -1, S], 'read']] });
      } },
      { k: 'wPack', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [12, 16, 20, 24]), b = H.pick(r, [6, 8, 10]), x = H.ri(r, 2, 12), y = H.ri(r, 2, 15), n = x + y, T = a * x + b * y;
        return pairQ(i, { x: x, y: y, n: ['大盒', '小盒'], u: ['盒', '盒'], set: '大盒 x 盒、小盒 y 盒', v: { a: a, b: b, n: n, T: T },
          q: '烘焙坊的手工餅乾有兩種包裝：大盒一盒 ' + a + ' 片、小盒一盒 ' + b + ' 片。班上訂了大、小盒共 ' + n + ' 盒，總共 ' + T + ' 片。大盒和小盒各訂了幾盒？', sys: sumSys(a, b, n, T) });
      } },
      { k: 'wBus', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [40, 42, 45]), b = H.pick(r, [20, 24, 25]), x = H.ri(r, 2, 8), y = H.ri(r, 1, 5), n = x + y, P = a * x + b * y;
        return pairQ(i, { x: x, y: y, n: ['大巴士', '中巴士'], u: ['輛', '輛'], set: '大巴士 x 輛、中巴士 y 輛', v: { a: a, b: b, n: n, T: P },
          q: '七年級校外教學租了大巴士和中巴士共 ' + n + ' 輛。大巴士每輛坐 ' + a + ' 人、中巴士每輛坐 ' + b + ' 人，全部剛好坐滿，一共 ' + P + ' 人。大巴士和中巴士各租了幾輛？', sys: sumSys(a, b, n, P) });
      } },
      { k: 'wSeat', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = H.pick(r, [[4, 6], [2, 4], [4, 8], [6, 8]]), a = t[0], b = t[1], x = H.ri(r, 3, 15), y = H.ri(r, 2, 12), n = x + y, S = a * x + b * y;
        return pairQ(i, { x: x, y: y, n: [a + ' 人桌', b + ' 人桌'], u: ['張', '張'], set: a + ' 人桌 x 張、' + b + ' 人桌 y 張', v: { a: a, b: b, n: n, T: S },
          q: '學校圖書室有 ' + a + ' 人桌和 ' + b + ' 人桌兩種桌子，共 ' + n + ' 張；全部坐滿的話剛好 ' + S + ' 個人。' + a + ' 人桌和 ' + b + ' 人桌各有幾張？', sys: sumSys(a, b, n, S) });
      } },
      // ---- d2 ----
      { k: 'wDigit', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 1, 8), y = H.ri(r, x + 1, 9), s = x + y, D = 9 * (y - x), sw = '(10y＋x)−(10x＋y)＝';
        return pairQ(i, { x: x, y: y, n: ['十位', '個位'], u: ['', ''], set: '原來的十位數字是 x、個位數字是 y（原來的數是 10x＋y，對調後是 10y＋x）', v: { s: s, D: D },
          ok: function (a, b) { return a >= 1 && a <= 9 && b >= 0 && b <= 9; },
          q: '一個二位數，十位數字和個位數字加起來是 ' + s + '。把十位和個位的數字對調，得到的新數比原來的數大 ' + D + '。原來這個二位數的十位、個位數字各是多少？',
          sys: [[[1, 1, s], [-9, 9, D, sw + D]], [[1, 1, s], [9, -9, D, '(10x＋y)−(10y＋x)＝' + D], 'xorder'], [[1, 1, D], [-9, 9, s, sw + s], 'setup'], [[1, 1, s], [11, 11, D, '(10y＋x)＋(10x＋y)＝' + D], 'read']],
          chk: x + '＋' + y + '＝' + s + ' ✓，' + (10 * y + x) + '−' + (10 * x + y) + '＝' + D + ' ✓', tail: '原來的數是 <b>' + (10 * x + y) + '</b>。' });
      } },
      { k: 'wAge', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var y = H.ri(r, 8, 14), k = H.pick(r, [2, 3]), m = H.ri(r, 2, 12), x = k * (y + m) - m, S = x + y;
        if (x < 30 || x > 52 || x - y < 22) return null;
        return pairQ(i, { x: x, y: y, n: ['媽媽', '小芸'], u: ['歲', '歲'], set: '媽媽今年 x 歲、小芸今年 y 歲', v: { S: S, k: k, m: m },
          q: '媽媽和小芸今年的年齡加起來是 ' + S + ' 歲。再過 ' + m + ' 年，媽媽的年齡會是小芸的 ' + k + ' 倍。媽媽和小芸今年各幾歲？',
          sys: [[[1, 1, S], [1, -k, (k - 1) * m, 'x＋' + m + '＝' + k + '(y＋' + m + ')']], [[1, 1, S], [1, -k, k * m, 'x＝' + k + '(y＋' + m + ')'], 'setup'],
            [[1, 1, S], [k, -1, m - k * m, k + '(x＋' + m + ')＝y＋' + m], 'xorder'], [[1, 1, S], [1, -k, (1 - k) * m, 'x−' + m + '＝' + k + '(y−' + m + ')'], 'read']],
          chk: x + '＋' + y + '＝' + S + ' ✓；' + m + ' 年後媽媽 ' + (x + m) + ' 歲、小芸 ' + (y + m) + ' 歲，' + (y + m) + '×' + k + '＝' + (x + m) + ' ✓' });
      } },
      { k: 'wShare', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 6, 15), a = H.pick(r, [3, 4, 5]), b = a + H.ri(r, 1, 3), tot = (b - a) * x, m = H.ri(r, 1, tot - 1), k = tot - m, y = a * x + m;
        return pairQ(i, { x: x, y: y, n: ['同學', '糖果'], u: ['位', '顆'], set: '同學 x 位、糖果 y 顆', v: { a: a, b: b, m: m, k: k },
          q: '社團老師把一袋糖果分給同學：如果每人分 ' + a + ' 顆，會多出 ' + m + ' 顆；如果每人分 ' + b + ' 顆，會少 ' + k + ' 顆。社團有幾位同學？這袋糖果有幾顆？',
          sys: [[[-a, 1, m, 'y＝' + a + 'x＋' + m], [-b, 1, -k, 'y＝' + b + 'x−' + k]], [[-a, 1, -m, 'y＝' + a + 'x−' + m], [-b, 1, k, 'y＝' + b + 'x＋' + k], 'setup'],
            [[-b, 1, m, 'y＝' + b + 'x＋' + m], [-a, 1, -k, 'y＝' + a + 'x−' + k], 'setx']],
          chk: a + '×' + x + '＋' + m + '＝' + y + ' ✓，' + b + '×' + x + '−' + k + '＝' + y + ' ✓' });
      } },
      { k: 'wRect', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var y = H.ri(r, 5, 20), c = H.ri(r, 1, y - 1), x = 2 * y - c, P = 2 * (x + y), per = '2(x＋y)＝' + P;
        return pairQ(i, { x: x, y: y, n: ['長', '寬'], u: ['公尺', '公尺'], set: '長 x 公尺、寬 y 公尺', v: { P: P, c: c },
          q: '一塊長方形菜園的周長是 ' + P + ' 公尺，長比寬的 2 倍少 ' + c + ' 公尺。菜園的長和寬各是幾公尺？',
          sys: [[[2, 2, P, per], [1, -2, -c, 'x＝2y−' + c]], [[1, 1, P], [1, -2, -c, 'x＝2y−' + c], 'read'], [[2, 2, P, per], [1, -2, c, 'x＝2y＋' + c], 'setup'], [[2, 2, P, per], [-2, 1, -c, 'y＝2x−' + c], 'setx']],
          chk: '2×(' + x + '＋' + y + ')＝' + P + ' ✓，2×' + y + '−' + c + '＝' + x + ' ✓' });
      } },
      { k: 'wSave', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 30, 90) * 10, y = H.ri(r, 20, 90) * 10, T = x + y, D = 2 * x - y;
        if (D <= 0) return null;
        return pairQ(i, { x: x, y: y, n: ['哥哥', '妹妹'], u: ['元', '元'], set: '哥哥存了 x 元、妹妹存了 y 元', v: { T: T, D: D }, step: 10,
          q: '哥哥和妹妹的存款加起來是 ' + T + ' 元，哥哥存款的 2 倍比妹妹的存款多 ' + D + ' 元。兩人各存了多少元？',
          sys: [[[1, 1, T], [2, -1, D]], [[1, 1, T], [-1, 2, D], 'setx'], [[1, 1, T], [2, 1, D], 'setup'], [[1, 1, T], [1, -2, D], 'xorder']] });
      } },
      { k: 'wQuiz', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [2, 3, 4]), b = H.pick(r, [5, 6, 8]), sol = [], x;
        for (x = 5; x <= 35; x++) if ((100 - a * x) % b === 0 && (100 - a * x) / b >= 3) sol.push(x);
        if (!sol.length) return null;
        x = H.pick(r, sol);
        var y = (100 - a * x) / b, N = x + y;
        return pairQ(i, { x: x, y: y, n: ['選擇題', '填充題'], u: ['題', '題'], set: '選擇題 x 題、填充題 y 題', v: { a: a, b: b, n: N, T: 100 },
          q: '老師出了一份數學小考，共 ' + N + ' 題、滿分 100 分：選擇題每題 ' + a + ' 分、填充題每題 ' + b + ' 分。選擇題和填充題各有幾題？',
          sys: [[[1, 1, N], [a, b, 100]], [[1, 1, N], [b, a, 100], 'setx'], [[1, 1, 100], [a, b, N], 'setup']] });
      } },
      { k: 'wShip', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.pick(r, [60, 70, 80, 90, 100, 120]), y = H.pick(r, [10, 15, 20, 25, 30]), w1 = H.ri(r, 2, 5), w2 = H.ri(r, w1 + 2, 10), c1 = x + w1 * y, c2 = x + w2 * y;
        return pairQ(i, { x: x, y: y, n: ['基本費', '每公斤'], u: ['元', '元'], set: '每件基本費 x 元、每公斤 y 元', v: { w1: w1, w2: w2, c1: c1, c2: c2 },
          q: '快送宅配的運費是「每件基本費＋每公斤的費用」。寄一件 ' + w1 + ' 公斤的包裹要 ' + c1 + ' 元，寄一件 ' + w2 + ' 公斤的包裹要 ' + c2 + ' 元。基本費和每公斤的費用各是多少元？',
          sys: [[[1, w1, c1], [1, w2, c2]], [[w1, 1, c1], [w2, 1, c2], 'setx'], [[1, w1, c2], [1, w2, c1], 'setup'], [[w1, w1, c1], [w2, w2, c2], 'setup']] });
      } },
      // ---- d3 ----
      { k: 'wBoat', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var x = H.ri(r, 8, 20), y = H.ri(r, 1, 4), t1 = H.pick(r, [1, 2, 3]), t2 = H.ri(r, 2, 4), d1 = (x + y) * t1, d2 = (x - y) * t2;
        var ln = function (t, s, d) { return (t === 1 ? s : t + '(' + s + ')') + '＝' + d; };
        return pairQ(i, { x: x, y: y, n: ['船速', '水速'], u: ['公里/小時', '公里/小時'], set: '船在靜水中每小時 x 公里、水流每小時 y 公里；順流的速率是 x＋y、逆流是 x−y', v: { t1: t1, t2: t2, d1: d1, d2: d2 },
          ok: function (a, b) { return b > 0 && a > b; },
          q: '一艘遊河船在河上航行。順流而下 ' + d1 + ' 公里花了 ' + t1 + ' 小時，逆流而上 ' + d2 + ' 公里花了 ' + t2 + ' 小時（船速、水速都不變）。船在靜水中的速率和水流的速率，各是每小時幾公里？',
          sys: [[[t1, t1, d1, ln(t1, 'x＋y', d1)], [t2, -t2, d2, ln(t2, 'x−y', d2)]], [[t1, -t1, d1, ln(t1, 'x−y', d1)], [t2, t2, d2, ln(t2, 'x＋y', d2)], 'setup'],
            [[1, 1, d1], [1, -1, d2], 'unit'], [[t1, t1, d1, ln(t1, 'x＋y', d1)], [-t2, t2, d2, ln(t2, 'y−x', d2)], 'xorder']],
          chk: '順流 (' + x + '＋' + y + ')×' + t1 + '＝' + d1 + ' ✓，逆流 (' + x + '−' + y + ')×' + t2 + '＝' + d2 + ' ✓' });
      } },
      { k: 'wJuice', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var R2 = H.pick(r, [[[3, 1], [2, 3]], [[1, 2], [3, 1]], [[3, 2], [1, 4]]]), p1 = R2[0][0], q1 = R2[0][1], p2 = R2[1][0], q2 = R2[1][1];
        var x = H.ri(r, 4, 15), y = H.ri(r, 4, 15), A = p1 * x + p2 * y, O = q1 * x + q2 * y;
        return pairQ(i, { x: x, y: y, n: ['甲種', '乙種'], u: ['杯', '杯'], set: '甲種 x 杯、乙種 y 杯', v: { p1: p1, q1: q1, p2: p2, q2: q2, A: A, O: O },
          q: '飲料社調了甲、乙兩種果汁。甲種每杯用蘋果汁 ' + p1 + ' 份、柳橙汁 ' + q1 + ' 份；乙種每杯用蘋果汁 ' + p2 + ' 份、柳橙汁 ' + q2 + ' 份。調完後，蘋果汁一共用了 ' + A + ' 份、柳橙汁用了 ' + O + ' 份。甲、乙兩種果汁各調了幾杯？',
          sys: [[[p1, p2, A], [q1, q2, O]], [[p1, q1, A], [p2, q2, O], 'setx'], [[p1, p2, O], [q1, q2, A], 'setup'], [[1, 1, A], [1, 1, O], 'read']] });
      } },
      { k: 'wWalk', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var v1 = H.pick(r, [50, 60, 80]), v2 = H.pick(r, [250, 300, 400]), x = H.ri(r, 5, 20), y = H.ri(r, 3, 15), T = x + y, D = v1 * x + v2 * y;
        return pairQ(i, { x: x, y: y, n: ['走路', '搭公車'], u: ['分鐘', '分鐘'], set: '走路 x 分鐘、搭公車 y 分鐘', v: { v1: v1, v2: v2, T: T, D: D },
          q: '小安從家裡到學校共 ' + D + ' 公尺，花了 ' + T + ' 分鐘：先走路到公車站，再搭公車到學校。走路每分鐘 ' + v1 + ' 公尺、公車每分鐘 ' + v2 + ' 公尺（不算等車的時間）。小安走路和搭公車各花了幾分鐘？',
          sys: [[[1, 1, T], [v1, v2, D]], [[1, 1, T], [v2, v1, D], 'setx'], [[1, 1, D], [v1, v2, T], 'setup'], [[1, -1, T], [v1, v2, D], 'read']] });
      } },
      { k: 'wMove', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var m = H.ri(r, 1, 4), k = H.ri(r, 2, 7), x = 4 * m + 3 * k, y = 2 * m + 3 * k, e2 = 'x＋' + k + '＝2(y−' + k + ')', e1 = 'x−' + m + '＝y＋' + m;
        return pairQ(i, { x: x, y: y, n: ['高音部', '低音部'], u: ['人', '人'], set: '高音部原來 x 人、低音部原來 y 人', v: { m: m, k: k },
          q: '合唱團分成高音部和低音部。如果高音部調 ' + m + ' 人到低音部，兩部的人數就一樣多；如果改成低音部調 ' + k + ' 人到高音部，高音部的人數就是低音部的 2 倍。高音部和低音部原來各有幾人？',
          sys: [[[1, -1, 2 * m, e1], [1, -2, -3 * k, e2]], [[1, -1, m, 'x−y＝' + m], [1, -2, -3 * k, e2], 'read'], [[1, -1, 2 * m, e1], [2, -1, -3 * k, '2(x＋' + k + ')＝y−' + k], 'xorder'],
            [[1, -1, 2 * m, e1], [1, -2, -2 * k, 'x＋' + k + '＝2y−' + k], 'distr']],
          chk: '調 ' + m + ' 人後 ' + (x - m) + '＝' + (y + m) + ' ✓；調 ' + k + ' 人後 ' + (x + k) + '＝2×' + (y - k) + ' ✓' });
      } }
    ],
    lit: [{
      id: 'g7b3-L1',
      ctx: { cap: '園遊會攤位', text: '七年五班在園遊會賣珍珠奶茶（一杯 35 元）和烤香腸（一支 25 元）。下午賣出的烤香腸支數，剛好是珍珠奶茶杯數的 2 倍。收入紀錄如下：',
        table: [['時段', '兩種合計賣出（份）', '收入（元）'], ['上午', '60', '1760'], ['下午', '？', '2125']], src: '數字是虛構的情境。' },
      qs: [
        { q: '設上午賣出珍珠奶茶 x 杯、烤香腸 y 支，哪一組聯立方程式是對的？', t: 'mc', d: 1,
          opts: ['x＋y＝60，35x＋25y＝1760', 'x＋y＝60，25x＋35y＝1760', 'x＋y＝1760，35x＋25y＝60', 'x−y＝60，35x＋25y＝1760'],
          ov: ['ok', 'swap', 'tot', 'diff'], a: 0, oe: [null, 'setx', 'setup', 'read'],
          why: '杯數＋支數＝60 份；奶茶的錢 35x＋香腸的錢 25y＝1760 元。', v: {} },
        { q: '上午賣出的珍珠奶茶和烤香腸各是多少？', t: 'nums', d: 2, labels: ['杯（珍珠奶茶）', '支（烤香腸）'], a: [H.R(26), H.R(34)],
          err: [[H.tup(34, 26), '寫反了：先寫珍珠奶茶。', 'setx']],
          why: 'y＝60−x 代入：35x＋25(60−x)＝1760，10x＋1500＝1760，x＝26，y＝34。驗算：35×26＋25×34＝910＋850＝1760 ✓。', v: { n: 60, T: 1760 } },
        { q: '這一整天，珍珠奶茶一共賣出幾杯？', t: 'num', d: 3, a: H.R(51), suf: '杯',
          err: [[25, '這只是下午的杯數，還要加上上午的 26 杯。', 'read'], [75, '75 是下午兩種合計的份數。', 'setx']],
          why: '下午設奶茶 z 杯、香腸 2z 支：35z＋25×2z＝85z＝2125，z＝25。整天奶茶 26＋25＝51 杯。', v: { T2: 2125 } }
      ]
    }, {
      id: 'g7b3-L2',
      ctx: { cap: '校外教學包車', text: '七年級校外教學要包遊覽車，車行的價目如下。最後決定租大車和小車共 7 輛，學生和老師共 235 人，剛好坐滿。',
        table: [['車型', '座位數', '一天租金（元）'], ['大車', '40', '11000'], ['小車', '25', '7500']], src: '數字是虛構的情境。' },
      qs: [
        { q: '設大車租 x 輛、小車租 y 輛，哪一組聯立方程式是對的？', t: 'mc', d: 1,
          opts: ['x＋y＝7，40x＋25y＝235', 'x＋y＝7，25x＋40y＝235', 'x＋y＝235，40x＋25y＝7', 'x＋y＝7，11000x＋7500y＝235'],
          ov: ['ok', 'swap', 'tot', 'fee'], a: 0, oe: [null, 'setx', 'setup', 'read'],
          why: '車子共 7 輛：x＋y＝7；坐的人數：大車 40x 人＋小車 25y 人＝235 人。租金跟人數無關。', v: {} },
        { q: '大車和小車各租了幾輛？', t: 'nums', d: 2, labels: ['輛（大車）', '輛（小車）'], a: [H.R(4), H.R(3)],
          err: [[H.tup(3, 4), '寫反了：先寫大車。', 'setx']],
          why: 'y＝7−x 代入：40x＋25(7−x)＝235，15x＝60，x＝4，y＝3。驗算：40×4＋25×3＝235 ✓。', v: { n: 7, T: 235 } },
        { q: '如果改成只租大車（235 人都要坐得下），租金會比原來的方案少多少元？', t: 'num', d: 3, a: H.R(500), suf: '元',
          err: [[11500, '只租 5 輛大車只能坐 200 人，坐不下，至少要 6 輛。', 'unreal']],
          why: '原方案：4×11000＋3×7500＝44000＋22500＝66500 元。只租大車：235÷40＝5.875，要 6 輛，6×11000＝66000 元。少 66500−66000＝500 元。', v: {} }
      ]
    }]
  });

  // =================== g7b4 2-1 直角坐標平面：模板 3 個、4 題 ===================
  MG.more('g7b4', {
    gens: [
      // 教室座位
      { k: 'wSeat', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.ri(r, 2, 5), b = H.ri(r, 2, 6), m = H.ri(r, 1, 3), n = H.ri(r, 1, 3), back = i === 0, x = back ? a + m : a - m, y = back ? b + n : b - n;
        if (x < 1 || y < 1 || x === y || m === n) return null;
        return H.Q('教室的座位用數對 (第幾行, 第幾排) 表示：行從左邊數起、排從講台那一邊數起。小宇坐在 (' + a + ', ' + b + ')。小芳的位子是從小宇往' + (back ? '右' : '左') + '數第 ' + m + ' 個、再往' + (back ? '後' : '前') + ' ' + n + ' 排。小芳的座位用數對要怎麼寫？',
          '往' + (back ? '右' : '左') + '改的是「行」：' + a + (back ? '＋' : '−') + m + '＝' + x + '；往' + (back ? '後' : '前') + '改的是「排」：' + b + (back ? '＋' : '−') + n + '＝' + y + '。所以是 <b>(' + x + ', ' + y + ')</b>。',
          H.nums([x, y], ['行', '排'], { form: 'pt', err: a === b   // a＝b 時兩種錯法算出同一組，合成一句
            ? [[H.tup(y, x), '先寫第幾行、再寫第幾排；左右移動改的是「行」、前後移動改的是「排」。', 'xyswp']]
            : [[H.tup(y, x), '先寫第幾行、再寫第幾排。', 'xyswp'], [H.tup(back ? a + n : a - n, back ? b + m : b - m), '左右移動改的是「行」、前後移動改的是「排」。', 'read']] }), { a: a, b: b, m: m, n: n, back: back });
      } },
      // 社區地圖
      { k: 'wMap', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var p = H.ri(r, 1, 4), q = H.ri(r, 1, 4), w = H.ri(r, p + 1, 8), s = H.ri(r, q + 1, 7), x = p - w, y = q - s;
        if (x === y) return null;
        return H.Q('社區地圖以學校為原點，向東是 x 軸的正向、向北是 y 軸的正向，一格代表 100 公尺。公園在 (' + p + ', ' + q + ')。小明從公園先往西走 ' + w * 100 + ' 公尺，再往南走 ' + s * 100 + ' 公尺，到了圖書館。圖書館的坐標是多少？',
          '往西 ' + w * 100 + ' 公尺＝往負方向 ' + w + ' 格：' + p + '−' + w + '＝' + F(x) + '；往南 ' + s * 100 + ' 公尺＝往負方向 ' + s + ' 格：' + q + '−' + s + '＝' + F(y) + '。圖書館在 <b>(' + F(x) + ', ' + F(y) + ')</b>。',
          H.nums([x, y], ['x', 'y'], { form: 'pt', neg: true, err: [[H.tup(y, x), '先橫後直：先寫 x。', 'xyswp'], [H.tup(p + w, q + s), '往西、往南是負方向，要用減的。', 'sgnrel'], [H.tup(p - w * 100, q - s * 100), '一格是 100 公尺，要先換成格數。', 'unit']] }), { p: p, q: q, w: w, s: s });
      } },
      // 藏寶圖：三角形面積
      { k: 'wTreasure', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var x1 = H.ri(r, -6, 0), x2 = H.ri(r, 1, 6), y0 = H.ri(r, -5, 5), xc = H.ri(r, -6, 6), yc = H.ri(r, -6, 6), h = Math.abs(yc - y0), bs = x2 - x1;
        if (h < 2 || !yc) return null;
        var area = H.R(bs * h, 2), pt = function (a, b) { return '(' + F(a) + ', ' + F(b) + ')'; };
        var err = [[bs * h, '三角形面積是底×高÷2，別忘了除以 2。', 'calc'], [H.R(bs * Math.abs(yc), 2), '高是 C 到直線 AB 的距離，不是 C 到 x 軸的距離。', 'dstln']].filter(function (e) { return !H.eq(e[0], area); });
        return H.Q('一張藏寶圖畫在坐標平面上，一格邊長 1 單位。三塊大石頭在 A' + pt(x1, y0) + '、B' + pt(x2, y0) + '、C' + pt(xc, yc) + '，寶藏埋在三塊石頭圍成的三角形裡。這個三角形的面積是幾平方單位？',
          'A、B 的 y 坐標都是 ' + F(y0) + '，AB 是水平線段：底＝' + x2 + '−' + (x1 < 0 ? '(' + F(x1) + ')' : x1) + '＝' + bs + '；高＝C 到直線 y＝' + F(y0) + ' 的距離＝|' + F(yc) + '−' + (y0 < 0 ? '(' + F(y0) + ')' : y0) + '|＝' + h + '。面積＝' + bs + '×' + h + '÷2＝<b>' + F(area, 'dec') + '</b> 平方單位。',
          H.num(area, { suf: '平方單位', err: err }), { x1: x1, x2: x2, y0: y0, xc: xc, yc: yc });
      } }
    ],
    lit: [{
      id: 'g7b4-L1',
      ctx: { cap: '社區地圖', text: '社區地圖以學校為原點，向東是 x 軸正向、向北是 y 軸正向，一格代表 100 公尺。幾個地點的坐標如下：',
        table: [['地點', '學校', '公園', '圖書館', '超市', '捷運站'], ['坐標', '(0, 0)', '(−4, 3)', '(5, 3)', '(5, −2)', '(−4, −2)']], src: '地點和坐標是虛構的。' },
      qs: [
        { q: '公園在坐標平面的第幾象限？', t: 'mc', d: 1, opts: ['第二象限', '第一象限', '第三象限', '第四象限'], ov: [2, 1, 3, 4], a: 0, oe: [null, 'quad', 'quad', 'quad'],
          why: '公園 (−4, 3)：x 是負的（在 y 軸左邊）、y 是正的（在 x 軸上面），左上是第二象限。', v: { p: [-4, 3] } },
        { q: '從公園沿著東西向的路直直走到圖書館，要走幾公尺？', t: 'num', d: 2, a: H.R(900), suf: '公尺',
          err: [[9, '9 是格數，一格是 100 公尺。', 'unit'], [100, '距離是 5−(−4)＝9 格，不是 5−4。', 'dstln']],
          why: '公園和圖書館的 y 坐標都是 3，是水平距離：5−(−4)＝9 格，9×100＝900 公尺。', v: { a: [-4, 3], b: [5, 3] } },
        { q: '公園、圖書館、超市三個地點圍成的三角形區域，面積是幾平方單位？（一格的邊長算 1 單位）', t: 'num', d: 3, a: H.R(45, 2), suf: '平方單位',
          err: [[45, '三角形面積要除以 2。', 'calc'], [9, '高是超市到「公園—圖書館」這條線的距離 3−(−2)＝5，不是到 x 軸的 2。', 'dstln']],
          why: '公園 (−4, 3)、圖書館 (5, 3) 在同一條水平線上，底＝9；超市 (5, −2) 在圖書館正下方，高＝3−(−2)＝5。面積＝9×5÷2＝22.5 平方單位。', v: { pts: [[-4, 3], [5, 3], [5, -2]] } }
      ]
    }]
  });

  // =================== g7b5 2-2 二元一次方程式的圖形：模板 4 個、6 題（不用「函數」字眼）===================
  MG.more('g7b5', {
    gens: [
      // 兩種方案總價相同
      { k: 'wPlan', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [30, 40, 50, 60]), d = H.pick(r, [10, 20, 30, 40]), b = a + d, x = H.ri(r, 4, 15), A = d * x, c = b * x, nm = ['游泳池', '健身房'][i];
        return H.Q('社區' + nm + '有兩種收費方案：甲方案先繳入會費 ' + A + ' 元，之後每次 ' + a + ' 元；乙方案不用入會費，每次 ' + b + ' 元。去幾次的時候，兩種方案的總費用一樣？那時候總費用是多少元？',
          '設去 x 次、總費用 y 元：甲方案 y＝' + a + 'x＋' + A + '，乙方案 y＝' + b + 'x。一樣貴就是兩條直線的交點：' + a + 'x＋' + A + '＝' + b + 'x，' + d + 'x＝' + A + '，x＝' + x + '；y＝' + b + '×' + x + '＝' + c + '。所以是 <b>' + x + ' 次、' + c + ' 元</b>。',
          H.nums([x, c], ['次', '元'], { err: [[H.tup(c, x), '先寫次數、再寫總費用。', 'xyswp'], [H.tup(x, a * x), '甲方案的總費用要把入會費算進去。', 'read']] }), { a: a, b: b, A: A });
      } },
      // 兩人存錢一樣多
      { k: 'wSave', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var a = H.pick(r, [50, 100, 150]), d = H.pick(r, [50, 100]), b = a + d, x = H.ri(r, 3, 12), B = H.ri(r, 2, 10) * 100, A = B + d * x, who = [['姊姊', '弟弟'], ['哥哥', '妹妹']][i];
        var err = [[H.R(A - B, a + b), '後面的人追上來，靠的是每週「多存的錢」：' + b + '−' + a + '＝' + d + ' 元。', 'setup'], [H.R(A + B, d), '兩人的差距是 ' + A + '−' + B + '，不是相加。', 'setup']].filter(function (e) { return !H.eq(e[0], x); });
        return H.Q(who[0] + '現在存了 ' + A + ' 元，以後每週存 ' + a + ' 元；' + who[1] + '現在存了 ' + B + ' 元，以後每週存 ' + b + ' 元。幾週後兩人存的錢一樣多？',
          '設 x 週後一樣多：兩人的錢分別是 y＝' + a + 'x＋' + A + ' 和 y＝' + b + 'x＋' + B + '，兩條直線的交點就是答案。' + a + 'x＋' + A + '＝' + b + 'x＋' + B + '，' + d + 'x＝' + (A - B) + '，x＝<b>' + x + '</b>。',
          H.num(x, { suf: '週', err: err }), { a: a, b: b, A: A, B: B });
      } },
      // 兩支蠟燭一樣長
      { k: 'wCandle', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var s1 = H.ri(r, 3, 6), s2 = H.ri(r, 1, s1 - 1), t = H.ri(r, 2, 6), L2 = H.ri(r, 12, 30), L1 = L2 + (s1 - s2) * t, ans = L1 - s1 * t;
        if (ans < 2) return null;
        var err = [[t, '' + t + ' 是經過的小時數，題目問的是剩下的長度。', 'setx'], [L1 - L2, '這是一開始兩支蠟燭差的長度。', 'calc'], [L2, '乙蠟燭也一直在燒，要扣掉燒掉的長度。', 'calc']].filter(function (e) { return e[0] !== ans; });
        return H.Q('兩支蠟燭同時點燃：甲蠟燭長 ' + L1 + ' 公分，每小時燒掉 ' + s1 + ' 公分；乙蠟燭長 ' + L2 + ' 公分，每小時燒掉 ' + s2 + ' 公分。燒到某個時候兩支會一樣長，那時候每支剩幾公分？',
          '設點燃 x 小時後長 y 公分：甲 y＝' + L1 + term(-s1, 'x') + '、乙 y＝' + L2 + term(-s2, 'x') + '。兩條直線的交點：' + L1 + term(-s1, 'x') + '＝' + L2 + term(-s2, 'x') + '，' + term(s1 - s2, 'x', true) + '＝' + (L1 - L2) + (s1 - s2 === 1 ? '' : '，x＝' + t) + '；y＝' + L1 + '−' + s1 + '×' + t + '＝<b>' + ans + '</b> 公分。',
          H.num(ans, { suf: '公分', err: err }), { L1: L1, s1: s1, L2: L2, s2: s2 });
      } },
      // 步行與騎車相遇
      { k: 'wMeet', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var v1 = H.pick(r, [50, 60, 70, 80]), v2 = H.pick(r, [150, 200, 250, 300]), t = H.ri(r, 4, 12), D = (v1 + v2) * t, y = v1 * t;
        return H.Q('小安家和圖書館相距 ' + D + ' 公尺。小安從家走向圖書館，每分鐘走 ' + v1 + ' 公尺；同時哥哥從圖書館騎腳踏車回家，每分鐘騎 ' + v2 + ' 公尺。設出發 x 分鐘後離小安家 y 公尺：小安是 y＝' + v1 + 'x，哥哥是 y＝' + D + '−' + v2 + 'x。這兩條直線的交點坐標是多少？',
          '兩人相遇時離家一樣遠：' + v1 + 'x＝' + D + '−' + v2 + 'x，' + (v1 + v2) + 'x＝' + D + '，x＝' + t + '；y＝' + v1 + '×' + t + '＝' + y + '。交點 <b>(' + t + ', ' + y + ')</b>：出發 ' + t + ' 分鐘後，在離家 ' + y + ' 公尺的地方相遇。',
          H.nums([t, y], ['x', 'y'], { form: 'pt', err: [[H.tup(y, t), '先橫後直：先寫 x（分鐘）。', 'xyswp'], [H.tup(t, v2 * t), '交點的 y 是離小安家的距離，要用小安走的路程。', 'read']] }), { v1: v1, v2: v2, D: D });
      } }
    ],
    lit: [{
      id: 'g7b5-L1',
      ctx: { cap: '租腳踏車', text: '河濱步道旁有兩家腳踏車出租店：甲店先收基本費 40 元，每騎 1 小時再加 20 元；乙店不收基本費，每小時 30 元。',
        table: [['騎乘時數（小時）', '1', '2', '3', '4', '5', '6'], ['甲店租金（元）', '60', '80', '100', '120', '140', '160'], ['乙店租金（元）', '30', '60', '90', '120', '150', '180']], src: '數字是虛構的情境。' },
      qs: [
        { q: '騎幾小時的時候，兩家店的租金一樣？', t: 'mc', d: 1, opts: ['4 小時', '2 小時', '6 小時', '3 小時'], ov: [4, 2, 6, 3], a: 0, oe: [null, 'chart', 'chart', 'calc'],
          why: '看表格同一欄：4 小時的時候，甲店、乙店都是 120 元。', v: { A: [20, 40], B: [30, 0] } },
        { q: '把兩家店的租金畫成直線：甲店 y＝20x＋40、乙店 y＝30x（x 是時數、y 是租金）。兩條直線的交點坐標是多少？', t: 'nums', d: 2, form: 'pt', labels: ['x', 'y'], a: [H.R(4), H.R(120)],
          err: [[H.tup(120, 4), '先橫後直：先寫 x（時數）。', 'xyswp']],
          why: '20x＋40＝30x，10x＝40，x＝4；y＝30×4＝120。交點 (4, 120)，就是表格裡兩店一樣貴的那一欄。', v: { A: [20, 40], B: [30, 0] } },
        { q: '小安要騎 7 小時，選哪一家比較省？省多少元？', t: 'mc', d: 3, opts: ['甲店，省 30 元', '乙店，省 30 元', '甲店，省 10 元', '兩家一樣貴'], ov: ['A30', 'B30', 'A10', 'eq'], a: 0, oe: [null, 'read', 'calc', 'ongr'],
          why: '7 小時：甲店 20×7＋40＝180 元、乙店 30×7＝210 元，甲店省 30 元。超過 4 小時以後，甲店的直線在乙店的下面。', v: { A: [20, 40], B: [30, 0], h: 7 } }
      ]
    }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
