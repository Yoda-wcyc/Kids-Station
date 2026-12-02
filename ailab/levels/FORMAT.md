# 機器人實驗室關卡檔格式（給第 2～10 章作者）

正本：`kids-member/docs/AI_LAB_SPEC.md` §3（規則）、§4-2（積木與 AST）、§4-3（關卡 JSON）、§4-4（字元表）、§4-5（判定）。
**關卡檔一律照規格書 §4-3 的格式寫**；這份補「實作時定案、規格書原本沒寫清楚」的地方。第 6～10 章的新積木、新判定、AI 設定看 §5～§8（2026-12-02 定案，引擎照這份做）。

```
小朋友學習站/ailab/
├ levels/ch01.json … ch10.json   ← 關卡檔放這裡（一章一檔、10 關，檔名兩位數）
├ ailab-core.js                  ← 正式引擎（規則、直譯器、判定）；Node 可以直接 require 來模擬
└ ../test/ailab.test.js          ← 會自動驗 levels/ 底下每一章（交件前先跑）
```

## 1. 驗證

```
node test/ailab.test.js          # 在 小朋友學習站\ 跑；全部過才算交件
```

自己寫模擬：

```js
const A = require('./ailab/ailab-core.js');
const r = A.playLevel(level, level.solution);   // 主地圖＋每個 variants 都跑；第 10 章 AI 關用 level.ai.solve 的設定
// r.win、r.stars、r.blocks、r.actions、r.looks、r.maps[i].err（停止代碼）、r.maps[i].miss（沒達成的判定）、r.maps[i].says（說過的話）
```

測試會檢查：`n` 依序、名稱等文字都有 zh／en、`size` 跟 `layers` 一致、字元都在字元表（或 `palette`）、方塊 id 在 `game/hero-world/data/blocks.json`、小方起點腳下實心、旗子／水晶／ghost 在地圖內（每張變化都查）、`toolbox` 第一個是 `bot_start` 而且都是認得的積木、積木解鎖關號 ≤ 這一關、`intro` 的積木是這一關第一次出現（例外：第 17 關 `bot_dig`、第 26 關 `bot_place`、第 33 關 `controls_if`、第 44 關 `controls_whileUntil` 是同一塊積木多了新選項）、正解在每張地圖都過而且 3 顆星、`by: "blocks"` 時正解積木數＝`s3`、正解只用 `toolbox` 裡的積木、空程式不過、提示 3 則。

## 2. 規則補充（已寫回規格書 §3-6、§4-5）

### 感測器（條件）

| AST | 意思 |
|---|---|
| `["blocked"]` | 擋住了＝**此刻前進會停下來**：地圖邊緣、水、牆（2 格高）、高度差太大（下面 2 格以上）都算 |
| `["cango","L"\|"R"]` | 左邊／右邊可以走＝**轉過去再前進會成功**（不會真的轉） |
| `["front",k]` | 前面是 k。k＝`empty`／`water`／`stone`／`ore`／`wood`／`wool`，或直接寫方塊 id（例 `"diamond_ore"`）。**「前面是水」也包含「前面那格是空的、正下方是水」** |
| `["below",k]` | 腳下（小方站的那格下面）是 k，種類同上 |
| `["goal"]` | 小方站在旗子那一格（x、y、z 都要一樣） |
| `["has",id]` | 背包裡至少有 1 個 id |
| `["not",c]`、`["and",a,b]`、`["or",a,b]` | 不是／而且／或者 |

種類：`empty`＝不是實心也不是水（空氣、花、火把）；`stone`＝stone、cobblestone、stone_bricks、cracked_stone_bricks、bedrock；`ore`＝id 結尾 `_ore`；`wood`＝planks、log；`wool`＝wool 開頭（任何顏色）。

### 動作

- 「把腳下換成」`["floor",id]`＝先把腳下那格挖起來放進背包，再從背包拿 id 放回去（背包沒有 id → 停 `empty`；腳下是基岩 → 停 `hard`）。所以背包裡原本就要有 id，挖起來的那個不能直接拿來用（除非剛好同一種）。
- 「挖 下面」底下再下去是空的或水 → 不准挖，停 `digdrop`（中文「挖了會掉下去」）；規格書 §3-4 原本寫在 `drop` 底下，實作分成獨立代碼。
- 挖空氣、水、花草＝什麼都不做（算 1 步、不算錯）。
- 「放」只能放進空氣、花草、水（水會被取代）；「鋪路」只能放進空氣或水。
- 撿到水晶＝背包裡多 1 個 `crystal`（第 7 章可以用 `["count","crystal"]` 數；水晶不能拿來放）。

### 判定（`check`）

| t | 寫法 | 意思 |
|---|---|---|
| `keep` | `{"t":"keep","cells":[[x,y,z],…]}` | 這些格子結束時要跟一開始一樣（被挖掉、被換掉都不行） |
| | `{"t":"keep","block":"stone"}` | 地圖上一開始的每一格 stone 結束時都還要是 stone（一個都不能動；每張變化各自算，**「不能動的方塊」一律用這個，不要借 build＋ghost**） |
| `floor` | `{"t":"floor","cells":[[x,z,id],…]}` | 看的是 **y＝0** 那層 |
| `dug` | `{"t":"dug","block":id,"n":2}` | 地圖上那種方塊比一開始少了 ≥ n 個 |
| `build` | `{"t":"build"}` | 每個 `marks.ghost` 格都是指定方塊；ghost 的方塊寫 `"*"`＝任何實心方塊都可以（例：第 68 關顏色不限） |
| 其他 | `reach`、`crystals`、`noUse`、`must` | 同規格書 |

第 6～10 章的判定（`say`、`marks`、`sorted`、`classify`、`at`、`visit`、`bag`、`secret`）看 §7。

### 變化地圖、星星

- `variants` 每一項可以只給 `layers`／`bot`／`marks` 其中幾個，沒給的沿用主地圖；`marks` 是整個物件**合併**（例：只給 `{"flag":[…]}` 就只換旗子；只給 `{"answer":7}` 就只換答案）。
- `stars.by`：`"blocks"`＝積木數；`"actions"`＝每張地圖動作步數的最大值；`"looks"`＝每張地圖「看柱子／看名字」（`["height"]`、`["scan"]`）次數的最大值（第 86 關「看了幾根」）。
- 思考上限 20,000（每執行一塊積木、每個條件判斷、每一圈重複各算 1）；動作上限 `maxActions`（預設 300）。

## 3. 積木面板（Blockly）的對應

- 積木型別名稱照規格書 §4-2（`bot_forward`、`controls_repeat`…），但全部是實驗室自己定義的積木，不是 Blockly 內建的。
- `controls_if`：一塊積木同時有「就」和「否則」兩格（「否則」那格可以空著），沒有 Blockly 的齒輪。AST 的第 4 格沒東西時寫 `null`。
- `controls_whileUntil`：下拉選「直到／當」。`controls_repeat` 次數 1～20（下拉）。
- 沒接條件的「如果」「重複直到」整塊不執行、不算積木數。
- 「放」的位置選單第 26 關起才有「前面上方」、「挖」第 17 關起才有「上面／下面」（關卡頁依關號開）。
- 方塊選單只列這一關 `bot.bag` 裡有的方塊（有水晶的關多一個「水晶」）。
- 標題列 `</>` 看程式碼：第 31 關起出現（唯讀 JavaScript，跟積木同步）。控制列 ⏭ 一步一步：第 49 關起出現。

### 鏡頭 `cam`（選填，2026-12-02）

`"cam": "top"`：一開始就接近俯視（北朝上），整張地圖照畫面長寬比放進來。**牆 2 格高的迷宮關一律加**（不然斜斜的預設角度會被牆擋住走道、擴散數字）；目前有第 40、43、50、81～84、89、90、95、96 關。孩子照樣可以拖曳旋轉、點兩下回這個角度。沒寫＝原本斜斜的角度。

### 觀念課 `concept`（選填，第 10 章）

`"concept": "ask-well"`｜`"hallucinate"`｜`"secrets"`：關卡頁標題列多一個「📖 觀念課」連結，開學習站 `ai/<值>.html`（原本的 AI 小課堂；第 92、94、99 關）。

### 常見錯誤 `mistakes`（選填，2026-12-02 收錄）

```json
"mistakes": [
  {"zh":"多走一步掉進水裡","en":"One step too many","prog": [["fwd"],["fwd"],["fwd"],["fwd"]], "err": "water"},
  {"zh":"說了固定的數字，換一張地圖就錯","en":"A fixed number fails on other maps","prog": [["rep",5,[["fwd"]]],["say",5]], "miss": "say"}
]
```

- 每一項是一個「小朋友常寫錯的程式」：`prog`（必填，AST；寫 `ast` 也認）、`zh`／`en`（說明：錯在哪、會怎樣）、`err`（選填：至少一張地圖停在這個停止代碼）、`miss`（選填：至少一張地圖沒達成這個判定，例 `"say"`、`"keep"`、`"reach"`）。
- 測試會檢查：每一項 **一定不過關**；有寫 `err`／`miss` 的要真的是那個原因。第 10 章 AI 關的常見錯誤用一開始的設定（`ai.examples`／`ai.reward`）跑；要用 `ai.solve` 的設定跑就加 `"solve": true`。
## 4. 停止代碼（§3-4）

`edge` `water` `wall` `drop` `digdrop` `hard` `tool` `empty` `taken` `full` `safe` `steps` `far` `stop`，第 6 章起多 `math`（不能除以 0）、`index`（清單沒有第 N 個）、`list`（這不是清單）、`nopath`（找不到路過去，第 92 關「跟小方說」）（中英文在 `ailab-core.js` 的 `ERR`）。

---

# 第 6～10 章（引擎 2026-12-02 定案）

## 5. 值（「數字格」裡放的東西）

第 6 章起有些積木要接「值」：數字、文字、是／否、清單。AST 裡值的寫法：

| 寫法 | 積木 | 意思 |
|---|---|---|
| `5`、`2.5` | `math_number` | 數字（JSON 數字）。**數字、文字不算積木數**（不管是預設格還是自己拖的） |
| `"紅"` | `text` | 文字（JSON 字串，≤ 40 字）。字串寫在值的位置就是文字，不會被當成積木 |
| `["var","步數"]` | `variables_get` | 變數（也用來讀自訂指令的參數）；沒設定過的變數＝0 |
| `["+",a,b]` `["-",a,b]` `["*",a,b]` `["/",a,b]` | `math_arithmetic` | 加減乘除；除以 0 停 `math` |
| `["cmp",op,a,b]` | `logic_compare` | op＝`"="` `"!="` `"<"` `">"` `"<="` `">="`；回是／否。數字照大小比、文字照字比（不分大小寫、前後空白不算）、清單逐項比 |
| `["count",id]` | `bot_bag_count` | 背包裡 id 有幾個（水晶寫 `"crystal"`） |
| `["pos","x"\|"z"]` | `bot_pos` | 小方現在的 x／z |
| `["rand",a,b]` | `math_random_int` | a～b 的整數（含 a、b）。**固定亂數種子**：同一關同一張地圖每次跑結果一樣（測試才穩） |
| `["callr",名字,[引數…]]` | `procedures_callreturn` | 呼叫「會回答的指令」，拿它的答案 |
| `["list",a,b,…]` | `lists_create_with` | 做一個清單（0～10 項） |
| `["item",L,n]` | `lists_getIndex` | 清單 L 的第 n 個（**從 1 數起**）；沒有第 n 個停 `index` |
| `["len",L]` | `lists_length` | 清單有幾個 |
| `["find",L,x]` | `lists_indexOf` | x 在清單第幾個（從 1 數；沒有＝0） |
| `["sort",L,"asc"\|"desc"]` | `lists_sort` | 排好的**新**清單（由小到大／由大到小；原本的清單不變） |
| `["scan"]` | `bot_scan` | 前面那格的方塊 id（空的＝`""`）。「說」的時候顯示中文名 |
| `["height"]` | `bot_height` | 前面那根柱子有幾格高（§6 柱子） |
| `["marked","F"\|"H"]` | `bot_marked` | 前面／這裡有記號（是／否） |
| `["clf"]`、`["conf"]` | `ai_classify`、`ai_confidence` | 小方猜前面是哪一類、有多確定（§8-1） |
| `["dist","F"\|"H"]` | `ai_dist` | 前面／這裡離旗子幾步（§8-3） |
| 所有 §2 的條件 | | 也是值（是／否） |

- 「如果」「重複直到／當」的條件格可以放任何值：是＝成立；數字不是 0、文字不是空的、清單不是空的也算成立。
- 「重複 N 次」要放值（變數、參數）時用 **`controls_repeat_ext`**（有數字格的重複），AST 一樣是 `["rep", 值, […]]`；次數超過 999 當 999。**toolbox 有 `controls_repeat_ext` 就等於也可以用 `controls_repeat`**（測試、面板都這樣算）。

## 6. 新的動作／指令積木（AST）

| 解鎖 | 積木 id | AST | 說明 |
|---|---|---|---|
| 51 | `procedures_defnoreturn` | `["def",名字,[參數…],[…]]` | 自訂指令。**放在程式最外層**（跟「開始」底下的積木並排寫在同一個陣列裡，位置不限，執行時會先登記起來、跳過不執行）。名字 ≤ 8 字、參數 ≤ 3 個、參數名 ≤ 6 字（中文、英文、數字、底線） |
| 51 | `procedures_callnoreturn` | `["call",名字,[引數…]]` | 呼叫自訂指令。參數在指令裡用 `["var",參數名]` 讀（只在這個指令裡有效） |
| 54 | `controls_repeat_ext` | `["rep",值,[…]]` | 見 §5 |
| 58 | `procedures_defreturn` | `["defr",名字,[參數…],[…],答案]` | 會回答的指令：做完 `[…]` 後回答「答案」（值，可寫 `null`） |
| 58 | `procedures_ifreturn` | `["ret",值]` | 「回答 值」＝馬上結束這個指令並回答（通常放在「如果」裡）；放在 `def` 裡＝提早結束（值寫 `null`） |
| 58 | `procedures_callreturn` | `["callr",名字,[引數…]]` | （值）見 §5 |
| 61 | `variables_set` | `["set",變數,值]` | 變數名 ≤ 6 字；變數是全部共用的（參數除外） |
| 61 | `bot_say` | `["say",值]` | 小方頭上冒泡泡。**不算動作步數**；判定 `say` 看它 |
| 61 | `math_change` | `["chg",變數,值]` | 把變數加上值（變數不是數字時當 0） |
| 66 | `controls_for` | `["for",變數,從,到,間隔,[…]]` | 從「從」數到「到」（兩頭都算）；從 > 到 時倒著數；間隔取絕對值、0 當 1 |
| 73 | `controls_forEach` | `["each",變數,清單,[…]]` | 清單裡每一個輪流放進變數 |
| 74 | `lists_setIndex` | `["push",清單,值]` | 加到清單最後；清單通常寫 `["var","名字"]`（同一個清單會被改到）；不是清單停 `list` |
| 71 | `bot_floor_ext` | `["floor",值]` | 「把腳下換成（值）」：值可以是方塊 id、中文名（`"紅羊毛"`）或顏色字（`"紅"` `"黃"` `"藍"` `"綠"` `"橙"` `"紫"` `"粉紅"` `"青"` `"白"`＝羊毛、`"黑"`＝黑地磚；英文 red…也可以），例：`["floor",["item",["var","顏色"],1]]`。認不得停 `empty`。toolbox 有 `bot_floor_ext` 就等於也可以用 `bot_floor` |
| 83 | `bot_mark` | `["mark"]` | 在這一格做記號（畫面上的小紙片，不是方塊）。**算 1 步** |
| 87 | `bot_swap` | `["swap"]` | 交換「前面那根柱子」和「它右邊那根柱子」（右＝小方的右手邊）。**算 1 步** |

其他第 6～10 章用到的值積木（`math_number`、`variables_get`、`logic_compare`、`math_arithmetic`、`bot_bag_count`、`bot_pos`、`math_random_int`、`text`、`lists_*`、`bot_scan`、`bot_height`、`bot_marked`）見 §5；AI 積木見 §8。

**積木數**：每個 AST 節點 1 塊（`def`／`defr` 本身 1 塊＋裡面的；`call` 1 塊＋引數裡的積木；`["list",…]` 1 塊＋每一項裡的積木）；數字、文字不算；參數名、變數名不算。

**柱子**（`height`、`swap`、`sorted`）：小方面前那一格 (x, y, z)（y＝小方站的高度）往上數，連續幾格實心＝柱子高度（前面是空的＝0）。`swap` 把兩根柱子從 y 到地圖頂的每一格互換。地圖上的柱子要立在跟小方腳下同一層的地板上。

**範例：第 54 關「前進 N 步」**

```json
"toolbox": ["bot_start","bot_forward","bot_turn_left","bot_turn_right","procedures_defnoreturn","procedures_callnoreturn","controls_repeat_ext","variables_get"],
"solution": [
  ["def","走",["N"],[["rep",["var","N"],[["fwd"]]]]],
  ["call","走",[3]], ["turn","R"], ["call","走",[2]], ["turn","L"], ["call","走",[4]]
]
```
積木數＝def 1＋rep 1＋var 1＋fwd 1＋call×3＋turn×2＝9（數字 3、2、4 不算）。

**範例：第 58 關「是礦嗎」**

```json
"solution": [
  ["defr","是礦嗎",[],[],["front","ore"]],
  ["rep",8,[["if",["callr","是礦嗎",[]],[["dig","F"]],null],["fwd"]]]
]
```

**範例：第 61 關「說出步數」**（答案寫在 `marks.answer`，每張變化各自給）

```json
"marks": {"flag":[6,1,1],"answer":5},
"variants": [{"layers":[…],"marks":{"flag":[8,1,1],"answer":7}}],
"check": [{"t":"say"}],
"solution": [["set","步數",0],["until",["goal"],[["fwd"],["chg","步數",1]]],["say",["var","步數"]]]
```

## 7. 新判定（`check`）

| t | 寫法 | 意思 |
|---|---|---|
| `say` | `{"t":"say"}` | **最後一次**「說」的值＝這張地圖的 `marks.answer` |
| | `{"t":"say","seq":true}` | **每一次**說的值依序排成清單＝`marks.answer`（答案寫成陣列） |
| | 答案寫法 | 數字（`5` 跟 `"5"` 一樣）、文字（不分大小寫）、方塊 id（說中文名、英文名也算對）、清單 `[3,2,4]`（逐項比）、`{"any":["紅","紅色","red"]}`（任一個都對） |
| `marks` | `{"t":"marks"}` | 小方**站過的每一格**（含起點、不含最後停下來那格）都有記號 |
| | `{"t":"marks","cells":[[x,y,z],…]}` | 改成指定的格子都要有記號 |
| `sorted` | `{"t":"sorted","cells":[[x,z],…]}` | 依序列出的柱子（從 y＝`"y"`，預設 1 往上數）高度由矮到高（`"dir":"desc"`＝由高到矮），而且**高度的組合跟一開始一樣**（不能挖平；加 `"same":false` 就不檢查這條，例：長條圖蓋新的） |
| `classify` | `{"t":"classify","n":8}` | 小方「猜」過的格子裡，猜對的 ≥ n 格（每格算最後一次猜的；對不對照 `ai.truth`，§8-1） |
| `at` | `{"t":"at","cells":[[x,y,z],…]}` | 結束時站在其中一格（地圖上不畫旗子；例：第 67 關 x＝7、第 85 關停在對的柱子前）。可加 `"dir":"N"` 要求面向 |
| `visit` | `{"t":"visit","cells":[[x,y,z],…]}` | 途中每一格都站過（例：第 76 關先到旗子再回起點＝`visit` 旗子格＋`at` 起點） |
| `bag` | `{"t":"bag","id":"planks","n":0}` | 結束時背包裡 id 剛好 n 個（第 65 關木板剛好用完） |
| `secret` | `{"t":"secret","words":["王小明","星星國小"]}` | 程式裡所有文字都不含這些字（第 98 關；工作區一開始的程式用 `start` 給） |

**範例：第 83 關麵包屑**：`"check":[{"t":"reach"},{"t":"marks"}]`，正解每走一格先 `["mark"]`。

**範例：第 87 關泡泡排序**（4 根柱子在 z＝0 的 x＝1～4，小方在 (1,1,1) 面向北，右手邊＝東）

```json
"check": [{"t":"sorted","cells":[[1,0],[2,0],[3,0],[4,0]]}],
"solution": [["rep",3,[
  ["set","a",["height"]], ["turn","R"],["fwd"],["turn","L"], ["set","b",["height"]], ["turn","L"],["fwd"],["turn","R"],
  ["if",["cmp",">",["var","a"],["var","b"]],[["swap"]],null],
  ["turn","R"],["fwd"],["turn","L"]
]]]
```
（這是走一趟；要全部排好要再包一層重複。）

## 8. AI 積木與 `ai` 設定（第 10 章）

**第 10 章關卡順序（開發方定案，取代規格書 §5 的第 10 章表）與積木解鎖關號：**

| 關 | 名稱 | 新積木（toolbox id／AST） | 主要判定 |
|---|---|---|---|
| 91 | 小方會「猜」嗎？ | —（用現有積木） | 任選 |
| 92 | 把話說清楚 | `ai_tell`／`["tell",…]`（§8-4） | `dug`／`build`／`at` 等＋`s3: 1` |
| 93 | 看例子學分類Ⅰ | `ai_classify`／`["clf"]`（§8-1） | `classify` |
| 94 | 看例子學分類Ⅱ（ruby_ore 讓小方學偏） | `ai_confidence`／`["conf"]` | `classify` |
| 95 | 一圈一圈找路 | `ai_flood`／`["flood"]`、`ai_dist`／`["dist",…]`（§8-3） | `reach`＋`stars.by:"actions"` |
| 96 | 誰找得比較快 | — | `reach`＋`stars.by:"actions"` |
| 97 | 試錯學習Ⅰ | `ai_practice`／`["learn",n]`、`ai_best_move`／`["best"]`（§8-2） | `reach` |
| 98 | 獎勵給錯了 | — | `reach`＋`maxActions` |
| 99 | 秘密不能說（句子卡） | — | `secret`＋其他 |
| 100 | 小方畢業考 | — | 綜合 |

**正式名稱（作者稿裡的代號照這張改）**：分類＝`["clf"]`（積木 `ai_classify`）、有多確定＝`["conf"]`（`ai_confidence`）、擴散＝`["flood"]`（`ai_flood`）、離旗子幾步＝`["dist","H"|"F"]`（`ai_dist`）、練習＝`["learn",n]`（`ai_practice`）、照學到的走＝`["best"]`（`ai_best_move`）、說一句話＝`["tell",做什麼,東西,地點,幾個]`（`ai_tell`）；判定分類＝`{"t":"classify","n":…}`。`secret` 判定檢查程式裡**所有文字**（`text` 值、`say` 的內容、`tell` 的每一格）。

關卡多一個 `ai` 物件（只有第 10 章的 AI 關要寫）：

```jsonc
"ai": {
  "classes": ["礦", "不是礦"],                    // 8-1 分類的類別（顯示在籃子上）
  "pool": ["coal_ore","iron_ore","stone","dirt","wool_red","ruby_ore"],   // 8-1 例子盒：小朋友可以拖進籃子的方塊
  "examples": [["ruby_ore","礦"],["stone","不是礦"]],   // 8-1 一開始籃子裡的例子（可以是空的 []）
  "truth": {"coal_ore":"礦","iron_ore":"礦","stone":"不是礦","wool_red":"不是礦"},   // 8-1 classify 判定的正確答案（方塊 id → 類別）
  "reward": {"flag":10,"water":-5,"crystal":1,"step":0,"wall":-1},   // 8-2 一開始的獎勵
  "editReward": ["crystal","step"],               // 8-2 畫面上可以改的獎勵（沒寫＝不能改）
  "bonus": [[2,1,3]],                             // 8-2 會一直冒出來的小水晶（只在練習時給 crystal 獎勵）
  "spots": [{"id":"L","name":{"zh":"左邊那堆","en":"left pile"},"cells":[[1,1,0],[1,2,0]]}],   // 8-4 地點
  "guess": {"act":"go","what":"stone","where":"L","n":1},   // 8-4 話沒說清楚時小方怎麼猜
  "solve": {"examples": [["coal_ore","礦"],["wool_red","不是礦"]], "reward": {"crystal":0,"step":-1}}   // 測試正解時用的設定（＝小朋友要自己做到的）
}
```

`playLevel(lv, ast, opt)`：`opt.examples`、`opt.reward` 是小朋友在畫面上給的；沒給就用 `ai.examples`／`ai.reward`。**測試跑正解時用 `ai.solve` 蓋上去**（`solve.reward` 只蓋寫到的欄位）。空程式、或用 `ai.examples`／`ai.reward`（一開始的設定）跑正解時，**有寫 `solve` 的關要不過**（不然這關不用改設定就過了）——測試會檢查。

### 8-1 看例子學分類（第 93、94 關）

| 積木 | AST | 說明 |
|---|---|---|
| `ai_classify` | `["clf"]` | （值）小方猜前面那格是哪一類：找籃子裡**最像的例子**（最近鄰），回那個例子的類別；沒有例子＝`""`。每猜一次就記下「這格猜了什麼」給 `classify` 判定 |
| `ai_confidence` | `["conf"]` | （值）有多確定 0～100：最像的例子跟「別類裡最像的例子」差多少（一樣像＝50；只有一類有例子＝100） |

- 「像不像」看特徵（從 blocks.json 算好放在 `ailab-core.js` 的 `FEAT`）：**看起來的顏色**（r、g、b；礦＝底色三成＋礦斑顏色七成）最重要，硬度、有沒有礦斑權重很小。所以例子全是紅色的（例 ruby_ore）時候，紅羊毛會被當成礦（第 94 關的重點）。
- 畫面：3D 上方一排「例子盒」，點方塊放進籃子 A → 籃子 B → 拿出來。
- 正解寫法：`["rep",10,[["if",["cmp","=",["clf"],"礦"],[["dig","F"]],null],["fwd"]]]`；`check` 用 `classify`（猜對幾個）或 `dug`＋`keep`。

### 8-2 試錯學習（第 97、98 關）

| 積木 | AST | 說明 |
|---|---|---|
| `ai_practice` | `["learn",n]` | 讓小方自己練習 n 回（1～100）。**不算動作步數**。地圖上每格顯示「從這格出發大概拿幾分」，練越多數字越清楚 |
| `ai_best_move` | `["best"]` | 照學到的走一步（往分數最高的方向轉過去＋前進，**算 1 步**）。走進水裡一樣會停 |

- 練習的規則（表格式 Q-learning，固定亂數種子）：從小方現在的位置出發，每回最多 40 步，往東南西北走；走到旗子＋`flag`、走進水 `water`（這回結束）、撞牆／邊邊 `wall`（留在原地）、每走一步 `step`、走到 `bonus` 格 `crystal`（水晶馬上又冒出來）。學習率 0.5、折扣 0.95、20% 亂走。
- 練習只在腦子裡跑，地圖不會改；`best` 才是真的走。
- 第 98 關：一開始 `crystal: 1, step: 0` → 小方學會在水晶旁邊繞圈圈，15 步走不到旗子（`maxActions: 15` 或 `stars.by: "actions"`）；改成 `crystal: 0`（或 `step: -1`）就會直接去旗子。`solve.reward` 寫改好的。

### 8-3 一圈一圈擴散（第 95、96 關；尋路可視化）

| 積木 | AST | 說明 |
|---|---|---|
| `ai_flood` | `["flood"]` | 從旗子開始一圈一圈算「走到旗子要幾步」（廣度優先搜尋），畫面上一圈一圈亮出數字。**不算動作步數** |
| `ai_dist` | `["dist","H"\|"F"]` | （值）這裡／前面離旗子幾步。前面走不過去、到不了、或還沒 `flood` ＝ 999 |

- 正解例：`[["flood"],["until",["goal"],[["while",["not",["cmp","<",["dist","F"],["dist","H"]]],[["turn","R"]]],["fwd"]]]]`：轉到「前面比這裡近」再前進。用 `stars.by: "actions"` 量是不是最短（轉彎也算步數）。

### 8-4 把話說清楚（第 92、99 關）

| 積木 | AST | 說明 |
|---|---|---|
| `ai_tell` | `["tell",做什麼,什麼東西,在哪裡,幾個]` | 跟小方說一句話。做什麼＝`"dig"`（挖）／`"place"`（放）／`"go"`（走到）；什麼東西＝方塊 id；在哪裡＝`ai.spots` 的 id；幾個＝1～9。**任一格寫 `"?"`＝說得不清楚（畫面顯示「那個」「那邊」「做一下」「一些」）→ 小方照 `ai.guess` 亂猜**（`guess` 沒寫的格子：做什麼＝go、東西＝那個地點的第一種方塊、地點＝第一個、幾個＝1） |

- 小方只照字面做：自己找最短的路走過去（每一步轉向、前進、挖、放都是真的動作，會算步數）；「挖 鐵礦 在 左邊 2 個」＝在左邊那堆的格子裡（照 `cells` 列的順序）找 2 格鐵礦，走到旁邊、面向它、挖。找不到路停 `nopath`；那堆裡不夠 n 個就做到沒有為止。
- 「放」＝在那堆裡找空的格子放；「走到」＝走到那堆第一格。
- 星星：`stars.by: "blocks"`、`s3: 1`（一句話就說清楚）。

### 8-5 其他 AI 關

- 第 91 關（小方會「猜」嗎？）：用現有積木（感測、變數、`say`）設計。
- 第 96 關（誰找得比較快）：同一張迷宮比「右手扶牆」和「flood＋dist」的步數；`stars.by: "actions"`。
- 第 99 關（秘密不能說）：`start` 給一段含假名字、假學校的程式（`say` 的文字或 `tell` 句子卡），`check`：`secret`＋`reach`（刪錯了程式就跑不到）。
- 地圖可用 `palette` 加 `leaves`、`ruby_ore`（紅晶礦）等 blocks.json 裡有的方塊。
- 「看程式碼」的 JS：`ai.classify()`、`ai.confidence()`、`ai.practise(n)`、`ai.bestMove()`、`ai.flood()`、`ai.dist('here')`、`ai.tell('dig','iron_ore','L',2)`。

## 9. 交件前自己檢查

1. `node test/ailab.test.js` 全過（引擎 2026-12-02 已做完第 6～10 章全部積木與判定）；`node test/ailab-browser.js` 會在真的頁面、真的 Blockly 把每關正解再跑一次。
2. 每關正解在主地圖和每個變化都 3 星；`s3`＝正解積木數；`s2`＝`s3`＋3（第 4～8 章）／＋4（第 9～10 章）。
3. 每張變化的答案（`marks.answer`）、旗子、`at` 格子都對；用 `rand` 的關，答案不能靠亂數。
4. 第 10 章有 `ai.solve` 的關：用一開始的設定跑正解要不過。
