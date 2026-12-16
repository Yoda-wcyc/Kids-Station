// test/geo-next-browser.js — 每日清單地理「永遠在練比例尺」（12-08a）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// 情境（五六年級島、12-08 16:00 台北，地理每天 1 組）：方位 m1、比例尺 m2 四組都 90 分，但比例尺第 5 題一直答錯（kids_geo_q 0、錯題本答錯 5 次）；
//   經緯度 m3 第 1 組前天做過 70 分（3 題答錯、在錯題本，其他 7 題學會了）。
//   ① 清單、小助理、島卡的地理入口＝經緯度 m3（舊版：比例尺 m2，後面的單元輪不到）。
//   ② 照連結做 m3 第 1 組，那 3 題又答錯（7 / 10，這一輪沒答對任何新題）→ 今天地理 1 / 1 打勾（舊版：不算、還說沒做完）；
//      同一組馬上再做一次一樣的答案 → 不再多算（那 3 題累計答錯 2 次＝做過 2 次）；答錯的 3 題在地理錯題本、錯題練習載得到。
//   ③ 72 組都 ≥ 80 → 入口＝地理首頁、地理那一列算達成（舊版：kids_geo_q 是空的 → 連 m1、不算達成）。
//   ⑤ 12-10f &set= 只自動開一次：開完網址就拿掉 set=；做完停在結果畫面重新整理 → 不再自動開同一組（不再多回報「開始練習」）。
//   ④ 地圖技能卡片順序與編號：1. 方位 2. 經緯度 3. 等高線與地形圖 4. 圖例與地圖種類 5. 比例尺（id 不變，比例尺卡片小字照舊讀 m2 的分數）。
// iPad 橫 1180×820。用法：node test/geo-next-browser.js [網站資料夾]；GN_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑；GN_PD＝除錯 port
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.GN_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.GN_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
const AT = Date.UTC(2026, 11, 8, 8), CLOCK = `(() => { const OFF = ${AT} - Date.now(); const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); await ev(HOOK); }
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };
const BASE = `localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));`;
// W＝m3 第 1 組要答錯的 3 題（題型 mc／tap，在頁面上挑）
const SEED = W => `${BASE}
  const ids = (u, s) => Array.from({ length: 10 }, (_, i) => u + '-' + (s === 't' ? 't' + String(i + 1).padStart(2, '0') : 'p' + String((s.charAt(1) - 1) * 10 + i + 1).padStart(2, '0')));
  const geo = {}, q = {}, mk = {}, T2 = Date.now() - 2 * 864e5, T1 = Date.now() - 864e5;
  ['m1', 'm2'].forEach(u => ['p1', 'p2', 'p3', 't'].forEach(s => { geo[u + s] = 90; ids(u, s).forEach(id => { q[id] = 2; }); }));
  q['m2-p05'] = 0; mk['m2-p05'] = { c: 0, w: 5, t: T1, u: T1, p: { ty: 'mc', s: '比例尺' } };
  geo.m3p1 = 70; ids('m3', 'p1').forEach(id => { q[id] = ${JSON.stringify(W)}.indexOf(id) >= 0 ? 0 : 2; }); ${JSON.stringify(W)}.forEach(id => { mk[id] = { c: 0, w: 1, t: T2, u: T2, p: { ty: 'mc', s: '經緯度' } }; });
  localStorage.setItem('kids_done', JSON.stringify({ geo })); localStorage.setItem('kids_geo_q', JSON.stringify(q)); localStorage.setItem('kids_mistakes', JSON.stringify({ geo: mk })); return 1`;
const TODAY = `const t = KidsDaily.today(), g = t.rows.find(r => r.key === 'g'); return g && { n: g.n, goal: g.goal, done: g.done, full: !!g.full, href: g.href }`;
const ROW_G = `const r = document.querySelector('#assist .td-r[data-key="g"]'); return r && { cls: r.className, href: r.getAttribute('href'), txt: r.textContent.replace(/\\s+/g, ' ').trim() }`;
const CARD = `const b = document.querySelector('.i3-lb[data-k="geo"]') || document.querySelector('.isl-lb[data-k="geo"]'); if (!b) return null; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 1200));
  return [...document.querySelectorAll('.isl-quest')].map(q => ({ done: q.classList.contains('done'), txt: q.textContent.replace(/\\s+/g, ' ').trim(), href: q.getAttribute('href') }))`;
// 做完連過去的那一組第 1 組：W 裡的題答錯、其他答對（W 另含比例尺 m2-p05：舊版連到 m2 時那一題照樣答錯 → 不算今天）
const RUN = W => `GeoPage.setTab('prac'); GeoPage.start('prac', 1); const R = GeoPage.run(), W = ${JSON.stringify(W)};
  while (GeoPage.run() === R) { const q = R.qs[R.i], m = R.m, bad = W.indexOf(q.id) >= 0;
    if (q.type === 'mc') m.act('opt', bad ? (q.a + 1) % q.opts.length : q.a);
    else if (q.type === 'tap') m.act('pin', bad ? Geo.pinsOf(q, Geo.view(q.fig)).map(s => s.id).find(id => id !== q.a) : q.a), m.act('ok');
    else { (q.type === 'drag' ? q.items.map(x => x.to) : q.pieces.map(x => x.id)).forEach((s, k) => { m.act('card', k); m.act('slot', s); }); m.act('ok'); }
    document.getElementById('g-next').click(); }
  return { score: document.getElementById('g-score').textContent, note: /不算今天/.test((document.querySelector('.kd-old') || {}).textContent || ''), best: JSON.parse(localStorage.getItem('kids_done')).geo.m3p1 }`;

async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK });
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1180, height: 820, deviceScaleFactor: 1, mobile: false });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  // m3 第 1 組挑 3 題 mc／tap 當「一直答錯」的題
  await go('/geo/unit.html?u=m3');
  const W = await ev(`return GeoPage.unit.practice.slice(0, 10).filter(q => q.type === 'mc' || q.type === 'tap').slice(0, 3).map(q => q.id)`);
  assert(W.length === 3, 'm3 第 1 組挑到 3 題 mc／tap：' + W.join(','));
  await ev(SEED(W));
  // ① 入口
  await go('/terms.html'); await go('/index.html#home'); await sleep(1500);
  const T1 = await ev(TODAY), R1 = await ev(ROW_G);
  assert(T1 && T1.href === 'geo/unit.html?u=m3&tab=prac&set=p1' && T1.n === 0 && !T1.done && !T1.full, '① 比例尺一題一直答錯 → 清單地理連到經緯度 m3（不是比例尺 m2） ' + JSON.stringify(T1));
  assert(R1 && /u=m3&tab=prac/.test(R1.href) && !/done/.test(R1.cls), '① 首頁 🎯 今天要做的 地理那一列連到 m3 ' + JSON.stringify(R1));
  await shot('geo-next-home.png');
  await go('/index.html#island/g5'); await sleep(1800);
  const C1 = await ev(CARD), q1 = C1 && C1.find(q => /地理/.test(q.txt));
  assert(q1 && /u=m3&tab=prac/.test(q1.href) && !q1.done, '① 學習島燈塔說明卡的地理任務連到 m3 ' + JSON.stringify(C1));
  await shot('geo-next-island.png');
  // ② 照連結做 m3 第 1 組：那 3 題又答錯
  await go('/' + T1.href);
  const S0 = await ev(`const R = GeoPage.run(); return { q: location.search, run: !!R && R.mode }`);
  assert(S0.q === '?u=m3&tab=prac' && S0.run === 'prac', '⑤ 從清單帶 &set=p1 進來：自動開了那一組、網址的 set= 拿掉了 ' + JSON.stringify(S0));
  const D1 = await ev(RUN(W.concat('m2-p05')));
  assert(D1.score === '7 / 10' && D1.best === 70 && !D1.note, '② m3 第 1 組 7 / 10（那 3 題又答錯；沒有「不算今天」的提示） ' + JSON.stringify(D1));
  await cdp('Page.reload'); await sleep(300); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400);
  const S1 = await ev(`return { q: location.search, run: !!GeoPage.run(), prac: !document.getElementById('prac').hidden }`);
  assert(S1.q === '?u=m3&tab=prac' && !S1.run && S1.prac, '⑤ 停在結果畫面重新整理：不再自動開同一組（停在練習分頁） ' + JSON.stringify(S1));
  await shot('geo-next-set-done.png');
  await go('/index.html#home'); await sleep(1500);
  const T2 = await ev(TODAY), R2 = await ev(ROW_G);
  assert(T2 && T2.n === 1 && T2.goal === 1 && T2.done, '② 照連結做完一組 → 今天地理 1 / 1 打勾 ' + JSON.stringify(T2));
  assert(R2 && /done/.test(R2.cls), '② 首頁地理那一列打勾 ' + JSON.stringify(R2));
  assert(T2 && T2.href === 'geo/unit.html?u=m3&tab=prac&set=p2', '② 下一組＝m3 第 2 組（今天做過的第 1 組先跳過） ' + JSON.stringify(T2));
  await shot('geo-next-home-done.png');
  // 同一組馬上再做一次、一樣的答案 → 不再多算
  await go('/geo/unit.html?u=m3&tab=prac');
  const D2 = await ev(RUN(W.concat('m2-p05')));
  await go('/index.html#home'); await sleep(1200);
  const T3 = await ev(TODAY);
  assert(D2.score === '7 / 10' && D2.note && T3.n === 1, '② 同一組再做一次（那 3 題累計答錯 2 次＝做過 2 次）→ 出現「不算」提示、今天還是 1 組 ' + JSON.stringify({ D2, T3 }));
  const MK = await ev(`const b = (JSON.parse(localStorage.getItem('kids_mistakes')) || {}).geo || {}; return ${JSON.stringify(W)}.map(id => b[id] && !b[id].d ? b[id].w : 0).concat(KidsMistakes.list('geo').map(e => e.id).indexOf('m2-p05') >= 0 ? 'm2' : '')`);
  assert(MK[0] >= 3 && MK[1] >= 3 && MK[2] >= 3 && MK[3] === 'm2', '② 答錯的題都在地理錯題本（累計答錯 ≥ 3；比例尺那一題也在） ' + JSON.stringify(MK));
  await go('/geo/unit.html?mistakes=1');
  const MP = await ev(`const R = GeoPage && GeoPage.run && GeoPage.run(); return R ? R.qs.map(q => q.id) : null`);
  assert(MP && W.every(id => MP.indexOf(id) >= 0) && MP.indexOf('m2-p05') >= 0, '② 地理錯題練習載得到這些題 ' + JSON.stringify(MP));
  // ③ 72 組都 ≥ 80
  await ev(`${BASE} const geo = {}; KidsCompletion.GEO_UNITS.forEach(([u]) => ['p1', 'p2', 'p3', 't'].forEach(s => { geo[u + s] = 85; })); localStorage.setItem('kids_done', JSON.stringify({ geo })); return 1`);
  await go('/terms.html'); await go('/index.html#home'); await sleep(1500);
  const T4 = await ev(TODAY), R4 = await ev(ROW_G);
  assert(T4 && T4.href === 'index.html#s/geo' && T4.done && T4.full, '③ 全部做完 → 地理入口＝地理首頁、那一列算達成 ' + JSON.stringify(T4));
  assert(R4 && /#s\/geo$/.test(R4.href) && /done/.test(R4.cls), '③ 首頁地理那一列連到地理首頁 ' + JSON.stringify(R4));
  // ④ 卡片順序與編號
  await go('/index.html#s/geo'); await sleep(1500);
  const CARDS = await ev(`return [...document.querySelectorAll('a, button, .card, [class*="act"]')].map(e => e.textContent.replace(/\\s+/g, ' ').trim()).filter(t => /^\\S*\\s*[1-5]\\. (方位|經緯度|等高線與地形圖|圖例與地圖種類|比例尺)/.test(t)).map(t => t.match(/[1-5]\\. (方位|經緯度|等高線與地形圖|圖例與地圖種類|比例尺)/)[0])`);
  const uniq = [...new Set(CARDS)];
  assert(uniq.join(' ') === '1. 方位 2. 經緯度 3. 等高線與地形圖 4. 圖例與地圖種類 5. 比例尺', '④ 地理首頁地圖技能卡片：' + uniq.join(' '));
  await shot('geo-next-cards.png');
  // ⑥ 12-11e kids-lock 鎖住的練習不連：m1 三組練習都 70（沒過關），第 3 組這一輪做滿 2 次（kids_done.n.gm＝'2'）→ m1 練習鎖住；清單連 m1 單元測驗、點過去不被擋
  await ev(`${BASE} localStorage.setItem('kids_done', JSON.stringify({ geo: { m1p1: 70, m1p2: 70, m1p3: 70 }, n: { gm: '2' } })); return 1`);
  await go('/terms.html'); await go('/index.html#home'); await sleep(1500);
  const L6 = await ev(`return KidsLock.isLocked('geo:m1')`), T6 = await ev(TODAY), R6 = await ev(ROW_G);
  assert(L6 === true && T6 && T6.href === 'geo/unit.html?u=m1&tab=exam&set=t' && !T6.done, '⑥ m1 練習鎖住 → 清單地理連 m1 單元測驗（舊版連鎖住的練習第 1 組） ' + JSON.stringify({ L6, T6 }));
  assert(R6 && /u=m1&tab=exam/.test(R6.href), '⑥ 首頁地理那一列連 m1 單元測驗 ' + JSON.stringify(R6));
  await go('/' + T6.href);
  const S6 = await ev(`const R = GeoPage.run(); return { gate: !!document.getElementById('kl-gate'), run: !!R && R.mode }`);
  assert(S6.gate === false && S6.run === 'test', '⑥ 點過去：沒有鎖住的卡、直接開單元測驗 ' + JSON.stringify(S6));
  await shot('geo-next-locked.png');
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'gnb-'));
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
  console.log(code ? 'geo-next-browser FAILED' : 'geo-next-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
