// test/cutover-browser.js — 舊網址橫幅 migrate/banner.js headless Chrome 實測（CDP）。改自 test/nocopy-browser.js。
// 用法：node test/cutover-browser.js [網站資料夾，預設＝正本]
// 不用架伺服器：CDP Fetch 攔下 https://yoda-wcyc.github.io/Kids-Station/*（舊網址）與 https://kids-station-eight.vercel.app/*（新網址）直接回本機檔，其他外連一律擋掉。
// banner.js 回應時把 ON 改成 true（模擬切換日）；另外抽一頁用原檔（ON＝false）確認平常不出現。
//   1. 主要頁 × iPad 直放（820×1180）、橫放（1180×820）：舊網址有橫幅、在 body 最上面、不是 fixed、按鈕 ≥44px、頁面上其他按鈕沒被它蓋住、一鍵搬家連舊網址 migrate/out.html
//   2. 新網址不出現；ON＝false 不出現；「之後再說」收起、重新整理也不出現（3 天）
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.CB_PD || 0;
const OLD = 'https://yoda-wcyc.github.io/Kids-Station/', NEW = 'https://kids-station-eight.vercel.app/';
const PAGES = ['index.html', 'account.html', 'mistakes.html', 'ailab/index.html', 'comics/index.html', 'english-reading/index.html', 'finance/index.html', 'gept/index.html', 'grading/index.html', 'chinese/reading.html', 'chinese/idioms/idioms.html', 'chinese/writing/writing.html'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm' };
let ws, seq = 0, bannerOn = true; const pend = new Map(), log = [], errors = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url }); await sleep(500); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };

function serve(d) {
  const u = new URL(d.params.request.url), base = u.href.startsWith(OLD) ? OLD : u.href.startsWith(NEW) ? NEW : null;
  if (!base) return cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { });
  let rel = decodeURIComponent(u.pathname.slice(new URL(base).pathname.length)); if (!rel || rel.endsWith('/')) rel += 'index.html';
  const f = path.join(SITE, rel);
  let body; try { body = fs.readFileSync(f); } catch (e) { return cdp('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: 404, body: '' }).catch(() => { }); }
  if (rel === 'migrate/banner.js' && bannerOn) body = Buffer.from(body.toString('utf8').replace('const ON = false;', 'const ON = true;'));
  cdp('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: TYPES[path.extname(f)] || 'application/octet-stream' }, { name: 'Cache-Control', value: 'no-store' }], body: body.toString('base64') }).catch(() => { });
}

// 橫幅檢查：在不在、位置、按鈕大小、有沒有蓋到別的可點元件（每個可見按鈕／連結的中心點 elementFromPoint 不能落在橫幅裡）
const PROBE = `const b = document.getElementById('kids-move-banner'); if (!b) return { has: false };
  const r = b.getBoundingClientRect(), cs = getComputedStyle(b), btn = [...b.querySelectorAll('a,button')].map(x => { const q = x.getBoundingClientRect(); return [Math.round(q.width), Math.round(q.height)]; });
  const covered = [...document.querySelectorAll('a,button,input,select,summary,[role=button]')].filter(x => !b.contains(x) && x.offsetParent && x.getClientRects().length).filter(x => {
    const q = x.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2; if (cx < 0 || cy < 0 || cx > innerWidth || cy > innerHeight) return false;
    const e = document.elementFromPoint(cx, cy); return e && b.contains(e); }).map(x => x.outerHTML.slice(0, 80));
  return { has: true, first: b.parentNode === document.documentElement && b.nextElementSibling === document.body, pos: cs.position, top: Math.round(r.top), w: Math.round(r.width), vw: document.documentElement.clientWidth, btn, covered, href: b.querySelector('#kmv-go').href, txt: b.textContent };`;

async function run() {
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  for (const [w, h, tag] of [[820, 1180, '直放'], [1180, 820, '橫放']]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    for (const p of PAGES) {
      await go(OLD + p); const r = await ev(PROBE);
      assert(r.has && r.first && r.pos !== 'fixed' && r.pos !== 'sticky' && r.top === 0 && r.w === r.vw, `${tag} ${p}: 舊網址有橫幅、在 body 最上面、跟著捲（${r.pos}）` + JSON.stringify({ first: r.first, top: r.top, w: r.w, vw: r.vw }));
      assert(r.btn.length === 2 && r.btn.every(([bw, bh]) => bw >= 44 && bh >= 44), `${tag} ${p}: 兩個按鈕 ≥44px ${JSON.stringify(r.btn)}`);
      assert(!r.covered.length, `${tag} ${p}: 沒蓋住頁面按鈕` + (r.covered.length ? ' ' + r.covered.join(' | ') : ''));
      assert(r.href === OLD + 'migrate/out.html' && /kids\.yodaresearch\.com/.test(r.txt) && /一鍵搬家/.test(r.txt), `${tag} ${p}: 一鍵搬家 → ${r.href}`);
    }
  }
  await cdp('Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 1, mobile: false });
  for (const p of ['index.html', 'grading/index.html']) { await go(NEW + p); assert(!(await ev(PROBE)).has, `新網址 ${p}: 不出現`); }
  await go(OLD + 'geo/unit.html?u=g1'); assert(!(await ev(PROBE)).has, '沒載橫幅的頁（地理單元）: 不出現');
  // iframe：舊網址首頁裡嵌一個有載橫幅的頁 → iframe 裡不出現
  await go(OLD + 'index.html'); await ev(`const f = document.createElement('iframe'); f.src = 'account.html'; f.id = 'tf'; document.body.appendChild(f); await new Promise(r => f.onload = r); await new Promise(r => setTimeout(r, 300)); return 1`);
  assert(await ev(`return !document.getElementById('tf').contentDocument.getElementById('kids-move-banner')`), 'iframe 裡不出現');
  // 一鍵搬家：真的點 → 到舊網址 out.html（沒登入顯示去登入）
  await go(OLD + 'account.html'); await ev(`document.getElementById('kmv-go').click(); return 1`); await sleep(600); for (let i = 0; i < 40 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100);
  assert(await ev('return location.href') === OLD + 'migrate/out.html', '點一鍵搬家 → 舊網址 migrate/out.html');
  // 之後再說
  await go(OLD + 'index.html'); await ev(`document.getElementById('kmv-later').click(); return 1`);
  const later = await ev(`return [!!document.getElementById('kids-move-banner'), +localStorage.getItem('kids_move_later') - Date.now()]`);
  assert(!later[0] && later[1] > 2.9 * 864e5 && later[1] <= 3 * 864e5, '之後再說：收起、記 3 天');
  await go(OLD + 'index.html'); assert(!(await ev(PROBE)).has, '之後再說：重新整理也不出現');
  await ev(`localStorage.setItem('kids_move_later', String(Date.now() - 1)); return 1`); await go(OLD + 'index.html'); assert((await ev(PROBE)).has, '3 天到了：又出現');
  // 轉址殼＋真的 IndexedDB：舊網址這台的 hw_world 有世界、localStorage 沒要搬的 → 停下來顯示一鍵搬家；刪掉世界 → 不顯示（?stay=1 才不會真的轉走）
  const SH = OLD + 'migrate/redirect-shell.html?stay=1', LEFT = `for (let i = 0; i < 50; i++) { if (!document.getElementById('left').hidden) break; await new Promise(r => setTimeout(r, 50)); } return !document.getElementById('left').hidden`;
  await go(OLD + 'index.html'); await ev(`localStorage.clear(); await new Promise((res, rej) => { const r = indexedDB.open('hw_world', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onerror = rej; r.onsuccess = () => { const db = r.result, t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put({ b: [1, 2] }, 'c:0,0'); t.oncomplete = () => { db.close(); res(); }; }; }); return 1`);
  await go(SH); assert(await ev(LEFT), '殼：IndexedDB hw_world 有世界 → 顯示一鍵搬家');
  await ev(`localStorage.setItem('kids_moved', '1'); return 1`); await go(SH); assert(!(await ev(`await new Promise(r => setTimeout(r, 800)); return !document.getElementById('left').hidden`)), '殼：有世界但按過打包 → 不顯示');
  await ev(`localStorage.clear(); await new Promise(r => { const q = indexedDB.deleteDatabase('hw_world'); q.onsuccess = q.onerror = r; }); return 1`); await go(SH);
  assert(!(await ev(`await new Promise(r => setTimeout(r, 800)); return !document.getElementById('left').hidden`)), '殼：沒有世界 → 不顯示');
  assert(await ev(`return (await indexedDB.databases()).every(d => !['hw_world', 'hw_creative', 'kids_town'].includes(d.name))`), '殼：檢查時沒有建出空的遊戲資料庫');
  // 原檔（ON＝false）
  bannerOn = false; await go(OLD + 'index.html'); assert(!(await ev(PROBE)).has, '原檔 ON＝false：舊網址也不出現');
  const be = errors.filter(e => /banner/.test(e));
  assert(!be.length, 'banner.js 沒有 JS 錯誤 ' + be.join(' | '));
}

(async () => {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cb-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Fetch.requestPaused') serve(d);
      else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 400));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { });
    });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
    console.log(log.join('\n') + '\nPASS cutover-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message);
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
