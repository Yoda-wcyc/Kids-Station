/* 國一英文 textbook-g7-a2.js — EN3 單元包 七上 B（2026-12-03）：en-g7a-u3 Where Is My Bag?、en-g7a-u4 Let's Go!、en-g7a-u5 I Can Do It。
   規格 G7_ENGLISH_SPEC §6-3、§8-1、§10-2、§12；格式 data/TEXTBOOK_G7_FORMAT.md。只寫資料＋呼叫 G7.gen／G7.rep；聽力 pic／talk 由 EN-L 另檔掛。
   全部原創；人名取自 gept/vocab/names.js；文法只用到該單元以前教過的（u3 沒有祈使句／can，u4 沒有 can，全部沒有過去式、未來式、一般動詞現在式）。 */
(function () {
  'use strict';
  const G7 = window.G7;

  // ======================= u3 Where Is My Bag? =======================
  const U3 = 'en-g7a-u3';
  const P3 = (key, en, zh, w, opts, why, cue, ask) => { const s = { key, g: 'm3', en, zh, why, blanks: [{ fam: cue ? 'prep' : /^(Where|What|Who|How)$/.test(w) ? 'wh' : 'be', w, opts, why }] }; if (cue) s.blanks[0].cue = cue; if (ask) s.ask = { prompt: '說說看：' + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' }; return s; };
  G7.unit({
    id: U3,
    gram: [
      { h: 'Where is／Where are 問在哪裡', rules: ['Where is＋一個東西？ → It is＋地方。', 'Where are＋兩個以上？ → They are＋地方。', '回答要說地方，不用 Yes／No。'],
        ex: [{ en: 'Where is my bag? It is under the chair.', zh: '我的書包在哪裡？在椅子下面。' }, { en: 'Where are my keys? They are in the box.', zh: '我的鑰匙在哪裡？在箱子裡。' }],
        tip: '先看問的東西是一個還是兩個以上，再決定 is 或 are。' },
      { h: '地方介系詞（看小場景記）', rules: ['🐱📦 in the box 在箱子裡　🐱🛏️ on the bed 在床上　🐱⬇️🪑 under the chair 在椅子下面', '🐱🛋️ next to the sofa 在沙發旁邊　near 在…附近（比 next to 遠一點）', 'behind 在…後面　in front of 在…前面', 'between A and B 在 A 和 B 中間（一定要兩個，中間用 and）'],
        ex: [{ en: 'The cat is between the sofa and the TV.', zh: '貓在沙發和電視中間。' }, { en: 'My shoes are in front of the door.', zh: '我的鞋子在門前面。' }],
        tip: '介系詞後面接地方：on the desk、under the bed。next to、in front of 是一整組，不能拆。' },
      { h: '問句、否定句', rules: ['Is it on the desk? → Yes, it is.／No, it isn\'t.', 'Are they in your bag? → Yes, they are.／No, they aren\'t.', '否定：be 動詞後面加 not → It is not in my bag.'],
        ex: [{ en: 'Is your cap on the bed? No, it isn\'t. It is behind the door.', zh: '你的帽子在床上嗎？不，不在。在門後面。' }] }
    ],
    errs: [
      { wrong: 'Where are the book?', right: 'Where is the book?', why: 'the book 只有一本 → is' },
      { wrong: 'Where is my keys?', right: 'Where are my keys?', why: 'keys 是複數 → are' },
      { wrong: 'The ball is between the box or the chair.', right: 'The ball is between the box and the chair.', why: 'between A and B 用 and' },
      { wrong: 'The book is in the desk.', right: 'The book is on the desk.', why: '書桌是平面，放在上面用 on' },
      { wrong: "It's on the next to the bed.", right: "It's next to the bed.", why: 'next to 本身就是介系詞，前面不再加 on' }
    ],
    sents: [
      ...G7.gen.where({ unit: U3, n: 46 }),
      // 人工句：房間描述、找東西
      P3('s1', 'This is my bedroom, and it is small.', '這是我的臥室，它很小。', 'is', ['is', 'am', 'are', 'be'], 'this 一個 → is', null, 1),
      P3('s2', 'My bed is next to the window.', '我的床在窗戶旁邊。', 'next to', ['next to', 'in', 'under', 'between'], '「旁邊」＝next to', '旁邊', 1),
      P3('s3', 'The lamp is on my desk.', '檯燈在我的書桌上。', 'on', ['on', 'under', 'in front of', 'between'], '「上面」＝on', '上面'),
      P3('s4', 'My old guitar is behind the door.', '我的舊吉他在門後面。', 'behind', ['behind', 'in front of', 'on', 'between'], '「後面」＝behind', '後面', 1),
      P3('s5', 'The clock is between the door and the window.', '時鐘在門和窗戶中間。', 'between', ['between', 'next to', 'under', 'in'], '在 A 和 B 中間＝between A and B', '中間'),
      P3('s6', 'My new shoes are in front of the bed.', '我的新鞋子在床前面。', 'are', ['are', 'is', 'am', 'be'], 'shoes 複數 → are', null, 1),
      P3('s7', "My cat's toys are in the box.", '我的貓的玩具在箱子裡。', 'are', ['are', 'is', 'am', 'be'], '主詞是 toys（複數）→ are'),
      P3('s8', 'Where is my cap, Mom?', '媽，我的帽子在哪裡？', 'Where', ['Where', 'What', 'Who', 'How'], '問「在哪裡」用 Where', null, 1),
      P3('s9', 'Is it in your bag?', '它在你的書包裡嗎？', 'Is', ['Is', 'Are', 'Am', 'Be'], 'it 一個 → Is 放句首'),
      P3('s10', 'My keys are not on the table.', '我的鑰匙不在桌上。', 'are', ['are', 'is', 'am', 'be'], 'keys 複數 → are，否定在後面加 not'),
      P3('s11', 'Your glasses are on your head!', '你的眼鏡在你頭上啦！', 'are', ['are', 'is', 'am', 'be'], 'glasses（眼鏡）是複數 → are', null, 1),
      P3('s12', 'Where are my socks?', '我的襪子在哪裡？', 'are', ['are', 'is', 'am', 'be'], 'socks 複數 → Where are'),
      P3('s13', 'They are under your bed.', '它們在你的床底下。', 'under', ['under', 'on', 'between', 'in front of'], '「下面」＝under', '下面', 1),
      P3('s14', 'The photo is near the computer.', '照片在電腦附近。', 'near', ['near', 'in', 'between', 'under'], '「附近」＝near', '附近'),
      P3('s15', 'Is the ruler in the pencil case?', '尺在鉛筆盒裡嗎？', 'Is', ['Is', 'Are', 'Am', 'Be'], 'the ruler 一把 → Is', null, 1),
      P3('s16', "Dad's car key is on the sofa.", '爸爸的車鑰匙在沙發上。', 'on', ['on', 'between', 'in front of', 'behind'], '「上面」＝on', '上面'),
      P3('s17', 'The kitchen is next to the living room.', '廚房在客廳旁邊。', 'next to', ['next to', 'on', 'under', 'between'], '「旁邊」＝next to', '旁邊', 1),
      P3('s18', "Grandmother's glasses are in the drawer.", '奶奶的眼鏡在抽屜裡。', 'in', ['in', 'between', 'under', 'behind'], '「裡面」＝in', '裡面'),
      P3('s19', 'Where is the bathroom?', '浴室在哪裡？', 'Where', ['Where', 'What', 'Who', 'How'], '問地方用 Where', null, 1),
      P3('s20', 'It is between the kitchen and my room.', '它在廚房和我的房間中間。', 'between', ['between', 'next to', 'on', 'under'], 'between A and B', '中間'),
      P3('s21', 'Are your shoes in the box?', '你的鞋子在箱子裡嗎？', 'Are', ['Are', 'Is', 'Am', 'Be'], 'shoes 複數 → Are', null, 1),
      P3('s22', 'My dog is in front of the TV.', '我的狗在電視前面。', 'in front of', ['in front of', 'between', 'on', 'in'], '「前面」＝in front of', '前面'),
      P3('s23', 'The books on the desk are Amy\'s.', '書桌上的書是 Amy 的。', 'are', ['are', 'is', 'am', 'be'], '主詞是 the books（複數），on the desk 只是說哪些書 → are', null, 1),
      P3('s24', 'Our classroom is near the library.', '我們的教室在圖書館附近。', 'near', ['near', 'in', 'under', 'between'], '「附近」＝near', '附近')
    ],
    replies: [
      ...G7.rep.where({ unit: U3, n: 24 }),
      { key: 'r1', q: 'Is your bag on the desk?', cue: '❌ 在椅子下面', kind: 'n', en: "No, it isn't. It is under the chair.", wrong: ["No, it is. It is under the chair.", "Yes, it is. It is under the chair.", "No, they aren't. They are under the chair."], why: '不在桌上 → No, it isn\'t.，再說在哪裡' },
      { key: 'r2', q: 'Are my keys in your bag?', cue: '⭕ 是', kind: 'y', en: 'Yes, they are.', wrong: ['Yes, it is.', "Yes, they're.", "No, they aren't."], why: 'keys 複數用 they；肯定簡答不縮寫' },
      { key: 'r3', q: 'Where are the children?', cue: '📍 樹下面', kind: 'w', en: 'They are under the tree.', wrong: ['It is under the tree.', 'They under the tree.', 'Yes, they are.'], why: 'children 複數 → They are＋地方' },
      { key: 'r4', q: 'Where is Mom?', cue: '📍 廚房裡', kind: 'w', en: 'She is in the kitchen.', wrong: ['He is in the kitchen.', 'She in the kitchen.', 'It is the kitchen.'], why: 'Mom 是女生 → She is＋地方' },
      { key: 'r5', q: 'Where is Dad?', cue: '📍 車子旁邊', kind: 'w', en: 'He is next to the car.', wrong: ['She is next to the car.', 'He is next the car.', 'He next to the car.'], why: 'next to 兩個字一組，不能少 to' },
      { key: 'r6', q: 'Is the bathroom near your room?', cue: '⭕ 是', kind: 'y', en: 'Yes, it is.', wrong: ["Yes, it's.", 'Yes, he is.', "No, it isn't."], why: '肯定簡答不縮寫：Yes, it is.' },
      { key: 'r7', q: 'Where is the music room?', cue: '📍 圖書館旁邊', kind: 'w', en: 'It is next to the library.', wrong: ['They are next to the library.', 'Yes, it is.', 'It is a library.'], why: '一間教室 → It is＋地方' },
      { key: 'r8', q: 'Where are your glasses?', cue: '📍 我頭上', kind: 'w', en: 'They are on my head.', wrong: ['It is on my head.', 'They are on your head.', 'They are in my head.'], why: 'glasses 複數 → They are；問 your，答 my' },
      { key: 'r9', q: 'Where is Ben?', cue: '📍 Amy 和 Tom 中間', kind: 'w', en: 'He is between Amy and Tom.', wrong: ['He is between Amy or Tom.', 'He is between Amy to Tom.', 'She is between Amy and Tom.'], why: 'between A and B' },
      { key: 'r10', q: 'Are the cups in the kitchen?', cue: '❌ 在桌上', kind: 'n', en: "No, they aren't. They are on the table.", wrong: ["No, it isn't. It is on the table.", 'No, they are. They are on the table.', 'Yes, they are. They are on the table.'], why: 'cups 複數 → they；不在 → No, they aren\'t.' },
      { key: 'r11', q: 'Where is my eraser?', cue: '📍 你的鉛筆盒裡', kind: 'w', en: 'It is in your pencil case.', wrong: ['It is in my pencil case.', 'It is in you pencil case.', 'They are in your pencil case.'], why: '問 my，答 your；「你的」要用 your' },
      { key: 'r12', q: 'What is under the desk?', cue: '🐶 一隻狗', kind: 'w', en: 'It is a dog.', wrong: ['It is under the desk.', 'Yes, it is.', 'They are a dog.'], why: 'What 問「是什麼」，不是問在哪裡' }
    ],
    dialog: {
      lines: [
        { en: 'Mom, where is my cap?', zh: '媽，我的帽子在哪裡？' },
        { en: 'Is it on your bed?', zh: '在你的床上嗎？' },
        { en: "No, it isn't.", zh: '不，不在。' },
        { en: 'Is it under the sofa?', zh: '在沙發下面嗎？' },
        { en: 'No. It is not there.', zh: '不，不在那裡。' },
        { en: 'What is that behind the door?', zh: '門後面那是什麼？' },
        { en: 'It is my cap!', zh: '是我的帽子！' },
        { en: 'And where are my glasses?', zh: '那我的眼鏡在哪裡？' },
        { en: 'They are on your head, Mom.', zh: '在妳頭上啊，媽。' },
        { en: 'You are right!', zh: '你說得對！' },
        { en: 'Thank you, Jack.', zh: '謝謝你，Jack。' },
        { en: "You're welcome.", zh: '不客氣。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問「我的鑰匙在哪裡？」，你會說：', options: ['Where are my keys?', 'Where is my keys?', 'What are my keys?', 'Who are my keys?'], answer: 'Where are my keys?', why: 'keys 複數 → Where are' },
        { id: 'c2', prompt: 'Is your cat under the bed?', sub: '貓其實在沙發上，選出最適合的回答', options: ["No, it isn't. It is on the sofa.", 'Yes, it is. It is on the sofa.', 'No, it is. It is on the sofa.', "No, they aren't. They are on the sofa."], answer: "No, it isn't. It is on the sofa.", why: '不在床下 → No, it isn\'t.，再說在沙發上' },
        { id: 'c3', prompt: '球在箱子和椅子中間，你會說：', options: ['The ball is between the box and the chair.', 'The ball is between the box or the chair.', 'The ball are between the box and the chair.', 'The ball is next the box and the chair.'], answer: 'The ball is between the box and the chair.', why: 'between A and B；ball 一個 → is' },
        { id: 'c4', prompt: 'Where is the bathroom?', sub: '選出最適合的回答', options: ['It is next to the kitchen.', 'Yes, it is.', 'It is a bathroom.', 'They are next to the kitchen.'], answer: 'It is next to the kitchen.', why: 'Where 問地方 → It is＋地方' }
      ]
    },
    read: [
      { n: 1, title: 'My Room', body: ['Hi, I am Kevin, and this is my room.', 'It is small, but it is nice and clean.', 'My bed __(1)__ next to the window.', 'My desk is __(2)__ the bed and the door.', 'My books are on the desk, and my bag is under the chair.', 'Where __(3)__ my two cats?', 'They are on my bed.', 'One cat is black, and the other cat is white.', '__(4)__ two cats are my good friends.', 'My room is my favorite place in the house.'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['is', 'am', 'are', 'be'], a: 0, ev: 2, why: '主詞 my bed 是一張 → is' },
          { q: 'Which word goes in (2)?', opts: ['between', 'on', 'under', 'in front of'], a: 0, ev: 3, why: '後面有 the bed and the door 兩個地方 → between A and B' },
          { q: 'Which word goes in (3)?', opts: ['are', 'is', 'am', 'do'], a: 0, ev: 5, why: 'my two cats 複數 → Where are' },
          { q: 'Which word goes in (4)?', opts: ['These', 'This', 'That', 'It'], a: 0, ev: 8, why: 'two cats 複數，在身邊 → These' }
        ] },
      { n: 2, title: 'A Picture of My Living Room', body: ['This is a picture of my living room.', 'The TV is in front of the sofa.', 'My dad and mom are on the sofa.', 'Our dog is under the table.', 'Where is my little sister?', 'She is behind the sofa!', 'Is she sad?', "No, she isn't.", 'She is happy, and she is very quiet.', 'Where am I?', 'I am not in the picture.', 'I am behind the camera!'],
        qs: [
          { q: 'Where is the TV?', opts: ['In front of the sofa.', 'Under the table.', 'Behind the sofa.', 'Next to the dog.'], a: 0, ev: 1, why: '第 2 句：電視在沙發前面。' },
          { q: 'Who is behind the sofa?', opts: ["The writer's little sister.", "The writer's dad.", 'The dog.', 'The writer.'], a: 0, ev: 5, why: '問妹妹在哪裡，下一句說她在沙發後面。' },
          { q: 'Why is the writer not in the picture?', opts: ['The writer is behind the camera.', 'The writer is in bed.', 'The writer is at school.', 'The writer is under the table.'], a: 0, ev: 11, why: '最後一句：作者在相機後面，是拍照的人。' },
          { q: 'Which is TRUE?', opts: ['The dog is under the table.', 'The parents are behind the sofa.', 'The sister is sad.', 'The TV is next to the dog.'], a: 0, ev: 3, why: '第 4 句：狗在桌子下面。' }
        ] },
      { n: 3, title: "Tom's Room", body: ['Tom is a good student, but his room is not clean.', 'His bag is not on his desk.', 'It is under his bed.', 'His books are not on the desk.', 'They are on the floor, next to the door.', 'Where are his socks?', 'One of his socks is on the chair.', 'The other one is in the box.', "Tom's mother is not happy about the room.", 'Now Tom is in his room, and he is very busy.'],
        qs: [
          { q: "Where is Tom's bag?", opts: ['Under his bed.', 'On his desk.', 'On the chair.', 'In the box.'], a: 0, ev: 2, why: '第 3 句：書包在床底下。' },
          { q: "Where are Tom's books?", opts: ['On the floor.', 'On the desk.', 'Under the bed.', 'In the box.'], a: 0, ev: 4, why: '第 5 句：書在地板上、門旁邊。' },
          { q: "Where is one of Tom's socks?", opts: ['In the box.', 'Under the bed.', 'On the desk.', 'Next to the door.'], a: 0, ev: 7, why: '第 7、8 句：一隻在椅子上，另一隻在箱子裡。' },
          { q: "Why is Tom's mother not happy?", opts: ["Tom's room is not clean.", 'Tom is not a good student.', 'Tom is not at home.', "Tom's socks are new."], a: 0, ev: 0, why: '第 1 句：Tom 的房間不乾淨，所以媽媽不高興。' }
        ] }
    ],
    patterns: ['where-is', 'where-is-the'], grammar: ['place', 'prep', 'wh']
  });

  // ======================= u4 Let's Go! =======================
  const U4 = 'en-g7a-u4';
  const V4 = (key, en, zh, w, opts, why, fam, cue, ask) => { const s = { key, g: 'm4', en, zh, why, blanks: [{ fam: fam || 'v', w, opts, why }] }; if (cue) s.blanks[0].cue = cue; if (ask) s.ask = { prompt: '說說看：' + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' }; return s; };
  const vo = b => [b, b + (/(s|sh|ch|x)$/.test(b) ? 'es' : 's'), (/[^aeiou]e$/.test(b) ? b.slice(0, -1) : b) + 'ing', 'to ' + b];
  const Vo = b => vo(b.toLowerCase()).map(x => x.charAt(0).toUpperCase() + x.slice(1));
  G7.unit({
    id: U4,
    gram: [
      { h: '祈使句：叫別人做事', rules: ['原形動詞開頭，主詞 you 省略：Open the door.', 'Please 放句首或句尾（放句尾前面加逗號）：Please sit down.／Sit down, please.', 'be 動詞的祈使句用原形 Be：Be quiet.', '叫人不要做：Don\'t＋原形動詞：Don\'t run.'],
        ex: [{ en: 'Please close the window.', zh: '請關上窗戶。' }, { en: "Don't eat in the library.", zh: '不要在圖書館吃東西。' }],
        tip: '祈使句的動詞一律原形：不加 s、不加 ing、不加 to。' },
      { h: "Let's：我們一起…吧", rules: ["Let's＋原形動詞：Let's go home.", "Let's＝Let us，後面不加 to", '答應：OK.／Good idea!／Sure.', "拒絕：Sorry, I'm busy.／No, thanks."],
        ex: [{ en: "Let's play badminton.", zh: '我們打羽毛球吧。' }] },
      { h: '受格代名詞：放在動詞、介系詞後面', rules: ['I → me　you → you　he → him　she → her', 'it → it　we → us　they → them', '動詞後面：Help me.　介系詞後面：Look at him.／This is for her.'],
        ex: [{ en: 'Amy is my friend. I like her.', zh: 'Amy 是我的朋友。我喜歡她。' }, { en: 'Come with us.', zh: '跟我們一起來。' }],
        tip: '句子開頭當主詞用 I／he／she；被做動作、放在 for／with／at 後面用 me／him／her。' }
    ],
    errs: [
      { wrong: "Don't runs.", right: "Don't run.", why: "Don't 後面接原形動詞" },
      { wrong: "Let's to go.", right: "Let's go.", why: "Let's 後面直接接原形，不加 to" },
      { wrong: 'Help I.', right: 'Help me.', why: '動詞後面用受格 me' },
      { wrong: 'Please be quietly.', right: 'Please be quiet.', why: 'be 後面接形容詞 quiet' },
      { wrong: 'Look at she.', right: 'Look at her.', why: '介系詞 at 後面用受格 her' }
    ],
    sents: [
      ...G7.gen.imp({ unit: U4, n: 24 }),
      ...G7.gen.lets({ unit: U4, n: 14 }),
      ...G7.gen.objPron({ unit: U4, n: 14 }),
      // 人工句：校園告示（規則）、邀約、受格
      V4('s1', "Don't eat or drink in the computer room.", '不要在電腦教室吃喝。', 'eat', vo('eat'), "Don't＋原形動詞", null, null, 1),
      V4('s2', 'Please be quiet in the library.', '在圖書館裡請保持安靜。', 'be', ['be', 'is', 'are', 'am'], '祈使句用原形 be', null, null, 1),
      V4('s3', 'Line up here, please.', '請在這裡排隊。', 'Line', Vo('Line'), '祈使句＝原形動詞開頭'),
      V4('s4', 'Turn off the lights after class.', '下課後把燈關掉。', 'Turn', Vo('Turn'), '祈使句＝原形動詞開頭', null, null, 1),
      V4('s5', 'Please wash your hands before lunch.', '午餐前請洗手。', 'wash', vo('wash'), 'Please 後面接原形動詞'),
      V4('s6', "Don't be late for school.", '上學不要遲到。', 'be', ['be', 'is', 'are', 'am'], "Don't＋原形 be", null, null, 1),
      V4('s7', 'Raise your hand, please.', '請舉手。', 'Raise', Vo('Raise'), '祈使句＝原形動詞開頭'),
      V4('s8', "Don't forget your homework.", '別忘了你的功課。', 'forget', ['forget', 'forgets', 'forgetting', 'to forget'], "Don't＋原形動詞", null, null, 1),
      V4('s9', "Let's go to the zoo with them.", '我們跟他們一起去動物園吧。', 'them', ['them', 'they', 'their', "they're"], '介系詞 with 後面用受格 them', 'pron', '他們'),
      V4('s10', 'Please give me your notebook.', '請把你的筆記本給我。', 'me', ['me', 'I', 'my', "I'm"], '動詞 give 後面用受格 me', 'pron', '我', 1),
      V4('s11', 'Look at him. He is my cousin.', '你看他。他是我的表哥。', 'him', ['him', 'he', 'his', "he's"], '介系詞 at 後面用受格 him', 'pron', '他'),
      V4('s12', 'This gift is for her.', '這份禮物是給她的。', 'her', ['her', 'she', "she's", 'he'], '介系詞 for 後面用受格 her', 'pron', '她', 1),
      V4('s13', 'Come with us, Lily!', 'Lily，跟我們一起來！', 'us', ['us', 'we', 'our', "we're"], '介系詞 with 後面用受格 us', 'pron', '我們', 1),
      V4('s14', "Don't worry about me.", '不要擔心我。', 'me', ['me', 'I', 'my', "I'm"], '介系詞 about 後面用受格 me', 'pron', '我'),
      V4('s15', "Let's meet in front of the library.", '我們在圖書館前面碰面吧。', 'meet', vo('meet'), "Let's＋原形動詞", null, null, 1),
      V4('s16', 'Take your umbrella with you.', '帶著你的雨傘。', 'Take', Vo('Take'), '祈使句＝原形動詞開頭'),
      V4('s17', 'Please tell them about the party.', '請跟他們說派對的事。', 'them', ['them', 'they', 'their', "they're"], '動詞 tell 後面用受格 them', 'pron', '他們', 1),
      V4('s18', 'Write your name here, please.', '請在這裡寫上你的名字。', 'Write', Vo('Write'), '祈使句＝原形動詞開頭')
    ],
    replies: [
      ...G7.rep.lets({ unit: U4, n: 8 }),
      ...G7.rep.objPron({ unit: U4, n: 8 }),
      { key: 'r1', q: "Let's go to the park.", cue: '👍 好，走吧', kind: 'w', en: "OK. Let's go.", wrong: ['Yes, I am.', "No, it isn't.", "OK. Let's to go."], why: "Let's 後面接原形，不加 to" },
      { key: 'r2', q: "Let's play tennis.", cue: '😟 我在忙', kind: 'w', en: "Sorry, I'm busy.", wrong: ['Yes, they are.', 'Sorry, I busy.', 'Sorry, I am play.'], why: '拒絕邀約：Sorry, I\'m busy.' },
      { key: 'r3', q: "Let's watch a movie tonight.", cue: '👍 好主意', kind: 'w', en: 'Good idea!', wrong: ['Yes, it is.', "You're welcome.", 'Nice to meet you.'], why: '贊成別人的提議：Good idea!' },
      { key: 'r4', q: 'Please close the door.', cue: '👌 好的', kind: 'w', en: 'Sure.', wrong: ["You're welcome.", 'Yes, it is.', 'Nice to meet you.'], why: '別人請你做事，答應用 Sure.／OK.' },
      { key: 'r5', q: 'Is this cake for Amy?', cue: '⭕ 是給她的', kind: 'y', en: 'Yes, it is for her.', wrong: ['Yes, it is for she.', 'Yes, it is for he.', 'Yes, it is for him.'], why: 'for 後面用受格；Amy 是女生 → her' },
      { key: 'r6', q: 'Is the gift for your parents?', cue: '⭕ 是給他們的', kind: 'y', en: 'Yes, it is for them.', wrong: ['Yes, it is for they.', 'Yes, it is for their.', 'Yes, it is for us.'], why: 'for 後面用受格；parents 兩個人 → them' },
      { key: 'r7', q: 'Is this letter for me?', cue: '⭕ 是給你的', kind: 'y', en: 'Yes, it is for you.', wrong: ['Yes, it is for me.', 'Yes, it is for your.', 'Yes, it is for I.'], why: '對方說 me，你回答要說 you' },
      { key: 'r8', q: 'Are these cookies for us?', cue: '⭕ 是給你們的', kind: 'y', en: 'Yes, they are for you.', wrong: ['Yes, they are for we.', 'Yes, it is for you.', 'Yes, they are for your.'], why: 'cookies 複數 → they are；for 後面用受格 you' },
      { key: 'r9', q: 'Who is the gift for?', cue: '🎁 給他（Ben）', kind: 'w', en: 'It is for him.', wrong: ['It is for he.', 'It is for his.', 'He is for it.'], why: 'for 後面用受格 him' },
      { key: 'r10', q: 'Who is the card for?', cue: '🎁 給她（媽媽）', kind: 'w', en: 'It is for her.', wrong: ['It is for she.', 'It is for he.', 'It is for him.'], why: 'for 後面用受格 her' },
      { key: 'r11', q: 'Please help me with my homework.', cue: '👌 沒問題', kind: 'w', en: 'Sure. No problem.', wrong: ["Sure. You're welcome.", 'Yes, it is.', 'Help I.'], why: '答應幫忙：Sure. No problem.' },
      { key: 'r12', q: "Let's eat lunch together.", cue: '😟 我不餓', kind: 'w', en: "No, thanks. I'm not hungry.", wrong: ["No, thanks. I'm not hunger.", "Yes, I'm not hungry.", 'No, thanks. I not hungry.'], why: '拒絕：No, thanks.；be 動詞＋形容詞 hungry' },
      { key: 'r13', q: "Let's go home.", cue: '👍 好', kind: 'w', en: "OK. Let's go home.", wrong: ["OK. Let's goes home.", "OK. Let's going home.", "OK. Let's to go home."], why: "Let's＋原形動詞" },
      { key: 'r14', q: 'Excuse me. Where is the bank?', cue: '👉 往前直走，在左邊', kind: 'w', en: 'Go straight. It is on your left.', wrong: ['Goes straight. It is on your left.', 'Going straight. It is on your left.', 'Yes, it is.'], why: '報路用祈使句：原形動詞 Go 開頭' },
      { key: 'r15', q: "Let's sing a song.", cue: '👍 太好了', kind: 'w', en: "Great! Let's sing.", wrong: ["Great! Let's sings.", "Great! Let's singing.", "Great! Let's to sing."], why: "Let's＋原形動詞" },
      { key: 'r16', q: "Please don't eat in the library.", cue: '🙇 好，對不起', kind: 'w', en: 'OK. Sorry.', wrong: ["You're welcome.", "Good idea! Let's eat.", 'Nice to meet you.'], why: '被提醒規則，回 OK. Sorry.' },
      { key: 'r17', q: 'Be careful! The floor is wet.', cue: '🙏 謝謝提醒', kind: 'w', en: 'Thank you.', wrong: ["You're welcome.", 'Good idea!', 'Yes, I am wet.'], why: '別人提醒你，回 Thank you.' },
      { key: 'r18', q: 'Is Ben with you?', cue: '❌ 他跟 Tom 在一起', kind: 'n', en: "No, he isn't. He is with Tom.", wrong: ["No, he isn't. He is with he.", "No, I isn't. He is with Tom.", "No, she isn't. She is with Tom."], why: 'Ben 是男生 → he；with 後面接人' },
      { key: 'r19', q: "Let's play basketball after school.", cue: '😟 不行，我很累', kind: 'w', en: "Sorry, I'm tired.", wrong: ['Sorry, I tired.', 'Good idea!', "Sorry, I'm tire."], why: '拒絕＋原因：Sorry, I\'m tired.' },
      { key: 'r20', q: 'Is that your dog?', cue: '⭕ 是我的', kind: 'y', en: 'Yes, it is.', wrong: ["Yes, it's.", 'Yes, they are.', 'Yes, I am.'], why: 'that 問一隻狗，回答用 it → Yes, it is.（不縮寫）' }
    ],
    dialog: {
      lines: [
        { en: "Tom, let's go to the night market tonight.", zh: 'Tom，我們今晚去夜市吧。' },
        { en: "Good idea! Let's ask Amy, too.", zh: '好主意！我們也問問 Amy 吧。' },
        { en: 'OK. Please call her.', zh: '好。請打電話給她。' },
        { en: "Hi, Amy. It's Lucy.", zh: '嗨，Amy，我是 Lucy。' },
        { en: 'Please come to the night market with us.', zh: '跟我們一起去夜市吧。' },
        { en: 'Sure! Where are you?', zh: '好啊！你們在哪裡？' },
        { en: 'We are in front of the MRT station.', zh: '我們在捷運站前面。' },
        { en: 'OK. Wait for me, please.', zh: '好。請等我。' },
        { en: "Don't be late!", zh: '別遲到喔！' },
        { en: "Don't worry. I'm near the station.", zh: '別擔心，我就在車站附近。' },
        { en: 'Great! See you soon.', zh: '太好了！待會見。' },
        { en: 'See you!', zh: '待會見！' }
      ],
      choose: [
        { id: 'c1', prompt: '你想邀朋友一起去打籃球，你會說：', options: ["Let's play basketball.", "Let's plays basketball.", "Let's to play basketball.", "Let's playing basketball."], answer: "Let's play basketball.", why: "Let's＋原形動詞" },
        { id: 'c2', prompt: "Let's go to the zoo.", sub: '你也想去，選出最適合的回答', options: ['Good idea!', "You're welcome.", 'Yes, it is.', 'Nice to meet you.'], answer: 'Good idea!', why: '贊成提議：Good idea!' },
        { id: 'c3', prompt: '圖書館的告示要大家「不要吃東西」，應該寫：', options: ["Don't eat here.", "Don't eats here.", 'Not eat here.', "Doesn't eat here."], answer: "Don't eat here.", why: "叫人不要做：Don't＋原形動詞" },
        { id: 'c4', prompt: '你想請老師幫你，你會說：', options: ['Please help me.', 'Please help I.', 'Please help my.', 'Please helps me.'], answer: 'Please help me.', why: '動詞 help 後面用受格 me；祈使句動詞用原形' }
      ]
    },
    read: [
      { n: 1, title: 'A Note from Mom', body: ['Tom, I am at Grandma\'s house now.', 'Your lunch is on the table in the kitchen.', 'Please __(1)__ the dishes after lunch.', "Don't __(2)__ TV all afternoon.", 'Your sister Amy is at the park with her friends.', 'Please call __(3)__ and tell her to come home.', 'Dad is busy today, so __(4)__ eat dinner at the night market with him.', 'Be a good boy, and see you soon!', 'Love, Mom'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['wash', 'washes', 'washing', 'to wash'], a: 0, ev: 2, why: 'Please 後面接原形動詞 → wash' },
          { q: 'Which word goes in (2)?', opts: ['watch', 'watches', 'watching', 'to watch'], a: 0, ev: 3, why: "Don't 後面接原形動詞 → watch" },
          { q: 'Which word goes in (3)?', opts: ['her', 'she', 'his', "she's"], a: 0, ev: 5, why: '動詞 call 後面用受格，Amy 是女生 → her' },
          { q: 'Which word goes in (4)?', opts: ["let's", 'lets', 'let to', "let's to"], a: 0, ev: 6, why: "我們一起…吧＝let's＋原形動詞" }
        ] },
      { n: 2, title: 'Library Rules', body: ['Welcome to our school library!', 'It is open on school days, from 8:00 a.m. to 4:30 p.m.', 'Please follow these rules.', 'Be quiet in the library.', "Don't eat or drink here.", "Don't run or play games.", 'Put the books back on the right shelves.', "Please be nice to the books, and don't write in them.", 'Ask Ms. Chen for help.', 'She is at the front desk.', "Let's make our library a great place!"],
        qs: [
          { q: 'What is this notice about?', opts: ['Rules for the school library.', 'A new book.', 'A sports game.', 'Lunch at school.'], a: 0, ev: 2, why: '第 3 句：請遵守這些規則，整篇是圖書館規則。' },
          { q: 'Which is OK in the library?', opts: ['Asking Ms. Chen for help.', 'Eating a sandwich.', 'Running with friends.', 'Writing in the books.'], a: 0, ev: 8, why: '第 9 句：可以請陳老師幫忙；其他三個都是不准做的事。' },
          { q: 'Who is Ms. Chen?', opts: ['A worker in the library.', 'A new student.', 'A doctor.', 'A writer.'], a: 0, ev: 9, why: '她在圖書館的櫃台，是圖書館的工作人員。' },
          { q: "What is \"them\" in \"don't write in them\"?", opts: ['The books.', 'The rules.', 'The shelves.', 'The students.'], a: 0, ev: 7, why: '同一句前面說 be nice to the books，them 指那些書。' }
        ] },
      { n: 3, title: 'A Picnic Plan', body: ['Hi, Lucy!', "Let's have a picnic in the park this Saturday.", 'Ben and Kevin are with us, too.', 'Please bring your lunch box and your water bottle.', 'The games are my job.', 'Meet us at the park gate at ten.', "Don't be late, and don't forget your hat.", 'The sun is very strong in the park.', 'Call me tonight, please.', 'Your friend, Amy'],
        qs: [
          { q: "What is Amy's plan?", opts: ['A picnic in the park.', 'A trip to the zoo.', 'A party at home.', 'A game at school.'], a: 0, ev: 1, why: '第 2 句：這週六去公園野餐。' },
          { q: 'Which is TRUE?', opts: ['Ben and Kevin are in the plan, too.', 'Lucy is late.', 'The picnic is at school.', 'The games are Lucy\'s job.'], a: 0, ev: 2, why: '第 3 句：Ben 和 Kevin 也會一起去。' },
          { q: 'Where is the meeting place?', opts: ['At the park gate.', "At Lucy's house.", 'At school.', 'At the MRT station.'], a: 0, ev: 5, why: '第 6 句：十點在公園大門碰面。' },
          { q: 'Why is a hat important for the picnic?', opts: ['The sun is very strong.', 'It is very cold.', 'It is a game.', 'Amy has no hat.'], a: 0, ev: 7, why: '下一句說公園的太陽很大，所以要戴帽子。' }
        ] }
    ],
    patterns: ['lets', 'dont', 'be-imperative', 'dont-forget', 'help-me'], grammar: ['suggest', 'pronoun', 'g7a-imperative']
  });

  // ======================= u5 I Can Do It =======================
  const U5 = 'en-g7a-u5';
  const C5 = (key, en, zh, w, opts, why, fam, ask) => { const s = { key, g: 'm5', en, zh, why, blanks: [{ fam: fam || 'v', w, opts, why }] }; if (ask) s.ask = { prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' }; return s; };
  const CANT = ["can't", 'am not', "isn't", "doesn't"];
  G7.unit({
    id: U5,
    gram: [
      { h: 'can＝會、能', rules: ['can＋原形動詞，不分人稱：I／He／They can swim.', 'can 本身不加 s：He cans swim. ✗', 'can 後面的動詞不加 s、不加 to：She can sing.'],
        ex: [{ en: 'My grandma can swim very well.', zh: '我奶奶很會游泳。' }, { en: 'Ben and Eric can play the drums.', zh: 'Ben 和 Eric 會打鼓。' }],
        tip: '看到 can，後面的動詞一律用原形。' },
      { h: '否定句、問句', rules: ["否定：can't＝cannot → I can't dance.", '問句：Can＋主詞＋原形動詞？ → Can you swim?', "簡答：Yes, I can.／No, I can't.（用 can 答，不用 do、am）"],
        ex: [{ en: "Can your brother cook? No, he can't.", zh: '你哥哥會煮飯嗎？不，他不會。' }] },
      { h: 'Can I…? 請求許可', rules: ['Can I＋原形動詞…?＝我可以…嗎？', '答應：Sure.／Yes, you can.', "拒絕：Sorry, you can't.", 'May I…? 比較客氣，看得懂就好'],
        ex: [{ en: 'Can I use your pen? Sure. Here you are.', zh: '我可以用你的筆嗎？當然，拿去吧。' }],
        tip: '別人問 Can I…?，回答要說 you can，不是 I can。' }
    ],
    errs: [
      { wrong: 'He cans swim.', right: 'He can swim.', why: 'can 不加 s' },
      { wrong: 'She can swims.', right: 'She can swim.', why: 'can 後面接原形動詞' },
      { wrong: 'Can you to sing?', right: 'Can you sing?', why: 'can 後面不加 to' },
      { wrong: "Can you swim? Yes, I can't.", right: "Yes, I can.／No, I can't.", why: 'Yes 配 can、No 配 can\'t' },
      { wrong: 'Can I sit here? Yes, I can.', right: 'Yes, you can.', why: '對方問「我可以嗎」，回答說「你可以」' }
    ],
    sents: [
      ...G7.gen.can({ unit: U5, n: 46 }),
      // 人工句：Can I…? 情境、才藝、運動
      C5('s1', 'Can I borrow your eraser?', '我可以借你的橡皮擦嗎？', 'borrow', ['borrow', 'borrows', 'borrowing', 'to borrow'], 'Can I 後面接原形動詞', null, 1),
      C5('s2', 'Can I sit next to you?', '我可以坐你旁邊嗎？', 'Can', ['Can', 'Is', 'Are', 'Am'], '請求許可：Can I…?', 'can'),
      C5('s3', 'Can I go to the restroom, please?', '請問我可以去洗手間嗎？', 'go', ['go', 'goes', 'going', 'to go'], 'Can I 後面接原形動詞', null, 1),
      C5('s4', 'Can I turn on the fan?', '我可以開電扇嗎？', 'turn', ['turn', 'turns', 'turning', 'to turn'], 'Can I 後面接原形動詞'),
      C5('s5', 'Can I play with your dog?', '我可以跟你的狗玩嗎？', 'play', ['play', 'plays', 'playing', 'to play'], 'Can I 後面接原形動詞', null, 1),
      C5('s6', 'Can I take a picture of you?', '我可以幫你拍張照嗎？', 'take', ['take', 'takes', 'taking', 'to take'], 'Can I 後面接原形動詞'),
      C5('s7', 'Can I open the box now?', '我現在可以打開箱子嗎？', 'open', ['open', 'opens', 'opening', 'to open'], 'Can I 後面接原形動詞', null, 1),
      C5('s8', 'Can I use your computer, Dad?', '爸，我可以用你的電腦嗎？', 'use', ['use', 'uses', 'using', 'to use'], 'Can I 後面接原形動詞'),
      C5('s9', 'My little brother can count to one hundred.', '我弟弟會從一數到一百。', 'count', ['count', 'counts', 'counting', 'to count'], 'can 後面接原形動詞', null, 1),
      C5('s10', "I can't swim, but I can ride a bike.", '我不會游泳，但是我會騎腳踏車。', "can't", CANT, "不會＝can't", 'can'),
      C5('s11', 'Can your sister speak English?', '你姊姊會說英文嗎？', 'speak', ['speak', 'speaks', 'speaking', 'to speak'], 'Can＋主詞＋原形動詞', null, 1),
      C5('s12', "Fish can't walk, but they can swim.", '魚不會走路，但是會游泳。', 'walk', ['walk', 'walks', 'walking', 'to walk'], "can't 後面接原形動詞"),
      C5('s13', 'Can you play the violin? Yes, I can.', '你會拉小提琴嗎？會，我會。', 'can', ['can', 'do', 'am', 'cans'], 'Can 問句用 can 回答', 'can', 1),
      C5('s14', 'Mr. Lin can speak three languages.', '林先生會說三種語言。', 'speak', ['speak', 'speaks', 'speaking', 'to speak'], 'can 後面接原形動詞，不加 s'),
      C5('s15', "We can't play basketball in the classroom.", '我們不可以在教室裡打籃球。', "can't", CANT, "不可以＝can't", 'can', 1),
      C5('s16', 'Amy can sing and dance very well.', 'Amy 很會唱歌跳舞。', 'sing', ['sing', 'sings', 'singing', 'to sing'], 'can 後面接原形動詞，不加 s'),
      C5('s17', "Can he play the drums? No, he can't.", '他會打鼓嗎？不，他不會。', "can't", ["can't", "doesn't", "isn't", 'not'], "No 配 can't", 'can', 1),
      C5('s18', 'Tom can make paper planes.', 'Tom 會做紙飛機。', 'make', ['make', 'makes', 'making', 'to make'], 'can 後面接原形動詞'),
      C5('s19', 'My dog can catch a ball.', '我的狗會接球。', 'catch', ['catch', 'catches', 'catching', 'to catch'], 'can 後面接原形動詞，不加 es', null, 1),
      C5('s20', "Sorry, you can't use your phone in class.", '抱歉，上課不可以用手機。', "can't", CANT, "不可以＝can't", 'can')
    ],
    replies: [
      ...G7.rep.can({ unit: U5, n: 24 }),
      { key: 'r1', q: 'Can I use your pen?', cue: '👌 可以', kind: 'w', en: 'Sure. Here you are.', wrong: ['Yes, I can. Here you are.', "You're welcome.", 'No, you can.'], why: '答應借東西：Sure. Here you are.（不是 I can）' },
      { key: 'r2', q: 'Can I open the window?', cue: '🙅 不行，很冷', kind: 'n', en: "Sorry, you can't. It is cold.", wrong: ["Sorry, I can't. It is cold.", "Sorry, you don't. It is cold.", "Yes, you can't. It is cold."], why: '對方問 Can I，拒絕要說 you can\'t' },
      { key: 'r3', q: 'Can you swim?', cue: '❌ 不會', kind: 'n', en: "No, I can't.", wrong: ["No, you can't.", "No, I don't.", 'No, I can.'], why: 'Can you…? → No, I can\'t.' },
      { key: 'r4', q: 'Can Amy and Lily ride a horse?', cue: '⭕ 會', kind: 'y', en: 'Yes, they can.', wrong: ['Yes, she can.', 'Yes, they cans.', 'Yes, they are.'], why: 'Amy 和 Lily 兩個人 → they；can 不加 s' },
      { key: 'r5', q: 'What can you play?', cue: '🎸 吉他', kind: 'w', en: 'I can play the guitar.', wrong: ['I can plays the guitar.', 'Yes, I can.', 'I can to play the guitar.'], why: 'What 問句要說出內容；can 後面接原形' },
      { key: 'r6', q: 'What can your dog do?', cue: '🐶 跳得很高', kind: 'w', en: 'It can jump very high.', wrong: ['It cans jump very high.', 'It can jumps very high.', 'Yes, it can.'], why: 'can 不加 s、後面的動詞用原形' },
      { key: 'r7', q: 'Can I sit here?', cue: '👌 可以', kind: 'y', en: 'Yes, you can.', wrong: ['Yes, I can.', 'Yes, you do.', 'Yes, you cans.'], why: '對方問 Can I，回答說 you can' },
      { key: 'r8', q: 'Who can play the piano?', cue: '🎹 Mia', kind: 'w', en: 'Mia can.', wrong: ['Mia is.', 'Mia does.', 'Yes, Mia can.'], why: 'Who can…? → 人名＋can.' },
      { key: 'r9', q: 'Can your brother cook?', cue: '❌ 不會，但會洗碗', kind: 'n', en: "No, he can't, but he can wash the dishes.", wrong: ["No, he can't, but he can washes the dishes.", "No, he doesn't, but he can wash the dishes.", "Yes, he can't, but he can wash the dishes."], why: "No 配 can't；can 後面接原形 wash" },
      { key: 'r10', q: 'Can I watch TV now?', cue: '🙅 先寫功課', kind: 'n', en: "No, you can't. Do your homework first.", wrong: ["No, I can't. Do your homework first.", "No, you can't. Does your homework first.", "Yes, you can't. Do your homework first."], why: '拒絕：No, you can\'t.；叫人做事用原形 Do' },
      { key: 'r11', q: 'Can we play in the park?', cue: '⭕ 可以', kind: 'y', en: 'Yes, you can.', wrong: ['Yes, you do.', 'Yes, you cans.', 'No, you can.'], why: 'Can we…? → Yes, you can.' },
      { key: 'r12', q: 'Can Ben speak English?', cue: '⭕ 會', kind: 'y', en: 'Yes, he can.', wrong: ['Yes, he cans.', 'Yes, he does.', 'Yes, I can.'], why: 'Ben 是男生 → he can' }
    ],
    dialog: {
      lines: [
        { en: 'Hi, Ms. Lee. Can I be in the school show?', zh: '李老師好，我可以參加學校的表演嗎？' },
        { en: 'Sure, Eric. What can you do?', zh: '當然可以，Eric。你會什麼？' },
        { en: 'I can play the guitar.', zh: '我會彈吉他。' },
        { en: 'Great! Can you sing, too?', zh: '太好了！你也會唱歌嗎？' },
        { en: "No, I can't. But my friend Jack can.", zh: '不，我不會。但是我的朋友 Jack 會。' },
        { en: 'Can he sing with you at the show?', zh: '他可以在表演時跟你一起唱嗎？' },
        { en: 'Yes, he can. We are a good team.', zh: '可以，他可以。我們是很棒的搭檔。' },
        { en: 'Good. Please write your names here.', zh: '很好。請在這裡寫下你們的名字。' },
        { en: 'OK. Can I use your pen?', zh: '好。我可以用您的筆嗎？' },
        { en: 'Sure. Here you are.', zh: '當然。拿去吧。' },
        { en: 'Thank you, Ms. Lee.', zh: '謝謝李老師。' },
        { en: "You're welcome. Have fun!", zh: '不客氣。玩得開心！' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問老師「我可以用您的筆嗎？」，你會說：', options: ['Can I use your pen?', 'Can I uses your pen?', 'Can you use my pen?', 'Can I to use your pen?'], answer: 'Can I use your pen?', why: '請求許可：Can I＋原形動詞？' },
        { id: 'c2', prompt: 'Can you play the piano?', sub: '你不會彈鋼琴，選出最適合的回答', options: ["No, I can't.", "No, I don't.", "Yes, I can't.", "No, you can't."], answer: "No, I can't.", why: "Can you…? 不會 → No, I can't." },
        { id: 'c3', prompt: '你想說「我會游泳」，你會說：', options: ['I can swim.', 'I can swims.', 'I cans swim.', 'I can to swim.'], answer: 'I can swim.', why: 'can＋原形動詞；can 不加 s' },
        { id: 'c4', prompt: 'What can your brother do?', sub: '選出最適合的回答', options: ['He can ride a horse.', 'Yes, he can.', 'He can rides a horse.', 'He is a horse.'], answer: 'He can ride a horse.', why: 'What 問句要說出會做什麼' }
      ]
    },
    read: [
      { n: 1, title: 'Our Class Show', body: ['Our class show is on Friday.', 'Everyone in my class __(1)__ do something.', 'Mia can __(2)__ the piano very well.', 'Ben and Eric can dance, but they __(3)__ sing.', 'What about me?', "I can't play the piano, and I can't dance.", 'But I can tell funny stories!', '__(4)__ I tell a story at the show?', 'My teacher is happy about my idea.', 'Now I am ready for the show!'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['can', 'cans', 'is', 'are'], a: 0, ev: 1, why: '後面是原形 do → can；can 不加 s' },
          { q: 'Which word goes in (2)?', opts: ['play', 'plays', 'playing', 'to play'], a: 0, ev: 2, why: 'can 後面接原形動詞 → play' },
          { q: 'Which word goes in (3)?', opts: ["can't", "aren't", "isn't", 'not can'], a: 0, ev: 3, why: '會跳舞「但是」不會唱歌 → can\'t' },
          { q: 'Which word goes in (4)?', opts: ['Can', 'Am', 'Are', 'Is'], a: 0, ev: 7, why: '請求許可：Can I＋原形動詞？' }
        ] },
      { n: 2, title: 'Join the Music Club!', body: ['Is music important to you?', 'Come and join the Music Club!', 'In our club, you can sing songs, play the guitar, and learn the drums.', 'Are you new to music?', 'That is OK!', 'Our teacher, Mr. Wu, can help you.', 'Club time is every Wednesday after school.', 'It is in the music room, next to the library.', 'Please come with a friend.', "Let's make music together!"],
        qs: [
          { q: 'What is this poster for?', opts: ['A music club.', 'A sports game.', 'A new library.', 'A school trip.'], a: 0, ev: 1, why: '第 2 句：來加入音樂社。' },
          { q: 'Where is the club?', opts: ['In the music room.', 'In the library.', 'In the classroom.', 'At the park.'], a: 0, ev: 7, why: '第 8 句：在音樂教室，圖書館旁邊。' },
          { q: 'Who can join the club?', opts: ['Students who are new to music, too.', 'Only teachers.', 'Only good singers.', 'Only boys.'], a: 0, ev: 3, why: '第 4、5 句：音樂新手也沒關係，所以新手也能參加。' },
          { q: 'What is NOT in the club?', opts: ['Playing basketball.', 'Singing songs.', 'Playing the guitar.', 'Learning the drums.'], a: 0, ev: 2, why: '第 3 句只說唱歌、彈吉他、學打鼓，沒有打籃球。' }
        ] },
      { n: 3, title: 'My Grandma Can Swim!', body: ['My grandma is seventy years old.', "She can't run fast, but she can swim very well.", 'She is in the pool every morning.', "I can't swim, so Grandma is my teacher this summer.", 'Can I swim like her one day?', '"Of course you can!" is her answer.', 'She can also cook, sing, and ride a bike.', "She can't use a computer, but that is OK.", 'I can help her with it.', 'We are a good team!'],
        qs: [
          { q: "How old is the writer's grandma?", opts: ['Seventy.', 'Seventeen.', 'Sixty.', 'Seven.'], a: 0, ev: 0, why: '第 1 句：奶奶七十歲（seventy）。' },
          { q: "What can't Grandma do?", opts: ['Use a computer.', 'Swim.', 'Cook.', 'Sing.'], a: 0, ev: 7, why: '第 8 句：奶奶不會用電腦。' },
          { q: "Why is Grandma the writer's teacher this summer?", opts: ["The writer can't swim.", "The writer can't cook.", 'Grandma is a teacher at school.', 'The writer is in a computer class.'], a: 0, ev: 3, why: '第 4 句：作者不會游泳，所以奶奶教他。' },
          { q: "What is \"it\" in \"I can help her with it\"?", opts: ['The computer.', 'The pool.', 'The bike.', 'The summer.'], a: 0, ev: 8, why: '前一句說奶奶不會用電腦，it 指電腦。' }
        ] }
    ],
    patterns: ['i-can', 'i-cant', 'can-i', 'can-you', 'can-he', 'what-can-you'], grammar: ['modal']
  });
})();
