/* 國一 七上 3-3 一元一次方程式的應用（A-7-2、A-7-3）—— C3 章節包（2026-12-03；規格 docs/G7_MATH_SPEC.md §5-11、§6；格式 math/grade/G7_FORMAT.md）
   程式題 10（數字問題、連續整數；d1 4／d2 4／d3 2）＋理解關卡 2（關 5 從故事到方程式）。
   模板應用題 20 個（40 題，d1 16／d2 16／d3 8）、素養題組 2 組歸應用題作者 A2（g7w-a2.js）；合起來 50 題 d1:d2:d3＝20:20:10。
   驗算：test/mg-verify/g7a11.js（從 −100 一個一個試、把選項的方程式代數字比）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  function tm(c, v, first) {
    c = H.R(c); var neg = c[0] < 0, ab = H.R(Math.abs(c[0]), c[1]), body = v && H.eq(ab, 1) ? v : F(ab) + v;
    return first ? (neg ? '−' : '') + body : (neg ? ' − ' : ' ＋ ') + body;
  }
  function lin(a, b) { var s = ''; [[a, 'x'], [b, '']].forEach(function (t) { if (!H.eq(t[0], 0)) s += tm(t[0], t[1], !s); }); return s || '0'; }
  var drop = function (es, ans) { return es.filter(function (e) { return !H.eq(e[0], ans); }); };
  // 「某數的 a 倍減 b 等於它的 c 倍加 d」的文字（c＝0 → 等於 d）
  var say = function (a, b, c, d) { return '某數的 ' + a + ' 倍' + (b < 0 ? '加 ' + (-b) : '減 ' + b) + '，' + (c ? '等於它的 ' + c + ' 倍' + (d < 0 ? '減 ' + (-d) : '加 ' + d) : '等於 ' + d); };
  // 連續 n 個整數（step＝1 連續整數、2 連續奇數／偶數），設中間的數是 x：(x − 2) ＋ (x − 1) ＋ x ＋ …
  var midSum = function (n, step, off) { var h = (n - 1) / 2, out = []; for (var j = -h; j <= h; j++) { var c = j * step + (off || 0); out.push(c ? '(' + lin(1, c) + ')' : 'x'); } return out.join(' ＋ '); };

  MG.unit({
    id: 'g7a11', pending: '待課本核對', e0: 'setup',
    cards: [
      { t: '讀題：圈出「問什麼」，再把每一個數量關係（多、少、倍、共）一句一句拆開。',
        ex: '「姊姊的錢是妹妹的 3 倍多 20 元，兩人共 260 元，妹妹有幾元？」→ 問的是<b>妹妹</b>；關係：姊姊＝妹妹×3＋20、姊姊＋妹妹＝260。',
        why: '先知道問什麼，最後才知道要回答誰；關係拆開來，列式就不會漏條件。' },
      { t: '設 x：通常設「問的量」，或設最小、最基本的那個量，其他的量用 x 表示。',
        ex: '設妹妹有 x 元，姊姊就是 <b>3x ＋ 20</b> 元。',
        why: '寫清楚「x 是什麼」，最後才不會解出 x 卻答錯人。' },
      { t: '列式：找一個「一樣多」的關係，等號兩邊各寫一種說法。可以先畫線段圖。',
        ex: '兩人共 260 元：<b>x ＋ (3x ＋ 20) ＝ 260</b> → 4x ＋ 20 ＝ 260 → 4x ＝ 240 → x ＝ 60。',
        why: '線段圖：妹妹一段 x，姊姊三段 x 再多 20，全部接起來是 260。' },
      { t: '驗算與作答：代回題目檢查，答案要合理（人數是正整數、錢不會是負的），再寫上單位。',
        ex: '妹妹 60 元，姊姊 3×60 ＋ 20 ＝ 200 元，共 260 元 ✓。答：妹妹有 <b>60 元</b>。',
        why: '解出「7.5 人」或「−3 本」，表示列式錯了，要回頭檢查。' }
    ],
    // 學頁：關 5 🎞️ R 線段圖列式（g7-ui.js，U 包畫）
    learn: [{ steps: 'R' }],
    gens: [
      // ---------- d1 ----------
      // 某數的 a 倍減 b 等於 c（填答）
      { k: 'times', d: 1, n: 2, f: function (r, H) {
        var s = H.ri(r, 3, 30), a = H.ri(r, 2, 9), b = H.ri(r, 1, 20), c = a * s - b; if (c <= 0) return null;
        return H.Q(say(a, b, 0, c) + '。某數是多少？', '設某數是 x：' + lin(a, -b) + ' ＝ ' + c + ' → ' + a + 'x ＝ ' + (c + b) + ' → x ＝ <b>' + s + '</b>。驗算：' + a + '×' + s + ' − ' + b + ' ＝ ' + c + ' ✓。',
          H.num(s, { err: drop([[H.div(c - b, a), '「減 ' + b + '」移到右邊要變成加 ' + b + '。', 'eqmov'], [c + b, '還要除以 ' + a + '：x 是 ' + a + ' 倍之前的數。', 'eqdiv']], s) }), { a: a, b: b, c: 0, d: c });
      } },
      // 選列式
      { k: 'pick', d: 1, n: 2, f: function (r, H) {
        var a = H.ri(r, 3, 9), c = H.ri(r, 2, a - 1), b = H.ri(r, 1, 15), d = H.ri(r, 1, 15);
        var ok = lin(a, -b) + ' ＝ ' + lin(c, d);
        return H.Q('「' + say(a, b, c, d) + '」。設某數是 x，列出的方程式是哪一個？', a + ' 倍減 ' + b + '：' + lin(a, -b) + '；它的 ' + c + ' 倍加 ' + d + '：' + lin(c, d) + '。兩個一樣大：<b>' + ok + '</b>。',
          H.mce(ok, [[b + ' − ' + a + 'x ＝ ' + lin(c, d), 'xorder'], [a + '(x − ' + b + ') ＝ ' + c + '(x ＋ ' + d + ')', 'setup'], [lin(a, b) + ' ＝ ' + lin(c, -d), 'setup']]), { a: a, b: b, c: c, d: d });
      } },
      // ---------- d2 ----------
      // 兩邊都有某數（填答）
      { k: 'both', d: 2, n: 2, f: function (r, H) {
        var s = H.ri(r, 3, 40), c = H.ri(r, 2, 6), a = c + H.ri(r, 1, 4), b = H.ri(r, 1, 20), d = (a - c) * s - b; if (d <= 0 || d > 60) return null;
        return H.Q(say(a, b, c, d) + '。某數是多少？', '設某數是 x：' + lin(a, -b) + ' ＝ ' + lin(c, d) + ' → ' + tm(a, 'x', true) + tm(-c, 'x') + ' ＝ ' + d + ' ＋ ' + b + ' → ' + (a - c === 1 ? '' : tm(a - c, 'x', true) + ' ＝ ' + (d + b) + ' → ') + 'x ＝ <b>' + s + '</b>。驗算：左邊 ' + (a * s - b) + '，右邊 ' + (c * s + d) + ' ✓。',
          H.num(s, { err: drop([[H.div(d - b, a - c), '「減 ' + b + '」移到右邊要變成加 ' + b + '。', 'eqmov'], [H.div(d + b, a + c), tm(c, 'x', true) + ' 移到左邊要變成減。', 'eqmov']], s) }), { a: a, b: b, c: c, d: d });
      } },
      // 連續整數：設中間的數，選列式
      { k: 'mid', d: 2, n: 2, f: function (r, H, i) {
        var n = i ? 5 : 3, m = H.ri(r, 5, 40), S = n * m;
        var ok = midSum(n, 1) + ' ＝ ' + S;
        return H.Q('連續 ' + n + ' 個整數的和是 ' + S + '。設<b>中間</b>的數是 x，列出的方程式是哪一個？', '中間是 x，前後各差 1：' + midSum(n, 1) + '，加起來 ＝ ' + S + '，所以是 <b>' + ok + '</b>（解出 x ＝ ' + m + '）。',
          H.mce(ok, [[midSum(n, 1, (n - 1) / 2) + ' ＝ ' + S, 'setx'], [midSum(n, 1, (n + 1) / 2) + ' ＝ ' + S, 'setx'], [midSum(n, 1, -(n - 1) / 2) + ' ＝ ' + S, 'setx']]), { n: n, S: S, step: 1 });
      } },
      // ---------- d3 ----------
      // 連續奇數（或偶數）的和，問最大的（填答）
      { k: 'cons', d: 3, n: 1, f: function (r, H) {
        var odd = r() < 0.5, lo = 2 * H.ri(r, 4, 30) + (odd ? 1 : 0), S = lo + (lo + 2) + (lo + 4), big = lo + 4, kind = odd ? '奇數' : '偶數';
        return H.Q('三個連續' + kind + '的和是 ' + S + '，其中最大的數是多少？', '設中間的數是 x：(x − 2) ＋ x ＋ (x ＋ 2) ＝ ' + S + ' → 3x ＝ ' + S + ' → x ＝ ' + (lo + 2) + '。三個數是 ' + lo + '、' + (lo + 2) + '、' + big + '，最大的是 <b>' + big + '</b>。',
          H.num(big, { err: [[lo + 2, '這是中間的數（你設的 x），題目問最大的。', 'setx'], [lo, '這是最小的數，題目問最大的。', 'setx'], [lo + 3, '連續' + kind + '相差 2，不是 1。', 'setup']] }), { S: S, odd: odd });
      } },
      // 解出 x 之後，回答題目問的量（選擇）
      { k: 'ask', d: 3, n: 1, f: function (r, H) {
        var m = H.ri(r, 6, 30), k = H.ri(r, 2, 4), p = H.ri(r, 1, 9), big = k * m + p, S = m + big;
        return H.Q('甲數比乙數的 ' + k + ' 倍多 ' + p + '，兩數的和是 ' + S + '。小明設乙數是 x，列出 x ＋ (' + lin(k, p) + ') ＝ ' + S + '，解出 x ＝ ' + m + '。題目問「甲數是多少」，答案是多少？',
          'x 是乙數（' + m + '），題目問的是甲數：' + k + '×' + m + ' ＋ ' + p + ' ＝ <b>' + big + '</b>。驗算：' + m + ' ＋ ' + big + ' ＝ ' + S + ' ✓。',
          H.mce(big, [[m, 'setx'], [k * m, 'read'], [m + p, 'calc']]), { k: k, p: p, S: S });
      } }
    ],
    // 理解關卡（§6-2 關 5）：kind 見 g7a9
    checks: [
      { gate: 5, kind: 'setx', q: '姊姊的錢是妹妹的 3 倍多 20 元，兩人共 260 元。設妹妹有 x 元，下面哪一個方程式和線段圖一樣？', t: 'mc',
        svg: H.bars([{ name: '妹妹', segs: [[60, 'x', 'q']] }, { name: '姊姊', segs: [[60, 'x', 'q'], [60, 'x', 'q'], [60, 'x', 'q'], [20, '20', '']] }]),
        opts: ['x ＋ 3x ＋ 20 ＝ 260', '3x ＋ 20 ＝ 260', 'x ＋ 3(x ＋ 20) ＝ 260', 'x ＋ 3x − 20 ＝ 260'], ov: ['x ＋ 3x ＋ 20 ＝ 260', '3x ＋ 20 ＝ 260', 'x ＋ 3(x ＋ 20) ＝ 260', 'x ＋ 3x − 20 ＝ 260'], a: 0, oe: [null, 'setup', 'setup', 'xorder'],
        why: '妹妹一段 x；姊姊三段 x 再多 20，是 3x ＋ 20。兩人「共」260 元：x ＋ 3x ＋ 20 ＝ 260。', v: { k: 3, p: 20, S: 260 } },
      { gate: 5, kind: 'setx', q: '接上題：x ＋ 3x ＋ 20 ＝ 260，解出 x ＝ 60（x 是妹妹的錢）。題目如果問「姊姊有多少元」，答案是多少？', t: 'num', a: H.R(200), suf: '元',
        why: 'x ＝ 60 是妹妹的錢；姊姊是 3×60 ＋ 20 ＝ 200 元。驗算：60 ＋ 200 ＝ 260 ✓。', err: [[60, '60 是妹妹（你設的 x），題目問的是姊姊。', 'setx'], [180, '姊姊是 3 倍「多 20」元。', 'read']], v: { k: 3, p: 20, x: 60 } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
