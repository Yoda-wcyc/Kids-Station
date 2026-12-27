// 🎧 聽力考卷題型（12-23，listen.js pickExam → examSet／data/listen）：node test/listen-exam.test.js
//   ①題數、連著出、同一天同一組、5 天不重複 ②題庫沒寫到的單元 ③做到一半換版／換裝置 ④同步與每日清單：新舊網頁一起用 ⑤檢查工具真的抓得到錯
'use strict';
const path = require('path'), root = path.join(__dirname, '..'), req = f => require(path.join(root, f));
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL listen-exam:', m); } };
const L = req('listen.js'), SM = req('syncmerge.js'), KD = req('kids-daily.js')._core, KG = req('grades.js'), KM = req('kids-mistakes.js')._core, C = require('./listen-exam-check.js');
const D = C.load(), U = D.DATA_TEXTBOOK.filter(u => /^hanlin-/.test(u.id)), U3 = 'hanlin-5-u3', b3 = D.LISTEN_EXAM[U3];
const pick = (day, total, learned = [U3], have = [U3]) => L.pickExam({ seed: day + '|g5', units: U, learned: id => learned.includes(id), have, total });
const get = (day, total, learned = [U3], bank = { [U3]: b3 }) => { const p = pick(day, total, learned, Object.keys(bank)); return p && L.examSet(p, bank); };

// ①
for (const [t, w] of [[10, '4:3:3'], [20, '8:6:6'], [30, '12:9:9']]) for (const day of ['261223', '270101']) {
  const s = get(day, t), n = k => s.filter(x => x.k === k).length, ids = s.map(x => x.id);
  ok(s.length === t && [n('d'), n('t'), n('i')].join(':') === w, `${t} 題＝${w}`);
  ok(new Set(ids).size === t && s.every(x => x.opts.filter(o => o === x.ans).length === 1), `${t} 題：不重複、答案剛好一個`);
  const ts = s.filter(x => x.k === 't'); ok(ts.every((x, i) => x.no === i % 3 + 1 && x.id.slice(0, -1) === ts[i - i % 3].id.slice(0, -1)), `${t} 題：同一篇短文 3 題連著出`);
  ok(JSON.stringify(get(day, t)) === JSON.stringify(s), '同一天同一組');
}
const five = ['261229', '261230', '261231', '270101', '270102'].flatMap(d => get(d, 20).map(x => x.id));   // 跨年也要連著
ok(new Set(five).size === 100, '一個單元 100 題：連續 5 天沒有重複 ' + new Set(five).size);
// ② 沒學過、學過的單元沒題庫、學到後面：都照樣湊滿；完全沒有題庫＝null（改用舊題型）；兩個單元都學過就混著出
ok([[], ['hanlin-5-u1'], ['hanlin-5-u4'], ['hanlin-8-u4']].every(l => [10, 20, 30].every(t => get('261223', t, l).length === t)), '只有 U3 有題庫：學到哪一課都湊得滿');
ok(pick('261223', 20, [], []) === null, '沒有題庫＝null');
ok(get('261223', 20, [], { [U3]: { d: b3.d.slice(0, 7), t: b3.t, i: b3.i, io: b3.io } }) === null, '題庫檔不完整＝null，不會少出');
const two = { [U3]: b3, 'hanlin-6-u1': b3 }, mixd = get('261223', 20, ['hanlin-6-u1'], two);
ok(new Set(mixd.map(x => x.u)).size === 2 && get('261223', 20, [U3], two).every(x => x.u === U3), '學過的單元一起出；還沒學的不出');
// 挑題只看清單、不看載了沒：挑好以後只要載那幾個單元，就跟全部載好一樣
const ALL = U.map(u => u.id), full = Object.fromEntries(ALL.map(id => [id, b3])), p5 = pick('270310', 20, ALL.slice(0, 5), ALL), need = [...new Set(p5.map(x => x[0]))];
ok(need.every(id => ALL.slice(0, 5).includes(id)) && JSON.stringify(L.examSet(p5, Object.fromEntries(need.map(id => [id, b3])))) === JSON.stringify(L.examSet(p5, full)), '只載今天用到的單元＝全部載好選出來的題');
ok(L.examSet(p5, Object.fromEntries(need.slice(1).map(id => [id, b3]))) === null, '少載一個單元＝null，不會拿別題補');
const span = []; for (let d = 0; d < 80; d++) span.push(...pick(SM.ddDay(Date.UTC(2027, 0, 1 + d, 4)), 20, ALL, ALL).map(x => x.join())); ok(new Set(span).size === 80 * 16, '16 個單元都學過：80 天沒有重複');
const avg = n => { let s = 0; for (let d = 0; d < 80; d++) s += new Set(pick(SM.ddDay(Date.UTC(2027, 0, 1 + d, 4)), 20, ALL.slice(0, n), ALL).map(x => x[0])).size; return (s / 80).toFixed(1); };
if (process.argv.includes('-v')) console.log('平均一天要載幾個單元檔：', [1, 2, 4, 8, 12, 16].map(n => `學過 ${n} 個 → ${avg(n)}`).join('、'));
// 清單（index.html #lnBank）＝ data/listen 裡的檔，照課本順序；不能再用 <script> 直接載
const HTML = require('fs').readFileSync(path.join(root, 'index.html'), 'utf8'), listed = [...HTML.matchAll(/<i data-src="data\/listen\/([^"/?]+)\.js(?:\?v=[0-9a-f]+)?"><\/i>/g)].map(m => m[1]);
const files = require('fs').readdirSync(path.join(root, 'data', 'listen')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
ok(files.slice().sort().join() === listed.slice().sort().join(), `index.html #lnBank 的清單要跟 data/listen 的檔一樣（清單 ${listed.length}、檔 ${files.length}：少 ${files.filter(f => !listed.includes(f))}、多 ${listed.filter(f => !files.includes(f))}）`);
ok(!/<script[^>]*src="data\/listen\//.test(HTML), 'index.html 不直接載題庫');
// ③ 今天先做了 7 題舊題型 → 只補 13 題、第一題接在對應的位置；做了幾題新題再回來也一樣
const set = get('261223', 20), old7 = Array.from({ length: 7 }, (_, i) => 'w:old' + i + ':en2zh');
ok(L.todo(set, new Set(old7), 20).length === 13 && L.todo(set, new Set(old7), 20)[0].id === set[7].id, '做到一半換版：補 13 題');
for (let k = 0; k <= 20; k++) { const done = new Set(old7.slice(0, 3).concat(set.slice(3, 3 + k).map(x => x.id))), l = L.todo(set, done, 20); ok(k >= 17 ? done.size >= 20 : l.length === 17 - k && l[0].id === set[3 + k].id, '3 題舊＋' + k + ' 題新：剩下的照順序'); }
ok(L.todo(set, new Set(set.map(x => x.id)), 20).length === 0, '做完＝沒有剩');
// ④
const all = L.examOf(U3, b3), ids = [].concat(...all.d, ...all.t, ...all.i).map(x => x.id);
ok(ids.length === 100 && ids.every(id => /^[-0-9a-z]+(:[-0-9a-z]+)+$/.test(id)), '題號是同步壓縮收的格式');
ok(ids.every(id => KG.trackOf('english', id) === 'G5' && KM.inIsl(KG, 'english', id, 'g5') && !KM.inIsl(KG, 'english', id, 'g7')), '題號認得是五六年級');
const T0 = Date.UTC(2026, 11, 23, 2), log = set.map((x, i) => { const e = { t: T0 + i * 1000, id: x.id, m: 'textbook', k: 'textbook:' + U3, y: 'hear', ok: i % 2, a: 'A' }; e.r = SM.rid(e); return e; });
const dayOf = t => SM.ddDay(t);
ok(L.heard(log, '261223', dayOf).size === 20 && KD.hearDays(log.concat(log[0]), dayOf)['261223'] === 20, '每日清單：20 題（答錯也算、同題算一次）');
const x = KD.hearX(log, {}, '261223', dayOf, {}); ok(x.e === 20 && !x.d && !x.j && !x.p && !x.prep, '英文 30 題扣掉 20，單字／句型／片語不扣，也不算國二先修');
const every = Object.keys(D.LISTEN_EXAM).flatMap(u => { const q = L.examOf(u, D.LISTEN_EXAM[u]); return [].concat(...q.d, ...q.t, ...q.i).map(e => e.id); }), xa = KD.hearX(every.map((id, i) => ({ t: T0 + i, id, m: 'textbook', y: 'hear', ok: 1 })), {}, '261223', dayOf, {});
ok(every.length === 1600 && every.every(id => KG.trackOf('english', id) === 'G5') && xa.e === 1600 && !xa.prep, `16 個單元 ${every.length} 個題號都不會被當成國一、國二題`);
ok(Math.max(...log.map(e => SM.bytes(e))) <= 140, 'ke_log 一筆 ≤ 140 B（實際 ' + Math.max(...log.map(e => SM.bytes(e))) + '）');
// 舊版網頁（上一版的合併程式）和新版輪流同步：新題的紀錄一筆都不少，題數一樣
const O = require('./fixtures/syncmerge-old-1223.js'), doc = l => ({ cut: 0, log: l, agg: {}, learned: {}, mistakes: {} }), A = log.slice(0, 12), B = log.slice(8);
const m1 = O.merge(O.normalize(doc(A)), O.normalize(doc(B))), m2 = SM.merge(SM.normalize(JSON.parse(JSON.stringify(m1))), SM.normalize(doc(A)));
ok(m1.log.length === 20 && L.heard(m1.log, '261223', dayOf).size === 20 && L.heard(m2.log, '261223', dayOf).size === 20, '兩台各做一半、新舊網頁合併：20 題都在');
// 選圖題：三個選項的圖不能有兩張一樣（12-27：65 題 📅、1 題 🐯 三張圖都一樣）；圖上的字只能是選項本來就有的
{ const pics = Object.entries(D.LISTEN_EXAM).flatMap(([u, b]) => b.d.filter(q => L.isPic(q.o)).map(q => [u, q])), txt = h => h.replace(/<[^>]+>/g, '');
  ok(pics.length === 542, '選圖題 542 題：' + pics.length);
  const same = pics.filter(([, q]) => new Set(q.o.map(L.picHtml)).size !== 3); ok(!same.length, '圖一樣：' + same.map(([u, q]) => u + ' ' + q.n));
  const cal = pics.filter(([, q]) => q.o[0].startsWith('📅')); ok(cal.length === 65 && cal.every(([, q]) => q.o.every(o => o.includes(txt(L.picHtml(o))) && txt(L.picHtml(o)).length === 3)), '星期 65 題都是日曆卡，字照選項');
  ok(L.picHtml('🐯 3隻') === '<span class="lx-n">🐯🐯🐯</span>' && L.picHtml('📖 圖書館') === '📖' && !L.isPic(['Ben ➜ 📅 星期六　Kate ➜ 📅 星期日']), '隻數、一般圖示、兩人一組'); }
// ⑤ 檢查工具：原題庫 0 個問題；故意弄壞每一種都要抓到
ok(C.check(U3, b3, D).err.length === 0, '題庫檢查 0 個問題');
const breakIt = (f, re, m) => { const b = JSON.parse(JSON.stringify(b3)); f(b); const e = C.check(U3, b, D).err; ok(e.some(s => re.test(s)), '抓得到：' + m); };
breakIt(b => { b.d[0].o[2] = b.d[0].o[0]; }, /重複/, '選項重複');
breakIt(b => { b.d[0].s[1][1] += ' I like dinosaurs.'; }, /還沒教過/, '沒教過的字');
breakIt(b => { b.d[20] = Object.assign({}, b.d[0], { n: 21 }); b.d[20].s = [['Mom', b.d[0].s[0][1].replace('Amy', 'Tim'), '中'], ['Dad', b.d[0].s[1][1], '中']]; }, /只有名字不同/, '只換名字');
breakIt(b => { b.d.forEach(q => { q.a = 0; }); }, /不平均/, '答案都在同一個位置');
breakIt(b => { b.d[0].s[0][0] = 'Tim'; }, /一男聲一女聲/, '兩個人同一種聲音');
breakIt(b => { b.i[0].a = 3; }, /沒有念到|沒寫到/, '答案跟念稿不合');
breakIt(b => { b.t[0].k.forEach(k => { k[2] = 1; }); }, /有對有錯/, '一篇三句都對');
breakIt(b => { b.d[0].y = '她說 Follow me to the park.'; }, /念稿沒有/, '解說引用沒念過的句子');
breakIt(b => { b.i.pop(); }, /題數/, '少一題');
console.log(`listen-exam.test: ${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
