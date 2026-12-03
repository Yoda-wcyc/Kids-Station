/* grades/j1-social.js — 國一社會登記檔（GRADE_SWITCH_SPEC §1-3；docs/G7_SOCIAL_SPEC.md §1-1）。只放資料。
   課名＝中性的課綱主題名（剛好跟翰林課名一樣）；章節碼、康軒／南一課名放 social7/catalog.js。要跟 catalog 一致：test/j1-social.test.js 會對。
   ready：37 單元都上線才改 true（同時改 catalog READY）；之前科目頁不列，預覽用 social7/unit.html?preview=1。 */
(function (root) {
  var E = { track: 'J1', subj: 'social', title: '國一社會', ready: true,
    books: [
      { id: 'g7a', name: '七上', units: [['g7ag1', '認識位置與地圖'], ['g7ag2', '世界中的臺灣'], ['g7ag3', '地形'], ['g7ag4', '海岸與島嶼'], ['g7ag5', '天氣與氣候'], ['g7ag6', '水文'],
        ['g7ah0', '導言：歷史的基礎觀念'], ['g7ah1', '史前臺灣與原住民文化'], ['g7ah2', '大航海時代各方勢力的競逐'], ['g7ah3', '大航海時代臺灣原住民與外來者'], ['g7ah4', '清帝國統治政策的變遷'], ['g7ah5', '清帝國時期農商業的發展'], ['g7ah6', '清帝國時期社會文化的變遷'],
        ['g7ac1', '公民與公民德性'], ['g7ac2', '人性尊嚴與人權保障'], ['g7ac3', '家庭生活'], ['g7ac4', '變遷中的家庭'], ['g7ac5', '學生權利與校園生活'], ['g7ac6', '部落與公民參與']] },
      { id: 'g7b', name: '七下', units: [['g7bg1', '人口成長與分布'], ['g7bg2', '人口組成與族群文化'], ['g7bg3', '第一級產業'], ['g7bg4', '第二、三級產業'], ['g7bg5', '聚落體系與都市發展'], ['g7bg6', '區域發展與差異'],
        ['g7bh1', '日治時期的政治'], ['g7bh2', '日治時期的經濟'], ['g7bh3', '日治時期的社會與文化'], ['g7bh4', '戰後臺灣的政治'], ['g7bh5', '戰後臺灣的外交'], ['g7bh6', '戰後臺灣的經濟與社會'],
        ['g7bc1', '多元文化'], ['g7bc2', '社會規範'], ['g7bc3', '團體與志願結社'], ['g7bc4', '公共意見'], ['g7bc5', '公平正義'], ['g7bc6', '社會安全與國家責任']] }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : this);
