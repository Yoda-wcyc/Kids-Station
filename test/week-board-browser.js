// test/week-board-browser.js — 家長頁「🗓️ 這一週」＋卡關偵測（12-10a）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰會員後端、不同步）。
// 用法：node test/week-board-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
//   1 這週的三個案例（英文 30/30 沒打勾、地理卡在比例尺、財商沒按漫畫最後一格）＋錯題本同一題錯 3 次 → 家長頁「這一週」卡都列出來，放在 📊 這週報告最上面
//   2 7 格、各科答對率、錯最多的 3 個單元；1180 寬、375 寬都不破版（沒有左右捲動、7 格塞得下）
//   3 孩子端（首頁、學習島）看不到卡關清單；正常做完的一週：寫「沒有看到卡住」、7 格都 ✓；整趟 JS 錯誤 0
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.WB_PS || 0, PD = +process.env.WB_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0, W = 1180; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function size(w, h) { W = w; await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(300); }
async function shotEl(name, sel) {
  if (!SHOTS) return; await sleep(250);
  const r = await ev(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; e.scrollIntoView(); const b = e.getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }`);
  if (!r || !r.h) throw new Error('截圖找不到 ' + sel);
  const s = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, r.y - 8), width: W, height: Math.min(r.h + 16, 16000), scale: 1 } });
  fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(s.data, 'base64')); log.push('📸 ' + name + '.png');
}
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const EXP = Math.floor(Date.now() / 1000) + 90 * 864e2;
// 五六年級帳號；日期都從「今天」（台北）往回算，每筆記在那天中午
const BASE = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))});
  localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', grade: 'G5', tracks: ['G5'], exp: ${EXP} }));
  localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));
  const SM = KESyncMerge, C = KidsDaily._core, T = SM.ddDay(Date.now()), day = k => C.shift(T, -k), at = d => Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6), 4);
  let dd = {}; const R = { d: {}, u: {} };
  const add = (k, code, n, okN) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, 'iPad', at(day(k)) + i * 1000, code, i < (okN == null ? n : okN)); };
  const rg = (k, sk, id, n, okN) => { const D = R.d[day(k)] = R.d[day(k)] || {}; (D[sk] = D[sk] || {})[id] = [n, n, okN, [[at(day(k)), at(day(k)) + 6e5, n]]]; R.u[id] = id.split(':')[1]; };
  const full = k => { add(k, 'e', 30, 27); add(k, 'd', 20); add(k, 'j', 5); add(k, 'p', 5); if (day(k) >= C.OPS_FROM) { add(k, 'm', 5, 4); add(k, 'f', 5); } else { add(k, 'm', 20, 16); add(k, 'u', 10); add(k, 'f', 10); }
    add(k, 'v', 1); add(k, 'w', 1); add(k, 'b', 1); add(k, 'k', 1); add(k, 'g', 10, 9); add(k, 'h', 5, 5); add(k, 'i', 5, 5); };
  const zh = {}; const read = k => { zh['zh1-' + (10 + 2 * k)] = at(day(k)) - 36e5; zh['zh1-' + (11 + 2 * k)] = at(day(k)) - 18e5; };`;
const SAVE = (extra) => `localStorage.setItem('kids_daily', JSON.stringify(dd)); localStorage.setItem('kids_daily_range', JSON.stringify(R)); ${extra || ''} return 1`;
// 這週的三個案例：6、5 天前全部做完；1～2 天前英文 30 題全是單字；1～4 天前地理都在比例尺（m2）、沒打勾；1～2 天前財商測驗及格、沒按漫畫最後一格
const CASES = BASE + `[6, 5].forEach(k => { full(k); read(k); });
  [2, 1].forEach(k => { add(k, 'e', 30, 28); add(k, 'd', 30); add(k, 'i', 5, 5); rg(k, 'finance', 'fin:f1u2', 5, 5); });
  [4, 3, 2, 1].forEach(k => { add(k, 'g', 10, 7); rg(k, 'geo', 'geo:m2', 10, 7); });
  rg(1, 'math', 'mg:g5a7', 12, 6);
  localStorage.setItem('kids_done', JSON.stringify({ zh, n: { f1: '1' } })); localStorage.setItem('kids_fin_step', JSON.stringify({ f1u2: 'p' }));
  localStorage.setItem('kids_mistakes', JSON.stringify({ math: { 'mg:g5a7-mid3': { c: 0, w: 3, t: at(day(1)), u: at(day(1)), p: { type: 'grade', qid: 'g5a7-mid3', b: '五上 單元七', q: '線對稱題' } } } }));
  ` + SAVE();
// 正常的一週：7 天全部做完（今天的聽力 20 題也做完）
const NORMAL = BASE + `[6, 5, 4, 3, 2, 1, 0].forEach(k => { full(k); read(k); rg(k, 'geo', 'geo:m1', 10, 9); }); add(0, 'e', 20);
  const lg = []; for (let i = 0; i < 20; i++) lg.push({ t: at(T) + 3e6 + i * 1000, id: 'tb:x:li:s' + i, m: 'textbook', y: 'hear', ok: 1 }); localStorage.setItem('ke_log', JSON.stringify(lg));
  localStorage.setItem('kids_done', JSON.stringify({ zh })); ` + SAVE();
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; KidsAuth.api = () => Promise.reject(Object.assign(new Error('network'), { code: 'network' })); } return 1`;
const UNLOCK = async () => { await ev(HOOK); await ev(`KEApp.render(); return 1`); await sleep(300); await ev(`if (document.getElementById('pgPin1')) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(700); };
const CARD = `const c = document.getElementById('wkCard'); if (!c) return null; const pg = c.closest('.pg-cat'), body = pg;
  return { pg: pg && pg.id, first: !!body && body.firstElementChild === c, stuck: [...c.querySelectorAll('#wkStuck li')].map(l => l.dataset.kind + '｜' + l.textContent), none: !c.querySelector('#wkStuck') && !/可能卡住/.test(c.textContent),
    cells: [...c.querySelectorAll('#wkDays > div')].map(d => d.className), acc: [...c.querySelectorAll('#wkAcc tbody tr')].map(t => t.textContent), top: [...c.querySelectorAll('ol#wkTop li')].map(l => l.textContent), h3: [...c.querySelectorAll('h3')].map(h => h.textContent),
    fit: c.scrollWidth <= c.clientWidth + 1 && [...c.querySelectorAll('#wkDays > div')].every(d => d.getBoundingClientRect().right <= c.getBoundingClientRect().right + 1), page: document.documentElement.scrollWidth <= innerWidth + 1 }`;

async function run() {
  await size(1180, 820);
  await go('/index.html'); await ev(HOOK); await ev(CASES);
  // 孩子端：首頁、學習島看不到卡關清單
  await go('/index.html'); await ev(HOOK); await ev(`KEApp.render(); return 1`); await sleep(400);
  assert(await ev(`return !document.getElementById('wkCard') && !/可能卡住/.test(document.body.innerText)`), '孩子端首頁：沒有「這一週」卡、沒有卡關字樣');
  await go('/index.html#parent'); await UNLOCK();
  // 12-16 家長區 8 個圖示：卡住了 → 📊 學習狀況那格有紅點；點進去「這一週」在最上面
  const dot = await ev(`return { dot: !!document.querySelector('#pgi-report .pgi-dot'), n: document.querySelectorAll('.pgi-dot').length, lab: (document.querySelector('#pgi-report .pgi-dot') || { getAttribute: () => '' }).getAttribute('aria-label') }`);
  assert(dot.dot && dot.n === 1 && dot.lab === '可能卡住了', '圖示頁：可能卡住了 → 只有 📊 學習狀況有紅點 ' + JSON.stringify(dot));
  await ev(`document.getElementById('pgi-report').click(); return 1`); await sleep(400);
  const a = await ev(CARD);
  assert(a && a.pg === 'pg-report' && a.first, '「這一週」卡在 📊 學習狀況最上面 ' + JSON.stringify(a && { pg: a.pg, first: a.first }));
  const has = re => a.stuck.some(s => re.test(s));
  assert(has(/^need｜英文連續 2 天（\d\d\/\d\d～\d\d\/\d\d）有作答.*還要：句型 5 題、片語 5 題/) && has(/^same｜地理〈比例尺〉連續 4 天（\d\d\/\d\d～\d\d\/\d\d）都在同一個單元/) && has(/^need｜財商連續 2 天（\d\d\/\d\d～\d\d\/\d\d）有作答.*看完漫畫（最後一格按「看完了 ✓」）/) && has(/^mk｜數學〈線對稱圖形〉錯題本有 1 題，同一題回到錯題本之後又錯了 3 次以上、最近 14 天內還錯過/), '三個案例＋錯題本都列在卡關清單 ' + JSON.stringify(a.stuck));
  assert(a.stuck.every(s => /建議：/.test(s)), '每一項都有給家長的建議動作');
  assert(a.cells.length === 7 && a.cells[0] === 'ok' && a.cells[1] === 'ok' && a.cells.slice(2, 6).every(c => c === 'miss') && /今天還在做|today|off/.test(a.cells[6]), '7 格：6、5 天前 ✓，4～1 天前一部分 ' + a.cells);
  assert(a.acc.some(t => t === '英文12092%') && a.acc.some(t => t === '地理6077%') && a.top.length === 2 && /^地理〈比例尺〉錯 12 題（40 題答對 70%）今晚可以陪孩子練〈比例尺〉 ▶$/.test(a.top[0]) && /^數學〈線對稱圖形〉錯 6 題/.test(a.top[1]), '各科題數＋答對率、錯最多的單元 ' + JSON.stringify({ acc: a.acc, top: a.top }));
  assert(a.fit && a.page, '1180 寬：卡片不破版、沒有左右捲動');
  await shotEl('1210a-家長-這一週-1180', '#wkCard');
  await size(375, 812); await ev(`KEApp.render(); return 1`); await sleep(400);
  const b = await ev(CARD);
  assert(b && b.fit && b.page && b.stuck.length === a.stuck.length, '375 寬：卡片不破版、7 格塞得下、沒有左右捲動 ' + JSON.stringify(b && { fit: b.fit, page: b.page }));
  await shotEl('1210a-家長-這一週-375', '#wkCard');
  // 學習島（孩子端）也沒有
  await size(1180, 820); await go('/index.html?kid=1#island'); await ev(HOOK); await sleep(600);
  assert(await ev(`return !document.getElementById('wkCard') && !/可能卡住/.test(document.body.innerText)`), '孩子端學習島：沒有卡關字樣');
  // 正常的一週：不誤報
  await go('/index.html'); await ev(HOOK); await ev(NORMAL);
  await go('/index.html#parent'); await UNLOCK();
  assert(await ev(`return document.querySelectorAll('.pgi').length === 8 && !document.querySelector('.pgi-dot')`), '正常的一週：圖示頁沒有紅點');
  await ev(`location.hash = '#parent/report'; return 1`); await sleep(400);
  const n = await ev(CARD);
  assert(n && !n.stuck.length && n.none && n.cells.every(c => c === 'ok') && /7 天完成 7 天/.test(n.h3.join()), '正常的一週：沒有誤報、7 格都 ✓ ' + JSON.stringify(n && { stuck: n.stuck, cells: n.cells, h3: n.h3 }));
  // 12-11a：地理是別台練的（本機練習範圍沒有，只有同步來的 kids_daily_range.s＝du）→ 照樣抓到、追到第 2 組；這台作答 rec 會記進 s
  const GEO_LOCAL = "[4, 3, 2, 1].forEach(k => { add(k, 'g', 10, 7); rg(k, 'geo', 'geo:m2', 10, 7); });";
  assert(CASES.includes(GEO_LOCAL), '（測試資料：地理那段在 CASES 裡）');
  await go('/index.html'); await ev(HOOK); await ev(CASES.replace(GEO_LOCAL, "[4, 3, 2, 1].forEach(k => { add(k, 'g', 10, 7); R.s = SM.duAdd(R.s, day(k), 'geo:m2.p2'); });"));
  await go('/index.html?r=1'); await ev(HOOK); await go('/index.html?r=1#parent/report'); await UNLOCK();
  const x = await ev(CARD);
  assert(x && x.stuck.some(s => /^same｜地理〈比例尺〉連續 4 天（\d\d\/\d\d～\d\d\/\d\d）都在同一個單元（每天都練了第 2 組）/.test(s)) && x.fit && x.page, '地理只有別台的紀錄（du）：家長頁照樣列〈比例尺〉連 4 天、每天都練了第 2 組 ' + JSON.stringify(x && x.stuck));
  const s1 = await ev(`KidsDaily.rec('geo', false, null, 0, null, { id: 'geo:m2', name: 'm2', q: 'm2-p13' }); KidsDaily.rec('history', true, null, 0, null, { id: 'v1e2' }); const s = JSON.parse(localStorage.getItem('kids_daily_range')).s; return KESyncMerge.duToks(s, KESyncMerge.ddDay(Date.now()))`);
  assert(Array.isArray(s1) && s1.indexOf('geo:m2.p2') >= 0 && s1.indexOf('v1e2') >= 0, '這台作答：rec 把今天的地理第 2 組、漫畫那一話記進 kids_daily_range.s ' + JSON.stringify(s1));
  assert(!errors.length, 'JS 錯誤 0 ' + errors.join(' | '));
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'wkb-chrome-'));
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
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: false }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
  } catch (e) { code = 1; console.error('FAIL', e.message); }
  finally {
    console.log(log.join('\n'));
    try { ws && ws.close(); } catch (e) { } require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    if (!code) console.log('PASS week-board-browser'); process.exit(code);
  }
})();
