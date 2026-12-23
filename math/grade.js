/* math/grade.js — 五上（2026-12-07 整冊；單元七〈線對稱圖形〉2026-11-24 先上）／五下／六上／六下數學（康軒，2026-11-06）的題目引擎。純函式：瀏覽器（window.MG）與 Node（require）共用，不碰 DOM／localStorage。
   單元清單（BOOKS）依 115 學年度屏東縣國小公開的康軒數學領域教學計畫（見 README）；全部「待課本核對」，重點與題目都是原創。
   資料：math/grade/<單元id>.js 呼叫 MG.unit({id, cards, gens})：
     cards：[{t:一句白話重點, ex:例題＋完整算法, why:公式為什麼, svg?:圖}]（字串可用 [[n/d]] 畫上下排分數、w[[n/d]] 帶分數）
     gens ：[{k:代號, d:1|2|3, n:題數, f:function (r, H) → 題目}]；r＝固定種子亂數（單元id＋k＋第幾題），同一題每次都一樣（錯題 id 不會變）
            ext:true＝延伸題（可能超出課本範圍；同 mindmap 的 ext）：只在練習、錯題重做出現並標「延伸」，不進單元測驗／總複習（exam）和段考複習（網站根目錄 exam.js）
   題目：{q:題目, t:'num'|'nums'|'mc'|'set', why:解說, v:驗算用參數, svg?, ...}
     num ：a＝有理數 [分子,分母]；form 'f'＝分數格（整數＋分子／分母），否則一格（可打 12、0.5、3/4、1又3/4）；suf＝格子後面的單位；
           simp＝要最簡分數（一樣大但沒約分→提醒、不算對錯）；mixed＝要帶分數；fr＝一格作答、但「正確答案」用分數顯示（num／nums 都可用；國一，2026-12-03）；err＝[[常見錯答, 說明]]
     nums：a＝[有理數…]、labels＝每格後面的字（例 ['時','分']）；pre＝每格前面的字（例 ['x＝','y＝']，可不寫）
     mc  ：opts＝選項（第 0 個不一定是答案，a＝正解索引）、ov＝選項的值（驗算用）；畫面依題目 id 固定打散
     set ：opts、a＝[正解索引…]、ov；全部選對才算對，漏選（選的都對）只提醒、不算對錯
     ex  ：算式格（國二起，2026-12-23）：根式、多項式、因式分解、π 的倍數、兩個解、比；a＝答案字串陣列，寫法見 H.ex；等值都算對，沒化簡只提醒。作答格和小鍵盤在 grade/g8-ui.js
   判分照分數頁（math/paper.js）：等值都算對（0.5＝[[1/2]]、沒約分的分數），題目要最簡分數時「一樣大了，但還可以再約分」只提醒。
   驗算：test/math-grade.test.js 用 test/mg-verify/<單元id>.js 的另一種算法逐題比對答案。
   國一（g7a／g7b，2026-12-03，docs/G7_MATH_SPEC.md §4-2 E1～E13；格式與範例見 math/grade/G7_FORMAT.md）：
     負數輸入（neg:true 顯示 ± 鈕）、err 第 3 欄＝錯誤類型 e（mc 用 oe）、nums form 'lin'／'pt'、新題型 grid（點格子）、
     素養題組 lit、應用題作者 MG.more、理解關卡 checks、段考模擬 mock、H.nice、label「七上 1-2」、國一錯題 p（q 30 字＋e）。
     五六年級題目、紀錄格式不變。 */
(function (root) {
  'use strict';
  // units 每格：[id, 名稱]；國一多第 3 欄＝章節碼、第 4 欄＝三家版本對照 {k 康軒, h 翰林, n 南一}（待課本目錄核對）；ch＝章名
  var V3 = function (k, h, n) { return { k: k, h: h || k, n: n || k }; }, V2 = function (h, k) { return { k: k || h, h: h, n: '未查' }; };   // V2（翰林, 康軒）＝國二、國三：南一的課程計畫還沒查
  var BOOKS = [
    { id: 'g5a', name: '五上', units: [['g5a1', '多位小數與加減'], ['g5a2', '因數與公因數'], ['g5a3', '倍數與公倍數'], ['g5a4', '擴分、約分與通分'], ['g5a5', '多邊形與扇形'], ['g5a6', '異分母分數的加減'], ['g5a7', '線對稱圖形'], ['g5a8', '整數四則運算'], ['g5a9', '面積'], ['g5a10', '柱體、錐體和球']] },
    { id: 'g5b', name: '五下', units: [['g5b1', '體積'], ['g5b2', '分數的計算'], ['g5b3', '容積'], ['g5b4', '小數的乘法'], ['g5b5', '大數與折線圖'], ['g5b6', '整數、小數除以整數'], ['g5b7', '表面積'], ['g5b8', '比率與百分率'], ['g5b9', '時間的乘除'], ['g5b10', '生活中的大單位']] },
    { id: 'g6a', name: '六上', units: [['g6a1', '最大公因數與最小公倍數'], ['g6a2', '分數除法'], ['g6a3', '數量關係'], ['g6a4', '小數除法'], ['g6a5', '比與比值'], ['g6a6', '圓周長與扇形周長'], ['g6a7', '圓面積與扇形面積'], ['g6a8', '認識速率'], ['g6a9', '放大圖、縮圖與比例尺']] },
    { id: 'g6b', name: '六下', units: [['g6b1', '小數與分數的計算'], ['g6b2', '速率的應用'], ['g6b3', '柱體體積與表面積'], ['g6b4', '基準量與比較量'], ['g6b5', '怎樣解題'], ['g6b6', '圓形圖']] },
    { id: 'g7a', name: '七上', ch: ['整數與數線', '因數分解與分數運算', '一元一次方程式'],
      units: [['g7a1', '負數與數線', '1-1', V3('1-1')], ['g7a2', '整數的加減', '1-2', V3('1-2')], ['g7a3', '整數的乘除與四則運算', '1-3', V3('1-3')], ['g7a4', '指數與科學記號', '1-4', V3('1-4')],
        ['g7a5', '質數與質因數分解', '2-1', V3('2-1')], ['g7a6', '最大公因數與最小公倍數', '2-2', V3('2-2')], ['g7a7', '分數的四則運算', '2-3', V3('2-3')], ['g7a8', '指數律', '2-4', V3('2-4')],
        ['g7a9', '代數式與化簡', '3-1', V3('3-1')], ['g7a10', '解一元一次方程式', '3-2', V3('3-2')], ['g7a11', '一元一次方程式的應用', '3-3', V3('3-3')]] },
    { id: 'g7b', name: '七下', ch: ['二元一次聯立方程式', '直角坐標與二元一次方程式的圖形', '比與比例', '一元一次不等式', '統計', '生活中的幾何'],
      units: [['g7b1', '二元一次方程式', '1-1', V3('1-1')], ['g7b2', '解二元一次聯立方程式', '1-2', V3('1-2')], ['g7b3', '聯立方程式的應用', '1-3', V3('1-3')],
        ['g7b4', '直角坐標平面', '2-1', V3('2-1')], ['g7b5', '二元一次方程式的圖形', '2-2', V3('2-2')], ['g7b6', '比例式', '3-1', V3('3-1')], ['g7b7', '正比與反比', '3-2', V3('3-2')],
        ['g7b8', '一元一次不等式與解的圖示', '4-1', V3('4-1')], ['g7b9', '解一元一次不等式與應用', '4-2', V3('4-2')], ['g7b10', '統計圖表', '5-1', V3('5-1', '第5章')], ['g7b11', '統計數據', '5-2', V3('5-1', '第5章')],
        ['g7b12', '幾何符號與垂直', '6-1', V3('6-1', '第6章')], ['g7b13', '線對稱', '6-2', V3('6-1', '第6章')], ['g7b14', '三視圖', '6-3', V3('6-1', '第6章')]] },
    // 國二、國三（2026-12-23）：單元名、順序＝動畫登記表 math/anim/reg-g8.js、reg-g9.js（翰林 115 學年度）；章節碼沒有「-」＝整章不分節
    { id: 'g8a', name: '八上', ch: ['乘法公式與多項式', '二次方根與畢氏定理', '因式分解', '一元二次方程式', '統計資料處理'],
      units: [['g8a1', '乘法公式', '1-1', V2('1-1')], ['g8a2', '多項式的加減', '1-2', V2('1-2')], ['g8a3', '多項式的乘除', '1-3', V2('1-3')], ['g8a4', '二次方根的意義', '2-1', V2('2-1')],
        ['g8a5', '根式的運算', '2-2', V2('2-2')], ['g8a6', '畢氏定理', '2-3', V2('2-3')], ['g8a7', '提公因式與乘法公式作因式分解', '3-1', V2('3-1')], ['g8a8', '利用十字交乘法因式分解', '3-2', V2('3-2')],
        ['g8a9', '因式分解法解一元二次方程式', '4-1', V2('4-1')], ['g8a10', '配方法與公式解', '4-2', V2('4-2')], ['g8a11', '應用問題', '4-3', V2('4-3')], ['g8a12', '統計資料處理', '5', V2('第5章')]] },
    { id: 'g8b', name: '八下', ch: ['數列與級數', '線型函數與其圖形', '三角形的性質與尺規作圖', '平行與四邊形'],
      units: [['g8b1', '認識數列與等差數列', '1-1', V2('1-1')], ['g8b2', '等差級數', '1-2', V2('1-2')], ['g8b3', '等比數列', '1-3', V2('1-3')], ['g8b4', '線型函數與其圖形', '2', V2('第2章')],
        ['g8b5', '內角與外角', '3-1', V2('3-1')], ['g8b6', '基本的尺規作圖', '3-2', V2('3-2')], ['g8b7', '三角形的全等性質', '3-3', V2('3-3')], ['g8b8', '中垂線與角平分線性質', '3-4', V2('3-4')],
        ['g8b9', '三角形的邊角關係', '3-5', V2('3-5')], ['g8b10', '平行線與截角性質', '4-1', V2('4-1')], ['g8b11', '平行四邊形', '4-2', V2('4-2')], ['g8b12', '特殊四邊形', '4-3', V2('4-3')]] },
    { id: 'g9a', name: '九上', ch: ['相似形與三角比', '圓形', '推理證明與三角形的心'],
      units: [['g9a1', '連比', '1-1', V2('1-1')], ['g9a2', '比例線段', '1-2', V2('1-2')], ['g9a3', '相似多邊形', '1-3', V2('1-3')], ['g9a4', '相似三角形的應用與三角比', '1-4', V2('1-4')],
        ['g9a5', '點、線、圓', '2-1', V2('2-1')], ['g9a6', '圓心角與圓周角', '2-2', V2('2-2')], ['g9a7', '推理證明', '3-1', V2('3-1')], ['g9a8', '三角形的外心、內心與重心', '3-2', V2('3-2')]] },
    { id: 'g9b', name: '九下', ch: ['二次函數', '統計與機率', '立體圖形'],
      units: [['g9b1', '基本二次函數的圖形', '1-1', V2('1-1')], ['g9b2', '二次函數圖形與最大值、最小值', '1-2', V2('1-2', '1-1')], ['g9b3', '四分位數與盒狀圖', '2-1', V2('2-1')], ['g9b4', '機率', '2-2', V2('2-2')],
        ['g9b5', '立體圖形', '3', V2('第3章', '3-1')]] }
  ];
  // EXTRA＝不算「一冊上線」的單元（沒有總複習、不進 MG_BOOKS；units 第 3 欄＝課本單元號）。2026-11-24～12-06 放五上單元七，12-07 五上整冊進 BOOKS 後清空（g5a7 的 k、題號不變）
  var EXTRA = [];
  var ROUND = 15, TEST_N = 20, REVIEW_N = 30, PASS = 80;
  var NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

  // ================= 有理數（整數分子分母，不走浮點）=================
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function R(n, d) {
    if (Array.isArray(n)) return R(n[0], n[1]);
    d = d == null ? 1 : d;
    if (!d || !isFinite(n) || !isFinite(d) || Math.floor(n) !== n || Math.floor(d) !== d) throw new Error('bad rational ' + n + '/' + d);
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1; return [n / g, d / g];
  }
  var add = function (a, b) { a = R(a); b = R(b); return R(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); };
  var sub = function (a, b) { a = R(a); b = R(b); return R(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); };
  var mul = function (a, b) { a = R(a); b = R(b); return R(a[0] * b[0], a[1] * b[1]); };
  var div = function (a, b) { a = R(a); b = R(b); if (!b[0]) throw new Error('÷0'); return R(a[0] * b[1], a[1] * b[0]); };
  var eq = function (a, b) { a = R(a); b = R(b); return a[0] === b[0] && a[1] === b[1]; };
  var cmp = function (a, b) { a = R(a); b = R(b); var x = a[0] * b[1] - b[0] * a[1]; return x > 0 ? 1 : x < 0 ? -1 : 0; };
  // 小數字串 → 有理數（'3.14' → [157,50]）；不是小數回 null
  function fromDec(s) {
    s = String(s).trim(); var m = /^(-?)(\d*)(?:\.(\d+))?$/.exec(s); if (!m || (!m[2] && !m[3])) return null;
    var f = m[3] || '', p = Math.pow(10, f.length); return R((m[1] ? -1 : 1) * (parseInt(m[2] || '0', 10) * p + parseInt(f || '0', 10)), p);
  }
  // 有理數 → 小數字串（有限小數才有；不然 null）
  function toDec(r) {
    r = R(r); var d = r[1], k = 0; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; if (d !== 1) return null;
    var den = r[1], neg = r[0] < 0, n = Math.abs(r[0]), ip = Math.floor(n / den), rem = n % den, s = '';
    while (rem && k < 20) { rem *= 10; s += Math.floor(rem / den); rem %= den; k++; }
    return (neg ? '-' : '') + ip + (s ? '.' + s : '');
  }
  // 顯示：整數 → '12'；其他 → '[[3/4]]'（mixed → '1[[3/4]]'）；dec → 小數
  // 負數一律用 U+2212「−」（國一規格 §4-3；五六年級題目沒有負數，畫面不變）
  function fmt(r, how) {
    r = R(r); if (r[0] < 0) return '−' + fmt([-r[0], r[1]], how);
    if (r[1] === 1) return String(r[0]);
    if (how === 'dec') { var s = toDec(r); if (s) return s; }
    if (how === 'mixed' && Math.abs(r[0]) > r[1]) { var w = Math.floor(r[0] / r[1]); return w + '[[' + (r[0] - w * r[1]) + '/' + r[1] + ']]'; }
    return '[[' + r[0] + '/' + r[1] + ']]';
  }
  var fr = function (n, d) { return '[[' + n + '/' + d + ']]'; };
  function comma(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  // ================= 亂數（同一題每次一樣）=================
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = (typeof seed === 'number' ? seed : hash(seed)) >>> 0 || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // ================= 出題小工具（H，給資料檔用）=================
  // ri(r,a,b)：a～b 的整數；pick(r,陣列)；mc(正解, 錯答[], 顯示)：自動去重、湊 4 個選項、正解不會剛好是唯一最長的
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, xs) { return xs[Math.floor(r() * xs.length)]; }
  // 值比較：數字／[分子,分母] 用有理數比；其他（字串、物件）比 JSON
  function isR(x) { return typeof x === 'number' || (Array.isArray(x) && x.length === 2 && x.every(function (y) { return typeof y === 'number' && Math.floor(y) === y; }) && x[1] !== 0); }
  function same(a, b) { return isR(a) && isR(b) ? eq(a, b) : JSON.stringify(a) === JSON.stringify(b); }
  // 國二起（STRICT，bank 出題時才開）：用錯的方法不可以剛好算出正確答案——mc 的錯答、err 的錯答跟正解等值就換一組數字；√12 和 2√3 也算等值
  var STRICT = false, HIT = false;
  function valSame(a, b) { if (same(a, b)) return true; if (typeof a !== 'string' || typeof b !== 'string' || /[,，]/.test(a + b)) return false; var x = exParse(a), y = exParse(b); return !!(x && y && exEq(x.v, y.v)); }
  function errHit(q) {
    return (q.err || []).some(function (e) {
      if (q.t === 'ex') { var xs = [].concat(e[0]).map(exParse), as = q.a.map(exParse); if (xs.indexOf(null) >= 0) throw new Error('err 的錯答看不懂：' + e[0]); var v = function (p) { return p.v; };
        return Array.isArray(e[0]) ? (q.form === 'ratio' ? exRatio(xs.map(v), as.map(v)) : exSame(xs.map(v), as.map(v), q.any || q.sol)) : as.length === 1 && exEq(xs[0].v, as[0].v); }
      if (Array.isArray(e[0]) && Array.isArray(e[0][0])) return q.t === 'nums' && e[0].every(function (y, i) { return eq(y, q.a[i]); });
      return q.t === 'num' && isR(e[0]) && eq(e[0], q.a);
    });
  }
  // 選擇題：ans＝正解的值，wrong＝錯答候選（值），show＝值 → 顯示字（預設 fmt）。回 {t:'mc', opts, ov, a}
  function mc(ans, wrong, show, n) {
    show = show || function (x) { return isR(x) ? fmt(x) : String(x); }; n = n || 4; ans = dR(ans); wrong = wrong.map(dR);
    var ov = [ans], seen = {}; seen[show(ans)] = 1;
    if (STRICT) { if (wrong.some(function (w) { return valSame(w, ans); })) HIT = true; wrong = wrong.filter(function (w, i) { return !wrong.slice(0, i).some(function (x) { return valSame(x, w); }); }); }
    wrong.forEach(function (w) { var s = show(w); if (!seen[s] && !same(w, ans) && ov.length < 32) { seen[s] = 1; ov.push(w); } });
    var len = function (x) { return plain(show(x)).length; }, al = len(ans), rest = ov.slice(1);
    // 正解不能是唯一最長：先留一個不比正解短的錯答
    var longIdx = -1; rest.forEach(function (w, i) { if (longIdx < 0 && len(w) >= al) longIdx = i; });
    if (longIdx < 0) return null;   // 湊不出：Q() 回 null，bank 換種子重抽
    var chosen = [rest[longIdx]].concat(rest.filter(function (w, i) { return i !== longIdx; }));
    ov = [ans].concat(chosen.slice(0, n - 1));
    return { t: 'mc', opts: ov.map(show), ov: ov, a: 0 };
  }
  // 列出全部：cands＝候選值，ok(x)→ 是不是答案
  function set(cands, ok, show) {
    show = show || function (x) { return isR(x) ? fmt(x) : String(x); };
    var a = []; cands.forEach(function (x, i) { if (ok(x)) a.push(i); });
    return { t: 'set', opts: cands.map(show), ov: cands.slice(), a: a };
  }
  // 47.5 這種小數直接轉成有理數（只收到小數第 4 位；除不盡的請自己用 R(分子, 分母)）
  function dR(x) { return typeof x === 'number' && Math.floor(x) !== x && Math.abs(x * 1e4 - Math.round(x * 1e4)) < 1e-6 ? R(Math.round(x * 1e4), 1e4) : x; }
  function errR(q) { if (q.err && q.err.some(function (e) { return dR(e[0]) !== e[0]; })) q.err = q.err.map(function (e) { return [dR(e[0])].concat(e.slice(1)); }); return q; }
  function num(a, o) { var q = { t: 'num', a: R(dR(a)) }; if (o) Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return errR(q); }
  function nums(a, labels, o) { var q = { t: 'nums', a: a.map(function (x) { return R(dR(x)); }), labels: labels }; if (o) Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return errR(q); }
  // q(題目, 解說, 答案物件, 驗算參數, 其他)：組一題
  function Q(q, why, ans, v, extra) { if (!ans) return null; var o = { q: q, why: why, v: v || {} }; Object.keys(ans).forEach(function (k) { o[k] = ans[k]; }); if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); return o; }
  // ---- 國一（2026-12-03）----
  // 選擇題＋錯誤類型：wrong＝[[錯答值, e代碼], …] → 同 mc()，另附 oe（每個選項的 e，正解 null）
  function mce(ans, wrong, show, n) {
    wrong = wrong.map(function (w) { return [dR(w[0])].concat(w.slice(1)); });
    var o = mc(ans, wrong.map(function (w) { return w[0]; }), show, n); if (!o) return null;
    o.oe = o.ov.map(function (x, i) { if (!i) return null; var w = wrong.filter(function (y) { return same(y[0], x); })[0]; return w ? w[1] || null : null; });
    return o;
  }
  // 數對／一組值（nums 的 err 要整組比對時用）：tup(3,-2) → [[3,1],[-2,1]]
  function tup() { return Array.prototype.map.call(arguments, function (x) { return R(x); }); }
  // 點格子題：pts＝[[x,y],…]；o.rg＝坐標範圍（預設 8 → −8～8），o.show＝{pts:[[x,y,'A']], segs:[[x1,y1,x2,y2]]} 先畫好的點與線段
  function grid(pts, o) { var q = { t: 'grid', a: pts.map(function (p) { return [p[0], p[1]]; }) }; if (o) Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return q; }
  // 漂亮數（E9）：整數，或最簡後分母 ∈ NICE_D 且 |分子| ≤ 120；how 'dec'＝小數 ≤ 2 位；'sci'＝有效數字 ≤ 3 位（科學記號係數）
  var NICE_D = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 25];
  function nice(r, how) {
    try { r = R(r); } catch (e) { return false; }
    if (how === 'dec' || how === 'sci') {
      var s = toDec(r); if (s == null) return false;
      if (how === 'dec') return (s.split('.')[1] || '').length <= 2;
      return s.replace(/^-/, '').replace('.', '').replace(/^0+/, '').replace(/0+$/, '').length <= 3;
    }
    return r[1] === 1 || (NICE_D.indexOf(r[1]) >= 0 && Math.abs(r[0]) <= 120);
  }

  // ---- SVG 小圖（全部只用固定字與數字）----
  var INK = '#263445';
  // 手機（375）上圖最寬約 303px、當選項約 263px：縮下去不到 11px 的字標 --s（原本字級），--f＝手機要放到多大；放大寫在 CSS（grade.html、exam.html 的「.mg-svg text[style]」），平板、桌機照原本
  function svgWrap(w, h, body, label) {
    body = body.replace(/<text\b[^>]*? font-size="([\d.]+)"[^>]*/g, function (m, s) { return +s < w * 0.0422 ? m + ' style="--s:' + s + 'px"' : m; });
    return '<svg class="mg-svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + String(label || '').replace(/"/g, '') + '" style="--f:' + (w * 0.0366).toFixed(1) + 'px">' + body + '</svg>';
  }
  function txt(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 16) + '" text-anchor="' + (o.a || 'middle') + '" font-weight="700" fill="' + (o.c || INK) + '">' + String(s).replace(RT_RE, '√<tspan text-decoration="overline">$1</tspan>') + '</text>'; }
  // 標字大約多寬（px，寧可算寬）：中文 1 字、英數 0.62 字；左右留白照它算，字才不會超出圖框被裁掉
  function tw(s, fs) { return String(s || '').split('').reduce(function (w, c) { return w + (c.charCodeAt(0) > 255 ? 1 : c === ' ' ? 0.3 : 0.62); }, 0) * (fs || 16); }
  // 長方體（斜投影）：l 長、w 寬、h 高（畫面比例），labels＝[長字, 寬字, 高字]
  function box(l, w, h, labels, o) {
    o = o || {}; var S = o.scale || 1, L = l * S, W = w * S * 0.5, H = h * S, x0 = Math.max(30, Math.ceil(tw((labels || [])[2]) + 12)), y0 = 20 + W + H, fill = o.fill || '#d6ecff';
    var P = function (x, y) { return x.toFixed(1) + ',' + y.toFixed(1); };
    var A = [x0, y0], B = [x0 + L, y0], C = [x0 + L, y0 - H], D = [x0, y0 - H], E = [x0 + W, y0 - H - W], F = [x0 + L + W, y0 - H - W], G = [x0 + L + W, y0 - W];
    var body = '<polygon points="' + [A, B, C, D].map(function (p) { return P(p[0], p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<polygon points="' + [D, C, F, E].map(function (p) { return P(p[0], p[1]); }).join(' ') + '" fill="#eef6ff" stroke="' + INK + '" stroke-width="2"/>' +
      '<polygon points="' + [B, G, F, C].map(function (p) { return P(p[0], p[1]); }).join(' ') + '" fill="#bcdcf7" stroke="' + INK + '" stroke-width="2"/>';
    labels = labels || [];
    if (labels[0]) body += txt(x0 + L / 2, y0 + 22, labels[0]);
    if (labels[1]) body += txt(x0 + L + W / 2 + 18, y0 - W / 2 + 6, labels[1], { a: 'start' });
    if (labels[2]) body += txt(x0 - 6, y0 - H / 2 + 6, labels[2], { a: 'end' });
    return svgWrap(Math.ceil(Math.max(x0 + L + W + 90, x0 + L + W / 2 + 24 + tw(labels[1]))), Math.ceil(y0 + 34), body, o.label || '長方體');
  }
  // 數線（國一，靜態圖）：o＝{min, max, step 刻度間隔（數值）, lab 每幾格標一次數字（預設 1）, pts:[[值, 字, 'o'空心|'f'實心(預設)]], ray:[起點值, 'r'|'l', 'o'|'f'] 不等式解的範圍, label}
  function nline(o) {
    var n = Math.round((o.max - o.min) / o.step), gap = Math.max(24, Math.min(48, Math.floor(560 / n))), x0 = 30, w = x0 * 2 + n * gap, y = 46, lab = o.lab || 1;
    var X = function (v) { return x0 + (v - o.min) / o.step * gap; }, b = '<line x1="10" y1="' + y + '" x2="' + (w - 10) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + (w - 10) + ' ' + y + ' l-10 -6 v12 z" fill="' + INK + '"/>';
    for (var i = 0; i <= n; i++) { var v = o.min + i * o.step, x = X(v); b += '<line x1="' + x + '" y1="' + (y - 7) + '" x2="' + x + '" y2="' + (y + 7) + '" stroke="' + INK + '" stroke-width="2"/>'; if (i % lab === 0 && !o.hide) b += txt(x, y + 28, String(+v.toFixed(6)).replace('-', '−'), { fs: 14 }); }
    if (o.ray) { var rx = X(o.ray[0]), ex = o.ray[1] === 'r' ? w - 14 : 14; b += '<line x1="' + rx + '" y1="' + (y - 16) + '" x2="' + ex + '" y2="' + (y - 16) + '" stroke="#d9480f" stroke-width="4"/><circle cx="' + rx + '" cy="' + (y - 16) + '" r="6" fill="' + (o.ray[2] === 'o' ? '#fff' : '#d9480f') + '" stroke="#d9480f" stroke-width="3"/>'; }
    (o.pts || []).forEach(function (p) { var x = X(p[0]); b += '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + (p[2] === 'o' ? '#fff' : '#d9480f') + '" stroke="#d9480f" stroke-width="3"/>' + (p[1] ? txt(x, y - 14, p[1], { fs: 15, c: '#d9480f' }) : ''); });
    return svgWrap(w, 84, b, o.label || '數線');
  }
  // 線段圖（同 math/fracadd-word.js 的 bar 格式）：rows＝[{name, segs:[[長, 字, 樣式 ''|'q'問號|'d'虛線|'g'灰]]}]
  function bars(rows) {
    var max = 1; rows.forEach(function (r) { var s = 0; r.segs.forEach(function (g) { s += +g[0]; }); max = Math.max(max, s); });
    var k = 264 / max, b = '', y = 14;
    rows.forEach(function (r) {
      var x = 56; b += txt(50, y + 20, r.name || '', { a: 'end', fs: 15 });
      r.segs.forEach(function (g) { var wd = Math.max(16, g[0] * k); b += '<rect x="' + x + '" y="' + y + '" width="' + wd + '" height="28" rx="4" fill="' + (g[2] === 'q' ? '#fff4d6' : g[2] === 'g' ? '#e9ecef' : '#d6ecff') + '" stroke="' + INK + '" stroke-width="2"' + (g[2] === 'd' ? ' stroke-dasharray="6 4"' : '') + '/>' + txt(x + wd / 2, y + 20, g[1] || '', { fs: 14 }); x += wd; });
      y += 40;
    });
    return svgWrap(330, y + 4, b, '線段圖');
  }
  // 坐標平面靜態圖（國一 g7b4、g7b5 共用）：o＝{rg 範圍, cs 一格像素, pts:[[x,y,字]], lines:[[a,b,c,色]]（ax＋by＝c）, poly:[[x,y]…], label}
  // svg 的 data-o（原點像素）、data-cs（一格幾像素）給驗算檔從圖反推點／直線（test/mg-verify/g7b4.js、g7b5.js）
  function clip(a, b, c, n) {   // ax＋by＝c 在正方形 [−n, n]² 裡的兩個端點
    var e = [], put = function (x, y) { if (Math.abs(x) <= n + 1e-9 && Math.abs(y) <= n + 1e-9 && !e.some(function (p) { return Math.abs(p[0] - x) < 1e-9 && Math.abs(p[1] - y) < 1e-9; })) e.push([x, y]); };
    if (b) { put(-n, (c + a * n) / b); put(n, (c - a * n) / b); }
    if (a) { put((c + b * n) / a, -n); put((c - b * n) / a, n); }
    if (e.length < 2) return null;
    var d = function (p) { return Math.pow(p[0] - e[0][0], 2) + Math.pow(p[1] - e[0][1], 2); };
    return [e[0], e.slice(1).sort(function (p, q) { return d(q) - d(p); })[0]];
  }
  function plane(o) {
    var n = o.rg || 8, cs = o.cs || 20, O = 16 + n * cs, W = 2 * O, b = '', num = '', i, fs = cs >= 18 ? 13 : 11;
    var X = function (x) { return +(O + x * cs).toFixed(1); }, Y = function (y) { return +(O - y * cs).toFixed(1); };
    for (i = -n; i <= n; i++) {
      var st = '" stroke="' + (i ? '#cfd8e3' : INK) + '" stroke-width="' + (i ? 1 : 2) + '"/>';
      b += '<line x1="' + X(i) + '" y1="' + Y(n) + '" x2="' + X(i) + '" y2="' + Y(-n) + st + '<line x1="' + X(-n) + '" y1="' + Y(i) + '" x2="' + X(n) + '" y2="' + Y(i) + st;
      if (i && i % 2 === 0) num += txt(X(i), Y(0) + fs + 3, fmt(i), { fs: fs }) + txt(X(0) - 4, Y(i) + 4, fmt(i), { fs: fs, a: 'end' });
    }
    num += txt(X(n) - 2, Y(0) - 6, 'x', { fs: 14, a: 'end' }) + txt(X(0) + 6, Y(n) + 10, 'y', { fs: 14, a: 'start' }) + txt(X(0) - 4, Y(0) + fs + 3, 'O', { fs: fs, a: 'end' });
    if (o.poly) b += '<polygon class="pg" points="' + o.poly.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="#d6ecff" fill-opacity="0.7" stroke="#1971c2" stroke-width="2"/>';
    (o.lines || []).forEach(function (L) { var e = clip(L[0], L[1], L[2], n); if (e) b += '<line class="ln" x1="' + X(e[0][0]) + '" y1="' + Y(e[0][1]) + '" x2="' + X(e[1][0]) + '" y2="' + Y(e[1][1]) + '" stroke="' + (L[3] || '#1971c2') + '" stroke-width="3"/>'; });
    (o.par || []).forEach(function (q) { var d = '', x, y; for (x = -n; x <= n + 1e-9; x += 0.1) { y = q[0] * (x - q[1]) * (x - q[1]) + q[2]; if (Math.abs(y) <= n) d += (d ? 'L' : 'M') + X(x) + ' ' + Y(y); } b += '<path class="pa" d="' + d + '" fill="none" stroke="' + (q[3] || '#1971c2') + '" stroke-width="3"/>'; });   // 拋物線 [a, h, k, 色]：y＝a(x−h)²＋k
    b += '<g stroke="#fff" stroke-width="2" style="paint-order:stroke">' + num + '</g>';   // 刻度數字畫在直線、三角形上面、描白邊，才不會被蓋住
    // 點的字放在離軸遠的那一側（x＜0 放左、y＜0 放下），才不會壓到軸上的刻度數字（12-03 實看 g7b4 的 B(−1, 5)）
    (o.pts || []).forEach(function (p) { var L = p[0] < 0 && p[0] > -n, D = p[1] < 0 && p[1] > -n; b += '<circle class="pt" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="#d9480f"/>' + (p[2] ? txt(X(p[0]) + (L ? -8 : 8), Y(p[1]) + (D ? 18 : -7), p[2], { fs: 14, a: L ? 'end' : 'start', c: '#d9480f' }) : ''); });
    return '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + W + '" width="' + W + '" height="' + W + '" role="img" aria-label="' + String(o.label || '坐標平面').replace(/"/g, '') + '" data-o="' + O + '" data-cs="' + cs + '">' + b + '</svg>';
  }

  // ================= 國二起：幾何圖（2026-12-23）=================
  // 坐標小工具：點＝[x, y]，y 向上、單位隨意（fig 會自己縮放）；角度用度
  var RAD = Math.PI / 180;
  var G = {
    on: function (o, r, deg) { return [o[0] + r * Math.cos(deg * RAD), o[1] + r * Math.sin(deg * RAD)]; },   // 圓 (o, r) 上 deg 度的點（0°＝右、逆時針）
    at: function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; },                  // 線段 ab 上的點，t＝0.5 是中點
    foot: function (p, a, b) { var x = b[0] - a[0], y = b[1] - a[1]; return G.at(a, b, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y)); },   // 垂足
    meet: function (a, b, c, d) { var x = b[0] - a[0], y = b[1] - a[1], u = d[0] - c[0], v = d[1] - c[1], k = x * v - y * u; if (Math.abs(k) < 1e-9) throw new Error('兩線平行'); return G.at(a, b, ((c[0] - a[0]) * v - (c[1] - a[1]) * u) / k); },   // 直線 ab 和 cd 的交點
    turn: function (p, c, deg) { var x = p[0] - c[0], y = p[1] - c[1], s = Math.sin(deg * RAD), k = Math.cos(deg * RAD); return [c[0] + x * k - y * s, c[1] + x * s + y * k]; },   // 繞 c 逆時針轉
    sss: function (a, b, c) { var x = (a * a + c * c - b * b) / (2 * a); return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] }; },   // 三邊長 BC＝a、CA＝b、AB＝c → 三個頂點（BC 在下面）
    asa: function (B, a, C) { var t = Math.tan(B * RAD), u = Math.tan(C * RAD), x = a * u / (t + u); return { B: [0, 0], C: [a, 0], A: [x, x * t] }; },   // ∠B、BC＝a、∠C（不能是 90°）
    dist: function (a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2)); },
    ang: function (a, v, b) { var d = Math.abs(Math.atan2(a[1] - v[1], a[0] - v[0]) - Math.atan2(b[1] - v[1], b[0] - v[0])) / RAD; return d > 180 ? 360 - d : d; }   // ∠avb
  };
  var COL = { r: '#d9480f', b: '#1971c2', g: '#2b8a3e', k: '#868e96' };
  /* 幾何圖 fig(o)：三角形、四邊形、平行線、圓都用這一支。標字的位置自動找（避開線、弧、別的字），圖框自動放大到裝得下。
     pt   {A:[0,0], B:[6,0], h:[3,2]}  點；一個字母一個點，大寫會標名字、小寫不標（輔助點）；nm {P:'甲'} 換成別的字
     seg  ['AB', 'BC-'（虛線）, ['AC', 'r'|'b'|'g'|'k']（顏色）]；連著寫 'ABCA' ＝ AB、BC、CA
     fill ['ABC']；circ [['O', 5 或 'A'（過 A 點）]]；arc [['O', 'A', 'B', 色]] 從 A 逆時針到 B；dot 'OP' 畫實心點
     ang  [['BAC', '50°', 色]]（字可以空）；right ['ADB'] 直角記號；tick [['AB', 1]] 等長記號；par [['AB', 1]] 平行記號；len [['AB', '6']] 標在線段旁邊
     標的數字會和圖核對：角度差 2° 以上、長度比例差 4% 以上就丟錯（示意圖寫 nts:true） */
  function fig(o) {
    var P = o.pt, W = o.w || 300, HM = o.h || 250, pad = 14, xs = [], ys = [], segs = [], cir = [], put = [], b = '', lab = '', fs = o.fs || 16;
    var g = function (k) { if (!P[k]) throw new Error('fig：沒有點 ' + k); return P[k]; };
    Object.keys(P).forEach(function (k) { xs.push(P[k][0]); ys.push(P[k][1]); });
    (o.circ || []).forEach(function (c) { var r = typeof c[1] === 'number' ? c[1] : G.dist(g(c[0]), g(c[1])), p = g(c[0]); cir.push([c[0], r]); xs.push(p[0] - r, p[0] + r); ys.push(p[1] - r, p[1] + r); });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), k = Math.min((W - 2 * pad - 40) / ((x1 - x0) || 1), (HM - 2 * pad - 40) / ((y1 - y0) || 1));
    var X = function (p) { return [(p[0] - x0) * k, (y1 - p[1]) * k]; }, S = {}; Object.keys(P).forEach(function (n) { S[n] = X(P[n]); });
    var f1 = function (v) { return +v.toFixed(1); }, xy = function (p) { return f1(p[0]) + ' ' + f1(p[1]); };
    var ln = function (p, q, c, w, d) { return '<line x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(q[0]) + '" y2="' + f1(q[1]) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; };
    (o.fill || []).forEach(function (s, i) { b += '<path d="M' + s.split('').map(function (c) { return xy(X(g(c))); }).join('L') + 'Z" fill="' + ['#d6ecff', '#fff0c9', '#d9f2e0'][i % 3] + '" fill-opacity="0.75"/>'; });
    cir.forEach(function (c) { var p = S[c[0]]; b += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + f1(c[1] * k) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; });
    var arcD = function (p, r, a, q) { var sw = (q - a) % 360; if (sw <= 0) sw += 360; return 'M' + xy([p[0] + r * Math.cos(a * RAD), p[1] - r * Math.sin(a * RAD)]) + 'A' + f1(r) + ' ' + f1(r) + ' 0 ' + (sw > 180 ? 1 : 0) + ' 0 ' + xy([p[0] + r * Math.cos(q * RAD), p[1] - r * Math.sin(q * RAD)]); };
    var dir = function (v, a) { return Math.atan2(g(a)[1] - g(v)[1], g(a)[0] - g(v)[0]) / RAD; };
    (o.arc || []).forEach(function (a) { b += '<path d="' + arcD(S[a[0]], G.dist(g(a[0]), g(a[1])) * k, dir(a[0], a[1]), dir(a[0], a[2])) + '" fill="none" stroke="' + (COL[a[3]] || COL.r) + '" stroke-width="4"/>'; });
    (o.seg || []).forEach(function (s) { var c = Array.isArray(s) ? s[1] : '', t = Array.isArray(s) ? s[0] : s, d = /-$/.test(t), i; t = t.replace('-', ''); for (i = 0; i + 1 < t.length; i++) { var p = X(g(t[i])), q = X(g(t[i + 1])); segs.push([p, q]); b += ln(p, q, COL[c], c ? 3 : 2, d); } });
    var U = function (p, q) { var d = G.dist(p, q) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
    (o.right || []).forEach(function (s) { var v = S[s[1]], u = U(v, X(g(s[0]))), w = U(v, X(g(s[2]))), m = 11; if (Math.abs(G.ang(g(s[0]), g(s[1]), g(s[2])) - 90) > 1) throw new Error('fig：' + s + ' 不是直角'); b += '<path d="M' + xy([v[0] + u[0] * m, v[1] + u[1] * m]) + 'L' + xy([v[0] + (u[0] + w[0]) * m, v[1] + (u[1] + w[1]) * m]) + 'L' + xy([v[0] + w[0] * m, v[1] + w[1] * m]) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; put.push([v[0] + (u[0] + w[0]) * 6 - 6, v[1] + (u[1] + w[1]) * 6 - 6, 12, 12]); });
    [['tick', function (c, u, n) { return ln([c[0] - n[0] * 6, c[1] - n[1] * 6], [c[0] + n[0] * 6, c[1] + n[1] * 6], COL.r); }], ['par', function (c, u, n) { return ln([c[0] - u[0] * 7 - n[0] * 6, c[1] - u[1] * 7 - n[1] * 6], c, COL.b) + ln([c[0] - u[0] * 7 + n[0] * 6, c[1] - u[1] * 7 + n[1] * 6], c, COL.b); }]].forEach(function (T) {
      (o[T[0]] || []).forEach(function (s) { var p = X(g(s[0][0])), q = X(g(s[0][1])), u = U(p, q), m = G.at(p, q, T[0] === 'par' ? 0.62 : 0.5), i; for (i = 0; i < (s[1] || 1); i++) { var c = [m[0] + u[0] * 5 * (i - ((s[1] || 1) - 1) / 2), m[1] + u[1] * 5 * (i - ((s[1] || 1) - 1) / 2)]; b += T[1](c, u, [-u[1], u[0]]); put.push([c[0] - 7, c[1] - 7, 14, 14]); } });
    });
    // ---- 標字：在想要的方向附近試一圈，挑壓到最少東西的位置 ----
    function hit(B, sg) {   // 線段和方框（放大 1px）有沒有碰到
      var t0 = 0, t1 = 1, p = sg[0], d = [sg[1][0] - p[0], sg[1][1] - p[1]], i;
      for (i = 0; i < 2; i++) { var lo = B[i] - 1, hi = B[i] + B[i + 2] + 1; if (Math.abs(d[i]) < 1e-9) { if (p[i] < lo || p[i] > hi) return false; } else { var a = (lo - p[i]) / d[i], c = (hi - p[i]) / d[i]; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)); } }
      return t0 < t1;
    }
    function cost(B) {
      var n = 0;
      put.forEach(function (q) { if (B[0] < q[0] + q[2] && q[0] < B[0] + B[2] && B[1] < q[1] + q[3] && q[1] < B[1] + B[3]) n += 10; });
      segs.forEach(function (s) { if (hit(B, s)) n += 6; });
      cir.forEach(function (c) { var p = S[c[0]], r = c[1] * k, ds = [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0], [0.5, 1], [0, 0.5], [1, 0.5]].map(function (e) { return G.dist(p, [B[0] + e[0] * B[2], B[1] + e[1] * B[3]]); }); if (Math.min.apply(0, ds) < r && Math.max.apply(0, ds) > r) n += 6; });
      return n;
    }
    var bad = 0;
    function place(c, s, a0, ds, span, col, z) {   // c 錨點、a0 想要的方向（度，y 向上）、ds 距離候選、span 可以偏多少度
      var w = tw(String(s).replace(/[{}]/g, ''), z), h = z * 1.05, best = null;
      ds.forEach(function (d, di) { for (var t = 0; t <= span; t += 15) [t, -t].forEach(function (e) { var a = (a0 + e) * RAD, m = [c[0] + Math.cos(a) * (d + w / 2 * Math.abs(Math.cos(a))), c[1] - Math.sin(a) * (d + h / 2 * Math.abs(Math.sin(a)))], B = [m[0] - w / 2, m[1] - h / 2, w, h], v = cost(B) + t / 40 + di * 0.6; if (!best || v < best[0]) best = [v, m, B]; }); });
      if (best[0] >= 6) bad++;
      put.push(best[2]); lab += txt(f1(best[1][0]), f1(best[1][1] + z * 0.36), s, { fs: z, c: col });
    }
    var num = function (s) { var m = /^(\d+(?:\.\d+)?)(?:°| ?(?:公分|公尺|cm|m))?$/.exec(String(s || '')); return m ? +m[1] : null; }, sc = 0;
    (o.dot || '').split('').forEach(function (c) { var p = X(g(c)); b += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="3.5" fill="' + INK + '"/>'; });
    (o.ang || []).forEach(function (s) {
      var t = s[0], v = t[1], a = dir(v, t[0]), c = dir(v, t[2]), sw = (c - a + 720) % 360, p = X(g(v)), deg = num(s[1]); if (sw > 180) { var y = a; a = c; c = y; sw = 360 - sw; }
      if (deg != null && !o.nts && Math.abs(deg - sw) > 2) throw new Error('fig：∠' + t + ' 標 ' + s[1] + '，圖上是 ' + sw.toFixed(1) + '°');
      var r = sw < 35 ? 30 : 20; b += '<path d="' + arcD(p, r, a, c) + '" fill="none" stroke="' + (COL[s[2]] || COL.r) + '" stroke-width="2.5"/>';
      if (o.arcs) for (var i = 0, at = function (j) { var z = (a + sw * j / 6) * RAD; return [p[0] + r * Math.cos(z), p[1] - r * Math.sin(z)]; }; i < 6; i++) segs.push([at(i), at(i + 1)]);   // 標字也要避開角的弧
      if (s[1]) place(p, s[1], a + sw / 2, [r + 3, r + 10, r + 18, r + 28, r + 40], Math.max(0, Math.min(30, sw / 2 - 10)), COL[s[2]] || COL.r, fs - 1);
    });
    var cen = [0, 0], ns = Object.keys(S); ns.forEach(function (n) { cen[0] += S[n][0] / ns.length; cen[1] += S[n][1] / ns.length; });
    (o.len || []).forEach(function (s) {
      var A = g(s[0][0]), B = g(s[0][1]), v = num(s[1]), d = G.dist(A, B); if (v && !o.nts) { if (sc && Math.abs(v / d / sc - 1) > 0.04) throw new Error('fig：' + s[0] + ' 標 ' + s[1] + '，跟別的長度比例不合'); sc = sc || v / d; }
      var p = X(A), q = X(B), m = G.at(p, q, 0.5), a = Math.atan2(-(q[1] - p[1]), q[0] - p[0]) / RAD + 90, out = [m[0] - cen[0], cen[1] - m[1]]; if (Math.cos(a * RAD) * out[0] + Math.sin(a * RAD) * out[1] < 0) a += 180;
      place(m, s[1], a, [4, 7, 12], 0, COL.b, fs - 1); });
    ns.forEach(function (n) {
      if (!/^[A-Z]$/.test(n)) return; var p = S[n], c = cen, on = cir.filter(function (q) { return Math.abs(G.dist(P[q[0]], P[n]) - q[1]) < 1e-6; })[0]; if (on) c = S[on[0]];
      var a = G.dist(p, c) < 1 ? -90 : Math.atan2(-(p[1] - c[1]), p[0] - c[0]) / RAD; place(p, (o.nm || {})[n] || n, a, [5, 8, 13], 180, INK, fs);
    });
    if (bad && (!o.crowd || o.arcs)) { var er = new Error('fig：有 ' + bad + ' 個字找不到不壓線的位置（圖放大一點、少標幾個，或 crowd:true 自己看過）'); er.redo = true; throw er; }   // redo：出題時換一組數字重抽
    if (o.arcs == null && (o.ang || []).length) try { return fig(Object.assign({}, o, { arcs: true })); } catch (e) { if (!e.redo) throw e; }   // 再排一次，這次連角的弧也避開；擠不下就用上面那張（先後不能換，不然重抽的次數會變、題目跟著變）
    // 圖框：線、圓、字都裝得下
    var L = [0, 0, (x1 - x0) * k, (y1 - y0) * k]; put.forEach(function (q) { L[0] = Math.min(L[0], q[0]); L[1] = Math.min(L[1], q[1]); L[2] = Math.max(L[2], q[0] + q[2]); L[3] = Math.max(L[3], q[1] + q[3]); });
    var dx = 6 - L[0], dy = 6 - L[1];
    return svgWrap(Math.ceil(L[2] - L[0] + 12), Math.ceil(L[3] - L[1] + 12), '<g transform="translate(' + f1(dx) + ' ' + f1(dy) + ')">' + b + lab + '</g>', o.label || '幾何圖');
  }
  // 盒狀圖：rows＝[[名稱, [最小, Q1, 中位數, Q3, 最大]]…]，ax＝{min, max, step}（只畫圖，不標五個數）
  function boxplot(rows, ax, o) {
    o = o || {}; var L = 14 + Math.max.apply(0, rows.map(function (r) { return tw(r[0], 14); })), k = (330 - L - 24) / (ax.max - ax.min), X = function (v) { return +(L + 10 + (v - ax.min) * k).toFixed(1); }, b = '', y = 14, v;
    var ln = function (a, c, d, e, w) { return '<line x1="' + a + '" y1="' + c + '" x2="' + d + '" y2="' + e + '" stroke="' + INK + '" stroke-width="' + (w || 2) + '"/>'; };
    rows.forEach(function (r) {
      var a = r[1], m = y + 24; if (a.some(function (x, i) { return i && x < a[i - 1]; })) throw new Error('boxplot：五個數要由小到大');
      b += txt(L, m + 5, r[0], { a: 'end', fs: 14 }) + ln(X(a[0]), m, X(a[1]), m) + ln(X(a[3]), m, X(a[4]), m) + ln(X(a[0]), m - 8, X(a[0]), m + 8) + ln(X(a[4]), m - 8, X(a[4]), m + 8) + '<rect x="' + X(a[1]) + '" y="' + (m - 14) + '" width="' + (X(a[3]) - X(a[1])).toFixed(1) + '" height="28" fill="#d6ecff" stroke="' + INK + '" stroke-width="2"/>' + ln(X(a[2]), m - 14, X(a[2]), m + 14, 3); y += 44; });
    b += ln(L + 4, y + 4, 326, y + 4); for (v = ax.min; v <= ax.max + 1e-9; v += ax.step) b += ln(X(v), y, X(v), y + 8) + txt(X(v), y + 23, fmt(R(Math.round(v * 100), 100), 'dec'), { fs: 13 });
    return svgWrap(338, y + 32, b, o.label || '盒狀圖');
  }
  // 統計圖：o＝{x:[組界 0,10,20…]（直方圖／折線畫在組中點，cum:true 畫在上組界）或 [名稱…], y:[次數…], kind:'bar'|'line', top 縱軸最大, step, xt, yt}
  function chart(o) {
    if (!(o.top > 0 && o.step > 0)) throw new Error('chart：要給 top（縱軸最大）和 step（一格多少）');
    var n = o.y.length, edge = o.x.length === n + 1, L = 44, T = 26, w = 300 - L, h = 170, cw = w / n, X = function (i) { return +(L + i * cw).toFixed(1); }, Y = function (v) { return +(T + h - v / o.top * h).toFixed(1); }, b = '', v, i, z = 13;
    for (v = 0; v <= o.top + 1e-9; v += o.step) b += '<line x1="' + L + '" y1="' + Y(v) + '" x2="' + (L + w) + '" y2="' + Y(v) + '" stroke="' + (v ? '#cfd8e3' : INK) + '" stroke-width="' + (v ? 1 : 2) + '"/>' + txt(L - 6, Y(v) + 5, +v.toFixed(2), { a: 'end', fs: z });
    b += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + h) + '" stroke="' + INK + '" stroke-width="2"/>';
    if (o.kind === 'line') { var p = o.y.map(function (y, i) { return [X(o.cum ? i + 1 : i + 0.5), Y(y)]; }); if (o.cum) p.unshift([X(0), Y(0)]); b += '<polyline points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="#1971c2" stroke-width="3"/>' + p.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="#d9480f"/>'; }).join(''); }
    else o.y.forEach(function (y, i) { var g = edge ? 0 : cw * 0.18; b += '<rect x="' + (X(i) + g).toFixed(1) + '" y="' + Y(y) + '" width="' + (cw - 2 * g).toFixed(1) + '" height="' + (T + h - Y(y)).toFixed(1) + '" fill="#d6ecff" stroke="' + INK + '" stroke-width="2"/>'; });
    for (i = 0; i < o.x.length; i++) b += txt(edge ? X(i) : X(i + 0.5), T + h + 18, o.x[i], { fs: z });
    return svgWrap(330, T + h + 44, b + txt(L - 8, 15, o.yt || '', { a: 'start', fs: z }) + txt(L + w, T + h + 37, o.xt || '', { a: 'end', fs: z }), o.label || '統計圖');
  }
  // 立體圖：kind 'prism' 直角柱、'pyramid' 正角錐（n＝底面幾邊形）、'cyl' 圓柱、'cone' 圓錐；o＝{n, r 半徑, h 高（畫面 px）, lab:{h, r, s 底邊, l 斜高}}；長方體用 box
  function solid(kind, o) {
    o = o || {}; var r = o.r || 70, h = o.h || 120, e = 0.34; if (r < 20 || h < 20) throw new Error('solid：r、h 是畫面大小（px，20 以上），真正的長度寫在 lab'); var cx = 100, y1 = 20 + (kind === 'prism' || kind === 'cyl' ? r * e : 0) + h, l = o.lab || {}, b = '', i, n = o.n || 4, tip = [cx, y1 - h], P = [], v = function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); };
    var ln = function (p, q, d, c) { return '<path d="M' + v(p) + 'L' + v(q) + '" fill="none" stroke="' + (c || INK) + '" stroke-width="2"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; }, C = [cx, y1];
    var half = function (y, up, d) { return '<path d="M' + (cx - r) + ' ' + y + 'A' + r + ' ' + (r * e).toFixed(1) + ' 0 0 ' + (up ? 1 : 0) + ' ' + (cx + r) + ' ' + y + '" fill="none" stroke="' + INK + '" stroke-width="2"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; };
    if (kind === 'cyl' || kind === 'cone') {
      b = half(y1, true, true) + half(y1, false); if (kind === 'cyl') b += half(y1 - h, true) + half(y1 - h, false) + ln([cx - r, y1], [cx - r, y1 - h]) + ln([cx + r, y1], [cx + r, y1 - h]); else b += ln([cx - r, y1], tip) + ln([cx + r, y1], tip);
      if (l.r) b += ln(C, [cx + r, y1], true, COL.r) + txt(cx + r / 2, y1 - 5, l.r, { fs: 15, c: COL.r });
      if (l.h) b += kind === 'cyl' ? txt(cx + r + 8, y1 - h / 2 + 5, l.h, { a: 'start', fs: 15, c: COL.b }) : ln(C, tip, true, COL.b) + txt(cx - 5, y1 - h * 0.35, l.h, { a: 'end', fs: 15, c: COL.b });
      if (l.l) b += txt(cx + r / 2 + 12, y1 - h / 2, l.l, { a: 'start', fs: 15, c: COL.g });
    } else {
      var a0 = -90 - 180 / n + (n === 4 ? 18 : n === 3 ? 12 : n % 2 ? 0 : 90 / n);   // 偶數角：轉一點，前後的側稜才不會疊成一條
       for (i = 0; i < n; i++) P.push([cx + r * Math.cos((a0 + 360 / n * i) * RAD), y1 - r * e * Math.sin((a0 + 360 / n * i) * RAD)]);
      var far = P.map(function (p, i) { return (p[1] + P[(i + 1) % n][1]) / 2 < y1 - 0.5; }), back = P.map(function (p, i) { return far[i] && far[(i + n - 1) % n]; }), up = P.map(function (p) { return [p[0], p[1] - h]; }), xs = P.map(function (p) { return p[0]; });   // far[i]＝底邊 i 朝後面、看不到；兩邊都朝後的頂點，側稜也看不到
      P.forEach(function (p, i) { var j = (i + 1) % n; b += ln(p, P[j], far[i]); if (kind === 'prism') b += ln(p, up[i], back[i]) + ln(up[i], up[j]); else b += ln(p, tip, back[i]); });
      if (l.s) b += txt((P[0][0] + P[1][0]) / 2, Math.max(P[0][1], P[1][1]) + 19, l.s, { fs: 15, c: COL.r });
      if (l.h) b += kind === 'prism' ? txt(Math.max.apply(0, xs) + 8, y1 - h / 2 + 5, l.h, { a: 'start', fs: 15, c: COL.b }) : ln(C, tip, true, COL.b) + txt(cx - 5, y1 - h * 0.4, l.h, { a: 'end', fs: 15, c: COL.b });
      if (l.l) { var m = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2]; b += ln(m, tip, false, COL.g) + txt((m[0] * 0.8 + tip[0] * 0.2) + 6, m[1] * 0.8 + tip[1] * 0.2, l.l, { a: 'start', fs: 15, c: COL.g }); }
    }
    return svgWrap(cx + r + 20 + Math.max(tw(l.h, 15), tw(l.l, 15)), Math.ceil(y1 + r * e + 26), b, o.label || { prism: '角柱', pyramid: '角錐', cyl: '圓柱', cone: '圓錐' }[kind]);
  }
  // 樹狀圖（最多兩層）：[['正', ['正', '反']], ['反', ['正', '反']]]，hd＝['第 1 次', '第 2 次']
  function tree(t, hd) {
    var b = '', y = hd ? 38 : 16, rh = 28, n = t.reduce(function (s, x) { return s + Math.max(1, (x[1] || []).length); }, 0), mid = y + n * rh / 2 - 6;
    if (hd) b += txt(96, 18, hd[0], { fs: 14 }) + (hd[1] ? txt(206, 18, hd[1], { fs: 14 }) : '');
    var ln = function (a, c, d, e) { return '<line x1="' + a + '" y1="' + c + '" x2="' + d + '" y2="' + e + '" stroke="' + INK + '" stroke-width="2"/>'; };
    t.forEach(function (x) { var ks = x[1] || [], h = Math.max(1, ks.length) * rh, m = y + h / 2 - 6; b += ln(14, mid, 70, m) + txt(96, m + 5, x[0], { fs: 15 }); ks.forEach(function (s, i) { var q = y + i * rh + 8; b += ln(122, m, 180, q) + txt(206, q + 5, s, { fs: 15 }); }); y += h; });
    return svgWrap(250, y + 4, b, '樹狀圖');
  }

  // ================= 單元資料 =================
  var UNITS = {}, BANK = {}, MORE = {}, LITC = {};
  function bookOf(uid) {
    var bs = BOOKS.concat(EXTRA);
    for (var i = 0; i < bs.length; i++) for (var j = 0; j < bs[i].units.length; j++) { var x = bs[i].units[j]; if (x[0] === uid) return { book: bs[i], no: typeof x[2] === 'number' ? x[2] : j + 1, title: x[1], code: typeof x[2] === 'string' ? x[2] : null, ver: x[3] || null }; }
    return null;
  }
  // 國一起：「七上 1-2」（章節碼）；五六年級照舊「五下 單元一」
  function label(uid) { var b = bookOf(uid); return b ? b.book.name + (b.code ? ' ' + b.code : ' 單元' + NUMS[b.no - 1]) : uid; }
  // 冊別 → 年級碼（GRADE_SWITCH §1-1）：7 → J1、8 → J2、9 → J3、其他 G5
  function track(uid) { var m = /^g(\d)/.exec(String(uid || '')); return m && +m[1] >= 7 ? 'J' + (m[1] - 6) : 'G5'; }
  var isG7 = function (uid) { return track(uid) !== 'G5'; };
  // fixed＝寫死的題（紙本錯題原題，2026-11-24）：不進題庫（練習、測驗不抽），只給錯題庫用 id 找回來；id＝<單元>-<k>
  // 國一另有：checks（理解關卡，id <單元>-x<n>）、lit（素養題組，id <單元>-L<n>，小題 -L<n>q<m>）、e0（本節預設錯誤類型）、learn（學頁元件，g7-ui.js 畫）
  function unit(u) {
    if (!u || !bookOf(u.id)) throw new Error('unknown unit ' + (u && u.id));
    if (track(u.id) === 'J1') (u.gens || []).forEach(function (g) { if (!/^[a-zA-Z]+$/.test(g.k) || /^w/.test(g.k) || g.k === 'x' || g.k === 'L') throw new Error(u.id + ': 本節 gens 的 k 只能用英文字母、不能 w 開頭、不能是 x／L：' + g.k); });
    (u.fixed || []).forEach(function (q) { q.id = u.id + '-' + q.k; q.u = u.id; q.d = q.d || 1; });
    (u.checks || []).forEach(function (q, i) { q.id = u.id + '-x' + (i + 1); q.u = u.id; q.k = 'x'; q.d = q.d || 1; });
    UNITS[u.id] = u; delete BANK[u.id]; delete LITC[u.id]; return u;
  }
  // 應用題作者另檔掛題（國一）：MG.more(單元, {gens:[k 以 w 開頭], lit:[…]})；可以比 MG.unit 先載入
  function more(uid, o) {
    if (!bookOf(uid) || !isG7(uid)) throw new Error('more: unknown g7 unit ' + uid);
    var m = MORE[uid] || (MORE[uid] = { gens: [], lit: [] });
    (o.gens || []).forEach(function (g) { if (!/^w[a-zA-Z]+$/.test(g.k)) throw new Error(uid + ': 作者題的 k 要 w 開頭（只能英文字母）：' + g.k); m.gens.push(g); });
    (o.lit || []).forEach(function (L) { m.lit.push(L); });
    delete BANK[uid]; delete LITC[uid];
  }
  // 素養題組（E7）：[{id, ctx, qs:[小題…]}]；小題 id＝<題組id>q<m>、k＝'L<n>'、d 預設 2、ctx 掛在每題上（練習、錯題重做都看得到情境）
  function lits(uid) {
    if (LITC[uid]) return LITC[uid];
    var u = UNITS[uid]; if (!u) return [];
    var out = (u.lit || []).concat((MORE[uid] || {}).lit || []).map(function (L) {
      if (!new RegExp('^' + uid + '-L\\d+$').test(L.id || '')) throw new Error(uid + ': 素養題組 id 要是 ' + uid + '-L<n>：' + L.id);
      L.qs.forEach(function (q, m) { q.id = L.id + 'q' + (m + 1); q.u = uid; q.k = L.id.slice(uid.length + 1); q.d = q.d || 2; q.lit = L.id; q.ctx = L.ctx; });
      return L;
    });
    return (LITC[uid] = out);
  }
  function checks(uid) { return (UNITS[uid] || {}).checks || []; }
  // 理解關卡過關（E12）：okSet＝kids_mg.c；一般關＝這關每題都答對過；關 0 先備小測（g7a9 8 題）＝答對 3/4（8 題對 6 題，規格 §6-2）
  function gatePass(qs, okSet) { var n = qs.filter(function (q) { return +okSet[q.id] > 0; }).length; return qs.length > 0 && (qs[0].gate === 0 ? n >= Math.ceil(qs.length * 0.75) : n === qs.length); }
  // 一個單元的題庫（照 gens 順序；同一單元題目文字重複、或出題回 null（例：選擇題湊不出合格選項）就換種子重抽，最多 30 次；國二起也會因為錯法撞答案、圖標不下重抽，最多 120 次）
  // 國一：gens 後面接 MG.more 的作者題（gens 順序＝本節 gens、再作者題，上線後不動）
  function bank(uid) {
    if (BANK[uid]) return BANK[uid];
    var u = UNITS[uid]; if (!u) return [];
    var out = [], seen = {}, ks = {}, why = ''; STRICT = /^g[89]/.test(uid);
    u.gens.concat((MORE[uid] || {}).gens || []).forEach(function (g) {
      if (isG7(uid)) { if (ks[g.k]) throw new Error(uid + ': gens 的 k 重複 ' + g.k); ks[g.k] = 1; }
      for (var i = 0; i < g.n; i++) {
        var q = null;
        for (var t = 0; t < (STRICT ? 120 : 30); t++) {
          HIT = false; var x; try { x = g.f(rng(uid + '|' + g.k + '|' + i + (t ? '|' + t : '')), H, i); } catch (e) { if (!e.redo) { STRICT = false; throw e; } why = e.message; continue; }
          if (STRICT && x && (HIT || errHit(x))) continue;   // 錯的方法剛好算出正確答案
          var key = x && plain(x.q) + '|' + (x.opts || []).join('|');
          if (x && !seen[key]) { seen[key] = 1; q = x; break; }
        }
        if (!q) { STRICT = false; throw new Error('cannot make distinct question ' + uid + ' ' + g.k + ' ' + i + (HIT ? '（錯的方法一直剛好算出正確答案，換一批數字）' : why ? '（' + why + '）' : '')); }
        q.id = uid + '-' + g.k + i; q.u = uid; q.k = g.k; q.d = g.d; if (g.ext) q.ext = true; if (g.src && q.src == null) q.src = g.src;   // 作者模板 src:'tpl'
        out.push(q);
      }
    });
    STRICT = false; return (BANK[uid] = out);
  }
  function byId(qid) {
    var m = /^(g[5-9][ab]\d+)-/.exec(String(qid || '')); if (!m) return null;
    var b = bank(m[1]).concat((UNITS[m[1]] || {}).fixed || [], checks(m[1]), [].concat.apply([], lits(m[1]).map(function (L) { return L.qs; })));
    for (var i = 0; i < b.length; i++) if (b[i].id === qid) return b[i]; return null;
  }
  function bookUnits(bid) { var b = BOOKS.filter(function (x) { return x.id === bid; })[0]; return b ? b.units.map(function (x) { return x[0]; }) : []; }
  function ready(bid) { var us = bookUnits(bid); return us.length > 0 && us.every(function (u) { return !!UNITS[u]; }); }

  // ================= 抽題 =================
  // 練習一輪（照心智圖 pickQuiz）：沒答對過 → 錯題庫裡的 → 其他；同一層照 d 由小到大（同 d 錯題先、其餘隨機）；抽出的一輪也照 d 排
  function pickRound(qs, n, okSet, mkSet, rand) {
    var dOf = function (q) { return +q.d || 1; };
    var all = qs.map(function (q) { var h = q.id; return { q: q, k: [!okSet[h] ? 0 : mkSet[h] ? 1 : 2, dOf(q), mkSet[h] ? 0 : 1, rand()] }; });
    var c = function (a, b) { for (var i = 0; i < a.k.length; i++) if (a.k[i] !== b.k[i]) return a.k[i] - b.k[i]; return 0; };
    var pk = all.sort(c).slice(0, n).map(function (x) { return { q: x.q, k: [dOf(x.q), rand()] }; });
    return pk.sort(c).map(function (x) { return x.q; });
  }
  // 測驗：從題庫抽 n 題、不重複；難度 4:4:2（不夠就從別的難度補），盡量每種題型（gen）都出到；照 d 排
  function exam(qs, n, rand) {
    qs = qs.filter(function (q) { return !q.ext; });   // 延伸題不考
    var want = { 1: Math.round(n * 0.4), 2: Math.round(n * 0.4) }; want[3] = n - want[1] - want[2];
    var by = { 1: [], 2: [], 3: [] }; shuffle(qs, rand).forEach(function (q) { (by[q.d] || by[1]).push(q); });
    var out = [], used = {};
    [1, 2, 3].forEach(function (d) {
      var gens = {}, first = [], rest = [];
      by[d].forEach(function (q) { var g = q.u + q.k; if (!gens[g]) { gens[g] = 1; first.push(q); } else rest.push(q); });
      first.concat(rest).slice(0, want[d]).forEach(function (q) { out.push(q); used[q.id] = 1; });
    });
    shuffle(qs, rand).forEach(function (q) { if (out.length < n && !used[q.id]) { out.push(q); used[q.id] = 1; } });
    return out.sort(function (a, b) { return a.d - b.d; });
  }
  // 練習一輪（國一 E7）：有素養題組的節，一半機率最後換成 1 組題組（算進 15 題；先挑還有小題沒答對過的組）；沒有題組＝照舊 pickRound
  function round(uid, okSet, mkSet, rand) {
    var L = lits(uid), qs = bank(uid);
    if (!L.length || rand() >= 0.5) return pickRound(qs, ROUND, okSet, mkSet, rand);
    var todo = L.filter(function (x) { return x.qs.some(function (q) { return !okSet[q.id]; }); }), g = (todo.length ? todo : L)[Math.floor(rand() * (todo.length || L.length))];
    return pickRound(qs, ROUND - g.qs.length, okSet, mkSet, rand).concat(g.qs);
  }
  // 單元測驗（國一 E7）：exam 抽 20－題組小題數 ＋ 1 組素養題組（放最後）；沒有題組＝照舊 exam
  function unitExam(uid, rand) {
    var L = lits(uid); if (!L.length) return exam(bank(uid), TEST_N, rand);
    var g = L[Math.floor(rand() * L.length)]; return exam(bank(uid), TEST_N - g.qs.length, rand).concat(g.qs);
  }
  // 段考模擬（E8，自己選章＝傳選了的單元 id）：22 題（4:4:2、每節輪流）＋ 1 組素養題組＝25 題；選的節都沒有題組就 25 題都抽題庫。只抽有資料的節。
  var MOCK_N = 25;
  function mock(uids, rand) {
    var us = uids.filter(function (u) { return !!UNITS[u]; }); if (!us.length) return [];
    var L = [].concat.apply([], us.map(lits)); if (!L.length) return spread(us, MOCK_N, rand);
    var g = L[Math.floor(rand() * L.length)]; return spread(us, MOCK_N - g.qs.length, rand).concat(g.qs);
  }
  // 冊 → 章：[{no:1, name:'整數與數線', units:['g7a1',…]}]（只有國一的冊有章節碼）
  function chapters(bid) {
    var b = BOOKS.filter(function (x) { return x.id === bid; })[0], out = []; if (!b || !b.ch) return out;
    b.units.forEach(function (x) { var no = +String(x[2]).split('-')[0], c = out[no - 1] || (out[no - 1] = { no: no, name: b.ch[no - 1], units: [] }); c.units.push(x[0]); });
    return out;
  }
  // 總複習：整冊每個單元輪流抽，共 n 題（難度 4:4:2），照 d 排
  function review(bid, n, rand) { return spread(bookUnits(bid), n, rand); }
  function spread(us, n, rand) {
    var per = {}, out = [];
    us.forEach(function (u) { per[u] = exam(bank(u), Math.ceil(n / us.length) + 2, rand); });
    var want = { 1: Math.round(n * 0.4), 2: Math.round(n * 0.4) }; want[3] = n - want[1] - want[2];
    var got = { 1: 0, 2: 0, 3: 0 }, used = {}, i = 0;
    for (var round = 0; round < 50 && out.length < n; round++) {
      us.forEach(function (u) {
        if (out.length >= n) return;
        var q = per[u].filter(function (x) { return !used[x.id] && got[x.d] < want[x.d]; })[0];
        if (q) { used[q.id] = 1; got[q.d]++; out.push(q); }
      });
      i++;
    }
    us.forEach(function (u) { per[u].forEach(function (q) { if (out.length < n && !used[q.id]) { used[q.id] = 1; out.push(q); } }); });
    return out.sort(function (a, b) { return a.d - b.d; });
  }
  // 選項的顯示順序（依題目 id 固定）：回 [原始索引…]
  function optOrder(Q) { return shuffle(Q.opts.map(function (x, i) { return i; }), rng('opt|' + Q.id)); }

  // ================= 判分 =================
  function z2h(s) { return String(s == null ? '' : s).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/[．。]/g, '.').replace(/[／]/g, '/').replace(/[−－]/g, '-').replace(/，|,/g, '').trim(); }
  // 一格數字：12、0.5、3/4、1又3/4、1 3/4 → 有理數；不是數字回 null
  // 國一（E1）：開頭可以有負號 -、−、－（-3、−3/4、-1又1/2）
  function parseNum(s) {
    s = z2h(s); if (!s) return null;
    if (s.charAt(0) === '-') { s = s.slice(1).trim(); if (!s || s.charAt(0) === '-') return null; var p = parseNum(s); return p && mul(p, -1); }
    var m;
    if ((m = /^(\d+)\s*(?:又|\s)\s*(\d+)\s*\/\s*(\d+)$/.exec(s))) return +m[3] ? add(+m[1], R(+m[2], +m[3])) : null;
    if ((m = /^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/.exec(s))) { var a = fromDec(m[1]), b = fromDec(m[2]); return a && b && b[0] ? div(a, b) : null; }
    return fromDec(s);
  }
  // 分數格：{w, n, d}（整數可空）；只填整數也行
  function parseFrac(v) {
    v = v || {}; var w = z2h(v.w), n = z2h(v.n), d = z2h(v.d);
    if (!w && !n && !d) return null;
    if (!n && !d) return /^\d+$/.test(w) ? { r: R(+w), n: 0, d: 1, w: +w } : null;
    if (!/^\d+$/.test(n) || !/^\d+$/.test(d) || !+d || (w && !/^\d+$/.test(w))) return null;
    return { r: add(+(w || 0), R(+n, +d)), n: +n, d: +d, w: +(w || 0), hasW: !!w };
  }
  var OK = { ok: true, msg: '' };
  function soft(msg) { return { ok: false, soft: true, msg: msg }; }
  function errMsg(Q, r) { var e = (Q.err || []).filter(function (x) { return eq(x[0], r); })[0]; return e ? e[1] : ''; }
  // 錯誤類型（E2）：err 第 3 欄 → 題目 e0 → 單元 e0 → 'calc'
  function e0(Q) { return Q.e0 || (UNITS[Q.u] || {}).e0 || 'calc'; }
  var ptKey = function (p) { return p[0] + ',' + p[1]; };
  var ptSet = function (ps) { return (ps || []).map(ptKey).sort().join(' '); };
  // 作答 → 對到的 err 列（數字比值；nums 整組 tup()；grid 點集合）
  function errRow(Q, r) {
    return (Q.err || []).filter(function (x) {
      if (Q.t === 'grid') return ptSet(x[0]) === ptSet(r);
      if (Array.isArray(x[0]) && Array.isArray(x[0][0])) return Array.isArray(r) && Array.isArray(r[0]) && x[0].length === r.length && x[0].every(function (y, i) { return eq(y, r[i]); });
      return isR(x[0]) && isR(r) && eq(x[0], r);
    })[0];
  }
  function check(Q, v) { var r = check0(Q, v); if (!r.ok && !r.soft && !r.e) r.e = e0(Q); return r; }
  // check(Q, 作答) → {ok, soft?, msg, e?}；soft＝還不算作答（沒填、分數沒約到最簡、列舉漏選）；答錯才有 e
  function check0(Q, v) {
    var i, r, row;
    var bad = function (msg, x) { var o = { ok: false, msg: msg }; row = x === undefined ? null : errRow(Q, x); if (row && row[2]) o.e = row[2]; return o; };
    switch (Q.t) {
      case 'num': {
        if (Q.form === 'f') {
          var f = parseFrac(v); if (!f) return soft('先把答案填好（分子、分母都要填）。');
          if (!eq(f.r, Q.a)) return bad(errMsg(Q, f.r) || '答案不對。', f.r);
          if (Q.simp && f.n && gcd(f.n, f.d) !== 1) return soft('一樣大了，但還可以再約分，約到最簡。');
          if (Q.mixed && f.n >= f.d && f.n) return soft('一樣大了，但要寫成帶分數（分子比分母小）。');
          return OK;
        }
        r = parseNum(v); if (!r) return soft('先填數字（可以寫 12、0.5 或 3/4）。');
        if (!eq(r, Q.a)) return bad(errMsg(Q, r) || '答案不對。', r);
        if (Q.simp && /\//.test(String(v))) { var mm = /(\d+)\s*\/\s*(\d+)\s*$/.exec(z2h(v)); if (mm && gcd(+mm[1], +mm[2]) !== 1) return soft('一樣大了，但還可以再約分，約到最簡。'); }
        return OK;
      }
      case 'nums': {
        var xs = (v || []).map(parseNum); if (xs.length < Q.a.length || xs.some(function (x) { return !x; })) return soft(xs.some(function (x) { return x; }) ? '每一格都要填數字。' : '先把每一格都填上數字。');
        var tr = Q.a.some(function (x, j) { return !eq(xs[j], x); }) && errRow(Q, xs.slice(0, Q.a.length)); if (tr) return { ok: false, msg: tr[1] || '有一格不對。', e: tr[2] };   // 整組比對（tup，例：(x, y) 寫反）
        for (i = 0; i < Q.a.length; i++) if (!eq(xs[i], Q.a[i])) return bad(errMsg(Q, xs[i]) || '有一格不對。', xs[i]);
        return OK;
      }
      case 'mc': return v == null || v === '' ? soft('先選一個答案。') : +v === Q.a ? OK : { ok: false, msg: '選錯了。', e: (Q.oe || [])[+v] || undefined };
      case 'set': {
        var ch = (v || []).map(Number); if (!ch.length) return soft('先選答案（可以選好幾個）。');
        var wrong = ch.filter(function (x) { return Q.a.indexOf(x) < 0; });
        if (wrong.length) return { ok: false, msg: '有 ' + wrong.length + ' 個選錯了：' + wrong.map(function (x) { return plain(Q.opts[x]); }).join('、') + '。', e: (Q.oe || [])[wrong[0]] || undefined };
        if (ch.length < Q.a.length) return soft('選的都對，但還少 ' + (Q.a.length - ch.length) + ' 個，再找找看！');
        return OK;
      }
      case 'grid': {   // v＝[[x,y],…]（點了哪些格子點）
        var ps = (v || []).filter(function (p) { return p && isFinite(p[0]) && isFinite(p[1]); }).map(function (p) { return [+p[0], +p[1]]; }), want = {};
        if (!ps.length) return soft('先在方格上點出答案。');
        Q.a.forEach(function (p) { want[ptKey(p)] = 1; });
        var off = ps.filter(function (p) { return !want[ptKey(p)]; });
        if (off.length) return bad(errMsg2(Q, ps) || (Q.a.length > 1 ? '有 ' + off.length + ' 個點不對。' : '點的位置不對。'), ps);
        if (ps.length < Q.a.length) return soft('點的都對，但還少 ' + (Q.a.length - ps.length) + ' 個點。');
        return OK;
      }
    }
    if (Q.t === 'ex') return exCheck(Q, v);
    return bad('');
  }
  function errMsg2(Q, ps) { var row = errRow(Q, ps); return row ? row[1] : ''; }
  // 測驗交卷：soft 也算錯（說明照給）
  // e：答錯的類型；沒作答＝'blank'、提醒型（沒約分、漏選）＝本題預設 e
  function grade(Q, v) { var r = check(Q, v); if (r.ok) return r; var blank = !!(r.soft && /^先/.test(r.msg)); return { ok: false, msg: r.msg || '答案不對。', blank: blank, e: blank ? 'blank' : r.e || e0(Q) }; }
  function ansText(Q) {
    if (Q.as) return Q.as;
    switch (Q.t) {
      case 'num': return fmt(Q.a, Q.mixed ? 'mixed' : Q.form === 'f' || Q.fr ? '' : 'dec') + (Q.suf ? ' ' + Q.suf : '');
      case 'nums':
        if (Q.form === 'pt') return '(' + Q.a.map(function (x) { return fmt(x, 'dec'); }).join(', ') + ')';
        if (Q.form === 'lin') return linText(Q.a, Q.labels);
        return Q.a.map(function (x, i) { return (Q.pre && Q.pre[i] || '') + fmt(x, Q.fr ? '' : 'dec') + (Q.labels && Q.labels[i] ? ' ' + Q.labels[i] : ''); }).join(' ');
      case 'grid': return Q.a.map(function (p) { return '(' + fmt(p[0]) + ', ' + fmt(p[1]) + ')'; }).join('、');
      case 'mc': return Q.opts[Q.a];
      case 'set': return Q.a.map(function (i) { return Q.opts[i]; }).join('、');
      case 'ex': return exText(Q);
    }
    return '';
  }
  // 一次式（form 'lin'）：a＝[係數…, 常數]、labels＝變數名 → '3x − 2'、'−x ＋ [[1/2]]'、'2x ＋ 3y − 1'
  function linText(a, labels) {
    var s = '';
    a.forEach(function (c, i) {
      c = R(c); if (!c[0]) return; var v = (labels || [])[i] || '', neg = c[0] < 0, ab = [Math.abs(c[0]), c[1]], body = v && ab[0] === 1 && ab[1] === 1 ? v : fmt(ab) + v;
      s += s ? (neg ? ' − ' : ' ＋ ') + body : (neg ? '−' : '') + body;
    });
    return s || '0';
  }

  // ================= 國二起：算式格（t:'ex'，2026-12-23）=================
  // 根式、多項式、因式分解、π 的倍數、兩個解、比 共用一種作答：打什麼都先算成「值」再比，等值就是對；等值但沒化簡只提醒（同國一約分的規矩）。
  // 值＝{'根號裡的數|文字': 有理數}：3＋2√5 → {'1|':3,'5|':2}、6π → {'1|π':6}、x²−5x → {'1|xx':1,'1|x':−5}
  function exAdd(a, b, k) { var o = {}; [[a, 1], [b, k || 1]].forEach(function (p) { Object.keys(p[0]).forEach(function (t) { var v = add(o[t] || 0, mul(p[0][t], p[1])); if (v[0]) o[t] = v; else delete o[t]; }); }); return o; }
  function exMul(a, b) {
    var o = {};
    Object.keys(a).forEach(function (s) { Object.keys(b).forEach(function (t) {
      var p = s.split('|'), q = t.split('|'), g = gcd(+p[0], +q[0]), one = {};
      one[(p[0] / g) * (q[0] / g) + '|' + (p[1] + q[1]).split('').sort().join('')] = mul(mul(a[s], b[t]), g);   // √p×√q＝g√(p/g×q/g)
      o = exAdd(o, one);
    }); });
    return o;
  }
  var exNum = function (r) { r = R(r); return r[0] ? { '1|': r } : {}; };
  var exEq = function (a, b) { return !Object.keys(exAdd(a, b, -1)).length; };
  var exConst = function (v) { return Object.keys(v).every(function (k) { return /\|$/.test(k); }); };
  function exInv(v) {   // 倒數：只收常數，根號最多兩項（乘共軛）
    var ks = Object.keys(v); if (!ks.length || !exConst(v) || ks.length > 2) return null;
    if (ks.length === 1) { var n = +ks[0].split('|')[0], o = {}; o[ks[0]] = div(1, mul(v[ks[0]], n)); return o; }
    var c = {}; c[ks[0]] = v[ks[0]]; c[ks[1]] = mul(v[ks[1]], -1);
    var i = exInv(exMul(v, c)); return i && exMul(c, i);
  }
  function exSqrt(r) {   // √(p/q)＝√(pq)/q，再把平方因數搬出來；負數沒有
    r = R(r); if (r[0] < 0) return null;
    var n = r[0] * r[1], k = 1, i; for (i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; }
    var o = {}; if (n) o[n + '|'] = R(k, r[1]); return o;
  }
  // 係數的公因數（全部是整數才算；不是回 0）
  function exCont(v) { return Object.keys(v).reduce(function (g, k) { return g === null || v[k][1] !== 1 ? null : gcd(g, v[k][0]); }, 0) || 0; }
  // 算式字串 → {v 值, n 寫了幾項, fac:[含文字的因式…], f:{還沒化簡的地方}}；看不懂＝null。收：＋ − × · ÷ / ( ) √ π ² ³ ^、一個字母的文字、1又3/4
  // 乘除由左到右、省略的 × 也一樣：3√2/2＝(3√2)/2、1/2x＝(1/2)x
  function exParse(s) {
    s = z2h(s).replace(/√\{([^{}]*)\}/g, '√($1)').replace(FR_RE, '(($1)/($2))').replace(/[＋﹢]/g, '+').replace(/[–﹣]/g, '-').replace(/[×✕＊·．]/g, '*').replace(/÷/g, '/').replace(/[（［]/g, '(').replace(/[）］]/g, ')').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[Ａ-Ｚａ-ｚ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/pi/gi, 'π').toLowerCase();
    if (!s || s.length > 60) return null;
    var f = {}, i = 0, mx = parseNum(s);
    if (mx) { var fm = /(\d+)\s*\/\s*(\d+)$/.exec(s); if (fm && (gcd(+fm[1], +fm[2]) !== 1 || +fm[2] === 1)) f.frac = 1; return { v: exNum(mx), n: 1, fac: [], f: f }; }
    s = s.replace(/\s+/g, '');
    var bad = function () { throw new Error('ex'); };
    function sum() {
      var t = { v: {}, n: 0, fac: [] }, sg = 1, first = true, x;
      for (;;) {
        if (s[i] === '+' || s[i] === '-') { sg = s[i] === '-' ? -1 : 1; i++; } else if (!first) break; else sg = 1;
        x = prod(); if (sg < 0 && x.n > 1 && !exConst(x.v)) f.par = 1; t.v = exAdd(t.v, x.v, sg); t.n += x.n; t.fac = first ? x.fac : null; first = false;
      }
      if (!t.fac) t.fac = exConst(t.v) ? [] : [t.v];
      return t;
    }
    function prod() {
      var x = pow(), t = { v: x.v, n: x.n, fac: x.fac }, ints = x.num ? 1 : 0, rads = x.rad ? 1 : 0, op;
      while (i < s.length && !/[+\-)]/.test(s[i])) {
        op = s[i] === '*' || s[i] === '/' ? s[i++] : '*'; x = pow();
        if (op === '/') {
          var inv = exInv(x.v); if (!inv) bad();
          if (Object.keys(x.v).some(function (k) { return k !== '1|'; })) f.den = 1;
          else { var c = exCont(t.v), d = x.v['1|']; if (!c || d[1] !== 1 || d[0] < 2 || gcd(c, d[0]) !== 1) f.frac = 1; }
          t.v = exMul(t.v, inv);
        } else { if (t.n > 1 || x.n > 1) f.par = 1; t.v = exMul(t.v, x.v); t.n *= x.n; t.fac = t.fac.concat(x.fac); if (x.num) ints++; if (x.rad) rads++; }
      }
      if (ints > 1 || rads > 1) f.mul = 1;
      return t;
    }
    function pow() {
      var sg = 1; if (s[i] === '-') { sg = -1; i++; }
      var x = atom(), m, k, j, v, fac;
      if (s[i] === '^') {
        m = /^\^\(?(\d)\)?/.exec(s.slice(i)); if (!m || +m[1] > 6) bad(); i += m[0].length; k = +m[1];
        if (x.num || x.rad) f.mul = 1; if (x.n > 1) f.par = 1;
        v = exNum(1); fac = []; for (j = 0; j < k; j++) { v = exMul(v, x.v); fac = fac.concat(x.fac); }
        x = { v: v, n: Math.pow(x.n, k), fac: fac };
      }
      if (sg < 0) x = { v: exMul(x.v, exNum(-1)), n: x.n, fac: x.fac, num: x.num, rad: x.rad };
      return x;
    }
    function atom() {
      var m = /^\d+(\.\d+)?/.exec(s.slice(i)), x, r, k;
      if (m) { i += m[0].length; return { v: exNum(fromDec(m[0])), n: 1, fac: [], num: true }; }
      if (s[i] === '√') {
        i++; x = atom(); k = Object.keys(x.v); if (k.length > 1 || (k.length && k[0] !== '1|')) bad();
        r = x.v['1|'] || [0, 1]; x = exSqrt(r); if (!x) bad();
        k = Object.keys(x)[0]; if (r[1] !== 1 || k !== r[0] + '|' || k === '1|') f.rad = 1;
        return { v: x, n: 1, fac: [], rad: true };
      }
      if (s[i] === '(') { i++; x = sum(); if (s[i++] !== ')') bad(); if (x.n > Math.max(1, Object.keys(x.v).length)) f.inner = 1; var c1 = Object.keys(x.v); return { v: x.v, n: x.n, fac: x.fac, num: c1.length === 1 && c1[0] === '1|' }; }
      if (/^[a-zπ]$/.test(s[i] || '')) { var o = {}; o['1|' + s[i]] = [1, 1]; i++; return { v: o, n: 1, fac: s[i - 1] === 'π' ? [] : [o] }; }
      bad();
    }
    try { var t = sum(); if (i < s.length) return null; if (Object.keys(t.v).some(function (k) { return Math.abs(t.v[k][0]) > 1e12; })) return null; t.f = f; return t; } catch (e) { return null; }
  }
  // 值 → 最簡的寫法（出題用）：'3＋2√5'、'(−1＋√13)/2'、'x²−5x＋6'、'6π−9√3'
  function exStr(v) {
    var ks = Object.keys(v); if (!ks.length) return '0';
    var L = function (k) { return k.split('|')[1]; };
    ks.sort(function (a, b) { return L(b).length - L(a).length || (L(a) < L(b) ? -1 : L(a) > L(b) ? 1 : a.split('|')[0] - b.split('|')[0]); });
    var d = ks.reduce(function (m, k) { return lcm(m, v[k][1]); }, 1), one = ks.length === 1, all = exConst(v) || one, s = '';
    ks.forEach(function (k) {
      var c = all ? mul(v[k], d) : v[k], n = Math.abs(c[0]), rad = k.split('|')[0], let_ = L(k).replace(/([a-zπ])\1*/g, function (m, x) { return x + (m.length > 3 ? '^' + m.length : ['', '', '²', '³'][m.length]); });
      var tail = (rad === '1' ? '' : '√' + rad) + let_, body = (c[1] !== 1 ? '(' + n + '/' + c[1] + ')' : n === 1 && tail ? '' : n) + tail;
      s += (c[0] < 0 ? '−' : s ? '＋' : '') + body;
    });
    return !all || d === 1 ? s : (one ? s : '(' + s + ')') + '/' + d;
  }
  function simp(s) { var t = exParse(s); if (!t) throw new Error('看不懂的算式：' + s); return exStr(t.v); }
  // 算式 → 顯示用（√ 加橫線、分數上下排、加減號兩邊空一格）
  function exShow(s) {
    var B = /\(([^()\/]+)\)\/(\d+)/g, A = /((?:\d|√\{[^{}]*\}|[a-zπ²³])+)\/(\d+)/g;
    s = String(s).replace(/-/g, '−').replace(/\+/g, '＋').replace(/√(\d+)/g, '√{$1}').replace(/√\(([^()]+)\)/g, '√{$1}').replace(/\^(\d)/g, '<sup>$1</sup>');
    var hold = [], keep = function (m, n, d) { hold.push('[[' + n + '/' + d + ']]'); return '\u0001' + (hold.length - 1) + '\u0001'; };
    s = s.replace(B, keep).replace(A, keep).replace(/([^(：])([＋−])/g, '$1 $2 ');
    return s.replace(/\u0001(\d+)\u0001/g, function (m, i) { return hold[+i]; });
  }
  /* 出一題算式格：ans＝字串或字串陣列（要寫成最簡，不是最簡會直接丟錯）；o：
       pre 格子前面的字（'x ＝'，多格給陣列）、labels 格子後面的字、suf 最後的單位、
       any:true 兩個解不分先後、sol:true 一元二次的解（a 可以是 [] 無解、[一個] 重根、[兩個]，畫面多「重根」「無解」鈕）、
       form:'ratio' 比（各格連起來是一個比，要最簡整數比）、need:'factor' 要寫成因式分解、loose:true 不管有沒有化簡、
       keys 小鍵盤多哪些鍵（單元 keys 或這裡給；沒給就從答案推）、err [[錯答字串（或整組陣列）, 說明, e], …] */
  function ex(ans, o) {
    var q = { t: 'ex', a: [].concat(ans).map(String) }; if (o) Object.keys(o).forEach(function (k) { q[k] = o[k]; });
    var r = check0(q, q.sol && !q.a.length ? ['無解'] : q.sol && q.a.length === 1 ? [q.a[0], '重根'] : q.a);
    if (!r.ok) throw new Error('ex 的答案自己判不過：' + q.a.join('、') + '（' + r.msg + '）');
    return q;
  }
  function exLazy(Q, t, A) {   // 等值但還沒寫好 → 提醒的話；好了＝''
    if (Q.loose) return '';
    var f = t.f;
    if (Q.need === 'factor') {
      if (f.inner) return '一樣大了，但括號裡的同類項還沒合併。';
      if (t.fac.length < A.fac.length) return t.fac.length < 2 ? '一樣大了，但還要寫成「幾個式子相乘」的樣子。' : '一樣大了，但還可以再分解。';
      if (t.fac.some(function (v) { return exCont(v) !== 1; }) && !A.fac.some(function (v) { return exCont(v) !== 1; })) return '一樣大了，但括號裡還有公因數，要提到外面。';
      return '';
    }
    if (f.den) return '一樣大了，但分母還有根號，要有理化。';
    if (f.rad) return '一樣大了，但根號裡還可以再化簡。';
    if (f.frac) return '一樣大了，但分數還可以再約分。';
    if (f.mul || f.inner || f.par || t.n > Math.max(1, Object.keys(t.v).length)) return exConst(t.v) ? '一樣大了，但還可以再算完、再合併。' : '一樣大了，但括號還沒乘開，或同類項還沒合併。';
    return '';
  }
  function exSame(xs, ys, any) {   // 一組值相等？any＝不分先後
    if (xs.length !== ys.length) return false; if (!any) return xs.every(function (x, i) { return exEq(x, ys[i]); });
    var left = ys.slice(); return xs.every(function (x) { for (var i = 0; i < left.length; i++) if (exEq(x, left[i])) { left.splice(i, 1); return true; } return false; });
  }
  function exUniq(vs) { return vs.filter(function (x, i) { return !vs.slice(0, i).some(function (y) { return exEq(x, y); }); }); }
  function exRatio(xs, ys) { return xs.length === ys.length && xs.every(function (x, i) { return exEq(exMul(x, ys[0]), exMul(ys[i], xs[0])); }); }
  function exCheck(Q, v) {
    var cs = (Array.isArray(v) ? v : [v]).map(function (x) { return String(x == null ? '' : x).trim(); }), any = Q.any || Q.sol, V = function (x) { return exParse(x).v; };
    if (!cs.some(Boolean)) return soft('先把答案填好。');
    if (Q.sol && cs.indexOf('無解') >= 0) cs = [];
    else if (Q.sol && cs.indexOf('重根') >= 0) { cs = cs.filter(function (x) { return x && x !== '重根'; }); if (cs.length !== 1) return soft('先填那一個解，再按「重根」。'); }
    else {
      if (any) cs = [].concat.apply([], cs.map(function (x) { return x.indexOf('±') < 0 ? x : [x.replace(/±/g, '+'), x.replace(/±/g, '-')]; }));   // 公式解可以整條寫 (−3±√5)/2
      var full = cs.filter(Boolean);
      if (any ? full.length < (Q.sol ? 2 : Q.a.length) : full.length < cs.length || cs.length < Q.a.length) return soft(Q.sol ? '兩格都要填；兩個解一樣就按「重根」，沒有解就按「無解」。' : '每一格都要填。');
      cs = full;
    }
    var ps = cs.map(exParse), k = ps.indexOf(null); if (k >= 0) return soft('先檢查一下，「' + cs[k] + '」這個寫法看不懂。');
    var xs = ps.map(function (p) { return p.v; }), dup = false;
    if (Q.sol) xs = xs.filter(function (x, i) { var d = xs.slice(0, i).some(function (y) { return exEq(x, y); }); dup = dup || d; return !d; });   // 同一個數填兩次＝重根
    var AS = Q.a.map(exParse), as = AS.map(function (p) { return p.v; });
    if (Q.form === 'ratio' ? exRatio(xs, as) : exSame(xs, as, any)) {
      for (var i = 0; i < ps.length; i++) {
        var A = AS.filter(function (p) { return exEq(p.v, ps[i].v); })[0] || AS[i], m = exLazy(Q, ps[i], A); if (m) return soft(m);
      }
      if (Q.form === 'ratio' && !Q.loose && !exSame(xs, as)) return soft('比一樣，但還沒化成最簡單的比。');
      return OK;
    }
    var row = (Q.err || []).filter(function (e) {
      if (Array.isArray(e[0])) return (Q.form === 'ratio' ? exRatio : exSame)(xs, Q.sol ? exUniq(e[0].map(V)) : e[0].map(V), any);   // 解：孩子填的已經去掉重複（上面 xs），錯法 ['5','5'] 也要，才對得上
      return xs.some(function (x) { return exEq(x, V(e[0])) && !as.some(function (a) { return exEq(a, x); }); });
    })[0];
    var o = { ok: false, msg: (row && row[1]) || (Q.sol && xs.length < as.length ? '解的個數不對，還有一個。' : Q.a.length > 1 ? '有一格不對。' : '答案不對。') }; if (row && row[2]) o.e = row[2]; return o;
  }
  // 小鍵盤（iPad、手機的數字鍵盤沒有這些）：字串，畫面在 grade/g8-ui.js
  function exKeys(Q) {
    var s = Q.keys || (UNITS[Q.u] || {}).keys || (Q.a || []).join('') + '√/', out = ['−', '＋', '(', ')'];
    if (/[a-z]/.test(s)) s += '²';
    ['√', '/', 'π', '²', '³'].concat(s.match(/[a-z]/g) || []).forEach(function (c) { if (s.indexOf(c) >= 0 && out.indexOf(c) < 0) out.push(c); });
    if (Q.sol || Q.any) out.push('±'); return out;
  }
  function exText(Q) {
    var P = [].concat(Q.pre || []), one = Q.sol || Q.any, val = Q.a.map(exShow), end = Q.suf ? ' ' + Q.suf : '';
    if (Q.sol && !val.length) return '無解';
    if (Q.form === 'ratio') return (P[0] ? P[0] + ' ' : '') + val.join('：');
    if (one) return (P[0] ? P[0] + ' ' : '') + val.join(' ' + (Q.join || '或') + ' ') + end + (Q.sol && val.length === 1 ? '（重根）' : '');
    return val.map(function (x, i) { return (P[i] ? P[i] + ' ' : '') + x + ((Q.labels || [])[i] ? ' ' + Q.labels[i] : ''); }).join('、') + end;
  }

  // ================= 顯示 =================
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // [[n/d]] → 上下排分數（資料檔是我們自己寫的固定字，可以有 <b>、<br>）
  // 分子分母也可以是字（例 [[圓心角/360]]）
  var FR_RE = /\[\[([^\[\]\/<>]{1,24})\/([^\[\]\/<>]{1,24})\]\]/g;   // 24：根式的分子（−11＋3√{145}）
  // √{12} → 根號加橫線；SVG 的字用 txt()，也收 √{12}
  function html(s) { return String(s == null ? '' : s).replace(FR_RE, '<span class="fr"><span class="fr-n">$1</span><span class="fr-d">$2</span></span>').replace(/(\d*)√\{([^{}]*)\}/g, '<span class="rt">$1<span class="rr"><i>√</i><span>$2</span></span></span>'); }   // 係數跟根號包在一起，才不會斷成兩行
  var RT_RE = /√\{([^{}]*)\}/g;
  // 圖當選項（E6）：<svg … aria-label="X">…</svg> 的純文字＝X
  function plain(s) { return String(s == null ? '' : s).replace(/<svg\b[^>]*?aria-label="([^"]*)"[^>]*>[\s\S]*?<\/svg>/gi, ' $1 ').replace(FR_RE, function (m, n, d) { var P = function (x) { return /√/.test(x) && /.[＋−]/.test(x) ? '(' + x + ')' : x; }; return ' ' + P(n) + '/' + P(d) + ' '; }).replace(/√\{(\d+)\}/g, '√$1').replace(RT_RE, '√($1)').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }

  // ================= 錯題庫（kids-mistakes.js 數學 type 'grade'）=================
  // id 'mg:<題目id>'，p＝{type:'grade', qid, b:冊別 單元X（紙本原題再加「・出處」）, q:題目純文字（清單顯示）}；重做用 qid 找回原題
  // 國一（E11）：p＝{type:'grade', qid, b:冊別名（七上）, q:題目純文字前 30 字, e:最近一次答錯的錯誤類型}（省同步空間；重做用 qid 重建原題）
  function mkEntry(Q, e) {
    if (!isG7(Q.u)) return { id: 'mg:' + Q.id, p: { type: 'grade', qid: Q.id, b: label(Q.u) + (Q.src ? '・' + Q.src : ''), q: plain(Q.q).slice(0, 160) } };
    var p = { type: 'grade', qid: Q.id, b: bookOf(Q.u).book.name, q: (Q.pq || plain(Q.q)).slice(0, 30) }; if (e) p.e = String(e).slice(0, 8);   // pq＝題目自備的純文字（繁分數等 plain() 會黏在一起的版面）
    return { id: 'mg:' + Q.id, p: p };
  }
  /* 國一每題作答紀錄（grade.html 國一題用；W＝window 或測試假物件）：
     KidsCoins.answer(ok,'math')、KidsDaily.rec('math', ok, null, 之前答對幾次, 'J1')、KidsMistakes.record('math','mg:'+id, ok, p)、答對 kids_mg.c[id]＋1（上限 2，只在本機）
     答對時錯題的 p.e 保留上次答錯的類型。回 {old:學過 2 次不算, g:錯題庫回傳}。只寫既有 key kids_mg。 */
  function answer(Q, ok, e, W) {
    var LS = W.localStorage, tk = track(Q.u), n = 0, res = { old: false, g: null };
    var ld = function () { try { return JSON.parse(LS.getItem('kids_mg')) || {}; } catch (x) { return {}; } };
    try { n = Math.min(2, +((ld().c || {})[Q.id]) || 0); } catch (x) { }
    try { if (W.KidsCoins) W.KidsCoins.answer(!!ok, 'math'); } catch (x) { }
    try { if (W.KidsDaily) res.old = W.KidsDaily.rec('math', !!ok, null, n, tk, { id: 'mg:' + Q.u, name: label(Q.u) }) === false; } catch (x) { }
    try {
      if (W.KidsMistakes) {
        var m = mkEntry(Q, ok ? null : e);
        if (ok) { var cur = (W.KidsMistakes.list('math') || []).filter(function (x) { return x.id === m.id; })[0]; if (cur && cur.p && cur.p.e) m.p.e = cur.p.e; }
        res.g = W.KidsMistakes.record('math', m.id, !!ok, m.p);
      }
    } catch (x) { }
    if (ok) try { var s = ld(); s.c = s.c || {}; s.c[Q.id] = Math.min(2, (+s.c[Q.id] || 0) + 1); LS.setItem('kids_mg', JSON.stringify(s)); if (W.KESync && W.KESync.touch) W.KESync.touch(); } catch (x) { }
    return res;
  }
  function fromMistake(p) { return p && p.type === 'grade' ? byId(p.qid) : null; }

  var H = { isR: isR, same: same, R: R, add: add, sub: sub, mul: mul, div: div, eq: eq, cmp: cmp, gcd: gcd, lcm: lcm, fromDec: fromDec, toDec: toDec, fmt: fmt, fr: fr, comma: comma, ri: ri, pick: pick, shuffle: shuffle, mc: mc, set: set, num: num, nums: nums, Q: Q, svg: svgWrap, txt: txt, tw: tw, box: box, INK: INK,
    mce: mce, tup: tup, grid: grid, nice: nice, NICE_D: NICE_D, nline: nline, bars: bars, linText: linText, plane: plane,
    ex: ex, simp: simp, exShow: exShow, G: G, fig: fig, boxplot: boxplot, chart: chart, solid: solid, tree: tree };
  var MG = { BOOKS: BOOKS, EXTRA: EXTRA, ROUND: ROUND, TEST_N: TEST_N, REVIEW_N: REVIEW_N, PASS: PASS, H: H, UNITS: UNITS, unit: unit, bank: bank, byId: byId, bookOf: bookOf, bookUnits: bookUnits, label: label, ready: ready,
    rng: rng, hash: hash, shuffle: shuffle, pickRound: pickRound, exam: exam, review: review, optOrder: optOrder, parseNum: parseNum, parseFrac: parseFrac, check: check, grade: grade, ansText: ansText, html: html, plain: plain, esc: esc, mkEntry: mkEntry, fromMistake: fromMistake,
    MOCK_N: MOCK_N, track: track, more: more, lits: lits, checks: checks, gatePass: gatePass, round: round, unitExam: unitExam, mock: mock, chapters: chapters, answer: answer, e0: e0, exParse: exParse, exEq: exEq, errHit: errHit, valSame: valSame, exKeys: exKeys, exShow: exShow };
  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
  root.MG = MG;
})(typeof window !== 'undefined' ? window : globalThis);
