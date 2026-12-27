// test/kids-lock-browser.js — 單元做過幾次＋做滿 2 次上鎖（kids-lock.js，2026-11-16）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰線上同步）。
// 用法：node test/kids-lock-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
// 2026-12-03 新規則（做完一輪練習就算 1 次、不看分數；同一冊每一章都練滿 2 次才整冊一起解鎖；單元測驗、錯題、段考模擬、🔁 今天要複習不算不鎖）：
//   1. 數學單元頁真的記：練習 2 輪 → 鎖；科目卡片、課程地圖、學習島 ✓2 🔒（灰）
//   2. 第 3 輪按開始 → 整頁鎖卡（這冊解鎖進度、先去練的章 ✓·、請家長解鎖、去做單元測驗；820／375）；錯題不擋；密碼錯不解、對了再 2 次
//   3. 家長頁：已上鎖清單解鎖、這冊重來（都要密碼）；小助理不指到鎖住的單元
//   4. 英文課本、5. 國文（國一）：2 輪 → 第 3 輪擋 → 考試／錯題照樣 → 家長密碼解鎖
//   6. 國語、漫畫、英檢、社會進頁檢查；7. 整冊練滿一起解鎖、舊紀錄第一天不鎖；8. 家長頁練習範圍熱度圖＋這冊解鎖進度（820／375）
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.KL_PS || 0, PD = +process.env.KL_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
// 家長區要先輸入家長密碼（2026-12-02）：沒設過就設 1234，輸入後打開，5 組全部展開
const PIN_OK = `if (!KSParentPin.isSet()) { KSParentPin.set('1234', '1234'); KEApp.render(); } const pi = document.getElementById('pgPin'); if (pi) { pi.value = '1234'; document.getElementById('pgGo').click(); } document.querySelectorAll('details.pg, #pgMore').forEach(x => { x.open = true; }); return 1`;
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
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
// 登入、練習額度用假的（只測上鎖）；不同步：沒有同步碼（ke_sync），sync.js 不會連線
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
const RESET = `localStorage.clear(); return 1`;
// 輸入家長密碼（askPin 的框）：root＝裝密碼框的元素（JS 式子）
const PIN_IN = root => `const h = ${root}; const i = h && h.querySelector('.kl-pw'); if (!i) return false; i.value = '1234'; h.querySelector('.kl-pok').click(); return true`;
const SETPIN = `localStorage.clear(); KSParentPin.set('1234', '1234'); return KSParentPin.isSet()`;
const size = (w, h) => cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 });
const noX = `return document.documentElement.scrollWidth <= innerWidth + 1`;
const lockAll = k => `const KL = KidsLock, keys = ${JSON.stringify(k)}; let d = JSON.parse(localStorage.getItem('kids_done') || '{}'); keys.forEach(k => { d = KL.setV(d, k, 2); }); localStorage.setItem('kids_done', JSON.stringify(d)); return keys.length`;
const L = lockAll;
const GATE = `const k = document.getElementById('kl-gate') || document.querySelector('#app .kl-card'); if (!k) return null; const a = k.querySelector('.kl-go'), bl = k.querySelector('.kl-bl');
  return { h: (k.querySelector('h2') || {}).textContent, go: a ? a.textContent : '', href: a ? a.getAttribute('href') : '', tgt: a ? a.getAttribute('target') : '', bar: bl ? bl.textContent : '', n: k.querySelectorAll('.kl-todo li').length, ask: !!k.querySelector('[data-kl-ask]'), alt: [...k.querySelectorAll('[data-kl-alt]')].map(b => b.textContent), txt: k.textContent }`;

async function run() {
  await size(820, 1180);
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

  // ---- 1. 數學（單元頁真的記）：做完一輪練習就算 1 次、不看分數；單元測驗不算 ----
  await go('/index.html'); await ev(SETPIN);
  await go('/math/grade.html?u=g5b1'); await ev(HOOK);
  assert(await ev(`return !document.getElementById('kl-gate')`), '數學單元頁進頁不擋（開始練習才問）');
  const c1 = await ev(`KidsDone.record('mg', 'g5b1q', 40); const a = KidsLock.state('mg:g5b1').n; KidsDone.record('mg', 'g5b1t', 85); return [a, KidsLock.state('mg:g5b1')]`);
  assert(c1[0] === 1 && c1[1].n === 1 && !c1[1].locked, '練習一輪 40 分（不看分數）→ 1 次；單元測驗不算 → 還是 1 次 ' + JSON.stringify([c1[0], c1[1].n]));
  const c2 = await ev(`KidsDone.record('mg', 'g5b1q', 95); return KidsLock.state('mg:g5b1')`);
  assert(c2.n === 2 && c2.locked && c2.todo[0].key === 'mg:g5b2' && c2.todo.length <= 5 && c2.book.done === 1 && c2.book.total >= 6, '第 2 輪 → 鎖住；先去練＝五下單元二起（≤5 個）；這冊 1/' + c2.book.total + ' 章練滿 ' + JSON.stringify(c2.book));
  await ev(`KidsDone.record('mg', 'g5b2q', 90); return 1`);   // 單元二 1 次（不鎖）

  // ---- 1b. 數學科卡片、課程地圖、學習島：✓2 🔒（灰）、✓1 ----
  await go('/index.html#s/math'); await ev(HOOK); await sleep(300);
  const t = await ev(`const q = h => { const x = document.querySelector('#subject a.act[href="' + h + '/practice"]'); return x && x.closest('.unit'); }; const a = q('#s/math/g5b1'), b = q('#s/math/g5b2'), c = q('#s/math/g5b3');
    a.closest('details').open = true; a.scrollIntoView({ block: 'center' }); return { a: a.textContent, aOff: a.classList.contains('kl-off'), b: b.textContent, bOff: b.classList.contains('kl-off'), c: c.textContent, f: getComputedStyle(a).filter }`);
  assert(/✓2 🔒/.test(t.a) && t.aOff && /grayscale/.test(t.f) && /✓1/.test(t.b) && !/🔒/.test(t.b) && !t.bOff && !/✓/.test(t.c), '數學科卡片：單元一 ✓2 🔒（灰）、單元二 ✓1、單元三沒標 ' + JSON.stringify(t));
  await shot('1-math-tiles-locked');
  await go('/map.html'); await sleep(300);
  const m = await ev(`const a = document.querySelector('[data-key="mg:g5b1"]'), b = document.querySelector('[data-key="mg:g5b2"]'); return { a: a.textContent, off: a.classList.contains('kl-off'), b: b.textContent }`);
  assert(/✓2 🔒/.test(m.a) && m.off && /✓1/.test(m.b), '課程地圖：五下單元一 ✓2 🔒（灰）、單元二 ✓1');
  await go('/index.html#island/g5'); await ev(HOOK); await sleep(300);
  const isl = await ev(`const lb = document.querySelector('.isl-lb[data-k="math"]'); lb.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 700));
    const c = document.getElementById('isl-card'), li = [...c.querySelectorAll('.isl-acts a')].find(a => /#s\\/math\\/g5b1$/.test(a.getAttribute('href'))); return c.hidden ? 'hidden' : li ? { t: li.textContent, off: li.classList.contains('kl-off') } : 'no-li'`);
  assert(isl && /✓2 🔒/.test(isl.t) && isl.off, '學習島說明卡：五下單元一 ✓2 🔒（灰） ' + JSON.stringify(isl));

  // ---- 2. 第 3 輪：在單元頁按開始練習 → 全畫面鎖卡（這冊解鎖進度＋還沒滿的章＋請家長解鎖＋去做單元測驗）----
  await go('/math/grade.html?u=g5b1'); await ev(HOOK);
  await ev(`document.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); document.getElementById('p-go').click(); return 1`); await sleep(300);
  const g = await ev(GATE);
  const gc = await ev(`const k = document.getElementById('kl-gate'); if (!k) return false; const r = k.getBoundingClientRect(); return r.width >= innerWidth && r.height >= innerHeight`);
  assert(g && g.h === '這章這一輪已經練 2 次了' && /五下 單元二/.test(g.go) && /✓·/.test(g.go) && /index\.html#s\/math\/g5b2$/.test(g.href) && g.tgt === '_top' && /1\/\d+ 章練滿/.test(g.bar) && g.n >= 1 && g.n <= 5
    && g.ask && /先去練這幾章/.test(g.txt) && /再練 \d+ 章，這冊就全部解鎖/.test(g.txt) && g.alt.some(x => /單元測驗/.test(x)) && gc, '第 3 輪按開始 → 整頁鎖卡：「這章這一輪已經練 2 次了」、這冊 1/N 章練滿、先去練單元二 ✓·、請家長解鎖、去做單元測驗 ' + JSON.stringify(g));
  await shot('2-child-lock-820');
  await size(375, 812); await sleep(250);
  assert(await ev(noX) && await ev(`const k = document.querySelector('#kl-gate .kl-card'); return k.getBoundingClientRect().right <= innerWidth + 1`), '鎖卡 375 寬：沒有左右捲動');
  await shot('2-child-lock-375'); await size(820, 1180); await sleep(150);
  // 單元測驗照樣能做
  await ev(`[...document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(300);
  assert(await ev(`return !document.getElementById('kl-gate') && document.getElementById('tab-exam').getAttribute('aria-selected') === 'true'`), '鎖卡按「📝 去做單元測驗」→ 卡拿掉、換到測驗分頁');
  await go('/math/grade.html?mistakes=1'); await ev(HOOK); assert(await ev(`return !document.getElementById('kl-gate')`), '數學錯題重練不擋');
  // 請家長解鎖：密碼錯 → 還鎖；對 → 再 2 次、接著開始
  await go('/math/grade.html?u=g5b1'); await ev(HOOK); await ev(`document.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); document.getElementById('p-go').click(); return 1`); await sleep(300);
  await ev(`document.querySelector('#kl-gate [data-kl-ask]').click(); return 1`); await sleep(400);
  await ev(`const h = document.querySelector('#kl-gate .kl-pinbox'); h.querySelector('.kl-pw').value = '0000'; h.querySelector('.kl-pok').click(); return 1`); await sleep(100);
  const wrong = await ev(`return { gate: !!document.getElementById('kl-gate'), msg: document.querySelector('#kl-gate .kl-pmsg').textContent, n: KidsLock.state('mg:g5b1').n }`);
  assert(wrong.gate && /不對/.test(wrong.msg) && wrong.n === 2, '家長密碼打錯 → 還是鎖、提示「家長密碼不對」 ' + JSON.stringify(wrong));
  assert(await ev(PIN_IN(`document.querySelector('#kl-gate .kl-pinbox')`)), '輸入家長密碼'); await sleep(400);
  const un = await ev(`return { gate: !!document.getElementById('kl-gate'), st: KidsLock.state('mg:g5b1') }`);
  assert(!un.gate && un.st.n === 0 && !un.st.locked, '家長密碼對 → 解鎖（這一輪從 0 算、可以再練 2 次）、卡拿掉 ' + JSON.stringify([un.st.n, un.st.locked]));
  const re = await ev(`KidsDone.record('mg', 'g5b1q', 70); const a = KidsLock.state('mg:g5b1').locked; KidsDone.record('mg', 'g5b1q', 70); return [a, KidsLock.state('mg:g5b1')]`);
  assert(!re[0] && re[1].n === 2 && re[1].locked, '解鎖後再練 2 次 → 又鎖住');

  // ---- 3. 家長頁：已上鎖清單解鎖（要密碼）、這冊重來；熱度圖、這冊解鎖進度 ----
  await go('/index.html#parent/scope'); await ev(PIN_OK); await sleep(400);   // 12-16 家長區 8 類：已上鎖單元在 🔧 年級與範圍
  const p1 = await ev(`const s = document.getElementById('kl-parent'); return s ? { h: s.querySelector('h2').textContent, items: [...s.querySelectorAll('li')].map(l => l.textContent), rs: [...s.querySelectorAll('[data-kl-restart]')].map(b => b.textContent) } : null`);
  assert(p1 && /自動上鎖的單元（1）/.test(p1.h) && /單元一/.test(p1.items[0]) && p1.rs.length === 1 && /這冊重來/.test(p1.rs[0]), '家長頁：自動上鎖的單元（1）＝五下單元一、這冊重來按鈕 ' + JSON.stringify(p1));
  await ev(`document.querySelector('#kl-parent [data-kl-unlock="mg:g5b1"]').click(); return 1`); await sleep(400);
  assert(await ev(`return KidsLock.state('mg:g5b1').n`) === 2, '按解鎖先問密碼（還沒輸入 → 還是鎖）');
  assert(await ev(PIN_IN(`document.querySelector('#kl-parent .kl-pinbox')`)), '家長頁輸入密碼'); await sleep(500);
  const p2 = await ev(`return { none: !!document.getElementById('kl-none'), st: KidsLock.state('mg:g5b1') }`);
  assert(p2.none && p2.st.n === 0 && !p2.st.locked, '家長頁解鎖 → 清單空了、這一輪從 0 算 ' + JSON.stringify(p2.st.n));
  // 這冊重來：先把五下單元一、二弄成 2、1 次 → 重來 → 都從 0
  await ev(`let d = JSON.parse(localStorage.getItem('kids_done')); d = KidsLock.setV(d, 'mg:g5b1', KidsLock.getV(d, 'mg:g5b1') + 2); localStorage.setItem('kids_done', JSON.stringify(d)); KEApp.render(); return 1`); await sleep(400);
  await ev(PIN_OK); await sleep(300);
  await ev(`document.querySelector('#kl-parent [data-kl-restart]').click(); return 1`); await sleep(300);
  assert(await ev(PIN_IN(`document.querySelector('#kl-parent .kl-pinbox')`)), '這冊重來輸入密碼'); await sleep(500);
  const rs = await ev(`return ['mg:g5b1', 'mg:g5b2'].map(k => KidsLock.state(k).n)`);
  assert(rs[0] === 0 && rs[1] === 0, '這冊重來 → 五下單元一、二這一輪都從 0 ' + JSON.stringify(rs));

  // ---- 3b. 🦉 學習小助理：任務、下一步不指到鎖住的單元 ----
  await go('/index.html'); await ev(SETPIN);
  await ev(`const t = Date.now() - 10 * 864e5, bal = {}; for (let i = 1; i <= 8; i++) bal['b' + i] = t; let d = { bal }; ['math:balance', 'math:sd', 'mm:social:u1'].forEach(k => { d = KidsLock.setV(d, k, 2); }); localStorage.setItem('kids_done', JSON.stringify(d)); return 1`);
  await go('/assistant.html'); await ev(HOOK); await ev(`KidsAssistantUI.page(document.getElementById('kas-page')); return 1`); await sleep(300);
  const as = await ev(`const r = KidsAssistantUI.analyze(); return { all: r.tasks.concat(r.next).map(t => t.href), locked: ['math:balance', 'math:sd', 'mm:social:u1'].map(k => KidsLock.state(k).locked) }`);
  const bad = ['index.html#s/math/balance', 'index.html#s/math/short-division', 'index.html#s/social/u1'];
  assert(as.locked.every(Boolean) && as.all.length && as.all.every(h => bad.indexOf(h) < 0), '小助理：天平、短除法、社會單元一鎖住；任務和下一步沒有一個指到鎖住的單元 ' + JSON.stringify(as));

  // ---- 4. 英文課本：bump 2 輪 → 第 3 次進練習被擋；考試、錯題照樣；家長密碼解鎖 ----
  await go('/index.html'); await ev(SETPIN); await ev(HOOK);
  const eb = await ev(`KidsLock.bump('tb:hanlin-5-u1'); const a = KidsLock.state('tb:hanlin-5-u1').n; KidsLock.bump('tb:hanlin-5-u1'); return [a, KidsLock.state('tb:hanlin-5-u1')]`);
  assert(eb[0] === 1 && eb[1].n === 2 && eb[1].locked, '英文課本練習 2 輪 → 鎖住 ' + JSON.stringify([eb[0], eb[1].n, eb[1].book]));
  await go('/index.html#tb/hanlin-5-u1/practice'); await ev(HOOK); await sleep(200);
  const eg = await ev(GATE);
  assert(eg && /hanlin-5-u2/.test(eg.href) && !/^index\.html/.test(eg.href) && /1\/\d+ 章練滿/.test(eg.bar) && eg.alt.some(x => /單元測驗/.test(x)) && await ev(`return !document.getElementById('tbbody')`), '英文課本第 3 次進練習：鎖卡、先去練下一課、這冊 1/N、可去做單元測驗 ' + JSON.stringify(eg && [eg.href, eg.bar]));
  await shot('3-english-tb-locked');
  await ev(`[...document.querySelectorAll('#app [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(300);
  assert(await ev(`return location.hash === '#tb/hanlin-5-u1/test' && !document.querySelector('#app .kl-card') && !!document.getElementById('tbbody')`), '英文鎖卡按「去做單元測驗」→ 考試分頁照常');
  await go('/index.html#mistakes'); await ev(HOOK); await sleep(200); assert(await ev(`return !document.querySelector('.kl-card')`), '英文錯題庫不擋');
  await go('/index.html#tb/hanlin-5-u1/learn'); await ev(HOOK); await sleep(200);
  await ev(`document.querySelector('#app [data-kl-ask]').click(); return 1`); await sleep(300);
  assert(await ev(PIN_IN(`document.querySelector('#app .kl-pinbox')`)), '英文鎖卡輸入家長密碼'); await sleep(400);
  assert(await ev(`return !document.querySelector('#app .kl-card') && !!document.getElementById('tbbody') && KidsLock.state('tb:hanlin-5-u1').n === 0`), '英文：家長密碼解鎖 → 課本單元照常打開');

  // ---- 5. 國文（國一）：練 2 輪 → 第 3 輪被擋；考試、錯題照樣；家長密碼解鎖（本機 kids_lock_jc）----
  await go('/index.html'); await ev(SETPIN);
  await go('/chinese/jh/jh.html?u=hl-g7a-u2&tab=prac'); await ev(HOOK); await sleep(200);
  await ev(`localStorage.setItem('kids_jh_zh', JSON.stringify({ u: { 'hl-g7a-u2': { n: 2 } } })); return 1`);
  await go('/chinese/jh/jh.html?u=hl-g7a-u2&tab=prac'); await ev(HOOK); await sleep(200);
  assert(await ev(`return !document.getElementById('kl-gate') && KidsLock.state('jc:hl-g7a-u2').n === 2`), '國文 2 輪：記到 2 次，進頁不擋（學、考還能用；這冊清單在 jh.js 的 lockPath，開始一輪才問）');
  await ev(`document.querySelector('[data-j="start"]').click(); return 1`); await sleep(300);
  const jg = await ev(GATE);
  assert(jg && /這章這一輪已經練 2 次了/.test(jg.h) && /\d+\/\d+ 章練滿/.test(jg.bar) && jg.n >= 1 && jg.alt.some(x => /單元測驗/.test(x)), '國文第 3 輪按開始 → 鎖卡、這冊進度、還沒滿的課 ' + JSON.stringify(jg && [jg.bar, jg.go]));
  await shot('4-chinese-locked');
  await go('/chinese/jh/jh.html?mistakes=1'); await ev(HOOK); await sleep(200); assert(await ev(`return !document.getElementById('kl-gate')`), '國文錯題不擋');
  await go('/chinese/jh/jh.html?u=hl-g7a-u2&tab=test'); await ev(HOOK); await sleep(200);
  await ev(`document.querySelector('[data-j="exam"]').click(); return 1`); await sleep(300);
  assert(await ev(`return !document.getElementById('kl-gate')`), '國文單元測驗不擋');
  await go('/chinese/jh/jh.html?u=hl-g7a-u2&tab=prac'); await ev(HOOK); await sleep(200);
  await ev(`document.querySelector('[data-j="start"]').click(); return 1`); await sleep(300);
  await ev(`document.querySelector('#kl-gate [data-kl-ask]').click(); return 1`); await sleep(400);
  assert(await ev(PIN_IN(`document.querySelector('#kl-gate .kl-pinbox')`)), '國文鎖卡輸入家長密碼'); await sleep(400);
  const ju = await ev(`const r = JSON.parse(localStorage.getItem('kids_jh_zh')).u['hl-g7a-u2']; return { gate: !!document.getElementById('kl-gate'), st: KidsLock.state('jc:hl-g7a-u2'), jcb: localStorage.getItem('kids_lock_jc'), n: r.n, b: r.b }`);
  assert(!ju.gate && ju.st.n === 0 && !ju.st.locked && ju.jcb === null && ju.n === 2 && ju.b === 2, '國文：家長密碼解鎖 → 開始一輪（解鎖時 n=2 記在 kids_jh_zh.u[單元].b，跟著 jzh 同步；不再寫本機 kids_lock_jc） ' + JSON.stringify(ju));
  // 12-03 那版記在本機 kids_lock_jc 的解鎖：進頁搬進 kids_jh_zh／kids_jh_sc 的 b（跟著同步）後才刪
  await ev(`localStorage.setItem('kids_jh_zh', JSON.stringify({ u: { 'hl-g7a-u3': { n: 2, best: 70 } } })); localStorage.setItem('kids_jh_sc', JSON.stringify({ u: { g7a3: { n: 3, qz: 60 } } })); localStorage.setItem('kids_lock_jc', JSON.stringify({ 'jc:hl-g7a-u3': 2, 'mm:science:g7a3': 3 })); return 1`);
  await go('/chinese/jh/jh.html?u=hl-g7a-u3&tab=prac'); await ev(HOOK); await sleep(200);
  const mg = await ev(`return { jcb: localStorage.getItem('kids_lock_jc'), zh: JSON.parse(localStorage.getItem('kids_jh_zh')).u['hl-g7a-u3'], sc: JSON.parse(localStorage.getItem('kids_jh_sc')).u.g7a3, t: KidsLock.state('jc:hl-g7a-u3').n }`);
  assert(mg.jcb === null && mg.zh.b === 2 && mg.zh.best === 70 && mg.sc.b === 3 && mg.sc.qz === 60 && mg.t === 0, '舊的本機 kids_lock_jc 搬進 kids_jh_zh／kids_jh_sc 的 b（其他欄不動）後才刪、解鎖還在 ' + JSON.stringify(mg));

  // ---- 6. 其他頁的進頁檢查（國語一篇、漫畫一話、英檢一組、社會單元）；🔁 今天要複習、錯題不擋 ----
  await go('/index.html'); await ev(SETPIN); await ev(L(['zh1-01'])); await go('/chinese/reading.html?a=zh1-01');
  assert(/reading\.html\?a=zh1-02$/.test(await ev(`const k = document.getElementById('kl-gate'); return k ? k.querySelector('.kl-go').getAttribute('href') : ''`)), '國語閱讀 zh1-01 鎖住 → 先去練 zh1-02');
  await go('/chinese/reading.html'); await sleep(300);
  assert(await ev(`const a = document.querySelector('.zr-card[data-id="zh1-01"]'); return /✓2 🔒/.test(a.textContent) && a.classList.contains('kl-off')`), '國語篇目清單：zh1-01 ✓2 🔒（灰）');
  await go('/index.html'); await ev(L(['v1e1'])); await go('/comics/v1e1.html');
  assert(/comics\/v1e2\.html$/.test(await ev(`const k = document.getElementById('kl-gate'); return k ? k.querySelector('.kl-go').getAttribute('href') : ''`)), '漫畫第 1 話鎖住 → 先去看第 2 話');
  const cm = await ev(`KidsLock.bump('v1e3'); const a = KidsLock.state('v1e3').n; KidsLock.bump('v1e3'); return [a, KidsLock.state('v1e3').n]`);
  assert(cm[0] === 1 && cm[1] === 2, '漫畫 bump：1 次 → 2 次');
  await go('/index.html'); await ev(L(['e-L1-01'])); await go('/gept/practice.html?set=e-L1-01'); await sleep(300);
  assert(/practice\.html\?set=e-L1-02$/.test(await ev(`const k = document.getElementById('kl-gate'); return k ? k.querySelector('.kl-go').getAttribute('href') : ''`)), '英檢第 1 組鎖住 → 先去練第 2 組');
  await go('/gept/practice.html?mistakes=1&lv=e'); assert(await ev(`return !document.getElementById('kl-gate')`), '英檢錯題不擋');
  await go('/index.html'); await ev(L(['mm:social:u1'])); await go('/mindmap/social.html?u=u1'); await sleep(400);
  assert(/#s\/social\/u2$/.test(await ev(`const k = document.getElementById('kl-gate'); return k ? k.querySelector('.kl-go').getAttribute('href') : ''`)), '社會單元一鎖住 → 先去練單元二');
  await go('/mindmap/social.html?review=1'); assert(await ev(`return !document.getElementById('kl-gate')`), '社會 🔁 今天要複習不擋');
  await go('/mindmap/social.html?mistakes=1&u=u1'); assert(await ev(`return !document.getElementById('kl-gate')`), '社會單元一的錯題重練不擋');

  // ---- 7. 整冊練滿 → 一起解鎖；還差 1 章 → 卡上寫「再練 1 章」；舊紀錄不會第一天就鎖 ----
  await go('/index.html'); await ev(SETPIN);
  const geoAll = await ev(`return KidsLock._snap().ps.filter(p => /^geo/.test(p.id)).map(p => ({ id: p.id, keys: p.items.map(u => u.key).filter(KidsLock.lockable) }))`);
  const gb = geoAll.find(p => p.keys.length >= 3);
  await ev(L(gb.keys.slice(0, -1)));
  const GEOGO = `document.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); document.querySelector('#prac [data-go="1"]').click(); await new Promise(r => setTimeout(r, 200)); return 1`;
  await go('/geo/unit.html?u=' + gb.keys[0].slice(4)); await ev(HOOK); await sleep(300);
  assert(await ev(`return !document.getElementById('kl-gate')`), '地理單元頁進頁不擋（MANUAL：開始練習才問，單元測驗照樣能做）');
  await ev(GEOGO);
  const g1 = await ev(GATE);
  assert(g1 && /再練 1 章，這冊就全部解鎖/.test(g1.txt) && g1.n === 1 && new RegExp((gb.keys.length - 1) + '/' + gb.keys.length + ' 章練滿').test(g1.bar), '地理「' + gb.id + '」只差最後 1 章：鎖卡寫「再練 1 章」、' + (gb.keys.length - 1) + '/' + gb.keys.length + ' ' + JSON.stringify(g1 && g1.bar));
  await go('/index.html'); await ev(L(gb.keys));
  await go('/geo/unit.html?u=' + gb.keys[0].slice(4)); await ev(HOOK); await sleep(300); await ev(GEOGO);
  assert(await ev(`return !document.getElementById('kl-gate')`) && !(await ev(`return KidsLock.state(${JSON.stringify(gb.keys[0])}).locked`)), '整冊每一章都練滿 2 次 → 整冊一起解鎖（進得去）');
  await go('/index.html'); await ev(SETPIN);
  await ev(`localStorage.setItem('kids_done', JSON.stringify({ bal: { b1: Date.now() - 864e5, b8: Date.now() - 864e5 } })); return 1`);
  const fl = await ev(`return KidsLock.state('math:balance')`);
  assert(fl.n <= 1 && !fl.locked, '舊紀錄（天平做完過）第一天：算 ≤1 次、不鎖 ' + JSON.stringify(fl.n));
  // 每日清單 7 項都在（12-06 起多 🎧 英文聽力 L＝8 項）
  await go('/index.html'); await ev(HOOK); await sleep(300);
  const T = await ev(`const T = KidsDaily.today(); return T.rows.map(r => r.key + ':' + r.href)`);
  const NL = await ev(`return KidsDaily._core.LN_FROM ? 8 : 7`);
  assert(T.length === NL && (NL === 7 || T.some(r => /^L:/.test(r))), '每日清單 ' + NL + ' 項都在：' + T.join(' '));

  // ---- 8. 家長頁「各科練習範圍」：14 天、4 科、重複章（⚠）、沒碰、🔒 與 ✓✓、這冊解鎖進度（820／375）----
  await go('/index.html'); await ev(SETPIN);
  await ev(`const C = KidsDaily._core, SM = KESyncMerge, now = Date.now(); let R = {};
    const add = (dAgo, subj, id, name, n) => { for (let i = 0; i < n; i++) { const t = now - dAgo * 864e5 - (n - i) * 6e4; R = C.rangeAdd(R, SM.ddDay(t), t, subj, { id, name }, i % 4 !== 0); } };
    for (let d = 0; d < 14; d++) { if (d % 3 !== 2) add(d, 'math', 'mg:g5b1', '五下 單元一', 6); if (d % 4 === 0) add(d, 'math', 'mg:g5b2', '五下 單元二', 4);
      if (d % 2 === 0) add(d, 'english', 'tb:hanlin-5-u1', 'Unit 1', 8); if (d % 5 === 1) add(d, 'social', 'mm:social:u2', '社會單元二', 5); if (d % 3 === 0) add(d, 'geo', 'geo:m1', '地圖', 3); }
    localStorage.setItem('kids_daily_range', JSON.stringify(R)); let k = JSON.parse(localStorage.getItem('kids_done') || '{}'); k = KidsLock.setV(k, 'mg:g5b1', 2); k = KidsLock.setV(k, 'mg:g5b2', 1); localStorage.setItem('kids_done', JSON.stringify(k)); return 1`);
  await go('/index.html#parent/report'); await ev(PIN_OK); await sleep(500);   // 12-16 家長區 8 類：練習範圍在 📊 學習狀況
  await ev(`const p = document.querySelector('#g-pick [data-pick]'); if (p) p.click(); document.querySelectorAll('#pgMore, #rgCard .rg-s').forEach(x => { x.open = true; }); return 1`); await sleep(200);   // 首次進站的「你讀幾年級？」（grades.js）先選掉；看更多、各科都打開
  const rg = await ev(`const c = document.getElementById('rgCard'); if (!c) return null; const s = [...c.querySelectorAll('.rg-s')].map(x => x.querySelector('summary').textContent);
    return { s, txt: c.textContent, rep: /⚠/.test(c.textContent) && /重複/.test(c.textContent), none: /沒碰/.test(c.textContent), lk: /🔒/.test(c.textContent), mk: /✓✓/.test(c.textContent) && /✓·/.test(c.textContent), bar: !!c.querySelector('.kl-bar'), cells: c.querySelectorAll('.rg-c[aria-label]').length, local: /紀錄在孩子這台/.test(c.textContent), restart: !!c.querySelector('[data-kl-restart]') }`);
  assert(rg && rg.s.length === 4 && rg.rep && rg.none && rg.lk && rg.mk && rg.bar && rg.cells > 20 && rg.local && rg.restart, '家長頁練習範圍：4 科、⚠ 重複、沒碰、🔒、✓✓／✓·、這冊解鎖進度、格子有 aria-label、這冊重來 ' + JSON.stringify(rg && Object.assign({}, rg, { txt: '' })));
  assert(await ev(`const c = document.querySelector('#rgCard .rg-c[aria-label]'); c.click(); return /題/.test(c.closest('.rg-s').querySelector('.rg-tip').textContent)`), '點格子 → 下面出現題數、答對率、時間');
  assert(await ev(noX), '家長頁 820：沒有左右捲動');
  await ev(`document.getElementById('rgCard').scrollIntoView({ block: 'start' }); return 1`); await sleep(200); await shot('5-parent-range-820');
  await ev(`document.querySelector('#rgCard .kl-bar').scrollIntoView({ block: 'center' }); return 1`); await sleep(150); await shot('5b-parent-bar-820');
  await size(375, 812); await sleep(300);
  assert(await ev(noX), '家長頁 375：整頁沒有左右捲動（熱度圖在自己的框裡捲）');
  assert(await ev(`const t = document.querySelector('#rgCard .rg-hm th'); return getComputedStyle(t).position === 'sticky'`), '375：熱度圖第一欄固定');
  await ev(`document.getElementById('rgCard').scrollIntoView({ block: 'start' }); return 1`); await sleep(200); await shot('6-parent-range-375');
  await ev(`document.querySelector('#rgCard .kl-bar').scrollIntoView({ block: 'center' }); return 1`); await sleep(150); await shot('6b-parent-bar-375');
  await size(820, 1180);

  // ---- 9. 2026-12-03 code review 回歸：同一頁再開一輪也擋（①）、網址繞不過（②）、倍數／分數單元測驗不鎖（⑤）、鎖卡擋鍵盤（⑩）----
  const SET2 = k => `let d = JSON.parse(localStorage.getItem('kids_done') || '{}'); d = KidsLock.setV(d, ${JSON.stringify(k)}, 2); localStorage.setItem('kids_done', JSON.stringify(d)); return 1`;
  const HASGATE = `return !!document.getElementById('kl-gate')`;
  // ① 國語：進頁時還沒鎖，這一頁做滿第 2 輪後再按開始（「再做一次」同一個 startRound）→ 擋；⑩ 卡開著其他元素 inert，關掉還原
  await go('/index.html'); await ev(SETPIN);
  await go('/chinese/reading.html?a=zh1-05'); await ev(HOOK); await sleep(200);
  assert(!(await ev(HASGATE)), '① 國語 zh1-05 還沒鎖：進頁不擋');
  await ev(SET2('zh1-05')); await ev(`document.querySelector('[data-z="start"]').click(); return 1`); await sleep(200);
  assert(await ev(HASGATE), '① 國語同一頁再開一輪（startRound）→ 鎖卡');
  const inr = await ev(`const g = document.getElementById('kl-gate'), o = [...document.body.children].filter(e => e !== g && e.tagName !== 'SCRIPT'); return { all: o.length > 0 && o.every(e => e.inert), gate: !g.inert, focusIn: g.contains(document.activeElement) }`);
  assert(inr.all && inr.gate && inr.focusIn, '⑩ 鎖卡開著：其他 body 子元素 inert、焦點在卡裡 ' + JSON.stringify(inr));
  assert(await ev(`KidsLock.close(); return [...document.body.children].every(e => !e.inert)`), '⑩ 卡關掉 → inert 全部還原');
  // ① 漫畫「從頭再看一次」
  await go('/comics/v1e4.html'); await ev(HOOK); await sleep(200);
  assert(!(await ev(HASGATE)), '① 漫畫 v1e4 還沒鎖：進頁不擋');
  await ev(SET2('v1e4')); await ev(`const b = document.createElement('button'); b.dataset.c = 'again'; document.getElementById('cm-sheet').appendChild(b); b.click(); return 1`); await sleep(200);
  assert(await ev(HASGATE), '① 漫畫「從頭再看一次」→ 鎖卡');
  // ① 社會「🔁 再做一次」（quizAgain）
  await go('/mindmap/social.html?u=u2'); await ev(HOOK); await sleep(300);
  assert(!(await ev(HASGATE)), '① 社會單元二還沒鎖：進頁不擋');
  await ev(SET2('mm:social:u2')); await ev(`const b = document.createElement('button'); b.dataset.act = 'quizAgain'; document.getElementById('panel').appendChild(b); b.click(); return 1`); await sleep(200);
  assert(await ev(HASGATE), '① 社會「再做一次」（quizAgain）→ 鎖卡');
  // ① 短除法「再來一輪」回首頁再開始（tryStart）
  await go('/math/short-division.html'); await ev(HOOK); await sleep(200);
  await ev(`document.getElementById('tab-try').click(); return 1`); await sleep(150);
  assert(!(await ev(HASGATE)), '① 短除法還沒鎖：換你算不擋');
  await ev(SET2('math:sd')); await ev(`document.querySelector('#try [data-go]').click(); return 1`); await sleep(200);
  assert(await ev(HASGATE), '① 短除法同一頁再開一輪（tryStart）→ 鎖卡');
  // ① AI「再玩一次」
  await go('/ai/secrets.html'); await ev(HOOK); await sleep(200);
  await ev(SET2('ai:secrets')); await ev(`start(); return 1`); await sleep(200);
  assert(await ev(HASGATE), '① AI「再玩一次」（start）→ 鎖卡');
  // ⑤ 倍數、分數：鎖住時進頁不擋，開始練習才擋；單元測驗照樣
  for (const [pg, k] of [['multiples', 'math:mul'], ['fraction', 'math:frc']]) {
    await go('/index.html'); await ev(SET2(k));
    await go('/math/' + pg + '.html?tab=test'); await ev(HOOK); await sleep(300);
    assert(!(await ev(HASGATE)), '⑤ ' + pg + ' 鎖住：進頁（單元測驗）不擋');
    await ev(`document.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); document.getElementById('p-go').click(); return 1`); await sleep(200);
    const pg5 = await ev(GATE);
    assert(pg5 && pg5.alt.some(x => /單元測驗/.test(x)), '⑤ ' + pg + ' 開始練習 → 鎖卡、有「去做單元測驗」');
    await ev(`[...document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(200);
    assert(await ev(`return !document.getElementById('kl-gate') && document.getElementById('tab-exam').getAttribute('aria-selected') === 'true'`), '⑤ ' + pg + ' 鎖卡按「去做單元測驗」→ 測驗分頁照常');
  }
  // ② 網址：亂加 ?mistakes=x 繞不過；preview 在本機（127.0.0.1）才放過
  await go('/index.html'); await ev(SET2('math:balance')); await ev(SET2('zh1-01'));
  await go('/math/balance.html?mistakes=x'); await sleep(200);
  assert(await ev(HASGATE), '② balance.html?mistakes=x → 照樣鎖');
  await go('/ai/secrets.html?mistakes=1'); await sleep(200);
  assert(await ev(HASGATE), '② AI 頁沒有錯題模式：?mistakes=1 照樣鎖');
  await go('/chinese/reading.html?a=zh1-01&preview=1'); await sleep(200);
  assert(!(await ev(HASGATE)), '② preview=1 在 127.0.0.1 放過（本機作者預覽）');
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'kl-chrome-'));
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
    console.log(log.join('\n') + '\nPASS kids-lock-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
