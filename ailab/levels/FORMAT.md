# 機器人實驗室關卡檔格式（給第 2～10 章作者）

正本：`kids-member/docs/AI_LAB_SPEC.md` §3（規則）、§4-2（積木與 AST）、§4-3（關卡 JSON）、§4-4（字元表）、§4-5（判定）。
**關卡檔一律照規格書 §4-3 的格式寫，引擎沒有改格式**；這份只補「實作時定案、規格書原本沒寫清楚」的地方。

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
const r = A.playLevel(level, level.solution);   // 主地圖＋每個 variants 都跑
// r.win、r.stars、r.blocks、r.actions、r.maps[i].err（停止代碼）、r.maps[i].miss（沒達成的判定）
```

測試會檢查：`n` 依序、名稱等文字都有 zh／en、`size` 跟 `layers` 一致、字元都在字元表（或 `palette`）、方塊 id 在 `game/hero-world/data/blocks.json`、小方起點腳下實心、旗子／水晶／ghost 在地圖內（每張變化都查）、`toolbox` 第一個是 `bot_start` 而且都是認得的積木、`intro` 的積木是這一關第一次出現（例外：第 17 關 `bot_dig`、第 26 關 `bot_place` 是同一塊積木多了新選項）、正解在每張地圖都過而且 3 顆星、`by: "blocks"` 時正解積木數＝`s3`、正解只用 `toolbox` 裡的積木、空程式不過、提示 3 則。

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

### 判定（`check`）

| t | 寫法 | 意思 |
|---|---|---|
| `keep`（新增） | `{"t":"keep","cells":[[x,y,z],…]}` | 這些格子結束時要跟一開始一樣（被挖掉、被換掉都不行） |
| | `{"t":"keep","block":"stone"}` | 地圖上一開始的每一格 stone 結束時都還要是 stone（一個都不能動） |
| `floor` | `{"t":"floor","cells":[[x,z,id],…]}` | 看的是 **y＝0** 那層 |
| `dug` | `{"t":"dug","block":id,"n":2}` | 地圖上那種方塊比一開始少了 ≥ n 個 |
| `build` | `{"t":"build"}` | 每個 `marks.ghost` 格都是指定方塊 |
| 其他 | `reach`、`crystals`、`noUse`、`must` | 同規格書 |

規格書列的 `say`、`marks`、`sorted`、`classify` 在第 7、9、10 章才用到，引擎還沒做（第一批只到第 5 章需要的）；寫了會判成不過（`unknown:<t>`），測試會擋下來。

### 變化地圖、星星

- `variants` 每一項可以只給 `layers`／`bot`／`marks` 其中幾個，沒給的沿用主地圖；`marks` 是整個物件**合併**（例：只給 `{"flag":[…]}` 就只換旗子）。
- `stars.by: "actions"` 時，用「每張地圖動作步數的最大值」比 `s3`／`s2`。
- 思考上限 20,000（每執行一塊積木、每個條件判斷、每一圈重複各算 1）；動作上限 `maxActions`（預設 300）。

## 3. 積木面板（Blockly）的對應

- 積木型別名稱照規格書 §4-2（`bot_forward`、`controls_repeat`…），但全部是實驗室自己定義的積木，不是 Blockly 內建的。
- `controls_if`：一塊積木同時有「就」和「否則」兩格（「否則」那格可以空著），沒有 Blockly 的齒輪。AST 的第 4 格沒東西時寫 `null`。
- `controls_whileUntil`：下拉選「直到／當」。`controls_repeat` 次數 1～20（下拉）。
- 沒接條件的「如果」「重複直到」整塊不執行、不算積木數。
- 「放」的位置選單第 26 關起才有「前面上方」、「挖」第 17 關起才有「上面／下面」（關卡頁依關號開）。
- 方塊選單只列這一關 `bot.bag` 裡有的方塊。

## 4. 停止代碼（§3-4）

`edge` `water` `wall` `drop` `digdrop` `hard` `tool` `empty` `taken` `full` `safe` `steps` `far` `stop`（中英文在 `ailab-core.js` 的 `ERR`）。
