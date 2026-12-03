/* english-reading/data/j2.js — 國一 j 級作者 2：j021～j040（七上 j021～j030、七下 j031～j040），全部原創。2026-12-03 EN-J2。
   規則見 english-reading/SPEC.md §8-2；改完跑 node english-reading/check.js j2 */
window.DATA_ER = (window.DATA_ER || []).concat([
  // ===== 七上 j021～j030（100～160 字、不用過去式）=====
  { id: 'j021', lv: 4, genre: 'notice', topic: 'home', title: 'No Water This Saturday', zh: '本週六停水',
    body: [
      { h: 'Notice to All Families in Sunshine Building' },
      ['Workers are fixing the water pipes in our building this weekend.', 'So there is no water on Saturday, June 7, from 9:00 a.m. to 5:00 p.m.'],
      ['Here are some things you can do before Saturday.'],
      ['Please keep some water in buckets or big bottles on Friday night.', 'You can use it for washing your hands and for the toilet.', 'Please turn off your water heater on Saturday morning, too.'],
      ['The elevator is working as usual.', 'But the water machine on the first floor is not working that day, so please bring your own drinking water.'],
      ['After 5:00 p.m., the water may look a little brown at first.', 'Let it run for two or three minutes, and then it is clean again.'],
      ['We are sorry for the trouble.', 'Any questions?', 'Please talk to Mr. Chang at the front desk.'],
      { h: 'Building Office' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['A day with no water in the building', 'A new elevator for the families in the building', 'How to clean a water bottle', 'A party for families on Saturday'], a: 0,
        why: '告示說這個週末工人要修水管，星期六 9 點到 5 點停水，後面都在教大家停水前後要怎麼做。', ev: ['So there is no water on Saturday, June 7'] },
      { id: 'q2', k: 'detail', q: 'When is there no water?', opts: ['On Saturday from 9:00 a.m. to 5:00 p.m.', 'On Friday night', 'On Sunday from 9:00 a.m. to 5:00 p.m.', 'On Saturday after 5:00 p.m.'], a: 0,
        why: '告示寫 6 月 7 日星期六早上 9 點到下午 5 點停水；5 點以後就有水了。', ev: ['from 9:00 a.m. to 5:00 p.m.'] },
      { id: 'q3', k: 'detail', q: 'What can families use the water in buckets for?', opts: ['Washing hands and the toilet', 'Cooking dinner', 'Taking a hot shower', 'Cleaning the elevator'], a: 0,
        why: '告示說水桶裡的水可以拿來洗手和沖馬桶。', ev: ['You can use it for washing your hands and for the toilet.'] },
      { id: 'q4', k: 'infer', q: 'The water is brown at 5:10 p.m. What can Mrs. Lee do?', opts: ['Let the water run for a few minutes', 'Drink it quickly', 'Keep it in a bucket for dinner', 'Turn off the water heater again'], a: 0,
        why: '告示說 5 點後水一開始可能有點黃，讓它流兩三分鐘就乾淨了 → 李太太先讓水流一下就好。', ev: ['Let it run for two or three minutes'] },
      { id: 'q5', k: 'vocab', q: 'What does "fixing" mean in the notice?', opts: ['修理', '清洗', '購買', '關掉'], a: 0,
        why: '工人這週末在 fixing 水管，所以要停水 → 是在修理水管。', ev: ['Workers are fixing the water pipes in our building this weekend.'] }
    ] },

  { id: 'j022', lv: 4, genre: 'table', topic: 'travel', title: 'Tickets for Hill Park Zoo', zh: '山丘公園動物園門票',
    body: [
      { h: 'Welcome to Hill Park Zoo' },
      ['The zoo is open from 9:00 a.m. to 5:00 p.m., Tuesday to Sunday.', 'It is closed on Mondays.', 'Here are the ticket prices.'],
      { table: [['Ticket', 'Price'], ['Adult', 'NT$100'], ['Student (12 to 18)', 'NT$60'], ['Child (6 to 11)', 'NT$40'], ['Child (under 6)', 'Free'], ['Family (2 adults and 2 kids)', 'NT$260']] },
      ['Students need to show a student card at the gate.', 'You can get a free map there, too.'],
      ['There is a small train in the zoo.', 'You can take it for NT$20.'],
      ['Please do not give food to the animals.', 'Our food can make them sick.', 'Please do not knock on the windows of the animal houses, and do not shout at the animals.'],
      ['Have a fun day with the animals!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is this mainly about?', opts: ['Tickets and rules of a zoo', 'A new train in the city', 'How to take care of animals at home', 'Food for the animals'], a: 0,
        why: '一開頭寫動物園開放時間，表格列門票價錢，後面是園內的規定，所以是動物園的門票和規則。', ev: ['Here are the ticket prices.'] },
      { id: 'q2', k: 'detail', q: 'Which day is the zoo closed?', opts: ['Monday', 'Sunday', 'Tuesday', 'Saturday'], a: 0,
        why: '告示寫動物園星期一休園，星期二到星期日開放。', ev: ['It is closed on Mondays.'] },
      { id: 'q3', k: 'detail', q: 'What is the price of a student ticket?', opts: ['NT$60', 'NT$40', 'NT$100', 'NT$20'], a: 0,
        why: '看表格 Student（12 到 18 歲）那一列，是 NT$60；NT$20 是搭小火車的錢。', ev: ['Student (12 to 18)'] },
      { id: 'q4', k: 'infer', q: 'Mr. and Mrs. Wang and their two kids, 8 and 10, are visiting the zoo. What is the best ticket for them?', opts: ['A family ticket', 'Two adult and two student tickets', 'Two adult tickets only', 'Four free tickets'], a: 0,
        why: '孩子 8 歲和 10 歲要買兒童票：100＋100＋40＋40＝NT$280；家庭票只要 NT$260 → 買家庭票最划算。', ev: ['Family (2 adults and 2 kids)'] },
      { id: 'q5', k: 'ref', q: 'What does "it" mean in "You can take it for NT$20"?', opts: ['The small train', 'The zoo ticket', 'The student card', 'The free map'], a: 0,
        why: '前一句說動物園裡有一台小火車，it 指的就是小火車，搭一次 NT$20。', ev: ['You can take it for NT$20.'] }
    ] },

  { id: 'j023', lv: 4, genre: 'dialogue', topic: 'phone', title: 'What Are You Doing Now?', zh: '你現在在做什麼？',
    body: [
      { who: 'Amy', s: ['Hi, Leo.', 'This is Amy.', 'What are you doing?'] },
      { who: 'Leo', s: ['Hi, Amy.', 'I am playing a game on my phone.', 'My team is winning!'] },
      { who: 'Amy', s: ['Really?', 'It is nine thirty at night.', 'We have an English test tomorrow morning.', 'Are you ready for it?'] },
      { who: 'Leo', s: ['Oh no!', 'I am not ready at all.', 'Which units are on the test?'] },
      { who: 'Amy', s: ['Units three and four.', 'I am studying the new words right now.', "Let's study together on the phone for twenty minutes."] },
      { who: 'Leo', s: ['Good idea.', 'But my phone is almost dead.', 'Can I call you on my computer?'] },
      { who: 'Amy', s: ['Sure.', 'And please close the game first.', 'You cannot win the game and the test at the same time!'] },
      { who: 'Leo', s: ['OK, you are right.', 'Give me two minutes.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the dialogue mainly about?', opts: ['Amy and Leo are getting ready for a test.', 'Leo is buying a new phone.', 'Amy is teaching Leo a new game.', 'Leo and Amy are playing a game together.'], a: 0,
        why: 'Amy 打電話提醒 Leo 明天要考英文，還約他一起在電話上讀二十分鐘，整段都在講準備考試。', ev: ["Let's study together on the phone for twenty minutes."] },
      { id: 'q2', k: 'detail', q: 'What is Amy doing right now?', opts: ['She is studying new words.', 'She is playing a phone game.', 'She is writing a test.', 'She is reading a story book.'], a: 0,
        why: 'Amy 說她現在正在讀新的單字；在玩手機遊戲的是 Leo。', ev: ['I am studying the new words right now.'] },
      { id: 'q3', k: 'infer', q: 'Why is Leo probably saying "Oh no!"?', opts: ['He is not ready for the test.', 'His team is losing the game.', 'His phone is broken.', 'Amy is calling him too late.'], a: 0,
        why: 'Amy 一提到明天的英文考試，Leo 就說 Oh no!，接著說自己完全沒準備 → 他是想起考試、覺得慘了。', ev: ['I am not ready at all.'] },
      { id: 'q4', k: 'vocab', q: 'What does "dead" mean in "my phone is almost dead"?', opts: ['快沒電了', '快死掉了', '快不見了', '快被罵了'], a: 0,
        why: 'Leo 說手機快 dead 了，所以想改用電腦打給 Amy：手機不會死，這裡是說快沒電了。', ev: ['But my phone is almost dead.'] }
    ] },

  { id: 'j024', lv: 4, genre: 'story', topic: 'chores', title: 'A Busy Sunday Morning', zh: '忙碌的星期天早上',
    body: [
      ['It is Sunday morning, and the Chen family is cleaning the house.', 'Everyone is busy today.'],
      ['Dad is washing the car outside.', 'Mom is cleaning the kitchen.', 'Grandma is sitting in the living room, and she is putting clean clothes away.'],
      ['Mei is thirteen, and her job is the bathroom.', 'She is not happy about it.', 'It is not a fun job!'],
      ['Her little brother, Hao, is only seven.', 'He is helping Grandma, but he is not really helping.', 'He is playing with the socks, and he is putting them on his hands!'],
      ['Mei is looking at her brother.', 'Suddenly, she is smiling.'],
      { who: 'Mei', s: ['Hao, can you help me in the bathroom?', 'You can wear those socks on your hands and clean the mirror.'] },
      ['Hao is laughing.', 'Now the two kids are cleaning the mirror together, and they are singing a song.', 'Mom is listening from the kitchen, and she is very happy.'],
      ['The bathroom is not a boring job now.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['A family is cleaning their home together on Sunday.', 'Mei is washing the car with her father.', 'Grandma is teaching Hao a new song in the living room.', 'The Chen family is going out on Sunday.'], a: 0,
        why: '故事一開始就說陳家星期天早上在打掃家裡，接著寫每個人負責的家事，最後姊弟一起把浴室變好玩。', ev: ['the Chen family is cleaning the house'] },
      { id: 'q2', k: 'detail', q: 'What is Dad doing?', opts: ['He is washing the car.', 'He is cleaning the kitchen.', 'He is putting clothes away.', 'He is cleaning the mirror.'], a: 0,
        why: '文章第二段寫爸爸在外面洗車；打掃廚房的是媽媽，收衣服的是奶奶。', ev: ['Dad is washing the car outside.'] },
      { id: 'q3', k: 'infer', q: 'Why is Mom probably happy at the end?', opts: ['The kids are working together happily.', 'The car is clean now.', 'Grandma is singing a song.', 'Hao is putting away all the clothes with Grandma.'], a: 0,
        why: '媽媽在廚房聽到兩個孩子一邊擦鏡子一邊唱歌 → 她開心是因為孩子們開開心心一起做家事。', ev: ['they are singing a song'] },
      { id: 'q4', k: 'ref', q: 'In the story, what does "them" mean in "he is putting them on his hands"?', opts: ['The socks', 'The clothes', 'The mirrors', 'The cars'], a: 0,
        why: '同一句前半說 Hao 在玩襪子，them 就是那些襪子，他把襪子套在手上。', ev: ['he is putting them on his hands!'] }
    ] },

  { id: 'j025', lv: 4, genre: 'schedule', topic: 'trip', title: 'A Day at the Science Museum', zh: '科學博物館一日遊',
    body: [
      { h: 'Grade 7 Class Trip to Taichung' },
      ['Our class trip is this Friday.', 'We are visiting the science museum in Taichung.', 'Here is the plan for the day.'],
      { table: [['Time', 'Plan'], ['7:30 a.m.', 'Meet in front of the school and get on the bus'], ['9:30 a.m.', 'Visit the dinosaur room'], ['11:00 a.m.', 'Watch a movie about space'], ['12:00 p.m.', 'Eat lunch in the park next to the museum'], ['1:30 p.m.', 'Make a paper airplane in a science class'], ['3:00 p.m.', 'Get on the bus'], ['4:40 p.m.', 'Arrive at the school gate']] },
      ['The price of the trip is NT$450 for each student.', 'Lunch is not in the price, so please bring a lunch box from home.'],
      ['Please wear your school uniform and bring a pencil.', 'In the museum, all students need to answer ten questions on a paper.'],
      ['Please walk and talk quietly in the museum.', 'Any questions?', 'Please ask Ms. Lin, our class teacher.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the schedule mainly about?', opts: ['The plan for a class trip', 'The rules of a museum', 'A school bus timetable', 'A movie about dinosaurs'], a: 0,
        why: '標題是七年級台中校外教學，表格列出一整天幾點做什麼，所以是在說校外教學的行程。', ev: ['Here is the plan for the day.'] },
      { id: 'q2', k: 'detail', q: 'What are the students doing at 1:30 p.m.?', opts: ['Making a paper airplane', 'Watching a movie about space', 'Eating lunch in the park', 'Visiting the dinosaur room'], a: 0,
        why: '看表格 1:30 p.m. 那一列：在科學課做紙飛機。看太空電影是 11:00。', ev: ['1:30 p.m.'] },
      { id: 'q3', k: 'detail', q: 'What is the price of the trip for one student?', opts: ['NT$450', 'NT$540', 'NT$400', 'NT$500'], a: 0,
        why: '文章寫每位學生 NT$450，而且午餐不包含在裡面。', ev: ['The price of the trip is NT$450 for each student.'] },
      { id: 'q4', k: 'infer', q: 'Why do students need to bring a pencil?', opts: ['They need to answer questions in the museum.', 'They are drawing pictures of dinosaurs on the bus.', 'They are making a paper airplane.', 'They are writing a letter to Ms. Lin.'], a: 0,
        why: '文章說在博物館裡每個人要回答紙上的十個問題 → 要寫字，所以要帶鉛筆。', ev: ['all students need to answer ten questions on a paper'] },
      { id: 'q5', k: 'vocab', q: 'What does "Arrive" mean in the schedule?', opts: ['抵達', '出發', '離開', '集合'], a: 0,
        why: '3:00 上車回程，4:40 Arrive at the school gate → 是回到、抵達校門口。', ev: ['Arrive at the school gate'] }
    ] },

  { id: 'j026', lv: 4, genre: 'ad', topic: 'club', title: 'Join the School Band!', zh: '加入學校樂隊！',
    body: [
      { h: 'The School Band Needs You!' },
      ['Can you play the drums, the guitar, or the piano?', 'Do you love music?', 'Come and join the River Park School Band!'],
      ['We are looking for new members in Grade 7.', 'You do not need to be very good.', 'Our music teachers can help you.'],
      ['We practice in the music room every Tuesday and Thursday, from 4:10 to 5:30 p.m.', 'This year, there is a big concert in December, and our band is playing three songs.'],
      ['There is no fee to join.', 'You can use the school drums and pianos for free.', 'If you play the guitar, please bring your own.'],
      ['Do you want to try?', 'Come to the music room this Friday at lunch time.', 'Play one song for us.', 'Any song is OK!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the ad mainly about?', opts: ['A school band is looking for new students.', 'A music store is selling guitars.', 'A concert is coming in December.', 'A teacher is giving free piano lessons after school.'], a: 0,
        why: '廣告一開始就問你會不會打鼓、彈吉他，接著說樂隊在找七年級新團員，整篇是在招生。', ev: ['We are looking for new members in Grade 7.'] },
      { id: 'q2', k: 'detail', q: 'On which days can band members practice together?', opts: ['Tuesdays and Thursdays', 'Mondays and Wednesdays', 'Tuesdays and Fridays', 'Fridays only'], a: 0,
        why: '廣告寫每週二和週四下午在音樂教室練習；星期五中午是去試奏的時間，不是練習。', ev: ['every Tuesday and Thursday'] },
      { id: 'q3', k: 'infer', q: 'Kevin is in Grade 7, and he can play the guitar a little. What can he probably do?', opts: ['Bring his guitar to the music room on Friday', 'Buy new drums for the band', 'Wait until he can play the guitar very well', 'Pay a fee and join the concert'], a: 0,
        why: '廣告說不用很厲害、沒有費用，彈吉他要帶自己的琴，星期五中午去音樂教室彈一首 → Kevin 可以帶吉他去試試。', ev: ['If you play the guitar, please bring your own.', 'Come to the music room this Friday at lunch time.'] },
      { id: 'q4', k: 'vocab', q: 'What does "members" mean in the ad?', opts: ['成員', '老師', '歌曲', '樂器'], a: 0,
        why: '「我們在找七年級的新 members」，後面說不用很厲害、老師會教 → 是在找新加入的團員，也就是成員。', ev: ['We are looking for new members in Grade 7.'] }
    ] },

  { id: 'j027', lv: 4, genre: 'diary', topic: 'routine', title: 'My Long Monday', zh: '我漫長的星期一',
    gloss: { cram: '補習（補習班）' },
    body: [
      { h: 'Monday, October 20' },
      ['It is 10:30 at night, and I am writing in bed.', 'My eyes are heavy, but I want to write a little.'],
      ['On Mondays, I go to school at 7:20 a.m. and come home at 4:30 p.m.', 'Then I eat dinner quickly and go to cram school at 6:00.', 'I study math and English there until 9:00 p.m.'],
      ['At cram school, we have a math test every Monday.', 'Tonight I am not happy with my score.', 'I get only 65.'],
      ['Now my English homework is still on my desk.', 'I can finish it now, or I can go to sleep.'],
      ['Mom is at my door.'],
      { who: 'Mom', s: ['It is late, Yi.', 'Go to bed now!'] },
      ['I think sleep is important, too.', 'I can do my homework early tomorrow morning.', 'Good night, diary.']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'When is the writer at cram school on Mondays?', opts: ['From 6:00 to 9:00 p.m.', 'From 4:30 to 6:00 p.m.', 'From 7:20 to 9:00 p.m.', 'From 9:00 to 10:30 p.m.'], a: 0,
        why: '日記寫 6:00 去補習班，在那裡讀到 9:00 p.m.，所以是 6 點到 9 點。', ev: ['go to cram school at 6:00', 'until 9:00 p.m.'] },
      { id: 'q2', k: 'detail', q: 'What subjects is the writer studying at cram school?', opts: ['Math and English', 'Math and science', 'English and Chinese', 'Science and English'], a: 0,
        why: '日記說在補習班讀數學和英文。', ev: ['I study math and English there'] },
      { id: 'q3', k: 'infer', q: 'How is the writer probably feeling tonight?', opts: ['Tired and a little sad', 'Excited and happy', 'Angry at Mom', 'Bored but full of energy'], a: 0,
        why: '眼皮很重（很累），數學小考只拿 65 分、對分數不滿意（有點難過）→ 又累又有點失落。', ev: ['Tonight I am not happy with my score.'] },
      { id: 'q4', k: 'infer', q: 'What is the writer probably doing next?', opts: ['Going to sleep', 'Doing English homework', 'Eating breakfast', 'Going to cram school'], a: 0,
        why: '作者說睡覺也很重要，作業明天早上再寫，最後跟日記說晚安 → 接下來要去睡了。', ev: ['I can do my homework early tomorrow morning.'] },
      { id: 'q5', k: 'vocab', q: 'What does "heavy" mean in "My eyes are heavy"?', opts: ['很睏、快睜不開', '很重、拿不動', '很痛、在流淚', '很大、很漂亮'], a: 0,
        why: '晚上 10:30 還在寫日記，「眼睛很 heavy」是說眼皮重重的、很想睡，不是眼睛真的變重。', ev: ['My eyes are heavy'] }
    ] },

  { id: 'j028', lv: 4, genre: 'letter', topic: 'exam', title: 'Sorry, I Cannot Go', zh: '抱歉，我不能去',
    body: [
      { h: 'Dear Alan,' },
      ['Thank you for your email.', 'I really want to go to the zoo with you and your family this Saturday.', 'But I am sorry, I cannot go.'],
      ['Our first big exams of the year are next Tuesday and Wednesday.', 'There are tests in six subjects, and math is a big problem for me.'],
      ['This week, I am studying every night.', 'My sister is helping me with math, and my dad is checking my English homework.'],
      ['Please say hi to your mom and dad for me.', 'Can we go to the zoo after my exams?', 'How about November 22?'],
      ['Also, please take a lot of pictures of the pandas for me.', 'They are my favorite animals!'],
      { h: 'Your cousin,' },
      { h: 'Kevin' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why is Kevin writing this email?', opts: ['To say he cannot go to the zoo this Saturday', 'To ask Alan for help with math', 'To tell Alan about a new panda', 'To invite Alan and his family to his home for dinner'], a: 0,
        why: 'Kevin 先謝謝 Alan 邀他星期六去動物園，接著說抱歉不能去，後面都在解釋原因，所以寫信是為了說不能去。', ev: ['But I am sorry, I cannot go.'] },
      { id: 'q2', k: 'detail', q: 'Who is helping Kevin with math?', opts: ['His sister', 'His dad', 'Alan', 'His teacher'], a: 0,
        why: '信裡說姊姊（或妹妹）教他數學，爸爸是幫他看英文作業。', ev: ['My sister is helping me with math'] },
      { id: 'q3', k: 'infer', q: 'How is Kevin probably feeling about his exams?', opts: ['A little worried', 'Very bored', 'Very excited', 'Not interested'], a: 0,
        why: '他說數學對他是個大問題，所以每天晚上都在讀書，連動物園都不去 → 他對考試有點擔心。', ev: ['math is a big problem for me'] },
      { id: 'q4', k: 'ref', q: 'In the email, what does "They" mean in "They are my favorite animals"?', opts: ['The pandas', 'The pictures', 'The exams', 'The subjects'], a: 0,
        why: '前一句請 Alan 幫他多拍貓熊的照片，They 指的就是貓熊，是他最喜歡的動物。', ev: ['They are my favorite animals!'] }
    ] },

  { id: 'j029', lv: 4, genre: 'info', topic: 'taiwan', title: 'Night Markets in Taiwan', zh: '台灣的夜市',
    body: [
      ['There are many night markets in Taiwan.', 'You can find them in big cities and in small towns.'],
      ['Most night markets open in the late afternoon and close around midnight.', 'Many people go there after work or after school.'],
      ['At a night market, there are a lot of food stands.', 'You can eat fried chicken, noodles, hot soup, and sweet drinks.', 'The food is not expensive.', 'A snack is usually about NT$50 to NT$100.'],
      ['There are games, too.', 'Kids and parents can play ball games and win small toys.'],
      ['Night markets are often very crowded.', 'Please hold your bag and stay close to your family.'],
      ['Many visitors from other countries love night markets, too.', 'For them, it is a fun way to see the life of Taiwan.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['Night markets in Taiwan', 'How to cook fried chicken', 'Games for kids at school', 'Visitors from other countries'], a: 0,
        why: '第一句就說台灣有很多夜市，後面介紹營業時間、吃的、玩的和要注意的事，都在講夜市。', ev: ['There are many night markets in Taiwan.'] },
      { id: 'q2', k: 'detail', q: 'When do most night markets open?', opts: ['In the late afternoon', 'Early in the morning', 'At noon', 'Around midnight'], a: 0,
        why: '文章說大部分夜市傍晚開、半夜左右收；半夜是收攤的時間。', ev: ['Most night markets open in the late afternoon'] },
      { id: 'q3', k: 'detail', q: 'What is the price of a snack at a night market?', opts: ['About NT$50 to NT$100', 'About NT$10 to NT$20', 'About NT$200', 'About NT$500 to NT$600'], a: 0,
        why: '文章寫一份小吃通常大約 NT$50 到 NT$100。', ev: ['A snack is usually about NT$50 to NT$100.'] },
      { id: 'q4', k: 'infer', q: 'Why is it a good idea to hold your bag at a night market?', opts: ['There are a lot of people there.', 'The food is very cheap.', 'You can win small toys.', 'It is very dark at night.'], a: 0,
        why: '文章說夜市常常很擁擠，接著提醒要拿好包包 → 人很多、擠來擠去，包包容易掉或被拿走。', ev: ['Night markets are often very crowded.'] },
      { id: 'q5', k: 'ref', q: 'What does "them" mean in "You can find them in big cities"?', opts: ['Night markets', 'Food stands', 'Small toys', 'Visitors'], a: 0,
        why: '前一句說台灣有很多夜市，them 指的就是這些夜市，大城市小鎮都找得到。', ev: ['You can find them in big cities and in small towns.'] }
    ] },

  { id: 'j030', lv: 4, genre: 'story', topic: 'sport', title: 'Look at the Finish Line', zh: '看著終點線',
    gloss: { relay: '接力', breath: '呼吸' },
    body: [
      ['It is Thursday afternoon.', 'Sports Day is next week, and Class 702 is practicing on the school field.', 'They are running the relay race.'],
      ['The first runner is Max.', 'Nina is the last runner on the team.', 'She is fast, but today she is not doing well.', 'Her face is red, and her hands are cold.'],
      ['Their teacher, Mr. Wu, is watching.', 'He is walking over to Nina.'],
      { who: 'Mr. Wu', s: ['Nina, are you OK?', 'Why are you looking back at the other runners?'] },
      { who: 'Nina', s: ['I am afraid of losing.', 'Everyone in our class is watching me.'] },
      { who: 'Mr. Wu', s: ['Do not look back.', 'Look at the finish line and just run.', 'Your job is to do your best, not to win alone.'] },
      ['Nina is taking a deep breath.', 'The team is trying again.', 'This time, she is looking only at the finish line, and she is running like the wind.'],
      ['Her classmates are cheering for her.', 'Nina is smiling now.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['Nina is learning not to worry about losing.', 'Mr. Wu is teaching a new sport.', 'Class 702 is winning a big prize.', 'Nina is the first runner in a race at another school.'], a: 0,
        why: 'Nina 怕輸、一直回頭看，老師叫她只看終點線、盡力就好，她再跑一次就笑了 → 故事在說她學會不怕輸。', ev: ['I am afraid of losing.'] },
      { id: 'q2', k: 'detail', q: 'Who is the last runner on the team?', opts: ['Nina', 'Max', 'Mr. Wu', 'Sam'], a: 0,
        why: '文章說 Nina 是隊上最後一棒，Max 是第一棒。', ev: ['Nina is the last runner on the team.'] },
      { id: 'q3', k: 'detail', q: 'Where is the class practicing?', opts: ['On the school field', 'In the gym', 'In the classroom', 'In the park'], a: 0,
        why: '第一段寫 702 班在學校操場練習接力。', ev: ['Class 702 is practicing on the school field'] },
      { id: 'q4', k: 'infer', q: 'Why is Nina probably not doing well at first?', opts: ['She is nervous about losing.', 'Her shoes are too big.', 'She is sick and tired.', 'She does not like the other runners.'], a: 0,
        why: '她臉紅、手冰冷，還跟老師說怕輸、全班都在看她 → 她是太緊張了，才跑不好。', ev: ['I am afraid of losing.'] }
    ] },

  // ===== 七下 j031～j040（140～220 字、j045 以前還不用過去式）=====
  { id: 'j031', lv: 4, genre: 'info', topic: 'science', title: 'Day and Night on Earth', zh: '地球上的白天和黑夜',
    body: [
      ['Why do we have day and night?', 'The answer is simple: the earth turns.'],
      ['The earth is like a big ball, and it turns around once every 24 hours.', 'At any time, one half of the earth faces the sun, and the other half does not.', 'On the sun side of the earth, it is day.', 'On the other side, it is night.'],
      ['Because the earth keeps turning, day and night come one after the other.', 'This is also why different countries have different times.', 'When it is morning in Taiwan, it is evening in New York.', 'So if you call a friend in New York at breakfast time, your friend is probably eating dinner!'],
      ['The earth also moves around the sun.', 'This long trip takes about 365 days, or one year.'],
      ['Every day, the sun comes up in the east and goes down in the west.', 'But the sun does not really move across the sky.', 'It only looks that way to us because we are on the turning earth.'],
      ['Next time you watch the sun come up, think about it.', 'The earth is moving, not the sun!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['Why we have day and night', 'How to call a friend in New York', 'Why the sun is hot', 'How far the moon is from the earth'], a: 0,
        why: '文章開頭就問為什麼有白天和黑夜，接著用地球自轉來解釋，後面的時差、太陽東升西落也都跟它有關。', ev: ['Why do we have day and night?'] },
      { id: 'q2', k: 'detail', q: 'How long does it take the earth to turn around once?', opts: ['About 24 hours', 'About 12 hours', 'About 365 days', 'About one week'], a: 0,
        why: '文章說地球每 24 小時轉一圈；365 天是繞太陽一圈的時間。', ev: ['it turns around once every 24 hours'] },
      { id: 'q3', k: 'detail', q: 'What time of day is it in New York when it is morning in Taiwan?', opts: ['Evening', 'Morning', 'Noon', 'Early morning'], a: 0,
        why: '文章寫台灣早上的時候，紐約是傍晚，所以朋友可能在吃晚餐。', ev: ['When it is morning in Taiwan, it is evening in New York.'] },
      { id: 'q4', k: 'infer', q: 'Why does the sun seem to move across the sky?', opts: ['We are on the earth, and the earth turns.', 'The sun goes around the earth every day.', 'The clouds push the sun.', 'The moon pulls the sun.'], a: 0,
        why: '文章說太陽其實沒有在天上移動，是因為我們站在會轉的地球上，看起來才像太陽在動。', ev: ['It only looks that way to us because we are on the turning earth.'] },
      { id: 'q5', k: 'vocab', q: 'What does "faces" mean in the article?', opts: ['面向', '臉', '轉動', '遠離'], a: 0,
        why: '「一半的地球 faces 太陽，另一半沒有」，所以一邊白天一邊黑夜 → 是面向、對著太陽，不是臉。', ev: ['one half of the earth faces the sun'] }
    ] },

  { id: 'j032', lv: 4, genre: 'table', topic: 'school', title: 'Our Class Timetable', zh: '我們班的課表',
    body: [
      { h: 'Class 705 Timetable' },
      ['Here is the new timetable for our class.', 'School starts at 8:10 a.m., and each class is 45 minutes long.'],
      { table: [['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], ['8:10', 'English', 'Math', 'Chinese', 'Science', 'English'], ['9:05', 'Math', 'PE', 'English', 'Math', 'Art'], ['10:10', 'Chinese', 'Science', 'Math', 'Music', 'Chinese'], ['11:05', 'Science', 'Chinese', 'Computer', 'Chinese', 'Math'], ['1:15', 'History', 'English', 'Club', 'Geography', 'PE'], ['2:10', 'Music', 'Art', 'Club', 'Science', 'Class meeting']] },
      ['Every Wednesday afternoon, we have club time.', 'Each student goes to his or her own club, like the dance club or the chess club.'],
      ['Our English teacher, Ms. Huang, has some good news.', 'Starting next week, the Friday English class is in the computer room.', 'There, we can practice speaking English with a computer program.'],
      ['We have PE twice a week.', 'On those days, please wear your sports clothes to school.'],
      ['Lunch is from 12:00 to 12:40, and then we rest at our desks until 1:05.', 'The last class ends at 2:55 p.m., and then we clean our classroom.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is this mainly about?', opts: ['The class times of Class 705', 'The rules of the computer room', 'A new club at the school', 'The lunch menu for this week'], a: 0,
        why: '標題是 705 班的課表，表格列出每天每節上什麼課，下面再說明午休、社團和體育課。', ev: ['Here is the new timetable for our class.'] },
      { id: 'q2', k: 'detail', q: 'What class does Class 705 have at 9:05 on Tuesday?', opts: ['PE', 'Math', 'English', 'Science'], a: 0,
        why: '看表格 9:05 那一列，往右找到 Tuesday（星期二）那一格，是 PE（體育）。', ev: ['9:05'] },
      { id: 'q3', k: 'detail', q: 'How long is each class?', opts: ['45 minutes', '40 minutes', '50 minutes', '55 minutes'], a: 0,
        why: '文章說每節課 45 分鐘。', ev: ['each class is 45 minutes long'] },
      { id: 'q4', k: 'infer', q: 'On which days do students probably wear sports clothes to school?', opts: ['Tuesday and Friday', 'Monday and Wednesday', 'Wednesday and Thursday', 'Thursday and Friday'], a: 0,
        why: '有體育課的日子要穿運動服。表格裡 PE 在星期二 9:05 和星期五 1:15 → 星期二和星期五。', ev: ['9:05', '1:15'] },
      { id: 'q5', k: 'ref', q: 'What does "those" mean in "On those days"?', opts: ['The days with PE class', 'The days with club time', 'The days with English class', 'The days with music class'], a: 0,
        why: '前一句說一週有兩次體育課，those days 指的就是有體育課的那兩天。', ev: ['On those days, please wear your sports clothes to school.'] }
    ] },

  { id: 'j033', lv: 4, genre: 'story', topic: 'chores', title: 'Running After the Music', zh: '追著音樂跑',
    gloss: { breath: '呼吸' },
    body: [
      ['In many places in Taiwan, garbage trucks come to the street in the evening.', 'They play music, so people know they are coming.'],
      ["In the Hsu family, taking out the trash is Jason's job.", 'He is thirteen, and he usually does it on time.', 'But sometimes he forgets.'],
      ['This Tuesday evening, Jason is playing basketball in the park with his friends.', 'At 7:05, he hears the music.'],
      ['"Oh no!" he shouts.', 'He runs home as fast as he can.', 'His mom is standing at the door with two big bags of trash.'],
      { who: 'Mom', s: ['Hurry, Jason!', 'The truck is at the end of the street.'] },
      ['Jason takes the bags and runs after the truck.', 'His neighbors are laughing, but they are kind.', 'One old man waves to the workers and asks them to wait.'],
      ['Jason throws the bags into the truck just in time.', 'He is out of breath, but he says thank you to the old man.'],
      ['Now Jason sets an alarm on his phone for 6:50 every evening.', 'He never wants to run after the music again.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['Jason almost misses the garbage truck.', 'Jason and his friends are playing basketball in the park.', "Jason's mom is cleaning the house.", 'A garbage truck is playing a new song.'], a: 0,
        why: 'Jason 打球打到忘了倒垃圾，聽到音樂才衝回家追垃圾車，最後剛好趕上 → 故事在講他差點錯過垃圾車。', ev: ['Jason throws the bags into the truck just in time.'] },
      { id: 'q2', k: 'detail', q: 'What time does Jason hear the music?', opts: ['At 7:05', 'At 6:50', 'At 7:00', 'At 7:30'], a: 0,
        why: '文章寫 7:05 他聽到音樂；6:50 是他後來設鬧鐘的時間。', ev: ['At 7:05, he hears the music.'] },
      { id: 'q3', k: 'infer', q: 'Why does Jason set an alarm on his phone now?', opts: ['To be on time for the truck', 'To wake up early for school every day', 'To play basketball at the right time', 'To call the old man every evening'], a: 0,
        why: '他每天 6:50 響鈴，比垃圾車來的時間早一點，而且他再也不想追著音樂跑 → 是為了準時倒垃圾。', ev: ['He never wants to run after the music again.'] },
      { id: 'q4', k: 'vocab', q: 'What does "neighbors" mean in the story?', opts: ['鄰居', '家人', '同學', '司機'], a: 0,
        why: '在街上看 Jason 追垃圾車、還幫他叫車子等一下的，是住在附近的人，也就是鄰居。', ev: ['His neighbors are laughing, but they are kind.'] }
    ] },

  { id: 'j034', lv: 4, genre: 'notice', topic: 'school', title: 'Is This Yours?', zh: '這是你的嗎？',
    body: [
      { h: 'Lost Things: Is This Yours?' },
      ['Every month, students leave many things at school.', 'Right now, there are more than fifty things in our box for lost things.', 'Here are some of them.'],
      { table: [['Thing', 'Place', 'Date'], ['Blue water bottle', 'The gym', 'May 3'], ['Black jacket', 'Room 204', 'May 5'], ['Math notebook (Class 701)', 'The library', 'May 8'], ['Pink umbrella', 'The school gate', 'May 12'], ['Red basketball', 'The field', 'May 15']] },
      ['Is one of these things yours?', 'Please come to the school office on the first floor.', 'The office is open from 7:30 a.m. to 4:30 p.m.'],
      ['To get your thing back, you need to tell us what it looks like.', 'You also need to write your name and class on our list.'],
      ['We keep everything for one month.', 'After that, the school gives the clothes and umbrellas to poor families.'],
      ['Please write your name on your things.', 'Then we can find you quickly!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['Things students leave at school', 'A sale of old clothes', 'A new office on the first floor', 'How to clean the school gym'], a: 0,
        why: '標題是失物招領，告示說學生每個月在學校留下很多東西，表格列出撿到的東西和地點。', ev: ['Every month, students leave many things at school.'] },
      { id: 'q2', k: 'detail', q: 'Where does the school find the pink umbrella?', opts: ['At the school gate', 'In the gym', 'In Room 204', 'On the field'], a: 0,
        why: '看表格 Pink umbrella（粉紅色雨傘）那一列，地點是 The school gate（校門口）。', ev: ['Pink umbrella'] },
      { id: 'q3', k: 'infer', q: 'Today is June 20. Kate is looking for her blue water bottle. What is probably TRUE?', opts: ['The bottle is probably not in the office now.', 'Kate can get it back at the office before 4:30 p.m. today.', 'The bottle is in Room 204.', 'Kate needs to buy it from the office.'], a: 0,
        why: '藍水壺是 5 月 3 日撿到的，學校只保留一個月，6 月 20 日已經超過了 → 水壺很可能已經不在辦公室。', ev: ['We keep everything for one month.', 'Blue water bottle'] },
      { id: 'q4', k: 'ref', q: 'What does "them" mean in "Here are some of them"?', opts: ['Lost things at school', 'The students at school', 'The teachers in the office', 'The rooms on the first floor'], a: 0,
        why: '前一句說失物箱裡有五十多樣東西，them 指的就是這些遺失的東西，表格列出其中幾樣。', ev: ['Here are some of them.'] }
    ] },

  { id: 'j035', lv: 4, genre: 'dialogue', topic: 'exam', title: 'Two Weeks Before the Exams', zh: '段考前兩週',
    body: [
      { who: 'Grace', s: ['Hey, Eric.', 'Our exams are on April 15.', 'How many days do we have?'] },
      { who: 'Eric', s: ['Today is April 1, so we have two weeks.', 'That sounds like a lot of time.'] },
      { who: 'Grace', s: ['Not really.', 'We have many subjects, and the science book has more than eighty pages to review.'] },
      { who: 'Eric', s: ['Oh, that is a lot.', 'How do you usually study?'] },
      { who: 'Grace', s: ['I make a plan.', 'Every day, I study two subjects for one hour each.', 'I always start with math because it is hard for me.'] },
      { who: 'Eric', s: ['I usually study the night before the test.', 'But then I often feel sleepy during the exam.'] },
      { who: 'Grace', s: ['That is not a good idea.', "Why don't you study with me at the library after school?", 'It is quiet there, and it closes at 9:00 p.m.'] },
      { who: 'Eric', s: ['OK, but no phones, right?', 'I always check my messages.'] },
      { who: 'Grace', s: ['Right.', 'Give your phone to me, and I can keep it in my bag.'] },
      { who: 'Eric', s: ['Deal!', 'See you at the library at 5:00.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the dialogue mainly about?', opts: ['Making a plan for the exams', 'Reading science books at home', 'Buying a new phone at a store', 'Getting a library card at school'], a: 0,
        why: 'Grace 和 Eric 在算離段考還有幾天、聊怎麼讀書，最後約好放學去圖書館一起讀，重點是準備考試的計畫。', ev: ['I make a plan.'] },
      { id: 'q2', k: 'detail', q: 'When are their exams?', opts: ['On April 15', 'On April 1', 'On April 5', 'On April 14'], a: 0,
        why: 'Grace 一開始就說考試在 4 月 15 日；4 月 1 日是今天。', ev: ['Our exams are on April 15.'] },
      { id: 'q3', k: 'detail', q: 'How does Grace usually study?', opts: ['She studies two subjects a day.', 'She studies the night before the test.', 'She studies at home with her phone.', 'She studies only science.'], a: 0,
        why: 'Grace 說她每天讀兩科、每科一小時；考前一晚才讀的是 Eric。', ev: ['Every day, I study two subjects for one hour each.'] },
      { id: 'q4', k: 'infer', q: 'Why does Grace want to keep the phone of Eric?', opts: ['So Eric can study and not check messages', 'Her phone is not working', 'She wants to play games on it', 'She needs to call her mother from the library'], a: 0,
        why: 'Eric 說自己總是會看訊息，Grace 就說手機交給她保管 → 這樣 Eric 才能專心讀書。', ev: ['I always check my messages.'] },
      { id: 'q5', k: 'vocab', q: 'What does "Deal" mean in the dialogue?', opts: ['就這麼說定了', '我們來做生意', '把牌發下去', '我不想要'], a: 0,
        why: 'Grace 提議放學一起讀書、手機交給她，Eric 回 Deal! 接著說五點圖書館見 → 是答應、說定了。', ev: ['Deal!'] }
    ] },

  { id: 'j036', lv: 4, genre: 'schedule', topic: 'routine', title: 'My Week After School', zh: '我放學後的一週',
    gloss: { cram: '補習（補習班）' },
    body: [
      { h: "Zoe's Week After School" },
      ['My name is Zoe, and I am a seventh grader.', 'Here is my schedule for a normal week.'],
      { table: [['Day', 'After School', 'Evening'], ['Monday', 'Basketball practice', 'Homework'], ['Tuesday', 'Piano lesson', 'Cram school: math'], ['Wednesday', 'Help Grandma at her shop', 'Homework'], ['Thursday', 'Basketball practice', 'Cram school: English'], ['Friday', 'Free time', 'Family movie night'], ['Saturday', 'Clean my room', 'Cram school: math']] },
      ['I go to cram school three times a week.', 'My parents want me to do well in math, so I go twice a week for it.'],
      ['I love basketball, and I never miss practice.', 'On Wednesdays, my grandma needs help at her small noodle shop.', 'I wash bowls and clean the tables there.'],
      ['Friday is my favorite day.', 'I have no classes after school, and my family watches a movie together at night.'],
      ['Sometimes I feel tired, but I am usually happy with my busy week.', 'On Sundays, I sleep late and do nothing at all!']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'What does Zoe do on Wednesday afternoons?', opts: ['She helps her grandma at a shop.', 'She goes to cram school.', 'She has basketball practice.', 'She takes a piano lesson.'], a: 0,
        why: '看表格 Wednesday 那一列，放學後是去奶奶的店幫忙，文章也說她在麵店洗碗、擦桌子。', ev: ['Help Grandma at her shop'] },
      { id: 'q2', k: 'detail', q: 'How many times a week does Zoe go to cram school?', opts: ['Three', 'Two', 'Four', 'Five'], a: 0,
        why: 'Zoe 說她一週補習三次，表格裡也是星期二、四、六晚上。', ev: ['I go to cram school three times a week.'] },
      { id: 'q3', k: 'infer', q: 'Which subject is probably hard for Zoe?', opts: ['Math', 'English', 'Music', 'PE'], a: 0,
        why: '爸媽希望她數學好一點，所以數學一週補兩次 → 數學可能是她比較弱的科目。', ev: ['My parents want me to do well in math'] },
      { id: 'q4', k: 'infer', q: 'When can her friends probably play with Zoe?', opts: ['On Friday afternoon', 'On Monday afternoon', 'On Wednesday afternoon', 'On Thursday afternoon'], a: 0,
        why: '表格裡只有星期五放學後是 Free time（自由時間），其他天下午都有事 → 朋友最可能星期五找她玩。', ev: ['Free time'] },
      { id: 'q5', k: 'vocab', q: 'What does "miss" mean in "I never miss practice"?', opts: ['錯過、缺席', '想念', '打敗', '記得'], a: 0,
        why: 'Zoe 很愛籃球，所以「從不 miss 練習」是說從來不缺席，不是想念的意思。', ev: ['I never miss practice'] }
    ] },

  { id: 'j037', lv: 4, genre: 'info', topic: 'animal', title: 'The Leopard Cat of Taiwan', zh: '台灣的石虎',
    gloss: { leopard: '豹（此指石虎）' },
    body: [
      ['The leopard cat looks like a pet cat, but it is a wild animal.', 'In Taiwan, it lives in the low hills, mostly in Miaoli, Taichung, and Nantou.'],
      ['A leopard cat is about the size of a house cat.', 'It has dark spots on its body and two white lines on its face.', 'Its ears are round, and there is a white spot on the back of each ear.'],
      ['Leopard cats usually sleep in the day and hunt at night.', 'They eat mice, birds, frogs, and other small animals.', 'Because they eat a lot of mice, they are good for farmers.'],
      ['Today, there are not many leopard cats in Taiwan.', 'Many of their homes in the hills are now roads and buildings.', 'Every year, cars hit and kill some of them on the roads.'],
      ['Some people in Miaoli are working hard to help.', 'They put up road signs with a picture of the cat, so drivers can slow down.', 'Some farmers also keep their chickens in safe houses at night.'],
      ['If we share the land, people and leopard cats can live together.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['A wild cat in Taiwan', 'How to take care of a pet cat', 'Farmers and their chickens', 'Road signs in Miaoli'], a: 0,
        why: '第一句就說石虎長得像貓、但是野生動物，後面寫牠住哪、長什麼樣子、吃什麼、為什麼變少。', ev: ['The leopard cat looks like a pet cat, but it is a wild animal.'] },
      { id: 'q2', k: 'detail', q: 'When do leopard cats usually hunt?', opts: ['At night', 'In the morning', 'At noon', 'In the afternoon'], a: 0,
        why: '文章說石虎通常白天睡覺、晚上出來打獵。', ev: ['sleep in the day and hunt at night'] },
      { id: 'q3', k: 'detail', q: 'What is on the back of the ears of a leopard cat?', opts: ['A white spot', 'Two white lines', 'Dark spots', 'A black line'], a: 0,
        why: '文章寫石虎的耳朵圓圓的，每隻耳朵背面有一個白點；兩條白線是在臉上。', ev: ['there is a white spot on the back of each ear'] },
      { id: 'q4', k: 'infer', q: 'Why are the road signs probably helpful?', opts: ['Drivers slow down and do not hit the cats.', 'Drivers can find the farms easily.', 'People can buy leopard cats as pets.', 'The cats can read the signs and stay away.'], a: 0,
        why: '每年都有石虎被車撞死，路牌是讓駕駛看到後開慢一點 → 這樣比較不會撞到石虎。', ev: ['cars hit and kill some of them on the roads', 'so drivers can slow down'] },
      { id: 'q5', k: 'vocab', q: 'What does "hunt" mean in the article?', opts: ['獵捕', '睡覺', '躲藏', '玩耍'], a: 0,
        why: '石虎晚上 hunt，下一句說牠吃老鼠、鳥、青蛙 → 是出去抓小動物來吃，也就是獵捕。', ev: ['They eat mice, birds, frogs, and other small animals.', 'hunt at night'] }
    ] },

  { id: 'j038', lv: 4, genre: 'diary', topic: 'health', title: 'My Breakfast Plan', zh: '我的早餐計畫',
    body: [
      { h: 'Saturday, March 14' },
      ['Most mornings, I do not eat breakfast.', 'I usually get up at 6:50, wash my face, and run to school.', 'There is no time for food.'],
      ['But at about 10:00 a.m., my stomach often makes noises in class.', 'I cannot think well, and I feel weak and a little angry.'],
      ['This week, the school nurse visits our class.', 'She tells us that breakfast gives our brain energy for the morning.', 'She also says that a good breakfast does not need to be big.'],
      ['So here is my new plan.', 'From Monday to Friday, I get up at 6:30.', 'I eat a simple breakfast at home, like bread, an egg, and a glass of milk.', 'On Sundays, I sleep late and eat breakfast with my family.'],
      ['My mom loves this plan.', 'She says she can make rice balls for me two days a week.'],
      ['Tomorrow is Sunday, so I can start on Monday.', 'I hope it works!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ["The writer's plan to eat breakfast", 'A visit to a doctor in the city', 'How to cook rice balls at home', "A school nurse's talk about washing hands"], a: 0,
        why: '作者先說自己常不吃早餐、上課沒力氣，聽了護理師的話後訂了每天吃早餐的新計畫。', ev: ['So here is my new plan.'] },
      { id: 'q2', k: 'detail', q: 'In the new plan, what time does the writer get up on school days?', opts: ['At 6:30', 'At 6:50', 'At 7:00', 'At 10:00'], a: 0,
        why: '新計畫是星期一到星期五 6:30 起床；6:50 是以前起床的時間。', ev: ['From Monday to Friday, I get up at 6:30.'] },
      { id: 'q3', k: 'infer', q: 'Why does the stomach of the writer make noises in class?', opts: ['The writer is hungry.', 'The writer eats too much.', 'The class is very noisy.', 'The writer has a cold.'], a: 0,
        why: '作者大部分早上都沒吃早餐，到 10 點肚子就咕嚕叫 → 是肚子餓了。', ev: ['Most mornings, I do not eat breakfast.'] },
      { id: 'q4', k: 'ref', q: 'What does "it" mean in "I hope it works"?', opts: ['The new breakfast plan', 'The class of the nurse', 'The glass of milk', 'The family weekend'], a: 0,
        why: '作者寫完新計畫、說星期一開始，最後希望 it 有用 → it 指的就是這個新的早餐計畫。', ev: ['I hope it works!'] }
    ] },

  { id: 'j039', lv: 4, genre: 'ad', topic: 'science', title: 'Young Scientists Camp', zh: '小小科學家營隊',
    gloss: { experiments: '實驗' },
    body: [
      { h: 'Young Scientists Camp: Two Weekends of Fun!' },
      ['Do you always ask "Why?"', 'Do you want to build things and do your own experiments?', 'Then this camp is for you!'],
      ['The camp is for students in Grades 6 to 8.', 'It meets on two weekends: August 8 and 9, and August 15 and 16.', 'Each day starts at 9:00 a.m. and ends at 4:00 p.m.'],
      { table: [['Day', 'What we do'], ['Day 1', 'Make a small boat that moves with air'], ['Day 2', 'Learn about plants and grow beans'], ['Day 3', 'Build a simple robot car'], ['Day 4', 'Show your work to your family']] },
      ['The price of the camp is NT$3,600 with lunch.', 'Sign up with a friend, and each of you pays only NT$3,200.'],
      ['There are only 24 places, so sign up early!', 'On Day 4, families are welcome to come at 3:00 p.m.'],
      ['Come to the front desk of the City Science Center to sign up.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the ad mainly about?', opts: ['A science camp for students', 'A new science museum in the city', 'A robot car race', 'A plant sale on the weekend'], a: 0,
        why: '廣告問你喜不喜歡問為什麼、做實驗，接著說「這個營隊就是為你辦的」，後面寫時間、活動和價錢，是在招生。', ev: ['Then this camp is for you!'] },
      { id: 'q2', k: 'detail', q: 'What do students do on Day 3?', opts: ['Build a robot car', 'Make a small boat', 'Grow some beans', 'Show their work'], a: 0,
        why: '看表格 Day 3 那一列：做一台簡單的機器人車。', ev: ['Build a simple robot car'] },
      { id: 'q3', k: 'detail', q: 'What time does each camp day end?', opts: ['At 4:00 p.m.', 'At 3:00 p.m.', 'At 9:00 a.m.', 'At 5:00 p.m.'], a: 0,
        why: '廣告寫每天早上 9 點開始、下午 4 點結束；3 點是第四天家人可以來的時間。', ev: ['Each day starts at 9:00 a.m. and ends at 4:00 p.m.'] },
      { id: 'q4', k: 'infer', q: 'Bob and his friend Tom sign up together. How much do they pay in all?', opts: ['NT$6,400', 'NT$7,200', 'NT$3,200', 'NT$3,600'], a: 0,
        why: '跟朋友一起報名每人只要 NT$3,200，兩個人就是 3,200×2＝NT$6,400。', ev: ['each of you pays only NT$3,200'] }
    ] },

  { id: 'j040', lv: 4, genre: 'letter', topic: 'env', title: 'Our No Plastic Month', zh: '我們的無塑膠月',
    body: [
      { h: 'To: All students in Class 708' },
      { h: 'Hi, everyone,' },
      ['I am Sophie, your class leader.', 'I am writing to tell you about our class plan for May.'],
      ['Every day, our class throws away a lot of plastic.', 'We buy drinks in plastic cups, and we use plastic bags and straws.', 'On a normal Friday, there are more than forty cups in our trash can!'],
      ['So this May, let\'s try a "No Plastic Month."', 'First, bring your own bottle or cup to school.', 'Second, bring a cloth bag when you buy lunch.', 'Third, say "No straw, please" when you order a drink.'],
      ['Every Friday afternoon, Mr. Kao checks our trash can.', 'If there are no plastic cups in it, our class gets a point.', 'With four points, he can take us to the park for a picnic in June.'],
      ['This is a small change, but it can help the earth.', "Let's do it together!"],
      { h: 'Sophie' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why is Sophie writing this email?', opts: ['To start a class plan without plastic', 'To sell cloth bags to her classmates', 'To ask Mr. Kao for a picnic', 'To tell everyone about a new drink shop'], a: 0,
        why: 'Sophie 說要告訴大家五月的班級計畫，接著提出「無塑膠月」和三個規則，是要發起不用塑膠的活動。', ev: ['I am writing to tell you about our class plan for May.'] },
      { id: 'q2', k: 'detail', q: 'What do students say when they buy a drink?', opts: ['No straw, please.', 'A big cup, please.', 'A plastic bag, please.', 'No ice, please.'], a: 0,
        why: '第三個規則是點飲料時說「不要吸管，謝謝」。', ev: ['Third, say "No straw, please" when you order a drink.'] },
      { id: 'q3', k: 'infer', q: 'How many Fridays with no plastic cups does the class need for the picnic?', opts: ['Four', 'One', 'Ten', 'Forty'], a: 0,
        why: '每個星期五垃圾桶沒有塑膠杯就得 1 分，要 4 分才能去野餐 → 需要 4 個沒有塑膠杯的星期五。', ev: ['our class gets a point', 'With four points'] },
      { id: 'q4', k: 'vocab', q: 'What does "throws away" mean in the email?', opts: ['丟掉', '撿起', '買來', '回收'], a: 0,
        why: '「全班每天 throws away 很多塑膠」，後面說垃圾桶裡有四十多個杯子 → 是丟掉。', ev: ['Every day, our class throws away a lot of plastic.'] }
    ] }
]);
