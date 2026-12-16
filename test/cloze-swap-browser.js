// test/cloze-swap-browser.js — 心智圖「考考自己」同句並列詞對調也算對、改過字的題目舊錯題接得上（2026-12-13）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰線上同步）。改自 test/norepeat-browser.js。
// 用法：node test/cloze-swap-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 CS_PS／CS_PD 換 port
// 社會、自然、國一自然各一句並列詞：第一格寫另一格的答案 → 對；同一個詞再寫第二格 → 不對（不能重複得分）；補上剩下的詞 → 對；第一格不進錯題庫
// 不是並列的（資料標 par:false、中間隔著別的字）：寫另一格的答案 → 照舊不對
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
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
// 開單元、進考考自己，這一句固定挖 ws 這幾個詞；回 {詞: 格子 key}
async function open(page, u, pid, ws) {
  await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); return 1`);
  await go(`/mindmap/${page}.html?u=${u}&seed=7`); await ev(HOOK);
  const keys = await ev(`const SB = SocialBlanks, raw = SB.drawCloze, ws = ${JSON.stringify(ws)}, key = {};
    SB.drawCloze = function (pts) { const r = raw.apply(SB, arguments), P = pts.find(p => p.pid === '${pid}'); r.picks[P.pid] = ws.map(w => P.np.cands.findIndex(c => c.w === w)).sort((a, b) => a - b); ws.forEach(w => { key[w] = P.pid + ':' + P.np.cands.findIndex(c => c.w === w); }); return r; };
    document.querySelector('[data-act="mode"][data-v="cloze"]').click(); document.querySelector('[data-act="expandAll"]').click(); return key`);
  await sleep(200); return keys;
}
const put = (key, v) => ev(`document.querySelector('[data-blank="${key}"]').click(); document.getElementById('popIn').value = '${v}'; document.querySelector('#pop [data-act="blankOk"]').click();
  const b = document.querySelector('[data-blank="${key}"]'), open = !document.getElementById('pop').hidden; if (open) document.querySelector('#pop [data-act="popClose"]').click(); return { ok: b.classList.contains('ok'), text: b.textContent }`);
async function run() {
  await cdp('Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 1, mobile: false });
  for (const [page, u, pid, A, B] of [['social', 'u2', 'u2-l2-t1-p1', '基督教', '天主教'], ['social', 'u3', 'u3-l2-t1-p0', '雞籠', '打狗'], ['science', 'n3', 'n3-b3c-s', '偏藍色', '偏綠色'], ['science7', 'g7b10', 'g7b10-l1-c2-p0', '球菌', '螺旋菌']]) {
    const k = await open(page, u, pid, [A, B]), r1 = await put(k[A], B);
    assert(r1.ok && r1.text.includes(B), `${pid}：第一格（${A}）寫「${B}」算對 ` + JSON.stringify(r1));
    const r2 = await put(k[B], B);
    assert(!r2.ok, `${pid}：「${B}」已經寫過，第二格再寫一次不算`);
    const r3 = await put(k[B], A);
    assert(r3.ok && r3.text.includes(A), `${pid}：第二格補「${A}」算對 ` + JSON.stringify(r3));
    const mk = await ev(`return Object.keys(Object.assign({}, ...Object.values(JSON.parse(localStorage.getItem('kids_mistakes') || '{}')))).filter(x => x.includes('${pid}'))`);
    assert(!mk.some(x => x.endsWith('|' + B)), `${pid}：對調寫對的「${B}」沒有進錯題庫 ` + JSON.stringify(mk));
    await shot(pid);
  }
  for (const [page, u, pid, A, B] of [['science', 'n15', 'n15-a2-p0', '四面環海', '高山'], ['social', 'u2', 'u2-l1-t2-p1', '熱蘭遮城', '普羅民遮城']]) {
    const k = await open(page, u, pid, [A, B]), r = await put(k[A], B);
    assert(!r.ok, `${pid}：不是並列，對調照舊不對`);
  }
  // 題目改過字（S.qid）：舊題目存下的錯題，錯題重練照樣出得來（出的是新題目）
  const OLD = '清法戰爭後的第二年，臺灣發生了什麼大事？', NEW = '清法戰爭爆發的第二年，臺灣發生了什麼大事？';
  await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); return 1`);
  await go('/mindmap/social.html?u=u3'); await ev(`KidsMistakes.record('social', 'u3|q|' + KidsMistakes.hash('${OLD}'), false, { u: 'u3', k: 'q', s: '${OLD}', a: 'x' }); return 1`);
  await go('/mindmap/social.html?mistakes=1'); await ev(HOOK); await sleep(400);
  assert((await ev('return document.body.innerText')).includes(NEW), '改過字的題目：舊的錯題紀錄對得到新題目');
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cs-chrome-'));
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
    console.log(log.join('\n') + '\nPASS cloze-swap-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
