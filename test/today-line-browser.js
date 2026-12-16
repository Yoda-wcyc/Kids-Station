// test/today-line-browser.js — 12-09a headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。五六年級島、12-09 16:00 台北。
//   G 每日地理：清單的連結帶 &set=，點過去直接開那一組（練習第 2 組／單元測驗）；參數錯、沒登入、章節鎖住 → 跟沒帶 set 一樣（停在分頁、不跳登入框、不蓋鎖卡）
//   P 家長頁「今天」那一行：英文 30/30（還要：單字 12 題）、財商 0/1（還要：看完漫畫…）；昨天那一行照舊；375／1180 寬不破版
//   F 學習島財商說明卡第一個入口＝KidsDaily.finNext()（做到一半的 → 沒做過的 → 做過 1 次的；都做完＝財商首頁）＝清單財商那一列
// 用法：node test/today-line-browser.js [網站資料夾]；TL_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑；TL_PD＝除錯 port
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.TL_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.TL_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
const AT = Date.UTC(2026, 11, 9, 8), CLOCK = `(() => { const OFF = ${AT} - Date.now(); const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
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
// 單元頁現在的樣子：哪個分頁、有沒有一輪在跑（哪一組）、第 1 題有沒有出來、有沒有鎖卡／登入框
const PAGE = `const R = window.GeoPage && GeoPage.run(), sel = [...document.querySelectorAll('#tabs [role=tab]')].filter(b => b.getAttribute('aria-selected') === 'true').map(b => b.id);
  return { tab: sel.join(), run: R ? R.mode + (R.g || '') : null, q: !!document.getElementById('g-card'), gate: !!document.getElementById('kl-gate'), modal: !!document.querySelector('.ka-modal') }`;
const geoAt = async q => { await go('/geo/unit.html?' + q); return ev(PAGE); };

async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK + AUTH });
  await size(1180, 820);
  // ---- G 地理 ----
  await go('/index.html?authok=1'); await ev(SEED(`localStorage.setItem('kids_done', JSON.stringify({ geo: { m1p1: 90 } }))`));
  await go('/index.html?authok=1#home'); await sleep(1500);
  const g1 = await ev(`const g = KidsDaily.today().rows.find(r => r.key === 'g'), a = document.querySelector('#assist .td-r[data-key="g"]'); return { href: g && g.href, row: a && a.getAttribute('href') }`);
  assert(g1.href === 'geo/unit.html?u=m1&tab=prac&set=p2' && /u=m1&tab=prac&set=p2$/.test(g1.row || ''), 'G1 m1 第 1 組過關：清單、首頁那一列連到 m1 練習第 2 組 ' + J(g1));
  const p2 = await geoAt('u=m1&tab=prac&set=p2&authok=1'); await shot('geo-set-p2-1180');
  assert(p2.tab === 'tab-prac' && p2.run === 'prac2' && p2.q && !p2.gate && !p2.modal, 'G2 點過去：直接開練習第 2 組、第 1 題出來了 ' + J(p2));
  const t = await geoAt('u=m1&tab=exam&set=t&authok=1');
  assert(t.tab === 'tab-exam' && t.run === 'test' && t.q, 'G3 set=t：直接開單元測驗 ' + J(t));
  const plain = await geoAt('u=m1&tab=prac&authok=1');
  assert(plain.tab === 'tab-prac' && plain.run === null && !plain.gate, 'G4 沒帶 set＝以前的樣子（練習分頁、沒開始） ' + J(plain));
  const bad = [await geoAt('u=m1&tab=prac&set=p9&authok=1'), await geoAt('u=m1&tab=prac&set=x&authok=1'), await geoAt('u=m1&tab=prac&set=&authok=1')];
  assert(bad.every(x => J(x) === J(plain)), 'G5 set 參數錯（p9／x／空）＝跟沒帶一樣、沒出錯 ' + J(bad));
  const no = await geoAt('u=m1&tab=prac&set=p2&authno=1');
  assert(no.run === null && !no.modal && no.tab === 'tab-prac', 'G6 沒登入：不開、不跳登入框 ' + J(no));
  // 章節鎖：m1 練滿 2 次（kids_done.n.gm 第 1 格＝2）→ 練習鎖住
  await ev(SEED(`localStorage.setItem('kids_done', JSON.stringify({ geo: { m1p1: 90 }, n: { gm: '2' } }))`));
  const lk = await geoAt('u=m1&tab=prac&set=p2&authok=1'), lkPlain = await geoAt('u=m1&tab=prac&authok=1'), locked = await ev(`return KidsLock.isLocked('geo:m1')`);
  assert(locked && J(lk) === J(lkPlain) && lk.run === null && !lk.gate, 'G7 練習被章節鎖鎖住：跟沒帶 set 一樣（不開、不蓋鎖卡） ' + J({ locked, lk, lkPlain }));
  const lkT = await geoAt('u=m1&tab=exam&set=t&authok=1');
  assert(lkT.run === 'test', 'G8 鎖住的單元測驗照樣能直接開（鎖只擋練習，同原本） ' + J(lkT));

  // ---- P 家長頁「今天」那一行 ----
  await go('/index.html?authok=1');
  await ev(SEED(`const SM = KESyncMerge; let dd = {}; [Date.now(), Date.now() - 864e5].forEach(t => { for (let i = 0; i < 30; i++) dd = SM.ddAdd(dd, 'x', t, 'e', true); for (let i = 0; i < 8; i++) dd = SM.ddAdd(dd, 'x', t, 'd', true); for (let i = 0; i < 11; i++) { dd = SM.ddAdd(dd, 'x', t, 'j', true); dd = SM.ddAdd(dd, 'x', t, 'p', true); } });
    localStorage.setItem('kids_daily', JSON.stringify(dd)); localStorage.setItem('kids_fin_step', JSON.stringify({ f1u1: 'p' }))`));
  const lines = async () => { await go('/index.html?authok=1#parent/report'); await ev(`KEApp.render(); return 1`); await sleep(500);
    await ev(`if (window.pgPin1) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else if (window.pgPin) { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(700);
    return ev(`const c = [...document.querySelectorAll('#dailyCard .dl-day')].map(d => { const k = d.querySelector('.dl-check'), r = k && k.getBoundingClientRect(); return { day: d.getAttribute('data-day'), t: k ? k.textContent.trim() : '', right: r ? r.right : 0 }; });
      if (c[0]) document.querySelector('#dailyCard .dl-day').scrollIntoView({ block: 'center' }); return { c, vw: innerWidth, sw: document.documentElement.scrollWidth }`); };
  for (const [w, h] of [[1180, 820], [375, 812]]) {
    await size(w, h); const L = await lines(); await sleep(200); await shot('parent-today-' + w);
    const T = L.c.find(x => x.day === '261209'), Y = L.c.find(x => x.day === '261208');
    assert(T && /英文 30\/30（還要：單字 12 題）/.test(T.t) && /財商 0\/1（還要：看完漫畫（最後一格按「看完了 ✓」））/.test(T.t), `P1 ${w} 今天那一行寫還要什麼：${T && T.t}`);
    assert(Y && !/還要/.test(Y.t) && /英文 30\/30（單字 8\/20、句型 11\/5 ✓、片語 11\/5 ✓）/.test(Y.t) && /財商 0\/1$/.test(Y.t), `P2 ${w} 昨天那一行照舊：${Y && Y.t}`);
    assert(L.sw <= L.vw + 1 && L.c.every(x => x.right <= L.vw + 1), `P3 ${w} 不破版（scrollWidth ${L.sw}／${L.vw}，今天那一行右緣 ${T && Math.round(T.right)}）`);
  }
  await size(1180, 820);

  // ---- F 學習島財商說明卡第一個入口 ----
  const ALL2 = `const K = KidsDaily._core; let d = {}; K.FIN_UNITS.forEach(id => { d = K.finAdd(K.finAdd(d, id), id); }); localStorage.setItem('kids_done', JSON.stringify(d))`;
  const cases = [['沒做過', '', 'finance/unit.html?u=f1u1'], ['f1u1 做過 1 次', `localStorage.setItem('kids_done', JSON.stringify({ n: { f1: '1' } }))`, 'finance/unit.html?u=f1u2'],
    ['f2u3 只差測驗', `localStorage.setItem('kids_fin_step', JSON.stringify({ f2u3: 'c' }))`, 'finance/unit.html?u=f2u3&tab=exam'], ['20 單元都做滿 2 次', ALL2, 'finance/index.html']];
  for (const [name, extra, want] of cases) {
    await go('/index.html?authok=1'); await ev(SEED(extra));
    await go('/index.html?authok=1#island/g5'); await sleep(1800);
    const r = await ev(`const b = document.querySelector('.i3-lb[data-k="finance"]') || document.querySelector('.isl-lb[data-k="finance"]'); if (!b) return null; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 1200));
      const a = document.querySelector('#isl-card .isl-acts a') || document.querySelector('.isl-acts a'), k = KidsDaily.today().rows.find(r => r.key === 'k');
      return { href: a && a.getAttribute('href'), txt: a && a.textContent.replace(/\\s+/g, ' ').trim(), next: KidsDaily.finNext(), row: k ? k.href : null }`);
    assert(r && r.href === want && r.href === r.next && (r.row === null || r.row === want), `F ${name}：說明卡第一個入口＝${want}（＝finNext、＝清單那一列） ${J(r)}`);
    if (name === 'f1u1 做過 1 次') await shot('island-finance-next-1180');
  }
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'tlb-'));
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
  console.log(code ? 'today-line-browser FAILED' : 'today-line-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
