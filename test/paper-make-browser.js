// test/paper-make-browser.js — 📝 我要出考卷：出卷設定頁 paper/make.html（12-16）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// 門禁（沒設密碼＝請先到家長區、密碼錯不打開、對了才打開、← 回家長區）→ 各年級每一科都出得了卷（g5 五科、g7 五科、g8 兩科；配分加起來 100、地理在社會底下）
// → 🔒 家長鎖住的單元標記、預設不勾、全選不勾、自己點可以勾 → 含延伸題 → 弱點卷（錯題本原題／新題）→ 最近 10 份上限、打開、刪除 → 複製連結（data-copy-ok）、
// 各按鈕連結解得回同一份卷 → 題庫用 KidsExam.loadFor(…, '../') 載、沒有 404 → 375／820／1180 不破版、字 ≥ 11px。
// 用法：node test/paper-make-browser.js [網站資料夾]；PM_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.PM_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.PM_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const miss = [];
let HOLD = null; const held = [];   // 先扣住網址符合的請求（模擬題庫還在載）；release() 放行
const release = () => { HOLD = null; held.splice(0).forEach(f => f()); };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { miss.push(p); res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 100 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(300); }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); };
async function shot(name, full) {
  if (!OUT) return;
  let clip;
  if (full) { await ev(`const s = document.createElement('style'); s.id = '__shot'; s.textContent = '.mbar,.pm-gobar{position:static!important}'; document.head.appendChild(s); return 1`); const m = await cdp('Page.getLayoutMetrics'); const c = m.cssContentSize || m.contentSize; clip = { x: 0, y: 0, width: c.width, height: Math.min(c.height, 6000), scale: 1 }; }
  else await ev('window.scrollTo(0,0); return 1');
  const r = await cdp('Page.captureScreenshot', Object.assign({ format: 'png' }, full ? { clip, captureBeyondViewport: true } : {}));
  if (full) await ev(`document.getElementById('__shot').remove(); return 1`);   // 整頁截圖時固定列會蓋在中間，截完放回去
  fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name);
}
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };
const PIN = '2468';
const FIT = `return document.documentElement.scrollWidth <= innerWidth + 1`;
// 看得到的字最小幾 px（11px 以下＝太小）；有沒有元素超出畫面右邊
const LOOK = `const els = [...document.querySelectorAll('#pm-app *, .mbar *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); });
  const small = els.filter(e => parseFloat(getComputedStyle(e).fontSize) < 11).map(e => e.tagName + '.' + e.className + ':' + e.textContent.trim().slice(0, 12));
  const over = [...document.querySelectorAll('#pm-app *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > innerWidth + 1 && !e.closest('.tblwrap'); }).map(e => e.tagName + '.' + e.className);
  return { small, over: over.slice(0, 5), fit: document.documentElement.scrollWidth <= innerWidth + 1 }`;
const state = `const S = PaperMake.state; return { isl: S.isl, subj: S.subj, ready: S.ready, bad: S.bad, paper: S.paper && S.paper.id }`;
const waitReady = async () => { for (let i = 0; i < 200; i++) { if (await ev(`return PaperMake.state.ready && !document.querySelector('#pmLoading')`)) return true; await sleep(100); } return false; };
const tap = s => ev(`const b = document.querySelector(${JSON.stringify(s)}); if (!b) return 0; b.click(); return 1`);
const unlock = async () => { await ev(`document.querySelector('#pmPin').value = '${PIN}'; document.querySelector('#pmGo').click(); return 1`); await sleep(100); };
// 只勾 keys（先清除再點）
const only = keys => ev(`document.querySelector('#pmNone').click(); for (const k of ${JSON.stringify(keys)}) { const b = document.querySelector('[data-k="' + k + '"]'); if (!b) return 'no ' + k; b.click(); } return [...document.querySelectorAll('[data-k]:checked')].map(x => x.dataset.k).join()`);
const pickRadio = (name, v) => ev(`const r = document.querySelector('input[name="${name}"][value="${v}"]'); if (!r) return 0; r.click(); return 1`);
const SUM = `const S = PaperMake.state, p = S.paper; if (!p) return null; const R = KidsPaper.resolve(window, p);
  return { id: p.id, title: p.title, isl: p.isl, subj: p.subj, n: p.sections.reduce((a, s) => a + s.count, 0), sum: p.sections.reduce((a, s) => a + s.max, 0), shown: document.querySelector('#pmSum').textContent, cats: p.sections.map(s => s.cat), ext: p.ext, weak: p.weakInfo || null,
    rows: document.querySelectorAll('.pm-t tbody tr').length, listen: !!document.querySelector('#pmListen'), missing: R.missing, anyExt: R.sections.some(s => s.items.some(q => q.ext)), warn: (document.querySelector('#pmWarn') || {}).innerText || '', skip: (document.querySelector('#pmSkip') || {}).innerText || '' }`;

async function main() {
  await size(1180, 820);
  // ---------- 門禁 ----------
  await go('/paper/make.html'); await ev(`localStorage.clear(); sessionStorage.clear(); return 1`); await go('/paper/make.html');
  const g0 = await ev(`return { t: document.querySelector('#pm-app').innerText, set: !!document.querySelector('#pmGrade'), a: (document.querySelector('#pmGate a') || {}).getAttribute && document.querySelector('#pmGate a').getAttribute('href'), back: document.querySelector('#back').getAttribute('href') }`);
  assert(/先設定家長密碼/.test(g0.t) && !g0.set && g0.a === '../index.html#parent', '門禁：沒設家長密碼＝請先到家長區設定、不顯示出卷 ' + JSON.stringify(g0).slice(0, 120));
  assert(g0.back === '../index.html#parent/paper', '上方「← 回家長區」連到 ../index.html#parent/paper');
  await ev(`return KSParentPin.set('${PIN}', '${PIN}').ok`); await go('/paper/make.html');
  await ev(`document.querySelector('#pmPin').value = '1111'; document.querySelector('#pmGo').click(); return 1`);
  const g1 = await ev(`return { msg: document.querySelector('#pmMsg').textContent, set: !!document.querySelector('#pmGrade'), v: document.querySelector('#pmPin').value }`);
  assert(/密碼不對/.test(g1.msg) && !g1.set && g1.v === '', '門禁：密碼錯＝不打開、清掉輸入 ' + JSON.stringify(g1));
  await unlock();
  assert(await ev(`return !!document.querySelector('#pmGrade') && !document.querySelector('#pmGate')`), '門禁：密碼對＝打開出卷設定');
  await go('/paper/make.html');
  assert(await ev(`return !!document.querySelector('#pmGate') && !document.querySelector('#pmGrade')`), '門禁：重新整理＝鎖回去');
  // 12-16b 家長區的 1 分鐘票（sessionStorage kids_parent_pass）：有效＝直接打開、載入就刪；用過、過期、未來時間＝照舊要密碼；bfcache 還原＝鎖回去
  const TK = 'kids_parent_pass', gated = `return { gate: !!document.querySelector('#pmGate'), open: !!document.querySelector('#pmGrade'), tk: sessionStorage.getItem('${TK}') }`;
  await ev(`sessionStorage.setItem('${TK}', String(Date.now())); return 1`); await go('/paper/make.html');
  const t1 = await ev(gated); assert(!t1.gate && t1.open && t1.tk === null, '票：有效＝不用密碼直接打開、票刪掉 ' + JSON.stringify(t1));
  await go('/paper/make.html');
  const t2 = await ev(gated); assert(t2.gate && !t2.open, '票：只能用一次（重新整理＝要密碼） ' + JSON.stringify(t2));
  await ev(`sessionStorage.setItem('${TK}', String(Date.now() - 61000)); return 1`); await go('/paper/make.html');
  const t3 = await ev(gated); assert(t3.gate && !t3.open && t3.tk === null, '票：過期（61 秒前）＝要密碼、票也刪掉 ' + JSON.stringify(t3));
  await ev(`sessionStorage.setItem('${TK}', String(Date.now() + 30000)); return 1`); await go('/paper/make.html');
  const t4 = await ev(gated); assert(t4.gate && !t4.open && t4.tk === null, '票：未來時間＝不算數 ' + JSON.stringify(t4));
  await ev(`sessionStorage.setItem('${TK}', String(Date.now())); return 1`); await go('/paper/make.html');
  await ev(`window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); return 1`); await sleep(1500);
  for (let i = 0; i < 50 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100);
  const t5 = await ev(gated); assert(t5.gate && !t5.open, '票：用票打開後 bfcache 還原＝重新整理、鎖回家長密碼 ' + JSON.stringify(t5));
  await unlock();

  // ---------- 各年級每一科 ----------
  const want = { g5: ['chinese', 'math', 'english', 'social', 'science'], g7: ['chinese', 'math', 'english', 'social', 'science'], g8: ['chinese', 'math', 'english'] };
  const isl0 = await ev(`return PaperMake.state.isl`); assert(isl0 === 'g5', '年級預設主年級（沒登入＝五六年級島）' + isl0);
  const made = [];
  for (const isl of ['g5', 'g7', 'g8']) {
    await pickRadio('pmIsl', isl); await sleep(50);
    const subs = await ev(`return [...document.querySelectorAll('input[name="pmSubj"]')].map(x => x.value)`);
    assert(JSON.stringify(subs) === JSON.stringify(want[isl]), isl + '：只列有題庫的科 ' + subs.join());
    for (const subj of subs) {
      await pickRadio('pmSubj', subj); const rd = await waitReady();
      const info = await ev(`return { cats: [...document.querySelectorAll('[data-cat]')].map(x => x.dataset.cat + (x.closest('.pm-cat').querySelector('.pm-po') ? '*' : '')), books: [...document.querySelectorAll('.pm-book legend')].map(x => x.textContent), on: document.querySelectorAll('[data-k]:checked').length, bad: KidsExam.loadBad() }`);
      assert(rd && !info.bad && info.cats.length > 0 && info.on > 0, isl + ' ' + subj + '：題庫載好、列出題型 ' + info.cats.join());
      if (isl === 'g5' && subj === 'social') assert(info.books.some(b => /地理/.test(b)) && await ev(`return [...document.querySelectorAll('[data-k]')].some(x => /^geo:/.test(x.dataset.k))`), 'g5 社會：地理在社會底下當一冊 ' + info.books.join('／'));
      if (isl === 'g5' && subj === 'math') assert(info.cats.includes('multi*'), 'g5 數學：多格與複選標「只能列印」');
      // 範圍太大（英文全部）也照樣出；先縮到每冊前 3 個單元，出得快一點
      await ev(`document.querySelector('#pmNone').click(); document.querySelectorAll('.pm-book').forEach(b => [...b.querySelectorAll('[data-k]')].slice(0, 3).forEach(x => x.click())); return 1`);
      await tap('#pmMake'); await sleep(100);
      const s = await ev(SUM);
      assert(s && s.sum === 100 && s.shown === '100 分' && s.n > 0 && s.rows === s.cats.length && s.isl === isl && s.subj === subj && !s.missing, isl + ' ' + subj + '：出得了卷、配分加起來 100 ' + JSON.stringify(s && { n: s.n, cats: s.cats, sum: s.sum }));
      if (subj === 'english' && s) assert(s.cats.includes('listen') === s.listen, isl + ' 英文：有聽力才有「🔊 聽力播放頁」 ' + s.listen);
      if (s) made.push(s.id);
      if (isl === 'g5' && subj === 'english') { await shot('make-1180-preview.png', true); }
      await tap('#pmEdit');
    }
  }
  const L1 = await ev(`return { n: KidsPaper.store.list().length, raw: JSON.parse(localStorage.getItem('kids_papers')).length, ids: KidsPaper.store.list().map(p => p.id), li: document.querySelectorAll('#pmRecent .pm-li').length }`);
  assert(made.length === 13 && L1.n === 10 && L1.raw === 10 && L1.li === 10 && JSON.stringify(L1.ids) === JSON.stringify(made.slice(-10).reverse()), '最近 10 份：出 13 份只留最新 10 份、新的在前、畫面列 10 份 ' + JSON.stringify([made.length, L1.n, L1.li]));
  await shot('make-1180-setup.png', true);

  // ---------- 🔒 家長鎖住 ----------
  await ev(`localStorage.setItem('kids_done', JSON.stringify(KidsLock.setV({}, 'mg:g5a2', 2))); return 1`); await go('/paper/make.html'); await unlock();
  await pickRadio('pmIsl', 'g5'); await pickRadio('pmSubj', 'math'); await waitReady();
  const lk = await ev(`const x = document.querySelector('[data-k="mg:g5a2"]'), l = x.closest('label'); return { on: x.checked, cls: l.className, t: l.innerText, others: document.querySelectorAll('[data-k]:checked').length, all: document.querySelectorAll('[data-k]').length }`);
  assert(!lk.on && /pm-lk/.test(lk.cls) && /🔒 家長鎖住/.test(lk.t) && lk.others === lk.all - 1, '🔒 鎖住的單元：標「🔒 家長鎖住」、預設不勾、其他都勾 ' + JSON.stringify(lk));
  await tap('#pmNone'); await tap('#pmAll');
  assert(await ev(`return !document.querySelector('[data-k="mg:g5a2"]').checked && document.querySelectorAll('[data-k]:checked').length === document.querySelectorAll('[data-k]').length - 1`), '🔒 「全選」不勾鎖住的');
  await ev(`document.querySelector('[data-k="mg:g5a2"]').closest('.pm-book').querySelector('[data-book]').click(); return 1`);
  assert(await ev(`const b = document.querySelector('[data-k="mg:g5a2"]').closest('.pm-book'); return [...b.querySelectorAll('[data-k]')].every(x => !x.checked)`), '取消全選本冊＝這冊都不勾');
  await ev(`document.querySelector('[data-k="mg:g5a2"]').closest('.pm-book').querySelector('[data-book]').click(); return 1`);
  assert(await ev(`const b = document.querySelector('[data-k="mg:g5a2"]').closest('.pm-book'); return !document.querySelector('[data-k="mg:g5a2"]').checked && [...b.querySelectorAll('[data-k]')].filter(x => x.checked).length === b.querySelectorAll('[data-k]').length - 1`), '全選本冊跳過鎖住的');
  await only(['mg:g5a2']);
  assert(await ev(`return document.querySelector('[data-k="mg:g5a2"]').checked`), '🔒 鎖住的自己點還是能勾');
  await tap('#pmMake'); await sleep(100);
  const ls = await ev(SUM); assert(ls && ls.sum === 100 && ls.n > 0, '鎖住的單元勾了照樣出得了卷');
  await tap('#pmEdit');

  // ---------- 含延伸題 ----------
  const exU = await ev(`const S = PaperMake.state, ks = S.sc.flatMap(b => b.units.map(u => u.key)); return ks.filter(k => { const a = KidsPaper.avail(window, [k], {}), b = KidsPaper.avail(window, [k], { ext: true }); return KidsPaper.CATS.some(c => b[c] > a[c]); }).slice(0, 3)`);
  assert(exU.length > 0, 'g5 數學有延伸題的單元 ' + exU.join());
  await only(exU);
  const n0 = await ev(`return { ext: document.querySelector('#pmExt').checked, n: [...document.querySelectorAll('.pm-n')].map(x => +x.textContent.replace(/\\D/g, '')).reduce((a, b) => a + b, 0) }`);
  await tap('#pmMake'); await sleep(100); const e0 = await ev(SUM); await tap('#pmEdit');
  await ev(`document.querySelector('#pmExt').click(); return 1`); await waitReady();
  const n1 = await ev(`return { ext: document.querySelector('#pmExt').checked, n: [...document.querySelectorAll('.pm-n')].map(x => +x.textContent.replace(/\\D/g, '')).reduce((a, b) => a + b, 0) }`);
  assert(!n0.ext && n1.ext && n1.n > n0.n, '含延伸題：預設不勾；勾了範圍內題數變多 ' + JSON.stringify([n0, n1]));
  assert(e0 && !e0.ext && !e0.anyExt, '沒勾延伸題＝卷子裡沒有延伸題');
  let e1 = null; for (let i = 0; i < 6 && !(e1 && e1.anyExt); i++) { await tap(i ? '#pmAgain' : '#pmMake'); await sleep(100); e1 = await ev(SUM); }
  assert(e1 && e1.ext && e1.anyExt && e1.sum === 100, '勾了延伸題＝卷子標 ext、出得到延伸題 ' + JSON.stringify(e1 && [e1.ext, e1.anyExt]));
  await tap('#pmEdit'); await ev(`document.querySelector('#pmExt').click(); return 1`); await waitReady();

  // ---------- 弱點卷 ----------
  await only(['mg:g5a1']); await ev(`document.querySelector('#pmWeak').click(); return 1`);
  await tap('#pmMake'); await sleep(100);
  const w0 = await ev(SUM);
  assert(w0 && w0.weak && w0.weak.fromMistakes === 0 && w0.weak.fresh === w0.n && /全部出新題/.test(w0.warn) && /錯題本的原題 0 題、新題 \d+ 題/.test(await ev(`return document.querySelector('#pmWeakInfo').innerText`)), '弱點卷：沒有錯題＝全部新題、寫明原題 0 題 ' + JSON.stringify(w0 && w0.weak));
  await tap('#pmEdit');
  const ids = await ev(`const q = KidsExam.pool(window, KidsPaper.unitOf('mg:g5a1'), { forPaper: true }).filter(q => q.cat === 'mc' || q.cat === 'fill').slice(0, 8).map(q => q.id); const m = { math: {} }; q.forEach(id => { m.math[id] = { c: 0, w: 2, t: Date.now(), u: 'g5a1' }; }); localStorage.setItem('kids_mistakes', JSON.stringify(m)); return q`);
  await tap('#pmMake'); await sleep(100);
  const w1 = await ev(SUM), got = await ev(`const p = PaperMake.state.paper; return p.sections.flatMap(s => s.qs.map(q => q[1]))`);
  const inMk = got.filter(id => ids.includes(id)).length;
  assert(w1 && w1.weak && w1.weak.fromMistakes > 0 && w1.weak.fromMistakes === inMk && w1.weak.fromMistakes + w1.weak.fresh === w1.n && w1.sum === 100, '弱點卷：錯題本的原題出進去、原題＋新題＝總題數 ' + JSON.stringify(w1 && w1.weak) + ' ' + inMk);
  await shot('make-1180-weak.png');
  await tap('#pmEdit'); await ev(`document.querySelector('#pmWeak').click(); localStorage.removeItem('kids_mistakes'); return 1`);

  // ---------- 連結、複製連結 ----------
  await pickRadio('pmIsl', 'g5'); await pickRadio('pmSubj', 'english'); await waitReady();
  await only(await ev(`return PaperMake.state.sc[0].units.slice(0, 2).map(u => u.key)`));
  await tap('#pmMake'); await sleep(100);
  const lnk = await ev(`const p = PaperMake.state.paper, h = s => (document.querySelector(s) || {}).getAttribute ? document.querySelector(s).getAttribute('href') : null, dec = u => { const d = u && KidsPaper.decode(u.split('#')[1]); return d && d.id; };
    const L = { print: h('#pmPrint'), answer: h('#pmAnswer'), listen: h('#pmListen'), take: h('#pmTake') };
    return { id: p.id, listen: p.listen, L, ok: { print: /^print\\.html#p=/.test(L.print) && dec(L.print) === p.id, answer: /^print\\.html#p=.+&answer=1$/.test(L.answer) && dec(L.answer) === p.id, take: /^take\\.html#p=/.test(L.take) && dec(L.take) === p.id, listen: p.listen ? /^listen\\.html#p=/.test(L.listen) && dec(L.listen) === p.id : L.listen === null },
      blank: ['#pmPrint', '#pmAnswer'].every(s => document.querySelector(s).target === '_blank'), copyOk: document.querySelector('#pmCopy').hasAttribute('data-copy-ok') }`);
  assert(Object.values(lnk.ok).every(Boolean) && lnk.blank && lnk.copyOk, '預覽按鈕：列印／答案卷／聽力／線上作答連結都解得回同一份卷、列印開新分頁、複製鈕有 data-copy-ok ' + JSON.stringify(lnk.ok));
  const cp = await ev(`window.__cp = null; navigator.clipboard.writeText = t => { window.__cp = t; return Promise.resolve(); }; document.querySelector('#pmCopy').click(); await new Promise(r => setTimeout(r, 100)); const d = window.__cp && KidsPaper.decode(window.__cp.split('#')[1]); return { u: window.__cp, id: d && d.id, msg: document.querySelector('#pmCmsg').textContent }`);
  assert(cp.u && cp.u.startsWith(ORIGIN + '/paper/take.html#p=') && cp.id === lnk.id && /已複製/.test(cp.msg), '複製連結＝完整的作答網址、解得回同一份卷、顯示已複製 ' + (cp.u || '').slice(0, 60));
  const cp2 = await ev(`navigator.clipboard.writeText = () => Promise.reject(new Error('no')); document.execCommand = () => false; document.querySelector('#pmCopy').click(); await new Promise(r => setTimeout(r, 100)); const m = document.querySelector('#pmCmsg'); return { t: m.textContent, ok: m.hasAttribute('data-copy-ok') }`);
  assert(/請長按複製這個網址：http/.test(cp2.t) && cp2.ok, '不能自動複製＝把網址寫出來（在 data-copy-ok 裡，可長按複製）');
  const again = await ev(`const a = PaperMake.state.paper.id; document.querySelector('#pmAgain').click(); return { a, b: PaperMake.state.paper.id, top: KidsPaper.store.list()[0].id }`);
  assert(again.a !== again.b && again.top === again.b, '換一份：換 seed 重出一份新的、存到最近的最前面');
  // 打開、刪除
  const op = await ev(`const L = KidsPaper.store.list(), want = L[3].id; document.querySelector('#pmEdit').click(); document.querySelector('[data-open="' + want + '"]').click(); for (let i = 0; i < 60 && !(PaperMake.state.paper && PaperMake.state.paper.id === want && document.querySelector('#pmPrev')); i++) await new Promise(r => setTimeout(r, 100)); return { want, got: PaperMake.state.paper && PaperMake.state.paper.id, sum: document.querySelector('#pmSum') && document.querySelector('#pmSum').textContent }`);
  assert(op.got === op.want && op.sum === '100 分', '最近的卷：打開＝重開那一份的預覽 ' + JSON.stringify(op));
  const dl = await ev(`const L = KidsPaper.store.list(), id = L[1].id; window.confirm = () => false; document.querySelector('[data-del="' + id + '"]').click(); const keep = KidsPaper.store.list().length; window.confirm = () => true; document.querySelector('[data-del="' + id + '"]').click(); return { keep, n: KidsPaper.store.list().length, gone: !KidsPaper.store.get(id), li: document.querySelectorAll('#pmRecent .pm-li').length }`);
  assert(dl.keep === 10 && dl.n === 9 && dl.gone && dl.li === 9, '最近的卷：刪除先問，取消＝不刪、確定＝刪掉 ' + JSON.stringify(dl));

  // ---------- 審查三項：bfcache 還原要鎖回去、換科載入中打開舊卷再改設定不會卡住、存不下要說 ----------
  await go('/paper/make.html'); await unlock();
  await ev(`window.__k = 1; window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: false })); return 1`); await sleep(300);
  assert(await ev(`return window.__k === 1 && !!document.querySelector('#pmGrade')`), 'pageshow 不是從 bfcache 還原＝不動');
  await ev(`window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); return 1`); await sleep(1500);
  for (let i = 0; i < 50 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100);
  assert(await ev(`return window.__k === undefined && !!document.querySelector('#pmGate') && !document.querySelector('#pmGrade')`), '從作答頁按上一頁（bfcache 還原）＝重新整理、鎖回家長密碼');
  await unlock(); await waitReady();
  HOLD = /\/math\/grade\//;
  await pickRadio('pmSubj', 'math'); await sleep(300);
  const mid = await ev(`const p = KidsPaper.store.list().find(p => p.isl === 'g5' && p.subj === 'math'); document.querySelector('[data-open="' + p.id + '"]').click(); return { id: p.id, ready: PaperMake.state.ready }`);
  release();
  for (let i = 0; i < 100 && !(await ev(`return !!document.querySelector('#pmPrev')`)); i++) await sleep(100);
  await tap('#pmEdit');
  const rc = await waitReady() && await ev(`return { subj: PaperMake.state.subj, go: !document.querySelector('#pmMake').disabled, cats: document.querySelectorAll('[data-cat]').length }`);
  assert(!mid.ready && rc && rc.subj === 'math' && rc.go && rc.cats > 0, '換科題庫還在載就打開舊卷、再按改設定＝不會卡在載入中 ' + JSON.stringify([mid, rc]));
  await ev(`window.__save = KidsPaper.store.save; KidsPaper.store.save = () => false; return 1`);
  await only(['mg:g5a1']); await tap('#pmMake'); await sleep(100);
  const ns = await ev(`const e = document.querySelector('#pmNoSave'); KidsPaper.store.save = window.__save; return e && e.textContent`);
  assert(/這台存不下，請用「🔗 複製連結」保存/.test(ns || ''), '存不下（store.save 回 false）＝預覽寫「這台存不下，請用複製連結保存」');
  await tap('#pmAgain'); assert(await ev(`return !document.querySelector('#pmNoSave') && !!document.querySelector('#pmPrev')`), '存得下＝不顯示存不下');

  // 空卷：範圍和題型組合抽不到題 → 不存、不給連結，寫明要多選
  await tap('#pmEdit'); await waitReady();
  const ez = await ev(`const S = PaperMake.state, ks = S.sc.flatMap(b => b.units.map(u => u.key)), shown = [...document.querySelectorAll('[data-cat]')].map(x => x.dataset.cat);
    for (const k of ks) for (const c of shown) if (!KidsPaper.avail(window, [k], {})[c]) return { k, c }; return null`);
  assert(!!ez, '找得到抽不到題的單元＋題型組合 ' + JSON.stringify(ez));
  if (ez) {
    await only([ez.k]); await ev(`for (let i = 0; i < 12; i++) { const x = [...document.querySelectorAll('[data-cat]')].find(x => (x.dataset.cat === ${JSON.stringify(ez.c)}) !== x.checked); if (!x) break; x.click(); } return 1`);
    const n0 = await ev(`return KidsPaper.store.list().length`); await tap('#pmMake'); await sleep(100);
    const e = await ev(`return { n: KidsPaper.store.list().length, raw: JSON.parse(localStorage.getItem('kids_papers')).length, prev: !!document.querySelector('#pmPrev'), links: document.querySelectorAll('a[href*="#p="]').length, msg: document.querySelector('#pmNeed').textContent }`);
    assert(e.n === n0 && e.raw === n0 && !e.prev && !e.links && e.msg === '這個範圍和題型組合抽不到題目，請多選幾個單元或題型。', '空卷：不存、不給連結、寫明抽不到題 ' + JSON.stringify(e));
  }

  // ---------- 三種寬度 ----------
  for (const [w, h] of [[375, 812], [820, 1180], [1180, 820]]) {
    await size(w, h); await go('/paper/make.html'); await shot(`make-${w}-gate.png`); await unlock();
    await pickRadio('pmIsl', 'g5'); await pickRadio('pmSubj', 'math'); await waitReady();
    const a = await ev(LOOK); assert(a.fit && !a.small.length && !a.over.length, w + '：設定頁不破版、字 ≥ 11px ' + JSON.stringify(a).slice(0, 200));
    await shot(`make-${w}-setup.png`, true);
    if (OUT) { await ev(`document.querySelector('#pmOpt').scrollIntoView(); return 1`); await sleep(100); const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, `make-${w}-opts-view.png`), Buffer.from(r.data, 'base64')); }
    await pickRadio('pmSubj', 'english'); await waitReady(); await only(await ev(`return PaperMake.state.sc[0].units.slice(0, 1).map(u => u.key)`));
    await ev(`document.querySelector('#pmWeak').click(); return 1`); await tap('#pmMake'); await sleep(100);
    const b = await ev(LOOK); assert(b.fit && !b.small.length && !b.over.length && await ev(`return !!document.querySelector('#pmPrev')`), w + '：預覽不破版、字 ≥ 11px ' + JSON.stringify(b).slice(0, 200));
    await shot(`make-${w}-preview.png`, true);
  }
  await size(1180, 820);
  const m = miss.filter(p => !/^\/(paper\/(print|take|listen)\.html)$/.test(p));
  assert(!m.length, '題庫用 loadFor(…, "../") 載、沒有 404 ' + m.slice(0, 5).join());
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pmb-'));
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
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (HOLD && HOLD.test(u)) held.push(() => cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { })); else if (u.startsWith(ORIGIN)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }   // 擋掉所有外連
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    const errs = errors.filter(m => !/ERR_FAILED|BlockedByClient|Failed to load|Failed to fetch/.test(m));
    assert(!errs.length, 'no JS errors ' + errs.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'paper-make-browser FAILED' : 'paper-make-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
