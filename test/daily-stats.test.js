// daily-stats.test.js — 家長頁每日學習紀錄（kids-daily.js、syncmerge.js 的 dd）：node test/daily-stats.test.js
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), KD = require(path.join(root, 'kids-daily.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL', m); } };
const same = (a, b) => SM.canon(a) === SM.canon(b);
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const NOW = Date.UTC(2026, 10, 20, 4);   // 2026-11-20 12:00 台北
const DAY = 864e5, day = n => SM.ddDay(NOW - n * DAY), today = SM.ddDay(NOW);
const add = (dd, dev, t, code, right, times) => { for (let i = 0; i < (times || 1); i++) dd = SM.ddAdd(dd, dev, t, code, right); return dd; };
const view = o => KD.view(Object.assign({ today, ev: {} }, o));

// ---------- 同一天多科累加 ----------
{
  let d = {};
  d = add(d, 'iPad', NOW, 'e', true, 3); d = add(d, 'iPad', NOW, 'e', false, 2); d = add(d, 'iPad', NOW, 'm', true, 4); d = add(d, 'iPad', NOW, 'n', false);
  ok(same(SM.ddSum(d)[today], { e: [5, 3], m: [4, 4], n: [1, 0] }), 'same day, several subjects add up: ' + JSON.stringify(d));
  ok(typeof d.iPad === 'string' && /^\d{6}e5,2m4n1,1$/.test(d.iPad), 'compact format: ' + d.iPad);
  const r = view({ dd: d }).rows[0];
  ok(r.day === today && r.n === 10 && r.pct === 70 && r.subj.map(s => s.name + s.n).join() === '英文5,數學4,自然1', 'row: total, %, subjects in order, no empty subjects ' + JSON.stringify(r));
  ok(same(r.subj.map(s => s.pct), [60, 100, 0]), 'per-subject %');
}
// ---------- 國中國文（JH_CHINESE_SPEC §6，12-03）：記在國語 c＋子代碼 l；家長報表國語拆出「其中國文 N 題」；清單不列 ----------
{
  let d = add({}, 'iPad', NOW, 'c', true, 5); d = add(d, 'iPad', NOW, 'c', false, 2); d = add(d, 'iPad', NOW, 'l', true, 4);
  const v = view({ dd: d }), zh = v.rows[0].subj[0];
  ok(v.rows[0].n === 7 && zh.name === '國語' && zh.n === 7 && zh.jc === 4, 'jc counted inside 國語, l only splits: ' + JSON.stringify(zh));
  ok(KD.cardHtml(v, today).includes('國語 7 題（其中國文 4 題）'), 'daily card shows 其中國文 N 題');
  const w = KD.week(v, today);
  ok(w.n === 7 && w.subj[0].jc === 4 && KD.weekHtml(w, null).includes('（其中國文 4 題）'), 'week report shows 其中國文 N 題');
  ok(!view({ dd: add({}, 'iPad', NOW, 'c', true, 3) }).rows[0].subj[0].jc && !KD.cardHtml(view({ dd: add({}, 'iPad', NOW, 'c', true, 3) }), today).includes('其中國文'), 'no l → no 國文 line');
  ok(!KD.checkDay(SM.ddSum(d)[today], 0, KD.GOAL_DEF, null, today).rows.some(r => /國文/.test(r.name)), 'daily checklist does not list 國文 by default');
}
// ---------- 台北時間跨日 ----------
{
  const t2359 = Date.UTC(2026, 10, 19, 15, 59), t0001 = Date.UTC(2026, 10, 19, 16, 1);   // 11/19 23:59、11/20 00:01（台北）
  ok(SM.ddDay(t2359) === '261119' && SM.ddDay(t0001) === '261120', 'Taipei date boundary');
  let d = SM.ddAdd({}, 'x', t2359, 'e', true); d = SM.ddAdd(d, 'x', t0001, 'e', false);
  ok(d.x === '261119e1;261120e1,1', 'two sides of midnight are two days: ' + d.x);
  const v = KD.view({ dd: d, today: '261120', ev: {} }).rows;
  ok(v.length === 2 && v[0].day === '261120' && v[1].day === '261119', 'newest first');
  ok(KD.cardHtml(v.length && { rows: v }, '261120').includes('11/20（五）'), 'date label with weekday (2026-11-20 is Friday)');
}
// ---------- 三台合併、交換律、結合律、冪等、重複同步 ----------
{
  let a = {}, b = {}, c = {};
  a = add(a, 'iPad', NOW, 'e', true, 30); b = add(b, 'pc', NOW, 'e', false, 5); b = add(b, 'pc', NOW, 'm', true, 18); c = add(c, 'mom', NOW, 'n', true, 10); c = add(c, 'mom', NOW - DAY, 'e', true, 2);
  const m = SM.mergeDd(SM.mergeDd(a, b, NOW), c, NOW);
  ok(same(SM.ddSum(m)[today], { e: [35, 30], m: [18, 18], n: [10, 10] }) && same(SM.ddSum(m)[day(1)], { e: [2, 2] }), 'three devices add up on display');
  ok(same(m, SM.mergeDd(a, SM.mergeDd(c, b, NOW), NOW)) && same(m, SM.mergeDd(SM.mergeDd(c, a, NOW), b, NOW)), 'commutative, associative');
  ok(same(SM.mergeDd(m, m, NOW), m) && same(SM.mergeDd(m, a, NOW), m) && same(SM.mergeDd(a, m, NOW), m), 'idempotent: merging again changes nothing');
  ok(same(SM.normDd(m, NOW), m), 'normalize is stable');
  // 同一台的新舊版本：取大、不是加總
  const a2 = add(a, 'iPad', NOW, 'e', false, 2), mm = SM.mergeDd(SM.mergeDd(m, a2, NOW), a, NOW);
  ok(same(SM.ddSum(mm)[today].e, [37, 30]), 'same device: newer copy wins, old copy never adds');
  // 亂數：每台裝置的版本是遞增的，任何順序、重複合併結果都一樣
  let seed = 7; const rnd = n => (seed = (seed * 16807) % 2147483647) % n;
  const devs = ['a', 'b', 'c'], snaps = [];
  devs.forEach(dev => { let x = {}; for (let i = 0; i < 40; i++) { x = SM.ddAdd(x, dev, NOW - rnd(5) * DAY, 'emcsnh'[rnd(6)], rnd(2) === 0); if (i % 8 === 0) snaps.push(x); } snaps.push(x); });
  const fold = l => l.reduce((p, q) => SM.mergeDd(p, q, NOW), {}), ref = fold(snaps);
  let okAll = true;
  for (let i = 0; i < 25; i++) { const l = snaps.slice(); for (let j = l.length - 1; j > 0; j--) { const k = rnd(j + 1); [l[j], l[k]] = [l[k], l[j]]; } if (!same(fold(l.concat(l.slice(0, 5))), ref)) okAll = false; }
  ok(okAll, 'random order + repeats converge');
}
// ---------- 同步文件：端到端（syncOnce）、重複同步不重複算、舊版文件 ----------
(async () => {
  const dayNow = Date.now();
  let etag = 1, remote = { doc: { v: 8, log: [], cut: 0, agg: {}, learned: {}, mistakes: {} }, etag: 'e1' };   // 線上是 v8 文件
  const io = local => ({
    get: async () => JSON.parse(JSON.stringify(remote)),
    put: async (c, d, et) => { if (et !== remote.etag) return { conflict: true }; remote = { doc: JSON.parse(JSON.stringify(d)), etag: 'e' + (++etag) }; return {}; },
    readLocal: () => local.d, writeLocal: d => { local.d = d; }
  });
  const dev = (id, n) => ({ d: { dd: add({}, id, dayNow, 'e', true, n) } });
  const A = dev('iPad', 3), B = dev('pc', 4), C = dev('mom', 5);
  for (const L of [A, B, C, A, B, C]) await SM.syncOnce(io(L), 'X');
  const sum = L => SM.ddSum(L.d.dd)[SM.ddDay(dayNow)];
  ok(remote.doc.v === SM.VERSION && SM.VERSION === 9 && same(sum(A), { e: [12, 12] }) && same(sum(B), sum(A)) && same(sum(C), sum(A)), 'three devices via syncOnce: total 12 on every device, doc v9');
  const et0 = remote.etag;
  for (const L of [A, B, C, A]) { const r = await SM.syncOnce(io(L), 'X'); ok(r.ok && r.puts === 0, 'second sync: nothing to upload'); }
  ok(remote.etag === et0 && same(sum(A), { e: [12, 12] }), 'syncing again does not change the numbers');
  A.d.dd = add(A.d.dd, 'iPad', dayNow, 'm', false, 2);
  await SM.syncOnce(io(A), 'X'); await SM.syncOnce(io(B), 'X');
  ok(same(sum(B), { e: [12, 12], m: [2, 0] }), 'new answers reach the other device');
  // 舊版（v8）裝置：看不懂 dd，PUT 回去少了它 → 新版下次同步從本機補回，數字不變
  remote = { doc: Object.assign({}, remote.doc, { v: 8 }), etag: 'e' + (++etag) }; delete remote.doc.dd;
  const r = await SM.syncOnce(io(A), 'X');
  ok(r.ok && r.puts === 1 && same(sum(A), { e: [12, 12], m: [2, 0] }) && same(SM.ddSum(remote.doc.dd)[SM.ddDay(dayNow)], sum(A)), 'v8 device wipes dd from the doc → next v9 sync restores it');
  // 別的欄位不受影響、舊文件升級
  const v8 = SM.normalize({ v: 8, log: [], mm: { 'social:u1': { unlocked: 2 } } });
  ok(v8.v === 9 && same(v8.dd, {}) && v8.mm['social:u1'].unlocked === 2, 'old doc → v9 with empty dd');
  ok(same(SM.normalize({ dd: 'garbage' }).dd, {}) && same(SM.normDd({ 'bad id!': 'x', ok: 'zzz;261120e1,1'.replace('261120', SM.ddDay(dayNow)) }, dayNow), { ok: SM.ddDay(dayNow) + 'e1,1' }), 'garbage dropped');
  ok(same(SM.normDd({ x: SM.ddDay(dayNow) + 'e5,9' }, dayNow), { x: SM.ddDay(dayNow) + 'e5,5' }), 'wrong never exceeds n');

  // ---------- 超過 90 天清掉 ----------
  {
    const old = NOW - 90 * DAY, edge = NOW - 89 * DAY;
    let d = SM.ddAdd({}, 'x', edge, 'e', true);
    d.x = SM.ddDay(old) + 'e9,9;' + d.x;
    const n = SM.normDd(d, NOW);
    ok(n.x === SM.ddDay(edge) + 'e1', '90th day back stays, 91st is gone: ' + n.x);
    ok(!SM.ddAdd({ x: SM.ddDay(old) + 'e9' }, 'x', NOW, 'e', true).x.includes(SM.ddDay(old)), 'recording prunes old days');
    ok(same(SM.normDd({ x: SM.ddDay(old) + 'e9,9' }, NOW), {}), 'device with only old days disappears');
  }
  // ---------- 大小 ----------
  {
    // 舊情境：iPad 天天 5 科、各 20～30 題，電腦每週一天 2 科 → 90 天都在
    let dd = {}; const ipad = [], pc = [];
    for (let i = 0; i < 90; i++) { ipad.push(SM.ddDay(NOW - i * DAY) + 'c20,3e60,10m30,5n30,5s30,5'); if (i % 7 === 0) pc.push(SM.ddDay(NOW - i * DAY) + 'e30,5m18,3'); }
    dd = { d0abcdefgh12345: ipad.reverse().join(';'), d0abcdefgh54321: pc.reverse().join(';') };
    const n = SM.normDd(dd, NOW), b = SM.bytes(n);
    ok(same(Object.keys(SM.ddSum(n)).length, 90) && b <= SM.DD_MAX, 'realistic heavy use keeps all 90 days: ' + b + ' B');
    console.log('daily stats doc size: 90 天 iPad 5 科＋電腦每週一天 ' + b + ' B（上限 ' + SM.DD_MAX + ' B）');
    // 2026-11-09 清單天天做滿五項（英文 100 含句型片語、數學 30 含乘法異分母＋別的數學、閱讀 2 篇、歷史 1 話、地理 1 組）＋電腦每週一天：
    // 上限 DD_MAX 不放寬 → 最舊的幾天先丟；最新的天一定在，家長頁預設看的 14 天、每日完成紀錄一定都在
    // 2026-12-02 多財商：每天 i10,1（10 題、錯 1）＋k1（1 單元）→ 留的天數從 60 多降到 55 以上（FINANCE_SPEC §5-1，開發方定案：門檻 60 → 55，上限不放寬）
    const full5 = []; for (let i = 0; i < 90; i++) full5.push(SM.ddDay(NOW - i * DAY) + 'c12,2d20e100,10f10g10,2h5,1i10,1j30k1m40,6o2p10u20v1w1');   // 11/24 起多 d（單字），英文照 100 題算（偏大）
    const nf = SM.normDd({ d0abcdefgh12345: full5.reverse().join(';'), d0abcdefgh54321: pc.slice().join(';') }, NOW), kf = Object.keys(SM.ddSum(nf)).sort();
    ok(SM.bytes(nf) <= SM.DD_MAX && kf.length >= 55 && kf[kf.length - 1] === today && kf.length >= 14, 'full checklist every day (with 財商): cap kept, ' + kf.length + ' newest days stay');
    console.log('daily stats checklist: 五項天天做滿＋電腦每週一天 → 留 ' + kf.length + ' 天（' + SM.bytes(nf) + ' B，上限 ' + SM.DD_MAX + ' B 不放寬）');
    // 最壞：90 天、5 台、8 個代碼全部封頂 → 上限內，留最新的；合併順序不影響
    const full = {}; for (let k = 0; k < 5; k++) { const s = []; for (let i = 0; i < 90; i++) s.push(SM.ddDay(NOW - i * DAY) + 'emcsnhao'.split('').map(c => c + '9999,9999').join('')); full['d' + k + 'abcdefgh12345'] = s.reverse().join(';'); }
    const f = SM.normDd(full, NOW), fb = SM.bytes(f), kept = Object.keys(SM.ddSum(f)).sort();
    ok(fb <= SM.DD_MAX && kept[kept.length - 1] === today && kept.length >= 5, 'worst case stays under the cap, keeps newest days: ' + fb + ' B, ' + kept.length + ' days');
    const parts = Object.keys(full).map(k => ({ [k]: full[k] })), fwd = parts.reduce((p, q) => SM.mergeDd(p, q, NOW), {}), bak = parts.slice().reverse().reduce((p, q) => SM.mergeDd(p, q, NOW), {});
    ok(same(fwd, bak) && same(fwd, f), 'cap does not break merge order');
    ok(same(SM.normDd({ d: SM.ddDay(NOW) + 'e99999,99999' }, NOW), { d: SM.ddDay(NOW) + 'e9999,9999' }), 'counter capped');
  }
  // ---------- 空資料、斷日、併行 ----------
  {
    ok(same(view({ dd: {} }).rows, []) && KD.cardHtml(view({ dd: {} }), today).includes('還沒有紀錄'), 'empty');
    ok(same(view({ dd: null, log: null, ev: null }).rows, []), 'null inputs');
    let d = {}; [0, 1, 5, 6].forEach(n => { d = SM.ddAdd(d, 'x', NOW - n * DAY, 'e', true); });
    d = SM.ddAdd(d, 'x', NOW - 8 * DAY, 'e', true);
    const r = view({ dd: d }).rows;
    ok(r.map(x => x.gap ? x.from + '-' + x.to : x.day).join() === [today, day(1), day(4) + '-' + day(2), day(5), day(6), day(7) + '-' + day(7), day(8)].join(), 'gaps merged: ' + JSON.stringify(r.map(x => x.gap ? x.from + '-' + x.to : x.day)));
    const h = KD.cardHtml({ rows: r }, today);
    ok(h.includes(`${day(4).slice(2, 4)}/${day(4).slice(4)}～${day(2).slice(2, 4)}/${day(2).slice(4)} 沒有練習`) && (h.match(/dl-gap/g) || []).length === 2, 'several days → one line');
    ok(h.includes(`${day(7).slice(2, 4)}/${day(7).slice(4)} 沒有練習`), 'single day gap');
    // 今天還沒做
    const y = SM.ddAdd({}, 'x', NOW - DAY, 'e', true), r0 = view({ dd: y }).rows;
    ok(r0[0].gap && r0[0].from === today && KD.cardHtml({ rows: r0 }, today).includes('今天還沒練習'), 'today not practiced yet');
    const y3 = SM.ddAdd({}, 'x', NOW - 3 * DAY, 'e', true), r3 = view({ dd: y3 }).rows;
    ok(r3[0].gap && r3[0].from === day(2) && r3[0].to === today, 'days up to today merged');
    // 14 天外收進「展開全部」；未來日期不顯示
    let far = {}; for (const n of [0, 5, 20, 40]) far = SM.ddAdd(far, 'x', NOW - n * DAY, 'e', true);
    far = SM.mergeDd(far, { x: SM.ddDay(NOW + 3 * DAY) + 'e1' }, NOW);
    const vf = view({ dd: far }), hf = KD.cardHtml(vf, today), split = hf.slice(hf.indexOf('id="dlBox"')).split('<details id="dlMore"');
    ok(vf.rows[0].day === today && split.length === 2 && split[0].includes(`data-day="${day(5)}"`) && !split[0].includes(`data-day="${day(20)}"`) && split[1].includes(`data-day="${day(40)}"`), 'older than 14 days folded; future dates ignored');
    ok(!hf.includes('<details id="dlMore" open') && KD.cardHtml(vf, today, true).includes('<details id="dlMore" open'), 'expanded state kept');
  }
  // ---------- 開放題 ----------
  {
    let d = add({}, 'x', NOW, 'c', true, 3); d = add(d, 'x', NOW, 'c', false, 1); d = SM.ddAdd(d, 'x', NOW, 'o', false);
    const r = view({ dd: d }).rows[0];
    ok(r.n === 5 && r.den === 4 && r.pct === 75 && r.subj[0].name === '國語' && r.subj[0].n === 5 && r.subj[0].pct === 75, 'open question counts in total, not in %');
    const only = view({ dd: SM.ddAdd({}, 'x', NOW, 'o', false) }).rows[0], h = KD.cardHtml({ rows: [only] }, today);
    ok(only.n === 1 && only.pct == null && !/答對 \d/.test(h) && h.includes('國語 1 題'), 'only open questions: no % shown');
  }
  // ---------- 舊紀錄回填 ----------
  {
    const L = (t, right) => ({ t, ok: right ? 1 : 0, id: 'q', m: 'words' }), lanT = Date.UTC(2026, 10, 3, 4);   // 上線日 11/03 12:00 台北
    const lanDay = SM.ddDay(lanT), T = Date.UTC(2026, 10, 4, 4), td = SM.ddDay(T);
    ok(lanDay === KD.START, 'launch date constant');
    const log = [L(lanT - 3 * DAY, 1), L(lanT - 3 * DAY, 0), L(lanT - 3 * DAY, 1), L(lanT, 1), L(lanT, 1), L(T, 1)];
    // 上線日：ke_log 2 題、計數 1 題（上線後做的）→ 取較大，不相加；隔天起只看計數，不看 ke_log
    let dd = SM.ddAdd({}, 'x', lanT, 'e', true); dd = SM.ddAdd(dd, 'x', T, 'e', true); dd = SM.ddAdd(dd, 'x', T, 'e', true);
    const rows = KD.view({ dd, log, today: td, ev: {} }).rows, by = {}; rows.forEach(r => { if (r.day) by[r.day] = r; });
    ok(by[td].n === 2 && by[lanDay].n === 2 && by[SM.ddDay(lanT - 3 * DAY)].n === 3 && by[SM.ddDay(lanT - 3 * DAY)].pct === 67, 'ke_log backfills before launch, launch day takes the larger, later days use counters only ' + JSON.stringify(by));
    ok(same(by[SM.ddDay(lanT - 3 * DAY)].subj.map(s => s.name), ['英文']), 'backfill is English');
    const gap = rows.find(r => r.gap);
    ok(gap && gap.pre === 1 && KD.cardHtml({ rows }, td).includes('沒有紀錄') && !/dl-gap">[^<]*沒有練習/.test(KD.cardHtml({ rows }, td)), 'days before launch say 沒有紀錄, not 沒有練習');
    // 超過 90 天的 ke_log 不顯示
    const r90 = KD.view({ dd: {}, log: [L(lanT - 200 * DAY, 1), L(lanT - 10 * DAY, 1)], today: lanDay, ev: {} }).rows;
    ok(r90[r90.length - 1].day === SM.ddDay(lanT - 10 * DAY), 'ke_log older than 90 days ignored');
    // 其他科：只知道有練
    const ev = KD.evidence({
      seen: { social: { d: ['2026-10-30'] } }, mk: { math: { 'a': { t: lanT - 2 * DAY, u: lanT - 2 * DAY } } }, mm: { 'science:n1': { lastPassAt: lanT - 5 * DAY, passedAt: { 1: lanT - 5 * DAY } }, '_demo': { lastPassAt: lanT - 6 * DAY } },
      done: { ai: { p: lanT - 7 * DAY }, zh: { L: lanT - 8 * DAY } }, exam: { 'social:u1': { at: lanT - 9 * DAY }, _seen: { science: { k: lanT - 11 * DAY } } }, zhRead: { a1: { at: lanT - 12 * DAY } }
    }, SM.ddDay);
    const rv = KD.view({ dd: {}, log: [], today: lanDay, ev }).rows, note = {}; rv.forEach(r => { if (r.day) note[r.day] = r.noted.join(); });
    ok(note['261030'].includes('社會') && note[SM.ddDay(lanT - 5 * DAY)] === '自然' && note[SM.ddDay(lanT - 7 * DAY)] === 'AI' && note[SM.ddDay(lanT - 8 * DAY)] === '國語' && note[SM.ddDay(lanT - 11 * DAY)] === '自然' && note[SM.ddDay(lanT - 12 * DAY)] === '國語' && !note[SM.ddDay(lanT - 6 * DAY)], 'practice days from timestamps: ' + JSON.stringify(note));
    const hv = KD.cardHtml({ rows: rv }, lanDay);
    ok(hv.includes('有練習（題數未記錄）') && !/社會 \d+ 題/.test(hv) && hv.includes('其他科從 11/03 開始統計'), 'no made-up numbers; note about the start date');
    // 上線之後的日子，只有證據沒計數 → 不顯示（計數才算數）
    ok(KD.view({ dd: {}, log: [], today: '261110', ev: { 261105: { social: 1 } } }).rows.length === 0, 'evidence only used up to launch day');
    // 同一天有英文題數也有別科證據
    const mix = KD.view({ dd: {}, log: [L(lanT - 3 * DAY, 1)], today: lanDay, ev: { [SM.ddDay(lanT - 3 * DAY)]: { english: 1, math: 1 } } }).rows.find(r => r.day);
    ok(mix.n === 1 && same(mix.noted, ['數學']), 'counted subject is not also noted');
  }
  // ---------- 每日進度清單 ----------
  {
    // G＝11/09～11/23 的預設（下面的舊測試照它判）；G3＝11/24 起的預設（第 10 個＝單字）
    const G = KD.GOAL_V2D, G3 = KD.GOAL_V3D, G4 = KD.GOAL_DEF, OLD = [60, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1], chk = (d, reads, goal) => KD.checkDay(d, reads, goal || OLD);
    ok(same(G, [100, 30, 2, 30, 10, 20, 10, 1, 1, 0, 1]) && KD.GOAL_V2 === '261109', 'default goals 11/09～11/23: 英文 100（句型 30、片語 10）、數學 30（乘法 20、異分母 10）、閱讀 2、歷史 1、地理 1');
    ok(same(G3, [30, 30, 2, 5, 5, 20, 10, 1, 1, 20, 1]) && KD.GOAL_V3 === '261124', 'default goals 11/24～11/30: 英文 30（單字 20、句型 5、片語 5）、數學 30（乘法 20、異分母 10）、閱讀 2、歷史 1、地理 1');
    ok(same(G4, [30, 20, 2, 5, 5, 10, 10, 1, 1, 20, 1]) && KD.GOAL_V4 === '261201', 'default goals from 12/01: 數學 20（乘法 10、異分母 10），其他同 11/24');
    // ---------- 舊規則（11/08 以前的日子、或數學子目標都設 0）：計數與折算：答錯也算；快算 3 題折 1 題 ----------
    let dd = add({}, 'iPad', NOW, 'e', false, 12); dd = add(dd, 'iPad', NOW, 'm', true, 10); dd = add(dd, 'iPad', NOW, 'x', false, 8);
    let c = chk(SM.ddSum(dd)[today], 0);
    ok(c.rows[0].n === 12 && c.rows[0].left === 48 && !c.rows[0].done, 'wrong answers count');
    ok(c.rows[1].n === 12 && c.rows[1].raw === 18 && c.rows[1].left === 18 && c.rows[1].mx === 8, 'old days: multiply 3→1: 10 + floor(8/3) = 12; raw 18 ' + JSON.stringify(c.rows[1]));
    ok(c.rows[2].n === 0 && !c.rows[2].done && c.doneN === 0 && !c.allDone && c.total === 3, 'old days: 3 items, reading not done');
    let a3 = {}, b3 = {}, c3 = {}; a3 = add(a3, 'a', NOW, 'x', true, 2); b3 = add(b3, 'b', NOW, 'x', true, 2); c3 = add(c3, 'c', NOW, 'x', true, 2); a3 = add(a3, 'a', NOW, 'e', true, 20); b3 = add(b3, 'b', NOW, 'e', true, 20); c3 = add(c3, 'c', NOW, 'e', true, 20);
    const m3 = [a3, b3, c3].reduce((p, q) => SM.mergeDd(p, q, NOW), {}), cm = chk(SM.ddSum(SM.mergeDd(m3, a3, NOW))[today], 0);
    ok(cm.rows[1].n === 2 && cm.rows[0].n === 60 && cm.rows[0].done && !cm.rows[0].over, 'three devices: sum first, then convert; 60/60 done, not over; repeated merge unchanged');
    ok(view({ dd }).rows[0].subj.find(s => s.name === '數學').n === 18, 'math row shows raw count including old multiply');
    const t0 = Date.UTC(2026, 10, 19, 15, 59), t1 = Date.UTC(2026, 10, 19, 16, 1); let dn = add({}, 'x', t0, 'e', true, 60);
    ok(chk(SM.ddSum(dn)['261119'], 0).rows[0].done && !chk(SM.ddSum(dn)['261120'], 0).rows[0].done && chk(SM.ddSum(dn)['261120'], 0).rows[0].n === 0, 'new Taipei day starts at 0');
    dn = SM.ddAdd(dn, 'x', t1, 'e', true); ok(chk(SM.ddSum(dn)['261120'], 0).rows[0].n === 1 && chk(SM.ddSum(dn)['261119'], 0).rows[0].n === 60, '00:01 counts on the new day; 23:59 stays');
    const ov = chk({ e: [85, 80], m: [30, 30] }, 2);
    ok(ov.rows[0].over && ov.rows[0].done && !ov.rows[1].over && ov.rows[2].over && ov.allDone, 'over target flagged');
    ok(chk(SM.ddSum(add({}, 'x', t0, 'e', true, 85))['261120'], 0).rows[0].n === 0, 'extra does not carry over');

    // ---------- 英文子目標：句型 j、片語 p（同一題也記 e；j、p 只記題數）----------
    let sd = {}; for (let i = 0; i < 25; i++) { sd = SM.ddAdd(sd, 'iPad', NOW, 'e', i > 0); sd = SM.ddAdd(sd, 'iPad', NOW, 'j', true); }
    for (let i = 0; i < 10; i++) { sd = SM.ddAdd(sd, 'iPad', NOW, 'e', true); sd = SM.ddAdd(sd, 'iPad', NOW, 'p', true); }
    sd = add(sd, 'iPad', NOW, 'e', true, 37);
    ok(/^\d{6}e72,1j25p10$/.test(sd.iPad), 'compact: e72,1j25p10 ' + sd.iPad);
    let cs = KD.checkDay(SM.ddSum(sd)[today], 0, G), en = cs.rows[0];
    ok(en.n === 72 && en.goal === 100 && !en.done && en.subs.length === 2 && en.subs[0].n === 25 && en.subs[0].goal === 30 && !en.subs[0].done && en.subs[1].n === 10 && en.subs[1].done, 'english 72/100, 句型 25/30, 片語 10/10 ✓ ' + JSON.stringify(en.subs));
    ok(en.left === 28 && en.subLeft === 5 && /#learn\/patterns\/go$/.test(en.href) && /#learn\/phrases\/go$/.test(en.subs[1].href), 'left = max(100-72, sub left); row goes to the unmet sub ' + en.href);
    ok(cs.total === 5 && cs.rows.map(r => r.key).join() === 'e,m,r,h,g', 'five items from 11/09');
    const full = { e: [100, 100], j: [29, 29], p: [10, 10], m: [30, 30], u: [20, 20], f: [10, 10], v: [1, 1], w: [1, 1] };
    cs = KD.checkDay(full, 2, G);
    ok(!cs.rows[0].done && cs.rows[0].left === 1 && !cs.allDone && cs.doneN === 4, '100/100 but 句型 29/30 → english not done, 1 left');
    cs = KD.checkDay(Object.assign({}, full, { j: [30, 30], e: [101, 101] }), 2, G);
    ok(cs.rows[0].done && cs.allDone && KD.checkText(cs).startsWith('✓ 全部完成 5/5'), 'all reached → all done ' + KD.checkText(cs));
    cs = KD.checkDay({ e: [100, 100], j: [80, 80] }, 2, G);
    ok(!cs.rows[0].done && cs.rows[0].subs[1].n === 0 && cs.rows[0].left === 10, 'lots of 句型 does not cover 片語');
    ok(KD.checkDay({ e: [40, 40] }, 0, [40, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1]).rows[0].done && !KD.checkDay({ e: [40, 40] }, 0, [40, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1]).rows[0].subs.length, 'sub goal 0 = not set');
    // ---------- 英文子目標「單字」d（2026-11-24；同一題也記 e，只記題數）----------
    let wd = {}; for (let i = 0; i < 12; i++) { wd = SM.ddAdd(wd, 'iPad', NOW, 'e', i > 0); wd = SM.ddAdd(wd, 'iPad', NOW, 'd', true); }
    for (let i = 0; i < 5; i++) { wd = SM.ddAdd(wd, 'iPad', NOW, 'e', true); wd = SM.ddAdd(wd, 'iPad', NOW, 'j', true); }
    ok(/^\d{6}d12e17,1j5$/.test(wd.iPad), 'compact: d12e17,1j5 ' + wd.iPad);
    en = KD.checkDay(SM.ddSum(wd)[today], 0, G3).rows[0];
    ok(en.n === 17 && en.goal === 30 && !en.done && en.subs.map(s => s.name + s.n + '/' + s.goal + (s.done ? '✓' : '')).join() === '單字12/20,句型5/5✓,片語0/5' && en.left === 13 && en.subLeft === 13 && /#learn\/words\/go$/.test(en.href), 'english 17/30: 單字 12/20、句型 5/5 ✓、片語 0/5 → goes to word practice ' + JSON.stringify(en.subs));
    ok(!KD.checkDay({ e: [40, 40], j: [5, 5], p: [5, 5], d: [19, 19] }, 0, G3).rows[0].done && KD.checkDay({ e: [30, 30], j: [5, 5], p: [5, 5], d: [20, 20] }, 0, G3).rows[0].done, '單字 19/20 → not done; 20＋5＋5 → english ✓');
    ok(!KD.checkDay({ e: [60, 60], j: [30, 30], p: [30, 30] }, 0, G3).rows[0].done && KD.checkDay({ e: [100, 100], j: [30, 30], p: [10, 10], d: [99, 99] }, 0, G).rows[0].done && !KD.checkDay({ e: [100, 100], d: [99, 99] }, 0, G).rows[0].subs.some(s => s.key === 'word'), 'lots of 句型片語 do not cover 單字; days before 11/24 have no 單字 sub-goal');
    const tw = KD.checkText(KD.checkDay({ e: [22, 20], d: [12, 12], j: [5, 5], p: [5, 5] }, 0, G3));
    ok(tw.startsWith('完成 0/5 項：英文 22/30（單字 12/20、句型 5/5 ✓、片語 5/5 ✓）'), 'parent label with 單字 ' + tw);
    // 2026-11-24 第六列「英文閱讀 1 篇」：代碼 b（english-reading 第一次完成一篇 finish('er')），目標固定 1、k＝english（學習島港口）、不算英文題數；11/24 以前、沒給 day 不列
    { const cb = d => KD.checkDay({ e: [30, 30], j: [5, 5], p: [5, 5], d: [20, 20], b: [1, 1] }, 0, G3, null, d), r24 = cb('261124').rows, rb = r24.find(r => r.key === 'b');
      ok(r24.length === 6 && rb === r24[5] && rb.k === 'english' && rb.name === '📖 英文閱讀' && rb.goal === 1 && rb.n === 1 && rb.done && rb.unit === '篇' && rb.href === 'english-reading/index.html' && r24[0].n === 30, 'english reading row from 11/24: b 1/1 ✓, own href, english still 30 ' + JSON.stringify(rb));
      ok(cb('261123').rows.length === 5 && cb().rows.length === 5 && !KD.checkDay({ e: [30, 30], d: [20, 20], j: [5, 5], p: [5, 5] }, 0, G3, null, '261124').rows.find(r => r.key === 'b').done, 'before 11/24 / no day → no row; no b → not done');
      const tb = KD.checkText(KD.checkDay({ e: [22, 20], d: [12, 12], j: [5, 5], p: [5, 5] }, 0, G3, null, '261124'));
      ok(tb.startsWith('完成 0/6 項：英文 22/30') && tb.endsWith('、地理 0/1、📖 英文閱讀 0/1'), 'parent label lists 英文閱讀 last: ' + tb);
      const ddb = SM.ddAdd({}, 'iPad', NOW, 'b', true); ok(SM.ddSum(ddb)[today].b[0] === 1 && (view({ dd: ddb }).rows[0].subj || []).length === 0, 'b is counted for the list only, not as an english question'); }
    ok(KD.checkDay({ e: [30, 30], j: [5, 5], p: [5, 5], d: [3, 3] }, 0, G3, { d: true }).rows[0].done &&KD.fullOf({ left: { e: 5, d: 0, j: 3, p: 3 } }).d === true && KD.fullOf({ left: { e: 5, d: 2 } }).d === false, '單字 all learned (kids_daily_left d 0) → that sub-goal done');
    const sA = SM.ddAdd(SM.ddAdd({}, 'a', NOW, 'e', true), 'a', NOW, 'j', true), sB = SM.ddAdd(SM.ddAdd({}, 'b', NOW, 'e', true), 'b', NOW, 'j', true);
    ok(same(SM.ddSum(SM.mergeDd(sA, sB, NOW))[today], { e: [2, 2], j: [2, 2] }) && same(view({ dd: SM.mergeDd(sA, sB, NOW) }).rows[0].subj.map(s => s.name + s.n), ['英文2']), 'j merges across devices; parent row does not list j as a subject');

    // ---------- 數學子目標（2026-11-09 家長定）：數學 30＝乘法快算（兩位×兩位，代碼 u）20＋異分母加減（f）10；其他數學題（m）不算清單 ----------
    let md = add({}, 'iPad', NOW, 'm', true, 40);   // 單元練習、錯題、紙本、年級題、九九：只記 m
    cs = KD.checkDay(SM.ddSum(md)[today], 0, G);
    ok(cs.rows[1].n === 0 && !cs.rows[1].done && cs.rows[1].left === 30, 'other math questions do not count for the list');
    for (let i = 0; i < 20; i++) { md = SM.ddAdd(md, 'iPad', NOW, 'm', i > 1); md = SM.ddAdd(md, 'iPad', NOW, 'u', true); }
    cs = KD.checkDay(SM.ddSum(md)[today], 0, G); let ma = cs.rows[1];
    ok(ma.n === 20 && !ma.done && ma.subs[0].done && ma.subs[1].n === 0 && ma.left === 10 && /#s\/math\/fracadd$/.test(ma.href), '乘法 20/20 ✓, 異分母 0/10 → not done, goes to fracadd ' + JSON.stringify(ma));
    ok(view({ dd: md }).rows[0].subj.find(s => s.name === '數學').n === 60 && view({ dd: md }).rows[0].subj.find(s => s.name === '數學').pct === 97, 'parent stats still show every math question (60, 2 wrong)');
    for (let i = 0; i < 9; i++) { md = SM.ddAdd(md, 'iPad', NOW, 'm', true); md = SM.ddAdd(md, 'iPad', NOW, 'f', true); }
    ma = KD.checkDay(SM.ddSum(md)[today], 0, G).rows[1];
    ok(ma.n === 29 && !ma.done && ma.subs[1].n === 9, '異分母 9/10 → not done');
    md = SM.ddAdd(SM.ddAdd(md, 'iPad', NOW, 'm', false), 'iPad', NOW, 'f', true);
    ma = KD.checkDay(SM.ddSum(md)[today], 0, G).rows[1];
    ok(ma.n === 30 && ma.done, 'both reached → math ✓ (wrong answers count too)');
    ma = KD.checkDay({ u: [40, 40], f: [3, 3] }, 0, G).rows[1];
    ok(ma.n === 43 && !ma.done && ma.left === 7, 'lots of multiplication does not cover 異分母');
    ok(KD.checkDay({ m: [30, 30] }, 0, [100, 30, 2, 30, 10, 0, 0, 1, 1]).rows[1].done, 'math subs both 0 → all math questions count (old rule)');

    // ---------- 歷史 1 話（v）、地理 1 組（w）----------
    cs = KD.checkDay({ h: [5, 4] }, 0, G);
    ok(cs.rows[3].key === 'h' && cs.rows[3].n === 0 && !cs.rows[3].done && cs.rows[3].unit === '話', 'history quiz answers alone are not an episode');
    cs = KD.checkDay({ v: [1, 1], w: [2, 2] }, 0, G);
    ok(cs.rows[3].done && cs.rows[4].done && cs.rows[4].over, 'one episode / one geo set = done');
    ok(KD.checkDay({}, 0, [100, 30, 2, 30, 10, 20, 10, 0, 0]).total === 3, 'history/geo goal 0 → not listed');
    const GU = require(path.join(root, 'completion.js')).GEO_UNITS;
    ok(KD.nextGeo({}, GU) === 'geo/unit.html?u=m1&tab=prac&set=p1' && KD.nextGeo({ m1p1: 50 }, GU) === 'geo/unit.html?u=m1&tab=prac&set=p1' && KD.nextGeo({ m1p1: 90 }, GU) === 'geo/unit.html?u=m1&tab=prac&set=p2', 'geo next: first set never done');
    // 12-08a：沒過關（< 80）、還沒做過 2 次的組照舊是下一組；今天做過（錯題本 t 今天）先換下一組；做過 2 次（錯題本 w ≥ 2）就換；地圖技能第二個單元是經緯度 m3（比例尺 m2 移到最後）
    const dOf = t => SM.ddDay(t), tNow = Date.now(), dNow = dOf(tNow), m1p3 = { m1p1: 90, m1p2: 80, m1p3: 70 };
    ok(KD.nextGeo(m1p3, GU) === 'geo/unit.html?u=m1&tab=prac&set=p3' && KD.nextGeo(m1p3, GU, { 'm1-p25': { c: 0, w: 1, t: tNow, u: tNow } }, dNow, dOf) === 'geo/unit.html?u=m1&tab=exam&set=t' && KD.nextGeo(m1p3, GU, { 'm1-p25': { c: 0, w: 2, t: 1, u: 1 } }, dNow, dOf) === 'geo/unit.html?u=m1&tab=exam&set=t' && KD.nextGeo(m1p3, GU, { 'm1-p05': { c: 0, w: 2, t: tNow, u: tNow } }, dNow, dOf) === 'geo/unit.html?u=m1&tab=prac&set=p3', 'geo next: 70% set again; done today / wrong twice → the test; mistakes of another set do not count');
    ok(KD.nextGeo({ m1p1: 90, m1p2: 80, m1p3: 80, m1t: 100 }, GU) === 'geo/unit.html?u=m3&tab=prac&set=p1', 'geo next: unit passed → next unit (m3 經緯度)');
    const allG = {}; GU.forEach(u => ['p1', 'p2', 'p3', 't'].forEach(k => { allG[u[0] + k] = 100; })); allG.m3p2 = 60;
    ok(KD.nextGeo(allG, GU) === 'geo/unit.html?u=m3&tab=prac&set=p2' && /#s\/geo$/.test(KD.nextGeo(Object.assign({}, allG, { m3p2: 90 }), GU)) && /#s\/geo$/.test(KD.nextGeo({}, null)), 'geo next: all done → first not passed → geo home');
    ok(KD.nextComic({}) === 'comics/v1e1.html' && KD.nextComic({ seen: { v1e1: 1 }, next: 'v1e2' }) === 'comics/v1e2.html' && KD.nextComic({ seen: { v1e1: 1 }, next: '' }) === 'comics/index.html', 'history next: first episode / next unseen / index when all seen');

    // ---------- 閱讀：國語閱讀 zh、成語故事 cy001～、成語素養閱讀 cyr 都算；單元測驗 cyu、總測驗不算 ----------
    const tR = Date.UTC(2026, 10, 19, 4), yR = tR - DAY, rd = KD.readDays({ zh: { 'zh1-01': yR, 'zh1-02': tR }, cy: { cy001: tR, cyu01: tR, cyall: tR, cyr01: tR, cy1: tR } }, SM.ddDay);
    ok(rd[SM.ddDay(tR)] === 3 && rd[SM.ddDay(yR)] === 1, 'reading counts: zh + 成語故事 cy001 + cyr; not cyu/cyall ' + JSON.stringify(rd));
    ok(KD.checkDay({}, KD.readDays({ zh: { a: tR }, cy: { cy002: tR } }, SM.ddDay)[SM.ddDay(tR)], G).rows[2].done, 'one article + one idiom story = 2/2');
    ok(/#s\/chinese\/idioms$/.test(KD.checkDay({}, 0, G).rows[2].alt) && /#s\/chinese\/reading$/.test(KD.checkDay({}, 0, G).rows[2].href), 'reading row can go to either');
    ok(same(KD.readDays(SM.mergeDone({ zh: { a: tR } }, { zh: { a: yR } }).zh ? { zh: SM.mergeDone({ zh: { a: tR } }, { zh: { a: yR } }).zh } : {}, SM.ddDay), { [SM.ddDay(yR)]: 1 }), 'same article on two devices: earliest counts once');
    ok(same(KD.readDays(null, SM.ddDay), {}), 'no reading data');

    // ---------- 目標生效日：改目標不追溯；11/09 換新預設 ----------
    ok(same(KD.goalOn({}, '261108'), OLD) && same(KD.goalOn({}, '261109'), G) && same(KD.goalOn({}, '261123'), G) && same(KD.goalOn({}, '261124'), G3) && same(KD.goalOn({}, '261130'), G3) && same(KD.goalOn({}, '261201'), G4), 'no saved goal: old default before 11/09, 11/09 default to 11/23, 11/24 default to 11/30, 12/01 default');
    // 12/01 換數學預設：12/01 以前存的（任何格式）數學那一組還是 30／20／10＝沒改過 → 12/01 起 20／10／10，其他欄照存的；11/30 以前照舊；改過的、12/01 起存的不換
    { const s25 = { 261125: '40,30,2,0,5,5,20,10,1,1,25,0' }, s10 = { 261112: '80,30,2,0,30,10,20,10,1,1' }, s4 = { 261104: '60,30,1,0' }, mine = { 261125: '30,30,2,0,5,5,15,15,1,1,20,1' };
      ok(same(KD.goalOn(s25, '261130'), [40, 30, 2, 5, 5, 20, 10, 1, 1, 25, 0]) && same(KD.goalOn(s25, '261201'), [40, 20, 2, 5, 5, 10, 10, 1, 1, 25, 0]) && same(KD.goalOn(s25, '261215'), [40, 20, 2, 5, 5, 10, 10, 1, 1, 25, 0]), '12-field saved before 12/01 at math 30/20/10 → 20/10/10 from 12/01, rest kept, 11/30 unchanged');
      ok(same(KD.goalOn(s10, '261201'), [80, 20, 2, 30, 10, 10, 10, 1, 1, 0, 1]) && same(KD.goalOn(s4, '261201'), G4), '10-field / 4-field old defaults → math 20/10/10 from 12/01');
      ok(same(KD.goalOn(mine, '261201'), [30, 30, 2, 5, 5, 15, 15, 1, 1, 20, 1]) && same(KD.goalOn({ 261104: '60,25,1,0' }, '261201')[1], 25), 'parent-changed math (15/15, or total 25) kept');
      const s12 = KD.setGoal(s25, '261201', [40, 30, 2, 5, 5, 20, 10, 1, 1, 25, 0]);
      ok(same(KD.goalOn(s12, '261201'), [40, 30, 2, 5, 5, 20, 10, 1, 1, 25, 0]) && same(KD.goalOn(s12, '261130'), [40, 30, 2, 5, 5, 20, 10, 1, 1, 25, 0]), 'saved on/after 12/01 as 30/20/10 is kept (parent chose it); earlier days unchanged');
      const m10 = KD.checkDay({ u: [10, 10], f: [10, 10] }, 0, KD.goalOn({}, '261201')).rows[1], m30 = KD.checkDay({ u: [10, 10], f: [10, 10] }, 0, KD.goalOn({}, '261130')).rows[1];
      ok(m10.done && m10.goal === 20 && !m30.done && m30.left === 10, '乘法 10＋異分母 10 → math ✓ on 12/01; same work on 11/30 still judged by 30'); }
    let dg = KD.setGoal({}, '261110', [80, 30, 1, 20, 5, 15, 15, 2, 0, 0, 1]);
    ok(dg[261110] === '80,30,1,0,20,5,15,15,2,0,0,1' && same(KD.goalOn(dg, '261109'), G) && same(KD.goalOn(dg, '261110'), [80, 30, 1, 20, 5, 15, 15, 2, 0, 0, 1]) && same(KD.goalOn(dg, '261130'), [80, 30, 1, 20, 5, 15, 15, 2, 0, 0, 1]), 'goal applies from its effective day ' + dg[261110]);
    dg = KD.setGoal(dg, '261115', [40, 20, 2, 10, 10, 10, 10, 1, 1, 0, 1]);
    ok(same(KD.goalOn(dg, '261112'), [80, 30, 1, 20, 5, 15, 15, 2, 0, 0, 1]) && same(KD.goalOn(dg, '261115'), [40, 20, 2, 10, 10, 10, 10, 1, 1, 0, 1]), 'history kept');
    // 11/24 換新預設：10 欄（11/09～11/23 存的）英文那一組還是 100／30／10＝沒改過 → 從 11/24 起 30／單字 20／5／5（數學、閱讀、歷史、地理照存的）；11/23 以前照舊
    const v10 = { 261112: '100,25,3,2,30,10,15,10,0,1' }, c10 = { 261112: '100,30,2,0,20,10,20,10,1,1' }, c80 = { 261112: '80,30,2,0,30,10,20,10,1,1' };
    ok(same(KD.goalOn(v10, '261123'), [100, 25, 3, 30, 10, 15, 10, 0, 1, 0, 1]) && same(KD.goalOn(v10, '261124'), [30, 25, 3, 5, 5, 15, 10, 0, 1, 20, 1]), '10-field at the 11/09 english default → new english default from 11/24, rest kept');
    ok(same(KD.goalOn(c10, '261124'), [100, 30, 2, 20, 10, 20, 10, 1, 1, 0, 1]) && same(KD.goalOn(c80, '261130'), [80, 30, 2, 30, 10, 20, 10, 1, 1, 0, 1]), 'parent-changed english block kept from 11/24, 單字 0 (not set)');
    ok(same(KD.goalOn({ 261104: '60,30,1,0' }, '261120'), G) && same(KD.goalOn({ 261104: '60,30,1,0' }, '261124'), G3) && same(KD.goalOn({ 261104: '80,30,1,0' }, '261124'), [80, 30, 2, 30, 10, 20, 10, 1, 1, 0, 1]), '4-field old default → 11/09 default → 11/24 default; changed 80 kept');
    // 11 欄（11/24 起存的，有單字）
    const d11 = KD.setGoal(v10, '261124', [40, 30, 2, 5, 5, 20, 10, 1, 1, 25, 1]);
    ok(d11[261124] === '40,30,2,0,5,5,20,10,1,1,25,1' && same(KD.goalOn(d11, '261124'), [40, 30, 2, 5, 5, 20, 10, 1, 1, 25, 1]) && same(KD.goalOn(d11, '261123'), [100, 25, 3, 30, 10, 15, 10, 0, 1, 0, 1]), '11-field goal with 單字; earlier days unchanged ' + d11[261124]);
    ok(same(KD.goalOn(KD.setGoal({}, '261125', [100, 30, 2, 30, 10, 20, 10, 1, 1, 0, 1]), '261125'), [100, 30, 2, 30, 10, 20, 10, 1, 1, 0, 1]), 'saved on the new page (11 fields) is never swapped for the default, even 100/30/10');
    // 舊格式（11/09 前存的 4 欄）：英文、閱讀還是舊預設＝沒改過 → 從 11/09 起套新預設；改過的保留；歷史、地理 1；11/09 以前照舊
    const o1 = { 261104: '60,25,1,0' }, o2 = { 261104: '80,30,3,1' }, o3 = { 261104: '20,10,1,0' };
    ok(same(KD.goalOn(o1, '261108'), [60, 25, 1, 0, 0, 0, 0, 0, 0, 0, 1]) && same(KD.goalOn(o1, '261109'), [100, 25, 2, 30, 10, 20, 5, 1, 1, 0, 1]), 'old goal at old default english/reading → new default from 11/09; math 25 kept, subs fit in it');
    ok(same(KD.goalOn(o2, '261110'), [80, 30, 3, 30, 10, 20, 10, 1, 1, 0, 1]), 'parent-changed english 80 / reading 3 kept; subs default');
    ok(same(KD.goalOn(o3, '261110'), [20, 10, 2, 20, 0, 10, 0, 1, 1, 0, 1]), 'small goals: subs never exceed them');
    const d2 = add(add({}, 'x', Date.UTC(2026, 10, 12, 4), 'e', true, 70), 'x', Date.UTC(2026, 10, 12, 4), 'm', true, 30), lab = dgx => KD.view({ dd: d2, ev: {}, today: '261120', start: '261103', dg: dgx, done: { zh: { a: Date.UTC(2026, 10, 12, 4) } } }).rows.find(r => r.day === '261112').check;
    const g60 = [60, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1];
    ok(lab(KD.setGoal({}, '261110', g60)) === '✓ 全部完成 3/3：英文 ✓、數學 ✓、閱讀 ✓、歷史 —、地理 —' && lab(KD.setGoal(KD.setGoal({}, '261110', g60), '261115', [90, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1])) === lab(KD.setGoal({}, '261110', g60)), 'raising the goal later does not change a past day: ' + lab(KD.setGoal({}, '261110', g60)));
    ok(lab(KD.setGoal({}, '261110', [80, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1])) === '完成 2/3 項：英文 70/80、數學 ✓、閱讀 ✓、歷史 —、地理 —', 'judged by that day goal: ' + lab(KD.setGoal({}, '261110', [80, 30, 1, 0, 0, 0, 0, 0, 0, 0, 1])));
    const l12 = KD.view({ dd: d2, ev: {}, today: '261130', start: '261103', dg: {}, done: {} }).rows.find(r => r.day === '261112').check;
    ok(l12.startsWith('完成 0/5 項：英文 70/100（句型 0/30、片語 0/10）'), 'the 11/24 default does not change 11/12 (still 100/30/10, no 單字): ' + l12);
    // 11/09 以前的日子不受新預設影響（照 60/30/1、三項）
    const d0 = add(add({}, 'x', Date.UTC(2026, 10, 5, 4), 'e', true, 60), 'x', Date.UTC(2026, 10, 5, 4), 'm', true, 30);
    ok(KD.view({ dd: d0, ev: {}, today: '261120', start: '261103', dg: {}, done: { zh: { a: Date.UTC(2026, 10, 5, 4) } } }).rows.find(r => r.day === '261105').check.startsWith('✓ 全部完成 3/3'), 'a day before 11/09 is still judged by 60/30/1');
    // 家長頁文字（每天一列：完成 x/5 項＋每一項的數字）
    ok(KD.checkText(chk({ e: [45, 40], m: [30, 30] }, 0)) === '完成 1/3 項：英文 45/60、數學 ✓、閱讀 未完成、歷史 —、地理 —', 'parent label (old day) ' + KD.checkText(chk({ e: [45, 40], m: [30, 30] }, 0)));
    const t5 = KD.checkText(KD.checkDay({ e: [72, 70], j: [25, 25], p: [10, 10], u: [20, 20], f: [3, 3], m: [23, 23], v: [1, 1] }, 1, G));
    ok(t5 === '完成 1/5 項：英文 72/100（句型 25/30、片語 10/10 ✓）、數學 23/30（乘法 20/20 ✓、異分母加減 3/10）、閱讀 1/2、歷史 ✓、地理 0/1', 'parent label with subs ' + t5);
    const hc = KD.cardHtml(KD.view({ dd: d2, ev: {}, today: '261120', start: '261103', dg: {}, done: { zh: { a: Date.UTC(2026, 10, 12, 4) } } }), '261120', false, G3);
    ok(hc.includes('今日清單：完成 0/5 項：英文 70/100（句型 0/30、片語 0/10）、數學 0/30（乘法 0/20、異分母加減 0/10）、閱讀 1/2、歷史 0/1、地理 0/1') && ['dgE', 'dgW', 'dgJ', 'dgP', 'dgM', 'dgU', 'dgF', 'dgR', 'dgH', 'dgG', 'dgSave'].every(id => hc.includes('id="' + id + '"')) && hc.includes('現在：英文 30 題（單字 20、句型 5、片語 5）、數學 30 題（乘法 20、異分母加減 10）、閱讀 2 篇、歷史 1 話、地理 1 組') && hc.indexOf('id="dgW"') < hc.indexOf('id="dgJ"'), 'parent card shows label and goal form (單字 field before 句型)');
    ok(!KD.view({ dd: { x: '261001e5' }, ev: {}, today: '261103', start: '261103' }).rows.find(r => r.day === '261001').check, 'days before launch have no checklist label');
    // 同步：目標合併（新舊格式混著）
    const g1 = { 261110: '80,30,1,0' }, g2 = { 261110: '70,30,1,1,20,5,20,10,1,1', 261112: '50,30,1,0,30,10,20,10,1,1' };
    ok(same(SM.mergeDg(g1, g2), SM.mergeDg(g2, g1)) && SM.mergeDg(g1, g2)[261110] === '70,30,1,1,20,5,20,10,1,1' && same(SM.mergeDg(SM.mergeDg(g1, g2), g2), SM.mergeDg(g1, g2)), 'goals merge: higher edit count wins; commutative, idempotent; old/new format mix');
    ok(same(SM.normalize({ dg: { 261110: '80,30,1,0', 261111: '80,30,1,0,30,10,20,10,1,1', 261124: '30,30,2,0,5,5,20,10,1,1,20', bad: 'x', 261112: 'nope', 261113: '80,30,1,0,30,10', 261114: '30,30,2,0,5,5,20,10,1,1,200', 261115: '30,30,2,0,5,5,20,10,1,1,2,0,1,1', 261116: '30,30,2,0,5,5,20,10,1,1,2,10', 261117: '30,30,2,0,5,5,20,10,1,1,2,1,10' } }).dg, { 261110: '80,30,1,0', 261111: '80,30,1,0,30,10,20,10,1,1', 261124: '30,30,2,0,5,5,20,10,1,1,20' }) && same(SM.normDg({ 261110: '80,30,1,0', 261126: '30,30,2,0,5,5,20,10,1,1,20,0', 261202: '30,20,2,0,5,5,10,10,1,1,20,1,0' }), { 261110: '80,30,1,0', 261126: '30,30,2,0,5,5,20,10,1,1,20,0', 261202: '30,20,2,0,5,5,10,10,1,1,20,1,0' }) && same(SM.normalize({}).dg, {}), 'goals normalized (4, 10, 11, 12 or 13 fields; 14 fields / 英文閱讀、財商 ≥ 10 dropped); old doc has none');
    const many = {}; for (let i = 10; i < 20; i++) many['2611' + i] = '999,999,20,99,99,99,99,99,9,9,99,9,9';
    ok(Object.keys(SM.normDg(many)).length === 3 && SM.normDg(many)[261119] && SM.bytes(SM.normDg(many)) <= SM.DG_MAX_BYTES, 'keep newest 3 goals (13 fields, longest) within the unchanged 160 B budget: ' + SM.bytes(SM.normDg(many)));
    console.log('daily goals dg: 3 筆最長（13 欄）' + SM.bytes(SM.normDg(many)) + ' B（上限 ' + SM.DG_MAX_BYTES + ' B 不放寬）');
    ok(same(KD.setGoal({ 261110: '80,30,1,3' }, '261110', [70, 30, 1, 30, 10, 20, 10, 1, 1, 0, 1]), { 261110: '70,30,1,4,30,10,20,10,1,1,0,1' }) && same(KD.setGoal({}, '261203', KD.GOAL_DEF.concat(0)), { 261203: '30,20,2,0,5,5,10,10,1,1,20,1,0' }), 'editing again the same day bumps the edit count; 財商 saved as the 13th field only when given');
    // 新舊格式互收：10、11 欄混著合併；舊版裝置（11/09～11/23 的 DG_VAL）收到 11 欄 → 只丟那一筆、別筆照留、不會壞；新版下次同步補回
    const g11 = { 261124: '30,30,2,1,5,5,20,10,1,1,20' }, g10 = { 261124: '100,30,2,0,30,10,20,10,1,1', 261120: '90,30,2,0,30,10,20,10,1,1' };
    ok(same(SM.mergeDg(g10, g11), SM.mergeDg(g11, g10)) && SM.mergeDg(g10, g11)[261124] === g11[261124] && SM.mergeDg(g10, g11)[261120] && same(SM.mergeDg(SM.mergeDg(g10, g11), g11), SM.mergeDg(g10, g11)), '10/11-field mix: higher edit count wins; commutative, idempotent');
    const OLD_VAL = /^\d{1,3},\d{1,3},\d{1,2},\d{1,2}(,\d{1,2},\d{1,2},\d{1,2},\d{1,2},\d,\d)?$/, oldNorm = x => { const o = {}; Object.keys(x).filter(k => /^\d{6}$/.test(k) && typeof x[k] === 'string' && OLD_VAL.test(x[k])).sort().slice(-3).forEach(k => { o[k] = x[k]; }); return o; };
    ok(same(oldNorm(SM.mergeDg(g10, g11)), { 261120: g10[261120] }) && SM.mergeDg(oldNorm(SM.mergeDg(g10, g11)), g11)[261124] === g11[261124] && same(oldNorm({ 261110: '80,30,1,0', 261111: '80,30,1,0,30,10,20,10,1,1' }), SM.normDg({ 261110: '80,30,1,0', 261111: '80,30,1,0,30,10,20,10,1,1' })), 'old device drops only the 11-field goal (keeps the rest); new device puts it back; 4/10 fields read the same by both');
    // 2026-11-26 第 12 欄「英文閱讀」（家長可改，0＝不列）：新舊互收——舊版（11/21 凍結版、11/24～11/25 線上版的 DG_VAL）收到 12 欄只丟那一筆、別筆照留；新版補回；沒有這欄＝1 篇
    { const OLD1121 = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1121.js')), V11 = /^\d{1,3},\d{1,3},\d{1,2},\d{1,2}(,\d{1,2},\d{1,2},\d{1,2},\d{1,2},\d,\d(,\d{1,2})?)?$/;
      const n11 = x => { const o = {}; Object.keys(x).filter(k => /^\d{6}$/.test(k) && typeof x[k] === 'string' && V11.test(x[k])).sort().slice(-3).forEach(k => { o[k] = x[k]; }); return o; };
      const g12 = KD.setGoal({ 261120: '90,30,2,0,30,10,20,10,1,1' }, '261126', [30, 30, 2, 5, 5, 20, 10, 1, 1, 20, 0]), doc = { dg: g12 };
      ok(g12[261126] === '30,30,2,0,5,5,20,10,1,1,20,0' && same(KD.goalOn(g12, '261126'), [30, 30, 2, 5, 5, 20, 10, 1, 1, 20, 0]), 'new device saves 英文閱讀 0 as the 12th field');
      const o21 = OLD1121.normalize(doc).dg, back = SM.mergeDg(o21, g12);
      ok(same(o21, { 261120: '90,30,2,0,30,10,20,10,1,1' }) && same(n11(g12), o21) && same(back, SM.normDg(g12)) && same(OLD1121.merge(OLD1121.normalize(doc), OLD1121.normalize({ dg: { 261121: '40,30,2,0,5,5,20,10,1,1' } })).dg, { 261120: '90,30,2,0,30,10,20,10,1,1', 261121: '40,30,2,0,5,5,20,10,1,1' }), 'old devices (11-21 fixture / 11-24 live) drop only the 12-field goal, keep the rest, do not throw; new device merges it back');
      ok(KD.goalOn(o21, '261126')[10] === 1 && KD.goalOn({ 261124: '30,30,2,0,5,5,20,10,1,1,20' }, '261126')[10] === 1 && KD.goalOn({}, '261126')[10] === 1, 'old-format goal (or none) → 英文閱讀 1 篇 (unchanged)');
      const cd = (g, b) => KD.checkDay({ e: [30, 30], j: [5, 5], p: [5, 5], d: [20, 20], m: [30, 30], u: [20, 20], f: [10, 10], v: [1, 1], w: [1, 1], b: [b, b] }, 2, g, null, '261126'), g0 = KD.GOAL_DEF.slice(0, 10).concat(0), g2 = KD.GOAL_DEF.slice(0, 10).concat(2);
      ok(!cd(g0, 0).rows.some(r => r.key === 'b') && cd(g0, 0).allDone && cd(g0, 0).total === 5 && !KD.checkText(cd(g0, 0)).includes('英文閱讀'), '英文閱讀 0 → not listed, does not block all-done');
      ok(!cd(g2, 1).allDone && cd(g2, 1).rows.find(r => r.key === 'b').left === 1 && cd(g2, 2).allDone && KD.checkText(cd(g2, 1)).endsWith('英文閱讀 1/2'), '英文閱讀 2 → needs 2 first-time reads');
      const hf = KD.cardHtml({ rows: [] }, '261126', false, g2);
      ok(hf.includes('id="dgB"') && hf.includes('、英文閱讀 2 篇、財商 1 單元）') && same(KD.validGoal(g0.map(String)), g0) && !KD.validGoal(KD.GOAL_DEF.slice(0, 10).concat(10).map(String)) && !KD.validGoal(KD.GOAL_DEF.slice(0, 10).map(String)), 'goal form has 英文閱讀 0～9 篇'); }
    // 2026-12-02 財商 1 單元（FINANCE_SPEC §5）：FIN_FROM 起才列、預設 1、家長可改 0～9（dg 第 13 欄）、單元次數在 done.n f1～f4、全部做滿 2 次＝🎉
    { const F = KD.FIN_FROM, before = KD.shift(F, -1), base = { e: [30, 30], j: [5, 5], p: [5, 5], d: [20, 20], u: [10, 10], f: [10, 10], v: [1, 1], w: [1, 1], b: [1, 1] }, G4 = KD.GOAL_DEF;
      const cd = (D, g, full, day) => KD.checkDay(Object.assign({}, base, D), 2, g || G4, full || null, day || F);
      ok(F === '261203' && !cd({}, G4, null, before).rows.some(r => r.key === 'k') && cd({}, G4, null, before).allDone, 'before FIN_FROM: no 財商 row, past verdicts unchanged');
      ok(!cd({}).allDone && cd({}).rows.find(r => r.key === 'k').left === 1 && cd({}).rows.find(r => r.key === 'k').href === 'finance/index.html' && cd({ k: [1, 1] }).allDone && cd({ k: [1, 1] }).total === 7 && KD.checkText(cd({})).endsWith('、財商 0/1'), 'from FIN_FROM: 財商 1 單元 (default) listed last');
      ok(cd({}, G4.concat(0)).allDone && !cd({}, G4.concat(0)).rows.some(r => r.key === 'k') && !cd({ k: [1, 1] }, G4.concat(2)).allDone && cd({ k: [2, 2] }, G4.concat(2)).allDone, '財商 goal 0 → not listed; 2 → needs 2');
      ok(cd({}, G4, { k: true }).allDone && KD.checkText(cd({}, G4, { k: true })).includes('財商 🎉 全部學會了'), 'all units done twice → 🎉 counts as done');
      const g13 = KD.setGoal({}, F, G4.concat(3));
      ok(g13[F] === '30,20,2,0,5,5,10,10,1,1,20,1,3' && same(KD.goalOn(g13, F), G4.concat(3)) && same(SM.normDg(g13), g13) && same(KD.validGoal(G4.concat(3).map(String)), G4.concat(3)) && !KD.validGoal(G4.concat(10).map(String)) && same(KD.validGoal(G4.map(String)), G4), 'goal 13th field saved/read/validated (0～9; old 11-field form still OK)');
      const hf = KD.cardHtml({ rows: [] }, F, false, G4);
      ok(hf.includes('id="dgK"') && hf.includes('、財商 1 單元）') && hf.includes('財商＝💰 小小巴菲特看完一個單元的漫畫並且測驗及格'), 'goal form has 財商 0～9 單元 and its rule');
      // 單元次數：done.n f1～f4，一格一字封頂 2；下一個入口＝第一個沒做過的（12-08b；都做過＝第一個還沒做滿 2 次的）
      let dn = {}; ok(KD.FIN_UNITS.length === 20 && KD.FIN_UNITS[0] === 'f1u1' && KD.FIN_UNITS[19] === 'f4u5' && KD.nextFin(dn) === 'finance/unit.html?u=f1u1', '20 units in order; first entry f1u1');
      dn = KD.finAdd(dn, 'f1u1'); ok(KD.finTimes(dn, 'f1u1') === 1 && KD.nextFin(dn) === 'finance/unit.html?u=f1u2' && dn.n.f1 === '1', 'one time → next f1u2 (12-08b: never-done units first, done-once after)');
      dn = KD.finAdd(KD.finAdd(dn, 'f1u1'), 'f1u1'); ok(KD.finTimes(dn, 'f1u1') === 2 && dn.n.f1 === '2' && KD.nextFin(dn) === 'finance/unit.html?u=f1u2', 'capped at 2 → next f1u2');
      KD.FIN_UNITS.forEach(id => { dn = KD.finAdd(KD.finAdd(dn, id), id); });
      ok(KD.finFull(dn) && KD.fullOf({ done: dn }).k && KD.nextFin(dn) === 'finance/index.html' && same(dn.n, { f1: '2222', f2: '22222', f3: '222222', f4: '22222' }) && same(SM.mergeDone(dn, {}).n, dn.n) && !KD.fullOf({ done: {} }).k, 'all 20 done twice → full; synced through done.n (merge keeps it)');
      ok(KD.finTimes({ n: { f2: '01' } }, 'f2u2') === 1 && KD.finTimes({}, 'f9u1') === 0 && same(KD.finAdd({}, 'x'), SM.normDone({})), 'bad ids ignored'); }
    const V = a => KD.validGoal(a.map(String));
    ok(same(V(G), G) && same(V(G3), G3) && same(V([40, 30, 2, 0, 0, 0, 0, 0, 0, 0, 1]), [40, 30, 2, 0, 0, 0, 0, 0, 0, 0, 1]) && !V([0, 30, 1, 0, 0, 0, 0, 1, 1, 0, 1]) && !KD.validGoal(['60', 'x', '1', '0', '0', '0', '0', '1', '1', '0']) && !V([60, 30, 21, 0, 0, 0, 0, 1, 1, 0, 1]) && !V([50, 30, 2, 45, 10, 20, 10, 1, 1, 0, 1]) && !V([100, 30, 2, 30, 10, 25, 10, 1, 1, 0, 1]) && !V([100, 30, 2, -1, 10, 20, 10, 1, 1, 0]) && !V([100, 30, 2, 30, 10, 20, 10, 10, 1, 0, 1]) && !V([100, 200, 2, 30, 10, 100, 10, 1, 1, 0, 1]) && !KD.validGoal(['60', '30', '1']) && !V([100, 30, 2, 30, 10, 20, 10, 1, 1]), 'goal validation (其中 ≤ 那一科, 0～99; 歷史地理 0～9)');
    ok(!V([30, 30, 2, 5, 5, 20, 10, 1, 1, 21, 1]) && !V([300, 30, 2, 5, 5, 20, 10, 1, 1, 100, 1]) && same(V([30, 30, 2, 0, 0, 20, 10, 1, 1, 30, 1]), [30, 30, 2, 0, 0, 20, 10, 1, 1, 30, 1]), '單字＋句型＋片語 ≤ 英文; 單字 0～99');
    ok(KD.partyDue(null, '261103', true) && !KD.partyDue('261103', '261103', true) && KD.partyDue('261102', '261103', true) && !KD.partyDue(null, '261103', false), 'celebration once a day, only when all done');
    // 英文小分類（engine.js KE.dailyKind）
    const KE = require(path.join(root, 'engine.js')), dk = KE.dailyKind;
    ok(dk({ module: 'patterns', type: 'reorder' }) === 'sentence' && dk({ module: 'patterns', type: 'zh2en-type' }) === 'sentence' && dk({ module: 'phrases', type: 'phrase-fill' }) === 'phrase' && dk({ module: 'phrases', type: 'speak' }) === 'phrase', 'patterns → 句型, phrases → 片語');
    ok(['reorder', 'zh2en-type', 'tb-ask-type', 'speak'].every(t => dk({ module: 'textbook', type: t }) === 'sentence') && dk({ module: 'textbook', type: 'speak', oral: true }) === '' && ['tb-fill', 'tb-answer', 'tb-listen'].every(t => dk({ module: 'textbook', type: t }) === ''), 'textbook sentence questions → 句型; oral exam, fill-in, answer choice → general');
    ok(dk({ module: 'grammar', type: 'reorder' }) === '' && dk({ module: 'grammar', type: 'grammar-fill' }) === '' && dk({ module: 'roots', type: 'root-meaning' }) === '' && dk(null) === '', 'grammar, root meaning → general');
    ok(['listen-choose', 'zh2en', 'en2zh', 'spell', 'zh2en-type', 'word-gap', 'speak'].every(t => dk({ module: 'words', type: t }) === 'word') && ['root-word', 'root-type', 'zh2en-type'].every(t => dk({ module: 'roots', type: t }) === 'word'), 'words (單字卡／測驗／課本單字) and root words → 單字');
    // 記錄點：漫畫做完測驗、地理一組做完才記（錯題重練不記）
    const cj = read('comics/comic.js'), gj = read('geo/geo.js');
    ok(cj.includes("KidsDaily.finish('comic', KidsDaily.isNew(prev))") && /quiz\.i >= quiz\.items\.length\) \{\s*epDone\(\);/.test(cj) && cj.includes('if (quiz.fin ||'), 'comic: episode recorded once per finished quiz');
    // 2026-11-26 已學會不計：漫畫一話做完 2 次後的單題（epPrev＝done.n）、國語閱讀／成語重讀（這一輪開始前已完成 2 次，done.n）的題傳 prev 2；只練錯題、成語總測驗不帶
    const zj = read('chinese/reading.js'), yj = read('chinese/idioms/idioms.js'), D2 = 'KidsLock.getV(ld(\'kids_done\', {}), id) >= KidsLock.MAX';
    ok((cj.match(/epPrev\(\)/g) || []).length === 3 && zj.includes('last: 0, old: done2(a.id) };') && zj.includes(D2) && zj.includes('return Math.max(R && R.old ? 2 : 0, id ? okN(id) : 0);') && !/R = \{ mk: true[^\n]*old:/.test(zj), 'comic questions / reading re-reads (done 2 times) pass prev');
    ok(yj.includes(D2) && yj.includes("id !== 'cyall'") && (yj.match(/R\.old = done2\(R\.id\)/g) || []).length === 2 && (yj.match(/rePrev\((id|oid)\), null, (id|oid) \? \{ id: String\((id|oid)\)\.split\(':'\)\[0\] \} : null\)/g) || []).length === 2, 'idiom re-reads (done 2 times) pass prev; final test not');
    ok((gj.match(/KidsDaily\.finish\('geo', setNew\)/g) || []).length === 1 && gj.indexOf("KidsDaily.finish('geo', setNew)") > gj.indexOf('function end()') && gj.indexOf("KidsDaily.finish('geo', setNew)") < gj.indexOf('function eHome()'), 'geo: one finish, inside end() of a practice set / test');
  }
  // ---------- 年級（GRADE_SWITCH_SPEC §1-7、§6、WP4；Yoda 12-03：先修不算清單、國一預設 英文 20／數學 20／英文閱讀 1）----------
  {
    const J = KD.J1_FROM, before = KD.shift(J, -1), GJ = KD.GOAL_J1, G4 = KD.GOAL_DEF;
    ok(KD.PREP === 'y' && same(GJ, [20, 20, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]), 'J1 default: 國一英文 20、國一數學 20、英文閱讀 1, rest 0; prep code y');
    // 主年級的預設：沒存過 → 照主年級；J1_FROM 以前不變；存的還是另一個年級的預設＝沒改過 → 換；改過的照存的
    ok(same(KD.goalOn({}, J, 'J1'), GJ) && same(KD.goalOn({}, J, 'G5'), G4) && same(KD.goalOn({}, J), G4) && same(KD.goalOn({}, before, 'J1'), G4), 'no saved goal: J1 main → J1 default from J1_FROM; G5 / no main / earlier days unchanged');
    const sDef = KD.setGoal({}, '261202', G4.concat(1)), sMine = KD.setGoal({}, '261202', [40, 25, 1, 5, 5, 10, 10, 0, 0, 20, 1, 0]), sJ = KD.setGoal({}, J, GJ);
    ok(same(KD.goalOn(sDef, J, 'J1'), GJ) && same(KD.goalOn(sMine, J, 'J1'), [40, 25, 1, 5, 5, 10, 10, 0, 0, 20, 1, 0]), 'saved G5 default → J1 default under J1 main; parent-changed goal kept');
    ok(sJ[J] === '20,20,0,0,0,0,0,0,0,0,0,1,0' && same(SM.normDg(sJ), sJ) && same(KD.goalOn(sJ, J, 'J1'), GJ) && same(KD.goalOn(sJ, J, 'G5'), G4), 'J1 goal stored in the same 13 fields (DG_VAL ok); switching back to G5 main → G5 default');
    // 清單：國一數學直接數 m（不看乘法、異分母子目標）、閱讀 0 不列、先修 y 不算任何一列
    const cJ = (D, g, day) => KD.checkDay(D, 0, g || GJ, null, day || J, 'J1');
    let c = cJ({ e: [20, 18], m: [15, 15], u: [3, 3], y: [15, 15] });
    ok(c.rows.map(r => r.key).join() === 'e,m,b' && c.rows[0].name === '國一英文' && c.rows[1].name === '國一數學' && c.rows[0].done && c.rows[1].n === 15 && c.rows[1].left === 5 && !c.rows[1].subs && c.total === 3, 'J1 list: 國一英文 ✓, 國一數學 15/20 counts every m, 英文閱讀; no reading/history/geo/finance ' + JSON.stringify(c.rows.map(r => r.key + r.n + '/' + r.goal)));
    c = cJ({ m: [20, 20] }, [40, 20, 1, 5, 5, 10, 10, 0, 0, 20, 1, 0]);
    ok(c.rows[1].done && !c.rows[1].subs && c.rows.some(r => r.key === 'r'), 'J1 main ignores math sub-goals even if saved; parent can still list reading');
    ok(cJ({ e: [20, 20], m: [20, 20], b: [1, 1] }).allDone && KD.checkText(cJ({ e: [20, 20], m: [5, 5] })).startsWith('完成 1/3 項：國一英文 ✓、國一數學 5/20、閱讀 —'), 'J1 all done / parent label ' + KD.checkText(cJ({ e: [20, 20], m: [5, 5] })));
    const g5 = KD.checkDay({ m: [20, 20] }, 0, G4, null, J, 'G5'), jOld = KD.checkDay({ m: [20, 20] }, 0, G4, null, before, 'J1');
    ok(g5.rows[1].name === '數學' && !g5.rows[1].done && g5.rows[1].subs.length === 2 && !jOld.rows[1].done && jOld.rows[1].name === '數學', 'G5 main (or J1 before J1_FROM): math still = 乘法＋異分母 only');
    const full = { e: [30, 30], j: [5, 5], p: [5, 5], d: [20, 20], u: [10, 10], f: [10, 10], v: [1, 1], w: [1, 1], b: [1, 1], k: [1, 1] };
    ok(KD.checkDay(Object.assign({ y: [40, 40] }, full), 2, G4, null, J, 'G5').allDone && KD.checkDay(Object.assign({ y: [40, 40] }, full), 2, G4, null, J, 'G5').total === 7 && !KD.checkDay({ y: [99, 99] }, 0, G4, null, J, 'G5').rows.some(r => r.n > 0), 'G5 + prep: list unchanged (7 items), y never counts for a row');
    // 表單、驗證：J1 閱讀可以 0；數學沒有「其中」（存 0）；G5 不變
    ok(same(KD.validGoal(GJ.map(String), 'J1'), GJ) && !KD.validGoal(GJ.map(String)) && !KD.validGoal(GJ.map(String), 'G5'), 'validation: reading 0 only for J1 main');
    const fJ = KD.goalForm(GJ, true, 'J1'), fG = KD.goalForm(G4, true);
    ok(['dgE', 'dgW', 'dgJ', 'dgP', 'dgM', 'dgU', 'dgF', 'dgR', 'dgH', 'dgG', 'dgB', 'dgK', 'dgSave'].every(id => fJ.includes('id="' + id + '"')) && fJ.includes('<input id="dgU" type="hidden" value="0">') && !fJ.includes('其中乘法') && fJ.includes('國一數學') && fJ.includes('id="dgJ1"') && /id="dgR"[^>]*min="0"/.test(fJ), 'J1 goal form: 國一, math subs hidden as 0, reading min 0, all ids for bind()');
    ok(fG.includes('其中乘法') && !fG.includes('id="dgJ1"') && /id="dgR"[^>]*min="1"/.test(fG) && KD.cardHtml({ rows: [] }, J, false, GJ, 'J1').includes('國一英文'), 'G5 form unchanged; cardHtml passes main');
    // 主年級 J2（E8-D，G8_ENGLISH_SPEC §3-2）：照 J1 同一套預設；英文列叫國二英文；12-04 再追加：國二數學不借用國一 → 不列數學
    { const c2 = KD.checkDay({ e: [26, 26], z: [20, 20], m: [5, 5] }, 0, KD.goalOn({}, J, 'J2'), null, J, 'J2'), f2 = KD.goalForm(GJ, true, 'J2');
      // 國二英文 20 只數國二英文題（代碼 z）：e 再多也不算；J1 照舊數 e、不看 z
      const c2n = KD.checkDay({ e: [30, 30], z: [12, 10], m: [5, 5] }, 0, GJ, null, J, 'J2'), c1z = KD.checkDay({ e: [20, 20], z: [3, 3] }, 0, GJ, null, J, 'J1');
      ok(KD.EN2 === 'z' && c2n.rows[0].n === 12 && !c2n.rows[0].done && c2n.rows[0].left === 8 && c1z.rows[0].n === 20 && c1z.rows[0].done && KD.checkDay({ e: [30, 30] }, 0, GJ, null, J, 'J2').rows[0].n === 0, 'J2 list: 國二英文 counts only z (J2-track English); J1 still counts e');
      ok(same(KD.goalOn({}, J, 'J2'), GJ) && same(KD.goalOn(sDef, J, 'J2'), GJ) && same(KD.goalOn(sJ, J, 'J2'), GJ) && same(KD.goalOn({}, before, 'J2'), G4) && same(KD.validGoal(GJ.map(String), 'J2'), GJ), 'J2 main: J1 default goals (from J1_FROM), saved G5 default → J2 default, reading 0 ok');
      ok(c2.rows.map(r => r.name).join() === '國二英文,📖 英文閱讀' && c2.rows[0].done && KD.checkText(c2).startsWith('完成 1/2 項：國二英文 ✓、') && KD.checkText(c2).includes('英文閱讀 0/1') && !KD.checkText(c2).includes('借用'), 'J2 list: 國二英文、英文閱讀（12-04 再追加：國二數學不借用國一 → 不列） ' + KD.checkText(c2));
      const cH = KD.checkDay({}, 0, GJ.slice(0, 7).concat([1, 1], GJ.slice(9, 11), [1]), null, J, 'J1');
      ok(!cH.rows.some(r => /history|geo|finance/.test(r.k)) && cH.rows.some(r => r.k === 'math'), 'J1 list: 歷史、地理、財商就算目標 > 0 也不列（只在五六年級島）；國一數學照列 ' + cH.rows.map(r => r.k).join());
      // 12-04 todo7：家長頁那行也不寫這座島沒有的科（「數學 —、歷史 —、地理 —」）；目標 0 的閱讀照舊寫「—」；五六年級照舊
      const t2 = KD.checkText(KD.checkDay({ z: [5, 5], m: [4, 4] }, 0, GJ, null, J, 'J2')), t1 = KD.checkText(KD.checkDay({ e: [5, 5] }, 0, GJ, null, J, 'J1')), t5 = KD.checkText(KD.checkDay({}, 0, GJ, null, J, 'G5'));
      ok(t2 === '完成 0/2 項：國二英文 5/20、閱讀 —、📖 英文閱讀 0/1' && t1 === '完成 0/3 項：國一英文 5/20、國一數學 0/20、閱讀 —、📖 英文閱讀 0/1' && /數學 .*歷史 —、地理 —/.test(t5), 'parent label: JH main drops off-island subjects ' + [t2, t1, t5].join(' ｜ '));
      ok(f2.includes('國二英文') && !f2.includes('數學') && !f2.includes('借用') && /<input id="dgM" type="hidden" value="20">/.test(f2) && f2.includes('主年級是國二') && !f2.includes('其中乘法') && /id="dgR"[^>]*min="0"/.test(f2), 'J2 goal form: 國二英文；12-04 再追加：沒有數學那格、說明也不提數學（dgM 隱藏值照存）, reading min 0');
      ok(KD.goalForm(GJ, true, 'J1').includes('國一數學') && /id="dgM" type="number"/.test(KD.goalForm(GJ, true, 'J1')) && KD.goalForm(GJ, true).includes('數學有設「其中」'), 'J1／五年級表單照舊有數學'); }
    // 國二數學（12-23 題庫上線）：M8_FROM 起國二清單多一列，同國一（20 題、直接數 m）；M8_FROM 以前的日子、五年級、國一都不變
    { const M = KD.M8_FROM, m0 = KD.shift(M, -1), L = (D, day, main, g) => KD.checkDay(D, 0, g || KD.goalOn({}, day, main), null, day, main), names = c => c.rows.map(r => r.name + r.n + '/' + r.goal).join();
      ok(/^\d{6}$/.test(M) && names(L({ z: [20, 20], m: [15, 9], b: [1, 1] }, M, 'J2')) === '國二英文20/20,國二數學15/20,📖 英文閱讀1/1' && !L({ z: [20, 20], m: [15, 9], b: [1, 1] }, M, 'J2').allDone && L({ z: [20, 20], m: [20, 9], b: [1, 1] }, M, 'J2').allDone, 'J2 from M8_FROM: 國二數學 n/20（答錯也算題數），做滿才全部完成 ' + names(L({ z: [20, 20], m: [15, 9], b: [1, 1] }, M, 'J2')));
      const mr = main => { const r = Object.assign({}, L({ m: [12, 8], x: [6, 6], u: [3, 3] }, M, main).rows.find(x => x.key === 'm')); delete r.name; return JSON.stringify(r); };
      ok(mr('J2') === mr('J1') && KD.checkText(L({ z: [5, 5], m: [4, 4] }, M, 'J2')).includes('、國二數學 4/20、') && !/歷史|地理/.test(KD.checkText(L({}, M, 'J2'))), 'J2 math row = J1 math row except the name; parent label shows it');
      const old = { z: [20, 20], b: [1, 1] }; ok(L(old, m0, 'J2').allDone && L(old, m0, 'J2').total === 2 && !KD.checkText(L(old, m0, 'J2')).includes('數學'), 'J2 days before M8_FROM: finished lists stay finished');
      ok(names(L({ e: [3, 3], m: [4, 4] }, M, 'J1')) === '國一英文3/20,國一數學4/20,📖 英文閱讀0/1' && ['J1', 'G5'].every(x => names(L({ e: [3, 3], m: [4, 4], f: [2, 2] }, M, x)) === names(L({ e: [3, 3], m: [4, 4], f: [2, 2] }, m0, x))), 'J1 and G5 lists are the same before and after M8_FROM');
      ok(L({}, M, 'J2', [20, 35, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]).rows[1].goal === 35, 'J2: parent goal for math is used');
      const f8 = KD.goalForm(GJ, true, 'J2', M), f0 = KD.goalForm(GJ, true, 'J2', m0), f7 = KD.goalForm(GJ, true, 'J1', M);
      ok(/id="dgM" type="number"/.test(f8) && f8.replace(/國二/g, '國一') === f7 && /id="dgM" type="hidden"/.test(f0) && !f0.includes('數學'), 'J2 goal form from M8_FROM = J1 form with 國二; the day before: no math'); }
    // 先修數學不算清單的數學列（M8_FROM 起）：y＝[先修題數, 不是數學的]，差的那幾題從 m 扣掉；M8_FROM 以前、五六年級、沒標數學的舊紀錄都照舊
    { const M = KD.M8_FROM, m0 = KD.shift(M, -1), n = (D, main, day) => { const r = KD.checkDay(D, 0, GJ, null, day || M, main).rows.find(x => x.key === 'm'); return r && r.n; };
      ok(n({ m: [25, 20], y: [12, 4] }, 'J1') === 17 && n({ m: [25, 20], y: [12, 4] }, 'J2') === 17 && n({ m: [5, 5], y: [9, 0] }, 'J1') === 0, 'prep math (8 of 12 prep questions) is not counted in 國一／國二數學; never below 0');
      ok(n({ m: [20, 20], y: [20, 0] }, 'J1', m0) === 20 && KD.checkDay({ e: [20, 20], m: [20, 20], b: [1, 1], y: [20, 0] }, 0, GJ, null, m0, 'J1').allDone, 'days before M8_FROM: prep math still counts, finished lists stay finished');
      ok(n({ m: [20, 20], y: [20, 20] }, 'J1') === 20 && n({ m: [20, 20] }, 'J1') === 20, 'records from old devices (y without the math mark) count as before');
      ok(JSON.stringify(KD.checkDay({ m: [9, 9], f: [3, 3], y: [9, 0] }, 0, G4, null, M, 'G5')) === JSON.stringify(KD.checkDay({ m: [9, 9], f: [3, 3] }, 0, G4, null, M, 'G5')), 'G5 list never looks at y');
      // 同步：兩台裝置合併、整理後標記都在；天天做滿也在原本的上限內
      const a = add(add({}, 'a', NOW, 'm', true, 3), 'a', NOW, 'y', false, 3), b = add(add({}, 'b', NOW, 'm', true, 2), 'b', NOW, 'y', true, 2), ab = SM.ddSum(SM.normDd(SM.mergeDd(SM.mergeDd(a, b, NOW), a, NOW), NOW))[today];
      ok(same(ab, { m: [5, 5], y: [5, 2] }) && n(ab, 'J1') === 2, 'the mark survives merge / normalize across devices ' + JSON.stringify(ab));
      const f = []; for (let i = 0; i < 90; i++) f.push(SM.ddDay(NOW - i * DAY) + 'b1c40,9d20e100,30j5l40m100,40p5r40y100,50z40,10'); const z = SM.normDd({ d0abcdefgh12345: f.reverse().join(';') }, NOW), days = Object.keys(SM.ddSum(z)).sort();
      ok(SM.bytes(z) <= SM.DD_MAX && days[days.length - 1] === today && days.length >= 14, 'prep math mark within the unchanged DD_MAX: ' + days.length + ' days'); }
    // 先修英文不算國一英文（PREP_EN_FROM 起）：總數扣 z、「其中」扣 d／j／p 答錯數那一格；以前的日子、國二不變
    { const M = KD.PREP_EN_FROM.J1, m0 = KD.shift(M, -1), G = [20, 20, 0, 5, 5, 0, 0, 0, 0, 10, 1, 0], L = (D, main, day, hx) => KD.checkDay(D, 0, G, null, day || M, main, null, hx).rows[0], show = r => r.n + '/' + r.subs.map(s => s.n).join();
      const D = { e: [30, 22], z: [12, 9], d: [14, 10], j: [6, 1], p: [5, 5], y: [12, 12] };
      ok(/^\d{6}$/.test(M) && show(L(D, 'J1')) === '18/10,1,5' && show(L(D, 'J1', m0)) === '30/14,6,5', 'J1: prep English out of the total and the sub-goals from PREP_EN_FROM; the day before unchanged ' + show(L(D, 'J1')));
      ok(show(L(D, 'J2')) === '12/14,6,5' && JSON.stringify(L(D, 'J2')) === JSON.stringify(L(D, 'J2', m0)), 'J2 list is not changed');
      ok(L({ e: [20, 20], z: [20, 20], d: [20, 0] }, 'J1').n === 0 && L({ e: [20, 20], z: [20, 20], d: [20, 0] }, 'J1').subs[0].n === 0 && L({ e: [3, 3], z: [5, 5] }, 'J1').n === 0 && L({ e: [20, 20] }, 'J1').n === 20, 'only prep English → 0; never below 0; no prep → every e');
      const nx = r => KD.checkDay({ e: [20, 20], z: [20, 20], m: [20, 20], b: [1, 1] }, 0, GJ, null, r, 'J1').allDone; ok(nx(m0) && !nx(M), 'finished days before PREP_EN_FROM stay finished');
      // 聽力：國二課本的聽力題同時在 e、z、hx 裡，只能扣一次
      const t0 = Date.parse('2026-12-24T10:00:00+08:00'), T = i => t0 + i * 1000, hear = [0, 1, 2].map(i => ({ id: 'tb:en-g8a-u1:li:x' + i, m: 'textbook', y: 'hear', ok: 1, t: T(i) })).concat([3, 4].map(i => ({ id: 'w:zz' + i + ':en2zh', m: 'words', y: 'hear', ok: 1, t: T(i) })));
      const hx = KD.hearX(hear, {}, SM.ddDay(t0), SM.ddDay); ok(hx.e === 5 && hx.prep === 3 && show(L({ e: [15, 15], z: [7, 7], d: [8, 6] }, 'J1', M, hx)) === '6/4,0,0', '15 English = 5 listening (3 of them 國二課本) + 4 other prep + 6 own → 6 ' + show(L({ e: [15, 15], z: [7, 7], d: [8, 6] }, 'J1', M, hx)));
      // 主年級五六年級：國二扣 z、國一扣 y 答錯數那一格；起算日另設，前一天不變
      const F = KD.PREP_EN_FROM.G5, f0 = KD.shift(F, -1), g = (D, day, hx) => show(L(D, 'G5', day || F, hx)), P = { e: [30, 22], z: [5, 4], d: [14, 10], j: [6, 1], p: [5, 5], y: [20, 13] };   // 先修 20 題：國一英文 7、國二英文 5、數學 8
      ok(/^\d{6}$/.test(F) && F >= KD.M8_FROM && g(P) === '18/10,1,5' && g(P, f0) === '30/14,6,5', 'G5: J1 and J2 English out of the total and the sub-goals from PREP_EN_FROM.G5; the day before unchanged ' + g(P));
      ok(g({ e: [30, 30], d: [20, 20], j: [5, 5], p: [5, 5], y: [8, 8] }) === '30/20,5,5' && g({ e: [3, 3], z: [5, 5], y: [9, 0] }) === '0/0,0,0', 'G5: prep math only → English as before; never below 0');
      const g5d = day => KD.checkDay({ e: [30, 30], d: [20, 0], j: [5, 0], p: [5, 0], y: [30, 0] }, 0, [30, 0, 0, 5, 5, 0, 0, 0, 0, 20, 0, 0], null, day, 'G5').rows[0].done; ok(g5d(f0) && !g5d(F), 'G5: a day finished with prep English before the start day stays finished');
      // 聽力：國一 2 題、國二 3 題課本聽力同時在 e、z／y、hx 裡，只扣一次；舊版網頁記的 y 沒有這個數 → 不會倒加回去
      const h5 = KD.hearX(hear.concat([5, 6].map(i => ({ id: 'tb:en-g7a-u1:li:x' + i, m: 'textbook', y: 'hear', ok: 1, t: T(i) }))), {}, SM.ddDay(t0), SM.ddDay);
      ok(h5.e === 7 && h5.prep === 3 && h5.prep7 === 2 && g({ e: [20, 20], z: [4, 4], d: [8, 6], y: [7, 4] }, F, h5) === '11/4,0,0' && g({ e: [20, 20], z: [4, 4], y: [7, 7] }, F, h5) === '12/0,0,0', '20 English = 7 listening (3 國二 + 2 國一) + 1 國二 + 1 國一 + 11 own → 11 (old page: 12) ' + g({ e: [20, 20], z: [4, 4], d: [8, 6], y: [7, 4] }, F, h5)); }
    // 先修加分列：帳號有先修年級或今天有 y 才出現；不在 rows
    ok(KD.prepOf({}, [], {}) === null && same(KD.prepOf({}, ['J1'], { J1: '國一' }), { n: 0, track: 'J1', name: '國一', href: 'index.html#s/math' }) && KD.prepOf({ y: [8, 8] }, [], null).n === 8, 'prep row: only with a prep track or prep answers today');
    // 家長：每日紀錄「其中先修」、這週報告「🚀 國一先修」一列（本週／前週），題數不重複加
    let dy = add({}, 'iPad', NOW, 'm', true, 10); dy = add(dy, 'iPad', NOW, 'y', true, 6); dy = add(dy, 'iPad', NOW - 8 * DAY, 'e', true, 4); dy = add(dy, 'iPad', NOW - 8 * DAY, 'y', true, 4);
    const vy = view({ dd: dy }), r0 = vy.rows[0];
    ok(r0.n === 10 && r0.prep === 6 && r0.subj.map(s => s.name).join() === '數學' && KD.cardHtml(vy, today).includes('其中 🚀 先修 6 題（加分，不算清單）'), 'daily row: y shown as 其中先修, not added to the total');
    const wk = KD.week(vy, today), wh = KD.weekHtml(wk, null);
    ok(wk.prep === 6 && wk.prevPrep === 4 && wk.n === 10 && /<p id="wkPrep">🚀 國一先修做了 <b>6<\/b> 題（再前 7 天 4 題）/.test(wh) && !KD.weekHtml(KD.week(view({ dd: add({}, 'x', NOW, 'm', true, 3) }), today), null).includes('wkPrep'), 'weekly report: 🚀 國一先修 6 (prev 4); no row without prep ' + wk.prep);
    // 同步預算：y 只是 dd 多一個代碼，DD_MAX 不放寬；五項天天做滿＋每天先修 20 題 → 上限內、最新 14 天都在
    const fy = []; for (let i = 0; i < 90; i++) fy.push(SM.ddDay(NOW - i * DAY) + 'c12,2d20e100,10f10g10,2h5,1i10,1j30k1m40,6o2p10u20v1w1y20');
    const ny = SM.normDd({ d0abcdefgh12345: fy.reverse().join(';') }, NOW), ky = Object.keys(SM.ddSum(ny)).sort();
    ok(SM.bytes(ny) <= SM.DD_MAX && ky[ky.length - 1] === today && ky.length >= 14, 'prep y within the unchanged DD_MAX: ' + ky.length + ' days');
    console.log('daily stats prep: 五項天天做滿＋先修 20 題 → 留 ' + ky.length + ' 天（' + SM.bytes(ny) + ' B，上限 ' + SM.DD_MAX + ' B 不放寬）');
    ok(same(SM.ddSum(SM.mergeDd(add({}, 'a', NOW, 'y', true, 2), add({}, 'b', NOW, 'y', true, 3), NOW))[today], { y: [5, 5] }), 'y merges across devices like j/p/d');
    // rec 第 5 個參數：瀏覽器環境模擬（假的 localStorage、KidsAuth、KidsGrades）
    const vm = require('vm'), mk = (main, noKG) => {
      const st = {}, sb = { document: {}, console, localStorage: { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); } }, KESyncMerge: SM, KidsAuth: { configured: () => true, isLoggedIn: () => true } };
      if (!noKG) sb.KidsGrades = { isPrep: t => ['G5', 'J1'].indexOf(t) > ['G5', 'J1'].indexOf(main), main: () => main, tracks: () => main === 'G5' ? ['G5', 'J1'] : ['J1'], NAMES: { G5: '五年級', J1: '國一' } };
      sb.window = sb; vm.runInNewContext(read('kids-daily.js'), sb);
      return { KDw: sb.KidsDaily, st, sum: () => SM.ddSum(JSON.parse(st.kids_daily || '{}'))[SM.ddDay(Date.now())] || {} };
    };
    let B = mk('G5');
    ok(B.KDw.rec('math', true, null, 0, 'J1') === true && B.KDw.rec('math', false, null, 1, 'J1') === true && B.KDw.rec('math', true, null, 2, 'J1') === false && B.KDw.rec('math', true, null, 0) === true && B.KDw.rec('math', true, null, 0, 'G5') === true, 'rec returns as before');
    ok(same(B.sum(), { m: [4, 3], r: [1, 1], y: [2, 2] }), 'G5 main: J1 questions also count y (fresh only); old question r without y; no track / G5 → no y ' + JSON.stringify(B.sum()));
    B.KDw.rec('english', true, 'word', 0, 'J1');
    ok(B.sum().e[0] === 1 && B.sum().d[0] === 1 && B.sum().y[0] === 3, 'english J1 prep: e + 單字 d + y');
    const T = B.KDw.today();
    ok(T.prep && T.prep.n === 3 && T.prep.name === '國一' && T.main === 'G5' && !T.rows.some(r => r.key === 'y') && !/國一/.test(T.rows[1].name), 'today(): prep row 3 題 outside rows; G5 list unchanged');
    B = mk('J1'); B.KDw.rec('math', true, null, 0, 'J1'); B.KDw.rec('math', true, null, 0, 'G5');
    ok(same(B.sum(), { m: [2, 2] }) && B.KDw.today().prep === null && B.KDw.today().main === 'J1', 'J1 main: J1 / G5 questions are not prep; no prep row');
    ok(KD.shift(SM.ddDay(Date.now()), 0) < J || B.KDw.today().rows.map(r => r.name).join() === (SM.ddDay(Date.now()) >= KD.LN_FROM ? '國一英文,國一數學,🎧 英文聽力,📖 英文閱讀' : '國一英文,國一數學,📖 英文閱讀'), 'J1 main today(): 國一 list（12-06c 起多 🎧 英文聽力，排在英文閱讀前面）');
    B = mk('G5', true); B.KDw.rec('math', true, null, 0, 'J1');
    ok(same(B.sum(), { m: [1, 1] }) && B.KDw.today().prep === null, 'page without grades.js: no y, no prep row (old behavior)');
    // 國二英文題（track J2）另記 z；國一、五年級英文不記 z；舊題不記
    B = mk('J1'); B.KDw.rec('english', true, null, 0, 'J2'); B.KDw.rec('english', false, null, 0, 'J2'); B.KDw.rec('english', true, null, 2, 'J2'); B.KDw.rec('english', true, 'word', 0, 'J1'); B.KDw.rec('english', true, null, 0);
    ok(B.sum().e[0] === 4 && same(B.sum().z, [2, 1]) && B.sum().r[0] === 1, 'rec english track J2 → also z (fresh only, keeps accuracy); J1 / G5 English → e only ' + JSON.stringify(B.sum()));
    // ---------- 📖 練習範圍（12-03，本機 kids_daily_range）：記錄、60 天、重複、沒碰、不存題目 ----------
    {
      const RB = mk('G5'), U1 = { id: 'mg:g5b1', name: '五下 單元一　體積', q: '一個長方體長 3 公分寬 4 公分，體積是多少？' };
      RB.KDw.rec('math', true, null, 0, undefined, U1); RB.KDw.rec('math', false, null, 3, undefined, U1); RB.KDw.rec('chinese', null, null, 0, undefined, { id: 'zh1-01' }); RB.KDw.rec('math', true);
      const raw = RB.st.kids_daily_range, rg = JSON.parse(raw), dd = rg.d[SM.ddDay(Date.now())], a = dd.math['mg:g5b1'];
      ok(a[0] === 2 && a[1] === 2 && a[2] === 1 && a[3].length === 1 && a[3][0][2] === 2 && dd.chinese['zh1-01'].slice(0, 3).join() === '1,0,0' && Object.keys(dd.math).length === 1 && rg.u['mg:g5b1'] === U1.name, 'range: rec(…, unit) records questions / graded / correct / one time span (old question too; open question no accuracy; no unit → not in range)');
      ok(!raw.includes('長方體') && !raw.includes('公分') && Object.keys(rg).sort().join() === 'c,d,u', 'range: no question text stored (only unit id, name ≤ 30 chars, numbers)');
      ok(B.KDw.rec('math', true, null, 0, undefined, null) === true && same(JSON.parse(B.st.kids_daily_range || '{}'), {}), 'range: old calls (no unit) still work, nothing added');
      const RA = KD.rangeAdd, t0 = Date.parse('2026-12-03T10:00:00+08:00');
      let R = RA({}, '260920', t0 - 74 * DAY, 'math', { id: 'old', name: '很久以前' }, true);
      R = RA(R, '261203', t0, 'math', { id: 'mg:g5b2', name: '五下 單元二' }, true);
      ok(!R.d['260920'] && !R.u.old && R.d['261203'] && KD.RG_KEEP === 60, 'range: keeps 60 days (older days and their names dropped)');
      { // 單元名稱：不再硬切 30 字（12-04 前會切出「…Rainy Da」）；超過 60 字在字的邊界切；顯示「Unit 1」→「U1」；舊紀錄的半截名稱改用課名
        let Q = RA({}, '261203', t0, 'english', { id: 'tb:en-g8a-u1', name: '八上 Unit 1 Sunny Days, Rainy Days' }, true);
        Q = RA(Q, '261203', t0, 'english', { id: 'long', name: 'A very long english unit name that goes on and on beyond sixty characters' }, true);
        Q.u.cut = '八上 Unit 1 Sunny Days, Rainy Da'; Q.d['261203'].english.cut = [1, 1, 1, []];
        const nm = KD.rangeView(Q, '261203', { st: id => (id === 'cut' ? { title: '八上 Unit 1 Sunny Days, Rainy Days' } : null) })[0].units.reduce((o, u) => (o[u.id] = u.name, o), {}), html = KD.rangeCard(KD.rangeView(Q, '261203', {}), '261203', {});
        ok(Q.u['tb:en-g8a-u1'] === '八上 Unit 1 Sunny Days, Rainy Days' && Q.u.long === 'A very long english unit name that goes on and on beyond…' && nm['tb:en-g8a-u1'] === '八上 U1 Sunny Days, Rainy Days' && nm.cut === '八上 U1 Sunny Days, Rainy Days' && html.includes('title="八上 U1 Sunny Days, Rainy Days"') && !/overflow-wrap:anywhere/.test(html), 'range: full unit names (cut ≤ 60 at a word boundary), Unit N → UN, legacy 30-char names use the lesson title, th has title, no mid-word wrap ' + JSON.stringify(nm));
      }
      R = RA(R, '261203', t0 + 5 * 6e4, 'math', { id: 'mg:g5b2' }, true); R = RA(R, '261203', t0 + 6 * 6e4, 'math', { id: 'mg:g5b3' }, true); R = RA(R, '261203', t0 + 7 * 6e4, 'math', { id: 'mg:g5b2' }, false);
      ok(R.d['261203'].math['mg:g5b2'][3].length === 2 && R.d['261203'].math['mg:g5b2'][3][0][2] === 2, 'range: switching chapter starts a new time span');
      ok(same(RA('x', '261203', t0, 'math', { id: '' }, true), {}) && RA({ d: 5, u: 'x' }, '261203', t0, 'math', { id: 'a' }, true).d['261203'].math.a[0] === 1, 'range: bad data / no id do not throw');
      // 14 天：數學「單元一」練 5 天（≥4 天＝重複）、「單元二」1 天；國語「L1」占 75%（≥60%＝重複）；冊裡其他章＝沒碰
      let Q = {}; const tod = '261203';
      for (let i = 0; i < 5; i++) Q = RA(Q, KD.shift(tod, -i * 2), t0 - i * 2 * DAY, 'math', { id: 'mg:g5b1', name: '單元一' }, true);
      Q = RA(Q, tod, t0, 'math', { id: 'mg:g5b2', name: '單元二' }, true); for (let i = 0; i < 4; i++) Q = RA(Q, tod, t0 + i, 'math', { id: 'mg:g5b2' }, i > 0);
      for (let i = 0; i < 15; i++) Q = RA(Q, tod, t0 + 6e4 * i, 'chinese', { id: 'zh1-01', name: '第一篇' }, true); for (let i = 0; i < 5; i++) Q = RA(Q, KD.shift(tod, -1), t0 - DAY + 6e4 * i, 'chinese', { id: 'zh1-02', name: '第二篇' }, true);
      Q = RA(Q, KD.shift(tod, -20), t0 - 20 * DAY, 'math', { id: 'mg:g5b9', name: '單元九' }, true);
      const book = { id: 'math:五下', name: '數學 五下', done: 1, total: 6 }, items = ['mg:g5b1', 'mg:g5b2', 'mg:g5b3', 'mg:g5b4', 'mg:g5b5', 'mg:g5b6'].map((k, i) => ({ key: k, title: '單元' + '一二三四五六'[i] }));
      const L = { st: id => (/^mg:/.test(id) ? { n: id === 'mg:g5b1' ? 2 : 1, locked: id === 'mg:g5b1', title: id, book } : null), path: id => (id === 'math:五下' ? items : null), bar: b => `<div class="kl-bw">${b.done}/${b.total} 章練滿</div>` };
      const v = KD.rangeView(Q, tod, L), m = v.find(s => s.k === 'math'), c = v.find(s => s.k === 'chinese');
      ok(v.map(s => s.k).join() === 'math,chinese' && m.n === 10 && m.units.length === 2 && !m.units.some(u => u.id === 'mg:g5b9'), 'rangeView: last 14 days only, subjects in site order');
      { // 12-04 再追加：熱力圖照島（rangeHtml 的 hide＝KG.only）→ 國二島沒有數學格（國一數學不借）、國一島照列
        const gp = require.resolve(path.join(root, 'grades.js')), hadMod = require.cache[gp], had = global.KidsGrades; delete require.cache[gp];
        const G8 = require(gp); if (had) global.KidsGrades = had; else delete global.KidsGrades; if (hadMod) require.cache[gp] = hadMod; else delete require.cache[gp];
        const Q8 = RA(Q, tod, t0, 'math', { id: 'mg:g7a1', name: '負數' }, true), hid = isl => ({ hide: (id, sk) => !G8.only([id], x => x, { subject: sk, island: isl }).length });
        ok(!KD.rangeView(Q8, tod, hid('g8')).some(s => s.k === 'math') && KD.rangeView(Q8, tod, hid('g7')).find(s => s.k === 'math').units.map(u => u.id).join() === 'mg:g7a1', 'rangeView 島 g8：沒有數學（不借國一）；g7 只剩國一數學');
      }
      const u1 = m.units[0], u2 = m.units[1];
      ok(u1.id === 'mg:g5b1' && u1.days === 5 && u1.rep && u2.days === 1 && u2.share === 0.5 && !u2.rep && u2.pct === 80, '重複: ≥ 4 different days → 重複; sorted by days; 50% on 1 day → not 重複; accuracy from graded questions');
      ok(c.units[0].id === 'zh1-01' ? c.units[0].rep && !c.units[1].rep : c.units[1].rep, '重複: ≥ 60% of the subject questions (15/20, ≥2 chapters, ≥20 questions) → 重複');
      // 2026-12-03 review ⑧：這科只碰一章（100%）、或總題數 < 20 → 不靠佔比標重複（≥4 天照樣標）
      { let Z = RA({}, tod, t0, 'social', { id: 'mm:social:u1', name: '單元一' }, true); const z1 = KD.rangeView(Z, tod, {})[0].units[0];
        let Y = {}; for (let i = 0; i < 8; i++) Y = RA(Y, tod, t0 + 6e4 * i, 'social', { id: 'mm:social:u1' }, true); Y = RA(Y, tod, t0 + 9e5, 'social', { id: 'mm:social:u2' }, true); const y = KD.rangeView(Y, tod, {})[0].units.find(u => u.id === 'mm:social:u1');
        let X = {}; for (let i = 0; i < 4; i++) X = RA(X, KD.shift(tod, -i), t0 - i * DAY, 'social', { id: 'mm:social:u1' }, true); const x = KD.rangeView(X, tod, {})[0].units[0];
        ok(!z1.rep && z1.share === 1 && !y.rep && y.share > 0.8 && x.rep && x.days === 4, '重複: only chapter touched (1 question, 100%) → not 重複; 8/9 but < 20 questions → not 重複; ≥ 4 days → still 重複'); }
      ok(m.none.map(x => x.key).join() === 'mg:g5b3,mg:g5b4,mg:g5b5,mg:g5b6' && c.none === null && m.book.id === 'math:五下', '沒碰: chapters of the current book (from kids-lock) not touched in 14 days; subject without a book → no 沒碰 list');
      const line = KD.rangeLine(m);
      ok(line === '數學這兩週 50% 在練「單元一」，「單元三」～「單元六」沒碰。' && KD.rangeLine(c) === '國語這兩週 75% 在練「第一篇」。' && KD.rangeLine({ name: '自然', units: [{ name: 'X', n: 3, share: 1 }], none: [] }) === '自然這兩週都在練「X」。', 'one-line summary: ' + line);
      const h = KD.rangeCard(v, tod, L);
      ok(h.includes('📱 紀錄在孩子這台') && (h.match(/class="rg-rep"/g) || []).length === 2 && h.includes('沒碰（數學 五下）：單元三、單元四、單元五、單元六') && h.includes('data-kl-unlock="mg:g5b1"') && h.includes('data-kl-restart="math:五下"') && h.includes('✓✓🔒') && h.includes('1/6 章練滿') && h.includes('aria-label="12/03（四） 數學「單元二」：5 題、答對 80%') && h.includes('rg-share') && h.includes('<details class="rg-days"'), 'card: ⚠ 重複, 沒碰 in gray, 🔒 + ✓✓ from kids-lock, unlock / 這冊重來 buttons, book progress bar, aria-label per cell, share bar, per-day text folded');
      ok(KD.rangeCard([], tod, {}).includes('id="rgEmpty"'), 'card: empty state');
    }
    // 小助理：看不到的年級不推薦（off：還沒上線／沒權限）；目前檢視年級的單元先推
    const KG = require(path.join(root, 'grades.js')), KA = require(path.join(root, 'assistant-core.js'));
    KG.add({ track: 'J1', subj: 'english', title: '國一英文', ready: true, books: [{ id: 'g7a', name: '七上' }] });   // 測試用：當作已上線（completion.js 只列 ready 的冊）
    const tb = () => [{ id: 'hanlin-5-u1', book: '五上', title: 'Hello' }, { id: 'hanlin-6-u1', book: '五下', title: 'Family' }, { id: 'en-g7a-u1', book: '七上', title: 'Nice to meet you' }];
    const keys = g => { const U = KA._.units({ data: { textbook: tb() }, grade: g }); return U.english.map(u => u.key).join() + '|' + U._all.english.map(u => u.key).join(); };
    const nextEn = g => (/〈(.+)〉/.exec((KA.analyze({ data: { textbook: tb() }, grade: g, now: NOW })._.cand.find(t => t.k === 'english') || {}).title || '') || [])[1];   // 英文那一科的任務候選（今日任務前 3 名不一定輪到英文）
    ok(keys({ view: 'J1', off: [] }) === 'tb:en-g7a-u1|tb:en-g7a-u1,tb:hanlin-5-u1,tb:hanlin-6-u1' && nextEn({ view: 'J1', off: [] }) === 'Nice to meet you', 'J1 view: 國一課本 first, assistant suggests the 七上 unit');
    ok(keys({ view: 'G5', off: [] }) === 'tb:hanlin-5-u1|tb:hanlin-5-u1,tb:hanlin-6-u1,tb:en-g7a-u1' && nextEn({ view: 'G5', off: [] }) === 'Hello' && nextEn(null) === 'Hello', 'G5 view / no grade info: unchanged order');
    ok(!keys({ view: 'J1', off: ['english:J1'] }).includes('g7a') && nextEn({ view: 'J1', off: ['english:J1'] }) === 'Hello', 'off (not ready / no access): never suggested, not counted');
    const GR = KA._.gradeOf({ grade: { view: 'J1', off: [] } });
    ok(same(GR.pref('math', [{ key: 'mg:g6a1' }, { key: 'mg:g7a1' }]).map(u => u.key), ['mg:g7a1']) && same(GR.pref('math', [{ key: 'mg:g6a1' }]).map(u => u.key), ['mg:g6a1']) && !GR.mine('ai', { key: 'ai:x' }) && KA._.gradeOf({ grade: { view: 'G5', off: [] } }).mine('ai', { key: 'ai:x' }), 'doing/stale prefer the view track; fall back to any; AI＝五六年級島的區（12-04 再追加：沒有共用），國一檢視不算 mine');
    ok(read('assistant-ui.js').includes('grade: grade()') && read('assistant-ui.js').includes('kids-grade-changed') && read('assistant-ui.js').includes('id="td-prep"'), 'assistant-ui passes grade info, redraws on grade change, draws the prep row');
  }
  // ---------- 小助理看清單 ----------
  {
    const ac = read('assistant-core.js'), au = read('assistant-ui.js');
    ok(ac.includes('listDone') && !ac.includes('GOAL_MIN') && !/每日目標還差/.test(ac), 'assistant uses the checklist, not the 15-minute goal');
    ok(au.includes('KidsDaily.today()') && au.includes('id="td-next"') && au.includes('id="td-more"'), 'home: list, one main button, other tasks collapsed');
    ok(read('sync.js').includes('dg: ld(K_DG, {})') && /WATCH = \[[^\]]*K_DG/.test(read('sync.js')), 'goals in sync scope');
    ok(read('mindmap/mindmap.js').includes("['學習', [['read',") && read('mindmap/mindmap.js').includes("['測驗', [['exam',") && read('mindmap/mindmap.js').includes("['複習', [['card',"), 'unit page modes grouped');
    ['read', 'arch', 'cloze', 'quiz', 'lit', 'ia', 'exam', 'card'].forEach(v => ok(read('mindmap/mindmap.js').includes("['" + v + "', "), 'mode still there: ' + v));
  }
  // ---------- 作答入口都有記錄（新增入口沒接就會在這裡擋下）----------
  {
    const R = 'KidsDaily.rec(';
    const ENTRIES = [
      // 英文：題型、課本、口語考試、學會小測驗、練這組、錯題回合都走 app.js answer()
      ['英文 全部題型（句型、片語另記子目標；學過 2 次的傳 prev；國一題第 5 個參數傳年級；第 7 個傳題目 meta＝國二島四區算國二英文）', 'app.js', /const counted = !skipped && window\.KidsDaily \? KidsDaily\.rec\('english', res\.ok, KE\.dailyKind\(q\), prev, trk && trk !== 'G5' \? trk : undefined, enUnit\(q\), (?:E\.byId\[q\.id\] \|\| )?q\) : null/],
      ['數學 國一（math/grade.js MG.answer；第 5 個參數傳年級，先修記 y）', 'math/grade.js', /KidsDaily\.rec\('math', !!ok, null, n, tk, \{ id: 'mg:' \+ Q\.u, name: label\(Q\.u\) \}\)/],
      // 數學：一題記一次，掛在第一次答錯／一路沒錯做完（錯題庫同一點）；考卷每題也走 mkRec
      ['數學 天平換你算', 'math/balance.html', /function mkRec\(q, ok\)\{\s*if \(window\.KidsDaily\) KidsDaily\.rec\('math', ok, null, null, null, \{ id: 'math:balance'/],
      ['數學 天平應用題', 'math/balance.html', "function bwRec(Q, ok){ if (window.KidsDaily) KidsDaily.rec('math', ok, null, null, null, { id: 'math:balance'"],
      ['數學 分數練習＋考試', 'math/fraction.html', "function mkRec(Q, ok) { if (window.KidsDaily) KidsDaily.rec('math', ok, null, null, null, { id: 'math:frc'"],
      ['數學 倍數練習＋考試', 'math/multiples.html', "function mkRec(Q, ok) { if (window.KidsDaily) KidsDaily.rec('math', ok, null, null, null, { id: 'math:mul'"],
      ['數學 乘法練習＋挑戰（兩位×兩位以上才記；清單「乘法」12/01 起只算三位×二位）', 'math/multiply.html', /function mkRec\(q, ok\) \{\s*var prev = [^\n]*\n\s*if \(window\.KidsDaily && X\.logged\(q\.a, q\.b\)\) q\.old = KidsDaily\.rec\('math', ok, X\.daily\(q\.a, q\.b, window\.KESyncMerge \? KESyncMerge\.ddDay\(Date\.now\(\)\) : null\) \? 'mul' : null, prev, null, \{ id: 'mx:'/],
      ['數學 異分母分數加減（清單「異分母加減」）', 'math/fracadd.html', "KidsDaily.rec('math', ok, 'fracadd', R && R.mk ? mkPrev(q) : null, null, { id: 'math:fa'"],
      ['英文 全民英檢準備區（題型練習、模擬考、錯題；詞彙 R1、單字聽寫另算「單字」）', 'gept/gept.js', "KidsDaily.rec('english', !!ok, kind || null, prev, null, gpUnit())"],
      ['數學 短除法換你算', 'math/short-division.html', /function mkRec\(Q, ok\) \{\s*if \(window\.KidsDaily\) KidsDaily\.rec\('math', ok, null, null, null, \{ id: 'math:sd'/],
      ['數學 紙本錯題＋類題 30 題', 'math/paper.html', "function mkRec(Q, ok) { if (window.KidsDaily) KidsDaily.rec('math', ok, null, null, null, { id: 'math:paper'"],
      ['數學 短除法應用題', 'math/short-division.html', /function wRec\(Q, ok\) \{\s*if \(window\.KidsDaily\) KidsDaily\.rec\('math', ok, null, null, null, \{ id: 'math:gw'/],
      ['數學 五上線對稱＋五下～六下 練習＋測驗＋總複習＋錯題（2026-11-24 起帶 prev：學過 2 次不算）', 'math/grade.html', "KidsDaily.rec('math', ok, null, okN(Q.id), null, { id: 'mg:' + Q.u, name: M.label(Q.u) })"],
      // 社會／自然（SUBJ＝科）
      ['社自 挖空（考考自己）', 'mindmap/mindmap.js', 'dailyRec(ok, +((st.w || {})[b.cand.w] || {}).ok || 0); SB.recordAnswer('],
      ['社自 背架構四關', 'mindmap/mindmap.js', 'if(!s || s.x.nq) return; dailyRec(ok, prev);'],
      ['社自 練習題／填空／互動題／錯題回合／隔天複習', 'mindmap/mindmap.js', 'if(!card){ coinAnswer(right); dailyRec(right, qk ? qN(uid, qk) : undefined, QZ.mk ? it.mu : uid); }'],
      ['社自 素養題組', 'mindmap/mindmap.js', 'coinAnswer(ok); dailyRec(ok, qN(u.id, qk)); if(ok) qBump(u.id, qk);'],
      ['社自 單元測驗／段考', 'mindmap/mindmap.js', 'coinAnswer(oks[i]); dailyRec(oks[i], it.u ? qN(it.u, qk) : undefined, it.u);'],
      // 國語
      ['國語 閱讀自動判分＋只練錯題（2026-11-26 起重讀的傳 prev）', 'chinese/reading.js', "KidsCoins.answer(!!ok, 'chinese'); } catch (e) { } if (window.KidsDaily) KidsDaily.rec('chinese', !!ok, null, rePrev(id), null, id ? unitRef(id) : null); if (ok && id) okBump(id);"],
      ['國語 閱讀想一想', 'chinese/reading.js', "KidsDaily.rec('chinese', null, null, rePrev(oid), null, oid ? { id: String(oid).split(':')[0] } : null); if (oid) okBump(oid);"],
      ['國語 成語＋測驗（2026-11-26 起重讀的傳 prev）', 'chinese/idioms/idioms.js', "KidsCoins.answer(!!ok, 'chinese'); } catch (e) { } if (window.KidsDaily) KidsDaily.rec('chinese', !!ok, null, rePrev(id), null, id ? { id: String(id).split(':')[0] } : null); if (ok && id) okBump(id);"],
      ['國語 成語想一想', 'chinese/idioms/idioms.js', "KidsDaily.rec('chinese', null, null, rePrev(oid), null, oid ? { id: String(oid).split(':')[0] } : null); if (WIRE && oid) okBump(oid);"],
      ['國中國文（kind jc → 子代碼 l，帶 prev、年級）', 'chinese/jh/jh.js', "KidsDaily.rec('chinese', !!ok, 'jc', prev, JC.track(it.u.id), { id: 'jc:' + it.u.id"],
      // AI
      ['AI 幻覺', 'ai/hallucinate.html', "if(window.KidsDaily)KidsDaily.rec('ai',ok,null,pv,null,{id:'ai:'+location.pathname.split('/').pop().replace('.html',''),name:document.title});if(ok)okBump(qid);"],
      ['AI 問得好', 'ai/ask-well.html', "if(window.KidsDaily)KidsDaily.rec('ai',ok,null,pv,null,{id:'ai:'+location.pathname.split('/').pop().replace('.html',''),name:document.title});if(ok)okBump(qid);"],
      ['AI 秘密', 'ai/secrets.html', "if(window.KidsDaily)KidsDaily.rec('ai',ok,null,pv,null,{id:'ai:'+location.pathname.split('/').pop().replace('.html',''),name:document.title});if(ok)okBump(qid);"],
      ['AI 錯題回合', 'kids-mistakes.js', "KidsDaily.rec('ai', right)"],
      ['AI 機器人實驗室（一次 ▶ 一題；過關 2 次以上傳 prev）', 'ailab/lab-page.js', "if (window.KidsDaily) KidsDaily.rec('ai', !!res.win, null, prev, null, { id: 'lab:'"],
      // 歷史
      ['歷史漫畫測驗', 'comics/comic.js', "KidsDaily.rec('history', r.result, null, epPrev(), null, { id: ep.id, name: ep.title })"],
      // 地理（2026-11-08）：練習、測驗每題都記（geo/geo.js page → rec）
      ['地理單元', 'geo/geo.js', "KidsDaily.rec('geo', !!ok, null, prev, null, q ? { id: 'geo:'"],
      // 財商（2026-12-02）：練習、測驗每題都記（finance/finance.js tick）
      ['財商單元（2026-12-03 起帶 prev：⭐ 學會了不算）', 'finance/finance.js', "if (root.KidsDaily) KidsDaily.rec('finance', !!ok, null, q ? okN(q.id) : 0, null, q && unitOfQ(q.id) ?"],
      // 遊戲（算英文）：勇者島戰鬥／夜襲／競技場都走 askQ.finish；方塊世界石碑／錯題怪／任務都走 recordAnswer；小朋友鎮只有執照考試／工作任務（閒聊不算）
      ['勇者島', 'game/hero-island/game.js', "root.KidsDaily.rec('english', ok, null, oldQ(q) ? 2 : 0)"],
      ['方塊世界（打包檔）', 'game/hero-world/assets/hw.js', /KidsDaily\.rec\("english",/],
      ['小朋友鎮（打包檔）', 'game/kids-town/assets/kt.js', /KidsDaily\.rec\("english",/],
    ];
    ENTRIES.forEach(([name, f, needle]) => { const s = read(f); ok(needle instanceof RegExp ? needle.test(s) : s.includes(needle), 'entry records: ' + name + ' (' + f + ')'); });
    if (fs.existsSync(path.join(root, 'game/hero-world/src'))) {   // 原始碼只在正本
      ok(read('game/hero-world/src/ui/quiz.js').includes("rec('english', ok, (window.KE && window.KE.dailyKind(q)) || null, wasOld(q) ? 2 : 0)"), 'hero-world source records');
      // 小朋友鎮（2026-11-08 Yoda 定）：只有執照考試、工作任務算進每日英文題數，跟居民閒聊（對話、小測驗）不算
      const tm = read('game/hero-world/src/town/main.js'), body = (from, to) => tm.slice(tm.indexOf(from), tm.indexOf(to, tm.indexOf(from) + 1));
      ok((tm.match(/KidsDaily\.rec\('english'/g) || []).length === 1 && tm.includes("function countEnglish(ok, id) { if (window.KidsDaily) window.KidsDaily.rec('english', ok, null, id && localOld()(id) ? 2 : 0); }"), 'kids-town records through countEnglish only (2026-11-26: learned game questions pass prev 2)');
      ok(read('game/hero-world/src/ui/quiz.js').includes('if (q && q.local) return localOld()(q.id);'), 'hero-world own questions (books, builds) pass prev 2 when learned');
      ok(['function renderExam', 'function renderTask', 'function goTick'].every(fn => body(fn, '\n  function ').includes('countEnglish(')), 'kids-town license exam and job tasks record');
      ok(!/countEnglish|KidsDaily/.test(body('function answer(', 'function checkAns(') + body('function checkAns(', '\n  // ')), 'kids-town chat does not record');
    }
    // 閃卡不算：flashcard 的 fcAns 不經 quizDone、也不呼叫 dailyRec；quizDone 裡的閃卡（type:card）被擋掉
    const mm = read('mindmap/mindmap.js');
    ok(/fcAns:function[^\n]*/.test(mm) && !/fcAns:function[^\n]*dailyRec/.test(mm), 'flashcards do not record');
    // 重試不重複：挖空答錯、背架構放錯不直接記，math 的 coinAnswer 不記
    ok(!/coinAnswer\(false\);\s*dailyRec/.test(mm) && !/function coinAnswer[^\n]*KidsDaily/.test(read('math/short-division.html')), 'retries are not counted');
    // 掃全站：呼叫 KidsCoins.answer 的檔案（＝作答入口）一定要記；頁面要載 kids-daily.js、而且排在 syncmerge.js 後面
    const skipDir = new Set(['node_modules', 'scratchpad', '考卷', 'test', 'data', 'src', '_build', '_demo']), found = [];
    (function walk(dir) { fs.readdirSync(dir, { withFileTypes: true }).forEach(e => { if (e.isDirectory()) { if (!skipDir.has(e.name) && e.name !== '.git') walk(path.join(dir, e.name)); } else if (/\.(js|html)$/.test(e.name)) found.push(path.relative(root, path.join(dir, e.name)).replace(/\\/g, '/')); }); })(root);
    const entryFiles = found.filter(f => f !== 'kids-coins.js' && /KidsCoins\.answer\(/.test(read(f).replace(/\/\*[\s\S]*?\*\//g, '')));
    ok(entryFiles.length >= 12, 'found entry files: ' + entryFiles.length);
    entryFiles.forEach(f => { const s = read(f); ok(s.includes(R) || s.includes('dailyRec(') || f === 'chinese/reading-core.js', 'file with KidsCoins.answer must record too: ' + f); });
    const PAGES = ['index.html', 'mindmap/social.html', 'mindmap/science.html', 'math/balance.html', 'math/fraction.html', 'math/multiples.html', 'math/multiply.html', 'math/short-division.html', 'math/paper.html', 'math/grade.html', 'math/fracadd.html', 'gept/practice.html', 'gept/mock.html', 'gept/task.html', 'english-reading/index.html', 'geo/unit.html', 'finance/unit.html', 'chinese/reading.html', 'chinese/idioms/idioms.html', 'ai/ask-well.html', 'ai/hallucinate.html', 'ai/secrets.html', 'ailab/index.html','game/hero-island/index.html', 'game/hero-world/index.html', 'game/kids-town/index.html']
      .concat(fs.readdirSync(path.join(root, 'comics')).filter(f => /^v\d+e\d+\.html$/.test(f)).map(f => 'comics/' + f));   // 漫畫每一話（comic.js 記錄）自動列進來
    PAGES.forEach(f => { const s = read(f), a = s.indexOf('syncmerge.js"'), a2 = s.indexOf('syncmerge.js?'), m = a >= 0 ? a : a2, b = s.search(/kids-daily\.js["?]/); ok(m >= 0 && b > m, 'page loads syncmerge.js then kids-daily.js: ' + f); });
    // 每個有記錄的 html 都在清單裡（新頁面忘了載 kids-daily.js 會擋）
    found.filter(f => f.endsWith('.html') && /KidsCoins\.answer\(|KidsDaily\.rec\(/.test(read(f))).forEach(f => ok(PAGES.includes(f), 'html entry page is listed: ' + f));
    // 記錄點要照規矩：沒登入不記、不對外送
    const kd = read('kids-daily.js');
    ok(kd.includes('!loggedIn()') && !/fetch\(|XMLHttpRequest|sendBeacon/.test(kd), 'no login no record; no network');
    ok(read('sync.js').includes("dd: ld(K_DD, {})") && /WATCH = \[[^\]]*K_DD/.test(read('sync.js')), 'kids_daily in sync scope');
    ok(read('app.js').includes('KidsDaily.html(true)') && read('app.js').includes('KidsDaily.goalHtml()') && read('app.js').includes('KidsDaily.bind(app, render)'), 'parent page shows the card');
  }
  console.log(`daily-stats: ${pass} passed, ${fail} failed`);
  if (fail) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
