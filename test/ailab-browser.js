// test/ailab-browser.js — 🤖 AI・機器人實驗室 headless Chrome 實測（puppeteer-core 借用 game/hero-world/src/node_modules；本機靜態伺服器；Blockly 從 unpkg 載，要網路）。
// 用法：node test/ailab-browser.js；環境變數 AL_SHOTS＝截圖資料夾、AL_PORT 換 port、CHROME＝Chrome 路徑。不移動真的滑鼠（headless）。
// 首頁（第 2 關鎖著）→ 第 1 關：手指把「前進」從積木盒拖到「開始」底下 → 4 個前進＝「小方不會游泳」＋積木標紅 → ↺ 重來回起點
//   → 正解 3 星（kids_lab、學習幣 lab_level 一次、每次執行 answer('ai')）→ 存到程式庫 → 中英切換積木不變 → 第 1～10 關正解都過（真的頁面、真的 Blockly）
//   → 第 4 關沒登入不執行 → Blockly 被擋：面板顯示失敗＋重試 → iPad 直／橫：按鈕 ≥44px、都在畫面內、不重疊；全程 JS 例外 0。
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const puppeteer = require(path.join(__dirname, '..', 'game', 'hero-world', 'src', 'node_modules', 'puppeteer-core'));
const SITE = path.resolve(__dirname, '..'), OUT = process.env.AL_SHOTS || '', PORT = +process.env.AL_PORT || 8933, ORIGIN = 'http://127.0.0.1:' + PORT;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = []; let n = 0;
const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); n++; log.push('ok ' + m); console.log('ok', m); };
const HOOK = `window.__rep = []; window.__ans = [];
  if (window.KidsCoins) { const rp = KidsCoins.report; KidsCoins.report = function (e) { __rep.push(e); return Promise.resolve(null); }; KidsCoins.answer = function (ok, k) { __ans.push([ok, k]); }; }
  if (window.KidsAuth) { KidsAuth.requireLogin = () => !window.__noLogin; KidsAuth.startActivity = () => true; }`;

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
  const errs = [];
  try {
    const p = await browser.newPage();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text()); });
    await p.setViewport({ width: 1180, height: 820, hasTouch: true, isMobile: false });
    const go = async (u) => { await p.goto(ORIGIN + u, { waitUntil: 'load' }); await p.evaluate(HOOK); };
    const ready = () => p.waitForFunction(() => window.LabPage && LabPage.view && LabPage.view() && LabPage.panel().workspace() && !LabPage.S.busy, { timeout: 40000 });
    const shot = async name => { if (OUT) { await sleep(400); await p.screenshot({ path: path.join(OUT, name) }); log.push('shot ' + name); } };
    const runAndWait = async () => { await p.evaluate(() => { const c = document.getElementById('lv-card'); if (c) c.hidden = true; LabPage.run(); }); await p.waitForFunction(() => !LabPage.S.busy && !document.getElementById('lv-card').hidden, { timeout: 40000 }); };
    // ---- 首頁 ----
    await go('/ailab/index.html');
    await p.evaluate(() => { localStorage.clear(); }); await go('/ailab/index.html'); await p.waitForSelector('.al-lvbtn');
    assert(await p.evaluate(() => document.querySelectorAll('.al-lvbtn').length === 10 && !!document.querySelector('a.al-lvbtn[data-lv="1"]') && !!document.querySelector('span.al-lvbtn.locked[data-lv="2"]') && document.querySelectorAll('.al-concept').length === 3 && /0\/300/.test(document.querySelector('.al-total').textContent)), 'home: 10 level buttons, level 2 locked, 3 idea-lesson cards, ⭐ 0/300');
    assert(await p.evaluate(() => ['../ai/ask-well.html', '../ai/hallucinate.html', '../ai/secrets.html'].every(h => !!document.querySelector('.al-concept[href="' + h + '"]'))), 'home: idea lessons link to the original AI pages');
    // ---- 第 1 關 ----
    await go('/ailab/index.html?lv=1'); await ready();
    assert(await p.evaluate(() => !!document.querySelector('.lv-demo')), 'level 1: first-time drag demo shows');
    await p.evaluate(() => document.querySelector('.lv-demo').click());
    // 手指拖：積木盒裡的「前進」→ 「開始」底下
    const pos = await p.evaluate(() => { const ws = LabPage.panel().workspace(), fl = ws.getFlyout().getWorkspace().getTopBlocks(false)[0], st = ws.getTopBlocks(false).find(b => b.type === 'bot_start'); const a = fl.getSvgRoot().getBoundingClientRect(), b = st.getSvgRoot().getBoundingClientRect(); return { fx: a.left + 18, fy: a.top + a.height / 2, tx: b.left + 18, ty: b.bottom + 14 }; });
    await p.touchscreen.touchStart(pos.fx, pos.fy); for (let i = 1; i <= 12; i++) { await p.touchscreen.touchMove(pos.fx + (pos.tx - pos.fx) * i / 12, pos.fy + (pos.ty - pos.fy) * i / 12); await sleep(16); } await p.touchscreen.touchEnd(); await sleep(400);
    assert(await p.evaluate(() => JSON.stringify(LabPage.panel().program().ast) === '[["fwd"]]'), 'touch drag: "move forward" snapped under "▶ start": ' + await p.evaluate(() => JSON.stringify(LabPage.panel().program().ast)));
    // 錯：4 個前進
    await p.evaluate(() => LabPage.panel().loadAst([['fwd'], ['fwd'], ['fwd'], ['fwd']]));
    await runAndWait();
    assert(await p.evaluate(() => /游泳/.test(document.getElementById('lv-card').textContent) && document.querySelectorAll('.alp-err').length === 1 && !JSON.parse(localStorage.getItem('kids_lab') || '{}').s), 'wrong program: card says 小方不會游泳, the failing block is red, nothing recorded');
    assert(await p.evaluate(() => __ans.length === 1 && __ans[0][0] === false && __ans[0][1] === 'ai' && __rep.length === 0), 'every run: KidsCoins.answer(false, "ai"); no lab_level coins on fail');
    await p.click('[data-act=redo]'); await sleep(600);
    assert(await p.evaluate(() => { const b = LabPage.view().info().bot; return b.x === 1.5 && b.z === 1.5 && !document.querySelector('.alp-err') && document.getElementById('lv-card').hidden; }), '↺ reset: Cubo back at the start, red mark cleared');
    // 正解
    await p.evaluate(() => LabPage.panel().loadAst([['fwd'], ['fwd'], ['fwd']]));
    await shot('lab-level1.png');
    await runAndWait();
    const L1 = await p.evaluate(() => ({ s: JSON.parse(localStorage.getItem('kids_lab')).s, rep: __rep, card: document.getElementById('lv-card').textContent, bot: LabPage.view().info().bot }));
    assert(L1.s[1] === 3 && L1.rep.length === 1 && L1.rep[0].type === 'lab_level' && L1.rep[0].item === 'lab:L001' && L1.rep[0].correct === 3 && L1.rep[0].total === 3 && /★★★/.test(L1.card) && L1.bot.x === 4.5, 'solution: 3 stars saved, lab_level lab:L001 3/3 reported once, Cubo on the flag');
    await shot('lab-level1-clear.png');
    await p.evaluate(() => { LabPage.reset(); }); await sleep(300); await runAndWait();
    assert(await p.evaluate(() => __rep.length === 1), 'second clear: no more lab_level coins');
    // 存到程式庫
    await p.click('[data-act=savelib]'); await p.waitForSelector('.alp-in'); await p.type('.alp-in', '走到旗子'); await p.click('[data-act=save-ok]'); await sleep(300);
    assert(await p.evaluate(() => { const L = JSON.parse(localStorage.getItem('kids_bot_lib')); return L.progs.length === 1 && L.progs[0].name === '走到旗子' && L.progs[0].from === 'lab:1' && L.progs[0].blocks === 3; }), 'save to library: kids_bot_lib has the program (from lab:1, 3 blocks)');
    // 中英切換
    await p.waitForFunction(() => document.querySelector('.alp-dlg').hidden, { timeout: 5000 });
    await p.click('[data-act=lang]'); await sleep(800);
    const en = await p.evaluate(() => ({ txt: /move.forward/.test([...document.querySelectorAll('.alp-ws svg')].map(s => s.textContent).join()), n: LabPage.panel().program().blocks, k: localStorage.getItem('kids_bot_lang'), t: document.querySelector('.lv-title').textContent }));
    assert(en.txt && en.n === 3 && en.k === 'en' && /Level 1/.test(en.t), 'EN: block text in English, same 3 blocks, page title switches ' + JSON.stringify(en));
    await p.click('[data-act=lang]'); await sleep(800);
    assert(await p.evaluate(() => /前進/.test([...document.querySelectorAll('.alp-ws svg')].map(s => s.textContent).join()) && LabPage.panel().program().blocks === 3), '中: back to Chinese, blocks unchanged');
    // ---- 第 1～10 關正解（真的頁面、真的 Blockly）----
    const C = JSON.parse(fs.readFileSync(path.join(SITE, 'ailab', 'levels', 'ch01.json'), 'utf8'));
    for (const lv of C.levels) {
      await go('/ailab/index.html?lv=' + lv.n + '&test=1'); await ready();
      assert(await p.evaluate(n => LabPage.lv.n === n && LabPage.panel().workspace().getFlyout().getWorkspace().getTopBlocks(false).length === LabPage.lv.toolbox.length - 1, lv.n), 'L' + lv.n + ': opens, toolbox = ' + lv.toolbox.length + ' blocks');
      await p.evaluate(a => LabPage.panel().loadAst(a), lv.solution);
      assert(await p.evaluate(a => JSON.stringify(LabPage.panel().program().ast) === JSON.stringify(a), lv.solution), 'L' + lv.n + ': Blockly round-trips the solution');
      if (lv.n === 10) { await p.evaluate(() => { localStorage.removeItem('kids_lab_speed'); }); }
      await runAndWait();
      const r = await p.evaluate(n => ({ s: JSON.parse(localStorage.getItem('kids_lab')).s[n], card: document.getElementById('lv-card').className }), lv.n);
      assert(r.s === 3 && /win/.test(r.card), 'L' + lv.n + ' ' + lv.name.zh + ': solution clears with 3 stars');
      if (lv.n === 10) { assert(await p.evaluate(() => /方塊世界的背包裡出現機器人小方/.test(document.getElementById('lv-card').textContent) && LabPage.view().info().crystalsLeft === 0), 'L10: chapter 1 done → robot unlocked message'); await p.evaluate(() => { document.getElementById('lv-card').hidden = true; LabPage.reset(); }); await sleep(800); await shot('lab-level10.png'); }
    }
    assert(await p.evaluate(() => __rep.length === 1 && __rep[0].item === 'lab:L010'), 'L10 coins item lab:L010');
    await go('/ailab/index.html'); await p.waitForSelector('.al-lvbtn');
    assert(await p.evaluate(() => /30\/300/.test(document.querySelector('.al-total').textContent) && !!document.querySelector('.al-game a[href="../game/hero-world/"]')), 'home: ⭐ 30/300, link to Block World (Cubo unlocked)');
    // ---- 第 4 關起要登入 ----
    await go('/ailab/index.html?lv=4&test=1'); await ready(); await p.evaluate(() => { window.__noLogin = true; LabPage.panel().loadAst([['fwd']]); LabPage.run(); }); await sleep(500);
    assert(await p.evaluate(() => document.getElementById('lv-card').hidden && !LabPage.S.busy && __ans.length === 0), 'level 4 without login: does not run');
    await go('/ailab/index.html?lv=2&test=1'); await ready(); await p.evaluate(() => { window.__noLogin = true; LabPage.panel().loadAst([['fwd']]); }); await runAndWait();
    assert(await p.evaluate(() => __ans.length === 1), 'level 1～3 free trial: runs without login');
    // ---- iPad 直／橫 ----
    for (const [w, h] of [[820, 1180], [1180, 820]]) {
      await p.setViewport({ width: w, height: h, hasTouch: true, isMobile: true }); await go('/ailab/index.html?lv=7&test=1'); await ready(); await sleep(500);
      const L = await p.evaluate(() => {
        const vis = [...document.querySelectorAll('.lv-top .btn, .alp-bar .alp-btn, .lv-ctl .btn')].filter(e => e.offsetParent), R = e => e.getBoundingClientRect();
        const small = vis.filter(e => R(e).height < 44 || R(e).width < 44).map(e => e.textContent), out = vis.filter(e => R(e).right > innerWidth + 1 || R(e).bottom > innerHeight + 1 || R(e).left < -1).map(e => e.textContent);
        const top = R(document.querySelector('.lv-top')), view = R(document.querySelector('.lv-view')), pan = R(document.querySelector('.lv-panel'));
        const overlap = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        return { small, out, ov: overlap(top, view) || overlap(top, pan) || overlap(view, pan), view: [view.width, view.height], pan: [pan.width, pan.height], scroll: document.documentElement.scrollWidth > innerWidth };
      });
      assert(!L.small.length && !L.out.length && !L.ov && !L.scroll && L.view[1] > 200 && L.pan[1] > 300, `iPad ${w}×${h}: buttons ≥44px, inside the screen, title/3D/panel not overlapping: ` + JSON.stringify(L));
    }
    // ---- Blockly 被擋 ----
    const q = await browser.newPage(); await q.setViewport({ width: 1180, height: 820 }); await q.setRequestInterception(true);
    q.on('request', r => (r.url().includes('unpkg.com') ? r.abort() : r.continue())); q.on('pageerror', e => errs.push(e.message));
    await q.goto(ORIGIN + '/ailab/index.html?lv=1&test=1', { waitUntil: 'load' }); await q.waitForSelector('.alp-msg [data-act=retry]', { timeout: 20000 });
    assert(await q.evaluate(() => /載入失敗/.test(document.querySelector('.alp-msg').textContent) && !!LabPage.view), 'Blockly blocked: panel shows "載入失敗" + retry, page still works');
    const real = errs.filter(e => !/unpkg|ERR_FAILED|net::/.test(e));
    assert(!real.length, 'no JS errors: ' + JSON.stringify(real.slice(0, 5)));
  } finally { await browser.close(); srv.close(); }
  console.log('ailab-browser OK ' + n + ' checks');
})().catch(e => { console.error(e && e.stack || e); console.error(log.slice(-5).join('\n')); srv.close(); process.exit(1); });
