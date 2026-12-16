// test/daily-need-browser.js — 「做完了還說沒做完」（12-07b）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// 情境（五六年級島、12-07）：🎧 聽力 20 題做完（ke_log 20 筆 y＝hear）＋英文共 30 題、其中單字 8 題 → 英文那一列標準不變（還沒打勾），但畫面要寫出「題數夠了，還要：單字 12 題、句型 5 題、片語 5 題」；
//   學習島英文港口的說明卡要列出這座島今天的每一項（英文、🎧 英文聽力 ✓、📖 英文閱讀），不能只列英文那一項（聽力做完了卡片還寫「！今天的任務：英文」）。
// 12-07d 聽力不算英文：紀錄照實際寫法（聽力題當時也記進 dd e，聽單字另記 d）。先只做完聽力 20 題 → 英文那一列 0/30、不打勾，聽力那一列打勾；
//   再做英文非聽力 30 題（其中單字 8）→ dd e 50、d 16 → 英文 30/30（單字 8/20）還沒打勾，寫「題數夠了，還要：單字 12 題、句型 5 題、片語 5 題」。舊版（聽力也算英文）會看到 20/30、50/30。
// iPad 橫 1180×820、直 820×1180。用法：node test/daily-need-browser.js；DN_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.DN_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.DN_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
// 頁面時鐘撥到 12-07 16:00（台北）：清單有聽力列、還沒到 12-08 四則運算
const AT = Date.UTC(2026, 11, 7, 8), CLOCK = `(() => { const OFF = ${AT} - Date.now(); const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); await ev(HOOK); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await sleep(150); };
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };   // 不在第一個就停：每一項都跑完再算
// 今天：聽力 20 題（ke_log y＝hear，前 8 題是聽單字 m＝words）；EN＝英文非聽力幾題、其中單字 8 題（kids_daily；同一個裝置 id；聽力題當時也記 e、聽單字記 d）
const SEED = EN => `localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));
  const t0 = Date.now() - 3600e3, log = []; for (let i = 0; i < 20; i++) { const e = { t: t0 + i * 1000, id: i < 8 ? 'w:w' + i + ':en2zh' : 'tb:hanlin-5-u1:li:s' + i, m: i < 8 ? 'words' : 'textbook', k: 'x', y: 'hear', ok: 1, a: 'a' }; e.r = KESyncMerge.rid(e); log.push(e); }
  let dd = {}; for (let i = 0; i < 20 + ${EN}; i++) { dd = KESyncMerge.ddAdd(dd, 'dTest', t0 + i * 1000, 'e', true); if (i < 8 || (i >= 20 && i < 28)) dd = KESyncMerge.ddAdd(dd, 'dTest', t0 + i * 1000, 'd', true); }
  localStorage.setItem('ke_log', JSON.stringify(log)); localStorage.setItem('kids_daily', JSON.stringify(dd)); return 1`;
const ROW_E = `const r = document.querySelector('#assist .td-r[data-key="e"]'), l = document.querySelector('#assist .td-r[data-key="L"]'); return r && { cls: r.className, txt: r.textContent.replace(/\\s+/g, ' ').trim(), L: l && l.className }`;
const CARD = `const b = document.querySelector('.i3-lb[data-k="english"]') || document.querySelector('.isl-lb[data-k="english"]'); if (!b) return null; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 1200));
  return [...document.querySelectorAll('.isl-quest')].map(q => ({ done: q.classList.contains('done'), txt: q.textContent.replace(/\\s+/g, ' ').trim(), href: q.getAttribute('href') }))`;

async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  for (const [w, h] of [[1180, 820], [820, 1180]]) {
    await size(w, h);
    const TODAY = `const t = KidsDaily.today(), e = t.rows.find(r => r.key === 'e'), L = t.rows.find(r => r.key === 'L'); return { day: t.day, e: e && { n: e.n, goal: e.goal, done: e.done, left: e.left }, L: L && L.done }`;
    // 只做完聽力 20 題
    await go('/index.html?seed0=' + w); await ev(SEED(0));
    await go('/terms.html'); await go('/index.html#home'); await sleep(1500);
    const T0 = await ev(TODAY), R0 = await ev(ROW_E);
    assert(T0.e && T0.e.n === 0 && T0.e.goal === 30 && !T0.e.done && T0.L && R0 && !/done/.test(R0.cls) && /0 \/ 30/.test(R0.txt) && /done/.test(R0.L), `${w}：只做完聽力 20 題 → 英文那一列 0/30 不打勾、聽力那一列打勾 ` + JSON.stringify({ T0, R0 }));
    await shot(`${w}-home-listen-only.png`);
    // 聽力 20＋英文 30
    await go('/index.html?seed=' + w); await ev(SEED(30));
    await go('/terms.html'); await go('/index.html#home'); await sleep(1500);   // 換一頁再回來＝重新載入（app.js 開頁時才讀紀錄）
    const T = await ev(TODAY);
    assert(T.day === '261207' && T.e && T.e.n === 30 && T.e.goal === 30 && !T.e.done && T.e.left === 22 && T.L, `${w}：聽力 20＋英文 30 → 清單英文 30/30 還沒打勾（單字 8/20、句型 0/5、片語 0/5；聽力不算）、聽力 ✓ ` + JSON.stringify(T));
    const R = await ev(ROW_E);
    assert(R && !/done/.test(R.cls) && /題數夠了/.test(R.txt) && /單字 12 題/.test(R.txt) && /句型 5 題/.test(R.txt) && /片語 5 題/.test(R.txt) && /done/.test(R.L), `${w}：🎯 今天要做的 英文那一列寫出「題數夠了，還要：單字 12 題、句型 5 題、片語 5 題」 ` + JSON.stringify(R));
    await shot(`${w}-home-en-total-reached.png`);
    await go('/index.html#island/g5'); await sleep(1800);
    const C = await ev(CARD);
    const en = C && C.find(q => /英文 30 \/ 30/.test(q.txt)), ln = C && C.find(q => /🎧 英文聽力/.test(q.txt)), er = C && C.find(q => /📖 英文閱讀/.test(q.txt));
    assert(C && C.length === 3 && en && !en.done && /還要/.test(en.txt) && /單字 12 題/.test(en.txt) && ln && ln.done && /20 \/ 20/.test(ln.txt) && er && !er.done, `${w}：學習島英文港口說明卡列出今天的 3 項（英文還要單字…、🎧 英文聽力 ✓、📖 英文閱讀） ` + JSON.stringify(C));
    await shot(`${w}-island-english-card.png`);
  }
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'dnb-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }); }   // 外連一律擋
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'daily-need-browser FAILED' : 'daily-need-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
