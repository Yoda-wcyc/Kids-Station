// test/mindmap-phone-browser.js — 手機上的心智圖：從首頁進單元，內容區夠高、點得到、打得了字、看得到對錯和下一步（2026-12-24）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。改自 test/cloze-swap-browser.js。
// 用法：node test/mindmap-phone-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 CS_PS／CS_PD 換 port
// 以前頁首（標題＋完成橫幅＋模式按鈕）最高 567px、整頁又不能捲，375×667 內容區是 0。點擊都用真的滑鼠／觸控事件（被蓋住就會點錯）
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.CS_PS || 0, PD = +process.env.CS_PD || 0;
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
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'), TOK = b64({ alg: 'x' }) + '.' + b64({ sub: 'testA', exp: Math.floor(Date.now() / 1000) + 864e3 }) + '.x';   // 假票，只在本機
const F = `const f = document.querySelector('.frame-wrap iframe'), w = f.contentWindow, d = w.document, fr = f.getBoundingClientRect(), $ = q => d.querySelector(q);`;
const size = (width, height) => cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
let tag = '', nav = 0; const same = (c, m) => assert(c, tag + m);
async function open(sub, u, m, login) {
  await go('/index.html?n=' + ++nav);
  await ev(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: '${/^g7/.test(u) ? 'J1' : 'G5'}' }));
    if (${login}) localStorage.setItem('kids_jwt', '${TOK}'); localStorage.setItem('kids_mm_progress', JSON.stringify({ '${sub}:${u}': { unlocked: 4, best: {}, passedAt: {}, lastPassAt: 0, reviewStep: 0 } })); return 1`);
  await go('/index.html?n=' + ++nav + '#s/' + sub + '/' + u + '/' + m);
  for (let i = 0; i < 60 && !(await ev(`const f = document.querySelector('.frame-wrap iframe'); return !!(f && f.contentWindow.MM && f.contentDocument.querySelector('.mm-main'))`)); i++) await sleep(100);
  await sleep(500);
}
// 內容區看得到多高、整頁有沒有左右捲、標註看得到幾行
const area = () => ev(F + `const q = $('.mm-main').getBoundingClientRect(), H = w.innerHeight; return { h: Math.round(q.height), see: Math.round(Math.min(q.bottom, H) - Math.max(q.top, 0)), over: d.documentElement.scrollWidth - w.innerWidth, own: [document, d].flatMap(x => [...x.querySelectorAll('[data-yoda-own]')]).filter(x => x.getClientRects().length).length }`);
// 元素中心點（外層座標）；捲得到、沒被別的東西蓋住才回座標
const at = (q, scroll = true) => ev(F + `const e = $('${q}'); if (!e) return null; if (${scroll}) e.scrollIntoView({ block: 'nearest' }); await new Promise(r => setTimeout(r, 60)); const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, h = d.elementFromPoint(x, y), X = fr.left + x, Y = fr.top + y; return h && (e.contains(h) || h.contains(e) && h.closest('[data-act],[data-ia]') === e) && document.elementFromPoint(X, Y) === f ? { x: X, y: Y } : { bad: (h ? h.tagName + '.' + h.className : '畫面外') + ' ' + [x, y].map(Math.round) }`);
async function tap(q, scroll) {
  const p = await at(q, scroll); same(p && !p.bad, '點得到 ' + q + (p && p.bad ? '（擋住：' + p.bad + '）' : p ? '' : '（沒有這個元素）'));
  for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: 'left', clickCount: 1 }); await sleep(180);
}
const has = q => ev(F + `const e = $('${q}'); return !!e && !e.hidden && !e.disabled && e.getClientRects().length > 0`);
// 用手拖地圖，把第一個還沒作答的空格拖到地圖中間偏下（上面是工具列）
async function toBlank() {
  const m = await ev(F + `const e = $('[data-blank]:not(.ok)').getBoundingClientRect(), v = $('#vp').getBoundingClientRect(); return { x: fr.left + v.left + v.width * .4, y: fr.top + v.top + v.height * .75, dx: v.left + v.width * .4 - e.left - e.width / 2, dy: v.top + v.height * .75 - e.top - e.height / 2 }`), s = await ev(F + 'return w.scrollY');
  const M = (type, x, y) => cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: 1, clickCount: 1 });
  await M('mousePressed', m.x, m.y); for (let i = 1; i <= 8; i++) await M('mouseMoved', m.x + m.dx * i / 8, m.y + m.dy * i / 8); await M('mouseReleased', m.x + m.dx, m.y + m.dy); await sleep(200);
  same(await ev(F + 'return w.scrollY') === s, '拖地圖時整頁不跟著捲');
}
// 打字時鍵盤打開：視窗縮短 260px，輸入格要還看得到、點得到
async function keyboard(q, W, H) { await size(W, H - 260); await sleep(250); await tap(q); same(await ev(F + `return d.activeElement === $('${q}')`), '鍵盤打開時 ' + q + ' 沒被蓋住'); await size(W, H); await sleep(250); }

const answerOne = async () => {   // 互動圖題：不管哪一種，做一個答案、送出
  if (await has('.ia-opt')) await tap('.ia-opt'); else {
    if (await has('.ia-pool .ia-card')) for (let i = 0; i < 9 && await has('.ia-pool .ia-card'); i++) { await tap('.ia-pool .ia-card'); await tap('.ia-slot:not(:has(.ia-card))'); }
    else if (await has('button[data-ia="pin"]')) await tap('button[data-ia="pin"]');
    await tap('[data-ia="ok"]');
  }
};
async function run() {
  for (const [W, H, min] of [[375, 667, 340], [375, 812, 340], [390, 844, 340], [667, 375, 130]]) for (const login of [true, false]) for (const [sub, u] of W === 375 && H === 667 ? [['social', 'u1'], ['science', 'n1'], ['science', 'g7a1']] : [['social', 'u1']]) {
    const T = `${W}×${H} ${login ? '登入' : '未登入'} ${sub} ${u} `; await size(W, H);
    for (const m of login ? ['cloze', 'ia', 'read', 'arch', 'quiz', 'lit', 'exam', 'card'] : ['cloze', 'read']) {
      tag = T + m + '：'; await open(sub, u, m, login); if (!(await ev(F + `return !!$('#modes [data-v="${m}"]:not([hidden])')`))) continue;   // 這個單元沒有這個模式
      const a = await area(); same(a.h >= min && a.see >= min, '內容區夠高、一打開就在畫面上 ' + JSON.stringify(a)); same(a.over <= 0, '沒有左右捲'); same(a.own === 1, '標註一行');
      if (login && m === 'cloze') {
        if (W === 375 && H === 667) await shot(sub + '_' + u + '_填空');
        await tap('[data-act="expandAll"]', false); await sleep(500); await toBlank(); await tap('[data-blank]:not(.ok)', false); same(await has('#popIn'), '作答視窗打開');
        await tap('#popIn'); await cdp('Input.insertText', { text: '不對的答案' }); if (H > W) await keyboard('#popIn', W, H); await tap('#pop [data-act="blankOk"]');
        same(/不對/.test(await ev(F + `return $('#popMsg').textContent`)), '看得到對錯'); await at('#popMsg').then(p => same(p && !p.bad, '對錯沒被蓋住')); await tap('#pop [data-act="blankShow"]'); same(!(await has('#pop')), '看答案後回到地圖');
      }
      if (login && m === 'ia') {
        if (W === 375 && H === 667) await shot(sub + '_' + u + '_圖解');
        for (let i = 0; i < 10; i++) { await answerOne(); await tap('[data-act="qNext"]'); } same(/答對/.test(await ev(F + `return $('#panel').innerText`)), '10 題做得完');
      }
      if (login && m === 'quiz') { for (let i = 0; i < 9 && !(await has('[data-act="qmc"],[data-act="qtf"]')); i++) await ev(F + `const Z = w.MM.state().QZ; Z.i++; w.MM.act('qoReset', {}); return 1`).catch(() => { }); await tap('[data-act="qmc"],[data-act="qtf"]'); await tap('[data-act="qNext"]'); }
      if (login && m === 'arch' && H > W) {
        await ev(F + `w.MM.act('archGo', { v: '1' }); return 1`); await sleep(500); await tap('.ac'); same(await has('.ac.sel'), '第 1 關選得到卡片');
        await ev(F + `w.MM.act('archHome', {}); w.MM.act('archGo', { v: '2' }); return 1`); await sleep(500); await tap('#trayBot .opt:last-child');
        await ev(F + `w.MM.act('archHome', {}); w.MM.act('archGo', { v: '3' }); return 1`); await sleep(500); await tap('#l3in'); await cdp('Input.insertText', { text: '不對的答案' }); await keyboard('#l3in', W, H); await tap('[data-act="l3ok"]'); await tap('#l3next');
      }
      // 手指從最上面那條往下拉，拉得回模式按鈕；按了換模式又回到內容區
      if (m === 'read' || m === 'cloze') {
        for (let k = 0; k < 8 && await ev(F + 'return w.scrollY'); k++) {
          const g = await ev(F + `const q = $('.mm-main').getBoundingClientRect(); return { x: fr.left + fr.width / 2, y: fr.top + Math.max(12, Math.min(q.top, w.innerHeight / 2) / 2) }`);
          await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [g] }); for (let s = 1; s <= 10; s++) { await cdp('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: g.x, y: g.y + s * (H - g.y - 5) / 10 }] }); await sleep(16); } await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(250);
        }
        same(await ev(F + 'return w.scrollY') === 0, '往下拉回得到最上面'); await tap('#modes [data-v="read"]'); same((await area()).see >= min, '換模式後內容區在畫面上');
        if (!login) { await ev(F + 'w.scrollTo(0, 0); return 1'); await tap('#modes [data-v="cloze"]'); same(await has('.ka-modal') && /看重點/.test(await ev(F + `return $('#modes .on').textContent`)), '沒登入：看重點可以用，考考自己先問登入'); }
      }
    }
  }
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'mp-chrome-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS mindmap-phone-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
