/* 國一英文 textbook-g7-b1.js — 作者包 EN5，2026-12-03；單元：七下 en-g7b-u1（現在簡單式）、en-g7b-u2（第三人稱單數＋天氣）、en-g7b-u3（頻率副詞＋How often＋交通問路）。
   規格 G7_ENGLISH_SPEC §6-3、§10-2、§12；格式 data/TEXTBOOK_G7_FORMAT.md。句子由 G7.gen.*／G7.rep.* 產生＋人工句（全部原創）。
   S()／K() 只是把人工資料寫短的物件捷徑，不產生句子。人工句 key 上線後不改。 */
(function () {
  'use strict';
  const G7 = window.G7;
  // 人工句：S(key, 組, 英文, 中文, 說明, [空格], 造句提示?)；空格 K(家族, 答案, [干擾], 說明?, 提示?)
  const K = (fam, w, wrong, why, cue) => { const b = { fam, w, opts: [w].concat(wrong) }; if (why) b.why = why; if (cue) b.cue = cue; return b; };
  const S = (key, g, en, zh, why, blanks, hint) => { const s = { key, g, en, zh, why, blanks }; if (hint) s.ask = { prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint }; return s; };
  const R = (key, q, cue, en, wrong, kind, why) => ({ key, card: key, q, cue, en, wrong, kind, why });

  // ======================= 七下 Unit 1 What Do You Do After School?（現在簡單式：I／you／we／they）=======================
  const U1 = 'en-g7b-u1';
  const DONT = ["don't", "doesn't", "aren't", 'not'];
  G7.unit({
    id: U1,
    gram: [
      { h: '現在簡單式：說習慣、常常做的事', rules: ['主詞是 I／you／we／they 或兩個以上的人 → 動詞用原形', '常跟 every day、every morning、after school、on Sundays、on weekends 一起出現', '進行式（am／is／are＋V-ing）＝現在正在做；簡單式＝平常、習慣會做'],
        ex: [{ en: 'We play basketball after school.', zh: '我們放學後打籃球。' }, { en: 'I get up at six thirty every morning.', zh: '我每天早上六點半起床。' }],
        tip: '一般動詞的句子不要再加 am／are：I play…，不是 I am play…' },
      { h: '否定句：don\'t＋原形動詞', rules: ['don\'t＝do not，放在動詞前面', 'I don\'t like milk.（不能寫 I not like…、I am not like…）'],
        ex: [{ en: 'They don\'t watch TV on school days.', zh: '他們上學的日子不看電視。' }] },
      { h: '問句：Do…? 與簡答', rules: ['Do＋主詞＋原形動詞…? → Do you like music?', '簡答：Yes, I do.／No, I don\'t.', 'Do 問就用 do 答，不用 am／are'],
        ex: [{ en: 'Do you walk home with your friends?', zh: '你和朋友一起走路回家嗎？' }] },
      { h: 'What do you do…? 問平常做什麼', rules: ['What do you do after school? → I play the piano.', '回答直接說做什麼，不用 Yes／No', 'Where do you…? 問地方、What time do you…? 問幾點'],
        ex: [{ en: 'What do you do on weekends?', zh: '你週末都做什麼？' }, { en: 'I ride my bike by the river.', zh: '我在河邊騎腳踏車。' }] }
    ],
    errs: [
      { wrong: 'I am play basketball every day.', right: 'I play basketball every day.', why: '一般動詞前面不能再放 am／is／are' },
      { wrong: 'Do you likes music?', right: 'Do you like music?', why: 'Do 後面接原形動詞' },
      { wrong: 'I not like milk.', right: 'I don\'t like milk.', why: '一般動詞的否定要借 don\'t' },
      { wrong: 'Do you play the guitar? Yes, I am.', right: 'Yes, I do.', why: 'Do 問就用 do 答' },
      { wrong: 'What do you do after school? Yes, I do.', right: 'I read comics after school.', why: 'What 問做什麼，要說出做的事，不用 Yes／No' }
    ],
    sents: [
      ...G7.gen.simple({ unit: U1, n: 46 }),
      S('a1', 'mh', 'We have English class on Mondays and Fridays.', '我們星期一和星期五有英文課。', 'we 配原形 have', [K('v', 'have', ['has', 'having', 'to have'], 'we 配原形 have')], 'We have …'),
      S('a2', 'mh', 'I get up at six thirty every morning.', '我每天早上六點半起床。', 'I 配原形 get', [K('v', 'get', ['gets', 'getting', 'to get'], 'I 配原形 get')]),
      S('a3', 'mh', 'My classmates and I eat lunch in the classroom.', '我和同學在教室吃午餐。', '「我和同學」是兩個人以上 → 原形 eat', [K('v', 'eat', ['eats', 'eating', 'to eat'], '「我和同學」是複數 → 原形 eat')], 'My classmates …'),
      S('a4', 'mn', 'We don\'t play computer games on school days.', '我們上學的日子不玩電腦遊戲。', 'we 的否定 → don\'t＋原形', [K('do', 'don\'t', DONT.slice(1), 'we 的否定用 don\'t')], 'We don\'t …'),
      S('a5', 'mq', 'Do you and your friends walk home together?', '你和你的朋友一起走路回家嗎？', '「你和朋友」是複數 → Do 開頭', [K('do', 'Do', ['Does', 'Are', 'Is'], '一般動詞的問句用 Do 開頭')]),
      S('a6', 'mq', 'What do you do on Saturday mornings?', '你星期六早上做什麼？', '問「做什麼」用 What', [K('wh', 'What', ['Where', 'Who', 'How'], '問「做什麼」用 What')], 'What do …'),
      S('a7', 'mh', 'I practice the violin for thirty minutes every day.', '我每天練小提琴三十分鐘。', 'I 配原形 practice', [K('v', 'practice', ['practices', 'practicing', 'to practice'], 'I 配原形 practice')]),
      S('a8', 'mn', 'My parents and I don\'t eat dinner in front of the TV.', '我和爸媽不在電視前面吃晚餐。', '複數主詞的否定 → don\'t', [K('do', 'don\'t', DONT.slice(1), '「我和爸媽」是複數 → don\'t')], 'My parents and I …'),
      S('a9', 'mh', 'We clean our classroom before we go home.', '我們回家前打掃教室。', 'we 配原形 clean', [K('v', 'clean', ['cleans', 'cleaning', 'to clean'], 'we 配原形 clean')]),
      S('a10', 'mh', 'They take the school bus at seven fifteen.', '他們七點十五分搭校車。', 'they 配原形 take', [K('v', 'take', ['takes', 'taking', 'to take'], 'they 配原形 take')], 'They take …'),
      S('a11', 'mh', 'We are in the same club, and we play badminton together.', '我們在同一個社團，也一起打羽毛球。', 'we 配原形 play', [K('v', 'play', ['plays', 'playing', 'to play'], 'we 配原形 play')]),
      S('a12', 'mq', 'Where do you do your homework?', '你在哪裡寫功課？', '問「在哪裡」用 Where', [K('wh', 'Where', ['What', 'Who', 'Which'], '問「在哪裡」用 Where')], 'Where do …'),
      S('a13', 'mh', 'I do my homework at my desk in my bedroom.', '我在我房間的書桌寫功課。', '寫功課＝do homework', [K('v', 'do', ['does', 'doing', 'to do'], 'I 配原形 do；寫功課說 do homework')]),
      S('a14', 'mn', 'We don\'t have classes on Sundays.', '我們星期日不用上課。', 'we 的否定 → don\'t', [K('do', 'don\'t', DONT.slice(1), 'we 的否定用 don\'t')], 'We don\'t …'),
      S('a15', 'mn', 'I like music, but I don\'t like history.', '我喜歡音樂，但是我不喜歡歷史。', 'I 的否定 → don\'t＋原形', [K('do', 'don\'t', DONT.slice(1), 'I 的否定用 don\'t')]),
      S('a16', 'mh', 'You and Ben live near the night market.', '你和 Ben 住在夜市附近。', '「你和 Ben」是複數 → 原形 live', [K('v', 'live', ['lives', 'living', 'to live'], '「你和 Ben」是複數 → 原形 live')], 'You and Ben …'),
      S('a17', 'mq', 'What time do you go to bed?', '你幾點上床睡覺？', '問「幾點」用 What time', [K('wh', 'What', ['Where', 'Who', 'How'], '問「幾點」用 What time')]),
      S('a18', 'mh', 'I go to bed at ten thirty every night.', '我每天晚上十點半上床睡覺。', 'I 配原形 go', [K('v', 'go', ['goes', 'going', 'to go'], 'I 配原形 go')], 'I go …'),
      S('a19', 'mh', 'My friends and I talk on the phone after dinner.', '我和朋友晚餐後講電話。', '複數主詞 → 原形 talk', [K('v', 'talk', ['talks', 'talking', 'to talk'], '「我和朋友」是複數 → 原形 talk')]),
      S('a20', 'mq', 'Do they eat breakfast at home?', '他們在家吃早餐嗎？', 'they 的問句 → Do 開頭', [K('do', 'Do', ['Does', 'Are', 'Is'], 'they 的問句用 Do')], 'Do they …'),
      S('a21', 'mq', 'Do your cousins like comics?', '你的表兄弟姊妹喜歡漫畫嗎？', '複數主詞的問句 → Do', [K('do', 'Do', ['Does', 'Are', 'Is'], '「你的表兄弟姊妹」是複數 → Do')]),
      S('a22', 'mh', 'We sing songs in music class.', '我們在音樂課唱歌。', 'we 配原形 sing', [K('v', 'sing', ['sings', 'singing', 'to sing'], 'we 配原形 sing')], 'We sing …')
    ],
    replies: [
      ...G7.rep.simple({ unit: U1, n: 26 }),
      R('r1', 'What do you do after school?', '🏀 打籃球', 'I play basketball.', ['Yes, I do.', 'I am play basketball.', 'I plays basketball.'], 'w', 'What 問做什麼 → 直接說做的事，I 配原形'),
      R('r2', 'Do you like comics?', '⭕ 喜歡', 'Yes, I do.', ['Yes, I am.', 'Yes, I like.', 'No, I don\'t.'], 'y', 'Do 問就用 do 答；like 後面一定要接東西，不能只說 I like.'),
      R('r3', 'Do you and Amy walk to school?', '❌ 沒有', 'No, we don\'t.', ['No, we aren\'t.', 'No, you don\'t.', 'Yes, we do.'], 'n', '問「你和 Amy」→ 用 we 回答；Do 問用 don\'t 答'),
      R('r4', 'What time do you get up?', '⏰ 6:30', 'I get up at six thirty.', ['I get up in six thirty.', 'I am get up at six thirty.', 'Yes, I do.'], 'w', '幾點用 at；get 前面不加 am'),
      R('r5', 'Where do you eat lunch?', '🏫 在教室', 'I eat lunch in the classroom.', ['I eat lunch at twelve o\'clock.', 'Yes, I do.', 'I eating lunch in the classroom.'], 'w', 'Where 問地方，要回答在哪裡'),
      R('r6', 'Do your parents cook dinner?', '⭕ 會', 'Yes, they do.', ['Yes, they are.', 'Yes, he does.', 'No, they don\'t.'], 'y', '「你爸媽」→ they；Do 問用 do 答'),
      R('r7', 'What do they do on Sundays?', '🚲 騎腳踏車', 'They ride bicycles.', ['They rides bicycles.', 'Yes, they do.', 'They are ride bicycles.'], 'w', 'they 配原形 ride'),
      R('r8', 'Do you have music class on Tuesdays?', '❌ 沒有', 'No, I don\'t.', ['No, I\'m not.', 'No, I haven\'t.', 'Yes, I do.'], 'n', 'Do 問就用 don\'t 答，不用 I\'m not、I haven\'t'),
      R('r9', 'What subject do you like?', '🔬 自然', 'I like science.', ['I likes science.', 'Yes, I like science.', 'I am like science.'], 'w', 'What 問句不用 Yes 開頭；I 配原形 like'),
      R('r10', 'Do we have homework today?', '⭕ 有', 'Yes, we do.', ['Yes, we are.', 'Yes, we does.', 'No, we don\'t.'], 'y', 'we 配 do')
    ],
    dialog: {
      lines: [
        { en: 'What do you do after school, Ben?', zh: 'Ben，你放學後做什麼？' },
        { en: 'I go to the art club on Mondays.', zh: '我星期一去美術社。' },
        { en: 'Do you draw pictures there?', zh: '你在那裡畫畫嗎？' },
        { en: 'Yes, we draw animals and flowers.', zh: '對，我們畫動物和花。' },
        { en: 'Do you go home after the club?', zh: '社團結束後你就回家嗎？' },
        { en: 'No, I don\'t. I play basketball with my friends.', zh: '不，我跟朋友去打籃球。' },
        { en: 'What about you, Mia?', zh: 'Mia，那妳呢？' },
        { en: 'I take piano lessons on Wednesdays.', zh: '我星期三上鋼琴課。' },
        { en: 'Do you practice at home?', zh: '妳在家練習嗎？' },
        { en: 'Yes, I practice every night.', zh: '有，我每天晚上都練習。' },
        { en: 'Let\'s do our homework together on Friday.', zh: '我們星期五一起寫功課吧。' },
        { en: 'Good idea! See you on Friday.', zh: '好主意！星期五見。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想知道朋友放學後都做什麼，你會問：', options: ['What do you do after school?', 'What are you after school?', 'Do you after school?', 'What you do after school?'], answer: 'What do you do after school?', why: '問平常做什麼：What do you do …?' },
        { id: 'c2', prompt: 'Do you like math?', sub: '你不喜歡數學，選出最適合的回答', options: ['No, I don\'t.', 'No, I\'m not.', 'No, I not.', 'Yes, I do.'], answer: 'No, I don\'t.', why: 'Do 問就用 don\'t 答' },
        { id: 'c3', prompt: '想說「我們星期日不上學」，你會說：', options: ['We don\'t go to school on Sundays.', 'We aren\'t go to school on Sundays.', 'We not go to school on Sundays.', 'We doesn\'t go to school on Sundays.'], answer: 'We don\'t go to school on Sundays.', why: 'we 的否定：don\'t＋原形' },
        { id: 'c4', prompt: 'What do you do on weekends?', sub: '選出最適合的回答', options: ['I ride my bike by the river.', 'Yes, I do.', 'I am fine, thank you.', 'On Monday.'], answer: 'I ride my bike by the river.', why: 'What 問做什麼 → 說出做的事' }
      ]
    },
    read: [
      { n: 1, k: 'cloze', title: 'My Week',
        body: ['Hi, I am Lily, and I am in junior high school.', 'My classmates and I __(1)__ a busy week.', 'We have seven classes every day.', 'After school, I __(2)__ to the dance club on Tuesdays and Thursdays.',
          'My friends and I dance for an hour there.', 'On Wednesdays, my brother and I __(3)__ Grandpa and Grandma.', 'They live near our school, so we walk there.',
          'We eat noodles with them and talk about school.', 'I __(4)__ play computer games on school days.', 'I read stories or listen to music before bed.', 'What about you?', 'What do you do after school?'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['have', 'has', 'having', 'is'], a: 0, ev: 1, why: '「我和同學」是複數 → 原形 have' },
          { q: 'Which word goes in (2)?', opts: ['goes', 'go', 'going', 'am'], a: 1, ev: 3, why: 'I 配原形 go' },
          { q: 'Which word goes in (3)?', opts: ['visits', 'visiting', 'visit', 'are'], a: 2, ev: 5, why: '「我和哥哥」是複數 → 原形 visit' },
          { q: 'Which word goes in (4)?', opts: ['doesn\'t', 'am not', 'not', 'don\'t'], a: 3, ev: 8, why: 'I 的否定：don\'t＋原形' }
        ] },
      { n: 2, title: 'Join a Club!',
        body: ['Do you like music, sports, or art?', 'Come to Club Day on Friday afternoon!', 'There are twelve clubs at our school.', 'Club members meet every Wednesday from 3:30 to 4:30 p.m.',
          'In the music club, students sing and play the guitar.', 'In the cooking club, they make cookies and sandwiches.', 'In the nature club, members grow plants and watch birds.',
          'Club members don\'t pay any money.', 'Do you want to join?', 'Write your name on the paper in front of the office.', 'See you on Club Day!'],
        qs: [
          { k: 'main', q: 'What is the notice mainly about?', opts: ['Clubs at a school.', 'A music test.', 'A new teacher.', 'A cooking class at home.'], a: 0, ev: 1, why: '整篇都在介紹社團日和各個社團。' },
          { k: 'detail', q: 'When do club members meet?', opts: ['Every Friday morning.', 'Every Wednesday afternoon.', 'Every Sunday.', 'Every Monday night.'], a: 1, ev: 3, why: '第 4 句：每個星期三下午 3:30 到 4:30。' },
          { k: 'detail', q: 'What do students do in the cooking club?', opts: ['They sing songs.', 'They grow plants.', 'They make cookies and sandwiches.', 'They play the guitar.'], a: 2, ev: 5, why: '第 6 句：烹飪社做餅乾和三明治。' },
          { k: 'infer', q: 'Which is true?', opts: ['There are ten clubs.', 'Club Day is on Monday.', 'Students write their names on the board.', 'Students don\'t pay money for clubs.'], a: 3, ev: 7, why: '第 8 句：社員不用付錢。' }
        ] },
      { n: 3, title: 'An E-mail from Taiwan',
        body: ['Hi, Sam! How are you?', 'Let me tell you about a school day in Taiwan.', 'We go to school at seven thirty in the morning.', 'We clean the classroom first, and then we have classes.',
          'At noon, we eat our lunch in the classroom.', 'After lunch, we sleep on our desks for twenty minutes.', 'Do students in your country sleep at school?', 'We go home at four o\'clock.',
          'My friends and I don\'t go home right away.', 'We play basketball in the park near our school.', 'What do you do after school?', 'Please write back soon.', 'Your friend, Andy'],
        qs: [
          { k: 'detail', q: 'When do Andy and his classmates go to school?', opts: ['At four o\'clock.', 'At seven thirty.', 'At noon.', 'At eight thirty.'], a: 1, ev: 2, why: '第 3 句：早上七點半上學。' },
          { k: 'detail', q: 'What do the students do after lunch?', opts: ['They sleep on their desks.', 'They clean the classroom.', 'They play basketball.', 'They go home.'], a: 0, ev: 5, why: '第 6 句：午餐後趴在桌上睡二十分鐘。' },
          { k: 'main', q: 'What is the e-mail mainly about?', opts: ['A trip to the park.', 'Sam\'s family.', 'Andy\'s school day.', 'A new club.'], a: 2, ev: 1, why: '第 2 句說要介紹他在台灣上學的一天。' },
          { k: 'vocab', q: 'What does "right away" mean in the e-mail?', opts: ['very late', 'every day', 'on weekends', 'very soon'], a: 3, ev: 8, why: 'right away＝馬上，意思接近 very soon。' }
        ] }
    ],
    patterns: ['what-do', 'do-you-like', 'i-dont-like', 'every-day', 'what-time-do-you', 'where-do-you'],
    grammar: ['present']
  });

  // ======================= 七下 Unit 2 She Plays Every Day（第三人稱單數＋天氣）=======================
  const U2 = 'en-g7b-u2';
  const DOESNT = ["doesn't", "don't", "isn't", 'not'];
  G7.unit({
    id: U2,
    gram: [
      { h: '第三人稱單數：動詞要加 s', rules: ['he／she／it／一個人（Amy、my mom）→ 動詞加 s', '一般加 s：play → plays、read → reads', 's、x、ch、sh、o 結尾加 es：watch → watches、go → goes', '子音＋y 改 ies：study → studies；母音＋y 直接加 s：play → plays', 'have → has'],
        ex: [{ en: 'My sister watches TV after dinner.', zh: '我姊姊晚餐後看電視。' }, { en: 'Ben studies math every night.', zh: 'Ben 每天晚上讀數學。' }],
        tip: '先看主詞是不是「一個人／一樣東西」，是的話動詞就要變。' },
      { h: '否定與問句：doesn\'t／Does', rules: ['否定：doesn\'t＋原形 → She doesn\'t like milk.', '問句：Does＋主詞＋原形…? → Does he ride a bike?', '簡答：Yes, he does.／No, he doesn\'t.', 'does 已經帶 s 了，後面的動詞回到原形'],
        ex: [{ en: 'Does your father cook dinner?', zh: '你爸爸會煮晚餐嗎？' }, { en: 'He doesn\'t eat meat.', zh: '他不吃肉。' }] },
      { h: 'What does he／she do…?', rules: ['What does she do on Sundays? → She plays tennis.', '回答一樣要用第三人稱單數動詞'],
        ex: [{ en: 'What does your grandfather do in the morning?', zh: '你爺爺早上都做什麼？' }] },
      { h: '天氣：What\'s the weather like?', rules: ['What\'s the weather like in Taipei today? → It\'s rainy.', 'sunny 晴天、cloudy 陰天、rainy 下雨、windy 風大、hot 熱、cold 冷、warm 溫暖、cool 涼爽', '說天氣的主詞用 it：It is hot.'],
        ex: [{ en: 'It is cloudy and cool today.', zh: '今天是陰天，很涼爽。' }], tip: '名詞加 y 變天氣形容詞：sun → sunny、rain → rainy、cloud → cloudy、wind → windy' }
    ],
    errs: [
      { wrong: 'She play the piano.', right: 'She plays the piano.', why: 'she 是第三人稱單數，動詞加 s' },
      { wrong: 'He doesn\'t plays tennis.', right: 'He doesn\'t play tennis.', why: 'doesn\'t 後面接原形' },
      { wrong: 'Does she likes cats?', right: 'Does she like cats?', why: 'Does 後面接原形' },
      { wrong: 'Tom have a dog.', right: 'Tom has a dog.', why: '第三人稱單數 have 要變 has' },
      { wrong: 'My brother studys every night.', right: 'My brother studies every night.', why: '子音＋y → 去 y 加 ies' },
      { wrong: 'What\'s the weather like? It\'s rain.', right: 'It\'s rainy.', why: 'be 動詞後面用形容詞 rainy' }
    ],
    sents: [
      ...G7.gen.s3({ unit: U2, n: 44 }),
      ...G7.gen.weather({ unit: U2, n: 12 }),
      S('b1', 'th', 'My mom gets up at six and makes breakfast for us.', '我媽媽六點起床，幫我們做早餐。', 'my mom 是一個人 → makes', [K('v', 'makes', ['make', 'making', 'to make'], 'my mom 是第三人稱單數 → makes')], 'My mom …'),
      S('b2', 'th', 'Ben brushes his teeth after every meal.', 'Ben 每餐飯後都刷牙。', 'sh 結尾加 es → brushes', [K('v', 'brushes', ['brushs', 'brush', 'brushing'], 'brush 是 sh 結尾 → 加 es')]),
      S('b3', 'th', 'Our teacher has a cute little dog.', '我們老師有一隻可愛的小狗。', '第三人稱單數 have → has', [K('v', 'has', ['have', 'haves', 'having'], 'have 的第三人稱單數是 has')], 'Our teacher …'),
      S('b4', 'th', 'Amy studies English with her cousin on Saturdays.', 'Amy 每個星期六和她表姊讀英文。', '子音＋y → ies', [K('v', 'studies', ['studys', 'study', 'studying'], 'study：子音＋y → 去 y 加 ies')]),
      S('b5', 'th', 'The bus to the zoo leaves at nine.', '去動物園的公車九點開。', 'the bus 是一輛 → leaves', [K('v', 'leaves', ['leave', 'leaving', 'to leave'], 'the bus 是第三人稱單數 → leaves')], 'The bus …'),
      S('b6', 'tn', 'My father doesn\'t drink coffee at night.', '我爸爸晚上不喝咖啡。', 'my father 的否定 → doesn\'t＋原形', [K('do', 'doesn\'t', DOESNT.slice(1), 'my father 是一個人 → doesn\'t')]),
      S('b7', 'tq', 'Does your sister take dance lessons?', '你姊姊有上舞蹈課嗎？', 'your sister 的問句 → Does', [K('do', 'Does', ['Do', 'Is', 'Are'], 'your sister 是一個人 → Does')], 'Does your sister …'),
      S('b8', 'tq', 'What does your grandfather do in the morning?', '你爺爺早上都做什麼？', 'your grandfather 是一個人 → does', [K('do', 'does', ['do', 'is', 'are'], 'your grandfather 是第三人稱單數 → does')]),
      S('b9', 'th', 'He walks in the park with his friends.', '他和朋友在公園散步。', 'he → walks', [K('v', 'walks', ['walk', 'walking', 'to walk'], 'he 是第三人稱單數 → walks')], 'He walks …'),
      S('b10', 'th', 'Mia washes the dishes, and her brother takes out the trash.', 'Mia 洗碗，她哥哥倒垃圾。', 'sh 結尾加 es → washes', [K('v', 'washes', ['washs', 'wash', 'washing'], 'wash 是 sh 結尾 → 加 es')]),
      S('b11', 'th', 'My cat sleeps on the sofa all afternoon.', '我的貓整個下午都睡在沙發上。', 'my cat 是一隻 → sleeps', [K('v', 'sleeps', ['sleep', 'sleeping', 'to sleep'], 'my cat 是第三人稱單數 → sleeps')], 'My cat …'),
      S('b12', 'th', 'Lucy\'s uncle teaches science at a junior high school.', 'Lucy 的叔叔在一所國中教自然。', 'ch 結尾加 es → teaches', [K('v', 'teaches', ['teachs', 'teach', 'teaching'], 'teach 是 ch 結尾 → 加 es')]),
      S('b13', 'tw', 'It is cloudy in the morning, but it is sunny in the afternoon.', '早上是陰天，但下午是晴天。', 'be 動詞後面用形容詞 sunny', [K('wt', 'sunny', ['sun', 'suns', 'sunning'], 'be 動詞後面用形容詞：sun → sunny', '晴天')]),
      S('b14', 'tw', 'What is the weather like on the mountain?', '山上的天氣怎麼樣？', '問天氣：What is the weather like?', [K('wh', 'What', ['How', 'Who', 'Which'], 'What is the weather like? 固定用 What')], 'What is …'),
      S('b15', 'tw', 'It\'s windy and cold, so take a jacket.', '風很大又冷，所以帶件外套。', 'be 動詞後面用形容詞 windy', [K('wt', 'windy', ['wind', 'winds', 'window'], 'be 動詞後面用形容詞：wind → windy', '風很大')]),
      S('b16', 'th', 'When it rains, my brother takes an umbrella to school.', '下雨的時候，我哥哥會帶雨傘去學校。', 'my brother → takes', [K('v', 'takes', ['take', 'taking', 'to take'], 'my brother 是第三人稱單數 → takes')]),
      S('b17', 'th', 'Kevin does his homework before dinner.', 'Kevin 晚餐前寫功課。', 'do 是 o 結尾 → does', [K('v', 'does', ['do', 'doing', 'to do'], 'do 是 o 結尾 → 加 es：does')], 'Kevin does …'),
      S('b18', 'tq', 'Does Emma live near your house?', 'Emma 住在你家附近嗎？', 'Emma 的問句 → Does', [K('do', 'Does', ['Do', 'Is', 'Are'], 'Emma 是一個人 → Does')]),
      S('b19', 'th', 'Emma lives in Taichung with her grandma.', 'Emma 和她奶奶住在台中。', 'Emma → lives', [K('v', 'lives', ['live', 'living', 'to live'], 'Emma 是第三人稱單數 → lives')], 'Emma lives …'),
      S('b20', 'th', 'My little brother cries when he is hungry.', '我弟弟肚子餓的時候會哭。', '子音＋y → cries', [K('v', 'cries', ['crys', 'cry', 'crying'], 'cry：子音＋y → 去 y 加 ies')]),
      S('b21', 'th', 'The store opens at ten and closes at nine.', '那家店十點開門、九點關門。', 'the store → opens、closes', [K('v', 'closes', ['close', 'closing', 'to close'], 'the store 是第三人稱單數 → closes')], 'The store …'),
      S('b22', 'th', 'My aunt flies a kite with me on windy days.', '颳風的日子，我阿姨會跟我一起放風箏。', '子音＋y → flies', [K('v', 'flies', ['flys', 'fly', 'flying'], 'fly：子音＋y → 去 y 加 ies')]),
      S('b23', 'tn', 'Jack doesn\'t have breakfast at home.', 'Jack 不在家吃早餐。', 'Jack 的否定 → doesn\'t＋原形 have', [K('do', 'doesn\'t', DOESNT.slice(1), 'Jack 是一個人 → doesn\'t')], 'Jack doesn\'t …'),
      S('b24', 'tq', 'Does it snow in Taiwan?', '台灣會下雪嗎？', '天氣的 it 也是第三人稱單數 → Does', [K('do', 'Does', ['Do', 'Is', 'Are'], 'it 是第三人稱單數 → Does')]),
      S('b25', 'th', 'My grandma watches the news at seven every evening.', '我奶奶每天晚上七點看新聞。', 'ch 結尾加 es → watches', [K('v', 'watches', ['watchs', 'watch', 'watching'], 'watch 是 ch 結尾 → 加 es')], 'My grandma …'),
      S('b26', 'th', 'Lily\'s dog runs to the door when she comes home.', 'Lily 回家的時候，她的狗會跑到門口。', 'Lily\'s dog 是一隻 → runs', [K('v', 'runs', ['run', 'running', 'to run'], 'Lily\'s dog 是第三人稱單數 → runs')])
    ],
    replies: [
      ...G7.rep.s3({ unit: U2, n: 28 }),
      R('r1', 'Does your brother play basketball?', '⭕ 會', 'Yes, he does.', ['Yes, he is.', 'Yes, he do.', 'No, he doesn\'t.'], 'y', 'Does 問就用 does 答'),
      R('r2', 'Does Amy like cats?', '❌ 不喜歡', 'No, she doesn\'t.', ['No, she isn\'t.', 'No, she don\'t.', 'Yes, she does.'], 'n', 'Amy 是女生 → she；Does 問用 doesn\'t 答'),
      R('r3', 'What does your mother do on Sundays?', '🌳 去公園散步', 'She takes a walk in the park.', ['She take a walk in the park.', 'Yes, she does.', 'She is take a walk in the park.'], 'w', 'she → takes；What 問句不用 Yes'),
      R('r4', 'What\'s the weather like today?', '🌧️ 下雨', 'It\'s rainy.', ['It\'s rain.', 'It rainy.', 'She is rainy.'], 'w', '天氣用 It is＋形容詞 rainy'),
      R('r5', 'What\'s the weather like in Tainan?', '☀️ 晴天、很熱', 'It\'s hot and sunny.', ['It\'s hot and sun.', 'They are hot and sunny.', 'Yes, it is.'], 'w', '天氣用 It is＋形容詞'),
      R('r6', 'Does your father cook dinner?', '❌ 不會', 'No, he doesn\'t.', ['No, he isn\'t.', 'No, he don\'t.', 'No, she doesn\'t.'], 'n', 'your father → he；Does 問用 doesn\'t 答'),
      R('r7', 'What time does the movie start?', '🕖 7:00', 'It starts at seven.', ['It start at seven.', 'It starts in seven.', 'Yes, it does.'], 'w', 'the movie → it starts；幾點用 at'),
      R('r8', 'Does Ben have a sister?', '⭕ 有', 'Yes, he does.', ['Yes, he has.', 'Yes, he is.', 'No, he doesn\'t.'], 'y', 'Does 問就用 does 答，不用 has'),
      R('r9', 'Where does your cousin live?', '📍 高雄', 'She lives in Kaohsiung.', ['She live in Kaohsiung.', 'She lives at Kaohsiung.', 'Yes, she does.'], 'w', 'she → lives；住在城市用 in'),
      R('r10', 'What does Tom do after dinner?', '📺 看電視', 'He watches TV.', ['He watchs TV.', 'He watch TV.', 'Yes, he does.'], 'w', 'watch 是 ch 結尾 → watches'),
      R('r11', 'Is it cold in Yilan today?', '⭕ 是', 'Yes, it is.', ['Yes, it does.', 'Yes, it\'s.', 'No, it isn\'t.'], 'y', 'Is 問就用 is 答；肯定簡答不縮寫'),
      R('r12', 'Does it rain a lot in the spring?', '⭕ 會', 'Yes, it does.', ['Yes, it is.', 'Yes, it do.', 'No, it doesn\'t.'], 'y', 'Does 問就用 does 答')
    ],
    dialog: {
      lines: [
        { en: 'Hi, Grandma. How is the weather in Hualien today?', zh: '奶奶好。花蓮今天天氣怎麼樣？' },
        { en: 'It\'s sunny and warm. What about Taipei?', zh: '晴天，很溫暖。台北呢？' },
        { en: 'It\'s rainy and a little cold here.', zh: '這裡在下雨，有一點冷。' },
        { en: 'Is Lily at home?', zh: 'Lily 在家嗎？' },
        { en: 'No, she isn\'t. She has a dance class on Saturdays.', zh: '不在。她星期六有舞蹈課。' },
        { en: 'Does she like dancing?', zh: '她喜歡跳舞嗎？' },
        { en: 'Yes, she does. She practices every day.', zh: '喜歡。她每天都練習。' },
        { en: 'And how about Ben?', zh: '那 Ben 呢？' },
        { en: 'He reads comics in his room all day.', zh: '他整天在房間看漫畫。' },
        { en: 'Does he help you at home?', zh: '他在家有幫你忙嗎？' },
        { en: 'Yes, he washes the dishes after dinner.', zh: '有，他晚餐後洗碗。' },
        { en: 'Good boy! Say hi to them for me.', zh: '真乖！幫我跟他們打聲招呼。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問「你哥哥打網球嗎？」，你會說：', options: ['Does your brother play tennis?', 'Do your brother play tennis?', 'Does your brother plays tennis?', 'Is your brother play tennis?'], answer: 'Does your brother play tennis?', why: 'your brother 是一個人 → Does＋原形' },
        { id: 'c2', prompt: 'What\'s the weather like today?', sub: '外面正在下大雨，選出最適合的回答', options: ['It\'s rainy.', 'It\'s sunny.', 'She is rainy.', 'Yes, it is.'], answer: 'It\'s rainy.', why: '下雨＝rainy，天氣主詞用 it' },
        { id: 'c3', prompt: '想說「Amy 不喝牛奶」，你會說：', options: ['Amy doesn\'t drink milk.', 'Amy don\'t drink milk.', 'Amy doesn\'t drinks milk.', 'Amy isn\'t drink milk.'], answer: 'Amy doesn\'t drink milk.', why: 'Amy 是一個人 → doesn\'t＋原形' },
        { id: 'c4', prompt: 'Does your cat sleep a lot?', sub: '你的貓很愛睡，選出最適合的回答', options: ['Yes, it does.', 'Yes, it is.', 'Yes, she do.', 'No, it doesn\'t.'], answer: 'Yes, it does.', why: 'Does 問就用 does 答，貓用 it' }
      ]
    },
    read: [
      { n: 1, k: 'cloze', title: 'My Sister Grace',
        body: ['This is my sister, Grace.', 'She is fifteen years old, and she __(1)__ the drums in a band.', 'Every morning, she __(2)__ up at six and runs in the park.', 'She __(3)__ breakfast with our dad at seven.',
          'After school, she goes to band practice.', 'She __(4)__ watch TV on school nights.', 'She does her homework in her room.', 'On Sundays, she teaches me how to play the drums.', 'She is a good teacher, and she is very kind to me.', 'I love my sister, and she is my hero.'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['play', 'plays', 'playing', 'to play'], a: 1, ev: 1, why: 'she 是第三人稱單數 → plays' },
          { q: 'Which word goes in (2)?', opts: ['gets', 'get', 'getting', 'to get'], a: 0, ev: 2, why: 'she 是第三人稱單數 → gets' },
          { q: 'Which word goes in (3)?', opts: ['have', 'having', 'has', 'to have'], a: 2, ev: 3, why: 'she 是第三人稱單數 → has' },
          { q: 'Which word goes in (4)?', opts: ['don\'t', 'isn\'t', 'not', 'doesn\'t'], a: 3, ev: 5, why: 'she 的否定：doesn\'t＋原形' }
        ] },
      { n: 2, title: 'Today\'s Weather',
        body: ['Good morning! Here is the weather for today.', 'In Taipei, it is cloudy and cool, and it rains in the afternoon.', 'Take an umbrella with you.', 'In Taichung, it is sunny and warm all day.',
          'It is a good day for a walk in the park.', 'In Kaohsiung, it is very hot.', 'Drink a lot of water and stay inside at noon.', 'In Hualien, it is very windy by the sea.', 'Do not swim in the sea today.', 'Have a nice day!'],
        qs: [
          { k: 'detail', q: 'What\'s the weather like in Taichung?', opts: ['Rainy and cold.', 'Sunny and warm.', 'Windy.', 'Cloudy and cool.'], a: 1, ev: 3, why: '第 4 句：台中整天晴天、溫暖。' },
          { k: 'detail', q: 'Where does it rain in the afternoon?', opts: ['In Kaohsiung.', 'In Hualien.', 'In Taipei.', 'In Taichung.'], a: 2, ev: 1, why: '第 2 句：台北下午會下雨。' },
          { k: 'infer', q: 'What is NOT a good idea in Hualien today?', opts: ['Swimming in the sea.', 'Wearing a jacket.', 'Staying at home.', 'Reading a book.'], a: 0, ev: 8, why: '第 9 句：今天不要在海裡游泳（風很大）。' },
          { k: 'main', q: 'What is this report mainly about?', opts: ['A trip to the sea.', 'A new umbrella.', 'Life in Taipei.', 'The weather in four cities.'], a: 3, ev: 0, why: '整篇在說四個城市今天的天氣。' }
        ] },
      { n: 3, title: 'Our Neighbor, Mr. Lin',
        body: ['Mr. Lin lives next to us.', 'He is a farmer, and he is seventy years old.', 'He gets up at five every morning.', 'He feeds his chickens and works on his farm.',
          'He grows tomatoes, potatoes, and carrots.', 'At noon, he has lunch under a big tree.', 'In the afternoon, he sells his vegetables at the market.', 'People like his vegetables because they are fresh.',
          'Mr. Lin doesn\'t have a car.', 'He rides an old bike to the market.', 'On weekends, my brother and I help him on the farm.', 'He teaches us a lot about plants.'],
        qs: [
          { k: 'detail', q: 'What does Mr. Lin do?', opts: ['He is a teacher.', 'He is a farmer.', 'He is a doctor.', 'He is a driver.'], a: 1, ev: 1, why: '第 2 句：林先生是農夫。' },
          { k: 'detail', q: 'What does Mr. Lin ride to the market?', opts: ['A bus.', 'A car.', 'A bike.', 'A horse.'], a: 2, ev: 9, why: '第 10 句：他騎一台舊腳踏車去市場。' },
          { k: 'vocab', q: 'What does "fresh" mean in the story?', opts: ['new and good', 'very old', 'very small', 'not cheap'], a: 0, ev: 7, why: 'fresh＝新鮮的，剛採的、品質好。' },
          { k: 'ref', q: 'Who are "us" in the last sentence?', opts: ['Mr. Lin and his wife.', 'The chickens.', 'The people at the market.', 'The writer and the writer\'s brother.'], a: 3, ev: 11, why: '第 11 句：週末我和哥哥去幫忙，所以 us＝作者和哥哥。' }
        ] }
    ],
    patterns: ['does-she-like', 'what-does-he-do', 'whats-the-weather', 'does-he-have-class'],
    grammar: ['present', 'do-does-on']
  });

  // ======================= 七下 Unit 3 How Often?（頻率副詞、How often、交通、問路）=======================
  const U3 = 'en-g7b-u3';
  G7.unit({
    id: U3,
    gram: [
      { h: '頻率副詞：多常做', rules: ['always 100% → usually → often → sometimes → seldom → never 0%', '放在一般動詞前面：I often walk to school.', '放在 be 動詞後面：She is never late.', 'never 本身就是「從不」，不要再加 don\'t'],
        ex: [{ en: 'I always brush my teeth before bed.', zh: '我睡前總是會刷牙。' }, { en: 'Kevin is often late for school.', zh: 'Kevin 常常上學遲到。' }],
        tip: '口訣：一般動詞「前」、be 動詞「後」。' },
      { h: 'How often…? 問多久一次', rules: ['How often do you…?／How often does she…?', 'once 一次、twice 兩次、三次以上 three times、four times', 'a day 每天、a week 每週、a month 每月 → twice a week'],
        ex: [{ en: 'How often do you visit your grandma?', zh: '你多久去看一次奶奶？' }, { en: 'We visit her twice a month.', zh: '我們一個月去看她兩次。' }] },
      { h: 'How do you go to…? 交通方式', rules: ['by＋交通工具（中間不加 a／the）：by bus、by MRT、by train、by car、by bike', '走路：on foot，或直接說 walk to…（不說 by foot）', '也可以用動詞說：take the bus、ride a bike'],
        ex: [{ en: 'My dad usually takes the MRT to work.', zh: '我爸爸通常搭捷運上班。' }] },
      { h: '問路與指路', rules: ['問：Excuse me, where is the post office?', '指路：Go straight.／Turn left.／Turn right.', '說位置：It\'s on your left／right.、It\'s next to the bank.、It\'s between A and B.'],
        ex: [{ en: 'Turn left at the corner and go straight.', zh: '在轉角左轉，然後直走。' }] }
    ],
    errs: [
      { wrong: 'I go always to school by bus.', right: 'I always go to school by bus.', why: '頻率副詞放在一般動詞前面' },
      { wrong: 'She never is late.', right: 'She is never late.', why: '頻率副詞放在 be 動詞後面' },
      { wrong: 'I go to school by foot.', right: 'I go to school on foot.', why: '走路是 on foot' },
      { wrong: 'I don\'t never eat candy.', right: 'I never eat candy.', why: 'never 已經是否定，不再加 don\'t' },
      { wrong: 'How often do you swim? Two times in a week.', right: 'Twice a week.', why: '兩次說 twice；每週說 a week' },
      { wrong: 'I go to school by a bus.', right: 'I go to school by bus.', why: 'by＋交通工具中間不加 a／the' }
    ],
    sents: [
      ...G7.gen.freq({ unit: U3, n: 28 }),
      ...G7.gen.howGo({ unit: U3, n: 18 }),
      S('c1', 'fq', 'I always brush my teeth before bed.', '我睡前總是會刷牙。', 'I 配原形 brush；always 放在動詞前', [K('v', 'brush', ['brushes', 'brushing', 'to brush'], 'I 配原形 brush')], 'I always …'),
      S('c2', 'fq', 'My dad usually takes the MRT to work.', '我爸爸通常搭捷運上班。', 'my dad → takes', [K('v', 'takes', ['take', 'taking', 'to take'], 'my dad 是第三人稱單數 → takes')]),
      S('c3', 'fq', 'Kevin is often late for school on Mondays.', 'Kevin 星期一常常上學遲到。', 'late 是形容詞 → 用 be 動詞，often 放在 is 後面', [K('be', 'is', ['are', 'am', 'does'], 'Kevin 一個人配 is；遲到 late 要用 be 動詞')], 'Kevin is …'),
      S('c4', 'fq', 'We seldom eat out on school nights.', '我們上學日的晚上很少外食。', 'seldom＝很少，放在動詞前', [K('fq', 'seldom', ['seldoms', 'few', 'little'], '「很少」＝seldom，放在一般動詞前面', '很少')]),
      S('c5', 'ho', 'How often do you visit your grandma?', '你多久去看一次奶奶？', '問多久一次：How often', [K('often', 'often', ['many', 'much', 'old'], '「多久一次」＝How often')], 'How often …'),
      S('c6', 'ho', 'We visit her twice a month.', '我們一個月去看她兩次。', '兩次＝twice', [K('tms', 'twice', ['two', 'twices', 'double'], '「兩次」＝twice', '兩次')]),
      S('c7', 'ho', 'My sister practices the piano three times a week.', '我姊姊一星期練三次鋼琴。', '三次以上用 times', [K('tms', 'times', ['time', 'timeses', 'timing'], '三次以上：three times', '三次')], 'My sister …'),
      S('c8', 'tr', 'How do you go to the night market?', '你怎麼去夜市？', '問「怎麼去」用 How', [K('wh', 'How', ['What', 'Who', 'Which'], '問「怎麼去」用 How')]),
      S('c9', 'tr', 'We take the bus there with our mom.', '我們跟媽媽一起搭公車去那裡。', 'we 配原形 take', [K('v', 'take', ['takes', 'taking', 'to take'], 'we 配原形 take')], 'We take …'),
      S('c10', 'tr', 'Mia rides her bike to school every day.', 'Mia 每天騎腳踏車上學。', 'Mia → rides', [K('v', 'rides', ['ride', 'riding', 'to ride'], 'Mia 是第三人稱單數 → rides')]),
      S('c11', 'tr', 'Grandpa and Grandma walk to the park every morning.', '爺爺和奶奶每天早上走路去公園。', '兩個人 → 原形 walk', [K('v', 'walk', ['walks', 'walking', 'to walk'], '「爺爺和奶奶」是複數 → 原形 walk')], 'Grandpa and Grandma …'),
      S('c12', 'fq', 'Ben never takes a taxi because it is expensive.', 'Ben 從不搭計程車，因為很貴。', 'never＝從不，放在動詞前，不再加 don\'t', [K('fq', 'never', ['nevers', 'no', 'not'], '「從不」＝never，放在一般動詞前面', '從不')]),
      S('c13', 'wy', 'Excuse me, where is the post office?', '不好意思，請問郵局在哪裡？', '問地點用 Where', [K('wh', 'where', ['what', 'who', 'how'], '問「在哪裡」用 where')], 'Excuse me, where …'),
      S('c14', 'wy', 'Turn left at the corner and go straight.', '在轉角左轉，然後直走。', '指路用祈使句，動詞原形開頭', [K('v', 'go', ['goes', 'going', 'to go'], '祈使句用原形 go')]),
      S('c15', 'wy', 'The bank is on your right, next to the bookstore.', '銀行在你的右手邊，在書店旁邊。', '在右手邊＝on your right', [K('prep', 'on', ['in', 'to', 'of'], '「在你的右邊」＝on your right')], 'The bank is …'),
      S('c16', 'wy', 'The museum is between the park and the hospital.', '博物館在公園和醫院中間。', 'between A and B', [K('prep', 'and', ['or', 'to', 'with'], '在兩者中間：between A and B')]),
      S('c17', 'wy', 'Turn right, and you can see the train station.', '右轉，你就可以看到火車站。', 'can 後面接原形', [K('v', 'see', ['sees', 'seeing', 'to see'], 'can 後面接原形 see')], 'Turn right …'),
      S('c18', 'ho', 'How often does your brother clean his room?', '你哥哥多久打掃一次他的房間？', 'your brother 的問句 → does', [K('do', 'does', ['do', 'is', 'are'], 'your brother 是第三人稱單數 → does')]),
      S('c19', 'ho', 'He cleans it once a week, on Saturday mornings.', '他一星期打掃一次，在星期六早上。', '一次＝once', [K('tms', 'once', ['one', 'ones', 'onces'], '「一次」＝once', '一次')], 'He cleans it …'),
      S('c20', 'fq', 'Students are never late for Mr. Wang\'s class.', '學生上王老師的課從不遲到。', 'students 配 are；never 放在 be 後面', [K('be', 'are', ['is', 'do', 'does'], 'students 是複數 → are；late 要用 be 動詞')]),
      S('c21', 'fq', 'I sometimes help my mom in the kitchen on weekends.', '我週末有時候會在廚房幫媽媽。', 'sometimes＝有時候，放在動詞前', [K('fq', 'sometimes', ['sometime', 'some', 'somebody'], '「有時候」＝sometimes（有 s）', '有時候')], 'I sometimes …'),
      S('c22', 'fq', 'My house is near the MRT station, so I usually walk there.', '我家在捷運站附近，所以我通常走路過去。', 'usually＝通常，放在動詞前', [K('fq', 'usually', ['usual', 'use', 'uses'], '「通常」＝usually，放在一般動詞前面', '通常')]),
      S('c23', 'fq', 'Do you often go to the library on Saturdays?', '你星期六常常去圖書館嗎？', 'you 的問句 → Do', [K('do', 'Do', ['Does', 'Are', 'Is'], 'you 的問句用 Do')], 'Do you often …'),
      S('c24', 'tr', 'My cousins live in Tainan, so we seldom see them.', '我的表兄弟姊妹住在台南，所以我們很少見到他們。', '複數主詞 → 原形 live', [K('v', 'live', ['lives', 'living', 'to live'], '「我的表兄弟姊妹」是複數 → 原形 live')]),
      S('c25', 'tr', 'Take bus 21 and get off at the zoo.', '搭 21 路公車，在動物園下車。', '祈使句用原形；下車＝get off', [K('v', 'get', ['gets', 'getting', 'to get'], '祈使句用原形 get')], 'Take bus 21 …')
    ],
    replies: [
      ...G7.rep.freq({ unit: U3, n: 12 }),
      ...G7.rep.howGo({ unit: U3, n: 12 }),
      R('r1', 'How often do you go swimming?', '📅 一星期兩次', 'I go swimming twice a week.', ['I go swimming two a week.', 'I go swimming twice week.', 'Yes, I do.'], 'w', '兩次＝twice；每週＝a week'),
      R('r2', 'How often does Amy eat breakfast?', '📅 每天', 'She eats breakfast every day.', ['She eat breakfast every day.', 'She eats breakfast every days.', 'Yes, she does.'], 'w', 'she → eats；every 後面接單數 day'),
      R('r3', 'How do you go to school?', '🚇 捷運', 'I go to school by MRT.', ['I go to school by the MRT.', 'I go to school on MRT.', 'Yes, I do.'], 'w', 'by＋交通工具，中間不加 the'),
      R('r4', 'How does your father go to work?', '🚗 開車', 'He drives to work.', ['He drive to work.', 'He goes to work by a car.', 'He is drive to work.'], 'w', 'he → drives；by car 中間不加 a'),
      R('r5', 'Do you often walk to school?', '⭕ 是', 'Yes, I do.', ['Yes, I often.', 'Yes, I am.', 'No, I don\'t.'], 'y', 'Do 問就用 do 答'),
      R('r6', 'Is Tom often late for school?', '❌ 從不', 'No, he isn\'t. He is never late.', ['No, he doesn\'t. He is never late.', 'No, he isn\'t. He never is late.', 'Yes, he is. He is never late.'], 'n', 'Is 問用 isn\'t 答；never 放在 is 後面'),
      R('r7', 'Excuse me, where is the library?', '⬆️ 直走再右轉', 'Go straight and turn right.', ['Goes straight and turn right.', 'Go straight and turning right.', 'Yes, it is.'], 'w', '指路用祈使句：原形動詞開頭'),
      R('r8', 'Where is the post office?', '📍 在銀行旁邊', 'It\'s next to the bank.', ['It\'s next the bank.', 'It\'s in next to the bank.', 'They\'re next to the bank.'], 'w', '在旁邊＝next to'),
      R('r9', 'How often do you clean your bedroom?', '📅 一個月一次', 'I clean it once a month.', ['I clean it one a month.', 'I clean it once month.', 'I clean it once in month.'], 'w', '一次＝once；每月＝a month'),
      R('r10', 'Does your sister take the bus to school?', '❌ 她走路', 'No, she doesn\'t. She walks.', ['No, she isn\'t. She walks.', 'No, she doesn\'t. She walk.', 'Yes, she does. She walks.'], 'n', 'Does 問用 doesn\'t 答；she → walks'),
      R('r11', 'How often do they have music class?', '📅 一星期三次', 'They have music class three times a week.', ['They have music class three time a week.', 'They has music class three times a week.', 'They have music class three times week.'], 'w', '三次以上用 times；they 配 have'),
      R('r12', 'How do you go to Kaohsiung?', '🚆 火車', 'I go there by train.', ['I go there by a train.', 'I go there on train.', 'I go to there by train.'], 'w', 'by train 不加 a；there 前面不加 to')
    ],
    dialog: {
      lines: [
        { en: 'Excuse me. Is there a bookstore near here?', zh: '不好意思，這附近有書店嗎？' },
        { en: 'Yes, there is. It\'s on Park Road.', zh: '有，在公園路上。' },
        { en: 'How do I get there?', zh: '我要怎麼去那裡？' },
        { en: 'Go straight, and then turn left at the bank.', zh: '直走，然後在銀行那裡左轉。' },
        { en: 'It\'s next to a coffee shop.', zh: '它在一家咖啡店旁邊。' },
        { en: 'Can I walk there?', zh: '我可以走路過去嗎？' },
        { en: 'Sure. It\'s only five minutes on foot.', zh: '可以，走路只要五分鐘。' },
        { en: 'Thank you. Do you often go there?', zh: '謝謝。你常去那裡嗎？' },
        { en: 'Yes, I go there twice a week.', zh: '對，我一星期去兩次。' },
        { en: 'I always buy comics there.', zh: '我總是在那裡買漫畫。' },
        { en: 'Me too! I love comics.', zh: '我也是！我超愛漫畫。' },
        { en: 'Have a nice day!', zh: '祝你有美好的一天！' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問同學「你多久去一次圖書館？」，你會說：', options: ['How often do you visit the library?', 'How many do you visit the library?', 'How often you visit the library?', 'How often do you visits the library?'], answer: 'How often do you visit the library?', why: '問多久一次：How often do you＋原形…?' },
        { id: 'c2', prompt: 'How do you go to school?', sub: '你每天騎腳踏車上學，選出最適合的回答', options: ['I ride a bike to school.', 'I go to school by foot.', 'Yes, I do.', 'I go to school twice a day.'], answer: 'I ride a bike to school.', why: 'How 問交通方式 → 騎腳踏車 ride a bike' },
        { id: 'c3', prompt: '想說「她從不遲到」，你會說：', options: ['She is never late.', 'She never is late.', 'She isn\'t never late.', 'She never late.'], answer: 'She is never late.', why: 'never 放在 be 動詞後面，不再加 not' },
        { id: 'c4', prompt: 'Excuse me. Where is the hospital?', sub: '醫院就在前面的右手邊，選出最適合的回答', options: ['Go straight. It\'s on your right.', 'Go straight. It\'s in your right.', 'Yes, it is.', 'It\'s twice a week.'], answer: 'Go straight. It\'s on your right.', why: '在右手邊＝on your right' }
      ]
    },
    read: [
      { n: 1, k: 'cloze', title: 'Getting Around in Taipei',
        body: ['I live in Taipei, and I __(1)__ take the MRT to school.', 'The MRT station is only five minutes from my home.', 'It is fast and clean.', 'On rainy days, my dad __(2)__ me to school by car.',
          'I __(3)__ ride my bike to school because the streets are busy.', 'On weekends, my family goes to the mountains by train.', 'We go there __(4)__ a month.',
          'I love the trains because I can see the mountains and the sea.', 'How do you get around in your city?'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['usual', 'usually', 'use', 'uses'], a: 1, ev: 0, why: '頻率副詞 usually 放在一般動詞 take 前面' },
          { q: 'Which word goes in (2)?', opts: ['takes', 'take', 'taking', 'to take'], a: 0, ev: 3, why: 'my dad 是第三人稱單數 → takes' },
          { q: 'Which word goes in (3)?', opts: ['nevers', 'no', 'never', 'not'], a: 2, ev: 4, why: '「從不」＝never，放在動詞前面' },
          { q: 'Which word goes in (4)?', opts: ['two', 'twices', 'double', 'twice'], a: 3, ev: 6, why: '兩次＝twice；twice a month＝一個月兩次' }
        ] },
      { n: 2, title: 'Exercise in Our Class',
        body: ['There are thirty students in our class.', 'Ten students exercise every day.', 'They usually run or play basketball after school.', 'Twelve students exercise two or three times a week.',
          'They often swim or ride bikes on weekends.', 'Five students exercise once a week.', 'Three students never exercise.', 'They say they are too busy with homework.',
          'Our teacher says exercise is good for our bodies and our minds.', 'She also says ten minutes a day is a good start.', 'So let\'s exercise together after school!'],
        qs: [
          { k: 'detail', q: 'How many students exercise every day?', opts: ['Three.', 'Five.', 'Ten.', 'Twelve.'], a: 2, ev: 1, why: '第 2 句：十個學生每天運動。' },
          { k: 'detail', q: 'What do the ten students usually do?', opts: ['They run or play basketball.', 'They swim on weekends.', 'They do homework.', 'They never exercise.'], a: 0, ev: 2, why: '第 3 句：他們通常跑步或打籃球。' },
          { k: 'infer', q: 'Why don\'t three students exercise?', opts: ['They don\'t like sports.', 'They are busy with homework.', 'They are sick.', 'They live far away.'], a: 1, ev: 7, why: '第 8 句：他們說功課太忙。' },
          { k: 'main', q: 'What is this mainly about?', opts: ['A new teacher.', 'Fun homework.', 'A trip to the mountains.', 'How often the students exercise.'], a: 3, ev: 1, why: '整篇在說全班同學多久運動一次。' }
        ] },
      { n: 3, title: 'How to Get to My House',
        body: ['Hi, Emma!', 'Here is how to get to my house from the MRT station.', 'Leave the station and walk to the corner.', 'Turn right at the corner, and go straight for two blocks.',
          'You can see a big park on your left.', 'My house is across from the park.', 'It is a white house with a red door.', 'There is a bookstore next to it.',
          'Please call me at the station.', 'My mom and I can meet you there.', 'See you on Saturday!', 'Your friend, Mia'],
        qs: [
          { k: 'detail', q: 'Where is Mia\'s house?', opts: ['Across from the park.', 'Next to the MRT station.', 'In the park.', 'Behind the bookstore.'], a: 0, ev: 5, why: '第 6 句：Mia 家在公園對面。' },
          { k: 'detail', q: 'What color is the door of Mia\'s house?', opts: ['White.', 'Red.', 'Blue.', 'Green.'], a: 1, ev: 6, why: '第 7 句：白色的房子、紅色的門。' },
          { k: 'ref', q: 'What does "it" mean in "There is a bookstore next to it"?', opts: ['The park.', 'The MRT station.', 'Mia\'s house.', 'The corner.'], a: 2, ev: 7, why: '前一句在說 Mia 的家，it＝Mia 的家。' },
          { k: 'infer', q: 'How does Emma probably go to Mia\'s house?', opts: ['By car.', 'By bike.', 'By taxi.', 'By MRT and on foot.'], a: 3, ev: 1, why: '從捷運站出來再走路過去。' }
        ] }
    ],
    patterns: ['how-often', 'i-usually', 'how-go', 'go-straight'],
    grammar: ['frequency']
  });
})();
