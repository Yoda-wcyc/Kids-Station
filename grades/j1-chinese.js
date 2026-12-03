/* grades/j1-chinese.js — 國一國文登記檔（GRADE_SWITCH_SPEC §1-3；JH_CHINESE_SPEC §5-1）。只放資料，JC-0 擁有。
   國文課本是版本專屬：books 多 pub（出版社碼）、key（冊 key）兩欄，平台用 key 分辨冊（【待對齊】#3，JC-P 接）。
   要跟 chinese/jh/data/catalog.js 一致（test/jh-chinese.test.js 會對）；ready:false＝還沒上線（整冊內容＋check.js 全過才改）。
   一冊一冊開：books[].ready 有寫照冊、沒寫跟登記檔（grades.js bookReady）。2026-12-04 先開七上，同日 Yoda 核可再開七下（g7a、g7b 都 ready:true）。 */
(function (root) {
  var E = { track: 'J1', subj: 'chinese', title: '國一國文', ready: false,
    books: [
      { id: 'g7a', name: '七上', pub: 'hl', key: 'hl7a', ready: true,
        units: [['hl-g7a-u1', '夏夜'], ['hl-g7a-u2', '無心的錯誤'], ['hl-g7a-u3', '母親的教誨'], ['hl-g7a-y1', '標點符號使用法'], ['hl-g7a-u4', '論語選'], ['hl-g7a-u5', '背影'], ['hl-g7a-u6', '心囚'], ['hl-g7a-y2', '策略運用與資訊檢索'], ['hl-g7a-u7', '兒時記趣'], ['hl-g7a-u8', '朋友相交'], ['hl-g7a-u9', '音樂家與職籃巨星'], ['hl-g7a-u10', '玫瑰淚'], ['hl-g7a-z1', '古代神話與寓言選'], ['hl-g7a-z2', '貪睡的長頸鹿'], ['hl-g7a-z3', '行動的水滴才能匯流大河']] },
      { id: 'g7b', name: '七下', pub: 'hl', key: 'hl7b', ready: true,
        units: [['hl-g7b-u1', '聲音鐘'], ['hl-g7b-u2', '孩子的鐘塔'], ['hl-g7b-u3', '紙船印象'], ['hl-g7b-y1', '漢字的結構'], ['hl-g7b-u4', '小詩選'], ['hl-g7b-u5', '近體詩選'], ['hl-g7b-u6', '石虎是我們的龍貓'], ['hl-g7b-y2', '漢字的流變與書法欣賞'], ['hl-g7b-u7', '五柳先生傳'], ['hl-g7b-u8', '摩登土產鳳梨酥'], ['hl-g7b-u9', '謝天'], ['hl-g7b-u10', '貓的天堂'], ['hl-g7b-z1', '六朝志怪小說選'], ['hl-g7b-z2', '放天燈'], ['hl-g7b-z3', '越南安妮']] }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
