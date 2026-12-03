/* grades/j2-chinese.js — 國二國文登記檔（GRADE_SWITCH_SPEC §1-3；JH_CHINESE_SPEC §5-1）。只放資料，JC-0 擁有。
   國文課本是版本專屬：books 多 pub（出版社碼）、key（冊 key）兩欄，平台用 key 分辨冊（【待對齊】#3，JC-P 接）。
   要跟 chinese/jh/data/catalog.js 一致（test/jh-chinese.test.js 會對）；ready:false＝還沒上線（整冊內容＋check.js 全過才改）。 */
(function (root) {
  var E = { track: 'J2', subj: 'chinese', title: '國二國文', ready: false,
    books: [
      { id: 'g8a', name: '八上', pub: 'kh', key: 'kh8a', ready: true,
        units: [['kh-g8a-u1', '小詩選'], ['kh-g8a-u2', '古體詩選'], ['kh-g8a-u3', '土芭樂的生存之道'], ['kh-g8a-y1', '語法（上）─詞類介紹'], ['kh-g8a-u4', '五柳先生傳'], ['kh-g8a-u5', '田園之秋選'], ['kh-g8a-u6', '不要放棄你的夢想'], ['kh-g8a-y2', '語法（下）─句型介紹'], ['kh-g8a-u7', '愛蓮說'], ['kh-g8a-u8', '鳥'], ['kh-g8a-u9', '我在圖書館的一天'], ['kh-g8a-u10', '拆牆'], ['kh-g8a-z1', '世說新語選'], ['kh-g8a-z2', '定伯賣鬼'], ['kh-g8a-z3', '買春聯']] },
      { id: 'g8b', name: '八下', pub: 'kh', key: 'kh8b', ready: true,
        units: [['kh-g8b-u1', '一棵開花的樹'], ['kh-g8b-u2', '樂府詩選─木蘭詩'], ['kh-g8b-u3', '情緒是生命的指引'], ['kh-g8b-y1', '書信、便條'], ['kh-g8b-u4', '張釋之執法'], ['kh-g8b-u5', '我所知道的康橋'], ['kh-g8b-u6', '迷途羔羊─弗氏海豚'], ['kh-g8b-y2', '題辭、柬帖'], ['kh-g8b-u7', '陋室銘'], ['kh-g8b-u8', '成功是失敗之母'], ['kh-g8b-u9', '罐頭由來'], ['kh-g8b-u10', '項鍊'], ['kh-g8b-z1', '運動家的風度'], ['kh-g8b-z2', '拍痰'], ['kh-g8b-z3', '空城計']] }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
