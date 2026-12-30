// test/paper-listen-browser.js — 📝 我要出考卷：聽力播放頁（paper/listen.html，12-16）headless Chrome 實測（CDP；本機靜態伺服器、擋掉所有外連）。
// speechSynthesis 換成假的（記下每一句的文字、聲音、音高、語速、開始／結束時間、當下標亮哪一題），不出聲。
// - g5、g7、g8 英文各出一份（Node 端用 paper-core 出卷、encode）→ 開 listen.html#p=…：
//   全部播放的順序和次數（Number n. → 兩次）、文字＝答案卷念稿（同一份卷 decode→resolve→listenScript）、男女聲照 who、題間停頓（各島用不同秒數）、正在播的那題標亮
// - 念稿預設隱藏、家長按「顯示念稿」＋家長密碼才出來（沒設密碼／密碼錯／密碼對；播放不用密碼）；單題播放；語速；暫停（切掉那句、不再出聲、繼續＝整句重念）、停止；onend 被吞掉照樣往下念
// - 壞連結、沒有聽力題、題庫載不到：寫清楚；375、820、1180 不破版、字 ≥ 11px，截圖
// 用法：node test/paper-listen-browser.js [網站資料夾]；LS_SHOTS＝截圖資料夾；CHROME＝chrome.exe 路徑
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), { spawn } = require('child_process');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), OUT = process.env.LS_SHOTS || '';
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', PD = +process.env.LS_PD || 0;
let ORIGIN = 'http://127.0.0.1', BLOCK = null, nav = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); if (p.endsWith('/')) p += 'index.html';
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const f = path.join(SITE, p); if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
});
let ws, seq = 0; const pend = new Map(), errors = [], log = [];
const cdp = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => pend.set(id, { ok, no, method })); };
async function ev(expr) { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error('eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; }
const size = async (w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await sleep(150); };
const fails = [], assert = (c, m) => { if (!c) fails.push(m); log.push((c ? 'ok ' : 'FAIL ') + m); };
const FIT = `return document.documentElement.scrollWidth <= innerWidth + 1`;
const MINFONT = `let m = 99; document.querySelectorAll('body *').forEach(e => { if (e.offsetParent === null || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return; m = Math.min(m, parseFloat(getComputedStyle(e).fontSize)); }); return m`;
async function shot(name) { if (!OUT) return; const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64')); log.push('shot ' + name); }
const tap = s => ev(`const b = document.querySelector(${JSON.stringify(s)}); if (!b || b.disabled) return 0; b.click(); return 1`);

// 假的 speechSynthesis：每句 dur 毫秒後 onend；swallow>0＝這幾句不送 onend（iPad 吞 onend）；cancel＝正在念的送 onerror
const STUB = `(() => {
  const L = window.__TTS = { log: [], cancels: 0, dur: 25, swallow: 0, cur: [] };
  const voices = [{ name: 'Samantha', lang: 'en-US' }, { name: 'Aaron', lang: 'en-US' }, { name: 'Daniel', lang: 'en-GB' }];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const S = { getVoices: () => voices, addEventListener() {}, removeEventListener() {},
    speak(u) { const now = document.querySelector('.q.now'), e = { t: u.text, v: u.voice && u.voice.name, p: u.pitch, r: u.rate, at: performance.now(), now: now ? +now.dataset.n : 0 }; L.log.push(e);
      if (L.swallow > 0) { L.swallow--; return; }
      L.cur.push(u); u._tm = setTimeout(() => { L.cur = L.cur.filter(x => x !== u); e.end = performance.now(); u.onend && u.onend({}); }, L.dur); },
    cancel() { L.cancels++; const c = L.cur; L.cur = []; c.forEach(u => { clearTimeout(u._tm); u.onerror && u.onerror({}); }); } };
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true });
})();`;

// ---------- Node 端出卷（同 test/paper-core.test.js 的 island：exam.html 的 script＋各科題庫）----------
const read = f => fs.readFileSync(path.join(SITE, f), 'utf8');
function mkLS() { const s = {}; return { getItem: k => (k in s ? s[k] : null), setItem: (k, v) => { s[k] = String(v); }, removeItem: k => { delete s[k]; }, key: i => Object.keys(s)[i] || null, get length() { return Object.keys(s).length; } }; }
function island(isl) {
  const ctx = { console, Date, Math, JSON, setTimeout, clearTimeout, localStorage: mkLS() }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  const done = new Set(), run = f => { f = f.split('?')[0]; if (done.has(f)) return; done.add(f); vm.runInContext(read(f), ctx, { filename: f }); };
  [...read('review/index.html').matchAll(/<script\b[^>]*\bsrc="\.\.\/([^"?]+)/g)].map(m => m[1]).filter(f => !/^(nocopy|kids-auth|syncauto|sync|kids-done|kids-parent-pin|yoda-own|paper-core|migrate\/banner|exam)\.js$/.test(f)).forEach(run);
  run('exam.js'); run('paper-core.js');
  const W = ctx, EX = W.KidsExam, R = EX.ranges(W.KidsCompletion.catalog({ textbook: W.DATA_TEXTBOOK }), W.KidsGrades.only, isl, () => false);
  const by = {}; EX.allUnits(R).forEach(u => (by[u.kind] = by[u.kind] || []).push(u.uid));
  if (by.math) { const S = EX.SRC.math; EX.hostScripts(read(S.host), S.host, S.re).filter(p => S.keep(p.split('?')[0], by.math)).forEach(run); }
  return { W, KP: W.KidsPaper, R };
}
const PAPERS = {};
for (const isl of ['g5', 'g7', 'g8']) {
  const { W, KP, R } = island(isl), keys = KP.scope(R, 'english').flatMap(b => b.units.filter(u => u.on).map(u => u.key));
  const p = KP.make(W, { isl, subj: 'english', units: keys, cats: ['listen', 'mc', 'fill'], seed: 'listen-' + isl, created: 1765843200000 }), enc = KP.encode(p);
  const ans = KP.listenScript(KP.resolve(W, KP.decode(enc)))[0].items;   // 答案卷的念稿（同一份卷 decode 回來）
  PAPERS[isl] = { enc, ans, title: p.title, n: p.sections.filter(s => s.cat === 'listen').reduce((a, s) => a + s.count, 0) };
  if (isl === 'g8') {   // 同一段對話（tb-talk）合成一項：只勾一個單元才抽得到整段
    for (const k of keys) { const t = KP.make(W, { isl, subj: 'english', units: [k], cats: ['listen'], seed: 'talk-' + k, created: 1765843200000 }), e = KP.encode(t), a = KP.listenScript(KP.resolve(W, KP.decode(e)))[0].items;
      if (a.some(it => it.count > 1)) { PAPERS.talk = { enc: e, ans: a, title: t.title, n: t.sections[0].count }; break; } }
  }
  if (isl === 'g5') { const m = KP.make(W, { isl, subj: 'math', units: KP.scope(R, 'math')[0].units.slice(0, 2).map(u => u.key), cats: ['mc'], seed: 'nolisten' }); PAPERS.math = { enc: KP.encode(m) }; }
}

async function open(hash) {
  await cdp('Page.navigate', { url: ORIGIN + '/paper/listen.html?n=' + (++nav) + hash });
  for (let i = 0; i < 150 && !(await ev(`return document.readyState === 'complete' && !!document.querySelector('#ls-list .q, #ls-err')`).catch(() => false)); i++) await sleep(100);
  await ev(`KidsListen._ui.sec = 100; return 1`);
}
const waitIdle = async (ms = 30000) => { const t = Date.now(); while (Date.now() - t < ms && await ev(`return KidsListen._ui.busy`)) await sleep(50); };
const TTS = `return window.__TTS.log.map(e => ({ ...e }))`;

async function playAll(isl, gap) {
  const P = PAPERS[isl], tag = isl === 'talk' ? 'g8 題組卷' : isl + ' 英文';
  await open('#p=' + P.enc);
  const head = await ev(`return { rows: [...document.querySelectorAll('.q')].map(r => r.querySelector('.num').textContent), h1: document.querySelector('h1').textContent, hid: document.querySelectorAll('.txt .hid').length }`);
  assert(P.n > 0 && head.rows.join() === P.ans.map(it => it.label).join() && head.h1.includes(P.title), `${tag}：${P.n} 題聽力、列表＝答案卷題號 ${head.rows.join(' ')}`);
  assert(head.hid === head.rows.length && !(await ev(`return document.querySelector('#ls-list').innerText.includes(${JSON.stringify(P.ans[0].parts[0].say)})`)), `${tag}：念稿預設隱藏`);
  await tap(`#ls-gaps [data-v="${gap}"]`); await ev(`window.__TTS.log = []; return 1`);
  await tap('#ls-all'); await sleep(50);
  assert(await ev(`return document.querySelector('#ls-all').disabled && !document.querySelector('#ls-pause').disabled && [...document.querySelectorAll('.one')].every(b => b.disabled)`), `${tag}：播放中「全部播放」「▶ 這題」不能按、暫停停止可以按`);
  await waitIdle();
  const L = await ev(TTS), sp = await ev(`return ${JSON.stringify(P.ans)}.map(it => it.parts.map(p => GeptTTS.spoken(p.say)))`);
  // 順序和次數：Number n.（或 Numbers a to b.）→ 念稿 → 念稿
  const want = [], who = [], item = [];
  P.ans.forEach((it, i) => {
    want.push(it.count > 1 ? `Numbers ${it.n} to ${it.n + it.count - 1}.` : `Number ${it.n}.`); who.push('N'); item.push(it.n);
    for (let k = 0; k < 2; k++) it.parts.forEach((p, j) => { want.push(sp[i][j]); who.push(p.who || 'N'); item.push(it.n); });
  });
  const got = L.map(e => e.t);
  assert(got.length === want.length && got.every((t, i) => t === want[i]), `${tag}：全部播放順序、每題兩次、文字＝答案卷念稿（${got.length} 句）` + (got.length === want.length ? '' : ` 少/多：${got.length}/${want.length}`) + ' ' + JSON.stringify(got.map((t, i) => t === want[i] ? null : [i, t, want[i]]).filter(Boolean).slice(0, 3)));
  const V = { N: ['Samantha', 1], F: ['Samantha', 1], M: ['Aaron', 1] };
  assert(L.every((e, i) => e.v === V[who[i]][0] && e.p === V[who[i]][1] && e.r === 0.8), `${tag}：男聲 Aaron、女聲／旁白 Samantha，語速預設 0.8（說話的人：${[...new Set(who)].join('')}）`);
  assert(L.every((e, i) => e.now === item[i]), `${tag}：念到哪題，那題標亮 ` + JSON.stringify(L.map((e, i) => e.now === item[i] ? null : [i, e.now, item[i]]).filter(Boolean).slice(0, 3)));
  // 停頓：Number 後 1 秒、兩次之間 2 秒、題間 gap×題數 秒（sec＝100ms；誤差 −5～+90ms）
  const bad = []; let x = 0;
  const chk = (a, b, s, m, lo) => { const d = L[b].at - L[a].end; if (!(lo ? d >= s * 90 : d >= s * 100 - 5 && d <= s * 100 + 90)) bad.push(m + ' ' + Math.round(d) + '/' + s * 100); };
  P.ans.forEach((it, i) => {
    const np = it.parts.length; chk(x, x + 1, 1, it.label + ' Number→念', isl === 'talk');   // 題組卷：只要停夠（≥0.9 秒），負載下拖長不算錯 chk(x + np, x + np + 1, 2, it.label + ' 兩次之間');
    if (i < P.ans.length - 1) chk(x + 2 * np, x + 2 * np + 1, gap * it.count, it.label + ' 題間');
    for (let k = 1; k < np; k++) [x + 1 + k, x + np + 1 + k].forEach(j => { if (L[j].at - L[j - 1].end > 60) bad.push(it.label + ' 同一段對話中間不停'); });
    x += 1 + 2 * np;
  });
  assert(L.length === want.length && !bad.length, `${tag}：Number 後停 1 秒、兩次之間停 2 秒、題間停 ${gap} 秒×題數 ` + bad.slice(0, 4).join('；'));
  assert(await ev(`return !document.querySelector('.q.now') && !document.querySelector('#ls-all').disabled && document.querySelector('#ls-pause').disabled`), `${tag}：播完標亮收掉、按鈕回來`);
  return P;
}

async function main() {
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: STUB });
  await size(1180, 820);
  const groups = [];
  assert(!!PAPERS.talk, 'g8 單一單元出得到同一段對話的題組');
  for (const [isl, gap] of [['g5', 3], ['g7', 5], ['g8', 8], ['talk', 3]]) { const P = await playAll(isl, gap); groups.push(isl + ':' + P.ans.filter(it => it.count > 1).map(it => it.label).join('/')); }
  log.push('info 合併的題組 ' + groups.join(' '));

  // ---- 單題、語速、顯示念稿、暫停、停止、吞 onend（g7：有男女對話）----
  const P = PAPERS.g7, two = P.ans.find(it => it.parts.some(p => p.who === 'M') && it.parts.some(p => p.who === 'F')) || P.ans[1];
  await open('#p=' + P.enc);
  // 念稿要家長密碼：沒設密碼＝叫家長先去設、念稿不出來；密碼錯＝不出來；密碼對＝出來，同一頁之後切換不用再輸入；播放不用密碼
  const SAY = JSON.stringify(P.ans[0].parts[0].say), shown = () => ev(`return document.querySelector('#ls-list').innerText.includes(${SAY})`);
  await ev(`localStorage.removeItem('ks_parent_pin'); localStorage.removeItem('ks_parent_pin_fail'); return 1`); await tap('#ls-show');
  const G0 = await ev(`const g = document.querySelector('#ls-gate'); return { vis: !g.hidden, t: g.innerText, pin: !!document.querySelector('#ls-pin') }`);
  assert(G0.vis && /請先到家長區設定家長密碼/.test(G0.t) && !G0.pin && !(await shown()), '沒設家長密碼：按「顯示念稿」＝寫請先到家長區設定、念稿不出來 ' + JSON.stringify(G0));
  assert(await ev(`return KSParentPin.set('2468', '2468').ok`), '設家長密碼 2468（測試用）');
  await open('#p=' + P.enc); await tap('#ls-show');
  await ev(`document.querySelector('#ls-pin').value = '1111'; document.querySelector('#ls-pin-go').click(); return 1`);
  const G1 = await ev(`return { msg: document.querySelector('#ls-pin-msg').textContent, vis: !document.querySelector('#ls-gate').hidden, hid: document.querySelectorAll('.txt .hid').length }`);
  assert(/密碼不對/.test(G1.msg) && G1.vis && G1.hid === P.ans.length && !(await shown()), '家長密碼錯：念稿不出來、寫密碼不對 ' + JSON.stringify(G1));
  await ev(`window.__TTS.log = []; document.querySelectorAll('.one')[0].click(); return 1`); await waitIdle();
  assert((await ev(`return window.__TTS.log.length`)) === 2 * P.ans[0].parts.length, '沒解鎖照樣能播放（播放不用密碼）');
  await ev(`localStorage.removeItem('ks_parent_pin_fail'); document.querySelector('#ls-pin').value = '2468'; document.querySelector('#ls-pin-go').click(); return 1`);
  assert(await shown() && await ev(`return document.querySelector('#ls-gate').hidden`), '家長密碼對：念稿出來、密碼框收起來');
  const S = await ev(`return { t: document.querySelector('#ls-list').innerText, on: document.querySelector('#ls-show').getAttribute('aria-pressed') }`);
  assert(S.on === 'true' && P.ans.every(it => it.parts.every(p => S.t.includes(p.say))) && (!two.parts.some(p => p.who) || /男：/.test(S.t) && /女：/.test(S.t)), 'g7：按「顯示念稿」每題念稿都出來、對話標男／女');
  await tap('#ls-show'); assert(await ev(`return document.querySelectorAll('.txt .hid').length === document.querySelectorAll('.q').length`), 'g7：再按一次念稿收起來');
  await tap('#ls-show'); assert(await shown() && await ev(`return document.querySelector('#ls-gate').hidden`), '同一頁再打開念稿不用再輸入密碼'); await tap('#ls-show');
  await open('#p=' + P.enc); await tap('#ls-show'); assert(!(await shown()) && await ev(`return !!document.querySelector('#ls-pin')`), '重新整理＝要再輸入家長密碼');
  await tap('#ls-rates [data-v="0.6"]'); await ev(`window.__TTS.log = []; return 1`);
  await ev(`document.querySelector('.q[data-n="${two.n}"] .one').click(); return 1`); await waitIdle();
  const O = await ev(TTS), ws = await ev(`return ${JSON.stringify(two.parts)}.map(p => GeptTTS.spoken(p.say))`);
  assert(O.map(e => e.t).join('|') === ws.concat(ws).join('|') && O.every(e => e.r === 0.6 && e.now === two.n), `g7：「▶ 這題」第 ${two.label} 題念兩次（不念 Number）、語速 0.6、標亮那題`);
  assert(O.length > 1 && Math.abs(O[two.parts.length].at - O[two.parts.length - 1].end - 200) < 90, 'g7：單題兩次之間停 2 秒');
  // 暫停：念到一半按暫停 → 那句切掉、不再出聲；繼續 → 同一句整句重念；停止 → 切掉、按鈕回來、不再出聲
  await tap('#ls-rates [data-v="0.8"]'); await ev(`window.__TTS.log = []; window.__TTS.dur = 400; return 1`);
  await tap('#ls-all'); await sleep(150); await tap('#ls-all');   // 播放中再按一次「全部播放」不會重來
  const c0 = await ev(`return window.__TTS.cancels`); await tap('#ls-pause'); await sleep(900);
  const A = await ev(`return { n: window.__TTS.log.length, t: window.__TTS.log.map(e => e.t), c: window.__TTS.cancels, st: document.querySelector('#ls-status').textContent, b: document.querySelector('#ls-pause').textContent, now: +(document.querySelector('.q.now') || { dataset: {} }).dataset.n }`);
  assert(A.n === 1 && A.c === c0 + 1 && /已暫停/.test(A.st) && /繼續/.test(A.b) && A.now === P.ans[0].n, '暫停：正在念的那句切掉、0.9 秒內不再出聲、寫已暫停、標亮留著 ' + JSON.stringify([A.n, A.c - c0, A.st]));
  await tap('#ls-pause'); await sleep(250);
  const B = await ev(`return window.__TTS.log.map(e => e.t)`);
  assert(B.length === 2 && B[1] === B[0] && B[0] === 'Number ' + P.ans[0].n + '.', '繼續：被切掉的那句整句重念 ' + JSON.stringify(B));
  await sleep(1200); await tap('#ls-pause'); await sleep(300); await tap('#ls-pause');   // 停頓中暫停再繼續
  await sleep(300); const c1 = await ev(`return window.__TTS.cancels`); await tap('#ls-stop'); const n1 = await ev(`return window.__TTS.log.length`); await sleep(1500);
  const C = await ev(`return { n: window.__TTS.log.length, c: window.__TTS.cancels, busy: KidsListen._ui.busy, all: document.querySelector('#ls-all').disabled, ps: document.querySelector('#ls-pause').disabled, now: !!document.querySelector('.q.now'), st: document.querySelector('#ls-status').textContent }`);
  assert(C.n === n1 && C.c > c1 && !C.busy && !C.all && C.ps && !C.now && !C.st, '停止：切掉正在念的、1.5 秒內不再出聲、標亮收掉、按鈕回來 ' + JSON.stringify(C));
  // 吞 onend：第一句不送 onend → gept-tts 用字數估的時間保底，照樣念完
  await ev(`window.__TTS.log = []; window.__TTS.dur = 25; window.__TTS.swallow = 1; return 1`);
  await ev(`document.querySelectorAll('.one')[0].click(); return 1`); await waitIdle(15000);
  const E = await ev(TTS);
  assert(E.length === 2 * P.ans[0].parts.length && !(await ev(`return KidsListen._ui.busy`)), 'onend 被吞掉：保底時間到照樣往下念完 ' + E.length);

  // ---- 三種寬度：版面、字級、截圖（念稿打開、第 1 題標亮）----
  for (const [w, h] of [[375, 812], [820, 1180], [1180, 820]]) {
    await size(w, h); await open('#p=' + PAPERS.talk.enc); await tap('#ls-show'); await ev(`document.querySelector('#ls-pin').value = '2468'; document.querySelector('#ls-pin-go').click(); return 1`);
    await ev(`window.__TTS.dur = 5000; return 1`); await tap('#ls-all'); await sleep(200); await ev(`window.scrollTo(0, 0); return 1`);
    const F = await ev(FIT), m = await ev(MINFONT), btn = await ev(`return Math.min(...[...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.getBoundingClientRect().height))`);
    assert(F && m >= 11 && btn >= 44, `${w}：不破版、最小字 ${m}px、按鈕最矮 ${btn}px`);
    await shot(`listen-${w}.png`); await tap('#ls-stop'); await ev(`window.__TTS.dur = 25; return 1`);
  }
  await size(1180, 820);

  // ---- 打不開的情況 ----
  await open('#p=abc%%%'); let t = await ev(`return document.querySelector('#ls-err') && document.querySelector('#ls-err').innerText`);
  assert(/連結打不開/.test(t || ''), '壞連結：寫「這個連結打不開」');
  await open(''); t = await ev(`return document.querySelector('#ls-err') && document.querySelector('#ls-err').innerText`);
  assert(/連結打不開/.test(t || ''), '沒有 #p：寫「這個連結打不開」');
  await open('#p=' + PAPERS.math.enc); t = await ev(`return document.querySelector('#ls-err') && document.querySelector('#ls-err').innerText`);
  assert(/沒有聽力題/.test(t || ''), '數學卷（沒有聽力）：寫「這份卷子沒有聽力題」');
  await shot('listen-nolisten.png');
  BLOCK = /\/engine\.js/; await open('#p=' + PAPERS.g5.enc); BLOCK = null;
  t = await ev(`return document.querySelector('#ls-err') && document.querySelector('#ls-err').innerText`);
  assert(/題庫載不到/.test(t || '') && await ev(`return !!document.querySelector('#ls-retry')`), '題庫載不到（英文引擎擋掉）：寫「題庫載不到」、有再試一次');
  errors.length = 0;   // 擋掉 engine.js 時題庫檔自己的錯不算
  // 按完再試一次，舊的錯誤畫面還在一下下：等到列表出來（最多 15 秒），不能看到 #ls-err 就停
  await tap('#ls-retry'); for (let i = 0; i < 150 && !(await ev(`return document.readyState === 'complete' && !!document.querySelector('#ls-list .q')`).catch(() => false)); i++) await sleep(100);
  assert(await ev(`return document.querySelectorAll('#ls-list .q').length`) === PAPERS.g5.ans.length, '再試一次（網路好了）＝列表出來');
}

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'lsb-'));
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); ORIGIN = 'http://127.0.0.1:' + srv.address().port;
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PD}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const devPort = () => PD || fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0];   // port 0：Chrome 挑好的 port 寫在 profile 裡
  let code = 0;
  try {
    let tgt; for (let i = 0; i < 60 && !tgt; i++) { try { tgt = (await (await fetch(`http://127.0.0.1:${devPort()}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { } if (!tgt) await sleep(250); }
    ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', m => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.no(new Error(p.method + ': ' + d.error.message)) : p.ok(d.result); }
      else if (d.method === 'Fetch.requestPaused') { const u = d.params.request.url; if (u.startsWith(ORIGIN) && !(BLOCK && BLOCK.test(u))) cdp('Fetch.continueRequest', { requestId: d.params.requestId }).catch(() => { }); else cdp('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' }).catch(() => { }); }
      else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error: ' + JSON.stringify(d.params.args).slice(0, 300));
    });
    await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await main();
    assert(!errors.length, 'no JS errors ' + errors.join(' | '));
    if (fails.length) throw new Error(fails.length + ' 項沒過');
  } catch (e) { code = 1; console.error('FAIL ' + e.message); if (errors.length) console.error(errors.join('\n')); }
  log.forEach(l => console.log(l));
  console.log(code ? 'paper-listen-browser FAILED' : 'paper-listen-browser OK (' + log.filter(l => /^ok/.test(l)).length + ' checks)');
  try { ws && ws.close(); } catch (e) { } if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill();   // 只關自己開的那個 PID
  srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { } process.exit(code); }, 500);
})();
