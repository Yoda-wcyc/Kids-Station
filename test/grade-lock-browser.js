// test/grade-lock-browser.js — 🔒 帳號鎖定年級（grades.js lock）headless Chrome 實測（CDP；本機靜態伺服器＋假後端，照 GRADE_API 回；對外連線全擋）。
// 用法：node test/grade-lock-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；只跑幾種身分：GL_ONLY=G5,G6
//   先在沒登入的頁面塞各年級都有的假紀錄（錯題、每天練了什麼、考卷），再用每種身分走過主要頁面：
//   看得到別的年級的冊別、單元名、連結＝失敗；空白頁、JS 錯誤＝失敗；自己年級的單元要打得開；每日清單每一項的連結都打得開
//   另外：沒登入、舊後端（沒有 grade_lock）、換帳號、離線、升級當天、擋住的頁、家長區年級卡、註冊頁、帳號頁
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '', ONLY = (process.env.GL_ONLY || '').split(',').filter(Boolean);
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const EXP = Math.floor(Date.now() / 1000) + 90 * 86400;
let MEMBER = null, OFF = false, GT = null;   // 假後端現在的會員；OFF＝後端連不上
const TR = { G5: 'G5', G6: 'G5', J1: 'J1', J2: 'J2', J3: 'J2' };
const mem = (id, now, o = {}) => { const open = [now].concat(o.extra || []); return Object.assign({ email: 'parent@example.com', pub_id: id, child_nickname: '小朋友', grade: o.grade || now, tracks: [...new Set(open.map(g => TR[g]))], grades_ok: ['G5', 'J1', 'J2'] }, o.old ? {} : { grade_lock: true, grade_now: now, grades_open: open }); };
const jwt = sub => 'x.' + Buffer.from(JSON.stringify({ sub, exp: EXP })).toString('base64').replace(/=+$/, '') + '.x';
const gas = b => {
  if (['memberProfile', 'memberRefresh', 'memberLogin', 'setTracks'].includes(b.action)) return MEMBER ? Object.assign({ ok: true, member: MEMBER, token: jwt(MEMBER.pub_id), exp: EXP }, b.action === 'setTracks' ? { tracks: MEMBER.tracks, grades_ok: MEMBER.grades_ok, grade_lock: MEMBER.grade_lock, grade_now: MEMBER.grade_now, grades_open: MEMBER.grades_open } : {}) : { ok: false, error: 'bad_credentials' };
  if (b.action === 'startActivity') return { ok: true, allowed: true };
  if (b.action === 'getCoins') return { ok: true, balance: 10, streak_days: 1, today: { minutes: 0 }, recent: [] };
  // 遊戲時間：假的一本帳（剩幾秒、幾枚幣），照 gametime.js 的合約扣
  if (GT && /^gameTime(Status|Use|Buy)$/.test(b.action)) { if (b.action === 'gameTimeUse') { GT.balanceSec -= b.sec; GT.used += b.sec; } if (b.action === 'gameTimeBuy') { GT.balanceSec += 300 * b.blocks; GT.coinBalance -= 15 * b.blocks; } return Object.assign({ ok: true, enabled: true, todayUsedSec: GT.used, dailyCapSec: 3600, bonusGrantedToday: true, secPerCoin: 20, blockSec: 300, blockCoins: 15, lock: 'none' }, GT); }
  return { ok: false, error: 'server_error' };
};
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/') && p !== '/__gas/') p += 'index.html';
  if (p === '/__gas/') { let s = ''; req.on('data', c => { s += c; }); req.on('end', () => { if (OFF) return req.socket.destroy(); let b = {}; try { b = JSON.parse(s); } catch (e) { } res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(gas(b))); }); return; }
  if (p === '/__blank.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end('<!doctype html><title>x</title>'); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(p === '/favicon.ico' ? 204 : 404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0, O = ''; const pend = new Map(), errors = [], bad = []; let pass = 0, WHO = '';
const cdp = (method, params = {}) => new Promise((ok, no) => { const id = ++seq; pend.set(id, { ok, no, method }); ws.send(JSON.stringify({ id, method, params })); });
const ev = async expr => { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; };
const ok = (c, m) => { if (c) pass++; else { bad.push(`[${WHO}] ${m}`); console.log(`✗ [${WHO}] ${m}`); } };
// 跳到一頁：先到空白頁再開，換 #hash 也是整頁重載；等到有字、而且不再變
async function go(url) {
  await cdp('Page.navigate', { url: O + '/__blank.html' }); await sleep(60);
  await cdp('Page.navigate', { url: O + '/' + url }); let last = '', same = 0;
  for (let i = 0; i < 80; i++) { await sleep(150); let t = ''; try { t = await ev(`if (document.readyState !== 'complete' || location.pathname === '/__blank.html') return ''; const f = [...document.querySelectorAll('iframe')].find(x => x.offsetWidth); if (f && (!f.contentDocument || f.contentDocument.readyState !== 'complete')) return ''; return String(document.body.innerText.length + (f ? f.contentDocument.body.innerText.length : 0))`); } catch (e) { } if (t && t === last) { if (++same >= 3) return; } else same = 0; last = t; }
}
async function shot(name, w, h) { if (!SHOTS) return; await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h || (w < 768 ? 844 : 1180), deviceScaleFactor: 1, mobile: w < 768 }); await sleep(500); await ev(`const n = document.getElementById('g-note'); if (n) n.scrollIntoView({ block: 'center' }); return 1`); const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, `前端_${name}_${w}.png`), Buffer.from(r.data, 'base64')); await cdp('Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 1, mobile: false }); await sleep(200); }
const shots = async name => { await shot(name, 390); await shot(name, 820); };

// ---- 測試自己的年級表（不用 grades.js 的）：網址、單元 key → 年級 ----
const FN = { 5: 'G5', 6: 'G6', 7: 'J1', 8: 'J2', 9: 'J3' }, WORD = { G5: /五[上下]|五年級/, G6: /(?<!星期|週|周)六[上下]|六年級/, J1: /七[上下]|國一|七年級/, J2: /八[上下]|國二|八年級/, J3: /九[上下]|國三|九年級/ }, ALL = Object.keys(WORD);
function gradesIn(url) {
  const u = decodeURIComponent(url), out = new Set(); let m;
  for (m of u.matchAll(/g([5-9])[ab]/g)) out.add(FN[m[1]]);
  for (m of u.matchAll(/hanlin-(\d+)/g)) out.add(m[1] < 7 ? 'G5' : 'G6');
  for (m of u.matchAll(/[u=\/](u|n)(\d{1,2})\b/g)) if (/social|science/.test(u)) out.add(m[2] <= (m[1] === 'u' ? 9 : 8) ? 'G5' : 'G6');
  for (m of u.matchAll(/[?&]t=(J\d)/g)) out.add(m[1]);
  return [...out];
}
const SEED = `localStorage.clear(); sessionStorage.clear(); const units = [].concat(...['g5', 'g7', 'g8'].map(i => KidsExam.allUnits(KidsExam.ranges(KidsCompletion.catalog(KidsDone.data()), KidsGrades.only, i, null)))), pick = units.filter((u, i) => !units[i - 1] || units[i - 1].key.replace(/\\d+$/, '') !== u.key.replace(/\\d+$/, '') || /u(9|10|17)$|n(8|9|15)$|-u1$/.test(u.key));
  await KidsExam.loadFor(pick, '../'); let R = {}; const KD = KidsDaily._core, SM = KESyncMerge, now = Date.now(); let n = 0;
  pick.forEach((u, i) => { const q = KidsExam.pool(window, u)[0]; if (q) { KidsExam.mistake(window, q, false, {}); n++; } for (let k = 0; k < 12; k++) R = KD.rangeAdd(R, SM.ddDay(now - (i % 5) * 864e5), now - (i % 5) * 864e5 + i * 1000 + k, u.subj || 'english', { id: u.key, name: u.title }, k % 3 > 0); });
  for (let k = 0; k < 5; k++) R = KD.rangeAdd(R, SM.ddDay(now), now + k, 'math', { id: 'mg:g5a8', name: '五上 8 整數四則運算' }, true);
  localStorage.setItem('kids_range', JSON.stringify(R)); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); KSParentPin.set('1234', '1234');
  const o = {}; for (let i = 0; i < localStorage.length; i++) o[localStorage.key(i)] = localStorage.getItem(localStorage.key(i)); return { n, units: pick.map(u => u.key), o }`;
let DATA = {};
async function login(m) {   // m＝null：沒登入
  MEMBER = m; await go('__blank.html');
  await ev(`localStorage.clear(); sessionStorage.clear(); const o = ${JSON.stringify(DATA)}; Object.keys(o).forEach(k => localStorage.setItem(k, o[k])); ${m ? `localStorage.setItem('kids_jwt', ${JSON.stringify(jwt(m.pub_id))}); localStorage.setItem('kids_member', ${JSON.stringify(JSON.stringify(Object.assign({ exp: EXP }, m)))});` : ''} return 1`);
}
const READ = `const docs = [document].concat([...document.querySelectorAll('iframe')].filter(f => f.offsetWidth).map(f => f.contentDocument).filter(Boolean)), t = [], l = [];
  docs.forEach(d => { d.querySelectorAll('details:not([open])').forEach(x => { x.open = true; }); t.push(d.body.innerText); const base = d === document ? location.href : d.location.href;
    d.querySelectorAll('a[href]').forEach(a => { if (a.offsetWidth || a.getClientRects().length) l.push(new URL(a.getAttribute('href'), base).href.replace(location.origin + '/', '')); }); });
  return { t: t.join('\\n'), l: [...new Set(l)], block: docs.some(d => d.getElementById('g-block')), bar: [...document.querySelectorAll('#nb-grade button')].filter(b => b.offsetWidth).map(b => b.textContent) }`;
// 難度的說法、題目裡的情境，不是冊別（見範圍表）
const SAFE = [/三個數（六年級）/g];
const HOME = ['index.html#home', 'map.html', 'mistakes.html', 'review/index.html', 'assistant.html', 'english-reading/index.html', 'index.html#mistakes', 'index.html#listen', 'index.html#practice', 'index.html#learn/words'];
const TABS = [].concat(...['math', 'english', 'chinese', 'social', 'science'].map(k => ['learn', 'practice', 'test', 'mistakes'].map(t => `index.html#s/${k}/${t}`)));
const FREE = ['index.html#s/geo', 'index.html#s/history', 'index.html#s/finance', 'index.html#s/ai', 'math/anim.html'];
const PARENT = ['report', 'goals', 'scope', 'account'].map(x => 'index.html#parent/' + x);
async function unlock() { await ev(`const i = document.getElementById('pgPin'); if (i) { i.value = '1234'; document.getElementById('pgGo').click(); } return 1`); await sleep(500); }
function scan(url, r, see) {
  let t = r.t; SAFE.forEach(x => { t = t.replace(x, ''); });
  ok(!r.block, url + ' 自己看得到的頁被擋住'); ok(t.trim().length > 30, url + ' 空白頁');
  ALL.filter(g => !see.includes(g)).forEach(g => { const m = new RegExp('.{0,24}(?:' + WORD[g].source + ').{0,16}').exec(t); ok(!m, `${url} 出現${g}的字：${m && m[0]}`); });
  const lk = r.l.filter(x => !/^https?:/.test(x) && gradesIn(x).some(g => !see.includes(g))); ok(!lk.length, `${url} 連到別的年級：${lk.slice(0, 5).join(' ')}`);
}
const OWN = { G5: ['math/grade.html?u=g5a1', 'math/grade.html?u=g5b10', 'math/multiples.html', 'math/fracadd.html', 'mindmap/social.html?u=u9', 'mindmap/science.html?u=n8', 'index.html#tb/hanlin-5-u1/learn', 'index.html#s/math/g5a3', 'math/grade.html?daily=ops'],
  G6: ['math/grade.html?u=g6a1', 'math/grade.html?u=g6b6', 'mindmap/social.html?u=u10', 'mindmap/science.html?u=n9', 'index.html#tb/hanlin-7-u1/learn', 'index.html#s/math/g6a1', 'math/grade.html?daily=ops'],
  J1: ['math/grade.html?u=g7a1', 'index.html#s/math/g7a1', 'index.html#tb/en-g7a-u1/learn'], J2: ['math/grade.html?u=g8a1', 'index.html#s/math/g8a1'], J3: ['math/anim.html?g=9'] };
async function walk(who, m) {
  WHO = who; const L = m.grade_lock, see = L ? m.grades_open.concat(m.grade_now === 'J3' ? 'J2' : []) : ALL, home5 = !L || see.includes('G5') || see.includes('G6'); errors.length = 0;
  await login(m);
  const pages = HOME.concat(TABS, home5 ? FREE : [], PARENT); const links = new Set();
  // 有兩座島以上：每座島都走一次
  await go('index.html#home'); const isles = await ev(`return KidsGrades.ISLANDS.filter(x => KidsGrades.TRACKS.includes(x.track)).map(x => x.id)`), first = await ev(READ);
  ok(isles.length > 1 ? first.bar.length === isles.length : !first.bar.length, `頂列 ${first.bar.join('、')}（島 ${isles}）`);
  for (const isl of isles) {
    await ev(`KidsGrades.setIsland(${JSON.stringify(isl)}); return 1`);
    for (const u of pages) {
      await go(u); if (/#parent/.test(u)) await unlock();
      const r = await ev(READ); if (process.env.GL_DUMP) fs.appendFileSync(process.env.GL_DUMP, `\n===== ${who} ${isl} ${u}\n${r.t}\n${r.l.join('\n')}\n`); scan(`${isl} ${u}`, r, see); r.l.forEach(x => links.add(x));
    }
    // 每日清單每一項：連結打得開、不是擋住的頁
    await go('index.html#home'); const D = await ev(`const b = document.getElementById('assist'); for (let i = 0; i < 40 && b.hidden; i++) await new Promise(r => setTimeout(r, 100)); b.querySelectorAll('details').forEach(d => { d.open = true; }); const c = KidsDaily.today(); return { n: c.total, rows: c.rows.map(r => r.name), links: [...b.querySelectorAll('a[href]')].map(a => a.getAttribute('href')) }`);
    ok(D.links.length >= D.n - 1, `${isl} 每日清單的連結 ${D.links.length} 條`); ok(D.n > 0, `${isl} 每日清單有項目：${D.rows}`); ok(!L || see.includes('G5') || !D.rows.some(x => /五上/.test(x)), `${isl} 每日清單不寫五上`);
    for (const h of [...new Set(D.links)]) { const u = h.startsWith('#') ? 'index.html' + h : h; await go(u); const r = await ev(READ); ok(!r.block && r.t.trim().length > 20, `${isl} 每日清單的連結 ${u} 打得開`); }
    console.log(`  ${who} ${isl}：每日清單 ${D.n} 項（${D.rows.join('、')}）、連結 ${new Set(D.links).size} 條`);
  }
  for (const g of (L ? see : ['G5', 'G6', 'J1'])) for (const u of OWN[g]) { await go(u); const r = await ev(READ); ok(!r.block && r.t.trim().length > 30, `自己年級的 ${u} 打得開`); }
  // 別的年級：直接打網址都換成說明，沒有題目、沒有記作答
  if (L) for (const g of ALL.filter(x => !see.includes(x))) for (const u of OWN[g].filter(x => !/daily=ops/.test(x))) { const before = await ev(`return JSON.stringify([localStorage.kids_daily, localStorage.kids_mistakes, localStorage.kids_range])`); await go(u); const r = await ev(READ); ok(r.block && r.t.includes('這是別的年級的內容') && /回首頁/.test(r.t), `別的年級的 ${u} 擋住（${r.t.slice(0, 60)}）`); ok(before === await ev(`return JSON.stringify([localStorage.kids_daily, localStorage.kids_mistakes, localStorage.kids_range])`), u + ' 擋住時紀錄不動'); }
  if (L) for (const x of ['?t=J1', '?t=J2'].filter(x => !see.includes(x.slice(3)))) { await go('mistakes.html' + x); const r = await ev(READ); ok(r.block || !WORD[x.slice(3)].test(r.t), 'mistakes.html' + x + ' 看不到'); }
  // 每日四則運算做 5 題＝清單那一列打勾（六年級的題目借五上單元八，照樣算）
  if (L && home5) { await go('math/grade.html?daily=ops'); const x = await ev(`for (let i = 0; i < 5; i++) KidsDaily.rec('math', true, 'ops', 0, null, { id: 'mg:g5a8', name: 'x' }); return KidsDaily.today().rows.filter(r => r.k === 'math' || /四則/.test(r.name)).map(r => r.done)`); ok(x.length && x[0], '四則運算做 5 題算進清單 ' + x); await go('index.html#parent/report'); await unlock(); const r = await ev(READ); ok(/四則運算/.test(r.t), '學習狀況看得到四則運算'); scan('學習狀況（做完四則）', r, see); }
  // 國中：首頁只加遊樂園（三個遊戲，沒有 Scratch），其他五六年級島的內容都沒有入口；進去真的能玩、會扣時間
  if (L && !home5) {
    await go('index.html#home'); const p = await ev(`const d = document.getElementById('hc-park'); if (!d) return null; d.querySelector('summary').click(); return [...d.querySelectorAll('a')].filter(a => a.offsetWidth).map(a => a.getAttribute('href'))`);
    ok(String(p) === 'game/hero-island/,game/hero-world/,game/kids-town/', '首頁遊樂園的遊戲：' + p);
    const no = [...links].concat(p || []).filter(x => /(^|\/)(history|geo|finance|ai)\/|#s\/(history|geo|finance|ai|scratch)\b|scratch/.test(x)); ok(!no.length, '歷史漫畫、地理、財商、AI、Scratch 都沒有入口：' + no);
    for (const u of p || []) {
      GT = { balanceSec: 0, coinBalance: 40, used: 0 }; await go('index.html#home'); await ev(`document.querySelector('#hc-park summary').click(); document.querySelector('#hc-park a[href="${u}"]').click(); return 1`);
      const until = async x => { for (let i = 0; i < 100; i++) { await sleep(200); try { if (await ev(x)) return true; } catch (e) { } } return false; };
      ok(await until(`return !!document.querySelector('.gt-block [data-gt="ask"]')`), u + ' 沒時間：先用學習幣換');
      await ev(`document.querySelector('.gt-block [data-gt="ask"]').click(); return 1`); await sleep(200); await ev(`document.querySelector('.gt-block [data-gt="yes"]').click(); return 1`);
      ok(await until(`const p = document.querySelector('.gt-pill'); return !!p && !p.hidden && /4:5\\d/.test(p.textContent) && !document.querySelector('.gt-block')`) && GT.coinBalance === 25, `${u} 換 5 分鐘扣 15 幣，進得去、倒數中（剩 ${GT.coinBalance} 幣）`);
      await sleep(3000); await go('index.html#home'); await sleep(300); await go(u.replace(/$/, 'index.html')); await sleep(800); ok(GT.used >= 2 && GT.balanceSec === 300 - GT.used, `${u} 時間真的扣了：玩 ${GT.used} 秒、剩 ${GT.balanceSec} 秒`);
      GT = null;
    }
    await go('index.html#island/g5'); ok(await ev(`return location.hash === '#island/' + KidsGrades.island() && KidsGrades.island() !== 'g5'`), '遊戲裡的「回學習島」回到自己的島');
  }
  if (L && home5) { await go('index.html#home'); ok(await ev(`return [...document.querySelectorAll('#hc-park a')].length === 4`), '五、六年級首頁遊樂園照舊 4 個'); }
  ok(!errors.length, 'JS 錯誤：' + errors.slice(0, 4).join(' | '));
  console.log(`  ${who} 走完（累計 ${pass} 過、${bad.length} 錯），站內連結 ${links.size} 條`);
}
const CASES = { OLD: () => walk('舊後端全走', mem('K0', 'G5', { old: 1 })), G5: () => walk('五年級', mem('K5', 'G5')), G6: () => walk('六年級', mem('K6', 'G6')), J1: () => walk('國一', mem('K7', 'J1')), J2: () => walk('國二', mem('K8', 'J2')), J3: () => walk('國三', mem('K9', 'J3')), G5J1: () => walk('五年級＋多開國一', mem('K57', 'G5', { extra: ['J1'] })), G4: () => walk('四年級（看五年級）', mem('K4', 'G5', { grade: 'G4' })),
  MISC: async () => {
    // ---- 沒登入、舊後端：照舊可以換年級、全部看得到 ----
    for (const [w, m] of [['沒登入', null], ['舊後端', mem('K0', 'G5', { old: 1 })]]) {
      WHO = w; await login(m); await go('index.html#s/math/learn'); let r = await ev(READ);
      ok(r.bar.length >= 3 && /五上/.test(r.t) && /六下/.test(r.t), '頂列照舊、五上到六下都在：' + r.bar); ok(await ev(`return KidsGrades.lock() === null && KidsGrades.NAMES.G5 === '五年級' && KidsGrades.ISLANDS[0].name === '五六年級島'`), '名稱照舊');
      for (const u of ['math/grade.html?u=g6a1', 'math/multiples.html', 'mindmap/social.html?u=u12', 'math/grade.html?u=g7a1']) { await go(u); r = await ev(READ); ok(!r.block, u + ' 照舊打得開'); }
      await go('math/multiples.html'); ok(await ev(`return typeof window.KidsGrades === 'undefined'`), '沒鎖定：只掛檢查的頁沒有多出 KidsGrades');
      await go('index.html#parent/scope'); await unlock(); ok(await ev(`return document.querySelectorAll('[data-gmain]').length > 1 && !/要更改請/.test(document.body.innerText)`), '家長區照舊可以換年級');
    }
    WHO = '沒鎖定的國一'; await login(mem('K1', 'J1', { old: 1 })); await go('index.html#home'); ok(await ev(`return !!document.getElementById('hs-parent') && !document.getElementById('hc-park')`), '首頁照舊沒有遊樂園');
    // ---- 家長區年級卡、帳號頁 ----
    const card = async () => { await go('index.html#parent/scope'); await unlock(); return ev(`const c = document.getElementById('pg-grade-now').closest('section'); return { t: c.innerText, btn: c.querySelectorAll('[data-gmain]').length, a: (c.querySelector('a') || {}).href || '' }`); };
    WHO = '家長區'; await login(mem('K57', 'G5', { extra: ['J1'] })); let c = await card(); ok(/五年級（要更改請聯絡我們）/.test(c.t) && /國一/.test(c.t) && !c.btn && /support\.html/.test(c.a), '年級＋多開的、沒有換年級鈕：' + c.t); await shots('家長區年級');
    await login(mem('K4', 'G5', { grade: 'G4' })); c = await card(); ok(/看五年級課程/.test(c.t), '四年級寫「看五年級課程」：' + c.t);
    await go('account.html'); await sleep(600); ok(/看五年級課程/.test(await ev('return document.body.innerText')), '帳號頁：四年級');
    await go('math/grade.html?u=g6a1'); ok(/你的帳號看的是五年級課程/.test(await ev('return document.body.innerText')), '擋住頁：四年級的說法');
    await login(mem('K6', 'G6', { grade: 'G5' })); await go('account.html'); await sleep(600); ok(/六年級/.test(await ev('return document.body.innerText')), '帳號頁用 grade_now（註冊填五年級、現在六年級）');
    // ---- 換帳號：國一＋五年級 → 登出 → 六年級 ----
    WHO = '換帳號'; await login(mem('K57', 'G5', { extra: ['J1'] })); await go('index.html#home'); await ev(`KidsGrades.setIsland('g7'); KidsGrades.setView('J1'); return 1`); await go('index.html#home');
    await ev(`KidsAuth.logout(); return 1`); await sleep(500); ok(await ev(`const s = JSON.parse(localStorage.getItem('ke_settings') || '{}'); return !s.gview && !s.gtrack`), '登出後沒留上一個帳號的年級');
    MEMBER = mem('K6', 'G6'); await go('login.html'); await ev(`const f = document.getElementById('f-login'), i = f.querySelectorAll('input'); i[0].value = 'parent@example.com'; i[1].value = 'test-1234'; f.requestSubmit(); return 1`); await sleep(1500); await go('index.html#home'); let r = await ev(READ); ok(!r.bar.length && (await ev('return KidsGrades.lock().own + KidsGrades.ISLANDS[0].name')) === 'G6六年級島' && !/國一|五年級|五上/.test(r.t), '換成六年級帳號只有六年級島：' + r.t.slice(0, 120).replace(/\n/g, ' '));
    // ---- 離線：後端連不上照快取 ----
    WHO = '離線'; OFF = true; for (const u of ['index.html#home', 'index.html#s/math/learn', 'math/grade.html?u=g6a1']) { await go(u); r = await ev(READ); ok(!r.block && r.t.trim().length > 60 && !/五上|國一/.test(r.t), u + ' 照快取的年級'); } await go('math/grade.html?u=g5a1'); ok((await ev(READ)).block, '離線照樣擋別的年級'); OFF = false;
    // ---- 升級當天：快取五年級、後端回六年級 ----
    WHO = '升級'; const up = async (a, b) => { await login(a); MEMBER = b; await go('index.html#home'); await ev(`await KidsAuth.verifySession(true); return 1`).catch(() => { }); let t = ''; for (let i = 0; i < 12 && !/升上/.test(t); i++) { t = await ev('return document.body.innerText'); await sleep(150); } return t; };
    const n0 = JSON.stringify([DATA.kids_mistakes, DATA.kids_range]); let t = await up(mem('K5', 'G5'), mem('K5', 'G6', { grade: 'G5' })); ok(/你升上六年級了/.test(t), '跳一次提示：' + (/.{0,10}升上.{0,8}/.exec(t) || [''])[0]);
    await go('index.html#s/math/learn'); await sleep(800); t = await ev('return document.body.innerText'); ok(!/升上/.test(t) && /六年級島/.test(t), '第二次不跳、變成六年級島'); ok(n0 === await ev(`return JSON.stringify([localStorage.kids_mistakes, localStorage.kids_range])`), '舊年級的紀錄一字不動');
    t = await up(mem('K4', 'G5', { grade: 'G4' }), mem('K4', 'G6', { grade: 'G4' })); ok(!/升上/.test(t), '四年級以下註冊的不跳');
    // ---- 註冊頁 ----
    WHO = '註冊頁'; await login(null); await go('login.html?tab=register'); await ev(`const s = document.querySelector('select[name=grade]'); s.value = 'G5'; s.dispatchEvent(new Event('change', { bubbles: true })); return 1`); await sleep(300);
    t = await ev('return document.body.innerText'); ok(/註冊後只會看到這個年級的課程，請選正確/.test(t) && /五年級/.test(await ev(`return document.getElementById('g-pick').textContent`)), '說明＋選了幾年級'); await shots('註冊頁');
    if (SHOTS) { for (const [n, m] of [['五年級', mem('K5', 'G5')], ['六年級', mem('K6', 'G6')], ['國一', mem('K7', 'J1')]]) { await login(m); await go('index.html#home'); if (n === '國一') { await ev(`document.querySelector('#hc-park summary').click(); return 1`); await shot(n + '_首頁', 390, 1500); await shot(n + '_首頁', 820); } else await shots(n + '_首頁'); await go('index.html#s/math/learn'); await shots(n + '_數學'); } await login(mem('K57', 'G5', { extra: ['J1'] })); await go('index.html#home'); await shots('五年級多開國一_頂列'); await login(mem('K5', 'G5')); await go('math/grade.html?u=g6a1'); await shots('擋住的頁'); await go('index.html#s/math/g6a1'); await shots('擋住的頁_站內'); }
  } };
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); O = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'grade-lock-')), ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--hide-scrollbars', '--mute-audio', '--no-first-run', '--enable-unsafe-swiftshader', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', 'about:blank'], { stdio: 'ignore' });
  let code = 1;
  try {
    const pf = path.join(prof, 'DevToolsActivePort'); for (let i = 0; i < 200 && !(fs.existsSync(pf) && fs.readFileSync(pf, 'utf8').includes('\n')); i++) await sleep(100);
    const tab = (await (await fetch(`http://127.0.0.1:${fs.readFileSync(pf, 'utf8').split('\n')[0]}/json`)).json()).find(x => x.type === 'page'); ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
    ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const p = pend.get(d.id); pend.delete(d.id); if (p) d.error ? p.no(new Error(p.method + ' ' + d.error.message)) : p.ok(d.result); } else if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }).catch(() => { }); else if (d.method === 'Runtime.exceptionThrown') errors.push((d.params.exceptionDetails.exception || {}).description || d.params.exceptionDetails.text); };
    await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 1, mobile: false });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.hostname === '127.0.0.1') window.__KIDS_TEST_GAS_URL = location.origin + '/__gas/';` });
    await go('review/index.html'); await ev(`for (const f of ['syncmerge.js', 'kids-daily.js', 'parent-pin.js']) { const s = document.createElement('script'); s.src = '/' + f; await new Promise(r => { s.onload = s.onerror = r; document.head.appendChild(s); }); } return 1`); const s = await ev(SEED); DATA = s.o; WHO = '假資料'; ok(s.n > 20, '各年級錯題 ' + s.n + ' 題'); console.log(`假資料：${s.units.length} 個單元、錯題 ${s.n} 題`);
    for (const k of (ONLY.length ? ONLY : Object.keys(CASES))) await CASES[k]();
    code = bad.length ? 1 : 0;
  } catch (e) { console.log('✗ 中斷：' + (e && e.stack || e)); }
  console.log(`grade-lock-browser：${pass} 過、${bad.length} 錯`);
  try { ws.close(); } catch (e) { } ch.kill(); srv.close(); await sleep(600); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code);
})();
