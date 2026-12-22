/* english-reading/data/j3.js — 國一 j 級作者 3：j041～j060（七下 20 篇；j046 起可以用過去式），全部原創。2026-12-03 國一作者 3；2026-12-22 L-025 每篇加長約一倍（七下 280～440 字），題目不動。
   格式見 english-reading/CONTRACT.md，j 級規則見 english-reading/SPEC.md §8-2；改完跑 node english-reading/check.js j3 */
window.DATA_ER = (window.DATA_ER || []).concat([
  { id: 'j041', lv: 4, genre: 'notice', topic: 'env', title: 'Green Week at Our School', zh: '校園綠色週',
    body: [
      { h: 'Green Week: May 5 to May 9' },
      ['Every year, our school uses a lot of paper, plastic bottles, and lunch boxes.', 'On many days, the trash cans in the halls are full before lunch.', 'Most of these things are used only once, and then they go into the trash.', 'This year, the Earth Club wants to change that.', 'From Monday to Friday next week, every class can join Green Week.', 'Here is what each class needs to do.'],
      { table: [['Day', 'What to do'], ['Monday', 'Bring your own cup and chopsticks.'], ['Tuesday', 'Turn off the lights and fans when you leave the room.'], ['Wednesday', 'Put the trash into three groups: paper, plastic, and food.'], ['Thursday', 'Clean the park near the school after lunch.'], ['Friday', 'Make a poster about saving the earth.']] },
      { h: 'Tips for Each Day' },
      ['On Monday, the school store does not give out paper cups or plastic spoons.', 'If you forget your cup, you can borrow one from the Earth Club room, but please wash it and bring it back.', 'On Tuesday, open the windows on sunny days, and you may not need the fans at all.', 'On Wednesday, put a sign on each trash can, so everyone knows what goes inside.', 'On Thursday, each class walks to the park with five big trash bags and a teacher.', 'On Friday, put your poster on your classroom door, so other students can read it.'],
      ['Each class gets one point for every task it finishes.', 'Class leaders write down the points on the board outside the office.', 'The three classes with the most points get a special prize: a free movie afternoon in the school hall.'],
      ['Please remember to wear gloves on Thursday.', 'The Earth Club gives every class ten pairs, but you can also bring your own.', 'Small changes in our daily life can make a big difference!'],
      ['Green Week is only five days long, but we hope these good habits stay with you all year.', 'Do you have any questions or new ideas?', 'Please come to the Earth Club room on the second floor after school.', 'Let us work together and make our school a cleaner and greener place!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['A week of activities to help the earth', 'A movie afternoon for all students', 'A new club for class leaders', 'A test about trash and plastic'], a: 0,
        why: '告示說下週一到週五每班都可以參加 Green Week，每天做一件愛地球的事，所以主旨是「幫助地球的活動週」。', ev: ['every class can join Green Week'] },
      { id: 'q2', k: 'detail', q: 'What should students do on Wednesday?', opts: ['Put the trash into groups', 'Clean the park', 'Make a poster', 'Bring their own cups'], a: 0,
        why: '看表格 Wednesday（星期三）那一列：把垃圾分成紙類、塑膠和廚餘三類。', ev: ['Put the trash into three groups'] },
      { id: 'q3', k: 'detail', q: 'Where can students see the points of each class?', opts: ['On the board outside the office', 'On a poster in the park', 'In the school hall', 'In the Earth Club room'], a: 0,
        why: '告示說班長會把分數寫在辦公室外面的板子上。', ev: ['on the board outside the office'] },
      { id: 'q4', k: 'infer', q: 'Why do students probably need gloves on Thursday?', opts: ['They are going to pick up trash outside.', 'They are going to paint posters.', 'The weather is very cold on Thursday.', 'They are going to wash the lunch boxes.'], a: 0,
        why: '表格說星期四要去學校附近的公園打掃 → 撿垃圾要戴手套，才不會弄髒、弄傷手。', ev: ['Clean the park near the school after lunch.', 'Please remember to wear gloves on Thursday.'] },
      { id: 'q5', k: 'vocab', q: 'What does "task" mean in the notice?', opts: ['工作、任務', '分數', '獎品', '海報'], a: 0,
        why: '每完成一個 task 就得一分，task 指的是表格裡每天要做的那件事，也就是「工作、任務」。', ev: ['for every task it finishes'] }
    ] },

  { id: 'j042', lv: 4, genre: 'table', topic: 'exam', title: "Mia's Study Plan", zh: '美雅的段考讀書計畫',
    body: [
      ['The first big test of this term is in two weeks.', 'Mia is in the seventh grade, and she wants to do better in math this time.', 'Math is the hardest subject for her.', 'In class, she understands the teacher, but at home she often forgets the steps.', 'Her sister helps her make a study plan.', 'Mia keeps it on the wall above her desk.', 'Her sister is in high school, and she always plans her week on a big piece of paper.'],
      { h: "Mia's Plan for Weekdays" },
      { table: [['Time', 'What Mia does'], ['4:30 p.m.', 'Gets home and eats a small snack'], ['5:00 p.m.', 'Does math homework for one hour'], ['6:00 p.m.', 'Has dinner with her family'], ['7:00 p.m.', 'Reads English and Chinese notes'], ['8:30 p.m.', 'Checks her plan and gets her bag ready'], ['10:00 p.m.', 'Goes to bed']] },
      ['Mia does not study late at night.', 'Her sister says sleep helps her remember what she learns.', 'Mia also puts her phone in the living room in the evening.', 'This way, she does not check messages every few minutes.'],
      ['At 8:30, Mia looks at her plan and puts a check next to each thing she finishes.', 'If she cannot finish something, she moves it to the next day.', 'Mia likes this step, because she can see her work.', 'She also writes down one math question she still does not understand.', 'The next morning, she asks her math teacher about it before class.'],
      { h: "Mia's Plan for Weekends" },
      { table: [['Time', 'What Mia does'], ['8:00 a.m.', 'Gets up and has breakfast'], ['9:00 a.m.', 'Does a practice test in math'], ['10:30 a.m.', 'Takes a short walk with her dog'], ['11:00 a.m.', 'Checks the practice test with her sister']] },
      ['On weekends, Mia studies only in the morning.', 'In the afternoon, she plays basketball with her friends or helps her mom at home.', 'Her sister says a good plan needs time for rest, too.', 'Mia thinks her plan is not too hard.', 'She can follow it every day.', 'Now she feels much better about the big test.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['How Mia gets ready for a test', 'Why Mia likes to play basketball', "What Mia's sister studies at school", 'How Mia uses her phone at night'], a: 0,
        why: '第一段說兩週後有大考，姊姊幫美雅做讀書計畫，後面的表格和說明都在講她怎麼準備考試。', ev: ['Her sister helps her make a study plan.'] },
      { id: 'q2', k: 'detail', q: 'What does Mia do at 7:00 p.m. on weekdays?', opts: ['She reads her notes.', 'She does her math homework.', 'She has dinner with her family.', 'She gets her bag ready.'], a: 0,
        why: '看表格 7:00 p.m. 那一列：讀英文和國文的筆記。', ev: ['Reads English and Chinese notes'] },
      { id: 'q3', k: 'infer', q: 'Why does Mia probably put her phone in the living room?', opts: ['So she can study without stopping', 'So her sister can use it', 'Because her phone is too old', 'Because she wants to watch TV there'], a: 0,
        why: '文章說這樣她就不會每幾分鐘就看一次訊息 → 手機放遠一點，讀書才不會一直被打斷。', ev: ['This way, she does not check messages every few minutes.'] },
      { id: 'q4', k: 'ref', q: 'What does "it" mean in "She can follow it every day"?', opts: ['Her study plan', 'Her phone', 'Her math homework', 'Her basketball game'], a: 0,
        why: '前一句說美雅覺得她的計畫不會太難，所以 it 指的是「她的讀書計畫」，她每天都做得到。', ev: ['She can follow it every day.'] }
    ] },

  { id: 'j043', lv: 4, genre: 'dialogue', topic: 'phone', title: 'New Phone, New Rules', zh: '新手機，新規定',
    body: [
      { who: 'Kevin', s: ['Dad, thank you for the new phone!', 'Can I take it to my room tonight?'] },
      { who: 'Dad', s: ['Wait a minute, Kevin.', "Before you use it, let's talk about some rules.", 'Your mom and I want you to use it in a healthy way.'] },
      { who: 'Kevin', s: ['Rules?', 'All my classmates use their phones at night.'] },
      { who: 'Dad', s: ['Maybe they do, but you need enough sleep.', 'So the phone stays in the kitchen after 9:30 p.m.'] },
      { who: 'Kevin', s: ['OK.', 'What about games?', 'Can I play games on weekdays?'] },
      { who: 'Dad', s: ['You can play for thirty minutes after you finish your homework.', 'On Saturday and Sunday, you can play for one hour.'] },
      { who: 'Kevin', s: ['That sounds fair.', 'Anything else?'] },
      { who: 'Dad', s: ['Yes.', 'Never send your address or photos to people you do not know on the Internet.', 'If someone sends you strange messages, tell us right away.'] },
      { who: 'Kevin', s: ['What about photos of my friends?', 'Can I put them on the Internet?'] },
      { who: 'Dad', s: ['Ask your friends first.', 'Some people do not like to see their faces on the Internet.'] },
      { who: 'Kevin', s: ['OK, I can do that.', 'And can I put new games on my phone?'] },
      { who: 'Dad', s: ['Ask your mom or me first, because some games cost a lot of money.', 'One more thing.', 'No phones at the dinner table.', 'Dinner is our family time, so your mom and I put our phones away, too.'] },
      { who: 'Kevin', s: ['Really?', 'You and Mom need to follow the rules, too?'] },
      { who: 'Dad', s: ['Of course.', 'Rules are for everyone in this family.'] },
      { who: 'Kevin', s: ['Then here is a rule for you, Dad.', 'No phone when you are driving!'] },
      { who: 'Dad', s: ['Oh!', 'That is a very good rule.', 'Let us put it on the paper, too.'] },
      { who: 'Kevin', s: ['I understand.', 'Can we write the rules on a piece of paper?', 'Then I can put it on my desk.'] },
      { who: 'Dad', s: ['Good idea.', 'And if you follow the rules for a month, we can talk about them again.'] },
      { who: 'Kevin', s: ['Great!', 'Let me get a pen.', 'I want to write the first rule myself.'] },
      { who: 'Dad', s: ['Sure.', 'Write it in big letters, so everyone in the family can see it.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are Kevin and his dad mainly talking about?', opts: ['Rules for using the new phone', 'A new game on the phone', "Kevin's homework for tonight", 'How to buy a good phone'], a: 0,
        why: '爸爸說「用之前先來談一些規定」，後面講的睡前放廚房、玩遊戲多久、網路安全，都是用手機的規定。', ev: ["let's talk about some rules"] },
      { id: 'q2', k: 'detail', q: 'Where does the phone stay after 9:30 p.m.?', opts: ['In the kitchen', "In Kevin's room", "On Kevin's desk", "In Dad's bag"], a: 0,
        why: '爸爸說晚上 9:30 以後手機要放在廚房。', ev: ['the phone stays in the kitchen after 9:30 p.m.'] },
      { id: 'q3', k: 'detail', q: 'How long can Kevin play games on a Sunday?', opts: ['One hour', 'Thirty minutes', 'Two hours', 'Nine hours'], a: 0,
        why: '爸爸說星期六、星期日可以玩一個小時；平日寫完功課才是 30 分鐘。', ev: ['On Saturday and Sunday, you can play for one hour.'] },
      { id: 'q4', k: 'infer', q: 'How does Kevin probably feel about the rules at the end?', opts: ['He thinks they are OK.', 'He is angry and wants to give the phone back.', 'He thinks his classmates have the same rules.', 'He is worried because he cannot play games at all.'], a: 0,
        why: '凱文說「聽起來很公平」，還想把規定寫下來放在桌上 → 他覺得這些規定可以接受。', ev: ['That sounds fair.', 'Can we write the rules on a piece of paper?'] },
      { id: 'q5', k: 'vocab', q: 'What does "fair" mean in the dialogue?', opts: ['公平的', '有趣的', '困難的', '奇怪的'], a: 0,
        why: '凱文聽完平日、假日各能玩多久，說 That sounds fair：覺得規定合理，所以 fair 是「公平的」。', ev: ['That sounds fair.'] }
    ] },

  { id: 'j044', lv: 4, genre: 'info', topic: 'health', title: 'Why Do Students Need Sleep?', zh: '為什麼學生需要睡覺？',
    gloss: { nap: '小睡、午睡' },
    body: [
      ['Many junior high students in Taiwan go to bed late.', 'They do homework, take extra classes, or use their phones at night.', 'In many homes, the lights in the bedrooms are still on after midnight.', 'But sleep is very important for young people.'],
      ['Doctors say that students from thirteen to eighteen need about eight to ten hours of sleep every night.', 'However, many students sleep only six or seven hours.', 'In one week, they can lose more than a whole night of sleep.'],
      ['Why is sleep so important?', 'First, your body grows and gets stronger while you sleep.', 'Second, sleep helps your brain.', 'Scientists believe the brain keeps the new things you learn during the day while you are sleeping.', 'So if you sleep well before a test, you can remember more.', 'Third, sleep is good for your feelings.', 'When you are tired, small problems can make you angry or sad.'],
      ['Here are some ways to sleep better.', 'Try to go to sleep at the same hour each night.', 'Put your phone away an hour before bed, because its bright light can keep you awake.', 'Do not drink tea or coffee in the evening.', 'Before bed, take a warm shower or read a paper book.', 'Keep your bedroom dark, quiet, and a little cool.'],
      ['What if you have too much homework?', 'Make a plan and do the hardest work first, when your brain is fresh.', 'If you still cannot finish, talk to your parents or teachers about it.', 'A short nap of about twenty minutes after school can also help.', 'But a long nap in the late afternoon can make it hard to sleep at night.'],
      ['Some students stay in bed until noon on weekends.', 'This can change your body clock and make Monday morning even harder.', 'It is better to get up at about the same time every day.'],
      ["A good night's sleep is not a waste of time.", 'It helps you study, play, and grow.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the best title for this article?', opts: ['Sleep Helps Students Grow and Learn', 'How to Study Late at Night', 'Why Phones Are Bad for Your Eyes', 'Good Food to Eat Before a Test'], a: 0,
        why: '文章說睡眠對年輕人很重要，接著說睡覺時身體會長大、大腦會記住學過的東西，所以最好的標題是「睡眠幫助學生成長和學習」。', ev: ['But sleep is very important for young people.'] },
      { id: 'q2', k: 'detail', q: 'How many hours of sleep do students from thirteen to eighteen need?', opts: ['About eight to ten hours', 'About six or seven hours', 'About five hours', 'About twelve hours'], a: 0,
        why: '第二段說醫生建議 13 到 18 歲的學生每晚睡大約 8 到 10 小時；6、7 小時是很多學生實際睡的時間。', ev: ['need about eight to ten hours of sleep'] },
      { id: 'q3', k: 'infer', q: 'Why does the writer probably say not to drink tea or coffee in the evening?', opts: ['They can make it hard to fall asleep.', 'They are bad for your teeth.', 'They cost too much money.', 'They make you hungry at night.'], a: 0,
        why: '這一段都在教「怎麼睡得更好」，茶和咖啡會讓人睡不著 → 晚上不要喝，才容易入睡。', ev: ['Do not drink tea or coffee in the evening.'] },
      { id: 'q4', k: 'vocab', q: 'What does "awake" mean in paragraph 4?', opts: ['醒著的', '疲倦的', '安靜的', '開心的'], a: 0,
        why: '手機的亮光會 keep you awake，讓你睡不著，也就是一直「醒著」。', ev: ['can keep you awake'] }
    ] },

  { id: 'j045', lv: 4, genre: 'ad', topic: 'animal', title: 'Be a Weekend Dog Helper!', zh: '週末狗狗小幫手招募',
    body: [
      { h: 'Happy Tails Animal Home Needs Student Helpers' },
      ['Do you love dogs?', 'Do you have free time on weekends?', 'Our animal home takes care of more than sixty dogs without families.', 'We need young helpers like you!'],
      { table: [['Job', 'Day and Time', 'Age'], ['Walk the dogs', 'Saturday, 8:00 to 10:00 a.m.', '12 and up'], ['Wash the dogs', 'Saturday, 2:00 to 4:00 p.m.', '14 and up'], ['Clean the dog rooms', 'Sunday, 9:00 to 11:00 a.m.', '12 and up'], ['Take photos of the dogs', 'Sunday, 1:00 to 3:00 p.m.', '12 and up']] },
      ['Each helper needs to come at least twice a month.', 'Before your first day, you must join a one-hour class about how to hold and walk a dog safely.', 'Students under 15 also need a letter from their parents.', 'Our workers teach the class on the first Saturday of every month at 4:30 p.m.', 'In the class, you also meet some of our dogs and learn what they like and do not like.'],
      ['Helpers get a free T-shirt, and on Sundays we give everyone a lunch box.', "Most of all, you can make a dog's day better!", 'Many of our dogs are waiting for new homes, and friendly people help them feel safe.'],
      { h: 'What Our Helpers Say' },
      ['"Saturday morning is my favorite time of the week," says Amy, a ninth grader.', '"The dogs know me now, and they run to the door when they hear my voice."', 'Tony is fourteen, and he enjoys the photo job.', '"Good photos help people find the right dog for their family," he says.', '"This month, two dogs from my photos have new homes!"'],
      { h: 'Before You Come' },
      ['Wear old clothes and shoes, because your clothes can get very dirty.', 'Wash your hands after you touch the dogs.', 'Never give the dogs your own snacks, because some food for people can make dogs sick.', 'If a dog looks scared or angry, step back and call a worker.', 'Bring a bottle of water, because the dog rooms can get hot in summer.'],
      ['To sign up, send an email to our office or visit us on any weekend.', 'You can also see photos of all our dogs on our web page.', 'Our dogs are waiting to meet you!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What can we learn from the ad?', opts: ['An animal home is looking for student helpers.', 'A shop is selling dogs on weekends.', 'A school is starting a new dog club.', 'A doctor is teaching a class about pets.'], a: 0,
        why: '廣告說這個動物之家照顧六十多隻狗，「我們需要像你一樣的年輕幫手」，所以是在招募學生志工。', ev: ['We need young helpers like you!'] },
      { id: 'q2', k: 'detail', q: 'When can helpers wash the dogs?', opts: ['On Saturday afternoon', 'On Saturday morning', 'On Sunday morning', 'On Sunday afternoon'], a: 0,
        why: '看表格 Wash the dogs（幫狗洗澡）那一列：星期六下午 2:00 到 4:00。', ev: ['Saturday, 2:00 to 4:00 p.m.'] },
      { id: 'q3', k: 'detail', q: 'What must helpers do before their first day?', opts: ['Join a one-hour class', 'Buy a T-shirt', 'Bring a lunch box', 'Take photos of the dogs'], a: 0,
        why: '廣告說第一天來之前，一定要先上一小時的課，學怎麼安全地抱狗、遛狗。', ev: ['you must join a one-hour class'] },
      { id: 'q4', k: 'infer', q: 'Leo is twelve years old. Which job can he NOT do yet?', opts: ['Wash the dogs', 'Walk the dogs', 'Clean the dog rooms', 'Take photos of the dogs'], a: 0,
        why: '表格裡其他工作都是 12 歲以上就可以，只有幫狗洗澡要 14 歲以上 → 12 歲的里歐還不能做這項。', ev: ['14 and up'] },
      { id: 'q5', k: 'ref', q: 'What does "them" mean in "friendly people help them feel safe"?', opts: ['The dogs', 'The helpers', 'The parents', 'The new homes'], a: 0,
        why: '這句前半說「很多狗在等新家」，所以 them 指的是「這些狗」，友善的人讓牠們覺得安心。', ev: ['friendly people help them feel safe'] }
    ] },

  { id: 'j046', lv: 4, genre: 'diary', topic: 'trip', title: 'A Day at the Tea Farm', zh: '茶園校外教學',
    gloss: { bud: '嫩芽' },
    body: [
      { h: 'Friday, April 18, Sunny' },
      ['Today our class went on a school trip to a tea farm in Nantou.', 'The bus left school at 7:30 a.m., and the trip took about two hours.', 'Most of us slept on the bus, but Ben told jokes the whole time.', 'Near the end, the road went up and up into the mountains, and the air outside the window became cool and fresh.'],
      ['When we got to the farm, a farmer named Mr. Lai showed us around.', 'The hills were green with long rows of tea plants.', 'He told us that some tea plants on the hill were more than twenty years old.', 'He also said that his family started the farm before he was born.', 'Then we picked tea leaves with our hands.', 'We only picked the top two leaves and the bud, because they make the best tea.', 'It looked easy, but my back hurt after only twenty minutes.', 'Mr. Lai laughed and said real tea pickers work like this all morning.'],
      ['Next, we walked into a big room behind his house.', 'The leaves we picked lay on wide, round baskets to dry.', 'Mr. Lai showed us how workers turn and roll the leaves by hand.', 'He said it takes many hours to make one small bag of tea.'],
      ['For lunch, we ate rice with fried tea leaves and drank hot soup.', 'Some of my classmates did not want to try the leaves, but I liked them.'],
      ['After lunch, Mr. Lai taught us how to make tea.', 'The hot water had to be just right, or the tea would taste bitter.', 'My first cup was too bitter, but my second cup was sweet and smooth.', 'Ben made his tea so weak that it looked like water, and everyone laughed.'],
      ['Before we left, every student got a small bag of tea.', 'I gave mine to Grandpa tonight.', 'He tasted it and said it was better than the tea from the store.', 'I felt very proud.', 'Then Grandpa told me that he picked tea leaves with his parents when he was a boy.', 'I never knew that before!', 'Next time, I want to bring my whole family to the farm.']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'What did the students pick at the farm?', opts: ['The top two leaves and the bud', 'Old leaves at the bottom', 'Flowers on the hill', 'Fruit from the trees'], a: 0,
        why: '日記說他們只摘最上面的兩片葉子和嫩芽，因為這樣泡的茶最好。', ev: ['We only picked the top two leaves and the bud'] },
      { id: 'q2', k: 'detail', q: 'How long did the bus trip take?', opts: ['About two hours', 'About thirty minutes', 'About one hour', 'About five hours'], a: 0,
        why: '第一段說遊覽車 7:30 出發，車程大約兩個小時。', ev: ['the trip took about two hours'] },
      { id: 'q3', k: 'infer', q: "Why was the writer's first cup of tea probably bitter?", opts: ['The water was not just right.', 'The tea leaves were too old.', 'The writer put sugar in it.', 'Mr. Lai gave the writer a different tea.'], a: 0,
        why: '賴先生說熱水要剛剛好，不然茶會苦 → 第一杯太苦，很可能是水溫沒有控制好。', ev: ['The hot water had to be just right, or the tea would taste bitter.'] },
      { id: 'q4', k: 'infer', q: 'Why did the writer feel proud?', opts: ['Grandpa liked the tea from the trip.', 'The writer picked the most leaves in class.', "Ben laughed at the writer's jokes.", 'The writer got a prize from Mr. Lai.'], a: 0,
        why: '爺爺喝了作者帶回來的茶，說比店裡買的還好喝 → 作者覺得很驕傲。', ev: ['He tasted it and said it was better than the tea from the store.'] }
    ] },

  { id: 'j047', lv: 4, genre: 'story', topic: 'sport', title: 'Pulling Together', zh: '一起用力拉',
    body: [
      ["Every year, the most exciting game at our school's sports day is the rope game.", 'Two classes hold a long rope and pull it with all their might.', 'The whole school stands around them and shouts for both sides.', 'It is loud and fun for everyone.', 'Last year, Class 702 lost in the first round, and some of us cried.'],
      ['This year, our class wanted to try again, but we had a problem.', 'Most of the boys in our class were small and thin.', 'Class 705 had many big, strong players, and everyone thought they would win.', 'Some of us even thought about giving up before the game started.'],
      ['Our PE teacher, Mr. Huang, gave us an idea.', '"Strong arms are not enough," he said.', '"You need to pull at the same time."', 'He taught us to shout "One, two, pull!" together.', 'He also showed us how to stand with our feet wide apart and our bodies low.', 'For three weeks, we practiced after school every day.', 'At first, it was a mess.', 'Some students pulled too early, and some pulled too late.', 'But little by little, our shouting and our pulling became one.'],
      ['On sports day, we met Class 705 in the final.', 'Our classmates on the side shouted our names as loudly as they could.', 'They pulled hard, and we almost fell forward.', 'My hands hurt, and my face was red and hot.', 'But we kept shouting and pulling together.', 'Slowly, the rope started to move to our side.', 'In the end, we won!'],
      ['For a few seconds, nobody said anything.', 'Then everyone jumped up and hugged each other.', 'Some of the girls cried again, but this time they were happy tears.', 'Even the players from Class 705 walked over and shook our hands.', 'One tall boy said, "You were so loud, and you moved like one person!"'],
      ['Mr. Huang smiled at us.', '"Working as a team is stronger than working alone," he said.', 'That night, I wrote his words on the first page of my notebook.', 'I want to remember them every time I work with other people.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['How a class won by working together', 'Why Class 705 had strong players', 'How to be a good PE teacher', 'Why students cry on sports day'], a: 0,
        why: '702 班力氣不大，但練習一起喊、一起拉，最後打敗 705 班；黃老師最後一句就是整篇的重點：團隊合作比一個人強。', ev: ['Working as a team is stronger than working alone'] },
      { id: 'q2', k: 'detail', q: 'What did Mr. Huang teach the class to do?', opts: ['Shout and pull at the same time', 'Eat more to get bigger', 'Run fast every morning', 'Hold the rope with one hand'], a: 0,
        why: '黃老師說要同時一起拉，還教大家一起喊「一、二、拉！」。', ev: ['He taught us to shout "One, two, pull!" together.'] },
      { id: 'q3', k: 'detail', q: 'How long did the class practice?', opts: ['For three weeks', 'For one week', 'For three days', 'For a whole year'], a: 0,
        why: '文章說他們放學後每天練習，練了三個星期。', ev: ['For three weeks, we practiced after school every day.'] },
      { id: 'q4', k: 'infer', q: 'How did the students in Class 702 probably feel at the end?', opts: ['Happy and proud', 'Sad and tired', 'Angry at Class 705', 'Worried about next year'], a: 0,
        why: '去年第一輪就輸到有人哭，今年練了三週，最後在決賽贏了 → 他們一定很開心、很驕傲。', ev: ['In the end, we won!'] },
      { id: 'q5', k: 'vocab', q: 'What does "final" mean in paragraph 4?', opts: ['決賽', '最後一節課', '故事的結局', '期末考'], a: 0,
        why: '運動會那天他們在 final 遇到 705 班，贏了就拿冠軍：比賽最後一場，也就是「決賽」。', ev: ['On sports day, we met Class 705 in the final.'] }
    ] },

  { id: 'j048', lv: 4, genre: 'schedule', topic: 'trip', title: 'Our Trip to Tainan', zh: '台南校外教學行程表',
    names: ['Anping'],
    gloss: { fort: '城堡、堡壘', sunscreen: '防曬乳' },
    body: [
      { h: 'Grade 7 School Trip to Tainan: Thursday, May 22' },
      ['Please read this schedule with your parents.', 'All seventh graders are going on this trip, so please plan your day well.'],
      { table: [['Time', 'Place', 'What we do'], ['7:00 a.m.', 'School gate', 'Meet your class and get on the bus'], ['10:00 a.m.', 'Anping Old Fort', 'Learn about the history of Tainan'], ['12:00 p.m.', 'Anping Old Street', 'Have lunch and try local snacks'], ['2:00 p.m.', 'Salt fields by the sea', 'See how people make salt'], ['4:30 p.m.', 'Bus', 'Leave for school'], ['7:30 p.m.', 'School gate', 'Parents pick up students']] },
      { h: 'About the Places' },
      ['Anping Old Fort is about four hundred years old.', 'Our guides will tell us stories about the people who lived there long ago.', 'On Anping Old Street, you can find many small shops and old houses.', 'At the salt fields, you can try to collect salt with a big wooden tool.', 'Each student can take home a small bag of salt.'],
      { h: 'What to Bring' },
      ['Each student needs to bring a water bottle, a hat, and some money for snacks.', 'Lunch is not free, so bring about NT$150.', 'It can be very hot at the salt fields, so wear sunscreen and drink a lot of water.', 'Please wear your school sports clothes and comfortable shoes, because we will walk a lot.'],
      { h: 'Rules for the Day' },
      ['On Anping Old Street, students walk in groups of six.', 'Stay with your group and do not go into shops alone.', 'Our bus has a bathroom, but please use the bathroom at school before we leave.', 'If you cannot find your group, go back to the bus and wait there.', 'Phones are OK on the bus, but please put them away when the guides are talking.'],
      ['If it rains, we will visit a museum in the city instead of the salt fields.', 'Parents, please sign the form at the bottom of this page.', 'Students should give it to their class teacher by May 16.', 'Do you have any questions?', 'Please ask your class teacher before May 19.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is this schedule mainly for?', opts: ['Telling students about a school trip', 'Teaching students how to make salt', 'Selling snacks in Tainan', 'Asking parents to teach a class'], a: 0,
        why: '標題寫著七年級台南校外教學，表格列出幾點到哪裡、做什麼，所以是在告訴學生校外教學的安排。', ev: ['Grade 7 School Trip to Tainan'] },
      { id: 'q2', k: 'detail', q: 'What will students do at 10:00 a.m.?', opts: ['Learn about the history of Tainan', 'Have lunch and try snacks', 'See how people make salt', 'Get on the bus'], a: 0,
        why: '看表格 10:00 a.m. 那一列：在安平古堡認識台南的歷史。', ev: ['Learn about the history of Tainan'] },
      { id: 'q3', k: 'infer', q: 'Why does the school probably change the plan on a rainy day?', opts: ['The salt fields are outside.', 'The museum is closed on sunny days.', 'The bus cannot go in the rain.', 'Students do not like salt.'], a: 0,
        why: '下雨就改去市區的博物館、不去鹽田 → 鹽田在海邊戶外，下雨沒辦法參觀；博物館在室內。', ev: ['If it rains, we will visit a museum in the city instead of the salt fields.'] },
      { id: 'q4', k: 'vocab', q: 'What does "instead of" mean in the schedule?', opts: ['而不是', '在…之後', '除了…還有', '因為'], a: 0,
        why: '下雨時去博物館 instead of 鹽田：換成去博物館、不去鹽田，所以是「而不是、代替」。', ev: ['instead of the salt fields'] }
    ] },

  { id: 'j049', lv: 4, genre: 'letter', topic: 'school', title: 'An Email to My Old Teacher', zh: '寫給國小老師的信',
    body: [
      { h: 'Dear Ms. Chen,' },
      ['How are you?', 'It is Lily, your student from Class 6-2.', 'I am in the seventh grade now, and I miss our old classroom a lot.'],
      ['Junior high is very different from elementary school.', 'We have more subjects, more tests, and more homework.', 'Every class is forty-five minutes long, and we have a different teacher for each subject.', 'I also have to get up at six every morning, because the bus to my new school is very early.', 'At first, I was very nervous.', 'I did not know anyone in my class, and I got lost in the big school twice.', 'The second time, I walked into a ninth-grade classroom by mistake.', 'Everyone looked at me, and my face turned red!'],
      ['Things are better now.', 'I joined the school band, and I play the flute there.', 'We practice every Tuesday and Thursday after school.', 'Our band teacher is very strict, but she always tells us how to get better.', 'I made two good friends, Sophie and Grace.', 'They are both in the band too, and we eat lunch together every day.', 'Next month, we are going to play at a music contest in Taichung.', 'Grace likes math, so she helps me with my homework, and I help her with English.'],
      ["Last month, our band played at the school's birthday party.", 'There were more than five hundred people in the hall.', 'My hands were shaking, but I remembered your words from sixth grade: "Smile and enjoy the music."', 'It really helped!', 'After the show, my parents said they were very proud of me.'],
      ['I still remember many things about our old class.', 'Sometimes I look at our class photo on my desk and smile.', 'I remember our class trip to the zoo and the big card we made for you on Teachers\' Day.', 'Do you still keep the little fish in our old classroom?', 'Please say hi to them for me.', 'I hope I can visit you during winter vacation.', 'Maybe I can bring my flute and play a song for your new students.', 'Please write back and tell me about your new class, too.'],
      { h: 'Love, Lily' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why did Lily write this email?', opts: ['To tell her old teacher about her new school life', 'To ask Ms. Chen to join the school band', 'To invite Sophie and Grace to a party', 'To ask for help with her homework'], a: 0,
        why: '莉莉說她現在上七年級、很想念以前的教室，接著講國中的課、社團和新朋友，是在跟國小老師分享國中生活。', ev: ['I am in the seventh grade now, and I miss our old classroom a lot.'] },
      { id: 'q2', k: 'detail', q: "How long is each class in Lily's junior high?", opts: ['Forty-five minutes', 'Forty minutes', 'Fifty minutes', 'One hour'], a: 0,
        why: '信裡說每一節課是 45 分鐘。', ev: ['Every class is forty-five minutes long'] },
      { id: 'q3', k: 'detail', q: 'What does Lily do in the school band?', opts: ['She plays the flute.', 'She plays the piano.', 'She sings songs.', 'She plays the drums.'], a: 0,
        why: '莉莉說她參加了管樂隊，在那裡吹長笛。', ev: ['I play the flute there'] },
      { id: 'q4', k: 'infer', q: 'What can we learn about Ms. Chen?', opts: ['She once gave Lily a useful idea.', 'She teaches music in a junior high.', 'She plays in the school band.', 'She keeps two fish at home.'], a: 0,
        why: '莉莉表演時手在抖，想起陳老師在六年級說的「微笑、好好享受音樂」，而且真的有用 → 陳老師以前給過她很有用的建議。', ev: ['Smile and enjoy the music.', 'It really helped!'] },
      { id: 'q5', k: 'ref', q: 'What does "them" mean in "Please say hi to them for me"?', opts: ['The little fish in the old classroom', 'Sophie and Grace', "Lily's new teachers", 'The students in the band'], a: 0,
        why: '前一句問老師還有沒有養以前教室裡的小魚，所以 them 指的是「那些小魚」。', ev: ['Please say hi to them for me.'] }
    ] },

  { id: 'j050', lv: 4, genre: 'info', topic: 'taiwan', title: 'Typhoon Season in Taiwan', zh: '台灣的颱風季',
    body: [
      ['Almost every summer, typhoons visit Taiwan.', 'A typhoon is a very strong storm that starts over warm ocean water.', 'It brings heavy rain and strong winds.', 'In Taiwan, most typhoons come between July and October.', 'Some typhoons are even bigger than the whole island of Taiwan.', 'From space, a typhoon looks like a giant white circle of clouds.', 'Its center is often quiet, but the winds around it are very strong.'],
      ['Typhoons can be dangerous.', 'Strong winds can blow down trees and signs, and heavy rain can cause floods in low places.', 'In the mountains, rocks may fall onto the roads.', 'Near the sea, the waves can become very high.'],
      ['However, typhoons are not all bad.', 'They bring a lot of rain to our lakes and rivers.', 'This water is important for farms, factories, and homes during the dry months.', 'In some years with very few typhoons, cities have to save water.'],
      ['Weather scientists watch every typhoon carefully.', 'They tell people where the storm is going and how strong it is.', 'You can find this news on TV, on the radio, and on your phone.', 'Check the news often when a typhoon is near.', 'Sometimes a typhoon changes its way at the last minute, so everyone should be ready.'],
      ['Many families get ready one or two days early.', 'They buy food that does not need cooking, like bread, fruit, and cookies.', 'They also fill bottles and buckets with water, because the water may stop for a while after the storm.'],
      ['When a strong typhoon is coming, the government may close schools and offices for the day.', 'Some students feel happy about a "typhoon day," but it is not a holiday for fun.', 'Families should stay inside and stay away from rivers and the beach.', 'It is a good idea to keep water, food, and a flashlight at home.', 'Move plants and other things from outside the windows into the house.', 'Never go to the sea or the mountains to take photos of the storm.', 'After the storm, help your family clean up the yard and the street.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['What typhoons are and how to stay safe', 'How to plan a trip in the summer', 'Why people like typhoon days', 'How factories use water'], a: 0,
        why: '文章先說颱風是什麼、什麼時候來，再說颱風的壞處和好處，最後教大家颱風天怎麼保護自己。', ev: ['A typhoon is a very strong storm that starts over warm ocean water.'] },
      { id: 'q2', k: 'detail', q: 'When do most typhoons come to Taiwan?', opts: ['Between July and October', 'Between January and March', 'Only in May', 'In the winter'], a: 0,
        why: '第一段說台灣的颱風大多在七月到十月之間來。', ev: ['most typhoons come between July and October'] },
      { id: 'q3', k: 'infer', q: 'Why does the writer say a typhoon day "is not a holiday for fun"?', opts: ['Going out during a typhoon is not safe.', 'Students have more homework that day.', 'Schools open again in the afternoon.', 'Families must go to the beach.'], a: 0,
        why: '颱風會吹倒樹、淹水、落石，文章也說要待在家、遠離河邊和海邊 → 停課是為了安全，不是出去玩的假日。', ev: ['it is not a holiday for fun', 'Families should stay inside and stay away from rivers and the beach.'] },
      { id: 'q4', k: 'vocab', q: 'What does "floods" mean in paragraph 2?', opts: ['淹水', '強風', '地震', '落石'], a: 0,
        why: '大雨會讓低的地方出現 floods：雨太多、水積起來，就是「淹水」。', ev: ['cause floods in low places'] }
    ] },

  { id: 'j051', lv: 4, genre: 'diary', topic: 'chores', title: 'A Week Without Mom', zh: '媽媽不在家的一週',
    gloss: { laundry: '洗衣服', bubbles: '泡泡' },
    body: [
      { h: 'Sunday, March 9, Cloudy' },
      ['Mom came home from her work trip in Japan today.', 'She was away for a whole week, so Dad, my brother Tom, and I took care of the house by ourselves.', 'Before she left, she gave us a long talk about the house, but none of us listened carefully.'],
      ['On Monday, we made a list of jobs and put it on the door of the fridge.', 'Dad cooked dinner, Tom washed the dishes, and I did the laundry.', 'It sounded easy, but it was not.', 'Dad needed almost two hours to cook rice, eggs, and one vegetable.', 'Tom used so much soap that the sink was full of bubbles.'],
      ["On Tuesday, I put my red T-shirt in the washing machine with Dad's white shirts.", 'All of his shirts turned pink!', 'Dad laughed, but he had to wear a pink shirt to work the next day.', 'His friends at the office asked him about it all day.'],
      ['Tom forgot to take out the trash on Wednesday, so the kitchen smelled terrible by Thursday.', 'After that, we checked the list every night before bed.', 'We also called Mom every evening, and she gave us some good ideas.', 'She told me to wash dark clothes and white clothes at different times.', 'She told Dad to cook more rice on Sunday and keep some for later.'],
      ['On Friday, we cleaned the whole house together.', 'Dad cleaned the bathroom, Tom swept the floor, and I put away all the clothes.', 'On Saturday morning, Dad and I went to the market and bought fish, tomatoes, and fruit.', 'The woman at the fruit stand gave me an extra orange because I helped my dad carry the bags.'],
      ['By the weekend, we were much better at our jobs.', "Dad even learned to make Mom's favorite tomato soup.", 'When Mom walked in today, the house was clean and dinner was on the table.', 'She looked surprised and gave each of us a big hug.', 'At dinner, Tom told her the story about the pink shirts, and we all laughed until we cried.', 'Now I know how much work Mom does every day.', 'From now on, I want to help her more.', 'Tomorrow, I am going to make a new list of jobs for all four of us.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the diary mainly about?', opts: ['A family doing housework while Mom was away', 'A trip to Japan with Mom', 'How to wash white shirts', "Dad's new job"], a: 0,
        why: '媽媽出差一整週，爸爸、弟弟和作者自己照顧家裡，整篇都在寫他們做家事發生的事。', ev: ['Dad, my brother Tom, and I took care of the house by ourselves'] },
      { id: 'q2', k: 'detail', q: 'What job did the writer do?', opts: ['Washing the clothes', 'Cooking dinner', 'Washing the dishes', 'Taking out the trash'], a: 0,
        why: '日記說爸爸煮晚餐、湯姆洗碗，作者負責洗衣服。', ev: ['I did the laundry'] },
      { id: 'q3', k: 'detail', q: 'Why did the kitchen smell terrible?', opts: ['Tom forgot to take out the trash.', 'Dad burned the soup.', 'The fridge was broken.', 'Nobody washed the dishes.'], a: 0,
        why: '湯姆星期三忘了倒垃圾，到星期四廚房就變得很臭。', ev: ['Tom forgot to take out the trash on Wednesday'] },
      { id: 'q4', k: 'infer', q: 'How did Mom probably feel when she got home?', opts: ['Happy and proud of her family', 'Angry and tired', 'Sad and lonely', 'Worried and afraid'], a: 0,
        why: '家裡乾乾淨淨、晚餐也準備好了，媽媽很驚訝，還抱了每個人 → 她一定很開心，也以家人為榮。', ev: ['She looked surprised and gave each of us a big hug.'] },
      { id: 'q5', k: 'vocab', q: 'What does "turned" mean in "All of his shirts turned pink"?', opts: ['變成', '轉身', '輪到', '關掉'], a: 0,
        why: '紅 T 恤和白襯衫一起洗，白襯衫 turned pink：從白色變成粉紅色，所以是「變成」。', ev: ['All of his shirts turned pink!'] }
    ] },

  { id: 'j052', lv: 4, genre: 'table', topic: 'shopping', title: 'The School Store Price List', zh: '福利社價目表',
    body: [
      ['Our school store is open from 7:30 a.m. to 4:30 p.m. on school days.', 'It sells healthy snacks, drinks, and things for school.', 'Here is the new price list for this term.'],
      { h: 'School Store Prices' },
      { table: [['Item', 'Price', 'Note'], ['Rice ball', 'NT$30', 'Sold out after 10:00 a.m.'], ['Sandwich', 'NT$35', 'Egg or ham'], ['Milk', 'NT$25', 'Cold or warm'], ['Soy milk', 'NT$20', 'No sugar or a little sugar'], ['Banana', 'NT$15', 'Only one for each student'], ['Notebook', 'NT$35', 'Two for NT$60'], ['Pen', 'NT$12', 'Blue, black, or red'], ['Eraser', 'NT$10', 'Small or large']] },
      ['The store does not sell fried food or drinks with a lot of sugar.', 'The school wants every student to eat well.', 'There are also no plastic bags at the store this term.', 'Please bring your own bag or a box for your things.'],
      ['Students can pay with cash or with their student card.', 'You can put money on your student card at the school office.', 'If you lose your card, tell your class teacher right away.', 'Please wait in line and do not push.', 'The store is closed from 12:00 to 1:00 p.m., because the workers have lunch then.'],
      { h: 'Store Helpers Wanted' },
      ['The store needs four student helpers for this term.', 'Helpers work for twenty minutes in the morning, two days a week.', 'They put things on the shelves and keep the store clean.', 'Helpers get a free drink on every day they work.', 'If you are in Grade 8 or Grade 9 and want to help, please talk to Ms. Wang at the store.'],
      { h: 'New This Term' },
      ['Many students want more fresh food, so the store now sells fruit cups on Mondays and Fridays.', 'Each cup has three kinds of fruit, and the price changes with the season.', 'Come early, because there are only fifty cups each day.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the reading mainly about?', opts: ['Things to buy at the school store', 'A new lunch menu at school', 'A shop outside the school', 'How to make soy milk'], a: 0,
        why: '文章說這是福利社這學期的新價目表，後面列出賣什麼、多少錢、怎麼付錢。', ev: ['Here is the new price list for this term.'] },
      { id: 'q2', k: 'detail', q: 'How much do two notebooks cost?', opts: ['NT$60', 'NT$35', 'NT$70', 'NT$30'], a: 0,
        why: '看表格筆記本那一列：一本 NT$35，但備註寫「兩本 NT$60」。', ev: ['Two for NT$60'] },
      { id: 'q3', k: 'infer', q: 'Kevin wants a rice ball for his morning snack. When should he probably go?', opts: ['Before 10:00 a.m.', 'At 12:30 p.m.', 'At 4:30 p.m.', 'After school'], a: 0,
        why: '飯糰備註寫「10 點以後賣完」→ 想買要在 10 點前去；12:30 福利社休息，下午更買不到。', ev: ['Sold out after 10:00 a.m.'] },
      { id: 'q4', k: 'ref', q: 'What does "It" mean in "It sells healthy snacks"?', opts: ['The school store', 'The price list', 'The school day', 'The student card'], a: 0,
        why: '前一句在說福利社幾點開，所以下一句的 It 指的是「學校福利社」。', ev: ['It sells healthy snacks'] }
    ] },

  { id: 'j053', lv: 4, genre: 'dialogue', topic: 'routine', title: 'Too Tired in Class', zh: '上課好想睡',
    body: [
      { who: 'Emma', s: ['Max, you look really tired.', 'Did you fall asleep in math class again?'] },
      { who: 'Max', s: ['Yes.', 'Mr. Wu called my name twice, and everyone laughed.', 'It was so embarrassing.'] },
      { who: 'Emma', s: ['What time did you go to bed last night?'] },
      { who: 'Max', s: ["Around one o'clock.", 'I got home from my after-school class at 9:30, and then I did my homework.', 'After that, I played a game on the computer with my cousin for two hours.'] },
      { who: 'Emma', s: ['Two hours?', 'No wonder you are sleepy!'] },
      { who: 'Max', s: ['I know, but it is the only time I can relax.', 'My whole day is full of classes.'] },
      { who: 'Emma', s: ['I understand.', 'I go to an English class at night too.', 'But I play games only on Friday and Saturday nights.', 'On school nights, I try to sleep before eleven.'] },
      { who: 'Max', s: ['But how do you finish all your homework so early?'] },
      { who: 'Emma', s: ['I do some of it at lunch break and on the bus.', 'On the bus, I usually read my notes or do easy math questions.', 'Then I only have a little left at night.', 'It also helps to put my phone in another room.'] },
      { who: 'Max', s: ['That sounds hard.', 'My cousin always wants to play late, too.', 'My phone is always next to me.', 'Every time it makes a sound, I want to look at it.'] },
      { who: 'Emma', s: ['I was the same last year.', 'But now I sleep better, and I can listen in class all day.', 'My grades are better, too.'] },
      { who: 'Max', s: ['Maybe I should try that.', 'I really do not want to sleep through another math class.', 'My mom is also worried about me.', 'She says I look like a panda because of the dark circles under my eyes.'] },
      { who: 'Emma', s: ['Good idea.', 'And you can still play with your cousin this Saturday.'] },
      { who: 'Max', s: ['You are right.', 'Tonight I am going to bed early, and I am going to leave my phone in the living room.'] }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What are Max and Emma mainly talking about?', opts: ['Why Max is tired and how he can sleep more', "Emma's English class at night", 'A new computer game', 'How to get a good grade in math'], a: 0,
        why: '艾瑪看到麥克斯很累、上課睡著，問他幾點睡，最後兩人談到怎麼早點睡，整段都在講這件事。', ev: ['What time did you go to bed last night?'] },
      { id: 'q2', k: 'detail', q: 'What time did Max get home from his after-school class?', opts: ['At 9:30', 'At eleven', "At one o'clock", 'At 7:30'], a: 0,
        why: '麥克斯說他 9:30 從課後班回到家，然後寫功課。', ev: ['I got home from my after-school class at 9:30'] },
      { id: 'q3', k: 'detail', q: 'When does Emma play games?', opts: ['On Friday and Saturday nights', 'Every night before eleven', 'After her English class every day', 'On Sunday mornings'], a: 0,
        why: '艾瑪說她只在星期五、星期六晚上玩遊戲。', ev: ['But I play games only on Friday and Saturday nights.'] },
      { id: 'q4', k: 'infer', q: 'What will Max probably do next?', opts: ['Play games only on weekends', 'Stop going to his after-school class', 'Play games with Emma tonight', 'Ask Mr. Wu for more homework'], a: 0,
        why: '聽完艾瑪只在週末玩遊戲，麥克斯說「也許我該試試」，不想再上數學課睡著 → 他接下來可能只在週末玩、早點睡。', ev: ['Maybe I should try that.'] },
      { id: 'q5', k: 'vocab', q: 'What does "relax" mean in the dialogue?', opts: ['放鬆', '讀書', '吃飯', '上課'], a: 0,
        why: '麥克斯整天都在上課，晚上玩遊戲是他唯一能 relax 的時間：讓自己輕鬆一下，就是「放鬆」。', ev: ['it is the only time I can relax'] }
    ] },

  { id: 'j054', lv: 4, genre: 'story', topic: 'friend', title: 'The Quiet Girl in Seat 12', zh: '坐 12 號的安靜女生',
    body: [
      ['In September, a new student joined our class.', 'Her name was Nina, and her family just moved here from Penghu.', 'Nina was very quiet.', 'She sat in seat 12, next to the window, and she usually ate lunch alone.', 'Her bag and shoes were new, and she often looked down at the floor.', 'When our teacher asked her questions, she answered in a very small voice.', 'Some classmates thought she was not friendly, but I was not so sure.'],
      ['One day, I saw her drawing in a notebook during the break.', 'There were birds, boats, and the blue sea on the pages.', 'Her pictures looked real.', 'I asked her, "Did you draw these?"', 'She smiled but did not say a word.'],
      ["A week later, our class needed a poster for the school's clean classroom contest.", 'Nobody in our class was good at art.', 'Our class leader asked everyone, but nobody wanted to do it.', "I remembered Nina's notebook, so I asked her for help.", 'At first, she looked worried.', 'Then she said, "OK. But can you help me with the words?"', 'Later she told me that her Chinese writing was not very good.'],
      ['We worked on the poster together for three afternoons.', 'She drew a happy classroom full of plants, and I wrote the words.', 'She also showed me how to mix colors to make the sky look deep and bright.', 'While we worked, she started to talk more.', 'She told me about her old school by the sea and her grandmother, who still lives in Penghu.', 'I told her about my little brother and my favorite books.', 'On the last afternoon, we laughed so much that our teacher came to see what was happening.'],
      ['Two weeks later, the teachers looked at all the posters.', 'Our class won first place!', 'When our teacher showed the prize to the class, everyone turned around and clapped for Nina.', 'Her face turned pink, but she looked very happy.'],
      ['Now Nina talks and laughs with us every day.', 'She joined the art club, and she even teaches some of us how to draw birds.', 'Sometimes she tells us stories about the sea in Penghu.', 'I am glad I asked her that day.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the best title for the story?', opts: ['A Poster Brings Two Classmates Together', 'How to Draw Birds and Boats', 'A Fun Trip to Penghu', 'Our Class Loses the Contest'], a: 0,
        why: '作者請安靜的妮娜幫忙畫海報，兩人一起做了三個下午，後來妮娜跟大家變熟了，所以是「一張海報讓兩個同學變成朋友」。', ev: ['We worked on the poster together for three afternoons.'] },
      { id: 'q2', k: 'detail', q: 'What did Nina draw in her notebook?', opts: ['Birds, boats, and the sea', 'Plants and a classroom', 'Her new friends', 'Fish and flowers'], a: 0,
        why: '第二段說筆記本裡有鳥、船和藍色的海；植物和教室是後來畫在海報上的。', ev: ['There were birds, boats, and the blue sea on the pages.'] },
      { id: 'q3', k: 'infer', q: 'Why did Nina probably eat lunch alone at first?', opts: ['She was new and did not know anyone yet.', 'She did not like the school lunch.', 'She wanted to draw during lunch.', 'Her friends were in another class.'], a: 0,
        why: '妮娜剛從澎湖搬來、是新同學 → 還不認識班上的人，所以一個人吃午餐。', ev: ['her family just moved here from Penghu', 'she usually ate lunch alone'] },
      { id: 'q4', k: 'ref', q: 'In paragraph 2, what does "these" mean?', opts: ['The pictures in the notebook', 'The birds outside the window', 'The posters in the classroom', 'The words on the poster'], a: 0,
        why: '作者看到妮娜筆記本裡的畫很像真的，才問「這些是你畫的嗎？」，these 指的是「筆記本裡的畫」。', ev: ['I asked her, "Did you draw these?"'] }
    ] },

  { id: 'j055', lv: 4, genre: 'notice', topic: 'sport', title: 'Sports Day Is Almost Here', zh: '運動會快到了',
    body: [
      { h: 'Sports Day: Saturday, November 15' },
      ["Our school's Sports Day is coming soon!", 'All students and families are welcome.', 'Please read the information below carefully.'],
      { table: [['Time', 'Event'], ['8:00 a.m.', 'All classes meet on the field'], ['8:30 a.m.', 'Opening dance by Grade 7'], ['9:30 a.m.', '100-meter races'], ['11:00 a.m.', 'Races between classes'], ['12:00 p.m.', 'Lunch break'], ['1:30 p.m.', 'Ball games for families'], ['3:30 p.m.', 'Prizes and goodbye']] },
      { h: 'For Students' },
      ['Students must wear their PE uniforms and sports shoes.', 'Please bring a water bottle and a hat, because there are very few trees around the field.', 'Each class sits in its own place next to the field.', 'Please do not leave your place without telling your teacher.', 'Grade 7 students should come to the field at 7:40 a.m. to get ready for the opening dance.', 'Lunch boxes are ready for every student at 12:00 p.m., so you do not need to bring lunch.'],
      { h: 'For Families' },
      ['Parents can watch from the seats on the east side of the field.', 'Cars cannot park at school that day, so please take the MRT or a bus.', 'The nearest MRT station is a ten-minute walk away.', 'Families can bring their own lunch and eat under the tents behind the seats.', 'Do you want to play in the ball games in the afternoon?', 'Each team needs four people, and at least one of them must be a parent.', 'Please sign up with your class teacher by November 7.'],
      { h: 'Other Things to Know' },
      ['If it rains, Sports Day moves to the next Saturday.', 'We will send a message to all parents by 6:00 a.m. on that day.', 'Please take all your trash home, or put it in the right trash cans.', 'If you feel sick or get hurt, go to the nurse\'s tent next to the school gate.', 'If you find something that is not yours, take it to the school office.', "Let's cheer for every class and have a great time!"]
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the notice mainly about?', opts: ['Information about the school Sports Day', 'A dance contest for Grade 7', 'New PE uniforms for students', 'How to take the MRT to school'], a: 0,
        why: '告示一開始就說運動會快到了，下面列出時間表、要穿什麼、家長怎麼來，全部都是運動會的資訊。', ev: ["Our school's Sports Day is coming soon!"] },
      { id: 'q2', k: 'detail', q: 'What happens at 11:00 a.m.?', opts: ['Races between classes', '100-meter races', 'Ball games for families', 'The opening dance'], a: 0,
        why: '看表格 11:00 a.m. 那一列：班與班之間的賽跑。', ev: ['Races between classes'] },
      { id: 'q3', k: 'detail', q: 'Where can parents watch the events?', opts: ['From the seats on the east side', 'From the classroom windows', 'Near the MRT station', 'In the school office'], a: 0,
        why: '告示說家長可以坐在操場東邊的座位看比賽。', ev: ['Parents can watch from the seats'] },
      { id: 'q4', k: 'infer', q: 'Why should families probably not drive to school that day?', opts: ['There is no place for their cars at school.', 'The roads are closed for a race.', 'The MRT is free on Sports Day.', 'The school is very far from the city.'], a: 0,
        why: '告示說當天學校不能停車，所以請搭捷運或公車 → 開車去會找不到地方停。', ev: ['Cars cannot park at school that day'] },
      { id: 'q5', k: 'vocab', q: 'What does "cheer" mean in the last sentence?', opts: ['加油、歡呼', '比賽', '安靜', '休息'], a: 0,
        why: '「為每一班 cheer，玩得開心」：運動會上大聲替選手打氣，就是「加油、歡呼」。', ev: ["Let's cheer for every class"] }
    ] },

  { id: 'j056', lv: 4, genre: 'ad', topic: 'library', title: 'Swap Your Old Books!', zh: '舊書交換日',
    names: ['Sunshine'],
    gloss: { swap: '交換' },
    body: [
      { h: 'Book Swap Day at Sunshine Library' },
      ['Do you have books at home that you never read again?', 'Do not throw them away!', 'Bring them to our Book Swap Day and get "new" books for free.', 'Your old books can make another reader happy, and you can find something new to read.'],
      { table: [['When', 'Saturday, October 4, 10:00 a.m. to 3:00 p.m.'], ['Where', 'Sunshine Library, second floor'], ['Who', 'Anyone who loves books'], ['Cost', 'Free']] },
      ['Here is how it works.', 'First, bring up to five books in good condition.', 'Our workers check each book and give you one ticket for each good book.', 'Then use your tickets to choose books from our tables.', 'One ticket gets you one book.', 'The tickets are only good on Book Swap Day, so please use them before you go home.'],
      ['We do not take old textbooks, books with missing pages, or magazines older than one year.', 'Books with a lot of writing or drawing inside are also not OK.'],
      ['The books are on different tables for different readers.', 'There are picture books for young children, story books for students, and books about cooking, travel, and science for grown-ups.', 'There is also a table for English books.'],
      ['Do you want to help on Book Swap Day?', 'We need ten helpers to check books and keep the tables in order.', 'Helpers must be twelve or older, and they get a free lunch from the library.'],
      ['From 1:00 to 2:00 p.m., there is also a free story time for young children.', 'Parents can sit with their children or look for books at the same time.', 'Please bring your own bag for your new books.', 'At the end of the day, we give the books nobody chose to schools in the mountains.', 'Come early, because the best books always go fast!']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What can we learn from the ad?', opts: ['People can change their old books for other books.', 'The library is selling old books.', 'A new library is opening soon.', 'Students can buy magazines at a low price.'], a: 0,
        why: '廣告請大家把不再看的書帶來，免費換「新」書，所以重點是舊書交換。', ev: ['Bring them to our Book Swap Day and get "new" books for free.'] },
      { id: 'q2', k: 'detail', q: 'How many books can each person bring at most?', opts: ['Five', 'One', 'Three', 'Ten'], a: 0,
        why: '廣告說最多可以帶五本狀況良好的書。', ev: ['bring up to five books in good condition'] },
      { id: 'q3', k: 'infer', q: 'Ben brings four books, but one of them has missing pages. How many books can he probably get?', opts: ['Three', 'Four', 'Five', 'One'], a: 0,
        why: '每一本好書換一張票、一張票換一本書；缺頁的書不收 → 四本裡只有三本能換，所以拿得到三本。', ev: ['give you one ticket for each good book', 'books with missing pages'] },
      { id: 'q4', k: 'ref', q: 'What does "them" mean in "Do not throw them away"?', opts: ['The books you never read again', 'The tickets', 'The tables at the library', 'The young children'], a: 0,
        why: '前一句問「你家有沒有不會再看的書」，所以 them 指的是「那些不再看的書」。', ev: ['Do not throw them away!'] }
    ] },

  { id: 'j057', lv: 4, genre: 'info', topic: 'science', title: 'Little Lights in the Night', zh: '夜裡的小燈：螢火蟲',
    gloss: { firefly: '螢火蟲' },
    body: [
      ['On a warm spring night in the mountains, you may see small green-yellow lights flying between the trees.', 'They are not stars.', 'They are fireflies!', 'For many people in Taiwan, watching them is one of the best parts of spring.', 'On spring evenings, many families drive up to the mountains just to see them.'],
      ['A firefly is a small insect.', 'Its light comes from the back part of its body.', 'The light is cold, so it does not burn the insect.', 'Fireflies use their lights to talk to each other.', 'Each kind turns its light on and off in its own way, like a secret code.', 'The lights of some kinds are short and quick, but other kinds keep their lights on for a long time.'],
      ['In Taiwan, you can see many fireflies from about March to May.', 'They like clean rivers, wet grass, and dark places with lots of trees.', 'Young fireflies live near the water or under leaves for months before they can fly.', 'They eat very small animals, like snails.', 'When they grow up, most of them live for only a week or two.', 'In that short time, they light up the night and look for partners.'],
      ['Today, there are not as many fireflies as before.', 'Bright street lights and dirty water make it hard for them to live.', 'Some farmers also use strong chemicals on their fields, and these can kill young fireflies.', 'When new roads and buildings take the place of forests and rivers, fireflies lose their homes.'],
      ['The good news is that many people are working to help them.', 'In some towns, people clean the rivers and plant more trees.', 'Some farms stop using strong chemicals, and they turn off their lights at night in spring.', 'Some schools also take students to the rivers and teach them how to keep the water clean.', 'Slowly, the little lights are coming back to these places.'],
      ['If you go to watch fireflies, please follow a few rules.', 'Do not catch them or take them home.', 'Turn off your flashlight, or cover it with red paper.', 'Do not use the light on your camera or phone when you take photos.', 'Talk quietly and stay on the path.', 'Then these little lights can shine again next spring.']
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the article mainly about?', opts: ['Fireflies and how to protect them', 'How stars light up the night sky', 'How to make a light with red paper', 'Why rivers in the mountains are dirty'], a: 0,
        why: '文章先介紹螢火蟲怎麼發光、住在哪裡，再說牠們變少了，最後教大家賞螢的規則，所以主旨是螢火蟲和怎麼保護牠們。', ev: ['They are fireflies!'] },
      { id: 'q2', k: 'detail', q: 'When can people in Taiwan see many fireflies?', opts: ['From about March to May', 'From about June to August', 'Only in the winter', 'All year long'], a: 0,
        why: '第三段說在台灣大約三月到五月可以看到很多螢火蟲。', ev: ['from about March to May'] },
      { id: 'q3', k: 'detail', q: 'Why do fireflies use their lights?', opts: ['To talk to each other', 'To keep warm at night', 'To find food in the water', 'To keep people away'], a: 0,
        why: '第二段說螢火蟲用身上的光跟彼此「說話」，每一種閃的方式都不一樣。', ev: ['Fireflies use their lights to talk to each other.'] },
      { id: 'q4', k: 'infer', q: 'Why should people probably turn off their flashlights when they watch fireflies?', opts: ['Bright light is bad for fireflies.', 'Flashlights are too heavy to carry.', 'Fireflies are afraid of red paper.', 'The path is already very bright.'], a: 0,
        why: '文章說太亮的路燈讓螢火蟲很難生活，牠們又靠光彼此溝通 → 手電筒太亮會打擾牠們，所以要關掉或用紅紙蓋住。', ev: ['Bright street lights and dirty water make it hard for them to live.', 'Turn off your flashlight, or cover it with red paper.'] },
      { id: 'q5', k: 'vocab', q: 'What does "shine" mean in the last sentence?', opts: ['發光', '飛走', '長大', '唱歌'], a: 0,
        why: '這些小燈明年春天又能 shine：螢火蟲又能在夜裡亮起來，所以是「發光」。', ev: ['these little lights can shine again next spring'] }
    ] },

  { id: 'j058', lv: 4, genre: 'diary', topic: 'exam', title: 'After the Math Test', zh: '數學考卷發回來之後',
    body: [
      { h: 'Wednesday, April 23, Rainy' },
      ['Today Mr. Kao gave back our math tests.', 'I got 68 points.', 'I felt terrible, because I studied for the test every night last week.', 'Some of my classmates were happy with their scores, and they talked about them loudly.', 'I put my test in my bag quickly so nobody could see it.', 'My best friend, Amy, sat next to me and quietly gave me a piece of candy.', 'She did not ask about my score, and I was glad about that.'],
      ['On the way home, I did not want to talk to anyone.', 'It was raining, and the sky looked as gray as my mood.', 'I was afraid to show the test to Mom.', 'But when I got home, she saw my face and asked what was wrong.', 'I gave her the test and waited.'],
      ['Mom did not get angry.', 'She looked at the test with me, question by question.', 'We found that most of my mistakes were not on hard problems.', 'I wrote down the wrong numbers or forgot to finish the last step.', 'In one question, I even forgot to read the last line.', 'Mom said, "You understand the math."', '"You just need to slow down and check your work."'],
      ['Then Mom told me a story.', 'When she was in junior high, she was also not good at tests.', 'She always wanted to finish first, so she made many careless mistakes.', 'Her teacher told her to read every question two times before she started.', 'Mom said that simple idea changed everything for her.'],
      ['Then we made a plan.', 'From now on, I will save five minutes at the end of every test to check my answers.', 'I also want to ask Mr. Kao about the questions I still do not understand.', 'I also want to stop studying so late, because I was very sleepy during the test.', 'Mom gave me a new notebook for my mistakes.', 'I am going to write each wrong question in it and try it again a week later.'],
      ['After dinner, I did the first page of my mistake notebook.', 'This time, I did not make any careless mistakes.', 'I am still not happy about my score, but I feel much better now.', 'The next test is in five weeks, and I am ready to try again.']
    ],
    qs: [
      { id: 'q1', k: 'detail', q: 'What score did the writer get on the math test?', opts: ['68', '58', '86', '78'], a: 0,
        why: '日記一開始就寫：我考了 68 分。', ev: ['I got 68 points.'] },
      { id: 'q2', k: 'detail', q: 'What will the writer do at the end of every test from now on?', opts: ['Check the answers for five minutes', 'Ask Mom to check the test', 'Leave the classroom early', 'Start the last question again'], a: 0,
        why: '作者和媽媽訂的計畫：以後每次考試最後留五分鐘檢查答案。', ev: ['save five minutes at the end of every test'] },
      { id: 'q3', k: 'infer', q: 'Why was the writer afraid to show the test to Mom?', opts: ['The writer thought Mom would get angry.', 'Mom was busy at work.', 'The test was lost on the way home.', 'Mr. Kao told the writer not to show it.'], a: 0,
        why: '作者考不好、心情很差，怕給媽媽看；後面特別寫「媽媽沒有生氣」→ 作者原本以為媽媽會生氣。', ev: ['I was afraid to show the test to Mom.', 'Mom did not get angry.'] },
      { id: 'q4', k: 'infer', q: 'How does the writer feel at the end of the diary?', opts: ['Ready to do better next time', 'Angry at Mr. Kao', 'Happy with the score', 'Too tired to study again'], a: 0,
        why: '作者說雖然對分數還不滿意，但心情好多了，也準備好下次再試 → 想下次考更好。', ev: ['I am ready to try again'] }
    ] },

  { id: 'j059', lv: 4, genre: 'letter', topic: 'club', title: 'Too Shy to Give a Speech', zh: '太害羞不敢上台',
    body: [
      { h: 'Dear Ms. Lin,' },
      ['I am in the seventh grade, and I need your help.', 'My English teacher chose me for the school English speech contest next month.', 'I am good at writing, and my speech is almost ready.', "It is about my grandfather's small fruit farm and the hard work of farmers.", 'But when I practiced in front of my class last week, my face turned red and I forgot half of my words.', 'Some classmates laughed.', 'My parents say I am a good speaker at home, but at school I feel very different.', 'Since then, my stomach hurts every time I think about the contest.', 'Now I want to tell my teacher that I do not want to join the contest.', 'What should I do?'],
      { h: 'Shy Sam' },
      { h: 'Dear Sam,' },
      ['Thank you for your letter.', 'Many people feel nervous when they speak in front of others, even adults.', 'Your teacher chose you because she believes in you, so please do not give up yet.', 'Your speech sounds very interesting, and I am sure many people want to hear about your grandfather.'],
      ['When I was in junior high, I had the same problem.', 'In my first speech, my voice was shaking, and I could not look at anyone.', 'After many tries, it became easier, and now I speak in front of people every week.', 'So I know you can do it, too.'],
      ['Here are three things you can try.', 'First, practice your speech in front of a mirror every day.', 'Second, ask your family to sit and listen to you.', 'Third, record yourself on your phone and listen to it.', 'Each time, it gets a little easier.'],
      ['On the day of the contest, breathe slowly before you start.', 'Learn your first two sentences very well, because a good start makes the rest easier.', 'If you forget a word, do not stop.', 'Just smile, wait a second, and go on to the next part.', 'Remember, the people in the room want you to do well.', 'After the contest, do something fun with your family, and do not worry about winning.', 'The most important thing is that you try.', 'Please write to me again after the contest and tell me how it went.', 'Good luck!'],
      { h: 'Ms. Lin' }
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'Why did Sam write to Ms. Lin?', opts: ['He feels too nervous to give a speech.', 'He wants to win a writing contest.', 'He does not like his English teacher.', 'His classmates do not talk to him.'], a: 0,
        why: '山姆說他在全班面前練習時臉紅、忘詞，現在想放棄比賽，來信問該怎麼辦，所以是太緊張不敢上台。', ev: ['my face turned red and I forgot half of my words'] },
      { id: 'q2', k: 'detail', q: 'When is the speech contest?', opts: ['Next month', 'Next week', 'Last week', 'Tomorrow'], a: 0,
        why: '山姆說老師選他參加下個月的英語演講比賽；上星期是他在班上練習的時間。', ev: ['school English speech contest next month'] },
      { id: 'q3', k: 'detail', q: "Which is one of Ms. Lin's ideas?", opts: ['Practice in front of a mirror', 'Write a shorter speech', 'Ask a classmate to give the speech', 'Stop using the phone'], a: 0,
        why: '林老師給的第一個方法就是每天對著鏡子練習演講。', ev: ['practice your speech in front of a mirror every day'] },
      { id: 'q4', k: 'infer', q: 'Why does Ms. Lin probably say "the people in the room want you to do well"?', opts: ['To help Sam feel less afraid', 'To tell Sam he will win the contest', 'To ask Sam to bring his family', 'To tell Sam the room is very big'], a: 0,
        why: '山姆怕被笑，林老師提醒他台下的人都希望他表現好 → 是要讓他沒那麼害怕。', ev: ['the people in the room want you to do well'] },
      { id: 'q5', k: 'ref', q: 'What does "she" mean in "she believes in you"?', opts: ["Sam's English teacher", 'Ms. Lin', "Sam's mother", 'A classmate'], a: 0,
        why: '這句前面說「你的老師選你」，所以 she 指的是山姆的英文老師。', ev: ['she believes in you'] }
    ] },

  { id: 'j060', lv: 4, genre: 'story', topic: 'taiwan', title: 'Around the Lake by Bike', zh: '騎腳踏車環湖',
    body: [
      ['Last winter vacation, my family took a two-day trip to Sun Moon Lake in Nantou.', 'On the first day, we took a boat across the lake and walked along the water.', 'On the second morning, Dad had a big idea.', '"Let\'s ride bikes around the lake!" he said.', 'Ivy and I looked at each other, because the lake looked very big.'],
      ["We rented four bikes near our hotel and started at nine o'clock.", 'The first part was easy and beautiful.', 'The road was flat, the air was cool, and the lake looked like a mirror.', 'We rode past small boats, tall trees, and a quiet temple by the water.', 'Mom stopped many times to take photos, and Ivy sang songs on her bike.'],
      ['But after an hour, the road went up a long hill.', 'My legs hurt, and I was breathing hard.', 'My little sister, Ivy, was already far ahead of me.', 'Mom was behind me, but she was walking her bike up the hill and laughing.', '"I can\'t do this," I said, and I got off my bike.', 'I wanted to call a taxi and go back to the hotel.'],
      ['Dad stopped next to me.', '"You don\'t have to be fast," he said.', '"Just keep going, one push at a time."', 'He gave me some water and a tea egg, and we rested for ten minutes.', 'While we sat there, he told me about his first long bike ride when he was in high school.', 'He fell off his bike twice, but he still finished.'],
      ['Then I got back on my bike and rode slowly up the hill.', 'I did not look at the top.', 'I only looked at the road in front of my wheel.', 'At the top, I saw the whole lake under the blue sky.', 'It was the most beautiful view of the trip.', 'Ivy was waiting there, and she gave me a big high five.'],
      ['The rest of the ride was much easier.', 'There were more hills, but none of them were as long as the first one.', 'We ate lunch at a small shop and shared a big plate of fried rice.'],
      ['We finished the ride in the late afternoon.', 'In all, we rode about thirty kilometers.', 'We gave back the bikes at the shop near the hotel, and Ivy fell asleep in the car right away.', 'I was tired, but I was proud of myself.', "Now, when something feels too hard, I remember Dad's words."]
    ],
    qs: [
      { id: 'q1', k: 'main', q: 'What is the story mainly about?', opts: ['The writer almost gave up but finished the ride.', 'A family hotel near the lake', 'How to make tea eggs', 'A bike race between two sisters'], a: 0,
        why: '作者騎到上坡時想放棄，爸爸鼓勵他慢慢騎，最後騎完全程還覺得很驕傲，這就是整個故事。', ev: ['We finished the ride in the late afternoon.'] },
      { id: 'q2', k: 'detail', q: 'What did Dad give the writer on the hill?', opts: ['Water and a tea egg', 'A new bike', 'A map of the lake', 'Some money'], a: 0,
        why: '第四段說爸爸給作者一些水和一顆茶葉蛋，還休息了十分鐘。', ev: ['He gave me some water and a tea egg'] },
      { id: 'q3', k: 'infer', q: 'What does Dad mean by "one push at a time"?', opts: ['Go slowly, but do not stop trying.', 'Push the bike up the hill.', 'Ride faster than Ivy.', 'Take a bus to the top.'], a: 0,
        why: '爸爸前一句說「不用騎很快」，再說一次踩一下就好 → 意思是慢慢來、但不要放棄。', ev: ['Just keep going, one push at a time.'] },
      { id: 'q4', k: 'vocab', q: 'What does "flat" mean in paragraph 2?', opts: ['平坦的', '狹窄的', '彎曲的', '陡峭的'], a: 0,
        why: '一開始的路很輕鬆，後來才「往上爬一段長坡」→ 前面沒有上下坡的路，是「平坦的」。', ev: ['The road was flat'] }
    ] }
]);
