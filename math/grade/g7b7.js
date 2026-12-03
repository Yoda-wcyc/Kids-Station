/* 國一 七下 3-2 正比與反比（N-7-9）—— C6 章節包（規格 _deploy/kids-member/docs/G7_MATH_SPEC.md §5-18；格式 math/grade/G7_FORMAT.md）
   程式題 30（d1 15／d2 9／d3 6；作者包 A4 另掛 20 題模板，d1 才不會掉到 30% 以下）。重點與題目全部原創；驗算 test/mg-verify/g7b7.js。
   學頁掛 U 包的 🧩 proptable 表格互動（改 x 看 y 與 y÷x、x×y；正比／反比在卡片內切換；E 包 12-03 接上）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var PRO = '成正比', INV = '成反比', NONE = '都不是', BOTH = '既成正比也成反比';
  var tbl = function (xs, ys) { return '<br><b>x</b>：' + xs.join('、') + '<br><b>y</b>：' + ys.join('、'); };
  // 情境判斷（生活情境，數字由程式給）：[文字, 關係]
  var CTX = [
    [function (r) { return '一台印表機每分鐘印 ' + H.ri(r, 12, 40) + ' 張紙，印出的張數 y 與時間 x（分鐘）'; }, PRO],
    [function (r) { return '一條長 ' + H.pick(r, [120, 180, 240, 360]) + ' 公分的緞帶平分成幾段，段數 x 與每段的長度 y 公分'; }, INV],
    [function (r) { return '小安原本有 ' + H.ri(r, 2, 9) * 50 + ' 元，之後每天存 ' + H.ri(r, 2, 9) * 10 + ' 元，存款總額 y 元與天數 x'; }, NONE],
    [function (r) { return '面積 ' + H.pick(r, [24, 36, 48, 60, 72]) + ' 平方公分的長方形，長 x 公分與寬 y 公分'; }, INV],
    [function (r) { return '汽車以每小時 ' + H.ri(r, 4, 9) * 10 + ' 公里的速率等速行駛，行駛時間 x 小時與距離 y 公里'; }, PRO],
    [function (r) { return '一桶 ' + H.ri(r, 3, 9) * 10 + ' 公升的水，每天用掉 ' + H.ri(r, 2, 5) + ' 公升，用掉的天數 x 與剩下的水量 y 公升'; }, NONE],
    [function (r) { return H.pick(r, [48, 60, 72, 96]) + ' 顆糖平分給幾位小朋友，人數 x 與每人分到的顆數 y'; }, INV],
    [function (r) { return '正方形的邊長 x 公分與面積 y 平方公分'; }, NONE],
    [function (r) { return '每枝筆 ' + H.ri(r, 8, 35) + ' 元，買的枝數 x 與總價 y 元'; }, PRO],
    [function (r) { return '從家裡到學校 ' + H.ri(r, 6, 18) * 100 + ' 公尺，走路的速率每分鐘 x 公尺與走到學校所需的時間 y 分鐘'; }, INV],
    [function (r) { return '小華今年 ' + H.ri(r, 9, 14) + ' 歲，哥哥比他大 ' + H.ri(r, 2, 6) + ' 歲，小華的年齡 x 與哥哥的年齡 y'; }, NONE],
    [function (r) { return '正方形的邊長 x 公分與周長 y 公分'; }, PRO]
  ];
  var EQ = { kx: function (k) { return 'y ＝ ' + k + 'x'; }, dv: function (k) { return '[[y/x]] ＝ ' + k; }, xy: function (k) { return 'xy ＝ ' + k; },
    kv: function (k) { return 'y ＝ [[' + k + '/x]]'; }, pl: function (k) { return 'y ＝ x ＋ ' + k; }, sm: function (k) { return 'x ＋ y ＝ ' + k; } };

  MG.unit({
    id: 'g7b7', pending: '待課本核對', e0: 'propd',
    learn: [{ widget: 'proptable', mode: 'direct' }],
    cards: [
      { t: '正比：x 變、y 也跟著變，而且 y÷x 一直是同一個數 k（k 不是 0），寫成 y＝kx；k 叫比例常數。',
        ex: '每枝筆 15 元：買 1 枝 15 元、2 枝 30 元、3 枝 45 元。<br>y÷x＝15 一直不變 → 總價 y 與枝數 x <b>成正比</b>，y＝15x。',
        why: 'x 變成 2 倍，y 也變成 2 倍；x 變成 [[1/2]]，y 也變成 [[1/2]]：兩個量「同步放大縮小」。' },
      { t: '反比：x 變、y 也跟著變，而且 x×y 一直是同一個數 k（k 不是 0），寫成 xy＝k 或 y＝[[k/x]]。',
        ex: '24 顆糖平分：2 人每人 12 顆、3 人每人 8 顆、4 人每人 6 顆。<br>x×y＝24 一直不變 → 每人顆數 y 與人數 x <b>成反比</b>，xy＝24。',
        why: '總量固定，分的人變 2 倍，每人分到的就變成 [[1/2]]：一個變大，另一個用「同樣的倍數」變小。' },
      { t: '一起變大不一定是正比！要算 y÷x 是不是一直一樣。',
        ex: '原本有 100 元，每天存 20 元：1 天 120、2 天 140、3 天 160。<br>y÷x＝120、70、53.3… 不一樣 → <b>不是正比</b>（x×y 也不一樣，也不是反比）。',
        why: 'y＝20x＋100 多了一個「本來就有的 100」，x 變 2 倍時 y 沒有變 2 倍。' },
      { t: '求未知數：先用已知的一組 x、y 算出比例常數 k，再代進另一組。',
        ex: 'y 與 x 成正比，x＝4 時 y＝10：k＝10÷4＝[[5/2]]，x＝6 時 y＝[[5/2]]×6＝<b>15</b>。<br>y 與 x 成反比，x＝4 時 y＝10：k＝4×10＝40，x＝8 時 y＝40÷8＝<b>5</b>。',
        why: '正比也可以列比例式 4：10＝6：y；反比是「x×y 一樣」，所以 4×10＝8×y。' }
    ],
    gens: [
      // ---------- d1 ----------
      // 看表格判斷正比／反比／都不是（含 y＝mx＋c 一起變大的陷阱）
      { k: 'judge', d: 1, n: 8, f: function (r, H, i) {
        var type = i % 3, xs = [], ys, why, ans, z;
        if (type === 1) {
          var k = H.pick(r, [12, 18, 24, 30, 36, 48, 60, 72]), dv = []; for (z = 1; z <= k; z++) if (k % z === 0) dv.push(z);
          xs = H.shuffle(dv, r).slice(0, 4).sort(function (a, b) { return a - b; }); ys = xs.map(function (x) { return k / x; });
          ans = INV; why = 'x×y 都是 ' + k + '，一直不變，所以 y 與 x <b>成反比</b>。';
        } else {
          while (xs.length < 4) { z = H.ri(r, 1, 10); if (xs.indexOf(z) < 0) xs.push(z); }
          xs.sort(function (a, b) { return a - b; });
          if (type === 0) { var m = H.ri(r, 2, 9); ys = xs.map(function (x) { return m * x; }); ans = PRO; why = 'y÷x 都是 ' + m + '，一直不變，所以 y 與 x <b>成正比</b>。'; }
          else {
            var m2 = H.ri(r, 1, 4), c = H.ri(r, 1, 9); ys = xs.map(function (x) { return m2 * x + c; }); ans = NONE;
            why = 'y÷x 是 ' + xs.map(function (x, j) { return F(H.R(ys[j], x)); }).join('、') + '，x×y 是 ' + xs.map(function (x, j) { return x * ys[j]; }).join('、') + '，都不固定，所以<b>都不是</b>。一起變大不一定是正比。';
          }
        }
        var wrong = { };
        wrong[PRO] = [[INV, 'propd'], [NONE, 'propk'], [BOTH, 'propd']];
        wrong[INV] = [[PRO, 'propd'], [NONE, 'propk'], [BOTH, 'propd']];
        wrong[NONE] = [[PRO, 'propd'], [INV, 'propd'], [BOTH, 'propd']];
        return H.Q('下表中，y 與 x 是哪一種關係？' + tbl(xs, ys), why, H.mce(ans, wrong[ans]), { xs: xs, ys: ys });
      } },
      // 比例常數：偶數題正比、奇數題反比
      { k: 'k', d: 1, n: 7, f: function (r, H, i) {
        if (i % 2 === 0) {
          var k = i < 4 ? H.R(H.ri(r, 2, 9)) : H.pick(r, [H.R(3, 2), H.R(5, 2), H.R(2, 3), H.R(4, 3), H.R(3, 4), H.R(5, 4), H.R(6, 5)]);
          var x = k[1] * H.ri(r, 2, 6), y = H.mul(k, x)[0];
          return H.Q('y 與 x 成正比，當 x＝' + x + ' 時，y＝' + y + '。比例常數是多少？', '正比：y＝kx，k＝y÷x＝' + y + '÷' + x + '＝<b>' + F(k) + '</b>。',
            H.num(k, { err: [[H.R(x, y), '比例常數是 y÷x，不是 x÷y。', 'propk'], [x * y, 'x×y 是反比的比例常數；正比看 y÷x。', 'propd']].filter(function (e) { return !H.eq(e[0], k); }) }), { t: 'pro', x: x, y: y });
        }
        var a = H.ri(r, 2, 9), b = H.ri(r, 2, 12); if (a === b) return null;
        return H.Q('y 與 x 成反比，當 x＝' + a + ' 時，y＝' + b + '。比例常數是多少？', '反比：xy＝k，k＝' + a + '×' + b + '＝<b>' + a * b + '</b>。',
          H.num(a * b, { err: [[H.R(b, a), 'y÷x 是正比的比例常數；反比看 x×y。', 'propd'], [a + b, '比例常數是 x 和 y 相乘，不是相加。', 'calc']] }), { t: 'inv', x: a, y: b });
      } },
      // ---------- d2 ----------
      // 正比／反比求未知
      { k: 'find', d: 2, n: 5, f: function (r, H, i) {
        var askY = i % 4 < 2, x1, y1, x2, y2, why, err;
        if (i % 2 === 0) {
          var p = H.ri(r, 1, 9), q = H.ri(r, 1, 5); if (H.gcd(p, q) !== 1) return null;
          var m1 = H.ri(r, 1, 6), m2 = H.ri(r, 2, 9); if (m1 === m2) return null;
          x1 = q * m1; y1 = p * m1; x2 = q * m2; y2 = p * m2;
          var kk = H.R(y1, x1);
          why = '正比：k＝y÷x＝' + y1 + '÷' + x1 + '＝' + F(kk) + '。' + (askY ? 'x＝' + x2 + ' 時 y＝' + F(kk) + '×' + x2 + '＝<b>' + y2 + '</b>。' : 'y＝' + y2 + ' 時 x＝' + y2 + '÷' + F(kk) + '＝<b>' + x2 + '</b>。');
          err = [askY ? H.R(x1 * y1, x2) : H.R(x1 * y1, y2), '這是反比的算法；正比是 y÷x 一樣。', 'propd'];
          return H.Q('y 與 x 成正比，當 x＝' + x1 + ' 時，y＝' + y1 + '。' + (askY ? '當 x＝' + x2 + ' 時，y 是多少？' : '當 y＝' + y2 + ' 時，x 是多少？'), why,
            H.num(askY ? y2 : x2, { err: [err, [askY ? H.R(x1 * x2, y1) : H.R(y1 * y2, x1), '比例常數是 y÷x，不是 x÷y。', 'propk']].filter(function (e, j, a) { return !H.eq(e[0], askY ? y2 : x2) && (!j || !H.eq(e[0], a[0][0])); }) }), { t: 'pro', x1: x1, y1: y1, x2: askY ? x2 : null, y2: askY ? null : y2 });
        }
        var K = H.pick(r, [24, 36, 48, 60, 72, 84, 90, 120]), dv = []; for (var z = 2; z < K; z++) if (K % z === 0) dv.push(z);
        x1 = H.pick(r, dv); x2 = H.pick(r, dv); if (x1 === x2) return null; y1 = K / x1; y2 = K / x2;
        why = '反比：k＝x×y＝' + x1 + '×' + y1 + '＝' + K + '。' + (askY ? 'x＝' + x2 + ' 時 y＝' + K + '÷' + x2 + '＝<b>' + y2 + '</b>。' : 'y＝' + y2 + ' 時 x＝' + K + '÷' + y2 + '＝<b>' + x2 + '</b>。');
        err = [askY ? H.R(y1 * x2, x1) : H.R(x1 * y2, y1), '這是正比的算法；反比是 x×y 一樣。', 'propd'];
        return H.Q('y 與 x 成反比，當 x＝' + x1 + ' 時，y＝' + y1 + '。' + (askY ? '當 x＝' + x2 + ' 時，y 是多少？' : '當 y＝' + y2 + ' 時，x 是多少？'), why,
          H.num(askY ? y2 : x2, { err: [err] }), { t: 'inv', x1: x1, y1: y1, x2: askY ? x2 : null, y2: askY ? null : y2 });
      } },
      // 生活情境判斷
      { k: 'ctx', d: 2, n: 4, f: function (r, H, i) {
        var c = (i * 3 + H.ri(r, 0, 2)) % CTX.length, s = CTX[c][0](r), ans = CTX[c][1];
        var all = [PRO, INV, NONE, BOTH].filter(function (o) { return o !== ans; });
        var why = { };
        why[PRO] = '一個變成 2 倍，另一個也變成 2 倍，y÷x 一直一樣 → <b>成正比</b>。';
        why[INV] = '總量固定：一個變成 2 倍，另一個變成 [[1/2]]，x×y 一直一樣 → <b>成反比</b>。';
        why[NONE] = c === 5 ? '試兩組數字：y÷x 和 x×y 都會變，所以<b>都不是</b>（一個變大、一個變小，不一定是反比）。' : '試兩組數字：y÷x 和 x×y 都會變，所以<b>都不是</b>（一起變大，不一定是正比）。';   // 只有水桶是一增一減
        return H.Q(s + (/[A-Za-z]$/.test(s) ? ' ' : '') + '是什麼關係？', why[ans], H.mce(ans, all.map(function (o) { return [o, o === NONE ? 'propk' : 'propd']; })), { c: c, s: s });
      } },
      // ---------- d3 ----------
      // x 變成原來的 m 倍，y 變成原來的幾倍
      { k: 'times', d: 3, n: 3, f: function (r, H, i) {
        var pro = i % 2 === 1, m = H.pick(r, [H.R(2), H.R(3), H.R(4), H.R(5), H.R(1, 2), H.R(1, 3), H.R(3, 2), H.R(2, 3)]);
        var ans = pro ? m : H.div(1, m), other = pro ? H.div(1, m) : m;
        return H.Q('y 與 x ' + (pro ? PRO : INV) + '。如果 x 變成原來的 ' + F(m) + ' 倍，y 會變成原來的幾倍？',
          (pro ? '正比 y＝kx：x 乘以 ' + F(m) + '，y 也乘以 ' + F(m) : '反比 xy＝k：x 乘以 ' + F(m) + '，乘積要不變，y 就要乘以 ' + F(m) + ' 的倒數') + '，所以是原來的 <b>' + F(ans) + '</b> 倍。',
          H.num(ans, { err: [[other, pro ? '正比是同步變大變小。' : '反比是一個變大、另一個用同樣倍數變小（乘倒數）。', 'propd']] }), { t: pro ? 'pro' : 'inv', m: m });
      } },
      // 哪一個式子表示正比（反比）
      { k: 'eqn', d: 3, n: 3, f: function (r, H, i) {
        var pro = i % 2 === 0, k = H.ri(r, 2, 12), ok = pro ? H.pick(r, ['kx', 'dv']) : H.pick(r, ['xy', 'kv']);
        var bad = pro ? ['xy', 'kv', 'pl'] : ['kx', 'dv', 'sm'];
        var show = function (c) { return EQ[c.split(':')[0]](c.split(':')[1]); };
        return H.Q('下列哪一個式子表示「y 與 x ' + (pro ? PRO : INV) + '」？（x、y 都不是 0）',
          (pro ? '正比：y÷x 一直等於同一個數，' + EQ.kx(k) + ' 和 ' + EQ.dv(k) + ' 都是' : '反比：x×y 一直等於同一個數，' + EQ.xy(k) + ' 和 ' + EQ.kv(k) + ' 都是') + '，所以選 <b>' + show(ok + ':' + k) + '</b>。' + (pro ? 'y＝x＋' + k + ' 雖然一起變大，但 y÷x 會變。' : 'x＋y＝' + k + ' 是「和」不變，不是「積」不變。'),
          H.mce(ok + ':' + k, bad.map(function (c) { return [c + ':' + k, 'propd']; }), show), { t: pro ? 'pro' : 'inv', k: k });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
