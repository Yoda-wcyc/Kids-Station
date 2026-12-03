/* english-reading/data/j1.js — 國一作者 1：j001～j020（七上 20 篇），全部原創。2026-12-03 EN-J1。
   規則見 english-reading/SPEC.md §8-2；改完跑 node english-reading/check.js j1 */
window.DATA_ER = (window.DATA_ER || []).concat([
  { id: 'j001', lv: 4, genre: 'notice', topic: 'sport', title: 'Get Ready for Sports Day', zh: '運動會準備好了嗎',
    gloss: { relay: '接力' },
    body: [
      { h: 'Sports Day Is This Saturday!' },
      ['All students, please come to school at 7:30 a.m.', 'Wear your PE clothes and sports shoes.', 'The games begin at 8:00 a.m. on the school field.'],
      { table: [['Time', 'Event', 'Who'], ['8:00 a.m.', 'Opening dance', 'All classes'], ['9:00 a.m.', 'Long jump', 'Grade 7'], ['10:30 a.m.', '100-meter race', 'Grade 8'], ['1:00 p.m.', 'Relay race', 'Grade 7 and Grade 8']] },
      ['Bring a water bottle and a hat, because the sun is hot in the afternoon.', 'Parents are welcome, too.', 'They can sit under the big trees near the field.'],
      ['There is no lunch at school on Sports Day.', 'Please bring your own lunch box.'],
      ['If it rains, there are no games this Saturday.', 'Then we can have Sports Day next Saturday.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['A school sports day this Saturday', 'A dance class for parents on Saturday', 'A new field for the school', 'A running race in the city park'], a: 0,
        why: '告示的標題就說運動會在這個星期六，後面寫幾點到校、比賽時間和要帶什麼，所以主旨是「這週六的運動會」。', ev: ['Sports Day Is This Saturday!'] },
      { id: 'q2', k: 'detail', q: 'When is the long jump?', opts: ['At 9:00 a.m.', 'At 8:00 a.m.', 'At 10:30 a.m.', 'At 1:00 p.m.'], a: 0,
        why: '看表格 Long jump（跳遠）那一列：時間是早上 9:00，由七年級參加。', ev: ['Long jump'] },
      { id: 'q3', k: 'detail', q: 'What do students need to bring?', opts: ['A lunch box, a hat, and a water bottle', 'A lunch box, a chair, and a ball', 'Money for lunch and a hat', 'A water bottle and a chair for parents'], a: 0,
        why: '告示說要帶水壺和帽子，又說學校那天沒有午餐、要自己帶便當，三樣都要帶。', ev: ['Bring a water bottle and a hat', 'Please bring your own lunch box.'] },
      { id: 'q4', k: 'infer', q: 'Why can parents probably sit under the big trees?', opts: ['It is cool there.', 'They can run in the race there.', 'There is lunch for them there.', 'The trees are near the school gate.'], a: 0,
        why: '告示說下午太陽很熱，又請家長坐在大樹下 → 樹下有樹蔭、比較涼。', ev: ['because the sun is hot in the afternoon', 'They can sit under the big trees near the field.'] },
      { id: 'q5', k: 'vocab', q: 'What does "welcome" mean in the notice?', opts: ['歡迎來', '要付錢', '要早到', '不可以來'], a: 0,
        why: '「Parents are welcome, too.」後面接著說家長可以坐在樹下 → 家長也歡迎一起來看。', ev: ['Parents are welcome, too.'] }
    ] },
  { id: 'j002', lv: 4, genre: 'diary', topic: 'school', title: 'A New Start', zh: '新的開始',
    body: [
      { h: 'Friday Night' },
      ['It is Friday night, and I am at my desk in my room.', 'This is the end of my first week at junior high.', 'Everything is new to me.'],
      ['My school is big, and there are thirty classes in Grade 7.', 'My classroom is on the third floor, next to the music room.', 'There are twenty-eight students in my class.', 'I know only two of them, Mia and Ben.', 'We are from the same elementary school.'],
      ['The classes are not easy for me.', 'There are many new subjects, and each class is forty-five minutes long.', 'But I like my class teacher, Ms. Chen.', 'She is kind and funny.', 'Her words are on the board: "Don\'t be afraid of mistakes."'],
      ['Right now, my mom is calling me for dinner.', 'I am tired, but I am happy.', 'I can\'t wait for Monday!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ["The writer's first week at a new school", 'A music class on the third floor', 'A dinner with Mia and Ben', 'A hard test in Ms. Chen\'s class'], a: 0,
        why: '日記一開始就說這是他上國中第一週的最後一天，後面寫學校、班上和老師，所以主旨是「國中第一週」。', ev: ['This is the end of my first week at junior high.'] },
      { id: 'q2', k: 'detail', q: "Where is the writer's classroom?", opts: ['Next to the music room', 'Next to the library', 'On the second floor', 'Near the school gate'], a: 0,
        why: '日記寫教室在三樓，就在音樂教室旁邊。', ev: ['next to the music room'] },
      { id: 'q3', k: 'infer', q: 'How does the writer probably feel about the new school?', opts: ['Happy, but a little tired', 'Angry and bored', 'Afraid of the teacher', 'Sad because there are no friends'], a: 0,
        why: '最後寫「我很累，但很開心」，還說等不及星期一 → 喜歡新學校，只是有點累。', ev: ['I am tired, but I am happy.'] },
      { id: 'q4', k: 'ref', q: 'What does "them" mean in "I know only two of them"?', opts: ["The students in the writer's class", 'The new subjects', 'The classes in Grade 7', 'The teachers at the school'], a: 0,
        why: '前一句說班上有 28 個學生，them 就是「班上的同學」，其中他只認識 Mia 和 Ben 兩個。', ev: ['I know only two of them, Mia and Ben.'] }
    ] },
  { id: 'j003', lv: 4, genre: 'dialogue', topic: 'phone', title: 'Phone Rules at Home', zh: '家裡的手機約定',
    body: [
      ['Leo is a new junior high student.', 'His parents are giving him his first phone today.'],
      { who: 'Mom', s: ['Here is your new phone, Leo.', 'Before you use it, let\'s make some rules together.'] },
      { who: 'Leo', s: ['Sure, Mom.', 'What are the rules?'] },
      { who: 'Mom', s: ['First, no phones at the dinner table.', 'Dinner is our family time.'] },
      { who: 'Leo', s: ['OK.', 'Can I play games on it?'] },
      { who: 'Mom', s: ['Yes, but only after your homework is done, and only for thirty minutes a day.'] },
      { who: 'Leo', s: ['Only thirty minutes?', 'How about one hour on weekends?'] },
      { who: 'Mom', s: ['Hmm, all right.', 'And at 10:00 p.m., please put your phone in the living room.', 'You need a good sleep for school.'] },
      { who: 'Leo', s: ['In the living room?', 'But I use it as my clock!'] },
      { who: 'Mom', s: ['Don\'t worry.', 'Here is an old clock for your room.'] },
      { who: 'Leo', s: ['You think of everything, Mom!'] }
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'How long can Leo play games on Monday?', opts: ['Thirty minutes', 'One hour', 'Two hours', 'Ten minutes'], a: 0,
        why: '媽媽說寫完功課才能玩，而且一天只能 30 分鐘；一小時是週末才可以，星期一是上學日。', ev: ['only for thirty minutes a day'] },
      { id: 'q2', k: 'detail', q: 'Where does Leo need to put his phone at 10:00 p.m.?', opts: ['In the living room', 'On the dinner table', 'In his school bag', 'Next to his bed'], a: 0,
        why: '媽媽說晚上 10 點要把手機放在客廳。', ev: ['please put your phone in the living room'] },
      { id: 'q3', k: 'infer', q: 'Why does Mom probably give Leo an old clock?', opts: ['He can\'t use his phone as a clock at night.', 'His phone is too old to use.', 'He wants a new clock for his birthday.', 'The clock is for the living room.'], a: 0,
        why: 'Leo 說他把手機當鬧鐘，可是晚上手機要放客廳 → 媽媽給他時鐘，房間裡才有時鐘可以用。', ev: ['But I use it as my clock!'] },
      { id: 'q4', k: 'infer', q: 'How does Leo probably feel at the end?', opts: ["Happy with his mom's idea", 'Angry about the rules', 'Worried about his homework', 'Sad about his new phone'], a: 0,
        why: 'Leo 最後說「媽，妳什麼都想到了！」→ 他覺得媽媽的辦法很好，心裡是高興的。', ev: ['You think of everything, Mom!'] }
    ] },
  { id: 'j004', lv: 4, genre: 'table', topic: 'food', title: 'School Lunch This Week', zh: '本週學校午餐',
    body: [
      { h: 'Lunch Menu for Class 7-3' },
      ['This table shows our school lunches from Monday to Friday.', 'Every day, there is rice, one main dish, two vegetables, and soup.', 'There is fruit on Tuesday and Thursday.'],
      { table: [['Day', 'Main Dish', 'Soup', 'Fruit'], ['Monday', 'Chicken legs', 'Corn soup', 'No fruit'], ['Tuesday', 'Fish', 'Egg soup', 'Bananas'], ['Wednesday', 'Noodles with pork', 'Tomato soup', 'No fruit'], ['Thursday', 'Beef and potatoes', 'Vegetable soup', 'Apples'], ['Friday', 'Dumplings', 'Green bean soup', 'No fruit']] },
      ['Students in Class 7-3 can get lunch at 12:00 p.m.', 'Two students from each group help with the food every day.'],
      ['Please bring your own bowl, chopsticks, and spoon.', 'Let\'s not waste food!', 'If you don\'t eat meat, please tell Mr. Wu in the school office.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the table mainly about?', opts: ['The lunch food for one week', 'A cooking class at school', 'The prices of food in a shop', 'A dinner party for Class 7-3'], a: 0,
        why: '表格上面就說這是本週學校午餐的菜單，表格列出星期一到五吃什麼。', ev: ['This table shows our school lunches from Monday to Friday.'] },
      { id: 'q2', k: 'detail', q: 'What is the soup on Thursday?', opts: ['Vegetable soup', 'Corn soup', 'Egg soup', 'Tomato soup'], a: 0,
        why: '看表格星期四那一列：湯是 Vegetable soup（蔬菜湯）。', ev: ['Vegetable soup'] },
      { id: 'q3', k: 'detail', q: 'On which day can students eat fish?', opts: ['Tuesday', 'Monday', 'Wednesday', 'Friday'], a: 0,
        why: '看表格星期二那一列：主菜是 Fish（魚），湯是蛋花湯。', ev: ['Egg soup'] },
      { id: 'q4', k: 'infer', q: 'Mei does not eat beef. On which day is lunch probably a problem for her?', opts: ['Thursday', 'Monday', 'Tuesday', 'Friday'], a: 0,
        why: '星期四的主菜是 Beef and potatoes（牛肉燉馬鈴薯）→ 不吃牛肉的 Mei 那天最麻煩。', ev: ['Beef and potatoes'] },
      { id: 'q5', k: 'vocab', q: 'What does "waste" mean here?', opts: ['浪費', '吃完', '分享', '煮熟'], a: 0,
        why: '「Let\'s not waste food!」是請大家不要把食物丟掉、不要剩下，waste 是「浪費」。', ev: ["Let's not waste food!"] }
    ] },
  { id: 'j005', lv: 4, genre: 'story', topic: 'friend', title: 'A Card on the Seat', zh: '座位上的卡片',
    body: [
      ['It is Monday morning, and the MRT is full of people.', 'I am on my way to school.', 'I am standing near the door with my English notes in my hand.'],
      ['Then I see a student card on an empty seat.', 'The name on it is Lily Lin, Class 7-5.', 'Class 7-5 is right next to my class!'],
      ['I put the card in my bag.', 'At school, I go to Class 7-5, but Lily is not there.', 'Her classmates say, "She is at the school office."'],
      ['In the office, Lily is talking to a teacher.', 'She is very worried.', 'I take out the card and ask, "Are you looking for this?"'],
      ['Lily smiles and says, "Yes, that is my card!"', 'Now she can take the MRT home after school.', 'And now I have a new friend in Class 7-5.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['A student gives a card back', 'A girl loses her English notes on the MRT', 'A boy is late for school on Monday', 'Two friends take the MRT to the school office'], a: 0,
        why: '故事從在捷運座位上看到學生證開始，最後把卡還給 Lily，所以主旨是「把卡片還給同學」。', ev: ['Then I see a student card on an empty seat.'] },
      { id: 'q2', k: 'detail', q: 'Where is Lily when the writer goes to Class 7-5?', opts: ['At the school office', 'In her classroom', 'On the MRT', 'In the library'], a: 0,
        why: '她的同學說：她在學校辦公室。', ev: ['She is at the school office.'] },
      { id: 'q3', k: 'infer', q: 'Why is Lily probably in the office?', opts: ['She is looking for her student card.', 'She is sick and wants to go home.', 'She wants to meet the writer there.', 'Her teacher wants to see her homework.'], a: 0,
        why: 'Lily 在辦公室跟老師說話、看起來很擔心，看到卡就很高興 → 她是去找不見的學生證。', ev: ['She is very worried.', 'Yes, that is my card!'] },
      { id: 'q4', k: 'ref', q: 'What does "it" mean in "The name on it is Lily Lin"?', opts: ['The student card', 'The empty seat', 'The English notes', 'The MRT door'], a: 0,
        why: '前一句說在空位上看到一張學生證，it 就是「那張學生證」，卡上寫著 Lily Lin 的名字。', ev: ['The name on it is Lily Lin, Class 7-5.'] }
    ] },
  { id: 'j006', lv: 4, genre: 'info', topic: 'health', title: 'Sleep Well, Learn Well', zh: '睡得好，學得好',
    gloss: { cram: '補習' },
    body: [
      ['Are you sleepy in class?', 'Many junior high students go to bed late.', 'They study for tests, go to cram school, or play with their phones at night.'],
      ['But sleep is very important for your body and your brain.', 'Many doctors say that students your age need about eight to ten hours of sleep a night.'],
      ['When you are sleeping, your body is busy.', 'It is growing and fixing itself.', 'Your brain is busy, too.', 'It is putting the new things from school into your memory.'],
      ['Here are some tips for a good night\'s sleep.', 'Go to sleep at about the same hour on school days and weekends.', 'Put your phone away one hour before bed.', 'Don\'t drink tea or coffee in the evening.', 'Keep your room dark and quiet.'],
      ['Sleep well, and you can learn better the next day!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['Why sleep is important and how to sleep well', 'Why many students go to cram school at night', 'How to study for tests with your phone', 'What doctors like to drink in the evening'], a: 0,
        why: '文章先說睡眠對身體和大腦很重要，再說睡覺時身體在做什麼，最後給好好睡覺的方法。', ev: ['But sleep is very important for your body and your brain.'] },
      { id: 'q2', k: 'detail', q: 'How many hours of sleep do students need a night?', opts: ['About eight to ten hours', 'About five to six hours', 'About six to seven hours', 'About eleven to twelve hours'], a: 0,
        why: '文章說很多醫生認為你這個年紀的學生，一晚大約要睡 8 到 10 小時。', ev: ['about eight to ten hours'] },
      { id: 'q3', k: 'detail', q: 'Which is one of the tips in the article?', opts: ['Keep your room dark and quiet.', 'Drink tea in the evening.', 'Use your phone in bed.', 'Go to bed at a different time every night.'], a: 0,
        why: '最後一段列出好好睡覺的方法，其中一個是讓房間保持暗暗的、安靜。其他三個都跟文章說的相反。', ev: ['Keep your room dark and quiet.'] },
      { id: 'q4', k: 'infer', q: 'Kevin sleeps from 1:00 a.m. to 6:30 a.m. What is probably true about him?', opts: ['He needs more sleep.', 'He sleeps too much.', 'He has a good sleep habit.', 'He goes to bed at the same time as doctors.'], a: 0,
        why: '從 1 點睡到 6 點半只有 5 個半小時，文章說要睡大約 8 到 10 小時 → Kevin 睡太少了。', ev: ['Many doctors say that students your age need'] },
      { id: 'q5', k: 'vocab', q: 'What does "fixing" mean in paragraph 3?', opts: ['修補', '長高', '休息', '找到'], a: 0,
        why: '睡覺時身體「正在長大，也在 fixing 自己」：把累壞、受傷的地方弄好，所以是「修補」。', ev: ['It is growing and fixing itself.'] }
    ] },
  { id: 'j007', lv: 4, genre: 'schedule', topic: 'trip', title: 'Cows, Goats, and Ice Cream', zh: '宜蘭校外教學',
    body: [
      { h: 'Grade 7 Class Trip: Next Wednesday' },
      ['Dear students, here is the plan for our class trip to a farm in Yilan.', 'Please read it with your parents.'],
      { table: [['Time', 'Plan'], ['7:20 a.m.', 'Meet at the school gate'], ['7:30 a.m.', 'Take the bus to Yilan'], ['9:30 a.m.', 'Feed the cows and goats'], ['11:30 a.m.', 'Lunch at the farm'], ['1:00 p.m.', 'Make ice cream with milk from the farm'], ['3:00 p.m.', 'Take the bus back to school'], ['5:00 p.m.', 'Arrive at school']] },
      ['The trip is NT$650 for each student.', 'This money is for the bus, lunch, and the ice cream class.', 'Please give it to your class teacher by this Friday.'],
      ['Wear a cap and comfortable shoes.', 'The bus can\'t wait for late students, so please be on time.'],
      ['Parents can pick up their children at the school gate at 5:00 p.m.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the schedule mainly about?', opts: ['The plan for a class trip', 'The rules for taking a school bus', 'A new ice cream shop in Yilan', 'A farm that needs young workers'], a: 0,
        why: '一開頭就說「這是我們去宜蘭農場校外教學的計畫」，表格列出一整天要做的事。', ev: ['here is the plan for our class trip to a farm in Yilan'] },
      { id: 'q2', k: 'detail', q: 'What can students do at 9:30 a.m.?', opts: ['Feed the cows and goats', 'Make ice cream', 'Eat lunch at the farm', 'Take the bus to Yilan'], a: 0,
        why: '看表格 9:30 a.m. 那一列：餵牛和山羊。', ev: ['Feed the cows and goats'] },
      { id: 'q3', k: 'infer', q: 'How long is the bus ride from the school to the farm?', opts: ['About two hours', 'About thirty minutes', 'About four hours', 'About ten minutes'], a: 0,
        why: '7:30 坐上巴士，9:30 已經在農場餵動物 → 車程大約 2 小時。', ev: ['Take the bus to Yilan', 'Feed the cows and goats'] },
      { id: 'q4', k: 'ref', q: 'What does "it" mean in "Please give it to your class teacher"?', opts: ['The money for the trip', 'The plan for the trip', 'The ice cream from the farm', 'The cap for the trip'], a: 0,
        why: '前兩句在說每人 NT$650、這筆錢付車費和午餐，it 指的就是「校外教學的錢」，要交給導師。', ev: ['Please give it to your class teacher by this Friday.'] }
    ] },
  { id: 'j008', lv: 4, genre: 'letter', topic: 'exam', title: 'Exam Week Is Coming', zh: '段考週要來了',
    gloss: { midterm: '期中考（段考）' },
    body: [
      { h: 'Dear Jenny,' },
      ['How are you?', 'Thanks for your email and the photos of your new cat.', 'She is so cute!'],
      ['I am sorry, but I can\'t visit you in Tainan this weekend.', 'My first midterm exam is next Tuesday and Wednesday.', 'There are six subjects, and I am a little nervous.'],
      ['Right now, I am making a study plan with my friend Kelly.', 'We study together at the library every afternoon after school.', 'Kelly is good at math, and I am good at English, so we help each other.'],
      ['My mom is helping me, too.', 'She is cooking healthy dinners for me, and there are no online games for me this week!'],
      ['After the exam, let\'s meet in Tainan.', 'Can you show me your cat and take me to your favorite night market?'],
      { h: 'Love,' },
      { h: 'Ivy' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why does Ivy write this email?', opts: ["She can't visit Jenny because of her exam.", 'She wants some photos of a new cat.', 'She wants Jenny to study math with Kelly.', 'She wants to tell Jenny about a night market.'], a: 0,
        why: 'Ivy 說這個週末不能去台南找 Jenny，因為下週二、三要段考，整封信都在講準備考試。', ev: ["I can't visit you in Tainan this weekend", 'My first midterm exam is next Tuesday and Wednesday.'] },
      { id: 'q2', k: 'detail', q: "When is Ivy's exam?", opts: ['Next Tuesday and Wednesday', 'This weekend', 'Next Monday and Tuesday', 'This Friday afternoon'], a: 0,
        why: '信裡寫：第一次段考在下星期二和星期三。', ev: ['My first midterm exam is next Tuesday and Wednesday.'] },
      { id: 'q3', k: 'detail', q: 'Where do Ivy and Kelly study?', opts: ['At the library', "At Ivy's home", 'At a night market', "At Kelly's home"], a: 0,
        why: 'Ivy 說她和 Kelly 每天放學後一起在圖書館讀書。', ev: ['We study together at the library every afternoon after school.'] },
      { id: 'q4', k: 'infer', q: 'What is probably true about Jenny?', opts: ['She lives in Tainan.', "She is in Ivy's class.", 'She is good at math.', 'She has a test next week.'], a: 0,
        why: 'Ivy 說「不能去台南看妳」，最後又約考完在台南見、請 Jenny 帶她去逛 → Jenny 住在台南。', ev: ["let's meet in Tainan"] },
      { id: 'q5', k: 'vocab', q: 'What does "nervous" mean in the email?', opts: ['緊張的', '生氣的', '無聊的', '興奮的'], a: 0,
        why: '有六科要考、是第一次段考，Ivy 說她有一點 nervous → 心裡怕怕的，就是「緊張」。', ev: ['There are six subjects, and I am a little nervous.'] }
    ] },
  { id: 'j009', lv: 4, genre: 'ad', topic: 'env', title: 'Help Us Clean the Beach', zh: '一起來淨灘',
    gloss: { volunteers: '志工' },
    body: [
      { h: 'We Need Volunteers!' },
      ['Do you love the sea?', 'Do you want to do something good for the earth?', 'Join our beach clean-up day!'],
      { table: [['Item', 'Information'], ['Day', 'This Sunday'], ['Time', '8:00 to 11:00 a.m.'], ['Place', 'Star Beach in Keelung'], ['Age', '12 to 15 years old'], ['Cost', 'Free']] },
      ['We give you gloves, trash bags, and a cold drink.', 'Please bring a hat and your own water bottle.', 'Wear long pants and sports shoes.'],
      ['Every year, we pick up many plastic bottles and bags from this beach.', 'Plastic is very bad for sea animals.', 'Some sea turtles eat it by mistake.'],
      ['Want to join us?', 'Please sign up at your school office before Friday.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What can we learn from the ad?', opts: ['Students can help clean a beach on Sunday.', 'Students can buy water bottles on Sunday.', 'Sea turtles live at Star Beach in Keelung.', 'There is a swimming class at the beach.'], a: 0,
        why: '廣告請大家來參加淨灘日，表格寫時間是這個星期天，所以重點是「星期天可以去幫忙清海灘」。', ev: ['Join our beach clean-up day!'] },
      { id: 'q2', k: 'detail', q: 'What do students need to bring?', opts: ['A hat and a water bottle', 'Gloves and trash bags', 'A cold drink and gloves', 'Long pants and a towel'], a: 0,
        why: '廣告說手套、垃圾袋和冷飲由他們給，要自己帶的是帽子和水壺。', ev: ['Please bring a hat and your own water bottle.'] },
      { id: 'q3', k: 'infer', q: 'Who can probably join the clean-up day?', opts: ['A 13-year-old student', 'A 10-year-old student', 'A 17-year-old student', 'A 9-year-old student'], a: 0,
        why: '表格寫年齡要 12 到 15 歲，四個人裡只有 13 歲的在這個範圍裡。', ev: ['12 to 15 years old'] },
      { id: 'q4', k: 'ref', q: 'What does "it" mean in "Some sea turtles eat it by mistake"?', opts: ['Plastic', 'Fish', 'Sand', 'Water'], a: 0,
        why: '前一句說塑膠對海洋動物很不好，it 就是「塑膠」：有些海龜會不小心吃下去。', ev: ['Some sea turtles eat it by mistake.'] }
    ] },
  { id: 'j010', lv: 4, genre: 'dialogue', topic: 'chores', title: 'Who Does What?', zh: '家事誰來做',
    gloss: { laundry: '要洗的衣服' },
    body: [
      ['It is Sunday morning.', 'Mom and Dad are very busy with work this month, so the family is talking about housework.'],
      { who: 'Dad', s: ['We all live in this home, so we all need to help.', 'Let\'s make a list of jobs for everyone.'] },
      { who: 'Amy', s: ['I can wash the dishes after dinner.', 'I like playing with water!'] },
      { who: 'Tom', s: ['Then I can take the trash to the garbage truck at 7:00 p.m.'] },
      { who: 'Mom', s: ['Thank you, Tom.', 'What about the bathroom?', 'It is dirty again.'] },
      { who: 'Amy', s: ['Not me!', 'Cleaning the bathroom is the worst job.'] },
      { who: 'Tom', s: ['OK, let\'s take turns.', 'Amy, you are first this week!'] },
      { who: 'Amy', s: ['Oh no!', 'Well, fair is fair.'] },
      { who: 'Dad', s: ['Great.', 'Mom and I can cook, and I can wash the laundry.', 'Now we all have a job.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are they mainly talking about?', opts: ['How to share the housework', 'What to cook for dinner', 'Where to go on Sunday', 'How to clean the garbage truck'], a: 0,
        why: '爸爸說大家都住在這個家、都要幫忙，接著每個人說自己做哪一件家事，所以是在討論「家事怎麼分」。', ev: ["Let's make a list of jobs for everyone."] },
      { id: 'q2', k: 'detail', q: 'What can Amy do after dinner?', opts: ['Wash the dishes', 'Take out the trash', 'Cook dinner', 'Wash the laundry'], a: 0,
        why: 'Amy 說她晚餐後可以洗碗。', ev: ['I can wash the dishes after dinner.'] },
      { id: 'q3', k: 'detail', q: 'Who takes the trash to the garbage truck?', opts: ['Tom', 'Amy', 'Dad', 'Mom'], a: 0,
        why: 'Tom 說他可以在晚上 7 點把垃圾拿去垃圾車。', ev: ['Then I can take the trash to the garbage truck at 7:00 p.m.'] },
      { id: 'q4', k: 'infer', q: 'Why does Amy probably say "Oh no!"?', opts: ["She doesn't want to clean the bathroom first.", "She doesn't like washing the dishes.", "She can't find the garbage truck.", 'She wants to cook dinner with Dad.'], a: 0,
        why: 'Amy 剛說洗廁所是最糟的工作，Tom 就說這週輪到她第一個 → 她不想先洗廁所。', ev: ['Amy, you are first this week!'] },
      { id: 'q5', k: 'vocab', q: 'What does "take turns" mean here?', opts: ['輪流', '一起做', '換房間', '轉過身'], a: 0,
        why: '大家都不想洗廁所，Tom 說 take turns，接著說這週先輪到 Amy → 一人一週「輪流」做。', ev: ["OK, let's take turns."] }
    ] },
  { id: 'j011', lv: 4, genre: 'info', topic: 'env', title: 'Music from the Garbage Truck', zh: '垃圾車的音樂',
    body: [
      ['In many cities in Taiwan, you can hear music in the evening.', 'Is it an ice cream truck?', 'No, it is the garbage truck!'],
      ['In Taiwan, many people do not leave their trash on the street.', 'They wait for the garbage truck and take their trash to it.', 'With the music, people know the truck is near.'],
      ['Behind the garbage truck, there is a recycling truck.', 'People put paper, plastic bottles, glass, and cans into different bags.', 'They give these bags to the recycling truck.', 'In some cities, people also give their kitchen waste to the truck.'],
      ['Because of these trucks, many people in Taiwan are good at recycling.', 'So the next time you hear the music, take out your trash and help the earth!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the best title for the article?', opts: ["Taiwan's Garbage Trucks", 'The Ice Cream Truck Is Here', 'Music Class in the Evening', 'How to Make Plastic Bottles'], a: 0,
        why: '文章從傍晚聽到的音樂開始，揭曉是垃圾車，後面都在說垃圾車和資源回收車怎麼收垃圾，所以標題是「台灣的垃圾車」。', ev: ['No, it is the garbage truck!'] },
      { id: 'q2', k: 'detail', q: 'Why does the garbage truck play music?', opts: ['So people know the truck is near.', 'So children can dance on the street.', 'So people can buy some ice cream.', 'So the workers are not bored.'], a: 0,
        why: '文章說：聽到音樂，大家就知道垃圾車快到了。', ev: ['With the music, people know the truck is near.'] },
      { id: 'q3', k: 'detail', q: 'What do people give to the recycling truck?', opts: ['Paper and plastic bottles', 'Old shoes and clothes', 'Ice cream and drinks', 'Big trees and flowers'], a: 0,
        why: '大家把紙、寶特瓶、玻璃和鐵鋁罐分裝在不同袋子，交給資源回收車。', ev: ['People put paper, plastic bottles, glass, and cans into different bags.'] },
      { id: 'q4', k: 'infer', q: 'In paragraph 1, why does the writer ask about an ice cream truck?', opts: ['The truck music is like ice cream truck music.', 'The garbage truck sells ice cream.', 'People eat ice cream in the evening.', 'Ice cream trucks take trash, too.'], a: 0,
        why: '傍晚聽到車子放音樂，很像賣冰淇淋的車 → 作者故意這樣問，再說「不是，是垃圾車」。', ev: ['Is it an ice cream truck?'] },
      { id: 'q5', k: 'vocab', q: 'What does "recycling" mean in paragraph 3?', opts: ['回收', '修理', '買賣', '清洗'], a: 0,
        why: '這台車收的是紙、寶特瓶、玻璃和罐子，這些東西可以再拿去做新東西，所以 recycling 是「回收」。', ev: ['Behind the garbage truck, there is a recycling truck.'] }
    ] },
  { id: 'j012', lv: 4, genre: 'story', topic: 'exam', title: 'One Page a Day', zh: '一天一頁',
    body: [
      ['My name is Max, and I am in Grade 7.', 'Our first big test is two weeks away.'],
      ['Every night, I sit at my desk with all my books.', 'There are so many pages, and I don\'t know where to start.', 'So I play games on my phone instead.'],
      ['My sister Grace is in Grade 9.', 'She is busy with her own tests, but her grades are very good.'],
      ['Tonight, I ask her for help.', 'She gives me a small notebook and says, "Write a plan for every day."'],
      ['Now my plan is on my desk.', 'Every day, I study one subject and do one page of math problems.', 'I check each line in my notebook after I finish.', 'I am not afraid of the test anymore.'],
      ['One page a day is not a lot, but fourteen days make fourteen pages!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['A boy learns to make a plan', 'A boy plays games with his sister every night', 'A girl in Grade 9 buys a new notebook', 'A boy reads fourteen pages in one night'], a: 0,
        why: 'Max 本來不知道從哪裡開始讀，姊姊教他每天寫計畫，後來照計畫一天讀一點，所以主旨是「學會做讀書計畫」。', ev: ['She gives me a small notebook and says, "Write a plan for every day."'] },
      { id: 'q2', k: 'detail', q: 'What does Max do every day now?', opts: ['He studies one subject and does a page of math.', 'He reads all of his books in one night.', 'He plays games on his phone for one hour.', 'He helps his sister with her Grade 9 tests.'], a: 0,
        why: '現在他每天讀一科，再做一頁數學題。', ev: ['Every day, I study one subject and do one page of math problems.'] },
      { id: 'q3', k: 'infer', q: 'Why does Max probably ask Grace for help?', opts: ['Her grades are very good.', 'She is in his class.', 'She has a lot of games.', 'She is a math teacher.'], a: 0,
        why: '前一段說姊姊雖然很忙，成績卻很好 → Max 覺得她很會讀書，才去問她。', ev: ['She is busy with her own tests, but her grades are very good.'] },
      { id: 'q4', k: 'ref', q: 'In paragraph 4, who is "she" in "She gives me a small notebook"?', opts: ["Grace, Max's sister", "Max's mother", "Max's teacher", "Max's classmate"], a: 0,
        why: '前一句 Max 說他去請「她」幫忙，上一段介紹的她是姊姊 Grace，所以 she 是 Grace。', ev: ['She gives me a small notebook'] }
    ] },
  { id: 'j013', lv: 4, genre: 'table', topic: 'shopping', title: 'Breakfast at Happy Morning', zh: '快樂早晨早餐店',
    body: [
      { h: 'Happy Morning Breakfast Shop' },
      ['Welcome to Happy Morning!', 'We are open from 6:00 to 11:00 a.m., Monday to Saturday.', 'Here is our menu.'],
      { table: [['Item', 'Price'], ['Egg sandwich', 'NT$35'], ['Ham and cheese sandwich', 'NT$45'], ['Chicken hamburger', 'NT$55'], ['Rice ball', 'NT$30'], ['Soy milk', 'NT$20'], ['Milk tea', 'NT$25'], ['Black tea', 'NT$15']] },
      ['Special for students: show your student card, and you can get NT$5 off.'],
      ['Every Wednesday, buy a hamburger and get a black tea for free.'],
      ['Please order at the front and wait for your number.', 'You can eat here or take your food with you.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the menu mainly about?', opts: ['Food and drinks at a breakfast shop', 'Lunch boxes at a school', 'A cooking class for students', 'A new night market in Taipei'], a: 0,
        why: '一開頭歡迎來早餐店，接著說「這是我們的菜單」，表格列出早餐和飲料的價錢。', ev: ['Here is our menu.'] },
      { id: 'q2', k: 'detail', q: 'What is the price of a rice ball?', opts: ['NT$30', 'NT$35', 'NT$20', 'NT$25'], a: 0,
        why: '看表格 Rice ball（飯糰）那一列：NT$30。', ev: ['Rice ball'] },
      { id: 'q3', k: 'detail', q: 'What can people get for free on Wednesday?', opts: ['A black tea', 'A rice ball', 'A milk tea', 'An egg sandwich'], a: 0,
        why: '菜單說每週三買漢堡就送一杯紅茶。', ev: ['Every Wednesday, buy a hamburger and get a black tea for free.'] },
      { id: 'q4', k: 'infer', q: 'Ben shows his student card and buys an egg sandwich. What is his price?', opts: ['NT$30', 'NT$35', 'NT$40', 'NT$25'], a: 0,
        why: '蛋三明治 NT$35，學生出示學生證可以少 NT$5 → 35－5＝30。', ev: ['Egg sandwich', 'you can get NT$5 off'] },
      { id: 'q5', k: 'vocab', q: 'What does "off" mean in "NT$5 off"?', opts: ['便宜、減掉', '多付、加上', '關掉', '離開'], a: 0,
        why: '給學生的優惠：出示學生證就 NT$5 off → 價錢少 5 元，off 是「減掉、打折」。', ev: ['you can get NT$5 off'] }
    ] },
  { id: 'j014', lv: 4, genre: 'diary', topic: 'weather', title: 'A Typhoon Day at Home', zh: '颱風天在家',
    body: [
      { h: 'Tuesday Afternoon' },
      ['There is no school today because of the typhoon.', 'Outside, the wind is very strong, and the rain is very heavy.', 'The trees in the park are dancing like crazy.'],
      ['Dad is working at home today.', 'He is in the living room with his computer.', 'Mom is in the kitchen.', 'She is making hot noodle soup for lunch.'],
      ['My little brother and I are bored at first.', 'Then we find an old box of board games under my bed.', 'Now we are playing a game on the floor, and I am winning!'],
      ['The lights in the house are going on and off.', 'Mom is putting a flashlight and some water on the table.'],
      ['I hope everyone in our city is safe tonight.', 'I also hope there is school tomorrow, because I miss my friends!']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'Why is there no school today?', opts: ['Because of the typhoon', 'Because it is a holiday', 'Because the writer is sick', 'Because Dad is working at home'], a: 0,
        why: '日記第一句就說：今天因為颱風不用上學。', ev: ['There is no school today because of the typhoon.'] },
      { id: 'q2', k: 'detail', q: 'What is Mom making for lunch?', opts: ['Hot noodle soup', 'Rice balls', 'Dumplings', 'Hamburgers'], a: 0,
        why: '媽媽在廚房煮熱湯麵當午餐。', ev: ['She is making hot noodle soup for lunch.'] },
      { id: 'q3', k: 'infer', q: 'Why is Mom probably putting a flashlight on the table?', opts: ['The lights may stop working.', 'She wants to read a book.', 'The brother needs it for the game.', 'Dad needs it for his computer.'], a: 0,
        why: '前一句說家裡的燈一下亮一下暗 → 可能會停電，媽媽先把手電筒準備好。', ev: ['The lights in the house are going on and off.'] },
      { id: 'q4', k: 'infer', q: 'What is probably true about the writer?', opts: ['The writer wants to go back to school.', 'The writer wants more typhoon days.', 'The writer is afraid of the teacher.', 'The writer does not like board games.'], a: 0,
        why: '最後說希望明天要上學，因為想念朋友 → 作者想回學校。', ev: ['because I miss my friends'] }
    ] },
  { id: 'j015', lv: 4, genre: 'notice', topic: 'library', title: 'Study Room Rules', zh: '自習室規則',
    body: [
      { h: 'Library Study Room: Exam Weeks' },
      ['Do you need a quiet place to study?', 'During exam weeks, the study room on the second floor of the library is open after school.'],
      { table: [['Day', 'Open Hours'], ['Monday to Thursday', '4:30 to 8:00 p.m.'], ['Friday', '4:30 to 6:00 p.m.'], ['Saturday', '9:00 a.m. to 12:00 p.m.']] },
      ['Please follow these rules.', 'Show your student card at the door.', 'Keep your voice down, and turn off the sound on your phone.', 'No food in the room, but you can bring water.', 'Do not keep a seat with your books for a long time.'],
      ['There are only forty seats in the room.', 'Questions?', 'Ask Ms. Liu at the library desk.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['When and how to use the study room', 'A new library on the second floor', 'A book sale at the library', 'A test in the study room'], a: 0,
        why: '告示先說段考週自習室放學後開放，再列出開放時間和使用規則，主旨是「自習室什麼時候開、怎麼用」。', ev: ['During exam weeks, the study room on the second floor of the library is open after school.'] },
      { id: 'q2', k: 'detail', q: 'What time does the study room close on Friday?', opts: ['At 6:00 p.m.', 'At 8:00 p.m.', 'At 4:30 p.m.', 'At 12:00 p.m.'], a: 0,
        why: '看表格星期五那一列：4:30 到 6:00 p.m.，所以 6 點關門。', ev: ['4:30 to 6:00 p.m.'] },
      { id: 'q3', k: 'detail', q: 'What can students bring into the room?', opts: ['Water', 'Food', 'Snacks', 'Lunch boxes'], a: 0,
        why: '規則說房間裡不能吃東西，但是可以帶水。', ev: ['No food in the room, but you can bring water.'] },
      { id: 'q4', k: 'infer', q: 'Kate wants to study in the room on Saturday afternoon. What is the problem?', opts: ['The room is not open then.', 'She needs to bring her lunch.', 'Ms. Liu is not at the desk then.', 'There are no seats on Saturday.'], a: 0,
        why: '星期六只開早上 9 點到中午 12 點 → 下午已經關了，Kate 下午去就進不去。', ev: ['9:00 a.m. to 12:00 p.m.'] },
      { id: 'q5', k: 'vocab', q: 'What does "Keep your voice down" mean?', opts: ['說話小聲一點', '把頭低下來', '坐好不要動', '把東西放下'], a: 0,
        why: '自習室要安靜，這句後面還說手機要關聲音 → keep your voice down 是「說話小聲一點」。', ev: ['Keep your voice down'] }
    ] },
  { id: 'j016', lv: 4, genre: 'info', topic: 'animal', title: 'A Bear with a Moon', zh: '台灣黑熊',
    body: [
      ['Do you know the Taiwan black bear?', 'It is a special animal of Taiwan, and you can find it in the high mountains.'],
      ['The bear is big and black.', 'There is a white or yellow mark on its chest.', 'The mark is like the letter V, or like a moon.'],
      ['Taiwan black bears eat many kinds of food.', 'They eat fruit, nuts, leaves, and insects.', 'They are also good at climbing trees.'],
      ['Today, there are not many of these bears in the wild.', 'Some bears are in danger because people are building roads and houses in their home.'],
      ['How can we help them?', 'When you go hiking, don\'t leave your food or trash in the mountains.', 'If you see a bear, stay away from it and tell a park worker.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['A special bear in Taiwan', 'A zoo in the high mountains', 'How to climb tall trees', 'A moon festival in Taiwan'], a: 0,
        why: '文章從「你認識台灣黑熊嗎？」開始，接著介紹牠的樣子、吃什麼、為什麼有危險、我們怎麼幫忙。', ev: ['Do you know the Taiwan black bear?'] },
      { id: 'q2', k: 'detail', q: 'What is the mark on the bear like?', opts: ['The letter V', 'A small star', 'A small tree', 'The letter O'], a: 0,
        why: '文章說黑熊胸前的白色或黃色記號像英文字母 V，也像月亮。', ev: ['The mark is like the letter V, or like a moon.'] },
      { id: 'q3', k: 'detail', q: 'What do Taiwan black bears eat?', opts: ['Fruit and insects', 'Rice and fish', 'Bread and milk', 'Grass and rocks'], a: 0,
        why: '文章說牠們吃水果、堅果、葉子和昆蟲。', ev: ['They eat fruit, nuts, leaves, and insects.'] },
      { id: 'q4', k: 'infer', q: 'Why should people probably not leave food in the mountains?', opts: ['Bears may come near people for the food.', 'Food is very cheap in the mountains.', 'Park workers want to eat the food.', 'The mountains are too cold for food.'], a: 0,
        why: '熊會找東西吃，留下食物可能把熊引到人身邊，對人和熊都危險 → 所以不要把食物留在山上。', ev: ["don't leave your food or trash in the mountains"] },
      { id: 'q5', k: 'ref', q: 'In the last paragraph, what does "them" mean?', opts: ['Taiwan black bears', 'Park workers', 'Trees in the mountains', 'People on the roads'], a: 0,
        why: '前一段說黑熊不多、有危險，them 指的就是「台灣黑熊」。', ev: ['How can we help them?'] }
    ] },
  { id: 'j017', lv: 4, genre: 'story', topic: 'sport', title: 'Not Tall, But Fast', zh: '不高，但很快',
    body: [
      ['My name is Jason, and I am on the Grade 7 basketball team.', 'I am not tall.', 'In fact, I am the only player under 150 centimeters on the team.'],
      ['Today is our big game against Class 7-2.', 'Their players are very tall, and they are good at shooting.'],
      ['Now there are only ten seconds to go in the game.', 'The score is 30 to 31, and the ball is in my hands.'],
      ['A tall player is running at me, but I am fast.', 'I run past him to the basket and jump.', 'Two points for us!'],
      ['We are the winners, 32 to 31!', 'My team is shouting my name.', 'I am not tall, but I am fast, and that is OK.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['A short player helps his team win', 'A tall player teaches Jason to shoot', 'A class learns to play a new game', 'A boy wants to grow taller'], a: 0,
        why: 'Jason 不高，但在最後十秒靠速度投進兩分，讓球隊贏球，最後說「我不高但很快，這樣也很好」。', ev: ['I am not tall, but I am fast, and that is OK.'] },
      { id: 'q2', k: 'detail', q: 'What is the score at the end of the game?', opts: ['32 to 31', '30 to 31', '31 to 30', '30 to 32'], a: 0,
        why: '最後一段說：我們贏了，32 比 31。', ev: ['We are the winners, 32 to 31!'] },
      { id: 'q3', k: 'infer', q: 'How does Jason\'s team probably feel at the end?', opts: ['Excited and happy', 'Sad and tired', 'Angry at Jason', 'Bored with the game'], a: 0,
        why: '球隊贏了，隊友還一起喊 Jason 的名字 → 大家很興奮、很開心。', ev: ['My team is shouting my name.'] },
      { id: 'q4', k: 'vocab', q: 'What does "In fact" mean in paragraph 1?', opts: ['事實上', '最後', '例如', '可是'], a: 0,
        why: '前一句說「我不高」，In fact 後面補充更清楚的事實：他是隊上唯一不到 150 公分的，意思是「事實上」。', ev: ['In fact, I am the only player under 150 centimeters on the team.'] }
    ] },
  { id: 'j018', lv: 4, genre: 'dialogue', topic: 'travel', title: 'A Bike Ride in Tamsui', zh: '淡水騎腳踏車',
    body: [
      ['Nick and Sue are classmates.', 'They are talking after school on Friday.'],
      { who: 'Nick', s: ['Hey, Sue, are you free this Saturday?'] },
      { who: 'Sue', s: ['Yes, I have no classes this weekend.', 'Why?'] },
      { who: 'Nick', s: ['Let\'s go to Tamsui!', 'We can take the MRT there and ride bikes by the river.'] },
      { who: 'Sue', s: ['Sounds great!', 'But I don\'t have a bike.'] },
      { who: 'Nick', s: ['No problem.', 'You can rent one near the MRT station for about NT$30 an hour.'] },
      { who: 'Sue', s: ['Cool.', 'What time do we meet?'] },
      { who: 'Nick', s: ['How about 2:00 p.m. at Taipei Main Station?'] },
      { who: 'Sue', s: ['Hmm, it is very hot at 2:00 p.m.', 'Let\'s meet at 3:30 p.m.', 'Then we can watch the sun go down over the river after our ride.'] },
      { who: 'Nick', s: ['Good idea!', 'Don\'t forget your hat and some water.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are Nick and Sue mainly talking about?', opts: ['A plan for Saturday', 'A test on Saturday', 'A new bike shop', 'A trip to the beach'], a: 0,
        why: 'Nick 問 Sue 星期六有沒有空，接著兩人討論去淡水、怎麼去、幾點見面，所以是在談「星期六的計畫」。', ev: ["Let's go to Tamsui!"] },
      { id: 'q2', k: 'detail', q: 'What time are they going to meet?', opts: ['At 3:30 p.m.', 'At 2:00 p.m.', 'At 3:00 p.m.', 'At 5:30 p.m.'], a: 0,
        why: 'Nick 先說 2 點，Sue 說改 3 點半，Nick 也說好主意，所以是 3:30 p.m.。', ev: ["Let's meet at 3:30 p.m."] },
      { id: 'q3', k: 'infer', q: 'Why does Sue probably want to meet later?', opts: ['It is cooler, and they can see the sun go down.', 'She has a class at 2:00 p.m.', 'She needs to buy a new bike first.', 'The MRT station is not open early.'], a: 0,
        why: 'Sue 說 2 點很熱，晚一點出發騎完車還能看夕陽 → 想避開最熱的時候、順便看夕陽。', ev: ['Hmm, it is very hot at 2:00 p.m.', 'Then we can watch the sun go down over the river after our ride.'] },
      { id: 'q4', k: 'vocab', q: 'What does "rent" mean here?', opts: ['租用', '修理', '賣掉', '借給別人'], a: 0,
        why: 'Sue 沒有腳踏車，Nick 說可以在捷運站附近 rent 一台、一小時大約 30 元 → 付錢借來用，就是「租」。', ev: ['You can rent one near the MRT station for about NT$30 an hour.'] }
    ] },
  { id: 'j019', lv: 4, genre: 'schedule', topic: 'routine', title: 'A Busy Day for Wei', zh: '小偉忙碌的一天',
    gloss: { balance: '平衡', cram: '補習' },
    body: [
      { h: 'My School Day Plan' },
      ['Hi, I am Wei, and this is my plan for a school day.', 'I am trying to keep a good balance between study and rest.'],
      { table: [['Time', 'What I Do'], ['6:30 a.m.', 'Get up and eat breakfast'], ['7:30 a.m.', 'Arrive at school'], ['4:00 p.m.', 'Play basketball with friends'], ['5:00 p.m.', 'Have dinner at home'], ['6:00 p.m.', 'Go to cram school for math'], ['8:30 p.m.', 'Do my homework'], ['10:00 p.m.', 'Read a book and go to bed']] },
      ['On Tuesday and Thursday, there is no cram school.', 'On those days, I practice the piano after dinner.'],
      ['My parents and I have a deal.', 'If I go to bed by 10:30 p.m. every night, I can play video games for one hour on Saturday.'],
      ['Is your day busy, too?', 'Remember to rest and have some fun!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is Wei mainly telling us about?', opts: ['His plan for a school day', 'His math teacher at cram school', 'A basketball game with friends', 'His favorite video game'], a: 0,
        why: '開頭就說「這是我上學日的計畫」，表格列出從早上起床到晚上睡覺要做的事。', ev: ['Hi, I am Wei, and this is my plan for a school day.'] },
      { id: 'q2', k: 'detail', q: 'What is Wei doing at 4:00 p.m. on a school day?', opts: ['Playing basketball', 'Studying math', 'Doing homework', 'Eating dinner'], a: 0,
        why: '看表格 4:00 p.m. 那一列：跟朋友打籃球。', ev: ['Play basketball with friends'] },
      { id: 'q3', k: 'detail', q: 'When can Wei practice the piano?', opts: ['On Tuesday and Thursday', 'On Monday and Wednesday', 'On Saturday morning', 'Every day before school'], a: 0,
        why: '星期二和星期四不用補習，那兩天晚餐後他練鋼琴。', ev: ['On Tuesday and Thursday, there is no cram school.', 'On those days, I practice the piano after dinner.'] },
      { id: 'q4', k: 'infer', q: 'How long is Wei at cram school?', opts: ['About two and a half hours', 'About one and a half hours', 'About three and a half hours', 'About four hours'], a: 0,
        why: '表格寫 6:00 p.m. 去補數學，下一格 8:30 p.m. 寫功課 → 6 點到 8 點半，大約兩個半小時。', ev: ['Go to cram school for math', 'Do my homework'] },
      { id: 'q5', k: 'vocab', q: 'What does "balance" mean in the article?', opts: ['平衡', '比賽', '時間表', '成績'], a: 0,
        why: 'Wei 想在讀書和休息之間保持好的 balance → 兩邊都顧到、不要只做一邊，就是「平衡」。', ev: ['I am trying to keep a good balance between study and rest.'] }
    ] },
  { id: 'j020', lv: 4, genre: 'letter', topic: 'friend', title: 'Hello from Taichung', zh: '來自台中的問候',
    names: ['Mochi'],
    body: [
      { h: 'Dear Emma,' },
      ['My name is Lucy, and I am your new pen pal from Taiwan.', 'I am thirteen years old, and I live in Taichung with my parents and my grandmother.'],
      ['I am a Grade 7 student.', 'My favorite subject is art, and I am in the drawing club at school.', 'I am sending you a drawing of my cat, Mochi.'],
      ['Taichung is in the middle of Taiwan.', 'The weather here is warm and sunny for most of the year.'],
      ['There is a big night market near my home.', 'My family and I go there on Friday nights.', 'I love the beef noodles there!'],
      ['What about you?', 'What is your school like in Australia?', 'Please write back and tell me about your life.'],
      { h: 'Your friend,' },
      { h: 'Lucy' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why does Lucy write this letter?', opts: ['To make friends with Emma', 'To ask Emma to visit a night market', 'To sell her drawings to Emma', 'To tell Emma about her art teacher'], a: 0,
        why: 'Lucy 一開頭說她是 Emma 的新筆友，接著介紹自己、家鄉，最後請 Emma 回信，目的是「跟 Emma 交朋友」。', ev: ['My name is Lucy, and I am your new pen pal from Taiwan.'] },
      { id: 'q2', k: 'detail', q: 'What is Lucy sending to Emma?', opts: ['A drawing of her cat', 'A photo of her family', 'A map of Taichung', 'A book about night markets'], a: 0,
        why: '信裡說她寄了一張貓咪 Mochi 的畫給 Emma。', ev: ['I am sending you a drawing of my cat, Mochi.'] },
      { id: 'q3', k: 'infer', q: 'Where does Emma probably live?', opts: ['In Australia', 'In Taichung', 'In Japan', 'In Tainan'], a: 0,
        why: 'Lucy 問 Emma「妳在澳洲的學校是什麼樣子？」→ Emma 應該住在澳洲。', ev: ['What is your school like in Australia?'] },
      { id: 'q4', k: 'ref', q: 'What does "there" mean in "My family and I go there on Friday nights"?', opts: ['The night market', "Lucy's school", 'The drawing club', 'Australia'], a: 0,
        why: '前一句說家附近有一個大夜市，there 就是「那個夜市」，他們星期五晚上會去。', ev: ['My family and I go there on Friday nights.'] }
    ] }
]);
