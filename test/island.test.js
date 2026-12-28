// island.test.js — 首頁學習島（island.js）純函式：時段、任務對應島、成長階段（完成度＋練習天數＋學會數）、連續天數；首頁接線
// 用法：node test/island.test.js
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL island:', m); } };
const TH = require(path.join(root, 'island-themes.js'));   // 布景表要先載（index.html 也是 island-themes.js → island.js）
const I = require(path.join(root, 'island.js'));

// ---------- 時段（裝置時鐘）----------
ok([4, 5, 7, 8, 16, 17, 18, 19, 23, 0].map(I.phase).join() === 'night,dawn,dawn,day,day,dusk,dusk,night,night,night', 'phase boundaries');
ok(I.TIMES.map(t => t[0]).join() === 'dawn,day,dusk,night', 'four times');

// ---------- 今日清單 → 島上任務旗 ----------
{
  const T = { rows: [{ key: 'e', k: 'english', done: true }, { key: 'm', k: 'math', done: false }, { key: 'r', k: 'chinese', done: false }, { key: 'h', k: 'history', done: true }, { key: 'g', k: 'geo', done: false }], allDone: false, next: { key: 'm', k: 'math' } };
  const q = I.quests(T);
  ok(JSON.stringify(q.q) === '{"english":"done","math":"todo","chinese":"todo","history":"done","geo":"todo"}' && q.next === 'math' && q.all === false, '5 rows → 港口 done、數字塔／書院／燈塔 todo、時光碼頭 done；🦉 去數學 ' + JSON.stringify(q));
  const all = I.quests({ rows: T.rows.map(r => Object.assign({}, r, { done: true })), allDone: true, next: null });
  ok(all.all && all.next === null && Object.values(all.q).every(v => v === 'done'), 'all done → celebrate, owl free');
  // 2026-11-24 英文閱讀那一列也對到英文港口：英文、英文閱讀都完成才 ✓（順序不影響）；dd 代碼 b 算英文島練習天數
ok(I.quests({ rows: [{ k: 'english', key: 'e', done: true }, { k: 'english', key: 'b', done: false }] }).q.english === 'todo' && I.quests({ rows: [{ k: 'english', key: 'b', done: false }, { k: 'english', key: 'e', done: true }] }).q.english === 'todo' && I.quests({ rows: [{ k: 'english', key: 'e', done: true }, { k: 'english', key: 'b', done: true }] }).q.english === 'done' && I.CODE.b === 'english', 'english harbour: flag ✓ only when 英文 and 英文閱讀 are both done');
ok(JSON.stringify(I.quests(null)) ==='{"q":{},"next":null,"all":false}' && I.quests({ rows: [], allDone: true }).all === false, 'no list (logged out / goals all 0) → no flags, no party');
  ok(!('x' in I.quests({ rows: [{ k: 'x', done: false }], next: { k: 'x' } }).q) && I.quests({ rows: [{ k: 'x' }], next: { k: 'x' } }).next === null, 'unknown subject ignored');
  // 跟 kids-daily.js 的 checkDay 對：列的 k 一定是島
  const KD = require(path.join(root, 'kids-daily.js'))._core, c = KD.checkDay({}, 0, KD.GOAL_DEF);
  ok(c.rows.map(r => r.k).join() === 'english,math,chinese,history,geo' && c.rows.every(r => I.KS.includes(r.k)), 'checkDay rows map to islands: ' + c.rows.map(r => r.k));
}

// ---------- 連續天數、各島練習天數（kids_daily 合併後的 ddSum）----------
{
  const sum = { 261116: { e: [5, 4], j: [2, 2] }, 261115: { m: [3, 3] }, 261114: { v: [1, 1], c: [0, 0] }, 261112: { g: [2, 1] }, 261117: { e: [9, 9] }, bad: { e: [1, 1] } };
  const s = I.ddStats(sum, '261116');
  ok(s.streak === 3 && JSON.stringify(Object.keys(s.days).sort().map(k => k + s.days[k])) === '["english1","geo1","history1","math1"]', 'streak 3 (16,15,14; 13 missing), future day + bad key ignored, 0-count code ignored ' + JSON.stringify(s));
  ok(I.ddStats(sum, '261117').streak === 4 && I.ddStats({ 261115: { e: [1, 1] } }, '261116').streak === 1 && I.ddStats({ 261114: { e: [1, 1] } }, '261116').streak === 0, 'today not yet → count from yesterday; gap → 0');
  ok(I.ddStats({ 261231: { e: [1, 1] }, 270101: { m: [1, 1] } }, '270101').streak === 2 && I.ddStats({ 260228: { e: [1, 1] }, 260301: { e: [1, 1] } }, '260301').streak === 2, 'streak across month/year end');
  ok(I.ddStats(null, '261116').streak === 0 && I.ddStats({}, 'x').streak === 0, 'empty / bad input');
  // 用真的 syncmerge 寫兩台裝置再合併：同一天兩台都練只算一天
  const SM = require(path.join(root, 'syncmerge.js')), t = Date.parse('2026-11-16T04:00:00Z');
  let dd = SM.ddAdd({}, 'devA', t, 'e', true); dd = SM.ddAdd(dd, 'devB', t, 'e', false); dd = SM.ddAdd(dd, 'devA', t - 864e5, 's', true);
  const r = I.ddStats(SM.ddSum(dd), SM.ddDay(t));
  ok(r.streak === 2 && r.days.english === 1 && r.days.social === 1, 'real dd (two devices) → streak 2, english 1 day ' + JSON.stringify(r));
}

// ---------- 完成度（KidsCompletion.build 的 subjects）----------
{
  const subs = [{ k: 'chinese', units: [{ status: 'done', pct: 100 }, { status: 'todo', pct: 0 }] }, { k: 'idioms', units: [{ status: 'doing', pct: 50 }, { status: 'todo' }] },
    { k: 'scratch', units: [{ status: 'done' }] }, { k: 'math', units: [{ status: 'doing', pct: 140 }] }, { k: 'nope', units: [{ status: 'done' }] }];
  ok(JSON.stringify(I.pctOf(subs)) === '{"chinese":38,"game":100,"math":100}', '國語閱讀＋成語 → 書院 (100+0+50+0)/4、Scratch → 遊樂園、pct clamp、unknown ignored ' + JSON.stringify(I.pctOf(subs)));
  ok(JSON.stringify(I.pctOf(null)) === '{}', 'pctOf(null)');
  const KC = require(path.join(root, 'completion.js')), cat = KC.catalog({ textbook: [{ id: 'u1', title: 'x' }], zhCatalog: [{ id: 'zh1-01', lv: 1 }] });
  ok(cat.every(s => s.k in { chinese: 1, idioms: 1, english: 1, social: 1, science: 1, math: 1, geo: 1, ai: 1, scratch: 1 }), 'every catalog subject maps to an island: ' + cat.map(s => s.k));
  ok(I.learnedN({ a: { at: '2026-11-01' }, b: { at: '2026-11-02', removedAt: '2026-11-03' }, c: {} }) === 1 && I.learnedN(null) === 0, 'learned count skips removed');
}

// ---------- 成長階段 ----------
{
  ok(I.stage({}) === 0 && I.stage({ pct: 0, days: 0 }) === 0, 'nothing → 0');
  ok(I.stage({ days: 1 }) === 1 && I.stage({ pct: 14 }) === 1 && I.stage({ pct: 15 }) === 2 && I.stage({ pct: 39 }) === 2 && I.stage({ pct: 40 }) === 3 && I.stage({ pct: 69 }) === 3 && I.stage({ pct: 70 }) === 4 && I.stage({ pct: 100, days: 30 }) === 4, 'thresholds 15 / 40 / 70');
  ok(I.stage({ days: 5 }) === 2 && I.stage({ days: 10 }) === 2 && I.stage({ days: 99 }) === 2 && I.stage({ days: 10, pct: 10 }) === 3, 'days ×3 capped at 10 days (=30)');
  ok(I.stage({ learned: 50 }) === 2 && I.score({ learned: 1000 }) === 30 && I.stage({ pct: -5, days: -3 }) === 0, 'learned ×0.3 capped 30; negatives clamp');
  ok([0, 1, 2, 3, 6, 7, 13, 14, 100].map(I.townStage).join() === '0,1,1,2,2,3,3,4,4', 'town stage by streak 1/3/7/14');
  const g = I.growth({ pct: { english: 10, math: 80 }, days: { english: 2 }, learned: 20, streak: 7 });
  ok(g.isl.english === 2 && g.isl.math === 4 && g.isl.game === 0 && g.town === 3 && Object.keys(g.isl).length === 9, 'growth: english 10+6+6=22 → 2, math 80 → 4, game 0, town 3 ' + JSON.stringify(g));
  ok(I.growth({ learned: 1000 }).isl.math === 0 && I.growth({ learned: 1000 }).isl.english === 2, 'learned counts only for english');
  ok(JSON.stringify(I.growth(null)) === JSON.stringify({ isl: Object.fromEntries(I.KS.map(k => [k, 0])), town: 0 }), 'growth(null) all 0');
}

// ---------- 接線：首頁載入、9 島＝9 科、活動清單來自 subjects.js、不新增同步欄位 ----------
{
  const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), js = fs.readFileSync(path.join(root, 'island.js'), 'utf8'), sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');
  ok(/<link rel="stylesheet" href="island\.css(\?v=[0-9a-f]+)?">/.test(idx) && /<script src="island\.js(\?v=[0-9a-f]+)?"><\/script>/.test(idx) && idx.indexOf('app.js') < idx.indexOf('island.js') && idx.indexOf('id="home"') < idx.indexOf('id="assist"') && idx.indexOf('id="assist"') < idx.indexOf('id="island"'), 'index.html: island.css, #assist inside #home（學習島在 #all）, island.js after app.js');
  const sk = [...sj.match(/const SUBJ = \[(.*)\];/)[1].matchAll(/\{ k: '([a-z]+)', n: /g)].map(m => m[1]);
  ok(sk.length === 9 && sk.every(k => I.KS.includes(k)) && I.KS.length === 9, 'islands = 9 subject tabs ' + sk);
  // 2026-12-02 💰 小小巴菲特：只在島上多一座（KidsIslandsExtra，不是分頁、不算成長和任務），說明卡「打開」整頁去 finance/index.html，活動清單照 ACTS.finance
  ok(/window\.KidsIslandsExtra = \[\{ k: 'finance', n: '小小巴菲特', i: '💰', home: 'finance\/index\.html' \}\]/.test(sj) && /finance: \[\{ id: 'f1u1'[^\n]*get href\(\) \{ return finHref\(\); \}/.test(sj) && /\['finance', \d+, \d+/.test(js) && /finance: \(x, y\) =>/.test(js) && !I.KS.includes('finance') && fs.readFileSync(path.join(root, 'island.css'), 'utf8').includes('svg[data-z=finance] .isl-i:not([data-k=finance])'), 'finance island: extra island + next-unit act (12-09a) + building + zoom dimming, not in KS');
  ok(sj.includes('window.KidsActs = ACTS') && /english: \[\{ id: 'learn'/.test(sj) && sj.includes("href: 'gept/index.html'"), 'subjects.js exposes ACTS (+ english harbour list incl. 全民英檢)');
  ok(!/requestAnimationFrame\(|requestPointerLock|addEventListener\('(touchmove|wheel)'/.test(js), 'no rAF loop, no pointer lock, no scroll capture');
  ok(js.includes("UIK = 'kids_island_ui'") && !fs.readFileSync(path.join(root, 'sync.js'), 'utf8').includes('kids_island_ui') && !fs.readFileSync(path.join(root, 'syncmerge.js'), 'utf8').includes('island'), 'only local kids_island_ui; nothing new in sync');
  ok(['hero-island', 'hero-world', 'kids-town'].every(id => js.includes(`['${id}',`)) && !/KidsCoins\.(report|answer|activity)/.test(js), '遊樂園三個傳送門；島不送學習幣事件');
  const css = fs.readFileSync(path.join(root, 'island.css'), 'utf8');
  ok(css.includes('prefers-reduced-motion') && css.includes('.isl-pause') && /body\.home-page #island\{display:block\}/.test(css), 'css: reduced motion, pause when hidden, only on #home');
  const kb = (Buffer.byteLength(js) + Buffer.byteLength(css)) / 1024;
  ok(kb < 62, 'island.js + island.css < 62KB（12-28 加完成顏色標示 +2KB）: ' + kb.toFixed(1) + ' KB');
  // 2026-12-02 3D 版：island3d.css／island3d.js 接在平面版後面；three 子集在 vendor/（版本號在網址上）；SVG 照畫、失敗退回
  const j3 = fs.readFileSync(path.join(root, 'island3d.js'), 'utf8');
  ok(/<link rel="stylesheet" href="island3d\.css(\?v=[0-9a-f]+)?">/.test(idx) && idx.indexOf('island3d.js') > idx.indexOf('island.js"') && fs.existsSync(path.join(root, 'vendor', 'three-island.js')) && j3.includes("'vendor/three-island.js?v=0.186.1'") && /three\.js 0\.186\.1/.test(fs.readFileSync(path.join(root, 'vendor', 'three-island.js'), 'utf8').slice(0, 200)), 'index.html loads island3d after island.js; vendor three 0.186.1 subset');
  ok(['nowebgl', "'load'", "'init'", "'slow'", "'lost'"].every(s => j3.includes(s)) && /f < 20\) off\('slow'\)/.test(j3) && j3.includes('Math.min(2, G.devicePixelRatio'), '3D fallbacks: no WebGL / load / init / <20fps / context lost; pixelRatio ≤ 2');
  ok(/G\.KidsIsland = \{[^\n]*BY, PZ, PORTALS, SUBJ/.test(js) && !/'(chinese|math|english)'/.test(j3.replace(/BUILD = \{[\s\S]*?\n    \};/, '').replace(/k === 'science'|'game'|'geo'/g, '')), '3D reads islands from island.js (no own subject list)');
}

// ---------- 三座年級島（12-04 DECISIONS；真的 grades.js＋登記檔）：各島畫哪些小島、進度分島算、換島接線（12-04 再追加：三座島各自獨立，沒有共用港口、不借用） ----------
{
  const fresh = () => { const p = require.resolve(path.join(root, 'grades.js')), m = require.cache[p], had = global.KidsGrades; delete require.cache[p]; const g = require(p); if (m) require.cache[p] = m; if (had) global.KidsGrades = had; else delete global.KidsGrades; return g; };   // 新的一份登記表：smoke 同程序裡別支測試登記的不算進來
  const freshReq = p => { const r = require.resolve(p), m = require.cache[r]; delete require.cache[r]; const e = require(r); if (m) require.cache[r] = m; else delete require.cache[r]; return e; };   // 登記檔新讀一份：smoke 同程序裡別支測試改過 ready（completion.test 收尾設成 false）的不算
  const REGS = ['j1-math', 'j1-english', 'j1-chinese', 'j1-social', 'j1-science', 'j2-chinese', 'j2-english'].map(f => freshReq(path.join(root, 'grades', f + '.js')));
  const KG = fresh(); REGS.forEach(e => KG.add(e));
  const names = (kg, g) => I.isles(kg, g).map(x => x.k).join();
  ok(names(KG, 'g5') === 'chinese,math,social,science,english,history,geo,ai,game,finance', '五六年級島：五科＋港口（地理、歷史漫畫、AI、遊樂園、小銀行） ' + names(KG, 'g5'));
  ok(names(KG, 'g7') === 'chinese,math,social,science,english', '國一島：五科（國一社會、自然、英文已 ready），沒有港口那幾區 ' + names(KG, 'g7'));
  ok(names(KG, 'g8') === 'chinese,english', '國二島：國文、英文；數學不借用國一、國二社會自然沒有、沒有港口 → 都不畫 ' + names(KG, 'g8'));
  const KG2 = fresh(); REGS.forEach(e => KG2.add(e.subj === 'english' && e.track === 'J2' ? Object.assign({}, e, { ready: false }) : e));
  ok(names(KG2, 'g8') === 'chinese', '資料決定：國二英文 ready:false → 國二島不畫英文（也不借用） ' + names(KG2, 'g8'));
  ok(I.PORT.every(k => I.isles(KG, 'g5').some(x => x.k === k)) && ['g7', 'g8'].every(g => !I.isles(KG, g).some(x => I.PORT.indexOf(x.k) >= 0)) && I.isles(null, 'g7').length === 10, '港口那幾區（地理、歷史漫畫、AI、遊樂園、小銀行）只在五六年級島；沒載 grades.js → 全部畫');
  ok(I.islTracks('social', KG).join() === 'G5,J1' && I.islTracks('math', KG).join() === 'G5,J1' && I.islTracks('chinese', KG).join() === 'G5,J1,J2' && I.islTracks('english', KG).join() === 'G5,J1,J2' && I.islTracks('geo', KG).join() === 'G5' && I.islTracks('finance', KG).join() === 'G5' && I.islTracks('social', KG2).join() === 'G5,J1' && I.islTracks('english', KG2).join() === 'G5,J1', 'islTracks 只算已開放的冊（ready:false 的國二英文不算）');
  ok(KG.ISLANDS.every(x => I.THEME[x.id]) && new Set(KG.ISLANDS.map(x => I.THEME[x.id].grass)).size === 4 && new Set(KG.ISLANDS.map(x => I.THEME[x.id].mark)).size === 4, '外觀表：四座島各自的草地色、地標');
  // 進度分島算
  const subs = [{ k: 'math', units: [{ key: 'mg:g5a1', status: 'done' }, { key: 'math:balance', status: 'todo' }, { key: 'mg:g7a1', pct: 40 }, { key: 'mg:g7aR', status: 'todo' }] },
    { k: 'english', units: [{ key: 'tb:hanlin-5-u1', status: 'done' }, { key: 'tb:en-g7a-u1', pct: 60 }] }, { k: 'scratch', units: [{ key: 'scratch:1', status: 'done' }] }, { k: 'chinese', units: [{ key: 'zh:L1', status: 'done' }] }];
  ok(JSON.stringify(I.pctOf(subs)) === '{"math":35,"english":80,"game":100,"chinese":100}', 'no KG → all units ' + JSON.stringify(I.pctOf(subs)));
  ok(JSON.stringify(I.pctOf(subs, KG, 'g5')) === '{"math":50,"english":100,"game":100,"chinese":100}', '五六年級島：只算國小單元＋遊樂園（Scratch） ' + JSON.stringify(I.pctOf(subs, KG, 'g5')));
  ok(JSON.stringify(I.pctOf(subs, KG, 'g7')) === '{"math":20,"english":60}', '國一島：只算國一單元（遊樂園只在五六年級島） ' + JSON.stringify(I.pctOf(subs, KG, 'g7')));
  ok(JSON.stringify(I.pctOf(subs, KG, 'g8')) === '{}', '國二島：數學不借用國一、英文不算國一、沒有遊樂園 ' + JSON.stringify(I.pctOf(subs, KG, 'g8')));
  const L = { 'w:apple': { at: 1 }, 'tb:hanlin-5-u1:fill:1': { at: 1 }, 'tb:en-g7a-u1:fill:1': { at: 1 }, 'tb:en-g7a-u1:fill:2': { at: 1, removedAt: 2 } };
  ok(I.learnedN(L) === 3 && I.learnedN(L, KG, 'g5') === 2 && I.learnedN(L, KG, 'g7') === 2 && I.learnedN(L, KG, 'g8') === 1, '學會數分島算：共用單字每島都算、課本只算自己的島');
  const g = I.growth({ pct: { chinese: 100, math: 80 }, days: {}, streak: 3, off: ['social', 'science'] });
  ok(g.isl.chinese === 4 && g.isl.social === 0 && g.isl.science === 0 && g.isl.history === 0 && g.town === 2, '非主年級的島：練習天數 0（只看完成度＋學會數）、沒畫的小島 0、船和路燈照連續天數 ' + JSON.stringify(g));
  ok(I.quests({ rows: [{ k: 'math', key: 'm', done: false }, { k: 'math', key: 'y', done: true }] }).q.math === 'todo' && I.quests({ rows: [{ k: 'math', key: 'y', done: false }] }).q.math === undefined, '先修加分列（y）不插旗');
  const js = fs.readFileSync(path.join(root, 'island.js'), 'utf8'), j3 = fs.readFileSync(path.join(root, 'island3d.js'), 'utf8');
  ok(js.includes("addEventListener('kids:island'") && !/isl-sw|⛵/.test(js) && /G\.KidsIsland = \{[^\n]*keys: [^\n]*theme/.test(js), '接線：換島只在頂列（grades.js），島頁沒有 ⛵；聽 kids:island 重畫；3D 讀 keys／theme');
  ok(/const home = L\.isl === L\.main/.test(js) && /in_\.days = home \? st\.days : \{\}/.test(js) && /if \(home\) o\.Q = quests/.test(js) && /pctOf\([^\n]*, kg, L\.isl\)/.test(js) && /learnedN\([^\n]*, kg, L\.isl\)/.test(js), '進度用這座島；練習天數、任務旗只在主年級的島');
  ok(!/'G5'|'J1'|'J2'/.test(js + j3), '島引擎不寫死年級碼');
  ok(/built\._sig !== sig/.test(j3) && /isl\[k\]\.geometry\.dispose\(\); delete isl\[k\]/.test(j3) && !/offName|i3-g/.test(j3 + js), '3D 換島：舊 mesh 全部 dispose 重建；借用小標拿掉（12-04 再追加不借用）');
  const c2 = fs.readFileSync(path.join(root, 'island.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  ok(!/\.isl-off/.test(c2 + js) && !/\.isl-sw/.test(c2), '舊「五年級」灰標（.isl-off）、島頁 ⛵ 換島鈕的 CSS 都拿掉');
  ok(new Set(KG.ISLANDS.map(x => x.icon)).size === 4 && KG.ISLANDS.every(x => x.icon) && /x\.icon/.test(js), '頁首／島頁標題圖示照島（grades.js ISLANDS.icon）');
  ok(!TH.THEMES.g5.sn && ['g7', 'g8'].every(g => TH.THEMES[g].sn.chinese.n === '國文') && js.includes('for (const k in S0) SUBJ[k] = Object.assign({}, S0[k], (theme().sn'), '國中島的國文名牌＝「國文」（五六年級島照舊「國語」）');
  ok(/kg\.only\(xs, a => a\.key \|\| a\.id, \{ subject: k \}\)/.test(js) && /G\.KidsIsland = \{[^\n]*actsOf/.test(js), '說明卡、清單、圖釘的活動照島篩（KG.only，跟科目頁同一套）');
  // 三座島的布景（12-04 Yoda：色系、布景要明顯不一樣，不只草地和地標）：island-themes.js，平面、3D 共用
  const T3 = ['g5', 'g7', 'g8', 'g9'].map(g => TH.THEMES[g]), uniq = f => new Set(T3.map(f)).size === 4, hex = c => /^#[0-9a-f]{6}$/.test(c);
  ok(I.THEME === TH.THEMES && T3.every(t => typeof t.deco === 'function' && typeof t.deco3d === 'function' && TH.ART.tree[t.tree] && TH.ART.tree3d[t.tree] && TH.ART.mark[t.mark] && Object.keys(t.pal).length >= 15 && Object.keys(t.pal).every(c => hex(c) && hex(t.pal[c])))
    && ['sea', 'shal', 'grass', 'forest', 'tree', 'mark'].every(k => uniq(t => t[k])) && new Set(T3.map(t => t.time)).size === 3 && ['#c8553d', '#f3e2b0', '#b5835a', '#f4e2c3'].every(c => uniq(t => t.pal[c])) && uniq(t => t.sky.join()), '布景：海、沙、崖、草、樹種、屋頂、牆、地標四座島都不同（天色只有國三跟五六年級一樣是白天）；每座島都有平面＋3D 布景');
  const BY0 = { a: { x: 100, y: 200, rx: 90, ry: 50 } }, PZ0 = { x: 500, y: 330 };
  ok(/M-8 0q4-5/.test(TH.THEMES.g5.deco(1, PZ0, BY0)) && TH.THEMES.g7.beam && /fill="#1f3a68"/.test(TH.THEMES.g7.deco(0, PZ0, BY0)) && /#fff6a0/.test(TH.THEMES.g8.deco(1, PZ0, BY0)) && /l-46 20/.test(TH.THEMES.g8.deco(0, PZ0, BY0)) && typeof TH.THEMES.g8.glow3d === 'function', '專屬裝飾：五六年級海鷗、國一帆船＋燈塔光、國二螢火蟲＋流星＋3D 月亮');
  ok(T3.every(t => !/NaN|undefined/.test(t.deco(0, PZ0, BY0) + t.deco(1, PZ0, BY0))) && Object.keys(TH.ART.tree).every(k => /^<(rect|path)/.test(TH.ART.tree[k](10, 20, 1)) && !/NaN/.test(TH.ART.tree[k](10, 20, 1))), '布景 SVG 沒有 NaN／undefined');
  ok(fs.readFileSync(path.join(root, 'index.html'), 'utf8').indexOf('<script src="island-themes.js"></script>') > 0 && fs.readFileSync(path.join(root, 'index.html'), 'utf8').indexOf('island-themes.js') < fs.readFileSync(path.join(root, 'index.html'), 'utf8').indexOf('island.js"'), 'index.html：island-themes.js 在 island.js 前面');
}

// ---------- 全站分享罐集滿 → 放煙火（2026-12-02；假資料，不連網） ----------
{
  ok(I.poolFull({ ok: true, pool: { done: 1000, goal: 1000, title: 't' } }) && I.poolFull({ ok: true, pool: { done: 1234, goal: 1000 } }), 'pool.done ≥ goal → celebrate');
  ok(!I.poolFull({ ok: true, pool: { done: 999, goal: 1000 } }) && !I.poolFull({ pool: { done: 0, goal: 1000 } }), 'pool.done < goal → nothing');
  ok(I.poolFull({ total: 50, goal: 50 }) && !I.poolFull({ total: 49, goal: 50 }), 'also accepts {total, goal}');
  ok([null, undefined, {}, { pool: null }, { pool: { done: 5, goal: 0 } }, { pool: { done: 'x', goal: 10 } }, { pool: { done: 5 } }, 'oops'].every(r => !I.poolFull(r)), 'bad / empty / goal 0 → no fireworks, no throw');
  ok(/api\('sharePool', \{\}\)\.then\([\s\S]{0,300}\}, \(\) => \{ \}\)/.test(fs.readFileSync(path.join(root, 'island.js'), 'utf8')),'sharePool failure swallowed (offline → nothing)');
}

console.log(`island: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
