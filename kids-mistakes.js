/* kids-mistakes.js — 錯題庫（社會、自然、數學天平、AI；英文另有 app.js 的 ke_mistakes，不動）
   規則（比照英文 app.js record()）：
   - 答錯 → 收進錯題庫（c 歸零、w＋1、t＝現在）；畢業後又答錯 → 重新收進（w 接著累加）。
   - 在錯題庫裡的題：連續答對 3 次（GRAD）就畢業移出，留墓碑 {d:1}，同步到別台才不會被救回來。
   - 「只練錯題」＝把還在錯題庫裡的題混成一輪作答（每科最多 30 題）；一輪結束送 practice_round '<科>:mistakes'。
   localStorage kids_mistakes = { social:{id:entry}, science:{…}, math:{…}, ai:{…} }
     entry＝{c, w, t, u, p, b?}；墓碑＝{d:1, w, t, u}；b（12-11a）＝畢業後又答錯、回到錯題本那一刻的 w（家長頁「同一題錯 3 次」只算 w − b；從沒畢業過就沒有 b）
     c＝在錯題庫裡連續答對幾次、w＝累計答錯次數、t＝最近一次答錯、u＝最後更新、p＝顯示／重練用的資料（各科不同，見下）
     社會／自然 id＝'<單元>|w|<重點pid>|<詞>'（考考自己）、'<單元>|a|<節點id>'（背架構）、'<單元>|q|<題目雜湊>'（練習題）、'<單元>|L|<題組id>:<題id>'（素養題組，2026-11-01）
       p＝{u:單元, k:'w'|'a'|'q'|'L', s:那句重點／上層位置／題目, a:正確答案, pid?, ci?}
     數學 id＝'eq:<方程式>'，p＝{q:方程式}（天平）；'gcd:<數字>[:gcd|lcm]'，p＝{type:'gcd', nums:[數字], mode:'both'|'gcd'|'lcm', q:顯示文字}（短除法）；
       'gcdword:<模板>:<數字>'，p＝{type:'gcdword', t:模板 id, v:[數字], q:顯示文字}（短除法應用題，math/gcd-word.js 用 t＋v 原題重做）；
       'mul:<題型>:<數字>'，p＝{type:'multiples', k:題型, v:[數字], q:顯示文字}（倍數與公倍數，math/multiples.js 用 k＋v 原題重做，2026-10-21）；
       'mx:<a>x<b>'，p＝{type:'multiply', a, b, lv, q:'a×b'}（乘法快算，2026-10-21）；
       'frc:<題型>:<數字>'，p＝{type:'fraction', k:題型, v:[aw,an,ad,bw,bn,bd], q:顯示文字}（分數比較大小，math/fraction.js 用 k＋v 原題重做；清單用 v 畫上下排的分數，2026-10-27）
       'mg:<題目id>'，p＝{type:'grade', qid, b:'五下 單元一', q:題目純文字}（五下～六下 math/grade.js 用 qid 找回原題，2026-11-06；五上單元七線對稱 'mg:g5a7-…' 2026-11-24 起，紙本原題 'mg:g5a7-pp1'、'pp2' 由 paper.js MG_ROWS 補進來）；
       'fa:<數>±<數>[±<數>]'（數＝[整數.]分子_分母，例 'fa:1_3+3_4'、'fa:2.1_3-1_4'、三個數 'fa:2.1_2+1.4_5-3.2_3'），p＝{type:'fracadd', v:[aw,an,ad,bw,bn,bd(,cw,cn,cd)], op:'+'|'-'|兩個字, q:顯示文字}（異分母分數加減，
         math/fracadd.js FA.fromId 用 id 原題重做；歸五上單元六；隨機題會一直冒新的 → 未畢業最多留 MAX_FA＝50 題，超過把最舊答錯的蓋墓碑擠掉，2026-11-09；紙本上錯的異分母題由家長登錄在 math/paper.js FA_ROWS、seedPaper 補進來，2026-11-19）；
       'pp:<題>'（紙本錯題 math/paper.js，家長用連結加入）、'pv:<題>'（類題答錯）、'pf:<題>'（約分通分 15 題答錯，2026-11-05）、'pm:'／'pe:'（期中錯題／期中類題）、'ps:'（扇形小考錯題，2026-11-06）、'pc:'（期中第 15、17 題類題 5 題，2026-11-06），p＝{type:'paper', set:'p'|'v'|'f'|'m'|'e'|'s'|'c', pid, src:來源, tag:'x'|'r'|'', q:顯示文字}（2026-11-03）
     AI id＝'<頁>|<第幾關>'，p＝{pg, tag, q:題目, opts:[選項], c:正解索引, why:說明}（全部是純文字，畫面一律跳脫）
     全民英檢 gept id＝gept/data 的題目 id（'e-L1-01-03'、'i-M-01-R3-12'；級別＝id 第一個字），p＝{u:級 e|i|a, pt:部分 L1…R3, s:題目短句（≤ 60 字）}（gept/gept.js；gept/practice.html?mistakes=1&lv=<級> 用 id 找回原題重做，
       連對 3 次畢業；題庫會越寫越多 → 未畢業最多留 MAX_GEPT＝100 題，超過把最舊答錯的蓋墓碑擠掉，同異分母；2026-11-15）
     💰 財商 finance id＝finance/data 的題目 id＝單元＋題號（'f1u1-p03' 練習、'f1u1-t5' 測驗；上線後不能改，改了舊錯題就找不回原題），p＝{u:單元, s:題目（≤ 60 字）}
       （finance/finance.js；finance/unit.html?mistakes=1[&u=<單元>] 用 id 找回原題重做；連對 3 次畢業；未畢業最多留 MAX_FIN＝60 題，超過把最舊答錯的蓋墓碑擠掉，同全民英檢；2026-12-02）
     📝 五年級國語「語文能力」chinese id＝chinese/g5/data 的題目 id（'c5zy-01'；7 個單元見 C5，上線後不能改 id），p＝{}：存檔、同步都只有 id，題目、短文、正解、解說用 c5P 從題庫補（liveList 一律補好；
       題庫由 c5Load 照錯題用到的單元載）；在 chinese/reading.html?mistakes=1 重練（2026-12-13，段考複習 exam.js 收進來）
     地理 id＝geo/data 的題目 id（'t1-p04'、'w3-t02'；單元由 id 推），p＝{ty:題型 tap|drag|mc|puzzle, s:題目文字}（只存這兩樣，不存圖；geo/unit.html?mistakes=1 用 id 找回原題、原題型重出，連對 3 次畢業，2026-11-09）
   🔁 隔天複習（間隔重複，2026-11-01，只開在社會、自然＝SPACED；國語、數學、AI 照舊「連對 3 次」）：
     答錯 → c＝0、due＝明天；到期（台北時間的日子 ≥ due）答對 → c＋1，due＝今天＋[1,3,7][c]（1 天 → 3 天 → 7 天）；7 天那次也答對（c 已經是 2）→ 畢業留墓碑。
     還沒到期答對：不動（不算數）。舊錯題沒有 due → 當作今天到期。c 照舊 0～2（＝過了幾次間隔），錯題庫的 ●○○ 也照用。
     互動圖題／實驗模擬（2026-11-02）：id＝'<單元>|I|<題id>'，p＝{u, k:'I', s:題目, a:正確答案}（mindmap/data/<科>/interactive.js，重做時照題目 init 重現）。
     閃卡按「再想想」也收進來：id＝'<單元>|F|<卡id>'，p＝{u, k:'F', s:背面說明, a:正面名詞}（mindmap/data/<科>/cards.js）。
   同步（syncmerge v4 的 mk 欄位）：各科依題目 id 聯集；同一題 u 較新的勝（墓碑也是；一樣新時 墓碑 ＞ 有 due ＞ 沒 due），答錯次數 w 取較大；墓碑每科最多留 300 筆（最新的）。
   _core 是純函式（不碰 DOM），Node 可以直接 require 來測；畫面（錯題清單、AI 重答）由首頁 subjects.js 呼叫 page()／aiPlay()。 */
(function (G) {
  'use strict';

  // ================= _core：純函式 =================
  var SUBJ = ['chinese', 'social', 'science', 'math', 'ai', 'geo', 'gept', 'finance'];   // finance（2026-12-02，見檔頭）；geo（2026-11-09，見檔頭）；chinese（2026-11-01）：id＝'<篇id>:<題id>'，p＝{a:篇id, q:題id, t:篇名, s:題目, ans:正解文字}（chinese/reading.js）
  var GRAD = 3, MAX_DEL = 300, MAX_ID = 200, MAX_P = 4000, ROUND = 30, MAX_FA = 50, MAX_GEPT = 100, MAX_FIN = 60;
  var SPACED = ['social', 'science'], IV = [1, 3, 7], DAY = 864e5, TPE = 8 * 3600e3;
  function dayIdx(t) { return Math.floor((+t + TPE) / DAY); }   // 台北時間的第幾天
  function isDue(e, now) { return !!e && !e.d && !(e.due > dayIdx(now)); }
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : null; }
  function nat(x) { x = +x; return isFinite(x) && x > 0 ? Math.floor(x) : 0; }
  function canon(x) {
    if (Array.isArray(x)) return '[' + x.map(canon).join(',') + ']';
    if (x && typeof x === 'object') return '{' + Object.keys(x).sort().filter(function (k) { return x[k] !== undefined; }).map(function (k) { return JSON.stringify(k) + ':' + canon(x[k]); }).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  // p：只收純 JSON、太大的丟掉（同步文件不要被灌爆）
  function normP(p) {
    if (!obj(p)) return {};
    try { var s = JSON.stringify(p); return s.length <= MAX_P ? JSON.parse(s) : {}; } catch (e) { return {}; }
  }
  function normEntry(e) {
    if (!obj(e)) return null;
    var t = nat(e.t), u = Math.max(nat(e.u), t);
    if (e.d) return { d: 1, w: nat(e.w), t: t, u: u };
    var o = { c: Math.min(nat(e.c), GRAD - 1), w: Math.max(1, nat(e.w)), t: t, u: u, p: normP(e.p) };
    if (nat(e.due)) o.due = nat(e.due);
    if (nat(e.b) && nat(e.b) < o.w) o.b = nat(e.b);   // 12-11a：畢業後又回錯題本那一刻的 w（見 pick）
    return o;
  }
  function okId(k) { return typeof k === 'string' && k.length > 0 && k.length <= MAX_ID && k.charAt(0) !== '_'; }
  // 一科的錯題本：整理每筆、墓碑只留最新的 MAX_DEL 筆
  function normBook(b) {
    var o = {}, x = obj(b) || {}, dead = [];
    Object.keys(x).sort().forEach(function (k) { if (!okId(k)) return; var e = normEntry(x[k]); if (!e) return; o[k] = e; if (e.d) dead.push(k); });
    if (dead.length > MAX_DEL) {
      dead.sort(function (a, c) { return (o[c].u - o[a].u) || (a < c ? -1 : 1); }).slice(MAX_DEL).forEach(function (k) { delete o[k]; });
    }
    return o;
  }
  function normAll(x) {
    var o = {}, d = obj(x) || {};
    SUBJ.forEach(function (s) { var b = normBook(d[s]); if (Object.keys(b).length) o[s] = b; });
    return o;
  }
  // 兩筆取哪一筆：u 新的勝；一樣新比內容（不含 w，順序才跟 w 無關＝結合律成立）；w 一律取較大
  function noW(e) { var o = {}; Object.keys(e).forEach(function (k) { if (k !== 'w' && k !== 'b') o[k] = e[k]; }); return canon(o); }
  // 一樣新時：墓碑 ＞ 有 due ＞ 沒 due（墓碑先勝＝不讓畢業的題復活；有 due 勝＝舊版裝置丟掉 due 也蓋不掉排程；三級全序，合併才能交換、結合）
  function rk(e) { return e.d ? 2 : e.due ? 1 : 0; }
  function pn(e) { return e.d ? 0 : Object.keys(obj(e.p) || {}).length; }   // 12-08c：再一樣時 p 欄位多的勝（同 syncmerge.js pnMk；財商同步不帶題目字）
  function pick(a, b) {
    if (!a) return b; if (!b) return a;
    var x = a.u !== b.u ? (a.u > b.u ? a : b) : rk(a) !== rk(b) ? (rk(a) > rk(b) ? a : b) : pn(a) !== pn(b) ? (pn(a) > pn(b) ? a : b) : (noW(a) >= noW(b) ? a : b), w = Math.max(a.w, b.w);
    // 12-11a b：取兩邊「基準」較大的（墓碑的基準＝它的 w），封頂 w − 1（同 syncmerge.js pickMk）
    var v = x.d ? 0 : Math.min(w - 1, Math.max(base(a), base(b)));
    if (x.w === w && (x.b || 0) === v) return x;
    var o = {}; Object.keys(x).forEach(function (k) { o[k] = x[k]; }); o.w = w; if (v > 0) o.b = v; else delete o.b; return o;
  }
  function base(e) { return e.d ? nat(e.w) : nat(e.b); }
  function mergeBook(a, b) {
    a = normBook(a); b = normBook(b);
    var o = {}; Object.keys(a).concat(Object.keys(b)).sort().forEach(function (k) { if (!(k in o)) o[k] = pick(a[k], b[k]); });
    return normBook(o);
  }
  function mergeAll(a, b) {
    a = normAll(a); b = normAll(b);
    var o = {}; SUBJ.forEach(function (s) { if (a[s] || b[s]) { var m = mergeBook(a[s] || {}, b[s] || {}); if (Object.keys(m).length) o[s] = m; } });
    return o;
  }
  // 記一次作答（改 book）：回 'added'｜'counted'｜'graduated'｜null（答對、但不在錯題庫；spaced 時還沒到期也是 null）
  // spaced＝間隔制（社會、自然）：答錯 due＝明天；到期答對才 c＋1、排下一個間隔，第 3 次（7 天）到期答對畢業
  function mark(book, id, ok, p, now, spaced) {
    var cur = book[id], live = cur && !cur.d ? cur : null, t = Math.max(nat(now), cur ? cur.u + 1 : 0);
    if (!ok) {
      book[id] = { c: 0, w: ((cur && cur.w) || 0) + 1, t: t, u: t, p: obj(p) ? normP(p) : ((live && live.p) || {}) };
      var b0 = cur ? (cur.d ? nat(cur.w) : nat(cur.b)) : 0; if (b0 > 0) book[id].b = b0;   // 12-11a：畢業後又答錯＝回錯題本，記下那一刻的 w；還在錯題本就沿用
      if (spaced) book[id].due = dayIdx(now) + IV[0]; return 'added';
    }
    if (!live) return null;
    if (spaced && !isDue(live, now)) return null;
    live.c++; live.u = t; if (obj(p)) live.p = normP(p);
    if (live.c >= GRAD) { book[id] = { d: 1, w: live.w, t: live.t, u: t }; return 'graduated'; }
    if (spaced) live.due = dayIdx(now) + IV[live.c];
    return 'counted';
  }
  // 重練結果那一行：cs＝這一輪做過、還沒畢業的題各連續答對幾次 → 「有 2 題再答對 1 次就畢業，有 1 題再答對 3 次就畢業」
  function leftText(cs) {
    var n = {}; cs.forEach(function (c) { var k = GRAD - (c || 0); n[k] = (n[k] || 0) + 1; });
    var t = Object.keys(n).sort().map(function (k) { return '有 ' + n[k] + ' 題再答對 ' + k + ' 次就畢業'; }).join('，');
    return t && '📕 ' + t + '（同一題要連續答對 ' + GRAD + ' 次）';
  }
  // 某一種題（id 開頭 pre）還在錯題庫裡的最多留 max 題：最舊答錯的（t 小的）蓋墓碑擠掉（墓碑才會同步到別台、不被救回來）；回傳擠掉幾題
  function cap(book, pre, max, now) {
    var ids = Object.keys(book).filter(function (k) { return k.indexOf(pre) === 0 && !book[k].d; })
      .sort(function (x, y) { return (book[y].t - book[x].t) || (x < y ? -1 : 1); }).slice(max);
    ids.forEach(function (k) { var e = book[k]; book[k] = { d: 1, w: e.w, t: e.t, u: Math.max(nat(now), e.u + 1) }; });
    return ids.length;
  }
  // 📝 五年級國語「語文能力」（見檔頭）：題庫 window.DATA_C5[單元]＝{passages:[{pid,title,text}], questions:[{id,pid,type:'mc'|'tf',q,opts,a,why}]}
  var C5 = [['c5zy', '字音'], ['c5zx', '字形'], ['c5cy', '詞語'], ['c5ch', '成語'], ['c5jx', '句型與標點'], ['c5xc', '修辭'], ['c5yd', '短文閱讀']];
  var C5_RE = new RegExp('^(' + C5.map(function (x) { return x[0]; }).join('|') + ')-\\d+$');
  function c5Unit(id) { return (C5_RE.exec(id) || [])[1] || ''; }
  // id → {q:題目, art:短文|null}；題庫還沒載、題目不在＝null
  function c5Q(id) {
    var D = (G.DATA_C5 || {})[c5Unit(id)], q = D && D.questions.filter(function (x) { return x.id === id; })[0];
    return q ? { q: q, art: q.pid ? D.passages.filter(function (x) { return x.pid === q.pid; })[0] : null } : null;
  }
  function c5P(id, p) {
    var u = c5Unit(id); if (!u) return p;
    var x = c5Q(id), q = x && x.q, o = { t: '語文能力・' + C5.filter(function (c) { return c[0] === u; })[0][1], s: '', ans: '' };
    if (q) { o.s = q.q; o.ans = q.type === 'tf' ? (q.a ? '對' : '錯') : q.opts[q.a]; o.why = q.why; o.art = x.art; }
    return o;
  }
  // 到期該複習的（社會／自然；沒有 due 的舊錯題＝今天到期）
  function dueList(book, now, unit) { var b = obj(book) || {}; return liveList(b, unit).filter(function (e) { return isDue(b[e.id], now); }); }
  // 還在錯題庫裡的題（最近答錯的在前）；unit＝只看某單元（p.u）
  function liveList(book, unit) {
    var b = obj(book) || {};
    return Object.keys(b).filter(function (k) { var e = b[k]; return e && !e.d && (!unit || (e.p && e.p.u === unit)); })
      .sort(function (x, y) { return (b[y].t - b[x].t) || (x < y ? -1 : 1); })
      .map(function (k) { var e = b[k]; return { id: k, c: e.c, w: e.w, t: e.t, u: e.u, due: e.due, p: c5P(k, e.p || {}) }; });
  }
  // 小雜湊（練習題沒有 id，用題目文字算）
  function hash(s) { var h = 5381; s = String(s == null ? '' : s); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function plain(s) { return String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }

  /* 單元（錯題庫按「冊 → 單元」分組，2026-11-06）：從題目 id／p 推，不另外存。社會／自然＝p.u；數學單元碼 g5a1～（五上，康軒 115 學年度課程計畫）、g5b1～／g6a1～／g6b1～（math/grade.js）：
     grade＝id 'mg:<單元>-…'；紙本＝paper.js 的 PAPER.unitOfMistake（首頁有載 math/paper.js）；短除法看 mode、應用題看模板（LCM_T＝math/gcd-word.js kind 'lcm' 的，test 會對）；
     倍數→單元三、分數比大小→單元四；天平、乘法快算不在課本單元裡 → ''（畫面放「其他」） */
  var LCM_T = ['bus', 'brick', 'light', 'run', 'gear', 'stack', 'duty', 'zongzi', 'rem', 'meet3', 'pack3'];
  function unitOf(k, id, p) {
    p = p || {};
    if (k === 'geo') return (/^([mtw]\d)-[pt]\d\d$/.exec(id) || [])[1] || '';   // 地理：題目 id 開頭就是單元
    if (k !== 'math') return p.u || '';
    switch (p.type) {
      case 'grade': return (/^mg:(g[5-9][ab]\d+)-/.exec(id) || [])[1] || '';   // 國一 'mg:g7a3-…' 起同一套（GRADE_SWITCH_SPEC §1-6）
      case 'paper': try { return G.PAPER && G.PAPER.unitOfMistake ? G.PAPER.unitOfMistake(p) : ''; } catch (e) { return ''; }
      case 'gcd': return p.mode === 'lcm' ? 'g5a3' : 'g5a2';
      case 'gcdword': return LCM_T.indexOf(p.t) >= 0 ? 'g5a3' : 'g5a2';
      case 'multiples': return 'g5a3';
      case 'fraction': return 'g5a4';
      case 'fracadd': return 'g5a6';
    }
    return '';
  }

  /* 📝 家長登錄的紙本錯題（2026-11-19，資料在 math/paper.js FA_ROWS）：seed(數學錯題本, [{id, t, p}], now) 回補進幾題。
     - 只開在加過紙本錯題的帳號（錯題本有 pp: 開頭的題，墓碑也算＝同「📝 紙本錯題」區的開關）；別的帳號（其他會員）不補。
     - 本機已經有這題（還在、或畢業留墓碑）就不動 → 不重複、畢業了不會被加回來。
     - 補進去的 t＝u＝登錄日（比之後的作答、畢業都舊）→ 另一台還沒收到墓碑就先補，同步時墓碑照樣勝。
     - 登錄超過 SEED_DAYS 天的不補：墓碑每科只留最新 300 筆，太久以後墓碑可能被擠掉，不補才不會讓畢業的題復活。
     - 換 id（2026-11-21，三個數連算改收原題）：r.was＝同一題以前的 id。舊 id 畢業了（墓碑）→ 新 id 不補（同一題）；
       舊 id 還在練 → 補新 id（接著舊的 c、w，t＝u＝登錄日），舊 id 蓋墓碑（同步到別台也收掉，同一題不會出現兩次）；新舊都在（別台同步來的）→ 舊的蓋墓碑。
     回傳改了幾筆（補進的＋收掉的舊 id）。 */
  var SEED_DAYS = 14;
  function hasPaper(b) { return Object.keys(obj(b) || {}).some(function (id) { return id.indexOf('pp:') === 0; }); }
  function seed(book, rows, now) {
    if (!hasPaper(book)) return 0;
    var n = 0;
    (rows || []).forEach(function (r) {
      var t = r && nat(r.t), o = r && okId(r.was) && r.was !== r.id ? book[r.was] : null;
      if (t && okId(r.id) && !book[r.id] && !(o && o.d) && now - t <= SEED_DAYS * DAY) { book[r.id] = { c: o ? o.c : 0, w: o ? o.w : 1, t: t, u: t, p: normP(r.p) }; if (o && nat(o.b)) book[r.id].b = nat(o.b); n++; }
      if (o && !o.d && book[r.id]) { book[r.was] = { d: 1, w: o.w, t: o.t, u: Math.max(nat(now), o.u + 1) }; n++; }
    });
    return n;
  }

  /* 🏝️ 三座島（12-04 DECISIONS）：這題在不在島上（本島＋不分年級，都交給 KG.only；12-04 再追加：國二島數學不借國一）。isl＝島 id（沒給＝目前所在的島）；沒有 KG.only（舊宿主）＝都在 */
  function inIsl(KG, subj, id, isl) { return !KG || !KG.only || KG.only([id], null, { subject: subj, island: isl }).length > 0; }

  /* 🎓 數學錯題分組加國一（七上、七下…，GRADE_SWITCH_SPEC §1-6）：ulist（subjects.js MATH_UNITS）沒有的登記檔單元接在後面——不看 ready（答錯過就要分得到冊）；還沒做好的單元（u[2]）不列；
     12-04 三座島：只留這座島的冊（KG.only；12-04 再追加：國二島不借國一）。KG＝window.KidsGrades，沒有＝原樣；v＝島 id（測試用，沒給＝目前所在的島） */
  var CN = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];
  function gradeUlist(ulist, KG, v) {
    var out = (ulist || []).slice(), have = {};
    if (!KG || !KG.entries) return out;
    out.forEach(function (x) { have[x[0]] = 1; });
    KG.entries('math').forEach(function (e) { (e.books || []).forEach(function (b) { (b.units || []).forEach(function (u, i) { if (!have[u[0]] && !u[2]) out.push([u[0], u[1], b.name + ' 單元' + CN[i]]); }); }); });
    return KG.only ? KG.only(out, function (x) { var t = KG.bookTrack((x[2] || '五上').split(' ')[0]); return t === 'G5' ? x[0] : t; }, { subject: 'math', island: v }) : out;
  }

  /* 🌏 國一社會錯題（id 's7:<題目id>'，p 只有 {ty:'s7', b, k}、沒有題目文字，G7_SOCIAL_SPEC §1）：清單上用登記檔的課名＋第幾題（KG＝window.KidsGrades，沒有就只寫第幾題） */
  var S7K = { g: '地理', h: '歷史', c: '公民', m: '段考模擬' };
  function s7Badge(p) { return (p.b || '國一') + ' ' + (S7K[p.k] || '社會'); }
  function s7Text(id, KG) {
    var m = /^s7:(g[7-9][ab][ghc]\d)-([ptx])(\d\d)$/.exec(id || ''), mm = /^s7:g[7-9][ab]m([1-3])-s/.exec(id || ''), nm = '';
    if (mm) return '第 ' + mm[1] + ' 次段考模擬・題組題';
    if (!m) return '';
    try { KG.entries('social').forEach(function (e) { (e.books || []).forEach(function (b) { (b.units || []).forEach(function (u) { if (u[0] === m[1]) nm = u[1]; }); }); }); } catch (e) { }
    return (nm ? nm + '・' : '') + { p: '練習', t: '單元測驗', x: '補充題' }[m[2]] + '第 ' + (+m[3]) + ' 題';
  }

  var core = { C5: C5, c5Unit: c5Unit, c5Q: c5Q, c5P: c5P, inIsl: inIsl, s7Badge: s7Badge, gradeB: gradeB, s7Text: s7Text, gradeUlist: gradeUlist, SUBJ: SUBJ, GRAD: GRAD, MAX_DEL: MAX_DEL, MAX_FA: MAX_FA, MAX_GEPT: MAX_GEPT, MAX_FIN: MAX_FIN, ROUND: ROUND, SPACED: SPACED, IV: IV, SEED_DAYS: SEED_DAYS, canon: canon, normBook: normBook, normAll: normAll, mergeBook: mergeBook, mergeAll: mergeAll, mark: mark, leftText: leftText, cap: cap, liveList: liveList, dueList: dueList, isDue: isDue, dayIdx: dayIdx, hash: hash, plain: plain, unitOf: unitOf, LCM_T: LCM_T, hasPaper: hasPaper, seed: seed };
  if (typeof module !== 'undefined' && module.exports) { module.exports = { _core: core }; return; }

  // ================= 瀏覽器：存取 =================
  var KEY = 'kids_mistakes', ROOT = ((typeof document !== 'undefined' && document.currentScript || {}).src || '').replace(/kids-mistakes\.js.*$/, '');
  function loadAll() { try { return normAll(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return {}; } }
  function topWin() { try { var t = window.top; return t !== window && t.location.origin === location.origin ? t : null; } catch (e) { return null; } }
  function syncTouch() { try { var K = window.KESync || ((topWin() || {}).KESync); if (K) K.touch(); } catch (e) { } }
  function saveAll(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* 空間不足或私密模式 */ } syncTouch(); }
  // 現在時間；測試可以用 window.__KIDS_TEST_DAYS（首頁或本頁）把日子往後推，模擬「隔天」（同 __KIDS_TEST_GAS_URL，正式站不會有）
  function now() { var d = 0; try { d = +(G.__KIDS_TEST_DAYS || (topWin() || {}).__KIDS_TEST_DAYS) || 0; } catch (e) { } return Date.now() + d * DAY; }
  function spaced(subj) { return SPACED.indexOf(subj) >= 0; }
  function record(subj, id, ok, p) {
    if (SUBJ.indexOf(subj) < 0 || !okId(String(id || ''))) return null;
    var a = loadAll(), b = a[subj] || (a[subj] = {}), r = mark(b, String(id), !!ok, p, now(), spaced(subj));
    if (r === 'added' && subj === 'math' && String(id).indexOf('fa:') === 0) cap(b, 'fa:', MAX_FA, now());   // 異分母隨機題：未畢業最多 50 題
    if (r === 'added' && subj === 'gept') cap(b, '', MAX_GEPT, now());   // 全民英檢：未畢業最多 100 題
    if (r === 'added' && subj === 'finance') cap(b, '', MAX_FIN, now());   // 財商：未畢業最多 60 題
    if (r) saveAll(a);
    if (r) { if (shown) { seen = {}; shown = false; } (seen[subj] = seen[subj] || {})[id] = 1; }
    return r;
  }
  // 這一輪（上次看結果之後）做過、還在錯題本的題還差幾次；社會、自然是隔天複習，不用這一行
  var seen = {}, shown = false;
  function leftLine(subj) { shown = true; return spaced(subj) ? '' : leftText(list(subj).filter(function (e) { return (seen[subj] || {})[e.id]; }).map(function (e) { return e.c; })); }
  // 紙本錯題・異分母（math/paper.js FA_ROWS → fracadd 錯題，規則見 _core seed）：要 PAPER＋FA 都載入（首頁、paper.html）；paper.js 載入時和打開數學錯題庫時各跑一次
  // 紙本錯題・線對稱（2026-11-24，paper.js MG_ROWS → grade 錯題 'mg:g5a7-pp<n>'）：同一套規則，p 照抄在每一行（首頁沒載 grade.js）
  function seedPaper() {
    try {
      var P = G.PAPER, F = G.FA; if (!P || !P.FA_ROWS || !F) return 0;
      var day = function (r) { return Date.parse(r.d + 'T00:00:00+08:00'); };
      var rows = P.FA_ROWS.map(function (r) { var q = F.fromId(r.id), e = q && F.mkEntry(q); return e ? { id: e.id, t: day(r), p: e.p, was: r.was } : null; })
        .concat((P.MG_ROWS || []).map(function (r) { return { id: r.id, t: day(r), p: r.p, was: r.was }; }));
      var a = loadAll(), b = a.math || {}, n = seed(b, rows, now());
      if (n) { a.math = b; cap(b, 'fa:', MAX_FA, now()); saveAll(a); }
      return n;
    } catch (e) { return 0; }
  }
  // 🏝️ here＝true：只留目前這座島＋不分年級的（inIsl；iframe 子頁沒載 grades.js 就借首頁的 KidsGrades）。孩子看到的題數、按下去出的題都帶；家長專區的總數、查單題不帶
  function here_(subj, l, here) { var KG = G.KidsGrades || (topWin() || {}).KidsGrades; return here ? l.filter(function (e) { return inIsl(KG, subj, e.id); }) : l; }
  function list(subj, unit, here) { return here_(subj, liveList(loadAll()[subj], unit), here); }
  function count(subj, unit, here) { return list(subj, unit, here).length; }
  function due(subj, unit, here) { return spaced(subj) ? here_(subj, dueList(loadAll()[subj], now(), unit), here) : []; }   // 🔁 今天要複習（社會、自然）

  // 📝 載還沒畢業的五年級國語錯題用到的題庫（每個單元只載一次）：有要載的＝回 true，全部載完（含載失敗）呼叫 cb
  var c5Asked = {};
  function c5Load(cb) {
    var us = liveList(loadAll().chinese).map(function (e) { return c5Unit(e.id); }).filter(function (u, i, a) { return u && !c5Asked[u] && !(G.DATA_C5 || {})[u] && a.indexOf(u) === i; }), n = us.length;
    us.forEach(function (u) { c5Asked[u] = 1; var s = document.createElement('script'); s.src = ROOT + 'chinese/g5/data/' + u + '.js'; s.onload = s.onerror = function () { if (!--n) cb(); }; document.head.appendChild(s); });
    return n > 0;
  }

  // ================= 瀏覽器：畫面（首頁 #s/<科>/mistakes） =================
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var KLABEL = { w: '考考自己', a: '背架構', q: '練習題', L: '素養題組', X: '單元測驗', F: '閃卡', I: '互動題' };
  var GEO_LAB = { tap: '📍 點地圖', drag: '🏷️ 拖地名', mc: '🗺️ 看圖選答', puzzle: '🧩 地圖拼圖' };   // 同 geo.js LAB
  // 每日四則運算的錯題存的是「五上 單元八」：這個帳號看不到五上（六年級）→ 寫「四則運算」
  function gradeB(p, KG) { return KG && KG.allowed && /^g5a8-/.test(p.qid || '') && !KG.allowed('math', 'g5a8') ? '四則運算' : p.b || '數學'; }
  function badgeOf(subj, p) { if (p.ty === 's7') return s7Badge(p); if (subj === 'geo') return GEO_LAB[p.ty] || '地理'; if (subj === 'chinese') return p.t || '閱讀'; if (subj === 'math') return p.type === 'paper' ? (p.src || '紙本') : p.type === 'gcd' ? '短除法' : p.type === 'gcdword' ? '應用題' : p.type === 'multiples' ? '倍數' : p.type === 'multiply' ? '乘法' : p.type === 'fraction' ? '分數' : p.type === 'fracadd' ? '異分母加減' : p.type === 'grade' ? gradeB(p, G.KidsGrades) : '換你算'; if (subj === 'ai') return p.tag ? plain(p.tag).split('·')[0].trim() || 'AI 挑戰' : 'AI 挑戰'; return KLABEL[p.k] || '題目'; }
  function textOf(subj, p, id) {
    if (p.ty === 's7') return s7Text(id, G.KidsGrades);
    if (subj === 'math') return p.q || '';
    if (subj === 'ai') return (p.q || '') + (p.opts && p.opts[p.c] != null ? '　→ ' + p.opts[p.c] : '');
    if (subj === 'chinese') return (p.s || '') + (p.ans ? '　→ ' + p.ans : '');
    if (p.k === 'w') return p.s && p.a ? p.s.split(p.a).join('＿＿') + '（' + p.a + '）' : (p.s || p.a || '');
    if (p.k === 'a') return (p.s || '') + (p.a ? '（' + p.a + '）' : '');
    return (p.s || '') + (p.a ? '　→ ' + p.a : '');
  }
  // 分數題（type 'fraction'；'fracadd' 傳 op）：v 是 6 個整數 → 畫成上下排（分子／分母疊起來），不寫斜線；v 不對就退回純文字
  // 三個數連算（fracadd，2026-11-21）：op 兩個字（'+-'）、v 9 個數
  function frItem(v, op) {
    var n3 = !!op && op.length === 2;
    if (!Array.isArray(v) || v.length !== (n3 ? 9 : 6) || !v.every(function (x) { return typeof x === 'number' && isFinite(x) && x >= 0 && Math.floor(x) === x; })) return '';
    var f = function (w, n, d) { return (w ? '<b>' + w + '</b>' : '') + (w && !n ? '' : '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .15em;font-weight:700"><span style="border-bottom:2px solid currentColor;padding:0 .2em">' + n + '</span><span style="padding:0 .2em">' + d + '</span></span>'); };   // 整數（fracadd 'fa:1-…'，n 0）只寫整數
    var s = function (o) { return o === '-' ? ' － ' : ' ＋ '; };
    if (op) return f(v[0], v[1], v[2]) + s(op.charAt(0)) + f(v[3], v[4], v[5]) + (n3 ? s(op.charAt(1)) + f(v[6], v[7], v[8]) : '') + ' ＝ ？';
    return f(v[0], v[1], v[2]) + ' ○ ' + f(v[3], v[4], v[5]) + '　比大小';
  }
  function dots(c) { var s = ''; for (var i = 0; i < GRAD; i++) s += i < c ? '●' : '○'; return s; }
  function authOK(why) { try { return !window.KidsAuth || KidsAuth.requireLogin(why); } catch (e) { return true; } }
  function quotaOK(kind, retry) { try { return !window.KidsAuth || !KidsAuth.startActivity || KidsAuth.startActivity(kind, retry); } catch (e) { return true; } }

  /* 📝 紙本錯題區（2026-11-03）：只有這個帳號加過紙本錯題（錯題本有 pp: 開頭的題，墓碑也算，跟著同步走）才出現；別的帳號看不到 */
  function paperOf(k) {
    if (k !== 'math') return null;
    if (!hasPaper(loadAll().math) || !inIsl(G.KidsGrades, 'math', 'pp:')) return null;   // 紙本錯題是五六年級的：別座島整區不出
    return list('math').filter(function (e) { return e.p.type === 'paper'; });
  }
  function paperBox(items, ulist) {
    if (!items) return '';
    var TAG = { x: '打叉', r: '紅筆圈到' };
    var li = function (e) {
      var an = ''; try { an = G.PAPER && G.PAPER.animOfMistake ? G.PAPER.animOfMistake(e.p) : ''; } catch (x) { }   // 🎬 看動畫（math/anim.html，2026-11-06；對應表在 paper.js ANIM_F）
      return '<li data-id="' + esc(e.id) + '"><span class="badge">' + esc(badgeOf('math', e.p)) + '</span>' + (TAG[e.p.tag] ? ' <small class="muted">' + TAG[e.p.tag] + '</small>' : '') + ' <span>' + esc(e.p.q) + '</span> <span class="dots">' + dots(e.c) + '</span>' +
        (an ? ' <a class="btn sm mk-anim" data-anim="' + an + '" href="#s/math/anim-' + an.toLowerCase() + '">🎬 看動畫</a>' : '') + '</li>';
    };
    return '<div class="card" id="mk-paper"><h2 style="margin:0 0 6px">📝 紙本錯題（' + items.length + ' 題）</h2><p>考卷上打叉或紅筆圈到的題目，還有類題、約分通分答錯的。同一題<b>連續答對 3 次</b>就會畢業 🎓</p>' +
      '<p style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn primary" id="mk-paper-go" type="button"' + (items.length ? '' : ' disabled') + '>練紙本錯題（' + Math.min(items.length, ROUND) + ' 題）</button>' +
      '<button class="btn primary" id="mk-paper-30" type="button">🎯 類題 30 題</button>' +
      '<button class="btn primary" id="mk-paper-15" type="button">🧮 約分通分 15 題</button>' +
      '<button class="btn primary" id="mk-paper-20" type="button">📋 期中類題 20 題</button>' +
      '<button class="btn primary" id="mk-paper-1517" type="button">📋 第15、17題類題 5 題</button></p>' +
      (items.length ? '<div id="mk-paper-list">' + groups('math', items, ulist, li, '') + '</div>' : '<p class="muted">紙本錯題都畢業了 🎉</p>') + '</div>';
  }
  /* 分組清單：冊（<details class="book">，跟科目首頁的分冊收合同一套樣式）→ 單元（小標＋清單）；推不出單元的放最後的「其他」。
     ulist＝[[單元碼, 單元名, '五下 單元一'?], …]（第 3 欄沒有＝五上，照順序叫單元一、二…）；ulCls＝每個單元清單 <ul> 多加的 class */
  function groups(k, items, ulist, li, ulCls) {
    var nums = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'], meta = {}, by = {};
    (ulist || []).forEach(function (x, i) { var lab = (x[2] || '五上 單元' + nums[i]).split(' '); meta[x[0]] = { i: i, bk: lab[0], lab: lab[1] + '　' + x[1] }; });
    items.forEach(function (e) { var u = unitOf(k, e.id, e.p); u = meta[u] ? u : ''; (by[u] = by[u] || []).push(e); });
    var books = [];
    Object.keys(by).sort(function (a, b) { return (a ? meta[a].i : 1e9) - (b ? meta[b].i : 1e9); }).forEach(function (u) {
      var bk = u ? meta[u].bk : '其他', last = books[books.length - 1];
      if (!last || last.bk !== bk) books.push(last = { bk: bk, us: [], n: 0 });
      last.us.push(u); last.n += by[u].length;
    });
    return books.map(function (b) {
      return '<details class="book mk-book" open><summary class="tiles-h">' + (b.bk === '其他' ? '📦 ' : '📗 ') + esc(b.bk) + '（' + b.n + ' 題）</summary>' + b.us.map(function (u) {
        return (u ? '<h3 class="mk-uh">' + esc(meta[u].lab) + '（' + by[u].length + '）</h3>' : '') + '<ul class="list ' + ulCls + '" data-u="' + esc(u || 'other') + '">' + by[u].map(li).join('') + '</ul>';
      }).join('') + '</details>';
    }).join('');
  }

  /* page(box, {k, n, i, units:[[id,標題]], unit, ulist, back}) — 錯題清單（免登入）；按「只練錯題」才要登入＋練習額度，通過就 location.hash＝'#s/<k>/mistakes-go[-<單元>]'
     units＝上方的單元篩選鈕（社會、自然）；清單依「冊 → 單元」分組（ulist，沒給就用 units；數學由 subjects.js 給 MATH_UNITS）
     🏝️ 12-04：只列目前這座島＋不分年級的錯題（inIsl） */
  function page(box, o) {
    if (o.k === 'math') seedPaper();   // 同步剛把 pp: 帶進來的裝置，不用重開首頁
    var k = o.k, unit = o.unit || '', paper = paperOf(k), all = list(k).filter(function (e) { return e.p.type !== 'paper' && inIsl(G.KidsGrades, k, e.id); }), items = unit ? all.filter(function (e) { return e.p.u === unit; }) : all;
    var nums = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'], ulab = {};
    (o.units || []).forEach(function (x, i) { ulab[x[0]] = x[2] || '單元' + nums[i]; });   // x[2]＝資料的 label（五下「五下 單元一」、六上「六上 單元一」）
    var filt = (o.units && o.units.length) ? '<div class="seg mk-units" role="group" aria-label="依單元篩選">' +
      ['<a class="btn sm' + (unit ? '' : ' primary') + '" href="#s/' + k + '/mistakes">全部（' + all.length + '）</a>'].concat(o.units.map(function (x, i) {
        var n = all.filter(function (e) { return e.p.u === x[0]; }).length, bk = x[2] ? x[2].split(' ')[0] : '五上', prev = o.units[i - 1];
        // 冊別分區（五上／五下／六上）：每一冊第一顆按鈕前面換行、標冊別
        var head = !prev || (prev[2] ? prev[2].split(' ')[0] : '五上') !== bk ? '<b class="mk-bk">📗 ' + bk + '</b>' : '';
        return head + '<a class="btn sm' + (unit === x[0] ? ' primary' : '') + '" href="#s/' + k + '/mistakes-' + x[0] + '" title="' + esc(x[1]) + '">' + ulab[x[0]] + '（' + n + '）</a>';
      })).join('') + '</div>' : '';
    // 📙 國中國文（jc:，JH_CHINESE_SPEC §6）：清單照列；「只練錯題」只算閱讀・成語（reading.html 練），國文另一顆鈕 → #s/chinese/mistakes-go-jc（chinese/jh/jh.html?mistakes=1）
    //   國一社會（s7:）→ #s/social/mistakes-go-s7（social7/unit.html?mistakes=1）、國一自然（g7a3|X|…）→ #s/science/mistakes-go-g7（mindmap/science7.html?mistakes=1）同一套
    var JH = { chinese: [/^jc:/, '📙 練國文錯題', 'jc'], social: [/^s7:/, '🌏 練國一社會錯題', 's7'], science: [/^g[7-9][ab]\d+\|/, '🔬 練國一自然錯題', 'g7'] }[k];
    var isJc = function (e) { return !!JH && JH[0].test(e.id); }, jcN = items.filter(isJc).length, goN = items.length - jcN;
    var sp = spaced(k), today = dayIdx(now());
    function dueText(e) { var d = (e.due || today) - today; return d <= 0 ? '🔁 今天複習' : d === 1 ? '明天複習' : d + ' 天後複習'; }
    var li = function (e) {
      var u = e.p.u && ulab[e.p.u] ? '<small class="muted">' + ulab[e.p.u] + '</small> ' : '';
      return '<li data-id="' + esc(e.id) + '"><span class="badge">' + esc(badgeOf(k, e.p)) + '</span> ' + u + '<span>' + ((k === 'math' && e.p.type === 'fraction' && frItem(e.p.v)) || (k === 'math' && e.p.type === 'fracadd' && frItem(e.p.v, /^[+-]{1,2}$/.test(e.p.op) ? e.p.op : '+')) || esc(textOf(k, e.p, e.id))) + '</span> <span class="dots">' + dots(e.c) + '</span> <small class="muted">錯 ' + e.w + ' 次' + (sp ? '・' + dueText(e) : '') + '</small>' + (k === 'chinese' && e.p.why ? '<details class="mk-why"><summary>' + (e.p.art ? '看短文和解說' : '看解說') + '</summary>' + (e.p.art ? '<p><b>' + esc(e.p.art.title) + '</b></p>' + e.p.art.text.split('\n').map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') : '') + '<p>💡 ' + esc(e.p.why) + '</p></details>' : '') + '</li>';
    }, ulist = k === 'math' ? gradeUlist(o.ulist || o.units, G.KidsGrades) : o.ulist || o.units;
    box.innerHTML = '<header class="top"><a class="btn" href="#s/' + k + '">← 回' + esc(o.n) + '</a><h1>📕 ' + esc(o.n) + '錯題本</h1></header>' +
      '<div class="card"><p>' + (sp ? '答錯的題目（還有閃卡按「再想想」的）會來這裡，隔 <b>1 天、3 天、7 天</b>各複習一次；到期都答對就畢業離開 🎓' : '答錯的題目會來這裡。同一題<b>連續答對 3 次</b>就會畢業離開 🎓') + '</p>' + filt +
      '<button class="btn primary big" id="mk-go" type="button"' + (goN ? '' : ' disabled') + '>只練錯題（' + Math.min(goN, ROUND) + ' 題）</button>' +
      (jcN ? ' <button class="btn primary big" id="mk-go-' + JH[2] + '" type="button">' + JH[1] + '（' + Math.min(jcN, ROUND) + ' 題）</button>' : '') +
      (items.length > ROUND ? '<p class="muted">一輪最多 ' + ROUND + ' 題，先練最近答錯的。</p>' : '') + '</div>' +
      paperBox(paper, ulist) + (items.length ? '<div id="mk-list">' + groups(k, items, ulist, li, 'card') + '</div>' : '<p class="center muted" id="mk-empty">目前沒有錯題 🎉</p>');
    if (k === 'chinese') c5Load(function () { if (box.querySelector('li[data-id^="c5"]')) page(box, o); });   // 📝 五年級國語：題庫載好再畫一次
    var go = box.querySelector('#mk-go');
    if (go) go.onclick = function start() {
      if (!authOK('練錯題')) return;
      if (!quotaOK(k === 'geo' ? 'social' : k, start)) return;   // 地理的練習額度、學習幣都算社會（同 geo.js）
      location.hash = '#s/' + k + '/mistakes-go' + (unit ? '-' + unit : '');
    };
    var goJc = JH && box.querySelector('#mk-go-' + JH[2]);
    if (goJc) goJc.onclick = function start() { if (!authOK('練錯題')) return; if (!quotaOK(k, start)) return; location.hash = '#s/' + k + '/mistakes-go-' + JH[2]; };
    [['mk-paper-go', 'paper-mk'], ['mk-paper-30', 'paper-30'], ['mk-paper-15', 'paper-15'], ['mk-paper-20', 'paper-20'], ['mk-paper-1517', 'paper-1517']].forEach(function (b) {
      var el = box.querySelector('#' + b[0]); if (!el) return;
      el.onclick = function start() { if (!authOK('練紙本錯題')) return; if (!quotaOK(k, start)) return; location.hash = '#s/math/' + b[1]; };
    });
  }

  /* 數學錯題分頁（2026-10-21）：type → 在哪一頁練。mathMore(types)＝「接著練…錯題」按鈕（math/ 底下的頁面用，href 相對於 math/）；eq＝天平（其他沒標 type 的） */
  var MATH_MK = [['eq', '天平', 'balance.html?mistakes=1'], ['gcd', '短除法', 'short-division.html?mistakes=1'], ['gcdword', '應用題', 'short-division.html?mistakes=word'],
    ['multiples', '倍數', 'multiples.html?mistakes=1'], ['multiply', '乘法', 'multiply.html?mistakes=1'], ['fraction', '分數', 'fraction.html?mistakes=1'], ['fracadd', '異分母加減', 'fracadd.html?mistakes=1'], ['grade', '五上～六下', 'grade.html?mistakes=1']];
  function mathType(p) { var t = p && p.type; return t === 'paper' || t === 'gcd' || t === 'gcdword' || t === 'multiples' || t === 'multiply' || t === 'fraction' || t === 'fracadd' || t === 'grade' ? t : 'eq'; }
  function range_() { var KG = G.KidsGrades || (topWin() || {}).KidsGrades; return KG && KG.g5Range ? KG.g5Range() : '五上～六下'; }
  function mathCount(type) { return list('math', '', true).filter(function (e) { return mathType(e.p) === type; }).length; }
  // grade（五下～六下，math/grade.html，2026-11-06）、fracadd（異分母加減，2026-11-09）：各頁沒列的一律自動接上；self＝這頁自己的 type 不列（grade 頁傳 true＝'grade'）
  function mathMore(types, self) {
    var me = self === true ? 'grade' : self;
    ['fracadd', 'grade'].forEach(function (t) { if (t !== me && types.indexOf(t) < 0) types = types.concat([t]); });
    return MATH_MK.filter(function (m) { return types.indexOf(m[0]) >= 0; }).map(function (m) {
      var n = mathCount(m[0]); return n ? '<a class="btn" data-mk-more="' + m[0] + '" href="' + m[2] + '">接著練' + (m[0] === 'grade' ? range_() : m[1]) + '錯題（' + n + ' 題）▶</a>' : '';
    }).join('');
  }

  /* aiPlay(box, {back}) — AI 錯題重答（在首頁畫，題目來自錯題本的 p，純文字） */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function aiPlay(box) {
    if (!authOK('練錯題')) { location.replace('#s/ai/mistakes'); return; }
    var items = list('ai').slice(0, ROUND).filter(function (e) { return e.p && Array.isArray(e.p.opts) && e.p.opts.length && e.p.opts[e.p.c] != null; });
    var R = { i: 0, ok: 0, grad: 0, items: shuffle(items), done: false, picked: null, reported: false };
    G.KidsMistakes._ai = R;   // 測試用
    function head() { return '<header class="top"><a class="btn" href="#s/ai/mistakes">← 回錯題本</a><h1>📕 AI 錯題練習</h1></header>'; }
    function draw() {
      if (!R.items.length) { box.innerHTML = head() + '<p class="center muted">目前沒有錯題 🎉</p>'; return; }
      if (R.i >= R.items.length) {
        var n = R.items.length;
        if (!R.reported) { R.reported = true; try { if (window.KidsCoins) KidsCoins.report({ type: 'practice_round', item: 'ai:mistakes', correct: R.ok, total: n }); } catch (e) { } }
        box.innerHTML = head() + '<div class="card center result" id="mk-result"><div class="party">' + (R.ok === n ? '🏆' : '💪') + '</div><div class="score">' + R.ok + ' / ' + n + '</div>' +
          (R.grad ? '<p>🎓 有 ' + R.grad + ' 題錯題畢業了！</p>' : '') + '<p>' + leftLine('ai') + '</p>' +
          '<a class="btn primary" href="#s/ai/mistakes">📕 回錯題本</a></div>';
        return;
      }
      var e = R.items[R.i], p = e.p, ans = R.picked != null;
      var opts = p.opts.map(function (o, j) {
        var cls = ans ? (j === p.c ? ' right' : j === R.picked ? ' wrong' : '') : '';
        return '<button type="button" class="opt' + cls + '" data-i="' + j + '"' + (ans ? ' disabled' : '') + ' style="display:block;width:100%;margin:8px 0;text-align:left;font-size:1.1rem">' + (ans && j === p.c ? '✓ ' : ans && j === R.picked ? '✗ ' : '') + esc(o) + '</button>';
      }).join('');
      var ok = ans && R.picked === p.c;
      box.innerHTML = head() + '<div class="card"><p class="muted">第 ' + (R.i + 1) + ' / ' + R.items.length + ' 題　答對 ' + R.ok + (p.tag ? '　｜' + esc(p.tag) : '') + '</p>' +
        '<p style="font-size:1.15rem;font-weight:700;line-height:1.6">' + esc(p.q) + '</p>' + opts +
        (ans ? '<div class="fb ' + (ok ? 'ok' : 'no') + '" id="mk-fb"><div class="fbh"><b>' + (ok ? '答對了！🎉' : '再看一次 👀') + '</b></div><div>' + esc(p.why || ('正確答案：' + p.opts[p.c])) + '</div></div>' +
          '<button type="button" class="btn primary big wide" id="mk-next">' + (R.i + 1 < R.items.length ? '下一題 ▶' : '看結果 🏁') + '</button>' : '') + '</div>';
      Array.prototype.forEach.call(box.querySelectorAll('.opt[data-i]'), function (b) {
        b.onclick = function () {
          if (R.picked != null) return;
          R.picked = +b.getAttribute('data-i'); var right = R.picked === p.c; if (right) R.ok++;
          try { if (window.KidsCoins) KidsCoins.answer(right, 'ai'); } catch (x) { }
          if (window.KidsDaily) KidsDaily.rec('ai', right);
          if (record('ai', e.id, right) === 'graduated') R.grad++;
          draw();
        };
      });
      var nx = box.querySelector('#mk-next'); if (nx) nx.onclick = function () { R.i++; R.picked = null; draw(); window.scrollTo(0, 0); };
    }
    draw();
  }

  G.KidsMistakes = { _core: core, KEY: KEY, SUBJ: SUBJ, GRAD: GRAD, ROUND: ROUND, SPACED: SPACED, now: now, record: record, leftLine: leftLine, c5Load: c5Load, seedPaper: seedPaper, list: list, count: count, due: due, loadAll: loadAll, page: page, aiPlay: aiPlay, hash: hash, plain: plain, mathType: mathType, mathCount: mathCount, mathMore: mathMore };
})(typeof window !== 'undefined' ? window : globalThis);
