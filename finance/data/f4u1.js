/* 💰 小小巴菲特 第 4 級〈聰明的大人〉第 1 單元：銀行與信用卡。規格：kids-member/docs/FINANCE_SPEC.md §1、§2。
   comic＝短漫畫（comics/CONTRACT.md §3、§13 格式），finance/comic.html?u=f4u1 播；Yoda 老師＝f_yoda 道具。
   不寫真實銀行、卡片品牌；金額全是故事數字。
   prac 10 題 d 由易到難；exam 5 題，第 5 題是判斷題。只考漫畫和重點卡講過的。 */
(function (root) {
  'use strict';
  (root.FIN_DATA = root.FIN_DATA || {}).f4u1 = {
    id: 'f4u1', lv: 4, lvName: '聰明的大人', no: 1, title: '銀行與信用卡',
    goal: '知道銀行幫忙保管錢；提款卡領的是自己的錢，信用卡是先借錢、之後要還。',
    passMsg: '及格了！你分得清提款卡和信用卡哪裡不一樣 💳',
    comic: {
      id: 'f4u1', title: '銀行與信用卡',
      series: { zh: '小小巴菲特', en: 'LITTLE BUFFETT' },
      pages: [
        { layout: 'trio', panels: [
          { scene: 'room', sceneOpt: { wall: 'cream', hz: .76 }, shot: '寬格：銀行大廳，媽媽在畫面外辦事，阿凱好奇，小禾指著提款機',
            back: [{ k: 'sign', t: '銀行', x: 150, y: 150, W: 140, H: 46, fs: 26 }],
            actors: [
              { c: 'kai', x: 380, y: 326, s: .86, pose: 'point', expr: 'think', flip: 1, look: -.6 },
              { c: 'he', x: 560, y: 330, s: .84, pose: 'hold', expr: 'awe', hold: 'notebook', flip: 1, look: -.5 }
            ],
            bubbles: [
              { t: '媽媽把錢交給銀行，\n不怕不見嗎？', x: 290, y: 10, w: 290, fs: 22, tail: [372, 168] },
              { t: '機器一按，\n錢就跑出來耶！', x: 584, y: 84, w: 190, fs: 21, tail: [568, 180] }
            ],
            caption: [{ t: '週末，跟媽媽去銀行', x: 0, y: 296 }] },
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '大格：阿凱拿著銅板想不通；Yoda 老師的剪影從右下出現',
            props: [{ k: 'f_yoda', x: 410, y: 686, H: 360 }],
            actors: [{ c: 'kai', x: 160, y: 650, s: 1.25, pose: 'think', expr: 'worry', hold: 'coin', look: .2 }],
            bubbles: [
              { t: '那張卡一插進去，\n錢就變出來嗎？', x: 14, y: 16, w: 270, kind: 'think', fs: 23 },
              { t: '錢不是變出來的。\n銀行先幫你保管，\n卡是去領回來。', x: 266, y: 150, w: 230, fs: 23, tail: [400, 360] }
            ],
            tag: { t: 'Yoda 老師登場', left: 300, top: 640 } },
          { scene: 'flat', sceneOpt: { c: 'cream' }, shot: '細長格：阿凱閉眼想兩種卡',
            actors: [{ c: 'kai', x: 121, y: 760, s: 1.7, pose: 'think', expr: 'think', bust: 1 }],
            bubbles: [
              { t: '提款卡領的，\n是自己的錢？', x: 10, y: 20, w: 222, kind: 'think', fs: 21 },
              { t: '那信用卡呢？\n也一樣嗎？', x: 10, y: 150, w: 222, kind: 'think', fs: 21 }
            ] }
        ] },
        { layout: 'wide2', panels: [
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '寬格：Yoda 老師的兩張字卡，兄妹在下面點頭',
            props: [{ k: 'f_yoda', x: 390, y: 470, H: 200 }],
            cards: [
              { icon: 'question', x: 14, y: 16, w: 360, t: '銀行幫大家保管錢。提款卡是領回自己存進去的錢。' },
              { icon: 'coinI', x: 406, y: 16, w: 360, t: '信用卡是先跟銀行借錢付帳，之後一定要還。' }
            ],
            actors: [
              { c: 'kai', x: 130, y: 460, s: .72, pose: 'raise', expr: 'happy', look: .4 },
              { c: 'he', x: 650, y: 462, s: .72, pose: 'write', expr: 'happy', hold: 'notebook', flip: 1, look: -.4 }
            ] },
          { scene: 'room', sceneOpt: { wall: 'cream', hz: .7 }, shot: '中景：提款機旁，阿凱恍然大悟',
            back: [{ k: 'sign', t: '提款機', x: 150, y: 150, W: 140, H: 46, fs: 26 }],
            actors: [{ c: 'kai', x: 150, y: 520, s: .95, pose: 'hold', expr: 'shock', hold: 'coin' }],
            bubbles: [{ t: '錢是媽媽\n先存進去的！', x: 10, y: 196, w: 180, fs: 23, tail: [140, 318] }],
            sfx: [{ t: '喔～', x: 210, y: 260, fs: 40, rot: 8 }] },
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '收尾：阿凱比出說明的手勢，小禾在筆記本上寫；旁白是口訣',
            actors: [
              { c: 'kai', x: 130, y: 470, s: 1, pose: 'raise', expr: 'smug', look: .4 },
              { c: 'he', x: 340, y: 474, s: .95, pose: 'write', expr: 'grin', hold: 'notebook', flip: 1, look: -.4 }
            ],
            bubbles: [
              { t: '刷信用卡不是不用錢，\n是先借、之後要還！', x: 10, y: 12, w: 270, fs: 21, tail: [130, 270] },
              { t: '下個月的帳單\n記得繳清喔！', x: 286, y: 130, w: 174, fs: 22, tail: [340, 290] }
            ],
            caption: [{ t: 'Yoda 老師的口訣：\n領的是自己的，刷的要還。', x: 0, y: 476, w: 464, dark: false }] }
        ] }
      ]
    },
    recap: [
      { h: '銀行', t: '幫大家保管錢，要用的時候再領出來。' },
      { h: '提款卡', t: '領的是自己存進銀行的錢；沒存錢，就領不到。' },
      { h: '信用卡', t: '先跟銀行借錢付帳，之後一定要還。' },
      { h: '卡片不是魔法', t: '卡片不會變出錢，錢都是大人工作賺來、存進去的。' },
      { h: '小提醒', t: '卡片和密碼要收好，不能給別人。' }
    ],
    prac: [
      { id: 'f4u1-p01', d: 1, type: 'tf', q: '銀行可以幫大家保管錢。', a: true, why: '把錢存進銀行，銀行幫你保管，要用的時候再領出來。' },
      { id: 'f4u1-p02', d: 1, type: 'tf', q: '用提款卡領錢，領的是銀行送你的錢。', a: false, why: '提款卡領的是自己存進銀行的錢，不是銀行送的。' },
      { id: 'f4u1-p03', d: 1, type: 'tf', q: '用信用卡買東西，之後一定要還錢。', a: true, why: '信用卡是先跟銀行借錢付帳，之後一定要還。' },
      { id: 'f4u1-p04', d: 1, type: 'mc', q: '用信用卡付錢，是怎麼一回事？', opts: ['先跟銀行借錢，之後要還', '用自己存好的錢，不用還', '銀行送給你的錢，不用還'], a: 0, why: '信用卡是先借錢付帳，之後要還給銀行。' },
      { id: 'f4u1-p05', d: 2, type: 'match', q: '把名字和它的意思配起來。', pairs: [['銀行', '幫大家保管錢'], ['提款卡', '領回自己存的錢'], ['信用卡', '先借錢，之後要還']], why: '銀行保管錢；提款卡領自己的錢；信用卡是先借、之後要還。' },
      { id: 'f4u1-p06', d: 2, type: 'calc', q: '媽媽在銀行存了 1000 元，用提款卡領出 300 元。銀行裡還剩多少元？', a: 700, unit: '元', why: '1000 − 300 ＝ 700，還剩 700 元。領出來的是自己的錢，所以銀行裡的就變少了。' },
      { id: 'f4u1-p07', d: 2, type: 'tf', q: '提款卡裡本來就裝著錢，就算沒存錢也領得到。', a: false, why: '卡片不會變出錢。沒有先存錢，提款卡就領不到。' },
      { id: 'f4u1-p08', d: 2, type: 'calc', q: '爸爸這個月刷信用卡，買了 450 元的書和 350 元的鞋子。下個月要還銀行多少元？', a: 800, unit: '元', why: '450 ＋ 350 ＝ 800。刷卡是先借錢，用了多少就要還多少。' },
      { id: 'f4u1-p09', d: 3, type: 'order', q: '媽媽用提款卡領錢去買東西，照順序排。', items: ['媽媽工作賺到錢', '把錢存進銀行', '用提款卡領出來', '拿去買需要的東西'], why: '錢要先賺到、先存進去，提款卡才領得出來。' },
      { id: 'f4u1-p10', d: 3, type: 'mc', q: '阿凱說：「媽媽有信用卡，想買什麼都可以，不用錢！」哪一句回答最好？', opts: ['刷卡是先借錢，之後還是要還', '對，刷卡買的東西都是免費的', '對，銀行會幫我們全部付掉', '對，有卡就有用不完的錢'], a: 0, why: '信用卡不是免費的錢。刷了多少，之後就要還多少。' }
    ],
    exam: [
      { id: 'f4u1-t1', d: 1, type: 'tf', q: '提款卡領的，是自己存在銀行裡的錢。', a: true, why: '提款卡是領回自己存進去的錢。' },
      { id: 'f4u1-t2', d: 1, type: 'mc', q: '哪一個地方會幫大家保管錢？', opts: ['銀行', '文具店', '遊樂園'], a: 0, why: '銀行幫大家保管錢，要用時再領出來。' },
      { id: 'f4u1-t3', d: 2, type: 'match', q: '配配看。', pairs: [['把錢存進銀行', '銀行幫你保管'], ['用提款卡領錢', '拿回自己存的錢'], ['繳信用卡帳單', '把刷卡借的錢還清']], why: '存進銀行，銀行幫你保管；提款卡領回的是自己的錢；刷卡是先借錢，繳帳單就是還錢。' },
      { id: 'f4u1-t4', d: 2, type: 'calc', q: '媽媽的銀行帳戶裡有 2000 元，她領出 500 元。帳戶裡還剩多少元？', a: 1500, unit: '元', why: '2000 − 500 ＝ 1500，還剩 1500 元。' },
      { id: 'f4u1-t5', d: 3, type: 'mc', q: '誰的說法最正確？', opts: ['小明：「提款卡可以領出用不完的錢。」', '小美：「信用卡是先借錢，之後一定要還。」', '小華：「刷信用卡買的東西，都不用付錢。」', '小安：「錢放進銀行，就再也拿不回來了。」'], a: 1, why: '信用卡是先借錢、之後要還。提款卡只能領自己存的錢；存在銀行的錢要用時可以領回來。' }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
