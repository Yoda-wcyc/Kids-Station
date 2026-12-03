// sync-grade.test.js — 國一數學 done.mg（g7a／g7b，GRADE_SWITCH_SPEC §5-3、WP3）的新舊版同步相容
//   新版 MG_RE g[5-9]：g7 的練習 q／測驗 t／總複習 R 照留、上傳壓進 pk 來回不少；done.n 群組 g7a／g7b 新舊都留（N_GRP 通用）。
//   舊版＝test/fixtures/syncmerge-old-1126.js（凍結）：MG_RE g[56] 不認得 g7 → 丟掉、PUT 回去少了；新版下次同步從本機補回，一筆不掉。
//   預算（1-10 國一數學 ≤ 1,500 B）在 smoke。
// 用法：node test/sync-grade.test.js
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), OLD = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1126.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL sync-grade:', m); } };
const C = SM.canon, same = (a, b) => C(a) === C(b), J = x => JSON.parse(JSON.stringify(x)), NOW = 1.8e12;
const G7 = { g7a1q: 90, g7a1t: 85, g7a11q: 100, g7aR: 88, g7b14t: 80, g7bR: 92 }, g7Of = mg => Object.keys(mg || {}).filter(k => /^g7/.test(k));

// ---------- 1. 新版留 g7、舊版丟 g7；格式外的 key 新版照擋 ----------
{ const d = { done: { mg: Object.assign({ g5b1q: 80, g6bR: 70 }, G7, { g4a1q: 50, g7c1q: 50, g10a1q: 50, g7a123q: 50 }), n: { g7a: '21', g7b: '2', m: '2' } } };
  const n = SM.normalize(d).done, o = OLD.normalize(d).done;
  ok(same(n.mg, Object.assign({ g5b1q: 80, g6bR: 70 }, G7)), 'new keeps g7 q/t/R, drops g4／g7c／g10／3-digit unit: ' + C(n.mg));
  ok(same(o.mg, { g5b1q: 80, g6bR: 70 }), 'old (1126) drops g7 keys (MG_RE g[56]), keeps g5／g6: ' + C(o.mg));
  ok(n.n.g7a === '21' && n.n.g7b === '2' && o.n.g7a === '21' && o.n.g7b === '2', 'done.n groups g7a／g7b kept by new and old (N_GRP)'); }

// ---------- 2. 上傳的樣子（pk）來回不少；過渡期原寫法那份也有 g7 ----------
{ const d = { done: { mg: Object.assign({ g5b1q: 80 }, G7) } }, w = J(SM.packDoc(SM.normalize(d), null, 0)), w2 = J(SM.packDoc(SM.normalize(d), { done: { mg: { g5b1q: 1 } } }, NOW));
  ok(/7a11q=/.test(w.pk.mg) && !g7Of(w.done.mg).length && same(SM.normalize(w).done.mg, SM.normalize(d).done.mg), 'packed doc: g7 in pk.mg, round trip identical: ' + w.pk.mg);
  ok(w2.pk.o === NOW && g7Of(w2.done.mg).length === 6 && same(SM.normalize(w2).done.mg, SM.normalize(d).done.mg), 'both forms (old device seen): plain done.mg also carries g7, reads back identical'); }

// ---------- 3. 新版寫、舊版讀：不報錯、舊版自己的照留（g7 看不到）；舊版 PUT 少了 g7 → 新版從本機補回 ----------
{ const mine = { log: [], done: { mg: Object.assign({ g5b1q: 80 }, G7), n: { g7a: '21' } } }, theirs = { log: [], done: { mg: { g5b1q: 95, g5b2t: 60 } } };
  const w = J(SM.packDoc(SM.normalize(mine), { done: { mg: { g5b1q: 1 } } }, NOW));   // 看過舊版 → 兩種都寫
  let e = null, o = null; try { o = OLD.merge(theirs, w); } catch (x) { e = x; }
  ok(!e && same(o.done.mg, { g5b1q: 95, g5b2t: 60 }) && o.done.n.g7a === '21', 'old reads new doc: no error, keeps its own g5, drops g7, keeps done.n g7a ' + (e && e.message));
  const oldPut = J(o), back = SM.merge(mine, oldPut);
  ok(!g7Of(oldPut.done.mg).length && same(back.done.mg, Object.assign({ g5b1q: 95, g5b2t: 60 }, G7)) && back.done.n.g7a === '21', 'old PUT lost g7 → new merges local back in: ' + C(back.done.mg)); }

// ---------- 4. 兩台輪流 syncOnce（新版 iPad 做國一、舊版快取頁做五年級）：伺服器、新版本機 g7 一筆不掉，五年級兩邊的都在 ----------
const dev = (S, local) => { const me = { local };
  me.io = { readLocal: () => J(me.local), writeLocal: d => { const mb = Object.assign({}, me.local.mmBlanks, S.expandBl(d.mmBlanks, me.local.mmBlanks)); me.local = Object.assign(J(d), { mmBlanks: mb }); } };
  return me; };
const A0 = () => ({ log: [], done: { mg: Object.assign({ g5b1q: 80 }, G7), n: { g7a: '21', g7b: '1' } } }), B0 = () => ({ log: [], done: { mg: { g5b1q: 95, g5b2t: 60 } } });
const want = Object.assign({ g5b1q: 95, g5b2t: 60 }, G7);
const pair = async (label, first) => {
  const server = { doc: { v: 9, log: [] }, etag: 0, puts: [] }, io = (dv, tag) => Object.assign({}, dv.io, {
    get: async () => ({ doc: J(server.doc), etag: server.etag }),
    put: async (c, doc, e) => { if (e !== server.etag) return { conflict: true }; server.doc = J(doc); server.etag++; server.puts.push(tag); return {}; } });
  const A = dev(SM, A0()), B = dev(OLD, B0()), runA = () => SM.syncOnce(io(A, 'A'), 'K', { now: NOW }), runB = () => OLD.syncOnce(io(B, 'B'), 'K', { now: NOW });
  let err = null, dropped = false, last = -1;
  try {
    for (let i = 0; i < 4; i++) {
      if (first === 'A') { await runA(); await runB(); } else { await runB(); await runA(); }
      if (server.puts[server.puts.length - 1] === 'B' && !g7Of(SM.normalize(server.doc).done.mg).length) dropped = true;   // 舊版 PUT 過、伺服器那份暫時沒有 g7
    }
    await runB(); await runA();   // 舊版最後碰一次，新版下一次同步補回
    last = (await runA()).puts;
  } catch (e) { err = e; }
  ok(!err, label + ': no error ' + (err && err.stack));
  ok(same(SM.normalize(server.doc).done.mg, want) && same(SM.normalize(A.local).done.mg, want), label + ': server and new device have every g7 + both devices\' g5 (PUTs ' + server.puts.join('') + '): ' + C(SM.normalize(server.doc).done.mg));
  ok(same(OLD.normalize(B.local).done.mg, { g5b1q: 95, g5b2t: 60 }), label + ': old device keeps the g5 it can read, no error');
  ok(SM.normalize(server.doc).done.n.g7a === '21' && OLD.normalize(B.local).done.n.g7a === '21', label + ': done.n g7a reaches the old device and stays on the server');
  ok(last === 0, label + ': new device converges (nothing left to PUT)');
  return dropped;
};
(async () => {
  const d1 = await pair('new first', 'A'), d2 = await pair('old first', 'B');
  console.log('sync-grade: old device PUT without g7 seen = ' + (d1 || d2) + ' (new device restored it from local)');
  console.log(`sync-grade: ${pass} passed, ${fail} failed`);
  if (fail) process.exitCode = 1;
})().catch(e => { console.error(e); process.exit(1); });
