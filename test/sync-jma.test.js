// sync-jma.test.js — 國中分區 jma（國二起數學，2026-12-23 開）：搬移、新舊裝置輪流、斷線、換帳號、訪客、錯題超過分區上限；其他分區最後的內容跟前一版逐位元組一樣（5 份共用的規則看 sync-parts）。
//   舊裝置＝test/fixtures/syncmerge-old-1223.js＋sync-old-1223.js（開 jma 前正式站那版）。sync.js 整支放進 vm、假後端照 kids-sync api/sync.js 的規則，不連外網。
//   第 10～14 段＝12-23 審查抓到的 5 個問題、15～16 段＝複審的 2 個，每一段在修之前的版本都會失敗。
// 用法：node test/sync-jma.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), OLD_F = path.join(__dirname, 'fixtures', 'syncmerge-old-1223.js'), OLD = require(OLD_F);
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL sync-jma:', m); } };
const C = SM.canon, same = (a, b) => C(a) === C(b), J = x => JSON.parse(JSON.stringify(x)), sleep = ms => new Promise(r => setTimeout(r, ms));
const T0 = 1.79e12, G89 = /^g[89][ab]/, MK89 = /^mg:g[89][ab]/;
const live = (t, w, c) => ({ c: c || 0, w: w || 1, t, u: t, p: { type: 'grade', qid: 'x', b: '八上', q: '題目' } }), dead = (t, w) => ({ d: 1, w: w || 1, t, u: t });
const pickK = (o, re) => Object.keys(o || {}).filter(k => re.test(k)).sort().reduce((m, k) => { m[k] = o[k]; return m; }, {});
// 一份文件（或本機）裡國二起數學的三塊
const mathOf = d => { const n = SM.normDone((d || {}).done), m = SM.normMk((d || {}).mk); return { mg: pickK(n.mg, G89), n: pickK(n.n, G89), mk: pickK(m.math, MK89) }; };
const cloudMath = (main, part) => mathOf({ done: SM.mergeDone(SM.normalize(main).done, (part || {}).done), mk: SM.mergeMk(SM.normalize(main).mk, (part || {}).mk) });
const cnt = m => Object.keys(m.mg).length + Object.keys(m.n).length + Object.keys(m.mk).length;

const SRC = f => fs.readFileSync(f, 'utf8'), COMMON = ['completion.js', 'syncauto.js', 'sync.js'].map(f => [f, SRC(path.join(root, f))]), NEW_S = SRC(path.join(root, 'syncmerge.js')), OLD_S = SRC(OLD_F), OLD_SYNC = SRC(path.join(__dirname, 'fixtures', 'sync-old-1223.js'));
const CODE = 'ABCD-EFGH', CODE2 = 'JKMN-PQRS', raw = c => c.replace('-', '');
function harness() {
  const S = { docs: new Map(), ver: 0, calls: [], hook: null, shrink: 0, coins: 0, holes: 0 }, all = [];
  const cloud = code => { const g = P => { const d = S.docs.get(code + P); return d ? JSON.parse(d.text) : {}; }; return cloudMath(g(''), g('.jma')); };
  const put = (key, text) => { const etag = '"v' + (++S.ver) + '"'; S.docs.set(key, { text, etag }); return etag; };
  async function fetch(url, o) {
    o = o || {}; const u = new URL(url), method = o.method || 'GET', code = raw(u.searchParams.get('code') || ''), part = u.searchParams.get('part'), key = code + (part ? '.' + part : ''), d = S.docs.get(key);
    S.calls.push({ method, part, url }); const h = S.hook && await S.hook({ method, part, code }); if (h) { if (h.net) throw new TypeError('Failed to fetch'); return h.resp; }
    const resp = (status, text, etag) => ({ status, ok: status >= 200 && status < 300, headers: { get: k => (/etag/i.test(k) ? etag || null : null) }, json: async () => JSON.parse(text) });
    if (method === 'GET') return !d ? resp(404, '{}') : u.searchParams.get('since') === d.etag ? resp(204, '', d.etag) : resp(200, d.text, d.etag);
    const im = (o.headers || {})['If-Match'], body = JSON.parse(o.body);
    if (part) { if (!S.docs.has(code)) return resp(409, '{}'); if (body.part !== part) return resp(400, '{}'); if (im ? !d || im !== d.etag : d) return resp(412, '{}'); }
    else { if (!d) return resp(404, '{}'); if (typeof body.part === 'string') return resp(400, '{}'); if (im && im !== d.etag) return resp(412, '{}'); }
    if (part === 'jma' && d) { const a = JSON.parse(d.text); if (!same(SM.mergeDone(a.done, body.done), SM.normDone(body.done))) S.shrink++; }   // 分區的完成紀錄只會變多、變大
    const b0 = cloud(code), res = resp(200, '{}', put(key, o.body)), b1 = cloud(code);   // holes：這次寫入以後，雲端兩份合起來少了（或變舊了）東西
    if (!same(cloudMath({ done: { mg: b0.mg, n: b0.n }, mk: { math: b0.mk } }, { done: { mg: b1.mg, n: b1.n }, mk: { math: b1.mk } }), b1)) S.holes++;
    return res;
  }
  const el = () => ({ className: '', style: {}, classList: { contains: () => false, add() { }, remove() { } }, setAttribute() { }, addEventListener() { }, remove() { }, appendChild() { }, insertAdjacentElement() { }, getBoundingClientRect: () => ({}) });
  function device(store, old, extra) {
    let closed = false; const tm = new Set(), L = {}, D = {};
    const ls = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => { if (D.full && String(v).length > (store.get(k) || '').length) throw new Error('QuotaExceededError'); store.set(k, String(v)); }, removeItem: k => store.delete(k), key: i => [...store.keys()][i] || null, get length() { return store.size; } };
    const doc = { visibilityState: 'visible', readyState: 'complete', head: el(), body: el(), documentElement: el(), querySelector: () => null, querySelectorAll: () => [], createElement: el, addEventListener: (t, f) => { L[t] = f; } };
    const coin = () => { S.coins++; return Promise.resolve({}); };
    const ctx = Object.assign({ console, localStorage: ls, document: doc, navigator: { onLine: true }, location: { hostname: 'localhost', origin: 'http://localhost:8', hash: '', replace() { } }, fetch: (u, o) => (D.frozen && !(o && o.keepalive) || D.dead ? new Promise(() => { }) : D.frozen ? (D.dead = true, fetch(u, o)) : fetch(u, o)), TextEncoder, atob: s => Buffer.from(s, 'base64').toString('binary'),
      // 開頁 200ms 的自動完整同步也擋掉：它落在哪一步看電腦快慢，會讓別台在「做錯、還沒畢業」時偷偷同步一次（第 15 段偶發失敗）；要測的情境在第 17 段用固定順序跑
      setTimeout: (f, ms) => { if (closed || ms >= 200) return 0; const id = setTimeout(() => { tm.delete(id); if (!closed) f(); }, ms); tm.add(id); return id; }, clearTimeout: id => { clearTimeout(id); tm.delete(id); }, setInterval: () => 0, Date, URL, JSON, Math, Promise, matchMedia: () => ({ matches: false }),
      CustomEvent: class { constructor(t, o) { this.type = t; this.detail = o && o.detail; } }, __KIDS_TEST_SYNC_URL: 'http://127.0.0.1:9/api/sync', frames: { length: 0 }, innerWidth: 820,
      KidsCoins: { answer: coin, report: coin, practiceRound: coin, add: coin }, KidsGrades: { TRACKS: ['G5', 'J1', 'J2', 'J3'], ready: s => s === 'math' } }, extra || {});   // 各頁都載年級登記檔（數學 ready）：本機空的裝置靠它知道要去問 jma
    ctx.window = ctx; ctx.top = ctx; ctx.globalThis = ctx; ctx.addEventListener = () => { }; ctx.dispatchEvent = () => { };
    vm.createContext(ctx); [['syncmerge.js', old ? OLD_S : NEW_S]].concat(old ? COMMON.map(([f, s]) => [f, f === 'sync.js' ? OLD_SYNC : s]) : COMMON).forEach(([f, s]) => vm.runInContext(s, ctx, { filename: f }));
    Object.assign(D, { store, K: ctx.KESync, get: (k, d) => { const v = store.get(k); return v == null ? d : JSON.parse(v); }, set: (k, v) => store.set(k, JSON.stringify(v)), sync: async m => { await ctx.KESync.syncNow(m || 'full'); await sleep(0); }, close() { closed = true; tm.forEach(clearTimeout); },
      hide: async () => { D.frozen = true; doc.visibilityState = 'hidden'; L.visibilitychange(); await sleep(20); } });   // 切走就凍結：只有當下送出的那一個 keepalive 請求會到
    D.local = () => mathOf({ done: D.get('kids_done', {}), mk: D.get('kids_mistakes', {}) });
    D.add = x => { if (x.done) D.set('kids_done', SM.mergeDone(D.get('kids_done', {}), x.done)); if (x.mk) D.set('kids_mistakes', SM.mergeMk(D.get('kids_mistakes', {}), { math: x.mk })); };
    all.push(D); return D;
  }
  const seed = (c, doc) => put(raw(c), JSON.stringify(doc || { v: SM.VERSION, log: [] }));
  seed(CODE);
  const doc = (c, P) => { const d = S.docs.get(raw(c) + (P ? '.' + P : '')); return d ? JSON.parse(d.text) : null; };
  return { S, device, seed, main: c => doc(c || CODE), jma: c => doc(c || CODE, 'jma'), close: () => all.forEach(d => d.close()) };
}
const store = (o, code) => new Map((code === null ? [] : [['ke_sync', JSON.stringify({ code: code || CODE })]]).concat(Object.entries(o || {}).map(([k, v]) => [k, JSON.stringify(v)])));
const HIST = () => ({ kids_done: { mg: { g5b1q: 80, g7a1q: 90, g7a1t: 85, g8a1q: 87, g8a1t: 90, g8aR: 82, g9b5q: 100 }, n: { g7a: '012', g8a: '1203', g9b: '000001' } },
  kids_mistakes: { math: { 'mg:g7a1-x0': live(T0 + 1), 'mg:g5b1-x0': live(T0 + 2), 'mg:g8a5-simp0': live(T0 + 3, 2), 'mg:g9a6-ins1': dead(T0 + 4, 3), 'eq:3x=6': live(T0 + 5) } }, kids_anim: { seen: { CF: T0, CP: T0, DI: T0, AA: T0 } } });

(async () => {
  // 1. 合約：只收國二起；錯題 id 帶 mg:（12-23 前的預留合約少了 mg:，錯題會漏搬）
  { const p = SM.JH_PARTS.jma, M = require(path.join(root, 'math', 'grade.js')); require(path.join(root, 'math', 'grade', 'g8a5.js')); require(path.join(root, 'math', 'grade', 'g7a1.js'));
    ok(SM.jhOn().includes('jma') && p.mk.math(M.mkEntry(M.bank('g8a5')[0]).id) && !p.mk.math(M.mkEntry(M.bank('g7a1')[0]).id) && p.done.mg('g9bR') && !p.done.mg('g7aR') && p.done.n('g8a') && !p.done.n('g7b'), '合約：真的錯題 id（mkEntry）g8 收、g7 不收；done.mg、done.n 同');
    const d = SM.normalize({ done: HIST().kids_done, mk: HIST().kids_mistakes }), x = SM.splitJH(d, ['jma']);
    ok(same(SM.normalize(SM.joinJH(x.main, x.parts)), d) && !cnt(mathOf(x.main)) && x.main.done.mg.g7a1q === 90 && x.main.done.n.g7a === '012' && x.main.mk.math['mg:g7a1-x0'] && x.main.mk.math['eq:3x=6'], '切開再合起來一筆不少；國一、五年級、天平留在主文件');
    ok(!('n' in SM.stripJH(SM.normalize({ done: { n: { g8a: '1' } } }), ['jma']).done), '只有國二次數：拿掉以後不留空的 done.n'); }

  // 2. 舊紀錄搬家：主文件裡已經有國二、國三（舊版寫的）；這台本機是空的也一樣
  { const H = harness(), O = H.device(store(HIST()), true); await O.sync(); O.close(); const want = O.local();   // 舊裝置關掉：開著會把紀錄再寫回主文件一次（第 3 段另外測輪流用）
    ok(cnt(want) === 8 && same(mathOf(SM.normalize(H.main())), want) && !H.jma(), '起點：舊版把 8 筆國二、國三紀錄寫在主文件、沒有 jma');
    const N = H.device(store()); await N.sync();
    ok(same(N.local(), want) && !H.jma() && same(mathOf(SM.normalize(H.main())), want), '新裝置第 1 次同步：從主文件收進本機；jma 還沒有，主文件全部留著');
    await N.sync();
    const m = SM.normalize(H.main());
    ok(!cnt(mathOf(m)) && same(mathOf(H.jma()), want) && same(N.local(), want) && m.done.mg.g7a1q === 90 && m.done.n.g7a === '012' && m.mk.math['mg:g7a1-x0'] && m.mk.math['mg:g5b1-x0'], '第 2 次：先寫 jma、主文件才拿掉國二、國三，國一和五年級原封不動；jma、本機一筆不少');
    ok(H.S.calls.filter(c => c.method === 'PUT').map(c => c.part || '主').slice(-2).join() === 'jma,主' && !H.S.holes, '順序：jma 先、主文件後；每次寫完雲端都沒有少東西');
    const an = SM.pgApply(m.pg, {}).anim; ok(an && ['CF', 'CP', 'DI', 'AA'].every(k => an.seen[k]) && ['CF', 'CP', 'DI'].every(k => N.get('kids_anim').seen[k]), '動畫看過的紀錄（含國二、國三）留在主文件、新裝置也有');
    const puts = H.S.calls.filter(c => c.method === 'PUT').length; await N.sync(); await N.sync('poll'); ok(H.S.calls.filter(c => c.method === 'PUT').length === puts, '沒有新東西：不再寫主文件、也不寫 jma');
    const F = H.device(store()); await F.sync(); ok(same(F.local(), want), '全新的一台：從 jma 拿回全部'.concat(same(F.local(), want) ? '' : C(F.local())));
    ok(!H.S.coins && H.S.calls.every(c => /\/api\/sync\?/.test(c.url)), '搬家、拉回都不碰學習幣（沒有呼叫 KidsCoins，也沒有打別的網址）'); H.close(); }

  // 3. 已刪的（畢業）不復活：新裝置畢業了、舊裝置還拿著沒畢業的那份一直寫回主文件
  { const H = harness(), O = H.device(store(HIST()), true), N = H.device(store()); await O.sync(); await N.sync(); await N.sync();
    N.add({ mk: { 'mg:g8a5-simp0': dead(T0 + 100, 2) } }); await N.sync(); for (let i = 0; i < 3; i++) { O.add({ done: { mg: { g7a2q: 60 + i } } }); await O.sync(); await N.sync(); }
    ok(N.local().mk['mg:g8a5-simp0'].d === 1 && H.jma().mk.math['mg:g8a5-simp0'].d === 1 && O.local().mg.g8a1q === 87, '新裝置：畢業的題不會被舊裝置救回來；舊裝置自己的紀錄也沒少');
    const O2 = H.device(O.store); await O2.sync(); await O2.sync(); ok(O2.local().mk['mg:g8a5-simp0'].d === 1 && same(O2.local(), N.local()), '舊裝置更新以後：拿到畢業記號，兩台一樣'); H.close(); }

  // 4. jma 讀取失敗、斷線、壞內容、誤回 404：不寫空的回去；本機、主文件都還在；恢復後補齊
  { const H = harness(), N = H.device(store(HIST())); await N.sync(); await N.sync(); const want = N.local(), before = JSON.stringify(H.jma());
    const bad = { 'HTTP 500': () => ({ resp: { status: 500, ok: false, headers: { get: () => null }, json: async () => ({}) } }), '斷線': () => ({ net: 1 }), '逾時（很久才失敗）': async () => { await sleep(150); return { net: 1 }; },
      '內容壞掉': () => ({ resp: { status: 200, ok: true, headers: { get: () => '"z"' }, json: async () => { throw new SyntaxError('bad json'); } } }), '誤回 404': () => ({ resp: { status: 404, ok: false, headers: { get: () => null }, json: async () => ({}) } }) };
    for (const [nm, f] of Object.entries(bad)) for (const empty of [0, 1]) {
      const D = empty ? H.device(store()) : H.device(N.store); H.S.hook = r => (r.part === 'jma' && r.method === 'GET' ? f() : null); await D.sync(); await D.sync(); H.S.hook = null;
      ok(JSON.stringify(H.jma()) === before && (empty || same(D.local(), want)) && D.K.info().err && D.K.info().pending, 'jma ' + nm + (empty ? '、本機空的' : '') + '：jma 沒被蓋掉、本機不變、標成還沒同步');
      await D.sync(); await D.sync(); ok(same(D.local(), want) && same(cloudMath(H.main(), H.jma()), want), 'jma ' + nm + (empty ? '、本機空的' : '') + '：恢復後補齊'); ok(!D.K.info().err && !D.K.info().pending, 'jma ' + nm + '：恢復後回到已同步'); D.close(); }
    // 舊裝置剛寫進主文件、新裝置收下以後 jma 寫失敗：主文件不能先拿掉
    const O = H.device(store({ kids_done: { mg: { g8a7q: 77 } } }), true); await O.sync(); H.S.hook = r => (r.part === 'jma' && r.method === 'PUT' ? { net: 1 } : null); await N.sync(); await N.sync(); H.S.hook = null;
    ok(N.local().mg.g8a7q === 77 && !mathOf(H.jma()).mg.g8a7q && mathOf(SM.normalize(H.main())).mg.g8a7q === 77 && !H.S.holes, 'jma 寫入失敗：新收到的那筆在本機，也還在主文件'); await N.sync(); ok(mathOf(H.jma()).mg.g8a7q === 77, '下一次同步就補進 jma（輪詢的重試在 sync-parts 第 2、6 段）');
    ok(!H.S.shrink, 'jma 的完成紀錄從頭到尾沒有變少過'); H.close(); }

  // 5. 離線作答再連線
  { const H = harness(), A = H.device(store(HIST())), B = H.device(store()); await A.sync(); await A.sync(); await B.sync(); await B.sync();
    H.S.hook = () => ({ net: 1 }); A.add({ done: { mg: { g9a1q: 93 }, n: { g9a: '1' } }, mk: { 'mg:g9a1-k0': live(T0 + 50) } }); await A.sync(); ok(A.K.info().pending && A.local().mg.g9a1q === 93, '離線作答：留在本機、標成待上傳');
    H.S.hook = null; B.add({ done: { mg: { g8b1q: 88 } } }); await B.sync(); await A.sync(); await B.sync();
    ok(same(A.local(), B.local()) && A.local().mg.g8b1q === 88 && B.local().mk['mg:g9a1-k0'] && same(cloudMath(H.main(), H.jma()), A.local()) && !cnt(mathOf(SM.normalize(H.main()))), '連線後：兩台都有對方的，全部在 jma、主文件沒有'); H.close(); }

  // 6. 換帳號、登出、訪客：跟前一版同樣的動作，結果（雲端合起來、本機）完全一樣
  { const run = async old => { const H = harness(); H.seed(CODE2); const st = store(HIST()); let D = H.device(st, old); await D.sync(); await D.sync(); D.close();
      st.delete('ke_sync'); const n = H.S.calls.length; D = H.device(st, old); D.add({ done: { mg: { g8a3q: 71 } } }); await D.sync(); const quiet = H.S.calls.length === n; D.close();   // 登出：不同步、照樣能做題
      st.set('ke_sync', JSON.stringify({ code: CODE2 })); D = H.device(st, old); await D.sync(); const first = cloudMath(H.main(CODE2), H.jma(CODE2)); await D.sync(); await D.sync(); D.close();
      const r = { quiet, local: D.local(), c1: cloudMath(H.main(), H.jma()), c2: cloudMath(H.main(CODE2), H.jma(CODE2)), first, coins: H.S.coins }; H.close(); return r; };
    const o = await run(true), n = await run(false);
    ok(same(o, n) && n.quiet && !n.c1.mg.g8a3q && n.c2.mg.g8a3q === 71, '登出＝不連線；換另一個同步碼：兩個碼的雲端內容、本機都跟前一版一樣，前一個碼不會多出後來做的');
    ok(cnt(n.first) === cnt(n.c2), '新的碼第 1 次同步：雲端兩份合起來就有全部（舊碼「寫過 jma」的記號不算）');
    const H = harness(), G = H.device(store(HIST(), null)); await G.sync(); G.add({ done: { mg: { g8a2q: 50 } } }); await G.sync('push'); ok(!H.S.calls.length && G.local().mg.g8a2q === 50, '訪客（沒有同步碼）：完全不連線，紀錄在本機'); H.close(); }

  // 7. 錯題超過分區上限（60 沒畢業＋150 畢業）：放不下的留主文件，新裝置一題不少
  { const mk = {}; for (let i = 0; i < 100; i++) mk['mg:g8a1-a' + i] = live(T0 + i); for (let i = 0; i < 200; i++) mk['mg:g9a1-d' + i] = dead(T0 + 1000 + i);
    const H = harness(), A = H.device(store({ kids_mistakes: { math: mk } })); await A.sync(); await A.sync(); const pj = Object.values(H.jma().mk.math), inMain = mathOf(SM.normalize(H.main())).mk;
    ok(pj.filter(e => !e.d).length === 60 && pj.filter(e => e.d).length === 150 && Object.keys(inMain).length === 90 && inMain['mg:g8a1-a0'] && !inMain['mg:g8a1-a99'], '分區裝最新的 60＋150，剩下 90 筆留在主文件');
    const B = H.device(store()); for (let i = 0; i < 3; i++) { await B.sync(); await A.sync(); }
    ok(Object.keys(B.local().mk).length === 300 && same(B.local(), A.local()) && same(cloudMath(H.main(), H.jma()), A.local()), '新裝置拿到 300 筆，雲端兩份合起來也是 300 筆');
    const puts = H.S.calls.filter(c => c.method === 'PUT').length; await A.sync(); await B.sync(); await A.sync(); ok(H.S.calls.filter(c => c.method === 'PUT').length === puts, '穩定以後不會一直重寫'); H.close(); }

  // 8. 亂數：2 台新、1 台舊輪流作答和同步，途中隨機失敗；最後舊的更新 → 三台、雲端都等於「全部作答合起來」
  { let seed = 23, bad = [], shrink = 0, holes = 0, coins = 0; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % n; };
    for (let g = 0; g < 60; g++) {
      const H = harness(), D = [H.device(store()), H.device(store()), H.device(store(HIST()), true)]; let truth = { done: SM.normDone(HIST().kids_done), mk: SM.normMk(HIST().kids_mistakes) }, t = T0 + 1e6;
      H.S.hook = r => { const x = rnd(12); return x === 0 ? { net: 1 } : x === 1 ? { resp: { status: 500, ok: false, headers: { get: () => null }, json: async () => ({}) } } : null; };
      for (let i = 0; i < 25; i++) { const d = D[rnd(3)], u = 'g' + (7 + rnd(3)) + 'ab'[rnd(2)] + (1 + rnd(5)), id = 'mg:' + u + '-k' + rnd(3);
        if (rnd(2)) { const cur = (d.get('kids_mistakes', {}).math || {})[id], w = ((cur || {}).w || 0) + 1; t += 1000; const x = { done: { mg: { [u + 'qt'[rnd(2)]]: rnd(101) }, n: { [u.slice(0, 3)]: '0'.repeat(rnd(4)) + (1 + rnd(8)) } }, mk: { [id]: cur && !cur.d && rnd(2) ? dead(t, w) : live(t, w) } };
          d.add(x); truth = { done: SM.mergeDone(truth.done, x.done), mk: SM.mergeMk(truth.mk, { math: x.mk }) }; }
        await d.K.syncNow(['full', 'push', 'poll'][rnd(3)]); }
      H.S.hook = null; D[2].close(); D[2] = H.device(D[2].store); for (let r = 0; r < 3; r++) for (const d of D) await d.K.syncNow('full');
      const noP = m => { const o = J(m); Object.values(o.mk).forEach(e => { delete e.b; }); return o; }, W = noP(mathOf(truth));
      const got = D.map(d => noP(d.local())).concat(noP(cloudMath(H.main(), H.jma()))); if (!got.every(x => same(x, W)) || cnt(mathOf(SM.normalize(H.main())))) bad.push(g);
      const f7 = x => pickK(SM.normDone(x).mg, /^g7/); if (!D.every(d => same(f7(d.get('kids_done')), f7(truth.done))) || !same(f7(SM.normalize(H.main()).done), f7(truth.done))) bad.push('g7-' + g);
      shrink += H.S.shrink; holes += H.S.holes; coins += H.S.coins; H.close(); }
    ok(!bad.length, '亂數 60 局（每局 25 步、約 1/6 的連線失敗）：最後一筆不少、沒有多、畢業的沒復活；國一照舊在主文件：' + bad);
    ok(!shrink && !holes && !coins, '亂數：jma 沒有變少過、雲端兩份合起來沒有少過、沒有碰學習幣 ' + shrink + '／' + holes + '／' + coins); }

  // 9. 其他分區：同一份資料用前一版、這一版各跑一遍，主文件和 jzh／jen／jso／jsc 逐位元組一樣，請求不比較多（jma 不算；順序改成分區先、主文件後）
  { let seed = 5, bad = []; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % n; };
    for (let g = 0; g < 40; g++) {
      const mk = { chinese: {}, social: {}, science: {}, math: {} }, tb = {}, agg = {}, e = i => (rnd(3) ? live(T0 + i, 1 + rnd(4)) : dead(T0 + i)), N = () => rnd(90);
      for (let i = N(); i > 0; i--) mk.chinese[(rnd(3) ? 'jc:hl-g7a-u' : 'zh1-0') + rnd(9) + ':c' + i] = e(i); for (let i = N(); i > 0; i--) mk.social[(rnd(3) ? 's7:g7ag1-p' : 'u1|q|') + i] = e(i); for (let i = N(); i > 0; i--) mk.science[(rnd(3) ? 'g7a3|w|n' : 'n3|q|') + i] = e(i); for (let i = 5; i > 0; i--) mk.math['mg:g7a1-k' + i] = e(i);
      for (let i = rnd(9); i > 0; i--) tb[['en-g7a-u', 'en-g8a-u', 'hanlin-5-u'][rnd(3)] + i] = { best: rnd(101), last: rnd(101), at: T0 + i }; for (let i = rnd(30); i > 0; i--) agg['tb:en-g' + (7 + rnd(2)) + 'a-u1:ro:s' + i] = { n: 1 + rnd(4), k: rnd(3), fc: T0 + i };
      const base = { kids_mistakes: mk, kids_done: { tb, mg: { g7a1q: 80, g5b1q: 70 }, n: { g7a: '12', en7a: '31' } }, ke_agg: { cut: 0, agg }, kids_jh_zh: { u: { 'hl-g7a-u4': { ok: { c1: 2 }, best: rnd(101), n: 2, at: T0 } }, m: {} }, kids_jh_so: { done: { g7ag1p1: rnd(101) }, q: {} }, kids_jh_sc: { u: { g7a3: { ok: { 0: 2 }, cz: rnd(101), n: 1, at: T0 } } }, ke_sync_ctr: { dev: 'dfix', ctr: {} } };
      class FD extends Date { constructor(...a) { if (a.length) super(...a); else super(T0 + 1e9); } static now() { return T0 + 1e9; } }   // 時鐘固定（文件裡有同步當下的時間）、關掉頁面自己的計時器（自動同步會搶跑，連線順序就不固定）
      const run = async old => { const H = harness(), A = H.device(store(base), old, { Date: FD, setTimeout: () => 0, KidsGrades: { TRACKS: ['G5'], ready: () => false } }); await A.sync(); await A.sync(); const B = H.device(store({ ke_sync_ctr: { dev: 'dfix2', ctr: {} } }), old, { Date: FD, setTimeout: () => 0, KidsGrades: { TRACKS: ['G5', 'J1'], ready: () => true } }); await B.sync(); await B.sync(); A.add({ done: { mg: { g7a2q: 9 } } }); await A.sync();
        const L = d => ['kids_mistakes', 'kids_done', 'ke_agg', 'kids_jh_zh', 'kids_jh_so', 'kids_jh_sc'].map(k => d.store.get(k)), r = { docs: [...H.S.docs].filter(([k]) => !/jma/.test(k)).map(([k, d]) => [k, d.text]).sort(), calls: H.S.calls.filter(c => c.part !== 'jma').map(c => c.method + (c.part || '')), A: L(A), B: L(B), jma: !!H.jma() }; H.close(); return r; };
      const o = await run(true), n = await run(false); const nc = [o, n].map(r => r.calls.length); if (JSON.stringify([o.docs, o.A, o.B, o.jma]) !== JSON.stringify([n.docs, n.A, n.B, n.jma]) || n.docs.length !== 5 || nc[1] > nc[0]) bad.push([g, nc, ['A', 'B', 'jma'].filter(k => JSON.stringify(o[k]) !== JSON.stringify(n[k])), n.docs.filter((d, i) => JSON.stringify(d) !== JSON.stringify(o.docs[i])).map(d => d[0])].join('/')); }
    ok(!bad.length, '40 份亂數資料：主文件、jzh、jen、jso、jsc、兩台本機跟前一版逐位元組相同；沒有國二起數學就不會建 jma：' + bad);
    ok(['jzh', 'jen', 'jso', 'jsc'].every(P => ['mkLive', 'mkDel', 'rev', 'key', 'subj'].every(k => SM.JH_PARTS[P][k] === OLD.JH_PARTS[P][k]) && !SM.JH_PARTS[P].spill) && SM.BUDGET === OLD.BUDGET && SM.MAX_BYTES === OLD.MAX_BYTES && SM.JH_PART_MAX === OLD.JH_PART_MAX && SM.MK_UP === OLD.MK_UP, '其他分區的設定、所有上限都沒動'); }

  // 10. 主文件不能先拿掉：錯題滿了再加、主文件寫完就中斷、本機空間滿
  { const H = harness(), mk = {}; for (let i = 0; i < 100; i++) mk['mg:g8a1-a' + i] = live(T0 + i); for (let i = 0; i < 160; i++) mk['mg:g9a1-d' + i] = dead(T0 + 500 + i);
    const A = H.device(store({ kids_mistakes: { math: mk } })), B = H.device(store()); for (let i = 0; i < 2; i++) { await A.sync(); await B.sync(); }
    const nk = { 'mg:g8a1-a50': dead(T0 + 6000, 1), 'mg:g8a1-a99': dead(T0 + 6001, 1), 'mg:g8a1-a98': live(T0 + 6002, 5) }; for (let i = 0; i < 30; i++) nk['mg:g8b1-b' + i] = live(T0 + 5000 + i); B.add({ mk: nk }); await B.sync('push'); await A.sync('poll');
    ok(same(cloudMath(H.main(), H.jma()), B.local()), '錯題超過 60＋150 再加 30 題、畢業 2 題，推完、另一台輪詢一次、兩台都關：雲端兩份合起來一題不少'); A.close(); B.close();
    const F = H.device(store()); await F.sync(); ok(same(F.local(), B.local()), '這時全新的一台拿得到全部');
    const j = Object.values(H.jma().mk.math); ok(j.filter(e => !e.d).length <= 60 && j.filter(e => e.d).length <= 210 && !H.S.holes, 'jma 還是在 60＋210 以內（畢業的就地換成墓碑，不留沒畢業的舊版）；過程中雲端沒有少過 ' + H.S.holes); H.close(); }
  { const H = harness(), N = H.device(store(HIST())); await N.sync(); await N.sync(); const O = H.device(store({ kids_done: { mg: { g8b3q: 66 } }, kids_mistakes: { math: { 'mg:g8b3-k1': live(T0 + 99) } } }), true); await O.sync(); O.close();
    let dead = false; H.S.hook = r => { if (dead) return { net: 1 }; if (r.method === 'PUT' && !r.part) dead = true; return null; }; N.add({ done: { mg: { g7a3q: 1 } } }); await N.sync(); N.close(); H.S.hook = null;
    const c = cloudMath(H.main(), H.jma()); ok(dead && c.mg.g8b3q === 66 && c.mk['mg:g8b3-k1'] && !H.S.holes, '舊裝置寫在主文件的紀錄：新裝置一寫完主文件就斷掉，雲端還在'); H.close(); }
  { const H = harness(), N = H.device(store(HIST())); await N.sync(); await N.sync(); const O = H.device(store({ kids_done: { mg: { g8b9q: 77 } }, kids_mistakes: { math: { 'mg:g8b9-k1': live(T0 + 999) } } }), true); await O.sync(); O.close();
    N.full = true; await N.sync(); await N.sync(); const c = cloudMath(H.main(), H.jma()); ok(!N.local().mg.g8b9q && c.mg.g8b9q === 77 && c.mk['mg:g8b9-k1'], '本機空間滿、收不下：雲端那份不會被拿掉'); H.close(); }

  // 11. 換同步碼（登入帳號）：舊碼的 jma 沒讀到就先不換，下次重試
  { const H = harness(), jwt = 'h.' + Buffer.from('{"sub":"m1"}').toString('base64') + '.s'; H.seed(CODE2); const X = H.device(store({ kids_done: { mg: { g8a9q: 99 } } }, CODE2)); await X.sync(); await X.sync(); X.close();
    const KidsAuth = { configured: () => true, isLoggedIn: () => true, token: () => jwt, member: () => ({}), api: async () => ({ sync_code: CODE }) };
    const D = H.device(store({}, CODE2), false, { KidsAuth, KidsGrades: undefined }); H.S.hook = r => (r.part === 'jma' && r.code === raw(CODE2) ? { resp: { status: 500, ok: false, headers: { get: () => null }, json: async () => ({}) } } : null);
    await D.K.syncNow('full'); ok(D.K.code() === CODE2 && D.K.info().err, '舊碼的 jma 讀取失敗：還不換碼、顯示沒同步'); H.S.hook = null;
    await D.K.syncNow('full'); await D.K.syncNow('full'); ok(D.K.code() === CODE && D.local().mg.g8a9q === 99 && cloudMath(H.main(), H.jma()).mg.g8a9q === 99, '重試成功才換：舊碼的國二紀錄有併進來（這頁沒載年級登記檔也一樣）'); H.close(); }

  // 12. jma 失敗：標成待上傳、不顯示已同步；讀到不認得的內容也不從主文件拿掉、不停 1 小時
  { const H = harness(), N = H.device(store(HIST())); await N.sync(); await N.sync(); H.S.hook = r => (r.part === 'jma' ? { net: 1 } : null); N.add({ done: { mg: { g8b2q: 60 } } }); await N.sync('push');
    ok(N.K.info().pending && N.K.info().err && !/已同步/.test(N.K.statusText()) && mathOf(SM.normalize(H.main())).mg.g8b2q === 60, 'jma 寫不進去：待上傳＋⚠️，這筆先跟著主文件上雲');
    const junk = { resp: { status: 200, ok: true, headers: { get: () => '"z"' }, json: async () => ({ v: 9, log: [], done: { mg: { g8b4q: 61 } } }) } }; H.S.hook = r => (r.part === 'jma' ? junk : null); N.add({ done: { mg: { g8b4q: 61 } } }); await N.sync(); await N.sync();
    ok(mathOf(SM.normalize(H.main())).mg.g8b4q === 61 && N.K.info().pending, 'jma 回了主文件（不認得）：不能當成 jma 裡有，主文件照留'); H.S.hook = null; await N.sync();
    ok(mathOf(H.jma()).mg.g8b4q === 61 && !N.K.info().err && /已同步/.test(N.K.statusText()), '下一次就恢復，不用等 1 小時'); H.close(); }

  // 13. 關頁：只有當下送出的請求會到，做完的題也要在雲端
  { const H = harness(), N = H.device(store(HIST())); await N.sync(); await N.sync(); await N.sync(); N.add({ done: { mg: { g8a2q: 88 }, n: { g8a: '1213' } }, mk: { 'mg:g8a2-k1': live(T0 + 900) } }); N.K.touch(); await N.hide(); const c = cloudMath(H.main(), H.jma());
    ok(c.mg.g8a2q === 88 && c.n.g8a === '1213' && c.mk['mg:g8a2-k1'], '做完國二題馬上切走：雲端有這題'); N.close(); const R = H.device(N.store); await R.sync(); await R.sync(); ok(mathOf(H.jma()).mg.g8a2q === 88 && !H.S.holes, '重新打開：補進 jma');
    const G = H.device(store({ kids_done: { mg: { g5b1q: 1 } } }, CODE)); await G.sync(); G.add({ done: { mg: { g5b2q: 77 } } }); G.K.touch(); await G.hide(); ok(SM.normalize(H.main()).done.mg.g5b2q === 77, '五年級的題目：關頁照樣送得出去'); H.close(); }

  // 14. 新舊裝置都開著：不會一直互相改寫主文件；沒有國二、國三數學的裝置，輪詢不多讀 jma
  { const H = harness(), O = H.device(store(HIST()), true), N = H.device(store()); for (let i = 0; i < 3; i++) { await O.sync(); await N.sync(); } const p = H.S.calls.filter(c => c.method === 'PUT').length;
    for (let i = 0; i < 10; i++) { await O.sync('poll'); await N.sync('poll'); await N.sync('full'); } ok(H.S.calls.filter(c => c.method === 'PUT').length === p, '新舊兩台開著不動：一次都不寫');
    O.close(); N.add({ done: { mg: { g7a5q: 5 } } }); await N.sync('push'); ok(!cnt(mathOf(SM.normalize(H.main()))) && !H.S.holes, '下次真的有新東西時，順便拿掉'); H.close(); }
  { const H = harness(), G = H.device(store({ kids_done: { mg: { g5b1q: 80 } } })); await G.sync(); const n = H.S.calls.length; for (let i = 0; i < 5; i++) await G.sync('poll'); G.add({ done: { mg: { g5b2q: 70 } } }); await G.sync('push'); ok(!H.S.calls.slice(n).some(c => c.part === 'jma'), '國小的裝置：輪詢、上傳都不讀 jma');
    const M = H.device(store()); M.add({ done: { mg: { g8a1q: 71 } } }); await M.sync('push'); ok(!cnt(mathOf(SM.normalize(H.main()))) && mathOf(H.jma()).mg.g8a1q === 71, '第一次做國二題：直接進 jma，主文件從頭到尾沒有'); await G.sync(); ok(G.local().mg.g8a1q === 71, '國小那台下次完整同步（打開網頁）就讀得到'); H.close(); }

  // 15. 畢業的不復活：150 個墓碑滿了以後再畢業，之後別的數學題畢業再多（主文件的墓碑被擠掉）也不會回到錯題本；墓碑封頂 210
  { const H = harness(), A = H.device(store()), B = H.device(store()), gone = []; let u = T0, most = 0, big = 0; const alive = d => gone.filter(k => (d.local().mk[k] || { d: 1 }).d !== 1).length;
    for (let r = 0; r < 14; r++) { const ks = Array.from({ length: 60 }, (_, i) => 'mg:g' + (r % 2 ? '8a' : '9b') + (1 + r % 9) + '-r' + r + '-' + i), put = f => A.add({ mk: Object.fromEntries(ks.map(k => [k, f(u += 1000)])) }); put(live); await A.sync('push'); put(dead); gone.push(...ks); await A.sync('push'); await A.sync(); if (r % 3 === 0) await B.sync();
      const j = Object.values(H.jma().mk.math); most = Math.max(most, j.filter(e => e.d).length); big = Math.max(big, SM.bytes(H.jma())); if (j.some(e => !e.d)) most = 999; }
    const g7 = {}; for (let i = 0; i < 350; i++) g7['mg:g7a1-z' + i] = dead(u += 1000); A.add({ mk: g7 }); await A.sync('push'); await A.sync(); await B.sync(); const F = H.device(store()); await F.sync(); await F.sync();
    ok(!alive(A) && !alive(B) && !alive(F), '畢業 840 題＋國一 350 題：一題都沒有回到錯題本（三台 ' + [A, B, F].map(alive) + '）'); ok(most > 150 && most <= 210 && big <= 38000, 'jma 裡沒有「沒畢業」的舊版、墓碑最多 ' + most + '（≤ 210）、' + big + ' B'); H.close(); }

  // 16. 帳號還沒有碼、推上去之後發現別台先綁好另一個：舊碼的 jma 剛好那次失敗，也要再讀一次才換
  { const H = harness(), jwt = 'h.' + Buffer.from('{"sub":"m1"}').toString('base64') + '.s'; H.seed(CODE2); const X = H.device(store({ kids_done: { mg: { g8a9q: 99 } } }, CODE2)); await X.sync(); await X.sync(); X.close(); let set = 0, down = true, n = 0;
    const KidsAuth = { configured: () => true, isLoggedIn: () => true, token: () => jwt, member: () => ({}), api: async a => ({ sync_code: a === 'getSyncCode' && !set ? '' : (set = 1, CODE) }) };
    const D = H.device(store({}, CODE2), false, { KidsAuth }); H.S.hook = r => (r.part === 'jma' && r.code === raw(CODE2) && (down || n++ < 1) ? { net: 1 } : null);
    for (let i = 0; i < 3; i++) await D.K.syncNow('full'); ok(D.K.code() === CODE2 && D.K.info().err, '舊碼的 jma 一直讀不到：不換碼、顯示沒同步'); down = false; n = 0;
    for (let i = 0; i < 3; i++) await D.K.syncNow('full'); const c = H.S.calls.length; await sleep(120); ok(D.K.code() === CODE && D.local().mg.g8a9q === 99 && !D.K.info().err && H.S.calls.length === c, '讀到了就換，舊碼的國二紀錄有併進來；換完就停，不會一直重試'); H.close(); }

  // 17. 很久沒開的裝置：手上還是「沒畢業」的舊版、jma 已經擠掉那題的墓碑（主文件還有）。它同步一次就關掉，jma 也不能留下「沒畢業」的版本，之後主文件的墓碑擠光了也不復活
  for (const stale of [1, 2, 3]) { const H = harness(), A = H.device(store()), B = H.device(store()), all = []; let u = T0; const alive = d => all.filter(k => (d.local().mk[k] || { d: 1 }).d !== 1).length, left = () => Object.values(mathOf(H.jma()).mk).filter(e => !e.d).length;
    for (let r = 0; r <= 5; r++) { const ks = Array.from({ length: 60 }, (_, i) => 'mg:g8a' + (1 + r) + '-r' + r + '-' + i), put = f => A.add({ mk: Object.fromEntries(ks.map(k => [k, f(u += 1000)])) }); put(live); await A.sync('push'); if (r === stale) await B.sync(); put(dead); all.push(...ks); await A.sync('push'); await A.sync(); }
    const b0 = alive(B); await B.sync(); const n = left(), b1 = alive(B); B.close(); const E = H.device(store()); await E.sync(); const g7 = {}; for (let i = 0; i < 350; i++) g7['mg:g7a1-z' + i] = dead(u += 1000); E.add({ mk: g7 }); await E.sync('push'); await E.sync(); const F = H.device(store()); await F.sync(); await F.sync();
    ok(b0 === 60 && !b1 && !n && !alive(F) && !left(), '很久沒開的裝置同步一次就關（停在第 ' + stale + ' 輪）：jma 留下「沒畢業」' + n + ' 題、之後新裝置看到 ' + alive(F) + ' 題'); H.close(); }

  //     那次「再對一次」：jma 沒有差別就 0 個額外請求；有差別也只多寫 1 次，之後兩台開著不動都不寫（不會來回）
  { const H = harness(), A = H.device(store(HIST())), B = H.device(store()); await A.sync(); await A.sync(); await B.sync(); await B.sync(); const take = async (d, m) => { const n = H.S.calls.length; await d.sync(m); return H.S.calls.slice(n).map(c => c.method + ':' + (c.part || '主')).join(); };
    A.add({ done: { mg: { g5b9q: 66 } } }); await A.sync('push'); const x = await take(B); ok(B.get('kids_done').mg.g5b9q === 66 && x === 'GET:jma,GET:主', '別台只做了五年級：這台收進來，不多問 jma（' + x + '）');
    A.add({ done: { mg: { g8a7q: 66 } } }); await A.sync('push'); const y = await take(B); ok(B.local().mg.g8a7q === 66 && y === 'GET:jma,GET:主', '別台做了國二：第一次就讀到，不再多問（' + y + '）');
    const p0 = H.S.calls.filter(c => c.method === 'PUT').length; for (let i = 0; i < 5; i++) { await A.sync('poll'); await B.sync('poll'); await A.sync(); await B.sync(); } ok(H.S.calls.filter(c => c.method === 'PUT').length === p0, '之後兩台開著不動：一次都不寫'); H.close(); }

  console.log(`sync-jma: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
