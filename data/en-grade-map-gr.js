/* 英文文法、字根字首分年級島（2026-12-04 三座年級島，F 包；依據 grammar-roots.md §1、§2、DECISIONS「英文四區」）。
   island：原本 19 個文法主題、34 個字根各歸哪座島（'g5'＝五六年級、'g7'＝國一、'g8'＝國二）；一個主題只放在最早教的年級。
   國中新內容（grammar-g7.js、grammar-g8-*.js、roots-jh.js）不用列：id 帶冊別前綴（g7a-／g8b-…），engine.js 的 KE.grIsland 看前綴。
   grammar.review：後面年級的島放「複習」連結的舊主題；grammar.deeper：加深主題 → 它接續的舊主題（代名詞、助動詞、比較級、過去式）。
   字根的 key＝KE.rootKey（舊的是 slug(p)，例如 '-less' → 'less'）。要在 data/grammar.js、roots.js 後面載入。 */
window.EN_GRADE_MAP = window.EN_GRADE_MAP || {};
window.EN_GRADE_MAP.grammar = {
  island: {
    be: 'g5', present: 'g5', past: 'g5', plural: 'g5', article: 'g5', pronoun: 'g5', prep: 'g5', wh: 'g5', 'there-be': 'g5', 'past-be': 'g5', countable: 'g5', 'do-does-on': 'g5',
    progressive: 'g7', modal: 'g7', frequency: 'g7', place: 'g7', suggest: 'g7',
    future: 'g8', compare: 'g8'
  },
  review: {
    g7: ['be', 'present', 'past', 'plural', 'article', 'pronoun', 'prep', 'wh', 'there-be', 'past-be', 'countable', 'do-does-on'],
    g8: ['past', 'pronoun', 'g7b-possessive', 'modal', 'place', 'suggest']
  },
  deeper: { 'g7b-possessive': 'pronoun', 'g8b-should-must': 'modal', 'g8b-as-as': 'compare', 'g8a-past-prog': 'past' }
};
window.EN_GRADE_MAP.roots = {
  island: {
    re: 'g5', over: 'g5', tele: 'g5', bi: 'g5', super: 'g5', inter: 'g5', less: 'g5', y: 'g5', able: 'g5', micro: 'g5', teen: 'g5', ward: 'g5',
    un: 'g7', pre: 'g7', mis: 'g7', sub: 'g7', ful: 'g7', er: 'g7', ness: 'g7', ion: 'g7', port: 'g7', graph: 'g7', uni: 'g7', semi: 'g7', ty: 'g7', th: 'g7', en: 'g7',
    dis: 'g8', tri: 'g8', mid: 'g8', ly: 'g8', ist: 'g8', est: 'g8', scope: 'g8'
  }
};
