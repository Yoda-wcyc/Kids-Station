/* 國二英文 textbook-g8-words-a.js（G8_ENGLISH_SPEC §6）— 作者包 E8-W，2026-12-03，單元：八上 g8a-u1～g8a-u6。
   每單元：groups＝本單元新字（表二 moe800 − 國一已標 tb 的字，wordKey）、review＝國一字複習（國一 1,000 新字，只補 tb7r、不算新字）、tz＝這單元要特別指定的中文（選填）。
   八上新字 165（28＋27＋27＋28＋27＋28）；表二已沒有 weather 標籤的字，g8a-u1 的天氣主題全靠 review 補。只寫資料，不改 data/words*.js。 */
(function () {
G7.words('en-g8a-u1', {
  groups: [
    { key: 'wear', title: '換季衣物', icon: '🧥', words: [
      'blouse', 'underwear', 'pajamas', 'slippers', 'suit', 'trousers', 'vest', 'fashionable'
    ] },
    { key: 'gift', title: '送禮小物', icon: '🎁', words: [
      'handkerchief', 'earrings', 'necklace', 'colorful', 'golden', 'silver', 'offer', 'receive'
    ] },
    { key: 'view', title: '旅途風景', icon: '🏞️', words: [
      'scenery', 'shore', 'coast', 'sand', 'marvelous', 'woods', 'leaf', 'branch', 'fantastic', 'beauty', 'peaceful',
      'pleasant'
    ] }
  ],
  review: [
    'weather', 'climate', 'season', 'temperature', 'degree', 'warm', 'cool', 'wind', 'fog', 'foggy', 'snowy',
    'humid', 'freezing', 'heat', 'storm', 'stormy', 'thunder', 'lightning', 'rainbow', 'snowman', 'raincoat',
    'scarf', 'glove', 'sweater', 'swimsuit', 'sneakers', 'jeans', 'wet', 'dry', 'beach', 'ocean', 'island',
    'mountain', 'lake', 'nature', 'trip', 'vacation', 'gift', 'present', 'postcard', 'send', 'lend'
  ],
  tz: { trousers: '長褲', suit: '西裝；套裝', shore: '岸邊；海邊', woods: '樹林', offer: '提供；給（某人某物）', receive: '收到' }
});

G7.words('en-g8a-u2', {
  groups: [
    { key: 'campus', title: '校園生活', icon: '🏫', words: [
      'campus', 'locker', 'semester', 'term', 'principal', 'backpack', 'absent', 'attention', 'aloud', 'chart', 'poem', 'underline'
    ] },
    { key: 'club', title: '社團活動', icon: '🎭', words: [
      'speech', 'debate', 'discussion', 'instrument', 'jazz', 'frisbee', 'skate', 'event', 'talent'
    ] },
    { key: 'do', title: '社團裡做的事', icon: '🛠️', words: [
      'create', 'gather', 'select', 'print', 'message', 'pardon'
    ] }
  ],
  review: [
    'club', 'activity', 'member', 'team', 'band', 'join', 'practice', 'music', 'guitar', 'drum', 'piano', 'violin',
    'flute', 'trumpet', 'chess', 'badminton', 'volleyball', 'dodgeball', 'table-tennis', 'match', 'player', 'coach',
    'project', 'report', 'diary', 'exam', 'quiz', 'library', 'cafeteria', 'gym', 'court', 'classroom',
    'cellphone', 'e-mail', 'conversation', 'introduce', 'invite', 'invitation', 'decide', 'hobby', 'interest'
  ],
  tz: { term: '學期', principal: '校長', skate: '溜冰；溜直排輪', print: '印出；列印', message: '留言；訊息', pardon: '（沒聽清楚）請再說一次', chart: '圖表' }
});

G7.words('en-g8a-u3', {
  groups: [
    { key: 'home', title: '家裡的角落', icon: '🏠', words: [
      'armchair', 'basement', 'ceiling', 'dresser', 'furniture', 'mat', 'tub'
    ] },
    { key: 'chore', title: '做家事用得到', icon: '🧽', words: [
      'bucket', 'lid', 'teapot', 'saucer', 'iron', 'lock'
    ] },
    { key: 'night', title: '那一晚', icon: '🌙', words: [
      'dawn', 'sleepy', 'asleep', 'silent', 'sudden', 'rush', 'yell', 'disappear'
    ] },
    { key: 'dream', title: '惡夢與心情', icon: '😱', words: [
      'nervous', 'fear', 'horrible', 'frighten', 'monster', 'cockroach'
    ] }
  ],
  review: [
    'housework', 'mop', 'sweep', 'wash', 'clean', 'dish', 'kitchen', 'living-room', 'bedroom', 'bathroom', 'sink',
    'stove', 'oven', 'microwave', 'refrigerator', 'shower', 'towel', 'soap', 'trash', 'garbage', 'blanket',
    'pillow', 'lamp', 'curtain', 'sofa', 'stairs', 'upstairs', 'downstairs', 'a-m', 'p-m', 'half', 'quarter',
    'midnight', 'noon', 'minute', 'moment', 'scared', 'afraid', 'dream', 'ghost', 'noise', 'dark'
  ],
  tz: { iron: '熨斗；燙（衣服）', mat: '地墊；墊子', saucer: '小碟子', lid: '蓋子', tub: '浴缸', lock: '鎖上', rush: '衝；匆忙趕去' }
});

G7.words('en-g8a-u4', {
  groups: [
    { key: 'job1', title: '職業（一）', icon: '🎨', words: [
      'artist', 'musician', 'painter', 'magician', 'journalist', 'scientist', 'professor'
    ] },
    { key: 'job2', title: '職業（二）', icon: '💼', words: [
      'assistant', 'babysitter', 'barber', 'hairdresser', 'judge', 'manager', 'diplomat', 'employ', 'hire'
    ] },
    { key: 'trait', title: '適合這份工作的人', icon: '💪', words: [
      'confident', 'curious', 'patient', 'diligent', 'responsible', 'skillful', 'intelligent'
    ] },
    { key: 'goal', title: '朝夢想前進', icon: '🎯', words: [
      'goal', 'skill', 'courage', 'admire', 'inspire'
    ] }
  ],
  review: [
    'job', 'actor', 'actress', 'boss', 'businessman', 'clerk', 'dentist', 'engineer', 'farmer', 'fisherman', 'guard',
    'guide', 'lawyer', 'mailman', 'mechanic', 'officer', 'police', 'reporter', 'sailor', 'salesman', 'secretary',
    'shopkeeper', 'singer', 'soldier', 'waiter', 'worker', 'writer', 'coach', 'driver', 'captain', 'dream',
    'future', 'hope', 'want', 'plan', 'decide', 'enjoy', 'hobby', 'hard-working', 'helpful'
  ],
  tz: { judge: '法官；評審', assistant: '助理', patient: '有耐心的', employ: '雇用', hire: '雇用' }
});

G7.words('en-g8a-u5', {
  groups: [
    { key: 'place', title: '城市裡的地方', icon: '🏙️', words: [
      'mall', 'drugstore', 'department', 'company', 'men-s-room', 'women-s-room', 'address', 'position'
    ] },
    { key: 'way', title: '指路', icon: '🧭', words: [
      'step', 'curve', 'edge', 'spot', 'section', 'among', 'beyond', 'search', 'return'
    ] },
    { key: 'trip', title: '交通與旅行', icon: '🚆', words: [
      'electric', 'direct', 'travel', 'overseas', 'distant', 'local', 'central', 'crowded', 'narrow', 'broad'
    ] }
  ],
  review: [
    'station', 'platform', 'passenger', 'airport', 'flight', 'metro', 'mrt', 'subway', 'taxi', 'scooter',
    'motorcycle', 'ship', 'helicopter', 'highway', 'railway', 'traffic', 'truck', 'street', 'road', 'corner',
    'block', 'bridge', 'underpass', 'overpass', 'sidewalk', 'path', 'entrance', 'exit', 'direction', 'distance',
    'east', 'west', 'north', 'south', 'far', 'across', 'along', 'toward', 'straight', 'turn', 'drive', 'ride'
  ],
  tz: { department: '部門；百貨的（某）部', step: '步；台階', spot: '地點', direct: '直達的', return: '回來；歸還', central: '中央的；市中心的' }
});

G7.words('en-g8a-u6', {
  groups: [
    { key: 'money', title: '錢從哪裡來', icon: '💰', words: [
      'cash', 'coin', 'bill', 'credit-card', 'income', 'earn', 'amount', 'altogether', 'plus', 'minus'
    ] },
    { key: 'market', title: '逛市集', icon: '🛍️', words: [
      'vendor', 'customer', 'owner', 'sample', 'bundle', 'pile', 'purse', 'fee', 'rent', 'trade'
    ] },
    { key: 'value', title: '值不值得', icon: '⚖️', words: [
      'value', 'valuable', 'extra', 'fancy', 'plain', 'waste', 'promise', 'decision'
    ] }
  ],
  review: [
    'market', 'sale', 'price', 'cheap', 'expensive', 'dollar', 'cent', 'total', 'pair', 'piece', 'dozen',
    'thousand', 'million', 'hundred', 'buy', 'sell', 'pay', 'cost', 'spend', 'save', 'choose', 'choice', 'list',
    'plan', 'tonight', 'soon', 'later', 'weekday', 'supermarket', 'department-store',
    'convenience-store', 'bakery', 'deal', 'wallet', 'useful', 'special', 'popular', 'free'
  ],
  tz: { bill: '帳單；紙鈔', sample: '試吃品；樣品', bundle: '一捆；一束', plain: '素面的；樸素的', fee: '費用', rent: '租', trade: '交換；做買賣' }
});
})();
