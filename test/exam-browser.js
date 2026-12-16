// test/exam-browser.js — 📝 段考複習（12-10b）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// 五六年級島（375×812、1180×820 各一輪）：選範圍頁（科→冊→單元、🔒 家長鎖住預設不勾、國語語文能力、不破版）→ 勾 5 個單元（數學、英文、社會、自然、地理）20 題 →
//   作答（前一半照正解、後一半故意答錯）→ 交卷：分數、各單元答對率、最弱單元＋「去練這個單元 →」、寫清楚沒算進每日清單；錯題進錯題本（kids_mistakes／ke_mistakes）、kids_daily 沒動。
// 國一島：國文、數學、英文、社會、自然 七上七下；限時開著 → 時間到自動交卷，國文 jc:、國一社會 s7: 的錯題帶得出國一島。學習島頁首有「📝 段考複習」。
// 12-10e：額度用完（startActivity 回 false）不出題、後端說可以才出題，作答中 retry 晚到不重出題；國一負數題有 ± 鈕、按了打得出負號而且判對；
//   國一自然錯題帶 p.e；kids_exam_pick 壞掉（null／字串／數字）照樣開；作答中按「← 回學習站」先 confirm（取消＝留在原地、卷子還在）。
// 12-13 五年級國語「語文能力」（c5）：只勾國語 → 同一篇短文排在一起、短文在題目旁邊（375、768×1024 上下、1180×820 左右）→ 全錯交卷 → 去練連結只勾那個單元 →
//   錯題本（mistakes.html、首頁國語錯題庫）看得到題目、短文、正解、解說 → reading.html?mistakes=1 重練 3 次到畢業；國一國二島看不到。
// 用法：node test/exam-browser.js [網站資料夾]；EX_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.EX_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.EX_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 100 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(500); await ev(HOOK); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); };
async function shot(name) { if (!OUT) return; await ev('window.scrollTo(0,0); return 1'); const r = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };
const SEED = gv => `localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: '${gv}' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`;
const FIT = `return document.documentElement.scrollWidth <= innerWidth + 1`;
// 把勾選清空，只勾 keys（照畫面點：全選本科取消 → 勾單元）
const PICK = keys => `const sleep = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 20; i++) { const b = [...document.querySelectorAll('[data-allsubj]')].find(x => x.checked || x.indeterminate); if (!b) break; b.click(); await sleep(30); }
  for (const k of ${JSON.stringify(keys)}) { const b = document.querySelector('[data-k="' + k + '"]'); if (!b) return 'no ' + k; b.click(); await sleep(30); }
  return [...document.querySelectorAll('[data-k]')].filter(x => x.checked).map(x => x.dataset.k).join()`;
// 作答：前 nOk 題照正解、其他答錯（選擇題點按鈕、填答題打字），最後交卷
const ANSWER = nOk => `const sleep = ms => new Promise(r => setTimeout(r, ms)), EX = KidsExam, P = EX._ui.paper, n = P.qs.length;
  for (let i = 0; i < n; i++) {
    const q = P.qs[i], good = i < ${nOk};
    if (q.type === 'mc') { const right = q.ord.indexOf(q.kind === 'math' ? q.raw.a : q.kind === 'english' ? q.raw.options.indexOf(q.raw.answer) : q.a); document.querySelectorAll('.ex-opt')[good ? right : (right + 1) % q.opts.length].click(); }
    else if (q.type === 'frac') { const H = MG.H, r = H.R(q.raw.a); const v = good ? (r[1] === 1 ? { w: r[0] } : q.raw.mixed && r[0] > r[1] ? { w: Math.floor(r[0] / r[1]), n: r[0] % r[1], d: r[1] } : { n: r[0], d: r[1] }) : { n: 1, d: 997 }; ['w', 'n', 'd'].forEach(k => { const x = document.querySelector('[data-f="' + k + '"]'); if (x) x.value = v[k] == null ? '' : v[k]; }); }
    else { const x = document.querySelector('#ex-v'); x.value = good ? (q.type === 'num' ? (MG.H.toDec(q.raw.a) || q.raw.a[0] + '/' + q.raw.a[1]) : q.raw.answer) : 'zzz999'; }
    await sleep(20);
    const nx = document.querySelector('#ex-next'); if (nx) nx.click(); await sleep(20);
  }
  await sleep(650); document.querySelector('#ex-sub').click(); await sleep(250);   // 剛換題 0.6 秒內不收交卷
  return { done: P.done, right: P.S && P.S.right, total: P.S && P.S.total, wrong: P.res.filter(r => !r.ok).map(r => r.q.id), keys: P.qs.map(q => q.key) }`;
const RESULT = `const t = document.querySelector('#ex-app').innerText; return { t, weak: [...document.querySelectorAll('.ex-wr a')].map(a => a.getAttribute('href')), rows: document.querySelectorAll('.ex-t tbody tr').length }`;
const BOOK = `const a = JSON.parse(localStorage.getItem('kids_mistakes') || '{}'), e = JSON.parse(localStorage.getItem('ke_mistakes') || '{}'); return { km: Object.keys(a).flatMap(s => Object.keys(a[s]).map(k => s + '|' + k)), ke: Object.keys(e), daily: localStorage.getItem('kids_daily'), done: localStorage.getItem('kids_done') }`;

// 12-13 修正：交卷確認、題號列、接著寫、成績頁返回、你的答案、固定按鈕、只選五上、全選跳過鎖住的、題數不足、Enter 換題
async function fixes1213() {
  const wait = async () => { for (let i = 0; i < 100 && !(await ev('return !!(window.KidsExam && KidsExam._ui && KidsExam._ui.paper)')); i++) await sleep(200); };
  const tap = s => ev(`const b = document.querySelector(${JSON.stringify(s)}); if (!b) return 0; b.click(); return 1`);
  const load = async () => { await sleep(1200); for (let i = 0; i < 100 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await ev(HOOK); };
  const start = async (keys, n) => { await go('/exam.html'); await ev(`sessionStorage.clear(); return 1`); await go('/exam.html'); await ev(PICK(keys)); await tap(`input[name="exn"][value="${n}"]`); await tap('#ex-go'); await wait(); };
  await size(375, 812); await go('/exam.html?fx'); await ev(`sessionStorage.clear(); ` + SEED('G5'));
  await ev(`localStorage.setItem('kids_done', JSON.stringify(KidsLock.setV({}, 'mg:g5a2', 2))); return 1`); await go('/exam.html');
  // 選範圍
  const bar = await ev(`const r = document.querySelector('#ex-go').getBoundingClientRect(); window.scrollTo(0, 1e6); await new Promise(r => setTimeout(r, 100)); const c = document.querySelector('.ex-cfg').getBoundingClientRect(), g = document.querySelector('.ex-gobar').getBoundingClientRect(); window.scrollTo(0, 0); return { in: r.top >= 0 && r.bottom <= innerHeight, clear: c.bottom <= g.top + 1 }`);
  assert(bar.in && bar.clear, '375：開始出題固定在畫面下方、捲到底不擋內容 ' + JSON.stringify(bar));
  await tap('#ex-go'); assert(await ev(`return !KidsExam._ui.paper && /先勾選/.test(document.querySelector('#ex-need').textContent)`), '沒勾單元按開始＝提示');
  await shot('fx-375-pick.png');
  await tap('#ex-first');
  const F = await ev(`return { on: [...document.querySelectorAll('[data-k]:checked')].map(x => x.closest('.ex-book').querySelector('legend').textContent), lk: document.querySelector('[data-k="mg:g5a2"]').checked }`);
  assert(F.on.filter(x => x === '五上').length > 15 && F.on.filter(x => /^語文能力/.test(x)).length === 7 && F.on.every(x => x === '五上' || /^語文能力/.test(x)) && !F.lk && /國語不分版本/.test(await ev(`return document.querySelector('.ex-fnote').innerText`)), '只選五上：只勾五上＋國語語文能力 7 單元、跳過鎖住的、寫明國語不分版本 ' + F.on.length);
  await tap('#ex-clear'); assert(await ev(`return document.querySelectorAll('[data-k]:checked').length`) === 0, '全部清除');
  await ev(`document.querySelector('[data-k="mg:g5a2"]').closest('.ex-book').querySelector('[data-allbook]').click(); return 1`);
  const K = await ev(`const b = document.querySelector('[data-k="mg:g5a2"]').closest('.ex-book'); return { n: b.querySelectorAll('[data-k]:checked').length, all: b.querySelectorAll('[data-k]').length, lk: b.querySelector('[data-k="mg:g5a2"]').checked, full: b.querySelector('[data-allbook]').checked }`);
  assert(K.n === K.all - 1 && !K.lk && K.full, '全選本冊跳過家長鎖住的 ' + JSON.stringify(K));
  await tap('[data-k="mg:g5a2"]'); assert(await ev(`return document.querySelector('[data-k="mg:g5a2"]').checked`), '鎖住的自己點還是能選');
  // 題數不足
  await start(['geo:m1'], 40);
  const S = await ev(`const n = KidsExam._ui.paper.qs.length, t = document.querySelector('.ex-short'); const a = t && t.textContent; document.querySelector('#ex-next').click(); return { n, a, next: !!document.querySelector('.ex-short') }`);
  assert(S.n < 40 && S.a === `這個範圍只有 ${S.n} 題，這次出 ${S.n} 題。` && !S.next, '題數不足寫在第一題上方 ' + JSON.stringify(S));
  // 交卷確認
  await start(['mg:g5a1', 'tb:hanlin-5-u1'], 20);
  await sleep(650); await ev(`const b = document.querySelector('#ex-sub'); b.click(); document.querySelector('#ex-sub').click(); const s = document.querySelector('#ex-sure'); if (s) s.click(); return 1`);
  const Q = await ev(`return { done: KidsExam._ui.paper.done, t: document.querySelector('#ex-msg').innerText }`);
  assert(!Q.done && /還有 20 題沒寫：第 1、2、3/.test(Q.t), '快按兩下不會交卷、寫出沒寫的題號 ' + Q.t.slice(0, 40));
  await tap('#ex-stay'); await tap('#ex-next'); await tap('#ex-next'); await sleep(650); await tap('#ex-sub'); await sleep(50);
  assert(await ev(`return !KidsExam._ui.paper.done && !!document.querySelector('#ex-sure')`), '問過一次以後，每次交卷都重新問');
  // 題號列
  const NB = await ev(`const bs = [...document.querySelectorAll('.ex-no')], r = bs[0].getBoundingClientRect(); bs[4].click(); await new Promise(r => setTimeout(r, 50)); const P = KidsExam._ui.paper; return { n: bs.length, w: r.width, h: r.height, i: P.i, cur: document.querySelector('.ex-no[aria-current]').textContent }`);
  assert(NB.n === 20 && NB.w >= 44 && NB.h >= 44 && NB.i === 4 && NB.cur === '5' && await ev(FIT), '題號列：20 格、44px、點了跳到第 5 題、375 不破版 ' + JSON.stringify(NB));
  // 作答一題選擇、一題打字 → 重新整理接著寫
  const A = await ev(`const sleep = ms => new Promise(r => setTimeout(r, ms)), P = KidsExam._ui.paper, m = P.qs.findIndex(q => q.type === 'mc'), t = P.qs.findIndex(q => q.type === 'num' || q.type === 'text');
    document.querySelector('[data-n="' + m + '"]').click(); await sleep(30); document.querySelectorAll('.ex-opt')[1].click(); document.querySelector('[data-n="' + t + '"]').click(); await sleep(30);
    const x = document.querySelector('#ex-v'); x.value = '12'; x.dispatchEvent(new Event('input', { bubbles: true }));
    const no = document.querySelector('[data-n="' + m + '"]'); P.end = Date.now() + 600000; document.querySelector('[data-n="' + m + '"]').click(); await sleep(30); document.querySelector('[data-n="' + t + '"]').click(); await sleep(30);
    return { m, t, ok: /✓/.test(document.querySelector('[data-n="' + m + '"]').textContent) && /寫過了/.test(document.querySelector('[data-n="' + m + '"]').getAttribute('aria-label')), ids: P.qs.map(q => q.id).join(), opts: JSON.stringify(P.qs.map(q => q.opts)), ans: JSON.stringify(P.ans), end: P.end }`);
  assert(A.m >= 0 && A.t >= 0 && A.ok, '題號列：寫過的有 ✓ 和文字標示');
  await shot('fx-375-question.png');
  await cdp('Page.reload'); await load(); await wait();
  const B = await ev(`const P = KidsExam._ui.paper; return P && { i: P.i, ids: P.qs.map(q => q.id).join(), opts: JSON.stringify(P.qs.map(q => q.opts)), ans: JSON.stringify(P.ans), end: P.end, v: (document.querySelector('#ex-v') || {}).value, clock: !!document.querySelector('#ex-clock') }`);
  assert(B && B.i === A.t && B.ids === A.ids && B.opts === A.opts && B.ans === A.ans && B.end === A.end && B.v === '12' && B.clock, '重新整理後接著寫：同一題、題目選項作答一樣、限時照原結束時間');
  // Enter 換題 focus
  const E = await ev(`const sleep = ms => new Promise(r => setTimeout(r, ms)), P = KidsExam._ui.paper; let j = -1; for (let i = 0; i + 1 < P.qs.length; i++) if (P.qs[i].type !== 'mc' && P.qs[i + 1].type !== 'mc') { j = i; break; } if (j < 0) return 'none';
    document.querySelector('[data-n="' + j + '"]').click(); await sleep(30); const x = document.querySelector('.ex-q input'); x.focus(); x.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); await sleep(30); return P.i === j + 1 && document.activeElement === document.querySelector('.ex-q input')`);
  assert(E === true || E === 'none', 'Enter 換到填答題，游標直接在格子裡 ' + E);
  // 交卷：分開寫答錯、沒寫；你的答案；去練→返回看得到成績；從島上再進來＝重新選範圍
  const wr = await ev(`const P = KidsExam._ui.paper; document.querySelector('[data-n="0"]').click(); P.ans = P.ans.map((a, i) => i < 2 ? null : P.qs[i].type === 'mc' ? (P.qs[i].ord.indexOf(P.qs[i].raw.a != null && P.qs[i].kind === 'math' ? P.qs[i].raw.a : P.qs[i].kind === 'english' ? P.qs[i].raw.options.indexOf(P.qs[i].raw.answer) : P.qs[i].a) + 1) % P.qs[i].opts.length : P.qs[i].type === 'frac' ? { n: '1', d: '997' } : 'zzz999'); const v0 = document.querySelector('#ex-v'); if (v0) v0.value = ''; document.querySelectorAll('[data-f]').forEach(x => { x.value = ''; }); await new Promise(r => setTimeout(r, 650)); document.querySelector('#ex-sub').click(); await new Promise(r => setTimeout(r, 700)); document.querySelector('#ex-sure').click(); await new Promise(r => setTimeout(r, 100));
    document.querySelector('.ex-wl').open = true; const t = document.querySelector('#ex-app').innerText, mk = localStorage.getItem('kids_mistakes') + localStorage.getItem('ke_mistakes'); return { done: P.done, t, mine: document.querySelectorAll('.ex-w').length, all: P.qs.every(q => mk.includes(q.id)), mk }`);
  assert(wr.done && /答錯 18 題、沒寫 2 題，已經放進錯題本/.test(wr.t) && (wr.t.match(/你的答案：/g) || []).length === 20 && (wr.t.match(/你的答案：沒作答/g) || []).length === 2 && /zzz999/.test(wr.t) && wr.all, '成績頁：分開寫答錯 18、沒寫 2；每題列你的答案；沒寫的照舊進錯題本');
  assert(await ev(FIT), '375：成績頁（答錯清單打開）不破版'); await shot('fx-375-result.png');
  await tap('.ex-wr a'); await sleep(1800); await ev(`history.back(); return 1`); await load();
  const BK = await ev(`for (let i = 0; i < 50 && !document.querySelector('.ex-score'); i++) await new Promise(r => setTimeout(r, 100)); return { s: !!document.querySelector('.ex-score'), t: document.querySelector('#ex-app').innerText, mk: localStorage.getItem('kids_mistakes') + localStorage.getItem('ke_mistakes') }`);
  assert(BK.s && /答錯 18 題、沒寫 2 題/.test(BK.t) && BK.mk === wr.mk, '去練→返回：成績還在、錯題沒有重複記');
  await go('/index.html#island/g5'); await go('/exam.html'); assert(await ev(`return !!document.querySelector('#ex-go') && !KidsExam._ui.paper`), '從島上再進段考複習＝重新選範圍');
  // 逾時後才回來＝自動交卷
  await start(['mg:g5a1'], 20); await ev(`const P = KidsExam._ui.paper; P.end = Date.now() + 300; document.querySelector('#ex-next').click(); return 1`); await cdp('Page.reload'); await load(); await sleep(1500);
  assert(await ev(`return /時間到，自動交卷/.test(document.querySelector('#ex-app').innerText)`), '限時過了才重新整理＝自動交卷');
  // 壞掉的存檔
  for (const bad of ['{', '5', '{"isl":"g5","keys":["mg:g5a1"],"qs":[["mg:g5a1","nope",0]],"ans":[1]}']) { await ev(`sessionStorage.setItem('kids_exam_paper', ${JSON.stringify(bad)}); return 1`); await go('/exam.html'); await sleep(300); assert(await ev(`return !!document.querySelector('#ex-go')`), '存檔壞掉照樣能選範圍 ' + bad.slice(0, 20)); }
  // 作答中確定離開＝卷子丟掉（跟提醒寫的一樣）
  await start(['mg:g5a1'], 20); await ev(`window.confirm = () => true; document.querySelector('#back').click(); return 1`); await sleep(1500);
  assert(await ev(`return sessionStorage.getItem('kids_exam_paper') === null`), '確定離開＝這份卷子清掉');
  await go('/mistakes.html'); await sleep(500);
  const ME = await ev(`const b = [...document.querySelectorAll('button,a')].find(x => /^\\S*\\s*英文/.test(x.innerText.trim())); if (b) b.click(); await new Promise(r => setTimeout(r, 200)); return document.body.innerText`);
  assert(/開始重練（\d+ 題錯題＋打字練習）/.test(ME), '錯題本英文重練鈕寫「N 題錯題＋打字練習」');
}

// 📝 五年級國語「語文能力」
// 12-13 第三路審查：換帳號、複製分頁、額度用完再考、載入失敗、提醒更新、剛換題的交卷、鍵盤焦點。每段各自接住例外，舊碼跑起來看得出是哪一項不過
let BLOCK = null;   // 擋掉網址符合的請求（模擬網路斷了）
let HOLD = null, held = [];   // 先扣住網址符合的請求（模擬還在載入）；release() 放行
const release = () => { HOLD = null; held.splice(0).forEach(f => f()); };
const TOK = sub => { const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'); return b({ alg: 'x' }) + '.' + b({ sub, exp: Math.floor(Date.now() / 1000) + 864e4 }) + '.x'; };
async function rev3() {
  const step = async (n, f) => { const k = errors.length; try { await f(); } catch (e) { assert(false, n + '：例外 ' + String(e.message).slice(0, 160)); } const x = errors.splice(k).filter(m => !/ERR_FAILED|BlockedByClient|Failed to load|Failed to fetch/.test(m)); if (x.length) assert(false, n + '：JS 例外 ' + x[0].slice(0, 160)); };
  const login = sub => ev(sub ? `localStorage.setItem('kids_jwt', '${TOK(sub)}'); return 1` : `KidsAuth.logout(); KidsAuth.isLoggedIn = () => !!localStorage.getItem("kids_jwt"); return 1`);
  const open = async () => { await go('/exam.html'); await sleep(300); for (let i = 0; i < 50 && await ev(`return !!document.querySelector('.ex-wait')`); i++) await sleep(100); };
  const again = async () => { await cdp('Page.reload'); await sleep(900); for (let i = 0; i < 80 && await ev(`return document.readyState !== 'complete' || !!document.querySelector('.ex-wait')`); i++) await sleep(100); await ev(HOOK); };
  const tap = s => ev(`const b = document.querySelector(${JSON.stringify(s)}); if (!b) return 0; b.click(); return 1`);
  const fresh = async (keys, who) => { BLOCK = null; await go('/index.html?r3'); await ev(`sessionStorage.clear(); ` + SEED('G5')); await login(who || 'kidA'); await open(); await ev(PICK(keys)); await tap('#ex-go'); for (let i = 0; i < 100 && !(await ev('return !!KidsExam._ui.paper')); i++) await sleep(100); await sleep(650); };
  const handIn = async () => { await sleep(650); await tap('#ex-sub'); await sleep(650); await tap('#ex-sure'); await sleep(200); };
  const st = () => ev(`const P = KidsExam._ui.paper; return { p: P && P.qs.map(q => q.id).join() + JSON.stringify(P.ans), pick: !!document.querySelector('#ex-go'), score: !!document.querySelector('.ex-score'), ss: sessionStorage.getItem('kids_exam_paper'), mk: (localStorage.getItem('kids_mistakes') || '') + (localStorage.getItem('ke_mistakes') || '') }`);
  const W = `return Object.values(JSON.parse(localStorage.getItem('kids_mistakes')).geo).map(e => e.w).join()`;

  await step('換帳號', async () => {
    await fresh(['geo:m1']); await tap('.ex-opt'); const a = await st();
    await login(''); await again(); const out = await st();
    assert(!out.p && out.pick && out.ss === a.ss, '換帳號：登出＝不顯示卷子，存檔還在 ' + JSON.stringify([!!out.p, out.pick, out.ss === a.ss]));
    await login('kidA'); await again(); const back = await st(); assert(back.p === a.p, '換帳號：同一個帳號再登入＝接著寫');
    await login(''); await login('kidB'); await again(); const b = await st();
    assert(!b.p && b.pick && b.ss === null && !b.mk, '換帳號：乙看不到甲的卷子、存檔丟掉、錯題本沒有東西 ' + JSON.stringify([!!b.p, b.pick, b.ss === null, b.mk]));
    await fresh(['geo:m1']); await login('kidB'); await handIn(); const c = await st();
    assert(!c.p && !c.score && !c.mk, '換帳號：頁面開著時換成乙，交卷不會寫進乙的錯題本 ' + JSON.stringify([!!c.p, c.score, c.mk.length]));
    await fresh(['geo:m1']); await login(''); await handIn(); const d = await st(); const t = await ev(`return document.querySelector('#ex-app').innerText`);
    assert(!d.p && d.ss && !d.mk && /先幫你收著/.test(t), '換帳號：頁面開著時登出，交卷＝先收著、寫明要登入 ' + JSON.stringify([!!d.p, !!d.ss, d.mk.length, d.pick, t.slice(-60)]));
    await fresh(['geo:m1']); await handIn(); assert((await st()).score, '成績頁出來'); await login('kidB'); await again(); const e = await st();
    assert(!e.score && !e.p && e.ss === null, '換帳號：乙看不到甲的成績頁 ' + JSON.stringify([e.score, !!e.p]));
  });
  await step('載入途中換帳號', async () => {
    const waiting = async () => { for (let i = 0; i < 80 && !(held.length && await ev(`return !!document.querySelector('.ex-wait')`)); i++) await sleep(100); return held.length; };
    for (const [n, w] of [['換成乙', 'kidB'], ['登出', '']]) {
      await fresh(['c5zy']); await tap('.ex-opt'); HOLD = /g5\/data\/c5zy/; await cdp('Page.reload'); const h = await waiting(); await login(w); release(); await sleep(800); const r = await st();
      assert(h && !r.p && r.pick && !!r.ss === !w, '接著寫載入途中' + n + '：不顯示甲的卷子、存檔' + (w ? '丟掉' : '收著') + ' ' + JSON.stringify([h, !!r.p, r.pick, !!r.ss]));
      await fresh(['geo:m1']); await ev(`KidsExam._ui.paper.done = true; sessionStorage.clear(); return 1`); await open(); await ev(PICK(['c5zy'])); HOLD = /g5\/data\/c5zy/; await tap('#ex-go'); const g = await waiting(); await login(w); release(); await sleep(800); const s = await st();
      assert(g && !s.p && s.pick && !s.ss, '開始出題載入途中' + n + '：不出這份、回到選範圍 ' + JSON.stringify([g, !!s.p, s.pick, !!s.ss]));
    }
  });
  await step('複製分頁', async () => {
    await fresh(['geo:m1']); const s = (await st()).ss; await handIn(); const w1 = await ev(W);
    await ev(`sessionStorage.setItem('kids_exam_paper', ${JSON.stringify(s)}); return 1`); await open(); await handIn(); const w2 = await ev(W), r = await st();
    assert(r.score && w1 === w2 && /^1(,1)*$/.test(w2), '複製分頁兩邊都交：錯題只記一次 ' + w1 + '｜' + w2);
    await ev(`localStorage.setItem('kids_exam_sent', JSON.stringify(Array.from({ length: 60 }, (_, i) => 'x' + i))); return 1`); await fresh2(); const n = await ev(`return JSON.parse(localStorage.getItem('kids_exam_sent')).length`); assert(n === 50, '交過的卷子最多記 50 份 ' + n);
    async function fresh2() { await tap('#ex-again'); for (let i = 0; i < 60 && await ev(`return !document.querySelector('.ex-q')`); i++) await sleep(100); await handIn(); }
  });
  await step('額度用完再考', async () => {
    await fresh(['geo:m1']); await handIn(); await ev(`window.__r = KidsAuth.startActivity; KidsAuth.startActivity = () => false; return 1`); await tap('#ex-again'); await tap('#ex-again'); const a = await st();
    assert(a.score && a.p, '額度用完按兩次「再考一次」：成績還在、不丟例外 ' + JSON.stringify([a.score, !!a.p]));
    await ev(`window.__pid = KidsExam._ui.paper.pid; KidsAuth.startActivity = () => true; return 1`); await tap('#ex-again'); await sleep(800);
    assert(await ev(`const P = KidsExam._ui.paper; return !!P && !P.done && !!P.pid && P.pid !== window.__pid`), '額度過了＝換成新的一份卷子');
  });
  for (const [n, re] of [['題庫檔', /chinese\/g5\/data\/c5zy/], ['單元頁', /math\/grade\.html/], ['課本資料', /data\/textbook\.js/]]) await step('載入失敗：' + n, async () => {
    await fresh(['c5zy', 'mg:g5a1', 'tb:hanlin-5-u1']); await tap('#ex-next'); const a = await st(); BLOCK = re; await again(); BLOCK = null; const b = await ev(`return { re: !!document.querySelector('#ex-retry'), t: document.querySelector('#ex-app').innerText, ss: sessionStorage.getItem('kids_exam_paper') }`);
    assert(b.re && /再試一次/.test(b.t) && b.ss === a.ss, '載入失敗（' + n + '）：寫明再試一次、存檔沒動 ' + JSON.stringify([b.re, b.ss === a.ss]));
    await tap('#ex-retry'); await sleep(1500); for (let i = 0; i < 50 && await ev(`return !(window.KidsExam && KidsExam._ui && KidsExam._ui.paper)`); i++) await sleep(100); assert((await st()).p === a.p, '載入失敗（' + n + '）：再試一次＝整份都在');
  });
  await step('開始時載入失敗', async () => {
    await fresh(['geo:m1']); await ev(`sessionStorage.clear(); KidsExam._ui.paper.done = true; return 1`); await open(); BLOCK = /math\/grade\.html/; await ev(PICK(['mg:g5a1'])); await tap('#ex-go'); await sleep(1200);
    assert(await ev(`return !!document.querySelector('#ex-retry') && !KidsExam._ui.paper`), '開始出題時題庫載不到：寫明再試一次（不會卡在「準備題目中」）'); BLOCK = null;
  });
  await step('提醒更新', async () => {
    await fresh(['geo:m1']); await tap('#ex-sub'); const a = await ev(`return document.querySelector('#ex-msg').innerText`); await tap('.ex-opt');
    assert(/還有/.test(a) && (await ev(`return document.querySelector('#ex-msg').innerText`)) === '', '「還有 N 題沒寫」：作答以後舊提醒收掉');
  });
  await step('剛換題', async () => {
    await fresh(['geo:m1']); const n = await ev(`const P = KidsExam._ui.paper; P.ans = P.qs.map(() => 0); document.querySelector('[data-n="' + (P.qs.length - 2) + '"]').click(); document.querySelector('#ex-next').click(); document.querySelector('#ex-sub').click(); return P.done`);
    assert(n === false, '倒數第二題快按兩下「下一題」：不會交卷'); await sleep(650); await tap('#ex-sub'); await sleep(100); assert((await st()).score, '過了 0.6 秒，「交卷」照常收');
  });
  await step('鍵盤焦點', async () => {
    await fresh(['geo:m1']); await ev(`KidsExam._ui.paper.done = true; sessionStorage.clear(); return 1`); await open();
    for (const s of ['[data-k="mg:g5a1"]', '[data-allbook="1:0"]', 'input[name="exn"][value="30"]', '#ex-first']) {
      const ok = await ev(`document.querySelector(${JSON.stringify(s)}).focus(); document.activeElement.click(); return document.activeElement === document.querySelector(${JSON.stringify(s)})`); assert(ok, '鍵盤勾選後焦點留在同一格 ' + s);
    }
  });
  BLOCK = null;
}

// 社會、自然改過字的題目（S.qid）：段考答錯 → 錯題重練（mindmap ?mistakes=1）→ 到期答對 3 次 → 從錯題本消失
async function qid() {
  for (const [sub, n] of [['social', 3], ['science', 6]]) {
    await go('/exam.html?qid'); await ev(`sessionStorage.clear(); ` + SEED('G5')); await go('/exam.html');
    const keys = await ev(`return KidsExam._ui.ranges.subjects.find(s => s.k === '${sub}').books[0].units.map(u => u.key)`);
    await ev(PICK(keys)); await ev(`document.querySelector('#ex-go').click(); return 1`); for (let i = 0; i < 100 && !(await ev('return !!KidsExam._ui.paper')); i++) await sleep(200);
    // 卷子換成這幾題（走存檔接著寫那條路），真的點錯的選項、交卷
    const want = await ev(`const D = window['DATA_' + '${sub}'.toUpperCase()], us = KidsExam.allUnits(KidsExam._ui.ranges).filter(u => u.key.startsWith('mm:${sub}:')), qs = [];
      us.forEach(u => KidsExam.pool(window, u).filter(q => D.qid[q.raw.q]).forEach(q => qs.push([q.key, q.id, q.ord, q.raw.q])));
      const s = JSON.parse(sessionStorage.getItem('kids_exam_paper')); s.qs = qs.map(q => q.slice(0, 3)); s.ans = qs.map(() => null); s.i = 0; s.keys = [...new Set(qs.map(q => q[0]))]; KidsExam._ui.paper.done = true; sessionStorage.setItem('kids_exam_paper', JSON.stringify(s)); return qs.map(q => q[3])`);
    await go('/exam.html'); for (let i = 0; i < 100 && !(await ev('return !!KidsExam._ui.paper')); i++) await sleep(200);
    const A = await ev(ANSWER(0));
    const count = () => ev(`return KidsMistakes.list('${sub}').length`), due = () => ev(`const a = JSON.parse(localStorage.getItem('kids_mistakes')); Object.values(a.${sub}).forEach(e => { if (!e.d) e.due = 0; }); localStorage.setItem('kids_mistakes', JSON.stringify(a)); return 1`);
    const left = [await count()]; let seen = 0;
    for (let r = 0; r < 3; r++) {
      await due(); await go('/mindmap/' + sub + '.html?mistakes=1'); await sleep(300);
      seen += await ev(`const D = window['DATA_' + '${sub}'.toUpperCase()], all = {}; D.units.forEach(u => (u.quiz || []).forEach(q => { all[q.q] = q; })); let n = 0;
        for (let i = 0; i < 20; i++) { const t = document.querySelector('#panel').innerText, q = Object.values(all).find(q => D.qid[q.q] && t.includes(q.q)); if (!q) break; n++;
          document.querySelector('[data-act="' + (q.type === 'tf' ? 'qtf' : 'qmc') + '"][data-v="' + q.a + '"]').click(); document.querySelector('[data-act="qNext"]').click(); } return n`);
      left.push(await count());
    }
    assert(A.done && A.right === 0 && want.length === n && left.join() === [n, n, n, 0].join() && seen === n * 3, sub + '：改過字的 ' + n + ' 題，段考答錯→錯題重練出得來→答對 3 次→消失 ' + JSON.stringify({ want: want.length, left, seen }));
  }
}

async function c5() {
  const wait = async () => { for (let i = 0; i < 100 && !(await ev('return !!(KidsExam._ui.paper)')); i++) await sleep(200); };
  await size(1180, 820); await go('/exam.html?c5'); await ev('sessionStorage.clear(); ' + SEED('G5')); await go('/exam.html');
  await ev(PICK([])); await ev(`document.querySelector('[data-allsubj="0"]').click(); return 1`);
  assert(await ev(`return [...document.querySelectorAll('[data-k]:checked')].map(x => x.dataset.k).join() === 'c5zy,c5zx,c5cy,c5ch,c5jx,c5xc,c5yd'`), 'c5：全選本科＝國語 7 單元');
  // 短文題版面：只勾短文閱讀
  await ev(PICK(['c5yd'])); await ev(`document.querySelector('#ex-go').click(); return 1`); await wait();
  const G = await ev(`return KidsExam._ui.paper.qs.map(q => q.grp)`);
  assert(G.every((g, i) => g && G.indexOf(g) + G.filter(x => x === g).length > i), 'c5：同一篇短文的題排在一起 ' + G.length + ' 題');
  for (const [w, h, two] of [[1180, 820, true], [768, 1024, false], [375, 812, false]]) {
    await size(w, h);
    const B = await ev(`const c = document.querySelector('.ex-ctx'), s = document.querySelector('.ex-stem'), a = c.getBoundingClientRect(), b = s.getBoundingClientRect(); return { open: c.open, txt: c.innerText.length, fs: parseFloat(getComputedStyle(c).fontSize), side: b.left >= a.right, below: b.top >= a.bottom }`);
    assert(B.open && B.txt > 60 && B.fs >= 18 && (two ? B.side : B.below) && await ev(FIT), `c5 ${w}×${h}：短文打開、${two ? '左右並排' : '在題目上面'}、不破版 ` + JSON.stringify(B));
    await shot(`c5-${w}-psg.png`);
  }
  const A = await ev(ANSWER(0));
  assert(A.done && A.right === 0 && A.wrong.length === A.total, 'c5：全部答錯交卷 ' + A.total);
  const RS = await ev(RESULT); assert(RS.weak.join() === 'exam.html?u=c5yd', 'c5：去練連結 ' + RS.weak);
  const wl = await ev(`const d = document.querySelector('.ex-wl'); d.open = true; const x = d.querySelector('.ex-w'); return { psg: !!x.querySelector('.ex-ctx') && !x.querySelector('.ex-ctx').open, t: x.innerText }`);
  assert(wl.psg && /正確答案/.test(wl.t) && await ev(FIT), 'c5：看答錯的題附短文（收合）、正解、不破版');
  const mk = await ev(`return JSON.parse(localStorage.getItem('kids_mistakes')).chinese`);
  assert(A.wrong.every(id => mk[id] && mk[id].w === 1 && !Object.keys(mk[id].p || {}).length), 'c5：錯題本只存題目 id');
  // 去練連結：只勾那個單元、不改上次選的範圍
  const pk = await ev(`localStorage.setItem('kids_exam_pick', '{"g5":{"keys":["mg:g5a1"],"n":30,"timer":false}}'); return 1`) && await ev(`document.querySelector('.ex-wr a').click(); return 1`); await sleep(1500); await ev(HOOK);
  assert(pk && await ev(`return [...document.querySelectorAll('[data-k]:checked')].map(x => x.dataset.k).join() === 'c5yd'`), 'c5：按「去練這個單元」只勾短文閱讀');
  await ev(`document.querySelector('#ex-go').click(); return 1`); await wait();
  assert(await ev(`const r = KidsExam._ui.paper.qs.every(q => q.key === 'c5yd') && /mg:g5a1/.test(localStorage.getItem('kids_exam_pick')); KidsExam._ui.paper.done = true; sessionStorage.clear(); return r`), 'c5：去練只出這個單元、上次選的範圍沒被蓋掉');
  // 錯題本：留 2 題（1 題有短文、1 題沒有）
  await go('/exam.html?u=c5zy'); await ev(`document.querySelector('#ex-go').click(); return 1`); await wait();
  const Z = await ev(ANSWER(0)); const keep = [A.wrong[0], Z.wrong[0]];
  await ev(`const a = JSON.parse(localStorage.getItem('kids_mistakes')); Object.keys(a.chinese).forEach(k => { if (!${JSON.stringify(keep)}.includes(k)) delete a.chinese[k]; }); localStorage.setItem('kids_mistakes', JSON.stringify(a)); return 1`);
  await go('/mistakes.html'); await sleep(800);
  const Q = await ev(`return ${JSON.stringify(keep)}.map(id => KidsMistakes._core.c5Q(id).q.q)`);
  assert(await ev(`const t = document.body.innerText; return /語文能力/.test(t) && ${JSON.stringify(Q)}.every(q => t.includes(q.slice(0, 12)))`), 'c5：📕 錯題本看得到兩題的題目');
  await shot('c5-375-hub.png');
  await go('/index.html#s/chinese/mistakes'); await sleep(1200);
  const PG = await ev(`const ls = [...document.querySelectorAll('#mk-list li[data-id^="c5"]')]; ls.forEach(l => { const d = l.querySelector('details'); if (d) d.open = true; }); return ls.map(l => l.innerText)`);
  assert(PG.length === 2 && PG.every(t => /語文能力/.test(t) && /→/.test(t) && /💡/.test(t)) && PG.some(t => /看短文和解說/.test(t)) && await ev(FIT), 'c5：國語錯題庫有題目、正解、解說、短文，不破版');
  await shot('c5-375-list.png');
  // 重練：連對 3 次畢業
  for (let r = 0; r < 3; r++) {
    await go('/chinese/reading.html?mistakes=1'); await sleep(600);
    const X = await ev(`const cs = [...document.querySelectorAll('.zr-q')], core = KidsMistakes._core, ids = KidsMistakes.list('chinese').map(e => e.id); const out = { n: cs.length, art: cs.filter(c => c.querySelector('.zr-mk-art')).length, t: cs.map(c => c.innerText).join('|') };
      for (let i = 0; i < cs.length; i++) { const c = document.querySelector('#zq' + i), x = core.c5Q(ids.find(id => c.innerText.includes(core.c5Q(id).q.q))).q, o = [...c.querySelectorAll('.opt')], right = x.type === 'tf' ? (x.a ? '對' : '錯') : x.opts[x.a], b = o.find(y => y.innerText.trim().endsWith(right)); b.click(); await new Promise(r => setTimeout(r, 30)); }
      out.why = [...document.querySelectorAll('.zr-q .fb.ok')].length; return out`);
    assert(X.n === 2 && X.art === 1 && X.why === 2 && /語文能力・字音/.test(X.t) && !/undefined|★/.test(X.t), `c5：重練第 ${r + 1} 次 2 題、有短文的附「看文章」、答完有解說 ` + JSON.stringify([X.n, X.art, X.why]));
    if (!r) { assert(await ev(FIT), 'c5：重練頁 375 不破版'); await shot('c5-375-redo.png'); }
  }
  const E = await ev(`const a = JSON.parse(localStorage.getItem('kids_mistakes')).chinese; return { d: ${JSON.stringify(keep)}.map(k => a[k] && a[k].d), live: KidsMistakes.list('chinese').length }`);
  assert(E.d.join() === '1,1' && E.live === 0, 'c5：連對 3 次畢業 ' + JSON.stringify(E));
  // 國一、國二島：範圍沒有、錯題看不到
  for (const t of ['J1', 'J2']) {
    await go('/exam.html?' + t); await ev(SEED(t)); await ev(`const now = Date.now(); localStorage.setItem('kids_mistakes', JSON.stringify({ chinese: { 'c5zy-01': { c: 0, w: 1, t: now, u: now, p: {} } } })); return 1`); await go('/exam.html?u=c5zy');
    assert(await ev(`return !document.querySelector('[data-k^="c5"]') && document.querySelectorAll('[data-k]').length > 10 && !document.querySelector('[data-k]:checked')`), `c5 ${t}：段考複習沒有五年級國語、?u=c5zy 沒作用`);
    await go('/mistakes.html'); await sleep(600);
    assert(await ev(`return !/語文能力・|樣本/.test(document.body.innerText)`), `c5 ${t}：錯題本看不到五年級國語`);
  }
  await size(1180, 820);
}

async function main() {
  if (process.env.EX_ONLY === 'rev3') return rev3();
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const G5 = ['mg:g5a1', 'tb:hanlin-5-u1', 'mm:social:u1', 'mm:science:n1', 'geo:m1'];
  for (const [w, h] of [[1180, 820], [375, 812]]) {
    await size(w, h);
    await go('/exam.html?seed=' + w); await ev(SEED('G5'));
    await ev(`localStorage.setItem('kids_done', JSON.stringify(KidsLock.setV(JSON.parse(localStorage.getItem('kids_done') || '{}'), 'mg:g5a2', 2))); return 1`);
    await go('/exam.html');
    const done0 = await ev(`return localStorage.getItem('kids_done')`);
    const L = await ev(`const R = KidsExam._ui.ranges; return { subj: R.subjects.map(s => s.k + ':' + s.books.map(b => b.name).join('/')), locked: KidsLock.isLocked('mg:g5a2'), lk: (document.querySelector('[data-k="mg:g5a2"]') || {}).checked, lkb: !!document.querySelector('[data-k="mg:g5a2"]').closest('.ex-u').querySelector('.ex-lkb'), zh: document.querySelectorAll('[data-k^="c5"]').length, allBook: document.querySelectorAll('[data-allbook]').length, allSubj: document.querySelectorAll('[data-allsubj]').length }`);
    assert(L.subj.join(' ') === 'chinese:語文能力（五年級，不分版本） math:五上/五下/六上/六下 english:五上/五下/六上/六下 social:五上/五下/六上/六下 science:五上/五下/六上/六下 geo:地圖技能/臺灣篇/世界篇', `${w}：五六年級島範圍＝科→冊（五上～六下）` + JSON.stringify(L.subj));
    assert(await ev(`return document.querySelectorAll('[data-k]:checked').length`) === 0, `${w}：第一次打開都不勾`);
    assert(L.locked && L.lk === false && L.lkb, `${w}：章節鎖住的 g5a2 列出來、標 🔒 家長鎖住、預設不勾`);
    assert(L.zh === 7 && L.allSubj === 6 && L.allBook >= 20, `${w}：國語列 7 個單元、每科全選本科、每冊全選本冊 ` + JSON.stringify([L.zh, L.allSubj, L.allBook]));
    assert(await ev(FIT), `${w}：選範圍頁不破版（沒有橫向捲動）`);
    const picked = await ev(PICK(G5));
    assert(picked.split(',').sort().join() === G5.slice().sort().join(), `${w}：勾選 5 個單元 ` + picked);
    await ev(`document.querySelector('input[name="exn"][value="20"]').click(); return 1`);
    assert(await ev(`return /已選 5 個單元/.test(document.querySelector('#ex-go').textContent)`), `${w}：開始出題鈕寫已選 5 個單元`);
    await ev(`const d = document.querySelector('[data-s="2"]'); if (d) d.scrollIntoView(); return 1`);
    await shot(`${w}-1-pick.png`);
    await ev(`document.querySelector('#ex-go').click(); return 1`);
    for (let i = 0; i < 100 && !(await ev('return !!(KidsExam._ui.paper)')); i++) await sleep(200);
    const P = await ev(`const P = KidsExam._ui.paper; return P && { n: P.qs.length, keys: P.qs.map(q => q.key), kinds: [...new Set(P.qs.map(q => q.kind))] }`);
    assert(P && P.n === 20 && P.keys.every(k => G5.includes(k)) && G5.every(k => P.keys.filter(x => x === k).length === 4), `${w}：20 題、只出勾的 5 個單元、各 4 題 ` + JSON.stringify(P && P.keys));
    assert(P && P.keys.every((k, i) => !i || P.keys[i - 1] !== k), `${w}：不連續出同一個單元`);
    assert(await ev(FIT), `${w}：作答頁不破版`);
    // 找一題有選項的畫面拍照
    await ev(`const sleep = ms => new Promise(r => setTimeout(r, ms)), P = KidsExam._ui.paper; for (let k = 0; k < 19 && P.qs[P.i].type !== 'mc'; k++) { document.querySelector('#ex-next').click(); await sleep(20); } return P.i`);
    await shot(`${w}-2-question.png`);
    await ev(`const sleep = ms => new Promise(r => setTimeout(r, ms)), P = KidsExam._ui.paper; while (P.i > 0) { document.querySelector('#ex-prev').click(); await sleep(10); } return 1`);
    const A = await ev(ANSWER(12));
    assert(A.done && A.right === 12 && A.total === 20, `${w}：前 12 題對、後 8 題錯 → 12/20 ` + JSON.stringify([A.right, A.total]));
    const RS = await ev(RESULT);
    assert(/60\s*分/.test(RS.t) && /答對 12 \/ 20 題/.test(RS.t), `${w}：交卷顯示 60 分、答對 12/20`);
    assert(/沒有算進今天的每日清單/.test(RS.t) && /答錯 8 題，已經放進錯題本/.test(RS.t), `${w}：交卷寫清楚沒算進每日清單、8 題進錯題本`);
    assert(RS.weak.length >= 1 && RS.weak.length <= 3 && RS.weak.every(h => /^index\.html#/.test(h)) && /去練這個單元/.test(RS.t) && RS.rows === 5, `${w}：最弱單元（≤3）附去練連結、各單元答對率 5 列 ` + JSON.stringify(RS.weak));
    const B = await ev(BOOK), all = B.km.map(x => x.split('|').slice(1).join('|')).concat(B.ke);
    assert(A.wrong.every(id => all.includes(id)) && A.wrong.length === 8, `${w}：答錯的 8 題都進錯題本 ` + JSON.stringify(A.wrong));
    assert(B.daily === null && B.done === done0, `${w}：每日清單 kids_daily 沒寫、單元完成沒記`);
    assert(await ev(`return ${JSON.stringify(A.wrong)}.every(id => KidsMistakes._core.inIsl(KidsGrades, /^mg:/.test(id) ? 'math' : /^tb:/.test(id) ? 'english' : /^[mtw]\\d-/.test(id) ? 'geo' : /\\|/.test(id) && /^n/.test(id) ? 'science' : 'social', id, 'g5'))`), `${w}：錯題帶得出五六年級島`);
    assert(await ev(FIT), `${w}：交卷頁不破版`);
    await shot(`${w}-3-result.png`);
    await ev(`const d = document.querySelector('.ex-wl'); if (d) d.open = true; return 1`);
    // 範圍有記住（本機）
    await go('/exam.html');
    assert(await ev(`return [...document.querySelectorAll('[data-k]')].filter(x => x.checked).map(x => x.dataset.k).sort().join() === ${JSON.stringify(G5.slice().sort().join())} && JSON.parse(localStorage.getItem('kids_exam_pick')).g5.n === 20`), `${w}：上次選的範圍記在本機（kids_exam_pick）`);
  }
  await c5();
  // 國一島：限時、時間到自動交卷
  await size(1180, 820);
  await go('/exam.html?g7'); await ev(SEED('J1')); await go('/exam.html');
  const L7 = await ev(`return KidsExam._ui.ranges.subjects.map(s => s.k + ':' + s.books.map(b => b.name).join('/'))`);
  assert(L7.join(' ') === 'jc:七上（翰林）/七下（翰林） math:七上/七下 english:七上/七下 social:七上/七下 science:七上/七下', '國一島範圍 ' + JSON.stringify(L7));
  const G7 = ['jc:hl-g7a-u1', 'mg:g7a1', 'tb:en-g7a-u1', 's7:g7ag1', 'mm:science:g7a3'];
  assert((await ev(PICK(G7))).split(',').length === 5, '國一島勾 5 個單元');
  await ev(`document.querySelector('#ex-timer').click(); return 1`);
  assert(await ev(`return /共 <span id="ex-min">20<\\/span> 分鐘/.test(document.querySelector('.ex-cfg').innerHTML)`), '限時：20 題 20 分鐘');
  await ev(`document.querySelector('#ex-go').click(); return 1`);
  for (let i = 0; i < 100 && !(await ev('return !!(KidsExam._ui.paper)')); i++) await sleep(200);
  assert(await ev(`return !!document.querySelector('#ex-clock') && /⏱️ (19|20):/.test(document.querySelector('#ex-clock').textContent)`), '作答頁有倒數');
  const ctx = await ev(`const P = KidsExam._ui.paper; return P.qs.filter(q => q.kind === 'jc').length`);
  assert(ctx === 4, '國文 4 題');
  await ev(`KidsExam._ui.paper.end = Date.now() - 1; return 1`); await sleep(1500);
  const R7 = await ev(RESULT), B7 = await ev(BOOK);
  assert(/時間到，自動交卷/.test(R7.t) && /(^|\D)0\s*分/.test(R7.t), '時間到自動交卷（沒作答＝0 分）');
  assert(B7.km.some(x => /^chinese\|jc:hl-g7a-u1:/.test(x)) && B7.km.some(x => /^social\|s7:g7ag1-/.test(x)) && B7.km.some(x => /^science\|g7a3\|/.test(x)) && B7.km.some(x => /^math\|mg:g7a1-/.test(x)) && B7.ke.some(x => /^tb:en-g7a-u1:/.test(x)), '國一：國文 jc:、社會 s7:、自然、數學、英文的錯題都寫進去');
  assert(await ev(`const a = JSON.parse(localStorage.getItem('kids_mistakes')); return ['chinese', 'social', 'science', 'math'].every(s => Object.keys(a[s]).every(id => KidsMistakes._core.inIsl(KidsGrades, s, id, 'g7') && !KidsMistakes._core.inIsl(KidsGrades, s, id, 'g5')))`), '國一錯題只在國一島（不會跑到五六年級島）');
  assert(await ev(`const a = JSON.parse(localStorage.getItem('kids_mistakes')).science; const g7 = Object.keys(a).filter(k => /^g7/.test(k)); return g7.length > 0 && g7.every(k => a[k].p && a[k].p.e === 'blank')`), '國一自然錯題帶 p.e（沒作答＝blank，同 mindmap.js）');
  // 12-10e 額度：startActivity 回 false → 不出題；retry（後端說可以）→ 出題；作答中 retry 再來 → 不重出題、答案還在
  await go('/exam.html');
  await ev(`window.__rt = null; KidsAuth.startActivity = (k, r) => { window.__rt = r; window.__kind = k; return false; }; return 1`);
  assert((await ev(PICK(['mg:g7a1']))) === 'mg:g7a1', '國一島只勾 mg:g7a1');
  await ev(`document.querySelector('input[name="exn"][value="40"]').click(); return 1`);
  await ev(`document.querySelector('#ex-go').click(); return 1`); await sleep(800);
  assert(await ev(`return !KidsExam._ui.paper && !!document.querySelector('#ex-go') && typeof window.__rt === 'function' && window.__kind === 'math'`), '額度：startActivity 回 false 就不出題（還在選範圍）');
  await ev(`KidsAuth.startActivity = () => true; window.__rt(); return 1`);
  for (let i = 0; i < 100 && !(await ev('return !!(KidsExam._ui.paper)')); i++) await sleep(200);
  assert(await ev(`return !!KidsExam._ui.paper && KidsExam._ui.paper.qs.length > 20`), '額度：後端說可以（retry）才出題');
  // 負數鍵：找一題 raw.neg 的填答題
  const NEG = await ev(`const sleep = ms => new Promise(r => setTimeout(r, ms)), P = KidsExam._ui.paper;
    for (let k = 0; k < P.qs.length && !(P.qs[P.i].type === 'num' && P.qs[P.i].raw.neg && MG.H.R(P.qs[P.i].raw.a)[0] < 0); k++) { document.querySelector('#ex-next').click(); await sleep(20); }
    const q = P.qs[P.i]; if (!(q.type === 'num' && q.raw.neg)) return null;
    const pm = document.querySelector('[data-pm]'), x = document.querySelector('#ex-v'), r = MG.H.R(q.raw.a), abs = MG.H.toDec([-r[0], r[1]]) || (-r[0]) + '/' + r[1];
    x.value = abs; pm.click(); const v1 = x.value; pm.click(); const v2 = x.value; pm.click();
    document.querySelector('#ex-next') ? document.querySelector('#ex-next').click() : document.querySelector('#ex-prev').click(); await sleep(30);
    return { v1, v2, abs, ok: KidsExam.judge(window, q, P.ans[P.qs.indexOf(q)]).ok, i: P.i, nopm: P.qs.filter(z => z.type === 'num' && !z.raw.neg).length }`);
  assert(NEG && NEG.v1 === '−' + NEG.abs && NEG.v2 === NEG.abs && NEG.ok, '國一負數題有 ± 鈕、按了加上／拿掉負號、填負數判對 ' + JSON.stringify(NEG));
  await shot('1180-4-neg.png');
  const ans0 = await ev(`return JSON.stringify(KidsExam._ui.paper.ans)`);
  await ev(`const P = KidsExam._ui.paper; window.__p = P; window.__rt(); return 1`); await sleep(800);
  assert(await ev(`return KidsExam._ui.paper === window.__p && JSON.stringify(KidsExam._ui.paper.ans) === ${JSON.stringify(ans0)}`), '額度：作答中 retry 晚到不重出題、答案還在');
  // 作答中離開：confirm 取消＝留在原地、卷子還在；確定＝回學習站
  await ev(`window.confirm = () => (window.__cf = (window.__cf || 0) + 1, false); document.querySelector('#back').click(); return 1`); await sleep(500);
  assert(await ev(`return window.__cf === 1 && /exam\.html/.test(location.pathname) && KidsExam._ui.paper === window.__p`), '作答中按「← 回學習站」先問，取消＝留在原地、卷子還在');
  await ev(`window.confirm = () => true; document.querySelector('#back').click(); return 1`); await sleep(1500);
  assert(await ev(`return /index\.html$/.test(location.pathname)`), '確定離開＝回學習站');
  // kids_exam_pick 壞掉（null／字串／數字）照樣開、出題後寫回物件
  for (const bad of ['null', '"abc"', '5', '[1]', '{"g7":{"keys":"x"}}']) {
    await go('/exam.html'); await ev(`localStorage.setItem('kids_exam_pick', ${JSON.stringify(bad)}); return 1`); await go('/exam.html');
    const n = await ev(`const c = document.querySelectorAll('[data-k]:checked').length; document.querySelector('[data-k]').click(); return c`);
    await ev(`document.querySelector('#ex-go').click(); return 1`);
    for (let i = 0; i < 100 && !(await ev('return !!(KidsExam._ui.paper)')); i++) await sleep(200);
    assert(n === 0 && await ev(`const v = JSON.parse(localStorage.getItem('kids_exam_pick')); sessionStorage.clear(); const w = v[KidsExam._ui.island]; return !!KidsExam._ui.paper && !!w && Array.isArray(w.keys) && w.keys.length > 0`), 'kids_exam_pick＝' + bad + ' 照樣開、出得了題、寫回 {島:{keys}}');
    await ev(`if (KidsExam._ui.paper) KidsExam._ui.paper.done = true; return 1`);   // 作答中換頁會跳 beforeunload，headless 會卡住
  }
  await fixes1213();
  await qid();
  await rev3();
  // 學習島頁首入口
  await go('/index.html#island/g7'); await sleep(1500);
  assert(await ev(`const a = document.querySelector('#isl-exam'); return !!a && a.getAttribute('href') === 'exam.html' && /段考複習/.test(a.textContent)`), '學習島頁首有「📝 段考複習」');
  await size(375, 812); await go('/index.html#island/g5'); await sleep(1500);
  assert(await ev(`const a = document.querySelector('#isl-exam'), r = a && a.getBoundingClientRect(); return !!r && r.width > 0 && r.right <= innerWidth + 1`) && await ev(FIT), '375：學習島頁首的段考複習鈕在畫面內、不破版');
  if (OUT) { const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, '375-0-island-entry.png'), Buffer.from(r.data, 'base64')); }
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'exb-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (HOLD && HOLD.test(u)) held.push(() => cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { })); else if (u.startsWith(ORIGIN) && !(BLOCK && BLOCK.test(u))) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });   // 作答中重新整理：瀏覽器自己的離開提醒
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'exam-browser FAILED' : 'exam-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
