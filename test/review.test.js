// node test/review.test.js — 🔁 複習區（2026-12-31，review/）：舊網址轉址、以前的錯題一定放進考卷、題數／只出線上題、範圍跟著卷子走、頁面接線
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..')), read = f => fs.readFileSync(path.join(SITE, f), 'utf8');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; if (fail < 60) console.error('FAIL review: ' + m); } };

// ---------- 舊網址 → 複習區 ----------
const { target } = require(path.join(SITE, 'review/old.js'));
const OLD = [
  ['exam.html', '', '', '?x=1'], ['exam.html', '?u=mg:g5a6', '', '?u=mg%3Ag5a6'], ['exam', '', '', '?x=1'], ['paper/make.html', '', '', '?x=1'], ['index.html', '', '#parent/paper', '?x=1'],
  ['index.html', '', '#s/science/mock/test', '?s=science&i=g5'], ['index.html', '', '#s/social/mock', '?s=social&i=g5'], ['mindmap/social.html', '?mock=1', '', '?s=social&i=g5'], ['mindmap/science.html', '?mock=1', '', '?s=science&i=g5'],
  ['mindmap/science7.html', '?mock=sel', '', '?s=science&i=g7'], ['index.html', '', '#s/science/mock-j1/test', '?s=science&i=g7'], ['index.html', '', '#s/science/mock-j2', '?s=science&i=g8']
];
['g5a', 'g5b', 'g6a', 'g6b', 'g7a', 'g7b', 'g8a', 'g8b', 'g9a', 'g9b'].forEach(b => { const i = /^g[56]/.test(b) ? 'g5' : b.slice(0, 2), r = `?s=math&i=${i}&b=${b}`; OLD.push(['index.html', '', `#s/math/${b}r/test`, r], ['math/grade.html', '?r=' + b, '', r]); });
[1, 2, 3].forEach(n => { OLD.push(['index.html', '', `#s/math/j${n}-mock/test`, '?s=math&i=g' + (n + 6)]); ['g7a', 'g7b'].forEach(b => { OLD.push(['index.html', '', `#s/social/s7m-${b}${n}/test`, `?s=social&i=g7&b=${b}`], ['social7/unit.html', `?mock=${b}${n}`, '', `?s=social&i=g7&b=${b}`], ['index.html', '', `#tb/en-${b}-m${n}/test`, `?s=english&i=g7&b=${b}`]); }); ['g8a', 'g8b'].forEach(b => OLD.push(['', '', `#tb/en-${b}-m${n}/test`, `?s=english&i=g8&b=${b}`])); });
['g7a', 'g8b'].forEach(b => OLD.push(['chinese/jh/jh.html', `?mock=hl-${b}-m1`, '', `?s=chinese&i=${b.slice(0, 2)}&b=${b}`]));
OLD.forEach(([p, s, h, w]) => { const t = target(p, s, h); ok(t === w, `舊網址 ${p}${s}${h} → ${t}（要 ${w}）`); });
// 還在用的網址不能被轉走
[['index.html', '', ''], ['index.html', '', '#home'], ['index.html', '', '#s/math/g5a6/test'], ['index.html', '', '#s/math/test'], ['index.html', '', '#s/social/review/mistakes'], ['index.html', '', '#tb/en-g7a-u1/test'], ['index.html', '', '#parent/report'], ['math/grade.html', '?u=g5a6&m=test', ''],
  ['mindmap/social.html', '?u=u3', ''], ['mindmap/science7.html', '?u=g7a21', ''], ['social7/unit.html', '?u=g7ag1&tab=test', ''], ['chinese/jh/jh.html', '?u=hl-g7a-u1', ''], ['review/index.html', '?s=math', ''], ['paper/print.html', '', '#p=x'], ['paper/take.html', '', '#p=x&m=p'], ['paper/listen.html', '', '#p=x'], ['gept/index.html', '', '']]
  .forEach(([p, s, h]) => ok(target(p, s, h) === '', `不能轉：${p}${s}${h}`));
['index.html', 'exam.html', 'paper/make.html', 'math/grade.html', 'mindmap/social.html', 'mindmap/science.html', 'mindmap/science7.html', 'social7/unit.html', 'chinese/jh/jh.html'].forEach(f => ok(/<head>[\s\S]*review\/old\.js[\s\S]*<\/head>/.test(read(f)), f + ' <head> 有載 review/old.js'));

// ---------- 站上沒有舊入口 ----------
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/<!--[\s\S]*?-->/g, '');
['app.js', 'subjects.js', 'island.js', 'assistant-core.js', 'exam.js', 'math/grade.html', 'paper/print.js', 'paper/take.js', 'paper/listen.js', 'paper/print.html', 'paper/take.html', 'paper/listen.html'].forEach(f => {
  const s = strip(read(f)); ok(!/["'`/]exam\.html|make\.html|#parent\/paper|html\?mock=|我要出考卷/.test(s), f + '：沒有連到舊的複習入口');
});
ok(/ht-review/.test(read('app.js')) && /review\/index\.html/.test(read('island.js')), '首頁和學習島都有複習區入口');

// ---------- 出卷：以前的錯題一定在裡面 ----------
function mkLS() { const s = {}; return { s, getItem: k => (k in s ? s[k] : null), setItem: (k, v) => { s[k] = String(v); }, removeItem: k => { delete s[k]; }, key: i => Object.keys(s)[i] || null, get length() { return Object.keys(s).length; } }; }
function site() {
  const ctx = { console, Date, Math, JSON, setTimeout, clearTimeout, localStorage: mkLS() }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  const done = {}, run = f => { f = f.split('?')[0]; if (done[f]) return; done[f] = 1; vm.runInContext(read(f), ctx, { filename: f }); };
  [...read('review/index.html').matchAll(/<script\b[^>]*\bsrc="\.\.\/([^"?]+)/g)].map(m => m[1]).filter(f => !/^(nocopy|kids-auth|syncauto|sync|kids-done|kids-parent-pin|yoda-own|migrate\/banner|exam|paper-core)\.js$/.test(f)).forEach(run); run('exam.js'); run('paper-core.js');
  ctx.load = keys => { const EX = ctx.KidsExam, by = {}; keys.map(ctx.KidsPaper.unitOf).forEach(u => (by[u.kind] = by[u.kind] || []).push(u.uid));
    Object.keys(by).forEach(k => { const S = EX.SRC[k]; if (!S) return; if (S.host) EX.hostScripts(read(S.host), S.host, S.re).filter(p => !S.keep || S.keep(p.split('?')[0], by[k])).forEach(run); if (S.unitFile) by[k].forEach(u => { const f = S.unitFile(u, ctx); if (f) run(f); }); });
    (by.math || []).forEach(u => (EX.MK_LIB[u] || []).forEach(run)); };
  return ctx;
}
const ids = p => p.sections.flatMap(s => s.qs.map(q => q[1]));
const make = (W, o) => { const a = W.KidsPaper.avail(W, o.units, { mk: true }); return W.KidsPaper.make(W, Object.assign({ isl: 'g5', weak: { on: true }, cats: W.KidsPaper.CATS.filter(c => a[c] && !(o.online && W.KidsPaper.OFFLINE[c])) }, o)); };
Object.keys(require(path.join(SITE, 'exam.js')).MK_LIB).forEach(u => require(path.join(SITE, 'exam.js')).MK_LIB[u].forEach(f => ok(fs.existsSync(path.join(SITE, f)), '做錯題要載的檔在：' + f)));
{
  const W = site(), KP = W.KidsPaper, K = W.KidsMistakes, U = ['mg:g5a2', 'mg:g5a3', 'mg:g5a4', 'mg:g5a6']; W.load(U);
  // 每一種數學錯題都放得進去、答案對得上
  const add = (id, p) => { K.record('math', id, false, p); return id; }, wrong = [];
  const fa = W.FA.gen('msub'); wrong.push(add(fa.id, W.FA.mkEntry(fa).p));
  const fr = W.FRC.make('lcd'); wrong.push(add(fr.id, W.FRC.mkEntry(fr).p)); const fw = W.FRC.makeWord(0, Math.random); wrong.push(add(fw.id, W.FRC.mkEntry(fw).p));
  ['circle', 'range', 'wlcm', 'lcm', 'board', 'wceil'].forEach(k => { const q = W.MUL.make(k); wrong.push(add(q.id, W.MUL.mkEntry(q).p)); });
  wrong.push(add('gcd:24,36', { type: 'gcd', nums: [24, 36], mode: 'both', q: '' }), add('gcd:12,18,30:gcd', { type: 'gcd', nums: [12, 18, 30], mode: 'gcd', q: '' }));
  const gw = W.GW.make('share', 1, Math.random); wrong.push(add(gw.id, { type: 'gcdword', t: gw.tid, v: gw.v, q: '' }));
  const pp = W.PAPER.PAPER.filter(q => q.id === 'C')[0], pe = W.PAPER.mkEntry(pp, 'p'); wrong.push(add(pe.id, pe.p));
  const bank = W.MG.bank('g5a6').filter(q => q.t === 'num' && !q.ext)[0], be = W.MG.mkEntry(bank); wrong.push(add(be.id, be.p));
  const p = make(W, { subj: 'math', units: U, seed: 'a', n: 40, range: '五上 單元二、三、四、六' }), got = ids(p);
  wrong.forEach(id => ok(got.includes(id), '數學錯題有放進考卷：' + id));
  const e = KP.encode(p), back = KP.decode(e); ok(back && JSON.stringify(ids(back)) === JSON.stringify(got) && back.range === '五上 單元二、三、四、六', '考卷編成網址再打開，題目和範圍一樣');
  // 換一台（沒有錯題本）打開也看得到同一份
  const X = site(); X.load(U); const R = X.KidsPaper.resolve(X, back); ok(R.missing === 0 && R.sections.reduce((n, s) => n + s.items.length, 0) === got.length, '別台裝置打開，錯題也在（少 ' + R.missing + ' 題）');
  const items = R.sections.flatMap(s => s.items), right = q => { const x = q.x; return x.t === 'mc' ? q.ord.indexOf(x.a) : x.t === 'frac' ? { w: x.a[0] || '', n: x.a[1] || '', d: x.a[1] ? x.a[2] : '' } : x.t === 'list' ? x.a.join('、') : x.t === 'num' ? x.a + (x.f || '') : x.a; };
  items.filter(q => q.x).forEach(q => { ok(X.KidsExam.judge(X, q, right(q)).ok, '正解判對：' + q.id + ' ' + JSON.stringify(right(q))); ok(!X.KidsExam.judge(X, q, q.type === 'mc' ? (right(q) + 1) % q.ord.length : q.type === 'frac' ? { w: 9, n: 1, d: 97 } : '99999').ok && !X.KidsExam.judge(X, q, null).ok, '亂答、沒答判錯：' + q.id); ok(q.stem && q.ans && !/undefined|NaN|\{\d\}/.test(q.stem + q.ans + q.why), '題目和正解都有字：' + q.id + ' ' + q.stem + '｜' + q.ans); });
  // 記錯題：答對三次畢業、別台沒有這題就不記
  const it = W.KidsPaper.resolve(W, p).sections.flatMap(s => s.items).filter(q => q.id === fa.id)[0]; [1, 2, 3].forEach(() => W.KidsExam.mistake(W, it, true, {})); ok(K.loadAll().math[fa.id].d === 1, '複習區答對三次，錯題畢業');
  ok(!ids(make(W, { subj: 'math', units: U, seed: 'b', n: 40 })).includes(fa.id), '畢業的錯題不再放');
  ok(X.KidsExam.mistake(X, items.filter(q => q.x)[0], false, {}) === null && !Object.keys(X.KidsMistakes.loadAll().math || {}).length, '別台沒有這一筆錯題就不記');
  // 題數少、線上模式也要有錯題；沒有錯題就全部新題
  const p10 = make(W, { subj: 'math', units: U, seed: 'c', n: 10, online: true }), live = KP.liveIds(W), k = ids(p10).filter(i => live[i]).length; ok(ids(p10).length === 10 && k >= 4 && k <= 6, '10 題的線上複習有大約一半是錯題：' + k);
  ok(p10.sections.every(s => !KP.OFFLINE[s.cat]), '線上複習沒有只能印的大題');
  const p0 = make(X, { subj: 'math', units: U, seed: 'd', n: 20 }); ok(ids(p0).length === 20 && p0.weakInfo.fromMistakes === 0, '沒有錯題＝全部新題、題數不變');
  // 一份卷裡沒有題目文字一樣的題
  for (let i = 0; i < 30; i++) { const s = KP.resolve(W, make(W, { subj: 'math', units: U, seed: 'dup' + i })).sections.flatMap(x => x.items.map(q => q.stem.replace(/<svg[\s\S]*?<\/svg>/g, ''))); ok(new Set(s).size === s.length, '一份卷沒有重複的題 #' + i); }
}
{ // 社會、自然：考考自己（w）、背架構（a）、閃卡（F）、練習題（q）
  const W = site(), K = W.KidsMistakes, U = ['mm:social:u1', 'mm:social:u2']; W.load(U);
  const l = W.DATA_SOCIAL.units[0].lessons[0].topics[0], w = 'u1|w|' + l.id + '-p1|福爾摩沙'; K.record('social', w, false, { u: 'u1', k: 'w', pid: l.id + '-p1', ci: 0, a: '福爾摩沙', s: l.points[1].t });
  K.record('social', 'u1|F|u1-01', false, { u: 'u1', k: 'F', s: '全世界的陸地分成五塊大的。', a: '五大洲' }); K.record('social', 'u1|a|' + l.id, false, { u: 'u1', k: 'a', s: '五上單元一 › 第 1 課 › ___', a: l.title });
  const p = make(W, { subj: 'social', units: U, seed: 's' }), g = ids(p); ['u1|F|u1-01', 'u1|a|' + l.id, w].forEach(id => ok(g.includes(id), '社會錯題有放進考卷：' + id));
  const R = W.KidsPaper.resolve(W, W.KidsPaper.decode(W.KidsPaper.encode(p))), q = R.sections.flatMap(s => s.items).filter(x => x.id === w)[0];
  ok(q && !q.stem.includes('福爾摩沙') && W.KidsExam.judge(W, q, '福爾摩沙').ok && W.KidsExam.judge(W, q, '福爾摩莎').ok, '填空題不露答案、別的寫法也收');
}
{ // 英文、國語：題庫裡的題
  const W = site(), KP = W.KidsPaper, U = ['tb:' + W.DATA_TEXTBOOK[0].id]; W.load(U); const all = ids(KP.make(W, { isl: 'g5', subj: 'english', units: U, cats: ['fill', 'mc'], seed: 'x', n: 6 })), id = all[0];
  W.localStorage.setItem('ke_mistakes', JSON.stringify({ [id]: { c: 0, w: 1, t: 1, u: 1 } })); for (let i = 0; i < 20; i++) ok(ids(make(W, { subj: 'english', units: U, seed: 'e' + i, n: 10, online: true })).includes(id), '英文錯題每次都在 #' + i);
  const C = ['c5zy']; W.load(C); W.KidsMistakes.record('chinese', 'c5zy-01', false, null); for (let i = 0; i < 20; i++) ok(ids(make(W, { subj: 'chinese', units: C, seed: 'c' + i, n: 10 })).includes('c5zy-01'), '國語錯題每次都在 #' + i);
}
{ // 網址帶進來的題目：格式不對不收、內容一律跳脫
  const W = site(), EX = W.KidsExam, KP = W.KidsPaper; W.load(['mg:g5a2']); const x = { t: 'num', s: '<img src=x onerror=alert(1)>', a: 1, w: '<b>x</b>', f: '<i>', g: 'math' }, q = EX.mkItem('mg:g5a2', 'gcd:1,2', x), j = EX.judge(W, q, '2');
  ok(EX.mkOk(x) && !/<img|<b>|<i>/.test(q.stem + q.suf + j.ans + j.why), '題目字串不會變成網頁標籤');
  [null, {}, { t: 'num', s: 'a', a: '1', g: 'math' }, { t: 'mc', s: 'a', a: 5, o: ['1', '2'], g: 'math' }, { t: 'zz', s: 'a', a: 1, g: 'math' }, { t: 'num', s: 'a', a: 1, g: '__proto__' }, { t: 'num', s: 'x'.repeat(601), a: 1, g: 'math' }].forEach(b => ok(!EX.mkOk(b), '壞的題目不收：' + JSON.stringify(b).slice(0, 60)));
}
ok(/iamtwispin@gmail\.com/.test(read('review/index.html')) && /data-yoda-own/.test(read('review/index.html')), '頁尾有客服信箱和版權');
ok(!/kids_review/.test(read('syncmerge.js') + read('sync.js')), '複習區的設定只在這台、不同步');
console.log(`review: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
