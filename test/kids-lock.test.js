// kids-lock.test.js — 單元做過幾次＋做滿 2 次上鎖（kids-lock.js）：計數、鎖、安全閥、找下一個、合併、解鎖、舊紀錄回推、網址判斷、存放大小、頁面接線
// 用法：node test/kids-lock.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL kids-lock:', m); } };
const SM = require(path.join(root, 'syncmerge.js')), KC = require(path.join(root, 'completion.js')), KL = require(path.join(root, 'kids-lock.js'));
const C = SM.canon;

// ---------- 資料（跟頁面一樣用 window 載入）----------
const W = { window: {} }; vm.createContext(W);
['data/textbook.js', 'comics/catalog.js', 'gept/data/catalog.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), W));
const zhCat = require(path.join(root, 'chinese', 'data', 'catalog.js')), cyCat = require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js'));
const comics = W.window.COMIC_CATALOG || W.COMIC_CATALOG, gept = W.window.GEPT_CATALOG;
const DATA = { textbook: W.window.DATA_TEXTBOOK, zhCatalog: zhCat, cyCatalog: cyCat, comics, gept };

// ---------- 每個單元都有自己的一格、而且算得回來 ----------
const PS = KL.paths(DATA), keys = [...new Set(PS.flatMap(p => p.items.map(u => u.key)).filter(k => k !== 'mx:d32').concat(['cyall']))];   // mx:d32 在路徑最後但沒有格子（見下面）
{
  const bad = keys.filter(k => !KL.slot(k) || KL.keyOf(...KL.slot(k)) !== k), seen = new Map(), dup = [];
  keys.forEach(k => { const s = KL.slot(k); if (!s) return; const id = s.join('#'); if (seen.has(id)) dup.push(k + '=' + seen.get(id)); seen.set(id, k); });
  ok(!bad.length && !dup.length, 'slot()／keyOf() round-trip, one cell per unit: bad ' + bad.slice(0, 5) + ' dup ' + dup.slice(0, 5));
  ok(keys.every(k => KL.slot(k)[1] < 128), 'every cell index < 128');
  // 2026-12-03 成語第二批：目錄 300 則全部上線也有格子（cy128～→'cy1'、cy256～→'cy2'），一格一個、< 128；路徑只排 ready 的
  { const all = cyCat.idioms.map(c => c.id).concat(cyCat.readings.map(r => r.id), cyCat.readings.map(r => 'cyu' + String(r.unit).padStart(2, '0'))), sl = all.map(k => KL.slot(k));
    ok(all.length === 360 && all.every((k, i) => sl[i] && sl[i][1] < 128 && KL.keyOf(...sl[i]) === k) && new Set(sl.map(s => s.join('#'))).size === 360 && KL.slot('cy127')[0] === 'cy' && KL.slot('cy128').join() === 'cy1,0' && KL.slot('cy300').join() === 'cy2,44',
      'kids-lock: 成語 300 則／30 篇／30 單元測驗都有自己的格子（cy／cy1／cy2）'); }
  const ids = p => (PS.find(x => x.id === p) || { items: [] }).items.map(u => u.key), grp = re => PS.filter(p => re.test(p.id)).flatMap(p => p.items.map(u => u.key));
  ok(grp(/^english:/).length === W.window.DATA_TEXTBOOK.length && grp(/^social:/).length === KC.MM_UNITS.social.length && grp(/^science:/).length === KC.MM_UNITS.science.length && grp(/^geo:/).length === 18 && ids('ai').length === 3, 'paths: 課本／社會／自然／地理／AI 照課程地圖');
  ok(ids('math:五上')[0] === 'math:balance' && ids('math:五下')[0] === 'mg:g5b1' && ids('math:六下').slice(-1)[0] === 'mg:g6bR' && PS.find(p => p.id === 'math:五下').name === '數學 五下', 'paths: 數學一冊一條（12-03：整冊練滿才一起解鎖）');
  ok(grp(/^zh:L/).length === 300 && ids('zh:L1')[0] === 'zh1-01' && ids('zh:L4').slice(-1)[0] === 'zh4-75' && grp(/^cy:U/).filter(k => /^cy\d/.test(k)).length === cyCat.idioms.filter(c => c.ready !== false).length && ids('cyu').length === 30 && grp(/^comic:/).length === comics.vols.reduce((n, v) => n + v.eps.filter(e => e.ready).length, 0), 'paths: 國語一級一冊、成語一單元一冊、單元測驗、漫畫一冊一條');
  ok(PS.filter(p => /^gp:/.test(p.id)).length === Object.keys(gept).filter(lv => lv !== 'u').reduce((n, lv) => n + Object.keys(gept[lv]).length, 0) && !PS.some(p => /^gp:u/.test(p.id)) && ids('gp:eL1')[0] === 'e-L1-01' && /gept\/mock\.html\?set=e-M-01$/.test(PS.find(p => p.id === 'gp:eM').items[0].href) && /task\.html/.test(PS.find(p => p.id === 'gp:eW1').items[0].href), 'paths: 英檢每個級別×部分一條（練習／模擬考／寫作口說各自的頁面）');
  ok(ids('mx').join() === 'mx:nn,mx:d21,mx:d22t,mx:d22,mx:d31,mx:d32' && ids('pat').join() === 'pat:1,pat:2,pat:3' && !PS.some(p => p.id === 'ph'), 'paths: 乘法快算 九九 → … → 三位×二位；句型 1 → 3；片語不列（12-04 英文四區不上章節鎖）');
  // 12-04 正式站實測：片語選「進階」做 2 回、第 3 回跳鎖卡 → 片語不鎖；句型照舊鎖。舊紀錄 ph 格子已經 ✓2 的也不顯示上鎖
  { const d2 = KL.setV(KL.setV({}, 'ph:3', 2), 'pat:3', 2), L = KL.lookup({}, { done: d2 });
    ok(KL.times(d2, 'ph:3') === 2 && !L.state('ph:3').locked && !L.of('ph:3') && L.state('pat:3').locked, '片語 ph:3 練 2 次也不鎖、不在任何冊；句型 pat:3 練 2 次照舊鎖'); }
  const MXJ = fs.readFileSync(path.join(root, 'math', 'multiply.js'), 'utf8');
  ok(MXJ.includes("var LV = ['" + KL.MXL.concat('d32').join("', '") + "'];") && KL.MXL.every(k => MXJ.includes(k + ": '" + KL.MX_NAME[k] + "'")), 'MXL／MX_NAME 跟 math/multiply.js 的 LV／LV_NAME 一樣（d32 三位×二位例外：不進路徑）');
  // 2026-12-01 每日清單「乘法」＝三位×二位：沒有格子 → 不算、不鎖、不算進「這冊解鎖進度」
  ok(!KL.slot('mx:d32') && !KL.lookup({}, { done: {} }).state('mx:d32').locked && KL.evOf('mx', 'd32', { acc: 100, sec: 5 }) === null && !KL.lookup({}, { done: {} }).of('mx:d32') && KL.prog(PS.find(p => p.id === 'mx'), () => 0).total === 5, 'mx:d32 never locked, not in the book progress');
}

// ---------- 計數（12-03）：做完一輪練習就算 1 次，不看分數；單元測驗、段考模擬、錯題不算 ----------
const rec = (done, sec, key, val, data) => KL.onRecord(done, KC.record(done, sec, key, val, 1000), sec, key, val, data || {}, { done });
const T = (done, key, data) => KL.times(done, key, KL.floorOf(key, data || {}, { done }));
{
  let d = {};
  d = rec(d, 'mg', 'g5b1q', 40); ok(T(d, 'mg:g5b1') === 1, 'mg：練習一輪（40%，沒過關也算）→ 1 次');
  d = rec(d, 'mg', 'g5b1t', 95); ok(T(d, 'mg:g5b1') === 1, 'mg：單元測驗不算');
  d = rec(d, 'mg', 'g5b1q', 100); ok(T(d, 'mg:g5b1') === 2, 'mg：再練一輪 → 2 次');
  d = rec(d, 'mg', 'g5b1q', 100); ok(T(d, 'mg:g5b1') === 2, '這一輪最多記到 2');
  ok(KL.evOf('mg', 'g5aR', 100) === null && KL.evOf('tb', 'hanlin-5-u1', 100) === null && KL.evOf('fr', 'test', 100) === null && KL.evOf('mp', 'p1', 100) === null && KL.evOf('geo', 'm1t', 100) === null && KL.evOf('cy', 'cyu03', 100) === null && KL.evOf('n', 'e-M-01', 1) === null, '單元測驗／總複習／英文課本考試／成語單元測驗／英檢模擬考：不算');
  ok(['mg:g5aR', 'cyu03', 'cyall', 'e-M-01'].every(k => !KL.counted(k)) && KL.counted('mg:g5a3') && KL.counted('zh1-01'), '測驗類的單元不算次數、不會鎖');
  // 社會：練習題一輪＝1 次（考考自己只補地板）
  const mm = { 'social:u1': { passedAt: { 1: 1, 2: 1, 3: 1, 4: 1 } } };
  let e = {}; const recM = (sec, v) => { const n = KC.record(e, sec, 'social:u1', v, 1); e = KL.onRecord(e, n, sec, 'social:u1', v, {}, { done: e, mm }); };
  recM('czFirst', 30); ok(KL.getV(e, 'mm:social:u1') === 0, 'mm：考考自己不算一輪');
  recM('qz', 50); ok(KL.getV(e, 'mm:social:u1') === 1, 'mm：練習題一輪（50%）→ 1 次');
  recM('qz', 90); ok(KL.getV(e, 'mm:social:u1') === 2, 'mm：再一輪 → 2 次');
  let z = rec({}, 'zh', 'zh1-03', 50); ok(T(z, 'zh1-03') === 1, 'zh：讀完一篇＝1 次'); z = rec(z, 'zh', 'zh1-03', 75); ok(T(z, 'zh1-03') === 2, 'zh：再讀完一次＝2 次');
  let a = rec({}, 'ai', 'secrets'); ok(T(a, 'ai:secrets') === 1, 'ai：玩完一次＝1 次');
  let x = rec({}, 'mx', 'd21', { acc: 70, sec: 5 }); ok(T(x, 'mx:d21') === 1, 'mx：挑戰一輪沒達標也算 1 次');
  let sd = rec({}, 'sd', 'l20', 100); ok(T(sd, 'math:sd') === 0, 'sd：20 以內一輪不算（一次＝做到「三個數」那一輪）'); sd = rec(sd, 'sd', 'tri', 40); ok(T(sd, 'math:sd') === 1, 'sd：三個數一輪（40%）→ 1 次');
  ok(KL.evOf('mp', 'lit', 10).fin === 1 && KL.evOf('mp', 'circle', 100).fin === 0 && KL.evOf('fr', 'mix', 0).fin === 1 && KL.evOf('geo', 'm1p3', 0).fin === 1 && KL.evOf('geo', 'm1p1', 100).fin === 0, '倍數＝素養題一輪、分數＝假分數帶分數一輪、地理＝第 3 組一輪（不看分數）');
  ok(KL.evOf('geo', 'm1o', 100) === null && KL.evOf('cz', 'social:u1', 100) === null && KL.evOf('n', 'pat:1', 0) === null, '開場漫畫／舊版 cz／沒做完 → 不算');
  let b = {}; for (let i = 1; i <= 8; i++) b = rec(b, 'bal', 'b' + i); ok(T(b, 'math:balance') === 1, 'balance：做到第 8 題＝1 次');
  b = rec(b, 'bal', 'b3'); ok(T(b, 'math:balance') === 1, 'balance：再算第 3 題不加'); b = rec(b, 'bal', 'b8'); ok(T(b, 'math:balance') === 2, 'balance：再做到第 8 題＝2 次');
  const recN = (done, key, ctx) => KL.onRecord(done, SM.normDone(done), 'n', key, 1, {}, Object.assign({ done }, ctx));
  let n = recN({}, 'v1e1', { comic: {} }); ok(KL.times(n, 'v1e1', false) === 1, '漫畫：第一次看完＝1 次');
  n = recN(n, 'v1e1', { comic: { seen: { v1e1: 1 } } }); ok(KL.times(n, 'v1e1', true) === 2, '漫畫：再看完一次＝2 次');
  const tb = recN({}, 'tb:hanlin-5-u1', {}); ok(KL.times(tb, 'tb:hanlin-5-u1', false) === 1, '英文課本：練習一輪（app.js bump）＝1 次');
}

// ---------- 舊紀錄回推：已完成的一律算 1 次（只在第 0 輪），不會第一天就鎖 ----------
{
  const oldDone = { mg: { g5b1q: 100, g5b1t: 100, g5b2q: 90, g5b2t: 95 }, zh: { 'zh1-01': 5 }, ai: { secrets: 5 }, mx: { d21: { acc: 100, sp: 50, ok: 5 } } };
  ok(['mg:g5b1', 'mg:g5b2', 'zh1-01', 'ai:secrets', 'mx:d21'].every(k => T(oldDone, k) === 1) && T(oldDone, 'mg:g5b3') === 0, '舊紀錄：已完成＝1 次、沒完成＝0 次');
  const tm = k => T(oldDone, k);
  ok(PS.every(p => p.items.every(u => !KL.view(p, u.key, tm).locked)), '舊紀錄：上線第一天什麼都不鎖');
  const d2 = rec(oldDone, 'mg', 'g5b1q', 30); ok(T(d2, 'mg:g5b1') === 2, '舊紀錄：已完成的單元再練一輪 → 2 次');
  ok(T(KL.unlock(oldDone, 'mg:g5b1'), 'mg:g5b1') === 0, '地板只在第 0 輪：家長解鎖後從 0 算');
  const F = (k, ctx) => KL.floorOf(k, {}, Object.assign({ done: {} }, ctx));
  ok(!F('e-L1-01', {}) && !F('e-L1-01', { gept: { best: { 'e-L1-01': { p: 70 } } } }) && F('e-L1-01', { gept: { best: { 'e-L1-01': { p: 85 } } } }) && F('e-W1-02', { gept: { task: { 'e-W1-02': { t: 1 } } } }) && !F('e-W1-03', { gept: { task: {} } }),
    '舊紀錄（英檢，本機 kids_gept）：一組 ≥80%、做過的寫作口說＝1 次；沒紀錄／不到 80%＝0');
  ok(F('v1e1', { comic: { seen: { v1e1: 1 } } }) && !F('v1e2', { comic: { seen: { v1e1: 1 } } }) && !F('v1e2', {}) && !F('pat:1', {}), '舊紀錄（漫畫 kids_comic 看過＝1 次；句型等級沒有舊紀錄＝0）');
}

// ---------- 鎖（12-03）：滿 2 次就鎖，整冊每一章都滿 2 次才一起解鎖、開始新的一輪 ----------
{
  const bk = PS.find(p => p.id === 'math:五下'), V = (done, k) => KL.view(bk, k, kk => T(done, kk, DATA));
  let d = {}; ['mg:g5b1', 'mg:g5b2'].forEach(k => { d = KL.setV(d, k, 2); });
  const v1 = V(d, 'mg:g5b1');
  ok(v1.locked && v1.n === 2 && v1.next.key === 'mg:g5b3' && v1.todo.length === 5 && v1.todo[0].key === 'mg:g5b3' && /#s\/math\/g5b3$/.test(v1.next.href), '2 次 → 鎖住；帶去同一冊還沒滿 2 次的（照順序，最多 5 個）');
  ok(v1.book.id === 'math:五下' && v1.book.done === 2 && v1.book.total === 10 && v1.book.name === '數學 五下', '這冊解鎖進度：2/10（總複習＝測驗，不算進去）');
  ok(!V(d, 'mg:g5b3').locked && !V(KL.setV({}, 'mg:g5b1', 1), 'mg:g5b1').locked, '1 次、0 次 → 不鎖');
  ok(V(KL.setV({}, 'mg:g5b10', 2), 'mg:g5b10').locked && V(KL.setV({}, 'mg:g5b10', 2), 'mg:g5b10').next.key === 'mg:g5b1', '最後一章也會鎖（12-03 拿掉安全閥），帶去最前面還沒滿的');
  ok(!V(KL.setV({}, 'mg:g5bR', 61), 'mg:g5bR').locked, '總複習（測驗）不鎖');
  let all = {}; bk.items.forEach(u => { if (KL.counted(u.key)) all = KL.setV(all, u.key, 2); });
  ok(bk.items.every(u => !V(all, u.key).locked) && V(all, 'mg:g5b1').book.done === 10, '整冊每一章都滿 2 次 → 整冊一起解鎖');
  const nx = rec(all, 'mg', 'g5b4q', 50);
  ok(bk.items.filter(u => KL.counted(u.key)).every(u => KL.getV(nx, u.key) === (u.key === 'mg:g5b4' ? 4 : 3)) && T(nx, 'mg:g5b4') === 1 && T(nx, 'mg:g5b1') === 0 && !V(nx, 'mg:g5b4').locked, '整冊練滿後再練一輪：整冊跳到下一輪（新的一輪從 0 算，這一章 1 次）');
  ok(KL.getV(nx, 'mg:g6a1') === 0, '別冊不受影響');
  // 同一冊只差一章：其他章滿 2 次照樣鎖
  const one = KL.setV(all, 'mg:g5b9', 1); ok(V(one, 'mg:g5b1').locked && V(one, 'mg:g5b1').todo.map(u => u.key).join() === 'mg:g5b9' && V(one, 'mg:g5b1').book.done === 9, '還差一章沒滿：其他章照樣鎖，只帶去那一章（9/10）');
  // 乘法快算：每日清單那一階（三位×二位）不鎖、不算進度；其他滿 2 次就鎖
  const mx = PS.find(p => p.id === 'mx'), XV = (done, k) => KL.view(mx, k, kk => T(done, kk));
  ok(!XV(KL.setV({}, 'mx:d22', 2), 'mx:d22').locked && XV(KL.setV({}, 'mx:d22', 2), 'mx:d22').n === 1, '舊紀錄：二位×二位以前記了 2 次 → 算 1 次、上線不鎖（RELOCK）');
  const xd = KL.setV({}, 'mx:d21', 2); ok(XV(xd, 'mx:d21').locked && XV(xd, 'mx:d21').next.key === 'mx:nn' && XV(xd, 'mx:d21').book.total === 5, '乘法：二位×一位 2 輪 → 鎖、帶去最前面還沒滿的（九九）');
  ok(!XV({}, 'mx:d32').locked && !KL.view(PS.find(p => p.id === 'math:五上'), 'math:mx', () => 2).locked, '每日清單的乘法（EXEMPT）不鎖');
  const pat = PS.find(p => p.id === 'pat'), PV = (done, k) => KL.view(pat, k, kk => T(done, kk));
  ok(PV(KL.setV({}, 'pat:1', 2), 'pat:1').locked && PV(KL.setV({}, 'pat:1', 2), 'pat:1').next.key === 'pat:2' && PV(KL.setV({}, 'pat:3', 2), 'pat:3').locked, '句型隨機 10 題：滿 2 回就鎖（進階也是），帶去還沒滿的');
  const zp = PS.find(x => x.id === 'zh:L1'), ZV = (done, k) => KL.view(zp, k, kk => T(done, kk));
  ok(ZV(KL.setV({}, 'zh1-01', 2), 'zh1-01').next.key === 'zh1-02' && ZV(KL.setV({}, 'zh1-01', 2), 'zh1-01').book.name === '國語閱讀 L1', '國語：一級一冊，帶去同一級還沒滿的');
  ok(KL.badgeText({ n: 0 }) === '' && KL.badgeText({ n: 1, locked: false }) === '✓1' && KL.badgeText({ n: 2, locked: true }) === '✓2 🔒' && KL.badgeText({ n: 2, locked: false }) === '✓2', '標示：沒做＝空、✓1、✓2 🔒');
  ok(KL.marks(0) === '··' && KL.marks(1) === '✓·' && KL.marks(2) === '✓✓', '這一輪記號 ·· ✓· ✓✓');
  ok(KL.alias('cy:U3') === 'cyu03' && KL.slot('cy:U3').join() === KL.slot('cyu03').join() && KL.slot('zh:L1') === null, '課程地圖的成語單元＝單元測驗那一格；國語 L1～L4 不另外記');
  // 壞資料：不鎖、不會丟錯
  ok(!KL.lookup(DATA, { done: { n: { g5b: 'Z!?' } } }).state('mg:g5b1').locked && !KL.lookup(DATA, { done: 'x' }).state('mg:g5b1').locked && !KL.lookup(DATA, { done: null, jhzh: 5, jcb: 'x' }).state('jc:hl-g7a-u1').locked, '壞資料／沒資料：什麼都不鎖');
}

// ---------- 合併（跨裝置）＋家長解鎖（再 2 次）＋這冊重來 ----------
{
  const A = KL.setV(KL.setV({}, 'mg:g5b1', 2), 'zh1-02', 1), B = KL.setV(KL.setV({}, 'mg:g5b1', 1), 'v3e4', 2), m = SM.mergeDone(A, B);
  ok(KL.getV(m, 'mg:g5b1') === 2 && KL.getV(m, 'zh1-02') === 1 && KL.getV(m, 'v3e4') === 2, 'merge：每格取大');
  ok(C(SM.mergeDone(B, A)) === C(m) && C(SM.mergeDone(m, A)) === C(m) && C(SM.mergeDone(m, m)) === C(m) && C(SM.mergeDone(SM.mergeDone(A, B), KL.setV({}, 'ai:secrets', 1))) === C(SM.mergeDone(A, SM.mergeDone(B, KL.setV({}, 'ai:secrets', 1)))), 'merge：交換、冪等、結合');
  ok(C(SM.normDone({ n: { 'bad key': '2', z1: '2!', ok: 'x'.repeat(200), m: '00' } })) === C(SM.normDone({})) && !('n' in SM.normDone({})), 'normN：丟掉壞的組名／字元／太長／全 0');
  const bk = PS.find(p => p.id === 'math:五下'), L = (d, k) => KL.view(bk, k || 'mg:g5b1', kk => T(d, kk)).locked;
  const locked = KL.setV({}, 'mg:g5b1', 2), un = KL.unlock(locked, 'mg:g5b1');
  ok(L(locked) && !L(un) && T(un, 'mg:g5b1') === 0 && KL.getV(un, 'mg:g5b1') === 3, '家長解鎖一章 → 下一輪的 0（再 2 次）');
  const stale = SM.mergeDone(un, locked); ok(!L(stale) && KL.getV(stale, 'mg:g5b1') === 3, '解鎖壓過別台的舊紀錄');
  let again = rec(un, 'mg', 'g5b1q', 90); ok(!L(again), '解鎖後練 1 輪 → 還不鎖'); again = rec(again, 'mg', 'g5b1q', 20); ok(L(again) && KL.getV(again, 'mg:g5b1') === 5, '再練 1 輪 → 又鎖（解鎖＝+2）');
  ok(KL.unlock(KL.setV({}, 'mg:g5b1', 61), 'mg:g5b1') === null, '一格最多 20 輪（解不開時回 null）');
  let two = KL.setV(KL.setV(KL.setV({}, 'mg:g5b1', 2), 'mg:g5b2', 1), 'mg:g6a1', 2);
  const rs = KL.restart(two, bk.items.map(u => u.key));
  ok(KL.getV(rs, 'mg:g5b1') === 3 && KL.getV(rs, 'mg:g5b2') === 3 && KL.getV(rs, 'mg:g5b3') === 0 && KL.getV(rs, 'mg:g6a1') === 2 && !L(rs) && T(rs, 'mg:g5b2') === 0, '這冊重來：這冊做過的跳到下一輪的 0（沒做過的不多寫格子）；別冊不動');
  const fl = KL.restart({ mg: { g5b1q: 100, g5b1t: 100 } }, ['mg:g5b1'], k => T({ mg: { g5b1q: 100, g5b1t: 100 } }, k));
  ok(KL.getV(fl, 'mg:g5b1') === 3 && T(fl, 'mg:g5b1') === 0, '這冊重來：只有地板（舊紀錄 1 次）的也歸 0');
}

// ---------- 網址 → 單元（直接打網址也擋；錯題、複習、段考模擬、預覽不擋）----------
{
  const K = KL.keyFromUrl, cases = [['math/balance.html', '', 'math:balance'], ['math/balance.html', '?mistakes=1', null], ['math/short-division.html', '', 'math:sd'], ['math/short-division.html', '?tab=word', 'math:gw'], ['math/short-division.html', '?mistakes=word', null],
    ['math/multiples.html', '?tab=prac', 'math:mul'], ['math/fraction.html', '', 'math:frc'], ['math/grade.html', '?u=g5b3', 'mg:g5b3'], ['math/grade.html', '?r=g6a', 'mg:g6aR'], ['math/grade.html', '?mistakes=1', null], ['math/multiply.html', '', null], ['math/fracadd.html', '', null],
    ['mindmap/social.html', '?u=u3', 'mm:social:u3'], ['mindmap/science.html', '?u=n12', 'mm:science:n12'], ['mindmap/social.html', '?review=1', null], ['mindmap/social.html', '?mistakes=1&u=u3', null], ['mindmap/social.html', '?mock=1', null],
    ['geo/unit.html', '?u=t2&tab=prac', 'geo:t2'], ['geo/unit.html', '?mistakes=1', null], ['ai/secrets.html', '', 'ai:secrets'], ['chinese/reading.html', '?a=zh2-07', 'zh2-07'], ['chinese/reading.html', '?mistakes=1', null], ['chinese/reading.html', '?a=zh2-07&preview=1', 'zh2-07'],
    ['chinese/idioms/idioms.html', '?i=cy012', 'cy012'], ['chinese/idioms/idioms.html', '?r=cyr03', 'cyr03'], ['chinese/idioms/idioms.html', '?u=4', 'cyu04'], ['chinese/idioms/idioms.html', '?u=all', 'cyall'], ['chinese/idioms/idioms.html', '', null],
    ['comics/v2e5.html', '', 'v2e5'], ['comics/index.html', '', null], ['gept/practice.html', '?set=e-L1-03', 'e-L1-03'], ['gept/mock.html', '?set=i-M-02', 'i-M-02'], ['gept/task.html', '?set=a-W2-01', 'a-W2-01'], ['gept/practice.html', '?mistakes=1&lv=e', null], ['index.html', '', null], ['game/hero-world/index.html', '', null]];
  const bad = cases.filter(([r, s, k]) => K(r, s) !== k);
  ok(!bad.length, 'keyFromUrl: ' + JSON.stringify(bad.map(([r, s, k]) => [r + s, k, K(r, s)])));
  ok(keys.filter(k => !/^(mx|pat|ph):|^tb:|^math:mx$/.test(k)).every(k => { const u = (PS.find(p => p.items.some(x => x.key === k)).items.find(x => x.key === k) || {}).href || ''; const m = /^(?:index\.html#s\/[a-z]+\/[a-z0-9-]+)$/.test(u); return m || K(u.split('?')[0], u.includes('?') ? '?' + u.split('?')[1] : '') === k; }), '每個單元的連結打開來都認得出是哪個單元（科目頁的 iframe 連結除外，iframe 裡的頁面自己認）');
}

// ---------- 存放大小：全部單元都做滿（每格都用最大的字）----------
{
  let worst = {}; keys.forEach(k => { worst = KL.setV(worst, k, 61); });
  const nb = SM.bytes(SM.docDone(worst).n), groups = Object.keys(SM.docDone(worst).n).length;   // 2026-12-03 量文件裡的 n（成語第二批的格子只留本機，syncmerge docDone）
  ok(nb < 1500 && groups < 80, 'kids_done.n 最壞情況（' + keys.length + ' 個單元每格最大值）只有 ' + nb + ' B、' + groups + ' 組');
  ok(Object.keys(SM.normN(Object.fromEntries(Array.from({ length: 150 }, (_, i) => ['g' + i, 'Z'.repeat(128)])))).length === 100, 'normN：最多 100 組、每組 128 格（亂塞的文件也有上限）');
}

// ---------- 頁面接線 ----------
{
  const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => (e.isDirectory() ? (/^(game|test|scratchpad|考卷|_demo|node_modules|data)$/.test(e.name) ? [] : walk(path.join(d, e.name))) : /\.html$/.test(e.name) ? [path.join(d, e.name)] : []));
  const pages = walk('.').map(f => [f.replace(/\\/g, '/').replace(/^\.\//, ''), fs.readFileSync(path.join(root, f), 'utf8')]);
  const srcAt = (h, s) => h.search(new RegExp('<script src="(\\.\\./)*' + s.replace(/[.]/g, '\\.') + '(\\?v=[0-9a-f]+)?"></script>'));
  const miss = pages.filter(([, h]) => srcAt(h, 'kids-done.js') >= 0 && !(srcAt(h, 'kids-lock.js') > srcAt(h, 'kids-done.js'))).map(([f]) => f);
  ok(!miss.length, '每一頁有 kids-done.js 就在它後面載 kids-lock.js（次數才記得到）: ' + miss);
  const cm = pages.filter(([f]) => /^comics\/v\de\d\.html$/.test(f)), cmBad = cm.filter(([, h]) => !(srcAt(h, 'kids-lock.js') > srcAt(h, 'catalog.js') && srcAt(h, 'syncmerge.js') < srcAt(h, 'kids-lock.js')));
  ok(cm.length === 42 && !cmBad.length, '漫畫 42 話都在目錄後面載 kids-lock.js: ' + cmBad.map(x => x[0]));
  const gp = pages.filter(([f]) => /^gept\/(index|practice|mock|task)\.html$/.test(f)), gpBad = gp.filter(([, h]) => !(srcAt(h, 'syncmerge.js') < srcAt(h, 'kids-lock.js') && srcAt(h, 'kids-lock.js') < srcAt(h, 'gept.js') && srcAt(h, 'data/catalog.js') < srcAt(h, 'kids-lock.js')));
  ok(gp.length === 4 && !gpBad.length, '英檢 4 頁：syncmerge → 目錄 → kids-lock → gept.js: ' + gpBad.map(x => x[0]));
  ['chinese/reading.html', 'chinese/idioms/idioms.html'].forEach(f => { const h = pages.find(x => x[0] === f)[1]; ok(srcAt(h, 'kids-lock.js') > h.search(/<script src="(reading|idioms)\.js/), f + '：kids-lock.js 在篇目資料後面（進頁檢查才有路徑）'); });
  const kd = fs.readFileSync(path.join(root, 'kids-done.js'), 'utf8'), app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), cj = fs.readFileSync(path.join(root, 'comics', 'comic.js'), 'utf8'), gj = fs.readFileSync(path.join(root, 'gept', 'gept.js'), 'utf8');
  ok(kd.includes('KL.onRecord(cur, next, sec, key, val, data(), ctx())'), 'kids-done.js record() 記次數');
  ok(app.includes("if (Q.cfg && Q.cfg.lk && tot && window.KidsDone) KidsDone.record('n', Q.cfg.lk, 1)") && app.includes("lk: PLV.lv ? 'pat:' + PLV.lv : ''") && !/lk: PHF|lvMark\('ph:/.test(app) && app.includes('KidsLock.parentHtml()') && app.includes("KidsLock.state('tb:' + u.id)") && app.includes("lk.locked && tab !== 'test'") && app.includes("KidsLock.bump('tb:' + Q.cfg.tb)") && app.includes("KidsLock.gate('tb:' + unitId"), 'app.js：句型做完一回記次數＋鎖（片語 12-04 起不帶 lk、等級鈕不標 ✓）、課本練習一輪記次數、課本單元鎖（考試不擋）、家長頁解鎖');
  ok(/KidsLock\.bump\(ep\.id\)[\s\S]{0,400}localStorage\.setItem\('kids_comic'/.test(cj), 'comic.js：看完一話先記次數再寫 kids_comic（分得出第一次）');
  ok(/if \(R\.n && W\.KidsLock\) KidsLock\.bump\(R\.setId\)[\s\S]{0,80}saveBest\(R\.setId/.test(gj) && !/KidsLock\.bump\(R\.set\.id\)/.test(gj) && gj.includes('KidsLock.bump(id)'), 'gept.js：練習一組做完（不看分數）、寫作口說記次數（在存成績之前）；模擬考不記');
  const sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8'), ij = fs.readFileSync(path.join(root, 'island.js'), 'utf8'), mh = fs.readFileSync(path.join(root, 'map.html'), 'utf8');
  ok(sj.includes('KidsLock.badge(dk)') && ij.includes('KL.badge(a.dk)') && mh.includes('KL.badge(u.key)'), '科目卡、學習島說明卡、課程地圖都有標示');
}

// ---------- 🎓 國一（GRADE_SWITCH_SPEC WP5 §1-9）：正規式 g[5-9]、一冊一組、冊別從登記檔讀（ready 才進路徑） ----------
{
  ok(C(KL.slot('mg:g7a3')) === C(['g7a', 3]) && C(KL.slot('mg:g7bR')) === C(['g7b', 0]) && KL.slot('mg:g7b14')[1] === 14 && KL.keyOf('g7a', 3) === 'mg:g7a3' && KL.keyOf('g7b', 0) === 'mg:g7bR' && KL.keyOf(...KL.slot('mg:g7b14')) === 'mg:g7b14' && !KL.slot('mg:g4a1'),
    'kids-lock 國一：mg:g7a3 → 格子 g7a#3、總複習 g7b#0，keyOf 算得回來；g4 不收');
  const d7 = KL.setV({}, 'mg:g7a3', 2);
  ok(KL.getV(d7, 'mg:g7a3') === 2 && SM.normDone(d7).n.g7a === '0002', 'kids-lock 國一：done.n 一冊一組（g7a）存得住（N_GRP 通用）');
  ok(KL.evOf('mg', 'g7a3t', 85) === null && C(KL.evOf('mg', 'g7a3q', 30)) === C({ unit: 'mg:g7a3', fin: 1 }) && KL.evOf('mg', 'g7bR', 80) === null, 'kids-lock 國一：練習一輪算（不看分數）、單元測驗／總複習不算');
  const K = KL.keyFromUrl;
  ok(K('math/grade.html', '?u=g7a3') === 'mg:g7a3' && K('math/grade.html', '?r=g7b') === 'mg:g7bR' && K('math/grade.html', '?mistakes=1&t=J1') === null && K('math/grade.html', '?mock=g7a,g7b') === null && K('math/grade.html', '?u=g4a1') === null, 'kids-lock 國一：網址 ?u=g7a3／?r=g7b 會擋；錯題、段考模擬不擋');
  // 路徑：登記檔 ready 才進課程地圖（＝鎖的路徑）；ready:false（現在）不進
  const had = global.KidsGrades;   // 先記：require grades.js 會自己掛 global.KidsGrades；每支測試用新的一份（登記表不受 smoke 裡其他測試影響）
  const KG = (() => { const p = require.resolve(path.join(root, 'grades.js')); delete require.cache[p]; return require(p); })(), E = require(path.join(root, 'grades', 'j1-math.js'));
  global.KidsGrades = KG;
  try {
    KG.add(E);   // 先登記再算路徑（沒登記＝永遠沒有國一，測不出 ready 的差別）
    const m0 = KL.paths({}).filter(p => /^math:/.test(p.id)).flatMap(p => p.items.map(u => u.key));
    ok(!E.ready ? !m0.some(k => /g7/.test(k)) : m0.includes('mg:g7a1'), 'kids-lock 國一：登記檔 ready:' + E.ready + ' → 路徑' + (E.ready ? '有' : '沒有') + '國一');
    KG.entries('math', 'J1').forEach(e => { e.ready = true; });   // 同年級同科 add 不會重複 → 直接改 ready 模擬上線
    const mps = KL.paths({}).filter(p => /^math:/.test(p.id)), ks = mps.flatMap(p => p.items.map(u => u.key)), n7 = E.books.reduce((n, b) => n + b.units.length + 1, 0), b7 = mps.find(p => p.id === 'math:七下');
    ok(ks.indexOf('mg:g7a1') === ks.indexOf('mg:g6bR') + 1 && ks.slice(-1)[0] === 'mg:g7bR' && ks.filter(k => /^mg:g7/.test(k)).length === n7 && b7 && b7.items.find(u => u.key === 'mg:g7b14').title === '七下 單元十四　三視圖',
      'kids-lock 國一：ready → 七上、七下各一冊（冊別名寫在標題前）');
    const bad7 = ks.filter(k => /g7/.test(k) && (!KL.slot(k) || KL.keyOf(...KL.slot(k)) !== k));
    ok(!bad7.length, 'kids-lock 國一：每個國一單元都有自己的格子 ' + bad7);
    const L = KL.lookup({}, { done: d7 }), st = L.state('mg:g7a3');
    ok(st.n === 2 && st.locked && st.next && st.next.key === 'mg:g7a1' && !L.state('mg:g7bR').locked && st.book.id === 'math:七上', 'kids-lock 國一：做滿 2 次 → 鎖住、帶去七上最前面還沒滿的；總複習不鎖');
    let d = rec({}, 'mg', 'g7a3q', 35); d = rec(d, 'mg', 'g7a3t', 90);
    ok(T(d, 'mg:g7a3') === 1, 'kids-lock 國一：練習一輪 → 1 次（測驗不算）');
    d = rec(d, 'mg', 'g7a3q', 88); ok(T(d, 'mg:g7a3') === 2 && KL.lookup({}, { done: d }).state('mg:g7a3').locked, 'kids-lock 國一：再練一輪 → 2 次、鎖住');
  } finally { if (had) global.KidsGrades = had; else delete global.KidsGrades; }
}

// ---------- 📙 國中國文（JC-W）：次數讀 kids_jh_zh.u[單元].n、一冊一條路徑、不在 kids_done 開格子 ----------
{
  ok(KL.isJc('jc:hl-g7a-u1') && KL.isJc('jc:kh-g8b-z3') && !KL.isJc('jc:xx-g7a-u1') && !KL.isJc('hl-g7a-u1') && !KL.slot('jc:hl-g7a-u1'), 'jc: 認得國文單元 key、沒有 kids_done 格子');
  ok(KL.jcTimes({ u: { 'hl-g7a-u1': { n: 3 } } }, 'jc:hl-g7a-u1') === KL.MAX && KL.jcTimes({ u: { 'hl-g7a-u1': { n: 3 } } }, 'jc:hl-g7a-u1', { 'jc:hl-g7a-u1': 3 }) === 0 && KL.jcTimes({ u: { 'hl-g7a-u1': { n: 4 } } }, 'jc:hl-g7a-u1', { 'jc:hl-g7a-u1': 3 }) === 1 && KL.jcTimes({ u: { 'hl-g7a-u1': { n: 1 } } }, 'jc:hl-g7a-u1') === 1 && KL.jcTimes({}, 'jc:hl-g7a-u1') === 0 && KL.jcTimes(null, 'jc:hl-g7a-u1') === 0 && KL.jcTimes({ u: { 'hl-g7a-u1': { n: 'x' } } }, 'jc:hl-g7a-u1') === 0, 'jc: jcTimes 讀 n、封頂 MAX、壞資料＝0');
  ok(KL.keyFromUrl('chinese/jh/jh.html', '?u=hl-g7a-u3&tab=prac') === 'jc:hl-g7a-u3' && KL.keyFromUrl('/chinese/jh/jh.html', '?u=hl-g7a-u3&preview=1', 'localhost') === null && KL.keyFromUrl('/chinese/jh/jh.html', '?u=hl-g7a-u3&preview=1', 'kids.example.com') === 'jc:hl-g7a-u3' && KL.keyFromUrl('chinese/jh/jh.html', '?mistakes=1') === null && KL.keyFromUrl('chinese/jh/jh.html', '') === null && KL.keyFromUrl('chinese/jh/jh.html', '?u=bad') === null, 'jc: keyFromUrl 單元頁才算（預覽、錯題、冊列表不擋）');
  const had = global.KidsGrades;
  delete require.cache[require.resolve(path.join(root, 'grades.js'))];
  const KG = require(path.join(root, 'grades.js')); global.KidsGrades = KG;
  try {
    const z1 = require(path.join(root, 'grades', 'j1-chinese.js')), z2 = require(path.join(root, 'grades', 'j2-chinese.js'));
    KG.add(z1); KG.add(z2);
    const rd0 = z1.books.map(b => b.ready), rd2 = z2.books.map(b => b.ready);
    ok(KL.paths(DATA).filter(p => /^jc:/.test(p.id)).map(p => p.id).join() === 'jc:七上（翰林）,jc:七下（翰林）,jc:八上（康軒）,jc:八下（康軒）', 'jc: 照登記檔 KG.bookReady 一冊一冊開（12-04 四冊全開）');
    z1.books.forEach(b => { b.ready = b.id === 'g7a'; }); z2.books.forEach(b => { b.ready = false; });   // 模擬只開七上：沒開的冊不列
    ok(KL.paths(DATA).filter(p => /^jc:/.test(p.id)).map(p => p.id).join() === 'jc:七上（翰林）', 'jc: 模擬只開七上 → 七下、康軒八上下不列');
    z1.books.forEach(b => { b.ready = true; });
    const ps = KL.paths(DATA).filter(p => /^jc:/.test(p.id));
    ok(ps.length === 2 && ps[0].id === 'jc:七上（翰林）' && ps[0].items.length === 15 && ps[1].items[0].key === 'jc:hl-g7b-u1' && /回國文/.test(ps[0].back.label || JSON.stringify(ps[0].back)), 'jc: 一冊一條路徑（七上、七下各 15 單元）' + ps.map(p => p.id + ':' + p.items.length));
    const u = { 'hl-g7a-u1': { n: 2 }, 'hl-g7a-u2': { n: 1 } }, L = KL.lookup(DATA, { done: {}, jhzh: { u } });
    const s1 = L.state('jc:hl-g7a-u1');
    ok(s1.n === 2 && s1.locked && s1.next && s1.next.key === 'jc:hl-g7a-u2' && s1.book.done === 1 && s1.book.total === 15, 'jc: 做滿 2 輪 → 鎖、帶去同冊還沒滿的；進度 1/15');
    ok(L.state('jc:hl-g7a-u2').n === 1 && !L.state('jc:hl-g7a-u2').locked && L.of('jc:hl-g7a-u2') && L.of('jc:hl-g7a-u2').n === 1, 'jc: 1 輪不鎖、徽章查得到');
    ok(KL.lookup(DATA, { done: {}, jhzh: { u: { 'hl-g7a-z3': { n: 9 } } } }).state('jc:hl-g7a-z3').locked, 'jc: 每冊最後一個也會鎖（12-03 拿掉安全閥）');
    const jcb = KL.jcUnlock({}, { u }, 'jc:hl-g7a-u1'), L2 = KL.lookup(DATA, { done: {}, jhzh: { u }, jcb });
    ok(jcb['jc:hl-g7a-u1'] === 2 && L2.state('jc:hl-g7a-u1').n === 0 && !L2.state('jc:hl-g7a-u1').locked, 'jc: 家長解鎖記本機 kids_lock_jc（n − 解鎖時的 n）→ 再 2 次');
    const fullU = {}; ps[0].items.forEach(x => { fullU[x.key.slice(3)] = { n: 2 }; });
    const LF = KL.lookup(DATA, { done: {}, jhzh: { u: fullU } }); ok(!LF.state('jc:hl-g7a-u1').locked && LF.state('jc:hl-g7a-u1').book.done === 15, 'jc: 整冊 15 課都滿 2 輪 → 整冊一起解鎖');
    const rb = KL.jcRestart({}, { u: fullU }, ps[0].items.map(x => x.key)), LR = KL.lookup(DATA, { done: {}, jhzh: { u: fullU }, jcb: rb });
    ok(LR.state('jc:hl-g7a-u5').n === 0 && LR.state('jc:hl-g7a-u5').book.done === 0 && !('jc:hl-g7b-u1' in rb), 'jc: 這冊重來（或整冊練滿開新一輪）→ 整冊從 0 算，別冊不動');
    ok(KL.lookup(DATA, { done: { n: {} }, jhzh: {} }).state('jc:hl-g7a-u1').n === 0, 'jc: 不讀 kids_done.n');
    z1.books.forEach((b, i) => { if (rd0[i] === undefined) delete b.ready; else b.ready = rd0[i]; });   // 還原
    z2.books.forEach((b, i) => { if (rd2[i] === undefined) delete b.ready; else b.ready = rd2[i]; });
  } finally { if (had) global.KidsGrades = had; else delete global.KidsGrades; }
}

// ---------- 🔬 國一自然（mm:science:g7a3）：次數讀 kids_jh_sc.u[單元].n，規則同國文（2 輪鎖、整冊練滿一起解鎖、家長解鎖記本機 kids_lock_jc）----------
{
  ok(KL.isSc('mm:science:g7a3') && KL.isJh('mm:science:g7b12') && !KL.isSc('mm:science:n3') && KL.counted('mm:science:g7a3') && !KL.slot('mm:science:g7a3'), 'sc: 認得國一自然單元 key、算次數、沒有 kids_done 格子（五六年級 n3 照舊走格子）');
  ok(KL.jcTimes({ u: { g7a3: { n: 3 } } }, 'mm:science:g7a3') === KL.MAX && KL.jcTimes({ jhzh: { u: { g7a3: { n: 9 } } }, jhsc: { u: { g7a3: { n: 1 } } } }, 'mm:science:g7a3') === 1 && KL.jcTimes({ jhzh: { u: { 'hl-g7a-u1': { n: 1 } } }, jhsc: {} }, 'jc:hl-g7a-u1') === 1, 'sc: 次數讀 kids_jh_sc（兩科一起給時照單元挑，不會讀到國文的）');
  ok(KL.keyFromUrl('mindmap/science7.html', '?u=g7a3') === 'mm:science:g7a3' && KL.keyFromUrl('mindmap/science7.html', '?u=g7a3&mistakes=1') === null && KL.keyFromUrl('mindmap/science7.html', '?mock=1') === null && KL.keyFromUrl('mindmap/science7.html', '?u=g7a3&preview=1', '127.0.0.1') === null && KL.keyFromUrl('mindmap/science7.html', '?u=n3') === null, 'sc: science7.html?u=g7a3 → mm:science:g7a3；錯題、段考模擬、預覽不擋');
  const had = global.KidsGrades;
  delete require.cache[require.resolve(path.join(root, 'grades.js'))];
  const KG = require(path.join(root, 'grades.js')); global.KidsGrades = KG;
  const sc = require(path.join(root, 'grades', 'j1-science.js')), was = sc.ready;
  try {
    sc.ready = true; KG.add(sc);
    const p = KL.paths(DATA).find(x => x.items.some(u => KL.isSc(u.key)));
    ok(p && p.items.every(u => KL.isSc(u.key)) && p.items.length >= 2, 'sc: 一冊一條路徑 ' + (p && p.id + ':' + p.items.length));
    const k0 = p.items[0].key, k1 = p.items[1].key, id = k => k.slice(11), u = { [id(k0)]: { n: 2 }, [id(k1)]: { n: 1 } };
    const L = KL.lookup(DATA, { done: {}, jhsc: { u } }), s0 = L.state(k0);
    ok(s0.n === 2 && s0.locked && s0.next.key === k1 && s0.book.done === 1 && s0.book.total === p.items.length && !L.state(k1).locked, 'sc: 2 輪 → 鎖、帶去同冊還沒滿的；1 輪不鎖');
    const jcb = KL.jcUnlock({}, { jhzh: {}, jhsc: { u } }, k0);
    ok(jcb[k0] === 2 && !KL.lookup(DATA, { done: {}, jhsc: { u }, jcb }).state(k0).locked, 'sc: 家長解鎖（本機 kids_lock_jc）→ 再 2 次');
    const full = {}; p.items.forEach(x => { full[id(x.key)] = { n: 2 }; });
    ok(!KL.lookup(DATA, { done: {}, jhsc: { u: full } }).state(k0).locked, 'sc: 整冊都滿 2 輪 → 整冊一起解鎖');
    const rb = KL.jcRestart({}, { jhzh: {}, jhsc: { u: full } }, p.items.map(x => x.key));
    ok(KL.lookup(DATA, { done: {}, jhsc: { u: full }, jcb: rb }).state(k1).n === 0, 'sc: 這冊重來 → 整冊從 0 算');
    ok(!KL.lookup(DATA, { done: {}, jhsc: 'bad' }).state(k0).locked && !KL.lookup(DATA, { done: {} }).state(k0).locked, 'sc: 壞資料、沒資料 → 不鎖');
  } finally { sc.ready = was; if (had) global.KidsGrades = had; else delete global.KidsGrades; }
}

// ---------- 2026-12-04 鎖擴到國一社會（s7:）＋國文／自然／社會的解鎖跟著分區同步（紀錄的 b）＋家長熱度圖 ----------
{
  // 🌏 社會：次數＝kids_jh_so.done['<單元>n']、基準 done['<單元>b']；練習一組才算（單元測驗、學、錯題、段考模擬不算）
  ok(KL.isSo('s7:g7ag1') && KL.isJh('s7:g7bc6') && !KL.isSo('s7:g7ag9x') && !KL.isSo('mm:social:u1') && KL.counted('s7:g7ah0') && !KL.slot('s7:g7ag1'), 'so: 認得國一社會單元 key、算次數、沒有 kids_done 格子');
  ok(KL.jcN({ done: { g7ag1n: 3, g7ag1p1: 90 } }, 's7:g7ag1') === 3 && KL.jcTimes({ done: { g7ag1n: 3 } }, 's7:g7ag1') === 2 && KL.jcTimes({ done: { g7ag1n: 3, g7ag1b: 2 } }, 's7:g7ag1') === 1 && KL.jcTimes({ jhzh: { u: { 'hl-g7a-u1': { n: 5 } } }, jhso: { done: { g7ag1n: 1 } } }, 's7:g7ag1') === 1 && KL.jcTimes({ done: 'x' }, 's7:g7ag1') === 0,
    'so: n 讀 done.<單元>n、減掉 done.<單元>b、封頂 2；幾科一起給時照單元挑；壞資料＝0');
  const K = KL.keyFromUrl;
  ok(K('social7/unit.html', '?u=g7ag3&tab=prac') === 's7:g7ag3' && K('social7/unit.html', '?mistakes=1') === null && K('social7/unit.html', '?u=g7ag3&mistakes=1') === null && K('social7/unit.html', '?mock=g7a1') === null && K('social7/unit.html', '?u=g7ag3&preview=1', 'localhost') === null && K('social7/unit.html', '') === null && K('social7/unit.html', '?u=bad') === null,
    'so: social7/unit.html?u= → s7:；錯題、段考模擬、本機預覽、冊列表不擋');
  // 解鎖基準：國文、自然 u[單元].b，社會 done.<單元>b；舊的本機 kids_lock_jc 也算（搬過去之前）
  ok(KL.jcB({ u: { 'hl-g7a-u1': { n: 4, b: 2 } } }, 'jc:hl-g7a-u1') === 2 && KL.jcTimes({ u: { 'hl-g7a-u1': { n: 4, b: 2 } } }, 'jc:hl-g7a-u1') === 2 && KL.jcTimes({ u: { 'hl-g7a-u1': { n: 4, b: 2 } } }, 'jc:hl-g7a-u1', { 'jc:hl-g7a-u1': 3 }) === 1 && KL.jcTimes({ u: { g7a3: { n: 3, b: 3 } } }, 'mm:science:g7a3') === 0,
    'b: 這一輪次數＝n − max(紀錄的 b, 舊本機 kids_lock_jc)');
  // withB：只會變大、只回變了的科、put 參數給 KidsJH.put
  const jh = { jhzh: { u: { 'hl-g7a-u1': { n: 2, best: 90, ok: { c1: 2 } } }, m: { 'hl-g7a-m1': 80 } }, jhsc: { u: { g7a3: { n: 3, b: 1, qz: 70 } } }, jhso: { done: { g7ag1n: 2, g7ag1p1: 85 }, q: { 'g7ag1-p01': 1 } } };
  const W1 = KL.withB(jh, { 'jc:hl-g7a-u1': 2, 'mm:science:g7a3': 3, 's7:g7ag1': 2, 'mm:science:g7a4': 0, 'x:y': 9 });
  ok(Object.keys(W1).sort().join() === 'sc,so,zh' && W1.zh.s.u['hl-g7a-u1'].b === 2 && W1.zh.s.u['hl-g7a-u1'].best === 90 && W1.zh.s.m['hl-g7a-m1'] === 80 && W1.sc.s.u.g7a3.b === 3 && W1.sc.s.u.g7a3.qz === 70 && W1.so.s.done.g7ag1b === 2 && W1.so.s.done.g7ag1p1 === 85 && W1.so.s.q['g7ag1-p01'] === 1
    && C(W1.zh.put) === C([['zh', 'u', 'hl-g7a-u1', W1.zh.s.u['hl-g7a-u1']]]) && C(W1.so.put) === C([['so', 'done', 'g7ag1b', 2]]) && !('b' in jh.jhzh.u['hl-g7a-u1']),
    'withB: b 寫進那一科的紀錄（其他欄照留、不改原物件）；put 給 KidsJH.put');
  ok(!Object.keys(KL.withB(jh, { 'mm:science:g7a3': 1 })).length && !Object.keys(KL.withB({}, {})).length && !Object.keys(KL.withB(null, { 'jc:hl-g7a-u1': 'x' })).length, 'withB: 比原本小或一樣、壞值 → 不寫（取大）');
  // 跨裝置：A 台家長解鎖 → jzh／jsc／jso 的 d 帶著 b → B 台合併後也解鎖了（同步取大；B 台在那之後又練了也照算）
  const JCC = SM.JH_PARTS.jzh.codec, SCC = SM.JH_PARTS.jsc.codec, SOC = SM.JH_PARTS.jso.codec;
  const A = { jhzh: { u: { 'hl-g7a-u1': { n: 2, best: 90 } } }, jhsc: { u: { g7a3: { n: 2, qz: 80 } } }, jhso: { done: { g7ag1n: 2 } } };
  const Wa = KL.withB(A, KL.jcRestart({}, A, ['jc:hl-g7a-u1', 'mm:science:g7a3', 's7:g7ag1']));
  const dA = { zh: JCC.pack(Wa.zh.s), sc: SCC.pack(Wa.sc.s), so: SOC.pack(Wa.so.s) };
  const B = { jhzh: { u: { 'hl-g7a-u1': { n: 2, best: 70 } } }, jhsc: { u: { g7a3: { n: 2 } } }, jhso: { done: { g7ag1n: 2 } } };
  const Bm = { jhzh: JCC.unpack(JCC.merge(JCC.pack(B.jhzh), dA.zh), B.jhzh), jhsc: SCC.unpack(SCC.merge(SCC.pack(B.jhsc), dA.sc), B.jhsc), jhso: SOC.unpack(SOC.merge(SOC.pack(B.jhso), dA.so), B.jhso) };
  ok(['jc:hl-g7a-u1', 'mm:science:g7a3', 's7:g7ag1'].every(k => KL.jcTimes(B, k) === 2 && KL.jcTimes(Bm, k) === 0) && Bm.jhzh.u['hl-g7a-u1'].best === 90 && Bm.jhzh.u['hl-g7a-u1'].b === 2 && Bm.jhsc.u.g7a3.b === 2 && Bm.jhso.done.g7ag1b === 2,
    'sync: A 台解鎖（b）經 jzh／jsc／jso 合併到 B 台 → B 台也是這一輪 0 次（其他欄照合併）');
  const C3 = { jhzh: { u: { 'hl-g7a-u1': { n: 3 } } } }, M3 = JCC.unpack(JCC.merge(JCC.pack(C3.jhzh), dA.zh), C3.jhzh);
  ok(M3.u['hl-g7a-u1'].n === 3 && M3.u['hl-g7a-u1'].b === 2 && KL.jcTimes({ jhzh: M3 }, 'jc:hl-g7a-u1') === 1, 'sync: B 台在解鎖後又練一輪（n 3）＋A 台的 b 2 → 這一輪 1 次（n、b 各自取大）');
  ok(C(JCC.merge(dA.zh, JCC.pack({ u: { 'hl-g7a-u1': { n: 2, b: 1 } } }))) === C(dA.zh) && C(SCC.merge(dA.sc, SCC.pack({ u: { g7a3: { n: 2, b: 1 } } }))) === C(dA.sc) && C(SOC.merge(dA.so, SOC.pack({ done: { g7ag1n: 1, g7ag1b: 1 } }))) === C(dA.so)
    && C(JCC.merge(dA.zh, JCC.pack(Wa.zh.s))) === C(dA.zh) && C(JCC.pack(JCC.unpack(dA.zh))) === C(dA.zh) && C(SCC.pack(SCC.unpack(dA.sc))) === C(dA.sc), 'codec: b 取大（小的不會蓋掉）、冪等、pack(unpack(d)) == d');
  ok(JCC.pack({ u: { 'hl-g7a-u1': { n: 2, at: 1.8e12 } } }).hl7a.split('|')[0].split('.').length === 5 && JCC.pack({ u: { 'hl-g7a-u1': { n: 2, at: 1.8e12, b: 2 } } }).hl7a.split('|')[0].split('.').length === 6 && SCC.pack({ u: { g7a3: { n: 2, at: 1.8e12 } } }).s7a.split('|')[2].split('.').length === 10,
    'codec: 沒解鎖過不多寫 b 段（舊版裝置看到的格式跟以前一樣）');
  // 社會頁接線：只有練習一組做完 +1；開始練習（含再做一次、下一組）先問鎖；單元測驗是 alt；頁面載 kids-lock.js
  const s7 = fs.readFileSync(path.join(root, 'social7', 's7.js'), 'utf8'), uh = fs.readFileSync(path.join(root, 'social7', 'unit.html'), 'utf8');
  ok(/if \(R\.mode === 'prac'\) \{ put\('done', U\.id \+ 'p' \+ R\.g, g\.pct\); put\('done', U\.id \+ 'n'/.test(s7) && (s7.match(/U\.id \+ 'n'/g) || []).length === 2 && /function start\(mode, g\) \{\s*if \(mode === 'prac' && locked\(g\)\) return;/.test(s7) && /KidsLock\.gate\('s7:' \+ U\.id[^\n]*alt: \[\{ label: '📝 去做單元測驗'/.test(s7) && /<script src="\.\.\/kids-lock\.js"><\/script>/.test(uh),
    'so: s7.js 練習一組做完才記 n；start(prac) 先問 KidsLock.gate（alt＝單元測驗）；unit.html 載 kids-lock.js');
  // 家長熱度圖：國文另成一組（不混在國語）；還沒開的冊（L.hide）不畫
  const KD = require(path.join(root, 'kids-daily.js'))._core, tod = '261204', t0 = Date.UTC(2026, 11, 4, 2);
  let R = {}; [['chinese', 'jc:hl-g7a-u1'], ['chinese', 'jc:hl-g7b-u1'], ['chinese', 'zh1-01'], ['social', 's7:g7ag1'], ['science', 'mm:science:g7a3']].forEach(([s, id], i) => { R = KD.rangeAdd(R, tod, t0 + i * 6e4, s, { id, name: id }, true); });
  const L = { hide: id => id === 'jc:hl-g7b-u1', st: id => (KL.isJh(id) ? { n: 2, locked: true, book: { id: 'b:' + id.split(':')[0], name: 'x', done: 1, total: 3 } } : null), bar: KL.barHtml };
  const v = KD.rangeView(R, tod, L), h = KD.rangeCard(v, tod, L);
  ok(v.map(s => s.k).join() === 'chinese,jc,social,science' && v.find(s => s.k === 'jc').name === '國文' && v.find(s => s.k === 'jc').units.map(u => u.id).join() === 'jc:hl-g7a-u1' && v.find(s => s.k === 'chinese').units.map(u => u.id).join() === 'zh1-01',
    'heat map: 國文另成一組、排在國語後面；七下（還沒開）不畫');
  ok(['jc', 'social', 'science'].every(k => new RegExp('data-subj="' + k + '"[\\s\\S]*?✓✓🔒[\\s\\S]*?這冊解鎖進度').test(h)) && (h.match(/data-kl-unlock="(jc:hl-g7a-u1|s7:g7ag1|mm:science:g7a3)"/g) || []).length === 3, 'heat map: 國文、社會、自然都有 ✓✓🔒、解鎖鈕、這冊解鎖進度');
}

// ---------- 2026-12-03 code review 修正（回歸）----------
{
  const K = KL.keyFromUrl, src = f => fs.readFileSync(path.join(root, f), 'utf8');
  // ② 網址：只放過那一頁真的有的模式、真的值；preview 只在本機
  const cs = [['math/balance.html', '?mistakes=x', 'math:balance'], ['math/balance.html', '?mistakes=word', 'math:balance'], ['math/short-division.html', '?mistakes=word', null], ['math/short-division.html', '?mistakes=1', null],
    ['ai/secrets.html', '?mistakes=1', 'ai:secrets'], ['comics/v1e1.html', '?mistakes=1', 'v1e1'], ['chinese/idioms/idioms.html', '?i=cy012&mistakes=1', 'cy012'], ['math/balance.html', '?review=1', 'math:balance'], ['math/balance.html', '?mock=1', 'math:balance'],
    ['chinese/reading.html', '?a=zh2-07&review=1', 'zh2-07'], ['mindmap/social.html', '?u=u3&review=2', 'mm:social:u3'], ['mindmap/social.html', '?u=u3&mock=2', 'mm:social:u3'], ['mindmap/science7.html', '?u=g7a3&mock=sel', null], ['geo/unit.html', '?u=t2&mistakes=1', null], ['gept/task.html', '?set=e-W1-01&mistakes=1', 'e-W1-01']];
  const bad = cs.filter(([r, s, k]) => K(r, s) !== k);
  ok(!bad.length, '② keyFromUrl 只放過真的有的模式／值: ' + JSON.stringify(bad.map(([r, s, k]) => [r + s, k, K(r, s)])));
  ok(K('chinese/reading.html', '?a=zh2-07&preview=1', 'localhost') === null && K('chinese/reading.html', '?a=zh2-07&preview=1', '127.0.0.1') === null && K('chinese/reading.html', '?a=zh2-07&preview=1', 'kids.example.com') === 'zh2-07' && K('chinese/reading.html', '?a=zh2-07&preview=1') === 'zh2-07', '② preview=1 只在 localhost／127.0.0.1 放過');
  ok(/keyFromUrl\(rel, location\.search, location\.hostname\)/.test(src('kids-lock.js')), '② auto() 把 hostname 傳進 keyFromUrl');

  // ① 同一頁「再做一次／再來一輪／從頭」都先問鎖
  const has = (f, re, m) => ok(re.test(src(f)), '① ' + f + '：' + m);
  has('chinese/reading.js', /function startRound\(again\) \{\n    if \(window\.KidsLock && KidsLock\.gate\(R\.art\.id, \{ retry:/, 'startRound 先 gate');
  has('chinese/idioms/idioms.js', /function startRound\(again\) \{\n    if \(window\.KidsLock && KidsLock\.gate\(R\.id, \{ retry:/, 'startRound 先 gate');
  has('comics/comic.js', /dataset\.c === 'again'\) \{ const re = [^\n]*KidsLock\.gate\(ep\.id, \{ retry: re \}\)/, '從頭再看一次先 gate');
  has('mindmap/mindmap.js', /quizAgain:function\(\)\{[^\n]*paintDone\(\); if\(document\.getElementById\('kl-gate'\)\) return; startQuiz\(\);/, 'quizAgain 先 paintDone（gate）');
  has('math/short-division.html', /function tryStart\(mode\) \{\n  if \(window\.KidsLock && KidsLock\.gate\('math:sd'/, 'tryStart 先 gate');
  has('math/short-division.html', /function wStart\(\) \{\n  if \(window\.KidsLock && KidsLock\.gate\('math:gw'/, 'wStart 先 gate');
  has('math/balance.html', /btn-reset'\)\.addEventListener\('click', function re\(\)\{ if \(!MK && window\.KidsLock && KidsLock\.gate\('math:balance'/, '重來先 gate');
  ['ai/ask-well.html', 'ai/hallucinate.html', 'ai/secrets.html'].forEach(f => has(f, /function start\(\)\{if\(window\.KidsLock&&KidsLock\.gate\([\s\S]{0,120}retry:start\}\)\)return;[\s\S]*function practice\(\)\{if\(window\.KidsLock&&KidsLock\.gate\([\s\S]{0,120}retry:practice\}\)\)return;/, '再玩一次、再練 N 題先 gate'));
  // ⑤ 倍數、分數、地理：MANUAL（進頁不擋），只在開始練習一輪時問、帶「去做單元測驗」
  has('math/multiples.html', /function pStart\(\) \{\n  if \(window\.KidsLock && KidsLock\.gate\('math:mul', \{ retry: pStart, alt: \[\{ label: '📝 去做單元測驗'/, '⑤ pStart gate＋單元測驗');
  has('math/fraction.html', /function pStart\(\) \{\n  if \(window\.KidsLock && KidsLock\.gate\('math:frc', \{ retry: pStart, alt: \[\{ label: '📝 去做單元測驗'/, '⑤ pStart gate＋單元測驗');
  has('geo/geo.js', /function start\(mode, g\) \{\n      if \(mode !== 'test' && window\.KidsLock && KidsLock\.gate\('geo:' \+ uid, \{[^\n]*alt: \[\{ label: '📝 去做單元測驗'/, '⑤ start（練習）gate＋單元測驗；測驗不擋');
  has('kids-lock.js', /const MANUAL = \/\^\(math\\\/\(grade\|multiples\|fraction\)\|geo\\\/unit\|/, '⑤ MANUAL 含倍數、分數、地理單元頁');

  // ⑥ 國語、成語：沒過關也算一輪（bump，不寫 done.zh／done.cy＝不算完成）
  has('chinese/reading.js', /if \(g\.pass\) doneRec\(a\.id, g\.pct\);\n    else try \{ if \(window\.KidsLock\) KidsLock\.bump\(a\.id\);/, '⑥ 沒過關 bump');
  has('chinese/idioms/idioms.js', /if \(g\.pass\) doneRec\(R\.id, g\.pct\);\n    else try \{ if \(window\.KidsLock\) KidsLock\.bump\(R\.id\);/, '⑥ 沒過關 bump');
  { const b1 = KL.onRecord({}, SM.normDone({}), 'n', 'zh1-03', 1, {}, { done: {} }), b2 = KL.onRecord(b1, SM.normDone(b1), 'n', 'zh1-03', 1, {}, { done: b1 });
    ok(KL.times(b1, 'zh1-03', false) === 1 && KL.times(b2, 'zh1-03', false) === 2 && !SM.normDone(b2).zh['zh1-03'] && KL.onRecord({}, {}, 'n', 'cyu03', 1, {}, { done: {} }) && KL.getV(KL.onRecord({}, SM.normDone({}), 'n', 'cyu03', 1, {}, { done: {} }), 'cyu03') === 0, '⑥ 國語沒過關兩輪 → 2 次（不算完成）；成語單元測驗 bump 不算'); }

  // ⑦ 封頂的格子：不鎖、不算進這冊進度；其他章照樣整冊練滿換輪
  { const bk = PS.find(p => p.id === 'math:五下'), cnt = bk.items.filter(u => KL.counted(u.key));
    let d = KL.setV({}, 'mg:g5b1', 61); d = KL.setV(d, 'mg:g5b2', 2);
    const L = KL.lookup(DATA, { done: d }), s1 = L.state('mg:g5b1'), s2 = L.state('mg:g5b2');
    ok(!s1.locked && s2.locked && s2.book.total === cnt.length - 1 && s2.book.done === 1 && !s2.todo.some(u => u.key === 'mg:g5b1'), '⑦ v=61（第 20 輪）不鎖、不算進進度（' + s2.book.done + '/' + s2.book.total + '）');
    let full = KL.setV({}, 'mg:g5b1', 61); cnt.forEach(u => { if (u.key !== 'mg:g5b1') full = KL.setV(full, u.key, 2); });
    ok(cnt.every(u => !KL.lookup(DATA, { done: full }).state(u.key).locked), '⑦ 其他章都滿 2 次 → 整冊解鎖（封頂那章不擋）');
    const nx = rec(full, 'mg', 'g5b4q', 50);
    ok(KL.getV(nx, 'mg:g5b4') === 4 && KL.getV(nx, 'mg:g5b2') === 3 && KL.getV(nx, 'mg:g5b1') === 61, '⑦ 整冊換到下一輪；封頂那格值不變（不往下改）');
    const sc = { done: {}, jhsc: { u: { g7a3: { n: 99 } } }, jcb: { 'mm:science:g7a3': 97 } };
    ok(KL.jcTimes(sc, 'mm:science:g7a3', sc.jcb) === 2 && KL.lookup(DATA, sc).satOf('mm:science:g7a3') && !KL.view({ id: 'x', items: [{ key: 'mm:science:g7a3' }, { key: 'mm:science:g7a4' }] }, 'mm:science:g7a3', () => 2, KL.lookup(DATA, sc).satOf).locked, '⑦ 國一自然 n=99（封頂）→ 不鎖'); }

  // ④ 國一、國二英文課本：tb:en-g7a-uN／en-g8b-uN 有格子（en7a…en8b），主文件不帶、走 jen；考試不算
  { ok(C(KL.slot('tb:en-g7a-u0')) === C(['en7a', 0]) && C(KL.slot('tb:en-g8b-u6')) === C(['en8b', 6]) && KL.keyOf('en7b', 3) === 'tb:en-g7b-u3' && KL.keyOf(...KL.slot('tb:en-g8a-u1')) === 'tb:en-g8a-u1' && !KL.slot('tb:en-g7a-m1') && !KL.slot('tb:en-g9a-u1'), '④ 國一、國二課本單元有格子；段考模擬沒有');
    ok(KL.evOf('tb', 'en-g7a-u1', 90) === null && KL.counted('tb:en-g7a-u1'), '④ 課本考試＝單元測驗不算；練習一輪算');
    let d = KL.onRecord({}, SM.normDone({}), 'n', 'tb:en-g7a-u2', 1, {}, { done: {} }); d = KL.onRecord(d, SM.normDone(d), 'n', 'tb:en-g7a-u2', 1, {}, { done: d });
    d = KL.onRecord(d, SM.normDone(d), 'n', 'tb:en-g8a-u1', 1, {}, { done: d });
    const bk = { id: 'english:七上', items: [0, 1, 2, 3].map(i => ({ key: 'tb:en-g7a-u' + i })) };
    ok(KL.times(d, 'tb:en-g7a-u2', false) === 2 && KL.view(bk, 'tb:en-g7a-u2', k => KL.times(d, k, false)).locked && KL.times(d, 'tb:en-g8a-u1', false) === 1, '④ bump 兩輪 → 2 次、鎖住');
    const main = SM.normalize({ done: d }).done, part = SM.normPart({ done: d }, 'jen');
    ok(!main.n && part.done && part.done.n.en7a && part.done.n.en8a && KL.getV(SM.joinJH(SM.normalize({ done: {} }), { jen: part }).done, 'tb:en-g7a-u2') === 2, '④ 主文件 +0 B（n 不帶 en7a…），國中分區 jen 帶得到、合得回來');
    ok(KL.getV(SM.zhDoneBack(main, d, {}, {}), 'tb:en-g7a-u2') === 2 && SM.canon(SM.stripJH({ done: d }, ['jen']).done.n || {}) === SM.canon({}), '④ writeLocal 把本機格子併回；stripJH 主文件不留'); }

  // ③ iframe 裡的單元頁沒有 grades.js：completion.js 借 window.top 那份（國一數學、國一自然才會鎖）
  { const had = global.KidsGrades, hadTop = global.top;
    delete require.cache[require.resolve(path.join(root, 'grades.js'))];
    const KG = require(path.join(root, 'grades.js')), E = require(path.join(root, 'grades', 'j1-math.js')), S7 = require(path.join(root, 'grades', 'j1-science.js')), w0 = E.ready, s0 = S7.ready;
    try {
      E.ready = true; S7.ready = true; KG.add(E); KG.add(S7); KG.entries('math', 'J1').forEach(e => { e.ready = true; });
      delete global.KidsGrades; global.top = { KidsGrades: KG };
      const L = KL.lookup({}, { done: KL.setV({}, 'mg:g7a3', 2), jhsc: { u: { g7a3: { n: 2 } } }, jcb: {} });
      ok(L.byKey['mg:g7a3'] && L.state('mg:g7a3').locked && L.state('mm:science:g7a3').locked, '③ 自己沒有 KidsGrades、top 有 → 國一數學、國一自然照樣鎖');
      global.top = { get KidsGrades() { throw new Error('cross-origin'); } };
      ok(!KL.lookup({}, { done: KL.setV({}, 'mg:g7a3', 2) }).state('mg:g7a3').locked, '③ top 跨網域讀不到 → 不丟錯、不鎖');
    } finally { E.ready = w0; S7.ready = s0; if (hadTop === undefined) delete global.top; else global.top = hadTop; if (had) global.KidsGrades = had; else delete global.KidsGrades; }
  }
}

console.log(`kids-lock: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
