# 國一英文課本單元：作者守則＋資料格式（EN1 交付，給第 2 輪 EN2～EN7、EN-W、EN-L）

> 規格正本：`_deploy/kids-member/docs/G7_ENGLISH_SPEC.md`（§6 文法、§7 聽力、§8 閱讀、§10-2 題數、§11 工作包、§12 內容鐵則）。
> 本檔講「怎麼用 `data/textbook-g7.js` 的 `G7` API 寫單元」。最下面兩段範例程式會被 `node test/j1-english-gen.test.js` 實際跑過（改範例要讓測試照樣通過）。

---

## 1. 守則（先讀這段）

1. **只寫資料、只呼叫 `G7.gen.*`／`G7.rep.*`**。不准在自己的檔裡寫句子產生器、改 `G7` 的東西、改 `window.DATA_WORDS` 以外的字。要新模板或新詞 → 寫在回報請 EN1 加。
2. **只動自己的檔**（§11-1）：EN2 `textbook-g7-a1.js`（u0～u2）、EN3 `-a2.js`（u3～u5）、EN4 `-a3.js`（u6、u7）、EN5 `-b1.js`（g7b-u1～u3）、EN6 `-b2.js`（g7b-u4、u5）、EN7 `-b3.js`（g7b-u6、u7）、EN-W `-words-a.js`／`-words-b.js`、EN-L `-listen.js`。不准碰 `data/words*.js`、`grammar.js`、`patterns*.js`、`textbook.js`、`engine.js`、`app.js`、`index.html`、`gept/`、`game/`。
3. 檔案 **UTF-8 無 BOM**，開頭一行註解：作者（包名）、日期、單元。整檔包在 `(function () { … })();` 裡，不留全域變數。
4. **單元 id** 只能用 `G7.UNITS` 列的 15 個（`en-g7a-u0`～`u7`、`en-g7b-u1`～`u7`）；同一單元只能 `G7.unit` 一次（重複會丟錯）。
5. **文法只用到這單元以前教過的**：每個模板有最早單元（`G7.GATE`，表在 §3），太早呼叫會直接丟錯。七上沒有過去式；全冊沒有未來式；g7b-u6、u7 的版本欄寫「八上才教，可先修」（引擎已內建）。
6. **key**：模板產生的 key 是**短碼**＝模板代號＋「這次呼叫去重後、洗牌前的候選清單」裡的索引（base36），例 `be1k`、`rwo3`（第 3 輪改，壓英文同步預算；上線前改不算換題）。代號：gen＝`pre` 或內建 2 字母（`G7._gc`）；rep＝`r`＋代號；rep.simple／s3／pastIrr 的 What 問句＝`q`＋代號；rep 的 card＝`k`＋rep 代號＋問句序號；`G7.ed`＝`ep`。代號互不為前綴，所以不會撞。**上線後不准改句子內容或前綴**（改了就是新題，舊進度不算）。**候選清單只准接在尾端加**（詞庫新字、新句型要接在原本的組合後面），中間插入會讓後面的索引全部位移——`test/fixtures/j1-english-keys.json` 快照（各單元用到的 key→句子＋每串候選清單的長度與雜湊）會擋，`node test/j1-english-gen.test.js` 失敗；確定只是新增時跑 `--update-keys` 補快照（既有對應變了一律拒寫）。人工句 key 自己取，≤ 10 字元、只用小寫英數（例 `s1`、`q3`），單元內不能重複。同一單元呼叫同一模板兩次要給不同 `pre`，否則可能撞 key（`G7.unit` 會丟錯告訴你）。分人工句／模板句用 `G7.isTpl(句子或回答)`（舊的「key 結尾是雜湊」判法不能用了）。
   - EN1 的承諾（第 3 輪起）：模板的**候選池和洗牌順序不動**；語意怪句（These are three wives.、大人放學後…）是在洗牌**之後**才拿掉，空位由後面的句子遞補。所以 EN1 修模板時，你檔裡的模板題只會「少掉被判怪的那幾句＋補進新句」，其他句子的 key 和順序都不變。中文、干擾選項、`alts`、`cue` 改了也不影響 key（off 的句子仍佔候選清單的位置，索引不動）。
7. **題數**：句子可加 `v`（只出列在裡面的 `'sp'`／`'ask'`，例電話號碼句 `v: []` 關掉 🎤 和造句；不寫＝全出），`G7.count` 照 `v` 算。每單元照 §10-2 表 ±15%（標準單元 599、g7b-u2／u5／u7 672、u0 420），全冊硬上限 13,000。寫完用 `G7.count(單元物件)` 自己算；`G7.total()` 看全冊。
8. **內容鐵則**（§12）：全部原創，不抄三家課本、習作、會考考古題；人名只用 `gept/vocab/names.js`；台灣用語；金額 `NT$50`、時間由資料寫成文字。人工句用字 ⊂ 2000 字＋names.js（模板產生的已保證）。
9. 交件前跑：`node test/j1-english-gen.test.js`（EN1 的，確認沒被你弄壞）＋規格 §11-2 你那包的驗收指令＋`node test/smoke.js`。

---

## 2. 資料格式

### 2-1 `G7.unit(u)`：單元包（EN2～EN7）

```js
G7.unit({
  id: 'en-g7a-u1',            // 必填。book／no／title／theme／themeZh／versions 不填就照 G7.UNITS 補
  gram: [{ h: '觀念卡標題', rules: ['規則一', '規則二'], ex: [{ en: '…', zh: '…' }], tip: '一句提醒' }],   // ≥ 1 張
  errs: [{ wrong: 'He are my brother.', right: 'He is my brother.', why: 'he 配 is' }],                // ≥ 3 條
  sents: [ ...G7.gen.be({ unit: 'en-g7a-u1', n: 30 }), /* 人工句 */ ],
  replies: [ ...G7.rep.be({ unit: 'en-g7a-u1', n: 24 }) ],
  dialog: { lines: [{ en, zh, alts? }], choose: [{ id, prompt, sub?, options: [4], answer, why }] },
  read: [ /* §2-5，3 篇 */ ],
  ed: G7.ed({ unit: 'en-g7b-u6' }),   // 只有 g7b-u6 起：-ed 念法分類（§2-6）
  patterns: ['…'], grammar: ['…']    // 選填：站上既有句型／文法 id（學習頁連結用）
});
```

| 欄位 | 格式 | 題數（engine 實際產生） |
|---|---|---|
| `sents[]` | `{key, g, en, zh, why, alts?, ask?:{prompt, hint}, blanks:[{fam, w, opts:[答案, 干擾…], cue?, hint?, alts?, why?}]}`（engine.js「課本單元專屬題」原格式）| 每句 4（重組／🎤／中翻英／聽力）＋ask 1＋每個空格 2 |
| `replies[]` | `{key, card, q, cue, en, wrong:[3], kind:'y'|'n'|'w', why}` | 每個 2（選／打） |
| `dialog.lines[]` | `{en, zh, alts?}`，一行一句 | 每行 3 |
| `dialog.choose[]` | `{id, prompt, sub, options, answer, why}` | 每題 1 |
| `listen`（EN-L 另檔掛） | §2-4 | pic 1、talk 每小題 1 |
| `read[]` | §2-5 | 每小題 1 |
| `ed[]` | §2-6，`{key, w, a, why}` | 每題 1 |

- 空格 `w` 必須在 `en` 裡**原樣出現**（大小寫一樣、前後不是字母）；`opts[0]` 是答案。
- 縮寫（`I'm`、`isn't`）engine 打字判分會自動展開，不用寫 alts。
- `g`：同一組的句子互當聽力題干擾（模板已填）。人工句自己給組名或省略。
- 同一句 `en` 重複時 `G7.unit` 只留第一個（不同模板偶爾會產生同一句）。

### 2-2 `G7.words(id, d)`：單字分組（EN-W）

```js
G7.words('en-g7a-u1', {
  groups: [{ key: 'people', title: '人物', icon: '👪', words: ['classmate', 'cousin'] }],   // 本單元新字（wordKey）
  review: ['father', 'mother'],                     // 國小複習字：只補 tb7r，不算單元完成
  tz: { classmate: '同學' }                          // 課本上的中文（選填）
});
```

- `words` 裡放 **wordKey**（`DATA_WORDS` 的 `id`，沒有 id 就是 `w` 轉小寫、非英數換成 `-`）。找不到的字記在 `G7.errors`（測試會擋）。
- 新字補 `tb:[單元]`，複習字補 `tb7r:[單元]`；不改 words 檔本身。
- 可以比 `G7.unit` 早呼叫（先存起來，`G7.unit` 時合併），所以載入順序不影響。

### 2-3 共通：`G7.count(u)`、`G7.total()`

```js
G7.count(u)   // → {sents, blanks, ask, replies, dl, dc, pic, talk, rd, ed, total}
G7.total()    // → {by:{單元id: count}, total, limit: 13000, ok}
```

### 2-4 `G7.listen(id, d)`：聽力（EN-L，`data/textbook-g7-listen.js`）

```js
G7.listen('en-g7a-u1', {
  pic: [{ n: 1, say: 'He is my brother.', spk: 'M', pics: [{ e: '👦🏻👨🏻' }, { e: '👧🏻👩🏻' }, { e: '🐶🏠' }], a: 0 }],
  talk: [{ n: 1, lines: [['F', 'Who is that boy?'], ['M', 'He is my cousin, Ben.']],
           qs: [{ q: 'Who is Ben?', opts: ["The boy's brother.", "The boy's cousin.", "The girl's teacher."], a: 1, why: 'M 說 He is my cousin。' }] }]
});
```

- `e` 只放表情符號；3 張圖互不相同；`a` 是 0 起算；說話者只有 `'M'`／`'F'`；句數句長照規格 §7-1。
- 註：`pic`／`talk` 的題目註冊在 EN0（engine 新家族），EN1 只負責掛到單元上、算進 `G7.count`。

### 2-5 `read`：單元短文（EN2～EN7，格式照 `english-reading/CONTRACT.md`）

```js
read: [{ n: 1, title: 'My New Class', body: ['Hi, I am Mia.', 'This is my classmate, Ben.'],
         qs: [{ q: 'Who is Ben?', opts: ['Mia\'s classmate.', 'Mia\'s brother.', 'Mia\'s teacher.', 'Mia\'s father.'], a: 0, ev: 1, why: '第 2 句說 Ben 是她的同學。' }] }]
```

- `body` 一個字串一句；`ev` 是答案依據那一句的索引；`why` 中文。每單元 3 篇、共 12 小題（§8-1）。

**克漏字（全站統一，第 3 輪定）**：每單元第 1 篇是克漏字，4 格。

```js
{ n: 1, title: 'My Room', body: ['This is my room.', 'My bed __(1)__ next to the window.', /* … */],
  qs: [{ q: 'Which word goes in (1)?', opts: ['is', 'am', 'are', 'be'], a: 0, ev: 1, why: '主詞 my bed 是一張 → is' }, /* (2)～(4) */] }
```

- 空格一律寫 `__(1)__`：兩個底線＋半形括號＋阿拉伯數字＋兩個底線，括號裡不留空白，前後跟別的字用一個空白隔開（句首就直接開頭：`'__(3)__ is ten years old.'`）。
- 題目一律 `Which word goes in (1)?`（選項是兩三個字的片語也用這句）；第 k 題就是空格 (k)，照順序排。
- `ev` 指向含那個空格的句子；選項 4 個、`a` 是 0 起算。
- 不要用 `(1)____`、`(1) ___`、`( 1 )`，題目也不要只寫 `(1)`。

### 2-6 `ed`：-ed 念法分類（EN7，只有 g7b-u6 起）

```js
// 在 G7.unit({ id: 'en-g7b-u6', … }) 裡：
ed: G7.ed({ unit: 'en-g7b-u6' })            // 預設 12 題，/t/ /d/ /ɪd/ 各 4
// 產出長這樣：[{ key: 'edi8sa1q', w: 'kicked', a: '/t/', why: 'kicked：kick 最後是無聲的音（/p/ /k/ /f/ /s/ /ʃ/ /tʃ/）→ -ed 念 /t/' }, …]
```

- `G7.ed(opts)`：`unit` 必填（g7b-u6 以前會丟錯）、`n` 題數（預設 12，三種輪流取）、`pre` 代號（預設 `ep`；key＝代號＋該字在動詞清單的索引）、`words` 限定動詞原形（預設內建 72 個規則動詞）。
- 念法照 `DATA_WORDS` 原形的 IPA 最後一個音判斷：/t/ /d/ → /ɪd/；無聲音 → /t/；其他 → /d/。過去式拼法用 `G7.morph.past`（雙寫、-ied 都處理）。
- 引擎題目 id：`tb:<單元>:ed:<key>`，選項固定 `/t/`、`/d/`、`/ɪd/`；每題算 1 題。
- 不要手寫 `ed` 項目（念法容易判錯）；要換字就用 `words`。

---

## 3. 模板一覽（`G7.gen.*` 產生 sents、`G7.rep.*` 產生 replies）

共同參數 `opts`：

| 參數 | 說明 |
|---|---|
| `unit` | **必填**，你的單元 id（決定能用的文法與詞） |
| `n` | 最多幾句（預設 20～30，依模板） |
| `pre` | 模板代號，2～3 個小寫英數、字母開頭（預設內建 2 字母，見 `G7._gc`）。不能 `r`／`q`／`k` 開頭、不能跟內建代號或同單元其他代號互為前綴（會丟錯）。同單元同模板呼叫第二次要換 |
| `ask: false` | 不產生「看提示造句」（預設約一半的句子有） |
| `forms` | 只要哪幾種句子：`'aff'` 肯定、`'neg'` 否定、`'q'` 問句（`simple`／`s3` 另有 `'wh'`）。適用：be、can、prog、there、simple、s3、pastReg、thereWas、pastIrr |
| `verbs` | 限定動詞（`G7.lex.V` 的 base，例 `['play','eat']`）。適用：can、prog、simple、s3、pastReg、pastIrr |

| 模板 | 最早單元 | 句子長相 | 空格家族 |
|---|---|---|---|
| beMatch | u0 | Kevin is busy. | be |
| number | u0 | My grandmother is sixty-five years old. | num、wh |
| possessive | u0 | This is my umbrella. | pos |
| be | u1 | Amy is a shy girl.／Is your brother thin? | art、be |
| who | u1 | Who is he?／What is your aunt?／He is my brother. | wh、be |
| plural | u2 | I have two toys. | pl、art |
| demo | u2 | That is an eraser. | dem |
| whatThis | u2 | What is this? It is a rabbit. | pr、be |
| where | u3 | My pencil is near the sofa. | prep、be |
| imp | u4 | Wash your hands, please.／Don't run. | v |
| lets | u4 | Let's go home. | v |
| objPron | u4 | Listen to me.／Help her. | pron |
| can | u5 | Lily can't play dodgeball. | v、can |
| prog | u6 | Ben is cleaning the house now. | v、be |
| time | u6 | It is nine forty-five. | num、tm、day、wh |
| there | u7 | There are seven benches in the park. | be、any |
| howMany | u7 | How many windows are there in your classroom? | many、pl |
| simple | g7b-u1 | Do the students fly kites after school? | do、v、wh |
| s3 | g7b-u2 | Mia cleans the house on Sundays. | v、do |
| weather | g7b-u2 | It is cold in Kaohsiung today. | wt、wh |
| freq | g7b-u3 | My uncle seldom comes home.／three times a week | v、be、tms、often |
| howGo | g7b-u3 | They go to the library on foot. | by、wh、v |
| ordinal | g7b-u4 | My classroom is on the fourth floor. | ord |
| date | g7b-u4 | Today is February twenty-fifth. | mon、wh、ord |
| prepTime | g7b-u4 | The party is on Saturday. | tp |
| whose | g7b-u4 | Whose bag is this?／This bag is mine.／Are these pens yours?／That umbrella is Lucy's. | wh、posp |
| count | g7b-u5 | How many cookies do they need? | many、any、pl |
| price | g7b-u5 | How much are the shoes? It is NT$50. | be、pr |
| measure | g7b-u5 | Tom wants three bottles of milk. | meas |
| wasWere | g7b-u6 | Tom and Lucy were at the zoo two days ago. | be |
| pastReg | g7b-u6 | Did Amy and Ben visit Kevin last night? | do、v |
| thereWas | g7b-u6 | There was some water in the kitchen last night. | be、any |
| pastIrr | g7b-u7 | Did Amy eat dinner last Sunday? | do、v |

`G7.rep.*`（19 個，問句＋正確回答＋3 個「規則錯」的干擾）：be、who（u1）、whatThis（u2）、where（u3）、lets、objPron（u4）、can（u5）、prog（u6）、there、howMany（u7）、simple（g7b-u1）、s3（g7b-u2）、freq、howGo（g7b-u3）、whose（g7b-u4）、price（g7b-u5）、wasWere、pastReg（g7b-u6）、pastIrr（g7b-u7）。Yes／No 問句回答 `kind` 是 `y`／`n`，wh 問句是 `w`；`cue` 是給小孩的提示（⭕ 有／❌ 不是／💼 職業／📍 地點…）。

第 3 輪新增的 rep 長這樣：

| rep | 問 | 答（cue） | 干擾 |
|---|---|---|---|
| lets | Let's play soccer. | OK, let's do it.（⭕ 好啊）／No, let's go to the zoo.（❌ 改成去動物園） | let's does／to go／going |
| objPron | Amy is busy.／Ben is late.／The dog is cute. | Let's help her.（🙋 幫她） | Let's help she／she's／he. |
| whose | Whose bag is this?／Is this bag yours? | It is mine.（👤 我的）／They are Lucy's.／Yes, it is. | It is my／me.、They are mine. |

`G7.ed`（g7b-u6 起）：-ed 念法分類題，見 §2-6。

其他可用：`G7.morph.s3/ing/past/pl(字)`、`G7.num(12)`→`twelve`、`G7.ord(5)`→`fifth`、`G7.lex`（詞庫，唯讀）、`G7.UNITS`、`G7.MOCKS`（段考模擬範圍）。

**模板保證**（獨立檢查器逐句驗）：主詞動詞一致、時態配時間副詞、動詞配受詞類別、a／an 照發音、頻率副詞位置、否定配 any、中文跟英文的數字／時間／日期一致、每個干擾放進句子一定錯。

**語意搭配**（第 3 輪，詞庫標記，測試 ①d 擋）：大人不是 student、不「放學後」、不「上學」；學生們／朋友們只配 student；不指著說 These are three wives／feet／people；不否定一定在的東西（教室裡沒有書桌）；There was／were 只用隔天會變的東西（公園的鳥、廚房的牛奶）；台灣平地城市不下雪；三餐、回家、上學只配 once a day、不配 last week；一天最多兩次；sleep 只配進行式和 last night；see 不用進行式；受詞不是主詞自己（Amy and Ben visit Ben）。動物中文用「牠／牠們」；中文裡英文名字前後留一個半形空格（Eric 是學生）。七上～g7b-u5 的干擾選項不放過去式（改用 to＋原形）；不規則動詞的錯誤過去式用 rided、writed 這種小孩會犯的錯。howGo 的「走路」兩種說法（goes on foot／walks）互為 alts。

---

## 4. 完整範例：七上 Unit 1「Who's That?」（be 動詞）

單字（EN-W 寫在 `textbook-g7-words-a.js`；這裡只是示範格式）：

<!-- sample:words -->
```js
G7.words('en-g7a-u1', {
  groups: [
    { key: 'people', title: '身邊的人', icon: '👪', words: ['classmate', 'cousin', 'neighbor', 'principal'] },
    { key: 'look', title: '形容一個人', icon: '🙂', words: ['shy', 'smart', 'kind'] }
  ],
  review: ['father', 'mother', 'brother', 'sister', 'teacher', 'student', 'friend'],
  tz: { classmate: '同學', cousin: '堂（表）兄弟姊妹', neighbor: '鄰居', principal: '校長' }
});
```

單元包（EN2 寫在 `textbook-g7-a1.js`）：

<!-- sample:unit -->
```js
(function () {
  const U = 'en-g7a-u1';
  G7.unit({
    id: U,
    gram: [
      { h: 'be 動詞跟著主詞走', rules: ['I → am', 'he／she／it／一個人 → is', 'you／we／they／兩個以上 → are'],
        ex: [{ en: 'My uncle is a doctor.', zh: '我叔叔是醫生。' }, { en: 'Amy and Ben are my classmates.', zh: 'Amy 和 Ben 是我的同學。' }],
        tip: '先找主詞是誰，再決定 am／is／are。' },
      { h: '問句、否定句', rules: ['問句：把 be 動詞搬到最前面 → Is he your brother?', '否定：be 動詞後面加 not → She is not my sister.', '簡答：Yes, he is.／No, he isn\'t.（肯定不縮寫）'],
        ex: [{ en: 'Is she your cousin?', zh: '她是你的表姊嗎？' }] },
      { h: 'Who 問是誰、What 問做什麼的', rules: ['Who is he? → He is my brother.', 'What is your father? → He is a doctor.'],
        ex: [{ en: 'Who is that boy?', zh: '那個男孩是誰？' }] }
    ],
    errs: [
      { wrong: 'He are my brother.', right: 'He is my brother.', why: 'he 一個人配 is' },
      { wrong: 'Yes, he\'s.', right: 'Yes, he is.', why: '肯定簡答不縮寫' },
      { wrong: 'Is he your brother? Yes, he does.', right: 'Yes, he is.', why: 'Is 問就用 is 答' },
      { wrong: 'What is he? He is my brother.', right: 'Who is he? He is my brother.', why: '問「是誰」用 Who' }
    ],
    sents: [
      ...G7.gen.be({ unit: U, n: 30 }),
      ...G7.gen.who({ unit: U, n: 20 }),
      ...G7.gen.beMatch({ unit: U, n: 10 }),
      ...G7.gen.possessive({ unit: U, n: 8 }),
      // 人工句：key 自己取（≤ 10 字元），格式跟模板產生的一樣
      { key: 's1', g: 'who', en: 'Ben is my classmate.', zh: 'Ben 是我的同學。', why: 'Ben 一個人 → is',
        ask: { prompt: '說說看：Ben 是我的同學', hint: 'Ben is …' },
        blanks: [{ fam: 'be', w: 'is', opts: ['is', 'am', 'are', 'be'], why: 'Ben 一個人 → is' }] },
      { key: 's2', g: 'who', en: 'Is she your cousin?', zh: '她是你的表姊嗎？', why: 'she 的問句 → Is 放句首',
        blanks: [{ fam: 'be', w: 'Is', opts: ['Is', 'Am', 'Are', 'Do'], why: 'she 配 is，問句把 Is 搬到前面' }] }
    ],
    replies: [
      ...G7.rep.be({ unit: U, n: 24 }),
      ...G7.rep.who({ unit: U, n: 12 })
    ],
    dialog: {
      lines: [
        { en: 'Hi, I am Amy.', zh: '嗨，我是 Amy。' },
        { en: 'Nice to meet you, Amy.', zh: '很高興認識你，Amy。' },
        { en: 'Nice to meet you, too.', zh: '我也很高興認識你。' },
        { en: 'Who is that girl?', zh: '那個女孩是誰？' },
        { en: 'She is my cousin.', zh: '她是我的表妹。' },
        { en: 'Is she a student here?', zh: '她是這裡的學生嗎？' },
        { en: 'Yes, she is.', zh: '是的，她是。' },
        { en: 'Who is that man?', zh: '那位男士是誰？' },
        { en: 'He is our teacher.', zh: '他是我們的老師。' },
        { en: 'Is he nice?', zh: '他人好嗎？' },
        { en: 'Yes, he is very nice.', zh: '是的，他人很好。' },
        { en: 'We are in the same class.', zh: '我們同班。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想知道照片裡的男生是誰，你會說：', options: ['Who is he?', 'What is he?', 'Where is he?', 'How is he?'], answer: 'Who is he?', why: '問「是誰」用 Who' },
        { id: 'c2', prompt: 'Nice to meet you.', sub: '選出最適合的回應', options: ['Nice to meet you, too.', 'Yes, I am.', 'He is my brother.', 'No, I am not.'], answer: 'Nice to meet you, too.', why: '對方說很高興認識你，回 Nice to meet you, too.' },
        { id: 'c3', prompt: '別人問 Is she your sister?，她其實是你的表妹，你會說：', options: ['No, she isn\'t. She is my cousin.', 'Yes, she is.', 'No, he isn\'t.', 'No, she not.'], answer: 'No, she isn\'t. She is my cousin.', why: '不是姊妹 → No, she isn\'t.，再說她是表妹' },
        { id: 'c4', prompt: 'What is your father?', sub: '選出最適合的回答', options: ['He is a doctor.', 'He is fine.', 'He is my father.', 'Yes, he is.'], answer: 'He is a doctor.', why: 'What is your …? 問職業' }
      ]
    }
    // listen 由 EN-L 用 G7.listen 掛；read 3 篇（§2-5）正式單元要寫，這個範例省略
  });
})();
```

這個範例算出來的題數（`G7.count`）在 §10-2 的 599 ±15% 內（另加 listen、read 約 32 題後更接近 599）；實際數字看 `node test/j1-english-gen.test.js` 最後一行。

## 5. 國二（八上 g8a／八下 g8b）模板（E8-1，`data/textbook-g8.js`）

國二單元包的格式、守則、共同參數（`unit`／`n`／`pre`／`ask:false`）都跟上面國一一樣；國二核心只做三件事：`G7.extend`（單元、模擬考、`GATE`、`GC`、新詞庫 key）、把下面 27 個模板掛到 `G7.gen.*`／`G7.rep.*`、補 `G7.morph` 新表（`cmp` 比較級最高級、`adv` 副詞、`possP` 所有格代名詞、`refl` 反身代名詞）。載入順序：`textbook-g7.js` → `textbook-g8.js` → 國二單元包。

- **所有格代名詞／whose**：直接用國一 `G7.gen.whose`／`G7.rep.whose`（GATE 11，國二全部可用），國二沒有另做。
- **GATE**：單元序號 g8a-u1＝15 … g8a-u6＝20、g8b-u1＝21 … g8b-u6＝26；比 GATE 早的單元呼叫會丟錯。國一模板在國二單元照樣能用。
- **key**：規則同國一（代號＋去重後、洗牌前候選清單的 base36 索引）；`test/j2-english-gen.test.js` 有國二 key 快照，候選清單只准接在尾端加。

| 模板 | 代號 | GATE | rep | 內容 |
|---|---|---|---|---|
| `rainSnow` | sn | 15 g8a-u1 | ✅ | rain／snow 當動詞、名詞、形容詞；Did it rain…?；How was the weather…? |
| `dative` | dt | 15 g8a-u1 | ✅ | 授與動詞：V＋人＋物 ⇄ V＋物＋to／for＋人；物是 it／them 只用後者 |
| `timeClause` | tc | 16 g8a-u2 | — | when／before／after 子句（兩邊過去式、子句在前加逗號） |
| `pastProg` | pp | 17 g8a-u3 | ✅ | was／were＋V-ing 肯否疑；What were you doing…? |
| `whenWhile` | wl | 17 g8a-u3 | — | 長動作進行式＋when 短動作過去式；while＋進行式 |
| `toVing` | tv | 18 g8a-u4 | — | 只接 to V／只接 V-ing／兩種都可 |
| `gerundSubj` | gs | 18 g8a-u4 | — | V-ing 當主詞配 is；介系詞（good at、How about、Thank you for）＋V-ing |
| `itToV` | it | 18 g8a-u4 | — | It is＋形容詞＋(for 人)＋to V |
| `direction` | dr | 19 g8a-u5 | — | 指路、地點介系詞、How can I get to…?、take a bus＝by bus |
| `future` | fu | 20 g8a-u6 | ✅ | will／be going to 肯否疑；What are you going to do…? |
| `spend` | sd | 20 g8a-u6 | ✅ | spend 錢 on／spend 時間 V-ing／cost／pay for／It takes…to V；How much／How long |
| `compare` | cm | 21 g8b-u1 | — | 比較級＋than（身高年齡價錢動物、more＋名詞）；Who is taller, A or B? |
| `asAs` | aa | 21 g8b-u1 | — | as＋原級＋as／not as…as |
| `linking` | lk | 21 g8b-u1 | — | look／feel／smell／taste／sound＋形容詞；look like＋名詞 |
| `superlative` | su | 22 g8b-u2 | — | the＋最高級＋of the three／in our class／in my family |
| `reflexive` | fx | 22 g8b-u2 | — | -self／-selves（hurt、enjoyed…at the party、by oneself、Help yourself.） |
| `units` | un | 22 g8b-u2 | ✅ | 數字＋公分／公尺／公里／公克／公斤（1 單數、2 以上加 s）＋long／tall；How long／tall／heavy…? |
| `adverb` | av | 23 g8b-u3 | — | 動詞＋副詞（不規則 fast／hard／early／late／well）；a＋形容詞＋名詞 |
| `advCompare` | ac | 23 g8b-u3 | — | 副詞比較級、最高級（faster、better、more carefully、the fastest of the three） |
| `causative` | cs | 23 g8b-u3 | — | let（讓）／make（要）／have（叫）＋人＋原形 |
| `perception` | pe | 24 g8b-u4 | — | see／hear／watch／notice＋受詞＋原形／V-ing |
| `modal` | md | 24 g8b-u4 | ✅ | must／mustn't／should／shouldn't＋原形；Should…? |
| `ifClause` | if | 24 g8b-u4 | — | if 子句用現在式、主要子句 will／can／祈使 |
| `indefPron` | ip | 25 g8b-u5 | — | each／every＋單數、each of／one of＋單數動詞、all／both／some／many／most of＋複數動詞；everyone／someone／nobody |
| `though` | tg | 25 g8b-u5 | — | although 不配 but（although 版、but 版互為 alts） |
| `tagQ` | tq | 26 g8b-u6 | ✅ | 附加問句（be／do／did／can／will／there）；回答照事實 |
| `thatClause` | tt | 26 g8b-u6 | — | think／believe／know／hope (that)＋子句；don't think |

國二全冊不出：完成式、被動（born 除外）、who／which／that 關係子句、間接問句；進度限制（未來式從 g8a-u6、過去進行式從 g8a-u3、比較級從 g8b-u1、最高級從 g8b-u2、should／must／if 從 g8b-u4、附加問句和 I think (that) 從 g8b-u6、to V／V-ing 句型從 g8a-u4）由 `test/j2-english-gen.test.js` 檢查。
