// day-done.test.js — ⭐ 我今天完成了哪些學習和練習（kids-daily.js dayView／dayBody；app.js #day、#parent/day）：node test/day-done.test.js
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm'), assert = require('assert');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const SM = require(path.join(root, 'syncmerge.js')), KD = require(path.join(root, 'kids-daily.js'))._core;
let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };
const DAY = 864e5, NOW = Date.UTC(2026, 11, 26, 4), today = SM.ddDay(NOW), at = k => NOW - k * DAY, dOf = k => SM.ddDay(at(k));
const add = (dd, dev, k, code, right, wrong) => { for (let i = 0; i < right + wrong; i++) dd = SM.ddAdd(dd, dev, at(k), code, i < right); return dd; };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// 舊的先記（ddAdd 會砍掉比那一筆早 90 天的）；兩台：iPad、電腦
let dd = {};
dd = add(dd, 'iPad', 40, 'e', 5, 0);
dd = add(dd, 'iPad', 3, 'e', 24, 6); dd = add(dd, 'iPad', 3, 'd', 20, 0); dd = add(dd, 'iPad', 3, 'j', 5, 0); dd = add(dd, 'iPad', 3, 'p', 5, 0); dd = add(dd, 'iPad', 3, 'f', 5, 0); dd = add(dd, 'iPad', 3, 'm', 4, 1);
dd = add(dd, 'pc', 3, 'm', 3, 2); dd = add(dd, 'pc', 3, 'g', 8, 2); dd = add(dd, 'pc', 3, 'w', 1, 0); dd = add(dd, 'pc', 3, 'c', 2, 0);
dd = add(dd, 'iPad', 0, 'm', 2, 1); dd = add(dd, 'iPad', 0, 'r', 4, 0);
let R = {};
for (let i = 0; i < 30; i++) R = KD.rangeAdd(R, dOf(3), at(3) + i * 1000, 'english', { id: 'words:time', name: '單字：時間' }, i < 24);
for (let i = 0; i < 5; i++) R = KD.rangeAdd(R, dOf(3), at(3) + 60000 + i * 1000, 'math', { id: 'mg:g5a8', name: '整數四則運算' }, true);
for (let i = 0; i < 3; i++) R = KD.rangeAdd(R, today, at(0) + i * 1000, 'math', { id: 'mg:g5a3', name: '倍數<b>' }, true);
R = KD.rangeAdd(R, today, at(0) + 9000, 'english', { id: 'words:food', name: '單字：食物' }, true);   // 只重做學會的題（r）：英文沒有算題數
R.s = SM.duAdd({}, dOf(3), 'geo:m2.p2', at(3));   // 別台練的地理（同步的 du）
const log = [{ id: 'w:old:hear', y: 'hear', ok: 1, t: at(20) }].concat(Array.from({ length: 20 }, (_, i) => ({ id: 'w:a' + i + ':hear', y: 'hear', ok: 1, t: at(3) + i })));
const NM = { 'geo:m2': '比例尺' }, base = { dd, log, agg: {}, learned: {}, ev: {}, today, dg: {}, done: { zh: { 'zh1-01': at(3), 'zh1-02': at(3) + 5 } }, full: {}, main: 'G5', range: R, name: (sk, id) => NM[id] || (R.u[id] !== id && R.u[id]) || '' };
const dv = (day, x) => KD.dayView(Object.assign({}, base, x), day), rep = (day, x) => KD.view(Object.assign({}, base, x)).rows.find(r => r.day === day), sub = (v, k) => v.subj.find(s => s.name === k);

// ---- 過去某天、兩台加總、單元、打勾 ----
{
  const v = dv(dOf(3)), h = KD.dayBody(v), t = text(h);
  ok(v.st === '' && sub(v, '數學').n === 10 && sub(v, '數學').pct === 70, '兩台加總：數學 5＋5 題、答對 7 ' + JSON.stringify(sub(v, '數學')));
  ok(sub(v, '英文').units.join() === '單字：時間' && sub(v, '地理').units.join() === '比例尺', '單元：這台的名稱、別台的地理單元（du）');
  ok(v.miss && /有些題目看不到是哪個單元/.test(t), '數學有 5 題是別台做的 → 一句說明');
  ok(sub(v, '英文').done.map(x => x.key).join() === 'e,L' && sub(v, '數學').done.length === 1 && sub(v, '地理').done.length === 1 && sub(v, '國語').done[0].key === 'r', '完成的項目掛在那一科 ' + JSON.stringify(v.subj.map(s => [s.name, s.done.map(d => d.key)])));
  ok(/清單 ✓ 英文・✓ 🎧 英文聽力/.test(t) && /✓ 閱讀 2 篇/.test(t) && /✓ 地理 1 組/.test(t), t);
  ok(/清單沒做完： ?歷史 0\/1 話 ?📖 英文閱讀 0\/1 篇 ?財商 0\/1 單元/.test(t) && !v.unsure.length, '沒做完的一行 ' + t);
}
// 先寫做完的、再列沒做完的；0 項就不寫那行
{
  const h = KD.dayBody(dv(dOf(3))), z = KD.dayBody(dv(today, { dd: {}, log: [], done: {}, range: {} }));
  ok(/id="dayDone"><b>✓ 英文　✓ 🧮 四則運算　/.test(h), '第一行＝做完的項目 ' + h.slice(0, 400));
  ok(h.indexOf('id="dayDone"') > 0 && h.indexOf('id="dayDone"') < h.indexOf('id="dayTodo"') && !/dayDone/.test(z), '做完的在前面；0 項不寫');
}
// ---- 跟家長報告同一天的數字一致（題數、答對率、清單幾項）----
[0, 3, 40].forEach(k => {
  const d = dOf(k), v = dv(d), r = rep(d), t = text(KD.dayBody(v)), m = /完成 (\d+\/\d+)/.exec(r.check);
  ok(v.n === r.n && v.pct === r.pct && v.subj.filter(s => s.n).map(s => s.name + s.n + '/' + s.pct).join() === r.subj.map(s => s.name + s.n + '/' + s.pct).join(), '題數一致 ' + d);
  ok(m && t.startsWith(`清單完成 ${m[1]} 項・練了 ${r.n} 題・答對 ${r.pct}%`), `清單幾項一致 ${d}：${m && m[1]}｜${t.slice(0, 40)}`);
});
{
  const b = KD.weekBoard({ dd, log, today, dg: {}, done: base.done, full: {}, main: 'G5', range: R }), c = b.cells.find(x => x.day === dOf(3)), v = dv(dOf(3));
  ok(c.doneN === v.c.doneN && c.total === v.c.total, '跟「這一週」那一格一致');
}
// ---- 今天：只重做學會的題＝複習；單元名稱跳脫 ----
{
  const v = dv(today), h = KD.dayBody(v), t = text(h);
  ok(sub(v, '英文').n === 0 && /英文 複習 單字：食物/.test(t) && /另外複習了 4 題學會的題/.test(t), '重做學會的題 ' + t);
  ok(h.includes('倍數&lt;b&gt;') && !h.includes('倍數<b>') && !v.miss, '名稱跳脫、沒有缺單元的說明');
  ok(/清單還沒做完：/.test(t) && v.min === dOf(40), '今天＝「還沒做完」；最早一天＝40 天前');
}
// ---- 沒練習、沒有紀錄、還沒到、完全沒紀錄 ----
ok(dv(dOf(2)).st === 'off' && text(KD.dayBody(dv(dOf(2)))) === '這一天沒有練習。', '那天沒練');
ok(dv(dOf(41)).st === 'none' && /這一天沒有紀錄，最早只看得到 11\/16/.test(KD.dayBody(dv(dOf(41)))), '比最早的紀錄還早 ' + KD.dayBody(dv(dOf(41))));
ok(/還沒到/.test(KD.dayBody(dv(KD.shift(today, 1)))), '明天');
{ const z = dv(today, { dd: {}, log: [], done: {}, range: {} }); ok(z.min === today && /今天還沒開始練習/.test(KD.dayBody(z)) && /清單還沒做完/.test(KD.dayBody(z)), '新帳號的今天'); ok(/還沒有紀錄/.test(KD.dayBody(dv(dOf(1), { dd: {}, log: [], done: {}, range: {} }))), '新帳號選昨天'); }
// ---- 沒有單元名（換一台看）：照樣有科目和題數 ----
{ const v = dv(dOf(3), { range: {} }), t = text(KD.dayBody(v)); ok(sub(v, '數學').n === 10 && !sub(v, '數學').units.length && v.miss && /英文 30 題 答對 80%/.test(t), '別台看 ' + t); }
// ---- 跨日：今天變成昨天，數字不變、換成新的今天 ----
{
  const t2 = KD.shift(today, 1), a = dv(today), b = dv(today, { today: t2 }), c = dv(t2, { today: t2 });
  ok(a.n === b.n && a.pct === b.pct && a.c.doneN === b.c.doneN && c.st === 'off' && c.n === 0 && /清單沒做完/.test(KD.dayBody(b)), '跨日');
  ok(SM.ddDay(Date.UTC(2026, 11, 26, 15, 59)) === '261226' && SM.ddDay(Date.UTC(2026, 11, 26, 16)) === '261227', '台北半夜 12 點換日');
}
// ---- 看不出來的不說沒做完 ----
{
  const v = dv(dOf(3), { log: log.slice(1) }), t = text(KD.dayBody(v));   // 那天是 ke_log 最舊的一天：聽力可能被壓縮掉一半
  ok(v.unsure.length === 1 && !v.c.rows.some(r => r.key === 'L') && /🎧 英文聽力：那天的紀錄不夠，看不出有沒有做完/.test(t), '聽力紀錄不夠 ' + t);
  const f = dv(dOf(3), { full: { h: true } }); ok(f.unsure.map(x => x.key).join() === 'h' && !f.todo.some(x => x.key === 'h'), '歷史現在全部學會了 → 過去那天看不出來');
  ok(dv(today, { full: { h: true } }).subj.find(s => s.name === '歷史').done[0].full, '今天全部學會了＝算完成');
  // 單字現在全部學會了、句型沒到 → 句型確定沒做到，還是沒做完
  const S = add(add({}, 'iPad', 3, 'e', 30, 0), 'iPad', 3, 'p', 5, 0); ok(dv(dOf(3), { dd: S, full: { d: true } }).todo.some(x => x.key === 'e') && dv(dOf(3), { dd: S, full: { d: true, j: true } }).unsure.some(x => x.key === 'e'), '其中的項目分開判');
}
// ---- 目標：用當天生效的；只留 3 筆，更早的不拿預設值判 ----
{
  const g = (d, e) => ({ [d]: `${e},20,1,0,0,0,10,10,0,0,0,0,0` }), dg = Object.assign(g(dOf(10), 30), g(dOf(1), 50));
  const T = dv(dOf(3), { dg }), e = T.c.rows.find(r => r.key === 'e'); ok(e.goal === 30 && e.done && !T.lost, '3 天前用 10 天前設的 30 題，不是昨天改的 50');
  const L = dv(dOf(40), { dg: Object.assign({}, dg, g(dOf(5), 40)) }), t = text(KD.dayBody(L)); ok(L.lost && !L.c && !/沒做完：/.test(t) && /清單：那天的紀錄不夠/.test(t) && /英文 5 題/.test(t), '3 筆都比那天新 → 不判 ' + t);
}
// ---- 上線前（11/03 以前）：英文從 ke_log 回算、其他科只知道有練 ----
{
  const old = '261020', T = Date.UTC(2026, 9, 20, 4), o = { log: [{ id: 'w:x:zh2en', ok: 1, t: T }, { id: 'w:y:zh2en', ok: 0, t: T }], ev: { [old]: { math: 1 } } }, v = dv(old, o), t = text(KD.dayBody(v));
  ok(/練了 2 題・答對 50%/.test(t) && !/清單/.test(t) && /數學 有練習（題數沒有記到）/.test(t), t);
}
// ---- 國中主年級：國文、國一英文 ----
{ const v = dv(dOf(3), { main: 'J1' }); ok(v.c.rows.some(r => r.name === '國一英文') && !v.todo.some(r => /歷史|財商/.test(r.name)) && sub(v, '國文'), '國一'); }
ok(KD.isDay('261226') && !KD.isDay('260231') && !KD.isDay('abc') && !KD.isDay('') && !KD.isDay(undefined), '網址帶的日子');

// ---- 瀏覽器那一半（沙箱）：跟家長頁同一份資料、沒登入、亂打的日子、不寫任何紀錄 ----
{
  const st = {}, writes = []; st.kids_daily = JSON.stringify(dd); st.kids_daily_range = JSON.stringify(R); st.ke_log = JSON.stringify(log); st.kids_done = JSON.stringify(base.done);
  let inn = true; const FD = class extends Date { constructor(...a) { super(...(a.length ? a : [NOW])); } static now() { return NOW; } };
  const sb = { console, Date: FD, Object, JSON, Math, Array, Set, Map, URL, atob, document: {}, location: { href: 'https://x.test/index.html#day' }, KESyncMerge: SM, KidsCompletion: { GEO_UNITS: [['m2', '比例尺', '']] }, KidsAuth: { configured: () => true, isLoggedIn: () => inn, loginUrl: u => 'login.html?back=' + encodeURIComponent(u) },
    localStorage: { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { writes.push(k); st[k] = String(v); } }, addEventListener() { } };
  sb.window = sb; vm.runInNewContext(read('kids-daily.js'), sb); const K = sb.KidsDaily, a = K.dayHtml(dOf(3)), r = K.html(true);
  ok(/value="2026-12-23"/.test(a) && /min="2026-11-16" max="2026-12-26"/.test(a) && /比例尺/.test(a), 'dayHtml：日期框範圍 ' + a.slice(0, 500));
  ok(r.includes(`共 ${rep(dOf(3)).n} 題`) && a.includes(`練了 ${rep(dOf(3)).n} 題`) && /完成 5\/8 項/.test(r) && /清單完成 5\/8 項/.test(a), '每日學習紀錄卡和這頁一致');
  ok(['', 'abc', '269999', undefined].every(x => /value="2026-12-26"[\s\S]*今天<\/h2>/.test(K.dayHtml(x))), '亂打的日子＝今天');
  {   // 換日子：鍵盤打年份打到一半（0002、0202 年）不動；打完、清掉都對
    const el = {}, root = { querySelector: s => (el[s] = el[s] || { value: '' }) }, urls = []; sb.history = { replaceState: (a, b, u) => urls.push(u) }; root.querySelector('#dayIn').value = '2026-12-26'; K.bindDay(root, '#day');
    const type = v => { el['#dayIn'].value = v; el['#dayIn'].onchange(); return [el['#dayIn'].value, urls.length].join(); };
    ok(type('0002-12-23') === '0002-12-23,0' && type('0202-12-23') === '0202-12-23,0' && type('2026-12-23') === '2026-12-23,1' && urls[0] === '#day/261223' && type('') === '2026-12-26,2' && urls[1] === '#day', '打年份 ' + urls);
    el['#dayPrev'].onclick(); ok(el['#dayIn'].value === '2026-12-25' && urls[2] === '#day/261225' && !el['#dayNext'].disabled, '◀');
  }
  // 結果頁共用（after）：真的打勾才說完成；國中主年級、沒登入只給按鈕
  {
    const F = (n, x) => { st.kids_daily = JSON.stringify(add({}, 'iPad', 0, 'v', n, 0)); Object.assign(st, x); return K.after('h', '../'); }, keep = Object.assign({}, st);
    const no = F(0), yes = F(1);
    ok(!no.ok && !no.line && /href="\.\.\/index\.html"/.test(no.btn) && !/primary/.test(no.btn), '歷史還沒做：不說完成 ' + JSON.stringify(no));
    ok(yes.ok && /今天的「歷史」完成了/.test(yes.line) && /primary/.test(yes.btn), '歷史做完：說完成、主按鈕回首頁 ' + JSON.stringify(yes));
    const j = F(0, { ke_settings: '{"gtrack":"J1"}' }); ok(j.ok && !j.line && /primary/.test(j.btn), '國中：只給按鈕 ' + JSON.stringify(j));
    Object.keys(st).forEach(k => delete st[k]); Object.assign(st, keep); writes.length = 0;
  }
  inn = false; const g = K.dayHtml(dOf(3)); ok(/登入以後/.test(g) && /href="login\.html\?back=/.test(g) && !/dayIn|練了/.test(g), '沒登入');
  ok(!writes.length, '只讀，不寫 localStorage ' + writes);
}
// ---- 接線 ----
{
  const a = read('app.js');
  ok(a.split('我今天完成了哪些學習和練習').length >= 3 && a.includes("dayTile('ht-day', '#day')") && a.includes("dayTile('pgDay', '#parent/day', todayDone())") && a.includes('day: pDay }'), '首頁、家長區兩顆同樣的按鈕');
  ok(/function pParent\(sub, sub2\) \{\n\s*if \(!parentOk\) return pGate\(\);/.test(a), '家長區先過密碼');
}
console.log('day-done: ' + n + ' checks passed');
