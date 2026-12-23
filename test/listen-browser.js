// test/listen-browser.js — 🎧 英文聽力每日 20 題（12-06c）headless Chrome 實測（CDP；本機靜態伺服器；speechSynthesis 換成假的，記下念了什麼）。
// 日期：每日清單「🎧 英文聽力」12-07 起才列 → 今天早於 12-07 就把頁面時鐘往後撥到 12-07（addScriptToEvaluateOnNewDocument）。
// 12-23 五六年級島改考卷題型（聽對話選圖 8＋聽短文判斷對錯 6＋聽對話選資料 6）：exam() 在 375、820 寬各從每日清單點進去做完 20 題；做到一半換版也測。國一、國二島照舊。
// 五六年級島：英文科頁有入口 → #listen 開始卡 0/20 → 按開始：第 1 題自動念、題目先不顯示念的內容、🔊／🐢 → 做完 20 題（ke_log 20 筆 y＝hear、答錯的進錯題本）
//   → 結果頁 20/20 ✅ → 每日清單那一列打勾（KidsDaily.today＋🎯 今天要做的畫面）→ 再進 #listen 寫「完成了」。375 寬不左右捲。
// 國一島、國二島：#listen 出的課本題是那一個年級的單元。全程 JS 例外、console.error 0。
// 題庫載入（進聽力頁才載）：node test/listen-browser.js load——從各處進聽力、載不到、很慢、做到一半才載到、離開再回來。伺服器在這支裡，題庫清單和檔案由 BANK 決定，不受其他單元寫好沒影響。
// 用法：node test/listen-browser.js；LN_SHOTS＝截圖資料夾；LN_PD 換 Chrome 除錯 port；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(__dirname, '..'), OUT = process.env.LN_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = +process.env.LN_PD || 0; let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
// 測試用的題庫清單與網路狀況：units＝首頁清單列哪幾個單元（U3 以外用 U3 的內容改單元代碼）；bad＝哪個單元 404；wait＝幾毫秒才回；asked＝被要過的檔
const U3 = 'hanlin-5-u3', BANK = { units: [U3], bad: null, wait: 0, asked: [] };
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const lu = /^\/data\/listen\/(.+)\.js$/.exec(p);
  if (lu) { const bad = BANK.bad === '*' || BANK.bad === lu[1]; BANK.asked.push(lu[1]);
    return setTimeout(() => { res.writeHead(bad ? 404 : 200, { 'Content-Type': TYPES['.js'], 'Cache-Control': 'no-store' }); res.end(bad ? '404' : fs.readFileSync(path.join(SITE, 'data/listen', U3 + '.js'), 'utf8').replace(`['${U3}'] =`, `['${lu[1]}'] =`)); }, BANK.wait); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(p === '/index.html' ? String(b).replace(/(<div id="lnBank" hidden>)[^]*?(<\/div>)/, (m, x, y) => x + BANK.units.map(u => `<i data-src="data/listen/${u}.js"></i>`).join('') + y) : b); });
});
// 台北日期 → 早於 12-06（LN_FROM）就撥到 12-06 10:00（台北）
const tpDay = t => new Date(t + 8 * 3600e3).toISOString().slice(2, 10).replace(/-/g, '');
const OFF = tpDay(Date.now()) < '261206' ? Date.UTC(2026, 11, 6, 2) - Date.now() : 0;
const CLOCK = `(() => { const OFF = ${OFF}; if (!OFF) return; const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; }
  window.__said = window.__said || []; window.__pit = window.__pit || []; window.speechSynthesis && (speechSynthesis.speak = function (u) { __said.push(u.text); __pit.push(u.pitch); setTimeout(() => u.onend && u.onend(), 30); }); return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 60 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); await ev(HOOK); }
const hash = async h => { await ev(`location.hash = ${JSON.stringify(h)}; return 1`); await sleep(250); };
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); }
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
const Q1 = `const c = document.querySelector('.qcard'); return c && { id: c.dataset.qid, type: c.querySelector('.qtype').textContent, prompt: c.querySelector('.prompt').textContent, sub: (c.querySelector('.sub') || {}).textContent || '', play: !!document.getElementById('play'), slow: !!document.getElementById('slow'), opts: [...document.querySelectorAll('.opt')].map(b => b.dataset.v), count: (document.querySelector('.count') || {}).textContent, said: __said.slice() }`;
const noHScroll = () => ev('return document.documentElement.scrollWidth <= innerWidth + 1');

// 📖 每日清單「英文閱讀」：連 ?daily=1 → 直接開今天這座島挑的那一篇（同一天同一篇）→ 全部答對 → 那一列打勾
async function reading() {
  let B = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'b'); return r && { href: r.href, done: r.done, n: r.n }`);
  assert(B && /english-reading\/index\.html\?daily=1$/.test(B.href) && !B.done, '每日清單：英文閱讀那一列連 ?daily=1、還沒打勾 ' + JSON.stringify(B));
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__GEPT_FAST = { wait: 50 };' });
  await go('/english-reading/index.html?daily=1');
  const a1 = await ev(`const s = ERPage.state(); return s && { id: s.art.id, lv: s.art.lv, n: s.items.length, art: !!document.getElementById('er-art') }`);
  assert(a1 && a1.art && a1.lv === 1, '?daily=1 直接打開今天那一篇（五六年級島、還沒讀過＝易那一級） ' + JSON.stringify(a1));
  await go('/english-reading/index.html?daily=1');
  const a2 = await ev('return ERPage.state().art.id');
  assert(a2 === a1.id, '同一天再進來＝同一篇 ' + a2);
  await shot('1180-reading-daily.png');
  await ev(`document.getElementById('er-start').click(); return 1`); await sleep(150);
  const fin = await ev(`for (let k = 0; k < 10; k++) { const R = ERPage.state(); if (R.g) break; const it = R.items[R.i], b = document.querySelector('#erq' + R.i + ' [data-qk="mc"][data-v="' + it.q.a + '"]'); if (!b) return 'no btn ' + R.i; b.click(); await new Promise(r => setTimeout(r, 120)); const nx = document.getElementById('er-nx'); if (nx) nx.click(); await new Promise(r => setTimeout(r, 120)); }
    const r = document.getElementById('er-result'); return r && r.getAttribute('data-pass')`);
  assert(fin === '1', '全部答對 → 完成這篇 ' + fin);
  await go('/index.html'); await sleep(200);
  B = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'b'); return r && { done: r.done, n: r.n }`);
  assert(B && B.done && B.n === 1, '每日清單：英文閱讀 1/1 打勾 ' + JSON.stringify(B));
  await hash('#home'); await sleep(1500);
  const H = await ev(`const r = document.querySelector('#assist .td-r[data-key="b"]'), l = document.querySelector('#assist .td-r[data-key="L"]'); return r && { cls: r.className, near: !!l && (l.nextElementSibling === r || r.nextElementSibling === l) }`);
  assert(H && /done/.test(H.cls) && H.near, '🎯 今天要做的：英文閱讀 ✅、跟英文聽力排在一起 ' + JSON.stringify(H));
  await go('/english-reading/index.html?daily=1');
  assert((await ev('return ERPage.state().art.id')) === a1.id, '今天讀完了，再點清單還是同一篇');
  await go('/index.html');
}

async function island(grade, re, name) {
  await ev(`const b = document.querySelector('#nb-grade [data-grade="${grade}"]'); if (b) b.click(); return 1`); await sleep(300);
  await hash('#s/english/practice'); await sleep(200);
  assert(await ev(`return !!document.querySelector('a[href$="#listen"], [data-go="#listen"]')`), name + '：英文科頁有 🎧 英文聽力入口');
  await hash('#listen'); await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(200);
  const q = await ev(Q1);
  assert(q && /🎧/.test(q.type), name + '：#listen 開始後是聽力作答頁 ' + JSON.stringify(q && q.id));
  const ids = await ev(`const out = []; for (let i = 0; i < 20; i++) { const c = document.querySelector('.qcard'); if (!c) break; out.push(c.dataset.qid); document.querySelector('.opt').click(); const n = document.getElementById('next'); if (!n) break; if (/看結果/.test(n.textContent)) break; n.click(); } return out`);
  const tb = ids.filter(x => /^tb:/.test(x));
  assert(ids.length === 20 && tb.length === 12 && tb.every(x => re.test(x)), name + '：20 題、課本題 12 題都是這一年級的單元 ' + JSON.stringify(tb.slice(0, 3)));
  await go('/english-reading/index.html?daily=1');
  const a = await ev(`const s = ERPage.state(); return s && { id: s.art.id, g: EnReading.isJ(s.art) ? EnReading.jTerm(s.art.id).g : 'G5', term: EnReading.isJ(s.art) ? EnReading.jTerm(s.art.id).name : '' }`);
  assert(a && a.g === grade, name + '：每日閱讀挑的是這一年級的文章 ' + JSON.stringify(a));
  await go('/index.html');
}

// 🎯 家長設定聽力每天幾題（12-07a）：家長區「🎯 每日目標」select#dgL 10／20／30 → 每日清單、#listen 開始卡、出題數、結果頁、完成條件都照設定；20＝dg 不寫第 14 欄
async function goalSet() {
  // 在別頁清再整頁載入首頁：首頁只換 # 不會重載，記憶體裡前面幾段的 ke_log 會再寫回去
  await go('/terms.html'); await ev(`localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`);
  const setTo = async n => {
    // 家長密碼（這台本機的測試值，同 prodcheck 的走法；沒有登入票＝不跟帳號同步）：設定 1234 → 輸入 1234 打開家長區
    await go('/index.html#parent/goals'); await ev(`if (window.KSParentPin && !KSParentPin.isSet()) KSParentPin.set('1234', '1234'); KEApp.render(); return 1`); await sleep(300);
    await ev(`const p = document.getElementById('pgPin'); if (p) { p.value = '1234'; document.getElementById('pgGo').click(); } return 1`); await sleep(400);
    await ev(`document.querySelectorAll('details.pg').forEach(x => { x.open = true; }); document.getElementById('dgBox').open = true; return 1`);
    const r = await ev(`const s = document.getElementById('dgL'); if (!s) return null; const before = { v: s.value, opts: [...s.options].map(o => o.value).join() }; s.value = '${n}'; document.getElementById('dgSave').click(); await new Promise(r => setTimeout(r, 250));
      const dg = JSON.parse(localStorage.getItem('kids_daily_goal') || '{}'), k = Object.keys(dg).sort().pop(); return { before, row: dg[k], sum: document.querySelector('#dgBox summary').textContent, sel: document.getElementById('dgL').value }`);
    assert(r && r.before.opts === '10,20,30' && r.sel === String(n) && r.sum.includes('🎧 英文聽力 ' + n + ' 題') && (n === 20 ? r.row.split(',').length === 13 : r.row.endsWith(',' + n)), `家長區 🎯 每日目標：聽力選 ${n} 題、存起來（${n === 20 ? '20＝不寫第 14 欄' : 'dg 第 14 欄＝' + n}） ` + JSON.stringify(r));
    return r;
  };
  const r0 = await setTo(10);
  assert(r0.before.v === '20', '預設 20 題（select 一開始選 20）');
  await shot('1180-parent-listen-goal.png');
  let T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done }`);
  assert(T && T.goal === 10 && T.n === 0 && !T.done, '設 10：每日清單「🎧 英文聽力」0/10 ' + JSON.stringify(T));
  await hash('#listen');
  const card = await ev(`return { h: document.querySelector('#app h2').textContent, rules: document.querySelector('#app .rules').textContent, n: document.getElementById('lnN').textContent }`);
  assert(/每天 10 題/.test(card.h) && /選正確的圖：4 題/.test(card.rules) && /判斷對錯：3 題（1 篇/.test(card.rules) && /選正確的資料：3 題/.test(card.rules) && /0 \/ 10/.test(card.n), '#listen 開始卡：每天 10 題（4＋3＋3）、0 / 10 ' + JSON.stringify(card));
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(150);
  const R = await ev(`const out = []; for (let i = 0; i < 40; i++) { const c = document.querySelector('.qcard'); if (!c) break; out.push({ id: c.dataset.qid, count: (document.querySelector('.count') || {}).textContent }); document.querySelector('.opt').click(); const n = document.getElementById('next'); if (/看結果/.test(n.textContent)) { n.click(); break; } n.click(); } return { out, res: (document.getElementById('lnDone') || {}).textContent }`);
  const k = kindsOf(R.out);
  assert(R.out.length === 10 && k.w === 4 && k.s === 3 && k.q === 3 && /10 \/ 10/.test(R.res) && /✅/.test(R.res), '設 10：出 10 題（4 選圖＋3 對錯＋3 選資料）、結果頁 10 / 10 ✅ ' + JSON.stringify(k) + ' ' + R.res);
  T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done }`);
  assert(T && T.n === 10 && T.done, '設 10：做完 10 題，每日清單打勾 ' + JSON.stringify(T));
  await setTo(30);
  T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done, left: r.left }`);
  assert(T && T.goal === 30 && T.n === 10 && !T.done && T.left === 20, '改 30：同一天清單變 10/30、還差 20 ' + JSON.stringify(T));
  await hash('#listen');
  const c30 = await ev(`return { h: document.querySelector('#app h2').textContent, rules: document.querySelector('#app .rules').textContent, n: document.getElementById('lnN').textContent, btn: document.getElementById('lnGo').textContent }`);
  assert(/每天 30 題/.test(c30.h) && /選正確的圖：12 題/.test(c30.rules) && /判斷對錯：9 題（3 篇/.test(c30.rules) && /選正確的資料：9 題/.test(c30.rules) && /10 \/ 30/.test(c30.n) && /還有 20 題/.test(c30.btn), '#listen 開始卡：每天 30 題（12＋9＋9）、10 / 30、繼續（還有 20 題） ' + JSON.stringify(c30));
  await setTo(20);
  T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done }`);
  assert(T && T.goal === 20 && T.n === 10 && !T.done, '改回 20：10/20 ' + JSON.stringify(T));
  await size(375, 812); await setTo(10); assert(await noHScroll(), '375 家長區 🎯 每日目標：聽力選單不左右捲'); await ev(`document.getElementById('dgL').scrollIntoView({ block: 'center' }); return 1`); await shot('375-parent-listen-goal.png'); await size(1180, 820);
}

const kindsOf = l => ({ w: l.filter(x => /:hd:/.test(x.id)).length, s: l.filter(x => /:ht:/.test(x.id)).length, q: l.filter(x => /:hi:/.test(x.id)).length });
const SEED = `localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`;
const KEY = `const key = {}; Object.keys(LISTEN_EXAM).forEach(u => { const b = KidsListen.examOf(u, LISTEN_EXAM[u]); ['d', 't', 'i'].forEach(k => b[k].flat().forEach(x => { key[x.id] = x; })); });`;
let FIRST = '';
// 從每日清單點「🎧 英文聽力」→ 開始 → 做完 20 題（第 2、10、16 題故意答錯）→ 結果頁 → 每日清單打勾
async function exam(w, h) {
  const tag = w + ' 寬：';
  await size(w, h); await go('/terms.html'); await ev(SEED); await go('/index.html#s/english/practice'); await hash('#home'); await sleep(1500);   // 先進別頁：假的登入（HOOK）掛上去以後，首頁才畫得出每日清單
  const row = await ev(`const r = document.querySelector('#assist .td-r[data-key="L"]'), a = r && (r.matches('a,button') ? r : r.querySelector('a,button')); if (!a) return r && r.outerHTML.slice(0, 300); a.click(); return 'ok'`);
  await sleep(400); assert(row === 'ok' && (await ev('return location.hash')) === '#listen', tag + '從每日清單點進 #listen ' + row);
  await ev(HOOK);
  const card = await ev(`return { n: document.getElementById('lnN').textContent, btn: document.getElementById('lnGo').textContent, rules: document.querySelector('#app .rules').textContent }`);
  assert(/0 \/ 20/.test(card.n) && /開始/.test(card.btn) && /選正確的圖：8 題/.test(card.rules) && /判斷對錯：6 題（2 篇/.test(card.rules) && /選正確的資料：6 題/.test(card.rules) && !/聽單字/.test(card.rules), tag + '開始頁 8＋6＋6、0 / 20 ' + JSON.stringify(card.n));
  assert(await noHScroll(), tag + '開始頁不左右捲'); await shot(w + '-1-開始頁.png');
  await ev(`__said.length = 0; __pit.length = 0; document.getElementById('lnGo').click(); return 1`); await sleep(5500);
  const R = [];
  for (let i = 0; i < 20; i++) {
    const q = await ev(KEY + `const c = document.querySelector('.qcard'), x = key[c.dataset.qid]; return { id: c.dataset.qid, k: x && x.k, no: x && x.no, ans: x && x.ans, lines: x && x.s.map(l => l[1]), kind: c.querySelector('.qtype').textContent, text: document.querySelector('#app').innerText, opts: [...document.querySelectorAll('.opt')].map(b => b.dataset.v), oh: Math.min(...[...document.querySelectorAll('.opt')].map(b => b.getBoundingClientRect().height)), clip: [...document.querySelectorAll('.opt')].some(b => b.scrollWidth > b.clientWidth + 1), count: document.querySelector('.count').textContent, said: __said.slice(), pit: __pit.slice(), ty: document.querySelector('.prompt').className }`);
    if (!q.k) throw new Error(tag + '第 ' + (i + 1) + ' 題不是新題型 ' + JSON.stringify(q));
    if (q.lines.some(l => q.text.includes(l))) throw new Error(tag + q.id + ' 答題前就看得到念稿');
    if (!(await noHScroll()) || q.oh < 44 || q.clip) throw new Error(tag + q.id + ' 版面：左右捲、選項太小或字被切掉 ' + JSON.stringify([q.oh, q.clip]));
    if (!q.count.includes(`第 ${i + 1} / 20 題`)) throw new Error(tag + '題數 ' + q.count);
    if (i === 0) { FIRST = q.id; assert(q.said.join('|') === q.lines.concat(q.lines).join('|') && new Set(q.pit.slice(0, q.lines.length)).size === 2, tag + '第 1 題自動念 2 次、一男聲一女聲 ' + JSON.stringify(q.said));
      const n = await ev(`document.getElementById('play').click(); await new Promise(r => setTimeout(r, 1500)); document.getElementById('slow').click(); await new Promise(r => setTimeout(r, 1500)); return __said.length`); assert(n === q.lines.length * 4, tag + '🔊、🐢 各再念一次 ' + n); }
    if (q.k === 't' && q.no > 1 && (q.said.length || !/想再聽就按/.test(q.text))) throw new Error(tag + q.id + ' 同一篇第 2、3 句不該自動重念 ' + q.said.length);
    if (q.k === 't' && q.no === 1 && !q.said.length) throw new Error(tag + q.id + ' 新的一篇要自動念');
    const name = { 0: '2-選圖_作答前', 8: '4-短文_作答前', 9: '4-短文第2句_作答前', 14: '6-選資料_作答前' }[i]; if (name) await shot(w + '-' + name + '.png');
    const no = [1, 9, 15].includes(i), pick = no ? q.opts.find(o => o !== q.ans) : q.ans;
    const f = await ev(`[...document.querySelectorAll('.opt')].find(b => b.dataset.v === ${JSON.stringify(pick)}).click(); const fb = document.querySelector('#fb .fb'); return { ok: fb.classList.contains('ok'), txt: fb.innerText }`), more = q.k === 't' && q.no < 3;
    if (f.ok === no || (more ? /聽力文字稿/.test(f.txt) || !/3 句都答完再看/.test(f.txt) : !q.lines.every(l => f.txt.includes(l)) || !/聽力文字稿/.test(f.txt)) || !/💡/.test(f.txt) || no !== f.txt.includes('正確答案：' + q.ans) || /不算今天的題數/.test(f.txt)) throw new Error(tag + q.id + ' 答完的說明不對 ' + f.txt);
    R.push({ id: q.id, k: q.k, ok: f.ok });
    const fn = { 0: '3-選圖_答對', 1: '3-選圖_答錯', 8: '5-短文_答對', 9: '5-短文_答錯', 10: '5-短文第3句_答對_看念稿', 14: '7-選資料_答對', 15: '7-選資料_答錯' }[i];
    if (fn) { await sleep(500); await ev(`document.querySelector('#fb').scrollIntoView({ block: 'end' }); return 1`); await sleep(150); if (!(await noHScroll())) throw new Error(tag + q.id + ' 說明左右捲'); await shot(w + '-' + fn + '.png'); }
    await ev(`__said.length = 0; __pit.length = 0; document.getElementById('next').click(); return 1`); await sleep(120);
  }
  const k = kindsOf(R); assert(k.w === 8 && k.s === 6 && k.q === 6 && R.map(x => x.k).join('') === 'd'.repeat(8) + 't'.repeat(6) + 'i'.repeat(6), tag + '20 題做完：選圖 8、對錯 6、選資料 6，答前看不到念稿、答後有念稿＋中文＋為什麼 ' + JSON.stringify(k));
  const S = await ev(`const log = JSON.parse(localStorage.getItem('ke_log') || '[]'), t = KidsDaily.today(), L = t.rows.find(x => x.key === 'L'), e = t.rows.find(x => x.key === 'e');
    return { hear: log.filter(e => e.y === 'hear').length, a: [...new Set(log.map(e => e.a))].sort().join(''), keys: [...new Set(log.flatMap(e => Object.keys(e)))].sort().join(), m: Object.keys(JSON.parse(localStorage.getItem('ke_mistakes') || '{}')).length, L: [L.n, L.done], e: e && e.n, hash: location.hash, res: document.getElementById('lnDone').textContent, score: document.querySelector('.score').textContent }`);
  assert(S.hash === '#result' && /20 \/ 20/.test(S.res) && /✅/.test(S.res) && S.score === '17 / 20', tag + '結果頁 17 / 20、今天的聽力 20 / 20 ✅ ' + S.res);
  assert(S.hear === 20 && S.keys === 'a,id,k,m,ok,r,t,y' && /^[ABCD]+$/.test(S.a) && S.m === 0, tag + 'ke_log 20 筆、欄位照舊、a 只記選第幾個、不進錯題本 ' + JSON.stringify(S));
  assert(S.L[0] === 20 && S.L[1] && !S.e, tag + '每日清單：英文聽力 20/20 打勾、英文 30 題不算聽力（' + S.e + '） ');
  assert(await noHScroll(), tag + '結果頁不左右捲'); await ev('scrollTo(0, 0); return 1'); await shot(w + '-8-結果頁.png');
  await ev(`document.getElementById('redo').click(); return 1`); await sleep(200);
  const rd = await ev(`return [document.querySelector('.qcard').dataset.qid, document.querySelector('.count').textContent]`); assert(rd[0] === R[1].id && /第 1 \/ 3 題/.test(rd[1]), tag + '練答錯的題目：剛剛錯的 3 題 ' + rd);
  await hash('#home'); await sleep(1500);
  const A = await ev(`const r = document.querySelector('#assist .td-r[data-key="L"]'); r.scrollIntoView({ block: 'center' }); return { cls: r.className, txt: r.textContent }`);
  assert(/done/.test(A.cls) && /✅/.test(A.txt), tag + '🎯 今天要做的：英文聽力 ✅ ' + JSON.stringify(A)); await shot(w + '-9-每日清單打勾.png');
}
// 整個題庫（不只今天那 20 題）在 375 寬都畫得出來：不左右捲、字不切掉、點正確答案判對
async function every() {
  await size(375, 812); await go('/terms.html'); await ev(SEED); await go('/index.html#listen');
  const r = await ev(KEY + `const l = Object.values(key); KidsListen.examSet = () => l; KEApp.render(); document.getElementById('lnGo').click(); const bad = [], one = [];
    for (let i = 0; i < l.length; i++) { const x = l[i], o = [...document.querySelectorAll('.opt')], c = document.querySelector('.qcard'); if (c.dataset.qid !== x.id) { bad.push('order ' + x.id); break; }
      if (document.documentElement.scrollWidth > innerWidth + 1 || o.some(b => b.scrollWidth > b.clientWidth + 1 || b.getBoundingClientRect().height < 44)) bad.push('版面 ' + x.id); if (document.querySelector('.opts.one')) one.push(x.id);
      o.find(b => b.dataset.v === x.ans).click(); if (!document.querySelector('#fb .fb.ok')) bad.push('判錯 ' + x.id); if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('說明左右捲 ' + x.id); if (i < l.length - 1) document.getElementById('next').click(); }
    return { n: l.length, bad, one }`);
  assert(!r.bad.length && r.n >= 100, '整個題庫 ' + r.n + ' 題在 375 寬：版面、判對都正常；一欄排的 ' + r.one.length + ' 題 ' + r.bad);
  await go('/terms.html'); await go('/index.html#listen'); await ev(KEY + `KidsListen.examSet = () => [key['${r.one[0]}']]; KEApp.render(); document.getElementById('lnGo').click(); return 1`); await sleep(200); await shot('375-2-選圖_兩個人一組.png');
}
// 題庫進聽力頁才載
const CARD = `const w = document.getElementById('lnWait'), f = document.getElementById('lnFail'), g = document.getElementById('lnGo'); return { on: !!g && !g.disabled, wait: w && w.textContent, fail: !!f, lx: /選正確的圖/.test(document.querySelector('#app .rules').textContent), n: document.getElementById('lnN').textContent, btn: g && g.textContent }`;
const until = async (f, ms, m) => { for (const t = Date.now(); Date.now() - t < ms; await sleep(100)) { const r = await f(); if (r) return r; } throw new Error('等不到：' + m); };
const ready = ms => until(async () => { const c = await ev(CARD); return c.on && c; }, ms || 3000, '可以開始');
const start = async () => { await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(150); };
// 做 n 題（都點第一個選項）；回傳題號、第一題的「第幾題」
const doN = n => ev(`const ids = [], f = document.querySelector('.count').textContent; let res = ''; for (let i = 0; i < ${n}; i++) { ids.push(document.querySelector('.qcard').dataset.qid); document.querySelector('.opt').click(); const n = document.getElementById('next'), z = /看結果/.test(n.textContent); n.click(); if (z) { res = document.getElementById('lnDone').textContent; break; } } return { ids, f, res }`);
const isNew = id => /^tb:hanlin-[^:]+:h[dti]:/.test(id);
async function fresh(url, extra) { await go('/terms.html'); await ev(SEED.replace('return 1', '') + (extra || '') + 'return 1'); BANK.asked.length = 0; await go(url); }
async function loading() {
  await size(375, 812); Object.assign(BANK, { units: [U3], bad: null, wait: 0 });
  // 1 平常不載；從各處進來都會載
  await fresh('/index.html#s/english/practice'); await hash('#home'); await sleep(800);
  assert(!BANK.asked.length, '首頁、英文科頁：沒有載聽力題庫');
  await ev(`document.querySelector('#assist .td-r[data-key="L"]').click(); return 1`); let c = await ready(); assert(c.lx && BANK.asked.join() === U3, '首頁每日清單點進來：載 U3、考卷題型');
  await start(); const q1 = (await ev(Q1)).id; assert(isNew(q1), '載好就能做 ' + q1);
  for (const [name, f] of [['直接開網址', () => fresh('/index.html#listen')], ['英文科頁點進來', async () => { await fresh('/index.html#s/english/practice'); await ev(`document.querySelector('a[href$="#listen"], [data-go="#listen"]').click(); return 1`); await sleep(300); }],
    ['錯題復習頁點每日清單的連結', async () => { await fresh('/mistakes.html'); await ev(`location.href = 'index.html#listen'; return 1`); await sleep(1500); await ev(HOOK); }],
    ['英文閱讀頁按上一頁回聽力', async () => { await fresh('/index.html#listen'); await go('/english-reading/index.html'); BANK.asked.length = 0; await ev('history.back(); return 1'); await sleep(1500); await ev(HOOK); }]]) {
    await f(); c = await ready(); await start(); const id = (await ev(Q1)).id; assert(c.lx && id === q1, name + '：考卷題型、同一天同一題 ' + id); }
  // 2 載不到（404）：說明＋舊題型；還沒開始做，網路好了再進來＝新題型
  BANK.bad = '*'; await fresh('/index.html#listen'); c = await ready(); assert(c.fail && !c.lx, '載不到：畫面有說明、改出舊題型、按得下去 ' + JSON.stringify(c)); await shot('375-10-載不到.png');
  BANK.bad = null; await hash('#s/english/practice'); await hash('#listen'); c = await ready(); assert(!c.fail && c.lx, '還沒開始做、網路好了再進來：考卷題型');
  // 3 載不到就開始做 → 網路好了也不換題，題數照接；重開網頁才換新題型、只補到 20 題
  BANK.bad = '*'; await fresh('/index.html#listen'); await ready(); await start(); let r = await doN(3); const old3 = r.ids; assert(!old3.some(isNew), '載不到：做 3 題舊題型');
  BANK.bad = null; await hash('#listen'); c = await ready(); assert(!c.lx && !c.wait && /3 \/ 20/.test(c.n) && /還有 17 題/.test(c.btn), '做到一半網路好了：還是同一組題、還有 17 題 ' + JSON.stringify(c));
  await start(); r = await doN(4); assert(/第 4 \/ 20/.test(r.f) && !r.ids.some(isNew) && !r.ids.some(x => old3.includes(x)), '繼續第 4 題，沒有重做、沒有換題型');
  await go('/terms.html'); await go('/index.html#listen'); c = await ready(); assert(c.lx && /7 \/ 20/.test(c.n), '重開網頁：考卷題型、7 / 20'); await start(); r = await doN(40); assert(/第 8 \/ 20/.test(r.f) && r.ids.length === 13 && r.ids.every(isNew) && /20 \/ 20/.test(r.res), '再 13 題就完成 ' + r.res);
  await ev(`document.getElementById('redo').click(); return 1`); await sleep(150); assert(isNew((await ev(Q1)).id), '練答錯的題目：剛剛那組');
  // 4 反過來：考卷題做了 5 題，重開後載不到 → 舊題型只補 15 題
  await fresh('/index.html#listen'); await ready(); await start(); await doN(5); BANK.bad = '*'; await go('/terms.html'); await go('/index.html#listen'); c = await ready(); assert(c.fail && /還有 15 題/.test(c.btn), '做 5 題後重開、載不到：還有 15 題'); await start();
  r = await doN(40); const wrong = await ev(`return document.getElementById('redo') ? 1 : 0`); assert(/第 6 \/ 20/.test(r.f) && r.ids.length === 15 && !r.ids.some(isNew) && /20 \/ 20/.test(r.res) && wrong, '補 15 題舊題型就完成 ' + r.res);
  await ev(`document.getElementById('redo').click(); return 1`); await sleep(150); assert(r.ids.includes((await ev(Q1)).id) && !/ 20 題/.test((await ev(Q1)).count), '練答錯的題目：剛剛錯的舊題');
  // 5 有點慢（4 秒）：先有畫面和「載入中」、3 秒後換說明，載到就能按
  Object.assign(BANK, { bad: null, wait: 4000 }); await fresh('/index.html#s/english/practice'); await hash('#listen'); c = await ev(CARD); assert(/載入中/.test(c.wait) && !c.on && c.lx, '慢：馬上有開始頁、寫載入中 ' + JSON.stringify(c)); await shot('375-11-載入中.png');
  await until(async () => /比較慢/.test((await ev(CARD)).wait || ''), 3500, '比較慢的說明'); c = await ready(3000); assert(c.lx && !c.wait && !c.fail, '慢：3 秒後說明網路慢、載到就能開始');
  // 6 很慢（13 秒）：10 秒改出舊題型；做到一半才載到，題目和題數不變。中間先離開再回來，前一次的等待不會提早判定載不到
  BANK.wait = 13000; await fresh('/index.html#s/english/practice'); await hash('#listen'); const t0 = Date.now(); await sleep(1500); await hash('#s/english/practice'); await sleep(300); assert(await ev(`const g = document.getElementById('lnGo'); return location.hash === '#s/english/practice' && !(g && g.offsetParent)`), '載入中可以離開'); await hash('#listen'); const t1 = Date.now();
  await until(async () => (await ev(CARD)).fail, 12000, '10 秒改舊題型'); const used = Date.now() - t1; assert(used > 9000 && used < 11500, '回來後重新等 10 秒（' + used + ' 毫秒）才改舊題型');
  await start(); r = await doN(2); const mid = await ev(Q1); await until(async () => ev(`return !!(window.LISTEN_EXAM || {})['${U3}']`), 8000, '題庫晚到'); await sleep(200); const now = await ev(Q1);
  assert(Date.now() - t0 > 12500 && now.id === mid.id && /第 3 \/ 20/.test(now.count) && !isNew(now.id), '做到一半題庫才到：同一題、第 3 / 20 題'); r = await doN(40); assert(r.ids.length === 18 && !r.ids.some(isNew) && /20 \/ 20/.test(r.res), '這一輪做完還是舊題型 20 題 ' + r.res);
  await hash('#listen'); c = await ready(); await start(); assert(!isNew((await ev(Q1)).id), '再聽一次＝同一組');
  // 7 兩個單元：只載學過的；其中一個載不到＝整組用舊題型
  const U4 = 'hanlin-5-u4', had = `localStorage.setItem('ke_log', JSON.stringify([{ t: Date.now() - 3 * 864e5, id: 'tb:${U4}:li:x', m: 'textbook', k: 'textbook:${U4}', y: 'tb-listen', ok: 1, a: 'x' }]));`;
  Object.assign(BANK, { wait: 0, units: [U3, U4, 'hanlin-6-u1'] }); await fresh('/index.html#listen', had); c = await ready(); assert(c.lx && BANK.asked.slice().sort().join() === [U3, U4].join(), '學到 U4：只載 U3、U4，不載 6-u1 ' + BANK.asked);
  await start(); r = await doN(40); assert(r.ids.length === 20 && new Set(r.ids.map(x => x.split(':')[1])).size === 2, '兩個單元混著出');
  BANK.bad = U4; await fresh('/index.html#listen', had); c = await ready(); assert(c.fail && !c.lx, '兩個單元少一個：用舊題型，不會只拿一個單元亂補');
  // 8 國一島不載
  BANK.bad = null; BANK.asked.length = 0; await ev(`document.querySelector('#nb-grade [data-grade="J1"]').click(); return 1`); await sleep(300); c = await ready(); assert(!c.lx && !c.fail && !BANK.asked.length, '在聽力頁換到國一島：馬上換成國一的題型、不載題庫');
  await ev(`document.querySelector('#nb-grade [data-grade="G5"]').click(); return 1`); await sleep(300); c = await ready(); assert(c.lx && BANK.asked.length >= 1, '換回五六年級島：重新載、考卷題型');
  for (let i = errors.length; i--;) if (/data\/listen\//.test(errors[i])) errors.splice(i, 1);   // 上面故意的 404
}
// 今天在舊版做了 7 題舊題型，換成新版：繼續第 8 題、再 13 題就完成
async function midday() {
  await go('/terms.html'); await ev(SEED.replace('return 1', '') + `localStorage.setItem('ke_log', JSON.stringify(['sun', 'moon', 'cat', 'dog', 'bus', 'pen', 'cup'].map((x, i) => ({ t: Date.now() - 60000 + i, id: 'w:' + x + ':en2zh', m: 'words', k: 'words:x', y: 'hear', ok: 1, a: 'x' })))); return 1`);
  await go('/index.html#listen');
  const c = await ev(`return document.getElementById('lnN').textContent + document.getElementById('lnGo').textContent`);
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(150);
  const r = await ev(`const f = document.querySelector('.count').textContent, ids = []; for (let i = 0; i < 40; i++) { ids.push(document.querySelector('.qcard').dataset.qid); document.querySelector('.opt').click(); const n = document.getElementById('next'), z = /看結果/.test(n.textContent); n.click(); if (z) break; } return { f, n: ids.length, res: document.getElementById('lnDone').textContent }`);
  assert(/7 \/ 20/.test(c) && /還有 13 題/.test(c) && /第 8 \/ 20 題/.test(r.f) && r.n === 13 && /20 \/ 20/.test(r.res), '做到一半換版：7 題舊題型＋13 題新題＝20 ' + JSON.stringify([c, r]));
}

async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK });
  await size(1180, 820);
  await go('/index.html'); await ev(`localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`);
  await go('/index.html#s/english/practice'); await sleep(200);
  const day = await ev('return KESyncMerge.ddDay(Date.now())');
  assert(day >= '261206', '頁面日期 ' + day + '（每日清單聽力列 12-06 起）');
  const entry = await ev(`const a = document.querySelector('a[href$="#listen"], [data-go="#listen"]'); return a && a.textContent`);
  assert(entry && /聽力/.test(entry) && /預設 20 題/.test(entry), '五六年級島英文科頁：🎧 英文聽力入口「' + entry + '」');
  // 每日清單：還沒做 → 有這一列、沒打勾
  let T = await ev(`const t = KidsDaily.today(), r = t.rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done, href: r.href, name: r.name }`);
  assert(T && T.goal === 20 && T.n === 0 && !T.done && /#listen/.test(T.href), '每日清單：有「🎧 英文聽力」0/20 ' + JSON.stringify(T));
  for (const [w, h] of [[375, 812], [820, 1180]]) await exam(w, h);
  await size(1180, 820);
  await reading();
  await go('/index.html#listen'); await sleep(200);
  const done = await ev(`return { n: document.getElementById('lnN').textContent, btn: document.getElementById('lnGo').textContent }`);
  assert(/20 \/ 20/.test(done.n) && /完成/.test(done.n) && /再聽一次/.test(done.btn), '再進 #listen：20 / 20 完成了、按鈕「再聽一次」 ' + JSON.stringify(done));
  // 同一天再進來＝同一組題（第 1 題一樣）
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(150);
  let q = await ev(Q1); assert(q.id === FIRST, '同一天再聽一次＝同一組（第 1 題 ' + q.id + '）');
  // 375：開始卡、作答頁不左右捲
  await size(375, 812); await hash('#listen'); await sleep(200);
  assert(await noHScroll(), '375 #listen 開始卡：不左右捲'); await shot('375-listen-card.png');
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(200);
  assert(await noHScroll(), '375 作答頁：不左右捲');
  const big = await ev(`const o = document.querySelector('.opt').getBoundingClientRect(), p = document.getElementById('play').getBoundingClientRect(); return { oh: o.height, ow: o.width, ph: p.height, fs: parseFloat(getComputedStyle(document.querySelector('.opt')).fontSize) }`);
  assert(big.oh >= 44 && big.ph >= 40 && big.fs >= 16, '375：選項、🔊 按鈕夠大（≥ 44px、字 ≥ 16px） ' + JSON.stringify(big));
  await shot('375-listen-q.png');
  await size(1180, 820);
  await midday(); await every(); await size(1180, 820); await go('/terms.html'); await ev(SEED); await go('/index.html');
  // 國一島、國二島
  await island('J1', /^tb:en-g7[ab]-/, '國一島');
  await island('J2', /^tb:en-g8[ab]-/, '國二島');
  await goalSet();
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'lnb-'));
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
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/net::ERR_(NAME|CONNECTION|INTERNET|ADDRESS)/.test(d.params.entry.text)) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await (process.argv[2] === 'load' ? loading() : main());
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'listen-browser FAILED' : 'listen-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID（/T＝連子行程）
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
