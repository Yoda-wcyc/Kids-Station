// completion.test.js — 單元完成判定（completion.js）＋同步 v6 的 done 欄位（syncmerge.js）單元測試（v6＝2026-10-21 done 多 mp、mx）
// 用法：node test/completion.test.js（smoke.js 也會跑這支）
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL completion:', m); } };
const SM = require(path.join(root, 'syncmerge.js'));
const KC = require(path.join(root, 'completion.js'));
const KE = require(path.join(root, 'engine.js'));
const ctxD = { window: {} }; vm.createContext(ctxD);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'phrases', 'roots', 'grammar', 'patterns', 'textbook'].forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctxD, { filename: n + '.js' }));
const W = ctxD.window;
const DATA = { textbook: W.DATA_TEXTBOOK, words: W.DATA_WORDS, phrases: W.DATA_PHRASES, roots: W.DATA_ROOTS, grammar: W.DATA_GRAMMAR, patterns: W.DATA_PATTERNS, KE };
const C = SM.canon, same = (a, b) => C(a) === C(b);
const ev = (key, ctx) => KC.evaluate(key, DATA, ctx || {});
const T0 = Date.parse('2026-10-20T01:00:00Z');

// ---------- 英文課本單元 ----------
{
  const U = 'hanlin-5-u2', items = KC.tbItems(DATA, U, KE);
  ok(items.length === 15 + 1 + 2 && items.every(x => x.id && x.qp && x.label), 'tbItems: U2 = 15 words + 1 phrase + 2 patterns (grammar not counted): ' + items.length);
  const learnAll = (xs, at) => Object.fromEntries(xs.map(x => [x.id, { at: at || '2026-10-20T01:00:00Z', score: '3/3' }]));
  const done = (best, last) => ({ tb: { [U]: { best, last: last == null ? best : last, at: T0 } } });
  let r = ev('tb:' + U, {});
  ok(r.status === 'todo' && r.pct === 0 && r.checklist.length === 4 && r.checklist.every(c => !c.ok), 'tb: empty → todo 0%, 4 checks (單字／片語／句型／考試)');
  r = ev('tb:' + U, { learned: learnAll(items), done: done(80) });
  ok(r.status === 'done' && r.pct === 100 && r.checklist.every(c => c.ok), 'tb: all learned + exam 80 (exactly) → done');
  r = ev('tb:' + U, { learned: learnAll(items), done: done(79) });
  ok(r.status === 'doing' && r.pct === 75 && !r.checklist[3].ok && /最高 79 分/.test(r.checklist[3].detail), 'tb: exam 79 → doing 75%, says best 79: ' + r.pct + ' ' + r.checklist[3].detail);
  r = ev('tb:' + U, { learned: learnAll(items) });
  ok(r.status === 'doing' && /還沒有考試紀錄/.test(r.checklist[3].detail), 'tb: all learned, no exam record → doing, says 還沒有考試紀錄');
  r = ev('tb:' + U, { done: done(85) });
  ok(r.status === 'doing' && r.checklist[3].ok && /還沒 ⭐ 學會/.test(r.checklist[0].detail), 'tb: exam 85 but nothing learned → doing, lists missing words');
  const words = items.filter(x => x.kind === 'word');
  r = ev('tb:' + U, { learned: learnAll(words.slice(0, 5)) });
  ok(r.status === 'doing' && /（5\/15）/.test(r.checklist[0].label) && !r.checklist[0].ok && r.pct === Math.round((5 / 15) / 4 * 100), 'tb: 5/15 words → doing, partial pct ' + r.pct);
  // 取消學會（墓碑 removedAt，沒有 at）不算學會
  r = ev('tb:' + U, { learned: Object.assign(learnAll(items), { [words[0].id]: { removedAt: '2026-10-20T02:00:00Z' } }), done: done(90) });
  ok(r.status === 'doing' && !r.checklist[0].ok, 'tb: unlearned (tombstone) item does not count');
  // 只有作答紀錄（練過、還沒學會、沒考）→ doing（有進度）
  r = ev('tb:' + U, { log: [{ t: T0, id: 'tb:' + U + ':ans:1', ok: 0 }] });
  ok(r.status === 'doing' && r.pct === 0, 'tb: only practised (log) → doing');
  r = ev('tb:' + U, { agg: { ['w:' + KE.wordKey(W.DATA_WORDS.find(w => (w.tb || []).includes(U))) + ':listen']: { n: 1, k: 1, fc: T0 } } });
  ok(r.status === 'doing', 'tb: compacted answers (agg) also count as progress');
  ok(ev('tb:hanlin-6-u1', { log: [{ t: T0, id: 'tb:' + U + ':x', ok: 1 }] }).status === 'todo', 'tb: another unit\'s special questions do not touch this unit');
  // record：最高分取大、最近一次照時間
  let s = KC.record({}, 'tb', U, 70, 1000); s = KC.record(s, 'tb', U, 90, 2000); s = KC.record(s, 'tb', U, 60, 3000);
  ok(same(s.tb[U], { best: 90, last: 60, at: 3000 }), 'record tb: best 90, last 60: ' + C(s.tb[U]));
  ok(KC.record({}, 'tb', U, 84.6, 1).tb[U].best === 85, 'record tb: rounds score');
}

// ---------- 社會／自然 ----------
{
  const K = 'social:u1', pr = lv => ({ [K]: { unlocked: Math.min(5, lv.length + 1), best: Object.fromEntries(lv.map(l => [l, 100])), passedAt: Object.fromEntries(lv.map(l => [l, T0])), lastPassAt: T0, reviewStep: 0 } });
  let r = ev('mm:social:u1', {});
  ok(r.status === 'todo' && r.checklist.length === 3, 'mm: empty → todo, 3 checks');
  r = ev('mm:social:u1', { mm: pr([1, 2, 3, 4]), done: { mm: { [K]: { czFirst: 80, qz: 80 } } } });
  ok(r.status === 'done' && r.pct === 100, 'mm: 4 levels + 考考自己第一次答對 80 + 練習題 80 (exactly) → done');
  r = ev('mm:social:u1', { mm: pr([1, 2, 3, 4]), done: { mm: { [K]: { czFirst: 79, qz: 100 } } } });
  ok(r.status === 'doing' && !r.checklist[1].ok && /79%/.test(r.checklist[1].detail) && r.pct === 67, 'mm: 考考自己第一次答對 79 → doing 67%: ' + r.pct);
  // 考考自己只採用 czFirst（第一次作答就答對）：舊紀錄只有 cz（含「再答一次」才答對的格子）→ 未達成，說要再做一輪
  r = ev('mm:social:u1', { mm: pr([1, 2, 3, 4]), done: { mm: { [K]: { cz: 100, qz: 100 } } } });
  ok(r.status === 'doing' && !r.checklist[1].ok && /再答一次/.test(r.checklist[1].detail) && /第一次/.test(r.checklist[1].label), 'mm: old record (cz 100, no czFirst) → not achieved: ' + r.checklist[1].detail);
  ok(ev('mm:social:u1', { done: { mm: { [K]: { cz: 50 } } } }).status === 'doing', 'mm: old cz record still counts as progress (doing, not todo)');
  r = ev('mm:social:u1', { mm: pr([1, 2, 3, 4]), done: { mm: { [K]: { cz: 60, czFirst: 85, qz: 90 } } } });
  ok(r.status === 'done' && /85%/.test(r.checklist[1].detail), 'mm: czFirst decides, old cz ignored');
  // 一輪 10 格：7 格第一次就答對、2 格「再答一次」才答對、1 格看答案 → 結果畫面 9/10＝90%，但存的第一次答對率 70% → 未達成
  {
    const cells = [...Array(7).fill({ st: 'ok', first: true }), { st: 'ok', first: false, retry: true }, { st: 'ok', first: false, retry: true }, { st: 'shown' }];
    const firstPct = Math.round(cells.filter(c => c.st === 'ok' && c.first && !c.retry).length / cells.length * 100), shownPct = Math.round(cells.filter(c => c.st === 'ok').length / cells.length * 100);
    const sv = KC.record({}, 'czFirst', K, firstPct, 1);
    r = ev('mm:social:u1', { mm: pr([1, 2, 3, 4]), done: Object.assign(sv, { mm: { [K]: Object.assign({}, sv.mm[K], { qz: 100 }) } }) });
    ok(shownPct === 90 && firstPct === 70 && r.status === 'doing' && /70%/.test(r.checklist[1].detail), 'mm: retried cells not counted (shown 90%, saved first 70% → not achieved)');
    // 再一輪 8/10 第一次就答對（另 2 格重答才對）→ 80% → 達成
    const sv2 = KC.record(sv, 'czFirst', K, Math.round(8 / 10 * 100), 2);
    ok(sv2.mm[K].czFirst === 80 && ev('mm:social:u1', { mm: pr([1, 2, 3, 4]), done: { mm: { [K]: { czFirst: sv2.mm[K].czFirst, qz: 80 } } } }).status === 'done', 'mm: next round 8/10 first-try → 80 → done');
  }
  r = ev('mm:social:u1', { mm: pr([1, 2]), done: { mm: { [K]: { qz: 90 } } } });
  ok(r.status === 'doing' && /還差第 3、4 關/.test(r.checklist[0].detail) && /還沒有紀錄/.test(r.checklist[1].detail) && r.checklist[2].ok, 'mm: partial levels, cz no record, qz ok');
  ok(ev('mm:social:u1', { mmBlanks: { [K]: { sess: 1, w: {}, a: {} } } }).status === 'doing', 'mm: only cloze blanks practised → doing');
  ok(ev('mm:social:u2', { mm: pr([1, 2, 3, 4]) }).status === 'todo', 'mm: other unit untouched → todo');
  ok(ev('mm:science:n1', { mm: { 'science:n1': { unlocked: 1, best: { 1: 50 }, passedAt: {} } } }).status === 'doing', 'mm: failed level 1 (best 50) counts as progress');
  let s = KC.record({}, 'czFirst', K, 70, 1); s = KC.record(s, 'czFirst', K, 60, 2); s = KC.record(s, 'qz', K, 0, 3);
  ok(same(s.mm[K], { czFirst: 70, qz: 0 }), 'record czFirst/qz: best kept, 0% kept as progress: ' + C(s.mm[K]));
  ok(same(KC.record({ mm: { [K]: { cz: 95 } } }, 'czFirst', K, 40, 4).mm[K], { cz: 95, czFirst: 40 }), 'record czFirst: keeps old cz alongside (separate field)');
}

// ---------- 數學 ----------
{
  const bal = n => ({ bal: Object.fromEntries(Array.from({ length: n }, (_, i) => ['b' + (i + 1), T0 + i])) });
  ok(ev('math:balance', {}).status === 'todo', 'balance: empty → todo');
  let r = ev('math:balance', { done: bal(7) });
  ok(r.status === 'doing' && r.pct === 88 && /第 8 題 x\+\(10−4\)=15/.test(r.checklist[0].detail), 'balance: 7/8 → doing 88%, names the missing one: ' + r.checklist[0].detail);
  ok(ev('math:balance', { done: bal(8) }).status === 'done', 'balance: 8/8 → done');
  let s = KC.record({}, 'bal', 'b3', 0, 500); s = KC.record(s, 'bal', 'b3', 0, 900);
  ok(s.bal.b3 === 500, 'record bal: keeps first time');
  const sd = v => ({ sd: { l20: v[0], l100: v[1], l3d: v[2], tri: v[3] } });
  ok(ev('math:sd', {}).status === 'todo', 'sd: empty → todo');
  ok(ev('math:sd', { done: sd([80, 80, 80, 80]) }).status === 'done', 'sd: four levels at 80 → done');
  r = ev('math:sd', { done: sd([100, 79, 80, 80]) });
  ok(r.status === 'doing' && r.pct === 75 && !r.checklist[1].ok && /100 以內/.test(r.checklist[1].label), 'sd: 100 以內 79 → doing 75%');
  r = ev('math:sd', { done: { sd: { l20: 0 } } });
  ok(r.status === 'doing' && r.pct === 0, 'sd: one round at 0% → doing (has a record)');
  s = KC.record({}, 'sd', 'l20', 60, 1); s = KC.record(s, 'sd', 'l20', 40, 2); s = KC.record(s, 'sd', 'bogus', 100, 3);
  ok(same(s.sd, { l20: 60 }), 'record sd: best kept, unknown level dropped');
  ok(ev('math:gw', { done: { gw: { basic: 80, adv: 80 } } }).status === 'done', 'gw: basic 80 + adv 80 → done');
  r = ev('math:gw', { done: { gw: { basic: 100 } } });
  ok(r.status === 'doing' && r.pct === 50 && /還沒有紀錄/.test(r.checklist[1].detail), 'gw: only basic → doing 50%');
  // 倍數與公倍數（2026-10-21）：六種題型練習各一輪 ≥80% ＋ 考試 ≥80
  const mp = (o) => ({ mp: Object.assign({ circle: 80, both: 80, fill: 80, lcm: 80, word: 80, lit: 80, test: 80 }, o || {}) });
  ok(ev('math:mul', {}).status === 'todo' && ev('math:mul', {}).checklist.length === 7, 'mul: empty → todo, 7 checks (6 題型＋考試)');
  ok(ev('math:mul', { done: mp() }).status === 'done', 'mul: all 80 (exactly) + test 80 → done');
  r = ev('math:mul', { done: mp({ word: 79 }) });
  ok(r.status === 'doing' && r.pct === Math.round(6 / 7 * 100) && !r.checklist[4].ok && /應用題/.test(r.checklist[4].label) && /最佳一輪 79%/.test(r.checklist[4].detail), 'mul: 應用題 79 → doing, names it: ' + r.pct);
  r = ev('math:mul', { done: mp({ test: 79 }) });
  ok(r.status === 'doing' && !r.checklist[6].ok && /最高 79 分/.test(r.checklist[6].detail), 'mul: test 79 → not done: ' + r.checklist[6].detail);
  r = ev('math:mul', { done: { mp: { test: 95 } } });
  ok(r.status === 'doing' && r.checklist[6].ok && r.checklist.slice(0, 6).every(c => !c.ok && /還沒有紀錄/.test(c.detail)), 'mul: test only → doing, practice still missing');
  ok(KC.MP_G.map(x => x[0]).join() === require(path.join(root, 'math', 'multiples.js')).GROUPS.map(x => x[0]).join(), 'mul: 題型 list matches math/multiples.js GROUPS');
  s = KC.record({}, 'mp', 'word', 70, 1); s = KC.record(s, 'mp', 'word', 90, 2); s = KC.record(s, 'mp', 'word', 60, 3); s = KC.record(s, 'mp', 'test', 84, 4); s = KC.record(s, 'mp', 'zz', 100, 5);
  ok(same(s.mp, { test: 84, word: 90 }), 'record mp: best kept, unknown key dropped: ' + C(s.mp));
  // 練習卷第一回 p1、第二回 p2（2026-10-21）：任何一份考卷 ≥80 都算考試達成；各回最高分
  r = ev('math:mul', { done: mp({ test: 60, p1: 85 }) });
  ok(r.status === 'done' && r.checklist[6].ok && /最高 85 分/.test(r.checklist[6].detail) && /練習卷第一回 85 分/.test(r.checklist[6].detail) && /隨機考卷 60 分/.test(r.checklist[6].detail), 'mul: 隨機 60 + 第一回 85 → 考試達成: ' + r.checklist[6].detail);
  r = ev('math:mul', { done: { mp: { p2: 80 } } });
  ok(r.status === 'doing' && r.checklist[6].ok, 'mul: only 第二回 80 → 考試達成');
  r = ev('math:mul', { done: mp({ test: 70, p1: 79, p2: 50 }) });
  ok(r.status === 'doing' && !r.checklist[6].ok && /最高 79 分/.test(r.checklist[6].detail), 'mul: 三份都 <80 → 未達成: ' + r.checklist[6].detail);
  s = KC.record({}, 'mp', 'p1', 90, 1); s = KC.record(s, 'mp', 'p1', 70, 2); s = KC.record(s, 'mp', 'p2', 65, 3);
  ok(same(s.mp, { p1: 90, p2: 65 }) && same(SM.mergeDone({ mp: { p1: 90 } }, { mp: { p1: 95, p2: 40 } }).mp, { p1: 95, p2: 40 }), 'record/merge mp p1, p2: best kept');
  // 分數比較大小（2026-10-27）：五種題型練習各一輪 ≥80% ＋ 考試 ≥80；fr 跟著同步（各項取大）
  const fr = o => ({ fr: Object.assign({ basic: 80, bench: 80, lcd: 80, red: 80, mix: 80, test: 80 }, o || {}) });
  ok(ev('math:frc', {}).status === 'todo' && ev('math:frc', {}).checklist.length === 6, 'frc: empty → todo, 6 checks (5 題型＋考試)');
  ok(ev('math:frc', { done: fr() }).status === 'done', 'frc: all 80 + test 80 → done');
  r = ev('math:frc', { done: fr({ red: 79 }) });
  ok(r.status === 'doing' && r.pct === Math.round(5 / 6 * 100) && !r.checklist[3].ok && /先約分/.test(r.checklist[3].label) && /最佳一輪 79%/.test(r.checklist[3].detail), 'frc: 先約分 79 → doing: ' + r.pct);
  r = ev('math:frc', { done: fr({ test: 70 }) });
  ok(r.status === 'doing' && !r.checklist[5].ok && /最高 70 分/.test(r.checklist[5].detail), 'frc: test 70 → not done');
  ok(KC.FR_G.map(x => x[0]).join() === require(path.join(root, 'math', 'fraction.js')).GROUPS.map(x => x[0]).join(), 'frc: 題型 list matches math/fraction.js GROUPS');
  s = KC.record({}, 'fr', 'lcd', 60, 1); s = KC.record(s, 'fr', 'lcd', 100, 2); s = KC.record(s, 'fr', 'lcd', 40, 3); s = KC.record(s, 'fr', 'test', 88, 4); s = KC.record(s, 'fr', 'zz', 100, 5);
  ok(same(s.fr, { lcd: 100, test: 88 }) && same(SM.mergeDone({ fr: { lcd: 60, test: 90 } }, { fr: { lcd: 80, mix: 0 } }).fr, { lcd: 80, mix: 0, test: 90 }) && SM.FR_K.length === 6, 'record/merge fr: best kept, unknown dropped: ' + C(s.fr));
  // 乘法快算：二位×一位（≤10 秒）、二位×二位（≤20 秒，2026-10-21 放寬）挑戰各一輪 ≥90% 且平均在秒數內（同一輪）
  ok(ev('math:mx', {}).status === 'todo' && ev('math:mx', {}).checklist.length === 2, 'mx: empty → todo, 2 checks');
  s = KC.record({}, 'mx', 'd21', { acc: 90, sec: 10 }, 7);
  ok(s.mx.d21.ok === 7 && s.mx.d21.acc === 90 && s.mx.d21.sp === 100, 'record mx: 90% & 10.0 s (exactly) → ok: ' + C(s.mx));
  s = KC.record({}, 'mx', 'd21', { acc: 100, sec: 10.1 }, 1); s = KC.record(s, 'mx', 'd21', { acc: 85, sec: 6 }, 2);
  ok(!s.mx.d21.ok && s.mx.d21.acc === 100 && s.mx.d21.sp === 60, 'record mx: fast round and accurate round separately do NOT pass (same round needed): ' + C(s.mx));
  r = KC.evaluate('math:mx', {}, { done: s });
  ok(r.status === 'doing' && !r.checklist[0].ok && /最佳 100%、最快平均 6\.0 秒/.test(r.checklist[0].detail), 'mx: shows best acc and fastest avg: ' + r.checklist[0].detail);
  s = KC.record(s, 'mx', 'd21', { acc: 95, sec: 8.4 }, 3); s = KC.record(s, 'mx', 'd21', { acc: 50, sec: 30 }, 4);
  ok(s.mx.d21.ok === 3 && s.mx.d21.acc === 100 && s.mx.d21.sp === 60, 'record mx: ok kept at first passing round, later bad round does not undo it');
  s = KC.record(s, 'mx', 'd22', { acc: 100, sec: 9.9 }, 5);
  ok(KC.evaluate('math:mx', {}, { done: s }).status === 'done', 'mx: d21 + d22 passed → done');
  ok(KC.evaluate('math:mx', {}, { done: { mx: { d22t: { acc: 100, sp: 50, ok: 1 }, nn: { acc: 100, sp: 20, ok: 1 } } } }).status === 'doing', 'mx: 九九／整十 達標不算（只看二位×一位、二位×二位）');
  ok(KC.mxPass(90, 10, 'd21') && !KC.mxPass(89, 5, 'd21') && !KC.mxPass(100, 10.01, 'd21') && KC.MX_N === 20, 'mxPass d21 thresholds 90% / 10 s, round 20');
  ok(KC.mxPass(100, 19.9, 'd22') && KC.mxPass(90, 20, 'd22') && !KC.mxPass(100, 20.1, 'd22') && !KC.mxPass(89, 12, 'd22'), 'mxPass d22: 19.9 s / 20 s pass, 20.1 s fails, 89% fails');
  ok(KC.mxSec('d21') === 10 && KC.mxSec('d22') === 20 && KC.mxSec('d32') === 30 && ['nn', 'd22t', 'd31', undefined].every(k => KC.mxSec(k) === 10) && !KC.mxPass(100, 10.1), 'mxSec: d21 10、d22 20、d32 30、其他（含沒給題型）10');
  ok(KC.evaluate('math:mx', {}, { done: { mx: { d32: { acc: 100, sp: 50, ok: 1 } } } }).status !== 'done', 'mx: 三位×二位達標不算單元完成');
  s = KC.record({}, 'mx', 'd22', { acc: 95, sec: 19.9 }, 11);
  ok(s.mx.d22.ok === 11 && s.mx.d22.sp === 199, 'record mx d22: 95% & 19.9 s → ok: ' + C(s.mx));
  s = KC.record({}, 'mx', 'd22', { acc: 100, sec: 20.1 }, 12);
  ok(!s.mx.d22.ok && s.mx.d22.sp === 201, 'record mx d22: 100% & 20.1 s → NOT ok: ' + C(s.mx));
  s = KC.record({}, 'mx', 'd21', { acc: 100, sec: 15 }, 13);
  ok(!s.mx.d21.ok, 'record mx d21: 15 s still NOT ok (二位×一位 維持 10 秒)');
  r = KC.evaluate('math:mx', {}, { done: {} });
  ok(/平均每題 10 秒內/.test(r.checklist[0].label) && /二位數×二位數.*平均每題 20 秒內/.test(r.checklist[1].label), 'mx labels: d21 10 秒、d22 20 秒: ' + r.checklist.map(c => c.label).join(' ｜ '));
  r = KC.evaluate('math:mx', {}, { done: { mx: { d22: { acc: 95, sp: 250 } } } });
  ok(!r.checklist[1].ok && /平均每題 20 秒內/.test(r.checklist[1].detail), 'mx d22 detail says 20 秒: ' + r.checklist[1].detail);
}

// ---------- AI／Scratch ----------
{
  ok(ev('ai:ask-well', {}).status === 'todo' && ev('ai:ask-well', { done: { ai: { 'ask-well': T0 } } }).status === 'done' && ev('ai:secrets', { done: { ai: { 'ask-well': T0 } } }).status === 'todo', 'ai: played flag per page');
  const sc = { 'M123|scratch-td:L1': '2026-10-05T01:00:00.000Z', 'M123|scratch-td:L3': '2026-10-06T01:00:00.000Z', 'K100|scratch-td:lesson2': '2026-10-06T01:00:00.000Z', 'x|scratch-td:L11': 'y' };
  ok(['1', '2', '3', '4', '7'].map(n => ev('scratch:' + n, { scratch: sc }).status).join() === 'done,done,done,todo,todo', 'scratch: L1/lesson2/L3 done (any member key), L4 not, L11 ≠ L1');
}

// ---------- 地圖：目錄、整體完成率、題庫 ----------
{
  const M = KC.build(DATA, {});
  const nS = KC.MM_UNITS.social.length, nN = KC.MM_UNITS.science.length;   // 社會／自然單元數照 MM_UNITS（11-02 加五下：社會 9、自然 8）
  const nMG = KC.MG_BOOKS.reduce((n, b) => n + b[2].length + 1, 0);   // 數學五下起（2026-11-06）：每冊單元數＋總複習
  // 數學五上舊頁面 6 格（2026-11-24 加的單元七 mg:g5a7 在 12-07 五上整冊進 MG_BOOKS 後算在 nMG 裡）
  ok(M.subjects.map(s => s.k + ':' + s.total).join() === 'english:' + DATA.textbook.length + `,social:${nS},science:${nN},math:${6 + nMG},geo:18,ai:3,scratch:7` && M.total === 16 + 18 + nMG + nS + nN + DATA.textbook.length && M.done === 0 && M.pct === 0, 'map: judgeable units (英文課本單元數照 textbook.js，11-01 加六上 4 課): ' + M.subjects.map(s => s.k + ':' + s.total).join());
  // 五上／五下分冊（2026-11-02）：沒 label 的＝五上「單元X」照舊；有 label 的照 label 顯示、group＝冊別；五上排在五下前面
  [['social', 1], ['science', 2]].forEach(([k, i]) => {
    const us = M.subjects[i].units, up = us.filter(u => u.group === '五上'), dn = us.filter(u => u.group === '五下');
    ok(up.length >= 4 && dn.length >= 1 && us.indexOf(dn[0]) === up.length && up.every((u, j) => u.title.startsWith('單元' + '一二三四五六七八九十'[j] + '　')) && dn.every(u => /^五下 單元/.test(u.title)), 'map: ' + k + ' 五上 then 五下, titles: ' + us.map(u => u.title.split('　')[0]).join('/'));
  });
  // 六上（2026-11-02）：接在五下後面、group＝六上、標題「六上 單元X」
  [['social', 1, 5], ['science', 2, 4]].forEach(([k, i, n]) => {
    const us = M.subjects[i].units, six = us.filter(u => u.group === '六上');
    ok(six.length === n && us.indexOf(six[0]) === us.filter(u => u.group === '五上' || u.group === '五下').length && six.every((u, j) => u.title.startsWith('六上 單元' + '一二三四五'[j] + '　')), 'map: ' + k + ' 六上 after 五下: ' + six.map(u => u.title).join('/'));
  });
  // 六下（2026-11-02）：接在六上後面、group＝六下、標題「六下 單元X」
  [['social', 1, 3], ['science', 2, 3]].forEach(([k, i, n]) => {
    const us = M.subjects[i].units, six = us.filter(u => u.group === '六下');
    ok(six.length === n && us.indexOf(six[0]) === us.filter(u => ['五上', '五下', '六上'].includes(u.group)).length && six.every((u, j) => u.title.startsWith('六下 單元' + '一二三'[j] + '　')), 'map: ' + k + ' 六下 after 六上: ' + six.map(u => u.title).join('/'));
  });
  // 加單元不會讓已完成的五上單元掉回未完成：u1 全部達標 → 還是 done，社會完成 1 個
  { const Kd = 'social:u1', ctxU1 = { mm: { [Kd]: { unlocked: 5, best: { 1: 100, 2: 100, 3: 100, 4: 100 }, passedAt: { 1: T0, 2: T0, 3: T0, 4: T0 } } }, done: { mm: { [Kd]: { czFirst: 90, qz: 90 } } } };
    const M3 = KC.build(DATA, ctxU1), so = M3.subjects[1];
    ok(so.units[0].status === 'done' && so.done === 1 && so.total === nS && so.units.slice(1).every(u => u.status === 'todo') && M3.done === 1, 'map: 五上 u1 done stays done after 五下 added (社會 1/' + nS + ')'); }
  ok(M.subjects.every(s => s.units.every(u => u.href && u.title && ['done', 'doing', 'todo'].includes(u.status))), 'map: every cell has href, title, status');
  const ctx = { learned: Object.fromEntries(KC.tbItems(DATA, 'hanlin-5-u2', KE).map(x => [x.id, { at: '2026-10-20T01:00:00Z' }])), done: { tb: { 'hanlin-5-u2': { best: 85, last: 85, at: T0 } }, ai: { secrets: T0 } } };
  const M2 = KC.build(DATA, ctx);
  ok(M2.done === 2 && M2.subjects[0].done === 1 && M2.subjects[0].units.find(u => u.key === 'tb:hanlin-5-u2').status === 'done' && M2.subjects[5].done === 1, 'map: one textbook unit + one AI page done → 2/32');
  const bw = M2.bank.find(b => b.k === 'words');
  ok(M2.bank.map(b => b.k).join() === 'words,phrases,roots,grammar,patterns' && bw.total === W.DATA_WORDS.filter(w => w.lv !== 1).length && bw.levels.map(l => l.lv).join() === '2,3,4' && bw.learned > 0 && bw.learned === W.DATA_WORDS.filter(w => w.lv !== 1 && ctx.learned[KE.wordItemId(w)]).length, 'bank: categories + word levels 2–4 (等級 1 下架 2026-11-23), learned counted: ' + bw.learned + '/' + bw.total);
  ok(M2.bank.find(b => b.k === 'patterns').levels.length === 3 && M2.bank.find(b => b.k === 'roots').levels.length === 0, 'bank: pattern levels 簡單／基本／進階, roots no levels');
  ok(KC.statusText({ status: 'doing', pct: 42 }) === '🟡 進行中 42%' && KC.statusText({ status: 'done' }) === '✅ 已完成' && KC.statusText({ status: 'todo' }) === '⚪ 還沒開始', 'status text');
  // 目錄要跟各頁一致：心智圖單元（subjects.js、mindmap/data）、天平內建題、AI 頁
  const sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');
  Object.keys(KC.MM_UNITS).forEach(k => KC.MM_UNITS[k].forEach(x => ok(sj.includes('[' + x.map(v => `'${v}'`).join(', ') + ']'), 'MM unit matches subjects.js: ' + k + ' ' + x[0])));
  const mmD = { window: {} }; vm.createContext(mmD);
  // 單元資料檔＝頁面實際載入的（mindmap/<科>.html 的 data/<科>/unit*.js），加單元不用改測試
  ['social', 'science'].forEach(k => [...fs.readFileSync(path.join(root, 'mindmap', k + '.html'), 'utf8').matchAll(/src="data\/(\w+\/unit[\w-]*\.js)/g)].forEach(m => vm.runInContext(fs.readFileSync(path.join(root, 'mindmap', 'data', m[1]), 'utf8'), mmD)));
  [['social', 'DATA_SOCIAL'], ['science', 'DATA_SCIENCE']].forEach(([k, g]) => {
    const us = mmD.window[g].units;
    ok(us.map(u => u.id + '=' + (u.label || '')).join() === KC.MM_UNITS[k].map(x => x[0] + '=' + (x[2] || '')).join(), 'MM unit ids + labels match mindmap data: ' + k);
    ok(us.every(u => (u.quiz || []).length > 0), 'every ' + k + ' unit has 練習題 (so qz is reachable)');
  });
  const bh = fs.readFileSync(path.join(root, 'math', 'balance.html'), 'utf8'), bm = /var BUILTIN = (\[[^\]]+\]);/.exec(bh);
  ok(bm && same(JSON.parse(bm[1].replace(/'/g, '"')), KC.BAL), 'BAL matches balance.html BUILTIN');
  KC.AI.forEach(([id]) => ok(sj.includes(`src: 'ai/${id}.html'`) && fs.existsSync(path.join(root, 'ai', id + '.html')), 'AI page exists: ' + id));
  ok(sj.includes("src: 'math/short-division.html?tab=word', hidden: true") && M.subjects[3].units[2].href === 'index.html#s/math/short-division-word', 'gcd-word map link opens the 應用題 tab');
  // 新單元（2026-10-21）：地圖連到首頁數學卡（subjects.js 的 id／dk 要一致）
  ok(M.subjects[3].units[3].href === 'index.html#s/math/multiples' && sj.includes("id: 'multiples'") && sj.includes("src: 'math/multiples.html', dk: 'math:mul'"), 'multiples: map link + home card dk');
  ok(M.subjects[3].units[5].href === 'index.html#s/math/fraction' && M.subjects[3].units[5].key === 'math:frc' && sj.includes("id: 'fraction'") && sj.includes("src: 'math/fraction.html', dk: 'math:frc'"), 'fraction: map link + home card dk');
  ok(M.subjects[3].units[4].href === 'index.html#s/math/multiply' && sj.includes("id: 'multiply'") && sj.includes("src: 'math/multiply.html', dk: 'math:mx'"), 'multiply: map link + home card dk');
}

// ---------- 同步 v5／v6：done 欄位 ----------
{
  const props = (a, b, c, name) => {
    ok(same(SM.merge(a, b), SM.merge(b, a)), name + ': commutative');
    const ab = SM.merge(a, b); ok(same(SM.merge(ab, a), ab) && same(SM.merge(ab, b), ab) && same(SM.merge(ab, ab), ab), name + ': idempotent');
    ok(same(SM.merge(SM.merge(a, b), c), SM.merge(a, SM.merge(b, c))), name + ': associative');
  };
  ok(SM.VERSION === 9, 'sync doc version 9');   // 2026-11-02 v7、v8 只改 mmBlanks 寫法；v9 只多 dd
  const v4 = SM.normalize({ v: 4, log: [], learned: {}, mistakes: {}, mk: {} });
  ok(v4.v === 9 && same(v4.done, { tb: {}, mm: {}, bal: {}, sd: {}, gw: {}, ai: {}, mp: {}, mx: {}, fr: {}, zh: {}, cy: {}, mg: {}, geo: {} }), 'v4 doc → v9 with empty done');
  // v6：mp 取大、mx acc 取大／sp 取小／ok 取最早；壞資料不會壞
  const P1 = { done: { mp: { circle: 60, test: 85 }, mx: { d21: { acc: 80, sp: 70 }, d22: { acc: 95, sp: 95, ok: 900 } } } }, P2 = { done: { mp: { circle: 90, word: 0 }, mx: { d21: { acc: 95, sp: 120, ok: 500 }, d22: { acc: 70, sp: 60, ok: 700 } } } }, P3 = { done: { mp: { lit: 100 }, mx: { nn: { acc: 100, sp: 20 } } } };
  const P12 = SM.merge(P1, P2).done;
  ok(same(P12.mp, { circle: 90, test: 85, word: 0 }) && same(P12.mx.d21, { acc: 95, sp: 70, ok: 500 }) && same(P12.mx.d22, { acc: 95, sp: 60, ok: 700 }), 'done.mp／mx merge: ' + C(P12.mp) + ' ' + C(P12.mx));
  props(P1, P2, P3, 'done v6 mp/mx');
  ok(same(SM.normalize({ done: { mp: { circle: 150, zz: 5, test: 'x' }, mx: { d21: { acc: 'abc' }, d22: { acc: 50, sp: -3, ok: 'y' }, qq: { acc: 1 } } } }).done, { tb: {}, mm: {}, bal: {}, sd: {}, gw: {}, ai: {}, mp: { circle: 100 }, mx: { d22: { acc: 50 } }, fr: {}, zh: {}, cy: {}, mg: {}, geo: {} }), 'garbage mp／mx: clamps, drops unknown');
  const strip5 = d => { const n = SM.normalize(d); delete n.done.mp; delete n.done.mx; n.v = 5; return n; }, full6 = SM.merge(SM.merge(P1, P2), P3);
  ok(same(SM.merge(full6, strip5(full6)), full6), 'v5 device drops mp/mx → v6 merge restores them from local');
  ok(same(SM.normalize({ done: 'x' }).done, SM.normDone(null)) && same(SM.normalize({ done: { tb: [1], sd: { l20: 'abc', l100: 150, zz: 5 }, ai: { '': 5, ok: -1 } } }).done.sd, { l100: 100 }), 'garbage done does not throw, clamps %, drops unknown');
  const A = { done: { tb: { u1: { best: 70, last: 70, at: 100 } }, mm: { 'social:u1': { cz: 60 } }, bal: { b1: 500, b2: 600 }, sd: { l20: 0 }, gw: { basic: 40 }, ai: { secrets: 900 } } };
  const B = { done: { tb: { u1: { best: 90, last: 50, at: 200 }, u2: { best: 80, last: 80, at: 50 } }, mm: { 'social:u1': { qz: 85 }, 'science:n1': { cz: 100 } }, bal: { b1: 300 }, sd: { l20: 80, tri: 20 }, ai: { secrets: 1000, 'ask-well': 5 } } };
  const Cc = { done: { tb: { u1: { best: 75, last: 75, at: 200 } }, gw: { adv: 100 }, bal: { b8: 1 } } };
  const AB = SM.merge(A, B).done;
  ok(same(AB.tb.u1, { best: 90, last: 50, at: 200 }) && AB.tb.u2.best === 80, 'done.tb: best max, last follows newer at: ' + C(AB.tb));
  ok(same(AB.mm['social:u1'], { cz: 60, qz: 85 }) && AB.mm['science:n1'].cz === 100, 'done.mm: per field max, union of units');
  // czFirst：一樣取大、跟著同步；舊文件（只有 cz/qz）合併不會壞
  const F1 = { done: { mm: { 'social:u1': { czFirst: 70 }, 'social:u2': { cz: 90 } } } }, F2 = { done: { mm: { 'social:u1': { czFirst: 85, cz: 95, qz: 40 } } } };
  const F12 = SM.merge(F1, F2).done.mm;
  ok(same(F12['social:u1'], { cz: 95, czFirst: 85, qz: 40 }) && same(F12['social:u2'], { cz: 90 }), 'done.mm.czFirst: max, merged with old cz-only records: ' + C(F12));
  ok(SM.normalize({ done: { mm: { 'social:u1': { czFirst: 150, zz: 3 } } } }).done.mm['social:u1'].czFirst === 100, 'done.mm.czFirst: clamped, unknown fields dropped');
  props(F1, F2, A, 'done czFirst');
  ok(same(AB.bal, { b1: 300, b2: 600 }) && same(AB.ai, { 'ask-well': 5, secrets: 900 }), 'done.bal／ai: union, earliest time');
  ok(same(AB.sd, { l20: 80, tri: 20 }) && same(SM.merge(A, {}).done.sd, { l20: 0 }), 'done.sd: max, 0% round kept');
  ok(SM.merge(B, Cc).done.tb.u1.last === 75, 'done.tb: same at → larger last (deterministic)');
  props(A, B, Cc, 'done');
  // 舊版（v4）裝置 PUT 回去的文件沒有 done → 新版下次同步從本機補回來
  const full = SM.merge(A, B), strip4 = d => { const n = SM.normalize(d); delete n.done; n.v = 4; return n; };
  ok(same(SM.merge(full, strip4(full)), full), 'v4 device strips done → v5 merge restores it from local');
  // 兩台輪流 syncOnce：會收斂
  (async () => {
    const remote = { doc: { v: 4, log: [], learned: {}, mistakes: {} }, etag: 0 };
    const io = dev => ({ get: async () => ({ doc: JSON.parse(JSON.stringify(remote.doc)), etag: remote.etag }), put: async (c, d, e) => { if (e !== remote.etag) return { conflict: true }; remote.doc = JSON.parse(JSON.stringify(d)); remote.etag++; return {}; },
      readLocal: () => dev.local, writeLocal: d => { dev.local = d; } });
    const dA = { local: SM.normalize(A) }, dB = { local: SM.normalize(B) };
    for (let i = 0; i < 3; i++) { await SM.syncOnce(io(dA), 'X'); await SM.syncOnce(io(dB), 'X'); }
    const last = (await SM.syncOnce(io(dA), 'X')).puts + (await SM.syncOnce(io(dB), 'X')).puts;
    ok(same(dA.local, dB.local) && same(dA.local.done, AB) && remote.doc.v === 9 && last === 0, 'syncOnce: two devices converge on done, remote doc v9');
    // 第二台的紀錄同步進來 → 判定跟著變（地圖、橫幅讀的就是這份）
    const tbDone = { learned: Object.fromEntries(KC.tbItems(DATA, 'hanlin-5-u1', KE).map(x => [x.id, { at: '2026-10-20T01:00:00Z' }])) };
    const devX = { local: SM.normalize(tbDone) }, devY = { local: SM.normalize({ done: { tb: { 'hanlin-5-u1': { best: 88, last: 88, at: T0 } } } }) };
    remote.doc = { v: 5, log: [], learned: {}, mistakes: {} }; remote.etag = 100;
    ok(ev('tb:hanlin-5-u1', devX.local).status === 'doing', 'device X alone: learned all but no exam → doing');
    await SM.syncOnce(io(devY), 'X'); await SM.syncOnce(io(devX), 'X');
    ok(ev('tb:hanlin-5-u1', devX.local).status === 'done', 'after syncing device Y\'s exam 88 → done on device X');
    done();
  })().catch(e => { fail++; console.error(e); done(); });
}

// 文件大小：done 全部塞滿也很小
{
  const big = { tb: {}, mm: {}, bal: {}, sd: { l20: 100, l100: 100, l3d: 100, tri: 100 }, gw: { basic: 100, adv: 100 }, ai: {} };
  for (let i = 0; i < 40; i++) big.tb['hanlin-' + i] = { best: 100, last: 100, at: 1.8e12 };
  for (let i = 0; i < 40; i++) big.mm['social:u' + i] = { cz: 100, qz: 100 };
  for (let i = 1; i <= 8; i++) big.bal['b' + i] = 1.8e12;
  ['a', 'b', 'c', 'd', 'e'].forEach(p => { big.ai[p] = 1.8e12; });
  const n = SM.bytes(SM.normDone(big));
  ok(n < 8 * 1024, 'done section at a generous maximum stays small: ' + n + ' bytes');
}

// ---------- 🎓 國一（GRADE_SWITCH_SPEC WP5 §1-9）：mg 正規式 g[5-9]、冊別從登記檔讀（ready 才進課程地圖）、地圖照目前檢視排 ----------
{
  ok(ev('mg:g7a3').status === 'todo' && ev('mg:g7aR').status === 'todo' && ev('mg:g7b14').checklist.length === 2 && ev('mg:g4a1') === null && ev('mg:g7c1') === null, 'g7: mg:g7a3／g7aR／g7b14 有判定（同五下起），g4、g7c 不認');
  // 分數要 syncmerge 的 MG_RE 放寬到 g[5-9] 才留得住（WP3）；還沒放寬時判定照樣不壞，只是沒有紀錄
  const MG7 = SM.normDone({ mg: { g7a3t: 90 } }).mg.g7a3t === 90;
  const r7 = ev('mg:g7a3', { done: { mg: { g7a3q: 85, g7a3t: 90 } } }), rR = ev('mg:g7bR', { done: { mg: { g7bR: 80 } } });
  ok(MG7 ? r7.status === 'done' && rR.status === 'done' : r7.status === 'todo' && rR.status === 'todo', 'g7: 練習 85%＋測驗 90 → ' + (MG7 ? 'done；總複習 80 → done' : 'todo（syncmerge MG_RE 還沒放寬，WP3）'));
  ok(C(KC.mgBooks()) === C(KC.MG_BOOKS) && !KC.catalog({}).find(s => s.k === 'math').units.some(u => /g7/.test(u.key)), 'g7: 沒有 KidsGrades（Node、舊頁面）→ 數學冊別跟以前一樣');
  const had = global.KidsGrades;   // 先記：require grades.js 會自己掛 global.KidsGrades；每支測試用新的一份（登記表不受 smoke 裡其他測試影響）
  const KG = (() => { const p = require.resolve(path.join(root, 'grades.js')); delete require.cache[p]; return require(p); })(), E = require(path.join(root, 'grades', 'j1-math.js')), EE = require(path.join(root, 'grades', 'j1-english.js'));
  global.KidsGrades = KG;
  const tb7 = { id: 'en-g7a-u1', book: '七上', title: '七上 Unit 1 Nice to Meet You', theme: 'greetings' }, D7 = Object.assign({}, DATA, { textbook: DATA.textbook.concat([tb7]) });
  try {
    // 登記檔 require 時若已有 global.KidsGrades 會自己登記（看 require 快取），add 不重複 → 一律用 setReady 切、最後還原（2026-12-03 兩科都 ready:true 上線）
    KG.add(E); KG.add(EE);
    const setReady = (s, v) => KG.entries(s, 'J1').forEach(e => { e.ready = v; }), r0 = ['math', 'english'].map(s => KG.entries(s, 'J1').map(e => e.ready));
    setReady('math', false); setReady('english', false);
    ok(!KC.catalog(D7).find(s => s.k === 'english').units.some(u => u.key === 'tb:en-g7a-u1') && KC.catalog(DATA).find(s => s.k === 'math').units.every(u => !/g7/.test(u.key)), 'g7: 登記檔 ready:false → 課程地圖不列國一課本、國一數學');
    setReady('math', true);
    const mb = KC.mgBooks(), mu = KC.catalog(DATA).find(s => s.k === 'math').units, n7 = E.books.reduce((n, b) => n + b.units.length + 1, 0);
    ok(mb.length === KC.MG_BOOKS.length + 2 && mb.slice(-2).map(b => b[0] + b[1] + b[2].length).join() === 'g7a七上11,g7b七下14', 'g7: mgBooks＝五下～六下＋登記檔的七上、七下: ' + mb.slice(-2).map(b => b[0]).join());
    const u1 = mu.find(u => u.key === 'mg:g7a1'), u14 = mu.find(u => u.key === 'mg:g7b14'), uR = mu.find(u => u.key === 'mg:g7aR');
    ok(mu.filter(u => /^mg:g7/.test(u.key)).length === n7 && u1.group === '七上' && u1.title === '單元一　負數與數線' && u1.href === 'index.html#s/math/g7a1' && u14.title === '單元十四　三視圖' && uR.title === '七上總複習' && uR.href === 'index.html#s/math/g7ar' && mu.indexOf(u1) > mu.findIndex(u => u.key === 'mg:g6bR'),
      'g7: 課程地圖數學接上七上 11＋七下 14 單元＋兩冊總複習（單元十四、連結同科目頁 id）');
    const sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');
    ok(sj.includes("ACTS.math.push({ id: b + (i + 1),") && sj.includes("ACTS.math.push({ id: b + 'r',"), 'g7: 地圖連結 #s/math/<單元>、#s/math/<冊>r 跟 subjects.js 科目卡 id 同一套');
    ok(KC.build(D7, {}).subjects.map(s => s.k).join() === 'english,social,science,math,geo,ai,scratch', 'g7: 五年級檢視 → 科目順序跟以前一樣');
    global.KidsGrades = Object.assign({}, KG, { view: () => 'J1' });
    ok(KC.build(D7, {}).subjects.map(s => s.k).join() === 'math,english,social,science,geo,ai,scratch', 'g7: 國一檢視 → 有國一單元的科（數學）排前面，其他照原順序、不隱藏');
    setReady('english', true);
    const en = KC.catalog(D7).find(s => s.k === 'english').units.find(u => u.key === 'tb:en-g7a-u1');
    ok(en && en.group === '七上' && en.title === 'Unit 1 Nice to Meet You' && KC.build(D7, {}).subjects.map(s => s.k).slice(0, 2).join() === 'english,math', 'g7: 國一英文 ready → 課本列出（冊別七上、標題去掉冊名），國一檢視英文、數學都排前面');
    ok(!KC.build(D7, {}, 'g8').subjects.some(s => s.k === 'math') && KC.build(D7, {}, 'g7').subjects.some(s => s.k === 'math') && KC.catalog(D7).find(s => s.k === 'math').units.some(u => /^mg:g7/.test(u.key)), '12-04 再追加：國二島課程地圖沒有數學（不借國一）；國一島照列；catalog() 不篩年級');
    ['math', 'english'].forEach((s, i) => KG.entries(s, 'J1').forEach((e, j) => { e.ready = r0[i][j]; }));
  } finally { if (had) global.KidsGrades = had; else delete global.KidsGrades; }
  ok(KC.catalog(D7).find(s => s.k === 'english').units.some(u => u.key === 'tb:en-g7a-u1'), 'g7: 沒有 KidsGrades → 課本照資料全部列（跟以前一樣）');
}

// ---------- 📙 國中國文 jc:<單元>（JH_CHINESE_SPEC §6，讀 kids_jh_zh；JC-W） ----------
{
  const JC = require(path.join(root, 'chinese', 'jh', 'jh-core.js'));
  const zh = u => ({ jhzh: { u } });
  const recs = [{}, { best: 80 }, { best: 79, test: 100 }, { best: 80, test: 79 }, { best: 80, test: 80 }, { best: 100, test: 95, n: 3 }, { best: '85', test: '90' }];
  ['hl-g7a-u1', 'hl-g7a-y1', 'kh-g8b-z1'].forEach(id => {
    const kind = /-([uyz])\d/.exec(id)[1];
    recs.forEach(r => { const e = ev('jc:' + id, zh({ [id]: r })); ok((e.status === 'done') === JC.unitDone(r, kind) && (e.status !== 'done' || e.pct === 100), `jc: ${id} ${JSON.stringify(r)} 跟 JC.unitDone 一致 → ${e.status}`); });
  });
  ok(ev('jc:kh-g8b-z1', zh({ 'kh-g8b-z1': { best: 90 } })).status === 'done' && ev('jc:hl-g7a-u1', zh({ 'hl-g7a-u1': { best: 90 } })).status !== 'done', 'jc: 自學只看練習；正課要單元測驗');
  ok(ev('jc:hl-g7a-u1', {}).status === 'todo' && ev('jc:hl-g7a-u1', { done: { tb: { 'hl-g7a-u1': { best: 100 } } } }).status === 'todo', 'jc: 沒紀錄＝todo；不讀 kids_done');
  ok(ev('jc:xx-g7a-u1', {}) == null || ev('jc:xx-g7a-u1', {}).status !== 'done', 'jc: 認不得的出版社碼不當國文');
  const b = { id: 'g7a', name: '七上', pub: 'hl', units: Array.from({ length: 15 }, (_, i) => ['hl-g7a-u' + (i + 1), 'x']) };
  const u = {}; ['hl-g7a-u1', 'hl-g7a-u2', 'hl-g7a-u3'].forEach(id => { u[id] = { best: 90, test: 90 }; }); u['hl-g7a-u4'] = { best: 90 };
  const bk = KC.jcBook(b, zh(u));
  ok(bk.done === 3 && bk.total === 15 && bk.pct === 20, 'jcBook: 完成 3 單元 ÷ 15 = 20% ' + JSON.stringify(bk));
  // 課程地圖：國文登記檔 ready 的冊才列（k＝'jc'）
  const had = global.KidsGrades, gp = require.resolve(path.join(root, 'grades.js')), hadMod = require.cache[gp];   // 用完還原 require 快取（smoke 同程序的 island 不能看到國文登記）
  delete require.cache[gp];
  const KG = require(path.join(root, 'grades.js'));
  global.KidsGrades = KG;
  try {
    const z1 =require(path.join(root, 'grades', 'j1-chinese.js')), z2 = require(path.join(root, 'grades', 'j2-chinese.js'));
    KG.add(z1); KG.add(z2);
    const all = z1.books.concat(z2.books), r0 = all.map(b => b.ready);   // 12-04 四冊全開；先假裝全關測「不列」，再模擬只開七上，最後照檔案測四冊
    all.forEach(b => { b.ready = false; });
    ok(!KC.catalog(DATA).some(s => s.k === 'jc') && KC.jcBooks().length === 0, 'jc: 國文全 ready:false → 課程地圖不列國文');
    z1.books[0].ready = true;
    const s = KC.catalog(DATA).find(x => x.k === 'jc');
    ok(s && s.name === '國文' && s.units.length === z1.books[0].units.length && s.units[0].key === 'jc:hl-g7a-u1' && s.units[0].group === '七上（翰林）' && s.units[0].title === '第 1 課　夏夜' && s.units[0].href === 'index.html#s/chinese/jc-hl-g7a-u1/learn', 'jc: 七上 ready → 只列七上 15 單元（group 七上（翰林）、href 開單元頁）' + JSON.stringify(s && s.units[0]));
    ok(s.units.some(x => x.key === 'jc:hl-g7a-y1' && /語文常識一/.test(x.title)) && s.units.some(x => x.key === 'jc:hl-g7a-z3' && /自學三/.test(x.title)), 'jc: 語文常識、自學的標題');
    ok(KC.jcBooks().length === 1, 'jcBooks 只回 ready 的冊');
    all.forEach((b, i) => { if (r0[i] == null) delete b.ready; else b.ready = r0[i]; });   // 還原成登記檔原樣
    const s4 = KC.catalog(DATA).find(x => x.k === 'jc');
    ok(KC.jcBooks().length === 4 && s4.units.length === 60 && [...new Set(s4.units.map(x => x.group))].join() === '七上（翰林）,七下（翰林）,八上（康軒）,八下（康軒）', 'jc: 照登記檔（12-04 四冊全開）→ 課程地圖列四冊 60 單元');
  } finally { if (had) global.KidsGrades = had; else delete global.KidsGrades; if (hadMod) require.cache[gp] = hadMod; else delete require.cache[gp]; }
}

// ---------- 🌏 國一社會 s7:<單元>（G7_SOCIAL_SPEC §0-5，讀 kids_jh_so.done）、🔬 國一自然 mm:science:g7a3（G7_SCIENCE_SPEC §0-4，讀 kids_jh_sc.u） ----------
{
  const S7 = require(path.join(root, 'social7', 's7-core.js'));
  const so = done => ({ jhso: { done } }), id = 'g7ag1';
  const recs = [{}, { p1: 80, p2: 80, p3: 80 }, { p1: 80, p2: 80, p3: 80, t: 79 }, { p1: 80, p2: 79, p3: 80, t: 100 }, { p1: 80, p2: 80, p3: 80, t: 80 }, { p1: '90', p2: '85', p3: '100', t: '95' }];
  recs.forEach(r => { const d = {}; Object.keys(r).forEach(k => { d[id + k] = r[k]; }); const e = ev('s7:' + id, so(d)); ok((e.status === 'done') === S7.unitDone(d, id) && (e.status !== 'done' || e.pct === 100) && e.checklist.length === 4, `s7: ${JSON.stringify(r)} 跟 S7.unitDone 一致 → ${e.status}`); });
  ok(ev('s7:g7ag1', {}).status === 'todo' && ev('s7:g7ag1', so({ g7ag1p1: 50 })).status === 'doing' && ev('s7:g7ag1', { done: { geo: { g7ag1p1: 100 } } }).status === 'todo', 's7: 沒紀錄＝todo、有一組＝doing；不讀 kids_done');
  ok(ev('s7:g7ax1', {}) == null && ev('s7:g7bh6', {}).status === 'todo', 's7: 認不得的單元碼不算；七下歷史認得');
  const sc = u => ({ jhsc: { u } });
  ok(ev('mm:science:g7a3', sc({ g7a3: { lv: 4, cz: 80, qz: 80 } })).status === 'done' && ev('mm:science:g7a3', sc({ g7a3: { lv: 3, cz: 100, qz: 100 } })).status === 'doing'
    && ev('mm:science:g7a3', sc({ g7a3: { lv: 4, cz: 79, qz: 100 } })).status === 'doing' && ev('mm:science:g7a3', {}).status === 'todo', 'mm:science:g7a3: 背架構 4 關＋考考自己 ≥80＋練習題 ≥80（同 mindmap.js jDone）、讀 kids_jh_sc');
  ok(ev('mm:science:g7a3', { mm: { 'science:g7a3': { passedAt: { 1: 1, 2: 1, 3: 1, 4: 1 } } }, done: { mm: { 'science:g7a3': { czFirst: 100, qz: 100 } } } }).status === 'todo' && ev('mm:science:n3', {}).status === 'todo', '國一自然不讀 kids_mm_*／kids_done.mm；五六年級 n3 照舊');
  // 課程地圖：登記檔 ready 才列
  const had = global.KidsGrades, gp = require.resolve(path.join(root, 'grades.js')), hadMod = require.cache[gp];   // 用完把 require 快取還回去：smoke 同一個程序裡後面的測試（island）不能看到社會／自然登記
  delete require.cache[gp];
  const KG = require(path.join(root, 'grades.js'));
  global.KidsGrades = KG;
  const es0 = require(path.join(root, 'grades', 'j1-social.js')), en0 = require(path.join(root, 'grades', 'j1-science.js')), r0 = [es0.ready, en0.ready];   // 登記檔是 require 快取共用的：用完還原原值，不污染後面的測試
  try {
    const es = es0, en = en0;
    KG.add(es); KG.add(en);
    es.ready = false; en.ready = false;   // 匯出版登記檔是 ready:true；這裡先關掉驗「沒上線不列」
    const cat = () => KC.catalog(DATA), keys = k => cat().find(s => s.k === k).units.map(u => u.key);
    ok(!keys('social').some(x => /^s7:/.test(x)) && !keys('science').some(x => /g7/.test(x)), 's7／國一自然：登記檔 ready:false → 課程地圖不列');
    es.ready = true; en.ready = true;
    const s = cat().find(x => x.k === 'social'), n = cat().find(x => x.k === 'science'), s7 = s.units.filter(u => /^s7:/.test(u.key)), n7 = n.units.filter(u => /g7/.test(u.key));
    ok(s7.length === 37 && s7[0].key === 's7:g7ag1' && s7[0].group === '七上' && s7[0].href === 'index.html#s/social/s7-g7ag1/learn', 's7: ready → 37 單元接在五六年級後面 ' + JSON.stringify(s7[0]));
    ok(n7.length === 41 && n7[0].key === 'mm:science:g7a1' && n7[0].title === '七上 緒論　科學方法與進入實驗室' && n7[0].href === 'index.html#s/science/g7a1', '國一自然: ready → 41 節 ' + JSON.stringify(n7[0]));
  } finally { es0.ready = r0[0]; en0.ready = r0[1]; if (had) global.KidsGrades = had; else delete global.KidsGrades; if (hadMod) require.cache[gp] = hadMod; else delete require.cache[gp]; }
}

let finished = false;
function done() {
  if (finished) return; finished = true;
  console.log(`completion: ${pass} passed, ${fail} failed`);
  if (fail) process.exitCode = 1;
}
