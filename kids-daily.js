/* kids-daily.js — 家長頁「📅 每日學習紀錄」：每天各科幾題、答對率（2026-11-02）。要先載 syncmerge.js（格式、合併規則在那邊的 dd 區）。
   記錄：每個作答入口在「一題有結果」時呼叫 KidsDaily.rec(科, 對錯)，開放題（寫完算一題、不計答對率）傳 null。沒登入不記錄。
     一題只記一次：多步驟、答錯可重試的題（數學、挖空、背架構）記在「第一次答錯」或「一路沒錯做完」那一刻（跟錯題庫同一個判定點），不是每次按確定。
     閃卡自己判斷記不記得，不算題目。遊戲裡的題算英文。新的作答入口要接上：test/daily-stats.test.js 會擋。
   練習範圍（12-03）：rec 第 6 參數 unit {id, name} → 本機 kids_daily_range（每天各科各章幾題、答對、時間，60 天，不同步），家長頁「📖 各科練習範圍」熱度圖；做過幾輪／鎖讀 kids-lock.js。
   儲存：localStorage kids_daily（格式同同步文件的 dd）；裝置 id 共用 ke_sync_ctr.dev。跟著既有同步走，不新增任何對外傳送。
   舊紀錄：kids_daily 不回填。英文顯示時才從 ke_log（已同步、依 r 去重）算上線日以前的每一天；上線當天取 ke_log 和計數較大的，之後只看計數 → 不會重複算。
     其他科上線前沒有逐日題數，只從帶時間的紀錄看得出「那天有練」，顯示「有練習（題數未記錄）」，不編數字。
   每日進度清單（目標、子目標代碼、學過 2 次不算、各期改版 11/03・11/09・11/21・11/24・12/01）：規則與沿革見 README「📅 每日學習紀錄」「📋 首頁與每日進度清單」兩段；常數 GOAL_V2D／GOAL_V3／GOAL_V3D／GOAL_V4、NEW_RULE、ER_FROM 在下面。 */
(function (G) {
  'use strict';
  const SMx = () => G.KESyncMerge || (typeof require === 'function' ? require('./syncmerge.js') : null);
  const K = 'kids_daily', START = '261103', SHOW = 14, DAY = 864e5;   // START＝上線日（台北時間 YYMMDD）
  const SUBJ = [['english', 'e', '英文'], ['math', 'm', '數學'], ['chinese', 'c', '國語'], ['social', 's', '社會'], ['science', 'n', '自然'], ['history', 'h', '歷史'], ['geo', 'g', '地理'], ['ai', 'a', 'AI'], ['finance', 'i', '財商']];   // geo＝🌍 地理（2026-11-08，geo/geo.js）；finance＝💰 小小巴菲特（2026-12-02，finance/finance.js）
  const OPEN = 'o', MX = 'x', CODE = { mathx: MX }, NAME = {};   // o＝國語開放題：加進國語題數，不進答對率分母；x＝舊的乘法快算（11/08 以前）：加進數學題數，清單 3 題折 1 題
  SUBJ.forEach(s => { CODE[s[0]] = s[1]; NAME[s[0]] = s[2]; });
  // 目標 [英文,數學,閱讀,句型,片語,乘法,異分母加減,歷史話,地理組,單字,英文閱讀篇]；GOAL_V2D＝11/09～11/23 的預設；英文閱讀（11/26 起可改，0＝不列）只在 ER_FROM 起才列
  // GOAL_V3D＝11/24～11/30 的預設；GOAL_DEF＝12/01 起（GOAL_V4，家長定：數學 20＝乘法 10＋異分母 10）
  const GOAL_DEF = [30, 20, 2, 5, 5, 10, 10, 1, 1, 20, 1], GOAL_V3D = [30, 30, 2, 5, 5, 20, 10, 1, 1, 20, 1], GOAL_V2D = [100, 30, 2, 30, 10, 20, 10, 1, 1, 0, 1], GOAL_OLD = [60, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1], GOAL_V2 = '261109', GOAL_V3 = '261124', GOAL_V4 = '261201', MX_RATE = 3, K_GOAL = 'kids_daily_goal', K_PARTY = 'kids_daily_party';
  const HREF = { english: 'index.html#en', math: 'index.html#s/math', reading: 'index.html#s/chinese/reading', idioms: 'index.html#s/chinese/idioms', sentence: 'index.html#learn/patterns/go', phrase: 'index.html#learn/phrases/go', mul: 'index.html#s/math/multiply', fracadd: 'index.html#s/math/fracadd', word: 'index.html#learn/words/go', history: 'comics/index.html', geo: 'index.html#s/geo', er: 'english-reading/index.html', finance: 'finance/index.html', listen: 'index.html#listen', ops: 'index.html#s/math/ops-daily', erDay: 'english-reading/index.html?daily=1' };   // 首頁上 assistant-ui link() 會拿掉 index.html；小助理全頁也點得到
  // jc＝國中國文題（JH_CHINESE_SPEC §6，chinese/jh/jh.js 傳 'jc'）：同一題也記在國語 c，另記 l 只算題數；家長報表國語拆出「其中國文 N 題」，每日清單預設不列（Yoda 定）
  const SUBK = { word: 'd', sentence: 'j', phrase: 'p', mul: 'u', fracadd: 'f', ops: 'f', jc: 'l' }, SUBN = { word: '單字', sentence: '句型', phrase: '片語', mul: '乘法', fracadd: '異分母加減', ops: '四則運算', jc: '國文' }, SUBOF = { english: ['word', 'sentence', 'phrase'], math: ['mul', 'fracadd', 'ops'], chinese: ['jc'] };
  // 🧮 每日四則運算 5 題（12-06d，math/grade.html?daily=ops，題目＝五上單元八 g5a8 daily()）：OPS_FROM 起主年級五年級的數學列換成這一列（取代乘法 10＋異分母 10；家長數學目標 0＝照樣不列），國一、國二不動。
  //   題數沿用既有代碼 f（不新增同步欄位）：OPS_FROM 起 f 只記 'ops' 的題，異分母加減頁（kind 'fracadd'）不再記 f、只記數學 m；OPS_FROM 以前的日子照舊解讀成異分母加減
  const OPS_FROM = '261208', OPS_N = 5;
  const FIN = { comic: 'v', geo: 'w', er: 'b', fin: 'k' };   // finish(kind) 記的代碼：歷史一話、地理一組、英文閱讀一篇（english-reading/，第一次完成）、財商一單元（看完漫畫＋測驗及格）
  const ER_FROM = '261124', ER_GOAL = 1;   // 每日清單「英文閱讀」：生效日起才列；預設 1 篇，家長可改（dg 第 12 欄，2026-11-26；沒有這欄＝1）
  // 每日清單「財商 1 單元」（FINANCE_SPEC §5，2026-12-02 上架、12/03 起列，今天已做完的清單不會多一項）：預設 1、家長可改 0～9（dg 第 13 欄；沒有這欄＝1）
  //   單元做過幾次記在 kids_done.n 的 f1～f4 組（一格一字，同 kids-lock.js 的 N_ABC；封頂 2），跟著同步；FIN_UNITS＝已上架的單元（照 f1u1→f4u5）
  const FIN_FROM = '261203', FIN_GOAL = 1, FIN_UNITS = [[1, 4], [2, 5], [3, 6], [4, 5]].reduce((a, [l, n]) => a.concat(Array.from({ length: n }, (_, i) => 'f' + l + 'u' + (i + 1))), []);
  // 🎧 英文聽力（12-06c，listen.js）：今天聽了幾題＝ke_log 裡今天 y＝'hear' 的不同題號（已同步，不新增欄位）；20 題＝完成。LN_FROM 起才列；同一天起「英文閱讀」那一列改連 ?daily=1（今天這座島挑的那一篇，english-reading/reading-core.js daily）
  // 12-07a 家長可選每天 10／20／30 題（預設 20）：存在 dg 第 14 欄（goal[12]），不是 20 才寫；同步預算見 syncmerge.js dg 段、smoke
  const LN_FROM = '261206', LN_GOAL = 20, LN_SET = [10, 20, 30], HEAR = 'hear';
  const lnOf = g => (LN_SET.indexOf(g[12]) >= 0 ? g[12] : LN_GOAL);
  const hearDays = (log, dayOf) => { const s = {}; (Array.isArray(log) ? log : []).forEach(e => { if (e && e.y === HEAR && isFinite(+e.t)) { const d = dayOf(+e.t); (s[d] = s[d] || new Set()).add(e.id); } }); const o = {}; Object.keys(s).forEach(d => { o[d] = s[d].size; }); return o; };
  // 12-07d 聽力不算英文：英文列（含單字／句型／片語、國二英文 z）的題數扣掉今天 🎧 聽力題當時記進去的（rec 照舊記，不改資料、不加欄位）。
  //   當時記了沒＝那題「這次之前答對過幾次」< 2（ke_agg＋ke_log 裡更早的答對，同 okCounts）；聽單字另記單字（m＝模組，同 engine.js dailyKind 在 type＝'hear' 時：words／roots＝單字、patterns＝句型、phrases＝片語、課本＝不分）
  //   12-08c 精準扣：作答當時那題的項目已經按過「學會了」（ke_learned[項目].at ≤ 那一筆的時間，同 app.js answer() 的 learnedQ）＝當時沒記進英文 → 不扣
  //   項目＝題號換算（同 engine.js itemOfQ：w／ph／g／p／tb；聽力只出 w:／tb: 題）；learned 不給＝跟 12-07d 一樣照扣
  const HEAR_K = { words: 'd', roots: 'd', patterns: 'j', phrases: 'p' }, ITEM_P = { w: 'word:', ph: 'phrase:', g: 'grammar:', p: 'pattern:', tb: 'tb:' };
  const itemOf = id => { const m = /^(w|ph|g|p|tb):([^:]+):/.exec(id || ''); return m ? ITEM_P[m[1]] + m[2] : ''; };
  function hearX(log, agg, day, dayOf, learned) {
    const L = obj(learned), lAt = id => { const r = obj(L[itemOf(id)]), t = Date.parse(r.at); return r.at && isFinite(t) ? t : Infinity; };
    const x = { e: 0, d: 0, j: 0, p: 0, prep: 0, prep7: 0 }, n = new Map();   // prep／prep7＝其中國二／國一英文題（題號認年級，同 grades.js trackOf）：先修時已經另外扣了，checkDay 不重複扣
    Object.keys(obj(agg)).forEach(id => { const g = obj(agg[id]); n.set(id, Math.max(+g.k || 0, g.fc != null ? 1 : 0)); });
    (Array.isArray(log) ? log : []).filter(e => e && e.id && isFinite(+e.t)).sort((a, b) => a.t - b.t).forEach(e => {
      if (e.y === HEAR && dayOf(+e.t) === day && isNew(n.get(e.id) || 0) && !(lAt(e.id) <= +e.t)) { x.e++; if (/(^|[:-])g8[ab]/.test(e.id)) x.prep++; if (/(^|[:-])g7[ab]/.test(e.id)) x.prep7++; if (HEAR_K[e.m]) x[HEAR_K[e.m]]++; }
      if (e.ok) n.set(e.id, (n.get(e.id) || 0) + 1);
    });
    x[EN2] = x.e;   // 國二英文（z）：聽力題當時多半也記了 z；全扣＝只會多扣
    return x;
  }
  const LEARN_MAX = 2, NEW_RULE = '261121', OLDC = 'r';   // 學過 2 次＝舊題；r＝重複的舊題（不算清單，只給家長看）
  const READ_N = { zh: 300, cy: 300, cyr: 30 }, COMIC_N = 42, GEO_PER = 40;   // 閱讀篇數、漫畫話數（7 冊×6 話）、地理每單元題數（練習 30＋測驗 10）；test/norepeat.test.js 會對目錄
  // 年級（GRADE_SWITCH_SPEC §1-7、§6，Yoda 12-03）：rec 第 5 參數 track 是先修年級（KidsGrades.isPrep）→ 同一題另記代碼 y（只記題數；不算清單，首頁清單下面一列加分、家長報表一列）
  //   主年級 J1（J1_FROM 起，以前的判定不變）：同一份 dg 13 欄，英文、數學兩欄解讀成國一；預設 GOAL_J1＝國一英文 20、國一數學 20、英文閱讀 1，其他 0（不列）；數學直接數 m（沒有乘法、異分母子目標）
  //   主年級 J2（G8_ENGLISH_SPEC §3-2，E8-D）：照 J1 同一套（同 J1_FROM、同 GOAL_J1），英文列叫「國二英文」；國二數學 12-23 上線 → M8_FROM 起清單多一列「國二數學」（同國一：20 題、直接數 m）；M8_FROM 以前照舊不列
  //   先修數學不算（同 M8_FROM 起）：國中主年級做比自己高年級的數學，照舊記 m（報表用）＋y，y 的「答錯數」這一格改記「其中幾題是數學」（y 本來只記題數、這格一直是 0、沒人讀）→ 清單的數學列扣掉它；
  //   不加欄位、不加代碼，舊版裝置照收照合併（它自己記的 y 沒有這個數＝照舊算）；五六年級主年級的紀錄不變；比主年級低的不是先修、照算
  //   主年級 J2 的「國二英文 20」只數國二英文題：rec 的 track＝'J2' 的英文題另記代碼 z（同一題也照舊記 e）；J1 數 e（PREP_EN_FROM 起扣掉 z）
  //   12-04 年級島：主年級 J2 時，國二島四區（單字、片語、文法、字根）主區的題也記 z（rec 第 7 參數＝題目 meta，enInIsl 判）＝國二英文列＝國二課本題＋國二島四區題；只改記法，不加欄位、不加代碼
  //   先修英文不算（PREP_EN_FROM 起，設成「上線那天的隔天」）：主年級國一做國二英文（課本、文法、字根＝有年級的題）→ 總數扣掉 z；「其中」單字、句型、片語扣掉記在 d／j／p 答錯數那一格的先修題數（這格以前一直是 0、沒人讀；同上面 y 的作法）。
  //   國二島的單字、片語不分年級、本來就不記先修 → 照算；國三沒有英文。報表（e）、加分列（y）照舊
  //   主年級五六年級做國一、國二英文（課本、文法、字根，加上英文閱讀的國中文章）也不算「英文」（起算日另設）：國二的扣 z；國一的沒有代碼 → 記在 y 的答錯數那一格（同先修數學的作法；五六年級的 y 這格以前一直是 0）；「其中」同上。
  //   國一島、國二島的單字、片語、沒有冊別碼的舊文法和舊字根，遊戲、英檢 → 認不出年級，照算
  //   shortcut: y 那一格國中主年級＝先修數學、五六年級＝國一英文，換主年級那天混在一起 → 只會少算、不會多算；要分開得加代碼
  const PREP_EN_FROM = { J1: '261224', G5: '261224' };
  const PREP = 'y', EN2 = 'z', J1_FROM = '261203', GOAL_J1 = [20, 20, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0], JHN = { J1: '國一', J2: '國二' };
  const MNAME = main => JHN[main] + '數學';   // 國中主年級的數學列名
  // 12-04 再追加（三座島各自獨立）：國中主年級的清單不列只在五六年級島的區（歷史漫畫、地理、財商）；國二主年級 M8_FROM 以前也不列數學
  //   M8_FROM 要設成「上線那天的隔天」（同 FIN_FROM）：上線當天已經做完的清單、過去的日子都不會多一項、變成沒完成
  const JH_OFF = { J1: ['history', 'geo', 'finance'], J2: ['history', 'geo', 'finance', 'math'] }, M8_FROM = '261224';
  //   註冊國三的孩子主年級也是 J2（grades.js mainOk：國三還不能當主年級）→ 清單照舊不列數學
  const regJ3 = () => { try { const m = JSON.parse(G.localStorage.getItem('kids_member')); return (m.grade_lock === true ? m.grade_now : m.grade) === 'J3'; } catch (e) { return false; } };
  const jhOff = (main, day) => (main === 'J2' && day >= M8_FROM && !regJ3() ? JH_OFF.J1 : JH_OFF[main]);
  // 12-04e 家長頁：國中主年級的「國語」叫國文（同 subjects.js、grades.js 的國文卡）；這週報告各科表只列這個年級做好的科（KidsGrades.ready）
  const SNAME = (s, main) => (s[0] === 'chinese' && JHN[main] ? '國文' : s[2]);
  const onMain = (k, main) => { try { return !JHN[main] || !G.KidsGrades || G.KidsGrades.ready(k, main); } catch (e) { return true; } };

  // ---------- 純函式 ----------
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const toMs = d => Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6));
  const shift = (d, n) => new Date(toMs(d) + n * DAY).toISOString().slice(2, 10).replace(/-/g, '');
  const fmtD = d => d.slice(2, 4) + '/' + d.slice(4, 6);
  const fmtW = d => fmtD(d) + '（' + '日一二三四五六'[new Date(toMs(d)).getUTCDay()] + '）';

  // 「那天有練」的證據：kids_coin_seen（這台）、kids_mm_exam、kids_zh_*（這台），錯題、過關、完成紀錄（有同步）。src 缺什麼都可以
  function evidence(src, dayOf) {
    const out = {}, s = obj(src), add = (k, d) => { (out[d] = out[d] || {})[k] = 1; }, mark = (k, t) => { if (+t > 0) add(k, dayOf(+t)); };
    Object.keys(obj(s.seen)).forEach(k => (obj(s.seen[k]).d || []).forEach(d => { if (typeof d === 'string') add(k, d.slice(2).replace(/-/g, '')); }));
    Object.keys(obj(s.mk)).forEach(k => Object.values(obj(s.mk[k])).forEach(e => { mark(k, obj(e).t); mark(k, obj(e).u); }));
    Object.values(obj(s.keMk)).forEach(e => { mark('english', obj(e).t); mark('english', obj(e).u); });
    Object.keys(obj(s.mm)).forEach(key => { if (key.charAt(0) === '_') return; const k = key.split(':')[0], p = obj(s.mm[key]); mark(k, p.lastPassAt); Object.values(obj(p.passedAt)).forEach(t => mark(k, t)); });
    const dn = obj(s.done); [['zh', 'chinese'], ['cy', 'chinese'], ['bal', 'math'], ['ai', 'ai']].forEach(x => Object.values(obj(dn[x[0]])).forEach(t => mark(x[1], t)));
    const ex = obj(s.exam); Object.keys(ex).forEach(key => { if (key === '_seen') Object.keys(obj(ex._seen)).forEach(k => Object.values(obj(ex._seen[k])).forEach(t => mark(k, t))); else mark(key.split(':')[0], obj(ex[key]).at); });
    [s.zhRead, s.zhIdiom].forEach(z => Object.values(obj(z)).forEach(e => mark('chinese', obj(e).at)));
    return out;
  }

  // ---------- 每日進度清單 ----------
  // 這一天的目標（GOAL_DEF 的順序）：生效日 ≤ 這一天的最新一筆；都沒有＝預設（GOAL_V2 以前是舊預設，過去的判定不變）
  const subDef = (tot, a, b) => [Math.min(a, tot), Math.min(b, Math.max(0, tot - a))];   // 子目標預設，加起來不超過該科目標
  // main＝主年級（KidsGrades.main()）；換主年級時，存的目標還是另一個年級的預設＝沒改過 → 換成這個年級的預設（改過的照存的）
  const dflt = (g, D) => D.every((v, i) => (g[i] == null ? (i === 10 ? ER_GOAL : i === 11 ? FIN_GOAL : 0) : g[i]) === v);
  function goalOn(dg, day, main) {
    const g = goalBase(dg, day);
    if (!(day >= J1_FROM)) return g;
    const r = JHN[main] ? (dflt(g, GOAL_DEF.concat(FIN_GOAL)) ? GOAL_J1.slice() : g) : (dflt(g, GOAL_J1) ? GOAL_DEF.slice() : g);
    if (g[12] != null && r !== g) r[12] = g[12];   // 聽力題數不算「預設沒改過」，換年級預設時照留
    return r;
  }
  function goalBase(dg, day) {
    const d = obj(dg), k = Object.keys(d).filter(x => x <= day).sort().pop(), V = GOAL_V2D;
    if (!k) return (day < GOAL_V2 ? GOAL_OLD : day < GOAL_V3 ? V : day < GOAL_V4 ? GOAL_V3D : GOAL_DEF).slice();
    const a = String(d[k]).split(',').map(Number);
    if (a.length < 10 && day < GOAL_V2) return [a[0], a[1], a[2], 0, 0, 0, 0, 0, 0, 0, ER_GOAL];
    let g;
    if (a.length >= 11) g = [a[0], a[1], a[2]].concat(a.slice(4, 11), a.length >= 12 ? a[11] : ER_GOAL, a.slice(12, 14));   // 第 13 欄財商、第 14 欄聽力題數：沒有就不放（g[11] 空＝FIN_GOAL、g[12] 空＝LN_GOAL）
    else {
      const e = a[0] === GOAL_OLD[0] ? V[0] : a[0], m = a[1];   // 舊 4 欄：還是舊預設＝家長沒改過 → 11/09 預設（數學新舊預設都是 30）
      g = a.length >= 10 ? [a[0], a[1], a[2]].concat(a.slice(4, 10), 0, ER_GOAL)
        : [e, m, a[2] === GOAL_OLD[2] ? V[2] : a[2]].concat(subDef(e, V[3], V[4]), subDef(m, V[5], V[6]), V.slice(7));
      // 11/24 起：英文那一組還是 11/09 預設（100、句型 30、片語 10）＝沒改過 → 換新預設（含單字）；改過的保留、單字 0＝不設
      if (day >= GOAL_V3 && g[0] === V[0] && g[3] === V[3] && g[4] === V[4]) [0, 3, 4, 9].forEach(i => { g[i] = GOAL_DEF[i]; });
    }
    // 12/01 起：12/01 以前存的、數學那一組還是舊預設 30（乘法 20、異分母 10）＝沒改過 → 換新預設 20（乘法 10、異分母 10）；改過的、12/01 起存的照存的
    if (day >= GOAL_V4 && k < GOAL_V4 && g[1] === 30 && g[5] === 20 && g[6] === 10) [1, 5, 6].forEach(i => { g[i] = GOAL_DEF[i]; });
    return g;
  }
  function setGoal(dg, day, g) { const d = Object.assign({}, obj(dg)), seq = d[day] ? (+String(d[day]).split(',')[3] || 0) + 1 : 0; d[day] = [g[0], g[1], g[2], Math.min(seq, 99)].concat([3, 4, 5, 6, 7, 8, 9].map(i => g[i] || 0), g[10] == null ? ER_GOAL : g[10], lnOf(g) !== LN_GOAL ? [g[11] == null ? FIN_GOAL : g[11], lnOf(g)] : g[11] == null ? [] : [g[11]]).join(','); return d; }   // 第 13 欄財商：有給才存（舊的 11 欄呼叫存 12 欄，讀回一樣）；第 14 欄聽力題數：不是 20 才存（20＝13 欄，舊版裝置照收）
  // 每天第一次完成幾篇閱讀（國語素養閱讀 zh、成語故事 cy001～、成語素養閱讀 cyr；單元測驗 cyu、總測驗不算）
  function readDays(done, dayOf) {
    const out = {}, d = obj(done), add = t => { if (+t > 0) { const k = dayOf(+t); out[k] = (out[k] || 0) + 1; } };
    Object.values(obj(d.zh)).forEach(add);
    Object.keys(obj(d.cy)).forEach(id => { if (/^cy(r\d+|\d{3})$/.test(id)) add(d.cy[id]); });
    return out;
  }
  // ---------- 學過 2 次就不算（2026-11-21）----------
  const isNew = prev => !(+prev >= LEARN_MAX);
  // 英文每題答對過幾次：ke_log 裡答對的筆數＋壓縮進 agg 的（k；只有 fc 的舊紀錄至少 1 次）。兩份都跟著同步，換裝置一樣
  function okCounts(log, agg) {
    const m = new Map(); Object.keys(obj(agg)).forEach(id => { const g = obj(agg[id]), k = Math.max(+g.k || 0, g.fc != null ? 1 : 0); if (k > 0) m.set(id, k); });
    (Array.isArray(log) ? log : []).forEach(e => { if (e && e.ok && e.id) m.set(e.id, (m.get(e.id) || 0) + 1); });
    return m;
  }
  // 出題：學過不到 2 次的排前面（各自保持原本的順序）
  const newFirst = (list, timesOf) => list.filter(x => isNew(timesOf(x))).concat(list.filter(x => !isNew(timesOf(x))));
  // 地理：一組＝一組練習 10 題（p1～p3）或一次單元測驗 10 題（t）；題目 id '<單元>-p01'～'-p30'、'-t01'～'-t10'
  const ld2 = n => String(n).padStart(2, '0');
  const geoIds = (u, s) => Array.from({ length: 10 }, (_, i) => u + '-' + (s === 't' ? 't' + ld2(i + 1) : 'p' + ld2((s.charAt(1) - 1) * 10 + i + 1)));
  // 這一組做完算不算今天的「地理 1 組」：這一輪至少答對 1 題「這次之前還沒學過 2 次」的題（整組都是舊題、只把新題答錯都不算）。res＝[{id, ok, prev}]
  const geoSetNew = res => (res || []).some(x => x && x.ok && isNew(x.prev));
  const geoSets = units => { const out = []; (units || []).forEach(u => { ['p1', 'p2', 'p3'].forEach(s => out.push([u[0], s, 'prac'])); out.push([u[0], 't', 'exam']); }); return out; };
  // 12-08a 地理一組「做完了」＝過關（kids_done.geo 最佳 ≥ 80）或做過 2 次（以前看「還有沒有新題」：比例尺有一題一直答錯，每天都被送回比例尺）。
  //   一組做過幾次沒有紀錄（kids_done.geo 只存最佳分數；不加同步欄位）→ 有分數＋這組有一題在錯題本（kids_mistakes.geo，跟著同步）累計答錯 ≥ 2 次＝當作做過 2 次；
  //   有分數＋這組今天有答錯（錯題本 t＝最近一次答錯）＝今天做過、還沒過關 → 今天先換下一組，明天再回來。錯題練習答錯也算進這兩條（shortcut：只會提早換組）
  const GEO_PASS = 80;
  const geoMk = (mk, u, s) => geoIds(u, s).map(id => obj(obj(mk)[id]));
  const geoDone = (geo, mk, u, s) => { const b = obj(geo)[u + s]; return typeof b === 'number' && (b >= GEO_PASS || geoMk(mk, u, s).some(e => +e.w >= 2)); };
  const geoToday = (geo, mk, u, s, day, dayOf) => typeof obj(geo)[u + s] === 'number' && typeof dayOf === 'function' && geoMk(mk, u, s).some(e => +e.t > 0 && dayOf(+e.t) === day);
  // 地理「下一組」：照單元順序第一個還沒做完、今天也還沒做過的組；都今天做過了＝第一個還沒做完的；全部做完＝地理首頁。geo＝kids_done.geo、mk＝kids_mistakes.geo、day＝今天、dayOf＝時間→日子
  //   12-09a 連結帶 &set=p1～p3｜t：單元頁直接開那一組（geo.js openSet；參數錯、章節鎖住＝停在那個分頁，跟以前一樣）
  //   12-11e locked(u)＝那個單元的練習被 kids-lock 鎖住（第 3 組這一輪做滿 2 次；單元測驗不鎖）→ 跳過它的練習組，不連去鎖住的組；不給＝不看鎖。做完了沒（geoDone／geoFull）不變
  function nextGeo(geo, units, mk, day, dayOf, locked) {
    const open = geoSets(units).filter(x => !geoDone(geo, mk, x[0], x[1]) && !(x[2] === 'prac' && locked && locked(x[0]))), s = open.find(x => !geoToday(geo, mk, x[0], x[1], day, dayOf)) || open[0];
    return s ? `geo/unit.html?u=${s[0]}&tab=${s[2]}&set=${s[1]}` : HREF.geo;
  }
  // 地理那一列「全部學會了」：720 題每題都學過 2 次，或 72 組都做完了（下一組＝地理首頁時，清單不會再要你做一組）
  const geoFull = (geoQ, units, geo, mk) => !!(units && units.length) && (geoSets(units).every(x => geoIds(x[0], x[1]).every(id => !isNew(obj(geoQ)[id]))) || geoSets(units).every(x => geoDone(geo, mk, x[0], x[1])));
  // 歷史：一話做過幾次＝kids-lock 的 done.n（已同步；值 v＝3×解鎖次數＋這一輪次數，v ≥ 2＝至少做滿 2 次，解鎖過的也是）；舊紀錄只有 kids_comic.seen＝至少 1 次
  function epTimes(done, seen, id) {
    const m = /^v([1-9])e([1-9])$/.exec(id || ''), SM = SMx(); if (!m || !SM) return 0;
    const v = Math.max(0, SM.N_ABC.indexOf((obj(obj(done).n)['v' + m[1]] || '')[m[2] - 1] || '0'));
    return v >= LEARN_MAX ? LEARN_MAX : Math.max(v, obj(seen)[id] ? 1 : 0);
  }
  const comicIds = () => Array.from({ length: COMIC_N }, (_, i) => 'v' + (Math.floor(i / 6) + 1) + 'e' + (i % 6 + 1));
  const histFull = (done, seen) => comicIds().every(id => !isNew(epTimes(done, seen, id)));
  // 閱讀：國語閱讀全部篇、成語故事 cy001～cy300、成語素養閱讀 cyr01～cyr30 全部都讀完過（閱讀本來就只算第一次讀完）
  function readFull(done) {
    const d = obj(done), n = re => Object.keys(obj(d.zh)).concat(Object.keys(obj(d.cy))).filter(k => re.test(k)).length;
    return n(/^zh[1-4]-\d\d$/) >= READ_N.zh && n(/^cy\d{3}$/) >= READ_N.cy && n(/^cyr\d\d$/) >= READ_N.cyr;
  }
  // 今天哪些項目「全部學會了」：left＝app.js 算好的英文新題數 {e, d, j, p}（kids_daily_left）；其他從同步資料直接算
  function fullOf(o) {
    o = obj(o); const L = obj(o.left), z = k => typeof L[k] === 'number' && L[k] <= 0;
    return { e: z('e'), d: z('d'), j: z('j'), p: z('p'), r: readFull(o.done), h: histFull(o.done, o.seen), g: geoFull(o.geoQ, o.units, obj(o.done).geo, o.mk), k: finFull(o.done) };
  }
  // 歷史「下一話」：comic.js 存的 kids_comic.next；沒看過任何一話＝第一話；全部看過（next 是空的）＝第一個做不到 2 次的那一話（給了 done 才找），再沒有＝漫畫目錄
  const nextComic = (c, done) => {
    c = obj(c); if (c.next) return `comics/${c.next}.html`;
    if (!Object.keys(obj(c.seen)).length) return 'comics/v1e1.html';
    const id = done ? comicIds().find(x => isNew(epTimes(done, c.seen, x))) : null;
    return id ? `comics/${id}.html` : HREF.history;
  };
  // 財商：一個單元做完（看完漫畫＋測驗及格）幾次＝kids_done.n['f<級>'] 第 <單元> 格（0～2）；finAdd＝記一次（封頂 2，回新的 done）
  const finSlot = id => { const m = /^f([1-4])u([1-6])$/.exec(id || ''); return m ? ['f' + m[1], m[2] - 1] : null; };
  function finTimes(done, id) { const s = finSlot(id), SM = SMx(); if (!s || !SM) return 0; return Math.min(LEARN_MAX, Math.max(0, SM.N_ABC.indexOf((obj(obj(done).n)[s[0]] || '')[s[1]] || '0'))); }
  function finAdd(done, id) {
    const s = finSlot(id), SM = SMx(), d = SM.normDone(done); if (!s) return d;
    const n = Object.assign({}, d.n); let str = n[s[0]] || ''; while (str.length <= s[1]) str += '0';
    n[s[0]] = str.slice(0, s[1]) + SM.N_ABC[Math.min(LEARN_MAX, finTimes(d, id) + 1)] + str.slice(s[1] + 1); d.n = n;
    return SM.normDone(d);
  }
  const finFull = done => FIN_UNITS.every(id => !isNew(finTimes(done, id)));
  // 12-08b「財商做完了還說沒做」：一單元＝看完漫畫（最後一格按「看完了 ✓」）＋測驗 5 題對 FIN_PASS 題（＝finance.js PASS），標準不變，清單寫出還差哪一步。
  //   step＝kids_fin_step（只在這台：單元 id → 'c' 看完漫畫／'p' 測驗及格，兩個都有就記一次並清掉）；finHalf＝做到一半、還能算（做不到 2 次）的第一個單元
  const FIN_PASS = 4;
  const finHalf = (done, step) => FIN_UNITS.find(id => isNew(finTimes(done, id)) && /^[cp]+$/.test(String(obj(step)[id] || ''))) || '';
  // 財商「下一個單元」：做到一半的那個（只差測驗＝直接開 📝 考）→ 沒做過的 → 只做過 1 次的；都做滿 2 次＝財商首頁（12-08b 前：做過 1 次的也會被連回去）
  function nextFin(done, step) {
    const h = finHalf(done, step); if (h) return 'finance/unit.html?u=' + h + (/p/.test(obj(step)[h]) ? '' : '&tab=exam');
    const id = FIN_UNITS.find(x => !finTimes(done, x)) || FIN_UNITS.find(x => isNew(finTimes(done, x)));
    return id ? 'finance/unit.html?u=' + id : HREF.finance;
  }
  // 清單財商那一列的「還要：…」（need() 讀 r.fin）
  function finNeed(done, step) {
    const s = String(obj(step)[finHalf(done, step)] || '');
    return /p/.test(s) ? '看完漫畫（最後一格按「看完了 ✓」）' : /c/.test(s) ? '測驗 5 題對 ' + FIN_PASS + ' 題才算' : '看完漫畫＋測驗 5 題對 ' + FIN_PASS + ' 題，才算 1 單元';
  }
  // 一天的清單：D＝那天各科 {代碼:[n,ok]}（各裝置已加總），reads＝那天完成幾篇，goal＝那天的目標，
  //   full＝今天哪些項目全部學會了（{e,j,p,u,f,r,h,g}，fullOf；只有今天才給）→ 那一項（子目標）算達成、left 0、標 full
  //   day＝那一天（YYMMDD）：≥ ER_FROM 才多一列「英文閱讀 1 篇」（代碼 b，k 仍是 english＝學習島英文港口；不算英文題數）；不給 day＝不列（舊呼叫照舊）
  //   main＝主年級：'J1'／'J2'（day ≥ J1_FROM）→ 英文、數學列叫「國一（國二）英文／國一數學」，數學直接數 m（不看乘法、異分母子目標）
  //   ln＝那天聽力做了幾題（不給＝不列這一列：ke_log 被壓縮過、算不準的舊日子；舊呼叫照舊）
  //   hx＝12-07d 要從英文那一列扣掉的聽力題數（hearX；{代碼:題數}）；不給＝不扣（舊呼叫、過去的日子照舊）
  function checkDay(D, reads, goal, full, day, main, ln, hx) {
    D = obj(D); const F = obj(full), j1 = !!JHN[main] && day >= J1_FROM, H = obj(hx);
    const LN_GOAL = lnOf(goal);   // 12-07a：這一天的聽力題數（家長設的 10／20／30，蓋掉外面的預設 20；下面「🎧 英文聽力」那一列用）
    const c = k => Math.max(0, (D[k] || [0])[0] - (+H[k] || 0)), m = c('m'), x = c(MX);
    const Y = D[PREP], pm = Y && day >= M8_FROM ? Y[0] - Y[1] : 0;   // y 答錯數那一格：國中主年級＝其中幾題是先修數學；五六年級＝其中幾題是國一英文
    const noPrep = day >= PREP_EN_FROM[main], e = Math.max(0, (D.e || [0])[0] - (+H.e || 0) - (noPrep ? (D[EN2] || [0])[0] - (+H.prep || 0) + (main === 'G5' ? Math.max(0, pm - (+H.prep7 || 0)) : 0) : 0));
    const cs = k => (noPrep && D[k] ? Math.max(0, D[k][1] - (+H[k] || 0)) : c(k));   // 「其中」的題數；D[k][1]＝扣掉先修的
    const row = (key, k, name, n, g, unit, extra) => Object.assign({ key, k, name, n, goal: g, unit, left: F[key] ? 0 : Math.max(0, g - n), done: n >= g || !!F[key], over: n > g, href: HREF[key === 'r' ? 'reading' : k] }, F[key] ? { full: true } : {}, extra);
    // 子目標（目標 0＝不設）：每個都到、總數也到才算這一列完成；沒到的那項當這一列的入口
    const withSubs = (r, gs) => {
      const subs = SUBOF[r.k].map((s, i) => ({ key: s, name: SUBN[s], n: cs(SUBK[s]), goal: gs[i] || 0, href: HREF[s] })).filter(s => s.goal > 0)
        .map(s => Object.assign(s, { left: F[SUBK[s.key]] ? 0 : Math.max(0, s.goal - s.n), done: s.n >= s.goal || !!F[SUBK[s.key]] }, F[SUBK[s.key]] ? { full: true } : {}));
      const subLeft = subs.reduce((t, s) => t + s.left, 0), miss = subs.find(s => !s.done);
      return Object.assign(r, { subs }, miss ? { done: false, left: Math.max(r.left, subLeft), subLeft, href: miss.href } : {});
    };
    const en = withSubs(row('e', 'english', j1 ? JHN[main] + '英文' : '英文', j1 && main === 'J2' ? c(EN2) : e, goal[0], '題'), [goal[9], goal[3], goal[4]]);
    const ops = !j1 && day >= OPS_FROM;   // 五年級主年級（或沒給主年級）OPS_FROM 起：數學列＝🧮 四則運算 5 題（f）
    const msub = !ops && !j1 && (goal[5] > 0 || goal[6] > 0);   // 有數學子目標：清單只認乘法快算（u：11/09～11/30 兩位×兩位以上，12/01 起三位×二位；判定在 math/multiply.js daily，作答當下記）＋異分母加減
    const ma = ops ? row('m', 'math', '🧮 四則運算', Math.min(c('f'), OPS_N), goal[1] > 0 ? OPS_N : 0, '題', { href: HREF.ops }) : msub ? withSubs(row('m', 'math', '數學', c('u') + c('f'), goal[1], '題'), [goal[5], goal[6]]) : row('m', 'math', j1 ? MNAME(main) : '數學', Math.max(0, m - (j1 ? pm : 0)) + Math.floor(x / MX_RATE), goal[1], '題', { raw: m + x, mx: x });
    if (msub && !ma.done && !ma.subLeft && ma.subs.length) ma.href = ma.subs[0].href;   // 子目標都到了、總數還不夠：一樣只能去那兩頁
    const rows = [en, ma, row('r', 'chinese', '閱讀', +reads || 0, goal[2], '篇', { alt: HREF.idioms }), row('h', 'history', '歷史', c(FIN.comic), goal[7] || 0, '話'), row('g', 'geo', '地理', c(FIN.geo), goal[8] || 0, '組'), row('L', 'english', '🎧 英文聽力', Math.min(+ln || 0, LN_GOAL), day >= LN_FROM && ln != null ? LN_GOAL : 0, '題', { href: HREF.listen }),
      row('b', 'english', '📖 英文閱讀', c(FIN.er), day >= ER_FROM ? (goal[10] == null ? ER_GOAL : goal[10]) : 0, '篇', { href: day >= LN_FROM ? HREF.erDay : HREF.er }),
      row('k', 'finance', '財商', c(FIN.fin), day >= FIN_FROM ? (goal[11] == null ? FIN_GOAL : goal[11]) : 0, '單元')].filter(r => r.goal > 0 && !(j1 && jhOff(main, day).indexOf(r.k) >= 0));
    const doneN = rows.filter(r => r.done).length;
    return { rows, doneN, total: rows.length, allDone: doneN === rows.length, off: j1 ? jhOff(main, day) : [] };   // off＝這座島沒有的科（家長頁那行不寫「—」）
  }
  // 首頁清單下面的「🚀 國一先修：今天 N 題」加分列（不在 rows 裡＝不算完成數、不送清單獎勵）：帳號有先修年級（preps＝tracks 裡 isPrep 的）或今天有 y 才出現
  function prepOf(D, preps, names) {
    const n = (obj(D)[PREP] || [0])[0], t = (preps || [])[0] || (n ? 'J1' : '');
    return t ? { n, track: t, name: obj(names)[t] || '國一', href: HREF.math } : null;
  }
  // 家長頁一行：✓ 全部完成 5/5，或「完成 2/5 項：英文 22/30（單字 12/20、句型 5/5 ✓、片語 10/10 ✓）、數學 ✓、閱讀 未完成、歷史 0/1、地理 —」（— ＝那天的清單沒有這一項）
  const ALL = [['e', '英文', 'english'], ['m', '數學', 'math'], ['r', '閱讀', 'chinese'], ['h', '歷史', 'history'], ['g', '地理', 'geo']];
  //   12-09a fin＝只有「今天」那一行才給（finNeed 的字，財商那一列 need() 讀它）：有 need() 的列寫「（還要：…）」，跟首頁清單同一句；過去的日子不給＝照舊
  function checkText(c, fin) {
    const sub = r => (r.subs || []).map(s => s.name + ' ' + s.n + '/' + s.goal + (s.full ? ' 🎉 全部學會了' : s.done ? ' ✓' : '')).join('、');
    const nd = r => (fin == null ? '' : need(Object.assign({ fin }, r)));
    const item = r => r.name + ' ' + (r.full ? '🎉 全部學會了' : r.done ? '✓' : r.key === 'r' && !r.n ? '未完成' : r.n + '/' + r.goal) + (nd(r) ? '（還要：' + nd(r) + '）' : !r.done && sub(r) ? '（' + sub(r) + '）' : '');
    const by = {}; c.rows.forEach(r => { by[r.key] = r; });
    const head = c.allDone ? '✓ 全部完成 ' + c.doneN + '/' + c.total : '完成 ' + c.doneN + '/' + c.total + ' 項';
    return head + '：' + ALL.filter(a => (c.off || []).indexOf(a[2]) < 0).map(a => by[a[0]] ? item(by[a[0]]) : a[1] + ' —').join('、') + (by.L ? '、' + item(by.L) : '') + (by.b ? '、' + item(by.b) : '') + (by.k ? '、' + item(by.k) : '');   // 英文聽力（12-06c）排在英文閱讀前面   // 英文閱讀（11/24 起）、財商（FIN_FROM 起）只在那天有這一列時才寫
  }
  // 12-07b「做完了還說沒做完」：有「其中」的列（英文、數學）總題數到了、子目標沒到 → 照舊不打勾（標準不放寬），畫面用這句寫出還差哪幾項。
  //   12-07d 起聽力題不算英文題數（hearX），這句只剩「非聽力的題夠了、子目標沒到」。回 '' ＝沒有沒到的子目標
  //   12-08b 財商那一列（k）：today() 放的 r.fin（finNeed：看完漫畫／測驗對 4 題）
  //   12-11b 地理、閱讀、歷史、聽力也寫（以前只有「0/1」）：只描述現有的完成標準，標準不變。地理、歷史照這一列的入口 r.href（today()：nextGeo／nextComic）寫是哪一組／哪一話，沒有就寫通用的
  const need = r => (!r || r.done ? '' : r.key === 'k' ? String(r.fin || '') : Array.isArray(r.subs) ? r.subs.filter(s => s && !s.done).map(s => s.name + ' ' + s.left + ' 題').join('、') : /^[ghrL]$/.test(r.key) ? needMore(r) : '');
  const READ_PASS = 70;   // ＝chinese/reading-core.js PASS：一篇「完成」＝題目都做、答對 ≥ 70%、問答題都有寫（kids_done.zh／cy 只記這種，readDays 只數第一次）
  function needMore(r) {
    const n = r.left, h = String(r.href || '');
    if (r.key === 'r') return `讀完 ${n} 篇沒完成過的閱讀文章或成語故事（題目對 ${READ_PASS / 10} 成以上、問答題都要寫才算）`;   // 不寫「答對 7 成」：家長頁「答對 N%」是正確率
    if (r.key === 'L') return `再聽 ${n} 題（答錯也算，同一題今天只算 1 次）`;
    if (r.key === 'h') {   // 一話＝看完漫畫、做完後面的測驗（comic.js epDone；那一話做過 2 次的不算）
      const m = /comics\/v(\d+)e(\d+)\.html/.exec(h), ep = m ? `第 ${m[1]} 冊第 ${m[2]} 話` : '';
      return n > 1 ? `再看完 ${n} 話漫畫，每話都做完後面的測驗${ep ? '（下一話：' + ep + '）' : ''}` : `看完${ep || ' 1 話'}漫畫，做完後面的測驗`;
    }
    // 地理一組＝一組練習或單元測驗 10 題做完（geo.js：開始時還沒過關、沒做過 2 次的組，做完就算，分數不限）
    const m = /[?&]u=(\w+)&tab=\w+&set=(?:p([1-3])|t)(?:&|$)/.exec(h), KC = G.KidsCompletion, u = m && ((KC && KC.GEO_UNITS) || []).find(x => x[0] === m[1]);
    const s = m ? `〈${u ? u[1] : m[1]}〉${m[2] ? '練習第 ' + m[2] + ' 組' : '單元測驗'}` : '';
    return n > 1 ? `再做完 ${n} 組地理（每組 10 題）${s ? '，下一組：' + s : ''}` : s ? `做完${s}（10 題）` : `做完 1 組地理練習或單元測驗（10 題，分數不限；挑還沒考到 ${GEO_PASS} 分、也還沒做過 2 次的組）`;
  }
  // 慶祝一天只跳一次（這台）：stored＝上次跳的那天
  const partyDue = (stored, day, allDone) => !!allDone && stored !== day;

  // 12-11b 今天那一行的地理、歷史入口（nx＝{g: 下一組, h: 下一話}，html() 給；跟 today() 同一個）→ need() 寫得出是哪一組／哪一話
  const nxOf = (c, nx) => { if (nx) c.rows.forEach(r => { if (nx[r.key]) r.href = nx[r.key]; }); return c; };
  // 畫面資料：rows 由新到舊，{day, n, ok, den, pct, subj:[{name,n,pct}], noted:[科名]} 或 {gap:1, from, to, pre}（pre＝上線日以前沒紀錄，不敢說沒練）
  function view(o) {
    const SM = SMx(), today = o.today, start = o.start || START, low = shift(today, 1 - SM.DD_DAYS), days = {}, ev = o.ev || {}, dayOf = o.dayOf || SM.ddDay;
    const sum = SM.ddSum(o.dd), reads = readDays(o.done, dayOf), hd = hearDays(o.log, dayOf), logs = (Array.isArray(o.log) ? o.log : []).filter(e => e && isFinite(+e.t));
    const logFrom = logs.length ? dayOf(Math.min.apply(null, logs.map(e => +e.t))) : today;   // 聽力題數只信 ke_log 從頭到尾都在的日子（最舊那天可能被壓縮掉一半 → 不列）
    Object.keys(sum).forEach(d => { if (d >= low && d <= today) days[d] = sum[d]; });
    const lg = {};
    (Array.isArray(o.log) ? o.log : []).forEach(e => { if (!e || !isFinite(+e.t)) return; const d = dayOf(+e.t); if (d < low || d > start || d > today) return; const g = lg[d] || (lg[d] = [0, 0]); g[0]++; if (e.ok) g[1]++; });
    Object.keys(lg).forEach(d => { const D = days[d] = days[d] || {}, cur = D.e || [0, 0]; if (d < start || lg[d][0] > cur[0]) D.e = lg[d]; });
    const seenDays = Object.keys(ev).filter(d => d >= low && d <= today && d <= start), all = Object.keys(days).concat(seenDays).sort();
    const rows = [];
    if (!all.length) return { rows };
    for (let d = today; d >= all[0]; d = shift(d, -1)) {
      const D = days[d] || {}, subj = [], noted = [], E = d <= start ? obj(ev[d]) : {};
      let n = 0, ok = 0, den = 0;
      SUBJ.forEach(s => {
        const c0 = D[s[1]] || [0, 0], mx = s[1] === 'm' && D[MX] ? D[MX] : [0, 0], c = [c0[0] + mx[0], c0[1] + mx[1]], op = s[1] === 'c' && D[OPEN] ? D[OPEN][0] : 0, t = c[0] + op;
        const jc = s[1] === 'c' && D[SUBK.jc] && !JHN[o.main] ? D[SUBK.jc][0] : 0;   // 國語裡的國中國文題（已算在國語）；國中主年級整列就叫國文，不再拆
        if (t > 0) { subj.push(Object.assign({ k: s[0], name: SNAME(s, o.main), n: t, pct: c[0] ? Math.round(c[1] / c[0] * 100) : null, bad: c[0] - c[1] }, jc ? { jc } : {})); n += t; ok += c[1]; den += c[0]; }
        else if (E[s[0]]) noted.push(SNAME(s, o.main));
      });
      const old = (D[OLDC] || [0])[0], prep = (D[PREP] || [0])[0];   // 2026-11-21 起：學過 2 次的舊題（不算進上面各科、不算清單）；prep＝其中先修題（已算在各科裡）
      if (n || noted.length || old) { rows.push(Object.assign({ day: d, n, ok, den, pct: den ? Math.round(ok / den * 100) : null, subj, noted, check: d >= start ? checkText(nxOf(checkDay(D, reads[d], goalOn(o.dg, d, o.main), d === today ? o.full : null, d, o.main, d > logFrom || d === today ? hd[d] || 0 : null, d === today ? hearX(o.log, o.agg, d, dayOf, o.learned) : null), d === today && o.nx), d === today ? finNeed(o.done, o.step) : null) : '' }, old ? { old } : {}, prep ? { prep } : {})); continue; }
      const pre = d < start ? 1 : 0, last = rows[rows.length - 1];
      if (last && last.gap && last.pre === pre) last.from = d; else rows.push({ gap: 1, from: d, to: d, pre });
    }
    return { rows };
  }
  function rowHtml(r, today) {
    if (r.gap) {
      const when = r.from === r.to ? fmtD(r.to) : fmtD(r.from) + '～' + fmtD(r.to);
      return `<div class="dl-gap">${when} ${r.pre ? '沒有紀錄' : r.from === today ? '今天還沒練習' : '沒有練習'}</div>`;
    }
    const items = r.subj.map(s => `<span>${s.name} ${s.n} 題${s.jc ? `（其中國文 ${s.jc} 題）` : ''}${s.pct == null ? '' : ` <small>${s.pct}%</small>`}</span>`).join(' ・ ');
    return `<div class="dl-day" data-day="${r.day}"><div class="dl-h"><b>${fmtW(r.day)}</b>${r.n ? `<span>共 ${r.n} 題</span>` : ''}${r.pct == null ? '' : `<span>答對 ${r.pct}%</span>`}</div>`
      + (items ? `<div class="dl-s">${items}</div>` : '')
      + (r.noted.length ? `<div class="dl-s dl-note">${r.noted.join('、')} 有練習（題數未記錄）</div>` : '')
      + (r.prep ? `<div class="dl-s dl-note dl-prep">其中 🚀 先修 ${r.prep} 題（加分，不算清單）</div>` : '')
      + (r.old ? `<div class="dl-s dl-note dl-old">另外重做了 ${r.old} 題 ⭐ 學會了的題（同一題答對 2 次；不算題數、不算清單）</div>` : '')
      + (r.check ? `<div class="dl-check${r.check.charAt(0) === '✓' ? ' ok' : ''}">今日清單：${r.check}</div>` : '') + '</div>';
  }
  // 沒有紀錄時的提示：已登入就別再叫他登入
  const noRec = what => { let inn = true; try { inn = !G.KidsAuth || G.KidsAuth.isLoggedIn(); } catch (e) { } return `${inn ? '孩子開始練習後' : '孩子登入後開始練習'}，${what}會出現在這裡。`; };
  // openMore＝使用者展開過（重畫時留著）。清單和題數收在 #dlBox：內容跟「完成了哪些學習和練習」（#parent/day）同一份
  function cardHtml(v, today, openMore, goal, main) {
    const cut = shift(today, 1 - SHOW), newest = r => r.gap ? r.to : r.day, recent = v.rows.filter(r => newest(r) >= cut), older = v.rows.filter(r => newest(r) < cut);
    const list = rs => rs.map(r => rowHtml(r, today)).join('');
    return `<section class="card" id="dailyCard"><h2>📅 每日學習紀錄</h2>`
      + (v.rows.length ? '<p><a class="btn" id="dlDay" href="#parent/day">⭐ 看某一天完成了哪些 ▶</a></p><details class="dg-how" id="dlBox"><summary>一次看很多天（題數和清單）</summary>' + list(recent) : `<p class="muted">還沒有紀錄。${noRec('每天各科的題數')}</p>`)
      + (older.length ? `<details id="dlMore"${openMore ? ' open' : ''}><summary>展開全部（最多保留 90 天）</summary>${list(older)}</details>` : '')
      + `${v.rows.length ? '<details class="dg-how"><summary>說明：題數怎麼算</summary>' : ''}<p class="muted dl-foot"${v.rows.length ? '' : ' hidden'}>英文可以回算到舊紀錄；其他科從 ${fmtD(START)} 開始統計，更早只看得出有沒有練習。遊戲裡的英文題算英文；閃卡不算題目${JHN[main] ? '' : '；國語「想一想」算題數、不算答對率'}。${fmtD(NEW_RULE)} 起，已經答對（做完）過 2 次的題、篇、話、組（英文按過「學會了」的項目也是）再做不算題數和清單（另外列「舊題」）；某一項全部學過 2 次＝那一項算達成。日期是台北時間。</p>${v.rows.length ? '</details></details>' : ''}`
      + (goal ? goalForm(goal, false, main, today) : '') + '</section>';
  }

  // ---------- 家長區「📊 這週報告」（2026-12-02）：由 view() 的 rows 現算最近 7 天和前 7 天，不新增存檔、不新增同步欄位 ----------
  // 有練習＝那天有算題數、重做舊題或（上線前）看得出有練；連續天數從今天往回數，今天還沒練就從昨天數
  // main＝主年級（12-04e）：國中主年級各科表只列這個年級做好的科、國語叫國文（onMain、SNAME）；沒給＝五六年級，不變
  function week(v, today, main) {
    const by = {}; v.rows.forEach(r => { if (!r.gap) by[r.day] = r; });
    const did = d => !!by[d] && (by[d].n > 0 || by[d].old > 0 || by[d].noted.length > 0);
    const sum = end => {
      const o = { days: 0, n: 0, bad: 0, prep: 0, subj: {} };
      for (let i = 0; i < 7; i++) {
        const d = shift(end, -i), r = by[d]; if (did(d)) o.days++; if (!r) continue; o.n += r.n; o.prep += r.prep || 0;
        r.subj.forEach(s => { const x = o.subj[s.k] || (o.subj[s.k] = { n: 0, bad: 0, jc: 0, days: 0 }); x.days++; x.n += s.n; x.bad += s.bad || 0; x.jc += s.jc || 0; o.bad += s.bad || 0; });
      }
      return o;
    };
    const cur = sum(today), prev = sum(shift(today, -7)), bars = [];
    for (let i = 6; i >= 0; i--) { const d = shift(today, -i); bars.push({ day: d, n: by[d] ? by[d].n : 0 }); }
    let streak = 0; for (let d = did(today) ? today : shift(today, -1); did(d); d = shift(d, -1)) streak++;
    const subj = SUBJ.filter(s => (cur.subj[s[0]] || prev.subj[s[0]]) && onMain(s[0], main)).map(s => Object.assign({ k: s[0], name: SNAME(s, main), n: (cur.subj[s[0]] || {}).n || 0, days: (cur.subj[s[0]] || {}).days || 0, bad: (cur.subj[s[0]] || {}).bad || 0, prevN: (prev.subj[s[0]] || {}).n || 0 }, (cur.subj[s[0]] || {}).jc ? { jc: cur.subj[s[0]].jc } : {}));
    return { from: shift(today, -6), to: today, bars, days: cur.days, prevDays: prev.days, streak, n: cur.n, prevN: prev.n, bad: cur.bad, prevBad: prev.bad, subj, prep: cur.prep, prevPrep: prev.prep, jh: !!JHN[main] };
  }
  // 英文「學會了」（ke_learned 的 at）：最近 7 天、前 7 天各幾個
  function learnedWeek(L, today, dayOf) {
    const o = { n: 0, prev: 0 }, a = shift(today, -6), b = shift(today, -13);
    Object.values(obj(L)).forEach(x => { const t = Date.parse(obj(x).at); if (!(t > 0)) return; const d = dayOf(t); if (d >= a && d <= today) o.n++; else if (d >= b && d < a) o.prev++; });
    return o;
  }
  const more = (a, b, u) => a > b ? `多 ${a - b} ${u}` : a < b ? `少 ${b - a} ${u}` : '一樣多';
  // prepName＝先修年級名（預設國一）：這兩週有先修題才多一列（已算在上面各科，只記題數不記對錯）
  // ex＝小助理算的 {科: {name, goals, mistakes}}（assistant-ui.js parentRows）：完成幾關、錯題本，跟這裡的天數併成一張表；這 7 天的題數在「這一週」那張，不重複列
  function weekHtml(w, lw, prepName, ex) {
    const mx = Math.max(1, ...w.bars.map(x => x.n)), wd = d => '日一二三四五六'[new Date(toMs(d)).getUTCDay()];
    if (!w.days && !w.prevDays) return `<p class="muted" id="wkEmpty">最近兩週還沒有紀錄。${noRec('每天做了幾題')}</p>`;
    const rows = SUBJ.map(s => [w.subj.find(x => x.k === s[0]), obj(obj(ex)[s[0]])]).filter(([a, b]) => a || b.goals || b.mistakes), c = v => (v == null ? '—' : v);
    return `<section class="card" id="wkReport"><h2>📈 跟前 7 天比</h2><p class="wk-line">${fmtD(w.from)}～${fmtD(w.to)} 這 7 天，練習了 <b>${w.days}</b> 天（再前 7 天是 ${w.prevDays} 天）。${w.streak ? `已經連續練習 <b>${w.streak}</b> 天。` : '這兩天還沒有練習。'}</p>`
      + `<p class="wk-line">一共做了 <b>${w.n}</b> 題，比再前 7 天${more(w.n, w.prevN, '題')}；答錯 <b>${w.bad}</b> 題（再前 7 天 ${w.prevBad} 題）。${lw ? `英文學會了 <b>${lw.n}</b> 個（再前 7 天 ${lw.prev} 個）。` : ''}</p>`
      + `<h3>每天做幾題</h3><div class="week" id="wkBars">${w.bars.map(x => `<div class="day"><div class="col"><i style="height:${x.n / mx * 100}%"></i></div><b>${x.n}</b><small>${fmtD(x.day)} ${wd(x.day)}</small></div>`).join('')}</div>`
      + `<h3>各科</h3>${rows.length ? `<div class="tblwrap"><table class="tbl wk-tb" id="wkSubj"><thead><tr><th>科目</th><th>練了幾天</th><th>答錯幾題</th><th>前 7 天做幾題</th><th>完成幾關</th><th>錯題本</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr><td>${a ? a.name : escP(b.name)}${a && a.jc ? `<br><small class="wk-jc">（其中國文 ${a.jc} 題）</small>` : ''}</td><td>${a ? a.days : 0}</td><td>${a ? a.bad : 0}</td><td>${a ? a.prevN : 0}</td><td>${c(b.goals)}</td><td>${c(b.mistakes)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">這兩週沒有各科題數。</p>'}`
      + (w.prep || w.prevPrep ? `<p id="wkPrep">🚀 ${prepName || '國一'}先修做了 <b>${w.prep}</b> 題（再前 7 天 ${w.prevPrep} 題）。已算在各科裡；是加分，不算清單。</p>` : '')
      + `<p class="muted">做對過 2 次的舊題，再做不算題數；${w.jh ? '' : '國語「想一想」算題數、不算答錯；'}閃卡不算題目。</p></section>`;
  }

  // main＝'J1'：國一主年級的表單（英文、數學叫國一；數學沒有子目標，乘法、異分母存 0；閱讀可以填 0＝不列）
  // day＝今天（YYMMDD）：12-07c 五年級 OPS_FROM 起數學那格改成「🧮 四則運算 5 題」（固定題數，跟清單 checkDay 同一條件）；
  //   乘法、異分母、數學總數藏起來、存的值照原樣送回 validGoal → dg 一個字都不變（不加欄位，12-08 以前的日子、舊版裝置照舊解讀）。不給 day＝舊呼叫照舊
  function goalForm(g, open, main, day) {
    const f = (id, name, v, unit, min, max) => `<label class="dg-f">${name}<input id="${id}" type="number" inputmode="numeric" min="${min}" max="${max}" value="${v}">${unit}</label>`, fg = g[11] == null ? FIN_GOAL : g[11], j1 = !!JHN[main], E = j1 ? JHN[main] + '英文' : '英文', M = j1 ? MNAME(main) : '數學';
    const noM = j1 && jhOff(main, day).indexOf('math') >= 0;   // 國二 M8_FROM 以前：表單、說明都不提數學（dgM 留隱藏值給 validGoal）
    const ops = !j1 && day >= OPS_FROM, opsN = g[1] > 0 ? OPS_N : 0;
    const lnSel = `<label class="dg-f">🎧 英文聽力<select id="dgL">${LN_SET.map(n => `<option value="${n}"${n === lnOf(g) ? ' selected' : ''}>${n}</option>`).join('')}</select>題</label>`;   // 12-07a 聽力每天幾題
    const hid = (id, v) => `<input id="${id}" type="hidden" value="${v}">`;   // 12-04e：國中主年級的歷史漫畫、地理、財商（只在五六年級島）同數學那格：隱藏、存的值照原樣送回 validGoal
    return `<details class="dg" id="dgBox"${open ? ' open' : ''}><summary>🎯 改每日目標（${j1 ? JHN[main] + '，' : ''}現在：${E} ${g[0]} 題（單字 ${g[9]}、句型 ${g[3]}、片語 ${g[4]}）${noM ? '' : ops ? `、🧮 四則運算 ${opsN} 題` : `、${M} ${g[1]} 題`}${j1 || ops ? '' : `（乘法 ${g[5]}、異分母加減 ${g[6]}）`}、閱讀 ${g[2]} 篇${j1 ? '' : `、歷史 ${g[7]} 話、地理 ${g[8]} 組`}、🎧 英文聽力 ${lnOf(g)} 題、英文閱讀 ${g[10]} 篇${j1 ? '' : `、財商 ${fg} 單元`}）</summary>`
      + `<div class="dg-row">${f('dgE', E, g[0], '題', 1, 999)}${f('dgW', '其中單字', g[9], '題', 0, 99)}${f('dgJ', '其中句型', g[3], '題', 0, 99)}${f('dgP', '其中片語', g[4], '題', 0, 99)}</div>`
      + `<div class="dg-row">${ops ? `<span class="dg-f" id="dgOps">🧮 四則運算 每天 ${opsN} 題（題數固定）</span>${hid('dgM', g[1]) + hid('dgU', g[5]) + hid('dgF', g[6])}` : (noM ? hid('dgM', g[1]) : f('dgM', M, g[1], '題', 1, 999)) + (j1 ? hid('dgU', 0) + hid('dgF', 0) : f('dgU', '其中乘法', g[5], '題', 0, 99) + f('dgF', '其中異分母加減', g[6], '題', 0, 99))}</div>`
      + `<div class="dg-row">${f('dgR', '閱讀', g[2], '篇', j1 ? 0 : 1, 20)}${j1 ? hid('dgH', g[7]) + hid('dgG', g[8]) : f('dgH', '歷史漫畫', g[7], '話', 0, 9) + f('dgG', '地理', g[8], '組', 0, 9)}${lnSel}${f('dgB', '英文閱讀', g[10], '篇', 0, 9)}${j1 ? hid('dgK', fg) : f('dgK', '財商', fg, '單元', 0, 9)}<button type="button" class="btn primary" id="dgSave">儲存</button></div>`
      + (j1 ? `<p class="muted dl-foot" id="dgJ1">主年級是${JHN[main]}：預設${JHN[main]}英文 20 題、${noM ? '' : M + ' 20 題、'}英文閱讀 1 篇，其他填 0＝不列（閱讀也可以填 0）。${noM ? '' : M + '每一題數學都算（沒有乘法、異分母的「其中」）。'}切到「🚀 先修」做的題是加分，不算清單。</p>` : '')
      + `<p class="muted" id="dgMsg" role="status">從今天起生效，以前的不會變。不想列的填 0，清單就不會出現（${j1 ? (noM ? '英文' : '英文、數學') : '英文、閱讀'}至少 1）。</p>`
      + `<details class="dg-how"><summary>說明：每一項怎麼算</summary><ul class="muted">`
      + ['「其中」的題也算進那一科的題數；填 0＝不特別要求。', '英文的單字＝單字卡、單字測驗、課本單字、字根、英檢單字、單字聽寫和方塊世界的單字題。',
        noM || ops ? '' : '數學有設「其中」時，清單只算乘法快算和異分母分數加減；別的數學題照樣練、照樣有紀錄，但不算清單。',
        ops ? '四則運算每天固定 5 題。' : '', '閱讀文章或成語故事，讀完一篇算 1 篇。', '英文聽力答錯也算，同一題一天只算 1 次；題數另外算，不算在英文裡。',
        '英文閱讀＝第一次讀完一篇，不算在英文題數裡。', j1 ? '' : '歷史＝看完一話漫畫、做完後面的測驗。', j1 ? '' : '地理＝做完一組練習或一次測驗。',
        j1 ? '' : `財商＝💰 小小巴菲特看完一個單元的漫畫並且測驗及格（5 題對 ${FIN_PASS} 題）。`, '假日和平日一樣；改了會同步到其他裝置。',
        `一開始的設定：${j1 ? '' : `英文 30 題（單字 20、句型 5、片語 5）${ops ? '' : '、數學 20 題（乘法 10、異分母加減 10）'}、閱讀 2 篇、歷史 1 話、地理 1 組、財商 1 單元、`}英文聽力 20 題、英文閱讀 1 篇。`].filter(Boolean).map(t => `<li>${t}</li>`).join('') + '</ul></details></details>';
  }
  // GOAL_DEF 的順序；「其中」加起來不能超過那一科
  const GOAL_IDS = ['dgE', 'dgM', 'dgR', 'dgJ', 'dgP', 'dgU', 'dgF', 'dgH', 'dgG', 'dgW', 'dgB', 'dgK', 'dgL'];
  function validGoal(a, main) {   // 13 欄（第 12 欄財商 0～9、第 13 欄聽力 10／20／30）；舊的 11、12 欄照收；國一主年級閱讀可以 0
    const g = a.map(x => Math.floor(+x)), inR = (v, lo, hi) => v >= lo && v <= hi;
    return (a.length === 11 || (a.length >= 12 && a.length <= 13 && inR(g[11], 0, 9) && (a.length === 12 || LN_SET.indexOf(g[12]) >= 0))) && inR(g[10], 0, 9) && inR(g[0], 1, 999) && inR(g[1], 1, 999) && inR(g[2], JHN[main] ? 0 : 1, 20) && [3, 4, 5, 6, 9].every(i => inR(g[i], 0, 99)) && inR(g[7], 0, 9) && inR(g[8], 0, 9) && g[9] + g[3] + g[4] <= g[0] && g[5] + g[6] <= g[1] ? g : null;
  }

  // 存不進去時講哪一格、為什麼：回 {id, text}；沒問題回 null（跟 validGoal 同一套規則，test/parent-goal-err.test.js 逐一對）
  function goalErr(a, main) {
    const g = a.map(x => Math.floor(+x)), j1 = !!JHN[main], bad = (i, n, lo, hi) => (g[i] >= lo && g[i] <= hi ? null : { id: GOAL_IDS[i], text: `「${n}」要填 ${lo}～${hi}` });
    const sum = (i, n, subs) => { const t = subs.reduce((x, y) => x + g[y[0]], 0); if (t <= g[i]) return null; const big = subs.slice().sort((x, y) => g[y[0]] - g[x[0]])[0];
      return { sum: true, id: GOAL_IDS[big[0]], text: `其中${subs.map(y => y[1] + ' ' + g[y[0]]).join('＋')}＝${t}，比${n} ${g[i]} 多。請把「其中」改小，或把${n}改大` }; };
    return bad(0, '英文', 1, 999) || bad(9, '其中單字', 0, 99) || bad(3, '其中句型', 0, 99) || bad(4, '其中片語', 0, 99) || bad(1, '數學', 1, 999) || bad(5, '其中乘法', 0, 99) || bad(6, '其中異分母加減', 0, 99) || bad(2, '閱讀', j1 ? 0 : 1, 20)
      || bad(7, '歷史漫畫', 0, 9) || bad(8, '地理', 0, 9) || bad(10, '英文閱讀', 0, 9) || (a.length > 11 ? bad(11, '財商', 0, 9) : null) || sum(0, '英文', [[9, '單字'], [3, '句型'], [4, '片語']]) || sum(1, '數學', [[5, '乘法'], [6, '異分母加減']]);
  }

  // ---------- 📖 練習範圍（家長要看「是不是一直在練同幾章」，Yoda 12-03）----------
  // 本機 kids_daily_range（不同步，主文件沒空間）：{ d:{YYMMDD:{科:{單元id:[題數, 有對錯的題數, 答對, [[開始ms, 結束ms, 題數]…]]}}}, u:{單元id: 名稱}, c:[上一題的單元id, ms] }
  //   只記單元 id、名稱（≤ 60 字，超過在字的邊界切、加…；12-04 前是硬切 30 字，會切出「…Rainy Da」）和數字，不記題目內容；留 60 天。同一章連續做（中間沒換章、間隔 ≤ 15 分）算同一段時間，給「點格子看時間」用。
  //   做過幾輪、鎖不鎖不在這裡算：讀 kids-lock.js 的 state()（同一份次數，不另存）。
  const RG_NAME = { jc: '國文' };
  const RG_KEEP = 60, RG_SHOW = 14, RG_GAP = 15 * 6e4, RG_REP_DAYS = 4, RG_REP_SHARE = 0.6, RG_REP_MIN = 20;   // 佔 ≥60% 要這科碰過 ≥2 章、≥20 題才算重複（只碰一章＝100%，做 1 題就被標）
  const rgCut = s => { s = String(s); if (s.length <= 60) return s; const t = s.slice(0, 60); return (/\s/.test(s[60]) ? t : t.replace(/\s+\S*$/, '')) + '…'; };
  // 熱度圖顯示：「八上 Unit 1 Sunny Days, Rainy Days」→「八上 U1 Sunny Days, Rainy Days」；舊紀錄存的是硬切 30 字的名稱 → 課名（kids-lock）以它開頭就用課名
  const rgShow = (n, t) => String(t && n && String(t).startsWith(n) ? t : n).replace(/\bUnit (\d+)\b/, 'U$1');
  const escP = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  // 國語閱讀、成語沒存篇名：寫第幾級第幾篇，不顯示 zh1-01 這種代碼
  const codeName = id => { const z = /^zh(\d)-(\d+)$/.exec(id), c = /^cy(\d+)$/.exec(id); return z ? `閱讀第 ${z[1]} 級第 ${+z[2]} 篇` : c ? `成語故事第 ${+c[1]} 篇` : id; };
  function rangeAdd(R, day, t, subj, unit, ok) {
    R = obj(R); const id = String(obj(unit).id || '').slice(0, 40);
    if (!id || !subj || !/^\d{6}$/.test(day) || !(t > 0)) return R;
    const d = R.d = obj(R.d), D = d[day] = obj(d[day]), S = D[subj] = obj(D[subj]); R.u = obj(R.u);
    const a = S[id] = Array.isArray(S[id]) && Array.isArray(S[id][3]) ? S[id] : [0, 0, 0, []], rs = a[3], last = rs[rs.length - 1], c = Array.isArray(R.c) ? R.c : [];
    a[0] = (+a[0] || 0) + 1; if (ok != null) { a[1] = (+a[1] || 0) + 1; if (ok) a[2] = (+a[2] || 0) + 1; }
    if (Array.isArray(last) && c[0] === id && t >= last[1] && t - last[1] <= RG_GAP) { last[1] = t; last[2] = (+last[2] || 0) + 1; } else rs.push([t, t, 1]);
    if (rs.length > 20) rs.splice(0, rs.length - 20);
    R.c = [id, t];
    if (unit.name) R.u[id] = rgCut(unit.name);
    const cut = shift(day, 1 - RG_KEEP), used = {};
    Object.keys(d).forEach(k => { if (!/^\d{6}$/.test(k) || k < cut) delete d[k]; else Object.keys(obj(d[k])).forEach(s => Object.keys(obj(d[k][s])).forEach(u => { used[u] = 1; })); });
    Object.keys(R.u).forEach(k => { if (!used[k]) delete R.u[k]; });
    return R;
  }
  // 最近 14 天：各科 → 各章（題數、答對率、練了幾天、占這科幾成、重複）；L.st(id)＝kids-lock 狀態（n、locked、book），L.path(冊 id)＝那一冊會鎖的章（照順序）→ 沒碰
  function rangeView(R, today, L) {
    L = L || {}; const dd = obj(obj(R).d), names = obj(obj(R).u), subs = {};
    for (let i = RG_SHOW - 1; i >= 0; i--) {
      const day = shift(today, -i), D = obj(dd[day]);
      Object.keys(D).forEach(sk0 => { const S = obj(D[sk0]); Object.keys(S).forEach(id => {
        const a = S[id], n = Array.isArray(a) ? Math.max(0, Math.floor(+a[0]) || 0) : 0; if (!n) return;
        let hid = false; try { hid = !!(L.hide && L.hide(id, sk0)); } catch (e) { } if (hid) return;   // 還沒開放的冊（例：國文七下）、別座島的章（12-04，rangeHtml 給）不列
        const sk = sk0 === 'chinese' && /^jc:/.test(id) ? 'jc' : sk0;   // 國中國文（記在國語）另成一組
        const s = subs[sk] || (subs[sk] = { k: sk, name: NAME[sk] || RG_NAME[sk] || sk, n: 0, units: {} });
        let u = s.units[id];
        if (!u) { let st = null; try { st = L.st ? L.st(id) : null; } catch (e) { } u = s.units[id] = { id, name: rgShow((names[id] !== id && names[id]) || (st && st.title) || codeName(id), st && st.title), n: 0, g: 0, ok: 0, last: 0, cells: {}, lock: st && st.book && st.book.id ? st : null }; }
        const rs = (Array.isArray(a[3]) ? a[3] : []).filter(r => Array.isArray(r) && r[0] > 0), g = Math.max(0, +a[1] || 0), k = Math.max(0, Math.min(g, +a[2] || 0));
        u.n += n; u.g += g; u.ok += k; s.n += n; rs.forEach(r => { if (+r[1] > u.last) u.last = +r[1]; });
        u.cells[day] = { n, g, ok: k, rs };
      }); });
    }
    return SUBJ.flatMap(x => (x[0] === 'chinese' ? ['chinese', 'jc'] : [x[0]])).concat(Object.keys(subs).filter(k => !NAME[k] && !RG_NAME[k]).sort()).filter(k => subs[k]).map(k => {
      const s = subs[k], us = Object.values(s.units);
      us.forEach(u => { u.days = Object.keys(u.cells).length; u.share = u.n / s.n; u.pct = u.g ? Math.round(u.ok / u.g * 100) : null; u.rep = u.days >= RG_REP_DAYS || (us.length >= 2 && s.n >= RG_REP_MIN && u.share >= RG_REP_SHARE); });
      us.sort((a, b) => b.days - a.days || b.n - a.n || (a.id < b.id ? -1 : 1));
      const cur = us.filter(u => u.lock).sort((a, b) => b.last - a.last)[0], book = cur ? cur.lock.book : null;
      let items = null; try { items = book && L.path ? L.path(book.id) : null; } catch (e) { }
      const none = items ? items.map((x, i) => ({ key: x.key, title: x.title, i })).filter(x => !s.units[x.key]) : null;
      const books = []; us.forEach(u => { const b = u.lock && u.lock.book; if (b && b.total && !books.some(x => x.id === b.id)) books.push(b); });
      return { k, name: s.name, n: s.n, units: us, none, book, books };
    });
  }
  // 連在一起的沒碰章節縮成「A」～「C」
  function rangeRuns(xs) {
    const out = []; let r = [];
    xs.concat([null]).forEach(x => { if (x && r.length && x.i === r[r.length - 1].i + 1) { r.push(x); return; } if (r.length) out.push(r.length >= 3 ? `「${r[0].title}」～「${r[r.length - 1].title}」` : r.map(y => `「${y.title}」`).join('、')); r = x ? [x] : []; });
    return out.length > 3 ? out.slice(0, 3).join('、') + ` 等 ${xs.length} 章` : out.join('、');
  }
  // 一科一句白話：「數學這兩週 70% 在練「1-2」，「1-4」～「1-6」沒碰。」
  function rangeLine(s) {
    const top = s.units.slice().sort((a, b) => b.n - a.n)[0]; if (!top) return '';
    return (s.units.length === 1 ? `${s.name}這兩週都在練「${top.name}」` : `${s.name}這兩週 ${Math.round(top.share * 100)}% 在練「${top.name}」`) + (s.none && s.none.length ? `，${rangeRuns(s.none)}沒碰` : '') + '。';
  }
  const RG_LV = [[1, '#ffe0c7', '#7a3a0c', '1–2'], [3, '#ffb37d', '#5a2a08', '3–5'], [6, '#ff8a3d', '#3b1a04', '6–10'], [11, '#b8500a', '#fff', '11+']];
  const RG_PAL = ['#ff8a3d', '#3d7bd9', '#2fb36d', '#9b59e0', '#d9a400', '#e5484d', '#14a3b0', '#8a6d5a'];
  const rgLv = n => RG_LV.filter(x => n >= x[0]).pop();
  const hmT = t => { const d = new Date(+t + 8 * 36e5); return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0'); };
  const RG_CSS = '#rgCard .rg-lg{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font-size:.85rem;color:var(--muted);margin:6px 0 10px}#rgCard .rg-lg i{display:inline-block;width:18px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:3px}#rgCard .rg-lg i.e{border:1px dashed var(--line,#c9b48e)}'
    + '#rgCard .rg-sum{margin:6px 0 10px;padding-left:1.2em}#rgCard .rg-sum li{margin:2px 0}#rgCard .rg-s{border-top:2px solid var(--line);padding:4px 0}#rgCard .rg-s>summary{cursor:pointer;font-size:1.08rem;min-height:44px;display:flex;align-items:center;gap:4px 10px;flex-wrap:wrap}#rgCard .rg-s>summary small{color:var(--muted)}#rgCard .rg-s>summary::before{content:"▸"}#rgCard .rg-s[open]>summary::before{content:"▾"}'
    + '#rgCard .rg-share{display:flex;height:22px;border-radius:8px;overflow:hidden;border:1px solid var(--line);margin:6px 0 2px}#rgCard .rg-share i{display:block;height:100%;min-width:2px}#rgCard .rg-sl{display:flex;flex-wrap:wrap;gap:2px 12px;font-size:.82rem;margin:2px 0 8px;padding:0;list-style:none}#rgCard .rg-sl b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px}'
    + '#rgCard .rg-hw{direction:rtl;overflow-x:auto;margin:4px 0;-webkit-overflow-scrolling:touch}#rgCard .rg-hm{direction:ltr;border-collapse:separate;border-spacing:2px;table-layout:fixed;width:100%;min-width:560px}#rgCard .rg-hm th,#rgCard .rg-hm td{padding:0;text-align:center;font-weight:400}#rgCard .rg-hm thead th{font-size:.72rem;color:var(--muted);line-height:1.15;padding-bottom:2px}'
    + '#rgCard .rg-hm .rg-u{position:sticky;left:0;z-index:1;background:var(--card);width:9.5em;text-align:left;font-size:.82rem;font-weight:700;line-height:1.25;padding:2px 6px 2px 0;overflow-wrap:break-word}#rgCard .rg-hm .rg-u small{display:block;font-weight:400;color:var(--muted);font-size:.7rem}'
    + '#rgCard .rg-c{display:block;width:100%;height:32px;border:0;border-radius:6px;font:inherit;font-size:.74rem;font-weight:800;padding:0;cursor:pointer}#rgCard .rg-c.on{outline:3px solid var(--ink);outline-offset:-3px}#rgCard .rg-e{display:block;height:32px;border-radius:6px;border:1px dashed var(--line,#e8d7b6)}'
    + '#rgCard .rg-rep{color:var(--pri-soft-ink,#b8500a)}#rgCard .rg-mk{font-family:ui-monospace,Consolas,monospace;font-size:.78rem;color:var(--ok-ink,#145c38);white-space:nowrap;font-weight:800}#rgCard .rg-none{color:var(--muted);font-size:.88rem;margin:6px 0}#rgCard .rg-tip{font-size:.9rem;margin:4px 0;min-height:1.3em;font-weight:700}'
    + '#rgCard .rg-lk{margin:6px 0;font-size:.9rem}#rgCard .rg-lk .btn,#rgCard .rg-bk .btn{min-height:40px;padding:4px 12px;font-size:.88rem}#rgCard .rg-bk{margin:8px 0;max-width:520px}#rgCard .rg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}';
  // 家長頁卡片：一科一組（可收合）＝一句話＋各章占比長條＋熱度圖（列＝章、欄＝14 天）＋沒碰＋這冊解鎖進度；每天的文字明細收在最後
  function rangeCard(v, today, L) {
    L = L || {}; const days = [], from = shift(today, 1 - RG_SHOW), wd = d => '日一二三四五六'[new Date(toMs(d)).getUTCDay()];
    for (let i = RG_SHOW - 1; i >= 0; i--) days.push(shift(today, -i));
    // L.isls＝島的切換鈕（12-04；[{id, name, on}]，id ''＝全部）：家長預設看孩子目前那座島，可以切別座島或全部
    const isls = (L.isls || []).length > 1 ? `<div class="row wrap" id="rgIsl" role="group" aria-label="看哪一座島">${L.isls.map(x => `<button type="button" class="btn${x.on ? ' primary' : ''}" data-rg-isl="${escP(x.id)}" aria-pressed="${!!x.on}">${escP(x.name)}</button>`).join('')}</div>` : '';
    const head = `<section class="card" id="rgCard"><style>${RG_CSS}</style><h2>📖 各科練習範圍（最近 14 天）</h2>${isls}<p class="muted" id="rgLocal">📱 紀錄在孩子這台：哪一章、幾點練的，換一台看不到（題數、清單、錯題會自動同步）。一格＝那天那一章做了幾題，顏色越深做越多；點格子看答對率和時間。</p>`;
    if (!v.length) return head + `<p class="muted" id="rgEmpty">${fmtD(from)}～${fmtD(today)} 還沒有分章節的紀錄。${noRec('每天練了哪幾章')}</p></section>`;
    const mk = n => (n >= 2 ? '✓✓' : n === 1 ? '✓·' : '··');
    const cell = (s, u, d) => { const c = u.cells[d]; if (!c) return `<td><span class="rg-e" role="img" aria-label="${fmtW(d)} ${escP(u.name)}：沒練"></span></td>`;
      const lv = rgLv(c.n), pct = c.g ? Math.round(c.ok / c.g * 100) : null, tm = c.rs.map(r => hmT(r[0]) + (r[1] - r[0] >= 6e4 ? '–' + hmT(r[1]) : '')).join('、');
      return `<td><button type="button" class="rg-c" style="background:${lv[1]};color:${lv[2]}" aria-label="${fmtW(d)} ${escP(s.name)}「${escP(u.name)}」：${c.n} 題${pct == null ? '' : `、答對 ${pct}%`}${tm ? `、${tm}` : ''}">${c.n}</button></td>`; };
    const row = (s, u) => `<tr><th scope="row" class="rg-u" title="${escP(u.name)}">${u.rep ? '<span class="rg-rep" title="重複">⚠</span> ' : ''}${escP(u.name)}${u.lock ? ` <span class="rg-mk" title="這一輪練了 ${u.lock.n} 次${u.lock.locked ? '，鎖住了' : ''}">${mk(u.lock.n)}${u.lock.locked ? '🔒' : ''}</span>` : ''}<small>${u.rep ? '重複・' : ''}練 ${u.days} 天・${u.n} 題${u.pct == null ? '' : `・答對 ${u.pct}%`}</small></th>${days.map(d => cell(s, u, d)).join('')}</tr>`;
    const share = s => { const us = s.units.slice().sort((a, b) => b.n - a.n); return `<p class="rg-none">各章占練習題數的比例（不是分數）：</p><div class="rg-share" role="img" aria-label="${escP(s.name)}各章占這兩週題數：${us.map(u => `${escP(u.name)} ${Math.round(u.share * 100)}%`).join('、')}">${us.map((u, i) => `<i style="flex:${u.n};background:${RG_PAL[i % RG_PAL.length]}"></i>`).join('')}</div><ul class="rg-sl" aria-hidden="true">${us.map((u, i) => `<li><b style="background:${RG_PAL[i % RG_PAL.length]}"></b>${escP(u.name)} 占 ${Math.round(u.share * 100)}%</li>`).join('')}</ul>`; };
    const locks = s => { const lk = s.units.filter(u => u.lock && u.lock.locked); return lk.length ? `<p class="rg-lk">${lk.map(u => `🔒 ${escP(u.name)} <button type="button" class="btn" data-kl-unlock="${escP(u.id)}">🔓 解鎖（再 2 次）</button>`).join(' ')}</p>` : ''; };
    const redo = b => `<button type="button" class="btn" data-kl-restart="${escP(b.id)}">🔄 這冊重來</button>`;
    const book = b => `<div class="rg-bk">${L.bar ? L.bar(b) : `<p>這冊解鎖進度：${b.done}/${b.total} 章練滿</p>`}${L.redo ? L.redo(redo(b)) : redo(b)}</div>`;
    return head
      + `<ul class="rg-sum" id="rgSum">${v.map(s => `<li>${escP(rangeLine(s))}</li>`).join('')}</ul>`
      + `<div class="rg-lg" id="rgLegend"><span>題數</span>${RG_LV.map(x => `<span><i style="background:${x[1]}"></i>${x[3]}</span>`).join('')}<span><i class="e"></i>沒練</span><span>⚠ 重複＝這兩週練了 4 天以上，或占這科 6 成以上的題</span><span>✓✓ ✓· ··＝這一輪練了幾次，滿 2 次 🔒</span></div>`
      + v.map(s => `<details class="rg-s" data-subj="${escP(s.k)}"><summary><b>${escP(s.name)}</b><small>${s.n} 題・${s.units.length} 章</small></summary>`
        + share(s)
        + `<div class="rg-hw"><table class="rg-hm"><caption class="rg-sr">${escP(s.name)}：最近 14 天每天各章做了幾題</caption><thead><tr><th scope="col" class="rg-u">章節</th>${days.map(d => `<th scope="col" title="${fmtW(d)}">${+d.slice(4)}<br><small>${wd(d)}</small></th>`).join('')}</tr></thead><tbody>${s.units.map(u => row(s, u)).join('')}</tbody></table></div>`
        + `<p class="rg-tip" aria-live="polite">點格子看那天的題數、答對率、時間。</p>`
        + (s.none && s.none.length ? `<p class="rg-none">沒碰（${escP((s.book && s.book.name) || '這冊')}）：${s.none.map(x => escP(x.title)).join('、')}</p>` : '')
        + locks(s) + s.books.map(book).join('') + '</details>').join('')
      + `<details class="rg-days" id="rgDays"><summary>看每天的文字明細</summary>${days.slice().reverse().map(d => { const xs = v.map(s => ({ s, us: s.units.filter(u => u.cells[d]) })).filter(x => x.us.length); return xs.length ? `<div class="dl-day"><div class="dl-h"><b>${fmtW(d)}</b></div>${xs.map(x => `<div class="dl-s">${escP(x.s.name)}：${x.us.map(u => `${escP(u.name)} ${u.cells[d].n} 題${u.cells[d].g ? `（答對 ${Math.round(u.cells[d].ok / u.cells[d].g * 100)}%）` : ''}`).join('、')}</div>`).join('')}</div>` : ''; }).join('')}</details>`
      + '<p class="muted">只記章節名稱和題數，不記題目內容；留 60 天。✓✓／🔒 跟「🔧 年級與範圍」是同一份紀錄（會同步）。</p></section>';
  }

  // ---------- 12-10a 家長頁「🗓️ 這一週」＋卡關偵測（孩子端不顯示）：只用既有紀錄現算（12-11a 起多讀同步欄位 du＋錯題的 b，見 syncmerge.js 檔頭） ----------
  //   起因：「做完卻說沒做完」一週三次（英文、地理、財商），都是孩子抱怨後家長才知道 → 家長頁主動抓三種：
  //   ① 同一單元連 3 天以上、清單那一列都沒打勾（地理、歷史、財商：清單會連到某一組／話／單元的列；12-11a 起本機 kids_daily_range＋同步的 du＝每台練的都算，地理追到組）
  //   ② 那天那科有作答、那一列沒打勾、「還要：…」（need）連 2 天一字不差
  //   ①② 12-10f：只算「現在還卡著」＝連續那一段的最後一天是昨天，或前天（昨天這科沒練＝容許跳一天）；今天還沒過完不算；句子帶日期
  //   ③ 錯題本裡同一題「這次回錯題本之後」答錯 ≥ 3 次（w − b，跟著同步；b＝畢業後又答錯那一刻的 w，12-11a 起才有，之前回來的題沒有 b＝照舊算 w）、還沒畢業，而且最近 14 天內還錯過
  const STUCK_N = 3, NEED_N = 2, MK_W = 3, WK_BACK = 14;
  const ROWC = { e: 'e', m: 'm', r: 'c', h: 'h', g: 'g', k: 'i' };   // 清單哪一列看哪個 dd 代碼判「那天這科有作答」
  // 12-11c 財商「還要」逐日紀錄：R＝kids_daily_range（本機、不同步），R.f＝{YYMMDD: 那天最後一次算出的「還要」}；只留 WK_BACK 天，舊的、壞的刪掉
  function finLogAdd(R, day, text) {
    R = obj(R); if (!/^\d{6}$/.test(day)) return R;
    const f = R.f = Object.assign({}, obj(R.f)), cut = shift(day, 1 - WK_BACK); f[day] = String(text || '');
    Object.keys(f).forEach(k => { if (!/^\d{6}$/.test(k) || k < cut || typeof f[k] !== 'string') delete f[k]; });
    return R;
  }
  // 每一天的清單判定（同 view() 那一行的 checkDay）：[{day, D, c}]，今天往回 n 天
  //   財商那一列的「還要」：有逐日紀錄（o.range.f，12-11c）的日子用那天記下的；沒紀錄的舊日子照舊用現在的 kids_fin_step 推（o.finNeed）
  function dayChecks(o, n) {
    const SM = SMx(), today = o.today, dayOf = o.dayOf || SM.ddDay, sum = SM.ddSum(o.dd), reads = readDays(o.done, dayOf), hd = hearDays(o.log, dayOf), fl = obj(obj(o.range).f);
    const logs = (Array.isArray(o.log) ? o.log : []).filter(e => e && isFinite(+e.t)), logFrom = logs.length ? dayOf(Math.min.apply(null, logs.map(e => +e.t))) : today, out = [];
    for (let i = 0; i < n; i++) {
      const d = shift(today, -i), D = obj(sum[d]);
      const c = checkDay(D, reads[d], goalOn(o.dg, d, o.main), d === today ? o.full : null, d, o.main, d > logFrom || d === today ? hd[d] || 0 : null, d === today ? hearX(o.log, o.agg, d, dayOf, o.learned) : null);
      c.rows.forEach(r => { const f = typeof fl[d] === 'string' ? fl[d] : o.finNeed; if (r.key === 'k' && f) r.fin = f; });
      out.push({ day: d, D, c });
    }
    return out;
  }
  const duToksOf = (du, day) => { const SM = SMx(); return SM && SM.duToks ? SM.duToks(du, day) : []; };
  // 12-11a du 的一格（syncmerge.js DU_TOK）：地理＝'geo:<單元>.<組>'（題目 id 'm2-p13'→第 2 組 p2、'm2-t03'→單元測驗 t；unit.q＝題目 id）、歷史＝話 id、財商＝'fin:<單元>'；其他科不記
  function duTok(subj, unit) {
    const id = String(obj(unit).id || '');
    if (subj === 'geo') { const m = /^([mtw]\d)-(p|t)(\d\d)$/.exec(String(obj(unit).q || '')); return m ? 'geo:' + m[1] + '.' + (m[2] === 't' ? 't' : 'p' + (Math.floor((+m[3] - 1) / 10) + 1)) : ''; }
    return subj === 'history' || subj === 'finance' ? id : '';
  }
  const did = x => Object.keys(x.D).some(k => (x.D[k] || [0])[0] > 0);   // 那天有練（含重做舊題 r）
  // 錯題本裡同一題錯 ≥ 3 次、還沒畢業、最近一次答錯（t）在 since 那天以後：[{sk, unit, n}]（mk＝kids_mistakes、keMk＝ke_mistakes；unitOf＝kids-mistakes.js _core.unitOf；since 沒給＝不看 t）
  function mkStuck(mk, keMk, unitOf, since, dayOf) {
    const out = {}, add = (sk, u) => { const k = sk + '|' + u; (out[k] = out[k] || { sk, unit: u, n: 0 }).n++; };
    const hit = e => !e.d && (+e.w || 0) - (+e.b > 0 && +e.b < +e.w ? +e.b : 0) >= MK_W && (!since || (isFinite(+e.t) && +e.t > 0 && (dayOf || SMx().ddDay)(+e.t) >= since));
    Object.keys(obj(mk)).forEach(sk => Object.keys(obj(mk[sk])).forEach(id => { const e = obj(mk[sk][id]); if (hit(e)) { let u = ''; try { u = unitOf ? unitOf(sk, id, e.p) || '' : ''; } catch (x) { } add(sk, u); } }));
    Object.values(obj(keMk)).forEach(e => { if (hit(obj(e))) add('english', ''); });
    return Object.values(out).sort((a, b) => b.n - a.n || (a.sk + a.unit < b.sk + b.unit ? -1 : 1));
  }
  // 卡關清單：o＝{days: dayChecks（今天在前，≥ 7 天）, range: kids_daily_range, du: 同步的 du（＝kids_daily_range.s）, mk, keMk, unitOf, name(科, 單元id)→名稱, today}
  function stuckOf(o) {
    const days = o.days || [], rg = obj(obj(o.range).d), nm = o.name || ((sk, id) => id), out = [], seen = {};
    const SN = { e: '英文', m: '數學', k: '財商' }, ACT = { g: '地理', h: '歷史', k: '財商' };
    // 從哪一天往回數：昨天；昨天這科沒練（none(昨天)）就從前天（容許跳一天）。今天還沒過完不算
    const from = none => (days[1] && none(days[1]) ? 2 : 1), span = (a, b) => `${fmtD(days[b].day)}～${fmtD(days[a].day)}`;
    // ② 「還要」連 2 天一樣
    ['e', 'm', 'k'].forEach(key => {
      const act = x => (x.D[ROWC[key]] || [0])[0] > 0, nd = x => { const r = x.c.rows.find(y => y.key === key); return r && !r.done && act(x) ? need(r) : ''; };
      const i = from(x => !act(x)), t = days[i] ? nd(days[i]) : '';
      let n = 0; while (t && days[i + n] && nd(days[i + n]) === t) n++;
      if (n < NEED_N) return;
      seen[key] = 1;
      const nmk = key === 'e' ? (days[0] && days[0].c.rows.find(y => y.key === 'e') || {}).name || '英文' : SN[key];
      out.push({ kind: 'need', key, n, need: t, from: days[i + n - 1].day, to: days[i].day, text: `${nmk}連續 ${n} 天（${span(i, i + n - 1)}）有作答，但清單那一列沒打勾，每天都還要：${t}。`,
        act: key === 'k' ? '建議：陪他打開那個財商單元，確認漫畫最後一格有按「看完了 ✓」、測驗 5 題對 ' + FIN_PASS + ' 題，兩樣都做到才算 1 單元。' : `建議：跟他說「其中」的${t.replace(/ \d+ 題/g, '')}也要做到才會打勾（總題數夠了不一定算完成）；或到「🎯 每日目標」調整「其中」的題數。` });
    });
    // ① 同一單元連 3 天以上、那一列都沒打勾
    //   12-11a：每天練了哪些單元＝這台的 kids_daily_range ∪ 同步來的 du（別台練的也算）；地理再追到組（du 才有組：第 1～3 組練習、單元測驗）
    const DUK = { geo: /^geo:([mtw]\d)\.(p[123]|t)$/, history: /^(v\d+e\d+)$/, finance: /^(fin:f\d+u\d+)$/ };
    const duOf = (day, sk) => { const S = {}; (o.du ? duToksOf(o.du, day) : []).forEach(t => { const m = DUK[sk].exec(t); if (m) (S[sk === 'geo' ? 'geo:' + m[1] : m[1]] = S[sk === 'geo' ? 'geo:' + m[1] : m[1]] || []).push(m[2] || ''); }); return S; };
    [['g', 'geo'], ['h', 'history'], ['k', 'finance']].forEach(([key, sk]) => {
      if (seen[key]) return;
      // 那天這科練過的單元：本機題數多的在前，別台才有的接在後面（照 id）
      const usOf = x => { const S = obj(obj(rg[x.day])[sk]), D = duOf(x.day, sk), us = Object.keys(S).filter(id => Array.isArray(S[id]) && +S[id][0] > 0).sort((a, b) => S[b][0] - S[a][0] || (a < b ? -1 : 1));
        return us.concat(Object.keys(D).filter(id => us.indexOf(id) < 0).sort()); };
      const i0 = from(x => !usOf(x).length), lim = Math.min(days.length, WK_BACK);
      // 從 i0 那天練過的每個單元往回數，取連最多天的（一樣多取前面的）
      let u = null, n = 0;
      (days[i0] ? usOf(days[i0]) : []).forEach(c => {
        let k = 0; for (let i = i0; i < lim; i++) { const x = days[i], r = x.c.rows.find(y => y.key === key); if (!r || r.done || usOf(x).indexOf(c) < 0) break; k++; }
        if (k > n) { u = c; n = k; }
      });
      if (n < STUCK_N) return;
      // 地理：這幾天都練到的組（每天都有 du 紀錄、交集不空才寫）
      let set = null;
      if (sk === 'geo') for (let i = i0; i < i0 + n; i++) { const s = duOf(days[i].day, sk)[u] || []; set = set == null ? s : set.filter(v => s.indexOf(v) >= 0); if (!set.length) break; }
      const sn = set && set.length ? set.slice().sort().map(v => (v === 't' ? '單元測驗' : `第 ${v.slice(1)} 組`)).join('、') : '';
      const un = nm(sk, u);
      out.push({ kind: 'same', key, sk, unit: u, set: sn, n, from: days[i0 + n - 1].day, to: days[i0].day, text: `${ACT[key]}〈${un}〉連續 ${n} 天（${span(i0, i0 + n - 1)}）都在同一個${key === 'h' ? '話' : '單元'}${sn ? `（每天都練了${sn}）` : ''}，清單那一列都沒打勾，可能卡住了。`,
        act: `建議：陪他看一次〈${un}〉${sn ? sn : ''}的重點、一起做一題；或到「🎯 每日目標」把${ACT[key]}先填 0（清單先跳過），過幾天再改回來。` });
    });
    // ③ 錯題本同一題錯 3 次以上
    mkStuck(o.mk, o.keMk, o.unitOf, shift(o.today, 1 - WK_BACK), o.dayOf).forEach(x => {
      const sn = NAME[x.sk] || (x.sk === 'gept' ? '全民英檢' : x.sk), un = x.unit ? nm(x.sk, x.unit) : '';
      out.push({ kind: 'mk', sk: x.sk, unit: x.unit, n: x.n, text: `${sn}${un ? '〈' + un + '〉' : ''}錯題本有 ${x.n} 題，同一題回到錯題本之後又錯了 ${MK_W} 次以上、最近 ${WK_BACK} 天內還錯過、還沒畢業（連對 3 次才畢業）。`, act: '建議：陪他看一次這幾題的解說，再到 📕 錯題本重做。' });
    });
    return out;
  }
  // 這一週（今天往回 7 天）：每天清單（7 格）、各科題數＋答對率、卡關、錯最多的 3 個單元（kids_daily_range 的有對錯題）
  function weekBoard(o) {
    const days = dayChecks(o, Math.max(7, WK_BACK)), wk = days.slice(0, 7), end = view(o).rows.pop(), first = end ? end.day : o.today, rg = obj(obj(o.range).d), nm = o.name || ((sk, id) => id);
    const cells = wk.slice().reverse().map(x => ({ day: x.day, total: x.c.total, doneN: x.c.doneN, st: x.day < first ? 'pre' : !x.c.total ? 'none' : x.c.allDone ? 'ok' : x.day === o.today ? 'today' : did(x) ? 'miss' : 'off' }));
    const acc = {}; wk.forEach(x => SUBJ.forEach(s => {
      const c = x.D[s[1]] || [0, 0], mx = s[1] === 'm' && x.D[MX] ? x.D[MX] : [0, 0], op = s[1] === 'c' && x.D[OPEN] ? x.D[OPEN][0] : 0, a = acc[s[0]] || (acc[s[0]] = { n: 0, den: 0, ok: 0 });
      a.n += c[0] + mx[0] + op; a.den += c[0] + mx[0]; a.ok += c[1] + mx[1];
    }));
    const subj = SUBJ.filter(s => acc[s[0]].n > 0 && onMain(s[0], o.main)).map(s => ({ k: s[0], name: SNAME(s, o.main), n: acc[s[0]].n, pct: acc[s[0]].den ? Math.round(acc[s[0]].ok / acc[s[0]].den * 100) : null }));
    const per = {};
    wk.forEach(x => { const D = obj(rg[x.day]); Object.keys(D).forEach(sk => Object.keys(obj(D[sk])).forEach(id => {
      const a = D[sk][id]; if (!Array.isArray(a)) return;
      const p = per[sk + '|' + id] || (per[sk + '|' + id] = { sk, id, n: 0, g: 0, ok: 0 }); p.n += +a[0] || 0; p.g += +a[1] || 0; p.ok += Math.min(+a[1] || 0, +a[2] || 0);
    })); });
    const top = Object.values(per).map(p => Object.assign(p, { bad: p.g - p.ok })).filter(p => p.bad > 0).sort((a, b) => b.bad - a.bad || b.g - a.g || (a.id < b.id ? -1 : 1)).slice(0, 3)
      .map(p => ({ sk: p.sk, id: p.id, name: nm(p.sk, p.id), subj: NAME[p.sk] || p.sk, href: o.href ? o.href(p.id) : '', bad: p.bad, g: p.g, pct: Math.round(p.ok / p.g * 100) }));
    return { from: shift(o.today, -6), to: o.today, cells, okDays: cells.filter(c => c.st === 'ok').length, subj, stuck: stuckOf(Object.assign({}, o, { days })), top };
  }
  const WK_CSS = '#wkCard .wk7{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:6px 0}#wkCard .wk7 div{border:1px solid var(--line);border-radius:8px;text-align:center;padding:4px 0;font-size:.78rem;line-height:1.3;min-width:0}'
    + '#wkCard .wk7 b{display:block;font-size:1.15rem}#wkCard .wk7 .ok{background:var(--ok-bg,#e6f7ec);border-color:var(--ok,#2fb36d)}#wkCard .wk7 .miss{background:var(--pri-soft,#fff1e6);border-color:var(--pri,#ff8a3d)}#wkCard .wk7 .today{border-style:dashed}#wkCard .wk-st{margin:6px 0;padding-left:1.2em}#wkCard .wk-st li{margin:6px 0;line-height:1.5}'
    + '#wkCard .wk-st small{display:block;color:var(--muted)}#wkCard h3{margin:12px 0 4px}#wkCard .tbl td,#wkCard .tbl th,.wk-tb td,.wk-tb th{white-space:normal}.wk-tb td:first-child,.wk-tb th:first-child{white-space:nowrap}#wkCard .wk7 .miss b{font-size:.8rem;line-height:1.75rem;white-space:nowrap}#wkTop li{margin:6px 0}';
  const WK_MARK = { ok: ['✓', '完成'], miss: ['一部分', '做了一部分'], today: ['…', '今天還在做'], off: ['·', '沒練習'], none: ['—', '沒有清單'], pre: ['', '還沒開始用'] };   // pre＝第一筆紀錄以前：格子留空，不說「沒練習」
  // 打開只放三塊：每天做完沒、各科題數與答對率、最弱的 3 個單元；卡住了才多一塊（app.js pgStatus 靠 <ul id="wkStuck"> 決定要不要亮提醒點）
  function weekBoardHtml(b) {
    const wd = d => '日一二三四五六'[new Date(toMs(d)).getUTCDay()], go = t => (t.href ? `<br><a class="btn" href="${escP(t.href)}">〈${escP(t.name)}〉 ▶</a>` : `〈${escP(t.name)}〉<small class="muted">（從${escP(t.subj)}科頁進去找）</small>`);
    return `<section class="card" id="wkCard"><style>${WK_CSS}</style><h2>🗓️ 這一週（${fmtD(b.from)}～${fmtD(b.to)}）</h2>`
      + (b.stuck.length ? `<h3>⚠️ 可能卡住了</h3><ul class="wk-st" id="wkStuck">${b.stuck.map(s => `<li data-kind="${s.kind}">${escP(s.text)}<small>${escP(s.act)}</small></li>`).join('')}</ul>` : '')
      + `<h3>每日清單（7 天完成 ${b.okDays} 天）</h3><div class="wk7" id="wkDays">${b.cells.map(c => `<div class="${c.st}" title="${fmtW(c.day)}：${WK_MARK[c.st][1]}" aria-label="${fmtW(c.day)}：${WK_MARK[c.st][1]}${c.total && c.st !== 'pre' ? `（${c.doneN}/${c.total} 項）` : ''}"><small>${fmtD(c.day)}<br>${wd(c.day)}</small><b>${WK_MARK[c.st][0]}</b>${c.total && c.st !== 'pre' ? `<small>${c.doneN}/${c.total}</small>` : ''}</div>`).join('')}</div>`
      + `<p class="muted">✓ 全部做完　一部分＝有做、沒全做完　· 沒練習　… 今天還在做</p>`
      + `<h3>各科題數與答對率</h3>${b.subj.length ? `<div class="tblwrap"><table class="tbl" id="wkAcc"><thead><tr><th>科目</th><th>做了幾題</th><th>答對率</th></tr></thead><tbody>${b.subj.map(s => `<tr><td>${escP(s.name)}</td><td>${s.n}</td><td>${s.pct == null ? '—' : s.pct + '%'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted" id="wkAcc">這 7 天還沒有作答。</p>'}`
      + `<h3>最弱的 3 個單元（這週錯最多）</h3>${b.top.length ? `<ol id="wkTop">${b.top.map(t => `<li>${escP(t.subj)}〈${escP(t.name)}〉錯 ${t.bad} 題（${t.g} 題答對 ${t.pct}%）<br>今晚可以陪孩子練${go(t)}</li>`).join('')}</ol><p class="muted">單元只看得到在這台裝置練的；上面的題數是所有裝置加起來。</p>`
        : `<p class="muted" id="wkTop">${!b.subj.length ? '這 7 天還沒有作答。' : b.subj.some(s => s.pct != null && s.pct < 100) ? '有答錯的題目，但這台裝置看不到是哪個單元，請用孩子練習的那台打開。' : '這 7 天沒有答錯的題目。'}</p>`}</section>`;
  }

  // ---------- ⭐ 某一天完成了哪些學習和練習（12-26）：小朋友 #day、家長區 #parent/day 同一個畫面。只讀既有紀錄：題數＝view()、清單＝dayChecks()、單元＝kids_daily_range（這台、60 天）＋du（每台、14 天） ----------
  const isDay = d => /^\d{6}$/.test(d || '') && shift(d, 0) === d;
  const DUS = { geo: /^(geo:\w+)\./, history: /^(v\d+e\d+)$/, finance: /^(fin:\w+)$/ };
  // o＝html() 給 view() 的那一份＋{range, name(科, 單元id)→名稱（''＝沒有名稱）}；st：future 還沒到／none 沒有紀錄／off 沒練習
  function dayView(o, day) {
    const today = o.today, rows = view(o).rows, end = rows[rows.length - 1], min = end ? end.day : today, r = rows.find(x => x.day === day), past = day < today;
    const v = { day, today, main: o.main, min, any: !!end, n: r ? r.n : 0, pct: r ? r.pct : null, old: (r && r.old) || 0, prep: (r && r.prep) || 0, subj: [], todo: [], unsure: [], c: null, lost: false, miss: false, st: day > today ? 'future' : day < min ? 'none' : r ? '' : 'off' };
    if (v.st === 'future' || v.st === 'none' || (past && !r)) return v;
    const F = obj(o.full), dg = Object.keys(obj(o.dg)).sort();
    v.lost = dg.length >= 3 && day < dg[0];   // 目標只留最新 3 筆（syncmerge.js DG_KEEP）：更早那幾天的目標可能已經被丟掉，不能拿預設的來說他沒做完
    if (day >= START && !v.lost) v.c = dayChecks(o, (toMs(today) - toMs(day)) / DAY + 1).pop().c;
    const c = v.c || { rows: [] };
    // 過去的日子沒打勾，但那一項「現在」已經全部學會了：那天是不是就算達成，沒有紀錄
    const maybe = x => past && (x.n >= x.goal || F[x.key]) && (x.subs || []).every(s => s.done || F[SUBK[s.key]]);
    c.rows.filter(x => !x.done).forEach(x => { (maybe(x) ? v.unsure : v.todo).push(x); });
    if (v.c && day >= LN_FROM && !c.rows.some(x => x.key === 'L')) v.unsure.push({ name: '🎧 英文聽力' });   // ke_log 壓縮過的日子，view() 也不列
    // 英文上面寫的題數（全部）比清單那一列多：差的是聽力（只有今天看得出幾題）和先修
    const er = c.rows.find(x => x.key === 'e'), es = r && r.subj.find(x => x.k === 'english'), more = er && es ? es.n - er.n : 0;
    if (more > 0) v.enMore = { n: es.n, list: er.n, name: er.name, more, ear: past ? 0 : Math.min(more, hearX(o.log, o.agg, day, o.dayOf || SMx().ddDay, o.learned).e), heard: past ? 0 : (c.rows.find(x => x.key === 'L') || {}).n || 0 };
    const D = obj(obj(obj(o.range).d)[day]), du = duToksOf(obj(o.range).s, day);
    SUBJ.forEach(s => {
      const k = s[0], q = r && r.subj.find(x => x.k === k), note = !!r && r.noted.indexOf(SNAME(s, o.main)) >= 0, S = obj(D[k]), ids = Object.keys(S).filter(id => Array.isArray(S[id]) && +S[id][0] > 0).sort((a, b) => S[b][0] - S[a][0]);
      const far = DUS[k] ? du.map(t => (DUS[k].exec(t) || [])[1]).filter(Boolean) : [], units = [...new Set(ids.concat(far).map(id => (o.name ? o.name(k, id) : id)).filter(Boolean))], done = c.rows.filter(x => x.k === k && x.done);
      if (q && (!units.length || (!far.length && ids.reduce((t, id) => t + S[id][0], 0) < q.n))) v.miss = true;
      if (q || note || units.length || done.length) v.subj.push(Object.assign({ name: SNAME(s, o.main), n: 0, pct: null }, q, { note, units, done }));
    });
    return v;
  }
  const DAY_UN = 8;   // 一科最多列幾個單元（英文混合練習一回會碰到十幾個主題）
  function dayBody(v) {
    const p = t => `<p class="muted">${t}</p>`;
    if (v.st === 'future') return p('這一天還沒到。');
    if (v.st === 'none') return p(v.any ? `這一天沒有紀錄，最早只看得到 ${fmtW(v.min)}。` : '還沒有紀錄。開始練習以後，這裡就會出現。');
    if (v.st === 'off' && v.day < v.today) return p('這一天沒有練習。');
    const c = v.c, sum = [c && c.total ? `清單完成 ${c.doneN}/${c.total} 項` : '', v.n ? `練了 ${v.n} 題` : '', v.pct == null ? '' : `答對 ${v.pct}%`].filter(Boolean).join('・');
    const it = x => escP(x.name) + (x.goal ? ` ${x.n}/${x.goal} ${x.unit}` : '') + (x.subs && x.n >= x.goal && need(x) ? `，總題數夠了，還差${escP(need(x))}` : '');
    const okR = c ? c.rows.filter(x => x.done) : [];
    const M = v.enMore, why = M && (v.main === 'J2' ? `其他 ${M.more} 題是聽力，或不是國二英文` : [M.ear ? `${M.ear} 題是聽力，算在「英文聽力」${M.heard > M.ear ? `（今天聽了 ${M.heard} 題，另外 ${M.heard - M.ear} 題早就學會了，不重算題數）` : ''}` : '', M.more > M.ear ? `${M.more - M.ear} 題是先修，算加分` : ''].filter(Boolean).join('；'));
    return (sum ? `<p id="daySum"><b>${c && c.total && c.allDone ? '🎉 ' : ''}${sum}</b></p>` : '') + (v.st === 'off' ? p('今天還沒開始練習。') : '')
      + (okR.length ? `<p class="dl-check ok" id="dayDone"><b>${okR.map(x => '✓ ' + escP(x.name)).join('　')}</b></p>` : '')
      + (v.todo.length ? `<div id="dayTodo"><b>清單${v.day === v.today ? '還沒做完' : '沒做完'}：</b><ul>${v.todo.map(x => `<li>${it(x)}</li>`).join('')}</ul></div>` : '')
      + v.subj.map(s => `<div class="dl-day"><div class="dl-h"><b>${escP(s.name)}</b>${s.n ? `<span>${s.n} 題${s.jc ? `（其中國文 ${s.jc} 題）` : ''}</span>` : ''}${s.pct == null ? '' : `<span>答對 ${s.pct}%</span>`}${s.note ? '<span>有練習（題數沒有記到）</span>' : !s.n && s.units.length ? '<span>複習</span>' : ''}</div>`
        + (M && s.k === 'english' ? `<div class="dl-s" id="dayEn">清單的${escP(M.name)}只算 ${M.list} 題：${why}。</div>` : '')
        + (s.done.length ? `<div class="dl-check ok">清單 ${s.done.map(x => '✓ ' + escP(x.name) + (x.full ? ' 全部學會了' : x.unit === '題' ? '' : ` ${x.n} ${x.unit}`)).join('・')}</div>` : '')
        + (s.units.length ? `<div class="dl-s">${s.units.slice(0, DAY_UN).map(escP).join('、')}${s.units.length > DAY_UN ? `，還有 ${s.units.length - DAY_UN} 個` : ''}</div>` : '') + '</div>').join('')
      + (v.unsure.length || v.lost ? `<div class="dl-gap" id="dayUnsure">${v.lost ? '清單' : v.unsure.map(x => escP(x.name)).join('、')}：那天的紀錄不夠，看不出有沒有做完</div>` : '')
      + (v.prep ? `<div class="dl-gap">其中 🚀 先修 ${v.prep} 題（加分，不算清單）</div>` : '')
      + (v.old ? `<div class="dl-gap">另外複習了 ${v.old} 題學會的題（不算題數）</div>` : '')
      + (v.miss ? `<p class="muted" id="dayMiss">有些題目看不到是哪個單元：可能是在別台做的、在遊戲裡做的，或是太久以前的。</p>` : '');
  }

  const core = { dayView, dayBody, isDay, duTok, dayChecks, finLogAdd, mkStuck, stuckOf, weekBoard, weekBoardHtml, STUCK_N, NEED_N, MK_W, evidence, view, cardHtml, week, learnedWeek, weekHtml, shift, START, OPS_FROM, OPS_N, GOAL_DEF, GOAL_V3D, GOAL_V2D, GOAL_V2, GOAL_V3, GOAL_V4, goalOn, setGoal, readDays, checkDay, checkText, need, partyDue, validGoal, goalErr, GOAL_IDS, nextGeo, nextComic, FIN_FROM, FIN_GOAL, FIN_UNITS, LN_FROM, LN_GOAL, LN_SET, lnOf, hearDays, hearX, finTimes, finAdd, finFull, nextFin, finNeed, FIN_PASS, PREP, EN2, J1_FROM, M8_FROM, PREP_EN_FROM, GOAL_J1, goalForm, prepOf,
    RG_KEEP, RG_SHOW, rangeAdd, rangeView, rangeRuns, rangeLine, rangeCard, LEARN_MAX, NEW_RULE, READ_N, COMIC_N, GEO_PER, isNew, okCounts, newFirst, geoIds, geoSetNew, geoDone, geoToday, geoFull, epTimes, histFull, readFull, fullOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = { _core: core };
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // ---------- 瀏覽器 ----------
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  // 遊戲、漫畫頁沒載 kids-auth.js：照它的規則看票有沒有過期（只讀不驗簽）
  function loggedIn() {
    const A = window.KidsAuth;
    if (A) return !!(A.configured() && A.isLoggedIn());
    const t = localStorage.getItem('kids_jwt'); if (!t) return false;
    let e = +obj(ld('kids_member', null)).exp;
    if (!e) try { let p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; e = +JSON.parse(atob(p)).exp || 0; } catch (x) { e = 0; }
    return !e || e > Date.now() / 1000;
  }
  // 裝置 id 跟星星計數同一個（sync.js ctrMeta）
  function devId() {
    const m = ld('ke_sync_ctr', null);
    if (m && typeof m.dev === 'string' && m.dev) return m.dev;
    const dev = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    localStorage.setItem('ke_sync_ctr', JSON.stringify(Object.assign(obj(m), { dev, ctr: obj(obj(m).ctr) })));
    return dev;
  }
  // kind：英文 'word'（單字）／'sentence'（句型）／'phrase'（片語）、數學 'mul'（乘法快算三位×二位，12/01 起）／'fracadd'（異分母加減，OPS_FROM 起不記子目標）／'ops'（每日四則運算 5 題，12-06d），其他不傳
  // prev：這一題這次之前答對過幾次（≥ 2＝舊題，記代碼 r、不算那一科和清單）；作答前已是「已學會」（英文按過學會了）也傳 2（2026-11-26）；不傳＝照舊算。回 true 計入／false 舊題／null 沒記（沒登入、壞掉）
  // track（第 5 個，GRADE_SWITCH_SPEC §1-7）：這一題的年級（'J1'…）；比主年級高（KidsGrades.isPrep）＝先修 → 另記 y。不傳＝G5，行為不變
  const KG = () => G.KidsGrades || null;
  const isPrepT = t => { try { return !!(t && KG() && KG().isPrep(t)); } catch (e) { return false; } };
  // 帳號鎖定年級：報告、⭐ 頁不列別的年級的單元（紀錄不動）；看不到五上的（六年級）把每日四則運算（記在 mg:g5a8）換個名字留著
  const gLock = () => { const g = KG(); return g && g.lock && g.lock() ? g : null; };
  function rangeNow() {
    const R = ld(K_RANGE, {}), g = gLock(); if (!g) return R;
    const d = {}; Object.keys(obj(R.d)).forEach(day => { d[day] = {}; Object.keys(obj(R.d[day])).forEach(sk => { const S = obj(R.d[day][sk]), T = d[day][sk] = {}; Object.keys(S).forEach(id => { if (g.allowed(sk, id)) T[id] = S[id]; else if (id === 'mg:g5a8' && g.allowed(sk, 'ops-daily')) T['ops-daily'] = S[id]; }); }); });
    return Object.assign({}, R, { d, u: Object.assign({}, R.u, { 'ops-daily': '四則運算' }) });
  }
  function mkNow(all) { const g = gLock(); return g ? Object.fromEntries(Object.entries(obj(all)).map(([sk, b]) => [sk, Object.fromEntries(Object.entries(obj(b)).filter(([id]) => g.allowed(sk, id)))])) : all; }
  const mainT = () => { try { return KG() ? KG().main() : 'G5'; } catch (e) { return 'G5'; } };
  // unit（第 6 個，12-03）：{id, name} 這一題的單元／章節（id 跟 kids-lock 的單元 key 一樣，例 'mg:g5b3'、'tb:hanlin-5-u1'、'jc:hl-g7a-u2'）；進本機練習範圍 kids_daily_range（d、u、c 不同步）
  //   12-11a：地理、歷史、財商另記進 kids_daily_range.s（會同步＝du，見 duTok；地理要多給 q＝題目 id 才分得出第幾組）
  const K_RANGE = 'kids_daily_range';
  // 12-11c 財商「還要」逐日紀錄（kids_daily_range.f，只在這台、不同步、留 14 天）：首頁清單算財商那一列、作答財商題時記下當下的「還要」，同一天後面的蓋前面的
  function finLog(day, text) { try { if (!loggedIn()) return; const R = obj(ld(K_RANGE, {})); if (obj(R.f)[day] === text) return; localStorage.setItem(K_RANGE, JSON.stringify(finLogAdd(R, day, text))); } catch (e) { } }
  // 12-11e finance.js finStep（看完漫畫、測驗及格）改了 kids_fin_step 之後也記一次（以前只在作答、首頁記 → 看完漫畫後沒再作答，那天就停在舊的「還要」）
  function finLogNow() { try { finLog(window.KESyncMerge.ddDay(Date.now()), finNeed(ld('kids_done', {}), ld('kids_fin_step', {}))); } catch (e) { } }
  // q（第 7 個，12-04 年級島）：英文題目的 meta（engine 的 {id, module, lv, tb, topic…}）；enInIsl 判它在不在某座島四區的主區
  //   單字 KE.wordZones、片語 KE.phraseGrade（E 包）；文法、字根 KE.grIsland（F 包；沒有＝看冊別前綴 g8b-…，KidsGrades.islandOfKey）
  //   舊字根（沒有 id）的例字題 r:<字>:word／type 的 key 是例字 → 在 DATA_ROOTS 找回它的字根再查島（同 engine itemOfQ）
  function enInIsl(q, isl) {
    try {
      const E = G.KE, g = KG(), id = String(obj(q).id || ''), key = id.split(':')[1] || '';
      if (!q || !isl) return false;
      if (q.module === 'words') return !!(E && E.wordZones) && E.wordZones(q).indexOf(isl) >= 0;
      if (q.module === 'phrases') return !!(E && E.phraseGrade) && E.phraseGrade({ id: key, lv: q.lv }) === isl;
      if (q.module === 'grammar' || q.module === 'roots') {
        let k = q.module === 'grammar' ? q.topic || key : key;
        const r = q.module === 'roots' && E && E.slug && (G.DATA_ROOTS || []).find(x => !x.id && (x.words || []).some(w => E.slug(w.w) === key));
        if (r) k = E.rootKey(r);
        return (E && E.grIsland ? E.grIsland(q.module, k) : g && g.islandOfKey ? g.islandOfKey(k) : '') === isl;
      }
    } catch (e) { }
    return false;
  }
  function rec(subj, ok, kind, prev, track, unit, q) {
    try {
      const SM = window.KESyncMerge, fresh = isNew(prev), code = !fresh ? OLDC : ok == null ? OPEN : CODE[subj], sub = fresh && (SUBOF[subj] || []).indexOf(kind) >= 0 && !(kind === 'fracadd' && SM && SM.ddDay(Date.now()) >= OPS_FROM) && SUBK[kind];
      if (!SM || !code || !loggedIn()) return null;
      const dev = devId(), t = Date.now();
      let d = SM.ddAdd(ld(K, {}), dev, t, code, ok !== false);
      if (sub) d = SM.ddAdd(d, dev, t, sub, !(subj === 'english' && isPrepT(track)));   // 先修英文：記在答錯數那一格（見 PREP_EN_FROM）
      if (fresh && isPrepT(track)) d = SM.ddAdd(d, dev, t, PREP, !(subj === 'math' ? JHN[mainT()] : subj === 'english' && track === 'J1'));   // 國中主年級的先修數學、五六年級的國一英文：記在 y 的答錯數那一格（見 M8_FROM、PREP_EN_FROM 上面的說明）
      if (fresh && subj === 'english' && (track === 'J2' || (mainT() === 'J2' && enInIsl(q, 'g8')))) d = SM.ddAdd(d, dev, t, EN2, ok !== false);   // 國二英文題（課本＋國二島四區）：主年級 J2 的清單英文只數這個
      localStorage.setItem(K, JSON.stringify(d));
      if (unit && unit.id) try {
        const R = rangeAdd(ld(K_RANGE, {}), SM.ddDay(t), t, subj, unit, ok == null ? null : !!ok), tk = duTok(subj, unit);
        if (tk && SM.duAdd) R.s = SM.duAdd(R.s, SM.ddDay(t), tk, t);   // 12-11a：最近 14 天練了哪個單元／組（R.s 會同步＝du）
        localStorage.setItem(K_RANGE, JSON.stringify(R));
      } catch (e) { }
      if (subj === 'finance') finLog(SM.ddDay(t), finNeed(ld('kids_done', {}), ld('kids_fin_step', {})));
      if (window.KESync && KESync.touch) KESync.touch();
      return fresh;
    } catch (e) { return null; /* 統計壞掉也不能讓練習頁壞掉 */ }
  }
  // 做完一個單位（不是一題）：'comic'＝歷史漫畫一話（測驗做完）、'geo'＝地理一組練習／一次測驗、'er'＝英文閱讀一篇（第一次完成）。isNew === false＝做過 2 次的舊單位：不記、回 false
  function finish(kind, fresh) {
    try {
      const SM = window.KESyncMerge, code = FIN[kind];
      if (!SM || !code || !loggedIn()) return null;
      if (fresh === false) return false;
      localStorage.setItem(K, JSON.stringify(SM.ddAdd(ld(K, {}), devId(), Date.now(), code, true)));
      if (window.KESync && KESync.touch) KESync.touch();
      return true;
    } catch (e) { return null; }
  }
  // 財商一個單元做完（finance.js：同一單元看完漫畫＋測驗及格）：次數 +1（封頂 2、同步）＋清單記 k；做過 2 次的不算（回 false）
  function finUnit(id) {
    try {
      if (!window.KESyncMerge || !loggedIn() || !finSlot(id)) return null;
      const done = ld('kids_done', {}), fresh = isNew(finTimes(done, id));
      if (fresh) localStorage.setItem('kids_done', JSON.stringify(finAdd(done, id)));
      return finish('fin', fresh);
    } catch (e) { return null; }
  }
  // 舊題的小提示（不跳窗、不責備）：放在答題區旁邊；href＝有新題的地方（呼叫的頁面給相對網址）
  const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  function oldNote(href, text, label) {
    // span＋display:block：放進 <p>（數學頁的 #msg）裡也合法
    return `<span class="kd-old" style="display:block;margin:.5em 0 0;font-size:.92rem;font-weight:400;line-height:1.5;color:var(--muted,#5b6472)">${escH(text || '⭐ 這題學會了（同一題答對 2 次），不算今天的題數，去學新的吧')}${href ? ` <a href="${escH(href)}" target="_top" style="font-weight:700">${escH(label || '去學新的 →')}</a>` : ''}</span>`;
  }
  // 地理每一題答對過幾次（kids_geo_q，跟著同步）：讀、答對 +1（封頂 2）
  const geoQ = () => obj(ld('kids_geo_q', {}));
  function geoBump(id) { try { const g = geoQ(); if ((+g[id] || 0) >= LEARN_MAX) return; g[id] = (+g[id] || 0) + 1; localStorage.setItem('kids_geo_q', JSON.stringify(g)); if (window.KESync && KESync.touch) KESync.touch(); } catch (e) { } }
  // 12-08a 地理：錯題本（kids_mistakes.geo）、下一組（清單、小助理、島卡、geo.js 都用這個）、這一組現在還沒做完沒（geo.js 開始一輪時問）
  const geoMkNow = () => obj(obj(ld('kids_mistakes', {})).geo);
  // 12-11e 鎖住的地理練習（kids-lock.js 的 isLocked，同一個判斷）。shortcut: 沒載 kids-lock.js 的頁（遊戲小鎮）看不到鎖、照舊可能連到鎖住的組；要擋就在那頁加載 kids-lock.js
  const geoLocked = u => { try { return !!(G.KidsLock && G.KidsLock.isLocked && G.KidsLock.isLocked('geo:' + u)); } catch (e) { return false; } };
  function geoNext() { try { const SM = window.KESyncMerge, KC = window.KidsCompletion; return nextGeo(obj(ld('kids_done', {})).geo, KC && KC.GEO_UNITS, geoMkNow(), SM.ddDay(Date.now()), SM.ddDay, geoLocked); } catch (e) { return HREF.geo; } }
  function geoOpen(u, s) { try { return !geoDone(obj(ld('kids_done', {})).geo, geoMkNow(), u, s); } catch (e) { return false; } }
  // 今天各項「全部學會了」沒
  function fullNow() {
    const KC = window.KidsCompletion;
    return fullOf({ left: ld('kids_daily_left', {}), done: ld('kids_done', {}), seen: obj(ld('kids_comic', {})).seen, geoQ: geoQ(), mk: geoMkNow(), units: KC && KC.GEO_UNITS });
  }
  let openMore = false;
  // view() 要的紀錄（每日學習紀錄卡、⭐ 某一天完成了什麼 共用：兩邊同一天的數字才會一樣）
  function viewArgs() {
    const SM = window.KESyncMerge, today = SM.ddDay(Date.now()), dg = ld(K_GOAL, {}), main = mainT();
    const ev = evidence({ seen: ld('kids_coin_seen', {}), mk: ld('kids_mistakes', {}), keMk: ld('ke_mistakes', {}), mm: ld('kids_mm_progress', {}), done: ld('kids_done', {}), exam: ld('kids_mm_exam', {}), zhRead: ld('kids_zh_reading', {}), zhIdiom: ld('kids_zh_idioms', {}) }, SM.ddDay);
    return { dd: ld(K, {}), log: ld('ke_log', []), agg: obj(ld('ke_agg', {})).agg, learned: ld('ke_learned', {}), ev, today, dg, done: ld('kids_done', {}), step: ld('kids_fin_step', {}), full: fullNow(), main, nx: { g: geoNext(), h: nextComic(ld('kids_comic', {}), ld('kids_done', {})) } };
  }
  // noGoal＝不附「改每日目標」（家長區把它放在 🎯 每日目標 那一組，用 goalHtml()）
  function html(noGoal) {
    try {
      const o = viewArgs();
      return cardHtml(view(o), o.today, openMore, noGoal ? null : goalOn(o.dg, o.today, o.main), o.main);
    } catch (e) { return ''; }
  }
  function goalHtml() { try { const main = mainT(); const day = window.KESyncMerge.ddDay(Date.now()); return goalForm(goalOn(ld(K_GOAL, {}), day, main), true, main, day); } catch (e) { return ''; } }
  // 12-10a 卡關、錯最多的單元用的名稱：地理 GEO_UNITS、五六年級數學 MG_BOOKS、財商「第 1 級第 2 單元」，其他用練習範圍存的名稱
  function unitName(sk, id) {
    const raw = String(id || '').replace(/^(mg|geo|fin):/, ''), KC = window.KidsCompletion; if (raw === 'ops-daily') return '四則運算';
    try {
      if (sk === 'geo') { const g = (KC.GEO_UNITS || []).find(x => x[0] === raw); if (g) return g[1]; }
      if (sk === 'math') { const m = /^(g[56][ab])(\d+)$/.exec(raw), b = m && (KC.MG_BOOKS || []).find(x => x[0] === m[1]); if (b && b[2][m[2] - 1]) return b[2][m[2] - 1]; }
    } catch (e) { }
    const f = /^f(\d)u(\d)$/.exec(raw); if (sk === 'finance' && f) return `第 ${f[1]} 級第 ${f[2]} 單元`;
    return obj(obj(ld(K_RANGE, {})).u)[id] || raw || '其他';
  }
  // ⭐ 某一天完成了什麼（dayView）：day＝網址帶的日子（YYMMDD），沒帶或亂打＝今天。KidsLock 有課名就用它；閱讀、成語的單元沒存名稱 → 寫種類，不顯示代碼
  function dayName(sk, id) {
    const n = unitName(sk, id), raw = String(id).replace(/^(mg|geo|fin):/, '');
    if (n && n !== raw && n !== id) return rgShow(n);
    try { const st = G.KidsLock._snap().of(id); if (st && st.title && st.title !== id) return rgShow(st.title); } catch (e) { }
    const m = /^v(\d+)e(\d+)$/.exec(id); return m ? `第 ${m[1]} 冊第 ${m[2]} 話` : /^zh\d/.test(id) ? '閱讀文章' : /^cy/.test(id) ? '成語故事' : '';
  }
  const dayNow = day => dayView(Object.assign(viewArgs(), { range: rangeNow(), name: dayName }), day);
  const toIn = d => '20' + d.slice(0, 2) + '-' + d.slice(2, 4) + '-' + d.slice(4), dayTitle = v => fmtW(v.day) + (v.day === v.today ? ' 今天' : v.day === shift(v.today, -1) ? ' 昨天' : '');
  function dayHtml(day) {
    if (!loggedIn()) return `<section class="card" id="dayCard"><p>登入以後，每天做了哪些學習和練習，才會記在這裡。</p>${G.KidsAuth ? `<a class="btn primary big" href="${escH(KidsAuth.loginUrl(location.href))}">🔑 去登入</a>` : ''}</section>`;
    try {
      const v = dayNow(isDay(day) ? day : window.KESyncMerge.ddDay(Date.now()));
      return `<section class="card" id="dayCard"><div class="row" id="dayNav"><button type="button" class="btn icon" id="dayPrev" aria-label="前一天"${v.day <= v.min ? ' disabled' : ''}>◀</button><input type="date" class="search" id="dayIn" aria-label="選日期" min="${toIn(v.min)}" max="${toIn(v.today)}" value="${toIn(v.day)}"><button type="button" class="btn icon" id="dayNext" aria-label="後一天"${v.day >= v.today ? ' disabled' : ''}>▶</button></div><h2 id="dayT">${dayTitle(v)}</h2><div id="dayBody" aria-live="polite">${dayBody(v)}</div></section>`;
    } catch (e) { return '<section class="card" id="dayCard"><p class="muted">紀錄讀不出來，請重新整理。</p></section>'; }
  }
  // 換日子只重畫下面的內容（日期框、按鈕不重建：iPad 的日期選單才不會被關掉）；日子寫在網址（base/YYMMDD），同步重畫、重新整理都停在同一天
  function bindDay(root, base) {
    const q = id => root.querySelector('#' + id), inp = q('dayIn'); if (!inp) return;
    let cur = inp.value.slice(2).replace(/-/g, '');
    const show = d => {
      const T = window.KESyncMerge.ddDay(Date.now()), v = dayNow(isDay(d) ? d : T); cur = v.day;
      if (inp.value !== toIn(cur)) inp.value = toIn(cur);
      [['min', v.min], ['max', v.today]].forEach(([k, x]) => { if (inp[k] !== toIn(x)) inp[k] = toIn(x); });   // 一樣就不寫：寫了會打斷鍵盤輸入
      q('dayPrev').disabled = cur <= v.min; q('dayNext').disabled = cur >= v.today;
      q('dayT').textContent = dayTitle(v); q('dayBody').innerHTML = dayBody(v);
      history.replaceState(null, '', base + (cur === v.today ? '' : '/' + cur));
    };
    q('dayPrev').onclick = () => show(shift(cur, -1)); q('dayNext').onclick = () => show(shift(cur, 1));
    inp.onchange = () => { if (!inp.value || inp.value >= '2000') show(inp.value.slice(2).replace(/-/g, '')); };   // 0002、0020 年＝鍵盤打年份打到一半，先不動
  }
  function weekCardHtml() {
    const SM = window.KESyncMerge, today = SM.ddDay(Date.now()), done = ld('kids_done', {}), KM = window.KidsMistakes, st = ld('kids_fin_step', {});
    return weekBoardHtml(weekBoard({ dd: ld(K, {}), log: ld('ke_log', []), agg: obj(ld('ke_agg', {})).agg, learned: ld('ke_learned', {}), today, dg: ld(K_GOAL, {}), done, full: fullNow(), main: mainT(),
      finNeed: finHalf(done, st) ? finNeed(done, st) : '', range: rangeNow(), du: obj(ld(K_RANGE, {})).s, mk: mkNow(ld('kids_mistakes', {})), keMk: mkNow({ english: ld('ke_mistakes', {}) }).english, unitOf: KM && KM._core ? KM._core.unitOf : null, name: (sk, id) => codeName(unitName(sk, id)), href: unitHref }));
  }
  // 單元 id → 那個單元的頁：只用 kids-lock.js 路徑上登記的網址；沒登記（英文的主題）、還鎖著＝''（畫面只寫字）
  //   英文單字的主題＝直接出那個主題的題（app.js pLearn）；句型、片語沒有單一主題的入口
  function unitHref(id) {
    const w = /^words:([\w-]+)$/.exec(id); if (w) return '#learn/words/go/' + w[1];
    try { const KL = G.KidsLock, k = KL.alias(id), p = KL._snap().byKey[k], u = p && p.items.find(x => x.key === k); return u && u.href && !KL.isLocked(k) ? u.href.replace(/^index\.html(?=#)/, '') : ''; } catch (e) { return ''; }
  }
  function reportHtml() { try { return weekCardHtml(); } catch (e) { return ''; } }   // 12-10a 🗓️ 這一週：打開只看到這張；其他收進「看更多」
  function moreHtml() {
    try {
      const SM = window.KESyncMerge, today = SM.ddDay(Date.now()), g = KG(), pt = g ? g.tracks().filter(t => g.isPrep(t))[0] : '';
      const v = view({ dd: ld(K, {}), log: ld('ke_log', []), agg: obj(ld('ke_agg', {})).agg, learned: ld('ke_learned', {}), ev: {}, today, dg: ld(K_GOAL, {}), done: ld('kids_done', {}), main: mainT() });
      return weekHtml(week(v, today, mainT()), learnedWeek(ld('ke_learned', {}), today, SM.ddDay), pt && g.NAMES[pt], G.KidsAssistantUI && KidsAssistantUI.parentRows ? KidsAssistantUI.parentRows() : null);
    } catch (e) { return ''; }
  }
  // 家長頁「📖 各科練習範圍」：做過幾輪、鎖、冊＝kids-lock.js（有載才有；沒載就只畫題數）
  // 12-04 年級島：只畫一座島的科和章（KidsGrades.only；12-04 再追加：沒有共用、國二島數學不借用國一）。預設＝孩子目前那座島（從首頁進來＝主年級島），家長可以切別座島或「全部」（rgIsl，只在這頁、不改孩子的島）
  let rgIsl = null;
  function rangeHtml() {
    try {
      const today = window.KESyncMerge.ddDay(Date.now()), KL = G.KidsLock, g = KG(); let L = {};
      if (KL && KL._snap) {
        const S = KL._snap();
        L = { st: id => (KL.counted(KL.alias(id)) && S.byKey[KL.alias(id)] ? KL.state(id) : null), path: bid => { const p = S.ps.find(x => x.id === bid); return p ? p.items.filter(x => KL.lockable(x.key)) : null; }, bar: KL.barHtml, redo: KL.redoHtml,
          hide: id => !!(KL.isJh && KL.isJh(KL.alias(id)) && !S.byKey[KL.alias(id)]) };   // 國文、國一社會、自然：登記檔還沒開的冊（KG.bookReady＝課程地圖沒列）不畫
      }
      if (g && g.only) {
        const isl = rgIsl == null ? g.island() : rgIsl, h0 = L.hide, open = g.ISLANDS.filter(x => g.full(x.track));   // 國三島只有動畫、沒有題目可以統計 → 不列
        if (isl) L.hide = (id, sk) => !!(h0 && h0(id)) || !g.only([id], x => x, { subject: sk, island: isl }).length;
        L.isls = open.map(x => ({ id: x.id, name: x.name, on: x.id === isl })).concat({ id: '', name: '全部', on: !isl });
      }
      return rangeCard(rangeView(rangeNow(), today, L), today, L);
    } catch (e) { return ''; }
  }
  if (typeof window.addEventListener === 'function') window.addEventListener('kids:island', () => { rgIsl = null; });   // 換島：熱度圖回到跟著目前的島
  function bind(root, redraw) {
    if (!root) return;
    root.querySelectorAll('#rgCard [data-rg-isl]').forEach(b => { b.onclick = () => { rgIsl = b.getAttribute('data-rg-isl'); if (redraw) redraw(); }; });
    root.querySelectorAll('#rgCard .rg-c').forEach(c => { c.onclick = () => { const g = c.closest('.rg-s'); g.querySelectorAll('.rg-c.on').forEach(x => x.classList.remove('on')); c.classList.add('on'); g.querySelector('.rg-tip').textContent = c.getAttribute('aria-label'); }; });
    const d = root.querySelector('#dlMore'); if (d) d.ontoggle = () => { openMore = d.open; };
    const b = root.querySelector('#dgSave'), m = root.querySelector('#dgMsg'), note = m && m.textContent, foot = m && m.nextElementSibling, vals = () => GOAL_IDS.map(id => root.querySelector('#' + id).value);
    // 訊息搬到有問題的那一格下面；e＝null 收回原位、換回平常那句
    const mark = (e, head, role) => {
      root.querySelectorAll('#dgBox [aria-invalid]').forEach(x => { x.removeAttribute('aria-invalid'); });
      m.className = e ? 'fb no' : 'muted'; m.setAttribute('role', e ? role : 'status'); m.textContent = e ? head + e.text + '。' : note;
      if (!e) { foot.before(m); return null; }
      const i = root.querySelector('#' + e.id); i.setAttribute('aria-invalid', 'true'); i.closest('.dg-row').after(m); return i;
    };
    // 邊改邊看：加起來超過了先提示；其他（例如剛清空、還沒打完）等按儲存才說；已經有紅字的，改對就消失
    if (b) root.querySelector('#dgBox').oninput = () => { const e = goalErr(vals(), mainT()); mark(e && (e.sum || m.matches('.fb.no')) ? e : null, '⚠️ ', 'status'); };
    if (b) b.onclick = () => {
      const v = vals(), g = validGoal(v, mainT());
      if (!g) {
        const i = mark(goalErr(v, mainT()) || { id: 'dgE', text: '有一格的數字不對' }, '❌ 還沒存。', 'alert');
        i.focus({ preventScroll: true }); if (i.select) i.select(); i.scrollIntoView({ block: 'center' }); return;
      }
      mark(null);
      if (!saveGoal(g)) { m.className = 'fb no'; m.textContent = '❌ 還沒存。這台裝置存不進去（空間滿了，或是私密瀏覽）。'; return; }
      if (redraw) redraw();
      const k = root.querySelector('#dgMsg'); if (k) { k.className = 'fb ok'; k.textContent = '✅ 已儲存，從今天起生效。'; k.scrollIntoView({ block: 'center' }); }
    };
  }
  function saveGoal(g) {
    const SM = window.KESyncMerge;
    try { localStorage.setItem(K_GOAL, JSON.stringify(SM.normDg(setGoal(ld(K_GOAL, {}), SM.ddDay(Date.now()), g)))); if (window.KESync && KESync.touch) KESync.touch(); return true; } catch (e) { return false; }
  }
  // 今天的清單（首頁、小助理用）：rows、幾項完成、今天做了哪些、各科題數
  function today() {
    const SM = window.KESyncMerge, now = Date.now(), day = SM.ddDay(now), done = ld('kids_done', {}), dg = ld(K_GOAL, {}), main = mainT();
    const log = day <= START ? ld('ke_log', []) : [];   // 上線當天英文取 ke_log 和計數較大的；之後只看計數
    const row = view({ dd: ld(K, {}), log, ev: {}, today: day, done, dg, main }).rows.find(r => r.day === day) || { n: 0, subj: [], pct: null };
    const D = obj(SM.ddSum(ld(K, {}))[day]);
    if (log.length) { let n = 0, ok = 0; log.forEach(e => { if (e && SM.ddDay(+e.t) === day) { n++; if (e.ok) ok++; } }); if (n > (D.e || [0])[0]) D.e = [n, ok]; }
    const c = checkDay(D, readDays(done, SM.ddDay)[day], goalOn(dg, day, main), fullNow(), day, main, hearDays(ld('ke_log', []), SM.ddDay)[day] || 0, hearX(ld('ke_log', []), obj(ld('ke_agg', {})).agg, day, SM.ddDay, ld('ke_learned', {})));
    let prep = null; try { const g = KG(); prep = prepOf(D, g ? g.tracks().filter(t => g.isPrep(t)) : [], g && g.NAMES); } catch (e) { }
    // 歷史、地理的入口：下一話沒看過（或做不到 2 次）的漫畫、地理下一組（12-08a：第一個還沒過關、沒做過 2 次的組）
    c.rows.forEach(r => {
      if (r.key === 'h') r.href = nextComic(ld('kids_comic', {}), done);
      if (r.key === 'g') r.href = geoNext();
      if (r.key === 'k') { const st = ld('kids_fin_step', {}); r.href = nextFin(done, st); r.fin = finNeed(done, st); finLog(day, r.fin); }   // 12-08b：做到一半的單元優先、寫出還差哪一步
    });
    // 每日清單真的做完才送遊戲時間（後端只守每天一次，不驗清單；gametime.js 自己記今天送過沒）
    if (c.allDone && c.total > 0) try { if (G.KidsGameTime) G.KidsGameTime.dailyDone(day); } catch (e) { }
    return Object.assign(c, { day, main, prep, label: fmtD(day) + ' 週' + '日一二三四五六'[new Date(toMs(day)).getUTCDay()], next: c.rows.find(r => !r.done) || null, made: row.subj, n: row.n, pct: row.pct });
  }
  // 清單項目的結果頁共用（歷史 h、地理 g、閱讀 r、英文閱讀 b、財商 k）：清單那一列真的打勾了才說完成；btn＝回首頁看清單
  //   ok＝這一列不用再做了（btn 就是主按鈕）；還差的話主按鈕留給「下一話／下一篇／再做一次」
  function after(key, root) {
    let r = null;
    try {
      const t = KG() ? 'G5' : String(obj(ld('kids_member', {})).tracks || obj(ld('ke_settings', {})).gtrack || 'G5').split(',')[0].trim();   // 沒載 grades.js 的頁不知道國中的清單：不說完成幾項，只給按鈕
      r = loggedIn() && t === 'G5' ? today().rows.find(x => x.key === key) : null;
    } catch (e) { }
    const ok = !r || r.done, nm = r ? escH(r.name.replace(/^\S*\s/, '')) : '';
    return { ok, line: !r ? '' : ok ? `<p id="kd-after"><b>✅ 今天的「${nm}」完成了！</b></p>` : r.n ? `<p id="kd-after">今天的「${nm}」：${r.n} / ${r.goal} ${r.unit}</p>` : '',
      btn: `<a class="btn big${ok ? ' primary' : ''}" id="kd-home" target="_top" style="text-decoration:none" href="${escH(root)}index.html">🏠 回首頁看清單</a>` };
  }
  // 🎧 今天聽力要幾題（app.js #listen 出題、結果頁用；跟每日清單同一個目標）
  function lnGoal() { try { const SM = window.KESyncMerge; return lnOf(goalOn(ld(K_GOAL, {}), SM.ddDay(Date.now()), mainT())); } catch (e) { return LN_GOAL; } }
  // 全部完成時：今天這台還沒跳過就回 true（只回一次）
  function party(day, allDone) { let s = null; try { s = localStorage.getItem(K_PARTY); } catch (e) { } if (!partyDue(s, day, allDone)) return false; try { localStorage.setItem(K_PARTY, day); } catch (e) { } return true; }
  // 12-08b 財商下一個單元（finance.js 做完舊單元時給連結；網址從站根算）
  const finNext = () => nextFin(ld('kids_done', {}), ld('kids_fin_step', {}));
  G.KidsDaily = { rec, finish, finUnit, finNext, finLogNow, html, goalHtml, reportHtml, moreHtml, rangeHtml, dayHtml, bindDay, bind, today, after, party, lnGoal, need, saveGoal, oldNote, geoQ, geoBump, geoNext, geoOpen, fullNow, isNew, _core: core };
})(typeof window !== 'undefined' ? window : globalThis);
