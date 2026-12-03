/* 國一數學 七上 1-1～2-4 應用題作者包 A1（G7_MATH_SPEC v1.1 §9；格式 math/grade/G7_FORMAT.md §2）
   模板 41 個（g7a1 6、a2 6、a3 6、a4 6、a5 4、a6 4、a7 6、a8 3）＝56 題；素養題組 8 組（每節 1 組、各 3 小題）。
   g7a6 另外 6 個重用 gcd-word 的模板由章節包 C2 接線，不在這裡。
   故事、人名、店名、星球、城市全部虛構；數字由程式給（先選答案再倒推），題組數字固定、虛構。驗算：test/mg-verify/g7w-a1.js。
   上線後 k 不改名、n 只能往後加、模板順序不動（錯題庫靠 id 重建原題）。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  var D = function (x) { return F(x, 'dec'); };
  var P = function (x) { return H.cmp(x, 0) < 0 ? '(' + F(x) + ')' : F(x); };          // 算式裡的負數加括號
  var PD = function (x) { return H.cmp(x, 0) < 0 ? '(' + D(x) + ')' : D(x); };
  var SUP = function (n) { return String(n).replace(/[-−]/g, '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+d); }); };
  var SCI = function (a, n) { return D(a) + '×10' + SUP(n); };
  var neg = function (x) { return H.cmp(x, 0) < 0; };
  // 錯答：去掉跟正解一樣的、重複的；一個都不剩就回 null（bank 換種子重抽）
  var key = function (x) { return JSON.stringify(Array.isArray(x) && Array.isArray(x[0]) ? x : H.R(x)); };
  function E(ans, list) { var seen = {}; seen[key(ans)] = 1; return list.filter(function (e) { var k = key(e[0]); if (seen[k]) return false; seen[k] = 1; return true; }); }
  function NUM(ans, o) { o.err = E(ans, o.err); return o.err.length ? H.num(ans, o) : null; }
  function NUMS(ans, labels, o) { o.err = E(H.tup.apply(null, ans), o.err); return o.err.length ? H.nums(ans, labels, o) : null; }
  // 質因數分解 [[p, e], …] 與標準分解式字串（2²×3×5）
  function pf(n) { var out = []; for (var p = 2; n > 1; p++) { var e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); } return out; }
  function pfStr(n) { return pf(n).map(function (x) { return x[0] + (x[1] > 1 ? SUP(x[1]) : ''); }).join('×'); }
  function divs(n) { var out = []; for (var d = 1; d <= n; d++) if (n % d === 0) out.push(d); return out; }
  var ALL = [0, 1, 2, 3];

  /* ================= g7a1 負數與數線 ================= */
  MG.more('g7a1', {
    gens: [
      // 收支：記帳的正負號
      { k: 'wMoney', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var m = H.ri(r, 3, 60) * 10, s = r() < 0.5 ? -1 : 1, A = s < 0 ? '領出' : '存入', B = s < 0 ? '存入' : '領出', ans = A + ' ' + m + ' 元';
        return H.Q('小芸的記帳本把「存入」記作正數、「領出」記作負數。有一筆紀錄寫著「' + (s < 0 ? '−' : '＋') + m + ' 元」，這筆紀錄是什麼意思？',
          '先看約定：存入是正、領出是負。' + (s < 0 ? '−' : '＋') + m + ' 是' + (s < 0 ? '負' : '正') + '的，所以是「<b>' + ans + '</b>」。',
          H.mce(ans, [[B + ' ' + m + ' 元', 'sgnrel'], [A + ' −' + m + ' 元', 'sgnrel'], [B + ' −' + m + ' 元', 'read']]), { m: m, s: s });
      } },
      // 比賽得失分：哪一隊最低
      { k: 'wScore', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var x = H.ri(r, 5, 15), y = H.ri(r, 1, x - 1), z = H.ri(r, x + 1, x + 10);
        var names = H.shuffle(['紅隊', '藍隊', '綠隊', '黃隊'], r), sc = [-x, -y, z, 0];          // names[i] 的分數是 sc[i]
        var list = H.shuffle(ALL, r).map(function (i) { return names[i] + ' ' + F(sc[i]) + ' 分'; }).join('、');
        return H.Q('班際搶答賽結束，四隊的分數是：' + list + '。哪一隊的分數最低？',
          '數線上越左邊越小，負數離 0 越遠越小：' + F(-x) + ' ＜ ' + F(-y) + ' ＜ 0 ＜ ' + z + '，最低的是<b>' + names[0] + '</b>。',
          H.mce(names[0], [[names[1], 'cmpng'], [names[2], 'abs'], [names[3], 'read']]), { names: names, sc: sc });
      } },
      // 溫度：兩地溫差＝數線上的距離
      { k: 'wCold', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = -H.ri(r, 2, 12), b = H.ri(r, 3, 18), ans = b - a, pl = H.pick(r, [['山上的露營區', '山下的小鎮'], ['高山上的測站', '平地的學校']]);
        return H.Q('寒流來襲的清晨，' + pl[0] + '氣溫是 ' + F(a) + '°C，' + pl[1] + '是 ' + b + '°C。在數線上，這兩個溫度相距幾度？',
          '從 ' + F(a) + ' 走到 0 是 ' + (-a) + ' 步，再從 0 走到 ' + b + ' 是 ' + b + ' 步，共 ' + (-a) + '＋' + b + '＝<b>' + ans + '</b>°C；也就是 |' + b + '−' + P(a) + '|。',
          NUM(ans, { suf: '°C', err: [[Math.abs(a + b), '一正一負要走過 0：兩段步數相加。', 'dstln'], [-ans, '距離是正的：大的減小的。', 'abs']] }), { a: a, b: b },
          { setupOpts: ['|' + b + '−' + P(a) + '|', ['|' + b + '−' + (-a) + '|', 'dstln'], [b + '＋' + P(a), 'dstln']] });
      } },
      // 潛水深度
      { k: 'wDive', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 8, 30), k = H.ri(r, 3, a - 2), ans = k - a;
        return H.Q('把海平面記作 0 公尺、海平面以上記作正數。潛水員小海先潛到海平面下 ' + a + ' 公尺，再往上游了 ' + k + ' 公尺。他現在的位置要記作多少公尺？',
          '海平面下 ' + a + ' 公尺記作 −' + a + '；往上游 ' + k + ' 公尺＝在數線上往正的方向走 ' + k + ' 格：−' + a + '＋' + k + '＝<b>' + F(ans) + '</b> 公尺（還在海平面下 ' + (a - k) + ' 公尺）。',
          NUM(ans, { neg: true, suf: '公尺', err: [[a - k, '還在海平面下，要記成負數。', 'sgnrel'], [-(a + k), '往上游是往正的方向走。', 'setup']] }), { a: a, k: k },
          { setupOpts: ['(−' + a + ')＋' + k, ['(−' + a + ')−' + k, 'setup'], [a + '−' + k, 'sgnrel']] });
      } },
      // 電梯地下樓層（台灣的大樓沒有 0 樓）
      { k: 'wFloor', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 1, 5), b = H.ri(r, 2, 12), ans = a + b - 1;
        return H.Q('某棟大樓的樓層記法：地上 1 樓記作 ＋1、地下 1 樓記作 −1，沒有 0 樓。電梯從 −' + a + ' 樓直接上到 ＋' + b + ' 樓，一共往上移動了幾層樓？',
          '從 −' + a + ' 樓到 −1 樓是 ' + (a - 1) + ' 層，−1 樓到 ＋1 樓是 1 層（中間沒有 0 樓），＋1 樓到 ＋' + b + ' 樓是 ' + (b - 1) + ' 層：' + (a - 1) + '＋1＋' + (b - 1) + '＝<b>' + ans + '</b> 層。',
          NUM(ans, { suf: '層', err: [[a + b, '這棟大樓沒有 0 樓：−1 樓再上一層就是 ＋1 樓。', 'read'], [Math.abs(b - a), '一正一負要走過 0：兩段相加。', 'dstln']] }), { a: a, b: b },
          { setupOpts: [b + '−(−' + a + ')−1', [b + '−(−' + a + ')', 'read'], [b + '−' + a, 'dstln']] });
      } },
      // 水位：最接近警戒線＝絕對值最小
      { k: 'wWater', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var days = ['週一', '週二', '週三', '週四'], v = days.map(function () { return H.ri(r, 1, 30) * (r() < 0.5 ? -1 : 1); }), ab = v.map(Math.abs);
        if (new Set(ab).size < 4) return null;
        var lo = ab.indexOf(Math.min.apply(null, ab)), mn = v.indexOf(Math.min.apply(null, v)), mx = v.indexOf(Math.max.apply(null, v));
        if (lo === mn || lo === mx) return null;
        var rest = ALL.filter(function (i) { return i !== lo && i !== mn && i !== mx; })[0];
        return H.Q('河川水位以警戒線為 0 公分，高於警戒線記作正數、低於記作負數。四天的水位紀錄是：' + days.map(function (d, i) { return d + ' ' + F(v[i]) + ' 公分'; }).join('、') + '。哪一天的水位最接近警戒線？',
          '最接近警戒線＝離 0 最近＝絕對值最小：' + days.map(function (d, i) { return '|' + F(v[i]) + '|＝' + ab[i]; }).join('、') + '，最小的是<b>' + days[lo] + '</b>。',
          H.mce(days[lo], [[days[mn], 'abs'], [days[mx], 'read'], [days[rest], 'read']]), { v: v });
      } }
    ],
    lit: [{
      id: 'g7a1-L1',
      ctx: { cap: '山頂和山腰的最低溫', text: '某座高山（虛構）在山頂和山腰各有一個測站，記錄了五天的最低氣溫（°C）：',
        table: [['星期', '一', '二', '三', '四', '五'], ['山頂', '−4', '−1', '−6', '2', '−3'], ['山腰', '3', '5', '−1', '7', '6']], src: '數字是虛構的情境，不是實測資料。' },
      qs: [
        { q: '山頂測站哪一天最冷？', t: 'mc', d: 1, opts: ['星期三', '星期一', '星期五', '星期四'], ov: ['三', '一', '五', '四'], a: 0, oe: [null, 'cmpng', 'cmpng', 'read'],
          v: { top: [-4, -1, -6, 2, -3] }, why: '最低溫越小越冷：山頂的 −6 在數線上最左邊，所以是星期三。' },
        { q: '星期一，山頂和山腰的最低溫在數線上相距幾度？', t: 'num', d: 2, a: H.R(7), suf: '°C', v: { top: -4, mid: 3 },
          err: [[1, '一正一負要走過 0：從 −4 到 0 是 4 步，再到 3 是 3 步。', 'dstln'], [-7, '距離是正的：大的減小的。', 'abs']],
          why: '從 −4 走到 0 是 4 步，再從 0 走到 3 是 3 步，共 7°C（|3−(−4)|＝7）。' },
        { q: '哪一天山頂和山腰的溫差最大？', t: 'mc', d: 3, opts: ['星期五', '星期四', '星期三', '星期一'], ov: ['五', '四', '三', '一'], a: 0, oe: [null, 'read', 'read', 'calc'],
          v: { top: [-4, -1, -6, 2, -3], mid: [3, 5, -1, 7, 6] },
          why: '每天的溫差（數線上的距離）：一 7、二 6、三 5、四 5、五 9，最大的是星期五。山腰最暖、山頂最冷的那天不一定溫差最大。' }
      ]
    }]
  });

  /* ================= g7a2 整數的加減 ================= */
  MG.more('g7a2', {
    gens: [
      // 電梯上下
      { k: 'wElev', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var s = H.ri(r, 2, 9), a = H.ri(r, 3, 12), b = H.ri(r, 2, s + a - 1), c = H.ri(r, 2, 10), ans = s + a - b + c;
        if (ans > 25 || ans === s) return null;
        return H.Q('百貨公司的電梯從 ' + s + ' 樓出發，先往上 ' + a + ' 層，再往下 ' + b + ' 層，最後又往上 ' + c + ' 層。用「往上記正、往下記負」來算，電梯最後停在幾樓？',
          s + '＋' + a + '＋(−' + b + ')＋' + c + '＝<b>' + ans + '</b>，停在 ' + ans + ' 樓。',
          NUM(ans, { suf: '樓', err: [[s + a + b + c, '往下要記成負數。', 'sgnrel'], [a - b + c, '別忘了電梯是從 ' + s + ' 樓出發。', 'read']] }), { s: s, a: a, b: b, c: c },
          { setupOpts: [s + '＋' + a + '＋(−' + b + ')＋' + c, [s + '＋' + a + '＋' + b + '＋' + c, 'sgnrel'], [a + '＋(−' + b + ')＋' + c, 'read']] });
      } },
      // 存提款
      { k: 'wBank', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 2, 9) * 100, b = H.ri(r, 2, 9) * 100, c = H.ri(r, 1, 9) * 50, ans = a - b - c;
        if (ans >= 0) return null;
        return H.Q('小宇的存摺這個月有三筆紀錄：存入 ' + a + ' 元、提出 ' + b + ' 元、提出 ' + c + ' 元。把存入記正、提出記負，這個月存款一共變化多少元？',
          a + '＋(−' + b + ')＋(−' + c + ')＝' + a + '−' + (b + c) + '＝<b>' + F(ans) + '</b> 元；負的表示存款少了 ' + (-ans) + ' 元。',
          NUM(ans, { neg: true, suf: '元', err: [[a + b + c, '提出要記成負數。', 'sgnrel'], [-ans, '提出的比存入的多，總變化是負的。', 'addsg']] }), { a: a, b: b, c: c },
          { setupOpts: [a + '＋(−' + b + ')＋(−' + c + ')', [a + '＋' + b + '＋' + c, 'sgnrel'], [b + '＋' + c + '−' + a, 'sgnrel']] });
      } },
      // 海拔差
      { k: 'wAlt', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var h = H.ri(r, 120, 390) * 10, d = H.ri(r, 5, 90), ans = h + d;
        return H.Q('某座山（虛構）的山頂海拔 ' + h + ' 公尺；附近一處窪地比海平面低，海拔是 −' + d + ' 公尺。山頂比窪地高多少公尺？',
          '高多少＝山頂減窪地：' + h + '−(−' + d + ')＝' + h + '＋' + d + '＝<b>' + ans + '</b> 公尺。減去負數等於加上它的相反數。',
          NUM(ans, { suf: '公尺', err: [[h - d, '減去 −' + d + ' 要變成加 ' + d + '。', 'subng']] }), { h: h, d: d },
          { setupOpts: [h + '−(−' + d + ')', [h + '−' + d, 'subng'], ['(−' + d + ')−' + h, 'sgnrel']] });
      } },
      // 溫度下降到 0 以下
      { k: 'wFreeze', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var b = H.ri(r, 3, 15), k = H.ri(r, b + 1, b + 12), ans = b - k, w = i ? ['寒流來的那天，傍晚的氣溫是 ', '，到了清晨又下降了 ', '清晨'] : ['某地白天的氣溫是 ', '，到了半夜下降了 ', '半夜'];
        return H.Q(w[0] + b + '°C' + w[1] + k + '°C。' + w[2] + '的氣溫是幾度？',
          b + '−' + k + '＝' + b + '＋(−' + k + ')＝<b>' + F(ans) + '</b>°C。降的比原來的度數多，就跑到 0 的下面。',
          NUM(ans, { neg: true, suf: '°C', err: [[k - b, '降到 0 以下要用負數表示。', 'sgnrel'], [b + k, '「下降」要用減的。', 'setup']] }), { b: b, k: k },
          { setupOpts: [b + '−' + k, [b + '＋' + k, 'setup'], [k + '−' + b, 'sgnrel']] });
      } },
      // 比賽積分
      { k: 'wPoints', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 5, 20), b = H.ri(r, 5, 25), c = H.ri(r, 5, 20), d = H.ri(r, 5, 25), T = -H.ri(r, 3, 15), sA = a - b + c - d, ans = sA - T;
        if (!ans || sA === T) return null;
        var A = '(' + a + '−' + b + '＋' + c + '−' + d + ')';
        return H.Q('躲避球積分賽每一回合可能加分或扣分。甲隊四回合分別是 ＋' + a + '、−' + b + '、＋' + c + '、−' + d + ' 分；乙隊四回合合計 ' + F(T) + ' 分。甲隊的總分比乙隊多幾分？（比較少就寫負數）',
          '甲隊：' + a + '−' + b + '＋' + c + '−' + d + '＝' + F(sA) + ' 分。多幾分＝甲−乙：' + F(sA) + '−' + P(T) + '＝' + F(sA) + '＋' + (-T) + '＝<b>' + F(ans) + '</b> 分。',
          NUM(ans, { neg: true, suf: '分', err: [[sA + T, '減去負數要變成加。', 'subng'], [T - sA, '是甲減乙，不是乙減甲。', 'sgnrel']] }), { a: a, b: b, c: c, d: d, T: T },
          { setupOpts: [A + '−' + P(T), [A + '＋' + P(T), 'subng'], [P(T) + '−' + A, 'sgnrel']] });
      } },
      // 捷運站進出人數
      { k: 'wMRT', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var m = H.ri(r, 20, 60), a = H.ri(r, 5, m - 5), b = H.ri(r, 3, 25), c = H.ri(r, 3, m - a + b), d = H.ri(r, 3, 25), ans = m - a + b - c + d;
        return H.Q('一節捷運車廂原本有 ' + m + ' 人。到第一站下車 ' + a + ' 人、上車 ' + b + ' 人；到第二站下車 ' + c + ' 人、上車 ' + d + ' 人。把上車記正、下車記負，現在車廂裡有幾人？',
          m + '＋(−' + a + ')＋' + b + '＋(−' + c + ')＋' + d + '＝<b>' + ans + '</b> 人。',
          NUM(ans, { suf: '人', err: [[m + a + b + c + d, '下車要記成負數。', 'sgnrel'], [-a + b - c + d, '別忘了車廂原本就有 ' + m + ' 人。', 'read']] }), { m: m, a: a, b: b, c: c, d: d },
          { setupOpts: [m + '−' + a + '＋' + b + '−' + c + '＋' + d, [m + '＋' + a + '＋' + b + '＋' + c + '＋' + d, 'sgnrel'], ['−' + a + '＋' + b + '−' + c + '＋' + d, 'read']] });
      } }
    ],
    lit: [{
      id: 'g7a2-L1',
      ctx: { cap: '電梯一天的紀錄', text: '某棟辦公大樓（虛構）的一部電梯早上從 1 樓出發。管理員把每一次移動記下來：往上記正、往下記負（單位：層）。這部電梯一直在地上樓層之間移動。',
        table: [['時間', '8:00', '9:30', '11:00', '13:00', '15:30', '17:00'], ['移動（層）', '＋6', '−4', '＋9', '−7', '＋5', '−8']], src: '數字是虛構的情境。' },
      qs: [
        { q: '17:00 這次移動之後，電梯停在幾樓？', t: 'num', d: 1, a: H.R(2), suf: '樓', v: { s: 1, m: [6, -4, 9, -7, 5, -8] },
          err: [[40, '往下要記成負數。', 'sgnrel'], [1, '別忘了電梯是從 1 樓出發。', 'read']],
          why: '1＋6＋(−4)＋9＋(−7)＋5＋(−8)＝2，停在 2 樓。' },
        { q: '這一天電梯停過的最高樓層是幾樓？', t: 'mc', d: 2, opts: ['12', '21', '11', '10'], ov: [12, 21, 11, 10], a: 0, oe: [null, 'sgnrel', 'read', 'read'], v: { s: 1, m: [6, -4, 9, -7, 5, -8] },
          why: '一次一次算：1 → 7 → 3 → 12 → 5 → 10 → 2，最高是 12 樓。不能只把往上的加起來。' },
        { q: '電梯每移動 1 層耗電 0.05 度。這一天這 6 次移動共耗電多少度？', t: 'num', d: 3, a: H.R(39, 20), suf: '度', v: { m: [6, -4, 9, -7, 5, -8], kwh: 0.05 },
          err: [[H.R(1, 20), '往下也會耗電：要把每次移動的層數（絕對值）加起來。', 'abs']],
          why: '耗電看「移動了幾層」，往下也算：6＋4＋9＋7＋5＋8＝39 層，39×0.05＝1.95 度。' }
      ]
    }]
  });

  /* ================= g7a3 整數的乘除與四則運算 ================= */
  MG.more('g7a3', {
    gens: [
      // 每天收支×天數
      { k: 'wSnack', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 3, 8) * 10, b = a + H.ri(r, 1, 6) * 5, n = H.ri(r, 3, 7), ans = (a - b) * n;
        return H.Q('阿哲每天拿到零用錢 ' + a + ' 元，每天買早餐要花 ' + b + ' 元。把收入記正、支出記負，' + n + ' 天下來他的錢一共變化多少元？',
          '每天變化 ' + a + '＋(−' + b + ')＝' + F(a - b) + ' 元；' + n + ' 天：(' + F(a - b) + ')×' + n + '＝<b>' + F(ans) + '</b> 元（負的表示少了 ' + (-ans) + ' 元）。',
          NUM(ans, { neg: true, suf: '元', err: [[(b - a) * n, '花的比拿的多，結果是負的。', 'mulsg'], [a - b * n, '要先算每天的變化，再乘天數（括號）。', 'order']] }), { a: a, b: b, n: n },
          { setupOpts: ['(' + a + '−' + b + ')×' + n, ['(' + b + '−' + a + ')×' + n, 'sgnrel'], [a + '−' + b + '×' + n, 'order']] });
      } },
      // 扣分制測驗
      { k: 'wQuiz', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var p = H.ri(r, 2, 5), q = H.ri(r, 1, 3), N = H.pick(r, [10, 12, 15, 20]), x = H.ri(r, 1, N - 2), y = H.ri(r, 1, N - x - 1), z = N - x - y, ans = p * x - q * y;
        return H.Q('數學闖關測驗共 ' + N + ' 題，答對一題得 ' + p + ' 分、答錯一題扣 ' + q + ' 分、沒作答 0 分。小真答對 ' + x + ' 題、答錯 ' + y + ' 題，其餘沒作答。她得幾分？（負分就寫負數）',
          p + '×' + x + '＋(−' + q + ')×' + y + '＋0×' + z + '＝' + (p * x) + '−' + (q * y) + '＝<b>' + F(ans) + '</b> 分。',
          NUM(ans, { neg: true, suf: '分', err: [[p * x + q * y, '答錯是扣分，要乘 −' + q + '。', 'mulsg'], [p * x - q * (N - x), '沒作答是 0 分，不是扣分。', 'read']] }), { p: p, q: q, N: N, x: x, y: y },
          { setupOpts: [p + '×' + x + '＋(−' + q + ')×' + y, [p + '×' + x + '＋' + q + '×' + y, 'mulsg'], [p + '×' + x + '＋(−' + q + ')×' + (N - x), 'read']] });
      } },
      // 溫度每小時變化：倒帶（負×負）
      { k: 'wRewind', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.ri(r, -3, 8), k = H.ri(r, 1, 4), h = H.ri(r, 2, 5), ans = t + k * h;
        return H.Q('寒流夜裡，氣溫每小時下降 ' + k + '°C，現在是 ' + F(t) + '°C。如果氣溫一直照這樣變化，' + h + ' 小時「之前」的氣溫是幾度？',
          '每小時的變化是 −' + k + '°C，' + h + ' 小時前記作 −' + h + ' 小時：變化＝(−' + k + ')×(−' + h + ')＝＋' + (k * h) + '，所以 ' + F(t) + '＋' + (k * h) + '＝<b>' + F(ans) + '</b>°C。倒帶回去，溫度應該比較高。',
          NUM(ans, { neg: true, suf: '°C', err: [[t - k * h, '「之前」要倒帶回去：(−' + k + ')×(−' + h + ') 是正的。', 'mulsg'], [k * h, '別忘了加上現在的氣溫。', 'read']] }), { t: t, k: k, h: h },
          { setupOpts: [P(t) + '＋(−' + k + ')×(−' + h + ')', [P(t) + '＋(−' + k + ')×' + h, 'mulsg'], ['(−' + k + ')×(−' + h + ')', 'read']] });
      } },
      // 平均溫度
      { k: 'wAvg', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var m = H.ri(r, -4, 3), dev = [0, 1, 2, 3].map(function () { return H.ri(r, -5, 5); }), sd = dev.reduce(function (s, x) { return s + x; }, 0);
        if (!m || Math.abs(sd) > 6) return null;
        var t = dev.concat([-sd]).map(function (x) { return m + x; }), sum = 5 * m, abs = t.reduce(function (s, x) { return s + Math.abs(x); }, 0);
        if (t.filter(function (x) { return x < 0; }).length < 2) return null;
        return H.Q('某座高山（虛構）連續五天清晨的氣溫是 ' + t.map(function (x) { return F(x) + '°C'; }).join('、') + '。這五天的平均氣溫是幾度？',
          '全部加起來：' + t.map(P).join('＋') + '＝' + F(sum) + '，再除以 5：' + P(sum) + '÷5＝<b>' + F(m) + '</b>°C。',
          NUM(m, { neg: true, suf: '°C', err: [[sum, '加完還要除以 5。', 'calc'], [H.R(abs, 5), '負的溫度要用負數加，不能當成正的。', 'sgnrel']] }), { t: t },
          { setupOpts: ['(' + t.map(P).join('＋') + ')÷5', [t.map(P).join('＋') + '÷5', 'order'], ['(' + t.map(P).join('＋') + ')×5', 'calc']] });
      } },
      // 分組借還
      { k: 'wBalls', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var g = H.ri(r, 4, 8), a = H.ri(r, 3, 6), b = H.ri(r, 1, a - 1), S = g * a + H.ri(r, 2, 20), ans = S + g * (b - a);
        return H.Q('器材室原本有 ' + S + ' 顆球。體育課 ' + g + ' 組各借走 ' + a + ' 顆，下課時每組各還回 ' + b + ' 顆。把還回記正、借走記負，器材室現在有幾顆球？',
          '每組的變化：(−' + a + ')＋' + b + '＝' + F(b - a) + ' 顆；' + g + ' 組：' + g + '×(' + F(b - a) + ')＝' + F(g * (b - a)) + ' 顆。' + S + '＋(' + F(g * (b - a)) + ')＝<b>' + ans + '</b> 顆。',
          NUM(ans, { suf: '顆', err: [[S - g * (a + b), '還回來是加，不是減。', 'sgnrel'], [S - g * a + b, g + ' 組都有還球，' + b + ' 也要乘 ' + g + '。', 'distr']] }), { S: S, g: g, a: a, b: b },
          { setupOpts: [S + '＋' + g + '×[(−' + a + ')＋' + b + ']', [S + '＋' + g + '×(−' + a + ')＋' + b, 'distr'], [S + '−' + g + '×(' + a + '＋' + b + ')', 'sgnrel']] });
      } },
      // 水庫水位：負數除法
      { k: 'wDam', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var n = H.ri(r, 3, 8), c = H.ri(r, 2, 15), T = c * n;
        return H.Q('乾季時，某座水庫（虛構）連續 ' + n + ' 天，水位一共變化了 −' + T + ' 公分。平均每天水位變化多少公分？',
          '(−' + T + ')÷' + n + '＝<b>−' + c + '</b> 公分，也就是平均每天下降 ' + c + ' 公分。負數除以正數，商是負的。',
          NUM(-c, { neg: true, suf: '公分', err: [[c, '負數除以正數，商是負的。', 'mulsg']] }), { n: n, T: T },
          { setupOpts: ['(−' + T + ')÷' + n, [T + '÷' + n, 'mulsg'], [n + '÷(−' + T + ')', 'order']] });
      } }
    ],
    lit: [{
      id: 'g7a3-L1',
      ctx: { cap: '數學闖關遊戲', text: '闖關遊戲一共 10 題：答對一題得 3 分、答錯一題扣 2 分、沒作答 0 分。四位同學的作答情形如下：',
        table: [['', '小安', '小芸', '阿哲', '小凱'], ['答對（題）', '6', '4', '3', '2'], ['答錯（題）', '3', '5', '6', '4'], ['沒作答（題）', '1', '1', '1', '4']], src: '人物和數字都是虛構的。' },
      qs: [
        { q: '小安得幾分？', t: 'num', d: 1, a: H.R(12), suf: '分', v: { c: 6, w: 3, s: 0 },
          err: [[24, '答錯是扣分：3×6＋(−2)×3。', 'mulsg']], why: '3×6＋(−2)×3＋0×1＝18−6＝12 分。' },
        { q: '四個人中，誰的分數最低？', t: 'mc', d: 2, opts: ['阿哲', '小凱', '小芸', '小安'], ov: ['阿哲', '小凱', '小芸', '小安'], a: 0, oe: [null, 'cmpng', 'read', 'read'],
          v: { names: ['小安', '小芸', '阿哲', '小凱'], c: [6, 4, 3, 2], w: [3, 5, 6, 4] },
          why: '小安 12、小芸 12−10＝2、阿哲 9−12＝−3、小凱 6−8＝−2。−3 ＜ −2，最低的是阿哲。' },
        { q: '老師把規則改成「答錯扣 3 分、沒作答扣 1 分」，答對仍然得 3 分。小凱的新分數是幾分？', t: 'num', d: 3, a: H.R(-10), neg: true, suf: '分', v: { c: 2, w: 4, z: 4 },
          err: [[-6, '沒作答現在也要扣分：(−1)×4。', 'mulsg'], [-2, '這是舊規則的分數：新規則答錯改扣 3 分，沒作答也要扣 1 分。', 'read'], [10, '扣的比得的多，結果是負的。', 'mulsg']],
          why: '3×2＋(−3)×4＋(−1)×4＝6−12−4＝−10 分。' }
      ]
    }]
  });

  /* ================= g7a4 指數與科學記號 ================= */
  // 科學記號的答案：nums [a, n]，畫成「□ ×10 的 □ 次方」；a 用 nice 'sci'（≤3 位有效數字）
  var SL = ['×10 的', '次方'];
  MG.more('g7a4', {
    gens: [
      // 細菌分裂（2 的次方）
      { k: 'wGerm', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var m = H.pick(r, [10, 12, 15, 20, 30]), h = H.ri(r, 1, 3), n = 60 * h / m, ans = Math.pow(2, n);
        if (n < 4 || n > 10 || n % 1) return null;
        return H.Q('某種細菌（虛構）每 ' + m + ' 分鐘分裂一次，一個變成兩個。從 1 個細菌開始，經過 ' + h + ' 小時後會有幾個？',
          h + ' 小時＝' + (60 * h) + ' 分鐘，分裂了 ' + (60 * h) + '÷' + m + '＝' + n + ' 次；每次變 2 倍：2' + SUP(n) + '＝<b>' + ans + '</b> 個。',
          NUM(ans, { suf: '個', err: [[2 * n, '2' + SUP(n) + ' 是 ' + n + ' 個 2 相乘，不是 2×' + n + '。', 'powmul'], [n, '這是分裂的次數，題目問細菌有幾個。', 'setx']] }), { m: m, h: h },
          { setupOpts: ['2' + SUP(n), ['2×' + n, 'powmul'], [n + SUP(2), 'powmul']] });
      } },
      // 病毒、細菌的大小 → 科學記號
      { k: 'wVirus', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var s = i ? H.ri(r, 11, 60) : H.ri(r, 12, 30) * 10, u = i ? -6 : -9, k = String(s).length - 1, a = H.R(s, Math.pow(10, k)), n = u + k;
        var w = i ? ['某種細菌（虛構）的長度大約是 ', ' 微米。已知 1 微米＝10⁻⁶ 公尺'] : ['某種病毒（虛構）的直徑大約是 ', ' 奈米。已知 1 奈米＝10⁻⁹ 公尺'];
        return H.Q(w[0] + s + w[1] + '，這個長度用科學記號 a×10ⁿ（1≤a＜10）表示，是多少公尺？',
          s + '×10' + SUP(u) + '：把 ' + s + ' 寫成 ' + SCI(a, k) + '，次方相加：' + SCI(a, k) + '×10' + SUP(u) + '＝<b>' + SCI(a, n) + '</b> 公尺。',
          NUMS([a, n], SL, { neg: true, nice: ['sci'], err: [[H.tup(s, u), '前面的數要在 1 和 10 之間（≥1 而且 ＜10）。', 'sci'], [H.tup(a, u), '小數點往左移了 ' + k + ' 位，次方也要加 ' + k + '。', 'sciexp'], [H.tup(a, u - k), '小數點往左移，次方要變大，不是變小。', 'sciexp']] }), { s: s, u: u });
      } },
      // 頭髮直徑：很小的小數 → 科學記號
      { k: 'wHair', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var c = H.ri(r, 41, 99), a = H.R(c, 10), x = H.R(c, 1000000);
        if (c % 10 === 0) return null;
        return H.Q('小安用顯微鏡量到自己的一根頭髮，直徑大約是 ' + H.toDec(x) + ' 公尺。用科學記號 a×10ⁿ（1≤a＜10）表示，是多少公尺？',
          '小數點往右移 5 位，才會變成 1 和 10 之間的 ' + D(a) + '：往右移 → 次方是負的，所以是 <b>' + SCI(a, -5) + '</b> 公尺。',
          NUMS([a, -5], SL, { neg: true, nice: ['sci'], err: [[H.tup(c, -6), '前面的數要在 1 和 10 之間。', 'sci'], [H.tup(a, -4), '數一數小數點移了幾位：' + H.toDec(x) + ' → ' + D(a) + ' 是 5 位。', 'sciexp'], [H.tup(a, 5), '很小的數，次方是負的。', 'sciexp']] }), { c: c });
      } },
      // 星球距離：比大小（先比次方）
      { k: 'wStar', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var e = H.ri(r, 7, 9), c = [H.ri(r, 11, 39), H.ri(r, 71, 99), H.ri(r, 40, 69), H.ri(r, 71, 99)], ex = [e, e - 1, e - 1, e - 2];
        var names = H.shuffle(['甲星', '乙星', '丙星', '丁星'], r);
        var list = H.shuffle(ALL, r).map(function (i) { return names[i] + ' ' + SCI(H.R(c[i], 10), ex[i]) + ' 公里'; }).join('、');
        return H.Q('天文社整理了四顆星球（虛構）到某座太空站的距離：' + list + '。哪一顆星球離太空站最遠？',
          '科學記號比大小，先比次方：只有' + names[0] + '是 10' + SUP(e) + '，次方最大，所以<b>' + names[0] + '</b>最遠。' + names[1] + '前面的數比較大，但次方小一級，還是比較小。',
          H.mce(names[0], [[names[1], 'scicmp'], [names[2], 'read'], [names[3], 'scicmp']]), { c: c, ex: ex, names: names });
      } },
      // 人口：大數 → 科學記號
      { k: 'wPop', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var p = H.ri(r, 101, 999), e = H.ri(r, 5, 7), a = H.R(p, 100), x = p * Math.pow(10, e - 2);
        if (p % 10 === 0) return null;
        return H.Q('某個城市（虛構）的人口大約是 ' + H.comma(x) + ' 人。用科學記號 a×10ⁿ（1≤a＜10）表示，是多少人？',
          '把小數點往左移 ' + e + ' 位，前面的數才會在 1 和 10 之間：' + H.comma(x) + '＝<b>' + SCI(a, e) + '</b>。',
          NUMS([a, e], SL, { nice: ['sci'], err: [[H.tup(p, e - 2), '前面的數要在 1 和 10 之間。', 'sci'], [H.tup(a, e - 1), '數一數小數點移了幾位：是 ' + e + ' 位。', 'sciexp']] }), { p: p, e: e });
      } },
      // 資料容量：換成同單位再比
      { k: 'wData', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a10 = H.ri(r, 11, 99), m = H.ri(r, 12, 98) * 10, g10 = H.ri(r, 1, 9), k = H.ri(r, 10, 99) * 10000;
        var B = [a10 * 1e7, m * 1e6, g10 * 1e8, k * 1e3], show = [SCI(H.R(a10, 10), 8) + ' 位元組', m + ' MB', D(H.R(g10, 10)) + ' GB', H.comma(k) + ' KB'];
        if (a10 % 10 === 0 || new Set(B).size < 4) return null;
        var names = H.shuffle(['影片', '相簿', '音樂', '簡報'], r), top = B.indexOf(Math.max.apply(null, B));
        return H.Q('電腦裡有四個檔案：' + names.map(function (x, i) { return x + ' ' + show[i]; }).join('、') + '。以 1 KB＝10³ 位元組、1 MB＝10⁶ 位元組、1 GB＝10⁹ 位元組計算，哪一個檔案最大？',
          '全部換成位元組：' + names.map(function (x, i) { return x + ' ' + SCI(H.R(B[i] / 1e7, 10), 8); }).join('、') + '。次方都是 8，再比前面的數，最大的是<b>' + names[top] + '</b>。',
          H.mce(names[top], ALL.filter(function (i) { return i !== top; }).map(function (i) { return [names[i], i ? 'unit' : 'scicmp']; })), { a10: a10, m: m, g10: g10, k: k, names: names });
      } }
    ],
    lit: [{
      id: 'g7a4-L1',
      ctx: { cap: '由大到小排一排', text: '自然課整理了幾種東西的大約大小：',
        table: [['東西', '大約的大小（公尺）'], ['紅血球的直徑', '7×10⁻⁶'], ['沙粒的寬度', '5×10⁻⁴'], ['某種病毒的直徑', '1×10⁻⁷'], ['頭髮的直徑', '8×10⁻⁵'], ['某種細菌的長度', '2×10⁻⁶']],
        src: '表中是示意用的大約值（虛構），不是精確測量資料。' },
      qs: [
        { q: '表中哪一種東西最小？', t: 'mc', d: 1, opts: ['病毒', '細菌', '沙粒', '紅血球'], ov: ['病毒', '細菌', '沙粒', '紅血球'], a: 0, oe: [null, 'read', 'sciexp', 'read'],
          v: { names: ['紅血球', '沙粒', '病毒', '頭髮', '細菌'], c: [7, 5, 1, 8, 2], e: [-6, -4, -7, -5, -6] },
          why: '先比次方：10⁻⁷ 最小（小數點後面有最多個 0），所以病毒最小。' },
        { q: '把「某種細菌的長度」寫成小數，是多少公尺？', t: 'num', d: 2, a: H.R(2, 1000000), nice: 'sci', suf: '公尺', v: { c: 2, e: -6 },
          err: [[H.R(2, 10000000), '10⁻⁶ 是小數點往左移 6 位：0.000002。', 'sciexp'], [H.R(2, 100000), '10⁻⁶ 是小數點往左移 6 位，不是 5 位。', 'sciexp']],
          why: '2×10⁻⁶：把 2 的小數點往左移 6 位，得到 0.000002 公尺。' },
        { q: '把表中五種東西由大到小排列，哪一個正確？', t: 'mc', d: 3,
          opts: ['沙粒＞頭髮＞紅血球＞細菌＞病毒', '頭髮＞紅血球＞沙粒＞細菌＞病毒', '病毒＞紅血球＞細菌＞頭髮＞沙粒', '病毒＞細菌＞紅血球＞頭髮＞沙粒'],
          ov: ['沙粒＞頭髮＞紅血球＞細菌＞病毒', '頭髮＞紅血球＞沙粒＞細菌＞病毒', '病毒＞紅血球＞細菌＞頭髮＞沙粒', '病毒＞細菌＞紅血球＞頭髮＞沙粒'], a: 0, oe: [null, 'scicmp', 'sciexp', 'read'],
          v: { names: ['紅血球', '沙粒', '病毒', '頭髮', '細菌'], c: [7, 5, 1, 8, 2], e: [-6, -4, -7, -5, -6] },
          why: '先比次方：10⁻⁴ ＞ 10⁻⁵ ＞ 10⁻⁶ ＞ 10⁻⁷；紅血球和細菌都是 10⁻⁶，再比前面的數 7 ＞ 2。所以是沙粒＞頭髮＞紅血球＞細菌＞病毒。只看前面的數會排錯。' }
      ]
    }]
  });

  /* ================= g7a5 質數與質因數分解 ================= */
  MG.more('g7a5', {
    gens: [
      // 分組人數：質數不能平均分組
      { k: 'wPrime', d: 1, n: 2, src: 'tpl', f: function (r, H) {
        var p = H.pick(r, [41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]), traps = H.shuffle([49, 51, 57, 69, 77, 87, 91, 93], r).slice(0, 3);
        var sp = function (t) { for (var d = 2; ; d++) if (t % d === 0) return d; };
        return H.Q('學年活動要把參加的同學平均分組：每組人數一樣，不能只分成 1 組，也不能每組只有 1 人。參加人數是下面哪一個時，「沒辦法」這樣分組？',
          '能平均分組＝人數除了 1 和自己，還有別的因數（合數）。' + traps.map(function (t) { return t + '＝' + sp(t) + '×' + (t / sp(t)); }).join('、') + '，都是合數；<b>' + p + '</b> 是質數，只能分 1 組或每組 1 人。',
          H.mce(p, traps.map(function (t) { return [t, 'prime1']; })), { cand: [p].concat(traps) });
      } },
      // 排成長方形隊伍有幾種
      { k: 'wArray', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 0, 4), b = H.ri(r, 0, 2), c = H.ri(r, 0, 1), N = Math.pow(2, a) * Math.pow(3, b) * Math.pow(5, c), tau = (a + 1) * (b + 1) * (c + 1), ans = tau - 2;
        if (N < 24 || N > 120 || tau < 6) return null;
        var p = pf(N)[0][0];
        return H.Q('運動會開幕，' + N + ' 位同學要排成長方形隊伍：每排人數一樣多，至少排 2 排、每排至少 2 人。「' + p + ' 排×' + (N / p) + ' 人」和「' + (N / p) + ' 排×' + p + ' 人」算不同的排法。一共有幾種排法？',
          N + '＝' + pfStr(N) + '，因數有 ' + tau + ' 個：' + divs(N).join('、') + '。排數可以是 1 和 ' + N + ' 以外的每個因數，共 ' + tau + '−2＝<b>' + ans + '</b> 種。',
          NUM(ans, { suf: '種', err: [[tau, '至少 2 排、每排至少 2 人：排數不能是 1 或 ' + N + '。', 'read'], [Math.ceil(ans / 2), '「' + p + ' 排×' + (N / p) + ' 人」和「' + (N / p) + ' 排×' + p + ' 人」算兩種。', 'read']] }), { N: N });
      } },
      // 密碼鎖規則：4 和 9 的倍數判別
      { k: 'wLock', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 1, 9), b = H.ri(r, 0, 9), c = H.ri(r, 0, 9), both = [], only9 = [], only4 = [], unit4 = [];
        for (var d = 0; d <= 9; d++) {
          var f4 = (c * 10 + d) % 4 === 0, f9 = (a + b + c + d) % 9 === 0;
          if (f4 && f9) both.push(d); else if (f9) only9.push(d); else if (f4) only4.push(d);
          if (d % 4 === 0 && !f4) unit4.push(d);
        }
        if (both.length !== 1 || !both[0]) return null;
        var ans = both[0], ers = [];
        if (only9.length) ers.push([only9[0], '各位數字和是 9 的倍數了，但末兩位 ' + c + only9[0] + ' 不是 4 的倍數。', 'divrule']);
        if (only4.length) ers.push([only4[0], '末兩位是 4 的倍數了，但各位數字和不是 9 的倍數。', 'divrule']);
        if (unit4.length) ers.push([unit4[0], '4 的倍數要看末兩位，不是只看個位。', 'divrule']);
        return H.Q('社團置物櫃的密碼是四位數「' + a + b + c + '□」。提示：這個四位數同時是 4 的倍數，也是 9 的倍數。□ 裡的數字是多少？',
          '9 的倍數：' + a + '＋' + b + '＋' + c + '＋□ 要是 9 的倍數；4 的倍數：末兩位「' + c + '□」要是 4 的倍數。兩個都符合的只有 <b>' + ans + '</b>，密碼是 ' + a + b + c + ans + '。',
          NUM(ans, { err: ers }), { a: a, b: b, c: c });
      } },
      // 包裝盒：買幾盒才能排成正方形（完全平方數）
      { k: 'wBox', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var N = H.ri(r, 12, 30), f = pf(N), odd = f.filter(function (x) { return x[1] % 2; }).map(function (x) { return x[0]; });
        var k = odd.reduce(function (s, x) { return s * x; }, 1), rad = f.reduce(function (s, x) { return s * x[0]; }, 1), s = Math.round(Math.sqrt(k * N));
        if (k < 2 || k > 30 || f.length < 2 || f.some(function (x) { return x[0] > 7; })) return null;
        return H.Q('一盒巧克力有 ' + N + ' 顆。阿凱想買好幾盒同樣的巧克力，把全部巧克力排成一個實心的正方形（每排顆數＝排數）。他最少要買幾盒？',
          N + '＝' + pfStr(N) + '。正方形的顆數是完全平方數：每個質因數的次方都要是偶數。' + (odd.length > 1 ? '次方是奇數的質因數再各乘一個：' + odd.join('×') + '＝' + k : '次方是奇數的只有 ' + k + '，再乘一個 ' + k) + '，所以最少買 <b>' + k + '</b> 盒，共 ' + (k * N) + '＝' + s + '×' + s + ' 顆。',
          NUM(k, { suf: '盒', err: [[rad, '次方已經是偶數的質因數，不用再乘。', 'pfmiss'], [N, '買 ' + N + ' 盒也排得出正方形，但不是最少。', 'read']] }), { N: N });
      } }
    ],
    lit: [{
      id: 'g7a5-L1',
      ctx: { cap: '藍色置物櫃', text: '學校走廊有編號 1～60 號的置物櫃，學生會決定照下面的規則漆顏色：',
        table: [['櫃子編號', '顏色'], ['質數', '藍色'], ['其他（包括 1 號）', '白色']], src: '情境是虛構的。' },
      qs: [
        { q: '1～30 號裡，有幾個藍色櫃子？', t: 'num', d: 1, a: H.R(10), suf: '個', v: { lo: 1, hi: 30 },
          err: [[11, '1 不是質數（只有 1 個因數）。', 'prime1'], [9, '2 也是質數（唯一的偶數質數）。', 'prime1']],
          why: '1～30 的質數：2、3、5、7、11、13、17、19、23、29，共 10 個。' },
        { q: '下面哪一個編號的櫃子是藍色？', t: 'mc', d: 2, opts: ['47', '51', '57', '49'], ov: [47, 51, 57, 49], a: 0, oe: [null, 'prime1', 'prime1', 'prime1'], v: { cand: [47, 51, 57, 49] },
          why: '51＝3×17、57＝3×19、49＝7×7 都是合數；47 只有 1 和 47 兩個因數，是質數，所以是藍色。' },
        { q: '60 號櫃子的主人說：「編號是 60 的因數的櫃子，我都各放了一本書。」他一共放了幾本書？', t: 'num', d: 3, a: H.R(12), suf: '本', v: { n: 60 },
          err: [[4, '60＝2²×3×5，因數個數是 (2＋1)×(1＋1)×(1＋1)，要相乘。', 'pfmiss'], [2, '指數要各加 1 再相乘。', 'pfmiss'], [10, '1 和 60 自己也是 60 的因數。', 'read']],
          why: '60＝2²×3×5，因數個數＝(2＋1)×(1＋1)×(1＋1)＝12：1、2、3、4、5、6、10、12、15、20、30、60，共 12 本。' }
      ]
    }]
  });

  /* ================= g7a6 最大公因數與最小公倍數（新寫 4 個；重用 gcd-word 的 6 個歸 C2） ================= */
  MG.more('g7a6', {
    gens: [
      // 三種燈同時亮：最小公倍數
      { k: 'wLight', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var xs = [H.ri(r, 2, 12), H.ri(r, 2, 15), H.ri(r, 2, 20)].sort(function (x, y) { return x - y; }), a = xs[0], b = xs[1], c = xs[2];
        var L = H.lcm(H.lcm(a, b), c), G = H.gcd(H.gcd(a, b), c);
        if (a === b || b === c || L > 120 || L === a * b * c || L === c) return null;
        return H.Q((i ? '路口有三個裝飾燈，第一個每 ' : '聖誕樹上有紅、綠、黃三種燈，紅燈每 ') + a + ' 秒閃一次、' + (i ? '第二個' : '綠燈') + '每 ' + b + ' 秒、' + (i ? '第三個' : '黃燈') + '每 ' + c + ' 秒。三' + (i ? '個' : '種') + '燈剛剛同時閃了一下，至少再過幾秒會再同時閃？',
          '再同時閃的時間要同時是 ' + a + '、' + b + '、' + c + ' 的倍數，最少就是最小公倍數：[' + a + ', ' + b + ', ' + c + ']＝<b>' + L + '</b> 秒。',
          NUM(L, { suf: '秒', err: [[a * b * c, '三個數相乘是公倍數，但不一定是最小的。', 'calc'], [G, '要找的是公倍數，不是公因數。', 'gl']] }), { a: a, b: b, c: c },
          { setupOpts: ['[' + a + ', ' + b + ', ' + c + ']', ['(' + a + ', ' + b + ', ' + c + ')', 'gl'], [a + '×' + b + '×' + c, 'calc']] });
      } },
      // 齒輪再對齊
      { k: 'wGear', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var g = H.ri(r, 2, 8), q = H.ri(r, 2, 5), p = H.ri(r, q + 1, 8), A = g * p, B = g * q, L = g * p * q;
        if (H.gcd(p, q) !== 1 || A > 72 || B < 8) return null;
        var big = !i, ans = big ? q : p;
        return H.Q('兩個咬合的齒輪，大齒輪有 ' + A + ' 齒、小齒輪有 ' + B + ' 齒。從兩個做了記號的齒互相接觸開始轉動，' + (big ? '大' : '小') + '齒輪至少要轉幾圈，這兩個記號齒才會再次接觸？',
          '兩個齒輪轉過的齒數一樣多，而且要同時是 ' + A + ' 和 ' + B + ' 的倍數：[' + A + ', ' + B + ']＝' + L + ' 齒。' + (big ? '大齒輪轉 ' + L + '÷' + A : '小齒輪轉 ' + L + '÷' + B) + '＝<b>' + ans + '</b> 圈。',
          NUM(ans, { suf: '圈', err: [[L, '這是轉過的齒數，題目問的是圈數。', 'unit'], [big ? p : q, '這是另一個齒輪的圈數。', 'setx']] }), { A: A, B: B, big: big },
          { setupOpts: ['[' + A + ', ' + B + ']÷' + (big ? A : B), ['[' + A + ', ' + B + ']÷' + (big ? B : A), 'setx'], ['[' + A + ', ' + B + ']', 'unit']] });
      } },
      // 鋪最大正方形磁磚
      { k: 'wTile', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var g = H.pick(r, [12, 15, 18, 20, 24, 25, 30, 40, 45, 50, 60]), q = H.ri(r, 2, 8), p = H.ri(r, q + 1, 9), L = g * p, W = g * q;
        if (H.gcd(p, q) !== 1 || L > 600) return null;
        var q0 = '一間儲藏室的地板是長 ' + L + ' 公分、寬 ' + W + ' 公分的長方形，要鋪上同樣大小的正方形磁磚，不能切割、也不能留空。', w0 = '磁磚邊長要同時是 ' + L + ' 和 ' + W + ' 的因數，最大就是最大公因數：(' + L + ', ' + W + ')＝' + g + ' 公分。';
        var half = [2, 3, 5].filter(function (d) { return g % d === 0; }).map(function (d) { return g / d; })[0];
        if (!i) return H.Q(q0 + '磁磚的邊長最大可以是幾公分？', w0.replace(g + ' 公分。', '<b>' + g + '</b> 公分。'),
          NUM(g, { suf: '公分', err: [[H.lcm(L, W), '要找的是公因數（能整除長和寬），不是公倍數。', 'gl'], [half, '這也是公因數，但不是最大的。', 'gl']] }), { L: L, W: W, ask: 'side' },
          { setupOpts: ['(' + L + ', ' + W + ')', ['[' + L + ', ' + W + ']', 'gl'], [L + '−' + W, 'calc']] });
        return H.Q(q0 + '如果用邊長最大的磁磚來鋪，一共要鋪幾片？', w0 + '長邊鋪 ' + L + '÷' + g + '＝' + p + ' 片、寬邊鋪 ' + W + '÷' + g + '＝' + q + ' 片，共 ' + p + '×' + q + '＝<b>' + (p * q) + '</b> 片。',
          NUM(p * q, { suf: '片', err: [[p + q, '長邊 ' + p + ' 片、寬邊 ' + q + ' 片，排成長方形要相乘。', 'calc'], [L * W / g, '要除以一片磁磚的面積 ' + g + '×' + g + '。', 'calc']] }), { L: L, W: W, ask: 'count' },
          { setupOpts: ['(' + L + '÷' + g + ')×(' + W + '÷' + g + ')', ['(' + L + '÷' + g + ')＋(' + W + '÷' + g + ')', 'calc'], ['(' + L + '×' + W + ')÷' + g, 'calc']] });
      } },
      // 三條緞帶剪等長最長
      { k: 'wRibbon', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var g = H.ri(r, 6, 20), xs = [H.ri(r, 2, 12), H.ri(r, 2, 12), H.ri(r, 2, 12)].sort(function (x, y) { return x - y; }), p = xs[0], q = xs[1], s = xs[2];
        if (p === q || q === s || H.gcd(H.gcd(p, q), s) !== 1 || g * s > 240) return null;
        var a = g * p, b = g * q, c = g * s, gab = H.gcd(a, b), L3 = H.lcm(H.lcm(a, b), c);
        if (gab === g && H.gcd(b, c) === g) return null;   // 至少有一對的公因數比較大，錯答才看得出「只看兩條」
        var q0 = '手作課有三條緞帶，長度分別是 ' + a + '、' + b + '、' + c + ' 公分。要把三條都剪成一樣長的小段，而且都不能有剩。', w0 = '每段長度要同時是 ' + a + '、' + b + '、' + c + ' 的因數，最長就是最大公因數 (' + a + ', ' + b + ', ' + c + ')＝' + g + ' 公分。';
        var two = gab !== g ? gab : H.gcd(b, c), pr = gab !== g ? a + ', ' + b : b + ', ' + c;   // 「只看兩條」錯式用公因數比較大的那一對（E 包 12-03 修：原本固定寫 (a, b)，gab＝g 時錯式算出來跟正解一樣）
        if (!i) return H.Q(q0 + '每一小段最長可以是幾公分？', w0.replace(g + ' 公分。', '<b>' + g + '</b> 公分。'),
          NUM(g, { suf: '公分', err: [[two, '三條都要剛好剪完，要找三個數的公因數，不是只看兩條。', 'read'], [L3, '每段要比緞帶短：找公因數，不是公倍數。', 'gl']] }), { a: a, b: b, c: c, ask: 'len' },
          { setupOpts: ['(' + a + ', ' + b + ', ' + c + ')', ['[' + a + ', ' + b + ', ' + c + ']', 'gl'], ['(' + pr + ')', 'read']] });
        return H.Q(q0 + '每一段都剪到最長時，三條一共可以剪成幾段？', w0 + '共 (' + a + '＋' + b + '＋' + c + ')÷' + g + '＝' + p + '＋' + q + '＋' + s + '＝<b>' + (p + q + s) + '</b> 段。',
          NUM(p + q + s, { suf: '段', err: [[g, '這是每一段的長度，題目問一共幾段。', 'setx'], [H.R(a + b + c, two), '三條都要剛好剪完，每段長度要用三個數的最大公因數。', 'read']] }), { a: a, b: b, c: c, ask: 'count' },
          { setupOpts: ['(' + a + '＋' + b + '＋' + c + ')÷(' + a + ', ' + b + ', ' + c + ')', ['(' + a + ', ' + b + ', ' + c + ')', 'setx'], ['(' + a + '＋' + b + '＋' + c + ')÷(' + pr + ')', 'read']] });
      } }
    ],
    lit: [{
      id: 'g7a6-L1',
      ctx: { cap: '社區運動會', text: '社區運動會（虛構）要分隊比賽，也要準備點心：',
        table: [['項目', '數量'], ['報名的大人', '72 人'], ['報名的小朋友', '48 人'], ['餅乾', '一包 8 片'], ['果汁', '一箱 12 瓶']], src: '情境和數字都是虛構的。' },
      qs: [
        { q: '每一隊的大人人數一樣、小朋友人數也一樣，而且每個人都要分到隊伍裡。最多可以分成幾隊？', t: 'num', d: 1, a: H.R(24), suf: '隊', v: { a: 72, b: 48 },
          err: [[144, '隊數要能整除 72 和 48：找最大公因數，不是最小公倍數。', 'gl'], [12, '12 也是公因數，但不是最大的。', 'gl']],
          why: '隊數要同時是 72 和 48 的因數：72＝2³×3²、48＝2⁴×3，最大公因數＝2³×3＝24，最多分 24 隊。' },
        { q: '照上一題分成最多隊時，每一隊有幾人？', t: 'mc', d: 2, opts: ['5', '24', '2', '3'], ov: [5, 24, 2, 3], a: 0, oe: [null, 'setx', 'read', 'read'], v: { a: 72, b: 48 },
          why: '每隊大人 72÷24＝3 人、小朋友 48÷24＝2 人，共 5 人。' },
        { q: '主辦單位想讓餅乾的片數和果汁的瓶數一樣多，而且都整包、整箱買。最少要買幾包餅乾？', t: 'num', d: 3, a: H.R(3), suf: '包', v: { c: 8, j: 12 },
          err: [[24, '24 是片數，題目問要買幾包。', 'setx'], [2, '這是果汁的箱數。', 'setx'], [4, '要找公倍數（一樣多的數量），不是公因數。', 'gl']],
          why: '片數要同時是 8 和 12 的倍數，最少是 [8, 12]＝24 片，餅乾要買 24÷8＝3 包（果汁 2 箱）。' }
      ]
    }]
  });

  /* ================= g7a7 分數的四則運算 ================= */
  MG.more('g7a7', {
    gens: [
      // 蛋糕分享
      { k: 'wCake', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var ds = [2, 3, 4, 6, 8, 12], b = H.pick(r, ds), d = H.pick(r, ds), x = H.R(H.ri(r, 1, b - 1), b), y = H.R(H.ri(r, 1, d - 1), d);
        if (b === d || x[1] !== b || y[1] !== d) return null;
        var ans = H.sub(H.sub(1, x), y); if (H.cmp(ans, 0) <= 0) return null;
        var bad = H.R(x[0] + y[0], b + d);
        return H.Q('一個蛋糕，姊姊吃了 ' + F(x) + ' 個，弟弟吃了 ' + F(y) + ' 個。還剩下幾分之幾個蛋糕？',
          '先通分再減：1−' + F(x) + '−' + F(y) + '＝<b>' + F(ans) + '</b>（個）。',
          NUM(ans, { fr: 1, err: [[H.sub(1, bad), '分母不同要先通分，不能分子加分子、分母加分母。', 'fradd'], [H.add(x, y), '這是兩人吃掉的，題目問剩下的。', 'setx']] }), { x: x, y: y },
          { setupOpts: ['1−' + F(x) + '−' + F(y), [F(x) + '＋' + F(y), 'setx'], ['1−[[' + (x[0] + y[0]) + '/' + (b + d) + ']]', 'fradd']] });
      } },
      // 食譜份量
      { k: 'wRecipe', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var f = H.pick(r, [H.R(1, 2), H.R(3, 4), H.R(2, 3), H.R(3, 2), H.R(5, 4), H.R(4, 3), H.R(5, 6)]), m = H.pick(r, [2, 3, 5, 6, 8, 10]), ans = H.mul(f, H.R(m, 4)), ing = i ? '麵粉' : '牛奶';
        if (!H.nice(ans)) return null;
        return H.Q('一份鬆餅食譜是 4 人份，要用' + ing + ' ' + F(f, 'mixed') + ' 杯。小琪要做 ' + m + ' 人份，需要' + ing + '幾杯？',
          '1 人份要 ' + F(f) + '÷4＝' + F(H.div(f, 4)) + ' 杯，' + m + ' 人份：' + F(H.div(f, 4)) + '×' + m + '＝<b>' + F(ans, 'mixed') + '</b> 杯。',
          NUM(ans, { suf: '杯', mixed: true, err: [[H.mul(f, H.R(4, m)), '人數變成 ' + m + ' 人，要乘 [[' + m + '/4]]，不是乘 [[4/' + m + ']]。', 'frdiv'], [H.mul(f, m), '食譜是 4 人份，要先除以 4。', 'read']] }), { f: f, m: m },
          { setupOpts: [F(f) + '÷4×' + m, [F(f) + '×4÷' + m, 'frdiv'], [F(f) + '×' + m, 'read']] });
      } },
      // 水塔排水，水位每分鐘變化
      { k: 'wTide', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var f = H.pick(r, [H.R(1, 2), H.R(3, 4), H.R(2, 3), H.R(5, 6), H.R(3, 2), H.R(5, 4)]), h = H.pick(r, [H.R(3, 2), H.R(5, 2), H.R(4, 3), H.R(5, 3), H.R(9, 4), H.R(7, 3), H.R(8, 3)]);
        var ans = H.mul(H.mul(f, -1), h), w = Math.floor(h[0] / h[1]), part = H.sub(h, w);
        if (!H.nice(ans)) return null;
        return H.Q('清洗水塔時打開排水口，水位每分鐘變化 −' + F(f) + ' 公分。經過 ' + F(h, 'mixed') + ' 分鐘，水位一共變化多少公分？',
          '(−' + F(f) + ')×' + F(h, 'mixed') + '：帶分數先化成假分數 ' + F(h) + '，再相乘：(−' + F(f) + ')×' + F(h) + '＝<b>' + F(ans) + '</b> 公分（負號表示下降）。',
          NUM(ans, { neg: true, suf: '公分', fr: 1, err: [[H.mul(f, h), '水位在下降，變化是負的。', 'frsg'], [H.mul(-1, H.add(H.mul(f, w), part)), '帶分數要先化成假分數再乘，不能只拿整數部分去乘。', 'frmix']] }), { f: f, h: h },
          { setupOpts: ['(−' + F(f) + ')×' + F(h, 'mixed'), [F(f) + '×' + F(h, 'mixed'), 'frsg'], ['(−' + F(f) + ')÷' + F(h, 'mixed'), 'frdiv']] });
      } },
      // 平均溫度（小數、負數）
      { k: 'wAvgF', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var m = H.R(H.ri(r, -8, 8), 4), t1 = H.add(m, H.R(H.ri(r, -12, 12), 4)), t2 = H.add(m, H.R(H.ri(r, -12, 12), 4)), t3 = H.sub(H.sub(H.mul(m, 3), t1), t2), ts = [t1, t2, t3];
        if (H.eq(m, 0) || !ts.some(neg) || ts.some(function (t) { return H.eq(t, 0) || H.cmp(H.mul(t, t), 64) > 0; })) return null;
        var sum = H.mul(m, 3), abs = ts.reduce(function (s, t) { return H.add(s, neg(t) ? H.mul(t, -1) : t); }, 0);
        return H.Q('某個山區（虛構）連續三天中午的氣溫是 ' + ts.map(function (t) { return D(t) + '°C'; }).join('、') + '。這三天的平均氣溫是幾度？',
          '(' + ts.map(PD).join('＋') + ')÷3＝' + PD(sum) + '÷3＝<b>' + D(m) + '</b>°C。',
          NUM(m, { neg: true, suf: '°C', err: [[sum, '加完還要除以 3。', 'calc'], [H.div(abs, 3), '負的溫度要用負數加。', 'frsg']] }), { t: ts },
          { setupOpts: ['(' + ts.map(PD).join('＋') + ')÷3', [ts.map(PD).join('＋') + '÷3', 'order'], ['(' + ts.map(PD).join('＋') + ')×3', 'calc']] });
      } },
      // 跑步圈數
      { k: 'wLap', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var c = H.pick(r, [200, 250, 400]), d = H.pick(r, [2, 4, 5, 8]), w = H.ri(r, 1, 4), nn = H.ri(r, 1, d - 1), d2 = H.pick(r, [2, 4, 5, 8]);
        if (H.gcd(nn, d) !== 1) return null;
        var h = H.R(w * d + nn, d), e = H.R(H.ri(r, 1, d2 - 1), d2), left = H.sub(h, e), ans = H.mul(left, c);
        if (H.cmp(left, 1) < 0 || H.R(ans)[1] !== 1) return null;
        return H.Q('操場一圈是 ' + c + ' 公尺。小華跑了 ' + F(h, 'mixed') + ' 圈，小明比小華少跑 ' + F(e) + ' 圈。小明跑了多少公尺？',
          '小明跑了 ' + F(h, 'mixed') + '−' + F(e) + '＝' + F(left, 'mixed') + ' 圈；' + F(left) + '×' + c + '＝<b>' + F(ans) + '</b> 公尺。',
          NUM(ans, { suf: '公尺', err: [[H.mul(H.add(h, e), c), '「少跑」要用減的。', 'setup'], [H.mul(H.sub(H.R(w * nn, d), e), c), F(h, 'mixed') + ' 是 ' + w + '＋' + F(H.R(nn, d)) + '，不是 ' + w + '×' + F(H.R(nn, d)) + '。', 'frmix']] }), { c: c, h: h, e: e },
          { setupOpts: ['(' + F(h, 'mixed') + '−' + F(e) + ')×' + c, ['(' + F(h, 'mixed') + '＋' + F(e) + ')×' + c, 'setup'], [F(h, 'mixed') + '−' + F(e) + '×' + c, 'order']] });
      } },
      // 零用錢分配（剩下的幾分之幾）
      { k: 'wAllow', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var q = H.pick(r, [3, 4, 5]), p = H.ri(r, 1, q - 1), s = H.pick(r, [2, 3, 4, 5]), t = H.ri(r, 1, s - 1), M = H.ri(r, 1, 30) * q * s * 10;
        if (H.gcd(p, q) !== 1 || H.gcd(t, s) !== 1 || M < 300 || M > 2000) return null;
        var sv = H.R(p, q), bk = H.R(t, s), rem = H.mul(M, H.sub(1, sv)), ans = H.mul(rem, bk);
        return H.Q('小靜這個月有零用錢 ' + M + ' 元，先存下 ' + F(sv) + '，剩下的錢有 ' + F(bk) + ' 拿去買書。她買書花了多少元？',
          '剩下全部的 1−' + F(sv) + '＝' + F(H.sub(1, sv)) + '：' + M + '×' + F(H.sub(1, sv)) + '＝' + F(rem) + ' 元；買書：' + F(rem) + '×' + F(bk) + '＝<b>' + F(ans) + '</b> 元。',
          NUM(ans, { suf: '元', err: [[H.mul(M, bk), '是「剩下的」' + F(bk) + '，不是全部的 ' + F(bk) + '。', 'read'], [H.mul(H.mul(M, sv), bk), '存下的錢沒有拿去買書，要先算剩下多少。', 'read']] }), { M: M, sv: sv, bk: bk },
          { setupOpts: [M + '×(1−' + F(sv) + ')×' + F(bk), [M + '×' + F(bk), 'read'], [M + '×' + F(sv) + '×' + F(bk), 'read']] });
      } }
    ],
    lit: [{
      id: 'g7a7-L1',
      ctx: { cap: '鬆餅食譜', text: '小琪的鬆餅食譜（4 人份）：',
        table: [['材料', '麵粉', '牛奶', '砂糖', '雞蛋'], ['用量', '1[[1/2]] 杯', '[[3/4]] 杯', '[[1/3]] 杯', '2 顆']], src: '食譜是虛構的。' },
      qs: [
        { q: '只做 2 人份，需要牛奶幾杯？', t: 'num', d: 1, a: H.R(3, 8), suf: '杯', fr: 1, v: { f: [3, 4], m: 2 },
          err: [[H.R(3, 2), '2 人份比 4 人份少：要除以 2，不是乘 2。', 'frdiv']], why: '2 人份是 4 人份的一半：[[3/4]]÷2＝[[3/8]] 杯。' },
        { q: '要做 6 人份，需要麵粉幾杯？', t: 'num', d: 2, a: H.R(9, 4), suf: '杯', mixed: true, v: { f: [3, 2], m: 6 },
          err: [[H.R(3, 4), '1[[1/2]] 是 1＋[[1/2]]＝[[3/2]]，不是 1×[[1/2]]。', 'frmix'], [3, '6 人份是 4 人份的 [[6/4]]＝[[3/2]] 倍，不是 2 倍。', 'calc']],
          why: '1[[1/2]]＝[[3/2]]，6 人份是 4 人份的 [[3/2]] 倍：[[3/2]]×[[3/2]]＝[[9/4]]＝2[[1/4]] 杯。' },
        { q: '家裡只剩 1 杯砂糖（其他材料都夠），最多可以做幾人份？', t: 'mc', d: 3, opts: ['12', '3', '[[4/3]]', '[[1/12]]'], ov: [12, 3, H.R(4, 3), H.R(1, 12)], a: 0, oe: [null, 'setx', 'frdiv', 'frdiv'],
          v: { sugar: [1, 3], cup: 1 }, why: '1 人份要 [[1/3]]÷4＝[[1/12]] 杯砂糖，1÷[[1/12]]＝1×12＝12 人份（也就是 3 份食譜×4 人）。' }
      ]
    }]
  });

  /* ================= g7a8 指數律 ================= */
  MG.more('g7a8', {
    gens: [
      // 紙對摺層數
      { k: 'wFold', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 2, 5), b = H.ri(r, 2, 5);
        if (a + b === a * b || a + b > 7) return null;   // 一張紙實際上摺不到 8 次以上
        var show = function (s) { return s.replace(/\^(\d+)/, function (m, e) { return SUP(e); }); };
        return H.Q('一張紙對摺 1 次變 2 層，對摺 ' + a + ' 次有 2' + SUP(a) + ' 層。把它再接著對摺 ' + b + ' 次，一共有幾層？',
          '再摺 ' + b + ' 次，每摺一次層數變 2 倍：2' + SUP(a) + '×2' + SUP(b) + '＝<b>2' + SUP(a + b) + '</b> 層（同底數相乘，指數相加）。',
          H.mce('2^' + (a + b), [['2^' + (a * b), 'explaw'], ['4^' + (a + b), 'expbase'], ['2^' + (2 * (a + b)), 'powmul'], ['2^' + (a + b - 1), 'calc']], show), { a: a, b: b });
      } },
      // 細胞分裂
      { k: 'wCell', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var m = H.ri(r, 3, 9), n = H.ri(r, 2, 6);
        if (m === n) return null;
        return H.Q('培養皿裡有 2' + SUP(m) + ' 個細胞（虛構的實驗）。每個細胞都再分裂 ' + n + ' 次（每次一個變兩個），最後一共有 2 的幾次方個細胞？',
          '每個細胞分裂 ' + n + ' 次變成 2' + SUP(n) + ' 個，所以一共 2' + SUP(m) + '×2' + SUP(n) + '＝2' + SUP(m + n) + '：同底數相乘，指數相加，答案是 <b>' + (m + n) + '</b>。',
          NUM(m + n, { err: [[m * n, '同底數相乘是指數相加，不是相乘。', 'explaw'], [n, '別忘了原本就有 2' + SUP(m) + ' 個。', 'read']] }), { m: m, n: n },
          { setupOpts: ['2' + SUP(m) + '×2' + SUP(n), ['(2' + SUP(m) + ')' + SUP(n), 'explaw'], ['2' + SUP(m) + '＋2' + SUP(n), 'calc']] });
      } },
      // 傳訊息一傳三
      { k: 'wMsg', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var a = H.ri(r, 5, 9), b = H.ri(r, 2, a - 2), ans = Math.pow(3, a - b);
        if (a - b > 5) return null;
        return H.Q('傳訊息遊戲：第 1 輪由 1 人傳給 3 人；之後每一輪，上一輪收到的每個人都再傳給 3 個新的人，所以第 n 輪收到訊息的有 3ⁿ 人。第 ' + a + ' 輪收到訊息的人數是第 ' + b + ' 輪的幾倍？',
          '3' + SUP(a) + '÷3' + SUP(b) + '＝3' + SUP(a - b) + '＝<b>' + ans + '</b>：同底數相除，指數相減。',
          NUM(ans, { suf: '倍', err: [[3 * (a - b), '3' + SUP(a - b) + ' 是 ' + (a - b) + ' 個 3 相乘，不是 3×' + (a - b) + '。', 'powmul'], [a - b, '這是指數，題目問幾倍。', 'setx']].concat(a % b ? [] : [[Math.pow(3, a / b), '同底數相除是指數相減，不是相除。', 'explaw']]) }), { a: a, b: b },
          { setupOpts: ['3' + SUP(a) + '÷3' + SUP(b), ['3' + SUP(a) + '×3' + SUP(b), 'explaw'], ['3' + SUP(a) + '−3' + SUP(b), 'calc']] });
      } }
    ],
    lit: [{
      id: 'g7a8-L1',
      ctx: { cap: '細菌培養紀錄', text: '實驗課（虛構）觀察一種細菌，數量每小時變成 2 倍：',
        table: [['經過時間（小時）', '0', '1', '2', '3'], ['細菌數（個）', '2³', '2⁴', '2⁵', '2⁶']], src: '實驗和數字都是虛構的。' },
      qs: [
        { q: '經過 3 小時的細菌數，是一開始的幾倍？', t: 'num', d: 1, a: H.R(8), suf: '倍', v: { e0: 3, e1: 6 },
          err: [[2, '2⁶÷2³ 是指數相減：2³，不是 2 的 (6÷3) 次方。', 'explaw'], [3, '3 是指數，2³ 才是倍數。', 'setx']], why: '2⁶÷2³＝2⁶⁻³＝2³＝8 倍。' },
        { q: '照這樣下去，經過 10 小時，細菌數是 2 的幾次方？', t: 'num', d: 2, a: H.R(13), v: { e0: 3, h: 10 },
          err: [[30, '每小時乘 2：2³×2¹⁰，指數要相加。', 'explaw'], [10, '別忘了一開始就有 2³ 個。', 'read']], why: '2³×2¹⁰＝2¹³，是 2 的 13 次方。' },
        { q: '經過 10 小時的細菌數，是經過 4 小時的幾倍？', t: 'mc', d: 3, opts: ['64', '6', '128', '32'], ov: [64, 6, 128, 32], a: 0, oe: [null, 'setx', 'calc', 'calc'], v: { e0: 3, h1: 10, h2: 4 },
          why: '10 小時是 2¹³、4 小時是 2⁷：2¹³÷2⁷＝2⁶＝64 倍（也可以想成多了 6 個小時，每小時 2 倍）。' }
      ]
    }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
