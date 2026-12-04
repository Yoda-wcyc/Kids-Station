// sync-jen2.test.js — jen rev 2（2026-12-04 三座年級島 DECISIONS、grammar-roots §3）：
//   國一、國二新文法主題／字根（id 冊別前綴 g7a-／g7b-／g8a-／g8b-）的 ke 進 jen d 的獨立欄位 xa（agg）／xl（learned），主文件 +0 B。
//   ①鍵格式 ②切分：新項目進 xa／xl、不進 a／l；舊 19 主題／34 字根照舊在主文件 ③rev 1（現在的 syncmerge.js 換回 rev 1 的 EN，見下）↔ rev 2 合併不掉、不清空
//   ④主文件＋分區整套來回（新、舊、新裝置）。預算（jen 最壞 ≤ 38,000 B、過渡期 ≤ MAX_BYTES）在 smoke.js；ok 規則 r ≥ rev 在 sync-jh.test.js（sync.js 整支）。
// 用法：node test/sync-jen2.test.js
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const fs = require('fs'), vm = require('vm'), SM = require(path.join(root, 'syncmerge.js'));
// rev 1（線上 12-04 那版）＝現在的 syncmerge.js 把 EN 換回 rev 1 的寫法、jen rev 改回 1（不另存凍結檔：test/fixtures 放整份 syncmerge 會被國文著作權檢查擋，check.js §7-2 #6）
const REV1_EN = `  const EN = (function () {
    const has = id => /^tb:en-g8[ab]-/.test(id), pick = x => keepK(x, has);
    function open(d) {
      d = obj(d); const L = lUnpack(unzip(d.l)); Object.keys(obj(d.L)).forEach(k => { if (has(k)) L[k] = newest(L[k], d.L[k], evL); });
      return { agg: pick(aggUnpack(unzip(d.a), KE_TMAX)), learned: pick(L) };
    }
    function close(agg, learned, o) { const A = aggPack(pick(obj(agg))), L = lPack(pick(obj(learned))); if (A.s) o.a = zip(A.s); if (L.s) o.l = zip(L.s); if (!empty(L.rest)) o.L = L.rest; return o; }
    const merge = (a, b) => { a = obj(a); b = obj(b); const x = open(a), y = open(b); return close(mergeAgg(x.agg, y.agg), mergeMap(x.learned, y.learned, evL), keepUnknown(a, b, ['a', 'l', 'L'], {})); };
    const pack = doc => close(obj(doc).agg, obj(doc).learned, {});
    function unpack(d, base) {
      base = obj(base); const x = open(d), agg = Object.assign({}, obj(base.agg)), learned = Object.assign({}, obj(base.learned));
      Object.keys(x.agg).forEach(q => { agg[q] = agg[q] ? Object.assign({}, agg[q], mergeAgg({ q: agg[q] }, { q: x.agg[q] }).q) : x.agg[q]; });
      Object.keys(x.learned).forEach(k => { learned[k] = newest(learned[k], x.learned[k], evL); });
      return { agg, learned };
    }
    return { pack, unpack, merge, has };
  })();
`;
const OLD = (() => { const src = fs.readFileSync(path.join(root, 'syncmerge.js'), 'utf8'), i = src.indexOf('  const EN = (function () {'), j = src.indexOf('  const JH_PARTS = {', i);
  if (i < 0 || j < 0) throw new Error('sync-jen2: EN block not found in syncmerge.js');
  const old = (src.slice(0, i) + REV1_EN + src.slice(j)).replace("codec: EN, ke: EN.has, rev: 2 }", "codec: EN, ke: EN.has, rev: 1 }"), m = { exports: {} };
  vm.runInNewContext(old, { module: m, globalThis: {}, console }, { filename: 'syncmerge-rev1.js' }); return m.exports; })();
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL sync-jen2:', m); } };
const C = SM.canon, same = (a, b) => C(a) === C(b), J = x => JSON.parse(JSON.stringify(x)), NOW = 1.8e12, T = t => new Date(t).toISOString();
const ENC = SM.JH_PARTS.jen.codec, OENC = OLD.JH_PARTS.jen.codec, KE = SM.JH_PARTS.jen.ke;
const isX = k => ENC.gx(k), isG8 = k => /^tb:en-g8/.test(k), keys = (o, f) => Object.keys(o || {}).filter(f).sort().join();

// ---------- ① 鍵格式（給 C／F 包：題號、學會項目都要帶冊別前綴）----------
const YES = ['g:g8b-tag:3', 'g:g8b-tag:3:type', 'g:g8b-tag:3:speak', 'g:g7a-poss:ex0:reorder', 'g:g7a-poss:ex1:speak', 'g:g7b-imp:t1', 'grammar:g8b-tag', 'grammar:g7a-poss',
  'r:g8a-ment:meaning', 'r:g8a-ment:zh1', 'r:g8a-ment:zh2', 'r:g8a-basement:word', 'r:g8a-basement:type', 'r:g8a-basement:type2', 'root:g8a-ment', 'root:g7b-ous'];
const NO = ['g:past:1', 'g:past:ex0:reorder', 'grammar:past', 'grammar:modal', 'r:un:meaning', 'r:unhappy:word', 'root:un', 'tb:en-g7a-u1:ro:s1', 'w:apple:spell', 'word:g8b-tag', 'phrase:g7a-x', 'pattern:g8a-x',
  'g:g9a-x:1', 'g:g6a-x:1', 'grammar:g8c-x', 'g:g8b:1', 'r:g8a:word', 'xg:g8b-tag:1', 'G:g8b-tag:1'];
ok(SM.JH_PARTS.jen.rev === 2 && YES.every(isX) && YES.every(KE) && NO.every(k => !KE(k)) && KE('tb:en-g8a-u1:ro:s1') && !isX('tb:en-g8a-u1:ro:s1'), 'jen rev 2: new keys ^(g|grammar|r|root):g[78][ab]- go to jen; old topics / roots, 國一 tb, words, g9／g6 do not');
ok(OLD.JH_PARTS.jen.rev === 1 && !OENC.gx && OLD.VERSION === SM.VERSION && YES.every(k => !OENC.has(k)), 'rev 1 codec does not know the new keys (that is why they get their own xa／xl, not a／l)');

// ---------- ② 切分：新項目進 xa／xl；舊的照舊在主文件；主文件 +0 B ----------
const NEW_AGG = { 'g:g8b-tag:3': { n: 9, k: 3, fc: 11 }, 'g:g8b-tag:3:type': { n: 2, k: 1, fc: 12 }, 'g:g7a-poss:ex0:reorder': { n: 1, k: 0 }, 'r:g8a-ment:meaning': { n: 4, k: 2, fc: 13 }, 'r:g8a-basement:word': { n: 1, k: 1, fc: 14 } };
const NEW_L = { 'grammar:g8b-tag': { at: T(1.80e12 + 7), score: '14/15' }, 'root:g8a-ment': { at: T(1.80e12 + 8) }, 'grammar:g7a-poss': { removedAt: T(1.80e12 + 9) } };
const OLD_AGG = { 'g:past:1': { n: 3, k: 2, fc: 5 }, 'r:un:meaning': { n: 1, k: 1, fc: 6 }, 'w:apple:spell': { n: 1, k: 0 }, 'tb:en-g7a-u1:ro:s1': { n: 1, k: 1, fc: 7 } };
const OLD_L = { 'grammar:past': { at: T(1.79e12) }, 'root:un': { at: T(1.79e12 + 1), score: '3/3' } };
const G8_AGG = { 'tb:en-g8a-u1:ro:s1': { n: 2, k: 2, fc: 8 } }, G8_L = { 'tb:en-g8a-u1': { at: T(1.80e12), score: '15/15' } };
{ const doc = SM.normalize({ agg: Object.assign({}, NEW_AGG, OLD_AGG, G8_AGG), learned: Object.assign({}, NEW_L, OLD_L, G8_L) }), { main, parts } = SM.splitJH(doc, ['jen']), d = parts.jen.d;
  ok(same(Object.keys(main.agg).sort(), Object.keys(OLD_AGG).sort()) && same(Object.keys(main.learned).sort(), Object.keys(OLD_L).sort()), 'split: main keeps the old 19 topics / 34 roots ids, 國一 tb, words (ids unchanged, nothing moved)');
  ok(d.a && d.l && d.xa && d.xl && !d.L && keys(OENC.unpack(d).agg, () => true) === 'tb:en-g8a-u1:ro:s1' && keys(OENC.unpack(d).learned, () => true) === 'tb:en-g8a-u1', 'jen d: tb:en-g8 in a／l (rev 1 reads them as before); new items only in xa／xl');
  const back = ENC.unpack(d);
  ok(Object.keys(NEW_AGG).every(q => back.agg[q] && back.agg[q].k === Math.min(2, NEW_AGG[q].k)) && same(keys(back.agg, isX), keys(NEW_AGG, () => true)) && same(Object.assign({}, NEW_L, G8_L), back.learned), 'xa／xl round trip: answered-correct count (cap 2) per question; learned at / score / removedAt to the ms');
  const noNew = SM.normalize({ agg: Object.assign({}, OLD_AGG), learned: Object.assign({}, OLD_L) });
  ok(SM.bytes(SM.packDoc(SM.stripJH(doc, ['jen']), null, 0)) === SM.bytes(SM.packDoc(noNew, null, 0)), 'main (wire form) after strip == main without new items at all → main +0 B');
  ok(keys(SM.stripJH(doc, []).agg, isX) === keys(NEW_AGG, () => true), 'jen not ok yet → main still carries the new items (transition)');
  const loc = { agg: { 'g:g8b-tag:3': { n: 20, k: 1, fc: 3 }, 'w:x:spell': { n: 1, k: 0 } }, learned: { 'grammar:past': { at: T(1) } } }, u = ENC.unpack(d, loc);
  ok(same(u.agg['g:g8b-tag:3'], { n: 20, k: 2, fc: 3 }) && same(u.agg['w:x:spell'], loc.agg['w:x:spell']) && u.agg['r:g8a-basement:word'] && u.learned['grammar:past'] && u.learned['root:g8a-ment'], 'unpack(d, local): new items merged into ke_agg／ke_learned (n／k max, fc earliest), other local ke untouched'); }

// ---------- ③ codec：rev 1 ↔ rev 2 合併不掉、不清空；rev 2 合併的代數性質 ----------
{ const dN = ENC.pack({ agg: Object.assign({}, NEW_AGG, G8_AGG), learned: Object.assign({}, NEW_L, G8_L) });
  const dO = OENC.pack({ agg: { 'tb:en-g8b-u2:ro:s9': { n: 1, k: 1, fc: 9 } }, learned: { 'tb:en-g8b-u2': { at: T(1.81e12) } } });
  const m1 = OENC.merge(dN, dO), m2 = OENC.merge(dO, dN);
  ok(m1.xa === dN.xa && m1.xl === dN.xl && same(m1, m2), 'rev 1 merge (either order) carries xa／xl unchanged (keepUnknown), never drops or clears them');
  ok(same(ENC.unpack(m1), ENC.unpack(ENC.merge(dN, dO))) && OENC.unpack(m1).agg['tb:en-g8b-u2:ro:s9'] && OENC.unpack(m1).agg['tb:en-g8a-u1:ro:s1'], 'rev 2 reads what rev 1 merged == rev 2 merge; rev 1 still merges tb:en-g8 per question');
  const op = OLD.mergePart({ v: 1, part: 'jen', d: dN }, OLD.normPart({ agg: { 'tb:en-g8b-u3:ro:s1': { n: 1, k: 1, fc: 2 } } }, 'jen'), 'jen');
  ok(op.d.xa === dN.xa && op.d.xl === dN.xl && OENC.unpack(op.d).agg['tb:en-g8b-u3:ro:s1'], 'rev 1 normPart／mergePart (what its syncPart PUTs) keeps xa／xl');
  const dN2 = ENC.pack({ agg: { 'g:g8a-past-prog:0': { n: 1, k: 1, fc: 4 } }, learned: {} }), o12 = OENC.merge(dN, dN2);
  ok([dN.xa, dN2.xa].includes(o12.xa) && o12.xl === dN.xl, 'two rev 2 blobs merged on a rev 1 device: longer string wins per field (not per question) — never empty; rev 2 devices fill the rest back from local');
  ok(!!(ENC.merge(dN, dN2).xa && ENC.unpack(ENC.merge(dN, dN2)).agg['g:g8a-past-prog:0'] && ENC.unpack(ENC.merge(dN, dN2)).agg['g:g8b-tag:3']), 'rev 2 merge of two rev 2 blobs: per-question union');
  let sd = 7; const rnd = n => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd % n; }, TOP = ['g8b-tag', 'g7a-poss', 'g8a-ment', 'g8b-basement'];
  const gen = () => { const a = {}, l = {}; for (let k = rnd(30); k > 0; k--) { const t = TOP[rnd(4)]; a[['g:' + t + ':' + rnd(30), 'r:' + t + ':word', 'tb:en-g8a-u1:ro:s' + rnd(9)][rnd(3)]] = rnd(3) ? { n: 1 + rnd(9), k: rnd(4), fc: 1e12 + rnd(1e6) } : { n: 1, k: 0 }; }
    for (let k = rnd(5); k > 0; k--) l[['grammar:', 'root:'][rnd(2)] + TOP[rnd(4)]] = rnd(4) ? { at: T(1.7e12 + rnd(1e9)), score: rnd(16) + '/15' } : { removedAt: T(1.7e12 + rnd(1e9)) }; return ENC.pack({ agg: a, learned: l }); };
  let bad = 0; for (let i = 0; i < 100; i++) { const a = gen(), b = gen(), c = gen(); if (!same(ENC.merge(a, b), ENC.merge(b, a)) || !same(ENC.merge(a, ENC.merge(b, c)), ENC.merge(ENC.merge(a, b), c)) || !same(ENC.merge(a, a), a) || !same(ENC.merge(a), a)) bad++; }
  ok(!bad && ENC.merge({ zz: 'future' }, dN).zz === 'future' && same(ENC.merge({ xa: 5, xl: 'junk' }), {}), 'rev 2 random 100 (with new keys): merge commutative / associative / idempotent; unknown key kept; junk ignored: bad ' + bad); }

// ---------- ④ 整套來回：rev 2 裝置 N、rev 1 裝置 O（凍結版）、全新 rev 2 裝置 F ----------
(async () => {
  const server = { doc: { v: 9, log: [] }, etag: 0 }, parts = { docs: new Map(), ver: 0, puts: 0 };
  const mainIo = dev => ({ get: async () => ({ doc: J(server.doc), etag: server.etag }), put: async (c, d, e) => { if (e !== server.etag) return { conflict: true }; server.doc = J(d); server.etag++; return {}; }, readLocal: () => J(dev.v), writeLocal: d => { dev.v = J(d); } });
  const partIo = (dev, S, codec) => ({ get: async (c, P) => { const d = parts.docs.get(P); return d ? { doc: J(d.doc), etag: d.etag } : null; },
    put: async (c, P, doc, et) => { const d = parts.docs.get(P); if (d ? d.etag !== et : et) return { conflict: true }; parts.docs.set(P, { doc: J(doc), etag: 'e' + (++parts.ver) }); parts.puts++; return {}; },
    readLocal: () => J(dev.v), writeLocal: p => { dev.v = Object.assign({}, dev.v, { mk: S.mergeMk(dev.v.mk, p.mk), done: S.mergeDone(dev.v.done, p.done) }, p.d ? codec.unpack(p.d, dev.v) : {}); } });
  const mk = () => ({ ok: new Set() }), nS = mk(), oS = mk(), fS = mk();
  const run = async (S, codec, st, dev) => { await S.syncOnce(mainIo(dev), 'K', { now: NOW, strip: st.ok.size ? d => S.stripJH(d, [...st.ok]) : null }); const p = await S.syncPart(partIo(dev, S, codec), 'K', 'jen'); if (p.ok && (p.puts || p.same)) st.ok.add('jen'); return p; };
  const runN = dev => run(SM, ENC, nS, dev), runO = dev => run(OLD, OENC, oS, dev), runF = dev => run(SM, ENC, fS, dev);
  const jd = () => parts.docs.get('jen').doc.d, nx = d => keys(SM.normalize(d).agg, isX), nxL = d => keys(SM.normalize(d).learned, isX), NX = keys(NEW_AGG, () => true), NXL = keys(NEW_L, () => true);
  const N = { v: { log: [], agg: Object.assign({}, NEW_AGG, OLD_AGG, G8_AGG), learned: Object.assign({}, NEW_L, OLD_L, G8_L) } };
  const O = { v: { log: [], agg: { 'tb:en-g8b-u2:ro:s9': { n: 1, k: 1, fc: 9 } }, done: { tb: { 'en-g7a-u2': { best: 50, last: 50, at: 9 } } } } };
  let err = null;
  try {
    await runN(N);
    ok(jd().xa && jd().xl && nx(server.doc) === NX && nxL(server.doc) === NXL, 'first rev 2 sync: jen d gets xa／xl; main still carries the new items (jen not ok yet)');
    await runN(N);
    ok(!nx(server.doc) && !nxL(server.doc) && !keys(SM.normalize(server.doc).agg, isG8) && SM.normalize(server.doc).agg['g:past:1'] && SM.normalize(server.doc).learned['root:un'] && nx(N.v) === NX && nxL(N.v) === NXL,
      'next sync: main drops new items + G8 ke, keeps old topic / root ids; local keeps everything');
    const xa0 = jd().xa, xl0 = jd().xl;
    await runO(O); await runO(O);
    ok(jd().xa === xa0 && jd().xl === xl0 && OENC.unpack(jd()).agg['tb:en-g8b-u2:ro:s9'] && parts.docs.get('jen').doc.done.tb['en-g7a-u2'] && !nx(O.v) && !nx(server.doc), 'rev 1 device syncs (main + jen, twice): xa／xl untouched, its G8 ke and tb added; it never sees the new items');
    await runN(N);
    ok(jd().xa === xa0 && N.v.agg['tb:en-g8b-u2:ro:s9'] && N.v.done && SM.normDone(N.v.done).tb['en-g7a-u2'] && nx(N.v) === NX, 'rev 2 device gets the rev 1 device\'s G8 ke / tb; new items unchanged');
    const F = { v: { log: [] } }; await runF(F); await runF(F);
    ok(nx(F.v) === NX && nxL(F.v) === NXL && Object.keys(NEW_AGG).every(q => F.v.agg[q].k === Math.min(2, NEW_AGG[q].k)) && same(Object.keys(NEW_L).map(k => F.v.learned[k]), Object.keys(NEW_L).map(k => NEW_L[k])) && !!F.v.agg['g:past:1'],
      'fresh rev 2 device: new items come from jen (xa／xl) into local, states / learned exact; old items from main');
    F.v.agg['g:g8a-past-prog:0'] = { n: 1, k: 1, fc: 20 }; F.v.learned['grammar:g8a-past-prog'] = { at: T(1.82e12) }; await runF(F); await runN(N);
    ok(N.v.agg['g:g8a-past-prog:0'] && N.v.learned['grammar:g8a-past-prog'] && ENC.unpack(jd()).agg['g:g8b-tag:3'] && !nx(server.doc), 'two rev 2 devices: a new answer on F reaches N through jen (per-question union), main stays +0');
    await runO(O); await runN(N); await runF(F); await runN(N);
    const s1 = C(server.doc), j1 = C(parts.docs.get('jen').doc);
    await runO(O); await runN(N); await runF(F); await runN(N);
    ok(C(server.doc) === s1 && C(parts.docs.get('jen').doc) === j1 && nx(N.v) === nx(F.v) && !nx(O.v), 'all three sync again → same result, nothing lost or duplicated');
    const p = await runN(N); ok(p.ok && p.same, 'converged: nothing to PUT');
  } catch (e) { err = e; }
  ok(!err, 'round trip: no error ' + (err && err.stack));
  console.log('sync-jen2: ' + pass + ' passed, ' + fail + ' failed');
  if (fail) process.exit(1);
})();
