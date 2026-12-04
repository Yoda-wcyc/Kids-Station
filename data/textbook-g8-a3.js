/* E8-4 國二英文單元包（2026-12-03）：en-g8a-u5 Which Way to the Station?、en-g8a-u6 Plans for the Weekend Market。格式照 test/fixtures/g8a1-sample.js；人工內容全部原創。 */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  // ===================== en-g8a-u5 Which Way to the Station?（問路、指路、交通方式；u5 還沒教未來式）=====================
  const U5 = 'en-g8a-u5';
  G7.unit({
    id: U5,
    grammar: ['place'],
    gram: [
      { h: '交通方式：take／ride／drive／by／on foot', rules: ['take＋a／the＋交通工具：take a bus、take the MRT、take a taxi', 'ride＋a／my＋腳踏車或機車：ride a bike、ride his scooter', 'drive＋(人)＋to 地方：My dad drives me to school.', '＝go to 地方＋by＋交通工具（by 後面不加 a／the）：by bus、by train', '走路：walk to 地方＝go to 地方 on foot（不說 by foot）'],
        ex: [{ en: 'Ben takes the MRT to the zoo.', zh: 'Ben 搭捷運去動物園。' }, { en: 'My aunt goes to work on foot.', zh: '我阿姨走路去上班。' }], tip: 'by 後面只放交通工具本身；前面用 take／ride，就要加 a、the 或 my。' },
      { h: '問路和指路', rules: ['問路：How can／do I get to＋地方？／Where is＋地方？／Which bus goes to＋地方？', '直走：Go straight (two blocks).／Walk along this street.', '轉彎：Turn left／right at the first／second corner.（第幾個用序數，前面加 the）', '到了：It is on your left／right.／You can see it in front of you.'],
        ex: [{ en: 'Go straight one block and turn right.', zh: '直走一條街，然後右轉。' }, { en: 'The bank is on your left.', zh: '銀行在你的左手邊。' }], tip: '指路照順序說：先直走，再轉彎，最後說在哪一邊。' },
      { h: '地點介系詞', rules: ['next to＝在…旁邊、across from＝在…對面', 'between A and B＝在 A 和 B 中間', 'in front of＝在…前面、behind＝在…後面', 'on the corner of A and B＝在 A 和 B 的轉角'],
        ex: [{ en: 'The post office is across from the park.', zh: '郵局在公園對面。' }], tip: 'next to、across from 的 to、from 不能少。' }
    ],
    errs: [
      { wrong: 'I go to school by foot.', right: 'I go to school on foot.／I walk to school.', why: '走路用 on foot，不說 by foot' },
      { wrong: 'We take bus to the museum.', right: 'We take a bus to the museum.／We go to the museum by bus.', why: 'take 後面要 a／the＋交通工具；by 後面才不加' },
      { wrong: 'Turn left at second corner.', right: 'Turn left at the second corner.', why: '第幾個（序數）前面要加 the' },
      { wrong: 'How can I go the station?', right: 'How can I get to the station?', why: '到一個地方是 get to／go to，to 不能省' },
      { wrong: 'The bank is next the post office.', right: 'The bank is next to the post office.', why: '「在…旁邊」是 next to，to 不能少' }
    ],
    sents: [
      ...G7.gen.direction({ unit: U5, n: 24 }),
      ...G7.gen.howGo({ unit: U5, n: 10 }),
      // 交通方式調查（6 句）
      S('s1', 'trn', 'Fifteen students in our class come to school by bus.', '我們班有十五個學生搭公車上學。', 'by', ['on', 'in', 'with'], 'by＋交通工具（不加 a／the）', 1),
      S('s2', 'trn', 'Eight students ride their bikes to school.', '八個學生騎腳踏車上學。', 'ride', ['rides', 'riding', 'drive'], '主詞複數 → 原形 ride；騎腳踏車用 ride'),
      S('s3', 'trn', 'Six students walk to school with their friends.', '六個學生跟朋友走路上學。', 'walk', ['walks', 'walking', 'foot'], '主詞複數 → walk', 1),
      S('s4', 'trn', 'Their parents drive four students to school.', '有四個學生是爸媽開車載來上學。', 'drive', ['drives', 'driving', 'rides'], '主詞 their parents 複數 → drive；開車用 drive'),
      S('s5', 'trn', 'Two students take the MRT and then walk a short way.', '兩個學生搭捷運，然後再走一小段路。', 'the', ['by', 'on', 'in'], 'take＋the＋交通工具'),
      S('s6', 'trn', 'No students in our class come to school by taxi.', '我們班沒有學生搭計程車上學。', 'come', ['comes', 'coming', 'to come'], 'No students 是複數 → come'),
      // 指路、地點
      S('s7', 'dir', 'Walk along Main Street and turn right at the bakery.', '沿著 Main 街走，在麵包店右轉。', 'along', ['among', 'between', 'under'], 'along＝沿著（街、河）', 1),
      S('s8', 'dir', 'Our post office is across from a fire station.', '我們的郵局在一間消防局對面。', 'from', ['to', 'of', 'at'], '「在…對面」＝across from'),
      S('s9', 'dir', 'The bookstore is between the bank and the drugstore.', '書店在銀行和藥局中間。', 'and', ['or', 'to', 'but'], 'between A and B', 1),
      S('s10', 'dir', 'Excuse me. Which bus goes to the night market?', '不好意思，哪一班公車到夜市？', 'Which', ['Who', 'Whose', 'How'], '問「哪一班」公車 → Which＋名詞', 1),
      S('s11', 'dir', 'Get off the bus at the third stop.', '在第三站下公車。', 'third', ['three', 'thirteen', 'thirty'], '第三站＝the third stop（序數）'),
      S('s12', 'dir', 'The museum is on the corner of Park Road and First Street.', '博物館在公園路和第一街的轉角。', 'corner', ['corners', 'side', 'front'], 'on the corner of A and B＝在 A 和 B 的轉角'),
      S('s13', 'dir', 'Cross the street, and you can see the mall in front of you.', '過馬路，你就會看到購物中心在你前面。', 'front', ['face', 'side', 'back'], 'in front of＝在…前面', 1),
      S('s14', 'trn', 'We took a train to Hualien last summer.', '我們去年夏天搭火車去花蓮。', 'took', ['take', 'takes', 'taking'], 'last summer 是過去 → take 的過去式 took')
    ],
    replies: [
      ...G7.rep.howGo({ unit: U5, n: 10 }),
      { key: 'r1', card: 'r1', q: 'How does your uncle get to his office?', cue: '🚗 開車', en: 'He drives to his office.', wrong: ['He drive to his office.', 'He goes to his office by a car.', 'Yes, he does.'], kind: 'w', why: '主詞 he → drives；by 後面不加 a' },
      { key: 'r2', card: 'r2', q: 'How can I get to City Zoo?', cue: '🚇 搭捷運', en: 'You can take the MRT.', wrong: ['You can take MRT.', 'You can by the MRT.', 'Yes, you can.'], kind: 'w', why: 'take＋the＋交通工具' },
      { key: 'r3', card: 'r3', q: 'Is the bank near here?', cue: '⭕ 是（在下一個路口）', en: 'Yes, it is. It is at the next corner.', wrong: ['Yes, it does. It is at the next corner.', "No, it isn't.", 'Yes, it is. It is on next corner.'], kind: 'y', why: 'Is 問句用 is 回答；路口用 at the corner' },
      { key: 'r4', card: 'r4', q: 'Where is the drugstore?', cue: '🏦 在銀行對面', en: 'It is across from the bank.', wrong: ['It is across to the bank.', 'It is next the bank.', 'It is across the bank from.'], kind: 'w', why: '「在…對面」＝across from' },
      { key: 'r5', card: 'r5', q: 'Do you walk to school?', cue: '❌ 不是（騎腳踏車）', en: "No, I don't. I ride my bike.", wrong: ["No, I'm not. I ride my bike.", 'Yes, I do. I ride my bike.', "No, I don't. I ride by my bike."], kind: 'n', why: 'Do 問句用 don\'t 回答；ride my bike 不加 by' },
      { key: 'r6', card: 'r6', q: 'Which bus goes to the museum?', cue: '🚌 5 號公車', en: 'You can take Bus 5.', wrong: ['You can take by Bus 5.', 'You can taking Bus 5.', 'Yes, you can.'], kind: 'w', why: 'take＋公車號碼；can 後面接原形' }
    ],
    dialog: {
      lines: [
        { en: 'Excuse me. I am looking for the city museum.', zh: '不好意思，我在找市立博物館。' },
        { en: 'Oh, it is not far from here. You can walk there.', zh: '喔，離這裡不遠，你可以走過去。' },
        { en: 'Great. Which way do I go?', zh: '太好了。我要往哪邊走？' },
        { en: 'Go straight along this road for two blocks.', zh: '沿著這條路直走兩條街。' },
        { en: 'Then turn left at the flower shop.', zh: '然後在花店左轉。' },
        { en: 'Left at the flower shop. And then?', zh: '在花店左轉。然後呢？' },
        { en: 'Walk one more block. The museum is on your right.', zh: '再走一條街，博物館就在你的右手邊。' },
        { en: 'Is it next to the library?', zh: '它在圖書館旁邊嗎？' },
        { en: 'No, it is across from the library, behind a big tree.', zh: '不是，它在圖書館對面，在一棵大樹後面。' },
        { en: 'Thank you so much. Have a nice day!', zh: '非常謝謝你，祝你有美好的一天！' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問路人怎麼到火車站，你會說：', options: ['How can I get to the train station?', 'How can I go the train station?', 'How can I get the train station?', 'How can I arrive the train station?'], answer: 'How can I get to the train station?', why: '問路：How can I get to＋地方？to 不能省' },
        { id: 'c2', prompt: '你要告訴朋友「在第二個路口右轉」，你會說：', options: ['Turn right at the second corner.', 'Turn right at second corner.', 'Turn right at the two corner.', 'Turn right in the second corners.'], answer: 'Turn right at the second corner.', why: '第二個＝the second（序數前面加 the）' },
        { id: 'c3', prompt: 'How do you go to school?', sub: '你每天走路上學，選出最適合的回答', options: ['I go to school on foot.', 'I go to school by foot.', 'I go to school by walk.', 'I take foot to school.'], answer: 'I go to school on foot.', why: '走路＝on foot（不說 by foot）' }
      ]
    },
    read: [
      { n: 1, title: 'Welcome to Hualien Station', body: ['Welcome to Hualien Train Station!', 'Here is some help for visitors.', 'There are two gates at this station.', 'The ticket office is next __(1)__ the east gate.',
        'City buses stop in front of the east gate.', 'You can take Bus 301 to the beach, or you can go there __(2)__ taxi.', 'Taxis wait across __(3)__ the north gate.', 'Do you want to ride a bike?',
        'The bike shop is between the north gate and a small bakery.', 'Many visitors ride bikes along the river.', 'A bike is NT$200 for a day.', 'The visitor center is on the __(4)__ floor.',
        'The people there can give you a free map of the city.', 'Have a great trip in Hualien!'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['to', 'from', 'of', 'at'], a: 0, ev: 3, why: '「在…旁邊」＝next to' },
          { q: 'Which word goes in (2)?', opts: ['by', 'on', 'in', 'with'], a: 0, ev: 5, why: 'by＋交通工具（by taxi，不加 a）' },
          { q: 'Which word goes in (3)?', opts: ['from', 'to', 'of', 'at'], a: 0, ev: 6, why: '「在…對面」＝across from' },
          { q: 'Which word goes in (4)?', opts: ['second', 'two', 'twelve', 'twenty'], a: 0, ev: 11, why: '幾樓用序數：the second floor＝二樓' }] },
      { n: 2, title: "The Way to Grandma's House", body: ["Lily, here is the way to Grandma's new house.", 'First, walk to the bus stop in front of our school.', 'Take Bus 12 and get off at the fifth stop, City Park.',
        'Cross the street at the traffic light.', 'Then walk along Green Road for two blocks.', 'Turn right at the second corner.', 'You can see a bakery and a small post office there.',
        "Grandma's house is between them.", 'The house is white, and its door is red.', 'Her dog Lucky is often in the front yard, so be careful.', "Grandma's phone number is on the back of this note.",
        'Please call her before you get on the bus.', 'She can meet you at the bus stop.', 'Love, Mom'],
        qs: [{ q: 'Where does Lily get on the bus?', opts: ['In front of her school.', 'At City Park.', 'Next to the bakery.', 'On Green Road.'], a: 0, ev: 1, why: '第 2 句：走到學校前面的公車站搭車。' },
          { q: 'Where does Lily get off the bus?', opts: ['At City Park.', 'At her school.', 'At the post office.', "At Grandma's house."], a: 0, ev: 2, why: '第 3 句：在第五站 City Park 下車。' },
          { q: "Where is Grandma's house?", opts: ['Between a bakery and a post office.', 'Across from the school.', 'Behind the park.', 'Next to the traffic light.'], a: 0, ev: 7, why: '第 7、8 句：麵包店和郵局中間就是奶奶家。' },
          { q: 'Why does Mom say "be careful"?', opts: ["Grandma's dog is often in the yard.", 'The bus is very fast.', 'The street has no traffic light.', 'Grandma is often not at home.'], a: 0, ev: 9, why: '第 10 句：狗常常在前院，所以要小心。' }] },
      { n: 3, title: 'Our Trip to Tainan', body: ['Last weekend, my class took a trip to Tainan.', 'We met at Taipei Main Station at seven in the morning.', 'We took a fast train, and it was very clean.',
        'From Tainan Station, we rode bikes to an old temple.', 'The temple is across from a big park.', 'Our teacher told us some stories about it.', 'At noon, we walked to a busy street for lunch.',
        'There were many food stands along the street.', 'I ate rice with fish, and my friend Amy had noodles.', 'In the afternoon, we took a bus to the beach.',
        'We played on the beach until five o\'clock.', 'We came back to Taipei by train that night.', 'I was very tired, but it was a wonderful day.'],
        qs: [{ q: 'How did the class get to the temple?', opts: ['By bike.', 'By bus.', 'On foot.', 'By taxi.'], a: 0, ev: 3, why: '第 4 句：從台南車站騎腳踏車到老廟。' },
          { q: 'Where is the temple?', opts: ['Across from a big park.', 'Next to the station.', 'On a busy street.', 'Near the beach.'], a: 0, ev: 4, why: '第 5 句：廟在一個大公園對面。' },
          { q: 'What did Amy eat for lunch?', opts: ['Noodles.', 'Rice with fish.', 'Bread.', 'Ice cream.'], a: 0, ev: 8, why: '第 9 句：Amy 吃麵（had noodles）。' },
          { q: 'What did the class do in the afternoon?', opts: ['They went to the beach by bus.', 'They rode bikes to a temple.', 'They walked to a busy street.', 'They took a train to Taipei.'], a: 0, ev: 9, why: '第 10 句：下午搭公車去海邊。' }] }
    ]
  });

  // ===================== en-g8a-u6 Plans for the Weekend Market（未來式 will／be going to、花費 spend／cost／pay／take）=====================
  const U6 = 'en-g8a-u6';
  G7.unit({
    id: U6,
    grammar: ['future', 'g8a-spend'],
    gram: [
      { h: '未來式：will 和 be going to', rules: ['will＋原形動詞：I will help you.（否定 won\'t＝will not）', 'be going to＋原形：主詞配 am／is／are：She is going to sell cookies.', '問句：Will you…? → Yes, I will.／No, I won\'t.；Are you going to…? → Yes, I am.／No, I\'m not.', '常配的時間：tomorrow、next Saturday、this weekend、tonight、in two days'],
        ex: [{ en: 'We will open our stand at nine.', zh: '我們九點會開攤。' }, { en: 'Lily is going to sell paper flowers.', zh: 'Lily 打算賣紙花。' }], tip: 'will 和 going to 後面都只接原形；兩個不要疊在一起用。' },
      { h: '花費：spend／cost／pay／take', rules: ['人 spend 錢 on 東西：I spent NT$200 on a book.', '人 spend 時間＋V-ing：She spends an hour making cookies.', '東西 cost 人 錢：The book cost me NT$200.（cost 過去式還是 cost）', '人 pay 錢 for 東西：I paid NT$200 for the book.', 'It takes 人 時間 to V：It takes me ten minutes to walk there.', '問錢 How much…?；問時間 How long…?'],
        ex: [{ en: 'Dad paid NT$120 for the fruit.', zh: '爸爸買水果付了 120 元。' }, { en: 'It took us an hour to clean the room.', zh: '我們花了一個小時打掃房間。' }], tip: '主詞是人 → spend／pay；主詞是東西 → cost；主詞是 It、講時間 → take。' },
      { h: 'a pair of 和價錢', rules: ['a pair of＋複數名詞：a pair of shoes、two pairs of socks', 'a pair of… 當主詞配單數：This pair of gloves is NT$150.', '現在的價錢：How much is／are…?；過去花了多少：How much did … cost?'],
        ex: [{ en: 'I bought two pairs of socks.', zh: '我買了兩雙襪子。' }], tip: '幾雙改的是 pair（pairs），後面的 socks 本來就是複數。' }
    ],
    errs: [
      { wrong: 'I will going to sell my old books.', right: 'I will sell my old books.／I am going to sell my old books.', why: 'will 和 be going to 選一個用，不能疊' },
      { wrong: 'She is going to buys a cap.', right: 'She is going to buy a cap.', why: 'be going to 後面接原形' },
      { wrong: 'It costs me two hours to make the cookies.', right: 'It takes me two hours to make the cookies.', why: '花時間用 take；cost 是東西花了多少錢' },
      { wrong: 'I spent NT$300 to buy this bag.', right: 'I spent NT$300 on this bag.／I paid NT$300 for this bag.', why: 'spend 錢 on＋東西（不說 spend 錢 to V）' },
      { wrong: 'Will you come with us? Yes, I do.', right: 'Will you come with us? Yes, I will.', why: 'Will 問句用 will／won\'t 回答' }
    ],
    sents: [
      ...G7.gen.future({ unit: U6, n: 22 }),
      ...G7.gen.spend({ unit: U6, n: 14 }),
      // 週末計畫（6 句）
      S('s1', 'fut', 'Our class is going to have a stand at the weekend market.', '我們班打算在週末市集擺一個攤位。', 'have', ['has', 'having', 'had'], 'be going to＋原形', 1),
      S('s2', 'fut', 'Amy and Ben will make lemon juice on Saturday morning.', 'Amy 和 Ben 星期六早上會做檸檬汁。', 'make', ['makes', 'making', 'made'], 'will＋原形'),
      S('s3', 'fut', 'Kevin is going to bring his old picture books.', 'Kevin 打算帶他的舊圖畫書來。', 'is', ['are', 'am', 'be'], '主詞 Kevin 單數 → is going to', 1),
      S('s4', 'fut', 'I will draw a big sign for our stand.', '我會替我們的攤位畫一個大招牌。', 'will', ['am', 'do', 'was'], '後面是原形 draw → will'),
      S('s5', 'fut', 'We are not going to sell any food after four.', '四點以後我們不打算賣任何食物。', 'not', ['no', "don't", "aren't"], 'be going to 的否定：are not going to', 1),
      S('s6', 'fut', 'Our teacher will give the money to the school library.', '老師會把錢交給學校圖書館。', 'give', ['gives', 'giving', 'gave'], 'will＋原形'),
      // 花費
      S('s7', 'spd', 'Mom spent NT$450 on two pairs of gloves.', '媽媽花了 450 元買兩雙手套。', 'on', ['for', 'to', 'at'], '人 spend 錢 on＋東西', 1),
      S('s8', 'spd', 'This pair of socks cost me only NT$60.', '這雙襪子只花了我 60 元。', 'cost', ['spent', 'paid', 'took'], '主詞是東西 → cost'),
      S('s9', 'spd', 'Dad paid NT$120 for a bag of fresh fruit.', '爸爸買一袋新鮮水果付了 120 元。', 'for', ['on', 'to', 'at'], '人 pay 錢 for＋東西', 1),
      S('s10', 'spd', 'It took us an hour to set up the stand.', '我們花了一個小時把攤位搭好。', 'took', ['spent', 'cost', 'paid'], '花時間：It took＋人＋時間＋to V'),
      S('s11', 'spd', 'Lily spends a lot of time making paper flowers.', 'Lily 花很多時間做紙花。', 'making', ['make', 'to make', 'made'], '人 spend 時間＋V-ing', 1),
      S('s12', 'spd', 'How much does this cap cost?', '這頂帽子多少錢？', 'much', ['many', 'long', 'often'], '問錢 → How much'),
      S('s13', 'spd', 'How long will it take to walk to the market?', '走路到市集要花多久？', 'long', ['much', 'many', 'often'], '問時間 → How long', 1)
    ],
    replies: [
      ...G7.rep.future({ unit: U6, n: 10 }),
      ...G7.rep.spend({ unit: U6, n: 6 }),
      { key: 'r1', card: 'r1', q: 'What are you going to buy at the market?', cue: '🧤 一雙手套', en: 'I am going to buy a pair of gloves.', wrong: ['I am going to buying a pair of gloves.', 'I going to buy a pair of gloves.', 'I will going to buy a pair of gloves.'], kind: 'w', why: 'be going to＋原形；will 和 going to 不疊' },
      { key: 'r2', card: 'r2', q: 'Will your sister come with us?', cue: '❌ 不會', en: "No, she won't.", wrong: ["No, she doesn't.", "No, she isn't.", 'Yes, she will.'], kind: 'n', why: "Will 問句用 won't 回答" },
      { key: 'r3', card: 'r3', q: 'How much did the bag cost?', cue: '💲 300 元', en: 'It cost NT$300.', wrong: ['It spent NT$300.', 'It paid NT$300.', 'It costed NT$300.'], kind: 'w', why: '東西 cost 錢；cost 的過去式還是 cost' },
      { key: 'r4', card: 'r4', q: 'How long does it take Ben to walk to the market?', cue: '⏰ 二十分鐘', en: 'It takes him twenty minutes.', wrong: ['It takes him twenty minute.', 'It spends him twenty minutes.', 'It costs him twenty minutes.'], kind: 'w', why: '花時間：It takes＋人＋時間' },
      { key: 'r5', card: 'r5', q: 'How much money did you spend on the toys?', cue: '💲 500 元', en: 'I spent NT$500 on them.', wrong: ['I spent NT$500 for them.', 'I spent NT$500 to them.', 'I cost NT$500 on them.'], kind: 'w', why: '人 spend 錢 on＋東西' },
      { key: 'r6', card: 'r6', q: 'Are you going to sell your old bike?', cue: '⭕ 是', en: 'Yes, I am.', wrong: ['Yes, I do.', 'Yes, I going.', "No, I'm not."], kind: 'y', why: 'Are you going to…? 用 be 動詞回答' }
    ],
    dialog: {
      lines: [
        { en: 'Good morning! How much are these gloves?', zh: '早安！這些手套多少錢？' },
        { en: 'They are NT$250 a pair. My grandma made them.', zh: '一雙 250 元，是我奶奶做的。' },
        { en: 'They are nice. I will take two pairs.', zh: '很好看，我要買兩雙。' },
        { en: 'One pair is for me, and one is for my brother.', zh: '一雙給我，一雙給我弟弟。' },
        { en: 'Great. Two pairs are NT$500.', zh: '好的，兩雙 500 元。' },
        { en: 'Can I pay NT$450 for them?', zh: '我可以付 450 元就好嗎？' },
        { en: "Sorry, I can't. But I am going to give you a free cap.", zh: '抱歉，不行。不過我會送你一頂帽子。' },
        { en: 'Really? Thank you! Here is NT$500.', zh: '真的嗎？謝謝！這裡是 500 元。' },
        { en: 'Thanks. Will you come back next Saturday?', zh: '謝謝。你下星期六還會來嗎？' },
        { en: 'Yes, I will. My brother is going to come, too.', zh: '會，我弟弟也會一起來。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想問老闆這頂帽子多少錢，你會說：', options: ['How much is this cap?', 'How many is this cap?', 'How much are this cap?', 'How long is this cap?'], answer: 'How much is this cap?', why: '問價錢 How much；一頂帽子 → is' },
        { id: 'c2', prompt: '你打算明天去市集，你會說：', options: ['I am going to go to the market tomorrow.', 'I am going to went to the market tomorrow.', 'I will going to the market tomorrow.', 'I going to go to the market tomorrow.'], answer: 'I am going to go to the market tomorrow.', why: 'be going to＋原形 go；am 不能少' },
        { id: 'c3', prompt: 'How long did it take you to make the cookies?', sub: '你花了兩個小時，選出最適合的回答', options: ['It took me two hours.', 'It cost me two hours.', 'It spent me two hours.', 'It took me two hour.'], answer: 'It took me two hours.', why: '花時間：It took＋人＋時間；兩個小時 hours 加 s' }
      ]
    },
    read: [
      { n: 1, title: "Mia's Receipt", gloss: { receipt: '收據' }, body: ['Last Sunday, Mia went to the weekend market with her aunt.', 'She __(1)__ NT$600 on three things there.', 'Here is her receipt.',
        'A pair of socks: NT$90.', 'A small plant: NT$260.', 'A box of cookies: NT$250.', 'The cookies __(2)__ her NT$250, and her aunt bought some, too.',
        'She paid __(3)__ the socks with coins.', 'It __(4)__ her an hour to walk around the whole market.', 'Mia is going to give the cookies to her grandpa.',
        'He will be seventy years old next Monday.', 'She is going to put the plant on her desk.', 'She will wear the new socks this winter.',
        'Next month, she and her friends will visit the market again.'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['spent', 'cost', 'took', 'paid'], a: 0, ev: 1, why: '人 spend 錢 on 東西 → spent' },
          { q: 'Which word goes in (2)?', opts: ['cost', 'spent', 'paid', 'took'], a: 0, ev: 6, why: '主詞是東西（the cookies）→ cost' },
          { q: 'Which word goes in (3)?', opts: ['for', 'on', 'to', 'at'], a: 0, ev: 7, why: '人 pay 錢 for 東西' },
          { q: 'Which word goes in (4)?', opts: ['took', 'spent', 'cost', 'paid'], a: 0, ev: 8, why: '花時間：It took＋人＋時間＋to V' }] },
      { n: 2, title: 'Our Market Day Plan', body: ['Next Saturday, our class is going to have a stand at the school market.', 'This is the plan for that day.', 'At eight, Ben and Eric will carry the tables to the playground.',
        'At half past eight, the girls are going to put up our sign.', 'We will sell lemon juice, cookies, and old books.', 'A cup of juice will be NT$30, and a book will be NT$50.',
        'Customers can visit our stand from nine to two.', 'At noon, we are going to eat lunch together under the big tree.', 'After the market, everyone will help clean the playground.',
        'Our teacher is going to count the money with us.', 'We will buy new books for our class library with the money.', 'Please put your old books in the box by Thursday.', 'See you on Saturday!'],
        qs: [{ q: 'Who will carry the tables?', opts: ['Ben and Eric.', 'The girls.', 'The teacher.', 'The customers.'], a: 0, ev: 2, why: '第 3 句：八點 Ben 和 Eric 搬桌子。' },
          { q: 'How much is a cup of juice?', opts: ['NT$30.', 'NT$50.', 'NT$20.', 'NT$80.'], a: 0, ev: 5, why: '第 6 句：一杯果汁 30 元。' },
          { q: 'What are they going to do at noon?', opts: ['Eat lunch together.', 'Clean the playground.', 'Count the money.', 'Put up the sign.'], a: 0, ev: 7, why: '第 8 句：中午在大樹下一起吃午餐。' },
          { q: 'What will they do with the money?', opts: ['Buy new books for the class.', 'Buy a big tree.', 'Give it to the customers.', 'Buy lemon juice.'], a: 0, ev: 10, why: '第 11 句：用賺的錢替班級圖書角買新書。' }] },
      { n: 3, title: "Kevin's Saving Plan", body: ['Kevin wants a new bike for his birthday.', 'The bike costs NT$3000.', 'His parents are going to pay for half of it.', 'So Kevin needs NT$1500.',
        'He has a plan.', 'Every week, his mother gives him NT$200.', 'He is going to save NT$150 of it.', 'He will spend only NT$50 on snacks and drinks.',
        'He is also going to sell his old toys at the weekend market.', 'Maybe he can get NT$300 for them.', 'Then it will take him eight weeks to save the rest.',
        'His birthday is in two months, so the plan can work.', 'Kevin wrote his plan on a card and put it on his wall.', 'Every Sunday, he looks at the card and smiles.'],
        qs: [{ q: 'How much does the bike cost?', opts: ['NT$3000.', 'NT$1500.', 'NT$300.', 'NT$200.'], a: 0, ev: 1, why: '第 2 句：腳踏車 3000 元。' },
          { q: 'Who is going to pay for half of the bike?', opts: ["Kevin's parents.", 'Kevin.', "Kevin's friends.", 'The bike shop.'], a: 0, ev: 2, why: '第 3 句：爸媽出一半。' },
          { q: 'How much money will Kevin save every week?', opts: ['NT$150.', 'NT$200.', 'NT$50.', 'NT$300.'], a: 0, ev: 6, why: '第 7 句：每週 200 元裡存 150 元。' },
          { q: 'How long will it take Kevin to save the rest?', opts: ['Eight weeks.', 'Two weeks.', 'Two years.', 'Three months.'], a: 0, ev: 10, why: '第 11 句：賣玩具之後，再存八週就夠了。' }] }
    ]
  });
})();
