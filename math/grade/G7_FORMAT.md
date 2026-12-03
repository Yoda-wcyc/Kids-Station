# 國一數學：章節包、作者包、學頁元件的格式（E 引擎介面凍結版 · 2026-12-03）

規格正本：`_deploy/kids-member/docs/G7_MATH_SPEC.md`（v1.1）§4、§9。本檔只寫「照著寫就能接上引擎」的格式。
**完整範例章節**：`test/fixtures/g7a1-sample.js`（七上 1-1 負數與數線，54 個題目 id）＋驗算 `test/fixtures/g7a1-sample.verify.js`。

```
誰寫什麼（只准改自己的檔）
  C1～C8 章節包  math/grade/g7a1.js…g7b14.js（MG.unit）      ＋ test/mg-verify/g7a1.js…（驗算）
  A1～A4 作者包  math/grade/g7w-a1.js、g7w-a2.js、g7w-b1.js、g7w-b2.js（MG.more）＋ test/mg-verify/g7w-*.js
  U  學頁元件    math/grade/g7-ui.js（必要時 g7-ui-*.js）：window.G7UI.mount(el, spec, api)
  E  引擎        math/grade.js、grade.html、grade/g7-err.js、本檔、test/math-grade.test.js、test/j1-math.test.js、grades/j1-math.js
```

---

## 1. 章節檔（C 包）：`MG.unit({...})`

```js
(function (MG) {
  'use strict';
  var H = MG.H;
  MG.unit({
    id: 'g7a1', pending: '待課本核對',          // 一定要標
    e0: 'calc',                                  // 本節答錯時找不到更細類型的預設錯誤類型（g7-err.js 的代碼）
    cards: [{ t, ex, why, svg? }, …],            // 看重點 4～6 張；t 一句白話、ex 例題完整算法、why 為什麼；[[3/4]] 畫分數
    learn: [{ steps: 'J' }, { widget: 'numline', mode: 'mirror' }],   // 學頁元件（U 包畫，§6）；可以省略
    gens: [{ k: 'dist', d: 2, n: 5, f: function (r, H, i) { … return H.Q(…); } }, …],
    checks: [{ q, t, a, why, gate: 1, … }, …]    // 只有 g7a9～a11：理解關卡（§1-3）
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
```

- 範例放在 `test/fixtures/`，所以最後一行是 `require('../../math/grade.js')`；複製成 `math/grade/g7a1.js` 時兩種寫法都能跑（`math/grade/../../math/grade.js` 也是同一個檔）。
- **k 規則**：只能英文字母；不准 `w` 開頭（留給作者包）；不准是 `x`、`L`（理解關卡、題組用）。引擎會擋。
- **id 規則**：題目 id＝`<節>-<k><第幾題，從 0>`（`g7a1-dist0`）。上線後 **k 不改名、n 只能往後加、gens 順序不動**（錯題庫靠 id 重建原題）。
- 每節難度 d1:d2:d3 ≈ 4:4:2；每一種難度都要混排「填答（num／nums）＋選擇（mc／set／grid 也算填答）」；題目文字不能重複（`bank()` 擋，`f` 回 `null` 會換種子重抽，最多 30 次）。
- 出題通則（規格 §4-3）：先選答案再倒推；答案 `H.nice()`；中間步驟也是整數或漂亮分數；負數一律 `−`（`H.fmt` 會自動用 U+2212）；乘 ×、除 ÷；代數式省略乘號。

### 1-1 題目物件（`H.Q(q, why, 答案物件, v, extra)`）

| 欄位 | 說明 |
|---|---|
| `q` | 題目（可含 `<b>`、`<br>`、`[[n/d]]`） |
| `why` | 解析（答錯、測驗交卷後顯示） |
| `v` | 驗算參數（給 mg-verify 用；不存錯題） |
| `t` | `num`／`nums`／`mc`／`set`／`grid` |
| `svg` | 題目下面的圖（`H.nline`、`H.svg`…） |
| `bar` | 線段圖（同 `fracadd-word.js` 格式 `[{name, segs:[[長, 字, ''｜'q'｜'d'｜'g']]}]`），畫在解析下面 |
| `setupOpts` | 應用題「先選列式」（§2） |
| `e0` | 這一題的預設錯誤類型（蓋過節的 e0） |
| `nice` | 驗收用：`'dec'`＝答案是 ≤2 位小數、`'sci'`＝≤3 位有效數字；nums 可給陣列逐格指定；不寫＝整數或漂亮分數 |
| `as` | 自訂「正確答案」顯示字（少用） |
| `pq` | 題目的純文字版（錯題清單用，30 字內）；只有 `plain(q)` 會黏在一起的版面才要給（例：g7a7 繁分數 `(1/2＋1/3)/(1/4−1/6)`） |

### 1-2 題型

| t | 怎麼做 | 作答（check 的 v） | 錯誤類型 |
|---|---|---|---|
| `num` | `H.num(答案, { neg:true, suf:'公尺', err:[[錯答值, '說明', 'e代碼'], …] })` | 一格字串（可打 `-3`、`−3/4`、`-1又1/2`） | `err` 第 3 欄；**每個 num 至少 1 個 err** |
| `nums` | `H.nums([a, b], ['和', ''], { neg:true, err:[[H.tup(b, a), '小的先寫', 'read'], [k, '…', 'dstln']] })` | 每格字串陣列 | 先比整組（`H.tup(…)`），再逐格比單一值 |
| `nums` 一次式 | `H.nums([3, -2], ['x'], { form:'lin' })` → 畫「□x ＋ □」；兩個變數 `[2, 3, -1], ['x','y']` | 同上 | 同上；正解顯示「3x − 2」 |
| `nums` 數對 | `H.nums([2, -3], ['x', 'y'], { form:'pt' })` → 畫「( □ , □ )」 | 同上 | `err:[[H.tup(-3, 2), '先橫後直。', 'xyswp']]` |
| `mc` | `H.mce(正解值, [[錯值, 'e'], …], show?)`（自動去重、湊 4 個、附 `oe`） | 選項原始索引 | `oe[i]`＝第 i 個選項的 e（正解 null）；**每個錯選項都要有 oe** |
| `set` | `H.set(候選[], ok(x), show?)`（全選才對、漏選只提醒） | 索引陣列 | 選錯用 `oe`（可省略，省略用 e0） |
| `grid` | `H.grid([[2, -3]], { rg:8, show:{ pts:[[1,2,'A']], segs:[[x1,y1,x2,y2]] }, err:[[[[-3, 2]], '先橫後直。', 'xyswp']] })` | 點陣列 `[[x,y],…]`（點幾個＝`a` 幾個；1 個點時再點別處會換點） | `err` 值＝點集合（順序不拘） |

- `neg:true`：數字格旁顯示「±」（iPad 數字鍵盤沒有負號）；`form:'lin'`／`'pt'` 自動有 ±。五六年級題目不要加。
- mc 選項可以是 SVG 字串，**一定要有 `aria-label`**（錯題清單、洩答檢查用它當文字）。
- `H.mc(...)`（舊的、沒有 oe）國一不要用，用 `H.mce`。

### 1-3 理解關卡 `checks`（只有 g7a9～a11，C3 寫）

一般題目欄位＋`gate: 第幾關`＋`kind`（`pre` 先備／`sub` 代入／`step` 找步驟／`id` 恆等／`setx` 設未知數，j1-math 測驗擋）；id 由引擎給 `<節>-x1`、`-x2`…（照陣列順序，上線後只能往後加）。不進練習／測驗抽題，顯示在學頁「🔑 第 N 關 理解檢查」；過關＝這關每題在 `kids_mg.c` 都答對過；**關 0 先備小測（g7a9-x1～x8）答對 6 題就過**、沒過顯示前置頁連結（`MG.gatePass`，不存新 key）。

---

## 2. 作者檔（A 包）：`MG.more(節, { gens, lit })`

```js
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt;
  MG.more('g7a1', {
    gens: [{ k: 'wTemp', d: 2, n: 1, src: 'tpl', f: function (r, H) {
      var a = -H.ri(r, 2, 9), k = H.ri(r, 5, 14), m = H.ri(r, 3, 12), ans = a + k - m;   // 先選答案
      if (ans === a || ans > 9) return null;                                             // 合理範圍
      return H.Q('山上清晨的氣溫是 ' + F(a) + '°C，…晚上的氣溫是幾度？', '…＝<b>' + F(ans) + '</b>°C。',
        H.num(ans, { neg: true, suf: '°C', err: [[a + k + m, '「下降」要用減的。', 'setup']] }), { a: a, k: k, m: m },
        { setupOpts: ['(−3)＋8−5', ['(−3)−8＋5', 'sgnrel'], ['(−3)＋8＋5', 'setup']] });   // [正確式, [錯式, e], …]
    } }],
    lit: [{ id: 'g7a1-L1', ctx: { cap, text, table: [[表頭…], [列…]], svg, src: '數字是虛構的情境' },
      qs: [{ q, t: 'mc', d: 1, opts, ov, a: 0, oe: [null, 'cmpng', …], why, v }, { … d: 2 }, { … d: 3 }] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
```

- **模板 k 一律 `w` 開頭**（只能英文字母）、同一節不撞名（引擎擋）；一個模板最多 3 題；人名店名全虛構。作者題接在本節 gens 後面，id 一樣是 `<節>-<k><n>`。
- 模板的 `src`（例 `'tpl'`）會抄到每一題的 `q.src`。
- 作者題答案：`nice()`、正數（除非 `neg:true`）、`suf` 是人／個／歲／年／天…這類個數單位時要是整數（j1-math 測驗會擋；**題目問平均（題目有「平均」）可以是小數**，例「平均每人看 2.4 本」）；`v` 要列出驗算參數。
- **setupOpts**：第 0 個是正確列式（字串），其他是 `[錯式, e]`（e 用 `setup`／`xorder`／`setx`…）；練習時先選列式再算答案，列式選錯整題記錯、e＝列式那一種。g7a11、g7b3、g7b9 的每個模板都要有。測驗不出列式這一步。
- **素養題組**：id＝`<節>-L<n>`；小題 id 由引擎給 `<節>-L<n>q<m>`；3 小題、至少 1 題 d3；小題寫一般題目欄位（數字固定，不用 H 也可以；num 的 `a` 用 `H.R(7)`）；`ctx` 會畫在小題上面（測驗只畫一次）。練習一輪有一半機率最後 3 題換成 1 組；單元測驗固定 17＋1 組；段考模擬 22＋1 組。
- 作者檔可以比章節檔先載入；但節的 `MG.unit` 沒交件前，作者題不會出現。

---

## 3. 驗算檔（`test/mg-verify/<節>.js`、`test/mg-verify/g7w-*.js`）

```js
const { R } = require('../../math/grade.js').H;
module.exports = {
  dist: v => R(walk(v.a, v.b)),            // 本節：鍵＝k
  'g7a1-wTemp': v => R(…),                 // 作者題：鍵＝'<節>-<k>'
  'g7a1-L1q2': v => R(…)                    // 題組小題（選用）：鍵＝小題 id
};
```

回傳：num＝值、nums＝值陣列、mc＝正確選項的「值」（`ov[a]`）、set＝全部正解的值、grid＝點陣列。**要用跟出題不同的算法**（暴力、迴圈、浮點…）。

---

## 4. 出題小工具 `H`

| 函式 | 用途 |
|---|---|
| `ri(r,a,b)`、`pick(r,xs)`、`shuffle` | 固定種子亂數 |
| `R`、`add`、`sub`、`mul`、`div`、`eq`、`cmp`、`gcd`、`lcm` | 有理數（`[分子,分母]`，不走浮點） |
| `fmt(x, 'dec'｜'mixed')` | 顯示（負數 `−`、分數 `[[n/d]]`）；`toDec`、`fromDec`、`comma` |
| `num`、`nums`、`set`、`mce`、`grid`、`tup`、`Q` | 組題目（§1-2） |
| `nice(x, 'dec'｜'sci')` | 漂亮數：整數，或分母 ∈ {2,3,4,5,6,8,9,10,12,15,16,20,24,25} 且 \|分子\|≤120 |
| `nline({min,max,step,lab,pts:[[值,'A','o'｜'f']],ray:[端點,'r'｜'l','o'｜'f'],hide,label})` | 靜態數線 SVG（讀點、不等式解的圖示） |
| `plane({rg,cs,pts:[[x,y,字]],lines:[[a,b,c,色]],poly,label})` | 坐標平面靜態圖（g7b4、g7b5 共用；svg 帶 `data-o`、`data-cs` 給驗算反推） |
| `bars(rows)`、`linText(a, labels)`、`svg`、`txt`、`box`、`INK` | 線段圖、一次式文字、SVG 小工具 |

---

## 5. 錯誤類型 `grade/g7-err.js`

`G7ERR[e] = [名稱, 回饋一句, 補救]`，76 個代碼照規格 §4-4（E 包往後加：outlier 極端值拉走平均數）。補救：`'g7a1#card1'`（第 1 張卡）、`'g7a1#cards'`（重點卡區）、`'g7a2#steps-H'`（步驟動畫）、`'g7a1#w-numline'`（互動元件）、`'fracadd.html'`、`null`。
**只能用表裡有的代碼**（測驗擋）；要新代碼請 E 包往後加（不改名）。答錯時畫面顯示「err 的說明＋🔎 類型：回饋＋補救連結」，錯題存 `p.e`。

---

## 6. 學頁元件（U 包）`math/grade/g7-ui.js`

```js
(function (root) {
  var G7UI = {
    mount: function (el, spec, api) { … },   // spec＝節資料 learn 的一格，例 {steps:'J'}、{widget:'numline', mode:'mirror'}
    selfTest: function (ok, MG) { … }        // Node 自測（j1-math.test.js 有檔就呼叫）：ok(條件, '說明')
  };
  if (typeof module === 'object' && module.exports) module.exports = G7UI;
  root.G7UI = G7UI;
})(typeof window !== 'undefined' ? window : globalThis);
```

- grade.html 看重點頁：卡片後面，每個 `learn` 格子畫一張 `<div class="card g7l" id="steps-J">`（`{widget:'numline'}` → `id="w-numline"`），載入後呼叫 `G7UI.mount(el, spec, api)`；沒載入 g7-ui.js 時顯示「製作中」。錨點名稱就是錯誤類型補救連結指的位置，**不要改 id**。
- `api`＝`{ MG, unit, uid, html, qHTML(Q), readIn(el, Q), record(Q, ok, e) }`：元件裡的小練習用一般題目（gens 裡的題或 checks），作答後呼叫 `api.record(Q, ok, e)`（＝學習幣 tick、每日題數 J1、錯題、kids_mg，跟練習頁一樣）。
- 元件本身**不存任何紀錄、不碰 localStorage**、不進同步；純函式（解題步驟、三視圖計算、坐標換算）放在 G7UI 上讓 selfTest 測。
- 互動元件代號：numline、tiles、sieve、grid、statpull、perp、fold、cubes、balance7；步驟動畫 H～U（規格 §4-6）。
- U 交件後由 E 把 `<script src="grade/g7-ui.js"></script>` 加進 grade.html（g7-err.js 後面）。

---

## 7. 引擎給頁面／測試用的函式（參考）

| 函式 | 說明 |
|---|---|
| `MG.round(節, okSet, mkSet, rand)` | 練習一輪 15 題（有題組時一半機率最後接 1 組） |
| `MG.unitExam(節, rand)` | 單元測驗 20 題（17＋題組 3） |
| `MG.mock([節…], rand)` | 段考模擬 25 題（22 題 4:4:2 每節輪流＋題組 3）；只抽有資料的節 |
| `MG.chapters(冊)` | `[{no, name, units}]` |
| `MG.lits(節)`、`MG.checks(節)`、`MG.byId(id)` | 題組、理解關卡、用 id 找題（含題組小題、關卡、作者題） |
| `MG.check(Q, v)`／`MG.grade(Q, v)` | `{ok, soft?, msg, e?}`；交卷沒寫 e＝`blank` |
| `MG.answer(Q, ok, e, window)` | 國一每題紀錄：`KidsCoins.answer`、`KidsDaily.rec('math', ok, null, 之前答對幾次, 'J1')`、`KidsMistakes.record('math', 'mg:'+id, ok, {type:'grade', qid, b:'七上', q:前 30 字, e})`、`kids_mg.c` |
| `MG.track(id)`、`MG.label(節)` | `'J1'`／`'G5'`；「七上 1-2」 |

頁面網址：`math/grade.html?u=g7a1`（學／練／考）、`?r=g7a`（總複習）、`?mock=g7a` 或 `?mock=g7a,g7b`（段考模擬）、`?mistakes=1[&t=J1]`（錯題重做）。

---

## 8. 交件前要跑

```
MG_ONLY=g7a1,g7a2 node test/math-grade.test.js   每題答案驗算、nice()、選項、照正解判對、錯題找得回
node test/j1-math.test.js                          國一格式：id、err／oe、題數表 ±10%、作者規則、題組、關卡、g7-ui selfTest
node test/smoke.js                                  全站不壞
```

上線（整冊交齊）時：E 把該冊所有 `grade/g7*.js` 的 script 標籤加進 grade.html，`grades/j1-math.js` 的 `ready` 兩冊都齊才改 true。
