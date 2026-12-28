// kids-open.test.js — 首頁開站動畫：同一個分頁只播一次；減少動態、sessionStorage 壞掉、站內來的、上一頁返回、開到別的單元都不播，也不會出錯。用法：node test/kids-open.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL kids-open:', m); } };
const src = read('kids-open.js'), store = () => { const m = {}; return { getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = String(v); } }; };
// 開一次首頁，回留在畫面上的動畫（沒播＝null）
function open(o = {}) {
  const on = {}, timers = [], page = { el: null, timers, end: t => on.animationend({ target: t }) };
  const el = { style: {}, setAttribute() { }, addEventListener: (n, f) => { on[n] = f; }, remove() { page.el = null; } };
  const w = { location: { hash: o.hash || '', origin: 'https://x.test' }, performance: { getEntriesByType: () => [{ type: o.nav || 'navigate' }] }, matchMedia: () => ({ matches: !!o.reduce }), setTimeout: f => timers.push(f),
    document: { referrer: o.ref || '', createElement: () => el, documentElement: { append: e => { page.el = e; } } } };
  w.window = w; w.top = o.frame ? {} : w; Object.defineProperty(w, 'sessionStorage', { get: () => { if (o.denied) throw new Error('SecurityError'); return o.ss || store(); } });
  vm.runInNewContext(src, w); return page;
}
{ const ss = store(), a = open({ ss }); ok(a.el && a.el.innerHTML.includes('>站</span>'), '第一次進首頁：播'); ok(!open({ ss }).el, '同一個分頁第二次：不播'); ok(open({ hash: '#home' }).el && open({ ref: 'https://other.test/' }).el, '新分頁、從別的網站來：播');
  a.end({}); ok(a.el, '裡面的字跳完不會提早收掉'); a.end(a.el); ok(!a.el, '淡出後整塊拿掉'); const b = open(); b.timers.forEach(f => f()); ok(!b.el, '動畫沒跑，時間到也會拿掉'); }
ok(!open({ reduce: true }).el, '減少動態效果：不播');
ok(!open({ denied: true }).el, 'sessionStorage 不能用：不播、不出錯');
ok(!open({ ss: { getItem: () => null, setItem() { throw new Error('QuotaExceededError'); } } }).el, 'sessionStorage 寫不進去：不播、不出錯');
{ const ss = store(); ok(!open({ ss, ref: 'https://x.test/math/anim.html' }).el && !open({ ss }).el, '從站內別頁回首頁：不播，之後重新整理也不播'); }
ok(!open({ nav: 'back_forward' }).el && !open({ hash: '#s/math/practice' }).el && !open({ frame: true }).el, '上一頁返回、直接開到單元、放在框框裡：不播');
const html = read('index.html').replace(/\?v=[0-9a-f]+"/g, '"'), at = html.indexOf('<script src="kids-open.js"></script>');
ok(at > 0 && at < html.indexOf('</head>') && !/kids-open/.test(html.replace('kids-open.js', '')), '首頁在 <head> 載一次，HTML 裡沒有先畫好的色塊（沒有 JS 就什麼都沒有）');
ok(/pointer-events:none/.test(src) && !/url\((?!data:)/.test(src), '不擋點擊、不向外面要檔案');
console.log(`kids-open: ${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0;
