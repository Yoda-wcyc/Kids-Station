/* 國一英文 textbook-g7-b3.js — 作者 EN7（G7_ENGLISH_SPEC §11-1）· 2026-12-03 · 單元：七下 en-g7b-u6 Where Were You Yesterday?、en-g7b-u7 What Did You Do?
   全部原創（不抄任何版本課本、習作、會考考古題）；人名只用 gept/vocab/names.js。g7b-u6 只用 was／were＋規則動詞過去式（不規則留到 u7）；全冊無未來式。
   格式照 data/TEXTBOOK_G7_FORMAT.md；人工句 key ≤ 4 字元（s1、r1…），模板句 key 由 G7 產生。 */
(function () {
  'use strict';
  const G7 = window.G7;

  // ================= 七下 Unit 6 Where Were You Yesterday?（was／were、There was／were、規則動詞過去式）=================
  const U6 = 'en-g7b-u6';
  // shortcut: 模板 thereWas 會出「上星期學校附近有七座博物館」「昨晚教室裡有窗戶嗎」這種固定東西隔天改變的句子，先只留公園、廚房（會變動的東西）；第 3 輪 EN1 已收緊模板，但拿掉 filter 會換掉題 id（n:10 取到的句子不同），所以保留
  const thereWas = G7.gen.thereWas({ unit: U6, n: 999 }).filter(s => /in the park|in the kitchen/.test(s.en)).slice(0, 10);
  G7.unit({
    id: U6,
    gram: [
      { h: 'was／were 跟著主詞走', rules: ['I／he／she／it／一個人、一樣東西 → was', 'you／we／they／兩個以上 → were', 'was＝am／is 的過去式，were＝are 的過去式'],
        ex: [{ en: 'I was at home yesterday.', zh: '我昨天在家。' }, { en: 'Ben and Tom were at the park last Sunday.', zh: 'Ben 和 Tom 上星期日在公園。' }],
        tip: '先看主詞是一個還是兩個以上，再看時間是不是過去。' },
      { h: 'was／were 的否定句、問句', rules: ['否定：was not＝wasn\'t、were not＝weren\'t', '問句：把 was／were 搬到最前面 → Were you busy?', '簡答：Yes, I was.／No, I wasn\'t.', '問在哪：Where were you last night? → I was at the library.'],
        ex: [{ en: 'Were you at school yesterday?', zh: '你昨天在學校嗎？' }, { en: 'No, I wasn\'t. I was sick at home.', zh: '不，我不在。我生病在家。' }] },
      { h: 'There was／There were（過去「有」）', rules: ['There was＋一個東西／不可數 → There was a cat.／There was some milk.', 'There were＋兩個以上 → There were five eggs.', '否定、問句用 any：There weren\'t any eggs.／Were there any eggs?'],
        ex: [{ en: 'There was a big typhoon last summer.', zh: '去年夏天有一個大颱風。' }],
        tip: 'There was／were 是「有」，不是「在」；不要說 There had。' },
      { h: '規則動詞過去式：加 -ed 的四種拼法', rules: ['一般動詞 → 加 ed：play → played、clean → cleaned', 'e 結尾 → 只加 d：dance → danced、like → liked', '子音＋y 結尾 → 去 y 加 ied：study → studied、carry → carried（母音＋y 直接加 ed：stay → stayed）', '短母音＋一個子音 → 重複字尾再加 ed：stop → stopped、plan → planned'],
        ex: [{ en: 'My brother studied English last night.', zh: '我哥哥昨晚讀英文。' }, { en: 'The bus stopped in front of the hospital.', zh: '公車停在醫院前面。' }] },
      { h: '-ed 的三種念法', rules: ['/ɪd/：原形 t、d 結尾（多一個音節）→ visited、wanted、needed', '/t/：無聲音結尾 p、k、s、sh、ch、f → helped、cooked、washed、watched', '/d/：有聲音和母音結尾 → played、cleaned、listened、studied'],
        ex: [{ en: 'We visited Grandma and cooked lunch.', zh: '我們去看奶奶，還煮了午餐。' }],
        tip: '手放喉嚨念原形最後一個音：喉嚨有震動 → /d/，沒震動 → /t/，t／d 結尾 → /ɪd/。' },
      { h: 'did 的否定句、問句（過去）', rules: ['否定：didn\'t＋原形動詞 → I didn\'t watch TV.', '問句：Did＋主詞＋原形動詞？→ Did you clean your room?', '簡答：Yes, I did.／No, I didn\'t.', '過去時間線索：yesterday、last night／week／Sunday、two days ago'],
        ex: [{ en: 'Did you watch the baseball game on TV yesterday?', zh: '你昨天有看電視上的棒球比賽嗎？' }],
        tip: 'did 已經是過去式，後面的動詞要回到原形。' }
    ],
    errs: [
      { wrong: 'I were at home yesterday.', right: 'I was at home yesterday.', why: 'I 的過去式 be 動詞是 was' },
      { wrong: 'Was they at school last Friday?', right: 'Were they at school last Friday?', why: 'they 兩個以上，用 were' },
      { wrong: 'He studyed English last night.', right: 'He studied English last night.', why: '子音＋y 結尾：去 y 加 ied' },
      { wrong: 'The bus stoped near the park.', right: 'The bus stopped near the park.', why: 'stop 短母音＋一個子音，要重複 p 再加 ed' },
      { wrong: 'He was play basketball yesterday.', right: 'He played basketball yesterday.', why: '一般動詞的過去式直接加 ed，不用 was' },
      { wrong: 'Did you visited Amy last week?', right: 'Did you visit Amy last week?', why: 'Did 後面接原形動詞' }
    ],
    sents: [
      ...G7.gen.wasWere({ unit: U6, n: 20 }),
      ...G7.gen.pastReg({ unit: U6, n: 22 }),
      ...thereWas,
      // 人工句：日記（上星期六在奶奶家）
      { key: 's1', g: 'diary', en: 'I was at my grandmother\'s house last Saturday.', zh: '上星期六我在奶奶家。', why: 'I 配 was；last Saturday 是過去',
        ask: { prompt: '說說看：上星期六我在奶奶家', hint: 'I was …' }, blanks: [{ fam: 'be', w: 'was', opts: ['was', 'were', 'am', 'be'], why: 'I 配 was；last Saturday 是過去' }] },
      { key: 's2', g: 'diary', en: 'My cousins were there, too.', zh: '我的表兄弟姊妹也在那裡。', why: 'cousins 兩個以上 → were',
        blanks: [{ fam: 'be', w: 'were', opts: ['were', 'was', 'is', 'be'], why: 'cousins 兩個以上 → were' }] },
      { key: 's3', g: 'diary', en: 'In the morning, we cleaned the yard with Grandpa.', zh: '早上我們和爺爺一起打掃院子。', why: 'clean 直接加 ed',
        blanks: [{ fam: 'v', w: 'cleaned', opts: ['cleaned', 'cleanned', 'cleans', 'cleaning'], why: 'clean 直接加 ed（不重複 n）' }] },
      { key: 's4', g: 'diary', en: 'Then my uncle cooked a big lunch for us.', zh: '然後我叔叔煮了一頓豐盛的午餐給我們。', why: 'cook 直接加 ed',
        blanks: [{ fam: 'v', w: 'cooked', opts: ['cooked', 'cook', 'cooking', 'cookked'], why: 'cook 直接加 ed；my uncle 一個人，不能用原形 cook' }] },
      { key: 's5', g: 'diary', en: 'After lunch, we played cards in the living room.', zh: '午餐後，我們在客廳玩撲克牌。', why: 'play 母音＋y，直接加 ed',
        ask: { prompt: '說說看：午餐後我們在客廳玩撲克牌', hint: 'After lunch …' }, blanks: [{ fam: 'v', w: 'played', opts: ['played', 'plaied', 'plays', 'playing'], why: 'play 是母音＋y，直接加 ed' }] },
      { key: 's6', g: 'diary', en: 'In the afternoon, it rained for two hours.', zh: '下午下了兩個小時的雨。', why: 'rain 直接加 ed',
        blanks: [{ fam: 'v', w: 'rained', opts: ['rained', 'rainned', 'rain', 'raining'], why: 'rain 直接加 ed；it 不能接原形 rain' }] },
      { key: 's7', g: 'diary', en: 'We stayed at home and watched a movie.', zh: '我們待在家裡看了一部電影。', why: 'stay 母音＋y，直接加 ed',
        blanks: [{ fam: 'v', w: 'stayed', opts: ['stayed', 'staied', 'stays', 'staying'], why: 'stay 是母音＋y，直接加 ed（不改 ied）' }] },
      { key: 's8', g: 'diary', en: 'I was tired but very happy that night.', zh: '那天晚上我很累，但是很開心。', why: 'I 配 was',
        blanks: [{ fam: 'be', w: 'was', opts: ['was', 'were', 'is', 'be'], why: 'I 配 was' }] },
      // 人工句：昨天在哪、規則動詞拼法
      { key: 's9', g: 'where', en: 'Where were you after school yesterday?', zh: '你昨天放學後在哪裡？', why: 'you 配 were；問在哪用 Where',
        ask: { prompt: '問問看：你昨天放學後在哪裡', hint: 'Where were …' }, blanks: [{ fam: 'be', w: 'were', opts: ['were', 'was', 'are', 'did'], why: 'you 配 were；yesterday 是過去' }] },
      { key: 's10', g: 'where', en: 'I was at the library with Ben.', zh: '我和 Ben 在圖書館。', why: 'I 配 was',
        blanks: [{ fam: 'be', w: 'was', opts: ['was', 'were', 'are', 'be'], why: 'I 配 was' }] },
      { key: 's11', g: 'where', en: 'Were the students in the classroom at noon yesterday?', zh: '學生們昨天中午在教室嗎？', why: 'the students 兩個以上 → Were 放句首',
        blanks: [{ fam: 'be', w: 'Were', opts: ['Were', 'Was', 'Did', 'Do'], why: 'the students 兩個以上 → Were；說「在」用 be 動詞，不用 did' }] },
      { key: 's12', g: 'where', en: 'They weren\'t in the classroom. They were in the gym.', zh: '他們不在教室，他們在體育館。', why: 'they 的否定 → weren\'t',
        blanks: [{ fam: 'be', w: 'weren\'t', opts: ['weren\'t', 'wasn\'t', 'didn\'t', 'don\'t'], why: 'they 配 were，否定 weren\'t；說「不在」用 be 動詞' }] },
      { key: 's13', g: 'spell', en: 'My brother studied for the math test last night.', zh: '我哥哥昨晚為了數學考試讀書。', why: '子音＋y：study → studied',
        ask: { prompt: '說說看：我哥哥昨晚為了數學考試讀書', hint: 'My brother …' }, blanks: [{ fam: 'v', w: 'studied', opts: ['studied', 'studyed', 'studys', 'studying'], why: 'study 子音＋y 結尾：去 y 加 ied' }] },
      { key: 's14', g: 'spell', en: 'The bus stopped in front of the hospital.', zh: '公車停在醫院前面。', why: 'stop → stopped（重複 p）',
        blanks: [{ fam: 'v', w: 'stopped', opts: ['stopped', 'stoped', 'stop', 'stopping'], why: 'stop 短母音＋一個子音：重複 p 再加 ed' }] },
      { key: 's15', g: 'spell', en: 'We planned a party for our teacher last week.', zh: '我們上星期為老師計畫了一個派對。', why: 'plan → planned（重複 n）',
        blanks: [{ fam: 'v', w: 'planned', opts: ['planned', 'planed', 'plan', 'planning'], why: 'plan 短母音＋一個子音：重複 n 再加 ed' }] },
      { key: 's16', g: 'did', en: 'Did you watch the baseball game on TV yesterday?', zh: '你昨天有看電視上的棒球比賽嗎？', why: 'Did 後面接原形 watch',
        ask: { prompt: '問問看：你昨天有看電視上的棒球比賽嗎', hint: 'Did you …' }, blanks: [{ fam: 'v', w: 'watch', opts: ['watch', 'watched', 'watches', 'watching'], why: 'Did 後面接原形動詞' }] },
      { key: 's17', g: 'did', en: 'Kevin didn\'t call me last night.', zh: 'Kevin 昨晚沒有打電話給我。', why: 'didn\'t 後面接原形 call',
        blanks: [{ fam: 'v', w: 'call', opts: ['call', 'called', 'calls', 'calling'], why: 'didn\'t 後面接原形動詞' }] },
      { key: 's18', g: 'there', en: 'There was a big typhoon in Taiwan last summer.', zh: '去年夏天台灣有一個大颱風。', why: 'a typhoon 一個 → There was',
        blanks: [{ fam: 'be', w: 'was', opts: ['was', 'were', 'is', 'are'], why: '一個颱風、去年夏天 → There was' }] },
      { key: 's19', g: 'there', en: 'There were many people at the night market last Saturday.', zh: '上星期六夜市有很多人。', why: 'many people 兩個以上 → There were',
        ask: { prompt: '說說看：上星期六夜市有很多人', hint: 'There were …' }, blanks: [{ fam: 'be', w: 'were', opts: ['were', 'was', 'is', 'are'], why: 'people 是複數、上星期六是過去 → There were' }] },
      { key: 's20', g: 'spell', en: 'The movie started at seven and ended at nine.', zh: '電影七點開始，九點結束。', why: 'start 直接加 ed',
        blanks: [{ fam: 'v', w: 'started', opts: ['started', 'startted', 'start', 'starting'], why: 'start 直接加 ed；The movie 一個，不能接原形 start' }] },
      { key: 's21', g: 'spell', en: 'We waited for the MRT for ten minutes.', zh: '我們等捷運等了十分鐘。', why: 'wait 直接加 ed',
        blanks: [{ fam: 'v', w: 'waited', opts: ['waited', 'waitted', 'waits', 'waiting'], why: 'wait 直接加 ed（兩個母音後面不重複 t）' }] },
      { key: 's22', g: 'spell', en: 'My sister carried the heavy box for Grandma.', zh: '我姊姊幫奶奶搬那個很重的箱子。', why: '子音＋y：carry → carried',
        blanks: [{ fam: 'v', w: 'carried', opts: ['carried', 'carryed', 'carrys', 'carrying'], why: 'carry 子音＋y 結尾：去 y 加 ied' }] }
    ],
    replies: [
      ...G7.rep.wasWere({ unit: U6, n: 14 }),
      ...G7.rep.pastReg({ unit: U6, n: 10 }),
      { key: 'r1', card: 'r1', q: 'Where were you last Sunday?', cue: '📍 在海邊', en: 'I was at the beach.', wrong: ['I am at the beach.', 'Yes, I was.', 'I were at the beach.'], kind: 'w', why: 'Where were you …? → I was＋地方' },
      { key: 'r2', card: 'r2', q: 'Were you at home last night?', cue: '❌ 不是（在圖書館）', en: 'No, I wasn\'t. I was at the library.', wrong: ['No, I didn\'t. I was at the library.', 'No, I wasn\'t. I am at the library.', 'Yes, I was. I was at the library.'], kind: 'n', why: 'Were you …? 用 was 回答；last night 是過去' },
      { key: 'r3', card: 'r3', q: 'Was the movie good?', cue: '⭕ 好看', en: 'Yes, it was.', wrong: ['Yes, it is.', 'Yes, it did.', 'No, it wasn\'t.'], kind: 'y', why: 'Was 問句用 was 回答' },
      { key: 'r4', card: 'r4', q: 'Did you clean your room yesterday?', cue: '⭕ 有', en: 'Yes, I did.', wrong: ['Yes, I was.', 'Yes, I do.', 'No, I didn\'t.'], kind: 'y', why: 'Did 問句用 did 回答' },
      { key: 'r5', card: 'r5', q: 'Was Amy at school yesterday?', cue: '❌ 不是（生病在家）', en: 'No, she wasn\'t. She was sick at home.', wrong: ['No, she isn\'t. She was sick at home.', 'No, she didn\'t. She was sick at home.', 'No, he wasn\'t. She was sick at home.'], kind: 'n', why: 'Amy 是女生 → she；Was 問句用 wasn\'t 回答' },
      { key: 'r6', card: 'r6', q: 'Were there any eggs in the kitchen?', cue: '⭕ 有', en: 'Yes, there were.', wrong: ['Yes, there was.', 'Yes, they were.', 'Yes, it was.'], kind: 'y', why: 'Were there …? → Yes, there were.' },
      { key: 'r7', card: 'r7', q: 'Was there a test yesterday?', cue: '❌ 沒有', en: 'No, there wasn\'t.', wrong: ['No, there weren\'t.', 'No, it isn\'t.', 'No, there didn\'t.'], kind: 'n', why: 'Was there …? → No, there wasn\'t.' },
      { key: 'r8', card: 'r8', q: 'Did Ben and Tom play basketball after school yesterday?', cue: '⭕ 有', en: 'Yes, they did.', wrong: ['Yes, they were.', 'Yes, he did.', 'Yes, they do.'], kind: 'y', why: 'Ben and Tom 兩個人 → they；Did 問句用 did 回答' },
      { key: 'r9', card: 'r9', q: 'How was your weekend?', cue: '😊 很棒', en: 'It was great.', wrong: ['It is great.', 'It were great.', 'Yes, it was.'], kind: 'w', why: 'How was …? 問過得怎樣 → It was＋形容詞' },
      { key: 'r10', card: 'r10', q: 'Were you busy yesterday?', cue: '⭕ 是（在家幫忙）', en: 'Yes, I was. I helped my mom at home.', wrong: ['Yes, I were. I helped my mom at home.', 'Yes, I did. I helped my mom at home.', 'Yes, I am. I helped my mom at home.'], kind: 'y', why: 'Were you …? → Yes, I was.' },
      { key: 'r11', card: 'r11', q: 'Where was your cat an hour ago?', cue: '📍 在沙發下面', en: 'It was under the sofa.', wrong: ['It is under the sofa.', 'It were under the sofa.', 'Yes, it was.'], kind: 'w', why: 'an hour ago 是過去 → It was＋地方' },
      { key: 'r12', card: 'r12', q: 'Did it rain in Taipei yesterday?', cue: '❌ 沒有（是晴天）', en: 'No, it didn\'t. It was sunny.', wrong: ['No, it wasn\'t. It was sunny.', 'No, it doesn\'t. It was sunny.', 'Yes, it did. It was sunny.'], kind: 'n', why: 'Did 問句用 didn\'t 回答' }
    ],
    dialog: {
      lines: [
        { en: 'Hi, Lily. Where were you yesterday?', zh: '嗨，Lily。你昨天在哪裡？' },
        { en: 'I was at my aunt\'s house in Tainan.', zh: '我在台南的阿姨家。' },
        { en: 'Was it fun?', zh: '好玩嗎？' },
        { en: 'Yes, it was. We visited an old temple.', zh: '好玩。我們參觀了一座老廟。' },
        { en: 'That sounds nice. Was the weather good?', zh: '聽起來很棒。天氣好嗎？' },
        { en: 'No, it wasn\'t. It rained in the afternoon.', zh: '不好，下午下雨了。' },
        { en: 'Oh, no. I stayed at home all day.', zh: '喔，真糟。我整天都待在家裡。' },
        { en: 'Did you play computer games?', zh: '你有玩電腦遊戲嗎？' },
        { en: 'No, I didn\'t. I studied for the English test.', zh: '沒有，我在準備英文考試。' },
        { en: 'Wow, you worked hard!', zh: '哇，你好用功！' },
        { en: 'Thanks. There was a lot of homework, too.', zh: '謝謝。功課也很多。' },
        { en: 'Let\'s study together after school today.', zh: '我們今天放學後一起讀書吧。' }
      ],
      choose: [
        { id: 'c1', prompt: '朋友問 Where were you last night?，你昨晚在圖書館，你會說：', options: ['I was at the library.', 'I am at the library.', 'I were at the library.', 'Yes, I was.'], answer: 'I was at the library.', why: '問過去在哪 → I was＋地方' },
        { id: 'c2', prompt: 'Did you watch TV last night?', sub: '你昨晚沒看電視，選出最適合的回答', options: ['No, I didn\'t.', 'No, I wasn\'t.', 'No, I don\'t.', 'Yes, I did.'], answer: 'No, I didn\'t.', why: 'Did 問句用 didn\'t 回答' },
        { id: 'c3', prompt: '你想問朋友週末過得怎麼樣，你會說：', options: ['How was your weekend?', 'How were your weekend?', 'Where was your weekend?', 'Who was your weekend?'], answer: 'How was your weekend?', why: '問過得怎樣用 How；weekend 一個 → was' },
        { id: 'c4', prompt: 'Was there any milk in the kitchen?', sub: '廚房裡沒有牛奶，選出最適合的回答', options: ['No, there wasn\'t.', 'No, there weren\'t.', 'No, it wasn\'t.', 'Yes, there was.'], answer: 'No, there wasn\'t.', why: 'Was there …? → No, there wasn\'t.' }
      ]
    },
    ed: G7.ed({ unit: U6 }),   // -ed 念法分類 12 題（/t/ /d/ /ɪd/ 各 4，FORMAT §2-6）
    read: [
      { n: 1, title: 'A Rainy Saturday', body: [
        'Last Saturday __(1)__ a rainy day.', 'My family stayed at home all day.', 'In the morning, my dad __(2)__ noodles for us.', 'They were hot and very good.',
        'After lunch, my sister and I __(3)__ an old box in the living room.', 'There __(4)__ many old photos in it.', 'We looked at the photos and laughed a lot.',
        'In one photo, my mom was only ten years old.', 'She was very cute.', 'In the evening, the rain stopped.', 'We walked to the park and played with our dog.', 'It was a quiet but happy day.'],
      qs: [
        { q: 'Which word goes in (1)?', opts: ['was', 'were', 'is', 'are'], a: 0, ev: 0, why: 'Last Saturday 是過去，主詞是一天（單數）→ was' },
        { q: 'Which word goes in (2)?', opts: ['cooks', 'cooking', 'cooked', 'cook'], a: 2, ev: 2, why: '整篇說上星期六的事，my dad 一個人 → 過去式 cooked' },
        { q: 'Which word goes in (3)?', opts: ['opening', 'opened', 'opens', 'open'], a: 1, ev: 4, why: '過去的事 → opened（open 直接加 ed）' },
        { q: 'Which word goes in (4)?', opts: ['was', 'is', 'are', 'were'], a: 3, ev: 5, why: 'many old photos 是複數，過去 → There were' }
      ] },
      { n: 2, title: 'Kevin\'s Diary', body: [
        'Sunday, May 12', 'Today I visited my grandpa and grandma in Hualien.', 'We arrived at their house at ten in the morning.', 'My grandma was in the garden.',
        'She planted some tomatoes there last month.', 'I helped her water the plants.', 'After lunch, Grandpa and I walked to the beach.', 'The sea was blue, and the wind was cool.',
        'We picked up some trash on the beach, too.', 'In the evening, I was tired, but I was very happy.', 'I really enjoyed this day.'],
      qs: [
        { q: 'Who did Kevin visit on Sunday?', opts: ['His classmates.', 'His grandpa and grandma.', 'His teacher.', 'His cousins.'], a: 1, ev: 1, why: '第 2 句說他去花蓮看爺爺奶奶。' },
        { q: 'Where was Kevin\'s grandma when he arrived?', opts: ['At the beach.', 'In the kitchen.', 'In the garden.', 'At the train station.'], a: 2, ev: 3, why: '第 4 句說奶奶在花園裡。' },
        { q: 'What did Kevin and his grandpa do at the beach?', opts: ['They helped clean the beach.', 'They played in the sea.', 'They played volleyball.', 'They planted tomatoes.'], a: 0, ev: 8, why: '第 9 句說他們在海邊撿垃圾，等於幫忙清理海灘。' },
        { q: 'How did Kevin feel about the day?', opts: ['He was angry.', 'He was bored.', 'He was sick.', 'He liked it a lot.'], a: 3, ev: 10, why: '最後一句說他真的很享受這一天（enjoyed）。' }
      ] },
      { n: 3, title: 'Class 7B Clean-Up Day', body: [
        'Last Friday, our class cleaned the park near our school.', 'Here is our plan for the day.', '8:00 a.m. We waited at the school gate.', '8:30 a.m. We walked to the park together.',
        '9:00 a.m. The boys picked up trash, and the girls cleaned the benches.', '10:30 a.m. We washed our hands and rested under the trees.', '11:00 a.m. We returned to school.',
        'There were ten bags of trash in all.', 'Our teacher, Mr. Wang, thanked everyone.', 'It was hard work, but everyone smiled.'],
      qs: [
        { q: 'When did the class walk to the park?', opts: ['At 8:00 a.m.', 'At 8:30 a.m.', 'At 9:00 a.m.', 'At 11:00 a.m.'], a: 1, ev: 3, why: '8:30 a.m. 那一行說他們一起走到公園。' },
        { q: 'What did the girls do?', opts: ['They cleaned the benches.', 'They picked up trash.', 'They washed the cars.', 'They planted trees.'], a: 0, ev: 4, why: '9:00 a.m. 那一行說女生清理長椅。' },
        { q: 'How many bags of trash were there?', opts: ['Two.', 'Eight.', 'Ten.', 'Eleven.'], a: 2, ev: 7, why: '倒數第 3 句說一共有十袋垃圾。' },
        { q: 'Which is TRUE about the clean-up day?', opts: ['It rained in the morning.', 'The students stayed at school all day.', 'Mr. Wang was not happy.', 'The students worked for about three hours.'], a: 3, ev: 6, why: '8:00 出發、11:00 回學校，大約三個小時。' }
      ] }
    ],
    patterns: ['was-were', 'where-were-you', 'where-were-you-yesterday', 'were-you-at-yesterday', 'there-was', 'ago-last', 'how-was', 'did-you'],
    grammar: ['past-be', 'past']
  });

  // ================= 七下 Unit 7 What Did You Do?（不規則動詞過去式、Did…?、What／Where did…?）=================
  const U7 = 'en-g7b-u7';
  G7.unit({
    id: U7,
    gram: [
      { h: '不規則動詞過去式要背', rules: ['go → went、come → came、eat → ate、drink → drank', 'have → had、do → did、make → made、take → took', 'see → saw、buy → bought、write → wrote、get → got', 'read → read（拼法一樣，念成 /rɛd/）'],
        ex: [{ en: 'We went to Hualien last summer.', zh: '我們去年夏天去了花蓮。' }, { en: 'I ate a big breakfast this morning.', zh: '我今天早上吃了一頓豐盛的早餐。' }],
        tip: '不規則動詞不能加 ed：goed、eated、buyed 都是錯的。' },
      { h: '分組背比較快', rules: ['不變：cut → cut、put → put、hit → hit、read → read', '-ought／-aught：buy → bought、bring → brought、catch → caught、teach → taught', 'i → a：sing → sang、drink → drank、swim → swam、begin → began', '-ew：fly → flew、draw → drew、grow → grew、know → knew'] },
      { h: 'Did 問句與 didn\'t 否定', rules: ['問句：Did＋主詞＋原形動詞？→ Did you go to the zoo?', '簡答：Yes, I did.／No, I didn\'t.', '否定：didn\'t＋原形動詞 → I didn\'t eat breakfast.', '不分人稱：he、she、they 都用 did'],
        ex: [{ en: 'Did Tom buy a new bike?', zh: 'Tom 買了新的腳踏車嗎？' }, { en: 'No, he didn\'t.', zh: '不，他沒有。' }],
        tip: 'did 已經表示過去，後面動詞回到原形：Did you went → Did you go。' },
      { h: 'What／Where／When did…?', rules: ['What did you do last weekend? → I went to the beach.', 'Where did you go? → I went to Kenting.', 'When did you get home? → I got home at seven.', '回答用過去式，不用 did'],
        ex: [{ en: 'What did you buy at the night market?', zh: '你在夜市買了什麼？' }] }
    ],
    errs: [
      { wrong: 'Did you went to the park?', right: 'Did you go to the park?', why: 'Did 後面接原形動詞' },
      { wrong: 'I didn\'t ate breakfast.', right: 'I didn\'t eat breakfast.', why: 'didn\'t 後面接原形動詞' },
      { wrong: 'He goed to school by bus.', right: 'He went to school by bus.', why: 'go 是不規則動詞，過去式是 went' },
      { wrong: 'We buyed some bread.', right: 'We bought some bread.', why: 'buy 的過去式是 bought' },
      { wrong: 'Did you see the movie? Yes, I do.', right: 'Yes, I did.', why: 'Did 問句用 did 回答' }
    ],
    sents: [
      // 分三組叫，避免 eat＋食物組合太多把句子洗成「吃香蕉」；不用 come／have／drink／run／sleep（配上 last week 會變成「上星期沒回家／沒吃晚餐／沒喝水」這種怪句）；合成一次呼叫會換 pre → 題 id 全變，所以保留三組
      ...G7.gen.pastIrr({ unit: U7, n: 16, pre: 'pi1', verbs: ['go', 'ride', 'swim', 'fly'] }),
      ...G7.gen.pastIrr({ unit: U7, n: 26, pre: 'pi2', verbs: ['buy', 'make', 'take', 'see', 'read', 'write', 'draw', 'sing'] }),
      ...G7.gen.pastIrr({ unit: U7, n: 6, pre: 'pi3', verbs: ['eat'] }),
      ...G7.gen.pastReg({ unit: U7, n: 6, pre: 'pr7', forms: ['q', 'neg'] }),
      // 人工句：旅遊分享（去花蓮）
      { key: 't1', g: 'trip', en: 'Last summer, my family took a trip to Hualien.', zh: '去年夏天，我們全家去花蓮旅行。', why: 'take → took',
        ask: { prompt: '說說看：去年夏天我們全家去花蓮旅行', hint: 'Last summer …' }, blanks: [{ fam: 'v', w: 'took', opts: ['took', 'taked', 'taking', 'tooked'], why: 'take 的過去式是 took' }] },
      { key: 't2', g: 'trip', en: 'We went there by train.', zh: '我們搭火車去那裡。', why: 'go → went',
        blanks: [{ fam: 'v', w: 'went', opts: ['went', 'goed', 'goes', 'going'], why: 'go 的過去式是 went；we 不配 goes' }] },
      { key: 't3', g: 'trip', en: 'We saw the blue sea and high mountains.', zh: '我們看到藍色的大海和高山。', why: 'see → saw',
        blanks: [{ fam: 'v', w: 'saw', opts: ['saw', 'seed', 'sees', 'seeing'], why: 'see 的過去式是 saw' }] },
      { key: 't4', g: 'trip', en: 'My brother swam in the sea for an hour.', zh: '我哥哥在海裡游了一個小時。', why: 'swim → swam',
        blanks: [{ fam: 'v', w: 'swam', opts: ['swam', 'swimmed', 'swim', 'swimming'], why: 'swim 的過去式是 swam；my brother 不能接原形 swim' }] },
      { key: 't5', g: 'trip', en: 'At noon, we ate fresh fish near the sea.', zh: '中午我們在海邊吃了新鮮的魚。', why: 'eat → ate',
        ask: { prompt: '說說看：中午我們在海邊吃了新鮮的魚', hint: 'At noon …' }, blanks: [{ fam: 'v', w: 'ate', opts: ['ate', 'eated', 'eats', 'eating'], why: 'eat 的過去式是 ate' }] },
      { key: 't6', g: 'trip', en: 'I bought a cute toy bear for my best friend.', zh: '我買了一隻可愛的玩具熊給我最好的朋友。', why: 'buy → bought',
        blanks: [{ fam: 'v', w: 'bought', opts: ['bought', 'buyed', 'buys', 'buying'], why: 'buy 的過去式是 bought' }] },
      { key: 't7', g: 'trip', en: 'Did you take any pictures there?', zh: '你在那裡有拍照嗎？', why: 'Did 後面接原形 take',
        blanks: [{ fam: 'v', w: 'take', opts: ['take', 'took', 'takes', 'taking'], why: 'Did 後面接原形動詞' }] },
      { key: 't8', g: 'trip', en: 'Yes, I took a lot of pictures.', zh: '有，我拍了很多照片。', why: 'take → took',
        blanks: [{ fam: 'v', w: 'took', opts: ['took', 'taked', 'takes', 'taking'], why: 'take 的過去式是 took' }] },
      { key: 't9', g: 'trip', en: 'We didn\'t go to the beach because it was windy.', zh: '因為風很大，我們沒有去海邊。', why: 'didn\'t 後面接原形 go',
        ask: { prompt: '說說看：因為風很大，我們沒有去海邊', hint: 'We didn\'t …' }, blanks: [{ fam: 'v', w: 'go', opts: ['go', 'went', 'goes', 'to go'], why: 'didn\'t 後面接原形動詞' }] },
      { key: 't10', g: 'trip', en: 'We came home on Sunday night.', zh: '我們星期日晚上回到家。', why: 'come → came',
        blanks: [{ fam: 'v', w: 'came', opts: ['came', 'comed', 'comes', 'coming'], why: 'come 的過去式是 came' }] },
      // 人工句：原創小故事（小鳥和懶貓）
      { key: 'f1', g: 'story', en: 'One cold morning, a little bird found some rice on a farm.', zh: '一個寒冷的早上，一隻小鳥在農場找到一些米。', why: 'find → found',
        blanks: [{ fam: 'v', w: 'found', opts: ['found', 'finded', 'find', 'finding'], why: 'find 的過去式是 found' }] },
      { key: 'f2', g: 'story', en: 'She took the rice home to her babies.', zh: '她把米帶回家給她的寶寶。', why: 'take → took',
        blanks: [{ fam: 'v', w: 'took', opts: ['took', 'taked', 'take', 'taking'], why: 'take 的過去式是 took；she 不能接原形 take' }] },
      { key: 'f3', g: 'story', en: 'A lazy cat saw her and laughed.', zh: '一隻懶惰的貓看到她，笑了出來。', why: 'see → saw',
        blanks: [{ fam: 'v', w: 'saw', opts: ['saw', 'seed', 'see', 'seeing'], why: 'see 的過去式是 saw' }] },
      { key: 'f4', g: 'story', en: 'The cat slept all day and didn\'t look for food.', zh: '那隻貓整天睡覺，沒有去找食物。', why: 'sleep → slept',
        blanks: [{ fam: 'v', w: 'slept', opts: ['slept', 'sleeped', 'sleep', 'sleeping'], why: 'sleep 的過去式是 slept' }] },
      { key: 'f5', g: 'story', en: 'In winter, the cat had nothing to eat.', zh: '到了冬天，那隻貓沒有東西吃。', why: 'have → had',
        blanks: [{ fam: 'v', w: 'had', opts: ['had', 'haved', 'have', 'having'], why: 'have 的過去式是 had' }] },
      { key: 'f6', g: 'story', en: 'The kind bird gave him some rice.', zh: '好心的小鳥給了他一些米。', why: 'give → gave',
        blanks: [{ fam: 'v', w: 'gave', opts: ['gave', 'gived', 'give', 'giving'], why: 'give 的過去式是 gave' }] },
      { key: 'f7', g: 'story', en: 'The cat said thank you and learned a lesson.', zh: '那隻貓說了謝謝，也學到了一課。', why: 'say → said',
        blanks: [{ fam: 'v', w: 'said', opts: ['said', 'sayed', 'say', 'saying'], why: 'say 的過去式是 said' }] },
      // 人工句：What／Where／Who…?
      { key: 'o1', g: 'wh', en: 'What did you do last weekend?', zh: '你上週末做了什麼？', why: 'What did＋主詞＋原形 do',
        ask: { prompt: '問問看：你上週末做了什麼', hint: 'What did …' }, blanks: [{ fam: 'do', w: 'did', opts: ['did', 'do', 'does', 'was'], why: 'last weekend 是過去 → did' }] },
      { key: 'o2', g: 'wh', en: 'I rode my bike to the river with my dad.', zh: '我和爸爸騎腳踏車到河邊。', why: 'ride → rode',
        blanks: [{ fam: 'v', w: 'rode', opts: ['rode', 'rided', 'rides', 'riding'], why: 'ride 的過去式是 rode' }] },
      { key: 'o3', g: 'wh', en: 'Where did you go during the summer vacation?', zh: '你暑假去了哪裡？', why: 'did 後面接原形 go',
        blanks: [{ fam: 'v', w: 'go', opts: ['go', 'went', 'goes', 'going'], why: 'did 後面接原形動詞' }] },
      { key: 'o4', g: 'wh', en: 'I didn\'t eat breakfast this morning, so I was hungry.', zh: '我今天早上沒吃早餐，所以很餓。', why: 'didn\'t 後面接原形 eat',
        blanks: [{ fam: 'v', w: 'eat', opts: ['eat', 'ate', 'eats', 'eating'], why: 'didn\'t 後面接原形動詞' }] },
      { key: 'o5', g: 'wh', en: 'Who wrote this letter to you?', zh: '誰寫了這封信給你？', why: 'write → wrote',
        blanks: [{ fam: 'v', w: 'wrote', opts: ['wrote', 'writed', 'write', 'writing'], why: 'write 的過去式是 wrote' }] },
      { key: 'o6', g: 'wh', en: 'My mom made a big cake for my birthday last year.', zh: '去年我生日時，媽媽做了一個大蛋糕。', why: 'make → made',
        ask: { prompt: '說說看：去年我生日時媽媽做了一個大蛋糕', hint: 'My mom …' }, blanks: [{ fam: 'v', w: 'made', opts: ['made', 'maked', 'make', 'making'], why: 'make 的過去式是 made' }] },
      { key: 'o7', g: 'wh', en: 'Tom got up late and ran to school.', zh: 'Tom 起床晚了，跑步去學校。', why: 'run → ran',
        blanks: [{ fam: 'v', w: 'ran', opts: ['ran', 'runned', 'running', 'run'], why: 'run 的過去式是 ran（前面 got 也是過去式）' }] },
      { key: 'o8', g: 'wh', en: 'We met a friendly dog in the park yesterday.', zh: '我們昨天在公園遇到一隻友善的狗。', why: 'meet → met',
        blanks: [{ fam: 'v', w: 'met', opts: ['met', 'meeted', 'meets', 'meeting'], why: 'meet 的過去式是 met' }] }
    ],
    replies: [
      ...G7.rep.pastIrr({ unit: U7, n: 28 }),
      { key: 'r1', card: 'r1', q: 'What did you do last Sunday?', cue: '🚲 騎腳踏車', en: 'I rode my bike in the park.', wrong: ['I rided my bike in the park.', 'Yes, I did.', 'I ride my bike in the park.'], kind: 'w', why: 'What did you do …? → 用過去式回答（ride → rode）' },
      { key: 'r2', card: 'r2', q: 'Did you go to the night market last night?', cue: '⭕ 有', en: 'Yes, I did.', wrong: ['Yes, I do.', 'Yes, I was.', 'No, I didn\'t.'], kind: 'y', why: 'Did 問句用 did 回答' },
      { key: 'r3', card: 'r3', q: 'Where did you go last summer?', cue: '📍 日本', en: 'I went to Japan with my family.', wrong: ['I go to Japan with my family.', 'I goed to Japan with my family.', 'Yes, I went to Japan.'], kind: 'w', why: 'Where did you go …? → I went to＋地方' },
      { key: 'r4', card: 'r4', q: 'What did Amy buy at the bookstore?', cue: '📚 兩本書', en: 'She bought two books.', wrong: ['She buyed two books.', 'She buys two books.', 'Yes, she did.'], kind: 'w', why: 'buy 的過去式是 bought' },
      { key: 'r5', card: 'r5', q: 'Did Ben eat his lunch?', cue: '❌ 沒有（不餓）', en: 'No, he didn\'t. He wasn\'t hungry.', wrong: ['No, he doesn\'t. He wasn\'t hungry.', 'No, he wasn\'t. He wasn\'t hungry.', 'No, she didn\'t. He wasn\'t hungry.'], kind: 'n', why: 'Ben 是男生 → he；Did 問句用 didn\'t 回答' },
      { key: 'r6', card: 'r6', q: 'Who made these cookies?', cue: '👧 我姊姊', en: 'My sister made them.', wrong: ['My sister maked them.', 'My sister make them.', 'Yes, she did.'], kind: 'w', why: 'Who made …? → 某人＋made' },
      { key: 'r7', card: 'r7', q: 'When did you get home?', cue: '🕖 七點', en: 'I got home at seven.', wrong: ['I get home at seven.', 'I getted home at seven.', 'I got home on seven.'], kind: 'w', why: 'get 的過去式是 got；幾點用 at' },
      { key: 'r8', card: 'r8', q: 'Did you see the stars last night?', cue: '⭕ 有，很多', en: 'Yes, I saw a lot of stars.', wrong: ['Yes, I seed a lot of stars.', 'Yes, I see a lot of stars.', 'Yes, I did see a lot of star.'], kind: 'y', why: 'see 的過去式是 saw' },
      { key: 'r9', card: 'r9', q: 'What did the little bird find?', cue: '🍚 一些米', en: 'She found some rice.', wrong: ['She finded some rice.', 'She finds some rice.', 'Yes, she found.'], kind: 'w', why: 'find 的過去式是 found' },
      { key: 'r10', card: 'r10', q: 'Did your parents drive to Taichung?', cue: '❌ 沒有（搭火車）', en: 'No, they didn\'t. They took the train.', wrong: ['No, they don\'t. They took the train.', 'No, they didn\'t. They take the train.', 'No, they weren\'t. They took the train.'], kind: 'n', why: 'Did 問句用 didn\'t 回答；後面說過去的事用 took' },
      { key: 'r11', card: 'r11', q: 'What did you have for dinner?', cue: '🥟 水餃', en: 'I had dumplings.', wrong: ['I haved dumplings.', 'I have dumplings.', 'Yes, I had.'], kind: 'w', why: 'have 的過去式是 had' },
      { key: 'r12', card: 'r12', q: 'Did you finish your homework?', cue: '⭕ 有（一小時前）', en: 'Yes, I did. I finished it an hour ago.', wrong: ['Yes, I do. I finished it an hour ago.', 'Yes, I did. I finish it an hour ago.', 'Yes, I was. I finished it an hour ago.'], kind: 'y', why: 'Did 問句用 did 回答；an hour ago 是過去 → finished' }
    ],
    dialog: {
      lines: [
        { en: 'Hi, Eric. How was your trip to Yilan?', zh: '嗨，Eric。你的宜蘭之旅怎麼樣？' },
        { en: 'It was great! I went there with my cousins.', zh: '很棒！我和表兄弟一起去的。' },
        { en: 'What did you do there?', zh: '你們在那裡做了什麼？' },
        { en: 'We rode bikes along the river.', zh: '我們沿著河邊騎腳踏車。' },
        { en: 'Did you go to the hot spring, too?', zh: '你們也有去泡溫泉嗎？' },
        { en: 'Yes, we did. The water was very warm.', zh: '有啊。水很溫暖。' },
        { en: 'Sounds nice. Did you eat anything special?', zh: '聽起來很棒。你們有吃什麼特別的嗎？' },
        { en: 'Yes, we ate a lot of fresh fish.', zh: '有，我們吃了很多新鮮的魚。' },
        { en: 'Did you buy anything for me?', zh: '你有買什麼給我嗎？' },
        { en: 'Of course. I got you this cap.', zh: '當然有。我買了這頂帽子給你。' },
        { en: 'Wow, thank you so much!', zh: '哇，太謝謝你了！' },
        { en: 'You\'re welcome. Let\'s go there together next time.', zh: '不客氣。下次我們一起去吧。' }
      ],
      choose: [
        { id: 'c1', prompt: 'Did you go to the zoo yesterday?', sub: '你昨天沒去，選出最適合的回答', options: ['No, I didn\'t.', 'No, I don\'t.', 'No, I wasn\'t.', 'No, I went.'], answer: 'No, I didn\'t.', why: 'Did 問句用 didn\'t 回答' },
        { id: 'c2', prompt: '你想問朋友上週末做了什麼，你會說：', options: ['What did you do last weekend?', 'What do you do last weekend?', 'What did you did last weekend?', 'What were you do last weekend?'], answer: 'What did you do last weekend?', why: '問過去做了什麼：What did＋主詞＋原形 do' },
        { id: 'c3', prompt: 'What did you buy?', sub: '你買了一本漫畫，選出最適合的回答', options: ['I bought a comic book.', 'I buyed a comic book.', 'I buy a comic book.', 'Yes, I bought it.'], answer: 'I bought a comic book.', why: 'buy 的過去式是 bought；What 問句不用 Yes 回答' },
        { id: 'c4', prompt: '朋友說 I lost my wallet yesterday.（我昨天弄丟了錢包），你會說：', options: ['Oh, I\'m sorry to hear that.', 'Good for you!', 'Yes, you did.', 'You\'re welcome.'], answer: 'Oh, I\'m sorry to hear that.', why: '聽到不好的事 → I\'m sorry to hear that.' }
      ]
    },
    read: [
      { n: 1, title: 'A Day at the Farm', body: [
        'Last Sunday, my class __(1)__ to a farm in Yilan by bus.', 'The farmer, Mr. Lin, showed us around his farm.', 'Then we __(2)__ some vegetables with him.',
        'I picked two big tomatoes and ate one right away.', 'It was sweet and fresh.', 'At noon, we __(3)__ lunch under a big tree.',
        'After lunch, some students rode bikes, and others fed the ducks.', 'I __(4)__ a lot of pictures of the farm.', 'We came back to school at five.',
        'It was a long day, but we all had a great time.'],
      qs: [
        { q: 'Which word goes in (1)?', opts: ['goed', 'went', 'goes', 'going'], a: 1, ev: 0, why: 'Last Sunday 是過去，go 的過去式是 went' },
        { q: 'Which word goes in (2)?', opts: ['plant', 'planting', 'plants', 'planted'], a: 3, ev: 2, why: '過去的事 → planted（plant 直接加 ed）' },
        { q: 'Which word goes in (3)?', opts: ['had', 'haved', 'has', 'having'], a: 0, ev: 5, why: 'have 的過去式是 had' },
        { q: 'Which word goes in (4)?', opts: ['taked', 'takes', 'took', 'taking'], a: 2, ev: 7, why: 'take 的過去式是 took' }
      ] },
      { n: 2, title: 'The Mouse and the Cheese', body: [
        'Long ago, a little mouse lived near a river.', 'One day, he found a big piece of cheese under a tree.', 'He was very happy, but the cheese was too heavy for him.',
        'He asked a rabbit for help, but the rabbit just ran away.', 'Then an old turtle came by.', 'She was slow, but she was strong.',
        'She put the cheese on her back and walked with the mouse.', 'It took them three hours, and they got to his home at night.',
        'The mouse shared the cheese with the turtle.', 'After that day, they were best friends.'],
      qs: [
        { q: 'What is the story mainly about?', opts: ['A rabbit found some cheese.', 'A turtle helped a mouse, and they were friends after that.', 'A mouse lived in a river.', 'A turtle was afraid of a mouse.'], a: 1, ev: 9, why: '烏龜幫老鼠搬起司，最後他們成了好朋友。' },
        { q: 'Why did the mouse need help?', opts: ['He was lost.', 'He was sick.', 'The river was too deep.', 'The cheese was too heavy.'], a: 3, ev: 2, why: '第 3 句說起司對他來說太重了。' },
        { q: 'In sentence 6, who is "She"?', opts: ['The turtle.', 'The mouse.', 'The rabbit.', 'The cheese.'], a: 0, ev: 4, why: '前一句提到一隻老烏龜，She 指的是烏龜。' },
        { q: 'What can we learn from the story?', opts: ['Rabbits are always kind.', 'Cheese is bad for mice.', 'A slow friend can be a good helper.', 'We should not eat cheese.'], a: 2, ev: 6, why: '烏龜走得慢，卻把起司背回家，慢的朋友也能幫大忙。' }
      ] },
      { n: 3, title: 'An E-mail from Amy', body: [
        'Hi Grace,', 'How are you?', 'Last weekend, my family and I went to Kenting.', 'On Saturday, we swam in the sea and played on the beach.',
        'My little brother found a beautiful stone.', 'In the evening, we ate dinner at a night market.', 'I tried a lot of different snacks.',
        'On Sunday, it was very hot, so we stayed in the hotel all morning.', 'In the afternoon, we drove home.', 'I bought you a small gift.',
        'I can give it to you at school on Monday.', 'Love,', 'Amy'],
      qs: [
        { q: 'Where did Amy go last weekend?', opts: ['To Kenting.', 'To Yilan.', 'To Japan.', 'To a farm.'], a: 0, ev: 2, why: '第 3 句說她和家人去了墾丁。' },
        { q: 'What did Amy\'s brother find?', opts: ['A snack.', 'A gift.', 'A stone.', 'A fish.'], a: 2, ev: 4, why: '第 5 句說弟弟找到一顆漂亮的石頭（stone）。' },
        { q: 'Why did they stay in the hotel on Sunday morning?', opts: ['It was rainy.', 'It was very hot.', 'They were sick.', 'They were tired.'], a: 1, ev: 7, why: '第 8 句說星期日很熱，所以早上待在旅館。' },
        { q: 'What does Amy want to give Grace on Monday?', opts: ['A letter.', 'A stone.', 'A ticket.', 'A small gift from Amy.'], a: 3, ev: 10, why: 'Amy 說買了小禮物，星期一在學校給她。' }
      ] }
    ],
    patterns: ['did-you', 'didnt', 'did-he', 'what-did-you-do', 'what-did-you-do-last-night', 'where-did-you-go', 'when-did-you', 'did-you-last-night'],
    grammar: ['past']
  });
})();
