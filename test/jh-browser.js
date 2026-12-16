// test/jh-browser.js — 國中國文頁面 headless Chrome 實測（CDP；本機靜態伺服器；JH_CHINESE_SPEC §7-3 #6；JC-0）
// 範例課〈論語選〉（hl-g7a-u4）：學（全文、看注釋、看白話、公版註明逐字）；國二行內注釋（12-04g，〈五柳先生傳〉國二 vs 國一）→ 練（一輪 15 題全對 → kids_jh_zh best 100）→ 考（交卷前不顯示對錯、交卷後記分）。
// 家長貼上流程用 hl-g7a-u2（wuxin）：不管 repo 裡有沒有這課的資料檔，伺服器一律回一份「測試用假資料」（自編字詞、pd:false，不寫進 repo）；
//   貼上的課文是測試現場亂數產生的假課文（不是任何真的課文）。著作權固定文字逐字比對；貼上要家長密碼；存進 kids_jh_zh_text；
//   解鎖對照課文練習；答錯一題 → 錯題只有固定字樣、其他 key 找不到假課文的任何 8 字片段；刪除 → key 消失、練習鎖回去。
// iPad 直放 820×1180、橫放 1180×820、手機 375 寬：不左右捲、按鈕 ≥ 44px。全程 JS 例外 0。
// 用法：node test/jh-browser.js；JC_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const SITE = path.resolve(__dirname, '..'), OUT = process.env.JC_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = +process.env.JC_PD || 0; let ORIGIN = 'http://127.0.0.1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
// 測試用假資料（不進 repo）：自編的詞與題目
const rnd = (n, s) => { let a = s, o = ''; for (let i = 0; i < n; i++) { a = (a * 1103515245 + 12345) % 2147483648; o += String.fromCharCode(0x4e00 + a % 0x4000); } return o; };
const VOC = [['甲乙', '第一個測試詞。', '丙'], ['丁戊', '第二個測試詞。', '己'], ['庚辛', '第三個測試詞。', ''], ['壬癸', '第四個測試詞。', '子'], ['丑寅', '第五個測試詞。', '']];
const FAKE_T = 'JC.text(' + JSON.stringify({ id: 'wuxin', title: '無心的錯誤', author: '測試作者', era: '現代', life: '測試', wy: 'bai', pd: false, pdWhy: '測試用假資料',
  vocab: VOC.map(v => Object.assign({ w: v[0], d: v[1] }, v[2] ? { bad: v[2] } : {})), guide: { tips: ['測試提示'], structure: ['測試結構'], prompts: ['測試題目'], check: ['測試檢查'] },
  q: [{ id: 'k1', q: '測試題：下列何者正確？', o: ['正確選項', '錯誤選項一', '錯誤選項二', '錯誤選項三'], a: 0, ex: '測試解析' }] }) + ');';
const SEED = Date.now() % 100000 + 7;
let CLOSE = false;   // 12-04 四冊全開，沒有真的「還沒開放」冊 → CLOSE 時 catalog.js 回傳把七下、八下改 ready:false（不改檔案）
const FAKE_P = [0, 1, 2, 3, 4, 5].map(i => rnd(10, SEED + i) + (i < 4 ? VOC[i][0] : '') + rnd(18, SEED * 3 + i) + '。').join('\n');
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, ORIGIN); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (p === '/chinese/jh/data/t/wuxin.js') { res.writeHead(200, { 'Content-Type': TYPES['.js'] }); return res.end(FAKE_T); }
    if (e || p === '/chinese/jh/data/t/xiaye.js') { res.writeHead(404); return res.end('404'); }   // xiaye（hl-g7a-u1）假裝沒資料檔：60 課都有檔了，「製作中」那步只能靠這樣測
    if (CLOSE && p === '/chinese/jh/data/catalog.js') b = Buffer.from(String(b).replace(/(name: '(?:七下|八下)', ready: )true/g, '$1false'));
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b);
  });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); await sleep(300); for (let i = 0; i < 60 && (await ev('return document.readyState')) !== 'complete'; i++) await sleep(100); await sleep(350); await ev(LOGIN); }
async function size(w, h) { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await sleep(150); }
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); }
const assert = (c, m) => { if (!c) throw new Error(m); log.push('ok ' + m); };
async function tap(x, y) { for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x: Math.round(x), y: Math.round(y), button: 'left', clickCount: 1 }); await sleep(60); }
async function press(sel) { const c = await ev(`const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`); if (!c) throw new Error('no ' + sel); await tap(c[0], c[1]); }
const LOGIN = `if (window.KidsAuth) { KidsAuth.requireLogin = () => true; KidsAuth.startActivity = () => true; } return 1`;
const LAYOUT = `const bad = []; document.querySelectorAll('button, .btn').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && r.height < 43.5) bad.push((b.textContent || '').trim().slice(0, 12) + ' ' + Math.round(r.height)); });
  return { sw: document.documentElement.scrollWidth, iw: innerWidth, bad };`;
async function layout(tag) { const r = await ev(LAYOUT); assert(r.sw <= r.iw + 1 && !r.bad.length, tag + '：不左右捲、按鈕 ≥ 44px ' + JSON.stringify(r)); }
// 照正解（或故意答錯）把這一輪全部答完：點畫面上的選項按鈕
async function answerAll(wrong) {
  const n = await ev('return JCPage.state().items.length');
  for (let i = 0; i < n; i++) {
    const it = await ev(`const it = JCPage.state().items[${i}]; return { order: it.mc.type === 'order', a: it.mc.a, n: it.mc.type === 'order' ? it.mc.items.length : 0, pool: it.st ? it.st.pool : null }`);
    if (it.order) { const ord = wrong ? it.pool.slice() : [...Array(it.n).keys()]; for (const k of ord) await press(`#jq${i} [data-qk="oPick"][data-v="${k}"]`); await press(`#jq${i} [data-qk="oCheck"]`); }
    else await press(`#jq${i} [data-pick="${wrong ? (it.a + 1) % 4 : it.a}"]`);
  }
}

// 國二行內注釋（12-04g）：〈五柳先生傳〉是共用課——國二單元 kh-g8a-u4 注釋標在課文裡（移上去／點一下／Tab 看小卡），國一單元 hl-g7b-u7 照舊「看注釋」
async function hover(x, y) { await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(x), y: Math.round(y) }); await sleep(80); }
async function touch(x, y) { await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: Math.round(x), y: Math.round(y) }] }); await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(150); }
const ntAt = k => ev(`const e = document.querySelectorAll('#art .jc-nt')[${k}]; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]`);
const TIP = `const e = document.getElementById('jc-tip'); if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, txt: e.textContent, html: e.innerHTML, iw: document.documentElement.clientWidth, ih: innerHeight, open: document.querySelectorAll('.jc-nt[aria-expanded="true"][aria-describedby="jc-tip"]').length }`;
const inView = p => p && p.l >= 0 && p.r <= p.iw && p.t >= 0 && p.b <= p.ih && p.open === 1;
async function inlineNotes() {
  await size(1180, 820); await go('/chinese/jh/jh.html?u=kh-g8a-u4');
  const I = await ev(`const t = JCPage.text(); let want = 0; t.body.forEach((p, i) => want += JC.marks(t, i).length); const ns = [...document.querySelectorAll('#art .jc-nt')];
    return { n: ns.length, want, notes: t.notes.filter(n => n.p).length, btn: !!document.querySelector('[data-j="notes"]'), list: document.querySelectorAll('.jc-notes').length, bh: !!document.querySelector('[data-j="bh"]'),
      a11y: ns.every(e => e.tabIndex === 0 && e.getAttribute('role') === 'button'), same: [...document.querySelectorAll('#art .jc-par p')].map(p => p.textContent).join('') === t.body.join(''), first: ns[0].textContent }`);
  assert(I.n === I.want && I.n >= I.notes && !I.btn && !I.list && I.bh && I.a11y && I.same, '國二〈五柳先生傳〉：行內標註數＝應標數、不少於段落注釋數、沒有看注釋按鈕和段下列表、看白話還在、可 Tab、課文字一字不差 ' + JSON.stringify(I));
  // 桌機：移上去顯示、移開關；點一下釘住、移開還在、點別處關
  let c = await ntAt(0); await hover(c[0], c[1]); let p = await ev(TIP);
  assert(inView(p) && p.txt.indexOf(I.first) === 0 && /：/.test(p.txt), '桌機滑鼠移上去 → 小卡（字詞：意思）在畫面內 ' + JSON.stringify(p));
  await shot('1180x820-g8-inline-hover.png');
  await hover(5, 5); assert(!(await ev(TIP)), '滑鼠移開 → 小卡關');
  await hover(c[0], c[1]); await tap(c[0], c[1]); await hover(5, 5); assert(inView(await ev(TIP)), '點一下釘住 → 滑鼠移開還在');
  await tap(5, 300); assert(!(await ev(TIP)), '點別處 → 小卡關');
  // 鍵盤：聚焦顯示、Esc 關
  await ev(`document.querySelectorAll('#art .jc-nt')[1].focus(); return 1`); assert(inView(await ev(TIP)), 'Tab 聚焦 → 小卡');
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sleep(80);
  assert(!(await ev(TIP)), 'Esc → 小卡關');
  // 12-04j：被長詞整個包住、沒另標的單字併進長詞卡（簞 →「簞瓢屢空」）；國文小卡沒有 🔊、點了不念
  await ev(`window.__said = []; if (window.speechSynthesis) speechSynthesis.speak = u => __said.push(u.text); return 1`);
  const kb = await ev(`return [...document.querySelectorAll('#art .jc-nt')].findIndex(e => e.textContent === '簞瓢屢空')`);
  c = await ntAt(kb); await tap(c[0], c[1]); p = await ev(TIP);
  const S = await ev(`const e = document.getElementById('jc-tip'); return { sub: [...e.querySelectorAll('.jc-sub')].map(x => x.textContent), say: !!e.querySelector('.jc-say') || /🔊/.test(e.textContent), said: __said.length }`);
  assert(kb >= 0 && inView(p) && p.txt.indexOf('簞瓢屢空') === 0 && S.sub.some(x => /^・簞[ㄅ-ㄩˊˇˋ˙]*：/.test(x)) && !S.say && !S.said, '長詞卡下面列被包住的單字、沒有 🔊、點了不念 ' + JSON.stringify(S));
  await shot('1180x820-g8-inline-sub.png');
  await tap(5, 300);
  // 375 手機：點一下開、再點一下關、點別處關；最靠右的字詞小卡也不出畫面
  await size(375, 812); await go('/chinese/jh/jh.html?u=kh-g8a-u4'); await layout('375 國二行內注釋');
  c = await ntAt(0); await touch(c[0], c[1]); p = await ev(TIP); assert(inView(p), '375 點一下 → 小卡在畫面內 ' + JSON.stringify(p));
  await shot('375x812-g8-inline-tap.png');
  await touch(c[0], c[1]); assert(!(await ev(TIP)), '375 再點一下 → 關');
  await touch(c[0], c[1]); const h2 = await ev(`const r = document.querySelector('#art h2').getBoundingClientRect(); return [r.left + 10, r.top + r.height / 2]`); await touch(h2[0], h2[1]); assert(!(await ev(TIP)), '375 點別處（課名）→ 關');
  const k = await ev(`let b = 0, x = -1; document.querySelectorAll('#art .jc-nt').forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.right > x && e.getClientRects().length === 1) { x = r.right; b = i; } }); return b`);
  c = await ntAt(k); await touch(c[0], c[1]); p = await ev(TIP); assert(inView(p) && p.r <= p.iw - 7, '375 最靠右的字詞：小卡夾在畫面內 ' + JSON.stringify(p));
  await shot('375x812-g8-inline-right-edge.png');
  // 字詞含 < 之類：照字顯示、不變成標籤（先 esc 再插標記）
  await ev(`const t = JCPage.text(); t.body[0] = '<img src=x id=xss onerror="window.__x=1">' + t.body[0]; t.vocab.push({ w: '<img', d: '<b id=xb>壞</b>&amp;' }); return 1`);
  await press('[data-j="tab"][data-v="learn"]'); await sleep(150);
  const X = await ev(`const m = [...document.querySelectorAll('#art .jc-nt')].filter(e => e.textContent === '<img')[0]; if (m) m.focus(); const tp = document.getElementById('jc-tip');
    return { img: !!document.getElementById('xss') || !!document.querySelector('#art img'), fired: !!window.__x, mark: !!m, b: !!document.getElementById('xb'), tip: tp && tp.textContent, p1: document.querySelector('#par1 p').textContent.slice(0, 12) }`);
  assert(!X.img && !X.fired && X.mark && !X.b && X.tip === '<img：<b id=xb>壞</b>&amp;' && X.p1 === '<img src=x i', '含 < 的字詞與課文：照字顯示、沒有變成標籤 ' + JSON.stringify(X));
  // 國一：同一篇〈五柳先生傳〉照舊
  await size(820, 1180); await go('/chinese/jh/jh.html?u=hl-g7b-u7');
  assert(await ev(`return !!document.querySelector('[data-j="notes"]') && !document.querySelector('.jc-nt') && !document.querySelector('.jc-notes')`), '國一〈五柳先生傳〉：有看注釋按鈕、沒有行內標註');
  await press('[data-j="notes"]'); const n1 = await ev(`return document.querySelectorAll('.jc-notes li').length`);
  assert(n1 >= 19 && !(await ev(`return !!document.querySelector('.jc-nt')`)), '國一按看注釋 → 段下列表 ' + n1 + ' 條');
  await shot('820x1180-g7-wuliu-notes.png');
}

async function run() {
  const TXT = await (async () => { await size(820, 1180); await go('/chinese/jh/jh.html?preview=1'); return ev('return { copy: JC.TXT.copy, paste: JC.TXT.paste, gen: JC.TXT.gen, pd: JC.TXT.pd("孔子弟子及再傳弟子", "先秦") }'); })();
  await ev(`localStorage.clear(); return 1`); await go('/chinese/jh/jh.html?preview=1');
  // 冊列表
  const L = await ev(`return { books: [...document.querySelectorAll('.jc-book summary b')].map(b => b.textContent), open: [...document.querySelectorAll('.jc-book[open]')].map(d => d.dataset.key), cards: document.querySelectorAll('.zr-card').length }`);
  assert(L.books[0] === '📙 國文 七上（翰林）' && L.books.length === 4 && L.cards === 60, '冊列表（preview）：4 冊、60 單元、冊名標版本名 ' + JSON.stringify(L));
  await layout('820 冊列表'); await shot('820x1180-list.png');
  await go('/chinese/jh/jh.html'); assert(await ev(`return [...document.querySelectorAll('.jc-book')].map(d => d.dataset.key).join() === 'hl7a,hl7b,kh8a,kh8b' && !document.getElementById('jh-wip')`), '冊列表（正式，沒 preview）：列 ready 的冊（12-04 四冊全開）');
  await go('/chinese/jh/jh.html?u=kh-g8b-u2'); assert(await ev(`return !document.getElementById('jh-notopen') && document.querySelectorAll('#art .jc-par').length > 0`), '八下〈木蘭詩〉（12-04 已開）直接開 ?u= → 有課文');
  // 還沒開放的冊（CLOSE 模擬七下、八下沒開）：直接開單元、段考模擬 → 「這冊還沒開放」；帶 ?preview=1（本機）照開
  CLOSE = true;
  await go('/chinese/jh/jh.html?u=kh-g8b-u2'); assert(await ev(`return !!document.getElementById('jh-notopen') && !document.getElementById('art') && !JCPage.unit()`), '沒開的冊（八下〈木蘭詩〉）直接開 ?u= → 還沒開放頁');
  await go('/chinese/jh/jh.html?mock=hl-g7b-m1'); assert(await ev(`return !!document.getElementById('jh-notopen') && !document.querySelector('[data-j="mock"]')`), '沒開的冊（七下）段考模擬 → 還沒開放頁');
  await go('/chinese/jh/jh.html?u=kh-g8b-u2&preview=1'); assert(await ev(`return !document.getElementById('jh-notopen') && document.querySelectorAll('#art .jc-par').length > 0`), '本機 ?preview=1：沒開的冊照樣開得了');
  CLOSE = false;
  // 〈論語選〉📖 學
  await go('/chinese/jh/jh.html?u=hl-g7a-u4');
  const A = await ev(`return { pars: document.querySelectorAll('#art .jc-par').length, pd: (document.getElementById('jc-pd') || {}).textContent, copy: !!document.getElementById('jc-copyline'), guide: !!document.getElementById('jc-guide') }`);
  assert(A.pars === 3 && A.pd === TXT.pd && !A.copy && A.guide, '論語選 學：3 則全文、公版註明逐字、沒有版權卡、有寫作引導 ' + JSON.stringify(A));
  await press('[data-j="notes"]'); await press('[data-j="bh"]');
  const N = await ev(`return { notes: document.querySelectorAll('.jc-notes li').length, bh: document.querySelectorAll('.jc-bh').length }`);
  assert(N.notes >= 14 && N.bh === 3, '看注釋、看白話打開：注釋 ' + N.notes + ' 條、白話 3 段');
  await layout('820 論語選 學'); await shot('820x1180-lunyu-learn.png');
  await size(1180, 820); await layout('1180 論語選 學'); await shot('1180x820-lunyu-learn.png');
  // ✏️ 練：一輪 15 題全對
  await size(820, 1180); await press('[data-j="tab"][data-v="prac"]'); await press('[data-j="start"]');
  assert(await ev('return JCPage.state().items.length') === 15, '練習一輪 15 題');
  await answerAll(false); await sleep(200);
  const P = await ev(`return { res: { pct: (document.getElementById('jc-result') || { dataset: {} }).dataset.pct }, zh: JSON.parse(localStorage.getItem('kids_jh_zh') || '{}') }`);
  assert(P.res && P.res.pct === '100' && P.zh.u['hl-g7a-u4'].best === 100 && P.zh.u['hl-g7a-u4'].n === 1 && Object.keys(P.zh.u['hl-g7a-u4'].ok).length === 15, '全對 → 100%、kids_jh_zh best 100、15 題答對次數 ' + JSON.stringify(P.zh));
  await ev(`document.getElementById('jc-result').scrollIntoView({ block: 'end' }); return 1`); await shot('820x1180-lunyu-practice-result.png');
  // 📝 考：交卷前不顯示對錯
  await press('[data-j="tab"][data-v="test"]'); await press('[data-j="exam"]');
  assert(await ev('return JCPage.state().items.length') === 20, '單元測驗 20 題');
  await answerAll(false);
  assert(await ev(`return !document.querySelector('#qs .fb') && !document.querySelector('#qs .opt.right') && !!document.getElementById('jc-submit')`), '測驗：寫完、交卷前看不到對錯');
  await press('#jc-submit'); await sleep(150);
  const X = await ev(`return { fb: document.querySelectorAll('#qs .fb').length, test: JSON.parse(localStorage.getItem('kids_jh_zh')).u['hl-g7a-u4'].test, done: JC.unitDone(JC.rec(JSON.parse(localStorage.getItem('kids_jh_zh')), 'hl-g7a-u4'), 'u') }`);
  assert(X.fb === 20 && X.test === 100 && X.done, '交卷後顯示解說、記測驗 100、單元完成 ' + JSON.stringify(X));
  await shot('820x1180-lunyu-test-result.png');
  // 有版權單元（假資料）：著作權固定文字、貼上流程
  await go('/chinese/jh/jh.html?u=hl-g7a-u2');
  const C = await ev(`return { line: (document.getElementById('jc-copyline') || {}).textContent, btn: !!document.getElementById('jc-paste-btn'), art: !!document.getElementById('art') }`);
  assert(C.line === '©️ ' + TXT.copy && C.btn && !C.art, '有版權單元：頂端著作權固定文字逐字、沒有全文、有「家長貼上課文」 ' + JSON.stringify(C));
  await layout('820 有版權 學');
  await press('[data-j="tab"][data-v="prac"]'); assert(await ev(`return !!document.getElementById('jc-gen') && !document.getElementById('jc-genline')`), '沒貼之前：對照課文練習鎖著');
  await press('[data-j="tab"][data-v="learn"]');
  await ev(`KSParentPin.set('2468', '2468'); return 1`);
  await press('#jc-paste-btn'); assert(await ev(`return !!document.getElementById('jc-pin') && !document.getElementById('jc-ta')`), '按「家長貼上」→ 先要家長密碼');
  await ev(`document.getElementById('jc-pin').value = '1111'; return 1`); await press('#jc-pinok');
  assert(await ev(`return /不對/.test(document.getElementById('jc-pinmsg').textContent) && !document.getElementById('jc-ta')`), '密碼錯 → 不開貼上框');
  await ev(`document.getElementById('jc-pin').value = '2468'; return 1`); await press('#jc-pinok');
  const M = await ev(`return { hint: (document.getElementById('jc-pastehint') || {}).textContent, ok: !!document.querySelector('[data-paste-ok] #jc-ta') }`);
  assert(M.hint === TXT.paste && M.ok, '密碼對 → 貼上框：固定文字逐字、textarea 在 data-paste-ok 裡');
  await ev(`const t = document.getElementById('jc-ta'); t.value = ${JSON.stringify(FAKE_P)}; t.dispatchEvent(new Event('input', { bubbles: true })); return 1`);
  await shot('820x1180-paste-modal.png'); await size(1180, 820); await shot('1180x820-paste-modal.png'); await size(820, 1180);
  await press('#jc-psave'); await sleep(150);
  const S = await ev(`const v = JSON.parse(localStorage.getItem(JCPaste.KEY) || 'null'); return { pasted: (document.getElementById('jc-pasted') || {}).textContent || '', n: v && v.t.wuxin && v.t.wuxin.n, line: (document.getElementById('jc-copyline') || {}).textContent }`);
  assert(/已貼上：〈無心的錯誤〉/.test(S.pasted) && /只存在這台/.test(S.pasted) && S.n > 100 && S.line === '©️ ' + TXT.copy, '存好：顯示已貼上、字數、只存在這台；著作權文字照樣在 ' + JSON.stringify(S));
  await layout('820 已貼上'); await shot('820x1180-pasted.png');
  // 對照課文練習：解鎖、答錯一題進錯題
  await press('[data-j="tab"][data-v="prac"]');
  assert(await ev(`return document.getElementById('jc-genline').textContent`) === TXT.gen, '貼上後：對照課文練習打開，頂端固定文字逐字');
  await press('[data-j="gen"]');
  const G = await ev(`return JCPage.state().items.map(x => x.q.id)`);
  assert(G.length >= 6 && G.every(id => /^(p\d+|t\d+|o\d)$/.test(id)), '產生對照課文題：' + G.join(','));
  await answerAll(true); await sleep(150);
  const K = await ev(`const all = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); all[k] = localStorage.getItem(k); } return all`);
  const blob = Object.keys(K).filter(k => k !== 'kids_jh_zh_text').map(k => K[k]).join('\n'), raw = FAKE_P.replace(/\n/g, ''), leak = [];
  for (let i = 0; i + 8 <= raw.length; i++) if (blob.indexOf(raw.substr(i, 8)) >= 0) leak.push(raw.substr(i, 8));
  const mk = JSON.parse(K.kids_mistakes || '{}').chinese || {}, mkIds = Object.keys(mk).filter(k => /^jc:hl-g7a-u2:/.test(k));
  assert(mkIds.length === G.length && mkIds.every(k => /^〈無心的錯誤〉對照課文第 \d+ 題$/.test(mk[k].p.s) && !('ans' in mk[k].p)), '答錯 → 錯題本只有固定字樣、沒有 ans');
  assert(!leak.length, '除了 kids_jh_zh_text，localStorage 其他 key 找不到假課文任何 8 字片段 ' + leak.slice(0, 2));
  await shot('820x1180-gen-practice.png');
  // 錯題重練：對照課文題在這台（有貼）照樣出題
  await go('/chinese/jh/jh.html?mistakes=1');
  assert(await ev(`return JCPage.state().items.filter(x => !x.gone).length`) === G.length, '國文錯題重練：對照課文題在貼了課文的這台照樣出題');
  // 刪除
  await go('/chinese/jh/jh.html?u=hl-g7a-u2');
  await press('#jc-pdel'); if (await ev(`return !!document.getElementById('jc-pin')`)) { await ev(`document.getElementById('jc-pin').value = '2468'; return 1`); await press('#jc-pinok'); }
  await press('#jc-pdelok'); await sleep(100);
  assert(await ev(`return localStorage.getItem(JCPaste.KEY) === null && !!document.getElementById('jc-paste-btn')`), '刪除 → kids_jh_zh_text 不存在、回到「家長貼上」');
  await go('/chinese/jh/jh.html?mistakes=1');
  assert(await ev(`return JCPage.state().items.every(x => x.gone) && /貼了課文的那台/.test(document.getElementById('qs').textContent)`), '刪除後：對照課文錯題只顯示「要在貼了課文的那台重做」、不出題');
  // 手機 375 寬
  await size(375, 812); await go('/chinese/jh/jh.html?u=hl-g7a-u2'); await layout('375 有版權 學');
  await go('/chinese/jh/jh.html?u=hl-g7a-u4'); await layout('375 論語選 學');
  // 製作中的單元
  await size(820, 1180); await go('/chinese/jh/jh.html?u=hl-g7a-u1');
  assert(await ev(`return !!document.getElementById('jh-wip')`), '還沒有資料檔的單元 → 製作中');
  await inlineNotes();
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'jcb-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(d.params.exceptionDetails).slice(0, 300)); });
    await cdp('Runtime.enable'); await cdp('Page.enable');
    await run();
    assert(!errors.length, 'no JS exceptions ' + errors.join(' | '));
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'jh-browser FAILED' : 'jh-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // Windows：taskkill /T 關整棵樹
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
