/* 國一英文 textbook-g7-a1.js — EN2 單元包 七上 A：en-g7a-u0、en-g7a-u1、en-g7a-u2（2026-12-03 EN2）。
   規格：_deploy/kids-member/docs/G7_ENGLISH_SPEC.md §6、§8-1、§10-2、§12；格式：data/TEXTBOOK_G7_FORMAT.md。
   只呼叫 G7.gen.*／G7.rep.*＋人工資料；人工句全部原創、人名只用 gept/vocab/names.js；u0～u2 只用 be 動詞（不出一般動詞現在式、過去式、未來式）。
   聽力 listen 由 EN-L（textbook-g7-listen.js）另外掛。key 上線後不改。 */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  const BE = w => ({ fam: 'be', w, opts: /^[A-Z]/.test(w) ? [w].concat(['Am', 'Is', 'Are', 'Be'].filter(x => x !== w)).slice(0, 4) : [w].concat(['am', 'is', 'are', 'be'].filter(x => x !== w)).slice(0, 4) });

  // ======================= u0 Starter：Hello, Junior High! =======================
  (function () {
    const U = 'en-g7a-u0';
    G7.unit({
      id: U,
      gram: [
        { h: '大寫與標點', rules: ['句子第一個字母大寫：My name is Ben.', '「我」I 不管在哪裡都大寫', '人名、地名、國名第一個字母大寫：Amy、Taipei、Japan', '直述句句尾用句號（.），問句用問號（?）'],
          ex: [{ en: 'I am from Taiwan.', zh: '我來自台灣。' }, { en: 'My friend Leo is from Tainan.', zh: '我的朋友 Leo 來自台南。' }], tip: '寫完先看三個地方：句首、I、句尾。' },
        { h: '看字拼音：短母音與 magic e', rules: ['子音＋母音＋子音，母音念短音：cat、bed、big、hot、cup', '字尾加不發音的 e，前面的母音念字母本身的音：hop → hope、cut → cute', 'a 短音像「ㄝ」拉長（cat），長音念 A（make）', 'i 短音（big），長音念 I（kite）', 'o 短音（hot），長音念 O（home）', 'u 短音（cup），長音念 U（cute）'],
          ex: [{ en: 'The cat is cute.', zh: '那隻貓很可愛。' }], tip: '遇到新字先找母音，再看字尾有沒有 e。' },
        { h: '人稱代名詞：主格和所有格', rules: ['I → my（我的）', 'you → your（你的、你們的）', 'he → his（他的）', 'she → her（她的）', 'it → its（它的）', 'we → our（我們的）', 'they → their（他們的）'],
          ex: [{ en: 'She is my sister. Her name is Rose.', zh: '她是我姊姊。她的名字是 Rose。' }], tip: '主格當主詞（誰），所有格後面一定接名詞（誰的什麼）。' },
        { h: 'be 動詞配主詞', rules: ['I → am（I\'m）', 'you／we／they → are（you\'re、we\'re、they\'re）', 'he／she／it／一個人 → is（he\'s、she\'s、it\'s）'],
          ex: [{ en: 'I am twelve years old.', zh: '我 12 歲。' }, { en: 'We are classmates.', zh: '我們是同學。' }], tip: 'he\'s＝he is，跟 his（他的）不一樣。' },
        { h: '數字 0～100、問年紀', rules: ['13～19 字尾 -teen：thirteen、fifteen', '20～90 字尾 -ty：twenty、thirty、fifty', '21～99 用連字號：twenty-one、forty-five', '問年紀：How old are you? → I\'m twelve (years old).'],
          ex: [{ en: 'How old is your brother?', zh: '你哥哥幾歲？' }, { en: 'He is fifteen years old.', zh: '他 15 歲。' }], tip: 'thirteen 重音在後面、thirty 重音在前面，聽的時候特別注意。' }
      ],
      errs: [
        { wrong: 'i am Amy.', right: 'I am Amy.', why: '「我」I 永遠大寫' },
        { wrong: 'my name is Ben.', right: 'My name is Ben.', why: '句子第一個字母要大寫' },
        { wrong: 'This is he bag.', right: 'This is his bag.', why: '「他的」是 his，he 是「他」' },
        { wrong: 'He\'s bag is blue.', right: 'His bag is blue.', why: 'he\'s＝he is，「他的」是 his' },
        { wrong: 'I is twelve years old.', right: 'I am twelve years old.', why: 'I 配 am' },
        { wrong: 'I am twelve year old.', right: 'I am twelve years old.', why: '兩歲以上 years 要加 s' },
        { wrong: 'My brother is thirty.（他 13 歲）', right: 'My brother is thirteen.', why: '13＝thirteen（-teen），30＝thirty（-ty）' }
      ],
      sents: [
        ...G7.gen.beMatch({ unit: U, n: 12 }),
        ...G7.gen.number({ unit: U, n: 12 }),
        ...G7.gen.possessive({ unit: U, n: 8 }),
        // 人工：教室用語
        { key: 's1', g: 'cls', en: 'Good morning, class.', zh: '各位同學早安。', why: '早上見面說 Good morning', ask: ask('各位同學早安', 'Good morning, class.'),
          blanks: [{ fam: 'grt', w: 'morning', opts: ['morning', 'night', 'evening', 'afternoon'], cue: '早上', why: '早上見面說 Good morning' }] },
        { key: 's2', g: 'cls', en: 'Stand up, please.', zh: '請起立。', why: 'stand up＝站起來', blanks: [{ fam: 'cls', w: 'up', opts: ['up', 'down', 'on', 'in'], cue: '起立', why: 'stand up＝站起來' }] },
        { key: 's3', g: 'cls', en: 'Sit down, please.', zh: '請坐下。', why: 'sit down＝坐下', ask: ask('請坐下', 'Sit down, please.'), blanks: [{ fam: 'cls', w: 'down', opts: ['down', 'up', 'on', 'to'], cue: '坐下', why: 'sit down＝坐下' }] },
        { key: 's4', g: 'cls', en: 'Please open your books.', zh: '請打開你們的書。', why: 'your＝你們的，後面接名詞', blanks: [{ fam: 'pos', w: 'your', opts: ['your', 'you', "you're", 'yours'], why: 'your＝你們的，後面接名詞' }] },
        { key: 's5', g: 'cls', en: 'Close your books, please.', zh: '請把書闔上。', why: 'close＝關上、闔上', ask: ask('請把書闔上', 'Close your books, please.'), blanks: [{ fam: 'cls', w: 'Close', opts: ['Close', 'Open', 'Stand', 'Sit'], cue: '闔上', why: 'close＝闔上' }] },
        { key: 's6', g: 'cls', en: 'Please be quiet, everyone.', zh: '大家請安靜。', why: 'be quiet＝安靜', blanks: [{ fam: 'cls', w: 'quiet', opts: ['quiet', 'quietly', 'quite', 'quick'], cue: '安靜', why: 'be 後面接形容詞 quiet' }] },
        { key: 's7', g: 'cls', en: 'Sorry, I am late.', zh: '對不起，我遲到了。', why: 'I 配 am', ask: ask('對不起，我遲到了', 'Sorry, I am late.'), blanks: [BE('am')] },
        { key: 's8', g: 'cls', en: 'Excuse me, Ms. Lin.', zh: '不好意思，林老師。', why: '要問問題、借過先說 Excuse me', blanks: [{ fam: 'grt', w: 'Excuse', opts: ['Excuse', 'Sorry', 'Thank', 'Hello'], cue: '不好意思', why: 'Excuse me＝不好意思' }] },
        { key: 's9', g: 'cls', en: 'Thank you, Mr. Chen.', zh: '謝謝你，陳老師。', why: 'Thank you＝謝謝你', ask: ask('謝謝你，陳老師', 'Thank you, Mr. Chen.'), blanks: [{ fam: 'pr', w: 'you', opts: ['you', 'your', 'yours', "you're"], why: 'Thank you，you 是「你」' }] },
        { key: 's10', g: 'cls', en: 'See you tomorrow, Amy.', zh: '明天見，Amy。', why: 'See you tomorrow＝明天見', blanks: [{ fam: 'grt', w: 'tomorrow', opts: ['tomorrow', 'tomorrows', 'morning', 'noon'], cue: '明天', why: 'tomorrow＝明天' }] },
        // 人工：電話號碼（數字一個一個念，四個數字一組）
        { key: 's11', g: 'tel', en: "What's your phone number?", zh: '你的電話號碼是幾號？', why: '問電話號碼：What\'s your phone number?', ask: ask('你的電話號碼是幾號？', "What's your phone number?"),
          blanks: [{ fam: 'pos', w: 'your', opts: ['your', 'you', "you're", 'yours'], why: '「你的」電話號碼 → your' }] },
        { key: 's12', g: 'tel', en: 'My phone number is two-five-three-six, eight-one-four-seven.', zh: '我的電話號碼是 2536-8147。', why: '電話號碼一個數字一個數字念',
          alts: ['My phone number is two five three six, eight one four seven.', 'My phone number is two five three six eight one four seven.'], blanks: [{ fam: 'num', w: 'eight', opts: ['eight', 'eighty', 'eighteen', 'nine'], cue: '8', why: '8＝eight' }] },
        { key: 's13', g: 'tel', en: 'Her phone number is zero-nine-one-two, three-four-five, six-seven-eight.', zh: '她的電話號碼是 0912-345-678。', why: '「她的」＝her',
          alts: ['Her phone number is zero nine one two, three four five, six seven eight.', 'Her phone number is zero nine one two three four five six seven eight.'], blanks: [{ fam: 'pos', w: 'Her', opts: ['Her', 'She', "She's", 'He'], cue: '她的', why: '「她的」＝her' }] },
        { key: 's14', g: 'tel', en: 'His phone number is two-seven-zero-nine, three-one-six-five.', zh: '他的電話號碼是 2709-3165。', why: '0＝zero',
          alts: ['His phone number is two seven zero nine, three one six five.', 'His phone number is two seven zero nine three one six five.'], blanks: [{ fam: 'num', w: 'zero', opts: ['zero', 'ten', 'one', 'nine'], cue: '0', why: '0＝zero' }] },
        { key: 's15', g: 'tel', en: 'Our phone number is three-three-one-eight, five-five-two-zero.', zh: '我們的電話號碼是 3318-5520。', why: '「我們的」＝our',
          alts: ['Our phone number is three three one eight, five five two zero.', 'Our phone number is three three one eight five five two zero.'], blanks: [{ fam: 'pos', w: 'Our', opts: ['Our', 'We', 'Us', "We're"], cue: '我們的', why: '「我們的」＝our' }] },
        // 人工：自我介紹
        { key: 's16', g: 'me', en: 'Hi, my name is Mia.', zh: '嗨，我的名字是 Mia。', why: '「我的」＝my', ask: ask('嗨，我的名字是 Mia', 'Hi, my name is Mia.'), blanks: [{ fam: 'pos', w: 'my', opts: ['my', 'I', 'me', "I'm"], why: '「我的」名字 → my' }] },
        { key: 's17', g: 'me', en: "I'm from Taiwan.", zh: '我來自台灣。', why: 'be from＝來自', ask: ask('我來自台灣', "I'm from Taiwan."), blanks: [{ fam: 'pre', w: 'from', opts: ['from', 'for', 'of', 'to'], why: '「來自」＝be from' }] },
        { key: 's18', g: 'me', en: 'We are junior high students.', zh: '我們是國中生。', why: 'we 配 are', blanks: [BE('are')] },
        { key: 's19', g: 'me', en: 'This is my friend, Leo.', zh: '這是我的朋友 Leo。', why: '介紹別人：This is…', ask: ask('這是我的朋友 Leo', 'This is my friend, Leo.'), blanks: [{ fam: 'pos', w: 'my', opts: ['my', 'I', 'me', "I'm"], why: '「我的」朋友 → my' }] },
        { key: 's20', g: 'me', en: 'He is from Japan.', zh: '他來自日本。', why: 'he 配 is', blanks: [BE('is')] }
      ],
      replies: [
        { key: 'r1', q: 'How are you?', cue: '🙂 很好', en: "I'm fine, thank you.", wrong: ['I am Amy.', 'I am twelve years old.', 'Yes, I am.'], kind: 'w', why: 'How are you? 問你好不好 → I\'m fine, thank you.' },
        { key: 'r2', q: "What's your name?", cue: '📛 Ben', en: 'My name is Ben.', alts: ['I am Ben.', "I'm Ben."], wrong: ['I am fine.', 'I am from Taiwan.', 'Yes, it is.'], kind: 'w', why: '問名字 → My name is…' },
        { key: 'r3', q: 'How old are you?', cue: '🔢 12', en: "I'm twelve years old.", alts: ['I am twelve.', "I'm twelve."], wrong: ['I am fine.', "I'm twelve year old.", "I'm twenty years old."], kind: 'w', why: 'How old 問幾歲；兩歲以上 years 加 s' },
        { key: 'r4', q: 'How old is your brother?', cue: '🔢 15', en: 'He is fifteen years old.', alts: ['He is fifteen.'], wrong: ['He is fifty years old.', 'She is fifteen years old.', 'He are fifteen years old.'], kind: 'w', why: '15＝fifteen；哥哥 → he is' },
        { key: 'r5', q: 'How old is your grandmother?', cue: '🔢 78', en: 'She is seventy-eight years old.', alts: ['She is seventy-eight.'], wrong: ['She is seventeen years old.', 'He is seventy-eight years old.', 'She is eighty-seven years old.'], kind: 'w', why: '78＝seventy-eight；奶奶 → she is' },
        { key: 'r6', q: 'How old is your father?', cue: '🔢 45', en: 'He is forty-five years old.', alts: ['He is forty-five.'], wrong: ['He is fifty-four years old.', 'He is fourteen years old.', 'She is forty-five years old.'], kind: 'w', why: '45＝forty-five（four 變 forty 沒有 u）' },
        { key: 'r7', q: 'Where are you from?', cue: '🌏 台灣', en: "I'm from Taiwan.", wrong: ['I am fine.', 'I am Taiwan.', "I'm from Japan."], kind: 'w', why: '問從哪裡來 → I\'m from…' },
        { key: 'r8', q: 'Where is Kate from?', cue: '🌏 日本', en: 'She is from Japan.', wrong: ['He is from Japan.', 'She is from Japanese.', 'She are from Japan.'], kind: 'w', why: 'Kate 是女生 → She is from…；國名是 Japan' },
        { key: 'r9', q: 'Good morning, class.', cue: '👋 回老師（陳老師）', en: 'Good morning, Mr. Chen.', wrong: ['Good night, Mr. Chen.', 'I am fine.', 'Yes, I am.'], kind: 'w', why: '早上打招呼，回 Good morning' },
        { key: 'r10', q: 'Nice to meet you.', cue: '🤝 我也是', en: 'Nice to meet you, too.', wrong: ['Good night.', "I'm from Taiwan.", 'Yes, it is.'], kind: 'w', why: '對方說很高興認識你 → Nice to meet you, too.' },
        { key: 'r11', q: 'Thank you.', cue: '😊 不客氣', en: "You're welcome.", wrong: ['Thank you.', 'Yes, I am.', 'Nice to meet you.'], kind: 'w', why: '別人道謝 → You\'re welcome.' },
        { key: 'r12', q: 'Goodbye, Tom.', cue: '👋 明天見', en: 'Goodbye. See you tomorrow.', wrong: ['Hello. Nice to meet you.', 'I am fine.', 'Good morning.'], kind: 'w', why: '道別 → Goodbye. See you tomorrow.' },
        { key: 'r13', q: "What's your phone number?", cue: '☎️ 2357-1986', en: "It's two-three-five-seven, one-nine-eight-six.", alts: ["It's two three five seven, one nine eight six.", 'It is two three five seven one nine eight six.'],
          wrong: ["It's two-three-five-seven, one-nine-six-eight.", 'I am twelve years old.', 'My name is Lisa.'], kind: 'w', why: '電話號碼一個數字一個數字念' },
        { key: 'r14', q: 'How are you today?', cue: '😫 累', en: "I'm tired.", wrong: ["I'm Amy.", "I'm twelve.", 'Yes, I am tired.'], kind: 'w', why: 'How are you? 說自己現在怎麼樣' },
        { key: 'r15', q: 'How is your mother?', cue: '🙂 很好', en: 'She is fine, thank you.', wrong: ['He is fine, thank you.', 'She are fine, thank you.', 'She is my mother.'], kind: 'w', why: '媽媽 → she is；問好不好 → fine' },
        { key: 'r16', q: 'How old are they?', cue: '🔢 13', en: 'They are thirteen years old.', alts: ['They are thirteen.'], wrong: ['They are thirty years old.', 'They is thirteen years old.', 'He is thirteen years old.'], kind: 'w', why: 'they 配 are；13＝thirteen' },
        { key: 'r17', q: "What's his name?", cue: '📛 Leo', en: 'His name is Leo.', wrong: ['He name is Leo.', "He's name is Leo.", 'Her name is Leo.'], kind: 'w', why: '「他的」名字 → His name is…' },
        { key: 'r18', q: 'How old is your sister?', cue: '🔢 16', en: 'She is sixteen years old.', alts: ['She is sixteen.'], wrong: ['She is sixty years old.', 'He is sixteen years old.', 'She am sixteen years old.'], kind: 'w', why: '16＝sixteen；姊姊 → she is' }
      ],
      dialog: {
        lines: [
          { en: 'Good morning, class. I am Ms. Lin.', zh: '各位同學早安，我是林老師。' },
          { en: 'Good morning, Ms. Lin.', zh: '林老師早安。' },
          { en: "Hi, I'm Leo. What's your name?", zh: '嗨，我是 Leo。你叫什麼名字？' },
          { en: "My name is Nina. I'm twelve.", zh: '我叫 Nina，我 12 歲。' },
          { en: 'Nice to meet you, Nina.', zh: '很高興認識你，Nina。' },
          { en: 'Nice to meet you, too. Where are you from?', zh: '我也很高興認識你。你是哪裡人？' },
          { en: "I'm from Taichung. And you?", zh: '我來自台中。你呢？' },
          { en: "I'm from Tainan. We are classmates now.", zh: '我來自台南。我們現在是同學了。' }
        ],
        choose: [
          { id: 'c1', prompt: '早上老師進教室說 Good morning, class.，你會回：', options: ['Good morning, Ms. Lin.', 'Good night, Ms. Lin.', 'Goodbye, Ms. Lin.', 'Thank you, Ms. Lin.'], answer: 'Good morning, Ms. Lin.', why: '早上打招呼回 Good morning' },
          { id: 'c2', prompt: "What's your name?", sub: '選出最適合的回答', options: ['My name is Leo.', 'I am fine.', 'I am from Taiwan.', 'I am twelve years old.'], answer: 'My name is Leo.', why: '問名字 → My name is…' },
          { id: 'c3', prompt: '你想問新同學幾歲，你會說：', options: ['How old are you?', 'How are you?', 'What is your name?', 'Where are you from?'], answer: 'How old are you?', why: '問幾歲用 How old' }
        ]
      },
      read: [
        { n: 1, title: 'Hello, Everyone!', body: ['Hello, everyone!', '__(1)__ name is Kate Chen.', 'I __(2)__ thirteen years old.', 'I am from Hsinchu.', 'This is my brother, Max.', '__(3)__ is ten years old.', 'We __(4)__ good friends.', 'Max is short, but he is very funny.', 'My mother is a nurse, and my father is a cook.', 'They are forty years old.', 'Our dog is three years old.', 'It is cute and friendly.'],
          qs: [
            { q: 'Which word goes in (1)?', opts: ['My', 'I', 'Me', "I'm"], a: 0, ev: 1, why: '「我的」名字 → My name is…' },
            { q: 'Which word goes in (2)?', opts: ['am', 'is', 'are', 'be'], a: 0, ev: 2, why: 'I 配 am' },
            { q: 'Which word goes in (3)?', opts: ['He', 'His', 'Him', "He's"], a: 0, ev: 5, why: 'Max 是弟弟，當主詞用 He' },
            { q: 'Which word goes in (4)?', opts: ['are', 'am', 'is', 'be'], a: 0, ev: 6, why: 'we 配 are' }
          ] },
        { n: 2, title: 'A New Student', body: ['Hi, I am Ivy Huang.', 'I am a new student here.', 'I am twelve years old.', 'I am from Taitung.', 'My English teacher is Mr. Wang.', 'He is tall and very kind.', 'I am tall and thin.', 'My good friend is Nina.', 'She is from Taitung, too.', 'We are in the same class.', 'Our classroom is big and bright.', 'I am happy here.'],
          qs: [
            { q: 'How old is Ivy?', opts: ['Twelve.', 'Two.', 'Twenty.', 'Thirteen.'], a: 0, ev: 2, why: '第 3 句說她 12 歲。' },
            { q: 'Ivy is from ___.', opts: ['Taitung', 'Taipei', 'Tainan', 'Taichung'], a: 0, ev: 3, why: '第 4 句說她來自台東。' }
          ] },
        { n: 3, title: 'Our New Teacher', body: ['Good morning, everyone.', 'I am Mr. Lee, your new teacher.', 'I am thirty-five years old.', 'This is your classroom.', 'You are junior high students now.', 'Please open your books.', 'I am from Kaohsiung.', 'My phone number is two-seven-one-six, three-zero-nine-five.', 'English is fun, and you are all smart.', 'I am happy to meet you.', 'This year is a new start for you.'],
          qs: [
            { q: 'How old is Mr. Lee?', opts: ['Thirty-five.', 'Fifty-three.', 'Thirteen.', 'Fifteen.'], a: 0, ev: 2, why: '第 3 句：thirty-five＝35。' },
            { q: 'Mr. Lee is a ___.', opts: ['teacher', 'student', 'doctor', 'driver'], a: 0, ev: 1, why: '第 2 句說他是新老師。' }
          ] }
      ],
      patterns: ['my-name-is', 'how-old', 'where-from', 'this-is-my-friend'], grammar: ['be', 'pronoun']
    });
  })();

  // ======================= u1 Who's That?（be 動詞、Who／What、所有格 's）=======================
  (function () {
    const U = 'en-g7a-u1';
    G7.unit({
      id: U,
      gram: [
        { h: 'be 動詞跟著主詞走', rules: ['I → am', 'he／she／it／一個人 → is', 'you／we／they／兩個以上 → are'],
          ex: [{ en: 'My uncle is a doctor.', zh: '我叔叔是醫生。' }, { en: 'Amy and Ben are my classmates.', zh: 'Amy 和 Ben 是我的同學。' }], tip: '先找主詞是誰，再決定 am／is／are。' },
        { h: '否定句、問句、簡答', rules: ['否定：be 動詞後面加 not → She is not my sister.（is not＝isn\'t、are not＝aren\'t）', '問句：把 be 動詞搬到最前面 → Is he your brother?', '簡答：Yes, he is.／No, he isn\'t.（肯定簡答不縮寫）', '問 you 答 I、問 you and Ben 答 we'],
          ex: [{ en: 'Is she your cousin?', zh: '她是你的表姊嗎？' }, { en: "No, she isn't. She is my friend.", zh: '不是，她是我的朋友。' }] },
        { h: 'Who 問是誰、What 問做什麼的', rules: ['Who is he? → He is my brother.（回答是誰：家人、名字）', 'What is your father? → He is a doctor.（回答職業）', '職業前面要 a／an：a nurse、an engineer'],
          ex: [{ en: 'Who is that boy?', zh: '那個男孩是誰？' }, { en: 'What is your aunt?', zh: '你阿姨是做什麼的？' }], tip: '答案是名字或家人 → Who；答案是職業 → What。' },
        { h: '所有格 \'s（某人的）', rules: ['人名或名詞＋\'s＝誰的：Amy\'s bag、my sister\'s name', 'Amy\'s mother＝Amy 的媽媽（Amy\'s 後面接名詞）', 'Amy\'s 後面沒有名詞、接形容詞或 a…，就是 Amy is 的縮寫：Amy\'s tall.'],
          ex: [{ en: "Jenny's father is a dentist.", zh: 'Jenny 的爸爸是牙醫。' }], tip: '看 \'s 後面：接名詞＝「的」，不是名詞＝is。' },
        { h: '形容一個人', rules: ['外表：tall、short、thin、young、old、handsome、pretty、cute', '個性：kind、shy、friendly、funny、smart、honest、quiet、brave', 'be＋形容詞：He is tall.', 'a／an＋形容詞＋名詞：She is a kind nurse.／He is an honest boy.'],
          ex: [{ en: 'Mr. Wang is young and friendly.', zh: '王老師年輕又友善。' }] }
      ],
      errs: [
        { wrong: 'He are my brother.', right: 'He is my brother.', why: 'he 一個人配 is' },
        { wrong: 'Yes, he\'s.', right: 'Yes, he is.', why: '肯定簡答不縮寫' },
        { wrong: 'Is he your brother? Yes, he does.', right: 'Yes, he is.', why: 'Is 問就用 is 答' },
        { wrong: 'What is he? He is my brother.', right: 'Who is he? He is my brother.', why: '問「是誰」用 Who' },
        { wrong: 'This is Amy bag.', right: 'This is Amy\'s bag.', why: '「Amy 的」要加 \'s' },
        { wrong: 'My uncle is doctor.', right: 'My uncle is a doctor.', why: '一個人的職業前面要 a／an' }
      ],
      sents: [
        ...G7.gen.be({ unit: U, n: 30 }),
        ...G7.gen.who({ unit: U, n: 14 }),
        ...G7.gen.beMatch({ unit: U, n: 3 }),
        // 人工句（FORMAT.md 範例沿用 s1、s2）
        { key: 's1', g: 'who', en: 'Ben is my classmate.', zh: 'Ben 是我的同學。', why: 'Ben 一個人 → is', ask: { prompt: '說說看：Ben 是我的同學', hint: 'Ben is …' },
          blanks: [{ fam: 'be', w: 'is', opts: ['is', 'am', 'are', 'be'], why: 'Ben 一個人 → is' }] },
        { key: 's2', g: 'who', en: 'Is she your cousin?', zh: '她是你的表姊嗎？', why: 'she 的問句 → Is 放句首',
          blanks: [{ fam: 'be', w: 'Is', opts: ['Is', 'Am', 'Are', 'Do'], why: 'she 配 is，問句把 Is 搬到前面' }] },
        // 介紹家人（一張全家福）
        { key: 's3', g: 'fam', en: 'This is my family photo.', zh: '這是我的全家福照片。', why: '介紹東西：This is…', ask: ask('這是我的全家福照片', 'This is my family photo.'), blanks: [{ fam: 'pos', w: 'my', opts: ['my', 'I', 'me', "I'm"], why: '「我的」→ my' }] },
        { key: 's4', g: 'fam', en: 'The tall man is my father.', zh: '那個高高的男士是我爸爸。', why: 'the tall man 一個人 → is', blanks: [BE('is')] },
        { key: 's5', g: 'fam', en: 'He is a bus driver.', zh: '他是公車司機。', why: '職業前面要 a', ask: ask('他是公車司機', 'He is a bus driver.'), blanks: [{ fam: 'art', w: 'a', opts: ['a', 'an', 'two', 'many'], why: 'bus 第一個音是子音，用 a' }] },
        { key: 's6', g: 'fam', en: 'My mother is a kind nurse.', zh: '我媽媽是一位親切的護理師。', why: 'a＋形容詞＋名詞', blanks: [{ fam: 'art', w: 'a', opts: ['a', 'an', 'two', 'many'], why: 'kind 第一個音是子音，用 a' }] },
        { key: 's7', g: 'fam', en: "My sister's name is Rose.", zh: '我姊姊的名字是 Rose。', why: "sister's＝姊姊的", ask: ask('我姊姊的名字是 Rose', "My sister's name is Rose."),
          blanks: [{ fam: 'poss', w: "sister's", opts: ["sister's", 'sister', 'sisters', 'sister is'], why: '「姊姊的」名字 → sister\'s' }] },
        { key: 's8', g: 'fam', en: 'Rose is a junior high student.', zh: 'Rose 是國中生。', why: 'Rose 一個人 → is', blanks: [BE('is')] },
        { key: 's9', g: 'fam', en: 'She is shy, but she is very smart.', zh: '她很害羞，但是她很聰明。', why: 'she 配 is', blanks: [{ fam: 'adj', w: 'shy', opts: ['shy', 'smart', 'tall', 'funny'], cue: '害羞', why: 'shy＝害羞' }] },
        { key: 's10', g: 'fam', en: 'The old woman is my grandmother.', zh: '那位老太太是我奶奶。', why: 'the old woman 一個人 → is', ask: ask('那位老太太是我奶奶', 'The old woman is my grandmother.'), blanks: [BE('is')] },
        { key: 's11', g: 'fam', en: 'She is seventy years old and very healthy.', zh: '她 70 歲，而且很健康。', why: '70＝seventy', blanks: [{ fam: 'num', w: 'seventy', opts: ['seventy', 'seventeen', 'seven', 'sixty'], cue: '70', why: '70＝seventy' }] },
        { key: 's12', g: 'fam', en: 'My grandfather is a farmer in Yilan.', zh: '我爺爺是宜蘭的農夫。', why: 'my grandfather 一個人 → is', blanks: [BE('is')] },
        { key: 's13', g: 'who', en: 'Who is the girl in the photo?', zh: '照片裡的那個女孩是誰？', why: '問「是誰」用 Who', ask: ask('照片裡的那個女孩是誰？', 'Who is the girl in the photo?'),
          blanks: [{ fam: 'wh', w: 'Who', opts: ['Who', 'What', 'How', 'Where'], why: '問「是誰」用 Who' }] },
        { key: 's14', g: 'who', en: 'She is my cousin, Jenny.', zh: '她是我的表妹 Jenny。', why: '回答是誰：She is my…', blanks: [{ fam: 'pr', w: 'She', opts: ['She', 'Her', 'He', 'They'], why: '女孩當主詞 → She' }] },
        { key: 's15', g: 'who', en: "Jenny's father is a dentist.", zh: 'Jenny 的爸爸是牙醫。', why: "Jenny's＝Jenny 的", ask: ask('Jenny 的爸爸是牙醫', "Jenny's father is a dentist."),
          blanks: [{ fam: 'poss', w: "Jenny's", opts: ["Jenny's", 'Jenny', 'Jennys', 'Jenny is'], why: '「Jenny 的」爸爸 → Jenny\'s' }] },
        { key: 's16', g: 'who', en: 'Is Mr. Wang your new teacher?', zh: '王老師是你的新老師嗎？', why: 'Mr. Wang 一個人 → Is', blanks: [BE('Is')] },
        { key: 's17', g: 'who', en: 'Mr. Wang is young and friendly.', zh: '王老師年輕又友善。', why: '形容一個人：be＋形容詞', ask: ask('王老師年輕又友善', 'Mr. Wang is young and friendly.'),
          blanks: [{ fam: 'adj', w: 'friendly', opts: ['friendly', 'shy', 'old', 'quiet'], cue: '友善', why: 'friendly＝友善' }] },
        { key: 's18', g: 'who', en: 'Ms. Lin is our principal.', zh: '林女士是我們的校長。', why: '「我們的」→ our', blanks: [{ fam: 'pos', w: 'our', opts: ['our', 'we', 'us', "we're"], why: '「我們的」→ our' }] },
        { key: 's19', g: 'who', en: "Tom's brother is a famous singer.", zh: 'Tom 的哥哥是有名的歌手。', why: "Tom's＝Tom 的", blanks: [{ fam: 'poss', w: "Tom's", opts: ["Tom's", 'Tom', 'Toms', 'Tom is'], why: '「Tom 的」哥哥 → Tom\'s' }] },
        { key: 's20', g: 'who', en: 'Are you and Ben brothers?', zh: '你和 Ben 是兄弟嗎？', why: 'you and Ben 兩個人 → Are', ask: ask('你和 Ben 是兄弟嗎？', 'Are you and Ben brothers?'), blanks: [BE('Are')] },
        { key: 's21', g: 'who', en: "No, we aren't. We are good friends.", zh: '不是，我們是好朋友。', why: '問 you and Ben → 答 we', blanks: [{ fam: 'pr', w: 'we', opts: ['we', 'they', 'you', 'us'], why: '問「你和 Ben」→ 自己回答用 we' }] },
        { key: 's22', g: 'who', en: "What is Amy's mother?", zh: 'Amy 的媽媽是做什麼的？', why: '問職業用 What', ask: ask('Amy 的媽媽是做什麼的？', "What is Amy's mother?"),
          blanks: [{ fam: 'wh', w: 'What', opts: ['What', 'Who', 'How', 'Where'], why: '問「做什麼的（職業）」用 What' }] },
        { key: 's23', g: 'who', en: "Amy's mother is an artist.", zh: 'Amy 的媽媽是藝術家。', why: 'artist 第一個音是母音，用 an', blanks: [{ fam: 'art', w: 'an', opts: ['an', 'a', 'two', 'many'], why: 'artist 第一個音是母音，用 an' }] },
        { key: 's24', g: 'fam', en: 'That handsome boy is my brother, Andy.', zh: '那個帥氣的男孩是我弟弟 Andy。', why: 'that boy 一個人 → is', ask: ask('那個帥氣的男孩是我弟弟 Andy', 'That handsome boy is my brother, Andy.'), blanks: [BE('is')] },
        { key: 's25', g: 'fam', en: 'My little brother is not tall, but he is strong.', zh: '我弟弟不高，但是他很強壯。', why: 'my little brother 一個人 → is，否定加 not', blanks: [BE('is')] }
      ],
      replies: [
        ...G7.rep.be({ unit: U, n: 20 }),
        ...G7.rep.who({ unit: U, n: 8 }),
        { key: 'r1', q: 'Who is that girl?', cue: '👪 我表妹', en: 'She is my cousin.', wrong: ['He is my cousin.', 'She is a nurse.', 'Yes, she is.'], kind: 'w', why: 'Who 問「誰」→ 回答是誰（家人、名字）' },
        { key: 'r2', q: "Is Amy's father a doctor?", cue: '❌ 不是（是老師）', en: "No, he isn't. He is a teacher.", wrong: ["No, she isn't. She is a teacher.", "No, he doesn't. He is a teacher.", 'Yes, he is. He is a teacher.'], kind: 'n', why: 'Amy 的爸爸 → he；Is 問就用 is 答' },
        { key: 'r3', q: 'Are you a new student?', cue: '⭕ 是', en: 'Yes, I am.', wrong: ["Yes, I'm.", 'Yes, you are.', 'Yes, I do.'], kind: 'y', why: '問 you → 答 I am；肯定簡答不縮寫' },
        { key: 'r4', q: 'Are you and Tom classmates?', cue: '⭕ 是', en: 'Yes, we are.', wrong: ['Yes, they are.', 'Yes, you are.', "Yes, we're."], kind: 'y', why: '問「你和 Tom」→ 答 we' },
        { key: 'r5', q: 'Is your sister shy?', cue: '❌ 不是（很友善）', en: "No, she isn't. She is very friendly.", wrong: ['No, she not. She is very friendly.', "No, he isn't. He is very friendly.", 'Yes, she is. She is very friendly.'], kind: 'n', why: '否定簡答 No, she isn\'t.' },
        { key: 'r6', q: 'What is your mother?', cue: '💼 作家', en: 'She is a writer.', wrong: ['She is my mother.', 'She is fine.', 'She is an writer.'], kind: 'w', why: 'What is your…? 問職業；writer 用 a' },
        { key: 'r7', q: 'Who is Mr. Lin?', cue: '🏫 我們的校長', en: 'He is our principal.', wrong: ['She is our principal.', 'Yes, he is.', 'He is fine.'], kind: 'w', why: 'Who 問「誰」；Mr. 是男士 → he' },
        { key: 'r8', q: "Is Ben's brother tall?", cue: '⭕ 是', en: 'Yes, he is.', wrong: ["Yes, Ben's is.", "Yes, he's.", 'Yes, she is.'], kind: 'y', why: "Ben's brother → he；肯定簡答不縮寫" },
        { key: 'r9', q: 'Are Amy and Ben your cousins?', cue: '❌ 不是（是同學）', en: "No, they aren't. They are my classmates.", wrong: ['No, they not. They are my classmates.', "No, we aren't. We are my classmates.", 'Yes, they are. They are my classmates.'], kind: 'n', why: 'Amy and Ben → they；否定 aren\'t' }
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
      },
      read: [
        { n: 1, title: 'My Family Photo', body: ['This is my family photo.', 'The tall man __(1)__ my father.', '__(2)__ is a police officer.', 'The woman is my mother.', 'She is __(3)__ engineer.', 'The little girl is my sister, Zoe.', '__(4)__ cat is white and cute.', 'She is five years old.', 'And who am I?', 'I am Kevin, and I am twelve.', 'I am a junior high student.', 'We are a happy family.'],
          qs: [
            { q: 'Which word goes in (1)?', opts: ['is', 'am', 'are', 'be'], a: 0, ev: 1, why: 'the tall man 一個人 → is' },
            { q: 'Which word goes in (2)?', opts: ['He', 'His', 'Him', 'She'], a: 0, ev: 2, why: '爸爸當主詞 → He' },
            { q: 'Which word goes in (3)?', opts: ['an', 'a', 'two', 'many'], a: 0, ev: 4, why: 'engineer 第一個音是母音，用 an' },
            { q: 'Which word goes in (4)?', opts: ["Zoe's", 'Zoe', 'Zoes', 'Zoe is'], a: 0, ev: 6, why: '「Zoe 的」貓 → Zoe\'s' }
          ] },
        { n: 2, title: 'My New Class', body: ['Hi, I am Mia.', 'I am a junior high student now.', 'My new teacher is Ms. Chen.', 'She is young and very friendly.', 'She is our English teacher, too.', 'My classmate Leo is tall and funny.', "Leo's mother is a doctor.", 'Leo is not shy, but I am a little shy.', 'We are good friends now.', 'My new class is great!'],
          qs: [
            { q: 'Who is Ms. Chen?', opts: ["Mia's new teacher.", "Leo's mother.", "Mia's sister.", 'A doctor.'], a: 0, ev: 2, why: '第 3 句說 Ms. Chen 是 Mia 的新老師。' },
            { q: 'Ms. Chen is ___.', opts: ['young and friendly', 'old and quiet', 'tall and funny', 'shy and smart'], a: 0, ev: 3, why: '第 4 句說她年輕又友善。' },
            { q: "What is Leo's mother?", opts: ['A doctor.', 'A teacher.', 'A nurse.', 'A student.'], a: 0, ev: 6, why: '第 7 句說 Leo 的媽媽是醫生。' },
            { q: 'Is Mia shy?', opts: ['Yes, a little.', 'No, she is funny.', 'No, she is tall.', 'Yes, she is a doctor.'], a: 0, ev: 7, why: '最後一句說「我有一點害羞」。' }
          ] },
        { n: 3, title: 'Meet the Art Club', body: ['Welcome to the Art Club!', 'I am Henry, the club leader.', 'I am fifteen years old.', 'This is Grace.', 'She is a good artist, and she is very kind.', 'Our teacher is Mr. Ko.', 'Mr. Ko is not young, but he is very funny.', 'Are you a new student? This club is for you!', 'The club is fun, and it is free.'],
          qs: [
            { q: 'Who is Henry?', opts: ['The club leader.', "Grace's teacher.", 'A new student.', "Mr. Ko's son."], a: 0, ev: 1, why: '第 2 句說 Henry 是社長。' },
            { q: 'How old is Henry?', opts: ['Fifteen.', 'Fifty.', 'Five.', 'Thirteen.'], a: 0, ev: 2, why: '第 3 句：fifteen＝15。' },
            { q: 'Grace is ___.', opts: ['kind', 'old', 'shy', 'quiet'], a: 0, ev: 4, why: '第 5 句說她很親切。' },
            { q: 'Mr. Ko is ___.', opts: ['funny', 'young', 'a student', 'fifteen'], a: 0, ev: 6, why: '第 7 句說他不年輕，但很有趣。' }
          ] }
      ],
      patterns: ['who-is', 'this-is'], grammar: ['be', 'wh', 'g7b-possessive']
    });
  })();

  // ======================= u2 What Are These?（單複數、this／that／these／those、What is／are…?、a／an）=======================
  (function () {
    const U = 'en-g7a-u2';
    G7.unit({
      id: U,
      gram: [
        { h: '名詞變複數', rules: ['一般加 s：book → books、cat → cats', 's、x、ch、sh 結尾加 es：box → boxes、watch → watches、dish → dishes', '子音＋y 結尾，去 y 加 ies：baby → babies、dictionary → dictionaries', 'f／fe 結尾，改 ves：knife → knives、leaf → leaves', '一些 o 結尾加 es：tomato → tomatoes、potato → potatoes'],
          ex: [{ en: 'I have two boxes.', zh: '我有兩個箱子。' }], tip: '母音＋y（toy、key、monkey）直接加 s。' },
        { h: '不規則複數', rules: ['child → children、man → men、woman → women', 'tooth → teeth、foot → feet、mouse → mice、goose → geese', 'person → people', '單複數同形：sheep、fish、deer'],
          ex: [{ en: 'These are three little mice.', zh: '這些是三隻小老鼠。' }], tip: '這幾個要整個背起來，不能加 s。' },
        { h: 'this／that／these／those', rules: ['this＝這（近、一個）→ This is a pen.', 'that＝那（遠、一個）→ That is a bird.', 'these＝這些（近、很多個）→ These are pens.', 'those＝那些（遠、很多個）→ Those are birds.'],
          ex: [{ en: 'This is my bag, and those are my shoes.', zh: '這是我的書包，那些是我的鞋子。' }], tip: '先看近還是遠，再看一個還是很多個。' },
        { h: 'What is this?／What are these?', rules: ['What is this／that? → It is a／an….（It\'s）', 'What are these／those? → They are….（They\'re）', '回答不用 this／these 當主詞，改用 it／they'],
          ex: [{ en: 'What are those?', zh: '那些是什麼？' }, { en: 'They are zebras.', zh: '牠們是斑馬。' }] },
        { h: 'a 還是 an', rules: ['看後面那個字的第一個「音」，不是看字母', '母音開頭用 an：an apple、an egg、an eraser、an old watch', '子音開頭用 a：a book、a bird、a tall boy', '複數前面不加 a／an：They are cats.（不是 a cats）'],
          ex: [{ en: 'This is an old watch.', zh: '這是一支舊手錶。' }] }
      ],
      errs: [
        { wrong: 'These is my books.', right: 'These are my books.', why: 'these 配複數 are' },
        { wrong: 'I have two box.', right: 'I have two boxes.', why: '兩個以上要用複數，box → boxes' },
        { wrong: 'This is a apple.', right: 'This is an apple.', why: 'apple 第一個音是母音，用 an' },
        { wrong: 'They are a cats.', right: 'They are cats.', why: '複數前面不加 a' },
        { wrong: 'This is my two pens.', right: 'These are my two pens.', why: '兩枝筆是複數，用 these are' },
        { wrong: 'What are these? It is pencils.', right: 'They are pencils.', why: 'these 問 → They are…' }
      ],
      sents: [
        ...G7.gen.plural({ unit: U, n: 18 }),
        ...G7.gen.demo({ unit: U, n: 14 }),
        ...G7.gen.whatThis({ unit: U, n: 14 }),
        // 人工：動物園導覽
        { key: 's1', g: 'zoo', en: 'Welcome to the zoo, everyone.', zh: '歡迎大家來到動物園。', why: 'Welcome to…＝歡迎來到…', ask: ask('歡迎大家來到動物園', 'Welcome to the zoo, everyone.'),
          blanks: [{ fam: 'pre', w: 'to', opts: ['to', 'at', 'for', 'of'], why: 'Welcome to＋地方' }] },
        { key: 's2', g: 'zoo', en: 'These animals are from Africa.', zh: '這些動物來自非洲。', why: 'these＋複數名詞＋are', blanks: [{ fam: 'pl', w: 'animals', opts: ['animals', 'animal', 'animales', 'an animal'], why: 'these 後面接複數 animals' }] },
        { key: 's3', g: 'zoo', en: 'Those are zebras.', zh: '那些是斑馬。', why: '遠、很多個 → those', ask: ask('那些是斑馬', 'Those are zebras.'), blanks: [{ fam: 'dem', w: 'Those', opts: ['Those', 'That', 'This', 'It'], cue: '👉 遠、很多個', why: '遠、很多個 → Those' }] },
        { key: 's4', g: 'zoo', en: 'That is a baby elephant.', zh: '那是一頭小象。', why: 'baby 第一個音是子音，用 a', blanks: [{ fam: 'art', w: 'a', opts: ['a', 'an', 'two', 'many'], why: 'a／an 看後面那個字的第一個音：baby → a' }] },
        { key: 's5', g: 'zoo', en: 'It is three years old.', zh: '牠 3 歲。', why: 'it 配 is', blanks: [BE('is')] },
        { key: 's6', g: 'zoo', en: 'The two monkeys are very cute.', zh: '那兩隻猴子很可愛。', why: 'monkey 母音＋y，直接加 s', ask: ask('那兩隻猴子很可愛', 'The two monkeys are very cute.'),
          blanks: [{ fam: 'pl', w: 'monkeys', opts: ['monkeys', 'monkies', 'monkey', 'monkeyes'], why: '母音＋y 直接加 s：monkeys' }] },
        { key: 's7', g: 'zoo', en: 'These are not dogs. They are wolves.', zh: '這些不是狗，牠們是狼。', why: 'wolf → wolves（f 改 ves）', blanks: [{ fam: 'pl', w: 'wolves', opts: ['wolves', 'wolfs', 'wolf', 'wolfes'], why: 'f 結尾改 ves：wolf → wolves' }] },
        { key: 's8', g: 'zoo', en: 'Those birds are from Australia.', zh: '那些鳥來自澳洲。', why: 'those＋複數＋are', ask: ask('那些鳥來自澳洲', 'Those birds are from Australia.'), blanks: [BE('are')] },
        { key: 's9', g: 'zoo', en: 'This is a tiger, and that is a lion.', zh: '這是一隻老虎，那是一隻獅子。', why: 'this 近、that 遠', blanks: [{ fam: 'dem', w: 'that', opts: ['that', 'those', 'these', 'they'], cue: '👉 遠、一隻', why: '遠、一個 → that' }] },
        { key: 's10', g: 'zoo', en: 'The geese are in the water.', zh: '那些鵝在水裡。', why: 'goose → geese（不規則）', blanks: [{ fam: 'pl', w: 'geese', opts: ['geese', 'gooses', 'goose', 'geeses'], why: 'goose 的複數是 geese' }] },
        { key: 's11', g: 'zoo', en: 'Those men are farmers.', zh: '那些男士是農夫。', why: 'man → men（不規則）', ask: ask('那些男士是農夫', 'Those men are farmers.'), blanks: [{ fam: 'pl', w: 'men', opts: ['men', 'mans', 'man', 'mens'], why: 'man 的複數是 men' }] },
        { key: 's12', g: 'zoo', en: 'Those are two little mice.', zh: '那些是兩隻小老鼠。', why: 'mouse → mice（不規則）', blanks: [{ fam: 'pl', w: 'mice', opts: ['mice', 'mouses', 'mouse', 'mices'], why: 'mouse 的複數是 mice' }] },
        // 人工：教室裡的東西
        { key: 's13', g: 'thg', en: 'Is this your pencil box?', zh: '這是你的鉛筆盒嗎？', why: 'this 一個 → Is', ask: ask('這是你的鉛筆盒嗎？', 'Is this your pencil box?'), blanks: [BE('Is')] },
        { key: 's14', g: 'thg', en: 'Yes, it is. It is a gift from my aunt.', zh: '是的，它是我阿姨送的禮物。', why: 'this 問 → it 答', blanks: [{ fam: 'pr', w: 'it', opts: ['it', 'this', 'they', 'he'], why: 'Is this…? 回答用 it' }] },
        { key: 's15', g: 'thg', en: 'Are these your new shoes?', zh: '這些是你的新鞋子嗎？', why: 'these 很多個 → Are', ask: ask('這些是你的新鞋子嗎？', 'Are these your new shoes?'),
          blanks: [{ fam: 'dem', w: 'these', opts: ['these', 'this', 'that', 'it'], cue: '👉 近、很多個', why: '近、很多個 → these' }] },
        { key: 's16', g: 'thg', en: 'What is that in English?', zh: '那個的英文是什麼？', why: '問「是什麼」用 What', blanks: [{ fam: 'wh', w: 'What', opts: ['What', 'Who', 'How', 'Where'], why: '問「是什麼」用 What' }] },
        { key: 's17', g: 'thg', en: "Those are not my keys. They are Amy's.", zh: '那些不是我的鑰匙，是 Amy 的。', why: 'those 問 → they 答', ask: ask('那些不是我的鑰匙，是 Amy 的', "Those are not my keys. They are Amy's."),
          blanks: [{ fam: 'pl', w: 'keys', opts: ['keys', 'kies', 'key', 'keyes'], why: '母音＋y 直接加 s：keys' }] },
        { key: 's18', g: 'thg', en: 'These leaves are yellow and red.', zh: '這些葉子是黃色和紅色的。', why: 'leaf → leaves', blanks: [{ fam: 'pl', w: 'leaves', opts: ['leaves', 'leafs', 'leaf', 'leafes'], why: 'f 結尾改 ves：leaf → leaves' }] },
        { key: 's19', g: 'thg', en: 'My two front teeth are big.', zh: '我的兩顆門牙很大。', why: 'tooth → teeth', ask: ask('我的兩顆門牙很大', 'My two front teeth are big.'), blanks: [{ fam: 'pl', w: 'teeth', opts: ['teeth', 'tooths', 'tooth', 'teeths'], why: 'tooth 的複數是 teeth' }] },
        { key: 's20', g: 'thg', en: 'This is an old watch.', zh: '這是一支舊手錶。', why: 'old 第一個音是母音，用 an', blanks: [{ fam: 'art', w: 'an', opts: ['an', 'a', 'two', 'many'], why: 'a／an 看後面那個字的第一個音：old → an' }] },
        { key: 's21', g: 'thg', en: "These are my brother's comic books.", zh: '這些是我哥哥的漫畫書。', why: "brother's＝哥哥的", ask: ask('這些是我哥哥的漫畫書', "These are my brother's comic books."),
          blanks: [{ fam: 'poss', w: "brother's", opts: ["brother's", 'brother', 'brothers', 'brother is'], why: '「哥哥的」→ brother\'s' }] },
        { key: 's22', g: 'thg', en: 'The children are my students.', zh: '這些小孩是我的學生。', why: 'child → children', blanks: [{ fam: 'pl', w: 'children', opts: ['children', 'childs', 'child', 'childrens'], why: 'child 的複數是 children' }] },
        { key: 's23', g: 'thg', en: 'Those boxes are heavy.', zh: '那些箱子很重。', why: 'box → boxes', ask: ask('那些箱子很重', 'Those boxes are heavy.'), blanks: [{ fam: 'pl', w: 'boxes', opts: ['boxes', 'boxs', 'box', 'boxies'], why: 'x 結尾加 es：boxes' }] },
        { key: 's24', g: 'thg', en: 'Is that an egg or a ball?', zh: '那是一顆蛋還是一顆球？', why: 'egg 第一個音是母音，用 an', blanks: [{ fam: 'art', w: 'an', opts: ['an', 'a', 'two', 'many'], why: 'a／an 看後面那個字的第一個音：egg → an' }] }
      ],
      replies: [
        ...G7.rep.whatThis({ unit: U, n: 20 }),
        ...G7.rep.be({ unit: U, n: 6, pre: 'bz' }),
        { key: 'r1', q: 'Is this your bag?', cue: '⭕ 是', en: 'Yes, it is.', wrong: ['Yes, this is.', "Yes, it's.", 'Yes, I am.'], kind: 'y', why: 'Is this…? → 用 it 回答；肯定簡答不縮寫' },
        { key: 'r2', q: 'Are these your books?', cue: '❌ 不是', en: "No, they aren't.", wrong: ["No, these aren't.", "No, it isn't.", 'No, they not.'], kind: 'n', why: 'Are these…? → 用 they 回答' },
        { key: 'r3', q: 'Are those your cousins?', cue: '⭕ 是', en: 'Yes, they are.', wrong: ['Yes, those are.', "Yes, they're.", 'Yes, it is.'], kind: 'y', why: 'Are those…? → Yes, they are.' },
        { key: 'r4', q: 'What are these in English?', cue: '🍎🍎 蘋果', en: 'They are apples.', wrong: ['It is apples.', 'They are apple.', 'They are an apples.'], kind: 'w', why: 'these 問 → They are＋複數' },
        { key: 'r5', q: 'Is that an eraser?', cue: '❌ 不是（是尺）', en: "No, it isn't. It is a ruler.", wrong: ["No, it isn't. It is an ruler.", "No, that isn't. It is a ruler.", 'Yes, it is. It is a ruler.'], kind: 'n', why: 'Is that…? → it 回答；ruler 用 a' },
        { key: 'r6', q: 'Are those birds?', cue: '❌ 不是（是蝴蝶）', en: "No, they aren't. They are butterflies.", wrong: ["No, they aren't. They are butterflys.", "No, it isn't. It is butterflies.", 'Yes, they are. They are butterflies.'], kind: 'n', why: 'butterfly → butterflies（子音＋y 改 ies）' },
        { key: 'r7', q: 'Is this a cat or a dog?', cue: '🐱 貓', en: 'It is a cat.', wrong: ['Yes, it is.', 'It is a cats.', 'They are cats.'], kind: 'w', why: '問「A 還是 B」不能用 Yes／No 回答' },
        { key: 'r8', q: 'Are these sheep or goats?', cue: '🐑 綿羊', en: 'They are sheep.', wrong: ['They are sheeps.', 'Yes, they are.', 'It is a sheep.'], kind: 'w', why: 'sheep 單複數同形' }
      ],
      dialog: {
        lines: [
          { en: 'Dad, what are those?', zh: '爸，那些是什麼？' },
          { en: 'They are zebras.', zh: '牠們是斑馬。' },
          { en: 'Are they from Africa?', zh: '牠們來自非洲嗎？' },
          { en: 'Yes, they are.', zh: '是的。' },
          { en: 'What is that black and white animal?', zh: '那隻黑白相間的動物是什麼？' },
          { en: 'It is a panda.', zh: '是一隻貓熊。' },
          { en: 'It is so cute!', zh: '牠好可愛！' },
          { en: 'And those are baby monkeys.', zh: '還有，那些是小猴子。' },
          { en: 'They are very small.', zh: '牠們好小。' },
          { en: 'Is that a mouse, Dad?', zh: '爸，那是老鼠嗎？' },
          { en: "No, it isn't. It is a rabbit.", zh: '不是，那是兔子。' },
          { en: 'This zoo is great!', zh: '這個動物園好棒！' }
        ],
        choose: [
          { id: 'c1', prompt: '你指著遠處的幾隻動物，想問那些是什麼：', options: ['What are those?', 'What is this?', 'What are these?', 'What is that?'], answer: 'What are those?', why: '遠、很多個 → What are those?' },
          { id: 'c2', prompt: 'What is this?', sub: '選出最適合的回答（一顆蘋果）', options: ['It is an apple.', 'It is a apple.', 'They are apples.', 'This is apples.'], answer: 'It is an apple.', why: 'this 問 → It is…；apple 用 an' },
          { id: 'c3', prompt: 'Are those your cats?', sub: '選出最適合的回答（是你的）', options: ['Yes, they are.', 'Yes, those are.', 'Yes, it is.', "Yes, they're."], answer: 'Yes, they are.', why: 'those 問 → they 答；肯定簡答不縮寫' },
          { id: 'c4', prompt: '你手上拿著兩本書，要說「這些是我的書」：', options: ['These are my books.', 'This is my books.', 'These is my books.', 'These are my book.'], answer: 'These are my books.', why: '近、很多個 → These are＋複數' }
        ]
      },
      read: [
        { n: 1, title: 'My Desk', body: ['This is my desk.', '__(1)__ are my books.', 'They are my English __(2)__.', 'This is __(3)__ eraser.', 'That is my pencil box.', 'It is from my uncle.', "Those are not my __(4)__. They are my sister's.", 'My sister is ten years old.', 'Her dictionaries are big and heavy.', "Those pencils are my sister's, too.", 'My desk is small, but it is my favorite place.'],
          qs: [
            { q: 'Which word goes in (1)?', opts: ['These', 'This', 'That', 'It'], a: 0, ev: 1, why: '後面是 are my books（複數）→ These' },
            { q: 'Which word goes in (2)?', opts: ['books', 'book', 'bookes', 'a book'], a: 0, ev: 2, why: 'They are＋複數 → books' },
            { q: 'Which word goes in (3)?', opts: ['an', 'a', 'two', 'many'], a: 0, ev: 3, why: 'eraser 第一個音是母音，用 an' },
            { q: 'Which word goes in (4)?', opts: ['dictionaries', 'dictionary', 'dictionarys', 'a dictionary'], a: 0, ev: 6, why: 'those 接複數；子音＋y 改 ies' }
          ] },
        { n: 2, title: 'Welcome to Happy Farm', body: ['Welcome to Happy Farm!', 'This is a small farm in Yilan.', 'These animals are our family.', 'Those big animals are cows.', 'They are very friendly.', 'The white animals are sheep.', 'The sheep are four years old.', 'That little brown animal is not a dog. It is a baby goat.', 'The cows are black and white.', 'This farm is a great place for children.', 'Welcome, everyone!'],
          qs: [
            { q: 'The farm is in ___.', opts: ['Yilan', 'Taipei', 'Africa', 'a zoo'], a: 0, ev: 1, why: '第 2 句說農場在宜蘭。' },
            { q: 'What are the big animals?', opts: ['Cows.', 'Sheep.', 'Goats.', 'Dogs.'], a: 0, ev: 3, why: '第 4 句說大的動物是牛。' },
            { q: 'How old are the sheep?', opts: ['Four years old.', 'Fourteen years old.', 'Forty years old.', 'One year old.'], a: 0, ev: 6, why: '第 7 句說綿羊 4 歲。' },
            { q: 'What is the little brown animal?', opts: ['A baby goat.', 'A dog.', 'A cow.', 'A sheep.'], a: 0, ev: 7, why: '最後一句說牠不是狗，是小山羊。' }
          ] },
        { n: 3, title: 'Guess What It Is', body: ['It is long and thin.', 'It is yellow.', 'It is not a pen.', 'It is in my pencil box.', 'What is it?', 'It is a pencil!', 'These are small and white.', 'They are in my mouth.', 'They are my teeth!', 'This game is easy and fun.', 'Now it is your turn, friends!', 'What is in your bag?', 'Are they books or pens?'],
          qs: [
            { q: 'What is long, thin, and yellow?', opts: ['A pencil.', 'A pen.', 'A tooth.', 'A pencil box.'], a: 0, ev: 5, why: '第 6 句的答案是鉛筆。' },
            { q: 'Is it a pen?', opts: ["No, it isn't.", 'Yes, it is.', "No, they aren't.", 'Yes, they are.'], a: 0, ev: 2, why: '第 3 句說它不是筆。' },
            { q: 'What are small and white?', opts: ['Teeth.', 'Pencils.', 'Mice.', 'Eggs.'], a: 0, ev: 8, why: '最後一句說是牙齒。' },
            { q: '"Teeth" means more than one ___.', opts: ['tooth', 'foot', 'mouse', 'child'], a: 0, ev: 8, why: 'teeth 是 tooth 的複數。' }
          ] }
      ],
      patterns: ['what-is-this', 'what-are-these', 'is-this-your'], grammar: ['plural', 'article', 'g7a-this-that']
    });
  })();
})();
