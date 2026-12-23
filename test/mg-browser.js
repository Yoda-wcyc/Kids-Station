// test/mg-browser.js — 開一個 headless Chrome（CDP）＋本機靜態伺服器，給 mg-check.js 用（做法同 g7-ui-browser.js）。只關自己開的 Chrome。
// open(根目錄, {w, h, unit}) → { ev(js 字串) 在頁面裡跑、go(網址), size(w, h), shot(檔名), errors, close() }
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
exports.open = async (root, o = {}) => {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(root, p); if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } if (o.unit && /math[\\/]grade\.html$/.test(f)) { const t = b.toString('utf8'); if (!t.includes('grade/' + o.unit + '.js')) b = t.replace('<script src="grade/g8a5.js">', '<script src="grade/' + o.unit + '.js"></script>\n$&'); }   // 還沒加進 grade.html 的單元：只在這個伺服器裡臨時載入
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const ORIGIN = 'http://127.0.0.1:' + srv.address().port, dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mgchk-'));
  const ch = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  let port = 0; for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = +fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch (e) { } }
  if (!port) { ch.kill(); srv.close(); throw new Error('Chrome 開不起來：' + CHROME); }
  const list = await (await fetch('http://127.0.0.1:' + port + '/json')).json(), ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r, no) => { ws.onopen = r; ws.onerror = () => no(new Error('連不上 Chrome')); });
  let seq = 0; const pend = new Map(), errors = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p[1](new Error(d.error.message)) : p[0](d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push((d.params.exceptionDetails.exception || {}).description || d.params.exceptionDetails.text); };
  let gone = false; ws.onclose = () => { gone = true; pend.forEach(p => p[1](new Error('Chrome 斷線了，再跑一次'))); pend.clear(); };   // 關 Chrome 時它常常先斷線、不回覆：不處理就永遠等下去，一直佔著排隊的位子
  const cdp = (method, params = {}) => new Promise((ok, no) => { if (gone) return no(new Error('Chrome 斷線了，再跑一次')); pend.set(++seq, [ok, no]); ws.send(JSON.stringify({ id: seq, method, params })); });
  await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Network.enable');
  await cdp('Emulation.setFocusEmulationEnabled', { enabled: true });   // headless 視窗沒有焦點，focusin 不觸發：第 2 格的「−」會跑進第 1 格，誤報
  await cdp('Network.setBlockedURLs', { urls: ['*://*.google.com/*', '*://*.googleapis.com/*', '*://*.gstatic.com/*', '*://cdn.jsdelivr.net/*'] });   // 測試不打外網
  const B = {
    ORIGIN, errors, cdp, sleep,
    ev: async s => { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${s}\n})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('頁面程式錯：' + ((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text).slice(0, 400)); return r.result.value; },
    size: async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: o.dpr || 1, mobile: false }); await sleep(120); },
    go: async u => { await cdp('Page.navigate', { url: ORIGIN + u }); await sleep(250); for (let i = 0; i < 80 && (await B.ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(200); },
    login: () => B.ev('if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1'),
    shot: async f => { const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(f, Buffer.from(r.data, 'base64')); },
    close: async () => { try { await Promise.race([cdp('Browser.close'), sleep(3000)]); } catch (e) { } ws.close(); srv.close(); srv.closeAllConnections && srv.closeAllConnections(); if (ch.exitCode === null) await Promise.race([new Promise(r => ch.once('exit', r)), sleep(3000)]); if (ch.exitCode === null) { if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(ch.pid), '/T', '/F'], { stdio: 'ignore' }); else ch.kill(); } await sleep(200); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); } catch (e) { } }
  };
  await B.size(o.w || 375, o.h || 740); return B;
};
