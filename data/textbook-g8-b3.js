/* 國二英文 textbook-g8-b3.js — 作者包 E8-7，2026-12-03，單元：en-g8b-u5 Most of Us Eat Breakfast、en-g8b-u6 It's a Great Idea, Isn't It?（格式照 test/fixtures/g8a1-sample.js；人工內容全部原創） */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  // ================= en-g8b-u5 Most of Us Eat Breakfast（不定代名詞、though／although；健康習慣、看醫生只到休息喝水）=================
  let U = 'en-g8b-u5';
  G7.unit({
    id: U,
    grammar: ['g8b-indef', 'g8b-although'],
    gram: [
      { h: '不定代名詞：動詞跟誰走', rules: ['all／most／some／many／both of＋複數名詞＋複數動詞：Most of us eat breakfast.', 'each／one of＋複數名詞＋單數動詞：Each of the girls has a cup.', 'every／each＋單數名詞＋單數動詞；everyone、someone、nobody 也當單數', 'both 只用在「兩個」；可數用 many／few，不可數用 much／little'],
        ex: [{ en: 'Most of the girls in my class drink milk in the morning.', zh: '我們班大部分女生早上喝牛奶。' }, { en: 'Each of my cousins has a water bottle.', zh: '我的堂表兄弟姊妹每個人都有一個水壺。' }], tip: '先找「真正的主詞」：each／one 是單數，all／most／both 是複數。' },
      { h: 'though／although：雖然…（還是）…', rules: ['Although＋子句, 主要子句：Although I was tired, I finished my homework.', '主要子句＋though／although＋子句（放後面不用逗號）', '中文「雖然…但是…」，英文 although 和 but 只能用一個'],
        ex: [{ en: 'Although the soup was hot, Ben ate it quickly.', zh: '雖然湯很燙，Ben 還是很快就吃完了。' }], tip: '看到 although 就把 but 拿掉。' },
      { h: '看醫生的說法', rules: ["問哪裡不舒服：What's wrong (with you)?", '說症狀：I have a headache／a stomachache／a sore throat.', '建議：You should get some rest and drink more water.', '還是不舒服就去看醫生：see a doctor'],
        ex: [{ en: "What's wrong with you, Lily? You look pale.", zh: 'Lily，妳怎麼了？妳臉色很蒼白。' }], tip: 'have a＋症狀名詞；不說 I am headache。' }
    ],
    errs: [
      { wrong: 'Each of the students have a lunch box.', right: 'Each of the students has a lunch box.', why: 'each of＋複數名詞，主詞是 each → 單數動詞 has' },
      { wrong: 'Both of my sister like eggs.', right: 'Both of my sisters like eggs.', why: 'both of 後面接複數名詞 sisters' },
      { wrong: 'Although it rained, but we went out.', right: 'Although it rained, we went out.／It rained, but we went out.', why: 'although 和 but 只能用一個' },
      { wrong: 'He eats much eggs.', right: 'He eats many eggs.', why: 'eggs 可數 → many；much 配不可數' },
      { wrong: 'Everyone are here.', right: 'Everyone is here.', why: 'everyone 當單數 → is' }
    ],
    sents: [
      ...G7.gen.indefPron({ unit: U, n: 16 }),
      ...G7.gen.though({ unit: U, n: 8 }),
      ...G7.gen.modal({ unit: U, n: 6 }),
      ...G7.gen.count({ unit: U, n: 4 }),
      S('s1', 'idp', 'All of the students in our class eat breakfast before eight.', '我們班所有的學生都在八點以前吃早餐。', 'eat', ['eats', 'eating', 'to eat'], 'all of＋複數名詞 → 複數動詞 eat', 1),
      S('s2', 'idp', 'Each of my brothers drinks a glass of milk every morning.', '我的哥哥們每個人每天早上都喝一杯牛奶。', 'drinks', ['drink', 'drinking', 'to drink'], 'each of…＝每一個 → 單數動詞 drinks'),
      S('s3', 'idp', 'Some of my friends do not eat breakfast on busy mornings.', '我有些朋友在忙的早上不吃早餐。', 'Some', ['Each', 'Every', 'One'], 'some of＋複數名詞＋複數動詞（do not）', 1),
      S('s4', 'idp', 'Both of my uncles go jogging in the park every morning.', '我的兩個叔叔每天早上都去公園慢跑。', 'Both', ['Each', 'Every', 'One'], '兩個都＝both，後面接複數動詞 go'),
      S('s5', 'idp', 'Nobody in my family likes cold soup for breakfast.', '我家沒有人喜歡早餐喝冷湯。', 'likes', ['like', 'liking', 'to like'], 'nobody 當單數 → likes'),
      S('s6', 'thg', 'Although Ben was hungry, he only ate an apple.', '雖然 Ben 很餓，他只吃了一顆蘋果。', 'Although', ['But', 'So', 'Because'], 'although＋子句，逗號後面不再加 but', 1),
      S('s7', 'thg', 'Mia still felt sleepy though she went to bed early.', '雖然 Mia 很早就去睡了，她還是覺得很睏。', 'though', ['but', 'so', 'because'], 'though 子句放後面，前面不加逗號'),
      S('s8', 'hlt', 'What is wrong with your little brother?', '你弟弟怎麼了？', 'wrong', ['bad', 'sorry', 'sad'], 'What is wrong with…? 問「…怎麼了」', 1),
      S('s9', 'hlt', 'I have a headache, so I want to lie down.', '我頭痛，所以我想躺一下。', 'have', ['am', 'is', 'do'], '說症狀：have a＋症狀名詞'),
      S('s10', 'hlt', 'You should drink more water and get some rest.', '你應該多喝水、休息一下。', 'rest', ['rests', 'resting', 'to rest'], 'get some rest＝休息一下；rest 在這裡是名詞', 1),
      S('s11', 'hlt', 'If you still feel sick tomorrow, you should see a doctor.', '如果你明天還是不舒服，你應該去看醫生。', 'see', ['sees', 'seeing', 'saw'], 'should＋原形動詞 see'),
      S('s12', 'hlt', 'There is not much milk in the box, but there are many eggs.', '盒子裡牛奶不多，但是蛋很多。', 'much', ['many', 'few', 'a few'], 'milk 不可數 → much')
    ],
    replies: [
      ...G7.rep.modal({ unit: U, n: 6 }),
      { key: 'r1', card: 'r1', q: "What's wrong, Amy?", cue: '🤕 頭痛', en: 'I have a headache.', wrong: ['I am a headache.', 'I have headache.', 'I has a headache.'], kind: 'w', why: '說症狀：I have a＋症狀名詞' },
      { key: 'r2', card: 'r2', q: 'Do all of your classmates eat breakfast?', cue: '❌ 不是全部（大部分有）', en: 'No, but most of them do.', wrong: ['No, but most of them does.', 'No, but most of they do.', 'Yes, all of them do.'], kind: 'n', why: 'most of them＝複數 → do；of 後面用受格 them' },
      { key: 'r3', card: 'r3', q: 'Does each of your sisters have a bike?', cue: '⭕ 每個都有', en: 'Yes, each of them has one.', wrong: ['Yes, each of them have one.', 'Yes, each of they has one.', 'Yes, every of them has one.'], kind: 'y', why: 'each of them＝每一個 → 單數動詞 has' },
      { key: 'r4', card: 'r4', q: 'How much water do you drink every day?', cue: '🥤 大約六杯', en: 'I drink about six glasses.', wrong: ['I drink about six glass.', 'I drinks about six glasses.', 'I drink about six glasses water.'], kind: 'w', why: 'water 不可數，用 glasses of water 來數' },
      { key: 'r5', card: 'r5', q: 'Why did you go to bed so early last night?', cue: '😴 很累', en: 'Because I felt very tired.', wrong: ['Because I feel very tired.', 'So I felt very tired.', 'Because I felt very tiredly.'], kind: 'w', why: '問 Why → Because；last night 是過去 → felt' },
      { key: 'r6', card: 'r6', q: 'Did both of your parents go to work today?', cue: '❌ 只有爸爸去', en: 'No. Only my father went.', wrong: ['No. Only my father go.', 'No. Only my father goes.', 'Yes, both of them did.'], kind: 'n', why: 'Did 問過去 → went；不是兩個都去 → No' }
    ],
    dialog: {
      lines: [
        { en: "Good morning, Ben. What's wrong with you today?", zh: '早安，Ben。你今天哪裡不舒服？' },
        { en: 'I have a headache, and my throat is sore.', zh: '我頭痛，喉嚨也痛。' },
        { en: 'I see. Did you sleep well last night?', zh: '我知道了。你昨晚睡得好嗎？' },
        { en: 'Not really. I went to bed after midnight.', zh: '不太好。我半夜以後才睡。' },
        { en: 'Do you eat breakfast every morning?', zh: '你每天早上都吃早餐嗎？' },
        { en: 'Most days I do, though I had nothing this morning.', zh: '大部分的日子有，不過今天早上什麼都沒吃。' },
        { en: 'You need more sleep and more water.', zh: '你需要多睡一點、多喝水。' },
        { en: 'Should I stay home from school today?', zh: '我今天應該請假在家嗎？' },
        { en: 'Yes. Rest at home and drink some warm water.', zh: '對。在家休息，喝點溫水。' },
        { en: 'OK. Thank you, doctor.', zh: '好的。謝謝醫生。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問同學哪裡不舒服，你會說：', options: ["What's wrong with you?", "What's wrong of you?", 'What wrong are you?', 'Where are you wrong?'], answer: "What's wrong with you?", why: "問哪裡不舒服：What's wrong with you?" },
        { id: 'c2', prompt: '你要說「班上每個學生都有一個水壺」，你會說：', options: ['Each of the students has a water bottle.', 'Each of the students have a water bottle.', 'Each of the student has a water bottle.', 'Each the students has a water bottle.'], answer: 'Each of the students has a water bottle.', why: 'each of＋複數名詞＋單數動詞' },
        { id: 'c3', prompt: '你要說「雖然下雨了，我們還是去慢跑」，你會說：', options: ['Although it rained, we went jogging.', 'Although it rained, but we went jogging.', 'Although it rained, so we went jogging.', 'But it rained, although we went jogging.'], answer: 'Although it rained, we went jogging.', why: 'although 和 but／so 不一起用' }
      ]
    },
    read: [
      { n: 1, title: 'Health News: Water Time', body: ['Welcome to our class Health News for this month.', 'Last week, we asked all of the students in our class about water.',
        'Most of them __(1)__ only two or three glasses a day.', 'That is not enough for busy students like us.', 'Our school nurse says, "Your body needs water all day long."',
        'When we do not drink enough, we often feel tired __(2)__ get headaches.', 'Here are some easy ideas for everyone.', 'Bring a water bottle to school every day.',
        'Now each of us __(3)__ a bottle on the desk.', 'Drink some water before and after sports, too.', '__(4)__ juice tastes sweet, water is better for your body.', "Let's drink more water and stay healthy!"],
        qs: [{ q: 'Which word goes in (1)?', opts: ['drink', 'drinks', 'drinking', 'to drink'], a: 0, ev: 2, why: 'most of them＝很多個 → 複數動詞 drink' },
          { q: 'Which word goes in (2)?', opts: ['and', 'but', 'because', 'than'], a: 0, ev: 5, why: '覺得累「而且」頭痛，兩件事一起發生 → and' },
          { q: 'Which word goes in (3)?', opts: ['has', 'have', 'having', 'to have'], a: 0, ev: 8, why: 'each of＋複數名詞，主詞是 each → 單數動詞 has' },
          { q: 'Which word goes in (4)?', opts: ['Although', 'Because', 'But', 'So'], a: 0, ev: 10, why: '前後意思相反、後面沒有 but → Although' }] },
      { n: 2, title: 'Our Breakfast Survey', gloss: { survey: '調查' }, body: ['Our class did a breakfast survey last month.', 'Our class has thirty students, and we asked each of them three questions.',
        'First, do you eat breakfast every day?', 'Twenty-four students said yes, and six of them said no.', 'Second, where do you eat breakfast?',
        'Most of the students eat at home with their families.', 'Some of them buy sandwiches or rice balls at a store on the way to school.', 'Third, what do you usually eat?',
        'Many of us have eggs, bread, and milk.', 'A few students eat noodles or soup.', 'Nobody in our class drinks coffee in the morning.',
        'Our teacher was happy with our survey.', 'She said, "Breakfast gives you energy for the whole morning."'],
        qs: [{ q: 'How many students do not eat breakfast every day?', opts: ['Six.', 'Thirty.', 'Twenty-four.', 'Three.'], a: 0, ev: 3, why: '第 4 句：24 人說有，6 人說沒有。' },
          { q: 'Where do most of the students eat breakfast?', opts: ['At home.', 'At school.', 'At a store.', 'In the park.'], a: 0, ev: 5, why: '大部分學生跟家人在家吃。' },
          { q: 'Which is true about the class?', opts: ['Nobody drinks coffee in the morning.', 'All of the students eat noodles.', 'Each of them eats rice balls.', 'The teacher was not happy.'], a: 0, ev: 10, why: '班上沒有人早上喝咖啡。' },
          { q: 'What did the teacher say about breakfast?', opts: ['It gives us energy.', 'It is too expensive.', 'It makes us sleepy.', 'It is not important.'], a: 0, ev: 12, why: '老師說早餐給我們一整個早上的精力（energy）。' }] },
      { n: 3, title: 'A Quiet Sunday', body: ['Last Sunday, I woke up with a sore throat and a headache.', 'My face was red, and I felt very hot.', 'Mom said, "You need to stay in bed today."',
        'Although I wanted to play basketball with my friends, I stayed home.', 'Mom brought me a big bottle of warm water.', 'She asked me to drink a glass every hour.',
        'I slept for most of the morning.', 'In the afternoon, I still felt weak, so we went to see a doctor.', 'The doctor looked at my throat and listened to my heart.',
        'He said, "Rest for two days and drink lots of water."', 'Both of my parents took good care of me.', 'By Tuesday, I felt much better.', 'Rest and water really helped me.'],
        qs: [{ q: 'What was wrong with the writer on Sunday?', opts: ['A sore throat and a headache.', 'A toothache.', 'A stomachache.', 'A pain in the leg.'], a: 0, ev: 0, why: '第 1 句：醒來喉嚨痛又頭痛。' },
          { q: 'Why did the writer stay home?', opts: ['Because the writer felt sick.', 'Because it rained.', 'Because there was no school.', 'Because the friends were busy.'], a: 0, ev: 2, why: '寫的人不舒服，媽媽要他在床上休息。' },
          { q: 'What did the doctor tell the writer to do?', opts: ['Rest and drink lots of water.', 'Play basketball.', 'Go to school on Monday.', 'Eat more candy.'], a: 0, ev: 9, why: '醫生說休息兩天、多喝水。' },
          { q: 'How many people took good care of the writer at home?', opts: ['Two.', 'One.', 'Three.', 'Nobody.'], a: 0, ev: 10, why: 'Both of my parents＝爸媽兩個人。' }] }
    ]
  });

  // ================= en-g8b-u6 It's a Great Idea, Isn't It?（附加問句、that 名詞子句；男生女生都可以）=================
  U = 'en-g8b-u6';
  G7.unit({
    id: U,
    grammar: ['g8b-tag', 'g8b-that'],
    gram: [
      { h: '附加問句：…，對吧？', rules: ['前面肯定 → 後面否定：Amy is kind, isn\'t she?', '前面否定 → 後面肯定：Tom doesn\'t cook, does he?', '助動詞照前句（be／do／does／did／can／will）；主詞換代名詞（Tom → he、there → there）', '回答照事實：是就 Yes＋肯定，不是就 No＋否定'],
        ex: [{ en: "Girls can play soccer, can't they?", zh: '女生也可以踢足球，對吧？' }, { en: "Your brother doesn't cook, does he?", zh: '你哥哥不煮飯，對吧？' }], tip: '附加問句的主詞一定是代名詞，不寫人名。' },
      { h: 'that 名詞子句：說出看法', rules: ['I think／believe／know／hope＋(that)＋完整句子；that 可以省略', 'hope 多半接未來：I hope (that) we will win.', '「不覺得…」英文說 I don\'t think…（否定放前面）'],
        ex: [{ en: 'I believe that everyone can be a good leader.', zh: '我相信每個人都可以當好的領導者。' }, { en: "I don't think boys are better at math.", zh: '我不覺得男生數學比較好。' }], tip: 'that 後面要有主詞＋動詞的完整句子。' }
    ],
    errs: [
      { wrong: 'She is kind, is she?', right: "She is kind, isn't she?", why: '前面肯定，附加問句要否定' },
      { wrong: "Tom can swim, can't Tom?", right: "Tom can swim, can't he?", why: '附加問句的主詞換成代名詞 he' },
      { wrong: "You like it, don't like you?", right: "You like it, don't you?", why: '附加問句只有助動詞＋代名詞：don\'t you?' },
      { wrong: 'I think that he not right.', right: "I don't think that he is right.", why: 'that 後面要完整句子（要有動詞 is）；「不覺得」否定放前面' }
    ],
    sents: [
      ...G7.gen.tagQ({ unit: U, n: 16 }),
      ...G7.gen.thatClause({ unit: U, n: 10 }),
      ...G7.gen.can({ unit: U, n: 6 }),
      S('s1', 'tag', "Girls can be good soccer players, can't they?", '女生也可以是很棒的足球員，對吧？', "can't", ['can', "don't", "aren't"], '前面肯定 can → 後面 can\'t they?', 1),
      S('s2', 'tag', "Your dad cooks dinner every night, doesn't he?", '你爸爸每天晚上煮晚餐，對吧？', "doesn't", ['does', "isn't", "don't"], 'cooks 是一般動詞、主詞單數 → doesn\'t he?'),
      S('s3', 'tag', "Boys don't have to be strong all the time, do they?", '男生不用一直都很堅強，對吧？', 'do', ["don't", 'are', 'does'], '前面否定 don\'t → 後面肯定 do they?', 1),
      S('s4', 'tag', "Lisa was the team leader last year, wasn't she?", 'Lisa 去年是隊長，對吧？', "wasn't", ['was', "didn't", "isn't"], '前面是過去的 was → wasn\'t she?'),
      S('s5', 'tag', "There are two girls on the baseball team, aren't there?", '棒球隊裡有兩個女生，對吧？', 'there', ['they', 'it', 'them'], 'There are… 的附加問句用 there'),
      S('s6', 'tag', "It's a great idea, isn't it?", '這是個好主意，對吧？', "isn't", ['is', "doesn't", "aren't"], "It's＝It is → isn't it?"),
      S('s7', 'thc', 'I believe that anyone can learn to cook.', '我相信任何人都可以學會做菜。', 'that', ['what', 'which', 'who'], 'believe＋that＋完整句子', 1),
      S('s8', 'thc', "My grandma doesn't think boys should cry.", '我奶奶覺得男生不應該哭。', "doesn't", ["don't", "isn't", 'not'], '「不覺得…」否定放前面；主詞單數 → doesn\'t'),
      S('s9', 'thc', 'We hope that the coach will choose players by skill.', '我們希望教練依照能力挑選球員。', 'hope', ['hopes', 'hoping', 'to hope'], '主詞 we → 動詞用原形 hope'),
      S('s10', 'thc', 'Many people now agree that men can be good nurses.', '現在很多人都同意男生也可以是好護理師。', 'agree', ['agrees', 'agreeing', 'to agree'], 'many people 複數 → agree', 1),
      S('s11', 'thc', 'Eric thinks that dancing is fun for boys and girls.', 'Eric 覺得跳舞對男生女生來說都很好玩。', 'thinks', ['think', 'thinking', 'to think'], '主詞 Eric 單數 → thinks'),
      S('s12', 'thc', 'Do you know that Amy is the fastest runner in our school?', '你知道 Amy 是我們學校跑最快的人嗎？', 'know', ['knows', 'knowing', 'known'], 'Do 問句後面用原形 know')
    ],
    replies: [
      ...G7.rep.tagQ({ unit: U, n: 8 }),
      { key: 'r1', card: 'r1', q: "Mary isn't on the soccer team, is she?", cue: '⭕ 她其實在隊上', en: 'Yes, she is.', wrong: ['No, she is.', "Yes, she isn't.", 'Yes, she does.'], kind: 'y', why: '照事實：她在隊上 → Yes, she is.（不看問句肯定還是否定）' },
      { key: 'r2', card: 'r2', q: "Your brother can't cook, can he?", cue: '❌ 不會', en: "No, he can't.", wrong: ["Yes, he can't.", 'No, he can.', "No, he doesn't."], kind: 'n', why: '照事實：不會 → No, he can\'t.' },
      { key: 'r3', card: 'r3', q: 'How do you feel about the new class rule?', cue: '👍 覺得很公平', en: 'I think it is fair.', wrong: ['I think it fair.', 'I think is fair.', 'I am think it is fair.'], kind: 'w', why: 'I think＋完整句子（it is fair）' },
      { key: 'r4', card: 'r4', q: 'Do you think girls can play football?', cue: '⭕ 當然可以', en: 'Yes, I think they can.', wrong: ['Yes, I think they are can.', 'Yes, I think that can they.', 'Yes, I thinks they can.'], kind: 'y', why: 'I think＋they can（主詞在前、助動詞在後）' },
      { key: 'r5', card: 'r5', q: "There wasn't a girl in the band last year, was there?", cue: '❌ 沒有', en: "No, there wasn't.", wrong: ["Yes, there wasn't.", 'No, there was.', "No, it wasn't."], kind: 'n', why: '照事實：沒有 → No, there wasn\'t.' },
      { key: 'r6', card: 'r6', q: 'Do you hope that our class will win?', cue: '⭕ 希望', en: 'Yes, I hope so.', wrong: ['Yes, I hope.', 'Yes, I hope it.', 'Yes, I am hope so.'], kind: 'y', why: '「希望如此」＝I hope so.' }
    ],
    dialog: {
      lines: [
        { en: "Coach Wang chooses new basketball players on Friday, doesn't he?", zh: '王教練星期五要挑新的籃球隊員，對吧？' },
        { en: "Yes. I want to try, but I'm not sure.", zh: '對。我想試試看，可是我不確定。' },
        { en: "You're tall, and you jump high. I think you have a chance.", zh: '妳很高，又跳得很高。我覺得妳有機會。' },
        { en: "Some people say basketball is a boys' sport.", zh: '有些人說籃球是男生的運動。' },
        { en: "I don't think that's true. Many girls play it well.", zh: '我不覺得那是對的。很多女生都打得很好。' },
        { en: "You're right. My cousin plays on a girls' team in Tainan.", zh: '你說得對。我表姊在台南的女子隊打球。' },
        { en: "She practices every day, doesn't she?", zh: '她每天都練習，對吧？' },
        { en: 'Yes. She believes that hard work matters more than size.', zh: '對。她相信努力比身材更重要。' },
        { en: "Then come with me on Friday. Let's try together.", zh: '那星期五跟我一起去吧。我們一起試試看。' },
        { en: 'OK! I hope we both get on the team.', zh: '好！希望我們兩個都能進球隊。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想跟朋友確認「今天是星期五，對吧？」，你會說：', options: ["It's Friday today, isn't it?", "It's Friday today, is it?", "It's Friday today, doesn't it?", "It's Friday today, isn't today?"], answer: "It's Friday today, isn't it?", why: '前面肯定 is → 後面 isn\'t it?' },
        { id: 'c2', prompt: '你想說「我不覺得男生比女生強」，你會說：', options: ["I don't think boys are stronger than girls.", "I doesn't think boys are stronger than girls.", "I don't think boys aren't stronger than girls.", 'I not think boys are stronger than girls.'], answer: "I don't think boys are stronger than girls.", why: '「不覺得…」否定放前面：I don\'t think＋肯定句' },
        { id: 'c3', prompt: "Ben doesn't eat vegetables, does he?", sub: '事實上 Ben 很愛吃蔬菜，選出最適合的回答', options: ['Yes, he does.', 'No, he does.', "Yes, he doesn't.", "No, he doesn't."], answer: 'Yes, he does.', why: '照事實回答：他有吃 → Yes, he does.' }
      ]
    },
    read: [
      { n: 1, title: 'Meet Our Team Leader', body: ['This month, the school paper talked with Mei, the leader of our baseball team.', 'Q: You started baseball at age eight, __(1)__ you?',
        'Mei: Yes. My uncle taught me how to throw and catch.', 'Q: Some people think baseball is only for boys.', "Mei: I don't think __(2)__ is true.",
        'Our team has nine girls and eleven boys.', 'Everyone practices hard, and each of us __(3)__ a job on the team.', 'Q: What do you hope for this year?',
        'Mei: I hope that we will __(4)__ the city games in May.', 'I also hope more girls will join us next year.', "Q: Thank you, Mei. You are very busy, aren't you?",
        'Mei: Yes, but I love it. Baseball makes me happy and strong.'],
        qs: [{ q: 'Which word goes in (1)?', opts: ["didn't", "don't", "weren't", 'did'], a: 0, ev: 1, why: '前面是過去肯定 started → 附加問句 didn\'t you?' },
          { q: 'Which word goes in (2)?', opts: ['that', 'what', 'who', 'which'], a: 0, ev: 4, why: 'that 在這裡指前面那句話（棒球只給男生打）' },
          { q: 'Which word goes in (3)?', opts: ['has', 'have', 'having', 'to have'], a: 0, ev: 6, why: 'each of us＝每一個 → 單數動詞 has' },
          { q: 'Which word goes in (4)?', opts: ['win', 'wins', 'winning', 'won'], a: 0, ev: 8, why: 'will 後面接原形動詞 win' }] },
      { n: 2, title: 'Class Survey: Jobs at Home', gloss: { survey: '調查' }, body: ['Our class asked twenty students one question.', '"Who does the housework in your family?"', 'Here are the answers.',
        'In eight families, the mother does most of the housework.', 'In five families, the father and mother share it.', 'In four families, the grandmother helps a lot.',
        'In three families, everyone has a job, even the children.', 'Then we asked, "Do you think boys and girls should do the same housework?"', 'Eighteen students said yes.',
        'They believe that everyone in a family can wash dishes, cook, and clean.', 'Two students said no, but they did not give reasons.', 'Our teacher hopes that we will all help more at home.'],
        qs: [{ q: 'How many students answered the first question?', opts: ['Twenty.', 'Eighteen.', 'Eight.', 'Five.'], a: 0, ev: 0, why: '第 1 句：問了 20 位學生。' },
          { q: 'In how many families does everyone have a job?', opts: ['Three.', 'Four.', 'Five.', 'Eight.'], a: 0, ev: 6, why: '有 3 個家庭每個人都有工作，連小孩也有。' },
          { q: 'What do most of the students believe?', opts: ['Boys and girls can do the same housework.', 'Only mothers should cook.', 'Children should not clean.', 'Grandmothers should do all the work.'], a: 0, ev: 9, why: '18 位同學相信家裡每個人都能洗碗、煮飯、打掃。' },
          { q: 'What does the teacher hope?', opts: ['The students will help more at home.', 'The students will cook dinner tonight.', 'The survey will be longer.', 'The families will buy a robot.'], a: 0, ev: 11, why: '老師希望大家在家多幫忙。' }] },
      { n: 3, title: 'A Letter to the School Paper', body: ['To the School Paper,', 'My name is Kevin, and I am in Class 8C.', 'I love dancing, and I go to the dance club every Wednesday.',
        'Some of my classmates laugh at me.', 'They say that dancing is for girls.', 'At first, I felt sad and wanted to stop.', 'Then my teacher told me about many famous male dancers.',
        'Now I know that my hobby is not strange.', 'I believe that every student can choose his or her own hobby.', 'Boys can dance, and girls can play football.',
        "We are all different, aren't we?", 'Please be kind to each other.', 'Kevin'],
        qs: [{ q: 'Why did some classmates laugh at Kevin?', opts: ['They think dancing is for girls.', 'He danced badly.', 'He was late for class.', 'He did not join any club.'], a: 0, ev: 4, why: '同學說跳舞是女生的事。' },
          { q: 'How did Kevin feel at first?', opts: ['Sad.', 'Excited.', 'Proud.', 'Angry.'], a: 0, ev: 5, why: '一開始他很難過，想放棄。' },
          { q: 'What does Kevin believe?', opts: ['Every student can choose his or her own hobby.', 'Only girls should dance.', 'Boys must play football.', 'Hobbies are not important.'], a: 0, ev: 8, why: '他相信每個學生都可以選自己的嗜好。' },
          { q: 'What is the letter mainly about?', opts: ['Boys and girls can enjoy any hobby.', 'How to join the dance club.', 'A football game last week.', 'A famous dancer in Taipei.'], a: 0, ev: 9, why: '整封信在說男生女生都可以做自己喜歡的事。' }] }
    ]
  });
})();
