// test/paper-browser.js — 📝 我要出考卷：孩子線上作答頁 paper/take.html（12-16，U6）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連；登入和額度照 exam-browser.js 的假登入）。
// - g5 五科、g7 五科、g8 國文英文：每科全部有題的題型出一份卷 → 照答案卷（resolve 的 right／raw）全對作答＝得分 max、100 分；
//   再寫一次全錯＝0 分、線上的題都進錯題本（kids_mistakes／ke_mistakes）；畫面分數＝KidsPaper.score 重算；每題正解＝答案卷。
// - 只能印的大題、q.off 的題不出，開頭寫「這幾種題目請用紙本寫」；作答到一半重新整理接著寫（sessionStorage kids_paper_take）、聽力每題最多播 3 次。
// - 學習幣（kids_coin_*）、每日清單（kids_daily*）、單元完成（kids_done）都沒動；頁面沒有家長功能。
// - 錯誤：連結壞掉、題庫載不到、沒登入、額度沒過；375／820／1180 截圖（PB_SHOTS）、字 ≥ 11px、不破版。
// 用法：node test/paper-browser.js [網站資料夾]；PB_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.PB_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.PB_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0, BLOCK = null; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
// 假登入、額度一律過（同 exam-browser.js）；聽力不出聲
const HOOK = `window.__GEPT_FAST = {}; if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
const ready = async () => { for (let i = 0; i < 100 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await ev(HOOK); for (let i = 0; i < 150 && await ev(`const t = (document.querySelector('#tk-app') || {}).innerText || ''; return /準備題目中|載入中/.test(t)`); i++) await sleep(100); };
// 只換 #p= 時頁面會自己重新整理（hashchange）→ 先到空白頁，像開新連結一樣整頁載入
async function go(url) { await cdp('Page.navigate', { url: 'about:blank' }); await sleep(50); await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(400); await ready(); }
const reload = async () => { await cdp('Page.reload'); await sleep(600); await ready(); };
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); };
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };
const SEED = `localStorage.clear(); sessionStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('kids_coin_balance', '7'); localStorage.setItem('kids_daily', '{"x":1}'); localStorage.setItem('kids_done', '{"y":1}'); return 1`;
const KEEP = `return JSON.stringify(Object.keys(localStorage).filter(k => /^kids_(coin|daily|done)/.test(k)).sort().map(k => [k, localStorage.getItem(k)]))`;
const FIT = `return document.documentElement.scrollWidth <= innerWidth + 1`;
// 畫面上看得到的字：最小字級、超出卡片右緣的元素
const LOOK = `const els = [...document.querySelectorAll('#tk-app *, .mbar *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); });
  const small = els.filter(e => parseFloat(getComputedStyle(e).fontSize) < 11).map(e => e.tagName + ':' + e.textContent.trim().slice(0, 20));
  const over = [...document.querySelectorAll('#tk-app *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > innerWidth + 1 && !e.closest('.ex-ctx'); }).map(e => e.tagName + '.' + e.className);
  return { small, over: over.slice(0, 5), fit: document.documentElement.scrollWidth <= innerWidth + 1 }`;

// 出一份卷：這一科所有沒鎖的單元、所有有題的題型 → encode 字串
const MAKE = (isl, subj, seed) => `const R = KidsExam.ranges(KidsCompletion.catalog({ textbook: DATA_TEXTBOOK }), KidsGrades.only, '${isl}', null);
  const keys = KidsPaper.scope(R, '${subj}').flatMap(b => b.units.filter(u => u.on).map(u => u.key));
  await KidsExam.loadFor(keys.map(KidsPaper.unitOf), '../');
  const av = KidsPaper.avail(window, keys, {}), cats = KidsPaper.CATS.filter(c => av[c] > 0);
  const p = KidsPaper.make(window, { isl: '${isl}', subj: '${subj}', units: keys, cats, seed: '${seed}' });
  return { enc: KidsPaper.encode(p), cats, skip: p.onlineSkip, n: p.sections.reduce((a, s) => a + s.count, 0) }`;
// 照畫面作答：good＝照答案卷（right／raw）、否則故意答錯；每題點選項或打字、按「下一題」，最後交卷（有空白題按「確定交卷」）
const ANSWER = good => `const sleep = ms => new Promise(r => setTimeout(r, ms)), T = KidsPaperTake, ON = T.online, H = window.MG && MG.H, good = ${good};
  const typed = q => { const a = q.raw && q.raw.a; if (q.type === 'text') return q.raw.answer; if (q.type === 'num') return H.toDec(a) || a[0] + '/' + a[1];
    const r = H.R(a); if (q.raw.mixed && r[0] > r[1]) { const w = Math.floor(r[0] / r[1]); return { w: String(w), n: String(r[0] - w * r[1]), d: String(r[1]) }; } return r[1] === 1 ? { w: String(r[0]) } : { n: String(r[0]), d: String(r[1]) }; };
  let n = 0;
  for (let k = 0; k < ON.length; k++) for (let i = 0; i < ON[k].items.length; i++) {
    const S = T.state, q = ON[k].items[i]; if (S.s !== k || S.i !== i) return 'pos ' + k + ':' + i + ' ≠ ' + S.s + ':' + S.i;
    if (q.type === 'mc') document.querySelectorAll('.tk-opt')[good ? q.right : (q.right + 1) % q.opts.length].click();
    else if (q.type === 'frac') { const v = good ? typed(q) : { n: '1', d: '997' }; ['w', 'n', 'd'].forEach(f => { const x = document.querySelector('[data-f="' + f + '"]'); x.value = v[f] || ''; }); document.querySelector('[data-f="n"]').dispatchEvent(new Event('input', { bubbles: true })); }
    else { const x = document.querySelector('#tk-v'); x.value = good ? typed(q) : 'zzz999'; x.dispatchEvent(new Event('input', { bubbles: true })); }
    n++; const nx = document.querySelector('#tk-next'); if (!nx.disabled) { nx.click(); await sleep(5); }
  }
  document.querySelector('#tk-sub').click(); await sleep(20); const sure = document.querySelector('#tk-sure'); if (sure) sure.click(); await sleep(50);
  const P = T.paper, R = T.result, again = KidsPaper.score(window, P, T.state.ans), sheet = KidsPaper.resolve(window, P);
  const ansSheet = {}; sheet.sections.forEach(s => s.items.forEach(q => { ansSheet[q.no] = q.ans; }));
  const on = R.res.filter(r => !r.skip), t = document.querySelector('#tk-app').innerText;
  return { n, done: T.state.done, got: R.got, max: R.max, again: [again.got, again.max], onN: on.length, okN: on.filter(r => r.ok).length, sameAns: on.every(r => r.ans === ansSheet[r.q.no]),
    ids: on.map(r => r.q.id), rows: document.querySelectorAll('.tk-t tbody tr').length, secs: P.sections.length, pct: (t.match(/(\\d+)\\s*分\\n/) || [])[1], t }`;
const BOOK = `const a = JSON.parse(localStorage.getItem('kids_mistakes') || '{}'), e = JSON.parse(localStorage.getItem('ke_mistakes') || '{}'); return Object.keys(a).flatMap(s => Object.keys(a[s]).filter(k => !a[s][k].d)).concat(Object.keys(e).filter(k => !e[k].d))`;

async function runAll() {
  await size(1180, 820);
  const PAPERS = [['g5', 'english'], ['g5', 'math'], ['g5', 'chinese'], ['g5', 'science'], ['g5', 'social'], ['g7', 'english'], ['g7', 'math'], ['g7', 'chinese'], ['g7', 'science'], ['g7', 'social'], ['g8', 'chinese'], ['g8', 'english']];
  let anySkip = 0;
  for (const [isl, subj] of PAPERS) {
    const t = isl + ' ' + subj;
    await go('/paper/take.html#p=bad'); await ev(SEED); const keep0 = await ev(KEEP);
    const M = await ev(MAKE(isl, subj, 'pb-' + isl + subj));
    await go('/paper/take.html#p=' + M.enc);
    const I = await ev(`const t = document.querySelector('#tk-app').innerText; return { t, go: !!document.querySelector('#tk-go'), skip: (KidsPaperTake.paper.onlineSkip || []).length, off: KidsPaperTake.online.every(o => !(KidsPaperTake.paper.onlineSkip || []).includes(o.sec.cat) && o.items.every(q => !q.off)), html: document.body.innerText + [...document.querySelectorAll('a[href],[data-copy-ok]')].map(a => ' ' + (a.getAttribute('href') || 'copy')).join('') }`);
    const hasOff = await ev(`return KidsPaperTake.resolved.sections.some((s, si) => (KidsPaperTake.paper.onlineSkip || []).includes(s.cat) || s.items.some(q => q.off))`);
    anySkip += hasOff ? 1 : 0;
    assert(I.go && I.off && (/這幾種題目請用紙本寫/.test(I.t) === hasOff), t + '：說明頁有開始鈕、線上不出只能印的題、紙本說明' + (hasOff ? '有' : '沒有') + ' ' + JSON.stringify(M.cats) + ' skip=' + M.skip);
    assert(!/make\.html|print\.html|listen\.html|answer=1|parent|copy|答案卷|家長/.test(I.html), t + '：說明頁沒有家長功能（文字、連結、複製鈕）');
    await ev(`document.querySelector('#tk-go').click(); return 1`); await sleep(100);
    const A = await ev(ANSWER(true));
    assert(A.done && A.n === A.onN && A.got === A.max && A.max > 0 && A.okN === A.onN && A.again.join() === [A.got, A.max].join() && A.pct === '100', t + `：全對 ${A.got}/${A.max}（${A.n} 題）＝100 分、畫面分數＝KidsPaper.score ` + JSON.stringify([A.got, A.max, A.again, A.pct, A.okN, A.onN, typeof A === 'string' ? A : '']));
    assert(A.sameAns && A.rows === A.secs, t + '：逐題正解＝答案卷、各大題得分 ' + A.rows + ' 列');
    assert(/沒有算進今天的每日清單，也不給學習幣/.test(A.t) && /全部答對，錯題本沒有新增/.test(A.t), t + '：交卷寫明不算每日清單、不給學習幣');
    // 再寫一次：全錯
    await ev(`document.querySelector('#tk-again').click(); return 1`); await sleep(100);
    const B = await ev(ANSWER(false)), book = await ev(BOOK);
    assert(B.done && B.got === 0 && B.max === A.max && B.again.join() === '0,' + A.max && B.okN === 0 && B.pct === '0', t + '：全錯＝0 分 ' + JSON.stringify([B.got, B.max, B.pct]));
    const miss = B.ids.filter(id => !book.includes(id));
    assert(!miss.length && /已經放進錯題本/.test(B.t) && /❌ 答錯/.test(B.t) && /正確答案：/.test(B.t), t + '：答錯的 ' + B.ids.length + ' 題都進錯題本 ' + miss.slice(0, 3));
    if (isl === 'g5' && subj === 'math') { await ev(`window.scrollTo(0, 0); return 1`); await shot('1180-result-wrong.png'); }
    // 重新整理：成績還在、錯題不重複記
    const w1 = await ev(`return localStorage.getItem('kids_mistakes') + localStorage.getItem('ke_mistakes')`); await reload();
    assert(await ev(`return !!document.querySelector('.tk-score') && KidsPaperTake.state.done`) && w1 === await ev(`return localStorage.getItem('kids_mistakes') + localStorage.getItem('ke_mistakes')`), t + '：交卷後重新整理＝成績還在、錯題沒重複記');
    assert(await ev(KEEP) === keep0 && await ev(`return !window.KidsCoins && !window.KidsDaily`), t + '：學習幣、每日清單、單元完成都沒動（也沒載 kids-coins／kids-daily）');
  }
  assert(anySkip >= 2, '至少兩份卷有只能印的題（紙本說明有測到）' + anySkip);
}

// 續答、聽力 3 次、大題切換
async function resume() {
  await size(1180, 820);
  await go('/paper/take.html#p=bad'); await ev(SEED);
  const M = await ev(MAKE('g5', 'english', 'pb-resume'));
  await go('/paper/take.html#p=' + M.enc); await ev(`document.querySelector('#tk-go').click(); return 1`); await sleep(100);
  const L = await ev(`const T = KidsPaperTake, o = T.online[0], b = () => document.querySelector('#tk-play'); if (o.sec.cat !== 'listen' || !o.items[0].parts) return null;
    const out = []; for (let i = 0; i < 4; i++) { const x = b(); out.push(x.disabled); x.click(); await new Promise(r => setTimeout(r, 30)); } out.push(b().disabled, b().textContent); return out`);
  assert(L && L.slice(0, 3).every(x => !x) && L[3] === true && L[4] === true && /已經播 3 次/.test(L[5]), '聽力：每題最多播 3 次 ' + JSON.stringify(L));
  await shot('1180-listen.png');
  // 寫 3 題、跳到第二大題第 2 題打字
  const A = await ev(`const sleep = ms => new Promise(r => setTimeout(r, ms)), T = KidsPaperTake;
    for (let i = 0; i < 3; i++) { document.querySelectorAll('.tk-opt')[1].click(); document.querySelector('#tk-next').click(); await sleep(5); }
    const k = T.online.findIndex(o => o.items.some(q => q.type === 'text')), j = T.online[k].items.findIndex(q => q.type === 'text');
    document.querySelector('[data-s="' + k + '"]').click(); await sleep(5); document.querySelector('[data-n="' + j + '"]').click(); await sleep(5);
    const x = document.querySelector('#tk-v'); x.value = 'hello there'; x.dispatchEvent(new Event('input', { bubbles: true }));
    return { s: T.state.s, i: T.state.i, ans: JSON.stringify(T.state.ans), plays: JSON.stringify(T.state.plays), cur: document.querySelector('.tk-sec[aria-current]').textContent }`);
  const ss = await ev(`return sessionStorage.getItem('kids_paper_take')`);
  await reload();
  const B = await ev(`const T = KidsPaperTake; return T.state && { s: T.state.s, i: T.state.i, ans: JSON.stringify(T.state.ans), plays: JSON.stringify(T.state.plays), v: document.querySelector('#tk-v').value, cur: document.querySelector('.tk-sec[aria-current]').textContent }`);
  assert(ss && B && B.s === A.s && B.i === A.i && B.ans === A.ans && B.plays === A.plays && B.v === 'hello there' && B.cur === A.cur, '重新整理接著寫：同一大題同一題、作答和聽力次數都在 ' + JSON.stringify([A, B]));
  await ev(`document.querySelector('[data-s="0"]').click(); return 1`);
  assert(await ev(`return document.querySelector('#tk-play').disabled`), '重新整理後播過 3 次的聽力還是不能再播');
  // 交卷前提示幾題沒寫；繼續寫＝收掉
  const Q = await ev(`const T = KidsPaperTake, all = T.online.reduce((n, o) => n + o.items.length, 0); document.querySelector('#tk-sub').click(); const t = document.querySelector('#tk-msg').innerText; document.querySelector('#tk-stay').click(); return { all, t, done: T.state.done, after: document.querySelector('#tk-msg').innerText }`);
  assert(Q.t.includes('還有 ' + (Q.all - 4) + ' 題沒寫') && !Q.done && Q.after === '', '交卷前提示還有幾題沒寫、按繼續寫收掉 ' + Q.t.slice(0, 30));
  // 換一份卷子（同一個分頁）：不接上一份的作答
  const M2 = await ev(MAKE('g5', 'math', 'pb-other'));
  await go('/paper/take.html#p=' + M2.enc);
  assert(await ev(`return !!document.querySelector('#tk-go') && !KidsPaperTake.state`), '同一個分頁打開別份卷子＝從說明頁開始');
}

// 錯誤：連結壞掉、題庫載不到、沒登入、額度沒過
async function errs() {
  await size(375, 812);
  for (const h of ['', '#p=', '#p=abc', '#p=' + Buffer.from('{"v":1}').toString('base64url')]) {
    await go('/paper/take.html' + h);
    assert(await ev(`return /連結打不開/.test(document.querySelector('#tk-app').innerText) && !document.querySelector('#tk-go')`), '連結壞掉 ' + JSON.stringify(h) + '：寫明打不開');
  }
  await ev(SEED); await shot('375-bad-link.png');
  const M = await ev(MAKE('g5', 'math', 'pb-err'));
  BLOCK = /math\/grade\//; await go('/paper/take.html#p=' + M.enc); BLOCK = null;
  assert(await ev(`return /題目載不出來/.test(document.querySelector('#tk-app').innerText) && !!document.querySelector('#tk-retry')`), '題庫載不到：寫明再試一次');
  await ev(`document.querySelector('#tk-retry').click(); return 1`); await sleep(800); await ready();
  assert(await ev(`return !!document.querySelector('#tk-go')`), '題庫載不到：按再試一次＝載得到就到說明頁');
  await ev(`KidsAuth.requireLogin = () => false; document.querySelector('#tk-go').click(); return 1`);
  assert(await ev(`return /要先登入/.test(document.querySelector('#tk-app').innerText) && !KidsPaperTake.state && !sessionStorage.getItem('kids_paper_take')`), '沒登入：寫明要先登入、不開始');
  await shot('375-login.png');
  await ev(`KidsAuth.requireLogin = () => true; window.__rt = null; KidsAuth.startActivity = (k, r) => { window.__k = k; window.__rt = r; return false; }; document.querySelector('#tk-go').click(); return 1`);
  assert(await ev(`return !KidsPaperTake.state && window.__k === 'math' && typeof window.__rt === 'function'`), '額度沒過：不開始（startActivity 收到科目 math）');
  await ev(`KidsAuth.startActivity = () => true; window.__rt(); return 1`);
  const s1 = await ev(`return KidsPaperTake.state && KidsPaperTake.state.pid`);
  await ev(`document.querySelectorAll('.tk-opt').length && document.querySelectorAll('.tk-opt')[0].click(); window.__rt(); return 1`);
  assert(s1 && await ev(`return KidsPaperTake.state.pid`) === s1, '額度：後端說可以才開始，作答中 retry 晚到不重來');
  // 重新整理接回作答時沒登入：寫明要先登入
  await ev(`localStorage.removeItem('kids_jwt'); return 1`); await cdp('Page.reload'); await sleep(1500);
  for (let i = 0; i < 100 && await ev(`return /準備題目中|載入中/.test(document.querySelector('#tk-app').innerText)`); i++) await sleep(100);
  const ln = await ev(`return document.querySelector('#tk-app').innerText`);
  assert(/要先登入/.test(ln),'接著寫時沒登入：寫明要先登入 ' + ln.slice(0, 40));
  await ev(`localStorage.setItem('kids_jwt', 'x'); document.querySelector('#tk-go').click(); return 1`);
  assert(await ev(`return KidsPaperTake.state.pid === ${JSON.stringify(s1)} && KidsPaperTake.state.ans[0][KidsPaperTake.online[0].items[0].qi] === 0 && !!document.querySelector('.tk-opt.on')`), '登入後再按開始作答＝接回原本的作答');
}

// 換帳號（好幾個孩子共用一台 iPad）：kids_paper_take 記作答的帳號；重新整理時登入的是別的帳號＝丟掉舊作答、回說明頁；沒登入＝先收著，登入別的帳號再按開始＝從頭來
const TOK = sub => { const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'); return b({ alg: 'x' }) + '.' + b({ sub, exp: Math.floor(Date.now() / 1000) + 864e4 }) + '.x'; };
async function accounts() {
  await size(1180, 820);
  await go('/paper/take.html#p=bad'); await ev(SEED); await ev(`localStorage.setItem('kids_jwt', '${TOK('kidA')}'); return 1`);
  const M = await ev(MAKE('g5', 'math', 'pb-acct'));
  const start = async () => { await go('/paper/take.html#p=' + M.enc); await ev(`document.querySelector('#tk-go').click(); await new Promise(r => setTimeout(r, 50)); document.querySelectorAll('.tk-opt')[1].click(); return 1`); };
  const st = () => ev(`const T = KidsPaperTake, s = JSON.parse(sessionStorage.getItem('kids_paper_take') || 'null'); return { who: s && s.who, pid: T.state && T.state.pid, ans: T.state && JSON.stringify(T.state.ans), intro: !!document.querySelector('#tk-go') && !document.querySelector('.tk-q'), q: !!document.querySelector('.tk-q') }`);
  await start(); const a = await st();
  assert(a.who === 'kidA' && a.q, '換帳號：作答存檔記著帳號 kidA ' + a.who);
  await reload(); const same = await st(); assert(same.q && same.pid === a.pid && same.ans === a.ans, '換帳號：同一個帳號重新整理＝接著寫');
  await ev(`localStorage.setItem('kids_jwt', '${TOK('kidB')}'); return 1`); await reload(); const b = await st();
  assert(b.intro && !b.pid && b.who === null, '換帳號：重新整理時換成 kidB＝舊作答丟掉、回說明頁 ' + JSON.stringify(b));
  await ev(`document.querySelector('#tk-go').click(); return 1`); const b2 = await st();
  assert(b2.q && b2.who === 'kidB' && b2.pid !== a.pid && !/[0-9]/.test(b2.ans), 'kidB 開始作答＝新的一份、沒有 kidA 的答案 ' + b2.ans);
  await ev(`localStorage.setItem('kids_jwt', '${TOK('kidA')}'); return 1`); await start(); const c = await st();
  await ev(`localStorage.removeItem('kids_jwt'); return 1`); await cdp('Page.reload'); await sleep(1500); for (let i = 0; i < 100 && await ev(`return /準備題目中|載入中/.test(document.querySelector('#tk-app').innerText)`); i++) await sleep(100);
  const d = await st(); assert(d.who === 'kidA' && !d.q && /要先登入/.test(await ev(`return document.querySelector('#tk-app').innerText`)), '換帳號：沒登入＝作答先收著、寫明要登入');
  await ev(HOOK); await ev(`localStorage.setItem('kids_jwt', '${TOK('kidB')}'); document.querySelector('#tk-go').click(); return 1`); const e = await st();
  assert(e.q && e.who === 'kidB' && e.pid !== c.pid && !/[0-9]/.test(e.ans), '換帳號：登出後登入 kidB 再按開始＝從頭來，不接 kidA 的作答');
}

// 三種寬度截圖：說明頁、選擇題（有題組短文／圖）、填答題、成績頁
async function shots() {
  for (const [w, h] of [[375, 812], [820, 1180], [1180, 820]]) {
    await size(w, h);
    for (const [isl, subj, name] of [['g5', 'math', 'math'], ['g7', 'social', 'social'], ['g5', 'english', 'english']]) {
      await go('/paper/take.html#p=bad'); await ev(SEED); const M = await ev(MAKE(isl, subj, 'pb-shot'));
      await go('/paper/take.html#p=' + M.enc);
      let L = await ev(LOOK); assert(!L.small.length && !L.over.length && L.fit, `${w} ${name} 說明頁：字 ≥ 11px、不破版 ` + JSON.stringify(L));
      if (name === 'math') await shot(`${w}-intro.png`);
      await ev(`document.querySelector('#tk-go').click(); return 1`); await sleep(100);
      // 每種題型各看一題（選擇、題組、填答、分數、聽力）
      const seen = await ev(`const T = KidsPaperTake, out = []; T.online.forEach((o, k) => { const ts = {}; o.items.forEach((q, i) => { const t = q.type + (q.ctx ? '+ctx' : '') + (q.parts ? '+listen' : '') + (q.raw && q.raw.type === 'reorder' ? '+reorder' : '') + (/<svg/.test(q.stem) ? '+svg' : ''); if (!(t in ts)) { ts[t] = 1; out.push([k, i, o.sec.cat + ':' + t]); } }); }); return out`);
      for (const [k, i, tag] of seen) {
        await ev(`document.querySelector('[data-s="${k}"]').click(); document.querySelector('[data-n="${i}"]').click(); window.scrollTo(0, 0); return 1`);
        L = await ev(LOOK); assert(!L.small.length && !L.over.length && L.fit, `${w} ${name} ${tag}：字 ≥ 11px、不破版 ` + JSON.stringify(L));
        if (/group|svg|listen|frac|reorder/.test(tag) || tag === 'mc:mc') await shot(`${w}-${name}-${tag.replace(/[^a-z0-9]+/g, '-')}.png`);
      }
      await ev(`document.querySelector('#tk-sub').click(); document.querySelector('#tk-sure').click(); window.scrollTo(0, 0); return 1`); await sleep(100);
      L = await ev(LOOK); assert(!L.small.length && !L.over.length && L.fit, `${w} ${name} 成績頁：字 ≥ 11px、不破版 ` + JSON.stringify(L));
      if (name === 'math') await shot(`${w}-result.png`);
    }
  }
  await size(1180, 820);
}

async function main() {
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const only = process.env.PB_ONLY;
  if (!only || only === 'errs') await errs();
  if (!only || only === 'resume') await resume();
  if (!only || only === 'acct') await accounts();
  if (!only || only === 'shots') await shots();
  if (!only || only === 'all') await runAll();
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pbb-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) && !(BLOCK && BLOCK.test(u))) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    const errs = errors.filter(m => !/ERR_FAILED|BlockedByClient|Failed to load|Failed to fetch/.test(m));
    assert(!errs.length, 'no JS errors ' + errs.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); }
  log.forEach(l => console.log(l));
  console.log(code ? 'paper-browser FAILED' : 'paper-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
