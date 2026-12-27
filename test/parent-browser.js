// test/parent-browser.js — 家長區（2026-12-02 新地圖第 4 階段；12-16 改成 8 個圖示）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰線上同步／會員後端）。
// 用法：node test/parent-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存；給了就存 375／820／1180 的圖示頁＋每一類整頁]
//   1. 沒設家長密碼 → 先設定；設好才看到 8 個圖示（每個下面一行狀態；📸 灰色即將推出；📝 讀 kids_papers 份數）
//   2. 點圖示 → #parent/<id>，上面「← 回家長區」，只畫那一類；📊 學習狀況：kids_daily 現算 7 天長條、練習天數、連續天數、各科題數／答錯、英文學會了、跟前 7 天比
//   3. 每一類的卡＝對照表，合起來＝原本 6 組的 22 張＋出考卷 1 張（沒漏、沒重複）；改每日目標、單字範圍、口音、排序、錯題本票照舊
//   4. 瀏覽器返回 → 回圖示頁、不鎖；下一頁回到那一類；「← 回家長區」
//   5. 375 一排 2 個／820、1180 一排 4 個；每一類沒有左右捲動、字 ≥ 11px、圖示不溢出不重疊
//   6. 鎖上、密碼錯、Enter 打開、離開再回來、重新整理、直接打開 #parent/report 都要先輸入密碼
//   7. 忘記密碼：這台登入的帳號 email＋密碼（memberLogin，不帶 token）確認 → 清家長密碼 → 重設；別的帳號、打錯都不行；沒登入請他先登入
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.PB_PS || 0, PD = +process.env.PB_PD || 0;
let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
// 假登入（帳號 K001）；不同步：沒有同步碼，sync.js 不會連線
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  const SM = KESyncMerge, now = Date.now(), D = 864e5; let dd = {}; const add = (k, code, ok, n) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, 'iPad', now - k * D, code, ok); };
  add(0, 'e', true, 3); add(0, 'e', false, 1); add(1, 'm', true, 4); add(9, 'e', true, 6);
  localStorage.setItem('kids_daily', JSON.stringify(dd)); localStorage.setItem('ke_learned', JSON.stringify({ 'w:apple': { at: new Date(now).toISOString(), score: '5/5' } })); return 1`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; KidsAuth.configured = () => true; KidsAuth.isLoggedIn = () => true; } return 1`;
const OPEN_ALL = `document.querySelectorAll('#pgMore').forEach(x => { x.open = true; }); return 1`;
const noScroll = () => ev(`return document.documentElement.scrollWidth <= innerWidth + 1`);
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(250); }
// 整頁截圖（驗收：375／820／1180 圖示頁＋每一類）
async function shotFull(name) {
  if (!SHOTS) return; await ev(`const g = document.getElementById('g-pick'); if (g) g.remove(); return 1`);   // 沒登入第一次進站的「你讀幾年級？」蓋在上面，截圖前拿掉
  const h = await ev(`return Math.ceil(document.documentElement.scrollHeight)`), w = await ev(`return innerWidth`);
  const r = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: Math.min(h, 16000), scale: 1 } });
  fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png');
}
// 12-16 家長區 8 類（#parent/<id>）；點圖示＝改 hash（不重新整理，家長區保持打開）
const IDS = ['report', 'goals', 'gametime', 'paper', 'scope', 'account', 'settings', 'photo'];
const NAMES = ['學習狀況', '每日目標', '遊戲時間', '我要出考卷', '年級與範圍', '帳號與裝置', '小設定', '拍照批改'];
const hash = async h => { await ev(`location.hash = ${JSON.stringify(h)}; return 1`); await sleep(350); };
const cat = id => hash('#parent/' + id);
// 12-27 學習狀況改版：打開只看到 #wkCard，其他在「看更多」（#pgMore）裡；「最需要加強的 5 個主題」併進英文各主題正確率（最低的排前面）、英文 7 天長條併進 #wkReport 的長條
// 原本 6 組裡的每一張卡（12-16 前家長頁全部展開時的 section.card＋每日目標 #dgBox＋即將推出 #pgSoon；用部署版 app.js 數過＝22 個）＋新的 📝 出考卷卡
const EXPECT = {
  report: ['wkCard', 'wkReport', 'rgCard', 'kas-parent', 'dailyCard', '英文各主題正確率', '學會紀錄'],
  goals: ['dgBox'], gametime: ['gtParent'], paper: ['pgPaper'], scope: ['pg-grade', 'pg-tbv', 'wscope', 'kl-parent'],
  account: ['pgLinks', '☁️ 裝置同步', '🔒 家長密碼', '備份與重設', 'jcText'], settings: ['🔊 語音設定', 'spcard', 'ktCard'], photo: ['pgSoon'] };
const CARDS = `const c = document.querySelector('.pg-cat'); return [...c.querySelectorAll('section.card, #dgBox, #pgSoon')].map(x => x.id || ((x.querySelector('h2') || {}).textContent || x.className + ':' + x.textContent.slice(0, 30)).split('（')[0])`;
// 畫面檢查：沒有左右捲動、字 ≥ 11px、圖示不溢出不重疊
const FIT = `const els = [...document.querySelectorAll('#app *')].filter(e => e.offsetParent && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const tiny = els.filter(e => parseFloat(getComputedStyle(e).fontSize) < 11).map(e => e.tagName + '.' + e.className + ':' + e.textContent.trim().slice(0, 20));
  const ic = [...document.querySelectorAll('.pgi')].map(a => a.getBoundingClientRect()), over = [...document.querySelectorAll('.pgi')].filter(a => a.scrollWidth > a.clientWidth + 1 || a.scrollHeight > a.clientHeight + 1).map(a => a.id);
  const hit = ic.some((a, i) => ic.some((b, j) => i < j && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
  return { page: document.documentElement.scrollWidth <= innerWidth + 1, tiny, over, hit, rows: [...new Set(ic.map(r => Math.round(r.top)))].length, perRow: ic.filter(r => Math.round(r.top) === Math.round(ic[0].top)).length }`;

// 密碼畫面最下面那行（首頁不能有）
const ALSO = `const T = '也做了：財經研究・吉他指法庫 →', a = document.getElementById('pgAlso'), o = document.querySelector('[data-yoda-own]'); if (!a) return { on: document.body.textContent.includes('也做了：'), own: o.textContent.includes('統一編號 61567360') && !o.querySelector('a') && !o.closest('a') };
  return { on: a === document.getElementById('pgGate').lastElementChild && a.textContent === T && a.getBoundingClientRect().height >= 44, attr: ['href', 'target', 'rel'].map(k => a.getAttribute(k)).join(' ') }`;
const ALSO_OK = x => x.on && x.attr === 'https://yodaresearch.com/?from=kids _blank noopener';

async function run() {
  await size(1180, 820);
  await go('/index.html'); const a0 = await ev(ALSO); await ev(`document.getElementById('hs-parent').click(); return 1`); await sleep(400); const a1 = await ev(ALSO);
  assert(a0.on === false && a0.own && ALSO_OK(a1), '全新瀏覽器：首頁沒有「也做了」、版權行有統一編號而且不是連結；按一下 👪 家長區 → 最下面有那行、屬性正確 ' + JSON.stringify([a0, a1]));
  await go('/index.html'); await ev(SEED); await go('/index.html#parent'); await ev(HOOK); await ev(`KEApp.render(); return 1`);

  // ---- 1. 還沒設密碼：先引導設定，看不到任何圖示 ----
  const g0 = await ev(`return { set: !!document.getElementById('pgPin1'), icons: document.querySelectorAll('.pgi').length, h: document.querySelector('#pgGate h2').textContent }`);
  assert(g0.set && g0.icons === 0 && /先設定家長密碼/.test(g0.h), '第一次進家長區：先設定家長密碼、8 個圖示都看不到 ' + JSON.stringify(g0));
  const g1 = await ev(`pgPin1.value = '2468'; pgPin2.value = '1357'; pgSet.click(); return { msg: pgMsg.textContent, icons: document.querySelectorAll('.pgi').length }`);
  assert(/不一樣/.test(g1.msg) && g1.icons === 0, '兩次輸入不一樣 → 不打開 ' + JSON.stringify(g1));
  await ev(`pgPin1.value = '2468'; pgPin2.value = '2468'; pgSet.click(); return 1`);
  const ic = await ev(`return [...document.querySelectorAll('#pgIcons .pgi')].map(a => [a.id, a.getAttribute('href'), a.querySelector('b').textContent, a.querySelector('.pgi-st').textContent, a.classList.contains('pgi-soon'), !!a.querySelector('.pgi-dot')])`);
  assert(ic.length === 8 && ic.every((x, i) => x[0] === 'pgi-' + IDS[i] && x[1] === '#parent/' + IDS[i] && x[2] === NAMES[i]) && await ev(`return KSParentPin.verify('2468') && !document.querySelector('.pg-cat')`), '設好密碼 → 先看到 8 個圖示（順序、名稱、連到 #parent/<id>），還沒有任何卡 ' + JSON.stringify(ic.map(x => x[2])));
  const st = Object.fromEntries(ic.map(x => [x[0].slice(4), x[3]]));
  assert(/^錯題本 \d+ 題$/.test(st.report) && /^英文 \d+ 題，一共 \d+ 項$/.test(st.goals) && st.gametime && st.paper === '還沒出過' && /^(沒有上鎖|\d+ 個單元上鎖)$/.test(st.scope) && st.account && /^語速 \d\.\d×$/.test(st.settings) && st.photo === '即將推出', '每個圖示下面一行狀態 ' + JSON.stringify(st));
  assert(ic[7][4] && !ic.slice(0, 7).some(x => x[4]) && !ic[0][5], '📸 拍照批改是灰色（即將推出）；這週沒卡住＝學習狀況沒有紅點');
  const pp = await ev(`localStorage.setItem('kids_papers', JSON.stringify([{ id: 'a' }, { id: 'b' }, { id: 'c' }])); KEApp.render(); const t = document.querySelector('#pgi-paper .pgi-st').textContent; localStorage.setItem('kids_papers', 'x'); KEApp.render(); const bad = document.querySelector('#pgi-paper .pgi-st').textContent; localStorage.removeItem('kids_papers'); KEApp.render(); return [t, bad]`);
  assert(pp[0] === '已出 3 份' && pp[1] === '還沒出過', '📝 狀態讀 kids_papers 份數；壞資料＝還沒出過 ' + pp);
  const lay = await ev(FIT);
  assert(lay.rows === 2 && lay.perRow === 4 && !lay.over.length && !lay.hit && lay.page && !lay.tiny.length, '1180 寬：圖示一排 4 個、2 排，不溢出不重疊、字 ≥ 11px ' + JSON.stringify(lay));
  await shotFull('icons-1180');

  // ---- 2. 點圖示 → 那一類；學習狀況：kids_daily 現算 ----
  await ev(`document.getElementById('pgi-report').click(); return 1`); await sleep(350);
  const r0 = await ev(`return { h: location.hash, back: (document.getElementById('pgBack') || {}).textContent, href: (document.getElementById('pgBack') || {}).getAttribute && pgBack.getAttribute('href'), icons: document.querySelectorAll('.pgi').length, cat: document.querySelector('.pg-cat').id, title: document.querySelector('.top h1').textContent }`);
  assert(r0.h === '#parent/report' && r0.back === '← 回家長區' && r0.href === '#parent' && !r0.icons && r0.cat === 'pg-report' && r0.title === '📊 學習狀況', '點 📊 → #parent/report：上面「← 回家長區」、只畫這一類 ' + JSON.stringify(r0));
  const r = await ev(`const w = document.getElementById('wkReport'); return { t: w.textContent, bars: [...document.querySelectorAll('#wkBars .day b')].map(b => +b.textContent), subj: [...document.querySelectorAll('#wkSubj tbody tr')].map(t => [...t.cells].slice(0, 4).map(c => c.textContent).join('|')), acc: [...document.querySelectorAll('#wkAcc tbody tr')].map(t => t.textContent),
    top: [...document.querySelectorAll('.pg-cat > *')].filter(x => x.offsetParent && !x.matches('style')).map(x => x.id), open: document.getElementById('pgMore').open, stuck: !!document.getElementById('wkStuck') }`);
  assert(r.top.join() === 'wkCard,pgMore' && !r.open && !r.stuck, '打開只看到「這一週」＋收起來的「看更多」；沒有卡住就沒有那一塊 ' + JSON.stringify(r.top));
  assert(/練習了 2 天（再前 7 天是 1 天）/.test(r.t) && /已經連續練習 2 天/.test(r.t) && /一共做了 8 題，比再前 7 天多 2 題/.test(r.t) && /答錯 1 題/.test(r.t) && /英文學會了 1 個/.test(r.t), '這週報告白話句子 ' + r.t.slice(0, 200));
  assert(r.bars.length === 7 && r.bars[6] === 4 && r.bars[5] === 4 && r.acc.some(s => /^英文475%$/.test(s)) && r.acc.some(s => /^數學4100%$/.test(s)) && r.subj.includes('英文|1|1|6') && r.subj.includes('數學|1|0|0'), '每天做幾題長條、各科題數與答對率、練了幾天／答錯／前 7 天 ' + JSON.stringify(r));
  await shot('parent-landscape');

  // ---- 3. 每一類只放自己的卡：合起來＝原本 6 組的卡＋新的出考卷卡，沒有漏、沒有重複；舊功能照舊 ----
  const got = {};
  for (const id of IDS) { await cat(id); await ev(OPEN_ALL); got[id] = await ev(CARDS); }
  const all = [].concat(...Object.values(got)), want = [].concat(...Object.values(EXPECT));
  assert(IDS.every(id => got[id].length === EXPECT[id].length && EXPECT[id].every(k => got[id].some(g => g.startsWith(k)))), '每一類的卡＝對照表 ' + JSON.stringify(got));
  assert(all.length === want.length && all.length === 23 && new Set(all).size === all.length, '8 類卡片加總 23，沒有重複 ' + all.length);
  const where = {};
  for (const id of IDS) {
    await cat(id); await ev(OPEN_ALL);
    Object.assign(where, await ev(`const G = sel => document.querySelector(sel) ? ${JSON.stringify(id)} : undefined;
      const h2 = re => [...document.querySelectorAll('h2')].some(h => re.test(h.textContent)) ? ${JSON.stringify(id)} : undefined;
      const o = { kas: G('#kas-parent'), daily: G('#dailyCard'), more: G('#pgMore #wkReport'), tt: G('#tt'), lt: G('#lt'), mk: G('#pgMk a[href="mistakes.html?all=1"]'),
        goal: G('#dgBox'), scope: G('#wsc'), lock: G('#kl-parent'), soon: G('#pgSoon'), gt: G('#gtParent'), exam: G('#pgExam[href="exam.html"]'), make: G('#pgMake[href="paper/make.html"]'),
        sync: G('.sync-card'), pin: G('.pin-card'), exp: G('#exp'), imp: G('#imp'), rst: G('#rst'), jc: G('#jcText'), voice: G('input[name="accent"]'), tryv: G('#tryv'), speak: G('#spcard'),
        l0: G('#pgLinks a[href="account.html"]'), l1: G('#pgLinks a[href="subscribe.html"]'), l2: G('#pgLinks a[href="terms.html"]'), l3: G('#pgLinks a[href="support.html"]'), share: G('#pgLinks [data-share]') };
      Object.keys(o).forEach(k => { if (o[k] === undefined) delete o[k]; }); return o`));
  }
  assert(['kas', 'daily', 'more', 'tt', 'lt', 'mk'].every(k => where[k] === 'report') && await ev(`return 1`), '📊 學習狀況：看更多裡有跟前 7 天比、小助理的建議、錯題本、每日紀錄、各主題正確率、學會紀錄 ' + JSON.stringify(where));
  assert(where.goal === 'goals' && where.gt === 'gametime' && where.scope === 'scope' && where.lock === 'scope' && where.soon === 'photo' && where.exam === 'paper' && where.make === 'paper', '🎯 每日目標、🎮 遊戲時間、🔧 單字卡範圍＋已上鎖單元、📝 出考卷大按鈕＋段考複習、📸 即將推出');
  assert(['sync', 'pin', 'exp', 'imp', 'rst', 'jc', 'l0', 'l1', 'l2', 'l3', 'share'].every(k => where[k] === 'account') && ['voice', 'tryv', 'speak'].every(k => where[k] === 'settings'), '⚙️ 帳號與裝置：同步、家長密碼、備份三鍵、課文、帳號／訂閱／條款／客服／分享；🔊 小設定：語音、說說看');
  await cat('paper');
  const pass = await ev(`sessionStorage.removeItem('kids_parent_pass'); const a = document.querySelector('#pgMake'); a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click(); const t = +sessionStorage.getItem('kids_parent_pass'); sessionStorage.removeItem('kids_parent_pass'); return t > 0 && Date.now() - t < 5000`);
  assert(pass, '📝 開始出考卷：解鎖中按下去放一張 1 分鐘的票（kids_parent_pass）給出卷頁');
  await cat('gametime'); const gtb =await ev(`return (document.getElementById('gtBody') || {}).textContent || ''`);
  assert(/遊戲時間|登入|網路/.test(gtb), '🎮 遊戲時間卡畫得出來 ' + gtb.slice(0, 60));
  // 舊行為（在各自那一類綁）：改目標存得進去、單字範圍改得到、表格可以排序、語音口音存得進去
  await cat('scope');
  const lv1 = await ev(`return (KE.island() === 'g5' ? '' : 'island ' + KE.island()) + ([...wsc.options].find(o => o.value === 'lv:1') || {}).textContent`);
  assert(lv1 === '只背等級 1（401 字）', '五六年級島的單字範圍有「只背等級 1（401 字）」: ' + lv1);
  const sc = await ev(`wsc.value = 'lv:3'; wsc.dispatchEvent(new Event('change')); return JSON.parse(localStorage.getItem('ke_settings') || '{}').wordScope`);
  await ev(`wsc.value = ''; wsc.dispatchEvent(new Event('change')); return 1`);
  await cat('goals');
  const ng = await ev(`const was = localStorage.getItem('kids_daily_goal'), v = dgE.value; dgE.value = '15'; dgSave.click(); await new Promise(r => setTimeout(r, 200)); const m = dgMsg, r = { t: m.textContent, no: m.matches('.fb.no[role="alert"]'), at: document.activeElement.id, inv: dgW.getAttribute('aria-invalid'), by: m.previousElementSibling.contains(dgW), same: localStorage.getItem('kids_daily_goal') === was, keep: dgE.value }; dgE.value = v; return r`);
  assert(/還沒存。其中單字 20＋句型 5＋片語 5＝30，比英文 15 多/.test(ng.t) && ng.no && ng.at === 'dgW' && ng.inv === 'true' && ng.by && ng.same && ng.keep === '15', '每日目標存不進去：紅字講哪一格、為什麼，游標帶到那一格，數字不自動改 ' + JSON.stringify(ng));
  const live = await ev(`const f = v => { dgE.value = v; dgE.dispatchEvent(new Event('input', { bubbles: true })); return [dgMsg.className, !!document.querySelector('#dgBox [aria-invalid]')].join(); }; return [f('30'), f('15'), f(''), f('30')]`);
  assert(JSON.stringify(live) === '["muted,false","fb no,true","fb no,true","muted,false"]', '每日目標邊改邊檢查：改對紅框馬上消失、比「其中」少先提示 ' + JSON.stringify(live));
  const beh = await ev(`dgB.value = '0'; dgSave.click(); await new Promise(r => setTimeout(r, 200)); const dg = JSON.parse(localStorage.getItem('kids_daily_goal') || '{}'); const k = Object.keys(dg).sort().pop();
    return { dg: dg[k] && dg[k].split(',')[11], h: location.hash, cat: document.querySelector('.pg-cat').id, open: document.getElementById('dgBox').open, ok: dgMsg.matches('.fb.ok') && /已儲存/.test(dgMsg.textContent) }`);
  assert(beh.dg === '0' && sc === 'lv:3' && beh.h === '#parent/goals' && beh.cat === 'pg-goals' && beh.open && beh.ok, '改每日目標（英文閱讀 0）會存、重畫後還在 🎯 這一類；單字範圍改得到 ' + JSON.stringify([beh, sc]));
  await cat('report'); await ev(OPEN_ALL);
  assert(await ev(`const th = document.querySelector('#lt th'); th.click(); return !!document.querySelector('#lt th')`), '學會紀錄表點標題排序（sortTable 在 📊 這一類綁）');
  await cat('settings');
  const ac = await ev(`const b = document.querySelector('input[name="accent"][value="en-GB"]'); b.checked = true; b.dispatchEvent(new Event('change')); const a = JSON.parse(localStorage.getItem('ke_settings') || '{}').accent; const c = document.querySelector('input[name="accent"][value="en-US"]'); c.checked = true; c.dispatchEvent(new Event('change')); return a`);
  assert(ac === 'en-GB', '🔊 小設定：口音改了會存（bindVoice 跟著移過來）' + ac);
  await cat('report'); await ev(OPEN_ALL);
  const mk = await ev(`sessionStorage.removeItem('ks_parent_all'); const a = document.querySelector('#pgMk a'); a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click(); return +sessionStorage.getItem('ks_parent_all') > 0`);
  assert(mk, '📕 錯題本（三座島全部）照樣發 1 分鐘的票');

  // ---- 4. 返回鍵：回到圖示頁、不鎖；「← 回家長區」；離開家長區才鎖 ----
  await hash('#parent'); await ev(`document.getElementById('pgi-scope').click(); return 1`); await sleep(350);
  await ev(`history.back(); return 1`); await sleep(500);
  const bk = await ev(`return { h: location.hash, icons: document.querySelectorAll('.pgi').length, pin: !!document.getElementById('pgPin') }`);
  assert(bk.h === '#parent' && bk.icons === 8 && !bk.pin, '在 🔧 按瀏覽器返回 → 回到 8 個圖示、不用再輸入密碼 ' + JSON.stringify(bk));
  await ev(`history.forward(); return 1`); await sleep(500);
  assert(await ev(`return location.hash === '#parent/scope' && !!document.getElementById('pg-scope')`), '再按下一頁 → 回到 🔧，家長區還開著');
  await ev(`pgBack.click(); return 1`); await sleep(350);
  assert(await ev(`return location.hash === '#parent' && document.querySelectorAll('.pgi').length === 8`), '按「← 回家長區」→ 8 個圖示');

  // ---- 5. 375／820 寬：圖示一排 2 個／4 個；每一類沒有左右捲動 ----
  for (const [w, h, per, rows] of [[375, 812, 2, 4], [820, 1180, 4, 2], [1180, 820, 4, 2]]) {
    await size(w, h); await hash('#parent'); await ev(`window.scrollTo(0, 0); return 1`);
    const L = await ev(FIT);
    assert(L.perRow === per && L.rows === rows && !L.over.length && !L.hit && L.page && !L.tiny.length, `${w} 寬：圖示一排 ${per} 個、${rows} 排，不溢出不重疊、字 ≥ 11px、沒有左右捲動 ` + JSON.stringify(L));
    await shotFull(`icons-${w}`);
    for (const id of IDS) {
      await cat(id); await ev(OPEN_ALL); await ev(`window.scrollTo(0, 0); return 1`);
      const C = await ev(FIT);
      assert(C.page && !C.tiny.length, `${w} 寬 #parent/${id}：沒有左右捲動、字 ≥ 11px ` + JSON.stringify(C.tiny));
      await shotFull(`${id}-${w}`);
    }
  }
  await size(1180, 820); await hash('#parent');

  // ---- 6. 鎖上、密碼錯、Enter、離開再回來、重新整理、直接打開子路由都要重新輸入 ----
  await ev(`pgLock.click(); return 1`);
  assert(await ev(`return !!document.getElementById('pgPin') && !document.querySelector('.pgi')`), '按「鎖上家長區」→ 回到輸入密碼');
  assert(ALSO_OK(await ev(ALSO)), '輸入密碼的畫面最下面也有「也做了」那行');
  const bad = await ev(`pgPin.value = '1111'; pgGo.click(); return { msg: pgMsg.textContent, open: !!document.querySelector('.pgi') }`);
  assert(/不對/.test(bad.msg) && !bad.open, '密碼錯 → 打不開 ' + JSON.stringify(bad));
  await ev(`pgPin.value = '2468'; pgPin.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); return 1`);
  assert(await ev(`return document.querySelectorAll('.pgi').length === 8`), '密碼對（按 Enter）→ 打開');
  await cat('account');
  assert(await ev(`pgLock.click(); return !!document.getElementById('pgPin') && !document.querySelector('.pg-cat')`), '在某一類裡按「鎖上家長區」→ 也鎖回去');
  await ev(`pgPin.value = '2468'; pgGo.click(); return 1`);
  assert(await ev(`return !!document.getElementById('pg-account')`), '再輸入密碼 → 回到原本那一類');
  await ev(`location.hash = '#home'; await new Promise(r => setTimeout(r, 300)); location.hash = '#parent/report'; await new Promise(r => setTimeout(r, 300)); return 1`);
  assert(await ev(`return !!document.getElementById('pgPin') && !document.querySelector('.pg-cat')`), '離開家長區再回來（就算直接回子路由）→ 要重新輸入');
  await ev(`pgPin.value = '2468'; pgGo.click(); return 1`);
  await ev(`location.hash = '#home'; return 1`); await sleep(300); await ev(`location.hash = '#parent'; return 1`); await sleep(300); await ev(`pgPin.value = '2468'; pgGo.click(); return 1`); await cat('report');
  await ev(`history.back(); return 1`); await sleep(400);
  const lb1 = await ev(`return { h: location.hash, icons: document.querySelectorAll('.pgi').length }`);
  await ev(`history.back(); return 1`); await sleep(400); await ev(`history.forward(); return 1`); await sleep(400);
  const lb2 = await ev(`return { h: location.hash, pin: !!document.getElementById('pgPin') }`);
  assert(lb1.h === '#parent' && lb1.icons === 8 && lb2.h === '#parent' && lb2.pin, '返回鍵：#parent/report → #parent 還開著；再返回離開家長區 → 下一頁回來要重新輸入 ' + JSON.stringify([lb1, lb2]));
  await go('/index.html?r=1#parent/report'); await ev(HOOK); await ev(`KEApp.render(); return 1`);
  const d0 = await ev(`return { pin: !!document.getElementById('pgPin'), cat: !!document.querySelector('.pg-cat'), wk: !!document.getElementById('wkCard') }`);
  assert(d0.pin && !d0.cat && !d0.wk, '直接打開 #parent/report（重新整理）→ 先輸入家長密碼，看不到任何卡 ' + JSON.stringify(d0));
  await ev(`pgPin.value = '2468'; pgGo.click(); return 1`); await sleep(300);
  assert(await ev(`return location.hash === '#parent/report' && !!document.getElementById('pg-report') && !!document.getElementById('wkCard')`), '輸入密碼 → 直接進 📊 學習狀況');
  await go('/index.html?r=2#parent/nope'); await ev(HOOK); await ev(`KEApp.render(); return 1`); await ev(`pgPin.value = '2468'; pgGo.click(); return 1`);
  assert(await ev(`return document.querySelectorAll('.pgi').length === 8`), '不認得的 #parent/nope → 8 個圖示');
  // bfcache：從家長區開別頁、孩子按上一頁回來 → 整頁還原時 parentOk 還是 true → 要鎖回去
  await cat('paper');
  await ev(`window.__bf = 1; location.href = '/terms.html'; return 1`); await sleep(900);
  await ev(`history.back(); return 1`); await sleep(1200);
  const bf = await ev(`return { restored: window.__bf === 1, h: location.hash, pin: !!document.getElementById('pgPin'), cat: !!document.querySelector('.pg-cat') }`);
  assert(bf.h === '#parent/paper' && bf.pin && !bf.cat, `開別頁再按上一頁回家長區 → 要重新輸入密碼（${bf.restored ? '真的從 bfcache 還原' : 'headless 沒用 bfcache、重新載入'}） ` + JSON.stringify(bf));
  await ev(HOOK); await ev(`pgPin.value = '2468'; pgGo.click(); return 1`); await sleep(300);
  const ps = await ev(`const before = !!document.getElementById('pg-paper'); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); return { before, pin: !!document.getElementById('pgPin'), cat: !!document.querySelector('.pg-cat') }`);
  assert(ps.before && ps.pin && !ps.cat, '派發 persisted=true 的 pageshow（bfcache 還原）→ 家長區鎖回去 ' + JSON.stringify(ps));
  await ev(`pgPin.value = '2468'; pgGo.click(); return 1`); await sleep(300);
  assert(await ev(`dispatchEvent(new PageTransitionEvent('pageshow', { persisted: false })); return !!document.getElementById('pg-paper') && !document.getElementById('pgPin')`), '一般載入的 pageshow（persisted=false）不會把打開的家長區鎖掉');
  await go('/index.html?r=3#parent'); await ev(HOOK); await ev(`KEApp.render(); return 1`);
  assert(await ev(`return !!document.getElementById('pgPin')`), '重新整理 → 要重新輸入');

  // ---- 7. 忘記密碼：用這台登入的帳號 email＋密碼確認 → 清掉家長密碼 → 重新設定；換別的帳號不行 ----
  const f0 = await ev(`return { email: pgEmail.value, kid: /不受影響/.test(pgForgot.textContent) }`);
  assert(f0.email === 'parent@example.com' && f0.kid, '忘記密碼：email 預先帶入、寫明小朋友練習不受影響');
  const other = await ev(`KidsAuth.api = (a, p) => Promise.resolve({ ok: true, token: ${JSON.stringify(jwt('K999'))}, _a: a }); pgAcct.value = 'pw12345'; pgReset.click(); await new Promise(r => setTimeout(r, 100)); return { msg: pgMsg2.textContent, set: KSParentPin.isSet() }`);
  assert(/不是這台登入的帳號/.test(other.msg) && other.set, '別的帳號的密碼 → 不能重設 ' + JSON.stringify(other));
  const wrong = await ev(`KidsAuth.api = () => Promise.reject(Object.assign(new Error('bad_credentials'), { code: 'bad_credentials' })); pgReset.click(); await new Promise(r => setTimeout(r, 100)); return { msg: pgMsg2.textContent, set: KSParentPin.isSet(), login: KidsAuth.isLoggedIn() }`);
  assert(/信箱或密碼不對/.test(wrong.msg) && wrong.set && wrong.login, '帳號密碼打錯 → 不能重設、也不會被登出 ' + JSON.stringify(wrong));
  const okR = await ev(`let sent = null; KidsAuth.api = (a, p) => { if (a === 'memberLogin') sent = [a, p.email, !!p.token]; return Promise.resolve({ ok: true, token: ${JSON.stringify(jwt('K001'))} }); }; pgReset.click(); await new Promise(r => setTimeout(r, 200));
    return { sent, set: KSParentPin.isSet(), setup: !!document.getElementById('pgPin1') }`);
  assert(okR.sent[0] === 'memberLogin' && okR.sent[1] === 'parent@example.com' && !okR.sent[2] && !okR.set && okR.setup, '同一個帳號確認 → 家長密碼清掉、回到設定新密碼 ' + JSON.stringify(okR));
  // 沒登入：只叫他先登入
  await ev(`KidsAuth.isLoggedIn = () => false; KSParentPin.set('2468', '2468'); KEApp.render(); return 1`);
  assert(await ev(`return !document.getElementById('pgReset') && /登入學習站帳號/.test(pgForgot.textContent)`), '沒登入 → 忘記密碼請他先登入');
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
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
    await run();
    assert(errors.length === 0, 'JS errors: ' + errors.length);
    console.log(log.join('\n') + '\nPASS parent-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
