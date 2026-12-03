// sync-jh.test.js — 國中分區同步（JH_CHINESE_SPEC §4、§7-4；JH-S）
//   這版真的同步的分區只有 jen（國一、國二英文 done.tb）；jzh／jso／jsc／jma 只留合約（JH_PARTS），用純函式測切分、上限、墓碑。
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
  ok(Object.keys(SM.JH_PARTS).every(p => SM.JH_PART_RE.test(p)) && same(SM.jhOn(), ['jen']), 'every JH_PARTS name passes the backend regex; only jen is on (jzh/jso/jsc/jma contract only): ' + SM.jhOn());
  ok(Object.values(SM.JH_PARTS).every(s => !s.on || !s.key), 'no part with its own local key is on yet (no codec shipped; 6c vacuous until a codec is registered)');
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
    readLocal: () => J(local.v), writeLocal: p => { local.v = Object.assign({}, local.v, { mk: SM.mergeMk(local.v.mk, p.mk), done: SM.mergeDone(local.v.done, p.done) }); }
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
      ok(!jenIds(server.doc).length && Object.keys(SM.normalize(server.doc).mk.chinese).filter(isJ.jzh).length === 2 && Object.keys(SM.normalize(server.doc).mk.social).filter(isJ.jso).length === 1, label + ': next new sync: main drops jen tb (jen ok); jc:/s7: stay in main (their parts are off)');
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
    const st = (f, ms) => { if (closed || ms > 5000) return 0; const id = setTimeout(() => { timers.delete(id); if (!closed) f(); }, ms); timers.add(id); return id; };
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
    const A = H.device(storeWith({ kids_done: fullDoc().done, kids_mistakes: fullDoc().mk, kids_jh_zh_text: { beiying: SENT }, kids_jh_zh: { u: {} } }));
    await A.K.syncNow('full'); await sleep(50);
    ok(H.part('jen') && same(Object.keys(H.part('jen').done.tb).sort(), Object.keys(TB7).sort()), 'sync.js: first sync creates jen with the en-g7/g8 tb');
    ok(jenIds(H.main()).length === 3, 'sync.js: first sync: main still carries jen tb (ok set only after the part write)');
    const e1 = A.get('ke_sync_jh', {}).jen; ok(e1 && e1.c === 'ABCD-EFGH' && e1.ok > 0 && e1.etag, 'sync.js: ke_sync_jh.jen = {c, etag, ok}');
    A.set('kids_done', Object.assign({}, A.get('kids_done'), { mg: { g5b1q: 81 } })); await A.K.syncNow('full'); await sleep(50);
    ok(!jenIds(H.main()).length && tbOf(H.main())['hanlin-5-u1'] && jenIds({ done: A.get('kids_done') }).length === 3, 'sync.js: next sync: main drops jen tb, keeps 五年級 tb; local kids_done keeps every jen tb');
    const all = [...H.server.docs.values()].map(d => d.text).join('\n'), frags = SENT.split('\n').map(s => s.slice(0, 8));
    ok(!frags.some(f => all.includes(f)) && !all.includes('哨兵') && ![...H.server.docs.keys()].some(k => /jzh/.test(k)), 'kids_jh_zh_text sentinel never reaches any uploaded doc (main or part); no jzh doc written (part off)');
    ok(A.get('kids_jh_zh_text').beiying === SENT, 'kids_jh_zh_text left as is locally');
    // 第三次：沒變 → 分區只 GET（since，204）、不 PUT
    const before = H.server.calls.length; await A.K.syncNow('full'); await sleep(50);
    const cs = H.server.calls.slice(before);
    ok(!cs.some(c => c.method === 'PUT') && cs.some(c => c.part === 'jen' && /since=/.test(c.url)), 'sync.js: nothing new → part GET with since, no PUT: ' + cs.map(c => c.method + (c.part ? '?' + c.part : '')).join(','));
    // B：新版、本機沒國一英文；國一英文年級 ready（KidsGrades）→ 會去拿 jen
    const B = H.device(storeWith({}), { KidsGrades: { TRACKS: ['G5', 'J1'], ready: (s, t) => s === 'english' && t === 'J1' } });
    await B.K.syncNow('full'); await sleep(50);
    ok(same(jenIds({ done: B.get('kids_done', {}) }).sort(), Object.keys(TB7).sort()), 'sync.js: device B (J1 english ready, nothing local) pulls jen tb into kids_done');
    const C0 = H.device(storeWith({}), { KidsGrades: { TRACKS: ['G5', 'J1'], ready: () => false } }), n0 = H.server.calls.length;
    await C0.K.syncNow('full'); await sleep(50);
    ok(!H.server.calls.slice(n0).some(c => c.part), 'sync.js: device with no jen data, no etag, J1 not ready → never asks for the part');
    // KidsJH API
    ok(B.JH.put('en', 'tb', 'hanlin-5-u3', 90) === false && B.JH.put('zh', 'tb', 'en-g7a-u1', 90) === false && !SM.normDone(B.get('kids_done', {})).tb['hanlin-5-u3'], 'KidsJH.put rejects ids/sections outside the part');
    ok(B.JH.put('en', 'tb', 'en-g7b-u4', 66) === true && B.JH.get('en', 'tb')['en-g7b-u4'].best === 66 && !B.JH.get('en', 'tb')['hanlin-5-u1'], 'KidsJH.put/get en tb (page without KidsDone → KidsCompletion.record path)');
    B.set('kids_done_j1', { tb: { 'en-g7a-u5': { best: 77, last: 77, at: 9 }, 'hanlin-5-u9': { best: 1, last: 1, at: 1 } } });
    ok(B.JH.adopt('kids_done_j1') === 1 && B.JH.get('en', 'tb')['en-g7a-u5'].best === 77 && !SM.normDone(B.get('kids_done')).tb['hanlin-5-u9'] && B.get('kids_done_j1'), 'KidsJH.adopt: folds jen ids from the old local-only key, skips others, old key kept');
    await B.K.syncNow('full'); await sleep(50);
    ok(H.part('jen').done.tb['en-g7b-u4'] && H.part('jen').done.tb['en-g7a-u5'] && !jenIds(H.main()).length, 'sync.js: KidsJH records reach jen (B ok already) and stay out of main');
    H.closeAll(); }
  // 舊後端（不認得 part）：不寫分區、ok 不設、主文件照舊帶著；off 一小時內不再問
  { const H = harness({ oldBackend: true }), A = H.device(storeWith({ kids_done: fullDoc().done }));
    await A.K.syncNow('full'); await sleep(50);
    const e = A.get('ke_sync_jh', {}).jen;
    ok(jenIds(H.main()).length === 3 && e && e.off > 0 && !e.ok && H.server.calls.filter(c => c.method === 'PUT').length === 1, 'sync.js + old backend: part GET returns main → off, never PUT a part (only 1 main PUT), main keeps jen tb');
    const n = H.server.calls.length; await A.K.syncNow('full'); await sleep(50);
    ok(H.server.calls.slice(n).every(c => !/part=/.test(c.url)) && jenIds(H.main()).length === 3, 'sync.js + old backend: within 1 hour no part request again; main still carries jen tb');
    H.closeAll(); }
  // 分區 PUT 失敗：主文件狀態照樣 ok、ke_sync_jh 不設 ok、主文件帶著
  { const H = harness(), A = H.device(storeWith({ kids_done: fullDoc().done })); H.server.failPartPut = 9;
    await A.K.syncNow('full'); await sleep(50);
    ok(!A.K.info().err && A.K.info().pending === false && !(A.get('ke_sync_jh', {}).jen || {}).ok && jenIds(H.main()).length === 3 && !H.part('jen'), 'sync.js: part PUT 500 → main sync still ok, jen not ok, main keeps jen tb');
    H.server.failPartPut = 0; await A.K.syncNow('full'); await sleep(50); await A.K.syncNow('full'); await sleep(50);
    ok(H.part('jen') && !jenIds(H.main()).length, 'sync.js: part recovers → next sync strips main');
    H.closeAll(); }
  // 換同步碼：舊碼的 ok 不算
  { const H = harness(), A = H.device(storeWith({ kids_done: fullDoc().done, ke_sync_jh: { jen: { c: 'ZZZZ-ZZZZ', ok: 1, etag: '"x"' } } }));
    await A.K.syncNow('full'); await sleep(50);
    ok(jenIds(H.main()).length === 3 && H.part('jen'), 'ok recorded for another sync code is ignored → main keeps jen tb on the first sync of this code');
    H.closeAll(); }
  // 靜態：kids_jh_zh_text 不出現在同步層、沒有用前綴掃 kids_jh
  { const src = ['sync.js', 'syncmerge.js', 'syncauto.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8'));
    ok(src.every(s => !/kids_jh_zh_text['"]/.test(s.replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, ''))), 'kids_jh_zh_text not referenced in sync code (comments aside)');
    ok(src.every(s => !/\^kids_jh|startsWith\(\s*['"]kids_jh|indexOf\(\s*['"]kids_jh/.test(s)), 'no prefix scan for kids_jh in sync code'); }
}
