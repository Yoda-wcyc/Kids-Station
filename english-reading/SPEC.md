# 英文閱讀測驗 200 篇：規格（SPEC）

> 給整合人和家長看。寫題的作者只要看 `CONTRACT.md`。
> 第一階段（2026-11-24）：規格、契約、檢查工具、頁面與引擎、10 篇樣本、測試。
> 第二階段（2026-11-24 整合）：200 篇到齊；接上每日清單「英文閱讀 1 篇」（dd 代碼 b）、進度 p 跨裝置（pg 'R'）、學習幣 english:reading（見 §5）。
> 第三階段（2026-12-03，EN-R）：加「國一 j 級」60 篇的引擎、檢查規則、樣本 1 篇（j000）、作者守則（§8）。規格來源 kids-member `docs/G7_ENGLISH_SPEC.md` §8-2。

## 1. 給誰、做什麼

- 學習者：國小五年級，iPad 主畫面 PWA（直放為主）。
- 一次讀一篇英文短文，答 3～4 題四選一。答完一題馬上看對錯、中文解說，文章裡用綠色標出答案在哪一句。
- **難度由易到難自動排，最高到國中程度（CEFR A2）。孩子的畫面上沒有等級選單。**

## 2. 三級

| 級 | id | 篇數 | CEFR | 字數 | 題數 | 每句最多 | 用字 |
|---|---|---|---|---|---|---|---|
| 易 | `e001`～`e080` | 80 | A1 | 40～70 | 3 | 12 字 | 站上 lv1～lv2 的字＋基本功能詞 |
| 中 | `m001`～`m070` | 70 | A1+ | 60～100 | 3～4 | 15 字 | 再加 lv3 |
| 難 | `h001`～`h050` | 50 | A2 | 90～140 | 4 | 20 字 | 再加教育部 2000 字＋CEFR-J A1～A2 |

- 字表外的字每篇最多 3 個，都要附中文註解（畫面上加點點底線，文章下方列「📌 生字」）。
- 難的字表到 A2 為止：站上 lv4 裡 CEFR-J B1 以上的字（例如 experiment）算表外字。`check.js` 會擋。
- 國一 j 級（`j000`～`j060`、`lv: 4`）不在上面的自動順序裡，另外一個書架，規則見 §8。

## 3. 畫面

```
english-reading/index.html
├─ 首頁（沒有參數）：目前檢視是國一（J1）→ 換成「國一書架」（§8-1）
│    下一篇大卡（標題、中文標題、易/中/難小標籤、字數、題數、▶ 開始讀）
│    已完成 x / 200 篇（進度條）、✅ 今天已經讀完 n 篇
│    🩹 錯題重練（n 題）        ← 有錯題才出現
│    📚 讀過的文章（收合）：✓1 ／ ✓2 🔒（變灰）
├─ ?a=<篇id>  閱讀＋作答
│    ┌ 文章（position:sticky，iPad 直放最多 46% 畫面高，裡面自己捲；🔼 收起文章／🔽 打開）
│    │   🔊 全文朗讀（念到哪句標黃）、點任何一句＝只念那一句、對話兩個人不同聲音
│    └ 題目一題一題：第 1 / 3 題・題型・🔊 念題目 → 四個選項（順序打亂）
│        答完：答對了／再看一次＋正確答案＋中文解說＋📍 答案在這句「…」，文章那句變綠並捲到看得到
│    結果：答對 ≥ 60%（3 題對 2、4 題對 3）＝完成 → 下一篇 ▶；沒過 → 🔁 再做一次
├─ ?mistakes=1  錯題重練（最多 30 題，每題可展開原文，連對 3 次畢業）
└─ ?a=<篇id>&preview=1  作者預覽（不管順序、不管鎖）
```

- 寬螢幕（≥ 1000px，iPad 橫放、電腦）：文章、題目左右兩欄。
- 375 寬手機不會左右捲（瀏覽器測試有檢查）。
- 入口：英文頁 `#en` 的「📰 英文閱讀測驗」方塊（`app.js`）、學習島英文港口的清單（`subjects.js` `ACTS.english`，卡片小字顯示已完成幾篇）。整頁開，不用 iframe。
- 文章免登入可讀、可朗讀；按「開始作答」才要登入＋練習額度（`KidsAuth.requireLogin`、`startActivity('english')`，同英檢）。

## 4. 規則

| 項目 | 規則 | 程式 |
|---|---|---|
| 順序 | 級別 → 字數 → id。下一篇＝第一篇還沒完成的 | `reading-core.js` `order`、`next` |
| 完成一篇 | 全部答完、答對 ≥ 60% | `grade` |
| 不准跳 | 還沒輪到的篇（比下一篇後面、沒完成）打開會看到「照順序來」 | `canOpen` → `ahead` |
| 做滿 2 次鎖 | 同一篇完成 2 次 → 🔒，打開只給「去挑戰下一篇」 | `LOCK = 2`、`locked` |
| 不重複計算 | 「今天讀了幾篇」只算第一次完成；做過、答對過的篇再做不算 | `finish` 回傳 `fresh` |
| 學過 2 次不算（每題） | 這一題答對過 2 次以上，`KidsDaily.rec` 的 prev ≥ 2 → 記代碼 r、不算英文題數 | `bumpOk` |
| 錯題 | 答錯進錯題庫；在錯題庫裡連對 3 次畢業 | `kids-mistakes.js` |

## 5. 接上的全站機制

| 機制 | 怎麼接 | 備註 |
|---|---|---|
| 學習幣 | 每題 `KidsCoins.answer(ok, 'english')`；一篇做完一輪送 `practice_round` `english:reading`（correct／total＝這篇 3～4 題） | 給幣門檻（最少題數、答對比例）只寫在 kids-member `docs/COINS_CONTRACT.md` practice_round |
| 每日統計 | 每題 `KidsDaily.rec('english', ok, null, prev)` | 算英文總數，不算單字／句型／片語子目標 |
| 每日清單「英文閱讀 1 篇」 | 第一次完成一篇呼叫 `KidsDaily.finish('er', true)` → dd 代碼 `b` | 目標固定 1 篇（不進 dg）、2026-11-24 起；不算英文 30 題。首頁小助理、學習島（英文港口插旗）、家長頁都列 |
| 錯題庫 | `KidsMistakes.record('gept', 'er:<篇id>:<題id>', ok, {u:'r', s:題目前 60 字})` | 用英檢那一本：已在同步範圍；英檢頁只看 `u` 是 e/i/a/u 的，看不到 `r` |
| 完成標示 | 首頁 ✓1／✓2 🔒、卡片小字「已完成 n 篇」、今天讀完 n 篇 | 樣式比照 kids-lock 的 ✓1／✓2 🔒，但不進 `done.n`（見 §6） |
| 朗讀 | `gept/gept-tts.js`（en-US、iPad 挑 Samantha 等聲音、男女聲） | 測試用 `window.__GEPT_FAST` 讓它立刻念完 |
| 禁止複製 | `<head>` 載 `../nocopy.js` | smoke 會檢查 |

## 6. 紀錄存在哪裡、同步要怎麼接（重點）

### 6.1 現在

```
本機 kids_en_reading
  p:  照順序完成到第幾篇            ← 跟著同步（pg v 群組 'R' 一格，約 5 B；見 6.3）
  a:  { e001: { t:做了幾輪, n:完成幾次, best:最佳%, at:最近一次, done:第一次完成時間 }, … }   ← 只在本機
  ok: { 'e001:q1': 0～2 }          ← 每題答對過幾次，給「學過 2 次不算」，只在本機
已同步的地方（沿用）
  kids_daily（dd）  每題記 e；第一次完成一篇記 b（見 6.2）
  kids_mistakes.gept  錯題 er:<篇>:<題>（p.u='r'）
```

**為什麼不放 `kids_done`**：`syncmerge.js` 的 `normDone` 只認得列好的區段（tb、mm、zh…），新加 `kids_done.er` 會在同步時被丟掉、還可能被合併結果蓋掉本機的；就算改 syncmerge 去收，200 篇 × 每篇一個時間（約 22 B）＝ 約 4.4 KB，遠超過剩下的 700～749 B。`test/english-reading.test.js` 有一條斷言證明 `normDone({er})` 會丟掉。

### 6.2 每日清單從 dd 數「今天完成幾篇」（同步 0 B）

```
english-reading/reading.js                 kids-daily.js
  第一次完成一篇 ──► KidsDaily.finish('er', true)
                         FIN = { comic:'v', geo:'w', er:'b' }
                         → dd 今天這台多一格「b1」（第二篇 b2…）
                     清單：row('b', …, '英文閱讀', c('b'), 目標 1, '篇')，連結 english-reading/index.html
```

- **代碼 `b`**（book）。dd 已經用掉 e m c s n h g a o x d j p u f v w r，還沒用的：b i k l q t y z。`syncmerge.js` 的 dd 收任何一個小寫字母，不用改 syncmerge（測試已驗證 `ddAdd(…, 'b')` 收得進、加得起來）。
- **同步多用多少**：
  - 最壞情況：**+0 B**。smoke 的最壞情況把 dd 直接算成上限 `DD_MAX`（3,750 B），dd 本身超過就從最舊的一天丟。多一個代碼只會讓 dd 少留幾天，整份文件最壞值不變。
  - 平常：每台每天約 +2～3 B（`b1`），只是 dd 在 3,750 B 裡留的天數略少（五項天天做滿時本來留約 69 天，每天多 2～3 B，大約少 3 天）。
  - 錯題：放在英檢那一本，跟英檢共用「未畢業最多 100 題＋墓碑 300 筆」的上限，不新增上限。p 只有 `{u, s}`，比英檢的 `{u, pt, s}` 還小。
  - 進度 `kids_en_reading`：只同步 p，約 5 B（見 6.3）；每篇次數、每題 ok 不同步。
- 「學過 2 次不算」：`finish('er', fresh)` 的 fresh 已經是「第一次完成」，做過的篇不會再記。
- 目標要不要讓家長改：固定 1 篇（不加 dg 欄位，0 B）。要改的話 dg 多第 12 欄，3 筆約 +6 B，仍在 `DG_MAX_BYTES` 160 B 內（現在最長 133 B）。

### 6.3 這樣做的限制（shortcut）

- **進度（2026-11-24 已做）**：不准跳篇 → 完成的篇一定是順序的前幾篇，所以只同步一個整數 `kids_en_reading.p`＝照順序完成到第幾篇：`syncmerge.js` pg 的 v 群組 `R`（一格，合併取大），文件裡 `,R=5k` 約 5 B（不用 40 B 的位元圖）。
  `sync.js` PG_KEYS `er: 'kids_en_reading'`；別台來的 p 在閱讀頁打開時（`EnReading.syncIn`）補成前 p 篇「完成 1 次」（done＝1 不算今天）。舊版裝置的 normV 照收、合併不丟、pgApply 不認得就跳過，不會出錯。
  限制：改文章字數會讓順序換位，p 照新順序補（上線後改字數前先確認不會跨篇換位）。
- **鎖只在這台**：`kids-lock.js` 的 `done.n` 一篇一格，200 篇約 200 B，現在放不下，所以鎖、✓1／✓2 只看本機。
- **課程地圖、單元完成（completion.js）、小助理的閱讀進度還沒接**：它們讀的是已同步的紀錄；閱讀只同步 p（每篇次數、鎖在本機），要接得先決定兩台怎麼一致。

## 7. 檔案

```
english-reading/
├─ index.html        頁面（載入順序：auth → coins → mistakes → syncmerge → daily → syncauto → sync → quizkit → gept-tts → core → data → reading.js）
├─ reading-core.js   純函式（Node 也能 require）
├─ reading.js        畫面
├─ reading.css
├─ check.js          檢查工具（node english-reading/check.js；國一 node english-reading/check.js j1 j2 j3）
├─ SPEC.md  CONTRACT.md
└─ data/
   ├─ s0.js          樣本 10 篇（易 4、中 3、難 3）
   ├─ a1.js～a5.js   五位作者各 38 篇
   ├─ j0.js          國一樣本 1 篇（j000）
   └─ j1.js～j3.js   國一三位作者各 20 篇（還沒交＝頁面顯示即將推出，check 不算錯）
test/english-reading.test.js         node：檢查工具、判分、順序、紀錄、錯題、同步相容
test/english-reading-browser.js      headless Chrome：ER_SHOTS=<截圖資料夾>
```

## 8. 國一 j 級（2026-12-03）

### 8-1 頁面與紀錄

| 項目 | 規則 | 程式 |
|---|---|---|
| 誰看得到 | 目前檢視是 J1（`KidsGrades.view()`；`../grades.js` 還沒有時讀 `ke_settings.gview`）→ 首頁換成國一書架、只列 j 級；其他年級的首頁看不到 j 級 | `reading.js` `jView`、`jHome` |
| 書架 | 七上（j000～j030）、七下（j031～j060）兩組全部列出，每篇可以直接點（**不鎖順序**）；「下一篇」＝本機第一篇沒完成的（照 id） | `jArts`、`jNext`、`canOpen`（j 不回 ahead） |
| 鎖 | 做滿 2 次 🔒，只看本機（同 e／m／h） | `locked` |
| 進度同步 | **不同步**：`kids_en_reading.a` 本來就只在本機；`p`（pg 'R'）只算 e／m／h，完成 j 不會動 p | `seq`（next／upTo／syncIn 只看 e／m／h） |
| 還沒交的檔 | `data/j1～j3.js` 不存在＝script 404、頁面照常；不到 60 篇顯示「陸續上架中」，一篇都沒有顯示「國一閱讀即將推出」 | `jHome` |
| 其他 | 每日清單 `finish('er', fresh)`（代碼 b）、錯題 `er:j001:q1`（gept 本子 u＝r）、學習幣 `english:reading`、每題 `rec('english', …)`，都跟 e／m／h 一樣 | |

- 不新增 localStorage key、不新增同步欄位（KEYS.md 不用改）。

### 8-2 j 級作者守則（給國一作者 1～3）

> 先看 `CONTRACT.md`（格式、題型、選項、解說、ev 的寫法都一樣），再看這一節（**跟國小版不一樣的地方**），照 `data/j0.js` 的樣本寫。
> 交稿：`node english-reading/check.js j<你的號碼>` 顯示「✓ 全部通過」；`⚠` 是提醒（例如「可能用了過去式」），自己看一下。

**分工**

| 作者 | 檔案 | 篇號 | 學期 |
|---|---|---|---|
| 國一作者 1 | `data/j1.js` | j001～j020 | 七上 |
| 國一作者 2 | `data/j2.js` | j021～j040 | 七上 j021～j030、七下 j031～j040 |
| 國一作者 3 | `data/j3.js` | j041～j060 | 七下（j046 起可以用過去式） |

檔案開頭照抄 `j0.js` 的寫法：`window.DATA_ER = (window.DATA_ER || []).concat([ … ]);`，UTF-8 無 BOM，開頭註解寫作者、日期。每篇 `lv: 4`、id `j` ＋三位數。

**每篇的規則（check.js 會擋）**

| 項目 | 七上 j001～j030 | 七下 j031～j060 |
|---|---|---|
| 字數（只算 body） | 100～160 | 140～220 |
| 每句最多 | 22 字 | 22 字 |
| 文法 | 七上教過的：be 動詞、單複數、this／these、Where＋介系詞、祈使句、Let's、can、現在進行式、There is／are；一般動詞現在式 I／you／we／they 可以少量用（國小學過），第三人稱 -s 盡量留到七下。**不准過去式**（was、were、did、went…，題目和選項也算） | 再加現在簡單式、三單、頻率副詞、日期、How much／many。**j031～j045 仍不准過去式**；j046 起可以用 was／were、規則與不規則過去式 |
| 題數 | 4～5 題 | 4～5 題 |

- **用字以教育部 2000 字為準**（＋CEFR-J A1～A2＋代名詞、介系詞、數字這些功能詞）；不看站上的 lv。B1 以上算表外。
- 表外字每篇 **≤ 4 個**，都要寫進 `gloss`（國小版是 3 個）。題目、選項不能用表外字。
- 每篇：至少 1 題 `detail`、同一種題型最多 2 題、一定要有 `main` 或 `infer`。
- 文體 `genre`：國小的 8 種，再加 **`table`**（菜單、價目表、課表）和 **`ad`**（廣告、招生）。email 用 `letter`。
- 主題 `topic`：國中生活優先，可以用 `exam`（段考讀書）、`routine`（作息補習）、`phone`（手機網路）、`trip`（校外教學）、`chores`（家庭責任）、`env`（環保），也可以用國小那 20 個（`club`、`sport`、`science`、`taiwan`…）。

**你的 20 篇合起來（check.js 會算）**

- 題型配比：主旨 15～25%、細節 30～40%、**推論 20～30%**、字義 10～15%、指代 5～15%（推論比國小多）。大約 90 題 → 主旨 18、細節 32、推論 22、字義 11、指代 7。
- **圖表類文體 ≥ 1/4**（notice、schedule、table、letter、ad 合計至少 5 篇）：會考常考看表格、告示、廣告找資訊。表格用 `{ table: [...] }`，答案依據 `ev` 可以抄表格的一格（只要那一格只出現在一列）。
- 交稿總檢查（`--final`）另外要求：20 篇到齊、9 種文體（notice、schedule、table、letter、ad、story、info、dialogue、diary）每種至少 1 篇。
- 會考風格的題目說法可以用：What is the notice mainly about?、What can we learn from the ad?、Which is TRUE about…?、What does "it" mean in paragraph 2?、Why does…probably…?

**內容（跟 CONTRACT §9、§10 一樣，再強調）**

- 全部原創：不准抄或改寫康軒、翰林、南一課本、習作、評量、會考考古題、補習班講義；可以「像會考」（版面、題型、難度），內容自己寫。撞文檢查會跟全部 200＋j 篇比。
- 人名只用 `gept/vocab/names.js`；名單外的寫進 `names`（≤ 6）；不寫真人、品牌、真實小孩的個資。
- 台灣用語（捷運、便當、腳踏車）；金額 `NT$50`、時間 `7:30 a.m.`；事實保守（「大約」、「很多」）。
- 題材建議：社團招生、段考讀書計畫、補習與睡眠、手機使用約定、校外教學通知、運動會、家事分工、淨灘與資源回收、台灣在地小旅行、科學小知識。樣本 j000 已用：社團博覽會告示（不要再寫一樣的）。

**自己檢查**

- [ ] `node english-reading/check.js j<號碼>` 全部通過（`--words` 可以看每篇的表外字）
- [ ] 隨便挑 3 篇用 `english-reading/index.html?a=<篇id>&preview=1` 看：表格不會太寬、綠色依據標對、解說看得懂
