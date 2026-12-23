// test/parent-jh-browser.js — 主年級國二帳號的家長頁（12-04e FIXP 七項）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰會員後端）。
// 用法：node test/parent-jh-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
//   1 本週學習摘要只列國文、英文；建議沒有天平、臺灣的位置　2 每日目標沒有歷史漫畫、地理、財商（隱藏值不動）　3 國語→國文
//   4 國二數學練習（12-23 起有題庫；國一、五六年級的數學頁不變）　5 單字範圍：同一組字只留第一個；存的值被藏 → 設定不改
//   6 最需要加強：括號填「課本」、正確率表單元欄不空　7 家長解鎖後才有「錯題本（三座島全部）」入口；孩子的錯題本照舊只有目前的島
//   另：五六年級主年級的摘要不變；整趟 JS 錯誤 0
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.PJ_PS || 0, PD = +process.env.PJ_PD || 0;
let ORIGIN = 'http://127.0.0.1'; const W = 820, H = 1180;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
const save = (name, r) => { fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); };
async function shotEl(name, sel) {
  if (!SHOTS) return; await sleep(250);
  const r = await ev(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }`);
  if (!r || !r.h) throw new Error('截圖找不到 ' + sel);
  save(name, await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, r.y - 8), width: W, height: Math.min(r.h + 16, 16000), scale: 1 } }));
}
async function shotFull(name) { if (!SHOTS) return; await sleep(250); const h = await ev(`return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)`); save(name, await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: Math.min(h, 16000), scale: 1 } })); }
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const EXP = Math.floor(Date.now() / 1000) + 90 * 864e2;
// 帳號：主年級 t（J2＝國二島 g8；gview 存 track 碼）。錯題：國文國二 2 題、國一 1 題；英文國二課本 2、國一課本 1、單字 1。英文作答紀錄全在八上 U1、U2（各主題正確率、最需要加強）
const SEED = t => `localStorage.clear(); const now = Date.now(), T = now;
  localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))});
  localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', child_nickname: '小禾', grade: '${t}', tracks: ['${t}'], grades_ok: ['G5', 'J1', 'J2'], exp: ${EXP} }));
  localStorage.setItem('ke_settings', JSON.stringify({ gtrack: '${t}', gview: '${t}' }));
  localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));
  localStorage.setItem('kids_mistakes', JSON.stringify({ chinese: { 'jc:kh-g8a-u1:p01': { c: 0, w: 1, t: T, u: T, p: { s: '小詩選題' } }, 'jc:kh-g8a-u3:p02': { c: 0, w: 2, t: T - 1, u: T - 1, p: { s: '土芭樂題' } }, 'jc:hl-g7a-u1:p01': { c: 0, w: 1, t: T - 2, u: T - 2, p: { s: '夏夜題（國一）' } } } }));
  const E = new KE.Engine({ words: DATA_WORDS, phrases: DATA_PHRASES, roots: DATA_ROOTS, grammar: DATA_GRAMMAR, patterns: DATA_PATTERNS, textbook: DATA_TEXTBOOK });
  const g8 = E.meta.filter(m => m.type !== 'speak' && /en-g8a-u1/.test(m.id)).slice(0, 2), g7 = E.meta.filter(m => m.type !== 'speak' && /en-g7a-u2/.test(m.id)).slice(0, 1), w = E.meta.filter(m => m.type !== 'speak' && m.module === 'words').slice(0, 1);
  const mk = {}; g8.concat(g7, w).forEach((m, i) => { mk[m.id] = { c: 0, w: 1, t: T - i, u: T - i }; }); localStorage.setItem('ke_mistakes', JSON.stringify(mk));
  const pool = E.meta.filter(m => m.type !== 'speak' && /en-g8a-u[12]/.test(m.id)).slice(0, 12), lg = [], DD = 864e5;
  [[0, 6], [1, 6], [2, 6], [4, 6]].forEach(([k, n]) => { for (let i = 0; i < n; i++) { const m = pool[(k * 7 + i) % pool.length]; const e = { t: now - k * DD - (n - i) * 60000, id: m.id, m: m.module, k: m.tkey, y: m.type, ok: i % 4 !== 3 ? 1 : 0, a: '' }; e.r = KESyncMerge.rid(e); lg.push(e); } });
  lg.sort((a, b) => a.t - b.t); localStorage.setItem('ke_log', JSON.stringify(lg));
  return 1`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; KidsAuth.api = () => Promise.reject(Object.assign(new Error('network'), { code: 'network' })); } return 1`;
// 每日題數：KidsDaily.rec 原樣呼叫（Date.now 往回撥）：國二英文、國二國文（jc，記在國語）、9 天前五年級數學
const RECS = `const RN = Date.now, now = RN(), D = 864e5;
  const R = (k, subj, track, id, n) => { for (let i = 0; i < n; i++) { const t = now - k * D - (n - i) * 60000; Date.now = () => t; try { KidsDaily.rec(subj, i % 4 !== 3, undefined, 0, track, { id, name: id }); if (/^jc:/.test(id)) KidsDaily.rec('chinese', true, 'jc', 0, track); } finally { Date.now = RN; } } };
  [0, 1].forEach(k => R(k, 'english', 'J2', 'tb:en-g8a-u1', 5)); R(1, 'chinese', 'J2', 'jc:kh-g8a-u1', 3); R(9, 'math', undefined, 'mg:g5b3', 4); return 1`;
const UNLOCK = async () => { await ev(HOOK); await ev(`KEApp.render(); return 1`); await sleep(300); await ev(`if (document.getElementById('pgPin1')) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(700); };
// 12-16 家長區 8 類：點進 #parent/<id>（pg-report → report），只畫那一類
const ONLY = async id => { await ev(`location.hash = '#parent/' + ${JSON.stringify(id)}.slice(3); return 1`); await sleep(400); await ev(`const m = document.getElementById('pgMore'); if (m) m.open = true; return !!document.getElementById(${JSON.stringify(id)})`) || (() => { throw new Error('沒有 ' + id); })(); };

async function run() {
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await go('/index.html'); await ev(SEED('J2')); await ev(HOOK); await ev(RECS);
  await go('/index.html?s=1#parent'); await ev(HOOK); await ev(`KEApp.render(); return 1`); await sleep(300);
  assert(await ev(`return !!document.getElementById('pgGate') && !document.querySelector('a[href*="mistakes.html?all"]')`), '7 家長密碼還沒解開：看不到錯題本全部的入口');
  await UNLOCK();
  await ONLY('pg-report');
  // 1＋3 這週報告各科表、本週學習摘要
  const rp = await ev(`const T = s => (document.querySelector(s) || {}).innerText || ''; return { wk: T('#wkSubj'), kas: [...document.querySelectorAll('#kas-parent tr[data-k]')].map(r => r.dataset.k).join(), kasT: T('#kas-parent'), rep: T('#pg-report') }`);
  assert(/國文/.test(rp.wk) && /數學/.test(rp.wk) && !/國語|社會/.test(rp.wk), '1 這週報告各科表：國二有國文、數學（12-23 起）、英文（國語改國文） ' + rp.wk.replace(/\s+/g, ' '));
  assert(rp.kas === 'chinese,math,english' && /國文/.test(rp.kasT) && !/國語|社會|自然|AI/.test(rp.kasT), '1 本週學習摘要科目表：國文、數學、英文 ' + rp.kas);
  assert(!/天平|臺灣的位置|閱讀素養/.test(rp.kasT), '1 建議今天做：沒有天平、社會臺灣的位置、國語閱讀 ' + (rp.kasT.split('建議今天做')[1] || '').replace(/\s+/g, ' ').slice(0, 200));
  assert(!/國語/.test(rp.rep), '3 這週報告整組沒有「國語」 ' + (rp.rep.match(/.{0,20}國語.{0,20}/g) || []).join(' | '));
  // 6 最需要加強、各主題正確率
  const wk6 = await ev(`const h = [...document.querySelectorAll('#pg-report h2')].find(x => /最需要加強/.test(x.textContent)); return { li: [...h.parentNode.querySelectorAll('li')].map(x => x.textContent), mod: [...document.querySelectorAll('#tt tbody tr')].map(r => r.cells[1].textContent) }`);
  assert(wk6.li.length && wk6.li.every(x => !/（）/.test(x)) && wk6.li.some(x => /八上 Unit 1[^（]*（課本）/.test(x)), '6 最需要加強：括號填「課本」、沒有空括號 ' + wk6.li.join(' / '));
  assert(wk6.mod.length && wk6.mod.every(x => x.trim()), '6 各主題正確率：單元欄不空 ' + wk6.mod.join(','));
  const lk = await ev(`const a = document.querySelector('a[href="mistakes.html?all=1"]'); return a ? a.closest('.pg-cat').id + '｜' + a.textContent : ''`);
  assert(/^pg-report｜/.test(lk), '7 家長解鎖後：這週報告有錯題本全部的入口 ' + lk);
  await shotEl('01-國二-這週報告與學習摘要', '#pg-report');
  // 2 每日目標
  await ONLY('pg-goals');
  const g2 = await ev(`return { t: document.getElementById('pg-goals').innerText, h: ['dgH', 'dgG', 'dgK'].map(id => document.getElementById(id).type).join() }`);
  assert(g2.h === 'hidden,hidden,hidden' && !/歷史|地理|財商|漫畫/.test(g2.t), '2 每日目標：沒有歷史漫畫、地理、財商三格，說明也不提 ' + (g2.t.match(/.{0,15}(歷史|地理|財商).{0,15}/g) || []).join(' | '));
  await shotEl('02-國二-每日目標', '#pg-goals');
  // 5 單字範圍：選項的實際字集合兩兩不同
  await ONLY('pg-scope');
  const sc = await ev(`const vs = [...document.querySelectorAll('#wsc option')].map(o => o.value), isl = KidsGrades.island(), key = v => DATA_WORDS.map((w, i) => KE.wordScopeOk(v, w, v === '*' ? '' : isl) ? i : -1).filter(i => i >= 0).join(',');
    const ks = vs.map(key); return { vs, n: [...document.querySelectorAll('#wsc option')].map(o => o.textContent), uniq: new Set(ks).size === ks.length, empty: ks.some(k => !k) }`);
  assert(sc.vs[0] === '' && sc.vs.includes('*') && sc.uniq && !sc.empty, '5 單字範圍：每個選項的字都不一樣、沒有 0 字的 ' + sc.n.join(' / '));
  await ev(`const s = document.getElementById('wsc'); s.size = s.options.length; return 1`);
  await shotEl('03-國二-單字範圍', '#wscope');
  // 存的值（lv:4）跟「自動」同一組字 → 選單顯示自動，設定不改
  await ev(`const s = JSON.parse(localStorage.getItem('ke_settings')); s.wordScope = 'lv:4'; localStorage.setItem('ke_settings', JSON.stringify(s)); return 1`);
  await go('/index.html?s=2#parent'); await UNLOCK(); await ONLY('pg-scope');
  const s5 = await ev(`return { sel: document.getElementById('wsc').value, has: [...document.querySelectorAll('#wsc option')].some(o => o.value === 'lv:4'), saved: JSON.parse(localStorage.getItem('ke_settings')).wordScope }`);
  assert(!s5.has && s5.sel === '' && s5.saved === 'lv:4', '5 存的 lv:4 被藏：選單顯示同一組字的「自動」，設定照舊 lv:4 ' + JSON.stringify(s5));
  await ev(`const s = JSON.parse(localStorage.getItem('ke_settings')); delete s.wordScope; localStorage.setItem('ke_settings', JSON.stringify(s)); return 1`);
  // 7 錯題本：家長全部 vs 孩子
  const MV = `return { tabs: [...document.querySelectorAll('.mh-tab')].map(t => t.dataset.tab + ':' + t.querySelector('.c').textContent), bar: !!document.querySelector('#mh-grade:not([hidden])'), h1: document.querySelector('.mh-h1').textContent, back: document.getElementById('back').getAttribute('href'), island: KidsGrades.island(), lock: !!document.getElementById('mh-lock') }`;
  // 12-04 todo7：沒經過解鎖的家長區、直接打網址 ?all=1 → 退回孩子的錯題本（目前的島）＋提示到家長區
  await go('/mistakes.html?all=1'); await ev(HOOK); await sleep(400);
  const m0 = await ev(MV);
  assert(m0.lock && m0.tabs.join() === 'chinese:2,math:0,english:3' && m0.h1 === '📕 我的錯題本' && !/^index\.html#parent/.test(m0.back), '7 直接打 mistakes.html?all=1（沒解鎖）：退回目前的島（國文 2、英文 3）＋🔒 提示 ' + JSON.stringify(m0));
  await shotFull('04a-國二-錯題本全部-沒解鎖');
  // 解鎖的家長區按入口 → 三座島全部；同一頁重新整理 → 票用掉了，退回
  await go('/index.html?s=4#parent'); await UNLOCK(); await ONLY('pg-report');
  await ev(`document.querySelector('#pgMk a').click(); return 1`); await sleep(600); for (let i = 0; i < 80 && (await ev('return location.pathname + document.readyState')) !== '/mistakes.htmlcomplete'; i++) await sleep(100); await sleep(500); await ev(HOOK); await sleep(400);
  const ma = await ev(MV);
  assert(ma.tabs.join() === 'chinese:3,math:0,english:4,social:0,science:0,explore:0' && !ma.bar && !ma.lock && /家長/.test(ma.h1) && ma.back === 'index.html#parent/report' && ma.island === 'g8', '7 家長全部（從解鎖的家長區按入口）：三座島的錯題都在（國文 3、英文 4）、沒有換島列、← 回家長區（#parent/report）、孩子的島不變 ' + JSON.stringify(ma));
  await shotFull('04-國二-錯題本家長全部');
  await cdp('Page.reload'); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500);
  const mr = await ev(MV);
  assert(mr.lock && mr.tabs.join() === 'chinese:2,math:0,english:3', '7 家長全部那頁重新整理：鎖回去（同家長區） ' + JSON.stringify(mr));
  await go('/mistakes.html'); await ev(HOOK); await sleep(400);
  const mc = await ev(`return { tabs: [...document.querySelectorAll('.mh-tab')].map(t => t.dataset.tab + ':' + t.querySelector('.c').textContent), bar: !!document.querySelector('#mh-grade:not([hidden])'), h1: document.querySelector('.mh-h1').textContent }`);
  assert(mc.tabs.join() === 'chinese:2,math:0,english:3' && mc.bar && mc.h1 === '📕 我的錯題本', '7 孩子的錯題本照舊：只有國二島（國文 2、英文 3）、有換島列 ' + JSON.stringify(mc));
  // 4 國二數學有題庫（12-23）→ 練、錯題照常；國一、五六年級的數學頁不變
  await go('/index.html#s/math/practice'); await ev(HOOK); await sleep(500);
  const m4 = await ev(`return { h: location.hash, wip: /製作中/.test(document.body.innerText) }`);
  assert(m4.h === '#s/math/practice' && !m4.wip, '4 國二直接打數學練習網址 → 就是練習（12-23 起有題庫）、沒有「製作中」 ' + JSON.stringify(m4));
  await shotFull('05-國二-數學');
  for (const h of ['#s/math', '#s/math/mistakes']) { await ev(`location.hash = '#home'; return 1`); await sleep(300); await ev(`location.hash = ${JSON.stringify(h)}; return 1`); await sleep(500); const u = await ev('return location.hash'); assert(h === '#s/math/mistakes' ? u === h : /^#s\/math/.test(u), '4 國二 ' + h + ' 留在數學、不轉走 ' + u); }
  for (const g of ['g7', 'g5']) {
    await ev(`KidsGrades.setIsland('${g}'); location.hash = '#s/math/practice'; return 1`); await sleep(600);
    const r = await ev(`return { h: location.hash, tabs: !!document.querySelector('.tabs4') }`);
    assert(r.h === '#s/math/practice' && r.tabs, '4 ' + g + ' 島的數學頁不變 ' + JSON.stringify(r));
  }
  // 五六年級主年級：摘要不變（6 科、國語、數學）
  await go('/index.html'); await ev(SEED('G5')); await ev(HOOK); await ev(RECS);
  await go('/index.html?s=3#parent'); await UNLOCK(); await ONLY('pg-report');
  const g5 = await ev(`return { kas: [...document.querySelectorAll('#kas-parent tr[data-k]')].map(r => r.dataset.k).join(), kasT: document.getElementById('kas-parent').innerText, wk: document.getElementById('wkSubj').innerText }`);
  assert(g5.kas === 'chinese,math,social,science,english,ai' && /國語/.test(g5.kasT) && /數學/.test(g5.wk) && /國語/.test(g5.wk), '五六年級主年級：摘要 6 科、國語，這週報告照列數學 ' + g5.kas);
  await shotEl('06-五六年級-這週報告與學習摘要', '#pg-report');
  assert(!errors.length, 'JS 錯誤 0 ' + errors.join(' | '));
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pjh-chrome-'));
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
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: false }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await run();
  } catch (e) { code = 1; console.error('FAIL', e.message); }
  finally {
    console.log(log.join('\n'));
    try { ws && ws.close(); } catch (e) { } require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    if (!code) console.log('PASS parent-jh-browser'); process.exit(code);
  }
})();
