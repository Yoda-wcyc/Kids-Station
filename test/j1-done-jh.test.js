// j1-done-jh.test.js — 國一英文 done.tb 接國中分區（app.js j1DoneRecord／j1Done／j1Adopt ＋ completion.js／kids-lock.js 讀 kids_done）
// 用法：node test/j1-done-jh.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL j1-done-jh:', m); } };
const SM = require(path.join(root, 'syncmerge.js')), KC = require(path.join(root, 'completion.js')), KL = require(path.join(root, 'kids-lock.js'));

// ---------- completion.js／kids-lock.js 讀 kids_done 看得到國一 tb ----------
{
  const d = KC.record(KC.record({}, 'tb', 'en-g7a-u1', 85, 1000), 'tb', 'en-g7a-m1', 70, 2000);
  ok(SM.normDone(d).tb['en-g7a-u1'].best === 85 && SM.normDone(d).tb['en-g7a-m1'].best === 70, 'normDone keeps 國一 tb ids (en-g7a-u1, en-g7a-m1)');
  const r = KC._.tbUnit('en-g7a-u1', [], { done: d }), r0 = KC._.tbUnit('en-g7a-u1', [], { done: {} });
  const exam = x => x.checklist.find(c => /考試/.test(c.label));
  ok(exam(r).ok && /最高 85 分/.test(exam(r).detail) && !exam(r0).ok, 'completion.js: tb:en-g7a-u1 exam check reads kids_done.tb');
  ok(KL.evOf('tb', 'en-g7a-u1', 85) === null, 'kids-lock.js: 國一 tb 考試＝單元測驗，不算做過幾次（12-03 新規則）');
  const L = KL.lookup({}, { done: d }), s = L.state('tb:en-g7a-u1');
  ok(s && !s.locked, 'kids-lock.js: lookup 讀含國一 tb 的 kids_done 不出錯');
  // 2026-12-03：國一 tb 有格子（en7a，只走 jen）；考試不算，練習一輪（app.js KidsLock.bump('tb:en-g7a-u1')）才算
  ok(!!KL.slot('tb:en-g7a-u1') && KL.times(KL.onRecord({}, d, 'tb', 'en-g7a-u1', 85, { textbook: [{ id: 'en-g7a-u1' }] }, {}), 'tb:en-g7a-u1') === 0 && KL.times(KL.onRecord({}, SM.normDone({}), 'n', 'tb:en-g7a-u1', 1, {}, { done: {} }), 'tb:en-g7a-u1') === 1, 'kids-lock.js: 國一 tb 考試不算、練習一輪 → 做過 1 次');
}

// ---------- app.js 這段實際跑：有 KidsJH 走分區、沒有退回 ke_settings.j1done、載入時搬家 ----------
const APP = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const SRC = (/  function j1DoneRecord\(key, pct\) \{[\s\S]*?\n  \}\)\(\);\n/.exec(APP) || [''])[0];
ok(SRC.length > 0, 'found j1DoneRecord … j1Adopt block in app.js');
function boot(store, JH) {
  const ctx = { window: {}, S: { settings: {} }, Date };
  ctx.load = (k, d) => (store.has(k) ? JSON.parse(store.get(k)) : d); ctx.save = (k, v) => store.set(k, JSON.stringify(v));
  ctx.window.KidsCompletion = KC; if (JH) ctx.window.KidsJH = JH; ctx.KidsJH = JH;
  vm.createContext(ctx); vm.runInContext(SRC + '\nthis.api = { j1DoneRecord, j1Done, j1Note };', ctx); return ctx.api;
}
function fakeJH() {   // 同 sync.js KidsJH：只收 jen 的 id，寫 kids_done.tb
  const done = {}, puts = [];
  return { done, puts, put(sub, sec, id, val) { if (sub !== 'en' || sec !== 'tb' || !/-g[7-9][ab]-/.test(id)) return false; puts.push(id + '=' + val); Object.assign(done, KC.record({ tb: done }, 'tb', id, val, Date.now()).tb); return true; },
    get: () => JSON.parse(JSON.stringify(done)) };
}
{
  // 沒有 KidsJH（舊 syncmerge／sync.js）→ 原本只存本機
  const st = new Map(), A = boot(st, null);
  A.j1DoneRecord('en-g7a-u2', 90);
  ok(JSON.parse(st.get('ke_settings')).j1done.tb['en-g7a-u2'].best === 90 && A.j1Done()['en-g7a-u2'].best === 90 && /這台裝置/.test(A.j1Note()), 'no KidsJH → ke_settings.j1done fallback, no throw');
}
{
  // 有 KidsJH：載入時把 ke_settings.j1done 搬進去（只補沒有／較低的），舊資料不刪；之後寫入走 put、讀走 get
  const st = new Map([['ke_settings', JSON.stringify({ rate: 1, j1done: { tb: { 'en-g7a-u1': { best: 80, last: 60, at: 5 }, 'en-g7a-m1': { best: 50, last: 50, at: 6 }, 'en-g7a-u3': { best: 40, last: 40, at: 7 } } } })]]);
  const J = fakeJH(); J.done['en-g7a-m1'] = { best: 95, last: 95, at: 9 }; J.done['en-g7a-u3'] = { best: 30, last: 30, at: 9 };
  const A = boot(st, J);
  ok(J.puts.sort().join() === 'en-g7a-u1=80,en-g7a-u3=40' && J.done['en-g7a-m1'].best === 95 && J.done['en-g7a-u3'].best === 40, 'adopt: puts missing/lower ones only ' + J.puts);
  ok(JSON.parse(st.get('ke_settings')).j1done.tb['en-g7a-u1'].best === 80, 'adopt: old ke_settings.j1done kept');
  boot(st, J); ok(J.puts.length === 2, 'adopt again (reload) → no re-put (做過幾次 not bumped twice)');
  A.j1DoneRecord('en-g7a-u5', 77);
  ok(J.done['en-g7a-u5'].best === 77 && !JSON.parse(st.get('ke_settings')).j1done.tb['en-g7a-u5'] && A.j1Done()['en-g7a-u5'].best === 77 && A.j1Done()['en-g7a-m1'].best === 95 && /同步/.test(A.j1Note()), 'with KidsJH → put into kids_done, get for best, not into ke_settings');
}
{
  // KidsJH 拒收（put 回 false）或丟錯 → 退回本機，不報錯
  const st = new Map(), A = boot(st, { put() { throw new Error('x'); }, get() { throw new Error('y'); } });
  A.j1DoneRecord('en-g7a-u6', 66);
  ok(JSON.parse(st.get('ke_settings')).j1done.tb['en-g7a-u6'].best === 66 && A.j1Done()['en-g7a-u6'].best === 66, 'KidsJH throws → local fallback, no throw');
}

console.log(fail ? `✗ j1-done-jh: ${pass} passed, ${fail} failed` : `j1-done-jh: ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
