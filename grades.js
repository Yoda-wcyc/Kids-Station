/* grades.js — 🎓 年級切換平台核心（GRADE_SWITCH_SPEC WP0，kids-member/docs/GRADE_SWITCH_SPEC.md；後端 API docs/GRADE_API.md）
   年級碼 track：G5＝國小內容（五上～六下）、J1＝國一（七上 g7a、七下 g7b）、J2＝國二（八上 g8a、八下 g8b；任何一科的國二登記檔有 ready 的冊才開線，12-03 JC-W）；J3＝國三（12-22 起國三島，12-23 起數學有題目，其他科還沒有，見下面 mainOk()）。
   國二線開了：註冊國二／國三的主年級＝J2；國二英文做好前的英文經 viewFor(科) 退回國一（12-04 再追加：數學不借用，國二數學做好前國二島沒有數學）。
   Yoda 12-03 拍板：家長、孩子都能改（頂列切換鈕孩子直接切）。
   12-04 三座年級島（GRADE_ISLANDS_SPEC.md，推翻 12-03「年級不隱藏任何內容」）：島 g5＝G5、g7＝J1、g8＝J2；島上只顯示本年級的內容（only()）。12-04 再追加：三座島各自獨立、沒有共用港口（地理、歷史漫畫、小銀行、AI、遊樂園、Scratch＝G5_ONLY 只在五六年級島），國二數學不借用國一。
     目前的島＝ke_settings.gview（沿用，不新增欄位）；回首頁自動回主年級的島（subjects.js route）。
   島的介面（合約，別包照這份、不准寫死 track 碼）：island() setIsland(g) only(陣列, keyFn, {subject, island}) islandOfKey(key[, 科]) ISLANDS mainIsland()
     事件 'kids:island'（detail.island）；setIsland 也會發 'kids-grade-changed'。
   登記檔 anim:true＋ready:false＝這一科只有動畫（has() 有、ready() 沒有）；整個年級都沒有 ready 的科＝full() 是 false。
   國三島 g9＝J3（mainOk() 是 false）：只能換過去看，不能當主年級、不送後端（後端 TRACK_CODES 還不認得 J3）；註冊國三的主年級照舊是國二，國文、英文照舊。
     沒載 j3-math.js 的頁不認得 J3 → view() 自動回主年級。
   數學一個單元一個單元開（12-23 國二、國三）：units 第三個寫 1＝題庫還沒做好 → mathBooks() 標出來，科目頁只列動畫，課程地圖、段考複習不列；整冊做完總複習才出現。
   存哪：登入＝後端 member.tracks（第一個＝主年級，setTracks 改）；沒登入／離線＝ke_settings.gtrack（主年級）。
         目前檢視（頂列切換）＝ke_settings.gview（只在這台）。不新增 localStorage key。
   給其他工作包的介面（window.KidsGrades）：
     trackOf(科, 題目id|完成碼) → 'G5'|'J1'|''（''＝不分年級）　bookTrack('g7a'|'七上') → 'J1'
     tracks() main() view() setView(t) setMain(t) can(t) chosen() isPrep(t)
     add(登記檔) entries(科, 年級) ready(科, 年級) bookReady(登記檔, 冊) has(科, 年級) mathBooks() full(年級) mainOk(年級) tag(年級) viewFor(科) order(陣列, 取年級函式) wipText(科名) madeNote() tileText()
     mountBar(el) pick() parentHtml() bindParent(root, rerender)
     事件 'kids-grade-changed'（年級或檢視改了；首頁、科目頁聽這個重畫） */
(function (root) {
  'use strict';
  var NAMES = { G5: '五年級', J1: '國一', J2: '國二', J3: '國三' };
  var TRACKS = ['G5', 'J1'];   // 有內容線、能切換的年級（同後端 TRACK_CODES）
  var SHARED = [];   // 不分年級的科：12-04 再追加取消共用港口 → 沒有了（留著給讀 KG.SHARED 的舊呼叫端）；英文的單字、片語、文法等照舊不分（trackOf 裡判斷）
  // 12-04 Yoda：地理、歷史漫畫（國小程度）、小銀行、AI 機器人實驗室、遊樂園（含 Scratch）只放五六年級島 → trackOf＝G5（國中島、課程地圖、錯題本、每日清單經 only() 一起拿掉）；學習幣、遊戲時間照舊跟著孩子走
  var G5_ONLY = ['geo', 'history', 'finance', 'ai', 'game', 'scratch'];
  // 四座島（12-04 合約，12-22 加國三）：島 id ↔ track 碼的唯一對照；別包一律經這裡換算
  var ISLANDS = [{ id: 'g5', name: '五六年級島', color: 'green', track: 'G5', icon: '🌴' }, { id: 'g7', name: '國一島', color: 'blue', track: 'J1', icon: '⚓' }, { id: 'g8', name: '國二島', color: 'purple', track: 'J2', icon: '🔭' }, { id: 'g9', name: '國三島', color: 'orange', track: 'J3', icon: '🍁' }];   // icon＝頁首／島頁標題（跟布景一致）
  var SLUG = { G5: 'g5', J1: 'g7', J2: 'g8', J3: 'g9' }, ISL_TR = { g5: 'G5', g7: 'J1', g8: 'J2', g9: 'J3' };
  var CN = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
  var ok = function (t) { return TRACKS.indexOf(t) >= 0; };
  var byNum = function (n) { return n >= 9 ? 'J3' : n === 8 ? 'J2' : n === 7 ? 'J1' : 'G5'; };

  // 冊別碼（g7a）或冊別名（七上）→ 年級；認不得（習作、課本…）＝G5
  function bookTrack(b) {
    var s = String(b == null ? '' : b), m = /^g(\d)[ab]$/.exec(s);
    if (m) return byNum(+m[1]);
    m = /^([一二三四五六七八九])[上下]/.exec(s);
    return m ? byNum(CN[m[1]]) : 'G5';
  }
  // 題目 id／完成碼 → 年級（合約 §1-1：id 以單元 id 開頭；數學 g7a3-…、mg:g7a3；英文 tb:en-g7a-u2:…）
  function trackOf(subj, id) {
    if (G5_ONLY.indexOf(subj) >= 0) return 'G5';
    if (SHARED.indexOf(subj) >= 0) return '';
    var s = String(id == null ? '' : id), m = /(?:^|[:\-])g(\d)[ab]/.exec(s);
    if (m) return byNum(+m[1]);
    if (subj === 'english') return /(^|:)tb:|hanlin-/.test(s) ? 'G5' : '';   // 五年級課本題＝G5；題庫共用的單字、片語、文法＝不分
    return 'G5';
  }

  // ---------- 登記檔（grades/<年級>-<科>.js 呼叫 add） ----------
  // 一冊一冊開（JH_CHINESE_SPEC §5-1）：books[].ready 沒寫＝跟著登記檔的 ready
  var REG = [];
  var bookReady = function (e, b) { return b && b.ready != null ? !!b.ready : !!(e && e.ready); };
  var anyReady = function (e) { return e.books && e.books.length ? e.books.some(function (b) { return bookReady(e, b); }) : !!e.ready; };
  function add(e) {
    if (e && e.track && e.subj && !REG.some(function (x) { return x.track === e.track && x.subj === e.subj; })) {
      REG.push(e);
      // 年級線：任何一科這個年級有 ready 的冊就開（JH_CHINESE_SPEC §5-2：國二國文可能比國二英文先好）；在那之前頂列不出現；只有動畫（anim）也開（12-22 國三島）
      if (NAMES[e.track] && TRACKS.indexOf(e.track) < 0 && (anyReady(e) || e.anim)) { TRACKS.push(e.track); TRACKS.sort(); }
    }
    return e;
  }
  function entries(subj, track) { return REG.filter(function (e) { return (!subj || e.subj === subj) && (!track || e.track === track); }); }
  function ready(subj, track) { return entries(subj, track).some(anyReady); }
  function has(subj, track) { return entries(subj, track).some(function (e) { return anyReady(e) || !!e.anim; }); }   // 有東西看（題目或只有動畫）
  function full(t) { return ok(t) && (t === 'G5' || t === 'J1' || ready('', t)); }   // 有題目（段考複習、課程地圖、熱度圖要不要列）
  function mainOk(t) { return full(t) && t !== 'J3'; }   // 能當主年級、能送後端。shortcut: 國三只有數學、後端 TRACK_CODES 也沒有 J3，國文英文做好＋後端加了再放行
  // 數學登記檔 ready 的冊 → [{ id, name, track, titles, wip }]；wip[i]＝第 i 個單元還沒做好，done＝整冊做完（才有總複習、段考模擬）
  function mathBooks() {
    return [].concat.apply([], entries('math').filter(function (e) { return e.ready; }).map(function (e) {
      return (e.books || []).map(function (b) { var us = b.units || [], w = us.map(function (u) { return !!u[2]; }); return { id: b.id, name: b.name, track: e.track, titles: us.map(function (u) { return u[1]; }), wip: w, done: w.indexOf(true) < 0 }; });
    }));
  }
  // 這一科在目前檢視要用哪個年級的內容：檢視年級沒有 ready 的登記檔 → 往下找最近一個有的（G8_ENGLISH_SPEC §3-2 ②）；都沒有＝檢視年級（顯示製作中）
  //   12-04 再追加：數學不借用（國二數學做好前＝國二、顯示製作中）
  function viewFor(subj, v) {
    v = v || view();
    if (v === 'G5' || subj === 'math' || ready(subj, v) || !mainOk(v)) return v;
    for (var i = TRACKS.indexOf(v) - 1; i > 0; i--) if (ready(subj, TRACKS[i])) return TRACKS[i];
    return v;
  }

  // ---------- 設定 ----------
  var LS = function () { try { return root.localStorage || null; } catch (e) { return null; } };
  function ld(k) { try { var v = JSON.parse(LS().getItem(k)); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function sv(k, o) { try { LS().setItem(k, JSON.stringify(o)); } catch (e) { /* 私密模式 */ } }
  function auth() { var A = root.KidsAuth; try { return A && A.configured && A.configured() && A.isLoggedIn() ? A : null; } catch (e) { return null; } }
  function member() { var A = auth(); try { return A ? A.member() || null : null; } catch (e) { return null; } }
  function parse(v) { return (Array.isArray(v) ? v : String(v == null ? '' : v).split(',')).map(function (x) { return String(x).trim(); }).filter(function (x, i, a) { return ok(x) && a.indexOf(x) === i; }); }
  // 主年級在前：登入且後端有 tracks → 它；否則本機 gtrack；否則照註冊年級推（國一～國三 → J1）；都沒有＝G5
  function tracks() {
    var m = member(), t = parse(m && m.tracks);
    if (t.length) return t;
    var g = ld('ke_settings').gtrack;
    if (ok(g)) return [g];
    var rg = String((m && m.grade) || '');   // 註冊國二、國三 → J2（J2 線開了才給，沒開照舊 J1；G8_ENGLISH_SPEC §3-2 ③）
    return rg === 'J1' ? ['J1'] : /^J[23]$/.test(rg) ? [ok('J2') ? 'J2' : 'J1'] : ['G5'];
  }
  function main() { return tracks().filter(mainOk)[0] || (mainOk('J2') ? 'J2' : 'J1'); }
  function view() { var v = ld('ke_settings').gview; return ok(v) ? v : main(); }
  function chosen() { return !!member() || ok(ld('ke_settings').gtrack) || ok(ld('ke_settings').gview); }
  function isPrep(t) { return full(t) && tag(t) === '先修'; }   // 比主年級高＝先修（WP4：rec 第 5 參數、清單加分列）；註冊國三的看國三不算先修
  function can(t) { var m = member(), g = m && m.grades_ok; return Array.isArray(g) ? g.indexOf(mainOk(t) ? t : 'J2') >= 0 : true; }   // 舊後端、沒登入 → fail-open；國三後端還不認得 → 跟國二同一個權限
  function fire() { try { root.dispatchEvent(new Event('kids-grade-changed')); } catch (e) { } }
  // 登入：先改本機會員快取（離線也立刻生效），再送後端 setTracks；後端回來以它為準
  function push(arr) {
    var A = auth(); if (!A) return;
    try { var m = ld('kids_member'); if (m && Object.keys(m).length) { m.tracks = arr.slice(); sv('kids_member', m); } } catch (e) { }
    try {
      A.api('setTracks', { token: A.token(), tracks: arr.join(',') }).then(function (r) {
        if (!r || !r.tracks) return;
        var m = ld('kids_member'); if (!Object.keys(m).length) return;
        m.tracks = r.tracks; if (r.grades_ok) m.grades_ok = r.grades_ok; sv('kids_member', m); fire();
      }, function () { /* 離線、舊後端：本機快取先用著，下次登入／刷新時後端值為準 */ });
    } catch (e) { }
  }
  // 頂列小字：比主年級高＝先修、低＝複習；註冊國三（主年級先用國二）看國三島不標
  function tag(t) { var m = member(), a = TRACKS.indexOf(t), b = TRACKS.indexOf(main()); return a < 0 || a === b || (!mainOk(t) && m && m.grade === t) ? '' : a > b ? '先修' : '複習'; }
  // 頂列切換（孩子，不用密碼）：只換目前檢視；登入且這個年級還不在 tracks → 加在後面（主年級不變，先修不算每日清單）
  function setView(t) {
    if (!ok(t)) return false;
    var s = ld('ke_settings'); s.gview = t; sv('ke_settings', s);
    var tr = tracks(); if (mainOk(t) && tr.indexOf(t) < 0) push(tr.concat(t));   // 國三不送：舊後端不認得，舊裝置的年級設定不能動
    fire(); return true;
  }
  // 改主年級（家長卡、首次選年級）：主年級＝每日清單用哪一套；檢視跟著換過去
  function setMain(t) {
    if (!mainOk(t)) return false;
    var s = ld('ke_settings'); s.gtrack = t; s.gview = t; sv('ke_settings', s);
    push([t].concat(tracks().filter(function (x) { return x !== t; })));
    fire(); return true;
  }

  // ---------- 三座島（12-04 合約） ----------
  function island() { return SLUG[view()] || 'g5'; }   // 先 gview、沒有＝主年級
  function mainIsland() { return SLUG[main()] || 'g5'; }
  // 換島：寫 gview（setView，會發 kids-grade-changed）＋發 kids:island；島沒開（例如國二線還沒開）回 false
  function setIsland(g) {
    if (!ISL_TR[g] || !setView(ISL_TR[g])) return false;
    try { root.dispatchEvent(new CustomEvent('kids:island', { detail: { island: g } })); } catch (e) { }
    return true;
  }
  // 題目 id／完成碼／冊別前綴 id（g8b-tag）→ 島；給了科照 trackOf（數學、國語沒冊別碼＝g5、共用科＝any），沒給只認冊別碼和五年級課本（tb:、hanlin-），其他＝any
  function islandOfKey(key, subj) {
    var s = String(key == null ? '' : key), t, m;
    if (subj) t = trackOf(subj, s);
    else { m = /(?:^|[:\-])g(\d)[ab]/.exec(s); t = m ? byNum(+m[1]) : /(^|:)tb:|hanlin-/.test(s) ? 'G5' : ''; }
    return t ? SLUG[t] : 'any';
  }
  // keyFn 的回傳可以是 track 碼（G5/J1/J2，舊 order 的寫法）、島 id、''／'any'（共用）或題目 key（交給 islandOfKey）
  function islOf(v, subj) { return v == null || v === '' || v === 'any' ? 'any' : ISL_TR[v] ? v : SLUG[v] || islandOfKey(v, subj); }
  // 只留目前島（opts.island 可指定）的＋不分年級的（英文共用單字等）；12-04 再追加：不借用別島（國二島數學不再改留國一）
  function only(items, keyFn, opts) {
    opts = opts || {};
    var tgt = ISL_TR[opts.island] ? opts.island : SLUG[opts.island] || island();
    return (items || []).filter(function (x) { var g = islOf(keyFn ? keyFn(x) : x, opts.subject); return g === 'any' || g === tgt; });
  }

  // ---------- 給畫面用的小工具 ----------
  // @deprecated 12-04 改用 only()（三座島不混）；留給還沒改完的呼叫端，全部換完再刪
  // 穩定排序：目前檢視的＋不分年級的照原順序在前，其他年級的照原順序排後面（不隱藏）
  function order(list, trOf, v) {
    v = v || view();
    var a = [], b = [];
    (list || []).forEach(function (x) { var t = trOf(x); (!t || t === v ? a : b).push(x); });
    return a.concat(b);
  }
  // 註冊年級比主年級高（國二線還沒開、國三）→「國二內容製作中，先給你國一的內容。」
  function madeNote() { var m = member(), g = String((m && m.grade) || ''), t = main(); return g === 'J3' && ok('J3') ? '國三島目前只有數學，其他先給你' + NAMES[t] + '的內容。' : (g === 'J2' || g === 'J3') && g !== t && /^J/.test(t) ? NAMES[g] + '內容製作中，先給你' + NAMES[t] + '的內容。' : ''; }
  function wipText(subjName) { var v = view(); return (madeNote() || '') + NAMES[v] + (subjName || '') + '內容製作中，做好就會出現在這裡。'; }
  // 首頁「全部科目」磚的小字：國中檢視＝這個年級 ready 的科（JH_CHINESE_SPEC §5-2、G7_SOCIAL_SPEC §1、G7_SCIENCE_SPEC §1-3）
  function tileText() { var v = view(); return v === 'G5' ? '國語・數學・英文<br>社會・自然・探索' : [['chinese', '國文'], ['math', '數學'], ['english', '英文'], ['social', '社會'], ['science', '自然']].filter(function (x) { return has(x[0], v); }).map(function (x) { return x[1] + (ready(x[0], v) ? '' : '動畫'); }).join('・') || '製作中'; }   // 12-04 再追加：國中島只列這個年級做好的科（沒有探索）
  var label = function (t) { return isPrep(t) ? '🚀 ' + NAMES[t] + '先修' : NAMES[t]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------- 畫面（瀏覽器才有） ----------
  var CSS = '.g-sw{display:inline-flex;border:2px solid var(--line,#e8dcc4);border-radius:999px;overflow:hidden;flex:none;background:var(--card,#fff)}'
    + '.g-sw button{font:inherit;font-size:.9rem;font-weight:700;border:0;background:transparent;color:var(--ink,#263445);padding:6px 12px;min-height:44px;cursor:pointer;touch-action:manipulation;white-space:nowrap}'
    + '.g-sw button[aria-pressed="true"]{background:var(--pri,#ff8c42);color:var(--pri-ink,#fff)}'
    + '.g-sw small{margin-left:3px;font-size:.72em;font-weight:700;opacity:.85}'
    // 平板直式：四顆換島鈕＋登入後的 🪙⭐👋 要排成一行 → 鈕窄一點；島頁的島名下面就有，頂列標題不顯示
    + '@media (min-width:601px) and (max-width:900px){.g-sw button{padding:6px 7px;font-size:.85rem}body.home-page #nb-t{visibility:hidden;flex-basis:0;min-width:0}}'
    + '#nb-brand{min-width:44px}@media (max-width:600px){.g-sw button{padding:6px 7px;font-size:.8rem}'   // 手機寬：🏠 不被擠到 44px 以下
    // 手機寬頂列最多兩行：換島鈕自己一整行（≥40px 高、小字 12px）；🔑／👋 只留圖示（字由 kids-auth.js 寫進去，這裡用 font-size:0 藏）
    + '#nb-grade{order:5;flex:1 0 100%;display:flex}#nb-grade .g-sw{flex:1}#nb-grade .g-sw button{flex:1 1 auto;min-height:44px}#nb-grade .g-sw small{font-size:12px}'
    + '#subjects .subj-in .ka-chip{font-size:0;gap:0;max-width:none;min-width:44px;justify-content:center}#subjects .ka-chip::before{content:"🔑";font-size:1.15rem}#subjects .ka-in::before{content:"👋"}'
    // 島頁（body.home-page）：島名下面 #isl-h1 就有 → 頂列標題只當空白撐開；「← 回首頁」只留箭頭（登入後多了☁️🪙也排得進一行）
    + 'body.home-page #nb-t{visibility:hidden;flex-basis:0}body.home-page #nb-back{font-size:0;min-width:48px;padding:0 12px}body.home-page #nb-back::before{content:"←";font-size:1.3rem}}@media (max-width:359px){.g-sw button{padding:6px 3px}}'
    + '.g-pick{position:fixed;inset:0;z-index:300;background:rgba(38,52,69,.45);display:flex;align-items:center;justify-content:center;padding:20px}'
    + '.g-pick .card{max-width:520px;width:100%;text-align:center}.g-pick .row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:16px 0 8px}'
    + '.g-pick .btn{flex:1 1 180px;min-height:72px;font-size:1.3rem}';
  function css() { if (typeof document === 'undefined' || document.getElementById('g-css')) return; var s = document.createElement('style'); s.id = 'g-css'; s.textContent = CSS; document.head.appendChild(s); }
  // 頂列＝換島（12-04：島頁裡的 ⛵ 拿掉，只留這一組）：「五六年級島｜國一島｜國二島」，非主年級的島小字標先修／複習
  function barLabel(t) {
    var x = null, i, s = tag(t);
    for (i = 0; i < ISLANDS.length; i++) if (ISLANDS[i].track === t) x = ISLANDS[i];
    return x ? esc(x.name) + (s ? '<small>' + s + '</small>' : '') : esc(label(t));
  }
  function barHtml() {
    var v = view();
    return '<span class="g-sw" role="group" aria-label="切換年級">' + TRACKS.map(function (t) {
      var lk = !can(t);
      return '<button type="button" data-grade="' + t + '" aria-pressed="' + (t === v) + '"' + (lk ? ' data-lock="1"' : '') + '>' + barLabel(t) + (lk ? ' 🔒' : '') + '</button>';
    }).join('') + '</span>';
  }
  var BARS = [];
  function mountBar(el) {
    if (!el) return; css(); el.innerHTML = barHtml();
    if (BARS.indexOf(el) < 0) BARS.push(el);
    el.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-grade]'); if (!b) return;
      if (b.getAttribute('data-lock')) { location.href = 'subscribe.html'; return; }   // §7 沒權限的年級 → 訂閱頁
      var g = SLUG[b.getAttribute('data-grade')];
      if (!setIsland(g)) return;
      if (isPrep(b.getAttribute('data-grade'))) try { root.KidsGameTime.toast('先修＝提早學，做的題目不算今天的清單。'); } catch (x) { }
      if (/^#island(\/|$)/.test(location.hash || '')) location.replace('#island/' + g);   // 在島上換島：網址跟著換
      else if (!mainOk(b.getAttribute('data-grade')) && document.getElementById('subjects')) location.hash = '#island/' + g;   // 國三只有數學：首頁在哪一科按都直接上島（別的科沒有國三）
    };
  }
  // 首次進站（沒登入、沒選過）：首頁蓋一張「你讀幾年級？」
  function pick() {
    if (typeof document === 'undefined' || chosen() || document.getElementById('g-pick')) return;
    css();
    var d = document.createElement('div'); d.className = 'g-pick'; d.id = 'g-pick'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', '你讀幾年級？');
    d.innerHTML = '<div class="card"><h2>🎓 你讀幾年級？</h2><p class="muted">選了之後，首頁會帶你到這個年級的島；想複習或先修別的年級，頂端隨時可以換島。</p>'
      + '<div class="row">' + TRACKS.filter(mainOk).map(function (t) { return '<button type="button" class="btn primary big" data-pick="' + t + '">' + NAMES[t] + '</button>'; }).join('') + '</div>'
      + '<p class="muted"><small>其他年級先選五年級，登入後家長可以改。' + (ok('J3') ? '國三先選國二；國三島目前只有數學，頂端可以換過去。' : '') + '</small></p></div>';
    d.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-pick]'); if (!b) return; d.remove(); setMain(b.getAttribute('data-pick')); };
    document.body.appendChild(d);
  }
  // 家長區「🎓 年級」卡（家長區本身已過家長密碼；孩子在頂列也能切）
  function PNAME(t) { return t === 'G5' ? '五、六年級' : NAMES[t]; }   // 家長卡：五六年級共用一座島，代碼都是 G5
  function parentHtml() {
    var m = main(), v = view(), A = auth();
    return '<section class="card" id="pg-grade"><h2>🎓 年級</h2><p class="muted">選孩子現在讀的年級，每日清單和首頁會照這個年級排。六年級選「五、六年級」；國三先選「國二」。想看別的年級，孩子自己在最上面換島就可以，不用家長密碼。</p>'
      + '<div class="row wrap">' + TRACKS.filter(mainOk).map(function (t) { return '<button type="button" class="btn' + (t === m ? ' primary' : '') + '" data-gmain="' + t + '" aria-pressed="' + (t === m) + '">' + (t === m ? '✓ ' : '') + PNAME(t) + (can(t) ? '' : ' 🔒') + '</button>'; }).join('') + '</div>'
      + '<p id="pg-grade-now">現在選：<b>' + PNAME(m) + '</b>｜孩子現在看：<b>' + esc(v === 'G5' ? PNAME(v) : label(v)) + '</b>' + (A ? '（跟著帳號走，換 iPad 一樣）' : '（還沒登入：只記在這台）') + '</p>'
      + (madeNote() ? '<p class="muted" id="pg-grade-note">' + esc(madeNote()) + '</p>' : '')
      + (m === 'G5' ? '<p class="muted"><small>五、六年級的孩子切到「🚀 國一先修」做的題目是加分，不算進每日清單。</small></p>' : '') + '</section>';
  }
  function bindParent(rootEl, rerender) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-gmain]'), function (b) { b.onclick = function () { setMain(b.getAttribute('data-gmain')); if (rerender) rerender(); }; });
  }
  if (typeof root.addEventListener === 'function') {
    root.addEventListener('kids-grade-changed', function () { BARS.forEach(function (el) { if (el.isConnected) el.innerHTML = barHtml(); }); });
    root.addEventListener('storage', function (e) { if (!e.key || e.key === 'ke_settings' || e.key === 'kids_member') fire(); });   // 別的分頁改了
  }

  var G = { NAMES: NAMES, TRACKS: TRACKS, SHARED: SHARED, G5_ONLY: G5_ONLY, bookTrack: bookTrack, trackOf: trackOf, add: add, entries: entries, ready: ready, bookReady: bookReady, has: has, mathBooks: mathBooks, full: full, mainOk: mainOk, tag: tag, viewFor: viewFor,
    tracks: tracks, main: main, view: view, chosen: chosen, isPrep: isPrep, can: can, setView: setView, setMain: setMain,
    ISLANDS: ISLANDS, island: island, mainIsland: mainIsland, setIsland: setIsland, islandOfKey: islandOfKey, only: only,
    order: order, madeNote: madeNote, wipText: wipText, tileText: tileText, barHtml: barHtml, mountBar: mountBar, pick: pick, parentHtml: parentHtml, bindParent: bindParent };
  root.KidsGrades = G;
  if (typeof module === 'object' && module.exports) module.exports = G;
})(typeof window !== 'undefined' ? window : globalThis);
