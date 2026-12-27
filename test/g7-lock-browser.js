// test/g7-lock-browser.js — 國一章節鎖 headless Chrome 實測（2026-12-04；CDP、本機靜態伺服器、擋掉所有外連、不碰線上同步）。
// 用法：node test/g7-lock-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
//   1. 🔢 國一數學在首頁 iframe 裡：第 3 輪按開始被擋、單元測驗照樣開、家長密碼解鎖
//   1b. 直接開網址（不在 iframe；12-04 補：單元頁自己載 grades.js，不然沒有 KidsGrades → 冊別排不出來、鎖不住）：國一數學、國一自然第 3 輪被擋、單元測驗照樣開
//   2. 🌏 國一社會：真的做完 2 組練習（kids_jh_so.done.<單元>n）→ 第 3 輪（再做一次）被擋；📝 單元測驗照樣開（820／375）
//   3. 🔬 國一自然（首頁 iframe）、4. 📙 國文七上：這一輪 2 次 → 練習被擋、單元測驗照樣開（820／375）
//   5. 家長頁熱度圖：國文、社會、自然都有 ✓✓🔒、解鎖鈕、這冊解鎖進度；國文七下（12-04 已開）也畫（820／375）
//   社會、自然的登記檔在這支測試裡假裝 ready:true（上線包才改檔案）；國文照檔案（12-04 四冊全開）
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.G7L_PS || 0, PD = +process.env.G7L_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const READY = ['j1-social.js', 'j1-science.js'];
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); return res.end('404'); }
    if (READY.some(x => p === '/grades/' + x)) b = Buffer.from(String(b).replace(/ready:\s*false/, 'ready: true'));
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b);
  });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(250); };
// 登入、練習額度用假的（只測上鎖）；FW＝首頁 iframe 的 window（同源）
const HOOK = w => `const W = ${w}; if (W.KidsAuth) { W.KidsAuth.requireLogin = () => true; W.KidsAuth.startActivity = () => true; W.KidsAuth.configured = () => true; W.KidsAuth.isLoggedIn = () => true; } return 1`;
const FW = `document.querySelector('#subject iframe').contentWindow`;
const SEED = `localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'J1', gview: 'J1' })); KSParentPin.set('1234', '1234'); return 1`;
const PIN_IN = root => `const h = ${root}; const i = h && h.querySelector('.kl-pw'); if (!i) return false; i.value = '1234'; h.querySelector('.kl-pok').click(); return true`;
const GATE = d => `const k = ${d}.getElementById('kl-gate'); if (!k) return null; const bl = k.querySelector('.kl-bl');
  return { h: (k.querySelector('h2') || {}).textContent, bar: bl ? bl.textContent : '', n: k.querySelectorAll('.kl-todo li').length, go: (k.querySelector('.kl-go') || {}).textContent || '', ask: !!k.querySelector('[data-kl-ask]'), alt: [...k.querySelectorAll('[data-kl-alt]')].map(b => b.textContent) }`;
async function frame() { for (let i = 0; i < 80; i++) { if (await ev(`try { const w = ${FW}; return !!(w && w.document.readyState === 'complete' && w.KidsLock); } catch (e) { return false; }`)) return; await sleep(100); } throw new Error('iframe 沒載好'); }
const noX = d => `return ${d}.documentElement.scrollWidth <= ${d}.defaultView.innerWidth + 1`;

async function run() {
  await size(820, 1180);
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

  // ---- 1. 國一數學在首頁 iframe：KidsGrades 只有首頁有 → completion.js 借 window.top.KidsGrades 排出七上這一冊 ----
  await go('/index.html'); await ev(SEED);
  await ev(`let d = {}; d = KidsLock.setV(d, 'mg:g7a3', 2); d = KidsLock.setV(d, 'mg:g7a4', 1); localStorage.setItem('kids_done', JSON.stringify(d)); return 1`);
  await go('/index.html#s/math/g7a3'); await frame(); await ev(HOOK(FW));
  const m0 = await ev(`const w = ${FW}; const st = w.KidsLock.state('mg:g7a3'); return { src: document.querySelector('#subject iframe').getAttribute('src'), own: !!(w.KidsGrades && w.KidsGrades.entries('math').length), top: !!window.KidsGrades, n: st.n, locked: st.locked, book: st.book, next: st.next && st.next.key, gate: !!w.document.getElementById('kl-gate') }`);
  assert(/^math\/grade\.html\?u=g7a3/.test(m0.src) && m0.own && m0.top && m0.n === 2 && m0.locked && m0.book.total >= 5 && /七上/.test(m0.book.name) && m0.next === 'mg:g7a1' && !m0.gate,
    '國一數學 iframe（單元頁自己的 KidsGrades）：mg:g7a3 這一輪 2 次 → 鎖、冊＝七上、先去練 g7a1；進頁不擋 ' + JSON.stringify(m0));
  await ev(`const d = ${FW}.document; d.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); d.getElementById('p-go').click(); return 1`); await sleep(300);
  const m1 = await ev(GATE(`${FW}.document`));
  assert(m1 && /這章這一輪已經練 2 次了/.test(m1.h) && /\d+\/\d+ 章練滿/.test(m1.bar) && m1.n >= 1 && m1.ask && m1.alt.some(x => /單元測驗/.test(x)), 'iframe 裡按開始練習（第 3 輪）→ 鎖卡、這冊解鎖進度、先去練、請家長解鎖、去做單元測驗 ' + JSON.stringify(m1));
  await shot('1-g7math-iframe-locked-820');
  await ev(`[...${FW}.document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(300);
  assert(await ev(`const d = ${FW}.document; return !d.getElementById('kl-gate')`), '鎖卡按「去做單元測驗」→ 卡片關掉、單元測驗照樣能做');
  await ev(`const d = ${FW}.document; d.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); d.getElementById('p-go').click(); return 1`); await sleep(300);
  await ev(`${FW}.document.querySelector('#kl-gate [data-kl-ask]').click(); return 1`); await sleep(400);
  assert(await ev(PIN_IN(`${FW}.document.querySelector('#kl-gate .kl-pinbox')`)), 'iframe 鎖卡輸入家長密碼'); await sleep(400);
  const m2 = await ev(`const w = ${FW}; return { gate: !!w.document.getElementById('kl-gate'), st: w.KidsLock.state('mg:g7a3') }`);
  assert(!m2.gate && m2.st.n === 0 && !m2.st.locked, '家長密碼解鎖 → 卡片拿掉、這一輪從 0 算 ' + JSON.stringify(m2.st.n));

  // ---- 1b. 直接開網址（不在首頁 iframe）：單元頁自己的 KidsGrades → 照樣鎖 ----
  await go('/index.html'); await ev(SEED);
  await ev(`let d = {}; d = KidsLock.setV(d, 'mg:g7a3', 2); d = KidsLock.setV(d, 'mg:g7a4', 1); localStorage.setItem('kids_done', JSON.stringify(d)); return 1`);
  await go('/math/grade.html?u=g7a3'); await ev(HOOK('window'));
  const d0 = await ev(`const st = KidsLock.state('mg:g7a3'); return { top: window.top === window, own: !!window.KidsGrades, n: st.n, locked: st.locked, book: st.book && st.book.name }`);
  assert(d0.top && d0.own && d0.n === 2 && d0.locked && /七上/.test(d0.book), '國一數學直接開網址（不在 iframe）：mg:g7a3 這一輪 2 次 → 鎖、冊＝七上 ' + JSON.stringify(d0));
  await ev(`document.getElementById('tab-prac').click(); await new Promise(r => setTimeout(r, 150)); document.getElementById('p-go').click(); return 1`); await sleep(300);
  const d1 = await ev(GATE('document'));
  assert(d1 && /這章這一輪已經練 2 次了/.test(d1.h) && d1.alt.some(x => /單元測驗/.test(x)), '直接開網址按開始練習（第 3 輪）→ 鎖卡 ' + JSON.stringify(d1));
  await ev(`[...document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(300);
  assert(await ev(`return !document.getElementById('kl-gate') && !document.getElementById('exam').hidden`), '直接開網址：鎖卡按「去做單元測驗」→ 單元測驗照樣能做');
  await go('/index.html'); await ev(SEED);
  await ev(`localStorage.setItem('kids_jh_sc', JSON.stringify({ u: { g7a3: { n: 2, qz: 60 }, g7a4: { n: 1 } } })); return 1`);
  await go('/mindmap/science7.html?u=g7a3'); await ev(HOOK('window')); await sleep(400);
  const dg = await ev(GATE('document'));
  assert(await ev(`return window.top === window && !!window.KidsGrades && KidsGrades.ready('science', 'J1')`) && dg && /這章這一輪已經練 2 次了/.test(dg.h) && /1\/\d+ 章練滿/.test(dg.bar) && dg.alt.some(x => /單元測驗/.test(x)), '國一自然直接開網址 science7.html?u=g7a3：這一輪 2 次 → 練習被擋 ' + JSON.stringify(dg));
  await ev(`[...document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(500);
  const de = await ev(`return { gate: !!document.getElementById('kl-gate'), mode: (document.querySelector('#modes [data-act=mode].on') || {}).dataset.v }`);
  assert(!de.gate && de.mode === 'exam', '國一自然直接開網址：📝 單元測驗照樣開 ' + JSON.stringify(de));

  // ---- 2. 國一社會：真的做完 2 組練習 → 第 3 輪被擋；單元測驗照樣 ----
  const S7RUN = g => `document.querySelector('[data-s="go"][data-v="${g}"]').click(); await new Promise(r => setTimeout(r, 200)); for (let i = 0; i < 10; i++) { S7Page.solve(i % 3 !== 0); await new Promise(r => setTimeout(r, 30)); S7Page.next(); await new Promise(r => setTimeout(r, 30)); } return !!document.getElementById('s7-result')`;
  for (const [w, h, tag] of [[820, 1180, '820'], [375, 812, '375']]) {
    await size(w, h);
    await go('/index.html'); await ev(SEED);
    await go('/social7/unit.html?u=g7ag2&tab=prac'); await ev(HOOK('window')); await sleep(300);
    assert(await ev(S7RUN(1)), tag + ' 社會 g7ag2 第 1 組做完');
    const s1 = await ev(`return { n: JSON.parse(localStorage.getItem('kids_jh_so')).done.g7ag2n, st: KidsLock.state('s7:g7ag2', null) }`);
    assert(s1.n === 1, tag + ' 社會練習一組做完 → done.g7ag2n＝1（不看分數） ' + JSON.stringify(s1.n));
    await ev(`document.querySelector('[data-s="go"][data-v="2"]') ? 1 : 0; return 1`);
    assert(await ev(S7RUN(2)), tag + ' 社會 g7ag2 第 2 組做完');
    assert(await ev(`return JSON.parse(localStorage.getItem('kids_jh_so')).done.g7ag2n`) === 2, tag + ' 練 2 組 → n＝2');
    await ev(`document.querySelector('[data-s="redo"]').click(); return 1`); await sleep(300);
    const sg = await ev(GATE('document'));
    assert(sg && /這章這一輪已經練 2 次了/.test(sg.h) && /1\/19 章練滿/.test(sg.bar) && sg.n === 5 && sg.alt.some(x => /單元測驗/.test(x)) && /g7ag1|位置與地圖|第1章/.test(sg.go), tag + ' 社會第 3 輪（再做一次）→ 鎖卡、七上 1/19、先去練 5 章（第一個＝同冊第一章）、去做單元測驗 ' + JSON.stringify(sg));
    assert(await ev(`return !document.getElementById('s7-card') || !!document.querySelector('#s7-card').closest('[inert]')`), tag + ' 鎖卡下面的題目點不到（inert）');
    assert(await ev(noX('document')), tag + ' 社會鎖卡沒有左右捲動');
    await shot('2-social-locked-' + tag);
    await ev(`[...document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(300);
    await ev(`document.querySelector('[data-s="exam"]').click(); return 1`); await sleep(300);
    const st = await ev(`return { gate: !!document.getElementById('kl-gate'), q: !!document.getElementById('s7-card'), test: /單元測驗/.test((document.querySelector('.s7-prog') || {}).textContent || '') }`);
    assert(!st.gate && st.q && st.test, tag + ' 社會 📝 單元測驗照樣開（不算、不鎖） ' + JSON.stringify(st));
    await shot('2b-social-test-open-' + tag);
    await go('/social7/unit.html?u=g7ag1&tab=prac'); await ev(HOOK('window')); await sleep(200);
    await ev(`document.querySelector('[data-s="go"][data-v="1"]').click(); return 1`); await sleep(300);
    assert(await ev(`return !document.getElementById('kl-gate') && !!document.getElementById('s7-card')`), tag + ' 同冊還沒練滿的章（g7ag1）照樣能練');
    await go('/social7/unit.html?mistakes=1'); assert(await ev(`return !document.getElementById('kl-gate')`), tag + ' 社會錯題不擋');
  }
  await size(820, 1180);

  // ---- 3. 國一自然（首頁 iframe）：這一輪 2 次 → 練習被擋；單元測驗照樣 ----
  for (const [w, h, tag] of [[820, 1180, '820'], [375, 812, '375']]) {
    await size(w, h);
    await go('/index.html'); await ev(SEED);
    await ev(`localStorage.setItem('kids_jh_sc', JSON.stringify({ u: { g7a3: { n: 2, qz: 60 }, g7a4: { n: 1 } } })); return 1`);
    await go('/index.html#s/science/g7a3'); await frame(); await ev(HOOK(FW)); await sleep(400);
    const cg = await ev(GATE(`${FW}.document`));
    assert(cg && /這章這一輪已經練 2 次了/.test(cg.h) && /1\/\d+ 章練滿/.test(cg.bar) && cg.alt.some(x => /單元測驗/.test(x)), tag + ' 自然 g7a3（iframe）這一輪 2 次 → 練習被擋、這冊解鎖進度、去做單元測驗 ' + JSON.stringify(cg));
    await shot('3-science-locked-' + tag);
    await ev(`[...${FW}.document.querySelectorAll('#kl-gate [data-kl-alt]')].find(b => /單元測驗/.test(b.textContent)).click(); return 1`); await sleep(500);
    const ce = await ev(`const w = ${FW}; return { gate: !!w.document.getElementById('kl-gate'), mode: (w.document.querySelector('#modes [data-act=mode].on') || {}).dataset.v }`);
    assert(!ce.gate && ce.mode === 'exam', tag + ' 自然 📝 單元測驗照樣開 ' + JSON.stringify(ce));
    await shot('3b-science-test-open-' + tag);
  }
  await size(820, 1180);

  // ---- 4. 國文七上：這一輪 2 次 → 練習被擋；單元測驗照樣 ----
  for (const [w, h, tag] of [[820, 1180, '820'], [375, 812, '375']]) {
    await size(w, h);
    await go('/index.html'); await ev(SEED);
    await ev(`localStorage.setItem('kids_jh_zh', JSON.stringify({ u: { 'hl-g7a-u2': { n: 2, best: 60 } } })); return 1`);
    await go('/chinese/jh/jh.html?u=hl-g7a-u2&tab=prac'); await ev(HOOK('window')); await sleep(200);
    await ev(`document.querySelector('[data-j="start"]').click(); return 1`); await sleep(300);
    const zg = await ev(GATE('document'));
    assert(zg && /這章這一輪已經練 2 次了/.test(zg.h) && /1\/15 章練滿/.test(zg.bar) && zg.alt.some(x => /單元測驗/.test(x)), tag + ' 國文七上 u2 第 3 輪 → 鎖卡、七上 1/15 ' + JSON.stringify(zg));
    await shot('4-chinese-locked-' + tag);
    await go('/chinese/jh/jh.html?u=hl-g7a-u2&tab=test'); await ev(HOOK('window')); await sleep(200);
    await ev(`document.querySelector('[data-j="exam"]').click(); return 1`); await sleep(300);
    assert(await ev(`return !document.getElementById('kl-gate')`), tag + ' 國文單元測驗照樣開');
    await shot('4b-chinese-test-open-' + tag);
  }
  await size(820, 1180);

  // ---- 5. 家長頁熱度圖：國文、社會、自然 ✓✓🔒＋這冊解鎖進度；國文七下（已開）也畫；家長解鎖社會 → 同步用的紀錄有 b ----
  await go('/index.html'); await ev(SEED);
  await ev(`const C = KidsDaily._core, SM = KESyncMerge, now = Date.now(); let R = {};
    const add = (dAgo, subj, id, name, n) => { for (let i = 0; i < n; i++) { const t = now - dAgo * 864e5 - (n - i) * 6e4; R = C.rangeAdd(R, SM.ddDay(t), t, subj, { id, name }, i % 3 !== 0); } };
    for (let d = 0; d < 6; d++) { add(d, 'chinese', 'jc:hl-g7a-u2', '第二課', 5); if (d % 2) add(d, 'chinese', 'jc:hl-g7a-u3', '第三課', 3); add(d, 'chinese', 'jc:hl-g7b-u1', '七下第一課', 4);
      add(d, 'social', 's7:g7ag2', '世界中的臺灣', 6); if (d % 3 === 0) add(d, 'social', 's7:g7ag1', '認識位置與地圖', 4); add(d, 'science', 'mm:science:g7a3', '細胞', 5); if (d % 2) add(d, 'science', 'mm:science:g7a4', '第4節', 3); }
    localStorage.setItem('kids_daily_range', JSON.stringify(R));
    localStorage.setItem('kids_jh_zh', JSON.stringify({ u: { 'hl-g7a-u2': { n: 2 }, 'hl-g7a-u3': { n: 1 }, 'hl-g7b-u1': { n: 2 } } }));
    localStorage.setItem('kids_jh_so', JSON.stringify({ done: { g7ag2n: 2, g7ag1n: 1 } }));
    localStorage.setItem('kids_jh_sc', JSON.stringify({ u: { g7a3: { n: 2 }, g7a4: { n: 1 } } })); return 1`);
  for (const [w, h, tag] of [[820, 1180, '820'], [375, 812, '375']]) {
    await size(w, h);
    await go('/index.html#parent/report'); await ev(`const pi = document.getElementById('pgPin'); if (pi) { pi.value = '1234'; document.getElementById('pgGo').click(); } document.querySelectorAll('details.pg, #pgMore, #rgCard .rg-s').forEach(x => { x.open = true; }); return 1`); await sleep(500);
    await ev(`const p = document.querySelector('#g-pick [data-pick]'); if (p) p.click(); return 1`); await sleep(200);
    const rg = await ev(`const c = document.getElementById('rgCard'); if (!c) return null; const sec = k => c.querySelector('.rg-s[data-subj="' + k + '"]');
      const one = k => { const s = sec(k); return s ? { lk: /✓✓🔒/.test(s.textContent), mk: /✓·/.test(s.textContent), bar: !!s.querySelector('.kl-bar'), un: s.querySelectorAll('[data-kl-unlock]').length, re: !!s.querySelector('[data-kl-restart]'), name: s.querySelector('summary b').textContent, txt: s.textContent } : null; };
      return { order: [...c.querySelectorAll('.rg-s')].map(s => s.dataset.subj), jc: one('jc'), so: one('social'), sc: one('science'), zh: !!sec('chinese') }`);
    assert(rg && ['jc', 'so', 'sc'].every(k => rg[k] && rg[k].lk && rg[k].mk && rg[k].bar && rg[k].un === (k === 'jc' ? 2 : 1) && rg[k].re) && rg.jc.name === '國文' && /七下第一課/.test(rg.jc.txt) && /1\/15 章練滿/.test(rg.jc.txt) && /1\/19 章練滿/.test(rg.so.txt) && !rg.zh,
      tag + ' 家長熱度圖：國文（另一組）、社會、自然都有 ✓✓🔒／✓·、解鎖鈕、這冊解鎖進度；國文七下（已開）也畫、兩課各一個解鎖鈕 ' + JSON.stringify(rg && { order: rg.order, jc: rg.jc && rg.jc.name, un: rg.jc && rg.jc.un }));
    assert(await ev(noX('document')), tag + ' 家長頁沒有左右捲動');
    for (const k of ['jc', 'social', 'science']) { await ev(`document.querySelector('#rgCard .rg-s[data-subj="${k}"]').scrollIntoView({ block: 'start' }); return 1`); await sleep(150); await shot('5-parent-heat-' + k + '-' + tag); }
  }
  await size(820, 1180);
  await ev(`document.querySelector('#rgCard [data-kl-unlock="s7:g7ag2"]').click(); return 1`); await sleep(200);
  assert(await ev(PIN_IN(`document.querySelector('#rgCard [data-kl-unlock="s7:g7ag2"]').parentNode.querySelector('.kl-pinbox')`)), '家長頁按社會解鎖 → 輸入家長密碼'); await sleep(400);
  const ub = await ev(`return { b: JSON.parse(localStorage.getItem('kids_jh_so')).done.g7ag2b, st: KidsLock.state('s7:g7ag2'), jcb: localStorage.getItem('kids_lock_jc') }`);
  assert(ub.b === 2 && ub.st.n === 0 && !ub.st.locked && ub.jcb === null, '家長頁解鎖社會 g7ag2 → kids_jh_so.done.g7ag2b＝2（跟著 jso 同步）、這一輪從 0 算 ' + JSON.stringify(ub));
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'g7l-chrome-'));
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
    console.log(log.join('\n') + '\nPASS g7-lock-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
