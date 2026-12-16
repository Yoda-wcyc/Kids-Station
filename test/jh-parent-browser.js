// test/jh-parent-browser.js — 家長區 ⚙️ 帳號組「國中國文貼上的課文」卡 headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰線上同步／會員後端）。
// 用法：node test/jh-parent-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
//   1. 家長卡補載 chinese/jh/paste.js＋catalog；空清單；著作權字樣逐字；在 ⚙️ 帳號與裝置（#parent/account）、家長區仍 8 個圖示
//   2. 貼上兩篇（JCPaste.save，哨兵文字）→ 列表顯示單元名、字數、貼上日期
//   3. 刪單篇／全部刪除要家長密碼：錯的、空的都擋下；對的才刪，全部刪除後 kids_jh_zh* key 整個拿掉
//   4. 375 寬全部展開不左右捲
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.JP_PS || 0, PD = +process.env.JP_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
// 假登入（帳號 K001）；不同步：沒有同步碼，sync.js 不會連線
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  const SM = KESyncMerge, now = Date.now(), D = 864e5; let dd = {}; const add = (k, code, ok, n) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, 'iPad', now - k * D, code, ok); };
  add(0, 'e', true, 3); add(0, 'e', false, 1); add(1, 'm', true, 4); add(9, 'e', true, 6);
  localStorage.setItem('kids_daily', JSON.stringify(dd)); localStorage.setItem('ke_learned', JSON.stringify({ 'w:apple': { at: new Date(now).toISOString(), score: '5/5' } })); return 1`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
const noScroll = () => ev(`return document.documentElement.scrollWidth <= innerWidth + 1`);
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(250); }

async function run() {
  await size(1180, 820);
  await go('/index.html'); await ev(SEED); await go('/index.html#parent'); await ev(HOOK); await ev(`KEApp.render(); return 1`);
  await ev(`pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); return 1`); await sleep(300);
  const icons = await ev(`return document.querySelectorAll('#pgIcons .pgi').length`);
  await ev(`document.getElementById('pgi-account').click(); return 1`); await sleep(800);
  const c0 = await ev(`return { note: jcNote.textContent, none: !!document.getElementById('jcNone'), loaded: !!window.JCPaste, cat: !!window.JC_CATALOG, inAcct: jcText.closest('.pg-cat').id, h: location.hash }`);
  assert(c0.loaded && c0.cat && c0.none && c0.note === '課文只存在這台裝置，不上傳；著作權屬原作者與出版社。' && c0.inAcct === 'pg-account' && c0.h === '#parent/account' && icons === 8, '家長卡：補載 paste.js＋catalog、空清單、著作權字樣逐字、在 ⚙️ 帳號與裝置、家長區 8 個圖示 ' + JSON.stringify([c0, icons]));
  // 貼上兩篇（哨兵文字，走 JCPaste.save）
  const sv = await ev(`const S = n => Array.from({ length: n }, (_, i) => '哨兵' + i).join(String.fromCharCode(10)); const a = JCPaste.save('wuxin', S(30)), b = JCPaste.save('xiaoshi', S(10)); KEApp.render(); return [a, b]`);
  assert(sv[0].ok && sv[1].ok, '貼上兩篇 ' + JSON.stringify(sv));
  const rows = () => ev(`return [...document.querySelectorAll('#jcList tbody tr')].map(t => [...t.cells].slice(0, 3).map(c => c.textContent).join('|'))`);
  const today = await ev(`const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())`);
  const r1 = await rows();
  assert(r1.length === 2 && r1.some(r => r.startsWith('〈無心的錯誤〉|') && r.endsWith('|' + today)) && r1.some(r => /^〈小詩選/.test(r)) && r1.every(r => /\|\d[\d,]*\|/.test(r)), '列表：單元名、字數、貼上日期 ' + JSON.stringify(r1));
  await shot('jc-list');
  // 輸錯密碼被擋
  const w1 = await ev(`jcPin.value = '1111'; document.querySelector('[data-jcdel="wuxin"]').click(); return { msg: jcMsg.textContent, n: JCPaste.list().length, pin: jcPin.value }`);
  assert(/不對/.test(w1.msg) && w1.n === 2 && w1.pin === '', '刪除：密碼錯 → 擋下、兩篇都在 ' + JSON.stringify(w1));
  const w2 = await ev(`jcPin.value = ''; jcAll.click(); return { msg: jcMsg.textContent, n: JCPaste.list().length }`);
  assert(/不對/.test(w2.msg) && w2.n === 2, '全部刪除：沒輸入密碼 → 擋下 ' + JSON.stringify(w2));
  // 輸對密碼刪單篇
  await ev(`jcPin.value = '2468'; document.querySelector('[data-jcdel="wuxin"]').click(); return 1`);
  const r2 = await rows(), g2 = await ev(`return { wuxin: JCPaste.get('wuxin'), left: JCPaste.list().map(x => x.tid), open: !!document.getElementById('pg-account'), parent: location.hash }`);
  assert(r2.length === 1 && /^〈小詩選/.test(r2[0]) && g2.wuxin === null && g2.left.join() === 'xiaoshi' && g2.open, '密碼對 → 刪掉那一篇、另一篇還在、還在 ⚙️ 帳號與裝置 ' + JSON.stringify([r2, g2]));
  // 輸對密碼全部刪除
  await ev(`jcPin.value = '2468'; jcAll.click(); return 1`);
  const g3 = await ev(`return { none: !!document.getElementById('jcNone'), n: JCPaste.list().length, keys: Object.keys(localStorage).filter(k => /^kids_jh_zh/.test(k)) }`);
  assert(g3.none && g3.n === 0 && !g3.keys.length, '密碼對 → 全部刪除、key 整個拿掉 ' + JSON.stringify(g3));
  // 手機寬不左右捲
  await ev(`JCPaste.save('wuxin', '哨兵甲' + String.fromCharCode(10) + '哨兵乙'); KEApp.render(); return 1`);
  await size(375, 812); await sleep(300);
  assert(await noScroll(), '375 寬 ⚙️ 帳號與裝置不左右捲');
  await shot('jc-375');
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-chrome-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join(String.fromCharCode(10)) + '\nPASS jh-parent-browser');
  } catch (e) {
    code = 1; console.log(log.join(String.fromCharCode(10))); console.error('FAIL', e.message, '\n', errors.join(String.fromCharCode(10)));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
