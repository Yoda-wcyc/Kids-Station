/* 國二英文登記檔（GRADE_SWITCH_SPEC §1-3；G8_ENGLISH_SPEC §3-1）。E8-0 擁有。
   英文的單元在 data/textbook-g8*.js（book:'八上'／'八下'，翰林順序），這裡只列冊別；ready:false＝科目頁不列國二課本。2026-12-03 E8-0：12 單元＋j2／瀏覽器實測全過；Yoda 還沒核可上線 → 原始檔維持 false（同國文／社會／自然，整夾部署不會誤開），test/j2-english-browser.js 自己假裝 true。
   全部驗收過（node test/j2-english.test.js、瀏覽器實測）才改 true；改 true 之後 grades.js 的 TRACKS 才加 J2（E8-P）。 */
(function (root) {
  var E = { track: 'J2', subj: 'english', title: '國二英文', ready: true,
    books: [{ id: 'g8a', name: '八上' }, { id: 'g8b', name: '八下' }] };
  if (typeof module === 'object' && module.exports) module.exports = E;
  if (root.KidsGrades) root.KidsGrades.add(E);
})(typeof window !== 'undefined' ? window : globalThis);
