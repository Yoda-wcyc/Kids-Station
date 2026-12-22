// test/webkit-ipad.js — 用 Playwright 的 WebKit（Safari 引擎）模擬 iPad 跑一遍（12-07d；選用，不在 *-browser.js 全套裡）。
// iPad 橫 1180×820、直 820×1180，touch＋iPad UA。假登入：頁面載入前把 KidsAuth 換成已登入（沒有登入票＝不會跟帳號同步）；
//   網路只放行同站 GET／HEAD（data:／blob: 也放），跨站、同站寫入（POST／PUT…）一律擋 → 絕不寫到正式的同步伺服器。
// 段落：H 首頁＋每日清單、L 🎧 聽力一輪、R 📖 英文閱讀一篇、M 數學練習一輪、P 家長區、G 遊戲島（hero-island）清單＝首頁、DN 12-07b daily-need 情境（時鐘撥到 12-07）、EX 📝 段考複習（12-10b）。
// 用法：
//   一次性安裝（放在 repo 外的資料夾，repo 不加 package.json）：cd <資料夾>; npm i playwright; npx playwright install webkit
//   node test/webkit-ipad.js [網址或本機資料夾，預設＝這個 repo] [截圖資料夾]   環境變數 PW_DIR＝上面那個資料夾
//   例：$env:PW_DIR="C:\pw"; node test/webkit-ipad.js https://kids-station-eight.vercel.app C:\shots
// 每項印 PASS／FAIL，最後一行 SUMMARY；exit 0＝全過、1＝有失敗、2＝沒裝 Playwright／WebKit。
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const pw = (() => { for (const p of [process.env.PW_DIR && path.join(process.env.PW_DIR, 'node_modules', 'playwright'), 'playwright']) { if (!p) continue; try { return require(p); } catch (e) { } } return null; })();
if (!pw) { console.log('沒有 Playwright：先在 repo 外的資料夾 npm i playwright、npx playwright install webkit，再設 PW_DIR 指到那個資料夾'); process.exit(2); }
const ARG = process.argv[2] || path.join(__dirname, '..'), OUT = process.argv[3] ? path.resolve(process.argv[3]) : '';
const LOCAL = !/^https?:\/\//.test(ARG), SITE = LOCAL ? path.resolve(ARG) : '';
let ORIGIN = LOCAL ? '' : ARG.replace(/\/+$/, '');
const UA = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const SIZES = [[1180, 820], [820, 1180]];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const res = [], errors = [], blocked = new Set();
const check = (id, c, m) => { res.push({ id, ok: !!c }); console.log((c ? 'PASS ' : 'FAIL ') + '[' + id + '] ' + m); return c; };
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };
const srv = LOCAL && http.createServer((req, rs) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { rs.writeHead(403); return rs.end(); }
  fs.readFile(f, (e, b) => { if (e) { rs.writeHead(404); return rs.end('404'); } rs.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); rs.end(b); });
});
// 假登入（同 prodcheck 的 authok）：kids-auth.js 一設定 window.KidsAuth 就換成已登入
const AUTH = `(() => { let ka; Object.defineProperty(window, 'KidsAuth', { configurable: true, get() { return ka; }, set(v) { ka = v; try { v.requireLogin = () => true; v.startActivity = () => true; v.configured = () => true; if (!window.__REAL_LOGIN) v.isLoggedIn = () => true; } catch (e) { } } }); })();`;
// Playwright 的 WebKit（Windows）hasTouch 但 maxTouchPoints 還是 0；真 iPad＝5（iPadOS 桌面 UA 也靠它判斷）
const TOUCH = `(() => { try { if (!navigator.maxTouchPoints) Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { configurable: true, get: () => 5 }); } catch (e) { } })();`;
// 念：只記下要念的字（不出聲）。Windows 版 WebKit 沒有 speechSynthesis（真 iPad 有）→ 補一個假的，念的流程照樣跑得到
const MOCK_TTS = `(() => { window.__said = []; try {
  if (!window.speechSynthesis) { window.SpeechSynthesisUtterance = function (t) { this.text = t; }; window.speechSynthesis = { speaking: false, pending: false, paused: false, getVoices: () => [], cancel() { }, pause() { }, resume() { }, addEventListener() { }, removeEventListener() { }, onvoiceschanged: null, speak() { } }; }
  speechSynthesis.speak = u => { __said.push(u.text); setTimeout(() => { try { u.onstart && u.onstart(); u.onend && u.onend({}); } catch (e) { } }, 30); };
} catch (e) { } })();`;

let browser;
async function ctx(w, h, extra) {
  const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA, locale: 'zh-TW', timezoneId: 'Asia/Taipei' });
  await c.addInitScript(AUTH); await c.addInitScript(TOUCH); await c.addInitScript(MOCK_TTS); if (extra) await c.addInitScript(extra);
  await c.route('**/*', r => { const q = r.request(), u = q.url(); if (/^(data|blob):/.test(u) || (u.startsWith(ORIGIN + '/') && /^(GET|HEAD)$/.test(q.method()))) return r.continue(); blocked.add(q.method() + ' ' + (() => { try { return new URL(u).host; } catch (e) { return u.slice(0, 40); } })()); return r.abort('blockedbyclient'); });
  const p = await c.newPage();
  p.on('pageerror', e => errors.push(`[${w}] pageerror ${p.url().replace(ORIGIN, '')}: ${String(e && e.message || e).slice(0, 200)}`));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|blockedbyclient|access control checks|due to access control/i.test(m.text())) errors.push(`[${w}] console ${p.url().replace(ORIGIN, '')}: ${m.text().slice(0, 200)}`); });
  return { c, p };
}
const go = async (p, u, wait) => { await p.goto(ORIGIN + u, { waitUntil: 'load' }); await sleep(wait || 900); };
const ev = (p, body) => p.evaluate(`(async()=>{${body}})()`);
const shot = async (p, n) => { if (!OUT) return; fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: path.join(OUT, n + '.png') }); };
const unpick = `const b = document.querySelector('#g-pick [data-pick="G5"]'); if (b) b.click(); return 1`;
const SEED = tr => `localStorage.clear(); sessionStorage.clear(); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: '${tr}', gview: '${tr}' })); return 1`;
const TODAY = `const t = KidsDaily.today(); return t.rows.map(r => r.key + ':' + r.n + '/' + r.goal + (r.done ? '✓' : '')).join(' ')`;

async function section(name, fn) { try { await fn(); } catch (e) { check(name, false, '例外：' + String(e && e.message || e).split('\n')[0].slice(0, 200)); } }

async function prodRun(w, h) {
  const tag = `${w}x${h}`, { c, p } = await ctx(w, h);
  // H 首頁＋每日清單
  await section('H ' + tag, async () => {
    await go(p, '/index.html?s=1'); await ev(p, SEED('G5')); await go(p, '/index.html#home', 1800); await ev(p, unpick); await sleep(600);
    const H = await ev(p, `const rows = [...document.querySelectorAll('#assist .td-r')]; return { n: rows.length, keys: rows.map(r => r.dataset.key).join(), t: KidsDaily.today().rows.map(r => r.key).join(), hs: document.documentElement.scrollWidth > innerWidth + 1, ua: navigator.userAgent, touch: navigator.maxTouchPoints }`);
    check('H ' + tag + ' 首頁每日清單', H.n > 0 && H.keys === H.t && !H.hs && /iPad/.test(H.ua) && H.touch > 0, `清單 ${H.n} 列（${H.keys}）＝today() ${H.t}；橫向捲動 ${H.hs}；UA iPad ${/iPad/.test(H.ua)}、touch ${H.touch}`);
    await shot(p, `wk-${tag}-home`);
  });
  // L 🎧 聽力一輪（點選項用 tap）
  await section('L ' + tag, async () => {
    await go(p, '/index.html?s=2'); await ev(p, SEED('G5')); await go(p, '/index.html#s/english/practice'); await ev(p, unpick);
    await ev(p, `location.hash = '#listen'; return 1`); await sleep(500); await shot(p, `wk-${tag}-listen-card`);
    const T = await ev(p, `return KidsDaily.lnGoal()`);
    await p.tap('#lnGo'); await sleep(400); await shot(p, `wk-${tag}-listen-q1`);
    let n = 0;
    for (let i = 0; i < T + 5; i++) {
      if (!(await p.$('.opt:not([disabled])'))) break;
      await p.tap('.opt:not([disabled])'); n++; await sleep(120);
      const nx = await p.$('#next'); if (!nx) break; await nx.tap(); await sleep(150);
      if ((await ev(p, 'return location.hash')) === '#result') break;
    }
    const S = await ev(p, `const log = JSON.parse(localStorage.getItem('ke_log') || '[]'), r = KidsDaily.today().rows.find(x => x.key === 'L'); return { hear: log.filter(e => e.y === 'hear').length, L: r && { n: r.n, goal: r.goal, done: r.done }, said: (window.__said || []).length }`);
    await shot(p, `wk-${tag}-listen-result`);
    check('L ' + tag + ' 聽力一輪', n === T && S.hear === T && S.L && S.L.done && S.said > 0, `做了 ${n}/${T} 題（tap），ke_log hear ${S.hear}；清單聽力列 ${JSON.stringify(S.L)}；念了 ${S.said} 次`);
  });
  // R 📖 英文閱讀一篇（每日一篇；每題點第一個選項，做到看結果）
  await section('R ' + tag, async () => {
    await go(p, '/index.html?s=3'); await ev(p, SEED('G5')); await go(p, '/english-reading/index.html?daily=1', 1200);
    const a = await ev(p, `const s = window.ERPage && ERPage.state(); return s && s.art ? { id: s.art.id, n: s.art.qs.length } : null`);
    await shot(p, `wk-${tag}-reading-art`);
    await p.tap('#er-start'); await sleep(300);
    for (let i = 0; i < 40; i++) {
      const st = await ev(p, `if (document.getElementById('er-result')) return 'done'; const nx = document.getElementById('er-nx'); if (nx) return 'next'; return document.querySelector('.er-q [data-qk]:not([disabled])') ? 'ans' : 'none'`);
      if (st === 'done' || st === 'none') break;
      if (st === 'next') await p.tap('#er-nx'); else await p.tap('.er-q [data-qk]:not([disabled])');
      await sleep(150);
    }
    const R = await ev(p, `const r = document.getElementById('er-result'); return { res: !!r, score: r ? r.querySelector('.score').textContent : '', pass: r && r.dataset.pass }`);
    await shot(p, `wk-${tag}-reading-result`);
    check('R ' + tag + ' 英文閱讀一篇', a && R.res && new RegExp('/ ' + a.n + '$').test(R.score.trim()), `每日一篇 ${a && a.id}（${a && a.n} 題）→ 結果 ${R.score}（過關 ${R.pass}）`);
  });
  // RJ 12-22 L-025 加長文章 j100、iPad 直放：文章框約 60% 高（max-height 60vh）、最後一個選項點得到（沒被文章蓋住）、不能左右捲
  if (w < h) await section('RJ ' + tag, async () => {
    await go(p, '/index.html?s=3j'); await ev(p, SEED('G5')); await go(p, '/english-reading/index.html?a=j100&preview=1', 1200);
    await p.tap('#er-start'); await sleep(300);
    const A = await ev(p, `const a = document.getElementById('er-art'); return a && { r: Math.round(a.getBoundingClientRect().height / innerHeight * 100) / 100, sc: a.scrollHeight > a.clientHeight + 1, hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    await p.locator('.er-q [data-qk]:not([disabled])').last().tap({ timeout: 3000 }); await sleep(200);
    const B = await ev(p, `return { ans: !!document.getElementById('er-nx') || !document.querySelector('.er-q [data-qk]:not([disabled])'), hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    await shot(p, `wk-${tag}-reading-j100`);
    check('RJ ' + tag + ' 長文 j100 直放', A && A.r >= 0.5 && A.r <= 0.62 && A.sc && B.ans && !A.hs && !B.hs, `文章框 ${A && A.r} 個畫面高（框內可捲 ${A && A.sc}）、最後選項點得到 ${B.ans}、橫向捲動 ${A && A.hs}/${B.hs}`);
  });
  // M 數學練習一輪（五上第 1 單元，照正解作答，同 prodcheck M4）
  await section('M ' + tag, async () => {
    await go(p, '/index.html?s=4'); await ev(p, SEED('G5')); await go(p, '/math/grade.html?u=g5a1', 1200);
    await p.tap('#tab-prac'); await sleep(200); if (await p.$('#p-go')) { await p.tap('#p-go'); await sleep(200); }
    const ANS = `const P = MGPage.P(), Q = P.items[P.idx], H = MG.H, c = document.getElementById('p-card');
      if (Q.setupOpts) { c.querySelector('[data-so="0"]').click(); document.getElementById('p-ok').click(); }
      const set = (f, v) => { const x = c.querySelector('[data-f="' + f + '"]'); x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); };
      if (Q.t === 'num' && Q.form === 'f') { const R = H.R(Q.a); if (Q.mixed && R[0] > R[1]) { const w = Math.floor(R[0] / R[1]); set('w', w); set('n', R[0] - w * R[1]); set('d', R[1]); } else if (R[1] === 1) set('w', R[0]); else { set('n', R[0]); set('d', R[1]); } }
      else if (Q.t === 'num') set('v', H.toDec(Q.a) || Q.a[0] + '/' + Q.a[1]);
      else if (Q.t === 'nums') Q.a.forEach((x, i) => set('v' + i, H.toDec(x) || x[0] + '/' + x[1]));
      else if (Q.t === 'mc') c.querySelector('[data-o="' + Q.a + '"]').click();
      else if (Q.t === 'set') Q.a.forEach(i => c.querySelector('[data-o="' + i + '"]').click());
      document.getElementById('p-ok').click(); return !!document.querySelector('#p-fb.ok')`;
    const N = await ev(p, `const P = MGPage.P(); return P && P.items ? P.items.length : 0`); let ok = 0;
    for (let i = 0; i < N; i++) { if (await ev(p, ANS)) ok++; if (i === 0) await shot(p, `wk-${tag}-math-q1`); const nx = await p.$('#p-next'); if (!nx) break; await nx.tap(); await sleep(150); }
    const M = await ev(p, `return { score: (document.getElementById('p-score') || {}).textContent || '', dd: (KESyncMerge.ddSum(JSON.parse(localStorage.getItem('kids_daily') || '{}'))[KESyncMerge.ddDay(Date.now())] || {}).m }`);
    await shot(p, `wk-${tag}-math-result`);
    check('M ' + tag + ' 數學練習一輪', N > 0 && ok === N && M.score.replace(/\s/g, '') === N + '/' + N && M.dd && M.dd[0] === N, `五上 g5a1 ${N} 題照正解 ${ok} 題判對；結果「${M.score}」；今天 dd m ${JSON.stringify(M.dd)}`);
  });
  // P 家長區（家長密碼＝這個 WebKit 暫存設定裡的本機測試值）
  await section('P ' + tag, async () => {
    await go(p, '/index.html?s=5'); await ev(p, SEED('G5')); await go(p, '/index.html#parent'); await ev(p, unpick);
    await ev(p, `if (window.KSParentPin && !KSParentPin.isSet()) KSParentPin.set('1234', '1234'); if (window.KEApp) KEApp.render(); return 1`); await sleep(300);
    if (await p.$('#pgPin')) { await p.fill('#pgPin', '1234'); await p.tap('#pgGo'); await sleep(700); }
    // 12-16 家長區 8 個圖示：先看圖示頁，再點進 🎯 每日目標、📊 學習狀況
    const I = await ev(p, `return { n: document.querySelectorAll('#pgIcons .pgi').length, hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    await shot(p, `wk-${tag}-parent`);
    await p.tap('#pgi-goals'); await sleep(500);
    const G = await ev(p, `return { goals: !!document.getElementById('pg-goals'), dl: !!document.getElementById('dgL'), hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    // 等圖示頁真的回來再點（固定 0.4 秒偶爾不夠，P 820x1180 會點空）
    await p.tap('#pgBack'); await p.waitForSelector('#pgi-report', { state: 'visible', timeout: 3000 }); await p.tap('#pgi-report');
    await p.waitForSelector('#pg-report', { timeout: 3000 }).catch(() => { }); await sleep(600);
    const P = await ev(p, `const m = document.getElementById('pgMore'); if (m) m.open = true; return { report: !!document.getElementById('pg-report'), card: ((document.querySelector('#dailyCard') || {}).innerText || '').slice(0, 60), hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    await shot(p, `wk-${tag}-parent-report`);
    check('P ' + tag + ' 家長區', I.n === 8 && G.goals && G.dl && P.report && !I.hs && !G.hs && !P.hs, `圖示 ${I.n} 個、每日目標 ${G.goals}、聽力題數選單 ${G.dl}、學習狀況 ${P.report}、橫向捲動 ${I.hs}/${G.hs}/${P.hs}；每日卡「${P.card.replace(/\s+/g, ' ')}」`);
  });
  // G 遊戲島：同一份紀錄，遊戲頁載入的 kids-daily.js 算出的今日清單＝首頁；共用 js 的 ?v＝內容
  await section('G ' + tag, async () => {
    await go(p, '/index.html?s=6'); await ev(p, SEED('G5'));
    await ev(p, `const t0 = Date.now() - 60e3; let dd = {}; for (let i = 0; i < 12; i++) dd = KESyncMerge.ddAdd(dd, 'dW', t0 + i, 'e', true); localStorage.setItem('kids_daily', JSON.stringify(dd)); return 1`);
    await go(p, '/index.html#home', 1500); await ev(p, unpick); const home = await ev(p, TODAY);
    await go(p, '/game/hero-island/index.html', 2500);
    const g = await ev(p, `return { t: window.KidsDaily ? (${'(() => { ' + TODAY + ' })()'}) : null, need: !!(window.KidsDaily && KidsDaily.need), v: [...document.querySelectorAll('script[src*="../../"]')].map(s => s.getAttribute('src')) }`);
    await shot(p, `wk-${tag}-hero-island`);
    check('G ' + tag + ' 遊戲島清單＝首頁', g.t === home && g.need, `首頁 ${home}；遊戲 ${g.t}；KidsDaily.need ${g.need}`);
    if (w === SIZES[0][0]) {
      const crypto = require('crypto'), stale = [];
      for (const s of g.v) { const m = /^\.\.\/\.\.\/([^?]+)\?v=([0-9a-f]{10})$/.exec(s); if (!m) { stale.push(s + ' 沒有 ?v='); continue; } const b = LOCAL ? fs.readFileSync(path.join(SITE, m[1])) : Buffer.from(await (await fetch(ORIGIN + '/' + m[1])).arrayBuffer()); const h = crypto.createHash('sha1').update(b).digest('hex').slice(0, 10); if (h !== m[2]) stale.push(m[1] + ' ' + m[2] + '≠' + h); }
      check('G0 遊戲島共用 js 的 ?v＝內容', LOCAL ? true : !stale.length, LOCAL ? '本機原始碼沒有 ?v=（發版時才加），略過' : `${g.v.length} 個共用檔${stale.length ? '，過期：' + stale.join('、') : ' 都對'}`);
    }
  });
  await c.close();
}

// DN：12-07b daily-need 情境（時鐘 12-07 16:00 台北；五六年級島）＋12-07d 聽力不算英文
//   今天：🎧 聽力 20 題（ke_log y＝hear，前 8 題聽單字 m＝words；當時都記進 dd e、聽單字另記 d）＋英文非聽力 30 題、其中單字 8 題 → dd e＝50、d＝16
//   新規則：英文列＝50－20＝30/30、單字 16－8＝8/20 → 還沒打勾、寫「題數夠了，還要：單字 12 題、句型 5 題、片語 5 題」；聽力列打勾
const AT = Date.UTC(2026, 11, 7, 8), CLOCK = `(() => { const OFF = ${AT} - Date.now(); const R = Date; function F(...a) { return a.length ? new R(...a) : new R(R.now() + OFF); } F.prototype = R.prototype; F.now = () => R.now() + OFF; F.UTC = R.UTC; F.parse = R.parse; window.Date = F; })();`;
const DN_SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', 'x'); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'G5', gview: 'G5' })); localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 }));
  const t0 = Date.now() - 3600e3, log = []; for (let i = 0; i < 20; i++) { const e = { t: t0 + i * 1000, id: i < 8 ? 'w:w' + i + ':en2zh' : 'tb:hanlin-5-u1:li:s' + i, m: i < 8 ? 'words' : 'textbook', k: 'x', y: 'hear', ok: 1, a: 'a' }; e.r = KESyncMerge.rid(e); log.push(e); }
  let dd = {}; for (let i = 0; i < 50; i++) { dd = KESyncMerge.ddAdd(dd, 'dTest', t0 + i * 1000, 'e', true); if (i < 16) dd = KESyncMerge.ddAdd(dd, 'dTest', t0 + i * 1000, 'd', true); }
  localStorage.setItem('ke_log', JSON.stringify(log)); localStorage.setItem('kids_daily', JSON.stringify(dd)); return 1`;
async function dnRun(w, h) {
  const tag = `${w}x${h}`, { c, p } = await ctx(w, h, CLOCK);
  await section('DN ' + tag, async () => {
    await go(p, '/index.html?dn=1'); await ev(p, DN_SEED); await go(p, '/terms.html'); await go(p, '/index.html#home', 1800);
    const T = await ev(p, `const t = KidsDaily.today(), e = t.rows.find(r => r.key === 'e'), L = t.rows.find(r => r.key === 'L'); return { day: t.day, e: e && { n: e.n, goal: e.goal, done: e.done, d: (e.subs || []).find(s => s.key === 'word') }, L: L && L.done }`);
    const R = await ev(p, `const r = document.querySelector('#assist .td-r[data-key="e"]'), l = document.querySelector('#assist .td-r[data-key="L"]'); return r && { cls: r.className, txt: r.textContent.replace(/\\s+/g, ' ').trim(), L: l && l.className }`);
    await shot(p, `wk-${tag}-dn-home`);
    check('DN ' + tag + ' 聽力不算英文', T.day === '261207' && T.e && T.e.n === 30 && T.e.goal === 30 && !T.e.done && T.e.d && T.e.d.n === 8 && T.L, 'today() ' + JSON.stringify(T));
    check('DN ' + tag + ' 首頁英文列提示', R && !/done/.test(R.cls) && /題數夠了/.test(R.txt) && /單字 12 題/.test(R.txt) && /句型 5 題/.test(R.txt) && /片語 5 題/.test(R.txt) && /done/.test(R.L), JSON.stringify(R));
    await go(p, '/index.html#island/g5', 2000);
    const C = await ev(p, `const b = document.querySelector('.i3-lb[data-k="english"]') || document.querySelector('.isl-lb[data-k="english"]'); if (!b) return null; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); await new Promise(r => setTimeout(r, 1200));
      return [...document.querySelectorAll('.isl-quest')].map(q => ({ done: q.classList.contains('done'), txt: q.textContent.replace(/\\s+/g, ' ').trim() }))`);
    await shot(p, `wk-${tag}-dn-island-card`);
    check('DN ' + tag + ' 島卡', C && C.length === 3 && !C[0].done && /英文/.test(C[0].txt) && C.some(q => q.done && /聽力/.test(q.txt)), JSON.stringify(C));
  });
  await c.close();
}

// EX：📝 段考複習（12-10b；五六年級島）：選範圍頁 → 勾 3 個單元 20 題 → 作答中點「← 回學習站」取消（12-10e）→ 用 tap 作答（前 10 題對、後 10 題錯）→ 交卷分數、沒算進每日清單、錯題本；kids_daily 沒動
async function exRun(w, h) {
  const tag = `${w}x${h}`, { c, p } = await ctx(w, h);
  await section('EX ' + tag, async () => {
    await go(p, '/index.html?ex=1'); await ev(p, SEED('G5')); await go(p, '/exam.html', 1500);
    const L = await ev(p, `return { n: document.querySelectorAll('[data-k]').length, s: document.querySelectorAll('[data-allsubj]').length, hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    check('EX ' + tag + ' 段考複習選範圍', L.n > 50 && L.s === 6 && !L.hs, `單元 ${L.n} 個、科 ${L.s}、橫向捲動 ${L.hs}`);
    for (let i = 0; i < 6; i++) { const b = await p.$('[data-allsubj]:checked'); if (!b) break; await b.tap(); await sleep(60); }
    for (const k of ['mg:g5a1', 'tb:hanlin-5-u1', 'geo:m1']) { await p.tap(`[data-k="${k}"]`); await sleep(60); }
    await shot(p, `wk-${tag}-exam-pick`);
    await p.tap('#ex-go'); for (let i = 0; i < 50 && !(await ev(p, 'return !!KidsExam._ui.paper')); i++) await sleep(200);
    const n = await ev(p, 'return KidsExam._ui.paper.qs.length');
    { // 12-10e：作答中點「← 回學習站」先跳 confirm（Safari 不跳 beforeunload），取消＝留在原地、卷子還在
      let msg = ''; p.once('dialog', d => { msg = d.message(); d.dismiss(); });
      await p.tap('#back'); await sleep(600);
      const st = await ev(p, `return { ex: /exam\.html/.test(location.pathname), q: !!(KidsExam._ui.paper && KidsExam._ui.paper.qs.length) }`);
      check('EX ' + tag + ' 作答中離開先問', /還沒交/.test(msg) && st.ex && st.q, JSON.stringify([msg, st]));
    }
    for (let i = 0; i < n; i++) {
      const q = await ev(p, `const P = KidsExam._ui.paper, q = P.qs[P.i]; return { t: q.type, r: q.type === 'mc' ? q.ord.indexOf(q.kind === 'math' ? q.raw.a : q.kind === 'english' ? q.raw.options.indexOf(q.raw.answer) : q.a) : null, k: q.opts ? q.opts.length : 0, v: q.type === 'num' ? (MG.H.toDec(q.raw.a) || q.raw.a[0] + '/' + q.raw.a[1]) : q.type === 'text' ? q.raw.answer : null, f: q.type === 'frac' ? MG.H.R(q.raw.a) : null, mx: !!(q.raw && q.raw.mixed) }`);
      const good = i < n / 2;
      if (q.t === 'mc') await p.tap(`.ex-opt[data-o="${good ? q.r : (q.r + 1) % q.k}"]`);
      else if (q.t === 'frac') { const [a, b] = q.f, v = !good ? { n: 1, d: 997 } : b === 1 ? { w: a } : q.mx && a > b ? { w: Math.floor(a / b), n: a % b, d: b } : { n: a, d: b }; for (const k of ['w', 'n', 'd']) if (v[k] != null && await p.$(`[data-f="${k}"]`)) await p.fill(`[data-f="${k}"]`, String(v[k])); }
      else await p.fill('#ex-v', good ? String(q.v) : 'zzz999');
      if (i === 0) await shot(p, `wk-${tag}-exam-q1`);
      if (i === 1) {   // 12-13：重新整理接著寫、交卷確認快點兩下不交
        const s0 = await ev(p, 'const P = KidsExam._ui.paper; return JSON.stringify([P.i, P.qs.map(q => [q.id, q.opts]), P.ans])'); const acc = d => d.accept().catch(() => { }); p.on('dialog', acc); await p.reload(); await sleep(1500); p.off('dialog', acc);
        const s1 = await ev(p, 'for (let k = 0; k < 50 && !KidsExam._ui.paper; k++) await new Promise(r => setTimeout(r, 100)); const P = KidsExam._ui.paper; return P && JSON.stringify([P.i, P.qs.map(q => [q.id, q.opts]), P.ans])');
        check('EX ' + tag + ' 重新整理接著寫', s0 === s1, String(s1).slice(0, 80));
        await sleep(650); await p.tap('#ex-sub'); await p.tap('#ex-sub'); await shot(p, `wk-${tag}-exam-ask`); const a1 = await ev(p, `return { done: KidsExam._ui.paper.done, t: document.querySelector('#ex-msg').innerText }`); check('EX ' + tag + ' 交卷確認', !a1.done && /還有 \d+ 題沒寫：第 3、4/.test(a1.t), a1.t.slice(0, 40)); await p.tap('#ex-stay');
      }
      if (i < n - 1) await p.tap('#ex-next'); await sleep(40);
    }
    await sleep(650); await p.tap('#ex-sub'); await sleep(300);
    const R = await ev(p, `const P = KidsExam._ui.paper, t = document.querySelector('#ex-app').innerText, km = JSON.parse(localStorage.getItem('kids_mistakes') || '{}'), ke = JSON.parse(localStorage.getItem('ke_mistakes') || '{}'), ids = Object.keys(km).flatMap(s => Object.keys(km[s])).concat(Object.keys(ke));
      return { done: P.done, right: P.S.right, total: P.S.total, daily: /沒有算進今天的每日清單/.test(t), weak: document.querySelectorAll('.ex-wr a').length, miss: P.res.filter(r => !r.ok && !ids.includes(r.q.id)).length, dd: localStorage.getItem('kids_daily'), hs: document.documentElement.scrollWidth > innerWidth + 1 }`);
    await shot(p, `wk-${tag}-exam-result`);
    check('EX ' + tag + ' 段考複習交卷', R.done && R.total === n && n === 20 && R.right === 10 && R.daily && R.weak >= 1 && !R.miss && R.dd === null && !R.hs, JSON.stringify(R));
  });
  await c.close();
}

// AC：段考複習換帳號（12-13）：甲寫到一半 → 登出＝看不到、收著 → 甲再登入＝接得上 → 換乙（重新整理、返回鍵）＝看不到、乙的錯題本沒東西
async function acRun(w, h) {
  const { c, p } = await ctx(w, h, 'window.__REAL_LOGIN = 1;'), b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'); p.on('dialog', d => d.accept().catch(() => { }));
  const login = s => ev(p, `localStorage.setItem('kids_jwt', '${b64({ alg: 'x' })}.${b64({ sub: s, exp: Math.floor(Date.now() / 1000) + 864e4 })}.x'); return 1`), out = () => ev(p, 'KidsAuth.logout(); return 1');
  const st = async () => { await sleep(900); return ev(p, `for (let i = 0; i < 50 && document.querySelector('.ex-wait'); i++) await new Promise(r => setTimeout(r, 100)); const P = KidsExam._ui.paper; return { p: P ? JSON.stringify([P.qs.map(q => q.id), P.ans]) : '', pick: !!document.querySelector('#ex-go'), ss: !!sessionStorage.getItem('kids_exam_paper'), mk: localStorage.getItem('kids_mistakes') || '' }`); };
  const paper = async () => { await go(p, '/index.html?ac=1'); await ev(p, SEED('G5')); await login('kidA'); await go(p, '/exam.html', 1200); await p.tap('[data-k="geo:m1"]'); await p.tap('#ex-go'); await p.waitForSelector('.ex-q'); await p.tap('.ex-opt'); return st(); };
  await section('AC ' + w + 'x' + h, async () => {
    const a = await paper(); await go(p, '/account.html'); await out(); await go(p, '/exam.html'); const o = await st();
    check('AC 登出', a.p && !o.p && o.pick && o.ss, '看不到卷子、存檔收著 ' + JSON.stringify([!!o.p, o.pick, o.ss]));
    await login('kidA'); await p.reload(); const b = await st(); check('AC 同帳號再登入', b.p === a.p, '接得上');
    await go(p, '/account.html'); await out(); await login('kidB'); await go(p, '/exam.html'); const d = await st(); check('AC 換乙', !d.p && d.pick && !d.ss && !d.mk, JSON.stringify([!!d.p, d.pick, d.ss, d.mk]));
    await paper(); await go(p, '/account.html'); await out(); await login('kidB'); await p.goBack(); const e = await st(); check('AC 乙按返回鍵', !e.p && e.pick && !e.mk, JSON.stringify([!!e.p, e.pick, e.mk]));
  });
  await c.close();
}

(async () => {
  if (LOCAL) { await new Promise(r => srv.listen(+process.env.WK_PD || 0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port; }
  try { browser = await pw.webkit.launch(); } catch (e) { console.log('WebKit 開不起來（npx playwright install webkit？）：' + String(e.message).split('\n')[0]); process.exit(2); }
  console.log('WebKit ' + browser.version() + ' → ' + ORIGIN);
  const only = (process.env.WK_ONLY || '').split(',').filter(Boolean), want = k => !only.length || only.includes(k);
  for (const [w, h] of SIZES) { if (want('prod')) await prodRun(w, h); if (want('dn')) await dnRun(w, h); if (want('ex')) await exRun(w, h); }
  if (want('ac')) await acRun(820, 1180);
  await browser.close(); if (srv) srv.close();
  check('Z console', !errors.length, errors.length ? errors.slice(0, 8).join(' ｜ ') : '頁面錯誤 0');
  console.log('擋掉的請求：' + ([...blocked].join('、') || '無'));
  const bad = res.filter(r => !r.ok);
  console.log(`SUMMARY ${res.length - bad.length}/${res.length} passed${bad.length ? '；FAIL ' + bad.map(r => r.id).join('、') : ''}`);
  process.exit(bad.length ? 1 : 0);
})();
