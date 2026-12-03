// island.test.js — 首頁學習島（island.js）純函式：時段、任務對應島、成長階段（完成度＋練習天數＋學會數）、連續天數；首頁接線
// 用法：node test/island.test.js
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL island:', m); } };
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
  ok(/window\.KidsIslandsExtra = \[\{ k: 'finance', n: '小小巴菲特', i: '💰', home: 'finance\/index\.html' \}\]/.test(sj) && /finance: \[\{ id: 'f1u1'[^\n]*href: 'finance\/unit\.html\?u=f1u1'/.test(sj) && /\['finance', \d+, \d+/.test(js) && /finance: \(x, y\) =>/.test(js) && !I.KS.includes('finance') && fs.readFileSync(path.join(root, 'island.css'), 'utf8').includes('svg[data-z=finance] .isl-i:not([data-k=finance])'), 'finance island: extra island + unit 1 act + building + zoom dimming, not in KS');
  ok(sj.includes('window.KidsActs = ACTS') && /english: \[\{ id: 'learn'/.test(sj) && sj.includes("href: 'gept/index.html'"), 'subjects.js exposes ACTS (+ english harbour list incl. 全民英檢)');
  ok(!/requestAnimationFrame\(|requestPointerLock|addEventListener\('(touchmove|wheel)'/.test(js), 'no rAF loop, no pointer lock, no scroll capture');
  ok(js.includes("UIK = 'kids_island_ui'") && !fs.readFileSync(path.join(root, 'sync.js'), 'utf8').includes('kids_island_ui') && !fs.readFileSync(path.join(root, 'syncmerge.js'), 'utf8').includes('island'), 'only local kids_island_ui; nothing new in sync');
  ok(['hero-island', 'hero-world', 'kids-town'].every(id => js.includes(`['${id}',`)) && !/KidsCoins\.(report|answer|activity)/.test(js), '遊樂園三個傳送門；島不送學習幣事件');
  const css = fs.readFileSync(path.join(root, 'island.css'), 'utf8');
  ok(css.includes('prefers-reduced-motion') && css.includes('.isl-pause') && /body\.home-page #island\{display:block\}/.test(css), 'css: reduced motion, pause when hidden, only on #home');
  const kb = (Buffer.byteLength(js) + Buffer.byteLength(css)) / 1024;
  ok(kb < 60, 'island.js + island.css < 60KB: ' + kb.toFixed(1) + ' KB');
  // 2026-12-02 3D 版：island3d.css／island3d.js 接在平面版後面；three 子集在 vendor/（版本號在網址上）；SVG 照畫、失敗退回
  const j3 = fs.readFileSync(path.join(root, 'island3d.js'), 'utf8');
  ok(/<link rel="stylesheet" href="island3d\.css(\?v=[0-9a-f]+)?">/.test(idx) && idx.indexOf('island3d.js') > idx.indexOf('island.js"') && fs.existsSync(path.join(root, 'vendor', 'three-island.js')) && j3.includes("'vendor/three-island.js?v=0.186.1'") && /three\.js 0\.186\.1/.test(fs.readFileSync(path.join(root, 'vendor', 'three-island.js'), 'utf8').slice(0, 200)), 'index.html loads island3d after island.js; vendor three 0.186.1 subset');
  ok(['nowebgl', "'load'", "'init'", "'slow'", "'lost'"].every(s => j3.includes(s)) && /f < 20\) off\('slow'\)/.test(j3) && j3.includes('Math.min(2, G.devicePixelRatio'), '3D fallbacks: no WebGL / load / init / <20fps / context lost; pixelRatio ≤ 2');
  ok(/G\.KidsIsland = \{[^\n]*BY, PZ, PORTALS, SUBJ/.test(js) && !/'(chinese|math|english)'/.test(j3.replace(/BUILD = \{[\s\S]*?\n    \};/, '').replace(/k === 'science'|'game'|'geo'/g, '')), '3D reads islands from island.js (no own subject list)');
}

// ---------- 年級切換 WP6（GRADE_SWITCH_SPEC；真的 grades.js＋登記檔）：非本年級的島標記、成長只算本年級、任務旗照清單 ----------
{
  const KG = (() => { const p = require.resolve(path.join(root, 'grades.js')), m = require.cache[p], had = global.KidsGrades; delete require.cache[p]; const g = require(p); if (m) require.cache[p] = m; if (had) global.KidsGrades = had; else delete global.KidsGrades; return g; })();   // 新的一份登記表：smoke 同程序裡別支測試登記的國文／社會／自然不算進來
  KG.add(require(path.join(root, 'grades', 'j1-math.js'))); KG.add(require(path.join(root, 'grades', 'j1-english.js')));
  ok(['history', 'geo', 'ai', 'game', 'finance'].every(k => I.islTracks(k, KG) === null) && I.islTracks('chinese', KG).join() === 'G5' && I.islTracks('social', KG).join() === 'G5' && I.islTracks('science', KG).join() === 'G5'
    && I.islTracks('math', KG).join() === 'G5,J1' && I.islTracks('english', KG).join() === 'G5,J1', 'island tracks: shared=null, 國語社會自然 G5, 數學英文 G5+J1');
  ok(I.offGrade(KG, 'G5').length === 0, '五年級檢視：沒有島變淡');
  ok(I.offGrade(KG, 'J1').join() === 'chinese,social,science', '國一檢視（含先修）：國語、社會、自然變淡 ' + I.offGrade(KG, 'J1'));
  ok(I.offGrade(null, 'J1').length === 0 && I.offGrade(KG, '').length === 0, '沒載 grades.js → 照舊不標');
  const subs = [{ k: 'math', units: [{ key: 'mg:g5a1', status: 'done' }, { key: 'math:balance', status: 'todo' }, { key: 'mg:g7a1', pct: 40 }, { key: 'mg:g7aR', status: 'todo' }] },
    { k: 'english', units: [{ key: 'tb:hanlin-5-u1', status: 'done' }, { key: 'tb:en-g7a-u1', pct: 60 }] }, { k: 'scratch', units: [{ key: 'scratch:1', status: 'done' }] }, { k: 'chinese', units: [{ key: 'zh:L1', status: 'done' }] }];
  ok(JSON.stringify(I.pctOf(subs)) === '{"math":35,"english":80,"game":100,"chinese":100}', 'no KG → all units ' + JSON.stringify(I.pctOf(subs)));
  ok(JSON.stringify(I.pctOf(subs, KG, 'G5')) === '{"math":50,"english":100,"game":100,"chinese":100}', 'G5 view: only 五年級 units + shared ' + JSON.stringify(I.pctOf(subs, KG, 'G5')));
  ok(JSON.stringify(I.pctOf(subs, KG, 'J1')) === '{"math":20,"english":60,"game":100}', 'J1 view: only 國一 units + shared (Scratch) ' + JSON.stringify(I.pctOf(subs, KG, 'J1')));
  const L = { 'w:apple': { at: 1 }, 'tb:hanlin-5-u1:fill:1': { at: 1 }, 'tb:en-g7a-u1:fill:1': { at: 1 }, 'tb:en-g7a-u1:fill:2': { at: 1, removedAt: 2 } };
  ok(I.learnedN(L) === 3 && I.learnedN(L, KG, 'G5') === 2 && I.learnedN(L, KG, 'J1') === 2, 'learned: shared words count in both views, 課本 only its grade');
  const g = I.growth({ pct: { chinese: 100, math: 80 }, days: { chinese: 10, social: 5, history: 3 }, streak: 3, off: I.offGrade(KG, 'J1') });
  ok(g.isl.chinese === 0 && g.isl.social === 0 && g.isl.science === 0 && g.isl.math === 4 && g.isl.history === 1 && g.town === 2, '國一主年級：五年級的島成長 0，其他照常 ' + JSON.stringify(g));
  // 成長看主年級：先修檢視（主 G5、看 J1）→ off＝offGrade(KG,'G5')＝[] → 五年級的島照常長
  const gp = I.growth({ pct: { chinese: 100, math: 80 }, days: { chinese: 10, social: 5 }, streak: 3, off: I.offGrade(KG, 'G5') });
  ok(gp.isl.chinese === 4 && gp.isl.social === 2 && gp.isl.math === 4, '先修檢視：五年級的島成長不歸零 ' + JSON.stringify(gp));
  ok(I.quests({ rows: [{ k: 'math', key: 'm', done: false }, { k: 'math', key: 'y', done: true }, { k: 'chinese', key: 'r', done: false }] }).q.math === 'todo' && I.quests({ rows: [{ k: 'math', key: 'y', done: false }] }).q.math === undefined, '先修加分列（y）不插旗；非本年級的島有清單任務照樣插旗');
  const js = fs.readFileSync(path.join(root, 'island.js'), 'utf8'), j3 = fs.readFileSync(path.join(root, 'island3d.js'), 'utf8');
  ok(js.includes("addEventListener('kids-grade-changed'") && /G\.KidsIsland = \{[^\n]*offName/.test(js) && j3.includes('IS.offName') && /i3-g/.test(j3), '接線：切年級重畫、3D 讀 island.js 的 offName 標年級');
  ok(/mt = kg \? kg\.main\(\)/.test(js) && /off: offGrade\(kg, mt\)/.test(js) && /pctOf\([^\n]*, kg, mt\)/.test(js) && /learnedN\([^\n]*, kg, mt\)/.test(js), '成長用主年級（main），標籤用目前檢視（view）');
  const c2 = fs.readFileSync(path.join(root, 'island.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  ok(!/\.isl-off[^{]*\{/.test(c2) && !/dull|builder\(off\)/.test(j3), '不變淡：.isl-off 沒有樣式、3D 不褪色（規格 §3-3 不變灰、不擋）');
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
