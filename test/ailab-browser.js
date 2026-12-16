// test/ailab-browser.js — 🤖 AI・機器人實驗室 headless Chrome 實測（puppeteer-core 借用 game/hero-world/src/node_modules；本機靜態伺服器；Blockly 從 unpkg 載，要網路）。
// 用法：node test/ailab-browser.js；環境變數 AL_SHOTS＝截圖資料夾、AL_PORT 換 port、CHROME＝Chrome 路徑。不移動真的滑鼠（headless）。
// 首頁（第 2 關鎖著）→ 第 1 關：手指把「前進」從積木盒拖到「開始」底下 → 4 個前進＝「小方不會游泳」＋積木標紅 → ↺ 重來回起點
//   → 正解 3 星（kids_lab、學習幣 lab_level 一次、每次執行 answer('ai')）→ 存到程式庫 → 中英切換積木不變 → 第 1～10 關正解都過（真的頁面、真的 Blockly）
//   → 第 4 關沒登入不執行 → Blockly 被擋：面板顯示失敗＋重試 → iPad 直／橫：按鈕 ≥44px、都在畫面內、不重疊；全程 JS 例外 0。
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const puppeteer = require(path.join(__dirname, '..', 'game', 'hero-world', 'src', 'node_modules', 'puppeteer-core'));
const SITE = path.resolve(__dirname, '..'), OUT = process.env.AL_SHOTS || '', PORT = +process.env.AL_PORT || 0;
let ORIGIN = 'http://127.0.0.1';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
const sleep = ms => new Promise(r => setTimeout(r, ms));
// 等畫面真的到了那個狀態才檢查（重來／執行前的 3D 地圖 view.load 要等 worker，忙的時候超過幾百毫秒）；等不到就照樣讓下一行的 assert 報錯
const until = (p, fn, ...a) => p.waitForFunction(fn, { timeout: 15000 }, ...a).catch(() => { });
const log = []; let n = 0;
const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); n++; log.push('ok ' + m); console.log('ok', m); };
const HOOK = `window.__rep = []; window.__ans = [];
  if (window.KidsCoins) { const rp = KidsCoins.report; KidsCoins.report = function (e) { __rep.push(e); return Promise.resolve(null); }; KidsCoins.answer = function (ok, k) { __ans.push([ok, k]); }; }
  if (window.KidsAuth) { KidsAuth.requireLogin = () => !window.__noLogin; KidsAuth.startActivity = () => true; }`;

(async () => {
  await new Promise(r => srv.listen(PORT, r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio'] });
  const errs = [];
  try {
    const p = await browser.newPage();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text()); });
    await p.setViewport({ width: 1180, height: 820, hasTouch: true, isMobile: false });
    const go = async (u) => { await p.goto(ORIGIN + u, { waitUntil: 'load' }); await p.evaluate(HOOK); };
    const ready = () => p.waitForFunction(() => window.LabPage && LabPage.view && LabPage.view() && LabPage.panel().workspace() && !LabPage.S.busy, { timeout: 40000 });
    const shot = async name => { if (OUT) { await sleep(400); await p.screenshot({ path: path.join(OUT, name) }); log.push('shot ' + name); } };
    // 通用：正解用到的每個下拉值（方塊、方向、類別…），在乾淨的面板選單裡都選得到（變數名、指令名除外：孩子自己取的）
    const MENU = a => p.evaluate(a => {
      const ws = LabPage.panel().workspace(), bad = [], B = window.Blockly; B.Events.disable();
      try {
        (function walk(o) {
          if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk);
          if (o.type && o.fields) { const b = ws.newBlock(o.type); Object.keys(o.fields).forEach(k => { const f = b.getField(k); if (f && f.getOptions && !/^(VAR|NAME)$/.test(k) && !f.getOptions(false).some(x => x[1] === String(o.fields[k]))) bad.push(o.type + '.' + k + '=' + o.fields[k]); }); b.dispose(false); }
          Object.keys(o).forEach(k => { if (k !== 'fields') walk(o[k]); });
        })(AILabPanel.astState(AILab.clean(a)));
      } finally { B.Events.enable(); }
      return bad;
    }, a);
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
    await p.click('[data-act=redo]'); await until(p, () => { const b = LabPage.view().info().bot; return b.x === 1.5 && b.z === 1.5; });
    assert(await p.evaluate(() => { const b = LabPage.view().info().bot; return b.x === 1.5 && b.z === 1.5 && !document.querySelector('.alp-err') && document.getElementById('lv-card').hidden; }), '↺ reset: Cubo back at the start, red mark cleared');
    assert(await p.evaluate(() => { const i = LabPage.view().info(); return i.cam.pitch === 0.75 && i.cam.yaw === -0.6 && i.hat === false; }), 'level 1: usual slanted camera, no graduation cap yet');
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
      assert(await p.evaluate(n => LabPage.lv.n === n && LabPage.panel().workspace().getFlyout().getWorkspace().getTopBlocks(false).length === AILab.toolboxFor(LabPage.lv).length - 1, lv.n), 'L' + lv.n + ': opens, toolbox = ' + lv.toolbox.length + ' blocks');
      { const bad = await MENU(lv.solution); assert(!bad.length, 'L' + lv.n + ': every dropdown value in the solution can be picked in the UI ' + JSON.stringify(bad)); }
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
    // ---- 第 2～10 章：每關正解在真的頁面、真的 Blockly 跑過（積木 → AST → 3 星）；第 10 章 AI 關用 ai.solve 的例子／獎勵 ----
    const A = require(path.join(SITE, 'ailab', 'ailab-core.js'));
    const chs = fs.readdirSync(path.join(SITE, 'ailab', 'levels')).filter(f => /^ch(0[2-9]|10)\.json$/.test(f)).sort();
    for (const f of chs) {
      const CC = JSON.parse(fs.readFileSync(path.join(SITE, 'ailab', 'levels', f), 'utf8'));
      for (const lv of CC.levels) {
        await go('/ailab/index.html?lv=' + lv.n + '&test=1&preview=1'); await ready();
        const so = A.solveOpt(lv);
        { const bad = await MENU(lv.solution); assert(!bad.length, 'L' + lv.n + ': every dropdown value in the solution can be picked in the UI ' + JSON.stringify(bad)); }
        const r = await p.evaluate(async (a, so) => {
          LabPage.panel().loadAst(a); const prog = LabPage.panel().program();
          if (so.examples) LabPage.S.examples = so.examples; LabPage.S.reward = so.reward;
          const c = document.getElementById('lv-card'); c.hidden = true; LabPage.run();
          for (let i = 0; i < 400 && (LabPage.S.busy || c.hidden); i++) await new Promise(r => setTimeout(r, 50));
          return { win: /win/.test(c.className), card: c.textContent.slice(0, 80), blocks: prog.blocks, toolbox: LabPage.panel().workspace().getFlyout().getWorkspace().getTopBlocks(false).length };
        }, lv.solution, so);
        assert(r.win && /★★★/.test(r.card) && (lv.stars.by !== 'blocks' || r.blocks === lv.stars.s3) && r.toolbox === A.toolboxFor(lv).length - 1, 'L' + lv.n + ' ' + lv.name.zh + ': solution built in Blockly clears with 3 stars ' + JSON.stringify(r));
        if (lv.n === 100) assert(await p.evaluate(() => LabPage.view().info().hat === true && /畢業/.test(document.getElementById('lv-card').textContent)), 'L100 first clear: Cubo puts on the graduation cap, card says so');
      }
    }
    if (chs.length) {
      await p.evaluate(() => { const s = {}; for (let i = 1; i <= 100; i++) s[i] = 3; localStorage.setItem('kids_lab', JSON.stringify({ v: 1, s })); });
      // 看程式碼（第 31 關起）：唯讀 JS、點一行標亮積木
      await go('/ailab/index.html?lv=31&test=1'); await ready();
      await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.solution)); await p.tap('[data-act=code]'); await sleep(300);
      assert(await p.evaluate(() => { const c = document.querySelector('.alp-code'); return !c.hidden && /if \(bot\.frontIs/.test(c.textContent) && c.querySelectorAll('.alp-ln.link').length > 2; }), 'L31: </> shows read-only JavaScript');
      await go('/ailab/index.html?lv=30&test=1'); await ready(); assert(await p.evaluate(() => !document.querySelector('[data-act=code]') && !document.querySelector('[data-act=step]')), 'L30: no </> and no ⏭ yet');
      // ⏭ 一步一步（第 49 關起）：每按一下做一步
      await go('/ailab/index.html?lv=49&test=1'); await ready();
      await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.solution)); await p.tap('[data-act=step]'); await until(p, () => !!LabPage.S.waitStep);
      const st1 = await p.evaluate(() => LabPage.S.steps); await p.tap('[data-act=step]'); await until(p, s => LabPage.S.steps > s && (!!LabPage.S.waitStep || !LabPage.S.busy), st1); const st2 = await p.evaluate(() => LabPage.S.steps);
      assert(st1 >= 1 && st2 === st1 + 1, '⏭ step: one action per tap (' + st1 + ' → ' + st2 + ')');
      // 觀念課連結（第 92、94、99 關）
      for (const [n, c] of [[92, 'ask-well'], [94, 'hallucinate'], [99, 'secrets']]) { await go('/ailab/index.html?lv=' + n + '&test=1'); await ready(); assert(await p.evaluate(c => !!document.querySelector('.lv-top a[data-act=concept][href="../ai/' + c + '.html"]'), c), 'L' + n + ': 📖 idea lesson link → ai/' + c); }
      // 第 93 關：手指點例子盒放進籃子 → 例子決定小方怎麼分
      await go('/ailab/index.html?lv=93&test=1'); await ready();
      const lv93 = JSON.parse(fs.readFileSync(path.join(SITE, 'ailab', 'levels', 'ch10.json'), 'utf8')).levels.find(x => x.n === 93), cls = lv93.ai.classes;
      for (const [id, c] of lv93.ai.solve.examples) { const k = cls.indexOf(c); for (let i = 0; i <= k; i++) { await p.tap('[data-ex="' + id + '"]'); await sleep(60); } }
      const ex = await p.evaluate(() => LabPage.S.examples); assert(JSON.stringify(ex.slice().sort()) === JSON.stringify(lv93.ai.solve.examples.slice().sort()) || ex.length >= lv93.ai.solve.examples.length, 'L93: tapping the example chips fills the baskets ' + JSON.stringify(ex));
      await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.solution)); await runAndWait();
      assert(await p.evaluate(() => /win/.test(document.getElementById('lv-card').className)), 'L93: with the tapped examples the solution clears');
      // 第 95 關：一圈一圈擴散的數字出現在地圖上
      await go('/ailab/index.html?lv=95&test=1'); await ready(); await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.solution)); await runAndWait();
      assert(await p.evaluate(() => LabPage.view().info().labels > 5 && /win/.test(document.getElementById('lv-card').className)), 'L95: flood numbers drawn, clears');
      // 結果不對的失敗：說出少了哪一塊積木（第 51 關）、沒蓋好的格子在 3D 標紅叉（第 10 關）
      await go('/ailab/index.html?lv=51&test=1'); await ready(); await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.mistakes[0].prog || LabPage.lv.mistakes[0].ast)); await runAndWait();
      assert(await p.evaluate(() => /一定要用到「自訂指令」/.test(document.querySelector('#lv-card .lv-why').textContent)), 'L51: the fail card names the missing block 「自訂指令」: ' + await p.evaluate(() => document.querySelector('#lv-card .lv-why').textContent));
      await go('/ailab/index.html?lv=10&test=1'); await ready(); await p.evaluate(() => LabPage.panel().loadAst([['turn', 'L']])); await runAndWait();
      assert(await p.evaluate(() => LabPage.view().info().labels > 0 && /lose/.test(document.getElementById('lv-card').className)), 'L10: unbuilt cells marked with red ✗ in 3D (' + await p.evaluate(() => LabPage.view().info().labels) + ')');
      // 長動畫（> 80 步）：自動 4 倍速、⏩ 跳到結果一按就做完
      await go('/ailab/index.html?lv=90'); await p.evaluate(HOOK); await ready(); await p.evaluate(() => { localStorage.setItem('kids_lab_speed', '1'); LabPage.panel().loadAst(LabPage.lv.solution); document.getElementById('lv-card').hidden = true; LabPage.run(); }); await sleep(600);
      const lg = await p.evaluate(() => ({ skip: !document.querySelector('[data-act=skip]').hidden, sp: document.querySelector('[data-act=speed]').textContent, h: document.querySelector('[data-act=skip]').getBoundingClientRect().height }));
      assert(lg.skip && lg.sp === '4x' && lg.h >= 44, 'L90 long run: auto 4x and a ⏩ skip button ≥44px ' + JSON.stringify(lg));
      const t0 = Date.now(); await p.tap('[data-act=skip]'); await p.waitForFunction(() => !LabPage.S.busy && !document.getElementById('lv-card').hidden, { timeout: 15000 });
      assert(await p.evaluate(() => /win/.test(document.getElementById('lv-card').className) && document.querySelector('[data-act=skip]').hidden && document.querySelector('[data-act=speed]').textContent === '1x'), 'L90: ⏩ skip jumps to the result (' + (Date.now() - t0) + ' ms), speed button back to 1x');
      // 迷宮關（"cam":"top"）：一開始就接近俯視、北朝上；畢業帽（kids_lab 第 100 關 ≥1 星）
      for (const n of [40, 43, 50, 81, 82, 83, 84, 89, 90, 95, 96]) { await go('/ailab/index.html?lv=' + n + '&test=1'); await ready(); await p.waitForFunction(() => LabPage.view().info().cam.cam !== undefined, { timeout: 20000 }).catch(() => { }); assert(await p.evaluate(() => { const c = LabPage.view().info().cam; return /(^|\+)top($|\+)/.test(LabPage.lv.cam) && c.pitch >= 1.3 && c.yaw === 0; }), 'L' + n + ': maze level starts with the top-down camera'); }
      // 剖面（cut：靠鏡頭那排畫成玻璃）、掀蓋（lid：小方頭頂以上不畫）、從背後看（front）；關卡的格子本身不變
      for (const [n, at, want] of [[17, [8, 1, 2], 'glass'], [58, [0, 2, 0], null], [90, [1, 2, 2], null]]) { await go('/ailab/index.html?lv=' + n + '&test=1'); await ready(); await p.waitForFunction((at, want) => LabPage.view().info().cam.cam !== undefined && LabPage.view().blockAt(...at) === want, { timeout: 20000 }, at, want).catch(() => { }); assert(await p.evaluate((at, want) => LabPage.view().blockAt(...at) === want && !!AILab.levelWorld(LabPage.lv).W.get(...at), at, want), 'L' + n + ': cutaway view shows ' + (want || 'nothing') + ' at ' + at + ' but the level cell is unchanged'); }
      await go('/ailab/index.html?lv=87&test=1'); await ready(); await p.waitForFunction(() => LabPage.view().info().cam.cam !== undefined, { timeout: 20000 }).catch(() => { });
      assert(await p.evaluate(() => Math.abs(LabPage.view().info().cam.yaw - Math.PI) < 0.01), 'L87: camera behind Cubo (screen left/right = Cubo left/right)');
      await go('/ailab/index.html?lv=96&test=1'); await ready(); await p.waitForFunction(() => LabPage.view().info().cam.cam !== undefined, { timeout: 20000 }).catch(() => { });
      assert(await p.evaluate(() => { const i = LabPage.view().info(); LabPage.view().resetCam(); return i.hat === true && LabPage.view().info().cam.pitch >= 1.3; }), 'L96: Cubo wears the graduation cap (level 100 cleared); double-tap reset keeps the top-down camera');
      await shot('lab-level96-top.png');
      // 第 97 關：練習 100 回，每格分數顯示
      await go('/ailab/index.html?lv=97&test=1'); await ready(); await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.solution)); await runAndWait();
      assert(await p.evaluate(() => LabPage.view().info().labels > 5 && /win/.test(document.getElementById('lv-card').className)), 'L97: practice values drawn, reaches the flag');
      // 第 98 關：一開始的獎勵不過；用手指按 ± 改成 ai.solve 的獎勵就過
      await go('/ailab/index.html?lv=98&test=1'); await ready(); await p.evaluate(() => LabPage.panel().loadAst(LabPage.lv.solution)); await runAndWait();
      assert(await p.evaluate(() => /lose/.test(document.getElementById('lv-card').className)), 'L98: starting rewards → does not reach the flag');
      await p.evaluate(() => { document.getElementById('lv-card').hidden = true; });
      const lv98 = JSON.parse(fs.readFileSync(path.join(SITE, 'ailab', 'levels', 'ch10.json'), 'utf8')).levels.find(x => x.n === 98), want = Object.assign({}, lv98.ai.reward, lv98.ai.solve.reward);
      for (const k of lv98.ai.editReward) { let cur = await p.evaluate(k => LabPage.S.reward[k] || 0, k); while (cur !== (want[k] || 0)) { await p.tap('[data-rw="' + k + '"] button:' + (cur < (want[k] || 0) ? 'last-child' : 'first-of-type')); await sleep(40); cur = await p.evaluate(k => LabPage.S.reward[k] || 0, k); } }
      await runAndWait();
      assert(await p.evaluate(() => /win/.test(document.getElementById('lv-card').className)), 'L98: after fixing the rewards with taps → reaches the flag');
      await shot('lab-level98.png');
      // 第 100 關：畢業考（例子盒＋擴散）
      await go('/ailab/index.html?lv=100&test=1'); await ready();
      assert(await p.evaluate(() => !!document.querySelector('#lv-ai .lv-ex')), 'L100: example chips are there');
      // iPad：AI 小面板的按鈕都 ≥44px、在畫面內
      for (const [w, h, n] of [[820, 1180, 98], [1180, 820, 93]]) {
        await p.setViewport({ width: w, height: h, hasTouch: true, isMobile: true }); await go('/ailab/index.html?lv=' + n + '&test=1'); await ready(); await sleep(300);
        const B = await p.evaluate(() => [...document.querySelectorAll('#lv-ai button, .lv-top .btn')].map(e => e.getBoundingClientRect()).filter(r => r.width).map(r => [Math.round(r.width), Math.round(r.height), r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1]));
        assert(B.length && B.every(b => b[0] >= 44 && b[1] >= 44 && b[2]), `iPad ${w}×${h} L${n}: AI panel buttons ≥44px and on screen ` + JSON.stringify(B));
      }
      // AI 小面板（例子盒、獎勵）放在 3D 下面，不蓋地圖（直／橫）；第 92 關直向「跟小方說」兩行，積木盒不會太寬
      for (const [w, h] of [[820, 1180], [1180, 820]]) for (const n of [94, 98, 100]) {
        await p.setViewport({ width: w, height: h, hasTouch: true, isMobile: true }); await go('/ailab/index.html?lv=' + n + '&test=1'); await ready(); await sleep(300);
        const R = await p.evaluate(() => { const c = document.getElementById('lv-3d').getBoundingClientRect(), a = document.getElementById('lv-ai').getBoundingClientRect(), v = document.querySelector('.lv-view').getBoundingClientRect(), k = document.querySelector('.lv-ctl').getBoundingClientRect(); return { c: [c.top, c.bottom].map(Math.round), a: [a.top, a.bottom].map(Math.round), v: Math.round(v.bottom), k: Math.round(k.bottom) }; });
        assert(R.a[0] >= R.c[1] - 1 && R.a[1] <= R.v + 1 && R.k <= R.c[1] + 1 && R.c[1] - R.c[0] > 250, `iPad ${w}×${h} L${n}: AI panel sits under the 3D view, not over the map ` + JSON.stringify(R));
      }
      await p.setViewport({ width: 820, height: 1180, hasTouch: true, isMobile: true }); await go('/ailab/index.html?lv=92&test=1'); await ready();
      assert(await p.evaluate(() => LabPage.panel().workspace().getFlyout().svgGroup_.getBoundingClientRect().width <= document.querySelector('.lv-panel').getBoundingClientRect().width * 0.45), 'iPad 820×1180 L92: the "tell the robot" toolbox is not too wide');
      // 第 99 關：手指把「王小明」那塊拖回積木盒＝只拿走那一塊（下面的接回去）；↶ 復原拿回來
      await p.setViewport({ width: 1180, height: 820, hasTouch: true, isMobile: true }); await p.evaluate(() => localStorage.removeItem('kids_lab_ws')); await go('/ailab/index.html?lv=99&test=1'); await ready();
      const a99 = await p.evaluate(() => LabPage.panel().program().ast), q99 = await p.evaluate(() => { const ws = LabPage.panel().workspace(), bk = ws.getAllBlocks(false).find(x => x.type === 'bot_say' && /王小明/.test(x.toString())), r = bk.getSvgRoot().getBoundingClientRect(), f = ws.getFlyout().svgGroup_.getBoundingClientRect(); return { fx: r.left + 10, fy: r.top + 14, tx: f.left + 40, ty: f.top + f.height / 2 }; });
      await p.touchscreen.touchStart(q99.fx, q99.fy); for (let i = 1; i <= 14; i++) { await p.touchscreen.touchMove(q99.fx + (q99.tx - q99.fx) * i / 14, q99.fy + (q99.ty - q99.fy) * i / 14); await sleep(16); } await p.touchscreen.touchEnd(); await sleep(500);
      const d99 = await p.evaluate(() => LabPage.panel().program().ast);
      assert(a99[0][0] === 'say' && /王小明/.test(a99[0][1]) && JSON.stringify(d99) === JSON.stringify(a99.slice(1)), 'L99: dragging the 王小明 block back to the toolbox removes only that block ' + JSON.stringify(d99).slice(0, 80));
      await p.tap('[data-act=undo]'); await sleep(400);
      assert(await p.evaluate(a => JSON.stringify(LabPage.panel().program().ast) === JSON.stringify(a), a99), 'L99: ↶ undo brings the block back');
      assert(await p.evaluate(() => { const b = document.querySelector('[data-act=undo]').getBoundingClientRect(); return b.width >= 44 && b.height >= 44; }), 'undo button ≥44px');
      // 錯誤標記跟紅色「開始」分得出來（黃黑虛線，不是紅框）；開著程式碼時縮放鈕不蓋積木；英文模式登入鈕
      assert(await p.evaluate(() => { const ws = LabPage.panel().workspace(), bk = ws.getAllBlocks(false).find(x => x.type === 'bot_say'); LabPage.panel().highlight(bk.id, 'error'); const cs = getComputedStyle(bk.getSvgRoot().querySelector('.blocklyPath')), ok = cs.strokeDasharray !== 'none' && !/229, 72, 77|224, 53, 43/.test(cs.stroke); LabPage.panel().clearMarks(); return ok; }), 'error mark: dashed outline, not red like "▶ start"');
      await p.tap('[data-act=code]'); await sleep(300);
      assert(await p.evaluate(() => { const z = document.querySelector('.alp .blocklyZoom'); return !z || !z.getBoundingClientRect().width; }), '</> open: zoom buttons hidden so they do not cover blocks');
      await p.tap('[data-act=code]'); await p.tap('[data-act=lang]'); await sleep(900);
      assert(await p.evaluate(() => { const c = document.querySelector('.ka-chip.ka-out'); return !c || /Log in/.test(c.textContent); }), 'EN: login chip says "Log in"');
      await p.tap('[data-act=lang]'); await sleep(900);
      await p.setViewport({ width: 1180, height: 820, hasTouch: true, isMobile: false });
      await p.evaluate(() => localStorage.removeItem('kids_lab'));
      await go('/ailab/index.html?ch=6'); await p.waitForSelector('.al-lvbtn');
      assert(await p.evaluate(() => LabPage.ch === 6 && document.querySelector('.al-lvbtn').dataset.lv === '51' && document.querySelectorAll('a.al-stop').length >= 7), 'home ?ch=6: chapter 6 level buttons, chapter stops are links');
      await p.evaluate(() => { const s = {}; for (let i = 1; i <= 10; i++) s[i] = 3; localStorage.setItem('kids_lab', JSON.stringify({ v: 1, s })); });
    }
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
