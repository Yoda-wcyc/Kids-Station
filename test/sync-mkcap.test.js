// 12-08c 錯題同步上限（Yoda 12-08）：node test/sync-mkcap.test.js
//   ① 上傳的樣子每科只帶最新 300 題沒畢業的錯題（墓碑照舊 ≤ 300）；更舊的只留本機、不刪
//   ② 兩台來回同步 3 輪：被截掉、只在本機的錯題一筆不少（別台文件裡沒有≠刪除），而且會收斂（最後一輪不再 PUT）
'use strict';
const path = require('path');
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
    ok(Object.keys(doc.mk).every(k => liveIds(doc.mk[k]).length <= 300), '② 伺服器上每科 ≤ 300 題'); }

  console.log(`sync-mkcap: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
