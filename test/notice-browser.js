// test/notice-browser.js — 📢 首頁公告橫幅（12-07a，migrate/banner.js 的 NOTICE）headless Chrome 實測（CDP）。改自 test/cutover-browser.js。
// 用法：node test/notice-browser.js [網站資料夾，預設＝正本]；環境變數 NT_PD 換 Chrome 除錯 port、NT_SHOTS＝截圖資料夾
// 不用架伺服器：CDP Fetch 攔下 https://kids-station-eight.vercel.app/* 直接回本機檔，其他外連一律擋掉。時間用 Date.now 位移固定在 12-07／12-15。
//   1. 375×812、820×1180：首頁、家長區（index.html#parent）都有公告、在 body 最上面、不是 fixed、✕ ≥44px、沒蓋住頁面其他按鈕、服務條款連 terms.html
//   2. 別的頁（account、terms、english-reading）、iframe 裡不出現　3. ✕ 收起、記在這台、重新整理也不出現　4. 2026-12-15 起不出現　5. 沒有 JS 錯誤
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.env.NT_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.NT_PD || 19900 + Math.floor(Math.random() * 90);
const NEW = 'https://kids-station-eight.vercel.app/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
let ws, seq = 0; const pend = new Map(), log = [], errors = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url }); await sleep(500); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(600); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(SHOTS, name), Buffer.from(r.data, 'base64')); }

function serve(d) {
  const u = new URL(d.params.request.url);
  if (!u.href.startsWith(NEW)) return cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { });
  let rel = decodeURIComponent(u.pathname.slice(1)); if (!rel || rel.endsWith('/')) rel += 'index.html';
  let body; try { body = fs.readFileSync(path.join(SITE, rel)); } catch (e) { return cdp('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: 404, body: '' }).catch(() => { }); }
  cdp('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: TYPES[path.extname(rel)] || 'application/octet-stream' }, { name: 'Cache-Control', value: 'no-store' }], body: body.toString('base64') }).catch(() => { });
}

// 公告檢查：在不在、位置、✕ 大小、有沒有蓋到別的可點元件（每個可見按鈕／連結的中心點 elementFromPoint 不能落在公告裡）
const PROBE = `const b = document.getElementById('kids-notice'); if (!b) return { has: false };
  const r = b.getBoundingClientRect(), cs = getComputedStyle(b), x = b.querySelector('#kno-x').getBoundingClientRect(), a = b.querySelector('a');
  const covered = [...document.querySelectorAll('a,button,input,select,summary,[role=button]')].filter(e => !b.contains(e) && e.offsetParent && e.getClientRects().length).filter(e => {
    const q = e.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2; if (cx < 0 || cy < 0 || cx > innerWidth || cy > innerHeight) return false;
    const t = document.elementFromPoint(cx, cy); return t && b.contains(t); }).map(e => e.outerHTML.slice(0, 80));
  return { has: true, first: document.body.firstElementChild === b, pos: cs.position, top: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width), vw: document.documentElement.clientWidth, noH: document.documentElement.scrollWidth <= innerWidth + 1,
    x: [Math.round(x.width), Math.round(x.height)], href: a && a.href, link: a && a.textContent, txt: b.textContent, covered };`;
const TEXT = '📢 12/14 起條款小幅修改：為了客服與改善內容，管理者可以查看孩子的學習紀錄（每天練習時間、題數、答對數、科目）。沒有多收集任何資料。詳見服務條款';
let clockScript = null;
async function at(iso) { if (clockScript) await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: clockScript }); clockScript = (await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { const d = ${Date.parse(iso)} - Date.now(), n = Date.now.bind(Date); Date.now = () => n() + d; })();` })).identifier; }

async function run() {
  await at('2026-12-07T10:00:00+08:00');
  for (const [w, h, mobile, tag] of [[375, 812, true, '375'], [820, 1180, false, '820']]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    for (const p of ['index.html', 'index.html#home', 'index.html#parent']) {   // #home：子頁「回首頁」連這個，不能跳過公告
      await go(NEW + p); await ev(`localStorage.removeItem('kids_notice_1214'); return 1`); await go(NEW + p.replace('index.html', 'index.html?r=' + (++seq)));   // 換 query＝整頁重新載入（只換 # 不會重載）
      const r = await ev(PROBE);
      assert(r.has && r.first && r.pos !== 'fixed' && r.pos !== 'sticky' && r.top === 0 && r.w === r.vw && r.noH, `${tag} ${p}：有公告、在 body 最上面、跟著捲（${r.pos}）、不出現橫捲軸 ` + JSON.stringify({ first: r.first, top: r.top, w: r.w, vw: r.vw, h: r.h }));
      assert(r.txt === TEXT + '✕', `${tag} ${p}：文字照 Yoda 給的：${r.txt}`);
      assert(r.href === NEW + 'terms.html' && r.link === '服務條款', `${tag} ${p}：服務條款連 terms.html → ${r.href}`);
      assert(r.x[0] >= 44 && r.x[1] >= 44, `${tag} ${p}：✕ ≥44px ${JSON.stringify(r.x)}`);
      assert(!r.covered.length, `${tag} ${p}：沒蓋住頁面按鈕` + (r.covered.length ? ' ' + r.covered.join(' | ') : ''));
      if (tag === '375' && p === 'index.html') await shot('notice-home-375.png');
    }
  }
  await cdp('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
  // #home 那個「拉回頂端」只管瀏覽器跳到 id：#tb/…、#parent 這種路由，頁面自己捲（scrollIntoView）不能被拉回去（12-07a 正式站 N4 抓到）
  for (const p of ['index.html?r=tb#tb/hanlin-5-u1/learn', 'index.html?r=pa#parent']) {
    await go(NEW + p); await ev(`localStorage.removeItem('kids_notice_1214'); return 1`); await go(NEW + p.replace('?r=', '?r=2'));
    const y = await ev(`document.body.style.minHeight = '3000px'; scrollTo(0, 120); await new Promise(r => setTimeout(r, 400)); return scrollY`);
    assert(y === 120, `${p}：頁面自己捲到 120 不會被拉回（${y}）`);
  }
  for (const p of ['account.html', 'terms.html', 'english-reading/index.html']) { await go(NEW + p); assert(!(await ev(PROBE)).has, `別的頁 ${p}：不出現`); }
  await go(NEW + 'index.html'); await ev(`const f = document.createElement('iframe'); f.src = 'index.html'; f.id = 'tf'; document.body.appendChild(f); await new Promise(r => f.onload = r); await new Promise(r => setTimeout(r, 300)); return 1`);
  assert(await ev(`return !document.getElementById('tf').contentDocument.getElementById('kids-notice') && !!document.getElementById('kids-notice')`), 'iframe 裡不出現（外面那層有）');
  // ✕ 關閉：收起、記在這台；重新整理（首頁、家長區）都不出現；同步文件沒這個 key
  await go(NEW + 'index.html'); await ev(`document.getElementById('kno-x').click(); return 1`);
  const c = await ev(`return [!!document.getElementById('kids-notice'), !!localStorage.getItem('kids_notice_1214')]`);
  assert(!c[0] && c[1], '✕：收起、記在這台（kids_notice_1214）');
  await go(NEW + 'index.html'); assert(!(await ev(PROBE)).has, '✕ 之後重新整理：首頁不出現');
  await go(NEW + 'index.html#parent'); assert(!(await ev(PROBE)).has, '✕ 之後：家長區也不出現');
  // 12-15 起不出現（沒按過 ✕ 也一樣）；12-14 23:59 還在
  await ev(`localStorage.removeItem('kids_notice_1214'); return 1`);
  await at('2026-12-14T23:59:00+08:00'); await go(NEW + 'index.html'); assert((await ev(PROBE)).has, '2026-12-14 23:59（台北）：還在');
  await at('2026-12-15T00:00:00+08:00'); await go(NEW + 'index.html'); assert(!(await ev(PROBE)).has, '2026-12-15 00:00（台北）起：不出現');
  await go(NEW + 'index.html#parent'); assert(!(await ev(PROBE)).has, '2026-12-15 起：家長區也不出現');
  const be = errors.filter(e => /banner|notice/.test(e));
  assert(!be.length, 'banner.js 沒有 JS 錯誤 ' + be.join(' | '));
}

(async () => {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'nt-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${PD}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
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
    console.log(log.join('\n') + '\nPASS notice-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message);
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
