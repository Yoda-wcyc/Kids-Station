/* 國一英文 textbook-g7-b2.js — EN6 單元包 七下 B（2026-12-03）：en-g7b-u4 When Is Your Birthday?（月份、序數、日期、When、at／on／in；第 3 輪 2026-12-03 補 Whose＋所有格代名詞 mine／yours／his／hers／ours／theirs）、en-g7b-u5 How Much? How Many?（可數不可數、How many／much、some／any、量詞、Which）。
   規格 G7_ENGLISH_SPEC §6-3、§10-2、§12；格式 data/TEXTBOOK_G7_FORMAT.md。只呼叫 G7.gen／G7.rep＋人工句；全部原創，人名取自 gept/vocab/names.js；七下 u6 以前不出過去式、全冊不出未來式。
   人工句 key：句子 s／a、回答 r、對話選擇 c（上線後不改）；同一句的空格 fam 不能重複（engine 題號＝fam＋句子 key）。聽力 pic／talk 由 EN-L 另檔用 G7.listen 掛。 */
(function () {
  'use strict';
  const G = typeof G7 !== 'undefined' ? G7 : window.G7;
  // 人工句小工具：k key、g 組、en、zh、why、bl 空格（[fam, w, opts, cue?]）、ask 造句提示
  const S = (key, g, en, zh, why, bl, ask, alts) => {
    const s = { key, g, en, zh, why, blanks: bl.map(([fam, w, opts, cue]) => { const b = { fam, w, opts }; if (cue) b.cue = cue; return b; }) };
    if (ask) s.ask = { prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: ask };
    if (alts) s.alts = alts;
    return s;
  };
  const R = (key, card, q, cue, en, wrong, kind, why) => ({ key, card, q, cue, en, wrong, kind, why });
  const TP = w => [w].concat(['at', 'on', 'in', 'to'].filter(x => x !== w));

  // ===================== 七下 Unit 4 When Is Your Birthday? =====================
  const U4 = 'en-g7b-u4';
  G.unit({
    id: U4,
    gram: [
      { h: '序數：第一、第二、第三…', rules: ['1st first、2nd second、3rd third（這三個要背）', '其他大多加 th：fourth、sixth、seventh、tenth', '要改拼法的：five → fifth、nine → ninth、twelve → twelfth、eight → eighth（只加 h）', '-ty 結尾：y 改 ie 再加 th → twenty → twentieth、thirty → thirtieth', '21 以上只改最後一個字：twenty-first、thirty-first'],
        ex: [{ en: 'The music room is on the third floor.', zh: '音樂教室在三樓。' }, { en: 'December is the twelfth month of the year.', zh: '十二月是一年的第十二個月。' }],
        tip: '樓層、名次、日期都用序數；數東西才用 one、two、three。' },
      { h: '月份、日期、問什麼時候', rules: ['月份第一個字母一定大寫：January、May、October', '日期念「月份＋序數」：May 5 念 May fifth', '問日期：What\'s the date today? → It\'s May fifth.', '問星期：What day is it today? → It\'s Friday.', '問什麼時候：When is your birthday? → It\'s on May fifth.／It\'s in May.'],
        ex: [{ en: 'When is your birthday?', zh: '你的生日是什麼時候？' }, { en: 'It\'s on April fourth.', zh: '是 4 月 4 日。' }],
        tip: '問「幾月幾日」用 What\'s the date；問「星期幾」用 What day。' },
      { h: '時間介系詞 at／on／in', rules: ['at＋時刻：at seven o\'clock、at noon、at night', 'on＋星期、日期：on Monday、on May fifth、on Sunday morning（星期幾的早上也用 on）', 'in＋月份、季節、年、早上下午晚上：in May、in summer、in the morning', 'today、every day、this year 前面不加 at／on／in'],
        ex: [{ en: 'The party is at two o\'clock on Saturday.', zh: '派對在星期六兩點。' }, { en: 'Summer vacation starts in July.', zh: '暑假七月開始。' }],
        tip: '範圍越大用 in（月、季），一天用 on，一個時間點用 at。' },
      { h: 'Whose 問「誰的」＋所有格代名詞', rules: ['Whose＋名詞＋is／are …? 問「這是誰的」：Whose bag is this?／Whose shoes are these?', '回答可以用人名＋\'s：It\'s Amy\'s.／They\'re Ben\'s.', '所有格代名詞＝所有格＋東西：mine＝my bag、yours＝your bag', 'my → mine、your → yours、his → his、her → hers、our → ours、their → theirs', '所有格代名詞後面不接名詞，也不加 \'s'],
        ex: [{ en: 'Whose umbrella is this?', zh: '這是誰的雨傘？' }, { en: 'It\'s mine. Yours is in your bag.', zh: '是我的。你的在你書包裡。' }],
        tip: 'Whose（誰的）跟 Who\'s（＝Who is，誰是）念起來一樣，寫的時候要分清楚。' }
    ],
    errs: [
      { wrong: 'I have English class in Monday.', right: 'I have English class on Monday.', why: '星期幾用 on' },
      { wrong: 'My birthday is on May.', right: 'My birthday is in May.', why: '只有月份（沒有日期）用 in' },
      { wrong: 'Today is May fiveth.', right: 'Today is May fifth.', why: 'five 的序數是 fifth' },
      { wrong: 'It is the twelveth month.', right: 'It is the twelfth month.', why: 'twelve 的序數是 twelfth' },
      { wrong: 'I get up at the morning.', right: 'I get up in the morning.', why: '早上、下午、晚上用 in the …' },
      { wrong: 'What day is it today? It\'s June first.', right: 'What\'s the date today? It\'s June first.', why: '問日期用 What\'s the date；What day 問星期幾' },
      { wrong: 'Who\'s bag is this?', right: 'Whose bag is this?', why: 'Who\'s＝Who is；問「誰的」要用 Whose' },
      { wrong: 'This bag is my.', right: 'This bag is mine.', why: '後面沒有名詞，用 mine（我的東西）' },
      { wrong: 'This is mine bag.', right: 'This is my bag.', why: '後面有名詞用 my；mine 後面不接名詞' },
      { wrong: 'The pen is her\'s.', right: 'The pen is hers.', why: '所有格代名詞不加 \'s：hers、ours、yours、theirs' }
    ],
    sents: [
      // 第 3 輪加 Whose＋所有格代名詞後，日期三個模板各少幾句，讓題數留在 599 ±15%（fin 先洗牌再取前 n 句，留下的 key 不變）
      ...G.gen.ordinal({ unit: U4, n: 8 }),
      ...G.gen.date({ unit: U4, n: 10 }),
      ...G.gen.prepTime({ unit: U4, n: 12 }),
      // shortcut: EN1 的 gen.whose 還沒進 textbook-g7.js 前不呼叫；進來後這行自動生效（有沒有它題數都在範圍內）
      ...(G.gen.whose ? G.gen.whose({ unit: U4, n: 6, pre: 'ws' }) : []),
      // 人工句：節日、生日派對邀請、作息（全部原創）
      S('s1', 'hol', "Children's Day in Taiwan is on April fourth.", '台灣的兒童節在 4 月 4 日。', 'on＋日期', [['tp', 'on', TP('on')]], "Children's Day …"),
      S('s2', 'hol', "Teacher's Day is on September twenty-eighth.", '教師節是 9 月 28 日。', '28 日＝twenty-eighth（只改最後一個字）', [['ord', 'twenty-eighth', ['twenty-eighth', 'twenty-eight', 'twenty-eightth', 'eighteenth'], '28 日']]),
      S('s3', 'hol', 'Chinese New Year is in January or February.', '農曆新年在一月或二月。', 'in＋月份', [['tp', 'in', TP('in')]], 'Chinese New Year …'),
      S('s4', 'hol', 'The Moon Festival is usually in September or October.', '中秋節通常在九月或十月。', 'in＋月份；頻率副詞放在 be 動詞後面', [['tp', 'in', TP('in')]]),
      S('s5', 'hol', "Father's Day in Taiwan is on August eighth.", '台灣的父親節是 8 月 8 日。', 'eight 的序數只加 h：eighth', [['ord', 'eighth', ['eighth', 'eight', 'eightth', 'eighteenth'], '8 日']], "Father's Day …"),
      S('s6', 'hol', "Mother's Day is on the second Sunday in May.", '母親節在五月的第二個星期日。', '第二＝second', [['ord', 'second', ['second', 'two', 'twoth', 'twelfth'], '第二']]),
      S('s7', 'hol', "New Year's Day is the first day of the year.", '元旦是一年的第一天。', '第一＝first', [['ord', 'first', ['first', 'one', 'oneth', 'firstth'], '第一']], "New Year's Day …"),
      S('s8', 'pty', "My birthday party is at two o'clock on Saturday.", '我的生日派對在星期六兩點。', 'at＋時刻、on＋星期', [['tp', 'at', TP('at')]], 'My birthday party …'),
      S('s9', 'pty', 'Please come to my party on Sunday afternoon.', '請在星期日下午來我的派對。', '星期幾的下午也用 on', [['tp', 'on', TP('on')]], 'Please come …'),
      S('s10', 'pty', 'We have a party for Grandma on her birthday.', '奶奶生日那天我們幫她辦派對。', '生日那一天用 on', [['tp', 'on', TP('on')]]),
      S('s11', 'pty', 'My mom makes a big cake for me every year.', '我媽媽每年都幫我做一個大蛋糕。', 'my mom 是第三人稱單數，動詞加 s', [['v', 'makes', ['makes', 'make', 'making', 'to make']]], 'My mom …'),
      S('s12', 'sch', 'The school sports day is in November.', '學校運動會在十一月。', '月份第一個字母大寫', [['mon', 'November', ['November', 'October', 'December', 'november'], '十一月']]),
      S('s13', 'sch', 'Our final exam is on June twenty-fifth.', '我們的期末考在 6 月 25 日。', '25 日＝twenty-fifth', [['ord', 'twenty-fifth', ['twenty-fifth', 'twenty-five', 'twenty-fiveth', 'fifteenth'], '25 日']], 'Our final exam …'),
      S('s14', 'sch', 'Summer vacation starts in July.', '暑假七月開始。', 'summer vacation 是第三人稱單數，動詞加 s', [['v', 'starts', ['starts', 'start', 'starting', 'to start']]], 'Summer vacation …'),
      S('s15', 'day', 'I get up at six thirty on school days.', '上學的日子我六點半起床。', 'at＋時刻', [['tp', 'at', TP('at')]], 'I get up …'),
      S('s16', 'day', "We don't have classes on Saturdays or Sundays.", '我們星期六、星期日不用上課。', '星期幾用 on', [['tp', 'on', TP('on')]]),
      S('s17', 'day', 'The basketball game starts at four in the afternoon.', '籃球比賽下午四點開始。', 'at＋時刻；下午用 in the afternoon', [['tp', 'at', TP('at')]], 'The basketball game …'),
      S('s18', 'day', 'Is your birthday in winter?', '你的生日在冬天嗎？', 'in＋季節', [['tp', 'in', TP('in')]], 'Is your birthday …'),
      S('s19', 'cal', 'A year has twelve months, and each month has a name.', '一年有十二個月，每個月都有名字。', '兩個以上用複數 months', [['pl', 'months', ['months', 'month', 'monthes']]], 'A year …'),
      S('s20', 'cal', 'February usually has twenty-eight days.', '二月通常有二十八天。', 'February 是第三人稱單數：have → has', [['v', 'has', ['has', 'have', 'having', 'is']]]),
      S('s21', 'cal', "When is Kevin's birthday?", 'Kevin 的生日是什麼時候？', '問「什麼時候」用 When', [['wh', 'When', ['When', 'Who', 'Where', 'How'], '什麼時候']], 'When is …'),
      S('s22', 'cal', 'What day is it today?', '今天星期幾？', '問星期幾：What day is it today?', [['wh', 'day', ['day', 'date', 'time', 'month'], '星期幾']], 'What day …'),
      S('s23', 'cal', 'Is it Wednesday today?', '今天是星期三嗎？', '星期幾第一個字母大寫', [['day', 'Wednesday', ['Wednesday', 'Wensday', 'wednesday', 'Wednesdays'], '星期三']]),
      // 人工句（第 3 輪）：Whose＋所有格代名詞（派對後、教室裡找主人；全部原創）
      S('s24', 'whs', 'Whose umbrella is this?', '這是誰的雨傘？', '問「誰的」用 Whose；Who\'s＝Who is', [['wh', 'Whose', ['Whose', "Who's", 'Who', 'Where'], '誰的']], 'Whose umbrella …'),
      S('s25', 'whs', 'This red umbrella is mine.', '這把紅色雨傘是我的。', '後面沒有名詞，用 mine', [['pp', 'mine', ['mine', 'my', 'me', 'I'], '我的']], 'This red umbrella …'),
      S('s26', 'whs', "Whose shoes are these? They are Kevin's.", '這些是誰的鞋子？是 Kevin 的。', 'shoes 是複數，Whose shoes 後面用 are', [['be', 'are', ['are', 'is', 'am', 'be']]], 'Whose shoes …'),
      S('s27', 'whs', "Is this notebook yours or Amy's?", '這本筆記本是你的還是 Amy 的？', '後面沒有名詞，用 yours；不加 \'s', [['pp', 'yours', ['yours', 'your', 'you', "your's"], '你的']], 'Is this notebook …'),
      S('s28', 'whs', 'That blue cap is his, not mine.', '那頂藍色帽子是他的，不是我的。', 'his 當「他的東西」時不變', [['pp', 'his', ['his', 'he', 'him', "he's"], '他的']]),
      S('s29', 'whs', 'The pink jacket is hers. She likes pink.', '那件粉紅色外套是她的。她喜歡粉紅色。', '她的東西＝hers，不加 \'s', [['pp', 'hers', ['hers', 'her', 'she', "her's"], '她的']], 'The pink jacket …'),
      S('s30', 'whs', 'Our classroom is big, but theirs is small.', '我們的教室很大，但是他們的很小。', '他們的（教室）＝theirs', [['pp', 'theirs', ['theirs', 'their', 'them', "their's"], '他們的']]),
      S('s31', 'whs', 'These cookies are ours. Mom makes them for us.', '這些餅乾是我們的。是媽媽做給我們的。', '我們的東西＝ours', [['pp', 'ours', ['ours', 'our', 'us', "our's"], '我們的']], 'These cookies …'),
      S('s32', 'whs', 'Whose birthday is in March?', '誰的生日在三月？', '問「誰的」用 Whose', [['wh', 'Whose', ['Whose', "Who's", 'Who', 'When'], '誰的']], 'Whose birthday …'),
      S('s33', 'whs', "This gift is for you. It's yours now.", '這份禮物是給你的。現在它是你的了。', '你的東西＝yours', [['pp', 'yours', ['yours', 'your', 'you', "your's"], '你的']], 'This gift …'),
      S('s34', 'whs', 'My bike is old, but his is new.', '我的腳踏車很舊，但他的是新的。', '他的（腳踏車）＝his', [['pp', 'his', ['his', 'he', 'him', "he's"], '他的']], 'My bike …'),
      S('s35', 'whs', "Whose dog is that? It's our neighbor's.", '那是誰的狗？是我們鄰居的。', '問「誰的」用 Whose', [['wh', 'Whose', ['Whose', "Who's", 'Who', 'What'], '誰的']]),
      S('s36', 'whs', 'Their house is near the park. Ours is near the school.', '他們家在公園附近。我們家在學校附近。', '我們的（房子）＝ours，句首大寫', [['pp', 'Ours', ['Ours', 'Our', 'Us', "Our's"], '我們的']], 'Their house …'),
      S('s37', 'whs', "Lucy's birthday is in May, and mine is in June.", 'Lucy 的生日在五月，我的在六月。', '我的（生日）＝mine', [['pp', 'mine', ['mine', 'my', 'me', 'I'], '我的']], "Lucy's birthday …"),
      S('s38', 'whs', "These aren't our books. They are theirs.", '這些不是我們的書。是他們的。', '他們的東西＝theirs', [['pp', 'theirs', ['theirs', 'their', 'them', "their's"], '他們的']]),
      S('s39', 'whs', "Is this your seat? No, it isn't. Mine is over there.", '這是你的座位嗎？不是。我的在那邊。', '我的（座位）＝mine，句首大寫', [['pp', 'Mine', ['Mine', 'My', 'Me', 'I'], '我的']]),
      S('s40', 'whs', "Is this your sister's ruler? Yes, it's hers.", '這是你姊姊的尺嗎？對，是她的。', '她的東西＝hers，不加 \'s', [['pp', 'hers', ['hers', 'her', 'she', "her's"], '她的']], "Is this your sister's ruler …")
    ],
    replies: [
      R('r1', 'rq1', 'When is your birthday?', '🎂 3 月 12 日', "It's on March twelfth.", ["It's in March twelfth.", "It's at March twelfth.", "It's on March twelve."], 'w', '有日期用 on，日期念序數'),
      R('r2', 'rq1', 'When is your birthday?', '🎂 十月', "It's in October.", ["It's on October.", "It's at October.", 'Yes, it is.'], 'w', '只有月份用 in'),
      R('r3', 'rq3', "What's the date today?", '📅 5 月 5 日', "It's May fifth.", ["It's May five.", "It's Friday.", "It's five o'clock."], 'w', "What's the date? 問幾月幾日"),
      R('r4', 'rq4', 'What day is it today?', '📅 星期三', "It's Wednesday.", ["It's March third.", "It's on Wednesday.", "It's three o'clock."], 'w', 'What day 問星期幾，直接說 It\'s＋星期'),
      R('r5', 'rq5', 'What time is the party?', '🕑 兩點', "It's at two o'clock.", ["It's on two o'clock.", "It's in two o'clock.", "It's at two clock."], 'w', 'at＋時刻'),
      R('r6', 'rq6', 'When is the school trip?', '🚌 4 月 16 日', "It's on April sixteenth.", ["It's in April sixteenth.", "It's on April sixteen.", 'Yes, it is.'], 'w', '日期用 on，念序數'),
      R('r7', 'rq7', 'When is the English test?', '📝 星期五早上', "It's on Friday morning.", ["It's in Friday morning.", "It's at Friday morning.", "It's Friday on morning."], 'w', '星期幾的早上也用 on'),
      R('r8', 'rq8', 'Is your birthday in summer?', '⭕ 是', 'Yes, it is.', ['Yes, it does.', "Yes, it's.", "No, it isn't."], 'y', 'Is 問句用 is 回答；肯定簡答不縮寫'),
      R('r9', 'rq8', 'Is your birthday in summer?', '❌ 不是', "No, it isn't.", ["No, it doesn't.", 'No, it not.', 'Yes, it is.'], 'n', 'Is 問句用 is 回答'),
      R('r10', 'rq10', "Is Children's Day on April fourth?", '⭕ 是', 'Yes, it is.', ['Yes, it does.', "Yes, it's.", "No, it isn't."], 'y', 'Is 問句用 is 回答'),
      R('r11', 'rq11', 'Is Christmas in November?', '❌ 不是，在十二月', "No, it isn't. It's in December.", ["No, it isn't. It's on December.", "Yes, it is. It's in December.", "No, it doesn't. It's in December."], 'n', '只有月份用 in'),
      R('r12', 'rq12', 'Do you have school on Saturdays?', '❌ 沒有', "No, I don't.", ["No, I'm not.", "No, I doesn't.", 'Yes, I do.'], 'n', 'Do 問句用 do 回答'),
      R('r13', 'rq13', 'Does your father work on Sundays?', '⭕ 有', 'Yes, he does.', ['Yes, he is.', 'Yes, he do.', "No, he doesn't."], 'y', 'Does 問句用 does 回答'),
      R('r14', 'rq14', 'When do you get up on weekends?', '⏰ 八點', 'I get up at eight.', ['I get up on eight.', 'I get up in eight.', 'I gets up at eight.'], 'w', 'at＋時刻'),
      R('r15', 'rq15', 'When does the party start?', '🎉 晚上七點', 'It starts at seven in the evening.', ['It start at seven in the evening.', 'It starts on seven in the evening.', 'It starts at seven on the evening.'], 'w', 'at＋時刻、in the evening'),
      R('r16', 'rq16', 'What month is it now?', '📅 十二月', "It's December.", ["It's on December.", "It's Monday.", "It's in December."], 'w', 'What month 問幾月，直接說 It\'s＋月份'),
      R('r17', 'rq17', 'How many days are there in a week?', '🔢 7', 'There are seven days.', ['There is seven days.', 'There are seven day.', 'Yes, there are.'], 'w', 'How many …are there? → There are＋數字＋複數'),
      R('r18', 'rq18', 'How many months are there in a year?', '🔢 12', 'There are twelve months.', ['There is twelve months.', 'There are twelve month.', 'Yes, there are.'], 'w', 'How many …are there? → There are＋數字＋複數'),
      R('r19', 'rq19', 'What is the first month of the year?', '📅 一月', "It's January.", ["It's Sunday.", "It's on January.", "It's first."], 'w', '一月＝January'),
      R('r20', 'rq20', "When is Teacher's Day in Taiwan?", '📅 9 月 28 日', "It's on September twenty-eighth.", ["It's in September twenty-eighth.", "It's on September twenty-eight.", "It's at September twenty-eighth."], 'w', '日期用 on，念序數'),
      R('r21', 'rq21', 'When is the Moon Festival this year?', '🌕 九月', "It's in September.", ["It's on September.", "It's at September.", 'Yes, it is.'], 'w', '只有月份用 in'),
      R('r22', 'rq22', 'Can you come to my party on Saturday?', '⭕ 可以', 'Yes, I can.', ['Yes, I do.', 'Yes, I am.', "No, I can't."], 'y', 'Can 問句用 can 回答'),
      R('r23', 'rq22', 'Can you come to my party on Saturday?', '❌ 不行', "Sorry, I can't.", ["Sorry, I don't.", "Sorry, I'm not.", 'Yes, I can.'], 'n', 'Can 問句用 can 回答'),
      R('r24', 'rq24', 'How about a party on Friday night?', '👍 好主意', 'Good idea!', ['Yes, I am.', "It's on Friday.", "No, it isn't."], 'w', 'How about …?（提議）→ 贊成就說 Good idea!'),
      R('r25', 'rq25', "What do you do on Children's Day?", '🦁 和家人去動物園', 'I go to the zoo with my family.', ['I goes to the zoo with my family.', 'I am go to the zoo with my family.', 'Yes, I do.'], 'w', 'I 後面用原形動詞'),
      R('r26', 'rq26', "What do you give your mother on Mother's Day?", '💐 花', 'I give her flowers.', ['I give she flowers.', 'I gives her flowers.', 'Yes, I do.'], 'w', '動詞後面用受格 her'),
      R('r27', 'rq27', 'Are you free on Sunday afternoon?', '⭕ 有空', 'Yes, I am.', ['Yes, I do.', "Yes, I'm.", "No, I'm not."], 'y', 'Are you 問句用 I am 回答；肯定簡答不縮寫'),
      R('r28', 'rq27', 'Are you free on Sunday afternoon?', '❌ 沒空', "No, I'm not.", ["No, I don't.", 'No, I amn\'t.', 'Yes, I am.'], 'n', 'Are you 問句用 I am 回答'),
      R('r29', 'rq29', 'What time do you have lunch at school?', '🍱 十二點', 'I have lunch at twelve.', ['I have lunch on twelve.', 'I has lunch at twelve.', 'I have lunch in twelve.'], 'w', 'at＋時刻'),
      R('r30', 'rq30', 'When is your English class?', '📚 星期二、星期四', "It's on Tuesdays and Thursdays.", ["It's in Tuesdays and Thursdays.", "It's at Tuesdays and Thursdays.", 'Yes, it is.'], 'w', '星期幾用 on'),
      // 第 3 輪：原本的 rep.simple 6 題（u1 複習）換成 Whose＋所有格代名詞人工 6 題
      R('r31', 'rq31', 'Whose bag is this?', '👜 我的', "It's mine.", ["It's my.", "It's me.", 'Yes, it is.'], 'w', '後面沒有名詞，用 mine'),
      R('r32', 'rq32', 'Whose shoes are these?', '👟 Ben 的', "They're Ben's.", ["They're Ben.", "It's Ben.", 'Yes, they are.'], 'w', 'shoes 是複數 → They\'re；Ben 的 → Ben\'s'),
      R('r33', 'rq33', 'Is this pencil yours?', '⭕ 是', 'Yes, it is.', ["Yes, it's.", 'Yes, I am.', 'Yes, it does.'], 'y', 'Is 問句用 is 回答；肯定簡答不縮寫'),
      R('r34', 'rq33', 'Is this pencil yours?', "❌ 不是，是 Amy 的", "No, it isn't. It's Amy's.", ["No, it isn't. It's Amy.", "Yes, it is. It's Amy's.", "No, it doesn't. It's Amy's."], 'n', 'Is 問句用 is 回答；Amy 的 → Amy\'s'),
      R('r35', 'rq35', 'Whose cat is that?', '🐱 他們的', "It's theirs.", ["It's their.", "It's them.", "It's their's."], 'w', '他們的東西＝theirs，不加 \'s'),
      R('r36', 'rq36', 'Are these cookies ours?', '⭕ 是，是我們的', "Yes, they're ours.", ["Yes, they're our.", "Yes, they're us.", "Yes, it's ours."], 'y', 'cookies 是複數 → they\'re；我們的東西＝ours'),
      // shortcut: EN1 的 rep.whose 進來前不呼叫（同上）
      ...(G.rep.whose ? G.rep.whose({ unit: U4, n: 4, pre: 'ws' }) : [])
    ],
    dialog: {
      lines: [
        { en: 'Hi, Ben. When is your birthday?', zh: '嗨，Ben。你的生日是什麼時候？' },
        { en: "It's on May twentieth. How about you?", zh: '5 月 20 日。你呢？' },
        { en: "My birthday is in May, too! It's on May twenty-third.", zh: '我的生日也在五月！是 5 月 23 日。' },
        { en: "Wow! Let's have a party together.", zh: '哇！我們一起辦個派對吧。' },
        { en: "Good idea! What's the date today?", zh: '好主意！今天幾月幾日？' },
        { en: "It's May tenth.", zh: '5 月 10 日。' },
        { en: "Then let's have the party on May twenty-second.", zh: '那我們就在 5 月 22 日辦派對吧。' },
        { en: "That's a Saturday. Great!", zh: '那天是星期六。太好了！' },
        { en: 'What time is the party?', zh: '派對幾點？' },
        { en: "Let's start at two in the afternoon.", zh: '我們下午兩點開始吧。' },
        { en: 'OK. My mom can make a cake for us.', zh: '好。我媽媽可以幫我們做蛋糕。' },
        { en: 'Great! I can ask our friends to come.', zh: '太棒了！我可以邀我們的朋友來。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問朋友的生日是什麼時候，你會說：', options: ['When is your birthday?', 'What is your birthday?', 'Where is your birthday?', 'How is your birthday?'], answer: 'When is your birthday?', why: '問「什麼時候」用 When' },
        { id: 'c2', prompt: "What's the date today?", sub: '選出最適合的回答', options: ["It's June first.", "It's Monday.", "It's one o'clock.", "It's in June."], answer: "It's June first.", why: "What's the date? 問幾月幾日 → 月份＋序數" },
        { id: 'c3', prompt: '派對在星期六下午三點，你會說：', options: ['The party is at three on Saturday afternoon.', 'The party is in three on Saturday afternoon.', 'The party is at three in Saturday afternoon.', 'The party is on three at Saturday afternoon.'], answer: 'The party is at three on Saturday afternoon.', why: 'at＋時刻、on＋星期幾的下午' },
        { id: 'c4', prompt: '派對結束，椅子上有一把雨傘，你想問是誰的，你會說：', options: ['Whose umbrella is this?', "Who's umbrella is this?", 'Who umbrella is this?', 'Where umbrella is this?'], answer: 'Whose umbrella is this?', why: "問「誰的」用 Whose；Who's＝Who is" }
      ]
    },
    read: [
      { n: 1, title: "Lily's Birthday Party", body: ['Hi, Ben!', 'My birthday is __(1)__ Sunday, October twelfth.', 'I want to have a party at my house.', 'The party starts __(2)__ two o\'clock in the afternoon.', 'My mother can make a big cake for __(3)__.', 'We can play games and sing songs in the yard.', 'Please come with your sister. She is my good friend, too.', 'My home is on the fifth floor of the green building.', 'Please __(4)__ me before Friday.', 'Lily'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['on', 'in', 'at', 'to'], a: 0, ev: 1, why: '星期、日期前面用 on：on Sunday, October twelfth。' },
          { q: 'Which word goes in (2)?', opts: ['at', 'on', 'in', 'for'], a: 0, ev: 3, why: '時刻前面用 at：at two o\'clock。' },
          { q: 'Which word goes in (3)?', opts: ['us', 'we', 'our', 'ours'], a: 0, ev: 4, why: '介系詞 for 後面用受格 us。' },
          { q: 'Which word goes in (4)?', opts: ['call', 'calls', 'calling', 'to call'], a: 0, ev: 8, why: '祈使句用原形動詞開頭：Please call me.' }
        ] },
      { n: 2, title: 'Festivals in Taiwan', body: ['There are many festivals in Taiwan.', 'Chinese New Year is usually in January or February.', 'Families eat a big dinner together, and children get red envelopes.', 'The Dragon Boat Festival is often in June.', 'People watch dragon boat races and eat rice dumplings.', 'The Moon Festival is in September or October.', 'On that night, families look at the moon and eat moon cakes.', 'Many families also have a barbecue outside.', 'My favorite festival is the Moon Festival because I love moon cakes.'],
        qs: [
          { q: 'When is Chinese New Year?', opts: ['In January or February.', 'In June.', 'In September or October.', 'On April fourth.'], a: 0, ev: 1, why: '第 2 句：Chinese New Year 通常在一月或二月。' },
          { q: 'What do people eat at the Dragon Boat Festival?', opts: ['Rice dumplings.', 'Moon cakes.', 'A birthday cake.', 'Red envelopes.'], a: 0, ev: 4, why: '第 5 句：端午節大家看龍舟賽、吃粽子（rice dumplings）。' },
          { q: 'What can children get at Chinese New Year?', opts: ['Red envelopes.', 'Dragon boats.', 'Moon cakes.', 'Birthday cards.'], a: 0, ev: 2, why: '第 3 句：小孩會拿到紅包（red envelopes）。' },
          { q: 'What is the reading about?', opts: ['Some festivals in Taiwan.', 'A birthday party.', 'A dragon boat race.', 'A trip to the moon.'], a: 0, ev: 0, why: '第 1 句就說台灣有很多節日，後面介紹三個節日。' }
        ] },
      { n: 3, title: "Kevin's Busy May", body: ['May is a busy month for me.', 'On May fifth, my class has an English test.', 'My birthday is on May twelfth. It is a Tuesday this year.', 'I usually have a small party with my family at night.', 'On the second Sunday in May, we celebrate Mother\'s Day.', 'My sister and I cook dinner for Mom, and Dad buys flowers for her.', 'At the end of May, there is a sports day at my school.', 'I run in a race, so I practice after school every day.'],
        qs: [
          { q: "When is Kevin's birthday?", opts: ['On May twelfth.', 'On May fifth.', 'On the second Sunday in May.', 'At the end of May.'], a: 0, ev: 2, why: '第 3 句：生日在 5 月 12 日。' },
          { q: "What does Kevin do on Mother's Day?", opts: ['He cooks dinner with his sister.', 'He buys flowers for his mother.', 'He has an English test.', 'He runs in a race.'], a: 0, ev: 5, why: '第 6 句：Kevin 和姊姊煮晚餐；買花的是爸爸。' },
          { q: 'Why does Kevin practice after school every day?', opts: ['He runs in a race on sports day.', 'He has an English test.', 'He wants to cook dinner.', 'His birthday is in May.'], a: 0, ev: 7, why: '第 8 句：他要參加運動會的賽跑，所以每天練習。' },
          { q: 'Why is May a busy month for Kevin?', opts: ['He has many things to do in May.', 'He has no school in May.', 'He sleeps a lot in May.', "He doesn't like May."], a: 0, ev: 0, why: '整篇列出五月要考試、過生日、過母親節、參加運動會，事情很多。' }
        ] }
    ],
    patterns: ['when-is', 'whats-the-date', 'what-month', 'what-day', 'whose-is-this', 'whose-are-these'],
    grammar: ['prep', 'wh', 'pronoun', 'g7b-possessive']
  });

  // ===================== 七下 Unit 5 How Much? How Many? =====================
  const U5 = 'en-g7b-u5';
  G.unit({
    id: U5,
    gram: [
      { h: '可數名詞、不可數名詞', rules: ['可數：可以一個一個數，前面可以加 a／an，兩個以上加 s → an apple、two apples', '不可數：水、牛奶、麵包、米飯、錢、紙…，不加 a／an、不加 s → water、bread、money', '不可數要「數」的時候用量詞：a glass of water、two pieces of bread', '量詞本身可以加 s，後面的不可數名詞不加：three bottles of milk'],
        ex: [{ en: 'I want two pieces of bread.', zh: '我要兩片麵包。' }, { en: 'We need three bottles of water.', zh: '我們需要三瓶水。' }],
        tip: '中文說「一片麵包」，英文是 a piece of bread，不說 a bread。' },
      { h: 'How many／How much', rules: ['How many＋可數複數：How many eggs do you need?', 'How much＋不可數：How much milk do you need?', '問價錢：How much is＋單數？→ It\'s NT$50.', '問價錢：How much are＋複數？→ They\'re NT$120.'],
        ex: [{ en: 'How much are these shoes?', zh: '這雙鞋子多少錢？' }, { en: 'They are NT$890.', zh: '它們 890 元。' }],
        tip: '先看後面的名詞：能數用 many，不能數用 much；問價錢看東西是一個還是很多個。' },
      { h: 'some／any／a lot of', rules: ['some 用在肯定句：I have some cookies.', 'any 用在否定句和問句：I don\'t have any milk.／Do you have any eggs?', '請別人吃、喝（Would you like…?）用 some：Would you like some tea?', 'a lot of（很多）可數、不可數都可以用：a lot of eggs、a lot of water'],
        ex: [{ en: "We don't have any rice at home.", zh: '我們家裡沒有米了。' }, { en: 'Would you like some juice?', zh: '你要不要來點果汁？' }] },
      { h: 'Which 問「哪一個」', rules: ['Which＋名詞＋do you like／want? → Which bag do you like?', '從幾個裡面選：Which do you want, tea or coffee?', '回答可以用 one 代替前面說過的東西：I like the blue one.'],
        ex: [{ en: 'Which do you like, the red bag or the blue bag?', zh: '紅色包包和藍色包包，你喜歡哪一個？' }],
        tip: '有幾個選項給你挑就用 Which。' }
    ],
    errs: [
      { wrong: 'How many water do you drink?', right: 'How much water do you drink?', why: 'water 不可數，用 much' },
      { wrong: 'I want two breads.', right: 'I want two pieces of bread.', why: 'bread 不可數，用量詞 pieces of' },
      { wrong: 'How much are the cake?', right: 'How much is the cake?', why: 'the cake 是一個，用 is' },
      { wrong: 'Can I have a milk?', right: 'Can I have a glass of milk?', why: 'milk 不可數，不能直接加 a' },
      { wrong: "I don't have some eggs.", right: "I don't have any eggs.", why: '否定句用 any' },
      { wrong: 'She wants three cup of tea.', right: 'She wants three cups of tea.', why: '量詞也要變複數：cups' }
    ],
    sents: [
      ...G.gen.count({ unit: U5, n: 22 }),
      ...G.gen.price({ unit: U5, n: 12 }),
      ...G.gen.measure({ unit: U5, n: 16 }),
      ...G.gen.howMany({ unit: U5, n: 4, pre: 'hm' }),
      // 人工句：點餐、購物、食譜、Which（全部原創）
      S('a1', 'cnt', 'How much money do you have?', '你有多少錢？', 'money 不可數，用 How much', [['many', 'much', ['much', 'many', 'old', 'long']]], 'How much …'),
      S('a2', 'cnt', 'We need two bottles of water for the trip.', '這趟旅行我們需要兩瓶水。', '兩個以上，量詞加 s：bottles', [['meas', 'bottles', ['bottles', 'bottle', 'pieces', 'bowls'], '瓶']], 'We need …'),
      S('a3', 'cnt', 'Can I have a piece of paper, please?', '可以給我一張紙嗎？', 'paper 不可數：a piece of paper', [['meas', 'piece', ['piece', 'pieces', 'bowl', 'bottle'], '張']], 'Can I …'),
      S('a4', 'cnt', 'There is a lot of milk in the bottle.', '瓶子裡有很多牛奶。', 'milk 不可數 → There is', [['be', 'is', ['is', 'are', 'am', 'be']]]),
      S('a5', 'cnt', 'There are a lot of eggs in the box.', '箱子裡有很多蛋。', 'eggs 是複數 → There are', [['be', 'are', ['are', 'is', 'am', 'be']]], 'There are …'),
      S('a6', 'fd', 'Would you like some juice?', '你要不要來點果汁？', '請別人喝東西用 Would you like some …?', [['any', 'some', ['some', 'many', 'an', 'two']]], 'Would you like …'),
      S('a7', 'fd', 'Are there any cookies in the kitchen?', '廚房裡有餅乾嗎？', '問句用 any', [['any', 'any', ['any', 'much', 'a', 'an']]]),
      S('a8', 'wh', 'Which do you like, the red bag or the blue bag?', '紅色包包和藍色包包，你喜歡哪一個？', '從幾個裡面挑用 Which', [['wh', 'Which', ['Which', 'Where', 'Who', 'How']]], 'Which do you …'),
      S('a9', 'wh', 'I like the blue one.', '我喜歡藍色的那個。', 'one 代替前面說過的東西（bag）', [['pr', 'one', ['one', 'it', 'a', 'an']]], 'I like …'),
      S('a10', 'pri', 'How much are these shoes?', '這雙鞋子多少錢？', 'shoes 是複數，用 are', [['be', 'are', ['are', 'is', 'am', 'be']]], 'How much …'),
      S('a11', 'pri', 'This hat is NT$250.', '這頂帽子 250 元。', 'this hat 是一個，用 is', [['be', 'is', ['is', 'are', 'am', 'be']]]),
      S('a12', 'shp', 'My mom buys a lot of vegetables at the market.', '我媽媽在市場買很多蔬菜。', 'a lot of＝很多', [['many', 'lot', ['lot', 'many', 'much', 'lots']]], 'My mom …'),
      S('a13', 'shp', "We don't have any rice at home.", '我們家裡沒有米了。', '否定句用 any', [['any', 'any', ['any', 'some', 'many', 'a']]], "We don't …"),
      S('a14', 'ck', 'Mix two cups of flour and three eggs.', '把兩杯麵粉和三顆蛋拌在一起。', 'flour 不可數：two cups of flour', [['meas', 'cups', ['cups', 'cup', 'pieces', 'bowls'], '杯']]),
      S('a15', 'ck', 'Put some sugar in the tea.', '在茶裡放一些糖。', '肯定句用 some；sugar 不可數', [['any', 'some', ['some', 'any', 'many', 'a']]], 'Put …'),
      S('a16', 'ck', "Don't put too much salt in the soup.", '湯裡不要放太多鹽。', 'salt 不可數：too much', [['many', 'much', ['much', 'many', 'a', 'some']]], "Don't put …"),
      S('a17', 'fd', 'How many sandwiches do we need for the picnic?', '野餐我們需要幾個三明治？', 'sandwiches 可數，用 How many', [['many', 'many', ['many', 'much', 'old', 'long']]], 'How many …'),
      S('a18', 'fd', 'I want a bowl of beef noodles, please.', '我要一碗牛肉麵。', '一碗＝a bowl of', [['meas', 'bowl', ['bowl', 'bowls', 'glass', 'piece'], '碗']], 'I want …'),
      S('a19', 'fd', 'Two glasses of milk tea, please.', '請給我兩杯奶茶。', '兩個以上，量詞加 es：glasses', [['meas', 'glasses', ['glasses', 'glass', 'glasss', 'bowls'], '杯']]),
      S('a20', 'fd', 'Is there any bread on the table?', '桌上有麵包嗎？', 'bread 不可數；問句用 any', [['any', 'any', ['any', 'many', 'a', 'an']]], 'Is there …'),
      S('a21', 'pri', 'How much is a bowl of rice?', '一碗飯多少錢？', 'a bowl of rice 是一碗，用 is', [['be', 'is', ['is', 'are', 'am', 'be']]], 'How much …'),
      S('a22', 'pri', 'The apples are NT$15 each.', '蘋果一顆 15 元。', 'the apples 是複數，用 are', [['be', 'are', ['are', 'is', 'am', 'be']]]),
      S('a23', 'wh', 'Which do you want, tea or coffee?', '你要哪一個，茶還是咖啡？', '從兩樣裡面挑用 Which', [['wh', 'Which', ['Which', 'Who', 'Where', 'How']]], 'Which …'),
      S('a24', 'shp', "She doesn't drink much coffee.", '她不太喝咖啡。', 'coffee 不可數，用 much', [['many', 'much', ['much', 'many', 'an', 'two']]])
    ],
    replies: [
      R('r1', 'rq1', 'How much water do you drink in a day?', '🥤 六杯', 'I drink six glasses of water.', ['I drink six glass of water.', 'I drink six glasses of waters.', 'I drinks six glasses of water.'], 'w', '量詞變複數，water 不加 s'),
      R('r2', 'rq2', 'How many eggs do we need?', '🥚 三顆', 'We need three eggs.', ['We need three egg.', 'We needs three eggs.', 'Yes, we do.'], 'w', 'How many → 數字＋複數'),
      R('r3', 'rq3', 'Do you have any milk?', '⭕ 有', 'Yes, I do.', ['Yes, I am.', 'Yes, I does.', "No, I don't."], 'y', 'Do 問句用 do 回答'),
      R('r4', 'rq3', 'Do you have any milk?', '❌ 沒有', "No, I don't.", ["No, I'm not.", "No, I doesn't.", 'Yes, I do.'], 'n', 'Do 問句用 do 回答'),
      R('r5', 'rq5', 'Would you like some cake?', '👍 要', 'Yes, please.', ['Yes, I would like.', 'Yes, I am.', 'No, thank you.'], 'y', 'Would you like …? 要就說 Yes, please.'),
      R('r6', 'rq5', 'Would you like some cake?', '🙅 不用', 'No, thank you.', ["No, I wouldn't like.", "No, I'm not.", 'Yes, please.'], 'n', 'Would you like …? 不要就說 No, thank you.'),
      R('r7', 'rq7', 'Which one do you want?', '🔴 紅色的', 'I want the red one.', ['I want the red.', 'I wants the red one.', 'Yes, I do.'], 'w', 'Which 問哪一個 → the＋顏色＋one'),
      R('r8', 'rq8', 'Which do you like, cats or dogs?', '🐶 狗', 'I like dogs.', ['I like dog.', 'I likes dogs.', 'Yes, I like.'], 'w', '說喜歡哪一種動物用複數'),
      R('r9', 'rq9', 'How much is this hat?', '💲 350 元', "It's NT$350.", ["They're NT$350.", 'It NT$350.', 'Yes, it is.'], 'w', '一個東西 → It\'s NT$…'),
      R('r10', 'rq10', 'How much are these oranges?', '💲 120 元', "They're NT$120.", ["It's NT$120.", 'They NT$120.', 'Yes, they are.'], 'w', '很多個 → They\'re NT$…'),
      R('r11', 'rq11', 'How many brothers do you have?', '👦 兩個', 'I have two brothers.', ['I have two brother.', 'I has two brothers.', 'Yes, I have.'], 'w', 'How many → 數字＋複數'),
      R('r12', 'rq12', 'How many girls are there in your English club?', '🔢 15', 'There are fifteen girls.', ['There is fifteen girls.', 'There are fifteen girl.', 'Yes, there are.'], 'w', 'There are＋數字＋複數'),
      R('r13', 'rq13', 'Is there any juice in the bottle?', '⭕ 有', 'Yes, there is.', ['Yes, it is.', 'Yes, there are.', "No, there isn't."], 'y', 'Is there …? → Yes, there is.'),
      R('r14', 'rq13', 'Is there any juice in the bottle?', '❌ 沒有', "No, there isn't.", ["No, it isn't.", "No, there aren't.", 'Yes, there is.'], 'n', "Is there …? → No, there isn't."),
      R('r15', 'rq15', 'Are there any apples in the box?', '❌ 沒有', "No, there aren't.", ["No, there isn't.", "No, they don't.", 'Yes, there are.'], 'n', "Are there …? → No, there aren't."),
      R('r16', 'rq16', 'What would you like?', '🍜 一碗麵', "I'd like a bowl of noodles.", ["I'd like a bowl of noodle.", "I'd like a bowls of noodles.", 'Yes, I would.'], 'w', '一碗＝a bowl of'),
      R('r17', 'rq17', 'Can I have some water, please?', '👍 好', 'Sure. Here you are.', ['Sure. Here are you.', 'Yes, I can.', 'No, you are.'], 'w', '拿東西給別人說 Here you are.'),
      R('r18', 'rq18', 'How much bread do you want?', '🍞 兩片', 'I want two pieces of bread.', ['I want two piece of bread.', 'I want two pieces of breads.', 'I want two breads.'], 'w', 'bread 不可數：two pieces of bread'),
      R('r19', 'rq19', 'How much rice do we have?', '🍚 一點點', 'We have a little rice.', ['We have a few rice.', 'We have a little rices.', 'We have many rice.'], 'w', '不可數的「一點點」用 a little'),
      R('r20', 'rq20', 'How many cookies are there in the box?', '🍪 很多', 'There are a lot of cookies.', ['There is a lot of cookies.', 'There are a lot of cookie.', 'There are a lot cookies.'], 'w', 'a lot of＋複數 → There are'),
      R('r21', 'rq21', 'Does your brother drink milk every morning?', '⭕ 有', 'Yes, he does.', ['Yes, he is.', 'Yes, he do.', "No, he doesn't."], 'y', 'Does 問句用 does 回答'),
      R('r22', 'rq22', 'Which cap do you want, this one or that one?', '👉 這頂', 'I want this one.', ['I want these one.', 'I wants this one.', 'Yes, I want.'], 'w', '一頂 → this one'),
      R('r23', 'rq23', 'How much is a cup of tea?', '💲 40 元', "It's NT$40.", ["They're NT$40.", 'It NT$40.', "It's a cup."], 'w', 'a cup of tea 是一杯 → It\'s NT$…'),
      R('r24', 'rq24', 'How many bottles of water do you need?', '🧴 四瓶', 'I need four bottles.', ['I need four bottle.', 'I needs four bottles.', 'I need four water.'], 'w', '數字＋複數量詞'),
      R('r25', 'rq25', 'Are these shoes NT$990?', '⭕ 是', 'Yes, they are.', ['Yes, it is.', 'Yes, they do.', "No, they aren't."], 'y', 'these shoes 是複數 → they are'),
      ...G.rep.price({ unit: U5, n: 9 }),
      ...G.rep.howMany({ unit: U5, n: 6, pre: 'hm' })
    ],
    dialog: {
      lines: [
        { en: 'Good morning. What would you like?', zh: '早安。你要點什麼？' },
        { en: "I'd like a ham sandwich and a cup of milk tea.", zh: '我要一個火腿三明治和一杯奶茶。' },
        { en: 'Hot or cold?', zh: '熱的還是冰的？' },
        { en: 'Cold, please. How much is it?', zh: '冰的，謝謝。多少錢？' },
        { en: 'The sandwich is NT$35, and the milk tea is NT$25.', zh: '三明治 35 元，奶茶 25 元。' },
        { en: "So it's NT$60.", zh: '所以是 60 元。' },
        { en: 'Yes. Would you like an egg, too?', zh: '對。你還要一顆蛋嗎？' },
        { en: 'No, thanks. Do you have any fruit?', zh: '不用，謝謝。你們有水果嗎？' },
        { en: "Sorry, we don't have any fruit today.", zh: '抱歉，我們今天沒有水果。' },
        { en: "That's OK. Here is NT$100.", zh: '沒關係。這是 100 元。' },
        { en: 'Here is your change, NT$40.', zh: '這是找你的 40 元。' },
        { en: 'Thank you. Have a nice day!', zh: '謝謝。祝你有美好的一天！' }
      ],
      choose: [
        { id: 'c1', prompt: '你想知道那雙鞋子多少錢，你會說：', options: ['How much are the shoes?', 'How much is the shoes?', 'How many are the shoes?', 'How much the shoes are?'], answer: 'How much are the shoes?', why: 'shoes 是複數，問價錢用 How much are …?' },
        { id: 'c2', prompt: 'Would you like some tea?', sub: '你不想喝，選出最適合的回應', options: ['No, thank you.', "No, I'm not.", 'Yes, please.', "No, it isn't."], answer: 'No, thank you.', why: '別人請你喝東西，不要就說 No, thank you.' },
        { id: 'c3', prompt: '你要兩杯水，你會說：', options: ['Two glasses of water, please.', 'Two glass of waters, please.', 'Two waters glasses, please.', 'Two glasses of waters, please.'], answer: 'Two glasses of water, please.', why: '量詞變複數 glasses，water 不加 s' },
        { id: 'c4', prompt: 'Which one do you like, the red one or the green one?', sub: '選出最適合的回答', options: ['I like the green one.', 'Yes, I like it.', 'I like one green.', "It's NT$100."], answer: 'I like the green one.', why: 'Which 問哪一個 → I like the＋顏色＋one.' }
      ]
    },
    read: [
      { n: 1, title: 'Banana Milk', body: ['Do you want a cool drink on a hot day?', "Let's make banana milk!", 'First, cut two bananas into small __(1)__.', 'Then put them in a big cup.', 'Add two __(2)__ of milk.', 'Do you like sweet drinks?', 'You can put __(3)__ sugar in it, too.', "But don't put too __(4)__ sugar in it.", 'Now mix it well and enjoy your drink!', 'This drink is good for breakfast, too.'],
        qs: [
          { q: 'Which word goes in (1)?', opts: ['pieces', 'piece', 'cup', 'bottle'], a: 0, ev: 2, why: '切成小塊：into small pieces（兩根香蕉切成很多塊，用複數）。' },
          { q: 'Which word goes in (2)?', opts: ['glasses', 'glass', 'piece', 'pieces'], a: 0, ev: 4, why: 'milk 不可數，用量詞：two glasses of milk。' },
          { q: 'Which word goes in (3)?', opts: ['some', 'many', 'a', 'an'], a: 0, ev: 6, why: '肯定句、不可數的 sugar 用 some。' },
          { q: 'Which word goes in (4)?', opts: ['much', 'many', 'a', 'some'], a: 0, ev: 7, why: 'sugar 不可數：too much sugar。' }
        ] },
      { n: 2, title: 'Sunny Breakfast Shop', body: ['Welcome to Sunny Breakfast Shop!', 'Sandwiches: ham NT$35, egg NT$30, cheese NT$40.', 'Hamburgers: chicken NT$55, beef NT$60.', 'Drinks: black tea NT$20, milk tea NT$25, soy milk NT$20.', 'Hot dogs: NT$30 each.', 'Buy two drinks and get one cookie for free!', 'Opening hours: 6:00 a.m. to 11:00 a.m.', "We don't open on Mondays.", 'Please call 2233-5566 for a large order.'],
        qs: [
          { q: 'How much is a cheese sandwich?', opts: ['NT$40.', 'NT$35.', 'NT$30.', 'NT$55.'], a: 0, ev: 1, why: '第 2 句：cheese 三明治 40 元。' },
          { q: 'Amy wants an egg sandwich and a cup of milk tea. How much does she pay?', opts: ['NT$55.', 'NT$50.', 'NT$60.', 'NT$65.'], a: 0, ev: 3, why: '蛋三明治 30 元＋奶茶 25 元＝55 元（第 2、4 句）。' },
          { q: 'What can you get for free?', opts: ['A cookie.', 'A drink.', 'A sandwich.', 'A hamburger.'], a: 0, ev: 5, why: '第 6 句：買兩杯飲料送一片餅乾。' },
          { q: 'When can you NOT buy breakfast at this shop?', opts: ['On Monday morning.', 'On Friday at 7:00 a.m.', 'On Sunday at 10:00 a.m.', 'On Tuesday at 6:30 a.m.'], a: 0, ev: 7, why: '第 8 句：星期一不開店。' }
        ] },
      { n: 3, title: 'Shopping for a Picnic', body: ['This Saturday, Mia and her friends have a picnic in the park.', 'Today, Mia and her mom go to the supermarket.', 'They need some bread, a lot of fruit, and six bottles of water.', "Mia wants some cookies, too, but there aren't any cookies on the shelf.", 'So they buy a bag of candy.', 'The bread is NT$80, and the fruit is NT$250.', 'Each bottle of water is NT$20.', 'Mia is happy because her friends like candy a lot.'],
        qs: [
          { q: 'Why do Mia and her mom go to the supermarket?', opts: ['They need food for a picnic.', 'They want to see a movie.', 'Mia wants a new bag.', 'They need some books.'], a: 0, ev: 0, why: '第 1 句說星期六要野餐，所以去超市買野餐的東西。' },
          { q: 'How many bottles of water do they need?', opts: ['Six.', 'Two.', 'Five.', 'Twenty.'], a: 0, ev: 2, why: '第 3 句：six bottles of water。' },
          { q: "Why don't they buy cookies?", opts: ["The store doesn't have any.", "Mia doesn't like cookies.", 'The cookies are too expensive.', 'Her mom says no.'], a: 0, ev: 3, why: '第 4 句：架上沒有餅乾。' },
          { q: 'How much is the water in all?', opts: ['NT$120.', 'NT$20.', 'NT$100.', 'NT$140.'], a: 0, ev: 6, why: '一瓶 20 元，六瓶 6 × 20＝120 元。' }
        ] }
    ],
    patterns: ['how-many', 'how-much', 'how-much-un', 'which-like', 'which-one', 'would-you-like-some'],
    grammar: ['countable', 'plural']
  });
})();
