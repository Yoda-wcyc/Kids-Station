// test/island3d-browser.js — 首頁 3D 學習島（island3d.js，2026-12-02）headless Chrome 實測（CDP；本機靜態伺服器＋假 GAS、擋掉所有外連）。改自 test/norepeat-browser.js。
// 用法：node test/island3d-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 I3_PS／I3_PD 換 port
//   1. iPad 橫向 1180×820：3D 初始化成功（data-i3=on、前 3 秒 fps 有量）、SVG 藏起來；全站分享罐集滿（假 sharePool done ≥ goal）→ 橫幅＋3D 煙火
//   2. 拖曳 80px：鏡頭轉了、說明卡沒開；滾輪：距離變了
//   3. 點島（真的滑鼠點在島上）→ 鏡頭飛過去、說明卡開；點島名按鈕也能開；← 回到全島
//   4. iPad 直向 820×1180：3D 照樣起來；分享罐沒滿（done < goal）→ 沒橫幅、沒煙火；手指拖曳 80px（Input.dispatchTouchEvent）→ 鏡頭轉了、說明卡沒開
//   5. 模擬不支援 WebGL（getContext('webgl*') 回 null）→ 退回平面 SVG 島、點島照樣開卡；分享罐滿 → SVG 煙火
//   6. 減少動態效果＋分享罐滿 → 只有靜態橫幅、沒有煙火、不自動轉
//   全程 0 個 JS 錯誤
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.I3_PS || 8937, PD = +process.env.I3_PD || 9467;
const ORIGIN = `http://127.0.0.1:${PS}`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
let POOL = { done: 1000, goal: 1000, title: '測試目標' }, poolCalls = 0;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN);
  if (u.pathname === '/__gas/') {   // 假 GAS：只回 sharePool（不用登入），其他一律「不認得」
    let body = ''; req.on('data', c => { body += c; }); req.on('end', () => { let a = ''; try { a = JSON.parse(body).action; } catch (e) { }
      if (a === 'sharePool') poolCalls++;
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(a === 'sharePool' ? { ok: true, pool: POOL } : { ok: false, error: 'unknown_action' })); });
    return;
  }
  let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(300); }
async function until(expr, ms, what) { const t = Date.now(); for (;;) { const v = await ev(expr); if (v) return v; if (Date.now() - t > ms) throw new Error('timeout: ' + what); await sleep(150); } }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
const mouse = (type, x, y, extra) => cdp('Input.dispatchMouseEvent', Object.assign({ type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 }, extra || {}));
// 每一頁開頭：假 GAS 網址（kids-auth.js 只在 127.0.0.1 接受）、跳過導覽、預設已選年級；網址有 nogl 就假裝沒有 WebGL
const INIT = `window.__KIDS_TEST_GAS_URL = '${ORIGIN}/__gas/';
try { if (!localStorage.getItem('kids_island_ui')) localStorage.setItem('kids_island_ui', '{"tour":1}'); } catch (e) {}
try { if (!localStorage.getItem('ke_settings')) localStorage.setItem('ke_settings', '{"gtrack":"G5"}'); } catch (e) {}   // 已選過年級：不然首次進站的年級選單（grades.js pick）會蓋住島，拖曳打在選單上
if (/nogl/.test(location.search)) { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t) { return /webgl/.test(t) ? null : g.apply(this, arguments); }; }`;
const ST = 'const s = document.getElementById("island"); ';
const vis = id => `(e => !!e && getComputedStyle(e).display !== 'none' && !e.hidden)(document.getElementById('${id}'))`;

async function ipad(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); }
async function waitOn() {
  await until(ST + 'return /^(on|off)/.test(s.dataset.i3 || "") && (s.dataset.i3 !== "on" || !!s.dataset.i3fps)', 15000, '3D on + fps measured');
  return ev(ST + 'return [s.dataset.i3, s.dataset.i3fps]');
}

async function run() {
  // ---- 1. 橫向：3D 起來、fps、SVG 藏、分享罐滿 → 橫幅＋3D 煙火 ----
  await ipad(1180, 820);
  POOL = { done: 1000, goal: 1000, title: '測試目標' };
  await go('/index.html#all');   // 2026-12-02 學習島搬到 #all（📚 全部科目）
  const fwSeen = await until(`return window.KidsIsland3D && KidsIsland3D.state().fw`, 8000, '3D fireworks start').catch(() => false);
  const [st, fps] = await waitOn();
  assert(st === 'on', '3D init ok (data-i3=' + st + ')');
  log.push(`fps（headless，橫向 1180×820，前 3 秒平均）= ${fps}`);
  assert(+fps >= 20, 'fps ≥ 20 → stays 3D: ' + fps);
  assert(await ev(`return getComputedStyle(document.getElementById('isl-svg')).display === 'none' && !!document.querySelector('#isl-map canvas.i3-cv') && document.querySelectorAll('.i3-lb').length === Object.keys(KidsIsland.BY).length`), 'SVG hidden, canvas + one label per island (incl. finance)');
  assert(poolCalls >= 1 && await ev(`return ${vis('isl-pool')} && /分享罐集滿/.test(document.getElementById('isl-pool').textContent)`) && fwSeen, 'share pool full → banner + 3D fireworks');
  await sleep(4500);
  await shot('island3d-landscape-1180x820');

  // ---- 2. 拖曳不開島、滾輪縮放 ----
  const m = await ev(`return KidsIsland3D.screenOf('math')`), th0 = await ev('return KidsIsland3D.state().theta');
  await mouse('mousePressed', m.x, m.y);
  for (let i = 1; i <= 8; i++) { await mouse('mouseMoved', m.x + i * 10, m.y + i * 2); await sleep(16); }
  await mouse('mouseReleased', m.x + 80, m.y + 16); await sleep(300);
  const after = await ev(`return [KidsIsland3D.state().theta, document.getElementById('isl-card').hidden, KidsIsland.state().cur]`);
  assert(Math.abs(after[0] - th0) > 0.2 && after[1] === true && !after[2], 'drag 80px rotates camera, does not open an island ' + JSON.stringify([th0, after]));
  const r0 = await ev('return KidsIsland3D.state().r');
  await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: m.x, y: m.y, deltaX: 0, deltaY: -400 }); await sleep(200);
  const r1 = await ev('return KidsIsland3D.state().r');
  assert(r1 < r0 && r1 >= 16, 'wheel zooms in (r ' + r0.toFixed(1) + ' → ' + r1.toFixed(1) + ')');
  for (let i = 0; i < 6; i++) await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: m.x, y: m.y, deltaX: 0, deltaY: -800 });
  await sleep(150);
  assert(await ev('return KidsIsland3D.state().r') >= 16, 'zoom clamped (min distance)');
  for (let i = 0; i < 6; i++) await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: m.x, y: m.y, deltaX: 0, deltaY: 800 });
  await sleep(150);
  assert(await ev('return KidsIsland3D.state().r') <= 150, 'zoom clamped (max distance)');

  // ---- 3. 點島 → 飛過去＋說明卡 ----
  const s2 = await ev(`return KidsIsland3D.screenOf('science')`);
  await mouse('mousePressed', s2.x, s2.y); await mouse('mouseReleased', s2.x, s2.y); await sleep(1100);
  const z = await ev(`return [KidsIsland.state().cur, ${vis('isl-card')}, document.querySelector('#isl-card h2').textContent, KidsIsland3D.state().r, document.querySelectorAll('.i3-pin').length]`);
  assert(z[0] === 'science' && z[1] && /自然/.test(z[2]) && z[3] < 40 && z[4] > 0, 'tap island → camera flies in, card opens, numbered pins ' + JSON.stringify(z));
  await shot('island3d-zoomed-science');
  await ev(`document.querySelector('.i3-lb[data-k="finance"]').click(); return 1`); await sleep(900);
  assert(await ev(`return KidsIsland.state().cur === 'finance' && /小小巴菲特/.test(document.querySelector('#isl-card h2').textContent)`), 'label button opens 💰 小小巴菲特 card');
  await ev(`document.getElementById('isl-back').click(); return 1`); await sleep(900);
  assert(await ev(`return !KidsIsland.state().cur && document.getElementById('isl-card').hidden && KidsIsland3D.state().r > 60`), '← 回到全島 flies back');
  // 清單＋搜尋照舊
  await ev(`document.getElementById('isl-q').value = '分數'; document.getElementById('isl-q').dispatchEvent(new Event('input')); return 1`);
  assert(await ev(`return [...document.querySelectorAll('#isl-items li')].some(li => !li.hidden)`), 'list + search still works');

  // ---- 4. 直向：3D 起來；分享罐沒滿 → 沒橫幅、沒煙火 ----
  await ipad(820, 1180);
  POOL = { done: 120, goal: 1000, title: '測試目標' };
  await go('/index.html?r=4#all');   // 2026-12-02 學習島搬到 #all（📚 全部科目）
  const [st4, fps4] = await waitOn();
  log.push(`fps（headless，直向 820×1180）= ${fps4}`);
  assert(st4 === 'on' && await ev(`return !(${vis('isl-pool')}) && !KidsIsland3D.state().fw`), 'portrait 3D on; pool not full → no banner, no fireworks');
  await shot('island3d-portrait-820x1180');
  // 手指拖曳（iPad 直向）：從島上起手往左滑 80px → 鏡頭轉、說明卡不開（放這裡：轉過的鏡頭不影響第 3 段點島）
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const touch = (type, x, y) => cdp('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  const tm = await ev(`return KidsIsland3D.screenOf('math')`), tth0 = await ev('return KidsIsland3D.state().theta');
  await touch('touchStart', tm.x, tm.y);
  for (let i = 1; i <= 8; i++) { await touch('touchMove', tm.x - i * 10, tm.y + i * 2); await sleep(16); }
  await touch('touchEnd'); await sleep(400);
  const tafter = await ev(`return [KidsIsland3D.state().theta, document.getElementById('isl-card').hidden, KidsIsland.state().cur]`);
  assert(Math.abs(tafter[0] - tth0) > 0.2 && tafter[1] === true && !tafter[2], 'touch drag 80px rotates camera, does not open an island ' + JSON.stringify([tth0, tafter]));
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: false });

  // ---- 5. 沒有 WebGL → 平面島；分享罐滿 → SVG 煙火 ----
  POOL = { done: 2000, goal: 1000, title: '測試目標' };
  await go('/index.html?nogl#all');
  await until(ST + 'return s.dataset.i3 === "off:nowebgl"', 5000, 'fallback flag');
  await until(`return document.querySelectorAll('#isl-fw g').length > 0`, 6000, 'SVG fireworks');
  assert(await ev(`return !window.KidsIsland3D && getComputedStyle(document.getElementById('isl-svg')).display !== 'none' && !document.querySelector('canvas.i3-cv') && ${vis('isl-pool')}`), 'no WebGL → flat SVG island + banner + SVG fireworks');
  await ev(`document.querySelector('.isl-lb[data-k="math"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); return 1`); await sleep(300);
  assert(await ev(`return KidsIsland.state().cur === 'math' && !document.getElementById('isl-card').hidden`), 'flat island: click still opens card');

  // ---- 6. 減少動態效果 → 只有靜態橫幅 ----
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await go('/index.html?r=6#all');   // 2026-12-02 學習島搬到 #all（📚 全部科目）
  await waitOn();
  await until(`return ${vis('isl-pool')}`, 6000, 'banner (reduced)');
  const th = await ev('return KidsIsland3D.state().theta'); await sleep(6500);
  assert(await ev(`return !KidsIsland3D.state().fw && document.querySelectorAll('#isl-fw g').length === 0 && KidsIsland3D.state().theta === ${th}`), 'reduced motion: static banner only, no fireworks, no auto-rotate');
  const s6 = await ev(`return KidsIsland3D.screenOf('geo')`);
  await mouse('mousePressed', s6.x, s6.y); await mouse('mouseReleased', s6.x, s6.y); await sleep(120);
  assert(await ev(`return KidsIsland.state().cur === 'geo' && KidsIsland3D.state().r === 30`), 'reduced motion: camera jumps (no flight)');
  await cdp('Emulation.setEmulatedMedia', { features: [] });
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r));
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'i3-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${PD}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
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
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: INIT });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS island3d-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
