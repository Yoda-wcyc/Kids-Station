// sync-du.test.js — 12-11a 卡關偵測跨裝置（du）＋「錯 3 次」只算這次回錯題本之後（錯題的 b）：node test/sync-du.test.js
//   1 du 格式：一格一個（地理單元×組／漫畫一話／財商單元）、只留最近 14 天、每天聯集（交換、結合、冪等）、最壞大小
//   2 兩台交錯練：A、B 輪流同步，兩台的 du 一樣、同一天兩台練的都留；「同一單元連幾天」看得到別台練的、追到組
//   3 新舊版混用（test/fixtures/syncmerge-old-1210f.js、kids-mistakes-old-1210f.js＝12-10f 凍結版）：舊版丟掉 du／b 不報錯、PUT 回去少了它們 → 新版下次補回、不會來回一直 PUT
//   4 b：畢業後又答錯記下基準、合併取大、syncmerge ≡ kids-mistakes；錯 3 次只算 w − b（畢業過又回來的題不再誤報）
//   5 這週三個案例（英文、地理比例尺、財商漫畫）用別台的 du 也抓得到；正常的一週不誤報
//   6 大小：du 最壞、錯題每科 300 題都帶 b 的最壞整份 wire 仍 < 900 KB（12-08c 保護照樣運作）
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), OLD = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1210f.js'));
globalThis.KESyncMerge = SM;   // 凍結版載入時會蓋掉全域 KESyncMerge（kids-daily.js 讀的那個）→ 換回新版
const KD = require(path.join(root, 'kids-daily.js'))._core, KM = require(path.join(root, 'kids-mistakes.js'))._core, KMO = require(path.join(__dirname, 'fixtures', 'kids-mistakes-old-1210f.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL sync-du:', m); } };
const C = SM.canon, same = (a, b) => C(a) === C(b), J = x => JSON.parse(JSON.stringify(x));
const NOW = Date.now(), T = SM.ddDay(NOW), day = k => KD.shift(T, -k), at = (d, h) => Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6), (h || 12) - 8);
const NAMES = { 'geo|geo:m2': '比例尺', 'geo|geo:m1': '方位', 'history|v1e2': '第 1 冊第 2 話', 'finance|fin:f1u2': '第 1 級第 2 單元' }, name = (sk, id) => NAMES[sk + '|' + id] || id;
const add = (dd, d, code, n, okN, dev) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, dev || 'iPad', at(d) + i * 1000, code, i < (okN == null ? n : okN)); return dd; };
const rg = (R, d, sk, id, n, okN) => { R.d = R.d || {}; const D = R.d[d] = R.d[d] || {}; (D[sk] = D[sk] || {})[id] = [n, n, okN == null ? n : okN, [[at(d), at(d) + 6e5, n]]]; R.u = Object.assign(R.u || {}, { [id]: id.split(':')[1] || id }); return R; };
const duOn = (du, d, tok) => SM.duAdd(du, d, tok, NOW);
const wb = o => KD.weekBoard(Object.assign({ log: [], today: T, dg: {}, done: {}, main: 'G5', range: {}, mk: {}, keMk: {}, unitOf: KM.unitOf, name }, o));
let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };

// ---------- 1 du 格式 ----------
{
  const tk = SM.DU_TOK;
  ok(tk.length === 134 && new Set(tk).size === 134 && tk[0] === 'geo:m1.p1' && tk.indexOf('geo:m2.p2') === 5 && tk.indexOf('geo:w7.t') === 71 && tk[72] === 'v1e1' && tk[113] === 'v7e6' && tk[114] === 'fin:f1u1' && tk[133] === 'fin:f4u5', 'DU_TOK：地理 18 單元 × 4 組、漫畫 42 話、財商 20 單元，順序固定（只能往後加）');
  ok(KD.duTok('geo', { id: 'geo:m2', q: 'm2-p13' }) === 'geo:m2.p2' && KD.duTok('geo', { id: 'geo:m2', q: 'm2-p01' }) === 'geo:m2.p1' && KD.duTok('geo', { id: 'geo:m2', q: 'm2-p30' }) === 'geo:m2.p3' && KD.duTok('geo', { id: 'geo:w7', q: 'w7-t10' }) === 'geo:w7.t'
    && KD.duTok('geo', { id: 'geo:m2' }) === '' && KD.duTok('history', { id: 'v1e2' }) === 'v1e2' && KD.duTok('finance', { id: 'fin:f1u2' }) === 'fin:f1u2' && KD.duTok('math', { id: 'mg:g5a7' }) === '', 'duTok：地理照題號分組（p01～10 第 1 組…、t 單元測驗）、歷史＝話、財商＝單元；其他科不記');
  let du = duOn({}, day(1), 'geo:m2.p2'); du = duOn(du, day(1), 'v1e2'); du = duOn(du, day(1), 'no:such'); du = duOn(du, day(2), 'fin:f4u5');
  ok(same(SM.duToks(du, day(1)), ['geo:m2.p2', 'v1e2']) && same(SM.duToks(du, day(2)), ['fin:f4u5']) && !SM.duToks(du, day(3)).length && Object.values(du).every(s => /^[0-9a-v]+$/.test(s)), 'duAdd／duToks 來回；不在表上的不記 ' + C(du));
  const raw = { [day(13)]: '1', [day(14)]: '1', [KD.shift(T, 1)]: '1', [KD.shift(T, 2)]: '1', bad: '1', [day(3)]: 5, [day(4)]: '!!', [day(5)]: 'v'.repeat(80) };
  const nd = SM.normDu(raw, NOW);
  ok(same(Object.keys(nd).sort(), [day(13), day(5), KD.shift(T, 1)].sort()) && SM.duToks(nd, day(5)).length === 134 && nd[day(5)] === 'v'.repeat(64), '只留今天往回 13 天～明天、壞的丟掉；表外的格子（< 320 格）留著、讀的時候不算 ' + C(nd));
  // 審查 A1：以後的版本在 DU_TOK 後面加單元（第 135 格＝index 134），經過這版合併、整理、再合併都還在；這版讀的時候不算
  { const fut = { [day(1)]: '0'.repeat(26) + 'g' }, mine = duOn({}, day(1), 'geo:m2.p2'), m1 = SM.mergeDu(fut, mine, NOW), m2 = SM.mergeDu(SM.normalize({ du: m1 }).du, duOn({}, day(1), 'v1e2'), NOW);
    const has134 = x => 'ghijklmnopqrstuv'.indexOf((x[day(1)] || '')[26] || '-') >= 0;   // 第 27 個字的第 5 格（16）＝index 134
    ok(has134(m1) && has134(m2) && has134(SM.normDu(m2, NOW)) && same(SM.duToks(m2, day(1)).sort(), ['geo:m2.p2', 'v1e2']), '新版多了第 135 格：這版合併、normalize、再合併後仍然保留，duToks 只回表上的 ' + C(m2)); }
  ok(!('du' in SM.normalize({ v: 9 })) && !('du' in SM.normalize({ du: {} })) && same(SM.normalize({ du }).du, du), 'normalize：沒有 du 就不放（舊文件形狀不變）；有就整理');
  // 合併：交換、結合、冪等；每天＝聯集
  const gen = () => { let x = {}; for (let i = 0; i < 12; i++) x = duOn(x, day(rnd(16)), SM.DU_TOK[rnd(134)]); return x; };
  let props = true, uni = true;
  for (let r = 0; r < 200; r++) {
    const a = gen(), b = gen(), c = gen(), M = (x, y) => SM.mergeDu(x, y, NOW);
    if (!same(M(a, b), M(b, a)) || !same(M(M(a, b), c), M(a, M(b, c))) || !same(M(a, a), SM.normDu(a, NOW))) props = false;
    const m = M(a, b); for (let k = 0; k < 14; k++) { const u = [...new Set(SM.duToks(a, day(k)).concat(SM.duToks(b, day(k))))].sort(); if (!same(SM.duToks(m, day(k)).sort(), u)) uni = false; }
  }
  ok(props && uni, 'mergeDu：交換、結合、冪等；每天的結果＝兩邊聯集（200 組亂數）');
  let all = {}; for (let k = -1; k < 14; k++) SM.DU_TOK.forEach(t => { all = SM.duAdd(all, KD.shift(T, -k), t, NOW); });
  const worst = SM.bytes({ du: SM.normDu(all, NOW) });
  ok(Object.keys(SM.normDu(all, NOW)).length === 15 && worst <= 700, 'du 最壞（15 天 × 134 格全滿）＝' + worst + ' B ≤ 700 B');
  const fx = {}; for (let k = -1; k < 14; k++) fx[KD.shift(T, -k)] = 'v'.repeat(80);
  const worstF = SM.bytes({ du: SM.normDu(fx, NOW) });
  ok(worstF <= 1200, 'du 理論上限（以後的版本 320 格全滿，這版照留）＝' + worstF + ' B ≤ 1,200 B');
  console.log('du worst: ' + worst + ' B（320 格全滿 ' + worstF + ' B）');
}

// ---------- 2 兩台交錯練 ----------
const server = { doc: { v: 9, log: [] }, etag: 0, puts: 0 };
const io = me => ({ get: async () => ({ doc: J(server.doc), etag: server.etag }), put: async (c, d, e) => { if (e !== server.etag) return { conflict: true }; server.doc = J(d); server.etag++; server.puts++; return {}; }, readLocal: () => J(me.local), writeLocal: d => { me.local = J(d); } });
(async () => {
  {
    const A = { local: { log: [] } }, B = { local: { log: [] } };
    const prac = (D, k, tok, dev) => { D.local.du = duOn(D.local.du, day(k), tok); D.local.dd = add(D.local.dd || {}, day(k), 'g', 10, 7, dev); };
    prac(A, 4, 'geo:m2.p2', 'A'); await SM.syncOnce(io(A), 'K');
    prac(B, 3, 'geo:m2.p2', 'B'); await SM.syncOnce(io(B), 'K');
    prac(A, 2, 'geo:m2.p2', 'A'); prac(A, 2, 'geo:m2.p1', 'A'); await SM.syncOnce(io(A), 'K');
    prac(B, 1, 'geo:m2.p2', 'B'); prac(A, 1, 'v1e2', 'A');   // 同一天兩台都練、還沒同步
    await SM.syncOnce(io(B), 'K'); await SM.syncOnce(io(A), 'K'); await SM.syncOnce(io(B), 'K');
    const p0 = server.puts; await SM.syncOnce(io(A), 'K'); await SM.syncOnce(io(B), 'K');
    ok(same(A.local.du, B.local.du) && same(server.doc.du, A.local.du) && server.puts === p0, '兩台交錯練、輪流同步：兩台 du 一樣、跟伺服器一樣，再同步不會再 PUT');
    ok([4, 3, 2, 1].every(k => SM.duToks(A.local.du, day(k)).indexOf('geo:m2.p2') >= 0) && same(SM.duToks(A.local.du, day(1)).sort(), ['geo:m2.p2', 'v1e2']) && SM.duToks(A.local.du, day(2)).indexOf('geo:m2.p1') >= 0, '同一天兩台練的都留（聯集、不會互刪） ' + C(A.local.du));
    // A 這台的練習範圍只有自己練的 4、2 天前 → 舊版（只看本機）抓不到；讀 du → 連 4 天、都在第 2 組
    const RA = {}; rg(RA, day(4), 'geo', 'geo:m2', 10, 7); rg(RA, day(2), 'geo', 'geo:m2', 10, 7);
    const only = wb({ dd: A.local.dd, range: RA }).stuck.find(s => s.key === 'g'), both = wb({ dd: A.local.dd, range: RA, du: A.local.du }).stuck.find(s => s.key === 'g');
    ok(!only, '只看這台的練習範圍（12-10f 的作法）：4、2 天前不連續 → 抓不到');
    ok(both && both.n === 4 && both.unit === 'geo:m2' && both.set === '第 2 組' && /^地理〈比例尺〉連續 4 天（\d\d\/\d\d～\d\d\/\d\d）都在同一個單元（每天都練了第 2 組），清單那一列都沒打勾/.test(both.text) && /〈比例尺〉第 2 組的重點/.test(both.act), '讀 du：別台練的也算 → 〈比例尺〉連 4 天、追到第 2 組 ' + C(both));
    // B 這台（練習範圍是空的）也一樣
    const bB = wb({ dd: B.local.dd, du: B.local.du }).stuck.find(s => s.key === 'g');
    ok(bB && bB.n === 4 && bB.set === '第 2 組', 'B 這台（本機沒有練習範圍）看到的也一樣');
    // 組不一樣（第 1、2、3 組輪流）：照樣算同一單元，句子不寫組
    let du2 = {}, dd2 = {}; ['p1', 'p2', 'p3'].forEach((s, i) => { du2 = duOn(du2, day(3 - i), 'geo:m2.' + s); dd2 = add(dd2, day(3 - i), 'g', 10, 7); });
    const s2 = wb({ dd: dd2, du: du2 }).stuck.find(s => s.key === 'g');
    ok(s2 && s2.n === 3 && !s2.set && !/每天都練了/.test(s2.text), '每天練不同組：算同一單元 3 天，不寫組 ' + C(s2));
    // 歷史同一話連 3 天（別台練的）
    let du3 = {}, dd3 = {}; [3, 2, 1].forEach(k => { du3 = duOn(du3, day(k), 'v1e2'); dd3 = add(dd3, day(k), 'h', 5, 3); });
    const s3 = wb({ dd: dd3, du: du3 }).stuck.find(s => s.key === 'h');
    ok(s3 && s3.n === 3 && s3.unit === 'v1e2' && /歷史〈第 1 冊第 2 話〉連續 3 天/.test(s3.text), '歷史同一話連 3 天（只有 du）也抓得到 ' + C(s3));
  }

  // ---------- 3 新舊版混用 ----------
  {
    server.doc = { v: 9, log: [] }; server.etag = 0; server.puts = 0;
    const tA = at(day(2)), mkN = { math: { 'mg:q1': { c: 0, w: 5, b: 3, t: tA, u: tA, p: { type: 'grade' } }, 'mg:q2': { d: 1, w: 4, t: tA - 9e5, u: tA - 6e5 } } };
    const N = { local: { log: [], du: duOn(duOn({}, day(2), 'geo:m2.p2'), day(1), 'fin:f1u2'), mk: mkN, mistakes: { 'w:a': { c: 0, w: 6, b: 4, t: tA, u: tA } } } };
    const O = { local: { log: [{ t: tA, id: 'w:old', m: 'w', k: 'w', y: 'mc', ok: 1, a: 'x' }] } };   // 舊版那台有新作答 → 會 PUT
    let e1 = null, od = null; try { od = OLD.normalize(J(SM.normalize(N.local))); } catch (e) { e1 = e; }
    ok(!e1 && od && !od.du && !('b' in od.mk.math['mg:q1']) && od.mistakes['w:a'].b === 4, '舊版讀新文件不報錯：du、錯題庫的 b 丟掉；英文錯題舊版整筆照留（b 也在）');
    await SM.syncOnce(io(N), 'K'); ok(server.doc.du && server.doc.mk.math['mg:q1'].b === 3, '新版推上去有 du、b');
    await OLD.syncOnce(io(O), 'K'); ok(!server.doc.du && !('b' in server.doc.mk.math['mg:q1']), '舊版合併後 PUT 回去：du、b 不見了（舊版不認得）');
    // 舊版那台把畢業的 q2 又答錯（12-10f 的 mark：沒有 b）、把 q1 再答錯一次
    const ob = O.local.mk.math; KMO.mark(ob, 'mg:q2', false, { type: 'grade' }, tA + 1e6); KMO.mark(ob, 'mg:q1', false, null, tA + 2e6);
    ok(!('b' in ob['mg:q2']) && ob['mg:q2'].w === 5 && ob['mg:q1'].w === 6 && !('b' in ob['mg:q1']), '（舊版 mark：畢業又答錯 w 接著累加、不記 b）');
    await OLD.syncOnce(io(O), 'K');
    await SM.syncOnce(io(N), 'K');
    const nm = N.local.mk.math;
    ok(same(server.doc.du, N.local.du) && same(N.local.du, SM.normDu(N.local.du)) && SM.duToks(server.doc.du, day(2))[0] === 'geo:m2.p2', '新版下次同步從本機補回 du（一格都沒少）');
    ok(nm['mg:q1'].w === 6 && nm['mg:q1'].b === 3 && nm['mg:q2'].w === 5 && nm['mg:q2'].b === 4 && server.doc.mk.math['mg:q2'].b === 4, 'b 補回：舊版再錯一次的 q1 → w 6、b 3；舊版把畢業的 q2 收回 → 從墓碑補 b＝4 ' + C(nm));
    // 都沒有新東西時：舊版不 PUT（它看到的文件跟它合併的一樣）；新版也不再 PUT → 不會來回蓋
    await OLD.syncOnce(io(O), 'K'); await SM.syncOnce(io(N), 'K');
    const p1 = server.puts; await OLD.syncOnce(io(O), 'K'); await SM.syncOnce(io(N), 'K'); await OLD.syncOnce(io(O), 'K'); await SM.syncOnce(io(N), 'K');
    ok(server.puts === p1 && server.doc.du && server.doc.mk.math['mg:q1'].b === 3, '新舊兩台都沒有新東西：不再 PUT（不會來回一直蓋）、伺服器留著 du、b ' + (server.puts - p1));
    const st = KD.mkStuck(N.local.mk, {}, KM.unitOf, null);
    ok(st.length === 1 && st[0].sk === 'math' && st[0].n === 1, '錯 3 次：q1 回錯題本後錯了 3 次（w 6 − b 3）→ 報；舊版收回的 q2（w 5 − b 4＝1 次）不報（12-10f 算 w＝5 會誤報） ' + C(st));
    ok(KD.mkStuck(OLD.normalize(J(server.doc)).mk, {}, KM.unitOf, null).length === 1 && KD.mkStuck({ math: { q2: { c: 0, w: 5, t: 1 } } }, {}, null).length === 1, '（對照：沒有 b 的那份照舊算 w → q2 也被算進去＝以前的誤報）');
  }

  // ---------- 4 b 的規則 ----------
  {
    const b = {};
    KM.mark(b, 'q', false, { s: 1 }, 1000); KM.mark(b, 'q', false, null, 1100);
    ok(b.q.w === 2 && !('b' in b.q), '從沒畢業過：沒有 b（w＝進錯題本後錯幾次）');
    ['counted', 'counted', 'graduated'].forEach((r, i) => ok(KM.mark(b, 'q', true, null, 1200 + i) === r, '連對 3 次畢業 ' + r));
    KM.mark(b, 'q', false, null, 1300);
    ok(b.q.w === 3 && b.q.b === 2 && !b.q.d, '畢業後又答錯＝回錯題本：b＝那一刻的 w（2），w 接著累加（3） ' + C(b.q));
    KM.mark(b, 'q', true, null, 1400); KM.mark(b, 'q', false, null, 1500);
    ok(b.q.w === 4 && b.q.b === 2 && b.q.c === 0, '還在錯題本裡再錯：b 不變');
    ok(!KD.mkStuck({ math: b }, {}, null).length, '回來後錯 2 次（w 4 − b 2）：不報');
    KM.mark(b, 'q', false, null, 1600);
    ok(KD.mkStuck({ math: b }, {}, null).length === 1, '回來後錯第 3 次（w 5 − b 2）：報');
    // 英文 ke_mistakes（app.js／exam.js 同一套寫法；這裡測合併 mergeKeMk）
    const tomb = { d: 1, w: 4, t: 10, u: 20 }, back = { c: 0, w: 5, t: 30, u: 30 };
    ok(SM.mergeKeMk({ q: tomb }, { q: back }).q.b === 4 && SM.mergeKeMk({ q: back }, { q: tomb }).q.b === 4 && !('b' in SM.mergeKeMk({ q: back }, {}).q), '英文：舊版（或遊戲）收回畢業的題沒寫 b → 合併時從墓碑補（兩個順序都一樣）');
    ok(same(SM.merge({ mistakes: { q: tomb } }, { mistakes: { q: back } }).mistakes.q, Object.assign({}, back, { b: 4 })) && same(SM.mergeKeMk({ q: { c: 0, w: 7, b: 4, t: 40, u: 40 } }, { q: { c: 0, w: 8, t: 50, u: 50 } }).q, { c: 0, w: 8, b: 4, t: 50, u: 50 }), '英文：merge 用 mergeKeMk；新的那筆沒 b、舊的有 → 補回');
    ok(KD.mkStuck({}, SM.mergeKeMk({ q: tomb }, { q: { c: 0, w: 6, t: 30, u: 30 } }), null).length === 0 && KD.mkStuck({}, { q: { c: 0, w: 6, b: 3, t: 1 } }, null).length === 1, '英文：錯 3 次也只算 w − b');
    // 合併：syncmerge ≡ kids-mistakes、交換律；b 不合法就丟
    const ent = () => { const r = rnd(4); const w = 1 + rnd(8), u = 100 + rnd(6); return r === 0 ? { d: 1, w, t: u - 1, u } : Object.assign({ c: rnd(3), w, t: u, u, p: { s: rnd(2) } }, r === 2 ? { b: rnd(w + 1) } : {}, r === 3 ? { due: 20000 + rnd(3) } : {}); };
    const book = () => { const o = {}; for (let i = 0; i < 6; i++) if (rnd(3)) o['q' + i] = ent(); return { math: o, social: { s: ent() } }; };
    let eq = true, comm = true, valid = true;
    for (let r = 0; r < 400; r++) {
      const A = book(), B = book(), m = SM.mergeMk(A, B);
      if (!same(m, KM.mergeAll(A, B)) || !same(SM.normMk(A), KM.normAll(A))) eq = false;
      if (!same(m, SM.mergeMk(B, A))) comm = false;
      Object.values(m).forEach(bk => Object.values(bk).forEach(e => { if ('b' in e && (e.d || !(e.b > 0 && e.b < e.w))) valid = false; }));
    }
    ok(eq && comm && valid, 'mk 合併（400 組亂數，含 b、墓碑、due）：syncmerge ≡ kids-mistakes、交換律成立、b 一定 0 < b < w');
    ok(!('b' in SM.normMk({ math: { a: { c: 0, w: 3, b: 3, t: 1, u: 1 } } }).math.a) && !('b' in SM.normMk({ math: { a: { c: 0, w: 3, b: -1, t: 1, u: 1 } } }).math.a) && !('b' in SM.normMk({ math: { a: { d: 1, w: 3, b: 1, t: 1, u: 1 } } }).math.a), 'b ≥ w、負的、墓碑上的 b：丟掉');
  }

  // ---------- 5 這週三個案例＋正常的一週（地理練習範圍是別台的＝只有 du）----------
  {
    let dd = {}; const R = {}, step = { f1u2: 'p' }, done = { n: { f1: '1' } };
    let du = {};
    [2, 1].forEach(k => { dd = add(dd, day(k), 'e', 30, 28); dd = add(dd, day(k), 'd', 30); dd = add(dd, day(k), 'i', 5, 5); rg(R, day(k), 'finance', 'fin:f1u2', 5, 5); du = duOn(du, day(k), 'fin:f1u2'); });
    [4, 3, 2, 1].forEach(k => { dd = add(dd, day(k), 'g', 10, 7, 'other'); du = duOn(du, day(k), 'geo:m2.p2'); });
    const S = wb({ dd, done, range: R, du, finNeed: KD.finNeed(done, step) }).stuck;
    const en = S.find(s => s.key === 'e'), ge = S.find(s => s.key === 'g'), fi = S.find(s => s.key === 'k');
    ok(en && en.kind === 'need' && en.need === '句型 5 題、片語 5 題' && ge && ge.kind === 'same' && ge.n === 4 && ge.set === '第 2 組' && fi && fi.kind === 'need' && /看完漫畫/.test(fi.need) && !S.some(s => s.key === 'k' && s.kind === 'same'),
      '三個案例：英文 30/30、地理比例尺（別台練的，追到第 2 組）、財商漫畫 → 都抓到、財商不重複列 ' + C(S.map(s => s.key + s.kind + s.n)));
    // 正常的一週：每天全做完（地理每天都在 m1 第 1 組＝每天都打勾）→ 不誤報
    let dn = {}, dun = {}; const fullDay = (x, d) => { x = add(x, d, 'e', 30, 27); x = add(x, d, 'd', 20); x = add(x, d, 'j', 5); x = add(x, d, 'p', 5);
      if (d >= KD.OPS_FROM) { x = add(x, d, 'm', 5, 4); x = add(x, d, 'f', 5); } else { x = add(x, d, 'm', 20, 16); x = add(x, d, 'u', 10); x = add(x, d, 'f', 10); }
      ['v', 'w', 'b', 'k'].forEach(c => { x = add(x, d, c, 1); }); x = add(x, d, 'g', 10, 9); x = add(x, d, 'h', 5, 5); x = add(x, d, 'i', 5, 5); return x; };
    const zh = {}; for (let k = 6; k >= 0; k--) { dn = fullDay(dn, day(k)); dun = duOn(duOn(dun, day(k), 'geo:m1.p1'), day(k), 'v1e2'); zh['zh1-' + String(2 * k + 1).padStart(2, '0')] = at(day(k), 9); zh['zh1-' + String(2 * k + 2).padStart(2, '0')] = at(day(k), 10); }
    const hear = Array.from({ length: 20 }, (_, i) => ({ t: at(T, 19) + i * 1000, id: 'tb:x:li:s' + i, m: 'textbook', y: 'hear', ok: 1 })); dn = add(dn, T, 'e', 20);
    const nb = wb({ dd: dn, du: dun, log: hear, done: { zh } });
    ok(!nb.stuck.length && nb.cells.every(c => c.st === 'ok'), '正常的一週（每天同一單元、同一話，但每天都打勾）：不誤報 ' + C(nb.stuck));
  }

  // ---------- 6 大小 ----------
  {
    const mkW = require(path.join(__dirname, 'mk-worst.js'));
    const all = {}; for (let k = -1; k < 14; k++) all[KD.shift(T, -k)] = 'v'.repeat(27);
    const du = SM.normDu(all, NOW), a0 = mkW(root, { capWorst: true }).mk, a1 = mkW(root, { capWorst: true, b: true }).mk;
    const o0 = SM.packDoc(SM.normalize({ mk: a0 }), null, 0), o1 = SM.packDoc(Object.assign(SM.normalize({ mk: a1 }), { du }), null, 0);
    const w0 = SM.bytes(o0), w1 = SM.bytes(o1), r0 = SM.bytes({ mk: SM.normalize({ mk: a0 }).mk }), r1 = SM.bytes({ mk: SM.normalize({ mk: a1 }).mk, du });
    ok(Object.values(SM.normalize({ mk: a1 }).mk).every(bk => Object.values(bk).every(e => e.d || e.b === 998)) && w1 < SM.UP_MAX && Object.keys(o1.du).length === 15, '錯題每科都帶 b＋du 最壞：上傳的樣子 ' + w1 + ' B < 900 KB');
    console.log('size (mk only, all subjects full): raw ' + r0 + ' → ' + r1 + ' B, wire ' + w0 + ' → ' + w1 + ' B (+' + (w1 - w0) + ')');
  }
  console.log(`sync-du: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
