# 小朋友學習站 localStorage key 盤點（搬家用）

> 2026-12-02 盤點。範圍：`G:\Yoda x Claude\小朋友學習站\` 全站 `.js`／`.html`／`.mjs`（含 `game\` 的原始碼與打包後的 `assets\hw.js`、`assets\kt.js`），
> 排除 `vendor\`、`test\`、`考卷\`、`scratchpad\`、`node_modules\`、`_build\`、`game\hero-world\src\tools\`（e2e 測試）、`mindmap\_demo\`。
> 以程式碼為準（`sync.js` 的 `WATCH`／`PG_KEYS`、`syncmerge.js` 的 `pgFromLocal`／`pgApply`），README 只當線索。

分類：

- **A 有同步，不用搬**：整個 key 都在同步文件裡，新網域登入、綁回同步碼後會自己拉回來。
- **A＋B（部分）**：key 的「進度」有同步，但有一部分只在本機（作文內容、開放題寫的字、`_seen`、次數細節…）。要保住那部分就得搬。
- **B 只在本機，要搬**：遊戲存檔、設定、本機次數、程式庫…
- **C 不能搬／不用搬**：登入、同步配對、家長密碼、拍照批改、學習幣（伺服器為準的快取或佇列）、可重算的快取。

---

## 摘要

| 類別 | key 數 | 說明 |
|---|---|---|
| A 有同步 | 21 | 英文作答／學會／錯題、心智圖、天平、Scratch、各科錯題庫、單元完成、每日統計、漫畫、動畫、閃卡、應用題分級、地理每題次數、國中國文／社會／自然進度（經國中分區） |
| A＋B（部分） | 10 | 作文、國語閱讀、成語、素養題組、單元測驗、英檢、英文閱讀、機器人實驗室進度、數學年級單元、英文 agg |
| B 只在本機 | 43 個 key（白名單 39 項：`hi_*`、`fin_boss_v1:*` 兩個前綴＋37 個精確 key） | 設定、遊戲存檔、程式庫、本機次數 |
| C 不能搬 | 27 | 登入、同步（含國中分區狀態）、家長密碼、拍照批改、學習幣快取／佇列、遊戲時間快取／佇列、可重算快取、`hw_mode`、國一自然本機附屬、家長貼上的國文課文（不進黑名單 json，見 C 表）、最近出的考卷、段考複習上次選的範圍 |
| sessionStorage | 4 | `kids_exam_paper`（段考複習）、`ks_parent_all`（家長看全部錯題的 1 分鐘票）、`kids_parent_pass`（家長區進出卷頁的 1 分鐘票）、`kids_paper_take`（考卷線上作答），見文末 |
| IndexedDB | 3 個資料庫 | `hw_world`、`hw_creative`（方塊世界）、`kids_town`（小朋友鎮）——不是 localStorage，見文末 |

### B 類最壞情況總大小

| 範圍 | UTF-16 字元數（JSON 字串長度） | UTF-8 bytes |
|---|---|---|
| 純 B（白名單） | 約 **920,000 字**（瀏覽器裡佔 ≈ 1.84 MB） | 約 **0.93 MB** |
| A＋B 這 10 個 key 整份 | 約 2,300,000 字 | 約 5.67 MB（作文、開放題的中文一字 3 bytes） |
| 合計（B＋A＋B 整份） | 約 3,220,000 字 | 約 6.60 MB |
| 典型（一般小孩用一兩個月） | B 約 45,000 字；A＋B 約 85,000 字 | 約 0.15 MB |

- 純 B 的最壞值幾乎都來自兩個 key：`kids_bot_lib`（程式庫，程式碼上限 30 個 × 16,384 B ＝ 491,520 B）＋`kids_lab_ws`（實驗室草稿，最多 30 關但每關**沒有大小上限**，估 30 × 10 KB ＝ 300,000 字）。
- A＋B 的最壞值來自開放題寫的字（每題程式截在 2,000 字：國語閱讀 450 題、成語 210 題、素養題組 82 題）和作文（150 題 × 每題 normState 上限）。這是理論值，小孩不會每題寫滿 2,000 字。
- **實際上限＝舊網域的 localStorage 配額（各瀏覽器約 5 MB）**，因為 A 類的 `ke_log`（壓縮門檻 500 KB）等也擠在同一個配額裡，上面的理論合計在舊網域根本存不下。migrate 程式至少要能處理 ~5 MB，**不能用網址參數傳**（用 postMessage／分段）。

### 怎麼估的

1. 每個 key 找寫入的程式，看有沒有上限：`slice(-N)`、`slice(0, N)`、`*_MAX` 常數、`normState` 之類的截斷函式。
2. 有上限：上限筆數 × 每筆 JSON 長度（例：`kids_coin_seen`＝7 科 ×（約 30 字＋21 天 × 13 字）≈ 2,200 字）。
3. 沒上限：照資料題數估（例：`kids_mm_ia`＝互動圖題約 300 題 × 每筆約 55 字），在表裡標「無上限，估 X」。
4. 字元數＝`JSON.stringify(value).length`（UTF-16 code units）；UTF-8 bytes＝ASCII 1、中文 3。中文多的只有作文與開放題（作文每題約 2,450 字，其中約 1,340 個中文字 → 約 5,100 B）。
5. key 名本身的長度（10～20 字）也算進合計，但量級可忽略。

---

## A：有同步，不用搬（21）

| key | 來源檔（主要寫入） | 用途 | 大小 典型／最壞 | 個資 |
|---|---|---|---|---|
| `ke_log` | app.js、game/hero-world/src/core/learnlog.js、ui/quiz.js、town/main.js | 英文每題作答紀錄 `{t,id,m,k,y,ok,a,r}` | 100 KB／約 500 KB（超過 `MAX_BYTES` 500 KB 就壓進 ke_agg） | 含小孩輸入的作答（`a` 每筆截 120 字，多為英文單字） |
| `ke_learned` | app.js | 按「學會了」的項目＋取消墓碑 | 20 KB／估 200 KB | 否 |
| `ke_mistakes` | app.js、hero-world learnlog.js、quiz.js | 英文錯題本（墓碑最多 300 筆） | 5 KB／估 50 KB | 否 |
| `ke_progress` | app.js（sync.js 以 `ke_sync_ctr` 加總） | 英文星星、回數 `{stars,quizzes}` | 40 字／40 字 | 否 |
| `ke_correct` | app.js、sync.js writeLocal | 答對過的題目 id 清單（由 ke_log＋ke_agg 重算，同步時重建） | 20 KB／估 200 KB | 否 |
| `kids_mm_progress` | mindmap/mindmap.js | 社會／自然心智圖過關、複習（`_` 開頭示範時鐘只在本機，可忽略） | 5 KB／估 20 KB | 否 |
| `kids_mm_blanks` | mindmap/mindmap.js | 挖空／背架構每詞紀錄（`q`、`lastShown` 只在本機，只影響出題順序） | 30 KB／約 150 KB | 否 |
| `tianping-eq-list-v2` | math/balance.html（另有瞬間寫入就刪的 `tianping-eq-list-v2-probe` 測試鍵） | 天平題目清單（最多 30 題） | 500 字／約 1.5 KB | 否（自己出的題目是算式） |
| `kids_scratch_done` | game/scratch-td/web/lesson1～7.html | Scratch 講義每項完成時間 | 1 KB／約 3 KB | 否 |
| `kids_mistakes` | kids-mistakes.js | 各科錯題庫（social／science／math／ai／chinese／geo／gept／finance） | 10 KB／估 160 KB | 否 |
| `kids_done` | kids-done.js、kids-lock.js、kids-daily.js | 單元完成補存紀錄（課本考試、心智圖、天平、短除法、AI、地理…） | 5 KB／估 20 KB | 否 |
| `kids_daily` | kids-daily.js | 每日學習統計（90 天、`DD_MAX` 3,750 B） | 1 KB／約 3.8 KB | 否 |
| `kids_daily_goal` | kids-daily.js | 每日進度清單目標（最新 3 筆、160 B） | 100 字／160 字 | 否 |
| `kids_comic` | comics/comic.js | 漫畫看過哪幾話＋下一話（看的時間只在本機，同步後記 1，不影響進度） | 500 字／約 1.2 KB | 否 |
| `kids_anim` | math/anim.js | 動畫教學看過哪幾段（`rot` 輪替順序只在本機） | 2,500 字／約 2.5 KB | 否 |
| `kids_mm_cards` | mindmap/mindmap.js | 閃卡看過哪幾張（翻卡時間只在本機，同步後記 1） | 3 KB／估 20 KB | 否 |
| `kids_word_lv` | math/word-level.js | 應用題各難度答對題數（同步封頂 99，只影響出題順序） | 200 字／約 1 KB | 否 |
| `kids_geo_q` | kids-daily.js（geoBump） | 地理每題答對幾次（1／2） | 2 KB／約 10 KB | 否 |
| `kids_jh_zh` | chinese/jh/jh-core.js、jh.js | 國中國文進度（12-03，JH_CHINESE_SPEC §4-5）：各單元每題答對次數、練習／測驗最佳、做過幾次；**只經國中分區 `jzh` 同步**（主文件 readLocal 不讀） | 1 KB／估 20 KB | 否 |
| `kids_jh_so` | social7/s7.js、s7-core.js | 國一社會進度（12-03，G7_SOCIAL_SPEC 的 `kids_s7` 改名）：done 物件＋q1／q2 旗標；**只經國中分區 `jso` 同步** | 1 KB／估 10 KB | 否 |
| `kids_jh_sc` | mindmap/mindmap.js（g7 單元） | 國一自然進度（12-03，G7_SCIENCE_SPEC §7）：各單元 ok／cz／qz／test…；**只經國中分區 `jsc` 同步** | 1 KB／估 10 KB | 否 |

## A＋B（部分）：進度有同步、有一塊只在本機（10）

| key | 來源檔 | 用途 | 只在本機、要搬的部分 | 大小 典型／最壞（整份） | 個資 |
|---|---|---|---|---|---|
| `kids_writing` | chinese/writing/writing.js | 作文：`t`＝150 題各自的寫作狀態、`l`＝22 課最佳 %／次數 | **`t.<題>` 的內容**（發想 ideas 最多 30 條 × 12 字、四段主旨 main 4 × 40 字、keep／para、步驟 st）；同步的只有「哪題完成、課的最佳 % 與次數」 | 30 KB／約 369,000 字（770 KB UTF-8） | **含個資（小孩寫的文字）** |
| `kids_zh_reading` | chinese/reading.js | 國語閱讀 300 篇（2026-12-03 起；第一批 100 篇＋第二批 200 篇）：best、n、at、done、open | **`open`（開放題寫的字，每題截 2,000 字，共 450 題）**、at、done 時間 | 10 KB／約 910,000 字（2.7 MB） | **含個資（小孩寫的文字）** |
| `kids_zh_idioms` | chinese/idioms/idioms.js | 成語故事 100：best、n、at、done、open | **`open`（每題截 2,000 字，共 210 題）** | 10 KB／約 432,000 字（1.27 MB） | **含個資（小孩寫的文字）** |
| `kids_mm_lit` | mindmap/mindmap.js | 社會／自然素養題組：best、n、at、open | **`open`（每題截 2,000 字，共 82 題）** | 5 KB／約 169,000 字（497 KB） | **含個資（小孩寫的文字）** |
| `kids_mm_exam` | mindmap/mindmap.js | 單元測驗／段考模擬：best、last、n、at | `_seen`（7 天內做過的題，避免重複出題；價值低）、n 的確切次數 | 2 KB／估 10 KB | 否 |
| `kids_gept` | gept/gept.js | 英檢：best、mock、task、ok | `ok`（每題答對次數，約 2,300 題）、中高級 `u` 的成績與模擬考（不同步）、mock 第 9～60 筆、best 的 c／n／t；task 只有家長給的分數、**沒有**小孩寫的字 | 5 KB／估 55 KB | 否 |
| `kids_en_reading` | english-reading/reading.js | 英文閱讀 200 篇 | `a`（每篇次數、最佳 %、時間）、`ok`（每題答對次數）；同步的只有 `p`（照順序完成到第幾篇） | 3 KB／估 26 KB | 否 |
| `kids_lab` | ailab/lab-page.js | 🤖 機器人實驗室 100 關：s 星星、best、t | `best`（最少積木／步數）、`t`（第一次過關時間）；星星 s 有同步 | 1 KB／約 5 KB | 否 |
| `kids_mg` | math/grade.html | 數學五下～六下各題答對次數 `c:{題id:1|2}` | **除了線對稱 g5a7 答對 2 次以外全部**（README 說只影響抽題順序；程式也拿來判「學過 2 次不算每日題數」） | 3 KB／估 26 KB（26 單元 × 約 60 題 × 16 字） | 否 |
| `ke_agg` | app.js | 英文壓縮過的舊作答（每題一筆） | 每題 `n`（答題次數）、確切的 `k`、`fc` 時間（家長頁各主題正確率用）；同步的只有封頂 2 的答對次數 | 0／估 300 KB（ke_log 超過 500 KB 才開始有） | 否 |

> A＋B 怎麼搬：同步合併規則對這 10 個 key 都是「只補上、取大、聯集」（`pgApply` 不刪本機任何東西），所以**整份照抄**到新網域是安全的。
> 但建議 migrate 在新網域「該 key 還不存在」時才寫；若已存在（已經先登入同步過），要嘛跳過、要嘛先寫入再觸發一次完整同步讓 merge 補回，不要拿舊值直接蓋掉新值。

## B：只在本機，要搬（43 個 key）

> 12-03 更正：`kids_fin_step`、`kids_lab_ok` 其實是**部分同步**（哪個欄位有同步寫在表裡）。搬家程式照樣整份搬（新網址已有同名 key 時新網址為準），有同步的那塊換台後也會從同步拉回來，所以兩個 key 留在 B 白名單、清單不動。

| key | 來源檔 | 用途 | 大小 典型／最壞 | 個資 |
|---|---|---|---|---|
| `ke_settings` | app.js、subjects.js、grades.js、nocopy.js | 英文語速、口音、上次位置、目前科目、單字範圍、數學上次打開哪一冊（`mbook`）、🎓 年級（`gview` 目前檢視、`gtrack` 沒登入時的主年級，2026-12-03）、📚 教科書版本（`tbv` 5 字元＋`tbn` 每科改過幾次，2026-12-03／12-04）、🎨 畫面風格（`theme`：clay／paper／bold／night／clean／pixel，不同步，2026-12-17） | 150 字／約 200 字 | 只有 `tbv`／`tbn`（主文件 pg v 群組 `Xb`，2026-12-04） |
| `kids_mm_ui` | mindmap/mindmap.js | 心智圖每科的單元、版面、模式 | 100 字／約 150 字 | 否 |
| `kids_mm_ia` | mindmap/mindmap.js | 互動圖題／實驗模擬每題 n、ok、at（不同步） | 2 KB／無上限，估 300 題 × 55 字 ≈ 16,500 字 | 否 |
| `kids_coin_seen` | kids-coins.js | 學習小助理用的「各科最後練習時間＋最近 21 天」（不同步） | 1 KB／約 2,200 字 | 否 |
| `kids_daily_party` | kids-daily.js | 今天的「全部完成」慶祝放過了沒（YYMMDD） | 6 字／6 字 | 否 |
| `kids_daily_range` | kids-daily.js（2026-12-03） | 家長頁「📖 各科練習範圍」：每天各科各章幾題、答對幾題、練習時段 `{d:{YYMMDD:{科:{單元id:[題數,有對錯題數,答對,[[開始,結束,題數]…≤20]]}}}, u:{單元id:名稱≤30字}, c, s, f}`；留 60 天；d／u／c **不同步**（主文件沒空間），不存題目內容；**部分同步（12-11a）**：`s`＝最近 14 天每天練了哪些地理單元的哪一組／哪一話漫畫／哪個財商單元 `{YYMMDD:位元圖}` **有同步**（＝文件欄位 du 的本機存放處，syncmerge.js DU_TOK；表上 134 格最壞約 0.6 KB；表外的格子〔以後的版本往後加的〕存、合併都照留、讀的時候不算，上限 320 格約 1.1 KB），家長頁「同一單元連幾天」讀它（跟 kids_fin_step 一樣留在 B 白名單）；`f`（12-11c）＝財商「還要」逐日紀錄 `{YYMMDD:那天最後一次算出的 finNeed 文字}`，首頁清單算財商那一列、作答財商題時記，同一天後面的蓋前面的，留 14 天、沒登入不記，**只存本機、不同步**，家長頁「這一週」卡關偵測 ② 財商讀它（沒紀錄的日子照舊用現在的 kids_fin_step 推）；搬家包照 B 類整份搬（migrate.js 不用改：舊的只補新網址沒有的欄位，s 換網址後由帳號同步的 du 補回） | 3 KB／估 60 天 × 4 科 × 3 章 × 120 字 ≈ 90,000 字 | 否 |
| `kids_lock_jc` | kids-lock.js（2026-12-03） | 📙 國文、🔬 國一自然的家長解鎖／這冊重來（12-03 舊格式）`{'jc:<單元>'｜'mm:science:<單元>': 那時的 n}`。2026-12-04 起解鎖改記在各科紀錄的 b（kids_jh_zh／kids_jh_sc 的 u[單元].b、kids_jh_so.done['<單元>b']，跟著國中分區同步）；這個 key 只剩舊資料，kids-lock.js 進頁搬過去後就刪 | 50 字／60 單元 × 30 字 ≈ 1,800 字 | 否 |
| `kids_mx_ok` | math/multiply.html | 乘法快算每組數字答對次數（≥2＝舊題） | 3 KB／無上限（隨機出題，理論 3 位×2 位 81,000 組），估 2,000 組 × 12 字 ≈ 24,000 字 | 否 |
| `kids_mx_ui` | math/multiply.html | 乘法頁等級、九九表格開關 | 30 字／50 字 | 否 |
| `kids_fa_word` | math/fracadd.html | 異分母應用題每個模板答對次數（31 個模板） | 200 字／約 500 字 | 否 |
| `kids_fin_step` | finance/finance.js | **部分同步（12-03 更正）**：`ok`＝財商每題答對次數 `{'f<級>u<單元>-p01～p10／t1～t5': 1\|2}` **有同步**（pg 旗標 `Yf<級>1／2`，syncmerge.js finSlot）；`c`（看完漫畫）／`p`（測驗及格）半完成狀態只在本機 | 50 字／約 200 字（`ok` 360 題全滿再加約 4,700 字） | 否 |
| `stocktown_cur` | finance/stocktown.js | 股票小鎮進行中的一局（練習局整局；真學習幣局的 moves 也只在本機） | 1 KB／估 3,000 字 | 否 |
| `fin_boss_v1:*` | finance/boss.js | 🍋 小小老闆 7 天進行中的一局。**組法：`'fin_boss_v1:' + (member.pub_id \|\| member.email \|\| '')`**，一個帳號一筆 | 2 KB／估 5,000 字（× 這台登入過的帳號數） | **key 名可能含帳號 email**（pub_id 沒有時退回 email） |
| `kids_island_ui` | island.js | 學習島：導覽看過、慶祝日、晝夜模式 | 50 字／100 字 | 否 |
| `kids_assist_ui` | assistant-ui.js | 小助理上一句鼓勵語 id（避免連續重複） | 20 字／50 字 | 否 |
| `kids_comic_cat` | comics/index.html | 漫畫目錄各冊展開／收合 | 50 字／100 字 | 否 |
| `kids_gept_ui` | gept/gept.js | 英檢頁目前級別 e／i／a／u | 1 字／1 字 | 否 |
| `kids_lab_ws` | ailab/lab-page.js（AILab.WS_KEY） | 實驗室每關的積木草稿（最多 30 關，舊的先丟） | 20 KB／**每關沒有大小上限**，估 30 × 10 KB ≈ 300,000 字 | 否（小孩自己拼的程式，無文字個資） |
| `kids_lab_ok` | ailab/lab-page.js、ai/hallucinate.html、ask-well.html、secrets.html | **部分同步（12-03 更正）**：`'<課>\|<題>'` 鍵＝AI 小課堂每題答對次數（教學關 0～3、練習題 p01～p60，封頂 2）**有同步**（pg 旗標 `Ya1／2`，syncmerge.js aiSlot）；數字鍵＝機器人實驗室每關過關次數（家長週報判舊題）只在本機 | 200 字／約 1,000 字（AI 小課堂 192 題全滿再加約 3,800 字） | 否 |
| `kids_lab_speed` | ailab/lab-page.js | 機器人執行速度 | 1 字／1 字 | 否 |
| `kids_bot_lib` | ailab/panel.js、lab-page.js（實驗室與方塊世界共用） | 程式庫：存下來的程式 `{id,name,ws,…}` | 10 KB／上限 30 個 × 16,384 B ＝ 491,520 B | **含個資（小孩寫的文字：程式名，每個最多 12 字）** |
| `kids_bot_lang` | ailab/panel.js | 積木語言 zh／en | 2 字／2 字 | 否 |
| `kids_bot_demo` | ailab/lab-page.js | 示範看過了沒 | 1 字／10 字 | 否 |
| `hi_*` | game/hero-island/game.js、audio.js | 勇者島。**組法：`'hi_' + k`**，目前 k ＝ `save`（存檔）、`audio`（音量）；`timer`（今天玩了幾分鐘）、`parent`（家長延長紀錄、密碼錯誤冷卻）、`cfg`（是否開時間限制）**停用**（2026-12-03 起遊戲時間改由 gametime.js＋後端管，勇者島不再讀寫；舊資料留著不刪，照樣跟著 `hi_*` 搬） | save 3 KB、其他 < 1 KB／save 無上限估 20,000 字、parent.log 無上限估 10,000 字、合計約 30,300 字 | 否 |
| `hw_dim` | game/hero-world/src/main.js | 方塊世界：原本的世界／暗影界 | 9 字 | 否 |
| `hw_gfx` | 同上 | 畫質 low／med／high | 4 字 | 否 |
| `hw_btn` | 同上 | 按鈕大小 s／m／l | 1 字 | 否 |
| `hw_lefty` | 同上 | 左手模式 | 3 字 | 否 |
| `hw_invert` | 同上 | 視角上下反轉 | 3 字 | 否 |
| `hw_rd` | 同上 | 視距 | 1 字 | 否 |
| `hw_minimap` | 同上 | 小地圖開關 | 3 字 | 否 |
| `hw_weather` | 同上 | 天氣開關 | 3 字 | 否 |
| `hw_daily_goal` | 同上 | 方塊世界每日答題目標（家長改） | 3 字 | 否 |
| `hw_coin_source` | 同上（core/coinbank.js） | 金幣來源 local／member | 6 字 | 否 |
| `hw_portal_rewards` | game/hero-island/game.js 寫、hero-world 讀 | 勇者島打倒 Boss 給方塊世界的傳送門獎勵 `[{id,map,boss,at}]`（領過的記在 IndexedDB `hw_portal_claimed`） | 1 KB／無上限（每打一隻 Boss 加一筆），估 500 筆 × 90 字 ≈ 45,000 字 | 否 |
| `kt_zh` | game/hero-world/src/town/main.js（打包成 game/kids-town/assets/kt.js） | 小朋友鎮中文字幕開關 | 3 字 | 否 |
| `kids_social_progress` | mindmap/mindmap.js（讀完就搬進 kids_mm_progress 並刪掉） | 舊版社會心智圖進度（通常已不存在） | 0／同 kids_mm_progress | 否 |
| `kids_social_blanks` | 同上（搬進 kids_mm_blanks） | 舊版社會挖空紀錄（通常已不存在） | 0／同 kids_mm_blanks | 否 |
| `kids_social_ui` | 同上（搬進 kids_mm_ui） | 舊版社會心智圖畫面設定（通常已不存在） | 0／100 字 | 否 |

> 三個 `kids_social_*` 若還在，代表那台很久沒開心智圖、裡面的進度**還沒進同步**，搬過去後新網域開心智圖會自動併進 `kids_mm_*` 再同步出去。

## C：不能搬／不用搬（27）

| key | 來源檔 | 用途 | 為什麼不搬 | 大小 | 個資 |
|---|---|---|---|---|---|
| `kids_jwt` | kids-auth.js（sync.js、kids-daily.js 讀） | 登入票 | 登入憑證，新網域重新登入 | < 1 KB | **含（登入憑證）** |
| `kids_member` | kids-auth.js | 會員資料快取（附 exp） | 登入後由後端重拿 | < 1 KB | **含（email、姓名等會員資料）** |
| `kids_quota` | kids-auth.js | 今天練習次數用完了沒的快取 | 伺服器為準 | < 100 字 | 否 |
| `kids_vchk` | kids-auth.js | 上次驗證訂閱的時間 | 伺服器為準，下次載入重驗 | < 100 字 | 否 |
| `kids_vid` | kids-auth.js | 流量統計的訪客 id | 新網域當新訪客即可 | 約 20 字 | 否 |
| `kids_hit` | kids-auth.js | 各頁上次送流量的時間（30 秒防重送） | 流量用，無意義 | < 1 KB | 否 |
| `ke_sync` | sync.js（登出時 kids-auth.js 清） | 同步碼與同步狀態 | 新網址登入後由帳號綁回 | < 1 KB | 否（同步碼本身可看到練習紀錄，屬敏感） |
| `ke_sync_ctr` | sync.js、kids-daily.js | 這台裝置 id＋上次同步各裝置的星星回數 | 裝置 id，新網域就是新裝置；搬了反而會跟舊網域那台撞 id | < 1 KB | 否 |
| `ke_sync_eq` | sync.js | 天平清單上次同步的狀態 | 同步中繼資料，新網域同步時重建 | 約 2 KB | 否 |
| `ks_parent_pin` | parent-pin.js | 家長密碼（salt＋SHA-256 雜湊） | 照指示不搬；新網域家長要重設（影響：方塊世界創造模式、家長區遊戲時間設定要先重設密碼） | 約 150 字 | 否（雜湊，但屬安全資料） |
| `kids_pg_jobs` | grading/app.js | 拍照批改進行中的工作 | 伺服器工作，不搬 | 估 < 5 KB | 否（照片只在記憶體） |
| `kids_pg_results` | grading/app.js | 拍照批改結果 | 同上 | 估 < 20 KB | 可能含（AI 讀出的作業文字） |
| `kids_pg_mock` | grading/api.js | 批改的假後端狀態（開發用） | 開發用 | < 1 KB | 否 |
| `kids_coin_queue` | kids-coins.js、kids-auth.js | 還沒送出的學習幣事件（最多 500 筆，綁 member id） | 伺服器為準；見「拿不準」第 1 點 | 通常 0／約 75 KB | 否 |
| `kids_coin_balance` | kids-coins.js | 餘額快取 `{mid,v,mc,at}` | 伺服器為準的快取 | < 100 字 | 否 |
| `kids_coin_capnote` | kids-coins.js | 今日上限提示看過了沒 | 伺服器為準 | < 50 字 | 否 |
| `kids_coin_min` | kids-coins.js | 「分鐘時鐘」計時狀態 | 伺服器為準、跨網域無意義 | < 1 KB | 否 |
| `kids_gt_status` | gametime.js | 遊戲時間 status 快取 `{mid,at,day,s}`（學習島牌子、斷網時倒數用） | **不同步**；伺服器為準的快取 | < 1 KB | 否 |
| `kids_gt_queue` | gametime.js | 斷網時還沒送出的遊戲時間回報（每筆 ≤ 60 秒，最多 240 筆、7 天，綁 member id） | **不同步**；伺服器為準，跨網域無意義 | 通常 0／約 25 KB | 否 |
| `kids_gt_bonus` | gametime.js | 今天問過每日清單送時間了沒（member id＋日期） | **不同步**；伺服器只守每天一次 | < 100 字 | 否 |
| `kids_daily_left` | app.js | 英文還剩幾題新題（快取，從已同步紀錄算） | 可重算快取，開英文頁就重建 | < 100 字 | 否 |
| `hw_mode` | game/hero-world/src/main.js | 方塊世界生存／創造模式 | 方塊世界自己的「世界備份」也刻意排除它；創造模式要家長密碼才能進，而密碼不搬，搬了等於繞過 | 9 字 | 否 |
| `ke_sync_jh` | sync.js | 國中分區同步狀態 `{<part>:{c,etag,ok,off}}`（12-03，JH_CHINESE_SPEC §4-2） | **不同步**；同步中繼資料，新網域同步時重建 | < 1 KB | 否 |
| `kids_jh_sc_loc` | mindmap/mindmap.js（g7 單元） | 國一自然本機附屬：挖空加權、互動題、段考避題（12-03，G7_SCIENCE_SPEC §7-3） | **不同步**；只影響出題順序，照規格不搬 | 估 < 30 KB | 否 |
| `kids_jh_zh_text` | chinese/jh/paste.js（全站只有這支讀寫） | 家長貼上的有版權課文（12-03，JH_CHINESE_SPEC §3） | **不同步、不上傳、不搬家**（著作權：只存這台）；**故意不列進下面的 C 類黑名單 json**——§3-5／§7-3 規定這個字串不准出現在 `migrate/` 程式（`migrate.js` 的 C 陣列要跟 json 一致），搬家只收 B／A＋B 白名單，本來就不會帶到 | 上限 200,000 字（約 400 KB UTF-16） | 否（課文，非小孩寫的字） |
| `kids_papers` | paper-core.js（`KidsPaper.store`；app.js 家長區「📝 我要出考卷」狀態行只讀，12-16） | 家長最近出的 10 份考卷（encode 後的字串陣列，新的在前，超過丟最舊） | **不同步、不搬家**（Yoda 12-16 定：只存這台）；換裝置用卷子連結 `#p=`，連結本身就帶整份卷 | 10 份 × 約 1 KB ≈ 10,000 字 | 否（只有題目 id 和選項順序） |
| `kids_exam_pick` | exam.js（段考複習，12-13；12-16 補登記） | 段考複習上次選的範圍 | **不同步**；只是上次的勾選，換台重勾就好 | < 2 KB | 否 |

---

## sessionStorage

`kids_exam_paper`（exam.js，12-13）：段考複習這個分頁的題目 id、選項順序、作答、結束時間、成績；關掉分頁就沒了，不同步、不用搬；記著是哪個帳號的，換帳號就丟掉。`kids_exam_sent`（localStorage，exam.js，12-13）：交過的卷子 id，最多 50 份，複製的分頁再交一次不重複記錯題；不同步、不用搬。`ks_parent_all`（app.js → mistakes.html）：家長區看全部錯題的 1 分鐘票，用過就刪。`kids_parent_pass`（app.js → paper/make.js，12-16b）：家長區按「📝 開始出考卷」放的 1 分鐘票（時間戳），出卷頁載入就刪、有效就不用再輸入家長密碼；不同步、不用搬（`migrate.js` 只搬 localStorage／IndexedDB，sessionStorage 一律不列，同 `ks_parent_all`）。`kids_paper_take`（paper/take.js，12-16）：線上作答這個分頁的進度 `{h 卷子編碼, who 帳號, pid, ans, s, i, plays, done}`，重新整理接著寫；關掉分頁就沒了，不同步、不用搬；換帳號就丟掉。同一次作答只記一次錯題，沿用 `kids_exam_sent`（pid 加 `pp-` 前綴）。

## IndexedDB（不是 localStorage，migrate 白名單管不到）

12-02 做了 IDB 搬移：`migrate.js` 的 `IDB`／`idbCollect`／`idbWrite`，搬家包 key＝`idb:<資料庫名>`、值＝整個 `kv` 的 JSON；整份搬；太大放不下就列「搬不了」、走下載搬家檔。不改 game\ 的程式。

### 新網址已經有世界時（12-02 補，`migrate.js` 的 `EMPTY`／`nearlyEmpty`）

新網址打開過一次方塊世界或小朋友鎮、按了開始，遊戲就會自動建一個新世界（每 8 秒自動存）。所以分兩種：

| 新網址的世界 | 怎麼做 | 畫面 |
|---|---|---|
| **幾乎是空的** | 先備份進這台，成功才自動用舊世界蓋掉（先清掉整個 `kv` 再寫，同一個 transaction） | 「🔁 這裡的世界幾乎是空的，換成舊網址的了」＋備份卡 |
| 幾乎是空的，但備份寫不進這台（私密瀏覽、空間不夠） | **不自動蓋**，改走下一列 | 黃框「這台存不了備份…所以沒有自動換」 |
| 玩過（超過任一門檻） | 保留新網址的 | 黃框提示：方塊世界用「設定 → 匯出世界（備份檔）／匯入世界」；小朋友鎮沒有匯出，只能按鈕。按「🔁 用舊網址的世界蓋掉這裡的」→ `confirm()` 家長確認（提醒先關遊戲）→ 備份進這台 → 蓋掉；這台存不了備份就要家長先按「💾 下載這裡的世界」，下載過才蓋 |
| 一模一樣 | 不動 | 「＝ 一模一樣」 |

**蓋掉之前一律先備份進這台的 IndexedDB**：資料庫 `kids_migrate_backup`、store `bak`、鍵＝`idb:<資料庫名>`、值＝`{v: 世界 JSON 字串, at: 存的時間}`，一個世界只留最新一份，**留 30 天**（`BAK_DAYS`）。`bakList` 每次打開搬家頁就讀一次，順便刪掉過期的和看不懂的（過期清理）。
搬家頁的「💾 換掉之前的世界備份」卡：寫「已在這台 iPad 保留備份 30 天（到 M/D）」，兩顆按鈕——「💾 下載備份檔」（選用；檔案先做好，按下去當下就下載，iPad 不會擋；格式同「下載搬家檔」`kids-backup-<日期>.json`，可以用「讀入搬家檔」讀回）、「↩️ 救回原本的世界」（`confirm()` 家長確認＋提醒先關掉方塊世界、小朋友鎮，再整份蓋回去）。

**「幾乎是空的」門檻**（全部都要符合；看不懂、不是物件的一律當玩過、不蓋）：

存檔裡**沒有累計遊戲時間**（`hw_meta.time` 是一天裡的時刻 0～1，`% 1` 循環），所以用「改過的方塊＋活動次數」當代理：

- `hw_world`／`hw_creative`（方塊世界）
  - 改過的方塊數 ≤ **30**：所有 `hw_chunk:*`、`hw_chunk_s:*` 陣列長度 ÷ 2（`savediff.js` encodeChunk＝`[索引, 方塊, …]`，只有被改過的方塊才存）
  - `hw_ach.stats.placed + hw_ach.stats.mined` ≤ **30**（放／挖方塊次數；挖了又放回去的也算到）
  - `hw_ach.stats.answers` ≤ **5**（答題數）
  - `hw_coins.earned` ≤ **10**（累計賺的金幣；小朋友鎮賺的也記在這個錢包，所以小鎮玩過、方塊世界沒玩，方塊世界也不會被當空的而蓋掉金幣）
- `kids_town`（小朋友鎮）
  - 改過的方塊數 ≤ **30**（`kt_chunk:*`，放家具也算）
  - 沒有認領家（`kt_home.id` 空）
  - 沒買過東西（`kt_owned` 扣掉 `note:` 開頭的「讀過的紙條」是空的）
  - 沒有執照（`kt_jobs.lic` 空）、沒幫寵物取名（`kt_pets.names` 空）
  - 工作次數＋生活任務次數（`kt_jobs.done`＋`kt_life.stats` 加總）≤ **3**

沒用「走過的區塊數」（`hw_map`）和背包內容：只是到處走走、撿東西不算玩過；真的蓋過、挖過、答過題、賺過金幣的上面的門檻都會抓到。

| 資料庫 | object store | 來源 | 內容 | 跨網域怎麼辦 |
|---|---|---|---|---|
| `hw_world` | `kv` | game/hero-world/src/save.js | 方塊世界生存模式：`hw_meta`、`hw_player`、`hw_inventory`、`hw_coins`（小朋友鎮也讀寫這個）、`hw_furnaces(_s)`、`hw_chests(_s)`、`hw_crops(_s)`、`hw_map(_s)`、`hw_vehicles(_s)`、`hw_portal_claimed`、`hw_quests`、`hw_ach`、`hw_story`、`hw_bot`、`hw_bot_s`、`hw_chunk:*`、`hw_chunk_s:*` | 方塊世界有內建「匯出／匯入世界」（JSON 檔，含這個 DB 全部＋`hw_` 開頭的 localStorage、排除 `hw_mode`），可以請家長在舊網址匯出、新網址匯入；要自動搬得另寫 IDB 搬移 |
| `hw_creative` | `kv` | 同上（core/mode.js） | 方塊世界創造模式的另一個世界（同樣的鍵） | 同上（匯出時在哪個模式就匯出哪個） |
| `kids_town` | `kv` | game/hero-world/src/town/main.js（打包 game/kids-town/assets/kt.js） | 小朋友鎮：`kt_player`、`kt_home`、`kt_avatar`、`kt_jobs`、`kt_owned`、`kt_pets`、`kt_life`、`kt_chunk:*`；金幣用 `hw_world` 的 `hw_coins` | **沒有**匯出功能，不另寫搬移就會重來 |

---

## B 類白名單（給程式用）

規則：元素是精確 key，或以 `*` 結尾的前綴。已檢查：

- `hi_*` 只吃到勇者島的 5 個 key；A、C 沒有任何 key 以 `hi_` 開頭。
- `fin_boss_v1:*` 只吃到小小老闆存檔。
- **故意不用**這些前綴（會誤吃 A／C）：`hw_*`（會吃到 C 的 `hw_mode`）、`kids_coin_*`（會吃到 C 的四個學習幣 key）、`kids_lab*`（會吃到 A＋B 的 `kids_lab`）、`kids_mm_*`、`kids_daily*`、`kids_gept*`、`kids_comic*`、`kids_m*`、`ke_*`——一律寫精確 key。

```json
["ke_settings","kids_mm_ui","kids_mm_ia","kids_coin_seen","kids_daily_party","kids_daily_range","kids_lock_jc","kids_mx_ok","kids_mx_ui","kids_fa_word","kids_fin_step","stocktown_cur","fin_boss_v1:*","kids_island_ui","kids_assist_ui","kids_comic_cat","kids_gept_ui","kids_lab_ws","kids_lab_ok","kids_lab_speed","kids_bot_lib","kids_bot_lang","kids_bot_demo","hi_*","hw_dim","hw_gfx","hw_btn","hw_lefty","hw_invert","hw_rd","hw_minimap","hw_weather","hw_daily_goal","hw_coin_source","hw_portal_rewards","kt_zh","kids_social_progress","kids_social_blanks","kids_social_ui"]
```

A＋B（部分）另列，跟白名單、黑名單都不重疊；要保住作文／開放題內容就一起搬（整份照抄，條件見 A＋B 段末）：

```json
["kids_writing","kids_zh_reading","kids_zh_idioms","kids_mm_lit","kids_mm_exam","kids_gept","kids_en_reading","kids_lab","kids_mg","ke_agg"]
```

## C 類黑名單（給程式用）

全部精確 key（不用 `kids_coin_*`，因為 `kids_coin_seen` 在白名單；不用 `kids_jh_*`，會吃到 A 的國中進度）。`kids_jh_zh_text` 故意不在這裡（見 C 表那一列）：

```json
["kids_jwt","kids_member","kids_quota","kids_vchk","kids_vid","kids_hit","ke_sync","ke_sync_ctr","ke_sync_eq","ks_parent_pin","kids_pg_jobs","kids_pg_results","kids_pg_mock","kids_coin_queue","kids_coin_balance","kids_coin_capnote","kids_coin_min","kids_gt_status","kids_gt_queue","kids_gt_bonus","kids_daily_left","hw_mode","ke_sync_jh","kids_jh_sc_loc","kids_papers","kids_exam_pick"]
```

A 類（有同步、不用搬，列出來給程式做「三表互斥」自我檢查）：

```json
["ke_log","ke_learned","ke_mistakes","ke_progress","ke_correct","kids_mm_progress","kids_mm_blanks","tianping-eq-list-v2","kids_scratch_done","kids_mistakes","kids_done","kids_daily","kids_daily_goal","kids_comic","kids_anim","kids_mm_cards","kids_word_lv","kids_geo_q","kids_jh_zh","kids_jh_so","kids_jh_sc"]
```

---

## 拿不準、要 Yoda 判斷的

1. **`kids_coin_queue`（歸 C）**：離線時賺的學習幣事件排在這裡，還沒送到後端。不搬＝舊網域沒送出的幣就沒了；搬＝同一帳號在新網域登入後送出（事件有 event_id，後端照理會去重，但要確認後端認不認不同網域送來的事件）。建議：切換前讓舊網址在線上、登入狀態下開一次，佇列自然清空，就不用搬。
2. **`stocktown_cur`、`fin_boss_v1:*`（歸 B）**：如果是「真學習幣」的進行中一局，伺服器有 round／seed，但小孩每一步的操作（moves）只在本機——不搬會從頭玩、押的幣還在伺服器那邊。另外 `fin_boss_v1:` 後面可能是**帳號 email**（pub_id 沒有時），migrate 傳 key 時要注意別把它放進網址或 log。
3. **`hw_mode`（歸 C）**：照方塊世界自己的備份規則排除。代價：小孩原本在創造模式的話，新網址會先回到生存模式（要家長密碼才能切回去，而密碼也要重設）。
4. **（12-02 先做：搬。`migrate.js` 吃 B＋A＋B；新網址已有同名 key 時新網址為準、舊的補缺，A＋B 的進度部分再用 syncmerge pgFromLocal／pgApply 取大；進行中的遊戲局 `hi_*`、`stocktown_cur`、`fin_boss_v1:*` 整份留新網址的）** A＋B 那 10 個 key 要不要搬：照你的分類它們不是純 B，所以沒放進白名單；但作文內容、三種開放題的字**只有本機有**，不搬就永久不見。我建議搬（整份照抄、新網域還沒有該 key 才寫），由你決定 migrate 要不要吃第二個陣列。`ke_agg` 與 `kids_mm_exam` 的本機部分價值低（家長頁正確率細節、7 天內避免重複出題），可以不搬。
5. **`kids_mg`**：README 寫它是 B，但程式（`pgFromLocal`）其實會同步線對稱 g5a7 答對 2 次的題，所以我歸 A＋B。
6. **`kids_lab_ws` 沒有每關大小上限**：最壞值是估的（30 × 10 KB）；若 migrate 有單筆大小上限要特別處理。
7. **（12-02 先做：搬，見 IndexedDB 段）IndexedDB 三個遊戲世界**：不在 localStorage，白名單搬不到。方塊世界可以靠內建匯出／匯入讓家長手動搬；小朋友鎮沒有匯出功能，不另寫程式就會重來。要不要另做 IDB 搬移？
8. **`ks_parent_pin`（照指示歸 C）**：不搬的連帶影響——家長區「遊戲時間」設定與方塊世界「創造模式」在新網址都要家長先重設密碼；`hi_parent`（12-03 起停用）會跟著搬過去但沒影響。
