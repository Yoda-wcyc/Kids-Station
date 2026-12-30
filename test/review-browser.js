// test/review-browser.js — 🔁 複習區 review/index.html（2026-12-31）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）
// 每個舊網址實際開 → 轉到複習區、科目年級冊對；各年級各科列得出單元、線上複習開得起來（一題一解說、限時）；錯題放進卷子；重新整理接著寫；看成績；
// 再練一次換新題；PDF 考卷印得出範圍；家長鎖住的單元全選不會勾；375／820／1180 不左右捲。
// 用法：node test/review-browser.js [網站資料夾]；RV_SHOTS＝截圖資料夾；CHROME＝chrome 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.RV_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' }, miss = [];
// 測試時當作已登入（登入和額度在 kids-auth 自己的測試）
const STUB = ';(function(){var A=window.KidsAuth;if(A)window.KidsAuth=Object.assign({},A,{isLoggedIn:function(){return true},requireLogin:function(){return true},startActivity:function(){return true},configured:function(){return false}})})();';
let ORIGIN = '', ws, seq = 0; const pend = new Map(), errors = [], fails = []; let n = 0;
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; if (p === '/favicon.ico') { r.writeHead(204); return r.end(); } const f = path.join(SITE, p); if (!f.startsWith(SITE)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { miss.push(p); r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(p === '/kids-auth.js' ? b + STUB : b); }); });
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
const ev = async x => { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${x}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval ' + JSON.stringify(r.exceptionDetails.exception).slice(0, 300)); return r.result.value; };
const until = async (x, ms = 15000) => { for (const t = Date.now(); Date.now() - t < ms;) { try { if (await ev('return !!(' + x + ')')) return true; } catch (e) { } await sleep(80); } return false; };
const go = async u => { await cdp('Page.navigate', { url: 'about:blank' }); await sleep(30); await cdp('Page.navigate', { url: ORIGIN + u }); await until(`location.href !== 'about:blank' && document.readyState === 'complete'`); };
const size = (w, h) => cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
const shot = async name => { if (OUT) fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64')); };
const ok = (c, m) => { n++; if (!c) { fails.push(m); console.log('FAIL ' + m); } };
const READY = `window.KidsReview && document.querySelector('.rv-book')`, FIT = 'return document.documentElement.scrollWidth <= innerWidth + 1';
const pick = ks => ev(`for (const k of ${JSON.stringify(ks)}) { const b = document.querySelector('[data-k="' + k + '"]'); if (!b.checked) b.click(); } return document.querySelectorAll('[data-k]:checked').length`);

async function main() {
  await size(820, 1180);
  // ---------- 舊網址 ----------
  const OLD = [['/exam.html', '', ''], ['/exam.html?u=mg:g5a6', 'math', 'g5', 'mg:g5a6'], ['/paper/make.html', '', ''], ['/index.html#parent/paper', '', ''], ['/index.html#s/math/g5br/test', 'math', 'g5', 'mg:g5b1'], ['/math/grade.html?r=g6a', 'math', 'g5', 'mg:g6a1'], ['/index.html#s/math/j2-mock/test', 'math', 'g8'],
    ['/index.html#s/social/mock/test', 'social', 'g5'], ['/index.html#s/science/mock', 'science', 'g5'], ['/mindmap/social.html?mock=1', 'social', 'g5'], ['/mindmap/science.html?mock=1', 'science', 'g5'], ['/mindmap/science7.html?mock=sel', 'science', 'g7'], ['/index.html#s/science/mock-j1/test', 'science', 'g7'],
    ['/index.html#s/social/s7m-g7b2/test', 'social', 'g7'], ['/social7/unit.html?mock=g7a1', 'social', 'g7'], ['/index.html#tb/en-g7a-m1/test', 'english', 'g7', 'tb:en-g7a-u1'], ['/index.html#tb/en-g8b-m2/test', 'english', 'g8'], ['/chinese/jh/jh.html?mock=hl-g7a-m1', 'chinese', 'g7']];
  for (const [u, s, i, k] of OLD) {
    await go(u); const at = await until(`/\\/review\\/index\\.html/.test(location.pathname) && ${READY}`, 8000), v = at ? await ev(`const S = KidsReview.state; return { s: S.subj, i: S.isl, on: Object.keys(S.on) }`) : null;
    ok(v && (!s || v.s === s) && (!i || v.i === i) && (!k || v.on.includes(k)), `舊網址 ${u} → 複習區 ` + JSON.stringify(v).slice(0, 120));
  }
  await go('/index.html'); await ev(`localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); return 1`); await go('/index.html'); await sleep(400);
  ok(await ev(`return document.getElementById('ht-review').getAttribute('href') === 'review/index.html'`), '首頁有複習區');
  await ev(`location.hash = '#s/math/g5ar/test'; return 1`); ok(await until(`/review/.test(location.pathname)`, 5000), '站內換 # 也會轉');

  // ---------- 各年級各科 ----------
  for (const [i, subs] of [['g5', ['chinese', 'math', 'english', 'social', 'science']], ['g7', ['chinese', 'math', 'english', 'social', 'science']], ['g8', ['chinese', 'math', 'english']], ['g9', ['math']]]) for (const s of subs) {
    await go(`/review/index.html?i=${i}&s=${s}`); await until(READY); const k = await ev(`return [...document.querySelectorAll('[data-k]')].slice(0, 2).map(x => x.dataset.k)`); await pick(k);
    await ev(`document.getElementById('rvGo').click(); return 1`); const up = await until(`window.KidsPaperTake && document.querySelector('.tk-q')`);
    const v = up ? await ev(`return { n: KidsPaperTake.online.reduce((a, o) => a + o.items.length, 0), miss: KidsPaperTake.resolved.missing, m: KidsPaperTake.state.m }`) : null; ok(v && v.n >= 10 && v.n <= 20 && !v.miss && v.m === 'p', `${i} ${s} 線上複習 ` + JSON.stringify(v));
  }

  // ---------- 錯題、一題一解說、接著寫、成績 ----------
  await size(375, 812); await go('/review/index.html?i=g5&s=math'); await until(READY);
  await ev(`localStorage.removeItem('kids_mistakes'); KidsMistakes.record('math', 'gcd:24,36', false, { type: 'gcd', nums: [24, 36], mode: 'both', q: 'x' }); KidsMistakes.record('math', 'fa:2.1_3-1_4', false, { type: 'fracadd', v: [2, 1, 3, 0, 1, 4], op: '-', q: 'x' }); return 1`);
  await go('/review/index.html?i=g5&s=math'); await until(READY); ok(/（2 題）/.test(await ev(`return document.getElementById('rvMkAll').textContent`)), '錯題本顯示 2 題'); await pick(['mg:g5a2', 'mg:g5a6']); ok(await ev(FIT), '375 複習區不左右捲'); await shot('375-review');
  await ev(`document.getElementById('rvGo').click(); return 1`); await until(`document.querySelector('.tk-q')`);
  ok(await ev(`return ['gcd:24,36', 'fa:2.1_3-1_4'].every(id => KidsPaperTake.state.old.includes(id))`), '以前錯的兩題都在這份裡');
  const ANS = good => ev(`const S = KidsPaperTake.state, q = KidsPaperTake.online[S.s].items[S.i], set = (e, t) => { e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); };
    if (q.type === 'mc') document.querySelectorAll('.tk-opt')[${good} ? q.right : (q.right + 1) % q.opts.length].click(); else if (q.type === 'frac') { set(document.querySelector('[data-f=n]'), '1'); set(document.querySelector('[data-f=d]'), '89'); } else if (q.type === 'ex') document.querySelectorAll('.tk-q input').forEach(x => set(x, '1')); else set(document.getElementById('tk-v'), '999');
    document.getElementById('tk-chk').click(); return { fb: (document.getElementById('tk-fb') || {}).className || '', mc: q.type === 'mc', off: [...document.querySelectorAll('.tk-opt, .tk-q input')].every(x => x.disabled) }`);
  await ev(`document.getElementById('tk-chk').click(); return 1`); ok(await ev(`return !document.getElementById('tk-fb') && /先寫答案/.test(document.getElementById('tk-msg').textContent)`), '沒寫不能對答案');
  const a = await ANS(true); ok(/tk-fok/.test(a.fb) && a.off, '答對：馬上看解說、不能再改 ' + JSON.stringify(a)); await ev(`document.getElementById('tk-next').click(); return 1`);
  const b = await ANS(false); ok(/tk-fno/.test(b.fb), '答錯：看到正確答案'); await shot('375-feedback'); ok(await ev(FIT), '375 作答不左右捲');
  const mk = await ev(`return Object.keys(KidsMistakes.loadAll().math).length`); ok(mk >= 2 && mk <= 3, '答錯馬上進錯題本 ' + mk);
  await cdp('Page.reload'); await until(`document.querySelector('.tk-q')`); ok(await ev(`return KidsPaperTake.state.i === 1 && !!document.getElementById('tk-fb') && KidsPaperTake.state.old.length === 2`), '重新整理接著寫');
  await ev(`document.getElementById('tk-sub').click(); return 1`); await until(`document.querySelector('.tk-score')`);
  ok(/答對\s*1\s*\/\s*2/.test(await ev(`return document.querySelector('.tk-score').textContent`)), '沒寫的題不算，成績 1／2'); ok(await ev(`return Object.keys(KidsMistakes.loadAll().math).length`) === mk, '看成績不會重複記錯題'); await shot('375-result');
  const h = await ev('return location.hash'); await ev(`document.getElementById('tk-more').click(); return 1`); ok(await until(`/take\\.html/.test(location.pathname) && document.querySelector('.tk-q') && location.hash !== ${JSON.stringify(h)}`), '再練一次＝同範圍新的一份');

  // ---------- 像考試一樣、題數 ----------
  await go('/review/index.html?i=g5&s=math'); await until(READY); await pick(['mg:g5a2']); await ev(`document.querySelector('#rvMore summary').click(); document.querySelector('input[name=rvN][value="10"]').click(); document.getElementById('rvExam').click(); document.getElementById('rvGo').click(); return 1`); await until(`document.querySelector('.tk-q')`);
  ok(await ev(`return KidsPaperTake.online.reduce((a, o) => a + o.items.length, 0) === 10 && /9:5\\d|10:00/.test(document.getElementById('tk-clock').textContent) && !document.getElementById('tk-chk')`), '10 題、限時 10 分鐘、不能先看答案');
  await ev(`const k = 'kids_paper_take', s = JSON.parse(sessionStorage.getItem(k)); s.end = Date.now() - 1000; sessionStorage.setItem(k, JSON.stringify(s)); return 1`); await cdp('Page.reload'); ok(await until(`document.querySelector('.tk-score')`, 6000), '時間到自動交卷');

  // ---------- PDF 考卷 ----------
  await size(1180, 820); await go('/review/index.html?i=g5&s=math'); await until(READY); await pick(['mg:g5a2', 'mg:g5a6']); await shot('1180-review'); await ev(`document.getElementById('rvPdf').click(); return 1`); await until(`document.getElementById('rvPaper')`);
  const pr = await ev(`return document.getElementById('rvPrint').getAttribute('href')`); await go('/paper/' + pr.replace('../paper/', '')); await until(`document.querySelector('.exam .q')`);
  const hd = await ev(`return document.querySelector('.head').textContent`); ok(/範圍：[^　]*五上[^　]*二[^　]*六/.test(hd), '考卷卷頭有範圍 ' + hd.slice(0, 90)); const pdf = Buffer.from((await cdp('Page.printToPDF', { preferCSSPageSize: true })).data, 'base64').toString('latin1'), pg = (pdf.match(/\/Type\s*\/Page\b/g) || []).length; ok(pg >= 1 && pg <= 3, 'PDF ' + pg + ' 頁');
  await go('/paper/' + pr.replace('../paper/', '') + '&answer=1'); await sleep(500); ok(await ev(`return !document.querySelector('.exam, .ans') && /家長密碼/.test(document.body.textContent)`), '答案卷要家長密碼');

  // ---------- 家長鎖住的單元 ----------
  const lk = await (async () => { await go('/review/index.html?i=g5&s=math'); await until(READY); return ev(`const u = KidsReview.state.sc[0].units[0]; u.locked = true; KidsReview.state.on = {}; document.querySelector('[data-book="0"]').click(); return { on: !!KidsReview.state.on[u.key], n: Object.keys(KidsReview.state.on).length, t: document.querySelector('.rv-lk') && document.querySelector('.rv-lk').textContent }`); })(); ok(!lk.on && lk.n >= 9 && /家長鎖住/.test(lk.t || ''), '全選不會勾到鎖住的單元 ' + JSON.stringify(lk));
  for (const [w, x] of [[375, 812], [820, 1180], [1180, 820]]) for (const s of ['english', 'social']) { await size(w, x); await go('/review/index.html?i=g7&s=' + s); await until(READY); ok(await ev(FIT), `${w} g7 ${s} 不左右捲`); }
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port; const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'rv-')); if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0; try {
    let t; for (let i = 0; i < 80 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]}/json/list`)).json()).find(x => x.type === 'page'); } catch (e) { } if (!t) await sleep(200); }
    ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ' ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url, id = { requestId: d.params.requestId }; (u.startsWith(ORIGIN) ? cdp('Fetch.continueRequest', id) : cdp('Fetch.failRequest', Object.assign({ errorReason: 'BlockedByClient' }, id))).catch(() => { }); }
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { }); else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 300)); });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: 'http*' }] }); await main(); ok(!errors.length, '沒有程式錯誤 ' + errors.slice(0, 3).join(' | ')); ok(!miss.length, '沒有找不到的檔 ' + miss.join());
  } catch (e) { fails.push(e.message); console.log('FAIL ' + e.message); }
  code = fails.length ? 1 : 0; console.log(code ? 'review-browser FAILED' : `review-browser OK (${n} checks)`); try { ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 400);
})();
