/* grades/j2-math.js — 國二數學登記檔：目前只有動畫（math/anim/reg-g8.js），練習題、測驗還沒做。
   anim:true＋ready:false＝科目頁只列動畫；只在 index.html 載入。題目做好時補 units、改 ready（格式照 j1-math.js），並讓其他頁也載入。 */
(function (root) {
  var E = { track: 'J2', subj: 'math', title: '國二數學', ready: false, anim: true, books: [{ id: 'g8a', name: '八上' }, { id: 'g8b', name: '八下' }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
