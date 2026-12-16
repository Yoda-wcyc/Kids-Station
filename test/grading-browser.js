// test/grading-browser.js — 📸 拍照批改（grading/）headless Chrome 實測（CDP；跟 home-browser.js 同一套）。node test/grading-browser.js
//   1. 預設模擬：載了 kids-auth.js 也不會送任何 photo* 到真後端；預覽橫幅、同意頁寫「照片只暫存在這台 iPad 3 天」
//   2. 原圖存 IndexedDB kids_pg_photos；重開頁面後 resend_wait 用原圖自動重送（同一個 client_page_id、不重扣點），完成就刪
//   3. 重開頁面後「放大再看」從 IndexedDB 原圖裁切；過期清理（>3 天）
//   4. 9 個錯誤碼的畫面：功能層級 4 個 → 整張說明卡；沒同意 → 回同意頁；其他 → 白話一行
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.GB_PS || 0, PD = +process.env.GB_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [], outside = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function ready() { for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(300); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
// 進頁：等 init 完、把模擬時鐘接到 window.__off（重開頁面後由測試再接一次，時間才連得上）
let OFF = 0;
async function open(qs = '') {
  await cdp('Page.navigate', { url: ORIGIN + '/grading/index.html' + qs }); await sleep(300); await ready();
  await ev(`await PGApp.started; GradingAPI.mock.latency = 0; GradingAPI.mock.now = () => Date.now() + ${OFF}; return 1`); await sleep(200);
}
const skip = async ms => { OFF += ms; await ev(`GradingAPI.mock.now = () => Date.now() + ${OFF}; return 1`); };
// 一直問到條件成立（背景每 2 秒也會問，poll 自己有鎖）
async function until(cond, what, ms = 15000) {
  for (let t = 0; t < ms; t += 300) { if (await ev(`await PGApp.poll(); return !!(${cond})`)) return; await sleep(300); }
  throw new Error('timeout: ' + what + ' ' + JSON.stringify(await ev(`return { jobs: localStorage.getItem('kids_pg_jobs_mock'), msg: document.getElementById('msg').textContent }`)));
}
const job = () => `Object.values(GradingAPI.mock.get().jobs)`;
async function addSample() { await ev(`document.getElementById('dv-sample').click(); return 1`); for (let i = 0; i < 60 && !(await ev(`return document.querySelectorAll('#thumbs .th').length`)); i++) await sleep(200); }
async function send() {
  await addSample();
  await ev(`[...document.querySelectorAll('#confirm button')].find(b => /送出批改/.test(b.textContent)).click(); return 1`);
  for (let i = 0; i < 60 && (await ev(`return /上傳中/.test(document.getElementById('confirm').textContent)`)); i++) await sleep(200);
}
const left = () => ev(`return (await GradingAPI.quota()).total_left`);
const keys = () => ev(`return PGApp.PH.keys()`);

async function run() {
  await cdp('Page.navigate', { url: ORIGIN + '/grading/index.html' }); await ready();
  await ev(`localStorage.clear(); await new Promise(r => { const q = indexedDB.deleteDatabase('kids_pg_photos'); q.onsuccess = q.onerror = q.onblocked = r; }); return 1`);
  await open();

  // ---- 1. 預設模擬 ----
  const v = await ev(`return { mode: GradingAPI.mode(), REAL: GradingAPI.REAL, auth: !!window.KidsAuth, pv: !document.getElementById('pv').hidden, dev: !document.getElementById('dev').hidden,
    consent: !document.getElementById('v-consent').hidden, txt: document.getElementById('v-consent').textContent, k: PGApp.keys() }`);
  assert(v.mode === 'mock' && v.REAL === false && v.auth && v.pv && v.dev && v.consent && /照片只暫存在這台 iPad 3 天/.test(v.txt) && v.k.K_JOBS === 'kids_pg_jobs_mock',
    '預設模擬：kids-auth.js 有載、REAL=false、預覽橫幅＋預覽控制、同意頁寫照片只暫存這台 iPad 3 天、本機 key 加 _mock ' + JSON.stringify(v).slice(0, 200));
  await ev(`document.getElementById('cs-ck').click(); document.getElementById('cs-go').click(); return 1`); await sleep(600);
  assert(await ev(`return !document.getElementById('v-home').hidden`), '按同意 → 首頁');

  // ---- 2. resend_wait：重開頁面後用 IndexedDB 原圖自動重送、不重扣點 ----
  await ev(`GradingAPI.mock.set({ scenario: 'resend' }); return 1`);
  await send();
  const k1 = await keys(), j1 = await ev(`return ${job()}[0]`);
  assert(k1.length === 1 && k1[0] === j1.client_page_id && await left() === 57.5, '送出後原圖存進 IndexedDB（key＝client_page_id），預扣 2.5 → 57.5 ' + JSON.stringify(k1));
  const rec = await ev(`const r = await PGApp.PH.get(${JSON.stringify(k1[0])}); return { blob: r.file instanceof Blob, size: r.file.size, w: r.w, h: r.h, fresh: Date.now() - r.at < 60000 }`);
  assert(rec.blob && rec.size > 100000 && rec.w === 2000 && rec.h === 1500 && rec.fresh, '存的是相機原圖（Blob）＋縮圖尺寸 2000×1500 ' + JSON.stringify(rec));
  // 讓工作走到 resend_wait，但不讓這一頁自己重送（停掉背景輪詢），直接關掉再開：原圖要撐過重開
  await ev(`Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); return 1`);
  await skip(7000);
  const rw = await ev(`return (await GradingAPI.status([${JSON.stringify(j1.job_id)}])).jobs[0]`);
  assert(rw.status === 'resend_wait' && rw.resend === true && rw.error === undefined, '後端回 resend_wait（resend:true）');
  await open();
  await until(`${job()}[0].phase === 'retry'`, 'auto resend after reload');
  const j2 = await ev(`return ${job()}[0]`);
  assert(j2.job_id === j1.job_id && j2.client_page_id === j1.client_page_id && await left() === 57.5, '重開頁面後自動重送：同一份工作、phase retry、點數沒有再扣（57.5）');
  await skip(7000); await until(`!${job()}.length || ${job()}[0].status === 'done'`, 'retry done');
  await until(`JSON.parse(localStorage.getItem('kids_pg_results_mock') || '[]').length === 1`, 'result stored');
  assert(await left() === 59 && (await keys()).length === 0, '重送那輪完成：總共只扣 1 點（59）、IndexedDB 原圖已刪');

  // ---- 3. 放大再看：重開頁面後從 IndexedDB 原圖裁切 ----
  await ev(`GradingAPI.mock.set({ scenario: 'unclear' }); return 1`);
  await send(); assert((await keys()).length === 1, '看不清楚情境：原圖存進 IndexedDB');
  await open();
  await skip(7000); await until(`${job()}.some(j => j.phase === 'zoom')`, 'zoom sent');
  assert(await ev(`return ${job()}.find(j => j.phase === 'zoom').zoom_got`) === 1, '重開頁面後放大再看：從 IndexedDB 原圖裁出 1 張（不是送空的）');
  await skip(5000); await until(`JSON.parse(localStorage.getItem('kids_pg_results_mock') || '[]').length === 2`, 'zoom done');
  assert((await keys()).length === 0, '放大再看完成 → 原圖已刪');
  // 過期清理：3 天前的刪、剛存的留
  const sw = await ev(`const P = PGApp.PH, b = new Blob(['x']); await P.put('old1', { file: b, at: Date.now() - P.TTL - 1000 }); await P.put('new1', { file: b });
    const before = (await P.keys()).sort(); await P.sweep(); return { before, after: await P.keys() }`);
  assert(sw.before.join() === 'new1,old1' && sw.after.join() === 'new1', '過期清理：超過 3 天的原圖刪掉、新的留著 ' + JSON.stringify(sw));
  await ev(`await PGApp.PH.put('old2', { file: new Blob(['x']), at: Date.now() - 4 * 86400000 }); return 1`);
  await open(); assert((await keys()).join() === 'new1', '進頁就清過期的原圖');
  await ev(`await PGApp.PH.del('new1'); return 1`);

  // ---- 4. 錯誤碼畫面 ----
  const STOP = ['photo_disabled', 'photo_not_configured', 'photo_not_paid', 'photo_closed'], LINE = ['photo_no_points', 'photo_too_large', 'photo_bad_image', 'photo_busy'];
  for (const c of STOP.concat(LINE, ['photo_consent_required'])) {
    await ev(`GradingAPI.mock.set({ force: '', scenario: 'normal' }); return 1`); await open();
    await ev(`GradingAPI.mock.set({ force: ${JSON.stringify(c)} }); return 1`);
    const n0 = await ev(`return ${job()}.length`);
    await send(); await sleep(300);
    const s = await ev(`const vis = id => !document.getElementById(id).hidden; return { stop: vis('v-stop'), code: document.getElementById('v-stop').getAttribute('data-code'), stopTx: document.getElementById('stop-tx').textContent,
      home: vis('v-home'), consent: vis('v-consent'), msg: document.getElementById('msg').textContent, th: [...document.querySelectorAll('#thumbs .th span')].map(x => x.textContent).join('|'), want: PGCore.ERR[${JSON.stringify(c)}], n: ${job()}.length }`);
    assert(s.n === n0, c + '：沒有建立工作');
    if (STOP.includes(c)) assert(s.stop && s.code === c && s.stopTx === s.want && !s.home, c + ' → 整張說明卡：' + s.stopTx);
    else if (c === 'photo_consent_required') assert(s.consent && s.msg === s.want, c + ' → 回家長同意頁：' + s.msg);
    else assert(s.home && s.msg === s.want && s.th.includes(s.want), c + ' → 白話說明（訊息列＋那張縮圖上）：' + s.msg);
    await ev(`document.querySelectorAll('#thumbs .x').forEach(b => b.click()); return 1`);
  }
  await ev(`GradingAPI.mock.set({ force: '' }); return 1`);

  // ---- 5. 加購（§17-6）：金額讀 packs、模擬只入點不送表單；shop_open=false 顯示即將開放；付款回來重問點數 ----
  await open();
  const sh = await ev(`document.getElementById('shop-open').click(); const bs = [...document.querySelectorAll('#shop [data-pack]')]; const before = (await GradingAPI.quota()).pack_left, forms0 = document.forms.length;
    document.querySelector('#shop [data-pack="50"]').click(); await new Promise(r => setTimeout(r, 400));
    return { btns: bs.map(b => b.textContent).join('|'), before, after: (await GradingAPI.quota()).pack_left, forms: document.forms.length - forms0, msg: document.getElementById('msg').textContent, here: location.pathname }`);
  assert(sh.btns === '50 點 NT$99|120 點 NT$249' && sh.after === sh.before + 50 && sh.forms === 0 && /模擬加購 50 點/.test(sh.msg) && sh.here === '/grading/index.html', '模擬加購：價格讀 packs、只模擬入點 +50、沒有送出表單 ' + JSON.stringify(sh));
  await ev(`GradingAPI.mock.set({ shop: false }); return 1`); await open();
  const so = await ev(`return { soon: (document.getElementById('shop-soon') || {}).textContent, btn: !!document.getElementById('shop-open') }`);
  assert(/即將開放/.test(so.soon) && !so.btn, 'shop_open=false → 顯示「即將開放」、沒有加購按鈕');
  await ev(`GradingAPI.mock.set({ shop: true }); const q = await GradingAPI.quota(); localStorage.setItem('kids_pg_buy', JSON.stringify({ before: q.pack_left, pack: '120', at: Date.now() })); return 1`);
  await open('?paid=1');   // 綠界 ClientBackURL＝grading/?paid=1
  assert(/正在確認加購的點數/.test(await ev(`return document.getElementById('msg').textContent`)), '付款回來、點數還沒入：說明可能晚幾秒、自動再確認');
  assert(await ev(`return location.search`) === '', '?paid=1 回來後網址拿掉 paid（重新整理不再觸發）');
  await ev(`GradingAPI.mock.buyPack(120); return 1`);   // 綠界回拋入點（晚了幾秒）
  let paid = ''; for (let i = 0; i < 30 && !/已經入帳/.test(paid); i++) { await sleep(400); paid = await ev(`return document.getElementById('msg').textContent`); }
  assert(/已經入帳/.test(paid) && await ev(`return localStorage.getItem('kids_pg_buy')`) === null, '幾秒後重問 photoQuota：pack_left 變多 → 已入帳、清掉記號 ' + paid);
  await open('?paid=1');   // 沒有付款前的記號（換了瀏覽器）：直接講目前加購剩幾點
  const nb = await ev(`return { msg: document.getElementById('msg').textContent, left: (await GradingAPI.quota()).pack_left }`);
  assert(/付款完成/.test(nb.msg) && nb.msg.includes('加購 剩 ' + nb.left + ' 點'), '?paid=1 沒記號 → 付款完成＋目前加購點數 ' + JSON.stringify(nb));

  // ---- 6. 家長完整報告：家長密碼（parent-pin.js 以後端為準）在沒登入、以及登入但連不上後端時都進得去 ----
  const jwt = 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub: 'K001', exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
  const unlock = async pin => ev(`const r = JSON.parse(localStorage.getItem('kids_pg_results_mock'))[0]; PGApp.showResult(r.job_id); await new Promise(x => setTimeout(x, 100));
    const i = document.getElementById('pg-pin'); if (!i) return { noInput: true }; i.value = ${JSON.stringify(pin)}; [...document.querySelectorAll('#parent button')].find(b => b.textContent === '打開').click(); await new Promise(x => setTimeout(x, 200));
    return { open: /錯題表/.test(document.getElementById('parent').textContent), mode: GradingAPI.mode(), login: KidsAuth.isLoggedIn() }`);
  await ev(`localStorage.removeItem('ks_parent_pin_fail'); localStorage.removeItem('ks_parent_pin_srv'); return KSParentPin.set('2468', '2468', localStorage).ok`);
  await open(); let u = await unlock('1111');
  assert(!u.open && !u.login, '沒登入：密碼錯打不開');
  u = await unlock('2468'); assert(u.open && u.mode === 'mock', '沒登入（純本機）：家長密碼對 → 打開家長完整報告 ' + JSON.stringify(u));
  await ev(`localStorage.setItem('kids_jwt', ${JSON.stringify(jwt)}); localStorage.setItem('kids_member', JSON.stringify({ pub_id: 'K001', exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} })); return 1`);
  const o0 = outside.length; await open(); await sleep(500); u = await unlock('2468'); await sleep(500);
  assert(u.open && u.login && u.mode === 'mock' && outside.slice(o0).some(r => /parentPin/.test(r)), '登入但連不上後端（parentPin* 被擋）：家長密碼照樣驗得過、仍是模擬模式 ' + JSON.stringify(u));
  await ev(`localStorage.removeItem('kids_jwt'); localStorage.removeItem('kids_member'); return 1`);

  // ---- 7. 整段沒有任何 photo* 送到站外（真後端）----
  assert(!outside.some(r => /photo/i.test(r)), '模擬模式：沒有任何 photo* 請求送到站外 ' + JSON.stringify(outside.slice(0, 3)));
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'gb-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 400));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT/.test(d.params.entry.text) && !/\/favicon\.ico$/.test(d.params.entry.url || '')) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused') {
        const u = d.params.request.url;
        if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { });
        else { outside.push(u + ' ' + (d.params.request.postData || '')); cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
      }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await cdp('Emulation.setDeviceMetricsOverride', { width: 1180, height: 820, deviceScaleFactor: 1, mobile: false });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS grading-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
