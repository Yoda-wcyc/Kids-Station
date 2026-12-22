// anim-sync.test.js — 🎬 動畫段名超過 Z（AA、AB…）的同步：新舊版混用一段都不會少、大小還在上限內（node test/anim-sync.test.js）
//   舊版＝fixtures/syncmerge-old-1222b.js（2026-12-22 線上那一版：只認 A～Z）
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), OLD = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1222b.js')), A = require(path.join(root, 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-sync:', m); } };
const J = x => JSON.parse(JSON.stringify(x)), T = 1.8e12, L = ks => ({ anim: { seen: Object.fromEntries(ks.map(k => [k, T])), rot: {} } });
const ids = (S, pg) => Object.keys((S.pgApply(pg, {}).anim || { seen: {} }).seen), srt = a => [...a].sort().join();
// ALL＝保留給四座島的每一個段名（A～DZ 130 個，有沒有登記都測）；REAL＝登記表裡的；HOLE＝中間有空號的樣子（每三個拿掉一個、AP～BZ 只到 BP）
const ALL = Array.from({ length: 130 }, (_, i) => (i < 26 ? '' : String.fromCharCode(64 + Math.floor(i / 26))) + String.fromCharCode(65 + i % 26)), REAL = A.ORDER, HOLE = ALL.filter((k, i) => i % 3 !== 1 && !(i > 67 && i < 78));

// 0. 編號：A＝0…Z＝25、AA＝26…；現在用到的每一段來回都一樣
const bit = k => { const s = SM.pgFromLocal(L([k])).f.slice(2), i = s.length - 1; return i * 5 + Math.log2('0123456789abcdefghijklmnopqrstuv'.indexOf(s[i])); };
ok(bit('A') === 0 && bit('Z') === 25 && bit('AA') === 26 && bit('AB') === 27 && bit('AZ') === 51 && bit('BA') === 52, 'slots A Z AA AB AZ BA ' + ['A', 'Z', 'AA', 'AB', 'AZ', 'BA'].map(bit));
ok(ALL[129] === 'DZ' && bit('AP') === 41 && bit('CA') === 78 && bit('DA') === 104 && bit('DZ') === 129, '國一 41 起、國二 78 起、國三 104 起');
ok(ALL.every((k, i) => bit(k) === i) && REAL.every(k => ALL.includes(k)), '每個段名固定一格，登記的都在 A～DZ 裡');
[ALL, REAL, HOLE, ['DZ'], ['AP', 'CA', 'DA']].forEach(x => ok(srt(ids(SM, SM.pgFromLocal(L(x)))) === srt(x), '來回一樣（含空號）：' + x.length + ' 段'));
ok(SM.pgFromLocal(L(['aa', 'AAA', 'A1', ''])).f === undefined || SM.pgFromLocal(L(['aa', 'AAA', 'A1', ''])).f === '', 'bad ids are ignored');
ok(SM.pgFromLocal(L(ALL.slice(0, 26))).f === OLD.pgFromLocal(L(ALL.slice(0, 26))).f, 'A～Z 寫出來跟舊版一模一樣');

// 一台裝置：本機＋sync.js 的 readLocal／writeLocal（pg ↔ 本機 key）；伺服器有版本號，舊的寫不進去
const server = () => { const s = { doc: { v: 9, log: [] }, etag: 0 }; return s; };
const device = (S, seen, name) => ({ S, name, L: Object.assign(L(seen), { log: [] }) });
let seq = 0;
const sync = (srv, d) => d.S.syncOnce({
  get: async () => ({ doc: J(srv.doc), etag: srv.etag }),
  put: async (c, x, e) => { if (e !== srv.etag) return { conflict: true }; srv.doc = J(x); srv.etag++; return {}; },
  readLocal: () => ({ log: d.L.log, pg: d.S.pgFromLocal(d.L) }),
  writeLocal: x => { d.L.log = x.log || d.L.log; const o = d.S.pgApply(x.pg, d.L); if (o.anim) d.L.anim = o.anim; }
}, 'K');
const work = d => { d.L.log = d.L.log.concat({ t: T + ++seq * 1000, id: 'w:' + d.name + seq, m: 'w', k: 'w', y: 'mc', ok: 1, a: 'x' }); };   // 新作答 → 這台一定會寫回伺服器
const seenOf = d => Object.keys(d.L.anim.seen);

(async () => {
  // 1. 舊版收到 26 號以上的紀錄再寫回，不會弄丟
  { const srv = server(), N = device(SM, ALL, 'n'), O = device(OLD, ['A', 'C'], 'o');
    await sync(srv, N); const f0 = srv.doc.pg.f, e0 = srv.etag;
    work(O); await sync(srv, O);
    ok(srv.etag > e0 && srv.doc.log.length === 1, '1 舊版真的寫回去了 etag ' + e0 + '→' + srv.etag);
    ok(srv.doc.pg.f === f0 && srt(ids(SM, srv.doc.pg)) === srt(ALL), '1 舊版寫回後，伺服器上 ' + ALL.length + ' 段一段都沒少: ' + srv.doc.pg.f);
    ok(srt(seenOf(O)) === srt(ALL.slice(0, 26)), '1 舊版那台自己只看得到 A～Z: ' + seenOf(O).length);
    const N2 = device(SM, [], 'n2'); await sync(srv, N2); ok(srt(seenOf(N2)) === srt(ALL), '1 另一台新版拿到全部'); }

  // 2. 新舊裝置（兩新兩舊）亂數輪流同步 60 回合：每一步伺服器只會多、不會少；最後補齊
  { let bad = 0, rnd = 7; const R = n => (rnd = (rnd * 48271) % 2147483647) % n;
    for (let g = 0; g < 20; g++) {
      const srv = server(), D = [device(SM, [], 'n1'), device(SM, [], 'n2'), device(OLD, [], 'o1'), device(OLD, [], 'o2')], did = new Set(); let had = new Set();
      for (let r = 0; r < 60; r++) {
        const d = D[R(4)], k = ALL[R(ALL.length)];
        if (d.S === SM || k.length === 1) { d.L.anim.seen[k] = T; did.add(k); }   // 舊版那台沒有 AA 以後的動畫可看
        if (R(3)) work(d);
        if (R(4)) { await sync(srv, d); const now = new Set(ids(SM, srv.doc.pg || {})); if ([...had].some(x => !now.has(x)) || seenOf(d).some(x => !now.has(x))) bad++; had = now; }
      }
      for (const d of D.concat(D)) { work(d); await sync(srv, d); }
      if (srt(ids(SM, srv.doc.pg)) !== srt(did) || D.slice(0, 2).some(d => srt(seenOf(d)) !== srt(did)) || D.slice(2).some(d => srt(seenOf(d)) !== srt([...did].filter(x => x.length === 1)))) bad++;
      if (did.size < 20) bad++;
    }
    ok(!bad, '2 新舊混用 20 組 × 60 回合：看過的段有少 ' + bad + ' 次'); }

  // 同一台先用新版、又載到快取的舊版頁面：本機的 AA 不會被洗掉；舊版自己的本機寫回也不會刪伺服器的
  { const srv = server(), d = device(SM, ['A', 'AA', 'AO'], 'x'); await sync(srv, d); d.S = OLD; work(d); await sync(srv, d); await sync(srv, d);
    ok(srt(seenOf(d)) === 'A,AA,AO' && srt(ids(SM, srv.doc.pg)) === 'A,AA,AO', '同一台換回舊版頁面再同步：' + seenOf(d)); }

  // 2b. 國二、國三的紀錄經過舊版那台再回來，也有空號
  { const srv = server(), N = device(SM, HOLE, 'h'), O = device(OLD, ['B'], 'o'); await sync(srv, N); work(O); await sync(srv, O); await sync(srv, N);
    ok(srt(ids(SM, srv.doc.pg)) === srt([...HOLE, 'B']) && srt(seenOf(N)) === srt([...HOLE, 'B']), '2b 有空號：舊版寫回後一段都沒少'); }

  // 3. 大小：只看最後一段在第幾格，每 5 格 1 個字
  const f = x => SM.pgFromLocal(L(x)).f.length;
  console.log(`A 組字數：到 AO ${f(ALL.slice(0, 41))}、登記的全看完 ${f(REAL)}、A～DZ 全滿 ${f(ALL)}（含「A=」）；上限 320 格`);
  ok(f(ALL) === 28 && f(ALL) - f(ALL.slice(0, 41)) === 17 && f(['DZ']) === 28 && ALL.length <= 320, '3 四座島全滿 28 字，比現在（到 AO）多 17');
  console.log(`anim-sync: ${pass} passed, ${fail} failed`);
  if (fail) process.exitCode = 1;
})();
