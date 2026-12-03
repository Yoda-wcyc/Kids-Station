/* 📘 國一英文（七上 g7a／七下 g7b）核心：G7 詞庫 lex、構詞 morph、句型模板 gen／rep、單元掛接 unit／words／listen、題數統計 count。
   規格：_deploy/kids-member/docs/G7_ENGLISH_SPEC.md §6-2（EN1）。單元包作者守則＋資料格式：data/TEXTBOOK_G7_FORMAT.md。
   載入順序（index.html）：data/textbook.js → 本檔 → textbook-g7-words-a/b.js → textbook-g7-a1～a3、b1～b3.js → textbook-g7-listen.js → data/oral.js。
   G7.unit 把單元接在 window.DATA_TEXTBOOK 後面（不改 data/textbook.js）；G7.words／G7.listen 可以比 G7.unit 早呼叫（先存，G7.unit 時合併）。
   模板產生的句子保證：主詞動詞一致、時態配時間副詞、動詞配受詞類別、a／an 照發音、頻率副詞位置、干擾選項放進去一定錯
   （test/j1-english-gen.test.js 用另一套獨立寫的檢查器逐句驗）。題號 key ＝ 前綴＋句子內容的雜湊：同一句永遠同一個 key、上線後不會變意思。
   2026-12-03 加 G7.extend（G8_ENGLISH_SPEC §5-1）：國二（data/textbook-g8.js）往後接單元／段考模擬／模板／詞庫，國一題 id、key 不變（test/j2-english.test.js 比對快照）。 */
(function (root) {
  'use strict';

  // ================= 單元表（課綱序；id 照 GRADE_SWITCH §1-1；三家對照照規格 §4）=================
  const UNITS = [
    ['en-g7a-u0', '七上', 0, 'Hello, Junior High!', '哈囉，國中！', { kh: 'Get Ready', hl: 'Starter Unit', ny: 'Starter' }],
    ['en-g7a-u1', '七上', 1, "Who's That?", '那是誰？', { kh: 'L1', hl: 'U1', ny: 'L2' }],
    ['en-g7a-u2', '七上', 2, 'What Are These?', '這些是什麼？', { kh: 'L2', hl: 'U2（前半）', ny: 'L1' }],
    ['en-g7a-u3', '七上', 3, 'Where Is My Bag?', '我的書包在哪裡？', { kh: 'L3（前半）', hl: 'U2（後半）', ny: 'L4（前半）' }],
    ['en-g7a-u4', '七上', 4, "Let's Go!", '我們走吧！', { kh: 'L3（後半）', hl: 'U3', ny: 'L3' }],
    ['en-g7a-u5', '七上', 5, 'I Can Do It', '我做得到', { kh: 'L4', hl: 'U3（只有 Can…? 徵詢）', ny: 'L6' }],
    ['en-g7a-u6', '七上', 6, 'What Are You Doing?', '你在做什麼？', { kh: 'L5', hl: 'U4', ny: 'L5' }],
    ['en-g7a-u7', '七上', 7, 'There Is a Park Near My School', '我學校附近有一座公園', { kh: 'L6', hl: 'U6', ny: 'L4（後半）' }],
    ['en-g7b-u1', '七下', 1, 'What Do You Do After School?', '你放學後做什麼？', { kh: 'L1', hl: 'U1', ny: 'L1' }],
    ['en-g7b-u2', '七下', 2, 'She Plays Every Day', '她每天都打球', { kh: 'L1（三單）', hl: 'U1（三單）', ny: 'L2' }],
    ['en-g7b-u3', '七下', 3, 'How Often?', '多久一次？', { kh: 'L2', hl: 'U2', ny: 'L5、L6' }],
    ['en-g7b-u4', '七下', 4, 'When Is Your Birthday?', '你的生日是什麼時候？', { kh: 'L3', hl: '七上 U5＋Review 3', ny: 'L3' }],
    ['en-g7b-u5', '七下', 5, 'How Much? How Many?', '多少錢？多少個？', { kh: 'L4', hl: 'U3、U4', ny: 'L4' }],
    ['en-g7b-u6', '七下', 6, 'Where Were You Yesterday?', '你昨天在哪裡？', { kh: 'L5', hl: 'U5', ny: '八上才教，可先修' }],
    ['en-g7b-u7', '七下', 7, 'What Did You Do?', '你做了什麼？', { kh: 'L6', hl: 'U6', ny: '八上才教，可先修' }]
  ].map(([id, book, no, title, themeZh, versions], i) => ({ id, book, no, i, title, themeZh, versions }));
  const IDX = {}; UNITS.forEach(u => { IDX[u.id] = u.i; });
  // 段考模擬（每冊 3 份，題目從範圍單元抽；kids_done.tb 的 key＝id）
  const MOCKS = [['en-g7a-m1', '七上', ['en-g7a-u0', 'en-g7a-u1', 'en-g7a-u2']], ['en-g7a-m2', '七上', ['en-g7a-u3', 'en-g7a-u4', 'en-g7a-u5']],
    ['en-g7a-m3', '七上', ['en-g7a-u6', 'en-g7a-u7', '*']], ['en-g7b-m1', '七下', ['en-g7b-u1', 'en-g7b-u2', 'en-g7b-u3']],
    ['en-g7b-m2', '七下', ['en-g7b-u4', 'en-g7b-u5']], ['en-g7b-m3', '七下', ['en-g7b-u6', 'en-g7b-u7', '*']]].map(([id, book, units]) => ({ id, book, units }));
  // 每個模板最早能用在哪一單元（§6-2 第 8 條：只用這單元以前教過的文法；七上不出過去式，全冊不出未來式）
  const GATE = { beMatch: 0, number: 0, possessive: 0, be: 1, who: 1, plural: 2, demo: 2, whatThis: 2, where: 3, imp: 4, lets: 4, objPron: 4, can: 5, prog: 6, time: 6,
    there: 7, howMany: 7, simple: 8, s3: 9, weather: 9, freq: 10, howGo: 10, ordinal: 11, date: 11, prepTime: 11, whose: 11, count: 12, price: 12, measure: 12,
    wasWere: 13, pastReg: 13, thereWas: 13, pastIrr: 14, ed: 13 };

  // ================= 小工具（決定性：同參數兩次產生結果一樣）=================
  const hash = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; };
  const H6 = s => hash(s).toString(36).padStart(7, '0').slice(-6);
  const rng = seed => { let a = hash(seed); return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const uniq = a => a.filter((x, i) => x != null && x !== '' && a.indexOf(x) === i);
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const NUMZ = ['零', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十'];

  // ================= 構詞 morph（規則＋例外表；詞庫的 s3／ing／past 照寫，測試比對兩邊一致）=================
  const DOUBLE = ['swim', 'run', 'jog', 'stop', 'plan', 'shop', 'sit', 'get', 'put', 'cut', 'hit', 'begin', 'drop', 'clap', 'hop', 'hug', 'nod', 'rob', 'rub', 'skip', 'win', 'dig', 'chat', 'mop', 'trip'];
  // 國一不規則過去式 60 個（規格 §6-3 g7b-u7）
  const IRR = { be: 'was', begin: 'began', bite: 'bit', blow: 'blew', break: 'broke', bring: 'brought', build: 'built', buy: 'bought', catch: 'caught', choose: 'chose',
    come: 'came', cut: 'cut', dig: 'dug', do: 'did', draw: 'drew', drink: 'drank', drive: 'drove', eat: 'ate', fall: 'fell', feed: 'fed',
    feel: 'felt', fight: 'fought', find: 'found', fly: 'flew', forget: 'forgot', get: 'got', give: 'gave', go: 'went', grow: 'grew', have: 'had',
    hear: 'heard', hide: 'hid', hit: 'hit', hold: 'held', hurt: 'hurt', keep: 'kept', know: 'knew', leave: 'left', lend: 'lent', lose: 'lost',
    make: 'made', meet: 'met', pay: 'paid', put: 'put', read: 'read', ride: 'rode', ring: 'rang', run: 'ran', say: 'said', see: 'saw',
    sell: 'sold', send: 'sent', sing: 'sang', sit: 'sat', sleep: 'slept', speak: 'spoke', stand: 'stood', swim: 'swam', take: 'took', teach: 'taught', write: 'wrote' };
  const isV = c => /[aeiou]/.test(c);
  const morph = {
    DOUBLE, IRR,
    s3(b) { if (b === 'have') return 'has'; if (b === 'be') return 'is'; if (/(s|x|z|ch|sh|o)$/.test(b)) return b + 'es'; if (/y$/.test(b) && !isV(b.slice(-2, -1))) return b.slice(0, -1) + 'ies'; return b + 's'; },
    ing(b) { if (/ie$/.test(b)) return b.slice(0, -2) + 'ying'; if (DOUBLE.includes(b)) return b + b.slice(-1) + 'ing'; if (/[^aeiou]e$/.test(b) && b !== 'be') return b.slice(0, -1) + 'ing'; return b + 'ing'; },
    past(b) { if (IRR[b]) return IRR[b]; if (DOUBLE.includes(b)) return b + b.slice(-1) + 'ed'; if (/e$/.test(b)) return b + 'd'; if (/y$/.test(b) && !isV(b.slice(-2, -1))) return b.slice(0, -1) + 'ied'; return b + 'ed'; },
    pl(n) { const ir = PL_IRR[n]; if (ir) return ir; if (/(s|x|z|ch|sh)$/.test(n) || /[^aeiou]o$/.test(n) && PL_OES.includes(n)) return n + 'es'; if (/y$/.test(n) && !isV(n.slice(-2, -1))) return n.slice(0, -1) + 'ies'; return n + 's'; },
    // 錯的寫法（給干擾選項用）：照字尾直接加，不管例外；不規則動詞套規則變化（rided、writed、maked：小孩真的會這樣寫錯）
    badPast: b => !IRR[b] ? b + 'ed' : DOUBLE.includes(b) ? b + b.slice(-1) + 'ed' : /e$/.test(b) ? b + 'd' : /y$/.test(b) && !isV(b.slice(-2, -1)) ? b.slice(0, -1) + 'ied' : b + 'ed',
    badIng: b => b + 'ing', badPl: n => [n + 's', n + 'es', n.replace(/y$/, 'ies')]
  };
  const PL_IRR = { child: 'children', man: 'men', woman: 'women', tooth: 'teeth', foot: 'feet', mouse: 'mice', sheep: 'sheep', fish: 'fish', goose: 'geese',
    knife: 'knives', leaf: 'leaves', wife: 'wives', person: 'people', deer: 'deer', ox: 'oxen' };
  const PL_OES = ['tomato', 'potato', 'hero'];

  // 數字、序數
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const num = n => n < 20 ? ONES[n] : n === 100 ? 'one hundred' : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  const ORD1 = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
  const ordW = w => ORD1[w] || (/y$/.test(w) ? w.slice(0, -1) + 'ieth' : w + 'th');
  const ord = n => { const w = num(n); const k = w.lastIndexOf('-'); return k < 0 ? ordW(w) : w.slice(0, k + 1) + ordW(w.slice(k + 1)); };
  const MONTHS = [['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30], ['October', 31], ['November', 30], ['December', 31]];
  const MONZ = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const DAYS = [['Sunday', '星期日'], ['Monday', '星期一'], ['Tuesday', '星期二'], ['Wednesday', '星期三'], ['Thursday', '星期四'], ['Friday', '星期五'], ['Saturday', '星期六']];

  // ================= 詞庫 lex（全部取自教育部 2000 字；人名、地名取自 gept/vocab/names.js）=================
  // 人稱代名詞：主格、受格、所有格、be、was、縮寫
  const PRON = {
    I: { zh: '我', p: 1, n: 's', obj: 'me', pos: 'my', be: 'am', c: "I'm" }, you: { zh: '你', p: 2, n: 's', obj: 'you', pos: 'your', be: 'are', c: "you're" },
    he: { zh: '他', p: 3, n: 's', g: 'm', obj: 'him', pos: 'his', be: 'is', c: "he's" }, she: { zh: '她', p: 3, n: 's', g: 'f', obj: 'her', pos: 'her', be: 'is', c: "she's" },
    it: { zh: '它', p: 3, n: 's', obj: 'it', pos: 'its', be: 'is', c: "it's" }, we: { zh: '我們', p: 1, n: 'p', obj: 'us', pos: 'our', be: 'are', c: "we're" },
    they: { zh: '他們', p: 3, n: 'p', obj: 'them', pos: 'their', be: 'are', c: "they're" }
  };
  const NAMES = [['Amy', 'f'], ['Ben', 'm'], ['Tom', 'm'], ['Lucy', 'f'], ['Kevin', 'm'], ['Mia', 'f'], ['Jack', 'm'], ['Lily', 'f'], ['Emma', 'f'], ['Eric', 'm']];
  const FAM = [['brother', '哥哥', 'm'], ['sister', '姊姊', 'f'], ['father', '爸爸', 'm'], ['mother', '媽媽', 'f'], ['uncle', '叔叔', 'm'], ['aunt', '阿姨', 'f'], ['grandfather', '爺爺', 'm'], ['grandmother', '奶奶', 'f']];
  // 主詞：p 人稱、n 單複數、g 性別、u 最早單元、q＝被問的時候怎麼說（my → your、I → you；null＝不拿來問）
  const sj = (en, zh, p, n, g, u, q) => ({ en, zh, p, n, g: g || null, u: u || 0, q: q === undefined ? { en, zh } : q });
  const SUBJ = [
    sj('I', '我', 1, 's', null, 0, { en: 'you', zh: '你', p: 2, n: 's', rp: 'I' }), sj('you', '你', 2, 's', null, 0, null),
    sj('he', '他', 3, 's', 'm'), sj('she', '她', 3, 's', 'f'), sj('we', '我們', 1, 'p', null, 0, null), sj('they', '他們', 3, 'p'),
    ...NAMES.map(([n, g]) => sj(n, n, 3, 's', g)),
    ...FAM.map(([w, z, g]) => sj('my ' + w, '我' + z, 3, 's', g, 1, { en: 'your ' + w, zh: '你' + z })),
    sj('my parents', '我爸媽', 3, 'p', null, 1, { en: 'your parents', zh: '你爸媽' }), sj('my friends', '我的朋友們', 3, 'p', null, 0, { en: 'your friends', zh: '你的朋友們' }),
    sj('the students', '學生們', 3, 'p'), sj('the boy', '那個男孩', 3, 's', 'm'), sj('the girl', '那個女孩', 3, 's', 'f'),
    sj('Amy and Ben', 'Amy 和 Ben', 3, 'p'), sj('Tom and Lucy', 'Tom 和 Lucy', 3, 'p')
  ];
  const three = s => s.p === 3 && s.n === 's';
  const beOf = s => s.p === 1 && s.n === 's' ? 'am' : three(s) ? 'is' : 'are';
  const wasOf = s => s.n === 's' && s.p !== 2 ? 'was' : 'were';
  // 被問的主詞（問句裡的樣子＋回答用的代名詞）
  const qOf = s => { const q = Object.assign({ p: s.p, n: s.n }, s.q); q.rp = q.rp || (q.n === 'p' ? 'they' : s.p === 2 ? 'I' : s.g === 'm' ? 'he' : s.g === 'f' ? 'she' : s.en === 'it' ? 'it' : s.en); return q; };

  // 動詞：base、s3、ing、past 都寫出來（不靠程式猜）；obj＝能配的受詞類別（null＝不及物）
  const V = [
    ['play', 'plays', 'playing', 'played', '玩', ['sport', 'instr']], ['eat', 'eats', 'eating', 'ate', '吃', ['food', 'meal']],
    ['have', 'has', 'having', 'had', '吃', ['meal']], ['drink', 'drinks', 'drinking', 'drank', '喝', ['drink']],
    ['read', 'reads', 'reading', 'read', '看', ['read']], ['write', 'writes', 'writing', 'wrote', '寫', ['write']],
    ['watch', 'watches', 'watching', 'watched', '看', ['show']], ['cook', 'cooks', 'cooking', 'cooked', '煮', ['meal']],
    ['clean', 'cleans', 'cleaning', 'cleaned', '打掃', ['room']], ['wash', 'washes', 'washing', 'washed', '洗', ['wash']],
    ['study', 'studies', 'studying', 'studied', '讀', ['subj']], ['ride', 'rides', 'riding', 'rode', '騎', ['ride']],
    ['sing', 'sings', 'singing', 'sang', '唱', ['song']], ['draw', 'draws', 'drawing', 'drew', '畫', ['pic']],
    ['fly', 'flies', 'flying', 'flew', '放', ['kite']], ['make', 'makes', 'making', 'made', '做', ['make']],
    ['buy', 'buys', 'buying', 'bought', '買', ['buy']], ['take', 'takes', 'taking', 'took', '拍', ['photo']],
    ['see', 'sees', 'seeing', 'saw', '看', ['see']], ['visit', 'visits', 'visiting', 'visited', '去看', ['person']],
    ['go', 'goes', 'going', 'went', '去', ['place']], ['come', 'comes', 'coming', 'came', '回', ['home']],
    ['listen', 'listens', 'listening', 'listened', '聽', ['music']], ['do', 'does', 'doing', 'did', '做', ['hw']],
    ['swim', 'swims', 'swimming', 'swam', '游泳', null], ['run', 'runs', 'running', 'ran', '跑步', null],
    ['dance', 'dances', 'dancing', 'danced', '跳舞', null], ['sleep', 'sleeps', 'sleeping', 'slept', '睡覺', null],
    ['jog', 'jogs', 'jogging', 'jogged', '慢跑', null]
  ].map(([base, s3, ing, past, zh, obj]) => ({ base, s3, ing, past, zh, obj, reg: !IRR[base] }));
  const VB = {}; V.forEach(v => { VB[v.base] = v; });
  // 受詞：[片語, 中文, 動詞中文(選填，蓋過動詞的), 不配的時間副詞]
  const o = (np, zh, vz, no) => ({ np, zh, vz: vz || null, no: no || [] });
  const OBJ = {
    sport: [o('basketball', '籃球', '打'), o('baseball', '棒球', '打'), o('soccer', '足球', '踢'), o('tennis', '網球', '打'), o('badminton', '羽毛球', '打'), o('volleyball', '排球', '打'), o('dodgeball', '躲避球', '打')],
    instr: [o('the piano', '鋼琴', '彈'), o('the guitar', '吉他', '彈'), o('the violin', '小提琴', '拉'), o('the drums', '鼓', '打'), o('the flute', '長笛', '吹')],
    food: [o('apples', '蘋果'), o('bananas', '香蕉'), o('eggs', '蛋'), o('bread', '麵包'), o('rice', '飯'), o('noodles', '麵'), o('sandwiches', '三明治'), o('dumplings', '水餃'), o('vegetables', '蔬菜'), o('fruit', '水果'), o('cookies', '餅乾'), o('ice cream', '冰淇淋')],
    meal: [o('breakfast', '早餐', null, ['after school', 'last night']), o('lunch', '午餐', null, ['every morning', 'after school', 'last night']), o('dinner', '晚餐', null, ['every morning'])],
    drink: [o('milk', '牛奶'), o('water', '水'), o('juice', '果汁'), o('tea', '茶')],
    read: [o('books', '書'), o('comics', '漫畫'), o('the newspaper', '報紙'), o('stories', '故事')],
    write: [o('letters', '信'), o('stories', '故事'), o('e-mails', '電子郵件')],
    show: [o('TV', '電視'), o('movies', '電影'), o('cartoons', '卡通')],
    room: [o('the classroom', '教室'), o('the kitchen', '廚房'), o('the house', '房子'), o('the bathroom', '浴室'), o('the bedroom', '臥室')],
    wash: [o('the dishes', '碗盤'), o('the car', '車子'), o('clothes', '衣服'), o('the windows', '窗戶')],
    subj: [o('English', '英文'), o('math', '數學'), o('science', '自然'), o('history', '歷史')],
    ride: [o('a bicycle', '腳踏車'), o('a horse', '馬')],
    song: [o('songs', '歌')], pic: [o('pictures', '圖')], kite: [o('kites', '風箏')],
    make: [o('cakes', '蛋糕'), o('sandwiches', '三明治'), o('cookies', '餅乾')],
    buy: [o('bread', '麵包'), o('books', '書'), o('flowers', '花'), o('fruit', '水果')],
    photo: [o('pictures', '照')], see: [o('a movie', '電影'), o('the stars', '星星', null, ['every morning', 'after school'])],
    person: NAMES.map(([n]) => o(n, n)),
    place: [o('to the park', '公園'), o('to the library', '圖書館'), o('to the zoo', '動物園'), o('to the museum', '博物館'), o('to the beach', '海邊'),
      o('to the supermarket', '超市'), o('to the bookstore', '書店'), o('to school', '學校'), o('home', '家', '回')],
    home: [o('home', '家')], music: [o('to music', '音樂'), o('to the radio', '廣播')], hw: [o('homework', '功課')]
  };
  // 語意搭配（第 3 輪）：daily＝每天一次的事（三餐、回家、上學：頻率只配 once a day、不配 last week）；kid＝只有小孩做（上學）
  OBJ.meal.forEach(x => { x.daily = 1; }); OBJ.home[0].daily = 1; OBJ.place.forEach(x => { if (x.np === 'home') x.daily = 1; if (x.np === 'to school') { x.daily = 1; x.kid = 1; } });
  // 時間副詞（依時態分組）、頻率副詞
  const ADV = {
    habit: [['every day', '每天'], ['every morning', '每天早上'], ['after school', '放學後'], ['on Sundays', '每個星期日'], ['on weekends', '週末']],
    now: [['now', '現在'], ['right now', '現在'], ['at the moment', '此刻']],
    past: [['yesterday', '昨天'], ['last night', '昨晚'], ['last week', '上星期'], ['last Sunday', '上星期日'], ['two days ago', '兩天前']]
  };
  const FREQ = [['always', '總是', 100], ['usually', '通常', 80], ['often', '常常', 60], ['sometimes', '有時候', 40], ['seldom', '很少', 10], ['never', '從不', 0]];
  // 形容詞（外表、個性、感受）：[字, 中文, 只配的性別, 最早單元, an]
  const ADJ_AGE = { old: 'e', young: 'a', cute: 'k' };
  const ADJ = [['happy', '開心'], ['tired', '累'], ['hungry', '餓'], ['busy', '忙'], ['tall', '高'], ['short', '矮'],
    ['thin', '瘦', null, 1], ['young', '年輕', null, 1], ['old', '老', null, 1, 1], ['handsome', '帥', 'm', 1], ['pretty', '漂亮', 'f', 1], ['cute', '可愛', null, 1],
    ['kind', '親切', null, 1], ['shy', '害羞', null, 1], ['friendly', '友善', null, 1], ['funny', '有趣', null, 1], ['smart', '聰明', null, 1],
    ['honest', '誠實', null, 1, 1], ['quiet', '安靜', null, 1], ['brave', '勇敢', null, 1]].map(([w, zh, g, u, an]) => ({ w, zh, g: g || null, u: u || 0, an: !!an, ages: ADJ_AGE[w] || null }));
  // 語意搭配：年紀類形容詞只配某些年紀（k 小孩、a 大人、e 長輩）；u:0 的是一時的狀態（餓、累），不放進「a ＿ 人」
  // shortcut: 主詞年紀用字面判斷，詞庫加新的家人／主詞時要跟著補
  const ageOf = s => /grand/.test(s.en) ? 'e' : /father|mother|uncle|aunt|parents/.test(s.en) ? 'a' : /^(he|she|they)$/.test(s.en) ? null : 'k';
  const kidJob = (s, j) => /^(the|your) (boy|girl)$/.test(s.en) && j.w !== 'student';   // 那個男孩不會是工人
  const fitAge = (a, ages) => !a.ages || !ages || [...ages].some(x => a.ages.includes(x));
  // ---- 語意限制（第 3 輪）：只在 fin／repFin 洗牌「之後」拿掉（x.off），候選池和亂數順序不變 → 既有句子的 key 一個都不會位移 ----
  const grown = s => /^[ae]$/.test(ageOf(s) || '');
  const kidOnly = s => /^(the|your|my) (boy|girl|students|friends)$/.test(s.en);   // 這些主詞職業只配 student
  const offAge = (s, ob, adv) => grown(s) && (!!(adv && adv[0] === 'after school') || !!(ob && ob.kid));   // 大人不「放學後」、不「上學」
  const offDaily = (v, ob, adv) => !!(adv && adv[0] === 'last week') && (!!(ob && ob.daily) || v.base === 'sleep');   // 每天的事不配 last week
  const offJob = (s, j) => j.w === 'student' ? grown(s) : kidOnly(s);
  const selfObj = (s, ob) => !!ob && s.en.split(' and ').includes(ob.np);   // Amy and Ben visit Ben
  // sleep 只配進行式和 last night（不說 Eric never sleeps.／We sleep every day.）；see 不用進行式（seeing a movie → watching）
  const offClause = (s, v, ob, adv, tense) => offAge(s, ob, adv) || offDaily(v, ob, adv) || selfObj(s, ob) || v.base === 'sleep' && tense !== 'prog' && !(tense === 'past' && adv && adv[0] === 'last night')
    || tense === 'prog' && (v.base === 'see' || v.base === 'come' && !!adv && adv[0] === 'at the moment');
  // 職業：[字, 中文, an]（複數一律 +s）
  const JOB = [['doctor', '醫生'], ['nurse', '護理師'], ['teacher', '老師'], ['student', '學生'], ['farmer', '農夫'], ['driver', '司機'], ['singer', '歌手'],
    ['engineer', '工程師', 1], ['actor', '演員', 1], ['artist', '藝術家', 1], ['writer', '作家'], ['worker', '工人'], ['dentist', '牙醫'], ['reporter', '記者'],
    ['clerk', '店員'], ['soldier', '軍人']].map(([w, zh, an]) => ({ w, zh, pl: w + 's', an: !!an }));
  // 人（a/an ADJ N、Who 問句）
  const PERSON = [['man', '男士', 'm', 'men', 'ae'], ['woman', '女士', 'f', 'women', 'ae'], ['boy', '男孩', 'm', 'boys', 'k'], ['girl', '女孩', 'f', 'girls', 'k'], ['student', '學生', null, 'students', 'k'], ['teacher', '老師', null, 'teachers', 'a']]
    .map(([w, zh, g, pl, ages]) => ({ w, zh, g, pl, ages }));
  // 可數名詞（單複數、量詞）：[單數, 複數, 中文, 量詞, an, have 可以用]
  const N = [['cat', 'cats', '貓', '隻'], ['dog', 'dogs', '狗', '隻'], ['bird', 'birds', '鳥', '隻'], ['fish', 'fish', '魚', '條'], ['rabbit', 'rabbits', '兔子', '隻'],
    ['monkey', 'monkeys', '猴子', '隻'], ['tiger', 'tigers', '老虎', '隻', 0, 0], ['lion', 'lions', '獅子', '隻', 0, 0], ['bear', 'bears', '熊', '隻', 0, 0],
    ['elephant', 'elephants', '大象', '頭', 1, 0], ['mouse', 'mice', '老鼠', '隻'], ['sheep', 'sheep', '綿羊', '隻'], ['fox', 'foxes', '狐狸', '隻', 0, 0],
    ['goose', 'geese', '鵝', '隻'], ['pen', 'pens', '筆', '枝'], ['pencil', 'pencils', '鉛筆', '枝'], ['eraser', 'erasers', '橡皮擦', '個', 1], ['ruler', 'rulers', '尺', '把'],
    ['book', 'books', '書', '本'], ['bag', 'bags', '書包', '個'], ['box', 'boxes', '箱子', '個'], ['watch', 'watches', '手錶', '支'], ['key', 'keys', '鑰匙', '把'],
    ['cup', 'cups', '杯子', '個'], ['umbrella', 'umbrellas', '雨傘', '把', 1], ['dictionary', 'dictionaries', '字典', '本'], ['knife', 'knives', '刀子', '把'],
    ['dish', 'dishes', '盤子', '個'], ['egg', 'eggs', '蛋', '顆', 1], ['apple', 'apples', '蘋果', '顆', 1], ['orange', 'oranges', '柳橙', '顆', 1],
    ['tomato', 'tomatoes', '番茄', '顆'], ['potato', 'potatoes', '馬鈴薯', '顆'], ['bus', 'buses', '公車', '輛', 0, 0], ['toy', 'toys', '玩具', '個'],
    ['baby', 'babies', '嬰兒', '個', 0, 0], ['city', 'cities', '城市', '座', 0, 0], ['child', 'children', '小孩', '個', 0, 0], ['man', 'men', '男人', '個', 0, 0],
    ['woman', 'women', '女人', '個', 0, 0], ['tooth', 'teeth', '牙齒', '顆', 0, 0], ['foot', 'feet', '腳', '隻', 0, 0], ['leaf', 'leaves', '葉子', '片', 0, 0],
    ['wife', 'wives', '太太', '位', 0, 0], ['person', 'people', '人', '個', 0, 0], ['deer', 'deer', '鹿', '隻', 0, 0], ['ox', 'oxen', '公牛', '頭', 1, 0]]
    .map(([w, pl, zh, cl, an, have]) => ({ w, pl, zh, cl, an: !!an, have: have !== 0 }));
  const NW = {}; N.forEach(x => { NW[x.w] = x; });
  // animal：中文代名詞用「牠／牠們」；point:false＝不拿來指著說 These are three ＿.（太太、腳、人、城市…）
  const ANIMAL = new Set('cat dog bird fish rabbit monkey tiger lion bear elephant mouse sheep fox goose deer ox'.split(' '));
  const NOPOINT = new Set('wife foot tooth person man woman city'.split(' '));
  N.forEach(x => { x.animal = ANIMAL.has(x.w); x.point = !NOPOINT.has(x.w); });
  const itZ = (animal, pl) => (animal ? '牠' : '它') + (pl ? '們' : '');
  // 家具（地方介系詞）：s＝平面（上、下）、c＝容器（裡、上）、d＝抽屜（只有裡）、v＝直立的（門、窗：只有旁邊、前後）
  const FURN = [['desk', '書桌', 's'], ['table', '桌子', 's'], ['chair', '椅子', 's'], ['bed', '床', 's'], ['sofa', '沙發', 's'], ['box', '箱子', 'c'], ['drawer', '抽屜', 'd'], ['door', '門', 'v'], ['window', '窗戶', 'v']]
    .map(([w, zh, t]) => ({ w, zh, t }));
  const PREP = { in: '裡面', on: '上面', under: '下面', 'next to': '旁邊', behind: '後面', 'in front of': '前面', near: '附近' };
  const PREP_OF = { s: ['on', 'under', 'next to', 'behind', 'in front of', 'near'], c: ['in', 'on', 'next to', 'behind', 'in front of'], d: ['in'], v: ['next to', 'behind', 'in front of', 'near'] };
  // 找東西用的小東西：[字, 複數, 中文, 動物]
  const THING = [['bag', 'bags', '書包'], ['book', 'books', '書'], ['pen', 'pens', '筆'], ['pencil', 'pencils', '鉛筆'], ['cat', 'cats', '貓', 1], ['dog', 'dogs', '狗', 1],
    ['ball', 'balls', '球'], ['cap', 'caps', '帽子'], ['key', 'keys', '鑰匙'], ['umbrella', 'umbrellas', '雨傘'], ['eraser', 'erasers', '橡皮擦'], ['watch', 'watches', '手錶'],
    ['cup', 'cups', '杯子'], ['shoe', 'shoes', '鞋子']].map(([w, pl, zh, an]) => ({ w, pl, zh, animal: !!an }));
  // There is／are 的地方和東西：[單數, 複數, 中文, 量詞, 可數 c／不可數 u, an]
  const LOC = [
    { en: 'in the park', q: 'in the park', zh: '公園裡', qzh: '公園裡', items: [['tree', 'trees', '樹', '棵'], ['bird', 'birds', '鳥', '隻'], ['flower', 'flowers', '花', '朵'], ['dog', 'dogs', '狗', '隻'], ['child', 'children', '小孩', '個'], ['bench', 'benches', '長椅', '張']] },
    { en: 'near my school', q: 'near your school', zh: '我學校附近', qzh: '你學校附近', items: [['park', 'parks', '公園', '座'], ['bookstore', 'bookstores', '書店', '家'], ['hospital', 'hospitals', '醫院', '家'], ['supermarket', 'supermarkets', '超市', '家'], ['library', 'libraries', '圖書館', '座'], ['museum', 'museums', '博物館', '座']] },
    { en: 'in the zoo', q: 'in the zoo', zh: '動物園裡', qzh: '動物園裡', items: [['tiger', 'tigers', '老虎', '隻'], ['lion', 'lions', '獅子', '隻'], ['monkey', 'monkeys', '猴子', '隻'], ['elephant', 'elephants', '大象', '頭', 'c', 1], ['bear', 'bears', '熊', '隻'], ['panda', 'pandas', '貓熊', '隻']] },
    { en: 'in my classroom', q: 'in your classroom', zh: '我的教室裡', qzh: '你的教室裡', items: [['desk', 'desks', '書桌', '張'], ['chair', 'chairs', '椅子', '張'], ['student', 'students', '學生', '個'], ['clock', 'clocks', '時鐘', '個'], ['window', 'windows', '窗戶', '扇'], ['computer', 'computers', '電腦', '台']] },
    { en: 'in the kitchen', q: 'in the kitchen', zh: '廚房裡', qzh: '廚房裡', items: [['milk', '', '牛奶', '', 'u'], ['bread', '', '麵包', '', 'u'], ['water', '', '水', '', 'u'], ['apple', 'apples', '蘋果', '顆', 'c', 1], ['egg', 'eggs', '蛋', '顆', 'c', 1], ['table', 'tables', '桌子', '張']] },
    { en: 'in the library', q: 'in the library', zh: '圖書館裡', qzh: '圖書館裡', items: [['book', 'books', '書', '本'], ['student', 'students', '學生', '個'], ['computer', 'computers', '電腦', '台'], ['dictionary', 'dictionaries', '字典', '本']] }
  ].map(l => Object.assign(l, { items: l.items.map(([w, pl, zh, cl, c, an]) => ({ w, pl, zh, cl, c: c || 'c', an: !!an })) }));
  // fix＝一定在那裡（不說「教室裡沒有書桌」）；chg＝隔天會變（There was／were 只用這些：不說「上星期學校附近有七座博物館」）
  const LOC_FIX = { 'in the park': 'tree', 'in my classroom': 'desk chair clock window', 'in the kitchen': 'table', 'in the library': 'book' };
  const LOC_CHG = { 'in the park': 'bird dog child flower', 'in the kitchen': 'milk bread water apple egg', 'in my classroom': 'student', 'in the library': 'student' };
  LOC.forEach(l => l.items.forEach(it => { it.fix = (LOC_FIX[l.en] || '').split(' ').includes(it.w); it.chg = (LOC_CHG[l.en] || '').split(' ').includes(it.w); }));
  // 過去式「在哪裡」
  const AT = [['at home', '在家'], ['at school', '在學校'], ['at the park', '在公園'], ['at the library', '在圖書館'], ['at the zoo', '在動物園'], ['at the beach', '在海邊'], ['in Taipei', '在台北'], ['in Tainan', '在台南']];
  const CITY = [['Taipei', '台北'], ['Tainan', '台南'], ['Taichung', '台中'], ['Kaohsiung', '高雄'], ['Hualien', '花蓮'], ['Yilan', '宜蘭']];
  // 第三欄 0＝台灣平地城市不會有（snowy 只留著當干擾選項）
  const WEATHER = [['sunny', '是晴天'], ['rainy', '下雨'], ['cloudy', '是陰天'], ['windy', '風很大'], ['snowy', '下雪', 0], ['hot', '很熱'], ['cold', '很冷'], ['warm', '很溫暖'], ['cool', '很涼爽']];
  const TRANS = [['bus', '搭公車'], ['car', '坐車'], ['train', '搭火車'], ['taxi', '搭計程車'], ['MRT', '搭捷運'], ['bicycle', '騎腳踏車']];

  const lex = { UNITS, MOCKS, GATE, PRON, NAMES, FAM, SUBJ, V, OBJ, ADV, FREQ, ADJ, JOB, PERSON, N, FURN, PREP, PREP_OF, THING, LOC, AT, CITY, WEATHER, TRANS, MONTHS, MONZ, DAYS };

  // ================= 句子、空格、回答的共用組裝 =================
  // 空格：答案放第一個，其餘是干擾（去重、去掉跟答案一樣的），最多 4 個選項
  const B = (fam, w, wrong, why, cue) => { const opts = uniq([w].concat(wrong)).slice(0, 4); const b = { fam, w, opts }; if (why) b.why = why; if (cue) b.cue = cue; return b; };
  const BE4 = w => B('be', w, ['am', 'is', 'are', 'be'].map(x => /^[A-Z]/.test(w) ? cap(x) : x));
  const WAS4 = w => B('be', w, ['was', 'were', 'is', 'are'].map(x => /^[A-Z]/.test(w) ? cap(x) : x));
  // opts.unit 必填；n 最多幾句；pre 模板代號（2～3 字元，key＝代號＋候選清單索引 base36，見下方 GC）；ask:false 不出造句題
  function need(tpl, o) {
    o = o || {};
    if (!(o.unit in IDX)) throw new Error(`G7.gen.${tpl}: opts.unit 要是國一單元 id（例 'en-g7a-u1'），收到 ${o.unit}`);
    if (IDX[o.unit] < GATE[tpl]) throw new Error(`G7.gen.${tpl}: ${o.unit} 還沒教到（最早 ${UNITS[GATE[tpl]].id}）`);
    if (o.pre && !/^[a-z][a-z0-9]{1,2}$/.test(o.pre)) throw new Error(`G7.gen.${tpl}: pre 要 2～3 個小寫英數字、英文字母開頭`);
    if (o.pre && o.pre !== GC[tpl] && (/^[rqk]/.test(o.pre) || Object.values(GC).some(c => c.startsWith(o.pre) || o.pre.startsWith(c)))) throw new Error(`G7.gen.${tpl}: pre '${o.pre}' 跟模板代號撞（不能 r／q／k 開頭、不能跟 GC 互為前綴）`);
    return Object.assign({ ui: IDX[o.unit] }, o);
  }
  // 短碼 key（第 3 輪，壓同步預算）：key＝模板代號＋「該次呼叫去重後、洗牌前的候選清單」索引（base36）
  //   gen：代號＝pre 或 GC[tpl]；rep：'r'＋代號（rep.simple／s3／pastIrr 的 What 問句子清單：'q'＋代號）；rep 的 card：'k'＋rep 代號＋該問句在候選清單第一次出現的序號
  //   代號彼此不互為前綴（GC 都 2 個字母、第二字是字母；pre 由 need 擋）→ key 不會撞；人工句 s1／r1／t1…（字母＋數字）也撞不到
  //   ⚠ 候選清單只能接在尾端加；中間插入會讓索引位移 → test/fixtures/j1-english-keys.json 快照會擋
  const GC = { beMatch: 'bm', number: 'nu', possessive: 'po', be: 'be', who: 'wo', plural: 'pl', demo: 'de', whatThis: 'wt', where: 'wh', imp: 'im', lets: 'le', objPron: 'ob',
    can: 'ca', prog: 'pg', time: 'ti', there: 'th', howMany: 'hy', simple: 'si', s3: 'sh', weather: 'we', freq: 'fr', howGo: 'hg', ordinal: 'od', date: 'da', prepTime: 'pt',
    whose: 'ws', count: 'cn', price: 'pc', measure: 'me', wasWere: 'ww', pastReg: 'pa', thereWas: 'tw', pastIrr: 'ir', ed: 'ep' };
  const CAND = {}, CANDL = {}; // 候選清單紀錄：CAND unit → key → 英文句（rep 是「問 → 答」）；CANDL unit → 代號 → 整串清單。測試拿來做 key 快照
  // 模板產生的句子／回答？（測試分人工句用；舊的「key 結尾是雜湊」判法短碼後不能用了）
  const isTpl = x => !!x && Object.values(CAND).some(m => m[x.key] === (x.q != null ? x.q + ' → ' + x.en : x.en));
  const candLog = (unit, C, texts) => { const m = CAND[unit] || (CAND[unit] = {}); texts.forEach((t, i) => { m[C + i.toString(36)] = t; }); (CANDL[unit] || (CANDL[unit] = {}))[C] = texts; };
  const okU = (x, o) => (x.u || 0) <= o.ui;
  // 中文裡英文字（人名）跟中文之間留一個半形空格：「Eric 是學生」「去看 Emma」
  const zhSp = z => z.replace(/([A-Za-z])(?=[一-鿿])/g, '$1 ').replace(/([一-鿿])(?=[A-Za-z])/g, '$1 ');
  // 句子收尾：去重（同一句只留第一個）、決定性洗牌、拿掉 off（語意限制）、取 n 句、補 key、約一半加造句 ask
  // ⚠ off 一定要在洗牌之後才拿掉：候選池長度不變 → 洗牌順序不變 → 既有題目 key 不位移，被拿掉的位置由後面的句子遞補
  function fin(tpl, o, list, nDef) {
    const seen = new Set(), r = rng(`${tpl}|${o.unit}|${o.pre || ''}`), C = o.pre || GC[tpl];
    if (!C) throw new Error(`G7: 模板 ${tpl} 沒有代號（GC）`);
    const cand = list.filter(x => !seen.has(x.en) && seen.add(x.en)), K = i => C + i.toString(36);
    candLog(o.unit, C, cand.map(x => x.en));
    const out = shuf(cand.map((x, i) => [x, i]), r).filter(p => !p[0].off).slice(0, o.n || nDef || 20);
    return out.map(([x, i]) => {
      const zh = zhSp(x.zh), s = { key: K(i), g: x.g || tpl, en: x.en, zh, why: x.why, blanks: x.blanks || [] };
      if (x.alts) s.alts = x.alts;
      if (o.ask !== false && hash(x.en) % 2 === 0) s.ask = { prompt: (/\?$/.test(x.en) ? '問問看：' : '說說看：') + zh.replace(/[。？]$/, ''), hint: x.en.split(' ').slice(0, 2).join(' ') + ' …' };
      return s;
    });
  }
  // o._raw：內部用（rep.simple 這類還要再洗一次牌的），先不拿掉 off、不截 n，留給最外層的 repDone
  const repFin = (tpl, o, list, nDef) => {
    const seen = new Set(), r = rng(`rep|${tpl}|${o.unit}|${o.pre || ''}`), C = o._code || 'r' + (o.pre || GC[tpl]);
    if (!GC[tpl]) throw new Error(`G7: 模板 ${tpl} 沒有代號（GC）`);
    const cand = list.filter(x => !seen.has(x.q + '|' + x.en) && seen.add(x.q + '|' + x.en)), qi = new Map();
    cand.forEach(x => qi.has(x.q) || qi.set(x.q, qi.size));
    candLog(o.unit, C, cand.map(x => x.q + ' → ' + x.en));
    const out = shuf(cand.map((x, i) => [x, i]), r);
    return (o._raw ? out : out.filter(p => !p[0].off)).slice(0, o.n || nDef || 20)
      .map(([x, i]) => { const y = { key: C + i.toString(36), card: 'k' + C + qi.get(x.q).toString(36), q: x.q, cue: x.cue && zhSp(x.cue), en: x.en, wrong: x.wrong, kind: x.kind, why: x.why }; if (x.alts) y.alts = x.alts; if (o._raw && x.off) y.off = 1; return y; });
  };
  const repDone = (list, seed, n) => shuf(list, rng(seed)).filter(x => !x.off).slice(0, n);
  const pickAdv = (r, kind, ob) => { const a = ADV[kind].filter(x => !ob || !ob.no.includes(x[0])); return a[Math.floor(r() * a.length)]; };

  // Yes/No 問句的簡答（y 對、n 對）＋規則錯的干擾（規格 §6-3 u1：Yes, he's.／Yes, he does.／No, he not. 這類）
  const AUXF = {
    be: P => ({ a: P === 'I' ? 'am' : PRON[P] && PRON[P].be || 'is', n: P === 'I' ? 'not' : ['he', 'she', 'it'].includes(P) ? "isn't" : "aren't" }),
    was: P => ({ a: ['I', 'he', 'she', 'it'].includes(P) ? 'was' : 'were', n: ['I', 'he', 'she', 'it'].includes(P) ? "wasn't" : "weren't" }),
    do: P => ({ a: ['he', 'she', 'it'].includes(P) ? 'does' : 'do', n: ['he', 'she', 'it'].includes(P) ? "doesn't" : "don't" }),
    did: () => ({ a: 'did', n: "didn't" }), can: () => ({ a: 'can', n: "can't" })
  };
  function yn(q, rp, aux, why, cueY, cueN) {
    const f = AUXF[aux](rp), be = AUXF.be(rp), dO = AUXF.do(rp), wa = AUXF.was(rp);
    const Y = `Yes, ${rp} ${f.a}.`, Nn = rp === 'I' && aux === 'be' ? "No, I'm not." : `No, ${rp} ${f.n}.`;
    const beN = rp === 'I' ? "No, I'm not." : `No, ${rp} ${be.n}.`;
    const W = {
      be: [[`Yes, ${PRON[rp].c}.`, `Yes, ${rp} ${dO.a}.`, Nn], [`No, ${rp} not.`, `No, ${rp} ${dO.n}.`, Y]],
      was: [[`Yes, ${rp} ${be.a}.`, `Yes, ${rp} did.`, Nn], [beN, `No, ${rp} didn't.`, Y]],
      do: [[`Yes, ${rp} ${be.a}.`, `Yes, ${rp} ${dO.a === 'do' ? 'does' : 'do'}.`, Nn], [beN, `No, ${rp} ${dO.n === "don't" ? "doesn't" : "don't"}.`, Y]],
      did: [[`Yes, ${rp} ${dO.a}.`, `Yes, ${rp} ${wa.a}.`, Nn], [`No, ${rp} ${dO.n}.`, `No, ${rp} ${wa.n}.`, Y]],
      can: [[`Yes, ${rp} cans.`, `Yes, ${rp} ${dO.a}.`, Nn], [`No, ${rp} ${dO.n}.`, beN, Y]]
    }[aux];
    return [{ q, kind: 'y', cue: cueY || '⭕ 是', en: Y, wrong: W[0], why }, { q, kind: 'n', cue: cueN || '❌ 不是', en: Nn, wrong: W[1], why }];
  }
  const ynThere = (q, n, why) => {
    const a = n === 'p' ? 'are' : 'is', b = n === 'p' ? 'is' : 'are', Y = `Yes, there ${a}.`, Nn = `No, there ${a}n't.`;
    return [{ q, kind: 'y', cue: '⭕ 有', en: Y, wrong: ['Yes, it is.', `Yes, there ${b}.`, Nn], why }, { q, kind: 'n', cue: '❌ 沒有', en: Nn, wrong: ["No, it isn't.", `No, there ${b}n't.`, Y], why }];
  };

  // ---- 一般動詞子句（現在簡單式／進行式／過去式／can）----
  // tense: simple | prog | past | can；form: aff | neg | q
  function clause(s, v, ob, tense, form, adv, fq) {
    const Q = form === 'q' ? qOf(s) : null, A = Q || s, sEn = Q ? Q.en : s.en, sZh = Q ? Q.zh : s.zh, th = three(A);
    const oe = ob ? ' ' + ob.np : '', ae = adv ? ' ' + adv[0] : '', az = adv ? adv[1] : '', oz = ob ? ob.zh : '', end = form === 'q' ? '?' : '.';
    const vz = (ob && ob.vz) || (tense === 'prog' && v.base === 'visit' ? '拜訪' : v.zh);   // 「正在去看 Emma」不順 → 正在拜訪
    let en, zh, aux = null, verb;
    if (tense === 'simple') {
      if (form === 'aff') { verb = th ? v.s3 : v.base; en = `${cap(sEn)}${fq ? ' ' + fq[0] : ''} ${verb}${oe}${ae}.`; zh = `${sZh}${az}${fq ? fq[1] : ''}${vz}${oz}。`; }
      else if (form === 'neg') { verb = v.base; en = `${cap(sEn)} ${th ? "doesn't" : "don't"} ${verb}${oe}${ae}.`; zh = `${sZh}${az}不${vz}${oz}。`; }
      else { aux = th ? 'Does' : 'Do'; verb = v.base; en = `${aux} ${sEn} ${verb}${oe}${ae}?`; zh = `${sZh}${az}${vz}${oz}嗎？`; }
    } else if (tense === 'prog') {
      const be = beOf(A); verb = v.ing;
      if (form === 'aff') { aux = be; en = `${cap(sEn)} ${be} ${verb}${oe}${ae}.`; zh = `${sZh}${az}正在${vz}${oz}。`; }
      else if (form === 'neg') { aux = be; en = `${cap(sEn)} ${be} not ${verb}${oe}${ae}.`; zh = `${sZh}${az}沒有在${vz}${oz}。`; }
      else { aux = cap(be); en = `${aux} ${sEn} ${verb}${oe}${ae}?`; zh = `${sZh}${az}正在${vz}${oz}嗎？`; }
    } else if (tense === 'past') {
      if (form === 'aff') { verb = v.past; en = `${cap(sEn)} ${verb}${oe}${ae}.`; zh = `${sZh}${az}${vz}${oz}。`; }
      else if (form === 'neg') { verb = v.base; en = `${cap(sEn)} didn't ${verb}${oe}${ae}.`; zh = `${sZh}${az}沒有${vz}${oz}。`; }
      else { aux = 'Did'; verb = v.base; en = `Did ${sEn} ${verb}${oe}${ae}?`; zh = `${sZh}${az}有${vz}${oz}嗎？`; }
    } else {
      verb = v.base;
      if (form === 'aff') { en = `${cap(sEn)} can ${verb}${oe}.`; zh = `${sZh}會${vz}${oz}。`; }
      else if (form === 'neg') { en = `${cap(sEn)} can't ${verb}${oe}.`; zh = `${sZh}不會${vz}${oz}。`; }
      else { aux = 'Can'; en = `Can ${sEn} ${verb}${oe}?`; zh = `${sZh}會${vz}${oz}嗎？`; }
    }
    return { en, zh, aux, verb, th, A, Q, end };
  }
  // 動詞空格的干擾：照時態挑「放進去一定錯」的形式
  function verbBlank(c, v, tense, form, hasAdv) {
    const w = c.verb, why = { simple: form === 'aff' ? (c.th ? '主詞是第三人稱單數，動詞加 s／es' : '主詞不是第三人稱單數，動詞用原形') : 'do／does 後面接原形動詞', prog: 'be 動詞＋V-ing＝正在…', past: form === 'aff' ? '過去的時間，動詞用過去式' : 'did 後面接原形動詞', can: 'can 後面接原形動詞，不加 s、不加 to' }[tense];
    let wrong;
    // 第 3 輪：過去式還沒教的時態（現在式、進行式、can）干擾不放過去式，改用 to＋原形
    if (tense === 'simple' && form === 'aff') wrong = [c.th ? v.base : v.s3, v.ing, 'to ' + v.base].filter(x => hasAdv || x !== v.past);   // 沒時間副詞時 He never read… 也通
    else if (tense === 'prog') wrong = [v.base, v.s3, morph.badIng(v.base) !== v.ing ? morph.badIng(v.base) : 'to ' + v.base];
    else if (tense === 'past' && form === 'aff') wrong = [morph.badPast(v.base), v.base, v.s3, v.ing];
    else if (tense === 'past') wrong = [v.s3, v.ing, v.past !== v.base ? v.past : 'to ' + v.base, 'to ' + v.base];
    else wrong = [v.s3, v.ing, 'to ' + v.base];
    return B('v', w, wrong.filter(x => x !== w), why);
  }
  // 主詞 × 動詞 × 受詞 的全部組合（受詞類別照動詞的 obj）
  function combos(subs, verbs) {
    const out = [];
    subs.forEach(s => verbs.forEach(v => { const obs = v.obj ? [].concat(...v.obj.map(c => OBJ[c])) : [null]; obs.forEach(ob => { if (!(ob && ob.np === s.en)) out.push([s, v, ob]); }); }));
    return out;
  }
  const nonThree = s => !three(s), isThree = s => three(s);
  function clauseGen(tpl, o, tense, subjF, advKind, forms) {
    o = need(tpl, o); const r = rng(tpl + o.unit), list = [], verbs = o.verbs ? o.verbs.map(b => VB[b]) : V;
    if (verbs.some(v => !v)) throw new Error(`G7.gen.${tpl}: verbs 裡有詞庫沒有的動詞`);
    const fs = (o.forms || forms).filter(f => ['aff', 'neg', 'q'].includes(f));
    combos(SUBJ.filter(s => okU(s, o) && subjF(s)), verbs).forEach(([s, v, ob]) => fs.forEach(form => {
      if (form === 'q' && !s.q) return;
      const adv = advKind ? pickAdv(r, advKind, ob) : null, c = clause(s, v, ob, tense, form, adv);
      const bl = [verbBlank(c, v, tense, form, !!adv)];
      if (form === 'q') bl.unshift(tense === 'prog' ? BE4(c.aux) : tense === 'can' ? B('can', 'Can', ['Is', 'Are', 'Cans']) : tense === 'past' ? B('do', 'Did', ['Does', 'Was', 'Is']) : B('do', c.aux, c.th ? ['Do', 'Is', 'Are'] : ['Does', 'Are', 'Is']));
      const off = offClause(s, v, ob, adv, tense);
      list.push({ en: c.en, zh: c.zh, why: bl[bl.length - 1].why, blanks: bl, g: tpl + form, form, c, s, v, ob, adv, off });
    }));
    return { o, list };
  }
  const clauseSents = (tpl, o, tense, subjF, advKind, forms, nDef) => { const R = clauseGen(tpl, o, tense, subjF, advKind, forms); return fin(tpl, R.o, R.list, nDef); };
  const clauseReps = (tpl, o, tense, subjF, advKind, aux, nDef, cy, cn) => {
    const R = clauseGen(tpl, Object.assign({}, o, { forms: ['q'] }), tense, subjF, advKind, ['q']), list = [];
    R.list.forEach(x => list.push(...yn(x.en, x.c.Q.rp, aux, x.why, cy, cn).map(y => Object.assign(y, { off: x.off }))));
    return repFin(tpl, R.o, list, nDef);
  };

  // ================= 模板 gen.*（回傳 sents[]）與 rep.*（回傳 replies[]）=================
  const gen = {}, rep = {};
  const subjU = o => SUBJ.filter(s => okU(s, o));
  const thingAn = x => x.an ? 'an' : 'a';

  // ---- u0 be 動詞配對：主詞＋am／is／are＋形容詞或 a student ----
  gen.beMatch = o => {
    o = need('beMatch', o); const list = [];
    subjU(o).forEach(s => {
      ADJ.filter(a => a.u === 0).forEach(a => { const be = beOf(s); list.push({ en: `${cap(s.en)} ${be} ${a.w}.`, zh: `${s.zh}很${a.zh}。`, why: `${s.en} 配 ${be}`, blanks: [BE4(be)] }); });
      const be = beOf(s);
      if (s.en !== 'you') list.push({ en: `${cap(s.en)} ${be} ${s.n === 'p' ? 'students' : 'a student'}.`, zh: `${s.zh}是學生。`, why: `${s.en} 配 ${be}${s.n === 'p' ? '，兩個以上用複數 students' : ''}`, blanks: [BE4(be)] });
    });
    return fin('beMatch', o, list, 20);
  };

  // ---- u0 數字（年齡）：阿拉伯數字 ↔ 英文拼字，干擾＝-teen／-ty 和相近的數 ----
  const AGE = { I: [11, 13], you: [11, 14], he: [10, 16], she: [10, 16], brother: [14, 20], sister: [14, 20], father: [38, 52], mother: [36, 50], grandfather: [62, 88], grandmother: [60, 86] };
  const numWrong = n => { const c = []; if (n >= 13 && n <= 19) c.push((n - 10) * 10, n - 10); if (n >= 20 && n % 10 === 0) c.push(n / 10 + 10, n / 10); c.push(n + 1, n - 1, n + 10); return uniq(c.filter(x => x > 0 && x <= 100 && x !== n).map(num)); };
  gen.number = o => {
    o = need('number', o); const list = [];
    subjU(o).filter(s => s.n === 's').forEach(s => {
      const k = s.en.replace(/^my /, ''), rg = AGE[k] || [10, 16];
      for (let n = rg[0]; n <= rg[1]; n++) { const be = beOf(s), w = num(n); list.push({ en: `${cap(s.en)} ${be} ${w} years old.`, zh: `${s.zh} ${n} 歲。`, why: `數字 ${n}＝${w}`, blanks: [B('num', w, numWrong(n), `數字 ${n}＝${w}`, String(n))] }); }
    });
    list.push({ en: 'How old are you?', zh: '你幾歲？', why: '問年紀：How old are you?', blanks: [B('wh', 'How', ['What', 'Who', 'Where'], '問「幾歲」用 How old')] });
    return fin('number', o, list, 20);
  };

  // ---- u0 所有格：This is ＿ bag.（主格 → 所有格；干擾＝同一個人的主格、受格、縮寫）----
  const POSW = { my: ['I', 'me', "I'm"], your: ['you', "you're", 'yours'], his: ['he', 'him', "he's"], her: ['she', "she's", 'he'], our: ['we', 'us', "we're"], their: ['they', 'them', "they're"] };
  const POSZ = { my: '我的', your: '你的', his: '他的', her: '她的', our: '我們的', their: '他們的' };
  gen.possessive = o => {
    o = need('possessive', o); const list = [];
    Object.keys(POSW).forEach(p => N.filter(x => ['pen', 'pencil', 'book', 'bag', 'eraser', 'ruler', 'watch', 'cup', 'umbrella', 'dog', 'cat', 'key', 'box'].includes(x.w)).forEach(x => {
      list.push({ en: `This is ${p} ${x.w}.`, zh: `這是${POSZ[p]}${x.zh}。`, why: `「${POSZ[p]}」＝${p}，後面接名詞`, blanks: [B('pos', p, POSW[p], `「${POSZ[p]}」＝${p}，後面接名詞`, POSZ[p])] });
    }));
    return fin('possessive', o, list, 15);
  };

  // ---- u1 be 動詞：T1 直述（職業／形容詞／a ADJ 人）、T2 否定、T3 Yes/No 問句（rep.be 出簡答）----
  function beList(o) {
    const list = [];
    subjU(o).forEach(s => {
      const be = beOf(s), pl = s.n === 'p';
      JOB.forEach(j => {
        if (s.en === 'you' || s.en === 'we' || kidJob(s, j)) return;
        const art = pl ? '' : (j.an ? 'an ' : 'a '), np = pl ? j.pl : j.w, why = `${s.en} 配 ${be}${pl ? '；兩個以上，職業用複數' : j.an ? `；${j.w} 開頭是母音，用 an` : ''}`;
        const bl = [BE4(be)]; if (j.an && !pl) bl.push(B('art', 'an', ['a', 'two', 'many'], `${j.w} 第一個音是母音，用 an`));
        list.push({ en: `${cap(s.en)} ${be} ${art}${np}.`, zh: `${s.zh}是${j.zh}。`, why, blanks: bl, g: 'job', t: 'aff', s, pred: ` ${art}${np}`, pz: j.zh, off: offJob(s, j) });
        list.push({ en: `${cap(s.en)} ${be} not ${art}${np}.`, zh: `${s.zh}不是${j.zh}。`, why: `否定：${be} 後面加 not`, blanks: [BE4(be)], g: 'jobn', t: 'neg', s, off: offJob(s, j) });
      });
      ADJ.filter(a => okU(a, o) && (!a.g || a.g === s.g) && fitAge(a, ageOf(s))).forEach(a => {
        list.push({ en: `${cap(s.en)} ${be} ${a.w}.`, zh: `${s.zh}很${a.zh}。`, why: `${s.en} 配 ${be}`, blanks: [BE4(be)], g: 'adj', t: 'aff', s, pred: ` ${a.w}`, pz: a.zh });
        list.push({ en: `${cap(s.en)} ${be} not ${a.w}.`, zh: `${s.zh}不${a.zh}。`, why: `否定：${be} 後面加 not`, blanks: [BE4(be)], g: 'adjn', t: 'neg', s });
        if (!pl && s.p === 3 && a.u) PERSON.filter(p => !s.en.endsWith(' ' + p.w) && (!p.g || p.g === s.g) && (!a.g || a.g === p.g) && fitAge(a, p.ages) && (!ageOf(s) || p.ages.includes(ageOf(s)))).forEach(p => {
          const art = a.an ? 'an' : 'a';
          list.push({ en: `${cap(s.en)} is ${art} ${a.w} ${p.w}.`, zh: `${s.zh}是一位${a.zh}的${p.zh}。`, why: `${a.w} 第一個音是${a.an ? '母音，用 an' : '子音，用 a'}`, blanks: [B('art', art, [art === 'an' ? 'a' : 'an', 'two', 'many'], `a／an 看後面那個字的第一個音：${a.w}`)], g: 'adjn2', t: 'aff', s });
        });
      });
    });
    return list;
  }
  gen.be = o => {
    o = need('be', o); const forms = o.forms || ['aff', 'neg', 'q'], list = beList(o).filter(x => forms.includes(x.t));
    if (forms.includes('q')) beQs(o).forEach(x => list.push(x));
    return fin('be', o, list, 30);
  };
  function beQs(o) {
    const list = [];
    subjU(o).filter(s => s.q).forEach(s => {
      const Q = qOf(s), be = beOf(Q), pl = Q.n === 'p';
      JOB.filter(j => !kidJob(Q, j)).forEach(j => { const np = pl ? j.pl : (j.an ? 'an ' : 'a ') + j.w; list.push({ en: `${cap(be)} ${Q.en} ${np}?`, zh: `${Q.zh}是${j.zh}嗎？`, why: `問句把 ${be} 搬到前面；回答 Yes, ${Q.rp} ${AUXF.be(Q.rp).a}.`, blanks: [BE4(cap(be))], g: 'q', t: 'q', rp: Q.rp, off: offJob(s, j) }); });
      ADJ.filter(a => okU(a, o) && (!a.g || a.g === s.g) && fitAge(a, ageOf(s))).forEach(a => list.push({ en: `${cap(be)} ${Q.en} ${a.w}?`, zh: `${Q.zh}${a.zh}嗎？`, why: `問句把 ${be} 搬到前面`, blanks: [BE4(cap(be))], g: 'q', t: 'q', rp: Q.rp }));
    });
    return list;
  }
  rep.be = o => { o = need('be', o); const list = []; beQs(o).forEach(x => list.push(...yn(x.en, x.rp, 'be', 'Is／Are 問句用 be 動詞回答；肯定簡答不縮寫（Yes, he is.）').map(y => Object.assign(y, { off: x.off })))); return repFin('be', o, list, 24); };

  // ---- u1 Who／What：Who is that man? He is my uncle.／What is your uncle? He is a doctor. ----
  function whoPairs(o) {
    const out = [];
    PERSON.filter(p => p.g).forEach(p => ['that', 'the'].forEach(d => {
      const pr = p.g === 'm' ? 'he' : 'she', who = `Who is ${d} ${p.w}?`, wz = `${d === 'that' ? '那位' : '這位'}${p.zh}是誰？`;
      FAM.filter(f => f[2] === p.g).forEach(f => out.push({ q: who, qz: wz, a: `${cap(pr)} is my ${f[0]}.`, az: `${PRON[pr].zh}是我${f[1]}。`, pr, k: 'who', cue: `👪 我${f[1]}`, bad: `${cap(pr === 'he' ? 'she' : 'he')} is my ${f[0]}.` }));
    }));
    FAM.forEach(f => JOB.filter(j => j.w !== 'student').forEach(j => {
      const pr = f[2] === 'm' ? 'he' : 'she';
      out.push({ q: `What is your ${f[0]}?`, qz: `你${f[1]}是做什麼的？`, a: `${cap(pr)} is ${j.an ? 'an' : 'a'} ${j.w}.`, az: `${PRON[pr].zh}是${j.zh}。`, pr, k: 'what', cue: `💼 ${j.zh}`, bad: `${cap(pr === 'he' ? 'she' : 'he')} is ${j.an ? 'an' : 'a'} ${j.w}.` });
    }));
    return out;
  }
  gen.who = o => {
    o = need('who', o); const list = [];
    whoPairs(o).forEach(x => {
      list.push({ en: x.q, zh: x.qz, why: x.k === 'who' ? '問「誰」用 Who' : '問「做什麼的（職業）」用 What', blanks: [B('wh', x.k === 'who' ? 'Who' : 'What', x.k === 'who' ? ['What', 'Where', 'How'] : ['Who', 'Where', 'How'])], g: 'wq' });
      list.push({ en: x.a, zh: x.az, why: `${x.pr} 配 is`, blanks: [BE4('is')], g: 'wa' });
    });
    return fin('who', o, list, 20);
  };
  rep.who = o => {
    o = need('who', o);
    const list = whoPairs(o).map(x => ({ q: x.q, kind: 'w', cue: x.cue, en: x.a, wrong: [x.bad, x.a.replace(' is ', ' are '), `Yes, ${x.pr} is.`], why: x.k === 'who' ? 'Who 問「誰」→ 回答是誰（家人、名字）' : 'What 問職業 → 回答 He／She is a…' }));
    return repFin('who', o, list, 12);
  };

  // ---- u2 名詞單複數：I have two boxes.／I have an egg. ----
  gen.plural = o => {
    o = need('plural', o); const list = [];
    N.forEach((x, i) => {
      [2, 3, 4, 5].forEach((n, k) => {
        if ((i + k) % 2) return;
        const w = num(n), bad = morph.badPl(x.w).concat(x.w === x.pl ? [] : [x.w]).filter(b => b !== x.pl);
        if (x.have) list.push({ en: `I have ${w} ${x.pl}.`, zh: `我有${NUMZ[n]}${x.cl}${x.zh}。`, why: `兩個以上用複數：${x.w} → ${x.pl}`, blanks: [B('pl', x.pl, bad, `${x.w} 的複數是 ${x.pl}`)] });
        else list.push({ en: `These are ${w} ${x.pl}.`, zh: `這些是${NUMZ[n]}${x.cl}${x.zh}。`, why: `兩個以上用複數：${x.w} → ${x.pl}`, blanks: [B('pl', x.pl, bad, `${x.w} 的複數是 ${x.pl}`)], off: !x.point });
      });
      if (x.have) list.push({ en: `I have ${thingAn(x)} ${x.w}.`, zh: `我有一${x.cl}${x.zh}。`, why: `${x.w} 第一個音是${x.an ? '母音，用 an' : '子音，用 a'}`, blanks: [B('art', thingAn(x), [x.an ? 'a' : 'an', 'two', 'many'])] });
    });
    return fin('plural', o, list, 20);
  };

  // ---- u2 this／that／these／those（近遠、單複數）＋ What is this? It's a… ----
  const DEM = [['This', '這', '👉 近、一個', 's', ['These', 'Those', 'They']], ['That', '那', '👉 遠、一個', 's', ['These', 'Those', 'They']], ['These', '這些', '👉 近、很多個', 'p', ['This', 'That', 'It']], ['Those', '那些', '👉 遠、很多個', 'p', ['This', 'That', 'It']]];
  gen.demo = o => {
    o = need('demo', o); const list = [];
    DEM.forEach(([d, dz, cue, n, wr]) => N.filter(x => x.have).forEach(x => {
      const pl = n === 'p', np = pl ? x.pl : `${thingAn(x)} ${x.w}`;
      list.push({ en: `${d} ${pl ? 'are' : 'is'} ${np}.`, zh: `${dz}是${pl ? '' : '一' + x.cl}${x.zh}。`, why: `${d.toLowerCase()} 配${pl ? '複數 are' : '單數 is'}`, blanks: [B('dem', d, wr, `${d.toLowerCase()}＝${dz}（${cue.slice(3)}）`, cue)] });
    }));
    return fin('demo', o, list, 16);
  };
  function whatPairs() {
    const out = [];
    DEM.forEach(([d, dz, cue, n]) => N.filter(x => x.have).forEach(x => {
      const pl = n === 'p', pr = pl ? 'They' : 'It', np = pl ? x.pl : `${thingAn(x)} ${x.w}`;
      out.push({ q: `What ${pl ? 'are' : 'is'} ${d.toLowerCase()}?`, qz: `${dz}是什麼？`, a: `${pr} ${pl ? 'are' : 'is'} ${np}.`, az: `${itZ(x.animal, pl)}是${x.zh}。`, pl, pr, np, cue, nz: x.zh });
    }));
    return out;
  }
  gen.whatThis = o => {
    o = need('whatThis', o); const list = [];
    whatPairs().forEach(x => {
      list.push({ en: x.q, zh: x.qz, why: '問「是什麼」用 What；單數 is、複數 are', blanks: [BE4(x.pl ? 'are' : 'is')], g: 'wq' });
      list.push({ en: x.a, zh: x.az, why: x.pl ? 'these／those 問 → They are…' : 'this／that 問 → It is…', blanks: [B('pr', x.pr, x.pl ? ['It', 'This', 'He'] : ['They', 'These', 'Those'])], g: 'wa' });
    });
    return fin('whatThis', o, list, 16);
  };
  rep.whatThis = o => {
    o = need('whatThis', o);
    const list = whatPairs().map(x => ({ q: x.q, kind: 'w', cue: `${x.cue.slice(0, 5)}${x.nz}`, en: x.a, wrong: [`${x.pl ? 'It is' : 'They are'} ${x.np}.`, `Yes, ${x.pl ? 'they are' : 'it is'}.`, `${x.pl ? 'They is' : 'It are'} ${x.np}.`], why: x.pl ? 'What are these／those? → They are …' : 'What is this／that? → It is a／an …' }));
    return repFin('whatThis', o, list, 12);
  };

  // ---- u3 Where＋地方介系詞 ----
  function wherePairs(o) {
    const out = [];
    THING.forEach(t => [0, 1].forEach(pl => FURN.forEach(f => PREP_OF[f.t].forEach(p => {
      if (t.animal && f.t === 'd') return;
      const det = t.animal ? 'the' : 'my', dz = t.animal ? '' : '我的', np = `${det} ${pl ? t.pl : t.w}`, be = pl ? 'are' : 'is', pr = pl ? 'They' : 'It';
      out.push({ q: `Where ${be} ${np}?`, qz: `${dz}${t.zh}在哪裡？`, a: `${pr} ${be} ${p} the ${f.w}.`, az: `${itZ(t.animal, pl)}在${f.zh}${PREP[p]}。`, s: `${cap(np)} ${be} ${p} the ${f.w}.`, sz: `${dz}${t.zh}在${f.zh}${PREP[p]}。`, be, pr, p, f, pl });
    }))));
    return out;
  }
  gen.where = o => {
    o = need('where', o); const list = [], r = rng('where' + o.unit);
    wherePairs(o).forEach(x => {
      const pw = shuf(Object.keys(PREP).filter(p => p !== x.p), r).slice(0, 3);
      list.push({ en: x.q, zh: x.qz, why: `問在哪裡：Where ${x.be}…?（${x.pl ? '複數 are' : '單數 is'}）`, blanks: [BE4(x.be)], g: 'wq' });
      list.push({ en: x.s, zh: x.sz, why: `「${PREP[x.p]}」＝${x.p}`, blanks: [B('prep', x.p, pw, `「${x.f.zh}${PREP[x.p]}」＝${x.p} the ${x.f.w}`, PREP[x.p])], g: 'ws' });
      list.push({ en: x.a, zh: x.az, why: `「${PREP[x.p]}」＝${x.p}`, blanks: [B('prep', x.p, pw, `「${PREP[x.p]}」＝${x.p}`, PREP[x.p])], g: 'wa' });
    });
    // between A and B：一定兩個參照物
    THING.forEach(t => FURN.filter(f => f.t === 's').forEach((f, i, a) => {
      const f2 = a[(i + 1) % a.length], np = t.animal ? `the ${t.w}` : `my ${t.w}`;
      list.push({ en: `${cap(np)} is between the ${f.w} and the ${f2.w}.`, zh: `${t.animal ? '' : '我的'}${t.zh}在${f.zh}和${f2.zh}中間。`, why: 'between A and B＝在 A 和 B 中間', blanks: [B('prep', 'and', ['or', 'with', 'to'], 'between A and B 用 and')], g: 'wb' });
    }));
    return fin('where', o, list, 24);
  };
  rep.where = o => {
    o = need('where', o);
    const list = wherePairs(o).map(x => ({ q: x.q, kind: 'w', cue: `📍 ${x.f.zh}${PREP[x.p]}`, en: x.a, wrong: [`${x.pl ? 'It is' : 'They are'} ${x.p} the ${x.f.w}.`, `Yes, ${x.pl ? 'they are' : 'it is'}.`, `${x.pr} ${x.p} the ${x.f.w}.`], why: 'Where 問句 → It is／They are＋地方' }));
    return repFin('where', o, list, 12);
  };

  // ---- u4 祈使句（Please／Don't）、Let's、受格代名詞 ----
  const IMP = [['open', 'the door', '打開門'], ['close', 'the window', '關上窗戶'], ['clean', 'the classroom', '打掃教室'], ['wash', 'your hands', '洗手'], ['sit', 'down', '坐下'],
    ['stand', 'up', '站起來'], ['look', 'at the blackboard', '看黑板'], ['listen', 'to me', '聽我說'], ['be', 'quiet', '安靜'], ['be', 'careful', '小心']];
  const IMPN = [['run', 'in the classroom', '在教室裡奔跑'], ['eat', 'in the library', '在圖書館吃東西'], ['talk', 'in class', '上課講話'], ['be', 'late', '遲到'], ['be', 'noisy', '吵鬧'],
    ['play', 'on the street', '在街上玩'], ['touch', 'the animals', '摸動物'], ['sleep', 'in class', '上課睡覺']];
  const impWrong = b => b === 'be' ? ['is', 'are', 'am'] : [morph.s3(b), morph.ing(b), 'to ' + b];
  gen.imp = o => {
    o = need('imp', o); const list = [];
    IMP.forEach(([v, rest, z]) => {
      const why = v === 'be' ? '祈使句用原形 be 開頭（Be quiet.）' : '祈使句＝原形動詞開頭，主詞（你）省略';
      list.push({ en: `${cap(v)} ${rest}.`, zh: `${z}。`, why, blanks: [B('v', cap(v), impWrong(v).map(cap), why)] });
      list.push({ en: `Please ${v} ${rest}.`, zh: `請${z}。`, why: 'Please 放句首或句尾都可以，動詞用原形', blanks: [B('v', v, impWrong(v), why)] });
      list.push({ en: `${cap(v)} ${rest}, please.`, zh: `請${z}。`, why: 'Please 放句尾前面加逗號', blanks: [B('v', cap(v), impWrong(v).map(cap), why)] });
    });
    IMPN.forEach(([v, rest, z]) => {
      const why = "Don't＋原形動詞＝不要…";
      list.push({ en: `Don't ${v} ${rest}.`, zh: `不要${z}。`, why, blanks: [B('v', v, impWrong(v), why)] });
      list.push({ en: `Please don't ${v} ${rest}.`, zh: `請不要${z}。`, why, blanks: [B('v', v, impWrong(v), why)] });
    });
    return fin('imp', o, list, 20);
  };
  gen.lets = o => {
    o = need('lets', o); const list = [];
    combos([SUBJ[0]], V).forEach(([, v, ob]) => {
      if (v.base === 'come') return;
      const vz = (ob && ob.vz) || v.zh, oe = ob ? ' ' + ob.np : '';
      list.push({ en: `Let's ${v.base}${oe}.`, zh: `我們${vz}${ob ? ob.zh : ''}吧。`, why: "Let's＋原形動詞＝我們一起…吧", blanks: [B('v', v.base, impWrong(v.base), "Let's 後面接原形動詞，不加 to")] });
    });
    return fin('lets', o, list, 15);
  };
  // 受格：Help her.（她＝Amy）— 干擾＝主格、縮寫、所有格（跟受格一樣時換別的主格）
  const OBJP = [['me', '我', ['I', "I'm", 'my']], ['him', '他', ['he', "he's", 'his']], ['her', '她', ['she', "she's", 'he']], ['it', '它', ['its', "it's", 'they']], ['us', '我們', ['we', "we're", 'our']], ['them', '他們', ['they', "they're", 'their']]];
  const OBJF = [['Help', '', '幫'], ['Look at', '', '看'], ['Listen to', '', '聽'], ['Wait for', '', '等'], ['Call', '', '打電話給']];
  const REF = { me: [['me', '我']], him: [['Ben', 'Ben'], ['Tom', 'Tom'], ['your brother', '你哥哥']], her: [['Amy', 'Amy'], ['Lucy', 'Lucy'], ['your sister', '你姊姊']], it: [['the dog', '那隻狗'], ['the cat', '那隻貓']], us: [['Amy and me', 'Amy 和我']], them: [['the students', '學生們'], ['Ben and Tom', 'Ben 和 Tom'], ['the birds', '那些鳥']] };
  gen.objPron = o => {
    o = need('objPron', o); const list = [];
    OBJP.forEach(([p, pz0, wr]) => REF[p].forEach(([ref, rz]) => OBJF.forEach(([v, , vz]) => {
      const pz = /^(the dog|the cat|the birds)$/.test(ref) ? itZ(true, p === 'them') : pz0;   // 動物用牠／牠們
      if (p === 'it' && v === 'Call') return;
      if (p === 'me' && v !== 'Help' && v !== 'Listen to' && v !== 'Wait for') return;
      const rr = rz === pz ? '' : `（${rz}）`;
      list.push({ en: `${v} ${p}.`, zh: `${vz}${pz}${rr}。`, why: `動詞、介系詞後面用受格：${rz} → ${p}`, blanks: [B('pron', p, wr, `動詞、介系詞後面用受格 ${p}`, rz)] });
      list.push({ en: `Please ${v.charAt(0).toLowerCase() + v.slice(1)} ${p}.`, zh: `請${vz}${pz}${rr}。`, why: `動詞、介系詞後面用受格：${rz} → ${p}`, blanks: [B('pron', p, wr, `動詞、介系詞後面用受格 ${p}`, rz)] });
    })));
    return fin('objPron', o, list, 15);
  };
  // rep.lets（第 3 輪）：Let's play basketball. → ⭕ OK, let's do it.／❌ No, let's＋另一件事（干擾＝Let's 後面加 s、加 to、用 V-ing）
  rep.lets = o => {
    o = need('lets', Object.assign({ pre: 'lr' }, o)); const P = [], list = [];
    combos([SUBJ[0]], V).forEach(([, v, ob]) => { if (v.base !== 'come') P.push({ v, oe: ob ? ' ' + ob.np : '', z: `${(ob && ob.vz) || v.zh}${ob ? ob.zh : ''}` }); });
    P.forEach((x, i) => {
      let k = (i * 7 + 3) % P.length; while (P[k].v === x.v) k = (k + 1) % P.length;
      const y = P[k], q = `Let's ${x.v.base}${x.oe}.`;
      list.push({ q, kind: 'y', cue: '⭕ 好啊', en: "OK, let's do it.", wrong: ["OK, let's does it.", "OK, let's to do it.", "OK, let's doing it."], why: "答應：OK, let's do it.（Let's 後面接原形動詞）" });
      list.push({ q, kind: 'n', cue: `❌ 改成${y.z}`, en: `No, let's ${y.v.base}${y.oe}.`, wrong: [`No, let's ${y.v.s3}${y.oe}.`, `No, let's to ${y.v.base}${y.oe}.`, `No, let's ${y.v.ing}${y.oe}.`], why: "不想做：No, let's＋另一件事（原形動詞，不加 s、不加 to）" });
    });
    return repFin('lets', o, list, 12);
  };
  // rep.objPron（第 3 輪）：Amy is busy. → Let's help her.（干擾＝主格、縮寫、所有格）；動物只配 cute → look at
  const OBJQ = [['busy', 'Help', '幫'], ['late', 'Wait for', '等'], ['at home', 'Call', '打電話給'], ['cute', 'Look at', '看']];
  const OBJR = [['Ben', 'him'], ['Tom', 'him'], ['your brother', 'him'], ['Amy', 'her'], ['Lucy', 'her'], ['your sister', 'her'], ['the students', 'them'], ['Ben and Tom', 'them'], ['the dog', 'it', 1], ['the cat', 'it', 1], ['the birds', 'them', 1]];
  rep.objPron = o => {
    o = need('objPron', Object.assign({ pre: 'or' }, o)); const list = [];
    OBJR.forEach(([ref, p, an]) => OBJQ.forEach(([st, v, vz]) => {
      if (!!an !== (st === 'cute')) return;
      const [, pz0, wr] = OBJP.find(x => x[0] === p), pz = an ? itZ(true, p === 'them') : pz0, be = p === 'them' ? 'are' : 'is', vl = v.charAt(0).toLowerCase() + v.slice(1);
      list.push({ q: `${cap(ref)} ${be} ${st}.`, kind: 'w', cue: `🙋 ${vz}${pz}`, en: `Let's ${vl} ${p}.`, wrong: wr.map(w => `Let's ${vl} ${w}.`), why: `動詞、介系詞後面用受格：${ref} → ${p}` });
    }));
    return repFin('objPron', o, list, 12);
  };

  // ---- u5 can（肯／否／問答）＋ Can I…? 請求 ----
  const CAN_V = ['swim', 'dance', 'sing', 'play', 'ride', 'cook', 'draw', 'fly', 'make', 'run'];
  const REQ = [['open', 'the window', '打開窗戶'], ['use', 'your pen', '用你的筆'], ['go', 'to the restroom', '去洗手間'], ['sit', 'here', '坐這裡'], ['watch', 'TV', '看電視'], ['close', 'the door', '關門']];
  gen.can = o => {
    const R = clauseGen('can', Object.assign({ verbs: CAN_V }, o), 'can', () => true, null, o && o.forms || ['aff', 'neg', 'q'], 24);
    REQ.forEach(([v, rest, z]) => R.list.push({ en: `Can I ${v} ${rest}?`, zh: `我可以${z}嗎？`, why: 'Can I…?＝我可以…嗎？（請求許可），can 後面接原形', blanks: [B('v', v, impWrong(v), 'can 後面接原形動詞')], g: 'req' }));
    return fin('can', R.o, R.list, 24);
  };
  rep.can = o => clauseReps('can', Object.assign({ verbs: CAN_V }, o), 'can', () => true, null, 'can', 16, '⭕ 會', '❌ 不會');

  // ---- u6 現在進行式（now、right now、at the moment）＋ 時間、星期 ----
  gen.prog = o => clauseSents('prog', o, 'prog', () => true, 'now', ['aff', 'neg', 'q'], 30);
  rep.prog = o => clauseReps('prog', o, 'prog', () => true, 'now', 'be', 16);
  const minW = m => m === 0 ? "o'clock" : m === 5 ? 'oh five' : num(m);
  gen.time = o => {
    o = need('time', o); const list = [];
    for (let h = 1; h <= 12; h++) [0, 5, 15, 30, 45].forEach(m => {
      const hw = num(h), mw = minW(m), t = `${h}:${String(m).padStart(2, '0')}`, en = `It is ${hw} ${mw}.`;
      let bl;
      if (m === 0) bl = B('tm', "o'clock", ['clock', 'hour', 'hours'], "整點：數字＋o'clock", t);
      else if (m === 5) { if (h === 5) return; bl = B('num', hw, numWrong(h).concat([ord(h)]), `${h} 點＝${hw}`, t); }
      else bl = B('num', mw, numWrong(m).concat([ord(m)]), `${m} 分＝${mw}`, t);
      list.push({ en, zh: `現在是 ${t}。`, why: '念時間：先念幾點、再念幾分（7:30＝seven thirty）', blanks: [bl], g: 'clock' });
    });
    list.push({ en: 'What time is it?', zh: '現在幾點？', why: '問幾點：What time is it?', blanks: [B('wh', 'What', ['How', 'Where', 'Who'])], g: 'tq' });
    list.push({ en: 'What day is today?', zh: '今天星期幾？', why: '問星期幾：What day is today?', blanks: [B('wh', 'What', ['How', 'Where', 'Who'])], g: 'tq' });
    DAYS.forEach(([d, z], i) => list.push({ en: `Today is ${d}.`, zh: `今天${z}。`, why: '星期第一個字母大寫', blanks: [B('day', d, [d.toLowerCase(), d + 's', DAYS[(i + 1) % 7][0]], `${z}＝${d}（第一個字母大寫）`, z)], g: 'day' }));
    return fin('time', o, list, 20);
  };

  // ---- u7 There is／are（肯否疑）＋ How many…are there? ----
  const nz = n => NUMZ[n] || String(n);
  function thereList(o, past) {
    const list = [], r = rng('there' + o.unit + (past ? 'p' : '')), BEf = past ? WAS4 : BE4;
    LOC.forEach(L => L.items.forEach(it => {
      const push = x => list.push(Object.assign(x, { off: x.t === 'neg' && it.fix || !!past && !it.chg }));   // 語意限制：不否定一定在的東西；過去只說隔天會變的東西
      const adv = past ? pickAdv(r, 'past') : null, ae = adv ? ' ' + adv[0] : '', az = adv ? adv[1] : '';
      const sg = past ? 'was' : 'is', plb = past ? 'were' : 'are', why = (b, w) => `There ${b} 看後面的名詞：${w}`;
      if (it.c === 'u') {
        push({ en: `There ${sg} some ${it.w} ${L.en}${ae}.`, zh: `${az}${L.zh}有一些${it.zh}。`, why: why(sg, '不可數名詞用單數'), blanks: [BEf(sg)], t: 'aff' });
        push({ en: `There ${sg}n't any ${it.w} ${L.en}${ae}.`, zh: `${az}${L.zh}沒有${it.zh}。`, why: '否定句用 any', blanks: [B('any', 'any', ['some', 'a', 'an'], '否定句、問句用 any')], t: 'neg' });
        push({ en: `${cap(sg)} there any ${it.w} ${L.q}${ae}?`, zh: `${az}${L.qzh}有${it.zh}嗎？`, why: '問句用 any', blanks: [BEf(cap(sg))], t: 'q', n: 's' });
        return;
      }
      const n = 2 + Math.floor(r() * 8), w = num(n), art = it.an ? 'an' : 'a';
      push({ en: `There ${sg} ${art} ${it.w} ${L.en}${ae}.`, zh: `${az}${L.zh}有一${it.cl}${it.zh}。`, why: why(sg, '單數'), blanks: [BEf(sg)], t: 'aff' });
      push({ en: `There ${plb} ${w} ${it.pl} ${L.en}${ae}.`, zh: `${az}${L.zh}有${nz(n)}${it.cl}${it.zh}。`, why: why(plb, '複數'), blanks: [BEf(plb)], t: 'aff' });
      push({ en: `There ${plb}n't any ${it.pl} ${L.en}${ae}.`, zh: `${az}${L.zh}沒有${it.zh}。`, why: '否定句用 any', blanks: [B('any', 'any', ['some', 'a', 'an'], '否定句、問句用 any')], t: 'neg' });
      push({ en: `${cap(plb)} there any ${it.pl} ${L.q}${ae}?`, zh: `${az}${L.qzh}有${it.zh}嗎？`, why: '問句：Are there any …?', blanks: [BEf(cap(plb))], t: 'q', n: 'p' });
      push({ en: `${cap(sg)} there ${art} ${it.w} ${L.q}${ae}?`, zh: `${az}${L.qzh}有${it.zh}嗎？`, why: `問句：${cap(sg)} there a／an …?`, blanks: [BEf(cap(sg))], t: 'q', n: 's' });
    }));
    return list;
  }
  gen.there = o => { o = need('there', o); return fin('there', o, thereList(o).filter(x => (o.forms || ['aff', 'neg', 'q']).includes(x.t)), 24); };
  rep.there = o => { o = need('there', o); const list = []; thereList(o).filter(x => x.t === 'q').forEach(x => list.push(...ynThere(x.en, x.n, 'Is／Are there …? → Yes, there is／are.／No, there isn\'t／aren\'t.'))); return repFin('there', o, list, 16); };
  function howManyPairs(o) {
    const out = [], r = rng('howMany' + o.unit);
    LOC.forEach(L => L.items.filter(it => it.c === 'c').forEach(it => {
      const n = 2 + Math.floor(r() * 8), w = num(n);
      out.push({ q: `How many ${it.pl} are there ${L.q}?`, qz: `${L.qzh}有幾${it.cl}${it.zh}？`, a: `There are ${w} ${it.pl}.`, az: `有${nz(n)}${it.cl}${it.zh}。`, it, n, w, cue: `🔢 ${n}` });
    }));
    return out;
  }
  gen.howMany = o => {
    o = need('howMany', o); const list = [];
    howManyPairs(o).forEach(x => {
      list.push({ en: x.q, zh: x.qz, why: 'How many＋複數名詞＋are there …?', blanks: [B('many', 'many', ['much', 'old', 'long'], 'How many 問可數名詞的數量')], g: 'hq' });
      list.push({ en: x.a, zh: x.az, why: '兩個以上：There are＋數字＋複數', blanks: [B('pl', x.it.pl, morph.badPl(x.it.w).concat([x.it.w]).filter(b => b !== x.it.pl), `${x.it.w} 的複數是 ${x.it.pl}`)], g: 'ha' });
    });
    return fin('howMany', o, list, 16);
  };
  rep.howMany = o => {
    o = need('howMany', o);
    const list = howManyPairs(o).map(x => ({ q: x.q, kind: 'w', cue: x.cue, en: x.a, wrong: [`There is ${x.w} ${x.it.pl}.`, 'Yes, there are.', `There are ${x.w} ${x.it.w}.`], why: 'How many …are there? → There are＋數字＋複數' }));
    return repFin('howMany', o, list, 12);
  };

  // ---- 七下 u1 現在簡單式（I／you／we／they）、u2 第三人稱單數 ----
  function whatDo(o, subjF, tpl) {
    const r = rng(tpl + 'wd' + o.unit), out = [];
    SUBJ.filter(s => s.q && okU(s, o) && subjF(qOf(s))).forEach(s => {
      const Q = qOf(s), th = three(Q), adv = pickAdv(r, 'habit');
      const q = `What ${th ? 'does' : 'do'} ${Q.en} do ${adv[0]}?`, qz = `${Q.zh}${adv[1]}做什麼？`;
      combos([s], V.filter(v => v.base !== 'do')).forEach(([, v, ob]) => {
        if (ob && ob.no.includes(adv[0])) return;
        const P = Q.rp, ps = P === 'I' ? 'I' : P, oe = ob ? ' ' + ob.np : '', vf = ['he', 'she', 'it'].includes(P) ? v.s3 : v.base, vb = vf === v.base ? v.s3 : v.base;
        out.push({ q, qz, en: `${cap(ps)} ${vf}${oe} ${adv[0]}.`, wrong: [`${cap(ps)} ${vb}${oe} ${adv[0]}.`, `Yes, ${ps} ${AUXF.do(P).a}.`, `${cap(ps)} ${AUXF.be(P).a} ${v.base}${oe} ${adv[0]}.`], cue: `${(ob && ob.vz) || v.zh}${ob ? ob.zh : ''}`, th, off: offAge(s, ob, adv), qoff: offAge(s, null, adv) });
      });
    });
    return out;
  }
  gen.simple = o => {
    const R = clauseGen('simple', o, 'simple', nonThree, 'habit', o && o.forms || ['aff', 'neg', 'q'], 30);
    if (!o || !o.forms || o.forms.includes('wh')) whatDo(R.o, nonThree, 'simple').slice(0, 12).forEach(x => R.list.push({ en: x.q, zh: x.qz, why: 'What do you do …? 問做什麼', blanks: [B('wh', 'What', ['Where', 'Who', 'How'], '問「做什麼」用 What')], g: 'wh', off: x.qoff }));
    return fin('simple', R.o, R.list, 30);
  };
  rep.simple = o => {
    o = need('simple', o);
    const yns = clauseReps('simple', Object.assign({}, o, { n: 999, _raw: 1 }), 'simple', nonThree, 'habit', 'do', 999);
    const wh = repFin('simple', Object.assign({}, o, { pre: (o.pre || 'sim') + 'w', _code: 'q' + (o.pre || GC.simple), _raw: 1 }), whatDo(o, nonThree, 'simple').map(x => ({ q: x.q, kind: 'w', cue: x.cue, en: x.en, wrong: x.wrong, why: 'What do you do …? → 用現在簡單式說做什麼', off: x.off })), 999);
    return repDone(yns.concat(wh), 'simple-rep' + o.unit, o.n || 20);
  };
  gen.s3 = o => {
    const R = clauseGen('s3', o, 'simple', isThree, 'habit', o && o.forms || ['aff', 'neg', 'q'], 30);
    if (!o || !o.forms || o.forms.includes('wh')) whatDo(R.o, isThree, 's3').slice(0, 12).forEach(x => R.list.push({ en: x.q, zh: x.qz, why: 'he／she／一個人 用 does', blanks: [B('do', 'does', ['do', 'is', 'are'], 'he／she 用 does')], g: 'wh', off: x.qoff }));
    return fin('s3', R.o, R.list, 30);
  };
  rep.s3 = o => {
    o = need('s3', o);
    const yns = clauseReps('s3', Object.assign({}, o, { n: 999, _raw: 1 }), 'simple', isThree, 'habit', 'do', 999);
    const wh = repFin('s3', Object.assign({}, o, { pre: (o.pre || 's3') + 'w', _code: 'q' + (o.pre || GC.s3), _raw: 1 }), whatDo(o, isThree, 's3').map(x => ({ q: x.q, kind: 'w', cue: x.cue, en: x.en, wrong: x.wrong, why: 'he／she 的習慣：動詞加 s／es', off: x.off })), 999);
    return repDone(yns.concat(wh), 's3-rep' + o.unit, o.n || 20);
  };
  // ---- 七下 u2 天氣 ----
  gen.weather = o => {
    o = need('weather', o); const list = [];
    CITY.forEach(([c, cz]) => {
      list.push({ en: `What is the weather like in ${c} today?`, zh: `${cz}今天天氣怎麼樣？`, why: "問天氣：What's the weather like …?", blanks: [B('wh', 'What', ['How', 'Where', 'Who'], "What's the weather like? 用 What")], g: 'wq' });
      WEATHER.forEach(([w, wz, city], i) => list.push({ off: city === 0, en: `It is ${w} in ${c} today.`, zh: `${cz}今天${wz}。`, why: '說天氣：It is＋天氣形容詞', blanks: [B('wt', w, [1, 3, 5].map(k => WEATHER[(i + k) % WEATHER.length][0]), `「${wz}」＝${w}`, wz)], g: 'wa' }));
    });
    return fin('weather', o, list, 16);
  };

  // ---- 七下 u3 頻率副詞（位置：一般動詞前、be 動詞後）＋ How often ＋ How do you go to…? ----
  const FADJ = [['late', '遲到', '遲到'], ['busy', '很忙', '忙'], ['tired', '很累', '累'], ['happy', '很開心', '開心'], ['hungry', '很餓', '餓']];
  gen.freq = o => {
    o = need('freq', o); const list = [], r = rng('freq' + o.unit);
    combos(SUBJ.filter(s => okU(s, o)), V).forEach(([s, v, ob]) => {
      const fq = FREQ[Math.floor(r() * FREQ.length)], c = clause(s, v, ob, 'simple', 'aff', null, fq);
      list.push({ en: c.en, zh: c.zh, why: '頻率副詞放在一般動詞前面', blanks: [verbBlank(c, v, 'simple', 'aff', false)], g: 'fv', off: offClause(s, v, ob, null, 'simple') });
    });
    SUBJ.filter(s => okU(s, o)).forEach(s => FADJ.forEach(([a, az, bare]) => {
      const fq = FREQ[Math.floor(r() * FREQ.length)], be = beOf(s), low = fq[2] <= 10;
      list.push({ en: `${cap(s.en)} ${be} ${fq[0]} ${a}.`, zh: `${s.zh}${fq[1]}${low ? bare : az}。`, why: '頻率副詞放在 be 動詞後面', blanks: [BE4(be)], g: 'fb' });
    }));
    howOftenPairs(o).slice(0, 40).forEach(x => list.push({ en: x.q, zh: x.qz, why: '問多久一次：How often …?', blanks: [B('often', 'often', ['many', 'much', 'old'], '「多久一次」＝How often')], g: 'hq', off: x.off }, { en: x.a, zh: x.az, why: '次數：once 一次、twice 兩次、三次以上 three times；a day／a week／a month＝每天／每週／每月', blanks: [x.ab], g: 'ha', off: x.off }));
    return fin('freq', o, list, 30);
  };
  const TIMES = [['once', '一次', 1], ['twice', '兩次', 2], ['three times', '三次', 3], ['four times', '四次', 4]], PER = [['a day', '一天'], ['a week', '一個星期'], ['a month', '一個月']];
  function howOftenPairs(o) {
    const out = [], r = rng('often' + o.unit);
    SUBJ.filter(s => s.q && okU(s, o)).forEach(s => combos([s], V.filter(v => v.base !== 'do')).forEach(([, v, ob]) => {
      if (r() > 0.25) return;
      const Q = qOf(s), th = three(Q), P = Q.rp, t = TIMES[Math.floor(r() * TIMES.length)], pe = PER[Math.floor(r() * PER.length)];
      const vz = (ob && ob.vz) || v.zh, oz = ob ? ob.zh : '', oe = ob ? ' ' + ob.np : '', vf = ['he', 'she', 'it'].includes(P) ? v.s3 : v.base;
      const tz = v.obj ? `${vz}${t[1]}${oz}` : `${vz}${t[1]}`;
      out.push({ q: `How often ${th ? 'does' : 'do'} ${Q.en} ${v.base}${oe}?`, qz: `${Q.zh}多久${v.obj ? vz + '一次' + oz : vz + '一次'}？`, a: `${cap(P)} ${vf}${oe} ${t[0]} ${pe[0]}.`, az: `${PRON[P].zh}${pe[1]}${tz}。`, P, vf, v, oe, t, pe,
        off: offAge(s, ob, null) || v.base === 'sleep' || pe[0] === 'a day' && t[2] >= 3 || !!(ob && ob.daily) && !(t[2] === 1 && pe[0] === 'a day'),   // 次數要合理：一天三次以上不行、三餐上學回家只配 once a day
        ab: B('tms', t[0] === 'once' ? 'once' : t[0] === 'twice' ? 'twice' : 'times', t[0] === 'once' ? ['one', 'first', 'one times'] : t[0] === 'twice' ? ['two', 'second', 'twices'] : ['time', 'timeses', 'timing'], 'once＝一次、twice＝兩次、三次以上＝three times') });
    }));
    return out;
  }
  rep.freq = o => {
    o = need('freq', o);
    const list = howOftenPairs(o).map(x => ({ q: x.q, kind: 'w', cue: `📅 ${x.pe[1]}${x.t[1]}`, en: x.a, wrong: [`Yes, ${x.P} ${AUXF.do(x.P).a}.`, `${cap(x.P)} ${x.vf === x.v.base ? x.v.s3 : x.v.base}${x.oe} ${x.t[0]} ${x.pe[0]}.`, `${cap(x.P)} ${x.vf}${x.oe} ${x.t[0]} ${x.pe[0].slice(2)}.`], why: 'How often …? → once／twice／three times a week', off: x.off }));
    return repFin('freq', o, list, 12);
  };
  function howGoPairs(o) {
    const out = [], DEST = [['to school', '上學'], ['to the park', '去公園'], ['to the library', '去圖書館'], ['to the zoo', '去動物園']];
    SUBJ.filter(s => s.q && okU(s, o)).forEach(s => DEST.forEach(([d, dz]) => {
      const Q = qOf(s), th = three(Q), P = Q.rp, go = ['he', 'she', 'it'].includes(P) ? 'goes' : 'go', walk = ['he', 'she', 'it'].includes(P) ? 'walks' : 'walk';
      const q = `How ${th ? 'does' : 'do'} ${Q.en} go ${d}?`, qz = `${Q.zh}怎麼${dz}？`, off = grown(s) && d === 'to school';
      TRANS.forEach(([t, tz]) => out.push({ q, qz, a: `${cap(P)} ${go} ${d} by ${t}.`, az: `${PRON[P].zh}${tz}${dz}。`, P, go, d, prep: 'by', t, cue: `🚌 ${tz.slice(1)}`, off }));
      out.push({ q, qz, a: `${cap(P)} ${go} ${d} on foot.`, az: `${PRON[P].zh}走路${dz}。`, P, go, d, prep: 'on', t: 'foot', cue: '🚶 走路', alts: [`${cap(P)} ${walk} ${d}.`], off });
      out.push({ q, qz, a: `${cap(P)} ${walk} ${d}.`, az: `${PRON[P].zh}走路${dz}。`, P, go: walk, d, prep: null, cue: '🚶 走路', alts: [`${cap(P)} ${go} ${d} on foot.`], off });   // 中文都是「走路上學」，打字兩種都收
    }));
    return out;
  }
  gen.howGo = o => {
    o = need('howGo', o); const list = [], qs = new Set();
    howGoPairs(o).forEach(x => {
      if (!qs.has(x.q)) { qs.add(x.q); list.push({ en: x.q, zh: x.qz, why: '問「怎麼去」用 How', blanks: [B('wh', 'How', ['What', 'Where', 'Who'], '「怎麼去」＝How')], g: 'gq', off: x.off }); }
      const bl = x.prep === 'by' ? B('by', 'by', ['on', 'in', 'with'], '搭交通工具：by＋交通工具（不加 a／the）') : x.prep === 'on' ? B('by', 'on', ['by', 'in', 'at'], '走路：on foot（不說 by foot）')
        : B('v', x.go, x.go === 'walks' ? ['walk', 'walking', 'to walk'] : ['walks', 'walking', 'to walk'], '主詞決定動詞要不要加 s');
      list.push({ en: x.a, zh: x.az, why: bl.why, blanks: [bl], g: 'ga', alts: x.alts, off: x.off });
    });
    return fin('howGo', o, list, 20);
  };
  rep.howGo = o => {
    o = need('howGo', o);
    const list = howGoPairs(o).filter(x => x.prep).map(x => ({ q: x.q, kind: 'w', cue: x.cue, en: x.a, wrong: [x.prep === 'by' ? x.a.replace(' by ', ' on ') : x.a.replace(' on foot', ' by foot'), `Yes, ${x.P} ${AUXF.do(x.P).a}.`, x.a.replace(` ${x.go} `, ` ${x.go === 'go' ? 'goes' : 'go'} `)], why: 'How do you go to …? → by bus／by MRT／on foot', alts: x.alts, off: x.off }));
    return repFin('howGo', o, list, 12);
  };

  // ---- 七下 u4 序數、日期、時間介系詞 at／on／in ----
  const ordWrong = n => { const w = num(n), last = w.split('-').pop(), bad = w.slice(0, w.length - last.length) + last + 'th'; return uniq([bad !== ord(n) ? bad : null, w, ord(n + 10 <= 31 ? n + 10 : n - 10), ord(n === 1 ? 2 : n - 1)]); };
  gen.ordinal = o => {
    o = need('ordinal', o); const list = [];
    MONTHS.forEach(([m], i) => list.push({ en: `${m} is the ${ord(i + 1)} month of the year.`, zh: `${MONZ[i]}是一年的第 ${i + 1} 個月。`, why: `第 ${i + 1}＝${ord(i + 1)}`, blanks: [B('ord', ord(i + 1), ordWrong(i + 1), `第 ${i + 1}＝${ord(i + 1)}`, `第 ${i + 1}`)], g: 'om' }));
    for (let f = 1; f <= 9; f++) list.push({ en: `My classroom is on the ${ord(f)} floor.`, zh: `我的教室在 ${f} 樓。`, why: `${f} 樓＝the ${ord(f)} floor`, blanks: [B('ord', ord(f), ordWrong(f), `第 ${f}＝${ord(f)}`, `${f} 樓`)], g: 'of' });
    return fin('ordinal', o, list, 16);
  };
  function dates(r, k) { const out = []; for (let i = 0; i < k; i++) { const m = Math.floor(r() * 12), d = 1 + Math.floor(r() * MONTHS[m][1]); out.push([m, d]); } return out; }
  gen.date = o => {
    o = need('date', o); const list = [], r = rng('date' + o.unit);
    dates(r, 60).forEach(([m, d]) => {
      const M = MONTHS[m][0], od = ord(d), z = `${m + 1} 月 ${d} 日`;
      list.push({ en: `My birthday is on ${M} ${od}.`, zh: `我的生日是 ${z}。`, why: '日期：月份＋序數（May fifth），日期前面用 on', blanks: [B('ord', od, ordWrong(d), `${d} 日＝${od}`, `${d} 日`)], g: 'db' });
      list.push({ en: `Today is ${M} ${od}.`, zh: `今天是 ${z}。`, why: '月份第一個字母大寫', blanks: [B('mon', M, [MONTHS[(m + 1) % 12][0], MONTHS[(m + 11) % 12][0], M.toLowerCase()], `${MONZ[m]}＝${M}`, MONZ[m])], g: 'dt' });
    });
    list.push({ en: 'When is your birthday?', zh: '你的生日是什麼時候？', why: '問「什麼時候」用 When', blanks: [B('wh', 'When', ['What', 'Where', 'Who'], '「什麼時候」＝When')], g: 'dq' });
    list.push({ en: 'What is the date today?', zh: '今天幾月幾日？', why: "問日期：What's the date today?", blanks: [B('wh', 'What', ['When', 'Where', 'Who'])], g: 'dq' });
    return fin('date', o, list, 20);
  };
  const EVENT = [['The party', '派對'], ['The test', '考試'], ['The game', '比賽']];
  gen.prepTime = o => {
    o = need('prepTime', o); const list = [], r = rng('prepTime' + o.unit), T = [];
    [7, 8, 9, 10, 2, 3, 4].forEach(h => T.push(['at', `${num(h)} o'clock`, `${h} 點`]));
    T.push(['at', 'noon', '中午'], ['at', 'night', '晚上']);
    DAYS.forEach(([d, z]) => T.push(['on', d, z]));
    dates(r, 6).forEach(([m, d]) => T.push(['on', `${MONTHS[m][0]} ${ord(d)}`, `${m + 1} 月 ${d} 日`]));
    MONTHS.forEach(([m], i) => T.push(['in', m, MONZ[i]]));
    [['summer', '夏天'], ['winter', '冬天'], ['spring', '春天'], ['the morning', '早上'], ['the afternoon', '下午'], ['the evening', '晚上']].forEach(([w, z]) => T.push(['in', w, z]));
    const why = { at: 'at＋時刻（at seven o\'clock、at noon、at night）', on: 'on＋星期、日期（on Friday、on May fifth）', in: 'in＋月份、季節、早上下午晚上（in May、in summer、in the morning）' };
    const sp = z => /^\d/.test(z) ? ' ' + z : z;
    EVENT.forEach(([e, ez]) => T.forEach(([p, w, z]) => list.push({ en: `${e} is ${p} ${w}.`, zh: `${ez}在${sp(z)}。`, why: why[p], blanks: [B('tp', p, ['at', 'on', 'in', 'to'].filter(x => x !== p), why[p])], g: 'p' + p })));
    T.filter(([p, w]) => p === 'in' && MONTHS.some(m => m[0] === w) || p === 'on' && / /.test(w)).forEach(([p, w, z]) => list.push({ en: `My birthday is ${p} ${w}.`, zh: `我的生日在${sp(z)}。`, why: why[p], blanks: [B('tp', p, ['at', 'on', 'in', 'to'].filter(x => x !== p), why[p])], g: 'p' + p }));
    return fin('prepTime', o, list, 20);
  };

  // ---- 七下 u4（康軒 L3）Whose…? ＋ 所有格代名詞 mine／yours／his／hers／ours／theirs、人名's（第 3 輪新增）----
  const POSP = [['mine', '我的', ['my', 'me', 'mines']], ['yours', '你的', ['your', 'you', "your's"]], ['his', '他的', ['he', 'him', "he's"]], ['hers', '她的', ['her', 'she', "her's"]],
    ['ours', '我們的', ['our', 'us', "our's"]], ['theirs', '他們的', ['their', 'them', "their's"]]];
  const WHOSE_N = 'pen pencil book bag eraser ruler watch cup umbrella key box dictionary'.split(' ').map(w => NW[w]);
  const WDEM = [['this', '這', 's'], ['that', '那', 's'], ['these', '這些', 'p'], ['those', '那些', 'p']];
  function whosePairs() {
    const out = [];
    WDEM.forEach(([d, dz, n]) => WHOSE_N.forEach(x => {
      const pl = n === 'p', base = { d, dz, pl, np: pl ? x.pl : x.w, be: pl ? 'are' : 'is', pr: pl ? 'They' : 'It', xz: x.zh, nz: pl ? dz + x.zh : dz + x.cl + x.zh };
      POSP.forEach(([own, oz, wr]) => out.push(Object.assign({ own, oz, wr, pn: 1 }, base)));
      NAMES.forEach(([nm]) => out.push(Object.assign({ own: `${nm}'s`, oz: `${nm} 的`, wr: [nm, nm + 's', `${nm} is`] }, base)));
    }));
    return out;
  }
  gen.whose = o => {
    o = need('whose', Object.assign({ pre: 'ws' }, o)); const list = [];
    whosePairs().forEach(x => {
      const why = `「${x.oz}」後面沒有名詞 → 用 ${x.own}`, bl = () => B('posp', x.own, x.wr, why, x.oz);
      list.push({ en: `Whose ${x.np} ${x.be} ${x.d}?`, zh: `${x.dz}是誰的${x.xz}？`, why: '問「誰的」用 Whose＋名詞', blanks: [B('wh', 'Whose', ['Who', "Who's", 'What'], '「誰的」＝Whose（Who\'s 是 Who is）')], g: 'wq' });
      list.push({ en: `${cap(x.d)} ${x.np} ${x.be} ${x.own}.`, zh: `${x.nz}是${x.oz}。`, why, blanks: [bl()], g: 'ws' });
      // 「這是我的嗎？」問自己的東西，語意怪 → mine 的 yes/no 問句 off（gen、rep 都是）
      if (x.pn) list.push({ en: `${cap(x.be)} ${x.d} ${x.np} ${x.own}?`, zh: `${x.nz}是${x.oz}嗎？`, why, blanks: [bl()], g: 'wy', off: x.own === 'mine' });
    });
    return fin('whose', o, list, 20);
  };
  rep.whose = o => {
    o = need('whose', Object.assign({ pre: 'wr' }, o)); const list = [];
    whosePairs().forEach(x => {
      list.push({ q: `Whose ${x.np} ${x.be} ${x.d}?`, kind: 'w', cue: `👤 ${x.oz}`, en: `${x.pr} ${x.be} ${x.own}.`, wrong: [`${x.pr} ${x.be} ${x.wr[0]}.`, `${x.pr} ${x.be} ${x.wr[1]}.`, `${x.pl ? 'It is' : 'They are'} ${x.own}.`], why: 'Whose …? → It is／They are＋mine、hers、Amy\'s（後面不再接名詞）' });
      if (x.pn) list.push(...yn(`${cap(x.be)} ${x.d} ${x.np} ${x.own}?`, x.pl ? 'they' : 'it', 'be', 'Is this … yours? → Yes, it is.／No, it isn\'t.').map(y => Object.assign(y, { off: x.own === 'mine' })));
    });
    return repFin('whose', o, list, 16);
  };

  // ---- 七下 u5 可數／不可數、How many／How much、some／any、價錢、量詞 ----
  const CNT = [['egg', 'eggs', '蛋', '顆', 'c'], ['apple', 'apples', '蘋果', '顆', 'c'], ['tomato', 'tomatoes', '番茄', '顆', 'c'], ['potato', 'potatoes', '馬鈴薯', '顆', 'c'], ['orange', 'oranges', '柳橙', '顆', 'c'],
    ['cookie', 'cookies', '餅乾', '片', 'c'], ['sandwich', 'sandwiches', '三明治', '個', 'c'], ['milk', '', '牛奶', '', 'u'], ['water', '', '水', '', 'u'], ['juice', '', '果汁', '', 'u'],
    ['bread', '', '麵包', '', 'u'], ['rice', '', '米', '', 'u'], ['sugar', '', '糖', '', 'u'], ['tea', '', '茶', '', 'u'], ['cheese', '', '起司', '', 'u']];
  gen.count = o => {
    o = need('count', o); const list = [], r = rng('count' + o.unit);
    CNT.forEach(([w, pl, z, cl, c]) => ['you', 'we', 'they'].forEach(p => {
      const u = c === 'u', np = u ? w : pl, P = p === 'you' ? '你' : PRON[p].zh, n = 2 + Math.floor(r() * 5), say = p === 'you' ? 'I' : p;
      list.push({ en: `How ${u ? 'much' : 'many'} ${np} do ${p} need?`, zh: `${P}需要多少${cl ? cl : ''}${z}？`, why: u ? 'How much＋不可數名詞' : 'How many＋可數複數名詞', blanks: [B('many', u ? 'much' : 'many', [u ? 'many' : 'much', 'old', 'long'], u ? `${w} 不可數，用 much` : `${w} 可數，用 many`)], g: 'cq' });
      list.push({ en: u ? `${cap(say)} need some ${w}.` : `${cap(say)} need ${num(n)} ${pl}.`, zh: u ? `${PRON[say].zh}需要一些${z}。` : `${PRON[say].zh}需要${NUMZ[n]}${cl}${z}。`, why: u ? '不可數名詞前面用 some，不加 s' : '兩個以上用複數', blanks: [u ? B('any', 'some', ['many', 'a', 'an'], '肯定句用 some') : B('pl', pl, [w].concat(morph.badPl(w)).filter(b => b !== pl), `${w} 的複數是 ${pl}`)], g: 'ca' });
      list.push({ en: `${cap(say)} don't have any ${np}.`, zh: `${PRON[say].zh}沒有${z}。`, why: '否定句用 any', blanks: [B('any', 'any', u ? ['some', 'many', 'a'] : ['some', 'much', 'a'], '否定句用 any')], g: 'cn' });
    }));
    return fin('count', o, list, 20);
  };
  const PRICE_IT = [['cake', '蛋糕', 's'], ['book', '書', 's'], ['bag', '書包', 's'], ['umbrella', '雨傘', 's'], ['pen', '筆', 's'], ['apples', '蘋果', 'p'], ['shoes', '鞋子', 'p'], ['cookies', '餅乾', 'p'], ['socks', '襪子', 'p']];
  function pricePairs(o) {
    const r = rng('price' + o.unit);
    return PRICE_IT.map(([w, z, n]) => { const pl = n === 'p', be = pl ? 'are' : 'is', pr = pl ? 'They' : 'It', d = (1 + Math.floor(r() * 98)) * 10; return { q: `How much ${be} the ${w}?`, qz: `${z}多少錢？`, a: `${pr} ${be} NT$${d}.`, az: `${pl ? '它們' : '它'}是 ${d} 元。`, pl, be, pr, d, w }; });
  }
  gen.price = o => {
    o = need('price', o); const list = [];
    pricePairs(o).forEach(x => {
      list.push({ en: x.q, zh: x.qz, why: 'How much＋is（單數）／are（複數）＋東西？問價錢', blanks: [BE4(x.be)], g: 'pq' });
      list.push({ en: x.a, zh: x.az, why: x.pl ? '複數東西 → They are NT$…' : '單數東西 → It is NT$…', blanks: [B('pr', x.pr, x.pl ? ['It', 'He', 'This'] : ['They', 'These', 'Those'])], g: 'pa' });
    });
    return fin('price', o, list, 18);
  };
  rep.price = o => { o = need('price', o); return repFin('price', o, pricePairs(o).map(x => ({ q: x.q, kind: 'w', cue: `💲 ${x.d} 元`, en: x.a, wrong: [`${x.pl ? 'It is' : 'They are'} NT$${x.d}.`, `Yes, ${x.pl ? 'they are' : 'it is'}.`, `${x.pr} NT$${x.d}.`], why: 'How much is／are …? → It is／They are NT$…' })), 9); };
  const MEAS = [['cup', 'cups', '杯', ['tea', 'milk', 'water']], ['glass', 'glasses', '杯', ['water', 'milk', 'juice']], ['bottle', 'bottles', '瓶', ['water', 'milk', 'juice']],
    ['bowl', 'bowls', '碗', ['rice', 'noodles', 'soup']], ['piece', 'pieces', '片', ['cake', 'bread', 'paper', 'pizza']]];
  const SUBZ = { tea: '茶', milk: '牛奶', water: '水', juice: '果汁', rice: '飯', noodles: '麵', soup: '湯', cake: '蛋糕', bread: '麵包', paper: '紙', pizza: '披薩' };
  gen.measure = o => {
    o = need('measure', o); const list = [], r = rng('measure' + o.unit);
    MEAS.forEach(([u, upl, uz, subs]) => subs.forEach(sb => ['I', 'she', 'we', 'Tom'].forEach(p => {
      const n = r() < 0.5 ? 1 : 2 + Math.floor(r() * 3), uw = n === 1 ? u : upl, want = ['she', 'Tom'].includes(p) ? 'wants' : 'want', P = PRON[p] ? PRON[p].zh : p;
      const other = MEAS.filter(m => !m[3].includes(sb)).map(m => n === 1 ? m[0] : m[1]);
      list.push({ en: `${cap(p)} ${want} ${n === 1 ? 'a' : num(n)} ${uw} of ${sb}.`, zh: `${P}想要${NUMZ[n]}${uz}${SUBZ[sb]}。`, why: `${n === 1 ? 'a' : '兩個以上'} ${uw} of ${sb}：量詞${n === 1 ? '單數' : '加 s／es'}，${sb} 不加 s`, blanks: [B('meas', uw, [n === 1 ? upl : u].concat(shuf(other, r).slice(0, 2)), `${uz}${SUBZ[sb]}＝${n === 1 ? 'a' : num(n)} ${uw} of ${sb}`, uz)] });
    })));
    return fin('measure', o, list, 18);
  };

  // ---- 七下 u6 was／were、規則過去式、There was／were ----
  function wasPairs(o) {
    const out = [], r = rng('was' + o.unit);
    SUBJ.filter(s => okU(s, o)).forEach(s => AT.forEach(([a, az]) => {
      const adv = pickAdv(r, 'past'), w = wasOf(s);
      out.push({ en: `${cap(s.en)} ${w} ${a} ${adv[0]}.`, zh: `${s.zh}${adv[1]}${az}。`, s, w, a, az, adv, off: grown(s) && a === 'at school' });
    }));
    return out;
  }
  gen.wasWere = o => {
    o = need('wasWere', o); const list = [], r = rng('wasq' + o.unit);
    wasPairs(o).forEach(x => list.push({ en: x.en, zh: x.zh, why: `過去的「在」：${x.s.en} 配 ${x.w}`, blanks: [WAS4(x.w)], g: 'wa', off: x.off }));
    SUBJ.filter(s => okU(s, o)).forEach(s => FADJ.slice(1).forEach(([a, az]) => { const adv = pickAdv(r, 'past'), w = wasOf(s); list.push({ en: `${cap(s.en)} ${w} ${a} ${adv[0]}.`, zh: `${s.zh}${adv[1]}${az}。`, why: `${s.en} 配 ${w}`, blanks: [WAS4(w)], g: 'wj' }); }));
    wasQs(o).forEach(x => list.push({ en: x.q, zh: x.qz, why: x.why, blanks: [WAS4(x.aux)], g: 'wq', off: x.off }));
    return fin('wasWere', o, list, 24);
  };
  function wasQs(o) {
    const out = [], r = rng('wasQ' + o.unit);
    SUBJ.filter(s => s.q && okU(s, o)).forEach(s => {
      const Q = qOf(s), w = wasOf(Q), adv = pickAdv(r, 'past');
      out.push({ q: `Where ${w} ${Q.en} ${adv[0]}?`, qz: `${Q.zh}${adv[1]}在哪裡？`, aux: w, why: `Where＋${w}＋主詞＋過去時間？`, rp: Q.rp, adv, wh: 1, gs: grown(s) });
      AT.forEach(([a, az]) => out.push({ q: `${cap(w)} ${Q.en} ${a} ${adv[0]}?`, qz: `${Q.zh}${adv[1]}${az}嗎？`, aux: cap(w), why: `Was／Were 問句：${cap(w)}＋主詞＋…？`, rp: Q.rp, a, az, adv, off: grown(s) && a === 'at school' }));
    });
    return out;
  }
  rep.wasWere = o => {
    o = need('wasWere', o); const list = [];
    wasQs(o).forEach(x => {
      if (!x.wh) return list.push(...yn(x.q, x.rp, 'was', 'Was／Were 問句用 was／were 回答').map(y => Object.assign(y, { off: x.off })));
      AT.slice(0, 4).forEach(([a, az]) => { const w = AUXF.was(x.rp).a, P = cap(x.rp); list.push({ q: x.q, kind: 'w', cue: `📍 ${az}`, en: `${P} ${w} ${a} ${x.adv[0]}.`, wrong: [`${P} ${AUXF.be(x.rp).a} ${a} ${x.adv[0]}.`, `Yes, ${x.rp} ${w}.`, `${P} ${w === 'was' ? 'were' : 'was'} ${a} ${x.adv[0]}.`], why: 'Where were you …? → I was＋地方', off: x.gs && a === 'at school' }); });
    });
    return repFin('wasWere', o, list, 20);
  };
  const REG = V.filter(v => v.reg);
  gen.pastReg = o => clauseSents('pastReg', Object.assign({ verbs: REG.map(v => v.base) }, o), 'past', () => true, 'past', ['aff', 'neg', 'q'], 30);
  rep.pastReg = o => clauseReps('pastReg', Object.assign({ verbs: REG.map(v => v.base) }, o), 'past', () => true, 'past', 'did', 16, '⭕ 有', '❌ 沒有');
  // ---- g7b-u6 -ed 念法分類（engine 家族 ed：u.ed＝[{key, w, a, why}]）：念法照 DATA_WORDS 原形的 IPA 最後一個音判斷，三種各配 ----
  const ED_V = ('watch cook wash dance walk like help touch talk look stop shop hope laugh kick jump miss finish ask wish push pass fix pick pack clap drop kiss mop ' +
    'play clean study listen jog open close call plan stay enjoy live love move rain smile turn cry carry try worry hurry hug climb answer borrow ' +
    'visit want need wait start paint plant end add decide invite count rest point shout hate taste').split(' ');
  const edSound = ipa => { const x = (ipa || '').replace(/[\/ˈˌ.]/g, ''), z = x.slice(-1); return !x ? null : /[td]/.test(z) ? '/ɪd/' : /[pkfθsʃ]/.test(z) ? '/t/' : '/d/'; };
  const ED_WHY = { '/ɪd/': '最後是 /t/ 或 /d/ 的音 → -ed 念 /ɪd/（多一個音節）', '/t/': '最後是無聲的音（/p/ /k/ /f/ /s/ /ʃ/ /tʃ/）→ -ed 念 /t/', '/d/': '最後是有聲的音（母音、/b/ /g/ /v/ /z/ /m/ /n/ /l/ /r/…）→ -ed 念 /d/' };
  function ed(o) {
    o = need('ed', o);
    const ipa = {}; (root.DATA_WORDS || []).forEach(w => { const k = w.w.toLowerCase(); if (w.ipa && !ipa[k]) ipa[k] = w.ipa; });
    const by = { '/t/': [], '/d/': [], '/ɪd/': [] }, r = rng(`ed|${o.unit}|${o.pre || ''}`);
    const W = o.words || ED_V, C = o.pre || GC.ed; candLog(o.unit, C, W.map(b => morph.past(b)));
    W.forEach(b => { const a = edSound(ipa[b]); if (!a) throw new Error(`G7.ed: ${b} 在 DATA_WORDS 沒有 IPA`); by[a].push(b); });
    const lists = Object.keys(by).map(a => shuf(by[a], r)), out = [], n = o.n || 12;
    for (let i = 0; out.length < n && lists.some(l => l[i]); i++) lists.forEach(l => { if (l[i] && out.length < n) out.push(l[i]); });   // 三種輪流各取一個
    return out.map(b => { const w = morph.past(b), a = edSound(ipa[b]); return { key: C + W.indexOf(b).toString(36), w, a, why: `${w}：${b} ${ED_WHY[a]}` }; });
  }
  gen.thereWas = o => { o = need('thereWas', o); return fin('thereWas', o, thereList(o, true).filter(x => (o.forms || ['aff', 'neg', 'q']).includes(x.t)), 20); };

  // ---- 七下 u7 不規則過去式、Did…?、What／Where did…? ----
  const IRRV = V.filter(v => !v.reg);
  function whatDid(o) {
    const out = [], r = rng('whatDid' + o.unit);
    SUBJ.filter(s => s.q && okU(s, o)).forEach(s => {
      const Q = qOf(s), P = Q.rp, adv = pickAdv(r, 'past');
      combos([s], IRRV.filter(v => v.base !== 'do')).forEach(([, v, ob]) => {
        if (ob && ob.no.includes(adv[0]) || r() > 0.3) return;
        const oe = ob ? ' ' + ob.np : '', go = v.base === 'go' && ob && ob.np !== 'home';
        const q = go ? `Where did ${Q.en} go ${adv[0]}?` : `What did ${Q.en} do ${adv[0]}?`, qz = go ? `${Q.zh}${adv[1]}去了哪裡？` : `${Q.zh}${adv[1]}做了什麼？`;
        out.push({ q, qz, en: `${cap(P)} ${v.past}${oe} ${adv[0]}.`, wrong: [`${cap(P)} ${morph.badPast(v.base)}${oe} ${adv[0]}.`, `Yes, ${P} did.`, `${cap(P)} ${v.base}${oe} ${adv[0]}.`].filter(w => !w.startsWith(`${cap(P)} ${v.past} `)), cue: `${(ob && ob.vz) || v.zh}${ob ? ob.zh : ''}`, go,
          off: offAge(s, ob, adv) || offDaily(v, ob, adv) || !!o.verbs && !o.verbs.includes(v.base), qoff: go && !!o.verbs && !o.verbs.includes('go') });
      });
    });
    return out;
  }
  gen.pastIrr = o => {
    const R = clauseGen('pastIrr', Object.assign({ verbs: IRRV.map(v => v.base) }, o), 'past', () => true, 'past', o && o.forms || ['aff', 'neg', 'q'], 30);
    const seen = new Set();
    whatDid(R.o).forEach(x => { if (seen.has(x.q)) return; seen.add(x.q); R.list.push({ en: x.q, zh: x.qz, why: 'What／Where did＋主詞＋原形動詞？', blanks: [B('do', 'did', ['do', 'does', 'was'], '問過去的事用 did')], g: 'wh', off: x.qoff }); });
    return fin('pastIrr', R.o, R.list, 30);
  };
  rep.pastIrr = o => {
    o = need('pastIrr', o);
    const yns = clauseReps('pastIrr', Object.assign({ verbs: IRRV.map(v => v.base) }, o, { n: 999, _raw: 1 }), 'past', () => true, 'past', 'did', 999, '⭕ 有', '❌ 沒有');
    const wh = repFin('pastIrr', Object.assign({}, o, { pre: (o.pre || 'pas') + 'w', _code: 'q' + (o.pre || GC.pastIrr), _raw: 1 }), whatDid(o).filter(x => x.wrong.length === 3).map(x => ({ q: x.q, kind: 'w', cue: x.cue, en: x.en, wrong: x.wrong, why: 'What did you do …? → 用過去式回答（不規則動詞要背）', off: x.off })), 999);
    return repDone(yns.concat(wh), 'pastIrr-rep' + o.unit, o.n || 20);
  };

  // ================= 單元掛接：G7.unit／G7.words／G7.listen ＋ 題數統計 =================
  const pend = {}, errors = [];
  const P = id => pend[id] || (pend[id] = { groups: [], review: [], tz: {}, listen: { pic: [], talk: [] } });
  const tbArr = () => (root.DATA_TEXTBOOK = root.DATA_TEXTBOOK || []);
  const units = () => tbArr().filter(u => u.id in IDX);
  const wordKey = w => w.id || slug(w.w);
  function merge(u) {
    const p = pend[u.id]; if (!p) return;
    if (p.groups.length) u.groups = (u.groups || []).concat(p.groups);
    if (p.review.length) u.review = uniq((u.review || []).concat(p.review));
    if (Object.keys(p.tz).length) u.tz = Object.assign({}, u.tz, p.tz);
    if (p.listen.pic.length || p.listen.talk.length) u.listen = { pic: ((u.listen && u.listen.pic) || []).concat(p.listen.pic), talk: ((u.listen && u.listen.talk) || []).concat(p.listen.talk) };
    delete pend[u.id];
  }
  function unit(u) {
    if (!u || !(u.id in IDX)) throw new Error(`G7.unit: id 要是 ${UNITS.map(x => x.id).join('／')} 之一，收到 ${u && u.id}`);
    const M = UNITS[IDX[u.id]];
    if (units().some(x => x.id === u.id)) throw new Error(`G7.unit: ${u.id} 重複登記`);
    if (u.book && u.book !== M.book) throw new Error(`G7.unit: ${u.id} 的 book 應該是 ${M.book}`);
    u = Object.assign({ book: M.book, no: M.no, title: `${M.book} Unit ${M.no} ${M.title}`, theme: M.title, themeZh: M.themeZh, versions: M.versions, groups: [] }, u);
    // 同一句只留第一個（不同模板可能產生一樣的句子）；key 重複直接報錯
    const seen = new Set(), keys = new Set();
    u.sents = (u.sents || []).filter(x => !seen.has(x.en) && seen.add(x.en));
    u.sents.concat(u.replies || [], u.ed || []).forEach(x => { if (keys.has(x.key)) throw new Error(`G7.unit: ${u.id} 的 key ${x.key} 重複`); keys.add(x.key); });
    // 同單元用到的代號不能互為前綴（例 pre 'pi' 跟 'pi1' 同單元 → 'pi'＋'1a' 會等於 'pi1'＋'a'）
    { const cs = Object.keys(CANDL[u.id] || {}), p = cs.find(a => cs.some(b => a !== b && b.startsWith(a))); if (p) throw new Error(`G7.unit: ${u.id} 的模板代號 ${p} 是別的代號的前綴（改 pre）`); }
    merge(u); tbArr().push(u);
    return u;
  }
  // 單字分組（EN-W）：替既有的字補 tb 標記（新字）、tb7r（國小複習，不算單元完成）；找不到的字記在 G7.errors
  function words(id, d) {
    if (!(id in IDX)) throw new Error(`G7.words: 不認得的單元 ${id}`);
    const W = root.DATA_WORDS || [], by = {}; W.forEach(w => { by[wordKey(w)] = w; });
    const tag = (k, f) => { const w = by[k]; if (!w) return errors.push(`G7.words ${id}: 題庫沒有 ${k}`); w[f] = (w[f] || []).concat(w[f] && w[f].includes(id) ? [] : [id]); };
    (d.groups || []).forEach(g => (g.words || []).forEach(k => tag(k, 'tb')));
    (d.review || []).forEach(k => tag(k, 'tb7r'));
    const p = P(id); p.groups.push(...(d.groups || [])); p.review.push(...(d.review || [])); Object.assign(p.tz, d.tz || {});
    const u = units().find(x => x.id === id); if (u) merge(u);
  }
  function listen(id, d) {
    if (!(id in IDX)) throw new Error(`G7.listen: 不認得的單元 ${id}`);
    const p = P(id); p.listen.pic.push(...(d.pic || [])); p.listen.talk.push(...(d.talk || []));
    const u = units().find(x => x.id === id); if (u) merge(u);
  }
  // 題數（照規格 §10-2 公式＝engine.js 實際註冊的題目 id 數）：每句 ro＋sp＋zh＋li＋ask?＋每個空格 2；每個 reply 2；對話每行 3＋情境選擇各 1；pic 1；talk、rd 每小題 1；ed 每題 1
  const LIMIT = 13000;
  function count(u) {
    const s = u.sents || [], c = { sents: s.length, blanks: s.reduce((a, x) => a + (x.blanks || []).length, 0), ask: s.filter(x => x.ask && (!x.v || x.v.includes('ask'))).length, sp: s.filter(x => !x.v || x.v.includes('sp')).length, replies: (u.replies || []).length,
      dl: ((u.dialog && u.dialog.lines) || []).length, dc: ((u.dialog && u.dialog.choose) || []).length, pic: ((u.listen && u.listen.pic) || []).length,
      talk: ((u.listen && u.listen.talk) || []).reduce((a, t) => a + (t.qs || []).length, 0), rd: (u.read || []).reduce((a, x) => a + (x.qs || []).length, 0), ed: (u.ed || []).length };
    c.total = c.sents * 3 + c.sp + c.ask + c.blanks * 2 + c.replies * 2 + c.dl * 3 + c.dc + c.pic + c.talk + c.rd + c.ed;
    return c;
  }
  // 分冊別（G8_ENGLISH_SPEC §5-1）：不帶參數＝國一七上＋七下（上限 13,000，跟以前一樣）；total(['八上','八下'])＝國二，limit null（國二上限由 test/j2-english.test.js 用預算公式現算）
  const BASE = UNITS.length, BASE_BOOKS = uniq(UNITS.map(u => u.book));   // 國一 15 單元、七上／七下（extend 之前就定好）
  function total(books) {
    const bs = books || BASE_BOOKS, by = {}, limit = bs.every(b => BASE_BOOKS.includes(b)) ? LIMIT : null; let t = 0;
    units().filter(u => bs.includes(u.book)).forEach(u => { by[u.id] = count(u); t += by[u.id].total; });
    return { by, total: t, limit, ok: limit == null || t <= limit };
  }

  // ================= G7.extend（國二起，G8_ENGLISH_SPEC §5-1、§3-3 #1）：別的冊別接上同一套 unit／words／listen／gen／rep／count =================
  // 只「往後接」：UNITS／IDX 接在國一 15 單元之後（en-g8a-u1 的 i＝15…）、MOCKS 接尾；GATE／GC（模板代號）／lex 只收新 key，撞到既有的就丟錯。
  // 國一的候選清單（SUBJ、V、OBJ、ADV…）一個都不准改：新詞放新的 lex key（例 V8），不 push 進既有陣列 → 國一題 id／key 不會位移。
  // 先全部檢查、再一次寫進去：丟錯時什麼都沒改（不留半套）。
  function extend(x) {
    x = x || {};
    const fail = m => { throw new Error('G7.extend: ' + m); };
    const us = (x.units || []).map(([id, book, no, title, themeZh, versions]) => ({ id, book, no, title, themeZh, versions }));
    const ms = (x.mocks || []).map(([id, book, units]) => ({ id, book, units }));
    const gate = x.gate || {}, gc = x.gc || {}, lx = x.lex || {}, all = new Set(Object.keys(IDX).concat(us.map(u => u.id)));
    us.forEach((u, j) => {
      if (!/^en-g\d[ab]-u\d+$/.test(u.id)) fail(`單元 id 格式不對：${u.id}`);
      if (u.id in IDX || us.findIndex(v => v.id === u.id) !== j) fail(`單元 ${u.id} 重複`);
      if (BASE_BOOKS.includes(u.book) || !u.book) fail(`${u.id} 的 book「${u.book}」不能是國一的冊別、不能空`);
      if (!u.title || !u.versions) fail(`${u.id} 要有 title、versions`);
    });
    ms.forEach((m, j) => {
      if (MOCKS.some(y => y.id === m.id) || ms.findIndex(y => y.id === m.id) !== j) fail(`段考模擬 ${m.id} 重複`);
      if (!Array.isArray(m.units) || !m.units.length || !m.units.every(id => id === '*' || all.has(id))) fail(`段考模擬 ${m.id} 範圍有不認得的單元`);
    });
    const N = UNITS.length + us.length, codes = Object.values(GC);
    Object.keys(gate).forEach(t => {
      if (t in GATE || t in gen || t in rep) fail(`模板 ${t} 跟國一撞名（換名字，例 whose → whosePron）`);
      if (!Number.isInteger(gate[t]) || gate[t] < BASE || gate[t] >= N) fail(`模板 ${t} 的 GATE ${gate[t]} 要是國二以後的單元序號（${BASE}～${N - 1}）`);
      if (!(t in gc)) fail(`模板 ${t} 沒給代號（gc）`);
    });
    Object.keys(gc).forEach(t => {
      const c = gc[t];
      if (!(t in gate)) fail(`代號 ${t} 沒有對應的 gate`);
      if (!/^[a-z][a-z]$/.test(c) || /^[rqk]/.test(c)) fail(`模板 ${t} 的代號 ${c} 要 2 個小寫字母、不能 r／q／k 開頭`);
      if (codes.includes(c) || Object.keys(gc).some(s => s !== t && gc[s] === c)) fail(`模板 ${t} 的代號 ${c} 已經有人用`);
    });
    Object.keys(lx).forEach(k => { if (k in lex) fail(`lex.${k} 已經有了（國一詞庫不准改，新詞放新 key）`); });
    us.forEach(u => { u.i = UNITS.length; IDX[u.id] = u.i; UNITS.push(u); });
    MOCKS.push(...ms); Object.assign(GATE, gate); Object.assign(GC, gc); Object.assign(lex, lx);
    return G7;
  }
  // 給國二核心（data/textbook-g8.js）寫新模板用的內部工具：照國一同一套 key、候選清單紀錄、空格、簡答。單元包不准用（只准呼叫 G7.gen.*／G7.rep.*）
  const _kit = { need, fin, repFin, repDone, B, BE4, WAS4, rng, shuf, hash, cap, uniq, zhSp, okU, subjU, qOf, beOf, wasOf, three, yn, AUXF, clause, clauseGen, clauseSents, clauseReps, verbBlank, combos, pickAdv, candLog };

  const G7 = { UNITS, IDX, MOCKS, GATE, LIMIT, lex, morph, num, ord, gen, rep, unit, words, listen, ed, count, total, units, errors, pending: pend, extend, _kit, _hash: H6, _gc: GC, _cand: CAND, _candL: CANDL, isTpl };
  root.G7 = G7;
  if (typeof module !== 'undefined' && module.exports) module.exports = G7;
})(typeof window !== 'undefined' ? window : globalThis);
