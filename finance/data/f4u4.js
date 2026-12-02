/* 💰 小小巴菲特 第 4 級〈聰明的大人〉第 4 單元：做生意。規格：kids-member/docs/FINANCE_SPEC.md §1、§2。
   comic＝短漫畫（comics/CONTRACT.md §3、§13 格式），finance/comic.html?u=f4u4 播；Yoda 老師＝f_yoda 道具。
   故事：園遊會賣檸檬水，一杯成本 10 元、賣 15 元、賺 5 元（故事數字）。
   prac 10 題 d 由易到難；exam 5 題，第 5 題是判斷題。只考漫畫和重點卡講過的。 */
(function (root) {
  'use strict';
  (root.FIN_DATA = root.FIN_DATA || {}).f4u4 = {
    id: 'f4u4', lv: 4, lvName: '聰明的大人', no: 4, title: '做生意',
    goal: '分得清成本、售價、利潤；知道賣得多不一定賺得多，定價太高或太低都不好。',
    passMsg: '及格了！成本、售價、利潤，你都分得清清楚楚 🍋',
    comic: {
      id: 'f4u4', title: '做生意',
      series: { zh: '小小巴菲特', en: 'LITTLE BUFFETT' },
      pages: [
        { layout: 'trio', panels: [
          { scene: 'schoolGate', sceneOpt: { hz: .56 }, shot: '寬格：園遊會前一天的校門口，阿凱興奮地比劃，小禾拿著筆記本算帳',
            actors: [
              { c: 'kai', x: 380, y: 326, s: .86, pose: 'point', expr: 'grin', flip: 1, look: -.6 },
              { c: 'he', x: 560, y: 330, s: .84, pose: 'hold', expr: 'worry', hold: 'notebook', flip: 1, look: -.5 }
            ],
            bubbles: [
              { t: '我們來賣檸檬水！\n一杯賣 5 元，一定大賣！', x: 40, y: 10, w: 400, fs: 22, tail: [372, 168] },
              { t: '哥，一杯\n的材料就要\n10 元……', x: 624, y: 156, w: 150, fs: 21, tail: [600, 176] }
            ],
            caption: [{ t: '園遊會前一天', x: 0, y: 296 }] },
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '大格：阿凱想不通；Yoda 老師的剪影從右下出現',
            props: [{ k: 'f_yoda', x: 410, y: 686, H: 360 }],
            actors: [{ c: 'kai', x: 160, y: 650, s: 1.25, pose: 'think', expr: 'worry', hold: 'coin', look: .2 }],
            bubbles: [
              { t: '賣越多杯，\n不是賺越多嗎？', x: 14, y: 16, w: 270, kind: 'think', fs: 23 },
              { t: '先算成本。\n賣的錢扣掉成本，\n剩下的才是利潤。', x: 266, y: 150, w: 230, fs: 23, tail: [400, 360] }
            ],
            tag: { t: 'Yoda 老師登場', left: 300, top: 640 } },
          { scene: 'flat', sceneOpt: { c: 'cream' }, shot: '細長格：阿凱閉眼算，越算越緊張',
            actors: [{ c: 'kai', x: 121, y: 760, s: 1.7, pose: 'think', expr: 'shock', bust: 1 }],
            bubbles: [
              { t: '一杯成本 10 元，\n只賣 5 元……', x: 10, y: 20, w: 222, kind: 'think', fs: 21 },
              { t: '那賣越多，\n虧越多！', x: 10, y: 150, w: 222, kind: 'think', fs: 21 }
            ] }
        ] },
        { layout: 'wide2', panels: [
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '寬格：Yoda 老師的兩張字卡，兄妹在下面點頭',
            props: [{ k: 'f_yoda', x: 390, y: 470, H: 200 }],
            cards: [
              { icon: 'question', x: 14, y: 16, w: 360, t: '成本：做出東西花的錢。售價：賣給客人的價錢。' },
              { icon: 'coinI', x: 406, y: 16, w: 360, t: '利潤＝售價－成本。一杯賣 15 元、成本 10 元，賺 5 元。' }
            ],
            actors: [
              { c: 'kai', x: 130, y: 460, s: .72, pose: 'raise', expr: 'happy', look: .4 },
              { c: 'he', x: 650, y: 462, s: .72, pose: 'write', expr: 'happy', hold: 'notebook', flip: 1, look: -.4 }
            ] },
          { scene: 'room', sceneOpt: { wall: 'cream', hz: .7 }, shot: '中景：園遊會攤位，阿凱收錢',
            back: [{ k: 'f_stall', x: 150, y: 390, W: 240, H: 260, c: '#E3C93A' }, { k: 'sign', t: '檸檬水', x: 150, y: 150, W: 140, H: 46, fs: 26 }],
            actors: [{ c: 'kai', x: 150, y: 520, s: .95, pose: 'offer', expr: 'grin', hold: 'coin' }],
            bubbles: [{ t: '一杯 15 元，\n賣了 20 杯！', x: 10, y: 196, w: 180, fs: 23, tail: [140, 318] }],
            sfx: [{ t: '叮！', x: 210, y: 260, fs: 40, rot: 8 }] },
          { scene: 'flat', sceneOpt: { c: 'g3' }, shot: '收尾：阿凱數錢，小禾比讚；旁白是口訣',
            actors: [
              { c: 'kai', x: 130, y: 470, s: 1, pose: 'hold', expr: 'smug', hold: 'coin', look: .4 },
              { c: 'he', x: 340, y: 474, s: .95, pose: 'raise', expr: 'grin', flip: 1, look: -.4 }
            ],
            bubbles: [
              { t: '賺了 100 元！\n定價太低會虧，\n太高沒人買。', x: 10, y: 12, w: 270, fs: 21, tail: [130, 270] },
              { t: '要剛剛好，\n客人也開心！', x: 286, y: 130, w: 174, fs: 22, tail: [340, 290] }
            ],
            caption: [{ t: 'Yoda 老師的口訣：先算成本，再定價錢。', x: 0, y: 500, w: 464, dark: false }] }
        ] }
      ]
    },
    recap: [
      { h: '成本', t: '做出東西花掉的錢，像檸檬、糖、杯子的錢。' },
      { h: '售價', t: '賣給客人的價錢。' },
      { h: '利潤', t: '售價減掉成本，剩下的才是賺到的。一杯賣 15 元、成本 10 元，賺 5 元。' },
      { h: '賣得多不一定賺得多', t: '售價比成本低，賣越多虧越多；每杯只賺一點點，賣很多杯也可能賺得比較少。' },
      { h: '定價要剛好', t: '太低會虧錢，太高客人不買。先算成本，再定價錢。' }
    ],
    prac: [
      { id: 'f4u4-p01', d: 1, type: 'tf', q: '做出東西花掉的錢，叫做成本。', a: true, why: '像檸檬、糖、杯子的錢，都是成本。' },
      { id: 'f4u4-p02', d: 1, type: 'tf', q: '東西賣得越多，就一定賺得越多。', a: false, why: '如果售價比成本低，賣越多反而虧越多。' },
      { id: 'f4u4-p03', d: 1, type: 'mc', q: '賣給客人的價錢，叫做什麼？', opts: ['售價', '成本', '利息'], a: 0, why: '賣給客人的價錢叫售價；做東西花的錢叫成本。' },
      { id: 'f4u4-p04', d: 1, type: 'calc', q: '一杯檸檬水成本 10 元，賣 15 元。賣一杯賺幾元？', a: 5, unit: '元', why: '15 − 10 ＝ 5，售價減成本，賺 5 元。' },
      { id: 'f4u4-p05', d: 2, type: 'match', q: '配配看。', pairs: [['成本', '做出東西花的錢'], ['售價', '賣給客人的價錢'], ['利潤', '售價減掉成本']], why: '成本是花的錢，售價是賣的價錢，兩個相減就是利潤。' },
      { id: 'f4u4-p06', d: 2, type: 'calc', q: '一杯檸檬水賺 5 元，賣了 20 杯，總共賺幾元？', a: 100, unit: '元', why: '5 × 20 ＝ 100，總共賺 100 元。' },
      { id: 'f4u4-p07', d: 2, type: 'mc', q: '一杯成本 10 元，阿凱想一杯賣 5 元。會怎樣？', opts: ['每賣一杯就虧 5 元', '每賣一杯就賺 5 元', '不賺也不虧', '賣越多賺越多'], a: 0, why: '10 − 5 ＝ 5，每杯虧 5 元。售價比成本低，賣越多虧越多。' },
      { id: 'f4u4-p08', d: 3, type: 'calc', q: '一杯成本 10 元。賣 15 元時賣了 20 杯；賣 12 元時賣了 30 杯。賣 15 元那次，比賣 12 元那次多賺幾元？', a: 40, unit: '元', why: '賣 15 元：每杯賺 5 元，5 × 20 ＝ 100 元。賣 12 元：每杯賺 2 元，2 × 30 ＝ 60 元。100 − 60 ＝ 40。賣得多不一定賺得多。' },
      { id: 'f4u4-p09', d: 3, type: 'order', q: '開攤位做生意，照 Yoda 老師的方法排出先後。', items: ['算出一杯的成本', '定一個比成本高的售價', '開始賣', '算算賺了多少利潤'], why: '先算成本，再定價錢，賣完再算利潤。' },
      { id: 'f4u4-p10', d: 3, type: 'mc', q: '小禾想把一杯檸檬水定價 100 元，成本 10 元。最可能發生什麼事？', opts: ['太貴了，客人可能不買', '一定賣光光，賺很多錢', '客人會搶著多買幾杯', '成本會自己變便宜'], a: 0, why: '定價太高，客人覺得不划算就不買，一杯都賣不掉就賺不到錢。' }
    ],
    exam: [
      { id: 'f4u4-t1', d: 1, type: 'tf', q: '利潤就是售價減掉成本。', a: true, why: '賣的錢扣掉成本，剩下的才是利潤。' },
      { id: 'f4u4-t2', d: 1, type: 'mc', q: '做檸檬水用的檸檬、糖、杯子的錢，叫做什麼？', opts: ['成本', '售價', '利潤'], a: 0, why: '做出東西花掉的錢叫成本。' },
      { id: 'f4u4-t3', d: 2, type: 'calc', q: '一個手工書籤成本 6 元，賣 10 元，賣了 15 個。總共賺幾元？', a: 60, unit: '元', why: '每個賺 10 − 6 ＝ 4 元，4 × 15 ＝ 60 元。' },
      { id: 'f4u4-t4', d: 2, type: 'mc', q: '一杯成本 10 元，售價怎麼定比較好？', opts: ['比 10 元高一點', '比 10 元低很多', '一杯只賣 1 元', '一杯賣 500 元'], a: 0, why: '比成本高一點才有利潤；太低會虧，太高客人不買。' },
      { id: 'f4u4-t5', d: 3, type: 'mc', q: '誰的說法最正確？', opts: ['小明：「賣得越多，一定賺得越多。」', '小美：「售價比成本低，賣越多虧越多。」', '小華：「價錢定越高，一定賺越多。」', '小安：「做生意不用算成本，賣就對了。」'], a: 1, why: '售價比成本低，每賣一個都虧。賣得多不一定賺得多，定價太高也可能沒人買，要先算成本。' }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
