// test/island3d-browser.js — 首頁 3D 學習島（island3d.js，2026-12-02）headless Chrome 實測（CDP；本機靜態伺服器＋假 GAS、擋掉所有外連）。改自 test/norepeat-browser.js。
// 用法：node test/island3d-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 I3_PS／I3_PD 換 port
//   1. iPad 橫向 1180×820：3D 初始化成功（data-i3=on、前 3 秒 fps 有量）、SVG 藏起來；全站分享罐集滿（假 sharePool done ≥ goal）→ 橫幅＋3D 煙火
//   2. 拖曳 80px：鏡頭轉了、說明卡沒開；滾輪：距離變了
//   3. 點島（真的滑鼠點在島上）→ 鏡頭飛過去、說明卡開；點島名按鈕也能開；← 回到全島
//   4. iPad 直向 820×1180：3D 照樣起來；分享罐沒滿（done < goal）→ 沒橫幅、沒煙火；手指拖曳 80px（Input.dispatchTouchEvent）→ 鏡頭轉了、說明卡沒開
//   5. 模擬不支援 WebGL（getContext('webgl*') 回 null）→ 退回平面 SVG 島、點島照樣開卡；分享罐滿 → SVG 煙火
//   6. 減少動態效果＋分享罐滿 → 只有靜態橫幅、沒有煙火、不自動轉
//   7. 四座年級島（12-04、12-22 加國三）：#island/g5；頂列換到國二島 → 名牌只剩國文、數學（只有動畫）、英文；國三島只有數學、沒有課程地圖和段考複習；國一島五科；說明卡的國文活動照島篩；來回換 3 次 3D 物件／幾何／燈／標籤數不變多；平面島換島也照畫
//   全程 0 個 JS 錯誤
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.I3_PS || 0, PD = +process.env.I3_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
let POOL = { done: 1000, goal: 1000, title: '測試目標' }, poolCalls = 0;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN);
  if (u.pathname === '/__gas/') {   // 假 GAS：只回 sharePool（不用登入），其他一律「不認得」
    let body = ''; req.on('data', c => { body += c; }); req.on('end', () => { let a = ''; try { a = JSON.parse(body).action; } catch (e) { }
      if (a === 'sharePool') poolCalls++;
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(a === 'sharePool' ? { ok: true, pool: POOL } : { ok: false, error: 'unknown_action' })); });
    return;
  }
  let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(300); }
async function until(expr, ms, what) { const t = Date.now(); for (;;) { const v = await ev(expr); if (v) return v; if (Date.now() - t > ms) throw new Error('timeout: ' + what); await sleep(150); } }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
const mouse = (type, x, y, extra) => cdp('Input.dispatchMouseEvent', Object.assign({ type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 }, extra || {}));
// 每一頁開頭：假 GAS 網址（kids-auth.js 只在 127.0.0.1 接受）、跳過導覽、預設已選年級；網址有 nogl 就假裝沒有 WebGL
const INIT = () => `window.__KIDS_TEST_GAS_URL = '${ORIGIN}/__gas/';
try { if (!localStorage.getItem('kids_island_ui')) localStorage.setItem('kids_island_ui', '{"tour":1}'); } catch (e) {}
try { if (!localStorage.getItem('ke_settings')) localStorage.setItem('ke_settings', '{"gtrack":"G5"}'); } catch (e) {}   // 已選過年級：不然首次進站的年級選單（grades.js pick）會蓋住島，拖曳打在選單上
if (/nogl/.test(location.search)) { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t) { return /webgl/.test(t) ? null : g.apply(this, arguments); }; }`;
const ST = 'const s = document.getElementById("island"); ', TR = { g5: 'G5', g7: 'J1', g8: 'J2', g9: 'J3' };   // 換島＝頂列（grades.js）的年級鈕
const vis = id => `(e => !!e && getComputedStyle(e).display !== 'none' && !e.hidden)(document.getElementById('${id}'))`;

async function ipad(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); }
async function waitOn() {
  await until(ST + 'return /^(on|off)/.test(s.dataset.i3 || "") && (s.dataset.i3 !== "on" || !!s.dataset.i3fps)', 15000, '3D on + fps measured');
  return ev(ST + 'return [s.dataset.i3, s.dataset.i3fps]');
}

async function run() {
  // ---- 1. 橫向：3D 起來、fps、SVG 藏、分享罐滿 → 橫幅＋3D 煙火 ----
  await ipad(1180, 820);
  POOL = { done: 1000, goal: 1000, title: '測試目標' };
  await go('/index.html#island/g5');
  const fwSeen = await until(`return window.KidsIsland3D && KidsIsland3D.state().fw`, 8000, '3D fireworks start').catch(() => false);
  const [st, fps] = await waitOn();
  assert(st === 'on', '3D init ok (data-i3=' + st + ')');
  log.push(`fps（headless，橫向 1180×820，前 3 秒平均）= ${fps}`);
  assert(+fps >= 20, 'fps ≥ 20 → stays 3D: ' + fps);
  assert(await ev(`return getComputedStyle(document.getElementById('isl-svg')).display === 'none' && !!document.querySelector('#isl-map canvas.i3-cv') && document.querySelectorAll('.i3-lb').length === Object.keys(KidsIsland.BY).length && location.hash === '#island/g5'`), '#island/g5: SVG hidden, canvas + one label per island (incl. finance)');
  assert(poolCalls >= 1 && await ev(`return ${vis('isl-pool')} && /分享罐集滿/.test(document.getElementById('isl-pool').textContent)`) && fwSeen, 'share pool full → banner + 3D fireworks');
  await sleep(4500);
  await shot('island3d-landscape-1180x820');

  // ---- 2. 拖曳不開島、滾輪縮放 ----
  const m = await ev(`return KidsIsland3D.screenOf('math')`), th0 = await ev('return KidsIsland3D.state().theta');
  await mouse('mousePressed', m.x, m.y);
  for (let i = 1; i <= 8; i++) { await mouse('mouseMoved', m.x + i * 10, m.y + i * 2); await sleep(16); }
  await mouse('mouseReleased', m.x + 80, m.y + 16); await sleep(300);
  const after = await ev(`return [KidsIsland3D.state().theta, document.getElementById('isl-card').hidden, KidsIsland.state().cur]`);
  assert(Math.abs(after[0] - th0) > 0.2 && after[1] === true && !after[2], 'drag 80px rotates camera, does not open an island ' + JSON.stringify([th0, after]));
  const r0 = await ev('return KidsIsland3D.state().r');
  await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: m.x, y: m.y, deltaX: 0, deltaY: -400 }); await sleep(200);
  const r1 = await ev('return KidsIsland3D.state().r');
  assert(r1 < r0 && r1 >= 16, 'wheel zooms in (r ' + r0.toFixed(1) + ' → ' + r1.toFixed(1) + ')');
  for (let i = 0; i < 6; i++) await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: m.x, y: m.y, deltaX: 0, deltaY: -800 });
  await sleep(150);
  assert(await ev('return KidsIsland3D.state().r') >= 16, 'zoom clamped (min distance)');
  for (let i = 0; i < 6; i++) await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: m.x, y: m.y, deltaX: 0, deltaY: 800 });
  await sleep(150);
  assert(await ev('return KidsIsland3D.state().r') <= 150, 'zoom clamped (max distance)');

  // ---- 3. 點島 → 飛過去＋說明卡 ----
  const s2 = await ev(`return KidsIsland3D.screenOf('science')`);
  await mouse('mousePressed', s2.x, s2.y); await mouse('mouseReleased', s2.x, s2.y); await sleep(1100);
  const z = await ev(`return [KidsIsland.state().cur, ${vis('isl-card')}, document.querySelector('#isl-card h2').textContent, KidsIsland3D.state().r, document.querySelectorAll('.i3-pin').length]`);
  assert(z[0] === 'science' && z[1] && /自然/.test(z[2]) && z[3] < 40 && z[4] > 0, 'tap island → camera flies in, card opens, numbered pins ' + JSON.stringify(z));
  await shot('island3d-zoomed-science');
  await ev(`document.querySelector('.i3-lb[data-k="finance"]').click(); return 1`); await sleep(900);
  assert(await ev(`return KidsIsland.state().cur === 'finance' && /小小巴菲特/.test(document.querySelector('#isl-card h2').textContent)`), 'label button opens 💰 小小巴菲特 card');
  await ev(`document.getElementById('isl-back').click(); return 1`); await sleep(900);
  assert(await ev(`return !KidsIsland.state().cur && document.getElementById('isl-card').hidden && KidsIsland3D.state().r > 60`), '← 回到全島 flies back');
  // 清單＋搜尋照舊
  await ev(`document.getElementById('isl-q').value = '分數'; document.getElementById('isl-q').dispatchEvent(new Event('input')); return 1`);
  assert(await ev(`return [...document.querySelectorAll('#isl-items li')].some(li => !li.hidden)`), 'list + search still works');

  // ---- 7. 換島（3D）：⛵ 國二／國一；來回換物件數不變多 ----
  const LB = `[...document.querySelectorAll('.i3-lb')].map(b => b.dataset.k).sort().join()`, srt = a => a.split(',').sort().join();
  const toIsl = async (g, n) => { await ev(`document.querySelector('#nb-grade [data-grade="${TR[g]}"]').click(); return 1`); await until(`return location.hash === '#island/${g}' && KidsIsland.island() === '${g}' && KidsIsland.keys().length === ${n} && document.querySelectorAll('.i3-lb').length === ${n}`, 5000, 'switch to ' + g); await sleep(350); };
  await sleep(300); const c0 = await ev('return KidsIsland3D.counts()');
  await toIsl('g8', 3);
  const g8 = await ev(`return { lb: ${LB}, math: !!document.querySelector('.i3-lb[data-k="math"]'), h1: document.getElementById('isl-h1').textContent, isl: KidsIsland3D.counts().isl, row: [...document.querySelectorAll('#all-row a[href^="#s/"]')].filter(a => getComputedStyle(a).display !== 'none').map(a => a.getAttribute('href').split('/')[1]).join(), ex: getComputedStyle(document.querySelector('#all-row details')).display === 'none' }`);
  assert(g8.lb === srt('chinese,math,english') && g8.isl === g8.lb && g8.math && /國二島/.test(g8.h1) && g8.row === 'chinese,math,english' && g8.ex, '國二島：只有國文、數學（動畫）、英文（地理、歷史漫畫、AI、遊樂園、小銀行只在五六年級島）；3D mesh 也只剩這些；直達列沒有社會自然、🧩 探索整個藏 ' + JSON.stringify(g8));
  await toIsl('g9', 1);
  const g9 = await ev(`return { lb: ${LB}, isl: KidsIsland3D.counts().isl, h1: document.getElementById('isl-h1').textContent, exam: getComputedStyle(document.getElementById('isl-exam')).display, map: [...document.querySelectorAll('.i3-pl')].map(a => a.textContent).join() }`);
  assert(g9.lb === 'math' && g9.isl === 'math' && /國三島/.test(g9.h1) && g9.exam === 'none' && g9.map === '🏠 家長屋', '國三島：只有數學，段考複習、課程地圖不出現 ' + JSON.stringify(g9));
  await toIsl('g7', 5);
  assert(await ev(`return ${LB}`) === srt('chinese,math,social,science,english') && !/借用/.test(await ev(`return document.querySelector('.i3-lb[data-k="math"]').textContent`)), '國一島：五科（12-04 再追加：沒有地理、歷史漫畫、AI、遊樂園、小銀行）');
  // 說明卡＋清單的國文活動照島篩（KG.only，跟科目頁一致）：國一島＝國一國文卡（jh）、國二島＝國二國文卡（jh8）、五六年級島＝國語、沒有國中國文
  const zh = async () => { await ev(`KidsIsland.zoom('chinese'); return 1`); await sleep(300); const h = await ev(`return [...document.querySelectorAll('#isl-card .isl-acts a, #isl-items section[data-k="chinese"] a')].map(a => a.getAttribute('href'))`); await ev(`KidsIsland.zoom(null); return 1`); await sleep(300); return h; };
  const zh7 = await zh(); await toIsl('g8', 3); const zh8 = await zh(); await toIsl('g5', 10); const zh5 = await zh();
  assert(zh7.length && zh7.every(h => /#s\/chinese\/jh$/.test(h)) && zh8.length && zh8.every(h => /#s\/chinese\/jh8$/.test(h)) && zh5.length && !zh5.some(h => /\/jh8?$/.test(h)), '島上的國文活動照島篩 ' + JSON.stringify([zh7, zh8, zh5.length]));
  for (let i = 0; i < 3; i++) { await toIsl('g8', 3); await toIsl('g5', 10); }
  const c1 = await ev('return KidsIsland3D.counts()');
  assert(JSON.stringify(c1) === JSON.stringify(c0), '來回換島 3 次：3D 物件／幾何／燈／標籤數不變多 ' + JSON.stringify([c0, c1]));
  await shot('island3d-g5-after-switch');

  // ---- 4. 直向：3D 起來；分享罐沒滿 → 沒橫幅、沒煙火 ----
  await ipad(820, 1180);
  POOL = { done: 120, goal: 1000, title: '測試目標' };
  await go('/index.html?r=4#island/g5');
  const [st4, fps4] = await waitOn();
  log.push(`fps（headless，直向 820×1180）= ${fps4}`);
  assert(st4 === 'on' && await ev(`return !(${vis('isl-pool')}) && !KidsIsland3D.state().fw`), 'portrait 3D on; pool not full → no banner, no fireworks');
  await shot('island3d-portrait-820x1180');
  // 手指拖曳（iPad 直向）：從島上起手往左滑 80px → 鏡頭轉、說明卡不開（放這裡：轉過的鏡頭不影響第 3 段點島）
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const touch = (type, x, y) => cdp('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  const tm = await ev(`return KidsIsland3D.screenOf('math')`), tth0 = await ev('return KidsIsland3D.state().theta');
  await touch('touchStart', tm.x, tm.y);
  for (let i = 1; i <= 8; i++) { await touch('touchMove', tm.x - i * 10, tm.y + i * 2); await sleep(16); }
  await touch('touchEnd'); await sleep(400);
  const tafter = await ev(`return [KidsIsland3D.state().theta, document.getElementById('isl-card').hidden, KidsIsland.state().cur]`);
  assert(Math.abs(tafter[0] - tth0) > 0.2 && tafter[1] === true && !tafter[2], 'touch drag 80px rotates camera, does not open an island ' + JSON.stringify([tth0, tafter]));
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: false });

  // ---- 5. 沒有 WebGL → 平面島；分享罐滿 → SVG 煙火 ----
  POOL = { done: 2000, goal: 1000, title: '測試目標' };
  await go('/index.html?nogl#island/g5');
  await until(ST + 'return s.dataset.i3 === "off:nowebgl"', 5000, 'fallback flag');
  await until(`return document.querySelectorAll('#isl-fw g').length > 0`, 6000, 'SVG fireworks');
  assert(await ev(`return !window.KidsIsland3D && getComputedStyle(document.getElementById('isl-svg')).display !== 'none' && !document.querySelector('canvas.i3-cv') && ${vis('isl-pool')}`), 'no WebGL → flat SVG island + banner + SVG fireworks');
  await ev(`document.querySelector('.isl-lb[data-k="math"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); return 1`); await sleep(300);
  assert(await ev(`return KidsIsland.state().cur === 'math' && !document.getElementById('isl-card').hidden`), 'flat island: click still opens card');
  await ev(`document.querySelector('#nb-grade [data-grade="J2"]').click(); return 1`);
  await until(`return document.querySelectorAll('#isl-svg .isl-i').length === 3 && !!document.querySelector('#isl-svg .isl-lb[data-k="math"]') && !document.querySelector('#isl-svg [data-k="social"]')`, 5000, 'flat g8');
  log.push('ok flat island: ⛵ 國二 → 3 座小島（國文、數學、英文；沒有港口）');
  await ev(`document.querySelector('#nb-grade [data-grade="G5"]').click(); return 1`); await until(`return document.querySelectorAll('#isl-svg .isl-i').length === 10`, 5000, 'flat back to g5');
  // 5b. 平面島手機寬 375／390：名牌字（乘上 SVG 縮放）≥ 11px、四座島名牌兩兩不重疊、沒有左右捲動
  for (const w of [375, 390]) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: 812, deviceScaleFactor: 1, mobile: true });
    for (const [g, n] of [['g5', 10], ['g7', 5], ['g8', 3], ['g9', 1]]) {
      await go(`/index.html?nogl&lb=${g}${w}#island/${g}`);
      if (await ev('return KidsIsland.island()') !== g) await ev(`document.querySelector('#nb-grade [data-grade="${TR[g]}"]').click(); return 1`);
      await until(`return KidsIsland.island() === '${g}' && document.querySelectorAll('#isl-svg .isl-lb').length === ${n}`, 5000, `flat ${g} ${w}`);
      const r = await ev(`const sv = document.getElementById('isl-svg'), k = sv.getScreenCTM().a, R = [...sv.querySelectorAll('.isl-lb rect')].map(e => e.getBoundingClientRect());
        let ov = 0; R.forEach((a, i) => R.slice(i + 1).forEach(b => { ov += Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)); }));
        return { px: Math.min(...[...sv.querySelectorAll('.isl-lb text')].map(t => parseFloat(getComputedStyle(t).fontSize) * k)), ov, hs: document.documentElement.scrollWidth - innerWidth }`);
      assert(r.px >= 11 && r.ov === 0 && r.hs <= 0, `flat ${g} ${w}px: 名牌字 ${r.px.toFixed(1)}px ≥ 11、不重疊、沒有左右捲動 ` + JSON.stringify(r));
    } }
  // 5c. 3D 廣場牌（課程地圖、家長屋）手機 375：字 ≥ 13px、跟島名牌兩兩不重疊（12-04）
  await ipad(375, 812);
  for (const [g, n] of [['g5', 10], ['g7', 5]]) {
    await go(`/index.html?pl=${g}#island/${g}`);
    if (await ev('return KidsIsland.island()') !== g) await ev(`document.querySelector('#nb-grade [data-grade="${TR[g]}"]').click(); return 1`);
    await until(`return KidsIsland.island() === '${g}' && document.querySelectorAll('.i3-lb').length === ${n}`, 5000, `3D ${g} 375`); await waitOn(); await sleep(400);
    const r = await ev(`const R = [...document.querySelectorAll('.i3-lb,.i3-pl')].filter(e => e.style.visibility !== 'hidden').map(e => e.getBoundingClientRect());
      let ov = 0; R.forEach((a, i) => R.slice(i + 1).forEach(b => { ov += Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)); }));
      return { px: Math.min(...[...document.querySelectorAll('.i3-pl')].map(e => parseFloat(getComputedStyle(e).fontSize))), ov: Math.round(ov) }`);
    assert(r.px >= 13 && r.ov === 0, `3D ${g} 375px: 廣場牌字 ${r.px}px ≥ 13、跟島名牌不重疊 ` + JSON.stringify(r));
  }
  await ipad(820, 1180);

  // ---- 6. 減少動態效果 → 只有靜態橫幅 ----
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await go('/index.html?r=6#island/g5');
  await waitOn();
  await until(`return ${vis('isl-pool')}`, 6000, 'banner (reduced)');
  const th = await ev('return KidsIsland3D.state().theta'); await sleep(6500);
  assert(await ev(`return !KidsIsland3D.state().fw && document.querySelectorAll('#isl-fw g').length === 0 && KidsIsland3D.state().theta === ${th}`), 'reduced motion: static banner only, no fireworks, no auto-rotate');
  const s6 = await ev(`return KidsIsland3D.screenOf('geo')`);
  await mouse('mousePressed', s6.x, s6.y); await mouse('mouseReleased', s6.x, s6.y); await sleep(120);
  assert(await ev(`return KidsIsland.state().cur === 'geo' && KidsIsland3D.state().r === 30`), 'reduced motion: camera jumps (no flight)');
  await cdp('Emulation.setEmulatedMedia', { features: [] });

  // ---- 8. 四座島的布景截圖（有給截圖資料夾才跑）：3D＋平面 × 寬 820／375；3D 每座島記 fps ----
  if (SHOTS) { POOL = { done: 1, goal: 1000, title: '測試目標' };
    for (const [w, h] of [[820, 1180], [375, 812]]) { await ipad(w, h);
      for (const g of ['g5', 'g7', 'g8', 'g9']) for (const flat of [false, true]) {
        await go(`/index.html?${flat ? 'nogl&' : ''}s8=${g}${w}#island/${g}`);
        if (await ev('return KidsIsland.island()') !== g) await ev(`document.querySelector('#nb-grade [data-grade="${TR[g]}"]').click(); return 1`);
        await until(`return KidsIsland.island() === '${g}'`, 5000, 'shot island ' + g);
        if (flat) await sleep(800); else { const [s8, f8] = await waitOn(); assert(s8 === 'on', `3D on (${g} ${w}px)`); log.push(`fps（${g}，${w}px）= ${f8}`); }
        await ev(`document.getElementById('isl-map').scrollIntoView({ block: 'start' }); return 1`); await sleep(500);
        await shot(`island-${g}-${flat ? 'flat' : '3d'}-${w}`);
      } } }
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'i3-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 400));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT/.test(d.params.entry.text) && !/\/favicon\.ico$/.test(d.params.entry.url || '')) errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
      else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { });
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) || /^(data|blob):/.test(u)) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: INIT() });
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS island3d-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
