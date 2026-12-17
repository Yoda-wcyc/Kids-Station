// 📖 每日清單「英文閱讀」每天一篇（12-06c，english-reading/reading-core.js daily／bookOf、english-reading/books.js）：node test/er-daily.test.js [-v]
//   ①books.js 跟課本資料一致（忘了重跑 books-gen.js 會失敗）②三座島各自只挑自己的文章（KidsGrades.only＋文章的等級／學期）③同一天同一座島同一篇、今天讀完了還是同一篇
//   ④同一級（五六年級＝照順序第一篇沒讀完的那一級；國中＝這一冊的學期）⑤挑到的那篇：這一冊單字命中數排在同一級的前段（前 20%、至少 10 篇）
//   ⑥30 天內做過的跳過、還沒讀完過的先挑　⑦目前這一冊：學過的最後一冊／照月份　⑧沒有字表＝照等級挑　⑨每日清單：英文閱讀那一列連 ?daily=1、做完打勾
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), VERBOSE = process.argv.includes('-v');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL er-daily:', m); } };
const ER = require(path.join(root, 'english-reading', 'reading-core.js')), GC = require(path.join(root, 'gept', 'gept-core.js')), KG = require(path.join(root, 'grades.js'));
['j1-english', 'j2-english'].forEach(f => KG.add(require(path.join(root, 'grades', f + '.js'))));
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
fs.readdirSync(path.join(root, 'english-reading', 'data')).filter(f => /\.js$/.test(f)).forEach(f => vm.runInContext(fs.readFileSync(path.join(root, 'english-reading', 'data', f), 'utf8'), ctx, { filename: f }));
vm.runInContext(fs.readFileSync(path.join(root, 'english-reading', 'books.js'), 'utf8'), ctx, { filename: 'books.js' });
const ARTS = ctx.DATA_ER, BOOKS = ctx.ER_BOOKS;

// ①
const GEN = require(path.join(root, 'english-reading', 'books-gen.js'));
ok(GEN.render(GEN.build()) === fs.readFileSync(GEN.OUT, 'utf8'), 'books.js 跟課本資料一致（改了 data/textbook*.js 要重跑 node english-reading/books-gen.js）');
ok(BOOKS.every(b => b.units.length && b.words.split(' ').length > 50 && ['G5', 'J1', 'J2'].includes(KG.bookTrack(b.book))), '每一冊都有單元和字表、年級認得 ' + BOOKS.map(b => b.book).join(','));

const tr = a => (ER.isJ(a) ? ER.jTerm(a.id).g : 'G5'), TRK = { g5: 'G5', g7: 'J1', g8: 'J2' };
const artsOf = isl => KG.only(ARTS, tr, { island: isl });
const NOW = Date.UTC(2026, 11, 6, 4), DAY = 864e5;
const pick = (isl, st, o) => { o = o || {}; const now = o.now || NOW, book = 'book' in o ? o.book : ER.bookOf(BOOKS, TRK[isl], KG.bookTrack, o.learned || [], now); return ER.daily(artsOf(isl), st || {}, { seed: ER.dayOf(now) + '|' + isl, now, book, stems: GC.stems }); };
const REPORT = [];
for (const isl of ['g5', 'g7', 'g8']) {
  const arts = artsOf(isl), ids = new Set(arts.map(a => a.id));
  // ②
  ok(arts.length > 0 && arts.every(a => tr(a) === TRK[isl]), `${isl}：文章池 ${arts.length} 篇，都是這一年級的`);
  if (isl === 'g5') ok(arts.every(a => !ER.isJ(a)) && arts.length === ARTS.filter(a => !ER.isJ(a)).length, 'g5：e／m／h 全部、沒有國中 j 級');
  else ok(arts.every(a => ER.isJ(a) && ER.jTerm(a.id).g === TRK[isl]), `${isl}：只有這一年級學期的 j 級`);
  const book = ER.bookOf(BOOKS, TRK[isl], KG.bookTrack, [], NOW);
  ok(book && book.book === { g5: '五上', g7: '七上', g8: '八上' }[isl], `${isl}：一課都沒學、12 月＝上學期第一冊 ${book && book.book}`);
  const days = [0, 1, 2, 3, 10, 40].map(k => NOW + k * DAY), picks = days.map(t => pick(isl, {}, { now: t }));
  picks.forEach((p, k) => {
    ok(p && ids.has(p.art.id) && p.byBook, `${isl} 第 ${k} 天：挑到這座島的文章 ${p && p.art.id}（照這一冊字表排）`);
    // ④同一級
    if (isl === 'g5') ok(p.list.every(x => x.art.lv === 1), `${isl}：一篇都沒讀＝易（e）那一級`);
    else ok(p.list.every(x => ER.jTerm(x.art.id).name === book.book), `${isl}：只挑 ${book.book} 學期的文章`);
    // ⑤前段
    const rank = p.list.findIndex(x => x.art === p.art), k0 = p.top.length, sorted = p.list.map(x => x.n).sort((a, b) => b - a);
    ok(k0 === Math.min(p.list.length, Math.max(10, Math.ceil(p.list.length * 0.2))) && rank >= 0 && rank < k0, `${isl}：挑到的排第 ${rank + 1}／${p.list.length}（前 ${k0} 篇裡）`);
    ok(p.list[rank].n >= sorted[Math.floor(sorted.length / 2)] && p.list[rank].n >= p.list[k0 - 1].n, `${isl}：挑到的那篇命中 ${p.list[rank].n} 個這一冊的字（≥ 同級中位數 ${sorted[Math.floor(sorted.length / 2)]}）`);
    for (let i = 1; i < p.list.length; i++) if (p.list[i - 1].n < p.list[i].n || (p.list[i - 1].n === p.list[i].n && p.list[i - 1].rate < p.list[i].rate)) { ok(false, `${isl}：排序先比命中字數、再比命中率`); break; }
  });
  // ③同一天同一篇；今天讀完了還是同一篇
  const p0 = picks[0], again = pick(isl, {});
  ok(again.art.id === p0.art.id, `${isl}：同一天同一篇 ${p0.art.id}`);
  ok(new Set(picks.map(p => p.art.id)).size >= 3, `${isl}：換天會換文章 ${picks.map(p => p.art.id).join(',')}`);
  ok(pick(isl, { a: { [p0.art.id]: { t: 1, n: 1, best: 100, at: NOW, done: NOW } } }).art.id === p0.art.id, `${isl}：今天讀完了，清單連結還是同一篇`);
  // ⑥30 天內做過的跳過；讀完過的不挑（還有沒讀過的時候）
  const st = { a: { [p0.art.id]: { t: 1, n: 1, best: 100, at: NOW - 3 * DAY, done: NOW - 3 * DAY } } }, p1 = pick(isl, st);
  ok(p1.art.id !== p0.art.id && !p1.list.some(x => x.art.id === p0.art.id), `${isl}：3 天前讀完的 ${p0.art.id} 不再挑（換 ${p1.art.id}）`);
  const old = { a: {} }; p0.list.forEach(x => { old.a[x.art.id] = { t: 1, n: 1, best: 100, at: NOW - 40 * DAY, done: NOW - 40 * DAY }; });
  if (isl !== 'g5') { const p2 = pick(isl, old); ok(p2 && p2.list.every(x => old.a[x.art.id]), `${isl}：這一級全部讀過、都超過 30 天＝重新輪`); }
  const rec = { a: {} }; p0.list.forEach(x => { rec.a[x.art.id] = { t: 1, n: 1, best: 100, at: NOW - 2 * DAY, done: NOW - 2 * DAY }; });
  if (isl !== 'g5') ok(!!pick(isl, rec), `${isl}：全部 30 天內都做過 → 還是給一篇（整級重新輪）`);
  // ⑧沒有字表＝照等級（原本順序）
  const nb = pick(isl, {}, { book: null });
  ok(nb && !nb.byBook && ids.has(nb.art.id) && nb.top.every((x, i) => x.i === i), `${isl}：沒有這一冊字表 → 照原本順序（等級）的前段挑`);
  const avg = p0.top.reduce((s, x) => s + x.n, 0) / p0.top.length;
  REPORT.push(`${isl}：文章池 ${arts.length} 篇、這一冊 ${book.book}（${book.words.split(' ').length} 字）、同級候選 ${p0.list.length} 篇、前段 ${p0.top.length} 篇、前段平均命中 ${avg.toFixed(1)} 個這一冊的字（同級全部平均 ${(p0.list.reduce((s, x) => s + x.n, 0) / p0.list.length).toFixed(1)}）`);
}
// 五六年級：讀到中級就挑中級
const e = ER.order(artsOf('g5')).filter(a => a.lv === 1), mid = { a: {} }; e.forEach(a => { mid.a[a.id] = { t: 1, n: 1, at: NOW - 60 * DAY, done: NOW - 60 * DAY }; });
ok(pick('g5', mid).list.every(x => x.art.lv === 2), 'g5：易的全部讀完 → 挑中（m）那一級');
// ⑦目前這一冊：學過的最後一冊
ok(ER.bookOf(BOOKS, 'G5', KG.bookTrack, ['hanlin-5-u2', 'hanlin-6-u1'], NOW).book === '五下', '學過五下 U1 → 目前這一冊＝五下');
ok(ER.bookOf(BOOKS, 'J1', KG.bookTrack, ['hanlin-6-u1'], NOW).book === '七上', '國一島：別座島的單元不算');
ok(ER.bookOf(BOOKS, 'G5', KG.bookTrack, [], Date.UTC(2027, 2, 1)).book === '五下', '一課都沒學、3 月＝下學期 → 五下');
ok(ER.bookOf([], 'G5', KG.bookTrack, [], NOW) === null, '沒有字表 → null（照等級）');
// stems 還原：going → go
const set = {}; ['go'].forEach(w => GC.stems(w).forEach(s => { set[s] = 1; }));
ok(ER.bookHits({ body: [['I am going to school. He goes home.']] }, set, GC.stems).n === 1, '命中字先還原原形：going、goes 都算 go（同一個字算一次）');

// ⑨每日清單
const KD = require(path.join(root, 'kids-daily.js'))._core;
const rowB = (day, b) => KD.checkDay({ b: [b || 0, b || 0] }, 0, KD.GOAL_DEF || [], {}, day, 'G5', 0).rows.find(r => r.key === 'b');
ok(rowB('261206') && /english-reading\/index\.html\?daily=1$/.test(rowB('261206').href) && rowB('261205').href === 'english-reading/index.html', '每日清單：12-06 起英文閱讀那一列連 ?daily=1（以前照舊連閱讀首頁）');
ok(!rowB('261206', 0).done && rowB('261206', 1).done, '每日清單：讀完一篇（第一次讀完）＝英文閱讀打勾');
const rows = KD.checkDay({}, 0, KD.GOAL_DEF || [], {}, '261206', 'G5', 0).rows.map(r => r.key).join('');
ok(/Lb/.test(rows), '每日清單：英文聽力、英文閱讀排在一起 ' + rows);
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const rd = readN(path.join(root, 'english-reading', 'reading.js')), ix = readN(path.join(root, 'english-reading', 'index.html'));
ok(/P\.get\('daily'\) === '1'/.test(rd) && /DAILY\.art === a\) st = 'ok'/.test(rd) && /<script src="books\.js"><\/script>/.test(ix) && ix.indexOf('books.js') < ix.indexOf('reading.js"'), 'reading.js 接 ?daily=1、照順序的鎖只對今天這篇放行、index.html 載 books.js');

if (VERBOSE || true) REPORT.forEach(l => console.log(l));
console.log(`er-daily.test: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
