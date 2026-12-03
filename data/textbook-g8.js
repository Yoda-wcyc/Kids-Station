/* 📗 國二英文（八上 g8a／八下 g8b，翰林第三、四冊的順序與範圍）核心 —— E8-0 殼（2026-12-03）＋E8-1 模板（2026-12-03）。
   規格：_deploy/kids-member/docs/G8_ENGLISH_SPEC.md §2（單元對照）、§5（引擎擴充）、§9（段考模擬＝翰林 Review 1／2／3）。
   E8-1：gate／gc／lex 填好、國二模板掛到 G7.gen.*／G7.rep.*（用 G7._kit 的 need／fin／repFin…，key＝代號＋候選清單索引，規則同國一）、G7.morph 補新表。
   國一詞庫陣列（SUBJ、V、OBJ、ADV…）一個都不 push：國二新詞全放新 key（G7.lex.PT8、DAT8…）。候選清單上線後只准接尾端。
   whose／所有格代名詞（spec 的 possPron）直接用國一 G7.gen.whose／G7.rep.whose（GATE 11，國二全部可用），不另做（主對話 12/03 決定）。
   載入順序：data/textbook-g7.js 之後（要用 G7.extend）→ 本檔 → textbook-g8-words-a/b.js → textbook-g8-a1～a3、b1～b3.js → textbook-g8-listen.js → data/oral.js。
   標題、主題全部原創；versions 只放三家課次（事實性對照），查不到的寫「待核對」。單元 id、段考模擬 id 上線後不改。 */
(function (root) {
  'use strict';
  const G7 = root.G7;
  if (!G7 || !G7.extend) throw new Error('textbook-g8.js 要放在 data/textbook-g7.js 之後（需要 G7.extend）');

  // ================= 國二詞庫（新 key；全部取自教育部 2000 字＋gept/vocab/names.js）=================
  // 過去的時間點（過去進行式）：[英文, 中文, 時段 m 早上／a 下午／n 晚上／x 不限]
  const PT8 = [['at nine last night', '昨晚九點', 'n'], ['at eight last night', '昨晚八點', 'n'], ['at seven this morning', '今天早上七點', 'm'], ['at ten yesterday morning', '昨天早上十點', 'm'],
    ['at three yesterday afternoon', '昨天下午三點', 'a'], ['at that time', '那時候', 'x'], ['at this time yesterday', '昨天這個時候', 'x']];
  // rain／snow：[名詞＝原形, 過去式, 三單, 形容詞, 名詞中文, 動詞中文, 形容詞中文, 地點, 過去時間, 現在（習慣）時間]
  const SNOWP = [['on the mountain', '山上'], ['in Japan', '日本'], ['in Korea', '韓國']];
  const RAIN8 = [
    ['rain', 'rained', 'rains', 'rainy', '雨', '下雨', '雨天', G7.lex.CITY.map(([c, z]) => ['in ' + c, z]).concat([SNOWP[0]]), G7.lex.ADV.past, [['in May', '五月'], ['in June', '六月']]],
    ['snow', 'snowed', 'snows', 'snowy', '雪', '下雪', '下雪天', SNOWP, [['last winter', '去年冬天'], ['last night', '昨晚'], ['last week', '上星期']], [['in winter', '冬天']]]
  ].map(([w, past, s3, adj, z, vz, az, places, past8, pres]) => ({ w, past, s3, adj, z, vz, az, places, past8, pres }));
  // 授與動詞：[原形, 過去式, dat（to／for）, 東西 [英文, 中文, 複數 1／單數 0／null＝不出 it 句, 指著問的說法], 「給人東西」中文, 「把它給人」中文（null＝不出）]
  const DAT8 = [
    ['give', 'gave', 'to', [['a book', '一本書', 0, 'this book'], ['some flowers', '一些花', 1, 'these flowers'], ['a gift', '一份禮物', 0, 'this gift']], (r, t) => `給了${r}${t}`, (r, p) => `把${p}給了${r}`],
    ['send', 'sent', 'to', [['a postcard', '一張明信片', 0, 'this postcard'], ['a letter', '一封信', 0, 'this letter'], ['a card', '一張卡片', 0, 'this card']], (r, t) => `寄給${r}${t}`, (r, p) => `把${p}寄給${r}`],
    ['show', 'showed', 'to', [['the map', '地圖', 0, 'this map'], ['the pictures', '照片', 1, 'these pictures']], (r, t) => `給${r}看${t}`, (r, p) => `把${p}拿給${r}看`],
    ['tell', 'told', 'to', [['a story', '一個故事', null], ['a joke', '一個笑話', null]], (r, t) => `跟${r}說了${t}`, null],
    ['teach', 'taught', 'to', [['English', '英文', null], ['a song', '一首歌', null]], (r, t) => `教${r}${t}`, null],
    ['lend', 'lent', 'to', [['an umbrella', '一把傘', 0, 'this umbrella'], ['a pencil', '一枝鉛筆', 0, 'this pencil'], ['a dictionary', '一本字典', 0, 'this dictionary']], (r, t) => `借給${r}${t}`, (r, p) => `把${p}借給${r}`],
    ['buy', 'bought', 'for', [['a cake', '一個蛋糕', 0, 'this cake'], ['a cap', '一頂帽子', 0, 'this cap'], ['some flowers', '一些花', 1, 'these flowers']], (r, t) => `買了${t}給${r}`, (r, p) => `把${p}買給${r}`],
    ['make', 'made', 'for', [['a card', '一張卡片', 0, 'this card'], ['a cake', '一個蛋糕', 0, 'this cake'], ['sandwiches', '三明治', 1, 'these sandwiches']], (r, t) => `做了${t}給${r}`, (r, p) => `把${p}做給${r}`],
    ['cook', 'cooked', 'for', [['dinner', '晚餐', null], ['noodles', '麵', null]], (r, t) => `煮了${t}給${r}吃`, null],
    ['get', 'got', 'for', [['a cup of tea', '一杯茶', null], ['some water', '一些水', null]], (r, t) => `拿了${t}給${r}`, null]
  ].map(([base, past, dat, things, zh, itz]) => ({ base, past, dat, things: things.map(([en, zh2, pl, dem]) => ({ en, zh: zh2, pl, dem })), zh, itz }));
  // 收東西的人：[英文, 中文, 代名詞受格時的干擾（主格、所有格…）]
  const REC8 = [['me', '我', ['I', 'my', 'mine']], ['him', '他', ['he', 'his', "he's"]], ['her', '她', ['she', 'hers', "she's"]], ['us', '我們', ['we', 'our', 'ours']], ['them', '他們', ['they', 'their', 'theirs']],
    ['Amy', 'Amy'], ['Ben', 'Ben'], ['Grandma', '奶奶']];
  // 時間子句兩件事（a 先、b 後）：[原形, 過去式, 後面, 中文]；{pos}＝主詞的所有格
  const TC8 = [
    [['get', 'got', 'home', '回到家'], ['do', 'did', '{pos} homework', '寫功課']],
    [['eat', 'ate', 'breakfast', '吃完早餐'], ['go', 'went', 'to school', '去上學']],
    [['finish', 'finished', 'dinner', '吃完晚餐'], ['wash', 'washed', 'the dishes', '洗碗']],
    [['hear', 'heard', 'the news', '聽到消息'], ['call', 'called', 'Grandma', '打電話給奶奶']],
    [['see', 'saw', 'the dark clouds', '看到烏雲'], ['take', 'took', 'an umbrella', '帶了一把傘']],
    [['get', 'got', 'up', '起床'], ['make', 'made', 'breakfast', '做早餐']],
    [['buy', 'bought', 'the tickets', '買好票'], ['take', 'took', 'the MRT', '搭捷運']],
    [['clean', 'cleaned', '{pos} room', '打掃完房間'], ['go', 'went', 'out', '出門']],
    [['read', 'read', 'a story', '看完一個故事'], ['go', 'went', 'to bed', '上床睡覺']],
    [['brush', 'brushed', '{pos} teeth', '刷完牙'], ['go', 'went', 'to bed', '上床睡覺']]
  ].map(p => p.map(([base, past, rest, zh]) => ({ base, past, rest, zh })));

  // 長動作（進行式）＋短動作（過去式）：[原形, V-ing, 過去式, 後面, 中文]／[主詞, 原形, 過去式, 三單, V-ing, 後面, 中文, 單複數]
  const LONG8 = [['watch', 'watching', 'watched', 'TV', '看電視'], ['take', 'taking', 'took', 'a shower', '洗澡'], ['cook', 'cooking', 'cooked', 'dinner', '煮晚餐'], ['read', 'reading', 'read', 'a book', '看書'],
    ['sleep', 'sleeping', 'slept', '', '睡覺'], ['play', 'playing', 'played', 'the piano', '彈鋼琴'], ['eat', 'eating', 'ate', 'dinner', '吃晚餐'], ['clean', 'cleaning', 'cleaned', 'the kitchen', '打掃廚房'],
    ['listen', 'listening', 'listened', 'to music', '聽音樂']].map(([base, ing, past, rest, zh]) => ({ base, ing, past, rest, zh }));
  const SHORT8 = [['the phone', 'ring', 'rang', 'rings', 'ringing', '', '電話響了', 's'], ['the lights', 'go', 'went', 'goes', 'going', 'out', '燈熄了', 'p'], ['my mother', 'come', 'came', 'comes', 'coming', 'home', '我媽媽回家了', 's'],
    ['the bell', 'ring', 'rang', 'rings', 'ringing', '', '鈴聲響了', 's'], ['someone', 'knock', 'knocked', 'knocks', 'knocking', 'on the door', '有人敲門', 's'], ['the dog', 'run', 'ran', 'runs', 'running', 'into the room', '狗跑進房間', 's']]
    .map(([subj, base, past, s3, ing, rest, zh, n]) => ({ subj, base, past, s3, ing, rest, zh, n }));
  // 動詞＋補語：[原形, 三單, 過去式, comp（to／ing／both）, 中文（null＝「…完」）, 用過去式說]
  const TV8 = [['want', 'wants', 'wanted', 'to', '想要'], ['hope', 'hopes', 'hoped', 'to', '希望能'], ['plan', 'plans', 'planned', 'to', '打算'], ['decide', 'decides', 'decided', 'to', '決定', 1], ['need', 'needs', 'needed', 'to', '需要'],
    ['enjoy', 'enjoys', 'enjoyed', 'ing', '很喜歡'], ['finish', 'finishes', 'finished', 'ing', null, 1], ['keep', 'keeps', 'kept', 'ing', '一直'], ['practice', 'practices', 'practiced', 'ing', '練習'],
    ['like', 'likes', 'liked', 'both', '喜歡'], ['love', 'loves', 'loved', 'both', '很愛'], ['start', 'starts', 'started', 'both', '開始', 1], ['begin', 'begins', 'began', 'both', '開始', 1]]
    .map(([base, s3, past, comp, zh, pa]) => ({ base, s3, past, comp, zh, pa: !!pa }));
  // 活動：[原形, V-ing, 三單, 過去式, 後面, 動詞中文, 受詞中文, 能配的形容詞（V-ing 當主詞、It is…to）]
  const ACT8 = [['play', 'playing', 'plays', 'played', 'basketball', '打', '籃球', 'fun exciting'], ['swim', 'swimming', 'swims', 'swam', '', '游', '泳', 'fun easy hard'],
    ['read', 'reading', 'reads', 'read', 'books', '看', '書', 'interesting important fun'], ['draw', 'drawing', 'draws', 'drew', 'pictures', '畫', '圖', 'fun interesting'],
    ['sing', 'singing', 'sings', 'sang', 'songs', '唱', '歌', 'fun'], ['ride', 'riding', 'rides', 'rode', 'a bike', '騎', '腳踏車', 'fun easy'],
    ['write', 'writing', 'writes', 'wrote', 'stories', '寫', '故事', 'interesting hard fun'], ['learn', 'learning', 'learns', 'learned', 'English', '學', '英文', 'important interesting fun'],
    ['take', 'taking', 'takes', 'took', 'pictures', '拍', '照', 'fun interesting'], ['dance', 'dancing', 'dances', 'danced', '', '跳', '舞', 'fun hard'],
    ['play', 'playing', 'plays', 'played', 'the piano', '彈', '鋼琴', 'fun hard'], ['watch', 'watching', 'watches', 'watched', 'movies', '看', '電影', 'fun interesting'],
    ['clean', 'cleaning', 'cleans', 'cleaned', 'the room', '打掃', '房間', 'important hard'], ['cook', 'cooking', 'cooks', 'cooked', 'dinner', '煮', '晚餐', 'fun interesting hard']]
    .map(([base, ing, s3, past, rest, vz, oz, adjs]) => ({ base, ing, s3, past, rest, vz, oz, adjs: adjs.split(' ') }));
  const ADJ8 = { fun: '好玩', exciting: '刺激', easy: '簡單', hard: '難', interesting: '有趣', important: '重要' };
  // 指路：地點、地點介系詞、交通
  const PLACE8 = [['the station', '車站'], ['the bank', '銀行'], ['the post office', '郵局'], ['the hospital', '醫院'], ['the park', '公園'], ['the library', '圖書館'], ['the bookstore', '書店'],
    ['the supermarket', '超市'], ['the museum', '博物館'], ['the police station', '警察局'], ['the restaurant', '餐廳'], ['the temple', '廟']];
  const LOCP8 = [['next to', '旁邊'], ['across from', '對面'], ['near', '附近'], ['behind', '後面'], ['in front of', '前面']];
  const RIDE8 = [['a bus', 'bus', '公車'], ['the MRT', 'MRT', '捷運'], ['a taxi', 'taxi', '計程車'], ['the train', 'train', '火車']];
  // 未來時間：[英文, 中文, d 一天內／w 週／n 今晚]
  const FUT8 = [['tomorrow', '明天', 'd'], ['next week', '下星期', 'w'], ['next Sunday', '下星期日', 'w'], ['this weekend', '這個週末', 'w'], ['in two days', '兩天後', 'd'], ['tonight', '今晚', 'n']];
  // 花費：東西 [英文, 中文, 複數, 價錢範圍 NT$]、時間長度 DUR8
  const MONEY8 = [['the cap', '帽子', 0, 200, 500], ['the shoes', '鞋子', 1, 800, 2000], ['the book', '書', 0, 150, 400], ['the bag', '包包', 0, 500, 1500], ['the umbrella', '雨傘', 0, 150, 400],
    ['the cake', '蛋糕', 0, 300, 800], ['the watch', '手錶', 0, 1000, 3000]].map(([en, zh, pl, lo, hi]) => ({ en, zh, pl: !!pl, lo, hi }));
  const DUR8 = [['two hours', '兩個小時'], ['thirty minutes', '三十分鐘'], ['an hour', '一個小時'], ['twenty minutes', '二十分鐘'], ['three hours', '三個小時']];

  // 比較級、最高級（全部寫在表裡，不靠程式猜）：[原級, 比較級, 最高級, 中文]
  const CMP8 = [['tall', 'taller', 'tallest', '高'], ['short', 'shorter', 'shortest', '矮'], ['old', 'older', 'oldest', '大'], ['young', 'younger', 'youngest', '小'], ['big', 'bigger', 'biggest', '大'],
    ['small', 'smaller', 'smallest', '小'], ['cheap', 'cheaper', 'cheapest', '便宜'], ['expensive', 'more expensive', 'most expensive', '貴'], ['hot', 'hotter', 'hottest', '熱'], ['cold', 'colder', 'coldest', '冷'],
    ['good', 'better', 'best', '好'], ['bad', 'worse', 'worst', '差'], ['many', 'more', 'most', '多'], ['fast', 'faster', 'fastest', '快'], ['early', 'earlier', 'earliest', '早'], ['late', 'later', 'latest', '晚'],
    ['well', 'better', 'best', '好'], ['carefully', 'more carefully', 'most carefully', '小心']].map(([w, er, est, zh]) => ({ w, er, est, zh }));
  // 形容詞 → 副詞（-ly、y→ily、不規則 fast／hard／late／early、good→well）
  const ADVF8 = { quick: 'quickly', slow: 'slowly', careful: 'carefully', quiet: 'quietly', loud: 'loudly', beautiful: 'beautifully', happy: 'happily', easy: 'easily', good: 'well', fast: 'fast', hard: 'hard', late: 'late', early: 'early' };
  const POSP8 = { my: 'mine', your: 'yours', his: 'his', her: 'hers', our: 'ours', their: 'theirs' };
  const REFL8 = { I: 'myself', you: 'yourself', he: 'himself', she: 'herself', it: 'itself', we: 'ourselves', they: 'themselves' };
  // 連綴動詞：主詞 [英文, 中文, 單複數]、能配的動詞、形容詞 [形容詞, 副詞（干擾）, 中文]
  const LINK8 = [
    { subs: [['The soup', '這湯', 's'], ['The cake', '這個蛋糕', 's'], ['The bread', '這麵包', 's'], ['The noodles', '這碗麵', 'p'], ['The cookies', '這些餅乾', 'p']], verbs: ['smell', 'taste', 'look'],
      adjs: [['good', 'well', '很棒'], ['delicious', 'deliciously', '很美味'], ['sweet', 'sweetly', '很甜'], ['nice', 'nicely', '很不錯']] },
    { subs: 'person', verbs: ['look', 'feel'], adjs: [['tired', 'tiredly', '很累'], ['happy', 'happily', '很開心'], ['sad', 'sadly', '很難過'], ['angry', 'angrily', '很生氣']] },
    { subs: [['That', '那', 's'], ['Your idea', '你的主意', 's'], ['The music', '這音樂', 's'], ['The song', '這首歌', 's']], verbs: ['sound'],
      adjs: [['great', 'greatly', '很棒'], ['interesting', 'interestingly', '很有趣'], ['beautiful', 'beautifully', '很美'], ['nice', 'nicely', '很不錯']] }
  ];
  const LINKZ8 = { smell: '聞起來', taste: '吃起來', look: '看起來', feel: '覺得', sound: '聽起來' };
  const LIKE8 = { subs: [['The cloud', '那朵雲'], ['That rock', '那塊石頭'], ['The cake', '那個蛋糕']], nps: [['a rabbit', '兔子'], ['a bear', '熊'], ['a cat', '貓'], ['a fish', '魚'], ['a bird', '鳥'], ['a dog', '狗']] };
  const ANIMAL8 = [['elephant', '大象'], ['horse', '馬'], ['dog', '狗'], ['cat', '貓'], ['mouse', '老鼠']];   // 由大到小（常識，不另給數字）
  // 長度重量：[東西, 中文, long／tall／heavy, 單位, 最小, 最大]；單位 [符號, 單數, 複數, 中文]
  const UNITW8 = { cm: ['centimeter', 'centimeters', '公分'], m: ['meter', 'meters', '公尺'], km: ['kilometer', 'kilometers', '公里'], g: ['gram', 'grams', '公克'], kg: ['kilogram', 'kilograms', '公斤'] };
  const MEAS8 = [['the pencil', '這枝鉛筆', 'long', 'cm', 15, 19], ['the ruler', '這把尺', 'long', 'cm', 20, 30], ['the desk', '這張書桌', 'long', 'm', 1, 2], ['the river', '這條河', 'long', 'km', 20, 90],
    ['the bridge', '這座橋', 'long', 'm', 50, 99], ['the tree', '這棵樹', 'tall', 'm', 5, 20], ['the building', '這棟大樓', 'tall', 'm', 30, 99], ['the baby', '這個嬰兒', 'heavy', 'kg', 3, 5],
    ['the dog', '這隻狗', 'heavy', 'kg', 5, 30], ['the watermelon', '這顆西瓜', 'heavy', 'kg', 3, 8], ['the egg', '這顆蛋', 'heavy', 'g', 50, 70], ['the letter', '這封信', 'heavy', 'g', 10, 30]]
    .map(([en, zh, dim, u, lo, hi]) => ({ en, zh, dim, u, lo, hi }));
  // 動詞＋副詞：[原形, 三單, 中文（…得）, 能配的副詞]；副詞中文、錯的寫法（干擾）
  const VADV8 = [['run', 'runs', '跑得', 'fast quickly slowly'], ['walk', 'walks', '走得', 'slowly quickly quietly'], ['sing', 'sings', '唱得', 'well beautifully loudly'], ['dance', 'dances', '跳得', 'well beautifully'],
    ['swim', 'swims', '游得', 'fast well'], ['drive', 'drives', '開車開得', 'carefully slowly fast'], ['work', 'works', '工作得', 'hard'], ['study', 'studies', '讀書讀得', 'hard'], ['get up', 'gets up', '起得', 'early late'],
    ['talk', 'talks', '說話說得', 'loudly quietly slowly'], ['write', 'writes', '寫得', 'carefully quickly']].map(([base, s3, zh, advs]) => ({ base, s3, zh, advs: advs.split(' ') }));
  const ADVZ8 = { fast: '很快', quickly: '很快', slowly: '很慢', quietly: '很安靜', well: '很好', beautifully: '很美', loudly: '很大聲', carefully: '很小心', hard: '很努力', early: '很早', late: '很晚' };
  const ADVW8 = { fast: ['fastly', 'quick', 'fasts'], quickly: ['quick', 'quickily', 'quicks'], slowly: ['slow', 'slowily', 'slows'], quietly: ['quiet', 'quietily', 'quiets'], well: ['good', 'goodly', 'nice'],
    beautifully: ['beautiful', 'beautifuly', 'beauty'], loudly: ['loud', 'loudily', 'louds'], carefully: ['careful', 'carefuly', 'carefull'], hard: ['hardly', 'hardy', 'hards'], early: ['earlily', 'earli', 'earlys'], late: ['lately', 'latly', 'lates'] };
  // 「是一個…的人」：[形容詞, 名詞, 名詞中文, 形容詞中文]
  const DOER8 = [['fast', 'runner', '跑者', '很快的'], ['slow', 'runner', '跑者', '很慢的'], ['fast', 'swimmer', '游泳選手', '很快的'], ['good', 'swimmer', '游泳選手', '很棒的'], ['good', 'singer', '歌手', '很棒的'],
    ['good', 'dancer', '舞者', '很棒的'], ['careful', 'driver', '司機', '很小心的'], ['slow', 'driver', '司機', '很慢的'], ['hard', 'worker', '工作者', '很努力的'], ['careful', 'writer', '作家', '很小心的']];
  const ADJW8 = { fast: ['fastly', 'quickly', 'fasts'], slow: ['slowly', 'slowness', 'slows'], good: ['well', 'goodly', 'best'], careful: ['carefully', 'care', 'carefuly'], hard: ['hardly', 'hards', 'hardy'] };
  // 使役：主詞、受詞、動作（let 允許／make、have 要求）、時間
  const CAUS8 = { subs: [['My mother', '我媽媽', 's'], ['My father', '我爸爸', 's'], ['The teacher', '老師', 's'], ['My parents', '我爸媽', 'p']],
    objs: [['me', '我'], ['us', '我們'], ['him', '他'], ['her', '她'], ['my brother', '我弟弟'], ['Amy', 'Amy']],
    let: [['watch', 'watches', 'watching', 'TV', '看電視'], ['play', 'plays', 'playing', 'computer games', '玩電腦遊戲'], ['go', 'goes', 'going', 'out', '出去'], ['use', 'uses', 'using', 'the computer', '用電腦'], ['eat', 'eats', 'eating', 'ice cream', '吃冰淇淋']],
    make: [['wash', 'washes', 'washing', 'the dishes', '洗碗'], ['clean', 'cleans', 'cleaning', 'the room', '打掃房間'], ['go', 'goes', 'going', 'to bed early', '早點睡'], ['eat', 'eats', 'eating', 'vegetables', '吃蔬菜'], ['practice', 'practices', 'practicing', 'the piano', '練鋼琴']],
    pres: [['on weekends', '週末'], ['every day', '每天'], ['after dinner', '晚飯後']], past: [['last night', '昨晚'], ['yesterday', '昨天'], ['last Sunday', '上星期日']] };

  // 感官動詞：[過去式, 原形, 中文, 'v' 看／'a' 聽]；動作 [原形, V-ing, 三單, 過去式, 後面, 中文, 'v'／'a']；受詞 [英文, 中文, 主格（干擾用）]
  const PERC8 = { verbs: [['saw', 'see', '看到', 'va'], ['heard', 'hear', '聽到', 'a'], ['watched', 'watch', '看著', 'v'], ['noticed', 'notice', '注意到', 'va']],
    acts: [['sing', 'singing', 'sings', 'sang', 'in the room', '唱歌', 'a'], ['play', 'playing', 'plays', 'played', 'basketball', '打籃球', 'v'], ['cross', 'crossing', 'crosses', 'crossed', 'the street', '過馬路', 'v'],
      ['dance', 'dancing', 'dances', 'danced', 'in the park', '跳舞', 'v'], ['cry', 'crying', 'cries', 'cried', 'in the room', '哭', 'a'], ['talk', 'talking', 'talks', 'talked', 'on the phone', '講電話', 'a'], ['come', 'coming', 'comes', 'came', 'in', '進來', 'a']],
    objs: [['Amy', 'Amy', ''], ['Ben', 'Ben', ''], ['him', '他', 'he his'], ['her', '她', 'she hers'], ['them', '他們', 'they their'], ['the children', '孩子們', '']] };
  // 情態助動詞：[助動詞, 原形, 三單, V-ing, 後面, 中文]
  const MOD8 = [['must', 'be', 'is', 'being', 'quiet in the library', '在圖書館要安靜'], ['must', 'wear', 'wears', 'wearing', 'a uniform at school', '在學校穿制服'], ['must', 'stop', 'stops', 'stopping', 'at the red light', '在紅燈前停下來'],
    ['must', 'finish', 'finishes', 'finishing', 'the homework first', '先把功課寫完'], ["mustn't", 'run', 'runs', 'running', 'in the classroom', '在教室裡跑'], ["mustn't", 'eat', 'eats', 'eating', 'in the library', '在圖書館吃東西'],
    ["mustn't", 'play', 'plays', 'playing', 'with fire', '玩火'], ["mustn't", 'talk', 'talks', 'talking', 'in class', '上課講話'], ['should', 'go', 'goes', 'going', 'to bed early', '早點睡'], ['should', 'drink', 'drinks', 'drinking', 'more water', '多喝水'],
    ['should', 'eat', 'eats', 'eating', 'more vegetables', '多吃蔬菜'], ['should', 'see', 'sees', 'seeing', 'a doctor', '去看醫生'], ['should', 'take', 'takes', 'taking', 'an umbrella', '帶傘'],
    ["shouldn't", 'watch', 'watches', 'watching', 'too much TV', '看太多電視'], ["shouldn't", 'eat', 'eats', 'eating', 'too much candy', '吃太多糖果'], ["shouldn't", 'stay', 'stays', 'staying', 'up late', '熬夜']];
  const MODZ8 = { must: '必須', "mustn't": '不可以', should: '應該', "shouldn't": '不應該' };
  // if 子句：主詞、動詞（現在式）、干擾、後面、中文；主要子句 [英文, 中文]
  const IF8 = [
    { s: 'it', v: 'rains', w: ['will rain', 'rain', 'rained'], r: 'tomorrow', z: '明天下雨', m: [['we will stay home', '我們就待在家'], ['I will take an umbrella', '我就帶傘'], ['the game will stop', '比賽就會停']] },
    { s: 'it', v: 'is', w: ['will be', 'are', 'was'], r: 'sunny this weekend', z: '這週末天氣好', m: [['we will go to the beach', '我們就去海邊'], ['we will play baseball', '我們就去打棒球'], ['my family will go hiking', '我們全家就去爬山']] },
    { s: 'you', v: 'are', w: ['will be', 'is', 'were'], r: 'hungry', z: '你餓了', m: [['you can eat some bread', '你可以吃點麵包'], ['I will cook dinner for you', '我就煮晚餐給你吃']] },
    { s: 'you', v: 'study', w: ['will study', 'studies', 'studied'], r: 'hard', z: '你用功讀書', m: [['you will pass the test', '你就會考試及格'], ['your parents will be happy', '你爸媽會很開心']] },
    { s: 'Amy', v: 'comes', w: ['will come', 'come', 'came'], r: 'to the party', z: 'Amy 來派對', m: [['we will be very happy', '我們會很開心'], ['I will sing a song', '我就唱一首歌']] },
    { s: 'you', v: 'have', w: ['will have', 'has', 'had'], r: 'time', z: '你有空', m: [['please call me', '請打電話給我'], ['we can play games', '我們可以玩遊戲']] },
    { s: 'he', v: 'gets', w: ['will get', 'get', 'got'], r: 'up late', z: '他晚起', m: [['he will be late for school', '他上學就會遲到'], ['he will miss the bus', '他就會錯過公車']] },
    { s: 'they', v: 'win', w: ['will win', 'wins', 'won'], r: 'the game', z: '他們贏了比賽', m: [['they will get a prize', '他們就會得獎'], ['we will have a party', '我們就辦個派對']] }];
  // 不定代名詞：團體 [英文, 中文, 單數名詞]、述語 [複數動詞, 單數動詞, 後面, 中文]
  const IND8 = { groups: [['the students', '學生', 'student'], ['my friends', '我的朋友', 'friend'], ['my classmates', '我的同學', 'classmate']],
    preds: [['like', 'likes', 'music', '喜歡音樂'], ['play', 'plays', 'basketball', '會打籃球'], ['have', 'has', 'a dog', '有養狗'], ['live', 'lives', 'in Tainan', '住在台南'], ['go', 'goes', 'to school by bus', '搭公車上學'], ['are', 'is', 'in the classroom', '在教室裡']] };
  // though／although：a（有名字）、ap（代名詞版）、b（代名詞版）、bn（有名字）、中文兩半
  const THO8 = [['it was raining', 'it was raining', 'we played basketball', 'we played basketball', '雖然在下雨', '我們還是去打籃球'], ['Amy was tired', 'she was tired', 'she finished her homework', 'Amy finished her homework', '雖然 Amy 很累', '她還是把功課寫完了'],
    ['the test was hard', 'it was hard', 'Ben did well', 'Ben did well', '雖然考試很難', 'Ben 還是考得很好'], ['the shoes were expensive', 'they were expensive', 'my mother bought them', 'my mother bought the shoes', '雖然鞋子很貴', '我媽媽還是買了'],
    ['Tom is very tall', 'he is very tall', 'he is not good at basketball', 'Tom is not good at basketball', '雖然 Tom 很高', '他籃球卻打得不好'], ['the soup was hot', 'it was hot', 'Eric ate it quickly', 'Eric ate the soup quickly', '雖然湯很燙', 'Eric 還是很快就喝完了'],
    ['Lily was sick', 'she was sick', 'she went to school', 'Lily went to school', '雖然 Lily 生病了', '她還是去上學'], ['it was late', 'it was late', 'the children were not sleepy', 'the children were not sleepy', '雖然很晚了', '孩子們還是不睏'],
    ['Kevin is busy', 'he is busy', 'he helps his mother every day', 'Kevin helps his mother every day', '雖然 Kevin 很忙', '他還是每天幫媽媽'], ['the movie was long', 'it was long', 'Mia enjoyed it', 'Mia enjoyed the movie', '雖然電影很長', 'Mia 還是看得很開心']];
  // 附加問句：[類型, 肯定（第三人稱單數用 s3 那欄）, 否定的原形, 肯定中文, 否定中文]
  const TQ8 = [['be', 'tired', 'tired', '很累', '不累'], ['be', 'hungry', 'hungry', '很餓', '不餓'], ['be', 'busy', 'busy', '很忙', '不忙'],
    ['do', 'like music|likes music', 'like music', '喜歡音樂', '不喜歡音樂'], ['do', 'play basketball|plays basketball', 'play basketball', '會打籃球', '不打籃球'], ['do', 'get up early|gets up early', 'get up early', '很早起', '不早起'],
    ['did', 'went to the park yesterday', 'go to the park yesterday', '昨天去了公園', '昨天沒去公園'], ['did', 'watched TV last night', 'watch TV last night', '昨晚看了電視', '昨晚沒看電視'],
    ['can', 'swim', 'swim', '會游泳', '不會游泳'], ['can', 'ride a bike', 'ride a bike', '會騎腳踏車', '不會騎腳踏車'], ['will', 'come to the party tomorrow', 'come to the party tomorrow', '明天會來派對', '明天不會來派對']];
  // that 子句：[子句, 中文, 'f' 未來（hope 只配這種）／'k' 事實（know 只配這種）／'o' 看法]
  const TT8 = [['the movie is interesting', '這部電影很有趣', 'o'], ['Amy is a good student', 'Amy 是個好學生', 'o'], ['math is important', '數學很重要', 'o'], ['English is easy', '英文很簡單', 'o'],
    ['the test will be easy', '考試會很簡單', 'f'], ['it will rain tomorrow', '明天會下雨', 'f'], ['our team will win', '我們隊會贏', 'f'], ['Ben will come to the party', 'Ben 會來派對', 'f'],
    ['Taipei is a big city', '台北是個大城市', 'k'], ['the store opens at nine', '那家店九點開門', 'k'], ['Tom lives in Tainan', 'Tom 住在台南', 'k']];

  G7.extend({
    // [id, 冊, 第幾課, 本站標題（原創）, 中文主題, 三家對照 { hl 翰林, kh 康軒, ny 南一 }]；順序＝翰林第三冊、第四冊 Unit 1～6
    units: [
      ['en-g8a-u1', '八上', 1, 'Sunny Days, Rainy Days', '晴天雨天', { hl: 'U1', kh: 'L1～L2', ny: 'L1～L2（待核對）' }],
      ['en-g8a-u2', '八上', 2, 'After the Club Fair', '社團博覽會之後', { hl: 'U2', kh: 'L3（when／before／after）', ny: 'L1～L2（待核對）' }],
      ['en-g8a-u3', '八上', 3, 'What Were You Doing at Nine?', '你九點在做什麼？', { hl: 'U3', kh: 'L3', ny: 'L3（待核對）' }],
      ['en-g8a-u4', '八上', 4, 'My Dream Job', '我的夢想工作', { hl: 'U4', kh: 'L4（動名詞當主詞在 Review 2）', ny: 'L4、L5（待核對）' }],
      ['en-g8a-u5', '八上', 5, 'Which Way to the Station?', '車站怎麼走？', { hl: 'U5', kh: 'L6', ny: '第三冊沒有問路（查無）' }],
      ['en-g8a-u6', '八上', 6, 'Plans for the Weekend Market', '週末市集計畫', { hl: 'U6', kh: 'L5', ny: 'L6（花費在哪課待核對）' }],
      ['en-g8b-u1', '八下', 1, 'This Soup Smells Better', '這湯聞起來比較香', { hl: 'U1', kh: 'L1＋L3（連綴動詞）', ny: 'L1（待核對）' }],
      ['en-g8b-u2', '八下', 2, 'The Tallest Tree in the Park', '公園裡最高的樹', { hl: 'U2＋Review 1（單位）', kh: 'L2（反身代名詞在 L5）', ny: 'L2（待核對）' }],
      ['en-g8b-u3', '八下', 3, 'Let Me Do It Carefully', '讓我小心地做', { hl: 'U3', kh: 'L4（使役在 L3）', ny: 'L3（使役課次待核對）' }],
      ['en-g8b-u4', '八下', 4, 'When the Typhoon Comes', '颱風來的時候', { hl: 'U4', kh: 'L5＋L6（if）', ny: 'L6（感官課次待核對）' }],
      ['en-g8b-u5', '八下', 5, 'Most of Us Eat Breakfast', '我們大多數人都吃早餐', { hl: 'U5', kh: 'L6', ny: 'L5（待核對）' }],
      ['en-g8b-u6', '八下', 6, "It's a Great Idea, Isn't It?", '這是個好主意，不是嗎？', { hl: 'U6', kh: '第五冊 L2、L3（九上才教，可先修）', ny: '待核對' }]
    ],
    // 段考模擬＝翰林 Review 1／2／3 的範圍；'*'＝全冊（m3 的全冊複習）。kids_done.tb 的 key＝id
    mocks: [
      ['en-g8a-m1', '八上', ['en-g8a-u1', 'en-g8a-u2']], ['en-g8a-m2', '八上', ['en-g8a-u3', 'en-g8a-u4']], ['en-g8a-m3', '八上', ['en-g8a-u5', 'en-g8a-u6', '*']],
      ['en-g8b-m1', '八下', ['en-g8b-u1', 'en-g8b-u2']], ['en-g8b-m2', '八下', ['en-g8b-u3', 'en-g8b-u4']], ['en-g8b-m3', '八下', ['en-g8b-u5', 'en-g8b-u6', '*']]
    ],
    // 最早單元序號（§5-2；15＝g8a-u1 … 26＝g8b-u6）。whose、possPron 用國一的 gen.whose，不在這裡
    gate: { rainSnow: 15, dative: 15, timeClause: 16, pastProg: 17, whenWhile: 17, toVing: 18, gerundSubj: 18, itToV: 18, direction: 19, future: 20, spend: 20,
      compare: 21, asAs: 21, linking: 21, superlative: 22, reflexive: 22, units: 22, adverb: 23, advCompare: 23, causative: 23, perception: 24, modal: 24, ifClause: 24,
      indefPron: 25, though: 25, tagQ: 26, thatClause: 26 },
    // 模板代號（2 個小寫字母、不 r／q／k 開頭、不跟國一 G7._gc 和國一單元用過的 pre 撞）；key＝代號＋候選清單索引，上線後不改
    gc: { rainSnow: 'sn', dative: 'dt', timeClause: 'tc', pastProg: 'pp', whenWhile: 'wl', toVing: 'tv', gerundSubj: 'gs', itToV: 'it', direction: 'dr', future: 'fu', spend: 'sd',
      compare: 'cm', asAs: 'aa', linking: 'lk', superlative: 'su', reflexive: 'fx', units: 'un', adverb: 'av', advCompare: 'ac', causative: 'cs', perception: 'pe', modal: 'md', ifClause: 'if',
      indefPron: 'ip', though: 'tg', tagQ: 'tq', thatClause: 'tt' },
    lex: { PT8, RAIN8, SNOWP, DAT8, REC8, TC8, LONG8, SHORT8, TV8, ACT8, ADJ8, PLACE8, LOCP8, RIDE8, FUT8, MONEY8, DUR8, CMP8, LINK8, LIKE8, ANIMAL8, UNITW8, MEAS8, VADV8, DOER8, CAUS8, PERC8, MOD8, IF8, IND8, THO8, TQ8, TT8 }
  });

  // ================= 共用 =================
  const K = G7._kit, { need, fin, repFin, B, BE4, WAS4, rng, cap, uniq, subjU, qOf, beOf, wasOf, three, yn, AUXF, combos } = K;
  const L = G7.lex, M = G7.morph, gen = G7.gen, rep = G7.rep, PR = L.PRON;
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const prOf = s => s.en in PR ? s.en : s.n === 'p' ? 'they' : s.g === 'm' ? 'he' : s.g === 'f' ? 'she' : 'it';   // 主詞 → 代名詞
  const capS = w => w === 'I' ? 'I' : w;   // 句中的代名詞：只有 I 大寫
  const grownS = s => /grand|father|mother|uncle|aunt|parents/.test(s.en);
  const named = s => /^[A-Z]/.test(s.en) && !/ and /.test(s.en);   // 人名（不含 Amy and Ben）
  const sole = (w, wr) => uniq(wr).filter(x => x !== w);

  // ---- g8a-u1 rain／snow 三種說法：動詞（It rained）、名詞（There was a lot of rain）、形容詞（It was rainy）＋ Did it rain…?／How was the weather…? ----
  function rainList(o) {
    const list = [];
    RAIN8.forEach(R => R.places.forEach(([P, Pz]) => {
      R.past8.forEach(([T, Tz]) => {
        list.push({ en: `It ${R.past} ${P} ${T}.`, zh: `${Tz}${Pz}${R.vz}了。`, why: `${R.w} 當動詞；${T} 是過去 → ${R.past}`, blanks: [B('wv', R.past, [R.w, R.adj, R.w + 'ing'])], g: 'snv' });
        list.push({ en: `There was a lot of ${R.w} ${P} ${T}.`, zh: `${Tz}${Pz}下了很多${R.z}。`, why: `${R.w} 當名詞不可數：a lot of ${R.w}（不加 s），配 was`, blanks: [B('wn', R.w, [R.w + 's', R.adj, R.past]), WAS4('was')], g: 'snn' });
        list.push({ en: `It was ${R.adj} ${P} ${T}.`, zh: `${Tz}${Pz}是${R.az}。`, why: `說「是${R.az}」用形容詞 ${R.adj}（It was ${R.w}. 是錯的）`, blanks: [B('wa', R.adj, [R.w, R.past, R.s3])], g: 'sna' });
        list.push({ en: `Did it ${R.w} ${P} ${T}?`, zh: `${Tz}${Pz}有${R.vz}嗎？`, why: `${R.w} 當動詞，問過去用 Did it ${R.w}…?`, blanks: [B('do', 'Did', ['Was', 'Does', 'Is'], '問過去有沒有下雨／下雪：Did＋it＋原形')], g: 'snq', t: 'q', T, P });
        list.push({ en: `How was the weather ${P} ${T}?`, zh: `${Tz}${Pz}的天氣怎麼樣？`, why: '問過去的天氣：How was the weather…?', blanks: [WAS4('was')], g: 'snq', t: 'w', T, P, R });
      });
      R.pres.forEach(([T, Tz]) => {
        list.push({ en: `It ${R.s3} a lot ${P} ${T}.`, zh: `${Pz}${Tz}很常${R.vz}。`, why: `${R.w} 當動詞；說習慣用現在式，主詞 it → ${R.s3}`, blanks: [B('wv', R.s3, [R.w, R.adj, R.w + 'ing'])], g: 'snv' });
        list.push({ en: `There is a lot of ${R.w} ${P} ${T}.`, zh: `${Pz}${Tz}${R.z}很多。`, why: `${R.w} 當名詞不可數：a lot of ${R.w}（不加 s）`, blanks: [B('wn', R.w, [R.w + 's', R.adj, R.past])], g: 'snn' });
      });
    }));
    return list;
  }
  gen.rainSnow = o => { o = need('rainSnow', o); return fin('rainSnow', o, rainList(o), 16); };
  const WX8 = [['rainy', 'rain', '🌧️ 下雨'], ['sunny', 'sun', '☀️ 晴天'], ['cloudy', 'cloud', '☁️ 陰天'], ['windy', 'wind', '🌬️ 風很大'], ['snowy', 'snow', '❄️ 下雪']];
  rep.rainSnow = o => {
    o = need('rainSnow', o); const list = [];
    rainList(o).filter(x => x.t).forEach(x => {
      if (x.t === 'q') return list.push(...yn(x.en, 'it', 'did', 'Did it rain／snow…? 用 did 回答（rain、snow 在這裡是動詞）', '⭕ 有', '❌ 沒有'));
      WX8.filter(([a]) => a !== 'snowy' || x.R.w === 'snow').forEach(([a, n, cue]) => list.push({ q: x.en, kind: 'w', cue, en: `It was ${a}.`, wrong: [`It is ${a}.`, `It was ${n}.`, 'Yes, it was.'], why: '問過去的天氣 → It was＋形容詞（rainy、sunny…）' }));
    });
    return repFin('rainSnow', o, list, 12);
  };

  // ---- g8a-u1 授與動詞：S＋V＋人＋物 ⇄ S＋V＋物＋to／for＋人；物是 it／them 只用第二種 ----
  const datSubj = o => subjU(o).filter(s => three(s) && !(s.en in PR) && !/^the /.test(s.en));
  gen.dative = o => {
    o = need('dative', o); const list = [], r = rng('dative' + o.unit), SS = datSubj(o);
    DAT8.forEach(v => v.things.forEach(t => REC8.forEach(([R, Rz, wr]) => {
      const ok = SS.filter(s => s.en !== R && !(R === 'Grandma' && /grand/.test(s.en))), s = pick(r, ok), T = pick(r, L.ADV.past), Sz = s.zh, tail = ` ${T[0]}.`;
      const why1 = `${v.base}＋人＋物：人放前面${wr ? '，用受格 ' + R : ''}`, why2 = `${v.base} 是「${v.dat === 'to' ? '交給' : '替人做／買'}」→ ${v.base}＋物＋${v.dat}＋人`;
      const tfB = B('tf', v.dat, v.dat === 'to' ? ['at', 'in', 'on'] : ['to', 'at', 'in'], why2);
      const a = { en: `${cap(s.en)} ${v.past} ${R} ${t.en}${tail}`, zh: `${Sz}${T[1]}${v.zh(Rz, t.zh)}。`, why: why1, blanks: [wr ? B('pron', R, wr, why1) : B('v', v.past, sole(v.past, [v.base, M.s3(v.base), M.ing(v.base)]), `${T[0]} 是過去 → ${v.past}`)], g: 'dta' };
      const b = { en: `${cap(s.en)} ${v.past} ${t.en} ${v.dat} ${R}${tail}`, zh: a.zh, why: why2, blanks: [tfB], g: 'dtb' };
      a.alts = [b.en]; b.alts = [a.en]; list.push(a, b);
      if (v.itz && t.pl != null) { const p = t.pl ? 'them' : 'it'; list.push({ en: `${cap(s.en)} ${v.past} ${p} ${v.dat} ${R}${tail}`, zh: `${Sz}${T[1]}${v.itz(Rz, t.pl ? '它們' : '它')}。`, why: `物是 ${p}：只能說 ${v.base} ${p} ${v.dat}＋人（不說 ${v.base} 人 ${p}）`, blanks: [tfB], g: 'dtc' }); }
    })));
    return fin('dative', o, list, 16);
  };
  // rep：Who gave you this book? → My aunt gave it to me.（干擾＝gave me it、介系詞錯、動詞沒變過去式）
  rep.dative = o => {
    o = need('dative', o); const list = [];
    DAT8.filter(v => v.itz).forEach(v => v.things.filter(t => t.dem).forEach(t => datSubj(o).forEach(s => {
      const p = t.pl ? 'them' : 'it', S = cap(s.en), other = v.dat === 'to' ? 'for' : 'to';
      list.push({ q: `Who ${v.past} you ${t.dem}?`, kind: 'w', cue: `👤 ${s.zh}`, en: `${S} ${v.past} ${p} ${v.dat} me.`, wrong: [`${S} ${v.past} me ${p}.`, `${S} ${v.past} ${p} ${other} me.`, `${S} ${v.base} ${p} ${v.dat} me.`], why: `物是 ${p}：${v.past} ${p} ${v.dat} me（不說 ${v.past} me ${p}）` });
    })));
    return repFin('dative', o, list, 12);
  };

  // ---- g8a-u2 when／before／after 子句：兩邊都過去式、子句在前加逗號、after 接先發生的事 ----
  const tcSubj = o => subjU(o).filter(s => s.en in PR ? !['it', 'you'].includes(s.en) : named(s));
  gen.timeClause = o => {
    o = need('timeClause', o); const list = [], CJ = ['What', 'During'];
    TC8.forEach(([a, b]) => tcSubj(o).forEach(s => {
      const p = capS(prOf(s)), pos = PR[prOf(s)].pos, S = cap(s.en), A = `${a.past} ${a.rest.replace('{pos}', pos)}`, Bv = `${b.past} ${b.rest.replace('{pos}', pos)}`;
      const cue = `先${a.zh}，再${b.zh}`, aw = `after 後面接先發生的事（${a.zh}）`, bw = `before 後面接後發生的事（${b.zh}）`;
      const cj = (w, opp, why) => B('cj', w, /^[A-Z]/.test(w) ? [opp].concat(CJ) : [opp].concat(CJ.map(x => x.toLowerCase())), why, cue);
      const vb = (v, why) => B('v', v.past, sole(v.past, [v.base, M.s3(v.base), M.ing(v.base)]), why);
      const zA = `${s.zh}${a.zh}之後，${b.zh}。`, zB = `${s.zh}${b.zh}之前，${a.zh}。`;
      const f1 = { en: `After ${s.en} ${A}, ${p} ${Bv}.`, zh: zA, why: aw + '；子句在前要加逗號', blanks: [cj('After', 'Before', aw)], g: 'tca' };
      const f2 = { en: `${S} ${Bv} after ${p} ${A}.`, zh: zA, why: aw, blanks: [cj('after', 'before', aw)], g: 'tca' };
      const f3 = { en: `Before ${s.en} ${Bv}, ${p} ${A}.`, zh: zB, why: bw + '；兩邊都是過去的事 → 都用過去式', blanks: [cj('Before', 'After', bw), vb(b, '兩件事都過去了：before 子句也用過去式')], g: 'tcb' };
      const f4 = { en: `${S} ${A} before ${p} ${Bv}.`, zh: zB, why: bw, blanks: [cj('before', 'after', bw)], g: 'tcb' };
      const f5 = { en: `When ${s.en} ${A}, ${p} ${Bv}.`, zh: `${s.zh}一${a.zh}就${b.zh}。`, why: 'when 子句在前要加逗號；兩邊都用過去式', blanks: [vb(b, '兩件事都過去了 → 都用過去式')], g: 'tcw' };
      f1.alts = [f2.en]; f2.alts = [f1.en]; f3.alts = [f4.en]; f4.alts = [f3.en];
      // 先發生的是「觸發」（回到家、起床、聽到、看到）不是「事前準備」→ before 句讀起來像順序顛倒（Before I did my homework, I got home.）；洗牌後才拿掉 → key 不動
      f3.off = f4.off = ['get', 'hear', 'see', 'finish'].includes(a.base);
      // 反過來：a 是 b 的「事前準備」（吃早餐→上學、刷牙→睡覺）→ When a, b 讀起來怪；finish 是「一做完就」，留著
      f5.off = ['eat', 'buy', 'clean', 'read', 'brush'].includes(a.base);
      list.push(f1, f2, f3, f4, f5);
    }));
    return fin('timeClause', o, list, 16);
  };

  // ---- g8a-u3 過去進行式：was／were＋V-ing＋過去時間點（肯、否、問）＋ What were you doing…? ----
  // 語意限制（洗牌後才拿掉 → 不動 key）：三餐配時段、上學只配早上而且不是大人、see 不用進行式、睡覺不在早上
  const MEAL_T = { breakfast: 'mx', lunch: 'x', dinner: 'nx' };
  const offPP = (s, v, ob, t) => v.base === 'see' || !!ob && (s.en.split(' and ').includes(ob.np) || !!ob.kid && (grownS(s) || t[2] !== 'm') || ob.np in MEAL_T && !MEAL_T[ob.np].includes(t[2])) || v.base === 'sleep' && t[2] === 'm';
  function ppList(o) {
    const list = [], wh = [], r = rng('pastProg' + o.unit);
    combos(subjU(o), L.V).forEach(([s, v, ob]) => {
      const t = pick(r, PT8), oe = ob ? ' ' + ob.np : '', oz = ob ? ob.zh : '', vz = (ob && ob.vz) || (v.base === 'visit' ? '拜訪' : v.zh), off = offPP(s, v, ob, t);
      const vbl = B('v', v.ing, sole(v.ing, [v.base, v.past, v.s3]), 'was／were 後面接 V-ing＝過去那時正在做');
      const w = wasOf(s);
      list.push({ en: `${cap(s.en)} ${w} ${v.ing}${oe} ${t[0]}.`, zh: `${s.zh}${t[1]}正在${vz}${oz}。`, why: `過去某個時間正在做：${s.en} 配 ${w}＋V-ing`, blanks: [WAS4(w), vbl], g: 'ppa', off });
      list.push({ en: `${cap(s.en)} ${w} not ${v.ing}${oe} ${t[0]}.`, zh: `${s.zh}${t[1]}沒有在${vz}${oz}。`, why: `否定：${w} 後面加 not`, blanks: [WAS4(w), vbl], g: 'ppn', off });
      if (s.q) {
        const Q = qOf(s), wq = wasOf(Q);
        list.push({ en: `${cap(wq)} ${Q.en} ${v.ing}${oe} ${t[0]}?`, zh: `${Q.zh}${t[1]}正在${vz}${oz}嗎？`, why: `問句把 ${wq} 搬到前面；回答 Yes, ${Q.rp} ${AUXF.was(Q.rp).a}.`, blanks: [WAS4(cap(wq)), vbl], g: 'ppq', off, rp: Q.rp });
        wh.push({ s, Q, v, ob, oe, oz, vz, off });
      }
    });
    return { list, wh };
  }
  // What were you doing＋時間？每個主詞一個時間（決定性）
  function ppWh(o, wh) {
    const r = rng('pastProgWh' + o.unit), T = {}, qs = [];
    wh.forEach(x => {
      const t = T[x.s.en] || (T[x.s.en] = pick(r, PT8)), wq = wasOf(x.Q), q = `What ${wq} ${x.Q.en} doing ${t[0]}?`;
      qs.push(Object.assign({}, x, { q, qz: `${x.Q.zh}${t[1]}在做什麼？`, wq, off: offPP(x.s, x.v, x.ob, t) }));
    });
    return qs;
  }
  gen.pastProg = o => {
    o = need('pastProg', o); const { list, wh } = ppList(o), seen = new Set();
    ppWh(o, wh).forEach(x => { if (seen.has(x.q)) return; seen.add(x.q); list.push({ en: x.q, zh: x.qz, why: `問過去某時在做什麼：What＋${x.wq}＋主詞＋doing？`, blanks: [WAS4(x.wq)], g: 'ppw' }); });
    return fin('pastProg', o, list, 24);
  };
  rep.pastProg = o => {
    o = need('pastProg', o); const { list: L0, wh } = ppList(o), list = [];
    L0.filter(x => x.g === 'ppq').forEach(x => list.push(...yn(x.en, x.rp, 'was', 'Was／Were…? 用 was／were 回答').map(y => Object.assign(y, { off: x.off }))));
    ppWh(o, wh).forEach(x => {
      const P = x.Q.rp, w = AUXF.was(P).a, be = AUXF.be(P).a;
      list.push({ q: x.q, kind: 'w', cue: `${x.vz}${x.oz}`, en: `${cap(P)} ${w} ${x.v.ing}${x.oe}.`, wrong: [`${cap(P)} ${be} ${x.v.ing}${x.oe}.`, `${cap(P)} ${w} ${x.v.base}${x.oe}.`, `Yes, ${P} ${w}.`], why: 'What were you doing…? → I was＋V-ing', off: x.off });
    });
    return repFin('pastProg', o, list, 16);
  };

  // ---- g8a-u3 when／while：長動作 was／were＋V-ing、短動作過去式（三種寫法互為 alts）----
  gen.whenWhile = o => {
    o = need('whenWhile', o); const list = [], r = rng('whenWhile' + o.unit), SS = tcSubj(o);
    LONG8.forEach(Lg => SHORT8.forEach(sh => {
      const s = pick(r, SS), w = wasOf(s), lr = Lg.rest ? ' ' + Lg.rest : '', sr = sh.rest ? ' ' + sh.rest : '';
      const longE = `${w} ${Lg.ing}${lr}`, shortE = `${sh.subj} ${sh.past}${sr}`, zh = `${s.zh}正在${Lg.zh}的時候，${sh.zh}。`;
      const vL = B('v', Lg.ing, sole(Lg.ing, [Lg.base, Lg.past, M.s3(Lg.base)]), '長的動作（那時正在做）用 was／were＋V-ing');
      const a = { en: `${cap(s.en)} ${longE} when ${shortE}.`, zh, why: 'when 後面接短的動作（過去式）', blanks: [B('cj', 'when', ['while', 'during', 'what'], 'when＋短動作（過去式）；while 後面要接進行式'), vL], g: 'wla' };
      const b = { en: `When ${shortE}, ${s.en} ${longE}.`, zh, why: 'when 子句在前要加逗號；短的動作用過去式', blanks: [B('sv', sh.past, [sh.base, sh.s3, (sh.n === 'p' ? 'were ' : 'was ') + sh.ing], '短的動作（突然發生）用過去式，不用進行式'), WAS4(w)], g: 'wlb' };
      const c = { en: `While ${s.en} ${longE}, ${shortE}.`, zh, why: 'while 後面接長的動作（was／were＋V-ing）', blanks: [vL], g: 'wlc' };
      a.alts = [b.en, c.en]; b.alts = [a.en, c.en]; c.alts = [a.en, b.en]; list.push(a, b, c);
    }));
    return fin('whenWhile', o, list, 16);
  };

  // ---- g8a-u4 只接 to V／只接 V-ing／兩種都可（兩種都可的不考補語，考動詞形式、打字兩種都收）----
  gen.toVing = o => {
    o = need('toVing', o); const list = [], r = rng('toVing' + o.unit), SS = tcSubj(o);
    TV8.forEach(v => ACT8.forEach(a => {
      const s = pick(r, SS), th = three(s), vf = v.pa ? v.past : th ? v.s3 : v.base, rest = a.rest ? ' ' + a.rest : '', toF = `to ${a.base}`;
      const zh = `${s.zh}${v.zh === null ? `${a.vz}完${a.oz}了` : v.zh + a.vz + a.oz + (v.pa ? '了' : '')}。`, en = c => `${cap(s.en)} ${vf} ${c}${rest}.`;
      if (v.comp === 'both') {
        const vw = sole(vf, [th ? v.base : v.s3, M.ing(v.base), 'to ' + v.base]);   // 過去式句也用「主詞不一致的現在式」當干擾（started 換成 starts 對 I 來說不算錯）
        list.push({ en: en(a.ing), zh, why: `${v.base} 後面接 to＋原形或 V-ing 都可以`, blanks: [B('v', vf, vw, v.pa ? '說過去的事用過去式' : th ? '主詞第三人稱單數，動詞加 s' : '主詞不是第三人稱單數，動詞用原形')], alts: [en(toF)], g: 'tvb' });
      } else {
        const ing = v.comp === 'ing', w = ing ? a.ing : toF, why = ing ? `${v.base} 後面只接 V-ing` : `${v.base} 後面只接 to＋原形`;
        list.push({ en: en(w), zh, why, blanks: [B('cp', w, ing ? [toF, a.base, 'to ' + a.ing] : [a.ing, a.base, 'to ' + a.ing], why)], g: ing ? 'tvi' : 'tvt' });
      }
    }));
    return fin('toVing', o, list, 16);
  };

  // ---- g8a-u4 V-ing 當主詞（配單數 is）；介系詞後接 V-ing（good at、interested in、How about、Thank you for）----
  gen.gerundSubj = o => {
    o = need('gerundSubj', o); const list = [], r = rng('gerundSubj' + o.unit), SS = tcSubj(o);
    ACT8.forEach(a => {
      const rest = a.rest ? ' ' + a.rest : '', az = a.vz + a.oz, Ing = cap(a.ing), gb = B('ger', a.ing, [a.base, 'to ' + a.base, a.s3], '介系詞（at、in、about、for）後面的動詞用 V-ing');
      a.adjs.forEach(j => list.push({ en: `${Ing}${rest} is ${j}.`, zh: `${az}很${ADJ8[j]}。`, why: 'V-ing 當主詞＝一件事 → 配單數 is',
        blanks: [B('vs', Ing, sole(Ing, [cap(a.base), cap(a.s3), cap(a.past)]), '動詞要當主詞 → 改成 V-ing'), B('be', 'is', ['are', 'am', 'be'], 'V-ing 當主詞＝一件事 → 單數 is')], g: 'gss' }));
      const s = pick(r, SS), s2 = pick(r, SS);
      list.push({ en: `${cap(s.en)} ${beOf(s)} good at ${a.ing}${rest}.`, zh: `${s.zh}很會${az}。`, why: 'be good at＋V-ing＝很會…', blanks: [gb], g: 'gsp' });
      list.push({ en: `${cap(s2.en)} ${beOf(s2)} interested in ${a.ing}${rest}.`, zh: `${s2.zh}對${az}有興趣。`, why: 'be interested in＋V-ing＝對…有興趣', blanks: [gb], g: 'gsp' });
      list.push({ en: `How about ${a.ing}${rest} after school?`, zh: `放學後${az}怎麼樣？`, why: 'How about＋V-ing？＝…怎麼樣？', blanks: [gb], g: 'gsh' });
    });
    [['help', 'helping', 'helps', '幫我'], ['call', 'calling', 'calls', '打電話給我'], ['invite', 'inviting', 'invites', '邀請我']].forEach(([b, g, s3, z]) =>
      list.push({ en: `Thank you for ${g} me.`, zh: `謝謝你${z}。`, why: 'Thank you for＋V-ing', blanks: [B('ger', g, [b, 'to ' + b, s3], 'for 是介系詞，後面的動詞用 V-ing')], g: 'gst' }));
    return fin('gerundSubj', o, list, 16);
  };

  // ---- g8a-u4 It is＋形容詞＋(for 人)＋to V（＝V-ing is＋形容詞，打字兩種都收）----
  const FOR8 = [['me', '我'], ['him', '他'], ['her', '她'], ['us', '我們'], ['them', '他們'], ['children', '小孩']];
  gen.itToV = o => {
    o = need('itToV', o); const list = [], r = rng('itToV' + o.unit);
    ACT8.forEach(a => a.adjs.forEach(j => {
      const rest = a.rest ? ' ' + a.rest : '', az = a.vz + a.oz, [f, fz] = pick(r, FOR8);
      const bl = [B('to', 'to', ['for', 'of', 'at'], 'It is＋形容詞＋(for 人)＋to＋原形'), B('v', a.base, sole(a.base, [a.ing, a.s3, a.past]), 'to 後面接原形動詞')];
      list.push({ en: `It is ${j} to ${a.base}${rest}.`, zh: `${az}很${ADJ8[j]}。`, why: 'It 是虛主詞，真正的主詞是後面的 to＋原形', blanks: bl, alts: [`${cap(a.ing)}${rest} is ${j}.`], g: 'ita' });
      list.push({ en: `It is ${j} for ${f} to ${a.base}${rest}.`, zh: `對${fz}來說，${az}很${ADJ8[j]}。`, why: 'It is＋形容詞＋for＋人（受格）＋to＋原形', blanks: bl, g: 'itb' });
    }));
    return fin('itToV', o, list, 16);
  };

  // ---- g8a-u5 指路：直走幾條街、第幾個路口左右轉、在你的左右邊、地點介系詞、How can I get to…?、take a bus＝by bus ----
  // shortcut: 沒有畫格子地圖（sents 格式放不了圖）；句子和中文由同一份資料產生、方向一致，要配地圖題時再加
  gen.direction = o => {
    o = need('direction', o); const list = [], r = rng('direction' + o.unit), LR = [['left', '左', '⬅️'], ['right', '右', '➡️']], NZ = ['', '一', '兩', '三'];
    [1, 2, 3].forEach(n => LR.forEach(([d, dz, ar], k) => {
      const od = LR[1 - k][0], bk = n === 1 ? 'block' : 'blocks', dB = B('dir', d, [od, 'straight', 'go'], `${dz}轉＝turn ${d}`, `${ar} ${dz}轉`);
      list.push({ en: `Go straight ${G7.num(n)} ${bk} and turn ${d}.`, zh: `直走${NZ[n]}條街，然後${dz}轉。`, why: `${n === 1 ? '一條街 one block' : '兩條街以上 blocks（加 s）'}；${dz}轉＝turn ${d}`,
        blanks: [dB, B('bk', bk, n === 1 ? ['blocks', 'blockes', 'a block'] : ['block', 'blockes', 'a blocks'], n === 1 ? '一條街：one block' : '兩條街以上加 s', `${n} 條街`)], g: 'drg' });
      list.push({ en: `Turn ${d} at the ${G7.ord(n)} corner.`, zh: `在第${NZ[n]}個路口${dz}轉。`, why: `第 ${n} 個路口＝the ${G7.ord(n)} corner（序數）`,
        blanks: [B('ord', G7.ord(n), [G7.num(n), G7.ord(n % 3 + 1), G7.ord((n + 1) % 3 + 1)], `第 ${n} 個＝${G7.ord(n)}`, `第 ${n} 個`), dB], g: 'drt' });
    }));
    PLACE8.forEach(([p, pz]) => LR.forEach(([d, dz, ar], k) => list.push({ en: `${cap(p)} is on your ${d}.`, zh: `${pz}在你的${dz}手邊。`, why: `「在你的${dz}手邊」＝on your ${d}`,
      blanks: [B('dir', d, [LR[1 - k][0], 'hand', 'front'], `${dz}邊＝${d}`, `${ar} ${dz}邊`)], g: 'drs' })));
    PLACE8.forEach(([a, az]) => LOCP8.forEach(([p, pz], k) => {
      const [b, bz] = pick(r, PLACE8.filter(x => x[0] !== a));
      list.push({ en: `${cap(a)} is ${p} ${b}.`, zh: `${az}在${bz}${pz}。`, why: `「在…${pz}」＝${p}`, blanks: [B('prep', p, [1, 2, 3].map(i => LOCP8[(k + i) % 5][0]), `「${pz}」＝${p}`, pz)], g: 'drp' });
    }));
    PLACE8.forEach(([p, pz]) => {
      const q = m => ({ en: `How ${m} I get to ${p}?`, zh: `我要怎麼去${pz}？`, why: '問路：How can／do I get to＋地方？', blanks: [B('pp', 'to', ['at', 'in', 'on'], 'get to＋地方＝到達那裡')], g: 'drq' });
      const a = q('can'), b = q('do'); a.alts = [b.en]; b.alts = [a.en]; list.push(a, b);
    });
    tcSubj(o).forEach(s => RIDE8.forEach(([np, t, tz]) => {
      const [p, pz] = pick(r, PLACE8), th = three(s), art = np.split(' ')[0], zh = `${s.zh}搭${tz}去${pz}。`;
      const a = { en: `${cap(s.en)} ${th ? 'takes' : 'take'} ${np} to ${p}.`, zh, why: 'take＋a／the＋交通工具＝by＋交通工具', blanks: [B('art', art, ['by', 'on', 'in'], 'take 後面要 a／the＋交通工具（take bus 是錯的）')], g: 'drm' };
      const b = { en: `${cap(s.en)} ${th ? 'goes' : 'go'} to ${p} by ${t}.`, zh, why: 'by＋交通工具（不加 a／the）', blanks: [B('by', 'by', ['on', 'in', 'with'], 'by＋交通工具')], g: 'drm' };
      a.alts = [b.en]; b.alts = [a.en]; list.push(a, b);
    }));
    return fin('direction', o, list, 16);
  };

  // ---- g8a-u6 未來式：will／be going to（肯、否、問）＋ What are you going to do…? ----
  const futOff = (s, v, ob, t) => v.base === 'see' && !!ob && ob.np === 'the stars' && t[2] !== 'n' || v.base === 'sleep' && t[2] !== 'n'
    || !!ob && (s.en.split(' and ').includes(ob.np) || !!ob.kid && (grownS(s) || t[2] !== 'd') || ob.np === 'breakfast' && t[2] === 'n');
  function futList(o) {
    const list = [], wh = [], r = rng('future' + o.unit);
    combos(subjU(o), L.V).forEach(([s, v, ob]) => {
      const t = pick(r, FUT8), oe = ob ? ' ' + ob.np : '', oz = ob ? ob.zh : '', vz = (ob && ob.vz) || v.zh, off = futOff(s, v, ob, t), S = cap(s.en), T = ' ' + t[0], be = beOf(s);
      const vb = B('v', v.base, sole(v.base, [v.s3, v.ing, v.past]), 'will／be going to 後面接原形動詞');
      list.push({ en: `${S} will ${v.base}${oe}${T}.`, zh: `${s.zh}${t[1]}會${vz}${oz}。`, why: 'will＋原形動詞', blanks: [vb], g: 'fwa', off });
      list.push({ en: `${S} won't ${v.base}${oe}${T}.`, zh: `${s.zh}${t[1]}不會${vz}${oz}。`, why: "won't＝will not，後面接原形", blanks: [vb], g: 'fwn', off });
      list.push({ en: `${S} ${be} going to ${v.base}${oe}${T}.`, zh: `${s.zh}${t[1]}打算${vz}${oz}。`, why: `be going to＋原形：${s.en} 配 ${be}`, blanks: [BE4(be), vb], g: 'fga', off });
      list.push({ en: `${S} ${be} not going to ${v.base}${oe}${T}.`, zh: `${s.zh}${t[1]}不打算${vz}${oz}。`, why: `否定：${be} 後面加 not`, blanks: [BE4(be), vb], g: 'fgn', off });
      if (!s.q) return;
      const Q = qOf(s), bq = beOf(Q);
      list.push({ en: `Will ${Q.en} ${v.base}${oe}${T}?`, zh: `${Q.zh}${t[1]}會${vz}${oz}嗎？`, why: `Will＋主詞＋原形？回答 Yes, ${Q.rp} will.`, blanks: [B('wl', 'Will', ['Is', 'Are', 'Am'], 'Will＋主詞＋原形動詞'), vb], g: 'fwq', off, rp: Q.rp, t: 'w' });
      list.push({ en: `${cap(bq)} ${Q.en} going to ${v.base}${oe}${T}?`, zh: `${Q.zh}${t[1]}打算${vz}${oz}嗎？`, why: `問句把 ${bq} 搬到前面`, blanks: [BE4(cap(bq)), vb], g: 'fgq', off, rp: Q.rp, t: 'g' });
      wh.push({ s, Q, v, ob, oe, vz, oz });
    });
    return { list, wh };
  }
  function futWh(o, wh) {
    const r = rng('futureWh' + o.unit), T = {};
    return wh.map(x => { const t = T[x.s.en] || (T[x.s.en] = pick(r, FUT8)), bq = beOf(x.Q); return Object.assign({}, x, { q: `What ${bq} ${x.Q.en} going to do ${t[0]}?`, qz: `${x.Q.zh}${t[1]}打算做什麼？`, bq, off: futOff(x.s, x.v, x.ob, t) }); });
  }
  gen.future = o => {
    o = need('future', o); const { list, wh } = futList(o), seen = new Set();
    futWh(o, wh).forEach(x => { if (seen.has(x.q)) return; seen.add(x.q); list.push({ en: x.q, zh: x.qz, why: `問打算做什麼：What＋${x.bq}＋主詞＋going to do？`, blanks: [BE4(x.bq)], g: 'fqw' }); });
    return fin('future', o, list, 24);
  };
  rep.future = o => {
    o = need('future', o); const { list: L0, wh } = futList(o), list = [];
    L0.filter(x => x.t).forEach(x => {
      if (x.t === 'g') return list.push(...yn(x.en, x.rp, 'be', 'Are you going to…? 用 be 動詞回答').map(y => Object.assign(y, { off: x.off })));
      const P = x.rp, Y = `Yes, ${P} will.`, Nn = `No, ${P} won't.`, why = "Will…? 用 will／won't 回答";
      list.push({ q: x.en, kind: 'y', cue: '⭕ 會', en: Y, wrong: [`Yes, ${P} ${AUXF.do(P).a}.`, `Yes, ${P} ${AUXF.be(P).a}.`, Nn], why, off: x.off },
        { q: x.en, kind: 'n', cue: '❌ 不會', en: Nn, wrong: [`No, ${P} ${AUXF.do(P).n}.`, `No, ${P} willn't.`, Y], why, off: x.off });
    });
    futWh(o, wh).forEach(x => {
      const P = x.Q.rp, be = AUXF.be(P).a;
      list.push({ q: x.q, kind: 'w', cue: `${x.vz}${x.oz}`, en: `${cap(P)} ${be} going to ${x.v.base}${x.oe}.`, wrong: [`${cap(P)} ${be} going to ${x.v.ing}${x.oe}.`, `${cap(P)} going to ${x.v.base}${x.oe}.`, `Yes, ${P} ${be}.`], why: 'What are you going to do…? → I am going to＋原形', off: x.off });
    });
    return repFin('future', o, list, 16);
  };

  // ---- g8a-u6 花費：人 spend 錢 on 物／時間 V-ing、物 cost 人 錢、人 pay 錢 for 物、It takes 人 時間 to V（同一件事互為 alts）＋ How much／How long ----
  const objOf = s => s.en in PR ? PR[s.en].obj : s.en;
  function spendList(o) {
    const list = [], qs = [], r = rng('spend' + o.unit), SS = tcSubj(o);
    MONEY8.forEach(t => SS.forEach(s => {
      const m = t.lo + Math.round(r() * (t.hi - t.lo) / 50) * 50, O = objOf(s), z = `${s.zh}花了 ${m} 元買${t.zh}。`;
      const a = { en: `${cap(s.en)} spent NT$${m} on ${t.en}.`, zh: z, why: '人 spend 錢 on＋東西', blanks: [B('on', 'on', ['for', 'to', 'at'], 'spend 錢 on＋東西')], g: 'sdm' };
      const b = { en: `${cap(t.en)} cost ${O} NT$${m}.`, zh: z, why: '主詞是東西 → 東西 cost 人 錢（cost 的過去式還是 cost）', blanks: [B('cs', 'cost', ['spent', 'paid', 'took'], '主詞是東西 → cost')], g: 'sdm' };
      const c = { en: `${cap(s.en)} paid NT$${m} for ${t.en}.`, zh: z, why: '人 pay 錢 for＋東西（pay 的過去式 paid）', blanks: [B('pf', 'for', ['on', 'to', 'at'], 'pay 錢 for＋東西')], g: 'sdm' };
      a.alts = [b.en, c.en]; b.alts = [a.en, c.en]; c.alts = [a.en, b.en]; list.push(a, b, c);
      qs.push({ q: `How much did ${t.en} cost?`, t, m });
    }));
    ACT8.filter(a => a.base !== 'learn').forEach(a => SS.forEach(s => {   // 學英文不是幾個小時的事
      const [d, dz] = pick(r, DUR8), O = objOf(s), rest = a.rest ? ' ' + a.rest : '', z = `${s.zh}花了${dz}${a.vz}${a.oz}。`;
      const x = { en: `${cap(s.en)} spent ${d} ${a.ing}${rest}.`, zh: z, why: '人 spend 時間＋V-ing（不說 spend 時間 to V）', blanks: [B('ger', a.ing, sole(a.ing, ['to ' + a.base, a.base, a.past]), 'spend 時間＋V-ing')], g: 'sdt' };
      const y = { en: `It took ${O} ${d} to ${a.base}${rest}.`, zh: z, why: 'It takes／took＋人＋時間＋to V', blanks: [B('tk', 'took', ['spent', 'paid', 'cost'], '花時間做事：It took＋人＋時間＋to V')], g: 'sdt' };
      x.alts = [y.en]; y.alts = [x.en]; list.push(x, y);
      qs.push({ q: `How long did it take ${O} to ${a.base}${rest}?`, qz: `${s.zh}花了多久${a.vz}${a.oz}？`, s, d, dz });
    }));
    return { list, qs };
  }
  gen.spend = o => {
    o = need('spend', o); const { list, qs } = spendList(o), seen = new Set();
    qs.forEach(x => {
      if (seen.has(x.q)) return; seen.add(x.q);
      list.push(x.t ? { en: x.q, zh: `${x.t.zh}花了多少錢？`, why: '問價錢：How much did＋東西＋cost？', blanks: [B('mu', 'much', ['many', 'long', 'often'], '問多少錢 → How much')], g: 'sdq' }
        : { en: x.q, zh: x.qz, why: '問花多久：How long did it take＋人＋to V？', blanks: [B('lg', 'long', ['much', 'many', 'often'], '問多久 → How long')], g: 'sdq' });
    });
    return fin('spend', o, list, 16);
  };
  rep.spend = o => {
    o = need('spend', o); const { qs } = spendList(o), list = [];
    qs.forEach(x => {
      if (x.t) { const P = x.t.pl ? 'They' : 'It', M2 = `NT$${x.m}`; return list.push({ q: x.q, kind: 'w', cue: `💲 ${x.m} 元`, en: `${P} cost ${M2}.`, wrong: [`${P} spent ${M2}.`, `${P} paid ${M2}.`, `${P} costs ${M2}.`], why: 'How much did … cost? → It／They cost NT$…（過去式還是 cost）' }); }
      const O = x.s.en in PR ? (x.s.en === 'I' ? 'you' : PR[x.s.en].obj) : x.s.en, A = x.s.en in PR ? PR[x.s.en].obj : x.s.en;
      list.push({ q: x.q.replace(/ take \S+ to /, ` take ${O} to `), kind: 'w', cue: `⏰ ${x.dz}`, en: `It took ${A} ${x.d}.`, wrong: [`It spent ${A} ${x.d}.`, `It takes ${A} ${x.d}.`, `It took ${prOf(x.s)} ${x.d}.`], why: 'How long did it take…? → It took＋人＋時間' });
    });
    return repFin('spend', o, list, 12);
  };
  // ================= 八下 u1～u3 =================
  // morph 新表（只加新屬性，國一的不動）：比較級最高級、副詞、所有格代名詞、反身代名詞
  ['cmp', 'adv', 'possP', 'refl'].forEach(k => { if (k in M) throw new Error(`G7.morph.${k} 已經有了`); });
  M.cmp = {}; CMP8.forEach(c => { M.cmp[c.w] = [c.er, c.est]; }); M.adv = ADVF8; M.possP = POSP8; M.refl = REFL8;
  const CMPT = {}; CMP8.forEach(c => { CMPT[c.w] = c; });
  const PPL8 = L.NAMES.map(([en, g]) => ({ en, zh: en, g, n: 's' }));
  const PAIR8 = []; PPL8.forEach((a, i) => PPL8.forEach((b, j) => { if (i < j) PAIR8.push([a, b]); }));
  const TRIO8 = PPL8.map((a, i) => [a, PPL8[(i + 1) % 10], PPL8[(i + 3) % 10]]);
  const art8 = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
  const beN = x => x.pl ? 'are' : 'is';
  // 比較級干擾：原級、more＋原級（或 -er 亂加）、最高級
  const erW = c => c.w === 'many' ? ['many', 'much', 'most'] : [c.w, c.er.startsWith('more ') ? c.w.replace(/e?$/, 'er') : 'more ' + c.w, c.est];
  const estW = c => [c.er, c.w, c.est.startsWith('most ') ? c.w.replace(/e?$/, 'est') : 'most ' + c.w];
  const THAN = (why) => B('th', 'than', ['then', 'that', 'as'], why || '比較兩個：比較級＋than');
  // 身高 140～174、年齡 11～15（rng 決定、兩人不同）
  const vals = (r, k, lo, span) => { const v = []; for (let i = 0; i < Math.min(k, span); i++) { let x; do { x = lo + Math.floor(r() * span); } while (v.includes(x)); v.push(x); } return v; };
  const ATTR8 = [{ hi: 'tall', lo: 'short', u: '公分', e: '📏', lo0: 140, span: 35 }, { hi: 'old', lo: 'young', u: '歲', e: '🎂', lo0: 11, span: 5 }];
  const priceOf = (r, t) => t.lo + Math.round(r() * (t.hi - t.lo) / 50) * 50;

  // ---- g8b-u1 比較級：A is 比較級 than B（身高、年齡、價錢、動物大小、more＋名詞）＋ Who is taller, A or B? ----
  gen.compare = o => {
    o = need('compare', o); const list = [], r = rng('compare' + o.unit);
    PAIR8.forEach(([a, b]) => {
      const A = pick(r, ATTR8), [va, vb] = vals(r, 2, A.lo0, A.span), [H, Lo] = va > vb ? [a, b] : [b, a], cue = `${A.e} ${a.en} ${va} ${A.u}、${b.en} ${vb} ${A.u}`;
      const ch = CMPT[A.hi], cl = CMPT[A.lo];
      const x = { en: `${H.en} is ${ch.er} than ${Lo.en}.`, zh: `${H.en}比${Lo.en}${ch.zh}。`, why: `${H.en} 比較${ch.zh} → ${ch.er} than`, blanks: [B('cm', ch.er, erW(ch), `${ch.w} 的比較級是 ${ch.er}`, cue), THAN()], g: 'cmp' };
      const y = { en: `${Lo.en} is ${cl.er} than ${H.en}.`, zh: `${Lo.en}比${H.en}${cl.zh}。`, why: `${Lo.en} 比較${cl.zh} → ${cl.er} than`, blanks: [B('cm', cl.er, erW(cl), `${cl.w} 的比較級是 ${cl.er}`, cue), THAN()], g: 'cmp' };
      x.alts = [y.en]; y.alts = [x.en]; list.push(x, y);
      list.push({ en: `Who is ${ch.er}, ${a.en} or ${b.en}?`, zh: `${a.en}和${b.en}，誰比較${ch.zh}？`, why: '二選一問「誰比較…」：Who is 比較級, A or B?', blanks: [B('cm', ch.er, erW(ch), `${ch.w} 的比較級是 ${ch.er}`), B('or', 'or', ['and', 'than', 'but'], '二選一用 or')], g: 'cmq' });
      const [na, nb] = vals(r, 2, 2, 9), [nn, nz] = pick(r, [['books', '書'], ['pens', '筆'], ['cards', '卡片']]), [M1, M2] = na > nb ? [a, b] : [b, a];
      list.push({ en: `${M1.en} has more ${nn} than ${M2.en}.`, zh: `${M1.en}的${nz}比${M2.en}多。`, why: 'many 的比較級是 more：more＋複數名詞＋than', blanks: [B('cm', 'more', erW(CMPT.many), 'many 的比較級是 more', `${M1.en} ${Math.max(na, nb)}、${M2.en} ${Math.min(na, nb)}`), THAN()], g: 'cmm' });
    });
    MONEY8.forEach((p, i) => MONEY8.slice(i + 1).forEach(q => {
      let [vp, vq] = [priceOf(r, p), priceOf(r, q)]; if (vp === vq) vq += 50;
      const [H, Lo] = vp > vq ? [p, q] : [q, p], cue = `💲 ${p.zh} ${vp} 元、${q.zh} ${vq} 元`, ce = CMPT.expensive, cc = CMPT.cheap;
      const x = { en: `${cap(H.en)} ${beN(H)} more expensive than ${Lo.en}.`, zh: `${H.zh}比${Lo.zh}貴。`, why: '長的形容詞（expensive）比較級用 more＋原級', blanks: [B('cm', ce.er, erW(ce), 'expensive 是長字 → more expensive', cue), THAN()], g: 'cmp' };
      const y = { en: `${cap(Lo.en)} ${beN(Lo)} cheaper than ${H.en}.`, zh: `${Lo.zh}比${H.zh}便宜。`, why: '短的形容詞（cheap）比較級加 -er', blanks: [B('cm', cc.er, erW(cc), 'cheap 的比較級是 cheaper', cue), THAN()], g: 'cmp' };
      x.alts = [y.en]; y.alts = [x.en]; list.push(x, y);
    }));
    ANIMAL8.forEach(([a, az], i) => ANIMAL8.slice(i + 1).forEach(([b, bz]) => {
      const cb = CMPT.big, cs = CMPT.small;
      const x = { en: `${cap(art8(a))} is bigger than ${art8(b)}.`, zh: `${az}比${bz}大。`, why: 'big 短母音＋子音 → 雙寫 g 再加 -er：bigger', blanks: [B('cm', cb.er, erW(cb).concat('biger'), 'big 的比較級是 bigger（雙寫 g）'), THAN()], g: 'cma' };
      const y = { en: `${cap(art8(b))} is smaller than ${art8(a)}.`, zh: `${bz}比${az}小。`, why: 'small 的比較級是 smaller', blanks: [B('cm', cs.er, erW(cs), 'small 的比較級是 smaller'), THAN()], g: 'cma' };
      x.alts = [y.en]; y.alts = [x.en]; list.push(x, y);
    }));
    return fin('compare', o, list, 16);
  };

  // ---- g8b-u1 as＋原級＋as（一樣）／not as＋原級＋as（沒有…那麼）----
  gen.asAs = o => {
    o = need('asAs', o); const list = [], r = rng('asAs' + o.unit);
    const aaW = c => [c.w, c.er, c.est, c.er.startsWith('more ') ? c.w.replace(/e?$/, 'er') : 'more ' + c.w];
    const asB = B('as', 'as', ['than', 'more', 'to'], '一樣／沒有那麼：as＋原級＋as');
    const push = (S, be, c, not, zh, cue) => list.push({ en: `${S} ${be}${not ? ' not' : ''} as ${c.w} as ${zh[1]}.`, zh: zh[0], why: not ? `not as＋原級＋as＝沒有…那麼${c.zh}` : `as＋原級＋as＝一樣${c.zh}（中間用原級）`, blanks: [B('aj', c.w, aaW(c).slice(1), 'as 和 as 中間用原級', cue), asB], g: not ? 'aan' : 'aae' });
    PAIR8.forEach(([a, b]) => {
      const A = pick(r, ATTR8), c = CMPT[A.hi];
      if (r() < 0.35) { const v = vals(r, 1, A.lo0, A.span)[0]; return push(a.en, 'is', c, false, [`${a.en}和${b.en}一樣${c.zh}。`, b.en], `${A.e} 兩個都 ${v} ${A.u}`); }
      const [va, vb] = vals(r, 2, A.lo0, A.span), [H, Lo] = va > vb ? [a, b] : [b, a];
      push(Lo.en, 'is', c, true, [`${Lo.en}沒有${H.en}那麼${c.zh}。`, H.en], `${A.e} ${a.en} ${va} ${A.u}、${b.en} ${vb} ${A.u}`);
    });
    MONEY8.forEach((p, i) => MONEY8.slice(i + 1).forEach(q => {
      const vp = priceOf(r, p), vq = r() < 0.3 ? vp : priceOf(r, q) === vp ? vp + 50 : priceOf(r, q), cue = `💲 ${p.zh} ${vp} 元、${q.zh} ${vq} 元`;
      if (vp === vq) return push(cap(p.en), beN(p), CMPT.expensive, false, [`${p.zh}和${q.zh}一樣貴。`, q.en], cue);
      const [H, Lo] = vp > vq ? [p, q] : [q, p];
      push(cap(Lo.en), beN(Lo), CMPT.expensive, true, [`${Lo.zh}沒有${H.zh}那麼貴。`, H.en], cue);
    }));
    ANIMAL8.forEach(([a, az], i) => ANIMAL8.slice(i + 1).forEach(([b, bz]) => push(cap(art8(b)), 'is', CMPT.big, true, [`${bz}沒有${az}那麼大。`, art8(a)])));
    return fin('asAs', o, list, 16);
  };

  // ---- g8b-u1 連綴動詞：look／feel／smell／taste／sound＋形容詞（不是副詞）；look like＋名詞 ----
  gen.linking = o => {
    o = need('linking', o); const list = [], SS = tcSubj(o);
    const lk = (S, Sz, th, v, [j, adv, jz], off) => {
      const vf = th ? M.s3(v) : v, why = `${v} 是連綴動詞，後面接形容詞（不用副詞 ${adv}）`;
      list.push({ en: `${S} ${vf} ${j}.`, zh: `${Sz}${LINKZ8[v]}${jz}。`, why, off,
        blanks: [B('lj', j, [adv, 'like ' + j], why), B('v', vf, [th ? v : M.s3(v), M.ing(v)], th ? '主詞第三人稱單數，動詞加 s' : '主詞是複數／I／we／they，動詞用原形')], g: 'lka' });
    };
    LINK8.forEach(G => G.verbs.forEach(v => G.adjs.forEach(J => {
      if (G.subs === 'person') return SS.forEach(s => lk(cap(s.en), s.zh, three(s), v, J));
      G.subs.forEach(([S, Sz, n]) => lk(S, Sz, n === 's', v, J, J[0] === 'sweet' && !/cake|cookies/.test(S) || J[0] === 'beautiful' && /idea/.test(S) || J[0] === 'interesting' && /^That$/.test(S)));
    })));
    LIKE8.subs.forEach(([S, Sz]) => LIKE8.nps.forEach(([np, nz]) => list.push({ en: `${S} looks like ${np}.`, zh: `${Sz}看起來像${nz}。`, why: '看起來像＋名詞：look like＋名詞（look＋形容詞、look like＋名詞）', blanks: [B('lk', 'like', ['as', 'to', 'with'], 'look like＋名詞＝看起來像…')], g: 'lkl' })));
    return fin('linking', o, list, 16);
  };

  // ---- g8b-u2 最高級：the＋最高級＋of the three／in 範圍 ----
  gen.superlative = o => {
    o = need('superlative', o); const list = [], r = rng('superlative' + o.unit);
    const su = (c, cue) => B('su', c.est, estW(c), `${c.w} 的最高級是 ${c.est}，前面加 the`, cue);
    const OF = B('of', 'of', ['in', 'than', 'at'], '三個裡面：of the three（of＋一群）'), IN = B('of', 'in', ['of', 'than', 'at'], '在某個範圍裡（班上、家裡）：in＋地方／團體');
    TRIO8.forEach(T => {
      const A = pick(r, ATTR8), v = vals(r, 3, A.lo0, A.span), cue = `${A.e} ` + T.map((p, i) => `${p.en} ${v[i]}`).join('、') + ` ${A.u}`;
      const hi = T[v.indexOf(Math.max(...v))], lo = T[v.indexOf(Math.min(...v))], ch = CMPT[A.hi], cl = CMPT[A.lo];
      list.push({ en: `${hi.en} is the ${ch.est} of the three.`, zh: `三個人裡面，${hi.en}最${ch.zh}。`, why: `三個裡面最${ch.zh}：the ${ch.est} of the three`, blanks: [su(ch, cue), OF], g: 'sup' });
      list.push({ en: `${lo.en} is the ${cl.est} of the three.`, zh: `三個人裡面，${lo.en}最${cl.zh}。`, why: `三個裡面最${cl.zh}：the ${cl.est} of the three`, blanks: [su(cl, cue), OF], g: 'sup' });
    });
    PPL8.slice(0, 4).forEach((p, i) => [['tall', 'short', 'old', 'young'][i]].forEach(w => { const c = CMPT[w];   // 一個形容詞只給一個人（同一份題目不會兩個人都「班上最高」）
      list.push({ en: `${p.en} is the ${c.est} in our class.`, zh: `${p.en}是我們班最${c.zh}的。`, why: `在班上最${c.zh}：the ${c.est} in our class`, blanks: [su(c), IN], g: 'sui' }); }));
    [['My grandfather', '我爺爺', 'old'], ['My brother', '我弟弟', 'young']].forEach(([S, Sz, w]) => {
      const c = CMPT[w]; list.push({ en: `${S} is the ${c.est} in my family.`, zh: `${Sz}是我們家年紀最${c.zh}的。`, why: `在家裡最${c.zh}：the ${c.est} in my family`, blanks: [su(c), IN], g: 'sui' });
    });
    for (let i = 0; i < MONEY8.length; i++) {
      const T = [MONEY8[i], MONEY8[(i + 1) % MONEY8.length], MONEY8[(i + 3) % MONEY8.length]], v = []; T.forEach(t => { let x; do { x = priceOf(r, t); } while (v.includes(x)); v.push(x); });
      const cue = '💲 ' + T.map((p, k) => `${p.zh} ${v[k]} 元`).join('、'), hi = T[v.indexOf(Math.max(...v))], lo = T[v.indexOf(Math.min(...v))];
      list.push({ en: `${cap(hi.en)} ${beN(hi)} the most expensive of the three.`, zh: `三樣東西裡面，${hi.zh}最貴。`, why: '長的形容詞最高級：the most＋原級', blanks: [su(CMPT.expensive, cue), OF], g: 'sum' });
      list.push({ en: `${cap(lo.en)} ${beN(lo)} the cheapest of the three.`, zh: `三樣東西裡面，${lo.zh}最便宜。`, why: '短的形容詞最高級：the＋原級-est', blanks: [su(CMPT.cheap, cue), OF], g: 'sum' });
    }
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 4; j++) {
      const T = [ANIMAL8[i], ANIMAL8[j], ANIMAL8[4]], nm = T.map(t => t[1]).join('、');
      list.push({ en: `The ${T[0][0]} is the biggest of the three.`, zh: `${nm}這三種動物裡面，${T[0][1]}最大。`, why: 'big 的最高級是 biggest（雙寫 g）', blanks: [su(CMPT.big), OF], g: 'sua' });
      list.push({ en: `The ${T[2][0]} is the smallest of the three.`, zh: `${nm}這三種動物裡面，${T[2][1]}最小。`, why: 'small 的最高級是 smallest', blanks: [su(CMPT.small), OF], g: 'sua' });
    }
    return fin('superlative', o, list, 16);
  };

  // ---- g8b-u2 反身代名詞：主詞和受詞是同一個人 → -self／-selves ----
  const REFW8 = { I: ['me', 'myselves', 'yourself'], he: ['him', 'hisself', 'herself'], she: ['her', 'herselves', 'himself'], we: ['us', 'ourself', 'themselves'], they: ['them', 'theirselves', 'ourselves'] };
  const REFA8 = [['hurt {r} yesterday', '昨天弄傷了自己'], ['enjoyed {r} at the party', '在派對上玩得很開心'], ['taught {r} English', '自己學會了英文'], ['looked at {r} in the mirror', '看著鏡子裡的自己'], ['made {r} a cake', '幫自己做了一個蛋糕'], ['did it by {r}', '自己一個人做完了']];
  gen.reflexive = o => {
    o = need('reflexive', o); const list = [];
    REFA8.forEach(([a, az]) => tcSubj(o).forEach(s => {
      const P = prOf(s), rf = REFL8[P];
      list.push({ en: `${cap(s.en)} ${a.replace('{r}', rf)}.`, zh: `${s.zh}${az}。`, why: `主詞 ${s.en} 和受詞是同一個人 → ${rf}`, blanks: [B('rf', rf, REFW8[P], `${P} 的反身代名詞是 ${rf}`)], g: 'fxa' });
    }));
    list.push({ en: 'Help yourself.', zh: '請自己來，別客氣。', why: 'Help yourself.＝請自便（對一個人說）', blanks: [B('rf', 'yourself', ['you', 'yours', 'myself'], '對你說 → yourself')], g: 'fxh' });
    return fin('reflexive', o, list, 16);
  };

  // ---- g8b-u2 長度重量單位：數字＋單位（1 用單數、2 以上加 s）＋ long／tall；How long／tall／heavy…? ----
  const DIMZ8 = { long: '長', tall: '高', heavy: '重' }, UDIM8 = { cm: 'L', m: 'L', km: 'L', g: 'W', kg: 'W' };
  function unitList(o) {
    const list = [], qs = [], r = rng('units' + o.unit);
    MEAS8.forEach(x => {
      const UW = UNITW8[x.u], same = Object.keys(UNITW8).filter(u => u !== x.u && UDIM8[u] === UDIM8[x.u]), dims = Object.keys(DIMZ8).filter(d => d !== x.dim);
      vals(r, 3, x.lo, x.hi - x.lo + 1).forEach(n => {
        const k = n === 1 ? 0 : 1, uw = UW[k], tail = x.dim === 'heavy' ? '' : ' ' + x.dim, cue = `${n} ${x.u}`;
        const wrong = [UW[1 - k]].concat(same.map(u => UNITW8[u][k]));
        const bl = [B('un', uw, wrong, n === 1 ? '1 用單數，不加 s' : '2 以上的單位要加 s', cue)];
        if (x.dim !== 'heavy') bl.push(B('dm', x.dim, dims.concat('big'), `說「${DIMZ8[x.dim]}」用 ${x.dim}`));
        list.push({ en: `${cap(x.en)} is ${n} ${uw}${tail}.`, zh: `${x.zh}${DIMZ8[x.dim]} ${n} ${UW[2]}。`, why: `數字＋單位${tail ? '＋' + x.dim : ''}：${n} ${uw}${tail}`, blanks: bl, g: 'una' });
        qs.push({ x, n, uw, wrong, tail, dims, cue });
      });
      list.push({ en: `How ${x.dim} is ${x.en}?`, zh: `${x.zh}有多${DIMZ8[x.dim]}？`, why: `問多${DIMZ8[x.dim]}：How ${x.dim} is…?`, blanks: [B('dm', x.dim, dims.concat('much'), `問多${DIMZ8[x.dim]} → How ${x.dim}`)], g: 'unq' });
    });
    return { list, qs };
  }
  gen.units = o => { o = need('units', o); return fin('units', o, unitList(o).list, 16); };
  rep.units = o => {
    o = need('units', o); const list = [];
    unitList(o).qs.forEach(({ x, n, uw, wrong, tail, dims, cue }) => list.push({ q: `How ${x.dim} is ${x.en}?`, kind: 'w', cue: '📏 ' + cue, en: `It is ${n} ${uw}${tail}.`,
      wrong: [`It is ${n} ${wrong[0]}${tail}.`, `It is ${n} ${wrong[1]}${tail}.`, `It is ${n} ${uw} ${tail ? dims.find(d => d !== 'heavy') : 'long'}.`],
      why: `How ${x.dim} is…? → It is＋數字＋單位${tail ? '＋' + x.dim : ''}` }));
    return repFin('units', o, list, 12);
  };

  // ---- g8b-u3 副詞：動詞＋副詞（不是形容詞）；a＋形容詞＋名詞（不是副詞）----
  gen.adverb = o => {
    o = need('adverb', o); const list = [], r = rng('adverb' + o.unit), SS = tcSubj(o), one = SS.filter(s => three(s) || s.en === 'I');
    VADV8.forEach(v => v.advs.forEach(a => [0, 1].forEach(() => {
      const s = pick(r, SS), th = three(s), vf = th ? v.s3 : v.base;
      list.push({ en: `${cap(s.en)} ${vf} ${a}.`, zh: `${s.zh}${v.zh}${ADVZ8[a]}。`, why: `修飾動詞用副詞：${v.base} ${a}`, blanks: [B('av', a, ADVW8[a], a === 'well' ? 'good 是形容詞，副詞是 well' : /ly$/.test(a) ? `形容詞＋ly → 副詞 ${a}` : `${a} 的副詞還是 ${a}（不加 ly）`)], g: 'ava' });
    })));
    DOER8.forEach(([j, nn, nz, jz]) => [0, 1].forEach(() => {
      const s = pick(r, one), be = beOf(s);
      list.push({ en: `${cap(s.en)} ${be} a ${j} ${nn}.`, zh: `${s.zh}是一個${jz}${nz}。`, why: `修飾名詞（${nn}）用形容詞 ${j}`, blanks: [B('aj', j, ADJW8[j], `名詞前面用形容詞：a ${j} ${nn}`)], g: 'avj' });
    }));
    return fin('adverb', o, list, 16);
  };

  // ---- g8b-u3 副詞比較級、最高級：runs faster than／sings better than／drives more carefully than ----
  const ACMP8 = [['run', 'fast'], ['swim', 'fast'], ['sing', 'well'], ['dance', 'well'], ['get up', 'early'], ['get up', 'late'], ['drive', 'carefully'], ['write', 'carefully']]
    .map(([b, a]) => ({ v: VADV8.find(x => x.base === b), c: CMPT[a] }));
  gen.advCompare = o => {
    o = need('advCompare', o); const list = [], r = rng('advCompare' + o.unit);
    const acW = c => [c.w, c.er.startsWith('more ') ? 'more ' + c.w.replace(/ly$/, '') : 'more ' + c.w, c.est];
    PAIR8.forEach(([a, b]) => {
      const { v, c } = pick(r, ACMP8), [H, Lo] = r() < 0.5 ? [a, b] : [b, a];
      list.push({ en: `${H.en} ${v.s3} ${c.er} than ${Lo.en}.`, zh: `${H.en}${v.zh}比${Lo.en}${c.zh}。`, why: `副詞 ${c.w} 的比較級是 ${c.er}`, blanks: [B('ac', c.er, acW(c), c.w === 'well' ? 'well 的比較級是 better（不規則）' : c.er.startsWith('more ') ? `${c.w} 是 -ly 副詞 → more ${c.w}` : `${c.w} 的比較級是 ${c.er}`)], g: 'acc' });
    });
    TRIO8.forEach(T => {
      const { v, c } = pick(r, ACMP8), top = pick(r, T), nm = T.map(p => p.en).join('、');
      list.push({ en: `${top.en} ${v.s3} the ${c.est} of the three.`, zh: `${nm}三個人裡面，${top.en}${v.zh}最${c.zh}。`, why: `副詞 ${c.w} 的最高級是 ${c.est}`, blanks: [B('ac', c.est, estW(c).map(x => x === 'wellest' ? 'better' : x).concat(c.w === 'well' ? 'goodest' : []).filter(x => x !== c.est), `${c.w} 的最高級是 ${c.est}`)], g: 'acs' });
    });
    return fin('advCompare', o, list, 16);
  };

  // ---- g8b-u3 使役動詞：let（讓）／make（要）／have（叫）＋人＋原形動詞 ----
  gen.causative = o => {
    o = need('causative', o); const list = [], r = rng('causative' + o.unit), Cz = { let: '讓', make: '要', have: '叫' };
    const F = { let: ['lets', 'let', 'let'], make: ['makes', 'make', 'made'], have: ['has', 'have', 'had'] };
    const OPP = { let: 'make', make: 'let', have: 'let' };
    CAUS8.subs.forEach(([S, Sz, n]) => ['let', 'make', 'have'].forEach(k => CAUS8[k === 'let' ? 'let' : 'make'].forEach(([v, s3, ing, rest, az]) => ['pres', 'past'].forEach(tn => {
      const tch = /teacher/i.test(S), T = pick(r, tch ? CAUS8[tn].filter(t => /every day|yesterday/.test(t[0])) : CAUS8[tn]), [ob, obz] = pick(r, CAUS8.objs);
      const i = tn === 'past' ? 2 : n === 's' ? 0 : 1, cf = F[k][i], off = tch && /TV|ice cream|dishes|bed|out/.test(rest);
      const cw = [F[OPP[k]][i], F[k][tn === 'past' ? 0 : 1 - i]];
      list.push({ en: `${S} ${cf} ${ob} ${v} ${rest} ${T[0]}.`, zh: `${Sz}${T[1]}${Cz[k]}${obz}${az}。`, why: `${k}＋人＋原形動詞（不加 to）：${Cz[k]}某人做某事`, off,
        blanks: [B('cv', cf, cw, `「${Cz[k]}」＝${k}；${tn === 'past' ? '過去式 ' + F[k][2] : n === 's' ? '主詞單數加 s' : '主詞複數用原形'}`), B('v', v, ['to ' + v, ing, s3], `${k}＋人＋原形動詞（不加 to）`)], g: 'cs' + k[0] });
    }))));
    return fin('causative', o, list, 16);
  };
  // ================= 八下 u4～u6 =================
  const ttSubj = o => subjU(o).filter(s => s.en in PR ? s.en !== 'it' : named(s));   // 加上 you

  // ---- g8b-u4 感官動詞：see／hear／watch／notice＋受詞＋原形（整個過程）／V-ing（正在）----
  gen.perception = o => {
    o = need('perception', o); const list = [], r = rng('perception' + o.unit), SS = tcSubj(o);
    PERC8.verbs.forEach(([pv, pb, pz, sense]) => PERC8.acts.filter(a => sense.includes(a[6])).forEach(([b, ing, s3, past, rest, az]) => [0, 1].forEach(k => {
      const s = pick(r, SS), [ob, obz, wr] = pick(r, PERC8.objs.filter(x => x[0] !== s.en)), T = pick(r, L.ADV.past), w = k ? ing : b, tail = rest ? ' ' + rest : '';
      const bl = [B('v', w, ['to ' + b, s3, past], `${pb}＋受詞＋原形（看到整件事）或 V-ing（看到正在做）；不加 to`)];
      if (wr) bl.push(B('ob', ob, wr.split(' '), `${pb} 後面的人用受格 ${ob}`));
      list.push({ en: `${cap(s.en)} ${pv} ${ob} ${w}${tail} ${T[0]}.`, zh: `${s.zh}${T[1]}${pz}${obz}${k ? '正在' : ''}${az}。`, why: k ? `${pb}＋受詞＋V-ing＝看到／聽到正在做` : `${pb}＋受詞＋原形＝看到／聽到整件事`, blanks: bl, g: k ? 'pei' : 'peb' });
    })));
    return fin('perception', o, list, 16);
  };

  // ---- g8b-u4 must／mustn't／should／shouldn't＋原形；Should I…? ----
  function modList(o) {
    const list = [], qs = [], r = rng('modal' + o.unit), SS = ttSubj(o), MW = { must: ['should', "mustn't"], "mustn't": ['must', "shouldn't"], should: ['must', "shouldn't"], "shouldn't": ['should', "mustn't"] };
    MOD8.forEach(([md, b, s3, ing, rest, az]) => [0, 1].forEach(() => {
      const s = pick(r, SS), vb = B('v', b, [s3, ing, 'to ' + b], `${md} 後面接原形動詞（主詞是誰都不加 s）`);
      list.push({ en: `${cap(s.en)} ${md} ${b} ${rest}.`, zh: `${s.zh}${MODZ8[md]}${az}。`, why: `「${MODZ8[md]}」＝${md}＋原形`, blanks: [B('md', md, MW[md], `「${MODZ8[md]}」＝${md}`), vb], g: 'mda' });
      if (md === 'should' && s.q) {
        const Q = qOf(s);
        qs.push({ q: `Should ${Q.en} ${b} ${rest}?`, zh: `${Q.zh}應該${az}嗎？`, rp: Q.rp, vb, az });
      }
    }));
    return { list, qs };
  }
  gen.modal = o => {
    o = need('modal', o); const { list, qs } = modList(o);
    qs.forEach(x => list.push({ en: x.q, zh: x.zh, why: 'Should＋主詞＋原形？', blanks: [x.vb], g: 'mdq' }));
    return fin('modal', o, list, 16);
  };
  rep.modal = o => {
    o = need('modal', o); const list = [];
    modList(o).qs.forEach(x => {
      const P = x.rp, Y = `Yes, ${P} should.`, Nn = `No, ${P} shouldn't.`, why = "Should…? 用 should／shouldn't 回答";
      list.push({ q: x.q, kind: 'y', cue: `⭕ 應該${x.az}`, en: Y, wrong: [`Yes, ${P} ${AUXF.do(P).a}.`, `Yes, ${P} shoulds.`, Nn], why },
        { q: x.q, kind: 'n', cue: `❌ 不用${x.az}`, en: Nn, wrong: [`No, ${P} ${AUXF.do(P).n}.`, `No, ${P} not should.`, Y], why });
    });
    return repFin('modal', o, list, 12);
  };

  // ---- g8b-u4 if 子句：說未來的條件，if 子句用現在式、主要子句用 will／can／祈使句 ----
  gen.ifClause = o => {
    o = need('ifClause', o); const list = [];
    IF8.forEach(c => c.m.forEach(([me, mz]) => {
      const cond = `${c.s} ${c.v} ${c.r}`, zh = `如果${c.z}，${mz}。`, why = 'if 子句說未來的條件也用現在式（不用 will）';
      const bl = [B('iv', c.v, c.w, why)]; if (/ will /.test(' ' + me + ' ')) bl.push(B('wl', 'will', ['is', 'are', 'be'], '主要子句說未來：will＋原形'));
      const a = { en: `If ${cond}, ${me}.`, zh, why: why + '；if 子句在前要加逗號', blanks: bl, g: 'ifa' };
      const b = { en: `${cap(me)} if ${cond}.`, zh, why, blanks: bl.slice(0, 1), g: 'ifb' };
      a.alts = [b.en]; b.alts = [a.en]; list.push(a, b);
    }));
    return fin('ifClause', o, list, 14);
  };

  // ---- g8b-u5 不定代名詞：each／every＋單數名詞＋單數動詞、each of／one of＋複數名詞＋單數動詞、all／both／some／many／most of＋複數動詞 ----
  gen.indefPron = o => {
    o = need('indefPron', o); const list = [];
    const SGW = { Each: ['All', 'Many', 'Both'], Every: ['All', 'Most', 'Some'] }, PLW = ['Each', 'Every', 'One'];
    const QZ = { All: '全部都', Some: '有些', Many: '很多都', Most: '大部分都' };
    const vB = (vf, other, base, why) => B('v', vf, [other, base === 'are' ? 'am' : M.ing(base), base === 'are' ? 'be' : 'to ' + base], why);
    IND8.groups.forEach(([g, gz, sg]) => IND8.preds.forEach(([vp, vs, rest, pz]) => {
      ['Each', 'Every'].forEach(Q => list.push({ en: `${Q} ${sg} ${vs} ${rest}.`, zh: `每個${gz.replace('我的', '')}都${pz}。`, why: `${Q}＋單數名詞＋單數動詞`, blanks: [B('qn', Q, SGW[Q], `${Q} 後面接單數名詞`), vB(vs, vp, vp, `${Q} ${sg}＝單數 → ${vs}`)], g: 'ips' }));
      list.push({ en: `Each of ${g} ${vs} ${rest}.`, zh: `${gz}每個都${pz}。`, why: 'each of＋複數名詞，動詞還是單數', blanks: [vB(vs, vp, vp, 'each of…＝每一個 → 單數動詞')], g: 'ipe' });
      list.push({ en: `One of ${g} ${vs} ${rest}.`, zh: `${gz}裡有一個${pz}。`, why: 'one of＋複數名詞，動詞用單數（主詞是 one）', blanks: [B('qn', 'One', ['All', 'Most', 'Many'], 'one of＝其中一個'), vB(vs, vp, vp, 'one of…＝一個 → 單數動詞')], g: 'ipo' });
      Object.keys(QZ).forEach(Q => list.push({ en: `${Q} of ${g} ${vp} ${rest}.`, zh: `${gz}${QZ[Q]}${pz}。`, why: `${Q.toLowerCase()} of＋複數名詞＋複數動詞`, blanks: [B('qn', Q, PLW, `${Q.toLowerCase()} of＋複數 → 複數動詞`), vB(vp, vs, vp, `${Q.toLowerCase()} of…＝很多個 → 複數動詞 ${vp}`)], g: 'ipp' }));
    }));
    IND8.preds.filter(p => !/classroom|school/.test(p[2])).forEach(([vp, vs, rest, pz]) => list.push({ en: `Both of my parents ${vp} ${rest}.`, zh: `我爸媽兩個都${pz}。`, why: 'both＝兩個都 → 複數動詞', blanks: [B('qn', 'Both', ['Each', 'Every', 'One'], '兩個都＝both'), vB(vp, vs, vp, 'both of…＝兩個 → 複數動詞')], g: 'ipb' }));
    [['Everyone', 'likes', 'like', 'the new teacher', '每個人都喜歡新老師'], ['Everyone', 'is', 'are', 'happy today', '今天每個人都很開心'], ['Someone', 'is', 'are', 'at the door', '有人在門口'], ['Nobody', 'is', 'are', 'in the classroom', '教室裡沒有人']]
      .forEach(([Q, vs, vp, rest, z]) => list.push({ en: `${Q} ${vs} ${rest}.`, zh: z + '。', why: `${Q.toLowerCase()} 是單數 → ${vs}`, blanks: [vB(vs, vp, vp, `${Q.toLowerCase()} 當單數`)], g: 'ipn' }));
    return fin('indefPron', o, list, 16);
  };

  // ---- g8b-u5 although／though：雖然…（還是）…，不跟 but 一起用；but 版本互為 alts ----
  gen.though = o => {
    o = need('though', o); const list = [];
    THO8.forEach(([a, ap, b, bn, az, bz]) => {
      const zh = `${az}，${bz}。`, why = '中文「雖然…但是…」，英文只能用一個：although 或 but';
      const x = { en: `Although ${a}, ${b}.`, zh, why: 'Although＋子句，逗號後面直接接主要子句（不再加 but）', blanks: [B('cj', 'Although', ['But', 'So', 'Because'], why)], g: 'tga' };
      const y = { en: `${cap(bn)} although ${ap}.`, zh, why: 'although 子句放後面不用逗號', blanks: [B('cj', 'although', ['but', 'so', 'because'], why)], g: 'tgb' };
      const z = { en: `${cap(a)}, but ${b}.`, zh, why: '用 but 就不用 although', blanks: [B('cj', 'but', ['so', 'because', 'or'], '前後意思相反 → but')], g: 'tgc' };
      x.alts = [y.en, z.en]; y.alts = [x.en, z.en]; z.alts = [x.en, y.en]; list.push(x, y, z);
    });
    return fin('though', o, list, 12);
  };

  // ---- g8b-u6 附加問句：肯定句配否定附加、否定句配肯定附加；助動詞跟著前面、主詞換代名詞 ----
  const TQA8 = {
    be: (P, n) => { const a = AUXF.be(P); return { pos: a.a, neg: a.n }; }, do: P => { const a = AUXF.do(P); return { pos: a.a, neg: a.n }; },
    did: () => ({ pos: 'did', neg: "didn't" }), can: () => ({ pos: 'can', neg: "can't" }), will: () => ({ pos: 'will', neg: "won't" })
  };
  function tqList(o) {
    const list = [], SS = ttSubj(o).filter(s => s.en !== 'I');
    TQ8.forEach(([t, pos, neg, pz, nz]) => SS.forEach(s => [0, 1].forEach(ng => {
      const P = prOf(s), th = three(s), A = TQA8[t](P), S = cap(s.en);
      let st;
      if (t === 'be') st = `${S} ${ng ? A.neg : A.pos} ${pos}`;
      else if (t === 'do') st = ng ? `${S} ${A.neg} ${neg}` : `${S} ${pos.split('|')[th ? 1 : 0]}`;
      else st = ng ? `${S} ${A.neg} ${neg}` : `${S} ${t === 'did' ? pos : t + ' ' + pos}`;
      const tag = ng ? A.pos : A.neg, flip = ng ? A.neg : A.pos, other = t === 'be' ? TQA8.do(P) : TQA8.be(P), agr = t === 'be' || t === 'do' ? TQA8[t](P === 'he' || P === 'she' ? 'they' : 'he') : TQA8.do(P === 'he' || P === 'she' ? 'they' : 'he');
      const en = `${st}, ${tag} ${P}?`, bl = [B('ta', tag, [flip, ng ? other.pos : other.neg, ng ? agr.pos : agr.neg], '肯定句配否定附加問句（否定句配肯定）；助動詞跟著前面的句子')];
      if (!(s.en in PR)) bl.push(B('tp', P, [P === 'he' ? 'she' : 'he', PR[P].obj, s.en], `附加問句的主詞換成代名詞 ${P}`));
      list.push({ en, zh: `${s.zh}${ng ? nz : pz}，對吧？`, why: `${ng ? '否定句 → 肯定附加' : '肯定句 → 否定附加'}：${tag} ${P}?`, blanks: bl, g: 'tq' + t[0], t, P, pz, nz, s });
    })));
    [['There is a park near your house', "isn't", 'is', '你家附近有一座公園'], ['There are many people in the park', "aren't", 'are', '公園裡有很多人']].forEach(([st, tag, flip, z]) =>
      list.push({ en: `${st}, ${tag} there?`, zh: `${z}，對吧？`, why: 'There is／are 的附加問句：isn\'t／aren\'t there?', blanks: [B('ta', tag, [flip, "doesn't", tag === "isn't" ? "aren't" : "isn't"], 'There is → isn\'t there?')], g: 'tqt' }));
    return list;
  }
  gen.tagQ = o => { o = need('tagQ', o); return fin('tagQ', o, tqList(o), 16); };
  rep.tagQ = o => {
    o = need('tagQ', o); const list = [];
    tqList(o).filter(x => x.t).forEach(x => {
      const rp = x.P === 'you' ? 'I' : x.P, aux = x.t, why = '附加問句照事實回答：是就 Yes＋肯定、不是就 No＋否定';
      if (aux === 'will') {
        const Y = `Yes, ${rp} will.`, Nn = `No, ${rp} won't.`;
        return list.push({ q: x.en, kind: 'y', cue: `⭕ ${x.pz}`, en: Y, wrong: [`Yes, ${rp} won't.`, `Yes, ${rp} ${AUXF.do(rp).a}.`, Nn], why }, { q: x.en, kind: 'n', cue: `❌ ${x.nz}`, en: Nn, wrong: [`No, ${rp} will.`, `No, ${rp} ${AUXF.do(rp).n}.`, Y], why });
      }
      list.push(...yn(x.en, rp, aux, why, `⭕ ${x.pz}`, `❌ ${x.nz}`));
    });
    return repFin('tagQ', o, list, 12);
  };

  // ---- g8b-u6 I think／know／believe／hope (that)＋子句（that 可省略，打字兩種都收）；I don't think… ----
  gen.thatClause = o => {
    o = need('thatClause', o); const list = [], r = rng('thatClause' + o.unit), SS = tcSubj(o), VZ = { think: '覺得', believe: '相信', know: '知道', hope: '希望' };
    TT8.forEach(([c, cz, kind]) => ['think', 'believe', 'know', 'hope'].filter(v => v === 'hope' ? kind === 'f' : v === 'know' ? kind === 'k' : kind !== 'k').forEach(v => {
      const s = pick(r, SS), th = three(s), vf = th ? M.s3(v) : v, S = cap(s.en);
      const x = { en: `${S} ${vf} that ${c}.`, zh: `${s.zh}${VZ[v]}${cz}。`, why: `${v}＋that＋子句（that 可以省略）`, alts: [`${S} ${vf} ${c}.`],
        blanks: [B('tt', 'that', ['what', 'which', 'who'], '接一整句話當受詞用 that（可省略）'), B('v', vf, [th ? v : M.s3(v), M.ing(v), 'to ' + v], th ? '主詞第三人稱單數，動詞加 s' : '主詞不是第三人稱單數，動詞用原形')], g: 'tta' };
      list.push(x);
      if (v === 'think') {
        const s2 = pick(r, SS), dn = three(s2) ? "doesn't" : "don't";
        list.push({ en: `${cap(s2.en)} ${dn} think ${c}.`, zh: `${s2.zh}不覺得${cz}。`, why: "「不覺得…」英文說 don't think＋肯定句", blanks: [B('dn', dn, [dn === "don't" ? "doesn't" : "don't", "isn't", 'not'], three(s2) ? "主詞單數 → doesn't" : "don't")], g: 'ttn' });
      }
    }));
    return fin('thatClause', o, list, 14);
  };
})(typeof window !== 'undefined' ? window : globalThis);
