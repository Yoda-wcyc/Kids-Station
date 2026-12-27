// test/home-browser.js — 新首頁＋科目四分頁（2026-12-02 新地圖第 1、2 階段）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連、不碰線上後端）。改自 test/parent-browser.js。
// 用法：node test/home-browser.js [網站資料夾，預設＝正本] [截圖資料夾，預設不存]；環境變數 HB_PS／HB_PD 換 port
//   1. 首頁 4 個大按鈕：🎯 今天要做的（登入）、📸 拍照批改（PHOTO_ON 關＝藏著）、📕 我的錯題本、📚 全部科目；角落 🎮 遊樂園、🎨 換風格、👪 家長區；舊 9 張科目卡、9 格分頁列都沒了；右上 ⭐＝答對 2 次的題數
//   2. 舊網址轉址（MAPPING.md §0 逐條）＋不變的舊路由照樣開
//   3. 各科四分頁：預設「練」、只列有內容的單元、每日快算在練最上面、總複習在冊層級；📕 這科錯題
//   4. 從分頁點活動：iframe 帶 ?tab=<模式>、← 回原分頁；#mistakes/go 一鍵開始英文錯題
//   5. 375／820／1180 三種寬度：沒有左右捲動、觸控目標 ≥ 44px；全程 0 個 JS 錯誤
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), SHOTS = process.argv[3] ? path.resolve(process.argv[3]) : '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PS = +process.env.HB_PS || 0, PD = +process.env.HB_PD || 0;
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
async function ready() { for (let i = 0; i < 80 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(400); }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(450); await ready(); }
async function hash(h) { await ev(`location.hash = ${JSON.stringify(h)}; return 1`); await sleep(350); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function shot(name) { if (!SHOTS) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); log.push('📸 ' + name + '.png'); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 }); await sleep(300); }
// 假登入（帳號 K001）；⭐：地理 2 題答對 2 次（1 題 1 次不算）＋乘法 1 題 → 3
const jwt = sub => 'eyJhbGciOiJub25lIn0.' + Buffer.from(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + 90 * 864e2 })).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.x';
const SEED = `localStorage.clear(); localStorage.setItem('kids_jwt', ${JSON.stringify(jwt('K001'))}); localStorage.setItem('kids_member', JSON.stringify({ email: 'parent@example.com', pub_id: 'K001', child_nickname: '小禾', exp: ${Math.floor(Date.now() / 1000) + 90 * 864e2} }));
  localStorage.setItem('kids_island_ui', JSON.stringify({ tour: 1 })); localStorage.setItem('kids_geo_q', JSON.stringify({ 'm1-p01': 2, 'm1-p02': 2, 'm1-p03': 1 })); localStorage.setItem('kids_mx_ok', JSON.stringify({ '123x45': 2 }));
  const E = new KE.Engine({ words: DATA_WORDS, phrases: DATA_PHRASES, roots: DATA_ROOTS, grammar: DATA_GRAMMAR, patterns: DATA_PATTERNS, textbook: DATA_TEXTBOOK }), id = E.meta.find(m => m.type !== 'speak').id;
  localStorage.setItem('ke_mistakes', JSON.stringify({ [id]: { c: 0, w: 1, t: Date.now(), u: Date.now() } })); return id`;
const HOOK = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;
const VIEW = `return { h: location.hash, path: location.pathname, home: !document.getElementById('home').hidden, all: document.body.classList.contains('home-page'), subj: !document.getElementById('subject').hidden, app: !document.getElementById('app').hidden,
  tab: (document.querySelector('.tab4.on') || {}).dataset ? document.querySelector('.tab4.on').dataset.tab4 : '', frame: (document.querySelector('#subject iframe') || {}).getAttribute ? document.querySelector('#subject iframe').getAttribute('src') : '',
  back: (document.querySelector('.frame-top a') || {}).getAttribute ? document.querySelector('.frame-top a').getAttribute('href') : '', t: document.getElementById('nb-t').textContent }`;
// 看得到的可以點的東西（連結、按鈕、summary）都要 ≥ 44px；sel＝只看這一區
const TOUCH = sel => `const bad = []; document.querySelectorAll(${JSON.stringify(sel)}).forEach(root => root.querySelectorAll('a[href],button,summary').forEach(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'inline' && e.closest('p')) return; if (r.height < 44 || r.width < 44) bad.push((e.id || e.className || e.tagName) + ':' + (e.textContent || '').trim().slice(0, 14) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); })); return bad`;
const noScroll = () => ev(`return document.documentElement.scrollWidth <= innerWidth + 1`);

async function run() {
  await size(1180, 820);
  await go('/index.html'); const enId = await ev(SEED); await go('/index.html#home'); await ev(HOOK); await sleep(1200);

  // ---- 1. 首頁 4 個大按鈕＋角落＋「我」 ----
  const h = await ev(`const v = id => { const e = document.getElementById(id); return !!e && !e.hidden && !!e.getBoundingClientRect().height; };
    return { today: v('assist') && !!document.querySelector('#assist .td-title') && !!document.getElementById('td-next'), photoDom: !!document.getElementById('ht-photo'), photo: v('ht-photo'), mk: v('ht-mistakes') && document.getElementById('ht-mistakes').getAttribute('href'), all: v('ht-all') && document.getElementById('ht-all').getAttribute('href'),
      park: v('hc-park'), parent: v('hs-parent') && document.getElementById('hs-parent').getAttribute('href'), theme: v('hs-theme') && document.getElementById('hs-theme').getAttribute('href'), old: document.querySelectorAll('.tile.hs-c, .stabs, .stab').length, star: document.getElementById('me-star').textContent, island: getComputedStyle(document.getElementById('island')).display }`);
  assert(h.today && h.photoDom && !h.photo && h.mk === 'mistakes.html' && h.all === '#island/g5' && h.park && h.parent === '#parent' && h.theme === '#theme' && !h.old && h.island === 'none', '首頁：🎯 今天要做的（接著做）、📸 藏著（PHOTO_ON 關）、📕 錯題本、📚 全部科目、🎮 遊樂園、🎨 換風格、👪 家長區；沒有舊科目卡／分頁列；學習島不在首頁 ' + JSON.stringify(h));
  assert(h.star === '⭐ 3', '右上「我」⭐＝答對 2 次的題數 ' + h.star);
  const park = await ev(`document.querySelector('#hc-park summary').click(); await new Promise(r => setTimeout(r, 50)); return [...document.querySelectorAll('#hc-park .park-in a')].map(a => a.getAttribute('href'))`);
  assert(park.includes('game/hero-island/') && park.includes('game/hero-world/') && park.includes('game/kids-town/') && park.includes('#s/game/scratch-td'), '🎮 遊樂園：勇者島、方塊世界、小朋友鎮、Scratch 塔防 ' + JSON.stringify(park));
  await ev(`document.getElementById('hc-park').open = false; return 1`);
  // 英文單字／句型／片語的「去練」：直接進第 1 題
  for (const x of ['words', 'patterns', 'phrases']) { await go('/index.html#home'); await ev(HOOK); await ev(`location.hash = '#learn/${x}/go'; return 1`); await sleep(900); assert(await ev(`return location.hash === '#quiz' && /第 1 \\/ \\d+ 題/.test(document.getElementById('app').textContent)`), '去練 ' + x + '：直接第 1 題');
    await ev(`document.querySelector('#app .top [data-go]').click(); return 1`); assert(await ev(`return location.hash`) === '#home', '去練 ' + x + '：左上箭頭回首頁'); }
  // #learn/words/go/<主題>：只出這個主題（記到 words:<主題>）；沒有的主題照原本的挑法
  for (const t of ['color', 'nope']) {
    await go('/index.html#home'); await ev(HOOK); await ev(`location.hash = '#learn/words/go/${t}'; return 1`); await sleep(900);
    const g = await ev(`const id = document.querySelector('.qcard').dataset.qid.split(':')[1], w = DATA_WORDS.find(w => KE.wordKey(w) === id); return [location.hash, w && w.tags[0]]`);
    assert(g[0] === '#quiz' && g[1] && (t === 'nope' || g[1] === t), '去練單字主題 ' + t + ' → ' + g);
  }
  await ev(`location.hash = '#learn/words'; return 1`); await sleep(300); await ev(`document.getElementById('pw').click(); return 1`); await sleep(300);
  assert(await ev(`return document.querySelector('#app .top [data-go]').dataset.go`) === '#practice', '從單字卡頁自己進去：箭頭照舊回練習設定');
  // 數學記得上次那一冊：開六上單元 → 回清單還是六上
  await go('/index.html#s/math/g6a2/practice'); await ev(`location.hash = '#s/math/practice'; return 1`); await sleep(500);
  const bk = await ev(`return [...document.querySelectorAll('.book[open]')].map(d => d.dataset.g).join() + '|' + document.querySelector('.bk-jump .primary').textContent`); assert(bk === '📗 六上|六上', '數學回清單停在六上 ' + bk);
  await ev(`const s = JSON.parse(localStorage.getItem('ke_settings')); delete s.mbook; localStorage.setItem('ke_settings', JSON.stringify(s)); return 1`); await go('/index.html#home'); await ev(HOOK); await sleep(300);
  await shot('home-landscape');
  // 12-04 Yoda：遊樂園只放五六年級島 → 主年級國一的首頁沒有 🎮 入口；換回五六年級又出現
  const pk = await ev(`const has = () => !!document.getElementById('hc-park') && !!document.getElementById('hs-parent'); KidsGrades.setMain('J1'); await new Promise(r => setTimeout(r, 100)); const j1 = [KidsGrades.mainIsland(), !document.getElementById('hc-park'), !!document.getElementById('hs-parent')]; KidsGrades.setMain('G5'); location.hash = '#home'; await new Promise(r => setTimeout(r, 300)); return { j1, g5: has() }`);
  assert(pk.j1[0] === 'g7' && pk.j1[1] && pk.j1[2] && pk.g5, '主年級國一：首頁沒有 🎮 遊樂園（👪 家長區還在）；換回五六年級又出現 ' + JSON.stringify(pk));

  // ---- 2. 舊網址轉址（MAPPING.md §0）＋不變的舊路由 ----
  const RD = [['#en', '#s/english/learn'], ['#learn', '#s/english/learn'], ['#tb', '#s/english/learn'], ['#s/chinese', '#s/chinese/practice'], ['#s/math', '#s/math/practice'], ['#s/english', '#s/english/practice'],
    ['#s/social', '#s/social/practice'], ['#s/science', '#s/science/practice'], ['#s/geo', '#s/geo/practice'], ['#s/history', '#s/history/learn'], ['#s/game', '#home'], ['#s/nope', '#home'], ['#s/math/nope', '#s/math/practice']];
  for (const [a, b] of RD) { await hash(a); const v = await ev(VIEW); assert(v.h === b && (b === '#home' ? v.home : v.subj && v.tab === b.split('/')[2]), `轉址 ${a} → ${b} ` + JSON.stringify(v)); }
  await hash('#s/ai'); await ready(); assert(/\/ailab\/index\.html$/.test(await ev('return location.pathname')), '轉址 #s/ai → ailab/index.html（AI 小課堂併進實驗室）');
  await go('/index.html#s/ai/learn'); assert(/\/ailab\/index\.html$/.test(await ev('return location.pathname')), '轉址 #s/ai/learn → ailab/index.html');
  await go('/index.html#home'); await ev(HOOK);
  const KEEP = [['#learn/words', v => v.app], ['#learn/phrases', v => v.app], ['#practice', v => v.app], ['#tb/hanlin-5-u1/practice', v => v.app], ['#parent', v => v.app], ['#mistakes', v => v.app],
    ['#island/g5', v => v.all && !v.home && !v.subj && v.t === '🌴 五六年級島'], ['#s/math/fraction', v => v.frame === 'math/fraction.html' && v.back === '#s/math/practice'], ['#s/social/mistakes', v => v.tab === 'mistakes'], ['#s/social/mistakes-u2', v => v.tab === 'mistakes'],
    ['#s/social/review', v => v.frame === 'mindmap/social.html?review=1'], ['#s/math/mistakes-go', v => /^math\//.test(v.frame)], ['#s/geo/history', v => v.frame === 'geo/history.html'], ['#s/ai/hallucinate', v => v.frame === 'ai/hallucinate.html' && v.back === 'ailab/index.html'],
    ['#s/ai/mistakes', v => v.subj && !v.tab], ['#s/game/scratch-td', v => v.frame === 'game/scratch-td/web/index.html'], ['#s/math/paper-mk', v => v.frame === 'math/paper.html?mistakes=1'], ['#s/math/anim-a', v => v.frame === 'math/anim.html?id=A']];
  for (const [a, f] of KEEP) { await hash(a); const v = await ev(VIEW); assert(v.h === a && f(v), `舊路由不變 ${a} ` + JSON.stringify(v)); }
  for (const a of ['#all', '#island', '#island/zz']) { await hash(a); const v = await ev(VIEW); assert(v.h === '#island/g5' && v.all, `12-04 ${a} → 目前所在的島 #island/g5 ` + JSON.stringify(v)); }
  const tbOk = await ev(`location.hash = '#tb/hanlin-5-u1/practice'; await new Promise(r => setTimeout(r, 300)); return { on: (document.querySelector('.tb-tab.on') || {}).textContent, back: document.querySelector('#app .top [data-go]').dataset.go }`);
  assert(/練習/.test(tbOk.on) && tbOk.back === '#s/english/practice', '課本單元直接開在練習，← 回英文・練 ' + JSON.stringify(tbOk));

  // ---- 3. 各科四分頁 ----
  for (const k of ['chinese', 'math', 'english', 'social', 'science', 'geo', 'history']) {
    for (const t of ['learn', 'practice', 'test', 'mistakes']) {
      await hash(`#s/${k}/${t}`);
      const v = await ev(`const units = [...document.querySelectorAll('#tab-body .unit')]; return { tab: document.querySelector('.tab4.on').dataset.tab4, n: document.querySelectorAll('.tab4').length, emptyUnit: units.filter(u => !u.querySelector('.act')).length, acts: document.querySelectorAll('#tab-body .act').length, empty: !!document.getElementById('tab-empty'), body: document.getElementById('tab-body').textContent.length }`);
      assert(v.tab === t && v.n === 4 && !v.emptyUnit && (v.acts || v.empty || t === 'mistakes') && v.body > 10, `${k}・${t}：四分頁、沒有空單元 ` + JSON.stringify(v));
    }
  }
  await hash('#s/math/practice');
  const m = await ev(`const h2 = [...document.querySelectorAll('#tab-body > .gradeh, #tab-body > details > summary')].map(x => x.textContent); return { first: h2[0], acts: [...document.querySelectorAll('#tab-body > .acts')][0].textContent, books: h2.filter(x => /📗/.test(x)), g5a: [...document.querySelectorAll('details.book')][0].querySelectorAll('.unit').length, g7open: [...document.querySelectorAll('details.book[open] summary')].some(x => /七/.test(x.textContent)) }`);
  // 12-04 三座年級島：五六年級島只列五上～六下，國一冊在國一島（下面「考」分頁另驗）
  assert(/每日快算/.test(m.first) && /乘法快算/.test(m.acts) && /天平/.test(m.acts) && m.books.length === 4 && m.books.every(b => !/七/.test(b)) && !m.g7open && m.g5a === 10, '數學・練：🧮 每日快算（乘法、天平）在最上面；五上十個單元都有「練」（12-06d 整冊）；五六年級島不列國一冊 ' + JSON.stringify(m));
  await shot('subject-math-landscape');
  await hash('#s/math/test');
  const BOOKS = `return [...document.querySelectorAll('details.book')].map(d => [d.querySelector('summary').textContent, [...d.querySelectorAll(':scope > .acts .act')].map(a => a.textContent).join('|')])`;
  const mt = await ev(BOOKS);
  assert(mt.length === 4 && mt.every(([, a]) => /總複習/.test(a)) && mt.every(([b]) => !/七/.test(b)), '數學・考：總複習在冊的那一層（五上〔12-06d 整冊〕、五下、六上、六下）；五六年級島不列國一冊 ' + JSON.stringify(mt));
  await hash('#island/g7'); await hash('#s/math/test');   // 國一冊在國一島
  const m7 = await ev(BOOKS);
  // 五年級主年級看國一島：七上拆成「單元一～三（先修推薦）」＋「單元四之後」，總複習掛在後者
  assert(m7.length && m7.every(([b]) => /七[上下]/.test(b)) && m7.some(([, a]) => /七上總複習/.test(a)) && m7.some(([, a]) => /七下總複習/.test(a)), '數學・考（國一島）：七上、七下總複習在冊的那一層、不列五六年級冊 ' + JSON.stringify(m7));
  await hash('#island/g5');   // 換回五六年級島，後面的測試照五年級
  await hash('#s/social/practice');
  const so = await ev(`const u = document.querySelector('#tab-body details[open] .unit'); return [...u.querySelectorAll('.act')].map(a => a.textContent.trim())`);
  assert(so.length === 6 && /背架構/.test(so[0]) && /考考自己/.test(so[1]), '社會・練：背架構、考考自己、練習題、素養題組、互動圖題、閃卡 ' + JSON.stringify(so));
  await hash('#s/english/mistakes');
  const em = await ev(`return { go: document.getElementById('en-mk-go').getAttribute('href'), txt: document.getElementById('en-mk-go').textContent, n: document.querySelector('.tab4[data-tab4="mistakes"] .n') && document.querySelector('.tab4[data-tab4="mistakes"] .n').textContent }`);
  assert(em.go === '#mistakes/go' && /1 題/.test(em.txt) && em.n === '1', '英文・📕 這科錯題：開始重練 → #mistakes/go ' + JSON.stringify(em));

  // ---- 4. 從分頁點活動：直接開在那個模式；← 回原分頁 ----
  const DIRECT = [['#s/math/practice', 'a[href="#s/math/fraction/practice"]', 'math/fraction.html?tab=practice', '#s/math/practice'], ['#s/math/learn', 'a[href="#s/math/g5a7/learn"]', 'math/grade.html?u=g5a7&tab=learn', '#s/math/learn'],
    ['#s/math/test', 'a[href="#s/math/g5br/test"]', 'math/grade.html?r=g5b&tab=test', '#s/math/test'], ['#s/math/practice', 'a[href="#s/math/short-division-word/practice"]', 'math/short-division.html?tab=word', '#s/math/practice'],
    ['#s/math/practice', 'a[href="#s/math/multiply/challenge"]', 'math/multiply.html?tab=challenge', '#s/math/practice'], ['#s/social/practice', 'a[href="#s/social/u1/arch"]', 'mindmap/social.html?u=u1&tab=arch', '#s/social/practice'],
    ['#s/science/test', 'a[href="#s/science/n1/exam"]', 'mindmap/science.html?u=n1&tab=exam', '#s/science/test'], ['#s/geo/practice', 'a[href="#s/geo/m1/practice"]', 'geo/unit.html?u=m1&tab=practice', '#s/geo/practice'],
    ['#s/chinese/learn', 'a[href="#s/chinese/idioms/learn"]', 'chinese/idioms/idioms.html?tab=learn', '#s/chinese/learn'], ['#s/history/learn', 'a[href="#s/history/map/learn"]', 'geo/history.html?tab=learn', '#s/history/learn']];
  for (const [from, sel, src, back] of DIRECT) {
    await hash(from); await ev(`document.querySelector(${JSON.stringify(sel)}).click(); return 1`); await sleep(400);
    const v = await ev(VIEW); assert(v.frame === src && v.back === back, `${from} 點 ${sel} → iframe ${src}、← ${back} ` + JSON.stringify(v));
  }
  await hash('#s/math/practice'); await ev(`document.querySelector('a[href="#s/math/fraction/practice"]').click(); return 1`); await sleep(1500);
  const inF = await ev(`const d = document.querySelector('#subject iframe').contentDocument; const on = d.querySelector('[aria-selected="true"], .on, .tab.on'); return on ? on.textContent.trim().slice(0, 20) : d.body.textContent.slice(0, 40)`);
  assert(/練習/.test(inF), '分數比較大小在 iframe 裡直接開在 ✏️ 練習 ' + inF);
  // 異分母「🧭 加還是減？」直達：帶 ?tab=word 只切模式、停在開始畫面（沒開始一輪＝沒扣練習額度），按開始才開
  await hash('#s/math/practice'); await ev(`window.__sa = 0; document.querySelector('a[href="#s/math/fracadd/word"]').click(); return 1`); await sleep(1500);
  const fw = await ev(`const f = document.querySelector('#subject iframe'), w = f.contentWindow, d = f.contentDocument; if (w.KidsAuth) { w.KidsAuth.requireLogin = () => true; w.KidsAuth.startActivity = () => (window.__sa++, true); }
    const vis = id => !d.getElementById(id).hidden; const r = { src: f.getAttribute('src'), back: document.querySelector('.frame-top a').getAttribute('href'), home: vis('home'), play: vis('play'), R: !!w.FAPage.R(), btns: [...d.querySelectorAll('#home button')].filter(b => !b.hidden).map(b => b.id), sa0: window.__sa };
    d.getElementById('go-word').click(); r.sa1 = window.__sa; r.word = !!(w.FAPage.R() && w.FAPage.R().word); r.play1 = vis('play'); return r`);
  assert(fw.src === 'math/fracadd.html?tab=word' && fw.back === '#s/math/practice' && fw.home && !fw.play && !fw.R && fw.sa0 === 0 && fw.btns.join() === 'go-word' && fw.sa1 === 1 && fw.word && fw.play1,
    '數學・練：🧭 異分母加減：加還是減？ → fracadd.html?tab=word，停在開始畫面只留 🧭 開始鈕、沒開一輪也沒扣額度；按開始才開一輪（扣 1 次） ' + JSON.stringify(fw));
  // 成語單元卡：「練」只有素養閱讀鈕、「考」只有單元測驗鈕
  for (const [tab, want, no] of [['practice', /📖/, /單元測驗/], ['test', /單元測驗/, /📖/]]) {
    await hash(`#s/chinese/${tab}`); await ev(`document.querySelector('a[href="#s/chinese/idioms/${tab}"]').click(); return 1`); await sleep(1500);
    const { cy, nu } = await ev(`const f = document.querySelector('#subject iframe'), d = f.contentDocument, w = f.contentWindow; return { nu: Math.ceil(w.DATA_CY_CATALOG.idioms.length / w.ZhIdiom.UNIT), cy: [...d.querySelectorAll('.cy-unit')].map(u => [...u.querySelectorAll('.btn')].map(b => b.textContent).join('|')) }`);   // 單元數跟成語目錄走（每 UNIT 個一單元）
    assert(cy.length === nu && cy.every(t => want.test(t) && !no.test(t)), `國語・${tab === 'practice' ? '練' : '考'}：成語單元卡只顯示${tab === 'practice' ? '素養閱讀' : '單元測驗'}鈕（${cy.length}／${nu} 單元） ` + JSON.stringify(cy.slice(0, 2)));
  }
  await hash('#home'); await hash('#mistakes/go'); await sleep(300);
  const mg = await ev(`return { h: location.hash, q: !!document.querySelector('#app .choices, #app .opts, #app [data-ans], #app input, #app .q') }`);
  assert(mg.h === '#quiz', '#mistakes/go：一鍵直接開始英文錯題 ' + JSON.stringify(mg));
  await ev(`history.back(); return 1`); await sleep(400);
  assert(await ev(`return location.hash`) === '#mistakes', '#mistakes/go 練到一半按上一頁回英文錯題清單（不會又自動開始）');

  // ---- 5. 三種寬度：不左右捲動、觸控目標 ≥ 44px ----
  for (const [w, hh, nm] of [[375, 812, 'phone'], [820, 1180, 'portrait'], [1180, 820, 'landscape']]) {
    await size(w, hh);
    for (const hsh of ['#home', '#island/g5', '#s/math/practice', '#s/english/learn', '#s/social/mistakes']) {
      await hash(hsh); await sleep(250);
      assert(await noScroll(), `${w}×${hh} ${hsh} 沒有左右捲動`);
      const bad = await ev(TOUCH('#subjects .subj-in, #home, #all-row, #subject .tabs4, #subject #tab-body > .acts, #subject .unit, #subject .today-strip, #subject .mk-top'));
      assert(!bad.length, `${w}×${hh} ${hsh} 觸控目標都 ≥ 44px ` + JSON.stringify(bad));
    }
    if (nm !== 'landscape') {   // 今日清單項目名（國一英文、國一數學）不斷行、不溢出（JC-W：assistant-ui.js 寫死 72px，index.html 蓋成 4.3em＋nowrap）
      await hash('#home'); await sleep(300);
      const tn = await ev(`const e = document.querySelector('#assist .td-n'); if (!e) return null; const keep = e.textContent, out = ['國一英文', '國一數學', '國二國文'].map(t => { e.textContent = t; const r = e.getBoundingClientRect(), lh = parseFloat(getComputedStyle(e).fontSize) * 1.7; return r.height <= lh && e.scrollWidth <= e.clientWidth + 1; }); e.textContent = keep; return out`);
      assert(tn && tn.every(Boolean), `${w}×${hh} 今日清單「國一英文」等四字項目名一行放得下 ` + JSON.stringify(tn));
    }
    if (nm === 'portrait') { await hash('#home'); await sleep(300); await shot('home-portrait'); await hash('#s/math/practice'); await sleep(300); await shot('subject-math-portrait'); }
  }
}

(async () => {
  await new Promise(r => srv.listen(PS, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'hb-chrome-'));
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
    console.log(log.join('\n') + '\nPASS home-browser');
  } catch (e) {
    code = 1; console.log(log.join('\n')); console.error('FAIL', e.message, '\n', errors.join('\n'));
  } finally {
    try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); /* Windows：kill() 只關主程序，headless 子程序會殘留 → taskkill /T 關整棵樹 */ srv.close();
    await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    process.exit(code);
  }
})();
