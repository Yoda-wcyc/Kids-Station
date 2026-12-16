// test/j1-english-browser.js — 國一英文 EN0 headless Chrome 實測（CDP；本機靜態伺服器、擋掉外連；骨架同 test/grade-switch-browser.js）
// 用法：node test/j1-english-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 J1E_PS／J1E_PD 換 port（預設 19231／19131）
// 用真的 15 單元資料（第 3 輪起不再塞 FORMAT.md 範例）；攔 grades/j1-english.js 換 ready:true。7. 英文科目頁考試分頁的段考模擬入口、開考頁；短文題 english-reading 版面。
//   1. ready:false：直接打 #tb/en-g7a-u1/learn 也進不去（國一內容上線前不顯示）；2. 學習頁：三家對照、觀念卡、常見錯誤、國小複習、已會字；
//   3. 練習：聽力 pic／talk（男女聲 parts、可重播、答完看文字稿）；4. 會考小考 25 題：聽力自動播 2 次、不能重播、ans 藏題目文字，交卷不記完成；
//   5. 段考模擬（G7.MOCKS）30 題、最高分記 en-g7a-m1；6. 375 寬不左右捲；全程 0 個 JS 錯誤；iPad 直向 820×1180、橫向 1180×820 截圖
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.J1E_PS || 0, PD = +process.env.J1E_PD || 0;
let ORIGIN = 'http://127.0.0.1';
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
let nav = 0;   // 每次加不同的 ?n=，只換 hash 的網址也會真的重新載入
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url.replace(/^([^#?]*)/, `$1?n=${++nav}`) }); await sleep(450); await ready(); }
async function hash(h) { await ev(`location.hash = ${JSON.stringify(h)}; return 1`); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(300); }
const noScroll = () => ev(`return document.documentElement.scrollWidth <= innerWidth + 1`);

// 真資料（2026-12-03 第 3 輪起 15 單元都在）：u1 的第一個新字、版本對照，給「已會字」「單字複習」的預期值
const vm = require('vm'), dctx = {}; dctx.window = dctx; vm.createContext(dctx);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'textbook', 'textbook-g7', 'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1'].forEach(n => vm.runInContext(fs.readFileSync(path.join(SITE, 'data', n + '.js'), 'utf8'), dctx));
const U1 = dctx.DATA_TEXTBOOK.find(u => u.id === 'en-g7a-u1'), W1 = U1.groups[0].words[0], N1 = U1.groups.reduce((a, g) => a + (g.words || []).length, 0), V1 = U1.versions;
let READY = false;
const js = (p, body) => cdp('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'text/javascript; charset=utf-8' }], body: Buffer.from(body).toString('base64') }).catch(() => { });
function fetchHook(p) {
  const u = p.request.url;
  if (u.startsWith(ORIGIN + '/grades/j1-english.js')) { js(p, fs.readFileSync(path.join(SITE, 'grades', 'j1-english.js'), 'utf8').replace(/ready:\s*(true|false)/g, 'ready: ' + READY)); return true; }   // 12-03 上線 ready:true；第 1 段假裝還沒上線
  return false;
}
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', child_nickname: '小禾', grade: 'J1', tracks: ['J1'], grades_ok: ['G5', 'J1'], exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('ke_learned', JSON.stringify({ ${JSON.stringify('word:' + W1)}: { at: new Date(Date.now() - 864e5).toISOString() } })); return 1`;
// 登入、額度放行；TTS 不出聲（__GEPT_FAST）、記下每次 play；記 KidsDone.record、KidsDaily.rec 的年級
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } window.__GEPT_FAST = {}; window.__plays = []; window.__done = []; window.__rec = [];
  const pl = GeptTTS.play; GeptTTS.play = (parts, t) => { __plays.push(parts.map(x => x.spk + ':' + x.t).join('|')); return pl(parts, t); };
  if (window.KidsDone) { const r = KidsDone.record; KidsDone.record = (s, k, v) => { __done.push(s + ':' + k); return r(s, k, v); }; }
  if (window.KidsDaily) { const r = KidsDaily.rec; KidsDaily.rec = function () { __rec.push(arguments[4] || ''); return r.apply(this, arguments); }; } return 1`;
const QS = `const c = document.querySelector('.qcard'); return c ? { type: c.querySelector('.qtype').textContent, prompt: c.querySelector('.prompt').textContent, play: !!document.getElementById('play'), hear2: !!document.getElementById('hear2'),
  opts: [...document.querySelectorAll('.opt')].map(b => b.dataset.v), rd: !!document.querySelector('.tb-rd'), count: (document.querySelector('.count') || {}).textContent } : null`;
// 答一題：選擇題選第一個（或指定正解）、打字題亂打、字卡全排、🎤 跳過；練習時再按下一題
const ANSWER = right => `const o = [...document.querySelectorAll('.opt')]; if (o.length) (${right ? `o.find(b => b.dataset.v === ${JSON.stringify(right)}) || ` : ''}o[0]).click();
  else if (document.getElementById('ans')) { document.getElementById('ans').value = 'x'; document.getElementById('ok').click(); }
  else if (document.querySelector('.pool .chip')) { document.querySelectorAll('.pool .chip').forEach(b => b.click()); document.getElementById('ok').click(); }
  else if (document.getElementById('skip')) document.getElementById('skip').click();
  await new Promise(r => setTimeout(r, 30)); const n = document.getElementById('next'); if (n) n.click(); await new Promise(r => setTimeout(r, 30)); return 1`;

async function run() {
  await size(820, 1180);
  // ---- 1. ready:false：國一單元不顯示 ----
  await go('/index.html'); await ev(SEED); await go('/index.html#home'); await ev(HOOK);
  await hash('#tb/en-g7a-u1/learn'); await sleep(300);
  assert(!/^#tb\//.test(await ev('return location.hash')), 'ready:false：直接打 #tb/en-g7a-u1/learn 會被帶走（國一內容上線前不顯示）');
  assert(await ev(`return !!window.GeptTTS && DATA_TEXTBOOK.some(u => u.id === 'en-g7a-u1')`), 'index.html 載入 gept-tts.js；測試單元掛上 DATA_TEXTBOOK');

  // ---- 2. ready:true：學習頁 ----
  READY = true; await go('/index.html#tb/en-g7a-u1/learn'); await ev(HOOK); await sleep(300);
  const L = await ev(`const t = document.getElementById('app').textContent; return { h: location.hash, ver: t.includes(${JSON.stringify(`康軒 ${V1.kh}｜翰林 ${V1.hl}｜南一 ${V1.ny}`)}), gram: /觀念卡/.test(t) && t.includes(${JSON.stringify(U1.gram[0].h)}), errs: /常見錯誤/.test(t) && t.includes(${JSON.stringify(U1.errs[0].wrong)}),
    rev: /國小複習/.test(t), known: (t.match(/本單元新字你已經會 (\\d+) \\/ (\\d+)/) || []).slice(1).join('/'), dl: document.querySelectorAll('.tb-line.r').length }`);
  assert(L.h === '#tb/en-g7a-u1/learn' && L.ver && L.gram && L.errs && L.rev && L.known === '1/' + N1 && L.dl > 0, `學習頁：三家對照、觀念卡、常見錯誤、國小複習組、已會字診斷 1/${N1}、對話一左一右 ` + JSON.stringify(L));
  await shot('j1e-01-learn-ipad-portrait'); await size(1180, 820); await shot('j1e-02-learn-ipad-landscape');
  await size(375, 812); assert(await noScroll(), '375 寬學習頁不左右捲'); await size(820, 1180);

  // ---- 3. 練習：pic／talk ----
  await hash('#tb/en-g7a-u1/practice'); await sleep(200);
  assert(await ev(`return !!document.getElementById('g7rev') && /今天到期要複習 <b>1<\\/b>/.test(document.getElementById('g7rev').innerHTML)`), `練習頁：🔁 國一單字複習卡（${W1} 昨天學會 → 今天到期 1 個）`);
  await ev(`document.getElementById('tbgo').click(); return 1`); await sleep(300);
  let q; for (let i = 0; i < 15; i++) { q = await ev(QS); if (/聽力：選出對的圖|聽力：聽對話/.test(q.type)) break; await ev(ANSWER()); await sleep(80); }
  assert(q && /聽力：選出對的圖|聽力：聽對話/.test(q.type) && q.play && !q.hear2, '練習一輪有 pic 或 talk、可以重播 ' + JSON.stringify(q));
  const p0 = await ev('return __plays.length');
  await ev(`document.getElementById('play').click(); return 1`); await sleep(100);
  const plays = await ev('return __plays.slice(-1)[0]');
  assert((await ev('return __plays.length')) === p0 + 1 && /^(M|F):/.test(plays), '按重播＝用 gept-tts 念一次（帶 M／F 聲音）' + plays);
  if (/對的圖/.test(q.type)) { await size(820, 1180); await shot('j1e-03-pic-ipad-portrait'); await size(1180, 820); await shot('j1e-04-pic-ipad-landscape'); await size(820, 1180); }
  else { await shot('j1e-03-talk-ipad-portrait'); await size(1180, 820); await shot('j1e-04-talk-ipad-landscape'); await size(820, 1180); }
  await ev(ANSWER().replace(/const n = document.getElementById\('next'\); if \(n\) n.click\(\);/, '')); await sleep(100);
  assert(await ev(`return !!document.querySelector('.tb-script') && document.querySelectorAll('.tb-script .en').length >= 1`), '答完看聽力文字稿');
  assert(await ev(`return __rec.filter(x => x === 'J1').length >= 1 && __rec.every(x => x === 'J1')`), 'KidsDaily.rec 第 5 參數＝J1（國一單元裡的題）');

  // ---- 4. 會考小考 ----
  await go('/index.html#tb/en-g7a-u1/test'); await ev(HOOK); await sleep(200);
  assert(await ev(`return !!document.getElementById('tbkkgo') && document.querySelectorAll('[data-mock]').length === 3`), '考試頁：🏁 會考小考＋七上 3 份段考模擬（G7.MOCKS）');
  await shot('j1e-05-test-ipad-portrait');
  await ev(`document.getElementById('tbkkgo').click(); return 1`); await sleep(300);
  q = await ev(QS);
  assert(/第 1 \/ 25 題/.test(q.count) && q.hear2 && !q.play, '會考小考 25 題、聽力題：自動播、沒有重播鈕 ' + JSON.stringify(q));
  await sleep(100);
  assert((await ev('return __plays.length')) >= 2 && (await ev('const a = __plays; return a[a.length - 1] === a[a.length - 2]')), '聽力自動播 2 次（同一段）');
  await shot('j1e-06-kaokao-listen-ipad-portrait'); await size(1180, 820); await shot('j1e-07-kaokao-listen-ipad-landscape'); await size(820, 1180);
  let hidAns = false, rdOk = null;
  for (let i = 0; i < 25; i++) {
    q = await ev(QS); if (!q) break; if (/最適當的回應/.test(q.prompt)) hidAns = true;
    if (q.rd && rdOk == null) { rdOk = await ev(`const s = document.querySelectorAll('.tb-rd [data-s]'); return s.length > 1 && !document.querySelector('.tb-rd .say')`); await shot('j1e-09-kaokao-read-ipad-portrait'); }
    await ev(ANSWER()); await sleep(60);
  }
  assert(hidAns, '基本問答藏題目文字（只播音）');
  assert(rdOk, '短文題（english-reading 版面）：一句一個 span、考試中不能點句子念');
  assert(await ev(`return /考試結果/.test(document.getElementById('app').textContent) && !__done.some(x => /en-g7a-u1/.test(x))`), '會考小考交卷看結果、不記單元完成');
  await shot('j1e-08-kaokao-result-ipad-portrait');

  // ---- 5. 段考模擬 ----
  await go('/index.html#tb/en-g7a-u1/test'); await ev(HOOK); await sleep(200);
  await ev(`document.querySelector('[data-mock="en-g7a-m1"]').click(); return 1`); await sleep(300);
  q = await ev(QS);
  assert(/第 1 \/ 30 題/.test(q.count) && /段考模擬 1/.test(await ev(`return document.querySelector('.drill-note').textContent`)), '段考模擬 30 題、標題 ' + q.count);
  for (let i = 0; i < 30; i++) { q = await ev(QS); if (!q) break; await ev(ANSWER()); await sleep(60); }
  assert(await ev(`const tb = (JSON.parse(localStorage.getItem('kids_done') || '{}').tb || {}); return !!tb['en-g7a-m1'] && tb['en-g7a-m1'].best != null && !__done.some(x => /en-g7a-u/.test(x)) && !JSON.parse(localStorage.getItem('ke_settings') || '{}').j1done`),
    '段考模擬交卷：最高分進 kids_done.tb（KidsJH，同步時搬到國中分區）、ke_settings.j1done 不寫入 ' + await ev(`return JSON.stringify((JSON.parse(localStorage.getItem('kids_done') || '{}').tb || {})['en-g7a-m1']) + ' ' + JSON.stringify(JSON.parse(localStorage.getItem('ke_settings') || '{}').j1done) + ' ' + JSON.stringify(__done)`));
  await size(375, 812); await hash('#tb/en-g7a-u1/test'); await sleep(200); assert(await noScroll(), '375 寬考試頁不左右捲');

  // ---- 6. 英文科目頁「考」分頁：國一段考模擬入口 → 開考頁（顯示本機最高分）----
  await size(820, 1180); await go('/index.html#s/english/test'); await ev(HOOK); await sleep(400);
  assert(await ev(`return document.querySelectorAll('a[href="#tb/en-g7a-m1/test"], [data-go="#tb/en-g7a-m1/test"]').length >= 1 && document.querySelectorAll('a[href^="#tb/en-g7b-m"], [data-go^="#tb/en-g7b-m"]').length === 3`), '英文科目頁考試分頁：七上、七下各 3 份段考模擬入口');
  await shot('j1e-10-english-subject-test-ipad-portrait');
  await size(375, 812); assert(await noScroll(), '375 寬英文科目頁不左右捲'); await size(820, 1180);
  await hash('#tb/en-g7a-m1/test'); await sleep(300);
  assert(await ev(`return !!document.getElementById('tbmockgo') && /目前最高分/.test(document.getElementById('app').textContent)`), '段考模擬開考頁：開始鈕＋本機最高分');
  await shot('j1e-11-mock-page-ipad-portrait');
  await ev(`document.getElementById('tbmockgo').click(); return 1`); await sleep(300);
  assert(/第 1 \/ 30 題/.test((await ev(QS)).count), '從科目頁進的段考模擬 30 題');
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'j1e-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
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
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT/.test(d.params.entry.text) && !/\/favicon\.ico$/.test(d.params.entry.url || '')) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused' && fetchHook(d.params)) { } else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length + '\n' + errors.join('\n'));
    console.log(log.join('\n') + '\nPASS j1-english-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
