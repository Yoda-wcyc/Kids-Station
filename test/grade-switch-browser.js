// test/grade-switch-browser.js — 🎓 年級切換 WP0（GRADE_SWITCH_SPEC）headless Chrome 實測（CDP；本機靜態伺服器、擋掉外連；後端 setTracks 用假回應）。骨架同 test/home-browser.js。
// 用法：node test/grade-switch-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 GS_PS／GS_PD 換 port
//   1. 沒登入第一次打開：「你讀幾年級？」→ 選國一；2. 國一科目頁：製作中占位＋五年級冊照樣在（收合）；3. 頂列切換（不用密碼）；
//   4. 登入：後端 tracks 為準、切換送 setTracks、家長區 🎓 年級卡；5. 錯題本、課程地圖、英文閱讀子頁載得進 grades.js；全程 0 個 JS 錯誤；iPad 直向 820×1180、橫向 1180×820
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.GS_PS || 8973, PD = +process.env.GS_PD || 9503;
const ORIGIN = `http://127.0.0.1:${PS}`;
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
async function ready() { for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); await ready(); }
async function hash(h) { await ev(`location.hash = ${JSON.stringify(h)}; return 1`); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(300); }
// 假登入（帳號 K001）；⭐：地理 2 題答對 2 次（1 題 1 次不算）＋乘法 1 題 → 3
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', child_nickname: '小禾', exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('kids_geo_q', JSON.stringify({ 'm1-p01': 2, 'm1-p02': 2, 'm1-p03': 1 })); localStorage.setItem('kids_mx_ok', JSON.stringify({ '123x45': 2 }));
  const E = new KE.Engine({ words: DATA_WORDS, phrases: DATA_PHRASES, roots: DATA_ROOTS, grammar: DATA_GRAMMAR, patterns: DATA_PATTERNS, textbook: DATA_TEXTBOOK }), id = E.meta.find(m => m.type !== 'speak').id;
  localStorage.setItem('ke_mistakes', JSON.stringify({ [id]: { c: 0, w: 1, t: Date.now(), u: Date.now() } })); return id`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;
const VIEW = `return { h: location.hash, path: location.pathname, home: !document.getElementById('home').hidden, all: document.body.classList.contains('home-page'), subj: !document.getElementById('subject').hidden, app: !document.getElementById('app').hidden,
  tab: (document.querySelector('.tab4.on') || {}).dataset ? document.querySelector('.tab4.on').dataset.tab4 : '', frame: (document.querySelector('#subject iframe') || {}).getAttribute ? document.querySelector('#subject iframe').getAttribute('src') : '',
  back: (document.querySelector('.frame-top a') || {}).getAttribute ? document.querySelector('.frame-top a').getAttribute('href') : '', t: document.getElementById('nb-t').textContent }`;
// 看得到的可以點的東西（連結、按鈕、summary）都要 ≥ 44px；sel＝只看這一區
const TOUCH = sel => `const bad = []; document.querySelectorAll(${JSON.stringify(sel)}).forEach(root => root.querySelectorAll('a[href],button,summary').forEach(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'inline' && e.closest('p')) return; if (r.height < 44 || r.width < 44) bad.push((e.id || e.className || e.tagName) + ':' + (e.textContent || '').trim().slice(0, 14) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); })); return bad`;
const noScroll = () => ev(`return document.documentElement.scrollWidth <= innerWidth + 1`);

// 後端 setTracks 假回應（其他外連照樣擋掉）：記下每次送的 tracks
const GAS_CALLS = [];
let READY_MATH = false;   // 國一數學登記檔假裝 ready:true（測 mathCat 的冊別、段考模擬、先修拆區）
function fetchHook(p) {
  const u = p.request.url;
  // 國一登記檔照這支測試的情境改 ready（12-03 兩科都上線 ready:true；1～5 段測「還沒上線」的畫面 → 假裝 false，6 段數學假裝 true）
  const reg = ['j1-math.js', 'j1-english.js'].find(f => u.startsWith(ORIGIN + '/grades/' + f));
  if (reg) {
    const js = fs.readFileSync(path.join(SITE, 'grades', reg), 'utf8').replace(/ready:\s*(true|false)/g, 'ready: ' + (READY_MATH && reg === 'j1-math.js'));
    cdp('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'text/javascript; charset=utf-8' }], body: Buffer.from(js).toString('base64') }).catch(() => { });
    return true;
  }
  if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) return false;
  let b = null; try { b = JSON.parse(p.request.postData || 'null'); } catch (e) { }
  if (!b || b.action !== 'setTracks') return false;
  GAS_CALLS.push(b.tracks);
  const t = String(b.tracks).split(','), body = JSON.stringify({ ok: true, tracks: t, grades_ok: ['G5', 'J1'], member: { tracks: t } });
  cdp('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }, { name: 'Access-Control-Allow-Origin', value: '*' }], body: Buffer.from(body).toString('base64') }).catch(() => { });
  return true;
}
const LOGIN = tracks => `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', child_nickname: '小禾', grade: 'G5', tracks: ${JSON.stringify(tracks)}, grades_ok: ['G5', 'J1'], exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`;
const ST = `const s = JSON.parse(localStorage.getItem('ke_settings') || '{}'), m = JSON.parse(localStorage.getItem('kids_member') || '{}');
  return { pick: !!document.getElementById('g-pick'), view: KidsGrades.view(), main: KidsGrades.main(), gview: s.gview, gtrack: s.gtrack, mt: (m.tracks || []).join(),
    on: (document.querySelector('#nb-grade [aria-pressed="true"]') || {}).textContent || '', sw: document.querySelectorAll('#nb-grade button').length,
    tile: (document.querySelector('#ht-all small') || {}).innerHTML || '', wip: (document.getElementById('grade-wip') || {}).textContent || '',
    first: (document.querySelector('#tab-body .gradeh, #tab-body details.book summary') || {}).textContent || '', open: [...document.querySelectorAll('#tab-body details.book[open] summary')].map(e => e.textContent.replace(/\\d+ 個單元/, '')) }`;
const bar = `const r = document.getElementById('subjects').getBoundingClientRect(), g = document.getElementById('nb-grade').getBoundingClientRect(); return { barH: Math.round(r.height), gw: Math.round(g.width), gh: Math.round(g.height), inView: g.right <= innerWidth + 1 && g.left >= 0 }`;

async function run() {
  // ---- 1. 沒登入、第一次打開：「你讀幾年級？」→ 選國一 ----
  await size(820, 1180);
  await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`);
  await go('/index.html#home'); await sleep(600);
  let s = await ev(ST);
  assert(s.pick && s.view === 'G5' && s.sw === 2, '沒登入沒選過：首頁蓋「你讀幾年級？」選擇卡、頂列有兩顆切換鈕 ' + JSON.stringify(s));
  assert((await ev(TOUCH('#g-pick'))).length === 0, '選擇卡按鈕 ≥ 44px');
  await shot('01-pick-ipad-portrait');
  await ev(`document.querySelector('#g-pick [data-pick="J1"]').click(); return 1`); await sleep(300);
  s = await ev(ST);
  assert(!s.pick && s.view === 'J1' && s.main === 'J1' && s.gtrack === 'J1' && s.gview === 'J1' && s.tile === '數學・英文・探索' && /國一/.test(s.on), '選國一：卡片關掉、ke_settings gtrack/gview＝J1、首頁小字「數學・英文・探索」、頂列國一亮 ' + JSON.stringify(s));
  await go('/index.html#home'); await sleep(500);
  assert(!(await ev(ST)).pick, '重新整理：選過不再問');
  await shot('02-home-j1-ipad-portrait');
  const b1 = await ev(bar); assert(b1.inView && b1.gh >= 44 && await noScroll(), '直向 820：切換鈕在畫面裡、≥44px、沒有左右捲動 ' + JSON.stringify(b1));
  assert((await ev(TOUCH('#subjects'))).length === 0, '頂列觸控目標 ≥ 44px');

  // ---- 2. 國一看科目：最前面「國一數學內容製作中」，五年級冊照樣在、收合排後面 ----
  await hash('#s/math/practice'); s = await ev(ST);
  const n5 = await ev(`return document.querySelectorAll('#tab-body details.book').length`);
  assert(/國一數學內容製作中/.test(s.wip) && /🚧 國一數學/.test(s.first) && s.open.length === 0 && n5 >= 4, '國一・數學：🚧 製作中占位在最前面；五上～六下 ' + n5 + ' 冊照樣列、全部收合 ' + JSON.stringify(s));
  await shot('03-math-j1-ipad-portrait');
  await hash('#s/english/practice'); s = await ev(ST);
  assert(/國一英文內容製作中/.test(s.wip) && s.open.length === 0, '國一・英文：製作中占位、五年級課本收合 ' + JSON.stringify(s));
  await hash('#s/social/practice'); s = await ev(ST);
  assert(!s.wip && (await ev(`return document.querySelectorAll('#tab-body details.book').length`)) > 0, '國一・社會：五年級內容照樣看得到（不隱藏）');

  // ---- 3. 頂列切回五年級：科目頁、首頁跟著換，畫面同以前 ----
  await hash('#s/math/practice');
  await ev(`document.querySelector('#nb-grade [data-grade="G5"]').click(); return 1`); await sleep(300);
  s = await ev(ST);
  assert(s.view === 'G5' && s.main === 'J1' && !s.wip && /每日快算/.test(s.first) && s.open.length === 1, '頂列切五年級（不用密碼）：只換檢視、主年級不變；數學沒有占位、每日快算在最前、打開一冊 ' + JSON.stringify(s));
  await shot('04-math-g5-ipad-portrait');
  await hash('#home'); s = await ev(ST);
  assert(s.tile === '國語・數學・英文<br>社會・自然・探索', '五年級首頁小字不變 ' + s.tile);
  await shot('05-home-g5-ipad-portrait');
  await size(1180, 820); await sleep(300);
  await shot('06-home-g5-ipad-landscape');
  const b2 = await ev(bar); assert(b2.inView && await noScroll(), '橫向 1180：切換鈕在畫面裡、沒有左右捲動 ' + JSON.stringify(b2));
  await ev(`document.querySelector('#nb-grade [data-grade="J1"]').click(); return 1`); await sleep(300);
  await shot('07-home-j1-ipad-landscape');
  await hash('#s/math/practice'); await shot('08-math-j1-ipad-landscape');
  await size(375, 812); await hash('#home'); await sleep(300);
  assert(await noScroll(), '手機 375：沒有左右捲動 ' + JSON.stringify(await ev(bar)));

  // ---- 4. 登入：後端 tracks 為準；孩子切換 → setTracks；家長區「🎓 年級」卡 ----
  await size(820, 1180);
  await go('/index.html'); await ev(LOGIN(['G5'])); await go('/index.html?login=1#home'); await sleep(600);
  s = await ev(ST);
  assert(!s.pick && s.view === 'G5' && s.main === 'G5' && /五年級/.test(s.on), '登入（tracks G5）：不問年級、五年級 ' + JSON.stringify(s));
  await ev(`document.querySelector('#nb-grade [data-grade="J1"]').click(); return 1`); await sleep(800);
  s = await ev(ST);
  assert(GAS_CALLS[GAS_CALLS.length - 1] === 'G5,J1' && s.mt === 'G5,J1' && s.main === 'G5' && s.view === 'J1' && /國一先修/.test(s.on), '孩子切國一：setTracks G5,J1、主年級還是五年級、頂列顯示「🚀 國一先修」 ' + JSON.stringify({ s, GAS_CALLS }));
  await shot('09-home-prep-ipad-portrait');
  await hash('#parent'); await sleep(300);
  await ev(`pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); return 1`); await sleep(300);
  await ev(`document.getElementById('pg-scope').open = true; return 1`); await sleep(100);
  const pc = await ev(`const c = document.getElementById('pg-grade'); return c ? { open: c.closest('details').open, btn: [...c.querySelectorAll('[data-gmain]')].map(b => b.textContent), now: document.getElementById('pg-grade-now').textContent } : null`);
  assert(pc && pc.btn.length === 2 && /✓ 五年級/.test(pc.btn[0]) && /國一先修/.test(pc.now), '家長區 🔧 範圍與上鎖：🎓 年級卡（主年級五年級、孩子現在看國一先修） ' + JSON.stringify(pc));
  await ev(`document.getElementById('pg-grade').scrollIntoView(); return 1`); await shot('10-parent-grade-ipad-portrait');
  await ev(`document.querySelector('#pg-grade [data-gmain="J1"]').click(); return 1`); await sleep(800);
  s = await ev(ST);
  const pc2 = await ev(`return [...document.querySelectorAll('#pg-grade [data-gmain]')].map(b => b.textContent)`);
  assert(GAS_CALLS[GAS_CALLS.length - 1] === 'J1,G5' && s.main === 'J1' && s.view === 'J1' && /✓ 國一/.test(pc2[1]), '家長改主年級國一：setTracks J1,G5、卡片重畫 ' + JSON.stringify({ s, pc2, GAS_CALLS }));
  // app.js 存設定（例：家長改單字範圍）不會蓋掉年級
  await ev(`const w = document.getElementById('wsc'); if (w) { w.value = w.options[1] ? w.options[1].value : ''; w.dispatchEvent(new Event('change')); } return 1`);
  const ks = await ev(`return JSON.parse(localStorage.getItem('ke_settings'))`);
  assert(ks.gview === 'J1' && ks.gtrack === 'J1', 'app.js saveSettings 保留 gview／gtrack ' + JSON.stringify(ks));

  // ---- 5. 錯題本、課程地圖：載得進 grades.js、沒有 JS 錯誤 ----
  await go('/mistakes.html'); assert(await ev(`return !!window.KidsGrades && document.querySelectorAll('.mh-tab').length > 0`), '錯題本：載入 grades.js、分頁正常');
  if (/grades\.js/.test(fs.readFileSync(path.join(SITE, 'english-reading', 'index.html'), 'utf8'))) { await go('/english-reading/index.html'); assert(await ev(`return !!window.KidsGrades && KidsGrades.view() === 'J1'`), '英文閱讀子頁單獨載入 ../grades.js：view()＝J1'); }   // EN-R 的頁面接上才測
  await go('/index.html#s/english/practice'); await sleep(300);
  assert(await ev(`const a = KidsActs.english.find(x => x.id === 'reading'); return /國一 60 篇/.test(a.desc())`), '國一檢視：英文閱讀卡小字「國一 60 篇」');
  await go('/map.html'); assert(await ev(`return !!window.KidsGrades && document.querySelectorAll('.mu').length > 0`), '課程地圖：載入 grades.js、格子正常');
  // ---- 6. 國一數學上線後（登記檔 ready:true）：七上七下冊別、每節 ?u=、總複習 ?r=、📝 段考模擬 ?mock=；先修只推到七上第 3 章 ----
  if (/\['g7a3'/.test(fs.readFileSync(path.join(SITE, 'grades', 'j1-math.js'), 'utf8'))) {
    READY_MATH = true; await cdp('Network.enable'); await cdp('Network.setCacheDisabled', { cacheDisabled: true });   // 不吃快取，攔得到登記檔
    await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'J1', gview: 'J1' })); return 1`);
    await go('/index.html?ready=1#s/math/practice'); await sleep(400);
    let r = await ev(`return { wip: !!document.getElementById('grade-wip'), books: [...document.querySelectorAll('#tab-body details.book summary')].map(e => e.textContent.replace(/[0-9]+ 個單元/, '')), open: [...document.querySelectorAll('#tab-body details.book[open] summary')].map(e => e.textContent.replace(/[0-9]+ 個單元/, '')), u1: !!document.querySelector('#tab-body a[href="#s/math/g7a1/practice"]') }`);
    assert(!r.wip && r.books[0] === '📗 七上' && r.books[1] === '📗 七下' && r.open[0] === '📗 七上' && r.u1, '國一 ready：七上、七下排最前、七上展開、單元連結 #s/math/g7a1 ' + JSON.stringify(r));
    await hash('#s/math/test'); r = await ev(`return [...document.querySelectorAll('#tab-body a.act')].map(a => a.getAttribute('href')).filter(h => /g7|j1/.test(h))`);
    assert(r.includes('#s/math/g7ar/test') && r.includes('#s/math/j1-mock/test'), '📝 考：七上總複習、國一段考模擬 ' + JSON.stringify(r));
    await ev(`document.querySelector('#tab-body a[href="#s/math/j1-mock/test"]').click(); return 1`); await sleep(400);
    assert(/^math\/grade\.html\?mock=g7a,g7b/.test(await ev(`return document.querySelector('#subject iframe').getAttribute('src')`)), '段考模擬 iframe 開 math/grade.html?mock=g7a,g7b');
    await go('/index.html'); await ev(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'J1' })); return 1`);
    await go('/index.html?prep=1#s/math/practice'); await sleep(400);
    r = await ev(`return { books: [...document.querySelectorAll('#tab-body details.book summary')].map(e => e.textContent.replace(/[0-9]+ 個單元/, '')), open: [...document.querySelectorAll('#tab-body details.book[open] summary')].map(e => e.textContent.replace(/[0-9]+ 個單元/, '')), n: document.querySelectorAll('#tab-body details.book[open] .unit').length }`);
    assert(/七上 單元一～三（🚀 先修推薦）/.test(r.books[0]) && /七上 單元四之後/.test(r.books[1]) && /先修推薦/.test(r.open[0]) && r.n === 3, '先修（主年級五年級看國一）：七上拆成「單元一～三 先修推薦（展開）」和「單元四之後」 ' + JSON.stringify(r));
    await shot('11-math-prep-ready-ipad-portrait');
    READY_MATH = false;
  }
}
(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r));
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'gs-chrome-'));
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
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT/.test(d.params.entry.text) && !/\/favicon\.ico$/.test(d.params.entry.url || '')) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused' && fetchHook(d.params)) { } else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
    const errs = errors.filter(e => !/english-reading\/data\/j\d\.js/.test(e));   // 英文閱讀國一 j 級資料檔是 EN-R 的，還沒寫完時 404 不算這支的錯
    assert(errs.length === 0, 'JS errors: ' + errs.length + '\n' + errs.join('\n'));
    console.log(log.join('\n') + '\nPASS grade-switch-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
