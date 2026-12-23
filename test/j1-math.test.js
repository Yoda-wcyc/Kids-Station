// node test/j1-math.test.js — 國一數學（docs/G7_MATH_SPEC.md §9 E 包驗收 ①～⑨＋C／A／U 包共用的國一檢查）
// 每題答案驗算、nice() 在 test/math-grade.test.js（跟五六年級同一支）；這裡測：登記檔＝BOOKS、引擎擴充 E1～E13、錯誤類型表、
// 用範例章節 test/fixtures/g7a1-sample.js 跑完整一輪練習＋單元測驗＋錯題重做＋段考模擬（Node，假的 localStorage／學習幣／每日／錯題庫）、
// 已交件的國一單元檔與作者檔的格式檢查（題目 id、err／oe、題數表、作者規則）、g7-ui.js 的元件自測（有檔才跑）。
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'math', 'grade');
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.error('FAIL ' + m); } };
const fresh = () => { Object.keys(require.cache).filter(k => k.includes(path.join('math', 'grade'))).forEach(k => delete require.cache[k]); return require(path.join(root, 'math', 'grade.js')); };

// ---------- ⑧ 登記檔＝BOOKS ----------
const REG = require(path.join(root, 'grades', 'j1-math.js'));
let MG = fresh(); const H = MG.H;
const G7B = MG.BOOKS.filter(b => /^g7[ab]$/.test(b.id));
ok(REG.track === 'J1' && REG.subj === 'math' && REG.title === '國一數學' && typeof REG.ready === 'boolean', '登記檔欄位（track／subj／title／ready）');
ok(JSON.stringify(REG.books.map(b => [b.id, b.name, b.units])) === JSON.stringify(G7B.map(b => [b.id, b.name, b.units.map(x => [x[0], x[1]])])), '登記檔 books＝math/grade.js BOOKS 的 g7a／g7b（id、冊別名、單元 id 與名稱）');
ok(G7B.length === 2 && G7B[0].units.length === 11 && G7B[1].units.length === 14, '七上 11 節、七下 14 節');
ok(G7B.every(b => b.units.every(x => /^\d-\d$/.test(x[2]) && x[3] && x[3].k && x[3].h && x[3].n)), 'BOOKS 第 3 欄章節碼、第 4 欄三家版本對照');
ok(G7B.every(b => b.ch && MG.chapters(b.id).length === b.ch.length && MG.chapters(b.id).every(c => c.units.length && c.name)), '每冊的章（chapters）都有章名、節');
const html = fs.readFileSync(path.join(root, 'math', 'grade.html'), 'utf8');
const loaded = G7B.flatMap(b => b.units.map(x => x[0])).filter(u => html.includes('grade/' + u + '.js'));
// ready:true 只能在兩冊 25 節都載入之後（E 包 12-03：25 節已接上、ready 等主對話審過才開，所以「載入了但 ready:false」也算過）
ok(!REG.ready || loaded.length === 25, 'ready:true 時兩冊 25 節都要載入 grade.html（目前載入 ' + loaded.length + ' 節，ready ' + REG.ready + '）');
ok(loaded.length === 0 || loaded.length === 25, '國一的節要嘛全不載入、要嘛 25 節全載入（目前 ' + loaded.length + '）');

// ---------- E10 label／年級 ----------
ok(MG.label('g7a2') === '七上 1-2' && MG.label('g7b14') === '七下 6-3' && MG.label('g5b1') === '五下 單元一' && MG.label('g5a7') === '五上 單元七', 'label：國一「七上 1-2」、五六年級照舊');
ok(MG.track('g7a1') === 'J1' && MG.track('g7b14-x1') === 'J1' && MG.track('g5b1') === 'G5' && MG.track('g6a3-q1') === 'G5' && MG.track('') === 'G5', 'track：g7 → J1、其他 G5');
ok(MG.bookOf('g7b10').ver.h === '第5章' && MG.bookOf('g7a1').code === '1-1' && MG.bookOf('g5a7').no === 7 && MG.bookOf('g5a7').code === null, 'bookOf：國一 code／ver，五上單元七 no 照舊');

// ---------- ② E1 負數輸入 ----------
ok(H.eq(MG.parseNum('-3'), -3) && H.eq(MG.parseNum('−3/4'), H.R(-3, 4)) && H.eq(MG.parseNum('-1又1/2'), H.R(-3, 2)) && H.eq(MG.parseNum('－2.5'), H.R(-5, 2)) && H.eq(MG.parseNum('− 7'), -7) && H.eq(MG.parseNum('-0'), 0), 'parseNum：-3、−3/4、-1又1/2、－2.5');
ok(MG.parseNum('--3') === null && MG.parseNum('-') === null && MG.parseNum('3-') === null, 'parseNum：-- 、單獨負號不算數字');
ok(MG.check({ t: 'num', a: H.R(-3, 4) }, '−3/4').ok && MG.check({ t: 'num', a: H.R(-3, 4) }, '-0.75').ok && !MG.check({ t: 'num', a: H.R(-3, 4) }, '3/4').ok, 'check：負分數、負小數');
ok(H.fmt(-3) === '−3' && H.fmt(H.R(-3, 4)) === '−[[3/4]]' && H.fmt(H.R(-7, 4), 'mixed') === '−1[[3/4]]' && H.fmt(H.R(-5, 2), 'dec') === '−2.5', 'fmt：負數用 U+2212');
// 五六年級題目不出 ± 鈕（grade.html 只在 neg／form lin／pt 時畫 ±）
{
  const M5 = fresh(); fs.readdirSync(dir).filter(f => /^g[56][ab]\d+\.js$/.test(f)).forEach(f => require(path.join(dir, f)));
  const qs = Object.keys(M5.UNITS).flatMap(u => M5.bank(u));
  ok(qs.length > 1000 && qs.every(q => !q.neg && q.form !== 'lin' && q.form !== 'pt' && q.t !== 'grid'), '五六年級 ' + qs.length + ' 題都不是 neg／lin／pt／grid（不顯示 ± 鈕）');
  ok(qs.every(q => !M5.mkEntry(q).p.e && M5.mkEntry(q).p.b === M5.label(q.u) + (q.src ? '・' + q.src : '')), '五六年級錯題 p 格式不變（沒有 e、b＝冊別 單元X）');
  ok(/Q\.neg \? pm\('v'\)/.test(html) && /function pm\(f\)[^\n]*aria-label="正負號"/.test(html), 'grade.html：± 鈕只在 Q.neg 才畫、aria-label 正負號');
}
MG = fresh();

// ---------- ③ E2 錯誤類型 ----------
{
  const q = { t: 'num', a: H.R(-5), u: 'g7a2', err: [[5, '減負數要變加。', 'subng'], [1, '沒有第三欄']] };
  const r1 = MG.check(q, '5'), r2 = MG.check(q, '1'), r3 = MG.check(q, '9');
  ok(r1.e === 'subng' && r1.msg === '減負數要變加。' && r2.e === 'calc' && r2.msg === '沒有第三欄' && r3.e === 'calc' && !MG.check(q, '-5').e, 'err 第 3 欄 → e；沒第 3 欄、沒對到 → 預設 calc；答對沒有 e');
  ok(MG.check(Object.assign({ e0: 'order' }, q), '9').e === 'order', '題目 e0');
  MG.unit({ id: 'g7a3', pending: '待課本核對', e0: 'mulsg', cards: [], gens: [] });
  ok(MG.check({ t: 'num', a: H.R(2), u: 'g7a3' }, '3').e === 'mulsg', '單元 e0');
  delete MG.UNITS.g7a3;
  const m = { t: 'mc', opts: ['−2', '2', '−8', '8'], a: 0, oe: [null, 'subng', 'addsg', null], u: 'g7a2' };
  ok(MG.check(m, 1).e === 'subng' && MG.check(m, 2).e === 'addsg' && MG.check(m, 3).e === 'calc' && MG.check(m, 0).ok, 'mc 的 oe → e（沒標的用預設）');
  const mm = H.mce(H.R(-2), [[2, 'subng'], [-8, 'addsg'], [8, 'calc']]);
  ok(mm.oe[0] === null && mm.ov.every((x, i) => !i || mm.oe[i] === ({ '2': 'subng', '-8': 'addsg', '8': 'calc' })[String(H.R(x)[0])]), 'H.mce：oe 跟選項對齊');
  const g = MG.grade(q, ''), g2 = MG.grade(q, '5');
  ok(g.blank && g.e === 'blank' && g2.e === 'subng', 'grade：沒作答 e＝blank、答錯帶 e');
  const pt = { t: 'nums', form: 'pt', a: [H.R(2), H.R(-3)], u: 'g7b4', err: [[H.tup(-3, 2), '先橫後直。', 'xyswp'], [3, '負號。', 'sgnrel']] };
  ok(MG.check(pt, ['-3', '2']).e === 'xyswp' && MG.check(pt, ['-3', '2']).msg === '先橫後直。' && MG.check(pt, ['2', '3']).e === 'sgnrel' && MG.check(pt, ['2', '−3']).ok, 'nums 整組 err（tup）、單格 err');
  ok(MG.ansText(pt) === '(2, −3)' && MG.ansText({ t: 'nums', form: 'lin', a: [H.R(3), H.R(-2)], labels: ['x'] }) === '3x − 2' && H.linText([-1, H.R(1, 2)], ['x']) === '−x ＋ [[1/2]]' && H.linText([2, 3, -1], ['x', 'y']) === '2x ＋ 3y − 1' && H.linText([0, 0], ['x']) === '0', 'ansText：form pt／lin');
}
// ---------- ④ E5 grid ----------
{
  const q = H.grid([[2, -3]], { u: 'g7b4', err: [[[[-3, 2]], '先橫後直：先看左右（x）。', 'xyswp']] });
  ok(MG.check(q, [[2, -3]]).ok && MG.check(q, [[-3, 2]]).e === 'xyswp' && MG.check(q, [[-3, 2]]).msg === '先橫後直：先看左右（x）。' && MG.check(q, [[1, 1]]).e === 'calc' && MG.check(q, []).soft, 'grid：判對、(y,x) → xyswp、其他錯、沒點＝soft');
  const q2 = H.grid([[1, 2], [-1, 2]], { u: 'g7b13' });
  ok(MG.check(q2, [[-1, 2], [1, 2]]).ok && MG.check(q2, [[1, 2]]).soft && !MG.check(q2, [[1, 2], [5, 5]]).ok && !MG.check(q2, [[1, 2], [5, 5]]).soft, 'grid 多點：集合比對、少點提醒、多點錯');
  ok(MG.ansText(q2) === '(1, 2)、(−1, 2)', 'grid ansText');
}
// ---------- E6 圖當選項 ----------
ok(MG.plain('<svg class="mg-svg" aria-label="等腰三角形"><path d="M0 0"/></svg>') === '等腰三角形' && MG.plain('A<b>1</b>') === 'A1', 'plain：SVG 選項取 aria-label');
// ---------- ⑦ E9 nice ----------
ok(H.nice(12) && H.nice(-120) && H.nice(H.R(7, 24)) && H.nice(H.R(-120, 25)) && !H.nice(H.R(1, 7)) && !H.nice(H.R(121, 2)) && !H.nice(H.R(157, 50)) && !H.nice('x'), 'nice：整數、漂亮分母、|分子|≤120');
ok(H.nice(H.R(157, 50), 'dec') && !H.nice(H.R(1, 8), 'dec') && !H.nice(H.R(1, 3), 'dec') && H.nice(H.R(13, 4), 'sci') && H.nice(H.R(12, 1), 'sci') && !H.nice(H.R(617, 500), 'sci') && H.nice(H.R(35, 10000), 'sci'), 'nice：dec ≤ 2 位、sci ≤ 3 位有效數字');
// ---------- E11 國一錯題 p ----------
{
  const Q = { id: 'g7a1-dist3', u: 'g7a1', q: '數線上 A 點是 −12、B 點是 3，A、B 兩點的距離是多少？這一段文字要超過三十個字才看得出截斷' };
  const m = MG.mkEntry(Q, 'dstln'), m2 = MG.mkEntry(Q);
  ok(m.id === 'mg:g7a1-dist3' && m.p.type === 'grade' && m.p.qid === Q.id && m.p.b === '七上' && m.p.q.length === 30 && m.p.e === 'dstln' && !('e' in m2.p) && JSON.stringify(m.p).length < 140, 'mkEntry 國一：b 冊別名、q 30 字、e');
}
// ---------- 錯誤類型表 g7-err.js ----------
const ERR = require(path.join(dir, 'g7-err.js'));
{
  const units = new Set(MG.BOOKS.flatMap(b => b.units.map(x => x[0])));
  ok(Object.keys(ERR).length >= 76 && Object.keys(ERR).every(k => /^[a-z0-9]{1,8}$/.test(k)), '錯誤類型代碼 ≥76 個、≤8 個小寫英數字');
  ok(Object.values(ERR).every(t => Array.isArray(t) && t.length === 3 && t[0] && typeof t[1] === 'string' && (t[2] === null || (/^(g[7-9][ab]\d+)#(cards|card\d|steps-[A-U]|w-[a-z0-9]+)$/.test(t[2]) && units.has(t[2].split('#')[0])) || fs.existsSync(path.join(root, 'math', t[2])))), '每一列 [名稱, 回饋, 補救]，補救指到國一單元的錨點或 math/ 的頁面');
  ok(html.includes('<script src="grade/g7-err.js"></script>'), 'grade.html 載入 g7-err.js');
}
// ---------- MG.more／lit／checks 規則 ----------
{
  const M = fresh(), th = f => { try { f(); return false; } catch (e) { return true; } };
  ok(th(() => M.unit({ id: 'g7a2', cards: [], gens: [{ k: 'wAge', d: 1, n: 1, f: () => null }] })) && th(() => M.unit({ id: 'g7a2', cards: [], gens: [{ k: 'x', d: 1, n: 1, f: () => null }] })) && th(() => M.unit({ id: 'g7a2', cards: [], gens: [{ k: 'ab1', d: 1, n: 1, f: () => null }] })), '本節 gens 的 k：不准 w 開頭、不准 x／L、只能英文字母');
  ok(th(() => M.more('g7a2', { gens: [{ k: 'age', d: 1, n: 1, f: () => null }] })) && th(() => M.more('g5b1', { gens: [] })), '作者題 k 要 w 開頭、只能掛國一單元');
  M.more('g7a2', { gens: [{ k: 'wDup', d: 1, n: 1, f: (r, H) => H.Q('作者題 1', '解', H.num(1, { err: [[2, 'x', 'calc']] })) }], lit: [{ id: 'g7a2-L1', ctx: { text: '情境' }, qs: [{ q: '小題一', t: 'num', a: H.R(1), why: '解' }, { q: '小題二', t: 'num', a: H.R(2), why: '解', d: 3 }] }] });
  M.unit({ id: 'g7a2', pending: '待課本核對', cards: [], gens: [{ k: 'ab', d: 1, n: 2, f: (r, H, i) => H.Q('本節題 ' + i, '解', H.num(i)) }], checks: [{ q: '關卡一', t: 'num', a: H.R(4), why: '解', gate: 1 }] });
  const b = M.bank('g7a2');
  ok(b.map(q => q.id).join() === 'g7a2-ab0,g7a2-ab1,g7a2-wDup0' && b[2].k === 'wDup', '作者題接在本節 gens 後面（MG.more 可以先載入）');
  const L = M.lits('g7a2')[0];
  ok(L.qs.map(q => q.id).join() === 'g7a2-L1q1,g7a2-L1q2' && L.qs[0].d === 2 && L.qs[1].d === 3 && L.qs[0].lit === 'g7a2-L1' && L.qs[0].ctx.text === '情境' && L.qs[0].k === 'L1', '⑤ 素養題組小題 id <節>-L<n>q<m>、d 預設 2、帶 ctx');
  ok(M.byId('g7a2-L1q2') === L.qs[1] && M.byId('g7a2-x1') === M.checks('g7a2')[0] && M.checks('g7a2')[0].gate === 1 && M.byId('g7a2-wDup0') === b[2], '⑤ byId 找得回題組小題、理解關卡、作者題');
  ok(M.fromMistake(M.mkEntry(L.qs[0], 'calc').p) === L.qs[0], '題組小題的錯題找得回原題');
  M.more('g7a2', { gens: [{ k: 'wDup', d: 1, n: 1, f: () => null }] });
  ok(th(() => M.bank('g7a2')), '同一節 k 重複會擋');
  ok(th(() => { M.more('g7a4', { lit: [{ id: 'g7a3-L1', qs: [] }] }); M.unit({ id: 'g7a4', cards: [], gens: [] }); M.lits('g7a4'); }), '題組 id 要以本節開頭');
}

// ---------- ⑨ 範例章節：一輪練習＋單元測驗＋錯題重做＋段考模擬（Node） ----------
MG = fresh();
require(path.join(__dirname, 'fixtures', 'g7a1-sample.js'));
const FV = require(path.join(__dirname, 'fixtures', 'g7a1-sample.verify.js'));
{
  const U = MG.UNITS.g7a1, qs = MG.bank('g7a1'), L = MG.lits('g7a1');
  ok(qs.length === 51 && L.length === 1 && L[0].qs.length === 3, '範例章節：題庫 51 題（程式 50＋模板 1）＋題組 3 題');
  ok(U.learn.length === 2 && U.e0 === 'calc' && U.cards.length >= 4 && U.cards.length <= 6, '範例章節：learn 2 個元件、e0、4～6 張卡');
  // 答錯用的輸入：有 err 就填 err 的值（看得到 e），不然填正解＋1；mc 選第一個錯選項
  const valIn = x => H.toDec(x) || x[0] + '/' + x[1];
  const rightIn = q => q.t === 'num' ? valIn(q.a) : q.t === 'nums' ? q.a.map(valIn) : q.t === 'grid' ? q.a : q.a;
  const wrongIn = q => {
    if (q.t === 'num') return valIn(q.err && q.err.length && !Array.isArray(q.err[0][0]) ? q.err[0][0] : H.add(q.a, 1));
    if (q.t === 'nums') return q.a.map((x, i) => valIn(i ? x : H.add(x, 1)));
    if (q.t === 'mc') return q.a === 0 ? 1 : 0;
    if (q.t === 'set') return [q.opts.findIndex((x, i) => !q.a.includes(i))];
    return [[99, 99]];
  };
  // 假環境：攔 localStorage.setItem、學習幣、每日紀錄、錯題庫（用 kids-mistakes.js 的純函式）
  const KM = require(path.join(root, 'kids-mistakes.js'))._core, store = {}, setKeys = new Set(), recs = [], coins = [], book = {};
  let clock = 1e12;
  const W = {
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { setKeys.add(k); store[k] = String(v); } },
    KidsCoins: { answer: (ok, s) => coins.push([ok, s]) },
    KidsDaily: { rec: function () { recs.push([].slice.call(arguments)); return arguments[3] >= 2 ? false : true; } },
    KidsMistakes: { list: () => KM.liveList(book), record: (s, id, ok, p) => (s === 'math' ? KM.mark(book, id, ok, p, ++clock) : null) }
  };
  const okSet = () => (JSON.parse(store.kids_mg || '{}').c || {});
  const mk = () => Object.fromEntries(KM.liveList(book).map(e => [e.p.qid, 1]));
  // 練習一輪：rand 第一個值 < 0.5 → 接素養題組
  let seq = [0.1].concat(Array.from({ length: 400 }, (_, i) => ((i * 7919) % 1000) / 1000)), si = 0; const rnd = () => seq[si++ % seq.length];
  const round = MG.round('g7a1', okSet(), mk(), rnd);
  ok(round.length === 15 && new Set(round.map(q => q.id)).size === 15 && round.slice(-3).every(q => q.lit === 'g7a1-L1') && round.slice(0, 12).every((q, i, a) => !i || a[i - 1].d <= q.d), '練習一輪 15 題：12 題由易到難＋最後 1 組題組');
  const noLit = MG.round('g7a1', {}, {}, () => 0.9);
  ok(noLit.length === 15 && noLit.every(q => !q.lit), '另一半機率：15 題都從題庫');
  let right = 0;
  round.forEach((q, i) => {
    const wrong = i < 5, v = wrong ? wrongIn(q) : rightIn(q), r = MG.check(q, v);
    ok(wrong ? !r.ok && !r.soft && r.e && ERR[r.e] : r.ok, '練習 ' + q.id + (wrong ? ' 答錯有錯誤類型 ' + r.e : ' 照正解判對'));
    MG.answer(q, r.ok, r.e, W); if (r.ok) right++;
  });
  ok(right === 10 && coins.length === 15 && coins.every(c => c[1] === 'math'), '每題 KidsCoins.answer(ok, math)');
  ok(recs.length === 15 && recs.every(a => a[0] === 'math' && a[2] === null && a[4] === 'J1' && typeof a[3] === 'number'), '⑧ KidsDaily.rec 第 5 參數是 J1（第 4 個＝之前答對幾次）');
  const live = KM.liveList(book);
  ok(live.length === 5 && live.every(e => /^mg:g7a1-/.test(e.id) && e.p.type === 'grade' && e.p.b === '七上' && e.p.q.length <= 30 && ERR[e.p.e] && MG.fromMistake(e.p)), '錯題 5 題：p＝{type, qid, b 七上, q ≤30 字, e}，找得回原題');
  // 單元測驗：17＋題組 3
  const ex = MG.unitExam('g7a1', MG.rng(5));
  ok(ex.length === 20 && new Set(ex.map(q => q.id)).size === 20 && ex.slice(-3).every(q => q.lit) && ex.slice(0, 17).every(q => !q.lit), '單元測驗 20 題＝17 題＋1 組題組（放最後）');
  ex.forEach(q => { const g = MG.grade(q, rightIn(q)); ok(g.ok, '測驗 ' + q.id + ' 照正解判對'); MG.answer(q, g.ok, g.e, W); });
  ok(MG.grade(ex[0], '').e === 'blank', '測驗沒寫 → blank');
  // 錯題重做：答對 3 次畢業；答對時 p.e 留著（最近一次答錯的類型）
  const redo = KM.liveList(book).map(e => MG.fromMistake(e.p)), e0 = KM.liveList(book)[0];
  MG.answer(MG.fromMistake(e0.p), true, null, W);
  const after = KM.liveList(book).find(e => e.id === e0.id);
  ok(after && after.c === e0.c + 1 && after.p.e === e0.p.e && after.p.e, '錯題答對 1 次：c＋1、p.e 保留 ' + e0.p.e);
  [1, 2].forEach(() => redo.forEach(q => MG.answer(q, true, null, W)));
  redo.forEach(q => MG.answer(q, true, null, W));
  ok(KM.liveList(book).length === 0 && Object.keys(book).every(k => book[k].d), '錯題重做答對 3 次都畢業（墓碑）');
  ok([...setKeys].join() === 'kids_mg' && Object.keys(JSON.parse(store.kids_mg)).join() === 'c' && Object.values(JSON.parse(store.kids_mg).c).every(x => x >= 1 && x <= 2), '⑧ 只寫既有 key kids_mg（c 每題 ≤2），沒有新 localStorage key');
  ok(recs.some(a => a[3] === 2) && recs.filter(a => a[3] >= 2).length >= 1, '答對 2 次以上的題，rec 第 4 參數是 2（學過 2 次不算）');
  // ⑥ 段考模擬
  const mo = MG.mock(['g7a1', 'g7a2'], MG.rng(8)), main = mo.filter(q => !q.lit), dd = [1, 2, 3].map(d => main.filter(q => q.d === d).length);
  ok(mo.length === 25 && new Set(mo.map(q => q.id)).size === 25 && mo.slice(-3).every(q => q.lit) && JSON.stringify(dd) === '[9,9,4]', '⑥ 段考模擬 25 題：22 題（4:4:2＝9／9／4）＋1 組題組；沒資料的節跳過 ' + dd);
  ok(MG.mock(['g7b1'], MG.rng(1)).length === 0, '段考模擬：選的節都沒資料 → 0 題');
  // 驗算檔格式（給 C／A 包看的例子）：每題答案由另一種算法算一致
  qs.concat(L[0].qs).forEach(q => {
    const f = FV[q.k] || FV['g7a1-' + q.k] || FV[q.id], e = f(q.v, q);
    const same = q.t === 'num' ? H.eq(e, q.a) : q.t === 'nums' ? e.every((x, i) => H.eq(x, q.a[i])) : q.t === 'mc' ? H.same(q.ov[q.a], e) : JSON.stringify(q.a.map(i => String(q.ov[i])).sort()) === JSON.stringify(e.map(String).sort());
    ok(same, '範例驗算 ' + q.id);
  });
}

// ---------- 國一單元檔／作者檔的格式（範例章節＋已交件的正式檔；C／A 包交件時這段要全綠） ----------
// §8-5 題數表：prog＝本節程式題（含 g7a6 重用 gcd-word 6 題）、tpl＝作者模板題、lit＝題組數、x＝理解關卡題數
const PLAN = { g7a1: [50, 6, 1, 0], g7a2: [50, 8, 1, 0], g7a3: [50, 8, 1, 0], g7a4: [45, 8, 1, 0], g7a5: [45, 6, 1, 0], g7a6: [41, 8, 1, 0], g7a7: [50, 8, 1, 0], g7a8: [45, 4, 1, 0], g7a9: [50, 8, 1, 14], g7a10: [55, 0, 1, 5], g7a11: [10, 40, 2, 2],
  g7b1: [40, 10, 1, 0], g7b2: [50, 0, 1, 0], g7b3: [10, 40, 2, 0], g7b4: [50, 4, 1, 0], g7b5: [45, 6, 1, 0], g7b6: [40, 12, 1, 0], g7b7: [30, 20, 1, 0], g7b8: [45, 8, 1, 0], g7b9: [35, 20, 1, 0], g7b10: [30, 10, 2, 0], g7b11: [40, 10, 1, 0], g7b12: [40, 0, 1, 0], g7b13: [45, 0, 1, 0], g7b14: [45, 0, 1, 0] };
const COUNT_SUF = /^(人|個|本|張|隻|輛|台|臺|次|題|歲|年|天|顆|盒|包|瓶|支|枝|件|位|名|組|頁|元)$/;
// ---- setupOpts 錯式代回不成立（2026-12-03）：把每個列式翻成函式；正確式算出的值／解代回錯式，錯式不能也成立 ----
// 看得懂：算式（＋−×÷、[[n/d]]、帶分數 2[[4/5]]、|…| 絕對值、(a, b) 最大公因數、[a, b] 最小公倍數、[…] 中括號、2⁶ 次方、2(x＋3) 省略乘號）、
// 一元一次方程式（x）、不等式（≤ ≥ ＜ ＞）、比例式（a：b＝c：d）、聯立（「，」分開，代 (x, y)＝答案）、「鮮奶＝算式」。看不懂的列式要列進 SO_SKIP。
const SO_SKIP = /^g7b6-wPrize\d+$/;   // 甲：乙：丙＝15：20：16（連比，不是算式）
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const foldG = (f, xs) => xs.reduce((a, b) => f(a, b));
function soJS(s) {
  s = s.replace(/(\d+)\[\[(\d+)\/(\d+)\]\]/g, '($1+$2/$3)').replace(/\[\[(\d+)\/(\d+)\]\]/g, '($1/$2)').replace(/＋/g, '+').replace(/[−－]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '')
    .replace(new RegExp('[' + SUP + ']+', 'g'), m => '**' + [...m].map(c => SUP.indexOf(c)).join(''))
    .replace(/\|([^|]+)\|/g, 'A($1)').replace(/\(([^()]*,[^()]*)\)/g, 'G($1)').replace(/\[([^\[\]]*,[^\[\]]*)\]/g, 'L($1)').replace(/\[([^\[\],]*)\]/g, '($1)')
    .replace(/(\d|\)|x|y)(?=[(xyLGA])/g, '$1*');
  if (!/^[\d.+\-*/()xyLGA,]+$/.test(s)) return null;
  try { const f = new Function('x', 'y', 'A', 'G', 'L', 'return (' + s + ');'); return (x, y) => f(x, y, Math.abs, (...a) => foldG(H.gcd, a), (...a) => foldG(H.lcm, a)); } catch (e) { return null; }
}
function soRel(s) {
  s = s.replace(/＝/g, '=').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/＜/g, '<').replace(/＞/g, '>').replace(/：/g, ':');
  const m = /^(.*?)(<=|>=|<|>|=)(.*)$/.exec(s);
  if (!m) { const f = soJS(s); return f && { op: null, f }; }
  let L = m[1], R = m[3];
  if (m[2] === '=' && /^[一-鿿]+$/.test(L.trim())) { const f = soJS(R); return f && { op: null, f }; }   // 「鮮奶＝320×[[5/8]]」
  if (/:/.test(L + R)) { const a = L.split(':'), b = R.split(':'); if (a.length !== 2 || b.length !== 2) return null; L = '(' + a[0] + ')×(' + b[1] + ')'; R = '(' + a[1] + ')×(' + b[0] + ')'; }
  const fl = soJS(L), fr = soJS(R); return fl && fr && { op: m[2], f: (x, y) => fl(x, y) - fr(x, y) };
}
const soParse = s => { const ps = String(s).split('，'); if (ps.length < 2) return soRel(String(s)); const es = ps.map(soRel); return es.every(e => e && e.op === '=') ? { sys: es } : null; };
const near0 = v => isFinite(v) && Math.abs(v) < 1e-7;
const holds = (op, v) => op === '=' ? near0(v) : op === '<' ? v < -1e-9 : op === '<=' ? v <= 1e-9 : op === '>' ? v > 1e-9 : v >= -1e-9;
// 回 '' ＝錯式都代回不成立；否則回原因
function soCheck(q) {
  const ex = q.setupOpts.map(o => soParse(Array.isArray(o) ? o[0] : o)), c = ex[0], val = x => H.R(x)[0] / H.R(x)[1];
  if (ex.some(e => !e)) return '看不懂的列式 ' + q.setupOpts.filter((o, i) => !ex[i]).map(o => Array.isArray(o) ? o[0] : o).join('｜');
  if (c.sys) {   // 正確的聯立用克拉瑪解出 (x, y)，代回錯的聯立要不成立
    if (ex.some(e => !e.sys) || c.sys.length !== 2) return '聯立列式種類不一致';
    const co = c.sys.map(e => { const k = e.f(0, 0); return [e.f(1, 0) - k, e.f(0, 1) - k, -k]; }), D = co[0][0] * co[1][1] - co[0][1] * co[1][0];
    if (near0(D)) return '正確的聯立沒有唯一解';
    const x0 = (co[0][2] * co[1][1] - co[0][1] * co[1][2]) / D, y0 = (co[0][0] * co[1][2] - co[0][2] * co[1][0]) / D;
    if (!c.sys.every(e => near0(e.f(x0, y0)))) return '正確的聯立不是一次式';
    if (q.t === 'nums' && !(near0(x0 - val(q.a[0])) && near0(y0 - val(q.a[1])))) return '正確的聯立解 (' + x0 + ', ' + y0 + ') 不是答案';
    return ex.slice(1).some(w => w.sys.every(e => near0(e.f(x0, y0)))) ? '有錯式代 (' + x0 + ', ' + y0 + ') 也成立' : '';
  }
  if (ex.some(e => e.sys || (e.op === null) !== (c.op === null))) return '列式種類不一致';
  if (c.op === null) { const v = c.f(0, 0); return ex.slice(1).some(w => near0(w.f(0, 0) - v)) ? '有錯式算出來跟正確式一樣（' + v + '）' : ''; }
  if (c.op === '=') {
    const f0 = c.f(0, 0), k = c.f(1, 0) - f0; if (near0(k) || !near0(c.f(2, 0) - f0 - 2 * k)) return '正確式不是一元一次方程式';
    const x0 = -f0 / k; return ex.slice(1).some(w => w.op === '=' && near0(w.f(x0, 0))) ? '有錯式代 x＝' + x0 + ' 也成立' : '';
  }
  if (q.t !== 'num') return '不等式要配一格答案';
  // 解集合比對：答案附近的整數＋正確式的分界點（＞ 和 ≥ 只差在分界點）
  const n = Math.round(val(q.a)), f0 = c.f(0, 0), xs = [f0 / (f0 - c.f(1, 0))]; for (let x = Math.min(0, n - 20); x <= n + 20; x++) xs.push(x);
  const vec = e => xs.map(x => holds(e.op, e.f(x, 0))).join();
  if (!holds(c.op, c.f(n, 0))) return '答案代回正確的不等式不成立';
  return ex.slice(1).some(w => vec(w) === vec(c)) ? '有錯的不等式跟正確式解一樣' : '';
}
function formatChecks(M, uid, tag, real) {
  const qs = M.bank(uid), L = M.lits(uid), X = M.checks(uid), all = qs.concat(L.flatMap(x => x.qs), X);
  ok(all.every(q => q.id.indexOf(uid + '-') === 0) && new Set(all.map(q => q.id)).size === all.length, tag + ': 題目 id 唯一、以單元 id 開頭');
  all.forEach(q => {
    const t = tag + ' ' + q.id;
    if (q.t === 'num') ok((q.err || []).length >= 1 && q.err.every(x => x.length >= 3 && ERR[x[2]]), t + ': num 至少 1 個 err，每個都有錯誤類型 e');
    if (q.t === 'mc') ok(Array.isArray(q.oe) && q.oe.length === q.opts.length && q.oe.every((e, i) => (i === q.a ? !e : ERR[e])), t + ': mc 每個錯選項都有 oe');
    (q.err || []).forEach(x => ok(!x[2] || ERR[x[2]], t + ': err 的 e 在錯誤類型表 ' + x[2]));
    if (q.t === 'mc') { const ans = MG.plain(q.opts[q.a]); ok(ans.length < 3 || /^[\d\s.−＋＜＞＝\-/]+$/.test(ans) || MG.plain(q.q).indexOf(ans) < 0, t + ': 題目沒洩漏正解選項'); }
    if (/^w/.test(q.k)) {   // 作者模板題
      if (q.t === 'num') ok(H.nice(q.a, q.nice) && (q.neg || H.cmp(q.a, 0) > 0) && (!COUNT_SUF.test(q.suf || '') || H.R(q.a)[1] === 1 || /平均/.test(MG.plain(q.q))), t + ': 作者題答案漂亮、合理（正數；個數類是整數，問平均可以是小數）');
      ok(q.v && Object.keys(q.v).length > 0, t + ': 列出驗算參數 v');
      if (q.setupOpts) ok(typeof q.setupOpts[0] === 'string' && q.setupOpts.length >= 3 && q.setupOpts.slice(1).every(o => Array.isArray(o) && ERR[o[1]]) && new Set(q.setupOpts.map(o => MG.plain(Array.isArray(o) ? o[0] : o))).size === q.setupOpts.length, t + ': setupOpts＝[正確式, [錯式, e]…]、正解唯一、不重複');
    }
    if (q.setupOpts && !SO_SKIP.test(q.id)) { const why = soCheck(q); ok(!why, t + ': setupOpts 錯式代回不成立 ' + why); }
    if (q.k === 'x') ok(['pre', 'sub', 'step', 'id', 'setx'].includes(q.kind), t + ': 理解關卡 kind 屬 pre／sub／step／id／setx（' + q.kind + '）');
  });
  if (['g7a11', 'g7b3', 'g7b9'].includes(uid)) ok(qs.filter(q => /^w/.test(q.k)).every(q => q.setupOpts), tag + ': 應用題節每個模板都有 setupOpts');
  L.forEach(x => ok(x.qs.length === 3 && x.qs.some(q => q.d === 3) && x.ctx && (x.ctx.text || x.ctx.table || x.ctx.svg), tag + ' ' + x.id + ': 素養題組 3 題、至少 1 題 d3、有情境'));
  ok(!X.length || ['g7a9', 'g7a10', 'g7a11'].includes(uid), tag + ': 理解關卡只在 g7a9～a11');
  ok(X.every(q => q.gate >= 0), tag + ': 理解關卡每題標 gate');
  const p = PLAN[uid], prog = qs.filter(q => !/^w/.test(q.k)).length, tpl = qs.length - prog, d = [1, 2, 3].map(k => qs.filter(q => q.d === k).length);
  ok(d[0] / qs.length >= 0.3 && d[2] / qs.length >= 0.1 && d[2] / qs.length <= 0.35, tag + ': 難度約 4:4:2 ' + d);
  if (!real) return;
  ok(prog >= Math.floor(p[0] * 0.9) && prog <= Math.ceil(p[0] * 1.1), tag + ': 程式題 ' + prog + '（題數表 ' + p[0] + ' ±10%）');
  if (tpl) ok(tpl >= Math.floor(p[1] * 0.9) && tpl <= Math.ceil(p[1] * 1.1), tag + ': 模板題 ' + tpl + '（題數表 ' + p[1] + ' ±10%）');
  if (L.length) ok(L.length === p[2], tag + ': 素養題組 ' + L.length + ' 組（題數表 ' + p[2] + '）');
  ok(X.length === p[3], tag + ': 理解關卡 ' + X.length + ' 題（題數表 ' + p[3] + '）');
}
formatChecks(MG, 'g7a1', '範例 g7a1', false);
{
  const M = fresh(), units = fs.readdirSync(dir).filter(f => /^g7[ab]\d+\.js$/.test(f)).map(f => f.replace(/\.js$/, ''));
  units.forEach(u => require(path.join(dir, u + '.js')));
  fs.readdirSync(dir).filter(f => /^g7w-[\w-]+\.js$/.test(f)).forEach(f => require(path.join(dir, f)));
  units.forEach(u => formatChecks(M, u, M.label(u) + ' ' + u, true));
  ok(units.every(u => !(M.UNITS[u].lit || []).length), '素養題組歸作者包：章節包（MG.unit）沒有自定 lit');
  // 引擎 12-03：關 0 先備 8 題對 6 題過、其他關每題都要對；模板 src 抄到題目；繁分數錯題純文字不黏；H.plane 共用
  const pre = M.checks('g7a9').filter(q => q.gate === 0), g1 = M.checks('g7a9').filter(q => q.gate === 1), oks = qs => Object.fromEntries(qs.map(q => [q.id, 1]));
  ok(pre.length === 8 && M.gatePass(pre, oks(pre.slice(0, 6))) && !M.gatePass(pre, oks(pre.slice(0, 5))) && M.gatePass(g1, oks(g1)) && !M.gatePass(g1, oks(g1.slice(1))), '理解關卡：關 0 先備 8 題答對 6 題就過（5 題不過）；關 1 要每題都對');
  ok(M.bank('g7b11').filter(q => q.k === 'wTable').every(q => q.src === 'tpl') && M.bank('g7a1').filter(q => !/^w/.test(q.k)).every(q => q.src == null), 'bank()：模板 src 抄到題目（本節題沒有 src）');
  const cp = M.bank('g7a7').filter(q => q.k === 'cplx');
  ok(cp.length && cp.every(q => /^計算繁分數：\(.+\)\/\(.+\)＝？$/.test(M.mkEntry(q, 'frdiv').p.q) && !/\[\[/.test(q.pq)), 'g7a7 繁分數：錯題清單用 pq 純文字 ' + (cp[0] && M.mkEntry(cp[0]).p.q));
  ok(/data-o="126" data-cs="22"/.test(H.plane({ rg: 5, cs: 22, poly: [[0, 0], [1, 1], [1, 0]] })) && /class="pg"/.test(H.plane({ poly: [[0, 0], [1, 1], [1, 0]] })) && M.UNITS.g7b4.cards.some(c => /data-cs="22"/.test(c.svg || '')), 'H.plane 坐標平面（g7b4、g7b5 共用）');
  ok(M.bank('g7b11').filter(q => q.k === 'best' && q.v.kind === 'num').every(q => q.oe[q.opts.indexOf('平均數')] === 'outlier') && ERR.outlier, 'g7b11 best：選平均數＝outlier 極端值拉走平均數');
  // 作者檔不准掛到沒交件的節以外（MG.more 的節最後都要有 MG.unit）；k 撞名由 bank() 擋
  console.log('國一正式單元檔：' + (units.length ? units.join(', ') : '（還沒有）'));
}

// ---------- grade.html 接線（靜態） ----------
ok(html.includes("KidsDaily.rec('math', ok, null, okN(Q.id), null, { id: 'mg:' + Q.u") && html.includes("M.answer(Q, ok, e, window)") && html.includes("if (M.track(Q.u) === 'G5')"), 'grade.html：五六年級照舊 mkRec，國一走 MG.answer');
ok(html.includes("coinReport('math:grade', P.ok, n)") && html.includes("coinReport('math:grade-test', right, items.length)") && /if \(G7\) coinReport\('math:grade-test'/.test(html), 'grade.html：國一一輪送 practice_round math:grade／math:grade-test（五六年級不送）');
ok(!/localStorage\.setItem\((?!'kids_mg')/.test(html) && !/localStorage\.setItem\((?!'kids_mg')/.test(fs.readFileSync(path.join(root, 'math', 'grade.js'), 'utf8')), 'grade.html／grade.js 只寫 kids_mg（沒有新 key）');
ok(html.includes('?mock=') && html.includes('M.mock(sel, Math.random)') && /if \(!E\.mock\) doneRec/.test(html), 'grade.html：段考模擬不存分數');
ok(html.includes("kg.trackOf('math', id)") && html.includes("Q_.get('t')"), 'grade.html：錯題重做照 KidsGrades.trackOf 排序／&t= 過濾');

// ---------- U 包：g7-ui.js 元件自測（有檔才跑；介面見 G7_FORMAT.md §6） ----------
{
  const f = path.join(dir, 'g7-ui.js');
  if (fs.existsSync(f)) {
    const UI = require(f);
    ok(UI && typeof UI.mount === 'function', 'g7-ui.js 匯出 mount(el, spec, api)');
    if (typeof UI.selfTest === 'function') UI.selfTest(ok, MG);
  } else console.log('g7-ui.js 還沒有（U 包），元件自測略過');
}

console.log(fails ? fails + ' / ' + n + ' FAILED' : 'j1-math OK (' + n + ' checks)');
process.exitCode = fails ? 1 : 0;
