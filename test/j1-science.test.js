// test/j1-science.test.js — 國一自然登記檔＋science7.html 接線（G7_SCIENCE_SPEC §1-2、§4-2 S1～S11、§8 S-E 驗收、§9-1）
// 用法：node test/j1-science.test.js            靜態檢查（smoke 也可以跑）
//       node test/j1-science.test.js --browser  再加 headless Chrome 實測（CDP；Chrome 除錯 port 31000–31999，結束一定 taskkill /T /F）
// 靜態：
//   1. grades/j1-science.js：track J1、subj science、page＝mindmap/science7.html、兩冊 21＋20＝41 節、id 唯一照順序、label 開頭寫冊別（七上 緒論／1-1…／跨科）
//   2. science7.html：data-subj science＋data-jh sc；載 sgen.js、textbook-versions.js 與引擎；data/science/g7/ 每節檔全部載入、載入的都在登記檔、title／label 一樣；
//      ready:true 時兩冊 41 節都要載入；五六年級資料只在錯題模式動態載入（清單＝science.html 的資料檔）；印每節詞數、節點數（§7-4 給 WP3）
//   3. exam.js selPaper：22＋題組 3＝25 題、難度 10:10:5、勾到的節輪流、不重複、避開最近做過的；沒勾＝null
//   4. sgen.js：同種子同題、mc 湊不到 3 個錯選項／正解唯一最長 → null、E 代碼表
// 瀏覽器（--browser）：③ fig 表格／SVG、SVG 選項 aria-label ④ 答錯顯示 oe 回饋、錯題 p.e／p.b ⑤ ?mock=sel 預設不勾、25 題、不存分數
//   ⑥ g7 題 KidsDaily.rec 第 5 參數 'J1'、?mistakes=1 國一排前、&t=J1 只出國一 ⑧ 攔 localStorage.setItem：g7 不寫 kids_mm_*、kids_done；
//   S9 版本小字；五六年級 science.html 照舊（rec 4 個參數、不寫 kids_jh_*）；全程 JS 例外 0。
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), { spawn, spawnSync } = require('child_process');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const SITE = path.resolve(__dirname, '..');
const HV = require(path.join(__dirname, 'sci-verify', '_harness.js'));
const SGen = HV.SGen, EX = require(path.join(SITE, 'mindmap', 'exam.js'));
const REG = require(path.join(SITE, 'grades', 'j1-science.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL j1-science:', m); } };

// ---------- 1. 登記檔 ----------
ok(REG.track === 'J1' && REG.subj === 'science' && REG.title === '國一自然' && REG.page === 'mindmap/science7.html' && typeof REG.ready === 'boolean', '登記檔 track／subj／title／page');
ok(REG.books.length === 2 && REG.books[0].id === 'g7a' && REG.books[0].name === '七上' && REG.books[1].id === 'g7b' && REG.books[1].name === '七下', '兩冊 g7a 七上、g7b 七下');
const REGU = {}, ORDER = [];
REG.books.forEach(b => b.units.forEach((r, i) => {
  ok(Array.isArray(r) && r.length === 3 && r[0] === b.id + (i + 1), b.id + ' 第 ' + (i + 1) + ' 列 id 照順序：' + r[0]);
  ok(typeof r[1] === 'string' && r[1].trim() && /^七[上下] (緒論|跨科|\d-\d)$/.test(r[2]) && r[2].split(' ')[0] === b.name, r[0] + ' 節名、label（冊別開頭）：' + r[2]);
  ok(!REGU[r[0]], 'id 重複 ' + r[0]); REGU[r[0]] = { name: r[1], label: r[2] }; ORDER.push(r[0]);
}));
ok(REG.books[0].units.length === 21 && REG.books[1].units.length === 20, '七上 21 節、七下 20 節');
ok(REGU.g7a1.label === '七上 緒論' && REGU.g7a6.label === '七上 跨科' && REGU.g7b20.label === '七下 跨科' && REGU.g7a2.label === '七上 1-1' && REGU.g7b14.label === '七下 4-1', 'label 照 §2（緒論、跨科、章-節）');

// ---------- 2. science7.html ----------
const page = readN(path.join(SITE, 'mindmap', 'science7.html'));
const sci5 = readN(path.join(SITE, 'mindmap', 'science.html'));
ok(/<body data-subj="science" data-jh="sc">/.test(page), 'science7.html：data-subj="science" data-jh="sc"');
const srcs = [...page.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
['../data/textbook-versions.js', 'blanks.js', 'sgen.js', '../quizkit.js', '../chinese/reading-core.js', 'exam.js', 'interactive.js', 'mindmap.js', '../kids-mistakes.js', '../kids-daily.js'].forEach(s => ok(srcs.includes(s), 'science7.html 載入 ' + s));
ok(srcs.indexOf('sgen.js') < srcs.indexOf('mindmap.js') && srcs.indexOf('../data/textbook-versions.js') < srcs.indexOf('mindmap.js'), 'sgen.js、textbook-versions.js 在 mindmap.js 前面');
ok(!srcs.some(s => /^data\/science\/(unit|lit|exam|cards|interactive)/.test(s)), 'science7.html 不直接載五六年級資料');
const g7src = srcs.map(s => (/^data\/science\/g7\/(g7[ab]\d+)\.js$/.exec(s) || [])[1]).filter(Boolean);
const g7files = HV.files().map(f => f.replace(/\.js$/, ''));
ok(JSON.stringify(g7src) === JSON.stringify(g7files), 'data/science/g7/ 每節檔都有載入（照冊、節順序）：頁面 ' + g7src + '｜資料夾 ' + g7files);
HV.litFiles().forEach(f => ok(srcs.includes('data/science/g7/' + f), 'science7.html 載入素養題組 ' + f));
const D = HV.load(HV.files().concat(HV.litFiles()));
ok(JSON.stringify(D.units.map(u => u.id)) === JSON.stringify(g7src), '載入的單元＝每節檔');
D.units.forEach(u => ok(REGU[u.id] && REGU[u.id].label === u.label && REGU[u.id].name === u.title, u.id + ' 在登記檔、label／節名一樣'));
if (REG.ready) ok(JSON.stringify(g7src) === JSON.stringify(ORDER), 'ready:true → 41 節都要載入');
// 錯題模式動態載入的五六年級資料＝science.html 的資料檔（少了就有錯題重做不了）
const s5 = [...sci5.matchAll(/<script src="data\/science\/([\w-]+)\.js"/g)].map(m => m[1]);
const dyn = (/\[('unit1-2'[\s\S]*?)\]\.forEach/.exec(page) || [])[1] || '';
ok(JSON.stringify([...dyn.matchAll(/'([\w-]+)'/g)].map(m => m[1])) === JSON.stringify(s5), '錯題模式載入的五六年級資料＝science.html 的資料檔');
// §7-4：每節詞數、節點數（WP3 算最壞情況用）
const SB = require(path.join(SITE, 'mindmap', 'blanks.js'));
D.units.forEach(u => {
  const ws = new Set(); SB.archNodes(u).forEach(({ d }) => { (d.cands || []).forEach(c => ws.add(c.w)); (d.points || []).forEach(p => p && (p.cands || []).forEach(c => ws.add(c.w))); });
  console.log('§7-4 ' + u.id + '：挖空詞 ' + ws.size + '、節點 ' + SB.archNodes(u).length + '、練習題 ' + (u.quiz || []).length + '＋程式題 ' + ((D.gens || {})[u.id] || []).reduce((n, g) => n + (g.n || 0), 0));
});

// ---------- 3. 自選範圍段考（exam.js selPaper；合成資料，每種難度都夠） ----------
(function () {
  const mk = (uid, n) => ({ id: uid, quiz: Array.from({ length: n }, (_, i) => ({ type: i % 5 === 4 ? 'tf' : 'mc', q: uid + ' 題 ' + i, opts: ['a', 'b', 'c', 'd'], a: 0, d: [1, 2, 1, 2, 3][i % 5] })) });
  const units = ['s1', 's2', 's3'].map(u => mk(u, 20)), exam = {};
  units.forEach(u => { exam[u.id] = { qs: [{ id: u.id + '-x01', type: 'mc', q: u.id + ' 新題', opts: ['a', 'b', 'c', 'd'], a: 0, d: 2 }], grp: { id: u.id + '-xG', qs: [1, 2, 3].map(d => ({ id: u.id + '-xG' + d, type: 'mc', q: u.id + ' 題組 ' + d, opts: ['a', 'b', 'c', 'd'], a: 0, d: d })) } }; });
  let seed = 7; const rand = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const P = EX.selPaper({ units, exam }, ['s1', 's3'], { rand });
  ok(P && P.kind === 'sel' && P.id === 'mock-sel' && JSON.stringify(P.units) === '["s1","s3"]', 'selPaper：kind sel、只出勾到的節');
  const its = P.items, dc = [0, 0, 0, 0]; its.forEach(it => dc[it.q.d]++);
  ok(its.length === 25 && its.slice(-3).every(it => it.grp) && its.slice(0, 22).every(it => !it.grp), 'selPaper：22 題＋題組 3 題＝25 題（題組在最後）');
  ok(dc[1] === 10 && dc[2] === 10 && dc[3] === 5, 'selPaper：難度 4:4:2（10／10／5）：' + dc.slice(1));
  ok(its.every(it => ['s1', 's3'].includes(it.u)) && new Set(its.map(it => it.q.q)).size === 25, 'selPaper：不重複、不出沒勾的節');
  const per = { s1: 0, s3: 0 }; its.slice(0, 22).forEach(it => per[it.u]++); ok(Math.abs(per.s1 - per.s3) <= 1, 'selPaper：勾到的節輪流抽：' + JSON.stringify(per));
  ok(its.reduce((s, it) => s + it.pts, 0) === 100 && its.every(it => it.pts === 4), 'selPaper：每題 4 分、滿分 100');
  ok(its.every(it => it.mk && it.pk && (it.pk !== 'q' || it.mk.indexOf('|q|') > 0)), 'selPaper：每題有錯題 id（mk）與 p.k（pk）');
  // 避開最近做過的：s1 的題全部 recent → s1 改出新題／題組以外，數量還是 25
  const P2 = EX.selPaper({ units, exam }, ['s1', 's3'], { rand, recent: k => /s1 題 [0-9]$/.test(k) });
  ok(P2.items.length === 25, 'selPaper：有最近做過的題照樣湊滿 25 題');
  const lit = { s3: [{ id: 's3-L1', title: 't', body: ['b'], qs: [1, 2, 3].map(d => ({ id: 'q' + d, type: 'mc', q: 's3 素養 ' + d, opts: ['a', 'b', 'c', 'd'], a: 0, d: d })) }] };
  const P3 = EX.selPaper({ units, exam, lit }, ['s1', 's3'], { rand });
  ok(P3.items.slice(-3).every(it => it.pk === 'L' && it.mk === 's3|L|s3-L1:' + it.q.id && it.grp.id === 's3-L1'), 'selPaper：有素養題組先用素養題組（錯題 id <單元>|L|<組>:<題>）');
  ok(EX.selPaper({ units, exam }, [], {}) === null, 'selPaper：沒勾＝null');
  // ext:true（延伸題）：留在練習、三種卷子都不抽（題庫、新題都排除）
  const xu = units.map(u => Object.assign({}, u, { quiz: u.quiz.map((q, i) => i % 4 === 0 ? Object.assign({}, q, { ext: true }) : q) })), xe = {};
  Object.keys(exam).forEach(k => { xe[k] = Object.assign({}, exam[k], { qs: exam[k].qs.concat([{ id: k + '-x02', type: 'mc', q: k + ' 延伸新題', opts: ['a', 'b', 'c', 'd'], a: 0, d: 1, ext: true }]) }); });
  const XP = [EX.selPaper({ units: xu, exam: xe }, ['s1', 's3'], { rand }), EX.unitPaper({ units: xu, exam: xe }, 's2', { rand }), EX.mockPaper({ units: xu, exam: xe }, ['s1', 's2'], { rand })];
  ok(XP.every(p => p && p.items.length && p.items.every(it => !it.q.ext)), 'ext 延伸題不進自選段考／單元測驗／段考模擬：' + XP.map(p => p && p.items.filter(it => it.q.ext).length));
  ok(XP[0].items.length === 25, 'ext 排除後自選段考照樣 25 題');
})();
// 真資料：g7b7 延伸題（複製動物、基改標示、基因轉殖步驟）在練習題庫，但單元測驗抽不到
(function () {
  const u = D.units.find(x => x.id === 'g7b7'); if (!u) return;
  const ext = u.quiz.filter(q => q.ext).map(q => q.id);
  ok(JSON.stringify(ext) === '["g7b7-q15","g7b7-q16","g7b7-q20","g7b7-q26"]' && u.lessons.find(l => l.id === 'g7b7-l4').ext === true, 'g7b7 延伸：l4 複製動物＋q15／q16／q20／q26：' + ext);
  for (let s = 1; s <= 20; s++) { let z = s; const P = EX.unitPaper(D, 'g7b7', { rand: () => (z = (z * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff }); ok(P.items.length === 25 && P.items.every(it => !it.q.ext), 'g7b7 單元測驗 seed ' + s + '：25 題、沒有延伸題'); }
})();

// ---------- 4. sgen.js ----------
(function () {
  const G = [{ k: 'tt', d: 2, n: 3, f: (r, H) => { const a = H.ri(r, 2, 9); return H.Q('a＝' + a + '，2a＝？', '2×' + a, H.mc(2 * a, [[a, 'calc'], [a + 2, 'calc'], [2 * a + 1, 'calc'], [2 * a - 1, 'calc']]), { v: { a } }); } }];
  const a = SGen.build('g7a9', G), b = SGen.build('g7a9', G);
  ok(JSON.stringify(a) === JSON.stringify(b) && a.length === 3 && a.map(q => q.id).join() === 'g7a9-tt1,g7a9-tt2,g7a9-tt3' && a.every(q => q.gid && q.gen === 1 && q.d === 2 && q.sk === 'calc' && q.a === 0), 'SGen.build：同種子同題、id <單元>-<k><i>、d／sk 預設');
  ok(SGen.mc(5, [[6, 'calc'], [6, 'calc'], [7, 'calc']]) === null, 'SGen.mc：湊不到 3 個不同錯選項 → null');
  ok(SGen.mc(100, [[1, 'calc'], [2, 'calc'], [3, 'calc']]) === null, 'SGen.mc：正解唯一最長 → null');
  ok(JSON.stringify(SGen.mc(12, [[13, 'calc'], [21, 'read'], [10, 'calc']]).oe) === '[null,"calc","read","calc"]', 'SGen.mc：oe 正解那格 null');
  let threw = false; try { SGen.build('g7a9', [{ k: 'Bad', n: 1, f: () => null }]); } catch (e) { threw = true; } ok(threw, 'SGen.build：k 要英文小寫');
  ok(SGen.fmt(-2.50) === '−2.5' && SGen.nice(0.25, 2) && !SGen.nice(1 / 3, 2), 'SGen.fmt／nice');
  ok(SGen.optText('<svg role="img" aria-label="量筒"></svg>') === '量筒' && SGen.optText('文字') === '文字', 'SGen.optText：SVG 取 aria-label');
  ['var', 'ctl', 'concl', 'safe', 'mag', 'fov', 'move', 'unit', 'sci', 'cellwall', 'chlor', 'diff', 'osmo', 'level', 'test', 'enz', 'photo', 'resp', 'digest', 'xyl', 'transp', 'vessel', 'circ', 'immune', 'nerve', 'reflex', 'horm', 'tropism', 'homeo', 'breath',
    'chrom', 'asex', 'flower', 'dom', 'prob', 'geno', 'abo', 'mut', 'evo', 'taxon', 'key', 'chain', 'pyr', 'pop', 'rel', 'biodiv', 'read', 'calc', 'term', 'blank'].forEach(k => ok(SGen.E[k] && typeof SGen.E[k].t === 'string' && (!SGen.E[k].u || REGU[SGen.E[k].u]), '§4-4 錯誤類型 ' + k));
})();

if (!process.argv.includes('--browser')) { console.log('j1-science: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }

// ================= 瀏覽器實測 =================
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PD = 0;   // 0＝Chrome 自己挑除錯 port
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (p === '/kids-auth.js') { res.writeHead(200, { 'Content-Type': TYPES['.js'] }); return res.end('/* 測試：不登入（gate 放行） */'); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
// 每頁開始前：攔 setItem（記 key＋值）、KidsDaily.rec（DOMContentLoaded 後包起來）
const SPY = `(function(){ var o = Storage.prototype.setItem; window.__sets = []; Storage.prototype.setItem = function(k, v){ if(this === window.localStorage) window.__sets.push([k, String(v)]); return o.apply(this, arguments); };
  window.__rec = []; document.addEventListener('DOMContentLoaded', function(){ if(window.KidsDaily){ var r = window.KidsDaily.rec; window.KidsDaily.rec = function(){ window.__rec.push([].slice.call(arguments)); return r.apply(this, arguments); }; } }); })();`;
let chrome = null, ws = null, seq = 0, ORIGIN = '';
const pend = new Map(), errors = [];
function cdp(method, params = {}) { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((res, rej) => pend.set(id, { res, rej, method })); }
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
async function go(url) { await cdp('Page.navigate', { url: ORIGIN + url }); for (let i = 0; i < 100; i++) { await sleep(100); try { if (await ev('return document.readyState === "complete" && !!window.MM')) break; } catch (e) { } } await sleep(300); }
const getJ = u => new Promise((res, rej) => http.get(u, r => { let b = ''; r.on('data', c => b += c); r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } }); }).on('error', rej));
function killChrome() { if (chrome && chrome.pid) { spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); chrome = null; } }
process.on('exit', killChrome);

async function main() {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'j1sci-'));
  chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PD, '--user-data-dir=' + prof, '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=820,1180', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let list = null; for (let i = 0; i < 50 && !list; i++) { await sleep(200); try { list = (await getJ('http://127.0.0.1:' + devPort() + '/json/list')).filter(t => t.type === 'page'); if (!list.length) list = null; } catch (e) { } }
  if (!list) throw new Error('Chrome 沒起來');
  ws = new WebSocket(list[0].webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.rej(new Error(p.method + ': ' + d.error.message)) : p.res(d.result); }
    if (d.method === 'Runtime.exceptionThrown') errors.push('例外 ' + (d.params.exceptionDetails.exception || {}).description);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error ' + d.params.args.map(a => a.value || a.description).join(' '));
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/favicon/.test(d.params.entry.url || '')) errors.push('log ' + d.params.entry.text + ' ' + (d.params.entry.url || '')); };
  await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: SPY });
  const sets = () => ev('return window.__sets'), recs = () => ev('return window.__rec');
  const noMM = (S, tag) => S.forEach(([k, v]) => ok(!/^kids_mm_/.test(k) && !/^kids_done/.test(k), tag + '：g7 不准寫 ' + k));
  await go('/mindmap/science7.html'); await ev('localStorage.clear(); return 1');

  // ---- A. 看重點、版本小字（S9） ----
  await go('/mindmap/science7.html?u=g7a1&seed=5');
  let r = await ev(`var t = document.getElementById('tbv'); return { h: t && t.hidden, title: document.querySelector('.mm-top h1').textContent, n: document.querySelectorAll('.n').length }`);
  ok(r.h === true && /緒論/.test(r.title) && r.n > 0, 'S9：沒選版本 → 不顯示版本小字；看重點畫出心智圖：' + JSON.stringify(r));
  r = await ev(`KidsVersions.DATA.science.g7a1 = { k: '緒論', h: '1-2、1-3', n: '進入實驗室、1-1' }; localStorage.setItem('ke_settings', JSON.stringify({ tbv: '000h0' })); window.dispatchEvent(new Event('kids-versions-changed')); var t = document.getElementById('tbv'); return { h: t.hidden, s: t.textContent }`);
  ok(r.h === false && r.s === '📚 翰林 1-2、1-3', 'S9：選翰林 → 看重點頁首「📚 翰林 1-2、1-3」：' + JSON.stringify(r));
  await ev(`localStorage.removeItem('ke_settings'); return 1`);

  // ---- B. 練習題一輪：每題答錯 → oe 回饋、fig、SVG 選項、rec 'J1'、錯題 p.e／p.b ----
  await go('/mindmap/science7.html?u=g7a1&seed=5&tab=quiz');
  const nQ = await ev('return MM.state().QZ.items.length');
  ok(nQ === 15, '練習題一輪 15 題（練習題＋程式題 5 題裡抽）：' + nQ);
  const seen = { fig: 0, figT: 0, figS: 0, svgOpt: 0, oe: 0, gen: 0 };
  for (let i = 0; i < nQ; i++) {
    const it = await ev(`var it = MM.state().QZ.items[MM.state().QZ.i], q = it.q; return { type: q.type, a: q.a, oe: q.oe || null, n: q.opts ? q.opts.length : 0, fig: q.fig ? (typeof q.fig === 'string' ? 's' : 't') : '', svg: !!(q.opts || []).some(function(o){ return /^\\s*<svg/.test(o); }), gid: q.gid || '', items: q.items ? q.items.length : 0 }`);
    if (it.fig) { seen.fig++; const d = await ev(`return { t: !!document.querySelector('#panel .qfig table.qfig-t caption') && document.querySelectorAll('#panel .qfig th[scope=col]').length, s: !!document.querySelector('#panel .qfig svg[role=img][aria-label]') }`);
      if (it.fig === 't') { seen.figT++; ok(d.t >= 2, '③ fig 表格畫出來（caption、th scope=col）'); } else { seen.figS++; ok(d.s, '③ fig SVG 畫出來（role=img、aria-label）'); } }
    if (it.svg) { seen.svgOpt++; const d = await ev(`return [].map.call(document.querySelectorAll('#panel .opt .opt-svg svg'), function(s){ return s.getAttribute('aria-label'); })`); ok(d.length === 4 && d.every(Boolean), '③ SVG 選項畫成圖、有 aria-label：' + d); }
    if (it.gid) seen.gen++;
    let want = null;
    if (it.type === 'mc') { const w = (it.a + 1) % it.n; want = it.oe && it.oe[w]; await ev(`MM.act('qmc', { v: '${w}' }); return 1`); }
    else if (it.type === 'tf') { want = it.oe && it.oe[it.a ? 1 : 0]; await ev(`MM.act('qtf', { v: '${!it.a}' }); return 1`); }
    else if (it.type === 'order') await ev(`for (var k = ${it.items} - 1; k >= 0; k--) MM.act('qoPick', { v: String(k) }); MM.act('qoCheck'); return 1`);
    else if (it.type === 'match') await ev(`MM.act('qmCheck'); return 1`);
    if (want) { const e = await ev(`var o = document.querySelector('#panel .oe'); return o ? [o.getAttribute('data-e'), o.textContent, !!o.querySelector('a.mm-b')] : null`);
      seen.oe++; ok(e && e[0] === want && e[1].indexOf(SGen.E[want].t) >= 0 && e[2], '④ 答錯顯示 oe 回饋＋補救連結（' + want + '）：' + JSON.stringify(e)); }
    await ev(`MM.act('qNext'); return 1`);
  }
  ok(seen.fig && seen.oe >= 8 && seen.gen, '這一輪有出到 圖表、程式題、答錯回饋：' + JSON.stringify(seen));   // 表格圖、SVG 選項在單元測驗那段一定會出（新題全出）
  let R = await recs();
  ok(R.length === nQ && R.every(a => a[0] === 'science' && a[4] === 'J1'), '⑥ 每題 KidsDaily.rec(…, \'J1\')：' + R.length + ' 次、' + JSON.stringify(R[0]));
  let S = await sets(); noMM(S, '練習題');
  r = await ev(`var j = JSON.parse(localStorage.getItem('kids_jh_sc') || '{}'), m = JSON.parse(localStorage.getItem('kids_mistakes') || '{}').science || {}, ks = Object.keys(m);
    return { qz: ((j.u || {}).g7a1 || {}).qz, n: ks.length, g: ks.filter(function(k){ return k.indexOf('g7a1|G|avg') === 0; }).map(function(k){ return m[k].p; })[0] || null, q: ks.filter(function(k){ return k.indexOf('g7a1|q|') === 0; }).map(function(k){ return m[k].p; })[0] || null }`);
  ok(r.qz === 0 && r.n >= 10, '⑧ 練習題一輪寫進 kids_jh_sc.u.g7a1.qz（不是 kids_done）、錯題進 kids_mistakes.science：' + JSON.stringify({ qz: r.qz, n: r.n }));
  ok(r.g && r.g.k === 'G' && r.g.b === '七上' && SGen.E[r.g.e] && r.q && r.q.k === 'q' && r.q.b === '七上' && SGen.E[r.q.e], '④ 錯題 p.k、p.b 七上、p.e（程式題 |G|、練習題 |q|）：' + JSON.stringify([r.g, r.q]).slice(0, 300));
  const genMk = await ev(`var m = JSON.parse(localStorage.getItem('kids_mistakes')).science, k = Object.keys(m).filter(function(k){ return k.indexOf('|G|') > 0; })[0]; return [k, m[k].p.s]`);

  // ---- C. 錯題：&t=J1 只出國一、程式題用 gid 重建原題；?mistakes=1 全部年級、國一排前 ----
  await go('/mindmap/science7.html?mistakes=1&t=J1&seed=2');
  r = await ev(`var its = MM.state().QZ.items; return { n: its.length, allJ: its.every(function(o){ return /^g7/.test(o.mu); }), five: (window.DATA_SCIENCE.units || []).some(function(u){ return u.id === 'n1'; }),
    g: its.filter(function(o){ return o.mk === ${JSON.stringify(genMk[0])}; }).map(function(o){ return o.q.q; })[0] || '' }`);
  ok(r.n > 0 && r.allJ && !r.five, '⑥ &t=J1：只出國一、不載五六年級資料：' + JSON.stringify(r).slice(0, 200));
  ok(r.g && r.g.slice(0, 120) === genMk[1], '② 程式題錯題重做＝同一題（gid 同種子重建）：' + r.g.slice(0, 40));
  // 五六年級的錯題：先在 science.html 記一題（用真的題目雜湊），再開 science7.html?mistakes=1
  await go('/mindmap/science.html?u=n1&seed=3&tab=quiz');
  const five = await ev(`var it = MM.state().QZ.items[0], q = it.q; MM.act(q.type === 'tf' ? 'qtf' : 'qmc', { v: q.type === 'tf' ? String(!q.a) : String((q.a + 1) % (q.opts || [0, 0]).length) }); return { rec: window.__rec.map(function(a){ return a.length; }), sets: window.__sets.map(function(s){ return s[0]; }), type: q.type }`);
  ok(five.rec.length === 1 && five.rec[0] === 4, '① 五六年級 science.html：rec 照舊 4 個參數：' + JSON.stringify(five.rec));
  ok(!five.sets.some(k => /^kids_jh_/.test(k)), '① 五六年級 science.html 不寫 kids_jh_*：' + five.sets.join(','));
  await go('/mindmap/science7.html?mistakes=1&seed=2');
  r = await ev(`var its = MM.state().QZ.items, f = its.map(function(o){ return /^g7/.test(o.mu) ? 'J' : 'G'; }).join(''); return { f: f, five: DATA_SCIENCE.units.some(function(u){ return u.id === 'n1'; }) }`);
  ok(r.five && /^J+G+$/.test(r.f), '⑥ ?mistakes=1：全部年級都出、國一排前：' + r.f);
  S = await sets(); S.forEach(([k, v]) => ok(!(/^kids_mm_|^kids_done/.test(k) && /g7[ab]\d/.test(v)), '⑧ 錯題模式：' + k + ' 不准帶 g7 的紀錄'));

  // ---- D. ?mock=sel：預設不勾、25 題、交卷不存分數、沒作答 p.e blank ----
  await go('/mindmap/science7.html?mock=sel&seed=4');
  r = await ev(`var c = document.querySelectorAll('#panel [data-sel]'); return { n: c.length, any: [].some.call(c, function(x){ return x.checked; }), dis: document.getElementById('selGo').disabled, hint: (document.querySelector('#panel .ex-hint') || {}).textContent || '', h: [].map.call(c, function(x){ return x.closest('label').getBoundingClientRect().height; }) }`);
  ok(r.n === g7src.length && !r.any && r.dis, '⑤ 自選範圍：每節一個勾選框、預設全部不勾、沒勾不能開始：' + JSON.stringify(r).slice(0, 200));
  ok(/康軒計畫表的段考週：七上 第一次約在 2-2/.test(r.hint) && /範圍請照學校公告/.test(r.hint), '⑤ 頁面上方小字列段考週');
  ok(r.h.every(h => h >= 44), '⑤ 勾選框整列 ≥ 44px：' + r.h);
  r = await ev(`var c = document.querySelector('#panel [data-sel]'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); var b = document.getElementById('selGo'); var d = b.disabled; b.click(); await new Promise(function(r){ setTimeout(r, 200); });
    var E = MM.exState(); return { d: d, kind: E && E.P.kind, n: E && E.P.items.length, g: E && E.P.items.slice(-3).every(function(it){ return it.grp; }), u: E && E.P.units }`);
  ok(r.d === false && r.kind === 'sel' && r.n === 25 && r.g && JSON.stringify(r.u) === '["g7a1"]', '⑤ 勾一節 → 25 題（最後 3 題是題組）：' + JSON.stringify(r));
  r = await ev(`return { svg: document.querySelectorAll('#panel .ex-q .opt-svg svg[aria-label]').length, fig: document.querySelectorAll('#panel .ex-q .qfig').length, has: MM.exState().P.items.some(function(it){ return (it.q.opts || []).some(function(o){ return /^\\s*<svg/.test(o); }); }) }`);
  ok(!r.has || r.svg === 4, '③ 考卷裡的 SVG 選項畫成圖：' + JSON.stringify(r));
  await ev(`window.__rec.length = 0; window.__sets.length = 0; MM.act('exSubmit'); MM.act('exSubmit'); return 1`);
  r = await ev(`var x = JSON.parse(localStorage.getItem('kids_jh_sc_loc') || '{}'), m = JSON.parse(localStorage.getItem('kids_mistakes')).science, bl = Object.keys(m).filter(function(k){ return m[k].p && m[k].p.e === 'blank'; });
    return { done: MM.exState().done, ex: Object.keys(x.ex || {}), seen: Object.keys(x.seen || {}).length, blank: bl.length, rec: window.__rec.length, j1: window.__rec.every(function(a){ return a[4] === 'J1'; }), score: !!document.getElementById('exResult') }`);
  ok(r.done && r.score && r.ex.length === 0 && r.seen > 0, '⑤ 交卷：有分數畫面、不存分數（kids_jh_sc_loc.ex 沒有 mock-sel）、避題記在 kids_jh_sc_loc.seen：' + JSON.stringify(r));
  ok(r.blank >= 20 && r.rec === 25 && r.j1, '④⑥ 沒作答的題 p.e＝blank、每題 rec \'J1\'：' + JSON.stringify(r));
  S = await sets(); noMM(S, '段考模擬');

  // ---- E. 單元測驗（📄）：交卷存最高分到 kids_jh_sc.u.g7a1.test、kids_jh_sc_loc.ex，不寫 kids_mm_exam ----
  await go('/mindmap/science7.html?u=g7a1&seed=6&tab=exam');
  r = await ev(`MM.act('exGo', { v: 'unit' }); var E = MM.exState(), P = E.P; E.st.forEach(function(st, i){ var q = P.items[i].q; if (q.type === 'mc' || q.type === 'tf') st.pick = q.a; });
    MM.act('exSubmit'); MM.act('exSubmit'); var j = JSON.parse(localStorage.getItem('kids_jh_sc') || '{}'), x = JSON.parse(localStorage.getItem('kids_jh_sc_loc') || '{}');
    return { n: P.items.length, test: ((j.u || {}).g7a1 || {}).test, ex: (x.ex || {}).g7a1 || null, sc: E.S.score, tbl: document.querySelectorAll('#panel .ex-q .qfig table.qfig-t th[scope=col]').length, mm: /g7[ab][0-9]/.test(localStorage.getItem('kids_mm_exam') || '') }`);
  ok(r.n === 25 && r.test === r.sc && r.ex && r.ex.best === r.sc && !r.mm, '⑧ 單元測驗 25 題、分數寫 kids_jh_sc.u.g7a1.test＋kids_jh_sc_loc.ex、kids_mm_exam 沒有 g7：' + JSON.stringify(r));
  ok(r.tbl >= 2, '③ 考卷裡的 fig 表格畫出來（th scope=col）：' + r.tbl);
  S = await sets(); noMM(S, '單元測驗');

  // ---- F. 考考自己一組全對：格號 s → kids_jh_sc.u.g7a1.ok、cz；加權細節在 kids_jh_sc_loc.bl ----
  await go('/mindmap/science7.html?u=g7a1&seed=6&tab=cloze');
  r = await ev(`MM.act('expandAll'); await new Promise(function(r){ setTimeout(r, 100); });
    var U = DATA_SCIENCE.units[0], byId = {}; (function w(d){ byId[d.id] = d; (d.lessons || d.topics || d.children || []).forEach(w); })(U);
    var keys = [].map.call(document.querySelectorAll('[data-blank]'), function(b){ return b.dataset.blank; }), want = {};
    for (var i = 0; i < keys.length; i++) { var k = keys[i], m = /^(.*)-(s|p([0-9]+)):([0-9]+)$/.exec(k), d = byId[m[1]], c = SocialBlanks.normPoint(m[2] === 's' ? { t: d.title, cands: d.cands } : d.points[+m[3]]).cands[+m[4]];   // 格子的 ci 是引擎整理後（照句中位置）的順序
      var el = document.querySelector('[data-blank="' + k + '"]'); if (!el) continue; el.click(); var inp = document.getElementById('popIn'); if (!inp) continue; inp.value = c.w; MM.act('blankOk'); want[(m[2] === 's' ? d.cands : d.points[+m[3]].cands).filter(function(x){ return x.w === c.w; })[0].s] = 1; }
    var j = JSON.parse(localStorage.getItem('kids_jh_sc') || '{}').u.g7a1, L = JSON.parse(localStorage.getItem('kids_jh_sc_loc') || '{}');
    return { n: keys.length, ok: j.ok, want: Object.keys(want), cz: j.cz, bl: !!(L.bl && L.bl.g7a1 && L.bl.g7a1.w) }`);
  ok(r.n > 0 && r.cz === 100 && r.want.every(s => r.ok[s] === 1) && Object.keys(r.ok).length === r.want.length && r.bl, '⑧ 考考自己：答對的格號 s 寫進 kids_jh_sc.u.g7a1.ok、cz 100、加權在 kids_jh_sc_loc.bl：' + JSON.stringify(r).slice(0, 300));
  S = await sets(); noMM(S, '考考自己');
  ok(errors.length === 0, '全程 JS 例外／錯誤 0：' + errors.slice(0, 5).join('｜'));
}

main().catch(e => { fail++; console.error('FAIL j1-science: 瀏覽器 ' + (e.stack || e)); }).finally(() => {
  try { ws && ws.close(); } catch (e) { } killChrome(); srv.close();
  console.log('j1-science --browser: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
});
