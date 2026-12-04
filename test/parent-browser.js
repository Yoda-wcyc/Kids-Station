// test/parent-browser.js — 家長區（2026-12-02 新地圖第 4 階段）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰線上同步／會員後端）。
// 用法：node test/parent-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]
//   1. 沒設家長密碼 → 先設定；設好才看到 6 組（📊 這週報告 預設展開；2026-12-03 加 🎮 遊戲時間）
//   2. 📊 這週報告：kids_daily 現算 7 天長條、練習天數、連續天數、各科題數／答錯、英文學會了、跟前 7 天比
//   3. 每個舊功能都找得到、在對的組；改每日目標、單字範圍照舊會存
//   4. 375 寬（手機）全部展開沒有左右捲動；iPad 直向 820 也沒有
//   5. 鎖上、密碼錯、Enter 打開、離開再回來、重新整理都要重新輸入
//   6. 忘記密碼：這台登入的帳號 email＋密碼（memberLogin，不帶 token）確認 → 清家長密碼 → 重設；別的帳號、打錯都不行；沒登入請他先登入
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.PB_PS || 8911, PD = +process.env.PB_PD || 9451;
const ORIGIN = `http://127.0.0.1:${PS}`;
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
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
// 假登入（帳號 K001）；不同步：沒有同步碼，sync.js 不會連線
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  const SM = KESyncMerge, now = Date.now(), D = 864e5; let dd = {}; const add = (k, code, ok, n) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, 'iPad', now - k * D, code, ok); };
  add(0, 'e', true, 3); add(0, 'e', false, 1); add(1, 'm', true, 4); add(9, 'e', true, 6);
  localStorage.setItem('kids_daily', JSON.stringify(dd)); localStorage.setItem('ke_learned', JSON.stringify({ 'w:apple': { at: new Date(now).toISOString(), score: '5/5' } })); return 1`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
const OPEN_ALL = `document.querySelectorAll('details.pg, #pgMore').forEach(x => { x.open = true; }); return 1`;
const noScroll = () => ev(`return document.documentElement.scrollWidth <= innerWidth + 1`);
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(250); }

async function run() {
  await size(1180, 820);
  await go('/index.html'); await ev(SEED); await go('/index.html#parent'); await ev(HOOK); await ev(`KEApp.render(); return 1`);

  // ---- 1. 還沒設密碼：先引導設定，看不到任何一組 ----
  const g0 = await ev(`return { set: !!document.getElementById('pgPin1'), groups: document.querySelectorAll('details.pg').length, h: document.querySelector('#pgGate h2').textContent }`);
  assert(g0.set && g0.groups === 0 && /先設定家長密碼/.test(g0.h), '第一次進家長區：先設定家長密碼、6 組都看不到 ' + JSON.stringify(g0));
  const g1 = await ev(`pgPin1.value = '2468'; pgPin2.value = '1357'; pgSet.click(); return { msg: pgMsg.textContent, groups: document.querySelectorAll('details.pg').length }`);
  assert(/不一樣/.test(g1.msg) && g1.groups === 0, '兩次輸入不一樣 → 不打開 ' + JSON.stringify(g1));
  await ev(`pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); return 1`);
  const ids = await ev(`return [...document.querySelectorAll('details.pg')].map(d => d.id + ':' + d.open + ':' + d.querySelector('summary').textContent.trim())`);
  assert(ids.length === 6 && /^pg-report:true:📊 這週報告/.test(ids[0]) && /^pg-goals:false:🎯 每日目標/.test(ids[1]) && /^pg-gametime:false:🎮 遊戲時間/.test(ids[2]) && /^pg-scope:false:🔧 範圍與上鎖/.test(ids[3]) && /^pg-photo:false:📸 批改紀錄與點數 即將推出/.test(ids[4]) && /^pg-account:false:⚙️ 帳號/.test(ids[5]) && await ev(`return KSParentPin.verify('2468')`), '設好密碼 → 打開 6 組（這週報告預設展開，其他收合）' + JSON.stringify(ids));

  // ---- 2. 這週報告：kids_daily 現算 ----
  const r = await ev(`const w = document.getElementById('wkReport'); return { t: w.textContent, bars: [...document.querySelectorAll('#wkBars .day b')].map(b => +b.textContent), subj: [...document.querySelectorAll('#wkSubj tbody tr')].map(t => t.textContent) }`);
  assert(/練習了 2 天（再前 7 天是 1 天）/.test(r.t) && /已經連續練習 2 天/.test(r.t) && /一共做了 8 題，比再前 7 天多 2 題/.test(r.t) && /答錯 1 題/.test(r.t) && /英文學會了 1 個/.test(r.t), '這週報告白話句子 ' + r.t.slice(0, 200));
  assert(r.bars.length === 7 && r.bars[6] === 4 && r.bars[5] === 4 && r.subj.some(s => /^英文416$/.test(s)) && r.subj.some(s => /^數學400$/.test(s)), '每天做幾題長條、各科題數／答錯／前 7 天 ' + JSON.stringify(r));
  await shot('parent-landscape');

  // ---- 3. 每個舊功能都找得到，而且在對的組 ----
  await ev(OPEN_ALL);
  const where = await ev(`const G = sel => { const e = document.querySelector(sel); const p = e && e.closest('details.pg'); return p ? p.id : null; };
    const h2 = re => { const e = [...document.querySelectorAll('h2')].find(h => re.test(h.textContent)); const p = e && e.closest('details.pg'); return p ? p.id : null; };
    return { kas: G('#kas-parent'), weak: h2(/最需要加強的 5 個主題/), daily: G('#dailyCard'), dailyNoGoal: !document.querySelector('#dailyCard #dgBox'), enWeek: h2(/英文最近 7 天做題數/), tt: G('#tt'), lt: G('#lt'),
      goal: G('#dgBox'), goalOpen: document.getElementById('dgBox').open, scope: G('#wsc'), lock: G('#kl-parent'), soon: G('#pgSoon'), gt: G('#gtParent'), gtBody: (document.getElementById('gtBody') || {}).textContent,
      sync: G('.sync-card'), pin: G('.pin-card'), exp: G('#exp'), imp: G('#imp'), rst: G('#rst'), voice: G('input[name="accent"]'), tryv: G('#tryv'), speak: G('#spcard'),
      links: ['account.html', 'subscribe.html', 'terms.html', 'support.html'].map(h => G('#pgLinks a[href="' + h + '"]')) }`);
  const R = 'pg-report', A = 'pg-account';
  assert(where.kas === R && where.weak === R && where.daily === R && where.dailyNoGoal && where.enWeek === R && where.tt === R && where.lt === R, '📊 這週報告：本週學習摘要、最需要加強、每日紀錄、英文 7 天、各主題正確率、學會紀錄 ' + JSON.stringify(where));
  assert(where.goal === 'pg-goals' && where.goalOpen && where.scope === 'pg-scope' && where.lock === 'pg-scope' && where.soon === 'pg-photo' && where.gt === 'pg-gametime' && /遊戲時間|登入|網路/.test(where.gtBody), '🎯 改每日目標、🎮 遊戲時間卡、🔧 單字卡範圍＋已上鎖單元、📸 即將推出 ' + where.gtBody);
  assert([where.sync, where.pin, where.exp, where.imp, where.rst, where.voice, where.tryv, where.speak].concat(where.links).every(x => x === A), '⚙️ 帳號：同步、家長密碼、備份三鍵、語音、說說看、帳號／訂閱／條款／客服連結');
  // 舊行為：改目標存得進去、單字範圍改得到、表格可以排序
  const lv1 = await ev(`return (KE.island() === 'g5' ? '' : 'island ' + KE.island()) + ([...wsc.options].find(o => o.value === 'lv:1') || {}).textContent`);
  assert(lv1 === '只背等級 1（401 字）', '五六年級島的單字範圍有「只背等級 1（401 字）」: ' + lv1);
  const beh = await ev(`dgB.value = '0'; dgSave.click(); await new Promise(r => setTimeout(r, 200)); const dg = JSON.parse(localStorage.getItem('kids_daily_goal') || '{}'); const k = Object.keys(dg).sort().pop();
    wsc.value = 'lv:3'; wsc.dispatchEvent(new Event('change')); const sc = JSON.parse(localStorage.getItem('ke_settings') || '{}').wordScope;
    document.querySelector('#lt th').click(); return { dg: dg[k] && dg[k].split(',')[11], sc, groups: document.querySelectorAll('details.pg').length, goalsOpen: document.getElementById('pg-goals').open }`);
  assert(beh.dg === '0' && beh.sc === 'lv:3' && beh.groups === 6 && beh.goalsOpen, '改每日目標（英文閱讀 0）會存、重畫後還在家長區且那一組還開著；單字範圍改得到 ' + JSON.stringify(beh));
  await ev(`wsc.value = ''; wsc.dispatchEvent(new Event('change')); return 1`);

  // ---- 4. 375 寬（手機）沒有左右捲動：全部展開 ----
  await size(375, 812); await ev(OPEN_ALL);
  const sw = await ev(`return { sw: document.documentElement.scrollWidth, w: innerWidth, sel: document.getElementById('wsc').getBoundingClientRect().width }`);
  assert(sw.sw <= sw.w + 1 && sw.sel <= 375, '375 寬沒有左右捲動（單字卡範圍下拉不撐破）' + JSON.stringify(sw));
  await size(820, 1180); await ev(`document.querySelectorAll('details.pg, #pgMore').forEach((x, i) => { x.open = i === 0; }); window.scrollTo(0, 0); return 1`);
  assert(await noScroll(), 'iPad 直向 820 沒有左右捲動');
  await shot('parent-portrait');

  // ---- 5. 鎖上、離開再回來都要重新輸入 ----
  await ev(`pgLock.click(); return 1`);
  assert(await ev(`return !!document.getElementById('pgPin') && !document.querySelector('details.pg')`), '按「鎖上家長區」→ 回到輸入密碼');
  const bad = await ev(`pgPin.value = '1111'; pgGo.click(); return { msg: pgMsg.textContent, open: !!document.querySelector('details.pg') }`);
  assert(/不對/.test(bad.msg) && !bad.open, '密碼錯 → 打不開 ' + JSON.stringify(bad));
  await ev(`pgPin.value = '2468'; pgPin.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); return 1`);
  assert(await ev(`return document.querySelectorAll('details.pg').length === 6`), '密碼對（按 Enter）→ 打開');
  await ev(`location.hash = '#home'; await new Promise(r => setTimeout(r, 300)); location.hash = '#parent'; await new Promise(r => setTimeout(r, 300)); return 1`);
  assert(await ev(`return !!document.getElementById('pgPin')`), '離開家長區再回來 → 要重新輸入');
  await go('/index.html#parent'); await ev(HOOK); await ev(`KEApp.render(); return 1`);
  assert(await ev(`return !!document.getElementById('pgPin')`), '重新整理 → 要重新輸入');

  // ---- 6. 忘記密碼：用這台登入的帳號 email＋密碼確認 → 清掉家長密碼 → 重新設定；換別的帳號不行 ----
  const f0 = await ev(`return { email: pgEmail.value, kid: /不受影響/.test(pgForgot.textContent) }`);
  assert(f0.email === 'parent@example.com' && f0.kid, '忘記密碼：email 預先帶入、寫明小朋友練習不受影響');
  const other = await ev(`KidsAuth.api = (a, p) => Promise.resolve({ ok: true, token: ${JSON.stringify(jwt('K999'))}, _a: a }); pgAcct.value = 'pw12345'; pgReset.click(); await new Promise(r => setTimeout(r, 100)); return { msg: pgMsg2.textContent, set: KSParentPin.isSet() }`);
  assert(/不是這台登入的帳號/.test(other.msg) && other.set, '別的帳號的密碼 → 不能重設 ' + JSON.stringify(other));
  const wrong = await ev(`KidsAuth.api = () => Promise.reject(Object.assign(new Error('bad_credentials'), { code: 'bad_credentials' })); pgReset.click(); await new Promise(r => setTimeout(r, 100)); return { msg: pgMsg2.textContent, set: KSParentPin.isSet(), login: KidsAuth.isLoggedIn() }`);
  assert(/信箱或密碼不對/.test(wrong.msg) && wrong.set && wrong.login, '帳號密碼打錯 → 不能重設、也不會被登出 ' + JSON.stringify(wrong));
  const okR = await ev(`let sent = null; KidsAuth.api = (a, p) => { if (a === 'memberLogin') sent = [a, p.email, !!p.token]; return Promise.resolve({ ok: true, token: ${JSON.stringify(jwt('K001'))} }); }; pgReset.click(); await new Promise(r => setTimeout(r, 200));
    return { sent, set: KSParentPin.isSet(), setup: !!document.getElementById('pgPin1') }`);
  assert(okR.sent[0] === 'memberLogin' && okR.sent[1] === 'parent@example.com' && !okR.sent[2] && !okR.set && okR.setup, '同一個帳號確認 → 家長密碼清掉、回到設定新密碼 ' + JSON.stringify(okR));
  // 沒登入：只叫他先登入
  await ev(`KidsAuth.isLoggedIn = () => false; KSParentPin.set('2468', '2468'); KEApp.render(); return 1`);
  assert(await ev(`return !document.getElementById('pgReset') && /登入學習站帳號/.test(pgForgot.textContent)`), '沒登入 → 忘記密碼請他先登入');
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r));
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${PD}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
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
    console.log(log.join('\n') + '\nPASS parent-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
