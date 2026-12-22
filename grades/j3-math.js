/* grades/j3-math.js — 國三數學登記檔：目前只有動畫（math/anim/reg-g9.js），練習題、測驗還沒做。
   這支開出國三島（grades.js add）；只在 index.html 載入，其他頁沒有國三內容 → 自動用主年級。 */
(function (root) {
  var E = { track: 'J3', subj: 'math', title: '國三數學', ready: false, anim: true, books: [{ id: 'g9a', name: '九上' }, { id: 'g9b', name: '九下' }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
