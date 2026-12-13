// test/en-write-browser.js — ✍️ 完整句子書寫 headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連；1180×820 和 375×812）
//   A 五上 U3 練習頁有書寫卡 → 做一輪 9 題：輸入框關掉自動大寫／更正／拼字檢查；第 1 次錯只說哪一種錯、不給答案；第 2 次還錯才給答案；改到對；彎引號＋句尾空白照收
//   B 紀錄：ke_log 每題一筆（第一次寫的）、錯的進 ke_mistakes；kids_daily 沒動（不算今天英文題數）、練習次數、單元完成沒動
//   C 錯題庫重做：同一套批改、照舊不算每日題數
//   D 練滿 2 次鎖住的單元：鎖卡上有「✍️ 完整句子書寫」，點了照樣能寫；國一、國二、五下單元沒有書寫卡
// 用法：node test/en-write-browser.js [網站資料夾]；EW_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑；EW_PD＝除錯 port
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.EW_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.EW_PD || 22300 + Math.floor(Math.random() * 90);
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
const SEED = extra => `localStorage.clear(); sessionStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('kids_notice_1214', '1'); ${extra || ''}; return 1`;
// 像真的打字一樣：把字放進輸入框（含事件）、按「送出」，回傳回饋
const send = async t => ev(`const i = document.getElementById('ans'); i.focus(); i.value = ${J(t)}; i.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('ok').click(); await new Promise(r => setTimeout(r, 60));
  const f = document.querySelector('#fb .fb'); return { ok: !!(f && f.classList.contains('ok')), txt: f ? f.innerText : '', g: [...document.querySelectorAll('#fb .wr-g')].map(x => x.dataset.g).join(), next: !!document.getElementById('next'), dis: i.disabled, val: i.value }`);
const cur = `const id = document.querySelector('.qcard').dataset.qid, q = KEApp.engine ? KEApp.engine.get(id) : null; return { id, q }`;
const Q = async () => ev(`const id = document.querySelector('.qcard').dataset.qid, i = document.getElementById('ans'), r = i.getBoundingClientRect(); window.__E = window.__E || new KE.Engine({ words: DATA_WORDS, phrases: DATA_PHRASES, roots: DATA_ROOTS, grammar: DATA_GRAMMAR, patterns: DATA_PATTERNS, textbook: DATA_TEXTBOOK }); const q = __E.get(id);
  return { id, type: q.type, kind: q.kind, answer: q.answer, attr: ['autocapitalize', 'autocorrect', 'autocomplete', 'spellcheck'].map(a => i.getAttribute(a)).join(), hs: document.documentElement.scrollWidth > innerWidth + 1, in: r.left >= 0 && r.right <= innerWidth + 1, head: document.querySelector('.top h1').textContent }`);
const ST = `const L = k => JSON.parse(localStorage.getItem(k) || 'null'); const t = KidsDaily.today(), e = t.rows.find(r => r.key === 'e'); return { log: (L('ke_log') || []).map(x => [x.id, x.ok, x.y]), mk: L('ke_mistakes') || {}, dd: L('kids_daily'), done: L('kids_done'), e: e && e.n, lk: KidsLock.state('tb:hanlin-5-u3').n }`;

async function round(w) {
  await go(''); await ev(SEED()); await go('#tb/hanlin-5-u3/practice');
  const c = await ev(`const s = document.getElementById('tbwr'); s.scrollIntoView(); return { t: s.innerText, hs: document.documentElement.scrollWidth > innerWidth + 1 }`); await shot(`write-card-${w}`);
  assert(/完整句子書寫/.test(c.t) && /9 題/.test(c.t) && /不算今天的英文題數/.test(c.t) && !c.hs, `A1 ${w} 五上 U3 練習頁有書寫卡`);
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
  const s = await ev(ST);
  assert(s.log.length === 9 && s.log.map(x => x[0]).join() === ids.join() && s.log.filter(x => !x[1]).map(x => x[0]).join() === wrong.join() && s.log.every(x => x[2] === 'tb-write'), `B1 ${w} ke_log 每題一筆、記第一次寫的`);
  assert(Object.keys(s.mk).sort().join() === wrong.slice().sort().join() && Object.values(s.mk).every(m => m.c === 0 && m.w === 1), `B2 ${w} 寫錯的 3 題進錯題庫（格式照舊）`);
  assert(s.dd === null && s.e === 0 && !(s.done && (s.done.tb || s.done.n)) && !s.lk, `B3 ${w} 不算今天英文題數（${s.e}）、練習次數、單元完成 ${J([s.dd, s.done, s.lk])}`);
  // C 錯題庫
  await go('#mistakes'); await ev(`document.getElementById('onlym').click(); return 1`); await sleep(400);
  let got = 0, other = 0; for (let k = 0; k < 12; k++) { if ((await ev('return location.hash')) !== '#quiz') break; const q = await Q(); const d = await send(q.answer); if (q.type === 'tb-write') { got++; if (!d.ok) fails.push('C redo ' + q.id); } else other++; await ev(`document.getElementById('next').click(); return 1`); await sleep(200); }
  const s2 = await ev(ST);
  assert(got === 3 && wrong.every(id => s2.mk[id].c === 1) && s2.e === other, `C1 ${w} 錯題庫重做：同一套批改、連對 1 次、不算每日題數（每日只多了回合保底補的一般題）${J([got, other, s2.e])}`);
}
async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: AUTH });
  for (const [w, h] of [[1180, 820], [375, 812]]) { await size(w, h); await round(w); }
  await size(1180, 820);
  // D 鎖住、其他單元
  await ev(SEED(`localStorage.setItem('kids_done', JSON.stringify({ n: { t5: '0020' } }))`)); await go('#tb/hanlin-5-u3/practice');
  const L = await ev(`const b = [...document.querySelectorAll('[data-kl-alt]')].find(x => /完整句子書寫/.test(x.textContent)); const r = { locked: KidsLock.isLocked('tb:hanlin-5-u3'), b: !!b, go: !!document.getElementById('tbgo') }; return r`); await shot('write-locked-1180');
  assert(L.locked && L.b && !L.go, 'D1 練滿 2 次鎖住：鎖卡上有書寫練習 ' + J(L));
  await ev(`[...document.querySelectorAll('[data-kl-alt]')].find(x => /完整句子書寫/.test(x.textContent)).click(); return 1`); await sleep(400);
  assert((await Q()).type === 'tb-write', 'D2 鎖住的單元照樣能寫句子');
  for (const [id, g] of [['hanlin-5-u1', 'G5'], ['hanlin-5-u2', 'G5'], ['hanlin-5-u4', 'G5'], ['hanlin-6-u1', 'G5'], ['en-g7a-u1', 'J1'], ['en-g8a-u1', 'J2']]) {
    await ev(SEED(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: '${g}', gview: '${g}' }))`)); await go('#tb/' + id + '/practice');
    const r = await ev(`return { go: !!document.getElementById('tbgo'), wr: !!document.getElementById('tbwr') }`); assert(r.go && r.wr === /^hanlin-5/.test(id), `D3 ${id} ${r.wr ? '有' : '沒有'}書寫卡 ${J(r)}`);
  }
}
(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ewb-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${PD}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }); }   // 外連一律擋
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