// english-reading/books-gen.js — 產生 english-reading/books.js（每一冊課本的字表，給每日清單「📖 英文閱讀」挑文章用；12-06c）。
// 用法：node english-reading/books-gen.js（改了課本資料 data/textbook*.js 之後重跑；test/er-daily.test.js 會比對，忘了重跑會失敗）
// 一冊＝課本單元的 book（五上、七上…）；字表＝這一冊每個單元的新字（groups，wordKey → 字表的字／片語）＋tz 的字＋句型（sents、replies 的問句和正解、qa），
//   全部拆成小寫的字、去重、排序；不含國小複習（review）、錯答（wrong）。比對時兩邊都用 GeptCore.stems 還原（reading-core.js daily）。
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), OUT = path.join(__dirname, 'books.js');
const FILES = ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen',
  'textbook-g8', 'textbook-g8-words-a', 'textbook-g8-words-b', 'textbook-g8-a1', 'textbook-g8-a2', 'textbook-g8-a3', 'textbook-g8-b1', 'textbook-g8-b2', 'textbook-g8-b3', 'textbook-g8-listen', 'oral'];
const toks = s => String(s == null ? '' : s).toLowerCase().replace(/[’‘]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || [];

function build() {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  FILES.forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n }));
  const KE = require(path.join(root, 'engine.js')), D = ctx.window;
  const W = new Map(D.DATA_WORDS.map(w => [KE.wordKey(w), w.w])), P = new Map((D.DATA_PHRASES || []).map(p => [p.id, p.p]));
  const text = k => W.get(k) || P.get(k) || String(k).replace(/-/g, ' ');
  const books = [];
  D.DATA_TEXTBOOK.forEach(u => {
    let b = books.find(x => x.book === u.book); if (!b) books.push(b = { book: u.book, units: [], set: new Set() });
    b.units.push(u.id);
    const add = s => toks(s).forEach(t => b.set.add(t));
    (u.groups || []).forEach(g => (g.words || []).forEach(k => add(text(k))));
    Object.keys(u.tz || {}).forEach(k => add(text(k)));
    (u.sents || []).forEach(x => add(x.en));
    (u.replies || []).forEach(x => { add(x.q); add(x.en); });
    (u.qa || []).forEach(x => { add(x.q); add(x.a); });
  });
  return books.map(b => ({ book: b.book, units: b.units, words: [...b.set].sort().join(' ') }));
}
const render = books => '/* english-reading/books.js — 自動產生（node english-reading/books-gen.js），不要手改。每一冊課本的字表：每日清單「📖 英文閱讀」挑「用到最多這一冊單字」的文章（reading-core.js daily）。 */\n'
  + 'window.ER_BOOKS = [\n' + books.map(b => '  ' + JSON.stringify(b)).join(',\n') + '\n];\n';

if (require.main === module) { const t = render(build()); fs.writeFileSync(OUT, t, 'utf8'); console.log('books.js', t.length, 'B'); }
module.exports = { build, render, OUT };
