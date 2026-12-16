// test/paper-print-browser.js — 📝 我要出考卷：列印考卷／答案卷（paper/print.html，12-16）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// g5 五科、g7 五科、g8 兩科：在 exam.html 用 KidsPaper.make 出一份「全題型」的卷（全部單元、全部 cat）→ print.html#p= 考卷 → 按「看答案卷」→ 答案卷。
// 查：題號 1…N 連續、題數、每題配分、各大題「每題 X 分，共 Y 分」、總分 100（考卷、答案卷、resolve 三邊一樣）；選擇題考卷上那個代號的選項＝正解；
//   答案卷紅字＝resolve 的 ans、代號＝right；聽力：考卷不印念稿、答案卷有念稿；題組材料同一組只印一次；字 ≥11px、不超出紙；列印時按鈕列不印。
// 壞連結、沒有 #p=、題目都找不到、題庫載不到 → 寫清楚（不是白頁）。
// 用法：node test/paper-print-browser.js [網站資料夾]；PP_PDF＝存 PDF 的資料夾（不給＝只印不存）；PP_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), PDF = process.env.PP_PDF || '', OUT = process.env.PP_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let ORIGIN = 'http://127.0.0.1', BLOCK = null;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => { pend.set(id, { ok, no, method }); setTimeout(() => { if (pend.delete(id)) no(new Error(method + ': 120 秒沒回應')); }, 120000); }); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 150 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(300); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); };
async function shot(name) { if (!OUT) return; await ev('window.scrollTo(0,0); return 1'); const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
async function pdf(name) { const r = await cdp('Page.printToPDF', { preferCSSPageSize: true, printBackground: true }); const b = Buffer.from(r.data, 'base64'); if (PDF) fs.writeFileSync(path.join(PDF, name), b); return b.slice(0, 5).toString() === '%PDF-' ? b.length : 0; }
const ONLY = process.env.PP_ONLY ? new RegExp(process.env.PP_ONLY) : null;   // 只跑符合的科（除錯用）
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); console.log(log[log.length - 1]); };   // 邊跑邊印
const SEED = gv => `localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: '${gv}' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); return 1`;
// 只寫本機（第三個參數＝store）：測試不碰後端
const PINV = '2468', SETPIN = `return KSParentPin.isSet(localStorage) || KSParentPin.set('${PINV}', '${PINV}', localStorage)`;
const GATE = async () => { for (let i = 0; i < 100; i++) { const g = await ev(`return (window.KidsPrint && KidsPrint._ui.gate) || ''`); if (g) return g; await sleep(100); } return 'timeout'; };
const PIN = v => ev(`document.querySelector('#pr-pin').value = '${v}'; document.querySelector('#pr-pin-go').click(); return 1`);
const LEAK = `return { key: !!document.querySelector('.key, .av, .kt, .script'), ready: KidsPrint._ui.ready, go: document.querySelector('#pr-go').disabled, t: (document.querySelector('#pr-gate') || {}).innerText || '' }`;
const READY = async () => { for (let i = 0; i < 300; i++) { const s = await ev(`const u = window.KidsPrint && KidsPrint._ui; return u ? (u.ready ? 'ok' : u.err ? 'err' : '') : ''`); if (s) return s; await sleep(100); } return 'timeout'; };

// 在 exam.html 出一份全題型的卷（這一科的全部單元）→ encode
const MAKE = (isl, subj) => `if (!window.KidsPaper) await new Promise(r => { const s = document.createElement('script'); s.src = 'paper-core.js'; s.onload = r; document.body.appendChild(s); });
  const KP = KidsPaper, keys = KP.scope(KidsExam._ui.ranges, '${subj}').flatMap(b => b.units.map(u => u.key));
  await KidsExam.loadFor(keys.map(KP.unitOf), '');
  const p = KP.make(window, { isl: '${isl}', subj: '${subj}', units: keys, cats: KP.CATS, seed: 'print-${isl}-${subj}', created: 1765843200000 });
  return { enc: KP.encode(p), cats: p.sections.map(s => s.cat), n: p.sections.reduce((a, s) => a + s.count, 0), warn: p.warn }`;
// 兩邊共用：fresh resolve（同一份 paper）、HTML 正規化
const PRE = `const n = h => { const d = document.createElement('div'); d.innerHTML = h; return d.innerHTML; }, L = i => String.fromCharCode(65 + i);
  const U = KidsPrint._ui, R = KidsPaper.resolve(window, U.paper), items = R.sections.flatMap(s => s.items), TF = q => q.type === 'mc' && q.opts.join() === '⭕ 對,❌ 錯';
  const bad = [], chk = (c, m) => { if (!c && bad.length < 8) bad.push(m); };`;
// 字 ≥11px、不超出紙
const LOOK = `const sh = document.querySelector('.sheet').getBoundingClientRect(); let small = [], over = [];
  document.querySelectorAll('.sheet *').forEach(e => { const t = [...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim()); if (t && e.closest('svg') === null && parseFloat(getComputedStyle(e).fontSize) < 11) small.push(e.className + ':' + getComputedStyle(e).fontSize);
    if (/^(svg|table|img)$/i.test(e.tagName) || e.matches('.q,.opts,.grp,.ctx,.mt,.line')) { const r = e.getBoundingClientRect(); if (r.width && r.right > sh.right + 1) over.push(e.tagName + '.' + e.className); } });`;
const EXAM = PRE + LOOK + `
  const qs = [...document.querySelectorAll('.exam .q')], secs = [...document.querySelectorAll('.exam .sec')];
  chk(qs.length === items.length, '題數 ' + qs.length + '≠' + items.length);
  qs.forEach((e, i) => { const q = items[i] || {}; chk(+e.dataset.no === i + 1 && q.no === i + 1, '題號 ' + i); chk(+e.dataset.pts === q.pts, '配分 ' + (i + 1)); });
  secs.forEach((e, i) => { const s = R.sections[i], t = e.querySelector('.sec-h').innerText; chk(+e.dataset.max === s.max && t.includes(s.title) && t.includes('每題 ' + s.pts + ' 分') && t.includes('共 ' + s.max + ' 分'), '大題標題 ' + t); });
  items.forEach((q, i) => { const e = qs[i]; if (!e) return; const o = [...e.querySelectorAll(':scope > .opts .o')];
    if (TF(q)) chk(!o.length && e.querySelector('.paren'), '是非題只留括號 ' + q.no);
    else if (q.type === 'mc' || q.type === 'set') { chk(o.length === q.opts.length && o.every((x, k) => x.querySelector('b').textContent === '(' + L(k) + ')' && x.innerHTML.endsWith(n(q.opts[k]))), '選項 ' + q.no); }
    else if (q.type === 'match') chk(e.querySelectorAll('.mt-l li').length === q.left.length && e.querySelectorAll('.mt-r li').length === q.opts.length, '配合題兩欄 ' + q.no);
    else if (q.type === 'order') chk(e.querySelectorAll('.od li').length === q.opts.length && e.querySelectorAll('.box').length === q.opts.length, '排序格子 ' + q.no);
    else if (q.type === 'text') chk(e.querySelector('.line'), '書寫橫線 ' + q.no);
    else chk(e.querySelector('.bk'), '填答橫線 ' + q.no);
    if (q.type === 'mc' && !TF(q)) chk(o[q.right] && o[q.right].innerHTML.endsWith(n(q.opts[q.right])), '正解選項在考卷上 ' + q.no); });
  const text = document.querySelector('.sheet').innerText, says = items.filter(q => q.cat === 'listen').flatMap(q => (q.parts || []).map(p => p.t)).filter(t => t.length > 12);
  chk(says.every(t => !text.includes(t)), '考卷印出念稿');
  let runs = 0; items.forEach((q, i) => { if (q.grp && q.ctx && (!i || items[i - 1].grp !== q.grp)) runs++; });
  chk(document.querySelectorAll('.grp > .ctx').length === runs && !document.querySelector('.grp .q > .ctx'), '題組材料只印一次 ' + runs);
  chk(!/用鍵盤|打出/.test([...document.querySelectorAll('.ex-sub')].map(e => e.textContent).join()), '線上字眼');
  return { bad, small: small.slice(0, 5), over: over.slice(0, 5), N: qs.length, pts: qs.reduce((a, e) => a + +e.dataset.pts, 0), max: secs.reduce((a, e) => a + +e.dataset.max, 0), cats: R.sections.map(s => s.cat), missing: R.missing, listen: says.length, runs }`;
const KEY = PRE + LOOK + `
  const rows = [...document.querySelectorAll('.key tr[data-no]')];
  chk(rows.length === items.length, '題數 ' + rows.length + '≠' + items.length);
  rows.forEach((e, i) => { const q = items[i] || {}; chk(+e.dataset.no === i + 1 && q.no === i + 1, '題號 ' + i); chk(+e.dataset.pts === q.pts && e.querySelector('.p').textContent === String(q.pts), '配分 ' + (i + 1));
    const av = e.querySelector('.av').innerHTML, c1 = e.querySelector('.c1').textContent.trim();
    chk(TF(q) ? av === (q.right ? '錯' : '對') : av === n(q.ans), '答案 ' + q.no + ' ' + av + '≠' + q.ans);
    const k = e.querySelector('.ak'), want = TF(q) ? (q.right ? '✕' : '○') : q.type === 'mc' ? '(' + L(q.right) + ')' : q.type === 'set' ? q.right.map(x => '(' + L(x) + ')').join('') : null;
    chk(want === null ? !k : k && k.textContent === want, '代號 ' + q.no);
    // 答案欄不准重複：是非題只寫「○ 對／✕ 錯」、不出 emoji；代號後面不能再接一次同樣的代號
    chk(!/[⭕❌✅✔✖❎]/u.test(c1) && (!TF(q) || c1 === (q.right ? '✕ 錯' : '○ 對')) && !(k && e.querySelector('.av').textContent.trim().startsWith(k.textContent)), '答案欄重複 ' + q.no + ' ' + c1);
    chk(e.querySelector('.chk').innerHTML === n(q.why || ''), '說明 ' + q.no); });
  const st = (document.querySelector('.script') || {}).innerText || '', says = items.filter(q => q.cat === 'listen').flatMap(q => (q.parts || []).map(p => p.t));
  chk(says.every(t => st.includes(t)), '念稿不齊');
  const secs = [...document.querySelectorAll('.key .sec')];
  secs.forEach((e, i) => { const s = R.sections[i], t = e.querySelector('.sec-h').innerText; chk(+e.dataset.max === s.max && t.includes('共 ' + s.max + ' 分'), '大題 ' + t); });
  return { bad, small: small.slice(0, 5), over: over.slice(0, 5), N: rows.length, pts: rows.reduce((a, e) => a + +e.dataset.pts, 0), max: secs.reduce((a, e) => a + +e.dataset.max, 0), listen: says.length, red: getComputedStyle(document.querySelector('.av')).color }`;

const PLAN = [['g5', 'G5', ['english', 'math', 'chinese', 'science', 'social']], ['g7', 'J1', ['english', 'math', 'chinese', 'science', 'social']], ['g8', 'J2', ['english', 'chinese']]];
const SHOT_ONE = { 'g5-english': 1, 'g5-math': 1, 'g7-social': 1, 'g7-math': 1 };
async function main() {
  await size(1180, 900);
  let enc0 = '';
  for (const [isl, gv, subs] of PLAN) {
    await go('/exam.html?pp'); await ev(SEED(gv)); await go('/exam.html');
    for (const subj of subs) {
      const tag = isl + '-' + subj; if (ONLY && !ONLY.test(tag)) continue;
      await go('/exam.html');
      const M = await ev(MAKE(isl, subj)); if (!enc0) enc0 = M.enc;
      assert(M.n > 0 && M.cats.length >= 2, `${tag}：出卷 ${M.n} 題 ${M.cats.join(',')}`);
      await go('/paper/print.html#p=' + M.enc); const s1 = await READY();
      const E = s1 === 'ok' && await ev(EXAM);
      assert(E && !E.bad.length && !E.missing && E.N === M.n && E.pts === 100 && E.max === 100, `${tag} 考卷：${E && E.N} 題、配分 ${E && E.pts}、大題合計 ${E && E.max}、題組 ${E && E.runs}、聽力 ${E && E.listen} ` + JSON.stringify(E ? E.bad : s1));
      assert(E && !E.small.length && !E.over.length, `${tag} 考卷：字 ≥11px、不超出紙 ` + JSON.stringify(E && [E.small, E.over]));
      if (SHOT_ONE[tag]) await shot(tag + '-exam-1180.png');
      const pe = await pdf(tag + '-考卷.pdf');
      await ev(SETPIN);
      await ev(`document.querySelector('#pr-sw').click(); return 1`); await sleep(100);
      const g = await GATE(), lk = await ev(LEAK);
      assert(g === 'pin' && !lk.key && lk.go, `${tag}：按「看答案卷」先要家長密碼、答案不出現 ` + JSON.stringify([g, lk.key]));
      await PIN(PINV); await sleep(100);
      const s2 = await READY(), K = s2 === 'ok' && await ev(`return /answer=1/.test(location.hash) && !!document.querySelector('.key')`) && await ev(KEY);
      assert(K && !K.bad.length && K.N === M.n && K.pts === 100 && K.max === 100 && K.red === 'rgb(179, 38, 30)', `${tag} 答案卷：${K && K.N} 題、配分 ${K && K.pts}、紅字、答案＝resolve ` + JSON.stringify(K ? K.bad : s2));
      assert(K && !K.small.length && !K.over.length, `${tag} 答案卷：字 ≥11px、不超出紙 ` + JSON.stringify(K && [K.small, K.over]));
      const pk = await pdf(tag + '-答案卷.pdf');
      assert(pe > 5000 && pk > 5000, `${tag}：printToPDF 考卷 ${pe} bytes、答案卷 ${pk} bytes`);
      await ev(`document.querySelector('#pr-sw').click(); return 1`); await sleep(100);
      assert(await READY() === 'ok' && await ev(`return !!document.querySelector('.exam') && !/answer=1/.test(location.hash)`), `${tag}：「看考卷」切回考卷`);
    }
  }
  // 列印時：按鈕列、提示不印；螢幕上有「🖨 列印」
  await go('/paper/print.html#p=' + enc0); await READY();
  const pb = await ev(`const a = getComputedStyle(document.querySelector('#pr-bar')).display, b = document.querySelector('#pr-go'); return { a, t: b.textContent, d: b.disabled }`);
  await cdp('Emulation.setEmulatedMedia', { media: 'print' });
  const pp = await ev(`return getComputedStyle(document.querySelector('#pr-bar')).display`);
  await cdp('Emulation.setEmulatedMedia', { media: '' });
  assert(pb.a !== 'none' && /🖨 列印/.test(pb.t) && !pb.d && pp === 'none', '螢幕上有「🖨 列印」、列印時按鈕列不印 ' + JSON.stringify([pb, pp]));
  for (const [w, h] of [[375, 812], [820, 1180]]) {
    await size(w, h); await go('/paper/print.html#p=' + enc0 + '&r=' + w); await READY();
    assert(await ev(`return document.documentElement.scrollWidth <= innerWidth + 1`), `${w}：螢幕上不破版`); await shot(`g5-english-exam-${w}.png`);
  }
  await size(1180, 900);
  // 答案卷門禁：孩子把作答連結改成 print.html#p=…&answer=1
  await go('/paper/print.html?gate#p=' + enc0 + '&answer=1'); await ev(SETPIN); await go('/paper/print.html?gate2#p=' + enc0 + '&answer=1');
  let gg = await GATE(), lk = await ev(LEAK);
  assert(gg === 'pin' && !lk.key && !lk.ready && lk.go && /家長密碼/.test(lk.t), '直接開 &answer=1：要家長密碼、答案不出現 ' + JSON.stringify([gg, lk]));
  await shot('gate-pin-1180.png');
  await PIN('0000'); await sleep(200); lk = await ev(LEAK);
  const msg = await ev(`return document.querySelector('#pr-pin-msg').textContent`);
  assert(!lk.key && !lk.ready && !(await ev(`return KidsPrint._ui.unlocked`)) && /密碼不對/.test(msg), '密碼錯：不顯示答案、寫「密碼不對」 ' + JSON.stringify([lk.key, msg]));
  await PIN(PINV); await sleep(100);
  assert(await READY() === 'ok' && await ev(`return !!document.querySelector('.key .av')`), '密碼對：才顯示答案卷');
  await ev(`document.querySelector('#pr-sw').click(); return 1`); await sleep(100); await READY();
  await ev(`document.querySelector('#pr-sw').click(); return 1`); await sleep(100);
  gg = await GATE(); lk = await ev(LEAK);
  assert(gg === 'pin' && !lk.key, '切回考卷再按「看答案卷」：重新要密碼 ' + JSON.stringify([gg, lk.key]));
  await ev(`localStorage.removeItem('ks_parent_pin'); return 1`); await go('/paper/print.html?nopin#p=' + enc0 + '&answer=1');
  gg = await GATE(); lk = await ev(LEAK);
  assert(gg === 'nopin' && !lk.key && lk.go && /請先到家長區設定家長密碼/.test(lk.t) && !(await ev(`return !!document.querySelector('#pr-pin')`)), '沒設家長密碼：答案卷不顯示、提示先到家長區設定 ' + JSON.stringify([gg, lk]));
  await shot('gate-nopin-1180.png');
  await go('/paper/print.html?nopin-exam#p=' + enc0);
  assert(await READY() === 'ok' && await ev(`return !!document.querySelector('.exam') && !KidsPrint._ui.gate`), '考卷（沒有 answer=1）不用密碼');
  // 壞連結、沒有 #p=、題目都找不到、題庫載不到
  for (const [n, h] of [['壞連結', '#p=abc!!'], ['沒有 #p=', ''], ['截斷的連結', '#p=' + enc0.slice(0, 40)]]) {
    await go('/paper/print.html?e=' + encodeURIComponent(n) + h); const s = await READY();
    const t = await ev(`const e = document.querySelector('#pr-err'); return { t: e ? e.innerText : '', go: document.querySelector('#pr-go').disabled, sw: document.querySelector('#pr-sw').hidden }`);
    assert(s === 'err' && /打不開/.test(t.t) && /我要出考卷/.test(t.t) && t.go && t.sw, `${n}：寫明打不開、列印鈕關掉 ` + JSON.stringify(t));
  }
  await go('/paper/print.html#p=' + enc0); await READY();
  const gone = await ev(`const p = KidsPaper.decode(location.hash); p.sections.forEach(s => { s.qs = s.qs.map(q => [q[0], q[1] + 'zz', q[2]]); }); return KidsPaper.encode(p)`);
  await go('/paper/print.html?gone#p=' + gone); assert(await READY() === 'err' && /找不到/.test(await ev(`return document.querySelector('#pr-err').innerText`)), '題目都找不到：寫明重新出一份');
  await go('/exam.html'); await ev(SEED('G5')); await go('/exam.html'); const em = await ev(MAKE('g5', 'math'));
  BLOCK = /math\/grade\.html/; await go('/paper/print.html?block#p=' + em.enc); const sb = await READY(); BLOCK = null;
  assert(sb === 'err' && /網路/.test(await ev(`return document.querySelector('#pr-err').innerText`)) && await ev(`return !!document.querySelector('#pr-retry')`), '題庫載不到：寫明網路、有「再試一次」');
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true }); if (PDF) fs.mkdirSync(PDF, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ppb-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let code = 0;
  try {
    // 埠號讓 Chrome 自己挑（寫在 profile 的 DevToolsActivePort）：別的測試同時開著 Chrome 也不會連錯
    let tgt; for (let i = 0; i < 80 && !tgt; i++) { try { const PD = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); tgt = (await (await fetch(`http://127.0.0.1:${PD}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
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
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  console.log(code ? 'paper-print-browser FAILED' : 'paper-print-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
