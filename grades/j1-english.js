/* 國一英文登記檔（GRADE_SWITCH_SPEC §1-3）。WP0 放的空殼，之後歸 WP2（國一英文）。
   英文的單元在 data/textbook-g7*.js（book:'七上'／'七下'），這裡只列冊別；ready:false＝科目頁不列國一課本，選國一時顯示「國一英文內容製作中」。 */
(function (root) {
  var E = { track: 'J1', subj: 'english', title: '國一英文', ready: false,
    books: [{ id: 'g7a', name: '七上' }, { id: 'g7b', name: '七下' }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
