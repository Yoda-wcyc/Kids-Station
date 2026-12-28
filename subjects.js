/* subjects.js — 頂列（🏠／← 全部科目＋「我」）、頁面切換（#home 今天、#island/g5|g7|g8|g9 四座年級島（舊 #all 轉址）、#s/… 科目）、科目頁四分頁（📖學 ✏️練 📝考 📕這科錯題）、舊網址轉址。
   2026-12-02 新地圖第 1、2 階段（對照表 _demo/kids-sitemap-v2/MAPPING.md）：拿掉 9 格分頁列；英文的學習頁面還在 app.js（#learn/…、#practice、#tb/…），科目頁由這支畫。
   社會、自然＝心智圖（mindmap/），每單元一張卡（MM_UNITS）。 */
(function () {
  'use strict';
  // 學習島的島（KidsSubjects）；🧩＝收進「探索」的地理、歷史漫畫；AI 小課堂併進 🤖 AI 機器人實驗室（ailab/，整頁開）
  const SUBJ = [{ k: 'chinese', n: '國語', i: '📝' }, { k: 'math', n: '數學', i: '🔢' }, { k: 'social', n: '社會', i: '🌏' }, { k: 'history', n: '歷史漫畫', i: '🧩' }, { k: 'geo', n: '世界地理', i: '🧩' }, { k: 'science', n: '自然', i: '🔬' }, { k: 'english', n: '英文', i: '🔤' }, { k: 'ai', n: 'AI 機器人實驗室', i: '🤖', home: 'ailab/index.html' }, { k: 'game', n: '遊樂園', i: '🎮' }];
  const TABBED = ['chinese', 'math', 'english', 'social', 'science', 'geo', 'history'];   // 有四分頁科目頁的科目
  // 有活動卡片的科目：點卡片 → iframe 開正本頁面（有 href 的卡片改成整頁開，例如勇者島；icon 可放小 SVG）
  const ACTS = {
    // 2026-11-16：英文（港口）的入口清單，只給首頁學習島的說明卡和清單面板用（island.js）；英文頁面本身在 app.js，route() 遇到英文直接交給 app.js
    english: [{ id: 'learn', title: '學習', desc: '單字・片語・字根・文法・句型', icon: '📖', href: '#s/english/learn' },
      { id: 'practice', title: '練習', desc: '自己選題目來挑戰', icon: '🎯', href: '#practice' },
      { id: 'tb', title: '課本進度', desc: () => tbDesc(), icon: '📘', href: '#s/english/learn' },
      { id: 'mistakes', title: '錯題本', desc: '答錯的題目再練一次', icon: '🩹', href: '#s/english/mistakes' },
      { id: 'gept', title: '全民英檢考場', desc: '初級・中級・高級 題型練習與模擬考', icon: '🏅', href: 'gept/index.html' },
      // 2026-11-24：英文閱讀測驗 200 篇（english-reading/；易 → 中 → 難自動排，本機 kids_en_reading；規格 english-reading/SPEC.md）
      { id: 'reading', title: '英文閱讀測驗', desc: () => erDesc(), icon: '📰', href: 'english-reading/index.html' }],
    // 2026-11-01：國語〈閱讀素養 300 篇〉（chinese/reading.html；L1～L4 循序解鎖，規格 kids-member/docs/CHINESE_READING_SPEC.md）
    // 2026-11-01：國語〈成語故事 100〉（chinese/idioms/idioms.html；規格 kids-member/docs/CHINESE_IDIOM_SPEC.md）
    chinese: [{ id: 'reading', title: '閱讀素養 300 篇', desc: () => zhDesc(), icon: '📚', src: 'chinese/reading.html' },
      { id: 'idioms', title: '成語故事 100', desc: () => cyDesc(), icon: '📜', src: 'chinese/idioms/idioms.html' },
      // 2026-11-08：國語〈作文〉（chinese/writing/writing.html；①審題～⑤心智圖可列印，整篇寫在紙上；本機 kids_writing，2026-11-19 起「完成了哪幾題」跟著同步、寫的內容不同步；規格 kids-member/docs/CHINESE_WRITING_SPEC.md）
      { id: 'writing', title: '作文', desc: () => wrDesc(), icon: '✏️', src: 'chinese/writing/writing.html' }],
    math: [{ id: 'balance', title: '天平解方程式', desc: '用天平學加減方程式，可以自己出題，也有括號題', icon: '⚖️', src: 'math/balance.html', dk: 'math:balance', grp: '五上' },
      { id: 'short-division', title: '短除法：最大公因數・最小公倍數', desc: '看短除法一步一步畫，再換你算：公因數、商、互質了停！兩個數、三個數都有，還有生活應用題', icon: '🧮', src: 'math/short-division.html', dk: 'math:sd', grp: '五上' },
      // 課程地圖「短除法：應用題」直接開到 📝 應用題分頁（不另外列卡片）
      { id: 'short-division-word', title: '短除法：應用題', icon: '🧮', src: 'math/short-division.html?tab=word', hidden: true },
      // 2026-10-21：五上單元三〈倍數與公倍數〉（教學／練習／考試）＋〈乘法快算〉（考卷上算錯最多的乘法）
      { id: 'multiples', title: '倍數與公倍數', desc: '五上單元三：倍數判斷、範圍內的倍數、最小公倍數、四種應用題判斷（不超過／比它多／剛好／最少幾包），考試可選隨機考卷或紙本練習卷第一回、第二回（照原卷配分）', icon: '✖️', src: 'math/multiples.html', dk: 'math:mul', grp: '五上' },
      { id: 'multiply', title: '乘法快算', desc: '九九、二位數×一位數、二位數×二位數、三位數×一位數、三位數×二位數：練習有拆解提示和直式格子，挑戰一輪 20 題計時', icon: '⚡', src: 'math/multiply.html', dk: 'math:mx', grp: '五上' },
      // 2026-10-27：五上〈分數比較大小〉（教學／練習／考試）
      { id: 'fraction', title: '分數比較大小', desc: '分數條、數線看懂比大小：同分母、同分子、跟 1 跟一半比、通分、先約分、假分數化帶分數；按 ＞＜＝ 大按鈕，考試一份 100 分', icon: '🍰', src: 'math/fraction.html', dk: 'math:frc', grp: '五上' },
      // 2026-11-09：異分母分數加減（隨機出題，每日清單數學「異分母加減」算這裡的題；不算單元完成，沒有 dk）
      { id: 'fracadd', title: '異分母分數加減', desc: '分母 2～12，真分數、帶分數加減，先通分再約分；一輪 10 題，每次都是新題', icon: '➕', src: 'math/fracadd.html', grp: '五上' },
      // 2026-12-07：🧮 每日四則運算 5 題（五年級主年級的每日清單數學列，kids-daily.js OPS_FROM；題目＝五上單元八 g5a8 的 daily()；入口在每日清單，不列卡片）
      { id: 'ops-daily', title: '每日四則運算 5 題', icon: '🧮', src: 'math/grade.html?daily=ops', hidden: true },
      // 2026-11-24：五上單元七〈線對稱圖形〉先上；2026-12-07 五上整冊進 MG_BOOKS，卡片改由下面 MG_ALL 產生（id g5a1～g5a10、g5ar，src／dk 不變）
      // 2026-11-03：📝 紙本錯題／類題 30 題（入口在數學錯題庫的紙本區，不列卡片）
      { id: 'paper-mk', title: '紙本錯題', icon: '📝', src: 'math/paper.html?mistakes=1', hidden: true },
      { id: 'paper-30', title: '類題 30 題', icon: '🎯', src: 'math/paper.html?set=30', hidden: true },
      { id: 'paper-15', title: '約分通分 15 題', icon: '🧮', src: 'math/paper.html?set=15', hidden: true },
      { id: 'paper-20', title: '期中類題 20 題', icon: '📋', src: 'math/paper.html?set=20', hidden: true },
      { id: 'paper-1517', title: '第15、17題類題 5 題', icon: '📋', src: 'math/paper.html?set=1517', hidden: true },
      // 2026-11-06：🎬 動畫教學 7 段（12-16 加 H～K、12-22 加五下 L～T、六年級 U～AO；國中在 math/anim/reg-g7／g8／g9.js；math/anim.html；看完＝練習答對，記在本機 kids_anim，2026-11-19 起看過哪幾段跟著同步）；anim-a～anim-g＝錯題庫「🎬 看動畫」直接開某一段
      { id: 'anim', title: '動畫教學', desc: () => animDesc(), icon: '🎬', src: 'math/anim.html', grp: '五上' }],
    // 2026-11-02：世界史漫畫（comics/；整頁開，閱讀不用登入；學習幣、完成標示、錯題庫、課程地圖、小助理等還沒接）
    // 2026-11-08：擴成 7 冊 42 話 → 一張卡進目錄頁 comics/index.html（7 冊可收合；上架開關在 comics/catalog.js，這裡不用跟著改）
    // 2026-12-02：💰 小小巴菲特（finance/，整頁開；規格 kids-member/docs/FINANCE_SPEC.md）。只在學習島上有一座島（KidsIslandsExtra），不加分頁列、不加首頁科目卡；12/03 起每日清單有「財商 1 單元」（kids-daily.js FIN_FROM）
    // 12-09a 第一個入口＝下一個該做的單元（以前固定 f1u1）：跟每日清單財商那一列同一個 KidsDaily.finNext（做到一半的 → 沒做過的 → 做過 1 次的；都做滿 2 次＝財商首頁）
    finance: [{ id: 'f1u1', title: '▶ 下一個單元', desc: () => finDesc(), icon: '🛒', get href() { return finHref(); } },
      { id: 'fhome', title: '全部 20 單元＋動手玩', desc: '四級 20 單元（錢從哪裡來、存錢的魔法、讓錢幫你工作、聰明的大人），還有小小老闆、股票小鎮、物價時光機、防詐小偵探', icon: '💰', href: 'finance/index.html' },
      { id: 'jars', title: '三個罐子', desc: '用真的學習幣：花用罐、存錢罐（預估利息）、分享罐（全站一起完成目標）', icon: '🫙', href: 'finance/jars.html' }],
    history: [{ id: 'comics', title: '世界史漫畫《時光搖搖車》', desc: '阿凱和小禾搭時光搖搖車，從古文明一路坐到今天：7 冊 42 話大致照時代順序，每話看完有重點、地圖和 5 題小測驗（陸續上架）', icon: '📖', href: 'comics/index.html' },
      // 2026-12-02：🗺️ 歷史地圖從地理・世界篇搬來歷史漫畫（舊網址 #s/geo/history 照樣開）
      { id: 'map', title: '歷史地圖', icon: '🗺️', desc: '時光搖搖車 42 話發生在哪裡？點地圖上的點，打開那一話的漫畫', src: 'geo/history.html' }],
    // 2026-12-02：AI 小課堂 3 課併進 🤖 AI 機器人實驗室的「📖 觀念課」；這 3 課的網址（#s/ai/<課>）、錯題庫（#s/ai/mistakes）照舊
    ai: [{ id: 'lab', title: 'AI・機器人實驗室', desc: '用積木指揮機器人小方；觀念課：AI 會唬爛、怎麼問得好、秘密不能說', icon: '🤖', href: 'ailab/index.html' },
      { id: 'hallucinate', title: 'AI 會唬爛', desc: 'AI 有時會很有自信地說錯。學會三招不被騙：自己查、問大人、多找一個地方對答案。', icon: '🤥', src: 'ai/hallucinate.html', dk: 'ai:hallucinate' },
      { id: 'ask-well', title: '怎麼問得好', desc: '同一件事，問法不同答案就差很多。練習講清楚、給背景、說形式，讓 AI 真的幫得上忙。', icon: '💬', src: 'ai/ask-well.html', dk: 'ai:ask-well' },
      { id: 'secrets', title: '秘密不能說', desc: '分清楚哪些話可以跟 AI 或網路上的人說，哪些能找到你本人的資料要收好。', icon: '🔒', src: 'ai/secrets.html', dk: 'ai:secrets' }
    ],
    // 2026-11-19：勇者島（hi_*）、方塊世界（hw_*）、小朋友鎮（kids_town*）的存檔不同步（sync.js 不收、game\ 不改），卡片上標「存檔只在這台」
    game: [{ id: 'scratch-td', title: 'Scratch 塔防（7 堂課）', desc: '用 iPad 上的 Scratch，一堂一堂做出自己的塔防遊戲：分身、變數、廣播、自己做的積木都會用到。每堂都能直接下載起始檔。', icon: '🏰', src: 'game/scratch-td/web/index.html' },
      { id: 'hero-island', title: '勇者島', desc: '答題打怪、蓋自己的島、挑戰全站影子對手｜📱 存檔只在這台（不跨裝置同步）', icon: '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" style="display:block;border-radius:12px"><rect width="64" height="64" fill="#EFEBDD"/><polygon points="20,12 24,12 52,64 0,64" fill="#5E8C6A" opacity=".45"/><polygon points="0,54 64,30 64,42 0,64" fill="#26302A"/><rect x="14" y="8" width="4" height="44" fill="#151714"/><polygon points="14,8 30,9 30,12 18,11" fill="#151714"/><circle cx="46" cy="49" r="4" fill="#E0352B"/></svg>', href: 'game/hero-island/' },
    { id: 'hero-world', title: '勇者島 · 方塊世界', desc: '挖礦、合成、蓋房子，用練習賺來的幣買藍圖｜📱 存檔只在這台（不跨裝置同步）', icon: '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" style="display:block;border-radius:12px"><rect width="64" height="64" fill="#EFEBDD"/><polygon points="32,10 54,21 32,32 10,21" fill="#3E6B3A"/><polygon points="10,21 32,32 32,56 10,45" fill="#8A6A48"/><polygon points="54,21 32,32 32,56 54,45" fill="#63492F"/><polygon points="10,21 32,32 32,36 10,25" fill="#3E6B3A"/><polygon points="54,21 32,32 32,36 54,25" fill="#2F5A34"/><circle cx="51" cy="11" r="4" fill="#E0352B"/></svg>', href: 'game/hero-world/' },
    { id: 'kids-town', title: '小朋友鎮', desc: '在小鎮用英文生活：看醫生、點餐、買東西｜📱 存檔只在這台（不跨裝置同步）', icon: '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" style="display:block;border-radius:12px"><rect width="64" height="64" fill="#EFEBDD"/><polygon points="12,30 32,14 52,30" fill="#C2443A"/><rect x="16" y="30" width="32" height="24" fill="#D9A63A"/><rect x="28" y="40" width="8" height="14" fill="#26302A"/><rect x="20" y="35" width="6" height="6" fill="#EFEBDD"/><rect x="38" y="35" width="6" height="6" fill="#EFEBDD"/></svg>', href: 'game/kids-town/' }]
  };
  // 社會、自然：心智圖，每個單元一張卡 → iframe 開 mindmap/<科>.html?u=<單元id>（引擎與資料在 mindmap/；標題要跟 mindmap/data 一致，smoke 會對）
  // 第 3 欄＝資料的 label（五下 2026-11-02 起，例「五下 單元一」；六上 11-02 起「六上 單元一」）：有就照它顯示、開頭是冊別；沒有＝五上，顯示「單元X」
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
  const NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];   // 國一一冊最多 14 節
  // 🎬 動畫教學：段名、單元、標題都在登記表 math/anim/reg-g5／g7／g8／g9.js（index.html 在這支前面載入）；還沒做好的（wip）不列。一座島一張卡，卡片小字寫每一冊看完幾段
  const ANIM_SEGS = (window.ANIM_REG || []).flatMap(R => (R.segs || []).filter(x => !x[4]).map(([c, un, t]) => ({ c, t, g: R.g, un: un.split(',') })));
  const animSeen = () => { try { return (JSON.parse(localStorage.getItem('kids_anim')) || {}).seen || {}; } catch (e) { return {}; } };
  function animDesc(g) { const s = animSeen(), V = []; ANIM_SEGS.filter(x => x.g === (g || 5) && ok('math', x.un[0])).forEach(x => { const u = x.un[0], n = NUMS[u[1] - 1] + (u[2] === 'a' ? '上' : '下'); let v = V.find(y => y[0] === n); if (!v) V.push(v = [n, 0, 0]); v[2]++; if (s[x.c]) v[1]++; }); return '看完：' + V.map(([n, a, b]) => `${n} ${a}／${b}`).join('・'); }
  const COMIC = { n3: '水溶液' }, comicHref = u => `mindmap/comic.html?u=${u}`;
  const POD = /^[un][1-4]$/, podHref = q => `mindmap/podcast.html?${q}`;   // 🎧 重點播客：五上社會 u1～u4、自然 n1～n4
  const mmLab = (x, i) => x[2] || '單元' + NUMS[i], mmBook = x => x[2] ? x[2].split(' ')[0] : '五上';
  const bkKey = n => { const m = /^([五六七八九])([上下])/.exec(n || ''); return m ? 'g' + (NUMS.indexOf(m[1]) + 1) + (m[2] === '上' ? 'a' : 'b') : ''; };   // 冊別名 → 冊別碼（七上 → g7a；科目頁區塊的 key，給 KG.only 分島）
  // 卡片小字：背架構過了幾關＋複習提醒（kids_mm_progress，key＝'<科>:<單元id>'；最後過關後第 1、3、7 天）
  const mmDesc = (k, id) => {
    let u = null; try { u = (JSON.parse(localStorage.getItem('kids_mm_progress')) || {})[k + ':' + id]; } catch (e) { /* 私密模式 */ }
    const passed = u ? Object.keys(u.passedAt || {}).length : 0, R = [1, 3, 7], st = (u && u.reviewStep) || 0;
    const due = u && u.lastPassAt && st < R.length && (Date.now() - u.lastPassAt) / 864e5 >= R[st];
    return (passed ? `架構過了 ${passed}/4 關` : '') + (due ? (passed ? '｜' : '') + '⏰ 該複習架構囉' : '');
  };
  Object.keys(MM_UNITS).forEach(k => {
    ACTS[k] = MM_UNITS[k].map((x, i) => ({ id: x[0], title: `${mmLab(x, i)}　${x[1]}`, grp: mmBook(x), desc: () => mmDesc(k, x[0]), icon: '🗺️', src: `mindmap/${k}.html?u=${x[0]}`, dk: `mm:${k}:${x[0]}` }));
    // 📝 段考模擬（2026-11-01，mindmap/exam.js）：單元一＋二、三＋四各一份 30 題；不算單元完成（沒有 dk）
    // 📖 單元漫畫（mindmap/comic.html）：排在那個單元後面
    if (k === 'science') Object.keys(COMIC).forEach(u => { const i = ACTS[k].findIndex(a => a.id === u); ACTS[k].splice(i + 1, 0, { id: u + '-comic', key: u, title: COMIC[u] + '漫畫', grp: ACTS[k][i].grp, icon: '📖', href: comicHref(u) }); });
    // 🎧 聽重點（mindmap/podcast.html）：一科一列，排在五上第四單元後面；key 給年級鎖定判斷用
    { const v = MM_UNITS[k][3][0], i = ACTS[k].findIndex(a => a.id === v); ACTS[k].splice(i + 1, 0, { id: 'podcast', key: v, title: '聽重點', desc: '四個單元，每個大約 1 分鐘', grp: ACTS[k][i].grp, icon: '🎧', href: podHref('k=' + k) }); }
    ACTS[k].push({ id: 'mock', title: '段考模擬', desc: '兩三個單元一份、30 題由易到難，可以選 40 分鐘限時', icon: '📝', src: `mindmap/${k}.html?mock=1` });
    // 🔁 今天要複習（2026-11-01）：錯題庫裡到期的題＋閃卡（間隔 1 → 3 → 7 天，規則在 kids-mistakes.js）；入口是科目首頁上方的按鈕（reviewBar），不另列卡片
    ACTS[k].push({ id: 'review', title: '今天要複習', icon: '🔁', src: `mindmap/${k}.html?review=1`, hidden: true });
  });
  // 🌍 地理（2026-11-08）：地圖技能／臺灣篇／世界篇三部分（grp → 可收合的分區），每單元一張卡 → iframe 開 geo/unit.html?u=<單元>。
  //   要跟 completion.js 的 GEO_UNITS 一樣（test/geo.test.js 會對）；卡片小字＝練習各組最佳 %、測驗最高分（kids_done.geo，跟著同步）
  const GEO_UNITS = [['m1', '方位', '地圖技能'], ['m3', '經緯度', '地圖技能'], ['m4', '等高線與地形圖', '地圖技能'], ['m5', '圖例與地圖種類', '地圖技能'], ['m2', '比例尺', '地圖技能'],
    ['t1', '位置與範圍', '臺灣篇'], ['t2', '地形', '臺灣篇'], ['t3', '氣候', '臺灣篇'], ['t4', '河川與水資源', '臺灣篇'], ['t5', '縣市與區域', '臺灣篇'], ['t6', '人口與產業分布', '臺灣篇'],
    ['w1', '亞洲', '世界篇'], ['w2', '歐洲', '世界篇'], ['w3', '非洲', '世界篇'], ['w4', '北美洲', '世界篇'], ['w5', '南美洲', '世界篇'], ['w6', '大洋洲', '世界篇'], ['w7', '南極洲', '世界篇']];
  const geoDesc = id => {
    let g = {}; try { g = (JSON.parse(localStorage.getItem('kids_done')) || {}).geo || {}; } catch (e) { }
    const p = [1, 2, 3].map(k => g[id + 'p' + k]).filter(v => v != null), t = g[id + 't'];
    return p.length || t != null ? `練習 ${[1, 2, 3].filter(k => g[id + 'p' + k] >= 80).length}/3 組過關｜測驗 ${t == null ? '還沒考' : t + ' 分'}` : '重點 → 練習 3 組 → 測驗';
  };
  ACTS.geo = GEO_UNITS.map(([id, t, g]) => ({ id, title: `${GEO_UNITS.filter(x => x[2] === g).findIndex(x => x[0] === id) + 1}. ${t}`, grp: g, icon: g === '地圖技能' ? '🧭' : g === '臺灣篇' ? '🏝️' : '🌐', desc: () => geoDesc(id), src: `geo/unit.html?u=${id}`, dk: `geo:${id}` }));
  // 🗺️ 歷史地圖（2026-11-08，geo/history.html）：世界史漫畫 42 話標在世界地圖上，點了開漫畫；不算單元完成（沒有 dk）
  const GEO_MK_UNITS = GEO_UNITS.map(([id, t, g]) => [id, t, `${g} 單元${NUMS[GEO_UNITS.filter(x => x[2] === g).findIndex(x => x[0] === id)]}`]);
  ACTS.geo.push({ id: 'history', title: '歷史地圖', grp: '世界篇', icon: '🗺️', src: 'geo/history.html', hidden: true });   // 舊網址；入口在歷史漫畫
  [7, 8, 9].filter(g => ANIM_SEGS.some(x => x.g === g)).forEach(g => ACTS.math.push({ id: 'anim-g' + g, title: '動畫教學', desc: () => animDesc(g), icon: '🎬', src: `math/anim.html?g=${g}`, grp: NUMS[g - 1] + '上', key: `g${g}a` }));   // key → KG.only：只出現在那座國中島
  // 單段動畫：不列卡片，島上的搜尋找得到（island.js segsOf；find＝單元名，key＝冊別碼 → 只在自己的島）
  const animUn = u => { const b = u.slice(0, 3), R = (window.ANIM_REG || []).find(x => (x.units || {})[b]); return R ? R.units[b][u.slice(3) - 1][1] : (MATH_UNITS.find(x => x[0] === u) || [])[1] || ''; };
  ANIM_SEGS.forEach(({ c, t, un }) => ACTS.math.push({ id: 'anim-' + c.toLowerCase(), title: `${c} ${t}`, icon: '🎬', src: `math/anim.html?id=${c}`, hidden: true, key: un[0].slice(0, 3), find: () => un.map(animUn).join(' ') }));
  // 數學五下起（2026-11-06，康軒）：每個單元一張卡 → iframe 開 math/grade.html?u=<單元>，每冊最後一張「總複習」（?r=<冊>）。
  // 要跟 math/grade.js 的 BOOKS、completion.js 的 MG_BOOKS 一致（只列已上線的冊；test/math-grade.test.js 會對）。2026-12-07 起五上也在這裡（舊頁面卡片照舊寫死在上面）。
  const KG = window.KidsGrades;   // 🎓 年級（grades.js；沒載入＝當五年級，畫面跟以前一樣）
  const ok = (k, id) => !KG || KG.allowed(k, id);   // 帳號鎖定年級：這個單元看不看得到
  const MG_BOOKS = [['g5a', '五上', ['多位小數與加減', '因數與公因數', '倍數與公倍數', '擴分、約分與通分', '多邊形與扇形', '異分母分數的加減', '線對稱圖形', '整數四則運算', '面積', '柱體、錐體和球']], ['g5b', '五下', ['體積', '分數的計算', '容積', '小數的乘法', '大數與折線圖', '整數、小數除以整數', '表面積', '比率與百分率', '時間的乘除', '生活中的大單位']], ['g6a', '六上', ['最大公因數與最小公倍數', '分數除法', '數量關係', '小數除法', '比與比值', '圓周長與扇形周長', '圓面積與扇形面積', '認識速率', '放大圖、縮圖與比例尺']], ['g6b', '六下', ['小數與分數的計算', '速率的應用', '柱體體積與表面積', '基準量與比較量', '怎樣解題', '圓形圖']]];
  // 國一起的冊別從登記檔讀（grades/<年級>-math.js，ready:true 才列；GRADE_SWITCH_SPEC §1-3）
  // 第 4 格 wip[i]＝那個單元題庫還沒做好（國二、國三一個單元一個單元開）：不出卡片，mathCat 只列動畫；整冊做完才有總複習、段考模擬
  const MG_KG = KG ? KG.mathBooks() : [];
  const MG_ALL = MG_BOOKS.concat(MG_KG.map(b => [b.id, b.name, b.titles, b.wip])), mgWip = (w, i) => !!(w && w[i]), mgDone = w => !(w && w.includes(true));
  MG_ALL.forEach(([b, g, ts, w]) => {
    ts.forEach((t, i) => mgWip(w, i) || ACTS.math.push({ id: b + (i + 1), title: `${g} 單元${NUMS[i]}　${t}`, grp: g, icon: '📐', desc: '看重點（例題＋為什麼）→ 練習一輪 15 題 → 單元測驗 20 題', src: `math/grade.html?u=${b}${i + 1}`, dk: `mg:${b}${i + 1}` }));
    if (mgDone(w)) ACTS.math.push({ id: b + 'r', title: `${g}總複習`, grp: g, icon: '🏁', desc: `從${g}每個單元抽 30 題，80 分過關`, src: `math/grade.html?r=${b}`, dk: `mg:${b}R` });
  });
  // 國一起每個年級一份段考模擬（📝 考；math/grade.html?mock=g7a,g7b，登記檔 ready 才列）
  const MG_MOCK = [...new Set(MG_KG.map(b => b.track))].map(tr => ({ tr, id: tr.toLowerCase() + '-mock', bs: MG_KG.filter(b => b.track === tr && b.done) })).filter(x => x.bs.length);
  MG_MOCK.forEach(x => ACTS.math.push({ id: x.id, title: `${KG.NAMES[x.tr]}段考模擬`, icon: '📝', src: `math/grade.html?mock=${x.bs.map(b => b.id).join(',')}`, hidden: true }));
  // 📙 國中國文（chinese/jh/jh.html，JH_CHINESE_SPEC §5-2）：登記檔 grades/j1-chinese.js、j2-chinese.js ready 的冊才列（books[].ready 一冊一冊開）；
  //   還沒 ready 的冊不進首頁，作者／校對直接開 chinese/jh/jh.html?preview=1。每單元一個隱藏活動 jc-<單元> → iframe jh.html?u=<單元>&tab=learn|prac|test
  const JC_PUB = { hl: ['翰林', 'h'], kh: ['康軒', 'k'], ny: ['南一', 'n'] };
  const JC_BOOKS = KG && KG.bookReady ? KG.entries('chinese').flatMap(e => (e.books || []).filter(b => KG.bookReady(e, b))) : [];
  const jcNo = id => { const m = /-([uyz])(\d{1,2})$/.exec(id) || []; return m[1] === 'u' ? `第 ${m[2]} 課` : (m[1] === 'y' ? '語文常識' : '自學') + (NUMS[m[2] - 1] || ''); };
  const jcSum = b => { try { const r = window.KidsCompletion.jcBook(b, window.KidsDone ? KidsDone.ctx() : {}); return `完成 ${r.done}/${r.total}`; } catch (e) { return ''; } };   // 每冊完成度＝已完成單元 ÷ 15
  // 12-04 三座島：一個年級一張國文卡（國一 id 'jh' 照舊、國二 'jh8'），key＝那個年級第一冊的冊別碼（g7a／g8a），KG.only(acts, a => a.key || a.id, {subject}) 才分得出島；jh.html 自己照目前的島開冊
  [...new Set(JC_BOOKS.map(b => KG.bookTrack(b.id)))].forEach(t => { const bs = JC_BOOKS.filter(b => KG.bookTrack(b.id) === t);
    ACTS.chinese.push({ id: t === 'J1' ? 'jh' : 'jh' + bs[0].id.slice(1, 2), key: bs[0].id, title: '國文', desc: KG.NAMES[t] + '國文：' + bs.map(b => b.name + '（' + (JC_PUB[b.pub] || [b.pub])[0] + '）').join('、') + '，每一課 📖 學、✏️ 練、📝 考', icon: '📙', src: 'chinese/jh/jh.html' }); });
  JC_BOOKS.forEach(b => (b.units || []).forEach(u => ACTS.chinese.push({ id: 'jc-' + u[0], title: `國文 ${b.name}　${u[1]}`, icon: '📙', src: `chinese/jh/jh.html?u=${u[0]}`, dk: 'jc:' + u[0], hidden: true })));
  // 🔬 國一自然（G7_SCIENCE_SPEC §1-2）：登記檔 grades/j1-science.js ready 的節接在 MM_UNITS.science 後面（科目頁、錯題篩選照用）；卡片開登記檔的 page（mindmap/science7.html），
  //   紀錄在 kids_jh_sc（不是 kids_mm_progress）；📝 考多一張「國一自然段考模擬」（?mock=sel，自選節）
  const SC7 = KG ? KG.entries('science').filter(e => e.ready) : [];
  const jsDesc = id => { const r = ((ldj('kids_jh_sc', {}) || {}).u || {})[id]; return r && +r.lv ? `架構過了 ${Math.min(4, +r.lv)}/4 關` : ''; };
  SC7.forEach(e => {
    (e.books || []).forEach(b => (b.units || []).forEach(x => { MM_UNITS.science.push(x); ACTS.science.push({ id: x[0], title: `${x[2] || b.name}　${x[1]}`, grp: mmBook(x), desc: () => jsDesc(x[0]), icon: '🗺️', src: `${e.page || 'mindmap/science.html'}?u=${x[0]}`, dk: `mm:science:${x[0]}` }); }));
    ACTS.science.push({ id: 'mock-' + e.track.toLowerCase(), title: `${KG.NAMES[e.track]}自然段考模擬`, icon: '📝', src: `${e.page || 'mindmap/science.html'}?mock=sel`, hidden: true });
  });
  const sciPage = () => (KG && KG.entries('science').map(e => e.page).filter(Boolean)[0]) || 'mindmap/science7.html';
  // 🌏 國一社會（G7_SOCIAL_SPEC §1-2）：登記檔 grades/j1-social.js ready 的冊 → 每單元一張卡 s7-<單元> → iframe social7/unit.html?u=<單元>（dk s7:<單元>）；
  //   每冊 3 份段考模擬 s7m-<冊><第幾次> → social7/unit.html?mock=<冊><第幾次>（📝 考）。章節碼讀 social7/catalog.js（window.S7_CATALOG，翰林）；別版課次由 📚 教科書版本標在旁邊
  const S7S = { g: '地理', h: '歷史', c: '公民' };
  const SO7 = KG ? KG.entries('social').filter(e => e.ready).flatMap(e => (e.books || []).map(b => Object.assign({ tr: e.track }, b))) : [];
  const s7Code = id => { try { const u = window.S7_CATALOG.books.flatMap(b => b.units).find(x => x.id === id); return u ? u.hl[1] : ''; } catch (e) { return ''; } };
  SO7.forEach(b => {
    (b.units || []).forEach(u => ACTS.social.push({ id: 's7-' + u[0], title: `${b.name} ${S7S[u[0].charAt(3)]} ${s7Code(u[0])}　${u[1]}`, grp: `${b.name} ${S7S[u[0].charAt(3)]}`, icon: '🌏', src: `social7/unit.html?u=${u[0]}`, dk: 's7:' + u[0] }));
    [1, 2, 3].forEach(n => ACTS.social.push({ id: `s7m-${b.id}${n}`, title: `${b.name}第 ${n} 次段考模擬`, icon: '📝', src: `social7/unit.html?mock=${b.id}${n}`, hidden: true }));
  });
  const PREP_UPTO = { g7a: 3 };   // 先修路線只推到七上第 3 章（12-03）：先修檢視時這一冊拆成「推薦」和「之後」兩區，不擋
  // 數學錯題庫按「冊 → 單元」分組（kids-mistakes.js，2026-11-06）：照 MG_ALL（2026-12-07 起五上也在 MG_BOOKS，康軒 115 學年度課程計畫）；單元碼 g5a1～、g5b1～…
  const MATH_UNITS = MG_ALL.flatMap(([b, g, ts, w]) => ts.map((t, i) => [b + (i + 1), t, `${g} 單元${NUMS[i]}`]).filter((x, i) => !mgWip(w, i)));
  const reviewBar = k => {
    if (!MM_UNITS[k] || !KM() || !KM().due) return '';
    let n = 0; try { n = KM().due(k, '', true).length; } catch (e) { }
    return n ? `<p class="center"><a class="btn primary big" id="mm-review" href="#s/${k}/review/mistakes">🔁 今天要複習 ${n} 題</a></p>` : '<p class="center muted" id="mm-review">今天都複習完了 🎉</p>';
  };
  // 📕 錯題庫（kids-mistakes.js）：有題目的科目各一張卡 → #s/<科>/mistakes（清單免登入）；「只練錯題」→ #s/<科>/mistakes-go[-<單元>]
  //   社會／自然 → iframe mindmap/<科>.html?mistakes=1[&u=單元]；數學 → iframe math/balance.html?mistakes=1（錯題全是短除法 p.type 'gcd'／應用題 'gcdword' 時改開
  //   math/short-division.html?mistakes=1（只有應用題時 ?mistakes=word）；都有時天平做完有「接著練短除法錯題」，短除法做完有「接著練應用題錯題」）；AI → 在這頁重答（KidsMistakes.aiPlay）
  //   2026-10-21：倍數（p.type 'multiples'）→ math/multiples.html?mistakes=1、乘法（'multiply'）→ math/multiply.html?mistakes=1；順序＝天平 → 短除法 → 應用題 → 倍數 → 乘法，
  //   每一頁做完都有「接著練…錯題」（KidsMistakes.mathMore）；2026-10-27：分數（'fraction'）→ math/fraction.html?mistakes=1，排在乘法後面；
  //   2026-11-09：異分母加減（'fracadd'）→ math/fracadd.html?mistakes=1，排在分數後面
  // geo → iframe geo/unit.html?mistakes=1（2026-11-09；原題型重出），清單按「地圖技能／臺灣篇／世界篇 → 單元」分組（GEO_MK_UNITS）
  const MK_SUBJ = ['chinese', 'social', 'science', 'math', 'ai', 'geo'];   // chinese → iframe chinese/reading.html?mistakes=1（2026-11-01；閱讀和成語的錯題都在這頁練）
  // 國語卡片小字：完成幾篇（kids_done.zh 跟著同步＋本機 kids_zh_reading）
  const zhDesc = () => { let n = 0; try { const d = (JSON.parse(localStorage.getItem('kids_done')) || {}).zh || {}, l = JSON.parse(localStorage.getItem('kids_zh_reading')) || {}; n = new Set(Object.keys(d).concat(Object.keys(l).filter(k => l[k] && l[k].done))).size; } catch (e) { } return '記敘、說明、童詩、新聞、圖表、多篇比較…從讀懂字面到深度思考，分 L1～L4 一級一級往上' + (n ? `｜已完成 ${n} 篇` : ''); };
  // 英文閱讀卡片小字：完成幾篇（本機 kids_en_reading.a[id].done；p＝別台同步來的「照順序完成到第幾篇」，閱讀頁打開時才補進 a）
  const FIN_LV = ['錢從哪裡來', '存錢的魔法', '讓錢幫你工作', '聰明的大人'];
  const finHref = () => { try { return window.KidsDaily.finNext() || 'finance/unit.html?u=f1u1'; } catch (e) { return 'finance/unit.html?u=f1u1'; } };
  const finDesc = () => { const m = /u=f([1-4])u([1-6])/.exec(finHref()); return m ? `第 ${m[1]} 級〈${FIN_LV[m[1] - 1]}〉第 ${m[2]} 單元：看完漫畫＋測驗 5 題對 4 題` : '20 個單元都做滿 2 次了 🎉 到財商首頁複習、動手玩'; };
  const erDesc = () => { const vf = window.KidsGrades && KidsGrades.viewFor('english'); if (vf === 'J1' || vf === 'J2') return KidsGrades.NAMES[vf] + ' 60 篇：一次一篇短文＋題目，從簡單的開始';   // 🎓 國一／國二書架（english-reading/ EN-R、E8-R）
    let n = 0; try { const r = JSON.parse(localStorage.getItem('kids_en_reading')) || {}, a = r.a || {}; n = Math.max(+r.p || 0, Object.keys(a).filter(k => a[k] && a[k].done).length); } catch (e) { } return '一次一篇短文＋3～4 題，從簡單的開始自動變難' + (n ? `｜已完成 ${n} 篇` : ''); };
  // 英文「課本進度」卡小字照目前的島（12-04）：五六年級島＝翰林五年級課本；國中島＝那個年級的課本（還沒上線＝製作中）
  const tbDesc = () => { const v = KG ? KG.view() : 'G5'; return v === 'G5' ? '翰林' + (KG && KG.lock() ? KG.g5Name() : '五年級') + '課本單元' : KG.NAMES[v] + (KG.ready('english', v) ? '課本單元' : '課本製作中'); };
  // 成語卡片小字：完成幾個成語（kids_done.cy 跟著同步＋本機 kids_zh_idioms；只數 cy001～cy100）
  const cyDesc = () => { let n = 0; try { const d = (JSON.parse(localStorage.getItem('kids_done')) || {}).cy || {}, l = JSON.parse(localStorage.getItem('kids_zh_idioms')) || {}; n = new Set(Object.keys(d).concat(Object.keys(l).filter(k => l[k] && l[k].done)).filter(k => /^cy\d{3}$/.test(k))).size; } catch (e) { } return '守株待兔、塞翁失馬…讀成語故事、分辨用法、用在生活情境，還有單元測驗和總測驗' + (n ? `｜已完成 ${n} 個成語` : ''); };
  // 作文卡片小字：①～⑤ 做完幾題（本機 kids_writing；完成了哪幾題 2026-11-19 起跟著同步）
  const wrDesc = () => { let n = 0; try { const t = (JSON.parse(localStorage.getItem('kids_writing')) || {}).t || {}; n = Object.keys(t).filter(k => t[k] && t[k].done).length; } catch (e) { } return '先想再寫：圈關鍵字、想點子、挑材料、分四段，畫成心智圖印出來照著寫；還有修辭課' + (n ? `｜已完成 ${n} 題` : ''); };
  const KM = () => window.KidsMistakes;
  const mathMkSrc = () => {
    let l = []; try { l = KM().list('math', '', true).filter(e => !e.p || e.p.type !== 'paper'); } catch (e) { }   // 紙本錯題有自己的區塊和按鈕，不算這裡；🏝️ 只看這座島的（國一島不會開到五年級的天平頁）
    const n = t => l.filter(e => e.p && e.p.type === t).length, g = n('gcd'), w = n('gcdword'), m = n('multiples'), x = n('multiply'), f = n('fraction'), fa = n('fracadd'), gr = n('grade');   // grade＝五下起（math/grade.html，2026-11-06）；fracadd＝異分母加減（2026-11-09）
    return !l.length || g + w + m + x + f + fa + gr < l.length ? 'math/balance.html?mistakes=1' : g ? 'math/short-division.html?mistakes=1' : w ? 'math/short-division.html?mistakes=word' : m ? 'math/multiples.html?mistakes=1' : x ? 'math/multiply.html?mistakes=1' : f ? 'math/fraction.html?mistakes=1' : fa ? 'math/fracadd.html?mistakes=1' : 'math/grade.html?mistakes=1';
  };
  // 國中錯題另開國中頁（mistakes-go-<碼>，或這科錯題全是國中的時）：📙 國文（jc:）→ chinese/jh/jh.html、🌏 國一社會（s7:）→ social7/unit.html、🔬 國一自然（g7a3|…）→ 登記檔 page；
  //   其他照舊：國語閱讀・成語 → chinese/reading.html、社會自然 → 心智圖。回 ''＝不是國中的
  const JHMK = { chinese: ['jc', /^jc:/, () => 'chinese/jh/jh.html?mistakes=1'], social: ['s7', /^s7:/, () => 'social7/unit.html?mistakes=1'], science: ['g7', /^g[7-9][ab]\d+\|/, () => sciPage() + '?mistakes=1'] };
  const jhMkSrc = (k, u) => { const J = JHMK[k]; if (!J) return ''; let l = []; try { l = KM().list(k, '', true); } catch (e) { } return u === J[0] || (l.length && l.every(e => J[1].test(e.id))) ? J[2]() : ''; };
  const mkDesc = k => { let n = 0; try { n = KM() ? KM().count(k, '', true) : 0; } catch (e) { } return n ? `有 ${n} 題・${k === 'social' || k === 'science' ? '隔 1、3、7 天各答對一次就消失' : '連續答對 3 次就消失'}` : '目前沒有錯題 🎉'; };
  MK_SUBJ.forEach(k => { if (ACTS[k]) ACTS[k].push({ id: 'mistakes', title: '錯題本', desc: () => mkDesc(k), icon: '📕', href: `#s/${k}/mistakes` }); });
  // 單元卡上的完成狀態（kids-done.js／completion.js；沒載入就不顯示）
  const doneTag = dk => { try { const r = dk && window.KidsDone && KidsDone.result(dk); return r ? `<small class="tb-st tb-st-${r.status}">${KidsCompletion.statusText(r)}</small>` : ''; } catch (e) { return ''; } };
  // 做過幾次（kids-lock.js）：✓1／✓2 🔒；鎖住的卡變灰（點進去是「去挑戰下一個」的卡）
  const lockTag = dk => { try { return dk && window.KidsLock ? KidsLock.badge(dk) : ''; } catch (e) { return ''; } };
  const lockOff = dk => { try { return dk && window.KidsLock ? KidsLock.offCls(dk) : ''; } catch (e) { return ''; } };
  const bookOpen = {};
  const bar = document.getElementById('subjects'), box = document.getElementById('subject'), app = document.getElementById('app'), homeEl = document.getElementById('home');
  if (!bar || !box || !app) return;
  // 🖼️ 介面小圖示（nocopy.js KidsTheme.icon）：頂列、科目頁標題、直達列；活動卡、題目裡的 emoji 不換
  const KI_OF = { chinese: 'memo', math: 'numbers', social: 'asia', history: 'puzzle', geo: 'puzzle', science: 'science', english: 'abc', ai: 'robot', game: 'game', finance: 'money' };
  const KI = (k, e) => window.KidsTheme && KidsTheme.icon && k ? KidsTheme.icon(k, e) : e;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ldj = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const loadS = () => ldj('ke_settings', {}) || {};
  const saveSubj = k => { try { const s = loadS(); if (s.subject === k) return; s.subject = k; localStorage.setItem('ke_settings', JSON.stringify(s)); } catch (e) { /* 私密模式 */ } };
  // 數學上次打開哪一冊（'六上'；只記在這台的 ke_settings.mbook）：科目頁、學習島說明卡共用
  const mathBook = window.KidsMathBook = { get: () => String(loadS().mbook || ''), set: g => { try { const s = loadS(); if (!g || s.mbook === g) return; s.mbook = g; localStorage.setItem('ke_settings', JSON.stringify(s)); } catch (e) { } } };
  const bkName = t => String(t).replace(/^\S+\s/, '');   // '📗 六上' → '六上'
  const openBook = g => { mathBook.set(g); Object.keys(bookOpen).forEach(x => { if (/^math:/.test(x)) delete bookOpen[x]; }); };   // 只留這一冊打開
  // #s/<科>/<子頁>[/<模式>]：子頁＝learn|practice|test|mistakes（四分頁）或活動 id；模式＝從分頁點進活動時帶給活動頁的 ?tab=
  const parse = () => { const m = (location.hash || '').match(/^#s\/([a-z]+)(?:\/([a-z0-9-]+))?(?:\/([a-z]+))?/); return m ? { k: m[1], sub: m[2] || '', mode: m[3] || '' } : { k: 'english', sub: '', mode: '' }; };
  const animOnly = k => !!KG && KG.view() !== 'G5' && KG.has(k, KG.view()) && !KG.ready(k, KG.view());   // 這座島這一科只有動畫（國二、國三數學）：只有「學」，不出現練、考、錯題
  const defTab = k => (k === 'history' || animOnly(k) ? 'learn' : 'practice');
  const TAB4 = ['learn', 'practice', 'test'], NAME = { learn: '學', practice: '練', test: '考', mistakes: '這科錯題' };

  // ---------- 舊網址轉址（MAPPING.md §0；app.js 也會先問這裡）：回 null＝不用轉 ----------
  function redirect(h) {
    if (h === '#en' || h === '#learn' || h === '#tb') return '#s/english/learn';
    // 12-04 三座島：#all（舊）、#island、壞掉或還沒開的 #island/<島> → 目前所在的島
    const im = /^#(?:all|island)(?:\/(.*))?$/.exec(h);
    if (im) return (KG ? KG.ISLANDS.some(x => x.id === im[1] && KG.TRACKS.includes(x.track)) : im[1] === 'g5') ? null : '#island/' + (KG ? KG.island() : 'g5');
    const m = /^#s\/([a-z]+)(?:\/([a-z0-9-]+))?/.exec(h); if (!m) return null;
    const k = m[1], sub = m[2] || '';
    if (k === 'game' && !sub) return '#home';   // 遊樂園在首頁角落
    if (k === 'ai' && (!sub || TAB4.includes(sub))) return 'ailab/index.html';   // AI 小課堂併進實驗室
    if (!SUBJ.some(x => x.k === k)) return '#home';
    if (!sub && TABBED.includes(k)) return `#s/${k}/${defTab(k)}`;   // 科目頁預設開「練」（歷史漫畫只有「學」）
    return null;
  }
  window.KidsRedirect = redirect;

  window.KidsSubjects = SUBJ;   // 學習島（island.js、island3d.js）
  window.KidsActs = ACTS;   // 學習島：說明卡、圖釘、清單面板都用這份活動清單
  window.KidsIslandsExtra = [{ k: 'finance', n: '小小巴菲特', i: '💰', home: 'finance/index.html' }];   // 只在學習島出現的島（home＝說明卡「打開…」的整頁連結）
  document.body.classList.add('has-subjects');
  // 頂列：🏠（首頁）或 ←（全部科目／科目頁）＋標題＋「我」（⭐ 這支畫；🪙 kids-coins.js、👋／🔑 kids-auth.js 自己插進 .subj-in）
  bar.innerHTML = `<div class="subj-in"><a class="brand" id="nb-brand" href="#home" aria-label="回首頁">${KI('home', '🏠')} <b>小朋友學習站</b></a><a class="btn nb-back" id="nb-back" href="#home" hidden></a><h1 class="nb-t" id="nb-t"></h1><span class="nb-grade" id="nb-grade"></span><button type="button" class="me-star" id="me-star"></button></div>`;
  const $id = id => document.getElementById(id);
  if (KG) KG.mountBar($id('nb-grade'));   // 🎓 頂列年級切換（孩子直接切，不用家長密碼；12-03 拍板）
  const setH = () => document.documentElement.style.setProperty('--subj-h', bar.offsetHeight + 'px');
  window.addEventListener('resize', setH); setH();

  // ⭐ 學會了＝全站「同一題答對 2 次」的題數（2026-12-02 家長定；12-03 第 5 階段：每科都算，「我」顯示總數、科目頁顯示這一科）
  //   每科照各自原本的存檔數（不另開新 key：搬家清單 migrate/KEYS.md 不能動）：英文 ke_log／agg＋按過「學會了」的舊紀錄（KEApp.enTwo）、英文閱讀 kids_en_reading.ok、英檢 kids_gept.ok、
  //   數學 kids_mg.c／kids_mx_ok／kids_fa_word.c、地理 kids_geo_q、國語 kids_zh_reading／kids_zh_idioms 的 <篇>.ok、財商 kids_fin_step.ok、社會／自然 kids_mm_blanks（詞 w、節點 a 的 ok＋題 q）、國一社會 kids_jh_so.q、國一自然 kids_jh_sc.u[單元].ok、AI kids_lab_ok
  function starsBy() {
    const two = o => (o && typeof o === 'object' ? Object.keys(o).filter(x => +o[x] >= 2).length : 0);
    const deep = o => Object.values(o && typeof o === 'object' ? o : {}).reduce((n, r) => n + two(r && r.ok), 0);
    const mm = k => { const b = ldj('kids_mm_blanks', {}) || {}; return Object.keys(b).filter(u => u.indexOf(k + ':') === 0).reduce((n, u) => { const s = b[u] || {}; return n + two(s.q) + ['w', 'a'].reduce((m, x) => m + Object.values(s[x] || {}).filter(r => r && +r.ok >= 2).length, 0); }, 0); };
    let en = 0; try { en = window.KEApp && KEApp.enTwo ? KEApp.enTwo() : 0; } catch (e) { }
    return { english: en + two((ldj('kids_en_reading', {}) || {}).ok) + two((ldj('kids_gept', {}) || {}).ok), math: two((ldj('kids_mg', {}) || {}).c) + two(ldj('kids_mx_ok', {})) + two((ldj('kids_fa_word', {}) || {}).c),
      geo: two(ldj('kids_geo_q', {})), finance: two((ldj('kids_fin_step', {}) || {}).ok), chinese: deep(ldj('kids_zh_reading', {})) + deep(ldj('kids_zh_idioms', {})) + deep((ldj('kids_jh_zh', {}) || {}).u), social: mm('social') + two((ldj('kids_jh_so', {}) || {}).q), science: mm('science') + deep((ldj('kids_jh_sc', {}) || {}).u), ai: two(ldj('kids_lab_ok', {})) };
  }
  const stars = () => Object.values(starsBy()).reduce((a, b) => a + b, 0);
  // 科目頁：這一科學會幾題（歷史漫畫只記「一話做過幾次」、沒有每題次數 → 不顯示）
  const starLine = (k, s) => { const n = starsBy()[k]; return n == null ? '' : `<p class="subj-star" id="subj-star" style="margin:.4em 0 .6em;font-weight:700">⭐ ${esc(s.n)}學會了 ${n} 題 <small class="muted" style="font-weight:400">（同一題答對 2 次就算學會，不用自己按）</small></p>`; };
  function star() { const el = $id('me-star'); if (!el) return; const n = stars(); el.innerHTML = KI('star', '⭐') + ' ' + n; el.title = '⭐ 學會了：同一題答對 2 次'; el.setAttribute('aria-label', `學會了 ${n} 題（同一題答對 2 次）`); el.onclick = () => { try { KidsGameTime.toast(`⭐ 你學會了 ${n} 題。同一題答對 2 次，就多 1 顆星星。`); } catch (e) { } }; }
  function nav(view, s) {
    const isl = KG ? KG.ISLANDS.find(x => x.id === (s && (KG.G5_ONLY || []).indexOf(s.k) >= 0 && KG.TRACKS.includes('G5') ? 'g5' : KG.island())) : null, iN = isl ? isl.name : '學習島';   // 12-04：← 回目前所在的島；只在五六年級島的區（地理、歷史漫畫、AI、遊樂園…，KG.G5_ONLY）→ 回五六年級島
    const back = $id('nb-back'), B = view === 'all' ? ['#home', '← 回首頁'] : view === 'subj' ? ['#island/' + (isl ? isl.id : 'g5'), '← 回' + iN] : null;
    $id('nb-brand').hidden = !!B; back.hidden = !B;
    if (B) { back.setAttribute('href', B[0]); back.textContent = B[1]; }
    $id('nb-t').innerHTML = view === 'all' ? (isl && isl.icon && isl.icon !== '🏝️' ? esc(isl.icon) : KI('island', '🏝️')) + ' ' + esc(iN) : view === 'subj' && s ? `${KI(KI_OF[s.k], esc(s.i))} ${esc(s.n)}` : '';
    star();
    if (view === 'all' && isl) allRow(isl.track);
  }
  // 島上的直達列（index.html #all-row）：只列這座島有的科（五六年級島全列；國中島只列這個年級做好的科，12-04 再追加：國二數學不借用；只有動畫的科也列）；🧩 探索（只在五六年級島）由 island.js head() 藏
  function allRow(t) {
    const el = $id('all-row'), ex = el && el.querySelector('details'); if (!el) return;
    const has = k => t === 'G5' || KG.has(k, t);
    el.innerHTML = [['chinese', '📝', t === 'G5' ? '國語' : '國文'], ['math', '🔢', '數學'], ['english', '🔤', '英文'], ['social', '🌏', '社會'], ['science', '🔬', '自然']].filter(x => has(x[0]))
      .map(([k, i, n]) => `<a href="#s/${k}/${defTab(k)}">${KI(KI_OF[k], i)} ${n}</a>`).join('') + (ex ? ex.outerHTML : '');
  }

  // ---------- 科目頁四分頁：內容目錄（只列有內容的單元；照課本走的分冊收合，其他照主題分組） ----------
  // 區塊 { t: 標題, fold: 冊別收合, units: [單元], acts: {learn|practice|test: [活動]}＝冊層級（總複習、段考模擬）或不分單元 }
  // 單元 { un: 單元幾, name, T: {learn|practice|test: [活動]}, dk: 完成／做過幾次的 key }；活動 { i, t, href, dk }
  const A = (i, t, href, dk) => ({ i, t, href, dk });
  const U = (un, name, T, dk) => ({ un, name, T, dk });
  const go = (k, id, m) => `#s/${k}/${id}/${m}`;
  const hasPaper = () => { try { return Object.keys((KM() && KM().loadAll().math) || {}).some(id => id.indexOf('pp:') === 0); } catch (e) { return false; } };   // 同 kids-mistakes hasPaper：打開過紙本加入連結的帳號才看得到類題
  function mathCat() {
    const AN = {}, AU = {}, seen = animSeen();   // AU＝單元 → 段（登記表）；看過的動畫打 ✓（kids_anim，跟著同步）
    ANIM_SEGS.forEach(({ c, t, un }) => { AN[c] = t; un.forEach(u => { (AU[u] = AU[u] || []).push(c); }); });
    const an = c => A('🎬', `動畫 ${c}　${AN[c]}${seen[c] ? ' ✓' : ''}`, go('math', 'anim-' + c.toLowerCase(), 'learn'));
    const m = (id, i, t, md, dk) => A(i, t, go('math', id, md), dk), paper = hasPaper();
    // 五上舊頁面（2026-12-07 起當各單元的「延伸練習」，接在引擎的看重點／練習／測驗後面）：每個活動依頁面裡的分頁拆到學／練／考
    const g5a = [[{ learn: [an('G')] }],
      [{ learn: [m('short-division', '🧮', '短除法：看步驟', 'learn'), an('B')], practice: [m('short-division', '🧮', '短除法：換你算', 'practice'), m('short-division-word', '🧮', '短除法：應用題', 'practice')] }, 'math:sd'],
      [{ learn: [m('multiples', '✖️', '倍數：教學', 'learn'), an('A'), an('C')], practice: [m('multiples', '✖️', '倍數：練習', 'practice')], test: [m('multiples', '✖️', '倍數：考試（隨機卷、紙本第一回、第二回）', 'test')] }, 'math:mul'],
      [{ learn: [m('fraction', '🍰', '分數比較大小：教學', 'learn'), an('F')], practice: [m('fraction', '🍰', '分數比較大小：練習', 'practice')], test: [m('fraction', '🍰', '分數比較大小：考試', 'test')].concat(paper ? [m('paper-15', '🧮', '約分通分 15 題（紙本類題）', 'test')] : []) }, 'math:frc'],
      [{ learn: [an('D'), an('E')] }],
      [{ practice: [m('fracadd', '➕', '異分母加減：練習', 'practice'), m('fracadd', '⏱️', '異分母加減：挑戰 10 題', 'challenge'), m('fracadd', '🧭', '異分母加減：加還是減？', 'word')] }],
      null, [{ learn: [an('H'), an('I'), an('J'), an('K')] }]];   // 單元七沒有延伸；單元八 8-1～8-4 動畫（2026-12-16）
    const ext = (b, i) => { const T = b === 'g5a' ? g5a[i] && g5a[i][0] : AU[b + (i + 1)] && { learn: AU[b + (i + 1)].map(an) }, o = {}; if (T) Object.keys(T).forEach(md => { o[md] = T[md].map(a => Object.assign({}, a, { t: '延伸練習・' + a.t })); }); return o; };
    const secs = [{ t: '🧮 每日快算', key: 'g5a', acts: { practice: [m('multiply', '⚡', '乘法快算：練習', 'practice', 'math:mx'), m('multiply', '⏱️', '乘法快算：挑戰 20 題', 'challenge', 'math:mx'), m('balance', '⚖️', '天平解方程式', 'practice', 'math:balance')] } },]
      .concat(MG_ALL.map(([b, g, ts, w]) => ({ b, t: '📗 ' + g, key: b, fold: 1, acts: mgDone(w) ? { test: [m(b + 'r', '🏁', `${g}總複習 30 題（80 分過關）`, 'test', `mg:${b}R`)] } : {},
        units: ts.map((t, i) => { const id = b + (i + 1), x = ext(b, i); if (mgWip(w, i)) return U('單元' + NUMS[i], t, AU[id] ? { learn: AU[id].map(an) } : {}); return U('單元' + NUMS[i], t, { learn: [m(id, '📐', '看重點', 'learn')].concat(x.learn || []), practice: [m(id, '📐', '練習 15 題', 'practice')].concat(x.practice || []), test: [m(id, '📐', '單元測驗 20 題', 'test')].concat(x.test || []) }, 'mg:' + id); }) })));
    // 只有動畫的冊（國二、國三，grades/j2-math.js、j3-math.js）：單元名照登記表；沒有做好的段就不列
    if (KG) KG.entries('math').filter(e => e.anim && !e.ready).forEach(e => e.books.forEach(b => {
      const us = ((window.ANIM_REG || []).find(R => (R.units || {})[b.id]) || { units: {} }).units[b.id] || [], cs = ANIM_SEGS.filter(x => bkOf(x) === b.id);
      if (cs.length) secs.push({ t: '🎬 ' + b.name, key: b.id, fold: 1, sum: `看完 ${cs.filter(x => seen[x.c]).length}／${cs.length} 段`, units: us.map(([no, nm], i) => U(no, nm, { learn: (AU[b.id + (i + 1)] || []).map(an) })) });
    }));
    MG_MOCK.forEach(x => secs.push({ t: `📝 ${KG.NAMES[x.tr]}段考模擬`, key: (x.bs[0] || {}).id || x.tr, acts: { test: [m(x.id, '📝', `段考模擬（${x.bs.map(b => b.name).join('＋')}）`, 'test')] } }));
    if (KG && KG.isPrep(KG.view())) Object.keys(PREP_UPTO).forEach(b => {
      const i = secs.findIndex(s => s.b === b), s = secs[i], n = PREP_UPTO[b]; if (!s || s.units.length <= n) return;
      secs.splice(i, 1, Object.assign({}, s, { t: `${s.t} 單元一～${NUMS[n - 1]}（🚀 先修推薦）`, units: s.units.slice(0, n), acts: {} }), Object.assign({}, s, { t: `${s.t} 單元${NUMS[n]}之後`, units: s.units.slice(n) }));
    });
    if (paper) secs.push({ t: '📋 期中考類題（紙本）', key: 'g5a', acts: { test: [m('paper-30', '🎯', '類題 30 題', 'test'), m('paper-20', '📋', '期中類題 20 題', 'test'), m('paper-1517', '📋', '第 15、17 題類題 5 題', 'test')] } });
    return byGrade(secs, 'math', '數學');
  }
  // 🏝️ 年級島不混（12-04 DECISIONS）：區塊 key＝冊別碼（g5a、g7a…），沒 key＝不分年級；KG.only 只留目前這座島的冊＋不分年級的
  //   目前年級還沒做好 → 只放「製作中」占位（不再列別年級的冊；12-04 再追加：國二數學也不借用國一）
  function byGrade(secs, k, nm) {
    if (!KG) return secs;
    const v = KG.view(), out = KG.only ? KG.only(secs, s => s.key, { subject: k }) : secs;   // shortcut: 沒有 only()（舊 grades.js）＝不篩
    if (v !== 'G5' && !KG.has(k, v)) out.unshift({ t: `🚧 ${KG.NAMES[v]}${nm}`, note: KG.wipText(nm) });
    return out;
  }
  function mmCat(k) {
    const IA = k === 'science' ? ['🧪', '實驗模擬'] : ['🗺️', '互動圖題'], L = MM_UNITS[k].map((x, i) => [x, i]);
    const secs = [...new Set(MM_UNITS[k].map(mmBook))].map(b => ({ t: '📗 ' + b, key: bkKey(b), fold: 1, units: L.filter(([x]) => mmBook(x) === b).map(([x, i]) => {
      const f = (ic, t, md) => A(ic, t, go(k, x[0], md));
      return U(mmLab(x, i).replace(/^[五六七八九][上下] /, ''), x[1], { learn: [f('📖', '看重點', 'read')].concat(k === 'science' && COMIC[x[0]] ? [A('📖', '看漫畫', comicHref(x[0]))] : []).concat(POD.test(x[0]) ? [A('🎧', '聽重點', podHref('u=' + x[0]))] : []), practice: [f('🧠', '背架構', 'arch'), f('✏️', '考考自己', 'cloze'), f('📝', '練習題', 'quiz'), f('🧩', '素養題組', 'lit'), f(IA[0], IA[1], 'ia'), f('🃏', '閃卡', 'card')], test: [f('📄', '單元測驗', 'exam')] }, `mm:${k}:${x[0]}`);
    }) })).concat(k === 'social' ? s7Secs() : []).concat([{ t: '📝 段考模擬', key: 'G5', acts: { test: [A('📝', '段考模擬（兩三個單元一份、30 題）', go(k, 'mock', 'test'))] } }])
      .concat(k === 'science' ? SC7.map(e => ({ t: `📝 ${KG.NAMES[e.track]}自然段考模擬`, key: ((e.books || [])[0] || {}).id || e.track, acts: { test: [A('📝', `${KG.NAMES[e.track]}自然段考模擬（自己勾節，25 題）`, go(k, 'mock-' + e.track.toLowerCase(), 'test'))] } })) : []);
    return byGrade(secs, k, k === 'social' ? '社會' : '自然');
  }
  // 🌏 國一社會：每冊 地理／歷史／公民 各一個收合區（3 × 2 冊＝6 區）＋每冊一個段考模擬區（3 份）
  const s7Secs = () => SO7.flatMap(b => ['g', 'h', 'c'].map(s => ({ t: `📗 ${b.name} ${S7S[s]}`, key: b.id, fold: 1, units: (b.units || []).filter(u => u[0].charAt(3) === s).map(u => {
    const f = (ic, t, md) => A(ic, t, go('social', 's7-' + u[0], md));
    return U(s7Code(u[0]), u[1], { learn: [f('📖', '重點卡', 'learn')], practice: [f('✏️', '練習 3 組（每組 10 題）', 'practice')], test: [f('📝', '單元測驗 15 題', 'test')] }, 's7:' + u[0]);
  }) })).concat([{ t: `📝 ${b.name}段考模擬`, key: b.id, acts: { test: [1, 2, 3].map(n => A('📝', `${b.name}第 ${n} 次段考模擬（45 題）`, go('social', `s7m-${b.id}${n}`, 'test'))) } }]));
  function enCat() {
    const bk = x => x.book || '課本', btr = b => (KG ? KG.bookTrack(b) : 'G5');
    const tb = (window.DATA_TEXTBOOK || []).filter(x => btr(bk(x)) === 'G5' || KG.ready('english', btr(bk(x))));   // 國一課本登記檔 ready 才列
    return byGrade([{ t: '🔤 單字・片語・文法・句型', acts: { learn: [A('🔤', '單字卡', '#learn/words'), A('🔗', '片語', '#learn/phrases'), A('🧩', '字根字首', '#learn/roots'), A('📐', '文法', '#learn/grammar'), A('💬', '句型', '#learn/patterns')], practice: [A('🎯', '自選練習（選單元、題型、題數）', '#practice')] } },
      { t: '🎧 英文聽力', acts: { practice: [A('🎧', `每天聽力（預設 20 題，家長可改 10／30；${KG && KG.island() !== 'g5' ? '聽單字・聽句子・聽問句選回答' : '聽對話選圖・聽短文判斷對錯・聽對話選資料'}）`, '#listen')] } }]   // 12-06c：沒有 key＝三座島都有，題目照島出（app.js listenSet）
      .concat([...new Set(tb.map(bk))].map(b => ({ t: '📘 課本 ' + b, key: bkKey(b) || 'g5a', fold: 1, units: tb.filter(x => bk(x) === b).map(x => U('', String(x.title).replace(/^[五六][上下] /, ''), { learn: [A('📖', '教學', `#tb/${x.id}/learn`)], practice: [A('✏️', '練習', `#tb/${x.id}/practice`)], test: [A('📝', x.oral ? '考試・🎤 口語考試' : '考試', `#tb/${x.id}/test`)] }, 'tb:' + x.id)) })))
      // 國一段考模擬（每冊 3 份，範圍讀 data/textbook-g7.js 的 G7.MOCKS；#tb/<模擬 id>/test 是 app.js 的開考頁）
      .concat([...new Set(tb.map(bk))].map(b => ({ t: '📝 ' + b + '段考模擬', key: bkKey(b) || 'g5a', acts: { test: ((window.G7 && G7.MOCKS) || []).filter(M => M.book === b).map(M => A('📝', `段考模擬 ${M.id.slice(-1)}（${M.units.map(x => (x === '*' ? '全冊複習' : 'U' + x.slice(-1))).join('、')}，30 題）`, `#tb/${M.id}/test`)) } })).filter(s => s.acts.test.length))
      .concat([{ t: '📰 英文閱讀', acts: { practice: [A('📰', '英文閱讀測驗 200 篇（從簡單的開始）', 'english-reading/index.html')] } },
        { t: '🏅 全民英檢', acts: { learn: [A('🔤', '中級單字', 'gept/words.html?lv=i'), A('🔤', '中高級單字', 'gept/words.html?lv=u')], practice: [A('🏅', '題型練習（初級～高級）', 'gept/index.html')], test: [A('🏅', '初試模擬考、複試寫作口說', 'gept/index.html')] } }]), 'english', '英文');
  }
  // 📝 國語／📙 國文（JH_CHINESE_SPEC §5-2、§5-3）：12-04 三座島不混：五六年級島只有國小國語、國一／國二島只有那個年級的國文冊（byGrade → KG.only）
  //   教科書版本（KidsVersions.chosen('chinese')）：不指定＝列這座島 ready 的冊、冊名標版本；選了版本＝那一版的冊排前面；選的版本在這個年級沒有冊 → 頂端一行說明（只在國中島）
  function zhCat() {
    const v = KG ? KG.view() : 'G5', J = v !== 'G5', vf = KG ? KG.viewFor('chinese') : v, c = (window.KidsVersions && KidsVersions.chosen('chinese')) || '';
    const zh = [{ t: '📚 閱讀素養', acts: { practice: [A('📚', '閱讀素養 300 篇（L1～L4）', go('chinese', 'reading', 'practice'))] } },
      { t: '📜 成語故事 100', acts: { learn: [A('📜', '讀成語故事', go('chinese', 'idioms', 'learn'))], practice: [A('📜', '成語素養閱讀', go('chinese', 'idioms', 'practice'))], test: [A('📝', '成語單元測驗、總測驗', go('chinese', 'idioms', 'test'))] } },
      { t: '✏️ 作文', acts: { learn: [A('✏️', '修辭課', go('chinese', 'writing', 'learn'))], practice: [A('✏️', '作文題目：①審題～⑤心智圖', go('chinese', 'writing', 'practice'))] } }]
      .map(s => Object.assign(s, { key: 'G5' }));   // 國小國語：只在五六年級島
    if (!KG) return zh;
    const jc = JC_BOOKS.map((b, i) => {
      const p = JC_PUB[b.pub] || [b.pub, ''], z = id => /-z\d+$/.test(id);
      return { i, pn: p[0], pv: p[1], key: b.id, tr: KG.bookTrack(b.id), t: `📙 國文 ${b.name}（${p[0]}）`, fold: 1, sum: jcSum(b),
        units: (b.units || []).map(u => { const id = 'jc-' + u[0]; return U(jcNo(u[0]), u[1], { learn: [A('📖', '學：課文・注釋', go('chinese', id, 'learn'))], practice: [A('✏️', z(u[0]) ? '練習 10 題' : '練習 15 題', go('chinese', id, 'prac'))], test: z(u[0]) ? [] : [A('📝', '單元測驗 20 題', go('chinese', id, 'test'))] }, 'jc:' + u[0]); }) };
    });
    const sc = s => (c && s.pv === c && s.tr === vf ? 0 : s.tr === vf ? 1 : c && s.pv === c ? 2 : 3), top = jc.length ? Math.min(...jc.map(sc)) : 3;
    jc.sort((a, b) => sc(a) - sc(b) || a.i - b.i);
    const VN = { h: '翰林', k: '康軒', n: '南一' };
    const note = !jc.length || !c || !J ? '' : c === 'n' ? '南一版國文還沒做，先列出已做好的版本；跟南一同一課的單元有標記。'
      : top === 1 ? `${VN[c]}版${KG.NAMES[vf]}國文還沒做，先給你${[...new Set(jc.filter(s => sc(s) === 1).map(s => s.pn))].join('、')}版。` : '';
    return byGrade((note ? [{ t: '', note }] : []).concat(zh, jc), 'chinese', '國文');
  }
  const geoCat = () => [['地圖技能', '🧭'], ['臺灣篇', '🏝️'], ['世界篇', '🌐']].map(([g, ic]) => ({ t: ic + ' ' + g, units: GEO_UNITS.filter(x => x[2] === g).map(([id, t], i) => U(`${i + 1}.`, t, { learn: [A('🎬', '開場・📖 重點', go('geo', id, 'learn'))], practice: [A('✏️', '練習 3 組', go('geo', id, 'practice'))], test: [A('📝', '單元測驗', go('geo', id, 'test'))] }, 'geo:' + id)) }));
  const histCat = () => [{ t: '📖 時光搖搖車', acts: { learn: [A('📖', '世界史漫畫 42 話（7 冊）', 'comics/index.html'), A('🗺️', '歷史地圖：每一話發生在哪裡', go('history', 'map', 'learn'))] } }];
  const CAT = { math: mathCat, social: () => mmCat('social'), science: () => mmCat('science'), english: enCat, chinese: zhCat, geo: geoCat, history: histCat };
  const HINT = { learn: '📖 先看懂：教學、看重點、動畫都在這裡。', practice: '✏️ 一題一題做，答錯的會自動放進「這科錯題」。', test: '📝 單元測驗、考卷、總複習：考完看分數。' };
  const EMPTY = { history: { practice: '漫畫每一話看完，都有 5 題小測驗（在「📖 學」的漫畫裡）。', test: '漫畫每一話看完，都有 5 題小測驗（在「📖 學」的漫畫裡）。' } };
  const actH = a => `<a class="act${lockOff(a.dk)}" href="${esc(a.href)}">${a.i} ${esc(a.t)}${lockTag(a.dk)}</a>`;
  // 📚 教科書版本（data/textbook-versions.js）：家長選了版本 → 國一單元旁標「康軒 1-2」；不指定、國小單元＝不標
  const verTag = (k, dk) => { const V = window.KidsVersions, t = V && k && dk ? V.label(k, String(dk).replace(/^.*:/, '')) : ''; return t ? `<small class="tbv">${esc(t)}</small>` : ''; };
  const unitH = (u, tab, k) => `<div class="unit${lockOff(u.dk)}"><h3>${u.un ? `<span class="un">${esc(u.un)}</span>` : ''}${esc(u.name)}${verTag(k, u.dk)}${lockTag(u.dk)}${doneTag(u.dk)}</h3><div class="acts">${u.T[tab].map(actH).join('')}</div></div>`;
  function tabHtml(k, tab) {
    const parts = CAT[k]().map(sec => ({ sec, units: (sec.units || []).filter(u => (u.T[tab] || []).length), acts: (sec.acts || {})[tab] || [] })).filter(p => p.units.length || p.acts.length || p.sec.note);
    // 冊別收合：預設打開第一冊還沒學完的（使用者開關過就照他的；沒有 dk 的單元不算「還沒學完」）；12-04 起只剩這座島的冊
    const unfinished = p => p.units.some(u => { if (!u.dk) return false; try { const r = window.KidsDone && KidsDone.result(u.dk); return !r || r.status !== 'done'; } catch (e) { return true; } });
    const folds = parts.filter(p => p.sec.fold), last = k === 'math' ? mathBook.get() : '', fo = (last && folds.find(p => bkName(p.sec.t) === last) || folds.find(unfinished) || folds[0] || {}).sec;
    const jump = k === 'math' && folds.length > 1 ? `<div class="bk-jump" role="group" aria-label="跳到哪一冊">${folds.map(p => { const g = bkName(p.sec.t); return `<button type="button" class="btn${p.sec === fo ? ' primary' : ''}" data-bk="${esc(g)}">${esc(g)}</button>`; }).join('')}</div>` : '';
    const isOpen = sec => { const v = bookOpen[k + ':' + sec.t]; return v != null ? v : sec === fo; };
    const body = p => (p.units.length ? `<div class="units">${p.units.map(u => unitH(u, tab, k)).join('')}</div>` : '') + (p.acts.length ? `<div class="acts">${p.acts.map(actH).join('')}</div>` : '');
    return `<p class="tabhint">${HINT[tab]}</p>` + jump + (parts.length ? parts.map(p => p.sec.note ? (p.sec.t ? `<h2 class="gradeh">${esc(p.sec.t)}</h2><p class="card center muted grade-wip" id="grade-wip">${esc(p.sec.note)}</p>` : `<p class="card center muted" id="jc-note">${esc(p.sec.note)}</p>`) : p.sec.fold
      ? `<details class="book" data-g="${esc(p.sec.t)}" data-def="${isOpen(p.sec) ? 1 : 0}"${isOpen(p.sec) ? ' open' : ''}><summary class="tiles-h">${esc(p.sec.t)}${p.sec.sum ? `<span class="bk-n">${esc(p.sec.sum)}</span>` : p.units.length ? `<span class="bk-n">${p.units.length} 個單元</span>` : ''}</summary>${body(p)}</details>`
      : `<h2 class="gradeh">${esc(p.sec.t)}</h2>${body(p)}`).join('') : `<p class="card center muted" id="tab-empty">${(EMPTY[k] || {})[tab] || `這一科還沒有「${NAME[tab]}」的內容。`}</p>`);
  }
  // 🎯 今天的〇〇：今日清單裡這一科的那一項（登入後才有清單）
  function stripHtml(k, s) {
    let T = null; try { const Au = window.KidsAuth; if (Au && Au.configured() && Au.isLoggedIn() && window.KidsDaily) T = KidsDaily.today(); } catch (e) { }
    const rs = T ? T.rows.filter(r => r.k === k) : [], r = rs.find(x => !x.done) || rs[0];
    if (!r) return '';
    const sub = r.done ? null : (r.subs || []).find(x => !x.done), href = String((sub || r).href || '').replace(/^index\.html(?=#)/, '');
    return `<a class="today-strip" id="today-strip" href="${esc(href)}"><span>🎯 今天的${esc(s.n)}</span><b>${esc(r.name)}${sub ? '・' + esc(sub.name) : ''} ${(sub || r).n} / ${(sub || r).goal} ${esc(r.unit)}</b><span class="go">${r.done ? '✓ 完成了' : '▶ 接著做'}</span></a>`;
  }
  function mkCount(k) {
    try {
      if (k === 'english') return (window.KEApp && KEApp.mistakeN ? KEApp.mistakeN() : 0) + (KM() ? KM().count('gept') : 0);
      return MK_SUBJ.includes(k) && KM() ? KM().count(k, '', true) : 0;   // 🏝️ 只算這座島＋共用的（KEApp.mistakeN 也是）
    } catch (e) { return 0; }
  }
  // 📕 英文：英文錯題庫（app.js #mistakes；#mistakes/go 一鍵開始）＋全民英檢、英文閱讀的錯題
  function enMk() {
    let n = 0, g = []; try { n = window.KEApp && KEApp.mistakeN ? KEApp.mistakeN() : 0; g = KM() ? KM().list('gept') : []; } catch (e) { }
    const more = [['e', '初級'], ['i', '中級'], ['u', '中高級'], ['a', '高級']].map(([v, t]) => [v, t, g.filter(e => e.p && e.p.u === v).length]).filter(x => x[2]).map(([v, t, c]) => A('🏅', `全民英檢・${t}錯題（${c} 題）`, `gept/practice.html?mistakes=1&lv=${v}`));
    const r = g.filter(e => e.p && e.p.u === 'r').length; if (r) more.push(A('📰', `英文閱讀錯題（${r} 題）`, 'english-reading/index.html?mistakes=1'));
    return `<div class="mk-top"><a class="btn primary big" id="en-mk-go" href="#mistakes/go">✏️ 開始重練（${Math.min(n, 30)} 題）</a><a class="btn big" id="en-mk-list" href="#mistakes">📋 看英文錯題（${n} 題）</a></div>`
      + (more.length ? `<h2 class="gradeh">其他英文錯題</h2><div class="acts">${more.map(actH).join('')}</div>` : '');
  }
  function tabPage(k, s, tab, unit) {
    if (animOnly(k)) {   // 只有動畫：不放四分頁、學會幾題、錯題（都會是 0），直接列動畫
      box.innerHTML = `<p class="card center muted" id="anim-only">${esc(KG.NAMES[KG.view()] + s.n)}現在只有動畫，練習題和測驗還沒做。</p><section class="tab-body" id="tab-body" data-tab="learn"></section>`;
      $id('tab-body').innerHTML = tabHtml(k, 'learn'); return;
    }
    const nm = esc(s.n), n = mkCount(k);
    box.innerHTML = stripHtml(k, s) + starLine(k, s) + `<nav class="tabs4" role="tablist" aria-label="${nm}的四個分頁">${[['learn', '📖 學', '看懂'], ['practice', '✏️ 練', '做題'], ['test', '📝 考', '測驗'], ['mistakes', '📕 這科錯題', '再練一次']].map(([id, t, sm]) =>
      `<a class="tab4${id === tab ? ' on' : ''}" role="tab" aria-selected="${id === tab}" data-tab4="${id}" href="#s/${k}/${id}"><span>${t}${id === 'mistakes' && n ? `<span class="n">${n}</span>` : ''}</span><small>${sm}</small></a>`).join('')}</nav>`
      + `<section class="tab-body" id="tab-body" data-tab="${tab}"></section><p class="center"><a class="btn" href="map.html">🗺️ 課程地圖：看哪些單元學完了</a></p>`;
    const el = $id('tab-body');
    if (tab !== 'mistakes') {
      el.innerHTML = tabHtml(k, tab);
      el.onclick = e => { const b = e.target.closest('[data-bk]'); if (!b) return; openBook(b.dataset.bk); el.innerHTML = tabHtml(k, tab); const d = el.querySelector('.book[open]'); if (d) d.scrollIntoView(); };
      return;
    }
    el.innerHTML = `<p class="tabhint">📕 ${nm}答錯的題目都在這裡，答對就會慢慢畢業。全部科目的錯題在 <a href="mistakes.html">我的錯題本</a>。</p>`;
    if (k === 'english') { el.insertAdjacentHTML('beforeend', enMk()); return; }
    if (!MK_SUBJ.includes(k) || !KM()) { el.insertAdjacentHTML('beforeend', `<p class="card center muted" id="tab-empty">${k === 'history' ? '漫畫小測驗的錯題還沒接進錯題本。' : '目前沒有錯題 🎉'}</p>`); return; }
    el.insertAdjacentHTML('beforeend', reviewBar(k));
    const d = document.createElement('div');
    KM().page(d, { k, n: s.n, units: MM_UNITS[k] && MM_UNITS[k].filter(x => ok(k, x[0])), unit, ulist: k === 'math' ? MATH_UNITS : k === 'geo' ? GEO_MK_UNITS : undefined });
    const h = d.querySelector('header.top'); if (h) h.remove();   // 標題、← 回去改由科目頁的頂列和分頁
    el.appendChild(d);
  }
  // 這個活動是不是目前這座島的（單段動畫 anim-ca 沒有冊別碼，看登記表的單元）
  const bkOf = x => (x.un[0] || '').slice(0, 3);
  const mine = (k, id) => { const x = k === 'math' && ANIM_SEGS.find(y => 'anim-' + y.c.toLowerCase() === id), a = (ACTS[k] || []).find(y => y.id === id); return !!a && KG.only([x ? bkOf(x) : a.key || a.id], null, { subject: k }).length > 0; };
  // 🔒 網址指到別的年級的活動、單元（帳號鎖定年級；沒鎖定＝false）
  const other = (k, sub) => { if (!KG || !KG.lock() || TAB4.includes(sub)) return false; const u = (/^mistakes(?:-go)?-([a-z0-9]+)$/.exec(sub) || [])[1], x = k === 'math' && ANIM_SEGS.find(y => 'anim-' + y.c.toLowerCase() === sub), a = (ACTS[k] || []).find(y => y.id === sub); return u ? /\d/.test(u) && !ok(k, u) : !!a && !a.href && !ok(k, x ? x.un[0] : a.key || a.id); };
  const backTab = m => (/^(learn|read)$/.test(m) ? 'learn' : /^(test|exam)$/.test(m) ? 'test' : m === 'mistakes' ? 'mistakes' : 'practice');

  function route() {
    const h0 = location.hash || '', R = redirect(h0);
    if (R) { location.replace(R); return; }
    const view = !h0 || h0 === '#' || h0 === '#home' ? 'home' : /^#island\//.test(h0) ? 'all' : /^#s\//.test(h0) ? 'subj' : 'app';
    // 12-04：進 #island/<島> 換到那座島；回首頁自動回主年級的島（只在不同時才寫，免得首次進站的「你讀幾年級？」被當成選過）
    if (KG && view === 'all' && KG.island() !== h0.slice(8)) KG.setIsland(h0.slice(8));
    if (KG && view === 'home' && KG.island() !== KG.mainIsland()) KG.setIsland(KG.mainIsland());
    const { k, sub, mode } = parse();
    if (view === 'subj' && other(k, sub)) {
      document.body.classList.remove('home-page'); document.documentElement.classList.remove('frame-mode');
      if (homeEl) homeEl.hidden = true; app.hidden = true; box.hidden = false; nav('app'); box.innerHTML = KG.blockHtml(); setH(); return;
    }
    // 國三島（KG.mainOk＝false）只有數學：開別的頁、別的科、別年級的活動 → 先換回主年級的島，照原本的內容開
    if (KG && view !== 'all' && !KG.mainOk(KG.view()) && !(view === 'subj' && KG.has(k, KG.view()) && (TAB4.includes(sub) || /^mistakes/.test(sub) || mine(k, sub)))) KG.setIsland(KG.mainIsland());
    const s0 = SUBJ.find(x => x.k === k);
    // 12-04e：國中島的數學什麼都還沒有就直接打網址進來 → 回這座島，不放「製作中」頁（國一、五六年級的數學照舊）
    //   12-22 國二數學只有動畫：練、考、錯題的網址 → 學；別年級的活動 → 回這座島
    if (KG && view === 'subj' && k === 'math' && KG.view() !== 'G5' && !KG.has('math', KG.view())) { location.replace('#island/' + KG.island()); return; }
    if (view === 'subj' && animOnly(k) && sub !== 'learn' && !mine(k, sub)) { location.replace(TAB4.includes(sub) || /^mistakes/.test(sub) ? `#s/${k}/learn` : '#island/' + KG.island()); return; }
    const s = s0 && k === 'chinese' && KG && KG.view() !== 'G5' ? Object.assign({}, s0, { n: '國文' }) : s0;   // 科目名照檢視：國小「國語」、國中「國文」（JH_CHINESE_SPEC §5-2）
    document.body.classList.toggle('home-page', view === 'all');   // island.css：有 home-page 才顯示學習島
    if (homeEl) homeEl.hidden = view !== 'home';
    nav(view, s);
    if (view !== 'subj') { document.documentElement.classList.remove('frame-mode'); box.hidden = true; box.innerHTML = ''; app.hidden = view !== 'app'; setH(); return; }
    app.hidden = true; box.hidden = false;
    saveSubj(k);
    const acts = ACTS[k], mk = /^mistakes(-go)?(?:-([a-z0-9]+))?$/.exec(sub), a = !mk && acts && acts.find(x => x.id === sub && !x.href);
    document.documentElement.classList.toggle('frame-mode', !!a);
    if (TABBED.includes(k) && (TAB4.includes(sub) || (mk && !mk[1]))) {
      const unit = mk && mk[2] && (MM_UNITS[k] || []).some(x => x[0] === mk[2]) ? mk[2] : '';
      tabPage(k, s, mk ? 'mistakes' : sub, unit);
      window.scrollTo(0, 0); setH(); return;
    }
    if (mk && MK_SUBJ.includes(k) && KM()) {
      const unit = mk[2] && (MM_UNITS[k] || []).some(x => x[0] === mk[2]) ? mk[2] : '', back = `#s/${k}/mistakes${unit ? '-' + unit : ''}`;
      if (!mk[1] || k === 'ai') {
        document.documentElement.classList.remove('frame-mode');
        if (mk[1]) KM().aiPlay(box); else KM().page(box, { k, n: s.n });   // AI 錯題（錯題本「探索」分頁連過來）
      } else {
        document.documentElement.classList.add('frame-mode');
        const src = k === 'math' ? mathMkSrc() : (!unit && jhMkSrc(k, mk[2])) || (k === 'chinese' ? 'chinese/reading.html?mistakes=1' : k === 'geo' ? 'geo/unit.html?mistakes=1'
          : `${/^g[7-9][ab]\d/.test(unit) ? sciPage() : `mindmap/${k}.html`}?mistakes=1${unit ? '&u=' + unit : ''}`);   // 國一自然的單元 → science7 頁
        box.innerHTML = `<div class="frame-top"><a class="btn" href="${back}">← 回錯題本</a><b>📕 ${s.n}錯題練習</b></div><div class="frame-wrap"><iframe src="${src}" title="${s.n}錯題練習" allow="clipboard-write; web-share"></iframe></div>`;
      }
      window.scrollTo(0, 0); setH(); return;
    }
    if (!a) { location.replace(TABBED.includes(k) ? `#s/${k}/${defTab(k)}` : '#home'); return; }
    // 活動 iframe：從分頁點進來的帶 ?tab=<模式>（活動頁直接開在那個模式；src 自己已經有 tab 的不再加）；← 回到原本那個分頁
    if (k === 'math' && a.grp && /^g\d[ab]/.test(a.id)) openBook(a.grp);   // 看完回清單＝還是這一冊
    const bt = animOnly(k) ? 'learn' : backTab(mode), src = a.src + (mode && mode !== 'mistakes' && !/[?&]tab=/.test(a.src) ? (a.src.indexOf('?') >= 0 ? '&' : '?') + 'tab=' + mode : '');
    const back = TABBED.includes(k) ? [`#s/${k}/${bt}`, `← 回${s.n}・${NAME[bt]}`] : k === 'ai' ? ['ailab/index.html', '← 回 AI 實驗室'] : ['#home', '← 回首頁'];
    box.innerHTML = `<div class="frame-top"><a class="btn" href="${back[0]}">${back[1]}</a><b>${a.icon} ${a.title}</b></div><div class="frame-wrap"><iframe src="${esc(src)}" title="${esc(a.title)}" allow="clipboard-write; web-share"></iframe></div>`;
    window.scrollTo(0, 0); setH();
  }
  // 冊別收合的開關記在這一頁（四個分頁共用同一冊的開關）
  // 畫出來就是 open 的 <details> 也會發一次 toggle：跟畫的時候一樣（data-def）就不算使用者開關，不記（不然 kids-done.js 晚載入後「第一冊沒學完的」會被蓋掉）
  box.addEventListener('toggle', e => { const d = e.target; if (!d || !d.classList || !d.classList.contains('book') || !d.dataset.g) return; /* 錯題庫的分冊（.mk-book）沒有 data-g，不記 */ const key = parse().k + ':' + d.dataset.g; if (String(+d.open) === d.dataset.def) delete bookOpen[key]; else { bookOpen[key] = d.open; if (d.open && parse().k === 'math') mathBook.set(bkName(d.dataset.g)); } }, true);
  window.addEventListener('hashchange', route);
  // 在島頁上別處呼叫 setIsland（沒換網址）：網址跟著換成新島 → route 重畫標題、直達列（不然下次 route 會被舊網址換回去）
  window.addEventListener('kids:island', e => { const g = e.detail && e.detail.island; if (g && /^#island\//.test(location.hash) && location.hash !== '#island/' + g) location.replace('#island/' + g); });
  // 帳號同步把別台的紀錄合併進來：正在看科目頁（不是開著 iframe）就重畫，卡片上的「過了幾關」、錯題數才會是新的
  // （AI 錯題正在重答時不重畫，免得打斷）；⭐ 也跟著更新
  const redrawTiles = () => { star(); if (!box.hidden && !box.querySelector('iframe') && !/\/mistakes-go/.test(location.hash)) route(); };
  window.addEventListener('kids-sync-updated', redrawTiles);
  // 單元完成狀態：kids-done.js 比這支晚載入，載完再畫一次；本機紀錄變了（子框寫進來的 storage 事件）也重畫卡片
  window.addEventListener('kids-done-changed', redrawTiles);
  window.addEventListener('kids-grade-changed', redrawTiles);   // 🎓 切換年級：科目頁照新年級重排
  window.addEventListener('kids:island', redrawTiles);   // 🏝️ 換島（KG.setIsland）：科目頁照新島重畫
  window.addEventListener('kids-versions-changed', redrawTiles);   // 📚 家長改教科書版本：單元旁的課次標籤跟著換
  window.addEventListener('storage', star);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', redrawTiles);
  window.addEventListener('load', star);
  route();
})();
