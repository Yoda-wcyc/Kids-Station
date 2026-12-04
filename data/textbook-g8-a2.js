/* E8-3 國二英文單元包 2026-12-03：en-g8a-u3 What Were You Doing at Nine?、en-g8a-u4 My Dream Job（格式照 test/fixtures/g8a1-sample.js；人工內容全部原創；單字在 textbook-g8-words-a.js、聽力在 textbook-g8-listen.js） */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  // ================= en-g8a-u3 What Were You Doing at Nine? =================
  const U3 = 'en-g8a-u3';
  G7.unit({
    id: U3,
    grammar: ['g8a-past-prog'],
    gram: [
      { h: '過去進行式：那時候正在做', rules: ['was／were＋V-ing＝過去某個時間點正在做的事', 'I／he／she／it／單數 → was；you／we／they／複數 → were', '否定：wasn\'t／weren\'t＋V-ing；問句：Was／Were 搬到最前面', '常配的時間：at nine last night、at that time、at this time yesterday'],
        ex: [{ en: 'Mom was ironing shirts at eight last night.', zh: '昨晚八點媽媽正在燙襯衫。' }, { en: 'Were the kids sleeping at that time?', zh: '那時候孩子們在睡覺嗎？' }], tip: '先找「過去哪一個時間點」，再用 was／were＋V-ing。' },
      { h: 'when 和 while：長的動作、短的動作', rules: ['長的動作（那時正在做）用 was／were＋V-ing', '短的動作（突然發生）用過去式', 'when＋短動作：I was reading when the phone rang.', 'while＋長動作：While I was reading, the phone rang.', '子句放前面要加逗號'],
        ex: [{ en: 'We were eating dinner when the lights went out.', zh: '我們正在吃晚餐的時候，燈熄了。' }, { en: 'While Dad was mopping the floor, the cat ran in.', zh: '爸爸在拖地的時候，貓跑了進來。' }], tip: 'while 後面幾乎都是進行式；突然發生的那件事用過去式。' },
      { h: '過去式還是過去進行式？＋時間說法', rules: ['做完的一件事、一個接一個發生 → 過去式：I got up and washed my face.', '某個時間點正在做 → 過去進行式：At seven, I was washing my face.', '7:30＝half past seven；7:15＝a quarter past seven；7:45＝a quarter to eight'],
        ex: [{ en: 'At a quarter past nine, my brother was taking a bath.', zh: '九點十五分，我弟弟正在泡澡。' }], tip: '問「那時在做什麼」用進行式；問「後來做了什麼」用過去式。' }
    ],
    errs: [
      { wrong: 'I was cook dinner at six.', right: 'I was cooking dinner at six.', why: '過去進行式＝was／were＋V-ing，動詞要加 -ing' },
      { wrong: 'They was sleeping at midnight.', right: 'They were sleeping at midnight.', why: 'they 是複數，配 were' },
      { wrong: 'When the phone was ringing, I took a shower.', right: 'While I was taking a shower, the phone rang.', why: '長的動作（洗澡）用進行式，短的動作（電話響）用過去式' },
      { wrong: 'While the lights went out, we were watching TV.', right: 'When the lights went out, we were watching TV.', why: '燈熄是突然發生的短動作，用 when；while 後面接長動作' }
    ],
    sents: [
      ...G7.gen.pastProg({ unit: U3, n: 16 }),
      ...G7.gen.whenWhile({ unit: U3, n: 10 }),
      ...G7.gen.pastIrr({ unit: U3, n: 6, verbs: ['make', 'take', 'see', 'go'] }),
      S('s1', 'pp', 'Mom was ironing my school shirt at half past seven.', '七點半媽媽正在燙我的制服襯衫。', 'ironing', ['iron', 'irons', 'ironed'], 'was＋V-ing：那時正在燙', 1),
      S('s2', 'pp', 'Dad and I were washing the dishes when the lights went out.', '燈熄的時候，爸爸和我正在洗碗。', 'were', ['was', 'are', 'did'], 'Dad and I 是複數 → were', 1),
      S('s3', 'wl', 'While my sister was taking a bath, a cockroach ran across the mat.', '我姊姊在泡澡的時候，一隻蟑螂跑過地墊。', 'taking', ['take', 'took', 'takes'], 'while＋長動作：was＋V-ing'),
      S('s4', 'pp', 'Grandma was making tea in the old teapot at a quarter past four.', '四點十五分奶奶正在用舊茶壺泡茶。', 'was', ['were', 'is', 'did'], 'Grandma 一個人、過去某時 → was'),
      S('s5', 'wl', 'I was cleaning the basement when I found an old lock.', '我在打掃地下室的時候，找到一個舊鎖。', 'when', ['while', 'during', 'because'], 'when 後面接短的動作（found）', 1),
      S('s6', 'wl', 'We were sitting in the living room when we heard a sudden noise.', '我們正坐在客廳的時候，聽到一個突然的聲音。', 'heard', ['were hearing', 'hear', 'hears'], '突然發生的短動作用過去式'),
      S('s7', 'pp', 'What were you doing at half past ten last night?', '昨晚十點半你在做什麼？', 'were', ['was', 'did', 'are'], 'you 配 were；What were you doing…?', 1),
      S('s8', 'pp', "Ben wasn't asleep at midnight. He was reading a comic book.", 'Ben 半夜十二點還沒睡，他在看漫畫。', "wasn't", ["didn't", "isn't", "weren't"], 'asleep 是形容詞，前面用 be 動詞；Ben 單數、過去 → wasn\'t'),
      S('s9', 'pp', 'While Dad was cooking dinner, Mom was mopping the floor.', '爸爸在煮晚餐的時候，媽媽在拖地。', 'mopping', ['mop', 'mopped', 'mops'], '兩件事同時在進行 → 都用 was＋V-ing（mop 要重複 p）'),
      S('s10', 'pp', 'The house was silent because everyone was asleep before dawn.', '天亮前大家都睡著了，所以房子很安靜。', 'asleep', ['sleep', 'sleeps', 'slept'], 'was 後面接形容詞 asleep（睡著的）'),
      S('s11', 'wl', 'I yelled when a monster came out from under the bed in my dream.', '在夢裡，一隻怪物從床底下跑出來的時候，我大叫。', 'came', ['was coming', 'comes', 'come'], '怪物跑出來是突然的短動作 → 過去式'),
      S('s12', 'pp', 'Lisa was putting the cups and saucers on the table at noon.', '中午 Lisa 正在把杯子和小碟子放到桌上。', 'putting', ['put', 'puts', 'is putting'], 'put 的 V-ing 要重複 t：putting')
    ],
    replies: [
      ...G7.rep.pastProg({ unit: U3, n: 10 }),
      { key: 'r1', card: 'r1', q: 'What were you doing at nine last night?', cue: '🛁 在泡澡', en: 'I was taking a bath.', wrong: ['I am taking a bath.', 'I was take a bath.', 'Yes, I was.'], kind: 'w', why: 'What were you doing…? → I was＋V-ing' },
      { key: 'r2', card: 'r2', q: 'Were your parents sleeping when you got home?', cue: '❌ 沒有（在看電視）', en: "No, they weren't. They were watching TV.", wrong: ["No, they didn't. They were watching TV.", "No, they weren't. They watch TV.", 'Yes, they were. They were watching TV.'], kind: 'n', why: 'Were 問句用 were／weren\'t 回答' },
      { key: 'r3', card: 'r3', q: 'What was your mom doing when the phone rang?', cue: '👕 在燙衣服', en: 'She was ironing clothes.', wrong: ['She is ironing clothes.', 'She was iron clothes.', 'She ironing clothes.'], kind: 'w', why: '那時正在做 → She was＋V-ing' },
      { key: 'r4', card: 'r4', q: 'When did you fall asleep last night?', cue: '🕦 10:30', en: 'At half past ten.', wrong: ['At a quarter past ten.', 'At half past eleven.', "At ten o'clock."], kind: 'w', why: '10:30＝half past ten' },
      { key: 'r5', card: 'r5', q: 'Was the house silent at midnight?', cue: '⭕ 是', en: 'Yes, it was.', wrong: ['Yes, it is.', 'Yes, it did.', "No, it wasn't."], kind: 'y', why: 'Was 問句用 was 回答' },
      { key: 'r6', card: 'r6', q: 'Why did you yell last night?', cue: '🪳 看到蟑螂', en: 'Because I saw a cockroach.', wrong: ['Because I see a cockroach.', 'Because I was see a cockroach.', 'Because I seeing a cockroach.'], kind: 'w', why: '看到蟑螂是突然的一件事 → 過去式 saw' }
    ],
    dialog: {
      lines: [
        { en: 'Ben, what were you doing when the lights went out last night?', zh: 'Ben，昨晚燈熄的時候你在做什麼？' },
        { en: 'I was taking a shower. Suddenly, everything was dark!', zh: '我在洗澡。突然整個都黑了！' },
        { en: 'Oh no! What did you do?', zh: '糟了！那你怎麼辦？' },
        { en: 'I yelled for my mom. She was ironing clothes downstairs.', zh: '我大叫找媽媽。她那時在樓下燙衣服。' },
        { en: 'Did she come and help you?', zh: '她有過來幫你嗎？' },
        { en: 'Yes. She brought a candle to the bathroom.', zh: '有，她拿了一根蠟燭到浴室。' },
        { en: 'What was your dad doing at that time?', zh: '那時候你爸爸在做什麼？' },
        { en: "He was sleeping in the armchair, so he didn't hear anything.", zh: '他在扶手椅上睡覺，所以什麼都沒聽到。' },
        { en: "That's funny. When did the lights come back?", zh: '好好笑。那燈什麼時候恢復？' },
        { en: 'At a quarter past ten. Then we all went to bed.', zh: '十點十五分。然後我們就都去睡了。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問同學昨晚八點在做什麼，你會說：', options: ['What were you doing at eight last night?', 'What are you doing at eight last night?', 'What did you doing at eight last night?', 'What was you doing at eight last night?'], answer: 'What were you doing at eight last night?', why: '問過去某時正在做什麼：What were you doing…?' },
        { id: 'c2', prompt: '你想說「我在寫功課的時候，電話響了」，你會說：', options: ['While I was doing my homework, the phone rang.', 'While I did my homework, the phone was ringing.', 'When the phone was ringing, I did my homework.', 'While I was doing my homework, the phone ringing.'], answer: 'While I was doing my homework, the phone rang.', why: '長的動作（寫功課）用進行式、短的動作（電話響）用過去式' },
        { id: 'c3', prompt: 'Were you sleeping at eleven last night?', sub: '那時你在看書，選出最適合的回答', options: ["No, I wasn't. I was reading.", "No, I didn't. I was reading.", 'Yes, I was. I was reading.', "No, I'm not. I was reading."], answer: "No, I wasn't. I was reading.", why: 'Were 問句用 wasn\'t 回答；那時在看書 → I was reading' }
      ]
    },
    read: [
      { n: 1, title: 'My Monster Dream', body: ['Last night, I had a horrible dream.', 'In the dream, I __(1)__ walking home from school alone.', 'The street was dark and silent.',
        'Suddenly, a big green monster came out from behind a tree.', 'I was very nervous, and my legs were like rocks.', 'Then I ran into my house and locked the door.',
        '__(2)__ I was looking for my bed, the monster knocked on the door.', 'I yelled for help, and my mom rushed into my room.', 'When I __(3)__ my eyes, I was lying in my own bed.',
        'Mom was sitting next to me with a cup of warm milk.', 'She said, "You were talking in your sleep."', 'Then I looked at the chair by the window.',
        'The "monster" was only my green coat!', 'We both laughed, and I __(4)__ asleep again at half past three.'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['was', 'were', 'am', 'did'], a: 0, ev: 1, why: 'I 配 was；was＋V-ing 表示那時正在走' },
          { q: 'Which word goes in (2)?', opts: ['While', 'Because', 'So', 'But'], a: 0, ev: 6, why: 'while 後面接長的動作（was looking）' },
          { q: 'Which word goes in (3)?', opts: ['opened', 'was opening', 'open', 'opens'], a: 0, ev: 8, why: '睜開眼睛是一下子的短動作 → 過去式 opened' },
          { q: 'Which word goes in (4)?', opts: ['fell', 'was falling', 'fall', 'falls'], a: 0, ev: 13, why: '睡著是一件做完的事 → 過去式 fell' }] },
      { n: 2, title: 'Saturday Morning at the Chen House', body: ['Last Saturday morning was busy for the Chen family.', 'At seven, Mr. Chen was washing his old car in the yard.', 'Mrs. Chen was ironing shirts in the bedroom.',
        'At eight, their son Leo was still asleep.', 'His sister Tina was cleaning the bathroom with a bucket and a mop.', 'At a quarter past eight, Tina found a cockroach in the tub.',
        'She yelled, and Leo woke up.', 'At nine, the whole family was having breakfast together.', 'Leo was very sleepy, so he drank two cups of tea.',
        'At half past ten, they were moving some old furniture to the basement.', 'It was hard work, but everyone helped.', 'At noon, the house looked clean and new.'],
        qs: [{ q: 'What was Mrs. Chen doing at seven?', opts: ['Ironing shirts.', 'Washing the car.', 'Cleaning the bathroom.', 'Having breakfast.'], a: 0, ev: 2, why: '七點陳先生在洗車，陳太太在臥室燙襯衫。' },
          { q: 'Why did Leo wake up?', opts: ['Because Tina yelled.', 'Because it was noon.', 'Because his dad called him.', 'Because he was hungry.'], a: 0, ev: 6, why: 'Tina 看到蟑螂大叫，Leo 就醒了。' },
          { q: 'What were they doing at half past ten?', opts: ['Moving furniture to the basement.', 'Sleeping in the bedroom.', 'Eating lunch.', 'Washing the car.'], a: 0, ev: 9, why: '十點半他們在把舊家具搬到地下室。' },
          { q: 'Where did Tina find a cockroach?', opts: ['In the tub.', 'In the basement.', 'Under the bed.', 'In the kitchen.'], a: 0, ev: 5, why: '八點十五分 Tina 在浴缸裡發現蟑螂。' }] },
      { n: 3, title: 'School News: A Puppy in Class', gloss: { puppy: '小狗' }, body: ['Last Tuesday afternoon, something funny happened at our school.', "Students in Ms. Wu's class were having a science test at two o'clock.", 'The classroom was silent.',
        'Suddenly, a small brown puppy rushed in through the door.', 'Some students yelled, and some laughed.', "The puppy ran under the teacher's desk and lay on a mat.",
        'While Ms. Wu was calling the school office, the puppy fell asleep.', 'Later, a woman came to the school.', 'She was looking for her dog.',
        'The puppy was hers, and she was very happy.', 'She thanked the class and gave them some cookies.', 'After that, the students finished their test.'],
        qs: [{ q: "What were the students doing at two o'clock?", opts: ['Having a science test.', 'Eating cookies.', 'Playing with a puppy.', 'Cleaning the classroom.'], a: 0, ev: 1, why: '兩點吳老師班上正在考自然。' },
          { q: 'Where did the puppy lie?', opts: ['On a mat under the desk.', 'In the school office.', "On the teacher's chair.", 'Next to the door.'], a: 0, ev: 5, why: '小狗跑到老師桌子底下，躺在墊子上。' },
          { q: 'What happened while Ms. Wu was calling the office?', opts: ['The puppy fell asleep.', 'The woman came in.', 'The students finished the test.', 'The puppy ran away.'], a: 0, ev: 6, why: '老師打電話給學校辦公室的時候，小狗睡著了。' },
          { q: 'What is the news mainly about?', opts: ['A puppy in a classroom.', 'A hard science test.', 'A new teacher.', 'A cookie party.'], a: 0, ev: 3, why: '整篇在說一隻小狗在考試時跑進教室。' }] }
    ]
  });

  // ================= en-g8a-u4 My Dream Job =================
  const U4 = 'en-g8a-u4';
  G7.unit({
    id: U4,
    grammar: ['g8a-to-ving'],
    gram: [
      { h: '動詞後面接 to V 還是 V-ing？', rules: ['只接 to＋原形：want、hope、plan、decide、need', '只接 V-ing：enjoy、finish、keep、practice、mind', '兩種都可以：like、love、start、begin', 'want to be＋職業＝想當…'],
        ex: [{ en: 'My cousin hopes to be a scientist.', zh: '我表哥希望當科學家。' }, { en: 'Tina enjoys drawing animals.', zh: 'Tina 喜歡畫動物。' }], tip: '把三組動詞分開背：想要、計畫的接 to V；喜歡做、做完、一直做的接 V-ing。' },
      { h: '介系詞後接 V-ing；V-ing 當主詞', rules: ['介系詞（at、in、for、about）後面的動詞用 V-ing：be good at singing', 'How about＋V-ing？／Thank you for＋V-ing', '動詞要當主詞 → 改成 V-ing，看成一件事、配單數 is'],
        ex: [{ en: 'She is interested in becoming a hairdresser.', zh: '她對當美髮師有興趣。' }, { en: 'Playing the violin is fun.', zh: '拉小提琴很好玩。' }], tip: '看到介系詞，後面的動詞一律 -ing。' },
      { h: 'It is＋形容詞＋(for 人)＋to V', rules: ['It 是虛主詞，真正的主詞是後面的 to＋原形', 'It is easy to swim.＝Swimming is easy.', '加上「對誰來說」：It is hard for me to dance.（for＋受格）'],
        ex: [{ en: 'It is important for a doctor to be patient.', zh: '對醫生來說，有耐心很重要。' }], tip: '主詞太長就先用 It 佔位子，把 to V 放到句子後面。' }
    ],
    errs: [
      { wrong: 'I enjoy to swim.', right: 'I enjoy swimming.', why: 'enjoy 後面只接 V-ing' },
      { wrong: 'She is good at sing.', right: 'She is good at singing.', why: 'at 是介系詞，後面的動詞用 V-ing' },
      { wrong: 'Play games are fun.', right: 'Playing games is fun.', why: '動詞當主詞要改成 V-ing，看成一件事配 is' },
      { wrong: "It's easy learn English.", right: "It's easy to learn English.", why: 'It is＋形容詞＋to＋原形，不能少 to' },
      { wrong: 'I want being a scientist.', right: 'I want to be a scientist.', why: 'want 後面只接 to＋原形' }
    ],
    sents: [
      ...G7.gen.toVing({ unit: U4, n: 14 }),
      ...G7.gen.gerundSubj({ unit: U4, n: 12 }),
      ...G7.gen.itToV({ unit: U4, n: 10 }),
      S('s1', 'tv', 'My cousin hopes to be a scientist one day.', '我表哥希望有一天當科學家。', 'to be', ['being', 'be', 'to being'], 'hope 後面只接 to＋原形', 1),
      S('s2', 'tv', 'Tina enjoys drawing, so she wants to be an artist.', 'Tina 喜歡畫畫，所以她想當藝術家。', 'drawing', ['to draw', 'draw', 'draws'], 'enjoy 後面只接 V-ing'),
      S('s3', 'tv', "Kevin practices cutting hair at his uncle's barber shop.", 'Kevin 在他叔叔的理髮店練習剪頭髮。', 'cutting', ['to cut', 'cut', 'cuts'], 'practice 後面只接 V-ing（cut 要重複 t）', 1),
      S('s4', 'gs', 'Being a judge is not easy.', '當法官不容易。', 'is', ['are', 'am', 'be'], 'V-ing 當主詞＝一件事 → is'),
      S('s5', 'it', 'Is it hard to become a journalist?', '當記者難嗎？', 'to', ['for', 'of', 'at'], 'It is＋形容詞＋to＋原形；問句把 is 搬到前面', 1),
      S('s6', 'it', 'It is important for a doctor to be patient.', '對醫生來說，有耐心很重要。', 'for', ['of', 'to', 'at'], 'It is＋形容詞＋for＋人＋to V'),
      S('s7', 'gs', 'My sister is interested in becoming a hairdresser.', '我姊姊對當美髮師有興趣。', 'becoming', ['become', 'to become', 'becomes'], 'in 是介系詞，後面用 V-ing', 1),
      S('s8', 'gs', 'Thank you for showing me your paintings.', '謝謝你給我看你的畫。', 'showing', ['show', 'to show', 'shows'], 'for 是介系詞，後面用 V-ing'),
      S('s9', 'tv', 'Mr. Lee decided to hire a new assistant.', '李先生決定雇用一位新助理。', 'to hire', ['hiring', 'hire', 'to hiring'], 'decide 後面只接 to＋原形'),
      S('s10', 'gs', 'Writing news stories is fun for curious people.', '對好奇的人來說，寫新聞故事很好玩。', 'Writing', ['Write', 'Writes', 'Wrote'], '動詞要當主詞 → 改成 V-ing', 1),
      S('s11', 'tv', 'The painter finished painting the wall before lunch.', '油漆師傅在午餐前漆完了牆。', 'painting', ['to paint', 'paint', 'paints'], 'finish 後面只接 V-ing'),
      S('s12', 'tv', 'Do you mind waiting for the professor?', '你介意等教授一下嗎？', 'waiting', ['to wait', 'wait', 'waits'], 'mind 後面只接 V-ing')
    ],
    replies: [
      { key: 'r1', card: 'r1', q: 'What do you hope to be one day?', cue: '🔬 科學家', en: 'I hope to be a scientist.', wrong: ['I hope be a scientist.', 'I hope being a scientist.', 'I hope to a scientist.'], kind: 'w', why: 'hope＋to＋原形：hope to be＋職業' },
      { key: 'r2', card: 'r2', q: 'What are you good at?', cue: '🎨 畫畫', en: 'I am good at drawing.', wrong: ['I am good at draw.', 'I am good to draw.', 'I good at drawing.'], kind: 'w', why: 'be good at＋V-ing' },
      { key: 'r3', card: 'r3', q: 'Do you enjoy helping people?', cue: '⭕ 是', en: 'Yes, I do.', wrong: ['Yes, I am.', 'Yes, I does.', "No, I don't."], kind: 'y', why: 'Do 問句用 do 回答' },
      { key: 'r4', card: 'r4', q: 'Is it easy to be a babysitter?', cue: '❌ 不容易', en: "No, it isn't.", wrong: ["No, it doesn't.", 'Yes, it is.', "No, it wasn't."], kind: 'n', why: 'Is it…? 用 is／isn\'t 回答' },
      { key: 'r5', card: 'r5', q: 'Why are you interested in being a musician?', cue: '🎻 喜歡拉小提琴', en: 'Because I love playing the violin.', wrong: ['Because I love play the violin.', 'Because I love played the violin.', 'Because I loves playing the violin.'], kind: 'w', why: 'love 後面接 V-ing 或 to V；主詞 I 用 love' },
      { key: 'r6', card: 'r6', q: 'How about visiting the art show this Saturday?', cue: '⭕ 好啊', en: 'Sure. That sounds great.', wrong: ['Sure. That sound great.', "Yes, I'm visiting.", "No, I don't."], kind: 'y', why: 'How about…? 是邀約，答應用 Sure；that 單數 → sounds' }
    ],
    dialog: {
      lines: [
        { en: 'Thank you for talking with us today, Ms. Lin.', zh: '林小姐，謝謝您今天跟我們聊。' },
        { en: "You're welcome. I'm happy to help.", zh: '不客氣，很高興能幫忙。' },
        { en: 'What do you do?', zh: '您是做什麼工作的？' },
        { en: 'I am a hairdresser. I cut and wash hair every day.', zh: '我是美髮師，每天剪頭髮、洗頭髮。' },
        { en: 'Why did you choose this job?', zh: '您為什麼選這份工作？' },
        { en: "I enjoyed doing my sisters' hair when I was young.", zh: '我小時候就喜歡幫姊妹弄頭髮。' },
        { en: 'Is it hard to be a hairdresser?', zh: '當美髮師難嗎？' },
        { en: "Standing all day isn't easy, but I love my job.", zh: '一整天站著不輕鬆，但我很愛我的工作。' },
        { en: 'What can students do now for this job?', zh: '學生現在可以為這份工作做什麼？' },
        { en: 'Practice cutting paper, and keep learning new skills.', zh: '練習剪紙，然後一直學新技能。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問朋友將來想當什麼，你會說：', options: ['What do you want to be in the future?', 'What do you want being in the future?', 'What do you want be in the future?', 'What are you want to be in the future?'], answer: 'What do you want to be in the future?', why: 'want 後面接 to＋原形' },
        { id: 'c2', prompt: '你想說「學英文很有趣」，你會說：', options: ['Learning English is fun.', 'Learn English is fun.', 'Learning English are fun.', 'Learns English is fun.'], answer: 'Learning English is fun.', why: '動詞當主詞改成 V-ing，配單數 is' },
        { id: 'c3', prompt: 'Are you interested in cooking?', sub: '你很喜歡煮飯，選出最適合的回答', options: ['Yes. I enjoy cooking for my family.', 'Yes. I enjoy to cook for my family.', 'No. I enjoy cooking for my family.', 'Yes. I enjoy cook for my family.'], answer: 'Yes. I enjoy cooking for my family.', why: '喜歡 → Yes；enjoy 後面只接 V-ing' }
      ]
    },
    read: [
      { n: 1, title: 'Meet a House Painter', body: ['Hello! I am Ted, a house painter.', 'I paint walls, doors, and ceilings for people.', 'When I was young, I enjoyed __(1)__ pictures with my grandpa.',
        'Now I paint with big brushes, not small pencils.', 'My work is not always easy.', '__(2)__ up and down all day is hard for my legs.',
        'It is also important __(3)__ careful with paint.', 'But I love my job because people smile at their new rooms.', 'Last month, I painted a room in a small library.',
        'The children there asked me to paint birds and trees on the wall.', 'I am good __(4)__ painting animals, so it was fun for me.', 'Do you like working with your hands?',
        'Then think about becoming a painter!'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['drawing', 'to draw', 'draw', 'draws'], a: 0, ev: 2, why: 'enjoy 後面只接 V-ing' },
          { q: 'Which word goes in (2)?', opts: ['Climbing', 'Climb', 'Climbs', 'Climbed'], a: 0, ev: 5, why: '動詞當主詞要改成 V-ing' },
          { q: 'Which word goes in (3)?', opts: ['to be', 'be', 'being', 'for'], a: 0, ev: 6, why: 'It is＋形容詞＋to＋原形' },
          { q: 'Which word goes in (4)?', opts: ['at', 'in', 'on', 'for'], a: 0, ev: 10, why: 'be good at＋V-ing＝很會…' }] },
      { n: 2, title: 'Helpers for the Animal Home', body: ['Do you love animals? Do you enjoy working outside?', 'Green Hill Animal Home needs student helpers this winter.', 'Helpers can feed the dogs and cats twice a day.',
        'They can also clean the animal rooms and walk the dogs in the park.', 'It is not hard to learn these jobs.', 'Our workers can teach you.',
        'You need to be at least twelve years old.', 'You also need to come every Saturday or Sunday morning.', 'Being patient with animals is very important.',
        'Some dogs are old, and some are afraid of people.', 'Are you interested in joining us?', 'Please send an e-mail to Ms. Wang before the end of this month.'],
        qs: [{ q: 'What can helpers do?', opts: ['Feed the dogs and cats.', 'Sell the animals.', 'Take the dogs home.', 'Teach other students.'], a: 0, ev: 2, why: '幫手可以一天餵貓狗兩次。' },
          { q: 'How old do helpers need to be?', opts: ['At least twelve.', 'At least ten.', 'Under twelve.', 'At least sixteen.'], a: 0, ev: 6, why: '至少要十二歲（at least twelve years old）。' },
          { q: 'Why is being patient important?', opts: ['Some dogs are old or afraid of people.', 'The work is very easy.', 'The animals are always hungry.', 'The park is very big.'], a: 0, ev: 9, why: '有些狗老了，有些怕人，所以要有耐心。' },
          { q: 'How can students join?', opts: ['Send an e-mail to Ms. Wang.', 'Call the park.', 'Visit on Monday.', 'Write a letter to the dogs.'], a: 0, ev: 11, why: '最後一句說寄電子郵件給王小姐。' }] },
      { n: 3, title: 'What Job Is Good for You?', body: ['Take this quick test and find a job for you.', 'Answer yes or no to each question.', 'One: Do you enjoy talking with new people?',
        'Two: Do you like solving math problems?', 'Three: Are you good at fixing things?', 'Four: Do you love singing, dancing, or drawing?',
        'Here are the answers.', 'Yes to One? You can think about becoming a reporter or a salesman.', 'Yes to Two? Being a scientist or an engineer can be fun for you.',
        'Yes to Three? Think about becoming a mechanic.', 'Yes to Four? An artist or a musician is a good choice.', 'This is only a game.', 'Keep learning, and your dream can change.'],
        qs: [{ q: 'What is this test about?', opts: ['Finding a good job for you.', 'Learning math.', 'Making new friends.', 'Fixing bikes.'], a: 0, ev: 0, why: '第 1 句說做這個小測驗、找適合你的工作。' },
          { q: 'Lisa loves solving math problems. What job is good for her?', opts: ['A scientist.', 'A singer.', 'A mechanic.', 'A reporter.'], a: 0, ev: 8, why: '第二題（數學）答 yes → 科學家或工程師。' },
          { q: 'Ben is good at fixing things. What can he think about?', opts: ['Becoming a mechanic.', 'Becoming a musician.', 'Becoming an artist.', 'Becoming a reporter.'], a: 0, ev: 9, why: '第三題（修東西）答 yes → 想想當技師。' },
          { q: 'What does the writer say at the end?', opts: ['Keep learning, and your dream can change.', 'This test is always right.', 'Pick one job now.', 'Do not try new things.'], a: 0, ev: 12, why: '最後說這只是遊戲，繼續學，夢想可以改變。' }] }
    ]
  });
})();
