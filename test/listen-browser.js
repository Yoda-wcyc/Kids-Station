// test/listen-browser.js — 🎧 英文聽力每日 20 題（12-06c）headless Chrome 實測（CDP；本機靜態伺服器；speechSynthesis 換成假的，記下念了什麼）。
// 日期：每日清單「🎧 英文聽力」12-07 起才列 → 今天早於 12-07 就把頁面時鐘往後撥到 12-07（addScriptToEvaluateOnNewDocument）。
// 五六年級島：英文科頁有入口 → #listen 開始卡 0/20 → 按開始：第 1 題自動念、題目先不顯示念的內容、🔊／🐢 → 做完 20 題（ke_log 20 筆 y＝hear、答錯的進錯題本）
//   → 結果頁 20/20 ✅ → 每日清單那一列打勾（KidsDaily.today＋🎯 今天要做的畫面）→ 再進 #listen 寫「完成了」。375 寬不左右捲。
// 國一島、國二島：#listen 出的課本題是那一個年級的單元。全程 JS 例外、console.error 0。
// 用法：node test/listen-browser.js；LN_SHOTS＝截圖資料夾；LN_PD 換 Chrome 除錯 port；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(__dirname, '..'), OUT = process.env.LN_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = +process.env.LN_PD || 0; let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
// 台北日期 → 早於 12-06（LN_FROM）就撥到 12-06 10:00（台北）
const tpDay = t => new Date(t + 8 * 3600e3).toISOString().slice(2, 10).replace(/-/g, '');
const OFF = tpDay(Date.now()) < '261206' ? Date.UTC(2026, 11, 6, 2) - Date.now() : 0;
const CLOCK = `(() => { const OFF = ${OFF}; if (!OFF) return; const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; }
  window.__said = window.__said || []; window.speechSynthesis && (speechSynthesis.speak = function (u) { __said.push(u.text); }); return 1`;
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
  assert(/每天 10 題/.test(card.h) && /聽單字 4 題/.test(card.rules) && /聽句子 3 題/.test(card.rules) && /聽問句 3 題/.test(card.rules) && /0 \/ 10/.test(card.n), '#listen 開始卡：每天 10 題（4＋3＋3）、0 / 10 ' + JSON.stringify(card));
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(150);
  const R = await ev(`const out = []; for (let i = 0; i < 40; i++) { const c = document.querySelector('.qcard'); if (!c) break; out.push({ id: c.dataset.qid, count: (document.querySelector('.count') || {}).textContent }); document.querySelector('.opt').click(); const n = document.getElementById('next'); if (/看結果/.test(n.textContent)) { n.click(); break; } n.click(); } return { out, res: (document.getElementById('lnDone') || {}).textContent }`);
  const k = { w: R.out.filter(x => /^w:/.test(x.id)).length, s: R.out.filter(x => /:li:/.test(x.id)).length, q: R.out.filter(x => /:ans:/.test(x.id)).length };
  assert(R.out.length === 10 && k.w === 4 && k.s === 3 && k.q === 3 && /10 \/ 10/.test(R.res) && /✅/.test(R.res), '設 10：出 10 題（4 聽單字＋3 聽句子＋3 聽問句）、結果頁 10 / 10 ✅ ' + JSON.stringify(k) + ' ' + R.res);
  T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done }`);
  assert(T && T.n === 10 && T.done, '設 10：做完 10 題，每日清單打勾 ' + JSON.stringify(T));
  await setTo(30);
  T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done, left: r.left }`);
  assert(T && T.goal === 30 && T.n === 10 && !T.done && T.left === 20, '改 30：同一天清單變 10/30、還差 20 ' + JSON.stringify(T));
  await hash('#listen');
  const c30 = await ev(`return { h: document.querySelector('#app h2').textContent, rules: document.querySelector('#app .rules').textContent, n: document.getElementById('lnN').textContent, btn: document.getElementById('lnGo').textContent }`);
  assert(/每天 30 題/.test(c30.h) && /聽單字 12 題/.test(c30.rules) && /聽句子 9 題/.test(c30.rules) && /聽問句 9 題/.test(c30.rules) && /10 \/ 30/.test(c30.n) && /還有 20 題/.test(c30.btn), '#listen 開始卡：每天 30 題（12＋9＋9）、10 / 30、繼續（還有 20 題） ' + JSON.stringify(c30));
  await setTo(20);
  T = await ev(`const r = KidsDaily.today().rows.find(x => x.key === 'L'); return r && { n: r.n, goal: r.goal, done: r.done }`);
  assert(T && T.goal === 20 && T.n === 10 && !T.done, '改回 20：10/20 ' + JSON.stringify(T));
  await size(375, 812); await setTo(10); assert(await noHScroll(), '375 家長區 🎯 每日目標：聽力選單不左右捲'); await ev(`document.getElementById('dgL').scrollIntoView({ block: 'center' }); return 1`); await shot('375-parent-listen-goal.png'); await size(1180, 820);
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
  // 開始卡
  await hash('#listen');
  const card = await ev(`return { n: (document.getElementById('lnN') || {}).textContent, btn: (document.getElementById('lnGo') || {}).textContent }`);
  assert(/0 \/ 20/.test(card.n) && /開始/.test(card.btn), '#listen 開始卡：今天做了 0 / 20、按鈕「開始」 ' + JSON.stringify(card));
  await shot('1180-listen-card.png');
  // 按開始（使用者手勢裡出聲）：第 1 題自動念、題目先不顯示
  await ev(`__said.length = 0; document.getElementById('lnGo').click(); return 1`); await sleep(150);
  let q = await ev(Q1);
  assert(q && q.type === '🎧 聽力' && q.play && q.slow && q.opts.length === 3 && /第 1 \/ 20 題/.test(q.count), '第 1 題：🎧 聽力、🔊 再聽一次、🐢 慢慢念、3 個選項、第 1 / 20 題 ' + JSON.stringify(q));
  const say = q.said[0];
  assert(q.said.length === 1 && say && q.prompt.indexOf(say) < 0 && !q.opts.includes(say), '按開始馬上念（手勢裡）、念的英文不顯示在題目和選項上「' + say + '」');
  await sleep(9000);
  q = await ev(Q1); assert(q.said.filter(s => s === say).length === 2, '自動念 2 次 ' + JSON.stringify(q.said));
  await ev(`document.getElementById('play').click(); return 1`); await sleep(100);
  await ev(`document.getElementById('slow').click(); return 1`); await sleep(100);
  q = await ev(Q1); assert(q.said.filter(s => s === say).length === 4, '🔊 重聽、🐢 慢慢念都會再念 ' + JSON.stringify(q.said));
  await shot('1180-listen-q1.png');
  // 做完 20 題：一律點第 1 個選項（會有對有錯）；答完才看到念了什麼
  const R = await ev(`const out = []; for (let i = 0; i < 20; i++) {
      const c = document.querySelector('.qcard'); if (!c) break; const id = c.dataset.qid; document.querySelector('.opt').click();
      const fb = document.querySelector('#fb .fb'), why = (document.querySelector('#fb .why') || {}).textContent || '';
      out.push({ id, ok: fb.classList.contains('ok'), why, right: (document.querySelector('.opt.right') || {}).textContent });
      const n = document.getElementById('next'); if (/看結果/.test(n.textContent)) { n.click(); break; } n.click(); } return out`);
  assert(R.length === 20 && R.every(x => /^💡 聽到的是：/.test(x.why) && x.right), '20 題做完，每題答完顯示「聽到的是：…」和正確答案 ' + JSON.stringify(R[0]));
  const kinds = { w: R.filter(x => /^w:.*:en2zh$/.test(x.id)).length, s: R.filter(x => /:li:/.test(x.id)).length, q: R.filter(x => /:ans:/.test(x.id)).length };
  assert(kinds.w === 8 && kinds.s === 6 && kinds.q === 6 && R.filter(x => /^tb:/.test(x.id)).every(x => /^tb:hanlin-/.test(x.id)), '8 聽單字＋6 聽句子＋6 聽問句、課本題都是翰林單元 ' + JSON.stringify(kinds));
  const S = await ev(`const log = JSON.parse(localStorage.getItem('ke_log') || '[]'), m = JSON.parse(localStorage.getItem('ke_mistakes') || '{}');
    return { hear: log.filter(e => e.y === 'hear').length, keys: [...new Set(log.flatMap(e => Object.keys(e)))].sort().join(), m: Object.keys(m), result: (document.getElementById('lnDone') || {}).textContent, hash: location.hash }`);
  const wrong = R.filter(x => !x.ok).map(x => x.id);
  assert(S.hear === 20 && S.keys === 'a,id,k,m,ok,r,t,y', 'ke_log 20 筆 y＝hear、欄位照舊（a,id,k,m,ok,r,t,y） ' + S.keys);
  assert(wrong.length > 0 && wrong.every(id => S.m.includes(id)), '答錯的 ' + wrong.length + ' 題都進英文錯題本（既有格式、同一個題號） ' + JSON.stringify(wrong.slice(0, 3)));
  assert(S.hash === '#result' && /20 \/ 20/.test(S.result) && /✅/.test(S.result), '結果頁：今天的聽力 20 / 20 ✅ 「' + S.result + '」');
  await shot('1180-listen-result.png');
  T = await ev(`const t = KidsDaily.today(), r = t.rows.find(x => x.key === 'L'); return r && { n: r.n, done: r.done }`);
  assert(T && T.n === 20 && T.done, '每日清單：🎧 英文聽力 20/20 打勾 ' + JSON.stringify(T));
  await hash('#home'); await sleep(1500);
  const A = await ev(`const r = document.querySelector('#assist .td-r[data-key="L"]'); return r && { cls: r.className, txt: r.textContent }`);
  assert(A && /done/.test(A.cls) && /✅/.test(A.txt) && /英文聽力/.test(A.txt), '🎯 今天要做的：英文聽力那一列 ✅ ' + JSON.stringify(A));
  await shot('1180-assist-listen-done.png');
  await reading();
  await go('/index.html#listen'); await sleep(200);
  const done = await ev(`return { n: document.getElementById('lnN').textContent, btn: document.getElementById('lnGo').textContent }`);
  assert(/20 \/ 20/.test(done.n) && /完成/.test(done.n) && /再聽一次/.test(done.btn), '再進 #listen：20 / 20 完成了、按鈕「再聽一次」 ' + JSON.stringify(done));
  // 同一天再進來＝同一組題（第 1 題一樣）
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(150);
  q = await ev(Q1); assert(q.id === R[0].id, '同一天再聽一次＝同一組（第 1 題 ' + q.id + '）');
  // 375：開始卡、作答頁不左右捲
  await size(375, 812); await hash('#listen'); await sleep(200);
  assert(await noHScroll(), '375 #listen 開始卡：不左右捲'); await shot('375-listen-card.png');
  await ev(`document.getElementById('lnGo').click(); return 1`); await sleep(200);
  assert(await noHScroll(), '375 作答頁：不左右捲');
  const big = await ev(`const o = document.querySelector('.opt').getBoundingClientRect(), p = document.getElementById('play').getBoundingClientRect(); return { oh: o.height, ow: o.width, ph: p.height, fs: parseFloat(getComputedStyle(document.querySelector('.opt')).fontSize) }`);
  assert(big.oh >= 44 && big.ph >= 40 && big.fs >= 16, '375：選項、🔊 按鈕夠大（≥ 44px、字 ≥ 16px） ' + JSON.stringify(big));
  await shot('375-listen-q.png');
  await size(1180, 820);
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
    await main();
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'listen-browser FAILED' : 'listen-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID（/T＝連子行程）
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
