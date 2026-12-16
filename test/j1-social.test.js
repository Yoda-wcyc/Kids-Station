// node test/j1-social.test.js [單元…]  — 🌏 國一社會（docs/G7_SOCIAL_SPEC.md §10-1；S0）
//   不給參數：登記檔／catalog／資料檔三方一致＋每個 social7/data/*.js 檔＋引擎規則（序號、完成、合併、段考模擬抽題、圖表）＋頁面接線
//   給參數：只驗那幾個資料檔（內容包交件用，例 node test/j1-social.test.js g7ag3；段考模擬 mock-g7a）
//   checked 沒填的單元＝準備中：列出來，不算錯。
'use strict';
const fs = require('fs'), path = require('path');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const root = path.join(__dirname, '..');
const CK = require(path.join(root, 'social7', 'check.js')), { S7, CAT, REG } = CK;
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.error('FAIL ' + m); } };
const read = f => readN(path.join(root, f));
const args = process.argv.slice(2), pending = [];

// ---------- 資料檔 ----------
function checkFile(name) {
  const file = path.join(CK.DDIR, name + '.js');
  if (!fs.existsSync(file)) { ok(false, name + '：找不到 social7/data/' + name + '.js'); return []; }
  let L; try { L = CK.loadFile(file); } catch (e) { ok(false, name + ' 載入失敗：' + e.message); return []; }
  ok(L.head && !L.bom, name + '：檔頭要是 /* 註解（UTF-8、沒有 BOM）');
  const ids = [];
  if (/^mock-g7[ab]$/.test(name)) { ok(L.mocks.length >= 1 && !L.units.length, name + '：只呼叫 S7.addMock'); L.mocks.forEach(m => { const r = CK.checkMock(m, file); r.errors.forEach(e => ok(false, e)); ok(!r.errors.length, m.id + ' 段考模擬專屬題組格式'); if (r.pending) pending.push(m.id); S7.leaves(m.sets).forEach(x => ids.push(x.q.id)); }); return ids; }
  ok(L.units.length === 1 && !L.mocks.length, name + '：只呼叫 S7.add 一次（現在 ' + L.units.length + '）');
  L.units.forEach(u => { const r = CK.checkUnit(u, file); r.errors.forEach(e => ok(false, e)); ok(!r.errors.length, (u.id || name) + ' 內容檢查'); if (r.pending) pending.push(u.id); S7.allLeaves(u).concat(S7.leaves((u.extra || {}).qs)).forEach(x => x.q && ids.push(x.q.id)); });
  return ids;
}

if (args.length) {
  args.forEach(a => checkFile(a.replace(/\.js$/, '')));
} else {
  // ---------- §10-1 #1：登記檔＝catalog（37 單元、id、課名） ----------
  const cu = S7.units(CAT), ru = [].concat(...REG.books.map(b => b.units.map(u => [b.id, u[0], u[1]])));
  ok(REG.track === 'J1' && REG.subj === 'social' && REG.title === '國一社會' && REG.ready === true, '登記檔 track J1、subj social、ready:true（37 單元上線）');
  ok(REG.ready === CAT.READY, 'catalog READY 跟登記檔 ready 一樣');
  ok(cu.length === 37 && ru.length === 37, '37 單元：catalog ' + cu.length + '、登記檔 ' + ru.length);
  ok(cu.every(u => S7.UNIT_RE.test(u.id)) && new Set(cu.map(u => u.id)).size === 37, 'id 合規（/^g7[ab][ghc]\\d$/）且不重複');
  ok(JSON.stringify(cu.map(u => [u.book.id, u.id, u.hl[2]])) === JSON.stringify(ru), '登記檔與 catalog 的冊、順序、課名一字不差');
  ok(cu.every(u => u.book.id === S7.bookOf(u.id) && u.hl.length === 3 && u.seg >= 1 && u.seg <= 3 && (!u.kx || u.kx.length === 2) && (!u.ny || u.ny.length === 2)), 'catalog 每單元 {hl[3], kx?, ny?, seg 1～3}、冊別碼對');
  const MK = S7.mocks(CAT);
  ok(MK.length === 6 && MK.every(m => ['g', 'h', 'c'].every(s => m.units.filter(id => S7.subjOf(id) === s).length === (m.id === 'g7a1' && s === 'h' ? 3 : 2))), '段考模擬 6 份、每份三科各 2 章（七上第一次歷史含導言＝3 章）');
  ok(MK[0].units.join() === 'g7ag1,g7ag2,g7ah0,g7ah1,g7ah2,g7ac1,g7ac2' && MK[5].units.join() === 'g7bg5,g7bg6,g7bh5,g7bh6,g7bc5,g7bc6', '段考範圍照 §6（g7a1、g7b3）');
  // ---------- 資料檔（§10-1 #2～#10） ----------
  const files = CK.dataFiles(), all = [];
  ok(files.includes('g7ag1.js'), '樣本單元 social7/data/g7ag1.js 在');
  files.forEach(f => { const nm = f.slice(0, -3); if (!/^(g7[ab][ghc]\d|mock-g7[ab])$/.test(nm)) { ok(false, 'social7/data/ 只放 <單元>.js、mock-g7a.js、mock-g7b.js：' + f); return; } checkFile(nm).forEach(id => all.push(id)); });
  const dup = all.filter((x, i) => all.indexOf(x) !== i);
  ok(!dup.length, '題目 id 全站唯一 ' + dup.slice(0, 5));
  // ---------- 引擎規則（s7-core） ----------
  const allIds = [];
  cu.forEach(u => { for (let i = 1; i <= 30; i++) allIds.push(u.id + '-p' + String(i).padStart(2, '0')); for (let i = 1; i <= 15; i++) allIds.push(u.id + '-t' + String(i).padStart(2, '0')); });
  MK.forEach(m => [1, 2, 3].forEach(s => 'abc'.split('').forEach(c => allIds.push(m.mid + '-s' + s + c))));
  const slots = allIds.map(id => S7.slot(CAT, id));
  ok(allIds.length === 1719 && new Set(slots).size === 1719 && Math.min(...slots) === 0 && Math.max(...slots) === 1718, '題目序號（分區 q1／q2 旗標用，§8-2）：1,719 個 id → 0～1718 不重複');
  ok(S7.slot(CAT, 'g7ag1-p31') === -1 && S7.slot(CAT, 'g7ag1-t16') === -1 && S7.slot(CAT, 'g7ag1-x01') === -1 && S7.slot(CAT, 'g7xg1-p01') === -1, '不是正式題目 → -1');
  const D = { g7ag1p1: 80, g7ag1p2: 90, g7ag1p3: 100, g7ag1t: 80 };
  ok(S7.unitDone(D, 'g7ag1') && !S7.unitDone(Object.assign({}, D, { g7ag1t: 79 }), 'g7ag1') && !S7.unitDone({ g7ag1p1: 100, g7ag1p2: 100, g7ag1t: 100 }, 'g7ag1'), 'unitDone：練習 3 組各 ≥ 80＋測驗 ≥ 80');
  const A = { done: { g7ag1p1: 70, g7aM1: 60 }, q: { 'g7ag1-p01': 1, 'g7ag1-p02': 2 } }, B = { done: { g7ag1p1: 90 }, q: { 'g7ag1-p01': 2, 'g7ag1-t01': 1 } }, C = S7.merge(A, B);
  const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((r, x) => (r[x] = v[x], r), {}) : v);
  ok(canon(C) === canon({ done: { g7ag1p1: 90, g7aM1: 60 }, q: { 'g7ag1-p01': 2, 'g7ag1-p02': 2, 'g7ag1-t01': 1 } }) && canon(S7.merge(B, A)) === canon(C), 'merge：done、q 取大（聯集型）');
  ok(canon(S7.merge(C, C)) === canon(C) && S7.okN(C, 'g7ag1-p02') === 2 && S7.okN({ q: { x: 9 } }, 'x') === 2 && S7.okN(null, 'x') === 0, 'merge 冪等、okN 封頂 2');
  ok(JSON.stringify(S7.mkP('g7ag1-p05')) === JSON.stringify({ ty: 's7', b: '七上', k: 'g' }) && S7.mkP('g7bm2-s1a').k === 'm' && S7.mkP('g7bm2-s1a').b === '七下', '錯題 p 只放 {ty, b, k}');
  const g1 = S7.unit(CAT, 'g7ag1'), b1 = S7.unit(CAT, 'g7bc2');
  ok(S7.label(g1, '') === '第1章　認識位置與地圖' && S7.label(g1, 'n') === '第1章　地圖與座標系統' && S7.label(g1, 'k') === '第1課　位置、…' && S7.altNote(g1, '') === '康軒：第1課 位置、…' && S7.altNote(g1, 'k') === '' && S7.label(S7.unit(CAT, 'g7ah0'), '') === '導言：歷史的基礎觀念' && S7.label(b1, 'n') === '第2章　社會規範', '課名照版本（§12 第 3 題只換課名；南一待核對 → 翰林）');
  ok(S7.OPT.localNote === true && S7.OPT.dailyList === false && S7.OPT.ver === 'name', '§12 三題的開關照建議值：先上線只存本機／不進每日清單／只換課名');
  // 段考模擬抽題：用樣本單元假裝 6 個章（id 換掉），三科平分、由易到難、專屬題組放最後
  {
    const sample = CK.loadFile(path.join(CK.DDIR, 'g7ag1.js')).units[0];
    const fake = id => ({ id, practice: sample.practice.map(x => x.set ? Object.assign({}, x, { qs: x.qs.map(q => Object.assign({}, q, { id: q.id.replace('g7ag1', id) })) }) : Object.assign({}, x, { id: x.id.replace('g7ag1', id) })), test: sample.test.map(x => x.set ? x : Object.assign({}, x, { id: x.id.replace('g7ag1', id) })) });
    const pairs = ['g7ag1', 'g7ag2', 'g7ah1', 'g7ah2', 'g7ac1', 'g7ac2'].map(id => ({ u: fake(id) }));
    const ex = [1, 2, 3].map(s => ({ set: 's' + s, mat: ['x'], qs: 'abc'.split('').map(c => ({ id: 'g7am1-s' + s + c, type: 'tf', q: 'x', a: true, why: 'x' })) }));
    const pk = S7.pickMock(pairs, ex, 'seed'), body = pk.slice(0, 36), by = s => body.filter(x => S7.subjOf(x.uid) === s).length;
    const rank = x => { const m = S7.QID_RE.exec(x.q.id); return m[2] === 't' ? 1 : Math.ceil(+m[3] / 10) - 1; };
    ok(pk.length === 45 && by('g') === 12 && by('h') === 12 && by('c') === 12 && pk.slice(36).every(x => /^g7am1-s/.test(x.q.id)), '段考模擬：45 題＝三科各 12＋專屬題組 9（範圍全勾）');
    ok(body.every((x, i) => !i || rank(body[i - 1]) <= rank(x)) && body.every(x => !x.set) && new Set(body.map(x => x.q.id)).size === 36, '段考模擬：由易到難、不抽單元題組的小題、不重複');
    const pk2 = S7.pickMock(pairs.slice(0, 2), null, 'seed');
    ok(pk2.length === 45 && pk2.every(x => S7.subjOf(x.uid) === 'g'), '自選章（只勾地理兩章、沒有專屬題組）：45 題都從勾的章抽');
    ok(JSON.stringify(S7.pickMock(pairs, ex, 'a').map(x => x.q.id)) === JSON.stringify(S7.pickMock(pairs, ex, 'a').map(x => x.q.id)), '同一個種子抽到同一份');
  }
  // ---------- 圖表（s7-ui，Node 也能跑） ----------
  const UI = require(path.join(root, 'social7', 's7-ui.js'));
  const charts = [{ type: 'climate', st: '測試站', y: 'y', from: 'f', t: [16, 16, 18, 22, 25, 28, 30, 29, 27, 24, 21, 17], r: [80, 170, 180, 180, 240, 320, 240, 320, 360, 150, 80, 80] },
    { type: 'pyramid', y: 'y', from: 'f', unit: '%', lv: ['0–14', '15–64', '65+'], m: [5, 35, 8], f: [5, 35, 10] },
    { type: 'bar', y: 'y', from: 'f', unit: '公里', x: ['甲', '乙'], s: [{ n: 'a', v: [0.5, -2] }, { n: 'b', v: [1, 3] }] },
    { type: 'line', y: 'y', from: 'f', unit: '萬人', x: ['1', '2', '3'], s: [{ n: 'a', v: [1, 5, 3] }] }];
  charts.forEach(c => { const h = UI.chartSVG(c); ok(!CK.chartErr(c).length && /^<figure class="s7-chart"><svg viewBox/.test(h) && !/NaN|undefined|Infinity/.test(h) && /資料：f（y）/.test(h) && /看數字/.test(h), '圖表 ' + c.type + '：畫得出來、沒有 NaN、圖下寫出處與年份、可以看數字表'); });
  ok(CK.chartErr({ type: 'climate', y: 'y', from: 'f', st: 's', t: [1], r: [1] }).length && CK.chartErr({ type: 'pyramid', y: 'y', from: 'f', unit: '%', lv: ['a', 'b'], m: [1, 2], f: [1] }).length && CK.chartErr({ type: 'bar', x: ['a', 'b'], s: [{ n: 'a', v: [1, 2] }], unit: 'u' }).length, 'chartErr 擋：氣候圖不足 12 個月、金字塔男女級距不一樣、沒有 y／from');
  ok(JSON.stringify(UI.nice(0, 362).t) === '[0,100,200,300,400]' && UI.nice(-3, 30).lo < 0, '刻度 nice()');
  ok(/<figure class="s7-src">/.test(UI.blockHTML({ src: '史料', from: '依《某書》改寫｜網址' })) && CK.blockErr({ src: '史料', from: '某書' }).length && !CK.blockErr({ src: '短', from: '《某書》', orig: true }).length && CK.blockErr({ src: 'x'.repeat(51), from: '《某書》', orig: true }).length, '史料框：改寫要寫「依…改寫」、原典直接引用 ≤ 50 字');
  // ---------- 檢查器自己（數字、用語） ----------
  ok(JSON.stringify(CK.numsIn('1991–2020 平年值，約 3,952 公尺、23.5 度、12% 與 https://x.tw/2024/1613 ；25,000')) === JSON.stringify(['1991', '2020', '3952', '23.5', '12']), 'numsIn：年份、數字＋單位（逗號去掉；網址、沒有單位的數字不算）');
  ok(CK.banErr('t', '滿清時期').length && CK.banErr('t', '日據時代').length && CK.banErr('t', '大陸的工廠').length && !CK.banErr('t', '中國大陸的工廠').length && !CK.banErr('t', '大陸棚').length && CK.banErr('t', '番人').length && !CK.banErr('t', '清帝國把原住民族分成「生番」「熟番」').length && !CK.banErr('t', '番茄').length && !CK.banErr('t', '光復節').length && CK.banErr('t', '臺灣光復').length, '用語檢查（§11-2）');
  ok(!CK.banErr('t', '沈葆楨推動「開山撫番」（清廷當時官方用語）').length && !CK.banErr('t', '推動「開山撫番」', '題幹\n解說：清廷當時官方用語').length && CK.banErr('t', '沈葆楨推動開山撫番（清廷當時官方用語）').length && CK.banErr('t', '沈葆楨推動「開山撫番」').length, '「開山撫番」例外：加「」＋同題註明清廷當時官方用語才過；沒加引號或沒註明照擋');
  ok(CK.banErr('t', '日本推動理蕃政策').length && CK.banErr('t', '日本推動「理蕃」政策').length && !CK.banErr('t', '日本推動「理蕃」政策（當時官方用語）').length && !CK.banErr('t', '推動「理蕃」', '題幹\n解說：當時官方用語').length && !CK.banErr('t', '蕃茄').length, '「蕃」例外：加「」＋同題註明當時官方用語才過');
  // ---------- 平台介面（GRADE_SWITCH 合約）與頁面接線 ----------
  const KG = require(path.join(root, 'grades.js'));
  ok(KG.trackOf('social', 's7:g7ag1-p01') === 'J1' && KG.trackOf('social', 's7:g7bm2-s1a') === 'J1' && KG.bookTrack('g7b') === 'J1', 'grades.js trackOf 認得 s7:g7a…／s7:g7bm…（不用改 grades.js）');
  const js = read('social7/s7.js'), html = read('social7/unit.html');
  ok(/KidsJH\.put\('so', sec, id, v\)/.test(js) && /S7\.KEY/.test(js) && S7.KEY === 'kids_jh_so', '進度寫入先走 KidsJH.put(\'so\', …)、退回本機 kids_jh_so（不是 kids_s7）');
  ok(/KidsCoins\.answer\(!!ok, 'social'\)/.test(js) && /KidsDaily\.rec\('social', !!ok, null, prev, 'J1', qm \? \{ id: 's7:' \+ qm\[1\], name: /.test(js) && /KidsMistakes\.record\('social', 's7:' \+ q\.id, !!ok, S7\.mkP\(q\.id\)\)/.test(js), '每題：KidsCoins.answer(ok,\'social\')、KidsDaily.rec(\'social\', ok, null, 之前答對次數, \'J1\')、KidsMistakes.record(\'social\', \'s7:\'+id, ok, {ty,b,k})');
  ok(/'social:quiz'/.test(js) && /'social:mistakes'/.test(js) && require(path.join(root, 'kids-coins.js'))._core.validEvent({ event_id: 'e-1', type: 'practice_round', item: 'social:quiz', correct: 4, total: 5 }), 'practice_round social:quiz（練習一組／單元測驗／段考模擬）、social:mistakes（錯題一輪）在 kids-coins 白名單');
  ok(!fs.readdirSync(path.join(root, 'social7')).filter(f => /\.(js|html|css)$/.test(f)).some(f => /kids_s7\b|'s7' 分區/.test(read('social7/' + f))), 'social7 程式裡沒有舊名 kids_s7（已改 kids_jh_so／jso）');
  ['../../style.css', '../style.css', '../quizkit.js', '../geo/geo.js', '../geo/places.js', '../geo/maps/tw.js', '../chinese/reading-core.js', 's7-core.js', 's7-ui.js', 'catalog.js', 's7.js', '../sync.js', '../grades.js', '../kids-mistakes.js']
    .forEach(s => { if (s === '../../style.css') return; ok(html.includes('"' + s + '"'), 'unit.html 載入 ' + s); });
}

if (pending.length) console.log('準備中（checked 還沒填，不算錯）：' + pending.join(' '));
console.log((fails ? 'FAILED' : 'OK') + ' j1-social: ' + (n - fails) + ' passed, ' + fails + ' failed' + (args.length ? '（單檔：' + args.join(' ') + '）' : ''));
process.exit(fails ? 1 : 0);
