// test/fin-daily-browser.js — 「財商做完了還說沒做」（12-08b）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// 財商 1 單元＝同一單元看完漫畫（最後一格按「看完了 ✓」）＋測驗 5 題對 4 題，標準不變；照孩子會走的路真的點：
//   A 只做題不看漫畫 → 單元頁「還差一步：看完漫畫」、清單／學習島「還要：看完漫畫」
//   B 看漫畫、測驗 3/5 → 單元頁「要對 4 題（這次對 3 題）」、清單「還要：測驗 5 題對 4 題才算」、入口直接開 📝 考
//   C 看漫畫＋及格 → 單元頁「✅ 這個單元完成了」、清單／學習島／家長頁打勾
//   D 重做做過 2 次的舊單元 → 一進來就說「不算今天的財商單元」、做完也說，給下一個單元的連結（以前什麼都沒說）
//   E 做過 1 次的單元不再被清單連回去（連下一個沒做過的）
//   F 做到一半登入過期：一半的進度留著（以前被清掉、漫畫要重看）
//   G 單元頁在 iframe 裡做：一樣算
// iPad 橫 1180×820（E 另拍直 820×1180）。用法：node test/fin-daily-browser.js [網站資料夾]；FD_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.FD_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.FD_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  const U = new URL(req.url, ORIGIN); let p = decodeURIComponent(U.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (p === '/__frame.html') { res.writeHead(200, { 'Content-Type': TYPES['.html'] }); return res.end('<!doctype html><meta charset="utf-8"><iframe id="tf" style="width:1100px;height:780px;border:0" src="' + (U.searchParams.get('src') || '').replace(/[^\w\/.?=&-]/g, '') + '"></iframe>'); }   // G：單元頁放進 iframe
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
// 頁面時鐘撥到 12-08 16:00（台北）
const AT = Date.UTC(2026, 11, 8, 8), CLOCK = `(() => { const OFF = ${AT} - Date.now(); const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `const fix = w => { if (w.KidsAuth) { w.KidsAuth.requireLogin = () => true; w.KidsAuth.startActivity = () => true; w.KidsAuth.configured = () => true; w.KidsAuth.isLoggedIn = () => true; } }; fix(window); const f = document.getElementById('tf'); if (f && f.contentWindow) fix(f.contentWindow); return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500); await ev(HOOK); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await sleep(150); };
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };   // 每一項都跑完再算
const SEED = extra => `localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); ${extra || ''}; return 1`;
const W = inFrame => inFrame ? `const w = document.getElementById('tf').contentWindow, d = w.document;` : `const w = window, d = document;`;
const txt = id => `((d.getElementById('${id}') || {}).textContent || '').replace(/\\s+/g, ' ').trim()`;
// 📖 學：漫畫一格一格按到最後一格「看完了 ✓」
async function comic(inFrame) {
  return ev(`${W(inFrame)} d.getElementById('tab-learn').click(); await new Promise(r => setTimeout(r, 1500));
    const f = d.querySelector('.fi-frame'); for (let i = 0; i < 40 && !(f.contentDocument && f.contentDocument.getElementById('cm-next')); i++) await new Promise(r => setTimeout(r, 150));
    const cd = f.contentDocument; let last = ''; for (let i = 0; i < 60; i++) { const b = cd.getElementById('cm-next'); last = b.textContent; b.click(); await new Promise(r => setTimeout(r, 120)); if (/看完了/.test(last)) break; }
    await new Promise(r => setTimeout(r, 400)); return { last, st: ${txt('fi-st')} }`);
}
// ✏️ 練／📝 考：前 nRight 題照正解答、其餘答錯（題型照資料檔：mc／tf／order／match／calc）
async function quiz(sec, nRight, inFrame) {
  await ev(`${W(inFrame)} d.getElementById('tab-${sec}').click(); const a = d.getElementById('${sec === 'exam' ? 'x-again' : 'p-again'}'); if (a) a.click(); return 1`); await sleep(500);   // 已經交過卷：按「再考一次」
  for (let k = 0; k < (sec === 'exam' ? 5 : 10); k++) {
    const r = await ev(`${W(inFrame)} const box = d.getElementById('${sec}'), U = w.FIN_DATA[w.FIN_U], t = (box.querySelector('.q-text') || {}).textContent;
      const q = U.${sec}.find(x => x.q === t); if (!q) return 'noq:' + t; const ok = ${k} < ${nRight};
      const click = (a, v) => box.querySelector('[data-qk="' + a + '"][data-v="' + v + '"]').click();
      if (q.type === 'mc') click('mc', ok ? q.a : (q.a + 1) % q.opts.length);
      else if (q.type === 'tf') click('tf', ok ? q.a : !q.a);
      else if (q.type === 'order') { const ix = q.items.map((_, i) => i); (ok ? ix : ix.reverse()).forEach(i => click('oPick', i)); box.querySelector('[data-qk="oCheck"]').click(); }
      else if (q.type === 'match') { q.pairs.forEach((_, l) => { click('mL', l); click('mR', ok ? l : l === 0 ? 1 : l === 1 ? 0 : l); }); box.querySelector('[data-qk="mCheck"]').click(); }
      else if (q.type === 'calc') { d.getElementById('fi-in').value = String(ok ? q.a : q.a + 1); box.querySelector('[data-fc]').click(); }
      return q.type`);
    if (/^noq/.test(r)) throw new Error(sec + ' 第 ' + (k + 1) + ' 題找不到 ' + r);
    await sleep(420);
    if (sec === 'prac') { await ev(`${W(inFrame)} const b = d.getElementById('p-next'); if (b) b.click(); return 1`); await sleep(420); }
  }
  return ev(`${W(inFrame)} return { res: d.getElementById('${sec}').querySelector('.card').textContent.replace(/\\s+/g, ' ').trim(), need: ${txt('fi-need')}, learn: !!d.getElementById('x-learn'), step: localStorage.getItem('kids_fin_step') }`);
}
// 首頁清單財商那一列（＝小助理）、學習島財商說明卡、家長頁今天那一行
async function views(tag, parent) {
  await go('/index.html#home'); await sleep(1600);
  const o = { home: await ev(`const r = document.querySelector('#assist .td-r[data-key="k"]'); return r ? { done: /\\bdone\\b/.test(r.className), txt: r.textContent.replace(/\\s+/g, ' ').trim(), href: r.getAttribute('href') } : null`) };
  await shot(tag + '-home');
  await go('/index.html#island/g5'); await sleep(1800);
  o.island = await ev(`const b = document.querySelector('.i3-lb[data-k="finance"]') || document.querySelector('.isl-lb[data-k="finance"]'); if (!b) return null; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 1200));
    const q = document.querySelector('.isl-quest'); return q && { done: q.classList.contains('done'), txt: q.textContent.replace(/\\s+/g, ' ').trim(), href: q.getAttribute('href') }`);
  if (parent) {
    await go('/index.html#parent/report'); await ev(`KEApp.render(); return 1`); await sleep(500);
    await ev(`if (window.pgPin1) { pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); } else if (window.pgPin) { pgPin.value = '2468'; pgGo.click(); } return 1`); await sleep(600);
    o.parent = await ev(`const c = document.querySelector('.dl-check'); return c ? c.textContent.trim() : null`);
  }
  return o;
}
const unit = async (href, inFrame) => { if (inFrame) { await go('/__frame.html?src=' + encodeURIComponent('/' + href)); await sleep(800); await ev(HOOK); } else await go('/' + href); };
const J = x => JSON.stringify(x);

async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await size(1180, 820);
  // A 只做題、不看漫畫（練習 10/10＋測驗 5/5）
  await go('/index.html'); await ev(SEED()); await unit('finance/unit.html?u=f1u1');
  const Ap = await quiz('prac', 10), A = await quiz('exam', 5); await shot('A-exam-no-comic');
  assert(/還差一步：看完 📖 學 的漫畫/.test(A.need) && A.learn, 'A 只做題：測驗結果寫「還差一步：看完漫畫」＋📖 去看漫畫 ' + J({ need: A.need, learn: A.learn }));
  const Av = await views('A');
  assert(Av.home && !Av.home.done && /還要：看完漫畫（最後一格按「看完了 ✓」）/.test(Av.home.txt) && Av.home.href === 'finance/unit.html?u=f1u1', 'A 清單財商那一列：沒打勾、「還要：看完漫畫」、連回 f1u1 ' + J(Av.home));
  assert(Av.island && !Av.island.done && /還要：看完漫畫/.test(Av.island.txt), 'A 學習島財商說明卡：「還要：看完漫畫」 ' + J(Av.island));
  // B 看漫畫、測驗 3/5
  await go('/index.html'); await ev(SEED()); await unit('finance/unit.html?u=f1u1');
  const Bc = await comic(); assert(/接著去 📝 考：5 題對 4 題/.test(Bc.st), 'B 漫畫看完：寫「接著去考，5 題對 4 題就完成」 ' + J(Bc));
  const B = await quiz('exam', 3); await shot('B-exam-fail');
  assert(/測驗 5 題要對 4 題，這個單元才算完成（這次對 3 題）/.test(B.need), 'B 不及格：寫要對 4 題、這次對 3 題 ' + J(B.need));
  const Bv = await views('B');
  assert(Bv.home && !Bv.home.done && /還要：測驗 5 題對 4 題才算/.test(Bv.home.txt) && Bv.home.href === 'finance/unit.html?u=f1u1&tab=exam', 'B 清單：「還要：測驗 5 題對 4 題才算」、直接開 📝 考 ' + J(Bv.home));
  // C 看漫畫＋及格 4/5（從清單點進去）
  await go('/index.html'); await ev(SEED()); await go('/index.html#home'); await sleep(1500);
  const C0 = await ev(`const r = document.querySelector('#assist .td-r[data-key="k"]'); return r && { href: r.getAttribute('href'), txt: r.textContent.replace(/\\s+/g, ' ').trim() }`);
  assert(C0 && C0.href === 'finance/unit.html?u=f1u1' && /還要：看完漫畫＋測驗 5 題對 4 題，才算 1 單元/.test(C0.txt), 'C 還沒開始：清單寫整個要做什麼 ' + J(C0));
  await unit(C0.href); await comic(); const C = await quiz('exam', 4); await shot('C-exam-pass');
  assert(/✅ 這個單元完成了！今天的「財商」算 1 單元/.test(C.res) && !C.need, 'C 及格：寫「✅ 這個單元完成了」 ' + J(C.res.slice(0, 120)));
  const Cv = await views('C', true);
  assert(Cv.home && Cv.home.done && Cv.island && Cv.island.done && /財商 ✓/.test(Cv.parent || ''), 'C 清單、學習島、家長頁都打勾 ' + J(Cv));
  // D 重做做過 2 次的 f1u1（學習島說明卡第一個活動固定是 f1u1）
  await go('/index.html'); await ev(SEED(`localStorage.setItem('kids_done', JSON.stringify({ n: { f1: '2' } }))`)); await unit('finance/unit.html?u=f1u1');
  const D0 = await ev(`const d = document; return ${txt('fi-old')}`);
  assert(/做過 2 次了.*不算今天的財商單元/.test(D0), 'D 一進舊單元就說不算 ' + J(D0));
  await comic(); const D = await quiz('exam', 5); await shot('D-exam-old-unit');
  const Dl = await ev(`return [...document.querySelectorAll('#exam a')].map(a => a.getAttribute('href'))`);
  assert(/不算今天的財商單元/.test(D.res) && Dl.indexOf('unit.html?u=f1u2') >= 0, 'D 舊單元做完：寫不算＋去做下一個 f1u2 ' + J({ res: D.res.slice(0, 160), Dl }));
  const Dv = await views('D');
  assert(Dv.home && !Dv.home.done && Dv.home.href === 'finance/unit.html?u=f1u2', 'D 標準不變：清單沒打勾、連到 f1u2 ' + J(Dv.home));
  // E f1u1 做過 1 次 → 清單連 f1u2（以前連回 f1u1）
  await go('/index.html'); await ev(SEED(`localStorage.setItem('kids_done', JSON.stringify({ n: { f1: '1' } }))`));
  const Ev = await views('E');
  assert(Ev.home && Ev.home.href === 'finance/unit.html?u=f1u2' && Ev.island && Ev.island.href === 'finance/unit.html?u=f1u2', 'E 做過 1 次的不再連回去：清單、學習島都連 f1u2 ' + J({ h: Ev.home.href, i: Ev.island.href }));
  await size(820, 1180); await go('/index.html#home'); await sleep(1500); await shot('E-home-portrait'); await size(1180, 820);
  // F 看完漫畫、交卷時登入過期 → 一半的進度留著；重新登入再及格一次就算
  await go('/index.html'); await ev(SEED()); await unit('finance/unit.html?u=f1u1'); await comic();
  await ev(`KidsAuth.isLoggedIn = () => false; return 1`); const F = await quiz('exam', 5);
  const Fs = JSON.parse(F.step || '{}');
  assert(/c/.test(Fs.f1u1 || '') && /p/.test(Fs.f1u1 || ''), 'F 登入過期：一半的進度（看完漫畫＋及格）留著 ' + J(Fs.f1u1));
  await ev(`KidsAuth.isLoggedIn = () => true; return 1`); const F2 = await quiz('exam', 5);
  assert(/✅ 這個單元完成了/.test(F2.res) && !JSON.parse(F2.step || '{}').f1u1, 'F 重新登入再及格：算進去、一半的進度清掉 ' + J(F2.res.slice(0, 80)));
  // G 單元頁在 iframe 裡做
  await go('/index.html'); await ev(SEED()); await unit('finance/unit.html?u=f1u2', true);
  await comic(true); const G2 = await quiz('exam', 5, true);
  const Gv = await views('G');
  assert(/✅ 這個單元完成了/.test(G2.res) && Gv.home && Gv.home.done, 'G iframe 裡做：一樣算 ' + J({ res: G2.res.slice(0, 60), home: Gv.home }));
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'fdb-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    const gone = e => { if (!/Invalid InterceptionId/.test(e.message)) errors.push('cdp: ' + e.message); };   // 請求已經不在（換頁／已處理）＝沒事；其他錯照報、讓測試失敗
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(gone); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(gone); }   // 外連一律擋
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'fin-daily-browser FAILED' : 'fin-daily-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
