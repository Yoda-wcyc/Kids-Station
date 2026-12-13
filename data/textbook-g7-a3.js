/* 國一英文 textbook-g7-a3.js — EN4 單元包 七上 C，2026-12-03：en-g7a-u6 What Are You Doing?（現在進行式、What time／What day）、en-g7a-u7 There Is a Park Near My School（There is／are、How many…are there?、some／any）。
   規格：_deploy/kids-member/docs/G7_ENGLISH_SPEC.md §6-3、§10-2、§12；格式：data/TEXTBOOK_G7_FORMAT.md。全部原創；人名只用 gept/vocab/names.js；只呼叫 G7.gen／G7.rep。
   七上不用過去式、未來式；u6 以前沒教現在簡單式（一般動詞），人工句只用 be、can、祈使句、Let's、進行式、There is／are。聽力 pic／talk 由 EN-L 另檔掛。 */
(function () {
  'use strict';
  const G7 = window.G7;

  // ======================= u6 What Are You Doing? =======================
  const U6 = 'en-g7a-u6';
  // 進行式只挑「正在做」說得自然的動作（不放 go：避免 be going to 跟未來式混；不放 visit／see：中文「正在去看」不順）
  const PROG_V = ['play', 'eat', 'have', 'drink', 'read', 'write', 'watch', 'cook', 'clean', 'wash', 'study', 'ride', 'sing', 'draw', 'fly', 'make', 'buy', 'take', 'come', 'listen', 'do', 'swim', 'run', 'dance', 'sleep', 'jog'];
  const ING = (w, opts, why, cue) => Object.assign({ fam: 'v', w, opts, why: why || 'be 動詞＋V-ing＝正在…' }, cue ? { cue } : {});
  const BE = (w, why) => ({ fam: 'be', w, opts: /^[A-Z]/.test(w) ? [w].concat(['Am', 'Is', 'Are', 'Be'].filter(x => x !== w)) : [w].concat(['am', 'is', 'are', 'be'].filter(x => x !== w)), why });

  G7.unit({
    id: U6,
    gram: [
      { h: '現在進行式：正在做什麼', rules: ['am／is／are＋V-ing＝「正在…」', 'I am → I\'m；he／she／it／一個人 is；you／we／they／兩個以上 are', '線索字：now、right now、at the moment，或句子前面有 Look!、Listen!'],
        ex: [{ en: 'Look! The cat is sleeping on the sofa.', zh: '你看！貓正在沙發上睡覺。' }, { en: 'We are cleaning the classroom now.', zh: '我們現在正在打掃教室。' }],
        tip: '先找主詞決定 am／is／are，再把動詞改成 V-ing，兩個都不能少。' },
      { h: 'V-ing 怎麼拼', rules: ['大部分直接加 ing：play → playing、read → reading', '字尾不發音的 e：去 e 加 ing：make → making、write → writing', '短母音＋一個子音：重複字尾再加 ing：swim → swimming、run → running、sit → sitting', '字尾 ie：改成 y 加 ing：lie → lying'],
        ex: [{ en: 'The boys are swimming in the river.', zh: '男孩們正在河裡游泳。' }],
        tip: 'swim、run、jog、sit、get、stop 這幾個要重複最後一個字母。' },
      { h: '否定、問句、簡答', rules: ['否定：be 動詞後面加 not → He is not sleeping.', '問句：把 be 動詞搬到最前面 → Are you reading?', '簡答：Yes, I am.／No, I\'m not.；Yes, she is.／No, she isn\'t.（肯定簡答不縮寫）', '問在做什麼：What are you doing? → I\'m reading a book.'],
        ex: [{ en: 'Is your brother doing his homework?', zh: '你弟弟正在寫功課嗎？' }, { en: 'What are they doing?', zh: '他們正在做什麼？' }] },
      { h: '問時間、問星期幾', rules: ['問幾點：What time is it? → It\'s seven thirty.（7:30）', '整點才加 o\'clock：It\'s nine o\'clock.（9:00）；有分鐘就不加', ':05 念 oh five：6:05＝six oh five', '問星期幾：What day is today? → It\'s Monday.（星期第一個字母大寫）'],
        ex: [{ en: 'What time is it? It is ten fifteen.', zh: '現在幾點？現在是 10:15。' }, { en: 'Today is Friday.', zh: '今天星期五。' }],
        tip: '先念「幾點」再念「幾分」：8:45＝eight forty-five。' }
    ],
    errs: [
      { wrong: 'He swiming now.', right: 'He is swimming now.', why: '少了 be 動詞；swim 要重複 m 再加 ing' },
      { wrong: 'I am play the piano.', right: 'I am playing the piano.', why: 'be 動詞後面接 V-ing，不接原形' },
      { wrong: 'Is she cook dinner?', right: 'Is she cooking dinner?', why: '進行式問句一樣要 V-ing' },
      { wrong: 'Are you reading? Yes, I\'m.', right: 'Yes, I am.', why: '肯定簡答不縮寫' },
      { wrong: 'It\'s seven o\'clock thirty.', right: 'It\'s seven thirty.', why: '有分鐘就不加 o\'clock' },
      { wrong: 'Today is monday.', right: 'Today is Monday.', why: '星期第一個字母一定大寫' }
    ],
    sents: [
      ...G7.gen.prog({ unit: U6, n: 36, verbs: PROG_V }),
      ...G7.gen.time({ unit: U6, n: 16 }),
      // ---- 人工句：Look!／Listen! 情境、電話裡問在做什麼、時間星期 ----
      { key: 's1', g: 'look', en: 'Look! The cat is sleeping on the sofa.', zh: '你看！貓正在沙發上睡覺。', why: 'Look! 是線索，正在發生 → is＋V-ing',
        ask: { prompt: '說說看：你看！貓正在沙發上睡覺', hint: 'Look! The cat …' }, blanks: [ING('sleeping', ['sleeping', 'sleep', 'sleeps', 'sleeped'])] },
      { key: 's2', g: 'look', en: 'Listen! Mia is singing in her room.', zh: '你聽！Mia 正在她房間裡唱歌。', why: 'Mia 一個人 → is＋singing',
        blanks: [BE('is', 'Mia 一個人 → is')] },
      { key: 's3', g: 'look', en: 'Be quiet, please. The baby is sleeping.', zh: '請安靜。小嬰兒正在睡覺。', why: '祈使句請對方安靜；the baby 一個 → is',
        ask: { prompt: '說說看：請安靜。小嬰兒正在睡覺', hint: 'Be quiet, …' }, blanks: [BE('is', 'the baby 一個 → is')] },
      { key: 's4', g: 'look', en: 'Look! Those boys are running to the bus stop.', zh: '你看！那些男孩正跑向公車站。', why: 'run 短母音＋一個子音 → running',
        blanks: [ING('running', ['running', 'runing', 'run', 'runs'], 'run → 重複 n 再加 ing')] },
      { key: 's5', g: 'look', en: 'Look at the sky! The birds are flying over the river.', zh: '你看天空！鳥兒正飛過河面。', why: 'the birds 兩隻以上 → are＋flying',
        ask: { prompt: '說說看：你看天空！鳥兒正飛過河面', hint: 'Look at the sky! …' }, blanks: [ING('flying', ['flying', 'flies', 'fly', 'flys'])] },
      { key: 's6', g: 'look', en: 'Hurry up! The bus is coming.', zh: '快一點！公車來了。', why: 'come 去 e 加 ing → coming',
        blanks: [ING('coming', ['coming', 'comeing', 'come', 'comes'], 'come 字尾 e 不發音 → 去 e 加 ing')] },
      { key: 's7', g: 'look', en: 'Look! My grandfather is lying on the grass.', zh: '你看！我爺爺正躺在草地上。', why: 'lie 字尾 ie → 改 y 加 ing',
        blanks: [ING('lying', ['lying', 'lieing', 'lie', 'lies'], 'lie → lying（ie 改 y 再加 ing）')] },
      { key: 's8', g: 'look', en: 'Please turn off the TV. Grandma is sleeping.', zh: '請把電視關掉。奶奶正在睡覺。', why: '祈使句 Please＋原形；奶奶正在睡 → is sleeping',
        ask: { prompt: '說說看：請把電視關掉。奶奶正在睡覺', hint: 'Please turn off …' }, blanks: [ING('sleeping', ['sleeping', 'sleep', 'sleeps', 'to sleep'])] },
      { key: 's9', g: 'call', en: 'What are you doing now?', zh: '你現在在做什麼？', why: '問在做什麼：What are you doing?',
        ask: { prompt: '問問看：你現在在做什麼', hint: 'What are …' }, blanks: [ING('doing', ['doing', 'do', 'does', 'to do'], 'What are you doing? 的 doing')] },
      { key: 's10', g: 'call', en: 'I am making a card for my mother.', zh: '我正在做一張卡片給我媽媽。', why: 'I 配 am；make 去 e 加 ing',
        blanks: [ING('making', ['making', 'makeing', 'make', 'makes'], 'make 字尾 e 不發音 → making')] },
      { key: 's11', g: 'call', en: 'My parents are not watching TV. They are reading.', zh: '我爸媽沒有在看電視。他們在看書。', why: '否定：are 後面加 not',
        ask: { prompt: '說說看：我爸媽沒有在看電視。他們在看書', hint: 'My parents are …' }, blanks: [{ fam: 'neg', w: 'not', opts: ['not', "don't", 'no', "isn't"], why: '進行式的否定：be 動詞後面加 not' }] },
      { key: 's12', g: 'call', en: 'Are you listening to me, Tom?', zh: 'Tom，你有在聽我說話嗎？', why: 'listen to＋人；問句 Are you …ing?',
        blanks: [{ fam: 'prep', w: 'to', opts: ['to', 'at', 'on', 'in'], why: '聽某人說話：listen to' }] },
      { key: 's13', g: 'call', en: 'Ben is swimming, and Lily is jogging.', zh: 'Ben 在游泳，Lily 在慢跑。', why: 'jog 短母音＋一個子音 → jogging',
        ask: { prompt: '說說看：Ben 在游泳，Lily 在慢跑', hint: 'Ben is …' }, blanks: [ING('jogging', ['jogging', 'joging', 'jog', 'jogs'], 'jog → 重複 g 再加 ing')] },
      { key: 's14', g: 'call', en: 'Sorry, I can\'t talk now. I am taking a bath.', zh: '抱歉，我現在不能講話。我正在洗澡。', why: 'take 去 e 加 ing → taking',
        blanks: [ING('taking', ['taking', 'takeing', 'take', 'takes'], 'take 字尾 e 不發音 → taking')] },
      { key: 's15', g: 'clk', en: 'It is six forty now. Dinner is ready.', zh: '現在是 6:40。晚餐好了。', why: '6:40 念 six forty',
        ask: { prompt: '說說看：現在是 6:40。晚餐好了', hint: 'It is six …' }, blanks: [{ fam: 'num', w: 'forty', opts: ['forty', 'fourty', 'fourteen', 'four'], cue: '6:40', why: '40＝forty（沒有 u）' }] },
      { key: 's16', g: 'clk', en: 'It is seven o\'clock. Let\'s eat breakfast.', zh: '現在是 7:00。我們吃早餐吧。', why: '整點加 o\'clock；Let\'s＋原形',
        blanks: [{ fam: 'tm', w: 'o\'clock', opts: ['o\'clock', 'clock', 'hour', 'time'], cue: '7:00', why: '整點：數字＋o\'clock' }] },
      { key: 's17', g: 'clk', en: 'Today is Saturday, so we are not at school.', zh: '今天星期六，所以我們不在學校。', why: '星期第一個字母大寫',
        ask: { prompt: '說說看：今天星期六，所以我們不在學校', hint: 'Today is …' }, blanks: [{ fam: 'day', w: 'Saturday', opts: ['Saturday', 'saturday', 'Saturdays', 'Sunday'], cue: '星期六', why: '星期六＝Saturday（第一個字母大寫）' }] },
      { key: 's18', g: 'clk', en: 'What day is it today? It is Wednesday.', zh: '今天星期幾？今天星期三。', why: '問星期幾用 What day',
        blanks: [{ fam: 'wh', w: 'day', opts: ['day', 'time', 'date', 'week'], why: '問「星期幾」：What day …?' }] },
      { key: 's19', g: 'clk', en: 'It is nine fifteen. The students are running on the playground.', zh: '現在是 9:15。學生們正在操場上跑步。', why: '9:15 念 nine fifteen；the students → are',
        blanks: [BE('are', 'the students 兩個以上 → are')] },
      { key: 's20', g: 'clk', en: 'It is eleven thirty, but my brother is still sleeping.', zh: '已經 11:30 了，我哥哥還在睡覺。', why: 'still＝還在；my brother 一個人 → is',
        ask: { prompt: '說說看：已經 11:30 了，我哥哥還在睡覺', hint: 'It is eleven …' }, blanks: [{ fam: 'num', w: 'thirty', opts: ['thirty', 'thirteen', 'three', 'third'], cue: '11:30', why: '30＝thirty' }] }
    ],
    replies: [
      ...G7.rep.prog({ unit: U6, n: 22, verbs: PROG_V }),
      { key: 'r1', card: 'rq1', q: 'What are you doing?', cue: '📖 看書', en: 'I\'m reading a book.', wrong: ['I\'m read a book.', 'I reading a book.', 'Yes, I am.'], kind: 'w', why: 'What are you doing? → I\'m＋V-ing' },
      { key: 'r2', card: 'rq2', q: 'What is your sister doing?', cue: '🎹 彈鋼琴', en: 'She is playing the piano.', wrong: ['She playing the piano.', 'She is play the piano.', 'He is playing the piano.'], kind: 'w', why: 'your sister → she is＋V-ing' },
      { key: 'r3', card: 'rq3', q: 'What are they doing?', cue: '🏀 打籃球', en: 'They are playing basketball.', wrong: ['They is playing basketball.', 'They are play basketball.', 'Yes, they are.'], kind: 'w', why: 'they 配 are＋V-ing' },
      { key: 'r4', card: 'rq4', q: 'What time is it?', cue: '🕖 7:00', en: 'It\'s seven o\'clock.', wrong: ['It\'s seven clock.', 'It\'s seven o\'clock thirty.', 'It\'s Monday.'], kind: 'w', why: '整點：數字＋o\'clock' },
      { key: 'r5', card: 'rq4', q: 'What time is it?', cue: '🕤 9:30', en: 'It\'s nine thirty.', wrong: ['It\'s nine o\'clock thirty.', 'It\'s thirty nine.', 'It\'s Tuesday.'], kind: 'w', why: '先念幾點再念幾分：9:30＝nine thirty' },
      { key: 'r6', card: 'rq6', q: 'What day is today?', cue: '📅 星期三', en: 'It\'s Wednesday.', alts: ['It is Wednesday.'], wrong: ['It\'s wednesday.', 'It\'s seven thirty.', 'Yes, it is.'], kind: 'w', why: '問星期幾 → It\'s＋星期（大寫）' },
      { key: 'r7', card: 'rq6', q: 'What day is today?', cue: '📅 星期六', en: 'It\'s Saturday.', alts: ['It is Saturday.'], wrong: ['It\'s saturday.', 'It\'s Saturdays.', 'It\'s six o\'clock.'], kind: 'w', why: '問星期幾 → It\'s＋星期（大寫、不加 s）' },
      { key: 'r8', card: 'rq8', q: 'Is your mother cooking now?', cue: '❌ 不是，她在洗碗', en: 'No, she isn\'t. She is washing the dishes.', wrong: ['No, she doesn\'t. She is washing the dishes.', 'No, she isn\'t. She washing the dishes.', 'Yes, she is. She is washing the dishes.'], kind: 'n', why: 'Is 問就用 isn\'t 答，再說她正在做什麼' },
      { key: 'r9', card: 'rq9', q: 'Are you sleeping, Ben?', cue: '❌ 不是，我在看書', en: 'No, I\'m not. I\'m reading.', wrong: ['No, I\'m not. I reading.', 'No, I am. I\'m reading.', 'No, I don\'t. I\'m reading.'], kind: 'n', why: 'Are you …? → No, I\'m not.' },
      { key: 'r10', card: 'rq10', q: 'Who is singing?', cue: '🎤 Lily', en: 'Lily is singing.', wrong: ['Lily singing.', 'Lily is sing.', 'Lily are singing.'], kind: 'w', why: 'Lily 一個人 → is＋singing' },
      { key: 'r11', card: 'rq11', q: 'Where are the children playing?', cue: '📍 公園', en: 'They are playing in the park.', wrong: ['They are play in the park.', 'They playing in the park.', 'They is playing in the park.'], kind: 'w', why: 'the children → they are＋V-ing' },
      { key: 'r12', card: 'rq12', q: 'What is your grandfather doing?', cue: '📺 看電視', en: 'He is watching TV.', wrong: ['He watching TV.', 'He is watch TV.', 'She is watching TV.'], kind: 'w', why: 'grandfather → he is＋V-ing' },
      { key: 'r13', card: 'rq13', q: 'Can you play now?', cue: '❌ 我在寫功課', en: 'No, I can\'t. I\'m doing my homework.', wrong: ['No, I can. I\'m doing my homework.', 'No, I can\'t. I doing my homework.', 'No, I\'m not. I\'m doing my homework.'], kind: 'n', why: 'Can 問就用 can\'t 答，再說正在做什麼' },
      { key: 'r14', card: 'rq14', q: 'Is it ten o\'clock now?', cue: '⭕ 是', en: 'Yes, it is.', wrong: ['Yes, it\'s.', 'Yes, it does.', 'No, it isn\'t.'], kind: 'y', why: 'Is it …? → Yes, it is.（肯定不縮寫）' }
    ],
    dialog: {
      lines: [
        { en: 'Hello, this is Mia. Can I speak to Ben?', zh: '喂，我是 Mia。我可以跟 Ben 說話嗎？' },
        { en: 'Hi, Mia. This is Ben.', zh: '嗨，Mia。我就是 Ben。' },
        { en: 'What are you doing, Ben?', zh: 'Ben，你在做什麼？' },
        { en: 'I am doing my math homework.', zh: '我正在寫數學功課。' },
        { en: 'Are you busy right now?', zh: '你現在很忙嗎？' },
        { en: 'Not really. What time is it?', zh: '還好。現在幾點？' },
        { en: 'It is four thirty.', zh: '現在是 4:30。' },
        { en: 'Let\'s play basketball in the park.', zh: '我們去公園打籃球吧。' },
        { en: 'Good idea. Is your brother playing, too?', zh: '好主意。你哥哥也要打嗎？' },
        { en: 'No, he isn\'t. He is sleeping.', zh: '不，他沒有。他正在睡覺。' },
        { en: 'OK. Let\'s meet at the park gate.', zh: '好。我們在公園大門見。' },
        { en: 'See you soon. Bye!', zh: '待會見。掰掰！' }
      ],
      choose: [
        { id: 'c1', prompt: '你打電話想找 Ben，你會說：', options: ['Can I speak to Ben?', 'Are you Ben speaking?', 'Where is Ben doing?', 'What is Ben?'], answer: 'Can I speak to Ben?', why: '電話裡找人：Can I speak to …?' },
        { id: 'c2', prompt: 'What are you doing?', sub: '你正在畫畫，選出最適合的回答', options: ['I\'m drawing a picture.', 'I draw a picture.', 'Yes, I am.', 'It\'s four thirty.'], answer: 'I\'m drawing a picture.', why: '問正在做什麼 → I\'m＋V-ing' },
        { id: 'c3', prompt: '朋友找你出去，可是你在寫功課，你會說：', options: ['Sorry, I can\'t. I\'m doing my homework.', 'Sorry, I can. I\'m doing my homework.', 'Good idea. I\'m sleeping.', 'Yes, I\'m.'], answer: 'Sorry, I can\'t. I\'m doing my homework.', why: '不能去 → Sorry, I can\'t.，再說正在做什麼' },
        { id: 'c4', prompt: 'What time is it?', sub: '時鐘是 8:15，選出最適合的回答', options: ['It\'s eight fifteen.', 'It\'s fifteen eight.', 'It\'s eight o\'clock fifteen.', 'It\'s Friday.'], answer: 'It\'s eight fifteen.', why: '先念幾點再念幾分：8:15＝eight fifteen' }
      ]
    },
    read: [
      { n: 1, title: 'A Busy Saturday Morning', body: [
        'Today is Saturday, and it is nine in the morning.',
        'Everyone in my family is busy.',
        'My father __(1)__ washing the car.',
        'My mother is __(2)__ lunch in the kitchen.',
        'My little brother and I __(3)__ cleaning our bedroom.',
        'Where is my sister?',
        'She is not at home.',
        'She is __(4)__ in the park with her friends.',
        'Our dog is sleeping under the table.',
        'It is the only lazy one in the house!'],
      qs: [
        { q: 'Which word goes in (1)?', opts: ['is', 'are', 'am', 'be'], a: 0, ev: 2, why: 'My father 一個人 → is washing。' },
        { q: 'Which word goes in (2)?', opts: ['cook', 'cooks', 'cooking', 'to cook'], a: 2, ev: 3, why: 'is 後面接 V-ing → is cooking。' },
        { q: 'Which word goes in (3)?', opts: ['am', 'are', 'is', 'be'], a: 1, ev: 4, why: '弟弟和我是兩個人 → are cleaning。' },
        { q: 'Which word goes in (4)?', opts: ['jog', 'jogs', 'joging', 'jogging'], a: 3, ev: 7, why: 'jog 要重複 g 再加 ing → jogging。' }] },
      { n: 2, title: 'A Call from Grandma', body: [
        'It is seven thirty in the evening.',
        'Emma is talking to her grandmother on the phone.',
        'Her grandmother is in Tainan now.',
        'Emma is telling her about her day.',
        'Her father is reading the newspaper on the sofa.',
        'Her mother is washing the dishes.',
        'Her brother, Jack, is not doing his homework.',
        'He is watching cartoons in his room.',
        'Emma is not happy about that.',
        '"Jack, turn off the TV and do your homework!"'],
      qs: [
        { q: 'What time is it?', opts: ['It is seven o\'clock.', 'It is seven thirty.', 'It is three thirty.', 'It is eleven thirty.'], a: 1, ev: 0, why: '第 1 句：seven thirty in the evening（晚上 7:30）。' },
        { q: 'Who is Emma talking to?', opts: ['Her mother.', 'Her brother.', 'Her grandmother.', 'Her teacher.'], a: 2, ev: 1, why: '第 2 句：Emma 正在跟奶奶講電話。' },
        { q: 'What is Jack doing?', opts: ['He is watching cartoons.', 'He is doing his homework.', 'He is washing the dishes.', 'He is reading the newspaper.'], a: 0, ev: 7, why: '第 8 句：他正在房間看卡通。' },
        { q: 'Why is Emma not happy?', opts: ['Her grandmother is sick.', 'Jack is not doing his homework.', 'Her father is not at home.', 'She is very hungry.'], a: 1, ev: 6, why: '第 7 句：Jack 沒在寫功課，所以 Emma 叫他關電視去寫。' }] },
      { n: 3, title: 'Ten O\'Clock at Our School', body: [
        'It is Friday, and it is ten o\'clock at our school.',
        'Class 7A is in the music room.',
        'The students are singing a song together.',
        'Class 7B is on the playground.',
        'Some students are running, and some are playing soccer.',
        'Class 7C is in the science room.',
        'Their teacher, Mr. Wang, is showing them some plants.',
        'Where is Class 7D?',
        'They are in the library.',
        'They are reading books quietly.'],
      qs: [
        { q: 'What is this reading mainly about?', opts: ['How to play soccer.', 'What the classes are doing at ten o\'clock.', 'A new music room.', 'A science test.'], a: 1, ev: 0, why: '第 1 句說 10 點的學校，後面每一句都在說各班正在做什麼。' },
        { q: 'Where is Class 7B?', opts: ['In the music room.', 'In the library.', 'On the playground.', 'In the science room.'], a: 2, ev: 3, why: '第 4 句：7B 在操場。' },
        { q: 'What are the students in the music room doing?', opts: ['They are singing.', 'They are reading.', 'They are running.', 'They are drawing.'], a: 0, ev: 2, why: '第 3 句：音樂教室裡的 7A 正在唱歌。' },
        { q: 'Who is Mr. Wang?', opts: ['A student in Class 7A.', 'A teacher of Class 7C.', 'A doctor.', 'A father of a student.'], a: 1, ev: 6, why: '第 7 句：their teacher, Mr. Wang＝7C 的老師。' }] }
    ],
    patterns: ['what-are-you-doing', 'what-is-he-doing', 'are-you-ing', 'is-he-ing', 'what-time', 'its-oclock', 'what-day', 'what-day-is-today', 'phone'],
    grammar: ['progressive', 'wh']
  });

  // ======================= u7 There Is a Park Near My School =======================
  const U7 = 'en-g7a-u7';
  const BE7 = (w, why) => BE(w, why);
  const ANY = (w, why) => ({ fam: 'any', w, opts: w === 'any' ? ['any', 'some', 'a', 'an'] : w === 'Any' ? ['Any', 'Some', 'A', 'An'] : ['some', 'any', 'a', 'an'], why: why || 'some 用在肯定句；any 用在否定句和問句' });

  G7.unit({
    id: U7,
    gram: [
      { h: 'There is／are：某個地方「有」', rules: ['There is＋一個（單數）或不可數 → There is a park near my school.', 'There are＋兩個以上（複數）→ There are two parks near my school.', '地點常放句尾：in the park、near my school、on the desk', 'There is 可以縮寫成 There\'s'],
        ex: [{ en: 'There is a big tree in front of the library.', zh: '圖書館前面有一棵大樹。' }, { en: 'There are three restaurants on this street.', zh: '這條街上有三家餐廳。' }],
        tip: 'is 還是 are，看 There 後面第一個名詞是一個還是很多個。' },
      { h: '否定、問句、some 和 any', rules: ['否定：There isn\'t a …／There aren\'t any …', '問句：Is there a …? → Yes, there is.／No, there isn\'t.', 'Are there any …? → Yes, there are.／No, there aren\'t.', 'some 用在肯定句；any 用在否定句和問句'],
        ex: [{ en: 'Are there any fish in the pond?', zh: '池塘裡有魚嗎？' }, { en: 'There isn\'t any milk in the bottle.', zh: '瓶子裡沒有牛奶。' }] },
      { h: 'How many…are there?：問有幾個', rules: ['How many＋複數名詞＋are there＋地點?', '回答：There are＋數字＋複數名詞.', '只有一個：There is one.；一個都沒有：There aren\'t any.'],
        ex: [{ en: 'How many students are there in your class?', zh: '你們班上有幾個學生？' }, { en: 'There are thirty students.', zh: '有三十個學生。' }] },
      { h: 'There is 跟 have 不一樣', rules: ['There is／are：某個地方有（東西在那裡）', 'have：某個人擁有', '✗ There have a park. → ✓ There is a park.'],
        ex: [{ en: 'There is a cat in my house.', zh: '我家裡有一隻貓。' }, { en: 'I have a cat.', zh: '我有一隻貓。' }],
        tip: '中文都說「有」，英文要先想：是「地方有」還是「人擁有」。' }
    ],
    errs: [
      { wrong: 'There have a park near my school.', right: 'There is a park near my school.', why: '「某地方有」用 There is，不用 have' },
      { wrong: 'There is two dogs in the yard.', right: 'There are two dogs in the yard.', why: 'two dogs 是複數 → are' },
      { wrong: 'Are there a bank near here?', right: 'Is there a bank near here?', why: 'a bank 一個 → Is there' },
      { wrong: 'How many dog are there?', right: 'How many dogs are there?', why: 'How many 後面接複數名詞' },
      { wrong: 'There isn\'t some milk.', right: 'There isn\'t any milk.', why: '否定句用 any' },
      { wrong: 'Is there a zoo? Yes, it is.', right: 'Yes, there is.', why: 'Is there 問就用 there is 答' }
    ],
    sents: [
      ...G7.gen.there({ unit: U7, n: 30 }),
      ...G7.gen.howMany({ unit: U7, n: 18 }),
      // ---- 人工句：社區地圖、校園導覽、some／any ----
      { key: 's1', g: 'map', en: 'There is a bakery across from the post office.', zh: '郵局對面有一家麵包店。', why: 'a bakery 一家 → There is',
        ask: { prompt: '說說看：郵局對面有一家麵包店', hint: 'There is …' }, blanks: [BE7('is', 'a bakery 一家 → is')] },
      { key: 's2', g: 'map', en: 'There are three restaurants on Green Street.', zh: '綠街上有三家餐廳。', why: 'three restaurants 複數 → There are',
        blanks: [BE7('are', 'three restaurants 複數 → are')] },
      { key: 's3', g: 'map', en: 'There is a big tree in front of the library.', zh: '圖書館前面有一棵大樹。', why: 'in front of＝在…前面',
        ask: { prompt: '說說看：圖書館前面有一棵大樹', hint: 'There is …' }, blanks: [{ fam: 'prep', w: 'front', opts: ['front', 'face', 'before', 'next'], why: '在…前面：in front of' }] },
      { key: 's4', g: 'map', en: 'There isn\'t a bus stop near my home.', zh: '我家附近沒有公車站。', why: '否定：There isn\'t a …',
        blanks: [{ fam: 'be', w: 'isn\'t', opts: ['isn\'t', 'aren\'t', 'don\'t', 'not'], why: 'a bus stop 一個 → isn\'t' }] },
      { key: 's5', g: 'map', en: 'There is a pond between the two buildings.', zh: '兩棟大樓中間有一個池塘。', why: 'between＝在兩者中間',
        ask: { prompt: '說說看：兩棟大樓中間有一個池塘', hint: 'There is …' }, blanks: [{ fam: 'prep', w: 'between', opts: ['between', 'behind', 'under', 'in'], why: '在兩個東西中間：between' }] },
      { key: 's6', g: 'map', en: 'There are two hospitals and a police station in our town.', zh: '我們鎮上有兩家醫院和一間警察局。', why: '第一個名詞 two hospitals 是複數 → are',
        blanks: [BE7('are', 'There 後面第一個名詞 two hospitals 是複數 → are')] },
      { key: 's7', g: 'map', en: 'There aren\'t any shops near the beach.', zh: '海邊附近沒有任何商店。', why: '否定句用 any',
        ask: { prompt: '說說看：海邊附近沒有任何商店', hint: 'There aren\'t …' }, blanks: [ANY('any')] },
      { key: 's8', g: 'map', en: 'There is a night market near the train station.', zh: '火車站附近有一個夜市。', why: 'a night market 一個 → is',
        blanks: [BE7('is', 'a night market 一個 → is')] },
      { key: 's9', g: 'sch', en: 'There is a nurse\'s office next to the music room.', zh: '音樂教室旁邊有一間保健室。', why: 'next to＝在…旁邊',
        ask: { prompt: '說說看：音樂教室旁邊有一間保健室', hint: 'There is …' }, blanks: [{ fam: 'prep', w: 'next', opts: ['next', 'side', 'front', 'between'], why: '在…旁邊：next to' }] },
      { key: 's10', g: 'sch', en: 'There are many students in the gym now.', zh: '現在體育館裡有很多學生。', why: 'many students 複數 → are',
        blanks: [BE7('are', 'many students 複數 → are')] },
      { key: 's11', g: 'sch', en: 'There are thirty-two students in my class.', zh: '我們班上有三十二個學生。', why: '32＝thirty-two；複數 → are',
        ask: { prompt: '說說看：我們班上有三十二個學生', hint: 'There are …' }, blanks: [{ fam: 'num', w: 'thirty-two', opts: ['thirty-two', 'thirteen-two', 'twenty-three', 'thirty-twelve'], cue: '32', why: '32＝thirty-two' }] },
      { key: 's12', g: 'sch', en: 'How many floors are there in this building?', zh: '這棟大樓有幾層樓？', why: 'How many＋複數名詞＋are there',
        blanks: [{ fam: 'pl', w: 'floors', opts: ['floors', 'floor', 'floores', 'a floor'], why: 'How many 後面接複數 floors' }] },
      { key: 's13', g: 'sch', en: 'There is a cat under the car. Look! It is sleeping.', zh: '車子底下有一隻貓。你看！牠在睡覺。', why: 'a cat 一隻 → is；Look! 正在發生 → is sleeping',
        ask: { prompt: '說說看：車子底下有一隻貓。你看！牠在睡覺', hint: 'There is …' }, blanks: [BE7('is', 'a cat 一隻 → There is')] },
      { key: 's14', g: 'sch', en: 'Many people are walking in the night market.', zh: '很多人正在夜市裡逛。', why: 'people 是複數 → are＋V-ing',
        blanks: [BE7('are', 'people 是複數（一個人 person）→ are')] },
      { key: 's15', g: 'any', en: 'There is some juice in the bottle.', zh: '瓶子裡有一些果汁。', why: '不可數 juice → is；肯定句用 some',
        ask: { prompt: '說說看：瓶子裡有一些果汁', hint: 'There is …' }, blanks: [{ fam: 'any', w: 'some', opts: ['some', 'any', 'an', 'many'], why: '肯定句用 some；juice 不可數，不能用 an、many' }] },
      { key: 's16', g: 'any', en: 'There aren\'t any clouds in the sky today.', zh: '今天天空沒有雲。', why: '否定句用 any',
        blanks: [ANY('any')] },
      { key: 's17', g: 'any', en: 'Is there any milk in the refrigerator?', zh: '冰箱裡有牛奶嗎？', why: '不可數 milk → Is there；問句用 any',
        ask: { prompt: '問問看：冰箱裡有牛奶嗎', hint: 'Is there …' }, blanks: [BE7('Is', 'milk 不可數 → Is there')] },
      { key: 's18', g: 'any', en: 'Are there any fish in the pond? Yes, there are.', zh: '池塘裡有魚嗎？有，有魚。', why: 'fish 這裡指很多條魚 → Are there／there are',
        blanks: [BE7('Are', 'fish 這裡是很多條 → Are there')] },
      { key: 's19', g: 'any', en: 'There are some swings on the playground.', zh: '操場上有一些鞦韆。', why: '肯定句用 some',
        ask: { prompt: '說說看：操場上有一些鞦韆', hint: 'There are …' }, blanks: [ANY('some', '肯定句用 some')] },
      { key: 's20', g: 'any', en: 'Is there a convenience store on this street?', zh: '這條街上有便利商店嗎？', why: 'a convenience store 一家 → Is there',
        blanks: [BE7('Is', 'a convenience store 一家 → Is there')] }
    ],
    replies: [
      ...G7.rep.there({ unit: U7, n: 16 }),
      ...G7.rep.howMany({ unit: U7, n: 10 }),
      { key: 'r1', card: 'rq1', q: 'Is there a bookstore near here?', cue: '⭕ 有，在郵局旁邊', en: 'Yes, there is. It\'s next to the post office.', wrong: ['Yes, there are. It\'s next to the post office.', 'Yes, it is. It\'s next to the post office.', 'Yes, there is. It\'s next the post office.'], kind: 'y', why: 'Is there …? → Yes, there is.；在…旁邊＝next to' },
      { key: 'r2', card: 'rq2', q: 'Are there any eggs in the refrigerator?', cue: '❌ 沒有', en: 'No, there aren\'t any.', wrong: ['No, there aren\'t some.', 'No, there isn\'t any.', 'No, they aren\'t any.'], kind: 'n', why: 'Are there …? → No, there aren\'t.；否定用 any' },
      { key: 'r3', card: 'rq3', q: 'How many students are there in Class 3?', cue: '🔢 28', en: 'There are twenty-eight students.', wrong: ['There is twenty-eight students.', 'There are twenty-eight student.', 'There have twenty-eight students.'], kind: 'w', why: 'How many …are there? → There are＋數字＋複數' },
      { key: 'r4', card: 'rq4', q: 'How many cats are there in the yard?', cue: '🔢 1', en: 'There is one.', wrong: ['There are one.', 'There have one.', 'There is ones.'], kind: 'w', why: '只有一個 → There is one.' },
      { key: 'r5', card: 'rq5', q: 'How many bananas are there on the table?', cue: '🔢 0', en: 'There aren\'t any.', wrong: ['There isn\'t any.', 'There aren\'t some.', 'There are any.'], kind: 'w', why: '一個都沒有 → There aren\'t any.' },
      { key: 'r6', card: 'rq6', q: 'Where is the library?', cue: '📍 在體育館後面', en: 'It\'s behind the gym.', wrong: ['It\'s behind of the gym.', 'There is behind the gym.', 'They\'re behind the gym.'], kind: 'w', why: 'Where is …? → It\'s＋地方（behind 後面不加 of）' },
      { key: 'r7', card: 'rq7', q: 'Is there a zoo in your city?', cue: '❌ 沒有', en: 'No, there isn\'t.', wrong: ['No, there aren\'t.', 'No, it isn\'t.', 'No, there not.'], kind: 'n', why: 'Is there …? → No, there isn\'t.' },
      { key: 'r8', card: 'rq8', q: 'Is there any water in the bottle?', cue: '⭕ 有一些', en: 'Yes, there is some.', wrong: ['Yes, there are some.', 'Yes, there is any.', 'Yes, it is some.'], kind: 'y', why: 'water 不可數 → there is；肯定用 some' },
      { key: 'r9', card: 'rq9', q: 'Are there any benches in the park?', cue: '⭕ 有一些', en: 'Yes, there are some.', wrong: ['Yes, there is some.', 'Yes, there are any.', 'Yes, they are some.'], kind: 'y', why: 'benches 複數 → there are；肯定用 some' },
      { key: 'r10', card: 'rq10', q: 'How many floors are there in your school?', cue: '🔢 5', en: 'There are five floors.', wrong: ['There is five floors.', 'There are five floor.', 'There are fifth floors.'], kind: 'w', why: 'There are＋數字＋複數' },
      { key: 'r11', card: 'rq11', q: "How many people are there in Ben's family?", cue: '🔢 4', en: 'There are four people.', wrong: ['There are four peoples.', 'There is four people.', 'There have four people.'], kind: 'w', why: 'people 已經是複數，不加 s' }
    ],
    dialog: {
      lines: [
        { en: 'Welcome to our school, Kevin.', zh: 'Kevin，歡迎來我們學校。' },
        { en: 'Thanks. Your school is really big.', zh: '謝謝。你們學校真大。' },
        { en: 'Yes. There are three buildings here.', zh: '對啊。這裡有三棟大樓。' },
        { en: 'Is there a library?', zh: '有圖書館嗎？' },
        { en: 'Yes, there is. It\'s next to the music room.', zh: '有。它在音樂教室旁邊。' },
        { en: 'Are there any computers in the library?', zh: '圖書館裡有電腦嗎？' },
        { en: 'Yes, there are. There are twenty computers.', zh: '有，有二十台電腦。' },
        { en: 'How many students are there in each class?', zh: '每一班有幾個學生？' },
        { en: 'There are thirty students in my class.', zh: '我們班有三十個學生。' },
        { en: 'Is there a swimming pool?', zh: '有游泳池嗎？' },
        { en: 'No, there isn\'t. But there is a big gym.', zh: '沒有。不過有一間很大的體育館。' },
        { en: 'Cool! Let\'s go to the gym.', zh: '酷！我們去體育館吧。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想知道學校附近有沒有書店，你會說：', options: ['Is there a bookstore near the school?', 'Are there a bookstore near the school?', 'There is a bookstore near the school?', 'Have a bookstore near the school?'], answer: 'Is there a bookstore near the school?', why: '一家書店 → Is there a …?' },
        { id: 'c2', prompt: 'How many windows are there in your classroom?', sub: '教室有六扇窗，選出最適合的回答', options: ['There are six windows.', 'There is six windows.', 'Yes, there are.', 'They have six window.'], answer: 'There are six windows.', why: 'How many …? → There are＋數字＋複數' },
        { id: 'c3', prompt: 'Are there any tigers in the zoo?', sub: '動物園沒有老虎，選出最適合的回答', options: ['No, there aren\'t.', 'No, there isn\'t.', 'No, they don\'t.', 'Yes, there are.'], answer: 'No, there aren\'t.', why: 'Are there …? → No, there aren\'t.' },
        { id: 'c4', prompt: '你想說「我家附近有一座公園」，你會說：', options: ['There is a park near my home.', 'There have a park near my home.', 'There are a park near my home.', 'It has a park near my home.'], answer: 'There is a park near my home.', why: '「某地方有」用 There is，一座公園 → is' }
      ]
    },
    read: [
      { n: 1, title: 'Life on Lake Road', body: [
        'My home is on Lake Road.',
        'It is a small street, but it is a fun place.',
        '__(1)__ is a park at the end of the street.',
        'In the park, there __(2)__ many tall trees.',
        'There is a small bakery next to my home.',
        'The bread there is very good.',
        'Is there a supermarket on Lake Road?',
        'No, there __(3)__.',
        'But there are __(4)__ small shops near the bus stop.',
        'Lake Road is a great place to live!'],
      qs: [
        { q: 'Which word goes in (1)?', opts: ['It', 'There', 'They', 'This'], a: 1, ev: 2, why: '「有」一座公園 → There is。' },
        { q: 'Which word goes in (2)?', opts: ['are', 'is', 'am', 'be'], a: 0, ev: 3, why: 'many tall trees 複數 → there are。' },
        { q: 'Which word goes in (3)?', opts: ['aren\'t', 'doesn\'t', 'isn\'t', 'not'], a: 2, ev: 7, why: 'Is there …? 的否定簡答 → No, there isn\'t.' },
        { q: 'Which word goes in (4)?', opts: ['any', 'some', 'a', 'much'], a: 1, ev: 8, why: '肯定句、複數 shops → some。' }] },
      { n: 2, title: 'A Map of Our Town', body: [
        'Look at the map of our town.',
        'There is a train station in the middle of the town.',
        'Next to the station, there is a big hotel.',
        'There are two schools in the town.',
        'One is near the river, and the other is behind the hospital.',
        'There is a museum between the bank and the post office.',
        'There are many restaurants on Main Street.',
        'But there isn\'t a zoo in our town.',
        'The children of the town are not happy about that!'],
      qs: [
        { q: 'Where is the hotel?', opts: ['Behind the hospital.', 'Next to the train station.', 'On Main Street.', 'Near the river.'], a: 1, ev: 2, why: '第 3 句：車站旁邊有一間大飯店。' },
        { q: 'How many schools are there in the town?', opts: ['One.', 'Three.', 'Two.', 'Four.'], a: 2, ev: 3, why: '第 4 句：鎮上有兩所學校。' },
        { q: 'What is between the bank and the post office?', opts: ['A museum.', 'A hotel.', 'A school.', 'A zoo.'], a: 0, ev: 5, why: '第 6 句：銀行和郵局中間是博物館。' },
        { q: 'Why are the children not happy?', opts: ['There are too many restaurants.', 'The school is far.', 'The museum is small.', 'There is no zoo in the town.'], a: 3, ev: 7, why: '第 8 句：鎮上沒有動物園，所以小孩不開心。' }] },
      { n: 3, title: 'Our Class Trip to the Zoo', body: [
        'Today our class is at the zoo.',
        'There are many animals here.',
        'There are four elephants near the gate.',
        'A baby elephant is drinking water with its mom.',
        'In the monkey house, there are about twenty monkeys.',
        'They are jumping and playing all the time.',
        'Is there a panda in this zoo?',
        'Yes, there is one, but it is sleeping in a tree now.',
        'We can\'t see its face.',
        'Our teacher is taking pictures of us.'],
      qs: [
        { q: 'Where are the elephants?', opts: ['In the monkey house.', 'Near the gate.', 'In a tree.', 'In the water.'], a: 1, ev: 2, why: '第 3 句：大象在大門附近。' },
        { q: 'How many pandas are there in the zoo?', opts: ['One.', 'Two.', 'Four.', 'Twenty.'], a: 0, ev: 7, why: '第 8 句：Yes, there is one.＝有一隻。' },
        { q: 'Why can\'t the students see the panda\'s face?', opts: ['It is drinking water.', 'It is in the monkey house.', 'It is sleeping in a tree.', 'There is no panda.'], a: 2, ev: 7, why: '第 8 句：貓熊正在樹上睡覺，所以看不到臉。' },
        { q: 'What is the teacher doing?', opts: ['Feeding the monkeys.', 'Taking pictures.', 'Sleeping.', 'Drinking water.'], a: 1, ev: 9, why: '最後一句：老師正在幫大家拍照。' }] }
    ],
    patterns: ['there-is', 'is-there', 'how-many', 'how-many-are-there'],
    grammar: ['there-be']
  });
})();
