/* grades/j2-math.js — 國二數學登記檔（格式照 j1-math.js；只放資料）。單元 id、名稱、順序＝math/anim/reg-g8.js＝math/grade.js BOOKS：test/j23-math.test.js 會對，上線後不能改名。
   第三個 1＝題庫還沒做好（科目頁只列動畫、不出題）；做好了：math/grade.html 加那支單元檔、這裡刪掉 1。 */
(function (root) {
  var E = { track: 'J2', subj: 'math', title: '國二數學', ready: true, anim: true,
    books: [
      { id: 'g8a', name: '八上', units: [['g8a1', '乘法公式'], ['g8a2', '多項式的加減'], ['g8a3', '多項式的乘除'], ['g8a4', '二次方根的意義'],
        ['g8a5', '根式的運算'], ['g8a6', '畢氏定理'], ['g8a7', '提公因式與乘法公式作因式分解'], ['g8a8', '利用十字交乘法因式分解'],
        ['g8a9', '因式分解法解一元二次方程式'], ['g8a10', '配方法與公式解'], ['g8a11', '應用問題'], ['g8a12', '統計資料處理']] },
      { id: 'g8b', name: '八下', units: [['g8b1', '認識數列與等差數列'], ['g8b2', '等差級數'], ['g8b3', '等比數列'], ['g8b4', '線型函數與其圖形'],
        ['g8b5', '內角與外角'], ['g8b6', '基本的尺規作圖'], ['g8b7', '三角形的全等性質'], ['g8b8', '中垂線與角平分線性質'],
        ['g8b9', '三角形的邊角關係'], ['g8b10', '平行線與截角性質'], ['g8b11', '平行四邊形'], ['g8b12', '特殊四邊形']] }
    ] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
