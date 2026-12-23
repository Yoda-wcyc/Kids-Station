/* completion.js — 單元「學完了沒」的唯一判定處（2026-10-20）。純函式：不碰 DOM／localStorage／網路；瀏覽器（window.KidsCompletion）與 Node 共用。
   畫面（頁首橫幅、課程地圖）在 kids-done.js、map.html；這裡只回傳 {status, pct, checklist}。

   每個單元回傳 {status:'done'|'doing'|'todo', pct:0–100, checklist:[{label, ok, detail}]}
   - todo＝完全沒有任何紀錄；doing＝有任何進度但還沒全部達成；done＝checklist 全部打勾（pct 100）。
   - pct＝每一項的完成度平均（可以分段的項目算比例：學會 3/7 個字＝3/7；分數門檻的項目沒到就是 0）。

   完成規則（Yoda 2026-10-20）：
   - 英文課本單元（tb:<單元>）：本課 tb 標記的單字、片語、句型都「學會了」（ke_learned；2026-12-03 起每一題答對 2 次就自動記，以前按「學會了」過小測驗的照算）＋本單元考試最高分 ≥ 80。
   - 社會／自然單元（mm:<科>:<單元>）：背架構第 1～4 關都過（kids_mm_progress.passedAt）＋考考自己一輪「第一次作答就答對」≥ 80% 一次＋練習題一輪 ≥ 80% 一次。
     考考自己只看 czFirst（第一次就答對的格數／總格數；按「再答一次」或答錯後才答對的格子不算）。結果畫面給小孩看的答對率照舊（含再答一次）。
     舊紀錄只有 cz（含再答一次、分不出來）→ 不採用、當未達成，要再做一輪（Yoda 2026-10-20）。練習題每題只答一次，qz 本來就是第一次答對率。
   - 天平（math:balance）：8 題內建題的「換你算算看」都算對過一次。
   - 短除法（math:sd）：四種難度（20 以內、100 以內、三位數、三個數）的換你算各有一輪 ≥ 80%（一次就全對的題數／5）。
   - 短除法應用題（math:gw）：基本、進階各有一輪 ≥ 80%。
   - 倍數與公倍數（math:mul，2026-10-21）：✏️ 練習六種題型（圈圈看、想一想、填填看、最小公倍數、應用題、素養題）各有一輪 ≥ 80%（第一次就答對的題數／題數）＋📝 考試最高分 ≥ 80
     （隨機考卷 test、練習卷第一回 p1、第二回 p2，任何一份 ≥ 80 都算）。
   - 分數比較大小（math:frc，2026-10-27）：✏️ 練習五種題型（同分母・同分子、跟 1 跟一半比、通分再比、先約分再比、假分數・帶分數）各有一輪 ≥ 80%＋📝 考試（固定一份）≥ 80。
   - 數學五上～六下（mg:<單元>，2026-11-06，math/grade.html；五上單元七 mg:g5a7〈線對稱圖形〉2026-11-24 起同一套，12-07 五上整冊）：✏️ 練習一輪（15 題）答對 ≥ 80%＋📝 單元測驗（20 題）≥ 80 分；每冊總複習（mg:<冊>R，30 題）≥ 80 分。
     國一（mg:g7a3、mg:g7aR…，2026-12-03 GRADE_SWITCH_SPEC §1-9）同一套；冊別從登記檔 grades/<年級>-math.js 讀（ready 才進課程地圖）。
   - 🌍 地理（geo:<單元>，2026-11-08，geo/unit.html）：✏️ 練習 3 組（每組 10 題）各有一輪答對 ≥ 80%＋📝 單元測驗（10 題）≥ 80 分（kids_done.geo）。
   - 乘法快算（math:mx，2026-10-21）：⏱️ 挑戰「二位數×一位數」「二位數×二位數」各有一輪（20 題）答對 ≥ 90% 而且平均每題在秒數內（同一輪兩個都要到；記在 mx.<題型>.ok）：
     二位數×一位數 ≤ 10 秒、二位數×二位數 ≤ 20 秒（Yoda 2026-10-21 由 10 秒放寬）；其他題型（九九、整十、三位×一位）不算完成，達標記號照 10 秒。
   - AI 三頁（ai:<頁>）：各玩完一次（看到結果頁）。
   - 國語〈閱讀素養〉（zh:L1～zh:L4，2026-11-01）：該級目錄（chinese/data/catalog.js，data.zhCatalog）的每一篇都完成（kids_done.zh 有那篇；
     一篇完成＝自動判分題答對率 ≥ 70%＋開放題都寫了，由 chinese/reading.js 判、KidsDone.record('zh', 篇id)）。沒載入目錄的頁面不列國語。
   - 國語〈成語故事〉（2026-11-01；目錄 chinese/idioms/data/catalog.js，data.cyCatalog）：cy:L1～cy:L4＝該級 25 個成語都完成（kids_done.cy 有那個成語 id）；
     cy:U1～cy:U30＝該單元的單元測驗通過（kids_done.cy 有 cyu01～cyu30；2026-12-03 第二批起只算／只列 catalog ready 的成語與單元；答對 ≥ 70%，由 chinese/idioms/idioms.js 判、KidsDone.record('cy', id)）。
   - Scratch 七堂（scratch:<1–7>）：各有「我完成了」（kids_scratch_done，只讀）。
   - 📙 國中國文（jc:<單元>，2026-12-03 JH_CHINESE_SPEC §6）：JC.unitDone＝✏️ 練習一輪 ≥ 80%＋📝 單元測驗 ≥ 80（自學 z 只看練習）；讀 kids_jh_zh（ctx.jhzh），不讀 kids_done。
     冊別從登記檔 grades/j1-chinese.js、j2-chinese.js 讀（ready 的冊才進課程地圖，k＝'jc'）；每冊完成度 jcBook()＝已完成單元 ÷ 15。
   - 🌏 國一社會（s7:<單元>，G7_SOCIAL_SPEC §0-5）：S7.unitDone＝練習 3 組各 ≥ 80%＋單元測驗 ≥ 80；讀 kids_jh_so.done（ctx.jhso）。登記檔 grades/j1-social.js ready 才進課程地圖（k＝'social'）。
   - 🔬 國一自然（mm:science:g7a3，G7_SCIENCE_SPEC §0-4）：同社會／自然心智圖的規則，讀 kids_jh_sc.u[單元]（ctx.jhsc：lv 背架構過關數、cz、qz）。登記檔 grades/j1-science.js ready 才進課程地圖。
   - 英文題庫（課本以外）：只算學會百分比（依類別、等級），不判完成。

   新補存的紀錄 kids_done（統一一個 key；格式與合併規則在 syncmerge.js 的 normDone／mergeDone，跟著同步文件 v5 的 done 欄位）：
     {tb:{'<課本單元>':{best,last,at}}, mm:{'<科>:<單元>':{cz,czFirst,qz}}, bal:{b1…b8:第一次算對的時間}, sd:{l20,l100,l3d,tri:最佳 %},
      gw:{basic,adv:最佳 %}, ai:{'<頁>':第一次玩完的時間},
      mp:{circle,both,fill,lcm,word,lit:最佳 %, test:隨機考卷最高分, p1,p2:練習卷第一回／第二回最高分}, fr:{basic,bench,lcd,red,mix:最佳 %, test:考試最高分}, mx:{'<題型>':{acc:最佳 %, sp:最快平均秒數×10, ok:第一次達標的時間}}}
   以前沒存的分數（舊的考試、考考自己、練習題、短除法、AI）回推不了，照實顯示「還沒有紀錄」。 */
(function (root) {
  'use strict';
  const SM = root.KESyncMerge || (typeof require === 'function' ? require('./syncmerge.js') : null);
  const PASS = 80;

  // ---------- 課程目錄（單元清單；英文課本單元從 DATA_TEXTBOOK 來）----------
  // 社會／自然：id、標題要跟 subjects.js 的 MM_UNITS、mindmap/data 一致（smoke 會對）；第 3 欄＝資料的 label（五下），沒有＝五上「單元X」
  // 五下接在五上後面、六上接在五下後面（課程地圖、小助理的下一步照這個順序）；只加不刪不改 id，舊的完成紀錄（mm:<科>:<單元>）照算
  const MM_UNITS = {
    social: [['u1', '臺灣的位置與先民足跡'], ['u2', '臺灣登上國際舞臺'], ['u3', '成為清帝國的領土'], ['u4', '土地的利用與變遷'],
      ['u5', '日本統治下的臺灣', '五下 單元一'], ['u6', '走向自由民主之路', '五下 單元二'], ['u7', '多元文化共存共榮', '五下 單元三'], ['u8', '各地的發展與特色', '五下 單元四'], ['u9', '經濟的變遷與展望', '五下 單元五'],
      ['u10', '現代科技新生活', '六上 單元一'], ['u11', '聰明消費與理財', '六上 單元二'], ['u12', '生活中的各種規範', '六上 單元三'], ['u13', '共創地方新風貌', '六上 單元四'], ['u14', '世界文化在臺灣', '六上 單元五'],
      ['u15', '永續的經濟發展', '六下 單元一'], ['u16', '促進社會永續發展', '六下 單元二'], ['u17', '環境永續的地球村', '六下 單元三']],
    science: [['n1', '太陽與光'], ['n2', '植物世界'], ['n3', '水溶液'], ['n4', '力與運動'],
      ['n5', '探索星空的奧祕', '五下 單元一'], ['n6', '空氣與燃燒', '五下 單元二'], ['n7', '防止生鏽與保存食物', '五下 單元三'], ['n8', '揭祕動物的世界', '五下 單元四'],
      ['n9', '熱的影響與傳播', '六上 單元一'], ['n10', '多變的天氣', '六上 單元二'], ['n11', '發現大地的奧祕', '六上 單元三'], ['n12', '電磁與生活', '六上 單元四'],
      ['n13', '簡單機械', '六下 單元一'], ['n14', '生活中的聲音', '六下 單元二'], ['n15', '寰宇永續護地球', '六下 單元三']]
  };
  const NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];   // 國一一冊最多 14 節（同 subjects.js）
  // 數學五上（2026-12-07 整冊）、五下起（2026-11-06，math/grade.html）：只列已上線的冊；要跟 math/grade.js 的 BOOKS、subjects.js 的 MG_BOOKS 一致（test/math-grade.test.js 會對）
  // 國一起（g7a…，GRADE_SWITCH_SPEC §1-9）不寫在這裡：從登記檔讀（grades/<年級>-math.js → KidsGrades.entries，ready:true 才列，見 mgBooks）
  const MG_BOOKS = [['g5a', '五上', ['多位小數與加減', '因數與公因數', '倍數與公倍數', '擴分、約分與通分', '多邊形與扇形', '異分母分數的加減', '線對稱圖形', '整數四則運算', '面積', '柱體、錐體和球']], ['g5b', '五下', ['體積', '分數的計算', '容積', '小數的乘法', '大數與折線圖', '整數、小數除以整數', '表面積', '比率與百分率', '時間的乘除', '生活中的大單位']], ['g6a', '六上', ['最大公因數與最小公倍數', '分數除法', '數量關係', '小數除法', '比與比值', '圓周長與扇形周長', '圓面積與扇形面積', '認識速率', '放大圖、縮圖與比例尺']], ['g6b', '六下', ['小數與分數的計算', '速率的應用', '柱體體積與表面積', '基準量與比較量', '怎樣解題', '圓形圖']]];
  // 🌍 地理（2026-11-08，geo/unit.html?u=<單元>；規格 geo/CONTRACT.md）：[id, 標題, 部分]；要跟 subjects.js 的 GEO_UNITS 一樣（test/geo.test.js 會對）。只加不改 id
  //   陣列順序＝畫面順序（卡片編號、課程地圖、錯題分組、每日清單下一組）；12-08a 比例尺 m2 移到地圖技能最後，id 不變（同步、完成紀錄的 key）
  const GEO_UNITS = [['m1', '方位', '地圖技能'], ['m3', '經緯度', '地圖技能'], ['m4', '等高線與地形圖', '地圖技能'], ['m5', '圖例與地圖種類', '地圖技能'], ['m2', '比例尺', '地圖技能'],
    ['t1', '位置與範圍', '臺灣篇'], ['t2', '地形', '臺灣篇'], ['t3', '氣候', '臺灣篇'], ['t4', '河川與水資源', '臺灣篇'], ['t5', '縣市與區域', '臺灣篇'], ['t6', '人口與產業分布', '臺灣篇'],
    ['w1', '亞洲', '世界篇'], ['w2', '歐洲', '世界篇'], ['w3', '非洲', '世界篇'], ['w4', '北美洲', '世界篇'], ['w5', '南美洲', '世界篇'], ['w6', '大洋洲', '世界篇'], ['w7', '南極洲', '世界篇']];
  const mmCells = k => MM_UNITS[k].map((x, i) => ({ key: `mm:${k}:${x[0]}`, group: x[2] ? x[2].split(' ')[0] : '五上', title: `${x[2] || '單元' + NUMS[i]}　${x[1]}`, href: `index.html#s/${k}/${x[0]}` }));
  // 天平內建 8 題（要跟 math/balance.html 的 BUILTIN 一樣，smoke 會對）
  const BAL = ['x+5=12', 'x−3=9', '12+x=20', 'x+8−2=15', '(x+3)−2=10', '(x−5)+4=12', 'x−(6−2)=7', 'x+(10−4)=15'];
  const SD_LV = [['l20', '20 以內'], ['l100', '100 以內'], ['l3d', '三位數'], ['tri', '三個數']];
  const GW_LV = [['basic', '基本'], ['adv', '進階']];
  // 倍數與公倍數：練習題型（要跟 math/multiples.js 的 GROUPS 一樣，test 會對）；乘法快算：要達標的挑戰題型與門檻
  const MP_G = [['circle', '圈圈看'], ['both', '想一想'], ['fill', '填填看'], ['lcm', '最小公倍數'], ['word', '應用題'], ['lit', '素養題']];
  // 分數比較大小：練習題型（要跟 math/fraction.js 的 GROUPS 一樣，test 會對）
  const FR_G = [['basic', '同分母・同分子'], ['bench', '跟 1、跟一半比'], ['lcd', '通分再比'], ['red', '先約分再比'], ['mix', '假分數・帶分數']];
  // MX_SEC：各題型「平均每題秒數」門檻（沒列的題型用 MX_SEC0）；二位×二位 20 秒（Yoda 2026-10-21）；三位×二位 30 秒（2026-12-01，只是挑戰結果的達標記號，不算單元完成）
  const MX_REQ = [['d21', '二位數×一位數'], ['d22', '二位數×二位數']], MX_ACC = 90, MX_SEC = { d21: 10, d22: 20, d32: 30 }, MX_SEC0 = 10, MX_N = 20;
  const mxSec = lv => MX_SEC[lv] || MX_SEC0;
  const mxPass = (acc, sec, lv) => num(acc) != null && num(sec) != null && +acc >= MX_ACC && +sec <= mxSec(lv);
  const AI = [['hallucinate', 'AI 會唬爛', '🤥'], ['ask-well', '怎麼問得好', '💬'], ['secrets', '秘密不能說', '🔒']];
  const SCRATCH = ['怪物沿 S 形路線走到城堡', '分身變出一串怪物＋生命＋失敗畫面', '高台／低地塔位＋點擊蓋塔＋金錢', '自製走路積木＋怪物血量＋打倒得錢',
    '開始按鈕＋波次＋勝利畫面＋清場', '加料①：蓋兵營＋派小兵站崗', '加料②：小兵擋怪互打＋兵營補兵'];

  // ---------- 小工具 ----------
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  // 🎓 年級（grades.js；沒載入＝跟以前一樣只有國小內容）：呼叫時才讀 root.KidsGrades（載入順序不限）
  //   iframe 裡的單元頁（math/grade.html、mindmap/science7.html）沒載 grades.js：借首頁那份（同 grade.html KG()；跨網域讀不到＝沒有）
  const KG = () => { let G = root.KidsGrades; try { if (!(G && G.entries) && root.top && root.top !== root) G = root.top.KidsGrades; } catch (e) { G = null; } return G && G.entries ? G : null; };
  // 數學全部的冊：五上～六下（MG_BOOKS）＋登記檔 ready 的冊（[id, 冊別名, [單元名], 還沒做好的單元, 整冊做完]；國小的冊沒有後兩格＝都做好了）
  const mgBooks = () => { const G = KG(); return MG_BOOKS.concat(G && G.mathBooks ? G.mathBooks().map(b => [b.id, b.name, b.titles, b.wip, b.done]) : []); };
  // 英文課本單元：國小以外年級的冊（七上…）要等登記檔 ready 才列（ready:false＝還沒上線，頁面不列；同 subjects.js）
  const tbShown = u => { const G = KG(); if (!G) return true; const t = G.bookTrack(u.book || ''); return t === 'G5' || G.ready('english', t); };
  const num = x => (x !== null && x !== '' && isFinite(+x) ? +x : null);
  const listText = (xs, n) => (xs.length > n ? xs.slice(0, n).join('、') + ` 等 ${xs.length} 個` : xs.join('、'));
  function result(checks, any) {
    const allOk = checks.length > 0 && checks.every(c => c.ok);
    const status = allOk ? 'done' : any ? 'doing' : 'todo';
    const pct = status === 'done' ? 100 : status === 'todo' ? 0 : Math.min(99, Math.round(checks.reduce((s, c) => s + (c.ok ? 1 : Math.max(0, Math.min(1, c.p || 0))), 0) / checks.length * 100));
    return { status, pct, checklist: checks.map(c => ({ label: c.label, ok: !!c.ok, detail: c.detail || '' })) };
  }
  // 分數門檻的一項：best＝最佳一輪 %（沒有＝null）
  function scoreCheck(label, best, what) {
    const b = num(best);
    if (b == null) return { label, ok: false, p: 0, detail: `還沒有紀錄：做完一整輪${what || ''}，答對 ${PASS}% 以上` };
    return b >= PASS ? { label, ok: true, p: 1, detail: `最佳一輪 ${b}%` } : { label, ok: false, p: 0, detail: `最佳一輪 ${b}%，還差一點：要 ${PASS}% 以上` };
  }

  // ---------- 儲存（kids_done）的更新：record 回傳新的物件（不改原本的）----------
  // sec：tb（考試分數）、czFirst／qz（心智圖考考自己第一次答對率／練習題 %，key＝'<科>:<單元>'；cz＝舊版的含重答答對率，只為相容留著）、sd／gw（難度的最佳 %）、bal／ai（第一次的時間）
  function record(store, sec, key, val, now) {
    const s = SM.normDone(store), t = Math.max(1, Math.floor(+now || Date.now())), v = Math.max(0, Math.min(100, Math.round(+val || 0)));
    key = String(key || '');
    if (sec === 'tb') { const p = s.tb[key]; s.tb[key] = { best: Math.max(p ? p.best : 0, v), last: v, at: SM.stamp(p && p.at, t) }; }   // at 只拿來比「最近一次」：比上一次晚（別台時鐘快也不會蓋掉這次）
    else if (sec === 'cz' || sec === 'czFirst' || sec === 'qz') { const p = Object.assign({}, s.mm[key]); p[sec] = Math.max(p[sec] == null ? 0 : p[sec], v); s.mm[key] = p; }
    else if (sec === 'sd' || sec === 'gw') s[sec][key] = Math.max(s[sec][key] == null ? 0 : s[sec][key], v);
    else if (sec === 'bal' || sec === 'ai' || sec === 'zh' || sec === 'cy') { if (!s[sec][key]) s[sec][key] = t; }   // zh／cy：國語閱讀／成語第一次完成的時間（val 不用）
    else if (sec === 'fr') s.fr[key] = Math.max(s.fr[key] == null ? 0 : s.fr[key], v);
    else if (sec === 'mp') s.mp[key] = Math.max(s.mp[key] == null ? 0 : s.mp[key], v);
    else if (sec === 'mg') s.mg[key] = Math.max(s.mg[key] == null ? 0 : s.mg[key], v);   // 五下～六下：'<單元>q'／'<單元>t'／'<冊>R'
    else if (sec === 'geo') s.geo[key] = Math.max(s.geo[key] == null ? 0 : s.geo[key], v);   // 地理：'<單元>p1'～'p3' 練習各組最佳 %、'<單元>t' 測驗最高分
    else if (sec === 'mx') {   // val＝{acc:%, sec:平均每題秒數}；同一輪 acc ≥ 90 且 sec ≤ 該題型門檻（mxSec）才記 ok
      const o = val && typeof val === 'object' ? val : {}, acc = Math.max(0, Math.min(100, Math.round(+o.acc || 0))), sp = Math.max(1, Math.round((+o.sec || 0) * 10)), p = s.mx[key] || {};
      const n = { acc: Math.max(p.acc == null ? 0 : p.acc, acc) }; n.sp = p.sp ? Math.min(p.sp, sp) : sp;
      const ok = p.ok || (mxPass(acc, sp / 10, key) ? t : 0); if (ok) n.ok = ok;
      s.mx[key] = n;
    }
    else return s;
    return SM.normDone(s);
  }

  // ---------- 英文課本單元 ----------
  // 本課要學會的項目（照各資料檔的 tb 標記；文法不算）：[{id, kind, label, qp}]；qp＝這個項目的題號開頭（看有沒有練過）
  function tbItems(D, unitId, KE) {
    const has = x => (x.tb || []).includes(unitId), out = [];
    (D.words || []).filter(has).forEach(w => out.push({ id: KE.wordItemId(w), kind: 'word', label: w.w, qp: 'w:' + KE.wordKey(w) + ':' }));
    (D.phrases || []).filter(has).forEach(p => out.push({ id: KE.phraseItemId(p), kind: 'phrase', label: p.p, qp: 'ph:' + p.id + ':' }));
    (D.patterns || []).filter(has).forEach(p => out.push({ id: KE.patternItemId(p), kind: 'pattern', label: p.pattern, qp: 'p:' + p.id + ':' }));
    return out;
  }
  const isLearned = (learned, id) => { const x = obj(learned)[id]; return !!(x && x.at); };
  // 有沒有練過（作答紀錄 ke_log、壓縮過的 ke_agg 裡有本課的題號）
  function touchedTb(unitId, items, log, agg) {
    const pre = ['tb:' + unitId + ':'].concat(items.map(x => x.qp)), hit = id => typeof id === 'string' && pre.some(p => id.indexOf(p) === 0);
    return (Array.isArray(log) ? log : []).some(e => e && hit(e.id)) || Object.keys(obj(agg)).some(hit);
  }
  const KIND = { word: ['單字', '個'], phrase: ['片語', '個'], pattern: ['句型', '個'] };
  function tbUnit(unitId, items, ctx) {
    const learned = obj(ctx.learned), exam = SM.normDone(ctx.done).tb[unitId] || null;
    const checks = [];
    ['word', 'phrase', 'pattern'].forEach(k => {
      const xs = items.filter(x => x.kind === k); if (!xs.length) return;
      const ok = xs.filter(x => isLearned(learned, x.id)), miss = xs.filter(x => !isLearned(learned, x.id)).map(x => x.label), [name, u] = KIND[k];
      checks.push({ label: `本課${name}都學會了（${ok.length}/${xs.length}）`, ok: !miss.length, p: ok.length / xs.length,
        detail: miss.length ? `還沒 ⭐ 學會：${listText(miss, 6)}` : `${xs.length} ${u}都學會了` });
    });
    checks.push(exam
      ? (exam.best >= PASS ? { label: `考試 ${PASS} 分以上`, ok: true, p: 1, detail: `最高 ${exam.best} 分（最近一次 ${exam.last} 分）` }
        : { label: `考試 ${PASS} 分以上`, ok: false, p: 0, detail: `最高 ${exam.best} 分（最近一次 ${exam.last} 分），要考到 ${PASS} 分以上` })
      : { label: `考試 ${PASS} 分以上`, ok: false, p: 0, detail: '還沒有考試紀錄：到 📝 考試考一次' });
    const any = items.some(x => isLearned(learned, x.id)) || !!exam || touchedTb(unitId, items, ctx.log, ctx.agg);
    return result(checks, any);
  }

  // ---------- 社會／自然心智圖單元 ----------
  const CZ_LABEL = `考考自己一輪第一次就答對 ${PASS}% 以上`;
  function mmUnit(subj, uid, ctx) {
    const key = subj + ':' + uid, p = obj(obj(ctx.mm)[key]), pa = obj(p.passedAt), d = obj(SM.normDone(ctx.done).mm[key]);
    const passed = [1, 2, 3, 4].filter(l => num(pa[l]) != null), miss = [1, 2, 3, 4].filter(l => num(pa[l]) == null);
    const checks = [
      { label: '背架構第 1～4 關都過關', ok: !miss.length, p: passed.length / 4, detail: miss.length ? `已過 ${passed.length}/4 關，還差第 ${miss.join('、')} 關` : '4 關都過了' },
      d.czFirst == null && d.cz != null
        ? { label: CZ_LABEL, ok: false, p: 0, detail: `以前的紀錄算進了「再答一次」才答對的格子，不算：再做一整輪考考自己，第一次就答對 ${PASS}% 以上` }
        : scoreCheck(CZ_LABEL, d.czFirst, '考考自己（全部空格都作答完）'),
      scoreCheck('練習題一輪答對 80% 以上', d.qz, '練習題')
    ];
    const b = obj(obj(ctx.mmBlanks)[key]);
    const any = passed.length > 0 || Object.keys(obj(p.best)).length > 0 || d.cz != null || d.czFirst != null || d.qz != null || (+b.sess > 0) || Object.keys(obj(b.w)).length > 0 || Object.keys(obj(b.a)).length > 0;
    return result(checks, any);
  }
  // 🔬 國一自然（mm:science:g7a3，G7_SCIENCE_SPEC §0-4、§7-3）：規則同上，紀錄改讀 kids_jh_sc.u[單元]（ctx.jhsc；lv＝背架構過了幾關、cz＝考考自己第一次答對 %、qz＝練習題 %；同 mindmap.js jDone）
  function jsUnit(uid, ctx) {
    const r = obj(obj(obj(ctx.jhsc).u)[uid]), lv = Math.min(4, Math.max(0, Math.floor(+r.lv || 0)));
    const checks = [{ label: '背架構第 1～4 關都過關', ok: lv >= 4, p: lv / 4, detail: lv >= 4 ? '4 關都過了' : `已過 ${lv}/4 關` },
      scoreCheck(CZ_LABEL, r.cz, '考考自己（全部空格都作答完）'), scoreCheck('練習題一輪答對 80% 以上', r.qz, '練習題')];
    return result(checks, lv > 0 || r.cz != null || r.qz != null || r.test != null || Object.keys(obj(r.ok)).length > 0);
  }

  // ---------- 數學 ----------
  function balance(ctx) {
    const s = SM.normDone(ctx.done).bal, ok = BAL.map((q, i) => !!s['b' + (i + 1)]), n = ok.filter(Boolean).length;
    const miss = BAL.map((q, i) => (ok[i] ? null : `第 ${i + 1} 題 ${q}`)).filter(Boolean);
    return result([{ label: `8 題內建題的「換你算算看」都算對過（${n}/8）`, ok: n === 8, p: n / 8, detail: miss.length ? `還差：${listText(miss, 4)}` : '8 題都算對過了' }], n > 0);
  }
  function shortDiv(ctx) {
    const s = SM.normDone(ctx.done).sd;
    return result(SD_LV.map(([k, t]) => scoreCheck(`換你算「${t}」一輪 80% 以上`, s[k], `「${t}」的換你算（5 題）`)), SD_LV.some(([k]) => s[k] != null));
  }
  function gcdWord(ctx) {
    const s = SM.normDone(ctx.done).gw;
    return result(GW_LV.map(([k, t]) => scoreCheck(`應用題「${t}」一輪 80% 以上`, s[k], `「${t}」應用題（5 題）`)), GW_LV.some(([k]) => s[k] != null));
  }
  // 考試：隨機考卷（test）、練習卷第一回（p1）、第二回（p2）任何一份最高分 ≥ 80 就算（Yoda 2026-10-21：選寬鬆者）
  const MP_EXAM = [['test', '隨機考卷'], ['p1', '練習卷第一回'], ['p2', '練習卷第二回']];
  function multiples(ctx) {
    const s = SM.normDone(ctx.done).mp, got = MP_EXAM.filter(([k]) => s[k] != null), t = got.length ? Math.max(...got.map(([k]) => s[k])) : null;
    const each = got.length ? `（${got.map(([k, n]) => `${n} ${s[k]} 分`).join('、')}）` : '', label = `📝 考試 ${PASS} 分以上（隨機考卷或任一回練習卷）`;
    const checks = MP_G.map(([k, n]) => scoreCheck(`✏️ 練習「${n}」一輪 ${PASS}% 以上`, s[k], `「${n}」練習`));
    checks.push(t == null ? { label, ok: false, p: 0, detail: '還沒有考試紀錄：到 📝 考試考一份（隨機考卷或練習卷）' }
      : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分${each}` } : { label, ok: false, p: 0, detail: `最高 ${t} 分${each}，任何一份要考到 ${PASS} 分以上` });
    return result(checks, Object.keys(s).length > 0);
  }
  function fraction(ctx) {
    const s = SM.normDone(ctx.done).fr, t = num(s.test), label = `📝 考試 ${PASS} 分以上`;
    const checks = FR_G.map(([k, n]) => scoreCheck(`✏️ 練習「${n}」一輪 ${PASS}% 以上`, s[k], `「${n}」練習`));
    checks.push(t == null ? { label, ok: false, p: 0, detail: '還沒有考試紀錄：到 📝 考試考一次' } : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分` } : { label, ok: false, p: 0, detail: `最高 ${t} 分，要考到 ${PASS} 分以上` });
    return result(checks, Object.keys(s).length > 0);
  }
  // 五下～六下單元（mg:<單元>）：✏️ 練習一輪（15 題）≥ 80%＋📝 單元測驗（20 題）≥ 80 分；總複習（mg:<冊>R）：30 題 ≥ 80 分
  function mgUnit(uid, ctx) {
    const s = SM.normDone(ctx.done).mg, t = num(s[uid + 't']), label = `📝 單元測驗 ${PASS} 分以上`;
    const checks = [scoreCheck(`✏️ 練習一輪答對 ${PASS}% 以上`, s[uid + 'q'], '練習（15 題）'),
      t == null ? { label, ok: false, p: 0, detail: '還沒有測驗紀錄：到 📝 單元測驗考一次（20 題）' } : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分` } : { label, ok: false, p: 0, detail: `最高 ${t} 分，要考到 ${PASS} 分以上` }];
    return result(checks, s[uid + 'q'] != null || t != null);
  }
  function mgReview(bid, ctx) {
    const t = num(SM.normDone(ctx.done).mg[bid + 'R']), label = `📝 總複習 ${PASS} 分以上`;
    return result([t == null ? { label, ok: false, p: 0, detail: '還沒有紀錄：做一次總複習（30 題）' } : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分` } : { label, ok: false, p: 0, detail: `最高 ${t} 分，要考到 ${PASS} 分以上` }], t != null);
  }
  // 🌍 地理（geo:<單元>）：✏️ 練習 3 組（每組 10 題）各有一輪 ≥ 80%＋📝 單元測驗（10 題）≥ 80 分
  function geoUnit(uid, ctx) {
    const s = SM.normDone(ctx.done).geo, t = num(s[uid + 't']), label = `📝 單元測驗 ${PASS} 分以上`;
    const checks = [1, 2, 3].map(g => scoreCheck(`✏️ 練習第 ${g} 組一輪答對 ${PASS}% 以上`, s[uid + 'p' + g], `第 ${g} 組練習（10 題）`));
    checks.push(t == null ? { label, ok: false, p: 0, detail: '還沒有測驗紀錄：到 📝 測驗考一次（10 題）' } : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分` } : { label, ok: false, p: 0, detail: `最高 ${t} 分，要考到 ${PASS} 分以上` });
    return result(checks, [1, 2, 3].some(g => s[uid + 'p' + g] != null) || t != null);
  }
  function multiply(ctx) {
    const s = SM.normDone(ctx.done).mx;
    const checks = MX_REQ.map(([k, n]) => {
      const r = s[k], sec = mxSec(k), label = `⏱️ 挑戰「${n}」一輪 ${MX_ACC}% 以上、平均每題 ${sec} 秒內`;
      if (!r) return { label, ok: false, p: 0, detail: `還沒有挑戰紀錄：做完一輪 ${MX_N} 題的挑戰` };
      const best = `最佳 ${r.acc}%` + (r.sp ? `、最快平均 ${(r.sp / 10).toFixed(1)} 秒` : '');
      return r.ok ? { label, ok: true, p: 1, detail: `達標了（${best}）` } : { label, ok: false, p: 0, detail: `${best}；同一輪要答對 ${MX_ACC}% 以上，而且平均每題 ${sec} 秒內` };
    });
    return result(checks, Object.keys(s).length > 0);
  }
  // ---------- 國語〈閱讀素養〉：每一級（L1～L4）一個單元，目錄 data.zhCatalog（chinese/data/catalog.js）；一篇完成＝kids_done.zh 有它（reading.js 判：自動判分 ≥ 70%＋開放題都寫）----------
  const ZH_LV = { 1: '讀懂字面', 2: '推論理解', 3: '長文＋跨領域', 4: '多文本與深度思考' };
  function zhLevel(lv, data, ctx) {
    const ids = (data.zhCatalog || []).filter(c => c.lv === lv).map(c => c.id), s = SM.normDone(ctx.done).zh, n = ids.filter(id => s[id]).length, t = ids.length;
    return result([{ label: `L${lv} 的 ${t} 篇都完成（${n}/${t}）`, ok: t > 0 && n === t, p: t ? n / t : 0, detail: n ? `已完成 ${n} 篇，還差 ${t - n} 篇` : '還沒有完成的文章：自動判分題答對 70% 以上、想一想都寫了，就完成一篇' }], n > 0);
  }
  // ---------- 國語〈成語故事〉：cy:L1～L4（該級成語都完成）、cy:U1～U10（單元測驗通過）；目錄 data.cyCatalog ----------
  const CY_LV = { 1: '常用寓言', 2: '歷史故事', 3: '寓意加深', 4: '分辨用法' };
  function cyLevel(lv, data, ctx) {
    const ids = ((data.cyCatalog || {}).idioms || []).filter(c => c.lv === lv && c.ready !== false).map(c => c.id), s = SM.normDone(ctx.done).cy, n = ids.filter(id => s[id]).length, t = ids.length;
    return result([{ label: `L${lv} 的 ${t} 個成語都完成（${n}/${t}）`, ok: t > 0 && n === t, p: t ? n / t : 0, detail: n ? `已完成 ${n} 個，還差 ${t - n} 個` : '還沒有完成的成語：閱讀題＋練習題答對 70% 以上、想一想都寫了，就完成一個' }], n > 0);
  }
  function cyUnit(k, ctx) {
    const at = SM.normDone(ctx.done).cy['cyu' + String(k).padStart(2, '0')];
    return result([{ label: `第 ${k} 單元測驗通過`, ok: !!at, p: at ? 1 : 0, detail: at ? '已通過（答對 70% 以上）' : '單元的 10 個成語都完成後，做單元測驗答對 70% 以上' }], !!at);
  }
  // ---------- 📙 國中國文（jc:<單元>，JH_CHINESE_SPEC §6；紀錄在 kids_jh_zh，不在 kids_done）----------
  // 完成＝JC.unitDone（chinese/jh/jh-core.js）：練習一輪 ≥ 80%＋單元測驗 ≥ 80；自學（z）只看練習。首頁沒載 jh-core.js → 同一條規則（test/completion.test.js 對過一致）
  const JCx = () => root.JC || (typeof require === 'function' ? (() => { try { return require('./chinese/jh/jh-core.js'); } catch (e) { return null; } })() : null);
  const jcDone = (r, kind) => { const J = JCx(); return J ? J.unitDone(r, kind) : (+r.best || 0) >= PASS && (kind === 'z' || (+r.test || 0) >= PASS); };
  const jhzh = ctx => obj(ctx.jhzh);   // kids_jh_zh（kids-done.js ctx() 帶進來）
  const JC_NO = { y: '語文常識', z: '自學' };
  const jcNo = uid => { const m = /-([uyz])(\d{1,2})$/.exec(uid) || []; return m[1] === 'u' ? `第 ${m[2]} 課` : (JC_NO[m[1]] || '') + (NUMS[m[2] - 1] || ''); };
  function jcUnit(uid, kind, ctx) {
    const r = obj(obj(jhzh(ctx).u)[uid]), t = num(r.test), label = `📝 單元測驗 ${PASS} 分以上`;
    const checks = [scoreCheck(`✏️ 練習一輪答對 ${PASS}% 以上`, r.best, kind === 'z' ? '練習（10 題）' : '練習（15 題）')];
    if (kind !== 'z') checks.push(t == null ? { label, ok: false, p: 0, detail: '還沒有測驗紀錄：到 📝 單元測驗考一次（20 題）' } : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分` } : { label, ok: false, p: 0, detail: `最高 ${t} 分，要考到 ${PASS} 分以上` });
    const res = result(checks, r.best != null || t != null || +r.n > 0 || Object.keys(obj(r.ok)).length > 0);
    if (jcDone(r, kind)) { res.status = 'done'; res.pct = 100; }   // 完成以 JC.unitDone 為準（checks 只是給孩子看的說明）
    return res;
  }
  // 每冊完成度＝已完成單元數 ÷ 15（一冊 15 個單元；book＝登記檔的冊 {units:[[單元id, 課名]]}）
  function jcBook(book, ctx) {
    const us = (obj(book).units || []).map(u => u[0]), done = us.filter(id => jcDone(obj(obj(jhzh(ctx || {}).u)[id]), (/-([uyz])\d/.exec(id) || [])[1])).length, total = us.length || 15;
    return { done, total, pct: Math.round(done / total * 100) };
  }
  // 登記檔 ready 的冊（grades/j1-chinese.js、j2-chinese.js；books[].ready 沒寫＝跟著登記檔）：[{e, b}]
  const jcBooks = () => { const G = KG(); return G ? G.entries('chinese').flatMap(e => (e.books || []).filter(b => (G.bookReady ? G.bookReady(e, b) : e.ready)).map(b => ({ e, b }))) : []; };
  const JC_PUB = { hl: '翰林', kh: '康軒', ny: '南一' };

  // ---------- 🌏 國一社會（s7:<單元>，G7_SOCIAL_SPEC §0-5；紀錄在 kids_jh_so.done（ctx.jhso），不在 kids_done）----------
  // 完成＝S7.unitDone（social7/s7-core.js）：練習 3 組各 ≥ 80%＋單元測驗 ≥ 80。首頁沒載 s7-core.js → 同一條規則（test/completion.test.js 對過一致）
  const S7x = () => root.S7 || (typeof require === 'function' ? (() => { try { return require('./social7/s7-core.js'); } catch (e) { return null; } })() : null);
  const s7Done = (d, uid) => { const S = S7x(); return S ? S.unitDone(d, uid) : ['p1', 'p2', 'p3', 't'].every(k => (+d[uid + k] || 0) >= PASS); };
  function s7Unit(uid, ctx) {
    const d = obj(obj(ctx.jhso).done), t = num(d[uid + 't']), label = `📝 單元測驗 ${PASS} 分以上`;
    const checks = [1, 2, 3].map(g => scoreCheck(`✏️ 練習第 ${g} 組一輪答對 ${PASS}% 以上`, d[uid + 'p' + g], `第 ${g} 組練習（10 題）`));
    checks.push(t == null ? { label, ok: false, p: 0, detail: '還沒有測驗紀錄：到 📝 單元測驗考一次（15 題）' } : t >= PASS ? { label, ok: true, p: 1, detail: `最高 ${t} 分` } : { label, ok: false, p: 0, detail: `最高 ${t} 分，要考到 ${PASS} 分以上` });
    const res = result(checks, ['p1', 'p2', 'p3', 't'].some(k => d[uid + k] != null));
    if (s7Done(d, uid)) { res.status = 'done'; res.pct = 100; }
    return res;
  }
  // 國一社會、自然的冊（登記檔 ready 才進課程地圖；GRADE_SWITCH_SPEC §1-3）
  const jhBooks = subj => { const G = KG(); return G ? G.entries(subj).flatMap(e => (e.books || []).filter(b => (G.bookReady ? G.bookReady(e, b) : e.ready))) : []; };   // 一冊一冊開（同國文 jcBooks、subjects.js）
  const s7Cells = () => jhBooks('social').flatMap(b => (b.units || []).map(u => ({ key: 's7:' + u[0], group: b.name, title: u[1], href: `index.html#s/social/s7-${u[0]}/learn` })));
  const sc7Cells = () => jhBooks('science').flatMap(b => (b.units || []).map(u => ({ key: 'mm:science:' + u[0], group: b.name, title: `${u[2] || b.name}　${u[1]}`, href: `index.html#s/science/${u[0]}` })));

  // ---------- AI ----------
  function aiPage(pg, ctx) {
    const at = SM.normDone(ctx.done).ai[pg];
    return result([{ label: '從頭玩到看結果一次', ok: !!at, p: at ? 1 : 0, detail: at ? '玩完了' : '還沒有玩完的紀錄：按「開始挑戰」一路玩到看結果' }], !!at);
  }
  // ---------- Scratch（kids_scratch_done：'<會員>|scratch-td:L<n>'：時間；只讀）----------
  function scratchDone(scratch, n) { const re = new RegExp('(^|\\|)scratch-td:(L|lesson)' + n + '$'); return Object.keys(obj(scratch)).some(k => re.test(k) && obj(scratch)[k]); }
  function scratchLesson(n, ctx) {
    const ok = scratchDone(ctx.scratch, n);
    return result([{ label: '講義最後按了「我完成了」', ok, p: ok ? 1 : 0, detail: ok ? '完成了' : '做完這堂的遊戲後，到講義最下面按「我完成了」' }], ok);
  }

  // ---------- 單一單元（key）----------
  // data＝{textbook, words, phrases, patterns, KE}（只有英文課本單元要）；ctx＝{learned, log, agg, done, mm, mmBlanks, scratch, jhzh, jhso, jhsc}
  function evaluate(key, data, ctx) {
    data = data || {}; ctx = ctx || {};
    let m;
    if ((m = /^tb:(.+)$/.exec(key))) return tbUnit(m[1], tbItems(data, m[1], data.KE), ctx);
    if ((m = /^mm:science:(g[7-9][ab]\d{1,2})$/.exec(key))) return jsUnit(m[1], ctx);
    if ((m = /^mm:(social|science):(.+)$/.exec(key))) return mmUnit(m[1], m[2], ctx);
    if ((m = /^s7:(g[7-9][ab][ghc]\d)$/.exec(key))) return s7Unit(m[1], ctx);
    if (key === 'math:balance') return balance(ctx);
    if (key === 'math:sd') return shortDiv(ctx);
    if (key === 'math:gw') return gcdWord(ctx);
    if (key === 'math:mul') return multiples(ctx);
    if (key === 'math:mx') return multiply(ctx);
    if (key === 'math:frc') return fraction(ctx);
    if ((m = /^mg:(g[5-9][ab])R$/.exec(key))) return mgReview(m[1], ctx);   // 國一 g7a／g7b 起同一套（GRADE_SWITCH_SPEC §1-9）
    if ((m = /^mg:(g[5-9][ab]\d{1,2})$/.exec(key))) return mgUnit(m[1], ctx);
    if ((m = /^geo:([mtw]\d)$/.exec(key)) && GEO_UNITS.some(x => x[0] === m[1])) return geoUnit(m[1], ctx);
    if ((m = /^ai:(.+)$/.exec(key))) return aiPage(m[1], ctx);
    if ((m = /^zh:L([1-4])$/.exec(key))) return zhLevel(+m[1], data, ctx);
    if ((m = /^cy:L([1-4])$/.exec(key))) return cyLevel(+m[1], data, ctx);
    if ((m = /^cy:U([1-9]|[12]\d|30)$/.exec(key))) return cyUnit(+m[1], ctx);
    if ((m = /^scratch:(\d)$/.exec(key))) return scratchLesson(+m[1], ctx);
    if ((m = /^jc:((?:hl|kh|ny)-g[7-9][ab]-([uyz])\d{1,2})$/.exec(key))) return jcUnit(m[1], m[2], ctx);
    return null;
  }

  // ---------- 課程地圖：各科的單元清單＋狀態＋整體完成率 ----------
  // 🎓 課程地圖照年級（12-03 拍板：全部畫、不隱藏）：目前檢視不是五年級時，有那個年級單元的科排前面（其他照原順序）；五年級檢視＝跟以前一模一樣
  function catalog(data) {
    const all = catalog0(data), G = KG(), v = G && G.view ? G.view() : 'G5';
    if (v === 'G5') return all;
    const has = s => s.units.some(u => G.trackOf(s.k, u.key) === v);
    return all.filter(has).concat(all.filter(s => !has(s)));
  }
  function catalog0(data) {
    const tb = ((data && data.textbook) || []).filter(tbShown), zh = (data && data.zhCatalog) || [], cy = (((data && data.cyCatalog) || {}).idioms || []).filter(c => c.ready !== false), cyU = [...new Set(cy.map(c => c.unit))];
    return (zh.length ? [{ k: 'chinese', name: '國語閱讀', icon: '📚', units: [1, 2, 3, 4].map(lv => ({ key: 'zh:L' + lv, title: `L${lv}　${ZH_LV[lv]}`, sub: `${zh.filter(c => c.lv === lv).length} 篇`, href: 'index.html#s/chinese/reading' })) }] : []).concat(cy.length ? [{ k: 'idioms', name: '成語故事', icon: '📜',
      units: [1, 2, 3, 4].map(lv => ({ key: 'cy:L' + lv, title: `L${lv}　${CY_LV[lv]}`, sub: `${cy.filter(c => c.lv === lv).length} 個成語`, href: 'index.html#s/chinese/idioms' }))
        .concat(cyU.map(k => ({ key: 'cy:U' + k, title: `第 ${k} 單元　${cy.filter(c => c.unit === k).map(c => c.word).slice(0, 2).join('、')}…`, href: 'index.html#s/chinese/idioms' }))) }] : []).concat(jcCat()).concat([
      { k: 'english', name: '英文課本', icon: '📘', units: tb.map(u => ({ key: 'tb:' + u.id, group: u.book || '', title: u.title.replace(/^[五六七八九][上下] /, ''), sub: u.theme || '', href: `index.html#tb/${u.id}/learn` })) },
      { k: 'social', name: '社會', icon: '🌏', units: mmCells('social').concat(s7Cells()) },
      { k: 'science', name: '自然', icon: '🔬', units: mmCells('science').concat(sc7Cells()) },
      { k: 'math', name: '數學', icon: '🔢', units: [
        { key: 'math:balance', group: '五上', title: '天平解方程式', href: 'index.html#s/math/balance' },
        { key: 'math:sd', group: '五上', title: '短除法：換你算', href: 'index.html#s/math/short-division' },
        { key: 'math:gw', group: '五上', title: '短除法：應用題', href: 'index.html#s/math/short-division-word' },
        { key: 'math:mul', group: '五上', title: '倍數與公倍數', href: 'index.html#s/math/multiples' },
        { key: 'math:mx', group: '五上', title: '乘法快算', href: 'index.html#s/math/multiply' },
        { key: 'math:frc', group: '五上', title: '分數比較大小', href: 'index.html#s/math/fraction' }].concat(mgBooks().flatMap(([b, g, ts, w, done]) =>   // 國一起的冊從登記檔讀（mgBooks）；2026-12-07 五上整冊進 MG_BOOKS（mg:g5a1～g5a10＋mg:g5aR，接在上面 6 個舊頁面後面）
        ts.map((t, i) => ({ key: `mg:${b}${i + 1}`, group: g, title: `單元${NUMS[i]}　${t}`, href: `index.html#s/math/${b}${i + 1}` })).filter((u, i) => !(w && w[i])).concat(done === false ? [] : [{ key: `mg:${b}R`, group: g, title: `${g}總複習`, href: `index.html#s/math/${b}r` }]))) },
      { k: 'geo', name: '地理', icon: '🌍', units: GEO_UNITS.map(([id, t, g]) => ({ key: 'geo:' + id, group: g, title: t, href: `index.html#s/geo/${id}` })) },
      { k: 'ai', name: 'AI', icon: '🤖', units: AI.map(([id, t, i]) => ({ key: 'ai:' + id, title: `${i} ${t}`, href: `index.html#s/ai/${id}` })) },
      { k: 'scratch', name: 'Scratch 塔防', icon: '🏰', units: SCRATCH.map((t, i) => ({ key: 'scratch:' + (i + 1), title: `第 ${i + 1} 堂　${t}`, href: `game/scratch-td/web/lesson${i + 1}.html` })) }
    ]);
  }
  // 📙 國文：登記檔 ready 的冊才列（k＝'jc'，跟國語閱讀的 'chinese' 分開，課程地圖 id 不撞）；group＝「七上（翰林）」
  const jcCat = () => { const bs = jcBooks(); return bs.length ? [{ k: 'jc', name: '國文', icon: '📙', units: bs.flatMap(({ b }) => (b.units || []).map(u => ({ key: 'jc:' + u[0], group: `${b.name}（${JC_PUB[b.pub] || b.pub}）`, title: `${jcNo(u[0])}　${u[1]}`, href: `index.html#s/chinese/jc-${u[0]}/learn` }))) }] : []; };
  // 英文題庫（課本以外）：學會百分比，依類別、等級
  // isl＝只算這座島＋共用的項目（12-04；enIsl 判，EN_GRADE_MAP 沒載＝全部照舊）
  function bank(data, ctx, isl) {
    const KE = data.KE, L = obj(ctx.learned), mk = (k, label, icon, href, xs, idOf, lvOf, lvName) => {
      if (isl) xs = xs.filter(x => { const g = enIsl(idOf(x)); return g === 'any' || g === isl; });
      const total = xs.length, done = xs.filter(x => isLearned(L, idOf(x))).length, lvs = [];
      if (lvOf) [...new Set(xs.map(lvOf))].sort((a, b) => a - b).forEach(lv => { const ys = xs.filter(x => lvOf(x) === lv), d = ys.filter(x => isLearned(L, idOf(x))).length; lvs.push({ lv, label: lvName(lv), total: ys.length, learned: d, pct: ys.length ? Math.floor(d / ys.length * 100) : 0 }); });
      return { k, label, icon, href, total, learned: done, pct: total ? Math.floor(done / total * 100) : 0, levels: lvs };
    };
    return [
      // 2026-11-23 等級 1 下架：課程地圖不列（孩子在單字卡看不到、永遠做不完的一組）；路徑＝等級 2、3、進階（國中，含新字）
      // 2026-12-04 年級島：單字、片語只算目前島的主區（KE.island()；node 沒有 KidsGrades＝照舊）
      mk('words', '單字', '🔤', 'index.html#learn/words', (data.words || []).filter(w => (KE.wordInPath ? KE.wordInPath(w, KE.island && KE.island()) : w.lv !== 1)), KE.wordItemId, w => w.lv || 1, lv => (lv === 4 ? '進階（國中）' : '等級 ' + lv)),
      mk('phrases', '片語', '🔗', 'index.html#learn/phrases', (data.phrases || []).filter(p => !KE.phraseIn || KE.phraseIn(p, KE.island())), KE.phraseItemId, p => p.lv || 1, lv => (KE.PHRASE_LV && KE.PHRASE_LV[lv]) || '等級 ' + lv),
      mk('roots', '字根字首', '🧩', 'index.html#learn/roots', data.roots || [], KE.rootItemId),
      mk('grammar', '文法', '📐', 'index.html#learn/grammar', data.grammar || [], KE.grammarItemId),
      mk('patterns', '句型', '💬', 'index.html#learn/patterns', data.patterns || [], KE.patternItemId, p => p.lv || 2, lv => (KE.PATTERN_LV && KE.PATTERN_LV[lv]) || '等級 ' + lv)
    ];
  }
  // isl（12-04 三座年級島，'g5'|'g7'|'g8'）：給了＝島的完成度，各科只留這座島的單元（KidsGrades.only；12-04 再追加：沒有共用、國二島數學不借用國一），沒單元的科拿掉、完成數重算；沒給＝全部（照舊）
  //   篩在這裡、不在 catalog()：kids-lock.js paths() 靠 catalog 排「一冊一條」的鎖路徑，篩了會亂
  function build(data, ctx, isl) {
    const G = isl ? KG() : null, keep = G && G.only ? s => G.only(s.units, u => u.key, { subject: s.k, island: isl }) : s => s.units;
    const subjects = catalog(data).map(s => {
      const units = keep(s).map(u => Object.assign({}, u, evaluate(u.key, data, ctx)));
      return Object.assign({}, s, { units, done: units.filter(u => u.status === 'done').length, total: units.length });
    }).filter(s => !G || s.total);
    const done = subjects.reduce((n, s) => n + s.done, 0), total = subjects.reduce((n, s) => n + s.total, 0);
    return { subjects, done, total, pct: total ? Math.round(done / total * 100) : 0, bank: data.KE ? bank(data, ctx, G && G.only ? isl : '') : [] };
  }
  // 英文題庫項目（word:apple、phrase:…、grammar:g8b-tag…）屬哪座島：冊別前綴交給 KidsGrades.islandOfKey；其他查 window.EN_GRADE_MAP（E、F 包產生）
  //   EN_GRADE_MAP 讀法：islandOf(項目id) 函式，或 EN_GRADE_MAP[項目id]＝島 id／track 碼（陣列取第一個＝主區）；查不到、沒載＝'any'（共用）
  function enIsl(id) {
    const G = KG(); if (!G || !G.islandOfKey) return 'any';
    const k = G.islandOfKey(id), M = root.EN_GRADE_MAP || (root.window && root.window.EN_GRADE_MAP); if (k !== 'any' || !M) return k;
    let v = typeof M.islandOf === 'function' ? M.islandOf(id) : M[id]; v = String((Array.isArray(v) ? v[0] : v) || '');
    const I = (G.ISLANDS || []).find(x => x.id === v || x.track === v); return I ? I.id : 'any';
  }
  const STATUS_TEXT = { done: '✅ 已完成', doing: '🟡 進行中', todo: '⚪ 還沒開始' };
  const statusText = r => (r.status === 'doing' ? `${STATUS_TEXT.doing} ${r.pct}%` : STATUS_TEXT[r.status]);

  const KC = { PASS, MM_UNITS, MG_BOOKS, mgBooks, GEO_UNITS, BAL, SD_LV, GW_LV, MP_G, FR_G, MX_REQ, MX_ACC, MX_SEC, MX_SEC0, MX_N, mxSec, mxPass, AI, SCRATCH, record, tbItems, evaluate, catalog, bank, build, enIsl, statusText, STATUS_TEXT, jcBook, jcBooks, _: { tbUnit, mmUnit, balance, shortDiv, gcdWord, multiples, multiply, fraction, aiPage, scratchLesson, result, s7Unit, jsUnit } };
  if (typeof module !== 'undefined' && module.exports) module.exports = KC;
  root.KidsCompletion = KC;
})(typeof window !== 'undefined' ? window : globalThis);
