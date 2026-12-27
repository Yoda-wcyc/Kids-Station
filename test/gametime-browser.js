// test/gametime-browser.js — 🎮 用學習幣買遊戲時間（gametime.js，2026-12-03）headless Chrome 實測（CDP；本機靜態伺服器＋假 GAS、擋掉所有外連）。改自 test/island3d-browser.js。
// 用法：node test/gametime-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 GT_PS／GT_PD 換 port
//   三個遊戲（勇者島、方塊世界、小朋友鎮）× status 三種（有時間／沒時間／今天上限）× iPad 直向 820×1180、橫向 1180×820：
//   - 有時間：右上角計時膠囊、沒有擋住
//   - 沒時間：全螢幕擋住、1～4 包按鈕（照 status 的匯率）、回學習島；按鈕 ≥ 44px、整張卡都在畫面內
//   - 上限：「今天的遊戲時間用完了，明天再來」、沒有買的按鈕
//   另外：沒時間 → 按「用 15 幣買 5 分鐘」→ 確認 → 連點兩下「確定買」→ 假 GAS 只收到 1 次 gameTimeBuy（帶 reqId）→ 膠囊出現
//   後端沒部署（gameTime* 一律 bad_request）→ 不擋、沒膠囊；全程 0 個 JS 錯誤
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.GT_PS || 0, PD = +process.env.GT_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
const ST = o => Object.assign({ ok: true, enabled: true, balanceSec: 600, todayUsedSec: 0, dailyCapSec: 3600, bonusGrantedToday: false, secPerCoin: 20, blockSec: 300, blockCoins: 15, coinBalance: 100 }, o);
const MODES = { has: ST({ balanceSec: 725 }), empty: ST({ balanceSec: 0, coinBalance: 40 }), cap: ST({ balanceSec: 900, todayUsedSec: 3600 }) };
let MODE = 'has', DEPLOYED = true; const calls = [];
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN);
  if (u.pathname === '/__gas/') {   // 假 GAS：只認 gameTime*；其他一律 bad_request（跟真的 GAS 不認得的 action 一樣）
    let body = ''; req.on('data', c => { body += c; }); req.on('end', () => {
      let j = {}; try { j = JSON.parse(body); } catch (e) { }
      const a = j.action; let out = { ok: false, error: 'bad_request' };
      if (/^gameTime/.test(a)) calls.push({ a, sec: j.sec, blocks: j.blocks, reqId: j.reqId, playId: j.playId, game: j.game });
      if (DEPLOYED && a === 'gameTimeStatus') out = MODES[MODE];
      else if (DEPLOYED && a === 'gameTimeUse') out = Object.assign({}, MODES[MODE], { lock: 'none', countedSec: j.sec });
      else if (DEPLOYED && a === 'gameTimeBuy') { MODES.empty = ST({ balanceSec: 300 * j.blocks, coinBalance: 40 - 15 * j.blocks }); out = Object.assign({}, MODES.empty, { reason: 'bought' }); }
      const send = () => { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(out)); };
      if (a === 'gameTimeBuy') setTimeout(send, 400); else send();   // 買的時候慢一點，才測得到連點
    });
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
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 120 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(300); }
async function until(expr, ms, what) { const t = Date.now(); for (;;) { const v = await ev(expr); if (v) return v; if (Date.now() - t > ms) throw new Error('timeout: ' + what); await sleep(150); } }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + path.join(SHOTS, name + '.png')); }
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
const JWT = 'h.' + b64({ sub: 'TESTKID', exp: 9999999999 }) + '.s';   // 假票：只有測試用的 sub（不是真的孩子資料）
// 每一頁開頭：假 GAS 網址（kids-auth.js 只在 127.0.0.1 接受）、假登入；網址有 out 就是沒登入
const INIT = () => `window.__KIDS_TEST_GAS_URL = '${ORIGIN}/__gas/';
try { if (/[?&]out/.test(location.search)) { localStorage.removeItem('kids_jwt'); } else { localStorage.setItem('kids_jwt', '${JWT}'); } localStorage.removeItem('kids_gt_status'); localStorage.removeItem('kids_gt_queue'); } catch (e) {}`;
const GAMES = [['hero-island', '/game/hero-island/index.html'], ['hero-world', '/game/hero-world/index.html'], ['kids-town', '/game/kids-town/index.html']];
const SIZES = [[820, 1180, 'portrait'], [1180, 820, 'landscape']];
async function ipad(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); }
// 擋住畫面：按鈕都 ≥ 44px、都在畫面內、卡片沒被切掉
const LAYOUT = `const b = document.querySelector('.gt-block'), c = b && b.querySelector('.gt-card'); if (!b || !c) return null;
  const vw = innerWidth, vh = innerHeight, r = c.getBoundingClientRect(), btn = [...c.querySelectorAll('.gt-b')].map(e => e.getBoundingClientRect());
  return { text: c.innerText, packs: c.querySelectorAll('[data-gt="ask"]').length, home: !!c.querySelector('a.gt-b[href*="index.html#island"]'), minH: Math.min(...btn.map(x => x.height)), minW: Math.min(...btn.map(x => x.width)),
    inView: r.top >= 0 && r.left >= 0 && r.bottom <= vh + 0.5 && r.right <= vw + 0.5 && btn.every(x => x.top >= 0 && x.bottom <= vh + 0.5 && x.left >= 0 && x.right <= vw + 0.5), cover: getComputedStyle(b).position === 'fixed' && b.getBoundingClientRect().width >= vw - 1, font: parseFloat(getComputedStyle(c.querySelector('.gt-t')).fontSize) };`;
const PILL = `const p = document.querySelector('.gt-pill'); return p && !p.hidden && getComputedStyle(p).display !== 'none' ? (r => ({ t: p.textContent, top: r.top, right: innerWidth - r.right, h: r.height, fs: parseFloat(getComputedStyle(p).fontSize) }))(p.getBoundingClientRect()) : null`;

async function run() {
  for (const [w, h, o] of SIZES) {
    await ipad(w, h);
    for (const [g, url] of GAMES) {
      // 有時間：膠囊、沒擋
      MODE = 'has'; await go(url + '?m=has');
      const pl = await until(PILL, 12000, g + ' pill');
      assert(/^🎮 1[12]:\d\d$/.test(pl.t) && pl.top >= 0 && pl.right >= 0 && pl.fs >= 18 && !(await ev(`return !!document.querySelector('.gt-block')`)), `${g} ${o} 有時間：右上角膠囊「${pl.t}」、沒擋住`);
      await sleep(g === 'hero-island' ? 300 : 1500);
      await shot(`gt-${g}-${o}-has`);
      // 沒時間：擋住＋1～4 包
      MODE = 'empty'; MODES.empty = ST({ balanceSec: 0, coinBalance: 40 }); await go(url + '?m=empty');
      let L = await until(LAYOUT, 12000, g + ' block');
      assert(L.cover && L.packs === 4 && L.home && /用學習幣換遊戲時間/.test(L.text) && /學習幣 40 枚/.test(L.text) && /用 15 幣買 5 分/.test(L.text) && /用 60 幣買 20 分/.test(L.text), `${g} ${o} 沒時間：全螢幕擋住、4 種包、回學習島`);
      assert(L.minH >= 44 && L.minW >= 44 && L.inView && L.font >= 22, `${g} ${o} 按鈕 ≥ 44px（最小 ${Math.round(L.minW)}×${Math.round(L.minH)}）、整張卡在畫面內、標題 ${L.font}px`);
      assert(await ev(`return [...document.querySelectorAll('[data-gt="ask"]')].map(b => b.disabled).join()`) === 'false,false,true,true', `${g} ${o} 學習幣 40：買得起 1、2 包，3、4 包按不了`);
      await shot(`gt-${g}-${o}-empty`);
      if (o === 'portrait') {
        // 買：確認一步、連點只送一次、帶 reqId
        const n0 = calls.filter(c => c.a === 'gameTimeBuy').length;
        await ev(`document.querySelector('[data-gt="ask"][data-n="1"]').click(); return 1`); await sleep(100);
        L = await ev(LAYOUT); assert(/要用 15 幣買 5 分嗎/.test(L.text) && L.inView, `${g} 按「用 15 幣買 5 分」→ 先問確定`);
        await shot(`gt-${g}-${o}-confirm`);
        await ev(`const y = document.querySelector('[data-gt="yes"]'); y.click(); y.click(); setTimeout(() => { const z = document.querySelector('[data-gt="yes"]'); if (z) z.click(); }, 50); return 1`);
        await until(PILL, 12000, g + ' pill after buy').catch(async e => { throw new Error(e.message + ' state=' + JSON.stringify(await ev(`const s = KidsGameTime._ctl().state(); return { mode: s.mode, busy: s.busy, confirm: s.confirm, msg: s.msg, offline: s.offline }`)) + ' buys=' + JSON.stringify(calls.filter(c => c.a === 'gameTimeBuy').slice(n0))); });
        const buys = calls.filter(c => c.a === 'gameTimeBuy').slice(n0);
        assert(buys.length === 1 && buys[0].blocks === 1 && /^gt-[A-Za-z0-9:_.-]{3,77}$/.test(buys[0].reqId), `${g} 連點兩三下只買 1 次（reqId ${buys[0] && buys[0].reqId.slice(0, 12)}…）→ 膠囊出現`);
      }
      // 上限：明天再來、不能買
      MODE = 'cap'; await go(url + '?m=cap');
      L = await until(LAYOUT, 12000, g + ' cap');
      assert(L.cover && L.packs === 0 && L.home && /今天的遊戲時間用完了，明天再來/.test(L.text) && L.inView && L.minH >= 44, `${g} ${o} 上限：明天再來、沒有買的按鈕`);
      await shot(`gt-${g}-${o}-cap`);
    }
  }
  // 回報：可見才算、30 秒一次（只抽方塊世界，真的等 31 秒）
  await ipad(1180, 820); MODE = 'has'; await go('/game/hero-world/index.html?m=use');
  await until(PILL, 12000, 'pill'); const u0 = calls.filter(c => c.a === 'gameTimeUse').length;
  await sleep(31500);
  const uses = calls.filter(c => c.a === 'gameTimeUse').slice(u0);
  assert(uses.length === 1 && uses[0].sec === 30 && uses[0].game === 'hero-world' && /^p-/.test(uses[0].playId), '方塊世界：玩 30 秒回報 1 次 gameTimeUse（sec 30、game、playId）');
  // 家長關掉收費（enabled=false）：不擋、沒膠囊，但照樣每 30 秒回報（後端只記秒數）
  MODES.off = ST({ enabled: false, balanceSec: 0 }); MODE = 'off'; await go('/game/kids-town/index.html?m=off');
  await until(`const c = KidsGameTime._ctl(); return c && c.state().mode === 'free'`, 12000, 'free mode');
  const f0 = calls.filter(c => c.a === 'gameTimeUse').length;
  await sleep(31500);
  const fu = calls.filter(c => c.a === 'gameTimeUse').slice(f0);
  assert(!(await ev(`return !!document.querySelector('.gt-block')`)) && !(await ev(PILL)) && fu.length === 1 && fu[0].sec === 30 && fu[0].game === 'kids-town', '小朋友鎮 停收費：不擋、沒膠囊，玩 30 秒照樣回報 1 次 gameTimeUse（sec 30）');
  await shot('gt-kids-town-landscape-free');
  // 名稱不再有「（試玩）」：小朋友鎮頁標題、首頁遊樂園入口
  assert(!/試玩/.test(await ev('return document.title + document.body.innerText')), '小朋友鎮頁面沒有「試玩」');
  MODE = 'has'; await go('/index.html#home');
  const park = await until(`const d = document.querySelector('#hc-park'); if (!d) return null; d.open = true; const a = [...d.querySelectorAll('a')].find(x => /kids-town/.test(x.getAttribute('href') || '')); return a ? a.innerText || a.textContent : null`, 12000, 'park link');
  assert(/小朋友鎮/.test(park) && !/試玩/.test(park) && !/小朋友鎮（試玩）/.test(await ev('return document.body.innerHTML')), `首頁遊樂園入口「${park.replace(/\s+/g, ' ').trim()}」沒有（試玩）`);
  // 家長區卡片：停收費時照樣看得到今天玩了幾分；每日清單送幾分照後端 dailyBonusSec
  MODES.off = ST({ enabled: false, balanceSec: 0, todayUsedSec: 180, dailyBonusSec: 900 }); MODE = 'off';
  const pt = await until(`let d = document.getElementById('gtTest'); if (!d) { d = document.createElement('div'); d.id = 'gtTest'; d.innerHTML = KidsGameTime.parentHtml(); document.body.appendChild(d); KidsGameTime.bindParent(d); } const m = d.querySelector('#gtMore'); if (m) m.open = true; const t = d.querySelector('#gtBody').innerText; return /今天已玩/.test(t) ? t : null`, 12000, 'parent card');
  assert(/今天已玩 3 分/.test(pt) && /不收費/.test(pt) && /做完當天的清單，再送 15 分/.test(pt), '家長區：停收費顯示「今天已玩 3 分（現在不收費…）」、每日清單送 15 分（照 dailyBonusSec 900）');
  MODE = 'has';
  // 沒登入：跟全站一樣先登入
  await go('/game/kids-town/index.html?out=1');
  let L = await until(LAYOUT, 12000, 'login block');
  assert(/要先登入，才可以開始玩遊戲喔/.test(L.text) && L.packs === 0 && L.minH >= 44, '沒登入：擋住、去登入／回學習島');
  await shot('gt-kids-town-landscape-login');
  // 後端沒部署：不擋、沒膠囊
  DEPLOYED = false;
  for (const [g, url] of GAMES) {
    await go(url + '?m=nodeploy'); await sleep(1500);
    assert(await ev(`return !document.querySelector('.gt-block') && (!document.querySelector('.gt-pill') || document.querySelector('.gt-pill').hidden)`), `${g} 後端沒部署（bad_request）→ fail-open：不擋、沒膠囊`);
  }
  DEPLOYED = true;
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'gt-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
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
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT|ERR_BLOCKED/.test(d.params.entry.text) && !/\/favicon\.ico$/.test(d.params.entry.url || '')) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: INIT() });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS gametime-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } chrome.kill(); srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
