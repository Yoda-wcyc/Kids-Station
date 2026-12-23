// node test/math-lazy-browser.js [截圖資料夾] — math/grade.html 只載要用的單元檔（2026-12-23）：headless Chrome 實測（做法同 mg-check.js，不打外網）
//   375、820：只要求那個單元的檔；載不到（單元檔、應用題檔、題庫引擎、整冊少一支、錯題庫、每日）→ 說明＋再試一次、不寫任何紀錄，按了就好；
//   很慢 → 先寫「題目下載中」，15 秒後多一顆「再試一次」，載到就照常開
'use strict';
const path = require('path'), OUT = process.argv[2] || ''; let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
(async () => {
  const B = await require('./mg-browser.js').open(path.join(__dirname, '..')), OFF = ['*://*.google.com/*', '*://*.googleapis.com/*', '*://*.gstatic.com/*', '*://cdn.jsdelivr.net/*'];
  const block = l => B.cdp('Network.setBlockedURLs', { urls: OFF.concat(l) }), snap = () => B.ev(`return JSON.stringify(['kids_done','kids_mg','kids_mistakes','kids_daily','kids_ops_day'].map(k => localStorage.getItem(k) || sessionStorage.getItem(k)))`);
  const see = () => B.ev(`const b = document.querySelector('#mgl-retry'), r = b && b.getBoundingClientRect(); return { t: document.querySelector('#title').textContent, p: document.querySelector('#lede').textContent, btn: b ? Math.min(r.width, r.height) : 0, page: !!window.MGPage, wide: document.documentElement.scrollWidth > innerWidth + 1, hid: ['tabs', 'learn', 'prac', 'exam'].every(i => document.getElementById(i).hidden), open: [...document.querySelectorAll('#learn,#prac,#exam')].some(e => !e.hidden && e.textContent.trim().length > 20) }`);
  const shot = f => OUT ? B.shot(path.join(OUT, f + '.png')) : 0;
  try {
    for (const w of [375, 820]) {
      await B.size(w, w === 375 ? 740 : 1180); await block([]);
      await B.go('/math/grade.html'); await B.ev(`localStorage.clear(); localStorage.setItem('ke_settings', JSON.stringify({ gtrack: 'J2', gview: 'J2' })); const m = MG.mkEntry(MG.byId('g8a5-simp0')); KidsMistakes.record('math', m.id, false, m.p); return 1`);
      await B.go('/math/grade.html?u=g8a5');
      const got = await B.ev(`return performance.getEntriesByType('resource').map(e => new URL(e.name).pathname).filter(p => /^\\/math\\/(grade\\/|short|gcd)/.test(p)).map(p => p.slice(6))`);
      ok(got.sort().join() === 'grade/g7-err.js,grade/g7-ui.js,grade/g8-ui.js,grade/g8a5.js', w + ' g8a5 只下載自己的檔 ' + got);
      const before = await snap();
      for (const [q, f] of [['?u=g8a5', 'grade/g8a5.js'], ['?u=g8a5&tab=prac', 'grade/g8a5.js'], ['?u=g7a1', 'grade/g7w-a1.js'], ['?u=g5a1', 'math/grade.js'], ['?u=g5a1', 'grade/g8-ui.js'], ['?r=g5a', 'grade/g5a4.js'], ['?mock=g8a,g8b', 'grade/g8b7.js'], ['?mistakes=1', 'grade/g8a5.js'], ['?mistakes=1', 'kids-mistakes.js'], ['?daily=ops', 'grade/g5a8.js']]) {
        await block(['*/' + f]); await B.go('/math/grade.html' + q); const a = await see();
        ok(/沒有下載完/.test(a.t) && a.btn >= 43.5 && !a.page && !a.wide && a.hid, w + ' ' + q + ' 載不到 ' + f + '：' + JSON.stringify(a)); if (q === '?u=g8a5') await shot(w + '-載不到');
        ok(await snap() === before, w + ' ' + q + ' 載不到時紀錄不能動');
        await block([]); await B.ev(`document.querySelector('#mgl-retry').click(); return 1`); await B.sleep(500); for (let i = 0; i < 50 && await B.ev('return document.readyState') !== 'complete'; i++) await B.sleep(100);
        const b = await see(); ok(b.page && !b.btn && !/下載/.test(b.t + b.p) && (b.open || /tab=prac|daily/.test(q)), w + ' ' + q + ' 按再試一次就好 ' + JSON.stringify(b));   // 沒登入時練習、每日停在登入前
      }
      // 單元檔一直不回來（訊號很差）
      await B.cdp('Fetch.enable', { patterns: [{ urlPattern: '*/grade/g8a5.js' }] }); await B.cdp('Page.navigate', { url: B.ORIGIN + '/math/grade.html?u=g8a5' }); await B.sleep(1200);
      let a = await see(); ok(/題目下載中/.test(a.p) && !a.page && !a.btn, w + ' 還在下載 ' + JSON.stringify(a)); await shot(w + '-下載中');
      await B.sleep(15000); a = await see(); ok(/網路有點慢/.test(a.p) && a.btn >= 43.5 && !a.page && !a.wide, w + ' 15 秒後有再試一次 ' + JSON.stringify(a)); await shot(w + '-很慢');
      await B.cdp('Fetch.disable'); await B.sleep(1500); a = await see(); ok(a.page && a.open && !a.btn && /二次|根式/.test(a.t), w + ' 載到了就照常開 ' + JSON.stringify(a));
    }
    ok(!B.errors.length, '頁面 JS 錯誤 ' + B.errors.slice(0, 3));
  } finally { await B.close(); }
  console.log(fails ? fails + ' / ' + n + ' FAILED' : 'math-lazy-browser: OK ' + n + ' checks'); process.exitCode = fails ? 1 : 0;
})().catch(e => { console.log('FAIL ' + (e.stack || e)); process.exitCode = 1; });
