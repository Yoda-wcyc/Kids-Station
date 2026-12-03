/* grades/j1-math.js — 國一數學登記檔（GRADE_SWITCH_SPEC §1-3；docs/G7_MATH_SPEC.md §1-2）。只放資料。
   要跟 math/grade.js 的 BOOKS（g7a／g7b 的單元 id 與名稱）一致：test/j1-math.test.js 會對。
   ready：兩冊每一節都有資料、grade.html 都載入了才改 true（合約 1-3；ready:false＝頁面不列，smoke 照樣算最壞）。 */
(function (root) {
  var E = { track: 'J1', subj: 'math', title: '國一數學', ready: true,
    books: [
      { id: 'g7a', name: '七上', units: [['g7a1', '負數與數線'], ['g7a2', '整數的加減'], ['g7a3', '整數的乘除與四則運算'], ['g7a4', '指數與科學記號'],
        ['g7a5', '質數與質因數分解'], ['g7a6', '最大公因數與最小公倍數'], ['g7a7', '分數的四則運算'], ['g7a8', '指數律'],
        ['g7a9', '代數式與化簡'], ['g7a10', '解一元一次方程式'], ['g7a11', '一元一次方程式的應用']] },
      { id: 'g7b', name: '七下', units: [['g7b1', '二元一次方程式'], ['g7b2', '解二元一次聯立方程式'], ['g7b3', '聯立方程式的應用'],
        ['g7b4', '直角坐標平面'], ['g7b5', '二元一次方程式的圖形'], ['g7b6', '比例式'], ['g7b7', '正比與反比'],
        ['g7b8', '一元一次不等式與解的圖示'], ['g7b9', '解一元一次不等式與應用'], ['g7b10', '統計圖表'], ['g7b11', '統計數據'],
        ['g7b12', '幾何符號與垂直'], ['g7b13', '線對稱'], ['g7b14', '三視圖']] }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : this);
