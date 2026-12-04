/* E8-6 國二英文單元包（2026-12-03）：en-g8b-u3 Let Me Do It Carefully、en-g8b-u4 When the Typhoon Comes。格式照 test/fixtures/g8a1-sample.js；人工內容全部原創。 */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  // ================= en-g8b-u3 Let Me Do It Carefully（副詞、副詞比較級最高級、使役動詞；農場與工作）=================
  let U = 'en-g8b-u3';
  G7.unit({
    id: U,
    grammar: ['g8b-adverb', 'g8b-causative'],
    gram: [
      { h: '形容詞變副詞', rules: ['副詞修飾動詞，放在動詞（或受詞）後面：She sings well.／He opens the gate slowly.', '一般加 ly：quick → quickly；子音＋y 改 ily：easy → easily；le 去 e 加 y：gentle → gently', '不變的：fast、hard、late、early（hardly、lately 是別的意思）', 'good 的副詞是 well', '名詞前面還是用形容詞：a careful worker'],
        ex: [{ en: 'The farmer feeds the goats carefully every morning.', zh: '農夫每天早上小心地餵山羊。' }, { en: 'My uncle works hard on his farm.', zh: '我叔叔在他的農場努力工作。' }], tip: '先找它修飾誰：修飾名詞用形容詞，修飾動詞用副詞。' },
      { h: '副詞的比較級和最高級', rules: ['短的副詞加 er／est：fast → faster → fastest、hard、early（y 改 ier）', '-ly 副詞前面加 more／most：carefully → more carefully → most carefully', '不規則：well → better → best、badly → worse → worst', '兩個比用 than；三個以上用 the＋最高級＋of／in'],
        ex: [{ en: 'The young worker repairs machines faster than his boss.', zh: '這個年輕工人修機器修得比他老闆快。' }, { en: 'Ben finished the job the most quickly of the three.', zh: '三個人裡面 Ben 最快做完工作。' }], tip: '-ly 結尾的副詞不加 er：說 more quickly，不說 quicklier。' },
      { h: '使役動詞 let／make／have', rules: ['let＋人＋原形：讓某人做（允許）', 'make＋人＋原形：要某人做（他不一定想做）', 'have＋人＋原形：叫某人做（請他去做）', '後面的動詞一律用原形，不加 to、不加 ing；let 的過去式還是 let'],
        ex: [{ en: 'The farmer lets the children feed the sheep on weekends.', zh: '農夫週末讓孩子們餵綿羊。' }, { en: 'Mom had me carry the eggs to the kitchen.', zh: '媽媽叫我把蛋拿到廚房。' }], tip: 'let／make／have 後面的人用受格（me、him、them），再接原形動詞。' }
    ],
    errs: [
      { wrong: 'He runs quick.', right: 'He runs quickly.', why: '修飾動詞 runs 要用副詞 quickly' },
      { wrong: 'She sings good.', right: 'She sings well.', why: 'good 是形容詞，副詞是 well' },
      { wrong: 'My mom let me to go out.', right: 'My mom let me go out.', why: 'let＋人＋原形動詞，不加 to' },
      { wrong: 'Tom runs more fast than Ben.', right: 'Tom runs faster than Ben.', why: 'fast 是短副詞，比較級是 faster' },
      { wrong: 'The boss made us worked late.', right: 'The boss made us work late.', why: 'make＋人＋原形；過去式只改 made，後面的動詞不改' }
    ],
    sents: [
      ...G7.gen.adverb({ unit: U, n: 10 }),
      ...G7.gen.advCompare({ unit: U, n: 10 }),
      ...G7.gen.causative({ unit: U, n: 10 }),
      ...G7.gen.compare({ unit: U, n: 3 }),
      S('s1', 'av', 'The farmer feeds the goats carefully every morning.', '農夫每天早上小心地餵山羊。', 'carefully', ['careful', 'care', 'cares'], '修飾動詞 feeds 用副詞：careful＋ly', 1),
      S('s2', 'av', 'My uncle works hard on his farm every day.', '我叔叔每天在他的農場努力工作。', 'hard', ['hardly', 'harder', 'hards'], 'hard 當副詞不加 ly；hardly 是「幾乎不」'),
      S('s3', 'av', 'Please handle the eggs gently.', '請輕輕地拿這些蛋。', 'gently', ['gentle', 'gentler', 'gentlely'], 'le 結尾去 e 加 y：gentle → gently', 1),
      S('s4', 'av', 'The little dog barks loudly at night.', '那隻小狗晚上叫得很大聲。', 'loudly', ['loud', 'louder', 'loudest'], '修飾動詞 barks 用副詞 loudly'),
      S('s5', 'ac', 'The young worker repairs machines faster than his boss.', '這個年輕工人修機器修得比他老闆快。', 'faster', ['fast', 'fastest', 'more fast'], '有 than → 比較級；fast 是短副詞 → faster', 1),
      S('s6', 'ac', 'Lily handles the baby goats more gently than her brother.', 'Lily 照顧小山羊比她哥哥溫柔。', 'gently', ['gentle', 'gentler', 'gentlest'], 'more 後面接副詞 gently（修飾動詞 handles）'),
      S('s7', 'ac', 'Ben finished the job the most quickly of the three.', '三個人裡面 Ben 最快做完工作。', 'most', ['more', 'much', 'very'], 'of the three → 最高級；-ly 副詞用 the most', 1),
      S('s8', 'ac', 'Our new helper speaks more politely than the old one.', '我們的新幫手說話比舊的那位有禮貌。', 'more', ['most', 'much', 'very'], '兩個人比、有 than → more politely'),
      S('s9', 'cs', 'The farmer lets the children feed the sheep on weekends.', '農夫週末讓孩子們餵綿羊。', 'feed', ['to feed', 'feeding', 'feeds'], 'let＋人＋原形動詞', 1),
      S('s10', 'cs', "The boss doesn't make the workers work on Sundays.", '老闆星期天不要求工人上班。', 'make', ['makes', 'made', 'making'], "doesn't 後面接原形 make"),
      S('s11', 'cs', 'Mom had me carry the eggs to the kitchen.', '媽媽叫我把蛋拿到廚房。', 'carry', ['to carry', 'carried', 'carrying'], 'have＋人＋原形；過去式只改 had', 1),
      S('s12', 'cs', 'Let me lift the heavy box for you.', '讓我幫你抬那個重箱子。', 'lift', ['to lift', 'lifting', 'lifts'], 'Let＋me＋原形動詞'),
      S('s13', 'rule', 'Workers here get fair pay and regular rest.', '這裡的工人有公平的薪水和固定的休息。', 'regular', ['regularly', 'regulars', 'regulary'], '名詞 rest 前面用形容詞 regular', 1),
      S('s14', 'rule', 'The boss treats every worker fairly.', '老闆公平地對待每一個工人。', 'fairly', ['fair', 'fairer', 'fairest'], '修飾動詞 treats 用副詞 fairly')
    ],
    replies: [
      ...G7.rep.simple({ unit: U, n: 8 }),
      ...G7.rep.pastIrr({ unit: U, n: 6 }),
      { key: 'r1', card: 'r1', q: 'How does your sister sing?', cue: '🎤 唱得很好', en: 'She sings very well.', wrong: ['She sings very good.', 'She sing very well.', 'She is sings very well.'], kind: 'w', why: '修飾動詞 sings 用副詞 well' },
      { key: 'r2', card: 'r2', q: 'Who gets up earlier, you or your brother?', cue: '👦 弟弟比較早', en: 'My brother does.', wrong: ['My brother is.', 'My brother did.', 'I do.'], kind: 'w', why: '問句動詞是 gets（現在式、第三人稱）→ My brother does.' },
      { key: 'r3', card: 'r3', q: 'Does your mother let you play games on weekdays?', cue: '❌ 不讓', en: "No, she doesn't.", wrong: ["No, she isn't.", "No, she don't.", 'Yes, she does.'], kind: 'n', why: 'Does 問句用 does／doesn\'t 回答' },
      { key: 'r4', card: 'r4', q: 'What did the farmer have you do?', cue: '🥚 撿雞蛋', en: 'He had me pick up the eggs.', wrong: ['He had me to pick up the eggs.', 'He had me picked up the eggs.', 'He had me picking up the eggs.'], kind: 'w', why: 'have＋人＋原形動詞' },
      { key: 'r5', card: 'r5', q: 'Can you do the job more carefully?', cue: '⭕ 可以', en: 'Yes, I can.', wrong: ['Yes, I do.', 'Yes, I am.', "No, I can't."], kind: 'y', why: 'Can 問句用 can 回答' },
      { key: 'r6', card: 'r6', q: 'Did the boss make you work late yesterday?', cue: '❌ 沒有', en: "No, he didn't.", wrong: ["No, he doesn't.", "No, he wasn't.", 'Yes, he did.'], kind: 'n', why: 'Did 問句用 did／didn\'t 回答' },
      { key: 'r7', card: 'r7', q: 'How fast does Ben run?', cue: '🏃 全班最快', en: 'He runs the fastest in our class.', wrong: ['He runs the most fast in our class.', 'He runs the faster in our class.', 'He run the fastest in our class.'], kind: 'w', why: 'fast 的最高級是 fastest；主詞 he → runs' }
    ],
    dialog: {
      lines: [
        { en: 'Good morning, Mr. Lin. Is there any work for me today?', zh: '林先生早安。今天有工作給我做嗎？' },
        { en: 'Yes, Kevin. Can you feed the goats first?', zh: '有，Kevin。你可以先餵山羊嗎？' },
        { en: 'Sure. How much food do they need?', zh: '好啊。牠們要吃多少？' },
        { en: 'One bowl each. Walk slowly near them, please.', zh: '每隻一碗。在牠們旁邊請慢慢走。' },
        { en: 'Why? Do they bite?', zh: '為什麼？牠們會咬人嗎？' },
        { en: 'No, but loud sounds make them nervous.', zh: '不會，可是大聲的聲音會讓牠們緊張。' },
        { en: 'OK. After that, can I help you pick tomatoes?', zh: '好。之後我可以幫你摘番茄嗎？' },
        { en: 'Sure, but pick them gently. They break easily.', zh: '可以，但要輕輕摘。它們很容易破。' },
        { en: 'No problem. I work more carefully than my brother.', zh: '沒問題。我做事比我哥哥小心。' },
        { en: "Great. I'll let you take some home after work.", zh: '太好了。下班後我讓你帶一些回家。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想請爸爸讓你騎他的腳踏車，你會說：', options: ['Please let me ride your bike.', 'Please let me to ride your bike.', 'Please let me riding your bike.', 'Please let me rode your bike.'], answer: 'Please let me ride your bike.', why: 'let＋人＋原形動詞' },
        { id: 'c2', prompt: '你想說妹妹跑得比你快，你會說：', options: ['My sister runs faster than I do.', 'My sister runs fast than I do.', 'My sister runs more fast than I do.', 'My sister run faster than I do.'], answer: 'My sister runs faster than I do.', why: 'fast 的比較級是 faster；主詞 my sister → runs' },
        { id: 'c3', prompt: 'How does Ben write?', sub: 'Ben 寫字寫得很小心，選出最適合的回答', options: ['He writes carefully.', 'He writes careful.', 'He careful writes.', 'He is write carefully.'], answer: 'He writes carefully.', why: '修飾動詞 writes 用副詞 carefully，放在動詞後面' }
      ]
    },
    read: [
      { n: 1, title: 'Help Wanted at Sunny Farm', body: ['Sunny Farm needs two summer helpers.', 'You work from seven to twelve, five days a week.', 'Our hens lay many eggs every morning.',
        'You collect the eggs and put them in boxes __(1)__.', 'You also feed the goats and clean their area.', 'We never make our helpers __(2)__ in the hot afternoon.',
        'Every helper gets free lunch and fair pay.', 'Helpers can take a short rest every hour.', 'Our farmer, Mrs. Chen, works hard and speaks kindly.',
        'She lets helpers __(3)__ fresh fruit after work.', 'You do not need to bring any tools.', 'We want someone careful, polite, and hard-working.',
        'Can you get up __(4)__ than most people?', 'Then call Mrs. Chen this week.'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['carefully', 'careful', 'care', 'more careful'], a: 0, ev: 3, why: '修飾動詞 put 用副詞 carefully' },
          { q: 'Which word goes in (2)?', opts: ['work', 'to work', 'working', 'worked'], a: 0, ev: 5, why: 'make＋人＋原形動詞' },
          { q: 'Which word goes in (3)?', opts: ['take', 'to take', 'taking', 'took'], a: 0, ev: 9, why: 'let＋人＋原形動詞' },
          { q: 'Which word goes in (4)?', opts: ['earlier', 'early', 'earliest', 'more early'], a: 0, ev: 12, why: '有 than → 比較級；early 改 y 為 ier → earlier' }] },
      { n: 2, title: 'Two Summer Jobs', body: ['Jenny wants a summer job, and she has two choices.', 'The first job is at a fruit shop in town.', 'Workers there work six hours a day and get two hundred dollars an hour.',
        'The boss is busy, so he often makes workers stay late.', 'The second job is at a farm near the river.', 'Workers there work four hours a day and get one hundred eighty dollars an hour.',
        'The farmer lets workers rest every hour and eat lunch for free.', 'It takes Jenny thirty minutes to ride her bike to the farm.', 'The shop is only ten minutes away.',
        'Jenny thinks about it for a day.', 'She likes the farm better because the farmer treats workers more fairly.', 'She does not mind the longer ride.'],
        qs: [{ q: 'How many hours a day do the farm workers work?', opts: ['Four hours.', 'Six hours.', 'Ten hours.', 'One hour.'], a: 0, ev: 5, why: '農場工人一天工作四小時。' },
          { q: 'What does the shop boss often do?', opts: ['He makes workers stay late.', 'He lets workers rest every hour.', 'He gives workers free lunch.', 'He pays workers more on Sundays.'], a: 0, ev: 3, why: '水果店老闆常常要工人留到很晚。' },
          { q: 'Which is true about the farm?', opts: ['Workers there can rest every hour.', "It is ten minutes from Jenny's home.", 'It pays more than the shop.', 'It is in town.'], a: 0, ev: 6, why: '農夫讓工人每小時休息一次。' },
          { q: 'Why does Jenny choose the farm?', opts: ['The farmer treats workers more fairly.', 'The pay is better.', 'It is near her home.', 'Her friends work there.'], a: 0, ev: 10, why: '她比較喜歡農場，因為農夫對工人比較公平。' }] },
      { n: 3, title: 'The Quiet Goose', body: ['There was a proud hen and a quiet goose on a small farm.', 'Every morning, the hen talked loudly about her eggs.', '"I work the hardest on this farm," she said.',
        'The goose never talked much, but she watched the gate every night.', 'One night, a fox came near the farm.', 'The hen was asleep, but the goose saw the fox right away.',
        'She shouted loudly and woke up the farmer.', 'The farmer ran out and chased the fox away.', 'All the hens were safe.',
        'The next morning, the farmer let the goose eat breakfast first.', 'He also gave her some extra corn.', 'The hen felt bad and spoke more quietly after that day.', 'Now she works quietly, too.'],
        qs: [{ q: 'What did the goose do every night?', opts: ['She watched the gate.', 'She sang songs.', 'She talked loudly.', 'She chased the fox.'], a: 0, ev: 3, why: '鵝不太說話，但每天晚上看守大門。' },
          { q: 'How did the goose wake up the farmer?', opts: ['She shouted loudly.', 'She ran into the house.', 'She broke the gate.', 'She sang quietly.'], a: 0, ev: 6, why: '她大聲叫，把農夫叫醒。' },
          { q: 'What did the farmer let the goose do?', opts: ['Eat breakfast first.', 'Sleep in the house.', 'Talk about her eggs.', 'Watch TV.'], a: 0, ev: 9, why: '隔天早上農夫讓鵝先吃早餐。' },
          { q: 'What does the story tell us?', opts: ['Quiet workers can be very helpful.', 'Loud hens work the hardest.', 'Foxes like the farm.', 'Farmers get up late.'], a: 0, ev: 11, why: '安靜做事的鵝救了大家，愛說大話的母雞後來也安靜做事。' }] }
    ]
  });

  // ================= en-g8b-u4 When the Typhoon Comes（感官動詞、should／must、if 條件句；颱風準備與安全）=================
  U = 'en-g8b-u4';
  G7.unit({
    id: U,
    grammar: ['g8b-causative', 'g8b-should-must', 'g8b-if'],
    gram: [
      { h: '感官動詞＋受詞＋原形／V-ing', rules: ['see／hear／watch／feel／notice＋受詞＋原形：看到／聽到整件事', 'see／hear／watch／feel／notice＋受詞＋V-ing：看到／聽到正在進行', '受詞用受格（him、her、them）；後面的動詞不加 to'],
        ex: [{ en: 'I heard the wind blow against the windows all night.', zh: '我整晚聽到風吹打窗戶。' }, { en: 'Mom noticed water coming under the door.', zh: '媽媽注意到水正從門下流進來。' }], tip: '感官動詞後面：原形＝整件事，V-ing＝正在做；兩種都不加 to。' },
      { h: 'should／must／mustn\'t', rules: ['should＋原形：應該（建議）；should not＝shouldn\'t：不應該', 'must＋原形：必須（規定）', 'mustn\'t＋原形：不准、禁止', 'don\'t have to：不必（跟 mustn\'t 意思不一樣）', '問句：Should we…? → Yes, we should.／No, we shouldn\'t.'],
        ex: [{ en: 'You must fill the water tank before the typhoon comes.', zh: '颱風來之前你必須把水塔裝滿。' }, { en: "You mustn't stand near the windows during strong wind.", zh: '強風的時候你不准站在窗戶旁邊。' }], tip: '助動詞後面一律原形：主詞是 he 也不加 s。' },
      { h: 'if 條件句', rules: ['If＋現在式, 主要子句用 will／can／祈使句', 'if 子句說未來也用現在式，不用 will', 'if 子句在前要加逗號；在後面不加'],
        ex: [{ en: 'If the power goes out, we will use the flashlight.', zh: '如果停電，我們就用手電筒。' }, { en: 'If the alarm rings, leave the building quickly.', zh: '如果警報響了，就快速離開大樓。' }], tip: '看到 if 先檢查：if 那半句不能有 will。' }
    ],
    errs: [
      { wrong: 'I heard him to sing.', right: 'I heard him sing.／I heard him singing.', why: '感官動詞＋受詞＋原形或 V-ing，不加 to' },
      { wrong: 'You must to stay home.', right: 'You must stay home.', why: 'must 後面直接接原形動詞' },
      { wrong: 'If it will rain tomorrow, we will stay home.', right: 'If it rains tomorrow, we will stay home.', why: 'if 子句說未來也用現在式' },
      { wrong: 'You should not goes out.', right: 'You should not go out.', why: 'should 後面接原形，不加 s' },
      { wrong: "You mustn't bring your raincoat.（想說「不必帶」）", right: "You don't have to bring your raincoat.", why: "mustn't 是「不准」；「不必」要用 don't have to" }
    ],
    sents: [
      ...G7.gen.perception({ unit: U, n: 8 }),
      ...G7.gen.modal({ unit: U, n: 10 }),
      ...G7.gen.ifClause({ unit: U, n: 10 }),
      ...G7.gen.future({ unit: U, n: 4 }),
      S('s1', 'md', 'We should keep a flashlight and a radio near the door.', '我們應該在門邊放一支手電筒和一台收音機。', 'keep', ['to keep', 'keeps', 'keeping'], 'should 後面接原形動詞', 1),
      S('s2', 'md', 'You must fill the water tank before the typhoon comes.', '颱風來之前你必須把水塔裝滿。', 'fill', ['to fill', 'fills', 'filled'], 'must 後面接原形動詞'),
      S('s3', 'md', "You mustn't stand near the windows during strong wind.", '強風的時候你不准站在窗戶旁邊。', "mustn't", ["don't have to", 'must', 'should'], '「不准」＝mustn\'t', 1),
      S('s4', 'md', 'We should tie the bikes to the fence.', '我們應該把腳踏車綁在圍籬上。', 'tie', ['to tie', 'ties', 'tied'], 'should 後面接原形動詞'),
      S('s5', 'md', 'Should we charge our phones tonight?', '我們今晚應該把手機充電嗎？', 'charge', ['to charge', 'charges', 'charging'], 'Should＋主詞＋原形？', 1),
      S('s6', 'md', 'Everyone must obey the safety rules at school.', '每個人在學校都必須遵守安全規則。', 'obey', ['obeys', 'to obey', 'obeying'], 'must 後面接原形；主詞 everyone 也不加 s'),
      S('s7', 'pe', 'I heard the wind blow against the windows all night.', '我整晚聽到風吹打窗戶。', 'blow', ['to blow', 'blows', 'blew'], 'hear＋受詞＋原形（不加 to、不改時態）', 1),
      S('s8', 'pe', 'Did you feel the house shaking last night?', '你昨晚有感覺到房子在搖嗎？', 'shaking', ['to shake', 'shakes', 'shook'], 'feel＋受詞＋V-ing＝感覺到正在…'),
      S('s9', 'pe', 'We watched the workers cut the branches on the road.', '我們看著工人鋸掉路上的樹枝。', 'cut', ['to cut', 'cuts', 'cutted'], 'watch＋受詞＋原形動詞', 1),
      S('s10', 'pe', 'Mom noticed water coming under the door.', '媽媽注意到水正從門下流進來。', 'coming', ['to come', 'comes', 'came'], 'notice＋受詞＋V-ing＝注意到正在…'),
      S('s11', 'if', 'If the alarm rings, leave the building quickly.', '如果警報響了，就快速離開大樓。', 'rings', ['will ring', 'ring', 'rang'], 'if 子句用現在式；主詞 the alarm → rings', 1),
      S('s12', 'if', 'If the power goes out, we will use the flashlight.', '如果停電，我們就用手電筒。', 'goes', ['will go', 'go', 'went'], 'if 子句說未來也用現在式'),
      S('s13', 'if', 'If a tree falls on the road, stay away from it.', '如果有樹倒在路上，就離它遠一點。', 'falls', ['will fall', 'fall', 'fell'], 'if 子句用現在式；主詞 a tree → falls', 1),
      S('s14', 'md', 'We should listen to the radio for typhoon information.', '我們應該聽收音機的颱風消息。', 'listen', ['to listen', 'listens', 'listening'], 'should 後面接原形動詞')
    ],
    replies: [
      ...G7.rep.modal({ unit: U, n: 8 }),
      ...G7.rep.future({ unit: U, n: 6 }),
      { key: 'r1', card: 'r1', q: 'What should we do before the typhoon comes?', cue: '🛒 買水和食物', en: 'We should buy water and food.', wrong: ['We should buys water and food.', 'We should to buy water and food.', 'We must buying water and food.'], kind: 'w', why: 'should 後面接原形動詞' },
      { key: 'r2', card: 'r2', q: 'Must we stay inside during the typhoon?', cue: '⭕ 必須', en: 'Yes, we must.', wrong: ['Yes, we do.', 'Yes, we are.', "No, we don't have to."], kind: 'y', why: 'Must 問句用 must 回答' },
      { key: 'r3', card: 'r3', q: 'Did you hear the thunder last night?', cue: '⭕ 有', en: 'Yes, I did.', wrong: ['Yes, I was.', 'Yes, I do.', "No, I didn't."], kind: 'y', why: 'Did 問句用 did 回答' },
      { key: 'r4', card: 'r4', q: 'What will you do if the power goes out?', cue: '🕯️ 點蠟燭', en: 'I will light a candle.', wrong: ['I will lighting a candle.', 'I will to light a candle.', 'I lights a candle.'], kind: 'w', why: 'will 後面接原形動詞' },
      { key: 'r5', card: 'r5', q: 'Can we go to the beach this afternoon?', cue: '❌ 不行（颱風要來）', en: "No, we can't. A typhoon is coming.", wrong: ["No, we don't. A typhoon is coming.", 'Yes, we can. A typhoon is coming.', "No, we can't. A typhoon are coming."], kind: 'n', why: 'Can 問句用 can／can\'t 回答' },
      { key: 'r6', card: 'r6', q: 'What did you see your father do?', cue: '🚲 把腳踏車搬進來', en: 'I saw him move the bikes inside.', wrong: ['I saw him to move the bikes inside.', 'I saw he move the bikes inside.', 'I saw him moved the bikes inside.'], kind: 'w', why: 'see＋受詞（him）＋原形動詞' }
    ],
    dialog: {
      lines: [
        { en: 'Mom, I can hear the wind blowing hard outside.', zh: '媽，我聽得到外面風吹得很大。' },
        { en: 'Yes. A strong typhoon is coming tonight.', zh: '對。今晚有強烈颱風要來。' },
        { en: 'Should we go to the store now?', zh: '我們應該現在去商店嗎？' },
        { en: 'Yes, we should. We need water, bread, and candles.', zh: '對，應該去。我們需要水、麵包和蠟燭。' },
        { en: 'What about the flower pots outside?', zh: '那外面的盆栽呢？' },
        { en: 'Your dad must bring them in first.', zh: '你爸爸必須先把它們搬進來。' },
        { en: 'Can I help him?', zh: '我可以幫他嗎？' },
        { en: "Sure, but you mustn't stand under the trees.", zh: '可以，但你不准站在樹下。' },
        { en: 'OK. If the power goes out, where is the flashlight?', zh: '好。如果停電，手電筒在哪裡？' },
        { en: "It's in the kitchen. Let's check it now.", zh: '在廚房。我們現在去檢查一下。' }
      ],
      choose: [
        { id: 'c1', prompt: '颱風天你想提醒弟弟不准去河邊，你會說：', options: ["You mustn't go near the river.", 'You must go near the river.', "You don't have to go near the river.", "You mustn't going near the river."], answer: "You mustn't go near the river.", why: '「不准」＝mustn\'t＋原形動詞' },
        { id: 'c2', prompt: '你想說「如果明天下雨，我們就待在家」，你會說：', options: ['If it rains tomorrow, we will stay home.', 'If it will rain tomorrow, we will stay home.', 'If it rained tomorrow, we will stay home.', 'If it raining tomorrow, we will stay home.'], answer: 'If it rains tomorrow, we will stay home.', why: 'if 子句說未來也用現在式 rains' },
        { id: 'c3', prompt: 'Did you hear the door close?', sub: '你有聽到門被風吹關上，選出最適合的回答', options: ['Yes, I heard it close.', 'Yes, I heard it to close.', 'Yes, I heard it closes.', 'Yes, I hear it closed.'], answer: 'Yes, I heard it close.', why: 'hear＋受詞＋原形動詞' }
      ]
    },
    read: [
      { n: 1, title: 'Typhoon Notice from the School', body: ['Dear students and parents,', 'A strong typhoon is likely to arrive on Sunday night.', 'If the city __(1)__ classes on Monday, we will send you a message.',
        'Please watch the TV news for the latest information.', 'Before the storm comes, you __(2)__ check your windows and doors.', 'Bring bikes and flower pots inside.',
        'Keep a flashlight, a radio, and enough water at home.', 'During the typhoon, students __(3)__ play by the sea or the river.', 'Stay inside and stay calm.',
        'If you hear the wind __(4)__ hard, keep away from the windows.', 'After the storm, do not touch any cables on the ground.', 'Tell a teacher if you see any damage at school.',
        'Stay safe, everyone!', 'Principal Wang'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['stops', 'will stop', 'stop', 'stopped'], a: 0, ev: 2, why: 'if 子句說未來也用現在式；主詞 the city → stops' },
          { q: 'Which word goes in (2)?', opts: ['should', 'shoulds', 'to', 'are'], a: 0, ev: 4, why: 'should＋原形 check：應該檢查' },
          { q: 'Which word goes in (3)?', opts: ["mustn't", 'must', 'should', 'have to'], a: 0, ev: 7, why: '颱風天不准去海邊或河邊 → mustn\'t' },
          { q: 'Which word goes in (4)?', opts: ['blow', 'to blow', 'blows', 'blew'], a: 0, ev: 9, why: 'hear＋受詞＋原形動詞' }] },
      { n: 2, title: 'Typhoon Report for Four Areas', body: ['Here is the typhoon report for this evening.', 'In the north, the wind is strong, and the rain is heavy.', 'Schools and offices there close tomorrow.',
        'In the east, the rain is the heaviest.', 'People near the mountains must watch out for mud and falling rocks.', 'In the middle, there is some rain but only a little wind.',
        'Schools there stay open, but you should take a raincoat.', 'In the south, the weather is cloudy, and the waves are big.', 'Fishing boats must not go out to sea.',
        'If the typhoon moves faster, the report will change.', 'Everyone should charge their phones tonight.', 'Listen to the next broadcast at nine.', 'Stay safe and help your neighbors.'],
        qs: [{ q: 'Where is the rain the heaviest?', opts: ['In the east.', 'In the north.', 'In the middle.', 'In the south.'], a: 0, ev: 3, why: '東部的雨最大。' },
          { q: 'What must people near the mountains watch out for?', opts: ['Mud and falling rocks.', 'Big waves.', 'Heavy snow.', 'Fishing boats.'], a: 0, ev: 4, why: '山邊的人要小心土石和落石。' },
          { q: 'Which is true about schools in the middle?', opts: ['They stay open.', 'They close tomorrow.', 'They close at nine.', 'They are near the sea.'], a: 0, ev: 6, why: '中部的學校照常上課，但要帶雨衣。' },
          { q: 'What will happen if the typhoon moves faster?', opts: ['The report will change.', 'The rain will stop.', 'The sea will be calm.', 'The boats will go out.'], a: 0, ev: 9, why: '颱風如果走得比較快，報告就會改。' }] },
      { n: 3, title: 'Moving to a Safe Place', body: ['Sometimes heavy rain makes the hills near a village dangerous.', 'Then the village leader may ask families to move to a safe place.', 'Here are the steps.',
        'First, listen to the leader and stay calm.', 'Second, take your safety bag.', 'It should have water, food, a flashlight, and some medicine.',
        'Third, turn off the gas and the power before you leave.', 'Next, walk with your family to the school gym.', 'You must not go near the stream on the way.',
        'Older people and small children should walk in the middle of the group.', 'At the gym, tell the workers your name.',
        'You can go home after the rain stops and the hills are safe again.', 'If everyone follows these steps, the whole village can stay safe.'],
        qs: [{ q: 'What should be in the safety bag?', opts: ['Water, food, a flashlight, and medicine.', 'Books and toys.', 'A TV and a computer.', 'Plants and flowers.'], a: 0, ev: 5, why: '安全包裡應該有水、食物、手電筒和一些藥。' },
          { q: 'What must people do before they leave home?', opts: ['Turn off the gas and the power.', 'Open all the windows.', 'Call their friends.', 'Go to the stream.'], a: 0, ev: 6, why: '離開前要關掉瓦斯和電。' },
          { q: 'Where should small children walk?', opts: ['In the middle of the group.', 'At the front alone.', 'Near the stream.', 'Behind the gym.'], a: 0, ev: 9, why: '老人和小孩應該走在隊伍中間。' },
          { q: 'When can people go home?', opts: ['After the rain stops and the hills are safe.', 'When they feel hungry.', 'Before they get to the gym.', 'When the stream is high.'], a: 0, ev: 11, why: '雨停、山坡安全了才可以回家。' }] }
    ]
  });
})();
