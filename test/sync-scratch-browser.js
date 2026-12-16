// test/sync-scratch-browser.js — 同步文件不帶會員識別（2026-12-06）：headless Chrome（CDP）一台裝置，真的 sync.js＋syncmerge.js 跑完整同步
// 用法：node test/sync-scratch-browser.js [網站資料夾，預設＝正本]
// 本機起一個伺服器：靜態檔＋假 kids-sync（/api/sync）＋假會員後端（/gas）；不是 127.0.0.1 的請求一律擋掉（不會碰正式 kids-sync）。
//   雲端文件（舊版寫的）：Scratch key 帶這個帳號的 member_id／pub_id／email 前綴、別人的編號／email；本機：這個帳號的新紀錄＋同一台另一個帳號的
//   → 同步後 PUT 的文件只有 '<堂>'、序列化沒有 K\d+|、@、pub_id；本機補上 'K001|<堂>'、另一個帳號的不動、別人的不套用；
//     講義頁（game/scratch-td，用 KidsCoins.mid() 組 key）看得到從舊 key 對過來的「已完成」；console.info 一筆且不含 email；JS 錯誤 0。
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const SM = require(path.join(SITE, 'syncmerge.js'));
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.SS_PS || 0, PD = +process.env.SS_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const T = Date.UTC(2026, 10, 1), iso = t => new Date(t).toISOString(), L = n => 'scratch-td:L' + n;
const LEAK = /K\d+\||@|pubAbc123/;
// ---------- 假 kids-sync（介面照 _deploy/kids-sync/api/sync.js）----------
const OLD = { v: 9, log: [], scratch: {
  ['K001|' + L(1)]: iso(T + 5000), [L(1)]: iso(T + 9000), ['pubAbc123|' + L(1)]: iso(T + 1000),
  ['pubAbc123|' + L(2)]: iso(T + 2000), ['kid@example.com|' + L(3)]: iso(T + 3000),
  ['K999|' + L(4)]: iso(T + 4000), ['someone@else.org|' + L(5)]: iso(T + 4500) } };
const SYNC = { docs: new Map([['ABCDEFGH', { text: JSON.stringify(OLD), etag: '"v0"' }]]), ver: 0, puts: [] };
function syncApi(req, res, body) {
  const u = new URL(req.url, ORIGIN), code = (u.searchParams.get('code') || '').replace('-', ''), d = SYNC.docs.get(code);
  const send = (st, obj, h) => { res.writeHead(st, Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, h)); res.end(obj == null ? '' : JSON.stringify(obj)); };
  if (req.method === 'POST') return send(201, { ok: true, code: 'ABCD-EFGH' });
  if (u.searchParams.get('part')) return send(404, { ok: false });   // 國中分區：這支測試不管
  if (!d) return send(404, { ok: false });
  if (req.method === 'GET') { if (u.searchParams.get('since') === d.etag) return send(204, null, { 'X-Sync-Etag': d.etag }); res.writeHead(200, { 'Content-Type': 'application/json', 'X-Sync-Etag': d.etag, 'Cache-Control': 'no-store' }); return res.end(d.text); }
  if (req.method === 'PUT') {
    if (req.headers['if-match'] && req.headers['if-match'] !== d.etag) return send(412, { ok: false });
    const etag = '"v' + (++SYNC.ver) + '"'; SYNC.docs.set(code, { text: body, etag }); SYNC.puts.push(body); return send(200, { ok: true }, { 'X-Sync-Etag': etag });
  }
  send(405, {});
}
function gasApi(res, body) {
  let b = {}; try { b = JSON.parse(body); } catch (e) { }
  const R = { getSyncCode: { sync_code: 'ABCD-EFGH' }, setSyncCode: { sync_code: b.sync_code }, memberProfile: { member: { child_nickname: '小測', member_id: 'K001', pub_id: 'pubAbc123', email: 'kid@example.com' } }, getCoins: { balance: 0, streak_days: 0, leave_cards: 1, today: { minutes: 0 }, recent: [] } }[b.action] || {};
  res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(Object.assign({ ok: true }, R)));
}
const srv = http.createServer((req, res) => {
  const chunks = []; req.on('data', c => chunks.push(c)); req.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf8'), p0 = new URL(req.url, ORIGIN).pathname;
    if (p0 === '/api/sync') return syncApi(req, res, body);
    if (p0 === '/gas') return gasApi(res, body);
    let p = decodeURIComponent(p0); if (p.endsWith('/')) p += 'index.html';
    if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
    const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
  });
});
// ---------- CDP ----------
let ws, seq = 0; const pend = new Map(), log = [], errors = [], infos = [];
function cdp(method, params = {}, sessionId) { const id = ++seq; ws.send(JSON.stringify(Object.assign({ id, method, params }, sessionId ? { sessionId } : {}))); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
const INJECT = () => `window.__KIDS_TEST_SYNC_URL = '${ORIGIN}/api/sync'; window.__KIDS_TEST_GAS_URL = '${ORIGIN}/gas';`;
const EXP = Math.floor(Date.now() / 1000) + 90 * 864e2;
const tok = 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub: 'K001', exp: EXP })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(tok)});
  localStorage.setItem('kids_member', JSON.stringify({ child_nickname: '小測', member_id: 'K001', pub_id: 'pubAbc123', email: 'kid@example.com', exp: ${EXP} }));
  localStorage.setItem('ke_sync', JSON.stringify({ code: 'ABCD-EFGH', acct: 'K001' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));
  localStorage.setItem('kids_scratch_done', JSON.stringify(${JSON.stringify({ ['K001|' + L(6)]: iso(T + 6000), ['K888|' + L(7)]: iso(T + 7000), ['K001|' + L(2)]: iso(T + 1500) })})); return 1`;

async function run() {
  const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => cdp(m, p, sessionId);
  await c('Runtime.enable'); await c('Page.enable'); await c('Log.enable'); await c('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
  await c('Page.addScriptToEvaluateOnNewDocument', { source: INJECT() });
  await c('Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 1, mobile: false });
  const ev = async expr => { const r = await c('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; };
  const go = async url => { await c('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 80; i++) { try { if ((await ev('return document.readyState')) === 'complete') break; } catch (e) { } await sleep(100); } await sleep(400); };

  await go('/index.html'); await ev(SEED);
  await go('/index.html'); await sleep(1500);
  await ev(`await KESync.syncNow('full'); return 1`); await sleep(300);
  assert(SYNC.puts.length >= 1, '雲端有舊 key → 同步後 PUT（' + SYNC.puts.length + ' 次）');
  const sent = SYNC.puts[SYNC.puts.length - 1], doc = SM.normalize(JSON.parse(sent));
  assert(!SYNC.puts.some(p => LEAK.test(p)), '每一次 PUT 的序列化文件都沒有 K\\d+|、@、pub_id');
  assert(JSON.stringify(Object.keys(doc.scratch).sort()) === JSON.stringify([L(1), L(2), L(3), L(6)]), '雲端只剩這個帳號的四堂、key＝<堂>: ' + JSON.stringify(doc.scratch));
  assert(doc.scratch[L(1)] === iso(T + 1000) && doc.scratch[L(2)] === iso(T + 1500), '撞在一起留最早的完成時間（L1＝pub_id 舊 key 那份、L2＝本機那份）');
  const lk = await ev(`return JSON.parse(localStorage.getItem('kids_scratch_done'))`);
  assert(lk['K001|' + L(1)] === iso(T + 1000) && lk['K001|' + L(2)] === iso(T + 1500) && lk['K001|' + L(3)] === iso(T + 3000) && lk['K001|' + L(6)], '本機補上 K001|L1／L2／L3（從舊前綴對過來）: ' + JSON.stringify(lk));
  assert(lk['K888|' + L(7)] === iso(T + 7000), '同一台另一個帳號的本機紀錄不動');
  assert(!Object.keys(lk).some(k => /K999|someone@else/.test(k) || k === L(4) || k === L(5)), '別人的 key 沒有套用到本機');
  const info = infos.filter(s => /Scratch/.test(s));
  assert(info.length === 1 && !/@/.test(info[0]), 'console.info 一筆、不含 email: ' + JSON.stringify(info));
  const n = SYNC.puts.length; await ev(`await KESync.syncNow('full'); return 1`); await sleep(300);
  assert(SYNC.puts.length === n, '遷移完再同步不再 PUT');
  // 講義頁：key＝KidsCoins.mid()+'|'+堂 → 從 email 舊 key 對過來的 L3 顯示已完成、別人的 L4 沒有
  await go('/game/scratch-td/web/lesson3.html'); await sleep(500);
  const b3 = await ev(`const b = document.getElementById('kids-done-btn'); return b ? b.textContent : ''`);
  assert(/已完成/.test(b3), '講義第 3 堂（雲端只有 email 前綴的舊 key）顯示已完成: ' + b3);
  await go('/game/scratch-td/web/lesson4.html'); await sleep(500);
  const b4 = await ev(`const b = document.getElementById('kids-done-btn'); return b ? b.textContent : ''`);
  assert(!/已完成/.test(b4), '講義第 4 堂（只有別人的 K999 舊 key）沒有變成已完成: ' + b4);
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ss-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let ver; for (let i = 0; i < 60 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${devPort()}/json/version`)).json(); } catch (e) { } if (!ver) await sleep(250); }
    ws = new WebSocket(ver.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); return; }
      if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 400));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error' && !/scratchblocks render failed/.test(JSON.stringify(d.params.args)) /* 講義的 scratchblocks 走 CDN，測試擋掉外網 */) errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'info') infos.push(d.params.args.map(a => a.value).join(' '));
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT/.test(d.params.entry.text) && !/\/favicon\.ico$/.test(d.params.entry.url || '') && !/\?part=|status of 404/.test(d.params.entry.text + ' ' + (d.params.entry.url || ''))) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }, d.sessionId).catch(() => { });
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }, d.sessionId).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }, d.sessionId).catch(() => { }); }
    });
    await run();
    assert(errors.length === 0, 'JS 錯誤 0 個' + (errors.length ? '：\n' + errors.join('\n') : ''));
    console.log(log.join('\n') + '\nPASS sync-scratch-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
