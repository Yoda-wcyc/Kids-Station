// node test/ops-daily.test.js — 🧮 每日四則運算 5 題（12-06d）：五年級主年級每日清單的數學列（kids-daily.js OPS_FROM）＋題目（math/grade/g5a8.js daily()，math/grade.html?daily=ops）
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const MG = require(path.join(root, 'math', 'grade.js')); require(path.join(root, 'math', 'grade', 'g5a8.js'));
const V = require(path.join(root, 'test', 'mg-verify', 'g5a8.js')), H = MG.H;
const SM = require(path.join(root, 'syncmerge.js')), KDm = require(path.join(root, 'kids-daily.js')), KD = KDm._core;
const KM = require(path.join(root, 'kids-mistakes.js'))._core, KG = require(path.join(root, 'grades.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL', m); } };
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const TYPES = 'samep,nobrk,quick,menu,check';
const dayOf = n => new Date(Date.UTC(2026, 11, 8) + n * 864e5).toISOString().slice(2, 10).replace(/-/g, '');

// ---------- 題目：每天 5 題、5 種題型各 1 題、同一天固定、答案通過 g5a8 的驗算 ----------
const U = MG.UNITS.g5a8, sets = new Set();
ok(typeof U.daily === 'function', 'g5a8 has daily()');
for (let n = 0; n < 120; n++) {
  const d = dayOf(n), a = U.daily(d), b = U.daily(d);
  ok(a.length === 5 && a.map(q => q.k).join() === TYPES, d + ': 5 questions, one per type, in order: ' + a.map(q => q.k));
  ok(a.map(q => q.id).join() === b.map(q => q.id).join(), d + ': same day → same 5 questions');
  a.forEach(q => {
    const want = V[q.k](q.v, q);
    ok(q.t === 'mc' ? q.ov[q.a] === want && q.ov.filter(x => x === want).length === 1 : H.eq(q.a, want), q.id + ': answer passes test/mg-verify/g5a8.js (' + (q.t === 'mc' ? q.opts[q.a] : H.fmt(q.a)) + ')');
    ok(MG.byId(q.id) === q && /^g5a8-[a-z]+\d$/.test(q.id), q.id + ': found again by id (錯題重做)');
  });
  ok(a[3].setupOpts && a[3].setupOpts.length === 3 && /價目表/.test(a[3].svg), d + ': 第 4 題價目表、先選列式（3 選 1）');
  sets.add(a.map(q => q.id).join());
}
ok(sets.size >= 100, '120 days → at least 100 different sets: ' + sets.size);

// ---------- 12-10 第 3 型簡便算法加分配律：quick6～8＝a×c±b×c、三項同乘數、好算的數；quick0～5 一字不變（錯題 id 不變） ----------
{
  const qk = MG.bank('g5a8').filter(q => q.k === 'quick'), D = qk.slice(6), e = q => q.v.e, tip = '先找一樣的乘數，把它抽出來', tip8 = '把數拆成好算的數，例如 99＝100－1，兩個都要乘';
  ok(qk.length === 9 && qk.map(q => q.id).join() === [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => 'g5a8-quick' + i).join(), 'quick: 9 questions quick0～quick8');
  ok(JSON.stringify(qk.slice(0, 6).map(e)) === JSON.stringify(['393＋182＋318', '1116－197－303', '21000÷125÷8', '295＋141＋59', '595－133－367', '33000÷4÷250']), 'quick0～5 unchanged (加法湊整、連減、連除): ' + qk.slice(0, 6).map(e));
  const two = /^(\d+)×(\d+)[＋－](\d+)×(\d+)$/.exec(e(D[0])), three = e(D[1]).split(/[＋－]/), near = /^(\d+)×(\d+)$/.exec(e(D[2]));
  ok(two && new Set([two[1], two[2]].filter(x => [two[3], two[4]].includes(x))).size === 1, 'quick6: a×c±b×c (one common factor): ' + e(D[0]));
  ok(three.length === 3 && three.map(t => t.split('×')).reduce((s, p) => s.filter(x => p.includes(x)), three[0].split('×')).length === 1, 'quick7: three terms with the same factor: ' + e(D[1]));
  ok(near && [near[1], near[2]].some(x => /^(99|101|198|202|998|999|1001|1002|1998|2002)$/.test(x)), 'quick8: 好算的數 (like 105×1998): ' + e(D[2]));
  D.forEach((q, j) => {
    ok(H.eq(q.a, V.quick(q.v, q)) && q.t === 'num' && q.d === 1, q.id + ': answer passes test/mg-verify/g5a8.js ' + e(q) + '＝' + H.fmt(q.a));
    const tp = j === 2 ? tip8 : tip;   // 12-10f：quick8（好算的數）沒有共同乘數 → 提示改成「拆成好算的數」，quick6、7 照舊
    ok((q.err || []).length >= 1 && q.err.every(x => x[1].startsWith(tp) && !H.eq(x[0], q.a)) && (j < 2 || q.err.every(x => !/一樣的乘數/.test(x[1]))), q.id + ': every wrong-answer hint starts with 「' + tp + '」');
    ok(/抽出來/.test(q.why) || /很接近/.test(q.why), q.id + ': explanation shows the factoring: ' + MG.plain(q.why));
    const w = MG.check(q, String(H.R(q.err[0][0])[0]));
    ok(!w.ok && w.msg === q.err[0][1], q.id + ': the common wrong answer ' + H.fmt(q.err[0][0]) + ' is graded wrong and shows the hint: ' + w.msg);
  });
  // 105×1998＝105×(2000－2) 的寫法：照題目順序
  ok(/＝\(?\d+[＋－]\d+\)?×|×\(\d+[＋－]\d+\)/.test(MG.plain(D[2].why)), 'quick8 why writes the number as (整數±差): ' + MG.plain(D[2].why));
  // 每天 5 題照舊一型一題；分配律輪得到（120 天裡 quick6～8 至少出現 20 天）
  let nd = 0; for (let n = 0; n < 120; n++) if (/quick[678]$/.test(U.daily(dayOf(n))[2].id)) nd++;
  ok(nd >= 20 && nd <= 70, 'daily: 分配律 appears as the 3rd question on ' + nd + ' of 120 days');
}

// ---------- 錯題：照現有 grade 格式（mg:<題目id>），單元 g5a8、五六年級島 ----------
{
  const q = U.daily(dayOf(0))[1], e = MG.mkEntry(q);
  ok(e.id === 'mg:' + q.id && e.p.type === 'grade' && e.p.qid === q.id && /五上 單元八/.test(e.p.b), 'mistake entry: ' + JSON.stringify(e.p).slice(0, 120));
  ok(MG.fromMistake(e.p) === q && KM.unitOf('math', e.id, e.p) === 'g5a8', 'mistake replays the same question, grouped under 五上 單元八');
  ok(KG.trackOf('math', q.id) === 'G5' && KG.trackOf('math', e.id) === 'G5', 'island: G5 (五六年級島)');
  const book = {}; ok(KM.mark(book, e.id, false, e.p, Date.now()) === 'added' && book[e.id].p.qid === q.id, 'wrong answer → added to the math mistake book');
}

// ---------- 每日清單：OPS_FROM 起五年級數學列＝🧮 四則運算 5 題（f），國一、國二不動 ----------
{
  const F = KD.OPS_FROM, prev = KD.shift(F, -1), G = KD.GOAL_DEF.slice();
  ok(F === '261208' && KD.OPS_N === 5, 'OPS_FROM 261208, 5 questions');
  const D = { m: [12, 3], f: [3, 1], u: [6, 0] };
  const row = (day, main, goal) => KD.checkDay(D, 0, goal || G, null, day, main).rows.find(r => r.key === 'm');
  const g5 = row(F, 'G5'), g5n = row(F), old = row(prev, 'G5');
  ok(g5 && g5.name === '🧮 四則運算' && g5.n === 3 && g5.goal === 5 && g5.left === 2 && !g5.done && /ops-daily/.test(g5.href) && !(g5.subs || []).length, 'G5 from OPS_FROM: 四則運算 3/5 (counts f only) ' + JSON.stringify(g5));
  ok(g5n && g5n.name === g5.name && g5n.goal === 5, 'no main given (舊呼叫、沒設年級) → same as G5');
  ok(row(F, 'G5').done === false && KD.checkDay({ f: [7, 2] }, 0, G, null, F, 'G5').rows.find(r => r.key === 'm').n === 5, 'more than 5 → shows 5/5');
  ok(old && old.name === '數學' && old.goal === 20 && old.subs.map(s => s.name).join() === '乘法,異分母加減', 'before OPS_FROM: 乘法 10＋異分母 10 as before');
  ok(!row(F, 'G5', G.map((x, i) => (i === 1 ? 0 : x))), 'parent math goal 0 → not listed');
  const j1 = row(F, 'J1'), j2 = row(F, 'J2');
  ok(j1 && j1.name === '國一數學' && j1.n === 12 && j1.goal === G[1], 'J1 unchanged: 國一數學 counts m');
  ok(!j2, 'J2 unchanged: no math row');
  ok(/🧮 四則運算 3\/5/.test(KD.checkText(KD.checkDay(D, 0, G, null, F, 'G5'))), 'parent line: 🧮 四則運算 3/5');
}

// ---------- 記法：rec(…'ops'…) 記 m＋f；OPS_FROM 起異分母加減頁不再記 f（不新增同步代碼） ----------
{
  const run = (now, calls) => {
    const store = {}, W = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
    class FD extends Date { constructor(...a) { if (a.length) super(...a); else super(now); } static now() { return now; } }
    W.window = W; W.document = { addEventListener() {} }; W.Date = FD; W.KESyncMerge = SM; W.KidsAuth = { configured: () => true, isLoggedIn: () => true }; W.console = console; W.JSON = JSON; W.Math = Math;
    vm.createContext(W); vm.runInContext(read('kids-daily.js'), W);
    calls.forEach(c => W.KidsDaily.rec.apply(null, c));
    return SM.ddSum(JSON.parse(store.kids_daily || '{}'))[SM.ddDay(now)] || {};
  };
  const t = Date.UTC(2026, 11, 8, 4), t0 = Date.UTC(2026, 11, 7, 4);
  const a = run(t, [['math', true, 'ops', 0], ['math', false, 'ops', 0], ['math', true, 'fracadd'], ['math', true, 'ops', 2]]);
  ok(a.m[0] === 3 && a.m[1] === 2 && a.f[0] === 2 && a.r[0] === 1, 'from OPS_FROM: ops → m＋f (m＝[題數, 答對]; prev 0 always counted, prev 2 → r), fracadd → m only: ' + JSON.stringify(a));
  const b = run(t0, [['math', true, 'fracadd'], ['math', true, 'fracadd']]);
  ok(b.m[0] === 2 && b.f[0] === 2, 'before OPS_FROM: fracadd still records f: ' + JSON.stringify(b));
  ok(Object.keys(a).every(k => 'mfr'.includes(k)), 'no new dd code: ' + Object.keys(a));
}

// ---------- 頁面接線 ----------
{
  const gh = read('math/grade.html'), sj = read('subjects.js');
  ok(gh.includes("Q_.get('daily') === 'ops' && M.UNITS.g5a8 && M.UNITS.g5a8.daily") && gh.includes("KidsDaily.rec('math', ok, 'ops', 0,") && gh.includes('<script src="grade/g5a8.js'), 'grade.html ?daily=ops: g5a8.daily, rec kind ops');
  ok(sj.includes("{ id: 'ops-daily', title: '每日四則運算 5 題', icon: '🧮', src: 'math/grade.html?daily=ops', hidden: true }"), 'subjects.js hidden card ops-daily (每日清單的入口)');
}
// ---------- 12-07c 家長每日目標表單：五年級 OPS_FROM 起「乘法／異分母」兩格換成 🧮 四則運算 5 題；dg 一個字都不變 ----------
{
  const D7 = '261207', D8 = KD.OPS_FROM, val = (h, id) => (new RegExp('id="' + id + '"[^>]*value="([^"]*)"').exec(h) || [])[1];
  const fields = h => ['dgE', 'dgM', 'dgR', 'dgJ', 'dgP', 'dgU', 'dgF', 'dgH', 'dgG', 'dgW', 'dgB', 'dgK'].map(id => val(h, id)).concat((/id="dgL">[\s\S]*?value="(\d+)" selected/.exec(h) || [])[1]);
  // 舊值：12/01 預設、家長改過（數學 30＝乘法 0＋異分母 25）、11/09 的 10 欄舊格式、帶聽力 30 的 14 欄
  [{}, { 261205: '30,30,2,0,5,5,0,25,1,1,20,1,1' }, { 261110: '100,30,2,0,30,10,20,10,1,1' }, { 261206: '30,20,2,1,5,5,10,10,1,1,20,1,1,30' }].forEach((dg, i) => {
    const g = KD.goalOn(dg, D8, 'G5'), h8 = KD.goalForm(g, true, 'G5', D8), h7 = KD.goalForm(KD.goalOn(dg, D7, 'G5'), true, 'G5', D7);
    ok(h8.includes('id="dgOps"') && h8.includes('🧮 四則運算 每天 5 題') && h8.includes('、🧮 四則運算 5 題') && !h8.includes('其中乘法') && !h8.includes('其中異分母') && !h8.includes('（乘法 ') && !h8.includes('數學有設「其中」')
      && ['dgM', 'dgU', 'dgF'].every(id => new RegExp('<input id="' + id + '" type="hidden"').test(h8)), i + ': 12/08 起五年級表單：四則運算 5 題，乘法、異分母、數學總數隱藏');
    ok(h7.includes('其中乘法') && h7.includes('其中異分母加減') && !h7.includes('dgOps') && KD.goalForm(g, true, 'G5') === KD.goalForm(g, true, 'G5', '261201'), i + ': 12/07 以前、不給 day 的舊呼叫：表單照舊');
    // 存檔：表單送回的 13 個值 → validGoal → setGoal，跟改版前的表單（不給 day）一字不差（隱藏的數學、乘法、異分母照原樣）
    const back = KD.validGoal(fields(h8), 'G5'), d1 = KD.setGoal(dg, D8, back), d0 = KD.setGoal(dg, D8, KD.validGoal(fields(KD.goalForm(g, true, 'G5')), 'G5'));
    ok(back && d1[D8] === d0[D8] && SM.bytes(SM.normDg(d1)) <= SM.DG_MAX_BYTES && Object.keys(SM.normDg(d1)).length === Object.keys(d1).length, i + ': 存檔值不變、不加欄位、在 DG 上限內: ' + d1[D8]);
    // 舊版裝置照舊解讀（12-08 以前的日子：乘法、異分母子目標還在）
    const c7 = KD.checkDay({ u: [3, 3], f: [2, 2], m: [5, 5] }, 0, KD.goalOn(d1, D7, 'G5'), null, D7, 'G5'), m7 = c7.rows.find(r => r.k === 'math');
    ok(!m7 || m7.goal === g[1], i + ': 存回去之後 12/07 的數學列目標照舊 ' + (m7 && m7.goal));
    const c8 = KD.checkDay({ f: [5, 4] }, 0, KD.goalOn(d1, D8, 'G5'), null, D8, 'G5').rows.find(r => r.k === 'math');
    ok(c8 && c8.name === '🧮 四則運算' && c8.goal === 5 && c8.done, i + ': 12/08 清單：四則運算 5/5');
  });
  // 國一、國二：照舊（不看 day）
  const GJ = KD.goalOn({}, D8, 'J1');
  ok(KD.goalForm(GJ, true, 'J1', D8) === KD.goalForm(GJ, true, 'J1') && KD.goalForm(GJ, true, 'J2', D8) === KD.goalForm(GJ, true, 'J2') && !KD.goalForm(GJ, true, 'J1', D8).includes('dgOps'), '國一、國二表單 12/08 起不變');
  ok(KD.cardHtml({ rows: [] }, D8, false, KD.goalOn({}, D8, 'G5'), 'G5').includes('id="dgOps"') && !KD.cardHtml({ rows: [] }, D7, false, KD.goalOn({}, D7, 'G5'), 'G5').includes('id="dgOps"'), 'cardHtml 把今天傳給表單');
}
console.log('ops-daily: ' + pass + ' passed, ' + fail + ' failed');
process.exitCode = fail ? 1 : 0;
