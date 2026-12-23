// 🏝️ 三座年級島：科目頁只列這座島的冊（12-04 DECISIONS；subjects.js byGrade → KidsGrades.only）：node test/subject-islands.test.js
//   vm 載 grades.js＋登記檔＋課本資料＋subjects.js（假 DOM），三座島 × 數學／英文／國文／社會／自然，看 #tab-body 列出哪些冊；登記檔 ready 照檔案現算
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };

const store = {}, els = {};
const el = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', hidden: false, offsetHeight: 50, isConnected: true, style: { setProperty() { } },
  classList: { add() { }, remove() { }, toggle() { }, contains: () => false }, setAttribute() { }, getAttribute: () => null, addEventListener() { },
  insertAdjacentHTML(p, h) { this.innerHTML += h; }, querySelector: () => null, querySelectorAll: () => [], appendChild() { }, remove() { } });
const et = new EventTarget();
const ctx = { console, Event, CustomEvent, EventTarget, URLSearchParams, setTimeout, clearTimeout,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  location: { hash: '', search: '', pathname: '/index.html', href: '', replace(h) { this.hash = h; } },
  addEventListener: et.addEventListener.bind(et), removeEventListener: et.removeEventListener.bind(et), dispatchEvent: et.dispatchEvent.bind(et), scrollTo() { },
  document: { readyState: 'complete', getElementById: id => (id === 'g-css' || id === 'g-pick' ? null : el(id)), createElement: () => el('_tmp'), body: el('_body'), head: el('_head'), documentElement: el('_html'), addEventListener() { }, querySelectorAll: () => [] } };
ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx;
vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), srcs = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
const need = f => /^(grades\.js|grades\/|data\/(words|textbook)|social7\/catalog\.js|math\/anim\/reg-)/.test(f);
srcs.filter(need).concat('subjects.js').forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const KG = ctx.KidsGrades, R = (k, t) => KG.ready(k, t);
ok(typeof KG.only === 'function' && typeof KG.island === 'function', 'grades.js 有 only()／island()（A 包合約）');

// 三個分頁合起來的區塊標題（冊別收合的 summary＋一般標題＋占位）
const show = (isl, k) => {
  const t = { g5: 'G5', g7: 'J1', g8: 'J2' }[isl];
  store.ke_settings = JSON.stringify({ gtrack: t, gview: t });
  const out = new Set(); let wip = '';
  ['learn', 'practice', 'test'].forEach(tab => {
    ctx.location.hash = `#s/${k}/${tab}`; ctx.dispatchEvent(new Event('hashchange'));
    const h = el('tab-body').innerHTML;
    [...h.matchAll(/<summary class="tiles-h">([^<]*)/g), ...h.matchAll(/<h2 class="gradeh">([^<]*)<\/h2>/g)].forEach(m => out.add(m[1]));
    const w = /id="grade-wip">([^<]*)/.exec(h); if (w) wip = w[1];
  });
  return { list: [...out], wip, has: re => [...out].some(x => re.test(x)) };
};
const books = (s, re) => s.list.filter(x => re.test(x)).map(x => x.replace(/^\S+ /, ''));

// ---- 數學 ----
let s = show('g5', 'math');
ok(books(s, /^📗/).join() === '五上,五下,六上,六下' && s.has(/每日快算/) && !s.wip, '五六年級島・數學：五上～六下＋每日快算，沒有國中冊 ' + s.list);
s = show('g7', 'math');
ok(books(s, /^📗/).join() === '七上,七下' && s.has(/國一段考模擬/) && !s.has(/五上|每日快算/) && !s.wip, '國一島・數學：七上、七下＋國一段考模擬，沒有國小冊 ' + s.list);
// 國二島・數學：12-04 再追加不借國一；12-23 練、考、錯題都有（做好的單元才列；詳細看 four-islands.test.js）
store.ke_settings = JSON.stringify({ gtrack: 'J2', gview: 'J2' });
['learn', 'practice', 'test'].forEach(tab => { ctx.location.hash = '#s/math/' + tab; ctx.dispatchEvent(new Event('hashchange')); ok(ctx.location.hash === '#s/math/' + tab && /📗 八上/.test(el('tab-body').innerHTML) && !/七上|五上|九上/.test(el('tab-body').innerHTML), '國二島・數學 ' + tab + '：只有八上、八下 ' + ctx.location.hash); });

// ---- 英文（共用的單字・片語・閱讀・英檢三島都有） ----
s = show('g5', 'english');
ok(s.has(/單字・片語/) && s.has(/全民英檢/) && books(s, /^📘/).every(x => /^課本 [五六]/.test(x)) && books(s, /^📘/).length > 0 && !s.wip, '五六年級島・英文：只有五六年級課本＋共用題庫 ' + s.list);
s = show('g7', 'english');
ok(s.has(/單字・片語/) && books(s, /^📘/).join() === '課本 七上,課本 七下' && s.has(/七上段考模擬/) && !s.wip, '國一島・英文：課本七上、七下＋段考模擬 ' + s.list);
s = show('g8', 'english');
ok(s.has(/單字・片語/) && (R('english', 'J2') ? books(s, /^📘/).join() === '課本 八上,課本 八下' && !s.wip : !books(s, /^📘/).length && /國二英文內容製作中/.test(s.wip) && !/國小/.test(s.wip)),
  '國二島・英文：' + (R('english', 'J2') ? '課本八上、八下' : '國二課本還沒上線＝製作中占位、不借國一') + ' ' + JSON.stringify(s));
ok(/^國二/.test(ctx.KidsActs.english.find(a => a.id === 'tb').desc()), '英文「課本進度」卡小字照島（國二島）');
store.ke_settings = JSON.stringify({ gtrack: 'G5', gview: 'G5' });
ok(ctx.KidsActs.english.find(a => a.id === 'tb').desc() === '翰林五年級課本單元', '英文「課本進度」卡小字：五六年級島＝翰林五年級課本單元');

// ---- 國文／國語 ----
s = show('g5', 'chinese');
ok(s.has(/閱讀素養/) && s.has(/作文/) && !s.has(/📙/) && !s.has(/國小）/), '五六年級島・國語：閱讀素養、成語、作文，沒有國中國文冊 ' + s.list);
s = show('g7', 'chinese');
ok(books(s, /^📙/).map(x => x.replace(/（.*/, '')).join() === '國文 七上,國文 七下' && !s.has(/閱讀素養|八上/), '國一島・國文：只有七上、七下 ' + s.list);
s = show('g8', 'chinese');
ok(books(s, /^📙/).map(x => x.replace(/（.*/, '')).join() === '國文 八上,國文 八下' && !s.has(/閱讀素養|七上/), '國二島・國文：只有八上、八下 ' + s.list);

// ---- 社會、自然（國一登記檔還沒 ready＝只有製作中占位，不列五年級冊；國二沒有登記檔） ----
[['social', '社會'], ['science', '自然']].forEach(([k, nm]) => {
  s = show('g5', k);
  ok(books(s, /^📗/).join() === '五上,五下,六上,六下' && s.has(/段考模擬/) && !s.wip, `五六年級島・${nm}：五上～六下 ` + s.list);
  s = show('g7', k);
  ok(R(k, 'J1') ? books(s, /^📗/).every(x => /^七/.test(x)) && books(s, /^📗/).length > 0 : !books(s, /^📗/).length && new RegExp('國一' + nm + '內容製作中').test(s.wip), `國一島・${nm}：` + (R(k, 'J1') ? '只有七上、七下' : '製作中占位、不列五年級冊') + ' ' + JSON.stringify(s));
  s = show('g8', k);
  ok(!books(s, /^📗/).length && !s.has(/段考模擬/) && new RegExp('國二' + nm + '內容製作中').test(s.wip), `國二島・${nm}：沒有冊、只有製作中占位 ` + JSON.stringify(s));
});

// ---- 五下、六年級動畫（2026-12-22）：數學「學」每個單元列對段 ----
{ store.ke_settings = JSON.stringify({ gtrack: 'G5', gview: 'G5' }); ctx.location.hash = '#s/math/learn'; ctx.dispatchEvent(new Event('hashchange'));
  const h = el('tab-body').innerHTML, at = u => { const i = h.indexOf(`href="#s/math/${u}/learn"`); return i < 0 ? '?' : [...h.slice(i, h.indexOf('</div></div>', i)).matchAll(/#s\/math\/anim-([a-z]+)\/learn/g)].map(m => m[1]).join(''); };
  ok(['g5b1', 'g5b2', 'g5b3', 'g5b4', 'g5b7', 'g5b8', 'g5b10', 'g5a8'].map(at).join() === 'lmr,s,nor,,pq,t,r,hijk', '五下單元的動畫 ' + ['g5b1', 'g5b2', 'g5b3', 'g5b4', 'g5b7', 'g5b8', 'g5b10', 'g5a8'].map(at).join());
  const g6 = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => at('g6a' + n)).concat([1, 2, 3, 4, 5, 6].map(n => at('g6b' + n))).join();
  ok(g6 === 'u,vw,x,y,z,aa,abac,ad,aeaf,ao,agah,aiaj,ak,alam,an', '六年級單元的動畫 ' + g6);
  const d = ctx.KidsActs.math.find(a => a.id === 'anim').desc(); ok(d === '看完：五上 0／11・五下 0／9・六上 0／12・六下 0／9', '動畫卡小字 ' + d); }

// ---- 國中動畫：登記表（math/anim/reg-g7.js）裡做好的段，掛在自己的單元；兩座島不混 ----
{ const segs = g => ctx.ANIM_REG.find(R => R.g === g).segs.filter(x => !x[4]), low = L => L.map(x => x[0].toLowerCase()), page = t => { store.ke_settings = JSON.stringify({ gtrack: t, gview: t }); ctx.location.hash = '#s/math/learn'; ctx.dispatchEvent(new Event('hashchange')); return el('tab-body').innerHTML; };
  const on = h => [...new Set([...h.matchAll(/#s\/math\/anim-([a-z]+)\/learn/g)].map(m => m[1]))].sort().join(), h7 = page('J1');
  ok(ctx.ANIM_REG.length === 4, 'index.html 在 subjects.js 前面載入 4 張登記表');
  ok(on(h7) === low(segs(7)).sort().join(), '國一島只列國一的動畫 ' + on(h7)); ok(on(page('G5')) === low(segs(5)).sort().join(), '五六年級島只列五六年級的動畫');
  segs(7).forEach(([c, un]) => un.split(',').forEach(u => { const i = h7.indexOf(`href="#s/math/${u}/learn"`); ok(i > 0 && h7.slice(i, h7.indexOf('</div></div>', i)).includes(`#s/math/anim-${c.toLowerCase()}/learn`), `${c} 掛在 ${u}`); }));
  [7, 8, 9].forEach(g => { const a = ctx.KidsActs.math.find(x => x.id === 'anim-g' + g), n = segs(g).length; ok(!!a === n > 0 && (!a || (a.src === 'math/anim.html?g=' + g && ['g5', 'g7', 'g8'].every(i => KG.only([a], x => x.key || x.id, { subject: 'math', island: i }).length === +(i === 'g' + g)) && /^看完：[七八九]上 0／\d+/.test(a.desc()))), `國中動畫卡 g=${g} ` + (a && a.desc())); }); }

// ---- 換島（kids:island）：科目頁原地重畫 ----
store.ke_settings = JSON.stringify({ gtrack: 'G5', gview: 'G5' });
ctx.location.hash = '#s/math/practice'; ctx.dispatchEvent(new Event('hashchange'));
ok(/📗 五上/.test(el('tab-body').innerHTML), '換島前：五六年級島數學');
el('tab-body').innerHTML = '';
KG.setIsland('g7');
ok(/📗 七上/.test(el('tab-body').innerHTML) && !/📗 五上/.test(el('tab-body').innerHTML), '換到國一島（kids:island）：數學頁重畫成七上、七下');

console.log(`subject-islands: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
