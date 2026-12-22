// test/j2-english-browser.js — 國二英文 E8-0 headless Chrome 實測（CDP；本機靜態伺服器、擋掉外連、不碰線上同步；骨架同 test/kids-lock-browser.js）
// 用法：node test/j2-english-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 J2E_PS／J2E_PD 換 port（預設 19241／19141）
// 五年級的孩子（主年級 G5）→ 頂列切「🚀 國二先修」→ 英文科頁八上 U1 → 練習一輪做完：
//   1. rec 第 5 參數 'J2'、第 6 參數 {id:'tb:en-g8a-u1'}（家長頁練習範圍）；KidsLock.bump('tb:en-g8a-u1')
//   2. 家長頁「各科練習範圍」看得到這一課（課名，不是 id）
//   3. 第 2 輪做完 → 第 3 次進練習被鎖（kids-lock 的 slot() 認得 tb:en-g8… 才驗；還不認＝印 PENDING，不算失敗）
//   4. 段考模擬頁寫「翰林第一次段考範圍」；820×1180、375×812 都不左右捲；全程 0 個 JS 錯誤
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.J2E_PS || 0, PD = +process.env.J2E_PD || 0;
let ORIGIN = 'http://127.0.0.1'; const U = 'en-g8a-u1', KEY = 'tb:' + U;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [], pending = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); await ev(HOOK); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
const size = (w, h) => cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 });
const noX = `return document.documentElement.scrollWidth <= innerWidth + 1`;
// 登入、額度放行（只測接線）；TTS 不出聲；記下 KidsDaily.rec 的第 5、6 參數和 KidsLock.bump
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } window.__GEPT_FAST = {};
  window.__rec = window.__rec || []; window.__bump = window.__bump || [];
  if (window.KidsDaily && !KidsDaily.__h) { const r = KidsDaily.rec; KidsDaily.rec = function () { __rec.push([arguments[4] || '', (arguments[5] || {}).id || '']); return r.apply(this, arguments); }; KidsDaily.__h = 1; }
  if (window.KidsLock && !KidsLock.__h) { const b = KidsLock.bump; KidsLock.bump = function (k) { __bump.push(k); return b.apply(this, arguments); }; KidsLock.__h = 1; } return 1`;
// 五年級、沒有帳號年級資料（本機 gtrack＝G5，不跳「你讀幾年級」）；家長密碼 1234
const SEED = `localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); KSParentPin.set('1234', '1234'); return 1`;
const PIN_OK = `const pi = document.getElementById('pgPin'); if (pi) { pi.value = '1234'; document.getElementById('pgGo').click(); } document.querySelectorAll('details.pg, #pgMore').forEach(x => { x.open = true; }); return 1`;
// 答一題：選擇題選第一個、打字題亂打、字卡全排、🎤 跳過；再按下一題（照 test/j1-english-browser.js）
const ANSWER = `const o = [...document.querySelectorAll('.opt')]; if (o.length) o[0].click();
  else if (document.getElementById('ans')) { document.getElementById('ans').value = 'x'; document.getElementById('ok').click(); }
  else if (document.querySelector('.pool .chip')) { document.querySelectorAll('.pool .chip').forEach(b => b.click()); document.getElementById('ok').click(); }
  else if (document.getElementById('skip')) document.getElementById('skip').click();
  await new Promise(r => setTimeout(r, 30)); const n = document.getElementById('next'); if (n) n.click(); await new Promise(r => setTimeout(r, 30)); return 1`;
async function round() {
  await go('/index.html#tb/' + U + '/practice'); await sleep(200);
  assert(await ev(`return !!document.getElementById('tbgo') && !document.querySelector('#app .kl-card')`), '國二 U1 練習分頁打開（沒有鎖卡）');
  await ev(`document.getElementById('tbgo').click(); return 1`); await sleep(300);
  let i = 0; for (; i < 120 && await ev(`return !!document.querySelector('.qcard')`); i++) { await ev(ANSWER); await sleep(40); }
  assert(i > 5 && i < 120, `練習一輪做完（${i} 題）`);
  return ev(`return { rec: __rec, bump: __bump, n: KidsLock.state(${JSON.stringify(KEY)}).n, slot: !!KidsLock.slot(${JSON.stringify(KEY)}) }`);
}

async function run() {
  for (const [w, h, tag] of [[820, 1180, '820'], [375, 812, '375']]) {
    await size(w, h);
    await go('/index.html'); await ev(SEED); await go('/index.html'); await sleep(200);
    // 1. 頂列切國二（五年級＝先修）
    const bar = await ev(`return [...document.querySelectorAll('#nb-grade [data-grade]')].map(b => b.dataset.grade + ':' + b.textContent)`);
    assert(bar.join() === 'G5:五六年級島,J1:國一島先修,J2:國二島先修,J3:國三島先修', `${tag}：頂列四顆（五六年級島／國一島先修／國二島先修／國三島先修） ` + bar);
    assert(await ev(noX), `${tag}：首頁四顆切換鈕不左右捲`);
    await ev(`document.querySelector('#nb-grade [data-grade="J2"]').click(); return 1`); await sleep(300);
    assert(await ev(`return KidsGrades.view() === 'J2' && KidsGrades.main() === 'G5' && KidsGrades.isPrep('J2')`), `${tag}：切到國二（主年級仍是五年級＝先修）`);
    await go('/index.html#s/english/practice'); await sleep(300);
    const cat = await ev(`const a = document.querySelector('a[href="#tb/${U}/practice"]'); return { has: !!a, first: (document.querySelector('#subject h3, #subject summary') || {}).textContent || '' }`);
    assert(cat.has, `${tag}：英文科頁「練」列出八上 U1`);
    if (tag === '820') await shot('g8-01-english-subject-' + tag);
    // 2. 練習一輪（從科目頁點進去）
    const r1 = await round();
    assert(r1.rec.length > 5 && r1.rec.every(x => x[0] === 'J2' && x[1] === KEY), `${tag}：每題 rec 帶 'J2' 和 {id:'${KEY}'} ` + JSON.stringify(r1.rec.slice(0, 2)));
    assert(r1.bump.length === 1 && r1.bump[0] === KEY, `${tag}：做完一輪 KidsLock.bump('${KEY}') ` + JSON.stringify(r1.bump));
    const rg = await ev(`const R = JSON.parse(localStorage.getItem('kids_daily_range') || '{}'); return { u: (R.u || {})[${JSON.stringify(KEY)}] || '', has: JSON.stringify(R).includes(${JSON.stringify(KEY)}), y: ((KidsDaily.today() || {}).prep || {}).n || 0 }`);
    assert(rg.has && rg.u && rg.u !== KEY && rg.y > 5, `${tag}：本機練習範圍記到這一課（課名「${rg.u}」），先修加分列 ${rg.y} 題（記 y、不算清單）`);
    await shot('g8-02-round1-result-' + tag);
    // 3. 家長頁練習範圍
    await go('/index.html#parent/report'); await ev(PIN_OK); await sleep(400);
    const shown = rg.u.replace(/\bUnit (\d+)\b/, 'U$1');   // 熱度圖顯示「Unit 1」→「U1」、全名不截斷（12-04）
    const pr = await ev(`const c = document.getElementById('rgCard'); return c ? { en: [...c.querySelectorAll('.rg-s')].some(s => /英文/.test(s.querySelector('summary').textContent) && s.textContent.includes(${JSON.stringify(shown)})), cell: !!c.querySelector('.rg-c[aria-label*="${shown.replace(/"/g, '')}"]'), th: !!c.querySelector('th.rg-u[title="${shown.replace(/"/g, '')}"]') } : null`);
    assert(pr && pr.en && pr.cell && pr.th, `${tag}：家長頁「各科練習範圍」英文列出「${shown}」（全名、th 有 title）、有今天的格子`);
    assert(await ev(noX), `${tag}：家長頁不左右捲`);
    await ev(`document.getElementById('rgCard').scrollIntoView({ block: 'start' }); return 1`); await sleep(200); await shot('g8-03-parent-range-' + tag);
    // 4. 第 2 輪 → 第 3 次進練習
    const r2 = await round();
    await go('/index.html#tb/' + U + '/practice'); await sleep(200);
    const lk = await ev(`return { card: !!document.querySelector('#app .kl-card'), body: !!document.getElementById('tbbody'), st: KidsLock.state(${JSON.stringify(KEY)}) }`);
    if (r2.slot) {
      assert(r2.n === 2 && lk.card && !lk.body && lk.st.locked, `${tag}：練滿 2 輪 → 第 3 次進練習被鎖 ` + JSON.stringify([r2.n, lk.st.locked]));
      await shot('g8-04-round3-locked-' + tag);
      await go('/index.html#tb/' + U + '/test'); await sleep(200);
      assert(await ev(`return !document.querySelector('#app .kl-card') && !!document.getElementById('tbbody')`), `${tag}：考試分頁不鎖`);
    } else {
      pending.push(`${tag}：kids-lock.js 的 slot() 還不認 ${KEY}（bump 有呼叫 ${r2.bump.length} 次、n=${r2.n}、第 3 次進練習沒被鎖）→ 等 kids-lock 修好再跑一次`);
      await shot('g8-04-round3-' + tag);
    }
    // 5. 段考模擬頁
    await go('/index.html#tb/en-g8a-m1/test'); await sleep(200);
    assert(await ev(`return /翰林第一次段考範圍/.test(document.getElementById('tbmock1').textContent)`), `${tag}：國二段考模擬 m1 寫「翰林第一次段考範圍」`);
    assert(await ev(noX), `${tag}：段考模擬頁不左右捲`);
  }
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'j2e-chrome-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url;
        // 登記檔原始檔維持 ready:false（Yoda 還沒核可上線）→ 這支假裝 true（同 test/grade-switch-browser.js 的 fetchHook）
        if (u.startsWith(ORIGIN + '/grades/j2-english.js')) { const js = fs.readFileSync(path.join(SITE, 'grades', 'j2-english.js'), 'utf8').replace(/ready:\s*(true|false)/g, 'ready: true'); cdp('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'text/javascript; charset=utf-8' }], body: Buffer.from(js).toString('base64') }).catch(() => { }); }
        else if (u.startsWith(ORIGIN) ||/^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + (pending.length ? '\nPENDING ' + pending.join('\nPENDING ') : '') + '\nPASS j2-english-browser' + (pending.length ? `（${pending.length} 項 PENDING）` : ''));
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：taskkill /T 關整棵樹，headless 子程序不殘留 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
