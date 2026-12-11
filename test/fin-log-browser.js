// test/fin-log-browser.js — 財商「還要」逐日紀錄（12-11c）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰會員後端、不同步）。
// 用法：node test/fin-log-browser.js [網站資料夾，預設＝正本]；FL_PS／FL_PD＝埠
//   1 首頁清單算財商那一列 → kids_daily_range.f[今天]＝當下的「還要」；2 作答財商題（rec）→ 換成當下的；3 沒登入不記；
//   4 家長頁「這一週」讀紀錄：舊的會誤報的（前天只差測驗、昨天只差漫畫）不報，兩天都只差漫畫才報
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.FL_PS || 8983, PD = +process.env.FL_PD || 9523;
const ORIGIN = `http://127.0.0.1:${PS}`;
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
// 五六年級帳號；12/08、12/09（昨天、前天）都做了財商題、那一列沒打勾；現在 f1u2 只差漫畫（kids_fin_step p）
const BASE = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))});
  localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', grade: 'G5', tracks: ['G5'], exp: ${EXP} }));
  localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('kids_notice_1214', '1');
  const SM = KESyncMerge, C = KidsDaily._core, T = SM.ddDay(Date.now()), day = k => C.shift(T, -k), at = d => Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6), 4);
  let dd = {}; for (const k of [2, 1]) for (let i = 0; i < 5; i++) dd = SM.ddAdd(dd, 'iPad', at(day(k)) + i * 1000, 'i', true);
  localStorage.setItem('kids_daily', JSON.stringify(dd)); localStorage.setItem('kids_done', JSON.stringify({ n: { f1: '1' } })); localStorage.setItem('kids_fin_step', JSON.stringify({ f1u2: 'p' }));`;
const COMIC = `KidsDaily._core.finNeed({}, { f1u2: 'p' })`, EXAM = `KidsDaily._core.finNeed({}, { f1u2: 'c' })`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; KidsAuth.api = () => Promise.reject(Object.assign(new Error('network'), { code: 'network' })); } return 1`;
const UNLOCK = async () => { await ev(HOOK); await ev(`KEApp.render(); return 1`); await sleep(300); await ev(`if (document.getElementById('pgPin1')) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(700); };
const FIN = `const c = document.getElementById('wkCard'); return c ? [...c.querySelectorAll('#wkStuck li')].map(l => l.dataset.kind + '｜' + l.textContent).filter(s => /財商/.test(s)) : null`;
const RG = `return JSON.parse(localStorage.getItem('kids_daily_range') || '{}')`;

async function run() {
  await size(1180, 820);
  // 1 首頁清單算財商那一列 → 記下今天的「還要」（只差漫畫）；練習範圍其他欄位不動
  await go('/index.html'); await ev(HOOK); await ev(BASE + `localStorage.setItem('kids_daily_range', JSON.stringify({ d: { x: 1 }, u: { y: 2 } })); return 1`);
  await go('/index.html'); await ev(HOOK); await ev(`KEApp.render(); KidsDaily.today(); return 1`); await sleep(300);
  let r = await ev(`const R = JSON.parse(localStorage.getItem('kids_daily_range')), T = KESyncMerge.ddDay(Date.now()); return { f: R.f, T, ok: R.f && R.f[T] === ${COMIC} && R.d.x === 1 && R.u.y === 2 && Object.keys(R.f).length === 1 }`);
  assert(r.ok, '首頁清單：kids_daily_range.f[今天]＝「看完漫畫…」，d／u 不動 ' + JSON.stringify(r.f));
  // 2 單元頁作答財商題（rec）→ 用當下的 kids_fin_step 蓋掉今天的（這時只差測驗）
  await go('/finance/unit.html?u=f1u2'); await ev(HOOK);
  r = await ev(`localStorage.setItem('kids_fin_step', JSON.stringify({ f1u2: 'c' })); const ok = KidsDaily.rec('finance', true, null, 0, null, { id: 'fin:f1u2', name: 'f1u2' });
    const R = JSON.parse(localStorage.getItem('kids_daily_range')), T = KESyncMerge.ddDay(Date.now()); return { rec: ok, f: R.f, ok: R.f[T] === ${EXAM} && R.d[T].finance['fin:f1u2'][0] === 1 }`);
  assert(r.rec === true && r.ok, '作答財商題：今天的紀錄換成「測驗 5 題對 4 題才算」、練習範圍照記 ' + JSON.stringify(r.f));
  // 3 沒登入不記
  await go('/index.html'); await ev(`localStorage.removeItem('kids_jwt'); localStorage.removeItem('kids_member'); localStorage.setItem('kids_fin_step', JSON.stringify({ f1u2: 'p' })); return 1`);
  await go('/index.html'); await sleep(300);
  r = await ev(`KidsDaily.today(); const R = JSON.parse(localStorage.getItem('kids_daily_range')), T = KESyncMerge.ddDay(Date.now()); return { f: R.f, ok: R.f[T] === ${EXAM} }`);
  assert(r.ok, '沒登入：首頁算清單不寫紀錄 ' + JSON.stringify(r.f));
  // 4 家長頁「這一週」讀紀錄：前天只差測驗、昨天只差漫畫 → 不報（舊的拿現在的「只差漫畫」往回推 → 誤報）；兩天都只差漫畫 → 報
  await go('/index.html'); await ev(HOOK); await ev(BASE + `localStorage.setItem('kids_daily_range', JSON.stringify({ f: { [day(2)]: ${EXAM}, [day(1)]: ${COMIC} } })); return 1`);
  await go('/index.html#parent'); await UNLOCK(); await ev(`document.querySelectorAll('details.pg').forEach(d => { d.open = d.id === 'pg-report'; }); return 1`);
  const a = await ev(FIN);
  assert(Array.isArray(a) && a.length === 0, '家長頁：前天只差測驗、昨天只差漫畫 → 財商不報 ' + JSON.stringify(a));
  await ev(`const C = KidsDaily._core, T = KESyncMerge.ddDay(Date.now()); localStorage.setItem('kids_daily_range', JSON.stringify({ f: { [C.shift(T, -2)]: ${COMIC}, [C.shift(T, -1)]: ${COMIC} } })); KEApp.render(); return 1`); await sleep(400);
  await ev(`document.querySelectorAll('details.pg').forEach(d => { d.open = d.id === 'pg-report'; }); return 1`);
  const b = await ev(FIN);
  // 5 12-11e 單元頁看完漫畫（finance.js finStep 'c'）也記：只差漫畫 → 看完 → 今天換成「測驗…」；測驗及格過（p）再看完漫畫＝完成 → 換成下一個單元的「看完漫畫＋測驗…」（舊版停在舊的）
  const END = `const fr = document.querySelector('.fi-frame'); for (let i = 0; i < 80 && !(fr && fr.contentWindow && fr.contentWindow.document.readyState === 'complete'); i++) await new Promise(r => setTimeout(r, 100));
    fr.contentWindow.eval("parent.postMessage({ finComic: 'f1u2', k: 'end' }, location.origin)"); await new Promise(r => setTimeout(r, 400));
    const R = JSON.parse(localStorage.getItem('kids_daily_range') || '{}'), T = KESyncMerge.ddDay(Date.now()); return { f: R.f && R.f[T], st: localStorage.getItem('kids_fin_step'), msg: (document.getElementById('fi-st') || {}).textContent || '' }`;
  for (const [st, want, name] of [[{}, EXAM, '沒做過 → 看完漫畫 → 「測驗 5 題…」'], [{ f1u2: 'p' }, `KidsDaily._core.finNeed({}, {})`, '測驗及格過 → 看完漫畫＝完成 → 「看完漫畫＋測驗…才算 1 單元」']]) {
    await go('/index.html'); await ev(HOOK); await ev(BASE + `localStorage.setItem('kids_fin_step', ${JSON.stringify(JSON.stringify(st))}); localStorage.setItem('kids_daily_range', JSON.stringify({ f: { [T]: C.finNeed({}, ${JSON.stringify(st)}) } })); return 1`);
    await go('/finance/unit.html?u=f1u2'); await ev(HOOK);
    const w = await ev(`return ${want}`), e = await ev(END);
    assert(e.f === w, '單元頁 ' + name + ' ' + JSON.stringify(e));
  }
  assert(Array.isArray(b) && b.length === 1 && /^need｜財商連續 2 天（\d\d\/\d\d～\d\d\/\d\d）有作答.*看完漫畫（最後一格按「看完了 ✓」）/.test(b[0]), '家長頁：兩天都只差漫畫 → 報 ' + JSON.stringify(b));
  assert(!errors.length, 'JS 錯誤 0 ' + errors.join(' | '));
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r));
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'fl-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${PD}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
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
    if (!code) console.log('PASS fin-log-browser'); process.exit(code);
  }
})();
