/* english-reading/data/j4.js — 國二作者 1（E8-J1）：j061～j080（八上前半：u1 天氣／給予／所有格代名詞、u2 社團／時間子句／whose、u3 過去進行式／when／while），全部原創。2026-12-03；2026-12-22（L-025）文章加長一倍（八上 320～480 字），題目不變。
   規則見 english-reading/SPEC.md §8-2 與 kids-member docs/G8_ENGLISH_SPEC.md §8；改完跑 node english-reading/check.js j4 */
window.DATA_ER = (window.DATA_ER || []).concat([
  { id: 'j061', lv: 4, genre: 'info', topic: 'weather', title: 'The Plum Rain Season', zh: '梅雨季',
    gloss: { plum: '梅子', dehumidifier: '除濕機' },
    body: [
      ['In Taiwan, May and June are often wet months.', 'It rains almost every day, and the sky stays gray for a long time.', 'Farmers pick plums in these weeks, so people give the rain a nice name: the plum rain.',
        'Why does this rain come back every year?', 'In late spring, warm and wet air from the sea moves toward Taiwan.', 'At the same time, cool air from the north is still over the island.', 'When the two kinds of air meet, they make long lines of clouds.', 'These clouds can stay for many days and bring rain again and again.'],
      ['During the plum rain, the air feels wet and heavy.', 'Clothes do not dry easily, and shoes often smell bad.', 'Many families turn on a dehumidifier at home.', 'This machine takes water out of the air and keeps the rooms dry.', 'Bread and cake can go bad quickly in these weeks, so many moms put them in the fridge.'],
      ['The plum rain is not all bad.', 'Farmers need the water for their rice fields.', 'The rain also fills the lakes and rivers, so people have enough water in the hot summer.', 'Without it, the summer can be hard for farms and cities.', 'In some years, the plum rain is very short.', 'Then the water in the lakes goes down, and some cities ask people to save water at home.'],
      ['Here are some tips for rainy days.', 'Always carry an umbrella in your bag.', 'Wear rain shoes on very wet mornings, and keep your raincoat by the door.', 'Walk slowly on wet roads, because it is easy to fall on the wet ground.', 'If you ride a bike, wear bright clothes so drivers can see you in the rain.', 'On sunny afternoons, open the windows and let fresh air into your home.'],
      ['Kevin is a junior high student in Taichung.', '"My socks get wet on the way to school every morning," he says.', '"But my grandpa is a farmer, so I know the rain is important."', 'His grandpa often tells him, "No rain, no rice."', 'Now Kevin keeps a pair of dry socks in his desk at school.'],
      ['After the plum rain, summer comes, and the sun shines brightly again.', 'People put away their rain shoes for a while, and the long hot days begin.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['The rainy weeks of May and June in Taiwan', 'How farmers grow rice in the hot summer', 'Why plums taste sweet in the early summer', 'Fun places for sunny afternoons'], a: 0,
        why: '第一段就說台灣的五、六月常常下雨，後面講梅雨的感覺、好處和雨天小撇步，整篇都在說梅雨季。', ev: ['May and June are often wet months'] },
      { id: 'q2', k: 'detail', q: 'Why do people call the rain "the plum rain"?', opts: ['Farmers pick plums at that time.', 'The rain has the color of plums.', 'Plums grow only on rainy mornings.', 'The rain tastes a little like plums.'], a: 0,
        why: '第一段說農夫在這幾週採梅子，所以人們幫這場雨取了「梅雨」這個名字。', ev: ['Farmers pick plums in these weeks'] },
      { id: 'q3', k: 'detail', q: 'According to the article, what is always in a good rainy-day bag?', opts: ['An umbrella', 'Rain shoes', 'A raincoat', 'A dehumidifier'], a: 0,
        why: '第四段的小撇步第一條：包包裡一定要帶一把雨傘。雨鞋是穿的、雨衣放門邊。', ev: ['Always carry an umbrella in your bag.'] },
      { id: 'q4', k: 'infer', q: 'Why does the writer say the plum rain is "not all bad"?', opts: ['It gives water to farms, lakes, and rivers.', 'It makes wet clothes dry very quickly.', 'It brings many sunny afternoons in June.', 'It keeps our shoes clean and smelling nice.'], a: 0,
        why: '第三段說農田需要雨水，雨也把湖和河裝滿，夏天才有水用 → 梅雨雖然很煩，也有好處。', ev: ['Farmers need the water for their rice fields.', 'The rain also fills the lakes and rivers'] },
      { id: 'q5', k: 'vocab', q: 'What does "dry" mean in "Clothes do not dry easily"?', opts: ['變乾', '變髒', '變重', '變冷'], a: 0,
        why: '梅雨季空氣很濕，衣服不容易「乾」；後面也說除濕機讓房間保持乾燥，所以 dry 在這裡是「變乾」。', ev: ['Clothes do not dry easily'] }
    ] },

  { id: 'j062', lv: 4, genre: 'table', topic: 'trip', title: 'Our Class Hike and the Weather', zh: '班級登山和天氣',
    gloss: { hike: '健行、登山' },
    body: [
      ['Last Friday, Ms. Chen and her class needed a good day for their hike on Yangmingshan.', 'Eric, the class leader, found this weather report for the next week on the Internet.'],
      ['The class wanted to study mountain plants and birds for their science report.', 'For that, they needed a dry and clear day.', 'Wet roads on the mountain can be dangerous, and in fog, nobody can see the birds well.', 'Eric wrote the report on the blackboard, and everyone looked at it carefully.'],
      { h: 'Weather on the Mountain Next Week' },
      { table: [['Day', 'Weather', 'Temperature'], ['Monday', 'Heavy rain all day', '17 to 21 degrees'], ['Tuesday', 'Cloudy with a little rain', '19 to 23 degrees'], ['Wednesday', 'Sunny and warm', '20 to 26 degrees'], ['Thursday', 'Sunny with strong wind', '12 to 16 degrees'], ['Friday', 'Cloudy and foggy', '18 to 24 degrees']] },
      ['Eric liked Thursday because it was sunny.', 'But Ms. Chen said, "The wind on the mountain is very strong, and twelve degrees feels really cold up there."', 'Kelly said no to Monday because of the heavy rain.', 'Friday was not a good day either, because thick fog covers the mountain roads.'],
      ['Then Tom raised his hand.', '"What about Tuesday?" he asked.', '"The temperature looks nice for walking."', 'Ms. Chen shook her head.', '"Even a little rain makes the stone steps wet, and someone can fall," she said.'],
      ['In the end, the class chose Wednesday.', 'Ms. Chen gave each student a paper with three tips: bring two bottles of water, wear a hat, and take a light jacket.', 'Mountain weather can change fast, so a jacket is always a good idea.', 'She also asked Eric to check the report again on Tuesday night.', 'It still showed sun for Wednesday, so the plan did not change.',
        'On Wednesday morning, the class met at the school gate at seven thirty.', 'The sky was blue, and the air on the mountain felt fresh.', 'The students saw many birds and some pretty flowers on the way up.', 'In the afternoon, the wind got a little cold, and everyone put on a jacket.', 'On the bus back, Eric said, "Good weather really makes a good hike."']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['How a class chose a day for a hike', 'Why Eric likes windy weather a lot', 'How students can make a weather report', 'What Ms. Chen eats on the mountain'], a: 0,
        why: '第一段說老師和全班要找一天去陽明山健行，後面看天氣表、討論每一天，最後選了星期三，整篇在講怎麼選日子。', ev: ['the class chose Wednesday'] },
      { id: 'q2', k: 'detail', q: 'What was the weather report for Monday?', opts: ['Heavy rain all day', 'Sunny with strong wind', 'Cloudy and foggy', 'Cloudy with a little rain'], a: 0,
        why: '看表格 Monday（星期一）那一列：整天大雨，溫度 17 到 21 度。', ev: ['17 to 21 degrees'] },
      { id: 'q3', k: 'detail', q: 'What did Ms. Chen give each student?', opts: ['A paper with three tips', 'Two bottles of water', 'A hat and a light jacket', 'The weather report from Eric'], a: 0,
        why: '最後一段說陳老師給每個學生一張寫了三個小提醒的紙；水、帽子、外套是紙上提醒要帶的東西。', ev: ['gave each student a paper with three tips'] },
      { id: 'q4', k: 'infer', q: 'Why did Ms. Chen probably say no to Thursday?', opts: ['The strong wind could make the hike too cold.', 'The class had a big test on that Thursday.', 'It rained very hard all day on Thursday.', 'Eric did not like sunny days at all.'], a: 0,
        why: '星期四雖然晴天，但老師說山上風很大、12 度在上面會很冷 → 怕同學爬山時太冷，所以不選。', ev: ['The wind on the mountain is very strong'] },
      { id: 'q5', k: 'vocab', q: 'What does "chose" mean in "the class chose Wednesday"?', opts: ['選了', '忘了', '換了', '問了'], a: 0,
        why: '大家討論完每一天，In the end（最後）決定星期三，所以 chose 是 choose 的過去式，意思是「選了」。', ev: ['In the end, the class chose Wednesday.'] }
    ] },

  { id: 'j063', lv: 4, genre: 'dialogue', topic: 'friend', title: 'Is This Umbrella Yours?', zh: '這把傘是你的嗎？',
    gloss: { handle: '把手' },
    body: [
      { who: 'Amy', s: ["Ben, it's raining hard outside.", 'Did you bring your umbrella today?'] },
      { who: 'Ben', s: ['Yes, I did.', "It's in the box by the classroom door."] },
      { who: 'Amy', s: ['Good.', 'My dad listened to the radio this morning.', 'The rain does not stop until late tonight, and the wind is strong too.'] },
      { who: 'Ben', s: ['Then we need our umbrellas.', 'Can you help me find mine?', 'The box is full today.'] },
      { who: 'Amy', s: ['There are six umbrellas in the box.', 'Which one is yours?'] },
      { who: 'Ben', s: ['Mine is the green one with white stars.', 'My uncle gave it to me last year.'] },
      { who: 'Amy', s: ['Hmm, I see two green umbrellas here.', 'Look at this one.', 'Is it yours?'] },
      { who: 'Ben', s: ["No, that one is Leo's.", 'His has a yellow handle.', 'Mine has a black handle.'] },
      { who: 'Amy', s: ['What about this pink one with a cat on it?'] },
      { who: 'Ben', s: ["That's Kate's.", 'She always puts it at the top of the box.'] },
      { who: 'Amy', s: ['And whose is this big blue one?'] },
      { who: 'Ben', s: ["I'm not sure.", "Maybe it's our teacher's.", 'Mr. Wu often leaves his umbrella in our box after class.'] },
      { who: 'Amy', s: ['Then where is your umbrella?', "It isn't in the box."] },
      { who: 'Ben', s: ['Wait, let me look in my bag.', "Hmm, it isn't in my bag either.", 'Oh no, I remember now!', 'My sister borrowed it this morning.', 'Her umbrella has a big hole in it, and she has a club meeting after school today.'] },
      { who: 'Amy', s: ['How did her umbrella get a hole?'] },
      { who: 'Ben', s: ['Our cat played with it on the balcony last week.', 'Now my sister keeps her new things in her room.'] },
      { who: 'Amy', s: ['Your cat sounds funny.', 'Last month, my dog took one of my shoes into the yard and played with it all day.'] },
      { who: 'Ben', s: ['Pets can make a lot of trouble, but we still love them.'] },
      { who: 'Amy', s: ["Don't worry.", 'We can share mine.', "It's big enough for two people, and your home is near mine."] },
      { who: 'Ben', s: ['Thanks, Amy!', 'You are a good friend.', 'Let me buy you a hot drink at the store by the bus stop.', 'I can carry your heavy books for you, too.'] },
      { who: 'Amy', s: ['Hot chocolate sounds great.', 'Deal!', "But let's walk slowly.", 'The road is wet, and the wind is very strong today.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are Amy and Ben mainly talking about?', opts: ["Ben's umbrella on a rainy day", 'Buying a new umbrella at a store', "Leo's club meeting after school", 'Why the bus is late on rainy days'], a: 0,
        why: '一開始艾咪問班有沒有帶傘，兩人在傘桶裡找班的傘，最後說好一起撐艾咪的傘，整段都在說下雨天班的傘。', ev: ['Did you bring your umbrella today?'] },
      { id: 'q2', k: 'detail', q: "What does Ben's umbrella look like?", opts: ['Green with white stars and a black handle', 'Green with white stars and a yellow handle', 'Blue with white stars and a black handle', 'Yellow with green stars and a black handle'], a: 0,
        why: '班說他的傘是綠色、有白色星星，又說他的傘是黑色把手；黃色把手的是里歐的。', ev: ['Mine is the green one with white stars.', 'Mine has a black handle.'] },
      { id: 'q3', k: 'infer', q: "Why can't Ben find his umbrella in the box?", opts: ['His sister has it today.', 'Leo took it home by mistake.', 'Amy put it in her bag.', 'He left it at the bus stop.'], a: 0,
        why: '班想起來：姊姊今天早上借走了他的傘，因為姊姊的傘壞了 → 傘現在在姊姊那裡，傘桶裡當然找不到。', ev: ['My sister borrowed it this morning.'] },
      { id: 'q4', k: 'infer', q: 'What do Amy and Ben probably do next?', opts: ['Walk home together under one umbrella', 'Wait in the classroom for the rain to stop', 'Go back to the box and take Leo\'s umbrella', 'Call Ben\'s sister and ask her for help'], a: 0,
        why: '艾咪說「可以一起撐我的傘」，傘夠兩個人用、兩家又很近，班也答應請她喝熱飲 → 他們接下來會一起撐一把傘走回家。', ev: ['We can share mine.'] },
      { id: 'q5', k: 'ref', q: 'What does "His" mean in "His has a yellow handle"?', opts: ["Leo's umbrella", "Ben's umbrella", "Amy's umbrella", "Ben's sister's umbrella"], a: 0,
        why: '前一句班說「那把是里歐的」，所以 His 指的是「里歐的傘」，有黃色把手。', ev: ['His has a yellow handle.'] }
    ] },

  { id: 'j064', lv: 4, genre: 'letter', topic: 'family', title: 'Thank You for the Scarf', zh: '謝謝您送的圍巾',
    gloss: { scarf: '圍巾' },
    body: [
      { h: 'Dear Grandma,' },
      ['Thank you for the warm scarf!', 'Mom gave it to me last night, and I wore it to school this morning.', 'The color is my favorite, and it feels very soft.'],
      ['This week, it is very cold in Taipei.', 'On Tuesday, the temperature went down to ten degrees.', 'It rained all day, and the wind was strong.', 'Many of my classmates had cold hands in class, but my neck stayed warm all day.', 'On Wednesday, the sun came out for an hour, but the wind was still cold.', 'At lunch, our class ate hot noodle soup, and the windows of our classroom turned all white.'],
      ['My friend Lucy saw my scarf and said, "Wow, it is beautiful!"', 'Then she asked me, "Where did you buy it?"', 'I told her, "My grandma made it for me."', 'Lucy showed me her new gloves.', 'Hers are pink, and her aunt sent them to her from Japan.', 'We took a photo of our warm things together.'],
      ['Grandma, I still remember the winter afternoons at your house.', 'You often sat by the window and made warm things for all of us.', 'I watched your hands for hours, and you told me stories about your school days.', 'Now I can wear one of your stories around my neck!'],
      ['How is the weather in Hualien now?', 'Mom says the mountains there look very beautiful in winter.', 'Dad says your back hurts on cold mornings.', 'Please wear warm clothes, drink hot tea, and be careful in your garden.', 'Please send me some photos of your garden and your cats.'],
      ['We can visit you during the winter vacation.', 'Dad bought the train tickets yesterday.', 'Our train leaves early in the morning, and we can see the sea from the window on the way.', 'I can wear your scarf on the train!', 'When we get there, I want to walk by the sea with you.', 'Can you teach me how to make a scarf, too?', 'Then I can make one for Mom.'],
      ['Please say hello to your two cats for me.', 'I miss you and your warm kitchen very much.', 'See you in a few weeks!'],
      { h: 'Love, Mia' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the email mainly about?', opts: ['A thank-you for a scarf and news about the cold weather', 'A trip to Japan with Lucy and her aunt', 'How Mia made a scarf for her grandma', 'A long train ride to Taipei in the summer'], a: 0,
        why: '美雅一開頭就謝謝奶奶的圍巾，接著說台北這週很冷、同學稱讚圍巾，整封信是在道謝和說天氣冷的近況。', ev: ['Thank you for the warm scarf!'] },
      { id: 'q2', k: 'detail', q: 'How cold was it on Tuesday?', opts: ['Ten degrees', 'Two degrees', 'Twenty degrees', 'Twelve degrees'], a: 0,
        why: '第二段說星期二溫度降到十度，而且下了一整天的雨。', ev: ['the temperature went down to ten degrees'] },
      { id: 'q3', k: 'detail', q: "Where did Lucy's gloves come from?", opts: ['Her aunt sent them from Japan.', "Mia's grandma made them for her.", 'She bought them at a store in Taipei.', 'Her mom gave them to her last night.'], a: 0,
        why: '第三段說露西的手套是粉紅色的，是她阿姨從日本寄給她的。', ev: ['her aunt sent them to her from Japan'] },
      { id: 'q4', k: 'infer', q: "Where does Mia's grandma probably live?", opts: ['In Hualien', 'In Taipei', 'In Japan', 'In Tainan'], a: 0,
        why: '美雅問奶奶「花蓮現在天氣怎樣」，又說寒假要坐火車去看她 → 奶奶應該住在花蓮。', ev: ['How is the weather in Hualien now?', 'We can visit you during the winter vacation.'] },
      { id: 'q5', k: 'ref', q: 'In paragraph 3, what does "them" mean in "her aunt sent them to her"?', opts: ["Lucy's gloves", "Mia's scarf", "Grandma's cats", "Lucy's photos"], a: 0,
        why: '前一句說露西給美雅看她的新手套，所以 them 指的是「露西的手套」，是阿姨寄來的。', ev: ['her aunt sent them to her from Japan'] }
    ] },

  { id: 'j065', lv: 4, genre: 'notice', topic: 'health', title: 'Stay Cool on Hot School Days', zh: '炎熱上學日要保持涼爽',
    gloss: { shade: '陰涼處', dizzy: '頭暈的' },
    body: [
      { h: 'From the School Health Room' },
      ['Summer is coming, and the weather is getting very hot.', 'On some days, it is over 33 degrees at noon.', 'Hot weather can make you sick, so our school nurse, Ms. Liu, gives all students these rules.'],
      { table: [['When', 'Rule'], ['Before PE class', 'Drink a cup of water and put on your hat.'], ['During PE class', 'Stay in the shade and rest for five minutes every twenty minutes.'], ['After PE class', 'Wash your face with cool water and drink water again.'], ['At lunch', 'Eat some fruit, like watermelon or oranges.'], ['At break time', 'Play under the trees or inside the building.'], ['After school', 'Drink some water before you leave, and walk home with your hat on.']] },
      ['On days over 35 degrees, all PE classes move into the school gym.', 'Your PE teacher tells you about this in the morning.', 'On those days, sports team practice starts at 7:00 a.m., before the sun gets too strong.'],
      { h: 'What to Wear' },
      ['Light colors like white and light blue help your body stay cool.', 'Dark clothes get hot quickly in the sun.', 'On very hot days, you can wear your sports clothes all day.', 'Some students also bring a small towel for their faces and necks.', 'Please wear a hat or use an umbrella on your way to school and on your way home.'],
      { h: 'Is Your Body OK?' },
      ['Heat can hurt your body before you know it.', 'Watch for these signs: a red and hot face, a headache, or a very dry mouth.', 'Do you feel dizzy or weak?', 'Tell your teacher right away and go to the health room on the first floor.', 'Ms. Liu is in the health room every school day, from 8:00 a.m. until 4:30 p.m.'],
      ['Is a classmate sick in the heat?', 'Take him or her to a cool place and give some water.', 'Then ask a teacher for help.', 'Do not leave your classmate alone.'],
      ['Please bring your own water bottle every day.', 'There are water machines on every floor, so you can fill your bottle at any time.', 'Do not wait until you feel thirsty, because your body needs water all day.', 'Let\'s have a safe and happy summer!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['How students can stay safe in hot weather', 'Fun summer trips for the PE class', 'New water machines in the school gym', 'What the school serves for lunch'], a: 0,
        why: '告示說天氣很熱會讓人生病，護理師給大家幾條規則：喝水、戴帽子、待在陰涼處，都是在教炎熱天怎麼保護自己。', ev: ['Hot weather can make you sick'] },
      { id: 'q2', k: 'detail', q: 'What is the rule for students during PE class?', opts: ['Stay in the shade and rest every twenty minutes', 'Wash their faces and drink some cool water', 'Drink a cup of water and put on a hat', 'Eat watermelon or oranges with friends'], a: 0,
        why: '看表格 During PE class（上體育課時）那一列：待在陰涼處，每二十分鐘休息五分鐘。', ev: ['Stay in the shade and rest'] },
      { id: 'q3', k: 'detail', q: 'Where do PE classes go on days over 35 degrees?', opts: ['Into the school gym', 'To the health room', 'Under the big trees', 'To the first floor'], a: 0,
        why: '告示說超過 35 度的日子，所有體育課都改到學校體育館上。', ev: ['all PE classes move into the school gym'] },
      { id: 'q4', k: 'infer', q: 'Kate feels dizzy at 3:00 p.m. What can she probably do?', opts: ['Tell her teacher and go and see Ms. Liu', 'Run around the sports field for five minutes', 'Go home and wait for the PE teacher', 'Fill her water bottle and keep playing'], a: 0,
        why: '告示說頭暈要馬上告訴老師、去一樓健康中心，劉護理師早上 8 點到下午 4:30 都在 → 下午三點去，找得到護理師。', ev: ['Tell your teacher right away', 'until 4:30 p.m.'] },
      { id: 'q5', k: 'vocab', q: 'What does "weak" mean in the notice?', opts: ['沒力氣的', '很開心的', '很生氣的', '很有趣的'], a: 0,
        why: 'weak 跟 dizzy（頭暈）放在一起，都是天氣太熱、身體不舒服的感覺，所以是「沒力氣的、虛弱的」。', ev: ['Do you feel dizzy or weak?'] }
    ] },

  { id: 'j066', lv: 4, genre: 'diary', topic: 'weather', title: 'A Snowy Saturday in Nantou', zh: '山上下雪了',
    gloss: { snowman: '雪人', rare: '少見的' },
    body: [
      { h: 'Saturday, January 20, Very Cold' },
      ['Last night, Dad heard some good news on TV.', 'It snowed on a high mountain in Nantou!', 'He woke my brother and me up at four o\'clock.', 'Mom made hot tea for the trip, and we put on two sweaters, thick socks, and our winter jackets.', 'Then Dad got the car ready.', 'Early this morning, he drove us up the mountain.', 'The road was long, and the car went around and around.', 'I felt a little sick, but I didn\'t say anything.', 'Outside the window, the trees were getting white little by little.', 'My brother put his face on the window and shouted, "Snow!"'],
      ['At ten o\'clock, we got to the top.', 'Everything was white!', 'The trees, the cars, and the roofs all had snow on them.', 'My little brother Sam ran into the snow and fell down.', 'He laughed and threw snow at me.', 'Then we made a small snowman with two rocks for eyes and a leaf for a mouth.', 'Sam named him "Mr. White" and put his own hat on his head.'],
      ['It was very cold, about zero degrees.', 'The snow felt soft and light, like cold cotton.', 'When I held some in my hand, it turned into water very quickly.', 'My hands turned red, so Mom gave me her gloves.', 'I asked, "Are these yours?"', '"Yes, but you need them now," she said with a smile.',
        'Many other families were there too, and children were playing everywhere.', 'A man was selling hot sweet potatoes by the road, so Dad bought three for us.', 'We ate them in the car, and our cold fingers felt warm again.'],
      ['There were many cars on the road, so we left at noon.', 'Before we left, Sam took his hat back and said goodbye to Mr. White.', 'On the way home, Sam slept in the car, and I looked at my photos.', 'At night, I showed the photos to Grandma.', '"I am seventy years old, and I saw snow only two times in my life," she said.', 'Snow is rare in Taiwan, so I felt very lucky today.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ['A family trip up a snowy mountain', 'How Dad heard the news on TV', 'Why Sam fell down in the yard', 'A cold day at school in Nantou'], a: 0,
        why: '日記寫爸爸聽到山上下雪，一早開車帶全家上山玩雪、堆雪人，整篇在記一趟上山看雪的旅行。', ev: ['he drove us up the mountain'] },
      { id: 'q2', k: 'detail', q: 'What did the family use for the snowman\'s eyes?', opts: ['Two rocks', 'Two leaves', "Mom's gloves", 'Two red apples'], a: 0,
        why: '第二段說他們用兩顆石頭當雪人的眼睛，葉子是當嘴巴。', ev: ['two rocks for eyes'] },
      { id: 'q3', k: 'infer', q: 'Why did the family probably leave at noon?', opts: ['The road was full of cars.', 'The snowman fell down.', 'Sam felt sick in the car.', 'It started to rain hard.'], a: 0,
        why: '第四段說路上有很多車，所以他們中午就離開 → 車太多，晚一點下山會塞車。', ev: ['There were many cars on the road, so we left at noon.'] },
      { id: 'q4', k: 'infer', q: 'How did the writer probably feel at the end of the day?', opts: ['Happy and lucky', 'Tired and angry', 'Bored and sleepy', 'Sad and lonely'], a: 0,
        why: '作者說台灣很少下雪，所以今天覺得很幸運，回家路上還在看照片 → 心情很開心。', ev: ['I felt very lucky today'] },
      { id: 'q5', k: 'vocab', q: 'What does "rare" mean in the last sentence?', opts: ['很少見的', '很危險的', '很好玩的', '很普通的'], a: 0,
        why: '台灣大部分地方冬天不下雪，所以看到雪覺得很幸運，rare 是「很少見的」。', ev: ['Snow is rare in Taiwan'] }
    ] },

  { id: 'j067', lv: 4, genre: 'story', topic: 'friend', title: 'The Cat Cup', zh: '貓咪杯子',
    gloss: { exchange: '交換', mug: '馬克杯' },
    body: [
      ['Every December, Mr. Wang\'s class has a gift exchange.', 'Each student brings a small gift and puts it in a big box.', 'Every gift costs under NT$200.', 'Nina did not have much pocket money, but she wanted her gift to be special.', 'Her sister said, "A gift from your hands is a gift from your heart."', 'That gave Nina an idea.'],
      ['This year, Nina did not buy her gift at a store.', 'She bought a plain white mug and drew little cats on it with special pens.', 'Drawing on a mug was not easy.', 'Nina practiced on paper first, but her first cats looked like potatoes.', 'She laughed at them and tried again.', 'Little by little, the cats got cute round faces and long tails.', 'It took her three evenings.', 'The mug cost NT$80, and the pens cost NT$60, so her gift was still under NT$200.', 'Then she put it in red paper with a gold ribbon.'],
      ['On the day of the class party, each student took a gift from the box.', 'Nina got a book about the stars.', 'She loved it.', 'Around her, her classmates were opening their gifts and laughing.', 'One boy got a toy car, and a girl got a box of cookies.', 'But Nina looked around the classroom, and she did not see her mug.', '"Who got mine?" she thought.'],
      ['At the end of the party, Jason came to her desk.', 'He held the cat mug in his hands.', '"Is this gift yours?" he asked.', '"Yes, it\'s mine," Nina said.', '"How did you know?"'],
      ['"The cats look like the cats in your notebook," Jason said with a smile.', '"I really like it.', 'I can drink hot milk from it every morning."', 'Nina told him about her potato cats, and they both laughed.', 'Nina felt warm inside.', 'Her gift had a good home now.'],
      ['The next morning, Jason brought the mug to school with hot milk in it.', 'He put it on his desk, and three classmates came to Nina.', '"Can you draw cats on my cup, too?" they asked.', 'Nina smiled.', 'Maybe next December, she can teach the whole class.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ["Nina's cat mug and its new home", 'A book about the stars in the night sky', 'Good gifts for under NT$200', "Mr. Wang's favorite cup and his notebook"], a: 0,
        why: '故事講妮娜自己畫了一個貓咪馬克杯當交換禮物，最後抽到杯子的傑森認出是她做的，主軸是這份禮物和拿到它的朋友。', ev: ['drew little cats on it with special pens'] },
      { id: 'q2', k: 'detail', q: 'What gift did Nina get?', opts: ['A book about the stars', 'A white mug with cats', 'A box of special pens', 'Red paper with a ribbon'], a: 0,
        why: '第三段說妮娜在交換禮物時拿到一本關於星星的書。', ev: ['Nina got a book about the stars.'] },
      { id: 'q3', k: 'detail', q: 'How long did Nina work on her gift?', opts: ['Three evenings', 'One morning', 'Two weeks', 'All of December'], a: 0,
        why: '第二段說畫這個杯子花了她三個晚上。', ev: ['It took her three evenings.'] },
      { id: 'q4', k: 'infer', q: "How did Jason know the mug was Nina's?", opts: ['The cats looked like her drawings.', 'Nina wrote her name on the mug.', 'Mr. Wang told him about it.', 'He saw her put it in the box.'], a: 0,
        why: '傑森說杯子上的貓跟她筆記本裡的貓長得一樣 → 他看過妮娜的畫，所以一看就認出來。', ev: ['The cats look like the cats in your notebook'] },
      { id: 'q5', k: 'ref', q: 'In paragraph 3, what does "it" mean in "She loved it"?', opts: ['The book about the stars', 'The cat mug', 'The big gift box', 'The red paper'], a: 0,
        why: '前一句說妮娜拿到一本星星的書，所以 She loved it 的 it 指的是「那本星星的書」。', ev: ['She loved it.'] }
    ] },

  { id: 'j068', lv: 4, genre: 'ad', topic: 'club', title: 'Join the Photo Club!', zh: '加入攝影社！',
    body: [
      { h: 'The Photo Club Needs New Members!' },
      ['Do you love photos of people, animals, and the sky?', 'Come and join the Photo Club!', 'You do not need a camera.', 'Before you buy one, you can use the club\'s cameras.', 'Many of our members start with their phones.'],
      { table: [['Activity', 'Day and Time', 'Place'], ['Club meeting', 'Every Wednesday, 3:30 to 5:00 p.m.', 'Art Room 2'], ['Photo walk', 'The second Saturday of each month', 'Parks and old streets'], ['Photo show', 'The last week of June', 'The school library'], ['Phone photo class', 'The first Tuesday of each month, 12:30 to 1:00 p.m.', 'Computer Room']] },
      ['In our meetings, Mr. Yeh teaches us about light and colors.', 'On photo walks, we visit a new place each month.', 'Last year, we went to a fishing village, a night market, and a tea farm in the mountains.', 'After you take some good photos, we put them in the photo show.', 'When the show opens, your family can come and see your work.'],
      ['In the phone photo class, our Grade 9 members help new members at lunch time.', 'You can learn how to hold your phone well and how to take photos at night.'],
      ['Whose photo is on this poster?', 'It is our club leader\'s photo of a white bird in Tainan.', 'She took it with her phone in her first year!'],
      { h: 'What Our Members Say' },
      ['Kevin in Grade 8 says, "I was shy before, but on photo walks, I talk to shop owners and old people on the street."', 'Amy in Grade 7 says, "Now I see beautiful colors everywhere, even on rainy days."'],
      { h: 'Costs' },
      ['The club is free.', 'On photo walks, you only need money for the bus and your lunch.', 'Each walk takes about three hours, and two teachers always go with us.', 'Do you want to buy a camera later?', 'Mr. Yeh can give you some ideas about prices and kinds.', 'Please bring a small bag for your phone or camera, and wear good walking shoes.'],
      { h: 'Sign Up' },
      ['Do you want a place in the club?', 'Sign up before September 20.', 'Just put your name and class on the paper outside Art Room 2.', 'We have only twenty places this year, so do not wait!']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'When does the Photo Club meet every week?', opts: ['On Wednesday afternoon', 'On Saturday morning', 'On Monday afternoon', 'On Friday evening'], a: 0,
        why: '看表格 Club meeting（社團聚會）那一列：每週三下午 3:30 到 5:00。', ev: ['Every Wednesday, 3:30 to 5:00 p.m.'] },
      { id: 'q2', k: 'detail', q: 'Where can students see the photo show?', opts: ['In the school library', 'In Art Room 2', 'In a park in Tainan', 'On the old streets'], a: 0,
        why: '看表格 Photo show（攝影展）那一列：六月最後一週在學校圖書館。', ev: ['The school library'] },
      { id: 'q3', k: 'infer', q: 'Lisa does not have a camera. What can we learn from the ad?', opts: ['She can still join the club.', 'She can join after she buys one.', 'She can only go on photo walks.', 'She can only look at the photo show.'], a: 0,
        why: '廣告說不需要相機，買之前可以用社團的相機，很多社員也是用手機開始 → 沒有相機也可以加入。', ev: ['You do not need a camera.'] },
      { id: 'q4', k: 'infer', q: 'Why does the ad talk about the club leader\'s photo?', opts: ['It shows that phone photos can be great too.', 'It tells students where Tainan is.', 'It shows the price of a good camera.', 'It tells students about birds in Tainan.'], a: 0,
        why: '海報上那張白鳥的照片是社長一年級時用手機拍的 → 廣告想讓大家知道：用手機也能拍出好照片，不用怕沒相機。', ev: ['She took it with her phone in her first year!'] },
      { id: 'q5', k: 'vocab', q: 'What does "sign up" mean in this ad?', opts: ['報名', '拍照', '畫畫', '下課'], a: 0,
        why: '這句說 9 月 20 日前要 sign up，下一句說把姓名和班級寫在美術教室 2 外面的紙上 → 這是在「報名」加入社團。', ev: ['Sign up before September 20.'] }
    ] },

  { id: 'j069', lv: 4, genre: 'schedule', topic: 'club', title: 'Club Fair Day', zh: '社團博覽日',
    gloss: { booth: '攤位' },
    body: [
      ['Every September, Green Hill Junior High has a Club Fair Day for all new students.', 'On that day, students visit club booths, watch shows, and choose a club for the school year.', 'This year, there are twenty clubs at the fair.', 'Some are sports clubs, like the Basketball Club and the Table Tennis Club.', 'Others are about art, music, science, or cooking.', 'There are also two new clubs this year: the Board Game Club and the Robot Club.'],
      { h: 'Club Fair Day: Friday, September 6' },
      { table: [['Time', 'Event', 'Place'], ['9:00 a.m.', 'Welcome talk by the principal', 'Sports field'], ['9:30 a.m.', 'Club booths open', 'First floor hall'], ['10:00 a.m.', 'Art Club drawing corner opens', 'Room 203'], ['10:30 a.m.', 'Dance Club show', 'Sports field'], ['11:00 a.m.', 'Science Club magic show', 'Room 105'], ['11:30 a.m.', 'Robot Club shows its robots', 'Room 204'], ['12:00 p.m.', 'Lunch', 'Classrooms'], ['1:00 p.m.', 'Band show', 'School hall'], ['2:30 p.m.', 'Sign-up time ends', 'First floor hall']] },
      ['Before you sign up, visit three or four booths and talk to the members.', 'Ask them about the meeting days and the costs.', 'Some clubs need special shoes or tools.', 'For example, the Table Tennis Club members need their own sports shoes, and Art Club members need a box of colors.'],
      ['After you choose a club, write its name on your sign-up card.', 'Then give the card to the club leader at the booth.', 'Each student can join only one club.', 'Some clubs have only twenty or thirty places, so popular clubs can get full quickly.'],
      { h: 'Some Tips for the Day' },
      ['Wear your school sports clothes, because two shows are on the sports field.', 'If it rains, those shows move into the school hall.', 'Bring your lunch box and a water bottle, because lunch is in your classroom.', 'Keep your sign-up card in your pocket all day.', 'Do you have questions?', 'Teachers in blue T-shirts are in the hall all day, and they are happy to help you.'],
      ['When the band show ends, please go back to your classroom quickly.', 'Your teacher checks your card there.', 'Do not forget your card!', 'Club classes start on Wednesday, September 18.', 'Enjoy the fair, and find a club you love!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['The plan for a day of choosing school clubs', 'A dance show for parents on a Friday night', 'A sign-up card for the Art Club', 'The rules for school lunch in the classrooms'], a: 0,
        why: '第一段說社團博覽日新生會逛攤位、看表演、選社團，接著是當天的時間表和報名方法，主旨是「選社團那天的行程」。', ev: ['choose a club for the school year'] },
      { id: 'q2', k: 'detail', q: 'Where is the Science Club magic show?', opts: ['In Room 105', 'In the school hall', 'On the sports field', 'In the first floor hall'], a: 0,
        why: '看表格 11:00 a.m. 那一列：自然科學社的魔術秀在 105 教室。', ev: ['Room 105'] },
      { id: 'q3', k: 'detail', q: 'How many clubs can each student join?', opts: ['Only one', 'Two', 'Three', 'Any number of clubs'], a: 0,
        why: '文章說每個學生只能參加一個社團。', ev: ['Each student can join only one club.'] },
      { id: 'q4', k: 'infer', q: 'Joe wants a club but has no time at 2:40 p.m. What is TRUE?', opts: ['He needs to sign up before 2:30 p.m.', 'He can sign up after the band show.', 'He can sign up in his classroom.', 'He can sign up next Friday.'], a: 0,
        why: '時間表說報名下午 2:30 就結束 → 2:40 已經來不及，喬一定要在 2:30 以前把卡交給社長。', ev: ['Sign-up time ends'] },
      { id: 'q5', k: 'infer', q: 'Why are booth visits a good idea before students sign up?', opts: ['They can learn about different clubs.', 'Each booth gives them a free lunch.', 'The band show is at the booths.', 'They can join three clubs at one time.'], a: 0,
        why: '文章要大家先問聚會日期、花費，有些社團還要特別的鞋子或工具 → 多看幾攤，才知道哪個社團適合自己。', ev: ['visit three or four booths and talk to the members'] }
    ] },

  { id: 'j070', lv: 4, genre: 'dialogue', topic: 'club', title: 'Dance or Chess?', zh: '跳舞還是下棋？',
    gloss: { chess: '西洋棋', booth: '攤位' },
    body: [
      { who: 'Grace', s: ['Kevin, the club fair is almost over.', 'Whose booth did you like?'] },
      { who: 'Kevin', s: ["I liked the Cooking Club's booth.", 'Their cookies were great.'] },
      { who: 'Grace', s: ['Did you make any cookies there?'] },
      { who: 'Kevin', s: ['Yes, the members showed me how.', 'In the club, they also make dumplings, fried rice, and cakes.', 'I want to cook dinner for my family some day.', 'Last year, my mom was sick for a week, and I could not cook anything for her.'] },
      { who: 'Grace', s: ['That sounds great.', 'But the Cooking Club meets on Thursday from four to six.', 'You often get home late on Thursday.'] },
      { who: 'Kevin', s: ["That's OK.", 'When I get home late, my mom keeps my dinner warm for me.', 'What about you?'] },
      { who: 'Grace', s: ["I can't decide.", 'The Chess Club and the Dance Club both look fun.', 'The Chess Club meets on Monday, and the Dance Club meets on Friday.'] },
      { who: 'Kevin', s: ['Do you play chess?'] },
      { who: 'Grace', s: ['A little.', 'I play with my brother at home on Sunday afternoons.', 'But I lose to him every time, and after an hour, my head hurts!'] },
      { who: 'Kevin', s: ['Whose idea is the Chess Club?', "Your brother's?"] },
      { who: 'Grace', s: ['Yes.', 'He was in it last year, and he loves it.', 'But I love music, and I dance in my room every night.'] },
      { who: 'Kevin', s: ['Is the Dance Club hard?'] },
      { who: 'Grace', s: ['Yes, it is not easy.', 'The members practice a lot, and they have a big show in December.', 'I feel afraid when many people look at me.'] },
      { who: 'Kevin', s: ['But you dance every night, so the practice is not a problem for you.', 'And your friends can sit in the front row at the show.', 'Then choose the Dance Club.', 'Your brother can teach you chess at home on weekends.'] },
      { who: 'Grace', s: ['Good idea!', 'Before I sign up, I can ask Ms. Lin about the practice days.'] },
      { who: 'Kevin', s: ['Ms. Lin, our PE teacher?'] },
      { who: 'Grace', s: ['Yes.', 'She teaches the Dance Club, too.', 'She was a dancer when she was young.'] },
      { who: 'Kevin', s: ['Hurry up.', 'Sign-up time ends at 2:30, and it is already two o\'clock.'] },
      { who: 'Grace', s: ['Oh no!', 'Thanks, Kevin.', 'I can find Ms. Lin at the Dance Club booth right now.', 'See you in class!'] },
      { who: 'Kevin', s: ['Good luck!', 'I need to go and sign up for the Cooking Club, too.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are Grace and Kevin mainly talking about?', opts: ['Their choices of school clubs', 'Cookies from the Cooking Club', "Grace's brother's chess games", 'Their dinner on Thursday'], a: 0,
        why: '兩人在社團博覽會快結束時討論：凱文喜歡烹飪社、葛瑞絲在西洋棋社和熱舞社之間猶豫，整段都在講要選哪個社團。', ev: ["I can't decide."] },
      { id: 'q2', k: 'detail', q: 'When does the Cooking Club meet?', opts: ['On Thursday from four to six', 'On Thursday from two to four', 'On weekends at home', 'Every night after dinner'], a: 0,
        why: '葛瑞絲說烹飪社星期四四點到六點聚會。', ev: ['meets on Thursday from four to six'] },
      { id: 'q3', k: 'infer', q: 'Which club does Grace probably choose?', opts: ['The Dance Club', 'The Chess Club', 'The Cooking Club', 'The Music Club'], a: 0,
        why: '葛瑞絲說她愛音樂、每天晚上在房間跳舞，凱文建議選熱舞社，她回答「好主意」 → 她應該會選熱舞社。', ev: ['Then choose the Dance Club.', 'Good idea!'] },
      { id: 'q4', k: 'infer', q: 'Why does Kevin tell Grace to hurry up?', opts: ['She has only thirty minutes to sign up.', 'Their class starts in five minutes.', 'Ms. Lin is going home now.', 'The cookies are almost gone.'], a: 0,
        why: '凱文說報名 2:30 結束，現在已經兩點 → 只剩三十分鐘，所以要她快一點。', ev: ['Sign-up time ends at 2:30'] },
      { id: 'q5', k: 'ref', q: 'What does "it" mean in "He was in it last year"?', opts: ['The Chess Club', 'The Dance Club', 'The Cooking Club', 'The club fair'], a: 0,
        why: '凱文問西洋棋社是不是哥哥的主意，葛瑞絲說是，接著說哥哥去年就在「它」裡面 → it 指西洋棋社。', ev: ['He was in it last year'] }
    ] },

  { id: 'j071', lv: 4, genre: 'diary', topic: 'club', title: 'My First Day at Guitar Club', zh: '吉他社第一天',
    gloss: { chords: '和弦' },
    body: [
      { h: 'Wednesday, September 25, Sunny' },
      ['Today was my first day at the Guitar Club.', 'All morning, I was a little nervous, because I did not have a guitar of my own.', 'But the club lends guitars to new members, so I did not need to worry.', 'At lunch, I told my friends about the club, and they wished me good luck.', 'When the bell rang at 3:30, I ran to the music room with my bag.', 'There were twelve students and one teacher, Ms. Hsu.'],
      ['Before we played anything, Ms. Hsu showed us the parts of a guitar.', 'She also taught us how to sit and how to hold the guitar on our legs.', 'Then we learned two easy chords.', 'After ten minutes, my fingers hurt.', 'The strings felt hard and thin under my fingers.', 'Ms. Hsu smiled and said, "Everyone feels this in the first week."', 'At the end, we played the two chords together, and it sounded like a real song!'],
      ['A girl next to me had a beautiful blue guitar.', 'I asked her, "Whose guitar is that?"', '"It\'s my cousin\'s.', 'She gave it to me last summer," she answered.', 'Her name is Zoe, and she lives on my street.', 'Zoe can already play five songs.', 'When my fingers were in the wrong place, she showed me the right way.'],
      ['After the club ended, Zoe and I walked to the bus stop together.', 'We played our new chords in the air with our fingers and laughed.', 'When the bus came, we sat together and talked about music all the way home.', 'She told me about her favorite singers, and I told her about my old piano lessons.', 'Zoe gets off one stop after me, so we can take the bus together every Wednesday.'],
      ['After dinner, I practiced the chords on my desk with my fingers for fifteen minutes.', 'I also wrote the names of the two chords on a small card, and now it is on my wall.', 'Mom watched me and laughed, "Are you playing a guitar or a desk?"', 'Dad says he can buy me a guitar in December if I still love it then.'],
      ['My fingers still hurt now, but I am very happy.', 'I have a new hobby and a new friend.', 'I can\'t wait for next Wednesday!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ["The writer's first Guitar Club meeting", 'A good blue guitar for sale', "Zoe's cousin and her summer trip", 'A long bus ride to a music school'], a: 0,
        why: '日記第一句就說今天是第一次去吉他社，後面寫學和弦、認識柔伊、一起回家，整篇在記吉他社第一天。', ev: ['Today was my first day at the Guitar Club.'] },
      { id: 'q2', k: 'detail', q: 'How many students were in the music room?', opts: ['Twelve', 'Two', 'Ten', 'Twenty'], a: 0,
        why: '第一段說音樂教室裡有十二個學生和一位老師。', ev: ['There were twelve students and one teacher'] },
      { id: 'q3', k: 'detail', q: 'Who gave Zoe the blue guitar?', opts: ['Her cousin', 'Her mother', 'Ms. Hsu', 'The writer'], a: 0,
        why: '柔伊說吉他是表姊的，表姊去年夏天送給她。', ev: ['She gave it to me last summer'] },
      { id: 'q4', k: 'infer', q: 'How does the writer probably feel about the Guitar Club?', opts: ['Excited about the next meeting', 'Angry because the fingers hurt', 'Worried about the bus ride', 'Bored with the easy chords'], a: 0,
        why: '雖然手指還在痛，作者說很開心，最後還說「等不及下週三了」 → 很期待下次社團。', ev: ["I can't wait for next Wednesday!"] },
      { id: 'q5', k: 'vocab', q: 'What does "hobby" mean in "I have a new hobby"?', opts: ['嗜好', '功課', '工作', '樂器行'], a: 0,
        why: '作者參加吉他社、學彈吉他，這是空閒時喜歡做的事，所以 hobby 是「嗜好」。', ev: ['I have a new hobby and a new friend.'] }
    ] },

  { id: 'j072', lv: 4, genre: 'info', topic: 'plant', title: 'A Year in the School Garden', zh: '校園菜園的一年',
    gloss: { soil: '泥土' },
    body: [
      ['The Garden Club at our school has twenty members.', 'They take care of a small garden behind the library.', 'Their teacher, Mr. Huang, grew up on a farm in Yunlin.', 'The members come from all three grades, and they meet every Tuesday after school.', 'But a garden needs people on other days, too.'],
      ['In late September, the members get the garden ready.', 'Before they plant the seeds, they clean the ground and put old leaves into the soil.', 'The old leaves help the soil stay soft.', 'When the weather turns cool, they plant cabbage, carrots, and green onions.', 'Carrot seeds are very small, so the members plant them in long, straight lines.', 'Mr. Huang shows them how deep each kind of seed needs to go.'],
      ['After the seeds come up, the members water them every morning before class.', 'Each member waters the garden on one day of the week.', 'When bugs eat the leaves, the members do not use anything bad for the earth.', 'They pick the bugs off by hand.', 'They also put a net over the young cabbages, so birds cannot eat the soft leaves.', 'On rainy days, nobody needs to bring water, and everyone is happy about that.'],
      ['In December, the vegetables are ready.', 'The cabbages are big and heavy, and the carrots come out of the soil orange and sweet.', 'The club gives some of them to the school kitchen, and the cooks make vegetable soup for lunch.', 'The members take the rest home to their families.'],
      ['The club also keeps a garden diary.', 'Every week, one member writes about the weather, the plants, and the bugs in it.', 'When something goes wrong, the members can look back and learn from it.', 'Next year, new members can read it, too.'],
      ['Club leader Rose says, "Our garden teaches us a lot.', 'Good food needs time and care."', 'In spring, the club plants sunflowers, and the garden turns yellow.', 'Many students come to take photos there after lunch.', 'Then, in late summer, the members start a new year in the garden again.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['What the Garden Club does in its garden', 'How the school cooks make soup', "Mr. Huang's life on a farm", 'Why sunflowers turn yellow'], a: 0,
        why: '文章從九月整地、播種，到澆水、抓蟲、十二月收成，都在講園藝社在菜園裡做的事。', ev: ['They take care of a small garden behind the library.'] },
      { id: 'q2', k: 'detail', q: 'What do the members do with the bugs?', opts: ['They pick them off by hand.', 'They give them to the cooks.', 'They put them into the soil.', 'They feed them old leaves.'], a: 0,
        why: '第三段說蟲吃葉子時，社員不用對地球不好的東西，而是用手把蟲抓掉。', ev: ['They pick the bugs off by hand.'] },
      { id: 'q3', k: 'infer', q: 'Why do the students in the school probably eat vegetable soup in December?', opts: ['The Garden Club gives vegetables to the kitchen.', 'The cooks grow vegetables behind the library.', 'Mr. Huang brings vegetables from Yunlin.', 'The members cook soup every morning.'], a: 0,
        why: '十二月菜長好了，社團把一部分送去學校廚房，廚師就拿來煮蔬菜湯 → 午餐的湯來自園藝社的菜。', ev: ['The club gives some of them to the school kitchen'] },
      { id: 'q4', k: 'vocab', q: 'What does "care" mean in "Good food needs time and care"?', opts: ['照顧', '金錢', '運氣', '比賽'], a: 0,
        why: '社員每天澆水、抓蟲、照料菜園，菜才長得好，所以 care 是「照顧、用心」。', ev: ['Good food needs time and care.'] },
      { id: 'q5', k: 'ref', q: 'In paragraph 3, what does "them" mean in "the members water them every morning"?', opts: ['The seeds', 'The bugs', 'The old leaves', 'The cooks'], a: 0,
        why: '同一句前半說「種子發芽以後」，所以 them 指的是「種下去的種子（長出的小苗）」，社員每天早上幫它們澆水。', ev: ['the members water them every morning'] }
    ] },

  { id: 'j073', lv: 4, genre: 'notice', topic: 'school', title: 'Whose Things Are These?', zh: '這些是誰的東西？',
    gloss: { owner: '主人' },
    body: [
      { h: 'Lost and Found: Club Building' },
      ['After club time last Friday, our cleaning team found these things in the club building.', 'They are in the school office now.'],
      { table: [['Thing', 'Where we found it', 'Note'], ['A black water bottle', 'Music room', 'The name "Ray" is on it.'], ['A pair of white sports shoes', 'Dance room', 'Size 24, no name'], ['A blue pencil box', 'Science room', 'Three red pens inside'], ['A brown jacket', 'Art room', 'A key in the pocket'], ['A yellow umbrella', 'Chess room', 'The name "Mia Lin" is on the handle.'], ['A pair of glasses in a gray box', 'Computer room', 'A phone number is inside the box.']] },
      ['Is one of these things yours?', 'Please come to the school office and get it.', 'You can visit the office from 7:40 in the morning until 4:50 in the afternoon on school days.', 'When you come, tell us the color of your thing and one other thing about it.', 'The office is next to the stairs on the first floor.', 'Please also bring your student card with you.', 'Only the owner can take a thing home, so you cannot get things for your friends.'],
      ['The shoes and the jacket have no names, so we need your help.', 'Please ask your club members about them.'],
      ['We called the phone number in the glasses box, but nobody answered.', 'If the glasses are yours, please come soon.', 'You probably need them in class every day!'],
      { h: 'Tips from the Cleaning Team' },
      ['Every week, we find many lost things in the club rooms after club time.', 'Before you leave a room, look around your chair and under your desk.', 'Put your things into your bag before club time ends, not after.', 'Then you do not need to run back to the club building the next morning.'],
      ['After two weeks, we give the things with no owner to a second-hand shop for children.', 'Last month, we gave the shop thirty things, like caps, bottles, and even a small guitar.', 'Please do not let your things go there!', 'A name on each thing helps it come back to you quickly.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['Lost things from the club building', 'New rules for the club rooms', 'A sale at a second-hand shop', 'Cleaning tips for the music room'], a: 0,
        why: '告示標題是「失物招領」，表格列出在社團大樓撿到的東西，請失主到辦公室領回，主旨是社團大樓的遺失物。', ev: ['found these things in the club building'] },
      { id: 'q2', k: 'detail', q: 'Where did the cleaning team find the blue pencil box?', opts: ['In the science room', 'In the music room', 'In the dance room', 'In the art room'], a: 0,
        why: '看表格 A blue pencil box（藍色鉛筆盒）那一列：在自然教室找到，裡面有三支紅筆。', ev: ['Science room'] },
      { id: 'q3', k: 'detail', q: 'When can students get their things?', opts: ['From 7:40 a.m. until 4:50 p.m. on school days', 'Only after club time on Fridays', 'From 7:40 p.m. until 9:00 p.m. on weekends', 'Only during the two weeks after June'], a: 0,
        why: '告示說辦公室上學日早上 7:40 到下午 4:50 開放，可以去領。', ev: ['from 7:40 in the morning until 4:50 in the afternoon'] },
      { id: 'q4', k: 'infer', q: 'Ray is a student in the Music Club. What can we learn?', opts: ['The black water bottle is probably his.', 'The brown jacket is probably his.', 'He works on the cleaning team.', 'He wears size 24 shoes.'], a: 0,
        why: '表格裡黑色水壺是在音樂教室找到的，上面寫著 Ray → 參加音樂社的雷應該就是水壺的主人。', ev: ['The name "Ray" is on it.'] },
      { id: 'q5', k: 'ref', q: 'What does "them" mean in "Please ask your club members about them"?', opts: ['The shoes and the jacket', 'The red pens', 'The club members', 'The school office'], a: 0,
        why: '前一句說鞋子和外套沒有寫名字，所以 them 指的是「那雙鞋和那件外套」，請大家問問社員。', ev: ['Please ask your club members about them.'] }
    ] },

  { id: 'j074', lv: 4, genre: 'story', topic: 'family', title: 'The Surprise at Seven', zh: '七點的驚喜',
    body: [
      ['Last Sunday was Mom\'s birthday.', 'For a whole week, Dad, my sister, and I planned a surprise for her.', 'Dad ordered the cake, my sister got the camera ready, and I wrote a long card.', 'On Sunday afternoon, Dad asked Mom to buy some things for dinner, so she went out.', 'While she was out, we got everything ready and turned off all the lights.', 'At seven in the evening, she came home from the supermarket with two heavy bags.', 'She opened the door and called, "Hello!"', '"Where is everybody?"', 'No one answered.', 'The living room was dark and quiet.'],
      ['What was her family doing at that moment?', 'Dad was hiding in the kitchen with a big chocolate cake.', 'My sister Lily was standing behind the sofa with a camera.', 'I was holding a long card under the table.', 'Our dog, Lucky, was sleeping by the door.', 'We were all trying hard not to laugh.', 'My heart was beating fast, and my hands were a little wet.'],
      ['While Mom was taking off her shoes, Lucky woke up and barked.', 'Lily laughed, and we all jumped out.', '"Happy birthday!" we shouted.', 'Dad turned on the lights, and Lily took a photo.', 'In the photo, Mom was smiling and crying at the same time.', 'She put down her heavy bags and said, "You really got me!"', 'Lucky ran around us and barked again, so everyone laughed.'],
      ['That night, Dad cooked Mom\'s favorite fish soup, and Lily helped him with the rice.', 'We sang "Happy Birthday" together, and Mom made a wish before she cut the cake.', 'She said, "I do not need any gifts.', 'You three are my gifts."', 'After dinner, Mom read my card.', 'On it, I wrote ten things about her, like her funny songs and her warm hands.', 'She read it out to everyone at the table.', 'When she got to the part about her funny songs, we all laughed.', 'Then Mom started to sing one of those songs for us.', 'She gave me a big hug and put the card on the fridge.', 'It is still there today.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ["A birthday surprise for Mom", "A trip to the supermarket", "Lucky's birthday party", "How Dad made a cake"], a: 0,
        why: '故事寫媽媽生日那晚，全家躲起來等她回家，一起喊生日快樂，主旨是給媽媽的生日驚喜。', ev: ['"Happy birthday!" we shouted.'] },
      { id: 'q2', k: 'detail', q: 'What was Lily doing when Mom came home?', opts: ['Standing behind the sofa with a camera', 'Hiding in the kitchen with a cake', 'Holding a card under the table', 'Sleeping by the door with the dog'], a: 0,
        why: '第二段說妹妹莉莉拿著相機站在沙發後面；拿蛋糕的是爸爸、拿卡片的是「我」。', ev: ['My sister Lily was standing behind the sofa with a camera.'] },
      { id: 'q3', k: 'infer', q: 'Why did nobody answer Mom at first?', opts: ['They wanted to surprise her.', 'They were out at the supermarket.', 'They were all asleep in bed.', 'They did not hear the door.'], a: 0,
        why: '大家其實都在家，只是躲在廚房、沙發後、桌子下 → 為了給媽媽驚喜，所以故意不出聲。', ev: ['Dad was hiding in the kitchen with a big chocolate cake.'] },
      { id: 'q4', k: 'infer', q: 'How did Mom probably feel when everyone jumped out?', opts: ['Surprised and very happy', 'Angry and tired', 'Afraid and sad', 'Bored and sleepy'], a: 0,
        why: '照片裡媽媽同時在笑又在哭，後來還給「我」一個大擁抱 → 她是又驚訝又感動的開心。', ev: ['Mom was smiling and crying at the same time'] },
      { id: 'q5', k: 'ref', q: 'What does "It" mean in "It is still there today"?', opts: ['The card', 'The cake', 'The camera', 'The photo'], a: 0,
        why: '前一句說媽媽把卡片貼在冰箱上，所以 It 指的是「那張卡片」，到今天還在冰箱上。', ev: ['It is still there today.'] }
    ] },

  { id: 'j075', lv: 4, genre: 'table', topic: 'family', title: 'Saturday Morning at Nine', zh: '星期六早上九點',
    body: [
      ['Last Saturday, our English teacher, Mr. Lee, gave us some fun homework.', 'We asked our family one question: "What were you doing at nine o\'clock this morning?"', 'Then we wrote the answers in a table.', 'I asked my family the question at dinner on Saturday night.', 'Everyone answered, and some answers made us laugh.', 'Here is my table.'],
      { table: [['Family member', 'What he or she was doing at 9:00 a.m.'], ['Grandpa', 'Taking a walk by the river with his friends'], ['Grandma', 'Watering the flowers on the balcony'], ['Dad', 'Washing the car in front of the house'], ['Mom', 'Making breakfast for everyone'], ['My brother Andy', 'Sleeping in bed'], ['Me', 'Reading comics in my room']] },
      ['While Mom was cooking, the rest of us were busy too.', 'She was making eggs and sweet soy milk, and the whole house smelled great.', 'Only Andy was still in bed.', 'When Mom called us for breakfast at 9:30, he finally got up.', 'His hair looked like a bird\'s nest, and we all laughed.', 'Dad came in at the same time with wet shoes, and Mom told him to take them off at the door.'],
      ['At the table, Grandpa told us about his walk.', 'He saw a big white bird by the river.', 'It was standing on one leg in the water.', 'Grandpa and his friends watched it quietly for ten minutes, and then it flew away over the water.', 'Grandpa walks by the river every Saturday, and he always comes home with a story.', 'Grandma gave Grandpa a cup of hot tea and said, "Next Saturday, I can go with you."'],
      ['On Monday, Mr. Lee read some of our tables in class.', 'In Tom\'s family, everyone was sleeping at nine o\'clock, even the dog!', 'In Kate\'s family, everyone was getting ready for a long trip to Kaohsiung.', 'My table was not very exciting, but Mr. Lee liked the part about the bird.', 'Then he asked us, "What do these tables tell you?"', 'Lucy answered, "Every family has a different Saturday morning."'],
      ['From this homework, I learned one thing.', 'My family is busy on Saturday mornings, but we always eat breakfast together.', 'Next Saturday, I want to get up early and walk by the river with Grandpa and Grandma.', 'Maybe I can see the white bird, too.']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'What was Dad doing at nine o\'clock?', opts: ['Washing the car', 'Making breakfast', 'Taking a walk', 'Reading comics'], a: 0,
        why: '看表格 Dad（爸爸）那一列：九點時在房子前面洗車。', ev: ['Washing the car in front of the house'] },
      { id: 'q2', k: 'detail', q: 'Who was watering the flowers on the balcony?', opts: ['Grandma', 'Grandpa', 'Mom', 'Andy'], a: 0,
        why: '看表格 Grandma（奶奶）那一列：在陽台幫花澆水。', ev: ['Watering the flowers on the balcony'] },
      { id: 'q3', k: 'infer', q: 'Why did everyone laugh at Andy?', opts: ['His hair was a mess after sleeping.', 'He was reading funny comics in bed.', 'He saw a big white bird by the river.', 'He made breakfast for everyone.'], a: 0,
        why: '安迪睡到九點半才起床，頭髮看起來像鳥巢 → 剛睡醒頭髮亂七八糟，大家才會笑。', ev: ["His hair looked like a bird's nest"] },
      { id: 'q4', k: 'vocab', q: 'What does "the rest of us" mean in "the rest of us were busy too"?', opts: ['我們其他人', '我們全部休息', '我們的早餐', '我們最後一個人'], a: 0,
        why: '前面說媽媽在煮飯，這句說「我們其他人」也很忙：爺爺散步、奶奶澆花、爸爸洗車，所以 the rest of us 是「我們其他人」。', ev: ['the rest of us were busy too'] },
      { id: 'q5', k: 'ref', q: 'In paragraph 3, what does "It" mean in "It was standing on one leg in the water"?', opts: ['The big white bird', 'The river', "Grandpa's friend", 'The cup of tea'], a: 0,
        why: '前一句說爺爺在河邊看到一隻大白鳥，所以 It 指的是「那隻大白鳥」，牠單腳站在水裡。', ev: ['It was standing on one leg in the water.'] }
    ] },

  { id: 'j076', lv: 4, genre: 'diary', topic: 'trip', title: 'Rain on Our Farm Trip', zh: '農場校外教學遇到雨',
    body: [
      { h: 'Thursday, October 17, Cloudy and Rainy' },
      ['Today our class visited a farm in Yilan.', 'We left school at seven thirty, and the bus ride took about an hour and a half.', 'On the way, we saw green mountains with white clouds on top.', 'Our teacher, Ms. Chang, told us to bring hats and water bottles.', 'In the morning, the sky was gray, but there was no rain.'],
      ['At ten o\'clock, we were walking through the rice fields with the farmer, Mr. Kao.', 'While he was telling us about the ducks in the fields, big drops of rain fell on our heads.', 'Everyone ran to an old house near the fields.', 'When we got inside, my shoes were full of water.', 'We took off our shoes and socks and put them by the door.', 'Mr. Kao laughed and said, "Welcome to Yilan weather!"'],
      ['Mr. Kao\'s wife was cooking in the kitchen.', 'She gave us hot tea and sweet potatoes.', 'She cooked the sweet potatoes in a big black pot over a fire.', 'The house was about one hundred years old, and the wood floor felt cool and smooth.', 'We sat on the floor and listened to the rain on the roof.', 'While we were eating, Mr. Kao showed us some old farm tools.', 'Some of them were very heavy, and Ben could not lift one.', 'Mr. Kao said, "Long ago, farmers did all the work by hand."'],
      ['After lunch, the rain stopped, and soon the sun was shining over the fields.', 'We went back to the fields and saw the ducks.', 'They were swimming happily in the water.', 'Some of us tried to catch a duck, but they were too fast for us.', 'Mr. Kao said, "Ducks love rainy days!"', '"They also eat the bugs in my fields, so I do not need anything bad for my rice."', 'Before we left, Mrs. Kao gave each of us a small bag of rice from the farm.'],
      ['On the bus home, my socks were still wet, but I was smiling.', 'Next to me, Amy was sleeping with her bag of rice in her arms.', 'At dinner, Mom cooked the farm rice for us, and it tasted really sweet.', 'The rain did not stop our fun.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ['A rainy but fun day at a farm', 'Sweet potatoes from a farm kitchen', 'Why ducks love rainy days', 'A bus ride home from Yilan'], a: 0,
        why: '日記寫到宜蘭農場校外教學，中途下大雨躲進老房子，雨停後又去看鴨子，最後說雨沒有影響他們的樂趣。', ev: ['The rain did not stop our fun.'] },
      { id: 'q2', k: 'detail', q: 'What were the students doing at ten o\'clock?', opts: ['Walking through the rice fields', 'Eating sweet potatoes in the house', 'Sitting on the bus to Yilan', 'Looking at old farm tools'], a: 0,
        why: '第二段說十點時，大家正跟著高先生走過稻田。', ev: ["At ten o'clock, we were walking through the rice fields"] },
      { id: 'q3', k: 'detail', q: "What did Mr. Kao's wife give the students?", opts: ['Hot tea and sweet potatoes', 'Rice and duck soup', 'Dry socks and shoes', 'Old farm tools'], a: 0,
        why: '第三段說高太太給大家熱茶和地瓜。', ev: ['She gave us hot tea and sweet potatoes.'] },
      { id: 'q4', k: 'infer', q: 'Why were the writer\'s shoes full of water?', opts: ['The writer ran through the rain to the house.', 'The writer fell into the rice field.', 'The ducks played with the shoes.', 'Mr. Kao washed the shoes in the kitchen.'], a: 0,
        why: '雨突然落下來，大家跑去老房子躲雨，一進去鞋子就裝滿水 → 是在雨中跑過去才弄濕的。', ev: ['Everyone ran to an old house near the fields.', 'When we got inside, my shoes were full of water.'] },
      { id: 'q5', k: 'vocab', q: 'What does "lift" mean in "Ben could not lift one"?', opts: ['舉起來', '找到', '買下', '畫出來'], a: 0,
        why: '前半句說有些舊農具很重，所以班「舉不起來」，lift 是「舉起、抬起」。', ev: ['Ben could not lift one'] }
    ] },

  { id: 'j077', lv: 4, genre: 'dialogue', topic: 'friend', title: 'Three Missed Calls', zh: '三通未接來電',
    gloss: { headphones: '耳機' },
    body: [
      { who: 'Sam', s: ['Hi, Judy.', 'I called you three times last night, but you never answered.', 'I was a little worried about you.'] },
      { who: 'Judy', s: ['Sorry, Sam.', 'My phone was on my desk all night.', 'What time did you call?'] },
      { who: 'Sam', s: ['The first time was at eight.', 'Then I called at eight thirty and again at nine.', 'I also sent you a message after my last call.'] },
      { who: 'Judy', s: ['At eight, I was taking a shower.', 'I always take a shower right after dinner.'] },
      { who: 'Sam', s: ['And at eight thirty?'] },
      { who: 'Judy', s: ['I was helping my dad in the kitchen.', 'My mom was working late, so Dad and I cleaned up after dinner.', 'We were washing the dishes, and the water was really loud.'] },
      { who: 'Sam', s: ['What about nine?', 'That was my last call.'] },
      { who: 'Judy', s: ['Oh, at nine I was doing my math homework with my headphones on.', 'I always listen to music when I do math.', 'At ten, I saw your missed calls, but it was too late to call you back.', 'I did not read your message, because I went to bed right away.', 'Why did you call?', 'Was something wrong?'] },
      { who: 'Sam', s: ['No, it was good news.', 'Mr. Lin gave us a new date for our science report.', 'It is due next Tuesday, not this Friday.'] },
      { who: 'Judy', s: ['Great!', 'Now we have the whole weekend for it.', 'But why did Mr. Lin change the date?'] },
      { who: 'Sam', s: ['Many students have a big English test on Friday, so he gave us a few extra days.', 'While you were washing dishes, I was finishing my part of the report.', "Let's meet at the library on Saturday morning."] },
      { who: 'Judy', s: ['OK.', 'I can bring my notes and some snacks.', 'My part about the moon is almost done, too.', 'See you there at ten!'] },
      { who: 'Sam', s: ['We cannot eat in the library, so let\'s eat the snacks in the park after we finish.', 'And next time, I can call your home phone first!'] },
      { who: 'Judy', s: ['Good idea.', 'Our home phone is in the living room, so somebody always hears it.', 'Or you can just ask for my dad.', 'After eight, he is always in the kitchen!'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are Sam and Judy mainly talking about?', opts: ["Why Judy did not answer Sam's calls", 'How to wash dishes quickly', "Judy's math homework last night", 'A new library near their school'], a: 0,
        why: '山姆說昨晚打了三通電話都沒人接，茱蒂一一說出那些時間她在做什麼，最後才講到打電話的原因，主要在談她為什麼沒接。', ev: ['I called you three times last night, but you never answered.'] },
      { id: 'q2', k: 'detail', q: 'What was Judy doing at eight thirty?', opts: ['Helping her dad in the kitchen', 'Taking a shower', 'Doing her math homework', 'Finishing her part of the report'], a: 0,
        why: '茱蒂說八點半時她在廚房幫爸爸洗碗；八點在洗澡、九點在寫數學。', ev: ['I was helping my dad in the kitchen.'] },
      { id: 'q3', k: 'infer', q: 'Why did Judy probably not hear the phone at nine?', opts: ['She had her headphones on.', 'Her phone was in the kitchen.', 'She was sleeping in her room.', 'The water was very loud.'], a: 0,
        why: '九點時她戴著耳機寫數學作業 → 耳機蓋住了聲音，所以聽不到手機響。水聲很大是八點半洗碗時的事。', ev: ['at nine I was doing my math homework with my headphones on'] },
      { id: 'q4', k: 'infer', q: 'How does Judy probably feel about the news?', opts: ['Happy about the new date', 'Angry about the science report', 'Worried about her phone', 'Sad about the library'], a: 0,
        why: '聽到報告延到下週二，茱蒂說「太好了！現在整個週末都可以做」 → 她很高興多了時間。', ev: ['Now we have the whole weekend for it.'] },
      { id: 'q5', k: 'ref', q: 'What does "It" mean in "It is due next Tuesday"?', opts: ['The science report', 'The math homework', 'The phone call', 'The library'], a: 0,
        why: '前一句說林老師給了自然報告新的日期，所以 It 指的是「自然報告」，下週二才要交。', ev: ['It is due next Tuesday'] }
    ] },

  { id: 'j078', lv: 4, genre: 'notice', topic: 'animal', title: 'Found: A Little Brown Cat', zh: '撿到一隻小棕貓',
    gloss: { collar: '項圈' },
    body: [
      { h: 'FOUND: A Little Brown Cat' },
      ['Last Monday evening, I was walking home from my piano lesson.', 'When I was passing the park on Lake Road, I heard a soft sound.', 'A little brown cat was sitting under a bench.', 'It was shaking in the rain.', 'It was about 6:30, and the sky was getting dark.', 'Its body was all wet, and it looked very hungry.', 'I waited there with my umbrella for twenty minutes, but nobody came for it.'],
      ['The cat had a red collar, but there was no name on it.', 'I took the cat home and gave it some warm milk.', 'Now it is safe with my family.', 'It is eating well and sleeping a lot on our sofa.', 'The next day, Mom took it to an animal doctor near our home.', 'The doctor checked it and said, "This cat is about one year old, and it is healthy."'],
      { table: [['About the cat', 'Information'], ['Color', 'Brown, with a white tail'], ['Eyes', 'Yellow'], ['Age', 'About one year old'], ['Collar', 'Red, with a small bell'], ['Where I found it', 'Under a bench in the park on Lake Road'], ['When I found it', 'Monday, May 6, about 6:30 p.m.']] },
      ['Is this cat yours?', 'Please tell me its name and show me a photo of it.', 'You can find me at the school office at lunch time.', 'My name is Ted, and I am in Class 8-2.', 'You can also leave a note for me with Ms. Wu, my class teacher.'],
      ['I also put this notice on the board at the park gate and at the pet shop on Lake Road.', 'Please tell your friends and neighbors about it, too.', 'If nobody comes for the cat by the end of May, my family can give it a home.'],
      ['The cat is very friendly.', 'It likes fish, and it plays with a little ball every evening.', 'When I come home from school, it runs to the door to meet me.', 'My sister made a small bed for it from an old box and a towel.', 'At night, it sleeps at the end of my sister\'s bed.', 'My little sister loves the cat and calls it "Cookie."', 'But its real family is probably looking for it.', 'Please help Cookie go home!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ["Finding a lost cat's family", 'Selling a little brown cat', "Ted's piano lessons", 'A new park on Lake Road'], a: 0,
        why: '泰德撿到一隻小棕貓，在告示裡寫出貓的樣子和撿到的地點，請主人來認領，主旨是幫貓找回家人。', ev: ['Please help Cookie go home!'] },
      { id: 'q2', k: 'detail', q: 'Where did Ted find the cat?', opts: ['Under a bench in the park', 'In front of the school office', 'Behind his piano school', 'On the sofa at home'], a: 0,
        why: '告示說貓坐在湖路公園的長椅下，表格也寫在長椅下找到的。', ev: ['A little brown cat was sitting under a bench.'] },
      { id: 'q3', k: 'detail', q: 'What does the cat\'s collar look like?', opts: ['Red, with a small bell', 'White, with a name on it', 'Brown, with a small bell', 'Red, with a white tail'], a: 0,
        why: '看表格 Collar（項圈）那一列：紅色、有一個小鈴鐺；白色的是貓的尾巴。', ev: ['Red, with a small bell'] },
      { id: 'q4', k: 'infer', q: 'Why does Ted ask the owner for the cat\'s name and a photo?', opts: ["So he knows the cat is really that person's", 'So his sister can draw the cat', 'So he can sell the photo', 'So the school can make a poster'], a: 0,
        why: '要說得出貓的名字、拿得出照片，才證明真的是自己的貓 → 泰德想確定把貓交給真正的主人。', ev: ['Please tell me its name and show me a photo of it.'] },
      { id: 'q5', k: 'vocab', q: 'What does "safe" mean in "Now it is safe with my family"?', opts: ['安全的', '生氣的', '很餓的', '很髒的'], a: 0,
        why: '貓原本在雨中發抖，被帶回家、喝了溫牛奶，現在不會淋雨受凍了，所以 safe 是「安全的」。', ev: ['Now it is safe with my family.'] }
    ] },

  { id: 'j079', lv: 4, genre: 'info', topic: 'env', title: 'A Morning at the Beach', zh: '海灘上的早晨',
    gloss: { crab: '螃蟹', cap: '瓶蓋' },
    body: [
      { h: 'School News: The Nature Club Cleans a Beach' },
      ['Last Saturday morning, forty students from the Nature Club went to a beach in Keelung.', 'When they arrived at eight, the beach looked clean from far away.', 'But up close, the students saw a lot of small trash in the sand.', 'Before they started, the club leader gave everyone a pair of gloves.', '"Do not touch glass with your hands," she said.'],
      ['While some students were picking up plastic bottles, others were looking for bottle caps and bags.', 'Two teachers were writing down every kind of trash on a big chart.', 'The sun was hot, so every student wore a hat and drank a lot of water.', 'Some pieces of plastic were very small, like rice, so the students needed to look carefully.'],
      ['At eleven o\'clock, the students stopped and counted the bags.', 'They filled thirty bags with trash.', 'Over half of the trash was plastic.', 'They also found old fishing nets, a few shoes, and even a broken chair.', 'Some people on the beach came over and thanked the students for their work.', 'In the afternoon, a city truck came and took all the trash away.'],
      ['One student, Tina, was cleaning near the rocks when she saw a small crab.', 'The crab was carrying a bottle cap on its back like a little house.', 'Tina gently took the cap off and put the crab back near the water.', 'Everyone clapped for her.', 'Later, Tina said, "A crab needs a real shell, not a piece of our trash."'],
      ['After the work, the students ate lunch under the trees near the beach.', 'They talked about the trash and about ways to use plastic only when they really need it.', 'Some students wanted to stop buying drinks in plastic bottles.', 'Others wanted to tell their families about the beach.', 'Tina wanted to draw a poster about the crab for the school hall.'],
      ['The club leader said, "Plastic stays in the sea for many years.', 'Please bring your own bottle and bag every day."', 'Next time, the club wants to invite parents and little brothers and sisters, too.', 'The Nature Club plans another beach day in spring, and all students can join.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['Students cleaning up a beach', 'How crabs find their homes', 'A swimming class in Keelung', 'Where plastic bottles come from'], a: 0,
        why: '這是一篇校園新聞：自然社四十位學生到基隆海灘撿垃圾，寫了撿到多少、看到什麼，主旨是學生淨灘。', ev: ['forty students from the Nature Club went to a beach in Keelung'] },
      { id: 'q2', k: 'detail', q: 'How many bags of trash did the students fill?', opts: ['Thirty', 'Forty', 'Eleven', 'Eight'], a: 0,
        why: '第三段說他們裝滿了三十袋垃圾；四十是學生人數。', ev: ['They filled thirty bags with trash.'] },
      { id: 'q3', k: 'detail', q: 'What were the two teachers doing?', opts: ['Writing down the kinds of trash', 'Picking up bottle caps', 'Counting the students', 'Carrying the bags to the bus'], a: 0,
        why: '第二段說兩位老師把每一種垃圾記在一張大表上。', ev: ['Two teachers were writing down every kind of trash on a big chart.'] },
      { id: 'q4', k: 'infer', q: 'Why did everyone clap for Tina?', opts: ['She helped the little crab.', 'She filled ten bags alone.', 'She was the club leader.', 'She swam in the sea.'], a: 0,
        why: '緹娜輕輕拿掉螃蟹背上的瓶蓋，再把牠放回水邊 → 她幫助了小螃蟹，大家才為她鼓掌。', ev: ['Tina gently took the cap off and put the crab back near the water.'] },
      { id: 'q5', k: 'ref', q: 'In paragraph 4, what does "its" mean in "on its back"?', opts: ["The crab's", "Tina's", "The rock's", "The bottle's"], a: 0,
        why: '這句的主詞是 The crab（螃蟹），所以 its back 是「螃蟹的背」，牠把瓶蓋背在背上。', ev: ['The crab was carrying a bottle cap on its back'] }
    ] },

  { id: 'j080', lv: 4, genre: 'story', topic: 'home', title: "Where Was Grandpa's Watch?", zh: '爺爺的手錶在哪裡？',
    gloss: { shiny: '閃亮的', detective: '偵探' },
    names: ['Mochi'],
    body: [
      ['On Sunday afternoon, Grandpa could not find his watch.', 'It was an old silver watch, and Grandma gave it to him many years ago.', 'He wears it every day, and he never goes out without it.', '"I had it this morning," he said.', 'Everyone in the family looked in the living room and the bedrooms, but the watch was not there.', 'Dad even looked under the sofa, and Mom checked every coat pocket.', 'Grandpa sat down and looked very sad.'],
      ['Then Lily had an idea.', 'She took out a small notebook and a pen.', '"Grandpa, what were you doing this morning?" she asked.', '"At eight, I was reading the newspaper on the balcony," he said.', '"At ten, I was washing Mochi in the yard.', 'At eleven, I was cooking noodles in the kitchen."', 'Lily wrote down the three times and the three places.', 'She looked at her notes for a minute.', '"Now we know where to look," she said.'],
      ['Lily checked the balcony first, but she found only the newspaper.', 'Then she went to the kitchen and looked next to the stove.', 'She also looked in the noodle pot and under the plates.', 'Nothing.', 'Grandpa was following her from place to place, and he was getting worried.', 'At last, she went out to the yard.', 'Mochi, the family dog, was lying under a tree.', 'He looked up at Lily and moved his tail happily.', 'Next to his feet, Lily saw something shiny.', "It was Grandpa's watch!", 'It was a little dirty, but it was still working.'],
      ['"Grandpa, you took off your watch while you were washing Mochi," Lily said.', '"Then Mochi carried it to his tree."', 'Lily cleaned the watch with a soft cloth and gave it back to Grandpa.', 'Grandpa laughed and put the watch on.', '"Thank you, my little detective," he said.', 'He gave Lily a big hug and a bowl of his noodles.', 'At dinner, Grandpa told the story to the whole family, and everyone laughed.', 'Dad said, "Mochi loves shiny things.', 'Last month, he took my car keys, too!"', 'The next day, Grandpa went to the pet shop with his little detective.', 'Mochi got a new toy, so he did not take the watch again.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ["How Lily found Grandpa's lost watch", 'Why Grandpa likes noodles', 'How to wash a dog in the yard', "Mochi's new toy and his tree"], a: 0,
        why: '故事從爺爺找不到手錶開始，莉莉問爺爺早上在做什麼，一個地方一個地方找，最後在院子找到，主旨是莉莉找到爺爺的手錶。', ev: ['Grandpa could not find his watch'] },
      { id: 'q2', k: 'detail', q: 'What was Grandpa doing at ten o\'clock?', opts: ['Washing Mochi in the yard', 'Reading the newspaper', 'Cooking noodles', 'Looking for his watch'], a: 0,
        why: '爺爺說十點時他在院子幫小狗麻糬洗澡；八點看報紙、十一點煮麵。', ev: ['At ten, I was washing Mochi in the yard.'] },
      { id: 'q3', k: 'infer', q: 'Why did Lily ask Grandpa about his morning?', opts: ['She could look in the places he went.', 'She wanted his newspaper.', 'She was hungry for noodles.', 'The dog was dirty again.'], a: 0,
        why: '知道爺爺早上去過哪些地方（陽台、院子、廚房），就能一個一個去找 → 她問這個是為了找出手錶可能掉在哪。', ev: ['Lily checked the balcony first'] },
      { id: 'q4', k: 'infer', q: 'Why did Mochi get a new toy at the end?', opts: ['So he did not play with the watch again', 'Because it was his birthday', 'Because he was lying under a tree', 'So Lily could find her watch'], a: 0,
        why: '麻糬把手錶叼到樹下，最後說他有了新玩具，就不再拿手錶 → 給新玩具是為了讓牠別再叼走手錶。', ev: ['Mochi got a new toy, so he did not take the watch again.'] },
      { id: 'q5', k: 'vocab', q: 'Grandpa calls Lily "my little detective." What does "detective" mean?', opts: ['偵探', '醫生', '廚師', '老師'], a: 0,
        why: '莉莉問線索、一個地方一個地方找，最後找到手錶，就像在辦案，所以爺爺叫她「小偵探」。', ev: ['"Thank you, my little detective," he said.'] }
    ] }
]);
