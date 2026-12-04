/* 國二英文單元包 E8-5 textbook-g8-b1.js — 2026-12-03；單元：en-g8b-u1 This Soup Smells Better、en-g8b-u2 The Tallest Tree in the Park（格式照 test/fixtures/g8a1-sample.js；人工內容全部原創） */
(function () {
  'use strict';
  const G7 = window.G7;
  const ask = (zh, en) => ({ prompt: (/\?$/.test(en) ? '問問看：' : '說說看：') + zh.replace(/[。？！]$/, ''), hint: en.split(' ').slice(0, 2).join(' ') + ' …' });
  // 人工句：一句一個空格；opts[0] 是答案，干擾放進去一定錯
  const S = (key, g, en, zh, w, opts, why, a) => Object.assign({ key, g, en, zh, why, blanks: [{ fam: g, w, opts: [w].concat(opts), why }] }, a ? { ask: ask(zh, en) } : {});

  // ================= en-g8b-u1 This Soup Smells Better（比較級、as…as、連綴動詞）=================
  let U = 'en-g8b-u1';
  G7.unit({
    id: U,
    grammar: ['compare', 'g8b-linking', 'g8b-as-as'],
    gram: [
      { h: '形容詞比較級：比較兩個', rules: ['短字加 -er：cheap → cheaper；字尾 e 加 -r：nice → nicer', '子音＋y 改 i 加 -er：easy → easier；短母音＋子音雙寫：hot → hotter、big → bigger', '長字前面加 more：more expensive、more delicious（不加 -er）', '不規則：good → better、bad → worse、many／much → more', 'A＋be＋比較級＋than＋B；than 後面的代名詞用 me／him 或 I am 都可以'],
        ex: [{ en: 'The beef soup is hotter than the corn soup.', zh: '牛肉湯比玉米湯燙。' }, { en: 'This dish is more delicious than that one.', zh: '這道菜比那道好吃。' }], tip: '有 than 就用比較級；more 和 -er 只能選一個。' },
      { h: 'as＋原級＋as：一樣…', rules: ['A＋be＋as＋原級＋as＋B＝A 跟 B 一樣…', 'A＋be＋not as＋原級＋as＋B＝A 沒有 B 那麼…', '兩個 as 中間一定用原級，不用比較級'],
        ex: [{ en: 'My bowl is as big as yours.', zh: '我的碗跟你的一樣大。' }, { en: 'The pork noodles are not as hot as the beef noodles.', zh: '豬肉麵沒有牛肉麵那麼辣。' }], tip: 'as…as 配原級，than 配比較級，不要混著用。' },
      { h: '連綴動詞：look／smell／taste／sound／feel', rules: ['連綴動詞＋形容詞：The soup smells good.（不用副詞 well）', 'look like＋名詞＝看起來像…：The cake looks like a house.', '主詞第三人稱單數，連綴動詞一樣要加 s：It tastes sweet.'],
        ex: [{ en: 'The bread smells sweet and fresh.', zh: '麵包聞起來又香又新鮮。' }, { en: 'You look tired. Do you want some hot milk?', zh: '你看起來很累。要不要喝點熱牛奶？' }], tip: '描述「感覺起來怎樣」，後面放形容詞，不放 -ly。' }
    ],
    errs: [
      { wrong: 'This soup is more hotter than that one.', right: 'This soup is hotter than that one.', why: 'more 和 -er 只能選一個；hot 是短字 → hotter' },
      { wrong: 'Your cake is gooder than mine.', right: 'Your cake is better than mine.', why: 'good 的比較級是不規則的 better' },
      { wrong: 'The soup smells well.', right: 'The soup smells good.', why: 'smell 是連綴動詞，後面接形容詞 good，不接副詞 well' },
      { wrong: 'Ben is as tall than Tom.', right: 'Ben is as tall as Tom.', why: 'as＋原級＋as，前後都是 as' },
      { wrong: 'The cloud looks a rabbit.', right: 'The cloud looks like a rabbit.', why: '後面是名詞要用 look like＋名詞' }
    ],
    sents: [
      ...G7.gen.compare({ unit: U, n: 12 }),
      ...G7.gen.asAs({ unit: U, n: 8 }),
      ...G7.gen.linking({ unit: U, n: 10 }),
      ...G7.gen.measure({ unit: U, n: 4 }),
      S('s1', 'cmp', 'The beef soup is hotter than the corn soup.', '牛肉湯比玉米湯燙。', 'hotter', ['hoter', 'more hot', 'hot'], 'hot 短母音＋子音 → 雙寫 t 加 -er：hotter', 1),
      S('s2', 'cmp', 'Your dumplings taste better than mine.', '你的水餃比我的好吃。', 'better', ['gooder', 'more good', 'good'], 'good 的比較級是不規則的 better', 1),
      S('s3', 'cmp', 'This lemon tea is sweeter than that one.', '這杯檸檬茶比那杯甜。', 'sweeter', ['more sweet', 'sweetter', 'sweet'], 'sweet 是短字 → sweeter；than 前面用比較級'),
      S('s4', 'cmp', 'The noodles at the night market are cheaper than the noodles here.', '夜市的麵比這裡的便宜。', 'cheaper', ['more cheap', 'cheap', 'cheapper'], 'cheap 是短字 → cheaper'),
      S('s5', 'cmp', 'Which is more delicious, the steak or the fish?', '牛排和魚，哪一個比較好吃？', 'more', ['much', 'very', 'many'], 'delicious 是長字 → more delicious', 1),
      S('s6', 'cmp', 'Ben eats more vegetables than his sister.', 'Ben 吃的蔬菜比他妹妹多。', 'more', ['much', 'many', 'very'], 'many 的比較級是 more：more＋名詞＋than'),
      S('s7', 'aa', "My mom's fried rice is as good as the rice at the shop.", '我媽媽的炒飯跟店裡的一樣好吃。', 'good', ['better', 'well', 'more good'], 'as 和 as 中間用原級 good', 1),
      S('s8', 'aa', 'This cup of coffee is not as strong as that one.', '這杯咖啡沒有那杯那麼濃。', 'as', ['than', 'more', 'very'], 'not as＋原級＋as＝沒有…那麼…'),
      S('s9', 'lk', 'The bread smells sweet and fresh.', '麵包聞起來又香又新鮮。', 'sweet', ['sweetly', 'sweets', 'like sweet'], 'smell 是連綴動詞，後面接形容詞 sweet', 1),
      S('s10', 'lk', 'This milk tastes bad, so please do not drink it.', '這牛奶味道壞了，所以請不要喝。', 'bad', ['badly', 'bads', 'like bad'], 'taste 是連綴動詞，後面接形容詞 bad'),
      S('s11', 'lk', 'The cake looks like a little house.', '這個蛋糕看起來像一間小房子。', 'like', ['as', 'to', 'at'], '後面是名詞 → look like＋名詞', 1),
      S('s12', 'lk', "Your plan sounds great, so let's go to the night market.", '你的計畫聽起來很棒，我們去夜市吧。', 'sounds', ['sound', 'sounding', 'is sound'], '主詞 your plan 是單數 → sounds＋形容詞'),
      S('s13', 'lk', 'You look tired. Do you want some hot milk?', '你看起來很累。要不要喝點熱牛奶？', 'tired', ['tiredly', 'like tired', 'tire'], 'look＋形容詞：look tired')
    ],
    replies: [
      ...G7.rep.price({ unit: U, n: 6 }),
      { key: 'r1', card: 'r1', q: 'Which is bigger, the apple or the orange?', cue: '🍎 蘋果比較大', en: 'The apple is bigger.', wrong: ['The apple is biger.', 'The apple is more big.', 'The orange is bigger.'], kind: 'w', why: 'big 雙寫 g → bigger；問哪個比較大就回答那一個' },
      { key: 'r2', card: 'r2', q: 'How does the soup taste?', cue: '😋 很好喝', en: 'It tastes good.', wrong: ['It tastes well.', 'It taste good.', 'It is taste good.'], kind: 'w', why: 'taste＋形容詞 good；主詞 it → tastes' },
      { key: 'r3', card: 'r3', q: 'Is the fish cheaper than the chicken?', cue: '⭕ 是', en: 'Yes, it is.', wrong: ['Yes, it does.', 'Yes, they are.', "No, it isn't."], kind: 'y', why: 'Is 問句用 is 回答；the fish 用 it' },
      { key: 'r4', card: 'r4', q: 'Does this bread smell fresh?', cue: '⭕ 是', en: 'Yes, it does.', wrong: ['Yes, it is.', 'Yes, it smells.', "No, it doesn't."], kind: 'y', why: 'Does 問句用 does 回答' },
      { key: 'r5', card: 'r5', q: 'What does the cloud look like?', cue: '🐑 一隻羊', en: 'It looks like a sheep.', wrong: ['It looks a sheep.', 'It is look like a sheep.', 'It like a sheep.'], kind: 'w', why: 'look like＋名詞＝看起來像…' },
      { key: 'r6', card: 'r6', q: 'Is your tea as sweet as mine?', cue: '❌ 沒那麼甜', en: "No, it isn't. It is not as sweet as yours.", wrong: ["No, it isn't. It is not as sweet than yours.", "No, it doesn't. It is not as sweet as yours.", "No, it isn't. It is not as sweeter as yours."], kind: 'n', why: 'Is 問句用 isn\'t 回答；not as＋原級＋as' },
      { key: 'r7', card: 'r7', q: 'Who is taller, you or your brother?', cue: '👦 弟弟比較高', en: 'My brother is taller than me.', wrong: ['My brother is more tall than me.', 'My brother is taller then me.', 'My brother is tall than me.'], kind: 'w', why: 'tall 是短字 → taller than' },
      { key: 'r8', card: 'r8', q: 'How do you feel now?', cue: '🙂 好多了', en: 'I feel much better.', wrong: ['I feel much good.', 'I feel very better.', 'I feel more better.'], kind: 'w', why: 'feel＋形容詞；比較級前面加強語氣用 much，不用 very' },
      { key: 'r9', card: 'r9', q: 'Which do you like better, rice or noodles?', cue: '🍜 麵', en: 'I like noodles better.', wrong: ['I like noodles gooder.', 'I like noodles more better.', 'I like noodles well.'], kind: 'w', why: '比較喜歡哪一個 → like … better' }
    ],
    dialog: {
      lines: [
        { en: 'Look, Eric! This night market is bigger than the one near my home.', zh: '你看，Eric！這個夜市比我家附近那個大。' },
        { en: 'Yes. And the food here smells great.', zh: '對啊，而且這裡的食物聞起來好香。' },
        { en: "Let's try the beef noodles. They look delicious.", zh: '我們吃吃看牛肉麵吧。看起來好好吃。' },
        { en: 'Hmm, they are more expensive than the pork noodles.', zh: '嗯，它比豬肉麵貴。' },
        { en: "That's true, but the bowls are bigger, too.", zh: '是沒錯，可是碗也比較大。' },
        { en: "OK. Let's get one bowl of each and share.", zh: '好吧。我們各點一碗一起吃。' },
        { en: 'Wow, the soup tastes rich and a little sweet.', zh: '哇，湯喝起來好濃，還有一點甜。' },
        { en: 'My pork noodles are good, but they are not as hot as yours.', zh: '我的豬肉麵不錯，可是沒有你的那麼燙。' },
        { en: 'Do you want to try my soup? My bowl is still full.', zh: '你要不要嚐嚐我的湯？我的碗還是滿的。' },
        { en: 'Yes, please. Your soup tastes better than mine!', zh: '好，謝謝。你的湯比我的好喝！' }
      ],
      choose: [
        { id: 'c1', prompt: '你想說這家的湯比那家的好喝，你會說：', options: ['This soup tastes better than that one.', 'This soup tastes gooder than that one.', 'This soup tastes well than that one.', 'This soup tastes more good than that one.'], answer: 'This soup tastes better than that one.', why: 'good 的比較級是 better；taste＋形容詞' },
        { id: 'c2', prompt: '朋友問你蛋糕好不好吃，你覺得很好吃，你會說：', options: ['It tastes great.', 'It tastes greatly.', 'It is taste great.', 'It tastes like great.'], answer: 'It tastes great.', why: 'taste 是連綴動詞，後面接形容詞 great' },
        { id: 'c3', prompt: 'Is your bowl as big as mine?', sub: '你的碗比較小，選出最適合的回答', options: ["No, it isn't. Mine is smaller.", "No, it doesn't. Mine is smaller.", "Yes, it is. Mine is smaller.", "No, it isn't. Mine is more small."], answer: "No, it isn't. Mine is smaller.", why: 'Is 問句用 isn\'t 回答；small → smaller' }
      ]
    },
    read: [
      { n: 1, title: 'Two Shops on Lemon Street', body: ['There are two noodle shops on Lemon Street, Old Tree and Blue Door.', 'Last Sunday, my sister and I tried the two shops.',
        'Old Tree is a small shop, but it is __(1)__ than Blue Door.', 'A bowl of beef noodles there is 120 dollars.', 'At Blue Door, the same bowl is 150 dollars, so it is more expensive.',
        'The noodles at Old Tree smell __(2)__, and the soup is rich.', 'The noodles at Blue Door look beautiful, but they taste just OK.',
        'My sister likes Blue Door __(3)__ than Old Tree because the shop is clean and bright.', "I like Old Tree more. Its soup tastes just like Grandma's.",
        'On weekends, Old Tree is not __(4)__ busy as Blue Door, so we did not wait long.', 'Next time, we will try the dumplings at both shops.'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['older', 'old', 'more old', 'oldder'], a: 0, ev: 2, why: '後面有 than → 比較級；old 是短字 → older' },
          { q: 'Which word goes in (2)?', opts: ['good', 'well', 'nicely', 'goods'], a: 0, ev: 5, why: 'smell 是連綴動詞，後面接形容詞 good' },
          { q: 'Which word goes in (3)?', opts: ['better', 'good', 'well', 'more good'], a: 0, ev: 7, why: '比較喜歡：like A better than B' },
          { q: 'Which word goes in (4)?', opts: ['as', 'than', 'more', 'very'], a: 0, ev: 9, why: 'not as＋原級＋as＝沒有…那麼…' }] },
      { n: 2, title: 'Our Class Cake Test', body: ['Last Friday, our class had a cake test.', 'Three students brought cakes from home, and we tasted every cake.',
        'We gave each cake a score from one to ten.', "Amy's banana cake was soft and sweet.", 'It smelled better than the other two.',
        "Tom's chocolate cake looked bigger, but it was a little dry.", 'Some students drank milk with it.', "Lily's lemon cake was smaller than the others.",
        'It tasted sour at first, but then it felt fresh in my mouth.', 'Our teacher liked the lemon cake more than the banana cake.',
        'Many students chose the banana cake.', 'In the end, we ate all three cakes together.'],
        qs: [{ q: 'Which cake smelled better than the other two?', opts: ["Amy's banana cake.", "Tom's chocolate cake.", "Lily's lemon cake.", "The teacher's cake."], a: 0, ev: 4, why: '這句的 It 指 Amy 的香蕉蛋糕，它聞起來比另外兩個香。' },
          { q: 'What was the problem with the chocolate cake?', opts: ['It was a little dry.', 'It was too small.', 'It tasted sour.', 'It smelled bad.'], a: 0, ev: 5, why: 'Tom 的巧克力蛋糕看起來比較大，可是有一點乾。' },
          { q: 'How did the lemon cake taste at first?', opts: ['Sour.', 'Sweet.', 'Dry.', 'Hot.'], a: 0, ev: 8, why: '檸檬蛋糕一開始吃起來是酸的（sour）。' },
          { q: 'Which cake did the teacher like more?', opts: ['The lemon cake.', 'The banana cake.', 'The chocolate cake.', 'She did not like the cakes.'], a: 0, ev: 9, why: '老師喜歡檸檬蛋糕勝過香蕉蛋糕。' }] },
      { n: 3, title: 'International Food Day', body: ['Our school had an International Food Day last month.', 'Students and parents cooked food from many countries.',
        'Mrs. Brown from America made hamburgers.', 'They looked like the ones in our school store, but they were bigger.',
        'A mother from Japan made rice balls with fish inside.', 'They tasted good, and they were easy to eat.',
        'A father from India cooked a hot soup with shrimp and onions.', 'The soup smelled great, but it was hotter than I thought.',
        'I drank two glasses of water after one bowl!', 'My favorite food that day was the rice balls.',
        'They were not as hot as the soup, and they felt soft and warm.', "Next year, I will bring my grandma's dumplings."],
        qs: [{ q: 'What is this story mainly about?', opts: ['A food day at school.', 'A trip to Japan.', 'A cooking class at home.', 'A new school store.'], a: 0, ev: 0, why: '第 1 句說學校上個月辦了國際美食日，整篇都在講這一天。' },
          { q: 'How were the hamburgers different from the ones in the school store?', opts: ['They were bigger.', 'They were cheaper.', 'They were smaller.', 'They were colder.'], a: 0, ev: 3, why: '漢堡看起來像學校福利社的，可是比較大。' },
          { q: 'Why did the writer drink a lot of water?', opts: ['The soup was very hot.', 'The rice balls were too big.', 'It was a hot day.', 'The hamburgers were dry.'], a: 0, ev: 7, why: '湯比寫的人想的還辣，所以喝了兩杯水。' },
          { q: 'What is true about the rice balls?', opts: ['They were not as hot as the soup.', 'They were bigger than the hamburgers.', 'They had shrimp inside.', 'They tasted sour.'], a: 0, ev: 10, why: '飯糰沒有湯那麼辣，吃起來軟軟、溫溫的。' }] }
    ]
  });

  // ================= en-g8b-u2 The Tallest Tree in the Park（最高級、反身代名詞、長度重量單位）=================
  U = 'en-g8b-u2';
  G7.unit({
    id: U,
    grammar: ['compare', 'g8b-reflexive'],
    gram: [
      { h: '形容詞最高級：三個以上比較', rules: ['the＋最高級：tall → the tallest、big → the biggest、easy → the easiest', '長字用 the most：the most beautiful、the most expensive', '不規則：good → the best、bad → the worst、many／much → the most', '範圍：of＋數量（of the three）、in＋地方／團體（in our class、in the world）', '比較兩個用比較級＋than，三個以上才用最高級'],
        ex: [{ en: 'The blue whale is the biggest animal in the world.', zh: '藍鯨是世界上最大的動物。' }, { en: 'The path by the river is the safest of the three.', zh: '三條路裡面，河邊那條最安全。' }], tip: '最高級前面一定有 the；most 和 -est 只能選一個。' },
      { h: '反身代名詞：自己', rules: ['myself、yourself、himself、herself、itself、ourselves、yourselves、themselves', '主詞和受詞是同一個人就用反身代名詞：She hurt herself.', 'by oneself＝獨自；enjoy oneself＝玩得開心；Help yourself.＝請自己來'],
        ex: [{ en: 'We enjoyed ourselves at the camp.', zh: '我們在營隊玩得很開心。' }, { en: 'Do not swim in the lake by yourself.', zh: '不要一個人在湖裡游泳。' }], tip: '單數 -self、複數 -selves；沒有 hisself、theirselves。' },
      { h: '長度與重量單位', rules: ['長度：centimeter（cm）、meter（m）、kilometer（km）；重量：gram（g）、kilogram（kg）', '1 用單數，2 以上加 s：1 meter、3 meters', '數字＋單位＋long／tall／high：The tree is 12 meters tall.；重量直接說 It is 5 kilograms.', '問法：How long／tall／high／heavy is …?'],
        ex: [{ en: 'The highest mountain in Taiwan is 3,952 meters high.', zh: '台灣最高的山高 3,952 公尺。' }, { en: 'My backpack is 4 kilograms.', zh: '我的背包 4 公斤。' }], tip: '先看數字是不是 1，再決定單位要不要加 s。' }
    ],
    errs: [
      { wrong: 'He is the most tallest in his class.', right: 'He is the tallest in his class.', why: 'most 和 -est 只能選一個；tall 是短字 → the tallest' },
      { wrong: 'Ben is tallest boy in our class.', right: 'Ben is the tallest boy in our class.', why: '最高級前面要加 the' },
      { wrong: 'She hurt her.', right: 'She hurt herself.', why: '受傷的是她自己（主詞＝受詞）→ herself' },
      { wrong: 'The elephant is the biggest in the three.', right: 'The elephant is the biggest of the three.', why: '「三個裡面」用 of the three；in 後面接地方或團體' },
      { wrong: 'The tree is 20 meter tall.', right: 'The tree is 20 meters tall.', why: '2 以上的單位要加 s' }
    ],
    sents: [
      ...G7.gen.superlative({ unit: U, n: 12 }),
      ...G7.gen.reflexive({ unit: U, n: 8 }),
      ...G7.gen.units({ unit: U, n: 10 }),
      ...G7.gen.compare({ unit: U, n: 4 }),
      S('s1', 'sup', 'This is the highest mountain in Taiwan.', '這是台灣最高的山。', 'highest', ['higher', 'most high', 'high'], '在台灣（in＋地方）最高 → the highest', 1),
      S('s2', 'unit', 'The highest mountain in Taiwan is 3,952 meters high.', '台灣最高的山高 3,952 公尺。', 'meters', ['meter', 'kilometers', 'centimeters'], '2 以上的單位加 s；山的高度用公尺 meters'),
      S('s3', 'sup', 'The blue whale is the biggest animal in the world.', '藍鯨是世界上最大的動物。', 'biggest', ['bigest', 'most big', 'bigger'], 'big 雙寫 g 加 -est：the biggest', 1),
      S('s4', 'sup', 'This is the most beautiful tree in our park.', '這是我們公園裡最漂亮的樹。', 'most', ['more', 'much', 'very'], 'beautiful 是長字 → the most beautiful'),
      S('s5', 'sup', 'The path by the river is the safest of the three.', '三條路裡面，河邊那條最安全。', 'safest', ['safer', 'most safe', 'safeest'], 'safe 字尾 e 加 -st：the safest；三個裡面 of the three', 1),
      S('s6', 'sup', 'Ben is the best swimmer in our class.', 'Ben 是我們班游泳最厲害的人。', 'best', ['goodest', 'better', 'most good'], 'good 的最高級是不規則的 best'),
      S('s7', 'refl', 'Kevin cut himself on a rock at the beach.', 'Kevin 在海邊被石頭割傷了。', 'himself', ['him', 'hisself', 'herself'], '割傷的是 Kevin 自己 → himself', 1),
      S('s8', 'refl', 'We enjoyed ourselves at the camp last weekend.', '上週末我們在營隊玩得很開心。', 'ourselves', ['us', 'ourself', 'themselves'], 'enjoy oneself＝玩得開心；主詞 we → ourselves'),
      S('s9', 'refl', 'Do not swim in the lake by yourself.', '不要一個人在湖裡游泳。', 'yourself', ['you', 'your', 'myself'], 'by oneself＝獨自；對你說 → by yourself', 1),
      S('s10', 'refl', 'The children made themselves sandwiches for the hike.', '孩子們替自己做了健行要吃的三明治。', 'themselves', ['them', 'theirselves', 'themself'], '替自己做：主詞 the children → themselves'),
      S('s11', 'unit', 'The path around the lake is 3 kilometers long.', '環湖步道長 3 公里。', 'kilometers', ['kilometer', 'kilograms', 'centimeter'], '長度用 kilometers；3 是複數要加 s', 1),
      S('s12', 'unit', "My backpack is 4 kilograms, and my brother's is heavier.", '我的背包 4 公斤，我弟弟的更重。', 'kilograms', ['kilogram', 'kilometers', 'meters'], '重量用 kilograms；4 是複數要加 s'),
      S('s13', 'sup', 'The elephant is the biggest animal in our zoo.', '大象是我們動物園裡最大的動物。', 'the', ['a', 'an', 'than'], '最高級前面一定要加 the')
    ],
    replies: [
      ...G7.rep.units({ unit: U, n: 8 }),
      { key: 'r1', card: 'r1', q: 'Who is the tallest in your family?', cue: '👨 我爸爸', en: 'My father is the tallest.', wrong: ['My father is the taller.', 'My father is tallest.', 'My father is the most tall.'], kind: 'w', why: '家裡三個人以上 → the tallest' },
      { key: 'r2', card: 'r2', q: 'What is the biggest animal in the world?', cue: '🐋 藍鯨', en: 'It is the blue whale.', wrong: ['It is the blue whales.', 'It is a bigger whale.', 'They are the blue whale.'], kind: 'w', why: '問「最大的動物」是什麼，用 It is the blue whale. 回答' },
      { key: 'r3', card: 'r3', q: 'Did you make this kite by yourself?', cue: '⭕ 是', en: 'Yes, I made it myself.', wrong: ['Yes, I made it me.', 'Yes, I made it mine.', 'Yes, I made it yourself.'], kind: 'y', why: '主詞 I → myself' },
      { key: 'r4', card: 'r4', q: 'Who taught your sister to swim?', cue: '👧 她自己學的', en: 'She taught herself.', wrong: ['She taught her.', 'She taught himself.', 'She taught herselves.'], kind: 'w', why: '主詞 she 教的是她自己 → herself' },
      { key: 'r5', card: 'r5', q: 'How was the camp?', cue: '😄 玩得很開心', en: 'We enjoyed ourselves a lot.', wrong: ['We enjoyed us a lot.', 'We enjoyed yourself a lot.', 'We enjoyed themselves a lot.'], kind: 'w', why: 'enjoy oneself＝玩得開心；主詞 we → ourselves' },
      { key: 'r6', card: 'r6', q: 'Which is the cheapest of the three bags?', cue: '👜 紅色那個', en: 'The red one is the cheapest.', wrong: ['The red one is cheapest.', 'The red one is the most cheap.', 'The red one is the cheaper.'], kind: 'w', why: '三個裡面最便宜 → the cheapest' },
      { key: 'r7', card: 'r7', q: 'Is the river the safest place to swim?', cue: '❌ 不是（游泳池比較安全）', en: "No, it isn't. The pool is safer.", wrong: ["No, it doesn't. The pool is safer.", "No, it isn't. The pool is more safer.", "Yes, it is. The pool is safer."], kind: 'n', why: 'Is 問句用 isn\'t 回答；比較兩個用比較級 safer' },
      { key: 'r8', card: 'r8', q: 'Who is the best singer in your class?', cue: '👩 Amy', en: 'Amy is the best singer.', wrong: ['Amy is the goodest singer.', 'Amy is best singer.', 'Amy is the better singer.'], kind: 'w', why: 'good 的最高級是 the best' },
      { key: 'r9', card: 'r9', q: 'Did Tom hurt himself?', cue: '⭕ 有', en: 'Yes, he did.', wrong: ['Yes, he was.', 'Yes, he does.', "No, he didn't."], kind: 'y', why: 'Did 問句用 did 回答' }
    ],
    dialog: {
      lines: [
        { en: 'Dad, look at that tree! It is the tallest one in the park.', zh: '爸，你看那棵樹！它是公園裡最高的。' },
        { en: 'Yes. Look at the sign. It is 32 meters tall.', zh: '對。你看告示牌，它高 32 公尺。' },
        { en: 'Wow! Can I climb it by myself?', zh: '哇！我可以自己爬上去嗎？' },
        { en: 'No, it is too dangerous. You can hurt yourself.', zh: '不行，太危險了。你會弄傷自己。' },
        { en: 'OK. Then can we go to the river? It is the coolest place here.', zh: '好吧。那我們可以去河邊嗎？那裡是這裡最涼快的地方。' },
        { en: 'We can walk by the river, but do not go into the water.', zh: '我們可以在河邊散步，可是不要下水。' },
        { en: 'Why not? The water looks clean.', zh: '為什麼不行？水看起來很乾淨。' },
        { en: 'The current is the strongest after rain, and it rained a lot last week.', zh: '下過雨後水流最強，上星期下了很多雨。' },
        { en: "I see. Let's sit under the big tree and eat our lunch.", zh: '我懂了。我們坐在那棵大樹下吃午餐吧。' },
        { en: 'Good idea. Help yourself to the sandwiches.', zh: '好主意。三明治自己拿，別客氣。' }
      ],
      choose: [
        { id: 'c1', prompt: '你想說 Ben 是三個人裡面最高的，你會說：', options: ['Ben is the tallest of the three.', 'Ben is the tallest in the three.', 'Ben is tallest of the three.', 'Ben is the most tallest of the three.'], answer: 'Ben is the tallest of the three.', why: '三個裡面 → the＋最高級＋of the three' },
        { id: 'c2', prompt: '弟弟要自己一個人去河邊，你提醒他不要：', options: ["Don't go to the river by yourself.", "Don't go to the river by you.", "Don't go to the river by yourselves.", "Don't go to the river by your."], answer: "Don't go to the river by yourself.", why: '對一個人說「獨自」→ by yourself' },
        { id: 'c3', prompt: 'How tall is the tree?', sub: '樹高 15 公尺，選出最適合的回答', options: ['It is 15 meters tall.', 'It is 15 meter tall.', 'It is 15 meters long.', 'It is 15 kilometers tall.'], answer: 'It is 15 meters tall.', why: '15 是複數 → meters；樹的高度用 tall' }
      ]
    },
    read: [
      { n: 1, title: 'A Sign at Green Hill Park', gloss: { camphor: '樟樹' }, body: ['Welcome to Green Hill Park!', 'Our park is 2 __(1)__ long from the north gate to the south gate.',
        'The tallest tree in the park is near the north gate.', 'It is a camphor tree, and it is about 100 years old.', 'Please do not climb the trees. You can hurt __(2)__.',
        'The lake is the __(3)__ part of the park, so do not swim in it.', 'In some places, the water is 4 meters deep.',
        'Children under ten cannot go on the boats by __(4)__.', 'The park opens at six in the morning and closes at nine at night.',
        'Please take your garbage home with you.', 'Have fun, and enjoy yourselves in our park!'],
        qs: [{ q: 'Which word goes in (1)?', opts: ['kilometers', 'kilometer', 'kilograms', 'centimeter'], a: 0, ev: 1, why: '公園的長度用 kilometers；2 是複數要加 s' },
          { q: 'Which word goes in (2)?', opts: ['yourself', 'you', 'your', 'yours'], a: 0, ev: 4, why: '弄傷的是你自己 → yourself' },
          { q: 'Which word goes in (3)?', opts: ['deepest', 'deeper', 'most deep', 'deep'], a: 0, ev: 5, why: '前面有 the，是整個公園裡最深的 → the deepest' },
          { q: 'Which word goes in (4)?', opts: ['themselves', 'them', 'their', 'himself'], a: 0, ev: 7, why: 'by oneself＝獨自；主詞 children → themselves' }] },
      { n: 2, title: 'Animal Records', gloss: { cheetah: '獵豹', ostrich: '鴕鳥', giraffe: '長頸鹿' }, body: ['Here are some animal records from our science class.', 'Look at the numbers and compare them.',
        'The blue whale is the biggest animal on Earth.', 'It can be about 30 meters long.', 'The giraffe is the tallest animal on land.',
        'A grown giraffe can be more than 5 meters tall.', 'The cheetah is the fastest animal on land.', 'It can run about 100 kilometers an hour for a short time.',
        'The ostrich is the biggest bird, but it cannot fly.', 'Its eggs are the biggest of all bird eggs.', 'One egg can be more than 1 kilogram.',
        'Which record is the most interesting to you?'],
        qs: [{ q: 'Which is the tallest animal on land?', opts: ['The giraffe.', 'The blue whale.', 'The ostrich.', 'The cheetah.'], a: 0, ev: 4, why: '長頸鹿是陸地上最高的動物。' },
          { q: 'How long can a blue whale be?', opts: ['About 30 meters.', 'About 5 meters.', 'About 100 meters.', 'About 3 meters.'], a: 0, ev: 3, why: '藍鯨可以長到大約 30 公尺。' },
          { q: 'What is true about the ostrich?', opts: ['It cannot fly.', 'It is the fastest animal.', 'Its eggs are very small.', 'It lives in the sea.'], a: 0, ev: 8, why: '鴕鳥是最大的鳥，可是不會飛。' },
          { q: 'How fast can a cheetah run?', opts: ['About 100 kilometers an hour.', 'About 30 kilometers an hour.', 'About 5 kilometers an hour.', 'About 1,000 kilometers an hour.'], a: 0, ev: 7, why: '獵豹短時間內每小時可以跑大約 100 公里。' }] },
      { n: 3, title: 'The Hottest Day of the Hike', body: ['Last Saturday was the hottest day of the month.', 'My class went on a hike up Lion Hill.',
        'The path was 5 kilometers long, and the sun was very strong.', "After an hour, Eric's face turned red, and he felt sick.", 'Our teacher stopped the group at once.',
        'First, she took Eric to a cool place under the biggest tree.', 'Then she gave him some water and told him to drink slowly.', 'She also put a wet towel on his head.',
        'After half an hour, Eric felt better, but he did not walk to the top.', 'His father came and took him to see a doctor.',
        'The doctor said, "Rest at home and drink a lot of water."', 'Now we always bring enough water, and we take care of ourselves on hot days.'],
        qs: [{ q: 'Why did Eric feel sick?', opts: ['The sun was very strong.', 'He ate too much.', 'He fell down.', 'The path was wet.'], a: 0, ev: 2, why: '那天太陽很大，走了一小時 Eric 就不舒服了。' },
          { q: 'What did the teacher do first?', opts: ['She took Eric to a cool place.', 'She called his father.', 'She put a towel on her head.', 'She took him to a doctor.'], a: 0, ev: 5, why: '老師先（First）帶 Eric 到大樹下涼快的地方。' },
          { q: 'What did the doctor tell Eric to do?', opts: ['Rest and drink water.', 'Walk to the top.', 'Eat more food.', 'Stay under a tree.'], a: 0, ev: 10, why: '醫生說在家休息、多喝水。' },
          { q: 'What does the class do now on hot days?', opts: ['They bring enough water.', 'They stay at home.', 'They hike faster.', 'They go to the doctor.'], a: 0, ev: 11, why: '現在大家都會帶足夠的水，熱天會照顧好自己。' }] }
    ]
  });
})();
