/* 國二文法新主題 第 13～16 個（2026-12-04，內容全部原創）：g8b-indef、g8b-although（八下 u5）、g8b-tag、g8b-that（八下 u6）。
   格式同 data/grammar.js；接在 grammar.js 後面載入，push 進同一個 window.DATA_GRAMMAR。
   每主題 30 題：前 15 題混填空／改錯，後 15 題只放改錯。填空一律附 hint（打字版看不到選項時答案才唯一），其他也對的答案放 alts（不在 opts 裡）。
   正確句有逗號時自動補一份「沒逗號」的 alts（打字漏打逗號也收）；that 子句自動補「省略 that」的 alts。 */
(function () {
  'use strict';
  const noComma = s => s.replace(/,/g, '');
  const noThat = s => s.replace(/ that /, ' ');
  // 補 alts：各寫法再補沒逗號版（extra 可再加省略 that 之類的變形），去重、不收跟正解一樣的
  const more = (main, alts, extra) => {
    const out = [];
    [main].concat(alts || []).forEach(s => [s, noComma(s)].concat(extra ? [extra(s), noComma(extra(s))] : []).forEach(v => { if (v !== main && !out.includes(v)) out.push(v); }));
    return out;
  };
  const F = (wrong, right, why, alts, extra) => { const a = more(right, alts, extra); return a.length ? { type: 'fix', wrong, right, alts: a, why } : { type: 'fix', wrong, right, why }; };
  const T = (zh, en, alts, extra) => { const a = more(en, alts, extra); return a.length ? { zh, en, alts: a } : { zh, en }; };
  const N = (s, a, opts, hint, why, alts) => Object.assign({ type: 'fill', s, a }, alts ? { alts } : {}, { hint, opts, why });
  const FT = (wrong, right, why, alts) => F(wrong, right, why, alts, noThat);

  window.DATA_GRAMMAR.push(
    {
      id: 'g8b-indef', tb: ['en-g8b-u5'], title: '不定代名詞＋動詞單複數（each／every／most of）',
      rules: ['everyone、someone、nobody、everything、something、nothing 都算「一個」，動詞用單數：is、has、動詞加 s。',
        'each、every 後面接單數名詞，動詞也用單數：Every student has a desk.',
        'each of、one of 後面雖然是複數名詞，真正的主詞是 each、one，動詞還是用單數。',
        'all of、most of、some of、many of、both of＋複數名詞，動詞用複數；both 只能用在「兩個」。'],
      ex: [{ en: 'Everyone in my family likes noodles.', zh: '我家每個人都喜歡吃麵。' },
        { en: 'Each of the boys has a red cap.', zh: '那些男孩每個人都有一頂紅帽子。' },
        { en: 'Most of my friends walk to school.', zh: '我大部分的朋友走路上學。' }],
      q: [
        N('Everyone in the classroom ___ quiet now.', 'is', ['is', 'are', 'am', 'be'], 'be', 'everyone 算「一個」，配 is；now 是現在。'),
        N('Each of my classmates ___ a phone now.', 'has', ['have', 'has', 'having', 'to have'], 'have', 'each of＋複數名詞，主詞是 each（單數），have 要變 has。'),
        N('Most of my friends ___ soccer after school every day.', 'play', ['play', 'plays', 'playing', 'to play'], 'play', 'most of my friends 是很多人，動詞用複數 play。'),
        N('Nobody ___ the answer to this question.', 'knows', ['know', 'knows', 'knowing', 'to know'], 'know', 'nobody 算「一個」，know 加 s。', ['knew']),
        F('Everyone like the new teacher.', 'Everyone likes the new teacher.', 'everyone 是單數，like 要加 s。', ['Everyone liked the new teacher.']),
        N('Both of my parents ___ teachers.', 'are', ['is', 'are', 'am', 'be'], 'be', 'both of my parents 是兩個人，用 are。', ['were']),
        N('Every student ___ to wear a uniform on Mondays.', 'has', ['have', 'has', 'having', 'to have'], 'have', 'every＋單數名詞 student，動詞用單數 has。', ['had']),
        N('One of my cousins ___ in Japan now.', 'lives', ['live', 'lives', 'living', 'to live'], 'live', 'one of＋複數名詞，主詞是 one（一個人），live 加 s。'),
        F('Each of the boys have a bike.', 'Each of the boys has a bike.', 'each of the boys 的主詞是 each（每一個），用 has。', ['Each of the boys had a bike.']),
        N('Something ___ wrong with my computer.', 'is', ['is', 'are', 'am', 'be'], 'be', 'something 算「一個」，配 is。', ['was']),
        N('All of the cookies ___ gone now.', 'are', ['is', 'are', 'am', 'be'], 'be', 'all of the cookies 是很多片餅乾，用 are。'),
        N('___ of my two sisters like cats.', 'Both', ['Both', 'All', 'Each', 'Every'], '兩個都', '只有兩個姊妹，用 both；動詞 like 沒加 s，也表示主詞是複數。'),
        F('Most of the students is in the library.', 'Most of the students are in the library.', 'most of the students 是很多人，用 are。', ['Most of the students were in the library.']),
        N('___ student in our class has a desk.', 'Every', ['Every', 'All', 'Most', 'Both'], '每一個', 'student 是單數、has 是單數，前面只能用 every（或 each）。', ['Each']),
        N('Some of the children ___ playing in the park.', 'are', ['is', 'are', 'am', 'be'], 'be', 'some of the children 是幾個小孩，用 are。', ['were']),
        F('Every students has a seat.', 'Every student has a seat.', 'every 後面接單數名詞，students 要改成 student。'),
        F('Both of my brother play basketball.', 'Both of my brothers play basketball.', 'both of 後面要接複數名詞 brothers。'),
        F('Nobody are at home now.', 'Nobody is at home now.', 'nobody 算「一個」，用 is。'),
        F('One of my friends speak Japanese.', 'One of my friends speaks Japanese.', '主詞是 one（其中一個），speak 要加 s。'),
        F('Someone are knocking on the door.', 'Someone is knocking on the door.', 'someone 算「一個」，用 is。'),
        F('All of the books is on the shelf.', 'All of the books are on the shelf.', 'all of the books 是很多本書，用 are。', ['All of the books were on the shelf.']),
        F('Everything look new in this room.', 'Everything looks new in this room.', 'everything 算「一個」，look 要加 s。'),
        F('Each student have a desk.', 'Each student has a desk.', 'each＋單數名詞，動詞用單數 has。', ['Each student had a desk.']),
        F('Many of my classmates takes the bus.', 'Many of my classmates take the bus.', 'many of my classmates 是很多人，take 不加 s。', ['Many of my classmates took the bus.']),
        F('Both of the girls wants a dog.', 'Both of the girls want a dog.', 'both of the girls 是兩個人，want 不加 s。', ['Both of the girls wanted a dog.']),
        F('Every of the students has a pen.', 'Each of the students has a pen.', 'every 後面不能接 of；要說 each of the students，或 every student。', ['Every student has a pen.', 'Every one of the students has a pen.']),
        F('Nothing are in the box.', 'Nothing is in the box.', 'nothing 算「一個」，用 is。', ['Nothing was in the box.']),
        F("Some of my friends doesn't like math.", "Some of my friends don't like math.", "some of my friends 是幾個人，用 don't，不用 doesn't。", ["Some of my friends didn't like math."]),
        F('Each of us need a pencil.', 'Each of us needs a pencil.', '主詞是 each（每一個人），need 要加 s。', ['Each of us needed a pencil.']),
        F('Everybody have to clean the classroom.', 'Everybody has to clean the classroom.', 'everybody 算「一個」，have to 要變 has to。', ['Everybody had to clean the classroom.'])
      ],
      typed: [
        T('我們班每個人都帶午餐。', 'Everyone in our class brings lunch.', ['Everybody in our class brings lunch.', 'Everyone in my class brings lunch.', 'Everybody in my class brings lunch.', 'Every student in our class brings lunch.']),
        T('我大部分的朋友喜歡打籃球。', 'Most of my friends like to play basketball.', ['Most of my friends like playing basketball.', 'Most of my friends like basketball.'])
      ]
    },
    {
      id: 'g8b-although', tb: ['en-g8b-u5'], title: 'though／although 雖然',
      rules: ['although 和 though 都是「雖然」，後面要接一個完整的句子（主詞＋動詞）。',
        '放在句子開頭：Although＋句子, 另一個句子。中間要加逗號。',
        '放在句子中間：句子＋although＋句子，不用加逗號。',
        '中文說「雖然…但是…」，英文 although 和 but 只能選一個，不能一起用。because（因為）意思不一樣，別搞混。'],
      ex: [{ en: 'Although the shop was far away, we walked there.', zh: '雖然那家店很遠，我們還是走路過去。' },
        { en: 'I like this jacket though it is a little expensive.', zh: '雖然這件夾克有點貴，我還是喜歡它。' },
        { en: 'Though Mia is only ten, she can cook dinner for her family.', zh: '雖然 Mia 才十歲，她會煮晚餐給家人吃。' }],
      q: [
        N('___ it rained all day, we had fun at the museum.', 'Although', ['Although', 'Because', 'But', 'So'], '雖然', '下雨和玩得開心意思相反，用 Although（雖然）。But、So 不能放句首再接逗號。', ['Though']),
        N('___ my grandpa is eighty, he still rides his bike every day.', 'Although', ['Although', 'Because', 'So', 'And'], '雖然', '八十歲還在騎車，意思是「雖然…還是…」，用 Although。', ['Though']),
        N('___ Lisa was sick, she stayed home from school.', 'Because', ['Because', 'Although', 'But', 'So'], '因為', '生病所以待在家，是原因，用 Because（因為）。'),
        N('I still feel cold ___ I am wearing two sweaters.', 'although', ['although', 'because', 'so', 'or'], '雖然', '穿了兩件毛衣還是冷，意思相反，用 although。', ['though']),
        F('Although it was cold, but we went swimming.', 'Although it was cold, we went swimming.', 'although 和 but 不能一起用，把 but 拿掉。', ['It was cold, but we went swimming.', 'Though it was cold, we went swimming.']),
        N('We didn\'t go hiking ___ the weather was bad.', 'because', ['because', 'although', 'so', 'or'], '因為', '天氣不好是沒去爬山的原因，用 because。'),
        N('___ the math test was hard, Kevin got a high score.', 'Although', ['Although', 'Because', 'So', 'But'], '雖然', '考試難卻考高分，意思相反，用 Although。', ['Though']),
        N('Jack was tired, ___ he kept running.', 'but', ['but', 'because', 'so', 'or'], '但是', '前後意思相反、前面沒有 although，中間用 but。'),
        F('Though Ken was busy but he helped me.', 'Though Ken was busy, he helped me.', 'though 和 but 不能一起用；拿掉 but，句首的 though 子句後面加逗號。', ['Ken was busy, but he helped me.', 'Although Ken was busy, he helped me.']),
        N('The jacket was expensive, ___ Mom bought it for me.', 'but', ['but', 'because', 'or', 'if'], '但是', '很貴卻還是買了，意思相反，用 but。'),
        N('It was very hot, ___ we turned on the fan.', 'so', ['so', 'because', 'or', 'if'], '所以', '很熱，所以開電扇：結果用 so。'),
        N('My brother doesn\'t like vegetables ___ they are good for him.', 'although', ['although', 'because', 'so', 'or'], '雖然', '蔬菜對身體好卻不喜歡，意思相反，用 although。', ['though']),
        F('Although Sam was sick, but he came to school.', 'Although Sam was sick, he came to school.', 'although 和 but 只能留一個，把 but 拿掉。', ['Sam was sick, but he came to school.', 'Though Sam was sick, he came to school.']),
        N('___ the bus was crowded, we found two seats.', 'Although', ['Although', 'Because', 'So', 'But'], '雖然', '公車很擠卻找到位子，意思相反，用 Although。', ['Though']),
        N('___ he studied hard, Tim failed the test.', 'Although', ['Although', 'Because', 'So', 'If'], '雖然', '很用功卻沒考過，意思相反，用 Although。', ['Though']),
        F('We went out although it raining.', 'We went out although it was raining.', 'although 後面的句子少了動詞，補上 was：it was raining。', ['We went out though it was raining.']),
        F('Lily went to school although had a fever.', 'Lily went to school although she had a fever.', 'although 後面要有主詞＋動詞，補上 she。', ['Lily went to school though she had a fever.']),
        F('Mike likes the movie although is long.', 'Mike likes the movie although it is long.', 'although 後面要有主詞＋動詞，補上 it。', ['Mike likes the movie though it is long.']),
        F('He failed the test although studied very hard.', 'He failed the test although he studied very hard.', 'although 後面要有主詞＋動詞，補上 he。', ['He failed the test though he studied very hard.']),
        F('We played baseball although the rain.', 'We played baseball although it was raining.', 'although 後面要接句子，不能只接名詞 the rain。', ['We played baseball though it was raining.', 'We played baseball although it rained.', 'We played baseball though it rained.']),
        F('Ann is kind to everyone although she very busy.', 'Ann is kind to everyone although she is very busy.', 'although 後面的句子少了動詞，補上 is。', ['Ann is kind to everyone though she is very busy.']),
        F('We went hiking although it rains yesterday.', 'We went hiking although it rained yesterday.', 'yesterday 是過去的事，although 後面也要用過去式 rained。', ['We went hiking though it rained yesterday.', 'We went hiking although it was raining yesterday.', 'We went hiking though it was raining yesterday.']),
        F('Ben still wears shorts though it snowing.', 'Ben still wears shorts though it is snowing.', 'though 後面的句子少了 is：it is snowing。', ['Ben still wears shorts although it is snowing.']),
        F('We had a good time though the weather were bad.', 'We had a good time though the weather was bad.', 'the weather 是單數，用 was。', ['We had a good time although the weather was bad.']),
        F('Although Tina lost the game but she is happy.', 'Tina lost the game but she is happy.', 'although 和 but 不能一起用，把 although 拿掉（或拿掉 but、在中間加逗號）。', ['Although Tina lost the game, she is happy.', 'Though Tina lost the game, she is happy.']),
        F('My grandma walks fast although she old.', 'My grandma walks fast although she is old.', 'although 後面的句子少了動詞，補上 is。', ['My grandma walks fast though she is old.']),
        F('Although Leo had an umbrella but he got wet.', 'Leo had an umbrella but he got wet.', 'although 和 but 不能一起用，把 although 拿掉（或拿掉 but、在中間加逗號）。', ['Although Leo had an umbrella, he got wet.', 'Though Leo had an umbrella, he got wet.']),
        F('I like math though it hard sometimes.', 'I like math though it is hard sometimes.', 'though 後面的句子少了動詞，補上 is。', ['I like math although it is hard sometimes.']),
        F('The baby is sleeping although the TV are loud.', 'The baby is sleeping although the TV is loud.', 'the TV 是單數，用 is。', ['The baby is sleeping though the TV is loud.']),
        F('Dad went to work although he were sick.', 'Dad went to work although he was sick.', '主詞 he 是單數，用 was。', ['Dad went to work though he was sick.'])
      ],
      typed: [
        T('雖然外面在下雨，我們還是去了公園。', 'Although it was raining, we went to the park.', ['Though it was raining, we went to the park.', 'We went to the park although it was raining.', 'We went to the park though it was raining.', 'Although it rained, we went to the park.', 'Though it rained, we went to the park.']),
        T('雖然這本書很厚，我一天就看完了。', 'Although the book was thick, I finished it in one day.', ['Though the book was thick, I finished it in one day.', 'I finished the book in one day although it was thick.', 'I finished the book in one day though it was thick.', 'Although the book was thick, I read it in one day.', 'Though the book was thick, I read it in one day.'])
      ]
    },
    {
      id: 'g8b-tag', tb: ['en-g8b-u6'], title: '附加問句（…, isn\'t it?）',
      rules: ['附加問句就是在句子後面加一個「…，對吧？」：前面肯定，後面用否定；前面否定，後面用肯定。',
        '前面用什麼，後面就用同一個（is、are、was、can、will、should）；一般動詞要換成 do、does、did。',
        '後面的主詞一定用代名詞：Tom → he、Amy → she、your parents → they、this／that → it；There is 的句子後面還是用 there。',
        '後面的否定要用縮寫（isn\'t、don\'t、can\'t）。回答照事實：是就說 Yes＋肯定，不是就說 No＋否定。'],
      ex: [{ en: 'It is a beautiful day, isn\'t it?', zh: '今天天氣真好，對吧？' },
        { en: 'You didn\'t see my keys, did you?', zh: '你沒有看到我的鑰匙，對吧？' },
        { en: 'Your sister can play the piano, can\'t she?', zh: '你姊姊會彈鋼琴，對吧？' }],
      q: [
        N('Your brother is a nurse, ___?', 'isn\'t he', ['isn\'t he', 'is he', 'doesn\'t he', 'isn\'t your brother'], '…，對吧？', '前面是肯定的 is，後面用否定 isn\'t；主詞 your brother 換成 he。'),
        N('Amy doesn\'t eat meat, ___?', 'does she', ['does she', 'doesn\'t she', 'is she', 'does Amy'], '…，對吧？', '前面否定 doesn\'t，後面用肯定 does；Amy 換成 she。'),
        N('You can ride a bike, ___?', 'can\'t you', ['can\'t you', 'can you', 'don\'t you', 'aren\'t you'], '…，對吧？', '前面用 can（肯定），後面用 can\'t。'),
        N('They went to the zoo yesterday, ___?', 'didn\'t they', ['didn\'t they', 'don\'t they', 'did they', 'weren\'t they'], '…，對吧？', 'went 是一般動詞的過去式，後面用 did 的否定 didn\'t。'),
        F('Ben is your cousin, is he?', 'Ben is your cousin, isn\'t he?', '前面肯定（is），後面要用否定 isn\'t。'),
        N('This is your pencil case, ___?', 'isn\'t it', ['isn\'t it', 'isn\'t this', 'is it', 'doesn\'t it'], '…，對吧？', 'this 在附加問句裡要換成 it；前面肯定，後面用 isn\'t。'),
        N('Mr. Lee will come to the party, ___?', 'won\'t he', ['won\'t he', 'will he', 'doesn\'t he', 'isn\'t he'], '…，對吧？', '前面用 will（肯定），後面用 will not 的縮寫 won\'t。'),
        N('There are many people in the park, ___?', 'aren\'t there', ['aren\'t there', 'aren\'t they', 'are there', 'isn\'t it'], '…，對吧？', 'There are 的句子，附加問句還是用 there：aren\'t there。'),
        N('Your parents like Korean food, ___?', 'don\'t they', ['don\'t they', 'doesn\'t they', 'do they', 'aren\'t they'], '…，對吧？', 'like 是一般動詞、主詞是複數，後面用 don\'t they。'),
        F('Your mom can drive, can\'t your mom?', 'Your mom can drive, can\'t she?', '附加問句的主詞要換成代名詞，your mom → she。'),
        N('Peter wasn\'t at school today, ___?', 'was he', ['was he', 'wasn\'t he', 'did he', 'is he'], '…，對吧？', '前面否定 wasn\'t，後面用肯定 was。'),
        N('Kelly plays the violin well, ___?', 'doesn\'t she', ['doesn\'t she', 'don\'t she', 'isn\'t she', 'does she'], '…，對吧？', 'plays 是第三人稱單數的一般動詞，後面用 doesn\'t she。'),
        N('We shouldn\'t be late, ___?', 'should we', ['should we', 'shouldn\'t we', 'do we', 'are we'], '…，對吧？', '前面否定 shouldn\'t，後面用肯定 should。'),
        N('You and Tina were in the same class last year, ___?', 'weren\'t you', ['weren\'t you', 'wasn\'t you', 'were you', 'didn\'t you'], '…，對吧？', 'You and Tina 換成 you（你們），前面 were 肯定，後面用 weren\'t。'),
        N('Tom can\'t swim, can he? ___, he can\'t. He is afraid of water.', 'No', ['No', 'Yes', 'Not', 'Don\'t'], '照事實回答', 'Tom 真的不會游泳，回答用 No, he can\'t.（照事實，不會就說 No）。'),
        F('You like cats, aren\'t you?', 'You like cats, don\'t you?', 'like 是一般動詞，附加問句用 don\'t，不用 aren\'t。'),
        F('It isn\'t cold today, isn\'t it?', 'It isn\'t cold today, is it?', '前面否定（isn\'t），後面要用肯定 is。'),
        F('Lucy went to Tainan last week, doesn\'t she?', 'Lucy went to Tainan last week, didn\'t she?', 'went 是過去式，附加問句用 didn\'t。'),
        F('Your dog doesn\'t bite, doesn\'t it?', 'Your dog doesn\'t bite, does it?', '前面否定（doesn\'t），後面用肯定 does。'),
        F('They will win the game, will they?', 'They will win the game, won\'t they?', '前面肯定（will），後面用否定 won\'t。'),
        F('That was a good movie, wasn\'t that?', 'That was a good movie, wasn\'t it?', 'that 在附加問句裡要換成 it。'),
        F('There is a bookstore near here, isn\'t it?', 'There is a bookstore near here, isn\'t there?', 'There is 的句子，附加問句用 isn\'t there。'),
        F('You aren\'t busy, aren\'t you?', 'You aren\'t busy, are you?', '前面否定（aren\'t），後面用肯定 are。'),
        F('Jack and Ted play basketball, doesn\'t he?', 'Jack and Ted play basketball, don\'t they?', 'Jack and Ted 是兩個人，換成 they，用 don\'t they。'),
        F('Mary can\'t speak Japanese, can she? Yes, she can\'t. She never learned it.', 'Mary can\'t speak Japanese, can she? No, she can\'t. She never learned it.', '照事實回答：Mary 真的不會說，就說 No, she can\'t.；Yes 後面要接肯定 she can。'),
        F('Your sister studies hard, don\'t she?', 'Your sister studies hard, doesn\'t she?', 'your sister 是第三人稱單數，用 doesn\'t she。'),
        F('We were late again, wasn\'t we?', 'We were late again, weren\'t we?', '主詞 we 配 were，附加問句用 weren\'t we。'),
        F('The kids didn\'t break the window, didn\'t they?', 'The kids didn\'t break the window, did they?', '前面否定（didn\'t），後面用肯定 did。'),
        F('Kevin will be twelve next week, isn\'t he?', 'Kevin will be twelve next week, won\'t he?', '前面用 will，附加問句也要用 will 的否定 won\'t。'),
        F('This bag is yours, isn\'t this?', 'This bag is yours, isn\'t it?', 'this bag 在附加問句裡要換成 it。')
      ],
      typed: [
        T('你會游泳，對吧？', 'You can swim, can\'t you?'),
        T('你昨天沒去上學，對吧？', 'You didn\'t go to school yesterday, did you?')
      ]
    },
    {
      id: 'g8b-that', tb: ['en-g8b-u6'], title: 'that 名詞子句（I think that…）',
      rules: ['I think、believe、know、hope、guess 後面可以接「that＋完整的句子」，說出自己的看法或心裡想的事。',
        'that 後面一定要有主詞＋動詞；這個 that 可以省略：I think (that) he is right.',
        '「我不覺得…」英文說 I don\'t think…，把 not 放在前面：I don\'t think it is easy.',
        'hope 常接還沒發生的事（will）；前面用過去式（thought、knew），後面的句子通常也用過去式。'],
      ex: [{ en: 'I think that our team will win.', zh: '我認為我們隊會贏。' },
        { en: 'Mom knows that I like strawberries.', zh: '媽媽知道我喜歡草莓。' },
        { en: 'I don\'t think it will rain tomorrow.', zh: '我不認為明天會下雨。' }],
      q: [
        N('I think ___ Ms. Wang is a good teacher.', 'that', ['that', 'what', 'because', 'if'], '請填一個字，連接兩個句子', 'I think 後面接一個完整的句子，中間用 that 連接。'),
        N('I hope that you ___ a good time at camp next week.', 'will have', ['will have', 'had', 'having', 'to have'], 'have', 'next week 是還沒發生的事，hope 後面常用 will＋原形。', ['have']),
        N('I hope ___ Jenny will like her new school.', 'that', ['that', 'what', 'because', 'and'], '請填一個字，連接兩個句子', 'hope 後面接完整的句子 Jenny will like…，用 that 連接。'),
        N('I ___ think he is telling the truth.', 'don\'t', ['don\'t', 'am not', 'not', 'doesn\'t'], '不', '「我不覺得…」英文說 I don\'t think…，主詞 I 配 don\'t。'),
        F('I think that is she right.', 'I think that she is right.', 'that 後面要用一般句子的順序：主詞 she＋動詞 is。'),
        N('We all know that the earth ___ around the sun.', 'goes', ['goes', 'went', 'going', 'go'], 'go', '地球繞太陽是一直不變的事實，用現在式；the earth 是單數，go → goes。'),
        N('I believe that you ___ do it.', 'can', ['can', 'are', 'do', 'to'], '能夠', 'that 後面是完整的句子 you can do it，can 後面接原形 do。', ['could']),
        N('I\'m sure ___ the store is open today.', 'that', ['that', 'what', 'but', 'so'], '請填一個字，連接兩個句子', 'be sure 後面也可以接「that＋句子」。'),
        FT('I hope that you will feeling better soon.', 'I hope that you will feel better soon.', 'will 後面接原形動詞 feel。', ['I hope that you feel better soon.']),
        N('I thought that the movie ___ boring, but it was great.', 'was', ['was', 'is', 'were', 'be'], 'be', '前面用過去式 thought，後面的句子也用過去式；the movie 是單數，用 was。'),
        N('I hope it ___ sunny tomorrow.', 'will be', ['will be', 'was', 'is being', 'be'], 'be', 'tomorrow 還沒到，hope 後面用 will be。', ['is']),
        N('Do you think that Ben ___ the race next Sunday?', 'will win', ['will win', 'won', 'winning', 'to win'], 'win', 'next Sunday 還沒到，用 will win。'),
        FT('Do you think that Sam is likes pizza?', 'Do you think that Sam likes pizza?', 'like 是一般動詞，前面不能再加 is；Sam 是單數，用 likes。'),
        N('I guess ___ you are worried about the test.', 'that', ['that', 'what', 'it', 'this'], '請填一個字，連接兩個句子', 'guess 後面接完整的句子 you are worried…，用 that 連接。'),
        N('Tina doesn\'t think math ___ hard.', 'is', ['is', 'are', 'be', 'being'], 'be', 'math 是單數，that 子句用 is；think 後面的句子要有自己的動詞。'),
        FT('I believe that he tell the truth.', 'I believe that he tells the truth.', 'he 是第三人稱單數，tell 要加 s。', ['I believe that he told the truth.']),
        FT('We know that the moon go around the earth.', 'We know that the moon goes around the earth.', '月亮繞地球是事實，用現在式；the moon 是單數，go → goes。'),
        FT('I think that he very smart.', 'I think that he is very smart.', 'that 後面的句子少了動詞，補上 is。'),
        FT('Mom hopes that I will to get good grades.', 'Mom hopes that I will get good grades.', 'will 後面直接接原形 get，不加 to。', ['Mom hopes that I get good grades.']),
        FT('I know that you was at the park yesterday.', 'I know that you were at the park yesterday.', 'you 的過去式配 were。'),
        F('I am not think he is right.', 'I don\'t think he is right.', 'think 是一般動詞，否定要用 don\'t think，不是 am not think。', ['I don\'t think that he is right.']),
        FT('Do you think it rains tomorrow?', 'Do you think it will rain tomorrow?', 'tomorrow 還沒到，要用 will rain。', ['Do you think that it will rain tomorrow?']),
        FT('I thought that the test is easy but it was hard.', 'I thought that the test was easy but it was hard.', '前面用過去式 thought，後面也用過去式 was。'),
        FT('Ken doesn\'t thinks that the game is fun.', 'Ken doesn\'t think that the game is fun.', 'doesn\'t 後面接原形 think，不加 s。'),
        FT('I hope that it will is sunny this weekend.', 'I hope that it will be sunny this weekend.', 'will 後面接原形 be。', ['I hope that it is sunny this weekend.']),
        FT('She knows that I am like music.', 'She knows that I like music.', 'like 是一般動詞，前面不能再加 am。'),
        F('I think what Tom is a good friend.', 'I think that Tom is a good friend.', '連接 I think 和後面的句子要用 that（也可以省略），不用 what。', ['I think Tom is a good friend.']),
        FT('Are you sure that the bus come at seven?', 'Are you sure that the bus comes at seven?', 'the bus 是單數，come 要加 s。', ['Are you sure that the bus will come at seven?']),
        FT('I guess that Amy are at home now.', 'I guess that Amy is at home now.', 'Amy 是一個人，用 is。'),
        FT('Everyone knows that he play the guitar well.', 'Everyone knows that he plays the guitar well.', 'he 是第三人稱單數，play 要加 s。')
      ],
      typed: [
        T('我認為英文很有趣。', 'I think that English is interesting.', ['I think English is interesting.', 'I think that English is fun.', 'I think English is fun.']),
        T('我希望明天不會下雨。', 'I hope that it won\'t rain tomorrow.', ['I hope it won\'t rain tomorrow.', 'I hope that it doesn\'t rain tomorrow.', 'I hope it doesn\'t rain tomorrow.'])
      ]
    }
  );
})();
