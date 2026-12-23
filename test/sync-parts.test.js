// sync-parts.test.js — 5 個國中分區（jzh、jen、jso、jsc、jma）共用的存檔規則：主文件只拿掉分區裡真的有的、失敗要標待上傳、關頁、換碼、新舊版混用、請求數。
//   假後端照 kids-sync api/sync.js 的規則，不連外網。舊裝置＝OLD_DIR（預設 test/fixtures/{sync,syncmerge}-old-1223.js）。
// 用法：node test/sync-parts.test.js [段號,段號]　｜　NEW_DIR=<放 sync.js、syncmerge.js 的資料夾> 可以拿別版當「新版」跑（證明修之前會失敗）
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const NEW_DIR = process.env.NEW_DIR || root, FX = path.join(__dirname, 'fixtures'), only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
const SM = require(path.join(root, 'syncmerge.js'));
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else { fail++; console.error('FAIL sync-parts:', m, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); } };
const T0 = 1.79e12, sleep = ms => new Promise(r => setTimeout(r, ms)), tick = () => new Promise(r => setImmediate(r)), J = x => JSON.parse(JSON.stringify(x));
const SRC = f => fs.readFileSync(f, 'utf8'), COMMON = ['completion.js', 'syncauto.js'].map(f => [f, SRC(path.join(root, f))]);
const OLD = f => (process.env.OLD_DIR ? path.join(process.env.OLD_DIR, f + '.js') : path.join(FX, f + '-old-1223.js'));
const CODES = { n: [['syncmerge.js', SRC(path.join(NEW_DIR, 'syncmerge.js'))], ...COMMON, ['sync.js', SRC(path.join(NEW_DIR, 'sync.js'))]], o: [['syncmerge-old', SRC(OLD('syncmerge'))], ...COMMON, ['sync-old', SRC(OLD('sync'))]] };
const PS = ['jzh', 'jen', 'jso', 'jsc', 'jma'], CODE = 'ABCD-EFGH', CODE2 = 'JKMN-PQRS', raw = c => c.replace('-', '');
const live = (t, w) => ({ c: 0, w: w || 1, t, u: t, p: { type: 'choice', q: '題目', b: '七上' } }), dead = (t, w) => ({ d: 1, w: w || 1, t, u: t });
// 每科一種「主文件帶得動」的項目（錯題；英文＝課本考試），加上只有分區帶得動的（國文、社會、自然自己的進度 d）
const MK = { jzh: ['chinese', i => 'jc:hl-g7a-u1:c' + i], jso: ['social', i => 's7:g7ag1-k' + i], jsc: ['science', i => 'g7a3|w|k' + i], jma: ['math', i => 'mg:g8a1-k' + i] };
const OWN = { jzh: ['kids_jh_zh', () => ({ u: { 'hl-g7a-u4': { ok: { c1: 2 }, best: 77, n: 3, at: T0 } }, m: {} }), d => d.u && d.u['hl-g7a-u4'] && d.u['hl-g7a-u4'].best === 77], jso: ['kids_jh_so', () => ({ done: { g7ag1p1: 77 }, q: {} }), d => d.done && d.done.g7ag1p1 === 77], jsc: ['kids_jh_sc', () => ({ u: { g7a3: { ok: { 1: 2 }, qz: 77, at: T0 } } }), d => d.u && d.u.g7a3 && d.u.g7a3.qz === 77] };
const tbId = i => 'en-g7a-u' + i;
const frag = (P, is, mk) => P === 'jen' ? { done: { tb: Object.fromEntries(is.map(i => [tbId(i), { best: 80, last: 80, at: T0 + i }])) } } : { mk: { [MK[P][0]]: Object.fromEntries(is.map(i => [MK[P][1](i), (mk || live)(T0 + i)])) } };
const getIt = (doc, P, i) => { const d = doc || {}; return P === 'jen' ? ((d.done || {}).tb || {})[tbId(i)] : ((d.mk || {})[MK[P][0]] || {})[MK[P][1](i)]; };
const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

function harness() {
  const S = { docs: new Map(), ver: 0, calls: [], hook: null, lost: null }, all = [];
  const put = (key, text) => { const etag = '"v' + (++S.ver) + '"'; S.docs.set(key, { text, etag }); return etag; };
  async function fetch(url, o) {
    o = o || {}; const u = new URL(url), method = o.method || 'GET', code = raw(u.searchParams.get('code') || ''), part = u.searchParams.get('part'), key = code + (part ? '.' + part : ''), d = S.docs.get(key);
    S.calls.push({ method, part, code }); const h = S.hook && S.hook({ method, part, code }); if (h) { if (h.hang) return new Promise(r => { (S.hung = S.hung || []).push(r); }); if (h.net) throw new TypeError('Failed to fetch'); if (h.wait) await h.wait; }
    const resp = (status, text, etag) => ({ status, ok: status >= 200 && status < 300, headers: { get: k => (/etag/i.test(k) ? etag || null : null) }, json: async () => JSON.parse(text) });
    if (h && h.status) return resp(h.status, h.text || '{}', h.etag);
    if (method === 'POST') { const c = 'WXYZ-2345'; put(raw(c), JSON.stringify({ v: SM.VERSION, log: [] })); return resp(200, JSON.stringify({ code: c })); }
    if (method === 'GET') return !d ? resp(404, '{}') : u.searchParams.get('since') === d.etag ? resp(204, '', d.etag) : resp(200, d.text, d.etag);
    const im = (o.headers || {})['If-Match'], body = JSON.parse(o.body); S.max = Math.max(S.max || 0, part ? 0 : o.body.length);
    if (part) { if (!S.docs.has(code)) return resp(409, '{}'); if (body.part !== part) return resp(400, '{}'); if (im ? !d || im !== d.etag : d) return resp(412, '{}'); }
    else { if (!d) return resp(404, '{}'); if (im && im !== d.etag) return resp(412, '{}'); }
    return resp(200, '{}', put(key, o.body));
  }
  const el = () => ({ className: '', style: {}, classList: { contains: () => false, add() { }, remove() { } }, setAttribute() { }, addEventListener() { }, remove() { }, appendChild() { }, insertAdjacentElement() { }, getBoundingClientRect: () => ({}) });
  function device(init, o) {
    o = o || {}; const store = init instanceof Map ? init : new Map([['ke_sync', JSON.stringify({ code: CODE })]].concat(Object.entries(init || {}).map(([k, v]) => [k, JSON.stringify(v)])));
    let closed = false; const L = {}, D = { store, shift: 0, frozen: false };
    const ls = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k), key: i => [...store.keys()][i], get length() { return store.size; } };
    const doc = { visibilityState: 'visible', readyState: 'complete', head: el(), body: el(), documentElement: el(), querySelector: () => null, querySelectorAll: () => [], createElement: el, addEventListener: (t, f) => { L[t] = f; } };
    class FD extends Date { constructor(...a) { if (a.length) super(...a); else super(Date.now() + D.shift); } static now() { return Date.now() + D.shift; } }
    // 等分區的時限（4～20 秒）縮成 1/100；輪詢（20 秒）、排程（≥ 200ms）都不自己跑，由測試一步一步叫
    const st = (f, ms) => { if (closed || (ms >= 200 && ms < 4000) || ms >= 20000) return 0; return setTimeout(() => { if (!closed && !D.frozen) f(); }, ms >= 4000 ? ms / 100 : ms); };
    // 凍結（iOS 切走）：之後才送的請求不會出去，已經送出的（keepalive）伺服器收得到、但這頁等不到回應
    const fx = (u, q) => { if (D.frozen || closed) return new Promise(() => { }); D.ka = D.ka || []; if (q && q.keepalive) D.ka.push(q.body.length); const h = D.hook && D.hook(new URL(u).searchParams.get('part')); if (h) return Promise.resolve({ status: h, ok: false, headers: { get: () => null }, json: async () => ({}) }); return fetch(u, q).then(r => (D.mute ? new Promise(() => { }) : r), e => (D.mute ? new Promise(() => { }) : Promise.reject(e))); };
    const ctx = { console, localStorage: ls, document: doc, navigator: { onLine: true }, location: { hostname: 'localhost', origin: 'http://localhost:8', href: 'http://localhost:8/', hash: '', replace() { } }, fetch: fx, setTimeout: st, clearTimeout, setInterval: () => 0, Date: FD, URL, JSON, TextEncoder, atob, performance,
      CustomEvent: class { constructor(t, x) { this.type = t; this.detail = x && x.detail; } }, __KIDS_TEST_SYNC_URL: 'http://127.0.0.1:9/api/sync', frames: { length: 0 }, innerWidth: 820, KidsGrades: o.noG ? undefined : { TRACKS: ['G5', 'J1', 'J2', 'J3'], ready: () => true }, KidsAuth: o.auth };
    ctx.window = ctx; ctx.top = ctx; ctx.globalThis = ctx; ctx.addEventListener = (t, f) => { L['w:' + t] = f; }; ctx.dispatchEvent = () => { };
    vm.createContext(ctx); CODES[o.old ? 'o' : 'n'].forEach(([f, s]) => vm.runInContext(s, ctx, { filename: f }));
    Object.assign(D, { K: ctx.KESync, get: (k, d) => (store.has(k) ? JSON.parse(store.get(k)) : d), set: (k, v) => store.set(k, JSON.stringify(v)), sync: async m => { await ctx.KESync.syncNow(m || 'full'); await tick(); }, poll: async () => { await ctx.KESync._check('poll'); await tick(); },
      add: x => { if (x.done) D.set('kids_done', SM.mergeDone(D.get('kids_done', {}), x.done)); if (x.mk) D.set('kids_mistakes', SM.mergeMk(D.get('kids_mistakes', {}), x.mk)); },
      hide: async () => { doc.visibilityState = 'hidden'; D.mute = true; L.visibilitychange(); await tick(); D.frozen = true; await sleep(5); }, vis: v => { doc.visibilityState = v; }, close: () => { closed = true; } });
    D.local = () => ({ done: D.get('kids_done', {}), mk: D.get('kids_mistakes', {}) }); all.push(D); return D;
  }
  const doc = P => { const d = S.docs.get(raw(S.code || CODE) + (P ? '.' + P : '')); return d ? JSON.parse(d.text) : null; };
  put(raw(CODE), JSON.stringify({ v: SM.VERSION, log: [] }));
  // 雲端合起來（主文件＋5 份分區）
  const cloud = c => { S.code = c || CODE; const parts = {}; PS.forEach(P => { const d = doc(P); if (d && d.part === P) parts[P] = d; }); const x = SM.joinJH(SM.normalize(doc()), parts); S.code = null; return x; };
  const count = async f => { const n = S.calls.length; await f(); return S.calls.slice(n).map(c => c.method[0] + ':' + (c.part || '主')); };
  return { S, put, device, doc, cloud, count, done: () => all.forEach(d => d.close()) };
}
const sec = async (n, f) => { if (only && !only.includes(n)) return; try { await f(); } catch (e) { ok(false, '第 ' + n + ' 段中途出錯', e.stack); } };
const auth = (acct, sub) => { const t = 'x.' + Buffer.from(JSON.stringify({ sub })).toString('base64') + '.y'; return { configured: () => true, isLoggedIn: () => true, token: () => t, member: () => ({}), api: async (f, a) => ({ sync_code: f === 'getSyncCode' ? acct : a.sync_code }) }; };

(async () => {
  // 1. 分區放不下的錯題（60／150 筆以上）：以前寫過一次就整科從主文件拿掉 → 多的雲端完全沒有
  await sec(1, async () => { for (const P of PS.filter(p => MK[p])) { const N = P === 'jso' ? 200 : 100, H = harness(), A = H.device(); A.add(frag(P, range(0, N))); await A.sync(); await A.sync(); await A.sync();
    const c = H.cloud(), n = range(0, N).filter(i => getIt(c, P, i)).length; ok(n === N, P + '：' + N + ' 題錯題雲端都有', n);
    const B = H.device(); await B.sync(); ok(range(0, N).every(i => getIt(B.local(), P, i)), P + '：新裝置全部拿得到'); H.done(); } });

  // 2. 分區寫不進去（500）：新的那筆要跟著主文件上雲、標成待上傳＋⚠️；好了自己補、⚠️ 消失
  await sec(2, async () => { for (const P of PS) for (const how of [{ status: 500 }, { net: 1 }]) { const H = harness(), A = H.device(); A.add(frag(P, [1])); await A.sync(); await A.sync(); H.S.hook = c => (c.part === P && c.method === 'PUT' ? how : null);
    A.add(frag(P, [2])); A.K.touch(); await A.sync('push'); const nm = P + (how.net ? ' 斷線' : ' 500');
    ok(getIt(H.cloud(), P, 2), nm + '：新的那筆雲端有（主文件帶著）'); ok(A.K.info().pending && A.K.info().err && !/已同步/.test(A.K.statusText()), nm + '：標成待上傳，不說已同步', A.K.statusText());
    H.S.hook = null; A.shift += 6e5; await A.poll(); await A.sync(); ok(!A.K.info().pending && !A.K.info().err && getIt(H.doc(P), P, 2), nm + '：好了自動補進分區、⚠️ 消失'); H.done(); } });

  // 3. 換同步碼：舊碼那份分區讀不到 → 先不換，等下次
  await sec(3, async () => { for (const P of PS) { const H = harness(), Z = H.device(); Z.add(frag(P, [5])); if (OWN[P]) Z.set(OWN[P][0], OWN[P][1]()); await Z.sync(); await Z.sync(); Z.close(); H.put(raw(CODE2), JSON.stringify({ v: SM.VERSION, log: [] }));
    const A = H.device({}, { auth: auth(CODE2, 'kid1') }); H.S.hook = c => (c.part === P && c.code === raw(CODE) ? { status: 500 } : null);
    await A.K.bindAccount(); await tick(); ok(A.K.code() === CODE, P + '：舊碼的分區沒讀到，先不換碼', A.K.code());
    H.S.hook = null; A.shift += 6e5; await A.K.bindAccount(); await A.sync(); ok(A.K.code() === CODE2 && getIt(A.local(), P, 5) && getIt(H.cloud(CODE2), P, 5) && (!OWN[P] || OWN[P][2](A.get(OWN[P][0], {}))), P + '：讀到以後才換，紀錄帶到新碼'); H.done(); } });

  // 4. 做完馬上切走（iOS 凍結：只有切走那一刻送出的請求到得了）
  await sec(4, async () => { for (const P of PS) { const H = harness(), A = H.device(); A.add(frag(P, [1])); if (OWN[P]) A.set(OWN[P][0], P === 'jso' ? { done: { g7ag1p1: 10 }, q: {} } : P === 'jzh' ? { u: { 'hl-g7a-u4': { best: 10, n: 1, at: T0 } }, m: {} } : { u: { g7a3: { qz: 10, at: T0 } } }); await A.sync(); await A.sync();
    A.add(frag(P, [2])); if (OWN[P]) A.set(OWN[P][0], OWN[P][1]()); A.K.touch(); const seq = await H.count(() => A.hide());
    ok(getIt(H.cloud(), P, 2), P + '：切走前做的那筆已經在雲端', seq); if (OWN[P]) { const B = H.device(); await B.sync(); ok(OWN[P][2](B.get(OWN[P][0], {})), P + '：科目自己的進度也在雲端', seq); } ok((A.ka || []).reduce((a, b) => a + b, 0) < 60000, P + '：keepalive 全部加起來不超過上限'); H.done(); } });

  // 15. 上傳到一半（還在等分區回應）就切走：主文件、那一科新的都要在切走那一刻送出
  await sec(15, async () => { for (const P of PS) { const H = harness(), A = H.device(); A.add(frag(P, [1])); await A.sync(); await A.sync();
    A.add(frag(P, [2])); A.add({ done: { mg: { g5b1q: 91 } } }); A.K.touch(); H.S.hook = c => (c.part ? { hang: 1 } : null); A.K.syncNow('push'); await tick(); await A.hide(); H.S.hook = null;
    const c = H.cloud(); ok((c.done.mg || {}).g5b1q === 91 && getIt(c, P, 2), P + '：上傳到一半切走，國小和這一科新的都在雲端'); H.done(); } });

  // 16. 別台（舊版）把某題擠出分區、只剩主文件有；這台剛好讀不到分區：不能照手上的舊分區把主文件那份拿掉
  await sec(16, async () => { for (const P of PS) for (const how of ['full', '切走']) { const H = harness(), A = H.device(); A.add(frag(P, [1, 2])); await A.sync(); await A.sync();
    const m = H.doc(), p = SM.normPart(frag(P, [2]), P), f = frag(P, [1]); H.put(raw(CODE) + '.' + P, JSON.stringify(p)); H.put(raw(CODE), JSON.stringify(Object.assign({}, m, { mk: Object.assign({}, m.mk, f.mk), done: SM.mergeDone(m.done, f.done) })));
    if (how === '切走') { H.S.hook = c => (c.part ? { status: 500 } : null); await A.sync(); }   // 手上的主文件已經是新的
    A.add({ done: { mg: { g5b1q: 91 } } }); A.K.touch(); H.S.hook = c => (c.part ? { status: 500 } : null); if (how === '切走') await A.hide(); else await A.sync(); H.S.hook = null;
    const c = H.cloud(); ok(c.done.mg.g5b1q === 91 && getIt(c, P, 1), P + ' ' + how + '：只剩主文件有的那題還在雲端'); H.done(); } });

  // 17. 首頁開著不動，別台第一次做某一科國中題：3 分鐘內的輪詢要看到；平常的輪詢還是 1 個請求；頁面在背景不問
  await sec(17, async () => { for (const P of PS) for (const noG of [false, true]) { const H = harness(), A = H.device(), B = H.device(null, { noG }), pg = P + (noG ? '（沒載年級登記檔的頁）' : ''); await A.sync(); await B.sync(); A.add(frag(P, [1])); await A.sync('push');
    const reqs = []; let seen = 0; for (let k = 1; k <= 9 && !seen; k++) { B.shift += 20000; reqs.push((await H.count(() => B.poll())).length); if (getIt(B.local(), P, 1)) seen = k; }
    ok(seen > 0, pg + '：頁面不動，3 分鐘內看到別台第一次做的', reqs); ok(reqs.slice(0, -1).every((n, i) => n <= (i ? 1 : 3)), pg + '：中間的輪詢沒有多問', reqs); H.done(); }
    const H = harness(), C = H.device(); await C.sync(); const reqs = []; for (let k = 0; k < 18; k++) { C.shift += 20000; reqs.push((await H.count(() => C.poll())).length); }
    ok(reqs.filter(n => n === 1).length === 16 && reqs.reduce((a, b) => a + b, 0) === 28, '國小：6 分鐘 18 次輪詢共 28 個請求（線上版 90 個）', reqs);
    C.vis('hidden'); C.shift += 6e5; const n = await H.count(() => C.poll()); ok(n.every(x => x === 'G:主'), '頁面在背景：不問分區', n); H.done(); });

  // 5. 新舊版兩台都開著、不動：不能一直互相改寫
  await sec(5, async () => { for (const P of PS) for (const over of [0, 1]) { if (over && !MK[P]) continue; const H = harness(), N = over ? (P === 'jso' ? 180 : 90) : 5, O = H.device({}, { old: true }), A = H.device(); (over ? A : O).add(frag(P, range(0, N))); await O.sync(); await A.sync(); await A.sync(); await O.sync(); await O.sync(); await A.sync(); await O.poll(); await A.poll(); await O.poll(); await A.poll();
    const w = (await H.count(async () => { for (let i = 0; i < 6; i++) { O.shift += 2e4; A.shift += 2e4; await O.poll(); await A.poll(); } })).filter(x => x[0] === 'P'); ok(!w.length, P + (over ? '（超過分區上限）' : '') + '：兩台開著不動，一次都不寫', w);
    ok(range(0, N).every(i => getIt(A.local(), P, i) && (P === 'jma' || getIt(O.local(), P, i))), P + '：兩台本機都沒少' + (P === 'jma' ? '（還沒開 jma 的舊版讀不到 jma，只看新版那台）' : '')); H.done(); } });

  await sec(5, async () => { for (const P of PS) for (const old of [true, false]) { const H = harness(), O = H.device({}, { old }), A = H.device(); O.hook = p => (p === P ? 500 : 0); O.add(frag(P, [1, 2])); await O.sync(); await A.sync(); await A.sync(); A.add(frag(P, [3])); A.K.touch(); await A.sync('push'); await O.sync(); await A.sync();
    const w = (await H.count(async () => { for (let i = 0; i < 6; i++) { O.shift += 2e4; A.shift += 2e4; await O.poll(); await A.poll(); } })).filter(x => x[0] === 'P'); ok(!w.length, P + '：' + (old ? '舊' : '新') + '版那台一直連不到分區，兩台不會來回改寫主文件', w); ok([1, 2, 3].every(i => getIt(H.cloud(), P, i)), P + '：雲端都有'); H.done(); } });

  // 6. 分區回了不認得的內容：不能把主文件的拿掉，也不能停 1 小時
  await sec(6, async () => { for (const P of PS) { const H = harness(), A = H.device(); A.add(frag(P, [1])); await A.sync(); await A.sync(); H.S.hook = c => (c.part === P && c.method === 'GET' ? { status: 200, text: JSON.stringify({ v: 14, log: [] }), etag: '"x"' } : c.part === P ? { status: 500 } : null);
    A.add(frag(P, [2])); A.K.touch(); await A.sync(); ok(getIt(H.cloud(), P, 2) && getIt(SM.normalize(H.doc()), P, 2), P + '：看不懂分區的時候，新的那筆留在主文件'); ok(A.K.info().err, P + '：有 ⚠️');
    H.S.hook = null; A.shift += 3e5; await A.poll(); A.shift += 3e5; await A.poll(); ok(getIt(H.doc(P), P, 2) && !A.K.info().err, P + '：5～10 分鐘內就補好，不用等 1 小時'); H.done(); } });

  // 7. 一份分區卡住不回：其他科和主文件照樣同步，之後會自己好
  await sec(7, async () => { for (const P of PS) { const H = harness(), A = H.device(); PS.forEach(p => A.add(frag(p, [1]))); await A.sync(); await A.sync(); H.S.hook = c => (c.part === P ? { hang: 1 } : null);
    PS.forEach(p => A.add(frag(p, [2]))); A.add({ done: { mg: { g7a1q: 66 } } }); A.K.touch(); const t = Date.now(), r = await Promise.race([A.sync('push').then(() => 1), sleep(1500).then(() => 0)]), c = H.cloud(); ok(r && c.done.mg.g7a1q === 66 && PS.every(p => getIt(c, p, 2)), P + ' 卡住：其他科、國一數學、卡住那科的新紀錄都上雲', { r, ms: Date.now() - t, no: PS.filter(p => !getIt(c, p, 2)) });
    H.S.hook = null; A.shift += 6e5; await Promise.race([A.poll().then(() => A.sync()), sleep(1500)]); ok(getIt(H.doc(P), P, 2) && !A.K.info().err, P + ' 卡住：恢復後補進分區'); H.done(); } });

  // 8. 畢業很多題（超過分區的 150 個記號）以後，拿著舊錯題的裝置回來：不能復活
  await sec(8, async () => { for (const P of PS.filter(p => MK[p])) { const H = harness(), A = H.device(), B = H.device(); A.add(frag(P, range(0, 5))); await A.sync(); await A.sync(); await B.sync(); await B.sync(); B.close();
    A.add(frag(P, range(0, 5), t => dead(t + 1000, 3))); await A.sync(); for (let k = 1; k <= 4; k++) { A.add(frag(P, range(k * 50, k * 50 + 50), t => dead(t + 1e6, 3))); await A.sync(); }
    const B2 = H.device(B.store); await B2.sync(); await A.sync(); await B2.sync(); ok(range(0, 5).every(i => getIt(B2.local(), P, i).d && getIt(A.local(), P, i).d), P + '：久沒開的裝置拿到畢業記號'); const c = H.cloud(); ok(range(0, 5).every(i => !getIt(c, P, i) || getIt(c, P, i).d), P + '：雲端沒有「沒畢業」的舊版');
    const N = H.device(); await N.sync(); ok(range(0, 5).every(i => !getIt(N.local(), P, i) || getIt(N.local(), P, i).d), P + '：新裝置看不到復活的題'); H.done(); } });

  // 9. 請求數：沒有國中紀錄的孩子，輪詢、上傳只問主文件；有紀錄的不比線上版多
  await sec(9, async () => { const run = async (old, P) => { const H = harness(), A = H.device({ kids_done: { mg: { g5b1q: 80 } } }, { old }); if (P) PS.filter(p => P === 1 || p === P).forEach(p => A.add(frag(p, [1]))); const o = {}; await A.sync(); await A.sync(); o.open = (await H.count(() => A.sync())).length; o.poll = (await H.count(() => A.poll())).length; A.add({ done: { mg: { g5b1q: 90 } } }); A.K.touch(); o.push = (await H.count(() => A.sync('push'))).length; H.done(); return o; };
    const rows = {}; for (const [nm, P] of [['國小', 0], ['只有國文', 'jzh'], ['五科都有', 1]]) { rows[nm] = [await run(true, P), await run(false, P)]; const [o, n] = rows[nm]; ok(n.poll <= o.poll + (P === 1 ? 1 : 0) && n.push <= o.push && n.open <= o.open + 1, nm + '：請求數不比線上版多（jma 那 1 個除外）', rows[nm]); }
    ok(rows['國小'][1].poll === 1 && rows['國小'][1].push === 1, '國小：輪詢、上傳各 1 個請求', rows['國小'][1]); console.log('請求數 [前一版, 這版]', JSON.stringify(rows)); });

  // 10. 主文件每科 300 題：分區放不下的國中錯題不能擠掉五、六年級的
  await sec(10, async () => { for (const [P, id] of [['jzh', i => 'zh1-' + i + ':q'], ['jso', i => 'u1|q|' + i], ['jsc', i => 'n3|q|' + i], ['jma', i => 'mg:g5b1-' + i]]) { const H = harness(), A = H.device(), s = MK[P][0]; A.add({ mk: { [s]: Object.fromEntries(range(0, 300).map(i => [id(i), live(T0 - 1e6 + i)])) } }); A.add(frag(P, range(0, 250))); await A.sync(); await A.sync(); await A.sync();
    const m = H.doc().mk[s]; ok(range(0, 300).every(i => m[id(i)]), P + '：300 題五六年級的都還在主文件', range(0, 300).filter(i => m[id(i)]).length); H.done(); } });

  // 11. 一次全部畢業：分區總筆數不超過 沒畢業上限＋記號上限（大小不變大）
  await sec(11, async () => { for (const P of PS.filter(p => MK[p])) { const s = SM.JH_PARTS[P], H = harness(), A = H.device(); A.add(frag(P, range(0, s.mkLive))); A.add(frag(P, range(1000, 1000 + s.mkDel), t => dead(t, 1))); await A.sync(); await A.sync();
    A.add(frag(P, range(0, s.mkLive), t => dead(t + 1e6, 3))); A.add(frag(P, range(2000, 2000 + s.mkLive), t => live(t + 2e6))); await A.sync('push'); const b = H.doc(P).mk[MK[P][0]], n = Object.keys(b).length; ok(n <= s.mkLive + s.mkDel, P + '：分區最多 ' + (s.mkLive + s.mkDel) + ' 筆', n);
    ok(range(0, s.mkLive).every(i => { const x = getIt(H.cloud(), P, i); return !x || x.d; }), P + '：剛畢業的在雲端都不是「沒畢業」'); await A.sync(); await A.sync(); const c = H.cloud(); ok(range(2000, 2000 + s.mkLive).every(i => getIt(c, P, i)), P + '：新的錯題也都在雲端'); H.done(); } });

  // 12. 換了同步碼以後，舊碼卡住的分區才回來：不能寫進這台
  await sec(12, async () => { const H = harness(), Z = H.device(); Z.add(frag('jso', [7])); await Z.sync(); await Z.sync(); Z.close(); H.put(raw(CODE2), JSON.stringify({ v: SM.VERSION, log: [] })); let go; const w = new Promise(r => { go = r; });
    const A = H.device(); H.S.hook = c => (c.part === 'jso' && c.code === raw(CODE) ? { wait: w } : null); await Promise.race([A.sync(), sleep(800)]); A.K.unpair(); go(); await sleep(30); ok(!getIt(A.local(), 'jso', 7), '取消配對以後，慢回來的舊碼分區不寫進本機'); H.done(); });

  // 13. 新舊版、斷線、切走隨機混用：最後每一筆都在，兩台一樣，之後不再寫
  await sec(13, async () => { for (let g = 0; g < 12; g++) { let sd = 977 + g * 131; const rnd = n => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return (sd >> 8) % n; }; const H = harness(), D = [H.device(), H.device(), H.device({}, { old: g % 3 > 0 })], want = [], log = []; let id = 1;
      for (let i = 0; i < 40; i++) { const k = rnd(3), d = D[k], P = PS[rnd(5)], x = rnd(10), bad = rnd(4) ? null : PS[rnd(5)], how = [{ status: 500 }, { net: 1 }, { status: 503 }][rnd(3)]; D.forEach(z => { z.shift += 5000; }); H.S.hook = bad ? c => (c.part === bad ? how : null) : null; if (x < 6) { const n = id++; d.add(frag(P, [n])); want.push([P, n]); d.K.touch(); } log.push([k, P, x, bad]); await d.sync(['push', 'full', 'poll'][rnd(3)]); }
      H.S.hook = null; for (let r = 0; r < 4; r++) for (const d of D) { d.shift += 6e5; await d.sync(); } const c = H.cloud(), miss = want.filter(([P, n]) => !getIt(c, P, n) || D.some((d, k) => !(P === 'jma' && k === 2 && g % 3) && !getIt(d.local(), P, n))); ok(!miss.length, '第 ' + g + ' 局：每一筆雲端、三台都有（還沒開 jma 的舊版除外）', miss);
      const w = (await H.count(async () => { for (let r = 0; r < 3; r++) for (const d of D) { d.shift += 2e4; await d.poll(); } })).filter(x => x[0] === 'P'); ok(!w.length, '第 ' + g + ' 局：之後都不寫', w); H.done(); } });

  // 14. 國二英文題（ke）：分區裡沒有的不拿掉；分區有的主文件不再帶
  await sec(14, async () => { const H = harness(), A = H.device(), q = i => 'tb:en-g8a-u1:w' + i + ':choose'; const put = i => { const a = A.get('ke_agg', { cut: 0, agg: {} }); a.agg[q(i)] = { n: 3, k: 2, fc: T0 }; A.set('ke_agg', a); const l = A.get('ke_learned', {}); l['tb:en-g8a-u1:w' + i] = { at: new Date(T0 + i).toISOString() }; A.set('ke_learned', l); };
    put(1); await A.sync(); await A.sync(); let m = SM.normalize(H.doc()); ok(!m.agg[q(1)] && !m.learned['tb:en-g8a-u1:w1'] && H.cloud().agg[q(1)], '國二英文：進了分區，主文件不帶'); H.S.hook = c => (c.part === 'jen' ? { status: 500 } : null); put(2); A.K.touch(); await A.sync(); m = SM.normalize(H.doc()); ok(m.agg[q(2)] && m.learned['tb:en-g8a-u1:w2'] && !m.agg[q(1)], '國二英文：分區寫不進去，新的那題留在主文件（舊的不用）'); H.done(); });

  console.log(`sync-parts: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
