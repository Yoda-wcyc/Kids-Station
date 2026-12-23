// test/math-figure-browser.js — 數學圖的字夠不夠大＋延伸題（12-13）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）
// 375／820／1180：每個年級的題目圖、選項圖、重點卡圖，🎬 動畫每一步，國一元件每一步，分數數線：顯示出來的字 ≥ 11px、字不疊在一起、不超出圖框
// 延伸題：練習看得到「延伸」標記；錯題本裡的舊延伸題能重做、連對 3 次畢業清掉
// 用法：node test/math-figure-browser.js [網站資料夾]；MF_PD＝Chrome 除錯 port；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), PD = +process.env.MF_PD || 0;
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((req, res) => {
  const f = path.join(SITE, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0, ORIGIN = '', n = 0; const pend = new Map(), errors = [], fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((y, x) => pend.set(id, { y, x })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(250); for (let i = 0; i < 100 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(250); await ev('if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1'); }
// 一張 svg：最小字（實際顯示 px）、疊在一起的字、超出圖框的字（淡出中的不算）
const FIG = `const fig = s => { const R = s.getBoundingClientRect(), T = [...s.querySelectorAll('text')].filter(t => { if (!t.textContent.trim() || !t.getBoundingClientRect().width) return 0; for (let e = t; e && e !== s; e = e.parentNode) if (+(e.getAttribute('opacity') || 1) < .3) return 0; return 1; })
    .map(t => ({ f: parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a, b: t.getBoundingClientRect(), s: t.textContent })), out = [];
  T.forEach((x, i) => { if (x.f < 11) out.push('字 ' + x.f.toFixed(1) + 'px「' + x.s + '」'); if (x.b.left < R.left - 1 || x.b.right > R.right + 1 || x.b.bottom > R.bottom + 2) out.push('超框「' + x.s + '」');
    T.slice(i + 1).forEach(y => { if (Math.min(x.b.right, y.b.right) - Math.max(x.b.left, y.b.left) > 1 && Math.min(x.b.bottom, y.b.bottom) - Math.max(x.b.top, y.b.top) > Math.min(x.b.height, y.b.height) * .35) out.push('重疊「' + x.s + '」「' + y.s + '」'); }); });
  return out; };`;
const take = (tag, r) => { n += r.n; r.bad.forEach(b => fails.push(tag + ' ' + b)); };

async function figures(w) {
  await go('/math/grade.html');   // 不帶參數＝載全部單元（2026-12-23 起單元頁只載自己的）
  take(w, await ev(FIG + `const bad = [], host = document.createElement('section'); let n = 0; document.querySelector('main.mg').appendChild(host);
    const put = (id, h) => { if (!/<svg/.test(h)) return; host.innerHTML = '<div class="card">' + h + '</div>'; host.querySelectorAll('svg').forEach(s => { n++; const b = fig(s); if (b.length) bad.push(id + '：' + b.slice(0, 3).join('、')); }); };
    for (const u in MG.UNITS) { MG.UNITS[u].cards.forEach((c, i) => put(u + ' 卡' + (i + 1), c.svg || ''));
      MG.bank(u).concat(MG.checks(u)).forEach(q => put(q.id, MG.html(q.q) + (q.svg || '') + (q.t === 'mc' || q.t === 'set' ? '<div class="opts">' + q.opts.map(o => '<button type="button" class="btn">' + MG.html(o) + '</button>').join('') + '</div>' : ''))); }
    return { n, bad }`));
  // 點格子題（國一）：圖是頁面自己畫的 → 真的進練習看每一題
  const gus = await ev(`return Object.keys(MG.UNITS).filter(u => MG.bank(u).some(q => q.t === 'grid'))`); ok(gus.length > 1, '有點格子題的單元 ' + gus);
  for (const u of gus) { await go('/math/grade.html?u=' + u);
  take(w + ' 點格子', await ev(FIG + `const qs = MG.bank('${u}').filter(q => q.t === 'grid'), bad = [], R = MG.round; document.querySelector('#go-prac').click(); MG.round = () => qs; (document.querySelector('#p-go') || document.querySelector('#go-prac')).click();
    for (const q of qs) { await sleep(20); const s = document.querySelector('#p-card .g7grid'); if (!s) { bad.push(q.id + ' 沒畫出來'); break; } fig(s).forEach(b => bad.push(q.id + '：' + b)); s.setAttribute('data-sel', '0,0'); document.querySelector('#p-ok').click(); await sleep(20); const x = document.querySelector('#p-next'); if (!x) { bad.push(q.id + ' 卡住 ' + document.querySelector('#p-msg').textContent); break; } x.click(); } MG.round = R; return { n: qs.length, bad }`)); }
  await go('/math/fraction.html'); take(w + ' fraction', await ev(FIG + `return { n: 1, bad: fig(document.getElementById('nl')) }`));
}
async function steps(w) {
  for (const id of require('../math/anim.js').ORDER) { await go('/math/anim.html?id=' + id); take(w + ' 動畫' + id, await ev(FIG + `const bad = []; let n = 0; for (let k = 0; k < 30; k++) { await sleep(40); n++; fig(document.getElementById('svg')).forEach(b => bad.push('第' + (k + 1) + '步 ' + b)); const x = document.getElementById('next'); if (x.hidden || /練習/.test(x.textContent)) break; x.click(); } return { n, bad }`)); }
  if (w !== 375) return;   // 動畫三種寬都看；國一元件只看 375
  for (const u of Array.from({ length: 25 }, (_, i) => i < 11 ? 'g7a' + (i + 1) : 'g7b' + (i - 10))) { await go('/math/grade.html?u=' + u);
    take(w + ' ' + u, await ev(FIG + `const bad = []; let n = 0;
      for (const el of document.querySelectorAll('#learn .g7l')) { const chk = t => el.querySelectorAll('svg.g7-svg').forEach(s => { n++; fig(s).forEach(b => bad.push(el.id + ' ' + t + ' ' + b)); }); chk('開始');
        if (/^steps/.test(el.id)) for (let k = 2; k < 40; k++) { const x = el.querySelector('[data-a="next"]'); if (!x || /練一題/.test(x.textContent)) break; x.click(); await sleep(40); chk('第' + k + '步'); }
        else for (const m of [...el.querySelectorAll('[data-mode],[data-s]')].map(b => [...el.querySelectorAll('button')].indexOf(b))) { const b = el.querySelectorAll('button')[m]; if (b) { b.click(); await sleep(40); chk('按' + b.textContent.trim().slice(0, 6)); } } }
      return { n, bad }`)); }
}
async function ext() {
  await go('/math/grade.html?u=g5a5'); await ev('localStorage.clear(); return 1');
  // 練習：抽到延伸題為止（每輪重來），標記要在；一般題沒有標記
  await go('/math/grade.html?u=g5a5');
  const r = await ev(`const seen = { ext: 0, extTag: 0, norm: 0, normTag: 0 }; const tab = document.querySelector('#go-prac'); if (tab) tab.click(); const pick = MG.pickRound, all = MG.bank('g5a5');
    for (const q of [all.find(q => q.id === 'g5a5-polyang1'), all.find(q => q.t === 'num' && !/polyang/.test(q.id))]) { MG.pickRound = () => [q]; const g = document.querySelector('#p-go') || document.querySelector('#go-prac'); g.click(); await sleep(60); const t = !!document.querySelector('#prac .ext'), k = /polyang/.test(q.id) ? 'ext' : 'norm'; seen[k]++; if (t) seen[k + 'Tag']++;
      const v = MG.H.toDec(q.a); document.querySelector('#p-card input').value = v; document.querySelector('#p-ok').click(); await sleep(60); document.querySelector('#p-next').click(); await sleep(60); }
    MG.pickRound = pick; return seen`);
  ok(r.ext === 1 && r.extTag === 1, '練習：延伸題有「延伸」標記 ' + JSON.stringify(r)); ok(r.norm === 1 && r.normTag === 0, '練習：一般題沒有標記 ' + JSON.stringify(r));
  // 錯題本：照舊格式存的延伸題 → 重做 3 次 → 畢業
  await go('/math/grade.html'); await ev(`localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); const m = MG.mkEntry(MG.byId('g5a2-gcd30')); KidsMistakes.record('math', m.id, false, m.p); return 1`);
  for (let i = 1; i <= 3; i++) { await go('/math/grade.html?mistakes=1&x=' + i);
    const q = await ev(`const i = document.querySelector('#p-card input'); if (!i) return null; const tag = !!document.querySelector('#prac .ext'); i.value = '9'; document.querySelector('#p-ok').click(); await sleep(60); return { tag, left: KidsMistakes.list('math').length, fb: document.querySelector('#p-fb').textContent.slice(0, 6) }`);
    ok(q && q.tag && /答對/.test(q.fb) && q.left === (i < 3 ? 1 : 0), '錯題重做第 ' + i + ' 次 ' + JSON.stringify(q)); }
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mf-'));
  const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PD, '--user-data-dir=' + dir, '--no-first-run', '--disable-background-networking', '--disable-sync', '--disable-extensions', '--hide-scrollbars', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  try {
    let t; for (let i = 0; i < 60 && !t; i++) { await sleep(200); try { t = (await (await fetch('http://127.0.0.1:' + devPort() + '/json')).json()).find(x => x.type === 'page'); } catch (e) { } }
    ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
    ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.x(new Error(d.error.message)) : p.y(d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 300)); };
    await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    for (const w of [375, 820, 1180]) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: w < 600 ? 812 : 900, deviceScaleFactor: 1, mobile: w < 600 }); await figures(w); await steps(w); if (w === 375) await ext(); }
    ok(!errors.length, 'JS 錯誤 ' + errors.join(' | '));
  } catch (e) { fails.push('中斷 ' + (e.stack || e)); }
  try { await cdp('Browser.close'); } catch (e) { } ch.kill(); srv.close(); await sleep(600); try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { }
  fails.slice(0, 40).forEach(f => console.error('FAIL ' + f)); console.log(fails.length ? `math-figure-browser: ${fails.length} FAILED / ${n}` : `math-figure-browser OK (${n} checks)`);
  process.exit(fails.length ? 1 : 0);
})();
