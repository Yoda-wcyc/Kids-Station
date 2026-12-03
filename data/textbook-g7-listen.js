/* 國一英文聽力 textbook-g7-listen.js — 作者：EN-L 包；日期：2026-12-03；單元：en-g7a-u0～u7、en-g7b-u1～u7（15 單元）。
   規格：_deploy/kids-member/docs/G7_ENGLISH_SPEC.md §7（會考聽力：辨識句意 pic、言談理解 talk）、§10-2（每單元 pic 8／talk 12 小題，u0 為 6／6）、§12 內容鐵則。
   格式：data/TEXTBOOK_G7_FORMAT.md §2-4。pic：{n, say, spk, pics:[3 張，e 只放表情符號、t 圖上的字選填], a}；talk：{n, lines:[['M'|'F', 句子]]｜{spk, say}, qs:[{q, opts:[3], a, why}]}。
   全部原創；人名、地名只用 gept/vocab/names.js；說話者只有 M／F；文法只用到該單元以前教過的（七上無過去式、g7b-u6 前無過去式、全冊無未來式）。
   題號 n 上線後不改（tb:<單元>:pic:<n>、tb:<單元>:talk:<n>q<k>）。en-g7a-u1 的 pic 1、pic 3（第 3 張圖 t:'Ben'）、talk 1 也是 test/j1-english.test.js ⑤ 的檢查對象。 */
(function () {
  'use strict';
  // 正解位置輪替（只搬順序、不改內容；engine 出題時本來就會再洗牌）：作者把正解寫在第 0 個，這裡依 n 移到 0／1／2。
  const rot = (arr, a, k) => { k %= arr.length; return { list: arr.map((_, i) => arr[(i - k + arr.length) % arr.length]), a: (a + k) % arr.length }; };
  const P = (n, spk, say, pics, a) => { const r = a == null ? rot(pics, 0, n) : { list: pics, a }; return { n, spk, say, pics: r.list, a: r.a }; };
  const Q = (k, q, opts, why) => { const r = rot(opts, 0, k); return { q, opts: r.list, a: r.a, why }; };
  const T = (n, lines, qs) => ({ n, lines, qs: qs.map((x, i) => Q(n + i, x[0], x[1], x[2])) });
  const M = (n, spk, say, qs) => ({ n, spk, say, qs: qs.map((x, i) => Q(n + i, x[0], x[1], x[2])) });   // 獨白／廣播

  // ===================== 七上 =====================
  G7.listen('en-g7a-u0', {
    pic: [
      P(1, 'M', 'I am twelve years old.', [{ e: '👦🎂', t: '12' }, { e: '👴🎂', t: '70' }, { e: '👶🎂', t: '1' }]),
      P(2, 'F', 'My number is thirty.', [{ e: '👕', t: '30' }, { e: '🎽', t: '13' }, { e: '👚', t: '3' }]),
      P(3, 'F', 'She is my grandma.', [{ e: '👵' }, { e: '👴' }, { e: '👧' }]),
      P(4, 'M', 'I am fine, thank you.', [{ e: '🙂👍' }, { e: '🤒' }, { e: '😴' }]),
      P(5, 'F', 'Good night, Dad.', [{ e: '🌙🛏️' }, { e: '☀️🏫' }, { e: '🍱☀️' }]),
      P(6, 'M', 'My grandpa is eighty years old.', [{ e: '👴', t: '80' }, { e: '👴', t: '18' }, { e: '👦', t: '8' }])
    ],
    talk: [
      T(1, [['F', 'Hi, I am Lily. What is your name?'], ['M', 'My name is Kevin.'], ['F', 'How old are you, Kevin?'], ['M', 'I am thirteen.']], [
        ['How old is Kevin?', ['Thirteen.', 'Thirty.', 'Twelve.'], 'Kevin 說 I am thirteen.（13，不是 30）'],
        ["What is the girl's name?", ['Lily.', 'Kevin.', 'Amy.'], '聽到：Hi, I am Lily.']]),
      T(2, [['M', 'Good morning, Ms. Wang. How are you?'], ['F', 'I am fine, thank you. And you, Tom?'], ['M', 'I am OK.']], [
        ['How is Ms. Wang?', ['She is fine.', 'She is sad.', 'She is twelve.'], 'Ms. Wang 回答 I am fine, thank you.'],
        ['When is it?', ['In the morning.', 'In the afternoon.', 'At night.'], 'Tom 說 Good morning → 早上。']]),
      M(3, 'F', 'Hello, everyone. I am Jenny. I am twelve. My father is from Taipei. My mother is from Tainan.', [
        ['How old is Jenny?', ['Twelve.', 'Twenty.', 'Two.'], 'Jenny 說 I am twelve.'],
        ["Where is Jenny's mother from?", ['Tainan.', 'Taipei.', 'Taichung.'], '最後一句 My mother is from Tainan.（爸爸才是台北）']])
    ]
  });

  G7.listen('en-g7a-u1', {
    pic: [
      P(1, 'M', 'He is my brother.', [{ e: '👦👦' }, { e: '👧👧' }, { e: '🐶🐱' }], 0),
      P(2, 'F', 'My mother is a doctor.', [{ e: '👩‍⚕️🏥' }, { e: '👩‍🍳🍳' }, { e: '👨‍⚕️🏥' }]),
      P(3, 'M', 'Ben is a cook.', [{ e: '👨‍🍳🍳', t: 'Tom' }, { e: '👨‍⚕️🏥', t: 'Ben' }, { e: '👨‍🍳🍳', t: 'Ben' }], 2),
      P(4, 'F', 'She is a farmer.', [{ e: '👩‍🌾🐄' }, { e: '👩‍🍳🍳' }, { e: '👩‍🏫📚' }]),
      P(5, 'M', 'They are my grandpa and grandma.', [{ e: '👴👵' }, { e: '👦👧' }, { e: '👨👩' }]),
      P(6, 'F', 'Mr. Lin is a bus driver.', [{ e: '👨🚌' }, { e: '👨‍🍳🍳' }, { e: '👨‍🌾🐄' }]),
      P(7, 'M', 'We are classmates.', [{ e: '👦👧🎒🏫' }, { e: '👴👵🏠' }, { e: '👨‍⚕️👩‍⚕️🏥' }]),
      P(8, 'F', 'My aunt is a teacher.', [{ e: '👩‍🏫📚' }, { e: '👨‍🏫📚' }, { e: '👩‍⚕️🏥' }])
    ],
    talk: [
      { n: 1, lines: [['F', 'Who is that boy?'], ['M', 'He is my cousin, Ben. We are classmates.']],
        qs: [{ q: 'Who is Ben?', opts: ["The boy's brother.", "The boy's cousin.", "The girl's teacher."], a: 1, why: 'M 說 He is my cousin, Ben.' },
             { q: 'Ben and the boy are ___.', opts: ['classmates', 'teachers', 'brothers'], a: 0, why: 'M 說 We are classmates.' }] },
      T(2, [['M', 'Who is that woman?'], ['F', 'She is Ms. Chen. She is my English teacher.'], ['M', 'Is she nice?'], ['F', 'Yes, she is.']], [
        ['What is Ms. Chen?', ['An English teacher.', 'A doctor.', 'A student.'], '聽到：She is my English teacher.'],
        ['Is Ms. Chen nice?', ['Yes, she is.', "No, she isn't.", 'She is not a teacher.'], '問 Is she nice? 回答 Yes, she is.']]),
      T(3, [['F', 'Is your father a cook?'], ['M', "No, he isn't. He is a bus driver."], ['F', 'And your mother?'], ['M', 'She is a nurse.']], [
        ["What is the boy's father?", ['A bus driver.', 'A cook.', 'A nurse.'], "No, he isn't. He is a bus driver.（不是廚師）"],
        ["What is the boy's mother?", ['A nurse.', 'A cook.', 'A driver.'], '聽到：She is a nurse.']]),
      M(4, 'M', 'This is my family. My grandpa is seventy. He is a farmer. My parents are teachers. I am a student.', [
        ['What is his grandpa?', ['A farmer.', 'A teacher.', 'A student.'], '聽到：He is a farmer.'],
        ['How old is his grandpa?', ['Seventy.', 'Seventeen.', 'Seven.'], '聽到：My grandpa is seventy.（70）']]),
      T(5, [['F', 'Who is she, Andy?'], ['M', 'She is my sister, Ivy.'], ['F', 'Is she a student?'], ['M', "No, she isn't. She is a nurse."]], [
        ['Who is Ivy?', ["Andy's sister.", "Andy's mother.", "Andy's teacher."], '聽到：She is my sister, Ivy.'],
        ['What is Ivy?', ['A nurse.', 'A student.', 'A singer.'], "聽到：No, she isn't (a student). She is a nurse."]]),
      T(6, [['M', 'Are you a new student?'], ['F', 'Yes, I am. I am Sara.'], ['M', 'I am Leo. We are in the same class.']], [
        ['Who is new?', ['Sara.', 'Leo.', 'The teacher.'], 'Sara 回答 Yes, I am（新同學）.'],
        ['Sara and Leo are in the same ___.', ['class', 'family', 'house'], '聽到：We are in the same class.']])
    ]
  });

  G7.listen('en-g7a-u2', {
    pic: [
      P(1, 'M', 'These are cats.', [{ e: '🐈🐈' }, { e: '🐕🐕' }, { e: '🐈' }]),
      P(2, 'F', 'That is an egg.', [{ e: '🥚' }, { e: '🍎' }, { e: '🥚🥚🥚' }]),
      P(3, 'M', 'Those are my pencils.', [{ e: '✏️✏️✏️' }, { e: '🖊️🖊️🖊️' }, { e: '✏️' }]),
      P(4, 'F', 'It is an umbrella.', [{ e: '☂️' }, { e: '👜' }, { e: '🎒' }]),
      P(5, 'M', 'These are three rabbits.', [{ e: '🐇🐇🐇' }, { e: '🐇🐇' }, { e: '🐢🐢🐢' }]),
      P(6, 'F', 'This is a ruler.', [{ e: '📏' }, { e: '📎' }, { e: '✂️' }]),
      P(7, 'M', 'Those are my shoes.', [{ e: '👟👟' }, { e: '🧦🧦' }, { e: '👕' }]),
      P(8, 'F', 'These are oranges, not apples.', [{ e: '🍊🍊🍊' }, { e: '🍎🍎🍎' }, { e: '🍋' }])
    ],
    talk: [
      T(1, [['F', 'What is this, Ben?'], ['M', 'It is a pencil box.'], ['F', 'Is it new?'], ['M', 'Yes. It is a present from Aunt Mary.']], [
        ['What is it?', ['A pencil box.', 'A book.', 'A pen.'], '聽到：It is a pencil box.'],
        ['Who is the present from?', ["Ben's aunt.", "Ben's uncle.", "Ben's teacher."], '聽到：It is a present from Aunt Mary.（Mary 是 Ben 的阿姨）']]),
      T(2, [['M', 'What are those?'], ['F', 'They are birds.'], ['M', 'Are they ducks?'], ['F', "No, they aren't. They are chickens."]], [
        ['What are those?', ['Chickens.', 'Ducks.', 'Rabbits.'], "聽到：No, they aren't (ducks). They are chickens."],
        ['Are those ducks?', ["No, they aren't.", 'Yes, they are.', 'Yes, those are dogs.'], "女生回答 No, they aren't."]]),
      T(3, [['F', 'Are these your books, Tom?'], ['M', "No, they aren't. They are Amy's books."], ['F', 'What is that?'], ['M', 'That is my bag.']], [
        ['The books are ___.', ["Amy's", "Tom's", "the teacher's"], "聽到：They are Amy's books."],
        ["What is Tom's?", ['A bag.', 'A book.', 'A box.'], '聽到：That is my bag.']]),
      M(4, 'M', 'Hi, I am Peter. These are my pets. This is my dog. Those are my two fish. They are cute.', [
        ["What are Peter's pets?", ['A dog and two fish.', 'A cat and two birds.', 'Two dogs and a fish.'], '聽到：This is my dog. Those are my two fish.'],
        ["Peter's pets are ___.", ['cute', 'big', 'old'], '聽到：They are cute.']]),
      T(5, [['F', 'Is that an egg?'], ['M', "No, it isn't. It is a small white ball."], ['F', 'Oh, it is a baseball!']], [
        ['What is it?', ['A baseball.', 'An egg.', 'A basketball.'], "聽到：No, it isn't (an egg)… it is a baseball!"],
        ['What color is the ball?', ['White.', 'Black.', 'Red.'], '聽到：a small white ball']]),
      T(6, [['M', 'What are these, Mom?'], ['F', 'They are mangoes. They are from Tainan.'], ['M', 'Are they sweet?'], ['F', 'Yes, they are very sweet.']], [
        ['What are these?', ['Mangoes.', 'Bananas.', 'Oranges.'], '聽到：They are mangoes.'],
        ['Where are they from?', ['Tainan.', 'Taipei.', 'Taitung.'], '聽到：They are from Tainan.']])
    ]
  });

  G7.listen('en-g7a-u3', {
    pic: [
      P(1, 'M', 'My bag is on the bed.', [{ e: '🎒🛏️' }, { e: '🎒🛋️' }, { e: '🎒🚗' }]),
      P(2, 'F', 'The keys are in the bathroom.', [{ e: '🔑🛁' }, { e: '🔑🛏️' }, { e: '🔑🛋️📺' }]),
      P(3, 'M', 'Dad is in the garden.', [{ e: '👨🌷🌳' }, { e: '👨🛁' }, { e: '👨🚗' }]),
      P(4, 'F', 'The shoes are next to the door.', [{ e: '👟🚪' }, { e: '👟🛏️' }, { e: '👟🛁' }]),
      P(5, 'M', 'My phone is in my bag.', [{ e: '📱🎒' }, { e: '📱🛋️' }, { e: '📱🛏️' }]),
      P(6, 'F', 'Grandma is in the living room.', [{ e: '👵🛋️📺' }, { e: '👵🛏️' }, { e: '👵🛁' }]),
      P(7, 'M', 'The dog is behind the tree.', [{ e: '🐕🌳' }, { e: '🐕🚪' }, { e: '🐕🛋️' }]),
      P(8, 'F', 'The books are in the box.', [{ e: '📚📦' }, { e: '📚🛏️' }, { e: '📚🎒' }])
    ],
    talk: [
      T(1, [['M', 'Mom, where is my bag?'], ['F', 'Is it on your bed?'], ['M', "No, it isn't."], ['F', 'Oh, it is under the table.']], [
        ['Where is the bag?', ['Under the table.', 'On the bed.', 'In the car.'], '聽到：Oh, it is under the table.'],
        ['Is the bag on the bed?', ["No, it isn't.", 'Yes, it is.', 'Yes, they are.'], "男生說 No, it isn't."]]),
      T(2, [['F', 'Where are my glasses, Ben?'], ['M', 'Are they in your bag?'], ['F', "No, they aren't."], ['M', 'Oh, they are on your head, Mom!']], [
        ['Where are the glasses?', ["On Mom's head.", "In Mom's bag.", 'On the desk.'], '聽到：they are on your head, Mom!'],
        ['The glasses are ___.', ["Mom's", "Ben's", "Dad's"], 'Mom 問 Where are my glasses?']]),
      M(3, 'F', 'This is my room. My bed is next to the window. My desk is between the bed and the door. My books are on the desk.', [
        ['Where is the bed?', ['Next to the window.', 'Next to the door.', 'Under the desk.'], '聽到：My bed is next to the window.'],
        ['Where are the books?', ['On the desk.', 'On the bed.', 'Under the window.'], '聽到：My books are on the desk.']]),
      T(4, [['M', 'Where is Grandpa?'], ['F', 'He is in the garden.'], ['M', 'Is Grandma in the garden, too?'], ['F', "No, she isn't. She is in the kitchen."]], [
        ['Where is Grandpa?', ['In the garden.', 'In the kitchen.', 'In the bedroom.'], '聽到：He is in the garden.'],
        ['Where is Grandma?', ['In the kitchen.', 'In the garden.', 'In the living room.'], "聽到：No, she isn't. She is in the kitchen."]]),
      T(5, [['F', 'Where are the cats?'], ['M', 'The white cat is on the sofa. The black cat is behind the TV.'], ['F', 'Oh, I see.']], [
        ['Where is the white cat?', ['On the sofa.', 'Behind the TV.', 'Under the bed.'], '聽到：The white cat is on the sofa.'],
        ['Where is the black cat?', ['Behind the TV.', 'On the sofa.', 'In the box.'], '聽到：The black cat is behind the TV.']]),
      T(6, [['M', 'Excuse me. Where is the bathroom?'], ['F', 'It is next to the kitchen.'], ['M', 'Thank you.'], ['F', "You're welcome."]], [
        ['Where is the bathroom?', ['Next to the kitchen.', 'Next to the bedroom.', 'Behind the garden.'], '聽到：It is next to the kitchen.'],
        ['What room is it about?', ['The bathroom.', 'The kitchen.', 'The garden.'], '男生問 Where is the bathroom?']])
    ]
  });

  G7.listen('en-g7a-u4', {
    pic: [
      P(1, 'M', "Don't run in the classroom.", [{ e: '🚫🏃' }, { e: '🚫📱' }, { e: '🚫🍔' }]),
      P(2, 'F', 'Please be quiet in the library.', [{ e: '🤫📚' }, { e: '📢🏀' }, { e: '🍔🍟' }]),
      P(3, 'M', "Let's play basketball.", [{ e: '🏀' }, { e: '⚽' }, { e: '🏸' }]),
      P(4, 'F', "Don't eat in the library.", [{ e: '🚫🍔📚' }, { e: '🚫📱📚' }, { e: '🚫🏃📚' }]),
      P(5, 'M', "Let's go swimming.", [{ e: '🏊' }, { e: '🚴' }, { e: '🏃' }]),
      P(6, 'F', 'Wash your hands, please.', [{ e: '🧼🙌' }, { e: '😴🛏️' }, { e: '📖' }]),
      P(7, 'M', "Let's go to the zoo.", [{ e: '🦁🐘' }, { e: '🌊🏖️' }, { e: '🏫' }]),
      P(8, 'F', 'Close the door, please.', [{ e: '🚪' }, { e: '📖' }, { e: '💡' }])
    ],
    talk: [
      T(1, [['M', "Let's go to the park, Amy."], ['F', "OK. Let's take the dog with us."], ['M', "Good idea. Let's go."]], [
        ["What is the boy's idea?", ['Go to the park.', 'Go to the zoo.', 'Go home.'], "聽到：Let's go to the park, Amy."],
        ['Who is with them?', ['Their dog.', 'Their cat.', 'Their teacher.'], "Amy 說 Let's take the dog with us."]]),
      T(2, [['F', 'Class, please open your books to page ten.'], ['M', 'Ms. Lin, I am sorry. My book is at home.'], ['F', "It's OK. Share with Tim, please."]], [
        ['What page is it?', ['Page ten.', 'Page two.', 'Page twelve.'], '聽到：open your books to page ten'],
        ["Where is the boy's book?", ['At home.', 'On the desk.', 'In his bag.'], '聽到：My book is at home.']]),
      M(3, 'F', "Welcome to the library. Please be quiet here. Don't eat or drink in the library. Don't run, please.", [
        ['Where is this?', ['In a library.', 'In a zoo.', 'In a kitchen.'], '聽到：Welcome to the library.'],
        ['What is a rule here?', ['Be quiet.', 'Eat lunch.', 'Run fast.'], "Please be quiet here.（不准吃東西、不准跑）"]]),
      T(4, [['M', 'Mom, I am hungry.'], ['F', 'Wash your hands first, please.'], ['M', 'OK, Mom. Is lunch ready?'], ['F', "Yes, let's eat."]], [
        ['How is the boy?', ['Hungry.', 'Sad.', 'Busy.'], '聽到：Mom, I am hungry.'],
        ['What is first?', ['Wash his hands.', 'Eat lunch.', 'Watch TV.'], '聽到：Wash your hands first, please.']]),
      T(5, [['F', "Let's play badminton after school."], ['M', "Sorry, I am busy. Let's play on Saturday."], ['F', 'OK. See you on Saturday.']], [
        ['What game is it?', ['Badminton.', 'Basketball.', 'Baseball.'], "聽到：Let's play badminton."],
        ['When is the game?', ['On Saturday.', 'After school today.', 'On Sunday.'], "男生很忙，說 Let's play on Saturday."]]),
      T(6, [['M', 'Kelly, help me, please. This box is heavy.'], ['F', 'OK, let me help you.'], ['M', 'Thank you. Put it on the table, please.']], [
        ['What is heavy?', ['A box.', 'A table.', 'A bag.'], '聽到：This box is heavy.'],
        ['Where is the box at the end?', ['On the table.', 'Under the table.', 'In the car.'], '聽到：Put it on the table, please.']])
    ]
  });

  G7.listen('en-g7a-u5', {
    pic: [
      P(1, 'M', 'I can play the guitar.', [{ e: '🎸' }, { e: '🎹' }, { e: '🥁' }]),
      P(2, 'F', 'Lily can dance.', [{ e: '💃' }, { e: '🏊‍♀️' }, { e: '🚴‍♀️' }]),
      P(3, 'M', 'Can I watch TV?', [{ e: '📺' }, { e: '💻' }, { e: '📱' }]),
      P(4, 'F', 'My brother can play the piano.', [{ e: '👦🎹' }, { e: '👧🎹' }, { e: '👦🎸' }]),
      P(5, 'M', 'Can I have an apple?', [{ e: '🍎' }, { e: '🍌' }, { e: '🍇' }]),
      P(6, 'F', 'We can play soccer here.', [{ e: '⚽' }, { e: '🏀' }, { e: '⚾' }]),
      P(7, 'M', 'My dad can cook noodles.', [{ e: '👨🍜' }, { e: '👩🍜' }, { e: '👨🍕' }]),
      P(8, 'F', 'Can I go to the restroom?', [{ e: '🚻' }, { e: '🏫' }, { e: '🏪' }])
    ],
    talk: [
      T(1, [['F', 'Can you play the piano, Eric?'], ['M', "No, I can't. But I can play the violin."], ['F', "Wow! That's cool."]], [
        ['What can Eric play?', ['The violin.', 'The piano.', 'The guitar.'], '聽到：But I can play the violin.'],
        ['Can Eric play the piano?', ["No, he can't.", 'Yes, he can.', 'Yes, very well.'], "Eric 說 No, I can't."]]),
      T(2, [['M', 'Mom, can I watch TV now?'], ['F', "No, you can't. Finish your homework first."], ['M', 'OK, can I watch TV after that?'], ['F', 'Yes, you can.']], [
        ['Can the boy watch TV now?', ["No, he can't.", 'Yes, he can.', 'Yes, after dinner.'], "Mom 說 No, you can't."],
        ['What is first for the boy?', ['His homework.', 'TV.', 'Dinner.'], '聽到：Finish your homework first.']]),
      M(3, 'M', "Hi, I am Jack. I can run fast. I can play basketball, too. But I can't swim.", [
        ["What can't Jack do?", ['Swim.', 'Run fast.', 'Play basketball.'], "聽到：But I can't swim."],
        ['What sport can Jack play?', ['Basketball.', 'Baseball.', 'Tennis.'], '聽到：I can play basketball, too.']]),
      T(4, [['F', 'Excuse me. Can I sit here?'], ['M', 'Sorry, this seat is for my friend.'], ['F', 'Oh, OK.'], ['M', 'You can sit there.']], [
        ['Can the girl sit here?', ["No, she can't.", 'Yes, she can.', 'Yes, with her friend.'], '聽到：Sorry, this seat is for my friend.'],
        ['Who is the seat for?', ["The boy's friend.", "The girl's friend.", 'The teacher.'], 'this seat is for my friend（男生的朋友）']]),
      T(5, [['M', 'Can your sister ride a bike?'], ['F', 'Yes, she can. She can ride very fast.'], ['M', 'Can she swim?'], ['F', "No, she can't."]], [
        ['What can the sister do?', ['Ride a bike.', 'Swim.', 'Play the piano.'], '聽到：Yes, she can (ride a bike).'],
        ['Can the sister swim?', ["No, she can't.", 'Yes, she can.', 'Yes, very fast.'], "聽到：No, she can't."]]),
      T(6, [['F', 'Can I borrow your pen, Sam?'], ['M', 'Sure, here you are.'], ['F', 'Thanks. Can I use your ruler, too?'], ['M', "Sorry, I can't find it."]], [
        ['What can the girl borrow?', ['A pen.', 'A ruler.', 'A book.'], 'Sam 借她筆：Sure, here you are.'],
        ["Where is Sam's ruler?", ["He can't find it.", 'On the desk.', 'In his bag.'], "聽到：Sorry, I can't find it."]])
    ]
  });

  G7.listen('en-g7a-u6', {
    pic: [
      P(1, 'M', 'The boy is reading a book.', [{ e: '👦📖' }, { e: '👦⚽' }, { e: '👦📺' }]),
      P(2, 'F', 'It is seven thirty.', [{ e: '🕢', t: '7:30' }, { e: '🕖', t: '7:13' }, { e: '🕥', t: '10:30' }]),
      P(3, 'M', 'My mother is cooking dinner.', [{ e: '👩🍳' }, { e: '👩🧹' }, { e: '👩📞' }]),
      P(4, 'F', 'They are playing tennis.', [{ e: '🎾' }, { e: '🏸' }, { e: '🏓' }]),
      P(5, 'M', 'The baby is sleeping.', [{ e: '👶💤' }, { e: '👶🍼' }, { e: '👶😭' }]),
      P(6, 'F', 'Today is Friday.', [{ e: '📅', t: 'Friday' }, { e: '🗓️', t: 'Sunday' }, { e: '📆', t: 'Monday' }]),
      P(7, 'M', 'Dad is washing the car.', [{ e: '👨🚗💦' }, { e: '👨🍽️' }, { e: '👨🐕' }]),
      P(8, 'F', 'We are singing in the music room.', [{ e: '🎤🎶' }, { e: '🎨🖌️' }, { e: '🏀👟' }])
    ],
    talk: [
      T(1, [['F', 'What are you doing, Tom?'], ['M', 'I am doing my math homework.'], ['F', 'Is it hard?'], ['M', "No, it isn't. It is easy."]], [
        ['What is Tom doing?', ['His math homework.', 'His English homework.', 'Dinner.'], '聽到：I am doing my math homework.'],
        ['How is the homework?', ['Easy.', 'Hard.', 'Long.'], "聽到：No, it isn't (hard). It is easy."]]),
      T(2, [['M', 'What time is it, Mom?'], ['F', 'It is eight fifteen.'], ['M', 'Oh no! I am late for school.']], [
        ['What time is it?', ['8:15', '8:50', '5:15'], '聽到：It is eight fifteen.'],
        ['What is the boy late for?', ['School.', 'Dinner.', 'Work.'], '聽到：I am late for school.']]),
      M(3, 'F', 'It is Sunday morning. My dad is washing the car. My mom is cooking. My brother and I are watching TV.', [
        ['What day is it?', ['Sunday.', 'Saturday.', 'Monday.'], '聽到：It is Sunday morning.'],
        ['What is the mom doing?', ['Cooking.', 'Washing the car.', 'Watching TV.'], 'My mom is cooking.（洗車的是爸爸）']]),
      T(4, [['F', 'Is Kevin sleeping?'], ['M', "No, he isn't. He is playing games on his computer."], ['F', 'Wow, it is eleven o\'clock now!']], [
        ['What is Kevin doing?', ['Playing computer games.', 'Sleeping.', 'Reading a book.'], '聽到：He is playing games on his computer.'],
        ['What time is it?', ["Eleven o'clock.", "Seven o'clock.", "Ten o'clock."], "聽到：it is eleven o'clock now"]]),
      T(5, [['M', 'Where are the kids?'], ['F', 'They are in the park. They are flying kites.'], ['M', 'Is Mia with them?'], ['F', 'No, she is reading at home.']], [
        ['What are the kids doing?', ['Flying kites.', 'Reading books.', 'Playing ball.'], '聽到：They are flying kites.'],
        ['Where is Mia?', ['At home.', 'In the park.', 'At school.'], '聽到：No, she is reading at home.']]),
      T(6, [['F', 'What day is today?'], ['M', 'It is Wednesday.'], ['F', 'Oh, we have a music class today.'], ['M', "Let's go to the music room."]], [
        ['What day is today?', ['Wednesday.', 'Tuesday.', 'Thursday.'], '聽到：It is Wednesday.'],
        ['Where are they going?', ['To the music room.', 'To the library.', 'Home.'], "聽到：Let's go to the music room."]])
    ]
  });

  G7.listen('en-g7a-u7', {
    pic: [
      P(1, 'M', 'There are two dogs in the park.', [{ e: '🐕🐕🌳' }, { e: '🐕🌳' }, { e: '🐈🐈🌳' }]),
      P(2, 'F', 'There is a cat on the bed.', [{ e: '🐈🛏️' }, { e: '🐕🛏️' }, { e: '🐈🛋️' }]),
      P(3, 'M', 'There are four apples on the table.', [{ e: '🍎🍎🍎🍎' }, { e: '🍎🍎' }, { e: '🍊🍊🍊🍊' }]),
      P(4, 'F', 'There is a bank near my school.', [{ e: '🏦🏫' }, { e: '🏥🏫' }, { e: '🏪🏫' }]),
      P(5, 'M', "There aren't any fish in the river.", [{ e: '🌊🌳' }, { e: '🌊🐟🐟' }, { e: '🌊🐟' }]),
      P(6, 'F', 'There are three birds in the tree.', [{ e: '🌳🐦🐦🐦' }, { e: '🌳🐦' }, { e: '🌳🐿️🐿️🐿️' }]),
      P(7, 'M', 'There is a hospital next to the park.', [{ e: '🏥🌳' }, { e: '🏫🌳' }, { e: '🏥🏪' }]),
      P(8, 'F', 'There are five students in the classroom.', [{ e: '👦👧👦👧👦' }, { e: '👦👧👦' }, { e: '👨‍🏫👦' }])
    ],
    talk: [
      T(1, [['F', 'Is there a park near your home?'], ['M', 'Yes, there is. It is big.'], ['F', 'Are there any tall trees?'], ['M', 'Yes, there are many.']], [
        ['How is the park?', ['Big.', 'Small.', 'Old.'], '聽到：It is big.'],
        ['Are there any tall trees?', ['Yes, there are many.', "No, there aren't.", 'Yes, there is one.'], '聽到：Yes, there are many.']]),
      T(2, [['M', "How many students are there in Mr. Lin's class?"], ['F', 'There are thirty. There are sixteen boys and fourteen girls.'], ['M', "That's a big class."]], [
        ['How many students are there?', ['Thirty.', 'Sixteen.', 'Fourteen.'], '聽到：There are thirty.'],
        ['How many girls are there?', ['Fourteen.', 'Sixteen.', 'Forty.'], 'sixteen boys and fourteen girls（女生 14）']]),
      M(3, 'M', "There is a zoo near my school. There are many animals in it. There are two elephants and a big lion. There aren't any pandas.", [
        ['How many elephants are there?', ['Two.', 'One.', 'Ten.'], '聽到：There are two elephants and a big lion.'],
        ["What animal isn't in the zoo?", ['Pandas.', 'Lions.', 'Elephants.'], "聽到：There aren't any pandas."]]),
      T(4, [['F', 'Excuse me, sir. Is there a bookstore around here?'], ['M', 'Yes, there is. It is next to the post office.'], ['F', 'Thank you.']], [
        ['What is she looking for?', ['A bookstore.', 'A post office.', 'A bank.'], '聽到：Is there a bookstore around here?'],
        ['What place is next to the bookstore?', ['The post office.', 'The bank.', 'The park.'], '聽到：It is next to the post office.']]),
      T(5, [['M', 'Mom, is there any milk in the fridge?'], ['F', "No, there isn't. But there is some juice."], ['M', 'OK. I can drink juice.']], [
        ['Is there any milk?', ["No, there isn't.", 'Yes, there is some.', 'Yes, there is a lot.'], "聽到：No, there isn't."],
        ['What can the boy drink?', ['Juice.', 'Milk.', 'Water.'], '聽到：But there is some juice.']]),
      T(6, [['F', 'How many chairs are there in the room?'], ['M', 'There are ten.'], ['F', 'Are there any desks?'], ['M', "No, there aren't. There is only one table."]], [
        ['How many chairs are there?', ['Ten.', 'One.', 'Two.'], '聽到：There are ten.'],
        ['What is in the room?', ['Ten chairs and a table.', 'Ten desks and a table.', 'One chair and ten desks.'], "沒有書桌（No, there aren't），只有一張桌子和十張椅子。"]])
    ]
  });

  // ===================== 七下 =====================
  G7.listen('en-g7b-u1', {
    pic: [
      P(1, 'M', 'I play basketball after school.', [{ e: '🏀' }, { e: '🎮' }, { e: '📚' }]),
      P(2, 'F', 'We go to bed at ten every night.', [{ e: '🛏️🌙', t: '10:00' }, { e: '🛏️🌙', t: '9:00' }, { e: '🍽️', t: '10:00' }]),
      P(3, 'M', 'They like ice cream.', [{ e: '🍦' }, { e: '🥕' }, { e: '🍰' }]),
      P(4, 'F', 'I take a shower every morning.', [{ e: '🚿☀️' }, { e: '🛁🌙' }, { e: '🍳☀️' }]),
      P(5, 'M', 'My friends and I play video games on Sundays.', [{ e: '🎮' }, { e: '🎳' }, { e: '🎤' }]),
      P(6, 'F', 'I like math very much.', [{ e: '➕➗' }, { e: '🎨' }, { e: '🎵' }]),
      P(7, 'M', 'We walk to school every day.', [{ e: '🚶🏫' }, { e: '🚌🏫' }, { e: '🚲🏫' }]),
      P(8, 'F', 'They eat breakfast at seven.', [{ e: '🍳🥛', t: '7:00' }, { e: '🍳🥛', t: '11:00' }, { e: '🍱', t: '12:00' }])
    ],
    talk: [
      T(1, [['F', 'What do you do after school, Ryan?'], ['M', 'I play basketball with my friends.'], ['F', 'Do you play every day?'], ['M', "No, I don't. We play on Mondays and Fridays."]], [
        ['Ryan and his friends play ___ after school.', ['basketball', 'baseball', 'tennis'], '聽到：I play basketball with my friends.'],
        ['When do they play?', ['On Mondays and Fridays.', 'Every day.', 'On Sundays.'], "No, I don't (每天). We play on Mondays and Fridays."]]),
      T(2, [['M', 'Do you like science, Grace?'], ['F', "Yes, I do. It's fun. But I don't like math."], ['M', 'Really? I love math. Math is my favorite subject.']], [
        ['What is fun for Grace?', ['Science.', 'Math.', 'Music.'], "Yes, I do (喜歡自然). It's fun."],
        ["What is the boy's favorite subject?", ['Math.', 'Science.', 'English.'], '聽到：Math is my favorite subject.']]),
      M(3, 'F', "Hi, I'm Zoe. My brother and I get up at six thirty. We eat breakfast with Mom and Dad. Then we walk to school.", [
        ['What time do Zoe and her brother get up?', ['At six thirty.', 'At six thirteen.', 'At seven thirty.'], '聽到：My brother and I get up at six thirty.'],
        ['Who do they eat breakfast with?', ['Their parents.', 'Their friends.', 'Their teacher.'], '聽到：We eat breakfast with Mom and Dad.']]),
      T(4, [['F', 'Do your parents cook dinner at home?'], ['M', "No, they don't. They work late."], ['F', 'So what do you eat for dinner?'], ['M', 'We buy dinner at a night market.']], [
        ["Do the boy's parents cook dinner?", ["No, they don't.", 'Yes, they do.', 'Yes, every day.'], "聽到：No, they don't. They work late."],
        ['Where do they buy dinner?', ['At a night market.', 'At school.', 'At a bookstore.'], '聽到：We buy dinner at a night market.']]),
      T(5, [['M', 'What do you do on weekends, Emma?'], ['F', 'I go swimming with my sister. We love water.'], ['M', 'Do you go to the beach?'], ['F', "No, we don't. We swim in a pool near our home."]], [
        ['What do Emma and her sister do on weekends?', ['They go swimming.', 'They play tennis.', 'They go hiking.'], '聽到：I go swimming with my sister.'],
        ['Where do they swim?', ['In a pool near their home.', 'At the beach.', 'In a river.'], "No, we don't (去海邊). We swim in a pool near our home."]]),
      T(6, [['F', 'Students, do you have your English books?'], ['M', 'Yes, we do.'], ['F', "Good. Please open them to page twenty. Let's read together."]], [
        ['What class is it?', ['English.', 'Math.', 'Music.'], '聽到：do you have your English books?'],
        ['What page do they read?', ['Page twenty.', 'Page twelve.', 'Page two.'], '聽到：Please open them to page twenty.']])
    ]
  });

  G7.listen('en-g7b-u2', {
    pic: [
      P(1, 'M', 'It is rainy today.', [{ e: '🌧️☔' }, { e: '☀️😎' }, { e: '❄️⛄' }]),
      P(2, 'F', 'My brother washes the dishes every night.', [{ e: '👦🍽️💦' }, { e: '👦🧹' }, { e: '👦🗑️' }]),
      P(3, 'M', 'She plays the violin every day.', [{ e: '👧🎻' }, { e: '👧🎹' }, { e: '👦🎻' }]),
      P(4, 'F', 'It is hot and sunny in Kaohsiung.', [{ e: '☀️🥵' }, { e: '🌧️☔' }, { e: '☁️💨' }]),
      P(5, 'M', 'Grandpa reads the newspaper in the morning.', [{ e: '👴📰☀️' }, { e: '👴📺🌙' }, { e: '👵📰☀️' }]),
      P(6, 'F', 'My cat sleeps on the sofa.', [{ e: '🐈💤🛋️' }, { e: '🐕💤🛋️' }, { e: '🐈💤🛏️' }]),
      P(7, 'M', 'It is windy, so Mia flies a kite.', [{ e: '💨🪁' }, { e: '🌧️☔' }, { e: '☀️🏊' }]),
      P(8, 'F', 'Dad drinks tea every morning.', [{ e: '👨🍵' }, { e: '👨☕' }, { e: '👩🍵' }])
    ],
    talk: [
      T(1, [['F', "Dad, what's the weather like in Taichung?"], ['M', "It's cloudy and cool here."], ['F', 'Is it raining?'], ['M', "No, it isn't. But take an umbrella with you."]], [
        ["What's the weather like in Taichung?", ['Cloudy and cool.', 'Sunny and hot.', 'Rainy and cold.'], "聽到：It's cloudy and cool here."],
        ['What does Dad tell her to take?', ['An umbrella.', 'A coat.', 'A hat.'], '聽到：But take an umbrella with you.']]),
      T(2, [['M', 'Does your sister help at home?'], ['F', 'Yes, she does. She cleans her room every day.'], ['M', 'Does she cook?'], ['F', "No, she doesn't. My mom cooks."]], [
        ['What does the sister do every day?', ['She cleans her room.', 'She cooks dinner.', 'She washes the car.'], '聽到：She cleans her room every day.'],
        ['Who cooks?', ["The girl's mom.", "The girl's sister.", "The girl's dad."], "聽到：No, she doesn't. My mom cooks."]]),
      M(3, 'F', "My brother Leo loves sports. He plays baseball on Saturdays. He also swims on Sundays. But he doesn't like basketball.", [
        ['What does Leo do on Saturdays?', ['He plays baseball.', 'He swims.', 'He plays basketball.'], '聽到：He plays baseball on Saturdays.'],
        ["What sport doesn't Leo like?", ['Basketball.', 'Baseball.', 'Swimming.'], "聽到：But he doesn't like basketball."]]),
      T(4, [['M', "It's very cold today."], ['F', "Yes. It's only ten degrees."], ['M', "Look! It's snowing on the mountain!"], ['F', "Wow! Let's take some pictures."]], [
        ['How is the weather?', ['Very cold.', 'Very hot.', 'Warm.'], "聽到：It's very cold today. It's only ten degrees."],
        ['What is on the mountain?', ['Snow.', 'Rain.', 'Sun.'], "聽到：It's snowing on the mountain!"]]),
      T(5, [['F', 'Does Mr. Wang teach English?'], ['M', "No, he doesn't. He teaches math."], ['F', 'Is he a good teacher?'], ['M', 'Yes. He is kind, and his class is fun.']], [
        ['What does Mr. Wang teach?', ['Math.', 'English.', 'Music.'], "No, he doesn't (教英文). He teaches math."],
        ["How is Mr. Wang's class?", ['Fun.', 'Boring.', 'Hard.'], '聽到：his class is fun']]),
      T(6, [['M', 'Where does your father work?'], ['F', 'He works at a hospital. He is a doctor.'], ['M', 'Does he work on weekends?'], ['F', 'Yes, he does. He works on Saturdays.']], [
        ["Where does the girl's father work?", ['At a hospital.', 'At a school.', 'At a bank.'], '聽到：He works at a hospital.'],
        ['When does her father work on weekends?', ['On Saturdays.', 'On Sundays.', 'Never.'], '聽到：Yes, he does. He works on Saturdays.']])
    ]
  });

  G7.listen('en-g7b-u3', {
    pic: [
      P(1, 'M', 'I always ride my bike to school.', [{ e: '🚲🏫' }, { e: '🚌🏫' }, { e: '🚗🏫' }]),
      P(2, 'F', 'My mom goes to work by train.', [{ e: '👩🚆' }, { e: '👩🚌' }, { e: '👩🚕' }]),
      P(3, 'M', 'Turn left at the bank.', [{ e: '⬅️🏦' }, { e: '➡️🏦' }, { e: '⬆️🏦' }]),
      P(4, 'F', 'We take the bus to the zoo.', [{ e: '🚌🦁' }, { e: '🚕🦁' }, { e: '🚌🏫' }]),
      P(5, 'M', 'The post office is on your right.', [{ e: '➡️🏤' }, { e: '⬅️🏤' }, { e: '➡️🏥' }]),
      P(6, 'F', 'Tina walks her dog in the morning and at night.', [{ e: '👧🐕☀️🌙' }, { e: '👧🐕☀️' }, { e: '👧🐈☀️🌙' }]),
      P(7, 'M', 'My dad often takes a taxi.', [{ e: '👨🚕' }, { e: '👨🚌' }, { e: '👨🚲' }]),
      P(8, 'F', 'Jim sometimes goes to school on foot.', [{ e: '👦🚶🏫' }, { e: '👦🚗🏫' }, { e: '👦🚆🏫' }])
    ],
    talk: [
      T(1, [['F', 'How do you go to school, Nick?'], ['M', 'I usually take the bus. It takes twenty minutes.'], ['F', 'Do you walk sometimes?'], ['M', 'Yes, I walk on Fridays.']], [
        ['How does Nick usually go to school?', ['By bus.', 'On foot.', 'By bike.'], '聽到：I usually take the bus.'],
        ['When does Nick walk to school?', ['On Fridays.', 'Every day.', 'On Mondays.'], '聽到：Yes, I walk on Fridays.']]),
      T(2, [['M', 'How often do you play tennis, Ivy?'], ['F', 'I play three times a week.'], ['M', "Wow, that's a lot."], ['F', 'Yes. Tennis is my favorite sport.']], [
        ['How often does Ivy play tennis?', ['Three times a week.', 'Once a week.', 'Every day.'], '聽到：I play three times a week.'],
        ["What is Ivy's favorite sport?", ['Tennis.', 'Basketball.', 'Swimming.'], '聽到：Tennis is my favorite sport.']]),
      T(3, [['F', 'Excuse me. Where is the library?'], ['M', 'Go straight. Then turn right at the bank. The library is next to the bank.'], ['F', 'Thank you very much.']], [
        ['Where is the library?', ['Next to the bank.', 'Behind the bank.', 'Next to the school.'], '聽到：The library is next to the bank.'],
        ['Where do you turn right?', ['At the bank.', 'At the library.', 'At the park.'], '聽到：Then turn right at the bank.']]),
      M(4, 'M', 'My grandma is seventy, but she is very healthy. She always gets up at five. She often walks in the park. She seldom eats cake.', [
        ['What does Grandma often do?', ['Walk in the park.', 'Eat cake.', 'Get up at seven.'], '聽到：She often walks in the park.'],
        ['How often does Grandma eat cake?', ['Seldom.', 'Always.', 'Often.'], '聽到：She seldom eats cake.']]),
      T(5, [['F', 'How do your parents go to work?'], ['M', 'My dad drives. My mom takes the train.'], ['F', 'Is the train station far?'], ['M', "No. It's only five minutes on foot."]], [
        ["How does the boy's mom go to work?", ['By train.', 'By car.', 'On foot.'], 'My mom takes the train.（開車的是爸爸）'],
        ['How far is the train station?', ['Five minutes on foot.', 'Fifteen minutes by car.', 'Five minutes by bus.'], "聽到：It's only five minutes on foot."]]),
      T(6, [['F', 'How often do you clean your room, Dennis?'], ['M', 'I clean it every day. What about you?'], ['F', 'I clean my room once a week, on Saturdays.'], ['M', 'That is not bad.']], [
        ['How often does Dennis clean his room?', ['Every day.', 'Once a week.', 'Twice a week.'], '聽到：I clean it every day.'],
        ['When does the girl clean her room?', ['On Saturdays.', 'On Sundays.', 'Every day.'], '聽到：once a week, on Saturdays']])
    ]
  });

  G7.listen('en-g7b-u4', {
    pic: [
      P(1, 'M', 'My birthday is on May fifth.', [{ e: '🎂', t: 'May 5' }, { e: '🎁', t: 'Mar. 5' }, { e: '🎈', t: 'May 15' }]),
      P(2, 'F', 'Halloween is in October.', [{ e: '🎃' }, { e: '🎄' }, { e: '🧧' }]),
      P(3, 'M', 'We eat moon cakes at the Moon Festival.', [{ e: '🥮🌕' }, { e: '🐉🛶' }, { e: '🧧🧨' }]),
      P(4, 'F', "The game is at three o'clock in the afternoon.", [{ e: '⚽☀️', t: '3:00 p.m.' }, { e: '⚽🌙', t: '3:00 a.m.' }, { e: '⚽☀️', t: '10:00 a.m.' }]),
      P(5, 'M', 'Today is October tenth.', [{ e: '📅', t: 'Oct. 10' }, { e: '🗓️', t: 'Oct. 4' }, { e: '📆', t: 'Aug. 10' }]),
      P(6, 'F', "My grandma's birthday is in July.", [{ e: '👵🎂', t: 'July' }, { e: '👵🎂', t: 'June' }, { e: '👴🎂', t: 'July' }]),
      P(7, 'M', 'The school trip is on the twenty-first.', [{ e: '🚌🎒', t: '21st' }, { e: '🚌', t: '23rd' }, { e: '🎒', t: '31st' }]),
      P(8, 'F', 'We have a party on Saturday night.', [{ e: '🎉🌙', t: 'Sat.' }, { e: '🎉☀️', t: 'Sat.' }, { e: '🎉🌙', t: 'Sun.' }])
    ],
    talk: [
      T(1, [['F', 'When is your birthday, Paul?'], ['M', "It's on June twelfth. When is yours?"], ['F', 'Mine is on June twenty-second.'], ['M', 'Wow, we are both June babies!']], [
        ["When is Paul's birthday?", ['June twelfth.', 'June twentieth.', 'July twelfth.'], "聽到：It's on June twelfth."],
        ["When is the girl's birthday?", ['June twenty-second.', 'June second.', 'July twenty-second.'], '聽到：Mine is on June twenty-second.']]),
      T(2, [['M', "What's the date today?"], ['F', "It's March third."], ['M', "Oh no! Mom's birthday is on March fourth. Let's buy a cake for her."], ['F', 'Good idea.']], [
        ["What's the date today?", ['March third.', 'March fourth.', 'May third.'], "聽到：It's March third."],
        ["When is Mom's birthday?", ['March fourth.', 'March third.', 'March fourteenth.'], "聽到：Mom's birthday is on March fourth."]]),
      M(3, 'F', 'Good morning, students. Our sports day is on November eighteenth. It starts at eight thirty in the morning. Please wear your sports clothes.', [
        ['When is sports day?', ['November eighteenth.', 'November eighth.', 'December eighteenth.'], '聽到：Our sports day is on November eighteenth.'],
        ['What time does it start?', ['At 8:30 a.m.', 'At 8:30 p.m.', 'At 6:30 a.m.'], '聽到：It starts at eight thirty in the morning.']]),
      T(4, [['M', "When is Children's Day in Taiwan?"], ['F', "It's on April fourth."], ['M', 'Do you go to school on that day?'], ['F', "No, we don't. It's a holiday."]], [
        ["When is Children's Day in Taiwan?", ['April fourth.', 'April fourteenth.', 'August fourth.'], "聽到：It's on April fourth."],
        ["Do they go to school on Children's Day?", ["No, they don't.", 'Yes, they do.', 'Yes, in the morning.'], "聽到：No, we don't. It's a holiday."]]),
      T(5, [['F', 'What time is the movie?'], ['M', "It's at seven in the evening."], ['F', "Let's eat dinner at six, then."], ['M', "OK. Let's meet in front of the theater."]], [
        ['What time is the movie?', ['At 7 p.m.', 'At 6 p.m.', 'At 7 a.m.'], "It's at seven in the evening.（六點是吃晚餐）"],
        ['Where do they meet?', ['In front of the theater.', 'At a restaurant.', 'At home.'], "聽到：Let's meet in front of the theater."]]),
      T(6, [['M', 'Our summer vacation starts in July.'], ['F', 'Yes. And my family goes to Hualien every summer.'], ['M', "That's nice. What do you do there?"], ['F', 'We swim in the sea and eat good food.']], [
        ['When does summer vacation start?', ['In July.', 'In June.', 'In August.'], '聽到：Our summer vacation starts in July.'],
        ["Where does the girl's family go every summer?", ['Hualien.', 'Tainan.', 'Taipei.'], '聽到：my family goes to Hualien every summer']])
    ]
  });

  G7.listen('en-g7b-u5', {
    pic: [
      P(1, 'M', 'The T-shirt is NT$250.', [{ e: '👕', t: 'NT$250' }, { e: '👕', t: 'NT$215' }, { e: '👖', t: 'NT$250' }]),
      P(2, 'F', 'I want a glass of milk.', [{ e: '🥛' }, { e: '🧃' }, { e: '☕' }]),
      P(3, 'M', 'There are some eggs in the basket.', [{ e: '🥚🥚🧺' }, { e: '🍎🍎🧺' }, { e: '🧺' }]),
      P(4, 'F', 'Can I have two bowls of rice?', [{ e: '🍚🍚' }, { e: '🍚' }, { e: '🍜🍜' }]),
      P(5, 'M', 'Dad wants a cup of coffee.', [{ e: '👨☕' }, { e: '👨🍵' }, { e: '👨🥛' }]),
      P(6, 'F', 'A piece of cake is NT$80.', [{ e: '🍰', t: 'NT$80' }, { e: '🍰', t: 'NT$18' }, { e: '🍩', t: 'NT$80' }]),
      P(7, 'M', "There isn't any bread on the plate.", [{ e: '🍽️' }, { e: '🍽️🍞' }, { e: '🍞🍞' }]),
      P(8, 'F', 'I like the red bag.', [{ e: '🔴👜' }, { e: '🔵👜' }, { e: '🔴🎒' }])
    ],
    talk: [
      T(1, [['F', 'Can I help you?'], ['M', 'Yes. How much is this cap?'], ['F', "It's NT$350."], ['M', 'OK. I want this one.']], [
        ['How much is the cap?', ['NT$350.', 'NT$315.', 'NT$530.'], "聽到：It's NT$350."],
        ['Where are they?', ['In a store.', 'In a library.', 'In a hospital.'], 'Can I help you? How much is this cap? → 在商店']]),
      T(2, [['M', 'Mom, how many eggs do we need?'], ['F', 'We need four eggs and some milk for the cake.'], ['M', 'How much milk?'], ['F', 'Two cups of milk. And a little sugar.']], [
        ['How many eggs do they need?', ['Four.', 'Two.', 'Fourteen.'], '聽到：We need four eggs.'],
        ['How much milk do they need?', ['Two cups.', 'Four cups.', 'A little.'], 'Two cups of milk.（a little 是糖）']]),
      M(3, 'F', 'Welcome to Happy Fruit Store. Apples are NT$20 each today. A box of grapes is NT$150. Come and buy some!', [
        ['How much is one apple?', ['NT$20.', 'NT$50.', 'NT$150.'], '聽到：Apples are NT$20 each today.'],
        ['What is NT$150?', ['A box of grapes.', 'A box of apples.', 'One apple.'], '聽到：A box of grapes is NT$150.']]),
      T(4, [['M', 'Are there any cookies in the box?'], ['F', "No, there aren't. But there is some bread."], ['M', 'Can I have a piece of bread, then?'], ['F', 'Sure. Here you are.']], [
        ['Are there any cookies?', ["No, there aren't.", 'Yes, there are.', 'Yes, a lot.'], "聽到：No, there aren't."],
        ['What does the boy eat?', ['A piece of bread.', 'Some cookies.', 'A bowl of rice.'], '聽到：Can I have a piece of bread, then? → Sure.']]),
      T(5, [['F', 'Which do you want, the noodles or the dumplings?'], ['M', 'I want the dumplings. How much are they?'], ['F', 'Ten dumplings are NT$70.'], ['M', 'Great. I want twenty, please.']], [
        ['What does the boy want?', ['Dumplings.', 'Noodles.', 'Rice.'], '聽到：I want the dumplings.'],
        ['How many dumplings does he want?', ['Twenty.', 'Ten.', 'Seventy.'], 'I want twenty, please.（10 個 NT$70）']]),
      T(6, [['M', 'How much money do you have?'], ['F', 'I have NT$100.'], ['M', 'A sandwich is NT$45, and a cup of milk tea is NT$40.'], ['F', "Good. That's NT$85 for both."]], [
        ['How much money does the girl have?', ['NT$100.', 'NT$85.', 'NT$45.'], '聽到：I have NT$100.'],
        ['How much is a cup of milk tea?', ['NT$40.', 'NT$45.', 'NT$14.'], 'a cup of milk tea is NT$40（三明治 NT$45）']])
    ]
  });

  G7.listen('en-g7b-u6', {
    pic: [
      P(1, 'M', 'I was at the beach yesterday.', [{ e: '🏖️🌊' }, { e: '🏔️' }, { e: '🏫' }]),
      P(2, 'F', 'There was a big cake on the table.', [{ e: '🎂' }, { e: '🍕' }, { e: '🍉' }]),
      P(3, 'M', 'We played soccer last Sunday.', [{ e: '⚽🥅' }, { e: '🏀' }, { e: '🏐' }]),
      P(4, 'F', 'She cleaned the kitchen last night.', [{ e: '👩🧹' }, { e: '👩🍳' }, { e: '👩📺' }]),
      P(5, 'M', 'It was rainy last Monday.', [{ e: '🌧️', t: 'Mon.' }, { e: '☀️', t: 'Mon.' }, { e: '🌧️', t: 'Sun.' }]),
      P(6, 'F', 'My parents were at a movie theater last night.', [{ e: '🎬🍿' }, { e: '🍽️🍜' }, { e: '🏥' }]),
      P(7, 'M', 'Grandpa watched TV with us.', [{ e: '👴📺' }, { e: '👴📰' }, { e: '👵📺' }]),
      P(8, 'F', 'There were five ducks in the lake.', [{ e: '🦆🦆🦆🦆🦆' }, { e: '🦆🦆' }, { e: '🐟🐟🐟🐟🐟' }])
    ],
    talk: [
      T(1, [['F', 'Where were you last night, Sam?'], ['M', "I was at my grandma's house."], ['F', 'Was your sister there, too?'], ['M', "No, she wasn't. She was at a basketball game."]], [
        ['Where was Sam last night?', ["At his grandma's house.", 'At school.', 'At a basketball game.'], "聽到：I was at my grandma's house."],
        ["Where was Sam's sister?", ['At a basketball game.', "At her grandma's house.", 'At home.'], "聽到：No, she wasn't. She was at a basketball game."]]),
      T(2, [['M', 'How was your weekend?'], ['F', 'It was great. I visited my cousins in Taichung.'], ['M', 'Was the weather nice?'], ['F', 'Yes, it was sunny. We played in the park all day.']], [
        ['The girl visited her ___ in Taichung.', ['cousins', 'grandma', 'teacher'], '聽到：I visited my cousins in Taichung.'],
        ['How was the weather?', ['Sunny.', 'Rainy.', 'Cold.'], '聽到：Yes, it was sunny.']]),
      M(3, 'M', "Last Saturday was my mom's birthday. My dad and I cooked dinner for her. We also cleaned the house. Mom was very happy.", [
        ["When was Mom's birthday?", ['Last Saturday.', 'Last Sunday.', 'Last night.'], "聽到：Last Saturday was my mom's birthday."],
        ['How was Mom?', ['Very happy.', 'Very tired.', 'Very angry.'], '聽到：Mom was very happy.']]),
      T(4, [['F', 'Were you at home yesterday afternoon?'], ['M', "No, I wasn't. I was in the school library."], ['F', 'Were there many people?'], ['M', 'Yes, there were. The library was very busy.']], [
        ['Where was the boy yesterday afternoon?', ['At the library.', 'At home.', 'At the park.'], "No, I wasn't (在家). I was in the school library."],
        ['Were there many people at the library?', ['Yes, there were.', "No, there weren't.", 'There was only one.'], '聽到：Yes, there were.']]),
      T(5, [['M', 'I called you at eight last night.'], ['F', 'Sorry, I was in the shower.'], ['M', "That's OK. I wanted to ask about the math homework."], ['F', 'Oh, it was on page forty-two.']], [
        ['Where was the girl at eight?', ['In the shower.', 'At school.', 'In the kitchen.'], '聽到：Sorry, I was in the shower.'],
        ['What page was the homework on?', ['Page forty-two.', 'Page twenty-four.', 'Page fourteen.'], '聽到：it was on page forty-two']]),
      T(6, [['F', 'There was a typhoon last week.'], ['M', 'Yes. There were no classes on Wednesday.'], ['F', 'Was your home OK?'], ['M', 'Yes. But there were many trees on the road.']], [
        ['When was the typhoon?', ['Last week.', 'Last month.', 'Yesterday.'], '聽到：There was a typhoon last week.'],
        ['When were there no classes?', ['On Wednesday.', 'On Monday.', 'On Friday.'], '聽到：There were no classes on Wednesday.']])
    ]
  });

  G7.listen('en-g7b-u7', {
    pic: [
      P(1, 'M', 'I went to the night market last night.', [{ e: '🏮🍢🌙' }, { e: '🏖️☀️' }, { e: '🎬🍿' }]),
      P(2, 'F', 'We ate hot dogs at the park.', [{ e: '🌭🌳' }, { e: '🍔🌳' }, { e: '🍕🏠' }]),
      P(3, 'M', 'Amy took a lot of pictures in Japan.', [{ e: '📷🗻' }, { e: '📷🏖️' }, { e: '📖🗻' }]),
      P(4, 'F', 'Dad bought a new car.', [{ e: '👨🚗✨' }, { e: '👨🚲' }, { e: '👨🏠' }]),
      P(5, 'M', 'The dog ate my homework.', [{ e: '🐕📄' }, { e: '🐈📄' }, { e: '🐕🍖' }]),
      P(6, 'F', 'I saw a rainbow after the rain.', [{ e: '🌈' }, { e: '⚡' }, { e: '❄️' }]),
      P(7, 'M', 'Jenny wrote a letter to her grandma.', [{ e: '✉️👵' }, { e: '📞👵' }, { e: '✉️👴' }]),
      P(8, 'F', 'They swam in the sea last summer.', [{ e: '🏊🌊' }, { e: '⛷️🏔️' }, { e: '🚴🌳' }])
    ],
    talk: [
      T(1, [['F', 'What did you do last weekend, Mike?'], ['M', 'I went hiking with my family.'], ['F', 'Where did you go?'], ['M', 'We went to a mountain near Taipei. It was beautiful.']], [
        ['What did Mike do last weekend?', ['He went hiking.', 'He went swimming.', 'He went shopping.'], '聽到：I went hiking with my family.'],
        ['Who did Mike go with?', ['His family.', 'His classmates.', 'His teacher.'], '聽到：with my family']]),
      T(2, [['M', 'Did you see my phone?'], ['F', 'Yes, I did. I saw it on the sofa this morning.'], ['M', "It isn't there now."], ['F', 'Oh, maybe the cat took it!']], [
        ['Where did the girl see the phone?', ['On the sofa.', 'On the bed.', 'In the kitchen.'], '聽到：I saw it on the sofa this morning.'],
        ['Who maybe took the phone?', ['The cat.', 'The dog.', 'The baby.'], '聽到：maybe the cat took it!']]),
      M(3, 'F', 'Last Sunday, Ben went to the park with his dog. The dog saw a cat and ran after it. Ben ran, too. At last, he found his dog under a tree.', [
        ['Where did Ben go last Sunday?', ['To the park.', 'To the zoo.', 'To school.'], '聽到：Ben went to the park with his dog.'],
        ['Where did Ben find his dog?', ['Under a tree.', 'Next to a car.', 'At home.'], '聽到：At last, he found his dog under a tree.']]),
      T(4, [['M', 'Did you have a good time in Kenting?'], ['F', 'Yes, I did. We swam in the sea every day.'], ['M', 'Did you eat any seafood?'], ['F', 'Yes, we ate a lot of fish and shrimp.']], [
        ['What did the girl do every day?', ['She swam in the sea.', 'She went hiking.', 'She rode a bike.'], '聽到：We swam in the sea every day.'],
        ['What did she eat?', ['Fish and shrimp.', 'Noodles and rice.', 'Cake and cookies.'], '聽到：we ate a lot of fish and shrimp']]),
      T(5, [['F', 'You were late this morning, Jason.'], ['M', 'Sorry, Ms. Lee. I got up late. I missed the bus.'], ['F', 'Did you eat breakfast?'], ['M', "No, I didn't. I'm hungry now."]], [
        ['Why was Jason late?', ['He got up late and missed the bus.', 'He was sick.', 'He ate a big breakfast.'], '聽到：I got up late. I missed the bus.'],
        ['Did Jason eat breakfast?', ["No, he didn't.", 'Yes, he did.', 'Yes, at home.'], "聽到：No, I didn't. I'm hungry now."]]),
      T(6, [['M', 'Where did you buy that cute bag?'], ['F', 'I bought it at a store near the train station.'], ['M', 'How much was it?'], ['F', 'It was only NT$300.']], [
        ['Where did the girl buy the bag?', ['At a store near the train station.', 'At a night market.', 'At school.'], '聽到：I bought it at a store near the train station.'],
        ['How much was the bag?', ['NT$300.', 'NT$130.', 'NT$3,000.'], '聽到：It was only NT$300.']])
    ]
  });
})();
