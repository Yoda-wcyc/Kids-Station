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
console.log('ops-daily: ' + pass + ' passed, ' + fail + ' failed');
process.exitCode = fail ? 1 : 0;
