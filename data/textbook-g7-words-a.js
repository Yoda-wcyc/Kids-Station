/* 國一英文 textbook-g7-words-a.js（G7_ENGLISH_SPEC §5-3、§11-1）— 作者包 EN-W，2026-12-03，單元：七上 g7a-u0、g7a-u1、g7a-u2、g7a-u3、g7a-u4、g7a-u5、g7a-u6、g7a-u7。
   每單元：groups＝本單元新字（表一 lv2／lv3＋表二依主題挑的字，wordKey）、review＝國小複習（表一 lv1，只補 tb7r、不算新字）、tz＝這單元要特別指定的中文（選填）。
   全冊新字 1,000（七上 484、七下 516）＝表一 lv2＋lv3 827 字全部分到＋表二 173 字；國小複習 388 字全部分到；每個字只屬一個單元。只寫資料，不改 data/words*.js。 */
(function () {
G7.words('en-g7a-u0', {
  groups: [
    { key: 'num', title: '數字 13～100', icon: '🔢', words: [
      'zero', 'thirteen', 'fifteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety',
      'hundred'
    ] },
    { key: 'class', title: '教室用語', icon: '🏫', words: [
      'classroom', 'english', 'lesson', 'question', 'answer', 'homework', 'page'
    ] },
    { key: 'country', title: '國家與稱呼', icon: '🌏', words: [
      'country', 'america', 'american', 'china', 'r-o-c', 'u-s-a', 'foreigner', 'age', 'ms', 'sir', 'miss-title'
    ] }
  ],
  review: [
    'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'fourteen',
    'sixteen', 'seventeen', 'eighteen', 'nineteen', 'number', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'a',
    'the', 'hello', 'hi', 'hey', 'good-bye', 'welcome', 'yes', 'no', 'ok', 'please', 'name', 'taiwan', 'book',
    'pen', 'pencil', 'eraser', 'ruler', 'bag', 'desk', 'chair', 'teacher', 'student', 'school', 'class',
    'blackboard', 'chinese', 'classmate', 'paper', 'word', 'and', 'but', 'or', 'so', 'too', 'also', 'very',
    'really', 'not', 'of', 'to', 'for', 'from', 'with', 'only', 'up', 'down', 'out', 'more', 'every', 'all',
    'again', 'about'
  ],
  tz: { 'r-o-c': '中華民國（臺灣）' }
});

G7.words('en-g7a-u1', {
  groups: [
    { key: 'family', title: '家人親戚', icon: '👪', words: [
      'uncle', 'aunt', 'cousin', 'son', 'daughter', 'parent', 'husband', 'wife', 'relative', 'married'
    ] },
    { key: 'job1', title: '職業（一）', icon: '👩‍⚕️', words: [
      'actor', 'actress', 'boss', 'businessman', 'clerk', 'dentist', 'driver', 'engineer', 'farmer', 'fisherman',
      'housewife', 'job', 'lawyer', 'mailman'
    ] },
    { key: 'job2', title: '職業（二）', icon: '👮', words: [
      'officer', 'police', 'reporter', 'salesman', 'secretary', 'shopkeeper', 'singer', 'soldier', 'waiter',
      'waitress', 'worker', 'writer', 'business'
    ] },
    { key: 'look', title: '外表', icon: '🙂', words: [
      'handsome', 'beautiful', 'cute', 'lovely', 'ugly', 'fat', 'thin', 'slim', 'young', 'strong', 'weak', 'rich',
      'poor'
    ] },
    { key: 'person', title: '個性', icon: '😊', words: [
      'smart', 'kind', 'friendly', 'honest', 'lazy', 'polite', 'brave', 'hard-working', 'helpful', 'famous', 'wise',
      'stupid', 'serious', 'crazy', 'shy'
    ] }
  ],
  review: [
    'father', 'mother', 'brother', 'sister', 'grandfather', 'grandmother', 'baby', 'family', 'boy', 'girl', 'man',
    'woman', 'child', 'kid', 'friend', 'people', 'mr', 'mrs', 'doctor', 'nurse', 'big', 'small', 'tall', 'short',
    'long', 'good', 'new', 'old', 'pretty', 'nice', 'happy', 'sad', 'be', 'what', 'who', 'meet', 'bad', 'great'
  ],
  tz: { business: '生意' }
});

G7.words('en-g7a-u2', {
  groups: [
    { key: 'animal', title: '動物', icon: '🐾', words: [
      'zebra', 'snake', 'turtle', 'mouse', 'sheep', 'bat', 'fox', 'goat', 'goose', 'hen', 'insect', 'rat', 'spider',
      'tail'
    ] },
    { key: 'stat', title: '文具', icon: '✏️', words: [
      'notebook', 'chalk', 'glue', 'marker', 'tape', 'workbook', 'envelope', 'stamp', 'postcard', 'letter'
    ] },
    { key: 'thing', title: '日用品', icon: '🧺', words: [
      'basket', 'camera', 'cellphone', 'comb', 'fork', 'knife', 'spoon', 'wallet', 'watch-wrist', 'glasses', 'fan'
    ] },
    { key: 'thing2', title: '身邊的東西', icon: '📦', words: [
      'map', 'robot', 'ticket', 'button', 'pin', 'rope', 'tool', 'photo', 'bell', 'comic', 'string', 'package',
      'newspaper', 'radio', 'file', 'item'
    ] },
    { key: 'cloth', title: '衣物配件', icon: '👖', words: [
      'belt', 'glove', 'jeans', 'mask', 'pocket', 'sweater', 'tie', 'uniform'
    ] },
    { key: 'kind', title: '種類大小', icon: '🔷', words: [
      'kind-type', 'size', 'shape', 'circle', 'angle', 'dot'
    ] }
  ],
  review: [
    'cat', 'dog', 'bird', 'fish', 'pig', 'cow', 'duck', 'horse', 'rabbit', 'monkey', 'tiger', 'lion', 'bear',
    'elephant', 'chicken', 'animal', 'ant', 'bee', 'bug', 'butterfly', 'frog', 'pet', 'puppy', 'box', 'card',
    'cup', 'doll', 'key', 'kite', 'toy', 'umbrella', 'red', 'blue', 'green', 'yellow', 'black', 'white', 'pink',
    'purple', 'brown', 'color', 'cap', 'clothes', 'coat', 'dress', 'hat', 'jacket', 'pants', 'shirt', 'shoe',
    'shorts', 'skirt', 'socks', 't-shirt', 'this', 'that', 'these', 'those', 'thing'
  ],
  tz: { bat: '蝙蝠', fan: '電風扇', letter: '信' }
});

G7.words('en-g7a-u3', {
  groups: [
    { key: 'room', title: '家裡的房間', icon: '🏠', words: [
      'apartment', 'kitchen', 'bedroom', 'bathroom', 'living-room', 'dining-room', 'balcony', 'yard', 'garden',
      'restroom', 'stairs', 'floor'
    ] },
    { key: 'furn', title: '家具家電', icon: '🛋️', words: [
      'sofa', 'couch', 'lamp', 'drawer', 'refrigerator', 'blanket', 'towel', 'shower', 'bath', 'seat'
    ] },
    { key: 'furn2', title: '還有這些', icon: '🪞', words: [
      'closet', 'curtain', 'mirror', 'shelf', 'bookcase', 'pillow', 'toilet', 'toothbrush', 'soap', 'sink', 'roof',
      'garage'
    ] },
    { key: 'prep', title: '在哪裡（位置）', icon: '📍', words: [
      'above', 'below', 'beside', 'between', 'around', 'over', 'into', 'front', 'middle', 'corner', 'side', 'top',
      'bottom', 'inside', 'outside'
    ] },
    { key: 'trash', title: '倒垃圾', icon: '🗑️', words: [
      'garbage', 'trash', 'ground', 'gate', 'somewhere', 'case', 'pipe', 'gas', 'off', 'own', 'mail'
    ] },
    { key: 'size', title: '什麼樣（大小寬窄）', icon: '📏', words: [
      'large', 'low', 'wide', 'thick'
    ] }
  ],
  review: [
    'house', 'room', 'bed', 'door', 'table', 'wall', 'window', 'light', 'here', 'there', 'near', 'behind', 'under',
    'in', 'on', 'at', 'left', 'where'
  ],
  tz: { over: '在…上方' }
});

G7.words('en-g7a-u4', {
  groups: [
    { key: 'body', title: '身體部位', icon: '🖐️', words: [
      'finger', 'tooth', 'face', 'shoulder', 'knee', 'back', 'lip', 'nail', 'toe', 'throat', 'stomach', 'heart'
    ] },
    { key: 'act', title: '動作指令', icon: '👉', words: [
      'open', 'close', 'listen', 'speak', 'wash', 'help', 'come', 'push', 'pull', 'hurry', 'enter', 'follow',
      'repeat', 'point', 'touch', 'raise', 'shout', 'clap', 'pick', 'throw'
    ] },
    { key: 'act2', title: '一起做', icon: '🤝', words: [
      'smile', 'laugh', 'hold', 'turn', 'move', 'stay', 'leave', 'let', 'excuse', 'worry', 'forget', 'remember',
      'together'
    ] },
    { key: 'go', title: "Let's go 去哪裡", icon: '🚶', words: [
      'museum', 'beach', 'mountain', 'restaurant', 'supermarket', 'bookstore', 'theater'
    ] },
    { key: 'rule', title: '規則與感覺', icon: '⚠️', words: [
      'rule', 'sign', 'careful', 'dangerous', 'quiet', 'noisy', 'safe', 'afraid', 'scared', 'glad', 'mad', 'angry',
      'tired'
    ] }
  ],
  review: [
    'head', 'eye', 'ear', 'nose', 'mouth', 'hand', 'foot', 'leg', 'arm', 'hair', 'body', 'neck', 'sick', 'go',
    'see', 'look', 'sit', 'stand', 'stop', 'put', 'take', 'bring', 'give', 'tell', 'say', 'talk', 'thank', 'wait',
    'feel'
  ],
  tz: { back: '背' }
});

G7.words('en-g7a-u5', {
  groups: [
    { key: 'sport', title: '運動', icon: '🏸', words: [
      'badminton', 'tennis', 'exercise', 'player', 'race', 'sports', 'team', 'chess', 'dodgeball', 'volleyball',
      'table-tennis'
    ] },
    { key: 'may', title: '可以嗎', icon: '🙋', words: [
      'could', 'may', 'must', 'should'
    ] },
    { key: 'music', title: '樂器與才藝', icon: '🎸', words: [
      'drum', 'guitar', 'piano', 'violin', 'flute', 'trumpet', 'band', 'magic', 'trick', 'hobby'
    ] },
    { key: 'can', title: '會做的事', icon: '💪', words: [
      'draw', 'climb', 'ride', 'fly', 'cook', 'bake', 'act', 'sail', 'surf', 'hike', 'jog', 'kick', 'hit', 'paint',
      'type', 'spell', 'build', 'fix', 'drive', 'carry', 'camp', 'dig'
    ] },
    { key: 'play', title: '遊戲場', icon: '🛝', words: [
      'swing', 'seesaw', 'slide', 'blow', 'roll', 'hide', 'guess'
    ] },
    { key: 'good', title: '做得好嗎', icon: '🏆', words: [
      'prize', 'lose', 'practice', 'cheer', 'able', 'quick', 'excellent', 'wonderful', 'special', 'easy',
      'difficult'
    ] }
  ],
  review: [
    'run', 'jump', 'swim', 'sing', 'dance', 'play', 'read', 'write', 'baseball', 'basketball', 'soccer', 'game',
    'catch', 'fast', 'slow', 'well', 'can', 'win', 'fun', 'funny', 'ready', 'try', 'hard', 'high', 'little'
  ],
  tz: { act: '表演', fly: '飛；放（風箏）' }
});

G7.words('en-g7a-u6', {
  groups: [
    { key: 'day', title: '星期', icon: '📅', words: [
      'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'week'
    ] },
    { key: 'clock', title: '時間', icon: '⏰', words: [
      'second-time', 'minute', 'hour', 'quarter', 'a-m', 'p-m', 'noon', 'afternoon', 'evening', 'tonight', 'moment',
      'midnight', 'weekday'
    ] },
    { key: 'doing', title: '正在做', icon: '🏃', words: [
      'shine', 'ring', 'wave', 'sell', 'buy', 'send', 'upload', 'download', 'copy', 'paste', 'check', 'feed', 'hang',
      'pack', 'prepare', 'knock'
    ] },
    { key: 'media', title: '看與聽', icon: '📺', words: [
      'video', 'program', 'internet', 'e-mail', 'screen', 'news', 'noise', 'sound'
    ] },
    { key: 'now', title: '現在與等一下', icon: '⌛', words: [
      'soon', 'later', 'then', 'busy', 'free', 'end', 'start', 'begin', 'finish', 'dream', 'share', 'spend', 'drop',
      'fall', 'trouble', 'problem', 'matter', 'meeting', 'plan', 'idea'
    ] }
  ],
  review: [
    'day', 'morning', 'night', 'today', 'now', 'o-clock', 'time', 'clock', 'eat', 'drink', 'sleep', 'brush', 'cry',
    'call', 'computer', 'telephone', 'television', 'movie', 'song', 'picture', 'before', 'after'
  ]
});

G7.words('en-g7a-u7', {
  groups: [
    { key: 'town', title: '社區', icon: '🏘️', words: [
      'city', 'town', 'street', 'road', 'sidewalk', 'block', 'bridge', 'bank', 'post-office', 'church', 'temple',
      'office', 'factory', 'farm', 'castle', 'center', 'department-store', 'hotel', 'market', 'hospital', 'station',
      'area', 'far', 'square'
    ] },
    { key: 'school', title: '學校設施', icon: '🏫', words: [
      'library', 'gym', 'pool', 'elementary-school', 'junior-high-school', 'senior-high-school', 'bench',
      'cafeteria', 'building', 'hall'
    ] },
    { key: 'place2', title: '附近有什麼', icon: '🏪', words: [
      'village', 'tower', 'convenience-store', 'parking-lot', 'neighbor', 'visitor'
    ] },
    { key: 'nature', title: '自然景物', icon: '🏞️', words: [
      'hill', 'island', 'lake', 'pond', 'river', 'rock', 'plant', 'rose'
    ] },
    { key: 'zoo', title: '動物園', icon: '🦒', words: [
      'panda', 'kangaroo', 'koala', 'hippo', 'deer', 'dolphin', 'whale', 'shark', 'eagle', 'parrot', 'wolf', 'crab',
      'cage'
    ] },
    { key: 'some', title: '有多少', icon: '🔢', words: [
      'any', 'a-few', 'several', 'enough'
    ] }
  ],
  review: [
    'home', 'park', 'zoo', 'store', 'shop', 'place', 'playground', 'flower', 'grass', 'tree', 'sea', 'sky', 'sun',
    'moon', 'star', 'many', 'some', 'count'
  ],
  tz: { block: '街區', square: '廣場' }
});
})();
