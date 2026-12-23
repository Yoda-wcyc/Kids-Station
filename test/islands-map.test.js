// 🏝️ 三座年級島 WP-I（12-04）：課程地圖分島（completion.js build 第 3 參數）、catalog() 不篩、每日清單國二英文算國二島四區、熱度圖分島、同步 +0 B
// 用法：node test/islands-map.test.js（smoke.js 也會跑這支）
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL islands-map:', m); } };
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const SM = require(path.join(root, 'syncmerge.js'));

// ---------- 1. 課程地圖三座島＋catalog() 不篩 ----------
// 用新的一份 grades.js（不污染 smoke 同程序裡別的測試），用完還原 require 快取與 global
{
  const had = global.KidsGrades, gp = require.resolve(path.join(root, 'grades.js')), hadMod = require.cache[gp];
  const regs = fs.readdirSync(path.join(root, 'grades')).filter(f => f.endsWith('.js') && !/^j[23]-math/.test(f)).map(f => require.resolve(path.join(root, 'grades', f)));
  const hadRegs = regs.map(p => require.cache[p]);
  const st = {}, hadLS = global.localStorage; global.localStorage = { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); } };
  try {
    delete require.cache[gp]; regs.forEach(p => { delete require.cache[p]; });
    const KG = require(gp); global.KidsGrades = KG;
    // 國二、國三數學（j2-math、j3-math）只有動畫、沒有單元題目，課程地圖也不載 → 這裡不假裝上線
    const R = regs.map(p => require(p)), was = R.map(e => e.ready);
    R.forEach(e => { e.ready = true; KG.add(e); });   // 全部假裝上線：看得到每一科每一冊怎麼分島
    const KC = require(path.join(root, 'completion.js'));
    const W = {}; W.window = W; vm.createContext(W);
    [...read('map.html').matchAll(/src="(data\/[\w-]+\.js)"/g)].forEach(m => vm.runInContext(read(m[1]), W, { filename: m[1] }));   // 跟課程地圖同一組資料檔、同一個順序
    const D = { textbook: W.window.DATA_TEXTBOOK, zhCatalog: require(path.join(root, 'chinese', 'data', 'catalog.js')).READY || [], cyCatalog: require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js')) };
    const view = v => { st.ke_settings = JSON.stringify({ gtrack: 'J1', gview: v }); };
    const keys = list => list.flatMap(s => s.units.map(u => u.key)).sort();
    const cat0 = {}; ['G5', 'J1', 'J2'].forEach(v => { view(v); cat0[v] = JSON.stringify(KC.catalog(D)); });
    const M = {}; ['g5', 'g7', 'g8'].forEach(i => { view(KG.ISLANDS.find(x => x.id === i).track); M[i] = KC.build(D, {}, i); });
    // catalog() 不篩：每個檢視單元一樣多（只排序），build 帶島之後 catalog 輸出跟之前逐字相同（沒有副作用）
    ok(keys(JSON.parse(cat0.G5)).join() === keys(JSON.parse(cat0.J1)).join() && keys(JSON.parse(cat0.J1)).join() === keys(JSON.parse(cat0.J2)).join(), 'catalog(): 三種檢視單元完全一樣（不篩年級，章節鎖靠它）');
    ['G5', 'J1', 'J2'].forEach(v => { view(v); ok(JSON.stringify(KC.catalog(D)) === cat0[v], 'catalog(): build(…, 島) 之後輸出跟之前相同 ' + v); });
    view('J1'); ok(keys(KC.build(D, {}).subjects).join() === keys(KC.catalog(D)).join(), 'build 不帶島＝全部（舊呼叫不變）');
    const subj = i => M[i].subjects.map(s => s.k), ks = (i, k) => (M[i].subjects.find(s => s.k === k) || { units: [] }).units.map(u => u.key);
    // 各島只留自己的＋不分年級的（12-04 再追加：國二島數學不借國一）
    ['g5', 'g7', 'g8'].forEach(i => M[i].subjects.forEach(s => s.units.forEach(u => {
      const g = KG.islandOfKey(u.key, s.k), want = i;
      if (!(g === 'any' || g === want)) ok(false, i + ' 島混到別島的單元 ' + u.key + '（' + g + '）');
    })));
    ok(['chinese', 'idioms', 'english', 'social', 'science', 'math', 'geo', 'ai', 'scratch'].every(k => subj('g5').includes(k)) && !subj('g5').includes('jc') && !keys(M.g5.subjects).some(k => /g[78][ab]/.test(k)), '五六年級島：國語閱讀、成語、英文、社會、自然、數學＋共用；沒有國文、沒有國中冊 ' + subj('g5'));
    ok(subj('g7').includes('jc') && !subj('g7').includes('chinese') && !subj('g7').includes('idioms') && ks('g7', 'english').length && ks('g7', 'english').every(k => /en-g7/.test(k)) && ks('g7', 'math').length && ks('g7', 'math').every(k => /g7/.test(k)), '國一島：國文、國一英文、國一數學；沒有國語閱讀、成語、五年級冊 ' + subj('g7'));
    ok(ks('g8', 'english').length && ks('g8', 'english').every(k => /en-g8/.test(k)) && !subj('g8').includes('math') && ks('g8', 'jc').every(k => /g8/.test(k)) && !subj('g8').includes('social') && !subj('g8').includes('science'), '國二島：國二英文、國文八上下；沒有數學（不借國一）、社會、自然 ' + subj('g8'));
    ok(['ai', 'scratch', 'geo'].every(k => ks('g5', k).length && !subj('g7').includes(k) && !subj('g8').includes(k)), '12-04 再追加（沒有共用）：AI、Scratch、地理只在五六年級島');
    ok(['g5', 'g7', 'g8'].every(i => M[i].total === M[i].subjects.reduce((n, s) => n + s.units.length, 0) && M[i].subjects.every(s => s.total > 0)), '島的完成度只算這座島的單元；沒單元的科拿掉');
    // 三座島合起來蓋住 catalog 全部單元（國語閱讀以外沒有單元掉進縫裡；國三先不算）
    const all = new Set(keys(JSON.parse(cat0.J1))), cov = new Set(['g5', 'g7', 'g8'].flatMap(i => keys(M[i].subjects)));
    ok([...all].every(k => cov.has(k)), '三座島合起來＝catalog 全部單元');
    // 英文題庫：文法 g8b- 前綴的新主題只在國二島
    const KE = require(path.join(root, 'engine.js')), DB = { KE, words: [], phrases: [], roots: [], patterns: [], grammar: [{ id: 'g8b-tag', title: 'tag', qs: [] }, { id: 'be', title: 'be', qs: [] }] };
    const gr = i => KC.bank(DB, {}, i).find(b => b.k === 'grammar').total;
    ok(gr('g8') === 2 && gr('g5') === 1 && gr('g7') === 1 && gr('') === 2 && KC.enIsl('grammar:g8b-tag') === 'g8', '英文題庫分島：g8b- 新主題只算國二島；沒前綴、表上沒有＝共用 ' + [gr('g5'), gr('g7'), gr('g8')]);
    // map.html 接線
    const mh = read('map.html');
    ok(/KC\.build\(KD\.data\(\), KD\.ctx\(\), isl/.test(mh) && /'#island\/' \+ isl/.test(mh) && /addEventListener\('kids:island', soon\)/.test(mh) && !/KG\.order\(/.test(mh), 'map.html：照目前的島 build、回島連結 #island/gX、換島重畫、不再用 order()');
    R.forEach((e, n) => { e.ready = was[n]; });
  } finally {
    if (had) global.KidsGrades = had; else delete global.KidsGrades;
    if (hadMod) require.cache[gp] = hadMod; else delete require.cache[gp];
    regs.forEach((p, n) => { if (hadRegs[n]) require.cache[p] = hadRegs[n]; else delete require.cache[p]; });
    if (hadLS) global.localStorage = hadLS; else delete global.localStorage;
  }
}

// ---------- 2. 每日清單：國二主年級的英文列＝國二課本題＋國二島四區主區的題（代碼 z，不加代碼） ----------
const KD = require(path.join(root, 'kids-daily.js'))._core;
const mk = main => {
  const st = {}, sb = { document: {}, console, localStorage: { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); } }, KESyncMerge: SM, KidsAuth: { configured: () => true, isLoggedIn: () => true }, addEventListener: () => { } };
  sb.window = sb; vm.createContext(sb);
  vm.runInContext(read('data/en-grade-map.js'), sb); vm.runInContext(read('engine.js'), sb); vm.runInContext(read('grades.js'), sb);
  const g = sb.KidsGrades; g.main = () => main; g.isPrep = () => false; g.tracks = () => [main];
  vm.runInContext(read('kids-daily.js'), sb);
  return { sb, KDw: sb.KidsDaily, sum: () => SM.ddSum(JSON.parse(st.kids_daily || '{}'))[SM.ddDay(Date.now())] || {}, st };
};
const QS = {
  w8: { id: 'w:zz8:listen', module: 'words', lv: 4, src: 'moe', tb: ['en-g8a-u1'] }, w5: { id: 'w:zz5:listen', module: 'words', lv: 1, src: 'moe' }, w7: { id: 'w:zz7:listen', module: 'words', lv: 2, tb: ['en-g7a-u1'] },
  p8: { id: 'ph:zzp:listen', module: 'phrases', lv: 3 }, p7: { id: 'ph:zzq:listen', module: 'phrases', lv: 2 },
  g8: { id: 'g:g8b-tag:1', module: 'grammar', topic: 'g8b-tag' }, g5: { id: 'g:be:1', module: 'grammar', topic: 'be' }, r8: { id: 'r:g8b-ment:meaning', module: 'roots' }
};
{
  let B = mk('J2');
  ['w8', 'w5', 'w7', 'p8', 'p7', 'g8', 'g5', 'r8'].forEach(k => B.KDw.rec('english', true, k[0] === 'w' ? 'word' : k[0] === 'p' ? 'phrase' : null, 0, undefined, null, QS[k]));
  B.KDw.rec('english', false, 'word', 0, undefined, null, QS.w8);   // 答錯：題數算、答對率照記
  B.KDw.rec('english', true, 'word', 2, undefined, null, QS.w8);    // 學過 2 次：不算
  B.KDw.rec('english', true, null, 0, 'J2', { id: 'tb:en-g8a-u1' }, { id: 'tb:en-g8a-u1:w:1', module: 'textbook' });   // 國二課本題照舊（track J2）
  const s = B.sum();
  ok(s.z && s.z[0] === 6 && s.z[1] === 5 && s.e[0] === 10, '國二主年級：國二島四區主區（單字、片語、文法、字根）＋國二課本記 z；五年級、國一的字不記 ' + JSON.stringify(s));
  const c = KD.checkDay(s, 0, KD.GOAL_J1, null, KD.J1_FROM, 'J2');
  ok(c.rows[0].name === '國二英文' && c.rows[0].n === 6 && !c.rows.some(r => r.key === 'm' || /數學|借用/.test(r.name)), '清單：國二英文 6 題（四區＋課本）；國二數學不借國一 → 不列數學 ' + c.rows.map(r => r.name + r.n).join());
  ok(Object.keys(s).every(k => 'edprz'.includes(k)), '只用既有代碼（e d p r z），沒有新代碼 ' + Object.keys(s));
  // 國二數學：math/grade.js answer() 的呼叫法（track J2）→ 只記既有代碼 m；學過 2 次不算；M8_FROM 起清單「國二數學」就數它
  { const B = mk('J2'), u = { id: 'mg:g8a1', name: '八上 單元一' }; [true, true, false].forEach(x => B.KDw.rec('math', x, null, 0, 'J2', u)); B.KDw.rec('math', true, null, 2, 'J2', u);
    const s = B.sum(), r = KD.checkDay(s, 0, KD.GOAL_J1, null, KD.M8_FROM, 'J2').rows.find(x => x.key === 'm');
    ok(s.m && s.m[0] === 3 && s.m[1] === 2 && Object.keys(s).sort().join() === 'm,r' && r && r.name === '國二數學' && r.n === 3 && r.goal === 20, '國二主年級做國二數學：清單 3/20（答錯算、舊題不算），沒有新代碼 ' + JSON.stringify([s, r]));
    // 註冊國三的孩子主年級也是 J2：清單照舊不列數學；註冊國二的照列
    const has = g => { const X = mk('J2'); X.st.kids_member = JSON.stringify({ grade: g }); return X.KDw._core.checkDay({ m: [5, 5] }, 0, KD.GOAL_J1, null, KD.M8_FROM, 'J2').rows.some(x => x.key === 'm'); };
    ok(has('J2') && !has('J3'), '註冊國三（主年級 J2）：清單沒有國二數學；註冊國二有'); }
  // 先修英文：真的題庫認年級的題（課本、文法、字根）傳 track J2 → 國一的「國一英文」和「其中」都不算；e、z、y 照舊記；主年級五六年級做國一、國二英文也一樣；國二的紀錄跟以前一樣
  { const go = main => { const X = mk(main); X.sb.KidsGrades.isPrep = t => ['G5', 'J1', 'J2', 'J3'].indexOf(t) > ['G5', 'J1', 'J2', 'J3'].indexOf(main);
      [['word', 'J2'], ['word', 'J2', false], ['sentence', 'J2'], ['phrase', 'J2'], ['', 'J2'], ['word', 'J1'], ['sentence', 'J1'], ['word'], ['word', 'J2', true, 2]].forEach(([k, t, ok, old]) => X.KDw.rec('english', ok !== false, k, old || 0, t)); return X.sum(); };
    const a = go('J1'), show = (D, main, day) => { const r = KD.checkDay(D, 0, [20, 20, 0, 5, 5, 0, 0, 0, 0, 10, 1, 0], null, day, main).rows[0]; return r.name + r.n + ':' + r.subs.map(s => s.n).join(); };
    ok(show(a, 'J1', KD.PREP_EN_FROM.J1) === '國一英文3:2,1,0' && show(a, 'J1', '261223') === '國一英文8:4,2,1' && JSON.stringify(a) === '{"d":[4,2],"e":[8,7],"j":[2,1],"p":[1,0],"r":[1,1],"y":[5,5],"z":[5,4]}', '國一做國二英文：總數、其中都不算；e／y 照舊、沒有新代碼 ' + JSON.stringify(a));
    ok(JSON.stringify(go('J2')).includes('"d":[4,4]'), '國二主年級：紀錄跟以前一樣');
    const g5 = go('G5'); ok(show(g5, 'G5', KD.PREP_EN_FROM.G5) === '英文1:1,0,0' && show(g5, 'G5', '261223') === '英文8:4,2,1' && JSON.stringify(g5) === '{"d":[4,1],"e":[8,7],"j":[2,0],"p":[1,0],"r":[1,1],"y":[7,5],"z":[5,4]}', '五六年級做國一、國二英文：總數、其中都不算，只剩沒有年級的 1 題；e／y 題數照舊、沒有新代碼 ' + JSON.stringify(g5));
    // 做到一半換主年級（同一天的紀錄混在一起）：每一列都不是負的，也不會比改之前（＝起算日前一天的算法）多
    const mixD = (from, to) => { const X = mk(from), T = ['G5', 'J1', 'J2', 'J3']; let m = from; X.sb.KidsGrades.main = () => m; X.sb.KidsGrades.isPrep = t => T.indexOf(t) > T.indexOf(m);
      [from, to].forEach(x => { m = x; T.forEach(t => { ['word', 'sentence', ''].forEach(k => t !== 'J3' && X.KDw.rec('english', true, k, 0, t)); X.KDw.rec('math', true, null, 0, t); }); X.KDw.rec('english', true, 'phrase', 0); }); return X.sum(); };
    [['G5', 'J1'], ['G5', 'J2'], ['J1', 'G5'], ['J2', 'G5'], ['J1', 'J2']].forEach(([x, y]) => { const D = mixD(x, y), n = d => { const r = KD.checkDay(D, 0, [20, 20, 0, 5, 5, 0, 0, 0, 0, 10, 1, 0], null, d, y).rows[0]; return [r.n].concat(r.subs.map(s => s.n)); }, now = n('261225'), was = n('261223'), mm = KD.checkDay(D, 0, KD.GOAL_J1, null, '261225', y).rows.find(r => r.key === 'm').n;
      ok(now.every((v, i) => v >= 0 && v <= was[i]) && mm >= 0 && mm <= D.m[0], '當天從 ' + x + ' 換到 ' + y + '：英文 ' + was + ' → ' + now + '，數學 ' + mm); }); }
  // 先修數學：主年級國一做國二、國三，國二做國三 → 照舊記 m（報表題數）＋y（加分列），清單的數學列不算；自己年級、低年級照算；英文先修不扣數學；五年級的紀錄跟以前一樣
  { const T = ['G5', 'J1', 'J2', 'J3'], play = (main, list) => { const X = mk(main); X.sb.KidsGrades.isPrep = t => T.indexOf(t) > T.indexOf(main); list.forEach(([s, t, ok, old]) => X.KDw.rec(s, ok !== false, null, old || 0, t)); const D = X.sum(), r = KD.checkDay(D, 0, KD.GOAL_J1, null, KD.M8_FROM, main).rows.find(x => x.key === 'm'); return { D, n: r && r.n, prep: (KD.prepOf(D, [], {}) || { n: 0 }).n }; };
    const a = play('J1', [['math', 'J1'], ['math', 'G5'], ['math'], ['math', 'J2'], ['math', 'J2', false], ['math', 'J3'], ['english', 'J2'], ['math', 'J2', true, 2]]), b = play('J2', [['math', 'J2'], ['math', 'J1'], ['math', 'J3'], ['math', 'J3', false]]), c = play('G5', [['math', 'J1'], ['math', 'J2', false]]);
    ok(a.n === 3 && a.prep === 4 && JSON.stringify(a.D.m) === '[6,5]' && b.n === 2 && b.prep === 2 && JSON.stringify(b.D.m) === '[4,3]', '先修數學不算國一／國二數學，報表題數、對錯、加分列照舊 ' + JSON.stringify([a, b]));
    ok(JSON.stringify(c.D) === '{"m":[2,1],"y":[2,2]}' && Object.keys(a.D).sort().join() === 'e,m,r,y,z', '五年級主年級做國中數學：紀錄跟以前一樣；沒有新代碼 ' + JSON.stringify(c.D)); }
  B = mk('J1'); B.KDw.rec('english', true, 'word', 0, undefined, null, QS.w8); B.KDw.rec('english', true, null, 0, undefined, null, QS.g8);
  ok(!B.sum().z && B.sum().e[0] === 2, '國一主年級：國二島的題不記 z（國一照舊數 e）');
  B = mk('J2'); B.KDw.rec('english', true, 'word', 0, undefined, null);   // 沒傳題目（遊戲、舊頁面）＝照舊不記 z
  ok(!B.sum().z && B.sum().e[0] === 1, '沒傳題目 meta：照舊只記 e');
  // 12-04 正式站實測：app.js 傳的是 E.get() 出來的題目（沒有 lv／tb）→ 國二單字、片語 0→0。改傳題庫 meta E.byId[id]
  ok(read('app.js').includes("enUnit(q), E.byId[q.id] || q)"), 'app.js：KidsDaily.rec 第 7 參數傳 E.byId[q.id]（有 lv／tb）');
  // 12-04 正式站實測：舊字根例字題（r:<例字>:word，沒有冊別前綴）要找回字根查島：dis-＝國二島記 z、re-＝五六年級島不記
  const rw = (main, id) => { const B = mk(main); vm.runInContext(read('data/roots.js'), B.sb); vm.runInContext(read('data/en-grade-map-gr.js'), B.sb); B.KDw.rec('english', true, 'word', 0, undefined, null, { id, module: 'roots', type: 'root-word' }); return B.sum(); };
  const rd = rw('J2', 'r:dislike:word'), rr = rw('J2', 'r:redo:word'), r1 = rw('J1', 'r:dislike:word');
  ok(rd.z && rd.z[0] === 1 && !rr.z && rr.e[0] === 1 && !r1.z && r1.e[0] === 1, '國二主年級：舊字根 dis-（國二島）例字題記 z；re-（五六年級島）不記；國一主年級不記 z ' + JSON.stringify([rd, rr, r1]));
}
{
  // 用同一個沙箱的 engine 產生題目：E.byId meta 算 z，E.get() 題目（舊寫法）不算；五六年級、國一主年級照舊數 e、不記 z
  const run = (main, pick) => {
    const B = mk(main), sb = B.sb;
    const E = new sb.KE.Engine({ words: [{ w: 'zzadult', zh: '大人', pos: 'n', lv: 4, src: 'moe', tb: ['en-g8a-u1'], ex: 'He is a zzadult.', exZh: '他是大人。' }],
      phrases: [{ id: 'zz-rid-of', p: 'zz rid of', zh: '擺脫', lv: 3, tag: '動詞片語', ex: 'I zz rid of it.', exZh: '我擺脫它。' }] });
    ['w:zzadult:zh2en', 'ph:zz-rid-of:zh2en'].forEach(id => { const q = E.get(id); sb.KidsDaily.rec('english', true, sb.KE.dailyKind(q), 0, undefined, null, pick(E, q)); });
    return B.sum();
  };
  const meta = (E, q) => E.byId[q.id] || q, made = (E, q) => q;
  const s2 = run('J2', meta), s2old = run('J2', made), s5 = run('G5', meta), s1 = run('J1', meta);
  ok(s2.z && s2.z[0] === 2 && s2.e[0] === 2, '國二主年級：國二單字＋國二片語（傳 E.byId meta）各記 z ' + JSON.stringify(s2));
  ok(!s2old.z && s2old.e[0] === 2, '對照：傳 E.get() 題目（沒有 lv／tb）＝不記 z（正式站 0→0 的原因） ' + JSON.stringify(s2old));
  ok(!s5.z && s5.e[0] === 2 && !s1.z && s1.e[0] === 2, '五六年級、國一主年級：英文列照舊數全部英文題（e），不記 z ' + JSON.stringify([s5, s1]));
}

// ---------- 3. 熱度圖分島：hide(id, 科) 由 rangeHtml 給；切換鈕 ----------
{
  const t0 = Date.UTC(2026, 11, 3, 2), tod = '261203';
  let R = {}; [['math', 'mg:g5b1'], ['math', 'mg:g7a1'], ['english', 'tb:en-g8a-u1'], ['english', 'tb:hanlin-5-u1'], ['geo', 'geo:m1']].forEach(([k, id], i) => { R = KD.rangeAdd(R, tod, t0 + i * 6e4, k, { id }, true); });
  const gp = require.resolve(path.join(root, 'grades.js')), hadMod = require.cache[gp], had = global.KidsGrades;
  delete require.cache[gp]; const G2 = require(gp);   // 新的一份（沒登記檔＝只有國小冊）；用完還原，不影響 smoke 裡別的測試
  if (had) global.KidsGrades = had; else delete global.KidsGrades; if (hadMod) require.cache[gp] = hadMod; else delete require.cache[gp];
  const keepIn = isl => ({ hide: (id, sk) => !G2.only([id], x => x, { subject: sk, island: isl }).length });
  const ids = isl => KD.rangeView(R, tod, keepIn(isl)).flatMap(s => s.units.map(u => u.id)).sort().join();
  ok(ids('g5') === 'geo:m1,mg:g5b1,tb:hanlin-5-u1' && ids('g7') === 'mg:g7a1' && ids('g8') === 'tb:en-g8a-u1', '熱度圖：各島只列自己的章＋不分年級的（國二島數學不借國一；地理只在五六年級島） ' + [ids('g5'), ids('g7'), ids('g8')].join(' | '));
  ok(KD.rangeView(R, tod, {}).flatMap(s => s.units).length === 5, '沒給 hide（全部）＝跟以前一樣');
  const h = KD.rangeCard(KD.rangeView(R, tod, {}), tod, { isls: [{ id: 'g5', name: '五六年級島', on: true }, { id: 'g7', name: '國一島' }, { id: '', name: '全部' }] });
  ok(/id="rgIsl"/.test(h) && /data-rg-isl="g5"[^>]*aria-pressed="true"/.test(h) && /data-rg-isl=""/.test(h), '家長熱度圖：島的切換鈕（含全部）');
  ok(!/id="rgIsl"/.test(KD.rangeCard(KD.rangeView(R, tod, {}), tod, {})), '沒給 isls＝沒有切換鈕（舊呼叫）');
}

// ---------- 4. 同步 +0 B：沒有新欄位、沒有新 localStorage key、目標字串不變 ----------
{
  const files = ['completion.js', 'kids-daily.js', 'map.html'].map(read).join('\n');
  ok(!/localStorage\.setItem\('(?!kids_daily'|kids_daily_range'|kids_done'|kids_daily_party'|ke_sync_ctr'|kids_geo_q')/.test(read('kids-daily.js')) && !/setItem/.test(read('completion.js')), 'WP-I 沒有新的 localStorage key（熱度圖的島只放記憶體）');
  ok(!/gview|EN_GRADE_MAP\s*=/.test(files.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '')), '不寫 gview、不寫 EN_GRADE_MAP（只讀）');
  const g = KD.setGoal({}, KD.J1_FROM, KD.GOAL_J1);
  ok(g[KD.J1_FROM] === '20,20,0,0,0,0,0,0,0,0,0,1,0' && SM.bytes(SM.normDg(g)) <= 160, '每日目標字串跟以前一樣（dg 不加欄）');
  const one = add => { let d = {}; for (let i = 0; i < 30; i++) d = SM.ddAdd(d, 'iPad', Date.UTC(2026, 11, 4, 2) + i, 'e', true); if (add) for (let i = 0; i < 30; i++) d = SM.ddAdd(d, 'iPad', Date.UTC(2026, 11, 4, 2) + i, 'z', true); return SM.bytes(d); };
  ok(one(true) - one(false) === 3, 'z 是既有代碼：國二英文一天 30 題 dd 只多 3 B（z30），DD_MAX 不放寬＝同步上限 +0 B');
}

console.log(`islands-map: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
