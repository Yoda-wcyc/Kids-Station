// 12-08c 錯題同步上限＋非英文預算有保險（Yoda 12-08）：node test/sync-mkcap.test.js
//   ① 上傳的樣子每科只帶最新 300 題沒畢業的錯題（墓碑照舊 ≤ 300）；更舊的只留本機、不刪
//   ② 兩台來回同步 3 輪：被截掉、只在本機的錯題一筆不少（別台文件裡沒有≠刪除），而且會收斂（最後一輪不再 PUT）
//   ③ 900 KB 保險：上傳的樣子 ≥ 900 KB 再從最舊的錯題少傳；> 1,048,576 B（kids-sync 上限）一律不送
//   ⑤ 預算：14 天內看過舊版＝原寫法 ≤ 128,000 B，沒看過＝wire；有舊版、原寫法超過 → 不替舊版多寫原寫法；送出的永遠 < 900 KB
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL sync-mkcap:', m); } };
const T = 1.8e12, live = (i, p) => ({ c: 0, w: 1, t: T + i * 1000, u: T + i * 1000, p: p || { u: 'u1', k: 'q', s: '第 ' + i + ' 題的題目', a: '答' } });
const liveIds = b => Object.keys(b || {}).filter(k => !b[k].d);
const book = (pre, n, from, p) => { const o = {}; for (let i = 0; i < n; i++) o[pre + String(i).padStart(3, '0')] = live((from || 0) + i, p); return o; };
// 假的伺服器：PUT 收字串（跟 kids-sync 一樣存 body 原樣）、If-Match
function server() {
  const S = { body: JSON.stringify({ v: 1, log: [], learned: {}, mistakes: {} }), etag: 0, sizes: [] };
  S.io = (dev, M) => ({ get: async () => ({ doc: JSON.parse(S.body), etag: S.etag }), readLocal: () => dev.local, writeLocal: d => { dev.local = d; },
    put: async (c, d, e) => { if (e !== S.etag) return { conflict: true }; const b = JSON.stringify(d); S.sizes.push(Buffer.byteLength(b)); S.body = b; S.etag++; return {}; } });
  return S;
}
(async () => {
  // ① 每科最新 300 題
  { const mk = { social: Object.assign(book('s', 400), { sd1: { d: 1, w: 2, t: 5, u: 6 } }), math: book('m', 20) };
    const d = SM.normalize({ mk }), out = SM.packDoc(d, null, T), s = out.mk.social;
    ok(SM.MK_UP === 300 && liveIds(s).length === 300 && liveIds(s).every(k => +k.slice(1) >= 100) && s.sd1 && s.sd1.d === 1 && liveIds(out.mk.math).length === 20, '① 400 題只傳最新 300（t 新的）、墓碑照傳、20 題的科全傳');
    ok(liveIds(d.mk.social).length === 400, '① 本機那份（normalize）一筆不少：' + liveIds(d.mk.social).length);
    ok(SM.canon(SM.packDoc(SM.normalize(JSON.parse(JSON.stringify(out))), null, T)) === SM.canon(out), '① 傳上去的再傳一次＝一樣（不會每次都 PUT）'); }

  // ② 兩台來回 3 輪：X 社會 400 題（舊的 100 題只在 X）、Y 自然 350 題＋社會 50 題（比 X 的都新）
  { const S = server(), X = { local: SM.normalize({ mk: { social: book('s', 400) } }) }, Y = { local: SM.normalize({ mk: { science: book('n', 350, 0), social: book('y', 50, 1000) } }) };
    const x0 = liveIds(X.local.mk.social), y0 = liveIds(Y.local.mk.science).concat(liveIds(Y.local.mk.social));
    let lastPuts = 0, held = [];
    for (let r = 0; r < 3; r++) { const a = await SM.syncOnce(S.io(X), 'K', { now: T }), b = await SM.syncOnce(S.io(Y), 'K', { now: T }); lastPuts = a.puts + b.puts; held = [a.held, b.held]; }
    const xs = X.local.mk.social, ys = Y.local.mk;
    ok(x0.every(k => xs[k] && !xs[k].d) && liveIds(xs).length === 450, '② X 本機社會 400 題一題不少（＋Y 的 50 題）：' + liveIds(xs).length);
    ok(y0.every(k => (ys.science[k] || ys.social[k]) && !(ys.science[k] || ys.social[k]).d) && liveIds(ys.science).length === 350, '② Y 本機自己的 400 題一題不少');
    const doc = JSON.parse(S.body), ds = liveIds(doc.mk.social);
    ok(liveIds(ys.social).length === 350 && !ys.social.s099 && ds.length === 300 && ds.every(k => k[0] === 'y' || +k.slice(1) >= 150), '② Y 拿過的社會 X 最新 300 題都留著（第 1 輪拿到的 s100～149 後來不在文件裡也不刪）；伺服器上是全部裡最新的 300 題：' + liveIds(ys.social).length);
    ok(lastPuts === 0 && held[0] === 150 && held[1] === 100, '② 第 3 輪不再 PUT（收斂）；X 150 題、Y 100 題只在本機：' + JSON.stringify({ lastPuts, held }));
    ok(Object.keys(doc.mk).every(k => liveIds(doc.mk[k]).length <= 300) && S.sizes.every(n => n < SM.UP_MAX), '② 伺服器上每科 ≤ 300 題、每次 body < 900 KB'); }

  // ③ 900 KB 保險：8 科各 300 題、每題 p 很長（約 450 B）→ 超過 900 KB → 從最舊的少傳到 < 900 KB；本機一筆不少；家長頁要的 held
  { const big = { u: 'u1', k: 'q', s: '長'.repeat(140), a: '答'.repeat(5) }, mk = {};
    ['chinese', 'social', 'science', 'math', 'ai', 'geo', 'gept', 'finance'].forEach((s, j) => { mk[s] = book(s[0] + s[1], 300, j * 300, big); });
    const S = server(), A = { local: SM.normalize({ mk }) }, n0 = SM.bytes(SM.normalize({ mk })), r = await SM.syncOnce(S.io(A), 'K', { now: T });
    const up = JSON.parse(S.body), upN = liveIds(Object.assign({}, ...Object.values(up.mk))).length;
    ok(n0 > SM.UP_MAX && r.ok && r.puts === 1 && S.sizes[0] < SM.UP_MAX && r.bytes === S.sizes[0] && r.held > 0 && r.held + Object.keys(up.mk).reduce((n, s) => n + liveIds(up.mk[s]).length, 0) === 2400,
      '③ 2,400 題（' + n0 + ' B）→ 送 ' + S.sizes[0] + ' B < 900 KB，少傳 ' + r.held + ' 題（最舊的先少傳）');
    const tMin = Math.min(...Object.values(up.mk).flatMap(b => liveIds(b).map(k => b[k].t))), dropped = Object.keys(mk).flatMap(s => liveIds(mk[s]).filter(k => !(up.mk[s] || {})[k]).map(k => mk[s][k].t));
    ok(dropped.every(t => t <= tMin) && upN > 0, '③ 少傳的都是最舊的');
    ok(Object.keys(mk).every(s => liveIds(A.local.mk[s]).length === 300), '③ 本機 2,400 題一題不少');
    // > 1,048,576 B 的一律不送（主文件；分區、主文件的 fetch 前還有 sync.js 那道）
    const S2 = server(), B = { local: SM.normalize({ mk: { math: book('m', 3) } }) };
    const r2 = await SM.syncOnce(S2.io(B), 'K', { now: T, strip: d => Object.assign({}, d, { junk: 'x'.repeat(SM.SERVER_MAX) }) });
    ok(SM.SERVER_MAX === 1048576 && !r2.ok && r2.tooBig && r2.bytes > SM.SERVER_MAX && !S2.sizes.length, '③ 上傳的樣子 > 1,048,576 B → 不送（tooBig）');
    const sj = fs.readFileSync(path.join(root, 'sync.js'), 'utf8');
    ok(/byteLen\(body\) > \(SM\.SERVER_MAX \|\| 1048576\)\) throw/.test(sj) && sj.includes('r.tooBig') && sj.includes('st.held = r.held'), '③ sync.js：fetch 前擋 > 1,048,576 B、tooBig 顯示原因、held／bytes 給家長頁'); }

  // ⑤ 預算：mmBlanks 塞到原寫法 > 128,000 B、wire < 128,000 B
  { const mmB = {}; for (let u = 0; u < 25; u++) { const w = {}, a = {}; for (let i = 0; i < 250; i++) w['詞' + u + '_' + i] = { ok: 9, wrong: 3, streak: 1, last: 'wrong' }; for (let i = 0; i < 60; i++) a['u' + u + '-l' + i] = { ok: 9, wrong: 3, streak: 1, last: 'wrong' }; mmB['social:u' + u] = { sess: 9, w, a }; }
    const d = SM.normalize({ mmBlanks: mmB, mk: { finance: book('f1u1-p', 3) } }), now = T;
    const oldRemote = { v: 9, log: [], mmBlanks: { 'social:u1': mmB['social:u1'] } }, newRemote = SM.packDoc(SM.normalize({ mm: {} }), null, now), stale = Object.assign({}, newRemote, { pk: Object.assign({}, newRemote.pk, { o: now - 15 * 864e5 }) });
    const bo = SM.budget(d, oldRemote, now), bn = SM.budget(d, newRemote, now), bs = SM.budget(d, stale, now);
    ok(SM.BUDGET === 128000 && bo.old && bo.form === 'plain' && bo.bytes > SM.BUDGET && !bo.ok, '⑤ 14 天內看過舊版：量原寫法 ' + bo.bytes + ' B > 128,000 → 擋下');
    ok(!bn.old && bn.form === 'wire' && bn.bytes <= SM.BUDGET && bn.ok && !bs.old && bs.ok, '⑤ 沒看過舊版（或 15 天前）：量 wire ' + bn.bytes + ' B ≤ 128,000 → 通過');
    const oOut = SM.packDoc(d, oldRemote, now), nOut = SM.packDoc(d, newRemote, now);
    ok(oOut.pk.o === now && !Object.keys(oOut.mmBlanks || {}).length && SM.canon(SM.normalize(JSON.parse(JSON.stringify(oOut))).mmBlanks) === SM.canon(d.mmBlanks), '⑤ 有舊版、原寫法超過 → 不替舊版多寫原寫法（只寫壓縮的，新版照樣一題不少）');
    const small = SM.normalize({ mmBlanks: { 'social:u1': mmB['social:u1'] } }), sOut = SM.packDoc(small, oldRemote, now);
    ok(SM.budget(small, oldRemote, now).ok && Object.keys(sOut.mmBlanks).length === 1, '⑤ 有舊版、原寫法沒超過 → 照舊兩種都寫（舊版看得到全部）');
    ok([oOut, nOut, sOut].every(o => SM.bytes(o) < SM.UP_MAX && SM.bytes(o) <= SM.SERVER_MAX), '⑤ 每一種情況送出的都 < 900 KB（伺服器 1,048,576 B）'); }

  // ⑥ A 的最壞情況（test/mk-worst.js：全部科目錯題塞滿）＋英文錯題 3,000 題（把整份推過 900 KB）：兩台各同步 3 輪
  //    送出的 body 每一次都 < 900 KB、本機錯題一筆不少、有少傳就回報 held（家長頁提醒用）
  { const MW = require(path.join(__dirname, 'mk-worst.js'))(root, { capWorst: true }), en = {}, liveN = mk => Object.keys(mk || {}).reduce((n, s) => n + liveIds(mk[s]).length, 0);
    for (let i = 0; i < 3000; i++) en['tb:hanlin-5-u' + (1 + i % 12) + ':li:s' + String(i).padStart(5, '0')] = { c: 0, w: 1, t: T + i, u: T + i };
    const S = server(), X = { local: SM.normalize({ mk: MW.mk, mistakes: en }) }, Y = { local: SM.normalize({}) }, nX = liveN(X.local.mk), held = [];
    for (let r = 0; r < 3; r++) { held.push((await SM.syncOnce(S.io(X), 'K', { now: T + r })).held); await SM.syncOnce(S.io(Y), 'K', { now: T + r }); }
    const sent = Math.max(...S.sizes), onS = liveN(JSON.parse(S.body).mk);
    ok(S.sizes.length && sent < SM.UP_MAX && held.every(h => h > 0), '⑥ MKALL＋英文：每次送出 < 900 KB（最大 ' + sent + ' B），held ' + held.join('/'));
    ok(liveN(X.local.mk) === nX && Object.keys(X.local.mistakes).length === 3000 && liveN(Y.local.mk) === onS, '⑥ 3 輪後 X 本機錯題一筆不少（' + liveN(X.local.mk) + '/' + nX + '），Y 拿到雲端那 ' + onS + ' 題'); }
  console.log(`sync-mkcap: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
