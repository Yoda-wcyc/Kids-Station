# 小朋友學習站（repo：Kids-Station）

給國小孩子（iPad Safari 優先）的多科目學習網站。純 HTML/CSS/JS，不用安裝。瀏覽內容可離線（直接開 `index.html` 也能看），登入與練習需要連網（練習與遊戲要先登入會員）。

## 網站地圖（2026-12-02 新地圖第 1、2 階段；對照表 `_demo/kids-sitemap-v2/MAPPING.md`）

```
index.html（頂列：🏠／← 全部科目＋「我」🪙 ⭐ 👋；subjects.js）
├ #home   🎯 今天要做的（assistant-ui.js #assist）＋📸 拍照批改（app.js PHOTO_ON 開關，現在藏著）＋📕 我的錯題本（mistakes.html）＋📚 全部科目；角落 🎮 遊樂園、👪 家長區
├ #all    📚 全部科目＝學習島（island.js／island3d.js）＋直達列（國語・數學・英文・社會・自然・🧩 探索：世界地理、歷史漫畫）
├ #s/<科>/<learn|practice|test|mistakes>   科目頁四分頁 📖學 ✏️練 📝考 📕這科錯題（預設練；目錄在 subjects.js CAT）
├ #s/<科>/<活動>[/<模式>]                   活動 iframe；從分頁點進來帶 ?tab=<模式>，活動頁直接開在那個模式
└ #parent 家長區（先驗家長密碼）：8 個圖示（12-16，app.js PG／PG_CAT），點了進 #parent/<類>，每類頁頂「← 回家長區」
     ├ #parent/report   📊 學習狀況（每日紀錄、各科範圍、小助理、最弱主題、錯題本 #pgMk；mistakes.html 的「← 回家長區」回這裡）
     ├ #parent/goals    🎯 每日目標        ├ #parent/gametime 🎮 遊戲時間
     ├ #parent/paper    📝 我要出考卷 → paper/make.html（狀態行讀 kids_papers 份數）
     ├ #parent/scope    🔧 範圍與上鎖（年級、教科書版本、單元鎖）
     ├ #parent/account  ⚙️ 帳號與裝置（帳號連結、裝置同步卡、家長密碼、備份重設、國文課文）；同步連結 #sync= 配對完跳這裡（sync.js）
     ├ #parent/settings 🔊 小設定（語速、口說）
     └ #parent/photo    📸 拍照批改（即將推出，灰色）
舊網址轉址（subjects.js redirect）：#en、#learn、#tb → #s/english/learn；#s/<科> → #s/<科>/practice（歷史 learn）；#s/game → #home；#s/ai → ailab/；#mistakes/go＝英文錯題一鍵開始
⭐ 學會了＝答對 2 次的題數（subjects.js stars）
```

下面是改版前的科目列（活動 id、iframe 網址照舊）：

```
頂端科目列（subjects.js / subjects.css，記住上次的科目：ke_settings.subject）
├─ 國語   #s/chinese   活動卡片（2026-11-01）
│    └─ 閱讀素養 300 篇  #s/chinese/reading → iframe 開 chinese/reading.html（L1～L4 循序解鎖；規格 kids-member/docs/CHINESE_READING_SPEC.md；node test/chinese-reading.test.js）
├─ 數學   #s/math      活動卡片
│    └─ 天平解方程式  #s/math/balance → iframe 開 math/balance.html
├─ 社會   #s/social    心智圖，每單元一張卡（單元一～四）
│    └─ #s/social/u1 … → iframe 開 mindmap/social.html?u=u1
├─ 自然   #s/science   心智圖，每單元一張卡（太陽與光、植物世界、水溶液、力與運動）
│    └─ #s/science/n1 … → iframe 開 mindmap/science.html?u=n1
├─ 英文   #home 等原本路由（app.js，預設科目）
├─ AI     #s/ai        活動卡片
│    ├─ AI 會唬爛     #s/ai/hallucinate → ai/hallucinate.html
│    ├─ 怎麼問得好    #s/ai/ask-well    → ai/ask-well.html
│    └─ 秘密不能說    #s/ai/secrets     → ai/secrets.html
└─ 遊戲   #s/game      活動卡片
     └─ Scratch 塔防（7 堂課） #s/game/scratch-td → game/scratch-td/web/index.html
```

活動卡片定義在 `subjects.js` 的 `ACTS`（新增活動＝加一筆 `{id,title,desc,icon,src}`）。點卡片後頁面用 iframe 開在科目列下方，上面有「← 回某科」。
社會、自然的單元卡由 `subjects.js` 的 `MM_UNITS` 產生（id、標題要跟 `mindmap/data` 一致）；心智圖的資料格式與抽題規則見 `mindmap/data/FORMAT.md`。

### 正本位置（2026-10-05 起，小朋友學AI 系列已退場，以下就是正本，直接改）

| 內容 | 正本 | 網站上的檔案 |
|---|---|---|
| 天平解方程式 | `math\balance.html` | 同一支 |
| 短除法：最大公因數・最小公倍數 | `math\short-division.html`（畫面：📖 看步驟／✏️ 換你算／📝 應用題）＋`math\short-division.js`（純函式，`node test/short-division.test.js`）＋`math\gcd-word.js`（應用題 22 個模板，`node test/gcd-word.test.js`）；瀏覽器實測 kids-member `tests\short-division-browser.js`、`tests\gcd-word-browser.js` | 同一批 |
| 倍數與公倍數（五上單元三，2026-10-21） | `math\multiples.html`（📖 教學免登入／✏️ 練習六種題型／📝 考試照原卷 9・9・16・20・36・10 配分：隨機考卷或紙本練習卷第一回、第二回）＋`math\multiples.js`（純函式，`node test/multiples.test.js`）＋`math\multiples-papers.js`（練習卷固定題目＋分步判分，`node test/multiples-papers.test.js`）；瀏覽器實測 kids-member `tests\multiples-browser.js` | 同一批 |
| 分數比較大小（五上，2026-10-27） | `math\fraction.html`（📖 教學免登入：分數條、數線、自己出題比比看／✏️ 練習五種題型：同分母・同分子、跟 1 跟一半比、通分再比、先約分再比、假分數・帶分數；＞＜＝ 大按鈕＋數字鍵盤／📝 考試固定一份 30 題 100 分）＋`math\fraction.js`（純函式，交叉相乘整數比，`node test/fraction.test.js`）；瀏覽器實測 kids-member `tests\fraction-browser.js` | 同一批 |
| 紙本錯題＋類題 30 題（2026-11-03）＋約分通分 15 題（2026-11-05） | `math\paper.html`＋`math\paper.js`（題目、判分：多答案、組合、約分；`node test/paper.test.js` 暴力法驗算每題答案）。入口在數學錯題庫的「📝 紙本錯題」區，只有打開過加入連結（`math/paper.html?add=<碼>`，要先登入）的帳號才看得到；紙本卷由 `考卷\gen_paper30.js [30|15]` 產生（只留本機） | 同一批 |
| 乘法快算（2026-10-21） | `math\multiply.html`（✏️ 練習含拆解提示與直式格子／⏱️ 挑戰 20 題計時／📕 錯題重練）＋`math\multiply.js`（純函式，`node test/multiply.test.js`） | 同一批 |
| 數學五上（2026-12-07 整冊）／五下／六上／六下（康軒，2026-11-06） | `math\grade.html`（`?u=<單元>` 📖 看重點／✏️ 練習 15 題／📝 單元測驗 20 題；`?r=<冊>` 總複習 30 題；`?mistakes=1` 錯題重做）＋`math\grade.js`（引擎：有理數、抽題、判分，純函式）＋`math\grade\<單元>.js`（每單元重點卡＋出題）；`node test/math-grade.test.js` 用 `test\mg-verify\<單元>.js` 的另一種算法逐題驗算；延伸題＝出題器寫 `ext:true`（題目帶 `q.ext`）：練習、錯題有並標「延伸」，單元測驗、總複習、段考複習不出（12-13）；圖的字手機 ≥ 11px：`node test/math-figure-browser.js`；瀏覽器實測 kids-member `tests\grade-browser.js <正本> <暫存> <冊>`。細節見下方「數學五下起」 | 同一批（不含 test） |
| 社會／自然心智圖 | `mindmap\`：`social.html`、`science.html`、`mindmap.js`／`.css`（兩科共用引擎）、`blanks.js`、`data\social\`、`data\science\`；`test\`、`_demo\`、`.md` 只留本機 | 同一批（不含 test、_demo、.md） |
| AI 三頁 | `ai\hallucinate.html`、`ai\ask-well.html`、`ai\secrets.html` | 同一支 |
| Scratch 塔防 | `game\scratch-td\`：`_build\`（產生器與驗證）、`積木腳本規格.md`、中文檔名講義與 .sb3 | `game\scratch-td\web\`（ASCII 檔名，由 `_build\gen_handout.py` 產生，不要手改） |

Scratch 塔防重做：在 `game\scratch-td\_build\` 依序跑 `python build_sb3.py`（.sb3＋規格）、`python check_consistency.py`、`node validate.js <裝有 scratch-parser、jszip 的資料夾>`、`python gen_handout.py`（講義＋web\）。細節見 `_build\驗證報告.md`。

遊戲庫（game repo）已不放單獨的天平或英文頁，只有一張「小朋友學習站」卡片連到本站。

線上版：https://yoda-wcyc.github.io/Kids-Station/ （搬家並行期新站：https://kids-station-eight.vercel.app ，切換日後 https://kids.yodaresearch.com ）

## 結構

```
index.html        單頁殼（hash 路由：#home #learn/... #practice #quiz #result #mistakes #parent）
style.css         樣式（淺色、大按鈕）
engine.js         題目引擎：不碰 DOM，瀏覽器與 Node 共用（window.KE / module.exports）
app.js            畫面、路由、localStorage、語音（speechSynthesis / SpeechRecognition）
data/words.js     單字 window.DATA_WORDS
data/words-2..4.js 單字（續）：教育部國中小基本 1200 字，每支用 window.DATA_WORDS = (window.DATA_WORDS||[]).concat([...]) 接在 words.js 後面
data/phrases.js   片語 window.DATA_PHRASES（{id,p,zh,lv,tag,ex,exZh,form?}；lv 1 必會／2 基本／3 進階）
data/roots.js     字首字尾字根 window.DATA_ROOTS
data/grammar.js   文法 12 主題 window.DATA_GRAMMAR
data/patterns.js  句型 12 個 window.DATA_PATTERNS
data/listen/      五六年級島英文聽力題庫，一個課本單元一檔（window.LISTEN_EXAM）；進聽力頁才載，見「2026-12-23 聽力改成考卷題型」
test/smoke.js     node test/smoke.js（檢查資料格式、每種題型各出 30 題、各科活動檔案都在）
subjects.js/.css  科目列與活動卡片、iframe
math/ ai/ game/   其他科目的活動頁（見上方「正本位置」）
mindmap/          社會、自然心智圖（node mindmap/test/blanks.test.js、node mindmap/test/data.test.js）
deploy_copy.py    正本 → 部署夾的複製（含排除規則）
completion.js     單元完成的唯一判定處（純函式，node test/completion.test.js）
kids-done.js      單元完成：補存紀錄 kids_done＋每個單元頁頁首橫幅（瀏覽器）
map.html          🗺️ 課程地圖（首頁、帳號頁、各科卡片頁有入口）
nocopy.js         全站禁止複製／剪下／貼上（2026-11-13 家長指令）：每一頁 <head> 都要載（新頁也要；smoke 會擋）；例外只給 data-copy-ok／data-paste-ok（分享網址、同步碼、天平題目代碼）；瀏覽器實測 node test/nocopy-browser.js
```

紀錄存在瀏覽器 localStorage：`ke_progress`、`ke_mistakes`、`ke_settings`、`ke_log`、`ke_learned`、`ke_correct`、`ke_agg`（壓縮過的舊紀錄）；配對資訊 `ke_sync`（只在這台）。家長頁可以匯出／匯入 JSON 備份（含學會紀錄）。

「學會了」：每個學習項目有一組固定題目，**每一題都答對過一次**才能按「👍 學會了」（沒完成前是灰色 🔒「還差 N 題」）。

| 項目 | 題組（打字題一律排最後） |
|---|---|
| 單字 | 7 題：聽音選字、看中文選英文、🎤，＋打字：填空拼字 2 題、看中文打字、例句中翻英（看中文例句打出句中這個字；例句用不了的 as／do／hide／bless 改「中文＋詞性＋第一個字母」）。a、I 沒有填空，改聽寫拼字 |
| 片語 | 9 題：聽音選、看中文選、看英文選、例句填空、🎤，＋打字：中翻英打字、例句填空打字、聽寫片語、例句中翻英（看例句中文打整句；超過 10 個字只打含片語的那半句，逗號可省） |
| 字根 | 1＋n＋max(n,3)＋2 題：意思、用字根組單字、字根拼字（打字），＋2 題中翻英（看中文打出含這個字根的例字） |
| 文法 | 15 題：10 題選擇（2 題換 🎤）＋5 題打字（2 題中翻英 `typed`＋填空／改錯打字） |
| 句型 | 15 題：10 題重組／看中文選句子（2 題換 🎤）＋5 題中翻英打字（`typed`＋加練句）。共 105 個 |

- 卡片上有「練習 6/15 ✓」進度條和「🎯 練習這組」：只出還沒答對過的題，打字題最後；答錯會排回後面（「再一次！」）直到答對，中途離開進度照樣保留。
- 一般「練習」頁答對的題目也算（同一個題號）；以前答對過的會從作答紀錄追溯（`ke_log`），另存在 `ke_correct` 避免舊紀錄被截掉。
- 題組完成後「學會了」才解鎖；按下去還要**通過小測驗**才標記（不含開口說）：單字 3 題（聽音選字、看中文選英文、聽寫拼字）全對；字根 3 題（意思＋2 個衍生字）全對；文法從該主題隨機 5 題、答對 4 題；句型 3 題（2 題重組＋1 題看中文選句子）全對。沒過顯示錯題（照常進錯題庫），可「再試一次」或「回去複習」；小測驗答錯不會讓題組重新上鎖。
- 通過才記錄時間與小測驗分數（`ke_learned` = `{itemId: {at, score:"4/5"}}`，畫面顯示台北時間），可按「取消」移除。學習頁可篩選 全部／已學會／未學會／可以按學會了；家長頁「學會紀錄」表有分數欄（舊紀錄顯示「—」）。itemId 例：`word:apple`、`root:un`、`grammar:be`、`pattern:lets`。
- 打字題判分：不分大小寫、空白合併、句尾 .!? 不計、彎引號視同直引號；`typed` 可加 `alts`（例如 `["I'm a student."]`）接受其他正確寫法。答錯會標出第一個不一樣的字。
- **打字保底（2026-10-25）**：練習這組、「學會了」小測驗、📘 課本專屬練習與考試、一般練習回合，每一回都至少 3 題打字、其中至少 2 題中翻英，打字排最後（考試照段考六大題順序，不移）。小測驗：單字／片語／字根／句型 3 題全打字、全對；文法 5 題（打字 3、中翻英 2）、對 4 題。一般練習（練習設定、各頁 🎯、錯題庫、結果頁再練）由 `E.round()` 抽題後 `withTyped()` 從後面把選擇題換成同一批項目的打字題，總題數不變；一回不到 3 題就全用打字。單字頁「🎤 說說看」不加。
- **🎤 口語對話考試（2026-11-01，五上～六下每兩課一份，共 8 份 × 100 題）**：題庫 `data/oral.js`（`window.DATA_ORALS`；每份難度 1／2／3＝40／40／20，掛在兩課的 `u.oral`）；入口在各課的 📝 考試分頁。一次 `E.tbOral()` 抽 20 題（難度 1×8 → 2×8 → 3×4，由易到難），TTS 唸考官的話、畫面只給中文提示；判分沿用 🎤 的 `speakGrade`（mode `keys`：評分重點都說到就對；開放欄 ___ 用類別關鍵字「任一個星期／地點／數字…」，只說關鍵答案也對），每題可重講 3 次、跳過算錯；錯題進英文錯題庫、送 `english:test`；**不算單元完成**。純口語，**不套打字保底**（smoke 裡明確排除並反向斷言）。檢查：`node test/oral.test.js`（題數、用字範圍、判分）；紙本考卷由 `考卷\gen_oral.js [key]` 產生（只留本機）。
- **✍️ 完整句子書寫（2026-12-13，五上～六下 hanlin-5-*～8-*，16 單元各 18 題）**：課本單元練習頁的一張卡（單元鎖住時在鎖卡上），一輪 9 題＝改錯重寫、看問題寫完整答句、看中文寫整句各 3。題目在 `data/textbook.js` 的 `WRITE`（掛成 `u.write`，有資料的單元才有卡）；批改 `KE.writeGrade`：大小寫、標點、撇號、the＝寫法，拼錯＝拼字，漏字、多字、用錯字、過去式、「誰的」＝用字，分開講；縮寫和展開都收、彎引號、多的空白、全形標點不計較（全形只用灰字提醒）；答句的各種說法由 `ansAlts`（五下以後加 `vary`）照規則產生，其他換句話說列在 alts。學習幣跟課本專屬題同一個上限：一個單元每輪解鎖 2 回。第一次錯只給錯誤類型，第二次還錯才給答案，可以當場改到對。只記第一次寫的（`ke_log`、`ke_mistakes`，格式照舊）；**不算每日英文題數、練習次數、單元完成**。檢查：`node test/en-write.test.js`、`node test/en-write-browser.js`。
- **六上、六下課本（2026-11-01，hanlin-7-*、hanlin-8-*）**：依屏東縣某國小 114 學年度「六年級英語 Here We Go 7／8」公開教學計畫整理各課單字與句型（計畫沒有日常用語、對話），全部標「待課本核對」。課本專屬題：`tbBlanks` 先換空格家族再放寬，全部單元同一輪不重複同一句（smoke 每課都檢查）。


## 裝置同步（iPad ↔ 電腦）

家長頁「☁️ 裝置同步」：第一台按「產生同步碼」（像 `ABCD-EFGH`），另一台輸入同一組碼或打開同步連結（`https://yoda-wcyc.github.io/Kids-Station/#sync=ABCD-EFGH`），兩台的紀錄就自動合在一起。不用帳號。

- **會同步**：作答紀錄（`ke_log`）、學會紀錄（`ke_learned`）、錯題庫（`ke_mistakes`）。題組進度、能不能按「學會了」都從合併後的作答紀錄算，所以也會一起同步。語音速度等設定**不**同步。
- **其他科（文件 v3，2026-10-09）**：英文星星／完成回數（`ke_progress`，每台各記自己的、總數＝加總）、社會／自然心智圖過關與複習（`kids_mm_progress`）、挖空／背架構加權（`kids_mm_blanks`）、數學天平題目清單（`tianping-eq-list-v2`，聯集＋刪除墓碑，最多 30 題；清單狀態另存 `ke_sync_eq`）、Scratch「我完成了」（`kids_scratch_done`）；2026-10-20 文件 v5 加單元完成紀錄（`kids_done`）。不同步：登入（`kids_jwt` 等）、學習幣（`kids_coin_*`）、設定（`ke_settings`、`kids_mm_ui`、`ks_parent_pin`）、遊戲存檔（`hi_*`、`hw_*`）。心智圖、天平在首頁 iframe 裡時借用首頁的同步；合併規則細節見 `syncmerge.js` 檔頭。舊版頁面讀到 v3 文件不會壞（只認得英文欄位），新版下次同步會從本機補回其他欄位。
- **什麼時候（2026-10-19 起自動即時同步，計時零件在 `syncauto.js`）**：
  - 上傳：任何紀錄變動（作答、學會了／取消、錯題增減、心智圖過關與挖空、天平題目、Scratch 完成；別的分頁或子框寫進同步範圍也算）後 1.5 秒內沒有新變動就送，最晚 3 秒一定送；做完一回合、按學會了馬上送。先拿上次跟伺服器對到的版本合併直接 PUT（If-Match），被別台先改過（412）才 GET、合併再 PUT，最多重試 3 次。頁面藏起來／關掉（visibilitychange、pagehide）立刻送一次（PUT 用 fetch keepalive）。
  - 下載：有同步碼、頁面看得到時每 20 秒問一次（`GET ?since=<ETag>`，伺服器沒變回 204、不合併）；回到前景、focus、重新連上網路立刻問；頁面藏起來就停。連續失敗 40 秒、80 秒、最多 2 分鐘再試。
  - 畫面：合併到新資料發 `kids-sync-updated`（首頁＋同網域子框），英文清單／學會徽章、錯題數、心智圖關卡與單元卡、天平題目清單、帳號頁同步卡各自重畫；作答中（`KESync.hold`）先扣著，這一輪結束才發。
  - 頁角小雲朵（登入小元件旁）：☁️ 已同步・剛剛／x 分鐘前、⏳ 上傳中、📴 離線（恢復後自動補傳），點一下看最後同步時間。帳號頁「立刻上傳並同步」保留當備用。
- **2026-11-19 各頁進度也同步＋回前景一定推（家長：兩台 iPad 主畫面 App＋電腦，三台按「立刻上傳並同步」還是不一樣）**：
  - 原因：①一堆畫面上的進度只存在本機、不在同步範圍（漫畫看過的話／首頁「下一話」、作文完成、英檢成績與模擬考、動畫教學、段考模擬與單元測驗、素養題組、閃卡、應用題分級、國語閱讀／成語的最佳 % 與次數），所以強制同步也收斂不了；②整頁開的漫畫寫的紀錄，回首頁（bfcache 還原）時首頁只問「伺服器有沒有變」、本機的推不上去；③切 App 時排著的那筆不帶 keepalive、還等 300ms；④失敗時雲朵一直 ⏳，看不出來。
  - 同步文件加 `pg` 欄位（不升版，`syncmerge.js` 檔頭 pg 段／`pgFromLocal`、`pgApply`）：本機 key 照舊（`kids_comic`、`kids_anim`、`kids_writing`、`kids_gept`、`kids_mm_exam`、`kids_mm_lit`、`kids_mm_cards`、`kids_word_lv`、`kids_zh_reading`、`kids_zh_idioms`），讀寫時轉成壓縮字串：做過的用位元圖（聯集）、分數用每格兩個字（取大）、單元測驗「最近一次」跟著時間較新的、英檢模擬考留最新 8 筆。只會往上補，作文內容、開放題寫的字、`_seen` 都留在本機、不上傳。舊版頁面會丟掉 `pg`，新版下次同步從本機補回（`test/sync-progress.test.js` 第 2 段）。最壞情況（全部做過、分數 100）約 2.9 KB，整份最壞 126,883 B，仍在 128,000 B 內（上限沒放寬）。
  - 不同步（照舊只在這台）：遊戲存檔（勇者島 `hi_*`、方塊世界 `hw_*`、小朋友鎮 `kids_town*`；遊戲卡片標「📱 存檔只在這台」）、作文與開放題的內容、數學五下起答對過哪幾題 `kids_mg`（只影響抽題）、互動圖題 `kids_mm_ia`（只影響出題順序）、學習幣與 `kids_coin_seen`、設定。
  - 回前景、focus、pageshow（bfcache）、online 一律完整同步；別頁趁首頁凍結時改了本機 → 回來時發 `kids-sync-updated` 重畫。藏起來時本機有變就送（keepalive），正在送的那次結束就接著送、不等 300ms；文件超過 keepalive 上限（約 60KB）照常送，沒送到就留「待上傳」、回前景時補。
  - 漫畫各話頁也載 `sync.js`（沒有 kids-auth.js：讀本機的票確認還是同一帳號，只跟已綁定的碼同步、不綁定也不解除綁定）。
  - 雲朵多 ⚠️ 沒同步（附原因）；帳號頁列上次上傳／下載成功時間、還沒送出的紀錄、同步碼後兩碼（三台並排比）、主畫面 App 還是 Safari、只在這台的資料。綁定失敗時輪詢也會重試（40 秒起倍增、最多 10 分鐘）。
  - 測試：`node test/sync-progress.test.js`（格式、新舊相容、A 做進度 → B 強制同步後 29 處進度都一樣、bfcache／藏起來／⚠️／綁定重試）；瀏覽器兩台裝置 `node test/sync-progress-browser.js [網站資料夾] [截圖資料夾]`。
- **合併規則**（`syncmerge.js`，純函式）：每筆作答有固定 id（舊紀錄用「時間｜題號｜答案」的雜湊補，兩台算出來一樣），依 id 聯集；學會紀錄每個項目「最新的事件」勝，取消會留墓碑 `{removedAt}`，所以取消會傳到別台、不會被救回；錯題每題「更新時間 u」最新的勝，畢業也留墓碑。合併可以重複做、順序不影響結果。
- **裝置時鐘不一致（2026-11-21）**：上面「最新的勝」比的是各台裝置自己的時間，某台時鐘快 10 分鐘時，慢的那台「之後才做」的取消學會、錯題畢業會被蓋回去。寫入端改用 `SM.stamp(上一次的時間, 現在)`＝比同一筆上一次的時間至少晚 1 毫秒（上一次超過現在＋1 天就不跟，防某台快很多把大家推走）：同步看過快的那台寫的之後再改，一定勝。用在取消／重新學會、英文錯題（`app.js`）、天平新增／刪除／換順序（`eqFromLocal`）、課本考試最近一次（`completion.js`）、心智圖最後過關與複習進度、單元測驗最近一次（`mindmap.js`）；各科錯題庫 `kids-mistakes.js` 本來就這樣寫。**文件格式、合併規則、上限都沒變、不多存任何東西**，舊版快取頁照舊比時間、雙向合併結果一樣。顯示與日期判斷（每日清單、隔天複習、x 分鐘前、錯題「最近答錯」t、過關 passedAt）照舊用真的時間。兩台都沒同步、各改各的那種同時修改，還是比裝置時間（沒辦法知道誰先）。測試：`node test/sync-clock.test.js`（smoke 會跑）。
- **大小上限**：一份同步資料最多 1 MB；作答紀錄超過約 500 KB 時，最舊的會壓成每題一筆（保留「第一次答對的時間」），解鎖狀態不變，只是很舊的逐題紀錄不再保留。
- **錯題同步上限（2026-12-08c，Yoda 12-08 決定；同步欄位、伺服器上限 1 MB 都沒動）**：每科只同步最新 300 題還沒畢業的錯題（`SM.MK_UP`，墓碑照舊每科 ≤ 300），更舊的只留在這台、不刪（合併是聯集，別台文件裡沒有≠刪除）；上傳的樣子 ≥ 900 KB（`SM.UP_MAX`）再從最舊的錯題少傳到 900 KB 以下，> 1,048,576 B 一律不送（`syncOnce` tooBig、`sync.js` fetch 前再擋）。家長頁裝置同步卡顯示「同步大小 N KB／上限 1 MB」，有錯題只在這台時提醒「錯題太多，部分舊錯題只存在這台裝置」（`ke_sync` 本機的 bytes／held，不是同步欄位）。檢查：`node test/sync-mkcap.test.js`、smoke「sync worst case A」
- **財商錯題只帶 id＋單元（2026-12-08c）**：上傳的財商錯題不帶題目字 `p.s`（題庫原題前 60 字），錯題本照 id 載 `finance/data/<單元>.js` 補回（`mistakes-hub.js finP`／`mistakes.html finLoad`）；合併一樣新時 p 欄位多的勝（`syncmerge pnMk`＝`kids-mistakes pn`），這台有字的不會被雲端沒字的蓋掉。12-02～12-07 舊版讀到＝那幾題暫時沒字，換新版就好；舊版合併照舊是聯集，不會刪、不會蓋（新舊來回 3 輪 → `test/sync-mkcap.test.js` ④；錯題本補字、家長頁同步大小與提醒 → `node test/mkcap-browser.js`）
- **非英文預算有保險（2026-12-08c）**：`SM.budget`＝`MAX_BYTES/4`（128,000 B，沒放寬）。14 天內同步紀錄看過舊版裝置（`ke.o`／`pk.o`）照原寫法量；都沒看過照上傳的樣子（wire）量。有舊版、原寫法超過 128,000 B 時不替舊版多寫一份原寫法（舊版只看得到自己的，新版一題不少）；實際上傳上限以上面 900 KB 保險為準
- **英文進度上傳壓縮（2026-11-23，不升版、上限都沒動）**：以前 `agg`（壓縮過的舊紀錄，每題一筆）、`learned`（每項一筆）、英文錯題墓碑跟著學過的字一直長，約 2,560 字就會被雲端拒收（413）。現在上傳的文件把 agg、learned 壓成 `ke` 字串（LZW）：agg 每題只留「答對過幾次，封頂 2」（學過 2 次就不算、解鎖都只看這個；答題次數、正確率只留在那台的本機）；learned 時間留到毫秒＋分數；英文錯題墓碑最多 300 筆。本機 `ke_agg`、`ke_learned` 照舊是完整物件。最壞情況（2,900 字＋片語、句型、文法、課本題全部學會、狀態亂數）英文約 227 KB，加上其他科上限 128,000 B ≈ 355 KB，≤ 500 KB 的 80%（smoke）。舊版快取頁會丟掉 `ke`、新版下次同步補回；新版看到舊版寫過的文件，之後 14 天也寫一份舊寫法給舊版看（放得進才寫）。測試：`node test/sync-ke.test.js`（舊版＝`test/fixtures/syncmerge-old-1121.js`，凍結）、`node test/sync-ke-browser.js`（舊版、新版兩台互相同步）。
- **國一數學（2026-12-03，GRADE_SWITCH_SPEC WP3，不升版、上限都沒動）**：`kids_done.mg` 的 `g7a*`／`g7b*`（練習 q、測驗 t、總複習 R）跟五年級同一套同步（`MG_RE` 放寬到 `g[5-9]`）；做過幾次 `done.n` 群組 `g7a`／`g7b` 本來就照留；每題答對次數 `kids_mg` 照舊只在本機。smoke 最壞情況照登記檔 `grades/j1-math.js`（25 單元 × 2＋2 冊總複習＝52 格＋done.n 2 組，ready:false 也算）：國一數學增量上傳的樣子 +385 B、原寫法 +681 B（1-10 上限 1,500 B）；非英文整份上傳的樣子 91,698 B（餘裕 36,302 B，要 ≥ 700 B）、原寫法 127,564 B（上限 128,000 B，**只剩 436 B**：國一英文 `done.tb` 估約 900 B 原寫法放不下 → 已改進國中分區 `jen`，見下面「國中分區」）。舊版快取頁（`MG_RE` `g[56]`）會丟掉 g7、PUT 回去少了，新版下次同步從本機補回：`node test/sync-grade.test.js`（舊版＝`test/fixtures/syncmerge-old-1126.js`，凍結）。
- **國中分區（2026-12-03，JH_CHINESE_SPEC §4，主文件格式、上限都沒動）**：國中科目的項目另存一份 `kids-sync/v1/<碼>.<part>.json`（後端 `?part=`，已部署），規則在 `syncmerge.js` 檔尾 `JH_PARTS`／`syncPart`，排程在 `sync.js`（主文件同步成功後一份一份同步；一份失敗不影響其他份和主文件）。這版只開 `jen`＝國一、國二英文課本考試＋段考模擬的 `kids_done.tb`（`en-g7a-u1`、`en-g7a-m1`；五年級 `hanlin-5-u1` 不含）；`jzh`／`jso`／`jsc`／`jma` 是預留。某份分區在這個同步碼成功寫過一次（本機 `ke_sync_jh`，不同步）才從主文件拿掉它的項目，本機永遠全部留著；後端是舊版就這次不寫、1 小時後再試。給頁面用的介面 `window.KidsJH`（put／get／adopt／status；國一英文 `app.js` 的 `j1DoneRecord` 走這裡，舊版 sync.js 才退回本機 `ke_settings.j1done`）。預算（smoke 硬斷言，不放寬）：國中各分區 ≤ 38,000 B；舊版快取頁把國中項目寫回主文件的過渡期，整份照樣在 512,000 B 硬上限內。測試：`node test/sync-jh.test.js`（凍結的加分區前版本＝`test/fixtures/syncmerge-old-1203.js`）。
- **國中分區規則改版（2026-12-23）**：上一條的排程和「什麼時候從主文件拿掉」改成這樣，五份（`jzh`／`jen`／`jso`／`jsc`／`jma`）同一套。分區五份同時先跑，主文件最多等 4 秒；主文件只拿掉「分區裡真的有、而且一樣新」的項目，放不下的錯題留在主文件。一份失敗不影響別份，雲朵 ⚠️ 會寫是哪一科。沒有國中紀錄的孩子，平常輪詢只問主文件，每 3 分鐘才把還沒讀到過的分區問一次。細節在 `sync.js` 檔頭。測試：`node test/sync-parts.test.js`。
- **隱私**：拿到同步碼的人都看得到練習紀錄（只有練習資料，沒有姓名等個人資料），不要公開分享。「取消同步」只是讓這台不再同步，這台的紀錄會留著。
- **後端**：獨立的 Vercel 專案 `kids-sync`（https://kids-sync.vercel.app/api/sync，原始碼在 `G:\Yoda x Claude\_deploy\kids-sync\`），只用自己的 Blob store `kids-sync-store`。要換後端只改 `sync.js` 裡的 `backend`（create/get/put）。
- **測試**：`node test/smoke.js`（含合併規則、自動同步計時零件）；`node test/live-sync.js`（要網路：兩台假裝置對線上 API 同步、確認收斂）。

## 數學五下起（2026-11-06）

- **單元清單**：依屏東縣國小公開的 115 學年度康軒數學領域教學計畫（https://www.cp.ptc.edu.tw/storage/134712/134712_115_B-04_5A.pdf 、…_6A.pdf；另一校 134614 與 114 學年度版本相同）。全部「待課本核對」：重點、例題、題目都是原創，沒有課本。
- **單元檔用到才下載**（2026-12-23）：`grade.html` 的單元檔清單放在 `<template id="unit-files">`，瀏覽器不會自己下載；下面那段 script（`MGL`）照網址挑：`?u=` 那個單元、`?r=`／`?mock=` 整冊、`?daily=ops` g5a8、`?mistakes=1` 錯題本裡有的單元，都沒帶＝全部（測試用）。加單元照舊在清單加一行 `<script src="grade/<單元>.js"></script>`；單元如果還要借別的檔，要改 `want()`（`test/math-lazy.test.js` 會擋）。這一頁線上沒有版本號，檔案每次都跟伺服器確認，不會拿到舊題庫。少下載到任何一支＝不出題，顯示「題目沒有下載完」和「再試一次」。瀏覽器測試：`node test/math-lazy-browser.js`。
- **分冊**：數學頁 📗 五上（原本 5 張卡，加 `grp:'五上'`）、五下、六上、六下收合；預設打開第一冊沒做完的（`subjects.js`；畫出來就 open 的 details 發的 toggle 不算使用者開關）。上線的冊寫在 `subjects.js`、`completion.js` 的 `MG_BOOKS`，要跟 `grade.html` 載入的 `grade/<單元>.js` 一致（測試會對）。
- **抽題**：練習一輪 15 題＝沒答對過 → 錯題 → 其他，同層照難度 d 由小到大（跟心智圖 pickQuiz 同規則）；每一種難度都混排填答與選擇／列舉。測驗 20 題、總複習 30 題（每單元輪流）不重複，難度 4:4:2。答對過的題記在本機 `kids_mg`（不同步，只影響抽題順序）。
- **判分**：照分數頁（math/paper.js）：等值都對（0.5＝1/2、沒約分的分數）；題目要最簡分數或帶分數時，一樣大但沒約分只提醒、不算對錯；列舉題全對才算對，漏選（選的都對）只提醒。
- **紀錄**：每題 `KidsCoins.answer(ok,'math')`＋`KidsDaily.rec('math', ok)`；錯題 id `mg:<題目id>`（p.type 'grade'，連對 3 次畢業）；完成紀錄 `kids_done.mg`（`<單元>q` 練習最佳 %、`<單元>t` 測驗最高分、`<冊>R` 總複習最高分，跟著同步、取大）。單元完成＝練習一輪 ≥80%＋單元測驗 ≥80；總複習 ≥80。
- **五上整冊（2026-12-07，12-06d）**：`grade.js` BOOKS 第一冊 `g5a`（單元一～十，同一份 115 學年度康軒教學計畫的第一學期；g5a7 線對稱 11-24 先上，k、題號不變，EXTRA 清空），有總複習 `?r=g5a`；`subjects.js`、`completion.js` 的 `MG_BOOKS` 第一個就是五上（順序五上 → 五下 → 六上 → 六下）。舊的五上頁面（短除法、倍數、分數比較大小、異分母加減、🎬 動畫）保留，改放在對應單元的「延伸練習・…」連結（學／練／考三個分頁）；課程地圖五上＝舊頁面 6 格＋mg:g5a1～g5a10＋mg:g5aR。每單元的審查（第三種算法）在工作資料夾，題目全部原創、待課本核對。單元的每題答對次數只存本機（同步只有 g5a7 的 Ms2，同 11-24）；done.mg 多 19 個 key（原寫法最壞 127,799 B ≤ 128,000 B，smoke 有算，上限沒動）。
- **🧮 每日四則運算 5 題（2026-12-08 起，12-06d）**：主年級五年級的每日清單數學列換成「🧮 四則運算 5 題」（取代乘法 10＋異分母 10；乘法快算、異分母加減頁照舊，只是不列每日必做；家長數學目標 0＝照樣不列；國一、國二不動）。題目＝`math/grade.html?daily=ops`（`MG.UNITS.g5a8.daily(台北日期)`：g5a8 的 samep 兩式比大小／nobrk 拿掉括號會不會變／quick 簡便算法／menu 價目表先選列式再算／check 乘回去・加回去驗算 各 1 題，同一天同一組；在 g5a8 題庫裡，驗算同 `test/mg-verify/g5a8.js`）。題數記 `rec('math', ok, 'ops', 0)`＝數學 m＋既有代碼 f（不新增同步欄位；`kids-daily.js` OPS_FROM 起 f 只記四則運算、異分母加減頁不再記 f）；錯題照 grade 格式收。這台做到第幾題記 `kids_ops_day`（本機）。`node test/ops-daily.test.js`。
- **🎬 動畫教學 41 段**（`math/anim.html`＋`math/anim.js`＋`math/anim/<段>.js`；A～K 五上、L～T 五下、U～AF 六上、AG～AO 六下 2026-12-22）：掛在各單元的「📖 學」（`subjects.js` `g5b`、`g6a`、`g6b`；六下單元一是 AO）；看完＝練習答對，記在 `kids_anim`，沒有新增同步欄位。Z 之後接 AA、AB…，同步照「第幾段」記（`syncmerge.js` `animSlot`），所以只能往後加，不能插隊或改名。加一段：登記在 `math/anim/reg-g5／g7／g8／g9.js`（段名、單元、標題、圖示，一座島一個檔），再加段檔和 `test/anim-<段>.test.js`；播放頁一次只載一段。國中 74 段（國一 AP～BP、國二 CA～CY、國三 DA～DV，中間可以空號），清單 `math/anim.html?g=7／8／9`，四座島不混；圖形的顏色用 `h.C`、字用 `h.T`（`h.text`、`h.frac` 會自動換），不要寫死。
- **學習幣一輪**（`practice_round`）：國一（g7a／g7b）才送，練習一輪 `math:grade`、單元測驗／總複習／段考模擬 `math:grade-test`（GAS 白名單 @39 已上、`kids-coins.js` MM_RE 已加）；五、六年級單元照舊不送（每題的 answer 照算）。

## 單元完成與課程地圖（2026-10-20）

每個單元頁最上方有橫幅：✅ 已完成／🟡 進行中 xx%（列出每一項 ✔ 已達成／✘ 還差什麼）／⚪ 還沒開始；`map.html` 依科目列出每個單元（狀態色＋文字＋百分比，點一格進單元）、整體完成率、各科 x/y 完成、英文題庫學會百分比。判定規則全部在 `completion.js` 檔頭：

| 單元 | 完成條件 |
|---|---|
| 英文課本（tb:<單元>） | 本課 tb 單字、片語、句型都「學會了」＋本單元考試最高分 ≥ 80 |
| 社會／自然（mm:<科>:<單元>） | 背架構第 1～4 關都過＋考考自己一輪 ≥ 80%＋練習題一輪 ≥ 80% |
| 天平 | 8 題內建題的「換你算算看」都算對過 |
| 短除法／應用題 | 換你算四種難度各一輪 ≥ 80%；應用題基本、進階各一輪 ≥ 80%（應用題分頁的橫幅是「短除法：應用題」） |
| 倍數與公倍數 | 六種題型練習各一輪 ≥ 80%（第一次就答對）＋考試最高分 ≥ 80（隨機考卷或任一回練習卷） |
| 乘法快算 | 挑戰各一輪 20 題 ≥ 90% 且平均每題在秒數內（同一輪）：「二位數×一位數」≤ 10 秒、「二位數×二位數」≤ 20 秒（2026-10-21 由 10 秒放寬） |
| AI 三頁 | 各玩完一次（看到結果） |
| Scratch 七堂 | 講義按過「我完成了」（kids_scratch_done，只讀；講義頁在 game\ 不加橫幅，只在地圖顯示） |

補存紀錄統一存在 `kids_done`（課本考試最高＋最近一次、心智圖考考自己／練習題最佳 %、天平內建題、短除法／應用題各難度最佳 %、AI 玩完），跟著裝置同步（文件 v5 的 `done` 欄位；2026-10-21 文件 v6 在 done 裡加 `mp` 倍數各題型最佳 %／考試最高分、`mx` 乘法挑戰最佳 %／最快平均秒數／達標時間）。以前沒存的分數回推不了，照實顯示「還沒有紀錄」。不改任何練習的計分方式。

## 🔒 做過幾次＋做滿 2 次上鎖（2026-11-16，kids-lock.js）

家長指令：「全部科目，做過的單元要標示，超過兩次就不給再度練習，強迫去練習更難的」。

```
做完一次（completion.js 判定，只打開不算）→ kids_done.n 記一格（跟著同步）
  ├ 標示：科目卡、學習島說明卡＋右側清單（含搜尋結果）、課程地圖、課本進度、國語篇目、成語、漫畫目錄、英檢題組、心智圖單元列、乘法題型、句型／片語等級
  │        沒做＝不標｜✓1｜✓2 🔒（變灰）
  ├ 🦉 小助理（2026-11-17）：任務（複習／完成／開始）、接著做、🧭 下一步跳過已鎖單元、改指「下一個更難的」（判斷用 KidsLock.lookup）；
  │        比較弱的地方遇到已鎖的社會／自然單元只留「📕 只練錯題」
  └ 鎖：同一條路徑（課程地圖順序／篇目順序／難度階）≥2 次而且不是最後一個 → 進頁（或點題型）蓋一張卡
         「這個你已經練 2 次了，去挑戰 →〔下一個沒鎖的〕」；直接打網址也擋（kids-lock.js 從網址認單元）
家長頁「🔒 已上鎖單元」：逐一解鎖（算做過 1 次，再做 1 次又鎖），同步到其他裝置
```

- **第 1 次**＝第一次完成；**之後**每再做完單元的收尾且達標 +1（英文課本考試 ≥80、社會自然練習題 ≥80%、五下起單元測驗 ≥80、地理單元測驗 ≥80、倍數任一份考卷 ≥80、分數考試 ≥80、短除法「三個數」、應用題「進階」、天平第 8 題、AI 玩完、國語一篇／成語一個完成、漫畫看完一話、英檢一組 ≥80%／模擬考考完／寫作口說做完、乘法題型挑戰達標、句型片語隨機 10 題某等級 ≥80%）。舊紀錄只有最佳分數，已完成的一律算 1 次。
- **不鎖**：每條路徑的最後一個、乘法「三位×二位」（每日清單，不在鎖的路徑上）、「二位×二位」「二位×整十」（11/30 以前的每日清單）、異分母加減（沒有難度階）、錯題庫重練、🔁 今天要複習、段考模擬、遊戲分頁、英文單字卡；國語 L1～L4、成語 L1～L4 是一整級（不另外記，鎖在篇／個）。
- **存法**：`kids_done.n = {組: '字串'}`，一格一個字 v＝3×解鎖次數＋這一輪次數（0～2），每格只會變大 → 合併取大（syncmerge.js `normN`／`mergeN`，不升版）。全部 586 個單元塞滿約 1.2KB（smoke 最壞情況有算）。
- **測試**：`node test/kids-lock.test.js`（計數、鎖、安全閥、找下一個、合併、解鎖、回推、網址、接線；smoke 會跑）；瀏覽器 `node test/kids-lock-browser.js [網站] [截圖夾]`。
- **同步空間瘦身（2026-11-17）**：心智圖背架構節點 id 在同步文件裡省掉單元名（`u1-l1-c` → `-l1-c`）、天平刪除墓碑 100 → 50 筆；最壞情況 127,544 → 124,016 B（上限 128,000 B，沒放寬）。舊版快取頁拿到新格式會把短寫的 key 原樣留著、不會刪；新舊雙向合併見 `node test/sync-compat.test.js`（舊版＝`test/fixtures/syncmerge-old-v9.js`，凍結）。
- **同步空間瘦身（2026-11-26）**：smoke 最壞情況照真目錄算（拿掉 3 個虛構六下單元、done 11 節塞滿、段考模擬照 `mockPairs()`）：127,279 → 123,494 B；心智圖挖空紀錄的 `q`（練習題答對過）、`lastShown`（詞上次出現）不同步、只留本機 → 95,807 B（上限 128,000 B、餘裕 ≥700 B 都沒動）。取捨：換台可能重複出剛在別台練過的詞、練習題抽題先後可能不同；進度、完成判定不受影響。新舊雙向見 `node test/sync-blanks.test.js`（舊版＝`test/fixtures/syncmerge-old-1121.js`、`syncmerge-old-1126.js`，凍結）。
- **非英文欄位上傳壓縮（2026-11-26，第二批）**：心智圖 `mm`／`mmBlanks`、天平 `eq`、Scratch、數學年級 `done.mg`、地理 `done.geo` 上傳時壓進 `pk` 字串（跟英文 `ke` 同一套：只在上傳的文件裡，本機照舊是完整物件）。最壞情況（量上傳的樣子）95,807 → 60,237 B。舊版快取頁看不懂 `pk`：新版看到舊版寫過，14 天內原寫法也寫一份（整份 ≤500KB 才寫）。來回逐值、新舊雙向見 `node test/sync-pk.test.js`；瀏覽器兩台（舊版快取頁 1126／1121 × 新版、新版 × 新版、14 天視窗，畫面看背架構關卡與天平清單）`node test/sync-mm-browser.js`。

## 🦉 學習小助理（2026-11-01）

- 首頁卡片（登入後、`#home` 與各科卡片頁最上方 `#assist`）：打招呼＋鼓勵語、今日任務最多 3 項（做什麼／為什麼／約幾分鐘／去做 ▶）、「看全部」→ `assistant.html`（各科進度、比較弱的地方＋解法、還沒開始的下一步、這 7 天 vs 前 7 天）。家長頁 `#parent` 有「本週學習摘要」。
- 算法 `assistant-core.js`（純函式，`node test/assistant.test.js`）：優先順序、解法庫 `SOLUTIONS`、鼓勵語 `CHEERS` 都是檔頭的常數／資料表；單元完成一律問 `completion.js`。畫面 `assistant-ui.js`。只讀學習紀錄，唯一寫的是 `kids_assist_ui`（上一句鼓勵語）。
- 最後練習時間：取各科所有帶時間的紀錄（`ke_log`〔含小朋友鎮 `m:'town'` 的答題〕、錯題 t/u、心智圖過關、`kids_done`、學會時間）＋ `kids-coins.js` 每次作答補記的 `kids_coin_seen`（`{科:{t, d:[最近 21 天]}}`，跟 `kids_coin_*` 一樣**不同步**：別台的時間由同步過來的紀錄推回來，所以不必升同步文件版本）。
- 瀏覽器實測：kids-member `tests\assistant-browser.js`。

## 📅 每日學習紀錄（家長頁，2026-11-03）

- 畫面：`app.js` 家長頁呼叫 `KidsDaily.html()`（`kids-daily.js`）。每天一列：各科題數、答對率；斷掉的天併一行；預設 14 天、可展開、最多 90 天；台北時間。
- 記錄：每個作答入口在「一題有結果」時呼叫 `KidsDaily.rec(科, 對錯)`（開放題傳 `null`），沒登入不記。多步驟、可重試的題記在第一次答錯或一路沒錯做完（跟錯題庫同一點），不是每次按確定。閃卡不算；遊戲算英文。**新增作答入口要接上**，`node test/daily-stats.test.js` 會擋。
- 同步：文件 v9 的 `dd`（`syncmerge.js`）：每台裝置一個字串 `261103e30,5m18,3;…`（題數,答錯數），合併各欄取大、顯示才加總（G-counter）。整個 dd 上限 3800 位元組（smoke 的文件上限沒放寬），超過從最舊的一天丟。
- 舊紀錄：英文顯示時從 `ke_log` 回算上線日（`kids-daily.js` START）以前；其他科只看得出「有練習（題數未記錄）」。
- 學過 2 次就不算（2026-11-21 家長定）：`KidsDaily.rec(科, 對錯, kind, prev)`，prev＝這一題這次之前答對過幾次，≥ 2 記代碼 `r`（家長頁另列「舊題」），不算那一科和今日清單；`finish(kind, false)`＝舊的一話／一組不記。各入口的次數來源：英文 `ke_log`＋`ke_agg`、地理 `kids_geo_q`（同步在 pg 的 `Q` 旗標）、數學年級單元 `kids_mg`（線對稱 g5a7 的「答對 2 次」同步在 pg 的 `Ms2` 旗標，其他單元只在本機）、歷史 `done.n`、英檢 `kids_gept.ok`（只在本機）、乘法 `kids_mx_ok`（只在本機）、異分母錯題重練＝錯題庫 c。抽題先出新題；一整項都學過 2 次＝今天算達成、顯示「🎉 這裡全部學會了」。測試：`node test/norepeat.test.js`、`node test/norepeat-browser.js`。
- 已學會的都不計入（2026-11-26 Yoda：「所有的已學會 在執行每日工作時 都不計入」）：作答當下已是「已學會」的題＝當舊題（prev 傳 2，同上記 `r`）；讓它變成已學會的那一次照常算。英文＝答對過 2 次的題 ∪ 按過「👍 學會了」（`ke_learned`）的項目的每一題（判斷在 `engine.js` `markOld(okN, learned)` → `E.old`，抽題排後面、`kids_daily_left` 也不算新題）；其他科的已學會本來就是「答對 2 次」，照上一條。遊戲（勇者島 `game.js`、方塊世界／小朋友鎮 `ui/quiz.js`）的題庫題用同一個 `markOld`：已學會的傳 prev 2、出題排最後。遊戲自己的題（英文小書 `hwbook:`、建築委託 `hwbuild:`、小鎮執照 `town:lic:<職業>:<資料第幾題>`、工作 `town:job:<職業>:k<第幾題>`（找錢再加 `p<給的錢>`；送信／救火、公車＝目的地）、生活任務 `town:life:…`）答對 2 次＝已學會（次數＝ke_log＋ke_agg 裡那個題號答對幾筆，`ui/quiz.js` `localOld`；ke_log 本來就同步，沒加欄位）：傳 prev 2、出題排最後（`core/learnlog.js` `oldLast`）；程式組出來的題（點餐、警察、購物清單、服務生）沒有題號、照舊算；小鎮工作 11-26 以前記的是這一回第幾題（洗牌後），不拿來算次數。歷史漫畫一話做完 2 次後的單題（`done.n`）、國語閱讀／成語（一個成語、素養閱讀、單元測驗；總測驗隨機抽題不算）這一輪開始前已完成 2 次（`done.n`，家長解鎖過的也是）的重讀題也傳 prev 2（只練錯題照舊）；今日清單照舊只看「一話」「第一次讀完」。
- 方塊世界、小朋友鎮的記錄點在 `game/hero-world/src`（`ui/quiz.js`、`town/main.js`），改了要重新 build。瀏覽器實測：kids-member `tests\daily-stats-browser.js`。
- 年級（2026-12-03，GRADE_SWITCH_SPEC §1-7、§6）：`rec` 第 5 個參數 track＝這一題的年級（'J1'…，不傳＝五年級）；比主年級高（`KidsGrades.isPrep`）＝先修 → 同一題另記代碼 `y`（只記題數；不算清單，首頁清單下面「🚀 國一先修：今天 N 題」加分列、家長報表一列）。主年級是國一（`J1_FROM` 261203 起，以前的判定不變）：同一份 dg，英文、數學兩欄解讀成國一，預設 `GOAL_J1`＝**國一英文 20 題、國一數學 20 題、英文閱讀 1 篇**（3 項），其他 0＝不列；國一數學每一題數學都算（沒有乘法、異分母子目標）。用到首頁清單的頁面要在 `kids-daily.js` 前載 `grades.js`（首頁、`assistant.html`）。
- 國中國文（`chinese/jh/`）：家長貼上的課文只存在這台裝置（`kids_jh_zh_text`，不同步、不上傳，家長區 ⚙️ 帳號組可刪）；作答進度 `kids_jh_zh` 和 `jc:` 錯題走國中分區 `jzh` 同步（見上面「國中分區」）。
- 🗓️ 這一週＋卡關偵測（家長頁，12-10a／12-11a）：「同一單元連幾天」讀本機練習範圍 `kids_daily_range` ＋同步欄位 `du`（最近 14 天每天練了哪個地理單元的哪一組／哪一話／哪個財商單元，本機存在 `kids_daily_range.s`；別台練的也算、地理追到組）；「錯 3 次」只算這題這次回錯題本之後（錯題多一個 `b`＝回來那一刻的 w，算 w − b）。舊版丟掉 du／b、新版補回；測試 `test/sync-du.test.js`、`test/week-board.test.js`。

## 📋 首頁與每日進度清單（2026-11-03）

```
#home  登入後                         未登入
 #island（island.js，2026-11-16）      學習島照樣看得到（預設樣子、沒有任務旗）
  🏝️ 學習島：9 座島＝9 科、中央廣場＝課程地圖／家長屋
 #assist（assistant-ui.js）            （#assist 收起來）
  ① 今天的清單：英文／數學／閱讀        登入提示卡
  ② 一顆主按鈕：接著做…／慶祝文字
  ③ 今天做了＋🦉 一句話＋看全部
  ④ 其他任務（收合）
 #app（app.js pHome）
  ⑤ 全部科目 8 張卡、課程地圖、家長、分享
#en    英文入口頁（原本的首頁：學習、練習、錯題庫、課本、家長、課程地圖；🗂️ 例題庫 2026-11-26 Yoda 下令刪除，舊網址 #bank 會回首頁）
#s/x   各科卡片；#assist 只留一行今天進度；社會自然的冊別可收合
```

- **學習島**（`island.js`＋`island.css`，2026-11-16）：只是入口外殼，不換路由。點島 → 拉近（CSS transform）＋說明卡＋島上編號圖釘，活動清單直接用 `subjects.js` 的 `KidsActs`（英文港口那份也在 `ACTS.english`），點了走原本的 `#s/<科>/<活動>`、`#en`、整頁連結。今日清單五列對到島（英文→港口、數學→數字塔、閱讀→書院、歷史→時光碼頭、地理→燈塔）插「！」／「✓」旗，🦉 停在下一個任務旁（點牠＝`#td-next`），全部完成燈塔亮、這台當天放一次煙火。成長 0～4 階每次從已同步紀錄現算（`kids_done` 完成度、`kids_daily` 練習天數＋連續天數、`ke_learned`），**不新增同步欄位**；本機只寫 `kids_island_ui`（導覽看過、放過煙火的日子、手動時段）。遊樂園三個傳送門整頁開勇者島、方塊世界、小朋友鎮。純函式測試 `node test/island.test.js`（smoke 也會跑）。

- 清單（2026-11-09 起，五項）：英文 100（其中**句型 ≥30、片語 ≥10**）、數學 30（＝**乘法快算 ≥20**〔2026-12-01 起只算三位數×二位數（被乘數 100～999、乘數 10～99，兩個順序都算），1 題算 1 題；11/30 以前是兩位數×兩位數以上；二位×二位照樣記在家長頁數學題數；生效日 `math/multiply.js` MUL32_FROM〕＋**異分母分數加減 ≥10**）、閱讀 2 篇（國語閱讀或成語故事）、**歷史 1 話**（世界史漫畫看完並做完測驗）、**地理 1 組**（地理單元一組練習或一次測驗；錯題重練、開場漫畫不算）。子目標也算進那一科總數，總數和每個子目標都到才打勾；數學有設子目標時清單只認那兩種題（單元練習、錯題、紙本、年級題照樣練、照樣記在家長頁紀錄、照樣給學習幣）。`kids-daily.js` GOAL_DEF；11/08 以前的日子照舊 60/30/1 三項判。
- **2026-11-24 起**：英文改 **30（其中單字 ≥20、句型 ≥5、片語 ≥5）**，其他不變（`GOAL_V3`；11/09～11/23 照 100／30／10 判，`GOAL_V2D`）。沒改過的帳號（存的英文那一組還是 100／句型 30／片語 10，或根本沒存）11/24 起自動換新；改過的保留、單字 0＝不設。
- **2026-12-01 起**：數學改 **20（其中乘法 ≥10、異分母加減 ≥10）**，其他不變（`GOAL_V4`；11/24～11/30 照 30／20／10 判，`GOAL_V3D`）。12/01 以前存的、數學那一組還是 30／乘法 20／異分母 10（或根本沒存）→ 12/01 起自動換新；改過的、12/01 起存的照存的（dg 欄位不變）。
- **2026-11-24 起多第六項「英文閱讀 1 篇」**（`english-reading/`，第一次完成一篇 `finish('er')`→代碼 b；預設 1 篇、不算英文 30 題；2026-11-26 起家長頁「🎯 改每日目標」可改 0～9 篇（0＝清單不列、不擋全部完成），存 dg 第 12 欄，沒有這欄＝1 篇；`kids-daily.js` ER_FROM，之前的日子不判）。列在最後；學習島對到英文港口（英文、英文閱讀兩列都完成才插 ✓），家長頁那列有這一項時加在最後。
- **2026-12-07b「做完了還說沒做完」**：標準不變（總數和每個子目標都到才打勾）。12-06c 起聽力 20 題也算英文題數 →「英文 30 / 30 卻沒打勾」變常見；`KidsDaily.need(row)` 回還差哪幾個子目標（如「單字 12 題、句型 5 題、片語 5 題」），首頁清單那一列寫「題數夠了，還要：…」、學習島說明卡列出這座島今天的每一項（英文港口＝英文、🎧 英文聽力、📖 英文閱讀，各自 ✓／還要）。不動同步。測試 `node test/daily-need.test.js`、`node test/daily-need-browser.js`。
- **2026-12-23 聽力改成考卷題型（只有五六年級島）**：每天 20 題＝聽對話選圖 8、聽短文判斷對錯 6（2 篇）、聽對話選資料 6；10 題、30 題照比例。每單元 40 題對話、10 篇短文、30 題選資料。進聽力頁才載今天用到的單元；載不到或等 10 秒＝舊的三種題（`listen.js build`），開始做之後不換題。答錯不進錯題本（只記 `ke_log`，沒有新的同步欄位）。國一、國二島照舊。**加單元**：放 `data/listen/<單元>.js`＋`index.html` 的 `#lnBank` 加一行。測試 `node test/listen-exam-check.js`（題庫）、`node test/listen-exam.test.js`、`node test/listen-browser.js`、`node test/listen-browser.js load`。
- **2026-12-07d 聽力不算英文**：🎧 聽力只算自己那一列（家長設的 10／20／30 題）；英文那一列的總數和單字／句型／片語子目標都扣掉今天聽力題當時記進去的（`hearX`：ke_log y＝hear、那題這次之前答對過不到 2 次＝當時有記；聽單字也扣單字；國二英文 z 全扣）。標準沒放寬：英文仍要 30 題、都是非聽力的題。資料、同步欄位都沒改（rec 照舊記），只在算「今天」的清單（首頁、小助理、學習島說明卡、家長頁今天那一行）時扣；過去的日子、每日題數統計照舊。測試 `node test/daily-need.test.js`、`node test/daily-need-browser.js`。
- **2026-12-08b「財商做完了還說沒做」**：標準不變（同一單元看完漫畫〔最後一格按「看完了 ✓」〕＋測驗 5 題對 4 題＝`FIN_PASS`＝finance.js `PASS`）。實測會「覺得做完了」卻沒算的是：沒按漫畫最後一格、測驗沒及格、只做練習、重做做過 2 次的舊單元（以前畫面都沒說）。`finNeed(done, step)`（step＝本機 `kids_fin_step` 的 c／p）→ today() 放進財商列 `r.fin`、`need(r)` 回它：清單／小助理寫「還要：看完漫畫…」「還要：測驗 5 題對 4 題才算」、學習島說明卡同一句；`nextFin(done, step)` 先連做到一半的單元（只差測驗＝`&tab=exam`）→ 沒做過的 → 只做過 1 次的（以前做過 1 次的也被連回去）。單元頁：交卷／漫畫看完都說算不算（✅ 完成／還差一步看漫畫／要對 4 題／舊單元不算＋下一個單元連結），舊單元一進來就說；沒記到（沒登入＝finUnit 回 null）不再清掉一半的進度。沒加同步欄位。測試 `node test/fin-need.test.js`、`node test/fin-daily-browser.js`。
- **2026-12-09a**：①地理下一組的連結帶 `&set=p1～p3｜t`，`geo/unit.html` 一載入就開那一組（`GeoPage.openSet`；參數錯、沒登入、練習被章節鎖鎖住＝停在 `&tab=` 的分頁，跟以前一樣）。②家長頁「今天」那一行：有 `need()` 的列寫「（還要：…）」（`checkText(c, fin)`，fin＝`finNeed`；過去的日子照舊；地理、閱讀、歷史、聽力沒有 `need()`，照舊只寫數字）。③學習島財商說明卡第一個入口＝`KidsDaily.finNext()`（subjects.js 的 href getter；以前固定 f1u1）。測試 `test/today-line.test.js`、`test/today-line-browser.js`（`TL_PD`、`TL_SHOTS`）。
- **2026-12-08c 按過「學會了」的聽力題不再多扣**：那個項目（單字 `word:`、課本 `tb:` 等，同 `itemOfQ`）作答前已經按過「學會了」（`ke_learned[項目].at` ≤ 作答時間）＝當時 `answer()` 沒記進英文 → `hearX` 也不扣（例：聽力 20 題裡 5 題已學會 → 英文只扣 15）。只用現有資料，同步欄位沒改；學會時間在作答之後、沒有 at、看不懂的時間＝照扣（`test/daily-need.test.js` ⑪⑫）
- **2026-12-24 起國二清單多一列「國二數學 20 題」**（`kids-daily.js` M8_FROM，發版時設成上線隔天）：跟國一數學同一套，直接數代碼 m（答錯也算、學過 2 次的舊題不算、低年級的數學也算），家長可在「改每日目標」改題數；沒有新的同步欄位。M8_FROM 以前的日子照舊不列，已完成的不會變成沒完成。註冊國三的孩子主年級也是 J2，清單照舊沒有數學（`regJ3`）。
- **2026-12-24 起先修數學不算清單的數學列**（同 M8_FROM）：主年級國一做國二、國三數學，或主年級國二做國三數學，只算「🚀 先修」加分，不算「國一數學」「國二數學」（以前會算進去，跟畫面寫的不一樣）。家長報表的數學題數、先修題數、學習幣照舊。記法：`rec` 照舊記 m 和 y，y 的「答錯數」那一格（以前一直是 0）改記「其中幾題是數學」，`checkDay` 扣掉它；沒有新欄位、新代碼，舊版裝置照收。測試 `test/daily-stats.test.js`、`test/islands-map.test.js`。
- **先修英文也不算「國一英文」**（`kids-daily.js` PREP_EN_FROM 起，發版時設成上線隔天；以前的日子不變）：主年級國一做國二英文（課本、文法、字根，也就是題號認得出年級、會記「🚀 先修」的題）只算加分。總數扣掉既有代碼 z；「其中」單字、句型、片語也不算，題數記在 d／j／p 的「答錯數」那一格（以前一直是 0）。國二島的單字、片語不分年級、本來就不算先修 → 照算。家長報表題數、加分列、學習幣照舊；沒有新欄位、新代碼。今天的 🎧 聽力題照舊先扣，國二課本的聽力題不會扣兩次（`hearX` 的 prep）。
- **2026-12-11b 地理、閱讀、歷史、聽力也寫「還要：…」**：標準不變，`need(row)` 只描述現有的完成條件（以前這四列首頁清單、學習島說明卡、家長頁「今天」那一行都只寫「0/1」）。地理＝這一列連過去的那一組（`nextGeo`：第一個還沒過關、沒做過 2 次的組），例「做完〈方位〉練習第 2 組（10 題）」，做完就算、分數不限；歷史＝`nextComic` 那一話，例「看完第 1 冊第 3 話漫畫，做完後面的測驗」；閱讀＝「讀完 N 篇沒完成過的閱讀文章或成語故事（題目對 7 成以上、問答題都要寫才算）」（`READ_PASS`＝reading-core `PASS`）；聽力＝「再聽 N 題（答錯也算，同一題今天只算 1 次）」。家長頁今天那一行的地理／歷史入口由 `html()` 傳 `nx`（同 `today()`）；沒有入口＝通用句子。首頁清單沒有「其中」的列總數沒到也寫（`assistant-ui.js`）。`node test/need-more.test.js`、`node test/need-more-browser.js`。
- 目標：家長頁「改每日目標」10 個數字寫 `kids_daily_goal`，同步文件 `dg`：生效日 → 英文,數學,閱讀,修改序號,句型,片語,乘法,異分母,歷史,地理,單字（舊 4、10 欄照收；舊版裝置看不懂 11 欄會丟掉那一筆、新版下次同步補回），只留最新 3 筆（`DG_MAX_BYTES` 160 不放寬，最長 3 筆 133 B），過去的判定不變。舊設定：英文還是 60、閱讀還是 1（＝沒改過）從 11/09 起換新預設，改過的保留，子目標用預設（不超過那一科目標），歷史、地理 1；填 0＝那一項不列。
- 記錄：`rec(科, ok, kind)` 多記小分類代碼（只記題數）：英文 d 單字（2026-11-24）／j 句型／p 片語、數學 u 乘法（`MX.daily`：兩個數都 ≥10）／f 異分母（`math/fracadd.html`）；`finish('comic')`→v、`finish('geo')`→w。首頁歷史按鈕去下一話沒看過的（`kids_comic`，2026-11-19 起看過的話跟著同步、下一話跟著重算）、地理按鈕去目前進度的下一組（`kids_done.geo`）。
- 地理下一組（12-08a，`KidsDaily.geoNext()`；清單、小助理、島卡、家長頁、geo.js 同一個）：照 `GEO_UNITS` 順序第一個「還沒做完」的組；做完＝過關（最佳 ≥ 80）或做過 2 次。一組做過幾次沒有紀錄（不加同步欄位）→ 有分數＋這組有一題在錯題本（`kids_mistakes.geo`）累計答錯 ≥ 2 次＝做過 2 次；有分數＋今天答錯過（錯題本 t）＝今天先換下一組。開始一輪時這組還沒做完（`KidsDaily.geoOpen`）→ 做完一定記 w（每日清單連過去的組一定打得到勾）；72 組都做完＝連地理首頁、那一列算全部學會。地圖技能順序 方位→經緯度→等高線與地形圖→圖例與地圖種類→比例尺（比例尺 id 仍是 m2）。測試：`test/geo-next.test.js`、`test/geo-next-browser.js`。
- 家長頁每天一列「今日清單：完成 x/5 項：英文 72/100（句型 25/30、片語 10/10 ✓）、數學 …、歷史 —」（— ＝那天的清單沒有這一項）。大小：DD_MAX 3750 不放寬；五項天天做滿時大約留 69 天（測試有算），最新的天一定在。
- 異分母分數加減（`math/fracadd.html`＋`fracadd.js`，`node test/fracadd.test.js`）：分母 2～12、真分數／帶分數加減輪流、約兩成是難一點的題（公分母不是相乘，如 6 和 8 → 24；帶分數要借位／進位，2026-12-01 `FA.HARD`）、約一半要約分、減法不出負數或 0；答案要最簡（沒約分、假分數沒化帶分數只提醒、改好再送）；iPad 用畫面上的數字鍵（整數｜分子／分母三格）。一輪 10 題，不送 practice_round。答錯進數學錯題庫（2026-11-09）：id＝題目本身 `fa:1_3+3_4`、帶分數 `fa:2.1_3-1_4`，歸「五上 單元六 異分母分數的加減」；錯題庫「只練錯題」→ `math/fracadd.html?mistakes=1` 原題、同一個數字鍵重練，連對 3 次畢業；重練也算學習幣、每日清單「異分母加減」，做完送 `math:mistakes`。隨機題會一直冒新的，未畢業最多留 50 題（超過擠掉最舊答錯的，蓋墓碑）。瀏覽器實測 `node test/fracadd-browser.js`。
  - **2026-11-21**（紙本反覆錯：假分數沒進位、兩步驟只做一步、沒約分）：
    - 🔁 **進位挑戰**：首頁第二個按鈕，一輪 10 題帶分數＋帶分數（或＋真分數），分數部分加起來一定比 1 大（`FA.round(10, rnd, ['carry'])`）。同一套判分、學習幣、錯題庫，算進每日清單「異分母加減」（f）；隨機出題不看「學過 2 次」、kids-lock 不鎖（同一般一輪），不加新的同步資料。
    - **收尾檢查**：沿用原本「只提醒、不算對錯」（`FA.grade` 的 `fix`）：寫法沒整理好（帶分數裡是假分數 3又8/5、沒換成帶分數的 11/2、沒約分、分子 0）先跳「再檢查一下：…要進位喔／可以再約分喔」，**值錯也先提醒一次**（不說對錯）；同一題提醒過又這樣送（`grade(q, v, again)`）＝照原規則：值錯判錯、值對照舊提醒。
    - **三個數連算**：id 再接一個運算符＋一個數（`fa:2.1_2+1.4_5-3.2_3`），由左到右、每一步都要比 0 大；p.v 9 個數、p.op 兩個字（`'+-'`）；算法分兩步寫出來。兩個數的舊 id 照舊；舊版快取頁不認得三個數 → 錯題清單退回文字、重練跳過那題。隨機出題只出兩個數。
- **紙本上錯的異分母題（2026-11-19）**：家長拍照、批改後，在 `math/paper.js` 的 `FA_ROWS` 加一行就好，不用改程式：
  `{ id: 'fa:3.5_7+5.11_12', d: '2026-11-19', src: '講義第 11 回 p.21 第 (4) 題' }`（目前 10 題，最新：第 12 回 算算看 (1) 8/27＋7/18，2026-11-21）
  - `id`＝fracadd 錯題格式：兩個數夾 `+` 或 `-`，一個數＝`[整數.]分子_分母`（3又5/7＝`3.5_7`、33/14＝`33_14`）。照原卷收：分母可到 99、可以沒約分（`3.15_27`）、沒有整數時可以是假分數；帶分數的分數部分要比 1 小、減法要大減小。三個數連算照原題收（2026-11-21 起，`fa:8_9+3.7_15+8_9`）。
  - 改了某題的 id 就在那一行加 `was: '<舊 id>'`（例：p.22 (4)、p.23 (3) 從「收一步」改收原題）：舊 id 已畢業（墓碑）→ 新 id 不補；舊 id 還在練 → 補新 id、接著舊的連對次數和答錯次數，舊 id 蓋墓碑（同步到別台也收掉）；新舊都在 → 收掉舊的。同一題不會出現兩次、不會算兩遍。
  - `d`＝登錄日（台北）；`src` 只寫講義／考卷的回數、頁、題號（沒頁碼就寫大題名：`講義第 12 回 看圖 第 (2) 題 ①`，格式見測試裡的 src 規則），**不寫孩子的任何資料**。
  - 跑 `node test/fracadd.test.js`：裡面的 `WANT` 也要加這題的正解（手寫，跟程式算的對），然後照平常 `deploy_copy.py` → commit → push。
  - 孩子那邊：首頁載入或打開數學錯題庫時，`kids-mistakes.js seedPaper` 把還沒有的補進 `kids_mistakes.math`（會同步），出現在「📕 數學錯題庫 → 五上 單元六」，「只練錯題」或「接著練異分母加減錯題」進 `fracadd.html?mistakes=1` 重練，連對 3 次畢業。
  - 規則：只補給**加過紙本錯題的帳號**（錯題本有 `pp:`，同「📝 紙本錯題」區的開關；其他會員不會收到）；本機已經有（還在練或畢業留墓碑）就不動；補進去的時間＝登錄日，同步時不會蓋掉別台的畢業墓碑；登錄超過 14 天不再補（墓碑每科只留 300 筆，避免太久以後畢業的題復活）；算在異分母未畢業 50 題的上限裡。新的帳號用紙本加入連結（`math/paper.html?add=<碼>`）也會一起補。
- 線對稱圖形（五上單元七，2026-11-24；`math/grade.html?u=g5a7`＋`math/grade/g5a7.js`，引擎同五下起 `grade.js`，`grade.js` 的 `EXTRA` 讓它算「五上 單元七」但不算一冊上線〔沒有總複習、不進 MG_BOOKS〕）：八邊形以甲線為對稱軸（M、N＝軸和邊的交點）、箏形；六種題：軸通過邊的中點（求一半）、已知周長和幾條邊求一條邊、已知一半的邊求周長、對稱邊／對稱點（選擇）、對稱角、箏形 (360－a－b)÷2。46 題（d1 19／d2 17／d3 10），解說先寫「哪兩條邊一樣長」再列式。完成＝練習一輪 ≥80%＋單元測驗 ≥80（`mg:g5a7`，`done.mg` 多 2 格）；課程地圖五上第 7 格，做 2 次會鎖（不是最後一個）。**答對 2 次的題（學過 2 次不算，`kids_mg.c`）跨裝置同步**（`syncmerge.js` pg 的 f 旗標 `Ms2`；第 i 格＝題型序號×8＋題號、`MG_K` 只能往後加；合併＝聯集；不升版。2026-11-26 拿掉 `Ms1`：答對 1 次只影響抽題順序，用本機的；舊版裝置送來的 `Ms1` 新版收到就丟。46 題全滿約 +17 B，非英文最壞情況 127,273 B、餘裕 727 B）。`math/grade.html` 全部單元一起接上「學過 2 次不算」，但只有 g5a7 的次數同步，其他單元的 `kids_mg` 只在本機（shortcut 註解在 grade.html）。紙本第 13 回錯的兩題＝`fixed` 原題 `g5a7-pp1`、`g5a7-pp2`（不進練習題庫），`math/paper.js` `MG_ROWS` 由 seedPaper 補進錯題庫（規則同 FA_ROWS：有 pp:、14 天內、有墓碑不補），重練走 `math/grade.html?mistakes=1`。測試：`node test/symmetry.test.js`、`node test/math-grade.test.js`（驗算 `test/mg-verify/g5a7.js`）、瀏覽器 `node test/symmetry-browser.js`（`SYM_SHOTS`＝截圖資料夾）。
- 英文小分類（`engine.js` `KE.dailyKind`）：**單字**（2026-11-24）＝單字模組各題型（單字卡練習、單字測驗、課本本課單字、🎤 說單字）＋字根拆出來的字（字根本身的意思 root-meaning 不算）＋英檢詞彙 R1、英檢單字聽寫（`gept.js`）；**句型**＝句型頁的題＋課本句子題（重組、中翻英整句、看提示造句、🎤 唸課本句子；口語考試不算）；**片語**＝片語頁的題；其他（文法、字根意思、課本填空／選回答／聽力、口語考試、英檢其他題型、遊戲、小朋友鎮）只算英文總數。單字子目標的入口＝單字卡「🎯 練這些字」（`#learn/words`）。`rec('english', ok, kind)` 多記代碼 j／p（只記題數）。入口：句型頁、片語頁最上面「🎯 隨機練 10 題」（照目前選的等級／類別，不出 🎤）；首頁英文列下面有沒達到的子目標按鈕。
- 題數看每日統計：答錯也算；數學＝m＋⌊快算 x／3⌋（`rec('mathx', …)`，各裝置先加總再折算）。閱讀不另外計數：`kids_done` 的 zh（國語閱讀）、cy 的 cy001～cy100（成語故事）和 cyr*（成語素養閱讀），第一次完成時間落在當天才算（單元測驗、總測驗不算）。
- 小助理：`snap.daily`＝今天的清單；任務先排沒達標科目的錯題／複習，再來別科的錯題／複習，再來沒達標科目的新單元。主按鈕指到的那一項不在「其他任務」重複。15 分鐘目標任務已拿掉（學習幣後端照舊）。
- 慶祝：每台每天一次（`kids_daily_party`，不同步）。瀏覽器實測：kids-member `tests\daily-stats-browser.js`。

## 🏅 全民英檢準備區（gept/，2026-11-15）

- 入口：英文頁（#en）「🏅 全民英檢」卡片 → `gept/index.html`（選級別：初級／中級「進階挑戰」／中高級「高階挑戰」／高級「超級挑戰」）。規格查證 `gept/SPEC.md`（官方來源、未確認項），寫題契約 `gept/CONTRACT.md`（作者只看這兩份）。
- 頁面：`practice.html?set=<組>`（題型練習一組，聽力照官方次數播、答完才看文字稿）、`practice.html?mistakes=1&lv=<級>`（錯題重練）、`mock.html?set=<級>-M-nn`（完整初試，聽力自動播不能重播、閱讀計時，交卷後模擬換算 120 分制＋通過判斷）、`task.html?set=<組>`（複試寫作、口說：TTS 出題＋計時＋範文／範例＋家長評分）。
- 題目：`gept/data/<級>/<部分>-<nn>.js` 一檔一組；改完跑 `node gept/tools/check.js --write`（用字、句長、題數、選項、答案分布、id；更新 data/catalog.js）。詞表 `gept/vocab/`（教育部 2000 字、CEFR-J、Octanove C1；LTTC 字表只在本機 scratchpad\gept-local\）。
- 紀錄：每題學習幣算英文、每日清單算英文總數（不算句型、片語）；聽讀答錯進 `kids_mistakes.gept`（連對 3 次畢業、未畢業最多 100 題）；成績 `kids_gept`（本機；2026-11-19 起各組最佳 %、寫作口說做過、最新 8 筆模擬考跟著同步）。不送 practice_round。
- 中高級 `u`（B2，2026-11-21 第一階段：每部分 1 組樣本＋模擬考 1 份，92 題＋80 題；同日第二階段補齊＝練習 34 組 228 題＋模擬考 3 份 240 題，共 37 組 468 題）：聽力 問答 10／對話 15／談話 15（對話、談話是題組 `grp`，問題用念的、不印）、閱讀 10／10／20、寫作 中譯英＋引導寫作 150～180 字、口說 回答問題 8（只播一次）／看圖敘述／申述。詞表＝教育部 2000＋CEFR-J A1～B2（不含 C1），`check.js` 把 u 跟其他三級全部比撞題。**u 的成績只存本機、也還不記「做過幾次」（不會鎖）**（同步預算只剩 799 B，u 最壞約多 200 B；syncmerge.js pg、kids-lock.js done.n 只認 e|i|a）；每題「學過 2 次不算」照樣用本機 `kids_gept.ok`。第二階段分工：`gept/CONTRACT.md` §8.5。
- 測試：`node test/gept.test.js`、瀏覽器 `node test/gept-browser.js`。

## 📰 英文閱讀測驗（english-reading/，2026-11-24 上線）

- `english-reading/index.html`（英文頁 #en 方塊、學習島英文港口）：200 篇照易→難自動排、每篇 3～4 題、答對 ≥ 60% 完成、完成 2 次上鎖；每日清單「英文閱讀 1 篇」（dd 代碼 b）、進度 p 跨裝置（pg 'R'）、錯題進 `kids_mistakes.gept`；一篇做完送 `practice_round` `english:reading`（門檻見 kids-member `docs/COINS_CONTRACT.md` practice_round）。
- 畫面、規則、紀錄與同步、檔案都在 [`english-reading/SPEC.md`](english-reading/SPEC.md)（寫題契約 `CONTRACT.md`）；測試 `node test/english-reading.test.js`、`node english-reading/check.js`、瀏覽器 `node test/english-reading-browser.js`。

## 🤖 AI・機器人實驗室（ailab/，2026-12-02 第一批：第 1 章）

規格 kids-member `docs/AI_LAB_SPEC.md`。入口還沒掛（網址 `ailab/` 直接開）。

```
ailab/index.html          首頁（10 章站牌、第 1 章 10 關、方塊世界小方狀態、📚 程式庫、📖 觀念課＝原本 AI 小課 3 頁）／?lv=N 關卡頁
  ├ ailab-core.js         規則（AI_LAB_SPEC §3）、直譯器、判定、進度 kids_lab、程式庫 kids_bot_lib、解鎖表（Node 可 require；方塊世界也打包同一份）
  ├ panel.js／panel.css   Blockly 11.2.1 積木面板（unpkg＋SRI，延遲載入；中／EN；方塊世界的小方用同一個）
  ├ lab-page.js／ailab.css 頁面
  ├ assets/lab.js         3D 小地圖＝方塊世界引擎（game/hero-world/src/lab/，node lab/build.mjs 會順便更新 index.html 的 ?v=）
  └ levels/chNN.json      關卡（格式＝規格 §4-3，補充在 levels/FORMAT.md）
```

- 紀錄：`kids_lab`（`s` 星星跟著同步：syncmerge.js pg 旗標 `Bs1`～`Bs3`，100 關全 3 星約 75 B；`best`、`t` 只在本機）；草稿 `kids_lab_ws`、程式庫 `kids_bot_lib`、語言 `kids_bot_lang` 只在本機（帳號頁「只存在這台」會列）。
- 學習幣：每次 ▶ `KidsCoins.answer(過關與否,'ai')`；第一次過關 `report({type:'lab_level', item:'lab:L001'…, correct:星星, total:3})`（後端 GAS 另外接）。不進每日清單、課程地圖、完成紀錄。前 3 關免登入，第 4 關起按 ▶ 要登入、吃 AI 練習額度。
- 方塊世界：第 1 章 10 關全過 → 背包出現「機器人小方」（game/hero-world/src/PROGRESS.md）。
- 測試：`node test/ailab.test.js`（smoke 會跑；每關正解、常見錯、規則、同步）、瀏覽器 `node test/ailab-browser.js`（AL_SHOTS＝截圖資料夾）。

## 🎮 用學習幣買遊戲時間（gametime.js，2026-12-03）

- 範圍：勇者島、方塊世界、小朋友鎮要買時間才能玩（AI 機器人實驗室、其他學習頁不受影響）。後端規格 `_deploy/kids-member/docs/GAME_TIME_SPEC.md`（GAS action `gameTimeStatus／Buy／Use／DailyBonus／ParentSet`）；匯率、每天上限、一包幾秒幾幣**一律從 status 讀**，前端不寫死。只扣花用罐；用剩的留到隔天。
- 遊戲頁：三個 `game/*/index.html` 載 `../../kids-auth.js`（`<body data-kids-widget="off">` 不顯示小圓牌）＋最後一支 `<script src="../../gametime.js" data-game="…">`＝覆蓋層，**不重建遊戲 bundle**。沒時間全螢幕擋住（1～4 包、先確認再買、連點只送一次、reqId 重試不重扣）、有時間右上角膠囊；畫面看得到才計時、每 30 秒 `gameTimeUse`、每次進遊戲換 playId、剩 1 分鐘提醒一次；時間到先存檔（`HW.save()`／`KT.save()`；勇者島每一步同步寫 `hi_save`，等 2 秒）再擋並暫停（`G.overlay`）。今天上限到了＝「明天再來」不能買。
- 出錯：後端沒部署／回應缺欄位／`gt_disabled`／家長關掉 → 放行（不擋、沒膠囊）；斷網 → 用最後一次 status 本機倒數，回報排進 `kids_gt_queue`，連上再補送；沒登入 → 擋住「要先登入，才可以開始玩遊戲喔！」。
- 首頁：學習島遊樂園牌子接「・剩 12 分／用學習幣換／明天再玩」（`kids_gt_status` 快取，60 秒最多問一次）；每日清單**真的全部完成**時 `kids-daily.js` today() 呼叫 `KidsGameTime.dailyDone()`（每帳號每天問一次，後端只守每天一次）；家長區「🎮 遊戲時間」卡：開關、每天上限、加送（每次帶家長密碼 `pin`，後端截掉超過的加送，照實際分鐘顯示）、今天玩了／還能玩。
- 本機 key（不同步、伺服器為準，`migrate/KEYS.md` C 類）：`kids_gt_status`、`kids_gt_queue`、`kids_gt_bonus`。勇者島舊的 `hi_timer`／`hi_parent`／`hi_cfg` 停用（不讀寫、不刪）。
- 測試：`node test/gametime.test.js`（假後端；smoke 會跑）、瀏覽器 `node test/gametime-browser.js [網站資料夾] [截圖資料夾]`（三個遊戲 × 有時間／沒時間／上限 × iPad 直橫）。

## 📝 段考複習（exam.html＋exam.js，2026-12-10b）

入口：學習島頁首「📝 段考複習」、家長區錯題本旁邊；考「目前這座島」（KidsGrades.island()）。

```
選範圍（科 → 冊 → 單元，全選本科／全選本冊；🔒 家長鎖住的照列、全選會跳過、自己點才選；第一次打開都不勾，有「只選五上」（連國語語文能力 7 單元一起選，國語不分版本）「全部清除」；上次選的記在這台 localStorage kids_exam_pick，不同步）
  → 題數 20／30／40、⏱️ 限時（每題 1 分鐘，可關）
  → 出題：各單元平均分（題庫不夠的少出、差額給別的；單元比題數多＝隨機挑單元各 1 題），不連續出同一個單元
  → 交卷：總分、各單元答對率、最弱 3 個單元＋「去練這個單元 →」（課程地圖的連結）
```

- 範圍＝課程地圖（KidsCompletion.catalog）照島篩（KidsGrades.only）；五六年級國語不在課程地圖，另列「語文能力」7 單元（下一點）。
- **五年級國語「語文能力」（2026-12-13，不分版本）**：字音、字形、詞語、成語、句型與標點、修辭、短文閱讀，題庫 `chinese/g5/data/<單元>.js`（`window.DATA_C5`，格式與單元清單見 `kids-mistakes.js` 的 `C5`；題目 id `c5zy-01` 上線後不能改），只給段考複習用：不算完成率、不進每日清單、沒有另做練習頁（「去練」＝`exam.html?u=c5zy`，只勾那個單元）。有短文的題短文放在題目旁邊，同一篇的題一起抽、排在一起。答錯進國語錯題本，**存檔和同步都只有題目 id**（`p` 空的），題目、短文、正解、解說由 `c5P` 從題庫補，在 `chinese/reading.html?mistakes=1` 重練、連對 3 次畢業，只在五六年級島。
- 題目只用現有題庫：數學 MG.bank（不出 lit／ctx 題）、英文 KE 課本單元（tb-fill／tb-answer 選擇、tb-fill-type／zh2en-type／tb-answer-type 打字；不出聽音、排句）、社會自然 MMExam.unitPaper（國一自然加 SGen）、國一社會 S7（mc／tf，不出地圖、圖表）、地理 Geo（mc 沒圖的）、國文 JC.bank＋JC.toMc。各科題庫檔照它自己的頁（math/grade.html、mindmap/*.html、social7/unit.html、geo/unit.html、chinese/jh/jh.html）的 script 清單載，不另列一份；英文資料在 exam.html 直接載（跟 mistakes.html 同一串）。
- **作答（2026-12-13）**：下面一排題號（寫過＝實框＋✓，點了跳題）；有空白題時每次交卷都列出沒寫的題號、再按「確定交卷」。作答和成績存 sessionStorage `kids_exam_paper`（只存題目 id、選項順序、作答、結束時間；不同步）：重新整理、返回接著寫，限時照原結束時間；題庫裡找不到的題丟掉。卷子記帳號（`who`）：換帳號＝丟掉，登出＝收著、同帳號再登入才接得上；題庫檔載不到＝顯示「再試一次」，存檔不動。交過的卷子 id 記在 localStorage `kids_exam_sent`（最多 50 份），複製的分頁再交一次不重複記錯題。剛換題 0.6 秒內不收「交卷」。成績頁每題列「你的答案」，數學帶 MG.grade 的提醒。數字題把「=」、句尾「。」、同一個單位一起打進去也算對（`numIn`，不改 MG.grade）。英文同一句先只出一題（`uniqFirst`）。題數不足寫在第一題上方。
- 判分用各科自己的（MG.grade、E.check、選項比對）；答錯照各科原本格式寫進錯題本（數學 mg:、英文 ke_mistakes、社會自然 uid|X|…／uid|q|…、國一社會 s7:、地理、國文 jc:），錯題 id 本來就帶得出島，不加欄位。
- **不算**每日清單、學習幣、單元完成、做過幾次（不呼叫 KidsDaily／KidsCoins／KidsDone.record／MG.answer）；分數不存，只有錯題進錯題本。交卷畫面寫清楚。
- 測試：test/exam.test.js（三座島範圍、每個單元題庫 ≥5、每題判分、數學 mg-verify 驗算、抽題 100 次、錯題格式）、test/exam-browser.js（375／1180、鎖、限時、錯題本、kids_daily 沒動；五年級國語：短文題版面、去練連結、錯題本補字、重練到畢業、國中島看不到）。

## 📝 我要出考卷（paper/＋paper-core.js，2026-12-16）

入口：家長區 📝（`#parent/paper`）→ `paper/make.html`。直接打開 make.html 也要先輸入家長密碼（KSParentPin）。題庫、判分、錯題格式全借 exam.js（`KidsExam.loadFor`／`judge`／`mistake`），不另寫一份。

```
paper-core.js   KidsPaper：make（出卷）、resolve（從題庫重組題目）、score（依配分判分）、encode／decode（卷子→網址 #p=）、listenScript、store（最近 10 份）
paper/make.html 出卷設定：年級 → 科目（一份卷一科，地理算社會的一冊）→ 範圍（🔒 鎖住的照列、預設不勾；含延伸題預設關）→ 題型 → 弱點卷 → 預覽
                → [列印考卷] [列印答案卷] [聽力播放頁] [線上作答] [換一份] [複製連結]＋最近 10 份
paper/print.html#p=…（&answer=1＝答案卷）  A4 直式，班級／座號／姓名／分數欄；@media print 藏按鈕
paper/listen.html#p=…   英文聽力播放（gept/gept-tts.js）：全部播放／暫停／停止、語速、題間停頓
paper/take.html#p=…     孩子線上作答：requireLogin＋startActivity，交卷看分數和對錯，答錯進錯題本
```

- 題數自動配（約 40 分鐘）：英文 40（有聽力時聽力 10）、數學 25、國語、自然、社會各 30；題庫不夠就減題並顯示實際題數。配分整數、各大題加起來剛好 100，餘數補在最後一大題。
- 大題（cat）：聽力、選擇、是非、填充、計算與應用、多格與複選、句子書寫、閱讀題組、配合與排序。多格與複選、配合與排序、tb-write 只能列印，線上自動略過並註明。
- 同一個 seed＝同一份卷：考卷、答案卷、聽力、線上作答四邊題目和順序都一樣。卷子只存 `[單元key, 題目id, 選項順序]`。
- 弱點卷：一半出錯題本裡還沒畢業的原題，一半出同單元新題；錯題不夠就全用新題。
- 線上作答不給學習幣、不算每日清單、不算單元完成；進度存 sessionStorage `kids_paper_take`（續答、換帳號就丟），同一次作答只記一次錯題（`kids_exam_sent`，pid 加 `pp-`）。
- 出過的卷存 localStorage `kids_papers`（最近 10 份，只在這台、不同步、不搬家）；換裝置用連結（分享連結有 `data-copy-ok`）。
- 測試：test/paper-core.test.js（純 Node，smoke.js 會跑）、test/paper-make-browser.js、test/paper-print-browser.js、test/paper-listen-browser.js、test/paper-browser.js（線上作答）。注意 test/paper.test.js 是數學紙本錯題（math/paper.js），跟這裡無關。

## 🃏 名詞閃卡＋🔁 隔天複習（社會、自然，2026-11-01）

- **閃卡**：各單元頁模式列「🃏 閃卡」。卡片在 `mindmap/data/<科>/cards.js`（社會 u1～u4：25／20／21／20 張、自然 n1～n4：29／42／34／29 張，共 220 張；校對後刪掉重複、籠統的卡，不為了湊數補卡），只從該單元的節點標題與重點句整理，每張用 `ref` 指回節點或重點句（`node test/flashcards.test.js` 檢查 ref、正面名詞出現在 ref 文字裡、沒有籠統詞、id 唯一、張數）。一輪 15 張：沒看過 → 記不得的 → 到期該複習的 → 其他看過的；點卡片翻面（自動朗讀 zh-TW，也有 🔊 鈕）、左右滑動或 ◀ ▶ 換卡；翻面後「我記得 ✓／再想想 ✗」。看過的卡記在本機 `kids_mm_cards`（2026-11-19 起看過哪幾張跟著同步）；自己判斷記不記得，不算學習幣、不算單元完成。
- **隔天複習**（`kids-mistakes.js`，只開在社會、自然；國語、數學、AI 照舊「連對 3 次畢業」，英文 `ke_mistakes` 不動）：錯題庫裡的題＋閃卡按「再想想」的卡（錯題 id `<單元>|F|<卡id>`）答錯 → 明天到期；到期答對 → 3 天後 → 7 天後，7 天那次也答對就畢業（墓碑）；到期答錯 → 回到 1 天；還沒到期答對不算。日子用台北時間。排程存在錯題本身的 `due`（台北時間第幾天），跟著同步文件的 `mk` 走（不升版；一樣新時有 due 的勝）；舊錯題沒有 `due` ＝今天到期。
- **入口**：社會、自然首頁上方「🔁 今天要複習 N 題」（`#s/<科>/review` → `mindmap/<科>.html?review=1`，只出到期的錯題＋閃卡），沒有到期的顯示「今天都複習完了 🎉」；小助理今日任務在「錯題多」的位置列「今天有 N 題到期該複習」。
- **檢查**：`node test/spaced-review.test.js`（假時間：1→3→7、答錯回 1 天、畢業、舊錯題當今天到期、台北時間、同步）；瀏覽器實測 kids-member `tests\mindmap-browser.js` 第 9 步（測試注入 `window.__KIDS_TEST_DAYS` 模擬隔天）、`tests\mistakes-browser.js` 第 4 步、`testsssistant-browser.js` 第 3b 步。

## 單字庫（1215 字）

- 來源：**十二年國教課綱 英語文（國家教育研究院）附錄五 參考字彙表 表一「基本 1,200 字」**（官方 PDF 逐字解析，共 1,211 個詞條）。全部標 `src:"moe1200"`；原本 240 字裡不在表內的 4 個（giraffe、panda、kangaroo、dumpling）標 `src:"extra"`（補充字）。官方的 noodle 用原有的 noodles。
- 等級：lv1 387／lv2 423／lv3 405。主題 tag 見 `engine.js` 的 `TAGS`（新增 clothing、transport、sport、job、house、feeling、nature、function、people、thing、holiday）。
- 撞名的字（May／may、Miss／miss）在資料裡寫 `id`（`may-month`、`miss-title`），題號才不會重複。例句裡用的是變化形時寫 `form`。
- 單字卡頁一頁 40 張、可搜尋英文或中文；進度與篩選都以全部 1215 字計算。

## 新增單字（含課本單字）

在 `data/words.js` 的陣列裡加一行（記得前一行結尾要有逗號）：

```js
{w:"pumpkin",ipa:"/ˈpʌmpkɪn/",pos:"n",zh:"南瓜",lv:2,tags:["food"],ex:"We make pumpkin soup.",exZh:"我們煮南瓜湯。",src:"textbook-4A-L3"},
```

- `src`：來源。教育部字彙是 `"moe"`；課本單字用 `"textbook-4A-L3"`（冊別-課次）。只要出現第二種來源，單字卡頁和練習頁就會出現「來源」篩選。
- `tags` 第一個是主題：animal food color number family school body weather place time verb adj（也可以自訂新的英文 tag，會直接顯示英文）。
- `zh` 不可以和別的字完全相同（避免選擇題出現兩個一樣的中文）。
- 改完跑 `node test/smoke.js`，看到 `OK` 就好。

文法題：`fill` 的答案 `a` 一定要在 `opts`（4 個不重複）裡；`fix` 給 `wrong`、`right`、`why`。字根的 `parts` 合起來要等於單字。

## 部署

正本在 `G:\Yoda x Claude\小朋友學習站\`（Google Drive 鏡像夾，不在這裡跑 git）。
部署副本在 `G:\Yoda x Claude\_deploy\Kids-Station\`：

1. 在正本跑 `python deploy_copy.py`：複製到部署副本（覆蓋），`game\scratch-td\` 只帶 `web\`（不帶 `_build\`、.md、中文檔名正本）。部署夾多出來的舊檔它只會列出來，要刪就在部署夾 `git rm`。部署版 `index.html` 的 .js/.css 會自動加 `?v=時間戳`，避免 iPad 用到快取的舊檔。
2. 在部署副本跑 `node test/smoke.js`，再 `git add -A`、`git commit`、`git push`。
3. GitHub Pages（main 分支根目錄）約 1 分鐘後更新。
4. **新站 Vercel（搬家並行期，2026-12-03 起）**：專案 `kids-station`（Yoda Research Pro 團隊），網址 https://kids-station-eight.vercel.app （切換日後綁 `kids.yodaresearch.com`，見 `migrate\CUTOVER.md`）。
   GitHub 連動要另外授權（`vercel git connect` 失敗），所以 **push 不會自動部署，要手動**：push 完在部署夾匯出「已 commit 的版本」再部署，不要直接從部署夾 `vercel deploy`（會把別人沒 commit 的改動、`考卷\` 一起傳上去）：
   ```powershell
   $ex = "$env:TEMP\ks-export"; if (Test-Path $ex) { Remove-Item -Recurse -Force $ex }; New-Item -ItemType Directory $ex | Out-Null
   cd "G:\Yoda x Claude\_deploy\Kids-Station"; git archive --format=tar -o "$env:TEMP\ks.tar" HEAD; tar -xf "$env:TEMP\ks.tar" -C $ex
   cd $ex; vercel link --yes --project kids-station --scope yoda-research; Remove-Item -Force .env.local -ErrorAction SilentlyContinue
   vercel deploy --prod --yes --scope yoda-research
   ```
   `vercel.json`：html 等一律 `no-cache`，帶 `?v=` 的 .js/.css 一年 `immutable`；`trailingSlash: true`（`/grading` 308 轉 `/grading/`，相對路徑才對）。`.vercelignore` 只在 CLI 部署時用。
   **發版重算 `?v=`（2026-12-07d 起含 `game/`）**：只 commit 幾個檔時，部署夾已經有 `?v=` 的 html 要照 commit 後的內容（`git -c core.autocrlf=false archive` 匯出，LF）重算雜湊。`game/` 底下的 html 也要算，但**只改指到 `game/` 外面的共用檔**（`kids-daily.js`、`engine.js`、`syncmerge.js`、`gametime.js`、`kids-auth.js`、`kids-coins.js`、`data/*.js`…）；遊戲自己的檔（`hw.css`、`kt.css` 的 `?v=` 是建置號，不是內容雜湊）不動。上線驗證（prodcheck，12-07d 起每版都留著）會擋：正式站任何 html（含 `game/`）指到 `game/` 外的 `?v=` 跟內容不符就失敗。
   **選用：WebKit（Safari 引擎）模擬 iPad**：`test/webkit-ipad.js`（不在 `*-browser.js` 全套裡）。一次性安裝放在 repo 外的資料夾（repo 不加 package.json）：`npm i playwright`、`npx playwright install webkit`；跑：`$env:PW_DIR="<那個資料夾>"; node test/webkit-ipad.js [網址或本機資料夾] [截圖資料夾]`。iPad 橫 1180×820／直 820×1180、touch、iPad UA；假登入、只放行同站 GET／HEAD（跨站、同站寫入一律擋，不會寫到正式同步）。段落：首頁每日清單、聽力一輪、英文閱讀一篇、數學練習一輪、家長區、遊戲島清單＝首頁（正式站另驗共用 js 的 `?v=`）、daily-need 情境。Windows 版 WebKit 沒有 `speechSynthesis`、`maxTouchPoints` 是 0，腳本補了假的（真 iPad 都有）；`WK_ONLY=prod` 或 `dn` 只跑一段。
   站內網址一律相對路徑或依 `location` 算（分享、同步連結 `#sync=`），同一份檔在舊站 `/Kids-Station/` 與新站根目錄都能跑；不要再寫死 `yoda-wcyc.github.io`（smoke 會擋）。
