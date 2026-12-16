// test/mkcap-browser.js — 12-08c 錯題同步上限＋財商錯題只帶 id 的 headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰會員後端、不碰 kids-sync）。
// 用法：node test/mkcap-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
//   1 錯題本：同步來的財商錯題只有 id＋單元（沒有題目字）→ 照 id 載題庫補回題目字（跟有字的一樣）
//   2 家長頁裝置同步卡：「同步大小 N KB／上限 1 MB」；有錯題只在這台 → ⚠️ 錯題太多提醒；沒有 → 不顯示提醒
//   另：整趟 JS 錯誤 0
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.MKC_PS || 0, PD = +process.env.MKC_PD || 0;
let ORIGIN = 'http://127.0.0.1'; const W = 820, H = 1180;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
const save = (name, r) => { fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); };
async function shotEl(name, sel) {
  if (!SHOTS) return; await sleep(250);
  const r = await ev(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }`);
  if (!r || !r.h) throw new Error('截圖找不到 ' + sel);
  save(name, await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, r.y - 8), width: W, height: Math.min(r.h + 16, 16000), scale: 1 } }));
}
async function shotFull(name) { if (!SHOTS) return; await sleep(250); const h = await ev(`return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)`); save(name, await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: Math.min(h, 16000), scale: 1 } })); }
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const EXP = Math.floor(Date.now() / 1000) + 90 * 864e2;

const SEED = (sync) => `localStorage.clear(); const T = Date.now();
  localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))});
  localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', child_nickname: '小測', grade: 'G5', tracks: ['G5'], grades_ok: ['G5'], exp: ${EXP} }));
  localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' }));
  localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));
  localStorage.setItem('kids_mistakes', JSON.stringify({ finance: { 'f1u1-p01': { c: 0, w: 1, t: T, u: T, p: { u: 'f1u1' } }, 'f2u3-t2': { c: 1, w: 2, t: T - 1, u: T - 1, p: { u: 'f2u3' } }, 'f1u2-p03': { c: 0, w: 1, t: T - 2, u: T - 2, p: { u: 'f1u2', s: '有字的那一題' } } } }));
  ${sync ? `localStorage.setItem('ke_sync', JSON.stringify(${JSON.stringify(sync)}));` : ''}
  return 1`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; KidsAuth.api = () => Promise.reject(Object.assign(new Error('network'), { code: 'network' })); } return 1`;
const UNLOCK = async () => { await ev(HOOK); await ev(`KEApp.render(); return 1`); await sleep(300); await ev(`if (document.getElementById('pgPin1')) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(700); };
// 題庫原題（同 finance.js mkP：前 60 字）
const FIN = id => { const c = { window: {} }; c.root = c.window; require('vm').createContext(c); require('vm').runInContext(fs.readFileSync(path.join(SITE, 'finance', 'data', id.split('-')[0] + '.js'), 'utf8'), c); const u = c.window.FIN_DATA[id.split('-')[0]], q = u.prac.concat(u.exam).find(x => x.id === id); return q ? String(q.q || '').slice(0, 60) : null; };
async function run() {
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  // 1 錯題本：只有 id＋單元的財商錯題照 id 補回題目字
  await go('/index.html'); await ev(SEED(null)); await go('/mistakes.html'); await ev(HOOK); await sleep(400);
  await ev(`const t = [...document.querySelectorAll('.mh-tab')].find(x => x.dataset.tab === 'explore'); if (t) t.click(); return 1`); await sleep(1200);
  const want = { 'f1u1-p01': FIN('f1u1-p01'), 'f2u3-t2': FIN('f2u3-t2') };
  const got = await ev(`return { html: (document.getElementById('mh-pane') || document.body).innerText, fin: Object.keys(window.FIN_DATA || {}).sort().join() }`);
  assert(want['f1u1-p01'] && want['f2u3-t2'], '1 題庫找得到這兩題的原題 ' + JSON.stringify(want));
  assert(got.fin === 'f1u1,f2u3' && got.html.includes(want['f1u1-p01']) && got.html.includes(want['f2u3-t2']) && got.html.includes('有字的那一題'), '1 錯題本：只帶 id 的財商錯題照 id 載題庫（' + got.fin + '）補回題目字，有字的照舊');
  assert(/第 1 級・單元 1/.test(got.html) && /第 2 級・單元 3/.test(got.html), '1 單元標籤照 p.u');
  await shotFull('01-錯題本-財商只帶id補回題目字');
  // 2 家長頁：同步大小＋只存在這台的提醒
  for (const [sync, held] of [[{ code: 'ABCD-EFGH', bytes: 87040, held: 12 }, 12], [{ code: 'ABCD-EFGH', bytes: 921000, held: 0 }, 0]]) {
    await go('/index.html'); await ev(SEED(sync)); await go('/index.html?s=' + held + '#parent/account'); await UNLOCK();   // 12-16 家長區 8 類：同步卡在 ⚙️ 帳號與裝置
    await ev(`document.querySelectorAll('details').forEach(d => { if (d.querySelector('.sync-card')) d.open = true; }); return 1`); await sleep(300);
    const r = await ev(`const c = document.querySelector('.sync-card'); return c ? { size: (c.querySelector('.sync-size') || {}).textContent || '', held: (c.querySelector('.sync-held') || {}).textContent || '' } : null`);
    assert(r && r.size === '同步大小 ' + Math.round(sync.bytes / 1024) + ' KB／上限 1 MB', '2 家長頁同步卡：' + JSON.stringify(r));
    assert(held ? /錯題太多，部分舊錯題只存在這台裝置/.test(r.held) && r.held.includes(held + ' 題') : !r.held, '2 ' + (held ? '有 ' + held + ' 題只在這台 → 提醒' : '都有同步 → 不提醒') + '：' + r.held);
    if (held) await shotEl('02-家長頁-同步大小與提醒', '.sync-card');
  }
  assert(!errors.length, 'JS 錯誤 0 ' + errors.join(' | '));
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'mkc-chrome-'));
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
    if (!code) console.log('PASS mkcap-browser'); process.exit(code);
  }
})();
