// test/jh-release-browser.js — 國文一冊一冊開（12-04 Yoda 核可：先開翰林七上，同日四冊全開）：照原始檔、不帶 ?preview=1，headless Chrome 820 與 375 寬各跑一次
// ① 科目頁國文：國一島只有七上七下、國二島只有八上八下（三座年級島）；jh.html 冊列表四冊都在 ② 七下、八上單元直接打網址打得開 ③ 七上〈論語選〉打開、練習一輪做完有分數
// ④「這冊還沒開放」：四冊都開了沒有真的例子 → 測試伺服器回傳時把七下改成 ready:false（只在這段、不改檔案）。全程 JS 例外 0。
// 用法：node test/jh-release-browser.js；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn, spawnSync } = require('child_process');
const SITE = path.resolve(__dirname, '..'), CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = 0, sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
let ORIGIN = 'http://127.0.0.1', CLOSE7B = false;   // CLOSE7B：模擬七下還沒開（catalog 與 j1 登記檔回傳時改 ready:false）
const FAKE = { '/chinese/jh/data/catalog.js': ["name: '七下', ready: true,", "name: '七下', ready: false,"], '/grades/j1-chinese.js': ["key: 'hl7b', ready: true,", "key: 'hl7b', ready: false,"] };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } if (CLOSE7B && FAKE[p]) { const s = b.toString('utf8'); if (!s.includes(FAKE[p][0])) { res.writeHead(500); return res.end('fake miss'); } b = Buffer.from(s.replace(FAKE[p][0], FAKE[p][1])); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const LOGIN = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(400); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); await ev(LOGIN); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function tap(sel) {
  const c = await ev(`const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`); if (!c) throw new Error('no ' + sel);
  for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x: Math.round(c[0]), y: Math.round(c[1]), button: 'left', clickCount: 1 }); await sleep(60);
}
const NOSCROLL = `return document.documentElement.scrollWidth <= innerWidth + 1`;

async function run(w, h) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150);
  // 不指定版本（照 108 課綱）＋國一檢視
  await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'J1', gview: 'J1' })); return 1`);
  await go('/index.html?r=' + w + '#s/chinese/practice'); await sleep(300);
  const BOOKS = `return [...document.querySelectorAll('#tab-body details.book summary')].map(e => e.textContent).filter(t => /📙/.test(t))`;
  const home = await ev(BOOKS);   // 12-04 三座年級島：國一島只看到七上、七下；八上、八下在國二島
  assert(home.length === 2 && ['七上（翰林）', '七下（翰林）'].every((x, i) => home[i].startsWith('📙 國文 ' + x)), w + ' 國一島科目頁國文（不指定版本）：只有七上、七下 ' + JSON.stringify(home));
  await ev(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'J1', gview: 'J2' })); return 1`);
  await go('/index.html?r=' + w + 'g8#s/chinese/practice'); await sleep(300);
  const home8 = await ev(BOOKS);
  assert(home8.length === 2 && ['八上（康軒）', '八下（康軒）'].every((x, i) => home8[i].startsWith('📙 國文 ' + x)), w + ' 國二島科目頁國文（不指定版本）：只有八上、八下 ' + JSON.stringify(home8));
  await ev(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'J1', gview: 'J1' })); return 1`);
  await go('/chinese/jh/jh.html');
  const L = await ev(`return { keys: [...document.querySelectorAll('.jc-book')].map(d => d.dataset.key), txt: document.body.textContent }`);
  assert(L.keys.join() === 'hl7a,hl7b,kh8a,kh8b' && /七下/.test(L.txt) && /八上/.test(L.txt) && /八下/.test(L.txt), w + ' jh.html 冊列表：四冊都在 ' + JSON.stringify(L.keys));
  assert(await ev(NOSCROLL), w + ' 冊列表不左右捲');
  // 七下、八上單元直接打網址 → 打得開
  const OPEN = `const e = document.getElementById('jh-notopen'); return { notopen: !!e, h1: (document.querySelector('h1') || {}).textContent, art: !!document.getElementById('art'), tabs: !!document.querySelector('.jc-tabs') }`;
  for (const u of ['hl-g7b-u7', 'kh-g8a-u7']) {
    await go('/chinese/jh/jh.html?u=' + u);
    const O = await ev(OPEN);
    assert(!O.notopen && !/還沒開放/.test(O.h1) && (O.art || O.tabs), w + ' ' + u + ' 直接開 → 有課文／分頁 ' + JSON.stringify(O));
  }
  // 模擬七下還沒開（伺服器改回傳，不改檔案）→ 冊列表沒有七下、直接開七下單元 → 這冊還沒開放
  CLOSE7B = true;
  try {
    await go('/chinese/jh/jh.html');
    assert((await ev(`return [...document.querySelectorAll('.jc-book')].map(d => d.dataset.key).join()`)) === 'hl7a,kh8a,kh8b', w + ' 模擬七下沒開：冊列表沒有七下');
    await go('/chinese/jh/jh.html?u=hl-g7b-u7');
    const N = await ev(`const e = document.getElementById('jh-notopen'); return { msg: e && e.textContent, h1: (document.querySelector('h1') || {}).textContent, art: !!document.getElementById('art'), tabs: !!document.querySelector('.jc-tabs') }`);
    assert(N.msg && /還沒開放/.test(N.h1) && !N.art && !N.tabs, w + ' 模擬七下沒開：〈五柳先生傳〉直接開 → 這冊還沒開放、沒有課文和分頁 ' + JSON.stringify(N));
    assert(await ev(NOSCROLL), w + ' 還沒開放頁不左右捲');
  } finally { CLOSE7B = false; }
  // 七上〈論語選〉：打開、練習一輪做完
  await go('/chinese/jh/jh.html?u=hl-g7a-u4&tab=prac');
  assert(await ev(`return document.querySelectorAll('#art, [data-j="start"]').length > 0 && !document.getElementById('jh-notopen')`), w + ' 七上〈論語選〉打開');
  await tap('[data-j="start"]');
  const n = await ev('return JCPage.state().items.length');
  for (let i = 0; i < n; i++) {
    const it = await ev(`const it = JCPage.state().items[${i}]; return { order: it.mc.type === 'order', a: it.mc.a, n: it.mc.type === 'order' ? it.mc.items.length : 0 }`);
    if (it.order) { for (let k = 0; k < it.n; k++) await tap(`#jq${i} [data-qk="oPick"][data-v="${k}"]`); await tap(`#jq${i} [data-qk="oCheck"]`); }
    else await tap(`#jq${i} [data-pick="${it.a}"]`);
  }
  await sleep(200);
  const R = await ev(`const r = document.getElementById('jc-result'); return { pct: r && r.dataset.pct, best: (JSON.parse(localStorage.getItem('kids_jh_zh') || '{}').u || {})['hl-g7a-u4'] }`);
  assert(n === 15 && R.pct === '100' && R.best && R.best.best === 100, w + ' 七上練習一輪 15 題做完 → 100%、有記進度 ' + JSON.stringify(R));
  assert(await ev(NOSCROLL), w + ' 練習結果不左右捲');
}

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'jcr-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 300)); });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await run(820, 1180); await run(375, 812);
    assert(!errors.length, 'no JS exceptions ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'jh-release-browser FAILED' : 'jh-release-browser OK (' + log.length + ' checks)');
  try { ws && ws.close(); } catch (e) { }
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
