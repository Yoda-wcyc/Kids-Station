// test/jh-chinese.test.js — 國中國文引擎、判分、題目 id、家長貼上不外流、版權固定文字（JH_CHINESE_SPEC §7-1、§7-3、§7-6；JC-0）
// 用法：node test/jh-chinese.test.js（著作權 §7-2 另有 test/jh-copyright.test.js；瀏覽器 test/jh-browser.js）
// - 目錄：4 冊 × 15 單元、id 規則、配置、段考模擬範圍；登記檔 grades/j1-chinese.js、j2-chinese.js 跟目錄一致；trackOf 算得出年級；共用課
// - 格子：slot 範圍（§2-1）、每種配置的題數都放得進格子
// - 範例課 lunyu7：check.js 0 錯、題目 id 全部合規則且唯一
// - 驗證器真的會擋：有版權全文、引號長句、長字串、卒年未屆滿、題數、注音、＿、修辭名單、詞義正解、簡體字、撞文、id 範圍
// - 引擎：組卷（學過 2 次往後放、可重現）、段考模擬輪流抽、判分、完成判定、進度物件、錯題 p 的長度與對照課文固定字樣
// - 對照課文產生器：可重現、id 只有 p1～p10／t1～t6／o1～o2、詞找不到就不出
// - 貼上：上限、刪除、全部刪除；靜態（key 字串只在 paste.js、不連網、同步程式不掃 kids_jh 前綴）；執行（哨兵文字 → 作答 → 錯題 → 其他 key 全部找不到任何 8 字片段）
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const root = path.join(__dirname, '..');
const JC = require(path.join(root, 'chinese', 'jh', 'jh-core.js')), CK = require(path.join(root, 'chinese', 'jh', 'check.js'));
const CAT = require(path.join(root, 'chinese', 'jh', 'data', 'catalog.js')), PT = require(path.join(root, 'chinese', 'jh', 'paste.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL jh-chinese:', m); } };
const read = f => readN(path.join(root, f));

// ---------- 目錄 ----------
const US = JC.units(CAT);
ok(CAT.books.map(b => b.key).join() === 'hl7a,hl7b,kh8a,kh8b' && US.length === 60, '4 冊 60 單元：' + US.length);
ok(US.every(u => JC.UNIT_RE.test(u.id) && u.id.split('-')[0] === u.book.pub && u.id.split('-')[1] === u.book.book), '單元 id＝<出版社>-<冊>-<u|y|z><n>，跟所在冊一致');
ok(new Set(US.map(u => u.id)).size === 60, '單元 id 唯一');
ok(CAT.books.every(b => b.units.map(u => u[0].split('-')[2]).join() === 'u1,u2,u3,y1,u4,u5,u6,y2,u7,u8,u9,u10,z1,z2,z3'), '每冊 u1～u10＋y1～y2＋z1～z3（照課本順序）');
ok(US.every(u => u.kind === JC.kindOf(u.id) && JC.CFG[u.cfg] && (u.kind === 'y') === (u.cfg === 'S') && (u.kind === 'z') === /^Z/.test(u.cfg) && u.title), '種類、配置對得上（y＝S、z＝Z1/Z2）');
ok(CAT.books.every(b => b.mocks.length === 3 && b.mocks.every(m => JC.MOCK_RE.test(m[0]) && m[1].length === 4 && m[1].every(id => b.units.some(u => u[0] === id)))), '段考模擬 m1～m3：id 合規則、範圍單元都在同一冊');
ok(JC.unit(CAT, 'hl-g7a-u5').cfg === 'C' && JC.unit(CAT, 'hl-g7a-u5').chk, '〈背影〉暫列家長貼上（配置 C＋待核對旗標；主對話 12-03）');
// 共用課：兩個單元指向同一篇碼、題目 id 不同
['wuliu', 'xiaoshi'].forEach(tid => { const us = US.filter(u => u.tid === tid); ok(us.length === 2 && us[0].cfg === us[1].cfg && JC.qid(us[0].id, 'c1') !== JC.qid(us[1].id, 'c1'), '共用課 ' + tid + '：兩個單元、同配置、題目 id 不同'); });
ok(US.filter(u => u.chk).every(u => !JC.isPd(u.cfg) || /^Z1$/.test(u.cfg)), '待核對旗標只在公版與否未定的單元');

// 登記檔 ↔ 目錄
const KG = (() => { const p = require.resolve(path.join(root, 'grades.js')); delete require.cache[p]; return require(p); })();
[['j1-chinese.js', 'J1', ['hl7a', 'hl7b']], ['j2-chinese.js', 'J2', ['kh8a', 'kh8b']]].forEach(([f, tk, keys]) => {
  const E = require(path.join(root, 'grades', f)), bs = CAT.books.filter(b => keys.includes(b.key));
  ok(E.track === tk && E.subj === 'chinese' && E.ready === false && E.books.length === 2, f + '：' + tk + '、chinese、ready:false');
  ok(E.books.every((b, i) => b.id === bs[i].book && b.name === bs[i].name && b.pub === bs[i].pub && b.key === bs[i].key && JSON.stringify(b.units) === JSON.stringify(bs[i].units.map(u => [u[0], u[4]]))), f + '：冊、pub、key、單元 id 與課名跟 catalog 一致');
  ok(E.books.every(b => KG.bookTrack(b.id) === tk), f + '：冊別碼算出來是 ' + tk);
  ok(E.books.every((b, i) => KG.bookReady(E, b) === !!bs[i].ready), f + '：每冊 ready 跟 catalog 一致');
});
// 2026-12-04 Yoda 核可：先開翰林七上，同日再開七下、康軒八上八下（四冊全開）
ok(CAT.books.filter(b => b.ready).map(b => b.key).join() === 'hl7a,hl7b,kh8a,kh8b', '四冊都 ready（hl7a、hl7b、kh8a、kh8b）');
ok(KG.trackOf('chinese', 'jc:hl-g7a-u1:c1') === 'J1' && KG.trackOf('chinese', 'jc:kh-g8a-u4:m1') === 'J2' && KG.trackOf('chinese', 'zh1-05:q1') === 'G5', 'grades.js trackOf：jc:hl-g7a → J1、jc:kh-g8a → J2、國語 zh → G5（不用改 grades.js）');
ok(JC.track('hl-g7a-u1') === 'J1' && JC.track('kh-g8b-z3') === 'J2' && JC.track('x-g7b-') === 'J1', 'JC.track 跟 grades.js 同一套');

// ---------- 格子（§2-1） ----------
const SL = { y1: 0, y8: 7, x1: 8, x8: 15, c1: 16, c12: 27, r1: 28, r6: 33, m1: 34, m10: 43, k1: 44, k8: 51, d1: 52, d8: 59, p1: 60, p10: 69, t1: 70, t6: 75, o1: 76, o2: 77, s1: 0, s30: 29 };
ok(Object.keys(SL).every(k => JC.slot(k) === SL[k]), 'slot 邊界照 §2-1：' + Object.keys(SL).filter(k => JC.slot(k) !== SL[k]));
ok(['y9', 'x0', 'c13', 'r7', 'm11', 'k9', 'd9', 'p11', 't7', 'o3', 's31', 'z1', ''].every(k => JC.slot(k) === -1), '超出範圍的題號 slot＝-1');
ok(Object.keys(JC.CFG).every(c => Object.keys(JC.CFG[c]).every(t => JC.CFG[c][t] <= JC.RANGE[t][0])), '每種配置的題數都在格子範圍內');
ok(JSON.stringify(Object.fromEntries(Object.entries(JC.CFG).map(([k, v]) => [k, Object.values(v).reduce((a, b) => a + b, 0)]))) === '{"A":46,"B":44,"C":43,"S":30,"Z1":20,"Z2":12}', '配置合計 A46 B44 C43 S30 Z1 20 Z2 12（§1-1）');
ok(JC.parseQid('jc:hl-g7a-u4:c12').code === 'c12' && JC.parseQid('jc:kh-g8b-y1:s30').u === 'kh-g8b-y1' && !JC.parseQid('jc:hl-g7a-u4:q1') && !JC.parseQid('zh1-05:q1'), 'parseQid');

// ---------- 範例課 lunyu7 ----------
const L7 = CK.loadText('lunyu7'), R7 = CK.run(['lunyu7']);
ok(L7 && L7.pd === true && L7.wy === 'wen' && L7.body.length === L7.bh.length, 'lunyu7 載得到：公版文言、白話跟 body 段數一樣');
ok(!R7.errors.length, 'node chinese/jh/check.js lunyu7 → 0 錯：' + R7.errors.join(' | '));
const ids7 = CK.allIds([L7]);
ok(ids7.ids.length === 46 && !ids7.E.length && ids7.ids.every(id => id.startsWith('jc:hl-g7a-u4:')), 'lunyu7 46 題、id 全以 jc:hl-g7a-u4: 開頭、合規則、唯一');
ok(['y', 'x', 'c', 'r', 'm', 'k', 'd'].every(t => L7.q.some(q => q.id[0] === t)), 'lunyu7 每種題型都有');
ok(CK.run([]).errors.length === 0, 'data/t 底下全部的篇 check.js 全過');

// ---------- 驗證器真的會擋 ----------
const base = () => JSON.parse(JSON.stringify(L7));
const errs = (t, re) => CK.checkText(t).some(e => re.test(e));
{ const t = base(); t.q[0].o = ['ㄩㄝˋ', 'shuo', 'ㄕㄨㄟˋ', 'ㄩㄝ']; ok(errs(t, /注音/), '擋：字音選項有非注音'); }
{ const t = base(); t.q.find(q => q.id === 'x1').s = '沒有空格的句子。'; ok(errs(t, /剛好一個「＿」/), '擋：字形題沒有＿'); }
{ const t = base(); t.q.find(q => q.id === 'r1').o[3] = '比喻法'; ok(errs(t, /修辭選項只能用/), '擋：修辭選項不在名單'); }
{ const t = base(); const q = t.q.find(q => q.id === 'c2'); q.o[q.a] = '心裡有一點生氣。'; ok(errs(t, /正解要跟 vocab/), '擋：詞義正解跟字詞表不一致'); }
{ const t = base(); t.q.pop(); ok(errs(t, /閱讀測驗 d 要 8 題/) && errs(t, /psg P2 要剛好 4 題/), '擋：題數不對、短文不是 4 題'); }
{ const t = base(); t.q.push({ id: 'y9', w: '說', at: 1, o: ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ'], a: 0, ex: 'x' }); ok(errs(t, /題號超出/), '擋：題號超出 §2-1 範圍'); }
{ const t = base(); t.retired = ['c1']; ok(errs(t, /retired/), '擋：retired 的題號又被用'); }
{ const t = base(); t.q[0].ex = '这个说法'; ok(errs(t, /簡體字/), '擋：簡體字'); }
{ const t = base(); t.q[0].ex = '因爲如此'; const x = t.q.find(q => q.id === 'x1'); x.o[(x.a + 1) % 4] = '瓮'; ok(errs(t, /異體字：爲→為/) && !errs(t, /x1.*異體字/), '擋：異體字（爲）；字形題選項的形近干擾字（瓮）不擋'); }
{ const t = base(); t.q.find(q => q.id === 'm1').ref = 9; ok(errs(t, /ref/), '擋：文意題 ref 超出段數'); }
// 撞文：從國語閱讀資料抓一段 ≥ 12 字放進解析
{
  const W = { window: {} }; vm.createContext(W); vm.runInContext(read('chinese/data/set0.js'), W);
  const run = JSON.stringify((W.window.DATA_ZH || [])).match(/[㐀-鿿]{14,}/)[0], t = base(); t.q[1].ex = run;
  ok(CK.collide([t]).some(e => /撞文/.test(e)), '擋：自寫文字跟國語閱讀有 ≥ 12 字相同（撞文）');
  const t2 = base(); t2.body[0] = run; ok(!CK.collide([t2]).some(e => /撞文/.test(e)), '公版原文 body 不算撞文');
}
// 有版權（pd:false）的檔
const fake = () => ({ id: 'wuxin', title: '無心的錯誤', author: '測試作者', era: '現代', life: '1949–', wy: 'bai', pd: false, pdWhy: '作者在世', vocab: [{ w: '測試', d: '試試看。' }], guide: { tips: ['a'], structure: ['b'], prompts: ['c'], check: ['d'] }, q: [] });
{ const t = fake(); t.body = ['全文']; ok(CK.copyright(t, CK.unitsOf('wuxin')).some(e => /不准有 body/.test(e)), '著作權 #1：pd:false 有 body 擋下'); }
{ const t = fake(); t.notes = [{ p: 1, w: '測試', d: '試' }]; ok(CK.copyright(t, CK.unitsOf('wuxin')).some(e => /notes/.test(e)), '著作權 #1：pd:false 有段落注釋擋下'); }
{ const t = fake(); t.points = ['測'.repeat(81)]; ok(CK.copyright(t, CK.unitsOf('wuxin')).some(e => /≤ 80 字/.test(e)), '著作權 #2：單一字串超過 80 字擋下'); }
{ const t = fake(); t.points = Array.from({ length: 40 }, () => '測'.repeat(79)); ok(CK.copyright(t, CK.unitsOf('wuxin')).some(e => /合計/.test(e)), '著作權 #2：合計超過 3,000 字擋下'); }
{ const t = fake(); t.points = ['作者寫道「這是一整句很長的原文句子」']; ok(CK.copyright(t, CK.unitsOf('wuxin')).some(e => /超過 6 字/.test(e)), '著作權 #3：引號裡超過 6 字擋下'); const t2 = fake(); t2.points = ['「測試」']; ok(!CK.copyright(t2, CK.unitsOf('wuxin')).length, '著作權 #3：短詞語引號放行'); }
{ const t = base(); t.era = '現代'; t.life = '1930–1990'; ok(CK.copyright(t, CK.unitsOf('lunyu7'), 2026).some(e => /還沒屆滿/.test(e)), '著作權 #4：現代作者卒年 1990 → 2026 年未屆滿擋下'); t.life = '1898–1948'; ok(!CK.copyright(t, CK.unitsOf('lunyu7'), 2026).length, '著作權 #4：卒年 1948 放行（今年 − 51 算，不寫死）'); t.life = '1930–'; ok(CK.copyright(t, CK.unitsOf('lunyu7'), 2026).some(e => /卒年/.test(e)), '著作權 #4：查不到卒年擋下'); }
{ const t = base(); delete t.pdWhy; ok(CK.copyright(t, CK.unitsOf('lunyu7')).some(e => /pdWhy/.test(e)), '著作權 #4：pd:true 沒寫 pdWhy 擋下'); }
{ const t = fake(); t.id = 'beiying'; t.pd = true; ok(CK.copyright(t, CK.unitsOf('beiying')).some(e => /待核對/.test(e)), '著作權 #5：catalog 待核對（背影）的單元 pd 必須 false'); }

// ---------- 引擎：組卷、判分、完成、進度 ----------
const bank = JC.bank(L7), uL = JC.unit(CAT, 'hl-g7a-u4');
{
  const zero = () => 0, r1 = JC.pickRound(bank, zero, 15, 'hl-g7a-u4:1'), r1b = JC.pickRound(bank, zero, 15, 'hl-g7a-u4:1'), r2 = JC.pickRound(bank, zero, 15, 'hl-g7a-u4:2');
  ok(r1.length === 15 && r1.map(q => q.id).join() === r1b.map(q => q.id).join() && r1.map(q => q.id).join() !== r2.map(q => q.id).join(), '練習一輪 15 題；同一輪可重現、換一輪換題');
  const learned = new Set(bank.slice(0, 40).map(q => q.id)), r3 = JC.pickRound(bank, c => learned.has(c) ? 2 : 0, 15, 's');
  ok(r3.slice(0, 6).every(q => !learned.has(q.id)) && r3.slice(6).every(q => learned.has(q.id)), '答對過 2 次的題往後放');
  ok(JC.roundSize(uL) === 15 && JC.roundSize(JC.unit(CAT, 'hl-g7a-z1')) === 10 && JC.hasTest(uL) && !JC.hasTest(JC.unit(CAT, 'hl-g7a-z1')) && JC.hasTest(JC.unit(CAT, 'hl-g7a-y1')), '一輪 15 題（自學 10）；自學沒有單元測驗、語文常識有');
  const fakeT = { q: bank.slice(0, 5) }, mk = JC.pickMock([{ u: uL, t: L7 }, { u: JC.unit(CAT, 'hl-g7a-u5'), t: fakeT }], 30, 'm');
  ok(mk.length === 30 && mk.slice(0, 10).filter(x => x.t === fakeT).length === 5 && mk.every(x => !/^[pto]/.test(x.q.id)), '段考模擬 30 題：範圍單元輪流抽、題少的抽完就換、不出對照課文題');
}
{
  const g = JC.grade([{ done: true, right: true }, { done: true, right: true }, { done: true, right: true }, { done: true, right: true }, { done: true, right: false }]);
  ok(g.ok === 4 && g.n === 5 && g.pct === 80 && g.pass && g.all, '判分：4/5＝80%＝過關（≥ 80）');
  ok(!JC.grade([{ done: true, right: true }, { done: true, right: false }]).pass, '判分：50% 不過關');
  ok(JC.unitDone({ best: 80, test: 80 }, 'u') && !JC.unitDone({ best: 100 }, 'u') && !JC.unitDone({ best: 79, test: 100 }, 'y') && JC.unitDone({ best: 80 }, 'z'), '完成判定：練習 ≥ 80%＋測驗 ≥ 80；自學只看練習');
  let s = JC.norm(null); s = JC.roundDone(s, 'hl-g7a-u4', 90, 1000); ok(!s.u['hl-g7a-u4'].at && s.u['hl-g7a-u4'].n === 1, '只練習過 → 還沒完成（at 不記）');
  s = JC.testDone(s, 'hl-g7a-u4', 85, 2000); s = JC.testDone(s, 'hl-g7a-u4', 70, 3000); s = JC.roundDone(s, 'hl-g7a-u4', 60, 4000);
  const r = s.u['hl-g7a-u4']; ok(r.best === 90 && r.test === 85 && r.n === 2 && r.at === 2000, '最佳％、測驗最高分取大；第一次完成的時間記下來就不再改');
  s = JC.bumpOk(JC.bumpOk(JC.bumpOk(s, 'jc:hl-g7a-u4:c3'), 'jc:hl-g7a-u4:c3'), 'jc:hl-g7a-u4:c3'); ok(JC.okN(s, 'jc:hl-g7a-u4:c3') === 2 && s.u['hl-g7a-u4'].ok.c3 === 2, '答對次數封頂 2');
  s = JC.mockDone(JC.mockDone(s, 'hl-g7a-m1', 70), 'hl-g7a-m1', 60); ok(s.m['hl-g7a-m1'] === 70, '段考模擬只記最高分');
  ok(JSON.stringify(s).indexOf('"t"') < 0 && !/[㐀-鿿]/.test(JSON.stringify(s)), 'kids_jh_zh 只有 id 與數字（沒有任何中文字）');
  let z = JC.norm(null); for (let i = 0; i < 120; i++) z = JC.roundDone(z, 'hl-g7a-u4', 10, i); ok(z.u['hl-g7a-u4'].n === 99, '做過幾輪封頂 99');
}
// 題目畫面資料、洗牌種子、錯題 p
{
  const y1 = JC.qOf(L7, 'y1'), mc = JC.toMc(y1, L7);
  ok(mc.type === 'mc' && mc.opts.length === 4 && mc.q === '「能養」的「養」怎麼念？' && mc.why, 'toMc：字音題題幹');
  ok(JC.toMc(JC.qOf(L7, 'm3'), L7).ctx.text === L7.body[1] && JC.toMc(JC.qOf(L7, 'd1'), L7).ctx.kind === 'psg', '文意題附上 ref 那一段、閱讀題附上短文');
  const o1 = JC.shuffle([0, 1, 2, 3], JC.rng('jc:hl-g7a-u4:y1:3')), o2 = JC.shuffle([0, 1, 2, 3], JC.rng('jc:hl-g7a-u4:y1:3'));
  ok(o1.join() === o2.join(), '選項洗牌用 題目 id＋第幾輪 當種子：同一輪順序一樣');
  const ps = bank.map(q => JC.mkP(uL, L7, q));
  ok(ps.every(p => p.a === 'hl-g7a-u4' && p.t === '論語選' && p.s.length <= 30 && p.ans.length <= 10 && p.ans), '錯題 p：{a, q, t, s ≤ 30 字, ans ≤ 10 字}');
  ['p3', 't2', 'o1'].forEach(c => { const p = JC.mkP(uL, L7, { id: c }); ok(!('ans' in p) && /^〈論語選〉對照課文第 \d+ 題$/.test(p.s), '對照課文題的錯題 p 只有固定字樣、沒有 ans：' + c); });
}

// ---------- 對照課文產生器（§3-4） ----------
const rnd = (n, seed) => { const r = JC.rng(seed); let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(0x4e00 + Math.floor(r() * 0x5000)); return s; };
const VOC = [{ w: '甲乙', d: '一', bad: '丙' }, { w: '丁戊', d: '二', bad: '己', badAt: 2 }, { w: '庚辛', d: '三' }, { w: '壬癸', d: '四', bad: '子' }, { w: '丑寅', d: '五' }, { w: '卯辰', d: '六' }];
const sentinel = seed => [0, 1, 2, 3, 4, 5].map(i => rnd(12, seed + i) + (i < 4 ? VOC[i].w : '') + rnd(20, seed + 'b' + i) + '。').join('\n');
{
  const S = sentinel('s1'), a = JC.genPaste(S, VOC), b = JC.genPaste(S, VOC);
  ok(JSON.stringify(a) === JSON.stringify(b), '同一份貼上文字兩次產生結果相同');
  ok(a.every(q => /^(p([1-9]|10)|t[1-6]|o[12])$/.test(q.id)), 'id 只會是 p1～p10、t1～t6、o1～o2：' + a.map(q => q.id));
  ok(a.filter(q => q.id[0] === 'p').map(q => q.id).join() === 'p1,p2,p3,p4', '克漏字：vocab 第 k 個詞找到才出 p<k>（第 5、6 個詞不在文中 → 不出）');
  const p1 = a.find(q => q.id === 'p1'); ok(p1.s.indexOf('＿＿') >= 0 && p1.s.indexOf('甲乙') < 0 && p1.o[p1.a] === '甲乙' && new Set(p1.o).size === 4, '克漏字：挖空、選項＝正解＋3 個本篇詞');
  const t2 = a.find(q => q.id === 't2'); ok(t2 && t2.s.indexOf('丁己') >= 0 && t2.o[t2.a] === '己' && new Set(t2.o).size === 4, '找錯字：badAt 指定換第幾個字、選項 4 個不同的字含錯字');
  ok(!a.some(q => q.id === 't3'), '找錯字：沒有 bad 的詞不出');
  ok(a.some(q => q.id === 'o1' && q.items.length === 4) && a.some(q => q.id === 'o2' && q.items.length === 2) === false, '段落排序：≥ 3 段出 o1（前 4 段）；o2 要第 5～8 段至少 3 段（6 段的文章只有 2 段 → 不出）');
  const o2 = JC.genPaste(Array.from({ length: 8 }, (_, i) => rnd(15, 'p' + i)).join('\n'), VOC).find(q => q.id === 'o2'); ok(o2 && o2.items.length === 4 && o2.items.every(x => x.length === 12), '段落排序 o2：8 段 → 第 5～8 段各取前 12 字');
  ok(!JC.genPaste('只有一段。', VOC).length && !JC.genPaste(S, VOC.slice(0, 3)).some(q => q.id[0] === 'p'), '詞找不到／字詞表不到 4 個 → 那題不出');
  ok(JC.genPaste(S, VOC).every(q => !JC.QK.validate(JC.toMc(q, null)).length), '產生的題目都過 QuizKit 檢查');
}

// ---------- 家長貼上：存放與上限（§3-2、§7-3 #5） ----------
function store() { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, key: i => Object.keys(m)[i], get length() { return Object.keys(m).length; }, _m: m }; }
{
  const st = store();
  ok(PT.clean('  第一段  \n\n\n  第二段\r\n\n') === '第一段\n第二段', 'clean：去頭尾空白、空行拿掉');
  ok(PT.save('wuxin', '甲'.repeat(12001), st).ok === false && st.getItem(PT.KEY) === null, '12,001 字擋下、沒寫入');
  ok(PT.save('wuxin', '甲'.repeat(12000), st).ok && PT.get('wuxin', st).n === 12000, '12,000 字存得下');
  for (let i = 0; i < 15; i++) PT.save('t' + i, '乙'.repeat(12000), st);
  ok(PT.list(st).length === 16 && PT.save('t99', '丙'.repeat(12000), st).ok === false, '合計超過 200,000 字擋下');
  ok(PT.save('wuxin', '丁'.repeat(100), st).ok, '同一篇改小（修改）不受總量擋');
  PT.del('wuxin', st); ok(!PT.get('wuxin', st) && JSON.parse(st.getItem(PT.KEY)).t.wuxin === undefined, '刪除一篇：key 裡不留那篇');
  PT.delAll(st); ok(st.getItem(PT.KEY) === null, '全部刪除：key 不存在');
  ok(PT.save('wuxin', '', st).ok === false && PT.save('', '文字', st).ok === false, '空白、沒有篇碼擋下');
}

// ---------- 不外流（§3-5、§7-3） ----------
{
  // 1. key 字串（當程式字串用：引號包起來）只准出現在 paste.js（程式檔；註解、文件、test/ 除外——同步程式的註解寫「永遠不加 kids_jh_zh_text」是允許的）
  const hits = [], SKIP = /^(\.git|vendor|node_modules|scratchpad|考卷|_build)$/, walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name), rel = path.relative(root, f).split(path.sep).join('/');
    if (e.isDirectory()) { if (!SKIP.test(e.name) && rel !== 'game' && rel !== 'test') walk(f); }
    else if (/\.(js|mjs|html|gs)$/.test(e.name) && /['"`]kids_jh_zh_text['"`]/.test(readN(f))) hits.push(rel);
  });
  walk(root);
  ok(hits.join() === 'chinese/jh/paste.js', 'kids_jh_zh_text 只出現在 chinese/jh/paste.js：' + hits.join(', '));
  // 2. paste.js、jh-core.js 不連網、不寫 console
  ['chinese/jh/paste.js', 'chinese/jh/jh-core.js'].forEach(f => { const s = read(f); ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|console\.|location\.href\s*=/.test(s), f + '：沒有 fetch／XHR／sendBeacon／WebSocket／console／改網址'); });
  // 3. 同步、搬家程式不掃 kids_jh 前綴（會把 _text 掃進去）
  ['sync.js', 'syncauto.js', 'syncmerge.js'].concat(fs.readdirSync(path.join(root, 'migrate')).filter(f => /\.js$/.test(f)).map(f => 'migrate/' + f)).forEach(f => { const s = read(f); ok(!/startsWith\(\s*['"]kids_jh|\/\^kids_jh/.test(s), f + '：不用 kids_jh 前綴掃 localStorage'); });
  // 4. 執行：哨兵文字 → 存進假 localStorage → 產生對照課文題 → 全部答錯一次（進錯題）＋全部答對（進度）→ 除了 kids_jh_zh_text 以外的 key 都找不到任何 8 字片段
  const st = store(), S = sentinel('sentinel-' + Date.now());
  const W = { localStorage: st, console, JSON, Date, Math }; W.window = W; vm.createContext(W);
  vm.runInContext(read('kids-mistakes.js'), W);
  const PTw = (() => { const M = { exports: {} }; vm.runInContext('(function(module){' + read('chinese/jh/paste.js') + '})', W)(undefined); return W.JCPaste; })();
  ok(PTw.save('wuxin', S, st).ok, '哨兵文字存進 kids_jh_zh_text');
  const u = JC.unit(CAT, 'hl-g7a-u2'), t = { id: 'wuxin', title: '無心的錯誤', vocab: VOC }, qs = JC.genPaste(PTw.get('wuxin', st).s, t.vocab);
  ok(qs.length >= 6, '產生了對照課文題：' + qs.length);
  let zh = JC.norm(null);
  qs.forEach(q => { const id = JC.qid(u.id, q.id); W.KidsMistakes.record('chinese', id, false, JC.mkP(u, t, q)); });
  qs.forEach(q => { const id = JC.qid(u.id, q.id); W.KidsMistakes.record('chinese', id, true); zh = JC.bumpOk(zh, id); });
  st.setItem('kids_jh_zh', JSON.stringify(zh));
  const others = Object.keys(st._m).filter(k => k !== PT.KEY), blob = others.map(k => st._m[k]).join('\n'), frags = [];
  const clean = S.replace(/\n/g, ''); for (let i = 0; i + 8 <= clean.length; i++) if (blob.indexOf(clean.substr(i, 8)) >= 0) frags.push(clean.substr(i, 8));
  ok(others.includes('kids_mistakes') && others.includes('kids_jh_zh'), '錯題、進度都寫進去了（' + others.join(',') + '）');
  ok(!frags.length, '除了 kids_jh_zh_text，其他 key（錯題 kids_mistakes、進度 kids_jh_zh）找不到哨兵任何 8 字片段：' + frags.slice(0, 3));
  const mk = JSON.parse(st._m.kids_mistakes).chinese, e = mk[JC.qid(u.id, 'p1')];
  ok(e && e.p.s === '〈無心的錯誤〉對照課文第 1 題' && !('ans' in e.p), '錯題本裡的對照課文題只有固定字樣');
}

// ---------- 頁面：版權固定文字、平台呼叫（靜態；瀏覽器實測見 test/jh-browser.js） ----------
{
  ok(JC.TXT.copy === '著作權屬原作者與出版社，本站不提供全文。', '版權固定文字（§3-3）逐字');
  ok(JC.TXT.paste === '請從孩子的課本自己輸入或貼上。只存在這台裝置：不會上傳、不會同步到別台、不會公開；換 iPad 或清除瀏覽器資料就要重貼。', '貼上視窗固定文字逐字');
  ok(JC.TXT.gen === '以下題目由這台裝置上家長貼上的課文產生，著作權屬原作者與出版社。', '對照課文練習固定文字逐字');
  ok(JC.TXT.pd('朱自清', '1948 年卒') === '本文作者 朱自清（1948 年卒）著作財產權已屆滿，屬公共領域；注釋與白話翻譯為本站自寫。' && JC.pdWhen(L7) === '先秦', '公版註明文字；古籍寫朝代');
  const js = read('chinese/jh/jh.js'), html = read('chinese/jh/jh.html');
  ok(js.includes('JC.TXT.copy') && js.includes('JC.TXT.paste') && js.includes('JC.TXT.gen') && js.includes('JC.TXT.pd('), '頁面用 JC.TXT 的固定文字（不另寫一份）');
  ok(js.includes("KidsDaily.rec('chinese', !!ok, 'jc', prev, JC.track(it.u.id), { id: 'jc:' + it.u.id, name: ") && js.includes("KidsCoins.answer(!!ok, 'chinese')") && js.includes("KidsMistakes.record('chinese', id, !!ok"), '每題：學習幣 tick、KidsDaily.rec(…, \'jc\', 之前答對次數, 年級)、KidsMistakes.record');
  ok(js.includes("'chinese:jc'") && js.includes("'chinese:jc-test'") && js.includes("'chinese:mistakes'"), '一輪送 chinese:jc、測驗／段考模擬 chinese:jc-test、錯題 chinese:mistakes');
  const KC = require(path.join(root, 'kids-coins.js'))._core, ev = it => ({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 });
  ok(KC.validEvent(ev('chinese:jc')) && KC.validEvent(ev('chinese:jc-test')) && !KC.validEvent(ev('chinese:jcx')), '前端學習幣白名單收 chinese:jc／chinese:jc-test（GAS 另一包）');
  ok(/data-paste-ok/.test(js) && /pinThen\(pasteBox\)/.test(js) && /pinThen\(delBox\)/.test(js), '貼上框在 data-paste-ok 裡（nocopy 才放行）；貼上、修改、刪除都先過家長密碼');
  ok(/<script src="\.\.\/\.\.\/nocopy\.js"><\/script>[\s\S]*<\/head>/.test(html) && html.indexOf('parent-pin.js') > 0 && html.indexOf('jh-core.js') < html.indexOf('paste.js') && html.indexOf('paste.js') < html.indexOf('jh.js"'), 'jh.html：head 載 nocopy、載 parent-pin、順序 jh-core → paste → jh');
  ok(!/localStorage\.(getItem|setItem)\(\s*['"]/.test(js + read('chinese/jh/paste.js')), '國文頁面不用字面 key 呼叫 localStorage（KEYS.md 由 JC-P 加列）');
}
// 冊排序與字樣（§5-3）
{
  const B = CAT.books, keys = o => o.books.map(x => x.b.key + (x.open ? '*' : '')).join();
  ok(keys(JC.orderBooks(B, 'J1', '')) === 'hl7a*,hl7b*,kh8a,kh8b' && !JC.orderBooks(B, 'J1', '').note, '不指定＋國一：翰林七上七下在前展開');
  ok(keys(JC.orderBooks(B, 'J2', '')) === 'kh8a*,kh8b*,hl7a,hl7b', '不指定＋國二：康軒八上八下在前');
  ok(keys(JC.orderBooks(B, 'J1', 'h')) === 'hl7a*,hl7b*,kh8a,kh8b', '指定翰林＋國一');
  const k1 = JC.orderBooks(B, 'J1', 'k'); ok(keys(k1) === 'hl7a*,hl7b*,kh8a,kh8b' && k1.note === '康軒版國一國文還沒做，先給你翰林版。', '指定康軒但國一沒有康軒冊 → 列翰林＋字樣');
  ok(JC.orderBooks(B, 'J1', 'n').note.indexOf('南一版國文還沒做') === 0, '指定南一 → 頂端字樣');
  ok(B.every(b => JC.bookLabel(b) === '📙 國文 ' + b.name + '（' + JC.PUB[b.pub] + '）'), '冊名一律標版本名');
}

// 國二行內注釋（12-04g）：JC.marks 比對規則
{
  const W = (t, i) => JC.marks(t, i).map(m => t.body[i].slice(m.s, m.e) + '@' + m.s).join();
  const t = { body: ['學而時習之，不亦說乎？學而時習之。', '時習之，學而。'], notes: [{ p: 1, w: '學而時習', d: 'a' }, { p: 1, w: '說', d: 'b' }, { p: 2, w: '學', d: 'c' }],
    vocab: [{ w: '時習', d: 'v1' }, { w: '說', d: 'v2' }, { w: '學而', d: 'v3' }] };
  ok(W(t, 0) === '學而時習@0,說@8,學而@11,時習@13', '長詞優先、不重疊不巢狀；短詞取第一個沒被蓋到的位置；同段同詞只標一次（注釋優先）：' + W(t, 0));
  ok(JC.marks(t, 0).filter(m => m.n.w === '說')[0].n.d === 'b', '注釋跟 vocab 同詞：用段落注釋');
  ok(W(t, 1) === '時習@0,學而@4', '段落注釋只標在自己那段（p:1 的「學而時習」不跑到第 2 段）；vocab 每段都標；長的 vocab「學而」蓋掉第 2 段注釋「學」：' + W(t, 1));
  ok(JC.marks({ body: ['無懷氏之民歟？葛天氏之民歟？'], notes: [{ p: 1, w: '無懷氏、葛天氏', d: 'x' }] }, 0).map(m => m.s).join() === '0,7', '並列注釋「甲、乙」整串找不到 → 各標各的');
  ok(JC.marks({ body: ['a<b>c'], vocab: [{ w: '<b>', d: '<i>' }, { w: '', d: '空' }] }, 0).map(m => m.s + '-' + m.e).join() === '1-4' && JC.marks({}, 0).length === 0, '回傳原文位置（HTML 由頁面逐段 esc）、空詞跳過、沒資料回空');
  // 12-04j：因為不巢狀而沒標的（整個被較長標註包住），併進包住它那張卡 n.sub（照文中位置）；n 換新物件、原資料不動
  const t3 = { body: ['簞食瓢飲，人不堪其憂。'], notes: [{ p: 1, w: '簞食瓢飲', d: 'L' }, { p: 1, w: '簞', d: 's1' }], vocab: [{ w: '瓢', zy: 'ㄆㄧㄠˊ', d: 's2' }, { w: '憂', d: 'v' }] };
  const M3 = JC.marks(t3, 0);
  ok(M3.map(m => t3.body[0].slice(m.s, m.e)).join() === '簞食瓢飲,憂' && M3[0].n.w === '簞食瓢飲' && M3[0].n.d === 'L' && M3[0].n.sub.map(x => x.w + x.d).join() === '簞s1,瓢s2' && M3[0].n.sub[1].zy === 'ㄆㄧㄠˊ' && !t3.notes[0].sub && !M3[1].n.sub && M3[1].n === t3.vocab[1],
    '被包住的注釋、vocab 併進長詞卡（照位置；注音帶著）；沒包住東西的卡照舊用原物件');
  const t4 = { body: ['學而時習之，學而。'], notes: [{ p: 1, w: '學而時習', d: 'a' }], vocab: [{ w: '學而', d: 'b' }, { w: '習', d: 'c' }] };
  ok(W(t4, 0) === '學而時習@0,學而@6' && JC.marks(t4, 0)[0].n.sub.map(x => x.w).join() === '習' && !JC.marks(t4, 0)[1].n.sub, '段裡還有沒被蓋到的位置 → 照舊另標、不進卡；只有完全沒標的才併');
  ok(!JC.marks(t, 0).some(m => m.n.sub) && W(t, 1) === '時習@0,學而@4' && JC.marks(t, 1)[1].n.sub.map(x => x.d).join() === 'c', '原本的例子位置不變；第 2 段被「學而」蓋掉的注釋「學」進「學而」的卡');
  // 全部國二課：段裡出現的注釋／vocab，不是自己有標，就是在包住它那張卡裡（一個都不漏）；〈五柳先生傳〉簞進「簞瓢屢空」
  const J2T = [...new Set(US.filter(u => JC.track(u.id) === 'J2').map(u => u.tid))].map(tid => { try { require(path.join(root, 'chinese', 'jh', 'data', 't', tid + '.js')); } catch (e) { } return JC.T[tid]; }).filter(x => x && x.body);
  let lost = [], nsub = 0;
  J2T.forEach(tx => tx.body.forEach((p, i) => {
    const M = JC.marks(tx, i); M.forEach(m => nsub += (m.n.sub || []).length);
    (tx.notes || []).filter(n => n.p === i + 1).concat(tx.vocab || []).forEach(n => {
      if (!n.w || n.w.indexOf('、') >= 0 || p.indexOf(n.w) < 0) return;
      if (!M.some(m => m.n.w === n.w || (m.n.sub || []).some(x => x.w === n.w))) lost.push(tx.id + '#' + (i + 1) + ':' + n.w);
    });
  }));
  const wl = JC.T.wuliu, wm = wl && [].concat(...wl.body.map((p, i) => JC.marks(wl, i))).filter(m => m.n.w === '簞瓢屢空')[0];
  ok(J2T.length >= 5 && !lost.length && nsub >= 7 && wm && wm.n.sub.some(x => x.w === '簞'), '國二 ' + J2T.length + ' 課：注釋／vocab 一個都不漏（併進卡 ' + nsub + ' 條）' + lost.join());
  // 頁面：國二才用行內標註，國一照舊有「看注釋」；年級照單元 id（JC.track），共用課〈五柳先生傳〉兩邊各自判斷
  const js = read('chinese/jh/jh.js');
  ok(/INL = JC\.track\(u\.id\) === 'J2'/.test(js) && /data-j="notes"/.test(js) && /JC\.marks\(t, i\)/.test(js), 'jh.js：國二（JC.track＝J2）行內標註、國一保留看注釋按鈕');
  ok(JC.track('kh-g8a-u4') === 'J2' && JC.track('hl-g7b-u7') === 'J1' && JC.unit(CAT, 'kh-g8a-u4').tid === JC.unit(CAT, 'hl-g7b-u7').tid, '共用課 wuliu：八上算國二、七下算國一');
}

console.log(`jh-chinese: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
