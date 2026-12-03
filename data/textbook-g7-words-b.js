/* 國一英文 textbook-g7-words-b.js（G7_ENGLISH_SPEC §5-3、§11-1）— 作者包 EN-W，2026-12-03，單元：七下 g7b-u1、g7b-u2、g7b-u3、g7b-u4、g7b-u5、g7b-u6、g7b-u7。
   每單元：groups＝本單元新字（表一 lv2／lv3＋表二依主題挑的字，wordKey）、review＝國小複習（表一 lv1，只補 tb7r、不算新字）、tz＝這單元要特別指定的中文（選填）。
   全冊新字 1,000（七上 484、七下 516）＝表一 lv2＋lv3 827 字全部分到＋表二 173 字；國小複習 388 字全部分到；每個字只屬一個單元。只寫資料，不改 data/words*.js。 */
(function () {
G7.words('en-g7b-u1', {
  groups: [
    { key: 'subject', title: '科目與考試', icon: '📚', words: [
      'math', 'science', 'music', 'art', 'history', 'language', 'subject', 'course', 'test', 'quiz', 'report',
      'grade', 'mark', 'geography', 'biology', 'physics', 'chemistry', 'exam', 'correct', 'error'
    ] },
    { key: 'do', title: '課後做什麼', icon: '🎒', words: [
      'collect', 'visit', 'invite', 'join', 'borrow', 'lend', 'teach', 'explain', 'understand', 'know', 'want',
      'mean', 'believe', 'hope', 'wish', 'choose', 'decide', 'agree'
    ] },
    { key: 'like', title: '喜歡什麼', icon: '❤️', words: [
      'habit', 'picnic', 'interest', 'interesting', 'boring', 'exciting', 'favorite', 'interested', 'bored',
      'excited', 'club'
    ] },
    { key: 'school', title: '學校生活', icon: '📝', words: [
      'study', 'dictionary', 'sentence', 'textbook', 'vocabulary', 'diary', 'project', 'score', 'conversation',
      'activity', 'review', 'discuss', 'introduce', 'blank', 'example', 'knowledge'
    ] },
    { key: 'who', title: '每個人、每件事', icon: '👥', words: [
      'everyone', 'everything', 'anything', 'something', 'nothing', 'someone', 'anyone', 'nobody', 'other',
      'another'
    ] }
  ],
  review: [
    'like', 'have', 'do', 'learn', 'live', 'love', 'make', 'need', 'use', 'work', 'find', 'get', 'hear', 'ask',
    'pe', 'why', 'because'
  ],
  tz: { mark: '分數', art: '美術' }
});

G7.words('en-g7b-u2', {
  groups: [
    { key: 'weather', title: '天氣', icon: '🌦️', words: [
      'weather', 'snowy', 'warm', 'cool', 'wind', 'heat', 'typhoon', 'rainbow', 'season', 'dry', 'wet', 'dark',
      'bright', 'clear'
    ] },
    { key: 'weather2', title: '天氣（進階）', icon: '⛈️', words: [
      'climate', 'degree', 'fog', 'foggy', 'freezing', 'humid', 'lightning', 'snowman', 'storm', 'stormy',
      'temperature', 'thunder'
    ] },
    { key: 'sport', title: '球類比賽', icon: '⚽', words: [
      'ball', 'bowling', 'court', 'football', 'golf', 'match', 'softball', 'victory', 'coach'
    ] },
    { key: 'chore', title: '家事', icon: '🧹', words: [
      'clean', 'mop', 'sweep', 'housework', 'dryer', 'heater', 'air-conditioner', 'carpet', 'oven', 'microwave',
      'stove', 'pan', 'wok', 'freezer', 'hanger', 'faucet'
    ] },
    { key: 'wear', title: '看天氣穿', icon: '🧣', words: [
      'raincoat', 'scarf', 'swimsuit', 'sneakers'
    ] },
    { key: 'health', title: '身體健康', icon: '🤒', words: [
      'health', 'healthy', 'medicine', 'fever', 'headache', 'sore', 'blind', 'sight', 'voice', 'height'
    ] },
    { key: 'verb', title: '每天會變', icon: '🌱', words: [
      'grow', 'keep', 'care', 'happen', 'become', 'change', 'appear', 'both', 'either', 'each'
    ] }
  ],
  review: [
    'sunny', 'rainy', 'cloudy', 'windy', 'hot', 'cold', 'cloud', 'rain', 'snow', 'spring', 'summer', 'autumn',
    'fall-season', 'winter', 'wear'
  ],
  tz: { degree: '度（溫度）', match: '比賽', court: '球場' }
});

G7.words('en-g7b-u3', {
  groups: [
    { key: 'often', title: '多常', icon: '🔁', words: [
      'never', 'seldom', 'sometimes', 'usually', 'once', 'twice', 'ever', 'still', 'just', 'almost', 'quite', 'even',
      'hardly', 'nearly', 'especially'
    ] },
    { key: 'go', title: '交通工具', icon: '🚇', words: [
      'metro', 'mrt', 'motorcycle', 'scooter', 'ship', 'taxi', 'truck', 'traffic', 'airport', 'subway', 'helicopter',
      'ambulance', 'jeep', 'wheel', 'engine', 'flat-tire'
    ] },
    { key: 'trip', title: '搭車與班機', icon: '✈️', words: [
      'airlines', 'flight', 'highway', 'passenger', 'platform', 'railroad', 'railway'
    ] },
    { key: 'way', title: '問路', icon: '🧭', words: [
      'east', 'west', 'south', 'north', 'across', 'along', 'ahead', 'through', 'away', 'toward', 'way', 'direction',
      'distance', 'entrance', 'exit', 'forward', 'backward'
    ] },
    { key: 'where', title: '在哪一邊', icon: '🗺️', words: [
      'downtown', 'downstairs', 'upstairs', 'overpass', 'underpass', 'tunnel', 'path', 'anywhere', 'everywhere',
      'cross', 'arrive', 'reach', 'mile', 'inch', 'centimeter'
    ] },
    { key: 'job', title: '路上的人', icon: '🧑‍✈️', words: [
      'guide', 'guard', 'captain', 'sailor', 'mechanic'
    ] }
  ],
  review: [
    'always', 'often', 'bicycle', 'boat', 'bus', 'car', 'train', 'airplane', 'by', 'right', 'how'
  ],
  tz: { once: '一次', way: '路' }
});

G7.words('en-g7b-u4', {
  groups: [
    { key: 'date', title: '日期', icon: '🗓️', words: [
      'first', 'second', 'third', 'date', 'month', 'year', 'calendar', 'beginning', 'future', 'past', 'during',
      'since', 'until'
    ] },
    { key: 'holiday', title: '節日', icon: '🎉', words: [
      'holiday', 'festival', 'vacation', 'easter', 'halloween', 'eve', 'gift', 'present', 'lantern', 'tradition',
      'barbecue', 'turkey', 'custom'
    ] },
    { key: 'party', title: '慶祝', icon: '🎂', words: [
      'celebrate', 'pray', 'decorate', 'greet', 'bow', 'candle', 'invitation', 'balloon', 'surprise', 'born', 'dear',
      'traditional'
    ] },
    { key: 'family', title: '親戚與客人', icon: '💒', words: [
      'wedding', 'nephew', 'niece', 'grandson', 'granddaughter', 'elder', 'guest', 'guy'
    ] },
    { key: 'plan', title: '約時間常用字', icon: '🤙', words: [
      'deal', 'else', 'except', 'actually', 'as'
    ] },
    { key: 'event', title: '活動', icon: '🎤', words: [
      'action', 'interview', 'service', 'level', 'tip'
    ] },
    { key: 'adj', title: '形容節日活動', icon: '🏮', words: [
      'national', 'public', 'main', 'common', 'simple', 'medium', 'sharp', 'gray', 'pop', 'different', 'same'
    ] },
    { key: 'joke', title: '聊天話題', icon: '💬', words: [
      'joke', 'part', 'reason'
    ] },
    { key: 'whose', title: '誰的', icon: '❓', words: [
      'whose'
    ] }
  ],
  review: [
    'january', 'february', 'march', 'april', 'may-month', 'june', 'july', 'august', 'september', 'october',
    'november', 'december', 'birthday', 'christmas', 'party', 'early', 'late', 'next', 'tomorrow', 'weekend',
    'when'
  ],
  tz: { present: '禮物' }
});

G7.words('en-g7b-u5', {
  groups: [
    { key: 'meal', title: '三餐與點心', icon: '🍱', words: [
      'breakfast', 'lunch', 'dinner', 'meal', 'menu', 'snack', 'dish', 'salad', 'soup', 'toast', 'bun', 'pie',
      'popcorn', 'cookie', 'chocolate'
    ] },
    { key: 'fruit', title: '蔬菜水果', icon: '🍉', words: [
      'vegetable', 'fruit', 'strawberry', 'watermelon', 'guava', 'lemon', 'papaya', 'peach', 'pear', 'pumpkin',
      'tomato', 'bean'
    ] },
    { key: 'meat', title: '肉和調味', icon: '🥩', words: [
      'meat', 'beef', 'pork', 'ham', 'steak', 'cheese', 'butter', 'honey', 'oil', 'salt', 'sugar', 'coffee'
    ] },
    { key: 'more', title: '還想吃', icon: '🥟', words: [
      'dumpling', 'cabbage', 'carrot', 'onion', 'potato', 'pineapple', 'mango', 'tofu', 'seafood', 'shrimp'
    ] },
    { key: 'money', title: '錢', icon: '💰', words: [
      'price', 'cheap', 'expensive', 'sale', 'cost', 'pay', 'cent', 'dollar', 'thousand', 'million', 'total',
      'which'
    ] },
    { key: 'measure', title: '量詞與容器', icon: '🍶', words: [
      'bottle', 'glass', 'piece', 'slice', 'pair', 'dozen', 'half', 'gram', 'kilogram', 'pound'
    ] },
    { key: 'few', title: '多一點少一點', icon: '⚖️', words: [
      'few', 'less', 'least', 'most'
    ] }
  ],
  review: [
    'apple', 'banana', 'egg', 'milk', 'rice', 'bread', 'cake', 'water', 'juice', 'noodles', 'candy', 'orange',
    'tea', 'hamburger', 'sandwich', 'food', 'fries', 'grape', 'hot-dog', 'ice', 'ice-cream', 'pizza', 'bowl',
    'chopsticks', 'money', 'much', 'a-little', 'a-lot', 'cut', 'sweet', 'yummy'
  ],
  tz: { dish: '一道菜', glass: '玻璃杯' }
});

G7.words('en-g7b-u6', {
  groups: [
    { key: 'time', title: '過去的時間', icon: '⏪', words: [
      'ago', 'last', 'already', 'yet', 'finally', 'while'
    ] },
    { key: 'ed1', title: '規則動詞（一）', icon: '✅', words: [
      'walk', 'watch', 'enjoy', 'rest', 'kiss', 'miss', 'notice', 'order', 'pass', 'save', 'treat', 'allow',
      'expect'
    ] },
    { key: 'ed2', title: '規則動詞（二）', icon: '🔥', words: [
      'attack', 'belong', 'boil', 'burn', 'cheat', 'cover', 'define', 'die', 'fail', 'fill', 'fry', 'hate', 'hunt',
      'kill', 'smell', 'taste'
    ] },
    { key: 'was', title: '那時候怎麼樣', icon: '😋', words: [
      'hungry', 'thirsty', 'delicious', 'full', 'dirty', 'tidy', 'lonely', 'lucky', 'terrible', 'comfortable',
      'convenient', 'fresh', 'heavy', 'loud', 'surprised', 'unhappy'
    ] },
    { key: 'where', title: '去了哪裡、遇到誰', icon: '🧳', words: [
      'bakery', 'abroad', 'stranger', 'teenager', 'person', 'group', 'member', 'pot', 'plate'
    ] },
    { key: 'note', title: '寫下來', icon: '🗒️', words: [
      'mistake', 'list', 'line', 'row', 'note', 'topic', 'maybe', 'perhaps', 'probably', 'if'
    ] }
  ],
  review: [
    'yesterday', 'wrong', 'fine'
  ],
  tz: { last: '上一個', order: '點（餐）' }
});

G7.words('en-g7b-u7', {
  groups: [
    { key: 'irr', title: '不規則動詞', icon: '🔀', words: [
      'think', 'wake', 'bite', 'break', 'fight', 'hurt', 'lead', 'rise', 'set', 'shake', 'show', 'lie'
    ] },
    { key: 'earth', title: '地球與太空', icon: '🌍', words: [
      'air', 'earth', 'earthquake', 'fire', 'land', 'mud', 'nature', 'planet', 'root', 'seed', 'space', 'world'
    ] },
    { key: 'env', title: '環境', icon: '♻️', words: [
      'environment', 'pollution', 'forest', 'ocean', 'desert', 'waterfall', 'valley', 'stream', 'recycle', 'pollute'
    ] },
    { key: 'story', title: '故事裡的人', icon: '👑', words: [
      'king', 'queen', 'giant', 'god', 'ghost', 'fool', 'leader', 'life', 'death', 'dead'
    ] },
    { key: 'feel', title: '心情與看法', icon: '💭', words: [
      'joy', 'pleasure', 'proud', 'strange', 'real', 'true', 'sure', 'important', 'possible', 'deep', 'straight',
      'round', 'successful', 'useful', 'foreign', 'popular', 'modern'
    ] },
    { key: 'trip', title: '經驗與旅行', icon: '🧭', words: [
      'experience', 'fact', 'chance', 'choice', 'power', 'smoke', 'machine', 'mind', 'trip', 'without', 'though',
      'however', 'than', 'whether'
    ] }
  ],
  review: [
    'sorry', 'story', 'will'
  ],
  tz: { set: '（太陽）落下；擺放' }
});
})();
