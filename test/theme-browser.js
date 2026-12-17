// test/theme-browser.js — 🎨 畫面風格（2026-12-17，nocopy.js KidsTheme＋style.css 檔尾 html[data-kt]）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。改自 test/home-browser.js。
// 用法：node test/theme-browser.js [網站資料夾，預設＝正本]
//   0. 靜態：comic.css 的 :root,html[data-kt] 把主題會改的變數全部蓋回（漏一個＝漫畫會跟著主題變）
//   1. 沒設＝clay、亂寫／還沒開放＝clay
//   2. 首頁角落 🎨 換風格（不用密碼）→ #theme 6 張、沒開放的灰色；點了當場換、存 ke_settings.theme、其他欄位不動、重整還在
//   3. 家長區小設定改口音（app.js saveSettings）不會把 theme 蓋掉；家長區同一張卡也能換
//   4. 漫畫的 --bg 每個主題都一樣；考卷 print.html 不受影響（沒有 style.css、網址列顏色不改）
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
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
async function go(url) { await cdp('Page.navigate', { url: 'about:blank' }); await sleep(100); await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); await ready(); }   // 先 about:blank：只換 #hash 不會重新載入（S.settings、data-kt 會是舊的）
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;
const setLS = v => ev(`localStorage.clear(); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); ${v === undefined ? '' : `localStorage.setItem('ke_settings', ${JSON.stringify(JSON.stringify(v))});`} return 1`);
const KT = `return { kt: document.documentElement.dataset.kt, font: (document.getElementById('kt-font') || {}).href || '', meta: (document.querySelector('meta[name="theme-color"]') || {}).content, bg: getComputedStyle(document.body).backgroundColor, s: (() => { try { return JSON.parse(localStorage.getItem('ke_settings') || 'null'); } catch (e) { return 'bad'; } })() }`;

function staticCheck() {
  const st = fs.readFileSync(path.join(SITE, 'style.css'), 'utf8'), cm = fs.readFileSync(path.join(SITE, 'comics/comic.css'), 'utf8');
  const themed = new Set(); for (const m of st.matchAll(/html\[data-kt=\w+\]\{([\s\S]*?)\n\}/g)) for (const v of m[1].matchAll(/(--[\w-]+):/g)) themed.add(v[1]);
  const blk = /:root,html\[data-kt\]\{([\s\S]*?)\n\}/.exec(cm); assert(blk, 'comic.css 用 :root,html[data-kt]{…}（跟主題同一級、後載 → 漫畫贏）');
  const reset = new Set([...blk[1].matchAll(/(--[\w-]+):/g)].map(m => m[1])), miss = [...themed].filter(v => !reset.has(v));
  assert(themed.size > 40 && !miss.length && /color-scheme:light/.test(blk[1]), `comic.css 蓋回主題會改的 ${themed.size} 個變數 ` + JSON.stringify(miss));
  assert(!/\[data-theme/.test(st) && !/dataset\.theme|Attribute\('data-theme'/.test(fs.readFileSync(path.join(SITE, 'nocopy.js'), 'utf8')),'不用 data-theme（math/balance.html 自己用那個）');
}

async function run() {
  staticCheck();
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1180, height: 820, deviceScaleFactor: 1, mobile: false });
  const IDS = await (async () => { await go('/index.html'); return ev(`return { ids: KidsTheme.ids, ready: KidsTheme.ready }`); })();
  assert(IDS.ids.join() === 'clay,paper,bold,night,clean,pixel' && IDS.ready.includes('clay') && IDS.ready.length >= 4, 'KidsTheme.ids 六個、ready ' + IDS.ready.join());
  const off = IDS.ids.filter(x => !IDS.ready.includes(x)), alt = IDS.ready.find(x => x !== 'clay');

  // ---- 1. 沒設、亂寫、還沒開放 → clay ----
  for (const [v, nm] of [[undefined, '沒有 ke_settings'], [{ rate: 0.8 }, '沒有 theme'], [{ theme: 'zzz' }, '亂寫'], [{ theme: off[0] || 'zzz' }, '還沒開放'], ['oops', '壞掉的 JSON']]) {
    await go('/index.html'); if (v === 'oops') await ev(`localStorage.clear(); localStorage.setItem('ke_settings', '{oops'); return 1`); else await setLS(v);
    await go('/index.html#home'); const k = await ev(KT);
    assert(k.kt === 'clay' && /family=Huninn/.test(k.font) && /^#f3eeff$/i.test(k.meta), `${nm} → clay（字型只載 clay 那套、網址列顏色跟著換） ` + JSON.stringify([k.kt, k.meta]));
  }

  // ---- 2. 首頁角落 🎨 換風格 → #theme（不用密碼） ----
  await setLS({ rate: 0.8, accent: 'en-GB', subject: 'math', wordScope: 'lv:3' }); await go('/index.html#home'); await ev(HOOK); await sleep(600);
  await ev(`document.getElementById('hs-theme').click(); return 1`); await sleep(400);
  const pg = await ev(`const t = [...document.querySelectorAll('#app [data-kt-pick]')]; return { h: location.hash, gate: !!document.getElementById('pgGate'), n: t.length, off: t.filter(b => b.disabled).map(b => b.dataset.ktPick), soon: t.filter(b => b.disabled).every(b => /即將推出/.test(b.textContent)), on: t.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.ktPick), small: t.filter(b => b.getBoundingClientRect().height < 48).length }`);
  assert(pg.h === '#theme' && !pg.gate && pg.n === 6 && pg.off.join() === off.join() && pg.soon && pg.on.join() === 'clay' && !pg.small, '首頁 🎨 換風格 → #theme：不用密碼、6 張、沒開放的灰色「即將推出」、目前＝clay ' + JSON.stringify(pg));
  if (off[0]) { const o = await ev(`document.querySelector('[data-kt-pick="${off[0]}"]').click(); await new Promise(r => setTimeout(r, 200)); ${KT}`); assert(o.kt === 'clay' && !o.s.theme, '點還沒開放的不會換、不存'); }
  const p = await ev(`document.querySelector('[data-kt-pick="${alt}"]').click(); await new Promise(r => setTimeout(r, 300)); const r = (() => { ${KT} })(); r.on = [...document.querySelectorAll('[data-kt-pick][aria-pressed="true"]')].map(b => b.dataset.ktPick).join(); return r`);
  assert(p.kt === alt && p.on === alt && p.s.theme === alt && p.s.rate === 0.8 && p.s.accent === 'en-GB' && p.s.subject === 'math' && p.s.wordScope === 'lv:3' && new RegExp('family=' + { paper: 'LXGW', bold: 'Bricolage', clean: 'Inter', night: 'LXGW', pixel: 'Noto' }[alt]).test(p.font),
    `點 ${alt} → 當場換（字型換那套、卡片標使用中）、存 ke_settings.theme、其他欄位原樣 ` + JSON.stringify(p));
  // 同一頁沒重整、app.js 記憶體裡的 S.settings 沒有 theme → 調語速（saveSettings）也不能把 theme 蓋掉
  const sp = await ev(`location.hash = '#mistakes'; await new Promise(r => setTimeout(r, 300)); document.querySelector('[data-speed-toggle]').click(); document.querySelector('[data-rate="0.6"]').click(); return JSON.parse(localStorage.getItem('ke_settings'))`);
  assert(sp.rate === 0.6 && sp.theme === alt, '同一頁接著調語速（saveSettings）theme 還在 ' + JSON.stringify(sp));
  await go('/index.html#home'); const rl = await ev(KT);
  assert(rl.kt === alt && rl.s.theme === alt, '重整後還是 ' + alt);

  // ---- 3. 家長區：改口音（saveSettings）不會蓋掉 theme；同一張卡換回 clay ----
  await ev(HOOK); await ev(`location.hash = '#parent'; return 1`); await sleep(400);
  await ev(`pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); return 1`); await sleep(300);
  await ev(`location.hash = '#parent/settings'; return 1`); await sleep(500);
  const ac = await ev(`const b = document.querySelector('input[name="accent"][value="en-US"]'); b.checked = true; b.dispatchEvent(new Event('change')); return JSON.parse(localStorage.getItem('ke_settings'))`);
  assert(ac.accent === 'en-US' && ac.theme === alt, '家長區改口音（app.js saveSettings）theme 還在 ' + JSON.stringify(ac));
  const pc = await ev(`const c = document.getElementById('ktCard'); document.querySelector('#ktCard [data-kt-pick="clay"]').click(); await new Promise(r => setTimeout(r, 300)); return { card: !!c, kt: document.documentElement.dataset.kt, s: JSON.parse(localStorage.getItem('ke_settings')), still: location.hash }`);
  assert(pc.card && pc.kt === 'clay' && pc.s.theme === 'clay' && pc.s.accent === 'en-US' && pc.still === '#parent/settings', '家長區 🎨 畫面風格（同一張卡）換回 clay、留在小設定 ' + JSON.stringify(pc));

  // ---- 4. 漫畫、考卷不跟主題 ----
  const cm = [], pr = [];
  for (const t of IDS.ready) {
    await setLS({ theme: t });
    await go('/comics/v1e1.html'); cm.push(await ev(`const s = getComputedStyle(document.documentElement); return [document.documentElement.dataset.kt, s.getPropertyValue('--bg').trim(), s.getPropertyValue('--card').trim(), s.getPropertyValue('--font').trim().slice(0, 14), getComputedStyle(document.body).backgroundColor, document.querySelector('meta[name="theme-color"]').content].join('|')`));
    await go('/paper/print.html'); pr.push(await ev(`return [getComputedStyle(document.body).backgroundColor, getComputedStyle(document.body).fontFamily.slice(0, 20), document.querySelector('meta[name="theme-color"]').content, !document.querySelector('link[href*="style.css"]')].join('|')`));
  }
  const strip = a => a.map(x => x.split('|').slice(1).join('|'));
  assert(cm.every((x, i) => x.startsWith(IDS.ready[i] + '|')) && new Set(strip(cm)).size === 1 && /#EFEBDD/i.test(cm[0]), '漫畫：每個主題 --bg／--card／字型／底色／網址列都一樣（#EFEBDD） ' + cm[0]);
  assert(new Set(pr).size === 1 && /\|true$/.test(pr[0]), '考卷 print.html：每個主題都一樣（沒有 style.css、網址列不改） ' + pr[0]);

  // ---- 5. 🖼️ 介面小圖示（12-17 第 2 期）：離線＝照舊 emoji；換圖 CSS 只有目前主題那套；#theme 頁不再重複小標 ----
  const KIQ = `const ki = [...document.querySelectorAll('.ki')]; const css = (document.getElementById('kt-icons') || {}).textContent || ''; return { n: ki.length, txt: ki.every(s => s.textContent.trim() && s.getAttribute('aria-hidden') === 'true'), on: document.documentElement.hasAttribute('data-ki'), w: ki[0] && ki[0].getBoundingClientRect().width, fl: /fluentui-emoji/.test(css), ph: /phosphor-icons/.test(css), px: /pixelarticons/.test(css), theme: (document.getElementById('hs-theme') || {}).textContent, mk: (document.getElementById('ht-mistakes') || {}).textContent }`;
  await setLS({ theme: 'clay' }); await go('/index.html#home'); await sleep(300);
  const k1 = await ev(KIQ);
  assert(k1.n >= 5 && k1.txt && !k1.on && /🎨/.test(k1.theme) && /📕/.test(k1.mk) && k1.fl && !k1.ph && !k1.px, '首頁小圖示：離線＝emoji 照樣在（<span class="ki" aria-hidden>）、不切換成圖；CSS 只有 clay 那套（Fluent） ' + JSON.stringify(k1));
  const k2 = await ev(`document.documentElement.setAttribute('data-ki', 'clay'); const s = document.querySelector('#hs-theme .ki'); const r = { w: Math.round(s.getBoundingClientRect().width), bg: getComputedStyle(s, '::before').backgroundImage }; document.documentElement.removeAttribute('data-ki'); return r`);
  assert(k2.w >= 14 && k2.w <= 30 && /fluentui-emoji.*artist_palette_3d\.png/.test(k2.bg), '載得到圖（data-ki）→ 🎨 換成 Fluent 3D 圖、大小約一個字 ' + JSON.stringify(k2));
  const pick = IDS.ready.find(x => x !== 'clay');
  await setLS({ theme: pick }); await go('/index.html#home'); await sleep(300);
  const k3 = await ev(KIQ);
  assert(!k3.fl && (pick === 'pixel' ? k3.px && !k3.ph : k3.ph && !k3.px), `換 ${pick} → 圖示 CSS 換那套（只一套） ` + JSON.stringify(k3));
  await ev(`location.hash = '#theme'; return 1`); await sleep(400);
  const th = await ev(`return { h2: [...document.querySelectorAll('#ktCard h2')].length, h1: (document.querySelector('#app h1') || {}).textContent }`);
  assert(th.h2 === 0 && /換風格/.test(th.h1 || ''), '#theme：標題寫換風格，卡片裡不再重複「🎨 畫面風格」 ' + JSON.stringify(th));
}

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { const port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; tgt = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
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
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });   // 字型（fonts.googleapis.com）也擋掉＝離線，照樣要能用
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS theme-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();
    srv.close(); await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
