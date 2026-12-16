// test/j1-social-browser.js — 國一社會頁面 headless Chrome 實測（CDP；本機靜態伺服器；G7_SOCIAL_SPEC §10-2；S0）
// 範例單元 g7ag1（地理，repo 裡的範例檔）：冊列表 → 學（重點卡＋示範題）→ 練第 1 組（地圖點選題真的點）→ 考（故意錯 1 題：交卷前不顯示對錯、交卷後 93 分）
//   → kids_jh_so 的 done／q、錯題本 s7:<id>（p＝{ty:'s7', b:'七上', k:'g'}）→ 錯題重練 → 段考模擬（只勾一章：不記最高分）。
// 時間軸、題組：用 g7bh6 的位置放一份「測試用假資料」（伺服器直接回，不寫進 repo；會蓋過真的 g7bh6 只在這支測試裡）：
//   時間軸第 1 張真的拖、其餘用點的 → 全對；第 3 組題組材料框在 iPad 直放 820、橫放 1180、手機 375 都不左右捲、按鈕 ≥ 44px。
// 用法：node test/j1-social-browser.js；S7_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑；port 用 31000–31999。
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(__dirname, '..'), OUT = process.env.S7_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = 0, PH = +process.env.JS_PS || 0; let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
// 測試用假資料（不進 repo）：題目全是「測試」字樣，不是任何真的內容
const F = 'g7bh6', mc = (id, k) => ({ id: F + '-' + id, type: 'mc', q: '測試選擇題 ' + k, opts: ['正確選項', '錯誤一', '錯誤二', '錯誤三'], a: 0, why: '測試解說' });
const TL = { type: 'order', tl: true, q: '把測試事件照先後排好。', items: [{ t: '測試事件甲', y: '第一年' }, { t: '測試事件乙', y: '第二年' }, { t: '測試事件丙', y: '第三年' }, { t: '測試事件丁', y: '第四年' }], why: '測試解說' };
const FAKE = 'S7.add(' + JSON.stringify({ id: F, title: '測試單元',
  learn: [{ t: '測試一', p: '測試內容一' }, { t: '測試二', p: '測試內容二' }, { t: '測試三', p: '測試內容三' }, { t: '這章怎麼考', p: '測試示範', demo: Object.assign({}, TL) }],
  practice: [Object.assign({ id: F + '-p01' }, TL), { id: F + '-p02', type: 'match', q: '測試配對', pairs: [['左一', '右一'], ['左二', '右二'], ['左三', '右三']], why: '測試解說' }]
    .concat(Array.from({ length: 25 }, (_, i) => mc('p' + String(i + 3).padStart(2, '0'), i + 3)))
    .concat([{ set: 's1', mat: [{ src: '這是一段測試用的史料文字，' + '用來看材料框在窄螢幕上會不會撐破版面。'.repeat(6), from: '依測試資料改寫' }], qs: [mc('p28', 28), mc('p29', 29), mc('p30', 30)] }]),
  test: Array.from({ length: 15 }, (_, i) => mc('t' + String(i + 1).padStart(2, '0'), i + 1)), facts: ['虛構情境｜測試｜測試'] }) + ');';
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (p === '/social7/data/' + F + '.js') { res.writeHead(200, { 'Content-Type': TYPES['.js'], 'Cache-Control': 'no-store' }); return res.end(FAKE); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b);
  });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 60 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); await ev(LOGIN); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); }
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
const mouse = (type, x, y) => cdp('Input.dispatchMouseEvent', { type, x: Math.round(x), y: Math.round(y), button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
async function tap(x, y) { await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y); await sleep(60); }
async function at(sel) { const c = await ev(`const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`); if (!c) throw new Error('no ' + sel); return c; }
async function press(sel) { const c = await at(sel); await tap(c[0], c[1]); }
async function drag(from, to) {
  const a = await at(from), b = await ev(`const r = document.querySelector(${JSON.stringify(to)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`);
  await mouse('mousePressed', a[0], a[1]);
  for (let i = 1; i <= 8; i++) await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(a[0] + (b[0] - a[0]) * i / 8), y: Math.round(a[1] + (b[1] - a[1]) * i / 8), button: 'left', buttons: 1 });
  await mouse('mouseReleased', b[0], b[1]); await sleep(120);
}
const LOGIN = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;
const LAYOUT = `const bad = []; document.querySelectorAll('button, .btn').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && r.height < 43.5) bad.push((b.textContent || '').trim().slice(0, 12) + ' ' + Math.round(r.height)); });
  return { sw: document.documentElement.scrollWidth, iw: innerWidth, bad };`;
async function layout(tag) { const r = await ev(LAYOUT); assert(r.sw <= r.iw + 1 && !r.bad.length, tag + '：不左右捲、按鈕 ≥ 44px ' + JSON.stringify(r)); }
const SO = `JSON.parse(localStorage.getItem('kids_jh_so') || '{}')`;
const cur = () => ev(`const R = S7Page.run(), it = R.items[R.i]; return { i: R.i, n: R.items.length, id: it.q.id, type: it.q.type, tl: !!it.q.tl, a: it.q.a, set: !!it.set, done: !!it.done }`);
// 一輪答完：wrong＝要答錯的第幾題（0 起）；地圖點選題用真的點（號碼鈕＋確定），其餘走 S7Page.solve（同一條記錄路徑）
async function finishRound(wrong = -1, realTap = true) {
  for (let k = 0; k < 80; k++) {
    const c = await cur();
    if (c.type === 'tap' && realTap && c.i !== wrong) { await press(`[data-g="pin"][data-v="${c.a}"]`); await press('[data-g="ok"]'); }
    else await ev(`S7Page.solve(${c.i !== wrong}); return 1`);
    assert(await ev('return S7Page.run().items[S7Page.run().i].done'), '第 ' + (c.i + 1) + ' 題答完（' + c.type + '）');
    log.pop();
    if (c.i + 1 >= c.n) { await press('#s7-next'); return; }
    await ev('S7Page.next(); return 1');
  }
}

async function run() {
  await size(820, 1180); await go('/social7/unit.html?preview=1'); await ev(`localStorage.clear(); return 1`); await go('/social7/unit.html?preview=1');
  // 冊列表
  const L = await ev(`return { secs: [...document.querySelectorAll('.s7-sec summary b')].map(b => b.textContent), cards: document.querySelectorAll('.zr-card').length, mocks: document.querySelectorAll('.s7-mocks a').length, local: !!document.getElementById('s7-local'), jso: !!(window.KESyncMerge && KESyncMerge.JH_PARTS && KESyncMerge.JH_PARTS.jso && KESyncMerge.JH_PARTS.jso.on) }`);
  // 社會分區 jso 已開（syncmerge.js JH_PARTS.jso.on）→ s7.js localNote() 不再顯示「📱 進度只在這台」
  assert(L.secs.length === 6 && L.secs[0] === '📗 七上 地理' && L.cards === 37 && L.mocks === 6 && L.jso && !L.local, '冊列表（preview）：6 區、37 單元、6 份段考模擬、社會分區 jso 開著 → 不顯示「進度只在這台」 ' + JSON.stringify(L));
  await layout('820 冊列表'); await shot('820-list.png');
  await go('/social7/unit.html'); assert(await ev(`return !document.getElementById('s7-wip') && document.querySelectorAll('.s7-sec').length === 6 && document.querySelectorAll('.zr-card').length === 37`), '冊列表（正式）：catalog READY:true（上線包）→ 不用 preview 也列 6 區 37 單元');
  // g7ag1 📖 學
  await go('/social7/unit.html?u=g7ag1');
  const A = await ev(`return { cards: document.querySelectorAll('.s7-lc').length, n: S7Page.unit().learn.length, demo: !!document.querySelector('#s7-demo button'), tabs: document.querySelectorAll('.s7-tabs [role=tab]').length }`);
  assert(A.cards === A.n && A.demo && A.tabs === 3, 'g7ag1 學：重點卡全出、示範題可作答、三個分頁 ' + JSON.stringify(A));
  await layout('820 g7ag1 學'); await shot('820-g7ag1-learn.png');
  // ✏️ 練第 1 組（地圖點選真的點）
  await press('[data-s="tab"][data-v="prac"]'); await press('[data-s="go"][data-v="1"]');
  const P0 = await cur(); assert(P0.n === 10, '練習第 1 組 10 題');
  await layout('820 練習作答中');
  const taps = await ev(`return S7Page.run().items.filter(x => x.q.type === 'tap').length`); assert(taps >= 1, '第 1 組有地圖點選題（' + taps + ' 題，用號碼鈕真的點）');
  await finishRound(-1, true); await sleep(150);
  const P = await ev(`return { pct: document.getElementById('s7-result').dataset.pct, so: ${SO} }`);
  assert(P.pct === '100' && P.so.done.g7ag1p1 === 100 && Object.keys(P.so.q).filter(k => /^g7ag1-p/.test(k)).length >= 10, '第 1 組全對 → 100%、kids_jh_so done.g7ag1p1＝100、答對次數記在 q ' + JSON.stringify(P.so.done));
  // 📝 考：故意錯第 1 題
  await press('[data-s="tab"][data-v="test"]'); await press('[data-s="exam"]');
  assert((await cur()).n === 15, '單元測驗 15 題');
  await ev(`S7Page.solve(false); return 1`);
  const T1 = await ev(`return { fb: document.querySelector('#s7-fb .fb'), picked: !!document.querySelector('.s7-picked, .geo-opts'), next: document.getElementById('s7-next').textContent }`);
  assert(!T1.fb && /下一題/.test(T1.next), '測驗：答完不顯示對錯（交卷才看）');
  const wrongId = (await cur()).id;
  await ev('S7Page.next(); return 1'); await finishRound(-1, false); await sleep(150);
  const T = await ev(`return { pct: document.getElementById('s7-result').dataset.pct, score: document.getElementById('s7-score').textContent, wrong: document.querySelectorAll('.ri.no').length, so: ${SO}, mk: (JSON.parse(localStorage.getItem('kids_mistakes') || '{}').social || {}) }`);
  const mk = T.mk['s7:' + wrongId];
  assert(T.pct === '93' && T.score === '93 分' && T.wrong === 1 && T.so.done.g7ag1t === 93, '交卷 → 93 分、只列 1 題錯、kids_jh_so done.g7ag1t＝93 ' + JSON.stringify(T.so.done));
  assert(mk && mk.p && mk.p.ty === 's7' && mk.p.b === '七上' && mk.p.k === 'g', '錯題本：s7:' + wrongId + '、p＝{ty:s7, b:七上, k:g} ' + JSON.stringify(mk));
  assert(!/kids_s7/.test(await ev('return Object.keys(localStorage).join(" ")')), 'localStorage 沒有舊名 kids_s7');
  await shot('820-g7ag1-test-result.png');
  // 錯題重練
  await go('/social7/unit.html?mistakes=1');
  const M = await cur(); assert(M.id === wrongId && M.n >= 1, '錯題重練：出剛剛錯的那題 ' + M.id);
  await ev('S7Page.solve(true); return 1');
  assert(await ev(`return /答對了/.test(document.getElementById('s7-fb').textContent)`), '錯題重練：答完馬上看解說');
  // 段考模擬：只勾 g7ag1（不記最高分）
  await go('/social7/unit.html?mock=g7a1');
  const MO = await ev(`return document.querySelectorAll('input[name=s7u]').length`); assert(MO >= 6, '段考模擬：列出範圍各章可勾（' + MO + ' 章）');
  await layout('820 段考模擬設定');
  await ev(`document.querySelectorAll('input[name=s7u]').forEach(x => { x.checked = x.value === 'g7ag1'; }); return 1`);
  await press('#s7-mockgo'); for (let i = 0; i < 30 && !(await ev('return !!(window.S7Page && S7Page.run())')); i++) await sleep(100);
  const MK0 = await cur(); assert(MK0.n > 0 && MK0.n <= 45 && !(await ev('return S7Page.run().full')), '只勾一章：出 ' + MK0.n + ' 題、不是全範圍');
  await finishRound(-1, false); await sleep(150);
  assert(await ev(`return !!document.getElementById('s7-result') && !('g7aM1' in ${SO}.done)`), '自選範圍交卷：不記段考最高分');
  // 時間軸（假資料 g7bh6）：第 1 張真的拖，其餘點
  await go('/social7/unit.html?u=' + F + '&tab=prac'); await press('[data-s="go"][data-v="1"]');
  const C = await cur(); assert(C.type === 'order' && C.tl, '假資料第 1 題是時間軸排序');
  await layout('820 時間軸'); await shot('820-timeline.png');
  await drag('[data-tl-card="0"]', '[data-tl-slot="0"]');
  assert(await ev(`return !!document.querySelector('[data-tl-slot="0"] [data-tl-back]') && !document.querySelector('[data-tl-card="0"]')`), '時間軸：把卡片拖到第 1 格');
  for (const k of [1, 2, 3]) await press(`[data-tl-card="${k}"]`);
  await press('[data-tl-ok]'); await sleep(100);
  const TLR = await ev(`return { ok: document.querySelectorAll('.s7-slot.ok').length, years: document.querySelectorAll('.s7-year').length, fb: /答對了/.test(document.getElementById('s7-fb').textContent) }`);
  assert(TLR.ok === 4 && TLR.years === 4 && TLR.fb, '時間軸：照順序放好 → 4 格都對、顯示年代、答對 ' + JSON.stringify(TLR));
  await size(375, 812); await layout('375 時間軸（直排）'); await size(820, 1180);
  // 配對題真的點
  await press('#s7-next'); assert((await cur()).type === 'match', '第 2 題是配對');
  for (const l of [0, 1, 2]) { await press(`[data-qk="mL"][data-v="${l}"]`); await press(`[data-qk="mR"][data-v="${l}"]`); }
  await press('[data-qk="mCheck"]'); assert(await ev(`return /答對了/.test(document.getElementById('s7-fb').textContent)`), '配對：點左再點右 → 答對');
  // 題組材料框（第 3 組最後 3 題）
  await go('/social7/unit.html?u=' + F + '&tab=prac'); await press('[data-s="go"][data-v="3"]');
  for (let k = 0; k < 7; k++) { await ev('S7Page.solve(true); return 1'); await ev('S7Page.next(); return 1'); }
  const S = await cur(); assert(S.set && S.id === F + '-p28', '第 3 組第 8 題起是題組（材料框＋題目）');
  assert(await ev(`return !!document.querySelector('.s7-set .s7-setmat .s7-src') && /題組 1\\/3/.test(document.querySelector('.s7-setno').textContent)`), '題組：材料框有史料、標示題組 1/3');
  await layout('820 題組'); await shot('820-set.png');
  await size(1180, 820); const two = await ev(`const a = document.querySelector('.s7-setmat').getBoundingClientRect(), b = document.querySelector('.s7-setq').getBoundingClientRect(); return b.left > a.right - 1`);
  assert(two, '1180 橫放：題組材料在左、題目在右'); await layout('1180 題組'); await shot('1180-set.png');
  await size(375, 812); await layout('375 題組'); await size(820, 1180);
  // 製作中的單元（目錄有、資料檔還沒有）：找一個不存在的
  const wip = await ev(`const all = S7.units(S7_CATALOG).map(x => x.id); for (const id of all) { const r = await fetch('data/' + id + '.js', { method: 'HEAD' }); if (!r.ok) return id; } return ''`);
  if (wip) { await go('/social7/unit.html?u=' + wip); assert(await ev(`return !!document.getElementById('s7-wip')`), '還沒有資料檔的單元（' + wip + '）→ 製作中'); }
  else log.push('ok （37 章資料檔都在，略過「製作中」單元檢查）');
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 's7b-'));
  await new Promise(r => srv.listen(PH, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 300)); });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await run();
    assert(!errors.length, 'no JS exceptions ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'j1-social-browser FAILED' : 'j1-social-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // Windows：taskkill /T 關整棵樹
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
