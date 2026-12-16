// test/en-write-browser.js — ✍️ 完整句子書寫 headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連；1180×820、820×1180、375×812）
//   A 五上 U3 練習頁有書寫卡 → 做一輪 9 題：輸入框關掉自動大寫／更正／拼字檢查；第 1 次錯只說哪一種錯、不給答案；第 2 次還錯才給答案；改到對；彎引號＋句尾空白照收
//   B 紀錄：ke_log 每題一筆（第一次寫的）、錯的進 ke_mistakes；kids_daily 沒動（不算今天英文題數）、練習次數、單元完成沒動
//   C 錯題庫重做：同一套批改、照舊不算每日題數
//   D 練滿 2 次鎖住的單元：鎖卡上有「✍️ 完整句子書寫」，點了照樣能寫；國一、國二單元沒有書寫卡；五下、六上、六下各做一輪（A～C 同一套檢查）
//   E 沒改就再按一次（連點、按住 Enter）不算第二次；全形標點算對＋灰字提醒；長句自動長高；鍵盤遮住下半頁時，回饋捲到看得到的地方
//   F 學習幣：一個單元每輪解鎖只報 2 回（跟課本專屬題一樣），整冊重來再 2 回
// 用法：node test/en-write-browser.js [網站資料夾]；EW_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑；EW_PD＝除錯 port
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.EW_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.EW_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
// 假登入（頁面載入前；沒有登入票＝不會跟帳號同步）
const AUTH = `(() => { let ka; Object.defineProperty(window, 'KidsAuth', { configurable: true, get() { return ka; }, set(v) { ka = v; try { v.configured = () => true; v.isLoggedIn = () => true; v.requireLogin = () => true; v.startActivity = () => true; } catch (e) { } } }); })();`;
let ws, seq = 0; const pend = new Map(), errors = [], log = [], fails = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
let nav = 0; async function go(hash) { await cdp('Page.navigate', { url: ORIGIN + '/index.html?n=' + (++nav) + hash }); await sleep(300); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(700); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(200); };
async function shot(name) { if (!OUT) return; await sleep(500); const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); }, J = JSON.stringify;
const SEED = extra => `localStorage.clear(); sessionStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); ${extra || ''}; return 1`;
// 像真的打字一樣：把字放進輸入框（含事件）、按「送出」，回傳回饋
const send = async t => ev(`const i = document.getElementById('ans'); i.focus(); i.value = ${J(t)}; i.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('ok').click(); await new Promise(r => setTimeout(r, 60));
  const f = document.querySelector('#fb .fb'); return { ok: !!(f && f.classList.contains('ok')), txt: f ? f.innerText : '', g: [...document.querySelectorAll('#fb .wr-g')].map(x => x.dataset.g).join(), next: !!document.getElementById('next'), dis: i.disabled, val: i.value }`);
const cur = `const id = document.querySelector('.qcard').dataset.qid, q = KEApp.engine ? KEApp.engine.get(id) : null; return { id, q }`;
const Q = async () => ev(`const id = document.querySelector('.qcard').dataset.qid, i = document.getElementById('ans'), r = i.getBoundingClientRect(); window.__E = window.__E || new KE.Engine({ words: DATA_WORDS, phrases: DATA_PHRASES, roots: DATA_ROOTS, grammar: DATA_GRAMMAR, patterns: DATA_PATTERNS, textbook: DATA_TEXTBOOK }); const q = __E.get(id);
  return { id, type: q.type, kind: q.kind, answer: q.answer, attr: ['autocapitalize', 'autocorrect', 'autocomplete', 'spellcheck'].map(a => i.getAttribute(a)).join(), hs: document.documentElement.scrollWidth > innerWidth + 1, in: r.left >= 0 && r.right <= innerWidth + 1, head: document.querySelector('.top h1').textContent }`);
const ST = `const L = k => JSON.parse(localStorage.getItem(k) || 'null'); const t = KidsDaily.today(), e = t.rows.find(r => r.key === 'e'); return { log: (L('ke_log') || []).map(x => [x.id, x.ok, x.y]), mk: L('ke_mistakes') || {}, dd: L('kids_daily'), done: L('kids_done'), e: e && e.n, lk: KidsLock.state('tb:' + (window.__U || 'hanlin-5-u3')).n }`;

async function round(w0, id = 'hanlin-5-u3') {
  const w = w0 + (id === 'hanlin-5-u3' ? '' : ' ' + id.slice(7)), g = +id[7] > 6 ? 'G6' : 'G5';
  await go(''); await ev(SEED(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: '${g}', gview: '${g}' }))`)); await go('#tb/' + id + '/practice');
  const c = await ev(`const s = document.getElementById('tbwr'); s.scrollIntoView(); return { t: s.innerText, hs: document.documentElement.scrollWidth > innerWidth + 1 }`); await shot(`write-card-${w}`);
  assert(/完整句子書寫/.test(c.t) && /9 題/.test(c.t) && /不算今天的英文題數/.test(c.t) && !c.hs, `A1 ${w} 練習頁有書寫卡`);
  await ev(`document.getElementById('tbwrgo').click(); return 1`); await sleep(500);
  const ids = [], wrong = [];
  for (let k = 0; k < 9; k++) {
    const q = await Q(); ids.push(q.id);
    if (k === 0) { await shot(`write-q1-${w}`); assert(q.attr === 'off,off,off,false' && /完整句子書寫/.test(q.head), `A2 ${w} 輸入框關掉自動大寫／更正／拼字檢查 ${q.attr}`); }
    assert(q.type === 'tb-write' && !q.hs && q.in, `A3 ${w} 第 ${k + 1} 題 ${q.id} 不破版`);
    const badT = q.answer.charAt(0).toLowerCase() + q.answer.slice(1, -1);   // 句首小寫、沒有句尾標點
    if (k % 3 === 0) {
      wrong.push(q.id);
      const a = await send(badT); if (k === 0) await shot(`write-err1-${w}`);
      assert(!a.ok && /句首要大寫/.test(a.txt) && /句尾少了/.test(a.txt) && a.g === 'w' && !a.txt.includes(q.answer) && !a.next && !a.dis && a.val === badT, `A4 ${w} 第 1 次錯：說哪一種錯、不給答案、可以直接改 ${J(a.txt)}`);
      if (k === 0) {
        const b = await send(q.answer.slice(0, -1)); await shot(`write-err2-${w}`);
        assert(!b.ok && b.txt.includes(q.answer) && !/句首要大寫/.test(b.txt) && b.next && !b.dis, `A5 ${w} 第 2 次還錯：給答案、還能改、也能下一題`);
      }
      const d = await send(q.answer); assert(d.ok && /改對了/.test(d.txt) && d.dis && d.next, `A6 ${w} 當場改到對`);
    } else { const d = await send(q.answer.replace(/'/g, '’') + ' '); if (k === 1) await shot(`write-ok-${w}`); assert(d.ok && /整句都寫對/.test(d.txt), `A7 ${w} 彎引號＋句尾空白判對 ${q.answer}`); }
    await ev(`document.getElementById('next').click(); return 1`); await sleep(250);
  }
  const R = await ev(`return { h: location.hash, score: document.querySelector('.score').textContent, hs: document.documentElement.scrollWidth > innerWidth + 1 }`); await shot(`write-result-${w}`);
  assert(R.h === '#result' && R.score === '6 / 9' && !R.hs, `A8 ${w} 結果 ${J(R)}`);
  const s = await ev(`window.__U = '${id}'; ` + ST);
  assert(s.log.length === 9 && s.log.map(x => x[0]).join() === ids.join() && s.log.filter(x => !x[1]).map(x => x[0]).join() === wrong.join() && s.log.every(x => x[2] === 'tb-write'), `B1 ${w} ke_log 每題一筆、記第一次寫的`);
  assert(Object.keys(s.mk).sort().join() === wrong.slice().sort().join() && Object.values(s.mk).every(m => m.c === 0 && m.w === 1), `B2 ${w} 寫錯的 3 題進錯題庫（格式照舊）`);
  assert(s.dd === null && s.e === 0 && !(s.done && (s.done.tb || s.done.n)) && !s.lk, `B3 ${w} 不算今天英文題數（${s.e}）、練習次數、單元完成 ${J([s.dd, s.done, s.lk])}`);
  // C 錯題庫
  await go('#mistakes'); await ev(`document.getElementById('onlym').click(); return 1`); await sleep(400);
  let got = 0, other = 0; for (let k = 0; k < 12; k++) { if ((await ev('return location.hash')) !== '#quiz') break; const q = await Q(); const d = await send(q.answer); if (q.type === 'tb-write') { got++; if (!d.ok) fails.push('C redo ' + q.id); } else other++; await ev(`document.getElementById('next').click(); return 1`); await sleep(200); }
  const s2 = await ev(ST);
  assert(got === 3 && wrong.every(id => s2.mk[id].c === 1) && s2.e === other, `C1 ${w} 錯題庫重做：同一套批改、連對 1 次、不算每日題數（每日只多了回合保底補的一般題）${J([got, other, s2.e])}`);
}
// E 輸入框：連點、按住 Enter、全形、長句、鍵盤遮擋
async function input(w, h) {
  await go(''); await ev(SEED()); await go('#tb/hanlin-5-u3/practice'); await ev(`document.getElementById('tbwrgo').click(); return 1`); await sleep(400);
  const q = await Q(), bad = q.answer.charAt(0).toLowerCase() + q.answer.slice(1);
  await send(bad); const a = await send(bad), k = await ev(`const i = document.getElementById('ans'), n = JSON.parse(localStorage.getItem('ke_log')).length; document.getElementById('ok').click(); document.getElementById('ok').click(); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    const x = !!document.getElementById('next'); i.value = ${J(q.answer.slice(0, -1))}; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', repeat: true, bubbles: true, cancelable: true })); const y = !!document.getElementById('next'); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true })); const c = !!document.getElementById('next'); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, bubbles: true, cancelable: true })); const s = !!document.getElementById('next'); return { x, y, c, s, n, tag: i.tagName }`);
  assert(!a.ok && !a.next && !k.x && !k.y && !k.c && !k.s && k.n === 1, `E1 ${w} 沒改再送、連點、按住 Enter、選字 Enter（含 Safari 的 keyCode 229）都不算第二次 ${J([a.next, k])}`);
  // 鍵盤打開（把 visualViewport 變矮、發 resize）：改一個字再送 → 輸入框下面的回饋在鍵盤上面看得到
  const kb = w > h ? 400 : w < 600 ? 336 : 360;
  const v = await ev(`const vv = visualViewport, H = innerHeight - ${kb}; Object.defineProperty(vv, 'height', { configurable: true, get: () => H }); window.scrollTo(0, 0); vv.dispatchEvent(new Event('resize')); window.scrollTo(0, 0); const i = document.getElementById('ans'); i.value = ${J(bad.slice(0, -1))}; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); await new Promise(r => setTimeout(r, 200));
    const top = document.querySelector('.top').getBoundingClientRect().bottom, R = s => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; }; return { H, top: Math.round(top), box: R('#ans'), fb: R('#fb .wr'), head: R('#fb .fbh'), li: R('#fb li') }`); await shot(`write-kb-${w}`);
  assert(v.head[0] >= v.top && v.head[1] <= v.H && v.li[1] <= v.H && v.box[0] >= v.top - 1 && (v.fb[1] <= v.H || v.box[0] - v.top <= 10), `E2 ${w} 鍵盤打開：輸入框、回饋標題、第一條提示都在鍵盤上面、放不下時輸入框貼著頁首 ${J(v)}`);
  const full = q.answer.replace(/,/g, '，').replace(/\./g, '。').replace(/\?/g, '？').replace(/'/g, '＇'), f = await send(full);
  const g = await ev(`await new Promise(r => setTimeout(r, 100)); const r = document.getElementById('next').getBoundingClientRect(), t = document.querySelector('.top').getBoundingClientRect().bottom; return { fw: !!document.querySelector('.wr-fw'), next: [Math.round(r.top), Math.round(r.bottom)], H: visualViewport.height, t }`);
  assert(f.ok && g.fw && g.next[1] <= g.H && g.next[0] >= g.t, `E3 ${w} 全形標點算對、有灰字提醒、「下一題」看得到 ${full} ${J(g)}`);
  // 寫對後按返回再前進：輸入框是空的，再打同一句也要有反應，而且不多記一筆
  await ev(`delete visualViewport.height; history.back(); return 1`); await sleep(400); await ev(`history.forward(); return 1`); await sleep(400);
  const b0 = await ev(`return document.getElementById('ans').value`), b1 = await send(full), bn = await ev(`return JSON.parse(localStorage.getItem('ke_log')).length`); assert(b0 === '' && b1.ok && b1.next && bn === 1, `E5 ${w} 返回再前進，再打同一句有反應、不多記 ${J([b0, b1.next, bn])}`);
  await ev(`const nx = document.getElementById('next'); if (nx) nx.click(); return 1`); await sleep(200);
  const L = await ev(`const i = document.getElementById('ans'), a = i.offsetHeight; i.value = "No, it isn't on Yellow Street. The bookstore is on Green Street."; i.dispatchEvent(new Event('input', { bubbles: true })); return { tag: i.tagName, a, b: i.offsetHeight, over: i.scrollHeight - i.clientHeight, wide: i.scrollWidth - i.clientWidth, hs: document.documentElement.scrollWidth > innerWidth + 1 }`); await shot(`write-long-${w}`);
  assert(L.tag === 'TEXTAREA' && L.over <= 0 && L.wide <= 0 && !L.hs && (w > 600 || L.b > L.a), `E4 ${w} 長句整句看得到 ${J(L)}`);
}
// F 學習幣：先放 n 題以前寫過的紀錄，做一輪全對，看有沒有送 practice_round
async function coins() {
  const U = 'hanlin-8-u1';   // 六下單元：同樣每輪 2 回
  const RD = 'fffaaazzz';
  for (const [old, agg, done, pay, why, id = 'hanlin-5-u3'] of [['', 0, '', 1, '第 1 回'], [RD, 0, '', 1, '第 2 回'], [RD + 'fazff' + 'fffa', 0, '', 1, '錯題庫重寫、沒寫完的回合不佔次數'], [RD + 'f' + RD, 0, '', 0, '第 3 回不給'], [RD, 9, '', 0, '壓縮過的舊紀錄也算'], [RD + RD, 0, '0030', 1, '整冊重來後再給'], [RD.repeat(4), 0, '0030', 0, '重來後也是 2 回'], [RD, 0, '', 1, '六下第 2 回', U], [RD + RD, 0, '', 0, '六下第 3 回不給', U]]) {
    const log = [...old].map((c, i) => ({ t: 1.79e12 + i, id: `tb:${id}:wr:${c}${i % 6 + 1}`, m: 'textbook', k: 'textbook:' + id, y: 'tb-write', ok: 0, a: 'x', r: 'r' + i }));
    await go(''); await ev(SEED(`localStorage.setItem('ke_log', ${J(J(log))}); ${agg ? `localStorage.setItem('ke_agg', ${J(J({ cut: 1, agg: { 'tb:hanlin-5-u3:wr:z1': { n: agg, k: 0 } } }))});` : ''} ${done ? `localStorage.setItem('kids_done', ${J(J({ n: { t5: done } }))});` : ''}`)); await go('#tb/' + id + '/practice');
    await ev(`window.__R = []; const o = KidsCoins.report; KidsCoins.report = x => { __R.push(x); return Promise.resolve(null); }; document.getElementById('tbwrgo').click(); return 1`); await sleep(300);
    for (let k = 0; k < 9; k++) { const q = await Q(); await send(q.answer); await ev(`document.getElementById('next').click(); return 1`); await sleep(120); }
    const r = await ev(`return { h: location.hash, R: __R }`); assert(r.h === '#result' && r.R.length === pay && (!pay || (r.R[0].item === 'english:textbook' && r.R[0].correct === 9 && r.R[0].total === 9)), `F ${why}：送 ${r.R.length} 次`);
  }
}
async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: AUTH });
  for (const [w, h] of [[1180, 820], [820, 1180], [375, 812]]) { await size(w, h); for (const id of ['hanlin-5-u3', ...{ 1180: ['hanlin-6-u4', 'hanlin-8-u3'], 820: ['hanlin-7-u2'], 375: ['hanlin-8-u2', 'hanlin-6-u3'] }[w]]) await round(w, id); await input(w, h); }
  await size(1180, 820); await coins();
  // D 鎖住、其他單元
  await ev(SEED(`localStorage.setItem('kids_done', JSON.stringify({ n: { t5: '0020' } }))`)); await go('#tb/hanlin-5-u3/practice');
  const L = await ev(`const b = [...document.querySelectorAll('[data-kl-alt]')].find(x => /完整句子書寫/.test(x.textContent)); const r = { locked: KidsLock.isLocked('tb:hanlin-5-u3'), b: !!b, go: !!document.getElementById('tbgo') }; return r`); await shot('write-locked-1180');
  assert(L.locked && L.b && !L.go, 'D1 練滿 2 次鎖住：鎖卡上有書寫練習 ' + J(L));
  await ev(`[...document.querySelectorAll('[data-kl-alt]')].find(x => /完整句子書寫/.test(x.textContent)).click(); return 1`); await sleep(400);
  assert((await Q()).type === 'tb-write', 'D2 鎖住的單元照樣能寫句子');
  for (const [id, g] of [['hanlin-5-u1', 'G5'], ['hanlin-5-u2', 'G5'], ['hanlin-5-u4', 'G5'], ['hanlin-6-u1', 'G5'], ['hanlin-7-u4', 'G6'], ['hanlin-8-u4', 'G6'], ['en-g7a-u1', 'J1'], ['en-g8a-u1', 'J2']]) {
    await ev(SEED(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: '${g}', gview: '${g}' }))`)); await go('#tb/' + id + '/practice');
    const r = await ev(`return { go: !!document.getElementById('tbgo'), wr: !!document.getElementById('tbwr') }`); assert(r.go && r.wr === /^hanlin/.test(id), `D3 ${id} ${r.wr ? '有' : '沒有'}書寫卡 ${J(r)}`);
  }
}
(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ewb-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => {}); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => {}); }   // 外連一律擋；換頁時已取消的請求會回錯，不用管
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    assert(!errors.length, '頁面沒有錯誤 ' + errors.slice(0, 3).join(' | '));
  } catch (e) { fails.push(String(e && e.stack || e)); }
  console.log(log.join('\n')); console.log(fails.length ? `en-write-browser FAILED ${fails.length}:\n` + fails.join('\n') : `en-write-browser OK ${log.filter(x => x.startsWith('ok')).length} checks`);
  code = fails.length ? 1 : 0;
  try { chrome.kill(); } catch (e) { } srv.close(); await sleep(400); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
  process.exit(code);
})();