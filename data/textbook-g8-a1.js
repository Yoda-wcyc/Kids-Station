/* 國二英文單元包 E8-2 textbook-g8-a1.js（2026-12-03）：en-g8a-u1 Sunny Days, Rainy Days、en-g8a-u2 After the Club Fair。格式照 test/fixtures/g8a1-sample.js；人工內容全部原創。單字在 textbook-g8-words-a.js、聽力在 textbook-g8-listen.js（這裡不寫）。 */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  // ================= en-g8a-u1 Sunny Days, Rainy Days =================
  const U1 = 'en-g8a-u1';
  G7.unit({
    id: U1,
    grammar: ['g8a-give', 'g7b-possessive'],
    gram: [
      { h: '天氣怎麼說：形容詞、動詞、名詞', rules: ['形容詞：It is cloudy now.／It was snowy last winter.', '動詞：It rains a lot here.／It snowed on the hill.（rain、snow 當動詞要配時態）', '名詞：There was a lot of rain.（rain、snow 不可數，不加 s）', '問過去的天氣：How was the weather …? → It was＋形容詞'],
        ex: [{ en: 'It snowed on the hills near our town last month.', zh: '上個月我們鎮附近的山丘下雪了。' }, { en: 'There was a lot of rain on the coast last spring.', zh: '去年春天海岸下了很多雨。' }], tip: '看到 a lot of 就用名詞 rain／snow；看到時間（yesterday、last…）就把動詞改過去式。' },
      { h: '授與動詞：把東西給誰', rules: ['give／send／show／lend／offer／pass＋人＋物＝物＋to＋人', 'buy／make／cook／get＋人＋物＝物＋for＋人', '物是 it／them 只能放前面：Pass it to me.（不說 Pass me it.）'],
        ex: [{ en: 'My cousin showed me her new silver earrings.', zh: '我表姊給我看她新的銀耳環。' }, { en: 'Dad cooked hot soup for us after the trip.', zh: '旅行後爸爸煮熱湯給我們喝。' }], tip: '「交到對方手上」用 to；「替對方做、替對方買」用 for。' },
      { h: '所有格代名詞', rules: ['mine＝my＋名詞；yours、his、hers、ours、theirs 同理', '所有格代名詞後面不接名詞：The vest is mine.', '東西是複數就用 are／they：The slippers are hers.'],
        ex: [{ en: 'The golden scarf is mine, and the gray one is hers.', zh: '金色的圍巾是我的，灰色那條是她的。' }], tip: 'my、her 後面要有名詞；mine、hers 後面沒有名詞。' }
    ],
    errs: [
      { wrong: 'It was rain yesterday.', right: 'It rained yesterday.／It was rainy yesterday.', why: 'rain 是動詞或名詞；「下雨的」要用形容詞 rainy，或直接用動詞 rained' },
      { wrong: 'Give me it.', right: 'Give it to me.', why: '物是 it／them 時只能說「物＋to＋人」' },
      { wrong: 'This is mine book.', right: 'This is my book.／This book is mine.', why: 'mine 後面不接名詞；有名詞要用 my' },
      { wrong: 'Mom bought a gift to her.', right: 'Mom bought a gift for her.', why: 'buy 是「替人買」，用 for' },
      { wrong: 'There were a lot of snows.', right: 'There was a lot of snow.', why: 'snow 當名詞不可數，不加 s、配 was' }
    ],
    sents: [
      ...G7.gen.rainSnow({ unit: U1, n: 12 }),
      ...G7.gen.dative({ unit: U1, n: 10 }),
      ...G7.gen.weather({ unit: U1, n: 4 }),
      ...G7.gen.wasWere({ unit: U1, n: 6 }),
      ...G7.gen.whose({ unit: U1, n: 6 }),
      S('s1', 'rain', 'The sky was gray, and it rained on the coast all morning.', '天空灰灰的，海岸下了一整個早上的雨。', 'rained', ['rain', 'rainy', 'rains'], 'rain 當動詞；講過去的事 → rained', 1),
      S('s2', 'rain', 'The woods got a lot of rain last week, so the leaves looked fresh.', '上星期樹林下了很多雨，所以葉子看起來很新鮮。', 'rain', ['rains', 'rainy', 'rained'], 'a lot of 後面接名詞 rain；rain 不可數，不加 s'),
      S('s3', 'rain', 'How was the weather at the beach on your trip?', '你旅行時海邊的天氣怎麼樣？', 'was', ['is', 'were', 'did'], '旅行是過去的事；the weather 一個 → was', 1),
      S('s4', 'rain', 'It seldom snows in the south of Taiwan.', '台灣南部很少下雪。', 'snows', ['snow', 'snowy', 'snowing'], 'snow 當動詞；主詞 it、說平常的情形 → snows'),
      S('s5', 'dat', 'My aunt sent me a silver necklace from Yilan.', '我阿姨從宜蘭寄給我一條銀項鍊。', 'me', ['I', 'my', 'mine'], 'send＋人＋物：人用受格 me', 1),
      S('s6', 'dat', 'Dad bought a pair of slippers for Grandpa.', '爸爸替爺爺買了一雙拖鞋。', 'for', ['to', 'at', 'on'], 'buy 是「替人買」：buy＋物＋for＋人'),
      S('s7', 'dat', 'I showed my new earrings to my cousin.', '我把我的新耳環給我表妹看。', 'to', ['for', 'at', 'in'], 'show＋物＋to＋人', 1),
      S('s8', 'dat', 'Ben offered his seat to an old man on the bus.', 'Ben 在公車上把座位讓給一位老先生。', 'to', ['for', 'at', 'with'], 'offer＋物＋to＋人'),
      S('s9', 'dat', 'Grandma gave it to me on my birthday.', '奶奶在我生日那天把它送給我。', 'it', ['its', "it's", 'they'], '物是 it 時只能說「give it to 人」'),
      S('s10', 'pp', 'The golden vest is mine, and the colorful one is yours.', '金色的背心是我的，彩色那件是你的。', 'mine', ['my', 'me', 'I'], '後面沒有名詞 → 所有格代名詞 mine', 1),
      S('s11', 'pp', 'Are these pajamas his or hers?', '這套睡衣是他的還是她的？', 'hers', ['her', 'she', "she's"], '後面沒有名詞 → hers'),
      S('s12', 'pp', 'Our tent is near the shore, and theirs is in the woods.', '我們的帳篷在岸邊，他們的在樹林裡。', 'theirs', ['their', 'them', 'they'], 'theirs＝their tent，後面不再接名詞')
    ],
    replies: [
      ...G7.rep.rainSnow({ unit: U1, n: 6 }),
      ...G7.rep.dative({ unit: U1, n: 6 }),
      ...G7.rep.whose({ unit: U1, n: 4 }),
      ...G7.rep.wasWere({ unit: U1, n: 4 }),
      { key: 'r1', card: 'r1', q: 'How was the weather on the coast last Sunday?', cue: '🌬️ 風很大', en: 'It was windy.', wrong: ['It is windy.', 'It was wind.', 'Yes, it was.'], kind: 'w', why: '問過去的天氣 → It was＋形容詞 windy' },
      { key: 'r2', card: 'r2', q: 'Did it rain in the woods yesterday?', cue: '❌ 沒有', en: "No, it didn't.", wrong: ["No, it wasn't.", "No, it doesn't.", 'Yes, it did.'], kind: 'n', why: 'rain 在這裡是動詞，Did 問句用 did 回答' },
      { key: 'r3', card: 'r3', q: 'Who gave you this silver necklace?', cue: '👩 我阿姨', en: 'My aunt gave it to me.', wrong: ['My aunt gave me it.', 'My aunt gave it for me.', 'My aunt give it to me.'], kind: 'w', why: '物是 it：gave it to me' },
      { key: 'r4', card: 'r4', q: 'Are these slippers yours?', cue: '❌ 不是（是他的）', en: "No, they aren't. They're his.", wrong: ["No, they aren't. They're him.", "No, they don't. They're his.", "Yes, they are. They're his."], kind: 'n', why: 'Are 問句用 aren\'t 回答；後面沒有名詞 → his' },
      { key: 'r5', card: 'r5', q: 'Whose vest is this?', cue: '👧 Amy 的', en: "It's Amy's.", wrong: ["It's Amy.", "It's Amys.", "They're Amy's."], kind: 'w', why: 'Whose 問誰的 → 人名＋\'s' },
      { key: 'r6', card: 'r6', q: 'Was the beach pleasant on your trip?', cue: '⭕ 是', en: 'Yes, it was.', wrong: ['Yes, it is.', 'Yes, it did.', "No, it wasn't."], kind: 'y', why: 'Was 問句用 was 回答' }
    ],
    dialog: {
      lines: [
        { en: 'Hey, Sophie! You look happy today.', zh: '嘿，Sophie！你今天看起來很開心。' },
        { en: 'I just got back from Penghu with my family.', zh: '我剛跟家人從澎湖回來。' },
        { en: 'Nice! How was the weather there?', zh: '不錯耶！那裡的天氣怎麼樣？' },
        { en: 'It was sunny, but the wind was very strong.', zh: '是晴天，可是風非常大。' },
        { en: 'Did it rain at all?', zh: '有下雨嗎？' },
        { en: 'Only one night. It rained hard after dinner.', zh: '只有一個晚上。晚餐後雨下得很大。' },
        { en: 'I brought you something from the beach.', zh: '我從海邊帶了東西給你。' },
        { en: 'Wow, a colorful necklace! Is it really mine?', zh: '哇，彩色項鍊！真的是我的嗎？' },
        { en: "Yes, it's yours. I made it for you on the sand.", zh: '對，是你的。我在沙灘上替你做的。' },
        { en: 'Thank you! I can wear it to the party on Friday.', zh: '謝謝你！我星期五可以戴去派對。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問同學上星期六墾丁的天氣怎麼樣，你會說：', options: ['How was the weather in Kenting last Saturday?', 'How is the weather in Kenting last Saturday?', 'How were the weather in Kenting last Saturday?', 'How did the weather in Kenting last Saturday?'], answer: 'How was the weather in Kenting last Saturday?', why: '問過去的天氣 → How was the weather…?' },
        { id: 'c2', prompt: '你要請姊姊把那本書遞給你，你會說：', options: ['Please pass it to me.', 'Please pass me it.', 'Please pass it for me.', 'Please pass to me it.'], answer: 'Please pass it to me.', why: '物是 it → pass it to me' },
        { id: 'c3', prompt: 'Are these earrings yours?', sub: '耳環是你的，選出最適合的回答', options: ["Yes, they're mine.", "Yes, they're my.", "Yes, it's mine.", "No, they aren't."], answer: "Yes, they're mine.", why: '耳環是複數 → they；後面沒有名詞 → mine' }
      ]
    },
    read: [
      { n: 1, title: 'A Postcard from Penghu', body: ['Dear Uncle Tim,', 'Hello from Penghu! We got here on Monday afternoon.', 'On the first day, the weather __(1)__ really bad.', 'It rained all day, so we played games in the hotel.',
        'The next morning, the sky turned blue again.', 'We walked along the shore and looked for pretty stones in the sand.', 'The scenery was beautiful, and I took many pictures.',
        'At the market, a kind old man sold __(2)__ two small fish.', 'Mom cooked them __(3)__ us at dinner, and they tasted great.', 'Today the wind is strong, but the sun is warm.',
        'I also got you a gift at the market.', "There are two hats in it. The blue hat is __(4)__, and the green one is Dad's.", 'We go home on Saturday.', 'Love, Ben'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['was', 'is', 'were', 'did'], a: 0, ev: 2, why: '講第一天（過去）、the weather 一個 → was' },
          { q: 'Which word goes in (2)?', opts: ['us', 'we', 'our', 'ours'], a: 0, ev: 7, why: 'sell＋人＋物：人用受格 us' },
          { q: 'Which word goes in (3)?', opts: ['for', 'to', 'at', 'on'], a: 0, ev: 8, why: 'cook 是替人煮：cook 物 for 人' },
          { q: 'Which word goes in (4)?', opts: ['yours', 'your', 'you', "you're"], a: 0, ev: 11, why: '後面沒有名詞 → 所有格代名詞 yours' }] },
      { n: 2, title: 'Weather for the Islands', body: ['Hi, everyone! This is the weather report for three islands this week.', 'In Penghu, it is sunny and dry from Monday to Wednesday.', 'On Thursday, there is a lot of wind, so the boats do not go out.',
        'Please do not ride a bike on the coast that day.', 'On Green Island, it rains on Tuesday morning.', 'In the afternoon, the rain stops and it gets warm.', 'It is a pleasant time for a walk in the woods.',
        'In Kinmen, it is cloudy and cool all week.', 'The temperature is about eighteen degrees at night.', 'Bring a sweater or a light jacket with you.', 'Have a safe and happy week, everyone!'],
        qs: [{ q: 'What is this report about?', opts: ['The weather on three islands.', 'A boat trip to Penghu.', 'A new bike path.', 'The food in Kinmen.'], a: 0, ev: 0, why: '第 1 句說這是這星期三個島的天氣。' },
          { q: 'When is it very windy in Penghu?', opts: ['On Thursday.', 'On Monday.', 'On Tuesday.', 'On Wednesday.'], a: 0, ev: 2, why: '澎湖星期四風很大（a lot of wind），船不出海。' },
          { q: 'What can people do on Green Island on Tuesday afternoon?', opts: ['Take a walk in the woods.', 'Ride a boat to Kinmen.', 'Make a snowman.', 'Stay in bed all day.'], a: 0, ev: 6, why: '綠島星期二下午雨停、變暖，適合去樹林散步。' },
          { q: 'Why do people in Kinmen need a sweater?', opts: ['It is cool at night.', 'It rains all week.', 'The wind is too strong.', 'It snows a lot.'], a: 0, ev: 8, why: '金門晚上大約十八度，所以要帶毛衣或薄外套。' }] },
      { n: 3, title: 'Gifts in Our Class', gloss: { exchange: '交換' }, body: ['Every December, our class has a gift exchange.', 'This year, each student brought a gift under one hundred dollars.', 'Our teacher put our names in a box, and everyone picked one.',
        "I picked Nina's name, so I bought her a pair of colorful socks.", 'Nina opened the gift and laughed.', '"They are just like mine!" she said.', 'Then Sam gave me a small box.',
        'Inside it, there was a little silver bell.', 'It made a sweet sound, and I liked it a lot.', 'After the party, I showed it to my little brother.', 'He wanted it, but I said, "Sorry, it is mine."', 'Then I gave him one of my candies.'],
        qs: [{ q: 'What did the writer give Nina?', opts: ['A pair of socks.', 'A silver bell.', 'A small box of candies.', 'A birthday card.'], a: 0, ev: 3, why: '寫的人抽到 Nina，送她一雙彩色襪子。' },
          { q: 'Who gave the writer a gift?', opts: ['Sam.', 'Nina.', 'The teacher.', 'The little brother.'], a: 0, ev: 6, why: 'Then Sam gave me a small box.：Sam 送寫的人禮物。' },
          { q: 'Why did Nina laugh?', opts: ['The socks were just like hers.', 'The box was empty.', 'Sam told a joke.', 'The bell made a sound.'], a: 0, ev: 5, why: 'Nina 說襪子跟她的一模一樣。' },
          { q: 'What did the writer give the little brother?', opts: ['A candy.', 'The silver bell.', 'A pair of socks.', 'A small box.'], a: 0, ev: 11, why: '鈴鐺不給弟弟，最後給他一顆糖果。' }] }
    ]
  });

  // ================= en-g8a-u2 After the Club Fair =================
  const U2 = 'en-g8a-u2';
  G7.unit({
    id: U2,
    grammar: ['past', 'g8a-time-clause'],
    gram: [
      { h: '過去式總整理', rules: ['規則動詞加 -ed：join → joined、stop → stopped、study → studied', '不規則動詞要背：go → went、take → took、choose → chose', '否定、問句用 did／didn\'t＋原形：Did you join a club? → Yes, I did.'],
        ex: [{ en: 'Kevin chose the jazz band last semester.', zh: 'Kevin 上學期選了爵士樂團。' }, { en: 'Did Ivy print the poster? No, she didn\'t.', zh: 'Ivy 有印海報嗎？沒有。' }], tip: '句子裡有 did，後面的動詞就回到原形。' },
      { h: 'when／before／after 連接兩件過去的事', rules: ['兩件事都過去了 → 兩邊都用過去式', 'after 後面接「先發生」的事；before 後面接「後發生」的事', '子句放句首要加逗號：After the fair ended, we went home.'],
        ex: [{ en: 'After the speech ended, the students gathered in the hall.', zh: '演講結束後，學生們聚集在大廳。' }, { en: 'We cleaned the tables before we went home.', zh: '我們回家之前把桌子清乾淨。' }], tip: '先想清楚哪件事先發生，再決定用 before 還是 after。' },
      { h: 'Whose＋電話用語', rules: ['Whose＋名詞＋is this?／are these? → It\'s Amy\'s.／They\'re mine.', '打電話找人：May I speak to Ben, please?', '接電話的是本人：This is Ben speaking.；幫人留言：Can I take a message?'],
        ex: [{ en: 'Whose backpack is this? It is mine.', zh: '這是誰的背包？是我的。' }, { en: 'Hello, this is Grace speaking.', zh: '喂，我是 Grace。' }], tip: 'Whose 後面先接名詞，再接 is／are。' }
    ],
    errs: [
      { wrong: 'Before I go home, I did my homework.', right: 'Before I went home, I did my homework.', why: '兩件事都過去了，before 子句也要用過去式' },
      { wrong: 'Whose is this bag?', right: 'Whose bag is this?', why: 'Whose 後面先接名詞 bag，再接 is this' },
      { wrong: 'This is Amy speak.', right: 'This is Amy speaking.', why: '電話自我介紹：This is＋名字＋speaking' },
      { wrong: 'Did you joined the club?', right: 'Did you join the club?', why: 'Did 後面的動詞用原形' },
      { wrong: 'After the bell rang, we go to the gym.', right: 'After the bell rang, we went to the gym.', why: '過去的事兩邊都用過去式' }
    ],
    sents: [
      ...G7.gen.pastReg({ unit: U2, n: 8 }),
      ...G7.gen.pastIrr({ unit: U2, n: 10 }),
      ...G7.gen.timeClause({ unit: U2, n: 14 }),
      ...G7.gen.whose({ unit: U2, n: 6 }),
      S('s1', 'tel', 'May I speak to Coach Lee, please?', '請問 Lee 教練在嗎？', 'speak', ['speaks', 'spoke', 'speaking'], '打電話找人：May I speak to＋人？（May 後面用原形）', 1),
      S('s2', 'tel', 'Hello, this is Grace speaking.', '喂，我是 Grace。', 'speaking', ['speak', 'speaks', 'spoke'], '電話自我介紹：This is＋名字＋speaking'),
      S('s3', 'tel', 'Grace is not home now. Can I take a message?', 'Grace 現在不在家。要我幫你留言嗎？', 'take', ['make', 'do', 'have'], '幫人留言＝take a message', 1),
      S('s4', 'tel', 'Please give her this message: the debate club meets on Friday.', '請轉告她：辯論社星期五聚會。', 'her', ['she', 'hers', 'his'], 'give＋人＋物：人用受格 her'),
      S('s5', 'tel', 'Pardon? Can you say it again, please?', '抱歉，你可以再說一次嗎？', 'Pardon', ['Hello', 'Thanks', 'Goodbye'], '沒聽清楚，請對方再說一次 → Pardon?'),
      S('s6', 'tel', 'OK, I can give her the message. Bye!', '好，我可以轉告她。再見！', 'give', ['gives', 'gave', 'giving'], 'can 後面接原形動詞 → give'),
      S('s7', 'tc', 'After the club fair ended, Kevin joined the jazz band.', '社團博覽會結束後，Kevin 加入了爵士樂團。', 'joined', ['joins', 'join', 'joining'], '兩件事都過去了 → 都用過去式', 1),
      S('s8', 'tc', 'Before the speech started, everyone sat down and paid attention.', '演講開始之前，大家都坐下來專心聽。', 'paid', ['pay', 'pays', 'paying'], 'pay 的過去式是 paid（不規則）'),
      S('s9', 'tc', 'When the music stopped, the skaters waved to the crowd.', '音樂一停，溜冰的人就向人群揮手。', 'stopped', ['stops', 'stop', 'stopping'], 'stop 過去式要重複 p：stopped'),
      S('s10', 'ws', "Whose backpack is on the chair? It's Leo's.", '椅子上是誰的背包？是 Leo 的。', 'Whose', ['Who', "Who's", 'What'], '問「誰的」→ Whose＋名詞', 1),
      S('s11', 'ws', "This frisbee isn't yours. It's ours.", '這個飛盤不是你的，是我們的。', 'ours', ['our', 'us', 'we'], '後面沒有名詞 → 所有格代名詞 ours'),
      S('s12', 'ws', 'Did you select a club last semester?', '你上學期有選社團嗎？', 'Did', ['Do', 'Were', 'Are'], 'last semester 是過去；後面是原形 select → Did')
    ],
    replies: [
      ...G7.rep.pastReg({ unit: U2, n: 4 }),
      ...G7.rep.pastIrr({ unit: U2, n: 6 }),
      ...G7.rep.whose({ unit: U2, n: 4 }),
      { key: 'r1', card: 'r1', q: 'Which club did you join after the fair?', cue: '🎷 爵士樂團', en: 'I joined the jazz band.', wrong: ['I join the jazz band.', 'I joining the jazz band.', 'Yes, I did.'], kind: 'w', why: '問過去做了什麼 → 用過去式 joined 回答' },
      { key: 'r2', card: 'r2', q: 'May I speak to Nina, please?', cue: '🙋 我就是', en: 'This is Nina speaking.', wrong: ['This is Nina speak.', 'I am Nina speaking.', 'This is Nina speaks.'], kind: 'w', why: '電話裡說「我就是」：This is＋名字＋speaking' },
      { key: 'r3', card: 'r3', q: 'Whose skates are these?', cue: '👦 Max 的', en: "They're Max's.", wrong: ["It's Max's.", "They're Max.", "They're Maxs."], kind: 'w', why: 'these 是複數 → They\'re；人名＋\'s' },
      { key: 'r4', card: 'r4', q: 'What did you do after the speech?', cue: '📸 拍照', en: 'I took pictures.', wrong: ['I take pictures.', 'I was take pictures.', 'Yes, I did.'], kind: 'w', why: '問過去做了什麼 → take 的過去式 took' },
      { key: 'r5', card: 'r5', q: 'Was Grace absent yesterday?', cue: '⭕ 是', en: 'Yes, she was.', wrong: ['Yes, she did.', 'Yes, she is.', "No, she wasn't."], kind: 'y', why: 'Was 問句用 was 回答' },
      { key: 'r6', card: 'r6', q: 'Did you print the chart before class?', cue: '❌ 沒有', en: "No, I didn't.", wrong: ["No, I wasn't.", "No, I don't.", 'Yes, I did.'], kind: 'n', why: 'Did 問句用 did 回答' }
    ],
    dialog: {
      lines: [
        { en: 'Leo, did you go to the club fair this morning?', zh: 'Leo，你今天早上有去社團博覽會嗎？' },
        { en: 'Yes, I did. I visited almost every table.', zh: '有啊，我幾乎每一攤都去了。' },
        { en: 'Which club did you choose in the end?', zh: '你最後選了哪個社團？' },
        { en: 'I chose the debate club. I love a good discussion.', zh: '我選了辯論社。我很喜歡好的討論。' },
        { en: 'Before I decided, I listened to their speech.', zh: '我決定之前，先聽了他們的演講。' },
        { en: 'Was it good?', zh: '好聽嗎？' },
        { en: 'It was great. After it ended, I wrote my name on their list.', zh: '很棒。演講結束後，我就把名字寫在他們的名單上。' },
        { en: 'I joined the frisbee team. We practice on Tuesdays.', zh: '我加入了飛盤隊。我們每個星期二練習。' },
        { en: 'Whose blue frisbee is that? Is it yours?', zh: '那個藍色飛盤是誰的？是你的嗎？' },
        { en: "No, it's Emma's. Mine is red.", zh: '不是，是 Emma 的。我的是紅色的。' }
      ],
      choose: [
        { id: 'c1', prompt: '你打電話想找 Wu 教練，你會說：', options: ['May I speak to Coach Wu, please?', 'May I speak Coach Wu, please?', 'Can I speaking to Coach Wu, please?', 'Is Coach Wu speak, please?'], answer: 'May I speak to Coach Wu, please?', why: '打電話找人：May I speak to＋人, please?' },
        { id: 'c2', prompt: '你想說「我吃完午餐之後，去了體育館」，你會說：', options: ['After I ate lunch, I went to the gym.', 'After I eat lunch, I went to the gym.', 'Before I ate lunch, I went to the gym.', 'After I ate lunch, I go to the gym.'], answer: 'After I ate lunch, I went to the gym.', why: '先吃午餐 → after＋先發生的事；兩邊都用過去式' },
        { id: 'c3', prompt: 'Whose locker is this?', sub: '是 Ivy 的，選出最適合的回答', options: ["It's Ivy's.", "It's Ivy.", "They're Ivy's.", "It's her."], answer: "It's Ivy's.", why: '一個置物櫃 → It\'s；人名＋\'s 表示「誰的」' }
      ]
    },
    read: [
      { n: 1, title: 'Our Club Fair Day', body: ['Last Friday, our school had its club fair on the playground.', 'Before it __(1)__, the members of each club set up their tables.', 'The music club played jazz, and the art club showed colorful paintings.',
        'I walked around with my good friend Ivy.', 'At one table, a girl read a poem aloud to us.', 'Ivy __(2)__ it a lot, so she joined that club.', 'I wanted a sports club.',
        'At the frisbee table, the coach found a frisbee on the grass.', '"__(3)__ frisbee is this?" he asked.', 'It was __(4)__! I dropped it a few minutes before.', 'The frisbee team members were very friendly.',
        'Before the fair ended, I wrote my name on their list.', 'Now we both have a new club.'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['began', 'begins', 'begin', 'beginning'], a: 0, ev: 1, why: 'Last Friday 是過去，before 子句也用過去式 began' },
          { q: 'Which word goes in (2)?', opts: ['liked', 'likes', 'like', 'liking'], a: 0, ev: 5, why: '過去的事（後面 joined 也是過去式）→ liked' },
          { q: 'Which word goes in (3)?', opts: ['Whose', 'Who', "Who's", 'Where'], a: 0, ev: 8, why: '教練撿到飛盤，問「這是誰的飛盤」→ Whose＋名詞' },
          { q: 'Which word goes in (4)?', opts: ['mine', 'my', 'me', 'I'], a: 0, ev: 9, why: '後面沒有名詞 → 所有格代名詞 mine' }] },
      { n: 2, title: 'Skate Club: New Members Welcome!', body: ['Skate Club: New Members Welcome!', 'We meet every Wednesday after school at the sports center.', 'Last semester, we had twenty members.',
        'At first, many members fell a lot.', 'Our coach, Mr. Yang, taught them step by step.', 'By the end of the term, everyone skated well.', 'In May, we went to the park and gave a show for the children there.',
        'This term, we have ten free pairs of skates for new members.', 'You do not need your own skates.', 'Just bring water, a towel, and a big smile.',
        'Questions? Find us at Table 7 at the club fair.', 'You can also leave a message at the school office.'],
        qs: [{ q: 'When does the Skate Club meet?', opts: ['Every Wednesday after school.', 'Every Friday morning.', 'Every day at lunch.', 'Only in May.'], a: 0, ev: 1, why: '第 2 句說每個星期三放學後在運動中心聚會。' },
          { q: 'How many members did the club have last semester?', opts: ['Twenty.', 'Ten.', 'Seven.', 'Twelve.'], a: 0, ev: 2, why: '上學期有二十位社員（twenty members）。' },
          { q: 'What did the club do in May?', opts: ['They gave a show in the park.', 'They bought new skates.', 'They had a club fair.', 'They cleaned the sports center.'], a: 0, ev: 6, why: '五月去公園表演給小朋友看。' },
          { q: 'What do new members NOT need?', opts: ['Their own skates.', 'Water.', 'A towel.', 'A big smile.'], a: 0, ev: 8, why: '海報說不需要自己的溜冰鞋，社團有十雙免費的。' }] },
      { n: 3, title: 'Lost and Found', body: ['Dear students,', 'After the club fair last Friday, we found some things on the playground.', 'First, there was a gray backpack under a tree.',
        'Inside it, there were two notebooks and a pencil box.', 'The name on the notebooks is Peter Wu.', 'Peter, is this backpack yours? Please come and get it.',
        'Second, we found a guitar next to the music club table.', 'The music club members said, "It is not ours."', 'Third, there was a silver watch near the school gate.',
        'Please tell us the words on the back of the watch.', 'Then we can give it to you.', 'You can find these things at the school office.', 'We are open from eight to five on school days.', 'Mr. Chang, School Office'],
        qs: [{ q: 'What was in the gray backpack?', opts: ['Two notebooks and a pencil box.', 'A guitar.', 'A silver watch.', 'A towel.'], a: 0, ev: 3, why: '灰色背包裡有兩本筆記本和一個鉛筆盒。' },
          { q: 'Whose backpack was it?', opts: ["Peter Wu's.", "Mr. Chang's.", "The music club's.", "Ivy's."], a: 0, ev: 4, why: '筆記本上的名字是 Peter Wu，所以背包可能是他的。' },
          { q: 'Where did the office find the guitar?', opts: ['Next to the music club table.', 'Under a tree.', 'Near the school gate.', 'In the gym.'], a: 0, ev: 6, why: '吉他在音樂社的桌子旁邊。' },
          { q: 'How can the owner of the watch get it back?', opts: ['Tell the office the words on the back.', 'Call the music club.', 'Come to the gym on Friday.', 'Write a poem.'], a: 0, ev: 9, why: '說出手錶背面的字，辦公室就會把錶還給你。' }] }
    ]
  });
})();
