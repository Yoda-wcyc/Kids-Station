// test/g7-ui-browser.js — 國一學頁元件（math/grade/g7-ui.js，U 包）headless Chrome 實測（CDP；本機靜態伺服器）。
// grade.html 還沒載入 g7-ui.js／國一單元檔時（E 包上線前），伺服器回應 grade.html 時在 g7-err.js 後面「動態插入」這些 script（不改檔）。
// 每個有 learn 的國一單元頁、iPad 直放 820×1180 與橫放 1180×820：
//   每個元件都畫出來（不是「製作中」）、不左右捲、按鈕 ≥44px、SVG 不高過畫面；步驟動畫真的點「下一步／上一步」會換步；
//   g7a1 的 🎞️ J 播到最後「練一題」→ 照正解作答 → 答對、kids_mg 記一次（api.record 接上）；g7a10 天平輸入方程式一步一步到 x＝…；
//   沒掛在任何單元的元件（proptable）用 &xl= 臨時掛上去測。全程 JS 例外 0。
// 用法：node test/g7-ui-browser.js；G7_SHOTS＝截圖資料夾（每個元件每個方向一張）；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(__dirname, '..'), OUT = process.env.G7_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = +process.env.G7_PD || 0; let ORIGIN = 'http://127.0.0.1';   // Chrome 除錯 port 預設 0＝Chrome 自己挑；伺服器 port 由系統挑（避開別的測試）
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const gdir = path.join(SITE, 'math', 'grade');
const extra = () => fs.readdirSync(gdir).filter(f => /^(g7[ab]\d+|g7w-[\w-]+)\.js$/.test(f)).map(f => 'grade/' + f).concat(['grade/g7-ui.js']);
// &xl=[{"widget":"proptable"}]：臨時多掛幾個 learn 元件（測試沒掛到單元的元件）
const HOOK = `(function(){var m=/[?&]xl=([^&]+)/.exec(location.search),u=(/[?&]u=([^&]+)/.exec(location.search)||[])[1];if(m&&u&&MG.UNITS[u])MG.UNITS[u].learn=(MG.UNITS[u].learn||[]).concat(JSON.parse(decodeURIComponent(m[1])));})();`;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (p === '/__g7hook.js') { res.writeHead(200, { 'Content-Type': TYPES['.js'] }); return res.end(HOOK); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); return res.end('404'); }
    if (p === '/math/grade.html') { let h = b.toString('utf8'); const add = extra().filter(s => !h.includes('src="' + s + '"')).map(s => `<script src="${s}"></script>`).join(''); h = h.replace('<script src="grade/g7-err.js"></script>', m => m + add).replace(/<script>(\r?\n)\(function \(\) \{/, m => '<script src="/__g7hook.js"></script>' + m); b = Buffer.from(h); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b);
  });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 60 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(250); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await sleep(150); }
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function tap(x, y) { for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x: Math.round(x), y: Math.round(y), button: 'left', clickCount: 1 }); await sleep(80); }
async function press(sel) { const c = await ev(`const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`); if (!c) throw new Error('no ' + sel); await tap(c[0], c[1]); }
async function drag(sel, dx) { const c = await ev(`const b = document.querySelector(${JSON.stringify(sel)}); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`); await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: c[0], y: c[1], button: 'left', clickCount: 1 }); for (let k = 1; k <= 6; k++) { await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c[0] + dx * k / 6, y: c[1], button: 'left', buttons: 1 }); await sleep(20); } await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: c[0] + dx, y: c[1], button: 'left', clickCount: 1 }); await sleep(100); }
const LOGIN = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;

// 一個元件的版面檢查：畫出來、按鈕夠大、SVG 不比畫面高、整頁不左右捲
const CHECK = id => `const el = document.getElementById(${JSON.stringify(id)}); const bad = [];
  if (!el || !el.classList.contains('g7ui')) return { ok: false, why: 'not mounted: ' + (el ? el.textContent.slice(0, 40) : 'missing') };
  el.querySelectorAll('button').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && (r.height < 43.5 || r.width < 43.5) && !b.closest('.gq')) bad.push(b.textContent.trim() + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); });
  const svgs = [...el.querySelectorAll('.g7-svg')].map(s => s.getBoundingClientRect().height);
  return { ok: !bad.length && svgs.every(h => h <= innerHeight * 0.62) && document.documentElement.scrollWidth <= innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1, bad, svgs, sw: document.documentElement.scrollWidth, iw: innerWidth };`;

async function component(u, id, tag) {
  const r = await ev(CHECK(id)); assert(r.ok, `${tag} ${u} #${id}: mounted, buttons ≥44px, SVG ≤ 62% of screen, no sideways scroll ${JSON.stringify(r)}`);
  await ev(`document.getElementById(${JSON.stringify(id)}).scrollIntoView({ block: 'start' }); window.scrollBy(0, -8); return 1`); await sleep(120);
  if (/^steps-/.test(id)) {   // 真的點：下一步 ×2 → 上一步 → 下一步，步數跟著變
    const no = () => ev(`return document.querySelector('#${id} .g7-no').textContent`);
    const n0 = await no(); await press(`#${id} [data-a="next"]`); await press(`#${id} [data-a="next"]`); await sleep(500); const n2 = await no();
    await press(`#${id} [data-a="prev"]`); await sleep(700); const n1 = await no(); await press(`#${id} [data-a="next"]`); await sleep(1500);
    assert(/第 1 \//.test(n0) && /第 3 \//.test(n2) && /第 2 \//.test(n1), `${tag} ${id}: 下一步／上一步 ${n0} → ${n2} → ${n1}`);
    await ev(`document.getElementById(${JSON.stringify(id)}).scrollIntoView({ block: 'start' }); window.scrollBy(0, -8); return 1`); await sleep(100);
  } else if (id === 'w-numline') { if (await ev(`return !!document.querySelector('#${id} [data-h]')`)) await drag(`#${id} [data-h]`, 120); else { await press(`#${id} [data-a="go"]`); await sleep(2200); assert(/停在/.test(await ev(`return document.querySelector('#${id} .g7-info').textContent`)), `${tag} numline walk: 走！→ 停在…`); } }
  else if (id === 'w-tiles') { await press(`#${id} [data-add="1,1"]`); await press(`#${id} [data-add="1,-1"]`); await press(`#${id} [data-add="1,1"]`); }
  else if (id === 'w-sieve') { await press(`#${id} [data-n="2"]`); await sleep(2500); assert(await ev(`return document.querySelector('#${id} [data-n="2"]').className === 'pr' && document.querySelector('#${id} [data-n="98"]').className === 'x'`), `${tag} sieve: 點 2 → 2 圈起來、98 劃掉`); }
  else if (id === 'w-grid') { const c = await ev(`const s = document.querySelector('#${id} svg'), r = s.getBoundingClientRect(); return [r.left + r.width * (22 + 11 * 28) / 492, r.top + r.height * (22 + 6 * 28) / 492]`); await tap(c[0], c[1]); if (!/line/.test(await ev(`return document.querySelector('#${id} [aria-pressed="true"]').dataset.mode`))) assert(/\(3, 2\)/.test(await ev(`return document.querySelector('#${id} .g7-info').textContent`)), `${tag} grid: 點 (3, 2) 顯示坐標`); }
  else if (id === 'w-statpull') { await drag(`#${id} [data-h]`, 500); assert(/拉高/.test(await ev(`return document.querySelector('#${id} .g7-info').textContent`)), `${tag} statpull: 拖成極端值 → 平均數被拉高`); }
  else if (id === 'w-perp') { for (let k = 0; k < 16; k++) await press(`#${id} [data-a="r"]`); assert(/最短/.test(await ev(`return document.querySelector('#${id} .g7-info').textContent`)), `${tag} perp: Q 走到垂足 → 最短`); }
  else if (id === 'w-fold') { await press(`#${id} [data-a="fold"]`); await sleep(1500); assert(/重合/.test(await ev(`return document.querySelector('#${id} .g7-info').textContent`)), `${tag} fold: 摺了有結果`); }
  else if (id === 'w-cubes') { await press(`#${id} [data-c="0,2"]`); await press(`#${id} [data-a="cw"]`); }
  else if (id === 'w-proptable') { await press(`#${id} [data-x="3,1"]`); assert(/>5<[\s\S]*>15</.test(await ev(`return document.querySelector('#${id} .g7-pt').innerHTML`)), `${tag} proptable: x 4→5、y＝15`); await press(`#${id} [data-mode="inverse"]`); }
  else if (id === 'w-balance7') {
    await ev(`const i = document.querySelector('#${id} .g7-eqin'); i.value = '2(x−1)=−x+4'; return 1`); await press(`#${id} [data-a="go"]`);
    for (let k = 0; k < 6; k++) { const d = await ev(`return document.querySelector('#${id} [data-a="next"]').disabled`); if (d) break; await press(`#${id} [data-a="next"]`); }
    assert(/x ＝ 2。驗算/.test(await ev(`return document.querySelector('#${id} .g7-cap').textContent`)), `${tag} balance7: 2(x−1)＝−x＋4 一步一步到 x ＝ 2、驗算`);
    await press(`#${id} [data-a="sc"]`); assert(/搬到/.test(await ev(`return document.querySelector('#${id} .g7-book').textContent`)), `${tag} balance7: 移項寫法`);
    await ev(`const i = document.querySelector('#${id} .g7-eqin'); i.value = 'x*x=4'; return 1`); await press(`#${id} [data-a="go"]`);
    assert(/x²/.test(await ev(`return document.querySelector('#${id} .g7-msg').textContent`)), `${tag} balance7: 不合法的式子有白話提醒`);
    await press(`#${id} [data-p="3x+2=x-6"]`);
  }
  await ev(`document.getElementById(${JSON.stringify(id)}).scrollIntoView({ block: 'start' }); window.scrollBy(0, -8); return 1`); await sleep(150);
  await shot(`${tag}-${u}-${id}.png`);
}

async function run() {
  const units = await (async () => { await size(820, 1180); await go('/math/grade.html?u=g7a1'); return ev(`return KidsGrades.entries('math', 'J1').flatMap(e => e.books.flatMap(b => b.units.map(u => u[0]))).sort()`); })();
  assert(units.length >= 1, 'units with learn: ' + units.join(','));
  const seen = new Set();
  for (const [w, h] of [[820, 1180], [1180, 820]]) {
    const tag = w + 'x' + h; await size(w, h);
    const pt = units.includes('g7b7') ? [] : ['g7b7'];   // proptable 還沒掛到 g7b7 時臨時掛
    for (const u of units.concat(pt)) {
      const xl = pt.includes(u) ? '&xl=' + encodeURIComponent(JSON.stringify([{ widget: 'proptable' }])) : '';
      await go('/math/grade.html?u=' + u + xl); await ev(LOGIN);
      const ids = await ev(`return [...document.querySelectorAll('#learn .g7l')].map(e => e.id)`);
      for (const id of ids) { await component(u, id, tag); seen.add(id); }
    }
  }
  const all = 'HIJKLMNOPQRSTU'.split('').map(k => 'steps-' + k).concat(['numline', 'tiles', 'sieve', 'grid', 'statpull', 'perp', 'fold', 'cubes', 'balance7', 'proptable'].map(k => 'w-' + k));
  log.push('note 沒掛在任何單元頁的元件：' + (all.filter(x => !seen.has(x)).join(',') || '（沒有）'));
  // 練一題：g7a1 🎞️ J 播到最後 → 練一題 → 照正解作答 → 答對、kids_mg 記一次
  await size(820, 1180); await go('/math/grade.html?u=g7a1'); await ev(`localStorage.removeItem('kids_mg'); return 1`); await go('/math/grade.html?u=g7a1'); await ev(LOGIN);
  for (let k = 0; k < 12; k++) { const t = await ev(`return document.querySelector('#steps-J [data-a="next"]').hidden`); if (t) break; await press('#steps-J [data-a="next"]'); }
  const Q = await ev(`const b = document.querySelector('#steps-J .g7pq'); const Q = MG.byId(b.dataset.g7q); return { id: Q.id, t: Q.t, a: Q.a }`);
  assert(Q && /^g7a1-(abs|dist)\d+$/.test(Q.id), '練一題：抽到 g7a1 的 abs／dist 題 ' + Q.id);
  const v = Q.a[1] === 1 ? String(Q.a[0]) : Q.a[0] + '/' + Q.a[1];
  await ev(`const i = document.querySelector('#steps-J .g7pq input'); i.value = ${JSON.stringify(v)}; return 1`); await press(`#steps-J [data-g7ok="${Q.id}"]`); await sleep(200);
  const R = await ev(`return { fb: (document.querySelector('#steps-J .g7pq .fb') || {}).textContent || '', c: ((JSON.parse(localStorage.getItem('kids_mg') || '{}').c) || {})[${JSON.stringify(Q.id)}] }`);
  assert(/答對了/.test(R.fb) && R.c === 1, '練一題：照正解作答 → 答對、kids_mg.c 記 1 次（api.record 接上）' + JSON.stringify(R));
  await ev(`document.getElementById('steps-J').scrollIntoView({ block: 'start' }); return 1`); await shot('820x1180-g7a1-steps-J-practice.png');
}

(async () => {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'g7ui-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 300)); });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await run();
    assert(!errors.length, 'no JS exceptions ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'g7-ui-browser FAILED' : 'g7-ui-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
