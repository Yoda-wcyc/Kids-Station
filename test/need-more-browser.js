// test/need-more-browser.js — 12-11b headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。五六年級島、12-11 16:00 台北。
//   地理、閱讀、歷史、聽力四列的「還要：…」（KidsDaily.need）三處都出現：H 首頁清單、I 學習島說明卡、P 家長頁「今天」那一行；昨天那一行照舊；375／1180 寬不破版
//   地理寫的組＝清單那一列連過去的組（nextGeo），歷史寫的話＝連過去的那一話（nextComic）
// 用法：node test/need-more-browser.js [網站資料夾]；NM_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑；NM_PD＝除錯 port
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.NM_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.NM_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
const AT = Date.UTC(2026, 11, 11, 8), CLOCK = `(() => { const OFF = ${AT} - Date.now(); const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
// 登入要在頁面載入「當下」就成立（單元頁一載入就開那一組）：網址有 authok＝已登入、authno＝有後端但沒登入；都沒有＝不動
const AUTH = `(() => { const ok = /[?&]authok=1/.test(location.search), no = /[?&]authno=1/.test(location.search); if (!ok && !no) return; let ka;
  Object.defineProperty(window, 'KidsAuth', { configurable: true, get() { return ka; }, set(v) { ka = v; try { v.configured = () => true; v.isLoggedIn = () => ok; if (ok) { v.requireLogin = () => true; v.startActivity = () => true; } } catch (e) { } } }); })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(200); };
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };
const J = x => JSON.stringify(x);
const SEED = extra => `localStorage.clear(); sessionStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); ${extra || ''}; return 1`;

const GEO = '做完〈方位〉練習第 2 組（10 題）', HIS = '看完第 1 冊第 3 話漫畫，做完後面的測驗', READ = /讀完 2 篇沒完成過的閱讀文章或成語故事（題目對 7 成以上、問答題都要寫才算）/, LN = '再聽 20 題（答錯也算，同一題今天只算 1 次）';
const DATA = `localStorage.setItem('kids_done', JSON.stringify({ geo: { m1p1: 90 } })); localStorage.setItem('kids_comic', JSON.stringify({ seen: { v1e1: 1, v1e2: 1 }, next: 'v1e3' }));
  const SM = KESyncMerge; let dd = {}; [Date.now(), Date.now() - 864e5].forEach(t => { for (let i = 0; i < 3; i++) dd = SM.ddAdd(dd, 'x', t, 'e', true); }); localStorage.setItem('kids_daily', JSON.stringify(dd))`;
async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK + AUTH });
  for (const [w, h] of [[1180, 820], [375, 812]]) {
    await size(w, h);
    // ---- H 首頁清單 ----
    await go('/index.html?authok=1'); await ev(SEED(DATA));
    await go('/index.html?authok=1#home'); await sleep(1500);
    const H = await ev(`const T = KidsDaily.today(), o = {}; ['g', 'h', 'r', 'L'].forEach(k => { const a = document.querySelector('#assist .td-r[data-key="' + k + '"]'), n = a && a.querySelector('.td-need'), r = T.rows.find(x => x.key === k);
      o[k] = { need: KidsDaily.need(r), href: r && r.href, a: a && a.getAttribute('href'), t: n ? n.textContent : '', right: a ? a.getBoundingClientRect().right : 0 }; }); return { o, vw: innerWidth, sw: document.documentElement.scrollWidth }`);
    assert(H.o.g.need === GEO && H.o.g.t === '還要：' + GEO && /u=m1&tab=prac&set=p2$/.test(H.o.g.a || ''), `H1 ${w} 首頁地理：${J(H.o.g)}`);
    assert(H.o.h.need === HIS && H.o.h.t === '還要：' + HIS && /comics\/v1e3\.html$/.test(H.o.h.a || ''), `H2 ${w} 首頁歷史：${J(H.o.h)}`);
    assert(READ.test(H.o.r.t), `H3 ${w} 首頁閱讀：${J(H.o.r)}`);
    assert(H.o.L.t === '還要：' + LN, `H4 ${w} 首頁聽力：${J(H.o.L)}`);
    assert(H.sw <= H.vw + 1 && Object.values(H.o).every(x => x.right <= H.vw + 1), `H5 ${w} 首頁不破版（${H.sw}／${H.vw}）`);
    await ev(`const a = document.querySelector('#assist .td-r[data-key="g"]'); if (a) a.scrollIntoView({ block: 'center' }); return 1`); await sleep(200); await shot('home-need-' + w);
    // ---- I 學習島說明卡 ----
    const isl = {};
    for (const k of ['geo', 'history', 'chinese', 'english']) {
      await go('/index.html?authok=1#island/g5'); await sleep(1500);
      isl[k] = await ev(`const b = document.querySelector('.i3-lb[data-k="${k}"]') || document.querySelector('.isl-lb[data-k="${k}"]'); if (!b) return null; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 1200));
        const q = [...document.querySelectorAll('.isl-quest')]; return { t: q.map(x => x.textContent.replace(/\\s+/g, ' ').trim()), right: Math.max(0, ...q.map(x => x.getBoundingClientRect().right)), vw: innerWidth }`);
      if (k === 'geo') await shot('island-geo-need-' + w);
    }
    const has = (k, s) => isl[k] && isl[k].t.some(x => typeof s === 'string' ? x.includes('（還要：' + s + '）') : s.test(x));
    assert(has('geo', GEO), `I1 ${w} 地理島說明卡：${J(isl.geo)}`);
    assert(has('history', HIS), `I2 ${w} 歷史島說明卡：${J(isl.history)}`);
    assert(has('chinese', READ), `I3 ${w} 國語島說明卡（閱讀）：${J(isl.chinese)}`);
    assert(has('english', LN), `I4 ${w} 英文港口說明卡（聽力）：${J(isl.english)}`);
    assert(Object.values(isl).every(x => x && x.right <= x.vw + 1), `I5 ${w} 說明卡不破版`);
    // ---- P 家長頁「今天」那一行 ----
    await go('/index.html?authok=1#parent/report'); await ev(`KEApp.render(); return 1`); await sleep(500);
    await ev(`if (window.pgPin1) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else if (window.pgPin) { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(700);
    const P = await ev(`const c = [...document.querySelectorAll('#dailyCard .dl-day')].map(d => { const k = d.querySelector('.dl-check'), r = k && k.getBoundingClientRect(); return { day: d.getAttribute('data-day'), t: k ? k.textContent.trim() : '', right: r ? r.right : 0 }; });
      if (c[0]) document.querySelector('#dailyCard .dl-day').scrollIntoView({ block: 'center' }); return { c, vw: innerWidth, sw: document.documentElement.scrollWidth }`);
    await sleep(200); await shot('parent-today-need-' + w);
    const T = P.c.find(x => x.day === '261211'), Y = P.c.find(x => x.day === '261210');
    assert(T && T.t.includes('地理 0/1（還要：' + GEO + '）') && T.t.includes('歷史 0/1（還要：' + HIS + '）') && READ.test(T.t) && T.t.includes('🎧 英文聽力 0/20（還要：' + LN + '）'), `P1 ${w} 今天那一行：${T && T.t}`);
    assert(Y && !/還要/.test(Y.t) && /地理 0\/1(、|$)/.test(Y.t), `P2 ${w} 昨天那一行照舊：${Y && Y.t}`);
    assert(P.sw <= P.vw + 1 && P.c.every(x => x.right <= P.vw + 1), `P3 ${w} 家長頁不破版（${P.sw}／${P.vw}）`);
  }
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'nmb-'));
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
  console.log(code ? 'need-more-browser FAILED' : 'need-more-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
