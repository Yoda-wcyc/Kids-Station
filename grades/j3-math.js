/* grades/j3-math.js — 國三數學登記檔（格式照 j1-math.js；只放資料）。單元 id、名稱、順序＝math/anim/reg-g9.js＝math/grade.js BOOKS：test/j23-math.test.js 會對，上線後不能改名。
   第三個 1＝題庫還沒做好（科目頁只列動畫、不出題）；做好了：math/grade.html 加那支單元檔、這裡刪掉 1。
   這支開出國三島（grades.js add）；沒載這支的頁沒有國三 → 自動用主年級。 */
(function (root) {
  var E = { track: 'J3', subj: 'math', title: '國三數學', ready: true, anim: true,
    books: [
      { id: 'g9a', name: '九上', units: [['g9a1', '連比'], ['g9a2', '比例線段'], ['g9a3', '相似多邊形'], ['g9a4', '相似三角形的應用與三角比'],
        ['g9a5', '點、線、圓'], ['g9a6', '圓心角與圓周角'], ['g9a7', '推理證明'], ['g9a8', '三角形的外心、內心與重心']] },
      { id: 'g9b', name: '九下', units: [['g9b1', '基本二次函數的圖形'], ['g9b2', '二次函數圖形與最大值、最小值'], ['g9b3', '四分位數與盒狀圖'], ['g9b4', '機率'],
        ['g9b5', '立體圖形']] }
    ] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
