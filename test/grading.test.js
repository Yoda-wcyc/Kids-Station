// test/grading.test.js — 📸 拍照批改（grading/，2026-12-02 前端預覽＋模擬後端）。node test/grading.test.js
// 壓縮後大小、點數（簡單頁 1、看圖頁 2.5、半點記帳、預扣與退差）、§6-3 schema 驗證、看不清楚標黃、錯題資料、頁面規則。
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), G = path.join(root, 'grading');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const C = require(path.join(G, 'core.js')), A = require(path.join(G, 'api.js'));

(async () => {
  // ---- 壓縮後大小 ----
  const fs1 = C.fitSize(4032, 3024), fs2 = C.fitSize(3024, 4032), fs3 = C.fitSize(1600, 1200);
  ok(fs1.w === 2000 && fs1.h === 1500 && fs2.w === 1500 && fs2.h === 2000 && fs3.w === 1600 && fs3.h === 1200, 'fitSize: long edge 2000 (landscape/portrait), no upscaling');
  const enc = bpp => async (w, h, q) => ({ size: Math.round(w * h * bpp * q) });
  const r1 = await C.compress(4032, 3024, enc(0.3));   // 一般照片：0.85 一次就過
  ok(r1.w === 2000 && r1.q === 0.85 && C.b64Len(r1.blob.size) <= C.IMG.maxB64 && r1.blob.size < 1.2 * 1024 * 1024, 'compress typical: 2000px q0.85, ≈0.77 MB: ' + r1.blob.size);
  const r2 = await C.compress(4032, 3024, enc(1.2));   // 很花的照片：要降畫質
  ok(r2.w === 2000 && r2.q < 0.85 && C.b64Len(r2.blob.size) <= C.IMG.maxB64, 'compress busy photo: lower quality until base64 ≤3.5 MB: q' + r2.q + ' ' + r2.blob.size);
  const r3 = await C.compress(4032, 3024, enc(3));     // 還是太大：再縮尺寸
  ok(r3.w < 2000 && Math.min(r3.w, r3.h) >= 600 && C.b64Len(r3.blob.size) <= C.IMG.maxB64 && Math.max(r3.w, r3.h) <= 2576, 'compress huge: shrink size, stays ≥600 short edge: ' + r3.w + '×' + r3.h);
  let e1 = null; try { await C.compress(4032, 3024, enc(40)); } catch (e) { e1 = e.code; }
  ok(e1 === 'photo_bad_image', 'compress impossible → photo_bad_image');
  let e2 = null; try { await C.compress(800, 500, enc(0.3)); } catch (e) { e2 = e.code; }
  ok(e2 === 'photo_bad_image', 'compress: short edge < 600 → photo_bad_image');
  ok(C.imageOk(2000, 1500, 1e6) && !C.imageOk(2600, 1500, 1e6) && !C.imageOk(2000, 500, 1e6) && !C.imageOk(2000, 1500, 3.6 * 1024 * 1024), 'imageOk: long ≤2576, short ≥600, base64 ≤3.5 MB');
  const jpeg = (w, h) => Buffer.from([0xFF, 0xD8, 0xFF, 0xE0, 0, 16, 0x4A, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xFF, 0xC0, 0, 17, 8, h >> 8, h & 255, w >> 8, w & 255, 3].concat(Array(40).fill(0)));
  ok(JSON.stringify(C.jpegSize(jpeg(2000, 1500))) === '{"h":1500,"w":2000}' && C.jpegSize(Buffer.from([0x89, 0x50, 0x4E, 0x47])) === null, 'jpegSize reads SOF; non-JPEG → null');

  // ---- 點數（純函式） ----
  ok(C.pts(5) === '2.5' && C.pts(69) === '34.5' && C.pts(120) === '60' && C.pts(0) === '0', 'pts: half-point integers → 2.5 / 34.5 / 60');
  const p1 = C.planHolds(120, 3); ok(p1.maxHp === 15 && C.pts(p1.maxHp) === '7.5' && C.pts(p1.afterHp) === '52.5' && !p1.blocked, 'plan: 3 pages from 60 → max 7.5, left ≥52.5');
  const p2 = C.planHolds(6, 3); ok(p2.holds.join() === '5' && p2.sendable === 1 && p2.blocked === 2, 'plan: 3 points left → 1 page (the rest < 1 point)');
  const p3 = C.planHolds(3, 1); ok(p3.holds.join() === '3' && !p3.blocked, 'plan: 1.5 points left still sends (D15)');
  ok(C.hold({ month: 1, pack: 0 }) === null && C.hold({ month: 0, pack: 1 }) === null, 'hold: < 1 point → null (photo_no_points)');
  const h1 = C.hold({ month: 3, pack: 10 }); ok(h1.m === 3 && h1.p === 2, 'hold: month first, then pack');
  const s1 = C.settle(h1, 'simple'); ok(s1.settled === 2 && s1.refund.p === 2 && s1.refund.m === 1, 'settle simple: 1 point, refund 1.5 (pack part first)');
  const s2 = C.settle(h1, 'visual'); ok(s2.settled === 5 && s2.refund.m === 0 && s2.refund.p === 0, 'settle visual: 2.5 points, no refund');
  const s3 = C.settle({ m: 3, p: 0 }, 'visual'); ok(s3.settled === 3 && s3.refund.m === 0, 'settle visual with only 1.5 held: site absorbs 1 point (D15)');

  // ---- 模擬後端：照 §4-5 action 走一遍（時間用假的時鐘快轉） ----
  ok(A.REAL === false && A.mode() === 'mock' && await A.init() === 'mock' && A.ACTIONS.join() === 'photoConsent,photoQuota,photoSubmit,photoStatus,photoZoom,photoAck', 'api: mock on, actions = spec §4-5 photo* names');
  const M = A.mock; let T = Date.UTC(2026, 11, 2, 4); M.now = () => T; M.latency = 0; M.reset();
  const code = p => p.then(() => 'ok', e => e.code);
  const img = jpeg(2000, 1500).toString('base64'), pg = id => ({ client_page_id: id, page_b64: img, subject_hint: 'math' });
  let q = await A.quota(); ok(q.consent === false && q.total_left === 60 && q.cost.simple === 1 && q.cost.visual === 2.5, 'quota: no consent yet, 60 points, cost 1 / 2.5');
  ok(await code(A.submit(pg('a1'))) === 'photo_consent_required', 'submit before consent → photo_consent_required');
  ok((await A.consent()).consent_at, 'photoConsent');
  ok(await code(A.submit({ client_page_id: 'x', page_b64: 'iVBORw0KGgo=' })) === 'photo_bad_image' && await code(A.submit({ client_page_id: 'x', page_b64: '/9j/' + 'A'.repeat(3.6 * 1024 * 1024) })) === 'photo_too_large', 'submit: PNG → photo_bad_image, >3.5 MB → photo_too_large');
  ok(await code(A.submit({ client_page_id: 'x', page_b64: jpeg(2000, 500).toString('base64') })) === 'photo_bad_image', 'submit: short edge < 600 (read from JPEG SOF) → photo_bad_image');
  const j1 = await A.submit(pg('a1')); ok(j1.held === 2.5 && j1.total_left === 57.5 && /^[a-z2-9]{16}$/.test(j1.job_id), 'submit: hold 2.5 → 57.5 left, random 16-char job_id');
  const j1b = await A.submit(pg('a1')); ok(j1b.job_id === j1.job_id && j1b.total_left === 57.5, 'submit same client_page_id → same job, no double charge');
  let st = (await A.status([j1.job_id])).jobs[0]; ok(st.status === 'queued' && !st.result, 'status: queued right after submit');
  T += 7000; st = (await A.status([j1.job_id])).jobs[0];
  ok(st.status === 'done' && st.settled === 1 && C.validate(st.result).ok, 'status: done, simple page settled 1 point, result passes schema');
  ok((await A.quota()).total_left === 59, 'after settle: 60 − 1 = 59 (1.5 refunded)');
  await A.ack(j1.job_id); ok((await A.status([j1.job_id])).jobs.length === 0, 'photoAck clears the job');
  const run = async (sc, id) => { M.set({ scenario: sc }); const j = await A.submit(pg(id)); T += 7000; return { j, st: (await A.status([j.job_id])).jobs[0] }; };
  let x = await run('visual', 'v1'); ok(x.st.status === 'done' && x.st.settled === 2.5 && (await A.quota()).total_left === 56.5, 'visual page: 2.5 points → 56.5');
  x = await run('fail', 'f1'); ok(x.st.status === 'failed' && x.st.settled === 0 && x.st.error === 'errored' && (await A.quota()).total_left === 56.5, 'failed: full refund, error reason');
  x = await run('unclear', 'u1'); ok(x.st.status === 'zoom_wait' && x.st.zoom_cells.length === 1 && x.st.zoom_cells[0].qid === '三-3', 'unclear: zoom_wait with only the blurry cell (cut_off not zoomed)');
  await A.zoom(x.j.job_id, [{ qid: '三-3', b64: img }]); T += 5000; st = (await A.status([x.j.job_id])).jobs[0];
  const items = st.result.sections.flatMap(s => s.items);
  ok(st.status === 'done' && st.phase === 'zoom' && items.find(i => i.qid === '三-3').status === 'correct' && items.find(i => i.qid === '三-4').status === 'unclear', 'after zoom: 三-3 resolved, 三-4 (cut_off) stays yellow');
  x = await run('slow', 's1'); ok(x.st.status === 'processing' && T - x.st.created > C.LONG_MS, 'slow: still processing, created > 2 h ago → 比平常久');
  M.set({ monthHp: 1, packHp: 0, scenario: 'normal' }); ok(await code(A.submit(pg('n1'))) === 'photo_no_points', '0.5 point left → photo_no_points');
  M.set({ monthHp: 3, packHp: 0, scenario: 'visual' }); x = await run('visual', 'n2'); ok(x.j.held === 1.5 && x.st.settled === 1.5 && (await A.quota()).total_left === 0, '1.5 left, visual page: holds 1.5, settles 1.5, site absorbs the rest');
  M.set({ monthHp: 2, packHp: 10 }); x = await run('normal', 'n3'); q = await A.quota(); ok(q.monthly_left === 0 && q.pack_left === 5, 'month used first; refund goes back to pack');
  M.set({ month: '1999-01', monthHp: 0 }); ok((await A.quota()).monthly_left === 60, 'new Taipei month → monthly 60 again, no carry-over');
  ok((await A.buyPack(50)).pack_left === q.pack_left + 50 &&await code(A.buyPack(77)) === 'bad_request', 'mock buy pack 50 / unknown pack rejected');
  // ---- resend_wait（§17-3）：照片不在後端 → 同一個 client_page_id 再送一次，不重扣點 ----
  const left0 = (await A.quota()).total_left, zoomSt = st;   // 下面 schema 測試要用 zoom 那份結果
  x = await run('resend', 'r1'); ok(x.st.status === 'resend_wait' && x.st.resend === true && !x.st.result && x.j.held === 2.5 && (await A.quota()).total_left === left0 - 2.5, 'resend scenario: resend_wait + resend:true, 2.5 still held');
  const rs = await A.submit(pg('r1')); ok(rs.job_id === x.j.job_id && rs.status === 'queued' && rs.total_left === left0 - 2.5, 'resend with same client_page_id → same job, queued again, no second hold');
  T += 7000; st = (await A.status([x.j.job_id])).jobs[0];
  ok(st.status === 'done' && st.phase === 'retry' && st.settled === 1 && !st.resend && (await A.quota()).total_left === left0 - 1, 'resend round finishes: phase retry, settled 1, only 1 point charged in total');
  ok((await A.submit(pg('r1'))).job_id === x.j.job_id && (await A.quota()).total_left === left0 - 1, 'submitting the finished page again → same job, still no charge');
  x = await run('resend', 'r2'); T += 3 * 86400000 + 1; st = (await A.status([x.j.job_id])).jobs[0];
  ok(st.status === 'failed' && st.error === 'resend_timeout' && (await A.quota()).total_left === left0 - 1, 'resend_wait 3 days without resend → failed resend_timeout, full refund');
  M.set({ force: 'photo_busy' }); ok(await code(A.submit(pg('e1'))) === 'photo_busy' && await code(A.consent()) === 'photo_busy' && (await A.quota()).ok, 'preview control force: submit/consent return that error code, quota still answers');
  M.set({ force: '' });
  M.reset(); st = zoomSt;

  // ---- 錯誤碼 → 白話（§17-4）----
  const CODES = ['photo_disabled', 'photo_not_configured', 'photo_not_paid', 'photo_closed', 'photo_consent_required', 'photo_no_points', 'photo_too_large', 'photo_bad_image', 'photo_busy'];
  ok(CODES.every(k => C.ERR[k] && C.errText(k) === C.ERR[k] && C.ERR[k] !== C.ERR.server_error && !/photo_|[a-z]{4,}_[a-z]/.test(C.ERR[k])), 'every §17-4 photo_* code has its own plain-language text (no raw code shown)');
  ok(C.STOP.join() === 'photo_disabled,photo_not_configured,photo_not_paid,photo_closed' && C.errText('weird') === C.ERR.server_error && /沒有扣點/.test(C.ERR.photo_busy), 'feature-level codes get the full stop card; unknown → server_error text');

  // ---- 換真後端的開關：REAL=true 也只有 photoQuota 回 enabled:true 才走真後端 ----
  const vm = require('vm'), apiSrc = fs.readFileSync(path.join(G, 'api.js'), 'utf8');
  ok(/const REAL = false;/.test(apiSrc), 'api.js ships with REAL = false (mock by default)');
  const realApi = auth => { const ctx = { PGCore: C, KidsAuth: auth, setTimeout, console }; vm.createContext(ctx); vm.runInContext(apiSrc.replace('const REAL = false;', 'const REAL = true;'), ctx); return ctx.GradingAPI; };
  const seen = [], auth = (o, res) => Object.assign({ configured: () => true, isLoggedIn: () => true, token: () => 't', api: a => (seen.push(a), res) }, o);
  let R = realApi(auth({}, Promise.resolve({ ok: true, enabled: false }))); ok(await R.init() === 'mock' && seen.join() === 'photoQuota', 'REAL on, backend PHOTO_ENABLED off (enabled:false) → mock');
  ok(await code(R.consent()) === 'ok' && seen.length === 1, '…and nothing after that reaches the real backend');
  R = realApi(auth({}, Promise.reject(Object.assign(new Error('network'), { code: 'network' })))); ok(await R.init() === 'mock', 'REAL on, backend unreachable → mock');
  seen.length = 0; R = realApi(auth({ isLoggedIn: () => false }, null)); ok(await R.init() === 'mock' && !seen.length, 'REAL on, not logged in → mock, no call');
  R = realApi(undefined); ok(await R.init() === 'mock', 'REAL on, no kids-auth.js → mock');
  seen.length = 0; R = realApi(auth({}, Promise.resolve({ ok: true, enabled: true }))); ok(await R.init() === 'real' && R.mode() === 'real', 'REAL on + enabled:true → real');
  await R.status(['abc']); ok(seen.join() === 'photoQuota,photoStatus', 'real mode goes through KidsAuth.api');
  // 加購（§17-6）：真的＝整頁 form POST 到 payUrl/api/ecpay-create（token、pack），不經 KidsAuth.api／fetch
  { const made = [], doc = { createElement: t => { const e = { tag: t, kids: [], appendChild(c) { this.kids.push(c); }, submit() { this.sent = true; } }; made.push(e); return e; }, body: { appendChild(e) { this.got = e; } } };
    const a = auth({ payUrl: 'https://pay.example', token: () => 'TK' }, Promise.resolve({ ok: true, enabled: true })), ctx = { PGCore: C, KidsAuth: a, document: doc, setTimeout, console };
    vm.createContext(ctx); vm.runInContext(apiSrc.replace('const REAL = false;', 'const REAL = true;'), ctx); const P = ctx.GradingAPI; seen.length = 0; await P.init();
    let settled = false; P.buyPack('120').then(() => { settled = true; }, () => { settled = true; }); await new Promise(r => setTimeout(r, 20));
    const f = doc.body.got;
    ok(f && f.tag === 'form' && f.method === 'POST' && f.action === 'https://pay.example/api/ecpay-create' && f.target === '_self' && f.sent && !settled &&
      f.kids.map(i => i.type + ':' + i.name + '=' + i.value).join() === 'hidden:token=TK,hidden:pack=120' && seen.join() === 'photoQuota', 'real buyPack: full-page form POST {token, pack} to payUrl/api/ecpay-create, _self, no API call'); }
  { const ctx = { PGCore: C, KidsAuth: auth({ payUrl: '' }, Promise.resolve({ ok: true, enabled: true })), document: {}, setTimeout, console };
    vm.createContext(ctx); vm.runInContext(apiSrc.replace('const REAL = false;', 'const REAL = true;'), ctx); await ctx.GradingAPI.init();
    ok(await code(ctx.GradingAPI.buyPack('50')) === 'not_configured', 'real buyPack without payUrl → not_configured'); }
  ok(!/fetch\(/.test(apiSrc.slice(apiSrc.indexOf('buyPack(pts)'))), 'buyPack never uses fetch');
  M.reset(); ok((await A.quota()).shop_open === true && (M.set({ shop: false }), (await A.quota()).shop_open === false), 'mock quota has shop_open (preview control can close the shop)'); M.reset();

  // ---- §6-3 schema 驗證 ----
  const good = () => JSON.parse(JSON.stringify(st.result));
  ok(C.validate(good()).ok, 'mock result is schema-valid');
  ok(C.validate(null).data === null && C.validate({ page: {} }).data === null, 'broken structure → data null (job fails)');
  let b = good(); b.sections[0].items[0].status = 'maybe'; let v = C.validate(b);
  ok(!v.ok && v.data.sections[0].items[0].status === 'unclear' && v.data.sections[0].items[0].unclear_reason === 'not_ai_gradable', 'bad enum → that item becomes unclear');
  b = good(); b.sections[0].items[1].question = '字'.repeat(90); v = C.validate(b);
  ok(!v.ok && v.data.sections[0].items[1].question.length === 60 && v.data.sections[0].items[1].status === 'wrong', 'too long → truncated to 60, verdict kept');
  b = good(); b.sections[1].items[0].box = { x: 1900, y: 10, w: 300, h: 40 }; v = C.validate(b);
  ok(!v.ok && v.data.sections[1].items[0].status === 'unclear', 'box outside the image → unclear');
  b = good(); b.sections[2].items[3].box = null; v = C.validate(b); ok(!v.ok && v.data.sections[2].items[3].status === 'unclear', 'unclear without box → still unclear, flagged');
  b = good(); b.sections[0].items[0] = Object.assign(b.sections[0].items[0], { status: 'unclear', unclear_reason: 'none' }); v = C.validate(b);
  ok(!v.ok && v.data.sections[0].items[0].unclear_reason === 'not_ai_gradable', 'unclear needs a reason');
  b = good(); b.sections = Array(14).fill(b.sections[0]); b.patterns = Array(7).fill('x'); b.injection_suspected = 'yes'; v = C.validate(b);
  ok(!v.ok && v.data.sections.length === 12 && v.data.patterns.length === 5 && v.data.injection_suspected === false, 'caps: 12 sections, 5 patterns; injection must be boolean');
  b = good(); b.page.page_type = 'hard'; b.evil = '<img onerror=1>'; v = C.validate(b); ok(v.data.page.page_type === 'visual' && !('evil' in v.data), 'unknown page_type → visual; extra keys dropped');

  // ---- 看不清楚／總分／錯題資料 ----
  const d = C.validate(good()).data; let sm = C.summarize(d);
  ok(sm.total.unclear === 1 && sm.total.gradable === 15 && sm.total.correct === 14 && sm.total.total === 16, 'score: unclear not in denominator → 14/15');
  sm = C.summarize(d, { '三/三-4': 'correct' }); ok(sm.total.unclear === 0 && sm.total.correct === 15 && sm.total.gradable === 16, 'parent marks yellow cell correct → 15/16');
  sm = C.summarize(d, { '三/三-4': 'wrong' }); ok(sm.total.correct === 14 && sm.total.gradable === 16, 'parent marks wrong → 14/16');
  const mk = C.mistakesFrom('ab12cd34ef567890', d, null, new Date(2026, 11, 2));
  ok(mk.length === 1 && mk[0].subj === 'math' && mk[0].id === 'ph:ab12cd:一-2' && mk[0].p.type === 'photo' && mk[0].p.s === '484' && mk[0].p.a === '504' && mk[0].p.b === '拍照批改 12/02', 'mistake data: ph:<6>:<qid>, p={type:photo,q,s,a,b}');
  ok(C.mistakesFrom('ab12cd', d, []).length === 0 && C.mistakesFrom('ab12cd', d, ['一/一-2']).length === 1, 'mistake data: only the picked ones');
  const dz = JSON.parse(JSON.stringify(d)); dz.page.subject = 'english'; ok(C.mistakesFrom('ab12cd', dz).length === 0, 'mistake data: math only (v1)');
  ok(mk.every(m => m.p.q.length <= 60 && m.p.s.length <= 40 && m.p.a.length <= 40), 'mistake data: q ≤60, s ≤40, a ≤40');
  // 本機結果：30 份、300 KB
  let L = []; for (let i = 0; i < 31; i++) L = C.keepResults(L, { job_id: 'j' + i, data: d });
  ok(L.length === 30 && L[0].job_id === 'j1', 'results: keep 30, drop oldest');
  L = C.keepResults(L, { job_id: 'j5', data: d }); ok(L.length === 30 && L[29].job_id === 'j5' && L.filter(r => r.job_id === 'j5').length === 1, 'results: same job replaces');
  L = []; for (let i = 0; i < 30; i++) L = C.keepResults(L, { job_id: 'k' + i, data: d, pad: '字'.repeat(4000) });
  ok(C.bytes(JSON.stringify(L)) <= 300 * 1024 && L.length < 30, 'results: ≤300 KB (' + L.length + ' kept)');

  // ---- 頁面與安全 ----
  const html = fs.readFileSync(path.join(G, 'index.html'), 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, ''), app = fs.readFileSync(path.join(G, 'app.js'), 'utf8'), api = fs.readFileSync(path.join(G, 'api.js'), 'utf8');
  ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(html.slice(0, html.indexOf('</head>'))), 'grading/index.html loads ../nocopy.js in <head>');
  ok(html.includes('預覽版（模擬資料）') && /capture="environment"/.test(html) && /accept="image\/\*"/.test(html), 'preview banner; camera input capture');
  ok(html.indexOf('parent-pin.js') < html.indexOf('app.js') && html.indexOf('../kids-auth.js') > 0 && html.indexOf('../kids-auth.js') < html.indexOf('src="api.js"'), 'loads parent-pin.js and kids-auth.js before api.js (real mode still gated by REAL + enabled)');
  ok(html.includes('照片只暫存在這台 iPad 3 天') && /id="v-stop"/.test(html) && /id="dv-err"/.test(html) && /value="resend"/.test(html), 'consent says photos stay on this iPad 3 days; stop card; preview controls for error codes and resend');
  ok(!/api\.anthropic\.com|x-api-key|sk-ant|ANTHROPIC_API_KEY\s*[:=]/i.test(api + app + html), 'no Anthropic endpoint or key in front-end');
  ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(api.slice(0, api.indexOf('function realCall')) + api.slice(api.indexOf('// ====')) + app), 'mock + UI make no network calls');
  ok((app.match(/innerHTML/g) || []).length === 1 && /innerHTML = PIN \? PIN\.cardHtml\(\)/.test(app), 'AI text never via innerHTML (only the site PIN card)');
  ok(!/localStorage\.setItem\([^)]*(b64|blob|file)/i.test(app) && /indexedDB\.open\('kids_pg_photos', 1\)/.test(app) && /TTL = 3 \* 86400000/.test(app), 'photos never in localStorage; originals only in IndexedDB kids_pg_photos, 3-day TTL');
  ['sync.js', 'syncmerge.js'].forEach(f => ok(!/kids_pg/.test(fs.readFileSync(path.join(root, f), 'utf8')), f + ' does not sync kids_pg_*'));
  ['index.html', 'account.html', 'subjects.js', 'map.html', 'kids-daily.js', 'island.js'].forEach(f => ok(!/grading\//.test(fs.readFileSync(path.join(root, f), 'utf8')), 'no entry to grading/ from ' + f));
  // 2026-12-02 新首頁：📸 大按鈕已經寫好、用開關藏著（app.js PHOTO_ON）；上線那天改成 true 再改這一行
  { const ap = fs.readFileSync(path.join(root, 'app.js'), 'utf8'); ok(/const PHOTO_ON = false;/.test(ap) && (ap.match(/grading\//g) || []).length === 2, 'app.js: 📸 entry exists but PHOTO_ON = false (hidden until launch)'); }
  ok(/min-width:44px;min-height:44px/.test(html) && /\.btn\{[^}]*min-height:48px/.test(fs.readFileSync(path.join(root, 'style.css'), 'utf8')), 'touch targets ≥44px');

  console.log(`grading: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
