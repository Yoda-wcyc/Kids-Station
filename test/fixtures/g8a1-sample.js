/* 國二英文樣本單元 en-g8a-u1 Sunny Days, Rainy Days —— E8-0 殼的範例（2026-12-03；格式照 data/TEXTBOOK_G7_FORMAT.md，國二差異見 G8_ENGLISH_SPEC §10）
   用途：給 E8-2～E8-7（單元包）、E8-L（聽力）照著寫；test/j2-english.test.js 用它跑 --unit 全部檢查（node test/j2-english.test.js --sample）。
   E8-1 的新模板（rainSnow、dative、possPron…）還沒交，所以這裡只用國一模板＋人工句示範；E8-2 正式寫 data/textbook-g8-a1.js 時把人工的授與動詞、
   rain／snow 句換成／加上 E8-1 的模板。人工內容全部原創；這是範例，不是正式內容（正式檔可以改寫、可以照抄這裡自己寫的句子）。
   題數（G7.count）：約 420 題（§11-1 每單元 421 ±15%）。 */
(function () {
  'use strict';
  const G7 = window.G7, U = 'en-g8a-u1';
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  G7.unit({
    id: U,
    gram: [
      { h: '天氣的三種說法', rules: ['形容詞：It is rainy today.／It was snowy.', '動詞：It rains a lot in May.／It snowed last night.（要配時態）', '名詞：There is a lot of rain in June.（rain、snow 不可數，不加 s）', '問過去的天氣：How was the weather …? → It was＋形容詞'],
        ex: [{ en: 'It snowed on the mountain last winter.', zh: '去年冬天山上下雪了。' }, { en: 'There was a lot of rain in Yilan last week.', zh: '上星期宜蘭下了很多雨。' }], tip: 'rain、snow 當動詞要看時間改時態；當名詞前面用 a lot of。' },
      { h: '授與動詞：給誰什麼', rules: ['give／send／show／tell／teach／lend＋人＋物＝物＋to＋人', 'buy／make／cook／get＋人＋物＝物＋for＋人', '物是 it／them 時只能用第二種：Give it to me.（不說 Give me it.）'],
        ex: [{ en: 'My aunt sent me a postcard.', zh: '我阿姨寄給我一張明信片。' }, { en: 'Grandma cooked noodles for us.', zh: '奶奶煮麵給我們吃。' }], tip: '先問自己：是「交給」（to）還是「替他做、替他買」（for）？' },
      { h: '所有格代名詞', rules: ['mine＝my＋名詞、yours＝your＋名詞、his、hers、ours、theirs', '所有格代名詞後面不再接名詞：This cap is mine.', '主詞是複數就用 are：The gloves are hers.'],
        ex: [{ en: 'This raincoat is mine, and that one is yours.', zh: '這件雨衣是我的，那件是你的。' }], tip: 'my 後面一定有名詞；mine 後面一定沒有。' }
    ],
    errs: [
      { wrong: 'It was rain yesterday.', right: 'It rained yesterday.／It was rainy yesterday.', why: 'rain 是名詞或動詞；說「下雨的」要用形容詞 rainy，或直接用動詞 rained' },
      { wrong: 'Give me it.', right: 'Give it to me.', why: '直接受詞是 it／them 時，要用「物＋to＋人」' },
      { wrong: 'This is mine book.', right: 'This is my book.／This book is mine.', why: 'mine 後面不接名詞' },
      { wrong: 'My mom bought a gift to her.', right: 'My mom bought a gift for her.', why: 'buy 是「替人買」，用 for' },
      { wrong: 'There were a lot of snows.', right: 'There was a lot of snow.', why: 'snow 當名詞不可數，不加 s、配 was' }
    ],
    sents: [
      ...G7.gen.weather({ unit: U, n: 8 }),
      ...G7.gen.wasWere({ unit: U, n: 10 }),
      ...G7.gen.whose({ unit: U, n: 8 }),
      ...G7.gen.pastIrr({ unit: U, n: 8, verbs: ['buy', 'make', 'take', 'see', 'go'] }),
      S('s1', 'rain', 'It rained all day in Yilan last Monday.', '上星期一宜蘭下了一整天的雨。', 'rained', ['rain', 'rains', 'rainy'], 'rain 當動詞；last Monday 是過去 → rained', 1),
      S('s2', 'rain', 'There was a lot of snow on the mountain last winter.', '去年冬天山上有很多雪。', 'snow', ['snows', 'snowy', 'snowed'], 'a lot of 後面接名詞 snow；snow 不可數，不加 s'),
      S('s3', 'rain', 'How was the weather in Hualien last weekend?', '上個週末花蓮的天氣怎麼樣？', 'was', ['is', 'were', 'did'], 'last weekend 是過去；the weather 一個 → was', 1),
      S('s4', 'rain', 'It seldom snows in Taipei.', '台北很少下雪。', 'snows', ['snow', 'snowy', 'snowing'], 'snow 當動詞；主詞 it、現在的習慣 → snows'),
      S('s5', 'dat', 'My uncle gave me a nice umbrella.', '我叔叔給了我一把很好的傘。', 'me', ['I', 'my', 'mine'], 'give＋人＋物：人用受格 me', 1),
      S('s6', 'dat', 'My uncle gave a nice umbrella to me.', '我叔叔把一把很好的傘給了我。', 'to', ['in', 'at', 'on'], 'give＋物＋to＋人'),
      S('s7', 'dat', 'Grandma made a warm sweater for me.', '奶奶替我做了一件溫暖的毛衣。', 'for', ['in', 'at', 'on'], 'make 是「替人做」：make＋物＋for＋人', 1),
      S('s8', 'dat', 'Can you lend your raincoat to Ben?', '你可以把雨衣借給 Ben 嗎？', 'to', ['in', 'at', 'on'], 'lend＋物＋to＋人'),
      S('s9', 'dat', 'Please give it to me.', '請把它給我。', 'it', ['its', "it's", 'I'], '物是 it 時用「give it to 人」'),
      S('s10', 'pp', 'This red cap is mine, and that blue one is yours.', '這頂紅帽子是我的，那頂藍的是你的。', 'mine', ['my', 'me', 'I'], '後面沒有名詞 → 所有格代名詞 mine', 1),
      S('s11', 'pp', 'Are these gloves hers?', '這雙手套是她的嗎？', 'hers', ['her', 'she', "she's"], '後面沒有名詞 → hers'),
      S('s12', 'pp', 'Our postcards are on the desk, and theirs are in the box.', '我們的明信片在書桌上，他們的在箱子裡。', 'theirs', ['their', 'them', 'they'], 'theirs＝their postcards，後面不再接名詞')
    ],
    replies: [
      ...G7.rep.wasWere({ unit: U, n: 8 }),
      ...G7.rep.whose({ unit: U, n: 6 }),
      ...G7.rep.pastIrr({ unit: U, n: 4, verbs: ['buy', 'make', 'take', 'see', 'go'] }),
      { key: 'r1', card: 'r1', q: 'How was the weather in Tainan yesterday?', cue: '☀️ 晴天', en: 'It was sunny.', wrong: ['It is sunny.', 'It was sun.', 'Yes, it was.'], kind: 'w', why: '問過去的天氣 → It was＋形容詞' },
      { key: 'r2', card: 'r2', q: 'Did it snow on the mountain last week?', cue: '⭕ 有', en: 'Yes, it did.', wrong: ['Yes, it was.', 'Yes, it does.', "No, it didn't."], kind: 'y', why: 'snow 在這裡是動詞，Did 問句用 did 回答' },
      { key: 'r3', card: 'r3', q: 'Whose raincoat is this?', cue: '👦 Tom 的', en: "It's Tom's.", wrong: ["It's Tom.", "It's Toms.", "They're Tom's."], kind: 'w', why: 'Whose 問誰的 → 人名＋\'s' },
      { key: 'r4', card: 'r4', q: 'Who gave you this card?', cue: '👩 我姊姊', en: 'My sister gave it to me.', wrong: ['My sister gave me it.', 'My sister gave it for me.', 'My sister give it to me.'], kind: 'w', why: '物是 it：gave it to me' },
      { key: 'r5', card: 'r5', q: 'Is this umbrella yours?', cue: '❌ 不是（是她的）', en: "No, it isn't. It's hers.", wrong: ["No, it isn't. It's her.", "No, it doesn't. It's hers.", "Yes, it is. It's hers."], kind: 'n', why: 'Is 問句用 isn\'t 回答；後面沒有名詞 → hers' },
      { key: 'r6', card: 'r6', q: 'Was it windy at the beach?', cue: '⭕ 是', en: 'Yes, it was.', wrong: ['Yes, it is.', 'Yes, it did.', "No, it wasn't."], kind: 'y', why: 'Was 問句用 was 回答' }
    ],
    dialog: {
      lines: [
        { en: 'Hi, Eric. How was Hualien last week?', zh: '嗨，Eric。上星期的花蓮怎麼樣？' },
        { en: 'It was great, but it rained a lot.', zh: '很棒，可是下了很多雨。' },
        { en: 'Really? Was it cold there?', zh: '真的嗎？那裡很冷嗎？' },
        { en: 'Not really. It was cool and windy.', zh: '還好，很涼、風很大。' },
        { en: 'Did you see the ocean?', zh: '你有看到海嗎？' },
        { en: 'Yes. I sent you a postcard from there.', zh: '有，我從那裡寄了一張明信片給你。' },
        { en: 'Oh, I got it yesterday. Thank you!', zh: '喔，我昨天收到了。謝謝你！' },
        { en: 'I also bought a small gift for you.', zh: '我也買了一個小禮物給你。' },
        { en: 'Is this green cap for me?', zh: '這頂綠帽子是給我的嗎？' },
        { en: "No, that one is my brother's. This one is yours.", zh: '不是，那頂是我弟弟的。這頂是你的。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問朋友上週末台中的天氣怎麼樣，你會說：', options: ['How was the weather in Taichung last weekend?', 'How is the weather in Taichung last weekend?', 'How were the weather in Taichung last weekend?', 'What was the weather in Taichung last weekend?'], answer: 'How was the weather in Taichung last weekend?', why: '問過去的天氣 → How was the weather…?' },
        { id: 'c2', prompt: '你要請弟弟把球傳給你，你會說：', options: ['Please give it to me.', 'Please give me it.', 'Please give it for me.', 'Please give it me.'], answer: 'Please give it to me.', why: '物是 it → give it to me' },
        { id: 'c3', prompt: 'Is this pencil box yours?', sub: '那是你的，選出最適合的回答', options: ["Yes, it's mine.", "Yes, it's my.", "Yes, it's me.", "No, it isn't."], answer: "Yes, it's mine.", why: '後面沒有名詞 → mine' }
      ]
    },
    read: [
      { n: 1, title: 'A Postcard from Yilan', body: ['Dear Grandma,', 'My family is in Yilan this week.', 'The weather __(1)__ not very good yesterday.', 'It rained all morning, so we stayed in the hotel and played cards.',
        'In the afternoon, the rain stopped and the sun came out.', 'We rode bikes along the river and saw many birds.', 'Dad lent __(2)__ his camera, so I took a lot of pictures.',
        'Today the sky is gray and the wind is cold.', 'We ate hot noodles for lunch and felt warm again.', 'Mom bought some fruit __(3)__ you at the night market.',
        'My little sister drew the picture on this card.', 'The birds are __(4)__, and the flowers are mine.', 'Our train leaves on Sunday afternoon.', 'Love, Lily'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['was', 'is', 'were', 'did'], a: 0, ev: 2, why: 'yesterday 是過去、the weather 一個 → was' },
          { q: 'Which word goes in (2)?', opts: ['me', 'I', 'my', 'mine'], a: 0, ev: 6, why: 'lend＋人＋物：人用受格 me' },
          { q: 'Which word goes in (3)?', opts: ['for', 'to', 'at', 'on'], a: 0, ev: 9, why: 'buy 是替人買：buy 物 for 人' },
          { q: 'Which word goes in (4)?', opts: ['hers', 'her', 'she', "she's"], a: 0, ev: 11, why: '後面沒有名詞 → 所有格代名詞 hers' }] },
      { n: 2, title: 'Weekend Weather', body: ['Here is the weather for this weekend in four cities.', 'In Taipei, it is cloudy on Saturday and rainy on Sunday.', 'Take an umbrella with you on Sunday.',
        'In Taichung, it is sunny and hot on both days.', 'It is a good weekend for a picnic in the park.', 'In Kaohsiung, there is a lot of wind on Saturday.', 'Be careful on your bike near the sea.',
        'In Hualien, it rains in the morning and stops in the afternoon.', 'Many people visit the mountains after the rain.', 'It is cool in the evening, so wear a jacket.', 'Have a nice weekend, everyone!'],
        qs: [{ q: 'What is this report about?', opts: ['The weather for this weekend.', 'A trip to the beach.', 'A new bike shop.', 'A picnic last week.'], a: 0, ev: 0, why: '第 1 句說這是這個週末四個城市的天氣。' },
          { q: 'Where is it sunny on Sunday?', opts: ['Taichung.', 'Taipei.', 'Hualien.', 'Kaohsiung.'], a: 0, ev: 3, why: '台中兩天都是晴天又熱。' },
          { q: 'Who needs an umbrella on Sunday?', opts: ['People in Taipei.', 'People in Taichung.', 'People in Kaohsiung.', 'Nobody.'], a: 0, ev: 2, why: '台北星期日下雨，報告說星期日要帶傘。' },
          { q: 'What is the weather like in Kaohsiung on Saturday?', opts: ['It is windy.', 'It is snowy.', 'It is rainy all day.', 'It is cold and cloudy.'], a: 0, ev: 5, why: '高雄星期六風很大（a lot of wind）。' }] },
      { n: 3, title: 'The Gift Exchange', gloss: { exchange: '交換' }, body: ['Last Friday, our class had a gift exchange.', 'Everyone brought a small gift to school.', 'Our teacher wrote our names on cards and put them in a box.',
        "I got Kevin's card, so I gave my gift to him.", 'It was a blue pencil box.', 'Kevin opened it and smiled.', 'Then Amy gave me a gift.', 'It was a pair of warm gloves.',
        'The weather was cold that day, so I put them on right away.', 'After class, Kevin showed me his pencil box again.', '"Thank you. I really like it," he said.', 'Now the gloves are mine, and the pencil box is his.'],
        qs: [{ q: 'What did the writer give Kevin?', opts: ['A pencil box.', 'A pair of gloves.', 'A card.', 'A box of cookies.'], a: 0, ev: 4, why: '寫的人把禮物給 Kevin，那是一個藍色鉛筆盒。' },
          { q: 'Who gave the writer a gift?', opts: ['Amy.', 'Kevin.', 'The teacher.', 'Ben.'], a: 0, ev: 6, why: '第 7 句 Then Amy gave me a gift.：Amy 送寫的人禮物。' },
          { q: 'Why did the writer put on the gloves right away?', opts: ['Because it was cold.', 'Because Kevin asked.', 'Because they were blue.', 'Because the teacher said so.'], a: 0, ev: 8, why: '那天天氣很冷，所以馬上戴上。' },
          { q: 'In "I gave my gift to him," who is "him"?', opts: ['Kevin.', 'The teacher.', 'Amy.', 'The writer.'], a: 0, ev: 3, why: '前半句說拿到 Kevin 的卡片，him 指 Kevin。' }] }
    ]
  });

  // 單字（正式內容在 E8-W 的 data/textbook-g8-words-a.js；新字只能從「表二 − 國一已標 tb 的字」挑，複習字放 review＝國一新字）
  G7.words(U, {
    groups: [{ key: 'clothing', title: '季節衣物', icon: '🧣', words: ['blouse', 'cotton', 'slippers', 'vest'] }, { key: 'nature', title: '海邊風景', icon: '🏖️', words: ['coast', 'shore', 'sand', 'scenery'] }],
    review: ['umbrella', 'raincoat', 'gloves'],
    tz: { scenery: '風景' }
  });

  // 聽力（正式內容在 E8-L 的 data/textbook-g8-listen.js；國二 talk 5～8 句、每句 ≤ 16 字、可以單一聲音；小題可加 skill：order／predict／detail／gist）
  G7.listen(U, {
    pic: [
      { n: 1, spk: 'F', say: 'It is raining hard outside.', pics: [{ e: '☀️' }, { e: '🌧️' }, { e: '❄️' }], a: 1 },
      { n: 2, spk: 'M', say: 'It snowed on the mountain last night.', pics: [{ e: '🏔️❄️' }, { e: '🏖️☀️' }, { e: '🌳🌧️' }], a: 0 },
      { n: 3, spk: 'F', say: 'My aunt gave me a pair of gloves.', pics: [{ e: '🎁🧢' }, { e: '🎁☂️' }, { e: '🎁🧤' }], a: 2 },
      { n: 4, spk: 'M', say: 'The umbrella is mine, and the cap is yours.', pics: [{ e: '☂️👦' }, { e: '🧢👦' }, { e: '👟👦' }], a: 0 },
      { n: 5, spk: 'F', say: 'It was windy at the beach yesterday.', pics: [{ e: '☀️🏖️' }, { e: '🌬️🏖️' }, { e: '🌧️🏙️' }], a: 1 },
      { n: 6, spk: 'M', say: 'Grandpa sent us a box of oranges.', pics: [{ e: '📦🍎' }, { e: '📦🍌' }, { e: '📦🍊' }], a: 2 }
    ],
    talk: [
      { n: 1, lines: [['F', 'Good morning. Here is the weather for today.'], ['F', 'It is cloudy in Taipei this morning.'], ['F', 'It rains in the afternoon, so take an umbrella.'], ['F', 'In Tainan, it is sunny and hot all day.'], ['F', 'In Hualien, it is cool and windy in the evening.']],
        qs: [{ q: 'What is the weather like in Tainan today?', opts: ['Cloudy and cool.', 'Sunny and hot.', 'Rainy and windy.'], a: 1, why: '說 In Tainan, it is sunny and hot all day.', skill: 'detail' },
          { q: 'What do people in Taipei need in the afternoon?', opts: ['A jacket.', 'A cap.', 'An umbrella.'], a: 2, why: '台北下午下雨，要帶傘。', skill: 'detail' }] },
      { n: 2, lines: [['M', 'How was your weekend, Lily?'], ['F', 'It was fun. On Saturday morning, I cleaned my room.'], ['F', 'Then I went to the park with my brother.'], ['M', 'Did it rain?'], ['F', 'Yes, it rained in the evening, so we watched a movie at home.']],
        qs: [{ q: "What is the right order of Lily's Saturday?", opts: ['clean her room → go to the park → watch a movie', 'go to the park → clean her room → watch a movie', 'watch a movie → clean her room → go to the park'], a: 0, why: '早上打掃房間，接著（Then）去公園，晚上下雨在家看電影。', skill: 'order' },
          { q: 'Who went to the park with Lily?', opts: ['Her friend.', 'Her brother.', 'Her mother.'], a: 1, why: 'Lily 說 I went to the park with my brother.（跟弟弟去）', skill: 'detail' }] },
      { n: 3, lines: [['F', 'Ben, whose cap is this?'], ['M', "It is not mine. Maybe it is Eric's."], ['F', 'Is his cap blue?'], ['M', 'Yes. He wore it to school last Monday.'], ['F', 'OK. I can give it to him after class.']],
        qs: [{ q: 'What color is the cap?', opts: ['Black.', 'Red.', 'Blue.'], a: 2, why: '問 Is his cap blue?，回答 Yes。', skill: 'detail' },
          { q: 'What can the girl do after class?', opts: ['Give the cap to Eric.', 'Wear the cap to school.', 'Buy a new cap.'], a: 0, why: '她說下課後把帽子拿給他（Eric）。', skill: 'gist' }] },
      { n: 4, lines: [['M', 'Hi, Mia. This is your cousin Jack.'], ['M', 'I am in Hualien with my parents.'], ['M', 'It snowed on the high mountains last night.'], ['M', 'We took a lot of pictures this morning.'], ['M', 'I bought a postcard for you, and I sent it today.']],
        qs: [{ q: 'Where is Jack now?', opts: ['In Taipei.', 'In Hualien.', 'At school.'], a: 1, why: 'Jack 說 I am in Hualien with my parents.（他在花蓮）', skill: 'detail' },
          { q: 'What did Jack send Mia?', opts: ['A postcard.', 'Some pictures.', 'A cap.'], a: 0, why: '他買了一張明信片給 Mia，今天寄出。', skill: 'detail' }] },
      { n: 5, lines: [['F', 'Dad, can you lend me your raincoat?'], ['M', 'Sure. But why? It is sunny now.'], ['F', 'Look at those dark clouds over there.'], ['M', 'Oh, you are right. Take my umbrella, too.']],
        qs: [{ q: 'Why does the girl want a raincoat?', opts: ['It is raining now.', 'She sees dark clouds.', 'Her raincoat is old.'], a: 1, why: '現在是晴天，但她看到遠處的烏雲，猜等一下會下雨。', skill: 'predict' },
          { q: 'What does Dad give the girl?', opts: ['Only an umbrella.', 'A cap and gloves.', 'A raincoat and an umbrella.'], a: 2, why: '爸爸說 Sure（借雨衣），還說 Take my umbrella, too.', skill: 'detail' }] }
    ]
  });
})();
