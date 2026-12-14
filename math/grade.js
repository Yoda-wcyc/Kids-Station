/* math/grade.js — 五上（2026-12-07 整冊；單元七〈線對稱圖形〉2026-11-24 先上）／五下／六上／六下數學（康軒，2026-11-06）的題目引擎。純函式：瀏覽器（window.MG）與 Node（require）共用，不碰 DOM／localStorage。
   單元清單（BOOKS）依 115 學年度屏東縣國小公開的康軒數學領域教學計畫（見 README）；全部「待課本核對」，重點與題目都是原創。
   資料：math/grade/<單元id>.js 呼叫 MG.unit({id, cards, gens})：
     cards：[{t:一句白話重點, ex:例題＋完整算法, why:公式為什麼, svg?:圖}]（字串可用 [[n/d]] 畫上下排分數、w[[n/d]] 帶分數）
     gens ：[{k:代號, d:1|2|3, n:題數, f:function (r, H) → 題目}]；r＝固定種子亂數（單元id＋k＋第幾題），同一題每次都一樣（錯題 id 不會變）
            ext:true＝延伸題（可能超出課本範圍；同 mindmap 的 ext）：只在練習、錯題重做出現並標「延伸」，不進單元測驗／總複習（exam）和段考複習（網站根目錄 exam.js）
   題目：{q:題目, t:'num'|'nums'|'mc'|'set', why:解說, v:驗算用參數, svg?, ...}
     num ：a＝有理數 [分子,分母]；form 'f'＝分數格（整數＋分子／分母），否則一格（可打 12、0.5、3/4、1又3/4）；suf＝格子後面的單位；
           simp＝要最簡分數（一樣大但沒約分→提醒、不算對錯）；mixed＝要帶分數；fr＝一格作答、但「正確答案」用分數顯示（num／nums 都可用；國一，2026-12-03）；err＝[[常見錯答, 說明]]
     nums：a＝[有理數…]、labels＝每格後面的字（例 ['時','分']）
     mc  ：opts＝選項（第 0 個不一定是答案，a＝正解索引）、ov＝選項的值（驗算用）；畫面依題目 id 固定打散
     set ：opts、a＝[正解索引…]、ov；全部選對才算對，漏選（選的都對）只提醒、不算對錯
   判分照分數頁（math/paper.js）：等值都算對（0.5＝[[1/2]]、沒約分的分數），題目要最簡分數時「一樣大了，但還可以再約分」只提醒。
   驗算：test/math-grade.test.js 用 test/mg-verify/<單元id>.js 的另一種算法逐題比對答案。
   國一（g7a／g7b，2026-12-03，docs/G7_MATH_SPEC.md §4-2 E1～E13；格式與範例見 math/grade/G7_FORMAT.md）：
     負數輸入（neg:true 顯示 ± 鈕）、err 第 3 欄＝錯誤類型 e（mc 用 oe）、nums form 'lin'／'pt'、新題型 grid（點格子）、
     素養題組 lit、應用題作者 MG.more、理解關卡 checks、段考模擬 mock、H.nice、label「七上 1-2」、國一錯題 p（q 30 字＋e）。
     五六年級題目、紀錄格式不變。 */
(function (root) {
  'use strict';
  // units 每格：[id, 名稱]；國一多第 3 欄＝章節碼、第 4 欄＝三家版本對照 {k 康軒, h 翰林, n 南一}（待課本目錄核對）；ch＝章名
  var V3 = function (k, h, n) { return { k: k, h: h || k, n: n || k }; };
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
        ['g7b12', '幾何符號與垂直', '6-1', V3('6-1', '第6章')], ['g7b13', '線對稱', '6-2', V3('6-1', '第6章')], ['g7b14', '三視圖', '6-3', V3('6-1', '第6章')]] }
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
  // 選擇題：ans＝正解的值，wrong＝錯答候選（值），show＝值 → 顯示字（預設 fmt）。回 {t:'mc', opts, ov, a}
  function mc(ans, wrong, show, n) {
    show = show || function (x) { return isR(x) ? fmt(x) : String(x); }; n = n || 4;
    var ov = [ans], seen = {}; seen[show(ans)] = 1;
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
  function num(a, o) { var q = { t: 'num', a: R(a) }; if (o) Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return q; }
  function nums(a, labels, o) { var q = { t: 'nums', a: a.map(function (x) { return R(x); }), labels: labels }; if (o) Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return q; }
  // q(題目, 解說, 答案物件, 驗算參數, 其他)：組一題
  function Q(q, why, ans, v, extra) { if (!ans) return null; var o = { q: q, why: why, v: v || {} }; Object.keys(ans).forEach(function (k) { o[k] = ans[k]; }); if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); return o; }
  // ---- 國一（2026-12-03）----
  // 選擇題＋錯誤類型：wrong＝[[錯答值, e代碼], …] → 同 mc()，另附 oe（每個選項的 e，正解 null）
  function mce(ans, wrong, show, n) {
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
  function txt(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 16) + '" text-anchor="' + (o.a || 'middle') + '" font-weight="700" fill="' + (o.c || INK) + '">' + s + '</text>'; }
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
    b += '<g stroke="#fff" stroke-width="2" style="paint-order:stroke">' + num + '</g>';   // 刻度數字畫在直線、三角形上面、描白邊，才不會被蓋住
    // 點的字放在離軸遠的那一側（x＜0 放左、y＜0 放下），才不會壓到軸上的刻度數字（12-03 實看 g7b4 的 B(−1, 5)）
    (o.pts || []).forEach(function (p) { var L = p[0] < 0 && p[0] > -n, D = p[1] < 0 && p[1] > -n; b += '<circle class="pt" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="#d9480f"/>' + (p[2] ? txt(X(p[0]) + (L ? -8 : 8), Y(p[1]) + (D ? 18 : -7), p[2], { fs: 14, a: L ? 'end' : 'start', c: '#d9480f' }) : ''); });
    return '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + W + '" width="' + W + '" height="' + W + '" role="img" aria-label="' + String(o.label || '坐標平面').replace(/"/g, '') + '" data-o="' + O + '" data-cs="' + cs + '">' + b + '</svg>';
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
    if (isG7(u.id)) (u.gens || []).forEach(function (g) { if (!/^[a-zA-Z]+$/.test(g.k) || /^w/.test(g.k) || g.k === 'x' || g.k === 'L') throw new Error(u.id + ': 本節 gens 的 k 只能用英文字母、不能 w 開頭、不能是 x／L：' + g.k); });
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
  // 一個單元的題庫（照 gens 順序；同一單元題目文字重複、或出題回 null（例：選擇題湊不出合格選項）就換種子重抽，最多 30 次）
  // 國一：gens 後面接 MG.more 的作者題（gens 順序＝本節 gens、再作者題，上線後不動）
  function bank(uid) {
    if (BANK[uid]) return BANK[uid];
    var u = UNITS[uid]; if (!u) return [];
    var out = [], seen = {}, ks = {};
    u.gens.concat((MORE[uid] || {}).gens || []).forEach(function (g) {
      if (isG7(uid)) { if (ks[g.k]) throw new Error(uid + ': gens 的 k 重複 ' + g.k); ks[g.k] = 1; }
      for (var i = 0; i < g.n; i++) {
        var q = null;
        for (var t = 0; t < 30; t++) {
          var x = g.f(rng(uid + '|' + g.k + '|' + i + (t ? '|' + t : '')), H, i);
          var key = x && plain(x.q) + '|' + (x.opts || []).join('|');
          if (x && !seen[key]) { seen[key] = 1; q = x; break; }
        }
        if (!q) throw new Error('cannot make distinct question ' + uid + ' ' + g.k + ' ' + i);
        q.id = uid + '-' + g.k + i; q.u = uid; q.k = g.k; q.d = g.d; if (g.ext) q.ext = true; if (g.src && q.src == null) q.src = g.src;   // 作者模板 src:'tpl'
        out.push(q);
      }
    });
    return (BANK[uid] = out);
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
        return Q.a.map(function (x, i) { return fmt(x, Q.fr ? '' : 'dec') + (Q.labels && Q.labels[i] ? ' ' + Q.labels[i] : ''); }).join(' ');
      case 'grid': return Q.a.map(function (p) { return '(' + fmt(p[0]) + ', ' + fmt(p[1]) + ')'; }).join('、');
      case 'mc': return Q.opts[Q.a];
      case 'set': return Q.a.map(function (i) { return Q.opts[i]; }).join('、');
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

  // ================= 顯示 =================
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // [[n/d]] → 上下排分數（資料檔是我們自己寫的固定字，可以有 <b>、<br>）
  // 分子分母也可以是字（例 [[圓心角/360]]）
  var FR_RE = /\[\[([^\[\]\/<>]{1,12})\/([^\[\]\/<>]{1,12})\]\]/g;
  function html(s) { return String(s == null ? '' : s).replace(FR_RE, '<span class="fr"><span class="fr-n">$1</span><span class="fr-d">$2</span></span>'); }
  // 圖當選項（E6）：<svg … aria-label="X">…</svg> 的純文字＝X
  function plain(s) { return String(s == null ? '' : s).replace(/<svg\b[^>]*?aria-label="([^"]*)"[^>]*>[\s\S]*?<\/svg>/gi, ' $1 ').replace(FR_RE, ' $1/$2 ').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }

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
    mce: mce, tup: tup, grid: grid, nice: nice, NICE_D: NICE_D, nline: nline, bars: bars, linText: linText, plane: plane };
  var MG = { BOOKS: BOOKS, EXTRA: EXTRA, ROUND: ROUND, TEST_N: TEST_N, REVIEW_N: REVIEW_N, PASS: PASS, H: H, UNITS: UNITS, unit: unit, bank: bank, byId: byId, bookOf: bookOf, bookUnits: bookUnits, label: label, ready: ready,
    rng: rng, hash: hash, shuffle: shuffle, pickRound: pickRound, exam: exam, review: review, optOrder: optOrder, parseNum: parseNum, parseFrac: parseFrac, check: check, grade: grade, ansText: ansText, html: html, plain: plain, esc: esc, mkEntry: mkEntry, fromMistake: fromMistake,
    MOCK_N: MOCK_N, track: track, more: more, lits: lits, checks: checks, gatePass: gatePass, round: round, unitExam: unitExam, mock: mock, chapters: chapters, answer: answer, e0: e0 };
  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
  root.MG = MG;
})(typeof window !== 'undefined' ? window : globalThis);
