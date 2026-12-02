/* 💰 小小巴菲特 第 4 級〈聰明的大人〉第 5 單元：分享。規格：kids-member/docs/FINANCE_SPEC.md §1、§2。
   comic＝短漫畫（comics/CONTRACT.md §3、§13 格式），finance/comic.html?u=f4u5 播；Yoda 老師＝f_yoda 道具。
   分享罐＝全站一起完成目標（愛心進度條，見 finance/jars.html）；用的是學習幣，不是真錢。用語只說「分享」「一起完成目標」。
   prac 10 題 d 由易到難；exam 5 題，第 5 題是判斷題。只考漫畫和重點卡講過的。 */
(function (root) {
  'use strict';
  (root.FIN_DATA = root.FIN_DATA || {}).f4u5 = {
    id: 'f4u5', lv: 4, lvName: '聰明的大人', no: 5, title: '分享',
    goal: '知道分享讓大家更好；分享罐的學習幣會加進全站一起完成的目標。',
    passMsg: '及格了！每人分享一點，大家就能一起完成目標 💝',
    comic: {
      id: 'f4u5', title: '分享',
      series: { zh: '小小巴菲特', en: 'LITTLE BUFFETT' },
      pages: [
        { layout: 'trio', panels: [
          { scene: 'room', sceneOpt: { wall: 'cream', hz: .76 }, shot: '寬格：房間裡，阿凱拿著剛賺到的學習幣很得意，小禾在筆記本上分罐子',
            actors: [
              { c: 'kai', x: 380, y: 326, s: .86, pose: 'hold', expr: 'grin', hold: 'coin', flip: 1, look: -.6 },
              { c: 'he', x: 560, y: 330, s: .84, pose: 'hold', expr: 'happy', hold: 'notebook', flip: 1, look: -.5 }
            ],
            bubbles: [
              { t: '我有 100 個學習幣！\n全部拿去花！', x: 290, y: 10, w: 290, fs: 22, tail: [372, 168] },
              { t: '我要分一點\n到分享罐。', x: 584, y: 84, w: 190, fs: 21, tail: [568, 180] }
            ],
            caption: [{ t: '拿到學習幣的那天', x: 0, y: 296 }] },
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '大格：阿凱捨不得；Yoda 老師的剪影從右下出現',
            props: [{ k: 'f_yoda', x: 410, y: 686, H: 360 }],
            actors: [{ c: 'kai', x: 160, y: 650, s: 1.25, pose: 'think', expr: 'worry', hold: 'coin', look: .2 }],
            bubbles: [
              { t: '分享出去，\n我不就變少了？', x: 14, y: 16, w: 270, kind: 'think', fs: 23 },
              { t: '你的罐子少一點，\n大家的目標\n會往前一大步。', x: 266, y: 150, w: 230, fs: 23, tail: [400, 360] }
            ],
            tag: { t: 'Yoda 老師登場', left: 300, top: 640 } },
          { scene: 'flat', sceneOpt: { c: 'cream' }, shot: '細長格：阿凱閉眼想像全站的小朋友',
            actors: [{ c: 'kai', x: 121, y: 760, s: 1.7, pose: 'think', expr: 'think', bust: 1 }],
            bubbles: [
              { t: '每個人\n都分一點……', x: 10, y: 20, w: 222, kind: 'think', fs: 21 },
              { t: '加起來\n就很多了！', x: 10, y: 150, w: 222, kind: 'think', fs: 21 }
            ] }
        ] },
        { layout: 'wide2', panels: [
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '寬格：Yoda 老師的兩張字卡，兄妹在下面點頭',
            props: [{ k: 'f_yoda', x: 390, y: 470, H: 200 }],
            cards: [
              { icon: 'people', x: 14, y: 16, w: 360, t: '分享：把自己的東西、時間或本事，分一點給別人。' },
              { icon: 'star', x: 406, y: 16, w: 360, t: '分享罐：全站一起把愛心進度條填滿，一起完成目標。' }
            ],
            actors: [
              { c: 'kai', x: 130, y: 460, s: .72, pose: 'raise', expr: 'happy', look: .4 },
              { c: 'he', x: 650, y: 462, s: .72, pose: 'write', expr: 'happy', hold: 'notebook', flip: 1, look: -.4 }
            ] },
          { scene: 'room', sceneOpt: { wall: 'cream', hz: .7 }, shot: '中景：阿凱把學習幣放進分享罐',
            back: [{ k: 'sign', t: '分享罐', x: 150, y: 150, W: 140, H: 46, fs: 26 }],
            actors: [{ c: 'kai', x: 150, y: 520, s: .95, pose: 'offer', expr: 'grin', hold: 'coin' }],
            bubbles: [{ t: '我也放 10 個，\n進度條動了！', x: 10, y: 196, w: 200, fs: 23, tail: [140, 318] }],
            sfx: [{ t: '叮！', x: 210, y: 260, fs: 40, rot: 8 }] },
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '收尾：阿凱笑得很開心，小禾比讚；旁白是口訣',
            actors: [
              { c: 'kai', x: 130, y: 470, s: 1, pose: 'raise', expr: 'happy', look: .4 },
              { c: 'he', x: 340, y: 474, s: .95, pose: 'raise', expr: 'grin', flip: 1, look: -.4 }
            ],
            bubbles: [
              { t: '分享出去拿不回來，\n可是好開心！', x: 10, y: 12, w: 270, fs: 21, tail: [130, 270] },
              { t: '我教同學\n算數學，\n也是分享！', x: 290, y: 130, w: 164, fs: 22, tail: [340, 290] }
            ],
            caption: [{ t: 'Yoda 老師的口訣：\n一人一點點，大家一大步。', x: 0, y: 476, w: 464, dark: false }] }
        ] }
      ]
    },
    recap: [
      { h: '分享', t: '把自己的東西、時間或本事，分一點給別人。' },
      { h: '不只是錢', t: '分同學一張貼紙、教同學功課、陪生病的同學聊天，都是分享。' },
      { h: '分享罐', t: '學習幣放進分享罐，會加進全站一起完成的目標，愛心進度條就往前走。' },
      { h: '想清楚再分', t: '分享出去就拿不回來，也不能再拿去花；分自己願意的就好。' },
      { h: '一點點加起來', t: '每個人分一點，加起來就能一起完成大目標。' }
    ],
    prac: [
      { id: 'f4u5-p01', d: 1, type: 'tf', q: '把自己的東西或時間分一點給別人，就是分享。', a: true, why: '分享可以是東西、時間，也可以是本事。' },
      { id: 'f4u5-p02', d: 1, type: 'tf', q: '學習幣放進分享罐以後，還可以再拿回來花。', a: false, why: '分享出去就拿不回來，也不能再拿去花，所以要想清楚再分。' },
      { id: 'f4u5-p03', d: 1, type: 'mc', q: '下面哪一件事是分享？', opts: ['教同學算數學', '把別人的筆拿走', '一個人吃完全部點心'], a: 0, why: '把自己會的本事教給同學，是分享。' },
      { id: 'f4u5-p04', d: 1, type: 'calc', q: '小禾有 50 個學習幣，放 10 個進分享罐。她還剩幾個？', a: 40, unit: '個', why: '50 − 10 ＝ 40，還剩 40 個。' },
      { id: 'f4u5-p05', d: 2, type: 'match', q: '這是哪一種分享？配配看。', pairs: [['分同學一張貼紙', '分享東西'], ['陪生病的同學聊天', '分享時間'], ['教同學摺紙飛機', '分享本事'], ['學習幣放進分享罐', '一起完成全站目標']], why: '東西、時間、本事都可以分享；分享罐是全站一起完成目標。' },
      { id: 'f4u5-p06', d: 2, type: 'calc', q: '全站的目標是 1000 個學習幣，已經有 700 個。還差幾個？', a: 300, unit: '個', why: '1000 − 700 ＝ 300，還差 300 個。' },
      { id: 'f4u5-p07', d: 2, type: 'tf', q: '分享一定要分很多，分一點點沒有用。', a: false, why: '每個人分一點，加起來就很多，一樣能讓目標往前走。' },
      { id: 'f4u5-p08', d: 3, type: 'calc', q: '班上 25 個同學，每人往分享罐放 4 個學習幣。加起來是幾個？', a: 100, unit: '個', why: '25 × 4 ＝ 100，一人一點點，加起來 100 個。' },
      { id: 'f4u5-p09', d: 3, type: 'order', q: '拿到學習幣想分享，照順序排。', items: ['拿到學習幣', '先想好要分多少', '放進分享罐', '看愛心進度條往前走'], why: '先想清楚要分多少，再放進分享罐，進度條就會往前走。' },
      { id: 'f4u5-p10', d: 3, type: 'mc', q: '阿凱說：「我只放 5 個，太少了，乾脆不要分享。」哪一句回答最好？', opts: ['每人一點點，加起來就很多', '對，太少就不用分享了', '要分就要全部都放進去', '分享只是大人做的事'], a: 0, why: '每個人分一點，加起來就能一起完成目標。分多少，自己想清楚、願意就好。' }
    ],
    exam: [
      { id: 'f4u5-t1', d: 1, type: 'tf', q: '分享罐裡的學習幣，會加進全站一起完成的目標。', a: true, why: '分享罐是全站一起把愛心進度條填滿。' },
      { id: 'f4u5-t2', d: 1, type: 'mc', q: '哪一件事是分享？', opts: ['分同學一張貼紙', '搶走同學的點心', '弄壞同學的鉛筆'], a: 0, why: '把自己的貼紙分給同學，是分享。' },
      { id: 'f4u5-t3', d: 2, type: 'calc', q: '全站目標是 2000 個學習幣，已經有 1500 個。還差幾個才完成？', a: 500, unit: '個', why: '2000 − 1500 ＝ 500，還差 500 個。' },
      { id: 'f4u5-t4', d: 2, type: 'mc', q: '放進分享罐的學習幣，會怎樣？', opts: ['拿不回來，也不能再花', '一週後自動回到花用罐', '可以隨時拿回來用'], a: 0, why: '分享出去就拿不回來，也不能再拿去花。' },
      { id: 'f4u5-t5', d: 3, type: 'mc', q: '誰的說法最正確？', opts: ['小明：「分享只能分錢，其他都不算。」', '小美：「每人分一點，就能一起完成目標。」', '小華：「分享出去的，隨時可以拿回來。」', '小安：「分很少就沒有用，乾脆不要分。」'], a: 1, why: '一人一點點，加起來就能一起完成目標。東西、時間、本事都能分享；分享出去的拿不回來。' }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
