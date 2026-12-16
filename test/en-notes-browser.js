// test/en-notes-browser.js — 英文文章行內注釋（12-04i）headless Chrome 實測（CDP；本機靜態伺服器）。
// 英文閱讀 j061（國二）：字表字詞標在句子裡、等級 1 不標、字義題的字不標、課文一字不差；桌機移上去／點一下釘住／點別處關、Tab／Esc；點標註不念句子；
//   375 點一下開、再點關、最靠右的字小卡不出畫面、不左右捲；文章含 < 照字顯示（先 esc 再插標記）。
// 國二課本單元 en-g8a-u1 情境對話有行內標註；國一單元 en-g7a-u1 照舊沒有。全程 JS 例外、console.error 0。
// 用法：node test/en-notes-browser.js；EN_SHOTS＝截圖資料夾；EN_PD 換 Chrome 除錯 port；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(__dirname, '..'), OUT = process.env.EN_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = +process.env.EN_PD || 0; let ORIGIN = 'http://127.0.0.1';
const OPTIONAL = /\/english-reading\/data\/j[1-6]\.js$/;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
// ?xss=1：在 reading.js 前插一段，把 j061 第一句前面加上 <img …>（測試現場改，不寫進 repo）
const XSS = `<script>(function () { var a = DATA_ER.filter(function (x) { return x.id === 'j061'; })[0]; a.body[0][0] = '<img src=x id=xss onerror="window.__x=1"> & ' + a.body[0][0]; a.gloss.plum = '<b id=xb>壞</b>'; })();</script>\n`;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); return res.end('404'); }
    if (p === '/english-reading/index.html' && u.searchParams.get('xss')) b = Buffer.from(String(b).replace('<script src="reading.js', XSS + '<script src="reading.js'));
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b);
  });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; }
  window.__said = []; if (window.GeptTTS) window.__ttsSpeak = GeptTTS.speak, GeptTTS.speak = function (t) { __said.push(t); return Promise.resolve(); }; window.speechSynthesis && (speechSynthesis.speak = function (u) { __said.push(u.text); }); return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 60 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); await ev(HOOK); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await sleep(150); }
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function tap(x, y) { for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x: Math.round(x), y: Math.round(y), button: 'left', clickCount: 1 }); await sleep(60); }
async function hover(x, y) { await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(x), y: Math.round(y) }); await sleep(80); }
async function touch(x, y) { await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: Math.round(x), y: Math.round(y) }] }); await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(150); }
async function esc() { for (const type of ['keyDown', 'keyUp']) await cdp('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sleep(80); }
const ntAt = (sel, k) => ev(`const e = document.querySelectorAll(${JSON.stringify(sel)})[${k}]; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`);
const TIP = `const e = document.getElementById('jc-tip'); if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, txt: e.textContent, iw: document.documentElement.clientWidth, ih: innerHeight, open: document.querySelectorAll('.jc-nt[aria-expanded="true"][aria-describedby="jc-tip"]').length }`;
const inView = p => p && p.l >= 0 && p.r <= p.iw && p.t >= 0 && p.b <= p.ih && p.open === 1;
const ART = '#er-art .jc-nt';
// 頁面上每個標註：字表裡有沒有等級 1 的寫法（en-notes 的 note.basic 不外露 → 直接查 DATA_WORDS／DATA_PHRASES）
const INFO = `const a = DATA_ER.filter(x => x.id === 'j061')[0], ns = [...document.querySelectorAll('${ART}')];
  const lv1 = new Set(DATA_WORDS.filter(w => w.lv === 1).map(w => w.w.toLowerCase()).concat(DATA_PHRASES.filter(p => p.lv === 1).map(p => p.p.toLowerCase())));
  const us = EnReading.units(a).map(u => u.t).join('');
  return { n: ns.length, basic: ns.filter(e => lv1.has(e.textContent.toLowerCase())).map(e => e.textContent), dry: ns.filter(e => /^dry$/i.test(e.textContent)).length,
    plum: ns.filter(e => /^plums?$/i.test(e.textContent)).length, same: [...document.querySelectorAll('#er-art .er-s')].map(e => e.textContent).join('') === us,
    a11y: ns.every(e => e.tabIndex === 0 && e.getAttribute('role') === 'button'), box: !!document.querySelector('#er-art .er-glbox'), first: ns[0] && ns[0].textContent }`;

async function reading() {
  await size(1180, 820); await go('/english-reading/index.html?a=j061&preview=1');
  const I = await ev(INFO);
  assert(I.n >= 20 && !I.basic.length && !I.dry && I.plum >= 2 && I.same && I.a11y && I.box, '國二 j061：行內標註 ' + I.n + ' 個、等級 1 不標、字義題的 dry 不標、生字 plum 有標、文章一字不差、可 Tab、生字列表還在 ' + JSON.stringify(I));
  let c = await ntAt(ART, 0); await hover(c[0], c[1]); let p = await ev(TIP);
  assert(inView(p) && /：/.test(p.txt), '桌機滑鼠移上去 → 小卡（英文：中文）在畫面內 ' + JSON.stringify(p));
  await shot('1180x820-en-hover.png');
  await hover(5, 5); assert(!(await ev(TIP)), '滑鼠移開 → 小卡關');
  await ev('__said.length = 0; return 1');
  await hover(c[0], c[1]); p = await ev(TIP); assert(!(await ev('return __said.length')) && p && /🔊$/.test(p.txt) && (await ev(`return getComputedStyle(document.getElementById('jc-tip')).pointerEvents`)) === 'none', '滑鼠移上去：小卡有 🔊（小卡照舊 pointer-events:none）、不念 ' + JSON.stringify(p));
  await tap(c[0], c[1]); await hover(5, 5); assert(inView(await ev(TIP)), '點一下釘住 → 滑鼠移開還在');
  let S = await ev(`return { said: __said.slice(), w: document.querySelector('#jc-tip b').textContent }`);
  assert(S.said.length === 1 && S.said[0] === S.w, '點標註：念小卡上的字（原形）一次、不念句子 ' + JSON.stringify(S));
  await tap(5, 600); assert(!(await ev(TIP)), '點別處 → 小卡關');
  await ev('__said.length = 0; return 1');
  await ev(`document.querySelectorAll('${ART}')[1].focus(); return 1`); assert(inView(await ev(TIP)) && !(await ev('return __said.length')), 'Tab 聚焦 → 小卡、不念');
  for (const type of ['keyDown', 'keyUp']) await cdp('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 }); await sleep(80);
  S = await ev(`return { said: __said.slice(), w: document.querySelector('#jc-tip b').textContent }`);
  assert(S.said.length === 1 && S.said[0] === S.w, '聚焦後按 Enter → 念小卡上的字 ' + JSON.stringify(S));
  await esc(); assert(!(await ev(TIP)), 'Esc → 小卡關');
  // 句子沒標的地方照樣點一下念一句
  const s = await ev(`const e = document.querySelector('#er-art .er-s'); const r = document.createRange(); r.setStart(e.firstChild, 0); r.setEnd(e.firstChild, 2); const b = r.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]`);
  await ev('__said.length = 0; return 1'); await tap(s[0], s[1]); await sleep(150);
  assert((await ev('return __said.length')) >= 1, '點句子沒標的地方 → 照樣念那一句');
  // 375 手機
  await size(375, 812); await go('/english-reading/index.html?a=j061&preview=1');
  assert(await ev(`return document.documentElement.scrollWidth <= innerWidth + 1`), '375：不左右捲');
  await ev('GeptTTS.speak = __ttsSpeak; __said.length = 0; return 1');   // 這段走站上真的 GeptTTS → speechSynthesis.speak（mock）
  c = await ntAt(ART, 0); await touch(c[0], c[1]); p = await ev(TIP); assert(inView(p), '375 點一下 → 小卡在畫面內 ' + JSON.stringify(p));
  S = await ev(`return { said: __said.slice(), w: document.querySelector('#jc-tip b').textContent }`);
  assert(S.said.length === 1 && S.said[0] === S.w, '375 觸控點一下 → GeptTTS 呼叫 speechSynthesis 念小卡上的字 ' + JSON.stringify(S));
  await shot('375x812-en-tap.png');
  await touch(c[0], c[1]); assert(!(await ev(TIP)), '375 再點一下 → 關');
  await touch(c[0], c[1]); const t = await ev(`const r = document.querySelector('#er-art .er-title').getBoundingClientRect(); return [r.left + 5, r.top + r.height / 2]`); await touch(t[0], t[1]); assert(!(await ev(TIP)), '375 點別處（標題）→ 關');
  const k = await ev(`let b = 0, x = -1; document.querySelectorAll('${ART}').forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.right > x && e.getClientRects().length === 1) { x = r.right; b = i; } }); return b`);
  c = await ntAt(ART, k); await touch(c[0], c[1]); p = await ev(TIP); assert(inView(p) && p.r <= p.iw - 7, '375 最靠右的字：小卡夾在畫面內 ' + JSON.stringify(p));
  await shot('375x812-en-right-edge.png');
  // 含 < 的文章與生字：照字顯示、不變成標籤
  await size(820, 1180); await go('/english-reading/index.html?a=j061&preview=1&xss=1'); await tap(5, 5);
  const X = await ev(`const m = [...document.querySelectorAll('${ART}')].filter(e => e.textContent === 'plums')[0]; if (m) m.focus(); const tp = document.getElementById('jc-tip');
    return { img: !!document.getElementById('xss') || !!document.querySelector('#er-art img'), fired: !!window.__x, mark: !!m, b: !!document.getElementById('xb'), tip: tp && !tp.hidden && tp.textContent, s1: document.querySelector('#er-art .er-s').textContent.slice(0, 14) }`);
  assert(!X.img && !X.fired && X.mark && !X.b && X.tip === 'plum：<b id=xb>壞</b>🔊' && X.s1 === '<img src=x id=', '含 < 的文章與生字：照字顯示、沒有變成標籤 ' + JSON.stringify(X));
}

async function textbook() {
  await size(820, 1180);
  await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`);
  await go('/index.html'); await sleep(200);
  await ev(`document.querySelector('#nb-grade [data-grade="J2"]').click(); return 1`); await sleep(300);
  await go('/index.html#tb/en-g8a-u1/learn'); await sleep(300);
  const D = await ev(`const ns = [...document.querySelectorAll('.tb-dialog .jc-nt')], lines = [...document.querySelectorAll('.tb-dialog .tb-bubble .en')];
    return { n: ns.length, lines: lines.length, other: document.querySelectorAll('#tbbody .jc-nt').length - ns.length, view: KidsGrades.view() }`);
  assert(D.lines >= 8 && D.n >= 5 && D.other === 0, '國二 U1 情境對話：行內標註 ' + D.n + ' 個（只在對話裡） ' + JSON.stringify(D));
  const c = await ntAt('.tb-dialog .jc-nt', 0); await ev('__said.length = 0; return 1'); await tap(c[0], c[1]); const p = await ev(TIP);
  const S = await ev(`return { said: __said.slice(), w: document.querySelector('#jc-tip b').textContent }`);
  assert(inView(p) && /🔊$/.test(p.txt) && S.said.length === 1 && S.said[0] === S.w, '國二對話：點標註開小卡（有 🔊）、speechSynthesis 念小卡上的字、不念句子 ' + JSON.stringify([p, S]));
  await shot('820x1180-g8-dialog-tap.png');
  await size(375, 812); await go('/index.html#tb/en-g8a-u1/learn'); await sleep(300);
  assert(await ev(`return document.documentElement.scrollWidth <= innerWidth + 1`), '375 國二對話：不左右捲');
  await ev(`document.querySelector('#nb-grade [data-grade="J1"]') && document.querySelector('#nb-grade [data-grade="J1"]').click(); return 1`);
  await go('/index.html#tb/en-g7a-u1/learn'); await sleep(300);
  const J1 = await ev(`return { lines: document.querySelectorAll('.tb-dialog .tb-bubble .en').length, n: document.querySelectorAll('.jc-nt').length, hash: location.hash }`);
  assert(J1.n === 0, '國一單元：沒有行內標註（照舊） ' + JSON.stringify(J1));
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'enb-'));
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
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !(/404/.test(d.params.entry.text) && OPTIONAL.test(d.params.entry.url || '')) && !/net::ERR_(NAME|CONNECTION|INTERNET|ADDRESS)/.test(d.params.entry.text)) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await reading();
    await textbook();
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'en-notes-browser FAILED' : 'en-notes-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // Windows：taskkill /T 關整棵樹
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
