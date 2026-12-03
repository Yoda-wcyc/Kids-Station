/* english-reading/data/j6.js — 國二 j 級作者 3（E8-J3）：j101～j120（八下後半，對應八下 u3～u6：副詞、使役、颱風準備、should／must／if、不定代名詞、though、附加問句、that 子句），全部原創。2026-12-03。
   格式見 english-reading/CONTRACT.md，j 級規則見 english-reading/SPEC.md §8；改完跑 node english-reading/check.js j6 */
window.DATA_ER = (window.DATA_ER || []).concat([
  // ---------- u3：副詞、副詞比較、使役 let／make／have（j101～j105） ----------
  { id: 'j101', lv: 4, genre: 'story', topic: 'food', title: "Grandma's Kitchen Lesson", zh: '奶奶的廚房課',
    body: [
      ['Every Sunday, Lily visits her grandma in Tainan.', "Grandma is a very good cook, and her tomato egg soup is Lily's favorite.", 'This Sunday, Lily asked, "Grandma, can you teach me to make the soup?"', 'Grandma smiled and said, "Sure, but you have to listen carefully."'],
      ['First, Grandma let Lily wash the tomatoes.', 'Lily washed them quickly and then picked up a knife.', 'Grandma said, "Slow down and cut slowly, or you may hurt your fingers."', 'Lily cut the tomatoes into small pieces very carefully.', 'It took her a long time, but her fingers stayed safe.'],
      ['Next, Grandma made Lily mix four eggs in a bowl.', 'Then she let Lily cook the tomatoes in a pot with some water.', 'Lily stood next to the stove and watched the pot closely.', 'When the water was hot, she put the eggs in little by little.', 'The kitchen smelled sweet and warm.'],
      ['Twenty minutes later, the soup was ready.', "Lily's dad tasted it first.", '"Wow, this is great!" he said happily.', 'Grandma laughed and said, "Next time, you can make it all by yourself."', 'Lily could not wait for next Sunday.']
    ],
    gloss: { stove: '爐子' },
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['Lily learns to cook a soup', 'Lily buys tomatoes and eggs at the market', "Grandma opens a small restaurant in Tainan", 'Lily cuts her fingers in the kitchen'], a: 0,
        why: '莉莉請奶奶教她煮湯，後面一步一步寫她洗番茄、切番茄、打蛋、煮湯，所以主旨是「莉莉學煮湯」。', ev: ['can you teach me to make the soup?'] },
      { id: 'q2', k: 'detail', q: 'What did Grandma let Lily do first?', opts: ['Wash the tomatoes', 'Mix the eggs', 'Cook the tomatoes', 'Taste the soup'], a: 0,
        why: '第二段第一句：First（首先），奶奶讓莉莉洗番茄。', ev: ['First, Grandma let Lily wash the tomatoes.'] },
      { id: 'q3', k: 'detail', q: 'Who tasted the soup first?', opts: ["Lily's dad", 'Grandma', "Lily's mom", 'Lily'], a: 0,
        why: '最後一段說莉莉的爸爸第一個試喝。', ev: ["Lily's dad tasted it first."] },
      { id: 'q4', k: 'infer', q: 'How does Lily probably feel when the story ends?', opts: ['She wants to cook again soon.', 'She never wants to cook again.', 'She feels angry at her grandma.', 'She wants to buy a new pot.'], a: 0,
        why: '奶奶說下次她可以自己煮，莉莉「等不及下個星期天」→ 她很期待再煮一次。', ev: ['Lily could not wait for next Sunday.'] },
      { id: 'q5', k: 'vocab', q: 'What does "slowly" mean in paragraph 2?', opts: ['慢慢地', '快速地', '小聲地', '開心地'], a: 0,
        why: '奶奶叫莉莉 Slow down（放慢），再說 cut slowly，就是「慢慢地」切，才不會切到手。', ev: ['cut slowly'] }
    ] },

  { id: 'j102', lv: 4, genre: 'notice', topic: 'library', title: 'Rules for the Quiet Reading Room', zh: '安靜閱覽室規則',
    body: [
      { h: 'Welcome to the Quiet Reading Room' },
      ['This term, the school library opened a new reading room on the second floor.', 'It is a place for students to read and study quietly.', 'To keep the room nice for everyone, please follow these rules.'],
      { table: [['Rule', 'Please do this'], ['1', 'Walk in slowly and close the door gently.'], ['2', 'Speak softly, or do not speak at all.'], ['3', 'Turn your phone to silent before you come in.'], ['4', 'Put the books back on the shelves carefully.'], ['5', 'Do not bring any food or drinks.']] },
      ['The library teacher, Ms. Chen, lets students use the room between 7:30 a.m. and 5:00 p.m. on weekdays.', 'Students can stay for one hour at a time.', 'When the room is full, please wait quietly outside the door.', 'Ms. Chen will let you in when a seat is free.'],
      ['Ms. Chen also makes every student write down a name and class on the list by the door.', 'This way, she knows the number of students in the room.', 'Please help us keep the room quiet and clean.', 'Enjoy your reading time!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['The rules for a new reading room', 'A book sale in the library', 'How to borrow books from Ms. Chen', 'The hours of the school store'], a: 0,
        why: '告示一開始說圖書館開了新的閱覽室，請大家遵守這些規則，後面的表格都是規則，所以主旨是「新閱覽室的規則」。', ev: ['please follow these rules'] },
      { id: 'q2', k: 'detail', q: 'Where is the Quiet Reading Room?', opts: ['On the second floor', 'On the first floor', 'Next to the school store', 'Outside the library'], a: 0,
        why: '第一段說新的閱覽室在二樓（on the second floor）。', ev: ['on the second floor'] },
      { id: 'q3', k: 'detail', q: 'How long can a student stay in the room each time?', opts: ['One hour', 'Thirty minutes', 'Two hours', 'All day'], a: 0,
        why: '告示說學生每次可以待一個小時（one hour at a time）。', ev: ['Students can stay for one hour at a time.'] },
      { id: 'q4', k: 'infer', q: 'Which student is following the rules?', opts: ['Mark turns his phone to silent at the door.', 'Amy eats a sandwich while she reads.', 'Ben talks loudly with his friends.', 'Lisa runs into the room after class.'], a: 0,
        why: '規則 3 說進來前把手機轉成靜音；吃東西、大聲講話、用跑的都違反其他規則 → 只有馬克做對。', ev: ['Turn your phone to silent before you come in.'] },
      { id: 'q5', k: 'ref', q: 'What does "It" refer to in the first paragraph?', opts: ['The new reading room', 'The school library', 'The second floor', 'The list by the door'], a: 0,
        why: '前一句說圖書館在二樓開了新的閱覽室，接著說 It 是讓學生安靜讀書的地方，所以 It 指的是「新的閱覽室」。', ev: ['It is a place for students'] }
    ] },

  { id: 'j103', lv: 4, genre: 'diary', topic: 'sport', title: 'My Running Diary', zh: '我的跑步日記',
    body: [
      { h: 'Monday, March 9' },
      ['Our school sports day is in four weeks, and I am in the 800-meter race.', 'Today, Coach Wang made us warm up for fifteen minutes before running.', 'I wanted to run right away, but he said, "Warm up first, or you may hurt your legs."', 'Then I ran two laps, but I ran too fast at the start.', 'After one lap, I felt very tired and walked slowly to the end.'],
      { h: 'Wednesday, March 11' },
      ['Coach Wang watched me run and gave me some advice.', 'He told me to start slowly and run faster at the end.', 'I tried his idea today.', 'This time, I ran more slowly at first, so I still had energy for the last part.', 'My time was better than on Monday!'],
      { h: 'Friday, March 13' },
      ['It rained this afternoon, so we practiced in the gym.', 'We did jumping exercises and ran up and down the stairs.', 'My legs hurt a little now, but I feel stronger.', 'This year, I want to run harder than last year and get a better place in the race.', 'I will keep practicing every day.']
    ],
    gloss: { lap: '（跑道的）一圈' },
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ['How the writer gets ready for a race', 'Why the writer does not like sports', 'A trip to the gym with a friend', "The writer's first day at a new school"], a: 0,
        why: '日記一開始說運動會在四週後、作者要跑 800 公尺，後面三天都在寫練跑，所以主旨是「作者怎麼準備比賽」。', ev: ['and I am in the 800-meter race'] },
      { id: 'q2', k: 'detail', q: 'What did Coach Wang tell the writer to do?', opts: ['Start slowly and run faster at the end', 'Run fast from the start', 'Practice in the gym every day', 'Run two laps before warming up'], a: 0,
        why: '星期三的日記寫：教練叫作者一開始慢慢跑，最後再加快。', ev: ['He told me to start slowly and run faster at the end.'] },
      { id: 'q3', k: 'infer', q: 'Why did the writer feel very tired on Monday?', opts: ['The writer ran too fast at the start.', 'The writer did not sleep well.', 'The writer ran up and down the stairs.', 'It rained during the race.'], a: 0,
        why: '星期一作者說一開始跑太快，跑完一圈就很累、只能用走的 → 累是因為一開始衝太快。', ev: ['but I ran too fast at the start'] },
      { id: 'q4', k: 'infer', q: 'What did the writer probably learn this week?', opts: ['Running too fast at first is not a good idea.', 'Running in the rain is more fun.', 'Warming up is a waste of time.', 'The 800-meter race is too long for the writer.'], a: 0,
        why: '照教練的話先慢後快，成績就比星期一好 → 作者學到「一開始衝太快不好」。', ev: ['My time was better than on Monday!'] },
      { id: 'q5', k: 'ref', q: 'Who does "he" mean in "but he said"?', opts: ['Coach Wang', 'The writer', "The writer's dad", 'A classmate'], a: 0,
        why: '前一句說王教練要大家先暖身，作者想直接跑，but he said 的 he 就是「王教練」。', ev: ['but he said'] }
    ] },

  { id: 'j104', lv: 4, genre: 'table', topic: 'chores', title: 'Our Family Chore Chart', zh: '我們家的家事表',
    body: [
      ['My name is Jenny, and I live with my parents, my grandpa, and my little brother Leo.', 'Last month, our home was always messy, and Mom did almost all the housework by herself.', 'One night, she had a family meeting and made a chore chart for everyone.', 'We all agreed to try it for one month.'],
      { h: 'The Lin Family Chore Chart' },
      { table: [['Person', 'Chore', 'When'], ['Dad', 'Washes the dishes', 'Every night'], ['Mom', 'Cooks dinner', 'Every night'], ['Grandpa', 'Waters the plants', 'Every morning'], ['Jenny', 'Takes out the trash', 'Monday and Friday'], ['Leo', 'Feeds the dog and cleans its bowl', 'Every day']] },
      ['Mom also has us clean our own rooms on Saturday morning.', 'My little brother Leo cleans his room very slowly because he plays with his toys at the same time.', 'Dad does his job the fastest of all.', 'He finishes the dishes in only ten minutes.', 'Leo is only eight, but he loves his job with the dog.'],
      ['Now our home looks much cleaner, and Mom has more free time.', 'Last Sunday, she used that time to take us to the park.', 'Doing chores together makes us feel like a real team.']
    ],
    gloss: { chore: '家事、雜務', messy: '亂七八糟的' },
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ["How Jenny's family shares the housework", "Why Jenny's mom likes to cook", 'A trip to the park on Sunday', 'How to take care of a dog'], a: 0,
        why: '媽媽開家庭會議、做了一張家事表給每個人，後面寫每個人做什麼家事，所以主旨是「全家分擔家事」。', ev: ['made a chore chart for everyone'] },
      { id: 'q2', k: 'detail', q: 'What does Grandpa do every morning?', opts: ['He waters the plants.', 'He washes the dishes.', 'He feeds the dog.', 'He takes out the trash.'], a: 0,
        why: '看表格 Grandpa 那一列：每天早上幫植物澆水。', ev: ['Waters the plants'] },
      { id: 'q3', k: 'detail', q: 'Why does Leo clean his room slowly?', opts: ['He plays with his toys at the same time.', 'He does not like his room.', 'He has to feed the dog first.', 'He cleans the dishes before his room.'], a: 0,
        why: '文章說利奧打掃房間很慢，因為他一邊打掃一邊玩玩具。', ev: ['he plays with his toys at the same time'] },
      { id: 'q4', k: 'vocab', q: 'What does "fastest" mean in "Dad does his job the fastest of all"?', opts: ['最快地', '最慢地', '最乾淨地', '最小心地'], a: 0,
        why: '下一句說爸爸只花十分鐘就洗完碗，比大家都快，所以 the fastest 是「最快地」。', ev: ['Dad does his job the fastest of all.'] },
      { id: 'q5', k: 'ref', q: 'In the chart, what does "its" mean in "cleans its bowl"?', opts: ["The dog's", "Leo's", "Grandpa's", "Mom's"], a: 0,
        why: '表格 Leo 那一列說利奧餵狗、清它的碗，its 指的是「狗的」碗。', ev: ['Feeds the dog and cleans its bowl'] }
    ] },

  { id: 'j105', lv: 4, genre: 'dialogue', topic: 'art', title: 'Band Practice After School', zh: '放學後的樂團練習',
    body: [
      { who: 'Ms. Lin', s: ["OK, everyone, let's play the song from the beginning.", 'Please watch me carefully this time.'] },
      { who: 'Tim', s: ['Ms. Lin, can we play it faster?', 'It sounds more exciting that way.'] },
      { who: 'Ms. Lin', s: ['Fast is fun, Tim, but you all played too quickly last time.', 'The drums were also louder than the other instruments.'] },
      { who: 'Anna', s: ['I could not hear my flute at all.'] },
      { who: 'Ms. Lin', s: ['Right.', 'So I want the drums to play more softly today.', 'And Anna, please play your flute a little more loudly.'] },
      { who: 'Tim', s: ['OK, I will try to play more quietly.'] },
      { who: 'Ms. Lin', s: ['Thank you.', 'Our school concert is only two weeks away, so we need to play well together.', 'Ready?', 'One, two, three, go!'] },
      ['The band played the song again, and this time everyone listened to each other.'],
      { who: 'Anna', s: ['Wow, that sounded much better!'] },
      { who: 'Ms. Lin', s: ['Yes, everyone played beautifully.', 'Tim, your drums helped the song move well, and I could hear the flute clearly.', "Let's practice once more, and then you can go home."] },
      { who: 'Tim', s: ['Can we play it fast just one time at the end?'] },
      { who: 'Ms. Lin', s: ['All right, just once, but only after we play it the right way.'] }
    ],
    gloss: { flute: '長笛' },
    qs: [
      { id: 'q1', k: 'main', q: 'What are they mainly doing?', opts: ['Practicing a song for a concert', 'Buying new drums for the band', 'Watching a concert at school', 'Choosing a new music teacher'], a: 0,
        why: '林老師帶大家從頭練一首歌，還說兩週後就是學校音樂會，所以他們主要在「為音樂會練歌」。', ev: ['Our school concert is only two weeks away'] },
      { id: 'q2', k: 'detail', q: 'What did Ms. Lin want the drums to do today?', opts: ['Play more softly', 'Play faster', 'Play more loudly', 'Stop playing'], a: 0,
        why: '林老師說今天希望鼓打得比較輕柔（more softly）。', ev: ['So I want the drums to play more softly today.'] },
      { id: 'q3', k: 'infer', q: 'Why could Anna probably not hear her flute last time?', opts: ['The drums were too loud.', 'She played the wrong song.', 'She did not come to practice.', 'Ms. Lin talked too much.'], a: 0,
        why: '老師說上次鼓比其他樂器大聲，安娜接著說完全聽不到自己的長笛 → 是鼓聲把長笛蓋過去了。', ev: ['The drums were also louder than the other instruments.'] },
      { id: 'q4', k: 'infer', q: 'How does Ms. Lin probably feel after the band plays again?', opts: ['Happy', 'Angry', 'Bored', 'Sleepy'], a: 0,
        why: '第二次演奏後老師說大家演奏得很美，還稱讚提姆的鼓和安娜的長笛 → 她很滿意、很開心。', ev: ['Yes, everyone played beautifully.'] },
      { id: 'q5', k: 'vocab', q: 'What does "softly" mean in the dialogue?', opts: ['輕柔地、小聲地', '快速地', '大聲地', '整齊地'], a: 0,
        why: '上次鼓太大聲，老師希望鼓 play more softly，就是打得「輕柔、小聲」一點。', ev: ['play more softly today'] }
    ] },

  // ---------- u4：颱風準備、感官動詞、should／must／if（j106～j110） ----------
  { id: 'j106', lv: 4, genre: 'howto', topic: 'weather', title: 'Make a Typhoon Kit', zh: '做一個防颱包',
    body: [
      ['Every summer and fall, a few typhoons come to Taiwan.', 'When a typhoon comes, the power may go off, and the stores may close for a day or two.', 'So every family should have a typhoon kit.', 'Here are some easy steps to make one.'],
      { h: 'Step 1: Find a strong box' },
      ['Choose a strong plastic box with a cover.', 'Your things will stay dry inside it.'],
      { h: 'Step 2: Put in water and food' },
      ['You should keep enough drinking water for each person for three days.', 'Add some bread, cookies, and fruit, because you may not be able to cook.'],
      { h: 'Step 3: Add useful things' },
      ['A flashlight is very important, so do not forget extra batteries.', 'You should also put in some medicine, a small radio, and a towel.'],
      { h: 'Step 4: Check it' },
      ['Put the kit near the front door.', 'Before each typhoon season, check the food and the batteries.', 'If the food is too old, change it for new food.', 'If a battery does not work well, buy a new one.'],
      ['A typhoon kit takes only an hour to make, but it can help your family a lot.', 'Make one with your family this weekend!']
    ],
    gloss: { kit: '一組用品、包', flashlight: '手電筒', batteries: '電池' },
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['How to get a family ready for a typhoon', 'Why typhoons come in summer', 'How to cook without power', 'Where to buy a small radio'], a: 0,
        why: '文章說每個家庭都應該準備防颱包，接著分四個步驟教怎麼做，所以主旨是「怎麼讓家人做好防颱準備」。', ev: ['every family should have a typhoon kit'] },
      { id: 'q2', k: 'detail', q: 'How much drinking water should you keep for each person?', opts: ['Enough for three days', 'Enough for one day', 'Enough for a week', 'Two small bottles'], a: 0,
        why: '步驟 2 說每個人要準備夠喝三天的水。', ev: ['for each person for three days'] },
      { id: 'q3', k: 'detail', q: 'Where should you put the kit?', opts: ['Near the front door', 'Under your bed', 'In the kitchen', 'At school'], a: 0,
        why: '步驟 4 第一句說把防颱包放在前門附近。', ev: ['Put the kit near the front door.'] },
      { id: 'q4', k: 'infer', q: 'Why should people probably check the batteries before each typhoon season?', opts: ['Old batteries may not work well.', 'Batteries are too heavy to carry.', 'The radio needs new music.', 'Stores sell batteries only in summer.'], a: 0,
        why: '步驟 4 說電池不好用就要換新的 → 電池放久了可能沒電，颱風來時手電筒就不能用，所以要先檢查。', ev: ['If a battery does not work well, buy a new one.'] },
      { id: 'q5', k: 'vocab', q: 'What does "extra" mean in Step 3?', opts: ['額外的、多準備的', '很貴的', '舊的', '小的'], a: 0,
        why: '手電筒很重要，所以別忘了 extra batteries，就是「多準備的」電池，沒電時可以換。', ev: ['do not forget extra batteries'] }
    ] },

  { id: 'j107', lv: 4, genre: 'notice', topic: 'school', title: 'Typhoon Day Notice', zh: '颱風假通知',
    body: [
      { h: 'To All Students and Parents' },
      ['A strong typhoon is moving toward Taiwan this week.', 'It may bring heavy rain and strong winds to our city on Thursday and Friday.', 'Please read the information below carefully.'],
      { table: [['If', 'What students should do'], ['The city stops classes', 'Stay at home and check the class website for homework'], ['Classes are on, but it is raining hard', 'Come to school, but leave home earlier than usual'], ['The road near your home is not safe', 'Call your teacher before 8:00 a.m.']] },
      ['The city will tell everyone about classes at 8:00 p.m. on Wednesday.', 'You can check the news on TV or on the city website.'],
      ['Before the typhoon comes, please take your books and sports clothes home from school.', 'On Wednesday afternoon, every class must close its windows before going home.'],
      ['During the typhoon, students must not go to the beach or the river.', 'You should stay in the house and keep away from the windows.', 'If you see any danger, tell an adult right away.', 'Please stay safe, and we will see you soon!'],
      { h: 'Ms. Huang, School Office' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['What students should do about a typhoon', 'How to make a class website', 'Why the beach is fun in summer', 'A new rule about school lunch'], a: 0,
        why: '告示一開始說強颱這週要來，後面的表格和說明都在講停課、上學、待在家裡要怎麼做，所以主旨是「颱風來時學生該怎麼做」。', ev: ['A strong typhoon is moving toward Taiwan this week.'] },
      { id: 'q2', k: 'detail', q: 'When will the city tell everyone about classes?', opts: ['At 8:00 p.m. on Wednesday', 'At 8:00 a.m. on Thursday', 'At 8:00 p.m. on Thursday', 'At 8:00 a.m. on Friday'], a: 0,
        why: '告示說市政府會在星期三晚上 8 點宣布要不要上課；8:00 a.m. 是打電話給老師的時間。', ev: ['at 8:00 p.m. on Wednesday'] },
      { id: 'q3', k: 'detail', q: 'If the city stops classes, what should students do?', opts: ['Stay at home and check the class website', 'Leave home earlier than usual', 'Call the teacher before 8:00 a.m.', 'Go to the school office'], a: 0,
        why: '看表格第一列：市政府停課的話，待在家、上班級網站看功課。', ev: ['Stay at home and check the class website for homework'] },
      { id: 'q4', k: 'infer', q: 'Which student is doing the right thing?', opts: ['Ray stays in the house and away from the windows.', 'Sue walks to the river to look at the water.', 'Max walks to the beach with his dog.', 'Kate plays in the rain near the river.'], a: 0,
        why: '告示說颱風時不能去海邊、河邊，要待在室內、遠離窗戶 → 只有雷做對了。', ev: ['You should stay in the house and keep away from the windows.'] },
      { id: 'q5', k: 'ref', q: 'What does "It" mean in "It may bring heavy rain"?', opts: ['The typhoon', 'The city', 'The school', 'The news'], a: 0,
        why: '前一句說強颱正往台灣移動，接著說 It 可能帶來大雨和強風，所以 It 指的是「颱風」。', ev: ['It may bring heavy rain'] }
    ] },

  { id: 'j108', lv: 4, genre: 'letter', topic: 'family', title: 'An Email from Mia', zh: '美雅寄來的信',
    body: [
      { h: 'Dear Emma,' },
      ['How are you?', 'I want to tell you about our typhoon day last Friday.', 'On Thursday night, my family got ready together.', 'Dad and I put tape on the big windows, and Mom bought bread, eggs, and water.', 'My brother Sam made sure all our phones had full power.'],
      ['On Friday, classes stopped, so I spent the whole day at home.', 'In the morning, I heard the wind blow loudly outside.', 'I saw the trees in the park move from side to side.', 'I felt a little afraid, but my parents made me feel safe.', 'We stayed in the living room and played card games.', 'Sam won three times, and I won twice.'],
      ['In the afternoon, the power went off for about two hours.', 'We used our phone lights and told funny stories.', 'I heard Dad laugh so hard!', 'Then we ate bread with eggs for dinner.'],
      ['By Saturday morning, the sky was blue again.', 'We went out and helped our neighbors clean the street.', 'Everyone worked together, and the street looked clean again by lunchtime.'],
      ['How was your weekend?', 'Write back soon!'],
      { h: 'Love, Mia' }
    ],
    gloss: { tape: '膠帶' },
    qs: [
      { id: 'q1', k: 'main', q: 'Why did Mia write this email?', opts: ['To tell Emma about her typhoon day', 'To ask Emma to play card games', 'To invite Emma to clean the street', 'To tell Emma about her new phone'], a: 0,
        why: '信的開頭就說「我想跟你說上星期五颱風天的事」，後面也都在寫那天發生的事。', ev: ['I want to tell you about our typhoon day last Friday.'] },
      { id: 'q2', k: 'detail', q: "What did Mia's family do when the power went off?", opts: ['They used their phone lights and told stories.', 'They went out to clean the street.', 'They went to bed early.', 'They went out to buy bread and water.'], a: 0,
        why: '第三段說停電時，他們用手機的燈、講好笑的故事。', ev: ['We used our phone lights and told funny stories.'] },
      { id: 'q3', k: 'infer', q: 'Why did Mia and her dad probably put tape on the windows?', opts: ['To keep the windows safe from the strong wind', 'To make the windows look nice', 'To stop the sun from coming in', 'To write messages on them'], a: 0,
        why: '這是颱風來的前一晚做的準備，隔天風很大 → 貼膠帶是為了保護窗戶、不怕強風。', ev: ['Dad and I put tape on the big windows'] },
      { id: 'q4', k: 'infer', q: 'How did Mia probably feel after the typhoon?', opts: ['Happy because everyone helped each other', 'Angry because there was no school', 'Sad because she lost a card game', 'Bored because the power went off'], a: 0,
        why: '颱風走了以後，大家一起幫鄰居清街道，中午前就乾淨了 → 美雅寫得很開心。', ev: ['Everyone worked together'] },
      { id: 'q5', k: 'ref', q: 'Who does "We" mean in "We stayed in the living room"?', opts: ['Mia and her family', 'Mia and Emma', 'Mia and her neighbors', 'Mia and her classmates'], a: 0,
        why: '前一句說爸媽讓她覺得很安全，接著 We 一起待在客廳玩牌，所以 We 是「美雅和家人」。', ev: ['We stayed in the living room'] }
    ] },

  { id: 'j109', lv: 4, genre: 'story', topic: 'animal', title: 'A Sound Under the Car', zh: '車子底下的聲音',
    body: [
      ['One rainy evening, Kevin was walking home from the bus stop.', 'Suddenly, he heard something cry under a car.', 'He looked down and saw a small gray kitten.', 'It was wet and shaking.'],
      ['Kevin wanted to pick it up right away, but he remembered his mom\'s words.', 'She always tells him to call her first at times like this.', 'So he called his mom and told her about the kitten.', 'His mom said, "Stay there and wait for me."', 'She came ten minutes later with an old box and a towel.'],
      ['They put the kitten into the box carefully.', 'Kevin touched its body, and it felt very cold.', 'Mom said, "We must take it to an animal doctor tonight."'],
      ['At the animal hospital, the doctor checked the kitten.', 'She said, "It is very young, but it should be fine after some warm milk and rest."', 'Kevin felt much better when he heard this.'],
      ["Kevin's family decided to take care of the kitten for a few weeks.", 'Kevin named it Rain because he found it on a rainy day.', "Now Rain sleeps on Kevin's bed every night, and Kevin hears it purr happily."]
    ],
    gloss: { purr: '（貓）發出呼嚕聲' },
    qs: [
      { id: 'q1', k: 'detail', q: 'What did Kevin hear under the car?', opts: ['A kitten crying', 'A car starting', 'A bird singing', 'His mom calling'], a: 0,
        why: '第一段說凱文聽到車底下有東西在叫，低頭一看是一隻小灰貓。', ev: ['he heard something cry under a car'] },
      { id: 'q2', k: 'detail', q: "What did Kevin's mom bring?", opts: ['An old box and a towel', 'Some warm milk', 'A bag and a coat', 'An umbrella and a cup'], a: 0,
        why: '第二段最後說媽媽十分鐘後帶著舊箱子和毛巾來。', ev: ['with an old box and a towel'] },
      { id: 'q3', k: 'infer', q: 'Why did Kevin probably call his mom first?', opts: ['He wanted to do the right thing and get help.', 'He wanted her to buy a pet.', 'He lost his way home.', 'He was afraid of cats.'], a: 0,
        why: '凱文想直接抱起小貓，但想起媽媽說遇到這種事要先打電話給她 → 他照媽媽說的做、先找大人幫忙。', ev: ['She always tells him to call her first at times like this.'] },
      { id: 'q4', k: 'infer', q: "How does the kitten probably feel at Kevin's home now?", opts: ['Safe and happy', 'Cold and wet', 'Lonely and sad', 'Hungry and angry'], a: 0,
        why: '現在小貓每晚睡在凱文床上，還開心地發出呼嚕聲 → 牠覺得安全又快樂。', ev: ['Kevin hears it purr happily'] },
      { id: 'q5', k: 'vocab', q: 'What does "shaking" mean in paragraph 1?', opts: ['發抖', '睡覺', '跳舞', '吃東西'], a: 0,
        why: '小貓又濕又冷（後面也說摸起來很冰），wet and shaking 的 shaking 就是冷得「發抖」。', ev: ['It was wet and shaking.'] }
    ] },

  { id: 'j110', lv: 4, genre: 'schedule', topic: 'trip', title: 'Class Trip to Green Hill Farm', zh: '綠丘農場校外教學',
    body: [
      ['Class 805 is going to visit Green Hill Farm next Wednesday.', 'Here is the schedule for that day.', 'The bus ride takes about one hour, so please be on time.'],
      { table: [['Time', 'Activity'], ['8:00 a.m.', 'Meet at the school gate'], ['8:15 a.m.', 'Take the bus to the farm'], ['9:30 a.m.', 'Pick strawberries in the field'], ['11:30 a.m.', 'Make pizza with the farmers'], ['12:30 p.m.', 'Eat lunch under the big trees'], ['1:30 p.m.', 'Feed the cows and goats'], ['3:00 p.m.', 'Get on the bus and go back to school']] },
      ['Please bring a hat, a water bottle, and a raincoat.', 'You must wear sports shoes, because the field can be muddy.', 'You should not wear your new white shoes!'],
      ['If it rains in the morning, we will not pick strawberries.', 'Instead, we will learn to make cheese in the farm kitchen.', 'If it rains all day, the trip will move to the next Wednesday.'],
      ['Each student needs to pay NT$350 for the bus and the pizza.', 'Please give the money to Mr. Wu by this Friday.', 'Do not bring snacks, because the farmers will give us fresh fruit.']
    ],
    gloss: { muddy: '泥濘的' },
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['A class trip to a farm', 'How to make pizza at home', 'A new farm near the school', 'Rules for riding the school bus'], a: 0,
        why: '第一句說 805 班下星期三要去綠丘農場，後面的時間表、要帶的東西、下雨怎麼辦都是這趟校外教學的安排。', ev: ['is going to visit Green Hill Farm next Wednesday'] },
      { id: 'q2', k: 'detail', q: 'What time will the students feed the animals?', opts: ['At 1:30 p.m.', 'At 9:30 a.m.', 'At 11:30 a.m.', 'At 3:00 p.m.'], a: 0,
        why: '看表格：1:30 p.m. 那一列是餵牛和山羊。', ev: ['Feed the cows and goats'] },
      { id: 'q3', k: 'infer', q: 'Why should students probably not wear new white shoes?', opts: ['The shoes may get dirty in the field.', 'White shoes cost too much.', 'The farmers do not like white.', 'New shoes are bad for running.'], a: 0,
        why: '文章說田裡可能很泥濘 → 新的白鞋很容易弄髒，所以不要穿。', ev: ['the field can be muddy'] },
      { id: 'q4', k: 'infer', q: 'If it rains only in the morning, what will students probably do at 9:30 a.m.?', opts: ['Make cheese in the farm kitchen', 'Pick strawberries in the rain', 'Stay at school all day', 'Feed the cows and goats'], a: 0,
        why: '9:30 本來要摘草莓，但早上下雨就不摘，改成在農場廚房學做起司。', ev: ['we will learn to make cheese in the farm kitchen'] },
      { id: 'q5', k: 'vocab', q: 'What does "Instead" mean in paragraph 3?', opts: ['改成、取而代之', '而且', '然後', '最後'], a: 0,
        why: '下雨就不摘草莓，Instead 改去學做起司，意思是「改成、取而代之」。', ev: ['Instead, we will learn'] }
    ] },

  // ---------- u5：不定代名詞、though（j111～j115） ----------
  { id: 'j111', lv: 4, genre: 'table', topic: 'health', title: 'What Did Class 802 Eat This Morning?', zh: '802 班早餐調查',
    body: [
      ['Last week, Ms. Liu did a breakfast survey in Class 802.', 'There are thirty students in the class, and each of them gave one answer.', 'She put all the answers into a table.'],
      { table: [['Breakfast', 'Number of students'], ['Sandwich and milk', '9'], ['Rice ball and juice', '8'], ['Egg pancake', '6'], ['Only fruit or bread', '4'], ['Nothing', '3']] },
      ['As you can see, most of the students eat something in the morning.', 'Some buy breakfast at the store near the school, and others eat at home with their families.', 'Only three students had nothing at all.', 'One of them said, "I always get up late, so I have no time to eat."'],
      ['Ms. Liu showed the class a short video about breakfast.', 'In the video, a doctor talked about breakfast.', 'It gives your brain energy for the morning.', 'Without it, you may feel hungry and sleepy in class.', 'Ms. Liu also gave everyone a useful tip.', 'Get your bag ready the night before, and you can save ten minutes in the morning.'],
      ['Next month, she plans to do the survey again.', 'She wants to see fewer students in the last group.']
    ],
    gloss: { survey: '調查', pancake: '煎餅（蛋餅的餅）' },
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['A breakfast survey in a class', 'A new breakfast store near the school', 'How to make a rice ball', "A doctor's visit to the class"], a: 0,
        why: '第一句說劉老師在 802 班做早餐調查，表格和後面的說明都在講調查結果，所以主旨是「班上的早餐調查」。', ev: ['Ms. Liu did a breakfast survey in Class 802'] },
      { id: 'q2', k: 'detail', q: 'How many students ate an egg pancake?', opts: ['Six', 'Nine', 'Eight', 'Three'], a: 0,
        why: '看表格 Egg pancake（蛋餅）那一列：6 個人。', ev: ['Egg pancake'] },
      { id: 'q3', k: 'detail', q: 'Why did one student eat nothing?', opts: ['He always gets up late.', 'He does not like eggs.', 'He forgot his money.', 'The store near the school had no food.'], a: 0,
        why: '沒吃早餐的其中一位說：他總是太晚起床，沒時間吃。', ev: ['I always get up late'] },
      { id: 'q4', k: 'infer', q: 'What does Ms. Liu probably hope?', opts: ['More students will eat breakfast.', 'More students will buy rice balls.', 'Students will get up later.', 'Students will eat in class.'], a: 0,
        why: '她下個月要再調查，想看到「什麼都沒吃」那一組的人變少 → 她希望更多學生吃早餐。', ev: ['She wants to see fewer students'] },
      { id: 'q5', k: 'vocab', q: 'What does "tip" mean in paragraph 3?', opts: ['小建議、小訣竅', '小費', '早餐', '影片'], a: 0,
        why: '老師給大家一個 useful tip，接著說「前一晚先整理好書包就能省十分鐘」，這是一個「小建議、小訣竅」。', ev: ['a useful tip'] }
    ] },

  { id: 'j112', lv: 4, genre: 'ad', topic: 'shopping', title: 'Old Books, New Friends', zh: '舊書找新朋友：二手書市集',
    body: [
      { h: 'Come to Our Used Book Fair!' },
      ['Do you have books at home, and nobody reads them anymore?', 'Bring them to our Used Book Fair!', 'Everyone can sell or buy books here.', 'You can also bring a bag from home for your new books.'],
      { table: [['Item', 'Details'], ['When', 'Saturday, May 16, 9:00 a.m. until 3:00 p.m.'], ['Where', 'The school hall, first floor'], ['Price', 'NT$10 to NT$50 for each book'], ['Who can join', 'Students, parents, and teachers']] },
      ['Though some books are old, they are still clean and fun to read.', 'You can find story books, comics, cookbooks, and even old maps.', 'There is something for everyone.'],
      ['Do you want to sell books?', 'Bring them to Room 105 before May 14.', 'Write a price on a small card and put the card in each book.', 'After the fair, you can get your money from Mr. Kao.'],
      ['Half of the money from the fair will go to the school library.', 'The library will use it to buy new books for all of us.', 'Please come early, because the best books never stay long on the tables!']
    ],
    gloss: { comics: '漫畫', cookbooks: '食譜書' },
    qs: [
      { id: 'q1', k: 'main', q: 'What does the ad tell us?', opts: ['There is a used book fair at school.', 'The school library is closing.', 'Students can borrow books for free.', 'A new bookstore is opening near the school.'], a: 0,
        why: '廣告標題和第一段都在邀大家帶舊書來二手書市集，後面寫時間、地點、價錢，所以是「學校有二手書市集」。', ev: ['Bring them to our Used Book Fair!'] },
      { id: 'q2', k: 'detail', q: 'Where will the fair be?', opts: ['In the school hall', 'In Room 105', 'In the school library', "In Mr. Kao's office"], a: 0,
        why: '看表格 Where 那一列：在學校禮堂一樓。Room 105 是賣書的人先送書去的地方。', ev: ['The school hall, first floor'] },
      { id: 'q3', k: 'detail', q: 'What should sellers put in each book?', opts: ['A small card with a price', 'Their names and phone numbers', 'A thank-you note', 'A picture of the library'], a: 0,
        why: '要賣書的人要在小卡片上寫價錢，再把卡片夾在每本書裡。', ev: ['Write a price on a small card'] },
      { id: 'q4', k: 'vocab', q: 'What does "Though" mean in paragraph 3?', opts: ['雖然', '因為', '所以', '如果'], a: 0,
        why: 'Though some books are old, they are still clean：「雖然」有些書很舊，但還是很乾淨，前後是相反的意思。', ev: ['Though some books are old'] },
      { id: 'q5', k: 'ref', q: 'What does "it" mean in "The library will use it to buy new books"?', opts: ['Half of the money from the fair', 'The school hall', 'The price card', 'An old map'], a: 0,
        why: '前一句說市集一半的錢會給學校圖書館，所以 it 指的是「市集一半的錢」，拿來買新書。', ev: ['The library will use it'] }
    ] },

  { id: 'j113', lv: 4, genre: 'story', topic: 'friend', title: 'The Quiet New Girl', zh: '安靜的轉學生',
    body: [
      ['On the first day of the new term, a new girl came into Class 806.', 'Her name was Ivy, and her family just moved from Kaohsiung.', 'Ivy said hello in a small voice and sat down at the back.', 'Nobody talked to her at lunch, and she ate alone.'],
      ['Grace sat next to Ivy in art class.', 'Though Grace was a little shy too, she wanted to help.', "Then she saw something in Ivy's notebook.", 'There were many beautiful drawings of birds.'],
      ['Grace said, "These birds look so real!"', 'Ivy smiled for the first time.', 'She told Grace about the birds near her old home.'],
      ['The next day, Grace invited Ivy to join the art club.', 'At first, Ivy did not want to go, because she did not know anyone there.', 'But Grace said, "Don\'t worry, everyone in the club is friendly."'],
      ['Now, two months later, Ivy is one of the most popular members of the club.', 'Some students ask her to draw birds on their cards, and others ask her for drawing lessons.', 'Ivy often says, "Grace was my first friend here."']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['How Grace helps a new student make friends', 'Why Ivy moved from Kaohsiung', 'How to draw birds', 'A new art teacher at school'], a: 0,
        why: '艾薇剛轉來沒人跟她說話，葛瑞絲主動稱讚她的畫、邀她參加美術社，後來艾薇交到朋友，所以主旨是「葛瑞絲幫新同學交朋友」。', ev: ['Grace was my first friend here.'] },
      { id: 'q2', k: 'detail', q: "What did Grace see in Ivy's notebook?", opts: ['Drawings of birds', 'Pictures of Kaohsiung', 'Notes from art class', 'Photos of her family'], a: 0,
        why: '第二段說艾薇的筆記本裡有很多漂亮的鳥的畫。', ev: ['There were many beautiful drawings of birds.'] },
      { id: 'q3', k: 'infer', q: 'Why did Ivy probably eat alone on the first day?', opts: ['She did not know anyone yet.', 'She did not like the food.', 'She wanted to draw birds.', 'Her friends were in another class.'], a: 0,
        why: '她第一天才轉來，說話很小聲、坐在最後面，也沒人跟她說話 → 她還不認識任何人，只好一個人吃飯。', ev: ['Nobody talked to her at lunch'] },
      { id: 'q4', k: 'infer', q: 'What kind of person is Grace probably?', opts: ['Kind to others', 'Afraid of birds', 'Too busy to help', 'Bad at art'], a: 0,
        why: '葛瑞絲自己也有點害羞，卻還是主動稱讚艾薇、邀她進社團 → 她是個對別人很好的人。', ev: ['Grace invited Ivy to join the art club'] },
      { id: 'q5', k: 'ref', q: 'Who does "she" mean in "she wanted to help"?', opts: ['Grace', 'Ivy', 'The art teacher', "Ivy's mom"], a: 0,
        why: '同一句前半說 Grace 也有點害羞，後半的 she 就是「葛瑞絲」，她想幫忙。', ev: ['she wanted to help'] }
    ] },

  { id: 'j114', lv: 4, genre: 'table', topic: 'env', title: 'Where Does Our Trash Go?', zh: '垃圾都去哪裡了？',
    body: [
      ['Every day, families in Taiwan make a lot of trash.', 'Where does it all go?', 'Some of it becomes useful again, but some of it does not.', 'The table below shows a few examples.'],
      { h: 'What Can Our Trash Become?' },
      { table: [['Trash', 'It can become'], ['Old paper', 'New boxes or notebooks'], ['Plastic bottles', 'Clothes, bags, or even chairs'], ['Glass bottles', 'New glass bottles'], ['Food trash', 'Food for pigs']] },
      ['Food trash can be useful in another way, too.', 'Farmers use it to make the earth better for plants.'],
      ['However, other trash cannot become anything new.', 'Trucks take it to big factories, and the factories burn it.', 'Burning trash makes smoke, so it is not good for the air.', 'Please wash your bottles before you put them in the recycling box.'],
      ['Though recycling is helpful, making less trash is even better.', 'Here are some ideas for everyone.', 'Bring your own bottle, say no to plastic bags, and use both sides of your paper.', 'Before you buy something, ask yourself one question: "Do I really need it?"', 'Small habits like these help our earth a lot.', 'If each of us does a little, our island can stay clean.']
    ],
    gloss: { recycling: '資源回收' },
    qs: [
      { id: 'q1', k: 'detail', q: 'According to the table, what can old paper become?', opts: ['New boxes or notebooks', 'Clothes and bags', 'Food for pigs', 'New chairs'], a: 0,
        why: '看表格 Old paper（舊紙）那一列：可以變成新的箱子或筆記本；衣服、包包、椅子是塑膠瓶變的。', ev: ['New boxes or notebooks'] },
      { id: 'q2', k: 'detail', q: 'What else do farmers do with food trash?', opts: ['They make the earth better for plants.', 'They burn it in factories.', 'They make new bottles from it.', 'They sell it at the market.'], a: 0,
        why: '表格說廚餘可以當豬的食物；表格下面又說農夫還會用廚餘讓土變得更適合種植物。', ev: ['Farmers use it to make the earth better for plants.'] },
      { id: 'q3', k: 'infer', q: 'Why does the writer probably say "making less trash is even better"?', opts: ['Not all trash can become new things.', 'Trucks are too slow.', 'Farmers need more food trash.', 'Recycling is too hard for kids.'], a: 0,
        why: '表格下面說有些垃圾不能變成新東西，只能燒掉、還會讓空氣變差 → 回收不能解決全部，少製造垃圾更好。', ev: ['However, other trash cannot become anything new.'] },
      { id: 'q4', k: 'infer', q: "Which person is following the writer's ideas?", opts: ['Jack brings his own bottle to school.', 'Lucy buys a new plastic bottle of water every day.', 'Sam uses only one side of his paper.', 'Tina takes a plastic bag at every store.'], a: 0,
        why: '作者建議自己帶水壺、不拿塑膠袋、紙兩面都用 → 只有傑克照著做。', ev: ['Bring your own bottle'] },
      { id: 'q5', k: 'ref', q: 'What does "it" mean in "the factories burn it"?', opts: ['The other trash', 'Food trash', 'Old paper', 'The smoke'], a: 0,
        why: '前一句說「其他垃圾」不能變成新東西，卡車把它載到工廠燒掉，所以 it 指的是「其他的垃圾」。', ev: ['the factories burn it'] }
    ] },

  { id: 'j115', lv: 4, genre: 'diary', topic: 'hobby', title: 'Learning to Draw', zh: '學畫畫日記',
    body: [
      { h: 'Saturday, April 4' },
      ['Today was my first drawing class at the art center near my home.', 'Though I love art, I am not very good at drawing.', 'The teacher, Mr. Yeh, asked us to draw an apple.', 'Everyone in the class drew quickly, but I drew very slowly.', 'My apple looked like a tomato, and some people laughed.', 'I felt a little sad, but it was a friendly laugh.'],
      { h: 'Saturday, April 11' },
      ['This week, Mr. Yeh gave me some advice.', 'He said, "Look at the light and the dark parts of the apple before you draw."', 'So I looked at the light on the apple for a long time.', 'My second apple looked much better than the first one!', 'Mr. Yeh smiled and said, "Good job!"'],
      { h: 'Saturday, April 18' },
      ['Today we drew a cup of flowers.', 'Mine was not perfect, but Mr. Yeh put it on the wall with the others.', 'I took a photo of it and sent it to Grandma.', 'She called me that night and asked for a drawing for her birthday.', 'Now I have a new goal: draw one thing every day.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ['The writer learning to draw better', "Grandma's birthday party", 'How to grow apples and flowers', 'A trip to the art center with friends'], a: 0,
        why: '三篇日記都在寫上畫畫課：第一次畫得不好、聽老師建議後進步、作品被貼上牆，所以主旨是「作者越畫越好」。', ev: ['Today was my first drawing class'] },
      { id: 'q2', k: 'detail', q: 'What did the writer draw in the first class?', opts: ['An apple', 'A tomato', 'A cup of flowers', 'A bird'], a: 0,
        why: '第一天葉老師叫大家畫蘋果；番茄是作者畫出來「看起來像」的東西。', ev: ['asked us to draw an apple'] },
      { id: 'q3', k: 'detail', q: 'Where did Mr. Yeh put the drawing of the flowers?', opts: ['On the wall', 'On the door', 'On his desk', 'In a book'], a: 0,
        why: '4 月 18 日說作者的花雖然不完美，葉老師還是把它和其他人的畫一起貼在牆上。', ev: ['Mr. Yeh put it on the wall'] },
      { id: 'q4', k: 'infer', q: "Why did the writer's second apple probably look better?", opts: ["The writer followed Mr. Yeh's advice.", 'The writer used a new pencil.', 'Grandma helped the writer.', 'The writer drew it very quickly.'], a: 0,
        why: '老師說畫之前先看蘋果亮和暗的地方，作者就盯著光看了很久 → 照老師的建議做，第二顆就畫得比較好。', ev: ['So I looked at the light on the apple for a long time.'] },
      { id: 'q5', k: 'ref', q: 'Who does "She" mean in "She called me that night"?', opts: ['Grandma', "Mr. Yeh's wife", 'A girl in the class', "The writer's teacher"], a: 0,
        why: '前一句說作者把照片傳給奶奶，接著 She 打電話來要一張畫當生日禮物，所以 She 是「奶奶」。', ev: ['She called me that night'] }
    ] },

  // ---------- u6：附加問句、that 子句（j116～j120） ----------
  { id: 'j116', lv: 4, genre: 'dialogue', topic: 'travel', title: 'A Bike Ride by the Sea', zh: '海邊騎單車',
    body: [
      { who: 'Dad', s: ["It's a beautiful morning, isn't it?"] },
      { who: 'Amy', s: ['Yes, it is!', 'The sea looks so blue today.', 'Dad, this bike path is really long, isn\'t it?'] },
      { who: 'Dad', s: ["It's about twenty kilometers.", "We don't have to ride all of it, though."] },
      { who: 'Amy', s: ['I think that we can finish it.', 'I rode my bike every day last summer.'] },
      { who: 'Dad', s: ['OK, but we should stop and rest every hour.', "You brought your water bottle, didn't you?"] },
      { who: 'Amy', s: ['Of course.', 'And I have sunscreen in my bag.'] },
      { who: 'Dad', s: ['Good.', "Look, there's a small shop over there.", 'Shall we stop for some ice cream after the first hour?'] },
      { who: 'Amy', s: ["That's a great idea!", "Dad, you'll take photos of me by the sea, won't you?"] },
      { who: 'Dad', s: ['Sure.', 'I hope that the weather stays this nice all day.'] },
      { who: 'Amy', s: ["Me too, Dad.", "Let's go!"] },
      ['Four hours later, Amy and her dad got to the end of the path.', 'Their legs felt tired, but they were very happy.', 'They took many photos of the blue sea along the way.', 'They also stopped twice for cold drinks and ice cream.', 'Amy said, "This is the best day of the summer!"']
    ],
    gloss: { sunscreen: '防曬乳' },
    qs: [
      { id: 'q1', k: 'main', q: 'What are Amy and her dad mainly doing?', opts: ['Riding bikes along the sea', 'Taking a train to the beach', 'Buying new bikes at a shop', 'Swimming in the sea'], a: 0,
        why: '艾咪說這條自行車道很長，爸爸說大約 20 公里，最後兩人騎到終點，所以他們是在「沿著海邊騎單車」。', ev: ["this bike path is really long, isn't it?"] },
      { id: 'q2', k: 'detail', q: 'How long is the bike path?', opts: ['About twenty kilometers', 'About two kilometers', 'About ten kilometers', 'About four kilometers'], a: 0,
        why: '爸爸說這條路大約 20 公里。', ev: ["It's about twenty kilometers."] },
      { id: 'q3', k: 'detail', q: 'What does Dad want to do after the first hour?', opts: ['Stop for some ice cream', 'Take a train home', 'Go swimming', 'Buy some sunscreen'], a: 0,
        why: '爸爸看到一家小店，問艾咪騎完第一個小時要不要停下來吃冰淇淋。', ev: ['Shall we stop for some ice cream after the first hour?'] },
      { id: 'q4', k: 'infer', q: 'Why does Amy probably think she can finish the path?', opts: ['She rode her bike a lot last summer.', 'Her bike is new and fast.', 'The path is very short.', 'Her dad will carry her bike.'], a: 0,
        why: '艾咪說「我覺得我們騎得完」，接著說去年夏天每天都騎車 → 她常騎、體力夠，所以有信心。', ev: ['I rode my bike every day last summer.'] },
      { id: 'q5', k: 'vocab', q: 'What does "rest" mean in "stop and rest every hour"?', opts: ['休息', '比賽', '拍照', '游泳'], a: 0,
        why: '爸爸說每騎一小時要 stop and rest，停下來「休息」，才不會太累。', ev: ['we should stop and rest every hour'] }
    ] },

  { id: 'j117', lv: 4, genre: 'letter', topic: 'school', title: 'A Thank-You Letter', zh: '給王老師的感謝信',
    body: [
      { h: 'Dear Ms. Wang,' },
      ['My name is Ted Chen, and I was in your English class two years ago.', 'Now I am in the ninth grade, and I am busy with the big test next spring.', 'Still, I want to write you this letter to say thank you.'],
      ['In the seventh grade, I was very afraid of speaking English.', 'I thought that my English was terrible, so I never raised my hand.', "You noticed this, didn't you?", 'Every week, you let me read a short story to you after class.', 'You always listened to me and smiled.', 'You also gave me a small notebook for new words.'],
      ['Little by little, I felt braver and braver.', 'Last month, I gave a three-minute English speech in front of the whole school.', 'I was nervous, but I did it!', 'Many classmates told me that my speech was great.'],
      ['I know that many students feel afraid, just like me back then.', 'Please keep helping them, just like you helped me.', 'I hope that I can be a teacher like you one day.'],
      { h: 'Your student, Ted' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why did Ted write this letter?', opts: ['To thank his old English teacher', 'To ask about the big test', 'To invite Ms. Wang to his speech', 'To tell Ms. Wang about his new school'], a: 0,
        why: '泰德說雖然忙著準備考試，還是想寫這封信「說謝謝」，後面都在講王老師怎麼幫他。', ev: ['to say thank you'] },
      { id: 'q2', k: 'detail', q: 'What did Ms. Wang let Ted do every week?', opts: ['Read a short story to her after class', 'Give a speech to the whole school', 'Write letters in English', 'Teach the class for ten minutes'], a: 0,
        why: '第二段說王老師每週讓泰德下課後讀一篇短故事給她聽。', ev: ['you let me read a short story to you after class'] },
      { id: 'q3', k: 'infer', q: 'Why did Ted never raise his hand in the seventh grade?', opts: ['He did not believe in his English.', 'He did not like Ms. Wang.', 'He was too busy with tests.', 'His classmates told him not to.'], a: 0,
        why: '他說當時覺得自己的英文很糟，所以從不舉手 → 他對自己的英文沒有信心。', ev: ['I thought that my English was terrible'] },
      { id: 'q4', k: 'infer', q: 'How did Ted probably change from the seventh grade to now?', opts: ['He became brave enough to speak English.', 'He became afraid of tests.', 'He stopped studying English.', 'He started to dislike speeches.'], a: 0,
        why: '七年級他怕說英文、不敢舉手；現在能在全校面前用英文演講 → 他變得敢說英文了。', ev: ['Last month, I gave a three-minute English speech'] },
      { id: 'q5', k: 'vocab', q: 'What does "nervous" mean in paragraph 3?', opts: ['緊張的', '生氣的', '無聊的', '驕傲的'], a: 0,
        why: '在全校面前演講，I was nervous, but I did it：雖然「緊張」，還是完成了。', ev: ['I was nervous'] }
    ] },

  { id: 'j118', lv: 4, genre: 'dialogue', topic: 'sport', title: 'The Big Game', zh: '籃球決賽',
    body: [
      ['Ryan and Nick are watching the school basketball game in the gym.'],
      { who: 'Ryan', s: ["This is the final game, isn't it?", "I can't believe that our class team is in it!"] },
      { who: 'Nick', s: ["Yes, and the other team won last year, didn't they?"] },
      { who: 'Ryan', s: ['Right.', "They are really tall, aren't they?"] },
      { who: 'Nick', s: ['They are tall, but our players are faster.', 'I think that speed is more important in this game.'] },
      { who: 'Ryan', s: ['Wow, did you see that?', 'Ben took the ball and got two points!'] },
      { who: 'Nick', s: ['Ben practices every morning before school, doesn\'t he?', 'I see him in the gym at 6:30 every day.'] },
      { who: 'Ryan', s: ['Yes.', 'His hard work really shows.'] },
      { who: 'Nick', s: ['Oh no, the other team is three points ahead now.'] },
      { who: 'Ryan', s: ["Don't worry.", 'We still have two minutes.', 'Come on, team, you can do it!'] },
      ['In the last ten seconds, Ben threw the ball from far away.', 'Everyone in the gym stood up and watched quietly.', 'The ball went into the basket, and our team won by one point!'],
      { who: 'Ryan', s: ["That was wonderful, wasn't it?"] },
      { who: 'Nick', s: ['It was the best game of the year!'] },
      ['After the game, the whole class ran to Ben and cheered for him.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['Two friends watching a basketball game', 'Two friends practicing basketball', 'How to throw a basketball', 'A new player on the team'], a: 0,
        why: '第一句說萊恩和尼克在體育館看學校籃球賽，後面都是他們邊看邊聊比賽，所以主旨是「兩個朋友看籃球賽」。', ev: ['Ryan and Nick are watching the school basketball game in the gym.'] },
      { id: 'q2', k: 'detail', q: 'When does Ben practice?', opts: ['Every morning before school', 'Every evening after dinner', 'Only on weekends', 'At lunch time'], a: 0,
        why: '尼克說班每天早上上學前都會練球，還說每天 6:30 都看到他在體育館。', ev: ["Ben practices every morning before school, doesn't he?"] },
      { id: 'q3', k: 'detail', q: 'How did the class team win?', opts: ['By one point', 'By three points', 'By two points', 'By ten points'], a: 0,
        why: '最後十秒班投進一球，他們的隊伍贏了一分。', ev: ['our team won by one point'] },
      { id: 'q4', k: 'vocab', q: 'What does "final" mean in "This is the final game"?', opts: ['最後的、決賽的', '第一場的', '練習用的', '簡單的'], a: 0,
        why: '這是一整年比賽的最後一場，贏了之後尼克說是「今年最棒的比賽」，final game 就是「決賽、最後一場」。', ev: ["This is the final game, isn't it?"] },
      { id: 'q5', k: 'ref', q: 'Who does "They" mean in "They are really tall"?', opts: ['The players on the other team', 'Ryan and Nick', "The players on Ryan's team", 'The teachers in the gym'], a: 0,
        why: '前面尼克說「另一隊去年贏過」，萊恩接著說 They 真的很高，所以 They 是「另一隊的球員」。', ev: ["They are really tall, aren't they?"] }
    ] },

  { id: 'j119', lv: 4, genre: 'info', topic: 'science', title: 'Busy Little Bees', zh: '忙碌的小蜜蜂',
    body: [
      ['Did you know that bees are very important for our food?', 'Many fruits and vegetables need bees.', 'A bee can visit many flowers in one day.', 'When a bee visits a flower, it carries pollen to the next flower.', 'This helps the plant make fruit and seeds.'],
      ['Bees live together in large groups.', 'In one hive, there can be thousands of bees.', 'Most of them are worker bees.', 'They clean the hive, take care of the baby bees, and find food.', 'Bees also make honey, and people around the world love it.'],
      ['Bees have a special way to talk to each other.', 'When a bee finds a lot of flowers, it goes back and does a little dance.', 'The other bees watch the dance and learn the way to the flowers.', 'Many people think that this dance is very clever.'],
      ['Today, bees need our help.', 'In many cities, there are fewer and fewer flowers for them.', 'You can help them, too.', 'Plant some flowers by your window, and do not hurt bees when you see them.', 'I hope that you will see bees as little friends from now on.']
    ],
    gloss: { pollen: '花粉', hive: '蜂巢' },
    qs: [
      { id: 'q1', k: 'detail', q: 'What do worker bees do?', opts: ['They clean the hive and find food.', 'They visit only one flower each day.', 'They dance all day long.', 'They sleep in flowers.'], a: 0,
        why: '第二段說工蜂會清理蜂巢、照顧小蜜蜂、找食物。', ev: ['They clean the hive'] },
      { id: 'q2', k: 'detail', q: 'What does a bee do when it finds a lot of flowers?', opts: ['It does a little dance.', 'It eats all the pollen.', 'It stays at the flowers.', 'It builds a new hive.'], a: 0,
        why: '第三段說蜜蜂找到很多花，會回去跳一段小小的舞。', ev: ['it goes back and does a little dance'] },
      { id: 'q3', k: 'infer', q: 'Why are bees probably important for farmers?', opts: ['Bees help plants make fruit.', 'Bees eat bugs on the farm.', 'Bees keep the farms clean.', 'Bees make the earth soft.'], a: 0,
        why: '第一段說蜜蜂把花粉帶到下一朵花，幫植物結出果實和種子 → 農夫種的水果、蔬菜需要蜜蜂。', ev: ['This helps the plant make fruit and seeds.'] },
      { id: 'q4', k: 'infer', q: 'What does the writer probably want readers to do?', opts: ['Plant flowers to help bees', 'Keep bees at home', 'Stay away from all flowers', 'Move bees to the cities'], a: 0,
        why: '最後一段說城市的花越來越少，請讀者在窗邊種花、不要傷害蜜蜂 → 作者希望大家種花幫蜜蜂。', ev: ['Plant some flowers by your window'] },
      { id: 'q5', k: 'vocab', q: 'What does "carries" mean in paragraph 1?', opts: ['帶著、搬運', '吃掉', '種下', '買'], a: 0,
        why: '蜜蜂拜訪一朵花，把花粉 carries 到下一朵花，就是把花粉「帶過去」。', ev: ['it carries pollen to the next flower'] }
    ] },

  { id: 'j120', lv: 4, genre: 'story', topic: 'family', title: "Grandma's Surprise Party", zh: '奶奶的驚喜派對',
    body: [
      ['Grandma was going to turn seventy on Sunday, and Rose wanted to give her a special surprise.', 'She called her cousins and said, "Let\'s plan a party for Grandma, shall we?"', 'Everyone agreed.'],
      ["Rose's cousin Tony made a photo book with old family pictures.", 'Her cousin Kate learned to bake a cake from a video.', 'Rose wrote a short song for Grandma, and she practiced it every night.'],
      ['There was one problem, though.', 'Grandma always knew everything about the family.', 'How could they keep the secret?', 'Rose asked her mom for help.', 'On Sunday morning, Mom took Grandma to the park for a walk.', 'While Grandma was at the park, the cousins got the living room ready.'],
      ['When Grandma came home, everyone jumped out and shouted, "Happy birthday!"', 'Grandma laughed and cried at the same time.', 'She looked at the photo book for a long time.', 'Then Rose sang her song, and Grandma sang along.'],
      ['That night, Grandma held Rose\'s hand and said, "I think that this is the best birthday of my life."', 'Rose smiled, because all the hard work made Grandma so happy.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['A family plans a surprise party for Grandma', "Grandma's walk in the park", 'How to bake a birthday cake', 'Rose writes a song for school'], a: 0,
        why: '蘿絲找表兄弟姊妹一起替奶奶辦派對，後面寫怎麼準備、怎麼保密、奶奶多開心，所以主旨是「全家替奶奶辦驚喜派對」。', ev: ['plan a party for Grandma'] },
      { id: 'q2', k: 'detail', q: 'What did Tony make?', opts: ['A photo book', 'A cake', 'A song', 'A birthday card'], a: 0,
        why: '第二段說東尼用家裡的老照片做了一本相簿；蛋糕是凱特做的，歌是蘿絲寫的。', ev: ['made a photo book with old family pictures'] },
      { id: 'q3', k: 'infer', q: 'Why did Mom probably take Grandma to the park?', opts: ['So the cousins could get the room ready', 'Because Grandma wanted to exercise', 'Because the house was too hot', 'So Grandma could meet her friends'], a: 0,
        why: '蘿絲擔心奶奶會發現，就請媽媽幫忙；奶奶在公園時表兄弟姊妹在布置客廳 → 帶奶奶出門是為了讓大家偷偷準備。', ev: ['the cousins got the living room ready'] },
      { id: 'q4', k: 'infer', q: 'How did Grandma probably feel at the party?', opts: ['Very happy', 'Tired and bored', 'Angry about the secret', 'Worried about the money'], a: 0,
        why: '奶奶又笑又哭、一直看相簿，還說這是她這輩子最棒的生日 → 她很開心、很感動。', ev: ['this is the best birthday of my life'] },
      { id: 'q5', k: 'ref', q: 'What does "it" mean in "she practiced it every night"?', opts: ['The song', 'The cake', 'The photo book', 'The party'], a: 0,
        why: '同一句前半說蘿絲替奶奶寫了一首短歌，後半 practiced it 的 it 就是「那首歌」。', ev: ['she practiced it every night'] }
    ] }
]);
