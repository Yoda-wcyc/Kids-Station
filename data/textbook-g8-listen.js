/* 國二英文聽力 textbook-g8-listen.js — 作者：E8-L 包；日期：2026-12-03；單元：en-g8a-u1～u6、en-g8b-u1～u6（12 單元）。
   規格：_deploy/kids-member/docs/G8_ENGLISH_SPEC.md §7（每單元 pic 6、talk 10 小題；talk 5～8 句、每句 ≤ 16 字、可單一聲音；skill：order／predict／detail／gist）、§13 內容鐵則。
   格式照 data/textbook-g7-listen.js（G7 FORMAT §2-4）；每單元至少 1 題事件排序，選項寫成 A → B → C。
   全部原創；人名、地名只用 gept/vocab/names.js；文法照 G8 進度（u3 前無過去進行式、u6 前無未來式、八下 u1 前無比較級、u2 前無最高級、八下 u4 前無 should／must／if、八下 u6 前無附加問句與 I think…）。
   題號 n 上線後不改（tb:<單元>:pic:<n>、tb:<單元>:talk:<n>q<k>）。 */
(function () {
  'use strict';
  const G7 = window.G7;
  // 正解位置輪替（只搬順序、不改內容）：作者把正解寫在第 0 個，這裡依 n 移到 0／1／2。
  const rot = (arr, k) => { k %= arr.length; return { list: arr.map((_, i) => arr[(i - k + arr.length) % arr.length]), a: k }; };
  const P = (n, spk, say, pics) => { const r = rot(pics, n); return { n, spk, say, pics: r.list, a: r.a }; };
  const Q = (k, q, opts, why, skill) => { const r = rot(opts, k); return { q, opts: r.list, a: r.a, why, skill }; };
  const T = (n, lines, qs) => ({ n, lines, qs: qs.map((x, i) => Q(n + i, x[0], x[1], x[2], x[3])) });

  // ===================== 八上 =====================
  G7.listen('en-g8a-u1', {
    pic: [
      P(1, 'M', 'Look! It is snowing on the mountain now.', [{ e: '🏔️🌨️' }, { e: '🏔️☀️' }, { e: '🏖️🌧️' }]),
      P(2, 'F', 'My brother lent me his umbrella this morning.', [{ e: '👦☂️' }, { e: '👦🧢' }, { e: '👦🚲' }]),
      P(3, 'M', 'It was hot and sunny at the beach yesterday.', [{ e: '🏖️☀️' }, { e: '🏖️🌧️' }, { e: '🏙️❄️' }]),
      P(4, 'F', 'Grandma cooked noodles for us last night.', [{ e: '👵🍜' }, { e: '👵🎂' }, { e: '👴🍕' }]),
      P(5, 'M', 'The wind was strong, and the trees moved a lot.', [{ e: '🌬️🌳' }, { e: '☀️🌳' }, { e: '❄️🌲' }]),
      P(6, 'F', 'Please give this letter to Mr. Wang.', [{ e: '✉️👨' }, { e: '📦👨' }, { e: '✉️👵' }])
    ],
    talk: [
      T(1, [['F', 'Good evening. Here is the weather for this weekend.'], ['F', 'On Saturday, it is sunny and warm in Taichung.'], ['F', 'In Taipei, it rains in the morning, but it stops at noon.'],
        ['F', 'On Sunday, it is cloudy and cool in the north.'], ['F', 'In Kenting, there is a lot of wind near the sea.'], ['F', 'Take a jacket with you on Sunday.']], [
        ['What is the weather like in Taichung on Saturday?', ['Sunny and warm.', 'Rainy and cool.', 'Cloudy and windy.'], '報告說 On Saturday, it is sunny and warm in Taichung.（台中星期六晴天又暖和）', 'detail'],
        ['What do people need on Sunday?', ['A jacket.', 'An umbrella.', 'A cap.'], '星期日北部多雲又涼，最後一句說 Take a jacket with you on Sunday.', 'detail']]),
      T(2, [['M', 'How was your trip to Hualien, Amy?'], ['F', 'It was great. On the first day, it rained all day.'], ['F', 'So we stayed in the hotel and played cards.'],
        ['F', 'Then the sun came out on the second day.'], ['F', 'We rode bikes by the sea and took pictures.'], ['M', 'Sounds fun!']], [
        ["What is the right order of Amy's trip?", ['play cards in the hotel → the sun comes out → ride bikes by the sea', 'ride bikes by the sea → play cards in the hotel → the sun comes out', 'the sun comes out → ride bikes by the sea → play cards in the hotel'],
          '第一天下雨，在飯店玩牌；第二天（Then）出太陽；接著去海邊騎腳踏車。', 'order'],
        ['What was the weather like on the first day?', ['It rained all day.', 'It was sunny and hot.', 'It snowed a lot.'], 'Amy 說 On the first day, it rained all day.（第一天下了一整天雨）', 'detail']]),
      T(3, [['M', 'Hi, Lily. This is Uncle Ben.'], ['M', 'I sent you a package yesterday.'], ['M', 'There is a warm sweater in it for you.'], ['M', 'It is very cold in Taipei this week.'],
        ['M', 'The gloves in the package are not yours.'], ['M', "They are your brother's. Please give them to him."]], [
        ['What did Uncle Ben send Lily?', ['A package with a sweater and gloves.', 'A raincoat and a cap.', 'A postcard and a book.'], '他寄了一個包裹，裡面有給 Lily 的毛衣，還有給哥哥的手套。', 'gist'],
        ['Whose gloves are they?', ["Her brother's.", "Lily's.", "Uncle Ben's."], "留言說 They are your brother's.（手套是她哥哥的）", 'detail']]),
      T(4, [['F', 'Nick, is this blue cap yours?'], ['M', "No, it isn't. Mine is black."], ['F', 'Then whose cap is it?'], ['M', "Maybe it is Tony's. He wore a blue cap yesterday."],
        ['F', 'OK. I can give it to him in class.']], [
        ["What color is Nick's cap?", ['Black.', 'Blue.', 'White.'], 'Nick 說 Mine is black.（我的是黑色的）；藍色那頂不是他的。', 'detail'],
        ['What can the girl do with the cap?', ['Give it to Tony.', 'Wear it to school.', 'Put it in the box.'], '她說上課時可以拿給他（Tony）。', 'gist']]),
      T(5, [['M', 'Mom, can I go to the park with Eric now?'], ['F', 'Look at the sky. It is very dark.'], ['F', 'And the wind is strong.'], ['M', 'Oh, you are right. I see dark clouds, too.'],
        ['F', 'Call Eric and stay home today.']], [
        ['What does the boy do next?', ['He calls Eric and stays home.', 'He goes to the park.', 'He plays in the rain.'], '媽媽要他打給 Eric、今天待在家，他也說媽媽說得對 → 接下來會打電話、留在家。', 'predict'],
        ['How is the weather now?', ['Dark and windy.', 'Sunny and hot.', 'Snowy and cold.'], '媽媽說天空很暗（very dark），風也很強（the wind is strong）。', 'detail']])
    ]
  });

  G7.listen('en-g8a-u2', {
    pic: [
      P(1, 'F', 'After school, I joined the music club.', [{ e: '🎸🎵' }, { e: '⚽🏃' }, { e: '🎨🖌️' }]),
      P(2, 'M', 'Before dinner, I did my homework.', [{ e: '📝🏠' }, { e: '🍽️📺' }, { e: '🛏️💤' }]),
      P(3, 'F', "Whose violin is this? It is Amy's.", [{ e: '🎻👧' }, { e: '🎸👧' }, { e: '🎻👦' }]),
      P(4, 'M', 'When the bell rang, the students ran out of the classroom.', [{ e: '🔔🏃' }, { e: '🔔😴' }, { e: '📚✏️' }]),
      P(5, 'F', 'May I speak to Ben, please?', [{ e: '📞🙋' }, { e: '📧💻' }, { e: '✉️📮' }]),
      P(6, 'M', 'We saw a basketball game on Club Day.', [{ e: '🏀👀' }, { e: '⚽👀' }, { e: '🏓👀' }])
    ],
    talk: [
      T(1, [['F', 'Hello. May I speak to Peter, please?'], ['M', 'This is Peter speaking. Who is this?'], ['F', 'This is Jenny. Did you join a club on Club Day?'], ['M', 'Yes. I joined the science club after lunch.']], [
        ['Which club did Peter join?', ['The science club.', 'The music club.', 'The art club.'], 'Peter 說 I joined the science club after lunch.（自然科學社）', 'detail'],
        ['Who made the phone call?', ['Jenny.', 'Peter.', "Peter's mom."], 'Jenny 打電話說 May I speak to Peter?，接電話的是 Peter。', 'gist']]),
      T(2, [['M', 'Our school had Club Day last Friday.'], ['M', 'Before it started, we put posters on the walls.'], ['M', 'At ten, the school band played some songs.'],
        ['M', 'Many students came to our table after that.'], ['M', 'After it ended, we cleaned the tables together.'], ['M', 'Twenty new members joined our club.']], [
        ['What is the right order?', ['put posters on the walls → the band plays songs → clean the tables', 'the band plays songs → put posters on the walls → clean the tables', 'clean the tables → put posters on the walls → the band plays songs'],
          '活動開始前（Before）貼海報，十點樂隊表演，活動結束後（After）一起清桌子。', 'order'],
        ['How many new members joined the club?', ['Twenty.', 'Twelve.', 'Thirty.'], '最後一句 Twenty new members joined our club.（20 位新社員）', 'detail']]),
      T(3, [['F', 'Hello, everyone. This is Ms. Chen from the school office.'], ['F', 'We found some things in the gym after Club Day.'], ['F', 'There is a green jacket and a black umbrella.'],
        ['F', 'There is also a pencil box with a cat on it.'], ['F', 'Whose things are these? Please come to the office after school.']], [
        ['Where can students get their things?', ['At the school office.', 'In the gym.', 'In the classroom.'], '最後說 Please come to the office after school.（放學後到辦公室）', 'detail'],
        ['What did Ms. Chen NOT find?', ['A red cap.', 'A green jacket.', 'A black umbrella.'], '她找到綠外套、黑雨傘、有貓圖案的鉛筆盒，沒有提到紅帽子。', 'detail']]),
      T(4, [['M', 'Hi, Linda. This is Mark.'], ['M', "I called you after dinner, but you didn't answer."], ['M', 'Your notebook was on my desk. I took it home by mistake.'],
        ['M', 'I am sorry about that.'], ['M', 'I can bring it to school on Monday.']], [
        ['Why did Mark call Linda?', ['He took her notebook home.', 'He lost his notebook.', 'He joined a new club.'], 'Mark 不小心把 Linda 的筆記本帶回家，所以打電話留言。', 'gist'],
        ['When can Linda get her notebook back?', ['On Monday.', 'After dinner.', 'On Friday.'], 'Mark 說 I can bring it to school on Monday.', 'detail']]),
      T(5, [['M', 'What did you do last Saturday, Sue?'], ['F', 'In the morning, I went to the library.'], ['F', 'After I got home, I helped Mom in the kitchen.'],
        ['M', 'Did you see the movie with Kate?'], ['F', 'Yes. We saw it after dinner.']], [
        ['What did Sue do last Saturday?', ['go to the library → help Mom in the kitchen → see a movie with Kate', 'help Mom in the kitchen → go to the library → see a movie with Kate', 'see a movie with Kate → go to the library → help Mom in the kitchen'],
          '早上去圖書館，回家後（After I got home）幫媽媽，晚餐後（after dinner）跟 Kate 看電影。', 'order'],
        ['Where did Sue go in the morning?', ['To the library.', 'To the movies.', 'To the kitchen.'], 'Sue 說 In the morning, I went to the library.', 'detail']])
    ]
  });

  G7.listen('en-g8a-u3', {
    pic: [
      P(1, 'M', 'I was taking a shower at nine last night.', [{ e: '🚿🧑' }, { e: '📺🧑' }, { e: '🛏️🧑' }]),
      P(2, 'F', 'My sister was reading a comic book on the sofa.', [{ e: '👧📖🛋️' }, { e: '👧🎮🛋️' }, { e: '👧📖🛏️' }]),
      P(3, 'M', 'When the lights went out, we were watching TV.', [{ e: '🌑📺' }, { e: '🌑📖' }, { e: '☀️📺' }]),
      P(4, 'F', 'The dog was sleeping under the table.', [{ e: '🐕💤' }, { e: '🐕🏃' }, { e: '🐈💤' }]),
      P(5, 'M', 'It was raining hard when I left school.', [{ e: '🌧️🏫🚶' }, { e: '☀️🏫🚶' }, { e: '❄️🏠' }]),
      P(6, 'F', 'They were playing basketball while I was jogging.', [{ e: '🏀🏃' }, { e: '⚽🏃' }, { e: '🏀🏊' }])
    ],
    talk: [
      T(1, [['F', 'What were you doing at nine last night, Tim?'], ['M', 'I was doing my homework in my room.'], ['M', 'Then the lights went out.'], ['F', 'Really? What did you do?'],
        ['M', 'My dad brought a candle to my room.'], ['M', 'The lights came back at ten.']], [
        ['What was Tim doing when the lights went out?', ['Doing his homework.', 'Taking a shower.', 'Watching TV.'], 'Tim 說 I was doing my homework in my room.，接著燈就熄了。', 'detail'],
        ['When did the lights come back?', ['At ten.', 'At nine.', 'At eight.'], '最後一句 The lights came back at ten.', 'detail']]),
      T(2, [['F', 'Last night, I had a strange dream.'], ['F', 'I was walking in a big garden.'], ['F', 'Then a white rabbit ran to me.'],
        ['F', 'While we were walking by the river, a big fish jumped out.'], ['F', "When I woke up, it was seven o'clock."], ['F', 'I was late for school!']], [
        ['What is the right order of the dream?', ['walk in a garden → see a white rabbit → a fish jumps out', 'see a white rabbit → walk in a garden → a fish jumps out', 'a fish jumps out → walk in a garden → see a white rabbit'],
          '先在花園走，接著（Then）白兔跑來，一起在河邊走的時候（While）大魚跳出來。', 'order'],
        ['What happened while she was walking by the river?', ['A big fish jumped out.', 'It snowed.', 'She lost her bag.'], '聽到 While we were walking by the river, a big fish jumped out.', 'detail']]),
      T(3, [['M', 'Here is the school news.'], ['M', 'Yesterday at noon, a small bird flew into the library.'], ['M', 'Some students were reading, and two boys were sleeping.'],
        ['M', 'When the bird flew over the desks, everyone looked up.'], ['M', 'Mr. Lin opened the window, and the bird flew out.'], ['M', 'Then the students went back to their books.']], [
        ['What is the news about?', ['A bird in the library.', 'A new library.', 'A lost dog.'], '整段在說一隻小鳥飛進圖書館、最後飛出去。', 'gist'],
        ['What were some students doing?', ['Reading.', 'Eating lunch.', 'Playing cards.'], '聽到 Some students were reading, and two boys were sleeping.', 'detail']]),
      T(4, [['M', 'Did you call me last night, Mia?'], ['F', "Yes, I called you at eight. Why didn't you answer?"], ['M', 'Sorry. I was taking a bath then.'],
        ['M', 'After that, I was helping my brother with his math.'], ['F', 'I see. Can we talk about the science test now?']], [
        ['What was the boy doing at eight?', ['Taking a bath.', 'Doing math.', 'Calling Mia.'], 'Mia 八點打來，男生說 I was taking a bath then.', 'detail'],
        ["What is Mia's question about?", ['The science test.', 'The math homework.', 'His brother.'], '最後 Mia 問能不能聊自然考試（the science test）。', 'gist']]),
      T(5, [['F', 'Look at the floor. Who did this?'], ['M', 'Sorry, Mom. I was carrying the milk to the table.'], ['M', 'While I was walking, the cat ran in front of me.'],
        ['F', 'Are you OK?'], ['M', 'Yes. But the milk is all over the floor.']], [
        ['What happened to the milk?', ['It fell on the floor.', 'The cat drank it.', 'Mom put it in the fridge.'], '男生端牛奶時貓跑到前面，牛奶灑滿地（all over the floor）。', 'detail'],
        ['What does the boy do next?', ['He cleans the floor.', 'He goes to bed.', 'He buys a cat.'], '牛奶灑滿地、他也道歉了，接下來最可能是把地板清乾淨。', 'predict']])
    ]
  });

  G7.listen('en-g8a-u4', {
    pic: [
      P(1, 'F', 'I want to be a nurse.', [{ e: '👩‍⚕️' }, { e: '👩‍🍳' }, { e: '👩‍🏫' }]),
      P(2, 'M', 'My brother enjoys cooking for the family.', [{ e: '👦🍳' }, { e: '👦🎮' }, { e: '👦📚' }]),
      P(3, 'F', 'Drawing pictures is my favorite hobby.', [{ e: '🎨🖌️' }, { e: '🎤🎵' }, { e: '⚽🏃' }]),
      P(4, 'M', 'It is fun to take care of animals.', [{ e: '🧑🐶🐱' }, { e: '🧑🌳🌸' }, { e: '🧑🚗🔧' }]),
      P(5, 'F', 'He is good at fixing bikes.', [{ e: '🔧🚲' }, { e: '🔧🚗' }, { e: '🎸🎵' }]),
      P(6, 'M', 'She decided to join the soccer team.', [{ e: '⚽👧' }, { e: '🏀👧' }, { e: '🏊👧' }])
    ],
    talk: [
      T(1, [['F', 'What do you want to be in the future, Andy?'], ['M', 'I want to be a doctor for animals.'], ['F', 'Why?'], ['M', 'I love animals, and I enjoy helping them.'],
        ['F', 'Is it easy to be an animal doctor?'], ['M', 'No. It is hard, but I can study hard.']], [
        ['What job does Andy want?', ['A doctor for animals.', 'A teacher.', 'A cook.'], 'Andy 說 I want to be a doctor for animals.（動物醫生）', 'gist'],
        ['What does Andy enjoy?', ['Helping animals.', 'Studying math.', 'Cooking.'], 'Andy 說 I enjoy helping them.（them＝animals）', 'detail']]),
      T(2, [['M', 'Do you like helping people?'], ['M', 'Our library needs some students this summer.'], ['M', 'First, you can put books back in the right places.'],
        ['M', 'Then you can read stories to young children.'], ['M', 'At the end of the day, you can clean the tables.'], ['M', 'Teaching kids is fun and useful.'],
        ['M', 'Please write your name on the list at the front desk.']], [
        ['What do the students do first, next, and last?', ['put books back → read stories to children → clean the tables', 'read stories to children → put books back → clean the tables', 'clean the tables → read stories to children → put books back'],
          '先（First）把書放回原位，接著（Then）讀故事給小朋友聽，一天結束時（At the end of the day）擦桌子。', 'order'],
        ['Who can students read stories to?', ['Young children.', 'Their parents.', 'Old people.'], '聽到 read stories to young children.', 'detail']]),
      T(3, [['F', 'What are you good at, Ray?'], ['M', 'I am good at taking pictures.'], ['F', "That's great. Our school paper needs someone for pictures."],
        ['F', 'Are you interested in joining us?'], ['M', 'Sure. Taking pictures is my favorite thing.']], [
        ['What is Ray good at?', ['Taking pictures.', 'Writing stories.', 'Drawing.'], 'Ray 說 I am good at taking pictures.', 'detail'],
        ['What does Ray say yes to?', ['Working for the school paper.', 'Buying a new camera.', 'Joining the music club.'], '女生問他要不要加入校刊（joining us），他說 Sure。', 'gist']]),
      T(4, [['F', 'Good morning, students.'], ['F', 'Next Friday is Job Day at our school.'], ['F', 'A cook, a nurse, and a police officer come to our school.'],
        ['F', 'They talk about their jobs in the gym.'], ['F', 'It is a good chance to ask questions.'], ['F', 'Please bring a notebook and a pen.']], [
        ['Where do the visitors talk about their jobs?', ['In the gym.', 'In the library.', 'In the classroom.'], '聽到 They talk about their jobs in the gym.', 'detail'],
        ['What do students need?', ['A notebook and a pen.', 'A camera.', 'Some money.'], '最後一句 Please bring a notebook and a pen.', 'detail']]),
      T(5, [['M', 'Mom, I finished cleaning my room.'], ['F', 'Good job. Can you help me in the garden now?'], ['M', 'Sure. I like working outside.'],
        ['F', 'Thanks. Please bring my gloves and some water.']], [
        ['What does the boy do next?', ['He helps Mom in the garden.', 'He cleans his room.', 'He goes swimming.'], '他已經打掃完房間，又答應去花園幫忙 → 接下來去花園幫媽媽。', 'predict'],
        ['What does Mom need?', ['Her gloves and some water.', 'Some flowers.', 'Her phone.'], '媽媽說 Please bring my gloves and some water.', 'detail']])
    ]
  });

  G7.listen('en-g8a-u5', {
    pic: [
      P(1, 'F', 'Go straight and turn left at the second corner.', [{ e: '⬆️⬅️' }, { e: '⬆️➡️' }, { e: '⬅️⬆️' }]),
      P(2, 'M', 'I go to school by bus every day.', [{ e: '🚌🏫' }, { e: '🚲🏫' }, { e: '🚶🏫' }]),
      P(3, 'F', 'My dad rides his scooter to work.', [{ e: '🛵👨' }, { e: '🚗👨' }, { e: '🚲👨' }]),
      P(4, 'M', 'The bookstore is next to the hospital.', [{ e: '📚🏥' }, { e: '📚🏫' }, { e: '☕🏥' }]),
      P(5, 'F', 'We took a taxi to the train station.', [{ e: '🚕🚉' }, { e: '🚌🚉' }, { e: '🚕✈️' }]),
      P(6, 'M', 'Turn right, and the park is in front of you.', [{ e: '➡️🌳' }, { e: '⬅️🌳' }, { e: '⬆️🏫' }])
    ],
    talk: [
      T(1, [['F', 'Excuse me. How can I get to the train station?'], ['M', 'Go straight on this street.'], ['M', 'Turn right at the first corner.'],
        ['M', 'Walk one block, and the station is on your left.'], ['F', 'Thank you very much.']], [
        ['How does the woman get to the station?', ['go straight → turn right → walk one block', 'turn right → go straight → walk one block', 'walk one block → turn left → go straight'],
          '先直走（Go straight），在第一個轉角右轉（Turn right），再走一個街區。', 'order'],
        ['Where is the station?', ['On her left.', 'On her right.', 'Across from the park.'], '最後說 the station is on your left.（在左手邊）', 'detail']]),
      T(2, [['M', 'We asked thirty students in our class a question.'], ['M', 'How do you come to school?'], ['M', 'Twelve students come by bus.'],
        ['M', 'Eight students ride bikes.'], ['M', 'Six students walk to school.'], ['M', 'Their parents drive the other four students.']], [
        ['How do twelve students come to school?', ['By bus.', 'By bike.', 'On foot.'], '聽到 Twelve students come by bus.（12 人搭公車）', 'detail'],
        ['What is the report about?', ['Ways to come to school.', 'A new bus.', 'A bike race.'], '全班 30 人回答「怎麼來上學」：公車、腳踏車、走路、爸媽開車。', 'gist']]),
      T(3, [['F', 'Good afternoon, everyone.'], ['F', 'The train to Kaohsiung is now here.'], ['F', 'Please take your bags with you.'],
        ['F', 'The MRT station is next to the east gate.'], ['F', 'Buses and taxis are across from the north gate.'], ['F', 'Thank you, and have a nice trip.']], [
        ['Where can people find taxis?', ['Across from the north gate.', 'Next to the east gate.', 'On the train.'], '聽到 Buses and taxis are across from the north gate.', 'detail'],
        ['Where can you hear this?', ['At a train station.', 'At a school.', 'At a hospital.'], '說火車到了、要帶好行李，是火車站的廣播。', 'gist']]),
      T(4, [['M', 'How did you get to Tamsui last Sunday?'], ['F', 'We took the MRT. It was easy.'], ['M', 'Did you walk around the old street?'],
        ['F', 'Yes. Then we rode bikes along the river.'], ['M', 'How did you come home?'], ['F', 'We came back by bus.']], [
        ['What did the girl do?', ['take the MRT → ride bikes → take a bus home', 'take a bus → ride bikes → take the MRT home', 'ride bikes → take the MRT → take a bus home'],
          '搭捷運去淡水，逛老街後（Then）沿河騎腳踏車，最後搭公車回家。', 'order'],
        ['How did she get to Tamsui?', ['By MRT.', 'By bus.', 'By bike.'], '她說 We took the MRT.', 'detail']]),
      T(5, [['F', "Excuse me. I can't find the museum. Where is it?"], ['M', 'You are on the wrong street.'], ['M', 'Go back to the corner and turn left.'],
        ['M', 'The museum is between the bank and the park.'], ['F', 'Thanks!']], [
        ['Where is the museum?', ['Between the bank and the park.', 'Next to the hospital.', 'On this street.'], '聽到 The museum is between the bank and the park.', 'detail'],
        ['What does the woman do next?', ['She goes back to the corner.', 'She takes a taxi home.', 'She waits for a bus.'], '男生要她回到轉角再左轉，她道謝 → 接下來走回轉角。', 'predict']])
    ]
  });

  G7.listen('en-g8a-u6', {
    pic: [
      P(1, 'M', 'I am going to buy a pair of shoes tomorrow.', [{ e: '👟🛍️' }, { e: '🧢🛍️' }, { e: '👕🛍️' }]),
      P(2, 'F', 'This hat costs two hundred dollars.', [{ e: '👒', t: '$200' }, { e: '👒', t: '$20' }, { e: '🧢', t: '$200' }]),
      P(3, 'M', 'It takes me ten minutes to walk to the market.', [{ e: '🚶🏪', t: '10' }, { e: '🚌🏪', t: '10' }, { e: '🚶🏪', t: '30' }]),
      P(4, 'F', 'We will have a picnic in the park next Sunday.', [{ e: '🧺🌳' }, { e: '🎬🍿' }, { e: '🏊🌊' }]),
      P(5, 'M', 'She spent her money on books.', [{ e: '💰📚' }, { e: '💰👗' }, { e: '💰🍰' }]),
      P(6, 'F', 'It will be rainy and cold this weekend.', [{ e: '🌧️🥶' }, { e: '☀️😎' }, { e: '❄️⛄' }])
    ],
    talk: [
      T(1, [['M', 'What are you going to do this weekend, Grace?'], ['F', 'I am going to the weekend market with my mom.'], ['F', 'We will sell some old toys and books there.'],
        ['M', 'Sounds fun. How much will you sell them for?'], ['F', 'Each book costs twenty dollars.']], [
        ['What will Grace sell at the market?', ['Old toys and books.', 'Fruit and vegetables.', 'New clothes.'], 'Grace 說 We will sell some old toys and books there.', 'detail'],
        ['How much is one book?', ['Twenty dollars.', 'Twelve dollars.', 'Two hundred dollars.'], '聽到 Each book costs twenty dollars.（一本 20 元）', 'detail']]),
      T(2, [['F', 'Welcome to the Sunday Market!'], ['F', 'The market opens at nine and closes at four.'], ['F', 'At ten, there will be a music show near the gate.'],
        ['F', 'At noon, you can buy hot food in the food area.'], ['F', "At three, the kids' games will start."], ['F', 'Please take your trash home with you.']], [
        ['What is the right order of the events?', ["music show → hot food → kids' games", "hot food → music show → kids' games", "kids' games → music show → hot food"],
          '十點音樂表演、中午熱食、三點兒童遊戲。', 'order'],
        ['When does the market close?', ['At four.', 'At nine.', 'At ten.'], '聽到 The market opens at nine and closes at four.', 'detail']]),
      T(3, [['F', 'Nice shoes! How much did they cost?'], ['M', 'They cost one thousand dollars.'], ['F', 'Wow. How did you pay for them?'],
        ['M', 'I saved my money for three months.'], ['M', 'I spent the money on these shoes.']], [
        ['How much were the shoes?', ['One thousand dollars.', 'One hundred dollars.', 'Three thousand dollars.'], '男生說 They cost one thousand dollars.', 'detail'],
        ['How did the boy get the money?', ['He saved it for three months.', 'His mom gave it to him.', 'He sold his old shoes.'], '聽到 I saved my money for three months.（存了三個月）', 'gist']]),
      T(4, [['M', 'Hi, Jane. This is Leo.'], ['M', 'I am going to the market tomorrow morning.'], ['M', 'Will you come with me?'],
        ['M', 'It takes about twenty minutes by bus.'], ['M', 'Call me back tonight, OK?']], [
        ['When is Leo going to the market?', ['Tomorrow morning.', 'Tonight.', 'This afternoon.'], '留言說 I am going to the market tomorrow morning.', 'detail'],
        ['What will Jane probably do tonight?', ['Call Leo back.', 'Go to the market.', 'Take a bus.'], 'Leo 請她今晚回電（Call me back tonight），所以她今晚很可能會回電。', 'predict']]),
      T(5, [['F', 'Dad, are we going to the beach this Saturday?'], ['M', 'Well, it will be rainy on Saturday.'], ['M', 'But it will be sunny on Sunday.'],
        ['F', "Then let's go on Sunday."], ['M', 'OK. We are going to leave at eight.']], [
        ['When will they go to the beach?', ['On Sunday.', 'On Saturday.', 'Next week.'], '星期六會下雨、星期日晴天，女兒說星期日去，爸爸說好。', 'predict'],
        ['What time are they going to leave?', ['At eight.', 'At nine.', 'At seven.'], '爸爸說 We are going to leave at eight.', 'detail']])
    ]
  });

  // ===================== 八下 =====================
  G7.listen('en-g8b-u1', {
    pic: [
      P(1, 'F', 'This soup smells good.', [{ e: '🍲😋' }, { e: '🍲🤢' }, { e: '🍰😋' }]),
      P(2, 'M', 'The cake tastes very sweet.', [{ e: '🍰😋' }, { e: '🍋😖' }, { e: '🌶️🥵' }]),
      P(3, 'F', 'You look tired today.', [{ e: '😴' }, { e: '😃' }, { e: '😡' }]),
      P(4, 'M', 'The baby looks like her mother.', [{ e: '👶👩' }, { e: '👶👨' }, { e: '🐶👩' }]),
      P(5, 'F', 'This music sounds beautiful.', [{ e: '🎻🎶' }, { e: '📢😖' }, { e: '🚗💨' }]),
      P(6, 'M', 'Hot dogs are cheaper than hamburgers here.', [{ e: '🌭🍔', t: '40 / 60' }, { e: '🌭🍔', t: '60 / 40' }, { e: '🍕🍔', t: '40 / 60' }])
    ],
    talk: [
      T(1, [['M', 'What do you want for dinner, Ivy?'], ['F', 'The beef noodles here smell great.'], ['M', 'But they are more expensive than the fried rice.'],
        ['F', "That's OK. Beef noodles are my favorite."], ['M', 'Then I will have the fried rice.']], [
        ['Which is cheaper?', ['The fried rice.', 'The beef noodles.', 'They cost the same.'], '男生說牛肉麵比炒飯貴（more expensive than the fried rice）→ 炒飯比較便宜。', 'detail'],
        ['What does Ivy want?', ['Beef noodles.', 'Fried rice.', 'Hot dogs.'], 'Ivy 說牛肉麵很香，而且是她的最愛。', 'gist']]),
      T(2, [['F', 'Last week, I tried two new shops near my school.'], ['F', 'First, I went to Lucky Noodle.'], ["F", "Its soup was hot, but it was not as good as my mom's soup."],
        ['F', 'Then I went to Happy Pizza.'], ['F', 'Its pizza was cheaper and tasted better.'], ['F', 'Next time, I will go to Happy Pizza again.']], [
        ['Which shop does the speaker like better?', ['Happy Pizza.', 'Lucky Noodle.', "Her mom's shop."], '披薩比較便宜也比較好吃，她下次還要再去 Happy Pizza。', 'gist'],
        ['How was the soup at Lucky Noodle?', ["Not as good as her mom's.", "Better than her mom's.", 'Too cold.'], "聽到 it was not as good as my mom's soup.（沒有媽媽煮的好喝）", 'detail']]),
      T(3, [['F', 'Did you make this cake, Sam?'], ['M', 'Yes. First, I put eggs and sugar in a bowl.'], ['M', 'Then I put in the milk.'],
        ['M', 'After that, I baked it for half an hour.'], ['F', 'It smells sweeter than the last one.']], [
        ['How did Sam make the cake?', ['put eggs and sugar in a bowl → put in the milk → bake it', 'put in the milk → put eggs and sugar in a bowl → bake it', 'bake it → put in the milk → put eggs and sugar in a bowl'],
          '先（First）放蛋和糖，接著（Then）加牛奶，然後（After that）烤半小時。', 'order'],
        ['What does the girl say about the cake?', ['It smells sweeter.', 'It looks smaller.', 'It tastes bad.'], '她說 It smells sweeter than the last one.', 'detail']]),
      T(4, [['M', 'Here is the weather for tomorrow.'], ['M', 'Taipei will be cooler than today.'], ['M', 'It will be as warm as today in Kaohsiung.'],
        ['M', 'In Hualien, the wind will be stronger in the afternoon.'], ['M', 'Wear a jacket in the north.']], [
        ['How will Taipei be tomorrow?', ['Cooler than today.', 'Warmer than today.', 'As warm as today.'], '聽到 Taipei will be cooler than today.（比今天涼）', 'detail'],
        ['Where will the wind be stronger?', ['In Hualien.', 'In Taipei.', 'In Kaohsiung.'], '聽到 In Hualien, the wind will be stronger in the afternoon.', 'detail']]),
      T(5, [['F', 'Dad, this milk smells strange.'], ['M', "Oh, it smells bad. Don't drink it."], ['F', 'But I am thirsty.'], ['M', 'Here is some orange juice. It is fresher.']], [
        ['What will the girl drink?', ['Orange juice.', 'The milk.', 'Water.'], '牛奶壞了不能喝，爸爸拿柳橙汁給她 → 她會喝柳橙汁。', 'predict'],
        ['What is wrong with the milk?', ['It smells bad.', 'It is too hot.', 'It looks green.'], '爸爸說 it smells bad.（聞起來壞掉了）', 'detail']])
    ]
  });

  G7.listen('en-g8b-u2', {
    pic: [
      P(1, 'M', 'The tree in our park is thirty meters tall.', [{ e: '🌳', t: '30 m' }, { e: '🌳', t: '13 m' }, { e: '🏠', t: '30 m' }]),
      P(2, 'F', 'The baby elephant is about one hundred kilograms.', [{ e: '🐘', t: '100 kg' }, { e: '🐘', t: '1,000 kg' }, { e: '🦒', t: '100 kg' }]),
      P(3, 'M', 'Ben is the fastest runner in our class.', [{ e: '🏃🥇' }, { e: '🏊🥇' }, { e: '🚲🥇' }]),
      P(4, 'F', 'She made herself a sandwich.', [{ e: '🥪👧' }, { e: '🍜👧' }, { e: '🥪👦' }]),
      P(5, 'M', 'The elephant is the biggest animal in the zoo.', [{ e: '🐘' }, { e: '🦁' }, { e: '🐒' }]),
      P(6, 'F', 'We enjoyed ourselves at the zoo last Sunday.', [{ e: '🦁🦒😄' }, { e: '🏖️😄' }, { e: '🏫😐' }])
    ],
    talk: [
      T(1, [['F', 'Welcome to our city zoo.'], ['F', 'Here are our three elephants.'], ['F', 'This one is the tallest of the three.'], ['F', 'She is about three meters tall.'],
        ['F', 'The young one is the shortest, but he eats the most.'], ['F', 'Please do not give food to the animals.']], [
        ['How tall is the tallest elephant?', ['About three meters.', 'About five meters.', 'About thirteen meters.'], '聽到 She is about three meters tall.（約 3 公尺）', 'detail'],
        ['What does the young elephant do?', ['It eats the most.', 'It runs the fastest.', 'It sleeps the most.'], '聽到 The young one is the shortest, but he eats the most.', 'detail']]),
      T(2, [['F', 'Did you cut your finger? Do not worry.'], ['F', 'First, wash it with clean water.'], ['F', 'Then dry it with a clean towel.'],
        ['F', 'After that, ask a nurse or a parent for help.'], ['F', 'You can do the first two steps by yourself.']], [
        ['What is the right order?', ['wash it → dry it → ask a nurse for help', 'dry it → wash it → ask a nurse for help', 'ask a nurse for help → dry it → wash it'],
          '先（First）用清水洗，接著（Then）用乾淨毛巾擦乾，然後（After that）找護理師或家長幫忙。', 'order'],
        ['What is this talk about?', ['Taking care of a small cut.', 'Cooking a meal.', 'Washing towels.'], '整段在說手指割傷時要怎麼處理。', 'gist']]),
      T(3, [['M', 'Who made this kite, Sally?'], ['F', 'I made it myself.'], ['M', 'Wow, it is the most beautiful kite here.'], ['F', 'Thanks. It is also the biggest one.'],
        ['M', 'Can it fly high?'], ['F', "Yes. Let's go to the park and see."]], [
        ['Who made the kite?', ['Sally.', "Sally's father.", 'The boy.'], 'Sally 說 I made it myself.（她自己做的）', 'detail'],
        ['What will they do next?', ['Fly the kite in the park.', 'Buy a new kite.', 'Make another kite.'], "Sally 說 Let's go to the park and see. → 去公園放風箏。", 'predict']]),
      T(4, [['F', 'Our class checked our height and weight last week.'], ['F', 'Tony is the tallest. He is one hundred and seventy centimeters tall.'],
        ['F', 'Cindy is the shortest in our class.'], ['F', 'Max is the heaviest student. He is sixty kilograms.'], ['F', 'I am in the middle.']], [
        ['Who is the tallest?', ['Tony.', 'Cindy.', 'Max.'], '聽到 Tony is the tallest.（Tony 最高，170 公分）', 'detail'],
        ['How heavy is Max?', ['Sixty kilograms.', 'Seventy kilograms.', 'Sixteen kilograms.'], '聽到 He is sixty kilograms.（60 公斤）', 'detail']]),
      T(5, [['F', 'How was the class trip to the mountain, Jason?'], ['M', 'It was great. We enjoyed ourselves a lot.'], ['M', 'We climbed the highest hill near the lake.'],
        ['F', 'Did you bring your lunch?'], ['M', 'No. We cooked lunch by ourselves.']], [
        ['How did Jason feel about the trip?', ['He had a great time.', 'He was bored.', 'He was sick.'], 'Jason 說 It was great. We enjoyed ourselves a lot.（玩得很開心）', 'gist'],
        ['How did they get lunch?', ['They cooked it by themselves.', 'They bought it.', 'Their teacher made it.'], '聽到 We cooked lunch by ourselves.（自己煮）', 'detail']])
    ]
  });

  G7.listen('en-g8b-u3', {
    pic: [
      P(1, 'F', 'Please speak quietly in the library.', [{ e: '📚🤫' }, { e: '📚📢' }, { e: '🏀📢' }]),
      P(2, 'M', 'My dad let me ride his bike.', [{ e: '👦🚲' }, { e: '👦🚗' }, { e: '👨🚲' }]),
      P(3, 'F', 'The farmer works hard every day.', [{ e: '🧑‍🌾🌾' }, { e: '🧑‍🍳🍳' }, { e: '🧑‍🏫📚' }]),
      P(4, 'M', 'The turtle walks slowly, but the rabbit runs fast.', [{ e: '🐢🐇' }, { e: '🐟🐦' }, { e: '🐕🐈' }]),
      P(5, 'F', 'Mom made me clean my room.', [{ e: '🧹🧒' }, { e: '📺🧒' }, { e: '🎮🧒' }]),
      P(6, 'M', 'Sue sings more beautifully than her sister.', [{ e: '🎤👧' }, { e: '🎸👧' }, { e: '🎨👧' }])
    ],
    talk: [
      T(1, [['M', 'Welcome to my farm, Kelly.'], ['M', 'Today I will let you feed the chickens.'], ['F', 'Great! What do I do first?'], ['M', 'Open the gate slowly and quietly.'],
        ['M', 'Then give them the food carefully.'], ['F', 'And after that?'], ['M', 'Close the gate well.']], [
        ['What does Kelly do?', ['open the gate → feed the chickens → close the gate', 'feed the chickens → open the gate → close the gate', 'close the gate → feed the chickens → open the gate'],
          '先慢慢開門，接著（Then）餵雞，最後（after that）把門關好。', 'order'],
        ['How does she open the gate?', ['Slowly and quietly.', 'Quickly and loudly.', 'Fast with her dad.'], '農夫說 Open the gate slowly and quietly.', 'detail']]),
      T(2, [['F', 'Do you like working outside?'], ['F', 'Our fruit farm needs some workers this summer.'], ['F', 'You work five hours a day, from eight to one.'],
        ['F', 'We pay you two hundred dollars an hour.'], ['F', 'You need to pick fruit carefully.'], ['F', 'Please call Mrs. Lee at the farm.']], [
        ['How long do the workers work each day?', ['Five hours.', 'Eight hours.', 'Two hours.'], '聽到 You work five hours a day, from eight to one.', 'detail'],
        ['What is this about?', ['A summer job on a farm.', 'A new fruit shop.', 'A school trip.'], '果園暑假要找工作人員，說明工時、時薪、聯絡人。', 'gist']]),
      T(3, [['F', 'Who runs faster, you or Kevin?'], ['M', 'Kevin runs faster than I do.'], ['M', 'But I swim faster than he does.'],
        ['F', 'Who swims the best in your class?'], ['M', 'Tina does. She swims really well.']], [
        ['Who runs faster?', ['Kevin.', 'The boy.', 'Tina.'], '男生說 Kevin runs faster than I do.', 'detail'],
        ['Who swims the best in the class?', ['Tina.', 'Kevin.', 'The boy.'], '聽到 Tina does. She swims really well.', 'detail']]),
      T(4, [['F', 'Ted, your room is so dirty.'], ['F', 'Put your books away now.'], ['M', 'Mom, can you let me finish this game first?'],
        ['F', 'No. Clean your room first.'], ['F', 'After that, I will let you play for thirty minutes.']], [
        ['What does Mom make Ted do?', ['Clean his room.', 'Do his homework.', 'Wash the dishes.'], '媽媽說 Clean your room first.（先打掃房間）', 'gist'],
        ['How long can Ted play later?', ['Thirty minutes.', 'Thirteen minutes.', 'One hour.'], '聽到 I will let you play for thirty minutes.', 'detail']]),
      T(5, [['M', 'A young cat and an old dog lived on a farm.'], ['M', 'The cat always ran fast, but he never finished his work.'], ['M', 'The dog walked slowly, but he did his work carefully.'],
        ['M', 'One day, the farmer had them carry eggs to the house.'], ['M', 'The cat broke many eggs on the way.'], ['M', "The dog didn't break any."]], [
        ['Why did the dog do better?', ['He worked carefully.', 'He ran faster.', 'He was younger.'], '狗走得慢但做事小心（carefully），一顆蛋都沒打破。', 'gist'],
        ['What did the farmer have them do?', ['Carry eggs to the house.', 'Clean the farm.', 'Feed the chickens.'], '聽到 the farmer had them carry eggs to the house.', 'detail']])
    ]
  });

  G7.listen('en-g8b-u4', {
    pic: [
      P(1, 'M', 'I heard the wind blowing all night.', [{ e: '🌬️🌳🌙' }, { e: '☀️🌳' }, { e: '❄️⛄' }]),
      P(2, 'F', 'You must stay inside during a typhoon.', [{ e: '🏠🌀' }, { e: '🏖️🌀' }, { e: '🏠☀️' }]),
      P(3, 'M', 'If it rains, we will stay home.', [{ e: '🌧️🏠' }, { e: '☀️🏖️' }, { e: '🌧️🏖️' }]),
      P(4, 'F', 'We should buy water and some food.', [{ e: '🛒💧🍞' }, { e: '🛒🧸' }, { e: '🛒👟' }]),
      P(5, 'M', 'I saw my dad close the windows.', [{ e: '👨🪟' }, { e: '👨🚗' }, { e: '👩🪟' }]),
      P(6, 'F', "You mustn't go to the beach on typhoon days.", [{ e: '🚫🏖️🌀' }, { e: '✅🏖️☀️' }, { e: '🚫🏫' }])
    ],
    talk: [
      T(1, [['F', 'Here is a typhoon report.'], ['F', 'A typhoon will come to Taiwan tomorrow night.'], ['F', 'There will be strong wind and heavy rain in the east.'],
        ['F', 'Schools in Hualien and Taitung will close on Thursday.'], ['F', 'You should stay home and keep away from the sea.'], ['F', 'If you need help, call one one nine.']], [
        ['Where will the rain be heavy?', ['In the east.', 'In the north.', 'In the west.'], '聽到 strong wind and heavy rain in the east.（東部）', 'detail'],
        ['What does the report tell people?', ['Stay home and stay safe.', 'Go to the beach.', 'Go to school on Thursday.'], '報告要大家待在家、遠離海邊，有需要打 119。', 'gist']]),
      T(2, [['F', 'Dad, the typhoon is coming tonight.'], ['M', 'Yes. First, we must bring the plants inside.'], ['M', 'Then we should check the windows.'],
        ['F', 'What about food?'], ['M', 'After that, we will buy water and bread at the store.']], [
        ['What is the right order?', ['bring the plants inside → check the windows → buy water and bread', 'check the windows → buy water and bread → bring the plants inside', 'buy water and bread → bring the plants inside → check the windows'],
          '先（First）把盆栽搬進來，接著（Then）檢查窗戶，然後（After that）去買水和麵包。', 'order'],
        ['What will they buy?', ['Water and bread.', 'Milk and eggs.', 'Rice and fruit.'], '爸爸說 we will buy water and bread at the store.', 'detail']]),
      T(3, [['M', 'Did you hear that loud sound last night?'], ['F', 'Yes. I heard something fall in the yard.'], ['M', 'Me too. This morning I saw Dad pick up a broken pot.'],
        ['F', 'Is everyone OK?'], ['M', 'Yes, we are fine.']], [
        ['What did the boy see this morning?', ['His dad picking up a broken pot.', 'A big tree in the house.', 'Water in the kitchen.'], '男生說 This morning I saw Dad pick up a broken pot.', 'detail'],
        ['Is the family OK?', ['Yes, they are fine.', 'No, Dad is sick.', 'No, the girl is sick.'], '最後說 Yes, we are fine.（大家都沒事）', 'gist']]),
      T(4, [['M', 'Good morning, students.'], ['M', 'A typhoon is coming this weekend.'], ['M', 'If there is no school, we will call your parents.'],
        ['M', 'You must not go to the river or the beach.'], ['M', 'Stay inside and help your family.'], ['M', 'You should keep your phone with you.']], [
        ['Where must students not go?', ['To the river or the beach.', 'To their homes.', 'To the store.'], '聽到 You must not go to the river or the beach.', 'detail'],
        ['What will the school do if there is no school?', ['Call the parents.', 'Send a teacher.', 'Open the gym.'], '聽到 If there is no school, we will call your parents.', 'detail']]),
      T(5, [['F', 'Dad, can we go to the zoo on Sunday?'], ['M', 'If the typhoon goes away, we can go.'], ["F", "And if it doesn't?"],
        ['M', 'Then we will stay home and play cards.'], ['F', "OK. Let's watch the weather report tonight."]], [
        ['What will they do if the typhoon stays?', ['Stay home and play cards.', 'Go to the zoo.', 'Go to the beach.'], '爸爸說颱風沒走就 stay home and play cards.', 'predict'],
        ['Where does the girl want to go?', ['To the zoo.', 'To the park.', 'To the museum.'], '女兒問 can we go to the zoo on Sunday?', 'detail']])
    ]
  });

  G7.listen('en-g8b-u5', {
    pic: [
      P(1, 'F', 'Most of my classmates eat breakfast at home.', [{ e: '🍳🏠' }, { e: '🍔🏪' }, { e: '🍜🏫' }]),
      P(2, 'M', 'I have a bad cold and a fever.', [{ e: '🤧🤒' }, { e: '🤕' }, { e: '😄💪' }]),
      P(3, 'F', 'Both of my brothers like basketball.', [{ e: '👦👦🏀' }, { e: '👦👦⚽' }, { e: '👧👧🏀' }]),
      P(4, 'M', 'Though it was raining, we played outside.', [{ e: '🌧️⚽' }, { e: '☀️⚽' }, { e: '🌧️📺' }]),
      P(5, 'F', 'Each of the students has a new book.', [{ e: '👧📘👦📘' }, { e: '👧👦📘' }, { e: '👧👦✏️' }]),
      P(6, 'M', 'The doctor told me to drink more water.', [{ e: '👨‍⚕️💧' }, { e: '👨‍⚕️🍰' }, { e: '👨‍🍳💧' }])
    ],
    talk: [
      T(1, [['F', "What's wrong, Nick?"], ['M', 'I have a headache and a sore throat.'], ['F', 'Do you have a fever?'], ['M', 'Yes, a little.'],
        ['F', 'You have a cold. Drink a lot of water and get some rest.']], [
        ['What is wrong with Nick?', ['He has a cold.', 'He hurt his arm.', 'He is hungry.'], '醫生說 You have a cold.（他感冒了）', 'gist'],
        ['What does the doctor tell Nick to do?', ['Drink water and rest.', 'Go to school.', 'Eat ice cream.'], '醫生說 Drink a lot of water and get some rest.', 'detail']]),
      T(2, [['M', 'We asked thirty students about breakfast.'], ['M', 'Most of them eat breakfast every day.'], ['M', 'Twenty of them eat at home.'],
        ['M', 'Some of them buy breakfast at a store.'], ['M', 'Only two of them never eat breakfast.'], ['M', 'Breakfast is important, so eat something every morning.']], [
        ['How many students eat breakfast at home?', ['Twenty.', 'Thirty.', 'Two.'], '聽到 Twenty of them eat at home.', 'detail'],
        ['What is the report about?', ['Students and breakfast.', 'A new store.', 'A cooking class.'], '問了 30 位同學早餐吃不吃、在哪裡吃。', 'gist']]),
      T(3, [['F', 'How was the class picnic, Leo?'], ['M', 'It was fun, though it was a little cold.'], ['M', 'All of us brought some food.'],
        ['M', 'Both of our teachers played games with us.'], ['F', 'Sounds great!']], [
        ['How was the weather at the picnic?', ['A little cold.', 'Very hot.', 'Rainy.'], '聽到 It was fun, though it was a little cold.', 'detail'],
        ['Who played games with the students?', ['Both of their teachers.', 'Their parents.', 'Nobody.'], '聽到 Both of our teachers played games with us.', 'detail']]),
      T(4, [['F', 'Here are some tips for a cold.'], ['F', 'First, wash your hands often.'], ['F', 'Then drink warm water and eat fruit.'], ['F', 'At night, go to bed early.'],
        ['F', 'If you have a high fever, see a doctor.'], ['F', 'Most people get well in about a week.']], [
        ['What is the right order of the tips?', ['wash your hands → drink warm water → go to bed early', 'go to bed early → wash your hands → drink warm water', 'drink warm water → go to bed early → wash your hands'],
          '依序是 First（洗手）、Then（喝溫水吃水果）、At night（早點睡）。', 'order'],
        ['When should you see a doctor?', ['When you have a high fever.', 'When you are hungry.', 'When you are tired.'], '聽到 If you have a high fever, see a doctor.', 'detail']]),
      T(5, [['M', "Mom, I feel sick. I don't want breakfast."], ['F', "Let me see. You don't have a fever."], ['F', 'Though you are not hungry, eat a little bread.'],
        ['M', 'OK. Can I stay home today?'], ['F', "Let's go see the doctor first."]], [
        ['What will they do first?', ['See the doctor.', 'Go to school.', 'Cook breakfast.'], "媽媽說 Let's go see the doctor first. → 先去看醫生。", 'predict'],
        ['Does the boy have a fever?', ["No, he doesn't.", 'Yes, a high fever.', 'Yes, a little.'], "媽媽說 You don't have a fever.（沒有發燒）", 'detail']])
    ]
  });

  G7.listen('en-g8b-u6', {
    pic: [
      P(1, 'F', "It's a nice day, isn't it?", [{ e: '☀️😊' }, { e: '🌧️😞' }, { e: '❄️🥶' }]),
      P(2, 'M', 'I think our team can win the game.', [{ e: '⚽🏆' }, { e: '⚽😢' }, { e: '🏀🏆' }]),
      P(3, 'F', 'I hope my sister feels better soon.', [{ e: '🤒👧' }, { e: '🎂👧' }, { e: '🏃👧' }]),
      P(4, 'M', "Tom plays tennis well, doesn't he?", [{ e: '🎾👦' }, { e: '🏀👦' }, { e: '🎾👧' }]),
      P(5, 'F', 'I know that boys and girls can both play baseball.', [{ e: '⚾👦👧' }, { e: '⚾👦' }, { e: '🏀👧' }]),
      P(6, 'M', "There is a test today, isn't there?", [{ e: '📝' }, { e: '🎉' }, { e: '🏖️' }])
    ],
    talk: [
      T(1, [['M', "The soccer team picks new players today, doesn't it?"], ['F', 'Yes. I hope I can join the team.'], ['M', 'You run very fast. I think you can do it.'],
        ['F', 'Thanks, but I am a girl.'], ['M', "That doesn't matter. Girls can play soccer well, too."]], [
        ['What does the boy say about girls and soccer?', ['Girls can play soccer well.', "Girls can't play soccer.", 'Only boys can join.'], "男生說 That doesn't matter. Girls can play soccer well, too.", 'gist'],
        ['Why does the boy think the girl can join?', ['She runs very fast.', 'She is tall.', 'She is his sister.'], '男生說 You run very fast. I think you can do it.', 'detail']]),
      T(2, [['M', 'Hello, this is School Radio.'], ['M', 'Today we talk about cleaning jobs in class.'], ['M', 'Some people think boys should carry heavy things.'],
        ['M', "I don't think that is fair."], ['M', 'Boys and girls can both carry things and clean windows.'], ['M', "Let's share the work together."]], [
        ["What is the speaker's idea?", ['Boys and girls share the work.', 'Only boys carry things.', 'Only girls clean windows.'], "他說男生女生都能搬東西、擦窗戶，Let's share the work together.", 'gist'],
        ['What is the topic today?', ['Cleaning jobs in class.', 'A new soccer team.', 'A radio show.'], '聽到 Today we talk about cleaning jobs in class.', 'detail']]),
      T(3, [['F', "The class party is on Friday, isn't it?"], ['M', 'Yes. First, we will clean the classroom on Thursday.'], ['M', 'On Friday morning, we will put flowers on the desks.'],
        ['F', 'And the food?'], ['M', 'We will eat pizza after the games.']], [
        ['What is the right order?', ['clean the classroom → put flowers on the desks → eat pizza', 'put flowers on the desks → clean the classroom → eat pizza', 'eat pizza → clean the classroom → put flowers on the desks'],
          '星期四打掃教室，星期五早上放花，玩完遊戲後（after the games）吃披薩。', 'order'],
        ['When is the party?', ['On Friday.', 'On Thursday.', 'On Monday.'], "聽到 The class party is on Friday, isn't it? 男生回答 Yes。", 'detail']]),
      T(4, [['M', "You forgot your umbrella, didn't you?"], ['F', 'Yes, I did. And it is raining hard now.'], ['M', 'You can use mine. I have two.'], ['F', 'Really? You are so kind.']], [
        ['What will the girl do?', ["Use the boy's umbrella.", 'Wait in school all night.', 'Buy a new umbrella.'], '男生說 You can use mine.，她也道謝 → 她會用男生的傘。', 'predict'],
        ['How many umbrellas does the boy have?', ['Two.', 'One.', 'Three.'], '聽到 I have two.', 'detail']]),
      T(5, [['F', 'My dad cooks dinner for us every night.'], ['F', 'Some of my friends think that is strange.'], ['F', 'They think cooking is a job for moms.'],
        ['F', "I don't think that is true."], ['F', "Anyone can cook, and my dad's fried rice is the best!"]], [
        ["Who cooks dinner in the speaker's family?", ['Her dad.', 'Her mom.', 'Her grandma.'], '第一句 My dad cooks dinner for us every night.', 'detail'],
        ["What is the speaker's idea?", ['Anyone can cook.', 'Only moms can cook.', 'Cooking is boring.'], "她說 I don't think that is true. Anyone can cook.", 'gist']])
    ]
  });
})();
