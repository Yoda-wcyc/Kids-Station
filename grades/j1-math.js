/* 國一數學登記檔（GRADE_SWITCH_SPEC §1-3）。WP0 放的空殼，之後歸 WP1（國一數學）。
   ready:false＝還沒上線：科目頁不列冊別，選國一時顯示「國一數學內容製作中」。上線時填 books（要跟 math/grade.js 的 BOOKS 一致）再改 ready:true。 */
(function (root) {
  var E = { track: 'J1', subj: 'math', title: '國一數學', ready: false,
    books: [{ id: 'g7a', name: '七上', units: [] }, { id: 'g7b', name: '七下', units: [] }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
