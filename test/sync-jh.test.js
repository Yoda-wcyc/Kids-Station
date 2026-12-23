// sync-jh.test.js — 國中分區同步（JH_CHINESE_SPEC §4、§7-4；JH-S）
//   這版真的同步的分區：jzh（國文 kids_jh_zh 經國文 codec＋jc: 錯題）、jen（國一、國二英文 done.tb＋國二題目 ke）、jso（社會 SO＋s7:）、jsc（自然 SC＋g7a3|…）；jma（國二起數學）看 sync-jma.test.js。
//   舊版＝test/fixtures/syncmerge-old-1203b.js（只有 jzh／jen tb、jen 沒有 codec）也測：國二 ke 不被洗掉。
//   舊版＝test/fixtures/syncmerge-old-1203.js（加分區前凍結）、syncmerge-old-1126.js（更舊）。
//   sync.js 整支放進 vm 跑（假 kids-sync：認得 ?part=，也能裝成舊後端）。
// 用法：node test/sync-jh.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js'));
const OLD = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1203.js')), OLD2 = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1126.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL sync-jh:', m); } };
const C = SM.canon, same = (a, b) => C(a) === C(b), J = x => JSON.parse(JSON.stringify(x)), NOW = 1.8e12;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const tbOf = d => SM.normDone(d && d.done).tb, jenIds = d => Object.keys(tbOf(d)).filter(k => /-g[7-9][ab]-/.test(k));
const JCC = SM.JH_PARTS.jzh.codec;
const isJ = { jzh: id => /^jc:/.test(id), jso: id => /^s[7-9]:/.test(id) };

// 一份「什麼都有」的文件：國語／社會／數學錯題、國一英文 tb、五年級 tb、國一數學 mg
const TB5 = { 'hanlin-5-u1': { best: 88, last: 80, at: 100 } }, TB7 = { 'en-g7a-u1': { best: 90, last: 85, at: 200 }, 'en-g7a-m1': { best: 70, last: 70, at: 300 }, 'en-g8b-u3': { best: 60, last: 60, at: 400 } };
const mkE = (u, d) => (d ? { d: 1, w: 2, t: u, u } : { c: 0, w: 1, t: u, u, p: { s: '題幹' + u } });
function fullDoc() {
  return { log: [], done: { tb: Object.assign({}, TB5, TB7), mg: { g5b1q: 80, g7a1q: 90 } },
    mk: { chinese: { 'zh1-05:q1': mkE(10), 'jc:hl-g7a-u1:c1': mkE(11), 'jc:hl-g7a-u2:c3': mkE(12, 1) }, social: { 'u1:q1': mkE(13), 's7:a1:q2': mkE(14) }, math: { 'g5b1:q1': mkE(15) } } };
}

// ---------- 0. 合約：分區名格式、JH_PARTS ----------
{ ok(['jzh', 'jen', 'jso', 'jsc', 'jma', 'jso8', 'jzh7', 'jma9'].every(p => SM.JH_PART_RE.test(p)) && ['jh', 'jxx', 'j', 'jzh6', 'jzh10', 'JZH', '', 'j2', 'jzh.json'].every(p => !SM.JH_PART_RE.test(p)), 'part name format: j<科碼>[7-9]，其他拒絕（同後端）');
  ok(Object.keys(SM.JH_PARTS).every(p => SM.JH_PART_RE.test(p)) && same(SM.jhOn(), ['jzh', 'jen', 'jso', 'jsc', 'jma']), 'every JH_PARTS name passes the backend regex; jzh／jen／jso／jsc／jma on: ' + SM.jhOn());
  ok(Object.values(SM.JH_PARTS).every(s => !s.on || !s.key || ['pack', 'unpack', 'merge', 'worst'].every(f => typeof (s.codec || {})[f] === 'function')) && SM.JH_PARTS.jzh.codec, 'every on part with its own local key has a codec (pack/unpack/merge/worst); jzh has one');
  ok(SM.JH_PART_MAX === 48000 && SM.JH_V === 1, 'JH_PART_MAX 48,000 B, v1');
  ok(Object.values(SM.JH_PARTS).every(s => !s.key || /^kids_jh_[a-z]{2}$/.test(s.key)), 'part keys are exactly kids_jh_<科碼> (never a C-class kids_jh_<科碼>_<用途>)'); }

// ---------- 1. splitJH／joinJH ----------
{ const d = SM.normalize(fullDoc()), { main, parts } = SM.splitJH(d);
  ok(!jenIds(main).length && Object.keys(tbOf(main)).length === 1 && !Object.keys(main.mk.chinese).some(isJ.jzh) && main.mk.chinese['zh1-05:q1'] && !Object.keys(main.mk.social).some(isJ.jso) && main.mk.social['u1:q1'] && main.mk.math['g5b1:q1'] && main.done.mg.g7a1q === 90,
    'main after split: no jen tb / jc: / s7:, keeps 國語 zh、社會 u1、五年級 tb、國一數學 g7 (not moved)');
  ok(same(Object.keys(parts.jen.done.tb).sort(), Object.keys(TB7).sort()) && !parts.jen.mk && same(Object.keys(parts.jzh.mk.chinese).sort(), ['jc:hl-g7a-u1:c1', 'jc:hl-g7a-u2:c3']) && !parts.jzh.done && same(Object.keys(parts.jso.mk.social), ['s7:a1:q2']) && parts.jsc.part === 'jsc' && !parts.jsc.mk && !parts.jsc.done,
    'each part holds only its own items: ' + C(parts.jen.done));
  ok(same(SM.normalize(SM.joinJH(main, parts)), d), 'joinJH(splitJH(doc)) == doc');
  // 亂數 200 份：切了再合＝原文件（擠掉的只少在分區文件）
  let seed = 7, bad = 0; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  for (let i = 0; i < 200; i++) {
    const tb = {}, ch = {}, so = {};
    for (let k = rnd(6); k > 0; k--) tb[['en-g7a-u', 'en-g7b-m', 'en-g8a-u', 'hanlin-5-u'][rnd(4)] + rnd(9)] = { best: rnd(101), last: rnd(101), at: rnd(1e6) + 1 };
    for (let k = rnd(80); k > 0; k--) ch[(rnd(2) ? 'jc:hl-g7a-u' : 'zh1-0') + rnd(40) + ':q' + rnd(9)] = mkE(rnd(1e6) + 1, rnd(3) === 0);
    for (let k = rnd(9); k > 0; k--) so[(rnd(2) ? 's7:a' : 'u') + rnd(9) + ':q' + rnd(5)] = mkE(rnd(1e6) + 1, rnd(2));
    const d0 = SM.normalize({ done: { tb }, mk: { chinese: ch, social: so } }), s = SM.splitJH(d0), back = SM.normalize(SM.joinJH(s.main, s.parts));
    const cap = SM.normPart(d0, 'jzh').mk, lv = cap ? Object.values(cap.chinese).filter(e => !e.d).length : 0;
    if (!same(back.done, d0.done)) bad++;
    // mk：分區上限擠掉的不在 join 結果裡（它們只在本機）——結果 ⊆ 原本、而且主文件＋全部分區沒有原本以外的東西
    if (Object.keys(back.mk.chinese || {}).some(k => !same(back.mk.chinese[k], d0.mk.chinese[k])) || lv > 60) bad++;
  }
  ok(!bad, 'random 200 docs: done round trip identical; mk only loses what the part caps squeeze out (≤ 60 live in jzh): bad ' + bad); }

// ---------- 8. 分區上限：jzh 未畢業 60、墓碑 150（最新的）；本機照舊 300 ----------
{ const ch = {}; for (let i = 0; i < 100; i++) ch['jc:u' + i + ':c1'] = mkE(1000 + i); for (let i = 0; i < 300; i++) ch['jc:d' + i + ':c1'] = mkE(5000 + i, 1);
  const p = SM.normPart({ mk: { chinese: ch } }, 'jzh').mk.chinese, live = Object.keys(p).filter(k => !p[k].d), dead = Object.keys(p).filter(k => p[k].d);
  ok(live.length === 60 && live.every(k => +k.slice(4, -3) >= 40) && dead.length === 150 && dead.every(k => +k.slice(4, -3) >= 150), 'jzh part: newest 60 live + newest 150 tombstones');
  ok(Object.keys(SM.normMk({ chinese: ch }).chinese).filter(k => ch[k].d).length === 300, 'local normMk still keeps 300 tombstones'); }

// ---------- 11. 國文 codec（jzh 的 d，JH_CHINESE_SPEC §4-5）----------
{ const DAY0 = Date.UTC(2025, 11, 31, 16), D = 864e5, CJK = /[㐀-鿿]/;
  const s = { u: { 'hl-g7a-u4': { ok: { c12: 2, y3: 1, o2: 2 }, best: 87, test: 90, n: 3, at: DAY0 + 40 * D + 5e6 }, 'kh-g8b-y1': { ok: { s30: 2, s1: 1 }, best: 50, n: 1 }, 'hl-g7b-z3': { ok: { d8: 1 }, best: 80, n: 2, at: DAY0 + 3 } }, m: { 'hl-g7a-m1': 85, 'kh-g8a-m3': 40 } };
  const d = JCC.pack(s);
  ok(same(Object.keys(d).sort(), ['hl7a', 'hl7b', 'kh8a', 'kh8b']) && Object.values(d).every(v => v.split('|').length === 16), 'codec pack: one key per book (<pub><grade><a|b>), 16 columns: ' + C(d));
  ok(d.hl7a.split('|')[3] === 'B' + 'A'.repeat(8) + 'g' + 'A'.repeat(15) + 'C.2f.2i.3.15' && d.hl7a.split('|')[15] === '2d' && d.kh8a.split('|')[15] === '0.0.14' && d.kh8b.split('|')[10] === 'Q' + 'A'.repeat(8) + 'C.1e.0.1' && d.hl7b.split('|')[14] === 'A'.repeat(19) + 'B.28.0.2.1',
    'codec pack: q 2 bit/格、3 格一字、結尾 A 省略；best.test.n.day 36 進位、後面空的段省略；語常 s1～s30 從格子 0 起；M＝m1.m2.m3');
  const back = JCC.unpack(d);
  ok(back.u['hl-g7a-u4'].at === DAY0 + 40 * D && same(Object.assign({}, back.u['hl-g7a-u4'], { at: 0 }), Object.assign({}, s.u['hl-g7a-u4'], { at: 0 })) && same(back.u['kh-g8b-y1'], s.u['kh-g8b-y1']) && same(back.m, s.m),
    'codec unpack(pack(s)) == s（at 變成那天 00:00 台北）');
  ok(same(JCC.unpack(d, s), { u: s.u, m: s.m }), 'codec unpack(d, base): base already holds everything → base back unchanged (at to the ms)');
  const s2 = { u: { 'hl-g7a-u4': { ok: { c12: 1, c1: 2 }, best: 95, test: 70, n: 9, at: DAY0 + 41 * D } }, m: { 'hl-g7a-m1': 60, 'hl-g7a-m2': 99 } }, mm = JCC.unpack(JCC.merge(d, JCC.pack(s2)), s), r = mm.u['hl-g7a-u4'];
  ok(same(r.ok, { c12: 2, y3: 1, o2: 2, c1: 2 }) && r.best === 95 && r.test === 90 && r.n === 9 && r.at === s.u['hl-g7a-u4'].at && mm.m['hl-g7a-m1'] === 85 && mm.m['hl-g7a-m2'] === 99 && mm.u['kh-g8b-y1'],
    'codec merge: 逐格取大、best／test／n 取大、day 取最早（同一天留本機毫秒）、M 各項取大、別的單元不少');
  // 亂數：merge 交換、結合、冪等；merge(pack A, pack B) == pack(欄位逐一合併的 A∪B)
  let seed = 11, bad = 0; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const UIDS = ['hl-g7a-u1', 'hl-g7a-u10', 'hl-g7a-y2', 'hl-g7b-z1', 'kh-g8a-u3', 'kh-g8b-y1', 'kh-g8b-z3'], CODES = ['y1', 'x8', 'c12', 'r6', 'm10', 'k1', 'd8', 'p10', 't6', 'o2'], SC = ['s1', 's15', 's30'], MIDS = ['hl-g7a-m1', 'hl-g7a-m3', 'kh-g8b-m2'];
  const gen = () => { const o = { u: {}, m: {} }; UIDS.forEach(id => { if (rnd(2)) return; const ok = {}, cs = /-y/.test(id) ? SC : CODES; cs.forEach(c => { if (rnd(3)) ok[c] = 1 + rnd(2); }); o.u[id] = { ok, best: rnd(101), test: rnd(101), n: rnd(100), at: rnd(3) ? DAY0 + rnd(900) * D + rnd(D) : 0 }; }); MIDS.forEach(id => { if (rnd(2)) o.m[id] = rnd(101); }); return o; };
  const lmerge = (a, b) => { const o = J(a); Object.keys(b.u).forEach(id => { const x = o.u[id], y = b.u[id]; if (!x) { o.u[id] = J(y); return; } Object.keys(y.ok).forEach(c => { x.ok[c] = Math.max(x.ok[c] || 0, y.ok[c]); }); ['best', 'test', 'n'].forEach(f => { x[f] = Math.max(x[f], y[f]); }); x.at = x.at && y.at ? Math.min(x.at, y.at) : x.at || y.at; }); Object.keys(b.m).forEach(id => { o.m[id] = Math.max(o.m[id] || 0, b.m[id]); }); return o; };
  for (let i = 0; i < 300; i++) {
    const A = gen(), B = gen(), Cc = gen(), a = JCC.pack(A), b = JCC.pack(B), c = JCC.pack(Cc);
    if (!same(JCC.merge(a, b), JCC.merge(b, a)) || !same(JCC.merge(a, JCC.merge(b, c)), JCC.merge(JCC.merge(a, b), c)) || !same(JCC.merge(a, a), a) || !same(JCC.merge(a), a)) bad++;
    if (!same(JCC.merge(a, b), JCC.pack(lmerge(A, B)))) bad++;
    if (!same(JCC.pack(JCC.unpack(a)), a)) bad++;
  }
  ok(!bad, 'codec random 300: merge commutative / associative / idempotent, == pack(field-wise A∪B), pack(unpack(d)) == d: bad ' + bad);
  // 之後的新版：看不懂的冊 key 照留；某欄多出看不懂的段 → 整欄跟著 n 大的那份；欄數不是 16 → 整冊取較長的
  const ext = Object.assign({}, d, { zz9: 'future', hl7a: d.hl7a.split('|').map((v, i) => (i === 3 ? 'B.1.1.50.1.0.extra' : v)).join('|') }), mx = JCC.merge(d, ext);
  ok(mx.zz9 === 'future' && mx.hl7a.split('|')[3] === 'B.1.1.50.1.0.extra' && JCC.merge(d, { hl7a: d.hl7a + '|x' }).hl7a === d.hl7a + '|x', 'codec: unknown book key kept; column with extra segments follows the bigger n; book with more columns kept whole');
  ok(same(JCC.merge({ hl7a: 5, kh8a: null, x: {} }), {}) && same(JCC.unpack({ hl7a: 'not|a|book' }), { u: {}, m: {} }) && same(JCC.pack({ u: { 'hl-g7a-u99': { best: 1 }, 'hl-g7a-m1': { best: 1 } }, m: { 'hl-g7a-u1': 50, 'hl-g7a-m4': 50 } }), {}), 'codec: junk values, wrong ids → ignored, never throws');
  // 家長貼上的課文（C 類）：codec 只認 u／m 的 id 與數字，任何中文、多出來的欄位都進不了 d
  const evil = { u: { 'hl-g7a-u2': { ok: { c1: 2, '哨兵': 2 }, best: 80, note: '哨兵課文', text: '哨兵' }, '哨兵': { best: 9 } }, m: { '哨兵': 9 }, kids_jh_zh_text: { wuxin: '哨兵課文' }, text: '哨兵' }, ed = JCC.pack(evil);
  ok(!CJK.test(JSON.stringify(ed)) && !/text/.test(JSON.stringify(ed)) && ed.hl7a, 'codec: pasted text / extra fields never reach d (only ids and numbers): ' + C(ed));
  const CAT = require(path.join(root, 'chinese', 'jh', 'data', 'catalog.js')), w = JCC.worst(CAT), wB = SM.bytes(w);
  ok(same(Object.keys(w).sort(), CAT.books.map(b => b.key).sort()) && wB <= 2600 && SM.bytes(JCC.merge(w, d)) <= wB, 'codec worst(catalog): every book, every cell 2, ' + wB + ' B（規格估 2,300）; merging any real d never makes it bigger'); }

// ---------- 12. 社會 codec SO（jso 的 d，G7_SOCIAL_SPEC §8-2）----------
{ const SOC = SM.JH_PARTS.jso.codec, S7 = require(path.join(root, 'social7', 's7-core.js')), cx = { window: {} }; cx.window = cx; vm.createContext(cx);
  vm.runInContext(fs.readFileSync(path.join(root, 'social7', 'catalog.js'), 'utf8'), cx); const CAT = cx.S7_CATALOG;
  const ids = S7.units(CAT).flatMap(u => Array.from({ length: 30 }, (_, i) => u.id + '-p' + String(i + 1).padStart(2, '0')).concat(Array.from({ length: 15 }, (_, i) => u.id + '-t' + String(i + 1).padStart(2, '0'))))
    .concat(CAT.books.flatMap(b => [1, 2, 3].flatMap(m => [1, 2, 3].flatMap(s => ['a', 'b', 'c'].map(x => b.id + 'm' + m + '-s' + s + x)))));
  ok(ids.length === 1719 && SOC.NQ === 1719 && ids.every(id => SOC.slot(id) === S7.slot(CAT, id) && SOC.idOf(SOC.slot(id)) === id) && ['g7ag1-x01', 'g7ag1-p31', 'g7xg1-p01', 'g7am4-s1a', ''].every(id => SOC.slot(id) === -1),
    'SO slot == S7.slot for all 1,719 ids (order fixed in the codec), idOf inverts it; x01 / out of range → -1');
  const s = { done: { g7ag1p1: 85, g7ag1t: 100, g7aM1: 70, g7bc6p3: 0 }, q: { 'g7ag1-p01': 2, 'g7ag1-t15': 1, 'g7bc6-t15': 2, 'g7bm3-s3c': 1, 'g7ag1-x01': 2 } }, d = SOC.pack(s);
  ok(same(Object.keys(d).sort(), ['done', 'q']) && same(d.done, { g7aM1: 70, g7ag1p1: 85, g7ag1t: 100, g7bc6p3: 0 }) && typeof d.q === 'string' && d.q.length <= 573 && !/x01/.test(C(d)), 'SO pack: done as is (0～100), q one flag string ≤ 573 chars, x01 not in d: ' + d.q.length);
  const back = SOC.unpack(d);
  ok(same(back.done, s.done) && same(back.q, { 'g7ag1-p01': 2, 'g7ag1-t15': 1, 'g7bc6-t15': 2, 'g7bm3-s3c': 1 }) && same(SOC.unpack(d, s), s), 'SO unpack(pack(s)) == s without x01; unpack(d, s) == s (x01 kept locally)');
  const s2 = { done: { g7ag1p1: 60, g7ag2p1: 90 }, q: { 'g7ag1-p01': 1, 'g7ag1-t15': 2, 'g7ah0-p01': 1 } }, m = SOC.unpack(SOC.merge(d, SOC.pack(s2)), s);
  ok(m.done.g7ag1p1 === 85 && m.done.g7ag2p1 === 90 && m.q['g7ag1-p01'] === 2 && m.q['g7ag1-t15'] === 2 && m.q['g7ah0-p01'] === 1 && same(m, S7.merge(s, s2)), 'SO merge: done / q take max (unpack(merge, local) == S7.merge)');
  let seed = 31, bad = 0; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const gen = () => { const o = { done: {}, q: {} }; for (let k = rnd(30); k > 0; k--) o.done[S7.units(CAT)[rnd(37)].id + ['p1', 'p2', 'p3', 't'][rnd(4)]] = rnd(101); for (let k = rnd(200); k > 0; k--) o.q[ids[rnd(ids.length)]] = 1 + rnd(2); return o; };
  for (let i = 0; i < 200; i++) {
    const A = gen(), B = gen(), Cc = gen(), a = SOC.pack(A), b = SOC.pack(B), c = SOC.pack(Cc);
    if (!same(SOC.merge(a, b), SOC.merge(b, a)) || !same(SOC.merge(a, SOC.merge(b, c)), SOC.merge(SOC.merge(a, b), c)) || !same(SOC.merge(a, a), a) || !same(SOC.merge(a, b), SOC.pack(S7.merge(A, B))) || !same(SOC.pack(SOC.unpack(a)), a)) bad++;
  }
  ok(!bad, 'SO random 200: merge commutative / associative / idempotent, == pack(S7.merge(A, B)), pack(unpack(d)) == d: bad ' + bad);
  ok(SOC.merge({ zz: 'future', done: { g7ag1p1: 'x', bad: 5 }, q: 5 }, d).zz === 'future' && same(SOC.merge({ done: 'x', q: {} }), {}) && same(SOC.pack({ q: { 'g7ag1-p01': '哨兵' }, done: { '哨兵': 9 } }), {}), 'SO: unknown key kept; junk ignored, never throws');
  const w = SOC.worst(), wB = SM.bytes(w);
  ok(Object.keys(w.done).length === 154 + 74 && w.q === 'q'.repeat(573) && wB <= 4000 && SM.bytes(SOC.merge(w, d)) === wB, 'SO worst: 154 done keys + 37×2 kids-lock n/b + 1,719 q all 2 = ' + wB + ' B（規格估 2,300＋690＋n/b 約 900）');
  ok(same(SOC.add(s, 'q', 'g7ag1-p02', 1).q, Object.assign({}, s.q, { 'g7ag1-p02': 1 })) && SOC.add(s, 'done', 'g7ag1p1', 40).done.g7ag1p1 === 85 && SOC.add(s, 'done', 'g7ag1p1', 95).done.g7ag1p1 === 95 && SOC.add(s, 'q', 'g7ag1-x02', 1) === null && SOC.add(s, 'u', 'g7ag1p1', 1) === null,
    'SO add (KidsJH.put so): take max; x01 / wrong section → null (page stores it itself)'); }

// ---------- 13. 自然 codec SC（jsc 的 d，G7_SCIENCE_SPEC §7-3）----------
{ const SCC = SM.JH_PARTS.jsc.codec, DAY0 = Date.UTC(2025, 11, 31, 16), D = 864e5;
  const s = { u: { g7a3: { ok: { 0: 2, 12: 1, 71: 2 }, cz: 87, qz: 90, test: 88, lv: 4, n: 3, l: [80, 0], f: [3, 7, 19], at: DAY0 + 40 * D + 5e6 }, g7b20: { qz: 50 }, g8a1: { ok: { 5: 1 } } } }, d = SCC.pack(s);
  ok(same(Object.keys(d).sort(), ['s7a', 's7b', 's8a']) && d.s7a.split('|').length === 3 && d.s7a.split('|')[2] === 'gAAAQAAAAAAAAAAAAAAAAAAC.2f.2i.2g.4.3.28..ICAC.15' && d.s7b.split('|').length === 20 && d.s7b.split('|')[19] === '..1e',
    'SC pack: book key s<grade><a|b>, column = section number; q.cz.qz.test.lv.n.l1.l2.F.day, empty trailing segments dropped: ' + C(d));
  const back = SCC.unpack(d);
  ok(back.u.g7a3.at === DAY0 + 40 * D && same(Object.assign({}, back.u.g7a3, { at: 0 }), Object.assign({}, s.u.g7a3, { at: 0 })) && same(back.u.g7b20, s.u.g7b20) && same(SCC.unpack(d, s), s), 'SC unpack(pack(s)) == s (at → 00:00 Taipei); unpack(d, s) == s to the ms');
  let seed = 41, bad = 0; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const UIDS = ['g7a1', 'g7a3', 'g7a21', 'g7b1', 'g7b20', 'g8a2'];
  const gen = () => { const o = { u: {} }; UIDS.forEach(id => { if (rnd(2)) return; const ok = {}, f = []; for (let k = rnd(20); k > 0; k--) ok[rnd(72)] = 1 + rnd(2); for (let j = 0; j < 20; j++) if (!rnd(3)) f.push(j);
    o.u[id] = { ok, cz: rnd(101), qz: rnd(101), test: rnd(101), lv: rnd(100), n: rnd(100), l: [rnd(101), rnd(101)], f, at: rnd(3) ? DAY0 + rnd(900) * D + rnd(D) : 0 }; }); return o; };
  const lmerge = (a, b) => { const o = J(a); Object.keys(b.u).forEach(id => { const x = o.u[id], y = b.u[id]; if (!x) { o.u[id] = J(y); return; } Object.keys(y.ok).forEach(c => { x.ok[c] = Math.max(x.ok[c] || 0, y.ok[c]); }); ['cz', 'qz', 'test', 'lv', 'n'].forEach(f => { x[f] = Math.max(x[f], y[f]); }); x.l = [0, 1].map(i => Math.max(x.l[i], y.l[i])); x.f = [...new Set(x.f.concat(y.f))].sort((p, q) => p - q); x.at = x.at && y.at ? Math.min(x.at, y.at) : x.at || y.at; }); return o; };
  for (let i = 0; i < 300; i++) {
    const A = gen(), B = gen(), Cc = gen(), a = SCC.pack(A), b = SCC.pack(B), c = SCC.pack(Cc);
    if (!same(SCC.merge(a, b), SCC.merge(b, a)) || !same(SCC.merge(a, SCC.merge(b, c)), SCC.merge(SCC.merge(a, b), c)) || !same(SCC.merge(a, a), a) || !same(SCC.merge(a, b), SCC.pack(lmerge(A, B))) || !same(SCC.pack(SCC.unpack(a)), a)) bad++;
  }
  ok(!bad, 'SC random 300: merge commutative / associative / idempotent, == pack(field-wise A∪B), pack(unpack(d)) == d: bad ' + bad);
  const ext = Object.assign({}, d, { zz: 'future', s7a: d.s7a.split('|').map((v, i) => (i === 2 ? v + '.x' : v)).join('|') });
  ok(SCC.merge(d, ext).zz === 'future' && SCC.merge(d, ext).s7a.split('|')[2] === ext.s7a.split('|')[2] && same(SCC.merge({ s7a: 5, x: {} }), {}) && same(SCC.pack({ u: { g7a0: { qz: 9 }, g7a41: { qz: 9 }, 'g7a1-x': { qz: 9 }, g7a2: { ok: { 72: 2, '哨兵': 2 }, f: [20, -1, '3'] } } }), {}),
    'SC: unknown book key kept; column with extra segments follows the bigger n; junk / wrong ids ignored, never throws');
  const w = SCC.worst(), wB = SM.bytes(w);
  ok(w.s7a.split('|').length === 21 && w.s7b.split('|').length === 20 && wB <= 2400 && SM.bytes(SCC.merge(w, d)) <= wB + SM.bytes({ s8a: d.s8a }), 'SC worst (41 sections, every cell 2, scores 100, all cards): ' + wB + ' B（規格估 2,285）');
  // KidsJH.put('sc', 'u', 單元, 整筆)：大或一樣 → 原樣（at 留毫秒）；比本機小的欄位不會往下蓋
  const a1 = SCC.add(s, 'u', 'g7a3', Object.assign({}, s.u.g7a3, { qz: 95 })).u.g7a3, a2 = SCC.add(s, 'u', 'g7a3', { qz: 10, cz: 99 }).u.g7a3;
  ok(a1.qz === 95 && a1.at === s.u.g7a3.at && a1.cz === 87 && a2.qz === 90 && a2.cz === 99 && a2.at === s.u.g7a3.at && same(a2.f, [3, 7, 19]) && SCC.add(s, 'u', 'g7a', { qz: 9 }) === null && SCC.add(s, 'x', 'g7a1', { qz: 9 }) === null && SCC.add({}, 'u', 'g7a1', {}) === null,
    'SC add (KidsJH.put sc): never lowers a field, keeps at to the ms; bad id / section / empty record → null'); }

// ---------- 14. 國二英文 ke 進 jen（EN；G8_ENGLISH_SPEC §11）----------
{ const ENC = SM.JH_PARTS.jen.codec, T = t => new Date(t).toISOString();
  const agg = { 'tb:en-g8a-u1:ro:s1': { n: 3, k: 2, fc: 5 }, 'tb:en-g8b-u6:rd:2q1': { n: 1, k: 0 }, 'tb:en-g7a-u1:ro:s1': { n: 1, k: 1, fc: 5 }, 'w:apple:spell': { n: 2, k: 1, fc: 9 } };
  const learned = { 'tb:en-g8a-u1': { at: T(1.8e12), score: '14/15' }, 'tb:en-g7a-u1': { at: T(1.7e12) }, 'word:apple': { at: T(1.7e12) }, 'tb:en-g8b-u2': { removedAt: T(1.81e12) } };
  const doc = SM.normalize({ agg, learned, done: { tb: { 'en-g8a-u1': { best: 90, last: 90, at: 1 } } } }), { main, parts } = SM.splitJH(doc, ['jen']), o = ENC.unpack(parts.jen.d);
  ok(Object.keys(main.agg).sort().join() === 'tb:en-g7a-u1:ro:s1,w:apple:spell' && Object.keys(main.learned).sort().join() === 'tb:en-g7a-u1,word:apple' && parts.jen.done.tb['en-g8a-u1'],
    'split: main keeps 國一 / 五年級 / 單字 ke; jen takes tb:en-g8* agg + learned (+ tb)');
  ok(same(Object.keys(o.agg).sort(), ['tb:en-g8a-u1:ro:s1', 'tb:en-g8b-u6:rd:2q1']) && o.agg['tb:en-g8a-u1:ro:s1'].k === 2 && o.agg['tb:en-g8b-u6:rd:2q1'].k === 0 && same(o.learned, { 'tb:en-g8a-u1': learned['tb:en-g8a-u1'], 'tb:en-g8b-u2': learned['tb:en-g8b-u2'] }),
    'EN d round trip: answered-correct count (capped 2) per G8 question, learned at / score / removedAt to the ms');
  ok(same(SM.normalize(SM.joinJH(main, parts)).learned, doc.learned) && same(Object.keys(SM.normalize(SM.joinJH(main, parts)).agg).sort(), Object.keys(doc.agg).sort()), 'joinJH(split) puts G8 ke back');
  ok(SM.bytes(SM.packDoc(SM.stripJH(doc, ['jen']), null, 0)) === SM.bytes(SM.packDoc(SM.normalize({ agg: main.agg, learned: main.learned }), null, 0)), 'main (wire form) after strip == main without G8 at all → main +0 B from G8');
  const loc = { agg: { 'tb:en-g8a-u1:ro:s1': { n: 9, k: 1, fc: 3 }, 'w:x:spell': { n: 1, k: 0 } }, learned: {} }, u = ENC.unpack(parts.jen.d, loc);
  ok(same(u.agg['tb:en-g8a-u1:ro:s1'], { n: 9, k: 2, fc: 3 }) && same(u.agg['w:x:spell'], loc.agg['w:x:spell']) && u.agg['tb:en-g8b-u6:rd:2q1'] && u.learned['tb:en-g8a-u1'] && same(ENC.unpack(null, loc), loc), 'EN unpack(d, local): n／k max, fc earliest, other local ke untouched; unpack(null, local) == local');
  let seed = 51, bad = 0; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const gen = () => { const a = {}, l = {}; for (let k = rnd(40); k > 0; k--) a['tb:en-g8' + 'ab'[rnd(2)] + '-u' + (1 + rnd(6)) + ':ro:s' + rnd(50)] = rnd(3) ? { n: 1 + rnd(9), k: rnd(4), fc: 1e12 + rnd(1e6) } : { n: 1, k: 0 }; for (let k = rnd(6); k > 0; k--) l['tb:en-g8a-u' + (1 + rnd(6))] = rnd(4) ? { at: T(1.7e12 + rnd(1e9)), score: rnd(16) + '/15' } : { removedAt: T(1.7e12 + rnd(1e9)) }; return ENC.pack({ agg: a, learned: l }); };
  for (let i = 0; i < 100; i++) { const a = gen(), b = gen(), c = gen(); if (!same(ENC.merge(a, b), ENC.merge(b, a)) || !same(ENC.merge(a, ENC.merge(b, c)), ENC.merge(ENC.merge(a, b), c)) || !same(ENC.merge(a, a), a) || !same(ENC.merge(a), a)) bad++; }
  ok(!bad && ENC.merge({ zz: 'future' }, parts.jen.d).zz === 'future' && same(ENC.merge({ a: 5, l: 'junk' }), {}), 'EN random 100: merge commutative / associative / idempotent; unknown key kept; junk ignored: bad ' + bad); }

// ---------- 6b／7. stripJH：只拿掉 ok 的分區 ----------
{ const d = SM.normalize(fullDoc());
  ok(same(SM.stripJH(d, []), Object.assign({}, d, { mk: d.mk, done: d.done })) && jenIds(SM.stripJH(d, [])).length === 3, 'no ok part → main keeps everything');
  const s = SM.stripJH(d, ['jen']);
  ok(!jenIds(s).length && Object.keys(s.mk.chinese).filter(isJ.jzh).length === 2 && Object.keys(s.mk.social).filter(isJ.jso).length === 1, 'only jen ok → only jen items leave main; jc:/s7: stay');
  ok(jenIds(d).length === 3, 'stripJH does not touch its input'); }

// ---------- syncPart（純函式；任何分區都能跑，國文用來測合約）----------
function partServer(opts) {
  const S = { docs: new Map(), ver: 0, puts: 0, failPut: 0 };
  S.io = (local) => ({
    get: async (c, P) => { if (opts && opts.oldBackend) return { doc: J(S.main || { v: 9, log: [] }), etag: 'm' }; const d = S.docs.get(P); return d ? { doc: J(d.doc), etag: d.etag } : null; },
    put: async (c, P, doc, et) => { if (S.failPut) { S.failPut--; throw Object.assign(new Error('HTTP 500'), { status: 500 }); } const d = S.docs.get(P); if (d ? d.etag !== et : et) return { conflict: true }; if (!d && et == null && S.docs.has(P)) return { conflict: true }; S.docs.set(P, { doc: J(doc), etag: 'e' + (++S.ver) }); S.puts++; return {}; },
    readLocal: () => J(local.v), writeLocal: p => { local.v = Object.assign({}, local.v, { mk: SM.mergeMk(local.v.mk, p.mk), done: SM.mergeDone(local.v.done, p.done) }, p.d ? { d: JCC.merge(local.v.d, p.d) } : {}); }
  });
  return S;
}
(async () => {
  // 第一次：404 → 建立；第二次一樣 → 不 PUT（same）
  { const S = partServer(), L = { v: fullDoc() };
    let r = await SM.syncPart(S.io(L), 'K', 'jen');
    ok(r.ok && r.puts === 1 && same(Object.keys(S.docs.get('jen').doc.done.tb).sort(), Object.keys(TB7).sort()) && S.docs.get('jen').doc.part === 'jen' && S.docs.get('jen').doc.v === 1, 'syncPart jen: 404 → creates the part with local en-g7/g8 tb only');
    r = await SM.syncPart(S.io(L), 'K', 'jen'); ok(r.ok && r.same && S.puts === 1, 'second run, nothing new → no PUT (same)');
    const B = { v: { done: { tb: { 'en-g7a-u1': { best: 95, last: 95, at: 900 } } } } }; r = await SM.syncPart(S.io(B), 'K', 'jen');
    ok(r.puts === 1 && same(Object.keys(tbOf(B.v)).sort(), Object.keys(TB7).sort()) && tbOf(B.v)['en-g7a-u1'].best === 95 && S.docs.get('jen').doc.done.tb['en-g7a-u1'].best === 95, 'other device: gets every jen tb into local (union), its better score goes up');
    const E = { v: { done: { tb: TB5 } } }, S2 = partServer(); r = await SM.syncPart(S2.io(E), 'K', 'jen');
    ok(r.ok && r.empty && !S2.puts && !S2.docs.size, 'nothing for jen locally, part missing → no PUT (empty)'); }
  // 9. v:2 → 只讀不寫
  { const S = partServer(); S.docs.set('jen', { doc: { v: 2, part: 'jen', done: { tb: { 'en-g7b-u2': { best: 50, last: 50, at: 5 } } }, z: 'new field' }, etag: 'e0' });
    const L = { v: fullDoc() }, r = await SM.syncPart(S.io(L), 'K', 'jen');
    ok(r.ok && r.readOnly && !S.puts && S.docs.get('jen').doc.z === 'new field' && tbOf(L.v)['en-g7b-u2'], 'part v:2 → read only: local gets its items, no PUT, new fields untouched'); }
  // 6. 舊後端：GET ?part= 回主文件 → off、不 PUT
  { const S = partServer({ oldBackend: true }), L = { v: fullDoc() }, r = await SM.syncPart(S.io(L), 'K', 'jen');
    ok(!r.ok && r.off && !S.puts, 'old backend (main doc back for ?part=) → off, no PUT'); }
  // d 原樣帶著（之後有 codec 的新版寫的）
  { const S = partServer(); S.docs.set('jen', { doc: { v: 1, part: 'jen', d: { x: 'keep' } }, etag: 'e0' });
    const r = await SM.syncPart(S.io({ v: fullDoc() }), 'K', 'jen'); ok(r.puts === 1 && S.docs.get('jen').doc.d.x === 'keep', 'part d written by a newer device is carried through unchanged'); }
  // 412 → 重讀重合併
  { const S = partServer(), L = { v: fullDoc() }, io = S.io(L), put0 = io.put; let n = 0;
    io.put = async (c, P, d, et) => { if (!n++) { S.docs.set('jen', { doc: { v: 1, part: 'jen', done: { tb: { 'en-g7b-m3': { best: 40, last: 40, at: 7 } } } }, etag: 'eX' }); return { conflict: true }; } return put0(c, P, d, et); };
    const r = await SM.syncPart(io, 'K', 'jen'); ok(r.ok && r.puts === 1 && S.docs.get('jen').doc.done.tb['en-g7b-m3'] && S.docs.get('jen').doc.done.tb['en-g7a-u1'] && tbOf(L.v)['en-g7b-m3'], 'conflict (another device created first) → re-read, merge, PUT both'); }
  // 10. 刪除不復活（用國文合約跑 syncPart）
  { const S = partServer(), A = { v: { mk: { chinese: { 'jc:x:c1': mkE(100) } } } }, B = { v: { mk: { chinese: { 'jc:x:c1': mkE(100) } } } };
    await SM.syncPart(S.io(A), 'K', 'jzh'); await SM.syncPart(S.io(B), 'K', 'jzh');
    A.v.mk.chinese['jc:x:c1'] = mkE(200, 1); await SM.syncPart(S.io(A), 'K', 'jzh'); await SM.syncPart(S.io(B), 'K', 'jzh');
    ok(S.docs.get('jzh').doc.mk.chinese['jc:x:c1'].d === 1 && B.v.mk.chinese['jc:x:c1'].d === 1, 'graduated (tombstone) on A + stale live on B → tombstone wins in part and on B');
    const m = SM.merge(SM.normalize({ mk: { chinese: { 'jc:x:c1': mkE(100) } } }), SM.normalize({ mk: { chinese: { 'jc:x:c1': mkE(200, 1) } } }));
    ok(m.mk.chinese['jc:x:c1'].d === 1, 'same through the main doc'); }

  // ---------- 3／4／5. 新舊雙向（主文件 syncOnce＋分區），舊版 = 1203、1126 ----------
  for (const [label, OLDV] of [['old-1203', OLD], ['old-1126', OLD2]]) {
    const server = { doc: { v: 9, log: [] }, etag: 0 }, parts = partServer();
    const mainIo = (dev) => ({ get: async () => ({ doc: J(server.doc), etag: server.etag }), put: async (c, d, e) => { if (e !== server.etag) return { conflict: true }; server.doc = J(d); server.etag++; return {}; },
      readLocal: () => J(dev.v), writeLocal: d => { dev.v = J(d); } });
    const okSet = new Set();
    const runNew = async dev => { const s = okSet.size ? d => SM.stripJH(d, [...okSet]) : null; const r = await SM.syncOnce(mainIo(dev), 'K', { now: NOW, strip: s }); const p = await SM.syncPart(parts.io(dev), 'K', 'jen'); if (p.ok && (p.puts || p.same)) okSet.add('jen'); return r; };
    const runOld = dev => OLDV.syncOnce(mainIo(dev), 'K', { now: NOW });
    // 舊版裝置本機整份（含國一英文 tb、國文 jc:、社會 s7:）寫回主文件
    const Od = { v: fullDoc() }, Nd = { v: { log: [], done: { tb: { 'hanlin-5-u2': { best: 77, last: 77, at: 50 } } } } };
    let err = null;
    try {
      await runOld(Od);
      ok(jenIds(server.doc).length === 3, label + ': old device writes jen tb into the main doc (expected during transition)');
      await runNew(Nd);
      ok(same(jenIds(Nd.v).sort(), Object.keys(TB7).sort()) && jenIds(parts.docs.get('jen').doc).length === 3, label + ': new device: local has every jen tb, jen part got them');
      ok(jenIds(server.doc).length === 3, label + ': first new sync: main still carries jen tb (part not ok yet when main was PUT)');
      await runNew(Nd);
      ok(!jenIds(server.doc).length && Object.keys(SM.normalize(server.doc).mk.chinese).filter(isJ.jzh).length === 2 && Object.keys(SM.normalize(server.doc).mk.social).filter(isJ.jso).length === 1, label + ': next new sync: main drops jen tb (jen ok); jc:/s7: stay in main (their parts not ok in this run)');
      ok(same(jenIds(Nd.v).sort(), Object.keys(TB7).sort()), label + ': new device local still has every jen tb after strip');
      // 舊版再寫一次（它本機還有 → 主文件又帶上），新版收斂
      await runOld(Od); await runNew(Nd); await runNew(Nd);
      const s1 = C(server.doc), p1 = C(parts.docs.get('jen').doc);
      await runOld(Od); await runNew(Nd); await runNew(Nd);
      ok(C(server.doc) === s1 && C(parts.docs.get('jen').doc) === p1 && !jenIds(server.doc).length, label + ': old writes again → same result (no loss, no duplicate), new converges');
      // 3. 新 → 舊：新版寫的主文件給舊版合併 → 國語、數學、英文一筆不少（舊版本機本來就有的 jen tb 也不少）
      const Fresh = { v: { log: [] } }; await runOld(Fresh);
      const fm = OLDV.normalize(Fresh.v);
      ok(fm.mk.chinese['zh1-05:q1'] && fm.mk.math['g5b1:q1'] && tbOf(Fresh.v)['hanlin-5-u1'] && tbOf(Fresh.v)['hanlin-5-u2'] && !jenIds(Fresh.v).length, label + ': new → old: a fresh old device gets 國語／數學／五年級英文 from main; jen tb not in main (lives in the part)');
      ok(jenIds(Od.v).length === 3, label + ': old device keeps its own jen tb locally (never deleted by the round trip)');
      const last = await runNew(Nd); ok(last.ok && last.puts === 0, label + ': new device converges (nothing to PUT)');
    } catch (e) { err = e; }
    ok(!err, label + ': no error ' + (err && err.stack));
  }

  // ---------- 15. 國二 ke：新版 ↔ 12-03b 版（jen 沒有 codec）↔ 1203 版（沒有分區）：誰都不會洗掉或弄壞國二 ke ----------
  { const OLDB = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1203b.js')), ENC = SM.JH_PARTS.jen.codec, T = t => new Date(t).toISOString();
    const server = { doc: { v: 9, log: [] }, etag: 0 }, parts = partServer(), okSet = new Set(), isG8 = k => /^tb:en-g8/.test(k);
    const mainIo = dev => ({ get: async () => ({ doc: J(server.doc), etag: server.etag }), put: async (c, d, e) => { if (e !== server.etag) return { conflict: true }; server.doc = J(d); server.etag++; return {}; }, readLocal: () => J(dev.v), writeLocal: d => { dev.v = J(d); } });
    const partIo = (dev, withKe) => { const io = parts.io({ v: null }); io.readLocal = () => J(dev.v); io.writeLocal = p => { dev.v = Object.assign({}, dev.v, { mk: SM.mergeMk(dev.v.mk, p.mk), done: SM.mergeDone(dev.v.done, p.done) }, withKe && p.d ? ENC.unpack(p.d, dev.v) : {}); }; return io; };
    const runNew = async dev => { await SM.syncOnce(mainIo(dev), 'K', { now: NOW, strip: okSet.size ? d => SM.stripJH(d, [...okSet]) : null }); const p = await SM.syncPart(partIo(dev, true), 'K', 'jen'); if (p.ok && (p.puts || p.same)) okSet.add('jen'); };
    const runOldB = async dev => { await OLDB.syncOnce(mainIo(dev), 'K', { now: NOW, strip: d => OLDB.stripJH(d, ['jen']) }); return OLDB.syncPart(partIo(dev, false), 'K', 'jen'); };
    const g8 = d => Object.keys(SM.normalize(d).agg).filter(isG8).sort().join(), g8L = d => Object.keys(SM.normalize(d).learned).filter(isG8).sort().join(), jenD = () => ENC.unpack(parts.docs.get('jen').doc.d);
    const N = { v: { log: [], agg: { 'tb:en-g8a-u1:ro:s1': { n: 3, k: 2, fc: 5 }, 'tb:en-g8a-u1:sp:s1': { n: 1, k: 1, fc: 6 }, 'tb:en-g7a-u1:ro:s1': { n: 1, k: 1, fc: 5 } }, learned: { 'tb:en-g8a-u1': { at: T(1.8e12), score: '15/15' } } } };
    const O = { v: { log: [], done: { tb: { 'en-g7a-u2': { best: 50, last: 50, at: 9 } } } } }, P0 = { v: { log: [], agg: { 'tb:en-g8b-u2:ro:s9': { n: 1, k: 1, fc: 7 } } } };
    let err = null;
    try {
      await runNew(N);
      ok(g8(server.doc) === 'tb:en-g8a-u1:ro:s1,tb:en-g8a-u1:sp:s1' && Object.keys(jenD().agg).length === 2 && jenD().learned['tb:en-g8a-u1'], 'G8 ke: first new sync → jen d gets G8 agg + learned; main still carries them (jen not ok yet)');
      await runNew(N);
      ok(!g8(server.doc) && !g8L(server.doc) && SM.normalize(server.doc).agg['tb:en-g7a-u1:ro:s1'] && g8(N.v) === 'tb:en-g8a-u1:ro:s1,tb:en-g8a-u1:sp:s1', 'G8 ke: next sync → main drops G8 ke (國一 stays), local keeps it');
      const d0 = C(parts.docs.get('jen').doc.d), p0 = parts.puts, r = await runOldB(O);
      ok(r.ok && parts.puts === p0 + 1 && C(parts.docs.get('jen').doc.d) === d0 && parts.docs.get('jen').doc.done.tb['en-g7a-u2'] && !g8(O.v), 'G8 ke: 12-03b device (jen without codec) PUTs jen with its new tb → G8 d carried unchanged; it never sees G8 ke');
      await OLD.syncOnce(mainIo(P0), 'K', { now: NOW });
      ok(g8(server.doc) === 'tb:en-g8b-u2:ro:s9', 'G8 ke: 1203 device (no parts) writes its own G8 agg back into main (transition)');
      await runNew(N);
      ok(!g8(server.doc) && g8(N.v).includes('tb:en-g8b-u2:ro:s9') && jenD().agg['tb:en-g8b-u2:ro:s9'] && jenD().agg['tb:en-g8b-u2:ro:s9'].k === 1, 'G8 ke: new device takes the old one\'s G8 ke from main into local + jen, then drops it from main');
      await OLD.syncOnce(mainIo(P0), 'K', { now: NOW }); await runOldB(O); await runNew(N); await runNew(N);
      const s1 = C(server.doc), j1 = C(parts.docs.get('jen').doc);
      await OLD.syncOnce(mainIo(P0), 'K', { now: NOW }); await runOldB(O); await runNew(N); await runNew(N);
      ok(C(server.doc) === s1 && C(parts.docs.get('jen').doc) === j1 && Object.keys(jenD().agg).length === 3 && g8(P0.v) === 'tb:en-g8b-u2:ro:s9', 'G8 ke: old devices sync again → same result, nothing lost or duplicated; old device keeps its own G8 ke');
      const F = { v: { log: [] } }; await runOldB(F);
      ok(!g8(F.v) && C(parts.docs.get('jen').doc) === j1, 'G8 ke: fresh 12-03b device: no G8 ke from main, jen d untouched');
    } catch (e) { err = e; }
    ok(!err, 'G8 ke old/new round trip: no error ' + (err && err.stack)); }

  // ---------- 7. ok 規則：分區 PUT 失敗 → 主文件照舊帶著；成功後才拿掉（syncOnce＋syncPart 照 sync.js 的順序）----------
  { const server = { doc: { v: 9, log: [] }, etag: 0 }, parts = partServer(), dev = { v: fullDoc() }, okSet = new Set();
    const mainIo = { get: async () => ({ doc: J(server.doc), etag: server.etag }), put: async (c, d, e) => { server.doc = J(d); server.etag++; return {}; }, readLocal: () => J(dev.v), writeLocal: d => { dev.v = J(d); } };
    const run = async () => { await SM.syncOnce(mainIo, 'K', { now: NOW, strip: okSet.size ? d => SM.stripJH(d, [...okSet]) : null }); try { const p = await SM.syncPart(parts.io(dev), 'K', 'jen'); if (p.ok && (p.puts || p.same)) okSet.add('jen'); } catch (e) { } };
    parts.failPut = 2; await run(); await run();
    ok(!okSet.size && jenIds(server.doc).length === 3, 'part PUT fails twice → ok never set, main keeps jen tb');
    await run(); ok(okSet.has('jen') && jenIds(server.doc).length === 3, 'part PUT succeeds → ok set (main of this round already went up with them)');
    await run(); ok(!jenIds(server.doc).length && jenIds(parts.docs.get('jen').doc).length === 3, 'next round: main drops jen tb, part has them'); }

  // ---------- sync.js 整支（vm）：假 kids-sync 認得 ?part= ----------
  await syncJsTests();
  console.log(`sync-jh: ${pass} passed, ${fail} failed`);
  if (fail) process.exitCode = 1;
  process.exit();
})().catch(e => { console.error(e); process.exit(1); });

function harness(opts) {
  opts = opts || {};
  const server = { docs: new Map(), ver: 0, calls: [], oldBackend: !!opts.oldBackend, failPartPut: 0 };
  async function fakeFetch(url, o) {
    o = o || {}; const u = new URL(url), method = o.method || 'GET', code = (u.searchParams.get('code') || '').replace('-', ''), part = server.oldBackend ? null : u.searchParams.get('part');
    server.calls.push({ method, part, url });
    const resp = (status, json, h) => ({ status, ok: status >= 200 && status < 300, headers: { get: k => (h || {})[k] || null }, json: async () => json });
    if (part != null && !SM.JH_PART_RE.test(part)) return resp(400);
    const key = code + (part ? '.' + part : ''), d = server.docs.get(key);
    if (method === 'GET') { if (!d) return resp(404); if (u.searchParams.get('since') === d.etag) return resp(204, null, { 'X-Sync-Etag': d.etag }); return resp(200, JSON.parse(d.text), { 'X-Sync-Etag': d.etag }); }
    if (method === 'PUT') {
      const im = o.headers && o.headers['If-Match'], body = JSON.parse(o.body);
      if (part) {
        if (server.failPartPut) { server.failPartPut--; return resp(500); }
        if (!server.docs.has(code)) return resp(409); if (body.part !== part) return resp(400);
        if (im ? !d || im !== d.etag : d) return resp(412);
      } else { if (!d) return resp(404); if (typeof body.part === 'string') return resp(400); if (im && im !== d.etag) return resp(412); }
      const etag = '"v' + (++server.ver) + '"'; server.docs.set(key, { text: o.body, etag }); return resp(200, {}, { 'X-Sync-Etag': etag });
    }
    return resp(405);
  }
  const FILES = ['syncmerge.js', 'completion.js', 'syncauto.js', 'sync.js'].map(f => [f, fs.readFileSync(path.join(root, f), 'utf8')]), live = [];   // completion.js：KidsJH.put 沒有 KidsDone 時用 KidsCompletion.record
  const fakeEl = () => ({ className: '', style: {}, classList: { contains: () => false, add() { }, remove() { } }, setAttribute() { }, addEventListener() { }, remove() { }, appendChild() { }, insertAdjacentElement() { }, getBoundingClientRect: () => ({}) });
  function device(store, extra) {
    const L = {}, timers = new Set(); let closed = false;
    const st = (f, ms) => { if (closed || ms > 5000 || ms === 200) return 0;   // 200＝開頁的自動完整同步：落在哪一步看電腦快慢，會讓「第 1 次／第 2 次同步」數錯（電腦忙時偶發失敗）
      const id = setTimeout(() => { timers.delete(id); if (!closed) f(); }, ms); timers.add(id); return id; };
    const ls = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k), key: i => [...store.keys()][i] || null, get length() { return store.size; } };
    const doc = { visibilityState: 'visible', readyState: 'complete', head: fakeEl(), body: fakeEl(), documentElement: fakeEl(), querySelector: () => null, querySelectorAll: () => [], createElement: fakeEl, addEventListener() { } };
    const ctx = Object.assign({ console, localStorage: ls, document: doc, navigator: { onLine: true }, location: { hostname: 'localhost', origin: 'http://localhost:8', hash: '', replace() { } }, fetch: fakeFetch, TextEncoder,
      atob: s => Buffer.from(s, 'base64').toString('binary'), setTimeout: st, clearTimeout: id => { clearTimeout(id); timers.delete(id); }, setInterval: () => 0, Date, URL, JSON, Math, Promise, matchMedia: () => ({ matches: false }),
      CustomEvent: class { constructor(t, o) { this.type = t; this.detail = o && o.detail; } }, __KIDS_TEST_SYNC_URL: 'http://127.0.0.1:9/api/sync', frames: { length: 0 }, innerWidth: 820 }, extra || {});
    ctx.window = ctx; ctx.top = ctx; ctx.globalThis = ctx; ctx.addEventListener = (k, f) => { (L[k] = L[k] || []).push(f); }; ctx.dispatchEvent = () => { };
    vm.createContext(ctx); FILES.forEach(([f, s]) => vm.runInContext(s, ctx, { filename: f }));
    const D = { store, ctx, K: ctx.KESync, JH: ctx.KidsJH, get: (k, d) => { const v = store.get(k); return v == null ? d : JSON.parse(v); }, set: (k, v) => store.set(k, JSON.stringify(v)), close() { closed = true; timers.forEach(clearTimeout); } };
    live.push(D); return D;
  }
  const seed = () => { server.docs.set('ABCDEFGH', { text: JSON.stringify({ v: 9, log: [] }), etag: '"v' + (++server.ver) + '"' }); };
  seed();
  return { server, device, main: () => JSON.parse(server.docs.get('ABCDEFGH').text), part: P => { const d = server.docs.get('ABCDEFGH.' + P); return d ? JSON.parse(d.text) : null; }, closeAll: () => live.forEach(d => d.close()) };
}
const storeWith = o => new Map([['ke_sync', JSON.stringify({ code: 'ABCD-EFGH' })]].concat(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)])));

async function syncJsTests() {
  const SENT = Array.from({ length: 6 }, (_, i) => '哨兵段落' + i + '：' + Math.random().toString(36).slice(2) + '這是家長貼上的課文文字不准外流').join('\n');
  // A：新版，本機有國一英文 tb＋國語錯題＋家長貼上的課文（C 類，絕不同步）
  { const H = harness();
    const A = H.device(storeWith({ kids_done: fullDoc().done, kids_mistakes: fullDoc().mk, kids_jh_zh_text: { beiying: SENT }, kids_jh_zh: { u: { 'hl-g7a-u4': { ok: { c1: 2, y2: 1 }, best: 90, test: 85, n: 2, at: NOW } }, m: { 'hl-g7a-m1': 70 } } }));
    await A.K.syncNow('full'); await sleep(50);
    ok(H.part('jen') && same(Object.keys(H.part('jen').done.tb).sort(), Object.keys(TB7).sort()), 'sync.js: first sync creates jen with the en-g7/g8 tb');
    { const o = H.server.calls.filter(c => c.method === 'PUT').map(c => c.part || 'main'); ok(!jenIds(H.main()).length && o.indexOf('jen') >= 0 && o.indexOf('jen') < o.indexOf('main'), 'sync.js: first sync: jen is written before main, so main already leaves out what jen has: ' + o); }
    const e1 = A.get('ke_sync_jh', {}).jen; ok(e1 && e1.c === 'ABCD-EFGH' && e1.ok > 0 && e1.etag, 'sync.js: ke_sync_jh.jen = {c, etag, ok}');
    A.set('kids_done', Object.assign({}, A.get('kids_done'), { mg: { g5b1q: 81 } })); await A.K.syncNow('full'); await sleep(50);
    ok(!jenIds(H.main()).length && tbOf(H.main())['hanlin-5-u1'] && jenIds({ done: A.get('kids_done') }).length === 3, 'sync.js: next sync: main drops jen tb, keeps 五年級 tb; local kids_done keeps every jen tb');
    const mc = SM.normalize(H.main()).mk.chinese, lc = A.get('kids_mistakes').chinese;
    ok(!Object.keys(mc).some(isJ.jzh) && mc['zh1-05:q1'] && Object.keys(lc).filter(isJ.jzh).length === 2 && A.get('ke_sync_jh', {}).jzh.ok > 0, 'sync.js: jzh ok → main drops jc: mistakes, keeps 國語 zh1-05; local kids_mistakes keeps every jc:');
    const all = [...H.server.docs.values()].map(d => d.text).join('\n'), frags = SENT.split('\n').map(s => s.slice(0, 8));
    ok(!frags.some(f => all.includes(f)) && !all.includes('哨兵') && !all.includes('kids_jh_zh_text'), 'kids_jh_zh_text sentinel never reaches any uploaded doc (main, jen, jzh)');
    const z1 = H.part('jzh');
    ok(z1 && z1.v === 1 && z1.part === 'jzh' && same(z1.d, JCC.pack(A.get('kids_jh_zh'))) && same(Object.keys(z1.mk.chinese).sort(), ['jc:hl-g7a-u1:c1', 'jc:hl-g7a-u2:c3']) && !z1.done && same(Object.keys(z1).sort(), ['d', 'mk', 'part', 'v']), 'sync.js: jzh doc = { v, part, d: pack(kids_jh_zh), mk.chinese jc: only }');
    ok(A.get('kids_jh_zh_text').beiying === SENT, 'kids_jh_zh_text left as is locally');
    // 第三次：沒變 → 分區只 GET（since，204）、不 PUT
    const before = H.server.calls.length; await A.K.syncNow('full'); await sleep(50);
    const cs = H.server.calls.slice(before);
    ok(!cs.some(c => c.method === 'PUT') && cs.some(c => c.part === 'jen' && /since=/.test(c.url)), 'sync.js: nothing new → part GET with since, no PUT: ' + cs.map(c => c.method + (c.part ? '?' + c.part : '')).join(','));
    // WATCH：kids_jh_zh 有變＝待上傳；kids_jh_zh_text（C 類）怎麼改都不算
    A.set('kids_jh_zh_text', { beiying: SENT, more: SENT }); const d0 = A.K.info().dirty;
    A.set('kids_jh_zh', Object.assign({}, A.get('kids_jh_zh'), { m: { 'hl-g7a-m1': 70, 'hl-g7a-m2': 88 } }));
    ok(!d0 && A.K.info().dirty, 'WATCH: kids_jh_zh change → dirty; kids_jh_zh_text change → not dirty');
    await A.K.syncNow('full'); await sleep(50);
    ok(H.part('jzh').d.hl7a.split('|')[15] === '1y.2g' && ![...H.server.docs.values()].some(d => d.text.includes(SENT.slice(0, 8))), 'sync.js: kids_jh_zh change reaches jzh d; text still never uploaded');
    // B：新版、本機沒國一英文；國一英文年級 ready（KidsGrades）→ 會去拿 jen
    const B = H.device(storeWith({}), { KidsGrades: { TRACKS: ['G5', 'J1'], ready: (s, t) => s === 'english' && t === 'J1' } });
    await B.K.syncNow('full'); await sleep(50);
    ok(same(jenIds({ done: B.get('kids_done', {}) }).sort(), Object.keys(TB7).sort()), 'sync.js: device B (J1 english ready, nothing local) pulls jen tb into kids_done');
    const C0 = H.device(storeWith({}), { KidsGrades: { TRACKS: ['G5', 'J1'], ready: () => false } }), n0 = H.server.calls.length;
    await C0.K.syncNow('full'); await sleep(50);
    ok(!H.server.calls.slice(n0).some(c => c.part && c.part !== 'jma'), 'sync.js: device with no jen data, no etag, J1 not ready → never asks for the part（jma 完整同步一定讀，看 sync-jma）');
    // KidsJH API
    ok(B.JH.put('en', 'tb', 'hanlin-5-u3', 90) === false && B.JH.put('zh', 'tb', 'en-g7a-u1', 90) === false && !SM.normDone(B.get('kids_done', {})).tb['hanlin-5-u3'], 'KidsJH.put rejects ids/sections outside the part');
    ok(B.JH.put('en', 'tb', 'en-g7b-u4', 66) === true && B.JH.get('en', 'tb')['en-g7b-u4'].best === 66 && !B.JH.get('en', 'tb')['hanlin-5-u1'], 'KidsJH.put/get en tb (page without KidsDone → KidsCompletion.record path)');
    B.set('kids_done_j1', { tb: { 'en-g7a-u5': { best: 77, last: 77, at: 9 }, 'hanlin-5-u9': { best: 1, last: 1, at: 1 } } });
    ok(B.JH.adopt('kids_done_j1') === 1 && B.JH.get('en', 'tb')['en-g7a-u5'].best === 77 && !SM.normDone(B.get('kids_done')).tb['hanlin-5-u9'] && B.get('kids_done_j1'), 'KidsJH.adopt: folds jen ids from the old local-only key, skips others, old key kept');
    await B.K.syncNow('full'); await sleep(50);
    ok(H.part('jen').done.tb['en-g7b-u4'] && H.part('jen').done.tb['en-g7a-u5'] && !jenIds(H.main()).length, 'sync.js: KidsJH records reach jen (B ok already) and stay out of main');
    // KidsJH.put('zh', 'u'|'m', id, 那一筆) → kids_jh_zh（國文頁 jh.js saveZh）
    ok(B.JH.put('zh', 'u', 'hl-g7a-u5', { ok: { c3: 2 }, best: 92, n: 1, at: NOW }) === true && B.get('kids_jh_zh').u['hl-g7a-u5'].best === 92 && B.JH.put('zh', 'm', 'hl-g7a-m2', 77) === true && B.get('kids_jh_zh').m['hl-g7a-m2'] === 77, 'KidsJH.put zh u/m → written into kids_jh_zh, returns true');
    ok(['bad-id', 'hl-g7a-u11', 'hl-g7a-m1', 'jc:hl-g7a-u1'].every(id => B.JH.put('zh', 'u', id, { best: 50 }) === false) && B.JH.put('zh', 'm', 'hl-g7a-u1', 50) === false && B.JH.put('zh', 'x', 'hl-g7a-u1', { best: 50 }) === false && B.JH.put('zh', 'u', 'hl-g7a-u6', {}) === false && B.JH.put('so', 'u', 's7-a1', { best: 50 }) === false && B.JH.put('sc', 'u', 'g7-u1', { best: 50 }) === false && !B.get('kids_jh_zh').u['hl-g7a-u6'] && !B.get('kids_jh_so') && !B.get('kids_jh_sc'),
      'KidsJH.put zh: wrong id / section / empty record → false (page keeps it locally); so wrong section / sc wrong unit id → false');
    await B.K.syncNow('full'); await sleep(50);
    const z2 = JCC.unpack(H.part('jzh').d), bz = B.get('kids_jh_zh');
    ok(z2.u['hl-g7a-u5'].best === 92 && z2.u['hl-g7a-u4'].best === 90 && z2.m['hl-g7a-m2'] === 88 && bz.u['hl-g7a-u4'].test === 85 && bz.u['hl-g7a-u5'].at === NOW && bz.m['hl-g7a-m2'] === 88 && Object.keys(B.get('kids_mistakes').chinese).filter(isJ.jzh).length === 2,
      'sync.js: B (has local zh) merges jzh both ways: part gets u5, B gets A u4 + jc: mistakes, m2 = max(88, 77); B own at kept to the ms');
    const Z = H.device(storeWith({}), { KidsGrades: { TRACKS: ['G5', 'J1'], ready: (s, t) => s === 'chinese' && t === 'J1' } });
    await Z.K.syncNow('full'); await sleep(50);
    ok(same(SM.canon(JCC.pack(Z.get('kids_jh_zh'))), SM.canon(H.part('jzh').d)) && Object.keys(Z.get('kids_mistakes').chinese).filter(isJ.jzh).length === 2 && !Z.get('kids_jh_zh_text'), 'sync.js: device with J1 chinese ready, nothing local → pulls jzh into kids_jh_zh + kids_mistakes (never creates kids_jh_zh_text)');
    H.closeAll(); }
  // 社會 jso、自然 jsc、國二 ke（jen rev 1）：sync.js 整支
  { const H = harness(), SOC = SM.JH_PARTS.jso.codec, SCC = SM.JH_PARTS.jsc.codec, ENC = SM.JH_PARTS.jen.codec, isG8 = k => /^tb:en-g8/.test(k);
    const SENT2 = '哨兵加權' + Math.random().toString(36).slice(2) + '只在本機';
    const so = { done: { g7ag1p1: 85, g7aM1: 70 }, q: { 'g7ag1-p01': 2, 'g7bm3-s3c': 1, 'g7ag1-x01': 2 } }, sc = { u: { g7a3: { ok: { 0: 2, 12: 1 }, cz: 87, qz: 90, lv: 4, n: 1, f: [3], at: NOW } } };
    const mk = { social: { 's7:g7ag1-p01': mkE(20), 'u1:q1': mkE(21) }, science: { 'g7a3|w|n1|水': mkE(22), 'n3|X|q1': mkE(23) } };
    const A = H.device(storeWith({ kids_jh_so: so, kids_jh_sc: sc, kids_jh_sc_loc: { bl: { g7a3: { sess: 1, w: { 0: SENT2 } } }, seen: { x: SENT2 } }, kids_mistakes: mk,
      ke_agg: { cut: 0, agg: { 'tb:en-g8a-u1:ro:s1': { n: 3, k: 2, fc: NOW }, 'tb:en-g7a-u1:ro:s1': { n: 1, k: 1, fc: NOW } } }, ke_learned: { 'tb:en-g8a-u1': { at: new Date(NOW).toISOString() } },
      ke_sync_jh: { jen: { c: 'ABCD-EFGH', ok: 1, r: 1, etag: '"old"' } } }));
    await A.K.syncNow('full'); await sleep(50);
    const m1 = SM.normalize(H.main());
    ok(same(H.part('jso').d, SOC.pack(so)) && same(Object.keys(H.part('jso').mk.social), ['s7:g7ag1-p01']) && same(H.part('jsc').d, SCC.pack(sc)) && same(Object.keys(H.part('jsc').mk.science), ['g7a3|w|n1|水']) && !H.part('jso').done && !H.part('jsc').done,
      'sync.js: jso = { d: SO.pack(kids_jh_so), mk.social s7: only }; jsc = { d: SC.pack(kids_jh_sc), mk.science g7a3|… only }');
    ok(ENC.unpack(H.part('jen').d).agg['tb:en-g8a-u1:ro:s1'] && !m1.agg['tb:en-g8a-u1:ro:s1'] && !m1.mk.social['s7:g7ag1-p01'] && (A.get('ke_sync_jh').jen || {}).r === 2 && SM.JH_PARTS.jen.rev === 2, 'sync.js: old ok/etag marks (jen rev 1) → jen gets G8 ke first, then main leaves it out; ok saved with r 2 (for a rollback)');
    await A.K.syncNow('full'); await sleep(50);
    const m2 = SM.normalize(H.main());
    ok(!Object.keys(m2.agg).some(isG8) && !Object.keys(m2.learned).some(isG8) && m2.agg['tb:en-g7a-u1:ro:s1'] && !m2.mk.social['s7:g7ag1-p01'] && m2.mk.social['u1:q1'] && !m2.mk.science['g7a3|w|n1|水'] && m2.mk.science['n3|X|q1'],
      'sync.js: next sync: main drops G8 ke, s7: and g7a3|… mistakes; keeps 國一 ke, 五年級社會 u1 / 自然 n3 mistakes');
    ok(Object.keys(A.get('ke_agg').agg).some(isG8) && A.get('ke_learned')['tb:en-g8a-u1'] && A.get('kids_mistakes').social['s7:g7ag1-p01'] && A.get('kids_jh_so').q['g7ag1-x01'] === 2, 'sync.js: local keeps G8 ke, s7: mistakes, x01 counts');
    const all = [...H.server.docs.values()].map(d => d.text).join('\n');
    ok(!all.includes(SENT2.slice(0, 8)) && !all.includes('kids_jh_sc_loc') && !all.includes('x01'), 'kids_jh_sc_loc sentinel never reaches any uploaded doc (main, jen, jzh, jso, jsc); x01 stays local');
    A.set('kids_jh_sc_loc', { bl: { g7a3: { sess: 2 } } }); const d0 = A.K.info().dirty; A.set('kids_jh_sc', { u: { g7a3: Object.assign({}, sc.u.g7a3, { qz: 95 }) } }); const d1 = A.K.info().dirty;
    await A.K.syncNow('full'); await sleep(50); A.set('kids_jh_so', Object.assign({}, so, { done: { g7ag1p1: 99 } }));
    ok(!d0 && d1 && A.K.info().dirty, 'WATCH: kids_jh_sc / kids_jh_so change → dirty; kids_jh_sc_loc change → not dirty');
    // KidsJH：so done／q 取大；sc 整筆（mindmap jPut）；壓不進分區的回 false
    ok(A.JH.put('so', 'q', 'g7ag1-p02', 1) === true && A.get('kids_jh_so').q['g7ag1-p02'] === 1 && A.JH.put('so', 'done', 'g7ag1p1', 10) === true && A.get('kids_jh_so').done.g7ag1p1 === 99 && A.JH.get('so', 'done').g7ag1p1 === 99 && A.JH.get('so', 'q')['g7ag1-x01'] === 2,
      'KidsJH.put/get so: done／q written into kids_jh_so, never lowered; get returns the section');
    ok(A.JH.put('so', 'q', 'g7ag1-x02', 1) === false && A.JH.put('so', 'u', 'g7ag1p1', 1) === false && !A.get('kids_jh_so').q['g7ag1-x02'], 'KidsJH.put so: extra pack x02 / wrong section → false (s7.js stores it itself)');
    ok(A.JH.put('sc', 'u', 'g7a1', { qz: 80, n: 1 }) === true && A.get('kids_jh_sc').u.g7a1.qz === 80 && A.JH.put('sc', 'u', 'g7a3', Object.assign({}, A.get('kids_jh_sc').u.g7a3, { cz: 99 })) === true && A.get('kids_jh_sc').u.g7a3.cz === 99 && A.get('kids_jh_sc').u.g7a3.at === NOW && A.JH.put('sc', 'u', 'n3', { qz: 1 }) === false,
      'KidsJH.put sc: unit record written into kids_jh_sc (at kept to the ms); 五六年級 n3 → false');
    await A.K.syncNow('full'); await sleep(50);
    // 新裝置：國一社會、自然、英文 ready、本機什麼都沒有 → 全部拉回來
    const Z = H.device(storeWith({}), { KidsGrades: { TRACKS: ['G5', 'J1'], ready: () => true } });
    await Z.K.syncNow('full'); await sleep(50);
    ok(Z.get('kids_jh_so').q['g7ag1-p02'] === 1 && Z.get('kids_jh_so').done.g7ag1p1 === 99 && !Z.get('kids_jh_so').q['g7ag1-x01'] && Z.get('kids_jh_sc').u.g7a1.qz === 80 && Z.get('kids_jh_sc').u.g7a3.cz === 99 && !Z.get('kids_jh_sc_loc') && Z.get('kids_mistakes').social['s7:g7ag1-p01'] && Z.get('kids_mistakes').science['g7a3|w|n1|水'],
      'sync.js: fresh device pulls kids_jh_so (no x01), kids_jh_sc, s7: / g7a3|… mistakes; never creates kids_jh_sc_loc');
    ok((Z.get('ke_agg').agg['tb:en-g8a-u1:ro:s1'] || {}).k === 2 && Z.get('ke_learned')['tb:en-g8a-u1'] && (Z.get('ke_agg').agg['tb:en-g7a-u1:ro:s1'] || {}).k === 1, 'sync.js: fresh device gets G8 ke from jen (into ke_agg / ke_learned) and 國一 ke from main');
    H.closeAll(); }
  // 舊後端（不認得 part）：不寫分區、ok 不設、主文件照舊帶著、標成還沒同步
  { const H = harness({ oldBackend: true }), A = H.device(storeWith({ kids_done: fullDoc().done }));
    await A.K.syncNow('full'); await sleep(50);
    const e = A.get('ke_sync_jh', {}).jen;
    ok(jenIds(H.main()).length === 3 && !(e && e.ok) && A.K.info().err && H.server.calls.filter(c => c.method === 'PUT').length === 1, 'sync.js + old backend: part GET returns main → never PUT a part (only 1 main PUT), main keeps jen tb, shows not synced');
    const n = H.server.calls.length; await A.K.syncNow('full'); await sleep(50);
    ok(H.server.calls.slice(n).every(c => c.method === 'GET') && jenIds(H.main()).length === 3, 'sync.js + old backend: next sync asks again but writes nothing; main still carries jen tb');
    H.closeAll(); }
  // 分區 PUT 失敗：標待上傳、ke_sync_jh 不設 ok、主文件帶著
  { const H = harness(), A = H.device(storeWith({ kids_done: fullDoc().done })); H.server.failPartPut = 9;
    await A.K.syncNow('full'); await sleep(50);
    ok(/英文/.test(A.K.info().err) && A.K.info().pending === true && !(A.get('ke_sync_jh', {}).jen || {}).ok && jenIds(H.main()).length === 3 && !H.part('jen'), 'sync.js: part PUT 500 → pending + reason names 英文, main keeps jen tb');
    H.server.failPartPut = 0; await A.K.syncNow('full'); await sleep(50); await A.K.syncNow('full'); await sleep(50);
    ok(H.part('jen') && !jenIds(H.main()).length, 'sync.js: part recovers → next sync strips main');
    H.closeAll(); }
  // 換同步碼：舊碼的 ok 不算
  { const H = harness(), A = H.device(storeWith({ kids_done: fullDoc().done, ke_sync_jh: { jen: { c: 'ZZZZ-ZZZZ', ok: 1, etag: '"x"' } } }));
    await A.K.syncNow('full'); await sleep(50);
    ok(jenIds(H.part('jen')).length === 3 && !jenIds(H.main()).length, 'ok/etag recorded for another sync code is ignored → jen of this code is written in full before main leaves it out');
    H.closeAll(); }
  // 靜態：kids_jh_zh_text 不出現在同步層、沒有用前綴掃 kids_jh
  { const src = ['sync.js', 'syncmerge.js', 'syncauto.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8'));
    ok(src.every(s => !/kids_jh_(zh_text|sc_loc)['"]/.test(s.replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, ''))), 'kids_jh_zh_text / kids_jh_sc_loc not referenced in sync code (comments aside)');
    ok(src.every(s => !/\^kids_jh|startsWith\(\s*['"]kids_jh|indexOf\(\s*['"]kids_jh/.test(s)), 'no prefix scan for kids_jh in sync code'); }
}
